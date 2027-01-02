// "How Do You Add a Hundred Numbers in a Breath?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Layer, Motes, Place, Pop, Recap, Sparks, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {BLUE, CHALK, CORAL, Card, Carriage, Chalk, ChalkLine, Column, Desk, Dhol, Dust, Firework, Frog, LIs, ScriptL, Trumpet, GOLDC, INK, Mehra, Moon, NAVY, Note, Page, Paint, Pen, Scroll, Shadow, Slate, Stopwatch, Student, TileFace, Whip, Zoya, Zzz, atM, atZ, count, fmt, lin, popIn} from './cast';

type T = {t: number};

/* ===== shared sets ===== */
const GH = 700; // Mr Mehra's height when he stands at the front of the classroom
/** Mr Mehra asleep on a honey desk: x,y = between his feet */
const Sleeper: React.FC<{t: number; x: number; y: number; gh?: number; z?: boolean}> = ({t, x, y, gh = GH, z = true}) => {
  const k = gh / 1617,
    top = y - (1430 - 468) * k,
    [hx, hy] = atM('mehra_sleep', x, y, gh, 640, 120);
  return (
    <g>
      <Shadow x={x} y={y} w={gh * 0.5} />
      <Mehra t={t} id="mehra_sleep" x={x} y={y} gh={gh} />
      <Desk x={x - 30 * k * 2.3} y={top} w={gh * 0.66} h={y - top + 6} />
      {z && <Zzz t={t} x={hx + 40 * k * 2} y={hy - 30} s={gh * 0.08} />}
    </g>
  );
};
/** a short line of chalk notes floating from the left */
const NoteStream: React.FC<{t: number; x0: number; y0: number; x1: number; y1: number; n?: number; s?: number; speed?: number; o?: number}> = ({t, x0, y0, x1, y1, n = 7, s = 1, speed = 0.25, o = 1}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * speed + i / n) % 1;
      return (
        <Note
          key={i}
          x={mix(x0, x1, q)}
          y={mix(y0, y1, q) + sn(t, 1.3, i * 0.37) * 30}
          s={s * (0.7 + 0.5 * rnd(i))}
          a={sn(t, 1.1, i * 0.2) * 18}
          c={[GOLDC, CORAL, '#ffffff', '#7fd0ff'][i % 4]}
          dbl={i % 3 === 1}
          o={o * Math.sin(q * Math.PI) ** 0.5}
        />
      );
    })}
  </g>
);

/* 0  Mr Mehra needs a nap ... lays his head on the desk. */
const S0: React.FC<T> = ({t}) => {
  const so = wd(0, 'So'),
    three = wd(0, 'three'),
    lays = wd(0, 'lays'),
    inRoom = t > so + 0.25;
  const v1 = fly(t, [[0, 1250, 420, 1.45], [wd(0, 'wedding'), 1150, 460, 1.25], [three, 900, 420, 1.12], [so + 0.3, 760, 460, 1.18]]);
  const v2 = fly(t, [[so, 1100, 470, 1.4], [wd(0, 'add'), 1000, 470, 1.32], [wd(0, 'hundred'), 1000, 480, 1.2], [lays, 1100, 560, 1.12], [LE(0) + 0.7, 1150, 600, 1.22]]);
  // the band bounces on the balcony; three moons cross the sky on "three nights"
  const beat = Math.abs(Math.sin(t * Math.PI * 1.55));
  const chalk = ['1 + 2 + 3 + ... + 100'];
  const writeA = wd(0, 'one') - 0.3,
    writeB = wd(0, 'hundred') + 0.2,
    wp = pr(t, writeA, writeB, lin);
  const mx = 1490,
    my = 1040;
  return (
    <g>
      <Paint />
      {!inRoom && (
        <g>
          <Place id="wedding" v={v1} d={0.8}>
            {[...Array(22)].map((_, i) => (
              <Glow key={i} x={60 + i * 88} y={70 + (i % 2) * 40 + Math.sin(i) * 20} r={30 + 8 * sn(t, 1.2, i * 0.13)} c="#ffe08a" o={0.55} />
            ))}
            {[0, 1, 2].map((i) => {
              const a = three - 0.25 + i * 0.22,
                q = pr(t, a, a + 0.75, eio);
              return q > 0 && q < 1 ? <Moon key={i} x={mix(-120, 1100, q)} y={150 - Math.sin(q * Math.PI) * 90 + i * 10} r={46} /> : null;
            })}
            {/* the band on the balcony: a dhol and a trumpet */}
            <Dhol t={t} x={1370} y={452 - beat * 10} s={1.35} hit={beat} />
            <Trumpet t={t} x={1560} y={410 - (1 - beat) * 12} s={1.2} a={-16 + beat * 8} blow={beat} />
            <NoteStream t={t} x0={1420} y0={400} x1={380} y1={-60} n={9} s={1.2} speed={0.22} />
          </Place>
          <rect width={1920} height={1080} fill="#ffe2b0" opacity={0.22} style={{mixBlendMode: 'screen'}} />
          {/* fireworks over the wedding, on the beat */}
          {[0.25, 1.1, 1.8, 2.7, 3.5, 4.3, 5.2, 6.0].map((a, i) => (
            <Firework key={i} t={t} a={a} x={[960, 1500, 700, 1250, 1640, 820, 1380, 1050][i]} y={[200, 150, 130, 240, 210, 170, 120, 200][i]} r={[190, 130, 120, 150, 120, 140, 110, 150][i]} c={[GOLDC, CORAL, '#7fd0ff', '#ff9ad5', GOLDC, '#9be37a', CORAL, '#7fd0ff'][i]} />
          ))}
          {/* Mr Mehra in his own garden, next door, wide awake and not happy about it */}
          {(() => {
            const bonk = Math.abs(Math.sin(t * Math.PI * 1.55)) ** 8,
              mx0 = 380 + sn(t, 3.1) * 6;
            return (
              <g>
                <Shadow x={mx0} y={1130} w={420} o={0.25} />
                <Mehra t={t} id="mehra_peek" x={mx0} y={1200} gh={1020} a={-bonk * 1.6 + sn(t, 2.7) * 0.6} sag={bonk * 0.4} lx={0.6} />
                {[0, 1, 2].map((i) => (
                  <path key={i} d={`M${mx0 + 150 + i * 26} ${260 - i * 34}l${30 + i * 8} ${-10 - i * 6}`} stroke="#fff6b0" strokeWidth={7} strokeLinecap="round" opacity={bonk} />
                ))}
              </g>
            );
          })()}
          <Motes t={t} n={24} c="#ffe9a8" o={0.6} r={3.5} />
          <Pop t={t} a={three} b={so} x={1150} y={900} s={92} c={GOLDC}>
            3 nights
          </Pop>
        </g>
      )}
      {inRoom && (
        <g>
          <Place id="classroom" v={v2} d={1}>
            {/* the sum on the board, written as he says it */}
            <g opacity={0.95}>
              <Chalk t={t} a={writeA} d={writeB - writeA} x={920} y={430} s={60} anchor="middle" w={690}>
                {chalk[0]}
              </Chalk>
            </g>
            {t < lays ? (
              (() => {
                const [cx, cy] = atM('mehra_teach', mx - 160 + wp * 90, my, GH, 85, 280);
                return (
                  <g>
                    <Shadow x={mx - 160 + wp * 90} y={my} w={GH * 0.5} />
                    <Mehra t={t} id="mehra_teach" x={mx - 160 + wp * 90} y={my} gh={GH} />
                    {t < writeB + 0.3 && <rect x={cx - 6} y={cy - 26} width={12} height={34} rx={5} fill="#fffdf2" stroke={INK} strokeWidth={2} transform={`rotate(-20 ${cx} ${cy})`} />}
                  </g>
                );
              })()
            ) : (
              <Sleeper t={t} x={1330} y={my} />
            )}
            {/* one note from next door followed him to school */}
            <Note x={mix(560, t > lays ? 1520 : 1240, pr(t, so, lays + 1, eio)) + sn(t, 2.3) * 40} y={mix(220, t > lays ? 430 : 300, pr(t, so, lays + 1)) + sn(t, 1.7) * 26} s={1.1} a={sn(t, 1.4) * 20} c={CORAL} />
          </Place>
          <Motes t={t} n={30} c="#fff2c0" o={0.55} r={3.5} />
          <Pop t={t} a={lays + 0.3} b={LE(0) + 2} x={720} y={900} s={80} c="#ffffff" edge={NAVY}>
            nap time
          </Pop>
        </g>
      )}
      <Whip t={t} a={so - 0.1} d={0.55} />
    </g>
  );
};

/* the front desks of the class, with students. heads: which are writing */
const ROWS = [
  {y: 650, s: 0.62, xs: [420, 540, 710, 810, 1130, 1230, 1400, 1500]},
  {y: 690, s: 0.75, xs: [360, 470, 650, 780, 1170, 1290, 1500, 1610]},
  {y: 772, s: 0.95, xs: [200, 545, 700, 1250, 1420, 1700, 1850]},
  {y: 900, s: 1.3, xs: [330, 560, 1400, 1640]},
];
const ZSEAT = 25; // Zoya's place: the front row, third from the left
const SEATS = ROWS.flatMap((r) => r.xs.map((x) => ({x, y: r.y, s: r.s})));
/** Zoya at her desk in the front row: only what shows above the desk top is drawn */
const SeatedZoya: React.FC<{t: number; mood?: any; lx?: number; ly?: number}> = ({t, mood = 'calm', lx = 0, ly = 0}) => (
  <g>
    <clipPath id="zseat">
      <rect x={0} y={-200} width={1920} height={1102} />
    </clipPath>
    <g clipPath="url(#zseat)">
      <Zoya t={t} id="zoya_done" x={1400} y={880 + (1516 - 560) * 0.55} gh={890} mood={mood} lx={lx} ly={ly} />
    </g>
  </g>
);
const Class: React.FC<{t: number; down?: (i: number) => number; write?: number; skip?: number[]; onDesk?: (i: number) => React.ReactNode}> = ({t, down, write = 1, skip = [], onDesk}) => (
  <g>
    {SEATS.map((p, i) =>
      skip.includes(i) ? null : (
        <React.Fragment key={i}>
          <Student t={t} x={p.x} y={p.y} s={p.s} seed={i + 1} down={down ? down(i) : 0} write={write} look={sn(t, 3, i * 0.2) * 0.5} />
          {onDesk?.(i)}
        </React.Fragment>
      ),
    )}
  </g>
);

