// One scene per line of script.txt. Turquoise cards = deposits, coral ribbons = loans (brief.md, section 13).
import React from 'react';
import {L, LE, Confetti, Glow, Motes, Pic, Pop, Poof, Rays, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {
  Actor, Arm, Avenue, BRASS, Bath, Book, Bundle, CORAL, CREAM, Card, CarBack, CarFront, CarSide, Cone, Counter, Cup, Curve, Day, Dog, Flat, Fountain, INK, LPlate, LuckyBox, NAVY, Note, Paint, PartyHat, Press, ROAD, Ribbon, RoadAhead, Rose, Sign, Snail, Stage, TEAL, Tray, Trumpet, basin, during, hold, hop, lin, onScreen, popIn, spot, type Mood,
} from './cast';

type T = {t: number};
/** a person on the way from x0 to x1: where, and how high the step is */
const stroll = (t: number, a: number, b: number, x0: number, x1: number, step = 0.42) => {
  const x = kf(t, [[a, x0], [b, x1]], lin),
    on = t > a && t < b ? 1 : 0;
  return {x, y: -Math.abs(Math.sin(((t - a) / step) * Math.PI)) * 16 * on, a: Math.sin(((t - a) / step) * Math.PI) * 1.6 * on};
};
/** notes walking in a line; the first one is ours when hero is set. dir 1 = to the right */
const March: React.FC<{t: number; a: number; x: number; y: number; n: number; gap?: number; s?: number; v?: number; dir?: number; hero?: boolean; cap?: boolean; seed?: number}> = ({t, a, x, y, n, gap = 130, s = 0.7, v = 260, dir = 1, hero, cap, seed = 0}) => (
  <g>
    {[...Array(n)].map((_, k) => {
      const i = n - 1 - k,
        X = x + dir * (Math.max(0, t - a) * v - i * gap);
      if (X < -160 || X > 2080) return null;
      return <Note key={i} t={t} x={X} y={y + (rnd(i + seed) - 0.5) * 10} s={s} go={t > a ? 1 : 0} pace={2.6} flip={dir < 0} face={!!hero && i === 0} cap={cap} tie={cap} seed={i + seed} />;
    })}
  </g>
);

/* 0  The same hundred-rupee note was put in the bank three times this week ... */
const S0: React.FC<T> = ({t}) => {
  const c1 = wd(0, 'By') - 0.1,
    c2 = wd(0, 'Nobody') - 0.12,
    c3 = wd(0, 'So') + 0.1,
    c4 = wd(0, 'getting') - 0.1;
  if (t < c1) {
    const NX = 1240,
      b = [wd(0, 'bank'), wd(0, 'times'), wd(0, 'week')],
      n = b.filter((q) => t > q).length;
    let v = fly(t, [[0, 760, 640, 1.45], [1.1, NX - 60, 620, 1.35], [wd(0, 'note') + 0.2, NX + 30, 640, 1.62], [b[0] - 0.4, 960, 560, 1.17], [c1, 960, 540, 1.1]]);
    b.forEach((q) => (v = knock(v, t, q, 16, 0.35)));
    const next = b.find((q) => t < q + 0.32) ?? 99,
      down = next === 99 ? 0 : kf(t, [[next - 0.24, 0], [next, 1], [next + 0.16, 1], [next + 0.32, 0]], eio),
      k = b.indexOf(next),
      up = k > 0 || (k === 0 && t > b[0] - 0.4) ? 1 - down : 0,
      x = kf(t, [[0, 260], [1.05, NX + 25], [1.35, NX]], eo);
    return (
      <g>
        <Paint />
        <Stage id="bank" v={v}>
          {b.map((q, i) => {
            const p = popIn(t, q + 0.02);
            return p > 0 ? (
              <g key={i} transform={`translate(${330 + i * 300} ${400 + sn(t, 2.6, i * 0.3) * 6}) rotate(${(i - 1) * 4}) scale(${p})`}>
                <rect x={-130} y={-78} width={260} height={156} rx={20} fill="url(#qCard)" stroke={INK} strokeWidth={5} />
                <Txt x={0} y={-34} s={25} c="#17555a">
                  DEPOSIT
                </Txt>
                <Txt x={0} y={52} s={92} c="#fff">
                  {String(i + 1)}
                </Txt>
              </g>
            ) : null;
          })}
          <Counter x0={-140} x1={2060} y={800} />
          <Note t={t} x={x} y={812 - up * 70} s={2.5} go={t < 1.15 ? 1 : 0} pace={3.4} mood={next !== 99 && t > b[0] - 0.4 ? 'wow' : 'happy'} a={t < 1.05 ? 5 : 0} lx={t < 1.2 ? 0.8 : 0} />
          {t > b[0] - 0.42 && t < b[2] + 0.4 && n < 4 && (
            <Arm x={NX} y={575 - up * 70 - (t > b[2] ? pr(t, b[2] + 0.05, b[2] + 0.35) * 700 : 0)} s={1.25} sleeve={['#f6cf4d', '#fdfdfb', '#f5b0b8'][k < 0 ? 2 : k]} skin={['#c98a5c', '#c17d4f', '#c4835a'][k < 0 ? 2 : k]} />
          )}
          {b.map((q, i) => (
            <Poof key={i} t={t} a={q} x={NX} y={812} r={105} n={8} c="#fffaf0" />
          ))}
        </Stage>
        {t > wd(0, 'note') - 0.1 && t < b[0] - 0.35 && <Sparks t={t} n={9} x={1010} y={500} w={420} h={260} r={20} />}
      </g>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 960, 560, 1.12], [c2, 960, 540, 1.04]]),
      w = [wd(0, 'three', 2), wd(0, 'different'), wd(0, 'people')];
    const P = (i: number, x: number, id: any, s: number, mood: Mood, lx: number) => {
      const p = pr(t, w[i] - 0.45, w[i] - 0.05, eo);
      return <Actor t={t} id={id} x={x} y={1130 + (1 - p) * 700} s={s} mood={mood} lx={lx} ly={0.6} shade={false} />;
    };
    const [nx, ny, air] = hop(t, [[w[0] - 0.1, 610, 800], [w[1] - 0.05, 970, 800, 130], [w[2] - 0.05, 1330, 800, 130], [c2, 1330, 800]]);
    return (
      <g>
        <Paint />
        <Stage id="bank" v={v}>
          {P(0, 430, 'girlnote', 0.62, 'laugh', 0.8)}
          {P(1, 1010, 'musicowner', 0.62, 'laugh', 0)}
          {P(2, 1530, 'bathowner', 0.62, 'smile', -0.8)}
          <Counter x0={-140} x1={2060} y={790} />
          <Note t={t} x={nx} y={ny + 6} s={1.7} go={air} mood="happy" lx={0.6} />
        </Stage>
      </g>
    );
  }
  if (t < c3) {
    const st = wd(0, 'stole'),
      v = fly(t, [[c2, 960, 560, 1.15], [c3, 960, 560, 1.3]]),
      p = popIn(t, st - 0.15, 0.3);
    return (
      <g>
        <Paint />
        <Stage id="bank_blur" v={v}>
          <Counter x0={-140} x1={2060} y={820} />
          <g transform={`translate(960 836) rotate(${sn(t, 0.8) * 2})`}>
            {[-1, 1].map((d) => (
              <g key={d} transform={`translate(${d * 214} -190) scale(${d * p} ${p}) rotate(${10 + sn(t, 0.9) * 6})`}>
                <path d="M-14 -34Q56 -30 74 14Q84 62 44 78Q0 78 -14 34Z" fill="#fffaf0" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
                <path d="M14 -10Q30 18 26 48M36 0Q50 20 48 44" stroke="#d8c9b4" strokeWidth={5} fill="none" strokeLinecap="round" />
              </g>
            ))}
            <Note t={t} x={0} y={0} s={3.1} mood={t > st - 0.1 ? 'sad' : 'wow'} lx={0} />
          </g>
        </Stage>
      </g>
    );
  }
  if (t < c4) {
    // under a borrowed lemon tree
    const v = fly(t, [[c3, 1360, 700, 1.7], [c4, 1500, 700, 1.75]]),
      x = kf(t, [[c3, 1130], [wd(0, 'it', 2), 1270], [wd(0, 'keep') - 0.05, 1270], [c4 + 0.2, 1620]], lin),
      go = t > wd(0, 'it', 2) && t < wd(0, 'keep') - 0.05 ? 0 : 0.8;
    return (
      <g>
        <Paint />
        <Stage id="bank" v={v}>
          <g transform="translate(1660 966)">
            <path d="M-120 0H140L160 26H-150Z" fill="#d8756a" stroke={INK} strokeWidth={4} />
            <Txt x={0} y={20} s={20} c="#fff">
              GOODBYE
            </Txt>
          </g>
          <Note t={t} x={x} y={970} s={1.35} go={go} pace={2.8} mood="sly" lx={go ? 0.9 : sn(t, 0.55) > 0 ? 1 : -1} />
          <g transform={`translate(${x} ${838 - Math.abs(Math.sin(t * 9)) * 6 * go}) rotate(${sn(t, 0.7) * 3 * go})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round">
            <path d="M-46 -58H46L36 0H-36Z" fill="#cf7a52" />
            <rect x={-54} y={-74} width={108} height={22} rx={8} fill="#dd8c63" />
            <path d="M0 -74V-150" stroke="#8a5a34" strokeWidth={13} />
            <path d="M-86 -160Q-112 -214 -62 -240Q-44 -296 10 -284Q66 -290 76 -236Q116 -210 88 -164Q50 -126 0 -142Q-52 -126 -86 -160Z" fill="#7fb556" />
            {[[-50, -190], [22, -232], [54, -176], [-8, -168]].map(([a, b], i) => (
              <ellipse key={i} cx={a} cy={b} rx={17} ry={14} fill="#ffd84a" transform={`rotate(${i * 40} ${a} ${b})`} strokeWidth={3.5} />
            ))}
          </g>
        </Stage>
      </g>
    );
  }
  const e = L(1),
    v = fly(t, [[c4, 960, 640, 1.25], [c4 + 0.5, 960, 560, 1.05], [e, 960, 540, 1.03]]),
    roll = (t - c4) * 520;
  return (
    <g>
      <Paint />
      <Avenue v={v} x={roll}>
        <Note t={t} x={kf(t, [[c4, 420], [e + 0.4, 1180]], lin)} y={1000} s={2.3} go={1.25} pace={3.4} a={7} mood="happy" lx={0.9} />
        {[0, 1, 2].map((i) => (
          <Poof key={i} t={t} a={c4 + 0.1 + i * 0.35} x={420 + i * 160} y={1000} r={70} n={6} c="#f4ead8" />
        ))}
      </Avenue>
      <Pop t={t} a={c4 + 0.1} x={960} y={190} s={112} c="#fff" edge={NAVY}>
        ONE DEPOSIT
      </Pop>
      <Pop t={t} a={wd(0, 'out') + 0.15} x={960} y={330} s={132} c="#ffd23a" edge={NAVY}>
        FIVE DEPOSITS?
      </Pop>
    </g>
  );
};

/* 1  Monday. She is eighteen, and she puts her savings in the bank ... */
const S1: React.FC<T> = ({t}) => {
  const c1 = wd(1, 'ten') - 0.12,
    c2 = wd(1, 'She', 3) - 0.1,
    put = wd(1, 'puts');
  if (t < c1) {
    const w = stroll(t, L(1) - 0.4, put - 0.1, 60, 700),
      v = fly(t, [[L(1) - 0.4, 960, 500, 1.04], [wd(1, 'eighteen'), 780, 640, 1.18], [put, 900, 660, 1.2], [c1, 1090, 600, 1.5]]),
      land = wd(1, 'bank'),
      hand = spot('girlnote', w.x, 1030 + w.y, 0.5, 716, 70);
    const [bx, by] = hop(t, [[land - 0.55, hand[0], hand[1]], [land - 0.05, 1130, 742, 140], [land, 1130, 742]]);
    const held = t < land - 0.55;
    return (
      <g>
        <Paint />
        <Stage id="bank" v={knock(v, t, land - 0.05, 10, 0.3)}>
          <Actor t={t} id="managershare" x={1500} y={1040} s={0.5} mood={t > land ? 'smile' : 'calm'} lx={-0.8} ly={0.3} shade={false} />
          <Counter x0={1010} x1={2050} y={742} h={330} />
          <g transform={held ? `rotate(-12 ${hand[0]} ${hand[1]})` : undefined}>
            <Bundle x={held ? hand[0] : bx} y={held ? hand[1] + 6 : by} w={130} n={8} />
          </g>
          <Actor t={t} id="girlnote" x={w.x} y={1030 + w.y} a={w.a} s={0.5} mood={t < land ? 'laugh' : 'smile'} lx={0.7} />
          <Poof t={t} a={land - 0.05} x={1130} y={742} r={80} n={8} c="#fffaf0" />
        </Stage>
        <Day t={t} a={wd(1, 'Monday') - 0.1}>
          MONDAY
        </Day>
      </g>
    );
  }
  if (t < c2) {
    const h = wd(1, 'hundreds'),
      print = pr(t, c1 + 0.05, wd(1, 'rupees') + 0.1, eio),
      v = fly(t, [[c1, 960, 560, 1.1], [h, 960, 540, 1.04], [c2, 960, 540, 1.1]]);
    return (
      <g>
        <Paint />
        <Stage id="bank_blur" v={v}>
          {/* the card comes out of a slot in the wall */}
          <clipPath id="slot1">
            <rect x={500} y={150} width={920} height={500} />
          </clipPath>
          <g clipPath="url(#slot1)">
            <Card x={960} y={-40 + print * 370} s={1.5} name="TARA" sum="₹10,000" />
          </g>
          <rect x={650} y={128} width={620} height={44} rx={22} fill="url(#qBrass)" stroke={INK} strokeWidth={5} />
          <rect x={690} y={146} width={540} height={10} rx={5} fill={INK} />
          <Counter x0={-140} x1={2060} y={880} />
          {[...Array(20)].map((_, i) => {
            const p = pr(t, h - 0.7 + i * 0.03, h - 0.25 + i * 0.03, eo),
              q = (i - 9.5) / 9.5,
              x = 960 + q * 640 * p,
              y = 850 - Math.cos(q * 1.35 * p) * 78 + 20,
              hero = i === 12;
            return hero ? null : (
              <Flat key={i} x={x} y={y + 14} w={150} a={-90 + q * 24 * p + 90} />
            );
          })}
          <Note t={t} x={960 + 0.263 * 640 * pr(t, h - 0.34, h + 0.1, eo)} y={880 - popIn(t, h) * 76} s={1.2 + 0.35 * cl(popIn(t, h))} mood="happy" legs={false} wave={popIn(t, h)} lx={0} />
        </Stage>
        <Pop t={t} a={h} x={420} y={650} s={76} c="#fff" edge={NAVY}>
          100 × ₹100
        </Pop>
        <Sign x={1690} y={1020} size={26} s={popIn(t, c1 + 0.3)}>
          made-up numbers
        </Sign>
      </g>
    );
  }
  const lu = wd(1, 'lunch'),
    x = kf(t, [[c2, 330], [lu, 900], [lu + 0.2, 930]], lin),
    stop = t > lu + 0.05,
    bob = stop ? 0 : Math.abs(Math.sin((t - c2) * 7)) * 18,
    v = fly(t, [[c2, 760, 620, 1.14], [wd(1, 'grown'), 860, 600, 1.12], [lu, 900, 600, 1.12], [lu + 0.4, 940, 500, 1.5], [L(2), 940, 500, 1.55]]),
    roll = Math.min(t, lu) - c2;
  return (
    <g>
      <Paint />
      <Avenue v={knock(v, t, lu + 0.05, 12)} x={roll * 260 + 500}>
        <Actor t={t} id={stop ? 'girlshock' : 'girlnote'} x={x} y={1000 - bob} s={0.54} a={stop ? -3 * Math.exp(-(t - lu) * 3) : -2} mood={stop ? 'shock' : 'proud'} lx={stop ? 0 : 0.7} />
        {!stop && t > wd(1, 'grown') - 0.1 && (
          <g transform={`translate(${x + 60} ${1000 - bob - 712}) scale(${popIn(t, wd(1, 'grown') - 0.1)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
            {/* how grown up she feels */}
            <path d="M-66 30L-80 -40L-36 -6L0 -62L36 -6L80 -40L66 30Z" fill="url(#qBrass)" />
            {[-80, 0, 80].map((d) => <circle key={d} cx={d} cy={d ? -46 : -70} r={10} fill="#ef6f63" />)}
          </g>
        )}
        {stop && (
          <g transform={`translate(${x + 60} ${kf(t, [[lu + 0.05, 250], [lu + 0.6, 960]], ei)}) rotate(${(t - lu) * 200})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={1 - pr(t, lu + 0.55, lu + 0.7)}>
            <path d="M-66 30L-80 -40L-36 -6L0 -62L36 -6L80 -40L66 30Z" fill="url(#qBrass)" />
          </g>
        )}
      </Avenue>
      <Day t={t} a={c2 - 1}>
        MONDAY
      </Day>
    </g>
  );
};

/** her number, 230908, and on her birthday each pair of figures gets a hat */
const Birthday: React.FC<{t: number; x: number; y: number; a: number; big: number}> = ({t, x, y, a, big}) => {
  const sp = pr(t, a - 0.1, a + 0.25, eo);
  return big <= 0 ? null : (
    <g>
      {['23', '09', '08'].map((d, i) => (
        <g key={d} transform={`translate(${x + (i - 1) * (202 + sp * 50) * big} ${y - Math.max(0, Math.sin(cl((t - a - i * 0.08) / 0.45) * Math.PI)) * 60}) scale(${big}) rotate(${sp * (i - 1) * 5})`}>
          {sp > 0 && (
            <g transform={`scale(${sp})`}>
              <rect x={-112} y={-104} width={224} height={170} rx={26} fill="#fffdf4" stroke={INK} strokeWidth={6} />
              <PartyHat x={0} y={-100} s={1.15} c={[TEAL, CORAL, '#8f7fd6'][i]} a={(i - 1) * 9} />
            </g>
          )}
          <text textAnchor="middle" y={36} fontSize={158} fontWeight={800} fontFamily={fontFamily} fill="#c23f45" stroke="#fff" strokeWidth={12} paintOrder="stroke">
            {d}
          </text>
        </g>
      ))}
    </g>
  );
};

/* 2  One of those notes was her lucky note. Its number is her birthday ... */
const S2: React.FC<T> = ({t}) => {
  const c1 = wd(2, 'And') - 0.1;
  if (t < c1) {
    const nu = wd(2, 'number'),
      bi = wd(2, 'birthday'),
      p = popIn(t, wd(2, 'One') - 0.1, 0.5),
      v = fly(t, [[L(2) - 0.4, 860, 560, 1.08], [wd(2, 'lucky'), 900, 480, 1.22], [nu - 0.25, 960, 470, 1.25], [nu + 0.15, 980, 460, 1.4], [c1, 980, 460, 1.46]]),
      big = pr(t, nu - 0.2, nu + 0.15, eo);
    return (
      <g>
        <Paint />
        <Stage id="room" v={v}>
          <Glow x={960} y={400} r={620} c="#fff3b0" o={0.75 * cl(p)} />
          <Rays x={960} y={400} n={14} r={620} c="#ffe08a" o={0.4 * cl(p)} a={t * 9} w={9} />
          <g transform={`translate(960 ${400 + sn(t, 2.8) * 8}) scale(${p * (1 - big * 0.42)}) translate(0 ${-big * 330})`}>
            <Note t={t} x={0} y={260} s={3.6} legs={false} mood="happy" lx={-0.4} />
          </g>
          <Birthday t={t} x={960} y={560} a={bi} big={big} />
          <Actor t={t} id="girllean" x={330} y={1040} s={0.52} mood={t > nu ? 'smile' : 'worry'} lx={0.9} ly={-0.8} />
          <Confetti t={t} a={bi} x={960} y={520} n={26} v={760} life={1.3} />
        </Stage>
      </g>
    );
  }
  const fr = wd(2, 'Friday'),
    ag = wd(2, 'Again'),
    te = wd(2, 'test'),
    bump = wd(2, 'driving') + 0.1,
    jump = kf(t, [[bump, 0], [bump + 0.12, -34], [bump + 0.3, 0]], eio),
    pop = kf(t, [[c1, 760], [fr, -40], [fr + 0.16, 0]], eo);
  const paper = (a: number, x: number, r: number, bad: boolean) => {
    const p = pr(t, a, a + 0.35, eo);
    return p > 0 ? (
      <g transform={`translate(${x * p} ${-380 - p * 190 - Math.sin(p * Math.PI) * 170}) rotate(${r * p + (1 - p) * 200}) scale(${0.4 + 0.75 * p})`} strokeLinejoin="round">
        <rect x={-96} y={-124} width={192} height={248} rx={10} fill="#fffdf4" stroke={INK} strokeWidth={6} />
        <Txt x={0} y={-74} s={30} c={NAVY}>
          TEST
        </Txt>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M-66 ${-44 + i * 24}H66`} stroke="#c9d6da" strokeWidth={8} strokeLinecap="round" />
        ))}
        {bad ? <path d="M-42 24L42 98M42 24L-42 98" stroke="#e02f2f" strokeWidth={20} strokeLinecap="round" /> : <circle cy={62} r={36} fill="none" stroke="#c9d6da" strokeWidth={8} strokeDasharray="16 12" />}
      </g>
    ) : null;
  };
  const v = kf(t, [[c1, 0.86], [fr + 0.2, 0.9], [L(3), 1.02]]);
  return (
    <g>
      <Paint />
      <g transform={`translate(960 620) scale(${v}) translate(-960 -620)`}>
        <g transform="translate(960 560) scale(1.16) translate(-960 -560)">
          <RoadAhead move={-(t - c1) * 5} z={1.12 - (t - c1) * 0.02} />
        </g>
        <CarFront t={t} x={1180} y={1010 + pop} s={1.02} bump={jump} girl={{mood: t > ag ? 'worry' : 'focus', lx: t > te ? 0.2 : 0, ly: t > te ? 0.8 : 0}} teacher={{mood: 'smile', lx: -0.5, ly: t > te ? 0.7 : 0}} cup={during(t, bump - 0.35, bump + 0.6, 0.2)} steer={sn(t, 0.7) * 5}>
          {paper(te, -930, -8, true)}
          {paper(ag, -720, 5, true)}
          {paper(ag + 0.45, -520, -4, false)}
        </CarFront>
      </g>
      <Day t={t} a={wd(2, 'on') - 0.05}>
        FRIDAY
      </Day>
    </g>
  );
};

