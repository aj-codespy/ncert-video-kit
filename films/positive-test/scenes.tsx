// "Is Great-Grandfather a Fake?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Glow, L, LE, Motes, Pic, Poof, Pop, Rays, Recap, Streaks, Txt, back, cl, ei, eio, eo, fly, knock, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {DUKE, FAKEBLOCK, HERO, M, MUSEUM, S as ST, STALL, mixed, stallBlock, type Painting} from './paintings';
import {
  ADMIRAL, B_, BEEP, BEEPD, Bubble, Bulb, CREAM, Card, Clock, DUKELOOK, DUKES, Eq, FAKE, F_, Frac, GG, Heart, KING, Key, Kid, LINE, Machine, Minis, NAVY, Paint, Portrait, REAL, Rope, Scroll, Sitter, Stamp, Stare, Van, WatchBig, World, at, lin, lookOf, pB, pBF, pBR, pF, pFB, pR, popIn, type Face,
} from './cast';
import {BLOCK, Carpet, GAP, inBlock, inMix, inSquare, onWall, others, road, shuffled} from './sets';

type T = {t: number};
const between = (t: number, a: number, b: number) => t >= a && t < b;

/* 0  The machine looks at Great-Grandfather, and says one word. Fake. */
const Easel: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LINE} strokeLinecap="round" strokeLinejoin="round">
    <ellipse cy={4} rx={190} ry={18} fill="#6b4a3a" opacity=".28" stroke="none" />
    <path d="M0 -20L40 -640" strokeWidth={26} />
    <path d="M0 -20L40 -640" strokeWidth={17} stroke="#a9693f" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 150} 0L${d * 24} -700`} strokeWidth={30} />
        <path d={`M${d * 150} 0L${d * 24} -700`} strokeWidth={20} stroke="#c98a55" />
      </g>
    ))}
    <rect x={-190} y={-214} width={380} height={30} rx={8} fill="url(#gRose)" strokeWidth={6} />
  </g>
);
const S0: React.FC<T> = ({t}) => {
  const fake = wd(0, 'Fake'),
    nine = wd(0, 'nine'),
    and = wd(0, 'And', 2) - 0.1,
    wrong = wd(0, 'wrong'),
    how = wd(0, 'How');
  const near = pr(t, 0.2, 2.2, eio),
    mx = mix(1640, 1310, near) - pr(t, fake - 0.25, fake) * 26,
    second = between(t, fake + 1.0, and),
    third = t >= and;
  const v = knock(
    second
      ? fly(t, [[fake + 1, 1310, 620, 1.36], [and, 1310, 640, 1.52]])
      : third
        ? fly(t, [[and, 640, 470, 1.5], [how - 0.1, 660, 480, 1.36], [LE(0) + 0.6, 1160, 470, 1.6]])
        : fly(t, [[0, 700, 450, 1.55], [1.6, 780, 480, 1.36], [wd(0, 'says'), 960, 540, 1.08], [fake + 1, 960, 530, 1.14]]),
    t, fake, 22);
  const hit = cl((t - fake) / 0.12) * (1 - pr(t, fake + 0.9, fake + 1.1) * 0.7),
    lamp = t < fake ? 0 : third ? 0.55 : Math.max(0.55, 1 - (t - fake) * 0.35),
    lit = [...Array(9)].filter((_, i) => t > nine - 0.4 + i * 0.1).length;
  const f: Face =
    t < fake
      ? {look: [cl((t - 0.8) * 1.4), 0.05], brow: near > 0.6 ? 0.6 : 0.1, stache: 0.35}
      : t < fake + 1
        ? {look: [0.9, 0], brow: 1, stache: 1.35, wide: 1.32, mouth: 'o'}
        : t < wrong
          ? {look: [mix(0.9, -0.1, pr(t, and, and + 0.5)), 0], brow: -1, stache: mix(-0.9, -1.15, sn(t, 1.4)), mouth: 'grim'}
          : {look: [0.7, 0], brow: 1, stache: 0.9};
  return (
    <g>
      <Paint />
      <World id="hall" v={v}>
        <Rays x={960} y={-80} n={9} c="#fff6d8" o={0.24} a={t * 2} r={1300} />
        <Easel x={640} y={1010} />
        <g transform={`rotate(${hit * -3 + sn(t, 3) * 0.4} 640 800)`}>
          <GG t={t} x={640} y={800} h={600} f={f} lamp={t > fake ? popIn(t, fake + 0.1) : 0} />
        </g>
        {/* the machine measures him up */}
        {t < fake && t > 1.5 && (
          <g opacity={0.5 * pr(t, 1.5, 1.8) * (1 - pr(t, fake - 0.3, fake))} style={{mixBlendMode: 'screen'}}>
            <path d={`M${mx - 40} 606L470 ${mix(300, 760, 0.5 + 0.5 * sn(t, 2.2)) - 34}V${mix(300, 760, 0.5 + 0.5 * sn(t, 2.2)) + 34}Z`} fill="#9fe3ff" />
          </g>
        )}
        <Machine t={t} x={mx} y={1010} s={0.92} flip lx={0.9} ly={t < fake ? sn(t, 2.2) * 0.5 : 0} roll={near * 330} lean={mix(0, 7, near) - hit * 4} lamp={lamp * (t > fake ? 1 : 0)} needle={t > fake ? 1.05 - Math.exp(-(t - fake) * 5) * Math.cos((t - fake) * 24) * 0.8 : sn(t, 0.9) * 0.4 * near} mood={t < fake ? 'squint' : 'proud'} arms={['hips', second ? 'up' : t > fake ? 'point' : 'hips']} lit={t > fake ? lit : 0} beam={t < fake ? 0.6 : 0} />
      </World>
      <Motes t={t} n={24} c="#fff3c8" o={0.6} r={3.4} />
      <Pop t={t} a={fake} b={fake + 1} x={1310} y={150} s={210} c={FAKE} edge="#fff" r={-5}>
        FAKE!
      </Pop>
      <Pop t={t} a={nine} b={and} x={1500} y={420} s={122} c={BEEP} edge={NAVY}>
        9 out of 10
      </Pop>
      <Pop t={t} a={wd(0, 'right') - 0.05} b={and} x={1500} y={280} s={96} c="#ffffff" edge={NAVY}>
        right
      </Pop>
      <Pop t={t} a={wd(0, 'probably')} b={how} x={1540} y={150} s={92} c="#ffffff" edge={NAVY}>
        probably
      </Pop>
      <Pop t={t} a={wrong - 0.05} x={1560} y={290} s={150} c={FAKE} edge="#fff" r={-4} b={LE(0) + 0.35}>
        wrong?
      </Pop>
    </g>
  );
};

/* 1  Go back ten minutes ... a thousand family portraits. Tara has brought Great-Grandfather. */
const Hung: React.FC<{t: number; from?: number; o?: (p: Painting) => number; mk?: (p: Painting) => number; lamp?: (p: Painting) => number; hop?: number; list?: Painting[]}> = ({t, from = -1e9, o, mk, lamp, hop = 0, list = others}) => (
  <Minis
    list={list}
    at={(p) => {
      const [x, y] = onWall(p),
        d = from + (x / 1900) * 1.5 + rnd(p.i) * 0.35;
      if (t < d) return null;
      const q = pr(t, d, d + 0.45, back);
      return {x, y: y + (1 - q) * 260 + Math.sin(t * 9 + p.i) * hop, s: 0.99 * Math.min(1, q), r: (1 - q) * 50 * (rnd(p.i * 3) - 0.5), o: o ? o(p) : 1, mk: mk?.(p), lamp: lamp?.(p)};
    }}
  />
);
const S1: React.FC<T> = ({t}) => {
  const mus = wd(1, 'The') - 0.1,
    tara = wd(1, 'Tara') - 0.15,
    gm = wd(1, 'Grandmother') - 0.15,
    see = wd(1, 'see');
  if (t < mus) {
    const q = pr(t, wd(1, 'back') - 0.1, mus, lin),
      w = q * 5;
    const v = fly(t, [[L(1) - 0.4, 1160, 470, 1.6], [wd(1, 'back'), 960, 540, 1.06], [mus, 960, 540, 1.02]]);
    return (
      <g>
        <Paint />
        <World id="hall" v={v}>
          <Easel x={640} y={1010} />
          <GG t={-t} x={640 - q * q * 900} y={800} h={600} a={-q * 14} f={{look: [0.6, 0], brow: 0.7, stache: mix(1.2, 0.35, q)}} />
          <Machine t={-t * 2} x={1310 + q * q * 900} y={1010} s={0.92} flip lx={0.9} roll={-w * 180} lean={-9 * q} mood="shock" arms={['up', 'up']} />
        </World>
        <Streaks t={-t * 1.4} n={22} c="#fff" o={0.6} v={2600} h={9} />
        <Clock x={960} y={420} r={250} m={1020 - 10 * pr(t, wd(1, 'back'), wd(1, 'minutes') + 0.4)} p={popIn(t, L(1) - 0.1)} />
        <Pop t={t} a={wd(1, 'ten')} b={mus} x={960} y={850} s={130} c="#ffffff" edge={NAVY}>
          10 minutes back
        </Pop>
      </g>
    );
  }
  if (t < tara) {
    const v = fly(t, [[mus, 420, 420, 1.55], [wd(1, 'thousand'), 700, 470, 1.4], [wd(1, 'portraits'), 960, 540, 1.04], [tara, 960, 530, 1.06]]);
    return (
      <g>
        <Paint />
        <World id="gallery" v={v}>
          <Hung t={t} from={mus - 0.75} />
          <rect x={GAP.x - 102} y={GAP.y - GAP.h - 4} width={204} height={GAP.h + 8} rx={10} fill="#fff" opacity={0.25 + 0.15 * sn(t, 1)} stroke="#fff" strokeWidth={5} strokeDasharray="16 12" strokeDashoffset={-t * 30} />
        </World>
        <Pop t={t} a={wd(1, 'thousand')} b={tara} x={960} y={945} s={120} c="#ffffff" edge={NAVY}>
          1,000 portraits
        </Pop>
      </g>
    );
  }
  if (t < gm) {
    const q = pr(t, tara - 0.3, tara + 1.3, eo),
      x = mix(-160, 560, q),
      gh = 830;
    const v = fly(t, [[tara, 760, 560, 1.12], [gm, 900, 540, 1.22]]);
    const [hx, hy] = at('tarahold', x, 1052, gh, 640, 470);
    return (
      <g>
        <Paint />
        <World id="gallery" v={v}>
          <Hung t={t} />
          <rect x={GAP.x - 102} y={GAP.y - GAP.h - 4} width={204} height={GAP.h + 8} rx={10} fill="#fff" opacity={0.55} stroke={BEEP} strokeWidth={7} strokeDasharray="16 12" strokeDashoffset={-t * 30} />
          <Kid t={t} id="directorproud" x={1400} y={1056} gh={gh} mood="happy2" lx={-0.8} a={sn(t, 1.8) * 1} />
          <ellipse cx={x} cy={1052} rx={150} ry={14} fill="#6b4a3a" opacity={0.25} />
          <Kid t={t} id="tarahold" x={x} y={1052 - Math.abs(Math.sin(t * 9)) * 12 * (1 - q)} gh={gh} mood="happy2" lx={0.7} ly={0.2} />
          <GG t={t} x={hx + 20} y={hy + 70} h={360} a={sn(t, 1.3) * 1.5} f={{look: [0.8, -0.3], brow: 0.6, stache: 0.55, mouth: 'smile'}} />
        </World>
        <Motes t={t} n={20} c="#fff" o={0.5} r={3} />
      </g>
    );
  }
  const v = fly(t, [[gm, 960, 520, 1.3], [see, 930, 500, 1.36], [LE(1) + 0.6, 960, 470, 1.6]]),
    hang = pr(t, see - 0.1, wd(1, 'wall'), eio);
  return (
    <g>
      <Paint />
      <World id="gallery" v={v}>
        <Hung t={t} />
        <rect x={GAP.x - 102} y={GAP.y - GAP.h - 4} width={204} height={GAP.h + 8} rx={10} fill="#fff" opacity={0.6} stroke={BEEP} strokeWidth={7} strokeDasharray="16 12" strokeDashoffset={-t * 30} />
        <GG t={t} x={GAP.x} y={GAP.y - (1 - hang) * 40} h={GAP.h} o={hang * 0.75} f={{look: [-0.9, 0.7], brow: 0.8, stache: 0.8 + 0.2 * sn(t, 0.6), mouth: 'smile'}} />
        <Clock x={1330} y={440} r={128} m={1140} p={popIn(t, wd(1, 'arrives'))} />
        <Kid t={t} id="grandmother" x={mix(240, 560, pr(t, gm - 0.2, gm + 0.8, eo))} y={1100} gh={800} mood={t > see ? 'happy2' : 'calm'} lx={0.9} ly={-0.5} />
      </World>
      <Pop t={t} a={wd(1, 'seven')} b={LE(1) + 0.4} x={1520} y={790} s={120} c="#ffffff" edge={NAVY}>
        7 o'clock
      </Pop>
    </g>
  );
};

/* 2  Every painting must pass the detector: nine beeps in ten fakes, nine quiet in ten real ones. */
const TEN = (fake: boolean) => (fake ? [...M.caught.slice(0, 6), M.missed[0], ...M.caught.slice(6)] : [...M.quiet.slice(40, 43), M.alarms[7], ...M.quiet.slice(43, 49)]);
const S2: React.FC<T> = ({t}) => {
  const f0 = wd(2, 'Show') - 0.15,
    r0 = wd(2, 'Show', 2) - 0.15,
    med = wd(2, 'It', 5) - 0.2;
  if (t < f0) {
    const q = pr(t, L(2) - 0.3, f0, lin),
      v = fly(t, [[L(2) - 0.4, 960, 500, 1.4], [f0, 960, 600, 1.08]]);
    return (
      <g>
        <Paint />
        <World id="machine" v={v}>
          <Glow x={962} y={320} r={420} c="#fff6c8" o={0.5 + 0.2 * sn(t, 1.2)} />
          <g transform={`rotate(${t * 60} 1405 545)`}>
            <Gear x={1405} y={545} r={92} />
          </g>
          <g transform={`rotate(${-t * 74} 1466 720)`}>
            <Gear x={1466} y={720} r={80} />
          </g>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = mix(-300, 2000, q * 0.9 + 0.32 - i * 0.2);
            return <Portrait key={i} t={t} x={x} y={990} h={290} look={lookOf(i * 13 + 5)} legs go={1} pace={1.6} seed={i + 3} mood={Math.abs(x - 960) < 170 ? 'shock' : 'calm'} lx={0.6} ly={-0.4} />;
          })}
          <path d="M880 330L760 1010H1160L1040 330Z" fill="#fff8cf" opacity={0.35 + 0.15 * sn(t, 0.5)} />
        </World>
        <Pop t={t} a={wd(2, 'pass')} b={f0} x={960} y={150} s={100} c="#ffffff" edge={NAVY}>
          the detector
        </Pop>
      </g>
    );
  }
  if (t < med) {
    const fake = t < r0,
      a = fake ? f0 : r0,
      list = TEN(fake),
      p = t - a,
      first = (fake ? wd(2, 'beeps') : wd(2, 'stays')) - 1.0,
      step = fake ? 0.18 : 0.27,
      v = fly(t, fake ? [[f0, 900, 560, 1.06], [r0, 960, 580, 1.13]] : [[r0, 980, 580, 1.13], [med, 940, 560, 1.05]]);
    let n = 0;
    const done = list.map((_, i) => t > first + i * step);
    list.forEach((q, i) => {
      if (done[i] && q.beep === fake) n++;
    });
    const last = list.reduce((m, q, i) => (done[i] && q.beep ? first + i * step : m), -9);
    return (
      <g>
        <Paint />
        <World id="hall" v={v}>
          <path d="M-60 1000H1980" stroke={fake ? FAKE : REAL} strokeWidth={96} opacity={0.85} />
          <path d="M-60 1000H1980" stroke="#fff" strokeWidth={6} strokeDasharray="30 34" strokeDashoffset={-t * 60} />
          <Machine t={t} x={1640} y={985} s={1.08} flip lx={0.8} ly={0.4} lamp={t - last < 0.22 && last > 0 ? 1 : 0} needle={done.some(Boolean) ? (t - last < 0.3 ? 1 : fake && done[9] ? 1 : -0.8) : 0} mood={done[9] ? 'joy' : 'squint'} lit={n} arms={['hips', done[9] ? 'up' : 'hips']} lean={4} />
          {list.map((q, i) => {
            const x = mix(-1500, 0, pr(p, 0, 1.0, eo)) + 120 + (9 - i) * 134,
              hop = done[i] && q.beep ? Math.sin(cl((t - first - i * step) / 0.4) * Math.PI) * 40 : 0;
            return (
              <Portrait
                key={q.i}
                t={t}
                x={x}
                y={1030}
                h={q.i === DUKE ? 206 : 198}
                look={q.i === DUKE ? DUKELOOK : lookOf(q.i)}
                legs
                go={p < 1 ? 1 : 0}
                seed={i + (fake ? 0 : 20)}
                mk={fake ? 'fake' : 'real'}
                lamp={done[i] && q.beep ? popIn(t, first + i * step, 0.25) : 0}
                mood={done[i] ? (q.beep ? 'shock' : q.fake ? 'sly' : 'joy') : 'calm'}
                lx={0.7}
                hop={hop}
              />
            );
          })}
        </World>
        <Pop t={t} a={a + 0.35} b={fake ? r0 : med} x={560} y={170} s={120} c={fake ? FAKE : REAL} edge="#fff">
          {fake ? '10 fakes' : '10 real'}
        </Pop>
        <Pop t={t} a={(fake ? wd(2, 'nine') : wd(2, 'nine', 2)) - 0.05} b={fake ? r0 : med} x={560} y={330} s={120} c={fake ? BEEP : '#ffffff'} edge={NAVY}>
          {fake ? '9 beep' : '9 stay quiet'}
        </Pop>
      </g>
    );
  }
  const v = fly(t, [[med, 960, 520, 1.25], [LE(2) + 0.6, 960, 500, 1.42]]),
    md = wd(2, 'medal') - 0.1;
  return (
    <g>
      <Paint />
      <World id="hall" v={v}>
        <Rays x={960} y={520} n={16} c="#ffe28a" o={0.4 * pr(t, md, md + 0.3)} a={t * 14} r={900} />
        <Machine t={t} x={960} y={1010} s={1.18} lx={sn(t, 2) * 0.4} mood={t > md ? 'joy' : 'proud'} arms={t > md ? ['up', 'up'] : ['hips', 'salute']} medal={popIn(t, md)} lit={10} needle={0} lamp={0} />
      </World>
      <Confetti t={t} a={md} x={960} y={400} n={70} v={1100} />
    </g>
  );
};
const Gear: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y})`} stroke="#6b4a1c" strokeWidth={4} strokeLinejoin="round">
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-r * 0.12} y={-r * 1.12} width={r * 0.24} height={r * 0.3} fill="#d9a441" transform={`rotate(${i * 30})`} />
    ))}
    <circle r={r * 0.92} fill="url(#gGold)" />
    <circle r={r * 0.66} fill="#e8f0ee" />
    {[0, 60, 120].map((q) => (
      <rect key={q} x={-r * 0.8} y={-r * 0.09} width={r * 1.6} height={r * 0.18} fill="url(#gGold)" transform={`rotate(${q})`} />
    ))}
    <circle r={r * 0.24} fill="url(#gGold)" />
  </g>
);

