// "Which Lockers Stay Open?"  One scene per line of script.txt.
import React from 'react';
import {held, Confetti, Glow, L, LE, Layer, Motes, Place, Pop, Rays, Sparks, Streaks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Shine, Beam, Bubble, Cake, CakeBox, Dots, FLOOR, Gear, Hall, INK, LX, Locker, MAG, NAVY, Paint, PITCH, Plaque, Ribbon, Stu, Tally, Who, doorAt, factors, handAt, hue, isOpen, lin, popIn, touches} from './cast';

type T = {t: number};
const TH = 310; // how tall a person stands in the corridor (world pixels)

/* the cake inside a locker, sitting on its floor */
const CakeIn: React.FC<{t: number; lit?: number; n?: number}> = ({t, lit = 0, n = 36}) => (
  <g transform="translate(-6 -10)">
    <Cake t={t} s={0.66} n={n} lit={lit} />
  </g>
);

/* 0  Tara has hidden a cake in locker thirty-six ... it is also Locker Day. */
const S0: React.FC<T> = ({t}) => {
  const open = wd(0, 'hidden') - 0.1,
    c36 = wd(0, 'thirty-six', 2),
    shut = wd(0, 'year'),
    out = wd(0, 'Mrs') - 0.15,
    bell = wd(0, 'Locker', 2),
    X = LX(36);
  if (t < out) {
    const v = knock(fly(t, [[0, X + 70, 740, 2.0], [open + 0.3, X + 30, 790, 2.55], [c36 + 0.8, X + 10, 845, 3.4], [out, X + 30, 835, 3.2]]), t, open + 0.15, 10, 0.5);
    const o = pr(t, open, open + 0.6, back) * (1 - pr(t, shut, shut + 0.5, eio)),
      lit = 0,
      n = Math.round(kf(t, [[c36 - 0.1, 0], [c36 + 1.2, 36]], lin));
    const lean = pr(t, open, open + 0.5) * (1 - pr(t, shut + 0.2, shut + 0.6));
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} open={(k) => (k === 36 ? o : 0)} inside={(k) => (k === 36 ? <CakeIn t={t} n={t < c36 - 0.1 ? 36 : n} lit={lit} /> : null)} glow={(k) => (k === 36 ? 0.3 + 0.2 * sn(t, 1.3) : 0)}>
          {o > 0.05 && <Glow x={X - 4} y={FLOOR - 60} r={150} c="#fff2b0" o={0.55 * o} />}
          {o > 0.05 && <Shine x={X - 4} y={FLOOR - 70} n={12} r={700} o={0.55 * o * (1 - pr(t, c36 + 0.6, shut))} a={t * 25} />}
          {t > open + 0.1 && t < open + 1.4 && <Sparks t={t} n={10} x={X - 90} y={FLOOR - 230} w={180} h={180} seed={1} r={14} />}
          <Who t={t} id="tara_watch" x={X + 170 - lean * 14} y={FLOOR + 52} h={TH} a={-lean * 3} mood={t > c36 ? 'happy' : 'calm'} lx={-1} ly={0.4} seed={0.2} />
          {t > c36 - 0.1 && t < shut + 0.3 && (
            <g transform={`translate(${X - 4} ${FLOOR - 190})`}>
              <Plaque t={t} a={c36 - 0.1} b={shut + 0.3} x={0} y={0} s={17} c="#fffaf0" fg={MAG}>
                {n + ' CANDLES'}
              </Plaque>
            </g>
          )}
        </Hall>
        <Motes t={t} n={30} c="#fff1c0" o={0.6} r={3.5} />
      </g>
    );
  }
  /* the school, on its last day */
  const v = knock(fly(t, [[out, 960, 600, 1.06], [wd(0, 'last'), 950, 520, 1.16], [bell - 0.2, 955, 330, 1.42], [LE(0) + 0.5, 955, 300, 1.5]]), t, bell, 18, 0.9);
  const rx = mix(330, 1500, pr(t, out, bell + 1.4, lin)),
    whip = pr(t, LE(0) + 0.15, LE(0) + 0.6, ei);
  const ring = (t - bell) / 0.9;
  return (
    <g>
      <Paint />
      <g transform={`translate(${-whip * 900} 0)`}>
        <Place id="gate" v={v} d={1}>
          {/* a banner across the porch */}
          <g transform={`translate(955 ${640 + sn(t, 3) * 3})`}>
            <path d="M-210 -14Q0 22 210 -14V40Q0 76 -210 40Z" fill="#fffaf0" stroke={INK} strokeWidth={4} />
            <path d="M-210 -14Q0 22 210 -14V-2Q0 34 -210 -2Z" fill={MAG} />
            <text y={38} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill={MAG}>
              THANK YOU, MRS RAO
            </text>
          </g>
          {t > bell &&
            [0, 1, 2].map((i) => {
              const q = ring - i * 0.25;
              return q > 0 && q < 1 ? <circle key={i} cx={955} cy={160} r={60 + q * 300} fill="none" stroke="#fff6c8" strokeWidth={14 * (1 - q)} opacity={1 - q} /> : null;
            })}
          {[3, 17, 42, 64, 88, 9].map((n, i) => {
            const go = wd(0, 'Unfortunately') - 0.3 + i * 0.22,
              q = pr(t, go, go + 2.6, lin);
            return q <= 0 || q >= 1 ? null : <Stu key={n} t={t} n={n} x={mix(1900 + i * 60, 1010 + (i % 3) * 30, q)} y={mix(1080, 980, q) + (i % 2) * 14} r={mix(34, 22, q)} go={1} pace={3} flip seed={n} feel="shock" />;
          })}
          <Who t={t} id="rao_walk" x={rx} y={1150} h={420} mood="calm" seed={0.6} />
        </Place>
        <Motes t={t} n={34} c="#ffb02e" o={0.8} r={5} vx={30} vy={22} seed={3} />
      </g>
      {whip > 0 && <Streaks t={t} n={30} v={5000} o={0.6 * whip} c="#fff6dc" h={14} />}
      <Pop t={t} a={bell + 0.1} x={1300} y={230} s={100} c="#ffd04a" edge={NAVY} r={-5}>
        LOCKER DAY!
      </Pop>
    </g>
  );
};

/* 1  What is Locker Day? ... Bang, bang, bang. A hundred times. */
const S1: React.FC<T> = ({t}) => {
  const a = L(1) - 0.32,
    pull = wd(1, 'hundred'),
    s1 = wd(1, 'Student'),
    b1 = wd(1, 'Bang'),
    b2 = wd(1, 'bang', 2),
    b3 = wd(1, 'bang', 3),
    fast = b3 + 0.15,
    end = wd(1, 'hundred', 2) + 0.45;
  // where Dev is along the corridor, and when he passes each locker
  const devX = (q: number) => kf(q, [[s1 + 0.3, LX(1) - 420], [b1 - 0.05, LX(1) + 70], [b2 - 0.05, LX(2) + 70], [b3 - 0.05, LX(3) + 70], [fast + 0.3, LX(3) + 300], [end, LX(100) + 90]], (x) => x);
  const passT = (n: number) => (n === 1 ? b1 : n === 2 ? b2 : n === 3 ? b3 : mix(fast + 0.3, end, (LX(n) + 70 - LX(3) - 300) / (LX(100) + 90 - LX(3) - 300)));
  const dx = devX(t);
  let v: View;
  if (t < s1 - 0.1) v = fly(t, [[a, LX(60), 640, 1.12], [pull - 0.3, LX(52), 640, 1.12], [s1 - 0.1, LX(8), 700, 0.98]]);
  else if (t < fast + 0.3) v = fly(t, [[s1 - 0.1, LX(1) + 120, 700, 1.0], [b1, LX(1) + 160, 720, 1.18], [fast + 0.3, LX(3) + 420, 720, 1.08]]);
  else {
    const f = fly(t, [[fast + 0.3, 0, 720, 1.08], [end, 0, 700, 0.9], [LE(1) + 0.6, 0, 690, 0.94]]);
    v = {...f, cx: f.cx + Math.min(dx, LX(100) + 90) + 120 * (1 - pr(t, end, end + 0.6))};
  }
  v = knock(knock(knock(v, t, b1, 12), t, b2, 12), t, b3, 14);
  const speed = t > fast + 0.3 && t < end;
  const shutT = wd(1, 'shut'),
    nob = wd(1, 'nobody');
  // on "all shut" a ripple runs down the row: every door jumps against its latch and slams
  const rattle = (n: number) => {
    const d = t - shutT - (n - 38) * 0.035;
    return d > 0 && d < 0.4 ? 0.16 * Math.sin((d / 0.4) * Math.PI) : 0;
  };
  const op = (n: number) => (t < passT(n) ? rattle(n) : pr(t, passT(n), passT(n) + 0.35, back));
  // the count of open doors
  let cnt = 0;
  for (let n = 1; n <= 100; n++) if (t >= passT(n)) cnt++;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} open={op} ribbon={36}>
        {/* the plaque nobody can read */}
        <g transform={`translate(${LX(56)} 300)`}>
          <rect x={-190} y={-62} width={380} height={124} rx={14} fill="url(#oBrass)" stroke={INK} strokeWidth={4} />
          <rect x={-176} y={-50} width={352} height={100} rx={10} fill="#fff7e2" />
          <text y={-6} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={NAVY}>
            LOCKER DAY
          </text>
          <text y={36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill={MAG}>
            SINCE ????
          </text>
          <path d="M150 -62q30 30 40 70M150 -62q20 40 14 74M190 -40q-20 10 -26 30" stroke="#fff" strokeWidth={2} fill="none" opacity={0.8} />
        </g>
        {t > s1 && (
          <g>
            {speed &&
              [...Array(8)].map((_, i) => <rect key={i} x={dx - 420 - i * 60} y={FLOOR - 260 + i * 30} width={360} height={8} rx={4} fill="#fff" opacity={0.5} />)}
            <Who t={t} id="dev_bang" x={dx} y={FLOOR + 50 - Math.abs(sn(t, 0.5)) * 12} h={TH * 1.06} mood={t > b1 ? 'grin' : 'happy'} lx={0.6} seed={0.8} badge="1" a={speed ? 6 : 0} />
          </g>
        )}
        {[b1, b2, b3].map((b, i) => (
          <g key={i}>
            <Pop t={t} a={b} b={b + 0.45} x={LX(i + 1) - 10} y={FLOOR - 380 - i * 70} s={92} c="#ffd04a" edge={NAVY} r={-8 + i * 8}>
              BANG!
            </Pop>
          </g>
        ))}
      </Hall>
      <Motes t={t} n={26} c="#fff1c0" o={0.5} r={3} />
      {t > b1 - 0.1 && (
        <g transform={`translate(1600 150) scale(${popIn(t, b1 - 0.1)})`}>
          <rect x={-190} y={-62} width={380} height={124} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <text y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={NAVY}>
            {cnt} open
          </text>
        </g>
      )}
      {t < s1 && (
        <Pop t={t} a={pull} b={s1} x={960} y={170} s={84} c="#ffffff" edge={NAVY}>
          100 LOCKERS
        </Pop>
      )}
      {/* nobody remembers: question marks jump off the plaque */}
      {t < pull &&
        [-1, 0, 1].map((d) => {
          const [px, py] = proj(v, LX(56) + d * 230, 470 - Math.abs(d) * 30);
          return (
            <Pop key={d} t={t} a={nob + 0.15 * (d + 1)} b={pull - 0.1} x={px} y={py} s={120} c="#ffd04a" edge={NAVY} r={d * 14}>
              ?
            </Pop>
          );
        })}
    </g>
  );
};

/* a door on the board that remembers who touched it: visits = [time, student] */
const flipState = (t: number, visits: [number, number][], start: number) => {
  let o = start,
    last = -1e9,
    prev = start;
  for (const [vt] of visits)
    if (t >= vt) {
      prev = o;
      o = 1 - o;
      last = vt;
    }
  return mix(prev, o, back(cl((t - last) / 0.35)));
};