/* 3  No problem. The bank has a box with her name on it. You thought so too, didn't you? */
const S3: React.FC<T> = ({t}) => {
  const c1 = wd(3, 'it') - 0.1,
    bx = wd(3, 'box'),
    na = wd(3, 'name');
  if (t < c1) {
    const v = fly(t, [[L(3) - 0.4, 960, 700, 1.05], [bx - 0.3, 960, 420, 1.1], [bx + 0.1, 1000, 440, 1.16], [na, 1180, 520, 1.5], [c1, 1200, 520, 1.6]]),
      w = stroll(t, L(3) - 0.4, bx - 0.1, 240, 900);
    return (
      <g>
        <Paint />
        <Stage id="boxes" v={v}>
          {[...Array(26)].map((_, i) => {
            const q = ((t * 0.9 + rnd(i)) % 1) * Math.PI;
            return <Glow key={i} x={125 + Math.floor(rnd(i * 5.1) * 17) * 97} y={215 + Math.floor(rnd(i * 2.7) * 7) * 94} r={62} c="#fff3b0" o={Math.sin(q) * 0.9} />;
          })}
          <Actor t={t} id="girllean" x={w.x} y={1030 + w.y} a={w.a} s={0.52} mood="smile" lx={0.8} ly={0.2} />
          {t > na - 0.1 && (
            <g>
              <Glow x={1190} y={500} r={190} c="#fff0a8" o={0.9} />
              <g transform={`translate(1190 500) scale(${popIn(t, na - 0.08)})`}>
                <rect x={-58} y={-26} width={116} height={52} rx={8} fill="#fffdf4" stroke={INK} strokeWidth={4} />
                <Txt x={0} y={13} s={34} c={NAVY}>
                  TARA
                </Txt>
              </g>
            </g>
          )}
        </Stage>
      </g>
    );
  }
  const you = wd(3, 'You'),
    end = wd(3, 'you', 2),
    v = fly(t, [[c1, 760, 520, 1.2], [you - 0.1, 760, 520, 1.3], [you + 0.5, 960, 520, 1.05], [L(4), 1000, 520, 1.1]]),
    rub = Math.sin(t * 11) * 70;
  return (
    <g>
      <Paint />
      <Stage id="boxes_lit" v={v}>
        <Glow x={640} y={500} r={520} c="#ffe89a" o={0.8 * pr(t, c1, c1 + 0.4)} />
        <LuckyBox t={t} x={640} y={520} s={1.45} open={pr(t, c1 + 0.05, c1 + 0.45, eo)} note="sit" />
        <LuckyBox t={t} x={1340} y={520} s={1.45} open={0} name={t > end - 0.05 ? 'YOU' : ''} />
        {t < end + 0.1 && (
          <g transform={`translate(${1340 + rub} ${712 + Math.cos(t * 11) * 12}) rotate(${Math.sin(t * 11) * 10})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M-64 -22Q-30 -52 0 -34Q40 -54 66 -20Q74 26 40 38Q0 24 -40 40Q-76 20 -64 -22Z" fill="#8fe0d8" />
            <path d="M-30 -14Q-14 4 -24 22M20 -18Q30 2 18 20" fill="none" strokeWidth={4} opacity={0.6} />
          </g>
        )}
        {t > end - 0.05 && <Sparks t={t} n={12} x={1130} y={620} w={420} h={190} r={24} />}
      </Stage>
    </g>
  );
};

/* 4  "There is no box," says the manager ... A deposit is a promise, not a box. */
const S4: React.FC<T> = ({t}) => {
  const no = wd(4, 'no') - 0.05,
    c1 = wd(4, 'We') - 0.1,
    c2 = wd(4, 'A') - 0.1;
  if (t < c1) {
    const q = 1 - pr(t, no, no + 0.75, eio),
      v = fly(t, [[L(4) - 0.4, 960, 540, 1.04], [wd(4, 'says'), 960, 540, 1.06], [wd(4, 'manager'), 1300, 480, 1.4], [c1, 1310, 470, 1.45]]),
      N = 16,
      w = 2112 / N;
    return (
      <g>
        <Paint />
        <Stage id="bank" v={v}>
          <Actor t={t} id="managerpalms" x={1330} y={1050} s={0.5} mood={t > c1 - 0.6 ? 'smile' : 'calm'} lx={-0.6} shade={false} />
          <Counter x0={960} x1={2050} y={750} h={330} />
          <Actor t={t} id="girlshock" x={620} y={1040} s={0.52} a={sn(t, 0.5) * 1.2} mood="shock" lx={t > wd(4, 'says') ? 0.9 : 0} />
        </Stage>
        {q > 0.01 && (
          <g>
            {[...Array(N)].map((_, i) => (
              <g key={i} transform={`translate(${-96 + i * w * q} 0) skewY(${(i % 2 ? -1 : 1) * (1 - q) * 14}) scale(${q} 1)`}>
                <clipPath id={`fan${i}`}>
                  <rect x={0} y={-60} width={w + 1} height={1200} />
                </clipPath>
                <g clipPath={`url(#fan${i})`}>
                  <Pic id="boxes_lit" x={-i * w} y={-54} w={2112} />
                  <rect x={0} y={-60} width={w + 1} height={1200} fill={i % 2 ? '#5a4636' : '#fff'} opacity={(1 - q) * 0.28} />
                </g>
              </g>
            ))}
          </g>
        )}
      </g>
    );
  }
  const st = wd(4, 'promise'),
    bo = wd(4, 'not', 2),
    walk = wd(4, 'notes') - 0.75;
  if (t < c2) {
    const p = pr(t, c1, c1 + 0.45, eo),
      v = fly(t, [[c1, 960, 560, 1.03], [wd(4, 'rupees'), 960, 540, 1.12], [walk, 960, 560, 1.12], [c2, 960, 580, 1.05]]);
    return (
      <g>
        <Paint />
        <Stage id="bank_blur" v={v}>
          <Counter x0={-140} x1={2060} y={900} />
          <March t={t} a={walk - 1.2} x={-40} y={908} n={14} s={1.02} gap={212} v={640} hero cap />
          <Glow x={960} y={450} r={560} c="#d9fffb" o={0.7} />
          <g transform={`translate(960 ${460 + sn(t, 3) * 6}) scale(${1 - 0.6 * (1 - p)} 1)`}>
            <Card x={0} y={0} s={2.35} name="TARA" sum="₹10,000" top="THE BANK OWES" a={sn(t, 4) * 1} />
          </g>
        </Stage>
      </g>
    );
  }
  const v = knock(fly(t, [[c2, 960, 540, 1.05], [st, 960, 540, 1.12], [bo, 1040, 580, 1.04], [L(5), 1200, 620, 1.12]]), t, st + 0.02, 24),
    d = pr(t, bo + 0.05, bo + 1.05, lin),
    p = kf(t, [[st - 0.22, 0], [st, 1]], ei),
    shut = pr(t, bo + 1.05, bo + 1.4, eio);
  return (
    <g>
      <Paint />
      <Stage id="bank" v={v}>
        <Card x={760} y={400} s={1.9} name="TARA" sum="₹10,000" top="THE BANK OWES" />
        {p > 0 && (
          <g transform={`translate(780 650) rotate(-5) scale(${3 - 2 * p})`} opacity={p}>
            <rect x={-440} y={-66} width={880} height={132} rx={22} fill="#fffdf4" stroke="#e2574d" strokeWidth={12} />
            <Txt x={0} y={25} s={72} c="#d3423d">
              DEPOSIT = A PROMISE
            </Txt>
          </g>
        )}
        {/* the last little box lets itself out */}
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d="M1530 1010V800Q1530 720 1610 720Q1690 720 1690 800V1010Z" fill="#fff6d8" />
        </g>
        <clipPath id="boxOut">
          <path d="M-100 0H1690V1080H-100Z" />
        </clipPath>
        <g clipPath="url(#boxOut)">
          <g transform={`translate(${mix(1130, 1770, d)} ${914 - Math.abs(Math.sin(d * 16)) * 12})`}>
            {[-1, 1].map((k) => (
              <path key={k} d={`M${k * 30} 60L${k * 30 + Math.sin(d * 16 + (k > 0 ? 3.14 : 0)) * 26} 98h18`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            <LuckyBox t={t} x={0} y={0} s={0.42} open={0} />
            {[-20, 20].map((k) => (
              <g key={k}>
                <circle cx={k} cy={-20} r={13} fill="#fff" stroke={INK} strokeWidth={3} />
                <circle cx={k + 5} cy={-18} r={6} fill={INK} />
              </g>
            ))}
          </g>
        </g>
        <g transform={`translate(1690 0) scale(${-(0.18 + 0.82 * shut)} 1)`}>
          <path d="M0 1010V800Q0 720 80 720Q160 720 160 800V1010Z" fill="url(#qCard)" stroke={INK} strokeWidth={5} />
          <circle cx={128} cy={880} r={9} fill="url(#qBrass)" stroke={INK} strokeWidth={3} />
        </g>
      </Stage>
    </g>
  );
};

/* 5  And her notes? Out at work ... so the bank keeps a part, its reserves, and lends the rest. */
const S5: React.FC<T> = ({t}) => {
  const wo = wd(5, 'work'),
    c1 = wd(5, 'Not') - 0.08,
    c2 = wd(5, 'so') - 0.05;
  if (t < c1) {
    const v = fly(t, [[L(5) - 0.4, 560, 620, 1.35], [wd(5, 'Out'), 760, 620, 1.35], [c1, 1240, 620, 1.3]]);
    return (
      <g>
        <Paint />
        <Stage id="bank" v={v}>
          <Counter x0={-140} x1={2060} y={820} />
          {[...Array(9)].map((_, i) => {
            const a = wo - 0.55 + i * 0.09,
              p = pr(t, a, a + 0.25, ei),
              x = 250 + i * 190,
              jump = Math.max(0, Math.sin(cl((t - a - 0.2) / 0.35) * Math.PI)) * 30;
            return (
              <g key={i}>
                <Note t={t} x={x} y={832} up={jump} s={1.08} face={i === 4} mood="happy" seed={i} go={t > wo + 0.35 ? 0.4 : 0} cap={p >= 1} tie={p >= 1} />
                {p > 0 && p < 1 && (
                  <g transform={`translate(${x + (i === 4 ? 26 : 0)} ${mix(180, 712, p)}) rotate(${(1 - p) * 50})`} stroke={INK} strokeWidth={3}>
                    <path d="M-26 3Q-24 -24 2 -24Q26 -23 27 3Z" fill="url(#qCard)" />
                    <rect x={13} y={-3} width={34} height={9} rx={4} fill={TEAL} />
                  </g>
                )}
              </g>
            );
          })}
        </Stage>
      </g>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 960, 560, 1.12], [c2, 960, 590, 1.05]]),
      H: [number, string, string][] = [[330, '#9d8bd8', '#c98a5c'], [640, '#f5b0b8', '#c4835a'], [960, '#7fc0dd', '#b97748'], [1280, '#fdfdfb', '#c17d4f'], [1590, '#f0b35a', '#c98a5c']],
      gi = pr(t, wd(5, 'back'), wd(5, 'same'), eio);
    return (
      <g>
        <Paint />
        <Stage id="bank" v={v}>
          <Actor t={t} id="managershare" x={1090} y={1130} s={0.6} mood="smile" lx={-0.6} ly={0.5} shade={false} />
          <Counter x0={-140} x1={2060} y={800} />
          {H.map(([x, c, k], i) => {
            const p = pr(t, c1 + 0.05 + i * 0.12, c1 + 0.45 + i * 0.12, eo),
              one = i === 2,
              wave = one ? 0 : Math.sin(t * 9 + i * 1.7) * 13;
            return (
              <g key={i} transform={`rotate(${wave} ${x} 1150)`}>
                <Arm x={x} y={mix(1300, one ? 760 : 660 + (i % 2) * 40, p)} a={180} s={1.05} sleeve={c} skin={k} open={!one}>
                  {one && gi > 0.98 && (
                    <g transform="rotate(180)">
                      <Note t={t} x={0} y={52} s={0.95} legs={false} face={false} />
                    </g>
                  )}
                </Arm>
              </g>
            );
          })}
          {gi > 0 && gi <= 0.98 && <Note t={t} x={mix(930, 960, gi)} y={mix(700, 804, gi) - Math.sin(gi * Math.PI) * 110} s={0.98} legs={false} face={false} />}
        </Stage>
        <Pop t={t} a={wd(5, 'same')} x={960} y={150} s={84} c="#fff" edge={NAVY}>
          not all on one day
        </Pop>
      </g>
    );
  }
  const ke = wd(5, 'keeps'),
    re = wd(5, 'reserves'),
    le = wd(5, 'lends'),
    v = fly(t, [[c2, 1180, 560, 1.4], [re + 0.2, 1200, 600, 1.45], [le - 0.2, 1160, 590, 1.35], [le + 0.5, 960, 560, 1.08], [L(6), 900, 550, 1.05]]);
  return (
    <g>
      <Paint />
      <Stage id="bank" v={v}>
        <Actor t={t} id="managershare" x={1230} y={1150 - pr(t, c2, c2 + 0.35, eo) * 40} s={0.62} mood="smile" lx={t > le ? -1 : 0} ly={t > le ? 0 : 0.9} shade={false} />
        <Counter x0={-140} x1={2060} y={800} />
        <Tray x={1300} y={832} s={1.15} n={t > ke ? 6 : 4 + 2 * pr(t, c2, ke)} word={pr(t, re, re + 0.5)} />
        {t > re && t < re + 0.7 && <Sparks t={t} n={8} x={1080} y={760} w={440} h={80} r={20} />}
        <March t={t} a={le} x={470} y={812} n={4} gap={168} s={0.98} v={300} dir={-1} hero cap />
        {/* this one stays: its cap comes off again */}
        <Note t={t} x={1680} y={812} s={0.98} mood="tired" face={false} tie />
        <g transform={`translate(${1680 + 40 * pr(t, le, le + 0.5)} ${698 + pr(t, le, le + 0.6, ei) * 96}) rotate(${pr(t, le, le + 0.6) * 24})`} stroke={INK} strokeWidth={3}>
          <path d="M-26 3Q-24 -24 2 -24Q26 -23 27 3Z" fill="url(#qCard)" />
          <rect x={13} y={-3} width={34} height={9} rx={4} fill={TEAL} />
        </g>
      </Stage>
      <Pop t={t} a={le} x={420} y={250} s={92} c="#ff8a7c" edge="#fff">
        lent out
      </Pop>
    </g>
  );
};

/* 6  The central bank sets the smallest part it must keep: the cash reserve ratio ... */
const S6: React.FC<T> = ({t}) => {
  const c1 = wd(6, 'In') - 0.1,
    ce = wd(6, 'central');
  if (t < c1) {
    const d = kf(t, [[ce - 0.1, 0], [wd(6, 'sets'), 1]], eio),
      sm = wd(6, 'smallest'),
      cash = wd(6, 'cash'),
      Y = 800 - 24,
      n = kf(t, [[sm, 2], [wd(6, 'keep') + 0.1, 8]]),
      v = fly(t, [[L(6) - 0.4, 1000, 560, 1.1], [sm, 1060, 600, 1.25], [cash - 0.2, 1040, 590, 1.25], [c1, 1000, 560, 1.12]]);
    return (
      <g>
        <Paint />
        <Stage id="terrace" v={v}>
          <Counter x0={-140} x1={2060} y={800} />
          <Tray x={1080} y={832} s={1.5} n={n} />
          <g transform={`translate(${620 + sn(t, 5) * 4} ${-900 + d * 900})`} strokeLinejoin="round">
            <ellipse cx={0} cy={812} rx={130} ry={14} fill="#5a4636" opacity={0.25 * d} />
            <rect x={-112} y={-300} width={224} height={1112} rx={22} fill="url(#qBrassH)" stroke={INK} strokeWidth={6} />
            {[...Array(20)].map((_, i) => (
              <path key={i} d={`M112 ${790 - i * 34}h${i % 5 ? -34 : -62}`} stroke={INK} strokeWidth={i % 5 ? 4 : 7} />
            ))}
            {[-1, 1].map((k) => (
              <g key={k}>
                <ellipse cx={-28 + k * 34} cy={300} rx={17} ry={19} fill="#fffdf8" stroke={INK} strokeWidth={4} />
                <circle cx={-28 + k * 34 + 6} cy={t > sm ? 307 : 301} r={9} fill={INK} />
                <path d={`M${-28 + k * 34 - 19} 290q19 -16 38 0`} stroke={INK} strokeWidth={6} fill="#e8b94f" />
              </g>
            ))}
            <path d="M-46 352Q-28 362 -10 352" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
            <g transform="translate(-28 560) rotate(-90)">
              <Txt x={0} y={14} s={42} c="#6d430c">
                CENTRAL BANK
              </Txt>
            </g>
          </g>
          {t > sm && (
            <g opacity={pr(t, sm, sm + 0.3)}>
              <path d={`M740 ${Y - 60}H1430`} stroke="#e2574d" strokeWidth={9} strokeDasharray="26 16" strokeLinecap="round" />
              <Sign x={1590} y={Y - 60} size={36} fg="#c23f45">
                AT LEAST THIS
              </Sign>
            </g>
          )}
        </Stage>
        <Pop t={t} a={cash} x={1130} y={210} s={92} c="#fff" edge={NAVY}>
          cash reserve ratio
        </Pop>
      </g>
    );
  }
  // a hundred notes on the marble: five rows of twenty
  const tw = wd(6, 'twenty'),
    ro = wd(6, 'round'),
    two = wd(6, 'Two'),
    st = wd(6, 'stay'),
    ei8 = wd(6, 'Eight'),
    out = wd(6, 'out'),
    v = fly(t, [[c1, 960, 560, 1.18], [tw, 960, 540, 1.03], [L(7), 960, 540, 1.05]]),
    sit = pr(t, two, st + 0.1, eio),
    go = pr(t, ei8 + 0.1, L(7) + 0.5, (x) => x * x);
  return (
    <g>
      <Paint />
      <Stage id="bank_blur" v={v}>
        <rect x={60} y={222} width={1800} height={650} rx={30} fill="#5a4636" opacity={0.2} />
        <rect x={50} y={208} width={1820} height={650} rx={30} fill="url(#qMarble)" stroke={INK} strokeWidth={6} />
        <path d="M120 300Q420 260 700 330M1100 800Q1400 740 1760 790M900 250Q1200 300 1500 240" stroke="#ddcfb6" strokeWidth={7} fill="none" strokeLinecap="round" />
        {[...Array(100)].map((_, i) => {
          const row = Math.floor(i / 20),
            col = i % 20,
            a = c1 + 0.05 + (col + row * 3) * 0.014,
            p = pr(t, a, a + 0.25, eo);
          let x = 128 + col * 87.5,
            y = 290 + row * 118 + (1 - p) * -500;
          if (row === 0) {
            x = mix(x, 1250 + (col % 10) * 30 + (col > 9 ? 40 : 0), sit);
            y = mix(y, 890 - Math.floor(col / 5) * 9, sit) - Math.sin(sit * Math.PI) * 60;
          } else x -= go * 2300;
          const hero = row === 2 && col === 0;
          return x < -80 ? null : <Flat key={i} x={x} y={y} w={82} hero={hero} a={(rnd(i) - 0.5) * 5} o={p} />;
        })}
        {t > tw - 0.1 && t < two + 0.1 && <rect x={78} y={244} width={1764} height={92} rx={20} fill="none" stroke="#e2574d" strokeWidth={10} opacity={during(t, tw - 0.1, two + 0.15, 0.2)} />}
        {sit > 0.4 && (
          <g opacity={pr(t, st - 0.35, st)}>
            <Tray x={1420} y={930} s={1.15} n={1} sum={t > st ? '₹2,000' : undefined} />
          </g>
        )}
        {go > 0 && <Ribbon t={t} x={kf(t, [[ei8 + 0.1, 1500], [out + 0.1, 960], [LE(6), 760], [L(7) + 0.5, -200]])} y={380} s={1.9} sum="₹8,000" string={0} swing={0.5} />}
        <Card x={330} y={126} s={0.74} name="TARA" sum="₹10,000" />
      </Stage>
      <Pop t={t} a={tw} b={two} x={1530} y={104} s={118} c="#f0594d" edge="#fff">
        20%
      </Pop>
      <Sign x={960} y={960} size={44} s={popIn(t, ro) * (1 - pr(t, two - 0.1, two + 0.1))}>
        for this story, not today's rate in India
      </Sign>
    </g>
  );
};

const Bird: React.FC<{t: number; x: number; y: number; s?: number; fly?: number; flip?: boolean; mood?: 'shock' | 'calm'}> = ({t, x, y, s = 1, fly: f = 0, flip, mood}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    {!f && <path d="M-6 -4V16M10 -4V16" />}
    <path d="M-88 -46L-40 -52L-44 -26Z" fill="#4f93b8" />
    <path d="M-50 -34Q-40 -84 10 -80Q30 -112 58 -92Q74 -78 60 -52Q44 -2 0 -2Q-40 -2 -50 -34Z" fill="#7cc0de" />
    <path d="M62 -84L92 -74L62 -66Z" fill="#ffb52e" />
    <path d={f ? `M-20 -44Q-30 ${-90 + Math.sin(t * 30) * 44} -70 ${-100 + Math.sin(t * 30) * 60}Q0 -90 16 -46Z` : 'M-26 -46Q-20 -20 16 -30Q10 -56 -26 -46Z'} fill="#4f93b8" />
    <circle cx={46} cy={-82} r={mood === 'shock' ? 11 : 7} fill={mood === 'shock' ? '#fff' : INK} strokeWidth={mood === 'shock' ? 4 : 0} />
    {mood === 'shock' && <circle cx={46} cy={-82} r={4} fill={INK} stroke="none" />}
  </g>
);

/* 7  "To whom?" That is private. But outside, behind a hedge, somebody is trying out a very new trumpet. */
const S7: React.FC<T> = ({t}) => {
  const pv = wd(7, 'private'),
    c1 = wd(7, 'But') - 0.05;
  if (t < c1) {
    const d = pr(t, pv - 0.35, pv + 0.05, ei),
      v = knock(fly(t, [[L(7) - 0.4, 900, 560, 1.12], [pv - 0.3, 960, 560, 1.22], [c1, 1020, 560, 1.26]]), t, pv + 0.05, 14);
    return (
      <g>
        <Paint />
        <Stage id="bank" v={v}>
          <Actor t={t} id="managerpalms" x={1440} y={1110} s={0.58} mood={t > pv ? 'sly' : 'calm'} lx={-0.8} shade={false} />
          <Counter x0={560} x1={2060} y={800} />
          <Book x={1010} y={640} w={280} h={330}>
            <Txt x={14} y={-104} s={36} c="#c23f45">
              LOANS
            </Txt>
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M-70 ${-46 + i * 50}h${120 - i * 18}`} stroke={NAVY} strokeWidth={12} strokeLinecap="round" />
            ))}
          </Book>
          <clipPath id="shut7">
            <rect x={780} y={410} width={460} height={420} />
          </clipPath>
          <g clipPath="url(#shut7)" transform="translate(0 0)">
            <g transform={`translate(0 ${-420 + d * 420})`}>
              {[...Array(10)].map((_, i) => (
                <rect key={i} x={814} y={412 + i * 40} width={392} height={42} rx={8} fill="url(#qBrass)" stroke={INK} strokeWidth={4} />
              ))}
              <Sign x={1010} y={620} size={44}>
                PRIVATE
              </Sign>
            </g>
          </g>
          <rect x={796} y={388} width={428} height={40} rx={20} fill="url(#qSteel)" stroke={INK} strokeWidth={5} />
          <Actor t={t} id="girllean" x={490 + pr(t, L(7) - 0.3, wd(7, 'whom') + 0.1, eo) * 70} y={1110} s={0.6} a={6} mood={t > pv ? 'shock' : 'smile'} lx={0.9} ly={0.1} shade={false} />
        </Stage>
      </g>
    );
  }
  const he = wd(7, 'hedge'),
    tr = wd(7, 'trying'),
    tp = wd(7, 'trumpet'),
    ne = wd(7, 'new'),
    up = kf(t, [[he + 0.2, 0], [tr, 1]], eo),
    blow = t > tr + 0.3 ? 1 : 0,
    roll = kf(t, [[c1, 0], [he, 1150]], eio),
    v = knock(fly(t, [[c1, 960, 560, 1.06], [he, 960, 560, 1.12], [tr, 1040, 560, 1.22], [L(8), 1060, 550, 1.3]]), t, tr + 0.3, 16),
    note = [tr + 0.3, ne, tp];
  return (
    <g>
      <Paint />
      <Avenue
        v={v}
        x={roll + 500}
        behind={
          <g>
            <g transform={`translate(${900 - (1150 - roll)} ${1010 - up * 440 + (blow ? Math.sin(t * 40) * 2 : 0)})`}>
              {/* somebody in a straw hat, with very round cheeks */}
              <g stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
                <path d="M-210 330Q-216 70 -120 44H-10Q70 60 78 330Z" fill="#9fd9c4" />
                <path d="M-96 0V56Q-62 84 -30 56V0Z" fill="#b97748" />
                <ellipse cx={-64} cy={-60} rx={76} ry={84} fill="#c98a5c" />
                <circle cx={-10} cy={-38} r={24 + blow * 9 + (blow ? Math.sin(t * 14) * 3 : 0)} fill="#d79a6b" />
                <path d="M-134 -58Q-152 -128 -96 -138H-20L-100 -96Q-104 -60 -120 -36Z" fill="#3a2a22" />
                <path d={blow ? 'M-52 -78l22 9l-22 9M4 -80l-18 11l18 9' : 'M-52 -70q12 10 24 0M-12 -70q9 9 18 0'} fill="none" />
                <path d="M-190 -112Q-60 -160 62 -114Q-60 -84 -190 -112Z" fill="url(#qStraw)" />
                <path d="M-132 -124Q-134 -200 -64 -204Q4 -200 4 -124Q-62 -140 -132 -124Z" fill="url(#qStraw)" />
                <path d="M-133 -138Q-62 -156 5 -138L4 -120Q-62 -138 -132 -120Z" fill="#ef6f63" />
              </g>
              <g transform={`rotate(${-20 + (blow ? Math.sin(t * 22) * 2 : 0)})`}>
                <Trumpet x={30} y={-46} s={1.05} />
                <Ribbon t={t} x={196} y={26} s={0.92} sum="₹8,000" />
              </g>
            </g>
          </g>
        }
      >
        <g transform={`translate(${900 - (1150 - roll)} 0)`} strokeLinejoin="round">
          <path d={`M-1500 880V742${[...Array(48)].map((_, i) => `Q${-1462 + i * 75} ${690 + (i % 3) * 8} ${-1425 + i * 75} 742`).join('')}V880Z`} fill="url(#qHedge)" stroke={INK} strokeWidth={5} />
          {[...Array(90)].map((_, i) => (
            <path key={i} d={`M${-1460 + rnd(i) * 3500} ${752 + rnd(i * 3) * 110}q14 -16 28 0`} stroke={i % 2 ? '#4f8339' : '#b9dc85'} strokeWidth={6} fill="none" strokeLinecap="round" />
          ))}
        </g>
        <Bird t={t} x={kf(t, [[tr + 0.45, 1500], [ne + 0.3, 1840]])} y={742 - Math.sin(pr(t, tr + 0.45, ne + 0.3) * Math.PI) * 150 - 0} s={1.1} fly={t > tr + 0.4 && t < ne + 0.3 ? 1 : 0} mood={t > tr + 0.25 ? 'shock' : 'calm'} flip={t < tr + 0.35 && t > he} />
        {note.map((a, i) => {
          const q = (t - a) / 1.1;
          if (q < 0 || q > 1) return null;
          return (
            <g key={i} transform={`translate(${1330 + q * (300 + i * 60)} ${410 - Math.sin(q * 2.6) * 260 + q * q * 330}) rotate(${q * 200 + i * 40}) scale(${0.9 + i * 0.12})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
              <path d="M24 -4L40 -70L22 -92L44 -150Q84 -140 88 -96" fill="none" strokeWidth={12} strokeLinecap="round" />
              <ellipse rx={36} ry={27} fill="#8f7fd6" transform="rotate(-20)" />
              <path d="M-16 -8l12 10M-4 -8l-12 10M6 -8l12 10M18 -8l-12 10" strokeWidth={4} strokeLinecap="round" />
            </g>
          );
        })}
        {blow > 0 &&
          [0, 1, 2].map((i) => {
            const q = (t * 2.2 + i / 3) % 1;
            return <path key={i} d={`M${1330 + q * 120} ${360 - q * 90}q${40 + q * 30} ${30 + q * 26} ${10} ${110 + q * 90}`} stroke="#fff" strokeWidth={13 * (1 - q)} fill="none" strokeLinecap="round" />;
          })}
      </Avenue>
    </g>
  );
};