/* 3  Beep. Never a fake. Mr Sen is ninety per cent sure. Reject room. */
const S3: React.FC<T> = ({t}) => {
  const beep = wd(3, 'Beep'),
    many = wd(3, 'Great-Grandfather') - 0.1,
    fk = wd(3, 'fake'),
    sen = wd(3, 'Mr') - 0.15,
    rej = wd(3, 'Reject') - 0.15,
    six = wd(3, 'At') - 0.1;
  if (t < sen) {
    const v = knock(knock(fly(t, [[L(3) - 0.4, 960, 520, 1.3], [many + 0.3, 900, 500, 1.4], [sen, 890, 500, 1.48]]), t, beep, 26), t, fk, 20);
    const names: [string, string, number, number][] = [
      ['SIR', 'been', 1100, 250],
      ['UNCLE', 'called', 1330, 420],
      ['HANDSOME', 'many', 1120, 590],
      ['THE BOSS', 'things', 1360, 760],
    ];
    return (
      <g>
        <Paint />
        <World id="hall" v={v}>
          <Easel x={640} y={1010} />
          <GG t={t} x={640} y={800} h={600} a={t < many ? -4 : sn(t, 3)} lamp={popIn(t, beep, 0.2)} f={t < many ? {look: [0.9, 0], brow: 1, stache: 1.35, wide: 1.3, mouth: 'o'} : t < fk ? {look: [0.7, 0], brow: 0.2, stache: 0.75, mouth: 'calm'} : {look: [0, 0.1], brow: -1, stache: -0.8, mouth: 'grim'}} />
          {t < many + 0.2 && <Machine t={t} x={1280} y={1010} s={0.92} flip lx={0.9} lamp={1} needle={1} mood="proud" arms={['hips', 'point']} lean={6} lit={9} />}
        </World>
        <Pop t={t} a={beep} b={many} x={1150} y={170} s={200} c={BEEP} edge={NAVY} r={-5}>
          BEEP!
        </Pop>
        {names.map(([n, w, x, y], i) => (
          <Card key={n} t={t} a={wd(3, w)} b={fk + 0.05 * i} x={x} y={y} w={n.length * 50 + 90} h={120} c={REAL} r={i % 2 ? 3 : -3}>
            <Txt x={0} y={22} s={64} c={NAVY}>
              {n}
            </Txt>
          </Card>
        ))}
        <Stamp t={t} a={fk} x={1230} y={500} s={190}>
          FAKE
        </Stamp>
      </g>
    );
  }
  if (t < rej) {
    const v = knock(fly(t, [[sen, 1000, 500, 1.16], [rej, 1040, 480, 1.3]]), t, wd(3, 'ninety') + 0.1, 14);
    return (
      <g>
        <Paint />
        <World id="hall" v={v}>
          <Machine t={t} x={430} y={1010} s={0.95} lx={0.9} mood="proud" arms={['hips', 'point']} lit={9} needle={1} lamp={0.4} lean={3} />
          <Kid t={t} id="directorproud" x={1330} y={1030} gh={800} mood={t > wd(3, 'sure') ? 'happy' : 'calm'} lx={-0.8} />
          <Kid t={t} id="tarathink" x={1700} y={1040} gh={800} mood="shock" lx={-0.9} />
        </World>
        <Card t={t} a={wd(3, 'ninety')} x={850} y={400} w={560} h={300} c={FAKE} r={-3}>
          <Txt x={0} y={42} s={190} c={FAKE}>
            90%
          </Txt>
          <Txt x={0} y={116} s={62} c={NAVY}>
            sure it is fake
          </Txt>
        </Card>
      </g>
    );
  }
  const slide = pr(t, rej, rej + 0.8, ei),
    land = rej + 0.85,
    v = knock(fly(t, [[rej, 700, 500, 1.3], [land, 900, 600, 1.14], [six, 1060, 600, 1.1], [LE(3) + 0.6, 1100, 600, 1.13]]), t, land, 26),
    vx = mix(2500, 1640, pr(t, wd(3, 'van') - 0.3, wd(3, 'rejects'), eo));
  return (
    <g>
      <Paint />
      <World id="rejectroom" v={v}>
        <g stroke={LINE} strokeLinejoin="round">
          <path d="M-120 210L560 960L640 960L-120 120Z" fill="#c98a55" strokeWidth={8} />
          <path d="M-120 190L590 962M-20 270L20 230M110 414L152 372M240 558L284 514M370 700L416 656M500 844L546 800" fill="none" strokeWidth={5} />
        </g>
        <GG t={t} x={mix(-60, 760, slide)} y={mix(330, 1010, slide)} h={480} a={t < land ? mix(-26, -12, slide) : Math.exp(-(t - land) * 5) * -12 * Math.cos((t - land) * 20)} lamp={1} f={{look: [t > six ? 0.9 : 0.1, 0], brow: t > six ? 2 : 1, stache: t < land ? 1.2 : -0.7, mouth: t > six ? 'grim' : 'o', shut: between(t, land, land + 0.25) ? 1 : 0}} />
        <Poof t={t} a={land} x={760} y={1000} r={330} n={16} c="#fff3e2" />
        {t > six && <Van t={t} x={vx} y={1022} s={1.05} flip go={vx > 1642 ? 1 : 0} beepy={0.6} />}
        <Clock x={1240} y={420} r={150} m={t < six + 0.6 ? 1020 : mix(1020, 1080, pr(t, wd(3, 'six') - 0.3, wd(3, 'six') + 0.5))} p={popIn(t, six)} />
      </World>
      <Pop t={t} a={rej + 0.2} b={six} x={1180} y={260} s={120} c={FAKE} edge="#fff" r={-3}>
        reject room
      </Pop>
      <Pop t={t} a={wd(3, 'six')} x={480} y={240} s={130} c="#ffffff" edge={NAVY}>
        van at 6
      </Pop>
    </g>
  );
};