/* 1  Eleven seconds later, Zoya puts down her pen ... Everybody else is still on nine. */
const S1: React.FC<T> = ({t}) => {
  const pen = wd(1, 'pen'),
    five = wd(1, 'Five'),
    mr = wd(1, 'Mr') - 0.2,
    opens = wd(1, 'opens'),
    every = wd(1, 'Everybody') - 0.15;
  const sec = Math.min(11, mix(0, 11, pr(t, L(1) - 0.3, wd(1, 'later'), lin)));
  // shot 1: the class at work, the stopwatch; shot 2: the two of them; shot 3: a neighbour's page
  const shot = t < mr ? 1 : t < every ? 2 : 3;
  const v1 = fly(t, [[L(1) - 0.4, 960, 600, 1.15], [wd(1, 'Zoya'), 900, 640, 1.08], [pen, 1300, 800, 1.5], [mr, 1310, 810, 1.6]]);
  const v2 = fly(t, [[mr, 980, 560, 1.06], [opens, 1080, 520, 1.16], [wd(1, 'From'), 860, 540, 1.16], [every, 800, 560, 1.22]]);
  const v3 = fly(t, [[every, 960, 560, 1.0], [LE(1) + 0.6, 960, 520, 1.12]]);
  const drop = pr(t, wd(1, 'puts'), pen, ei);
  return (
    <g>
      <Paint />
      {shot === 1 && (
        <g>
          <Place id="desks" v={v1} d={1}>
            <Class t={t} skip={[ZSEAT]} />
            <SeatedZoya t={t} mood={t > wd(1, 'pen') ? 'happy2' : 'calm'} lx={0.3} ly={t > wd(1, 'pen') ? 0 : 0.8} />
            {/* Zoya's desk at the front left: a page that already says 5050 */}
            <Page x={1400} y={905} w={190} a={-6}>
              <text x={0} y={18} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={58} fill={NAVY} opacity={pr(t, pen - 0.2, pen + 0.3)}>
                5050
              </text>
            </Page>
            <Pen x={mix(1440, 1490, drop)} y={mix(800, 915, drop)} l={110} a={mix(-60, 8, drop) + (t > pen ? sn(t, 0.3) * 4 * cl(1 - (t - pen) * 2) : 0)} />
            <Dust t={t} a={pen} x={1490} y={920} r={50} n={7} />
          </Place>
          <Motes t={t} n={26} c="#fff2c0" o={0.55} r={3.5} />
          <Stopwatch t={t} x={1640} y={220} r={120} sec={sec} />
          <Pop t={t} a={five} b={mr + 0.2} x={700} y={170} s={110} c={GOLDC}>
            5050
          </Pop>
        </g>
      )}
      {shot === 2 && (
        <g>
          <Place id="classroom" v={v2} d={1}>
            <Chalk t={t} a={0} x={920} y={430} s={60} anchor="middle" w={690}>
              1 + 2 + 3 + ... + 100
            </Chalk>
            <Shadow x={420} y={1030} w={260} />
            <Zoya t={t} id="zoya_done" x={420} y={1030} gh={GH} mood={t > wd(1, 'From') ? 'sly' : 'calm'} lx={0.6} ly={0.1} />
            {t < opens ? (
              <Sleeper t={t} x={1330} y={1040} />
            ) : (
              <g>
                <Shadow x={1400} y={1040} w={300} />
                {t > wd(1, 'You') && t < wd(1, 'From') ? (
                  <Mehra t={t} id="mehra_point" x={1460} y={1040} gh={GH} flip a={4 + sn(t, 0.7) * 1.5} one />
                ) : (
                  <Mehra t={t} id="mehra_peek" x={1400} y={1040} gh={GH} a={sn(t, 3) * 0.6} one lx={-0.6} />
                )}
              </g>
            )}
          </Place>
          <Card t={t} a={wd(1, 'You')} b={wd(1, 'From') - 0.1} x={1130} y={230} s={62} r={-3}>
            You copied!
          </Card>
          <Card t={t} a={wd(1, 'From')} b={every + 0.3} x={560} y={230} s={62} c="#ffe7a8" r={3}>
            From whom?
          </Card>
        </g>
      )}
      {shot === 3 && (
        <g>
          <Place id="desks" v={v3} d={0.5} />
          <rect width={1920} height={1080} fill="#fff6e0" opacity={0.35} />
          <Layer v={v3}>
            <g transform={`translate(960 600) rotate(-3)`}>
              <Page x={0} y={0} w={1150}>
                {['1+2=3', '3+3=6', '6+4=10', '10+5=15', '15+6=21', '21+7=28', '28+8=36', '36+9=45'].map((s, i) => {
                  const a = every + i * 0.12;
                  return t > a ? (
                    <text key={i} x={-430 + (i % 3) * 300} y={-210 + Math.floor(i / 3) * 100} fontFamily={fontFamily} fontWeight={700} fontSize={56} fill="#24408a" opacity={pr(t, a, a + 0.2)}>
                      {s}
                    </text>
                  ) : null;
                })}
                <text x={-330} y={110} fontFamily={fontFamily} fontWeight={800} fontSize={66} fill="#c0392b" opacity={pr(t, wd(1, 'nine'), wd(1, 'nine') + 0.3)}>
                  ...still on 9
                </text>
              </Page>
              {/* the neighbour's pencil, stuck */}
              <g transform={`translate(${470 + sn(t, 0.5) * 6} ${230}) rotate(${-38 + sn(t, 0.35) * 6})`}>
                <rect x={-12} y={-220} width={24} height={220} rx={6} fill="url(#hGold)" stroke={INK} strokeWidth={4} />
                <path d="M-12 0L0 36L12 0Z" fill="#f6d7a8" stroke={INK} strokeWidth={4} />
                <rect x={-12} y={-240} width={24} height={26} rx={5} fill="#f2a0a0" stroke={INK} strokeWidth={4} />
              </g>
            </g>
          </Layer>
          {[0, 1, 2].map((i) => {
            const q = (t * 0.9 + i * 0.33) % 1;
            return <path key={i} d={`M${1500 + i * 60} ${330 + q * 160}q14 18 0 26q-14 -8 0 -26`} fill="#8fdcf5" stroke="#3a7a9a" strokeWidth={3} opacity={Math.sin(q * Math.PI)} />;
          })}
        </g>
      )}
    </g>
  );
};

/* ===== the tile world ===== */
const U2 = 12, // a tile in the big staircase of scene 2
  X2 = 360,
  B2 = 1000;