/* 8  So she drives to the music shop, slowly, next to her driving teacher and his cup of tea ... */
const S8: React.FC<T> = ({t}) => {
  const sl = wd(8, 'slowly'),
    c1 = wd(8, 'shop') + 0.05,
    c2 = wd(8, 'driving') - 0.35,
    c3 = wd(8, 'Eight') - 0.12;
  if (t < c1)
    return (
      <g>
        <Paint />
        <g transform="translate(960 560) scale(1.12) translate(-960 -560)">
          <RoadAhead dir={1} move={(t - L(8)) * 1.5} z={1.05 + (t - L(8)) * 0.03} />
          <CarBack t={t} x={640 + (t - L(8)) * 14} y={1000 - (t - L(8)) * 22} s={0.9 - (t - L(8)) * 0.045} />
        </g>
        <Day t={t} a={L(8) - 0.2}>
          TUESDAY
        </Day>
      </g>
    );
  if (t < c2) {
    const x = (t - c1) * 60,
      sx = kf(t, [[c1, 300], [c2, 1560]], lin);
    return (
      <g>
        <Paint />
        <Avenue v={fly(t, [[c1, 940, 620, 1.12], [c2, 1000, 640, 1.2]])} x={600 + x}>
          <CarSide t={t} x={900} y={ROAD - 4} s={0.86} roll={x} girl={{mood: 'focus', lx: 0.8, ly: 0.2}} teacher={{mood: 'smile', lx: 0.8}} />
          <Snail t={t} x={sx} y={1072} s={1.05} wink={t > c2 - 0.75} />
        </Avenue>
        <Pop t={t} a={sl} x={960} y={170} s={96} c="#fff" edge={NAVY}>
          slowly
        </Pop>
      </g>
    );
  }
  if (t < c3) {
    const te = wd(8, 'tea'),
      q = pr(t, c2, c3, lin);
    return (
      <g>
        <Paint />
        <g transform={`translate(${960 - q * 90} ${620}) scale(${1.28 + q * 0.2}) translate(-1130 -560)`}>
          <RoadAhead move={-(t - c2) * 1.4} z={1.1} />
          <CarFront t={t} x={1210} y={1000} s={1} girl={{mood: 'worry', lx: Math.sin(t * 3) > 0 ? 0.5 : -0.5, ly: 0.2}} teacher={{mood: t > te ? 'proud' : 'smile', lx: 0.8, ly: 0.2}} steer={sn(t, 1.1) * 9} cup={during(t, wd(8, 'cup') - 0.1, te + 0.5, 0.25) * 0.8} />
        </g>
      </g>
    );
  }
  const ca = wd(8, 'cash'),
    pu = wd(8, 'put') - 0.35,
    ba = wd(8, 'bank');
  const v = t < pu ? fly(t, [[c3, 960, 560, 1.06], [ca, 1040, 560, 1.12], [pu, 1060, 560, 1.16]]) : fly(t, [[pu, 760, 600, 1.32], [L(9), 700, 590, 1.4]]);
  const own = {x: 1420, y: 1050, s: 0.55};
  return (
    <g>
      <Paint />
      <Stage id="music" v={v}>
        {/* the empty stand is still turning */}
        <ellipse cx={945} cy={536} rx={70 + sn(t, 0.7) * 22} ry={10} fill="none" stroke={BRASS} strokeWidth={5} strokeDasharray="30 20" opacity={0.9} />
        <Actor t={t} id="musicowner" x={own.x} y={own.y} s={own.s} mood={t < pu ? 'laugh' : 'proud'} lx={-0.7} a={sn(t, 1.2) * 0.8} />
        <Counter x0={620} x1={1290} y={846} h={300} />
        {t < pu ? (
          <g>
            <Bundle x={830} y={862} w={210} n={kf(t, [[c3, 3], [ca, 10]])} />
            <Note t={t} x={1090} y={858} s={1.15} mood="happy" a={kf(t, [[ca + 0.1, 0], [ca + 0.45, 24], [ca + 0.9, 0]])} lx={-0.5} />
            <Actor t={t} id="girllean" x={330} y={1050} s={0.53} mood={t > ca ? 'worry' : 'smile'} lx={0.8} ly={0.3} />
          </g>
        ) : (
          <g>
            {[...Array(9)].map((_, i) => {
              // out of the window, one by one
              const q = (t - pu) * 0.62 - i * 0.13,
                x = kf(q, [[0, 860 + i * 50], [0.75, 180], [1.05, 60]], lin),
                y = kf(q, [[0, 852], [0.18, 940], [0.62, 940], [0.8, 700], [1.05, 660]], lin);
              return q > 1.02 ? null : <Note key={i} t={t} x={x} y={y} s={0.72 - 0.25 * cl((q - 0.6) / 0.4)} go={q > 0 ? 1 : 0} flip face={i === 0} seed={i} o={1 - cl((q - 0.92) * 10)} />;
            })}
            <Actor t={t} id="girlshock" x={420} y={1080} s={0.56} mood="shock" lx={-0.9} />
          </g>
        )}
        {t < pu && <Sign x={830} y={650} size={42} s={popIn(t, ca)}>
          ₹8,000
        </Sign>}
      </Stage>
      <Card x={1080} y={250} s={1.35 * popIn(t, ba)} name="MUSIC SHOP" sum="₹8,000" a={-2} />
      <Day t={t} a={c3 - 1}>
        TUESDAY
      </Day>
    </g>
  );
};