/* 4  Two questions. If it is fake, will it beep? If it beeped, is it fake? */
const S4: React.FC<T> = ({t}) => {
  const two = wd(4, 'But') - 0.1,
    q1 = wd(4, 'If') - 0.15,
    q2 = wd(4, 'If', 2) - 0.15,
    nob = wd(4, 'Nobody') - 0.1;
  if (t < two) {
    const v = fly(t, [[L(4) - 0.4, 1000, 460, 1.5], [two, 1020, 450, 1.6]]);
    return (
      <g>
        <Paint />
        <World id="hall" v={v}>
          <Kid t={t} id="directorproud" x={1060} y={1230} gh={1000} mood="happy2" lx={-0.2} a={sn(t, 0.8) * 2} />
        </World>
        <Card t={t} a={L(4) - 0.5} x={420} y={430} w={480} h={260} c={FAKE} r={-4}>
          <Txt x={0} y={62} s={180} c={FAKE}>
            90%
          </Txt>
        </Card>
        <Bubble t={t} a={wd(4, 'agree') - 0.1} x={1530} y={330} w={420} h={170} dir={-1}>
          <Txt x={0} y={26} s={78} c={NAVY}>
            agreed?
          </Txt>
        </Bubble>
      </g>
    );
  }
  const v = fly(t, [[two, 960, 540, 1.06], [q1, 960, 540, 1.03], [LE(4) + 0.6, 960, 545, 1.07]]);
  const row = (y: number, a: number, first: boolean) => {
    const p = popIn(t, a, 0.45),
      n = first ? Math.floor(cl((t - wd(4, 'Nine') + 0.1) / 0.5) * 9) : 0;
    return (
      <g opacity={first && t > nob ? 1 : 1} transform={`translate(960 ${y}) scale(${p})`}>
        <rect x={-640} y={-140} width={1280} height={290} rx={40} fill="#5a4030" opacity=".2" transform="translate(8 14)" />
        <rect x={-640} y={-140} width={1280} height={290} rx={40} fill={CREAM} stroke={first ? FAKE : BEEPD} strokeWidth={9} />
        {first ? <Portrait t={t} x={-520} y={96} h={190} look={lookOf(M.caught[2].i)} mk="fake" seed={2} mood={t > a + 1 ? 'shock' : 'sly'} lx={0.8} /> : <Bulb x={-520} y={40} r={64} on />}
        <path d={`M-400 0H${mix(-400, -250, pr(t, a + 0.3, a + 0.8))}`} stroke={NAVY} strokeWidth={22} strokeLinecap="round" />
        <path d="M-262 -36L-206 0L-262 36Z" fill={NAVY} stroke={NAVY} strokeWidth={10} strokeLinejoin="round" opacity={pr(t, a + 0.7, a + 0.8)} />
        {first ? (
          <Bulb x={-110} y={40} r={64} on={t > wd(4, 'beep') - 0.1} />
        ) : (
          <g>
            <Portrait t={t} x={-110} y={96} h={190} look={lookOf(HERO + 3)} seed={5} mood="cross" lx={-0.6} lamp={0} />
          </g>
        )}
        <Eq x={210} y={first ? -52 : 0} s={96} p={first ? pBF : pFB} />
        {first ? (
          <g>
            {[...Array(10)].map((_, i) => (
              <g key={i} transform={`translate(${36 + i * 40} 68)`}>
                <circle r={16} fill={i < n ? 'url(#gBulb)' : '#e6dccb'} stroke={LINE} strokeWidth={3} />
              </g>
            ))}
            <g opacity={pr(t, wd(4, 'ten'), wd(4, 'ten') + 0.2)}>
              <Frac x={530} y={6} s={96} w={120} top={['9']} bot={['10']} />
            </g>
          </g>
        ) : (
          <g transform={`translate(530 0) rotate(${sn(t, 1.2) * 8}) scale(${1 + (t > nob ? 0.18 * Math.abs(sn(t, 1.1)) : 0)})`}>
            <Txt x={0} y={74} s={210} c={FAKE}>
              ?
            </Txt>
          </g>
        )}
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <World id="machine" v={v}>
        <Gears t={t} />
        {row(318, q1, true)}
        {row(660, q2, false)}
        <Kid t={t} id="tarathink" x={1740} y={1120} gh={760} mood={t > nob ? 'worry' : 'calm'} lx={-0.9} ly={-0.2} />
        <Machine t={t} x={185} y={1050} s={0.68} lx={0.8} ly={-0.4} mood={t > nob ? 'shock' : 'proud'} arms={t > nob ? ['shrug', 'shrug'] : ['hips', t > q1 ? 'point' : 'hips']} lit={9} />
      </World>
      <Pop t={t} a={two + 0.4} b={q1 + 0.1} x={960} y={500} s={170} c="#ffffff" edge={NAVY}>
        two questions
      </Pop>
      <g opacity={pr(t, q1 + 0.4, q1 + 0.8)}>
        <Eq x={960} y={992} s={52} p={[F_, ' = it is fake      ', B_, ' = it beeps']} edge={14} />
      </g>
    </g>
  );
};
const Gears: React.FC<{t: number}> = ({t}) => (
  <g>
    <g transform={`rotate(${t * 40} 1405 545)`}>
      <Gear x={1405} y={545} r={92} />
    </g>
    <g transform={`rotate(${-t * 46} 1466 720)`}>
      <Gear x={1466} y={720} r={80} />
    </g>
  </g>
);
/* 5  Turn a question around ... every duke has a moustache; not every moustache is a duke. */
const S5: React.FC<T> = ({t}) => {
  const ev = wd(5, 'Every') - 0.15,
    that = wd(5, 'That') - 0.1,
    cat = wd(5, 'This', 2) - 0.05,
    turn = wd(5, 'around') - 0.35;
  if (t < ev) {
    const v = fly(t, [[L(5) - 0.4, 960, 540, 1.04], [ev, 960, 540, 1.14]]),
      q = pr(t, turn, turn + 0.7, eio),
      w = Math.cos(q * Math.PI),
      after = w < 0,
      ch = wd(5, 'change');
    return (
      <g>
        <Paint />
        <World id="gallery" v={v}>
          <Kid t={t} id="tarapoint" x={420} y={1050} gh={840} mood="happy2" lx={0.7} a={-3 * Math.sin(q * Math.PI)} />
          <g transform={`translate(1210 440) scale(${popIn(t, L(5) - 0.1, 0.5)}) rotate(${sn(t, 3) * 1.2})`}>
            <g transform={`scale(${Math.max(0.03, Math.abs(w))} 1)`}>
              <rect x={-520} y={-210} width={1040} height={420} rx={50} fill="#5a4030" opacity=".22" transform="translate(12 18)" />
              <rect x={-520} y={-210} width={1040} height={420} rx={50} fill={CREAM} stroke={after ? BEEPD : FAKE} strokeWidth={12} />
              <Eq x={-150} y={0} s={150} p={after ? pFB : pBF} />
              {after ? (
                <g transform={`translate(350 0) scale(${1 + 0.35 * Math.sin(cl((t - ch) / 0.5) * Math.PI)}) rotate(${sn(t, 0.9) * 7})`}>
                  <Txt x={0} y={100} s={290} c={FAKE}>
                    ?
                  </Txt>
                </g>
              ) : (
                <Frac x={350} y={0} s={140} w={170} top={['9']} bot={['10']} />
              )}
            </g>
            <path d={`M-330 -270A430 200 0 0 1 330 -270`} fill="none" stroke={NAVY} strokeWidth={20} strokeLinecap="round" strokeDasharray={`${900 * pr(t, turn - 0.2, turn + 0.6)} 2000`} />
            <path d="M300 -330L350 -258L262 -256Z" fill={NAVY} stroke={NAVY} strokeWidth={8} strokeLinejoin="round" opacity={pr(t, turn + 0.4, turn + 0.6)} />
          </g>
        </World>
      </g>
    );
  }
  if (t < that) {
    const v = fly(t, [[ev, 420, 480, 1.5], [wd(5, 'has'), 1400, 480, 1.5], [wd(5, 'moustache') + 0.3, 960, 540, 1.04], [that, 960, 540, 1.06]]);
    return (
      <g>
        <Paint />
        <World id="gallery" v={v}>
          {DUKES.map((l, i) => {
            const x = 330 + i * 420,
              g = ev + 0.35 + i * 0.42;
            return (
              <g key={i}>
                <path d={`M${x} 168L${x - 120} 250M${x} 168L${x + 120} 250`} stroke="#8a5a1a" strokeWidth={5} />
                <Portrait t={t} x={x} y={730 + 4 * sn(t, 2, i * 0.2)} h={490} look={l} seed={i * 3 + 1} mood={t > g + 0.5 ? 'sly' : 'calm'} lx={i < 2 ? 0.6 : -0.6} sw={0.1 + 0.98 * popIn(t, g, 0.5)} up={mix(-1, 0.9, popIn(t, g + 0.1, 0.6))} a={sn(t, 3.1, i * 0.3) * 0.7} />
                <rect x={x - 92} y={742} width={184} height={56} rx={10} fill="url(#gGold)" stroke={LINE} strokeWidth={5} />
                <Txt x={x} y={784} s={42} c={NAVY}>
                  DUKE
                </Txt>
              </g>
            );
          })}
        </World>
      </g>
    );
  }
  const fall = pr(t, cat + 0.25, cat + 0.95, ei),
    v = fly(t, [[that, 960, 560, 1.5], [cat, 960, 540, 1.58], [cat + 0.6, 960, 500, 1.08], [LE(5) + 0.6, 960, 490, 1.2]]);
  return (
    <g>
      <Paint />
      <World id="gallery" v={v}>
        <Rays x={960} y={450} n={14} c="#fff" o={0.5 * pr(t, cat + 0.5, cat + 0.9)} a={t * 9} r={800} />
        <path d="M960 168L820 200M960 168L1100 200" stroke="#8a5a1a" strokeWidth={6} />
        <Portrait t={t} x={960} y={860} h={680} look={{bg: '#cfe3f4', skin: '#fff', coat: '#2f5a86', hair: '#6a3414', hat: 0, st: 3, neck: 1, frame: 'gGold'}} cat seed={4} mood={t > wd(5, 'cat') + 0.3 ? 'joy' : 'calm'} lx={sn(t, 1.9) * 0.8} up={t > cat ? 0.9 : 0.3 + sn(t, 0.7) * 0.5} />
        {/* a cloth over everything but the moustache */}
        <g transform={`translate(${fall * 260} ${fall * 1100}) rotate(${fall * 24} 960 400)`} stroke={LINE} strokeLinejoin="round">
          <path d={`M660 150Q960 110 1260 150L1282 540Q1200 ${574 + sn(t, 1.2) * 8} 1120 536Q1040 ${572 - sn(t, 1.4) * 8} 960 538Q880 ${574 + sn(t, 1.1) * 8} 800 536Q720 ${572 - sn(t, 1.3) * 8} 638 540Z`} fill="url(#gCoral)" strokeWidth={8} />
          <path d="M760 160Q740 350 770 520M900 140Q890 340 910 520M1030 140Q1050 340 1020 520M1160 156Q1180 350 1150 520" fill="none" stroke="#b8412f" strokeWidth={9} strokeLinecap="round" opacity=".6" />
        </g>
      </World>
      <Pop t={t} a={wd(5, 'every', 2)} b={cat + 0.1} x={960} y={190} s={120} c="#ffffff" edge={NAVY}>
        a duke?
      </Pop>
      <Pop t={t} a={wd(5, 'cat') - 0.05} b={LE(5) + 0.35} x={1560} y={330} s={170} c={BEEP} edge={NAVY} r={-6}>
        a cat
      </Pop>
    </g>
  );
};

/* 6  Conditional probability: once you know the beep, only the beepers count. */
const S6: React.FC<T> = ({t}) => {
  const know = wd(6, 'know') - 0.1,
    hap = wd(6, 'happened') + 0.2,
    key = wd(6, 'conditional') - 0.08,
    who = wd(6, 'What') - 0.15,
    must = wd(6, 'So') - 0.1;
  const gone = pr(t, hap, hap + 0.8, eio);
  const crowd = (lead = 0) => (
    <Minis
      list={MUSEUM}
      at={(p, k) => {
        const s = inSquare(shuffled[k], 40, 25, t),
          on = p.beep ? pr(t, know + rnd(k) * 0.7, know + 0.25 + rnd(k) * 0.7, back) : 0;
        if (!p.beep) return {...s, y: s.y + gone * 60, o: 1 - gone * 0.94, s: s.s! * (1 - gone * 0.35)};
        return {...s, y: s.y - 16 * gone * Math.abs(sn(t, 0.9, rnd(k))) - lead, s: s.s! * (1 + gone * 0.18), lamp: on};
      }}
    />
  );
  if (t < who) {
    const v = fly(t, [[L(6) - 0.4, 960, 700, 1.5], [know, 960, 620, 1.12], [key, 960, 600, 1.05], [who, 960, 600, 1.1]]);
    return (
      <g>
        <Paint />
        <World id="yard" v={v}>
          <Glow x={960} y={940} r={900} c="#ffe08a" o={0.5 * gone} />
          {crowd()}
        </World>
        <Pop t={t} a={wd(6, 'chance')} b={know} x={960} y={170} s={120} c="#ffffff" edge={NAVY}>
          1,000 people
        </Pop>
        <Pop t={t} a={know + 0.1} b={key} x={960} y={170} s={120} c={BEEP} edge={NAVY}>
          who beeped?
        </Pop>
        <Key t={t} a={key} b={who + 0.1} x={960} y={180} s={100}>
          CONDITIONAL PROBABILITY
        </Key>
      </g>
    );
  }
  if (t < must) {
    const v = fly(t, [[who, 1240, 560, 1.4], [must, 1200, 540, 1.5]]);
    return (
      <g>
        <Paint />
        <World id="yard" v={v}>
          {crowd()}
          <Kid t={t} id="tarathink" x={1540} y={1260} gh={1000} mood="calm" lx={-0.9} ly={-0.4} />
        </World>
        <Card t={t} a={who - 0.2} x={600} y={330} w={860} h={330} c={BEEPD}>
          <Eq x={0} y={-30} s={150} p={pFB} />
          <g opacity={pr(t, wd(6, 'Only') - 0.1, wd(6, 'Only') + 0.2)}>
            <path d="M118 62V86H250V62" fill="none" stroke={BEEPD} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
            <Txt x={184} y={136} s={48} c={BEEPD}>
              what she knows
            </Txt>
          </g>
        </Card>
      </g>
    );
  }
  const run = pr(t, must, LE(6) + 0.5, lin),
    v = fly(t, [[must, 800, 600, 1.1], [LE(6) + 0.6, 1100, 600, 1.14]]);
  return (
    <g>
      <Paint />
      <World id="yard" v={v}>
        {crowd()}
        <Kid t={t} id="tararun" x={mix(60, 1560, run)} y={1066 - Math.abs(Math.sin(t * 9)) * 26} gh={760} mood="happy2" lx={0.8} a={Math.sin(t * 9) * 2} />
        {[0, 1, 2, 3].map((i) => (
          <Poof key={i} t={t} a={must + 0.3 + i * 0.5} x={mix(60, 1560, (i * 0.5 + 0.2) / (LE(6) + 0.5 - must)) - 160} y={1050} r={90} c="#fff3dc" seed={i} />
        ))}
      </World>
      <Pop t={t} a={wd(6, 'everybody')} b={LE(6) + 0.4} x={960} y={170} s={120} c={BEEP} edge={NAVY}>
        everybody who beeped
      </Pop>
    </g>
  );
};

/* 7  The reject room is packed. A hundred and eight portraits, all deeply offended. */
type Seat = {p: Painting; x: number; y: number; h: number};
const SEATS: Seat[] = (() => {
  const rest = mixed.filter((p) => p.i !== HERO),
    out: Seat[] = [];
  let k = 0;
  const row = (n: number, x0: number, x1: number, y: number, h: number) => {
    for (let i = 0; i < n; i++) out.push({p: rest[k++], x: mix(x0, x1, n > 1 ? i / (n - 1) : 0.5), y, h});
  };
  [490, 582, 691, 787].forEach((y) => {
    row(4, 580, 800, y, 82);
    row(4, 1120, 1320, y, 82);
  });
  row(22, 250, 1640, 830, 86);
  row(20, 190, 1700, 890, 104);
  row(18, 130, 1780, 962, 126);
  row(15, 90, 1830, 1052, 156);
  return out;
})();
const Rejects: React.FC<{t: number; turn: number; mood?: (k: number) => any; look?: (s: Seat, k: number) => number; o?: number; mk?: boolean; from?: number}> = ({t, turn, mood, look, mk, from = 0}) => (
  <g>
    {SEATS.map((s, k) => {
      const q = cl((t - turn - rnd(k) * 0.12) / 0.3);
      if (k < from || (mk && s.p.fake)) return null;
      return (
        <Portrait key={s.p.i} t={t} x={s.x} y={s.y} h={s.h} look={lookOf(s.p.i)} seed={k + 40} hop={0} a={Math.sin(q * Math.PI) * (k % 2 ? 7 : -7)} lx={look ? look(s, k) : q > 0.4 ? 0 : k % 2 ? 0.9 : -0.9} mood={mood ? mood(k) : t > turn ? 'cross' : 'calm'} lamp={0.8} mk={mk ? 'real' : undefined} />
      );
    })}
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const turn = wd(7, 'hundred') - 0.05,
    all = wd(7, 'all') - 0.15,
    but = wd(7, 'But') - 0.1,
    who = wd(7, 'Who') - 0.1;
  if (t < all) {
    const v = fly(t, [[L(7) - 0.4, 1500, 560, 1.5], [turn, 1040, 560, 1.12], [all, 960, 560, 1.03]]),
      q = pr(t, L(7) - 0.3, wd(7, 'packed'), eo);
    return (
      <g>
        <Paint />
        <World id="rejectroom" v={knock(v, t, turn, 10)}>
          <Rejects t={t} turn={turn} />
          <GG t={t} x={960} y={1070} h={330} lamp={1} f={{look: [t > turn ? 0.7 : 0, -0.2], brow: -1, stache: -0.5, mouth: 'grim'}} />
          <Kid t={t} id="tararun" x={mix(2050, 1610, q)} y={1120} gh={800} flip mood={t > turn ? 'shock' : 'happy2'} lx={0.8} a={t > turn ? 4 : 0} />
        </World>
        <Pop t={t} a={turn} b={all} x={960} y={190} s={210} c={BEEP} edge={NAVY}>
          108
        </Pop>
      </g>
    );
  }
  if (t < but) {
    const v = fly(t, [[all, 420, 900, 1.58], [but, 1500, 900, 1.58]]);
    return (
      <g>
        <Paint />
        <World id="rejectroom" v={v}>
          <Rejects t={t} turn={all - 1} from={32} />
          <GG t={t} x={960} y={1070} h={330} lamp={1} f={{look: [0, 0], brow: -1, stache: -1 + 0.2 * sn(t, 0.6), mouth: 'grim'}} />
        </World>
        <Pop t={t} a={wd(7, 'deeply')} b={but} x={960} y={170} s={130} c={FAKE} edge="#fff" r={-3}>
          deeply offended
        </Pop>
      </g>
    );
  }
  const v = t < who ? fly(t, [[but, 960, 560, 1.03], [who, 960, 560, 1.12]]) : fly(t, [[who, 500, 900, 1.58], [LE(7) + 0.6, 1000, 880, 1.46]]);
  return (
    <g>
      <Paint />
      <World id="rejectroom" v={v}>
        <Rejects t={t} turn={but - 3} look={t > who ? (_, k) => ((k + Math.floor((t - who) * 2.4)) % 2 ? 1 : -1) : undefined} mood={t > who ? (k) => (k % 4 ? 'calm' : 'shock') : undefined} />
        <GG t={t} x={960} y={1070} h={330} lamp={1} f={{look: [t > who ? Math.sign(sn(t, 1)) : 0, 0], brow: t > who ? 1 : -1, stache: 0.1}} />
        {t < who && <Kid t={t} id="tarathink" x={1590} y={1290} gh={880} mood="calm" lx={-0.9} />}
      </World>
      <Card t={t} a={but} b={who} x={860} y={250} w={1180} h={330}>
        <path d="M0 -130V130" stroke={NAVY} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" />
        <Txt x={-290} y={-70} s={58} c={NAVY}>
          fakes expected
        </Txt>
        <g transform={`translate(-290 50) scale(${popIn(t, wd(7, 'ten') - 0.05)})`}>
          <Txt x={0} y={66} s={190} c={FAKE}>
            10
          </Txt>
        </g>
        <Txt x={290} y={-70} s={58} c={NAVY}>
          beeps
        </Txt>
        <Txt x={290} y={116} s={190} c={BEEPD}>
          108
        </Txt>
      </Card>
      <Pop t={t} a={who} b={LE(7) + 0.5} x={960} y={170} s={150} c="#ffffff" edge={NAVY}>
        who are you all?
      </Pop>
    </g>
  );
};

/* 8  Follow the fakes: one in a hundred, nine in ten of those. The multiplication rule. */
const Mile: React.FC<{t: number; a: number; x: number; y: number; s?: number; top: string; bot: string; c: string; k?: number}> = ({t, a, x, y, s = 1, top, bot, c, k = 0}) => {
  const p = popIn(t, a, 0.45);
  return p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * p})`} stroke={LINE} strokeLinejoin="round">
      <ellipse cy={2} rx={90} ry={14} fill="#6b4a3a" opacity=".3" stroke="none" />
      <path d="M-86 0V-190Q-86 -276 0 -276Q86 -276 86 -190V0Z" fill="url(#gWhite)" strokeWidth={7} />
      <path d="M-86 -166V-190Q-86 -276 0 -276Q86 -276 86 -190V-166Z" fill={c} strokeWidth={7} opacity={1 - k * 0} />
      <Frac x={0} y={-84} s={64} w={110} top={[top]} bot={[bot]} />
    </g>
  );
};
const S8: React.FC<T> = ({t}) => {
  const one = wd(8, 'One') - 0.12,
    nine = wd(8, 'nine') - 0.1,
    mul = wd(8, 'Multiply') - 0.12,
    res = wd(8, 'nine', 2) - 0.1,
    key = wd(8, 'multiplication') - 0.1;
  if (t < one) {
    const v = fly(t, [[L(8) - 0.4, 960, 560, 1.03], [one, 800, 640, 1.16]]);
    return (
      <g>
        <Paint />
        <World id="yard" v={v}>
          <Carpet side={-1} p={pr(t, L(8), wd(8, 'first') + 0.3, eio)} t={t} />
          {M.fakes.map((p, i) => {
            const [x, y, s] = road(-0.06 + i * 0.05 + (t - L(8)) * 0.09, -1);
            return <Portrait key={p.i} t={t} x={x} y={y} h={210 * s} look={p.i === DUKE ? DUKELOOK : lookOf(p.i)} legs go={1} seed={i} mood="sly" lx={0.6} mk="fake" />;
          })}
          <Kid t={t} id="tarapoint" x={1380} y={1070} gh={740} flip mood="happy2" lx={0.7} />
        </World>
        <Pop t={t} a={wd(8, 'fakes')} b={one} x={960} y={170} s={130} c={FAKE} edge="#fff">
          the fakes
        </Pop>
      </g>
    );
  }
  if (t < mul) {
    const v = fly(t, [[one, 960, 540, 1.03], [mul, 960, 520, 1.07]]),
      big = (p: Painting) => (p.fake ? popIn(t, one + 0.35 + rnd(p.i) * 0.5, 0.4) : 0);
    return (
      <g>
        <Paint />
        <World id="gallery" v={v}>
          <Hung t={t} o={(p) => (p.fake ? 0 : mix(1, 0.3, pr(t, one + 0.2, one + 0.7)))} />
          <GG t={t} x={GAP.x} y={GAP.y} h={GAP.h} o={mix(1, 0.3, pr(t, one + 0.2, one + 0.7))} f={{stache: 0.2}} />
          {M.fakes.map((p, i) => {
            const [x, y] = onWall(p),
              q = big(p),
              on = p.beep ? popIn(t, nine + 0.1 + i * 0.09, 0.25) : 0,
              px = cl(x, 230, 1700);
            return <Portrait key={p.i} t={t} x={mix(x, px, q)} y={y + 14 + q * 60} h={29 + 125 * q} look={p.i === DUKE ? DUKELOOK : lookOf(p.i)} mk="fake" mko={cl(q)} seed={i} mood={on ? 'shock' : p.i === DUKE && t > nine + 1 ? 'joy' : 'calm'} lamp={on} />;
          })}
        </World>
        <Key t={t} a={one + 0.3} b={nine + 0.1} x={640} y={920} s={82}>
          PRIOR PROBABILITY
        </Key>
        <Card t={t} a={one + 0.5} b={mul} x={1480} y={920} w={520} h={200} c={FAKE}>
          <Eq x={-90} y={0} s={86} p={[...pF, ' =']} />
          <Frac x={160} y={0} s={74} w={150} top={['1']} bot={['100']} />
        </Card>
        <Card t={t} a={nine} b={mul} x={620} y={920} w={620} h={200} c={BEEPD}>
          <Eq x={-90} y={0} s={86} p={[...pBF, ' =']} />
          <Frac x={226} y={0} s={74} w={110} top={['9']} bot={['10']} />
        </Card>
      </g>
    );
  }
  const v = fly(t, [[mul, 560, 700, 1.3], [res, 800, 620, 1.12], [LE(8) + 0.6, 900, 580, 1.05]]);
  return (
    <g>
      <Paint />
      <World id="yard" v={v}>
        <Carpet side={-1} p={1} t={t} />
        {M.fakes.map((p, i) => {
          const q = (t - mul) * 0.2 + (9 - i) * 0.055 - 0.14,
            out = p.i === DUKE,
            [x, y, s] = road(Math.min(q, 0.985), -1);
          if (q < 0) return null;
          return <Portrait key={p.i} t={t} x={x} y={y + (out ? 40 * s : 0)} h={215 * s} look={out ? DUKELOOK : lookOf(p.i)} legs go={1} pace={1.7} seed={i} mood={out ? 'sly' : q > 0.5 ? 'shock' : 'calm'} lx={0.6} mk="fake" lamp={!out && q > 0.5 ? cl((q - 0.5) * 20) : 0} o={q > 0.97 ? 0 : 1} />;
        })}
        <Mile t={t} a={mul} x={250} y={1078} s={0.78} top="1" bot="100" c={FAKE} />
        <Mile t={t} a={mul + 0.25} x={700} y={1040} s={0.78} top="9" bot="10" c={BEEP} />
      </World>
      <Card t={t} a={wd(8, 'road') - 0.2} x={1400} y={775} w={940} h={230}>
        <Frac x={-335} y={0} s={90} w={190} top={['1']} bot={['100']} />
        <Txt x={-190} y={34} s={90} c={NAVY}>
          ×
        </Txt>
        <Frac x={-75} y={0} s={90} w={130} top={['9']} bot={['10']} />
        <Txt x={52} y={34} s={90} c={NAVY}>
          =
        </Txt>
        <g transform={`translate(270 0) scale(${popIn(t, res)})`}>
          <Frac x={0} y={0} s={96} w={270} top={['9']} bot={['1000']} c={FAKE} />
        </g>
      </Card>
      <Key t={t} a={key} b={LE(8) + 0.5} x={960} y={130} s={86}>
        MULTIPLICATION RULE
      </Key>
      <Card t={t} a={key + 0.35} x={1400} y={975} w={940} h={130} c={BEEPD}>
        <Eq x={-292} y={0} s={64} p={['P(', F_]} anchor="end" />
        <path d="M-275 21V2A18 18 0 0 1 -239 2V21" fill="none" stroke={NAVY} strokeWidth={10} strokeLinecap="round" />
        <Eq x={-222} y={0} s={64} p={[B_, ') = ', ...pF, ' × ', ...pBF]} anchor="start" />
      </Card>
    </g>
  );
};

/* 9  Nine are caught. The tenth strolls in, with a wristwatch. */
const S9: React.FC<T> = ({t}) => {
  const ten = wd(9, 'The') - 0.12,
    wat = wd(9, 'with') - 0.1,
    he = wd(9, 'He') - 0.08;
  if (t < ten) {
    const v = knock(fly(t, [[L(9) - 0.4, 800, 700, 1.3], [ten, 960, 640, 1.1]]), t, wd(9, 'caught'), 12);
    return (
      <g>
        <Paint />
        <World id="yard" v={v}>
          {M.caught.map((p, i) => (
            <Portrait key={p.i} t={t} x={270 + i * 136} y={980 - (i % 2) * 34} h={214} look={lookOf(p.i)} legs seed={i} mk="fake" mood={i % 3 ? 'cross' : 'sad'} lx={i < 4 ? 0.8 : -0.8} lamp={1} hop={Math.max(0, Math.sin((t - L(9)) * 7 - i * 0.6)) * 14 * (t < wd(9, 'caught') ? 1 : 0)} />
          ))}
          <g transform={`translate(0 ${(1 - pr(t, wd(9, 'nine'), wd(9, 'caught'), back)) * 340})`}>
            <Rope x0={170} x1={1450} y={1040} n={7} h={130} />
          </g>
          <Machine t={t} x={1600} y={1040} s={0.86} flip lx={0.9} mood="proud" medal={1} lit={9} needle={1} arms={['hips', 'point']} />
        </World>
        <Pop t={t} a={wd(9, 'nine')} b={ten} x={820} y={210} s={150} c={FAKE} edge="#fff">
          9 caught
        </Pop>
      </g>
    );
  }
  if (t < wat) {
    const q = pr(t, ten - 0.2, wat, lin),
      v = fly(t, [[ten, 700, 640, 1.22], [wat, 1040, 640, 1.25]]);
    return (
      <g>
        <Paint />
        <World id="hall" v={v}>
          <Machine t={t} x={900} y={960} s={0.98} lx={mix(-0.9, 0.9, q)} ly={0.3} mood={q > 0.45 ? 'joy' : 'calm'} medal={1} lit={9} needle={-0.9} arms={['hips', 'salute']} lean={5 * Math.sin(q * Math.PI)} />
          <Portrait t={t} x={mix(120, 1500, q)} y={1060} h={420} look={DUKELOOK} legs go={1} pace={1.1} seed={2} mood="sly" lx={0.7} hand="watch" up={0.8} />
        </World>
        <Pop t={t} a={wd(9, 'tenth')} b={wat} x={1330} y={180} s={130} c={FAKE} edge="#fff">
          no. 10
        </Pop>
      </g>
    );
  }
  if (t < he) {
    const p = pr(t, wat, wat + 0.4, eo);
    return (
      <g>
        <Paint />
        <World id="gallery_blur" v={fly(t, [[wat, 960, 540, 1.1], [he, 960, 540, 1.3]])} />
        <Rays x={960} y={540} n={16} c="#fff" o={0.5} a={t * 20} />
        <WatchBig t={t} x={mix(300, 960, p)} y={mix(760, 560, p)} s={mix(0.8, 1.24, p) + (t - wat) * 0.05} />
      </g>
    );
  }
  const v = fly(t, [[he, 960, 560, 1.24], [LE(9) + 0.6, 960, 550, 1.12]]),
    g = wd(9, 'getting');
  return (
    <g>
      <Paint />
      <World id="gallery" v={v}>
        {[0, 1, 3, 4].map((i) => (
          <Portrait key={i} t={t} x={190 + i * 385} y={540 + 5 * sn(t, 1.4, i * 0.2)} h={320} look={[DUKES[0], lookOf(4), lookOf(1), lookOf(7), lookOf(13)][i]} seed={i + 9} mood="joy" lx={i < 2 ? 0.9 : -0.9} />
        ))}
        <Portrait t={t} x={960} y={760} h={560} look={DUKELOOK} seed={2} mood="sly" lx={sn(t, 1.4)} up={0.9} hand="watch" a={sn(t, 2) * 1.2} />
        <Kid t={t} id="directorproud" x={1610} y={1080} gh={820} mood="laugh" lx={-0.8} />
        {[...Array(12)].map((_, i) => {
          const q = (t * 0.55 + i / 12) % 1;
          return <Heart key={i} x={960 + (rnd(i) - 0.5) * 900 + sn(t, 1.6, rnd(i)) * 20} y={760 - q * 560} s={20 + 16 * rnd(i * 3)} o={Math.sin(q * Math.PI) * pr(t, he, he + 0.3)} />;
        })}
      </World>
      <Bubble t={t} a={g - 0.1} x={1290} y={150} w={440} h={150} dir={1}>
        <Txt x={0} y={22} s={66} c={NAVY}>
          so real!
        </Txt>
      </Bubble>
    </g>
  );
};
/* 10  The real ones: 990 of them. One in ten is still a crowd: 99. */
type Spot3 = {p: Painting; x: number; y: number; h: number; d: number};
const CROWD: Spot3[] = (() => {
  const out: Spot3[] = [];
  let k = 0;
  [
    [24, 350, 1570, 806, 74],
    [22, 270, 1650, 862, 90],
    [20, 190, 1730, 924, 108],
    [18, 110, 1810, 996, 128],
    [15, 80, 1840, 1076, 152],
  ].forEach(([n, x0, x1, y, h]) => {
    for (let i = 0; i < n; i++) out.push({p: M.alarms[(k * 37) % 99], x: mix(x0, x1, i / (n - 1)), y, h, d: 0}), k++;
  });
  return out.map((s) => ({...s, d: Math.hypot(s.x - 960, (s.y - 940) * 3) / 1000}));
})();
const S10: React.FC<T> = ({t}) => {
  const slip = wd(10, 'and', 2) - 0.12,
    one = wd(10, 'one') - 0.08,
    small = wd(10, 'Sounds') - 0.1,
    but = wd(10, 'But') - 0.05,
    nn = wd(10, 'Ninety-nine') - 0.08;
  if (t < slip) {
    const v = fly(t, [[L(10) - 0.4, 1200, 700, 1.35], [slip, 960, 600, 1.05]]);
    return (
      <g>
        <Paint />
        <World id="yard" v={v}>
          <Minis
            list={M.reals}
            at={(_, k) => {
              const s = inSquare(shuffled[k], 40, 25, t),
                a = L(10) - 0.5 + (s.x / 1920) * 0.9 + rnd(k) * 0.5,
                q = pr(t, a, a + 1, eo);
              return {...s, x: s.x + (1 - q) * 2300, y: s.y - Math.abs(Math.sin((1 - q) * 22 + k)) * 26 * (q < 1 ? 1 : 0), mk: 0.85};
            }}
          />
        </World>
        <Pop t={t} a={wd(10, 'real') - 0.05} b={wd(10, 'Nine')} x={960} y={190} s={130} c="#ffffff" edge={REAL}>
          the real ones
        </Pop>
        <Pop t={t} a={wd(10, 'Nine')} b={slip + 0.1} x={960} y={200} s={210} c="#ffffff" edge={REAL}>
          990
        </Pop>
      </g>
    );
  }
  if (t < small) {
    const go = (t - slip) * 330,
      j = t > one ? Math.exp(-(t - one) * 4) * Math.sin((t - one) * 40) : 0,
      v = knock(fly(t, [[slip, 960, 620, 1.28], [small, 1010, 620, 1.18]]), t, one, 14);
    return (
      <g>
        <Paint />
        <World id="machine" v={v}>
          <g transform={`rotate(${j * 5} 1430 620)`}>
            <Gears t={t < one ? t * 2 : one * 2 + (t - one) * 1.2 + j * 0.3} />
          </g>
          <Poof t={t} a={one} x={1440} y={630} r={150} c="#fff6e2" seed={3} />
          <g stroke={LINE} strokeLinejoin="round">
            <rect x={-60} y={870} width={2040} height={56} rx={28} fill="#f3d9a8" strokeWidth={8} />
            <path d="M-60 898H1980" stroke="#c98a3a" strokeWidth={10} strokeDasharray="40 50" strokeDashoffset={-go} />
            {[...Array(9)].map((_, i) => (
              <g key={i} transform={`translate(${60 + i * 230} 950) rotate(${t * 200})`}>
                <circle r={34} fill="url(#gGold)" strokeWidth={7} />
                <path d="M-22 0H22M0 -22V22" strokeWidth={7} />
              </g>
            ))}
          </g>
          {[...Array(10)].map((_, i) => {
            const bad = i === 5,
              x = 1330 - i * 262 + go + (i > 7 ? 0 : 0),
              on = bad ? popIn(t, one, 0.2) : 0;
            return <Portrait key={i} t={t} x={x} y={872 - (bad && t > one ? 26 * Math.exp(-(t - one) * 3) * Math.abs(Math.sin((t - one) * 9)) : 0)} h={250} look={lookOf(bad ? M.alarms[7].i : M.quiet[40 + i].i)} mk="real" seed={i} mood={on ? 'shock' : 'calm'} lx={0.6} lamp={on} />;
          })}
        </World>
        <Card t={t} a={one + 0.15} x={1500} y={250} w={640} h={230} c={REAL}>
          <Eq x={-90} y={0} s={86} p={[...pBR, ' =']} />
          <Frac x={236} y={0} s={80} w={110} top={['1']} bot={['10']} />
        </Card>
      </g>
    );
  }
  const v = knock(fly(t, [[small, 960, 900, 1.55], [but, 960, 900, 1.5], [but + 0.7, 960, 620, 1.12], [LE(10) + 0.6, 960, 600, 1.04]]), t, nn, 10);
  return (
    <g>
      <Paint />
      <World id="yard" v={v}>
        {CROWD.map((s, k) => {
          const me = k === 74,
            a = but + s.d * 0.9 + rnd(k) * 0.25;
          return <Portrait key={k} t={t} x={s.x} y={s.y} h={s.h * (me ? 1 : popIn(t, a, 0.4))} look={lookOf(s.p.i)} mk="real" lamp={0.85} seed={k + 200} mood={me && t < but + 0.4 ? 'sad' : t > nn ? 'cross' : 'calm'} lx={me ? sn(t, 1.4) : (960 - s.x) / 900} hop={t > but && !me ? Math.abs(Math.sin(t * 5 + k)) * 6 : 0} />;
        })}
      </World>
      <Pop t={t} a={wd(10, 'small') - 0.05} b={but} x={960} y={260} s={76} c="#ffffff" edge={NAVY}>
        small
      </Pop>
      <Pop t={t} a={wd(10, 'crowd') - 0.05} b={nn} x={960} y={200} s={130} c="#ffffff" edge={NAVY}>
        a tenth of a crowd
      </Pop>
      <Pop t={t} a={nn} x={960} y={230} s={260} c={BEEP} edge={NAVY}>
        99
      </Pop>
    </g>
  );
};

/* 11  False positives. The complaint gets another page. */
const S11: React.FC<T> = ({t}) => {
  const bp = wd(11, 'beeped') - 0.1,
    adm = wd(11, 'An') - 0.12,
    ggf = wd(11, 'Great-Grandfather') - 0.12,
    add = wd(11, 'add');
  if (t < bp) {
    const v = fly(t, [[L(11) - 0.4, 960, 540, 1.04], [bp, 1080, 520, 1.16]]);
    return (
      <g>
        <Paint />
        <World id="oldstudio" v={v}>
          <g transform="translate(300 440) rotate(-3)" stroke={LINE} strokeLinejoin="round">
            <rect x={-190} y={-250} width={380} height={500} rx={8} fill="#fffaf0" strokeWidth={8} />
            <g transform="translate(0 20) scale(.5)" opacity={0.92}>
              <Pic id="greatgrand" x={-346} y={-372} w={698} />
              <path d="M-346 120L352 60V445H-346Z" fill="#fffaf0" stroke="none" />
              <path d="M-330 445Q-320 160 -200 130M335 445Q320 160 210 110M0 100V440" stroke="#9aa6b5" strokeWidth={9} fill="none" strokeDasharray="30 18" />
            </g>
          </g>
          <Sitter t={t} x={1665} y={720} s={0.5} f={{look: [0, 0], stache: 0.7 + 0.2 * sn(t, 1), brow: 0.4, mouth: 'smile'}} />
          <g transform={`translate(${470 + sn(t, 0.7) * 16} ${560 + sn(t, 0.45) * 22})`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
            <path d="M-30 560Q20 240 20 96L104 70Q170 260 150 560Z" fill="url(#gLilac)" strokeWidth={9} />
            <path d="M-60 -40L70 76" stroke={LINE} strokeWidth={22} />
            <path d="M-60 -40L70 76" stroke="#d9a441" strokeWidth={12} />
            <path d="M-86 -64Q-76 -40 -52 -32Q-54 -58 -86 -64Z" fill={FAKE} strokeWidth={5} />
            <path d="M10 60Q-6 34 26 24Q50 16 64 34Q96 30 108 66Q116 98 84 112Q40 116 26 96Q6 86 10 60Z" fill="#c98555" strokeWidth={8} />
          </g>
        </World>
        <Pop t={t} a={wd(11, 'honest') - 0.05} b={bp} x={960} y={930} s={120} c="#ffffff" edge={REAL}>
          99 honest ancestors
        </Pop>
      </g>
    );
  }
  if (t < adm) {
    const v = fly(t, [[bp, 960, 600, 1.25], [adm, 960, 580, 1.12]]);
    return (
      <g>
        <Paint />
        <World id="rejectroom" v={knock(v, t, bp, 14)}>
          <Rejects t={t} turn={bp - 5} mk />
          <GG t={t} x={960} y={1070} h={330} lamp={1} mk={1} f={{look: [0, -0.3], brow: -1, stache: -0.6, mouth: 'grim'}} />
        </World>
        <Key t={t} a={bp} b={adm + 0.1} x={960} y={200} s={112}>
          FALSE POSITIVES
        </Key>
      </g>
    );
  }
  const p = pr(t, adm, wd(11, 'complaint') + 0.3, lin) * 0.6 + pr(t, add - 0.2, LE(11) + 0.4, eo) * 0.4,
    v = fly(t, [[adm, 680, 660, 1.4], [ggf - 0.1, 740, 650, 1.34], [add, 1080, 600, 1.2], [LE(11) + 0.6, 1020, 600, 1.06]]);
  return (
    <g>
      <Paint />
      <World id="rejectroom" v={v}>
        <Rejects t={t} turn={adm - 5} from={32} look={(s) => (s.x < 700 ? 1 : -1)} mood={(k) => (k % 3 ? 'joy' : 'cross')} />
        <Scroll t={t} x={890} y={330} w={330} h={720} p={0.16 + p * 0.84} lines={18} title="Sir!" />
        <Portrait t={t} x={500} y={950 + Math.sin(t * 13) * 3} h={600} look={ADMIRAL} hand="quill" seed={3} mood="cross" mk="real" lamp={0.8} lx={0.9} ly={0.4} a={Math.sin(t * 13) * 1.1} />
        <GG t={t} x={1390} y={1010} h={620} lamp={0.8} mk={1} a={t > ggf ? sn(t, 0.7) * 1.4 : 0} f={{look: [-0.9, 0.2], brow: -1, stache: t > ggf ? 0.3 + 0.8 * Math.abs(sn(t, 0.36)) : -0.4, mouth: t > ggf && sn(t, 0.3) > 0 ? 'o' : 'calm'}} />
      </World>
      <Bubble t={t} a={wd(11, 'asked')} x={1640} y={210} w={400} h={160} dir={-1}>
        <Txt x={0} y={24} s={66} c={NAVY}>
          and also…
        </Txt>
      </Bubble>
      <Pop t={t} a={add} b={LE(11) + 0.4} x={800} y={120} s={100} c="#ffffff" edge={NAVY}>
        page 2
      </Pop>
    </g>
  );
};

/* 12  Both roads end in a beep: 9 + 99 = 108. Total probability. */
const S12: React.FC<T> = ({t}) => {
  const fk = wd(12, 'Fake') - 0.15,
    re = wd(12, 'Real') - 0.15,
    on = wd(12, 'On') - 0.15,
    add = wd(12, 'Adding') - 0.15,
    key = wd(12, 'total') - 0.1;
  const v = fly(t, [[L(12) - 0.4, 960, 640, 1.2], [wd(12, 'end'), 960, 600, 1.05], [fk, 960, 600, 1.05], [fk + 0.6, 520, 760, 1.42], [re, 560, 750, 1.4], [re + 0.6, 1400, 760, 1.42], [on - 0.1, 1360, 750, 1.38], [on + 0.8, 960, 600, 1.04], [LE(12) + 0.6, 960, 580, 1.1]]);
  const r1 = pr(t, L(12) - 0.5, wd(12, 'end') + 0.2, eo),
    meet = pr(t, on, wd(12, 'hundred') + 0.2, eio);
  const beepNow = t > wd(12, 'beep') - 0.05;
  const walkers = (list: Painting[], side: number, a: number, step: number, wide: number) =>
    list.map((p, i) => {
      const q0 = 0.92 - Math.floor(i / wide) * wide * step + Math.min(0, (t - a - 1.1) * 0.5),
        row = (i % wide) - (wide - 1) / 2,
        [x0, y0, s0] = road(Math.max(q0, -0.05), side),
        k = side < 0 ? i * 12 : i + 1 + Math.floor(i / 11),
        [gx, gy, gs] = [960 + ((k % 18) - 8.5) * 88, 790 + Math.floor(k / 18) * 54, 1],
        m = cl(meet * 1.5 - rnd(p.i) * 0.5);
      if (q0 < -0.04 || t < a - 0.4) return null;
      return {p, x: mix(x0 + row * 34 * s0 * side, gx, m), y: mix(y0 - row * 14 * s0 - Math.abs(Math.sin(t * 9 + i)) * 7 * (t < a + 1.1 ? 1 : 0), gy, m) - Math.sin(m * Math.PI) * 60, s: mix((side < 0 ? 5.4 : 3.1) * s0, 2.5 * gs, m), i};
    });
  const spots = [...walkers(M.alarms, 1, re, 0.0097, 3), ...walkers(M.caught, -1, fk, 0.1, 1)].filter(Boolean) as {p: Painting; x: number; y: number; s: number; i: number}[];
  return (
    <g>
      <Paint />
      <World id="yard" v={v}>
        <Carpet side={-1} p={r1} t={t} />
        <Carpet side={1} p={r1} t={t} />
        <Glow x={960} y={470} r={240} c="#ffd34a" o={beepNow ? 0.75 + 0.2 * sn(t, 0.6) : 0} />
        <Machine t={t} x={960} y={690} s={0.52} mood={beepNow ? 'joy' : 'proud'} lamp={beepNow ? 1 : 0} arms={['up', 'up']} lit={9} medal={1} word={beepNow && t < fk ? 'BEEP' : undefined} />
        <Minis
          list={spots.sort((a, b) => a.y - b.y).map((s) => s.p)}
          at={(p) => {
            const s = spots.find((q) => q.p.i === p.i)!;
            return {x: s.x, y: s.y, s: s.s, lamp: 1, mk: 1};
          }}
        />
      </World>
      <Card t={t} a={wd(12, 'nine') - 0.4} b={re} x={1400} y={330} w={620} h={300} c={FAKE}>
        <Txt x={-140} y={78} s={220} c={FAKE}>
          9
        </Txt>
        <Frac x={130} y={0} s={90} w={260} top={['9']} bot={['1000']} />
      </Card>
      <Card t={t} a={wd(12, 'ninety-nine') - 0.2} b={on} x={540} y={330} w={720} h={300} c={REAL}>
        <Txt x={-170} y={78} s={220} c={REAL}>
          99
        </Txt>
        <Frac x={180} y={0} s={90} w={260} top={['99']} bot={['1000']} />
      </Card>
      <Card t={t} a={wd(12, 'average') - 0.1} b={add} x={960} y={250} w={1060} h={270} c={BEEPD}>
        <Txt x={-360} y={52} s={150} c={FAKE}>
          9
        </Txt>
        <Txt x={-235} y={48} s={120} c={NAVY}>
          +
        </Txt>
        <Txt x={-60} y={52} s={150} c={REAL}>
          99
        </Txt>
        <Txt x={105} y={48} s={120} c={NAVY}>
          =
        </Txt>
        <g transform={`translate(320 0) scale(${popIn(t, wd(12, 'hundred') - 0.05)})`}>
          <Txt x={0} y={64} s={180} c={BEEPD}>
            108
          </Txt>
        </g>
        <Txt x={0} y={116} s={40} c={NAVY}>
          average numbers, for 1,000 paintings
        </Txt>
      </Card>
      <Card t={t} a={add} x={960} y={335} w={1640} h={290} c={BEEPD}>
        <Eq x={0} y={-62} s={68} p={[...pB, ' = ', ...pF, ' × ', ...pBF, ' + ', ...pR, ' × ', ...pBR]} />
        {[
          [-555, 'hundred', ['108'], ['1000'], BEEPD],
          [-225, 'every', ['9'], ['1000'], FAKE],
          [390, 'road', ['99'], ['1000'], REAL],
        ].map(([x, , a, b, c], i) => (
          <Frac key={i} x={x as number} y={62} s={56} w={150} top={a as string[]} bot={b as string[]} c={c as string} o={pr(t, add + 0.3 + i * 0.35, add + 0.6 + i * 0.35)} />
        ))}
        <Txt x={-440} y={82} s={60} c={NAVY}>
          =
        </Txt>
        <Txt x={92} y={82} s={60} c={NAVY}>
          +
        </Txt>
      </Card>
      <Key t={t} a={key} x={960} y={110} s={88}>
        TOTAL PROBABILITY
      </Key>
    </g>
  );
};

/* 13  The turning point: 108 beeps on the blue wall. Nine are fake. One in twelve. */
const S13: React.FC<T> = ({t}) => {
  const nine = wd(13, 'Nine') - 0.1,
    one = wd(13, 'One') - 0.02,
    after = wd(13, 'After') - 0.1,
    exc = wd(13, 'this') - 0.12,
    wr = wd(13, 'wrong') - 0.05,
    el = wd(13, 'eleven') - 0.05;
  if (t < exc) {
    const v = fly(t, [[L(13) - 0.4, 960, 540, 1.02], [L(13) + 1, 960, 540, 1.02], [nine, 960, 490, 1.13], [one, 960, 490, 1.13], [one + 0.8, 960, 540, 1.02], [exc, 960, 540, 1.03]]),
      ord = pr(t, one, one + 0.9, eio),
      red = pr(t, nine, nine + 0.3, back);
    return (
      <g>
        <Paint />
        <World id="gallery" v={knock(v, t, nine, 9)}>
          <Glow x={960} y={480} r={1000} c="#fff3c4" o={0.45} />
          {ord > 0 &&
            [...Array(12)].map((_, b) => {
              const f = b === FAKEBLOCK;
              return <rect key={b} x={BLOCK.x + ((b % 6) - 2.5) * BLOCK.w - 124} y={BLOCK.y + (Math.floor(b / 6) - 0.5) * BLOCK.h - 134} width={248} height={266} rx={24} fill={f ? '#ffe1d6' : '#fffdf6'} stroke={f ? FAKE : REAL} strokeWidth={f ? 14 : 8} opacity={pr(t, one + 0.6, one + 0.9)} />;
            })}
          <Minis
            list={mixed}
            at={(p, k) => {
              const a = L(13) - 0.5 + rnd(k * 7) * 0.9,
                q = pr(t, a, a + 0.6, eo),
                [mx, my] = inMix(k),
                [bx, by] = inBlock(p),
                m = cl(ord * 1.35 - rnd(k) * 0.35),
                arc = Math.sin(q * Math.PI) * 120 + Math.sin(m * Math.PI) * 70;
              return {
                x: mix(mix(960 + (rnd(k) - 0.5) * 2600, mx, q), bx, m),
                y: mix(mix(1250, my, q), by, m) - arc,
                s: (p.fake ? 2.62 + 0.55 * red * (1 - m) : 2.62) + (p.fake ? 0.12 : 0) * m,
                lamp: 1,
                mk: p.fake ? cl(red) : m,
                r: (1 - q) * (rnd(k) - 0.5) * 90 + sn(t, 2 + rnd(k), rnd(k * 2)) * 1.4,
                o: p.fake ? 1 : 1 - 0.45 * cl(red) * (1 - m),
              };
            }}
          />
        </World>
        <Pop t={t} a={wd(13, 'hundred') - 0.05} b={wd(13, 'how')} x={960} y={940} s={170} c={BEEP} edge={NAVY}>
          108 beeps
        </Pop>
        <Pop t={t} a={wd(13, 'how') - 0.05} b={nine} x={960} y={930} s={120} c="#ffffff" edge={NAVY}>
          how many are fake?
        </Pop>
        <Pop t={t} a={nine} b={one + 0.1} x={960} y={940} s={210} c={FAKE} edge="#fff">
          9
        </Pop>
        <Pop t={t} a={one} b={after} x={960} y={935} s={190} c={FAKE} edge="#fff">
          1 in 12
        </Pop>
        <Key t={t} a={after} b={exc + 0.05} x={960} y={925} s={104}>
          POSTERIOR PROBABILITY
        </Key>
      </g>
    );
  }
  const sh = pr(t, wr, wr + 0.6, eio),
    v = fly(t, [[exc, 700, 560, 1.4], [wr, 760, 560, 1.32], [wr + 0.6, 960, 540, 1.05], [LE(13) + 0.6, 960, 540, 1.08]]);
  return (
    <g>
      <Paint />
      <World id="gallery" v={v}>
        <Machine t={t} x={430} y={1050} s={mix(1.32, 1.0, sh)} mood={t > wr ? 'shock' : 'proud'} medal={t > wr ? 0 : 1} lit={mix(10, 1, sh)} needle={t > wr ? -0.9 + 0.2 * sn(t, 0.2) : 0.95} lx={t > wr ? 0.9 : 0} arms={t > wr ? ['shrug', 'shrug'] : ['hips', 'hips']} roll={0} />
        {[...Array(12)].map((_, b) => {
          const f = b === 11,
            a = wr + 0.05 + b * 0.05,
            n = el + b * 0.1,
            x = 940 + (b % 4) * 236,
            y = 330 + Math.floor(b / 4) * 206,
            hop = f ? 0 : Math.sin(cl((t - n) / 0.35) * Math.PI) * 34,
            q = popIn(t, a, 0.35);
          return (
            <g key={b} transform={`translate(${x} ${y - hop}) scale(${q})`}>
              <rect x={-108} y={-92} width={216} height={190} rx={22} fill={f ? '#ffe1d6' : '#fffdf6'} stroke={f ? FAKE : REAL} strokeWidth={9} />
              <Portrait t={t} x={-36} y={84} h={158} look={lookOf((f ? M.caught[2] : M.alarms[b * 7 + 3]).i)} seed={b + 60} lamp={0.8} mood={f ? 'sly' : t > n ? 'joy' : 'cross'} lx={-0.8} />
              {f ? (
                <path d="M46 6L62 28L92 -22" stroke={FAKE} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={pr(t, a, a + 0.2)} />
              ) : (
                <path d="M46 -20L88 26M88 -20L46 26" stroke={REAL} strokeWidth={15} strokeLinecap="round" opacity={pr(t, n, n + 0.12)} />
              )}
            </g>
          );
        })}
      </World>
      <Card t={t} a={exc + 0.1} b={wr + 0.1} x={1430} y={360} w={760} h={300} c={BEEPD}>
        <Eq x={-120} y={0} s={104} p={[...pFB, ' =']} />
        <Frac x={262} y={0} s={100} w={150} top={['1']} bot={['12']} c={FAKE} />
      </Card>
      <Pop t={t} a={el} x={1290} y={990} s={130} c="#ffffff" edge={REAL}>
        wrong 11 in 12
      </Pop>
    </g>
  );
};

/* 14  Bayes' theorem, built out of the paintings themselves. Then it walks backwards. */
const S14: React.FC<T> = ({t}) => {
  const key = wd(14, 'Bayes') - 0.1,
    take = wd(14, 'Take') - 0.05,
    ask = wd(14, 'asking') - 0.1,
    div = wd(14, 'divide') - 0.1,
    al = wd(14, 'all') - 0.1,
    bee = wd(14, 'beep') - 0.1,
    it = wd(14, 'It', 2) - 0.12;
  if (t < it) {
    const v = fly(t, [[L(14) - 0.4, 960, 540, 1.02], [take, 960, 540, 1.06], [it, 960, 540, 1.02]]),
      BY = 505,
      A = M.caught.map((p) => p.i),
      B = M.alarms.map((p) => p.i);
    const clear = pr(t, take, take + 0.5);
    return (
      <g>
        <Paint />
        <World id="gallery" v={v}>
          {[...Array(12)].map((_, b) => {
            const f = b === FAKEBLOCK;
            return <rect key={b} x={BLOCK.x + ((b % 6) - 2.5) * BLOCK.w - 124} y={BLOCK.y + 20 + (Math.floor(b / 6) - 0.5) * BLOCK.h - 134} width={248} height={266} rx={24} fill={f ? '#ffe1d6' : '#fffdf6'} stroke={f ? FAKE : REAL} strokeWidth={f ? 14 : 8} opacity={1 - clear} />;
          })}
          <rect x={130} y={196} width={1660} height={620} rx={40} fill={CREAM} opacity={0.93 * clear} stroke={NAVY} strokeWidth={8} />
          <g opacity={pr(t, take + 0.2, take + 0.5)}>
            <Eq x={396} y={BY} s={92} p={[...pFB, ' =']} />
          </g>
          <path d={`M655 ${BY}H${mix(655, 1700, pr(t, div, div + 0.45, eo))}`} stroke={NAVY} strokeWidth={14} strokeLinecap="round" opacity={t > div ? 1 : 0} />
          {/* the nine, on top */}
          <Minis
            list={mixed}
            at={(p) => {
              const [bx, by0] = inBlock(p),
                by = by0 + 20;
              if (p.fake) {
                const i = A.indexOf(p.i),
                  q = pr(t, take + i * 0.05, take + 0.6 + i * 0.05, eio);
                return {x: mix(bx, 1170 + (i - 4) * 74, q), y: mix(by, 290, q) - Math.sin(q * Math.PI) * 60, s: mix(2.74, 2.4, q), lamp: 1, mk: 1};
              }
              const i = B.indexOf(p.i),
                a = al + (i % 33) * 0.012,
                q = pr(t, a, a + 0.6, eio),
                wait = clear * (1 - q);
              return {x: mix(bx, 1010 + (i % 25) * 27.5, q), y: mix(by, 700 + (Math.floor(i / 25) - 1.5) * 34, q) - Math.sin(q * Math.PI) * 40, s: mix(2.62, 1.0, q), lamp: 1, mk: 1, o: 1 - 0.9 * wait};
            }}
          />
          {/* and the same nine again, below */}
          <Minis
            list={M.caught}
            at={(p) => {
              const i = A.indexOf(p.i),
                q = pr(t, al + i * 0.02, al + 0.55 + i * 0.02, eio);
              return q <= 0 ? null : {x: mix(1170 + (i - 4) * 74, 716 + (i % 3) * 27.5, q), y: mix(290, 700 + (Math.floor(i / 3) - 1) * 34, q), s: mix(2.4, 1.0, q), lamp: 1, mk: 1};
            }}
          />
          <g opacity={pr(t, ask, ask + 0.3)}>
            <Eq x={1170} y={418} s={78} p={[...pF, ' × ', ...pBF]} />
          </g>
          <g opacity={pr(t, al + 0.35, al + 0.6)}>
            <Eq x={1170} y={578} s={64} p={[...pF, ' × ', ...pBF, '  +  ', ...pR, ' × ', ...pBR]} />
            <Txt x={890} y={722} s={80} c={NAVY}>
              +
            </Txt>
          </g>
          <Machine t={t} x={180} y={1070} s={0.44} mood="squint" lx={0.8} ly={-0.6} arms={['hips', 'hips']} lit={4} />
        </World>
        <Key t={t} a={key} x={960} y={108} s={104}>
          {"BAYES' THEOREM"}
        </Key>
        <Card t={t} a={bee - 0.35} x={1170} y={930} w={820} h={200} c={FAKE}>
          <Txt x={-330} y={28} s={90} c={NAVY}>
            =
          </Txt>
          <Frac x={-160} y={0} s={80} w={200} top={['9']} bot={['108']} />
          <Txt x={40} y={28} s={90} c={NAVY}>
            =
          </Txt>
          <Frac x={200} y={0} s={80} w={150} top={['1']} bot={['12']} c={FAKE} />
        </Card>
      </g>
    );
  }
  const b = (t - it) * 0.11,
    v = fly(t, [[it, 960, 560, 1.3], [LE(14) + 0.6, 960, 600, 1.05]]);
  return (
    <g>
      <Paint />
      <World id="yard" v={v}>
        <Carpet side={-1} p={1} t={-t} />
        <Carpet side={1} p={1} t={-t} />
        <Glow x={960} y={460} r={230} c="#ffd34a" o={0.7} />
        <Machine t={t} x={960} y={690} s={0.52} mood="calm" lamp={1} arms={['hips', 'hips']} lit={9} ly={0.6} lx={-0.6} />
        {[...Array(12)].map((_, i) => {
          const f = i === 6,
            q = f ? 0.8 - b : 0.95 - b - (i > 6 ? i - 1 : i) * 0.09,
            [x, y, s] = road(Math.max(q, -0.2), f ? -1 : 1);
          return {f, i, x, y, s, q};
        })
          .sort((a, c) => a.y - c.y)
          .map(({f, i, x, y, s, q}) => (q < -0.1 ? null : <Portrait key={i} t={-t} x={x} y={y} h={(f ? 330 : 230) * s} look={lookOf((f ? M.caught[2] : M.alarms[i * 7 + 3]).i)} legs go={1} pace={1.6} mk={f ? 'fake' : 'real'} lamp={1} seed={i} mood={i % 3 ? 'calm' : 'shock'} lx={f ? 0.9 : -0.9} />))}
      </World>
      <Pop t={t} a={wd(14, 'beep', 2) - 0.08} x={960} y={190} s={150} c={BEEP} edge={NAVY}>
        beep
      </Pop>
      <Pop t={t} a={wd(14, 'cause') - 0.08} x={320} y={400} s={130} c={FAKE} edge="#fff">
        fake?
      </Pop>
      <Pop t={t} a={wd(14, 'cause') + 0.05} x={1600} y={400} s={130} c={REAL} edge="#fff">
        real?
      </Pop>
    </g>
  );
};
/* 15  Five to six. The van. The sums. Mr Sen sits down. */
const S15: React.FC<T> = ({t}) => {
  const van = wd(15, 'The') - 0.1,
    tara = wd(15, 'Tara') - 0.15,
    sen = wd(15, 'Mr') - 0.15,
    sit = wd(15, 'sits') - 0.05,
    use = wd(15, 'Is', 2) - 0.15;
  if (t < tara) {
    const c = pr(t, van, wd(15, 'here') + 0.1, eo),
      v = knock(fly(t, [[L(15) - 0.4, 960, 330, 1.6], [van, 960, 350, 1.5], [van + 0.5, 960, 580, 1.08], [tara, 960, 590, 1.12]]), t, wd(15, 'here') + 0.1, 10);
    return (
      <g>
        <Paint />
        <World id="yard" v={v}>
          <Clock x={960} y={330} r={mix(210, 150, pr(t, van, van + 0.5, eio))} m={355 + (t - L(15)) * 0.3} mark />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <Portrait key={i} t={t} x={120 + i * 118} y={970 + (i % 2) * 60} h={190} look={lookOf(M.alarms[i * 9 + 2].i)} legs seed={i} lamp={1} mood={t > van ? 'shock' : 'calm'} lx={0.9} a={t > van ? 5 : 0} />
          ))}
          <Van t={t} x={mix(2500, 1360, c)} y={1010} s={1.25} go={c < 0.98 ? 1 : 0} beepy={0.8} />
        </World>
        <Pop t={t} a={wd(15, 'minutes') - 0.1} b={van} x={960} y={920} s={150} c="#ffffff" edge={NAVY}>
          5:55
        </Pop>
      </g>
    );
  }
  if (t < sen) {
    const q = pr(t, tara - 0.2, sen + 0.3, lin),
      x = mix(200, 1500, q),
      v = fly(t, [[tara, 700, 620, 1.25], [sen, 1160, 620, 1.25]]);
    return (
      <g>
        <Paint />
        <World id="hall" v={v}>
          <GG t={t} x={x - 420} y={1050} h={430} legs go={1} lamp={0.8} hop={Math.abs(Math.sin(t * 9)) * 30} f={{look: [0.9, 0], brow: 1, wide: 1.1, stache: 0.5 + 0.7 * Math.sin(t * 9), mouth: 'o'}} />
          <Kid t={t} id="tararun" x={x} y={1056 - Math.abs(Math.sin(t * 9)) * 26} gh={820} mood="shock" lx={0.8} a={Math.sin(t * 9) * 2} />
          {[...Array(7)].map((_, i) => {
            const a = tara + 0.05 + i * 0.27,
              u = t - a,
              sx = mix(200, 1500, (a - tara + 0.2) / (sen + 0.5 - tara));
            return u < 0 ? null : (
              <g key={i} transform={`translate(${sx - 40 - u * 120} ${480 - Math.sin(cl(u / 1.4) * Math.PI) * 170 + u * 190}) rotate(${u * 160 * (i % 2 ? 1 : -1) + i * 20}) scale(${popIn(t, a, 0.2)})`}>
                <rect x={-62} y={-78} width={124} height={156} rx={6} fill="#fffdf4" stroke={LINE} strokeWidth={5} />
                {i % 3 ? <path d="M-40 -44H40M-40 -14H34M-40 16H40M-40 46H10" stroke="#4b6a94" strokeWidth={7} strokeLinecap="round" /> : <Frac x={0} y={0} s={50} w={76} top={['9']} bot={['108']} />}
              </g>
            );
          })}
        </World>
        <Pop t={t} a={wd(15, 'sums') - 0.05} b={sen} x={1640} y={150} s={110} c="#ffffff" edge={NAVY}>
          sums!
        </Pop>
      </g>
    );
  }
  if (t < use) {
    const d = pr(t, sit, sit + 0.35, ei),
      v = knock(fly(t, [[sen, 880, 460, 1.34], [sit, 880, 480, 1.4], [use, 930, 520, 1.3]]), t, sit + 0.35, 16),
      rd = Math.floor((t - wd(15, 'reads') + 0.1) / 0.42);
    return (
      <g>
        <Paint />
        <World id="office" v={v}>
          <clipPath id="desk">
            <rect x={0} y={0} width={1920} height={696} />
          </clipPath>
          <g clipPath="url(#desk)">
            <Kid t={t} id="directorlook" x={1010} y={1060 + d * 250 - Math.sin(cl((t - sit - 0.35) / 0.4) * Math.PI) * 26} gh={900} mood={t > sit ? 'shock' : 'worry'} lx={t > sit ? 0 : rd % 2 ? 0.6 : -0.9} ly={t > sit ? 0 : 0.7} />
          </g>
          <Poof t={t} a={sit + 0.35} x={1010} y={690} r={90} c="#fff3dc" seed={4} />
          <g transform={`translate(745 ${610 + sn(t, 2) * 3}) rotate(-7) scale(${popIn(t, sen - 0.1, 0.35)})`}>
            <rect x={-150} y={-170} width={300} height={330} rx={10} fill="#5a4030" opacity=".22" transform="translate(9 12)" />
            <rect x={-150} y={-170} width={300} height={330} rx={10} fill="#fffdf4" stroke={LINE} strokeWidth={7} />
            <Frac x={-66} y={-62} s={62} w={110} top={['9']} bot={['108']} />
            <Txt x={14} y={-40} s={56} c={NAVY}>
              =
            </Txt>
            <Frac x={82} y={-62} s={62} w={76} top={['1']} bot={['12']} c={FAKE} />
            <path d="M-116 44H116M-116 78H90M-116 112H104" stroke="#4b6a94" strokeWidth={8} strokeLinecap="round" />
          </g>
          <Kid t={t} id="tarahold" x={420} y={1130} gh={860} mood="happy2" lx={0.9} />
        </World>
        <Pop t={t} a={wd(15, 'twice') - 0.05} b={sit + 0.2} x={1460} y={220} s={140} c="#ffffff" edge={NAVY}>
          ×2
        </Pop>
      </g>
    );
  }
  const v = fly(t, [[use, 940, 600, 1.16], [LE(15) + 0.6, 970, 600, 1.3]]);
  return (
    <g>
      <Paint />
      <World id="office" v={v}>
        <Machine t={t} x={980} y={1000} s={1.0} mood="sad" lx={sn(t, 2.2) * 0.4} ly={0.7} needle={-0.2} lit={1} arms={['down', 'down']} lean={-3 + sn(t, 3) * 2} />
        <g transform={`translate(1270 ${985 + 4 * sn(t, 1)}) rotate(24)`} stroke={LINE} strokeWidth={5} strokeLinejoin="round">
          <path d="M-26 -120L-6 -30M26 -120L6 -30" stroke={REAL} strokeWidth={22} />
          <circle r={42} fill="url(#gGold)" />
          <path d="M0 -24L7 -8L24 -7L11 4L15 21L0 12L-15 21L-11 4L-24 -7L-7 -8Z" fill="#fff6d0" strokeWidth={3} />
        </g>
        <Kid t={t} id="tarathink" x={560} y={1180} gh={880} mood="worry" lx={0.8} />
      </World>
      <Pop t={t} a={wd(15, 'useless') - 0.1} x={1480} y={250} s={140} c="#ffffff" edge={NAVY}>
        useless?
      </Pop>
    </g>
  );
};

/* 16  The stall outside: half of everything is fake. There the same beep is right 9 times in 10. */
const S16: React.FC<T> = ({t}) => {
  const half = wd(16, 'where') - 0.1,
    ina = wd(16, 'In') - 0.12,
    f450 = wd(16, 'four') - 0.1,
    r50 = wd(16, 'fifty', 2) - 0.1,
    there = wd(16, 'There') - 0.1,
    right = wd(16, 'right') - 0.1,
    nine = wd(16, 'nine') - 0.1;
  if (t < ina) {
    const q = pr(t, wd(16, 'Take') - 0.2, half + 0.2, eo),
      v = fly(t, [[L(16) - 0.4, 960, 540, 1.04], [wd(16, 'Take'), 960, 540, 1.04], [half, 960, 580, 1.1], [ina, 960, 560, 1.12]]);
    const goods: [number, number][] = [...Array(14)].map((_, i) => [600 + (i % 7) * 124, i < 7 ? 520 : 640]);
    return (
      <g>
        <Paint />
        <World id="stall" v={v}>
          {goods.map(([x, y], i) => {
            const f = i % 2 === 0;
            return <Portrait key={i} t={t} x={x} y={y} h={108} look={lookOf(i * 5 + 3)} seed={i + 20} mk={f ? 'fake' : 'real'} mko={pr(t, wd(16, 'half') + i * 0.04 - 0.1, wd(16, 'half') + 0.15 + i * 0.04)} mood={f && t > wd(16, 'half') ? 'sly' : 'calm'} lx={t < half ? -0.8 : 0} />;
          })}
          <Machine t={t} x={mix(-200, 360, q)} y={1040} s={0.98} mood={t > half ? 'proud' : 'joy'} lx={0.8} ly={-0.3} roll={mix(-560, 0, q) * 1.4} lean={(1 - q) * 9} medal={1} lit={9} arms={['hips', t > half ? 'point' : 'up']} />
          <Kid t={t} id="tarahold" x={1610} y={1080} gh={760} flip mood="happy2" lx={0.8} />
        </World>
        <Pop t={t} a={L(16) - 0.05} b={wd(16, 'Take')} x={960} y={470} s={280} c={FAKE} edge="#fff">
          No!
        </Pop>
        <Pop t={t} a={wd(16, 'half') - 0.05} b={ina} x={960} y={190} s={150} c={FAKE} edge="#fff">
          half are fake
        </Pop>
      </g>
    );
  }
  const drop = pr(t, ina, ina + 0.5, back),
    q = pr(t, there, there + 1, eio),
    v = fly(t, [[ina, 960, 540, 1.1], [there, 960, 540, 1.02], [LE(16) + 0.6, 960, 540, 1.04]]);
  return (
    <g>
      <Paint />
      <World id="stall" v={v}>
        <g transform={`translate(0 ${(drop - 1) * 1100})`}>
          <rect x={90} y={64} width={1740} height={810} rx={18} fill="#5a4030" opacity=".25" transform="translate(12 18)" />
          <path d={`M90 64H1830V866Q${1500 + sn(t, 2.4) * 12} 894 1240 870T660 872T90 866Z`} fill="#fffaf0" stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
          <rect x={60} y={44} width={1800} height={40} rx={20} fill="url(#gRose)" stroke={LINE} strokeWidth={8} />
          {[...Array(10)].map((_, b) => (
            <rect key={b} x={128 + b * 167} y={150} width={160} height={470} rx={18} fill={b < 9 ? '#ffe1d6' : '#d9ecff'} stroke={b < 9 ? FAKE : REAL} strokeWidth={7} opacity={pr(t, there + 0.7, there + 1)} />
          ))}
          <Minis
            list={STALL}
            at={(p) => {
              const k = stallK.get(p.i)!,
                [bx, by] = p.fake ? [140 + (k % 25) * 32.2, 180 + Math.floor(k / 25) * 33] : [1005 + (k % 25) * 32.2, 180 + Math.floor(k / 25) * 33],
                on = p.fake ? pr(t, f450 + (k / 500) * 0.8, f450 + 0.15 + (k / 500) * 0.8) : pr(t, r50 + (k / 500) * 0.4, r50 + 0.15 + (k / 500) * 0.4);
              if (!p.beep) return {x: bx, y: by, s: 1.05, mk: 1, o: 1 - 0.55 * pr(t, f450, f450 + 0.5) - 0.45 * q};
              const [b, j] = stallBlock.get(p.i)!;
              return {x: mix(bx, 208 + b * 167 + ((j % 5) - 2) * 30, q), y: mix(by, 188 + Math.floor(j / 5) * 44, q) - Math.sin(q * Math.PI) * 40, s: mix(1.05, 1.0, q), mk: 1, lamp: on * 1.25};
            }}
          />
          <g opacity={1 - q}>
            <Txt x={528} y={150} s={62} c={FAKE}>
              500 fake
            </Txt>
            <Txt x={1392} y={150} s={62} c={REAL}>
              500 real
            </Txt>
          </g>
        </g>
        <Machine t={t} x={190} y={1100} s={0.5} mood="proud" lx={0.9} ly={-0.6} lamp={t > f450 ? 1 : 0} medal={1} lit={9} needle={1} arms={['hips', 'point']} />
      </World>
      <Pop t={t} a={f450 + 0.35} b={right} x={mix(560, 700, q)} y={960} s={170} c={FAKE} edge="#fff">
        450
      </Pop>
      <Pop t={t} a={r50} b={right} x={mix(1390, 1260, q)} y={960} s={170} c={REAL} edge="#fff">
        50
      </Pop>
      <Card t={t} a={right} x={1010} y={860} w={1300} h={310} c={BEEPD}>
        <Eq x={-400} y={0} s={96} p={[...pFB, ' =']} />
        <Frac x={-20} y={0} s={100} w={220} top={['450']} bot={['500']} />
        <Txt x={160} y={34} s={100} c={NAVY}>
          =
        </Txt>
        <g transform={`translate(330 0) scale(${popIn(t, nine)})`}>
          <Frac x={0} y={0} s={120} w={170} top={['9']} bot={['10']} c={FAKE} />
        </g>
      </Card>
    </g>
  );
};
const half500 = shuffled.filter((k) => k < 500);
const stallK = new Map([ST.fakes, ST.reals].flatMap((l) => l.map((p, k) => [p.i, half500[k]] as [number, number])));

/* 17  Same machine, same beep, different crowd. Ask how common fakes are. */
const Drip: React.FC<{x: number; y: number; w: number; h: number; c: string}> = ({x, y, w, h, c}) =>
  h < 2 ? null : <path d={`M${x - w * 0.8} ${y}Q${x - w * 0.4} ${y + 6} ${x - w * 0.42} ${y + h * 0.7}Q${x - w * 0.62} ${y + h} ${x} ${y + h + w * 0.5}Q${x + w * 0.62} ${y + h} ${x + w * 0.42} ${y + h * 0.7}Q${x + w * 0.4} ${y + 6} ${x + w * 0.8} ${y}Z`} fill={c} stroke={LINE} strokeWidth={5} strokeLinejoin="round" />;
const S17: React.FC<T> = ({t}) => {
  const be = wd(17, 'beep') - 0.05,
    diff = wd(17, 'different') - 0.1,
    bef = wd(17, 'Before') - 0.1,
    how = wd(17, 'how') - 0.1,
    at4 = wd(17, 'At') - 0.12,
    wet = wd(17, 'wet');
  if (t < at4) {
    const side = (l: boolean) => (
      <g transform={l ? 'translate(-420 0)' : 'translate(420 0)'}>
        <World id={l ? 'gallery' : 'stall'} v={fly(t, [[L(17) - 0.4, 960, 560, 1.12], [at4, 960, 560, 1.06]])} />
      </g>
    );
    const crowd = (l: boolean) => {
      const cx = l ? 480 : 1440;
      const list = [...Array(100)].map((_, k) => ({i: (l ? 3000 : 5000) + k, fake: l ? k === 47 : (k + Math.floor(k / 10)) % 2 === 0, beep: false}));
      return (
        <g>
          <rect x={cx - 400} y={mix(1200, 172, pr(t, diff, diff + 0.5, back))} width={560} height={588} rx={30} fill={CREAM} stroke={l ? REAL : FAKE} strokeWidth={9} />
          <Minis
            list={list}
            at={(p, k) => {
              const a = diff + 0.15 + rnd(k) * 0.35,
                q = pr(t, a, a + 0.35, back);
              return q <= 0 ? null : {x: cx - 366 + (k % 10) * 55, y: 212 + Math.floor(k / 10) * 57 + (1 - q) * 800, s: 1.72 + (p.fake && l ? 0.25 : 0), mk: pr(t, bef + rnd(k * 3) * 0.6, bef + 0.2 + rnd(k * 3) * 0.6)};
            }}
          />
        </g>
      );
    };
    const b = pr(t, be, be + 0.08) * (1 - pr(t, be + 0.6, be + 0.8));
    return (
      <g>
        <Paint />
        <clipPath id="lh">
          <path d="M0 0H1000L920 1080H0Z" />
        </clipPath>
        <clipPath id="rh">
          <path d="M1000 0H1920V1080H920Z" />
        </clipPath>
        <g clipPath="url(#lh)">
          {side(true)}
        </g>
        <g clipPath="url(#rh)">
          {side(false)}
        </g>
        {crowd(true)}
        {crowd(false)}
        {[true, false].map((l) => {
          const m = pr(t, diff, diff + 0.5, eio),
            cx = l ? 480 : 1440;
          return <Machine key={String(l)} t={t} x={mix(cx, cx + (l ? 300 : 310), m)} y={mix(1010, 830, m)} s={mix(1.25, 0.62, m)} mood={t > be && t < be + 0.7 ? 'joy' : 'proud'} lamp={b} word={b > 0.5 ? 'BEEP' : undefined} needle={mix(-0.6, 1, pr(t, be - 0.2, be))} medal={1} lit={9} arms={['hips', 'hips']} />;
        })}
        <path d="M1000 -10L920 1090" stroke="#fff" strokeWidth={22} />
        <Key t={t} a={how - 0.1} b={at4 + 0.1} x={960} y={84} s={84}>
          PRIOR PROBABILITY
        </Key>
        <Card t={t} a={wd(17, 'common') - 0.1} x={450} y={920} w={760} h={230} c={REAL}>
          <Txt x={0} y={-24} s={84} c={REAL}>
            1 in 100 fake
          </Txt>
          <Txt x={0} y={76} s={60} c={NAVY}>
            beep right: 1 in 12
          </Txt>
        </Card>
        <Card t={t} a={wd(17, 'fakes') - 0.05} x={1450} y={920} w={760} h={230} c={FAKE}>
          <Txt x={0} y={-24} s={84} c={FAKE}>
            1 in 2 fake
          </Txt>
          <Txt x={0} y={76} s={60} c={NAVY}>
            beep right: 9 in 10
          </Txt>
        </Card>
      </g>
    );
  }
  const g = pr(t, at4 + 0.4, wet - 0.1, lin) * (1 - pr(t, wet + 0.25, wet + 0.6, ei)),
    look = pr(t, wet, wet + 0.2),
    v = fly(t, [[at4, 900, 540, 1.18], [wd(17, 'paintings'), 890, 560, 1.3], [LE(17) + 0.6, 960, 560, 1.16]]);
  return (
    <g>
      <Paint />
      <World id="stall" v={v}>
        <Portrait t={t} x={820} y={800} h={560} look={KING} seed={7} mood={look > 0.5 ? 'shock' : 'sly'} lx={look > 0.5 ? 0.9 : sn(t, 1.7) * 0.8} up={0.8} />
        {[
          [640, 26, 210, '#a23a4a'],
          [706, 20, 120, '#e4e4e6'],
          [770, 30, 260, '#a23a4a'],
          [846, 22, 160, '#a23a4a'],
          [910, 28, 230, '#d4905c'],
          [986, 20, 150, '#a23a4a'],
        ].map(([x, w, h, c], i) => (
          <Drip key={i} x={x as number} y={716} w={w as number} h={(h as number) * cl(g * 1.3 - i * 0.05)} c={c as string} />
        ))}
        <ellipse cx={800} cy={1000} rx={210 * g} ry={30 * g} fill="#a23a4a" stroke={LINE} strokeWidth={5 * g} />
        <Kid t={t} id="tarapoint" x={1370} y={1110} gh={840} flip mood={look > 0.5 ? 'laugh' : 'happy2'} lx={0.8} />
        <g transform={`translate(420 660) rotate(${-6 + sn(t, 1.6) * 3})`} stroke={LINE} strokeLinejoin="round">
          <path d="M-90 -60L0 -120L90 -60" fill="none" strokeWidth={6} />
          <rect x={-130} y={-64} width={260} height={150} rx={14} fill="#fffaf0" strokeWidth={7} />
          <g stroke="none">
            <Txt x={0} y={20} s={84} c={FAKE}>
              400
            </Txt>
            <Txt x={0} y={66} s={42} c={FAKE}>
              years old
            </Txt>
          </g>
        </g>
      </World>
      <Stamp t={t} a={wet - 0.05} x={1010} y={905} s={120}>
        WET PAINT
      </Stamp>
    </g>
  );
};

/* 18  One in twelve is not zero: look again. Real. Never paid. */
const S18: React.FC<T> = ({t}) => {
  const a1 = wd(18, 'A') - 0.12,
    sen = wd(18, 'Mr') - 0.15,
    fin = wd(18, 'finds') - 0.1,
    real = wd(18, 'real') - 0.05,
    he = wd(18, 'He') - 0.12,
    paid = wd(18, 'paid');
  if (t < a1) {
    const v = fly(t, [[L(18) - 0.4, 960, 540, 1.04], [wd(18, 'not'), 940, 550, 1.08], [a1, 830, 600, 1.58]]),
      z = wd(18, 'not');
    return (
      <g>
        <Paint />
        <World id="gallery" v={v}>
          {[...Array(12)].map((_, b) => {
            const f = b === FAKEBLOCK,
              k = f ? 1 + 0.07 * Math.abs(sn(t, 0.9)) * pr(t, z, z + 0.2) : 1,
              x = BLOCK.x + ((b % 6) - 2.5) * BLOCK.w,
              y = BLOCK.y + (Math.floor(b / 6) - 0.5) * BLOCK.h;
            return <rect key={b} x={x - 124 * k} y={y - 134 * k} width={248 * k} height={266 * k} rx={24} fill={f ? '#ffe1d6' : '#fffdf6'} stroke={f ? FAKE : REAL} strokeWidth={f ? 14 : 8} opacity={f ? 1 : 1 - 0.6 * pr(t, z - 0.3, z)} />;
          })}
          <Minis
            list={mixed}
            at={(p, k) => {
              const [x, y] = inBlock(p);
              return {x, y: y - (p.fake && t > z ? Math.abs(Math.sin(t * 6 + k)) * 14 : 0), s: 2.62, lamp: 1, mk: 1, o: p.fake ? 1 : 1 - 0.7 * pr(t, z - 0.3, z)};
            }}
          />
        </World>
        <Pop t={t} a={wd(18, 'one')} b={z} x={960} y={930} s={160} c={FAKE} edge="#fff">
          1 in 12
        </Pop>
        <Pop t={t} a={z} b={a1} x={1450} y={300} s={180} c={FAKE} edge="#fff">
          not 0
        </Pop>
      </g>
    );
  }
  if (t < sen) {
    const q = pr(t, a1, wd(18, 'reason'), eo),
      mx = mix(1700, 960, q) + sn(t, 2.3) * 70,
      my = mix(260, 470, q) + sn(t, 1.7) * 60,
      f: Face = {look: [cl((mx - 960) / 200, -1, 1), -0.2], brow: 1, stache: 0.4 + 0.5 * sn(t, 0.6), wide: 1.1, mouth: 'o'},
      Z = 1.7;
    return (
      <g>
        <Paint />
        <World id="gallery_blur" v={fly(t, [[a1, 960, 540, 1.05], [sen, 960, 540, 1.2]])} />
        <GG t={t} x={960} y={1010} h={900} f={f} />
        <clipPath id="lens">
          <circle cx={mx} cy={my} r={214} />
        </clipPath>
        <g clipPath="url(#lens)">
          <rect width={1920} height={1080} fill="#cfe3ee" />
          <g transform={`translate(${mx * (1 - Z)} ${my * (1 - Z)}) scale(${Z})`}>
            <GG t={t} x={960} y={1010} h={901} f={f} />
          </g>
          <path d={`M${mx - 150} ${my - 120}Q${mx - 60} ${my - 200} ${mx + 60} ${my - 176}`} stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" opacity=".75" />
        </g>
        <g stroke={LINE} strokeLinecap="round">
          <path d={`M${mx + 166} ${my + 166}L${mx + 380} ${my + 380}`} strokeWidth={76} />
          <path d={`M${mx + 176} ${my + 176}L${mx + 380} ${my + 380}`} strokeWidth={56} stroke="#8f5fc0" />
          <circle cx={mx} cy={my} r={224} fill="none" strokeWidth={50} />
          <circle cx={mx} cy={my} r={224} fill="none" stroke="#ffc93a" strokeWidth={34} />
          <circle cx={mx} cy={my} r={232} fill="none" stroke="#fff3c0" strokeWidth={7} opacity=".9" />
        </g>
        <Pop t={t} a={wd(18, 'look') - 0.05} b={sen} x={320} y={220} s={104} c="#ffffff" edge={NAVY}>
          look again
        </Pop>
      </g>
    );
  }
  if (t < he) {
    const turn = pr(t, wd(18, 'behind') - 0.2, wd(18, 'behind') + 0.3, eio) - pr(t, real - 0.5, real - 0.1, eio),
      sx = Math.cos(turn * Math.PI),
      back_ = sx < 0,
      un = pr(t, fin, fin + 1, eo),
      v = knock(fly(t, [[sen, 1060, 520, 1.3], [fin, 900, 560, 1.4], [real - 0.4, 900, 560, 1.36], [he, 960, 560, 1.16]]), t, real, 20);
    return (
      <g>
        <Paint />
        <World id="office" v={v}>
          {back_ ? (
            <g transform={`translate(800 890) scale(${Math.max(0.03, -sx)} 1)`} stroke={LINE} strokeLinejoin="round">
              <rect x={-238} y={-600} width={476} height={600} rx={16} fill="url(#gGold)" strokeWidth={8} />
              <rect x={-196} y={-556} width={392} height={512} rx={6} fill="#c98a55" strokeWidth={6} />
              <path d="M-196 -390H196M-196 -210H196M0 -556V-44" stroke="#9a6238" strokeWidth={9} />
              <path d="M-180 -300Q0 -380 180 -300" fill="none" stroke="#8a5a1a" strokeWidth={9} />
              {[-180, 180].map((x) => (
                <circle key={x} cx={x} cy={-300} r={8} fill="#e4e4e6" strokeWidth={4} />
              ))}
            </g>
          ) : (
            <GG t={t} x={800} y={890} h={600} sx={Math.max(0.03, sx)} f={{look: [t > real - 0.1 ? 0 : 0.9, -0.1], brow: 1, stache: t > real ? 1.3 : 0.3, mouth: t > real ? 'smile' : 'calm'}} />
          )}
          {t > fin && t < real - 0.32 && (
            <Scroll t={t} x={800} y={370} w={360} h={490} p={un} title="BILL">
              <g>
                {[
                  ['1 portrait', '₹40', 150],
                  ['1 moustache', '₹5', 222],
                  ['turban, extra', '₹3', 294],
                ].map(([a, b, y], i) => (
                  <g key={i}>
                    <text x={-150} y={y as number} fontFamily="Montserrat" fontWeight={700} fontSize={34} fill={NAVY}>
                      {a}
                    </text>
                    <text x={150} y={y as number} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={38} fill={NAVY}>
                      {b}
                    </text>
                  </g>
                ))}
                <path d="M-150 326H150" stroke={NAVY} strokeWidth={6} />
                <text x={150} y={394} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={62} fill={FAKE}>
                  ₹48
                </text>
              </g>
            </Scroll>
          )}
          <Kid t={t} id="directorlook" x={mix(1420, 1290, pr(t, sen, wd(18, 'behind'), eio))} y={1080} gh={840} mood={t > real ? 'laugh' : t > fin ? 'shock' : 'calm'} lx={-0.9} ly={0.2} />
          <Confetti t={t} a={real} x={800} y={500} n={60} />
        </World>
        <Stamp t={t} a={real} x={880} y={850} s={190} c={REAL}>
          REAL
        </Stamp>
      </g>
    );
  }
  const up = pr(t, he + 0.3, he + 0.6),
    v = fly(t, [[he, 1240, 560, 1.18], [paid, 1420, 540, 1.42], [LE(18) + 0.6, 1420, 540, 1.46]]);
  return (
    <g>
      <Paint />
      <World id="oldstudio" v={v}>
        <Sitter t={t} x={1665} y={720} s={0.5} f={{look: [up * 0.5, -up], stache: 0.3 + 0.2 * sn(t, 0.5), brow: 1, mouth: t > paid - 0.3 ? 'o' : 'calm'}} />
        <g transform={`translate(${1190 + sn(t, 0.5) * 8 + pr(t, he, he + 0.4, eo) * 60} ${560 + sn(t, 0.7) * 6})`}>
          <g stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
            <path d="M-620 380Q-330 300 -110 60L-40 130Q-220 420 -520 620Z" fill="url(#gLilac)" strokeWidth={9} />
          </g>
          <Scroll t={t} x={60} y={-150} w={230} h={330} p={1} title="BILL" lines={3}>
            <text x={90} y={290} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={54} fill={FAKE}>
              ₹48
            </text>
          </Scroll>
          <path d="M-128 84Q-120 40 -70 34L-20 20Q10 14 8 38Q6 54 -20 58Q14 58 12 80Q10 96 -16 98Q0 112 -14 126Q-60 150 -100 136Q-130 120 -128 84Z" fill="#c98555" stroke={LINE} strokeWidth={8} strokeLinejoin="round" />
        </g>
      </World>
      <Stamp t={t} a={paid} x={560} y={260} s={150}>
        UNPAID
      </Stamp>
    </g>
  );
};

/* 19  Seven o'clock. Then the machine looks at Grandmother. */
const S19: React.FC<T> = ({t}) => {
  const gm = wd(19, 'Grandmother') - 0.12,
    then = wd(19, 'Then') - 0.12,
    word = wd(19, 'word') - 0.3,
    tara = wd(19, 'Tara') - 0.12,
    how = wd(19, 'How') - 0.12,
    end = LE(19) + 0.35;
  if (t < gm) {
    const q = pr(t, L(19) - 0.3, wd(19, "o'clock") + 0.1, eio);
    return (
      <g>
        <Paint />
        <World id="gallery" v={knock(fly(t, [[L(19) - 0.4, 960, 540, 1.02], [gm, 960, 520, 1.12]]), t, wd(19, "o'clock") + 0.1, 8)}>
          <Hung t={t} />
          <GG t={t} x={mix(1500, GAP.x, q)} y={mix(1250, GAP.y, q)} h={mix(520, GAP.h, q)} a={(1 - q) * 20} f={{look: [0, 0.2], brow: 0.6, stache: 1, mouth: 'smile'}} />
          <Clock x={330} y={900} r={130} m={420} p={popIn(t, L(19) - 0.1)} />
        </World>
      </g>
    );
  }
  if (t < then) {
    const v = fly(t, [[gm, 960, 520, 1.12], [wd(19, 'father'), 1080, 480, 1.26], [then, 1110, 460, 1.4]]),
      warm = pr(t, wd(19, 'finds'), wd(19, 'father') + 0.2, eio);
    return (
      <g>
        <Paint />
        <World id="gallery" v={v}>
          <Glow x={1330} y={440} r={700} c="#ffe9a8" o={0.7 * warm} />
          <GG t={t} x={1330} y={770} h={590} f={{look: [-0.8, 0.25], brow: 1, stache: mix(0.2, 1.2, warm), mouth: warm > 0.4 ? 'smile' : 'calm', tear: pr(t, wd(19, 'wall') - 0.2, then, lin)}} />
          <Kid t={t} id="grandmother" x={760} y={1090} gh={900} mood={warm > 0.4 ? 'happy2' : 'calm'} lx={0.8} ly={-0.3} />
          <Motes t={t} n={26} c="#ffe9a8" o={0.6 * warm} />
        </World>
      </g>
    );
  }
  if (t < tara) {
    const v = knock(fly(t, [[then, 760, 520, 1.36], [wd(19, 'looks'), 900, 540, 1.16], [tara, 960, 540, 1.22]]), t, word, 22),
      on = pr(t, word, word + 0.08);
    return (
      <g>
        <Paint />
        <World id="hall" v={v}>
          <Machine t={t} x={600} y={1010} s={1.1} mood={on ? 'proud' : 'squint'} lx={pr(t, then, wd(19, 'looks')) * 0.95} ly={-0.1} lean={8 * pr(t, wd(19, 'looks'), wd(19, 'her'))} lamp={on} needle={mix(-0.5, 1, pr(t, wd(19, 'says'), word))} beam={0} lit={10} medal={1} arms={['hips', on ? 'point' : 'hips']} word={undefined} />
          <Kid t={t} id="grandmother" x={1330} y={1070} gh={860} flip mood={on ? 'shock' : 'happy2'} lx={0.8} />
        </World>
        <Bubble t={t} a={word} x={960} y={190} w={430} h={190} dir={-1}>
          <Txt x={0} y={36} s={104} c={FAKE}>
            Fake.
          </Txt>
        </Bubble>
      </g>
    );
  }
  if (t < how) {
    const v = fly(t, [[tara, 960, 500, 1.3], [how, 960, 480, 1.42]]),
      a = wd(19, 'even') - 0.1,
      u = Math.max(0, t - a);
    return (
      <g>
        <Paint />
        <World id="hall" v={v}>
          <Kid t={t} id="tarahold" x={960} y={1200} gh={940} mood={u > 0 ? 'laugh' : 'calm'} lx={u > 0 ? 0 : 0.8} />
          {u > 0 && u < 1.5 && (
            <g transform={`translate(${1080 + u * 330} ${560 - u * 620 + u * u * 640}) rotate(${u * 420})`} stroke={LINE} strokeLinejoin="round">
              <path d="M-44 -30L-14 -52L20 -42L50 -20L40 16L52 40L8 54L-30 44L-54 14Z" fill="#fffdf4" strokeWidth={6} />
              <path d="M-14 -52L-4 -14L-54 14M-4 -14L40 16M-4 -14L8 54" fill="none" strokeWidth={4} />
            </g>
          )}
        </World>
        <Card t={t} a={tara + 0.1} b={a + 0.1} x={1420} y={330} w={420} h={260} r={5}>
          <Eq x={0} y={0} s={92} p={[...pFB, '?']} />
        </Card>
      </g>
    );
  }
  if (t < end) {
    const off = wd(19, 'fake') - 0.05,
      dn = pr(t, off - 0.6, off, eio),
      v = fly(t, [[how, 1330, 380, 1.6], [off - 0.5, 1300, 390, 1.55], [off + 0.1, 940, 560, 1.14], [end, 960, 540, 1.1]]);
    return (
      <g>
        <Paint />
        <World id="hall" v={v}>
          <Machine t={t} x={600 - dn * 60} y={1010} s={1.1 - dn * 0.3} mood={dn > 0.3 ? 'shock' : 'proud'} lx={0.9} ly={-0.5 * dn} lean={-10 * dn} lamp={t > off ? 0 : 1 - dn * 0.3} needle={mix(1, -1, dn)} lit={10 - 9 * dn} arms={dn > 0.3 ? ['shrug', 'shrug'] : ['hips', 'point']} />
          <Stare t={t} x={1330} y={1070} gh={860} flip lx={0.95} />
        </World>
        <Pop t={t} a={off + 0.1} x={900} y={210} s={230} c={REAL} edge="#fff">
          0
        </Pop>
      </g>
    );
  }
  const v = fly(t, [[end, 960, 540, 1.16], [end + 1.6, 960, 540, 1.03], [234, 960, 540, 1.06]]);
  return (
    <g>
      <Paint />
      <World id="gallery" v={v}>
        <Confetti t={t} a={end + 0.1} x={960} y={420} n={150} v={1700} />
        <Portrait t={t} x={300} y={650} h={400} look={DUKELOOK} seed={2} mood="sly" hand="watch" lx={0.8} up={0.9} />
        <Portrait t={t} x={1620} y={650} h={400} look={ADMIRAL} seed={3} mood="joy" lx={-0.8} />
        <Portrait t={t} x={640} y={610} h={280} look={lookOf(M.alarms[12].i)} seed={14} mood="joy" />
        <Portrait t={t} x={1280} y={610} h={280} look={{bg: '#cfe3f4', skin: '#fff', coat: '#2f5a86', hair: '#6a3414', hat: 0, st: 3, neck: 1, frame: 'gGold'}} cat seed={4} mood="joy" up={0.9} />
        <GG t={t} x={960} y={660} h={470} f={{look: [0, 0.1], brow: 1, stache: 1 + 0.3 * sn(t, 0.8), mouth: 'smile'}} />
        <Kid t={t} id="grandmother" x={760} y={1090} gh={560} mood="laugh" lx={0.6} />
        <Kid t={t} id="tarahold" x={1010} y={1090} gh={580} mood="laugh" lx={-0.5} />
        <Kid t={t} id="directorproud" x={1290} y={1090} gh={600} mood="laugh" lx={-0.6} />
        <Machine t={t} x={470} y={1070} s={0.72} mood="joy" lit={9} arms={['down', 'up']} />
      </World>
      <Recap
        t={t}
        a={end + 1.7}
        rows={['Turn the question round: the answer can change.', 'Total probability: add up every road to the beep.', "Bayes: the road you ask about ÷ all the roads.", 'Here: 9 fakes in 108 beeps. That is 1 in 12.', 'Before you trust a beep, ask how common fakes are.']}
      />
    </g>
  );
};



export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#9fd3ee', 1160, 540]},
  {C: S2, from: [BEEP, 960, 470]},
  {C: S3, k: 'cut'},
  {C: S4, from: ['#ffe0d2', 1100, 540]},
  {C: S5, from: ['#bfe0ee', 960, 540]},
  {C: S6, from: ['#ffe9b0', 960, 760]},
  {C: S7, from: ['#f7c0ae', 1200, 560]},
  {C: S8, from: [FAKE, 500, 800]},
  {C: S9, from: ['#ffe0d2', 960, 700]},
  {C: S10, from: [REAL, 1500, 800]},
  {C: S11, from: ['#ffe9b0', 1600, 500]},
  {C: S12, from: ['#f7c0ae', 960, 600]},
  {C: S13, from: ['#bfe0ee', 960, 480]},
  {C: S14, k: 'dis'},
  {C: S15, from: ['#ffe9b0', 960, 330]},
  {C: S16, from: ['#ffd9a0', 960, 500]},
  {C: S17, k: 'zoom'},
  {C: S18, from: ['#bfe0ee', 960, 500]},
  {C: S19, from: ['#ffe9b0', 960, 400]},
];
