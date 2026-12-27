// "How Do You Find One Book in a Million?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Rays, Roll, Sparks, Txt, Clouds, blink, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Actor, Beard, Book, BookRow, Calendar, Cup, Glass, INK, LalCount, Looks, Paint, PLUM, RainCloud, Ribbon, STEPS, Scale, Scissors, Shafts, SkateSparks, Stamp, Steam, Sun, TARGET, Thermo, Throne, TOMATO, ROBIN, HONEY, Zebra, fmt, lalBook, popIn, pt, spineC, topOf} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* ---- shared sets ---- */
/** the throne room: the queen on her throne on the golden dais. pose = which queen; h = Lal's height at this depth */
const QX = 960,
  QY = 792,
  QH = 640;
const ThroneRoom: React.FC<{t: number; v: View; pose?: 'queen_sit' | 'queen_demand' | 'queen_read'; mood?: any; lx?: number; ly?: number; sq?: number; children?: any; front?: any; throne?: boolean}> = ({t, v, pose = 'queen_sit', mood = 'calm', lx = 0, ly = 0, sq = 0, children, front, throne = true}) => (
  <g>
    <Place id="throne" v={v} d={1}>
      <Shafts t={t} x0={-200} o={0.9} />
      {throne && <Throne x={QX} y={QY} h={440} />}
      {children}
      <Actor t={t} id={pose} x={pose === 'queen_demand' ? QX - 40 : QX} y={QY} h={QH} mood={mood} lx={lx} ly={ly} sq={sq} seed={0.2} />
      {front}
    </Place>
    <Motes t={t} n={30} c="#fff3c0" r={4} />
  </g>
);
/** a point on the bookroad's road at fraction q (0 near left, 1 at the horizon) and the scale of things there */
const road = (q: number): [number, number, number] => {
  const x = mix(220, 1800, q),
    y = mix(1062, 872, q),
    s = Math.pow(mix(1, 0.16, q), 1.15);
  return [x, y, s];
};

/** the height of the tops of the painted books above a point of the bookroad */
const bookTop = (x: number) => kf(x, [[300, 350], [700, 480], [1100, 620], [1500, 760], [1800, 850]], lin);
/** a whip: white streaks that cover a cut inside a scene */
const Whip: React.FC<{t: number; a: number}> = ({t, a}) => {
  const q = (t - a) / 0.36;
  if (q < -1 || q > 1) return null;
  const o = 1 - Math.abs(q);
  return (
    <g opacity={o}>
      <rect width={1920} height={1080} fill="#fff8ea" opacity={o * 0.85} />
      {[...Array(14)].map((_, i) => (
        <rect key={i} x={-400 + ((q + 1) * 1400 + rnd(i) * 900) % 2600 - 300} y={rnd(i * 3) * 1080} width={500 + rnd(i * 5) * 700} height={10 + rnd(i * 7) * 30} rx={14} fill={i % 2 ? '#ffd98a' : '#ffffff'} />
      ))}
    </g>
  );
};

/* 0  The queen does not like waiting ... before her tea is cold. */
const S0: React.FC<T> = ({t}) => {
  const cut = wd(0, 'She') - 0.15,
    mil = wd(0, 'one'),
    sit = wd(0, 'before') - 0.1,
    tea = wd(0, 'tea');
  if (t < cut) {
    const v = fly(t, [[0, 960, 560, 1.03], [mil, 960, 520, 1.38], [cut, 960, 505, 1.55]]);
    const n = Math.round(1000000 * pr(t, mil - 0.1, wd(0, 'books') + 0.2, (x) => x * x * (3 - 2 * x)));
    return (
      <g>
        <Paint />
        <Place id="hall" v={v} d={1}>
          <Shafts t={t} x0={300} />
          {/* little books flying down the hall like birds */}
          {[...Array(9)].map((_, i) => {
            const q = ((t * 0.16 + rnd(i)) % 1),
              x = mix(960 + (rnd(i * 3) - 0.5) * 200, rnd(i * 5) > 0.5 ? 1900 : 20, q * q),
              y = mix(520, 200 + rnd(i * 7) * 500, q * q),
              f = Math.sin(t * 9 + i) * 0.6;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${0.3 + q * q * 2.6})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
                <path d={`M0 0L-46 ${-20 - f * 30}L-46 ${16 - f * 30}L0 30Z`} fill={spineC(i)} />
                <path d={`M0 0L46 ${-20 - f * 30}L46 ${16 - f * 30}L0 30Z`} fill={mixc(spineC(i), '#ffffff', 0.3)} />
                <path d="M0 0L-38 -14L-38 18L0 26Z" fill="#fff7e6" opacity={0.9} />
              </g>
            );
          })}
        </Place>
        <Motes t={t} n={50} c="#fff3c0" r={4.5} vx={6} vy={-10} />
        <Pop t={t} a={wd(0, 'biggest')} b={mil - 0.05} x={960} y={190} s={86} c="#fff7e2" edge={PLUM}>
          the biggest library
        </Pop>
        {t > mil - 0.1 && (
          <g transform={`translate(960 210) scale(${popIn(t, mil - 0.1)})`}>
            <Ribbon x={0} y={0} s={110} c={PLUM} fg="#ffe9a0">
              {fmt(n)}
            </Ribbon>
            <Txt x={0} y={135} s={54} c="#fff">
              BOOKS
            </Txt>
          </g>
        )}
        <Whip t={t} a={cut} />
      </g>
    );
  }
  // in the throne room: the order, then the tea
  const v = knock(fly(t, [[cut, 1020, 560, 1.06], [wd(0, 'six'), 1060, 540, 1.12], [sit, 1000, 560, 1.1], [tea, 960, 640, 1.52], [LE(0) + 0.6, 955, 640, 1.58]]), t, sit + 0.15, 10);
  const words: [string, string, number?][] = [['seven', '7'], ['hundred', '700'], ['thirtyone', '731'], ['thousand', '731,000'], ['hundred', '731,400', 2], ['six', '731,406']];
  let num = '';
  for (const [w, s, n] of words) if (t >= wd(0, w, n || 1)) num = s;
  const demand = t < sit;
  const [fx, fy] = pt('queen_demand', QX - 40, QY, QH, 905, 345);
  const [cx, cy] = pt('queen_sit', QX, QY, QH, 290, 575);
  return (
    <g>
      <Paint />
      <ThroneRoom t={t} v={v} pose={demand ? 'queen_demand' : 'queen_sit'} mood={demand ? 'sour' : t > tea ? 'sly' : 'sour'} lx={demand ? 0.6 : 0} ly={t > tea ? 0.6 : 0} sq={demand ? 0 : 0.6 * (1 - pr(t, sit, sit + 0.35, back))}
        front={
          <g>
            {!demand && <Steam t={t} x={cx} y={cy} s={0.32} />}
            {!demand && <Sparks t={t - sit} n={t > sit && t < sit + 1 ? 10 : 0} x={QX - 160} y={QY - 300} w={320} h={300} r={22} c="#fff2a0" />}
          </g>
        }
      />
      {demand && num && (
        <g>
          {(() => {
            const [sx, sy] = proj(v, fx, fy);
            return (
              <g>
                <path d={`M${sx + 20} ${sy}Q${sx + 160} ${sy - 140} ${1330} ${330}`} stroke="#fff" strokeWidth={8} fill="none" strokeDasharray="4 18" strokeLinecap="round" opacity={0.85} />
                <Glow x={1420} y={300} r={330} c="#fff2a0" o={0.6} />
                <g transform={`translate(1420 300) scale(${popIn(t, wd(0, 'seven'))}) rotate(${-3 + sn(t, 3) * 1.5})`}>
                  <Ribbon x={0} y={0} s={100} c={TOMATO}>
                    {num}
                  </Ribbon>
                </g>
              </g>
            );
          })()}
        </g>
      )}
      {!demand && <g transform={`translate(1640 640) scale(${popIn(t, tea - 0.2)})`}><Thermo t={t} x={0} y={0} heat={0.95} s={0.9} /></g>}
      <Whip t={t} a={cut} />
    </g>
  );
};