/* 9  A new deposit. So the bank keeps a fifth, and lends the rest ... */
const S9: React.FC<T> = ({t}) => {
  const de = wd(9, 'new') - 0.05,
    ke = wd(9, 'keeps'),
    fi = wd(9, 'fifth'),
    le = wd(9, 'lends'),
    c1 = wd(9, 'Outside') - 0.1,
    c2 = wd(9, 'And', 2) - 0.12;
  if (t < c1) {
    const v = fly(t, [[L(9) - 0.4, 760, 470, 1.25], [wd(9, 'So'), 980, 540, 1.09], [fi, 1040, 570, 1.1], [le, 980, 560, 1.07], [wd(9, 'six'), 940, 550, 1.05], [c1, 920, 550, 1.05]]),
      six = wd(9, 'six');
    return (
      <g>
        <Paint />
        <Stage id="bank" v={v}>
          <Card x={420} y={300} s={1.15} name="TARA" sum="₹10,000" a={-1} />
          <Card x={860} y={300} s={1.15 * popIn(t, de)} name="MUSIC SHOP" sum="₹8,000" a={1} />
          <Actor t={t} id="managershare" x={1390} y={1130} s={0.58} mood="smile" lx={t > le ? -1 : -0.3} ly={0.5} shade={false} />
          <Counter x0={-140} x1={2060} y={810} />
          <Tray x={1560} y={842} s={1.1} n={t > fi ? 5 : 3} sum={t > fi + 0.05 ? '₹3,600' : '₹2,000'} />
          {[0, 1, 2, 3, 4].map((i) => {
            // five equal bundles of sixteen notes: one stays, four go
            const x0 = 330 + i * 215,
              inb = popIn(t, L(9) - 0.2 + i * 0.06),
              h = pr(t, ke, fi, eio),
              g = pr(t, le + i * 0.12, le + 2.6 + i * 0.12, (q) => q * q);
            const x = i === 4 ? mix(x0, 1560, h) : x0 - g * 1500,
              y = i === 4 ? mix(828, 780, h) - Math.sin(h * Math.PI) * 190 : 828 - Math.abs(Math.sin(t * 8 + i)) * 14 * (g > 0 ? 1 : 0);
            return i === 4 && h >= 1 ? null : (
              <g key={i} transform={`translate(${x} ${y}) scale(${inb})`}>
                <Bundle x={0} y={0} w={178} n={6} />
              </g>
            );
          })}
          <Note t={t} x={150 - pr(t, le, le + 2.6, (q) => q * q) * 1500} y={824} s={0.95} flip go={t > le ? 1 : 0} pace={2.6} cap />
          {t > six - 0.1 && <Ribbon t={t} x={620 - pr(t, six + 0.6, c1 + 0.4, ei) * 700} y={470} s={1.5 * popIn(t, six - 0.1)} sum="₹6,400" string={0} />}
        </Stage>
        <Pop t={t} a={fi} b={le - 0.05} x={1480} y={170} s={92} c="#fff" edge={NAVY}>
          one fifth stays
        </Pop>
      </g>
    );
  }
  if (t < c2) {
    const ro = wd(9, 'roses'),
      x = kf(t, [[c1, -680], [wd(9, 'large'), 420], [c2, 1720]], lin);
    return (
      <g>
        <Paint />
        <Avenue v={fly(t, [[c1, 960, 560, 1.05], [c2, 1000, 560, 1.1]])} x={1500}>
          <Dog t={t} x={x} y={1080} s={1.62} pace={0.85} />
          <Ribbon t={t} x={x + 330} y={1080 - 1.62 * 400 + Math.sin(t * 5) * 6} s={1.25} sum="₹6,400" swing={1.6} string={30} />
          {[...Array(16)].map((_, i) => {
            const a = wd(9, 'smells') - 0.7 + i * 0.13,
              q = (t - a) / 1.7;
            if (q < 0 || q > 1) return null;
            return <path key={i} d="M0 0Q14 -22 34 -8Q30 16 0 0Z" fill={i % 2 ? '#f58e93' : '#f7a8b0'} stroke={INK} strokeWidth={3} transform={`translate(${kf(a, [[c1, -680], [wd(9, 'large'), 420], [c2, 1720]], lin) + 260 + Math.sin(q * 7 + i) * 50} ${300 + rnd(i) * 200 + q * 560}) rotate(${q * 300 + i * 50}) scale(1.5)`} />;
          })}
          {t > ro - 0.3 && <Rose x={420} y={985} s={1.4 * popIn(t, ro - 0.3)} a={20} />}
        </Avenue>
        <Day t={t} a={c1 - 0.1}>
          WEDNESDAY
        </Day>
      </g>
    );
  }
  const pu = wd(9, 'put'),
    ba = wd(9, 'bank', 2),
    v = fly(t, [[c2, 960, 560, 1.05], [pu, 1000, 560, 1.12], [ba, 900, 560, 1.08], [L(10), 880, 560, 1.12]]);
  return (
    <g>
      <Paint />
      <Stage id="bathshop" v={v}>
        <March t={t} a={pu - 0.5} x={860} y={905} n={5} gap={120} s={0.72} v={330} dir={-1} hero />
        <Actor t={t} id="bathowner" x={1040} y={1050} s={0.57} mood={t < pu ? 'smile' : 'proud'} lx={t > pu ? 0.6 : -0.5} a={sn(t, 0.9) * (t < pu ? 1.6 : 0.5)} />
        <Actor t={t} id="girlshock" x={420} y={1060} s={0.55} mood={t > pu ? 'shock' : 'calm'} lx={t > pu ? 0.4 : 0.9} ly={t > pu ? 0.9 : 0} />
        {/* the dog's own bath, and a very small one for the duck */}
        <g>
          <Bath t={t} x={1590} y={1040} s={0.42} />
          <g transform={`translate(1590 ${1040 - 118 + sn(t, 1.6) * 3})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
            <path d="M-34 0Q-44 -30 -14 -28Q-10 -62 20 -56Q42 -48 32 -22Q30 0 0 0Z" fill="#ffd23a" />
            <path d="M34 -44L56 -38L34 -30Z" fill="#ff9a3c" />
            <circle cx={18} cy={-42} r={3.5} fill={INK} />
          </g>
        </g>
      </Stage>
      <Card x={690} y={235} s={1.25 * popIn(t, ba)} name="BATH SHOP" sum="₹6,400" a={2} />
      <Day t={t} a={c2 - 1}>
        WEDNESDAY
      </Day>
    </g>
  );
};

/** 100 notes in town, always */
const Town: React.FC<{t: number; a: number; b?: number}> = ({t, a, b = 1e9}) => (
  <g transform={`translate(1700 118) scale(${popIn(t, a) * (1 - pr(t, b, b + 0.2))})`}>
    <Sign x={0} y={0} size={34}>
      100 notes in town
    </Sign>
  </g>
);

/* 10  Thursday. She adds up the accounts ... But nobody has printed a note. */
const S10: React.FC<T> = ({t}) => {
  const c1 = wd(10, 'Hers') - 0.12,
    c2 = wd(10, 'But') - 0.1;
  const garden = (v: any, kids: any, front?: any) => (
    <Stage id="terrace" v={v}>
      <g transform="translate(250 560) scale(.62)">
        <Fountain t={t} n={5} ground={690} pour={() => ({fall: 0, keep: 0})} />
      </g>
      {kids}
      <CarSide t={t} x={1560} y={1010} s={0.66} empty teacher={{mood: 'smile', lx: t > c2 ? -1 : 0.6}} />
      {front}
    </Stage>
  );
  if (t < c1) {
    const v = fly(t, [[L(10) - 0.4, 960, 540, 1.04], [wd(10, 'She'), 1000, 580, 1.12], [c1, 1080, 600, 1.28]]);
    return (
      <g>
        <Paint />
        {garden(v, null, <Actor t={t} id="girlcount" x={1120} y={1040} s={0.5} mood={t > wd(10, 'adds') ? 'focus' : 'calm'} lx={0.3} ly={0.9} under={<Book x={330} y={452} w={170} h={120} a={-6} />} />)}
        <Day t={t} a={wd(10, 'Thursday') - 0.1}>
          THURSDAY
        </Day>
      </g>
    );
  }
  if (t < c2) {
    const A = [wd(10, 'Hers'), wd(10, 'Music'), wd(10, 'Bath')],
      to = wd(10, 'Together'),
      hu = wd(10, 'hundred', 2),
      N: [string, string][] = [['TARA', '₹10,000'], ['MUSIC SHOP', '₹8,000'], ['BATH SHOP', '₹6,400']],
      v = fly(t, [[c1, 960, 480, 1.1], [to, 960, 560, 1.06], [c2, 960, 590, 1.1]]),
      sum = Math.round((24400 * pr(t, to + 0.3, hu, eio)) / 100) * 100;
    return (
      <g>
        <Paint />
        <Stage id="terrace_blur" v={v}>
          <Book x={960} y={556} w={980} h={900} a={-1}>
            {A.map((a, i) => {
              const p = pr(t, a - 0.12, a + 0.22, eo);
              return p > 0 ? <Card key={i} x={mix(-900 + i * 900, 34, p)} y={-336 + i * 206} s={1.02} name={N[i][0]} sum={N[i][1]} a={(1 - p) * 40 + (i - 1) * 1.5} /> : null;
            })}
            {t > to - 0.1 && <path d={`M-300 192H${mix(-296, 380, pr(t, to - 0.1, to + 0.35))}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />}
            {t > to + 0.3 && (
              <g transform={`translate(40 335) scale(${1 + 0.12 * Math.max(0, 1 - Math.abs(t - hu - 0.1) / 0.25)})`}>
                <Txt x={0} y={0} s={128} c={TEAL}>
                  {'₹' + sum.toLocaleString('en-IN')}
                </Txt>
                <Txt x={0} y={56} s={38} c={NAVY}>
                  deposits, all together
                </Txt>
              </g>
            )}
          </Book>
          {/* her pen */}
          <g transform={`translate(${kf(t, [[c1, 1560], [to - 0.6, 1560], [to - 0.1, 660], [to + 0.35, 1340], [hu, 1420]])} ${kf(t, [[c1, 700], [to - 0.6, 720], [to - 0.1, 748], [to + 0.35, 738], [hu, 880]])}) rotate(38)`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M0 0L-15 -40H15Z" fill="#fffaf0" />
            <rect x={-15} y={-260} width={30} height={220} fill="url(#qCoral)" />
            <rect x={-15} y={-280} width={30} height={26} rx={8} fill="url(#qBrass)" />
          </g>
        </Stage>
        <Town t={t} a={c1 + 0.2} />
      </g>
    );
  }
  const no = wd(10, 'nobody'),
    pn = wd(10, 'printed'),
    px = kf(t, [[c2, 2500], [no + 0.35, 1010], [pn + 0.15, 1010], [L(11) + 0.5, 2700]], eio),
    v = knock(fly(t, [[c2, 960, 540, 1.04], [no, 960, 560, 1.08], [L(11), 1000, 560, 1.05]]), t, no + 0.3, 14);
  return (
    <g>
      <Paint />
      {garden(v, <Press t={t} x={px} y={985} s={1.05} roll={px} sad={t > pn} />, (
        <Actor t={t} id="girlcount" x={560} y={1045} s={0.52} mood={t > no ? 'smile' : 'calm'} lx={t > no ? 1 : 0.3} ly={t > no ? -0.3 : 0.9} under={<Book x={330} y={452} w={170} h={120} a={-6} />} />
      ))}
      <Town t={t} a={c2 - 2} />
      <Pop t={t} a={pn} x={900} y={170} s={92} c="#fff" edge={NAVY}>
        nothing printed
      </Pop>
    </g>
  );
};