/* 2  Student two flips every second door ... Nobody has ever asked. */
const S2: React.FC<T> = ({t}) => {
  const a = L(2) - 0.32,
    t2 = wd(2, 'flips'),
    t3 = wd(2, 'every', 2),
    oA = wd(2, 'Open'),
    sB = wd(2, 'shut', 2),
    so = wd(2, 'And'),
    q = wd(2, 'Which'),
    nb = wd(2, 'Nobody'),
    nb2 = wd(2, 'Nobody', 2);
  // when students 2 and 3 reach each door of the twelve on the board
  const v2 = (n: number) => t2 + (n / 2 - 1) * 0.26,
    v3 = (n: number) => t3 + (n / 3 - 1) * 0.32;
  const visits = (n: number): [number, number][] => {
    const r: [number, number][] = [];
    if (n % 2 === 0) r.push([v2(n), 2]);
    if (n % 3 === 0) r.push([v3(n), 3]);
    return r.sort((x, y) => x[0] - y[0]);
  };
  const BX = 907,
    BY = 640,
    gap = 64,
    dx = (n: number) => BX + (n - 6.5) * gap;
  // who is hopping, and where
  const hop = (vis: (n: number) => number, step: number, from: number, to: number) => {
    const ns: number[] = [];
    for (let n = step; n <= 12; n += step) ns.push(n);
    if (t < vis(step) - 0.5 || t > vis(ns[ns.length - 1]) + 0.6) return null;
    const k: [number, number][] = [[vis(step) - 0.5, dx(0)], ...ns.map((n) => [vis(n), dx(n)] as [number, number]), [vis(ns[ns.length - 1]) + 0.6, dx(13.5)]];
    const x = kf(t, k, lin),
      ph = ((t - vis(step) + 0.5) / 0.26) % 1,
      y = BY - 152 - Math.sin(ph * Math.PI) * 46;
    return <Stu t={t} n={from} x={x} y={y} r={32} go={0.4} feel="happy" arms="tap" seed={to} />;
  };
  const zoomDoor = t > oA - 0.3 && t < so;
  let v = fly(t, [[a, 880, 530, 1.55], [t3, 930, 530, 1.58], [oA - 0.3, 940, 540, 1.58], [so, 960, 560, 1.1], [q, 960, 540, 1.04], [nb, 960, 600, 1.0], [LE(2) + 0.5, 960, 620, 1.06]]);
  const lead = 4 + (95 * pr(t, so, wd(2, 'ninety-nine') + 0.2, lin));
  const grid = pr(t, q - 0.1, q + 1.2, lin);
  return (
    <g>
      <Paint />
      <Place id="classroom" v={v} d={1}>
        {/* the twelve doors on the board */}
        {t < q + 0.2 &&
          [...Array(12)].map((_, i) => {
            const n = i + 1;
            let o = t > so - 0.2 ? doorAt(n, Math.max(3.99, lead), 0.25) : flipState(t, visits(n), 1);
            if (n === 6 && zoomDoor) o = t < oA ? 0 : t < sB ? pr(t, oA, oA + 0.4, back) : 1 - pr(t, sB, sB + 0.4, back);
            return (
              <g key={n} transform={`translate(${dx(n)} ${BY}) scale(${0.5 * (1 - grid)})`}>
                <Locker t={t} n={n} o={o} seed={n} />
                <text x={0} y={-330} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY}>
                  {n}
                </text>
              </g>
            );
          })}
        {hop(v2, 2, 2, 2)}
        {hop(v3, 3, 3, 3)}
        {zoomDoor && <Stu t={t} n={6} x={dx(6) + 52} y={BY + 4} r={24} arms="tap" feel={t > sB ? 'wink' : 'happy'} seed={6} />}
        {/* the question: a hundred doors, nobody knows */}
        {grid > 0 &&
          [...Array(100)].map((_, i) => {
            const r = Math.floor(i / 20),
              c = i % 20,
              s = popIn(t, q - 0.1 + i * 0.012, 0.3);
            return s <= 0 ? null : (
              <g key={i} transform={`translate(${536 + c * 39.5} ${400 + r * 58}) scale(${s}) rotate(${sn(t, 1.7, i * 0.13) * 4})`}>
                <rect x={-15} y={-24} width={30} height={48} rx={3} fill="#3468cc" stroke={INK} strokeWidth={2} />
                <text y={10} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#ffd04a">
                  ?
                </text>
              </g>
            );
          })}
        {/* the parade: and so on, to student ninety-nine */}
        {t > so - 0.2 && t < q + 0.6 &&
          [...Array(14)].map((_, i) => {
            const n = Math.floor(lead) - i;
            if (n < 4 || n > 99) return null;
            const x = 1700 - (lead - n) * 110 - (t - so) * 40;
            return <Stu key={n} t={t} n={n} x={x} y={872} r={30} go={1} pace={3.2} seed={n} feel={n === 99 ? 'proud' : 'calm'} o={1 - pr(t, q, q + 0.5)} />;
          })}
        {/* the class shrugs */}
        {t > nb - 0.4 &&
          [
            [190, 0],
            [450, 1],
            [690, 2],
            [880, 3],
            [1180, 4],
            [1420, 5],
            [1690, 6],
          ].map(([x, i]) => {
            const up = popIn(t, nb - 0.4 + i * 0.07, 0.4),
              sh = (t > nb + 0.1 && t < nb + 1.1) || (t > nb2 && t < nb2 + 1.4);
            return (
              <g key={i} clipPath="url(#deskLine)">
                <Stu t={t} n={[17, 42, 8, 63, 29, 88, 51][i]} x={x} y={1040 - up * 120 + (sh ? -12 : 0)} r={44} arms={sh ? 'shrug' : 'down'} feel={sh ? 'bored' : 'calm'} seed={i * 3} />
              </g>
            );
          })}
        <defs>
          <clipPath id="deskLine">
            <rect x={0} y={0} width={1920} height={884} />
          </clipPath>
        </defs>
      </Place>
      <Beam t={t} x={1700} y={-40} w={160} l={1100} a={28} o={0.25} />
      <Motes t={t} n={22} c="#fff3c8" o={0.5} r={3} />
      <Pop t={t} a={t2} b={t3 - 0.3} x={960} y={150} s={72} c="#fff" edge={NAVY}>
        EVERY 2ND
      </Pop>
      <Pop t={t} a={t3} b={oA - 0.3} x={960} y={150} s={72} c="#fff" edge={NAVY}>
        EVERY 3RD
      </Pop>
      <Pop t={t} a={oA} b={sB - 0.05} x={proj(v, dx(6), BY - 230)[0]} y={proj(v, dx(6), BY - 230)[1]} s={70} c="#7fe08a" edge={NAVY}>
        OPEN
      </Pop>
      <Pop t={t} a={sB} b={so} x={proj(v, dx(6), BY - 230)[0]} y={proj(v, dx(6), BY - 230)[1]} s={70} c="#ff8a8a" edge={NAVY}>
        SHUT
      </Pop>
      {t > so && t < q + 0.3 && (
        <g transform={`translate(960 160) scale(${popIn(t, so)})`}>
          <rect x={-240} y={-60} width={480} height={120} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <text y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={62} fill={NAVY}>
            {'Student ' + Math.min(99, Math.floor(lead))}
          </text>
        </g>
      )}
    </g>
  );
};

/* 3  Then Mrs Rao comes last ... she will see it from the far end. */
const S3: React.FC<T> = ({t}) => {
  const a = L(3) - 0.32,
    hun = wd(3, 'hundred'),
    ta = wd(3, 'Tara'),
    op = wd(3, 'open'),
    but = wd(3, 'But'),
    alr = wd(3, 'already'),
    see = wd(3, 'see'),
    far = wd(3, 'far');
  if (t < but) {
    // the lawn: a queue of students, and Mrs Rao at the very end of it
    const v = fly(t, [[a, 1300, 620, 1.25], [hun - 0.6, 700, 640, 1.3], [ta - 0.1, 760, 600, 1.18], [ta + 0.2, 1300, 600, 1.2], [but, 1350, 580, 1.28]]);
    const rx = mix(360, 520, pr(t, a, ta, lin)),
      bub = pr(t, ta + 0.3, ta + 0.8, back) * (1 - pr(t, but - 0.25, but, ei));
    return (
      <g>
        <Paint />
        <Place id="lawn" v={v} d={1}>
          {[99, 98, 97, 96, 95, 94].map((n, i) => (
            <Stu key={n} t={t} n={n} x={rx + 170 + i * 120} y={990 - i * 4} r={36} go={0.15} seed={n} flip feel={t > hun ? 'happy' : 'calm'} look={-1} />
          ))}
          <Who t={t} id="rao_walk" x={rx} y={1010} h={330} mood={t > hun ? 'happy' : 'calm'} seed={0.6} badge={t > hun ? '100' : undefined} />
          {t > hun && t < hun + 0.9 && <Sparks t={t} n={8} x={rx - 40} y={680} w={120} h={120} seed={2} r={20} />}
          {t > ta - 0.3 && <Who t={t} id="tara_watch" x={1540} y={1035} h={330} mood="happy" ly={-0.6} seed={0.2} />}
        </Place>
        <Motes t={t} n={30} c="#ffb02e" o={0.7} r={4} vx={20} vy={18} seed={5} />
        {t > hun - 0.1 && t < ta && (
          <Pop t={t} a={hun - 0.1} b={ta} x={proj(v, rx, 560)[0]} y={proj(v, rx, 560)[1]} s={74} c="#ffd04a" edge={MAG}>
            No. 100
          </Pop>
        )}
        <Bubble x={1150} y={300} w={560} h={380} p={bub} tx={1450} ty={600} id="bub3">
          <rect x={-300} y={-200} width={600} height={400} fill="#fff1d6" />
          <g transform="translate(-60 170) scale(1.05)">
            <Locker t={t} n={36} o={pr(t, op, op + 0.6, back)} inside={<CakeIn t={t} />} />
          </g>
          {t > op && <Sparks t={t} n={7} x={-180} y={-160} w={240} h={200} seed={4} r={18} />}
          <Who t={t} id="rao_smile" x={150} y={240} h={360} mood="happy" seed={0.4} />
        </Bubble>
      </g>
    );
  }
  // what she would see from the far end of the corridor
  const near = t > alr + 0.55;
  const v = near
    ? fly(t, [[alr + 0.55, LX(28), 650, 0.68], [LE(3) + 0.5, LX(29), 650, 0.7]])
    : fly(t, [[but, LX(31), 760, 1.25], [alr, LX(35), 790, 1.45], [alr + 0.55, LX(36), 790, 1.5]]);
  const o36 = pr(t, alr - 0.2, alr + 0.4, back);
  const [cx, cy] = proj(v, LX(36), FLOOR - 70);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} open={(n) => (n === 36 ? o36 : 0)} inside={(n) => (n === 36 ? <CakeIn t={t} /> : null)} glow={(n) => (n === 36 ? 0.6 : 0)} />
      <Shine x={cx} y={cy} n={10} r={1800} o={0.75 * o36} a={t * 30} />
      <Glow x={cx} y={cy} r={260} c="#fff4b0" o={0.8 * o36} />
      {near && (
        <g>
          <path d={`M300 ${520}L${cx} ${cy}`} stroke="#fff" strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" opacity={pr(t, see, see + 0.5)} />
          <g transform={`translate(${mix(-260, 0, pr(t, alr + 0.55, alr + 1.2, eo))} 0)`}>
            <Who t={t} id="rao_walk" x={200} y={1500} h={1250} mood={t > see ? 'shock' : 'calm'} seed={0.6} badge="100" />
          </g>
          <Who t={t} id="tara_panic" x={mix(2200, 1690, pr(t, far - 0.1, far + 0.3, back))} y={1180} h={620} mood="shock" seed={0.1} />
        </g>
      )}
      <Motes t={t} n={24} c="#fff1c0" o={0.5} r={3} />
    </g>
  );
};