/* 1  There are two librarians ... Book three. */
const S1: React.FC<T> = ({t}) => {
  const go = wd(1, 'begins') - 0.2,
    lalW = wd(1, 'Lal');
  if (t < go) {
    // the balcony: two librarians arrive; one of them does not stay
    const v = fly(t, [[L(1) - 0.4, 960, 600, 1.04], [wd(1, 'first'), 960, 600, 1.06], [lalW, 760, 640, 1.3], [go, 740, 650, 1.38]]);
    const lx = mix(-300, 700, pr(t, L(1) - 0.3, wd(1, 'two') + 0.3, eo)),
      bout = wd(1, 'first') + 0.1,
      bx = t < bout ? mix(2300, 1300, pr(t, L(1) - 0.2, wd(1, 'librarians'), eo)) : mix(1300, 2700, pr(t, bout, bout + 0.55, ei)),
      gust = cl(1 - Math.abs(t - bout - 0.5) / 0.6),
      late = t > bout + 1.4; // Lal notices the gust a full second late
    return (
      <g>
        <Paint />
        <Place id="balcony" v={v} d={1}>
          <Shafts t={t} x0={500} />
          <Actor t={t} id={t < wd(1, 'careful') - 0.2 ? 'lal_walk' : 'lal_look'} x={lx} y={1060} h={720} mood={late && t < bout + 2.6 ? 'shock' : t > wd(1, 'careful') ? 'sly' : 'calm'} lx={late ? 0.8 : 0.3} seed={0.7} a={gust * -2} />
          {t < bout + 0.6 && <Actor t={t} id={t < wd(1, 'librarians') - 0.1 || t > bout ? 'bina_skate' : 'bina_stop'} flip={t < wd(1, 'librarians') - 0.1} x={bx} y={1062} h={720} mood="happy2" lx={-0.6} seed={0.4} />}
          <SkateSparks t={t} a={wd(1, 'librarians') - 0.3} x={1300} y={1058} dir={1} />
          {gust > 0 &&
            [...Array(8)].map((_, i) => {
              const q = (t * 2 + rnd(i)) % 1;
              return <path key={i} d={`M${1500 - q * 1400} ${600 + i * 50}q60 -20 120 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={gust * Math.sin(q * Math.PI)} strokeLinecap="round" />;
            })}
        </Place>
        <Motes t={t} n={34} />
        {t > wd(1, 'two') && t < bout + 0.2 && (
          <g transform={`translate(960 170) scale(${popIn(t, wd(1, 'two'))})`}>
            <Ribbon x={0} y={0} s={70} c={PLUM} fg="#ffe9a0">
              2 LIBRARIANS
            </Ribbon>
          </g>
        )}
        {t > lalW - 0.1 && (
          (() => {
            const [sx, sy] = proj(v, lx + 60, topOf('lal_walk', 1060, 720) - 60);
            return <Ribbon x={sx} y={Math.max(110, sy)} s={56} c={ROBIN} fg={INK} p={popIn(t, lalW - 0.1)}>LAL</Ribbon>;
          })()
        )}
      </g>
    );
  }
  // close on the shelf: book one, book two, book three
  const books = [wd(1, 'one', 2), wd(1, 'two', 2), wd(1, 'three')],
    nos = [wd(1, 'No'), wd(1, 'No', 2), 1e9];
  let k = 0;
  books.forEach((b, i) => {
    if (t > b - 0.45) k = i;
  });
  const step = kf(t, [[go, -0.6], [books[0] - 0.4, 0], [books[1] - 0.6, 0], [books[1] - 0.1, 1], [books[2] - 0.6, 1], [books[2] - 0.1, 2], [LE(1) + 1, 2.3]]);
  const BX = [480, 880, 1280];
  const v = fly(t, [[go, 560, 600, 1.28], [books[0], 560, 620, 1.32], [books[1], 820, 620, 1.34], [books[2], 1180, 620, 1.36], [LE(1) + 0.6, 1200, 620, 1.36]]);
  const lalX = 160 + step * 400,
    leaning = t > books[k] - 0.1 && t < nos[k] ? 1 : 0;
  const moving = Math.abs(step - Math.round(step)) > 0.05;
  return (
    <g>
      <Paint />
      <Place id="shelf" v={v} d={1}>
        {BX.map((x, i) =>
          t > books[i] - 0.2 ? (
            <g key={i}>
              <Glow x={x} y={690} r={140} c="#fff2a0" o={i === k && t < nos[i] ? 0.7 : 0.15} />
              <g transform={`rotate(${t > nos[i] ? -6 * pr(t, nos[i] + 0.3, nos[i] + 0.6, back) * (1 - pr(t, nos[i] + 0.9, nos[i] + 1.3)) : 0} ${x} 830)`}>
                <Ribbon x={x} y={600} s={48} c={TOMATO} p={popIn(t, books[i] - 0.2)}>
                  {String(i + 1)}
                </Ribbon>
              </g>
              <Stamp t={t} a={nos[i]} x={x + 10} y={610} s={0.6} r={-14} />
              {/* a tiny thank-you heart for each book that was not it */}
              {t > nos[i] + 0.4 && t < nos[i] + 1.6 && (
                <path transform={`translate(${x + 40} ${560 - (t - nos[i] - 0.4) * 90}) scale(${1.4})`} d="M0 8C-14 -4 -10 -16 0 -9C10 -16 14 -4 0 8Z" fill="#ff6f91" stroke={INK} strokeWidth={2} opacity={1 - (t - nos[i] - 0.4) / 1.2} />
              )}
            </g>
          ) : null,
        )}
        <Actor t={t} id={moving ? 'lal_walk' : 'lal_look'} x={lalX} y={1420} h={1000} mood={leaning ? 'calm' : t > nos[0] ? 'sly' : 'calm'} lx={0.7} ly={leaning ? 0.4 : 0} a={leaning * 3} seed={0.7} />
      </Place>
      <Motes t={t} n={24} c="#ffe9b0" />
      <LalCount t={t} />
    </g>
  );
};

/* 2  This is called linear search ... Lal has never been lucky. */
const S2: React.FC<T> = ({t}) => {
  const board = wd(2, 'It') - 0.2,
    back2 = wd(2, 'Lal') - 0.25;
  if (t < board || t > back2) {
    const late = t > back2;
    const v = late
      ? fly(t, [[back2, 560, 780, 1.36], [LE(2) + 0.7, 520, 790, 1.42]])
      : fly(t, [[L(2) - 0.4, 820, 620, 1.04], [wd(2, 'look'), 900, 640, 1.08], [board, 1080, 660, 1.16]]);
    const q = pr(t, wd(2, 'one'), board + 0.3, lin), // the light travels book by book
      hop = Math.floor(q * 18),
      [hx, hy, hs] = road(hop / 18 * 0.9);
    const [lx, ly, ls] = road(0.06);
    return (
      <g>
        <Paint />
        <Place id="bookroad" v={v} d={1}>
          <Clouds t={t} y={170} n={3} c="#ffffff" o={0.5} v={20} />
          {!late && t > wd(2, 'one') - 0.2 && (
            <g>
              {[...Array(hop + 1)].map((_, i) => {
                const [x, y, s] = road((i / 18) * 0.9);
                return <ellipse key={i} cx={x + 30 * s} cy={y - 14 * s} rx={34 * s} ry={12 * s} fill="#ffe680" stroke="#c47a10" strokeWidth={2} opacity={0.9} />;
              })}
              <Glow x={hx + 60 * hs} y={hy - 250 * hs} r={330 * hs + 60} c="#fff2a0" o={0.95} />
              <g transform={`translate(${hx + 60 * hs} ${bookTop(hx) - 30 - Math.abs(Math.sin(q * 18 * Math.PI)) * 50 * hs})`}>
                <path d={`M0 0l${-34 * hs - 8} ${-70 * hs - 16}h${68 * hs + 16}Z`} fill={TOMATO} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              </g>
            </g>
          )}
          <Actor t={t} id={late ? 'lal_walk' : 'lal_look'} x={lx} y={ly} h={560 * ls} mood={late ? 'worry' : 'calm'} lx={0.6} seed={0.7} />
          {late && <RainCloud t={t} x={lx + 30} y={topOf('lal_walk', ly, 560 * ls) - 40} s={0.75} o={popIn(t, back2 + 0.3)} />}
        </Place>
        <Motes t={t} n={22} c="#ffffff" o={0.5} />
        <Pop t={t} a={wd(2, 'linear')} b={board - 0.05} x={1140} y={170} s={110} c="#fff7e2" edge={PLUM}>
          LINEAR SEARCH
        </Pop>
        {!late && t > wd(2, 'one') && (
          <Pop t={t} a={wd(2, 'one')} b={board - 0.05} x={1140} y={300} s={56} c="#ffe680" edge={INK}>
            one by one
          </Pop>
        )}
        <LalCount t={t} />
      </g>
    );
  }
  // the board: lucky (the first book) and unlucky (the last)
  const v = fly(t, [[board, 960, 560, 1.03], [wd(2, 'first'), 760, 580, 1.08], [wd(2, 'last'), 1160, 580, 1.08], [back2, 1100, 560, 1.12]]);
  const N = 14,
    x0 = 330,
    dx = 96,
    firstT = wd(2, 'first'),
    lastT = wd(2, 'not') - 0.1;
  const run = pr(t, lastT, wd(2, 'last') + 0.05, (x) => x * x),
    px = t < lastT ? x0 : mix(x0, x0 + (N - 1) * dx, run),
    looks = t < firstT ? 0 : t < lastT ? 1 : Math.max(1, Math.round(1000000 * Math.pow(run, 3)));
  return (
    <g>
      <Paint />
      <Place id="mapview" v={v} d={1}>
        <Shafts t={t} x0={-100} n={3} />
        {[...Array(N)].map((_, i) => {
          const x = x0 + i * dx,
            first = i === 0,
            last = i === N - 1;
          const lit = (first && t > firstT && t < lastT) || (last && t > wd(2, 'last')) ? 1 : 0;
          const on = t >= lastT && x <= px + 1 ? 0.35 : 0;
          return (
            <g key={i}>
              <Book x={x} y={720} w={78} h={250 + (i % 3) * 18} c={spineC(i)} face={lit ? 'happy2' : null} t={t} seed={i} lit={Math.max(lit * 0.9, on)} />
              {i === 6 && [0, 1, 2].map((j) => <circle key={j} cx={x + 30 + j * 18} cy={560} r={6} fill="#a8650e" />)}
            </g>
          );
        })}
        <Actor t={t} id="lal_look" x={x0 - 170} y={724} h={400} mood={t > lastT ? 'worry' : t > firstT ? 'happy' : 'calm'} lx={t > lastT ? 0.9 : 0.6} seed={0.7} />
        <Ribbon x={x0} y={790} s={40} c={TOMATO}>1</Ribbon>
        <Ribbon x={x0 + (N - 1) * dx - 50} y={790} s={40} c={TOMATO}>1,000,000</Ribbon>
        {/* the finger of the search */}
        <g transform={`translate(${px} ${430 + Math.abs(Math.sin(run * 40)) * -20})`}>
          <path d="M0 0l-26 -56h52Z" fill={TOMATO} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </g>
        <path d="M250 860H1660" stroke="#a8650e" strokeWidth={4} strokeDasharray="10 12" />
      </Place>
      <g transform={`translate(960 200) scale(${popIn(t, wd(2, 'always')) * (1 - pr(t, firstT - 0.3, firstT))})`}>
        <circle r={60} fill="#5aa06a" stroke={INK} strokeWidth={5} />
        <path d="M-26 0l18 20l34 -38" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {t > firstT - 0.1 && (
        <g transform={`translate(${t < lastT ? 560 : 1220} 230) scale(${t < lastT ? popIn(t, firstT - 0.1) : popIn(t, lastT)})`}>
          <Ribbon x={0} y={0} s={62} c={t < lastT ? '#5aa06a' : TOMATO}>
            {looks === 1 ? '1 look' : fmt(looks) + ' looks'}
          </Ribbon>
        </g>
      )}
      <LalCount t={t} />
    </g>
  );
};

/* 3  At one book a second ... So is there a better way? */
const S3: React.FC<T> = ({t}) => {
  const tea = wd(3, 'Tea') - 0.3;
  if (t < tea) {
    const a = wd(3, 'whole'),
      b = wd(3, 'days') + 0.2,
      day = 11.57 * pr(t, a, b, (x) => x * x * (3 - 2 * x)),
      v = fly(t, [[L(3) - 0.4, 700, 640, 1.18], [a, 820, 600, 1.06], [tea, 900, 590, 1.05]]);
    const ang = day * Math.PI * 2, // one turn of the sky a day
      sunUp = Math.sin(ang - Math.PI / 2 + Math.PI) ;
    const [lx, ly, ls] = road(mix(0.04, 0.2, pr(t, L(3), tea, lin)));
    const night = t > a && t < b ? cl(-Math.cos(ang) * 0.5 + 0.05) * 0.3 : 0;
    return (
      <g>
        <Paint />
        <Place id="bookroad" v={v} d={1}>
          <Clouds t={t * (1 + 12 * pr(t, a, b) * (1 - pr(t, b - 0.5, b)))} y={160} n={4} c="#ffffff" o={0.55} v={30} />
          {t > a - 0.3 && t < b + 0.5 && (
            <g>
              <Sun t={t} x={960 - Math.sin(ang) * 820} y={720 - Math.cos(ang) * -560 * -1 + 0} r={64} />
              <Sun t={t} x={960 + Math.sin(ang) * 820} y={720 + Math.cos(ang) * -560 * -1} r={50} moon />
            </g>
          )}
          <rect x={-200} y={-200} width={2400} height={1500} fill="#8a7ad8" opacity={night} />
          <Actor t={t} id="lal_walk" x={lx} y={ly} h={560 * ls} mood={t > a ? 'worry' : 'calm'} lx={0.6} seed={0.7} a={sn(t, 0.5) * 2} />
          <Beard t={t} x={lx + (450 - 300) * (560 * ls / 1305)} y={ly - (1292 - 395) * (560 * ls / 1305)} l={day * 30} w={40 * ls} />
        </Place>
        <Motes t={t} n={20} c="#ffffff" o={0.5} />
        {/* no sleep, no lunch */}
        {[['sleep', 'z z z'], ['lunch', 'lunch']].map(([w, s], i) => {
          const at = wd(3, w) - 0.2;
          if (t < at || t > a + 0.6) return null;
          return (
            <g key={w} transform={`translate(${890 + i * 300} 300) scale(${popIn(t, at)}) rotate(${sn(t, 2, i) * 4})`}>
              {i === 0 ? (
                <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
                  <rect x={-110} y={-56} width={220} height={112} rx={44} fill="#e8f4ff" />
                  <text textAnchor="middle" y={16} fontFamily={fontFamily} fontWeight={800} fontSize={48} fill="#6a7ac8" stroke="none">{s}</text>
                </g>
              ) : (
                <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
                  <path d="M-110 30Q-120 -60 0 -64Q120 -60 110 30Z" fill="#f2c27a" />
                  <path d="M-108 4H108" stroke="#5aa06a" strokeWidth={16} />
                  <path d="M-104 -12H104" stroke={TOMATO} strokeWidth={10} />
                  <rect x={-112} y={20} width={224} height={30} rx={12} fill="#e0a050" />
                </g>
              )}
              <Cross t={t} a={at + 0.3} x={110} y={-60} s={44} />
            </g>
          );
        })}
        {t > a - 0.2 && (
          <g transform={`translate(1610 330) scale(${popIn(t, a - 0.2) * 0.9})`}>
            <Calendar t={t} x={0} y={0} day={Math.max(1, day)} max={11} foot={day >= 11.5 ? 'and a half' : undefined} />
          </g>
        )}
        <LalCount t={t} />
      </g>
    );
  }
  // the tea, in the queen's imagination, eleven days later
  const fr = pr(t, wd(3, 'warm') - 0.2, wd(3, 'long') + 0.3, lin),
    better = wd(3, 'better') - 0.3;
  const v = knock(fly(t, [[tea, 960, 560, 1.06], [wd(3, 'long'), 960, 600, 1.14], [better, 980, 560, 1.06], [LE(3) + 0.6, 990, 560, 1.08]]), t, better + 0.15, 14);
  return (
    <g>
      <Paint />
      <ThroneRoom t={t} v={v} mood={fr > 0.5 ? 'shock' : 'sour'} lx={t > better ? 0.9 : 0} ly={t > better ? 0.5 : 0.4}
        front={
          <g>
            {/* the dream bubble */}
            <g transform={`translate(1380 430) scale(${popIn(t, tea + 0.05)})`}>
              {[[-330, 230, 26], [-280, 180, 40]].map(([x, y, r], i) => (
                <circle key={i} cx={x} cy={y} r={r} fill="#ffffff" stroke={INK} strokeWidth={4} />
              ))}
              <ellipse rx={290} ry={250} fill="#ffffff" stroke={INK} strokeWidth={5} />
              <ellipse rx={270} ry={232} fill="#e9f7ff" />
              <Cup t={t} x={0} y={170} s={0.72} cold={fr} />
              {/* a very small skater on the frozen tea */}
              {fr > 0.75 && (
                <g transform={`translate(${Math.sin(t * 2.4) * 70} ${-40 + Math.cos(t * 2.4) * 6}) scale(${(Math.cos(t * 2.4) > 0 ? 1 : -1) * 0.5} 0.5)`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
                  <ellipse cy={-50} rx={22} ry={30} fill="#3b3a55" />
                  <ellipse cy={-44} rx={14} ry={20} fill="#fff" />
                  <circle cy={-86} r={16} fill="#3b3a55" />
                  <path d="M10 -88l14 4l-14 4Z" fill={HONEY} />
                  <circle cx={6} cy={-90} r={3} fill="#fff" stroke="none" />
                  <path d="M-14 -22h28" stroke="#c9d6de" strokeWidth={4} />
                  <path d="M-30 -60l-16 -16M30 -60l16 -16" strokeWidth={6} strokeLinecap="round" />
                  <path d="M0 -114l-8 -8M-16 -114l16 0" stroke={TOMATO} strokeWidth={4} strokeLinecap="round" />
                </g>
              )}
              <Txt x={0} y={-180} s={40} c="#3f8fa6">DAY 12</Txt>
            </g>
          </g>
        }
      />
      <g transform="translate(300 700)"><Thermo t={t} x={0} y={0} heat={0.95 * (1 - fr) + 0.02} s={0.8} /></g>
      {/* a red streak shoots across the floor: someone is coming */}
      {t > better && (
        (() => {
          const q = pr(t, better, better + 0.5, lin);
          return (
            <g opacity={1 - pr(t, better + 0.5, better + 0.9)}>
              <path d={`M${-200 + q * 2400} 1000H${-200 + q * 2400 - 700}`} stroke={TOMATO} strokeWidth={26} strokeLinecap="round" opacity={0.85} />
              <path d={`M${-200 + q * 2400} 1030H${-200 + q * 2400 - 500}`} stroke={HONEY} strokeWidth={14} strokeLinecap="round" />
            </g>
          );
        })()
      )}
      <LalCount t={t} />
    </g>
  );
};

/* 4  The second librarian is Bina ... she looks at one single book. */
const S4: React.FC<T> = ({t}) => {
  const arrive = wd(4, 'Bina') - 0.45,
    ride = wd(4, 'skates') - 0.35;
  if (t < ride) {
    const v = knock(fly(t, [[L(4) - 0.4, 1080, 640, 1.06], [arrive + 0.5, 1040, 660, 1.12], [wd(4, 'rude'), 860, 680, 1.22], [ride, 840, 680, 1.24]]), t, arrive + 0.4, 12);
    const bx = mix(2400, 1180, pr(t, arrive - 0.3, arrive + 0.4, eo));
    return (
      <g>
        <Paint />
        <Place id="hall" v={v} d={1}>
          <Shafts t={t} x0={250} />
          <SkateSparks t={t} a={arrive} x={1200} y={1010} dir={1} n={30} />
          <Actor t={t} id={t < arrive + 0.35 ? 'bina_skate' : 'bina_stop'} flip={t < arrive + 0.35} x={bx + (t > arrive + 0.6 ? sn(t, 1.6) * 22 : 0)} y={1014} h={640} mood={t > wd(4, 'something') ? 'sly' : 'happy2'} lx={-0.7} seed={0.4} a={t < arrive + 0.35 ? 6 : 0} />
          <Actor t={t} id="lal_look" x={560} y={1090 - Math.sin(pr(t, wd(4, 'rude') - 0.3, wd(4, 'rude') + 0.2) * Math.PI) * 30} h={740} mood={t > wd(4, 'rude') - 0.3 ? 'shock' : 'calm'} lx={0.8} seed={0.7} a={-4 * pr(t, wd(4, 'rude') - 0.3, wd(4, 'rude'))} />
          {t > wd(4, 'rude') - 0.3 && (
            <g transform={`translate(720 470) scale(${popIn(t, wd(4, 'rude') - 0.3)}) rotate(${sn(t, 0.4) * 6})`}>
              <Txt x={0} y={0} s={150} c={TOMATO}>!</Txt>
            </g>
          )}
          {t > wd(4, 'rude') - 0.1 && t < wd(4, 'rude') + 1.4 && (
            <g opacity={1 - pr(t, wd(4, 'rude') + 0.8, wd(4, 'rude') + 1.4)}>
              {[0, 1, 2].map((i) => {
                const q = pr(t, wd(4, 'rude') - 0.1 + i * 0.12, wd(4, 'rude') + 0.7 + i * 0.12, eo);
                return <circle key={i} cx={bx - 160 - q * 160 - i * 40} cy={500 + (i - 1) * 40 - q * 30} r={26 + q * 20} fill="#fff6e8" stroke={INK} strokeWidth={3} opacity={q > 0 ? 0.9 : 0} />;
              })}
              <Txt x={bx - 330} y={510} s={44} c={TOMATO}>pfft</Txt>
            </g>
          )}
        </Place>
        <Motes t={t} n={34} />
        {t > wd(4, 'Bina') && (
          (() => {
            const [sx, sy] = proj(v, 1220, 330);
            return <Ribbon x={sx} y={sy} s={60} c={TOMATO} p={popIn(t, wd(4, 'Bina'))}>BINA</Ribbon>;
          })()
        )}
        <LalCount t={t} />
      </g>
    );
  }
  // down the book road: past Lal, to the middle
  const mid = wd(4, 'middle') - 0.15,
    q = mix(0.0, 0.52, pr(t, ride, mid, (x) => x * x * (3 - 2 * x)));
  const [bx, by, bs] = road(q);
  const v = knock(fly(t, [[ride, 700, 760, 1.12], [ride + 1.2, 980, 720, 1.18], [mid, bx, 760, 1.5], [LE(4) + 0.6, bx + 30, 720, 1.56]]), t, mid + 0.1, 12);
  const [lx, ly, ls] = road(0.08),
    passed = cl((q - 0.05) / 0.08) * (1 - cl((q - 0.3) / 0.1)),
    look = wd(4, 'single') - 0.3,
    stopped = t > mid;
  const [kx, ky, ks] = road(0.535);
  return (
    <g>
      <Paint />
      <Place id="bookroad" v={v} d={1}>
        <Clouds t={t} y={170} n={3} c="#ffffff" o={0.5} v={20} />
        {/* the red ribbon across the road at the middle */}
        <g>
          <path d={`M${kx - 40 * ks} ${ky - 430 * ks}L${kx + 150 * ks} ${ky + 20 * ks}`} stroke={TOMATO} strokeWidth={14 * ks + 3} strokeLinecap="round" />
          <rect x={kx + 140 * ks} y={ky - 40 * ks} width={14 * ks + 4} height={60 * ks} fill="url(#pGold)" stroke={INK} strokeWidth={2} />
        </g>
        <Glow x={kx + 60 * ks} y={ky - 300 * ks} r={700 * ks} c="#fff2a0" o={t > look ? 0.6 : 0.2} />
        <Actor t={t} id="lal_walk" x={lx} y={ly} h={560 * ls} mood={passed > 0.3 ? 'shock' : 'calm'} lx={0.8} seed={0.7} a={-passed * 3} />
        <Beard t={t} x={lx + 40 * ls} y={ly - 380 * ls} l={0} />
        <SkateSparks t={t} a={mid - 0.1} x={bx + 30 * bs} y={by} dir={1} n={36} />
        <Actor t={t} id={stopped ? 'bina_stop' : 'bina_skate'} x={bx} y={by} h={620 * bs} mood={stopped ? (t > look ? 'happy2' : 'sly') : 'happy'} lx={stopped ? -0.8 : 0.5} seed={0.4} a={stopped ? 0 : 8} />
        {!stopped &&
          [...Array(7)].map((_, i) => {
            const qq = (t * 3 + rnd(i)) % 1;
            return <path key={i} d={`M${bx - 200 * bs - qq * 300 * bs} ${by - (120 + i * 60) * bs}h${-200 * bs}`} stroke="#fff" strokeWidth={8 * bs + 2} strokeLinecap="round" opacity={Math.sin(qq * Math.PI) * 0.8} />;
          })}
        {/* Lal's beard and coat blown by the wind as she passes */}
        {passed > 0 &&
          [...Array(6)].map((_, i) => {
            const qq = (t * 2.4 + rnd(i * 3)) % 1;
            return <path key={'p' + i} d={`M${lx - 60 * ls + qq * 260 * ls} ${ly - (200 + i * 70) * ls}q30 -10 60 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={passed * Math.sin(qq * Math.PI)} strokeLinecap="round" />;
          })}
        <Ribbon x={kx - 20 * ks} y={ky - 760 * ks} s={64 * ks + 6} c={HONEY} fg={INK} p={popIn(t, mid) * (1 - pr(t, look - 0.3, look))}>MIDDLE</Ribbon>
      </Place>
      <Motes t={t} n={22} c="#ffffff" o={0.5} />
      {t > look && (
        (() => {
          const [sx, sy] = proj(v, kx + 90 * ks, bookTop(kx + 90 * ks));
          return (
            <g transform={`translate(${sx} ${sy - 30 - Math.abs(sn(t, 0.8)) * 30})`}>
              <g transform={`scale(${popIn(t, look)})`}>
                <path d="M0 0l-40 -80h80Z" fill={HONEY} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                <Ribbon x={0} y={-130} s={58} c={PLUM} fg="#ffe9a0">ONE BOOK</Ribbon>
              </g>
            </g>
          );
        })()
      )}
      <LalCount t={t} />
    </g>
  );
};


/* ---- the bar: all one million books on the board, in order ---- */
const BX0 = 180,
  BX1 = 1740,
  BY = 640,
  BH = 210;
const bx = (n: number) => BX0 + ((n - 1) / 999999) * (BX1 - BX0);
const TICKS = [1, 250000, 500000, 750000, 1000000];
/** the bar; fold = how far the left half has folded away (0..1), roll = how far the right quarter has rolled up, wave = a light running along it */
const Bar: React.FC<{t: number; fold?: number; roll?: number; wave?: number; ticks?: number; cut?: number}> = ({t, fold = 0, roll = 0, wave = -1, ticks = 1, cut = 0}) => {
  const f = mix(1, 0.14, fold),
    mid = bx(500000),
    q3 = bx(750000),
    r = mix(1, 0.06, roll);
  return (
    <g>
      <rect x={BX0 - 30} y={BY - BH - 30} width={BX1 - BX0 + 60} height={BH + 60} rx={26} fill="#a8650e" opacity={0.18} />
      {/* the left half, folding like a fan towards the start */}
      <g transform={`translate(${BX0} 0) scale(${f} 1) translate(${-BX0} 0)`}>
        <BookRow x0={BX0} x1={mid} y={BY} h={BH} w={13} seed={1} fade={() => 1 - fold * 0.75} />
        {fold > 0 &&
          [...Array(13)].map((_, i) => (
            <rect key={i} x={BX0 + i * ((mid - BX0) / 13)} y={BY - BH - 4} width={(mid - BX0) / 26} height={BH + 8} fill={i % 2 ? '#ffffff' : '#3b1630'} opacity={fold * 0.35} />
          ))}
      </g>
      {fold > 0.6 && (
        <g transform={`translate(${BX0 + (mid - BX0) * f * 0.5} ${BY - BH / 2})`} opacity={cl((fold - 0.6) * 3)}>
          {[-1, 1].map((d) => (
            <path key={d} d={`M${d * 30 - 14} 0q14 12 28 0`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          ))}
          <path d="M-10 34q10 6 20 0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          {[0, 1, 2].map((i) => {
            const q = (t * 0.6 + i / 3) % 1;
            return <Txt key={i} x={60 + q * 60} y={-60 - q * 90} s={30 + q * 30} c={PLUM} o={Math.sin(q * Math.PI)}>z</Txt>;
          })}
        </g>
      )}
      {/* the right half: 500,001 .. 750,000 and the last quarter, which can roll up */}
      <BookRow x0={mid} x1={q3} y={BY} h={BH} w={13} seed={2} />
      <g transform={`translate(${BX1} 0) scale(${r} 1) translate(${-BX1} 0)`}>
        <BookRow x0={q3} x1={BX1} y={BY} h={BH} w={13} seed={3} fade={() => 1 - roll * 0.7} />
      </g>
      {roll > 0 && (
        <g transform={`translate(${BX1 - (BX1 - q3) * r} ${BY - BH / 2})`}>
          <ellipse rx={40 + 50 * roll} ry={BH / 2 + 10} fill="url(#pPlum)" stroke={INK} strokeWidth={5} />
          <ellipse rx={(40 + 50 * roll) * 0.5} ry={BH / 4} fill="none" stroke="#ffd86a" strokeWidth={6} transform={`rotate(${roll * 720})`} />
          {roll > 0.8 && [-1, 1].map((d) => <path key={d} d={`M${d * 22 - 10} -10q10 9 20 0`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />)}
        </g>
      )}
      {cut > 0 && (
        <g>
          <path d={`M${q3} ${BY - BH - 40}V${BY - BH - 40 + (BH + 80) * cl(cut * 1.4)}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
          <Sparks t={t} n={10} x={q3 - 40} y={BY - BH} w={80} h={BH} r={18} c="#ffe680" />
        </g>
      )}
      {wave >= 0 && wave <= 1 && <rect x={mix(BX0 - 200, BX1, wave)} y={BY - BH - 20} width={200} height={BH + 40} rx={30} fill="#fff8c8" opacity={0.55} style={{mixBlendMode: 'screen'}} />}
      {/* numbers under the bar, rising from left to right */}
      {TICKS.map((n, i) => {
        const p = cl(ticks * 5 - i);
        if (p <= 0) return null;
        const x = bx(n);
        return (
          <g key={n} opacity={p} transform={`translate(${x} ${BY + 26}) scale(${0.6 + 0.4 * p})`}>
            <path d="M0 -20V0" stroke={INK} strokeWidth={5} />
            <Txt x={0} y={44} s={40} c={INK}>{fmt(n)}</Txt>
          </g>
        );
      })}
    </g>
  );
};
/** a tall glowing book that marks where Bina looks, with its number */
const Marker: React.FC<{t: number; n: number; p: number; c?: string}> = ({t, n, p, c = TOMATO}) => {
  if (p <= 0) return null;
  const x = bx(n);
  return (
    <g transform={`translate(${x} ${BY}) scale(${p})`}>
      <Glow x={0} y={-BH * 0.7} r={200} c="#fff2a0" o={0.9} />
      <Book x={0} y={14} w={44} h={BH + 70} c={c} t={t} />
      <Ribbon x={0} y={-BH - 110} s={44} c={c}>{fmt(n)}</Ribbon>
    </g>
  );
};

/* 5  Book five hundred thousand. Too small ... nobody has to look at them, ever again. */
const S5: React.FC<T> = ({t}) => {
  const b = wd(5, 'And') - 0.1;
  if (t < b) {
    const small = wd(5, 'Too');
    const v = fly(t, [[L(5) - 0.4, 980, 640, 1.22], [small, 940, 660, 1.3], [b, 920, 660, 1.34]]);
    const sh = 1 - 0.22 * pr(t, small, small + 0.4, back);
    return (
      <g>
        <Paint />
        <Place id="shelf" v={v} d={1}>
          <Glow x={760} y={700} r={420} c="#fff2a0" o={0.8} />
          <g transform={`translate(760 1060) scale(${sh}) translate(-760 -1060)`}>
            <Book x={760} y={1060} w={230} h={640} c={HONEY} face={t > small ? 'worry' : 'calm'} t={t} seed={2} />
            <Ribbon x={760} y={640} s={56} c={TOMATO} p={popIn(t, wd(5, 'Book') - 0.15)}>500,000</Ribbon>
          </g>
          <Actor t={t} id="bina_stop" x={1400} y={1130} h={900} mood={t > small ? 'sly' : 'happy2'} lx={-0.8} ly={0.2} seed={0.4} />
          {t > small && (
            <g transform={`translate(${600 + pr(t, small, small + 0.5, eo) * 60} 330) scale(${popIn(t, small)})`}>
              <path d="M-90 -18H40V-48L110 0L40 48V18H-90Z" fill={TOMATO} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            </g>
          )}
        </Place>
        <Motes t={t} n={24} c="#ffe9b0" />
        {/* the queen's order */}
        <g transform={`translate(330 250) scale(${popIn(t, L(5) - 0.1)}) rotate(-4)`}>
          <rect x={-200} y={-70} width={400} height={140} rx={22} fill="url(#pCream)" stroke={INK} strokeWidth={5} />
          <path d="M-40 -96l-20 -40l40 20l20 -40l20 40l40 -20l-20 40Z" fill="url(#pGold)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <Txt x={0} y={-22} s={30} c={PLUM}>WANTED</Txt>
          <Txt x={0} y={42} s={62} c={TOMATO}>731,406</Txt>
        </g>
        <Pop t={t} a={small} b={b + 0.4} x={330} y={640} s={70} c="#fff7e2" edge={TOMATO}>too small</Pop>
        <Looks t={t} n={1} x={1720} y={190} a={wd(5, 'Book')} />
        <LalCount t={t} />
      </g>
    );
  }
  const order = wd(5, 'order'),
    bef = wd(5, 'before'),
    half = wd(5, 'half') - 0.1,
    nob = wd(5, 'nobody');
  const v = fly(t, [[b, 960, 560, 1.03], [order + 0.6, 960, 560, 1.06], [half, 700, 560, 1.16], [nob + 0.5, 640, 560, 1.18], [LE(5) + 0.7, 760, 560, 1.12]]);
  const fold = pr(t, half, half + 1.2, eio),
    tint = pr(t, bef - 0.2, bef + 0.3) * (1 - fold);
  return (
    <g>
      <Paint />
      <Place id="mapview" v={v} d={1}>
        <Shafts t={t} x0={-100} n={3} />
        <Bar t={t} fold={fold} wave={pr(t, order - 0.5, order + 0.7, lin)} ticks={pr(t, b + 0.2, order + 0.6, lin)} />
        <rect x={BX0} y={BY - BH} width={bx(500000) - BX0} height={BH} fill={TOMATO} opacity={tint * 0.35} />
        <Marker t={t} n={500000} p={popIn(t, b + 0.2)} />
        <Actor t={t} id="bina_stop" x={bx(500000) + 160} y={BY - BH + 4} h={330} mood={t > half ? 'happy2' : 'sly'} lx={-0.8} seed={0.4} o={popIn(t, b + 0.3)} />
        {/* the velvet rope: closed for ever */}
        {t > nob && (
          <g transform={`translate(${BX0 + 60} ${BY + 120}) scale(${popIn(t, nob)})`} stroke={INK} strokeWidth={4}>
            {[-90, 110].map((x) => (
              <g key={x}>
                <rect x={x - 8} y={-120} width={16} height={130} rx={6} fill="url(#pGold)" />
                <circle cx={x} cy={-126} r={14} fill="url(#pGold)" />
              </g>
            ))}
            <path d="M-90 -100Q10 -40 110 -100" stroke="#b02a4a" strokeWidth={14} fill="none" />
            <rect x={-60} y={-40} width={140} height={50} rx={10} fill="#fff7e2" />
            <text x={10} y={-6} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={26} fill="#b02a4a" stroke="none">CLOSED</text>
          </g>
        )}
      </Place>
      <Motes t={t} n={18} />
      <Pop t={t} a={bef} b={half + 0.2} x={(BX0 + bx(500000)) / 2 * 1 + 0} y={300} s={66} c="#fff7e2" edge={TOMATO}>all too small</Pop>
      {t > half + 0.6 && (
        <g transform={`translate(${proj(v, 330, 300)[0]} 250) scale(${popIn(t, half + 0.6)})`}>
          <Ribbon x={0} y={0} s={60} c={PLUM} fg="#ffe9a0">500,000 gone</Ribbon>
        </g>
      )}
      <Looks t={t} n={1} x={1720} y={190} />
      <LalCount t={t} />
    </g>
  );
};

/* 6  She skates to the middle of what is left ... Three quarters of the library, finished. */
const S6: React.FC<T> = ({t}) => {
  const stop = wd(6, 'Seven') - 0.2,
    big = wd(6, 'Too'),
    b = wd(6, 'So') - 0.15;
  if (t < b) {
    // along the shelves at full speed; numbers rush past
    const D = 4 * 420,
      dist = D * pr(t, L(6) - 0.3, stop, (x) => 1 - Math.pow(1 - x, 2.2));
    const v = knock(fly(t, [[L(6) - 0.4, 960, 640, 1.12], [stop, 960, 640, 1.16], [big, 900, 600, 1.2], [b, 900, 600, 1.22]]), t, stop + 0.1, 12);
    const moving = t < stop,
      grow = pr(t, big - 0.1, big + 0.35, back);
    return (
      <g>
        <Paint />
        <Layer v={v}>
          <Roll id="shelf" x={dist * 1.2} v={{cx: 960, cy: 600, z: 1.12}} d={1} />
        </Layer>
        <Layer v={v}>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 560 + i * 420 - dist,
              n = 550000 + i * 50000,
              hero = i === 4;
            if (x < -300 || x > 2300 || (!hero && t > big - 0.1)) return null;
            return (
              <g key={i}>
                {hero ? (
                  <g transform={`translate(${x} 830) scale(${1 + grow * 0.3}) translate(${-x} -830)`}>
                    <Glow x={x} y={600} r={300} c="#fff2a0" o={0.8} />
                    <Book x={x} y={830} w={120} h={330} c={PLUM} face={t > big ? 'sly' : t > stop ? 'calm' : null} t={t} seed={4} />
                    <Ribbon x={x} y={460} s={46} c={TOMATO}>{fmt(n)}</Ribbon>
                  </g>
                ) : (
                  <Ribbon x={x} y={500} s={40} c={TOMATO} a={sn(t, 1, i) * 3}>{fmt(n)}</Ribbon>
                )}
              </g>
            );
          })}
          {moving &&
            [...Array(10)].map((_, i) => {
              const q = (t * 2.6 + rnd(i)) % 1;
              return <rect key={i} x={1900 - q * 2600} y={300 + rnd(i * 3) * 700} width={300} height={8} rx={4} fill="#fff" opacity={0.6 * Math.sin(q * Math.PI)} />;
            })}
          <SkateSparks t={t} a={stop - 0.05} x={1130} y={1080} dir={-1} n={36} />
          <Actor t={t} id={moving ? 'bina_skate' : 'bina_stop'} x={moving ? 1120 : 1320} y={1100} h={820} mood={t > big ? 'sly' : moving ? 'happy' : 'happy2'} lx={moving ? 0.5 : -0.8} a={moving ? 7 + sn(t, 0.4) * 2 : 0} seed={0.4} />
        </Layer>
        <Motes t={t} n={20} />
        {t > big && (
          <g transform={`translate(250 620) scale(${popIn(t, big)})`}>
            <path d="M90 -18H-40V-48L-110 0L-40 48V18H90Z" fill={TOMATO} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          </g>
        )}
        <Pop t={t} a={big} b={b + 0.4} x={250} y={480} s={72} c="#fff7e2" edge={TOMATO}>too big</Pop>
        <Looks t={t} n={2} x={1720} y={190} a={stop + 0.2} />
        <LalCount t={t} />
      </g>
    );
  }
  const gone = wd(6, 'gone'),
    two = wd(6, 'Two'),
    three = wd(6, 'Three');
  const v = fly(t, [[b, 1180, 560, 1.12], [gone, 1260, 560, 1.16], [two, 1100, 560, 1.08], [three, 960, 560, 1.03], [LE(6) + 0.7, 960, 560, 1.05]]);
  const roll = pr(t, gone - 0.3, gone + 0.8, eio),
    cut = pr(t, wd(6, 'everything'), wd(6, 'that'), lin) * (1 - roll);
  return (
    <g>
      <Paint />
      <Place id="mapview" v={v} d={1}>
        <Shafts t={t} x0={-100} n={3} />
        <Bar t={t} fold={1} roll={roll} cut={cut} ticks={1} />
        <Marker t={t} n={500000} p={0.85} c={'#9a8ab0'} />
        <Marker t={t} n={750000} p={popIn(t, b)} />
        <Actor t={t} id="bina_stop" x={bx(750000) + 160} y={BY - BH + 4} h={330} mood={t > gone ? 'happy2' : 'sly'} lx={-0.8} seed={0.4} />
        {/* what is left glows */}
        {t > three && <rect x={bx(500001)} y={BY - BH - 12} width={bx(750000) - bx(500001)} height={BH + 24} rx={14} fill="none" stroke={HONEY} strokeWidth={8 + 3 * sn(t, 0.6)} />}
      </Place>
      <Motes t={t} n={18} />
      {t > three - 0.2 && (
        <g transform={`translate(520 220) scale(${popIn(t, three - 0.2)})`}>
          <circle r={110} fill="#d6cde6" stroke={INK} strokeWidth={6} />
          <path d="M0 0V-110A110 110 0 0 1 110 0Z" fill="url(#pGold)" stroke={INK} strokeWidth={5} transform="rotate(0)" />
          <path d="M0 0L-110 0M0 0L0 110" stroke={INK} strokeWidth={3} opacity={0.5} />
          <Txt x={-40} y={60} s={46} c={PLUM}>3/4</Txt>
          <Txt x={190} y={20} s={52} c={INK}>done</Txt>
        </g>
      )}
      <Looks t={t} n={2} x={1720} y={190} a={two} />
      <LalCount t={t} />
    </g>
  );
};

/* 7  This is binary search. Look in the middle. Throw away the half that cannot be right. And do it again. */
const S7: React.FC<T> = ({t}) => {
  const look = wd(7, 'Look'),
    thr = wd(7, 'Throw'),
    again = wd(7, 'again');
  const v = fly(t, [[L(7) - 0.4, 960, 600, 1.03], [look, 920, 560, 1.08], [thr + 0.6, 960, 540, 1.1], [wd(7, 'And'), 1000, 480, 1.22], [LE(7) + 0.7, 1010, 470, 1.3]]);
  // the halvings: [when it looks, which side is thrown]
  const EV: [number, number][] = [[look, -1], [wd(7, 'And') - 0.1, 1], [again - 0.15, -1], [again + 0.45, 1]];
  const Y = 250;
  let a = 280,
    b2 = 1360;
  const falling: {a: number; b: number; s: number}[] = [];
  EV.forEach(([at, side], i) => {
    const throwAt = i === 0 ? thr : at + 0.3;
    if (t > throwAt) {
      const m = (a + b2) / 2;
      falling.push(side < 0 ? {a, b: m, s: throwAt} : {a: m, b: b2, s: throwAt});
      if (side < 0) a = m;
      else b2 = m;
    }
  });
  const curLook = EV.filter(([at]) => t > at).length - 1,
    m = (a + b2) / 2;
  const glassOn = curLook >= 0 && t < (curLook === 0 ? thr : EV[curLook][0] + 0.3) + 0.15;
  return (
    <g>
      <Paint />
      <Place id="balcony" v={v} d={1}>
        <Shafts t={t} x0={300} />
        <Glow x={(a + b2) / 2} y={Y} r={(b2 - a) * 0.7 + 100} c="#fff2a0" o={0.6} />
        <rect x={a - 14} y={Y - 74} width={b2 - a + 28} height={148} rx={24} fill="url(#pPlum)" stroke={INK} strokeWidth={5} />
        <BookRow x0={a} x1={b2} y={Y + 60} h={120} w={14} seed={5} />
        {falling.map((f, i) => {
          const q = t - f.s,
            dir = i % 2 === 0 ? -1 : 1;
          if (q > 1.6) return null;
          return (
            <g key={i} transform={`translate(${(f.a + f.b) / 2 + dir * q * 260} ${Y + q * q * 900}) rotate(${dir * q * 70})`} opacity={1 - q / 1.6}>
              <rect x={-(f.b - f.a) / 2} y={-74} width={f.b - f.a} height={148} rx={24} fill="#b9a9cf" stroke={INK} strokeWidth={5} />
              <BookRow x0={-(f.b - f.a) / 2} x1={(f.b - f.a) / 2} y={60} h={120} w={14} seed={6 + i} fade={() => 0.4} />
            </g>
          );
        })}
        {glassOn && <Glass x={m} y={Y - 140 + Math.abs(sn(t, 0.5)) * -20} s={2.2} a={-20} />}
        <Actor t={t} id="bina_stop" x={1580} y={1070} h={760} mood={t > thr ? 'happy2' : 'calm'} lx={-0.6} ly={-0.6} seed={0.4} />
      </Place>
      <Motes t={t} n={30} />
      <Pop t={t} a={wd(7, 'binary')} b={look - 0.1} x={760} y={470} s={110} c="#fff7e2" edge={PLUM}>BINARY SEARCH</Pop>
      {/* the three steps */}
      {[
        [look, 'LOOK', 0],
        [thr, 'THROW HALF', 1],
        [wd(7, 'do'), 'AGAIN', 2],
      ].map(([at, w, i]: any) =>
        t > at - 0.1 ? (
          <g key={w} transform={`translate(${130} ${620 + i * 120}) scale(${popIn(t, at - 0.1)})`}>
            <rect x={0} y={-46} width={w.length * 34 + 130} height={92} rx={46} fill={curLook >= 0 && i === Math.min(2, curLook === 0 ? (t > thr ? 1 : 0) : 2) ? HONEY : '#fff7e2'} stroke={INK} strokeWidth={5} />
            <circle cx={46} cy={0} r={32} fill={TOMATO} stroke={INK} strokeWidth={4} />
            <Txt x={46} y={14} s={38} c="#fff">{String(i + 1)}</Txt>
            <Txt x={96} y={14} s={40} c={INK} anchor="start">{w}</Txt>
          </g>
        ) : null,
      )}
      <LalCount t={t} />
    </g>
  );
};

/* 8  A million. Five hundred thousand ... before there is only one book left? */
const S8: React.FC<T> = ({t}) => {
  const cuts = [wd(8, 'Five'), wd(8, 'Two'), wd(8, 'One')];
  const auto0 = wd(8, 'twentyfive') + 0.35,
    autoEnd = wd(8, 'left') - 0.2;
  for (let i = 0; i < 16; i++) cuts.push(auto0 + (autoEnd - auto0) * Math.pow(i / 15, 0.8));
  const k = cuts.filter((c) => t >= c).length; // cuts made so far (19 at most)
  const val = Math.max(1, Math.round(1000000 / Math.pow(2, k)));
  const wide = wd(8, 'So') - 0.2;
  const v = fly(t, [[L(8) - 0.4, 960, 900, 1.42], [wide, 960, 880, 1.36], [wide + 1.4, 960, 640, 1.06], [LE(8) + 0.6, 960, 620, 1.04]]);
  const len = 1100 * Math.pow(0.5, Math.min(k, 3)) * Math.pow(0.82, Math.max(0, k - 3)),
    RY = 960,
    snap = cuts.reduce((p, c) => (t >= c - 0.12 && t < c + 0.15 ? c : p), 0);
  const open = snap ? Math.abs(Math.cos(((t - snap + 0.12) / 0.27) * Math.PI)) : 0.85;
  return (
    <g>
      <Paint />
      <Place id="reading" v={v} d={1}>
        <Shafts t={t} x0={600} n={3} />
        {/* the tally of cuts on the right page */}
        {[...Array(k)].map((_, i) => {
          const g = Math.floor(i / 5),
            j = i % 5;
          return j === 4 ? (
            <path key={i} d={`M${1090 + g * 110 - 8} 890L${1090 + g * 110 + 74} 850`} stroke={TOMATO} strokeWidth={8} strokeLinecap="round" />
          ) : (
            <path key={i} d={`M${1090 + g * 110 + j * 18} 840V900`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          );
        })}
        {/* the ribbon that is cut in half again and again */}
        <g transform={`translate(960 ${RY})`}>
          <rect x={-len / 2} y={-34} width={len} height={68} rx={10} fill="url(#pRed)" stroke={INK} strokeWidth={5} />
          <rect x={-len / 2 + 6} y={-26} width={Math.max(0, len - 12)} height={10} rx={5} fill="#fff" opacity={0.35} />
        </g>
        <Txt x={560} y={RY - 70} s={k < 15 ? 76 : 90} c={INK} anchor="middle">{fmt(val)}</Txt>
        {/* the halves that are thrown away flutter off */}
        {cuts.map((c, i) => {
          const q = t - c;
          if (q < 0 || q > 2.2) return null;
          const l = 1100 * Math.pow(0.5, Math.min(i + 1, 3)) * Math.pow(0.82, Math.max(0, i - 2)),
            d = i % 2 ? 1 : -1;
          return (
            <g key={i} transform={`translate(${960 + d * (l / 2 + q * 500)} ${RY - q * 420 + q * q * 160}) rotate(${d * q * 220})`} opacity={1 - q / 2.2}>
              <rect x={-l / 2} y={-30} width={l} height={60} rx={10} fill="#ff9a80" stroke={INK} strokeWidth={4} />
            </g>
          );
        })}
        <Scissors x={960} y={RY - 205} s={0.9} open={open} a={90} />
      </Place>
      <Motes t={t} n={26} />
      {t > autoEnd + 0.3 && (
        <g transform={`translate(${proj(v, 960, RY)[0] + 230} ${proj(v, 960, RY)[1] - 200}) scale(${popIn(t, autoEnd + 0.3)})`}>
          <circle r={92} fill={HONEY} stroke={INK} strokeWidth={6} />
          <Txt x={0} y={40} s={130} c={INK}>?</Txt>
        </g>
      )}
      <LalCount t={t} />
    </g>
  );
};

/* the proud number twenty */
const Twenty: React.FC<{t: number; x: number; y: number; s: number; bow?: number; mood?: 'proud' | 'cry'}> = ({t, x, y, s, bow = 0, mood = 'proud'}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${bow * 14})`}>
    <ellipse cx={0} cy={4} rx={120} ry={16} fill="#5a3a6a" opacity={0.25} />
    {[-40, 40].map((d) => (
      <path key={d} d={`M${d} -30V0h${d > 0 ? 26 : -26}`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ))}
    <text x={0} y={-30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={240} fill="url(#pGold)" stroke={INK} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">
      20
    </text>
    <g transform="translate(46 -118)">
      {mood === 'cry' ? (
        <g>
          {[-1, 1].map((d) => <path key={d} d={`M${d * 16 - 9} 0q9 -9 18 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />)}
          {[-1, 1].map((d) => {
            const q = (t * 1.3 + (d > 0 ? 0.5 : 0)) % 1;
            return <path key={'d' + d} d={`M${d * 22} ${10 + q * 60}q-9 14 0 22q9 -8 0 -22`} fill="#8fd3e0" stroke={INK} strokeWidth={2} opacity={1 - q} />;
          })}
          <path d="M-10 26q10 -8 20 0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          {[-1, 1].map((d) => (blink(t, 0.3) > 0.6 ? <path key={d} d={`M${d * 16 - 8} 0h16`} stroke={INK} strokeWidth={5} /> : <g key={d}><ellipse cx={d * 16} rx={8} ry={10} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={d * 16 + 2} r={4.5} fill={INK} /></g>))}
          <path d="M-12 20q12 12 24 0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
    <path d="M10 -232L18 -270L36 -246L48 -278L60 -246L78 -270L84 -232Z" fill="url(#pGold)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/* 9  Twenty. Not twenty thousand. Twenty. */
const S9: React.FC<T> = ({t}) => {
  const no = wd(9, 'twenty', 2),
    yes = wd(9, 'twenty', 3);
  const v = fly(t, [[L(9) - 0.4, 960, 560, 1.02], [yes, 960, 600, 1.06], [LE(9) + 0.6, 960, 620, 1.1]], 0.4);
  const s = mix(0.18, 1.15, pr(t, yes - 0.15, yes + 0.4, back)),
    huge = t > no - 0.05 && t < yes ? 1 : 0,
    slam = pr(t, no - 0.05, no + 0.2, ei),
    out = pr(t, wd(9, 'thousand') + 0.25, yes - 0.1, ei);
  return (
    <g>
      <Paint />
      <Place id="mapview" v={knock(v, t, no + 0.2, 16)} d={1}>
        <Shafts t={t} x0={-100} n={3} />
        <Twenty t={t} x={960} y={720} s={s} bow={t > yes + 0.45 ? Math.sin(pr(t, yes + 0.45, yes + 1.1) * Math.PI) : 0} />
        {huge > 0 && (
          <g transform={`translate(${960 + out * 1900} ${mix(-500, 520, slam)}) rotate(${out * 20})`}>
            <text textAnchor="middle" y={130} fontFamily={fontFamily} fontWeight={800} fontSize={380} fill="#d6cde6" stroke={INK} strokeWidth={12} paintOrder="stroke">
              20,000
            </text>
            <Cross t={t} a={wd(9, 'thousand')} x={0} y={0} s={130} />
          </g>
        )}
      </Place>
      {t > yes + 0.3 && <Confetti t={t} a={yes + 0.3} x={960} y={260} n={60} />}
      <Sparks t={t} n={12} x={700} y={300} w={520} h={420} r={22} c="#fff2a0" />
      <LalCount t={t} />
    </g>
  );
};


/* 10  And this is the part that makes computer scientists a little emotional ... Bina needs one more look. */
const S10: React.FC<T> = ({t}) => {
  const dbl = wd(10, 'Double') - 0.2,
    cmp = wd(10, 'Lal') - 0.3;
  if (t < cmp) {
    const v = knock(fly(t, [[L(10) - 0.4, 760, 700, 1.22], [dbl, 820, 680, 1.28], [dbl + 1.2, 960, 580, 1.04], [cmp, 980, 570, 1.05]]), t, dbl + 1.1, 14);
    const N = 24;
    return (
      <g>
        <Paint />
        <Place id="bookroad" v={v} d={1}>
          <Clouds t={t} y={170} n={3} c="#ffffff" o={0.5} v={20} />
          {/* the second library drops in beside the first */}
          {[...Array(N)].map((_, i) => {
            const q = i / N,
              x = mix(40, 1760, Math.pow(q, 0.8)),
              y = mix(1170, 915, Math.pow(q, 0.8)),
              s2 = Math.pow(mix(1, 0.15, Math.pow(q, 0.8)), 1.1),
              at = dbl + 0.1 + q * 0.9,
              p = pr(t, at, at + 0.35, ei);
            if (t < at) return null;
            return (
              <g key={i}>
                <Book x={x} y={y - (1 - p) * 900 * s2} w={150 * s2} h={(560 + rnd(i) * 160) * s2} c={spineC(i * 3 + 1)} a={(1 - p) * 8} />
                <Poof t={t} a={at + 0.35} x={x} y={y} r={160 * s2} n={7} c="#fff3dc" seed={i} />
              </g>
            );
          })}
          {t < dbl + 0.6 && (
            <g opacity={1 - pr(t, dbl, dbl + 0.6)}>
              <Twenty t={t} x={560} y={985} s={1.15} mood="cry" />
              {[...Array(6)].map((_, i) => {
                const q = (t * 0.5 + i / 6) % 1;
                return <path key={i} transform={`translate(${380 + i * 70 + sn(t, 2, i) * 20} ${760 - q * 420}) scale(${1.6 + i % 2})`} d="M0 8C-14 -4 -10 -16 0 -9C10 -16 14 -4 0 8Z" fill={i % 2 ? '#ff6f91' : TOMATO} stroke={INK} strokeWidth={2} opacity={Math.sin(q * Math.PI)} />;
              })}
            </g>
          )}
        </Place>
        <Motes t={t} n={22} c="#ffffff" o={0.5} />
        {t > wd(10, 'Two') - 0.1 && (
          <g transform={`translate(960 190) scale(${popIn(t, wd(10, 'Two') - 0.1)})`}>
            <Ribbon x={0} y={0} s={96} c={PLUM} fg="#ffe9a0">2,000,000</Ribbon>
            <Txt x={0} y={120} s={50} c="#fff">BOOKS</Txt>
          </g>
        )}
        <LalCount t={t} />
      </g>
    );
  }
  // side by side: eleven more days for one, one more look for the other
  const days = wd(10, 'eleven'),
    one = wd(10, 'one');
  const v = fly(t, [[cmp, 960, 640, 1.08], [one - 0.4, 900, 640, 1.12], [one + 0.3, 1060, 620, 1.14], [LE(10) + 0.6, 1080, 620, 1.16]]);
  const d = 11 * pr(t, days - 0.1, wd(10, 'days') + 0.2, (x) => x * x * (3 - 2 * x));
  return (
    <g>
      <Paint />
      <Place id="hall" v={v} d={1}>
        <Shafts t={t} x0={250} />
        <path d="M960 560V1100" stroke="#fff" strokeWidth={6} strokeDasharray="14 18" opacity={0.7} />
        <Actor t={t} id="lal_walk" x={690} y={1050} h={640} mood="worry" lx={0.6} seed={0.7} a={sn(t, 0.6) * 1.5} />
        <Actor t={t} id="bina_stop" x={1420} y={1052} h={640} mood={t > one ? 'happy2' : 'calm'} lx={-0.4} seed={0.4} />
      </Place>
      <Motes t={t} n={26} />
      <g transform={`translate(215 290) scale(${popIn(t, days - 0.35) * 0.85})`}>
        <Calendar t={t} x={0} y={0} day={d} top="+ DAYS" />
      </g>
      <g transform={`translate(1460 250)`}>
        <Looks t={t} n={t > one ? 21 : 20} x={0} y={0} s={1.2} a={one} />
        {t > one && <Txt x={-170} y={-40} s={72} c={TOMATO} o={pr(t, one, one + 0.3)}>+1</Txt>}
      </g>
      <LalCount t={t} />
    </g>
  );
};

/* 11  There is a catch. It only works if the books are sorted ... even Bina has to walk behind Lal. */
const S11: React.FC<T> = ({t}) => {
  const mixT = wd(11, 'Mix') - 0.1,
    b = wd(11, 'middle') - 0.4;
  if (t < b) {
    const v = knock(fly(t, [[L(11) - 0.4, 960, 330, 1.2], [mixT, 960, 340, 1.24], [b, 960, 340, 1.28]]), t, mixT + 0.5, 10);
    const NUM = [12, 18, 25, 31, 47, 52, 66, 73, 89],
      PERM = [5, 0, 7, 2, 8, 3, 1, 6, 4]; // where each book lands after the mix
    return (
      <g>
        <Paint />
        <Place id="shelf" v={v} d={1}>
          <Glow x={960} y={280} r={900} c="#fff2c0" o={0.75} />
          <Shafts t={t} x0={100} o={1.2} />
          {NUM.map((n, i) => {
            const p = pr(t, mixT + i * 0.05, mixT + 0.55 + i * 0.05, eio),
              x0 = 360 + i * 150,
              x1 = 360 + PERM[i] * 150,
              x = mix(x0, x1, p),
              hop = Math.sin(p * Math.PI) * 220;
            return (
              <g key={n}>
                <Book x={x} y={412 - hop} w={110} h={250 + (i % 3) * 14} c={spineC(i + 2)} face={t > mixT && t < mixT + 1.4 ? 'shock' : t > mixT ? 'worry' : 'happy'} t={t} seed={i} a={Math.sin(p * Math.PI) * (i % 2 ? 20 : -20)} />
                <Ribbon x={x} y={412 - 250 - (i % 3) * 14 - 34 - hop} s={34} c={TOMATO}>{String(n)}</Ribbon>
              </g>
            );
          })}
        </Place>
        <Motes t={t} n={22} c="#ffe9b0" />
        {t > wd(11, 'sorted') - 0.1 && t < mixT + 0.2 && (
          <g transform={`translate(960 760) scale(${popIn(t, wd(11, 'sorted') - 0.1) * (1 - pr(t, mixT, mixT + 0.2))})`}>
            <Ribbon x={0} y={0} s={70} c="#5aa06a">SORTED</Ribbon>
          </g>
        )}
        {t > mixT + 0.7 && (
          <g transform={`translate(960 760) scale(${popIn(t, mixT + 0.7)}) rotate(${sn(t, 0.5) * 3})`}>
            <Ribbon x={0} y={0} s={70} c={TOMATO}>MIXED UP</Ribbon>
          </g>
        )}
        <LalCount t={t} />
      </g>
    );
  }
  const walk = wd(11, 'walk') - 0.9;
  const v = fly(t, [[b, 1000, 700, 1.2], [walk, 960, 700, 1.18], [walk + 0.8, 860, 760, 1.14], [LE(11) + 0.6, 900, 760, 1.16]]);
  const lx = mix(250, 1000, pr(t, walk, LE(11) + 1.5, lin)),
    behind = t > walk + 0.3;
  return (
    <g>
      <Paint />
      <Place id="mess" v={v} d={1}>
        <Shafts t={t} x0={200} />
        {!behind && (
          <g>
            {/* the middle book: no help at all */}
            <g transform={`translate(760 1000)`}>
              {[...Array(6)].map((_, i) => {
                const a = i * 60 + t * (140 + i * 30) * (i % 2 ? 1 : -1);
                return (
                  <g key={i} transform={`rotate(${a}) translate(0 -150)`}>
                    <path d="M-60 -16H30V-36L70 0L30 36V16H-60Z" fill={[TOMATO, HONEY, ROBIN][i % 3]} stroke={INK} strokeWidth={4} strokeLinejoin="round" transform="translate(150 0)" />
                  </g>
                );
              })}
              <Book x={0} y={0} w={130} h={320} c={PLUM} face="worry" t={t} />
              <Ribbon x={0} y={-370} s={40} c={TOMATO}>500,000</Ribbon>
              {[0, 1, 2].map((i) => {
                const q = (t * 0.7 + i / 3) % 1;
                return <Txt key={i} x={-200 + i * 200} y={-420 - q * 120} s={70} c={PLUM} o={Math.sin(q * Math.PI)}>?</Txt>;
              })}
            </g>
            <Actor t={t} id="bina_stop" x={1180} y={1010} h={620} mood="worry" lx={-0.8} seed={0.4} />
          </g>
        )}
        {behind && (
          <g>
            <Actor t={t} id="lal_walk" x={lx} y={1010} h={620} mood="calm" lx={0.6} seed={0.7} a={sn(t, 0.7) * 1.5} />
            <Actor t={t} id="bina_skate" x={lx - 330} y={1012 - Math.abs(sn(t, 0.35)) * 10} h={620} mood="worry" lx={0.4} seed={0.4} a={-2} />
            {[0, 1].map((i) => {
              const q = (t * 2.5 + i * 0.5) % 1;
              return <Txt key={i} x={lx - 300 + i * 70} y={1040 - q * 50} s={26} c={INK} o={Math.sin(q * Math.PI)}>squeak</Txt>;
            })}
          </g>
        )}
      </Place>
      <Motes t={t} n={30} />
      <LalCount t={t} />
    </g>
  );
};

/* 12  So somebody has to sort them first ... Nobody looks for zebra by starting the dictionary at A. */
const S12: React.FC<T> = ({t}) => {
  const scaleT = wd(12, 'For') - 0.3,
    dict = wd(12, 'You') - 0.3;
  if (t < scaleT) {
    const v = fly(t, [[L(12) - 0.4, 1100, 680, 1.2], [wd(12, 'work'), 1060, 660, 1.18], [scaleT, 1040, 660, 1.2]]);
    const N = 12;
    return (
      <g>
        <Paint />
        <Place id="mess" v={v} d={1}>
          <Shafts t={t} x0={300} />
          {/* a golden shelf the books fly onto, in order */}
          <rect x={560} y={620} width={1000} height={34} rx={12} fill="url(#pGold)" stroke={INK} strokeWidth={5} />
          {[...Array(N)].map((_, i) => {
            const at = L(12) + 0.3 + i * 0.28,
              p = pr(t, at, at + 0.7, eio),
              sx = (i % 2 ? 1500 : 500) + rnd(i) * 200,
              sy = 960 + rnd(i * 3) * 80,
              ex = 610 + i * 80,
              x = mix(sx, ex, p),
              y = mix(sy, 620, p) - Math.sin(p * Math.PI) * 260,
              flap = p < 1 && p > 0 ? Math.sin(t * 22 + i) * 0.7 : 0;
            if (t < at) return <Book key={i} x={sx} y={sy} w={64} h={180} c={spineC(i)} a={70 + i * 9} />;
            return p < 1 ? (
              <g key={i} transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
                <path d={`M0 0L-50 ${-24 - flap * 30}L-50 ${18 - flap * 30}L0 30Z`} fill={spineC(i)} />
                <path d={`M0 0L50 ${-24 - flap * 30}L50 ${18 - flap * 30}L0 30Z`} fill={mixc(spineC(i), '#ffffff', 0.3)} />
              </g>
            ) : (
              <g key={i}>
                <Book x={ex} y={620} w={64} h={170 + (i % 3) * 14} c={spineC(i)} t={t} />
                <Txt x={ex} y={620 - 170 - (i % 3) * 14 - 12} s={34} c={INK}>{String(i + 1)}</Txt>
              </g>
            );
          })}
          <Actor t={t} id="bina_stop" x={1640} y={1040} h={620} mood={t > wd(12, 'work') ? 'worry' : 'happy2'} lx={-0.8} ly={-0.5} seed={0.4} />
          {t > wd(12, 'work') - 0.2 &&
            [0, 1].map((i) => {
              const q = (t * 1.2 + i / 2) % 1,
                [hx, hy] = pt('bina_stop', 1640, 1040, 620, 430 + i * 30, 120);
              return <path key={i} d={`M${hx + q * 20} ${hy + q * 70}q-10 16 0 22q10 -6 0 -22`} fill="#8fd3e0" stroke={INK} strokeWidth={2} opacity={1 - q} />;
            })}
        </Place>
        <Motes t={t} n={30} />
        <Pop t={t} a={wd(12, 'sorting')} b={scaleT + 0.2} x={960} y={130} s={82} c="#fff7e2" edge={PLUM}>sorting is work</Pop>
        <LalCount t={t} />
      </g>
    );
  }
  if (t < dict) {
    const mil = wd(12, 'million') - 0.1,
      cert = wd(12, 'certainly');
    const v = fly(t, [[scaleT, 1200, 640, 1.14], [mil, 1240, 640, 1.18], [cert, 1180, 620, 1.14], [dict, 1160, 620, 1.16]]);
    const many = pr(t, mil, wd(12, 'searches') + 0.6, lin),
      tilt = mix(16, -16, pr(t, mil + 0.2, wd(12, 'searches') + 0.6, back)) + sn(t, 1.3) * 1.2;
    return (
      <g>
        <Paint />
        <ThroneRoom t={t} v={v} mood={t > cert ? 'happy' : 'sly'} lx={0.8} ly={0.3}
          front={
            <g>
              <Scale
                x={1380}
                y={1000}
                s={0.95}
                tilt={tilt}
                left={
                  <g>
                    {[...Array(1 + Math.floor(many * 22))].map((_, i) => (
                      <Glass key={i} x={(rnd(i) - 0.5) * 220 * (i ? 1 : 0)} y={-30 - Math.floor(i / 6) * 30 - (i ? rnd(i * 3) * 10 : 0)} s={0.8} a={-40 + rnd(i * 7) * 80} />
                    ))}
                  </g>
                }
                right={
                  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
                    <path d="M-90 0L-70 -130H70L90 0Z" fill="#8a7a9a" />
                    <rect x={-30} y={-160} width={60} height={34} rx={12} fill="#8a7a9a" />
                    <text y={-46} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#fff" stroke="none">SORT</text>
                  </g>
                }
              />
            </g>
          }
        />
        <Motes t={t} n={20} />
        <g transform={`translate(1380 180)`}>
          {t < mil ? (
            <Ribbon x={0} y={0} s={56} c={PLUM} fg="#ffe9a0" p={popIn(t, wd(12, 'one'))}>1 search</Ribbon>
          ) : (
            <Ribbon x={0} y={0} s={56} c={PLUM} fg="#ffe9a0" p={popIn(t, mil)}>1,000,000 searches</Ribbon>
          )}
        </g>
        {t > wd(12, 'worth') && t < mil && <Cross t={t} a={wd(12, 'worth')} x={1700} y={330} s={50} />}
        {t > cert - 0.1 && (
          <g transform={`translate(1700 330) scale(${popIn(t, cert - 0.1)})`}>
            <circle r={54} fill="#5aa06a" stroke={INK} strokeWidth={5} />
            <path d="M-24 0l16 18l32 -34" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        <LalCount t={t} />
      </g>
    );
  }
  // the dictionary: nobody starts at A
  const zeb = wd(12, 'zebra') - 0.15,
    aT = wd(12, 'starting');
  const v = fly(t, [[dict, 960, 720, 1.2], [zeb, 1100, 760, 1.3], [aT, 820, 800, 1.32], [LE(12) + 0.6, 780, 800, 1.34]]);
  const flips = 9,
    fp = pr(t, dict + 0.2, zeb, (x) => 1 - Math.pow(1 - x, 2)) * flips;
  const LET = ['D', 'G', 'J', 'M', 'P', 'S', 'U', 'W', 'Y', 'Z'];
  const cur = LET[Math.min(flips, Math.floor(fp))];
  return (
    <g>
      <Paint />
      <Place id="reading" v={v} d={1}>
        <Shafts t={t} x0={600} n={3} />
        {/* letter tabs on the edge of the pages */}
        {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((c, i) => (
          <g key={c} transform={`translate(${mix(1500, 1590, i / 25)} ${850 + i * 9})`}>
            <rect x={0} y={-8} width={26} height={16} rx={4} fill={spineC(i)} stroke={INK} strokeWidth={1.5} />
          </g>
        ))}
        <Txt x={1080} y={960} s={150} c={PLUM} o={0.85}>{cur}</Txt>
        <Txt x={620} y={950} s={110} c="#c9b8a0" o={0.8}>{t > aT ? 'A' : ''}</Txt>
        {/* pages turning */}
        {fp < flips &&
          (() => {
            const f = fp % 1,
              g = f * Math.PI,
              w = 600 * Math.cos(g),
              lift = Math.sin(g) * 120;
            return (
              <path
                d={`M960 845Q${960 + w * 0.5} ${845 - lift * 0.9} ${960 + w} ${860 - lift}L${960 + w * 1.04} ${1085 - lift * 0.6}Q${960 + w * 0.5} ${1085 - lift * 0.8} 960 1085Z`}
                fill={f < 0.5 ? '#fffdf6' : '#f3e6cf'}
                stroke="#b9a68a"
                strokeWidth={3}
              />
            );
          })()}
        {t > zeb - 0.05 && <Zebra t={t} x={1340} y={1080} s={0.9} up={pr(t, zeb, zeb + 0.5, back)} />}
        {t > aT - 0.1 && <Actor t={t} id="lal_look" x={460} y={1000} h={300} mood="calm" lx={0.8} ly={0.4} seed={0.7} o={popIn(t, aT - 0.1)} />}
      </Place>
      <Motes t={t} n={24} />
      <LalCount t={t} />
    </g>
  );
};

/* 13  Only twenty looks. Bina drops to one knee, and holds up the book. The tea is still steaming. */
const S13: React.FC<T> = ({t}) => {
  const knee = wd(13, 'Bina') - 0.25;
  if (t < knee) {
    const marks = [wd(13, 'Only') - 0.1, wd(13, 'twenty') - 0.05, wd(13, 'looks') - 0.05],
      st = marks.filter((m) => t >= m).length; // 0..3: steps 18, 19, 20
    const v = fly(t, [[L(13) - 0.4, 960, 560, 1.05], [marks[2], 960, 560, 1.14], [knee, 960, 560, 1.2]]);
    const S = STEPS[Math.max(0, 16 + st)];
    const nums: number[] = [];
    for (let n = STEPS[17].lo; n <= STEPS[17].hi; n++) nums.push(n);
    return (
      <g>
        <Paint />
        <Place id="mapview" v={v} d={1}>
          <Shafts t={t} x0={-100} n={3} />
          {nums.map((n, i) => {
            const alive = n >= S.lo && n <= S.hi,
              found = st === 3 && n === TARGET,
              x = 300 + i * 220;
            return (
              <g key={n} opacity={alive ? 1 : 0.25} transform={`translate(0 ${alive ? 0 : 60})`}>
                <Book x={x} y={760} w={120} h={320} c={found ? HONEY : spineC(i + 1)} lit={found ? 1 : n === S.mid && st > 0 ? 0.6 : 0} face={found ? 'happy2' : null} t={t} />
                <Ribbon x={x} y={830} s={28} c={found ? '#5aa06a' : TOMATO}>{fmt(n)}</Ribbon>
              </g>
            );
          })}
          {st > 0 && st < 3 && <Glass x={300 + (S.mid - STEPS[17].lo) * 220} y={330} s={2.4} a={-20} />}
          {st === 3 && <Confetti t={t} a={marks[2]} x={300 + (TARGET - STEPS[17].lo) * 220} y={400} n={60} />}
        </Place>
        <Looks t={t} n={17 + st} x={1720} y={200} s={1.2} a={marks[Math.max(0, st - 1)]} />
        {st === 3 && <Pop t={t} a={marks[2]} x={960} y={180} s={90} c="#fff7e2" edge={PLUM}>FOUND</Pop>}
        <LalCount t={t} />
      </g>
    );
  }
  const stop = wd(13, 'knee'),
    hold = wd(13, 'holds'),
    tea = wd(13, 'tea');
  const [cx, cy] = pt('queen_sit', QX + 120, QY, QH, 290, 575);
  const v = knock(fly(t, [[knee, 820, 640, 1.12], [stop, 860, 620, 1.14], [tea - 0.3, 960, 600, 1.12], [tea + 0.4, cx, cy, 1.56], [LE(13) + 0.6, cx, cy - 10, 1.6]]), t, stop, 10);
  const bxp = mix(-300, 620, pr(t, knee, stop, eo)),
    lift = pr(t, hold - 0.1, hold + 0.4, back) * 16;
  const [hx, hy] = pt('bina_give', bxp, 1020 - lift, 640, 760, 360);
  return (
    <g>
      <Paint />
      <Place id="throne" v={v} d={1}>
        <Shafts t={t} x0={-200} />
        <Throne x={QX + 120} y={QY} h={440} />
        <Actor t={t} id="queen_sit" x={QX + 120} y={QY} h={QH} mood={t > tea ? 'happy' : t > hold ? 'sly' : 'sour'} lx={-0.7} ly={0.4} seed={0.2} />
        <Steam t={t} x={cx} y={cy} s={0.32} />
        {/* the floor shines where she slid */}
        {t > knee && <path d={`M-200 1030H${bxp - 80}`} stroke="#fff" strokeWidth={10} opacity={0.6 * (1 - pr(t, stop, stop + 1.5))} strokeLinecap="round" />}
        <SkateSparks t={t} a={stop - 0.4} x={bxp - 160} y={1020} dir={-1} n={30} life={0.5} />
        <Actor t={t} id="bina_give" x={bxp} y={1020 - lift} h={640} mood={t > hold ? 'happy2' : 'happy'} lx={0.6} ly={-0.5} seed={0.4} />
        <Ribbon x={hx} y={hy + 40} s={30} c={TOMATO} a={-6 + sn(t, 1.2) * 3} p={popIn(t, stop)}>731,406</Ribbon>
      </Place>
      <Motes t={t} n={30} />
      {t > tea - 0.2 && <g transform={`translate(1700 760) scale(${popIn(t, tea - 0.2)})`}><Thermo t={t} x={0} y={0} heat={0.9} s={0.9} /></g>}
      <LalCount t={t} />
    </g>
  );
};

/* 14  The queen opens it. It is called, How To Be Patient ... book two hundred and nineteen. Is this it? No. */
const S14: React.FC<T> = ({t}) => {
  const far = wd(14, 'far') - 0.2,
    called = wd(14, 'called'),
    pat = wd(14, 'Patient');
  if (t < far) {
    const v = fly(t, [[L(14) - 0.4, 960, 560, 1.12], [called, 960, 520, 1.2], [pat, 960, 470, 1.4], [far, 960, 460, 1.46]]);
    return (
      <g>
        <Paint />
        <ThroneRoom t={t} v={v} pose="queen_read" mood={t > pat ? 'sour' : 'calm'} lx={0} ly={t > pat + 0.1 ? 0 : 0.7} />
        {t > wd(14, 'How') - 0.15 && (
          <g transform={`translate(960 180) scale(${popIn(t, wd(14, 'How') - 0.15)}) rotate(${sn(t, 3) * 1.2})`}>
            <rect x={-470} y={-90} width={940} height={180} rx={26} fill="url(#pPlum)" stroke={INK} strokeWidth={6} />
            <rect x={-450} y={-72} width={900} height={144} rx={18} fill="none" stroke="#ffd86a" strokeWidth={4} />
            <text textAnchor="middle" y={30} fontFamily={fontFamily} fontWeight={800} fontSize={82} fill="#ffe9a0">
              {wordsUpTo(t, ['How', 'To', 'Be', 'Patient'], 'HOW TO BE PATIENT')}
            </text>
          </g>
        )}
        <LalCount t={t} />
      </g>
    );
  }
  // far, far away: Lal, still at it
  const b219 = wd(14, 'book') - 0.15,
    no = wd(14, 'No'),
    end = LE(14);
  const v = fly(t, [[far, 1500, 300, 1.35], [b219 - 0.8, 700, 760, 1.45], [no + 0.8, 640, 780, 1.42], [end + 6.5, 900, 580, 1.06]]);
  const [lx, ly, ls] = road(0.14);
  const walk = t > end + 1.5,
    wx = walk ? mix(lx, lx + 90 * ls, pr(t, end + 1.5, end + 4, lin)) : lx;
  const shrink = 1 - pr(t, far, far + 1.2, ei); // the throne room flies away into the sky
  const lk = (560 * ls) / 1305,
    fx = lx - 40 * ls + 400 * lk,
    fy = ly - 962 * lk;
  return (
    <g>
      <Paint />
      <Place id="bookroad" v={v} d={1}>
        <Clouds t={t} y={170} n={4} c="#ffffff" o={0.55} v={16} />
        <Glow x={fx + 50} y={fy} r={200 * ls} c="#fff2a0" o={t > b219 ? 0.8 : 0} />
        <Ribbon x={fx + 70} y={fy - 100 * ls} s={44 * ls} c={TOMATO} p={popIn(t, b219)}>219</Ribbon>
        <Stamp t={t} a={no} x={fx + 90} y={fy + 10} s={0.7 * ls} r={-12} />
        <Actor t={t} id={walk ? 'lal_walk' : 'lal_look'} x={wx - 40 * ls} y={ly} h={560 * ls} mood={t > no ? 'sly' : 'calm'} lx={0.6} seed={0.7} />
        {/* far up the road, someone quick goes past */}
        {t > end + 2 && (() => {
          const [sx, sy, ss] = road(mix(0.25, 0.9, pr(t, end + 2, end + 6, lin)));
          return <Actor t={t} id="bina_skate" x={sx} y={sy} h={560 * ss} mood="happy" seed={0.4} a={6} />;
        })()}
      </Place>
      <Motes t={t} n={24} c="#ffffff" o={0.5} />
      {shrink > 0 && (
        <g transform={`translate(${mix(1500, 960, shrink)} ${mix(180, 540, shrink)}) scale(${mix(0.02, 1, shrink * shrink)}) translate(-960 -540)`} opacity={cl(shrink * 3)}>
          <rect x={-20} y={-20} width={1960} height={1120} rx={30} fill="url(#pGold)" />
          <ThroneRoom t={t} v={{cx: 960, cy: 470, z: 1.4}} pose="queen_read" mood="sour" lx={0} ly={0} />
        </g>
      )}
      {/* what to remember */}
      {t > end + 0.6 && (
        <g opacity={pr(t, end + 0.6, end + 1.1)} transform={`translate(960 ${200 + (1 - pr(t, end + 0.6, end + 1.1, eo)) * 30})`}>
          <rect x={-560} y={-130} width={1120} height={262} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={5} opacity={0.96} />
          {[
            ['LINEAR', 'look at every book, one by one'],
            ['BINARY', 'look in the middle, throw half away'],
            ['SORTED', 'only then: a million books, 20 looks'],
          ].map(([a, b], i) => {
            const q = pr(t, end + 1 + i * 0.45, end + 1.4 + i * 0.45, eo);
            return (
              <g key={a} opacity={q} transform={`translate(${(1 - q) * 30} ${-62 + i * 74})`}>
                <rect x={-530} y={-30} width={200} height={56} rx={28} fill={[ROBIN, TOMATO, '#5aa06a'][i]} />
                <Txt x={-430} y={10} s={32} c={i === 0 ? INK : '#fff'}>{a}</Txt>
                <Txt x={-300} y={12} s={38} c={INK} anchor="start">{b}</Txt>
              </g>
            );
          })}
        </g>
      )}
      <LalCount t={t} />
    </g>
  );
};
/** the words of a title appear as they are spoken */
const wordsUpTo = (t: number, ws: string[], full: string) => {
  const parts = full.split(' ');
  return parts.filter((_, i) => t >= wd(14, ws[i]) - 0.1).join(' ');
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd98a', 960, 540]},
  {C: S2, from: ['#8fd3e0', 300, 900]},
  {C: S3, k: 'dis'},
  {C: S4, from: [TOMATO, 1700, 900]},
  {C: S5, from: [HONEY, 760, 700]},
  {C: S6, k: 'zoom'},
  {C: S7, from: [PLUM, 960, 360]},
  {C: S8, k: 'dis'},
  {C: S9, k: 'cut'},
  {C: S10, from: [HONEY, 960, 700]},
  {C: S11, from: ['#5aa06a', 960, 340]},
  {C: S12, k: 'dis'},
  {C: S13, from: [HONEY, 960, 560]},
  {C: S14, k: 'dis'},
];