/* 11  So where did the rest come from? The loans ... That is money creation. */
const S11: React.FC<T> = ({t}) => {
  const lo = wd(11, 'loans'),
    sp = wd(11, 'spent'),
    c1 = wd(11, 'came') - 0.12,
    c2 = wd(11, 'You') - 0.12,
    c3 = wd(11, 'That') - 0.12;
  if (t < c1) {
    const v = fly(t, [[L(11) - 0.4, 960, 540, 1.04], [lo, 760, 600, 1.2], [sp, 900, 580, 1.16], [c1, 960, 560, 1.12]]),
      own = spot('musicowner', 1330, 1060, 0.58, 77, 163),
      get = pr(t, lo - 0.35, lo + 0.05, eo),
      sw = pr(t, sp - 0.4, sp + 0.12, eio),
      hand = [470, 640];
    return (
      <g>
        <Paint />
        <Stage id="music" v={v}>
          <Actor t={t} id="musicowner" x={1330} y={1060} s={0.58} mood={sw > 0.9 ? 'laugh' : 'smile'} lx={-0.8} />
          {/* the trumpet goes one way, the money the other */}
          <g transform={`translate(${mix(930, 330, sw)} ${mix(500, 560, sw) - Math.sin(sw * Math.PI) * 200}) rotate(${-sw * 14})`}>
            <Trumpet x={-90} y={0} s={0.86} />
            {sw > 0.95 && <Ribbon t={t} x={215} y={56} s={0.95} sum="₹8,000" />}
          </g>
          <Arm x={hand[0] + 20 - (1 - pr(t, lo - 0.8, lo - 0.3, eo)) * 900} y={hand[1] + 70} a={-70} s={1.1} sleeve="#9fd9c4" skin="#c98a5c" open />
          {get > 0 && (
            <g>
              <g transform={`translate(${mix(mix(-200, hand[0], get), own[0] + 10, sw)} ${mix(mix(200, hand[1] + 40, get), own[1] + 12, sw) - Math.sin(sw * Math.PI) * 260})`}>
                <Bundle x={0} y={0} w={170} n={7} />
                <Note t={t} x={0} y={-36} s={0.95} mood={sw > 0 && sw < 1 ? 'wow' : 'happy'} legs={sw > 0 && sw < 1} go={0} />
              </g>
              {sw < 0.05 && <Ribbon t={t} x={mix(-100, 700, get)} y={mix(200, 290, get)} s={1.3} sum="₹8,000" string={0} />}
            </g>
          )}
        </Stage>
        <Pop t={t} a={wd(11, 'rest') - 0.1} b={lo - 0.5} x={760} y={190} s={100} c="#fff" edge={NAVY}>
          ₹14,400 more?
        </Pop>
        <Pop t={t} a={sp} x={960} y={170} s={104} c="#fff" edge={NAVY}>
          spent
        </Pop>
      </g>
    );
  }
  if (t < c2) {
    const ba = wd(11, 'bank'),
      de = wd(11, 'deposit') - 0.25,
      v = knock(knock(fly(t, [[c1, 960, 560, 1.15], [c2, 960, 560, 1.05]]), t, ba, 14, 0.3), t, de, 14, 0.3);
    const land = (a: number, x: number) => {
      const p = pr(t, a - 0.5, a, ei);
      return p > 0 ? <Bundle x={mix(1960, x, p)} y={mix(500, 822, p) - Math.sin(p * Math.PI) * 180} w={190} n={7} a={(1 - p) * 50} /> : null;
    };
    return (
      <g>
        <Paint />
        <Stage id="bank" v={v}>
          <Card x={420} y={360} s={1.25} name="TARA" sum="₹10,000" a={-1} />
          <Card x={960} y={360} s={1.25 * popIn(t, ba)} name="MUSIC SHOP" sum="₹8,000" a={1} />
          <Card x={1500} y={360} s={1.25 * popIn(t, de)} name="BATH SHOP" sum="₹6,400" a={-1} />
          <Counter x0={-140} x1={2060} y={810} />
          {land(ba, 960)}
          {land(de, 1500)}
          <Poof t={t} a={ba} x={960} y={818} r={80} n={7} c="#fffaf0" />
          <Poof t={t} a={de} x={1500} y={818} r={80} n={7} c="#fffaf0" />
          <Note t={t} x={420} y={824} s={1.2} mood="tired" go={0} />
        </Stage>
        <Pop t={t} a={de + 0.1} x={960} y={640} s={84} c="#fff" edge={TEAL}>
          new deposits
        </Pop>
      </g>
    );
  }
  if (t < c3) {
    const pa = wd(11, 'pay'),
      tap = kf(t, [[pa - 0.3, 0], [pa + 0.12, 1], [pa + 0.5, 1], [pa + 1, 0.35]], eio),
      ok = popIn(t, pa + 0.2),
      so = pr(t, wd(11, 'deposit', 2) - 0.1, wd(11, 'deposit', 2) + 0.45, eo),
      mo = wd(11, 'money'),
      v = fly(t, [[c2, 760, 600, 1.28], [mo, 860, 590, 1.22], [c3, 960, 570, 1.12]]);
    return (
      <g>
        <Paint />
        <Stage id="bathshop" v={v}>
          <Actor t={t} id="bathowner" x={1240} y={1090} s={0.62} mood={ok > 0.5 ? 'laugh' : 'smile'} lx={-0.8} ly={0.5} shade={false} />
          <Counter x0={300} x1={2060} y={830} />
          {/* the small reader */}
          <g transform="translate(840 848)" stroke={INK} strokeWidth={6} strokeLinejoin="round">
            <path d="M-70 0L-56 -150Q-54 -166 -38 -166H38Q54 -166 56 -150L70 0Z" fill={NAVY} />
            <rect x={-40} y={-146} width={80} height={54} rx={8} fill="#d9f6ee" strokeWidth={4} />
            {[...Array(6)].map((_, i) => (
              <circle key={i} cx={-24 + (i % 3) * 24} cy={-62 + Math.floor(i / 3) * 26} r={7} fill="#fff" stroke="none" />
            ))}
            {ok > 0 && <path d="M-18 -120L-4 -106L22 -134" stroke="#1f9d68" strokeWidth={10} fill="none" strokeLinecap="round" transform={`translate(0 -120) scale(${ok}) translate(0 120)`} />}
          </g>
          {[0, 1, 2].map((i) => {
            const q = (t - pa - 0.1 - i * 0.12) / 0.7;
            return q > 0 && q < 1 ? <circle key={i} cx={840} cy={690} r={60 + q * 120} fill="none" stroke="#fff" strokeWidth={9 * (1 - q)} /> : null;
          })}
          {/* the soap comes over the counter */}
          <g transform={`translate(${mix(1080, 560, so)} ${848 - Math.sin(so * Math.PI) * 90}) scale(${1.25})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <rect x={-74} y={-64} width={148} height={64} rx={26} fill="#f9b9c4" />
            <path d="M-48 -44Q0 -60 44 -46" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" />
          </g>
          <Txt x={mix(1080, 560, so)} y={828 - Math.sin(so * Math.PI) * 90} s={34} c="#a8443f">
            SOAP
          </Txt>
          <Arm x={mix(420, 770, tap)} y={mix(620, 700, tap)} a={-74} s={1.05}>
            <g transform="rotate(74)">
              <Card x={96} y={-52} s={0.86} name="TARA" sum="₹10,000" a={-8} />
            </g>
          </Arm>
        </Stage>
        <Pop t={t} a={mo - 0.1} x={960} y={190} s={104} c="#fff" edge={TEAL}>
          a deposit is money
        </Pop>
      </g>
    );
  }
  const m = wd(11, 'money', 2),
    w = pr(t, m - 0.15, wd(11, 'creation') + 0.65, lin),
    v = fly(t, [[c3, 960, 560, 1.12], [L(12), 960, 550, 1.04]]);
  return (
    <g>
      <Paint />
      <Stage id="bank" v={v}>
        {['TARA', 'MUSIC SHOP', 'BATH SHOP'].map((n, i) => (
          <g key={n}>
            <Glow x={420 + i * 540} y={300} r={330} c="#c9fff6" o={0.8 * pr(t, m - 0.2 + i * 0.1, m + 0.2 + i * 0.1)} />
            <Card x={420 + i * 540} y={300 + sn(t, 2.4, i * 0.3) * 6} s={1.2} name={n} sum={['₹10,000', '₹8,000', '₹6,400'][i]} />
            {i > 0 && <Ribbon t={t} x={420 + i * 540} y={404} s={0.82} sum={['', '₹8,000', '₹6,400'][i]} string={24} />}
          </g>
        ))}
        <Actor t={t} id="managershare" x={1640} y={1200} s={0.66} mood="proud" lx={-0.8} shade={false} />
        <Counter x0={-140} x1={2060} y={880} />
        <g transform="translate(760 742)">
          <rect x={-560} y={-104} width={1120} height={176} rx={26} fill="#fffdf4" stroke={INK} strokeWidth={7} />
          <clipPath id="write11">
            <rect x={-540} y={-120} width={1080 * w} height={210} />
          </clipPath>
          <g clipPath="url(#write11)">
            <Txt x={0} y={28} s={104} c="#c23f45">
              MONEY CREATION
            </Txt>
          </g>
          <g transform={`translate(${w < 1 ? -520 + 1060 * w : 560} ${w < 1 ? 20 + Math.sin(t * 40) * 24 : 40}) rotate(30)`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M0 0L-13 -36H13Z" fill="#fffaf0" />
            <rect x={-13} y={-210} width={26} height={174} rx={3} fill={NAVY} />
            <rect x={-13} y={-226} width={26} height={22} rx={7} fill="url(#qBrass)" />
          </g>
        </g>
      </Stage>
    </g>
  );
};

/* 12  "So we are all richer!" No ... Behind every new rupee, somebody owes a rupee. */
const S12: React.FC<T> = ({t}) => {
  const no = wd(12, 'No'),
    c1 = wd(12, 'The') - 0.15,
    c2 = wd(12, 'Behind') - 0.12;
  if (t < c1) {
    const T1 = Math.min(t, no), // on No, everything stops in the air
      ju = Math.abs(Math.sin((T1 - L(12) + 0.2) * 3.4)),
      v = knock(fly(t, [[L(12) - 0.4, 960, 560, 1.06], [no, 900, 520, 1.16], [c1, 900, 510, 1.24]]), t, no, 12);
    return (
      <g>
        <Paint />
        <Stage id="terrace" v={v}>
          <CarSide t={t} x={1500} y={1010} s={0.74} empty teacher={{mood: t > no ? 'sly' : 'proud', lx: -0.9}} />
          {[...Array(15)].map((_, i) => {
            const q = ((T1 - L(12)) * 0.42 + rnd(i * 3.3)) % 1;
            return <Card key={i} x={120 + rnd(i) * 1680} y={-120 + q * 1150} s={0.36 + rnd(i * 7) * 0.24} name="NEW MONEY" top="" sum="₹₹₹" a={Math.sin(T1 * 2 + i) * 24} />;
          })}
          <Actor t={t} id="girlwin" x={760} y={1040 - ju * 90} s={0.58} mood={t > no ? 'shock' : 'laugh'} lx={t > no ? 0.3 : 0} ly={-0.6} shade={false} />
          <ellipse cx={760} cy={1040} rx={140 - ju * 40} ry={14} fill="#5a4636" opacity={0.24} />
        </Stage>
        <Pop t={t} a={no} x={1330} y={330} s={170} c="#ff7d70" edge="#fff">
          No.
        </Pop>
      </g>
    );
  }
  if (t < c2) {
    const f1 = wd(12, 'trumpeter'),
      f2 = wd(12, "dog's"),
      f0 = wd(12, 'six') + 0.6,
      A: [string, string, number, number][] = [['TARA', '₹10,000', f0, 400], ['MUSIC SHOP', '₹8,000', f1, 960], ['BATH SHOP', '₹6,400', f2, 1520]],
      v = fly(t, [[c1, 960, 540, 1.05], [f1 + 0.4, 970, 540, 1.09], [f2 + 0.4, 990, 540, 1.09], [f0 + 0.2, 960, 540, 1.04], [c2, 960, 540, 1.05]]);
    return (
      <g>
        <Paint />
        <Stage id="terrace_blur" v={v}>
          {A.map(([n, m, f, x], i) => {
            const q = pr(t, f - 0.15, f + 0.4, eio),
              w = Math.cos(q * Math.PI),
              back = q > 0.5;
            return (
              <g key={n}>
                <g transform={`translate(${x} ${330 + sn(t, 2.6, i * 0.3) * 6}) scale(${Math.max(0.03, Math.abs(w))} 1)`}>
                  {back ? (
                    <g>
                      <rect x={-235} y={-132} width={470} height={264} rx={28} fill="#bfe9e4" stroke={INK} strokeWidth={7} />
                      <rect x={-205} y={-102} width={410} height={204} rx={18} fill="none" stroke={TEAL} strokeWidth={5} strokeDasharray="18 12" />
                      {i > 0 ? null : (
                        <Txt x={0} y={16} s={42} c={NAVY}>
                          no loan here
                        </Txt>
                      )}
                    </g>
                  ) : (
                    <Card x={0} y={0} s={1.4} name={n} sum={m} />
                  )}
                </g>
                {back && i > 0 && <Ribbon t={t} x={x} y={252} s={1.5 * popIn(t, f + 0.15)} sum={m} string={14} top="STILL OWED" />}
              </g>
            );
          })}
          <g opacity={pr(t, f1, f1 + 0.3)}>
            <ellipse cx={960} cy={1010} rx={120} ry={12} fill="#5a4636" opacity={0.25} />
            <path d="M948 790H972L978 990H942ZM870 1010Q880 980 960 980Q1040 980 1050 1010Z" fill="url(#qBrassH)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <Trumpet x={790} y={745} s={0.95} a={-4 + sn(t, 2.4) * 1.5} />
          </g>
          <Dog t={t} x={kf(t, [[f2 - 0.3, 2300], [f2 + 0.7, 1540]], eo)} y={1010} s={0.68} flip go={t < f2 + 0.7 ? 1 : 0} pace={1.6} />
          <Actor t={t} id="girlcount" x={330} y={1130} s={0.55} mood={t > f0 ? 'smile' : 'calm'} lx={0.7} ly={-0.7} shade={false} />
        </Stage>
      </g>
    );
  }
  const be = wd(12, 'new'),
    ow = wd(12, 'owes', 3),
    l = pr(t, be - 0.25, be + 0.1, ei),
    rr = pr(t, ow - 0.3, ow + 0.1, ei),
    tilt = (t > be + 0.1 ? -11 * Math.min(1, (t - be - 0.1) / 0.15) : 0) + (t > ow + 0.1 ? 11 * (1 - Math.exp(-(t - ow - 0.1) * 6) * Math.cos((t - ow - 0.1) * 12)) : 0),
    v = knock(fly(t, [[c2, 960, 560, 1.04], [ow, 960, 560, 1.1], [L(13), 960, 560, 1.12]]), t, ow + 0.1, 10),
    pan = (d: number) => {
      const r = (tilt * Math.PI) / 180;
      return [900 + d * 400 * Math.cos(r), 330 + d * 400 * Math.sin(r)];
    };
  const Pan = ({d, children}: {d: number; children: any}) => {
    const [x, y] = pan(d);
    return (
      <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
        <path d="M0 0L-170 330M0 0L170 330" stroke={INK} strokeWidth={6} />
        {children}
        <path d="M-200 326H200Q170 398 0 398Q-170 398 -200 326Z" fill="url(#qBrass)" stroke={INK} strokeWidth={6} />
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Stage id="terrace" v={v}>
        <ellipse cx={900} cy={1012} rx={210} ry={20} fill="#5a4636" opacity={0.26} />
        <path d="M872 330H928L940 960H860Z" fill="url(#qBrassH)" stroke={INK} strokeWidth={6} />
        <path d="M730 1010Q740 950 900 950Q1060 950 1070 1010Z" fill="url(#qBrass)" stroke={INK} strokeWidth={6} />
        <Pan d={-1}>
          <g transform={`translate(0 ${-700 * (1 - l)})`} opacity={l > 0 ? 1 : 0}>
            <Card x={0} y={222} s={1.12} name="NEW MONEY" top="DEPOSITS" sum="₹14,400" />
          </g>
        </Pan>
        <Pan d={1}>
          <g transform={`translate(0 ${-700 * (1 - rr)})`} opacity={rr > 0 ? 1 : 0}>
            <Ribbon t={t} x={0} y={156} s={1.5} sum="₹14,400" string={0} swing={0} top="NEW DEBT" />
          </g>
        </Pan>
        <g transform={`rotate(${tilt} 900 330)`}>
          <rect x={480} y={316} width={840} height={28} rx={14} fill="url(#qBrassH)" stroke={INK} strokeWidth={6} />
          <circle cx={900} cy={330} r={30} fill="url(#qBrass)" stroke={INK} strokeWidth={6} />
        </g>
        <Dog t={t} x={1700} y={1040} s={0.6} flip go={0} paw={popIn(t, ow + 0.35)} joy={t > ow + 0.35} />
        <Actor t={t} id="girllean" x={230} y={1050} s={0.5} mood={t > ow ? 'smile' : 'calm'} lx={0.8} ly={-0.3} />
      </Stage>
    </g>
  );
};

/** a paper boat with our note in it */
const Boat: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: any}> = ({t, x, y, s = 1, a = 0, mood = 'happy'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.3) * 4}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <g stroke="none">
      <Note t={t} x={0} y={-26} s={0.8} legs={false} mood={mood} />
    </g>
    <path d="M-104 -44L-62 14H62L104 -44L40 -30H-40Z" fill="#fffdf4" />
    <path d="M-40 -30L0 14L40 -30" fill="none" strokeWidth={3.5} opacity={0.5} />
  </g>
);
const SUMS = ['₹10,000', '₹8,000', '₹6,400', '₹5,120', '₹4,096'];
/** the fountain in the garden, seen by a camera of its own (x, y = a point of the fountain) */
const Garden: React.FC<{t: number; c: [number, number, number]; id?: string; bg: any; children: any}> = ({c, id = 'terrace', bg, children}) => (
  <g>
    <Stage id={id} v={bg} />
    <g transform={`translate(960 540) scale(${c[2]}) translate(${-c[0]} ${-c[1]})`}>{children}</g>
  </g>
);

/* 13  Can it go on for ever? ... until all the water lies in the bowls. */
const S13: React.FC<T> = ({t}) => {
  const on = wd(13, 'on') - 0.1,
    fo = wd(13, 'fountain'),
    fi = wd(13, 'fifth'),
    re = wd(13, 'rest'),
    f2 = wd(13, 'fall', 2),
    un = wd(13, 'until'),
    end = wd(13, 'bowls');
  // when each fall reaches its basin
  const T0 = [fo - 0.9, re - 0.15, f2 - 0.55, f2 - 0.05, f2 + 0.4],
    at = (i: number) => (i < 5 ? T0[i] : T0[4] + (i - 4) * 0.13),
    dry = (i: number) => wd(13, 'all') + 0.3 + i * 0.09, // the falls run out, from the top
    pour = (i: number) => ({fall: t > dry(i) ? 0 : pr(t, at(i), at(i) + 0.4, ei), keep: pr(t, at(i) + 0.35, (i ? at(i) + 0.9 : fi + 0.1), eo)});
  const B = [0, 1, 2, 3, 4].map(basin);
  const cx = kf(t, [[L(13) - 0.4, 420], [fo, 90], [fi, 60], [re + 0.2, 300], [f2 - 0.3, B[1].x + 60], [f2 + 0.9, B[3].x], [un + 0.2, B[4].x], [un + 1.1, 1000]]),
    cy = kf(t, [[L(13) - 0.4, 260], [fo, -60], [fi, 0], [re + 0.2, 150], [f2 - 0.3, B[1].y], [f2 + 0.9, B[3].y - 30], [un + 0.2, B[4].y - 20], [un + 1.1, 385]]),
    z = kf(t, [[L(13) - 0.4, 0.8], [fo, 1.05], [fi, 1.25], [re + 0.2, 1.12], [f2 - 0.3, 1.12], [f2 + 0.9, 1.2], [un + 0.2, 1.2], [un + 1.1, 0.68], [L(14) + 0.4, 0.69]]);
  const legs = [0, 1, 2, 3, 4].map((i) => ({in: T0[i] + 0.35, b: B[i]}));
  let bx = B[0].fx,
    by = -400,
    ba = 0;
  legs.forEach((q, i) => {
    if (t < q.in) return;
    const next = legs[i + 1]?.in ?? un + 0.3,
      p = pr(t, q.in + 0.25, next - 0.35, eio);
    bx = mix(q.b.fx, i < 4 ? B[i + 1].fx : q.b.x + 20, p);
    by = q.b.y - 12;
    if (i < 4 && t > next - 0.35) {
      const f = pr(t, next - 0.35, next, ei);
      by = mix(q.b.y - 12, B[i + 1].y - 12, f);
      ba = Math.sin(f * Math.PI) * 26;
    }
  });
  return (
    <g>
      <Paint />
      <Garden t={t} c={[cx, cy, z]} bg={{cx: 960 + (cx - 960) * 0.12, cy: 540 + (cy - 480) * 0.12, z: 1.12 + (z - 1) * 0.16}}>
        <Fountain t={t} n={15} ground={1190} pour={pour} />
        {/* the spout */}
        <path d={`M${B[0].fx - 260} -520V-440H${B[0].fx - 66}Q${B[0].fx - 60} -420 ${B[0].fx - 58} -404H${B[0].fx + 58}V-452Q${B[0].fx + 58} -520 ${B[0].fx - 10} -520Z`} fill="url(#qBrass)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {t > fo - 0.2 && <Boat t={t} x={bx} y={by} s={t < T0[0] + 0.35 ? 0 : mix(1, 0.62, pr(t, re, f2 + 1))} a={ba} mood={ba > 5 ? 'wow' : 'happy'} />}
        {[0, 1, 2, 3, 4].map((i) => {
          const b = B[i],
            p = popIn(t, at(i) + 0.3);
          return (
            <g key={i}>
              {i ? (
                <Ribbon t={t} x={b.fx + b.f / 2 + 30 + 105 * Math.pow(0.9, i)} y={b.y - b.up * 0.78} s={0.86 * Math.pow(0.88, i - 1) * p} sum={SUMS[i]} string={0} swing={0.6} />
              ) : (
                <Card x={b.fx + 260} y={b.y - 212} s={0.86 * p} name="TARA" sum={SUMS[0]} />
              )}
            </g>
          );
        })}
        <Sign x={0} y={212} size={46} fg="#1d6f9c" s={popIn(t, fi - 0.05) * (1 - pr(t, f2, f2 + 0.3))}>
          1/5 stays
        </Sign>
        <Bird t={t} x={basin(14).x + 74} y={basin(14).y + 20} s={0.7} flip />
        {t > end - 0.2 && [0, 1, 2, 3, 4].map((i) => <Sparks key={i} t={t} n={4} x={B[i].x - B[i].w / 2} y={B[i].y - 20} w={B[i].w} h={90} r={16} />)}
      </Garden>
      <Pop t={t} a={on + 0.1} b={wd(13, 'Say')} x={960} y={200} s={104} c="#fff" edge={NAVY}>
        for ever?
      </Pop>
      <Pop t={t} a={wd(13, 'smaller') - 0.05} b={un} x={960} y={150} s={92} c="#fff" edge="#1d6f9c">
        smaller and smaller
      </Pop>
    </g>
  );
};

/* 14  The bank's chain ends when all ten thousand rupees are reserves ... the money multiplier. */
const S14: React.FC<T> = ({t}) => {
  const c1 = wd(14, 'That') - 0.12,
    re = wd(14, 'reserves');
  if (t < c1) {
    const all = wd(14, 'all'),
      v = knock(fly(t, [[L(14) - 0.4, 960, 540, 1.05], [all, 960, 580, 1.18], [re, 960, 590, 1.24], [c1, 960, 590, 1.28]]), t, re - 0.05, 10),
      N = 25;
    return (
      <g>
        <Paint />
        <Stage id="bank" v={v}>
          <Counter x0={-140} x1={2060} y={860} />
          <g transform="translate(960 0)">
            {[...Array(100)].map((_, i) => {
              const row = 3 - Math.floor(i / N),
                col = i % N,
                a = L(14) + (i / 100) * (re - 0.5 - L(14)),
                p = pr(t, a - 0.45, a, eo),
                x = (col - 12) * 39 + (row % 2) * 14,
                y = 812 - row * 40;
              if (p <= 0) return null;
              return i === 12 ? null : <Flat key={i} x={mix(x + (i % 2 ? 900 : -900), x, p)} y={mix(y - 300, y, p) + Math.abs(sn(t, 1.4, rnd(i))) * -4} w={104} a={(1 - p) * 90 + (rnd(i) - 0.5) * 8} />;
            })}
            {t > re - 0.9 && <Note t={t} x={0} y={712 + (1 - popIn(t, re - 0.9)) * -160} s={1.1} legs={false} mood={t > re ? 'happy' : 'calm'} lx={0} />}
            <path d="M-560 812H560L520 884H-520Z" fill="url(#qBrass)" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
            <path d="M-540 824H540" stroke="#fffbe0" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
            <Txt x={0} y={866} s={44} c="#6d430c">
              RESERVES
            </Txt>
          </g>
          <Sign x={960} y={470} size={64} s={popIn(t, wd(14, 'ten') - 0.05)}>
            ₹10,000
          </Sign>
        </Stage>
        <Pop t={t} a={re - 0.1} x={960} y={190} s={96} c="#fff" edge={NAVY}>
          every note stays
        </Pop>
      </g>
    );
  }
  const tw = wd(14, 'twenty'),
    fy = wd(14, 'fifty'),
    one = wd(14, 'One'),
    di = wd(14, 'divided'),
    ze = wd(14, 'zero'),
    five = wd(14, 'five'),
    mm = wd(14, 'money'),
    H = 128,
    X = 590,
    base = 906;
  let v = fly(t, [[c1, 640, 690, 1.35], [tw, 640, 660, 1.3], [fy, 820, 560, 1.06], [one, 960, 550, 1.03], [L(15), 960, 545, 1.05]]);
  [0, 1, 2, 3].forEach((i) => (v = knock(v, t, fy - 0.25 + i * 0.17, 9, 0.2)));
  return (
    <g>
      <Paint />
      <Stage id="bank_blur" v={v}>
        <Counter x0={-140} x1={2060} y={900} />
        {[4, 3, 2, 1].map((k) => {
          const a = fy - 0.42 + (k - 1) * 0.17,
            p = pr(t, a, a + 0.17, ei);
          return p > 0 ? (
            <g key={k} transform={`translate(${X} ${mix(-300, base - k * H, p)})`}>
              <rect x={-250} y={-H + 3} width={500} height={H - 3} rx={16} fill="url(#qCard)" stroke={INK} strokeWidth={6} />
              <path d={`M-226 ${-H + 20}H226`} stroke="#fff" strokeWidth={8} opacity={0.35} strokeLinecap="round" />
              <Txt x={-226} y={-42} s={52} c="#fff" anchor="start">
                ₹10,000
              </Txt>
              <g transform="translate(140 -102)">
                <path d="M-84 0H84V78L68 66L52 78H-52L-68 66L-84 78Z" fill="url(#qCoral)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                <Txt x={0} y={46} s={32} c="#fff">
                  LOANS
                </Txt>
              </g>
            </g>
          ) : null;
        })}
        {/* the only one made of notes carries all the others */}
        <g transform={`translate(${X} ${base}) scale(${1 + 0.012 * sn(t, 0.7)} ${1 - (t > fy ? 0.02 + 0.015 * sn(t, 0.7) : 0)})`}>
          <rect x={-250} y={-H + 3} width={500} height={H - 3} rx={16} fill="url(#qNote)" stroke={INK} strokeWidth={6} />
          {[1, 2, 3, 4, 5].map((k) => (
            <path key={k} d={`M-246 ${-k * 21}H246`} stroke="#c9584f" strokeWidth={2.5} opacity={0.7} />
          ))}
          <rect x={-236} y={-92} width={224} height={62} rx={12} fill="#fffdf4" stroke={INK} strokeWidth={4} />
          <Txt x={-124} y={-44} s={48} c={NAVY}>
            ₹10,000
          </Txt>
          {[84, 156].map((d) => (
            <g key={d}>
              <ellipse cx={d} cy={-74} rx={19} ry={t > fy ? 15 : 22} fill="#fff" stroke={INK} strokeWidth={4} />
              <circle cx={d} cy={-76} r={9} fill={INK} />
              {t > fy && <path d={d < 100 ? `M${d - 20} -92L${d + 14} -102` : `M${d - 14} -102L${d + 20} -92`} stroke={INK} strokeWidth={6} strokeLinecap="round" />}
            </g>
          ))}
          {t > fy ? <ellipse cx={120} cy={-34} rx={13} ry={9 + 4 * sn(t, 0.7)} fill="#7c2a26" stroke={INK} strokeWidth={4} /> : <path d="M100 -40Q120 -24 140 -40" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />}
          {t > fy && <path d={`M204 ${-104 + ((t * 50) % 44)}q-12 18 0 24q12 -6 0 -24Z`} fill="#8fd6ef" stroke={INK} strokeWidth={3} />}
        </g>
        <g opacity={pr(t, tw - 0.1, tw + 0.2)}>
          <path d={`M${X - 280} ${base - H + 6}H${X - 300}V${base - 4}H${X - 280}`} stroke="#c23f45" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Txt x={X - 318} y={base - 42} s={62} c="#c23f45" anchor="end">
            20%
          </Txt>
        </g>
        <g transform={`translate(${X} 216) scale(${popIn(t, fy + 0.3)})`}>
          <Sign x={0} y={-24} size={44}>
            ₹50,000 of deposits
          </Sign>
        </g>
      </Stage>
      {/* the sum */}
      <g transform={`translate(1390 ${450 + sn(t, 3) * 4})`}>
        <g transform={`scale(${popIn(t, one - 0.05)})`}>
          <rect x={-420} y={-170} width={850} height={420} rx={40} fill="#5a4636" opacity={0.18} />
          <rect x={-430} y={-184} width={850} height={420} rx={40} fill="#fffdf4" stroke={INK} strokeWidth={8} />
        </g>
        {[['1', one, -350, NAVY, 160], ['÷', di, -240, NAVY, 140], ['0.2', ze, -66, '#c23f45', 160], ['=', five - 0.35, 122, NAVY, 130], ['5', five, 290, TEAL, 230]].map(([w, a, x, c, s]) => (
          <g key={w as string} transform={`translate(${x} 10) scale(${popIn(t, (a as number) - 0.05)})`}>
            <Txt x={0} y={(s as number) * 0.32} s={s as number} c={c as string}>
              {w as string}
            </Txt>
          </g>
        ))}
        <Sign x={300} y={168} size={42} s={popIn(t, five + 0.1)} c={CORAL} fg="#fff">
          AT MOST
        </Sign>
      </g>
      <Pop t={t} a={mm - 0.05} x={1380} y={800} s={92} c="#fff" edge={TEAL}>
        money multiplier
      </Pop>
    </g>
  );
};

/* 15  But five is the most, not a promise ... One note in a pocket, and the chain is shorter. */
const S15: React.FC<T> = ({t}) => {
  const mo = wd(15, 'most'),
    c1 = wd(15, 'One') - 0.12,
    po = wd(15, 'pocket'),
    c2 = wd(15, 'and', 2) + 0.12;
  if (t < c1) {
    const le = wd(15, 'lend'),
      al = wd(15, 'may'),
      ev = wd(15, 'every'),
      co = wd(15, 'back'),
      out = pr(t, le - 0.1, al + 0.9, eio),
      inn = pr(t, ev + 0.2, co + 0.1, eo),
      v = knock(fly(t, [[L(15) - 0.4, 960, 540, 1.05], [mo, 860, 540, 1.12], [le, 960, 545, 1.05], [c1, 1000, 545, 1.08]]), t, mo, 22),
      [, jy] = hop(t, [[mo - 0.75, 0, 0], [mo - 0.4, 0, 0, 60], [mo - 0.3, 0, 0], [mo, 0, -184], [mo + 0.25, 0, 0]]),
      sq = t > mo && t < mo + 0.14 ? 0.8 : 1 + 0.02 * sn(t, 1.1);
    const box = (y: number, a: number, k: number, s1: string) => (
      <g transform={`translate(1330 ${y}) scale(${popIn(t, a)})`} strokeLinejoin="round">
        <rect x={-400} y={-70} width={820} height={148} rx={28} fill="#5a4636" opacity={0.18} />
        <rect x={-410} y={-82} width={820} height={148} rx={28} fill="#fffdf4" stroke={INK} strokeWidth={6} />
        <rect x={-372} y={-52} width={88} height={88} rx={16} fill="#eaf6f4" stroke={INK} strokeWidth={6} />
        {t > k && <path d="M-352 -10L-332 14L-292 -42" stroke="#1f9d68" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${pr(t, k, k + 0.25)} 2`} />}
        <Txt x={-256} y={10} s={48} c={NAVY} anchor="start">
          {s1}
        </Txt>
      </g>
    );
    return (
      <g>
        <Paint />
        <Stage id="bank" v={v}>
          <Counter x0={-140} x1={2060} y={900} />
          {/* a ceiling for the five */}
          <g transform={`rotate(${t > mo ? Math.exp(-(t - mo) * 4) * Math.sin((t - mo) * 26) * 3 : 0} 520 260)`} strokeLinejoin="round">
            <path d="M330 -60V230M710 -60V230" stroke={INK} strokeWidth={8} />
            <rect x={230} y={222} width={580} height={112} rx={22} fill="url(#qCoral)" stroke={INK} strokeWidth={7} />
            <Txt x={520} y={300} s={66} c="#fff">
              AT MOST
            </Txt>
          </g>
          <g transform={`translate(520 ${908 + jy}) scale(${2 - sq} ${sq})`}>
            <ellipse cy={2 - jy} rx={150} ry={14} fill="#5a4636" opacity={0.24} />
            {[-50, 50].map((d) => (
              <path key={d} d={`M${d} -60V-6h26`} stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            <text y={-52} textAnchor="middle" fontSize={470} fontWeight={800} fontFamily={fontFamily} fill={TEAL} stroke={INK} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">
              5
            </text>
            {[-34, 34].map((d) => (
              <g key={d}>
                <ellipse cx={d} cy={-168} rx={23} ry={27} fill="#fff" stroke={INK} strokeWidth={5} />
                <circle cx={d + (t > le ? 7 : 0)} cy={t > mo - 0.5 && t < mo + 0.6 ? -180 : -166} r={11} fill={INK} />
              </g>
            ))}
            {t > mo && t < mo + 1.2 ? <ellipse cx={0} cy={-112} rx={12} ry={15} fill="#7c2a26" stroke={INK} strokeWidth={5} /> : <path d="M-22 -118Q0 -98 22 -118" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />}
          </g>
          {t > mo && t < mo + 1.6 && (
            <g>
              {[0, 1, 2, 3].map((i) => {
                const a = t * 5 + i * 1.57;
                return <path key={i} d="M0 -20L6 -6L20 0L6 6L0 20L-6 6L-20 0L-6 -6Z" fill="#ffd23a" stroke={INK} strokeWidth={3} transform={`translate(${520 + Math.cos(a) * 200} ${520 + Math.sin(a) * 34})`} />;
              })}
            </g>
          )}
          {/* a loan goes out, and comes back as a deposit */}
          {out > 0 && out < 1 && <Ribbon t={t} x={mix(820, 2120, out)} y={770 - Math.sin(out * Math.PI) * 30} s={1.25} sum="₹₹₹" string={0} swing={1.4} />}
          {inn > 0 && <Card x={mix(2160, 1330, inn)} y={800 - Math.abs(Math.sin(inn * 9)) * (1 - inn) * 60} s={0.9} name="A SHOP" sum="₹₹₹" a={sn(t, 1.6) * 1.2} />}
          {box(420, wd(15, 'bank') - 0.1, al, 'the bank lends all it may')}
          {box(620, ev - 0.1, co, 'every loan comes back')}
        </Stage>
        <Pop t={t} a={wd(15, 'not')} b={wd(15, 'The', 2) - 0.05} x={1330} y={190} s={92} c="#fff" edge={NAVY}>
          not a promise
        </Pop>
      </g>
    );
  }
  if (t < c2) {
    const v = fly(t, [[c1, 960, 540, 1.02], [c2, 960, 560, 1.14]]),
      p = popIn(t, po - 0.25);
    // the inside of a pocket: light through sky-blue wool
    return (
      <g>
        <Paint />
        <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
          <rect x={-100} y={-100} width={2120} height={1300} fill="#9fd3ee" />
          <Glow x={960} y={40} r={1100} c="#ffffff" o={0.95} />
          {[...Array(17)].map((_, r) =>
            [...Array(27)].map((_, c) => (
              <path key={r + '_' + c} d={`M${-60 + c * 78} ${120 + r * 66}q20 34 39 40q19 -6 39 -40`} stroke="#5fa5cf" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + r * 0.028} />
            )),
          )}
          <path d="M-100 -100H2020V96Q960 190 -100 96Z" fill="#eaf7fd" />
          <path d="M-100 96Q960 190 2020 96V150Q960 250 -100 150Z" fill="url(#qWool)" stroke={INK} strokeWidth={7} />
          <path d="M-100 1180V900Q300 1010 960 1010T2020 900V1180Z" fill="#5fa5cf" stroke={INK} strokeWidth={6} />
          {/* a biscuit crumb lives here */}
          <g transform={`translate(1390 ${956 + sn(t, 1.5) * 4})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M-52 20Q-66 -20 -26 -38Q0 -56 34 -36Q66 -20 50 20Q0 40 -52 20Z" fill="#e2b06a" />
            <circle cx={-14} cy={-8} r={6} fill={INK} />
            <circle cx={16} cy={-8} r={6} fill={INK} />
            <path d="M-8 10Q2 16 10 10" fill="none" strokeLinecap="round" />
          </g>
          {/* only an idea, so only an outline */}
          <g transform={`translate(860 ${640 + sn(t, 2) * 12}) rotate(-7) scale(${p})`}>
            <rect x={-270} y={-134} width={540} height={268} rx={16} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={11} strokeDasharray="34 22" />
            <Txt x={0} y={34} s={104} c="#fff">
              ₹100?
            </Txt>
          </g>
        </g>
      </g>
    );
  }
  const sh = wd(15, 'shorter'),
    gone = (i: number) => (i < 3 ? 0 : pr(t, sh - 0.75 + (i > 7 ? 0 : (7 - i) * 0.08), sh - 0.2 + (i > 7 ? 0 : (7 - i) * 0.08), ei)),
    up = t > sh + 0.05;
  return (
    <g>
      <Paint />
      <Garden t={t} c={[kf(t, [[c2, 900], [sh, 760], [L(16), 790]]), kf(t, [[c2, 420], [sh, 300], [L(16), 290]]), kf(t, [[c2, 0.8], [sh, 0.94], [L(16), 0.98]])]} bg={fly(t, [[c2, 960, 540, 1.08], [L(16), 960, 540, 1.14]])}>
        <Fountain t={t} n={11} ground={900} pour={(i) => ({fall: i < 3 ? 1 : 1 - pr(t, sh - 0.9, sh - 0.75), keep: 1})} gone={gone} />
        <Actor t={t} id="girlcount" x={1330} y={905} s={0.62} mood={up ? 'shock' : 'focus'} lx={up ? 0.9 : 0.3} ly={up ? -0.3 : 0.9} turn={up ? 0.2 : undefined} />
      </Garden>
      <Pop t={t} a={wd(15, 'chain') - 0.05} x={1000} y={160} s={104} c="#fff" edge={NAVY}>
        a shorter chain
      </Pop>
    </g>
  );
};

/* 16  So she stops looking for the note, and looks for the next loan ... */
const S16: React.FC<T> = ({t}) => {
  const st = wd(16, 'stops'),
    nx = wd(16, 'next'),
    fo = wd(16, 'four'),
    six = wd(16, 'six'),
    c1 = wd(16, 'Who') - 0.12;
  if (t < c1) {
    const v = fly(t, [[L(16) - 0.4, 960, 540, 1.04], [st, 1060, 500, 1.14], [nx, 1040, 560, 1.08], [c1, 1060, 570, 1.13]]),
      cr = pr(t, st + 0.05, st + 0.5),
      off = pr(t, nx - 0.45, nx - 0.05, ei);
    return (
      <g>
        <Paint />
        <Stage id="terrace_blur" v={v}>
          <Actor t={t} id="girlcount" x={360} y={1150} s={0.68} mood={t > nx ? 'smile' : 'focus'} lx={0.7} ly={0.4} shade={false} />
          <Book x={1230} y={556} w={1040} h={880} a={1}>
            {off < 1 && (
              <g transform={`translate(30 ${-60 - off * 900}) rotate(${-3 - off * 20})`}>
                <rect x={-250} y={-124} width={500} height={248} rx={14} fill="none" stroke="#c9584f" strokeWidth={9} strokeDasharray="5 13" strokeLinecap="round" />
                <Txt x={-120} y={-8} s={74} c="#c9584f">
                  ₹100
                </Txt>
                {[80, 150].map((d) => <circle key={d} cx={d} cy={-24} r={18} fill="none" stroke="#c9584f" strokeWidth={8} />)}
                <path d="M88 28Q115 56 142 28" stroke="#c9584f" strokeWidth={8} fill="none" strokeLinecap="round" />
                <path d={`M-290 -150L${mix(-290, 290, cl(cr * 2))} ${mix(-150, 150, cl(cr * 2))}`} stroke={NAVY} strokeWidth={cr > 0 ? 20 : 0} strokeLinecap="round" />
                {cr > 0.5 && <path d={`M290 -150L${mix(290, -290, cl(cr * 2 - 1))} ${mix(-150, 150, cl(cr * 2 - 1))}`} stroke={NAVY} strokeWidth={20} strokeLinecap="round" />}
              </g>
            )}
            {t > nx - 0.1 && (
              <g>
                <Txt x={30} y={-280} s={84} c="#c23f45" o={pr(t, nx - 0.1, nx + 0.15)}>
                  NEXT LOAN
                </Txt>
                {[0, 1, 2, 3, 4].map((i) => {
                  const p = popIn(t, fo - 0.4 + i * 0.05),
                    f = popIn(t, fo + 0.05 + i * 0.12);
                  return (
                    <g key={i} transform={`translate(${-310 + i * 172} -90) scale(${p})`}>
                      <rect x={-72} y={-72} width={144} height={144} rx={18} fill={i === 4 ? 'url(#qBrass)' : '#fff'} stroke={INK} strokeWidth={6} />
                      {i < 4 && f > 0 && <rect x={-66 * f} y={-66 * f} width={132 * f} height={132 * f} rx={14} fill="url(#qCoral)" />}
                      <Txt x={0} y={24} s={66} c={i === 4 ? '#6d430c' : '#fff'}>
                        {i === 4 ? '1/5' : ''}
                      </Txt>
                    </g>
                  );
                })}
                {t > fo + 0.5 && <path d={`M-380 10V34H${mix(-380, 280, pr(t, fo + 0.5, fo + 0.8))}${t > fo + 0.8 ? 'V10' : ''}`} stroke="#c23f45" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
                <Txt x={-50} y={118} s={68} c="#c23f45" o={pr(t, fo + 0.6, fo + 0.85)}>
                  four fifths
                </Txt>
                <Txt x={30} y={236} s={88} c={NAVY} o={pr(t, six - 0.1, six + 0.15)}>
                  of ₹6,400
                </Txt>
                <Txt x={30} y={366} s={100} c="#c23f45" o={pr(t, wd(16, 'hundred') + 0.1, wd(16, 'hundred') + 0.35)}>
                  = ?
                </Txt>
              </g>
            )}
          </Book>
        </Stage>
        <Day t={t} a={L(16) - 0.2}>
          THURSDAY
        </Day>
      </g>
    );
  }
  // the number tries the empty signs over the shops
  const fi = wd(16, 'five'),
    a3 = wd(16, 'hundred', 2),
    a4 = wd(16, 'twenty'),
    roll = 40 + (t - c1) * 42,
    cx = 230 + (t - c1) * 135,
    S = [1096, 1756].map((q) => q - roll),
    CS = 0.8,
    rx = cx - 296 * CS,
    ry = ROAD - 446 * CS;
  const [nX, nY, air] = hop(t, [[fi - 0.35, S[0], -120], [fi, S[0], 512], [a3 - 0.35, S[0], 512], [a3, S[1], 512, 190], [a4 - 0.34, S[1], 512], [a4 + 0.02, rx, ry, 190], [L(17) + 1, rx, ry]]);
  const fit = t > a4 + 0.02,
    big = fit ? 1 : 1.75 + 0.1 * Math.sin(t * 24) * (1 - air);
  return (
    <g>
      <Paint />
      <Avenue v={fly(t, [[c1, 900, 560, 1.12], [a3, 1000, 560, 1.06], [a4 + 0.1, 980, 590, 1.12], [L(17), 1000, 600, 1.18]])} x={roll}>
        <CarSide t={t} x={cx} y={ROAD - 4} s={CS} roll={(t - c1) * 177} girl={{mood: 'calm', lx: t > fi && t < a4 ? -0.9 : 0.8, ly: -0.9}} teacher={{mood: 'sly', lx: 0.9}} note={0.32}>
          <path d="M-300 -300V-410" stroke={INK} strokeWidth={12} />
          <rect x={-416} y={-496} width={240} height={98} rx={16} fill="#fffdf4" stroke={INK} strokeWidth={6} />
        </CarSide>
        {t > fi - 0.35 && (
          <g transform={`translate(${nX} ${nY}) rotate(${air ? Math.sin(t * 9) * 12 : fit ? 0 : Math.sin(t * 24) * 3}) scale(${big})`}>
            <text textAnchor="middle" y={19} fontSize={52} fontWeight={800} fontFamily={fontFamily} fill="#d3423d" stroke="#fff" strokeWidth={fit ? 0 : 12} paintOrder="stroke" strokeLinejoin="round">
              ₹5,120
            </text>
          </g>
        )}
        {fit && <Sparks t={t} n={7} x={rx - 140} y={ry - 130} w={280} h={60} r={22} />}
      </Avenue>
    </g>
  );
};

/* 17  Friday. "I have a new pupil," says her teacher ... She brakes. Perfectly. */
const S17: React.FC<T> = ({t}) => {
  const c1 = wd(17, 'She', 2) - 0.1,
    pu = wd(17, 'pupil'),
    lo = wd(17, 'loan'),
    five = wd(17, 'Five');
  if (t < c1) {
    const look = kf(t, [[lo, 0], [lo + 0.3, 1], [lo + 0.75, 1], [lo + 0.95, -0.9], [lo + 1.3, -0.9], [lo + 1.5, 1], [c1, 1]]),
      z = kf(t, [[L(17) - 0.4, 1.12], [pu, 1.24], [lo, 1.32], [five, 1.22], [c1, 1.26]]),
      D = ['₹', '5', ',', '1', '2', '0'],
      A = [five - 0.15, five, wd(17, 'thousand') + 0.05, wd(17, 'one'), wd(17, 'and'), wd(17, 'twenty')],
      X = [-172, -96, -42, 14, 84, 166];
    return (
      <g>
        <Paint />
        <Stage id="testground" v={fly(t, [[L(17) - 0.4, 960, 560, 1.06], [c1, 960, 580, 1.22]])} />
        <g transform={`translate(960 600) scale(${z}) translate(-1000 -640)`}>
          <CarFront
            t={t}
            x={1000}
            y={1030}
            s={1}
            plate={0}
            girl={{mood: t > lo + 0.25 ? 'shock' : t > pu ? 'smile' : 'focus', lx: t > lo ? look : t > pu - 0.5 ? 0.8 : 0, turn: t > pu - 0.4 && t < lo + 0.6 ? 0.3 : 0}}
            teacher={{mood: t > pu + 0.2 && t < lo - 0.2 ? 'proud' : 'smile', lx: -0.6}}
            cup={during(t, pu + 0.15, lo - 0.2, 0.3)}
            note={0.32}
            wind={t > lo - 0.1 ? <Ribbon t={t} x={330} y={430} s={1.05 * popIn(t, lo - 0.1)} sum="₹5,120" string={34} /> : null}
          >
            {D.map((d, i) => {
              const p = pr(t, A[i] - 0.22, A[i], ei),
                q = popIn(t, A[i], 0.25);
              return p > 0 ? (
                <text key={i} textAnchor="middle" transform={`translate(${X[i]} ${mix(-900, -322, p) - (q > 0 ? (1 - q) * 20 : 0)})`} fontSize={118} fontWeight={800} fontFamily={fontFamily} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">
                  {d}
                </text>
              ) : null;
            })}
          </CarFront>
        </g>
        <Day t={t} a={L(17) - 0.15}>
          FRIDAY
        </Day>
        <g transform={`translate(1720 170) scale(${popIn(t, wd(17, 'Friday') + 0.25)})`} strokeLinecap="round">
          <circle cx={5} cy={9} r={92} fill="#5a4636" opacity={0.2} />
          <circle r={92} fill="#fffdf4" stroke={INK} strokeWidth={8} />
          {[...Array(12)].map((_, i) => <path key={i} d="M0 -78V-66" stroke={INK} strokeWidth={6} transform={`rotate(${i * 30})`} />)}
          <path d="M0 0V-42" stroke={INK} strokeWidth={12} transform="rotate(295)" />
          <path d="M0 0V-62" stroke="#e2574d" strokeWidth={8} transform="rotate(300)" />
          <circle r={9} fill={INK} />
        </g>
      </g>
    );
  }
  const br = wd(17, 'brakes'),
    ok = wd(17, 'Perfectly'),
    p = kf(t, [[c1, 0], [br, 0.72], [ok - 0.05, 1]], (q) => q),
    x = mix(330, 862, p < 0.72 ? p : 0.72 + 0.28 * eo((p - 0.72) / 0.28)),
    nod = t > br ? Math.exp(-(t - ok) * 5) * Math.sin((t - ok) * 14) * (t > ok ? 1 : 0) : 0,
    v = fly(t, [[c1, 900, 600, 1.08], [br, 980, 620, 1.12], [ok + 0.3, 1180, 680, 1.4], [L(18) + 0.4, 1200, 690, 1.46]]),
    drop = kf(t, [[br, 0], [ok, 1], [ok + 0.75, 1], [ok + 1, 0]], eio);
  return (
    <g>
      <Paint />
      <Stage id="testground" v={v}>
        {t > br && [0, 1, 2, 3].map((i) => <Poof key={i} t={t} a={br + i * 0.07} x={x - 250 - i * 60} y={985} r={80} n={6} c="#efe4d0" />)}
        <g transform={`rotate(${nod * 1.6} ${x + 230} 985)`}>
          <CarSide t={t} x={x} y={986} s={0.86} roll={x} girl={{mood: t > ok ? 'proud' : 'focus', lx: 0.9}} teacher={{mood: t > ok + 1 ? 'smile' : t > br ? 'shock' : 'smile', lx: 0.6, ly: t > br ? 0.6 : 0}} note={0.32} />
        </g>
        {drop > 0.02 && <path d="M0 -20Q17 4 0 14Q-17 4 0 -20Z" fill="#c98a4a" stroke={INK} strokeWidth={3.5} transform={`translate(${x + 156} ${986 - 416 - drop * 78}) scale(1.35)`} />}
        <Cone t={t} x={1358} y={990} s={0.95} mood={t > ok + 0.35 ? 'calm' : 'wow'} />
        {t > ok + 0.35 && t < ok + 1.6 && <Poof t={t} a={ok + 0.4} x={1410} y={930} r={46} n={5} c="#fff" />}
      </Stage>
    </g>
  );
};

/* 18  "Did you put it in the bank?" "All but one note. That was for tea." ... since yesterday. */
const S18: React.FC<T> = ({t}) => {
  const no = wd(18, 'one') - 0.1,
    c1 = wd(18, 'Its') - 0.12,
    c2 = wd(18, 'It', 2) - 0.12;
  if (t < c1) {
    const z = kf(t, [[L(18) - 0.4, 1.5], [no, 1.62], [no + 0.6, 1.66], [c1, 1.76]]),
      out = pr(t, no, no + 0.45, back);
    return (
      <g>
        <Paint />
        <Stage id="testground" v={fly(t, [[L(18) - 0.4, 960, 480, 1.3], [c1, 960, 470, 1.4]])} />
        <g transform={`translate(960 560) scale(${z}) translate(-1000 -560)`}>
          <CarFront t={t} x={1000} y={1030} s={1} girl={{mood: t > no ? 'shock' : 'focus', lx: 1, turn: 0.75}} teacher={{mood: t > no ? 'sly' : 'smile', lx: -0.8}} pose={t > no ? 'note' : 'sit'} note={0.32} wind={t > no ? <Note t={t} x={84} y={262 - out * 26} s={1.45} legs={false} mood={t > wd(18, 'tea') ? 'calm' : 'sleep'} a={sn(t, 1.8) * 4} /> : null} />
        </g>
      </g>
    );
  }
  if (t < c2) {
    const nu = wd(18, 'number'),
      bi = wd(18, 'birthday'),
      v = fly(t, [[c1, 960, 540, 1.1], [c2, 960, 540, 1.22]]);
    return (
      <g>
        <Paint />
        <Stage id="testground" v={v}>
          <Glow x={960} y={480} r={760} c="#fff6c8" o={0.9} />
          <Rays x={960} y={480} n={16} r={800} c="#ffe08a" o={0.5} a={t * 10} w={8} />
          <Note t={t} x={960} y={560} s={3.4} legs={false} mood={t > nu ? 'happy' : 'tired'} a={-3} />
          <Birthday t={t} x={960} y={750} a={bi - 0.05} big={popIn(t, nu - 0.15)} />
          <Confetti t={t} a={bi} x={960} y={620} n={30} v={820} life={1.4} />
        </Stage>
      </g>
    );
  }
  // three moments of Thursday evening. She looks everywhere else
  const A = [c2 + 0.12, wd(18, 'next'), wd(18, 'since')];
  return (
    <g>
      <Paint />
      <Stage id="avenue_blur" v={fly(t, [[c2, 960, 540, 1.1], [L(19), 960, 540, 1.2]])} />
      {A.map((a, i) => {
        const p = popIn(t, a - 0.12),
          X = 340 + i * 620;
        return p > 0 ? (
          <g key={i} transform={`translate(${X} ${540 + (i - 1) * 14}) rotate(${(i - 1) * 2.5}) scale(${p})`}>
            <rect x={-284} y={-404} width={584} height={830} rx={22} fill="#5a4636" opacity={0.24} />
            <rect x={-292} y={-416} width={584} height={830} rx={22} fill="#fffdf4" stroke={INK} strokeWidth={6} />
            <clipPath id={`ph${i}`}>
              <rect x={-264} y={-388} width={528} height={690} rx={10} />
            </clipPath>
            <g clipPath={`url(#ph${i})`}>
              <Pic id={i === 2 ? 'avenue' : 'avenue_blur'} x={[-760, -1250, -330][i]} y={-520} w={1900} />
              <rect x={-264} y={-388} width={528} height={690} fill="#ffb86b" opacity={0.2} />
              <rect x={-264} y={210} width={528} height={100} fill="url(#qRoad)" />
              {i === 0 && (
                <g transform="translate(-206 -150)" stroke={INK} strokeWidth={5}>
                  <rect x={-8} y={60} width={16} height={350} fill="#5d6b78" />
                  <rect x={-40} y={-110} width={80} height={186} rx={20} fill="#4c4a4d" />
                  <circle cy={-70} r={24} fill="#ff5a4d" />
                  <circle cy={-16} r={24} fill="#8a7a4a" />
                  <circle cy={38} r={24} fill="#4f7a56" />
                </g>
              )}
              {i === 1 && [0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M${-250 + k * 92} 250h54l${(k - 2) * 5} 54h-62Z`} fill="#fff" />)}
              <CarFront t={t} x={i === 0 ? 22 : 0} y={i === 1 ? 238 : 268} s={0.54} girl={{mood: 'calm', lx: [-0.9, 0, -0.9][i], ly: [-0.8, 0.9, 0.2][i]}} teacher={{mood: 'smile', lx: 0.7}} note={2 + (i === 1 ? 0.25 * Math.abs(Math.sin(t * 6)) : 0)} />
              {i === 1 && <Snail t={t} x={-60 + (t - a) * 34} y={290} s={0.62} />}
            </g>
            <Txt x={0} y={372} s={42} c={NAVY}>
              {['at the red light', 'at the crossing', 'at her door'][i]}
            </Txt>
          </g>
        ) : null;
      })}
      <Day t={t} a={c2 - 0.05} x={960} y={92}>
        THURSDAY
      </Day>
    </g>
  );
};

/* 19  She gives him another hundred ... Or four days of driving after it? */
const S19: React.FC<T> = ({t}) => {
  const an = wd(19, 'another'),
    sa = wd(19, 'same'),
    he = wd(19, 'he') - 0.1,
    pa = wd(19, 'passes'),
    c1 = wd(19, 'She', 2) - 0.12,
    c2 = wd(19, 'Was') - 0.12;
  if (t < he) {
    // two hands and two notes: the lucky one goes to her, another one goes to him
    const g = pr(t, L(19) - 0.2, an - 0.2, eo),
      sw = pr(t, an, an + 0.7, eio),
      side = pr(t, sa - 0.45, sa, eo),
      arc = Math.sin(sw * Math.PI) * 190,
      hers = mix(mix(1440, 480, sw), 520, side),
      his = mix(mix(mix(230, 480, g), 1440, sw), 1400, side),
      S1 = mix(2.1, 3.3, side),
      Y = mix(696, 740, side);
    return (
      <g>
        <Paint />
        <Stage id="testground" v={fly(t, [[L(19) - 0.4, 960, 480, 1.35], [he, 960, 470, 1.46]])} />
        <Arm x={mix(340, 590, g) - side * 900} y={640} a={-104} s={1.5} />
        <Arm x={1330 + side * 900} y={640} a={104} s={1.5} sleeve="#6fb0d8" />
        <Note t={t} x={his} y={Y + arc * 0.7} s={S1} legs={false} face={false} a={sn(t, 2) * 3} />
        <Note t={t} x={hers} y={Y - arc} s={S1} legs={false} mood={t > sa ? 'happy' : 'calm'} a={-sn(t, 2) * 3} lx={0.7} />
        {side > 0.8 && (
          <g transform={`translate(960 590) scale(${popIn(t, sa - 0.05) * 1.3})`}>
            <circle r={78} fill="#fffdf4" stroke={INK} strokeWidth={7} />
            <path d="M-36 -17H36M-36 17H36" stroke={TEAL} strokeWidth={18} strokeLinecap="round" />
          </g>
        )}
      </g>
    );
  }
  if (t < c1) {
    const z = kf(t, [[he, 1.5], [c1, 1.62]]);
    return (
      <g>
        <Paint />
        <Stage id="testground" v={fly(t, [[he, 960, 480, 1.3], [c1, 960, 470, 1.36]])} />
        <g transform={`translate(960 560) scale(${z}) translate(-1000 -560)`}>
          <CarFront t={t} x={1000} y={1030} s={1} girl={{mood: 'smile', lx: 0.9, turn: 0.7}} teacher={{mood: 'proud', lx: -0.8}} pose="note" wind={<Note t={t} x={84} y={236} s={1.45} legs={false} face={false} a={sn(t, 1.8) * 4} />} />
        </g>
      </g>
    );
  }
  if (t < c2) {
    const fall = pr(t, pa, pa + 0.55, ei),
      ju = Math.abs(Math.sin((t - c1) * 5)),
      v = knock(fly(t, [[c1, 960, 560, 1.05], [c2, 960, 580, 1.14]]), t, pa + 0.5, 8);
    return (
      <g>
        <Paint />
        <Stage id="testground" v={v}>
          <CarFront t={t} x={1290} y={1000} s={0.92} alone teacher={{mood: 'proud', lx: -0.9}} cup={1} plate={fall} />
          {fall >= 1 && <LPlate x={1345} y={1008} s={1} a={84} />}
          <ellipse cx={560} cy={1035} rx={150 - ju * 40} ry={14} fill="#5a4636" opacity={0.24} />
          <Actor t={t} id="girlwin" x={560} y={1035 - ju * 100} s={0.62} mood="laugh" shade={false} />
          <Confetti t={t} a={pa} x={960} y={520} n={46} v={1000} life={1.6} />
        </Stage>
        <Pop t={t} a={pa} x={960} y={160} s={124} c="#ffd23a" edge={NAVY}>
          passed!
        </Pop>
      </g>
    );
  }
  const fo = wd(19, 'four'),
    af = wd(19, 'after'),
    line = pr(t, fo - 0.1, af, lin),
    P = [[-560, 60], [-190, -130], [190, 90], [560, -80]],
    v = fly(t, [[c2, 960, 540, 1.04], [L(20), 960, 550, 1.1]]);
  return (
    <g>
      <Paint />
      <Stage id="terrace_blur" v={v}>
        <g transform="translate(960 540) rotate(-1)" strokeLinejoin="round" strokeLinecap="round">
          <rect x={-800} y={-380} width={1624} height={780} rx={18} fill="#5a4636" opacity={0.22} />
          <path d="M-810 -396L-405 -372L0 -396L405 -372L810 -396V384L405 408L0 384L-405 408L-810 384Z" fill="#fdf3d8" stroke={INK} strokeWidth={7} />
          <path d="M-405 -372V408M0 -396V384M405 -372V408" stroke="#e3d2a8" strokeWidth={5} />
          <path d="M-790 230Q-420 130 -60 250T790 190V378L405 402L0 378L-405 402L-790 378Z" fill="#cde8b5" />
          <path d="M-790 -240Q-300 -150 100 -290T790 -210M-300 -370Q-240 0 -330 392M340 -370Q300 0 400 396" stroke="#efdcae" strokeWidth={30} fill="none" />
          <path d="M-560 60C-480 -90 -330 -160 -190 -130C-20 -90 20 110 190 90C330 70 400 -100 560 -80" pathLength={1} strokeDasharray={`${line} 2`} stroke="#fff" strokeWidth={line > 0.005 ? 32 : 0} fill="none" />
          {line > 0.005 && <path d="M-560 60C-480 -90 -330 -160 -190 -130C-20 -90 20 110 190 90C330 70 400 -100 560 -80" pathLength={1} strokeDasharray={`${line} 2`} stroke={CORAL} strokeWidth={18} fill="none" />}
          {P.map(([x, y], i) => {
            const p = popIn(t, fo - 0.1 + (af - fo) * (i / 3.2));
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${p})`}>
                <circle r={86} fill="#fffdf4" stroke={INK} strokeWidth={7} />
                {i === 0 && <path d="M-46 -8L0 -42L46 -8ZM-36 -2V30M-12 -2V30M12 -2V30M36 -2V30M-48 38H48" stroke={INK} strokeWidth={7} fill="url(#qCard)" />}
                {i === 1 && <Trumpet x={-54} y={-6} s={0.29} a={-8} />}
                {i === 2 && <Bath t={t} x={0} y={42} s={0.19} />}
                {i === 3 && <path d="M-50 -26H6V0H-50ZM10 6H48V28H10ZM8 -20Q16 -14 16 2" stroke={INK} strokeWidth={6} fill="url(#qWater)" />}
                <Sign x={0} y={128} size={40}>
                  {['MON', 'TUE', 'WED', 'THU'][i]}
                </Sign>
              </g>
            );
          })}
        </g>
        <Note t={t} x={kf(t, [[c2, 960], [fo - 0.35, 960], [fo, 230]])} y={kf(t, [[c2, 660], [fo - 0.35, 660], [fo, 1010]])} s={kf(t, [[c2, 2.3], [fo - 0.35, 2.4], [fo, 1.1]])} mood={t > fo ? 'calm' : 'sly'} go={0} />
        <Snail t={t} x={kf(t, [[fo - 0.6, 1880], [L(20) + 0.4, 1420]], lin)} y={1040} s={1.25} card />
      </Stage>
      {t < fo - 0.3 && (
        <Pop t={t} a={wd(19, 'note') - 0.1} x={1290} y={430} s={190} c="#ffd23a" edge={NAVY}>
          ?
        </Pop>
      )}
    </g>
  );
};

/* 20  Now it hangs on her wall ... Here, it has the day off. */
const S20: React.FC<T> = ({t}) => {
  const c1 = wd(20, 'Here') - 0.12,
    na = wd(20, 'name'),
    ba = wd(20, 'bank'),
    ca = wd(20, 'carried'),
    fv = wd(20, 'five'),
    dp = wd(20, 'deposits');
  if (t < c1) {
    const hang = kf(t, [[L(20) - 0.3, 0], [wd(20, 'wall') - 0.1, 1]], eo),
      swing = Math.exp(-(t - wd(20, 'wall')) * 1.6) * Math.sin((t - wd(20, 'wall')) * 7) * (t > wd(20, 'wall') ? 5 : 0),
      v = fly(t, [[L(20) - 0.4, 760, 580, 1.06], [wd(20, 'small'), 800, 480, 1.22], [na + 0.4, 840, 460, 1.4], [ba, 980, 500, 1.12], [ca, 1040, 500, 1.1], [c1, 1040, 490, 1.14]]),
      th = popIn(t, ca - 0.35);
    return (
      <g>
        <Paint />
        <Stage id="room" v={v}>
          <Glow x={870} y={430} r={430} c="#fff3c0" o={0.8} />
          <g transform={`rotate(${swing} 870 190)`}>
            <path d="M770 330L870 200L970 330" stroke={INK} strokeWidth={6} fill="none" strokeLinejoin="round" />
            <circle cx={870} cy={198} r={12} fill="url(#qBrass)" stroke={INK} strokeWidth={4} />
            <LuckyBox t={t} x={870} y={430 + (1 - hang) * 60} s={0.86} name={t > na - 0.05 ? 'TARA' : ''} note="sit" glass />
          </g>
          {t > na && t < na + 1 && [700, 970].map((q) => <Sparks key={q} t={t} n={4} x={q} y={480} w={70} h={110} r={20} />)}
          <Actor t={t} id="girlnote" x={430} y={1050} s={0.55} mood={t > ba ? 'smile' : 'laugh'} lx={0.8} ly={-0.4} a={sn(t, 3) * 0.6} />
          {th > 0 && (
            <g>
              {[[1090, 440, 16], [1130, 420, 26]].map(([x, y, q], i) => (
                <circle key={i} cx={x} cy={y} r={q * cl(th)} fill="#fff" stroke={INK} strokeWidth={5} />
              ))}
              <g transform={`translate(1430 450) scale(${th})`}>
                <path d="M-250 -180Q-290 -330 -120 -340Q0 -420 130 -340Q290 -340 270 -180Q350 -20 270 130Q290 290 110 300Q0 360 -120 300Q-290 290 -260 130Q-320 -20 -250 -180Z" fill="#fff" stroke={INK} strokeWidth={7} />
                {[0, 1, 2, 3, 4].map((i) => {
                  const p = pr(t, ca + i * 0.16, ca + 0.2 + i * 0.16, ei);
                  return p > 0 ? (
                    <g key={i} transform={`translate(0 ${mix(-270, 96 - i * 66, p)})`} opacity={p}>
                      <rect x={-130} y={-60} width={260} height={62} rx={10} fill="url(#qCard)" stroke={INK} strokeWidth={5} />
                      <Txt x={0} y={-14} s={40} c="#fff">
                        ₹100
                      </Txt>
                    </g>
                  ) : null;
                })}
                <Note t={t} x={0} y={266} s={1.15} mood={t > dp ? 'sly' : 'tired'} lx={t > dp ? Math.sin(t * 7) : 0} wave={0} />
              </g>
              <Sign x={1430} y={818} size={46} s={popIn(t, fv - 0.1)}>
                at most ₹500 of deposits
              </Sign>
            </g>
          )}
        </Stage>
      </g>
    );
  }
  const day = wd(20, 'day'),
    end = LE(20) + 1,
    v = fly(t, [[c1, 520, 470, 1.35], [day, 540, 450, 1.45], [end - 0.4, 560, 450, 1.42], [end + 0.6, 960, 540, 1.04], [end + 8, 960, 540, 1.07]]);
  const R: [string, string, string, string][] = [
    ['DEPOSIT', 'the bank owes you', 'url(#qCard)', '#fff'],
    ['RESERVES', 'the part that stays', 'url(#qBrass)', '#6d430c'],
    ['LOANS THAT COME BACK', 'new money, new debt', 'url(#qCoral)', '#fff'],
    ['1 ÷ 0.2 = 5', 'at most', '#fffdf4', NAVY],
  ];
  return (
    <g>
      <Paint />
      <Stage id={t < day - 0.2 ? 'room' : 'room_lit'} v={v} over={t < day + 0.4 ? <g opacity={1 - pr(t, day - 0.2, day + 0.4)}><Pic id="room" x={-96} y={-54} w={2112} /></g> : null}>
        <Glow x={520} y={450} r={460} c="#fff0b8" o={0.85} />
        <path d="M400 340L520 150L640 340" stroke={INK} strokeWidth={6} fill="none" strokeLinejoin="round" />
        <circle cx={520} cy={148} r={12} fill="url(#qBrass)" stroke={INK} strokeWidth={4} />
        <LuckyBox t={t} x={520} y={490} s={1.12} name="TARA" note={t > day ? 'sleep' : 'sit'} glass sign={t > wd(20, 'off')} />
        <Motes t={t} n={20} c="#fff6d0" o={0.7} r={4} />
        {t < end && (
          <g transform={`translate(${1000 + pr(t, end - 0.4, end, ei) * 1300} 450) rotate(3) scale(${popIn(t, c1 + 0.45)})`}>
            <rect x={-206} y={-232} width={424} height={488} rx={18} fill="#5a4636" opacity={0.22} />
            <rect x={-212} y={-240} width={424} height={488} rx={18} fill="#fffdf4" stroke={INK} strokeWidth={5} />
            <clipPath id="mean">
              <rect x={-192} y={-220} width={384} height={360} rx={8} />
            </clipPath>
            <g clipPath="url(#mean)">
              <Pic id="avenue" x={-420 - (t - c1) * 26} y={-330} w={960} />
              <rect x={-192} y={94} width={384} height={50} fill="url(#qRoad)" />
              <g transform={`translate(${-330 + (t - c1) * 200} 0)`}>
                <CarSide t={t} x={0} y={122} s={0.4} roll={(t - c1) * 200} pupil teacher={{mood: 'smile', lx: 0.8}} />
                <Trumpet x={-168} y={-66} s={0.27} a={-6} />
              </g>
            </g>
            <Txt x={0} y={204} s={36} c={NAVY}>
              the others: at work
            </Txt>
          </g>
        )}
        {R.map(([a, b, c, f], i) => {
          const p = pr(t, end + 0.3 + i * 0.75, end + 0.7 + i * 0.75, back);
          return p > 0.01 ? (
            <g key={i} transform={`translate(${1290 + (1 - cl(p)) * 200} ${214 + i * 176}) scale(${p})`}>
              <rect x={-420} y={-68} width={852} height={152} rx={28} fill="#5a4636" opacity={0.2} />
              <rect x={-428} y={-78} width={852} height={152} rx={28} fill={c} stroke={INK} strokeWidth={6} />
              <Txt x={0} y={-8} s={i === 3 ? 62 : 52} c={f}>
                {a}
              </Txt>
              <Txt x={0} y={50} s={42} c={f}>
                {b}
              </Txt>
            </g>
          ) : null;
        })}
      </Stage>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [CORAL, 960, 700]},
  {C: S2, k: 'zoom'},
  {C: S3, from: [BRASS, 1180, 700]},
  {C: S4, k: 'cut'},
  {C: S5, from: [TEAL, 1600, 860]},
  {C: S6, from: [BRASS, 1300, 800]},
  {C: S7, from: [CORAL, 300, 540]},
  {C: S8, k: 'zoom'},
  {C: S9, from: [TEAL, 1080, 250]},
  {C: S10, k: 'dis'},
  {C: S11, from: [CORAL, 700, 500]},
  {C: S12, k: 'zoom'},
  {C: S13, from: ['#6cc9e6', 960, 500]},
  {C: S14, k: 'dis'},
  {C: S15, from: [TEAL, 1690, 520]},
  {C: S16, k: 'dis'},
  {C: S17, from: [CORAL, 700, 500]},
  {C: S18, k: 'cut'},
  {C: S19, from: ['#ffab9d', 960, 540]},
  {C: S20, k: 'zoom'},
];