/* 4  Dev, student one, is practising on a cupboard ... in ten minutes. */
const S4: React.FC<T> = ({t}) => {
  const a = L(4) - 0.32,
    pr1 = wd(4, 'practising'),
    cup = wd(4, 'cupboard'),
    vg = wd(4, 'very'),
    bang = wd(4, 'good') + 0.15,
    ta = wd(4, 'needs'),
    fut = wd(4, 'future'),
    ten = wd(4, 'ten');
  if (t < ta - 0.1) {
    const v = knock(knock(fly(t, [[a, 700, 640, 1.2], [pr1, 640, 700, 1.32], [vg - 0.3, 560, 640, 1.2], [bang, 420, 560, 1.28], [ta, 430, 560, 1.3]]), t, pr1, 14), t, bang + 0.15, 22, 0.6);
    // the lower cupboard Dev bangs: its door is hinged on the left at x = 398
    const bangs = [pr1, pr1 + 0.55, cup + 0.2, vg - 0.2],
      sw = Math.max(...bangs.map((b) => (t < b ? 0 : Math.exp(-(t - b) * 3) * Math.abs(Math.cos((t - b) * 9))))),
      o1 = t < pr1 ? 0 : 0.25 + 0.75 * sw;
    // the tall cupboard falls open by itself
    const swingT = pr(t, vg, bang - 0.1, back),
      drop = pr(t, bang - 0.05, bang + 0.3, ei);
    const devX = mix(980, 760, pr(t, a, pr1, eo));
    return (
      <g>
        <Paint />
        <Place id="pantry" v={v} d={1}>
          {/* the lower door, drawn over the painted one */}
          <g transform={`translate(398 705)`}>
            <rect x={0} y={0} width={172} height={182} fill="#3a1d0a" />
            <rect x={6} y={8} width={160} height={6} fill="#c27a3e" />
            <g transform={`matrix(${Math.cos(o1 * 1.9)} 0 0 1 0 0)`}>
              <rect x={0} y={0} width={172} height={182} rx={4} fill="url(#oTeak)" stroke={INK} strokeWidth={4} />
              <rect x={18} y={18} width={136} height={146} rx={4} fill="none" stroke="#5a2e10" strokeWidth={4} />
              <circle cx={150} cy={50} r={9} fill="url(#oBrass)" stroke={INK} strokeWidth={2} />
            </g>
          </g>
          {/* the tall door: shudders, swings open by itself, and drops off its hinges */}
          {t > vg - 0.1 && (
            <g>
              {swingT > 0 && (
                <g>
                  <rect x={62} y={204} width={152} height={424} fill="#4a260e" />
                  {[300, 420, 540].map((y) => (
                    <rect key={y} x={66} y={y} width={144} height={10} fill="#c27a3e" stroke={INK} strokeWidth={2} />
                  ))}
                  {[0, 1, 2].map((i) => (
                    <g key={i} transform={`translate(${92 + i * 44} 296)`}>
                      <rect x={-14} y={-46} width={28} height={46} rx={6} fill="#f3e3c8" stroke={INK} strokeWidth={2.5} opacity={0.95} />
                      <rect x={-14} y={-46} width={28} height={10} rx={3} fill="#c27a3e" />
                    </g>
                  ))}
                </g>
              )}
              <g transform={`translate(${62 + drop * 40} ${628 + drop * 330}) rotate(${drop * -82}) translate(-62 -628)`}>
                <g transform={`translate(62 0) matrix(${Math.cos(swingT * 1.7)} 0 0 1 0 0) translate(-62 0) rotate(${t < bang ? sn(t, 0.07) * 0.8 : 0} 62 628)`}>
                  <rect x={62} y={204} width={152} height={424} rx={4} fill="url(#oTeak)" stroke={INK} strokeWidth={4} />
                  <rect x={80} y={224} width={116} height={384} rx={4} fill="none" stroke="#5a2e10" strokeWidth={5} />
                  <rect x={190} y={380} width={10} height={60} rx={5} fill="url(#oBrass)" stroke={INK} strokeWidth={2} />
                </g>
              </g>
            </g>
          )}
          {t > bang + 0.15 && t < bang + 1.2 && <Txt x={150} y={900 - (t - bang) * 80} s={40} c="#fff" o={1 - pr(t, bang + 0.6, bang + 1.2)}>{''}</Txt>}
          <Who t={t} id="dev_bang" x={devX} y={1060} h={420} mood={t > bang + 0.2 ? 'shock' : 'grin'} lx={t > bang ? -1 : 0.3} seed={0.8} badge="1" flip />
        </Place>
        {t > bang + 0.15 &&
          [...Array(10)].map((_, i) => {
            const d = t - bang - 0.15,
              q = d / 1.1;
            if (q > 1) return null;
            const [px, py] = proj(held(v), 60 + rnd(i) * 260, 930);
            return <circle key={i} cx={px + (rnd(i * 3) - 0.5) * 300 * q} cy={py - 120 * Math.sin(q * 2) * rnd(i * 5)} r={(30 + 30 * rnd(i * 7)) * (1 - q * 0.6)} fill="#f3e3c8" opacity={0.8 * (1 - q)} />;
          })}
        <Pop t={t} a={pr1 + 0.05} b={pr1 + 0.8} x={proj(held(v), 470, 600)[0]} y={proj(held(v), 470, 600)[1]} s={80} c="#ffd04a" edge={NAVY} r={-8}>
          BANG!
        </Pop>
        <Pop t={t} a={bang + 0.15} b={ta} x={proj(held(v), 250, 420)[0]} y={proj(held(v), 250, 420)[1]} s={88} c="#ff8a5a" edge={NAVY} r={6}>
          CRASH!
        </Pop>
        <Motes t={t} n={22} c="#fff1c0" o={0.5} r={3} />
      </g>
    );
  }
  // the clock tower: ten minutes to know the future of a hundred doors
  const v = fly(t, [[ta - 0.1, 960, 600, 1.05], [fut, 820, 560, 1.16], [ten, 600, 500, 1.3], [LE(4) + 0.5, 570, 490, 1.34]]);
  const tx = mix(1750, 860, pr(t, ta - 0.1, ten + 0.4, eo)),
    arc = pr(t, ten, ten + 1.1, eio),
    ring = pr(t, fut - 0.1, fut + 0.8, eo);
  const CX = 322,
    CY = 405,
    R = 300;
  return (
    <g>
      <Paint />
      <Place id="clocktower" v={v} d={1}>
        {/* a hundred doors circle the clock: nobody knows which will stay open */}
        {ring > 0 &&
          [...Array(100)].map((_, i) => {
            const g = (i / 100) * Math.PI * 2 - Math.PI / 2 + t * 0.15,
              x = CX + Math.cos(g) * R * (0.4 + 0.6 * ring) * 1.08,
              y = CY + Math.sin(g) * R * (0.4 + 0.6 * ring) * 1.08,
              f = Math.abs(Math.sin(t * 3 + i * 1.7));
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${(g * 180) / Math.PI + 90})`} opacity={ring}>
                <rect x={-8} y={-12} width={16} height={24} rx={2} fill="#fff1c8" stroke={INK} strokeWidth={1.4} />
                <rect x={-8} y={-12} width={16 * f} height={24} rx={2} fill="#3468cc" stroke={INK} strokeWidth={1.4} />
              </g>
            );
          })}
        {arc > 0 && <path d={`M${CX} ${CY - R * 1.22}A${R * 1.22} ${R * 1.22} 0 ${arc > 0.5 ? 1 : 0} 1 ${CX + Math.sin(arc * Math.PI * 2 * 0.999) * R * 1.22} ${CY - Math.cos(arc * Math.PI * 2 * 0.999) * R * 1.22}`} stroke={MAG} strokeWidth={26} fill="none" strokeLinecap="round" />}
        <Who t={t} id="tara_run" x={tx} y={1010 - Math.abs(sn(t, 0.36)) * 26 * (1 - pr(t, ten, ten + 0.6))} h={380} flip mood="worry" lx={0.3} ly={-0.4} seed={0.3} />
      </Place>
      <Gear x={1720} y={1050} r={260} a={t * 22} teeth={20} />
      <Gear x={1360} y={1130} r={170} a={-t * 22 * (260 / 170) + 9} teeth={13} />
      <Beam t={t} x={420} y={-60} w={220} l={1200} a={-16} o={0.3} />
      <Motes t={t} n={34} c="#fff1c0" o={0.6} r={3.5} />
      <Pop t={t} a={ten} x={1100} y={300} s={110} c="#ffffff" edge={MAG} r={-4}>
        10 MINUTES
      </Pop>
    </g>
  );
};

/* 5  She starts small. Locker twelve ... Its factors. */
const S5: React.FC<T> = ({t}) => {
  const a = L(5) - 0.32,
    tw = wd(5, 'twelve'),
    who = wd(5, 'Who'),
    only = wd(5, 'Only'),
    into = wd(5, 'into'),
    its = wd(5, 'Its'),
    say = [wd(5, 'One'), wd(5, 'two'), wd(5, 'three'), wd(5, 'four'), wd(5, 'six'), wd(5, 'twelve', 3)],
    F = [1, 2, 3, 4, 6, 12];
  const v = fly(t, [[a, 640, 560, 1.32], [tw, 700, 540, 1.38], [who + 0.2, 930, 600, 1.18], [into, 960, 680, 1.3], [say[0] - 0.2, 1205, 745, 1.48], [say[5] + 0.3, 1215, 750, 1.52], [its + 0.1, 930, 630, 1.2], [LE(5) + 0.5, 910, 610, 1.23]]);
  const sx = (n: number) => 640 + (n - 1) * 84;
  const lineUp = pr(t, who, who + 0.9, eo);
  return (
    <g>
      <Paint />
      <Place id="classroom" v={v} d={1}>
        {/* locker twelve, drawn on the board */}
        <g transform={`translate(1190 652) scale(${0.9 * popIn(t, tw - 0.15, 0.45)})`}>
          <Locker t={t} n={12} o={0} face={t > its ? 'happy' : 'calm'} seed={1.2} />
        </g>
        {/* students one to twelve; the factors step up */}
        {[...Array(12)].map((_, i) => {
          const n = i + 1,
            fi = F.indexOf(n),
            lit = fi >= 0 ? pr(t, say[fi], say[fi] + 0.3, back) : 0,
            out = fi < 0 ? pr(t, its - 0.2, its + 0.3) : 0,
            test = t > into && t < say[0] ? Math.abs(sn(t, 0.5, n * 0.17)) : 0;
          const x = mix(sx(n) - 900 + i * 40, sx(n), cl(lineUp * 1.6 - i * 0.05));
          return (
            <g key={n}>
              {lit > 0 && <Glow x={x} y={820 - lit * 40} r={120} c="#fff2a0" o={lit} />}
              <Stu t={t} n={n} x={x} y={872 - lit * 40 + out * 10} r={36} go={lineUp < 1 && t < who + 1 ? 1 : 0} feel={lit > 0 ? 'happy' : out > 0.5 ? 'sad' : 'calm'} arms={lit > 0 ? 'up' : out > 0.5 ? 'down' : 'down'} gray={out} up={test * 6} seed={n} />
            </g>
          );
        })}
        {t > its - 0.1 && (
          <g opacity={pr(t, its - 0.1, its + 0.3)}>
            <path d={`M${sx(1) - 40} 945V965H${sx(12) + 40}V945`} stroke={NAVY} strokeWidth={14} fill="none" strokeLinejoin="round" />
            <path d={`M${sx(1) - 40} 945V965H${sx(12) + 40}V945`} stroke="#ffd04a" strokeWidth={7} fill="none" strokeLinejoin="round" />
          </g>
        )}
        {t > who - 0.1 && t < its - 0.15 ? (
          <Who t={t} id="tara_watch" x={330 + sn(t, 3.3) * 4} y={1240} h={1000} flip mood="focus" lx={0.8} ly={0.3} seed={0.15} />
        ) : (
          <Who t={t} id="tara_count" x={300 + sn(t, 3.3) * 4} y={1240} h={1000} flip mood={t < tw ? 'focus' : t > its ? 'happy' : 'calm'} lx={0.7} ly={-0.2} seed={0.15} />
        )}
      </Place>
      <Beam t={t} x={1720} y={-40} w={180} l={1100} a={26} o={0.28} />
      <Motes t={t} n={20} c="#fff3c8" o={0.5} r={3} />
      <Plaque t={t} a={its} x={960} y={150} s={64} c="#fffaf0" fg={NAVY}>
        FACTORS OF 12
      </Plaque>
      <Pop t={t} a={only} b={into + 0.6} x={960} y={160} s={72} c="#fff" edge={NAVY}>
        GOES EXACTLY INTO 12?
      </Pop>
    </g>
  );
};

/* 6  Six touches. Open, shut ... An odd number leaves it open. */
const S6: React.FC<T> = ({t}) => {
  const a = L(6) - 0.32,
    W = ['Open', 'shut', 'open', 'shut', 'open', 'shut'],
    hits = W.map((w, i) => wd(6, w, Math.floor(i / 2) + 1) - 0.08),
    F = [1, 2, 3, 4, 6, 12],
    each = wd(6, 'Each'),
    even = wd(6, 'even'),
    an = wd(6, 'An', 2),
    odd = wd(6, 'odd'),
    op4 = wd(6, 'open', 4);
  // locker nine: students one, three and nine, quickly
  const h9 = [odd - 0.05, odd + 0.45, op4 - 0.35];
  const at9 = t > an - 0.3;
  const o12 = (() => {
    let o = 0,
      last = -9,
      prev = 0;
    for (const h of hits)
      if (t >= h) {
        prev = o;
        o = 1 - o;
        last = h;
      }
    return mix(prev, o, back(cl((t - last) / 0.3)));
  })();
  const o9 = (() => {
    let o = 0,
      last = -9,
      prev = 0;
    for (const h of h9)
      if (t >= h) {
        prev = o;
        o = 1 - o;
        last = h;
      }
    return mix(prev, o, back(cl((t - last) / 0.3)));
  })();
  const cnt12 = hits.filter((h) => t >= h).length,
    cnt9 = h9.filter((h) => t >= h).length;
  const v = at9
    ? fly(t, [[an - 0.3, LX(10), 760, 1.25], [odd, LX(9) + 120, 780, 1.6], [LE(6) + 0.5, LX(9) + 100, 770, 1.55]])
    : fly(t, [[a, LX(12) + 160, 770, 2.0], [hits[0], LX(12) + 120, 770, 1.95], [hits[5] + 0.3, LX(12) + 120, 775, 2.0], [each, LX(12) + 40, 770, 1.6], [even, LX(11) + 40, 760, 1.45], [an - 0.3, LX(10) + 80, 760, 1.35]]);
  // who is at the door
  const cur = hits.reduce((k, h, i) => (t > h - 0.45 ? i : k), -1),
    cur9 = h9.reduce((k, h, i) => (t > h - 0.3 ? i : k), -1);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} open={(n) => (n === 12 ? o12 : n === 9 ? o9 : 0)} face={(n) => (n === 12 ? (t > even ? 'sly' : 'calm') : n === 9 ? (o9 > 0.5 ? 'happy' : 'calm') : null)} ribbon={36}>
        {/* the queue for locker twelve */}
        {!at9 &&
          F.map((n, i) => {
            const done = i < cur,
              now = i === cur,
              slot = LX(12) - 120 - (4 - i) * 70, // where a visitor waits after its flip
              back2 = done ? pr(t, hits[i] + 0.25, hits[i] + 0.85, eio) : 0,
              x = now ? LX(12) + 92 : done ? mix(LX(12) + 92, slot, back2) : LX(12) + 200 + (i - cur - 1) * 88,
              walk = now ? pr(t, hits[i] - 0.45, hits[i] - 0.15) : 1;
            return (
              <Stu key={n} t={t} n={n} x={now ? mix(LX(12) + 200, x, walk) : x} y={FLOOR + 40} r={34} flip arms={now && t > hits[i] - 0.15 ? 'tap' : 'down'} feel={done ? 'happy' : 'calm'} o={1 - pr(t, an - 0.75, an - 0.35)} seed={n} go={(now && walk < 1) || (back2 > 0 && back2 < 1) ? 1 : 0} />
            );
          })}
        {at9 &&
          [1, 3, 9].map((n, i) => {
            const now = i === cur9,
              done = i < cur9;
            return <Stu key={n} t={t} n={n} x={now ? LX(9) + 92 : done ? LX(9) - 240 : LX(9) + 190 + (i - cur9 - 1) * 84} y={FLOOR + 40} r={34} flip arms={now ? 'tap' : 'down'} feel={done ? 'happy' : 'calm'} o={done ? 1 - pr(t, h9[i] + 0.3, h9[i] + 0.6) : 1} seed={n} />;
          })}
        {/* tally marks on the wall above */}
        <g transform={`translate(${LX(12) - 70} ${FLOOR - 325})`}>
          <Tally t={t} x={0} y={0} n={cnt12} s={0.75} />
        </g>
        {at9 && (
          <g transform={`translate(${LX(9) - 40} ${FLOOR - 325})`}>
            <Tally t={t} x={0} y={0} n={cnt9} s={0.75} />
          </g>
        )}
      </Hall>
      <Motes t={t} n={22} c="#fff1c0" o={0.5} r={3} />
      {hits.map((h, i) => (
        <Pop key={i} t={t} a={h} b={h + 0.42} x={proj(v, LX(12) + 235, FLOOR - 205 - (i % 2) * 20)[0]} y={proj(v, LX(12) + 235, FLOOR - 205 - (i % 2) * 20)[1]} s={84} c={i % 2 ? '#ff8a8a' : '#7fe08a'} edge={NAVY} r={i % 2 ? 6 : -6}>
          {i % 2 ? 'SHUT' : 'OPEN'}
        </Pop>
      ))}
      <Plaque t={t} a={even} b={an - 0.2} x={1380} y={200} s={66} c="#fffaf0" fg={NAVY}>
        EVEN = SHUT
      </Plaque>
      <Plaque t={t} a={odd + 0.6} x={1400} y={200} s={66} c="#fffaf0" fg={MAG}>
        ODD = OPEN
      </Plaque>
      {t > each && t < an - 0.2 && (
        <g transform={`translate(560 210) scale(${popIn(t, each)})`}>
          <rect x={-150} y={-62} width={300} height={124} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <text y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill={NAVY}>
            6 flips
          </text>
        </g>
      )}
    </g>
  );
};

/* a couple of dancers: two students holding hands, turning round each other */
const Couple: React.FC<{t: number; a: number; b: number; x: number; y: number; r?: number; from: number; seed?: number; spin?: number; wide?: number}> = ({t, a, b, x, y, r = 46, from, seed = 0, spin = 1, wide = 1.6}) => {
  const k = r / 40,
    join = pr(t, from, from + 0.5, eo),
    ph = t > from + 0.5 ? (t - from - 0.5) * 1.6 * spin : 0,
    c = Math.cos(ph),
    sp = mix(170, 150, join) * k,
    dy = Math.sin(ph) * 16 * k,
    lift = Math.abs(Math.sin(ph * 2)) * 8 * join;
  const L1 = {n: a, x: x - (sp / 2) * c * mix(wide, 1, join), y: y - dy},
    L2 = {n: b, x: x + (sp / 2) * c * mix(wide, 1, join), y: y + dy};
  const P = [L1, L2].sort((p, q) => p.y - q.y);
  return (
    <g>
      {P.map((p) => (
        <Stu key={p.n} t={t} n={p.n} x={p.x} y={p.y - lift} r={r} arms={join > 0.5 ? 'hold' : 'down'} flip={p.x > x} feel={join > 0.5 ? 'happy' : 'calm'} seed={p.n + seed} />
      ))}
    </g>
  );
};
/* the cushion Tara leans on */
const Cushion: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M-110 -60Q0 -86 110 -60Q130 0 110 60Q0 86 -110 60Q-130 0 -110 -60Z" fill="url(#oMag)" stroke={INK} strokeWidth={5} />
    <path d="M-80 -40Q0 -56 80 -40Q94 0 80 40Q0 56 -80 40Q-94 0 -80 -40Z" fill="none" stroke="#ffd04a" strokeWidth={5} strokeDasharray="10 8" />
    {[-1, 1].map((d) => (
      <circle key={d} cx={d * 118} cy={d * -62} r={12} fill="#ffd04a" stroke={INK} strokeWidth={3} />
    ))}
  </g>
);

/* 7  Now, factors come in pairs ... Tara relaxes. */
const S7: React.FC<T> = ({t}) => {
  const a = L(7) - 0.32,
    pairs = wd(7, 'pairs'),
    mul = wd(7, 'multiply'),
    p1 = wd(7, 'One'),
    p2 = wd(7, 'Two'),
    p3 = wd(7, 'Three'),
    ev = wd(7, 'Every'),
    cnt = wd(7, 'count'),
    ev2 = wd(7, 'Every', 2),
    ta = wd(7, 'Tara'),
    rel = wd(7, 'relaxes');
  const relax = t > ta - 0.3;
  const v = relax
    ? fly(t, [[ta - 0.3, 1330, 640, 1.38], [LE(7) + 0.5, 1360, 650, 1.45]])
    : fly(t, [[a, 960, 700, 1.0], [pairs, 940, 730, 1.12], [p1 - 0.2, 650, 770, 1.35], [p2 - 0.2, 930, 770, 1.3], [p3 - 0.2, 1150, 770, 1.22], [ev, 960, 720, 1.08], [ev2, 980, 700, 1.04], [ta - 0.3, 1000, 690, 1.1]]);
  const C = [
    [1, 12, 560, p1],
    [2, 6, 960, p2],
    [3, 4, 1360, p3],
  ];
  const enter = pr(t, a, a + 1.4, eo);
  return (
    <g>
      <Paint />
      <Place id="ballroom" v={v} d={1}>
        {!relax &&
          C.map(([m, n, x, at], i) => (
            <g key={i} transform={`translate(${(1 - enter) * (i - 1) * 300} 0)`}>
              {t > ev && <ellipse cx={x} cy={905} rx={130} ry={26} fill="#fff6c8" opacity={0.4} />}
              <Couple t={t} a={m} b={n} x={x + (t > ev ? sn(t, 4, i * 0.3) * 40 : 0)} y={900} r={58} wide={0.92} from={at} seed={i} spin={i % 2 ? -1 : 1} />
              <Plaque t={t} a={at + 0.1} b={ta - 0.4} x={x} y={590} s={48} c="#fffaf0" fg={MAG}>
                {`${m} × ${n}`}
              </Plaque>
            </g>
          ))}
        {relax && (
          <g>
            <Cushion x={1420} y={560} a={-12} s={popIn(t, ta - 0.1, 0.5)} />
            <Who t={t} id="tara_count" x={1360} y={1060} h={640} a={-9} mood={t > rel ? 'happy' : 'calm'} seed={0.15} />
          </g>
        )}
      </Place>
      <Motes t={t} n={30} c="#fff1c0" o={0.6} r={3.5} />
      <Sparks t={t} n={8} x={900} y={60} w={600} h={300} seed={7} r={16} />
      <Pop t={t} a={mul} b={p1 - 0.2} x={960} y={170} s={78} c="#ffd04a" edge={NAVY}>
        PAIRS MULTIPLY TO 12
      </Pop>
      {t > cnt - 0.2 && t < ta - 0.3 && (
        <g transform={`translate(960 170) scale(${popIn(t, cnt - 0.2)})`}>
          <rect x={-230} y={-64} width={460} height={128} rx={28} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <text y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill={NAVY}>
            6 = EVEN
          </text>
        </g>
      )}
      {t > ev2 && t < ta - 0.3 && (
        <g transform={`translate(1640 420) scale(${popIn(t, ev2)})`}>
          <rect x={-90} y={-130} width={180} height={260} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <g transform="translate(0 122) scale(0.72)">
            <Locker t={t} n={12} o={0} face="calm" seed={2} />
          </g>
        </g>
      )}
    </g>
  );
};

/* 8  But then she tries thirty-six ... Tara stops relaxing. */
const S8: React.FC<T> = ({t}) => {
  const a = L(8) - 0.32,
    tr = wd(8, 'thirty-six'),
    q = [wd(8, 'One'), wd(8, 'Two'), wd(8, 'Three'), wd(8, 'Four')],
    six = wd(8, 'six'),
    with6 = wd(8, 'With'),
    own = wd(8, 'own'),
    stu = wd(8, 'Student'),
    once = wd(8, 'once'),
    nine = wd(8, 'Nine', 2),
    odd = wd(8, 'Odd'),
    wide = wd(8, 'Wide'),
    ta = wd(8, 'Tara'),
    stops = wd(8, 'stops');
  const P = [
    [1, 36],
    [2, 18],
    [3, 12],
    [4, 9],
  ];
  const MX = 1372,
    MY = 690; // the middle mirror: its foot
  if (t < wide - 0.15) {
    const v = fly(t, [[a, 1100, 700, 1.05], [q[0] - 0.2, 700, 760, 1.15], [q[2], 900, 760, 1.12], [six - 0.3, 1200, 700, 1.3], [with6, 1320, 650, 1.5], [stu, 1280, 680, 1.3], [nine, 1000, 690, 1.06], [wide, 1000, 690, 1.08]]);
    const lone = pr(t, six - 0.2, six + 0.6, eo),
      sx = mix(1500, 1330, lone),
      turn = t > with6 ? (t - with6) * 2.4 : 0,
      refl = pr(t, with6 - 0.1, with6 + 0.4);
    const tally = Math.min(9, Math.floor(pr(t, nine - 0.4, nine + 0.6, lin) * 9 + (t > nine + 0.6 ? 1 : 0)));
    return (
      <g>
        <Paint />
        <Place id="ballroom" v={v} d={1}>
          <Glow x={1268} y={320} r={260} c="#fff3c0" o={0.4 + 0.3 * lone} />
          {/* the reflection of six, in the mirror */}
          <defs>
            <clipPath id="mir">
              <rect x={1290} y={330} width={164} height={345} rx={20} />
            </clipPath>
          </defs>
          <g clipPath="url(#mir)" opacity={0.75 * refl}>
            <rect x={1290} y={330} width={164} height={345} fill="#fff6dc" opacity={0.25} />
            <Stu t={t} n={6} x={MX + 2 - (sx - MX) * 0.22} y={MY - 20} r={40} arms={t > with6 ? 'hold' : 'down'} flip={false} feel="happy" seed={6} />
          </g>
          {P.map(([m, n], i) => (
            <g key={i}>
              <Couple t={t} a={m} b={n} x={250 + i * 285 + (t > six ? sn(t, 4.5, i * 0.25) * 22 : 0)} y={930 - (i % 2) * 40} r={44} wide={0.78} from={q[i]} seed={i + 4} spin={i % 2 ? 1 : -1} />
              {/* the sums step aside while the camera goes in on six, and come back for the count */}
              <Plaque t={t} a={q[i] + 0.1} b={six - 0.1} x={250 + i * 285} y={680 - (i % 2) * 40} s={40} c="#fffaf0" fg={MAG}>
                {`${m} × ${n}`}
              </Plaque>
              <Plaque t={t} a={nine - 0.5 + i * 0.08} b={wide} x={250 + i * 285} y={680 - (i % 2) * 40} s={40} c="#fffaf0" fg={MAG}>
                {`${m} × ${n}`}
              </Plaque>
            </g>
          ))}
          {/* six, alone: it holds out a hand to itself */}
          {lone > 0 && (
            <g>
              <ellipse cx={sx} cy={905} rx={110} ry={24} fill="#fff6c8" opacity={0.5} />
              {/* it turns on the spot; the number on its face never reads backwards */}
              <Stu t={t} n={6} x={sx} y={900 - Math.abs(Math.sin(turn)) * 12} r={52} arms={t > with6 ? 'hold' : 'down'} feel={t > own ? 'happy' : 'calm'} seed={6} flip={Math.cos(turn) < 0} />
            </g>
          )}
          <Plaque t={t} a={with6 + 0.2} b={wide} x={sx + 210} y={760} s={46} c="#fffaf0" fg={MAG}>
            6 × 6
          </Plaque>
        </Place>
        <Motes t={t} n={30} c="#fff1c0" o={0.6} r={3.5} />
        <Sparks t={t} n={8} x={1100} y={100} w={400} h={300} seed={9} r={16} />
        <Pop t={t} a={tr} b={q[0] - 0.1} x={960} y={160} s={96} c="#ffd04a" edge={NAVY}>
          36?
        </Pop>
        <Pop t={t} a={stu} b={nine - 0.2} x={960} y={160} s={76} c="#fff" edge={MAG}>
          SIX COMES ONCE
        </Pop>
        {t > nine - 0.4 && (
          <g transform={`translate(960 170) scale(${popIn(t, nine - 0.4)})`}>
            <rect x={-330} y={-70} width={660} height={140} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={5} />
            <text x={0} y={24} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={t > odd ? MAG : NAVY}>
              {t > odd ? '9 = ODD' : 'factors: ' + tally}
            </text>
          </g>
        )}
      </g>
    );
  }
  if (t < ta - 0.1) {
    // wide open: locker thirty-six, all by itself
    const v = knock(fly(t, [[wide - 0.15, LX(36), 820, 2.0], [ta, LX(36), 820, 2.3]]), t, wide + 0.1, 20, 0.5);
    const o = pr(t, wide, wide + 0.45, back);
    const [gx, gy] = proj(v, LX(36), FLOOR - 70);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} open={(n) => (n === 36 ? o : 0)} inside={(n) => (n === 36 ? <CakeIn t={t} /> : null)} glow={(n) => (n === 36 ? 0.7 : 0)} />
        <Shine x={gx} y={gy} n={12} r={1500} o={0.7 * o} a={t * 40} />
        <Pop t={t} a={wide + 0.05} x={960} y={170} s={110} c="#7fe08a" edge={NAVY} r={-4}>
          WIDE OPEN!
        </Pop>
      </g>
    );
  }
  // and Tara stops relaxing: the cushion leaves without her
  const v = fly(t, [[ta - 0.1, 1360, 650, 1.45], [LE(8) + 0.5, 1340, 640, 1.52]]);
  const gone = pr(t, stops, stops + 0.7, ei);
  return (
    <g>
      <Paint />
      <Place id="ballroom" v={v} d={1}>
        <Cushion x={1420 + gone * 900} y={560 - gone * 500} a={-12 + gone * 300} />
        <Who t={t} id={t < stops ? 'tara_count' : 'tara_panic'} x={1360} y={1060} h={640} a={t < stops ? -9 : 0} mood={t < stops ? 'happy' : 'shock'} seed={0.15} />
      </Place>
      <Motes t={t} n={30} c="#fff1c0" o={0.6} r={3.5} />
    </g>
  );
};

/* Mrs Rao's portrait, hung over the painting in the study: her drawn face can wink */
const Portrait: React.FC<{t: number; x: number; y: number; s?: number; wink?: number; mood?: any}> = ({t, x, y, s = 1, wink = 0, mood = 'happy'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <clipPath id="portr">
        <rect x={-86} y={-116} width={172} height={232} rx={8} />
      </clipPath>
    </defs>
    <rect x={-104} y={-134} width={208} height={268} rx={12} fill="url(#oBrass)" stroke={INK} strokeWidth={5} />
    <rect x={-86} y={-116} width={172} height={232} rx={8} fill="#f7e2c0" />
    <g clipPath="url(#portr)">
      <rect x={-86} y={-116} width={172} height={232} fill="url(#oCream)" />
      <Who t={wink > 0.5 ? 1.25 : t} id="rao_smile" x={2} y={515} h={640} mood={mood} seed={0.9} />
    </g>
    <path d="M-86 -116L-30 -116L-86 -40Z" fill="#fff" opacity={0.25} />
  </g>
);
/* a root sign drawn as a path (the font has none) with a number under it */
const Root: React.FC<{x: number; y: number; s?: number; n: string; c?: string}> = ({x, y, s = 1, n, c = MAG}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-70 -10L-56 -18L-34 30L-6 -56H${30 + n.length * 40}`} stroke={NAVY} strokeWidth={18} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d={`M-70 -10L-56 -18L-34 30L-6 -56H${30 + n.length * 40}`} stroke={c} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <text x={12 + n.length * 20} y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={NAVY}>
      {n}
    </text>
  </g>
);

/* 9  A factor pairs with itself only in a perfect square ... an odd number of factors. */
const S9: React.FC<T> = ({t}) => {
  const a = L(9) - 0.32,
    itself = wd(9, 'itself'),
    perf = wd(9, 'perfect'),
    four = wd(9, 'Four'),
    e81 = wd(9, 'Eighty-one'),
    n9 = wd(9, 'nine'),
    lonely = wd(9, 'lonely'),
    root = wd(9, 'root'),
    so = wd(9, 'So'),
    odd = wd(9, 'odd');
  const v = fly(t, [[a, 1150, 520, 1.12], [perf, 1000, 520, 1.16], [four, 960, 520, 1.2], [e81, 980, 500, 1.1], [lonely, 1020, 520, 1.18], [root + 0.3, 880, 540, 1.1], [so, 780, 520, 1.16], [LE(9) + 0.5, 750, 510, 1.22]]);
  // which square is floating in the sunbeam
  const stage = t < four - 0.15 ? 0 : t < e81 - 0.1 ? 1 : 2;
  const CX = 1060,
    CY = 520;
  const rect = pr(t, a, a + 0.8, eo),
    sq36 = pr(t, perf - 0.1, perf + 0.5, eo);
  return (
    <g>
      <Paint />
      <Place id="study" v={v} d={1}>
        <Beam t={t} x={700} y={120} w={260} l={900} a={-22} o={0.4} />
        <Portrait t={t} x={427} y={392} s={1.06} wink={t > odd - 0.1 && t < odd + 0.5 ? 1 : 0} mood={t > odd ? 'sly' : 'happy'} />
        <Glow x={CX} y={CY} r={420} c="#fff6c8" o={0.55} />
        {stage === 0 && (
          <g>
            {/* twelve beads: three by four, a pair of different partners; then thirty-six as six by six */}
            {sq36 <= 0 ? (
              <g>
                <Dots t={t} x={CX} y={CY} rows={3} cols={4} gap={70} p={rect * 12} r={22} />
                <Txt x={CX} y={CY + 170} s={56} c="#fff3c4">3 × 4 = 12</Txt>
              </g>
            ) : (
              <g>
                <Dots t={t} x={CX} y={CY} rows={6} cols={6} gap={52} p={sq36 * 36} r={18} hi={(i, j) => (t > perf + 0.4 && i === j ? 1 : 0)} />
                <Txt x={CX} y={CY + 230} s={56} c="#fff3c4">6 × 6 = 36</Txt>
              </g>
            )}
          </g>
        )}
        {stage === 1 && (
          <g>
            <Dots t={t} x={CX} y={CY} rows={2} cols={2} gap={90} p={pr(t, four - 0.15, four + 0.5, lin) * 4} r={30} />
            <Txt x={CX} y={CY + 170} s={60} c="#fff3c4">2 × 2 = 4</Txt>
          </g>
        )}
        {stage === 2 && (
          <g>
            <Dots t={t} x={CX} y={CY - 10} rows={9} cols={9} gap={40} p={pr(t, e81 - 0.1, n9 + 0.8, lin) * 81} r={14} hi={(i, j) => (t > lonely - 0.1 && i === 8 ? pr(t, lonely - 0.1 + j * 0.06, lonely + 0.2 + j * 0.06) : 0)} />
            <Txt x={CX} y={CY + 250} s={56} c="#fff3c4">9 × 9 = 81</Txt>
            {t > lonely && (
              <g opacity={pr(t, lonely, lonely + 0.4)}>
                <path d={`M${CX - 170} ${CY + 190}H${CX + 170}`} stroke={MAG} strokeWidth={8} strokeLinecap="round" />
                <Txt x={CX} y={CY + 186 + 70} s={1} c={NAVY}>{''}</Txt>
              </g>
            )}
          </g>
        )}
        {/* the lonely middle factor dances by itself */}
        {t > lonely && <Stu t={t} n={9} x={CX + 330} y={860 - Math.abs(sn(t, 0.7)) * 14} r={52} arms="hold" feel="happy" seed={9} lean={sn(t, 1.4) * 8} />}
      </Place>
      <Motes t={t} n={36} c="#fff1c0" o={0.65} r={3.5} />
      <Pop t={t} a={perf} b={four - 0.2} x={960} y={140} s={88} c="#ffd04a" edge={NAVY}>
        PERFECT SQUARE
      </Pop>
      {t > root - 0.4 && (
        <g transform={`translate(1500 150) scale(${0.85 * popIn(t, root - 0.4)})`}>
          <rect x={-230} y={-95} width={460} height={190} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <Root x={-110} y={14} n="81" />
          <text x={78} y={38} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={MAG}>
            = 9
          </text>
        </g>
      )}
      <Pop t={t} a={root - 0.3} x={1500} y={300} s={58} c="#fff" edge={MAG}>
        SQUARE ROOT
      </Pop>
      <Plaque t={t} a={so + 0.3} x={960} y={970} s={56} c="#fffaf0" fg={NAVY}>
        SQUARE = ODD NUMBER OF FACTORS
      </Plaque>
    </g>
  );
};

const SQ = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100];
/* one strip of the corridor, for the four-row view */
const Strip: React.FC<{t: number; row: number; y: number; h: number; open: (n: number) => number; glow: (n: number) => number; id: string}> = ({t, row, y, h, open, glow, id}) => {
  const z = 1920 / (25 * PITCH),
    cx = (LX(row * 25 + 1) + LX(row * 25 + 25)) / 2,
    cy = 760;
  const v: View = {cx, cy, z, r: 0};
  return (
    <g>
      <clipPath id={id}>
        <rect x={0} y={y} width={1920} height={h} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(0 ${y + h / 2 - 540})`}>
          <Hall t={t} v={v} open={open} glow={glow} ribbon={36} />
        </g>
      </g>
      <rect x={0} y={y} width={1920} height={h} fill="none" stroke="#fffaf0" strokeWidth={8} />
    </g>
  );
};

/* 10  So just ten doors end up open ... the ten worst doors in the building. */
const S10: React.FC<T> = ({t}) => {
  const a = L(10) - 0.32,
    ten = wd(10, 'ten'),
    say = [wd(10, 'One'), wd(10, 'four'), wd(10, 'nine'), wd(10, 'sixteen')],
    on = wd(10, 'on'),
    hun = wd(10, 'hundred'),
    Ten = wd(10, 'ten', 2),
    tt = wd(10, 'times'),
    ta = wd(10, 'Tara'),
    worst = wd(10, 'worst');
  const when = (n: number) => {
    const i = SQ.indexOf(n);
    if (i < 0) return 1e9;
    return i < 4 ? say[i] : mix(on, hun + 0.1, (i - 4) / 5);
  };
  const open = (n: number) => (t < when(n) ? 0 : pr(t, when(n), when(n) + 0.4, back)),
    glow = (n: number) => (SQ.includes(n) && t > when(n) ? 0.5 + 0.3 * sn(t, 1.2, n * 0.1) : 0);
  const count = SQ.filter((n) => t > when(n)).length;
  if (t < Ten - 0.2) {
    const split = pr(t, a + 0.1, ten + 0.4, eio);
    return (
      <g>
        <Paint />
        <rect width={1920} height={1080} fill="#fffaf0" />
        <rect width={1920} height={118} fill="url(#oTeak)" />
        <rect y={110} width={1920} height={8} fill="url(#oBrass)" />
        {[0, 1, 2, 3].map((r) => (
          <g key={r} transform={`translate(${(1 - split) * (r % 2 ? 1 : -1) * 1920 * (r ? 1 : 0)} 0)`}>
            <Strip t={t} row={r} y={118 + r * 240} h={240} open={open} glow={glow} id={'st' + r} />
            {/* the number of each square, big, as its door opens */}
            {SQ.filter((n) => Math.floor((n - 1) / 25) === r).map((n) => {
              const z = 1920 / (25 * PITCH),
                cxr = (LX(r * 25 + 1) + LX(r * 25 + 25)) / 2,
                x = 960 + (LX(n) - cxr) * z,
                y = 118 + r * 240 + 120 + (FLOOR - 150 - 760) * z,
                k = popIn(t, when(n) + 0.1, 0.4);
              return k <= 0 ? null : (
                <g key={n} transform={`translate(${x} ${y}) scale(${k})`}>
                  <circle r={30} fill={MAG} stroke="#fffaf0" strokeWidth={5} />
                  <text y={n > 99 ? 8 : 10} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={n > 99 ? 22 : 30} fill="#fff">
                    {n}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
        <Motes t={t} n={20} c="#fff1c0" o={0.5} r={3} />
        {t > say[0] - 0.2 && (
          <g transform={`translate(1680 59) scale(${0.8 * popIn(t, say[0] - 0.2)})`}>
            <rect x={-170} y={-60} width={340} height={120} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
            <text y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={62} fill={MAG}>
              {count + ' open'}
            </text>
          </g>
        )}
        <g transform="translate(200 59)">
          <rect x={-110} y={-28} width={220} height={56} rx={14} fill="#fffaf0" opacity={0.95} />
          <text y={11} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={32} fill={NAVY}>
            not to scale
          </text>
        </g>
      </g>
    );
  }
  if (t < ta - 0.2) {
    // ten rows of ten: a hundred lockers, and the ten squares open
    const g = pr(t, Ten - 0.2, Ten + 0.6, eo);
    const v = fly(t, [[Ten - 0.2, 940, 590, 0.84], [tt, 950, 585, 0.91], [ta - 0.2, 955, 585, 0.95]]);
    const bk = pr(t, Ten - 0.3, Ten + 0.2, eo);
    return (
      <g>
        <Paint />
        <Place id="classroom" v={v} d={0.5} />
        <Layer v={v}>
          {/* a big framed board, wheeled into the classroom */}
          <g transform={`translate(935 1086) scale(${mix(0.6, 1, bk)}) translate(-935 -1086)`} opacity={bk}>
            <rect x={452} y={112} width={990} height={990} rx={22} fill="#3a1d0a" opacity={0.25} />
            <rect x={440} y={96} width={990} height={990} rx={22} fill="url(#oTeak)" stroke={INK} strokeWidth={6} />
            <rect x={464} y={120} width={942} height={942} rx={12} fill="#fffaf0" stroke={INK} strokeWidth={3} />
          </g>
          {SQ.map((n) => {
            const i = n - 1,
              x = 600 + (i % 10) * 80,
              y = 205 + Math.floor(i / 10) * 85;
            return <rect key={'h' + n} x={x - 39} y={y - 6} width={78} height={92} rx={12} fill="#fff07a" opacity={0.9 * popIn(t, Ten + 0.2)} />;
          })}
          {[...Array(100)].map((_, i) => {
            const n = i + 1,
              r = Math.floor(i / 10),
              c = i % 10,
              x = 600 + c * 80,
              y = 205 + r * 85,
              s = popIn(t, Ten - 0.2 + i * 0.006, 0.3);
            return (
              <g key={n} transform={`translate(${x} ${y + 80}) scale(${0.58 * s} ${0.26 * s})`}>
                <Locker t={t} n={n} o={SQ.includes(n) ? 1 : 0} glow={SQ.includes(n) ? 0.6 : 0} />
              </g>
            );
          })}
          {SQ.map((n) => {
            const i = n - 1;
            return (
              <text key={'n' + n} x={600 + (i % 10) * 80 + 4} y={205 + Math.floor(i / 10) * 85 + 52} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={n > 99 ? 26 : 32} fill={MAG} stroke="#fffaf0" strokeWidth={6} paintOrder="stroke" opacity={popIn(t, Ten + 0.3)}>
                {n}
              </text>
            );
          })}
          <g opacity={pr(t, tt - 0.6, tt)}>
            <path d="M560 180H1360" stroke={MAG} strokeWidth={8} strokeLinecap="round" />
            <path d="M548 190V1060" stroke={MAG} strokeWidth={8} strokeLinecap="round" />
            <Txt x={960} y={160} s={52} c={MAG}>10</Txt>
            <Txt x={500} y={640} s={52} c={MAG}>10</Txt>
          </g>
        </Layer>
        <Plaque t={t} a={tt + 0.6} x={1665} y={600} s={46} c="#fffaf0" fg={NAVY}>
          10 × 10 = 100
        </Plaque>
        <Pop t={t} a={Ten} b={ta - 0.25} x={1665} y={420} s={56} c="#ffd04a" edge={NAVY}>
          10 SQUARES
        </Pop>
      </g>
    );
  }
  // the worst door of all: hers
  const v = fly(t, [[ta - 0.2, LX(36) + 200, 760, 1.35], [worst, LX(36) + 120, 770, 1.6], [LE(10) + 0.6, LX(36) + 110, 770, 1.65]]);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} open={(n) => (SQ.includes(n) ? 1 : 0)} glow={(n) => (n === 36 ? 0.6 : SQ.includes(n) ? 0.4 : 0)} inside={(n) => (n === 36 ? <CakeIn t={t} /> : null)}>
        <Shine x={LX(36)} y={FLOOR - 160} n={10} r={850} o={0.5} a={t * 20} />
        <Who t={t} id="tara_panic" x={LX(36) + 300} y={FLOOR + 150 - 40 * (1 - pr(t, ta - 0.2, ta + 0.4, back))} h={TH * 1.6} mood="shock" seed={0.1} sq={t > worst ? 0.02 * sn(t, 0.2) : 0} />
        {/* the warning sign */}
        <g transform={`translate(${LX(36)} ${FLOOR - 400}) scale(${popIn(t, worst - 0.1)}) rotate(${sn(t, 0.9) * 6})`}>
          <path d="M0 -70L64 44H-64Z" fill="#ffd04a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <text y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={70} fill={INK}>
            !
          </text>
        </g>
      </Hall>
      <Motes t={t} n={22} c="#fff1c0" o={0.5} r={3} />
    </g>
  );
};

/* 11  But a square gives her an idea ... The ninth flip is hers alone. */
const S11: React.FC<T> = ({t}) => {
  const a = L(11) - 0.32,
    idea = wd(11, 'idea'),
    lk = wd(11, 'Locker'),
    nine = wd(11, 'nine'),
    eight = wd(11, 'Eight'),
    bef = wd(11, 'before'),
    e2 = wd(11, 'Eight', 2),
    shut = wd(11, 'Shut'),
    ninth = wd(11, 'ninth'),
    hers = wd(11, 'hers');
  const F = [1, 2, 4, 5, 10, 20, 25, 50];
  const flips = F.map((_, i) => mix(e2 - 0.1, shut - 0.12, i / 7));
  const nf = flips.filter((f) => t >= f).length;
  const last = nf ? flips[nf - 1] : -9,
    o = mix((nf - 1) % 2 === 0 ? 0 : 1, nf % 2, back(cl((t - last) / 0.14))) * (nf ? 1 : 0);
  const v = knock(fly(t, [[a, 700, 560, 1.12], [idea, 640, 540, 1.25], [lk, 1000, 560, 1.1], [nine, 1100, 560, 1.18], [eight, 1050, 620, 1.1], [e2, 1060, 680, 1.22], [ninth, 1110, 610, 1.13], [LE(11) + 0.5, 1120, 600, 1.16]]), t, eight + 0.3, 14);
  const lift = pr(t, lk - 0.2, lk + 0.8, eo);
  const land = pr(t, eight - 0.3, eight + 0.3, ei),
    LXc = 1220,
    LYc = mix(820 - lift * 40 + sn(t, 3) * 8, 1000, land);
  const orbit = t < eight;
  return (
    <g>
      <Paint />
      <Place id="clocktower" v={v} d={1}>
        <Beam t={t} x={560} y={-60} w={240} l={1300} a={-10} o={0.25 + 0.25 * pr(t, idea - 0.3, idea + 0.3)} />
        <Glow x={470} y={460} r={300} c="#fff6c0" o={0.7 * pr(t, idea - 0.3, idea + 0.3)} />
        <Who t={t} id="tara_count" x={470} y={1040} h={560} flip mood={t > idea ? 'happy' : 'focus'} lx={0.6} seed={0.15} />
        {t > idea - 0.1 && t < idea + 1.4 && <Sparks t={t} n={8} x={520} y={380} w={160} h={160} seed={3} r={22} />}
        {/* locker one hundred floats up into the light */}
        {lift > 0 && (
          <g transform={`translate(${LXc} ${LYc}) scale(${1.3 * lift})`}>
            <ellipse cx={0} cy={60} rx={80} ry={14} fill="#5a3010" opacity={0.18} />
            <Locker t={t} n={100} o={o} face={t > shut ? 'sly' : null} glow={0.4} />
          </g>
        )}
        {/* its nine factors: they circle it, then queue up */}
        {lift > 0.3 &&
          [...F, 100].map((n, i) => {
            const g = (i / 9) * Math.PI * 2 + t * 0.9;
            const ox = LXc + Math.cos(g) * 330,
              oy = LYc - 200 + Math.sin(g) * 120;
            const j = Math.max(0, i - nf),
              qx = n === 100 ? LXc + 560 : i < nf ? LXc + 130 + (nf - 1 - i) * 48 : LXc - 125 - j * 66,
              qy = n === 100 ? 1010 : i < nf ? 975 : 1000;
            const k = pr(t, eight - 0.1 + i * 0.04, eight + 0.6 + i * 0.04, eo);
            const tap = n !== 100 && i === nf && t > e2 - 0.4;
            const her = n === 100 ? pr(t, ninth - 0.2, ninth + 0.3) : 0;
            return (
              <g key={n}>
                {her > 0 && <Glow x={qx} y={qy - 80} r={150} c="#ff9ccc" o={her} />}
                <Stu t={t} n={n} x={mix(ox, qx, k)} y={mix(oy, qy, k)} r={n === 100 ? 40 * (1 + her * 0.25) : i < nf ? 26 : 32} o={1} c={n === 100 ? (her > 0.5 ? MAG : '#9aa3ad') : undefined} feel={n === 100 ? (her > 0.5 ? 'proud' : 'calm') : nf > i ? 'happy' : 'calm'} arms={tap ? 'tap' : n === 100 && her > 0.5 ? 'up' : 'down'} seed={n} flip={n === 100} />
              </g>
            );
          })}
      </Place>
      <Gear x={150} y={1060} r={210} a={-t * 18} teeth={16} />
      <Motes t={t} n={34} c="#fff1c0" o={0.6} r={3.5} />
      <Pop t={t} a={idea} b={lk - 0.1} x={560} y={180} s={90} c="#ffd04a" edge={NAVY}>
        IDEA!
      </Pop>
      <Plaque t={t} a={nine} b={bef} x={1250} y={160} s={58} c="#fffaf0" fg={NAVY}>
        100 HAS 9 FACTORS
      </Plaque>
      {t > e2 - 0.2 && t < ninth && (
        <g transform={`translate(560 180) scale(${popIn(t, e2 - 0.2)})`}>
          <rect x={-200} y={-62} width={400} height={124} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <text y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill={t > shut ? MAG : NAVY}>
            {t > shut ? '8 = SHUT' : nf + ' flips'}
          </text>
        </g>
      )}
      <Pop t={t} a={hers} x={1300} y={170} s={84} c="#ff9ccc" edge={MAG}>
        HERS ALONE
      </Pop>
    </g>
  );
};

/* 12  So the cake moves ... With great dignity. */
const S12: React.FC<T> = ({t}) => {
  const a = L(12) - 0.32,
    ev = wd(12, 'Everyone'),
    dev = wd(12, 'Dev'),
    joy = wd(12, 'joy'),
    aft = wd(12, 'After'),
    sec = wd(12, 'second'),
    flip = wd(12, 'flip'),
    great = wd(12, 'great');
  if (t < ev - 0.2) {
    // Tara runs the cake from thirty-six to one hundred
    const p = pr(t, a, ev - 0.3, (x) => x * x * (3 - 2 * x)),
      tx = mix(LX(36) + 80, LX(100) - 120, p);
    const v = fly(t, [[a, 0, 760, 1.05], [ev, 0, 760, 1.0]]);
    const vv = {...v, cx: tx + 200};
    const [fx, fy] = handAt('tara_run', tx, FLOOR + 70, TH * 1.05, 1030, 340);
    return (
      <g>
        <Paint />
        <Hall t={t} v={vv} open={(n) => (n === 36 && p < 0.05 ? 1 - pr(t, a, a + 0.3) : n === 100 && p > 0.9 ? 1 : 0)} ribbon={0}>
          {[...Array(8)].map((_, i) => (
            <rect key={i} x={tx - 520 - i * 50} y={FLOOR - 280 + i * 32} width={340} height={8} rx={4} fill="#fff" opacity={0.5 * (1 - p)} />
          ))}
          <Who t={t} id="tara_run" x={tx} y={FLOOR + 70 - Math.abs(sn(t, 0.32)) * 22} h={TH * 1.05} mood="worry" seed={0.3} />
          <g transform={`translate(${fx} ${fy})`}>
            <CakeBox t={t} s={0.85} swing={sn(t, 0.32) * 10} />
          </g>
        </Hall>
        <g transform={`translate(1640 140) scale(${popIn(t, a + 0.1)})`}>
          <rect x={-150} y={-60} width={300} height={120} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <text y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={58} fill={MAG}>
            {'36 to 100'}
          </text>
        </g>
      </g>
    );
  }
  if (t < dev - 0.15) {
    // everyone is in on it: a wink down the line
    const v = fly(t, [[ev - 0.2, LX(90), 760, 1.25], [dev, LX(96), 760, 1.3]]);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} open={() => 0} ribbon={100}>
          {[...Array(12)].map((_, i) => {
            const n = [7, 23, 41, 58, 64, 72, 80, 85, 88, 91, 95, 99][i],
              x = LX(86) + i * 112,
              w = t > ev + i * 0.1;
            return <Stu key={i} t={t} n={n} x={x} y={FLOOR + 50 + (i % 2) * 24} r={38} feel={w ? 'wink' : 'calm'} arms={w ? 'up' : 'down'} seed={n} />;
          })}
        </Hall>
        <Pop t={t} a={wd(12, 'but')} x={960} y={170} s={84} c="#fff" edge={MAG}>
          SHH!
        </Pop>
      </g>
    );
  }
  if (t < aft - 0.15) {
    // Dev, joyful: a wave of doors from far away
    const k = pr(t, dev, joy + 0.2, lin),
      dx = mix(LX(1) - 200, LX(100) + 200, k);
    const f = fly(t, [[dev - 0.15, 0, 700, 0.8], [aft, 0, 700, 0.78]]);
    const v = {...f, cx: cl(dx + 150, LX(8), LX(93))};
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} open={(n) => (dx > LX(n) + 40 ? pr(t, dev + ((LX(n) + 240) / (LX(100) + 400)) * (joy + 0.2 - dev), dev + ((LX(n) + 240) / (LX(100) + 400)) * (joy + 0.2 - dev) + 0.25, back) : 0)} ribbon={100}>
          <Who t={t} id="dev_bang" x={dx} y={FLOOR + 50} h={TH * 1.06} mood="laugh" seed={0.8} badge="1" a={5} />
          {[...Array(6)].map((_, i) => (
            <rect key={i} x={dx - 600 - i * 70} y={FLOOR - 280 + i * 40} width={460} height={10} rx={5} fill="#fff" opacity={0.55} />
          ))}
        </Hall>
        <Pop t={t} a={wd(12, 'opens')} b={aft - 0.2} x={960} y={160} s={90} c="#ffd04a" edge={NAVY}>
          BANG BANG BANG!
        </Pop>
      </g>
    );
  }
  // student fifty-one walks the whole way, for one door
  const wx = kf(t, [[aft - 0.15, LX(42)], [flip - 0.2, LX(51) + 86]], lin),
    bow = pr(t, great - 0.2, great + 0.4, eo) * (1 - pr(t, LE(12) + 0.2, LE(12) + 0.6));
  const v = fly(t, [[aft - 0.15, 0, 820, 1.55], [LE(12) + 0.5, 0, 820, 1.6]]);
  const vv = {...v, cx: Math.min(wx, LX(51) + 86) - 60};
  const k = (q: number) => Math.min(50, q);
  return (
    <g>
      <Paint />
      <Hall t={t} v={vv} open={(n) => (n === 51 ? doorAt(51, t < flip ? 50 : 51 + cl((t - flip) / 0.35) * 0.35) : isOpen(n, k(50)) ? 1 : 0)} ribbon={100}>
        <g transform={`translate(${wx} ${FLOOR + 46}) rotate(${-bow * 18}) translate(${-wx} ${-FLOOR - 46})`}>
          <Stu t={t} n={51} x={wx} y={FLOOR + 46} r={44} go={t < flip - 0.2 ? 0.35 : 0} pace={0.9} feel="proud" arms={t > flip - 0.25 && t < flip + 0.4 ? 'tap' : bow > 0.2 ? 'bow' : 'down'} flip seed={51} />
          {/* a small top hat */}
          <g transform={`translate(${wx} ${FLOOR + 46 - 118 * 1.1 + 6 - (t < flip - 0.2 ? Math.abs(Math.sin((t * 0.9 + rnd(51 * 3.3 + 1)) * Math.PI * 2)) * 5 * 0.35 * 1.1 : 0) - Math.abs(sn(t, 1.9, rnd(51))) * 1.5 * 1.1})`}>
            <rect x={-30} y={-58} width={60} height={56} rx={6} fill="#1b2240" stroke={INK} strokeWidth={4} />
            <rect x={-30} y={-22} width={60} height={10} fill={MAG} />
            <rect x={-46} y={-6} width={92} height={12} rx={6} fill="#1b2240" stroke={INK} strokeWidth={4} />
          </g>
        </g>
      </Hall>
      <Motes t={t} n={22} c="#fff1c0" o={0.5} r={3} />
      <Plaque t={t} a={sec - 0.2} b={flip - 0.3} x={1300} y={180} s={58} c="#fffaf0" fg={NAVY}>
        51 × 2 = 102: NO SUCH DOOR
      </Plaque>
      <Pop t={t} a={great} x={960} y={170} s={80} c="#fff" edge={NAVY}>
        DIGNITY.
      </Pop>
    </g>
  );
};

/* a cobweb that grows in a corner */
const Web: React.FC<{x: number; y: number; p: number; s?: number}> = ({x, y, p, s = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * p})`} stroke="#ffffff" strokeWidth={2} fill="none" opacity={0.9}>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M0 0L${Math.cos((i / 4) * Math.PI * 0.5) * 90} ${Math.sin((i / 4) * Math.PI * 0.5) * 90}`} />
      ))}
      {[30, 55, 80].map((r) => (
        <path key={r} d={[0, 1, 2, 3, 4].map((i, k) => `${k ? 'L' : 'M'}${Math.cos((i / 4) * Math.PI * 0.5) * r} ${Math.sin((i / 4) * Math.PI * 0.5) * r}`).join('')} />
      ))}
    </g>
  );

/* 13  Locker ninety-seven gets two visitors ... But locker one hundred is shut. */
const S13: React.FC<T> = ({t}) => {
  const a = L(13) - 0.32,
    s1 = wd(13, 'one'),
    s97 = wd(13, 'ninety-seven', 2),
    prime = wd(13, 'prime'),
    quiet = wd(13, 'quiet'),
    by = wd(13, 'By'),
    nn = wd(13, 'nine'),
    but = wd(13, 'But'),
    shut = wd(13, 'shut');
  if (t < by - 0.15) {
    const X = LX(97);
    const v = fly(t, [[a, X + 120, 760, 1.5], [s1, X + 60, 770, 1.6], [s97 - 0.4, X + 40, 780, 1.75], [quiet, X + 20, 790, 1.95], [by, X + 20, 790, 2.0]]);
    const o = t < s1 ? 0 : t < s97 ? pr(t, s1, s1 + 0.35, back) : 1 - pr(t, s97, s97 + 0.35, back);
    const lapse = pr(t, s1 + 0.3, s97 - 0.5, lin); // the morning goes by
    const k = Math.floor(mix(2, 96, lapse));
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} open={(n) => (n === 97 ? o : isOpen(n, t < s1 ? 0 : t < s97 ? k : 97) ? 1 : 0)} face={(n) => (n === 97 ? (t > quiet ? 'calm' : t > s97 ? 'sly' : t > s1 ? 'shock' : 'calm') : null)} ribbon={100}>
          <Web x={X - 52} y={FLOOR - 296} p={pr(t, s1 + 0.5, quiet, lin)} s={0.9} />
          {/* a spider comes down for a look */}
          {t > quiet - 0.6 && (
            <g transform={`translate(${X - 6} ${FLOOR - 296})`}>
              <path d={`M0 0V${60 + pr(t, quiet - 0.6, quiet + 0.6) * 70}`} stroke="#fff" strokeWidth={2} />
              <g transform={`translate(0 ${66 + pr(t, quiet - 0.6, quiet + 0.6) * 70})`}>
                {[-1, 1].map((d) => [0, 1, 2].map((j) => <path key={d + '' + j} d={`M0 0q${d * 12} ${-6 + j * 6} ${d * 16} ${4 + j * 6}`} stroke={INK} strokeWidth={2.5} fill="none" />))}
                <circle r={8} fill="#2a2030" />
                <circle cx={-3} cy={-2} r={2} fill="#fff" />
                <circle cx={3} cy={-2} r={2} fill="#fff" />
              </g>
            </g>
          )}
          {/* Dev: student one */}
          {t > s1 - 0.8 && t < s1 + 0.6 && <Who t={t} id="dev_bang" x={mix(X - 340, X + 360, pr(t, s1 - 0.8, s1 + 0.6, lin))} y={FLOOR + 50} h={TH * 1.06} mood="grin" seed={0.8} badge="1" />}
          {t > s97 - 0.8 && <Stu t={t} n={97} x={mix(X + 400, X + 92, pr(t, s97 - 0.8, s97 - 0.1, eo))} y={FLOOR + 44} r={40} flip arms={t > s97 - 0.15 && t < s97 + 0.5 ? 'tap' : 'down'} feel="happy" go={t < s97 - 0.1 ? 1 : 0} seed={97} />}
        </Hall>
        <Beam t={t} x={mix(300, 1500, lapse)} y={-60} w={200} l={1200} a={mix(30, -30, lapse)} o={0.35} />
        <Plaque t={t} a={prime} b={by - 0.2} x={1340} y={170} s={60} c="#fffaf0" fg={MAG}>
          PRIME: 1 × 97
        </Plaque>
        <Motes t={t} n={40} c="#fff1c0" o={0.7} r={3.5} vy={-6} />
      </g>
    );
  }
  // after student ninety-nine: a long pan down the corridor, counting the open doors
  const p = pr(t, by - 0.15, but, (x) => x),
    cx = mix(LX(1) + 600, LX(100) - 400, p);
  const v0 = fly(t, [[by - 0.15, 0, 700, 0.78], [but, 0, 720, 0.85], [LE(13) + 0.5, 0, 760, 1.25]]);
  const v = {...v0, cx: t < but ? cx : mix(LX(100) - 400, LX(100) + 60, pr(t, but, shut, eo))};
  const passed = SQ.filter((n) => n < 100 && LX(n) < v.cx + 300).length;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} open={(n) => (isOpen(n, 99) ? 1 : 0)} glow={(n) => (isOpen(n, 99) ? 0.5 : 0)} ribbon={100}>
        <Who t={t} id="tara_watch" x={LX(100) + 210} y={FLOOR + 56} h={TH} mood="hold" lx={-1} seed={0.2} />
      </Hall>
      <g transform={`translate(1650 140) scale(${popIn(t, by)})`}>
        <rect x={-170} y={-60} width={340} height={120} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
        <text y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill={MAG}>
          {passed + ' open'}
        </text>
      </g>
      <Pop t={t} a={shut} x={760} y={200} s={92} c="#ff8a8a" edge={NAVY}>
        SHUT
      </Pop>
      <Motes t={t} n={24} c="#fff1c0" o={0.5} r={3} />
    </g>
  );
};

/* 14  Mrs Rao walks the whole corridor ... to work it out. */
const S14: React.FC<T> = ({t}) => {
  const a = L(14) - 0.32,
    past = wd(14, 'past'),
    touch = wd(14, 'touch'),
    c36 = wd(14, 'Thirty-six'),
    six = wd(14, 'Six'),
    you = wd(14, 'You'),
    who = wd(14, 'Who'),
    inv = wd(14, 'invented'),
    For = wd(14, 'For'),
    I = wd(14, 'I'),
    out = wd(14, 'out');
  const X = LX(100);
  const open99 = (n: number) => (n === 100 ? 0 : isOpen(n, 99) ? 1 : 0);
  if (t < touch - 0.3) {
    // she walks, past nine open doors
    const rx = mix(LX(78), X - 150, pr(t, a, touch - 0.3, lin));
    const v = fly(t, [[a, 0, 780, 1.3], [touch, 0, 790, 1.4]]);
    return (
      <g>
        <Paint />
        <Hall t={t} v={{...v, cx: rx + 140}} open={open99} glow={(n) => (isOpen(n, 99) && n < 100 ? 0.4 : 0)} ribbon={100}>
          <Who t={t} id="rao_walk" x={rx} y={FLOOR + 60 - Math.abs(sn(t, 0.55)) * 5} h={TH * 1.08} mood="calm" seed={0.6} badge="100" />
        </Hall>
        {/* students watch from the front, close to the camera */}
        {[0, 1, 2].map((i) => (
          <Stu key={i} t={t} n={[12, 36, 81][i]} x={300 + i * 640 - ((rx * 1.9) % 640)} y={1150} r={88} feel="wink" seed={i} look={1} />
        ))}
        <Pop t={t} a={past} b={touch - 0.35} x={960} y={160} s={76} c="#fff" edge={NAVY}>
          9 OPEN DOORS
        </Pop>
      </g>
    );
  }
  if (t < who - 0.2) {
    // locker one hundred opens: thirty-six candles. Mrs Rao turns to us.
    const o = pr(t, touch, touch + 0.5, back);
    const v = fly(t, [[touch - 0.3, X + 40, 830, 2.3], [c36 + 0.6, X + 10, 815, 2.75], [six + 0.4, X + 30, 815, 2.75], [you - 0.1, X + 160, 780, 1.7], [you + 0.4, X + 220, 760, 1.5], [who, X + 230, 750, 1.55]]);
    const turned = t > six - 0.2;
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} open={(n) => (n === 100 ? o : open99(n))} inside={(n) => (n === 100 ? <CakeIn t={t} /> : null)} glow={(n) => (n === 100 ? 0.5 : 0)} ribbon={0}>
          {o > 0 && <Glow x={X - 4} y={FLOOR - 60} r={170} c="#fff2b0" o={0.6 * o} />}
          {!turned && <Who t={t} id="rao_walk" x={X - 180} y={FLOOR + 60} h={TH * 1.08} mood="happy" seed={0.6} badge="100" />}
          {turned && <Who t={t} id="rao_smile" x={X + 200} y={FLOOR + 60} h={TH * 1.08} mood={t > you ? 'sly' : 'happy'} lx={t > you ? 0.8 : 0} seed={0.6} badge="100" />}
          {t > you - 0.1 && <Who t={t} id="tara_panic" x={mix(X + 900, X + 470, pr(t, you - 0.1, you + 0.4, back))} y={FLOOR + 66} h={TH} mood="shock" seed={0.1} />}
          {/* six rows of six */}
          {t > six - 0.1 && (
            <g opacity={pr(t, six - 0.1, six + 0.3) * (1 - pr(t, you + 0.6, you + 1))}>
              <Plaque t={t} a={six - 0.1} b={you + 1} x={X - 4} y={FLOOR - 225} s={26} c="#fffaf0" fg={MAG}>
                6 × 6
              </Plaque>
            </g>
          )}
        </Hall>
        <Pop t={t} a={c36} b={six - 0.2} x={960} y={150} s={84} c="#ffd04a" edge={NAVY}>
          36 CANDLES
        </Pop>
      </g>
    );
  }
  if (t < For - 0.15) {
    // who invented Locker Day? The plaque from the morning tells the truth
    const v = fly(t, [[who - 0.2, LX(56), 360, 1.5], [For, LX(56), 360, 1.62]]);
    const flipP = pr(t, inv, inv + 0.5, eio);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} open={open99} ribbon={100}>
          <g transform={`translate(${LX(56)} 300)`}>
            <rect x={-190} y={-62} width={380} height={124} rx={14} fill="url(#oBrass)" stroke={INK} strokeWidth={4} />
            <rect x={-176} y={-50} width={352} height={100} rx={10} fill="#fff7e2" />
            <text y={-6} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={NAVY}>
              LOCKER DAY
            </text>
            <g transform={`translate(0 24) scale(1 ${Math.abs(Math.cos(flipP * Math.PI))})`}>
              <text y={12} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill={MAG}>
                {flipP < 0.5 ? 'SINCE ????' : 'BY MRS RAO'}
              </text>
            </g>
          </g>
          {flipP > 0.5 && <Sparks t={t} n={8} x={LX(56) - 200} y={220} w={400} h={160} seed={5} r={16} />}
        </Hall>
        <Motes t={t} n={30} c="#fff1c0" o={0.6} r={3} />
      </g>
    );
  }
  // thirty-six years: the candles light, one by one
  const lit = pr(t, I - 0.1, out + 0.2, lin) * 36;
  const v = fly(t, [[For - 0.15, X + 120, 800, 1.7], [I, X + 10, 870, 3.0], [out + 0.3, X + 10, 872, 3.15], [out + 1.6, X + 20, 790, 2.05], [LE(14) + 6.5, X + 20, 790, 2.0]]);
  const done = t > out + 0.3;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} open={(n) => (n === 100 ? 1 : open99(n))} inside={(n) => (n === 100 ? <CakeIn t={t} lit={lit} /> : null)} glow={(n) => (n === 100 ? 0.4 + lit / 50 : 0)} ribbon={0}>
        <Glow x={X - 4} y={FLOOR - 230} r={120 + lit * 3} c="#ffe9a0" o={0.15 + lit / 120} />
        <Who t={t} id="rao_smile" x={X - 250} y={FLOOR + 175} h={TH * 1.2} mood={done ? 'happy' : 'calm'} seed={0.6} badge="100" />
        <Who t={t} id="tara_watch" x={X + 220} y={FLOOR + 62} h={TH} mood={done ? 'happy' : 'hold'} lx={-1} seed={0.2} />
        {done && <Stu t={t} n={1} x={X + 390} y={FLOOR + 70} r={36} arms="up" feel="happy" seed={1} up={Math.abs(sn(t, 0.6)) * 18} />}
        {done && <Stu t={t} n={6} x={X - 400} y={FLOOR + 70} r={36} arms="up" feel="happy" seed={6} up={Math.abs(sn(t, 0.55, 0.3)) * 18} />}
      </Hall>
      {done && <Confetti t={t} a={out + 0.3} x={960} y={300} n={90} v={1500} life={4} />}
      {done && <Confetti t={t} a={out + 2.6} x={600} y={260} n={60} v={1200} life={4} seed={7} />}
      <Sparks t={t} n={10} x={760} y={200} w={420} h={300} seed={11} r={18} />
      <Motes t={t} n={40} c="#fff1c0" o={0.7} r={3.5} />
      {t > out + 1.6 && (
        <g transform={`translate(960 150) scale(${pr(t, out + 1.6, out + 2.1, eo)})`} opacity={pr(t, out + 1.6, out + 2.1)}>
          <rect x={-500} y={-112} width={1000} height={224} rx={28} fill="url(#oBrass)" stroke={INK} strokeWidth={5} />
          <rect x={-486} y={-98} width={972} height={196} rx={20} fill="#fffaf0" />
          {['Factors come in pairs.', 'A square root pairs with itself.', 'So only perfect squares stay open.'].map((r, i) => (
            <text key={i} x={0} y={-40 + i * 60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={i === 1 ? MAG : NAVY} opacity={pr(t, out + 2 + i * 0.45, out + 2.4 + i * 0.45)}>
              {r}
            </text>
          ))}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [{C: S0}, {C: S1, k: 'cut'}, {C: S2, from: ['#ffd04a', 960, 540]}, {C: S3, from: ['#ffb02e', 700, 600]}, {C: S4, from: ['#fff1c0', 600, 600]}, {C: S5, from: ['#ffd04a', 400, 500]}, {C: S6, k: 'zoom'}, {C: S7, from: ['#ffd04a', 960, 500]}, {C: S8, from: ['#ffd04a', 1360, 520]}, {C: S9, from: ['#fff1c0', 960, 540]}, {C: S10, k: 'zoom'}, {C: S11, from: ['#ffd04a', 500, 500]}, {C: S12, from: ['#ff9ccc', 1300, 900]}, {C: S13, from: ['#fff1c0', 960, 540]}, {C: S14, k: 'cut'}];
