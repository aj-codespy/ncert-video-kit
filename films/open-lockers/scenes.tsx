// "Which Lockers Stay Open?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Layer, Motes, Place, Pop, Rays, Sparks, Streaks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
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
    const v = fly(t, [[0, X + 60, 760, 2.15], [open + 0.4, X + 40, 800, 2.7], [c36 + 0.8, X + 20, 840, 3.6], [out, X + 40, 830, 3.3]]);
    const o = pr(t, open, open + 0.6, back) * (1 - pr(t, shut, shut + 0.5, eio)),
      lit = 0,
      n = Math.round(kf(t, [[c36 - 0.1, 0], [c36 + 1.2, 36]], lin));
    const lean = pr(t, open, open + 0.5) * (1 - pr(t, shut + 0.2, shut + 0.6));
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} open={(k) => (k === 36 ? o : 0)} inside={(k) => (k === 36 ? <CakeIn t={t} n={t < c36 - 0.1 ? 36 : n} lit={lit} /> : null)} glow={(k) => (k === 36 ? 0.3 + 0.2 * sn(t, 1.3) : 0)}>
          {o > 0.05 && <Glow x={X - 4} y={FLOOR - 60} r={150} c="#fff2b0" o={0.55 * o} />}
          <Who t={t} id="tara_watch" x={X + 170 - lean * 14} y={FLOOR + 52} h={TH} a={-lean * 3} mood={t > c36 ? 'happy' : 'calm'} lx={-1} ly={0.4} seed={0.2} />
          {t > c36 - 0.1 && t < shut + 0.3 && (
            <g transform={`translate(${X - 4} ${FLOOR - 190})`}>
              <Plaque t={t} a={c36 - 0.1} b={shut + 0.3} x={0} y={0} s={30} c="#fffaf0" fg={MAG}>
                {String(n)}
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
  const op = (n: number) => (t < passT(n) ? 0 : pr(t, passT(n), passT(n) + 0.35, back));
  // the count of open doors
  let cnt = 0;
  for (let n = 1; n <= 100; n++) if (t >= passT(n)) cnt++;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} open={op} ribbon={36}>
        {/* the plaque nobody can read */}
        <g transform={`translate(${LX(58)} 300)`}>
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
            <Pop t={t} a={b} b={b + 0.75} x={LX(i + 1) - 10} y={FLOOR - 380} s={92} c="#ffd04a" edge={NAVY} r={-8 + i * 8}>
              BANG!
            </Pop>
          </g>
        ))}
      </Hall>
      <Motes t={t} n={26} c="#fff1c0" o={0.5} r={3} />
      {t > b1 - 0.1 && (
        <g transform={`translate(1640 150) scale(${popIn(t, b1 - 0.1)})`}>
          <rect x={-150} y={-62} width={300} height={124} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={5} />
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
            let o = flipState(t, visits(n), 1);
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
                <Stu t={t} n={[17, 42, 8, 63, 29, 88, 51][i]} x={x} y={1010 - up * 92 + (sh ? -10 : 0)} r={34} arms={sh ? 'shrug' : 'down'} feel={sh ? 'bored' : 'calm'} seed={i * 3} />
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
      <Pop t={t} a={oA} b={sB - 0.05} x={1360} y={330} s={70} c="#7fe08a" edge={NAVY}>
        OPEN
      </Pop>
      <Pop t={t} a={sB} b={so} x={1360} y={330} s={70} c="#ff8a8a" edge={NAVY}>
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
    bang = wd(4, 'bang'),
    ta = wd(4, 'Tara'),
    fut = wd(4, 'future'),
    ten = wd(4, 'ten');
  if (t < ta - 0.1) {
    const v = knock(knock(fly(t, [[a, 700, 640, 1.2], [pr1, 640, 700, 1.32], [vg - 0.3, 560, 640, 1.2], [bang, 420, 560, 1.28], [ta, 430, 560, 1.3]]), t, pr1, 14), t, bang + 0.15, 22, 0.6);
    // the lower cupboard Dev bangs: its door is hinged on the left at x = 398
    const bangs = [pr1, pr1 + 0.55, cup + 0.2, vg - 0.2],
      sw = Math.max(...bangs.map((b) => (t < b ? 0 : Math.exp(-(t - b) * 3) * Math.abs(Math.cos((t - b) * 9))))),
      o1 = t < pr1 ? 0 : 0.25 + 0.75 * sw;
    // the tall cupboard falls open by itself
    const fall = pr(t, bang - 0.1, bang + 0.25, ei),
      lie = fall >= 1;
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
          {/* the tall door: shudders, then falls flat */}
          <g transform={`translate(60 ${lie ? 0 : 0})`}>
            <rect x={0} y={202} width={190} height={418} fill="#3a1d0a" opacity={fall} />
            <g transform={`rotate(${-fall * 0 + (t > vg && t < bang ? sn(t, 0.08) * 1.5 : 0)} 0 620)`}>
              <g transform={`translate(0 ${620 + fall * 300}) matrix(1 0 0 ${Math.cos(fall * 1.55)} 0 0) translate(0 -620)`}>
                {fall < 1 && (
                  <g>
                    <rect x={0} y={202} width={190} height={418} rx={4} fill="url(#oTeak)" stroke={INK} strokeWidth={4} opacity={fall > 0 ? 1 : 0} />
                  </g>
                )}
              </g>
            </g>
            {lie && <rect x={-30} y={905} width={250} height={34} rx={6} fill="url(#oTeak)" stroke={INK} strokeWidth={4} />}
          </g>
          {t > bang + 0.15 && t < bang + 1.2 && <Txt x={150} y={900 - (t - bang) * 80} s={40} c="#fff" o={1 - pr(t, bang + 0.6, bang + 1.2)}>{''}</Txt>}
          <Who t={t} id="dev_bang" x={devX} y={1060} h={420} mood={t > bang + 0.2 ? 'shock' : 'grin'} lx={t > bang ? -1 : 0.3} seed={0.8} badge="1" flip />
        </Place>
        {t > bang + 0.15 &&
          [...Array(10)].map((_, i) => {
            const d = t - bang - 0.15,
              q = d / 1.1;
            if (q > 1) return null;
            const [px, py] = proj(v, 60 + rnd(i) * 260, 930);
            return <circle key={i} cx={px + (rnd(i * 3) - 0.5) * 300 * q} cy={py - 120 * Math.sin(q * 2) * rnd(i * 5)} r={(30 + 30 * rnd(i * 7)) * (1 - q * 0.6)} fill="#f3e3c8" opacity={0.8 * (1 - q)} />;
          })}
        <Pop t={t} a={pr1 + 0.05} b={pr1 + 0.8} x={proj(v, 470, 600)[0]} y={proj(v, 470, 600)[1]} s={80} c="#ffd04a" edge={NAVY} r={-8}>
          BANG!
        </Pop>
        <Pop t={t} a={bang + 0.15} b={ta} x={proj(v, 250, 420)[0]} y={proj(v, 250, 420)[1]} s={88} c="#ff8a5a" edge={NAVY} r={6}>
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
  const v = fly(t, [[a, 640, 560, 1.32], [tw, 700, 540, 1.38], [who + 0.2, 930, 600, 1.18], [say[0] - 0.4, 900, 640, 1.22], [its, 920, 620, 1.2], [LE(5) + 0.5, 910, 610, 1.23]]);
  const sx = (n: number) => 560 + (n - 1) * 84;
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
              {lit > 0 && <Glow x={x} y={830 - lit * 34} r={110} c="#fff2a0" o={lit} />}
              <Stu t={t} n={n} x={x} y={872 - lit * 34 + out * 10} r={30} go={lineUp < 1 && t < who + 1 ? 1 : 0} feel={lit > 0 ? 'happy' : out > 0.5 ? 'sad' : 'calm'} arms={lit > 0 ? 'up' : out > 0.5 ? 'down' : 'down'} gray={out} up={test * 6} seed={n} />
            </g>
          );
        })}
        {t > its - 0.1 && (
          <g opacity={pr(t, its - 0.1, its + 0.3)}>
            <path d={`M${sx(1) - 40} 945V965H${sx(12) + 40}V945`} stroke={NAVY} strokeWidth={14} fill="none" strokeLinejoin="round" />
            <path d={`M${sx(1) - 40} 945V965H${sx(12) + 40}V945`} stroke="#ffd04a" strokeWidth={7} fill="none" strokeLinejoin="round" />
          </g>
        )}
        <Who t={t} id="tara_count" x={300 + sn(t, 3.3) * 4} y={1240} h={1000} flip mood={t < tw ? 'focus' : t > its ? 'happy' : 'calm'} lx={0.7} ly={-0.2} seed={0.15} />
      </Place>
      <Beam t={t} x={1720} y={-40} w={180} l={1100} a={26} o={0.28} />
      <Motes t={t} n={20} c="#fff3c8" o={0.5} r={3} />
      <Plaque t={t} a={its} x={960} y={150} s={64} c="#fffaf0" fg={NAVY}>
        FACTORS OF 12
      </Plaque>
      <Pop t={t} a={only} b={say[0] - 0.1} x={960} y={160} s={72} c="#fff" edge={NAVY}>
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
              x = now ? LX(12) + 92 : done ? LX(12) - 260 - (cur - i) * 70 : LX(12) + 200 + (i - cur - 1) * 88,
              walk = now ? pr(t, hits[i] - 0.45, hits[i] - 0.15) : 1;
            return (
              <Stu key={n} t={t} n={n} x={now ? mix(LX(12) + 200, x, walk) : x} y={FLOOR + 40} r={34} flip arms={now && t > hits[i] - 0.15 ? 'tap' : 'down'} feel={done ? 'happy' : 'calm'} o={done ? 1 - pr(t, hits[i] + 0.4, hits[i] + 0.8) : 1} seed={n} go={now && walk < 1 ? 1 : 0} />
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
        <Pop key={i} t={t} a={h} b={h + 0.42} x={1460} y={260 + (i % 2) * 40} s={84} c={i % 2 ? '#ff8a8a' : '#7fe08a'} edge={NAVY} r={i % 2 ? 6 : -6}>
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
const Couple: React.FC<{t: number; a: number; b: number; x: number; y: number; r?: number; from: number; seed?: number; spin?: number}> = ({t, a, b, x, y, r = 46, from, seed = 0, spin = 1}) => {
  const k = r / 40,
    join = pr(t, from, from + 0.5, eo),
    ph = t > from + 0.5 ? (t - from - 0.5) * 1.6 * spin : 0,
    c = Math.cos(ph),
    sp = mix(170, 150, join) * k,
    dy = Math.sin(ph) * 16 * k,
    lift = Math.abs(Math.sin(ph * 2)) * 8 * join;
  const L1 = {n: a, x: x - (sp / 2) * c * mix(1.6, 1, join), y: y - dy},
    L2 = {n: b, x: x + (sp / 2) * c * mix(1.6, 1, join), y: y + dy};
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
    : fly(t, [[a, 960, 700, 1.0], [pairs, 940, 720, 1.12], [p1 - 0.2, 620, 760, 1.4], [p2 - 0.2, 900, 760, 1.4], [p3 - 0.2, 1200, 760, 1.4], [ev, 960, 720, 1.08], [ev2, 980, 700, 1.04], [ta - 0.3, 1000, 690, 1.1]]);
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
              <Couple t={t} a={m} b={n} x={x + (t > ev ? sn(t, 4, i * 0.3) * 40 : 0)} y={900} from={at} seed={i} spin={i % 2 ? -1 : 1} />
              <Plaque t={t} a={at + 0.1} b={ta - 0.4} x={x} y={600} s={46} c="#fffaf0" fg={MAG}>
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
              <Couple t={t} a={m} b={n} x={300 + i * 260 + (t > six ? sn(t, 4.5, i * 0.25) * 30 : 0)} y={930 - (i % 2) * 40} r={44} from={q[i]} seed={i + 4} spin={i % 2 ? 1 : -1} />
              <Plaque t={t} a={q[i] + 0.1} b={wide} x={300 + i * 260} y={680 - (i % 2) * 40} s={38} c="#fffaf0" fg={MAG}>
                {`${m} × ${n}`}
              </Plaque>
            </g>
          ))}
          {/* six, alone: it holds out a hand to itself */}
          {lone > 0 && (
            <g>
              <ellipse cx={sx} cy={905} rx={110} ry={24} fill="#fff6c8" opacity={0.5} />
              <g transform={`translate(${sx} 900) scale(${Math.cos(turn) >= 0 ? 1 : -1} 1) translate(${-sx} -900)`}>
                <Stu t={t} n={6} x={sx} y={900 - Math.abs(Math.sin(turn)) * 12} r={52} arms={t > with6 ? 'hold' : 'down'} feel={t > own ? 'happy' : 'calm'} seed={6} />
              </g>
            </g>
          )}
          <Plaque t={t} a={with6 + 0.2} b={wide} x={sx - 230} y={720} s={46} c="#fffaf0" fg={MAG}>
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
            <text x={-120} y={24} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={NAVY}>
              {String(tally)}
            </text>
            <text x={110} y={24} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={t > odd ? MAG : NAVY}>
              {t > odd ? '= ODD' : 'factors'}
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

/* placeholders, replaced scene by scene */
const Hold = (i: number): React.FC<T> => ({t}) => {
  const v = fly(t, [[L(i) - 0.3, LX(30 + i), 700, 1], [LE(i), LX(34 + i), 700, 1.05]]);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} open={() => 0} />
      <Txt x={960} y={200} s={60} c={NAVY}>
        {'scene ' + i}
      </Txt>
    </g>
  );
};

export const SCENES: Scene[] = [{C: S0}, {C: S1, k: 'cut'}, {C: S2, from: ['#ffd04a', 960, 540]}, {C: S3, from: ['#ffb02e', 700, 600]}, {C: S4, from: ['#fff1c0', 600, 600]}, {C: S5, from: ['#ffd04a', 400, 500]}, {C: S6, k: 'zoom'}, {C: S7, from: ['#ffd04a', 960, 500]}, {C: S8, k: 'dis'}, ...[9, 10, 11, 12, 13, 14].map((i) => ({C: Hold(i), k: 'dis' as const}))];