/* 2  She did not add at all. She drew ... A very long, very boring staircase. */
const S2: React.FC<T> = ({t}) => {
  const each = wd(2, 'Each'),
    one = wd(2, 'One'),
    up = wd(2, 'up'),
    hund = wd(2, 'hundred') + 0.5,
    stair = wd(2, 'staircase'),
    boring = wd(2, 'boring');
  const col = wd(2, 'column'),
    inTiles = t > col - 0.25;
  const vA = fly(t, [[L(2) - 0.4, 700, 520, 1.1], [wd(2, 'drew'), 700, 480, 1.3], [col - 0.2, 780, 470, 1.6]]);
  // count how many columns have risen
  const nCols = t < col ? 0 : t < one ? 1 : t < wd(2, 'two') ? 1 : t < wd(2, 'three') ? 2 : t < up ? 3 : 3 + Math.floor(97 * pr(t, up, hund, (x) => x * x));
  const head = X2 + (Math.max(nCols, 3) - 1) * U2;
  const vB = fly(t, [
    [col - 0.3, X2 + 12, B2 - 20, 6.5],
    [one, X2 + 14, B2 - 22, 6],
    [up, X2 + 24, B2 - 34, 4.8],
    [hund - 0.3, head - 200, B2 - 420, 1.15],
    [stair + 0.1, X2 + 640, B2 - 600, 0.72],
    [LE(2) + 0.7, X2 + 660, B2 - 620, 0.7],
  ], 0.6);
  const v = inTiles ? vB : vA;
  return (
    <g>
      <Paint />
      {!inTiles && (
        <g>
          <Place id="classroom" v={vA} d={1}>
            <Chalk t={t} a={0} x={920} y={380} s={56} anchor="middle" w={640} o={0.75}>
              1 + 2 + 3 + ... + 100
            </Chalk>
            {/* she draws: a little chalk staircase on the board */}
            {[1, 2, 3, 4, 5].map((h, i) => {
              const a = wd(2, 'She', 2) + i * 0.18;
              return [...Array(h)].map((_, j) => (
                <ChalkLine key={`${i}_${j}`} t={t} a={a + j * 0.03} d={0.15} path={`M${700 + i * 44} ${600 - j * 44}h40v-40h-40z`} len={160} w={5} />
              ));
            })}
            <Shadow x={520} y={1040} w={260} />
            {(() => {
              const [hx, hy] = atZ('zoya_draw', 520, 1040, GH * 1.05, 590, 68);
              return (
                <g>
                  <Zoya t={t} id="zoya_draw" x={520} y={1040} gh={GH * 1.05} mood="calm" lx={0.7} ly={-0.4} />
                  <rect x={hx - 5} y={hy - 4} width={10} height={28} rx={4} fill="#fffdf2" stroke={INK} strokeWidth={2} transform={`rotate(30 ${hx} ${hy})`} />
                </g>
              );
            })()}
            <Sleeper t={t} x={1200} y={1060} gh={GH * 1.05} />
          </Place>
          <Motes t={t} n={24} c="#fff2c0" o={0.5} r={3.5} />
        </g>
      )}
      {inTiles && (
        <g>
          <Place id="tiles" v={v} d={0.08} />
          <Layer v={v}>
            <ellipse cx={X2 + 600} cy={B2 + 6} rx={700} ry={30} fill="#7a6aa0" opacity={0.18 * cl(nCols / 30)} />
            {[...Array(nCols)].map((_, i) => {
              const a = i < 3 ? [col, wd(2, 'two'), wd(2, 'three')][i] : up + (hund - up) * Math.sqrt((i - 2) / 97),
                g = pr(t, a, a + (i < 3 ? 0.3 : 0.12), back);
              return <Column key={i} x={X2 + i * U2} y={B2} w={U2 - 1} n={(i + 1) * g} u={U2} c="blue" lines={i < 12} />;
            })}
            {[0, 1, 2].map((i) =>
              t > [one, wd(2, 'two'), wd(2, 'three')][i] && t < up + 0.6 ? (
                <text key={i} x={X2 + i * U2 + U2 / 2} y={B2 + 16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={13} fill={NAVY}>
                  {i + 1}
                </text>
              ) : null,
            )}
            {t > boring - 0.6 && <TileFace t={t} x={X2 + 99 * U2 + 120} y={B2 - 100 * U2 + 80} s={150 * popIn(t, boring - 0.6)} yawn={pr(t, boring, boring + 0.4) * (1 - pr(t, LE(2), LE(2) + 0.5))} />}
          </Layer>
          <Motes t={t} n={30} c="#ffffff" o={0.6} r={4} />
          <Pop t={t} a={stair} b={boring - 0.1} x={1420} y={930} s={92} c={BLUE} edge="#ffffff">
            a staircase
          </Pop>
          <Pop t={t} a={boring} x={1420} y={930} s={92} c={CORAL} edge="#ffffff">
            ...very boring
          </Pop>
          {t > up && t < stair && (
            <text x={1780} y={160} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={110} fill={BLUE} stroke="#fff" strokeWidth={14} paintOrder="stroke">
              {Math.max(nCols, 3)}
            </text>
          )}
        </g>
      )}
    </g>
  );
};

/* ===== the short staircase of scenes 3 and 4: the first six and the last six columns, with a gap (not to scale across) ===== */
const SLOTS = [1, 2, 3, 4, 5, 6, 95, 96, 97, 98, 99, 100];
const CW = 84,
  GAPW = 190,
  UV = 5.6,
  BASE = 940,
  SX0 = 960 - (12 * CW + GAPW) / 2;
const slotX = (k: number) => SX0 + k * CW + (k >= 6 ? GAPW : 0);
const TOPY = BASE - 101 * UV;
/** a staircase of the slots; flip turns it upside down about its own middle */
const Short: React.FC<{c: 'blue' | 'coral'; dx?: number; dy?: number; rot?: number; glow?: (k: number) => number; n?: (k: number) => number}> = ({c, dx = 0, dy = 0, rot = 0, glow, n}) => {
  const cx = 960,
    cy = BASE - (101 * UV) / 2;
  return (
    <g transform={`translate(${dx} ${dy}) rotate(${rot} ${cx} ${cy})`}>
      {SLOTS.map((i, k) => (
        <Column key={k} x={slotX(k) + 3} y={BASE} w={CW - 6} n={(n ? n(k) : 1) * i} u={UV} c={c} lines={false} glow={glow ? glow(k) : 0} />
      ))}
      <g opacity={0.9}>
        {[0, 1, 2].map((j) => (
          <circle key={j} cx={slotX(6) - GAPW / 2 + (j - 1) * 40} cy={BASE - 50 * UV * 0.5} r={10} fill={c === 'blue' ? BLUE : CORAL} stroke={INK} strokeWidth={3} />
        ))}
      </g>
    </g>
  );
};

/* 3  Now build its twin ... Every column is a hundred and one tiles high. */
const S3: React.FC<T> = ({t}) => {
  const build = wd(3, 'build'),
    turn = wd(3, 'turn'),
    down = wd(3, 'down'),
    lay = wd(3, 'lay'),
    top = wd(3, 'top'),
    zip = wd(3, 'zip') - 0.35,
    one = wd(3, 'One'),
    two = wd(3, 'Two'),
    hund = wd(3, 'hundred', 2) - 0.3;
  // the twin: built beside, lifted, turned over, carried across and laid on top
  const lift = pr(t, turn, down + 0.2, eio),
    rot = 180 * pr(t, turn + 0.15, down + 0.3, eio),
    across = pr(t, lay - 0.3, top + 0.1, eio),
    settle = pr(t, zip, zip + 0.6, eo);
  const dx = mix(1400, 0, across),
    dy = mix(0, -420, lift) * (1 - across) + mix(-150, -30, across) * (across >= 1 ? 1 - settle : 1) + (across >= 1 ? -30 * (1 - settle) : 0);
  const zipX = mix(SX0 - 40, SX0 + 12 * CW + GAPW + 40, pr(t, zip, zip + 0.9, lin));
  const v = knock(
    fly(t, [[L(3) - 0.4, 1300, 520, 0.62], [build + 0.6, 1600, 560, 0.6], [down, 1500, 360, 0.6], [top, 960, 560, 0.86], [zip + 0.5, 960, 590, 0.92], [one, 860, 560, 1.04], [two - 0.3, 880, 560, 1.04], [hund - 0.6, 960, 600, 1.02], [LE(3) + 0.7, 1000, 600, 1.08]]),
    t,
    zip + 0.6,
    12,
  );
  const grown = (k: number) => pr(t, build + k * 0.05, build + 0.3 + k * 0.05, back);
  return (
    <g>
      <Paint />
      <Place id="tiles" v={v} d={0.3} />
      <Layer v={v}>
        <ellipse cx={960} cy={BASE + 8} rx={720} ry={34} fill="#7a6aa0" opacity={0.2} />
        <ellipse cx={960 + dx} cy={BASE + 8} rx={720} ry={34} fill="#7a6aa0" opacity={0.2 * (1 - lift)} />
        <Short c="blue" glow={(k) => (k === 0 ? pr(t, one, one + 0.3) : k === 1 ? pr(t, two, two + 0.3) : 0) * 0.8} />
        <Short c="coral" dx={dx} dy={dy} rot={rot} n={grown} />
        {/* the zip: a bright seam that runs along the join */}
        {t > zip && t < zip + 1.2 && (
          <g>
            <rect x={SX0 - 40} y={TOPY - 4} width={zipX - SX0 + 40} height={0} />
            {SLOTS.map((i, k) => {
              const x = slotX(k) + CW / 2;
              if (x > zipX) return null;
              const yy = BASE - i * UV;
              return <Glow key={k} x={x} y={yy} r={60} c="#fff3a0" o={cl(1 - (zipX - x) / 600)} />;
            })}
            <g transform={`translate(${zipX} ${BASE - 280})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
              <rect x={-22} y={-40} width={44} height={80} rx={12} fill="url(#hGold)" />
              <rect x={-10} y={40} width={20} height={46} rx={10} fill="url(#hGold)" />
            </g>
          </g>
        )}
        {/* the numbers on the columns */}
        {t > build &&
          SLOTS.map((i, k) => (
            <text key={k} x={slotX(k) + CW / 2} y={BASE + 56} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={NAVY}>
              {i}
            </text>
          ))}
        {t > zip + 0.4 &&
          SLOTS.map((i, k) => (
            <text key={k} x={slotX(k) + CW / 2} y={TOPY - 22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#b23a2a" opacity={pr(t, zip + 0.4, zip + 0.9)}>
              {101 - i}
            </text>
          ))}
        <Card t={t} a={one} x={slotX(0) + CW / 2 + 30} y={TOPY - 205} s={54} c="#fffaf0">
          1 + 100
        </Card>
        <Card t={t} a={two} x={slotX(1) + CW / 2 + 60} y={TOPY - 108} s={54} c="#fff3c0">
          2 + 99
        </Card>
        {/* a ruler slides up beside the last column */}
        {t > hund - 0.4 && (
          <g transform={`translate(${slotX(11) + CW + 40} ${mix(400, 0, pr(t, hund - 0.4, hund + 0.3, eo))})`} strokeLinejoin="round">
            <rect x={0} y={TOPY} width={56} height={101 * UV} rx={8} fill="#fff1cf" stroke={INK} strokeWidth={4} />
            {[...Array(11)].map((_, i) => (
              <rect key={i} x={0} y={BASE - i * 10 * UV - 2} width={i % 5 ? 18 : 30} height={4} fill={INK} />
            ))}
            <g transform={`translate(28 ${TOPY - 60}) scale(${popIn(t, hund)})`}>
              <rect x={-90} y={-44} width={180} height={88} rx={22} fill={GOLDC} stroke={INK} strokeWidth={5} />
              <text y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill={NAVY}>
                101
              </text>
            </g>
          </g>
        )}
      </Layer>
      <Sparks t={t} n={8} x={300} y={180} w={1300} h={600} c="#fff6c0" r={14} />
      <text x={1840} y={80} textAnchor="end" fontFamily={fontFamily} fontWeight={700} fontSize={36} fill={NAVY} opacity={0.75}>
        middle columns left out: not to scale
      </text>
    </g>
  );
};

/* 4  So now it is a rectangle ... He is tired, which is worse. */
const RW = 8,
  RU = 6,
  RX = 700 - 50 * RW,
  RB = 900;
const S4: React.FC<T> = ({t}) => {
  const rect = wd(4, 'rectangle'),
    wide = wd(4, 'wide'),
    ten = wd(4, 'Ten'),
    cut = wd(4, 'Cut'),
    five = wd(4, 'Five'),
    mr = wd(4, 'Mr') - 0.25,
    sits = wd(4, 'sits'),
    angry = wd(4, 'angry'),
    tired = wd(4, 'tired');
  const room = t > mr;
  const v1 = fly(t, [[L(4) - 0.4, 1000, 600, 1.08], [rect + 0.5, 900, 560, 0.95], [ten, 900, 560, 0.92], [cut, 900, 560, 0.95], [five, 940, 580, 1.0], [mr, 940, 560, 1.06]]);
  const v2 = fly(t, [[mr, 1200, 560, 1.15], [sits, 1250, 520, 1.3], [angry, 1300, 480, 1.45], [tired, 1320, 470, 1.6], [LE(4) + 0.7, 1330, 470, 1.66]]);
  const move = pr(t, L(4) - 0.2, rect - 0.1, eio), // the two staircases slide to where the rectangle will be
    fill = pr(t, rect - 0.2, rect + 0.35, eio); // and the gap closes into all 100 columns
  const slide = pr(t, cut + 0.5, five, eio);
  const cutP = pr(t, cut, cut + 0.6, lin);
  const tot = count(t, ten, ten + 1.2, 0, 10100);
  // the staircase edge, for the cut
  let edge = `M${RX} ${RB}`;
  for (let i = 1; i <= 100; i++) edge += `V${RB - i * RU}H${RX + i * RW}`;
  return (
    <g>
      <Paint />
      {!room && (
        <g>
          <Place id="tiles" v={v1} d={0.3} />
          <Layer v={v1}>
            <ellipse cx={700} cy={RB + 8} rx={520} ry={30} fill="#7a6aa0" opacity={0.2} />
            <g opacity={1 - fill}>
              <g transform={`translate(${-260 * move} ${(RB - BASE) * move})`}>
                <Short c="blue" />
                <Short c="coral" rot={180} />
              </g>
            </g>
            <g opacity={fill}>
              {[...Array(100)].map((_, i) => (
                <g key={i}>
                  <Column x={RX + i * RW} y={RB} w={RW} n={i + 1} u={RU} c="blue" lines={false} />
                  <g transform={`translate(${-slide * 160} ${-slide * 760})`} opacity={1 - slide}>
                    <Column x={RX + i * RW} y={RB - (i + 1) * RU} w={RW} n={100 - i} u={RU} c="coral" down={false} lines={false} />
                  </g>
                </g>
              ))}
            </g>
            {t > cut && t < five + 0.6 && <path d={edge} fill="none" stroke="#fffbd0" strokeWidth={10} strokeDasharray={2000} strokeDashoffset={2000 * (1 - cutP)} opacity={1 - pr(t, five, five + 0.5)} />}
            {/* brackets: 100 wide, 101 high */}
            {t > wide - 0.4 && (
              <g opacity={pr(t, wide - 0.4, wide)} stroke={NAVY} strokeWidth={6} fill="none" strokeLinecap="round">
                <path d={`M${RX} ${RB + 30}v20H${RX + 800}v-20`} />
                <text x={700} y={RB + 110} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill={NAVY} stroke="none">
                  100 columns
                </text>
              </g>
            )}
            {t > wide && (
              <g opacity={pr(t, wide, wide + 0.4) * (1 - slide)} stroke={NAVY} strokeWidth={6} fill="none" strokeLinecap="round">
                <path d={`M${RX - 30} ${RB}h-20V${RB - 101 * RU}h20`} />
                <text x={RX - 70} y={RB - 50.5 * RU + 20} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={54} fill={NAVY} stroke="#fff" strokeWidth={10} paintOrder="stroke">
                  101
                </text>
              </g>
            )}
          </Layer>
          {t > ten && (
            <g transform={`translate(1560 ${300}) scale(${popIn(t, ten)})`}>
              <rect x={-230} y={-70} width={460} height={140} rx={34} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
              <text y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={86} fill={t > five ? '#9aa6bf' : NAVY}>
                {fmt(tot)}
              </text>
              {t > five && <path d="M-200 0H200" stroke={CORAL} strokeWidth={10} strokeLinecap="round" />}
            </g>
          )}
          <Pop t={t} a={cut} b={five - 0.05} x={1560} y={520} s={84} c={CORAL} edge="#ffffff">
            cut in half
          </Pop>
          {t > five && (
            <g transform={`translate(1560 520) scale(${popIn(t, five, 0.4)}) rotate(-4)`}>
              <rect x={-250} y={-82} width={500} height={164} rx={40} fill={BLUE} stroke="#ffffff" strokeWidth={8} />
              <text y={36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={110} fill="#fff">
                5,050
              </text>
            </g>
          )}
          <Confetti t={t} a={five + 0.1} x={1560} y={520} n={40} v={900} life={1.6} />
        </g>
      )}
      {room && (
        <g>
          <Place id="classroom" v={v2} d={1}>
            <Chalk t={t} a={0} x={920} y={380} s={56} anchor="middle" w={640} o={0.75}>
              1 + 2 + 3 + ... + 100
            </Chalk>
            <Chalk t={t} a={0} x={920} y={500} s={80} anchor="middle" w={300}>
              5050
            </Chalk>
            {t < sits ? (
              <Sleeper t={t} x={1330} y={1040} />
            ) : (
              <g>
                <Shadow x={1330} y={1040} w={300} />
                <Mehra t={t} id="mehra_peek" x={1330} y={1040 + (1 - pr(t, sits, sits + 0.3, back)) * 30} gh={GH} sag={pr(t, tired, tired + 0.8)} a={-pr(t, tired, tired + 0.8) * 2} />
              </g>
            )}
            {t > angry && (
              <Note x={mix(80, 1180, pr(t, angry, tired + 1.4, eo)) + sn(t, 2.2) * 30} y={mix(260, 400, pr(t, angry, tired + 1.4)) + sn(t, 1.5) * 24} s={1.2} a={sn(t, 1.3) * 22} c={CORAL} o={pr(t, angry, angry + 0.4)} />
            )}
            {t > tired && (
              <g transform={`translate(1340 ${300 + sn(t, 2) * 6}) scale(${popIn(t, tired)})`}>
                <g stroke="#7a86a8" strokeWidth={4} fill="#e4e8f2">
                  <ellipse cx={0} cy={0} rx={110} ry={44} />
                  <ellipse cx={-50} cy={-26} rx={56} ry={40} />
                  <ellipse cx={40} cy={-34} rx={64} ry={46} />
                </g>
                <Zzz t={t} x={-30} y={70} s={44} c="#bcd0ff" />
              </g>
            )}
          </Place>
          <Card t={t} a={angry - 0.2} b={tired - 0.1} x={560} y={930} s={62} c="#ffffff">
            not angry...
          </Card>
          <Card t={t} a={tired} x={560} y={930} s={62} c="#e4e8f2">
            ...tired
          </Card>
        </g>
      )}
    </g>
  );
};


/* the AP on the board: positions of its numbers */
const AP5 = [
  {s: '7,', x: 670, w: 'Seven'},
  {s: '11,', x: 790, w: 'eleven'},
  {s: '15,', x: 930, w: 'fifteen'},
  {s: '... ,', x: 1070, w: 'up'},
  {s: '203', x: 1220, w: 'three'},
];
/* 5  Fine. Seven, eleven, fifteen ... The step is the common difference. Here, four. Head down. */
const S5: React.FC<T> = ({t}) => {
  const fine = wd(5, 'Fine'),
    list = wd(5, 'list'),
    arith = wd(5, 'arithmetic'),
    common = wd(5, 'common'),
    four = wd(5, 'four'),
    head = wd(5, 'Head') - 0.05;
  const asleep = t > head;
  const MX = 400,
    MY = 1070,
    MG = 780;
  const v = asleep
    ? fly(t, [[head, 1000, 540, 1.04], [LE(5) + 0.7, 1020, 560, 1.08]])
    : fly(t, [[L(5) - 0.4, 520, 520, 1.6], [fine + 0.4, 560, 480, 1.5], [wd(5, 'fifteen'), 780, 440, 1.28], [list, 900, 450, 1.22], [arith + 0.4, 960, 480, 1.28], [common, 960, 520, 1.3], [four, 900, 470, 1.36], [head, 900, 470, 1.4]]);
  const [fx, fy] = atM('mehra_point', MX, MY, MG, 930, 60);
  return (
    <g>
      <Paint />
      <Place id="classroom" v={v} d={1}>
        {AP5.map((n, i) => (
          <Chalk key={i} t={t} a={wd(5, n.w) - 0.1} d={0.3} x={n.x} y={410} s={74}>
            {n.s}
          </Chalk>
        ))}
        {/* +4 hops between the numbers */}
        {[0, 1, 2].map((i) => {
          const a = wd(5, 'step') + i * 0.35,
            x0 = AP5[i].x + 30,
            x1 = AP5[i + 1].x + 20;
          return (
            <g key={i}>
              <ChalkLine t={t} a={a} d={0.3} path={`M${x0} 345Q${(x0 + x1) / 2} 280 ${x1} 345`} len={190} w={6} c={GOLDC} />
              {t > a + 0.2 && (
                <text x={(x0 + x1) / 2} y={300} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={GOLDC} opacity={pr(t, a + 0.2, a + 0.4)}>
                  +4
                </text>
              )}
            </g>
          );
        })}
        <Chalk t={t} a={arith - 0.1} d={0.9} x={640} y={505} s={60} w={720}>
          arithmetic progression
        </Chalk>
        <Chalk t={t} a={common - 0.1} d={0.8} x={640} y={595} s={54} w={560}>
          common difference
        </Chalk>
        {t > four - 0.1 && (
          <g transform={`translate(1250 578) scale(${popIn(t, four - 0.1)})`}>
            <circle r={58} fill="none" stroke={GOLDC} strokeWidth={7} />
            <text y={26} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={76} fill={GOLDC}>
              4
            </text>
          </g>
        )}
        {asleep ? (
          <Sleeper t={t} x={1460} y={1050} />
        ) : (
          <g>
            <Shadow x={MX} y={MY} w={330} />
            <Mehra t={t} id="mehra_point" x={MX} y={MY} gh={MG} a={sn(t, 2.4) * 0.8} />
            {AP5.map((n, i) => {
              const a = wd(5, n.w) - 0.1;
              return <Dust key={i} t={t} a={a} x={fx} y={fy} r={30} n={5} />;
            })}
          </g>
        )}
      </Place>
      <Motes t={t} n={26} c="#fff2c0" o={0.55} r={3.5} />
      {asleep && <Pop t={t} a={head} x={560} y={930} s={86} c="#ffffff" edge={NAVY}>head down</Pop>}
    </g>
  );
};

/* the AP 7, 11, ..., 203 as thin columns: the first five and the last five */
const AP_SL = [7, 11, 15, 19, 23, 187, 191, 195, 199, 203];
const AW = 76,
  AGAP = 220,
  AU = 2.7,
  AB = 960,
  AX0 = 960 - (10 * AW + AGAP) / 2;
const apX = (k: number) => AX0 + k * AW + (k >= 5 ? AGAP : 0);
/* 6  The twin still fits ... But how many numbers are there? */
const S6: React.FC<T> = ({t}) => {
  const twin = wd(6, 'twin'),
    fits = wd(6, 'fits'),
    ten = wd(6, 'ten'),
    nn = wd(6, 'nine'),
    how = wd(6, 'how'),
    nums = wd(6, 'numbers');
  const rot = 180 * pr(t, twin - 0.2, fits, eio),
    drop = pr(t, twin - 0.2, fits + 0.2, eo),
    cy = AB - (210 * AU) / 2;
  const v = knock(
    fly(t, [[L(6) - 0.4, 1250, 440, 1.5], [fits, 1150, 470, 1.4], [fits + 0.5, 960, 600, 0.92], [wd(6, 'Seven'), 860, 620, 1.1], [ten, 860, 620, 1.05], [wd(6, 'eleven'), 1220, 620, 1.25], [nn, 960, 620, 1.0], [how, 980, 640, 1.1], [LE(6) + 0.7, 980, 640, 1.16]], 0.8),
    t,
    fits + 0.2,
    10,
  );
  const pair = (k: number) => (k === 0 || k === 9 ? pr(t, wd(6, 'two', 2), ten + 0.2) : k === 1 || k === 8 ? pr(t, wd(6, 'eleven'), nn + 0.2) : 0);
  const qp = t > how ? ((t - how) * 1.6) % 1 : 0,
    qk = Math.floor((t - how) * 1.6);
  return (
    <g>
      <Paint />
      <Place id="tiles" v={v} d={0.3} />
      <Layer v={v}>
        <ellipse cx={960} cy={AB + 8} rx={600} ry={30} fill="#7a6aa0" opacity={0.2} />
        {AP_SL.map((n, k) => (
          <Column key={k} x={apX(k) + 6} y={AB} w={AW - 12} n={n} u={AU} c="blue" lines={false} glow={pair(k)} />
        ))}
        <g transform={`translate(0 ${mix(-700, 0, drop)}) rotate(${rot} 960 ${cy})`}>
          {AP_SL.map((n, k) => (
            <Column key={k} x={apX(k) + 6} y={AB} w={AW - 12} n={n} u={AU} c="coral" lines={false} glow={pair(9 - k)} />
          ))}
        </g>
        {[0, 1, 2].map((j) => (
          <circle key={j} cx={apX(5) - AGAP / 2 + (j - 1) * 46} cy={AB - 300} r={11} fill={NAVY} />
        ))}
        {AP_SL.map((n, k) => (
          <text key={k} x={apX(k) + AW / 2} y={AB + 50} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={NAVY}>
            {n}
          </text>
        ))}
        {t > fits &&
          AP_SL.map((n, k) => (
            <text key={k} x={apX(k) + AW / 2} y={AB - 210 * AU - 20} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill="#b23a2a" opacity={pr(t, fits, fits + 0.4)}>
              {210 - n}
            </text>
          ))}
        <Card t={t} a={ten} b={how} x={apX(2) + AW / 2} y={AB - 210 * AU - 100} s={52}>
          7 + 203 = 210
        </Card>
        <Card t={t} a={nn} b={how} x={apX(7) + AW / 2} y={AB - 210 * AU - 100} s={52}>
          11 + 199 = 210
        </Card>
        {/* how many? a question mark bounces across the gap, where the columns are hidden */}
        {t > how - 0.2 && (
          <g opacity={pr(t, how - 0.2, how + 0.2)}>
            {[...Array(9)].map((_, j) => (
              <rect key={j} x={apX(5) - AGAP + 20 + j * 20} y={AB - 300 - 20} width={14} height={40} rx={7} fill="#c9d3e6" opacity={0.0} />
            ))}
            <g transform={`translate(${mix(apX(4) + AW / 2, apX(5) + AW / 2, (qk % 2 ? 1 - qp : qp))} ${AB - 420 - Math.sin(qp * Math.PI) * 120}) rotate(${sn(t, 0.6) * 12}) scale(${popIn(t, how - 0.2)})`}>
              <text textAnchor="middle" y={50} fontFamily={fontFamily} fontWeight={800} fontSize={170} fill={GOLDC} stroke={NAVY} strokeWidth={12} paintOrder="stroke">
                ?
              </text>
            </g>
          </g>
        )}
      </Layer>
      <Sparks t={t} n={8} x={300} y={150} w={1300} h={500} c="#fff6c0" r={14} />
      <Pop t={t} a={nums} x={960} y={150} s={90} c={NAVY} edge="#ffffff">
        how many numbers?
      </Pop>
      <text x={1840} y={80} textAnchor="end" fontFamily={fontFamily} fontWeight={700} fontSize={36} fill={NAVY} opacity={0.75}>
        middle columns left out: not to scale
      </text>
    </g>
  );
};

/* the stairs: where the frog lands, from the bottom step to the top */
const STEP0: [number, number] = [700, 990],
  STEP1: [number, number] = [1650, 225];
const land = (k: number): [number, number] => [mix(STEP0[0], STEP1[0], k / 49), mix(STEP0[1], STEP1[1], k / 49)];
/* 7  From seven to two hundred and three is forty nine jumps of four ... Five thousand two hundred and fifty. */
const S7: React.FC<T> = ({t}) => {
  const a0 = L(7) + 0.2,
    forty = wd(7, 'forty'),
    a1 = forty + 0.5,
    fifty = wd(7, 'fifty'),
    first = wd(7, 'first'),
    no = wd(7, 'no'),
    pairs = wd(7, 'pairs'),
    five = wd(7, 'five', 2);
  // hops speed up: hop k starts at hk(k)
  const hk = (k: number) => a0 + (a1 - a0) * Math.sqrt(k / 49),
    p = cl((t - a0) / (a1 - a0)),
    K = Math.min(49, Math.floor(49 * p * p)),
    q = K >= 49 ? 0 : cl((t - hk(K)) / (hk(K + 1) - hk(K)));
  const [x0, y0] = land(K),
    [x1, y1] = land(Math.min(49, K + 1)),
    fx = mix(x0, x1, q),
    fy = mix(y0, y1, q) - Math.sin(q * Math.PI) * 60;
  const v = fly(t, [
    [L(7) - 0.4, 760, 860, 1.45],
    [hk(10), 900, 760, 1.4],
    [hk(30), 1200, 520, 1.35],
    [a1, 1450, 360, 1.35],
    [fifty, 1150, 560, 1.03],
    [first, 820, 860, 1.4],
    [no + 0.4, 800, 880, 1.45],
    [pairs, 1050, 560, 1.03],
    [LE(7) + 0.7, 1060, 560, 1.06],
  ]);
  const lit = pr(t, fifty - 0.3, fifty + 0.6, lin);
  const pairP = pr(t, pairs - 0.4, pairs + 1.2, lin);
  return (
    <g>
      <Paint />
      <Place id="stairs" v={v} d={1}>
        {/* the fifty numbers: a dot where each one lands */}
        {[...Array(50)].map((_, k) => {
          const [x, y] = land(k),
            on = t > hk(k) + 0.02 || k === 0,
            g = k / 49 < lit;
          return on ? (
            <g key={k}>
              <ellipse cx={x} cy={y + 4} rx={16} ry={6} fill={k === 0 ? GOLDC : g ? '#ffcf5a' : '#ffffff'} stroke={INK} strokeWidth={2.5} opacity={k === 0 && t > first ? 1 : 0.9} />
            </g>
          ) : null;
        })}
        {/* the first one glows: it needs no jump */}
        {t > first - 0.2 && <Glow x={STEP0[0]} y={STEP0[1]} r={140} c="#fff0a0" o={0.9 * (1 - pr(t, pairs, pairs + 0.6)) + 0.2} />}
        {/* pairs: first with last, second with second-last ... */}
        {t > pairs - 0.4 &&
          [...Array(25)].map((_, k) => {
            if (k / 25 > pairP) return null;
            const [ax, ay] = land(k),
              [bx, by] = land(49 - k),
              mx = (ax + bx) / 2 + 260 + (25 - k) * 10,
              my = (ay + by) / 2 + 120;
            return <path key={k} d={`M${ax} ${ay}Q${mx} ${my} ${bx} ${by}`} fill="none" stroke={k % 2 ? CORAL : BLUE} strokeWidth={4} opacity={0.85} />;
          })}
        <Frog t={t} x={K >= 49 ? x0 : fx} y={K >= 49 ? y0 - (t > a1 ? Math.abs(sn(t, 0.6)) * 20 : 0) : fy} s={1.3} jump={K >= 49 ? 0 : Math.sin(q * Math.PI)} joy={t > a1} />
        {t < a1 + 0.4 && t > a0 && (
          <g>
            <text x={x0 - 50} y={y0 - 110} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill={NAVY} stroke="#fff" strokeWidth={10} paintOrder="stroke">
              {7 + 4 * K}
            </text>
          </g>
        )}
      </Place>
      <Motes t={t} n={24} c="#ffffff" o={0.6} r={3.5} />
      {/* the jump counter */}
      {t > a0 && t < fifty + 1.2 && (
        <g transform={`translate(1580 ${880}) scale(${popIn(t, a0)})`}>
          <rect x={-250} y={-80} width={500} height={160} rx={36} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
          <text x={-200} y={-14} fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={CORAL}>
            jumps of +4
          </text>
          <text x={-200} y={56} fontFamily={fontFamily} fontWeight={800} fontSize={72} fill={NAVY}>
            {String(K)}
          </text>
        </g>
      )}
      <Pop t={t} a={fifty} b={first - 0.1} x={600} y={300} s={90} c={NAVY} edge="#ffffff">
        49 jumps + 1 = 50
      </Pop>
      <Card t={t} a={first} b={pairs - 0.2} x={1240} y={760} s={60} c="#fff3c0">
        1st term: no jump
      </Card>
      <Card t={t} a={pairs} x={480} y={250} s={64}>
        25 pairs of 210
      </Card>
      {t > five && (
        <g transform={`translate(480 420) scale(${popIn(t, five, 0.4)}) rotate(-3)`}>
          <rect x={-300} y={-80} width={600} height={160} rx={40} fill={BLUE} stroke="#fff" strokeWidth={8} />
          <text y={36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={100} fill="#fff">
            5,250
          </text>
        </g>
      )}
      <Confetti t={t} a={five + 0.1} x={480} y={420} n={40} v={900} life={1.6} />
    </g>
  );
};

/** S = n/2 (a + l), drawn by hand at x,y (s = size). hi: 0 none, 1 S, 2 n, 3 a, 4 l */
const Formula: React.FC<{t: number; a: number; x: number; y: number; s: number; hi?: [number, number, number, number]; c?: string}> = ({t, a, x, y, s, hi = [0, 0, 0, 0], c = CHALK}) => {
  if (t < a) return null;
  const o = (i: number) => pr(t, a + i * 0.12, a + i * 0.12 + 0.25),
    H = (k: number, xx: number, yy: number, r: number) => (hi[k] > 0 ? <circle cx={xx} cy={yy} r={r * (0.9 + 0.1 * sn(t, 0.8))} fill="#fff3a0" opacity={0.35 * hi[k]} /> : null),
    col = (k: number) => (hi[k] > 0.5 ? GOLDC : c);
  return (
    <g transform={`translate(${x} ${y}) scale(${s / 100})`} fontFamily={fontFamily} fontWeight={800}>
      {H(0, 30, -34, 70)}
      {H(1, 222, -100, 60)}
      {H(2, 375, -34, 54)}
      {H(3, 553, -34, 54)}
      <text x={0} y={0} fontSize={100} fill={col(0)} opacity={o(0)}>S</text>
      <text x={90} y={0} fontSize={100} fill={c} opacity={o(1)}>=</text>
      <text x={222} y={-62} textAnchor="middle" fontSize={84} fill={col(1)} opacity={o(2)}>n</text>
      <rect x={180} y={-42} width={84} height={8} rx={4} fill={c} opacity={o(2)} />
      <text x={222} y={44} textAnchor="middle" fontSize={84} fill={c} opacity={o(2)}>2</text>
      <text x={290} y={0} fontSize={100} fill={c} opacity={o(3)}>(</text>
      <text x={345} y={0} fontSize={100} fill={col(2)} opacity={o(3)}>a</text>
      <text x={432} y={0} fontSize={100} fill={c} opacity={o(4)}>+</text>
      <ScriptL x={532} y={0} s={100} c={col(3)} o={o(4)} />
      <text x={592} y={0} fontSize={100} fill={c} opacity={o(4)}>)</text>
    </g>
  );
};

/* 8  So it is half the rectangle, every time ... Mr Mehra opens both eyes. */
const S8: React.FC<T> = ({t}) => {
  const half = wd(8, 'half'),
    sum = wd(8, 'sum'),
    num = wd(8, 'number'),
    first = wd(8, 'first'),
    last = wd(8, 'last'),
    mr = wd(8, 'Mr') - 0.1,
    opens = wd(8, 'opens');
  const face = t > mr;
  const v = face
    ? fly(t, [[mr, 1180, 560, 1.2], [opens, 1300, 460, 1.42], [LE(8) + 0.7, 1310, 450, 1.46]])
    : fly(t, [[L(8) - 0.4, 900, 520, 1.3], [sum - 0.3, 940, 500, 1.2], [num, 960, 500, 1.22], [last + 0.5, 1000, 510, 1.2], [mr, 1060, 520, 1.16]]);
  const hi: [number, number, number, number] = [pr(t, sum, sum + 0.3) * (1 - pr(t, num, num + 0.3)), pr(t, num, num + 0.3) * (1 - pr(t, first, first + 0.3)), pr(t, first, first + 0.3) * (1 - pr(t, last, last + 0.3)), pr(t, last, last + 0.3)];
  // the half rectangle in chalk: big at first, then into the corner
  const every = wd(8, 'every'),
    shrink = pr(t, sum - 0.9, sum - 0.1, eio),
    flipT = pr(t, Math.min(half - 0.2, L(8) + 0.3), Math.min(half + 0.5, L(8) + 1.3), eio);
  const Stair = ({n, w, h, a}: {n: number; w: number; h: number; a: number}) => (
    <g>
      {[...Array(n)].map((_, i) => (
        <rect key={i} x={i * w} y={-(i + 1) * h} width={w - 2} height={(i + 1) * h} fill={BLUE} opacity={0.8} stroke={CHALK} strokeWidth={2} />
      ))}
      <g transform={`rotate(${180 * (1 - a)} ${(n * w) / 2} ${(-(n + 1) * h) / 2}) translate(0 ${(1 - a) * -60})`} opacity={cl(a * 3)}>
        {[...Array(n)].map((_, i) => (
          <rect key={i} x={i * w} y={-(n + 1) * h} width={w - 2} height={(n - i) * h} fill="none" stroke={CORAL} strokeWidth={3} strokeDasharray="6 5" />
        ))}
      </g>
    </g>
  );
  return (
    <g>
      <Paint />
      <Place id="classroom" v={v} d={1}>
        <g transform={`translate(${mix(820, 560, shrink)} ${mix(600, 430, shrink)}) scale(${mix(1.6, 0.8, shrink)})`}>
          <Stair n={8} w={22} h={20} a={flipT} />
          <text x={88} y={46} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={CHALK}>
            half
          </text>
        </g>
        {t > every - 0.1 && (
          <g opacity={1 - shrink}>
            <g transform={`translate(1130 600) scale(${popIn(t, every - 0.1)})`}>
              <Stair n={5} w={34} h={14} a={pr(t, every, every + 0.4)} />
            </g>
            <g transform={`translate(1130 330) scale(${popIn(t, every + 0.3)})`}>
              <Stair n={12} w={12} h={8} a={pr(t, every + 0.3, every + 0.7)} />
            </g>
          </g>
        )}
        <Formula t={t} a={sum - 0.2} x={720} y={440} s={92} hi={hi} />
        <Chalk t={t} a={num} d={0.4} x={920} y={565} s={40} anchor="middle" c={GOLDC}>
          terms
        </Chalk>
        <Chalk t={t} a={first} d={0.4} x={1072} y={565} s={40} anchor="middle" c={GOLDC}>
          first
        </Chalk>
        <Chalk t={t} a={last} d={0.4} x={1232} y={565} s={40} anchor="middle" c={GOLDC}>
          last
        </Chalk>
        {t < opens ? (
          <Sleeper t={t} x={1500} y={1050} />
        ) : (
          <g>
            <Shadow x={1620} y={1050} w={330} />
            <Mehra t={t} id="mehra_point" x={1660} y={1050 - pr(t, opens, opens + 0.3, back) * 10} gh={GH} flip wide={pr(t, opens, opens + 0.3, back)} />
            {/* both eyes open: a ring of little flashes round his head */}
            {[...Array(8)].map((_, i) => {
              const g = (i / 8) * Math.PI * 2,
                p = pr(t, opens, opens + 0.4, eo),
                [hx, hy] = atM('mehra_point', 1660, 1050, GH, 360, 150, true);
              return <path key={i} d={`M${hx + Math.cos(g) * 120 * p} ${hy + Math.sin(g) * 120 * p}l${Math.cos(g) * 34} ${Math.sin(g) * 34}`} stroke={GOLDC} strokeWidth={8} strokeLinecap="round" opacity={1 - pr(t, opens + 0.7, opens + 1.3)} />;
            })}
          </g>
        )}
      </Place>
      <Motes t={t} n={24} c="#fff2c0" o={0.5} r={3.5} />
    </g>
  );
};

/* 9  Start at five, he says, go up by three ... He has not told her the last one. */
const S9: React.FC<T> = ({t}) => {
  const five = wd(9, 'five'),
    three = wd(9, 'three'),
    forty = wd(9, 'forty'),
    smiles = wd(9, 'smiles'),
    last = wd(9, 'last');
  const close = t > wd(9, 'He', 2) - 0.1;
  const MX = 650,
    MY = 1100,
    MG = 900;
  const [fx, fy] = atM('mehra_point', MX, MY, MG, 930, 60);
  const v = close
    ? fly(t, [[wd(9, 'He', 2) - 0.1, 980, 500, 1.22], [last, 1040, 480, 1.3], [LE(9) + 0.7, 1050, 470, 1.33]])
    : fly(t, [[L(9) - 0.4, 900, 520, 1.12], [three, 940, 500, 1.2], [forty + 0.6, 980, 480, 1.26]]);
  const board = (
    <g>
      <Chalk t={t} a={five - 0.1} d={0.4} x={880} y={380} s={76}>a = 5</Chalk>
      <Chalk t={t} a={three - 0.1} d={0.4} x={880} y={480} s={76}>d = 3</Chalk>
      <Chalk t={t} a={forty - 0.1} d={0.4} x={880} y={580} s={76}>n = 40</Chalk>
      <LIs t={t} a={smiles + 0.3} d={0.5} x={1130} y={480} s={76} c={GOLDC}>= ?</LIs>
      <ChalkLine t={t} a={last - 0.1} d={0.5} path="M1190 398C1310 398 1330 518 1220 518C1110 518 1110 408 1200 403C1290 398 1320 488 1270 513" len={560} w={7} c={CORAL} />
    </g>
  );
  return (
    <g>
      <Paint />
      <Place id="classroom" v={v} d={1}>
        {board}
        {!close ? (
          <g>
            <Zoya t={t} id="zoya_done" x={1580} y={1180} gh={1000} mood={t > forty ? 'sly' : 'calm'} lx={-0.8} ly={-0.3} />
            <Desk x={1390} y={770} w={440} h={400} />
            <Mehra t={t} id="mehra_point" x={MX} y={MY} gh={MG} a={sn(t, 2.2) * 0.8} />
            {[five, three, forty].map((a, i) => (
              <Dust key={i} t={t} a={a} x={fx} y={fy} r={34} n={6} />
            ))}
          </g>
        ) : (
          <g>
            <Shadow x={1560} y={1060} w={320} />
            <Mehra t={t} id={t < smiles ? 'mehra_point' : 'mehra_teach'} x={t < smiles ? 1600 : 1570} y={1060} gh={GH} flip={t < smiles} />
            {/* he blows the chalk off his fingertip */}
            {t < smiles && <Dust t={t} a={wd(9, 'He', 2) - 0.05} x={atM('mehra_point', 1600, 1060, GH, 930, 60, true)[0]} y={atM('mehra_point', 1600, 1060, GH, 930, 60, true)[1]} r={50} n={8} />}
          </g>
        )}
      </Place>
      <Motes t={t} n={30} c="#fff2c0" o={0.6} r={3.5} />
      <Pop t={t} a={wd(9, 'told')} x={560} y={930} s={80} c={CORAL} edge="#ffffff">
        no last term!
      </Pop>
    </g>
  );
};

/* 10  But she does not need it ... Two thousand five hundred and forty. */
const S10: React.FC<T> = ({t}) => {
  const forty = wd(10, 'Forty'),
    jumps = wd(10, 'jumps'),
    five = wd(10, 'Five'),
    threes = wd(10, 'threes'),
    two = wd(10, 'two'),
    pairs = wd(10, 'pairs'),
    two2 = wd(10, 'two', 2),
    end = LE(10);
  const ZX = 420,
    ZY = 1060,
    ZG = GH * 1.08;
  const [hx, hy] = atZ('zoya_draw', ZX + sn(t, 1.3) * 6, ZY, ZG, 590, 68);
  // 39 hops of 3 from 5 along the top of the board, landing on the last term
  const C0 = 650,
    C1 = 1070,
    hop = (C1 - C0) / 39,
    nHop = Math.floor(39 * pr(t, five, threes + 0.9, lin)),
    landed = t > two - 0.2;
  const v = fly(t, [[L(10) - 0.4, 760, 520, 1.25], [five, 840, 430, 1.4], [threes + 0.9, 980, 440, 1.3], [two, 980, 470, 1.3], [pairs, 940, 500, 1.26], [two2, 960, 520, 1.2], [end + 0.7, 980, 540, 1.16]]);
  return (
    <g>
      <Paint />
      <Place id="classroom" v={v} d={1}>
        {/* row 1: the hops, from 5 to the last term */}
        <Chalk t={t} a={five - 0.1} d={0.2} x={C0 - 10} y={372} s={50} anchor="end" w={30}>
          5
        </Chalk>
        {[...Array(nHop)].map((_, i) => (
          <path key={i} d={`M${C0 + i * hop} 352q${hop / 2} -30 ${hop} 0`} fill="none" stroke={i % 2 ? CORAL : '#7fd0ff'} strokeWidth={4} strokeLinecap="round" />
        ))}
        {t > threes + 0.9 && (
          <text x={(C0 + C1) / 2} y={406} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#7fd0ff" opacity={pr(t, threes + 0.9, threes + 1.2)}>
            39 jumps of +3
          </text>
        )}
        {/* Mr Mehra's question waits at the end of the hops, and is answered */}
        <LIs t={t} a={0} x={C1 + 24} y={372} s={50} c={GOLDC} o={1 - pr(t, two - 0.3, two)}>
          = ?
        </LIs>
        <LIs t={t} a={two - 0.2} d={0.5} x={C1 + 24} y={372} s={50} c={GOLDC}>
          = 122
        </LIs>
        {landed && <Glow x={C1 + 110} y={356} r={90} c="#fff3a0" o={0.5 * (1 - pr(t, two + 0.3, two + 1.2))} />}
        {/* row 2: 40 numbers, 39 jumps; later the book's formula */}
        <Chalk t={t} a={forty} d={0.6} x={700} y={470} s={50} w={560} o={1 - pr(t, two2 + 0.5, two2 + 0.9)}>
          40 numbers: 39 jumps
        </Chalk>
        <Chalk t={t} a={two2 + 0.9} d={1.0} x={700} y={470} s={50} c={GOLDC} w={600}>
          {'S = n/2 [2a + (n − 1)d]'}
        </Chalk>
        {/* row 3 and row 4: the last term, and the pairs */}
        <Chalk t={t} a={five} d={1.2} x={700} y={548} s={56} w={520}>
          5 + 39 × 3 = 122
        </Chalk>
        <Chalk t={t} a={pairs - 0.3} d={0.9} x={700} y={618} s={56} w={330}>
          20 × 127 =
        </Chalk>
        {t > two2 && (
          <g transform={`translate(1195 614) scale(${popIn(t, two2, 0.4)}) rotate(-4)`}>
            <rect x={-150} y={-56} width={300} height={112} rx={28} fill={BLUE} stroke="#fff" strokeWidth={6} />
            <text y={26} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={72} fill="#fff">
              2,540
            </text>
          </g>
        )}
        <Shadow x={ZX} y={ZY} w={260} />
        <Zoya t={t} id="zoya_draw" x={ZX + sn(t, 1.3) * 6} y={ZY} gh={ZG} mood={t > two2 ? 'happy' : 'calm'} lx={0.7} ly={-0.3} />
        <rect x={hx - 5} y={hy - 4} width={10} height={28} rx={4} fill="#fffdf2" stroke={INK} strokeWidth={2} transform={`rotate(30 ${hx} ${hy})`} />
        {/* he steps in from the right as the hops finish */}
        <Shadow x={1580 + 260 * (1 - pr(t, threes - 0.6, threes + 0.4, eo))} y={1060} w={300} o={0.28 * pr(t, threes - 0.6, threes + 0.4)} />
        <Mehra t={t} id="mehra_peek" x={1580 + 260 * (1 - pr(t, threes - 0.6, threes + 0.4, eo))} o={t < threes - 0.6 ? 0 : 1} y={1060} gh={GH} sag={pr(t, two2, two2 + 0.6)} a={-pr(t, two2, two2 + 0.6) * 2} lx={-0.6} />
      </Place>
      <Motes t={t} n={26} c="#fff2c0" o={0.55} r={3.5} />
      <Confetti t={t} a={two2 + 0.1} x={1195} y={580} n={36} v={800} life={1.6} />
    </g>
  );
};

/* the corridor: two people walking along it */
const Corridor: React.FC<{t: number; v: View; x: number; clock: number; children?: any}> = ({t, v, x, clock, children}) => (
  <Place id="corridor" v={v} d={1}>
    {/* clock hands, over the painted face */}
    <g transform="translate(1435 98)">
      <circle r={46} fill="#fffaf0" opacity={0.92} />
      <rect x={-4} y={-38} width={8} height={40} rx={4} fill={NAVY} transform={`rotate(${clock * 30})`} />
      <rect x={-3} y={-28} width={6} height={30} rx={3} fill={NAVY} transform={`rotate(${(clock * 30) / 12 + 300})`} />
      <circle r={6} fill={GOLDC} />
    </g>
    {children}
  </Place>
);
/* 11  Where did you learn this? ... Mr Mehra had thought the plan was his own. */
const S11: React.FC<T> = ({t}) => {
  const gauss = wd(11, 'Gauss'),
    about = wd(11, 'about'),
    teacher = wd(11, 'teacher'),
    peace = wd(11, 'peace'),
    mr = wd(11, 'Mr') - 0.15,
    own = wd(11, 'own');
  const past = t > gauss + 0.5 && t < mr;
  const walk = (t - L(11)) * 70,
    bob = (s: number) => Math.abs(Math.sin((t * 2.2 + s) * Math.PI)) * 8;
  const spin = t < gauss ? 2 + (t - L(11)) * 0.3 : 2 - (t - gauss) * 30;
  const vC = t < gauss + 0.5 ? fly(t, [[L(11) - 0.4, 820, 600, 1.2], [wd(11, 'Everybody'), 900, 600, 1.25], [gauss - 0.6, 1300, 330, 1.5], [gauss + 0.5, 1430, 220, 1.7]]) : fly(t, [[mr, 1100, 520, 1.35], [own, 1080, 480, 1.55], [LE(11) + 0.7, 1080, 470, 1.6]]);
  const vT = fly(t, [[gauss + 0.5, 960, 420, 1.3], [about + 0.5, 960, 520, 1.08], [teacher, 700, 440, 1.25], [mr, 640, 420, 1.35]]);
  return (
    <g>
      <Paint />
      {!past && (
        <g>
          <Corridor t={t} v={vC} x={walk} clock={spin}>
            {t < mr ? (
              <g>
                <Shadow x={700 + walk} y={1040} w={280} />
                <Mehra t={t} id="mehra_teach" x={700 + walk} y={1040 - bob(0)} gh={GH} lx={0.6} />
                <Shadow x={1040 + walk} y={1040} w={240} />
                <Zoya t={t} id="zoya_done" x={1040 + walk} y={1040 - bob(0.4)} gh={GH} mood={t > wd(11, 'Everybody') ? 'happy2' : 'calm'} lx={-0.6} />
              </g>
            ) : (
              <g>
                <Shadow x={1080} y={1040} w={300} />
                <Mehra t={t} id="mehra_peek" x={1080} y={1040} gh={GH} sag={pr(t, own, own + 0.6)} a={-pr(t, own, own + 0.6) * 3} />
                <Zoya t={t} id="zoya_done" x={1500} y={1040} gh={GH} mood="happy2" lx={-0.8} />
              </g>
            )}
          </Corridor>
          <Motes t={t} n={30} c="#fff2c0" o={0.6} r={3.5} />
          <Card t={t} a={wd(11, 'Where')} b={wd(11, 'Everybody') - 0.1} x={760} y={125} s={60}>
            Where from?
          </Card>
          <Card t={t} a={wd(11, 'Everybody')} b={gauss - 0.7} x={1330} y={200} s={60} c="#ffe7a8">
            Everybody knows.
          </Card>
          {t > mr && (
            <g transform={`translate(${520 + sn(t, 2.1) * 10} ${300 + pr(t, own, own + 1.2) * 160})`}>
              <path d={`M0 ${70 * (1 - 0.5 * pr(t, own, own + 1.2))}Q${sn(t, 0.9) * 20} 200 30 330`} stroke={INK} strokeWidth={3} fill="none" />
              <g transform={`scale(${1.25 - 0.5 * pr(t, own - 0.2, own + 1.2)}) rotate(${sn(t, 0.25) * 8 * pr(t, own, own + 0.4)})`}>
                <ellipse rx={120} ry={74} fill={GOLDC} stroke={INK} strokeWidth={5} />
                <ellipse cx={-50} cy={-30} rx={26} ry={14} fill="#fff" opacity={0.6} />
                <text y={16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={NAVY}>
                  MY PLAN
                </text>
              </g>
            </g>
          )}
        </g>
      )}
      {past && (
        <g>
          <Place id="oldtown" v={vT} d={0.9}>
            <Carriage t={t} x={mix(-300, 2200, pr(t, gauss + 0.5, mr, lin))} y={890} s={1.0} />
            {/* the old teacher wanted some peace too: z's from an upper window */}
            {t > teacher - 0.3 && <Zzz t={t} x={330} y={430} s={80} o={pr(t, teacher - 0.3, teacher + 0.2)} />}
            {t > peace - 0.3 && <Glow x={300} y={470} r={90} c="#fff3a0" o={0.6 * pr(t, peace - 0.3, peace)} />}
          </Place>
          <rect width={1920} height={1080} fill="#fff6dc" opacity={0.18} />
          <Card t={t} a={gauss + 0.6} x={1360} y={220} s={64} c="#fffaf0">
            Gauss, Germany
          </Card>
          <Card t={t} a={about} x={1360} y={340} s={58} c="#ffe7a8">
            about 240 years ago
          </Card>
        </g>
      )}
      <Whip t={t} a={gauss + 0.25} d={0.5} />
      <Whip t={t} a={mr - 0.25} d={0.5} />
    </g>
  );
};

/* 12  But the first man to write the story down ... there it lies. He was right. */
const S12: React.FC<T> = ({t}) => {
  const write = wd(12, 'write'),
    hund = wd(12, 'hundred'),
    trick = wd(12, 'trick'),
    only = wd(12, 'Only'),
    slate = wd(12, 'slate'),
    there = wd(12, 'there'),
    right = wd(12, 'right');
  const v = knock(
    fly(t, [[L(12) - 0.4, 760, 480, 1.3], [trick + 0.3, 800, 470, 1.3], [only + 0.3, 1100, 470, 1.15], [wd(12, 'boy'), 500, 640, 1.3], [slate, 380, 700, 1.5], [right + 0.5, 360, 680, 1.55], [LE(12) + 0.7, 380, 690, 1.58]]),
    t,
    slate + 0.15,
    10,
  );
  const roll = pr(t, L(12), write + 0.6, eo);
  const fall = pr(t, slate - 0.35, slate + 0.15, ei);
  return (
    <g>
      <Paint />
      <Place id="oldschool" v={v} d={1}>
        {/* the oldest account, 1856 */}
        <g opacity={1 - pr(t, only + 0.5, only + 1.1)}>
          <Scroll x={800} y={180} w={520} h={560} p={roll}>
            <text x={0} y={90} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={70} fill="#6a4214">
              1856
            </text>
            <text x={0} y={140} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={40} fill="#8a6234">
              the first account
            </text>
            <text x={0} y={260} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={62} fill="#6a4214">
              1 to 100?
            </text>
            <g transform="translate(-60 430)">
              {[1, 2, 3, 4].map((h, i) => (
                <rect key={i} x={i * 30} y={-h * 26} width={26} height={h * 26} fill={BLUE} stroke={INK} strokeWidth={2} />
              ))}
              {[1, 2, 3, 4].map((h, i) => (
                <rect key={i} x={i * 30} y={-130} width={26} height={(5 - h) * 26} fill={CORAL} stroke={INK} strokeWidth={2} />
              ))}
            </g>
            <text x={0} y={500} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={40} fill="#8a6234">
              the trick?
            </text>
          </Scroll>
          <ChalkLine t={t} a={hund} d={0.3} path="M610 420L990 450" len={400} w={12} c="#c0392b" />
          <ChalkLine t={t} a={trick - 0.1} d={0.3} path="M640 540L960 700M960 540L640 700" len={760} w={12} c="#c0392b" />
        </g>
        {/* a long sum in equal steps, drifting across the beams */}
        {t > only + 0.8 && (
          <g opacity={pr(t, only + 0.8, only + 1.2) * (1 - pr(t, slate - 0.6, slate))}>
            {[...Array(9)].map((_, i) => {
              const x = 560 + i * 150 - (t - only) * 50;
              return (
                <g key={i}>
                  <Slate x={x} y={330} w={120} a={sn(t, 2, i * 0.2) * 3}>
                    <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={40} fill={CHALK}>
                      {i === 4 ? '...' : '+d'}
                    </text>
                  </Slate>
                </g>
              );
            })}
          </g>
        )}
        {/* the pile of slates on the master's high desk, and the boy's slate dropping on top */}
        <g>
          {[0, 1, 2, 3].map((i) => (
            <Slate key={i} x={300 + (i % 2) * 6} y={662 - i * 12} w={170} a={-90 + (i - 1.5) * 3} />
          ))}
          {t > slate - 0.5 && (
            <g transform={`translate(${mix(600, 320, fall)} ${mix(380, 590, fall)}) rotate(${mix(-30, -5, fall)})`}>
              <Slate x={0} y={0} w={300} a={0}>
                <Chalk t={t} a={there} d={0.35} x={0} y={-12} s={46} anchor="middle" w={130}>
                  there
                </Chalk>
                <Chalk t={t} a={there + 0.3} d={0.4} x={0} y={50} s={46} anchor="middle" w={150}>
                  it lies
                </Chalk>
              </Slate>
            </g>
          )}
          <Dust t={t} a={slate + 0.15} x={320} y={630} r={70} n={10} />
          {t > right && (
            <g transform={`translate(500 470) scale(${popIn(t, right, 0.4)})`}>
              <circle r={60} fill="#3bb36b" stroke="#fff" strokeWidth={8} />
              <path d="M-28 2L-6 24L30 -22" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </g>
      </Place>
      <Motes t={t} n={34} c="#fff2c0" o={0.65} r={3.5} />
      <Pop t={t} a={only + 0.4} b={slate - 0.6} x={1000} y={900} s={84} c={GOLDC}>
        equal steps
      </Pop>
      <text x={1840} y={1030} textAnchor="end" fontFamily={fontFamily} fontWeight={700} fontSize={40} fill={NAVY} stroke="#fffaf0" strokeWidth={8} paintOrder="stroke">
        the story as first written, 1856
      </text>
    </g>
  );
};

/* 13  Why does it never fail? ... On one, two, four, eight, the twin does not fit. */
const AP13 = [3, 7, 11, 15, 19, 23];
const U13 = 14,
  B13 = 900,
  X13 = 300,
  W13 = 88;
const G13 = [1, 2, 4, 8],
  U13b = 38,
  X13b = 1080,
  W13b = 96;
const S13: React.FC<T> = ({t}) => {
  const why = wd(13, 'Why'),
    equal = wd(13, 'equal'),
    front = wd(13, 'front'),
    back2 = wd(13, 'back'),
    on = wd(13, 'On'),
    eight = wd(13, 'eight'),
    twin = wd(13, 'twin'),
    fit = wd(13, 'fit');
  const v = fly(t, [[L(13) - 0.4, 620, 600, 1.2], [equal, 600, 620, 1.15], [front, 580, 660, 1.22], [back2, 640, 640, 1.22], [on - 0.3, 900, 580, 1.0], [eight, 1230, 600, 1.25], [fit, 1260, 600, 1.3], [LE(13) + 0.7, 1270, 610, 1.35]]);
  const fp = pr(t, front, front + 2.6, lin),
    bp = pr(t, back2, back2 + 2.6, lin);
  // the 1, 2, 4, 8 staircase: its twin comes down crooked
  const gIn = (k: number) => (t > [wd(13, 'one'), wd(13, 'two'), wd(13, 'four'), eight][k] ? pr(t, [wd(13, 'one'), wd(13, 'two'), wd(13, 'four'), eight][k], [wd(13, 'one'), wd(13, 'two'), wd(13, 'four'), eight][k] + 0.3, back) : 0);
  const land = pr(t, twin - 0.4, twin + 0.2, ei),
    tilt = pr(t, twin + 0.1, twin + 0.5, back) * 5;
  const tileFall = Math.max(0, t - fit + 0.1);
  return (
    <g>
      <Paint />
      <Place id="tiles" v={v} d={0.3} />
      <Layer v={v}>
        <ellipse cx={X13 + 3 * W13} cy={B13 + 8} rx={360} ry={24} fill="#7a6aa0" opacity={0.2} />
        {AP13.map((n, k) => (
          <Column key={k} x={X13 + k * W13 + 6} y={B13} w={W13 - 12} n={n} u={U13} c="blue" lines={false} glow={t > front && Math.floor(fp * 6) === k ? 0.6 : 0} />
        ))}
        {AP13.map((n, k) => (
          <Column key={k} x={X13 + k * W13 + 6} y={B13 - 26 * U13} w={W13 - 12} n={26 - n} u={U13} c="coral" down lines={false} glow={t > back2 && 5 - Math.floor(bp * 6) === k ? 0.6 : 0} />
        ))}
        {AP13.map((n, k) => (
          <text key={k} x={X13 + k * W13 + W13 / 2} y={B13 + 48} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
            {n}
          </text>
        ))}
        {AP13.map((n, k) => (
          <text key={k} x={X13 + k * W13 + W13 / 2} y={B13 - 26 * U13 - 18} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#b23a2a">
            {26 - n}
          </text>
        ))}
        {/* +4 from the front along the bottom row; -4 from the back along the top row */}
        {t > front &&
          [0, 1, 2, 3, 4].map((k) => {
            const a = front + k * 0.45;
            if (t < a) return null;
            const x0 = X13 + k * W13 + W13 / 2,
              x1 = x0 + W13,
              y = B13 + 66;
            return (
              <g key={k} opacity={pr(t, a, a + 0.25)}>
                <path d={`M${x0 + 8} ${y}Q${(x0 + x1) / 2} ${y + 40} ${x1 - 8} ${y}`} fill="none" stroke={BLUE} strokeWidth={5} strokeLinecap="round" />
                <text x={(x0 + x1) / 2} y={y + 78} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={BLUE}>
                  +4
                </text>
              </g>
            );
          })}
        {t > back2 &&
          [5, 4, 3, 2, 1].map((k, j) => {
            const a = back2 + j * 0.45;
            if (t < a) return null;
            const x0 = X13 + k * W13 + W13 / 2,
              x1 = x0 - W13,
              y = B13 - 26 * U13 - 62;
            return (
              <g key={k} opacity={pr(t, a, a + 0.25)}>
                <path d={`M${x0 - 8} ${y}Q${(x0 + x1) / 2} ${y - 40} ${x1 + 8} ${y}`} fill="none" stroke="#c0392b" strokeWidth={5} strokeLinecap="round" />
                <text x={(x0 + x1) / 2} y={y - 50} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#c0392b">
                  {'−4'}
                </text>
              </g>
            );
          })}
        <Card t={t} a={equal} b={front - 0.1} x={X13 + 3 * W13} y={B13 - 26 * U13 - 140} s={56}>
          equal steps
        </Card>
        <Card t={t} a={back2 + 1.6} b={on - 0.1} x={X13 + 3 * W13} y={B13 - 13 * U13} s={56} c="#fff3c0">
          every pair: 26
        </Card>
        {/* 1, 2, 4, 8 */}
        <ellipse cx={X13b + 2 * W13b} cy={B13 + 8} rx={260} ry={22} fill="#7a6aa0" opacity={0.2 * gIn(0)} />
        {G13.map((n, k) => (
          <g key={k}>
            <Column x={X13b + k * W13b + 6} y={B13} w={W13b - 12} n={n * gIn(k)} u={U13b} c="gold" />
            {gIn(k) > 0 && (
              <text x={X13b + k * W13b + W13b / 2} y={B13 + 48} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
                {n}
              </text>
            )}
          </g>
        ))}
        {t > twin - 0.6 && (
          <g transform={`translate(0 ${mix(-500, 0, land)}) rotate(${tilt} ${X13b + 2 * W13b} ${B13 - 9 * U13b})`}>
            {G13.map((n, k) => {
              const h = G13[3 - k],
                isFall = k === 0;
              const top = B13 - 9 * U13b;
              return (
                <g key={k}>
                  <Column x={X13b + k * W13b + 6} y={top} w={W13b - 12} n={isFall ? h - 1 : h} u={U13b} c="grey" down />
                  {isFall && (
                    <g transform={`translate(0 ${200 * tileFall * tileFall * 4}) rotate(${tileFall * 200} ${X13b + W13b / 2} ${top + (h - 0.5) * U13b})`} opacity={cl(1 - tileFall * 0.8)}>
                      <Column x={X13b + 6} y={top + (h - 1) * U13b} w={W13b - 12} n={1} u={U13b} c="grey" down />
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        )}
        {t > twin + 0.4 &&
          [9, 6, 6, 9].map((s, k) => (
            <g key={k} transform={`translate(${X13b + k * W13b + W13b / 2} ${B13 - 9 * U13b - 40}) scale(${popIn(t, twin + 0.4 + k * 0.1)})`}>
              <circle r={34} fill={s === 9 ? GOLDC : CORAL} stroke={NAVY} strokeWidth={4} />
              <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
                {s}
              </text>
            </g>
          ))}
        <Shadow x={1680} y={B13 + 10} w={240} />
        <Zoya t={t} id="zoya_done" x={1680} y={B13 + 10} gh={640} mood={t > fit ? 'sly' : 'calm'} lx={-0.8} ly={0.4} />
      </Layer>
      <Sparks t={t} n={8} x={200} y={150} w={1500} h={500} c="#fff6c0" r={14} />
      <Pop t={t} a={why} b={equal - 0.1} x={960} y={170} s={90} c={NAVY} edge="#ffffff">
        never fails?
      </Pop>
      <Pop t={t} a={fit} x={800} y={170} s={86} c={CORAL} edge="#ffffff">
        no fit: not an AP
      </Pop>
    </g>
  );
};

/* 14  By Friday ... Then thirty one heads go down on thirty one desks. */
const S14: React.FC<T> = ({t}) => {
  const friday = wd(14, 'Friday'),
    monday = wd(14, 'Monday'),
    thirty = wd(14, 'Thirty') - 0.25,
    together = wd(14, 'together'),
    five = wd(14, 'Five'),
    then = wd(14, 'Then') - 0.1,
    heads = wd(14, 'heads'),
    desks = wd(14, 'desks');
  const shot = t < monday - 0.3 ? 1 : t < thirty ? 2 : 3;
  const v1 = fly(t, [[L(14) - 0.4, 960, 520, 1.1], [monday - 0.3, 1060, 500, 1.18]]);
  const v2 = fly(t, [[monday - 0.3, 960, 440, 1.5], [thirty, 960, 450, 1.42]]);
  const v3 = fly(t, [[thirty, 960, 560, 1.08], [five, 960, 600, 1.12], [then, 960, 560, 1.05], [desks + 1, 900, 600, 1.12], [LE(14) + 7, 820, 640, 1.22]], 0.7);
  const drop = (i: number) => pr(t, together - 0.15 + rnd(i) * 0.06, together + 0.1 + rnd(i) * 0.06, ei);
  const down = (i: number) => pr(t, heads - 0.4 + rnd(i * 3) * 0.6, heads + 0.2 + rnd(i * 3) * 0.6, eio);
  const noteP = pr(t, desks, LE(14) + 5, lin);
  // on each desk: the pens drop all at once, then the answer. Drawn row by row, so that nobody in front has them on the face
  const onDesk = (i: number) => {
    const p = SEATS[i];
    return (
      <>
        {t < together - 0.2 || ((i === 23 || i === 24) && t > then + 0.2) ? null : (
          <Pen x={p.x + 34 * p.s} y={p.y - mix(70, 8, drop(i)) * p.s} l={70 * p.s} a={mix(-60, 6, drop(i))} />
        )}
        {t > five && p.s >= 0.9 && (
          <g opacity={1 - pr(t, then, then + 0.4)} transform={`translate(${p.x - 10 * p.s} ${p.y + 2}) scale(${popIn(t, five + rnd(i) * 0.4) * p.s * 0.8})`}>
            <rect x={-88} y={-24} width={176} height={48} rx={8} fill="#fffaf0" stroke={NAVY} strokeWidth={3} />
            <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={NAVY}>
              500,500
            </text>
          </g>
        )}
      </>
    );
  };
  return (
    <g>
      <Paint />
      {shot === 1 && (
        <g>
          <Place id="classroom" v={v1} d={1}>
            <g transform="translate(600 560) scale(1)">
              {[...Array(8)].map((_, i) => (
                <rect key={i} x={i * 22} y={-(i + 1) * 20} width={20} height={(i + 1) * 20} fill={BLUE} opacity={0.75} stroke={CHALK} strokeWidth={2} />
              ))}
              {[...Array(8)].map((_, i) => (
                <rect key={i} x={i * 22} y={-180} width={20} height={(8 - i) * 20} fill={CORAL} opacity={0.6} stroke={CHALK} strokeWidth={2} />
              ))}
            </g>
            <Formula t={t} a={0} x={830} y={470} s={80} />
            <Shadow x={1580} y={1050} w={320} />
            <Mehra t={t} id="mehra_teach" x={1580} y={1050} gh={GH} a={sn(t, 1.6) * 1.2} />
          </Place>
          <Card t={t} a={friday - 0.1} x={360} y={200} s={70} c={CORAL} fg="#fff">
            FRIDAY
          </Card>
          <Motes t={t} n={26} c="#fff2c0" o={0.55} r={3.5} />
        </g>
      )}
      {shot === 2 && (
        <g>
          <Place id="classroom" v={v2} d={1}>
            <Chalk t={t} a={wd(14, 'writes')} d={1.2} x={960} y={460} s={80} anchor="middle" w={860}>
              1 + 2 + 3 + ... + 1000
            </Chalk>
          </Place>
          <Card t={t} a={monday - 0.2} x={360} y={200} s={70} c={BLUE} fg="#fff">
            MONDAY
          </Card>
        </g>
      )}
      {shot === 3 && (
        <g>
          <Place id="desks" v={v3} d={1}>
            <Class t={t} skip={[ZSEAT, 23, 24]} write={t < together ? 1 : 0} down={down} onDesk={onDesk} />
            {/* the two front-left pupils: Mr Mehra's desk comes in front of them, so they fade as it arrives */}
            <g opacity={1 - pr(t, then - 0.3, then + 0.2)}>
              {[23, 24].map((i) => (
                <Student key={i} t={t} x={SEATS[i].x} y={SEATS[i].y} s={SEATS[i].s} seed={i + 1} down={down(i)} write={t < together ? 1 : 0} />
              ))}
            </g>
            {[23, 24].map((i) => (
              <React.Fragment key={i}>{onDesk(i)}</React.Fragment>
            ))}
            {/* Zoya at her own desk: only what shows above the desk top */}
            <clipPath id="zdesk">
              <rect x={0} y={-200} width={1920} height={1104} />
            </clipPath>
            <g clipPath="url(#zdesk)">
              {t < then ? <SeatedZoya t={t} mood="happy2" ly={0.6} /> : null}
              <g opacity={t < then ? 0 : 1}>
                <Zoya t={t} id="zoya_sleep" x={1490} y={900 + (1395 - 440) * ((820 * 1516) / 1617 / 1516)} gh={820} shut={1} mood="happy2" />
              </g>
            </g>
            {t > heads && <Zzz t={t} x={1420} y={700} s={56} />}
            {/* the wedding note drifts in through the window */}
            {t > desks - 0.5 && <Note x={mix(150, 980, noteP) + sn(t, 2.6) * 50} y={mix(250, 560, noteP) + sn(t, 1.9) * 30} s={1.2} a={sn(t, 1.5) * 25} c={CORAL} o={pr(t, desks - 0.5, desks)} />}
          </Place>
          {/* in front: Mr Mehra asleep at his own desk */}
          <Layer v={v3} d={1.15}>
            <g opacity={pr(t, then - 0.3, then + 0.3)}>
              <Sleeper t={t} x={190} y={1200} gh={760} z={t > heads} />
            </g>
          </Layer>
          <Motes t={t} n={34} c="#fff2c0" o={0.6} r={3.5} />
          {t > five && t < then && (
            <g transform={`translate(960 170) scale(${popIn(t, five, 0.4)})`}>
              <rect x={-300} y={-76} width={600} height={152} rx={38} fill={BLUE} stroke="#fff" strokeWidth={8} />
              <text y={34} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={96} fill="#fff">
                500,500
              </text>
            </g>
          )}
          <Confetti t={t} a={five + 0.1} x={960} y={170} n={50} v={1000} life={1.8} />
        </g>
      )}
      <Recap
        t={t}
        a={LE(14) + 1.3}
        rows={['Equal steps: an AP. The step is d.', 'Number of terms = jumps + 1.', 'Turn a twin over: each pair is first + last.', 'S = n/2 (a + l) = n/2 [2a + (n − 1)d]', 'Unequal steps: the twin does not fit.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: [CHALK, 960, 450]},
  {C: S3, k: 'dis'},
  {C: S4, k: 'dis'},
  {C: S5, from: ['#ffffff', 960, 450]},
  {C: S6, from: [BLUE, 1200, 360]},
  {C: S7, k: 'zoom'},
  {C: S8, from: [GOLDC, 520, 420]},
  {C: S9, k: 'cut'},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#ffffff', 960, 540]},
  {C: S12, k: 'dis'},
  {C: S13, from: [CORAL, 960, 540]},
  {C: S14, from: [GOLDC, 1500, 540]},
];
