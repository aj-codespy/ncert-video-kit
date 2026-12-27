// "Which Violet Flower Is Lying?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, L, LE, Poof, Pop, Rays, Recap, Spark, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Mood, type P, type Scene} from '@kit';
import {Al, BEDS, Ballroom, Bench, Board, Book, Bow, Brush, Bubble, CORAL, Card, Cell, Chair, Child, DeskLamp, Dial, Doorstep, FRAMES, Flower, FoldScreen, Gallery, Gene, Glasshouse, Glyph, Guest, HOTEL_WHITE, Hat, Hotel, Inside, Iris, Jar, Joker, Kid, Lens, Mask, Mic, PLUM, Packet, Paint, Petal, PetalHall, Plant, Pocket, Pod, RED, SKY, Seed, Sheet, Sign, Square, Suitcase, Theatre, Tweezers, Txt, VIOLET, WARM, Water, at, bump, hold, lin, popIn, spot, type Colour, type PlantP} from './cast';

type T = {t: number};
const INK = '#2a1a44',
  LILAC = '#f0e2ff';

/* ---- the two suspects: always 1 on the left in the sky-blue pot, 2 on the right in the coral pot ---- */
const X1 = 560,
  X2 = 1360,
  PY = 1046,
  PS = 1.12;
const Suspects: React.FC<{t: number; one?: Partial<PlantP>; two?: Partial<PlantP>; both?: Partial<PlantP>; x1?: number; x2?: number; y?: number; s?: number}> = ({t, one, two, both, x1 = X1, x2 = X2, y = PY, s = PS}) => (
  <g>
    <Plant t={t} x={x1} y={y} s={s} pot={1} seed={0.2} {...both} {...one} />
    <Plant t={t} x={x2} y={y} s={s} pot={2} seed={0.2} {...both} {...two} />
  </g>
);
/** a small line of plain words on a light plate */
const Note: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; bg?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 40, c = INK, bg = '#fffaf0', children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, ei)),
    w = [...children].reduce((n, q) => n + (/[MW]/.test(q) ? 0.92 : /[ iIl.,:!'1]/.test(q) ? 0.34 : /[A-Z0-9]/.test(q) ? 0.72 : 0.625), 0) * s + s * 1.5;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 2}) scale(${p})`}>
      <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.9} rx={s * 0.6} fill={bg} stroke={PLUM} strokeWidth={5} />
      <Txt x={0} y={s * 0.36} s={s} c={c}>{children}</Txt>
    </g>
  );
};
/** two letters side by side: a genotype */
const Pair: React.FC<{x: number; y: number; s?: number; g: [Colour, Colour] | Colour[]; bg?: boolean}> = ({x, y, s = 1, g, bg = true}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {bg && <rect x={-92} y={-62} width={184} height={124} rx={40} fill={LILAC} stroke={PLUM} strokeWidth={6} />}
      <Glyph k={g[0]} x={-38} y={0} s={0.8} />
      <Glyph k={g[1]} x={40} y={0} s={0.8} />
    </g>
  );

/* 0  Two violet flowers ... Which one is lying? */
const S0: React.FC<T> = ({t}) => {
  const col = wd(0, 'colour'),
    hei = wd(0, 'height'),
    face = wd(0, 'face'),
    hid = wd(0, 'hiding'),
    wh = wd(0, 'white'),
    q = wd(0, 'Which'),
    v = knock(fly(t, [[0, 590, 560, 1.75], [0.9, 600, 555, 1.7], [1.9, 1360, 555, 1.7], [col, 1340, 560, 1.55], [hei - 0.2, 960, 590, 1.16], [hid - 0.3, 960, 590, 1.2], [wh, 960, 560, 1.3], [q - 0.1, 960, 560, 1.26], [q + 0.6, 960, 550, 1.0], [LE(0) + 1, 960, 545, 1.05]]), t, q + 0.12, 14),
    rise = pr(t, q - 0.05, q + 0.45, back),
    fall = pr(t, hid, wh + 0.75, lin),
    py = mix(60, 972, fall),
    see = t > hid + 0.15 && t < q - 0.1,
    whis = t > wh + 0.4 && t < q - 0.1,
    blame = pr(t, q + 0.35, q + 0.75, back),
    mood: Mood = whis ? 'calm' : see ? 'shock' : t > q ? 'worry' : 'happy',
    rul = popIn(t, hei - 0.25) * (1 - pr(t, hid - 0.3, hid)),
    shut = Math.max(bump(t, 1.15, 0.24), bump(t, 2.2, 0.24), bump(t, face - 0.1, 0.3), bump(t, face + 0.3, 0.3)),
    look = (d: number) => (whis ? -d * 0.9 : see ? d : t > q + 0.3 ? d * 0.9 : t > hei - 0.3 ? 0 : d * 0.5),
    ly = whis ? -0.9 : see ? mix(-1, 0.9, fall) : 0;
  return (
    <g>
      <Paint />
      <Glasshouse t={t} v={v} behind={rise > 0 && <Kid t={t} id="sellproud" x={960} y={mix(2050, 1062, rise)} gh={850} mood={t > wd(0, 'lying') - 0.1 ? 'worry' : 'happy'} lx={sn(t, 1.4) * 0.9} shade={0} />}>
        {rul > 0 && (
          <g opacity={cl(rul)}>
            <rect x={930} y={mix(400, 424, rul)} width={60} height={618} rx={8} fill="#ffe39a" stroke={WARM} strokeWidth={6} />
            {[...Array(25)].map((_, i) => <path key={i} d={`M930 ${448 + i * 24}h${i % 5 ? 18 : 34}`} stroke={WARM} strokeWidth={4} />)}
            <path d={`M${960 - 420 * rul} 418H${960 + 420 * rul}`} stroke={CORAL} strokeWidth={9} strokeDasharray="22 14" />
          </g>
        )}
        <Suspects t={t} both={{n: 0}} one={{la: -14, ra: mix(-8, 24, blame), sq: bump(t, col, 0.4) + bump(t, q + 0.05, 0.3), fl: {mood, shut, lx: look(1), ly}}} two={{la: mix(-14, 24, blame), ra: -8, sq: bump(t, col, 0.4) + bump(t, q + 0.05, 0.3), fl: {mood, shut, lx: look(-1), ly}}} />
        {t > face - 0.1 && t < hid && [X1, X2].map((x) => [0, 1, 2].map((i) => <Spark key={x + i} x={x + [-140, 150, 90][i]} y={[470, 500, 400][i]} r={34 * bump(t, face - 0.1 + i * 0.14, 0.9)} c="#fff3a0" />))}
        {t > hid - 0.05 && <Petal x={960 + sn(t, 1.5) * 70 * (1 - fall)} y={py} a={sn(t, 1.5, 0.2) * 40 * (1 - fall)} s={1.7} />}
        {whis && [[X1 + 150, 1], [X2 - 150, -1]].map(([x, d], j) => [0, 1].map((i) => {
          const p = (t * 1.1 + i * 0.5) % 1;
          return <path key={j * 2 + i} transform={`translate(${x + d * p * 50} ${500 - p * 110}) scale(${1.3 * Math.sin(p * Math.PI)})`} d="M0 14V-26L18 -32V6M0 14a9 7 0 1 1 -1 -2M18 6a9 7 0 1 1 -1 -2" stroke={PLUM} strokeWidth={6} fill={PLUM} strokeLinejoin="round" />;
        }))}
      </Glasshouse>
      <Pop t={t} a={col - 0.1} b={hei - 0.25} x={960} y={140} s={110}>SAME COLOUR</Pop>
      <Pop t={t} a={hei - 0.1} b={wd(0, 'innocent') - 0.15} x={960} y={140} s={110}>SAME HEIGHT</Pop>
      <Pop t={t} a={wd(0, 'innocent') - 0.05} b={hid - 0.2} x={960} y={140} s={110}>SAME FACE</Pop>
      <Pop t={t} a={wd(0, 'lying') - 0.05} x={960} y={112} s={130} c="#ffe15a">WHO IS LYING?</Pop>
    </g>
  );
};

/* 1  The woman between them sells pea seeds ... why are some of them white? */
const winters = (t: number) => pr(t, wd(1, 'winter') - 0.2, wd(1, 'winter') + 0.2) * (1 - pr(t, wd(1, 'garden') - 0.1, wd(1, 'spring') - 0.3));
const S1: React.FC<T> = ({t}) => {
  const seeds = wd(1, 'seeds'),
    cutB = wd(1, 'packet') - 0.3,
    al = wd(1, 'Always'),
    cutC = wd(1, 'winter') - 0.32,
    win = wd(1, 'winter'),
    pl = wd(1, 'planted'),
    spr = wd(1, 'spring'),
    cutD = wd(1, 'called') - 0.35,
    whi = wd(1, 'white'),
    some = wd(1, 'some');
  if (t < cutB) {
    const v = fly(t, [[L(1) - 0.4, 960, 560, 1.12], [cutB, 960, 565, 1.3]]);
    return (
      <g>
        <Paint />
        <Glasshouse t={t} v={v} behind={<Kid t={t} id="sellproud" x={960} y={1062} gh={905} mood="happy" lx={sn(t, 1.9) * 0.6} shade={0} />}>
          <Suspects t={t} both={{n: 0}} one={{fl: {lx: 0.8, mood: 'calm'}}} two={{fl: {lx: -0.8, mood: 'calm'}}} />
          {[...Array(9)].map((_, i) => {
            const p = ((t - (L(1) - 0.4)) * 0.62 + i / 9) % 1,
              A = at('sellproud', 960, 1062, 905, 64, 640),
              B = at('sellproud', 960, 1062, 905, 706, 640);
            return <Seed key={i} x={mix(A[0], B[0], p)} y={A[1] - 14 - Math.sin(p * Math.PI) * 120} r={15} a={t * 200 + i * 40} />;
          })}
        </Glasshouse>
        <Note t={t} a={seeds - 0.4} x={960} y={975} s={56}>pea seeds</Note>
      </g>
    );
  }
  if (t < cutC) {
    const v = knock(fly(t, [[cutB, 900, 560, 1.12], [cutC, 960, 560, 1.03]]), t, al, 14),
      from = at('sellproud', 470, 1042, 850, 706, 650);
    return (
      <g>
        <Paint />
        <Doorstep t={t} v={v}>
          {t > al && <Rays x={1240} y={400} n={12} r={900} c="#ffffff" o={0.5 * (1 - pr(t, al, al + 0.9))} a={t * 20} />}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const p = cl((t - cutB - 0.1 - i * 0.36) / 0.9);
            return p > 0 && p < 1 ? <Packet key={i} t={t} x={mix(from[0], 2100, p)} y={from[1] - Math.sin(p * Math.PI * 0.8) * 330 + i * 8} s={0.42 + p * 0.3} a={p * 380} /> : null;
          })}
          <Kid t={t} id="sellproud" x={470} y={1042} gh={850} mood="happy" lx={0.7} a={sn(t, 0.7) * 1.2} />
        </Doorstep>
        <Packet t={t} x={1240} y={mix(1500, 560, pr(t, cutB - 0.05, cutB + 0.45, back))} s={2.35 + 0.1 * bump(t, al, 0.3)} a={-5 + sn(t, 2.4) * 2} w={pr(t, al - 0.06, al + 0.14, lin)} />
      </g>
    );
  }
  const white = (i: number) => (HOTEL_WHITE.includes(i) ? 'v' : 'V') as Colour;
  if (t < cutD) {
    const v = fly(t, [[cutC, 960, 520, 1.0], [win + 0.6, 960, 640, 1.12], [spr - 0.1, 960, 700, 1.3], [spr + 0.5, 960, 600, 1.06], [cutD + 0.3, 960, 600, 1.12]]),
      w = winters(t),
      plant = (i: number) => {
        const a = spr + 0.05 + (i % 12) * 0.045 + Math.floor(i / 12) * 0.07;
        return {k: white(i), grow: pr(t, wd(1, 'garden') + rnd(i) * 0.3, spr + 0.1, eo), open: t < a ? 0 : pr(t, a, a + 0.28, back), hop: bump(t, a, 0.35) * 24, mood: 'happy' as Mood};
      },
      come = pr(t, spr - 0.35, spr + 0.1, eo);
    return (
      <g>
        <Paint />
        <Hotel t={t} v={v} plants={plant}>
          {come > 0 && <Kid t={t} id="manjoy" x={mix(2300, 1640, come)} y={976} gh={760} mood={t > spr + 1 ? 'shock' : 'laugh'} a={sn(t, 0.6) * 2} lx={-0.7} ly={0.6} />}
          {come > 0 && BEDS.slice(-2).map((q) => {
            const {hop, ...c} = plant(q.i);
            return <Child key={q.i} t={t} x={q.x} y={q.y - hop} s={q.s} fs={1.15} pot={null} seed={q.i} {...c} />;
          })}
          {w > 0 && <rect x={-100} y={-60} width={2120} height={1200} fill="#cfe4ff" opacity={0.42 * w} />}
          {BEDS.map((b) => {
            const a = pl - 0.35 + rnd(b.i) * 0.5,
              p = pr(t, a, a + 0.45, ei);
            return t > a && t < spr - 0.5 ? <Seed key={b.i} x={b.x} y={mix(-60, b.y - 2, p)} r={9 * b.s + 3} a={p * 300} /> : null;
          })}
          {w > 0 && [...Array(70)].map((_, i) => {
            const Y = (rnd(i * 3) * 1140 + t * (120 + rnd(i) * 120)) % 1140;
            return <circle key={i} cx={rnd(i * 7) * 1960 + sn(t, 3, rnd(i)) * 30} cy={Y - 30} r={4 + rnd(i * 5) * 6} fill="#ffffff" opacity={0.95 * w} />;
          })}
          {[...Array(6)].map((_, i) => {
            const b = BEDS[HOTEL_WHITE[i]];
            return <Spark key={i} x={b.x + 5} y={b.y - 96 * b.s} r={70 * bump(t, spr + 0.3 + i * 0.09, 0.6)} c="#ffffff" />;
          })}
        </Hotel>
        <Pop t={t} a={win} b={pl} x={960} y={140} s={110}>WINTER</Pop>
        <Pop t={t} a={spr} b={cutD} x={960} y={140} s={110} c="#ffe15a">SPRING</Pop>
      </g>
    );
  }
  /* the telephone call, in two halves */
  const p = pr(t, cutD, cutD + 0.4, eo),
    side = pr(t, some - 0.1, some + 0.35),
    mx = mix(1010, 1282, side),
    vl = fly(t, [[cutD, 960, 560, 1.0], [LE(1) + 1, 960, 590, 1.05]], 0.5),
    vr = fly(t, [[cutD, 960, 560, 1.02], [LE(1) + 1, 960, 540, 1.08]], 0.5),
    wave = t > whi - 0.15;
  return (
    <g>
      <Paint />
      <clipPath id="s1l"><path d={`M-10 -10H${1010 * p}L${910 * p} 1090H-10Z`} /></clipPath>
      <clipPath id="s1r"><path d={`M${1930 - 920 * p} -10H1930V1090H${1930 - 1020 * p}Z`} /></clipPath>
      <g clipPath="url(#s1l)">
        <g transform="translate(-440 0)">
          <Hotel t={t} v={vl} plants={(i) => ({k: white(i), grow: 1, open: 1, hop: wave && HOTEL_WHITE.includes(i) ? Math.abs(sn(t, 0.7, i * 0.07)) * 34 : 0, mood: HOTEL_WHITE.includes(i) ? 'happy' : 'calm', fs: HOTEL_WHITE.includes(i) && wave ? 1.3 : 1.15})}>
            <Kid t={t} id="manphone" x={mx} y={1064} gh={800} flip mood={wave ? 'shock' : side > 0.5 ? 'worry' : 'calm'} lx={wave ? -0.9 : 0.4} a={side > 0 && side < 1 ? Math.sin(side * Math.PI) * 4 : 0} />
          </Hotel>
        </g>
      </g>
      <g clipPath="url(#s1r)">
        <g transform="translate(478 0)">
          <Glasshouse t={t} v={vr} behind={<Kid t={t} id="sellcall" x={960} y={1070} gh={930} mood={wave ? 'shock' : 'worry'} lx={-0.4} a={wave ? sn(t, 0.16) * 0.8 : 0} shade={0} />}>
            <Suspects t={t} s={0.86} x1={640} x2={1290} both={{n: 0}} one={{fl: {lx: -0.9, ly: -0.6}}} two={{fl: {lx: 0.9, ly: -0.6}}} />
          </Glasshouse>
        </g>
      </g>
      <path d={`M${1010 * p + 4} -10L${910 * p + 4} 1090`} stroke="#fffaf0" strokeWidth={18} />
      <path d={`M960 ${-10}C${930 + sn(t, 0.5) * 24} 120 ${1000 - sn(t, 0.5) * 24} 160 958 250`} stroke="none" fill="none" />
      <Bubble x={mix(290, 480, side)} y={130} w={460} h={130} tail={150} s={popIn(t, wd(1, 'Madam') - 0.1)}>
        <Txt x={0} y={18} s={56} c={INK}>{t < wd(1, 'why') - 0.05 ? 'Madam...' : 'Why white?'}</Txt>
      </Bubble>
      {t > whi && <Pop t={t} a={whi} x={1440} y={100} s={100} c="#ffffff">WHITE?</Pop>}
    </g>
  );
};

/* 2  All her seeds come from these two plants ... and no pea plant has ever confessed */
const S2: React.FC<T> = ({t}) => {
  const two = wd(2, 'two'),
    dive = wd(2, 'Peas') - 0.05,
    pol = wd(2, 'pollinate'),
    each = wd(2, 'each') - 0.25,
    mo = wd(2, 'mother'),
    fa = wd(2, 'father'),
    sec = wd(2, 'secret'),
    cutC = wd(2, 'One') - 0.2,
    v1 = wd(2, 'violet'),
    v2 = wd(2, 'violet', 2),
    con = wd(2, 'And', 2) - 0.12;
  if (t < each) {
    const v = fly(t, [[L(2) - 0.4, 960, 640, 1.16], [dive, 960, 620, 1.05]]),
      vb = fly(t, [[dive, 1020, 560, 1.5], [pol, 960, 560, 1.12], [each, 980, 500, 1.2]]),
      n = popIn(t, two - 0.05),
      st: P = [960 + 34 * 2.3, 1010 - 366 * 2.3];
    return (
      <g>
        <Paint />
        <Glasshouse t={t} v={v} behind={<Kid t={t} id="sellproud" x={960} y={1062} gh={905} mood="worry" ly={0.6} lx={sn(t, 1.6) * 0.8} shade={0} />}>
          <Suspects t={t} both={{n, sq: bump(t, two - 0.05, 0.35)}} one={{fl: {lx: 0.7, ly: 0.6}}} two={{fl: {lx: -0.7, ly: 0.6}}} />
          {[...Array(26)].map((_, i) => {
            const d = i % 2 ? -1 : 1,
              a = L(2) - 0.15 + i * 0.055,
              p = pr(t, a, a + 0.8, eo),
              row = i < 12 ? 0 : i < 20 ? 1 : 2,
              nx = 960 + ((i < 12 ? i - 5.5 : i < 20 ? i - 15.5 : i - 22.5) * 27);
            return p > 0 ? <Seed key={i} x={mix(d > 0 ? X1 + 100 : X2 - 100, nx, p)} y={1062 - row * 22} r={14} a={p * 540 * d} /> : null;
          })}
        </Glasshouse>
        <Iris id="s2i" x={960} y={500} p={pr(t, dive, dive + 0.7, ei)}>
          <PetalHall t={t} v={vb}>
            <Inside t={t} x={960} y={1010} s={2.3} shake={t > pol - 0.2 ? 1 : 0} dust={pr(t, pol + 0.4, each - 0.2, lin)} />
            {[...Array(26)].map((_, i) => {
              const d = (i % 10) < 5 ? (i % 10) - 5 : (i % 10) - 4,
                A: P = [960 + d * 40 * 2.3, 1010 + (-340 + Math.abs(d) * 17 + (i % 2) * 24) * 2.3],
                a = pol - 0.1 + i * 0.045,
                p = pr(t, a, a + 0.75, lin);
              return p > 0 && p < 1 ? <circle key={i} cx={mix(A[0], st[0] + (rnd(i) - 0.5) * 40, p)} cy={mix(A[1], st[1], p) - Math.sin(p * Math.PI) * 110} r={11} fill="url(#hPol)" stroke="#8a5206" strokeWidth={3} /> : null;
            })}
          </PetalHall>
          <Pop t={t} a={pol} b={each} x={960} y={985} s={96}>SELF-POLLINATION</Pop>
        </Iris>
      </g>
    );
  }
  if (t < cutC) {
    const v = fly(t, [[each, 960, 560, 1.04], [cutC, 960, 560, 1.12]]),
      tag = (x: number, a: number, w: string, dy: number, c: string) => (
        <g transform={`translate(${x} ${dy}) rotate(${sn(t, 1.6, dy) * 3}) scale(${popIn(t, a - 0.08)})`}>
          <path d="M-96 0H-60" stroke={PLUM} strokeWidth={5} />
          <rect x={-66} y={-34} width={220} height={68} rx={14} fill={c} stroke={PLUM} strokeWidth={5} />
          <circle cx={-46} cy={0} r={8} fill="#fff" stroke={PLUM} strokeWidth={4} />
          <Txt x={56} y={16} s={42} c={INK}>{w}</Txt>
        </g>
      );
    return (
      <g>
        <Paint />
        <Glasshouse t={t} v={v} blur>
          <path d="M-400 900H2320V1500H-400Z" fill="#f7f4f1" stroke="#c9c2cf" strokeWidth={6} />
          <Suspects t={t} y={1010} s={1.18} x1={480} x2={1360} one={{fl: {lx: 0.2, ly: -0.8, mood: 'happy'}}} two={{fl: {lx: 0.2, ly: -0.8, mood: 'happy'}}} />
          {[480, 1360].map((x, i) => (
            <g key={x}>
              <Bow a={[x + 100, 420]} m={[x + 12, 40]} b={[x - 78, 412]} p={pr(t, each + 0.1, each + 0.75, eio)} c={i ? CORAL : SKY} w={15} />
              {tag(x + 190, mo, 'mother', 660, '#ffd6e4')}
              {tag(x + 190, fa, 'father', 750, '#cfeaff')}
            </g>
          ))}
        </Glasshouse>
      </g>
    );
  }
  if (t < con) {
    const go = pr(t, v1 + 0.22, v2 - 0.02),
      fx = mix(871, 1561, go),
      fy = 610,
      r = 160,
      gh = 1080,
      ang = 58,
      dx = -Math.sin((ang * Math.PI) / 180) * 1.95 * r,
      dy = Math.cos((ang * Math.PI) / 180) * 1.95 * r,
      up = pr(t, wd(2, 'best') - 0.2, wd(2, 'lens') + 0.2, back),
      lx = mix(fx - 640, fx, up),
      ly = mix(fy + 60, fy, up),
      [px, py] = hold('selllens', gh, 583, 335, lx + dx, ly + dy),
      v = fly(t, [[cutC, 960, 560, 1.0], [sec, 960, 560, 1.05], [v1, 1000, 560, 1.12], [con, 1100, 560, 1.12]]),
      eye = 1 - pr(t, v1 - 0.5, v1 - 0.2);
    return (
      <g>
        <Paint />
        <Glasshouse t={t} v={v} blur>
          <Suspects t={t} y={1180} s={1.16} x1={855} x2={1545} one={{fl: {lx: -0.6, mood: 'calm', shut: 0}}} two={{fl: {lx: -0.6, mood: 'calm'}}} />
          <path d="M-400 1120H2320V1700H-400Z" fill="#f7f4f1" stroke="#c9c2cf" strokeWidth={6} />
          <Kid t={t} id="selllens" x={px} y={py + sn(t, 0.36) * 4 * Math.sin(go * Math.PI)} gh={gh} mood="calm" lx={0.8} ly={0.3} shade={0} />
          <Lens id="s2l" x={lx} y={ly} r={r} a={ang}>
            <rect x={-400} y={-400} width={800} height={800} fill="#dff0dc" />
            {[871, 1561].map((x, i) => Math.abs(x - lx) < 260 && <Flower key={i} t={t} x={(x - lx) * 2.1} y={(fy - ly) * 2.1 + 20} s={2.1} lx={-0.4} ly={0.2} mood="calm" seed={0.3} />)}
            {go < 0.05 && up > 0.9 && [0, 1].map((i) => <path key={i} transform={`translate(${-90 + i * 175} ${-60 + i * 30}) scale(1.2)`} d="M0 -18C10 -4 12 4 0 12C-12 4 -10 -4 0 -18Z" fill="#dff6ff" stroke="#4aa3c8" strokeWidth={3} opacity={1 - pr(t, v1 - 0.6, v1 - 0.2)} />)}
          </Lens>
        </Glasshouse>
        <Pop t={t} a={sec - 0.1} b={wd(2, 'But')} x={960} y={150} s={120} c="#ffe15a">ONE SECRET</Pop>
        <Pop t={t} a={v1 - 0.05} b={con} x={600} y={140} s={110} c="#e2c4ff">VIOLET</Pop>
        <Pop t={t} a={v2 - 0.05} b={con} x={1330} y={140} s={110} c="#e2c4ff">VIOLET</Pop>
      </g>
    );
  }
  const c2 = wd(2, 'confessed'),
    v = knock(fly(t, [[con, 960, 590, 1.12], [LE(2) + 1, 960, 600, 1.2]]), t, con + 0.12, 8),
    on = t > con + 0.1 && !(t > con + 0.2 && t < con + 0.27) ? 1 : 0,
    glass = popIn(t, c2 - 0.35);
  return (
    <g>
      <Paint />
      <Glasshouse t={t} v={v} behind={<Kid t={t} id="sellthink" x={960} y={1066} gh={905} mood="sly" lx={sn(t, 1.7) * 0.9} shade={0} />}>
        <DeskLamp x={170} y={1050} s={1.25} on={on} />
        <DeskLamp x={1750} y={1050} s={1.25} on={on} flip />
        <Suspects t={t} one={{fl: {mood: glass > 0.5 ? 'happy' : 'worry', lx: -0.6, ly: -0.3}, ra: mix(-8, -30, glass)}} two={{fl: {mood: glass > 0.5 ? 'happy' : 'worry', lx: 0.6, ly: -0.3}, la: mix(-14, -30, glass)}} />
        {glass > 0 && <Water x={X1 + 170} y={1058} s={1.1 * glass} />}
        {glass > 0 && <Water x={X2 - 170} y={1058} s={1.1 * glass} />}
      </Glasshouse>
      {[430, 1500].map((x, i) => <Bubble key={x} x={x} y={150} w={400} h={120} tail={i ? -30 : 30} s={popIn(t, c2 - 0.15 + i * 0.12)}><Txt x={0} y={17} s={48} c={INK}>No comment.</Txt></Bubble>)}
    </g>
  );
};

/* 3  Two copies of a gene ... Capital V for violet. Small v for white */
const S3: React.FC<T> = ({t}) => {
  const two = wd(3, 'copies') - 0.35,
    one = wd(3, 'one') - 0.05,
    ea = wd(3, 'each', 2) - 0.1,
    cut = wd(3, 'gene', 2) - 0.25,
    ver = wd(3, 'versions'),
    al = wd(3, 'alleles'),
    cap = wd(3, 'Capital'),
    sm = wd(3, 'Small');
  if (t < cut) {
    const v = fly(t, [[L(3) - 0.4, 960, 500, 1.3], [two - 0.3, 960, 560, 1.06], [cut, 960, 570, 1.1]]),
      p1 = pr(t, one, one + 0.75, eo),
      p2 = pr(t, ea, ea + 0.75, eo),
      sit = (p: number, d: number): P => [mix(d < 0 ? -140 : 2060, d < 0 ? 500 : 1420, p), 748 - Math.sin(p * Math.PI) * 200],
      A = sit(p1, -1),
      B = sit(p2, 1);
    return (
      <g>
        <Paint />
        <PetalHall t={t} v={v}>
          <Plant t={t} x={960} y={1012} s={1.12} pot={0} sq={bump(t, two + 0.3, 0.3)} fl={{mood: t > one ? 'happy2' : 'happy', lx: t > ea ? 0.8 : t > one ? -0.8 : 0, ly: 0.4}} />
          {[500, 1420].map((x, i) => (
            <g key={x} opacity={popIn(t, two + i * 0.2) > 0 ? 1 : 0}>
              <ellipse cx={x} cy={1004} rx={110} ry={16} fill="#3b2a55" opacity={0.18} />
              <Chair x={x} y={mix(-300, 1000, pr(t, two + i * 0.2, two + 0.35 + i * 0.2, back))} s={1.25} c={i ? '#ffb59c' : '#ffd24a'} />
            </g>
          ))}
          {t > one && <Cell t={t} kind="p" x={A[0]} y={A[1]} r={112} a={(1 - p1) * -500} />}
          {t > one && <Gene t={t} x={A[0]} y={A[1]} s={0.92} />}
          {t > ea && <Cell t={t} kind="e" x={B[0]} y={B[1]} r={122} a={(1 - p2) * 300} />}
          {t > ea && <Gene t={t} x={B[0]} y={B[1]} s={0.92} />}
        </PetalHall>
        <Pop t={t} a={two + 0.1} b={cut} x={960} y={140} s={105}>TWO COPIES</Pop>
        <Note t={t} a={one + 0.35} b={cut} x={400} y={500} s={46}>from the pollen</Note>
        <Note t={t} a={ea + 0.35} b={cut} x={1520} y={500} s={46}>from the egg cell</Note>
      </g>
    );
  }
  const v = knock(fly(t, [[cut, 960, 640, 1.22], [ver, 960, 640, 1.3], [al, 960, 600, 1.1], [cap, 800, 640, 1.22], [sm, 1000, 640, 1.16], [LE(3) + 1, 960, 610, 1.1]]), t, cap + 0.06, 16),
    turn = al - 0.12,
    q = pr(t, cut, turn, ei),
    big = popIn(t, turn, 0.3),
    xV = 700,
    xv = kf(t, [[sm - 0.25, 1560], [sm + 0.75, 1210]], lin),
    walk = t > sm - 0.25 && t < sm + 0.75 ? 1 : 0,
    drop = pr(t, cap - 0.4, cap + 0.06, ei),
    bow = bump(t, cap + 0.75, 0.6);
  return (
    <g>
      <Paint />
      <Theatre t={t} v={v} spots={[[xV, 992, pr(t, cap - 0.2, cap + 0.1)]]} behind={t > sm - 0.25 && <Chair x={xv + 118} y={986} s={0.62} c="#bcd3f7" />}>
        {t < turn && [-1, 1].map((d) => <Gene key={d} t={t} x={960 + d * mix(210, 230, q)} y={650} s={2.0} a={q * 720 * d} />)}
        {big > 0 && <Glyph k="V" x={750} y={650} s={2.6 * big * (1 - pr(t, cap - 0.25, cap - 0.05))} />}
        {big > 0 && <Glyph k="v" x={1170} y={650} s={2.6 * big * (1 - pr(t, sm - 0.45, sm - 0.2))} />}
        <Poof t={t} a={turn - 0.05} x={750} y={650} r={150} />
        <Poof t={t} a={turn - 0.05} x={1170} y={650} r={150} seed={4} />
        {t > cap - 0.4 && <Al t={t} k="V" x={xV} y={mix(-100, 992, drop)} s={1.85} sq={bump(t, cap + 0.04, 0.3)} a={bow * 16} mood={bow > 0 ? 'laugh' : 'happy2'} hl={bow > 0 ? [-40, -110] : [-104, -150 + sn(t, 0.7) * 12]} hr={[108, -150 - sn(t, 0.7) * 12]} lx={0.2} />}
        {t > sm - 0.25 && <Al t={t} k="v" x={xv} y={992} s={1.85} go={walk} mood={walk ? 'worry' : 'calm'} lx={walk ? -0.6 : 0.5} hr={walk ? [92, -86] : [70, -52]} seed={0.4} />}
        <Sparks t={t} n={t > cap && t < sm ? 9 : 0} x={xV - 230} y={560} w={460} h={360} r={26} />
      </Theatre>
      <Pop t={t} a={ver - 0.3} b={al - 0.25} x={960} y={140} s={100}>TWO VERSIONS</Pop>
      <Pop t={t} a={al - 0.05} x={960} y={140} s={125} c="#ffe15a">ALLELES</Pop>
      <Note t={t} a={wd(3, 'violet') - 0.05} x={430} y={400} s={56} bg="#e6d0ff">V = violet</Note>
      <Note t={t} a={wd(3, 'white') - 0.05} x={1440} y={470} s={56} bg="#ffffff">v = white</Note>
      <Note t={t} a={cap + 0.4} x={1500} y={1015} s={30}>V / v here. Fig. 4.5 draws W / w</Note>
    </g>
  );
};

/* 4  Two violets, two whites. And one of each? No. Full violet */
const S4: React.FC<T> = ({t}) => {
  const a1 = wd(4, 'violets') - 0.15,
    f1 = wd(4, 'flower') - 0.1,
    a2 = wd(4, 'whites') - 0.15,
    f2 = wd(4, 'one') - 0.1,
    a3 = wd(4, 'one', 2) - 0.1,
    th = wd(4, 'expect') - 0.15,
    bet = wd(4, 'between'),
    no = wd(4, 'No'),
    full = wd(4, 'Full'),
    v = knock(fly(t, [[L(4) - 0.4, 960, 600, 1.0], [f1, 900, 620, 1.08], [a2 + 0.2, 1020, 620, 1.08], [a3 + 0.2, 960, 620, 1.05], [bet, 960, 560, 1.0], [no, 960, 570, 1.04], [full + 0.1, 960, 640, 1.16], [LE(4) + 1, 960, 630, 1.1]]), t, no + 0.05, 20),
    jump = (k: Colour, a: number, x0: number, i: number) => {
      const p = pr(t, a, a + 0.5, lin);
      if (t < a - 0.6 || p >= 1) return null;
      return <Al key={k + a + i} t={t} k={k} x={mix(x0, 960 + (i ? 60 : -60), p)} y={988 - Math.sin(p * Math.PI) * 620 * (p < 0.5 ? 1 : 1)} s={1.25} go={t < a ? 1 : 0} mood="happy" seed={i * 0.4} a={p * 20 * (x0 < 960 ? 1 : -1)} />;
    },
    out = (a: number, x: number) => {
      const p = pr(t, a, a + 0.5, back);
      return {p, x: mix(960, x, p)};
    },
    F1 = out(f1, 330),
    F2 = out(f2, 1590),
    F3 = pr(t, full - 0.1, full + 0.35, back),
    shake = [a1, a2, a3].reduce((n, a) => n + bump(t, a + 0.45, 0.45) * Math.sin(t * 60) * 7, 0),
    cloud = popIn(t, th, 0.45) * (1 - pr(t, no + 0.32, no + 0.55, ei)),
    tip = pr(t, no + 0.16, no + 0.55, ei);
  return (
    <g>
      <Paint />
      <Theatre t={t} v={v} spots={[[F1.x, 1000, F1.p], [F2.x, 1000, F2.p], [960, 1010, F3]]} behind={
        <g>
          {jump('V', a1, 560, 0)}
          {jump('V', a1 + 0.14, 420, 1)}
          {jump('v', a2, 1360, 1)}
          {jump('v', a2 + 0.14, 1500, 0)}
          {jump('V', a3, 620, 0)}
          {jump('v', a3 + 0.14, 1300, 1)}
          {F3 > 0 && <Rays x={975} y={520} n={14} r={800} c="#fff3a0" o={0.6 * bump(t, full, 1.6)} a={t * 24} />}
          <FoldScreen x={960} y={975} shake={shake} />
          {[a1, a2, a3].map((a) => <Poof key={a} t={t} a={a + 0.5} x={960} y={440} r={150} c="#fff3c4" />)}
        </g>
      }>
        {F1.p > 0 && <Plant t={t} x={F1.x} y={1010} s={0.92 * cl(F1.p + 0.2)} pot={0} fl={{mood: t > full ? 'happy2' : 'happy', lx: 0.7}} sq={bump(t, f1 + 0.4, 0.3)} />}
        {F2.p > 0 && <Plant t={t} x={F2.x} y={1010} s={0.92 * cl(F2.p + 0.2)} k="v" pot={0} fl={{mood: 'happy', lx: -0.7}} sq={bump(t, f2 + 0.4, 0.3)} />}
        <Pair x={330} y={360} s={popIn(t, f1 + 0.3) * 1.05} g={['V', 'V']} />
        <Pair x={1590} y={360} s={popIn(t, f2 + 0.3) * 1.05} g={['v', 'v']} />
        {F3 > 0 && <Plant t={t} x={960} y={1034} s={1.06 * cl(F3 + 0.1)} pot={0} fl={{mood: 'happy2'}} sq={bump(t, full + 0.25, 0.3)} ra={20} la={20} />}
      </Theatre>
      {cloud > 0 && (
        <g transform={`translate(${960 + tip * 420} ${330 + tip * 420}) rotate(${tip * 74}) scale(${cloud})`}>
          <g fill="#ffffff" stroke={PLUM} strokeWidth={6}>
            <circle cx={-90} cy={250} r={18} />
            <circle cx={-120} cy={205} r={28} />
            <path d="M-230 70C-300 60 -300 -50 -220 -60C-220 -150 -110 -170 -70 -120C-30 -190 90 -180 110 -110C190 -150 280 -70 230 0C290 70 210 150 130 120C90 180 -30 180 -60 130C-130 180 -230 140 -230 70Z" />
          </g>
          <g transform="translate(0 -14)" opacity={pr(t, th + 0.2, bet, lin)}>
            <g transform={`rotate(${bump(t, bet, 0.8) * 14})`}>
              <Flower t={t} s={0.95} k="v" mood={t > no ? 'shock' : 'happy'} />
              <path d="M0 66C-34 68 -112 44 -116 -14C-119 -70 -66 -102 -24 -94Q-8 -91 0 -78Q8 -91 24 -94C66 -102 119 -70 116 -14C112 44 34 68 0 66ZM-4 34C-60 26 -66 118 0 116C66 118 60 26 4 34Z" transform="scale(.95)" fill="#c79bef" opacity={0.5} />
            </g>
          </g>
          {t > no - 0.05 && [-1, 1].map((d) => <path key={d} d={`M${-d * 140} -130L${mix(-d * 140, d * 140, pr(t, no - 0.05 + (d + 1) * 0.05, no + 0.08 + (d + 1) * 0.05, lin))} ${mix(-130, 130, pr(t, no - 0.05 + (d + 1) * 0.05, no + 0.08 + (d + 1) * 0.05, lin))}`} stroke={RED} strokeWidth={34} strokeLinecap="round" />)}
        </g>
      )}
      <Pop t={t} a={wd(4, 'something') - 0.1} b={no - 0.05} x={960} y={78} s={72}>SOMETHING IN BETWEEN?</Pop>
      <Pop t={t} a={no - 0.02} b={full - 0.05} x={960} y={110} s={150} c="#ff6a5c">NO.</Pop>
      <Pop t={t} a={full - 0.05} x={960} y={120} s={128} c="#e2c4ff">FULL VIOLET</Pop>
      <Pair x={1290} y={360} s={popIn(t, full + 0.35) * 1.1} g={['V', 'v']} />
    </g>
  );
};

/* 5  Dominant does all the talking; recessive is there, but silent */
const S5: React.FC<T> = ({t}) => {
  const dom = wd(5, 'dominant'),
    talk = wd(5, 'does'),
    swing = wd(5, 'The', 2) - 0.1,
    rec = wd(5, 'recessive'),
    there = wd(5, 'there'),
    sil = wd(5, 'silent'),
    v = knock(fly(t, [[L(5) - 0.4, 760, 690, 1.45], [dom, 790, 660, 1.32], [talk, 850, 610, 1.1], [swing, 850, 610, 1.12], [rec - 0.2, 1240, 700, 1.42], [sil, 1210, 690, 1.45], [LE(5) + 1, 1180, 690, 1.5]]), t, dom, 16),
    loud = t > L(5) - 0.2 && t < swing,
    hush = t > sil - 0.2,
    say = [wd(5, 'violet'), dom, talk, wd(5, 'all'), wd(5, 'talking')],
    card = popIn(t, sil + 0.12);
  return (
    <g>
      <Paint />
      <Theatre t={t} v={v} spots={[[760, 994, 1]]}>
        {loud && [0, 1, 2, 3].map((i) => {
          const p = (t * 1.2 + i / 4) % 1;
          return <g key={i} fill="none" stroke="#ff7a62" strokeWidth={10 * (1 - p) + 2} opacity={(1 - p) * 0.8} strokeLinecap="round">{[-1, 1].map((d) => <path key={d} d={`M${880 + d * (70 + p * 330)} ${560 - p * 150}Q${880 + d * (110 + p * 420)} 660 ${880 + d * (70 + p * 330)} ${760 + p * 150}`} />)}</g>;
        })}
        {/* v has been sitting in V's shadow all the time */}
        <path d="M800 996L1420 1000Q1470 1016 1400 1030L820 1026Z" fill="#3b2a55" opacity={0.2} />
        <Chair x={1290} y={992} s={0.95} c="#bcd3f7" />
        <Al t={t} k="v" x={1290} y={948} s={1.3} mood={hush ? 'calm' : 'happy'} ly={hush ? 0 : 0.9} lx={hush ? -0.4 : sn(t, 1.6) * 0.5} hl={[-46, -48]} hr={card > 0.1 ? [84, -132] : [46, -48]} seed={0.6}>
          <g>
            <Book x={0} y={-34} s={0.78} p={hush ? (t - sil) * 1.4 : ((t * 0.7) % 1.6)} />
            {card > 0 && (
              <g transform={`translate(98 -178) scale(${card}) rotate(6)`}>
                <rect x={-48} y={-40} width={96} height={74} rx={10} fill="#fffaf0" stroke={PLUM} strokeWidth={5} />
                <circle cx={0} cy={8} r={10} fill={PLUM} />
              </g>
            )}
          </g>
        </Al>
        <Al t={t} k="V" x={760} y={994} s={2.0} mood={loud ? (sn(t, 0.32) > -0.2 ? 'laugh' : 'happy2') : hush ? 'shock' : 'happy2'} hl={loud ? [-120, -170 + sn(t, 0.5) * 24] : [-84, -60]} hr={[60, -44]} sq={loud ? sn(t, 0.32) * 0.18 : hush ? -0.5 * pr(t, sil - 0.2, sil + 0.4) : 0} lx={hush ? 0.9 : 0} />
        <Mic x={885} y={1006} s={1.05} h={165} />
      </Theatre>
      {say.map((a, i) => {
        const X = [330, 1330, 420, 1500, 1210][i],
          Y = [520, 330, 330, 560, 760][i],
          q = popIn(t, a - 0.05) * (1 - pr(t, swing - 0.1, swing + 0.15));
        return <Bubble key={i} x={X} y={Y} w={250} h={170} s={q * 0.95} tail={X < 760 ? 70 : -70}><Flower t={t} x={0} y={-6} s={0.52} mini mood="laugh" /></Bubble>;
      })}
      <Pop t={t} a={dom - 0.05} b={swing} x={960} y={130} s={140} c="#e2c4ff">DOMINANT</Pop>
      <Pop t={t} a={rec - 0.05} b={sil - 0.2} x={960} y={130} s={130}>RECESSIVE</Pop>
      <Note t={t} a={there - 0.05} b={sil - 0.2} x={1480} y={430} s={54}>still here</Note>
      <Pop t={t} a={sil - 0.05} x={960} y={150} s={64}>silent</Pop>
    </g>
  );
};

/* 6  Phenotype and genotype, homozygous and heterozygous */
const S6: React.FC<T> = ({t}) => {
  const same = wd(6, 'same'),
    dif = wd(6, 'different'),
    phe = wd(6, 'phenotype'),
    car = wd(6, 'carries'),
    gen = wd(6, 'genotype'),
    cutC = wd(6, 'Two', 2) - 0.25,
    ho = wd(6, 'homozygous'),
    he = wd(6, 'heterozygous'),
    ea = wd(6, 'One') - 0.1,
    coat = wd(6, 'coat'),
    wh = wd(6, 'white'),
    poc = wd(6, 'pocket');
  if (t < cutC) {
    const inn = pr(t, L(6) - 0.3, wd(6, 'flowers') + 0.1),
      curt = bump(t, same - 0.15, 0.75),
      v = fly(t, [[L(6) - 0.4, 960, 600, 1.0], [same, 960, 600, 1.12], [dif, 960, 650, 1.16], [wd(6, 'see') - 0.1, 960, 650, 1.16], [phe, 770, 690, 1.32], [car, 770, 700, 1.34], [gen - 0.1, 770, 716, 1.4], [cutC + 0.1, 770, 716, 1.43]]),
      open = pr(t, car + 0.2, gen, back),
      go = inn > 0 && inn < 1 ? 1 : 0;
    return (
      <g>
        <Paint />
        <Ballroom t={t} v={v}>
          {t > phe - 0.4 && <ellipse cx={690} cy={640} rx={250} ry={330} fill="#fff3a0" opacity={0.35 * pr(t, phe - 0.4, phe) * (1 - pr(t, car, car + 0.3))} />}
          <Guest t={t} x={mix(-140, 690, inn)} y={1010} s={1.18} go={go} sq={curt} a={curt * 9} seed={0.1} la={mix(-38, 26, curt)} ra={mix(-38, -10, curt)} pocket={open} al={['V', 'v']} fl={{mood: curt > 0 ? 'laugh' : t > car ? 'worry' : 'happy', lx: t > car ? 0.6 : 0.8, ly: t > car ? 0.9 : 0}} />
          <Guest t={t} x={mix(2060, 1230, inn)} y={1010} s={1.18} go={go} sq={curt} a={-curt * 9} seed={0.1} la={mix(-38, -10, curt)} ra={mix(-38, 26, curt)} pocket={open} al={['V', 'V']} fl={{mood: curt > 0 ? 'laugh' : 'happy', lx: t > car ? 0.4 : -0.8, ly: t > car ? 0.9 : 0}} />
          {t > dif - 0.2 && t < phe - 0.3 && [745, 1285].map((x) => <g key={x} transform={`translate(${x} ${860 - Math.abs(sn(t, 0.9)) * 8}) scale(${popIn(t, dif - 0.15)})`}><circle r={44} fill="#ffe15a" stroke={PLUM} strokeWidth={6} /><Txt x={0} y={24} s={66} c={INK}>?</Txt></g>)}
        </Ballroom>
        <Pop t={t} a={same - 0.05} b={dif - 0.2} x={960} y={130} s={110}>SAME COAT</Pop>
        <Pop t={t} a={dif - 0.15} b={phe - 0.6} x={960} y={130} s={100}>DIFFERENT POCKETS?</Pop>
        <Pop t={t} a={phe - 0.05} b={car + 0.1} x={960} y={96} s={120} c="#ffe15a">PHENOTYPE</Pop>
        <Note t={t} a={phe + 0.05} b={car + 0.1} x={1235} y={395} s={44}>what you see</Note>
        <Pop t={t} a={gen - 0.05} x={960} y={96} s={120} c="#8ff0d0">GENOTYPE</Pop>
        <Note t={t} a={gen + 0.1} x={1235} y={395} s={40}>what it carries</Note>
      </g>
    );
  }
  const v = fly(t, [[cutC, 640, 560, 1.1], [ho, 640, 560, 1.12], [ea, 640, 560, 1.12], [he, 960, 560, 1.0], [coat, 1300, 560, 1.12], [wh, 1420, 520, 1.36], [LE(6) + 1, 1420, 520, 1.4]]),
    peek = pr(t, wh - 0.2, wh + 0.15, back) * (1 - pr(t, poc - 0.05, poc + 0.2, ei)),
    push = t > poc - 0.35 ? pr(t, poc - 0.35, poc - 0.05) * (1 - pr(t, poc + 0.3, poc + 0.6)) : 0,
    q = (a: number) => pr(t, a, a + 0.4, back),
    vv = wd(6, 'same', 2) - 0.1;
  return (
    <g>
      <Paint />
      <Ballroom t={t} v={v} blur>
        <Pocket t={t} x={360} y={590} s={0.94 * q(cutC - 0.1)}>
          <Al t={t} k="V" x={-82} y={mix(330, 44, q(cutC + 0.25))} s={1.0} mood="happy2" lx={0.6} />
          <Al t={t} k="V" x={82} y={mix(330, 44, q(vv))} s={1.0} mood="happy2" lx={-0.6} seed={0.5} />
        </Pocket>
        <Pocket t={t} x={890} y={590} s={0.94 * q(vv + 0.2)} k="v">
          <Al t={t} k="v" x={-78} y={mix(330, 16, q(vv + 0.45))} s={1.1} lx={0.6} />
          <Al t={t} k="v" x={78} y={mix(330, 16, q(vv + 0.55))} s={1.1} lx={-0.6} seed={0.5} />
        </Pocket>
        <Pocket t={t} x={1480} y={590} s={0.94 * q(ea)} over={push > 0 && <g transform={`translate(${mix(330, 100, push)} ${-300 + push * 90})`}><path d="M40 -8L330 -90" stroke={PLUM} strokeWidth={34} strokeLinecap="round" /><path d="M40 -8L330 -90" stroke="#a45be8" strokeWidth={22} strokeLinecap="round" /><circle r={36} fill="#fff" stroke={PLUM} strokeWidth={7} /></g>}>
          <Al t={t} k="V" x={-82} y={mix(330, 44, q(ea + 0.25))} s={1.0} mood={push > 0 ? 'sly' : 'happy2'} lx={t > coat ? 0.9 : 0.4} />
          <Al t={t} k="v" x={86} y={mix(330, 34, q(ea + 0.4)) + 60 * pr(t, coat - 0.3, coat) - 104 * peek + 30 * pr(t, poc, poc + 0.25)} s={1.1} mood={peek > 0.5 ? 'happy' : 'calm'} lx={-0.6} seed={0.5}>
            <g transform="translate(66 -196) rotate(12)" opacity={pr(t, he + 0.2, he + 0.5)}>
              <path d="M-66 -28H66V28H-66Z" fill="#ffe15a" stroke={WARM} strokeWidth={5} strokeDasharray="1 0" />
              <Txt x={0} y={10} s={27} c="#5a2a00">still here</Txt>
            </g>
          </Al>
        </Pocket>
      </Ballroom>
      <Pop t={t} a={ho - 0.05} b={ea + 0.05} x={960} y={110} s={130} c="#ffe15a">HOMOZYGOUS</Pop>
      <Note t={t} a={ho + 0.15} b={ea + 0.05} x={960} y={985} s={50}>two of the same: VV or vv</Note>
      <Pop t={t} a={he - 0.05} x={960} y={110} s={120} c="#8ff0d0">HETEROZYGOUS</Pop>
      <Note t={t} a={he + 0.15} b={coat - 0.1} x={960} y={985} s={50}>one of each: Vv</Note>
    </g>
  );
};

/* 7  The law of segregation */
const ROW: Colour[] = ['V', 'v', 'v', 'V', 'V', 'v', 'V', 'v'];
const S7: React.FC<T> = ({t}) => {
  const open = wd(7, 'opened'),
    cut = wd(7, 'When') - 0.25,
    pol = wd(7, 'pollen'),
    egg = wd(7, 'egg'),
    part = wd(7, 'part'),
    each = wd(7, 'Each'),
    only = wd(7, 'only'),
    law = wd(7, 'law'),
    cutC = wd(7, 'So') - 0.3,
    half1 = wd(7, 'half') - 0.1,
    small = wd(7, 'small'),
    half2 = wd(7, 'half', 2) - 0.1,
    too = wd(7, 'too');
  if (t < cut) {
    const v = fly(t, [[L(7) - 0.4, 960, 640, 1.12], [wd(7, 'pocket'), 1000, 740, 1.4], [cut + 0.1, 1010, 760, 1.5]]),
      p = pr(t, open - 0.25, open + 0.15, back),
      j = pr(t, open + 0.1, open + 0.75, lin);
    return (
      <g>
        <Paint />
        <Ballroom t={t} v={v}>
          <Guest t={t} x={420} y={1000} s={0.9} seed={0.7} fl={{lx: 0.9, mood: 'calm'}} />
          <Guest t={t} x={1580} y={1000} s={0.9} seed={0.4} fl={{lx: -0.9, mood: 'calm'}} />
          <Guest t={t} x={960} y={1024} s={1.3} pocket={p} al={undefined} fl={{mood: t > open - 0.2 ? 'shock' : 'happy', ly: 0.8, lx: 0.5}} />
          {j > 0 && <Al t={t} k="V" x={mix(1000, 800, j)} y={mix(890, 1040, j) - Math.sin(j * Math.PI) * 170} s={mix(0.3, 0.85, j)} mood="happy2" a={-j * 360} />}
          {j > 0 && <Al t={t} k="v" x={mix(1030, 1200, j)} y={mix(890, 1040, j) - Math.sin(j * Math.PI) * 210} s={mix(0.3, 0.85, j)} mood="shock" a={j * 360} />}
        </Ballroom>
        <Pop t={t} a={open - 0.1} x={1500} y={300} s={120} c="#ffe15a">OPEN!</Pop>
      </g>
    );
  }
  if (t < cutC) {
    const gap = pr(t, part - 0.1, part + 0.6),
      v = knock(fly(t, [[cut, 960, 660, 1.3], [pol, 960, 600, 1.08], [part, 960, 640, 1.14], [only, 960, 600, 1.06], [law, 960, 580, 1.0], [cutC + 0.1, 960, 580, 1.05]]), t, part, 14),
      xV = mix(860, 560, gap),
      xv = mix(1060, 1360, gap),
      cV = popIn(t, pol - 0.1),
      ce = popIn(t, egg - 0.1),
      inn = pr(t, each, each + 0.8),
      grow = pr(t, only, only + 0.6, back),
      wave = t > part && t < each + 0.2;
    return (
      <g>
        <Paint />
        <PetalHall t={t} v={v}>
          {inn <= 0 && <Cell t={t} kind="p" face x={300} y={870} r={118 * cV} mood="happy" lx={0.8} />}
          {inn <= 0 && <Cell t={t} kind="e" face x={1620} y={864} r={126 * ce} mood="happy" lx={-0.8} seed={0.6} />}
          <Al t={t} k="V" x={xV} y={1006} s={1.45 * (1 - pr(t, each, each + 0.2))} mood={wave ? 'happy' : 'happy2'} lx={wave ? 0.9 : -0.7} hr={wave ? [92, -170 + sn(t, 0.4) * 26] : undefined} go={gap > 0 && gap < 1 ? 1 : 0} />
          <Al t={t} k="v" x={xv} y={1006} s={1.45 * (1 - pr(t, each, each + 0.2))} mood={wave ? 'worry' : 'happy'} lx={wave ? -0.9 : 0.7} hl={wave ? [-92, -170 + sn(t, 0.4, 0.3) * 26] : undefined} go={gap > 0 && gap < 1 ? 1 : 0} seed={0.5} />
          {inn > 0 && [[300, 870, 'V', 'p', 560, 1], [1620, 864, 'v', 'e', 1360, -1]].map(([x, y, k, kind, x0]) => {
            const p = pr(t, each + 0.05, each + 0.7);
            return (
              <g key={String(k)}>
                <Cell t={t} kind={kind as 'p'} k={p >= 1 ? (k as Colour) : null} x={mix(x as number, x0 as number, grow)} y={mix(y as number, 800, grow) - Math.abs(bump(t, law, 0.6)) * 50} r={(kind === 'p' ? 118 : 126) * mix(1, 1.6, grow)} />
                {p < 1 && <Glyph k={k as Colour} x={mix(x0 as number, x as number, p)} y={mix(840, y as number, p) - Math.sin(p * Math.PI) * 170} s={mix(1.2, 1, p)} />}
              </g>
            );
          })}
        </PetalHall>
        <Note t={t} a={pol} b={each} x={250} y={640} s={50}>pollen</Note>
        <Note t={t} a={egg} b={each} x={1665} y={630} s={50}>egg cell</Note>
        <Pop t={t} a={part - 0.05} b={only - 0.15} x={960} y={130} s={110}>THEY PART</Pop>
        <Pop t={t} a={only - 0.05} b={law - 0.3} x={960} y={130} s={110}>ONLY ONE EACH</Pop>
        <Pop t={t} a={law - 0.25} x={960} y={130} s={104} c="#ffe15a">LAW OF SEGREGATION</Pop>
      </g>
    );
  }
  const v = fly(t, [[cutC, 960, 420, 1.12], [small, 960, 460, 1.06], [half2, 960, 560, 1.0], [LE(7) + 1, 960, 560, 1.04]]),
    line = (kind: 'p' | 'e', a: number, hot: number, y: number, r: number) =>
      ROW.map((k, i) => {
        const p = pr(t, a + i * 0.07, a + 0.6 + i * 0.07, eo);
        return p > 0 ? <Cell key={kind + i} t={t} kind={kind} k={k} x={mix(-200, 330 + i * 180, p)} y={y - (k === 'v' ? bump(t, hot + i * 0.05, 0.5) * 46 : 0)} r={r * (k === 'v' && t > hot ? 1.1 : 1)} a={(p - 1) * 600} /> : null;
      }),
    tray = (y: number, o: number, c: string) => <g opacity={o}><rect x={210} y={y + 66} width={1500} height={34} rx={14} fill="url(#hWood)" stroke={WARM} strokeWidth={6} /><rect x={240} y={y + 100} width={1440} height={12} fill={c} opacity={0.4} /></g>;
  return (
    <g>
      <Paint />
      <PetalHall t={t} v={v} blur>
        {tray(340, pr(t, half1 - 0.2, half1), '#e79a12')}
        {tray(800, pr(t, half2 - 0.3, half2), '#ef9470')}
        {line('p', half1 - 0.15, small, 340, 74)}
        {line('e', half2 - 0.15, too - 0.1, 800, 78)}
      </PetalHall>
      <Pop t={t} a={half1} x={960} y={140} s={86}>POLLEN: HALF CARRY v</Pop>
      <Pop t={t} a={half2} x={960} y={600} s={86}>EGG CELLS: HALF CARRY v</Pop>
    </g>
  );
};

/* 8  One plant pollinates itself: about three violet to one white */
const WHITES = [1, 0, 2, 1, 1, 0, 1, 3, 1, 0];
const S8: React.FC<T> = ({t}) => {
  const self = wd(8, 'itself'),
    cutB = wd(8, 'violet') - 0.3,
    b1 = wd(8, 'violet', 3) - 0.1,
    b2 = wd(8, 'white') - 0.05,
    b3 = wd(8, 'round') - 0.1,
    ag = wd(8, 'again') - 0.1,
    some = wd(8, 'sometimes'),
    w1 = wd(8, 'white', 2),
    b4 = wd(8, 'white', 3) - 0.05,
    cutC = wd(8, 'average') + 0.2,
    four = wd(8, 'four'),
    cutD = wd(8, 'Nobody') - 0.06,
    cutE = wd(8, 'It', 2) - 0.12,
    fam = wd(8, 'family');
  if (t < cutB) {
    const v = fly(t, [[L(8) - 0.4, 960, 620, 1.22], [cutB + 0.1, 960, 560, 1.04]]),
      p = pr(t, wd(8, 'pollinates') - 0.1, self + 0.25),
      shh = pr(t, wd(8, 'alone') - 0.3, wd(8, 'alone'));
    return (
      <g>
        <Paint />
        <PetalHall t={t} v={v}>
          <Plant t={t} x={960} y={1016} s={1.25} pot={0} fl={{mood: t > self ? 'happy2' : 'calm', shut: t < wd(8, 'pollinates') ? shh : 0, ly: -0.6}} />
          <Bow a={[1090, 420]} m={[975, 0]} b={[860, 412]} p={p} c="#ffb01f" w={18} />
          {[...Array(12)].map((_, i) => {
            const u = cl((t - wd(8, 'pollinates') - i * 0.06) / 0.9),
              X = (1 - u) ** 2 * 1090 + 2 * u * (1 - u) * 975 + u * u * 860,
              Y = (1 - u) ** 2 * 420 + u * u * 412;
            return u > 0 && u < 1 ? <circle key={i} cx={X + (rnd(i) - 0.5) * 60} cy={Y + (rnd(i * 3) - 0.5) * 50} r={9} fill="url(#hPol)" stroke="#8a5206" strokeWidth={2} /> : null;
          })}
          <Pair x={1260} y={760} s={popIn(t, wd(8, 'that')) * 1.2} g={['V', 'v']} />
        </PetalHall>
        <Note t={t} a={self - 0.1} x={960} y={90} s={56}>one plant, both parents</Note>
      </g>
    );
  }
  if (t < cutC) {
    const v = fly(t, [[cutB, 960, 570, 1.0], [some, 960, 570, 1.02], [w1, 920, 600, 1.05], [cutC + 0.1, 960, 570, 1.02]], 0.6),
      step = t < b2 - 0.35 ? 0 : t < b3 - 0.3 ? 1 : t < some - 0.1 ? 2 : 3,
      st = [cutB, b2 - 0.35, b3 - 0.3, some - 0.1][step],
      end = [b1, b2 + 0.1, b3 + 0.1, b4][step],
      [pk, ek]: [Colour, Colour] = [['V', 'V'], ['v', 'V'], ['V', 'v'], ['v', 'v']][step] as [Colour, Colour],
      m = pr(t, st, end, eio),
      done = popIn(t, end, 0.3),
      on = [popIn(t, b1), popIn(t, b2 + 0.1), popIn(t, b3 + 0.1), popIn(t, b4)] as [number, number, number, number],
      hopAll = bump(t, ag, 0.4);
    return (
      <g>
        <Paint />
        <PetalHall t={t} v={v} blur>
          <Square t={t} x={620} y={640} s={1.32 + hopAll * 0.03} on={on} hd={popIn(t, cutB + 0.05)} />
          {/* the meeting itself, large */}
          {done < 0.2 && <Cell t={t} kind="p" k={pk} x={mix(1120, 1370, m)} y={mix(330, 560, m)} r={92} />}
          {done < 0.2 && <Cell t={t} kind="e" k={ek} x={mix(1780, 1460, m)} y={mix(330, 560, m)} r={102} />}
          {done > 0 && t < [b2 - 0.35, b3 - 0.3, some - 0.1, 1e9][step] && (
            <g>
              {step === 3 && <Rays x={1420} y={520} n={14} r={460} c="#ffffff" o={0.8} a={t * 30} />}
              <Flower t={t} x={1420} y={530} s={1.5 * done} k={step === 3 ? 'v' : 'V'} mood={step === 3 ? 'happy' : 'happy2'} />
              <Pair x={1420} y={790} s={1.05 * done} g={[pk === 'V' ? pk : ek, pk === 'V' ? ek : pk]} />
            </g>
          )}
        </PetalHall>
        <Note t={t} a={cutB + 0.1} b={b4} x={1420} y={100} s={46}>pollen meets egg cell</Note>
        <Note t={t} a={b4 + 0.05} x={1420} y={960} s={66}>1 VV : 2 Vv : 1 vv</Note>
      </g>
    );
  }
  if (t < cutD) {
    const v = fly(t, [[cutC, 960, 560, 1.03], [cutD + 0.1, 960, 580, 1.0]], 0.6),
      seen = [...Array(10)].map((_, i) => t > cutC + 0.03 + i * 0.07),
      wN = WHITES.reduce((n, w, i) => n + (seen[i] ? w : 0), 0),
      vN = WHITES.reduce((n, w, i) => n + (seen[i] ? 4 - w : 0), 0);
    return (
      <g>
        <Paint />
        <Bench t={t} v={v} blur>
          {WHITES.map((w, i) => {
            const X = 252 + (i % 5) * 354,
              Y = 440 + Math.floor(i / 5) * 330,
              p = popIn(t, cutC + 0.03 + i * 0.07, 0.3),
              look = i === 5 || i === 7;
            return (
              <g key={i} transform={`translate(${X} ${Y})`}>
                <Pod x={-150} y={76} s={1.42} open={p > 0 ? 1 : 0} n={4} />
                {p > 0 && [0, 1, 2, 3].map((j) => <Flower key={j} t={t} x={-114 + j * 76} y={-14 - bump(t, cutC + 0.05 + i * 0.07 + j * 0.03, 0.3) * 20} s={0.31 * p} k={j < w ? 'v' : 'V'} mini seed={i * 0.3 + j} mood={look && t > four ? 'shock' : 'happy'} />)}
              </g>
            );
          })}
        </Bench>
        <Sheet x={960} y={150} w={1180} h={170}>
          <Flower t={t} x={-490} y={-8} s={0.5} mini />
          <Txt x={-354} y={28} s={82} c={VIOLET}>{vN}</Txt>
          <Flower t={t} x={-200} y={-8} s={0.5} k="v" mini />
          <Txt x={-66} y={28} s={82} c={INK}>{wN}</Txt>
          <g opacity={pr(t, wd(8, 'one') - 0.1, wd(8, 'one') + 0.1)}><Txt x={290} y={26} s={74} c={INK}>about 3 : 1</Txt></g>
        </Sheet>
      </g>
    );
  }
  if (t < cutE) {
    const v = fly(t, [[cutD, 960, 600, 1.0], [cutE + 0.1, 1000, 640, 1.08]]),
      p = pr(t, cutD - 0.1, cutD + 0.7);
    return (
      <g>
        <Paint />
        <Hotel t={t} v={v} plants={(i) => ({k: HOTEL_WHITE.includes(i) ? 'v' : 'V', grow: 1, open: 1, mood: HOTEL_WHITE.includes(i) ? 'happy' : 'shock', lx: 0.9})}>
          <Guest t={t} k="v" x={mix(2100, 1560, p)} y={1064} s={1.02} flip go={p < 1 ? 1 : 0} fl={{mood: p < 1 ? 'happy' : 'worry', lx: 0.8}} ra={-60}>
            <Suitcase x={130} y={-24} s={0.8} />
          </Guest>
        </Hotel>
        <Pop t={t} a={wd(8, 'invited') - 0.1} x={960} y={120} s={100}>NOT INVITED</Pop>
        <Note t={t} a={cutD + 0.15} x={700} y={1005} s={44}>42 violet, 6 white: about 1 in 8 here</Note>
        <Note t={t} a={cutD + 0.3} x={700} y={925} s={30}>Half the seeds came from the other plant</Note>
      </g>
    );
  }
  const v = fly(t, [[cutE, 700, 560, 1.18], [LE(8) + 1.1, 1200, 560, 1.2]]);
  return (
    <g>
      <Paint />
      <Gallery t={t} v={v}>
        {FRAMES.map((x, i) => <Portrait key={i} t={t} x={x} i={i} up={popIn(t, fam - 0.35 + i * 0.08)} wave />)}
      </Gallery>
      <Pop t={t} a={fam - 0.05} x={960} y={130} s={110} c="#ffe15a">IN THE FAMILY</Pop>
    </g>
  );
};
/** an ancestor in an oval frame, with the same small v behind the shoulder */
const Portrait: React.FC<{t: number; x: number; i: number; clip?: number; up: number; wave?: boolean}> = ({t, x, i, clip = i, up, wave}) => (
  <g>
    <clipPath id={'por' + clip}><ellipse cx={x} cy={554} rx={108} ry={146} /></clipPath>
    <g clipPath={`url(#por${clip})`}>
      <rect x={x - 120} y={400} width={240} height={310} fill={['#ffe9c4', '#d9f0e2', '#ffdcd2', '#dcebff', '#fff1b8'][i]} />
      {up > 0 && (
        <g>
          <Al t={t} k="v" x={x + 62} y={mix(780, 668, up)} s={0.72} mood="happy" lx={wave ? -0.3 : 0.4} hr={wave ? [70, -180 + sn(t, 0.42, i * 0.2) * 24] : undefined} seed={i * 0.3} />
        </g>
      )}
      <g transform={`translate(${x - 26} 580) scale(.62)`}>
        <path d="M-150 260Q-140 96 -40 84H40Q140 96 150 260Z" fill="url(#hStV)" stroke={PLUM} strokeWidth={6} />
        <Flower t={t} x={0} y={0} s={1} mood={(['calm', 'happy', 'sour', 'calm', 'happy'] as Mood[])[i]} seed={i * 0.4} lx={up > 0.5 && wave ? 0.7 : 0}>
          <Hat n={i} />
        </Flower>
      </g>
    </g>
    <ellipse cx={x} cy={554} rx={108} ry={146} fill="none" stroke="#a8741e" strokeWidth={5} />
  </g>
);

/* 9  But who? How do you unmask a flower that looks perfectly honest? */
const S9: React.FC<T> = ({t}) => {
  const how = wd(9, 'how'),
    who = wd(9, 'who'),
    cutB = wd(9, 'No') - 0.15,
    lens = wd(9, 'lens'),
    read = wd(9, 'read'),
    al = wd(9, 'allele'),
    cutC = wd(9, 'How', 2) - 0.2,
    un = wd(9, 'unmask'),
    hon = wd(9, 'honest');
  if (t < cutB) {
    const v = fly(t, [[L(9) - 0.4, 960, 540, 1.0], [how, 960, 540, 1.04], [who, 960, 550, 1.08], [cutB + 0.1, 960, 550, 1.12]]),
      d = Math.sin((t - L(9)) * 3.4);
    return (
      <g>
        <Paint />
        <Glasshouse t={t} v={v} behind={<Kid t={t} id="sellthink" x={960} y={1066} gh={790} mood="worry" lx={d} ly={0.2} shade={0} />}>
          <Suspects t={t} both={{la: -30, ra: -30}} one={{fl: {mood: 'calm', halo: popIn(t, who - 0.05), ly: t > who ? -0.7 : 0}}} two={{fl: {mood: 'calm', halo: popIn(t, who + 0.1), ly: t > who ? -0.7 : 0}}} />
        </Glasshouse>
        <Pop t={t} a={who - 0.05} x={960} y={110} s={130} c="#ffe15a">BUT WHO?</Pop>
      </g>
    );
  }
  if (t < cutC) {
    const v = fly(t, [[cutB, 960, 560, 1.0], [cutC + 0.1, 1010, 540, 1.12]]),
      r = 290,
      X = 1240,
      Y = 520,
      ang = 62,
      gh = 1000,
      [px, py] = hold('selllens', gh, 583, 335, X - Math.sin((ang * Math.PI) / 180) * 1.72 * r, Y + Math.cos((ang * Math.PI) / 180) * 1.72 * r),
      zoom = pr(t, cutB, read);
    return (
      <g>
        <Paint />
        <Glasshouse t={t} v={v} blur>
          <Kid t={t} id="selllens" x={px} y={py} gh={gh} mood={t > al ? 'worry' : 'calm'} lx={0.8} ly={-0.2} shade={0} />
          <Lens id="s9l" x={X} y={Y} r={r} a={ang} handle={0.9} bg="#7a35c9">
            <g transform={`scale(${mix(1.5, 2.3, zoom)}) rotate(${mix(-6, 6, zoom)})`}>
              {[...Array(49)].map((_, i) => {
                const cx = ((i % 7) - 3) * 62 + (Math.floor(i / 7) % 2 ? 31 : 0),
                  cy = (Math.floor(i / 7) - 3) * 54;
                return (
                  <g key={i} transform={`translate(${cx} ${cy})`}>
                    <path d="M0 -33L29 -17V17L0 33L-29 17V-17Z" fill={i % 3 ? '#9a50e0' : '#8a3fd1'} stroke="#5c1f9c" strokeWidth={5} strokeLinejoin="round" />
                    <circle cx={(rnd(i) - 0.5) * 20} cy={(rnd(i * 3) - 0.5) * 20} r={9} fill="#c98bea" stroke="#5c1f9c" strokeWidth={2.5} />
                  </g>
                );
              })}
            </g>
            {t > read - 0.05 && <Txt x={0} y={86} s={250 * popIn(t, read - 0.05)} c="#ffffff">?</Txt>}
          </Lens>
        </Glasshouse>
        <Pop t={t} a={lens - 0.05} x={960} y={110} s={92}>NO LENS CAN READ IT</Pop>
        <Note t={t} a={al - 0.1} x={1290} y={985} s={46}>violet cells, no letters</Note>
      </g>
    );
  }
  const v = fly(t, [[cutC, 960, 560, 1.12], [un, 960, 560, 1.06], [hon, 960, 550, 1.1], [LE(9) + 1, 960, 550, 1.14]]),
    m = t > un - 0.05 ? 1 : 0,
    pop = bump(t, un - 0.05, 0.35),
    pure = t > wd(9, 'looks') - 0.1;
  return (
    <g>
      <Paint />
      <Glasshouse t={t} v={v} behind={<Kid t={t} id="sellthink" x={960} y={1066} gh={790} mood="sly" lx={sn(t, 2.1) * 0.9} ly={0.2} shade={0} />}>
        <Suspects t={t} both={{sq: pop, la: pure ? 24 : -14, ra: pure ? 24 : -8}} one={{fl: {mask: m, mood: pure ? 'happy2' : 'calm', halo: 1, lx: pure ? 0 : 0.8}}} two={{fl: {mask: m, mood: pure ? 'happy2' : 'calm', halo: 1, lx: pure ? 0 : -0.8}}} />
        {[X1, X2].map((x) => <Poof key={x} t={t} a={un - 0.12} x={x + 16} y={530} r={120} c="#ffe9a0" seed={x} />)}
        {pure && [X1, X2].map((x) => [0, 1, 2].map((i) => <Spark key={x + i} x={x + [-150, 170, 120][i]} y={[430, 480, 640][i]} r={36 * Math.max(0, sn(t, 1.1, i * 0.33))} c="#fff3a0" />))}
      </Glasshouse>
      <Pop t={t} a={un - 0.05} b={hon - 0.7} x={960} y={110} s={115}>UNMASK IT?</Pop>
      <Pop t={t} a={hon - 0.1} x={960} y={110} s={105} c="#ffe15a">SO HONEST</Pop>
    </g>
  );
};

/* 10  Not the best violet one. A white one: the guest who cannot wear a mask */
const S10: React.FC<T> = ({t}) => {
  const best = wd(10, 'best'),
    cutB = wd(10, 'But') - 0.2,
    opp = wd(10, 'opposite'),
    whi = wd(10, 'white'),
    cutC = wd(10, 'Any') - 0.25,
    mask = wd(10, 'mask'),
    wear = wd(10, 'wearing'),
    cutD = wd(10, 'The', 2) - 0.2,
    can = wd(10, 'cannot');
  if (t < cutB) {
    const v = fly(t, [[L(10) - 0.4, 960, 580, 1.0], [best, 960, 640, 1.16], [cutB + 0.1, 960, 640, 1.22]]),
      step = pr(t, best - 0.45, best + 0.1);
    return (
      <g>
        <Paint />
        <Ballroom t={t} v={v}>
          {t > best && <Rays x={960} y={600} n={14} r={620} c="#fff3a0" o={0.6} a={t * 16} />}
          <Guest t={t} x={400} y={980} s={0.86} seed={0.3} fl={{lx: 0.8, mask: 1}} />
          <Guest t={t} x={1540} y={980} s={0.86} seed={0.6} fl={{lx: -0.8, mask: 1}} />
          <Guest t={t} x={mix(1180, 960, step)} y={mix(960, 1024, step)} s={mix(0.86, 1.16, step)} go={step > 0 && step < 1 ? 1 : 0} sash="BEST" fl={{mood: 'happy2', lx: 0}} la={mix(-38, 34, step)} ra={-30}>
            {step > 0.5 && <g transform="translate(120 -160)" stroke={WARM} strokeWidth={4} strokeLinejoin="round"><path d="M-30 -50Q-56 -48 -46 -22Q-40 -8 -22 -10M30 -50Q56 -48 46 -22Q40 -8 22 -10" fill="none" strokeWidth={7} /><path d="M-32 -60H32Q32 -4 6 4V24H22V36H-22V24H-6V4Q-32 -4 -32 -60Z" fill="url(#hBrass)" /></g>}
          </Guest>
        </Ballroom>
        <Pop t={t} a={best - 0.05} x={960} y={100} s={110}>THE BEST VIOLET?</Pop>
      </g>
    );
  }
  if (t < cutC) {
    const p = pr(t, cutB - 0.3, cutC + 0.5, lin),
      X = mix(120, 1500, p),
      bob = Math.abs(sn(t, 0.84)) * 12,
      gh = 880,
      A = at('sellcarry', X, 1046 - bob, gh, 612, 512),
      v = fly(t, [[cutB, 760, 545, 1.05], [cutC + 0.1, 1150, 545, 1.05]]);
    return (
      <g>
        <Paint />
        <Ballroom t={t} v={v}>
          <Guest t={t} x={960} y={968} s={0.92} sash="BEST" fl={{mood: X > 760 ? 'shock' : 'happy2', lx: X > 960 ? 0.9 : -0.9}} la={20} ra={X > 760 ? 34 : -30} />
          <Guest t={t} x={420} y={960} s={0.8} seed={0.3} fl={{lx: 0.9, mask: 1}} />
          <Guest t={t} x={1570} y={960} s={0.8} seed={0.6} fl={{lx: -0.9, mask: 1}} />
          <Plant t={t} x={A[0]} y={A[1] + 14} s={0.62} k="v" pot={0} a={sn(t, 0.84) * 2} fl={{mood: 'happy', lx: 0.7}} />
          <Kid t={t} id="sellcarry" x={X} y={1046 - bob} gh={gh} mood="happy" a={sn(t, 0.84, 0.2) * 1.3} lx={0.6} />
        </Ballroom>
        <Pop t={t} a={opp - 0.1} b={whi - 0.15} x={960} y={84} s={92}>THE OPPOSITE</Pop>
        <Pop t={t} a={whi - 0.08} x={960} y={84} s={98} c="#ffffff">A WHITE ONE</Pop>
      </g>
    );
  }
  if (t < cutD) {
    const v = fly(t, [[cutC, 960, 600, 1.0], [mask, 960, 620, 1.1], [cutD + 0.1, 960, 620, 1.14]]);
    return (
      <g>
        <Paint />
        <Ballroom t={t} v={v}>
          {[[330, 950, 0.8], [745, 940, 0.78], [1175, 940, 0.78], [1590, 950, 0.8], [540, 1040, 1.02], [960, 1050, 1.06], [1380, 1040, 1.02]].map(([x, y, s], i) => {
            const a = wear - 0.1 + i * 0.05,
              m = t > a + 0.22 ? 1 : 0,
              up = pr(t, a, a + 0.22);
            return (
              <Guest key={i} t={t} x={x} y={y} s={s} seed={i * 0.3} hop={bump(t, a + 0.15, 0.3) * 16} ra={mix(-38, 40, pr(t, a - 0.1, a + 0.2) * (1 - pr(t, a + 0.7, a + 1)))} fl={{mask: m, mood: m ? 'sly' : 'happy', lx: m ? Math.sin(t * 2 + i) : 0}}>
                {up > 0 && m === 0 && <Mask x={mix(120, 0, up)} y={mix(-190, -388, up)} s={0.97} a={mix(30, 0, up)} />}
              </Guest>
            );
          })}
        </Ballroom>
        <Pop t={t} a={mask - 0.05} x={960} y={110} s={120} c="#ffe15a">MASKED?</Pop>
      </g>
    );
  }
  const v = fly(t, [[cutD, 960, 620, 1.12], [can, 960, 610, 1.14], [LE(10) + 1, 960, 610, 1.17]]),
    put = pr(t, wd(10, 'is') - 0.2, wd(10, 'one', 2) - 0.1, back),
    slip = pr(t, can - 0.3, can + 0.35, ei);
  return (
    <g>
      <Paint />
      <Ballroom t={t} v={v}>
        <ellipse cx={960} cy={700} rx={420} ry={440} fill="#ffffff" opacity={0.4} />
        {[[330, 960, 0.84], [660, 950, 0.8], [1260, 950, 0.8], [1590, 960, 0.84]].map(([x, y, s], i) => <Guest key={i} t={t} x={x} y={y} s={s} seed={i * 0.3} fl={{mask: 1, mood: slip > 0.6 ? 'shock' : 'calm', lx: x < 960 ? 0.9 : -0.9}} />)}
        <Guest t={t} x={960} y={1036} s={1.22} k="v" fl={{mood: slip > 0.5 ? 'worry' : put > 0.8 ? 'happy2' : 'happy', ly: slip > 0.2 ? 0.8 : 0}} ra={mix(-38, 40, put * (1 - slip))} la={slip > 0.6 ? 20 : -38}>
          {put > 0 && <Mask x={mix(190, 0, put) + slip * 130} y={mix(-160, -386, put) + slip * slip * 344} s={0.97} a={mix(50, 0, put) + slip * 22} />}
        </Guest>
      </Ballroom>
      <Pop t={t} a={can - 0.15} x={960} y={90} s={110}>NO MASK FITS</Pop>
    </g>
  );
};

/* 11  Small v, small v: the test cross */
const S11: React.FC<T> = ({t}) => {
  const s1 = wd(11, 'v'),
    s2 = wd(11, 'v', 2),
    shows = wd(11, 'shows'),
    has = wd(11, 'has'),
    cutB = wd(11, 'So') - 0.2,
    takes = wd(11, 'takes'),
    each = wd(11, 'each'),
    hand = wd(11, 'hand'),
    give = wd(11, 'give'),
    cutD = wd(11, 'and') - 0.1,
    nob = wd(11, 'nobody'),
    cutE = wd(11, 'Every') - 0.25,
    show = wd(11, 'show'),
    test = wd(11, 'test');
  if (t < cutB) {
    const v = fly(t, [[L(11) - 0.4, 960, 560, 1.0], [s2, 960, 600, 1.08], [cutB + 0.1, 960, 600, 1.12]]);
    return (
      <g>
        <Paint />
        <Ballroom t={t} v={v} blur>
          <Guest t={t} x={600} y={1060} s={1.62} k="v" pocket={popIn(t, s1 - 0.3)} fl={{mood: 'happy', lx: 0.6, ly: 0.4}} ra={-20} />
          {[s1, s2].map((a, i) => {
            const p = pr(t, a - 0.1, a + 0.45, eo);
            return p > 0 ? <Al key={i} t={t} k="v" x={mix(690, 1130 + i * 320, p)} y={mix(880, 900, p) - Math.sin(p * Math.PI) * 260} s={mix(0.3, 2.0, p)} mood="happy" lx={i ? -0.6 : 0.6} seed={i * 0.5} a={(1 - p) * 300} /> : null;
          })}
        </Ballroom>
        <Note t={t} a={shows - 0.05} x={1290} y={250} s={58}>shows: white</Note>
        <Note t={t} a={has - 0.1} x={1290} y={380} s={58}>has: v and v</Note>
      </g>
    );
  }
  const work = each - 0.3;
  if (t < hand + 0.3) {
    /* the operation: her hands on the left, the inside of the bud, much enlarged, on the right */
    const gh = 1010,
      PX = 430,
      PYY = 1270,
      v = fly(t, [[cutB, 960, 560, 1.0], [hand + 0.4, 1000, 550, 1.07]]),
      n = Math.floor(cl((t - cutB - 0.15) / (work - cutB - 0.1)) * 10.001),
      brush = t > work,
      A = at('sellwork', PX, PYY, gh, 536, 246),
      br = brush ? pr(t, work, work + 0.35, eo) : 0,
      dab = brush ? Math.abs(sn(t, 0.5)) * 34 : 0,
      cur = Math.min(9, n),
      d = cur < 5 ? cur - 5 : cur - 4,
      ax = 1360 + d * 40 * 1.75,
      ay = 965 + (-340 + Math.abs(d) * 17 + (cur % 2) * 24) * 1.75;
    return (
      <g>
        <Paint />
        <Glasshouse t={t} v={v} blur>
          <Plant t={t} x={835} y={1230} s={1.0} pot={null} fl={{open: 0}} />
          <Kid t={t} id="sellwork" x={PX} y={PYY} gh={gh} mood="calm" lx={0.6} ly={0.6} shade={0} />
          {brush ? <Brush x={A[0] + 122} y={A[1] + 104 - dab * 0.2} a={-52} s={0.62} load={1} /> : <Tweezers x={A[0] + 130} y={A[1] + 96} a={-54} s={0.66} />}
          <g transform="translate(1360 560)">
            <circle r={452} fill="#fffaf0" stroke={PLUM} strokeWidth={9} />
            <clipPath id="s11c"><circle r={446} /></clipPath>
            <g clipPath="url(#s11c)">
              <path d="M-460 460C-380 -60 -250 -340 0 -460C250 -340 380 -60 460 460Z" fill="#a45be8" opacity={0.9} />
              <path d="M-400 460C-330 -20 -210 -270 0 -380C210 -270 330 -20 400 460Z" fill="#fff4da" />
            </g>
          </g>
          <Inside t={t} x={1360} y={965} s={1.75} out={brush ? 10 : n} dust={brush ? pr(t, work + 0.4, hand, lin) : 0} />
          {!brush && <Tweezers x={ax} y={ay - 10} a={d * 7} s={1.15} shut={(t * 6) % 1 > 0.5 ? 1 : 0.4} />}
          {brush && <Brush x={mix(1700, 1428, br)} y={mix(60, 965 - 372 * 1.75, br) - dab} a={24} s={1.15} load={1 - pr(t, work + 0.6, hand) * 0.6} />}
          {/* the anthers, hung up like small yellow hats */}
          {!brush && <path d="M1010 208Q1360 262 1710 208" stroke={PLUM} strokeWidth={5} fill="none" />}
          {!brush && [...Array(10)].map((_, i) => i < n && <ellipse key={i} cx={1060 + i * 66} cy={248 + Math.sin((i / 9) * Math.PI) * 26} rx={17} ry={24} fill="url(#hPol)" stroke="#8a5206" strokeWidth={4} transform={`rotate(${sn(t, 1.1, i * 0.2) * 8} ${1060 + i * 66} 220)`} />)}
        </Glasshouse>
        <Note t={t} a={cutB + 0.2} b={work - 0.05} x={620} y={74} s={42}>In the bud: its own pollen comes out</Note>
        <Note t={t} a={work + 0.05} x={620} y={74} s={42}>Pollen of the white flower goes in</Note>
      </g>
    );
  }
  if (t < cutD) {
    const v = fly(t, [[hand + 0.3, 960, 560, 1.04], [cutD + 0.1, 960, 570, 1.12]]),
      a0 = hand + 0.4,
      p1 = pr(t, a0, a0 + 0.6),
      p2 = pr(t, a0 + 0.12, a0 + 0.72);
    return (
      <g>
        <Paint />
        <Glasshouse t={t} v={v}>
          <Suspects t={t} x1={330} x2={1590} both={{la: -20}} one={{fl: {lx: 0.8, mood: 'calm'}}} two={{fl: {lx: -0.8, mood: 'calm'}}} />
          <Plant t={t} x={960} y={1046} s={1.0} k="v" pot={0} fl={{mood: 'happy2'}} />
          <Bow a={[850, 520]} m={[640, 220]} b={[466, 480]} p={p1} c="#ffb01f" w={17} />
          <Bow a={[1094, 520]} m={[1300, 220]} b={[1480, 480]} p={p2} c="#ffb01f" w={17} />
          {[...Array(6)].map((_, i) => {
            const u = ((t - a0) * 0.75 + i / 6) % 1;
            if (t < a0 + 0.3 + i * 0.05) return null;
            return [-1, 1].map((d) => {
              const Q = (f: number, m: number, g: number) => (1 - u) ** 2 * f + 2 * u * (1 - u) * m + u * u * g,
                x = d < 0 ? Q(850, 640, 466) : Q(1094, 1300, 1480),
                y = Q(520, 220, 480);
              return <Cell key={i + '' + d} t={t} kind="p" k="v" x={x} y={y - 6} r={40 * Math.sin(Math.min(1, u * 1.1) * Math.PI) ** 0.4} />;
            });
          })}
        </Glasshouse>
        <Pop t={t} a={give - 0.05} x={960} y={110} s={115}>ONLY SMALL v</Pop>
      </g>
    );
  }
  if (t < cutE) {
    const v = fly(t, [[cutD, 960, 600, 1.06], [cutE + 0.1, 960, 600, 1.18]]),
      go = kf(t, [[cutD, 300], [cutD + 0.55, 770], [nob - 0.45, 770], [nob + 0.05, 1425]]),
      glass = pr(t, cutD + 0.4, cutD + 0.7);
    return (
      <g>
        <Paint />
        <Bench t={t} v={v} blur>
          <path d="M-400 960H2320V1500H-400Z" fill="url(#hWood)" stroke={WARM} strokeWidth={6} />
          <Al t={t} k="V" x={650} y={1000} s={2.0} mood={glass > 0.5 ? 'happy2' : 'happy'} lx={go < 900 ? -0.2 : 0.7} hl={[-110, -170]} />
          <Al t={t} k="v" x={1290} y={1000} s={2.0} mood="happy" hr={[86, -170]} />
          <Al t={t} k="v" x={go} y={1034} s={2.0} mood="calm" o={mix(1, 0.4, glass)} go={(t < cutD + 0.55 || (t > nob - 0.45 && t < nob + 0.05)) ? 1 : 0} seed={0.4} />
        </Bench>
        <Pop t={t} a={wd(11, 'covers') - 0.05} x={960} y={120} s={105}>v HIDES NOTHING</Pop>
      </g>
    );
  }
  const v = fly(t, [[cutE, 960, 560, 1.0], [test, 960, 540, 1.05], [LE(11) + 1, 960, 540, 1.08]]);
  return (
    <g>
      <Paint />
      <Bench t={t} v={v} blur>
        <Board t={t} x={510} y={590} s={0.98 * popIn(t, cutE + 0.05, 0.45)} pot={1} />
        <Board t={t} x={1410} y={590} s={0.98 * popIn(t, cutE + 0.2, 0.45)} pot={2} />
        {[[510, 1], [1410, 2]].map(([x, n]) => {
          const q = popIn(t, show - 0.1 + n * 0.12);
          return q > 0 ? (
            <g key={n} transform={`translate(${x} 925) scale(${q})`}>
              <rect x={-300} y={-78} width={600} height={156} rx={40} fill="#fffaf0" stroke={n === 1 ? '#12496f' : '#7d2219'} strokeWidth={7} />
              <Flower t={t} x={-200} y={-12} s={0.55} mini />
              <circle cx={-110} cy={0} r={34} fill={n === 1 ? SKY : CORAL} stroke={PLUM} strokeWidth={5} />
              <Txt x={-110} y={17} s={48} c="#fff">{n}</Txt>
              <Txt x={0} y={20} s={64} c={INK}>×</Txt>
              <Flower t={t} x={90} y={-12} s={0.55} k="v" mini />
              <Glyph k="v" x={186} y={-4} s={0.6} />
              <Glyph k="v" x={240} y={-4} s={0.6} />
            </g>
          ) : null;
        })}
      </Bench>
      <Pop t={t} a={test - 0.05} x={960} y={150} s={150} c="#ffe15a">TEST CROSS</Pop>
    </g>
  );
};

/** a tally of violet and white, with room for a verdict */
const Tally: React.FC<{t: number; V: number; w: number; x?: number; y?: number; s?: number; children?: any; width?: number}> = ({t, V, w, x = 960, y = 120, s = 1, children, width = 760}) => (
  <Sheet x={x} y={y} w={width} h={170} s={s}>
    <Flower t={t} x={-width / 2 + 100} y={-8} s={0.5} mini />
    <Txt x={-width / 2 + 236} y={28} s={82} c={VIOLET}>{V}</Txt>
    <Flower t={t} x={-width / 2 + 390} y={-8} s={0.5} k="v" mini />
    <Txt x={-width / 2 + 510} y={28} s={82} c={INK}>{w}</Txt>
    {children}
  </Sheet>
);
const TableTop: React.FC = () => <path d="M-400 960H2320V1500H-400Z" fill="url(#hWood)" stroke={WARM} strokeWidth={6} />;

/* 12  Forty children, every one violet */
const S12: React.FC<T> = ({t}) => {
  const three = wd(12, 'Three'),
    buds = wd(12, 'buds'),
    cutB = wd(12, 'Suspect') - 0.2,
    vs = [wd(12, 'violet'), wd(12, 'violet', 2), wd(12, 'violet', 3)],
    forty = wd(12, 'Forty'),
    every = wd(12, 'every'),
    cutC = wd(12, 'Almost') - 0.2,
    hom = wd(12, 'homozygous'),
    ap = wd(12, 'apology');
  if (t < cutC) {
    const openAt = (i: number) => (i >= 30 && i < 33 ? vs[i - 30] - 0.05 : forty + 0.05 + (i % 10) * 0.07 + (3 - Math.floor(i / 10)) * 0.17),
      v = fly(t, [[L(12) - 0.4, 960, 560, 1.04], [three, 960, 580, 1.0], [buds, 960, 640, 1.12], [cutB, 960, 640, 1.12], [vs[0] - 0.05, 400, 740, 1.95], [vs[2] + 0.2, 410, 740, 1.95], [forty + 0.35, 960, 600, 1.0], [cutC + 0.1, 960, 590, 1.04]]),
      day = t < cutB ? (t - three + 0.6) * 1.35 : 0,
      n = [...Array(40)].filter((_, i) => t > openAt(i) + 0.1).length;
    return (
      <g>
        <Paint />
        <Bench t={t} v={v} pot={1} day={day} kids={(i) => {
          const a = openAt(i);
          return {k: 'V', grow: pr(t, L(12) - 0.2 + rnd(i) * 0.4, buds - 0.1, eio), open: t < a ? 0 : pr(t, a, a + 0.3, back), hop: bump(t, a, 0.35) * 14, mood: 'happy', lx: 0};
        }}>
          {t < three + 0.5 && [...Array(40)].map((_, i) => {
            const p = spot(i),
              q = pr(t, L(12) - 0.3 + rnd(i) * 0.25, L(12) + rnd(i) * 0.25, ei);
            return q < 1 ? <Seed key={i} x={p.x} y={mix(-40, p.y - 26, q)} r={9} /> : null;
          })}
        </Bench>
        <Pop t={t} a={three} b={cutB} x={960} y={120} s={110}>THREE MONTHS LATER</Pop>
        <Note t={t} a={cutB + 0.2} b={forty} x={960} y={110} s={62} bg="#cdeeff">suspect number one</Note>
        <Tally t={t} V={n} w={0} s={popIn(t, forty + 0.25)} />
        {t > every && t < cutC && <Sparks t={t} n={14} x={150} y={470} w={1620} h={330} r={24} />}
      </g>
    );
  }
  const v = fly(t, [[cutC, 960, 560, 1.0], [hom, 960, 560, 1.05], [LE(12) + 1, 960, 580, 1.12]]),
    bow = pr(t, wd(12, 'waiting') - 0.2, ap, eio),
    qm = mix(1.25, 0.62, pr(t, cutC + 0.3, hom + 0.5));
  return (
    <g>
      <Paint />
      <Bench t={t} v={v} blur>
        <Kid t={t} id="sellbow" x={600} y={1096} gh={900} flip mood={bow > 0.6 ? 'worry' : 'calm'} shut={bow > 0.8 ? 1 : 0} a={bow * 7} shade={0} />
        <TableTop />
        <Plant t={t} x={1240} y={1048} s={1.12} pot={1} la={-62} ra={-62} fl={{mood: t > wd(12, 'It') ? 'sour' : 'happy', lx: -0.8, shut: t > ap ? 1 : 0}} />
        <g transform="translate(1540 430)">
          <Pair x={0} y={0} s={1.5 * popIn(t, cutC + 0.1)} g={['V', 'V']} />
          <g transform={`translate(196 ${sn(t, 1.2) * 5}) scale(${qm * popIn(t, cutC + 0.25)})`}>
            <text textAnchor="middle" y={62} fontFamily="Montserrat, sans-serif" fontWeight={800} fontSize={180} fill="#ffe15a" stroke={PLUM} strokeWidth={26} strokeLinejoin="round" paintOrder="stroke">?</text>
          </g>
        </g>
      </Bench>
      <Note t={t} a={cutC + 0.1} b={hom - 0.1} x={960} y={100} s={70}>almost certainly...</Note>
      <Pop t={t} a={hom - 0.05} x={960} y={110} s={130} c="#ffe15a">HOMOZYGOUS</Pop>
      <Bubble x={470} y={270} w={320} h={120} tail={110} s={popIn(t, ap - 0.1)}><Txt x={0} y={20} s={56} c={INK}>Sorry.</Txt></Bubble>
    </g>
  );
};

/* 13  One white child is enough */
const KIDS2 = ('wVVwVwwVwV' + 'VwwVVwVwVw' + 'VVwVwwVVww' + 'VVwVwwVVwV').split('').map((k) => (k === 'V' ? 'V' : 'v')) as Colour[]; // 21 violet, 19 white; the front row (30 to 39) opens first
const S13: React.FC<T> = ({t}) => {
  const vs = [wd(13, 'violet') - 0.12, wd(13, 'violet', 2) + 0.16, wd(13, 'white')],
    one = wd(13, 'One'),
    enough = wd(13, 'enough'),
    cutB = wd(13, 'White', 3) - 0.22,
    sm = wd(13, 'small'),
    both = wd(13, 'both'),
    cutC = wd(13, 'There') - 0.15,
    are = wd(13, 'are'),
    het = wd(13, 'Heterozygous'),
    cutD = wd(13, 'In') - 0.15,
    half = wd(13, 'half'),
    drops = wd(13, 'drops'),
    pet = wd(13, 'petal');
  if (t < cutB) {
    const v = fly(t, [[L(13) - 0.4, 960, 600, 1.0], [wd(13, 'two'), 700, 680, 1.35], [vs[0] - 0.1, 400, 740, 1.95], [one, 420, 740, 1.95], [enough, 500, 750, 2.3], [cutB + 0.1, 500, 750, 2.4]]),
      after = t > vs[2] + 0.25;
    return (
      <g>
        <Paint />
        <Bench t={t} v={v} pot={2} kids={(i) => {
          const a = i >= 30 && i < 33 ? vs[i - 30] : 1e9;
          return {k: KIDS2[i], grow: 1, open: t < a ? 0 : pr(t, a, a + 0.3, back), hop: bump(t, a, 0.35) * 14, mood: after && i < 32 ? 'shock' : 'happy', lx: after ? (i < 32 ? 1 : -0.4) : 0};
        }}>
          {t > vs[2] && [[-78, -66], [80, -84], [92, 20]].map(([x, y], i) => <Spark key={i} x={506 + x} y={752 + y} r={46 * bump(t, vs[2] + i * 0.09, 0.7)} c="#ffffff" />)}
          {t > vs[2] && [0, 1].map((i) => {
            const p = cl((t - vs[2] - i * 0.25) / 1.1);
            return p > 0 && p < 1 ? <circle key={i} cx={506} cy={752} r={62 + p * 120} fill="none" stroke="#ffffff" strokeWidth={8 * (1 - p)} /> : null;
          })}
        </Bench>
        <Note t={t} a={L(13) + 0.1} b={vs[0]} x={960} y={110} s={62} bg="#ffd9d0">suspect number two</Note>
        <Pop t={t} a={enough - 0.1} x={960} y={130} s={120} c="#ffffff">ONE IS ENOUGH</Pop>
      </g>
    );
  }
  if (t < cutC) {
    const v = fly(t, [[cutB, 960, 560, 1.0], [cutC + 0.1, 960, 560, 1.06]]),
      p1 = pr(t, sm - 0.15, both + 0.1),
      p2 = pr(t, both - 0.35, both + 0.45);
    return (
      <g>
        <Paint />
        <Bench t={t} v={v} blur>
          <TableTop />
          <Plant t={t} x={300} y={1046} s={1.0} k="v" pot={0} fl={{mood: 'happy', lx: 0.8}} />
          <Plant t={t} x={1620} y={1046} s={1.0} pot={2} fl={{mood: t > both ? 'shock' : 'worry', lx: -0.8, mask: 1}} />
          <Bow a={[440, 640]} m={[600, 800]} b={[800, 800]} p={p1} c="#ffb01f" />
          <Bow a={[1480, 640]} m={[1320, 800]} b={[1120, 800]} p={p2} c="#ef9470" />
          <Child t={t} x={960} y={1010} s={4.4} fs={1.25} k="v" pot={2} open={1} mood="happy" />
          <g transform="translate(960 340)"><rect x={-190} y={-85} width={380} height={170} rx={50} fill="#fffaf0" stroke={PLUM} strokeWidth={7} /><path d="M0 -85V85" stroke={PLUM} strokeWidth={5} /></g>
          <Glyph k="v" x={mix(490, 865, p1)} y={mix(600, 338, p1) - Math.sin(p1 * Math.PI) * 120} s={1.15 * popIn(t, sm - 0.25)} />
          <Glyph k="v" x={mix(1450, 1055, p2)} y={mix(600, 338, p2) - Math.sin(p2 * Math.PI) * 120} s={1.15 * popIn(t, both - 0.45)} />
        </Bench>
        <Pop t={t} a={both - 0.05} x={960} y={120} s={100}>v FROM BOTH SIDES</Pop>
      </g>
    );
  }
  if (t < cutD) {
    const v = knock(fly(t, [[cutC, 960, 580, 1.0], [are, 1060, 610, 1.12], [cutD + 0.1, 1080, 610, 1.16]]), t, are - 0.05, 12),
      fall = 1 - pr(t, are - 0.1, are + 0.6, ei),
      out = pr(t, are + 0.25, are + 0.8, back);
    return (
      <g>
        <Paint />
        <Ballroom t={t} v={v}>
          {[[820, 940, 0.7], [1130, 936, 0.7], [1690, 950, 0.78]].map(([x, y, s], i) => <Guest key={i} t={t} x={x} y={y} s={s} seed={i * 0.4} hop={bump(t, are, 0.35) * 24} fl={{mask: 1, mood: t > are ? 'shock' : 'calm', lx: x < 1400 ? 0.9 : -0.9}} />)}
          <Kid t={t} id="sellpoint" x={560} y={1046} gh={870} mood="happy" lx={0.8} />
          {out > 0 && <Al t={t} k="v" x={mix(1420, 1210, out)} y={mix(1000, 1046, out)} s={1.35 * out} mood="shock" shut={sn(t, 0.7) > 0.5 ? 1 : 0} lx={-0.5} />}
          <Plant t={t} x={1450} y={1040} s={1.16} pot={2} fl={{mask: fall, mood: fall > 0.9 ? 'worry' : 'shock', lx: -0.9}} />
          {fall <= 0 && <Mask x={1640} y={1006} s={0.95} a={-12} />}
        </Ballroom>
        <Pop t={t} a={het - 0.05} x={960} y={92} s={122} c="#8ff0d0">HETEROZYGOUS</Pop>
        <Pair x={1640} y={300} s={popIn(t, het + 0.1) * 1.2} g={['V', 'v']} />
      </g>
    );
  }
  const openAt = (i: number) => (i >= 30 && i < 33 ? 0 : cutD + 0.1 + (i % 10) * 0.075 + (3 - Math.floor(i / 10)) * 0.17),
    v = fly(t, [[cutD, 960, 590, 1.0], [drops - 0.1, 960, 620, 1.04], [pet - 0.05, 960, 760, 1.34], [LE(13) + 1, 960, 770, 1.4]]),
    seen = KIDS2.filter((_, i) => t > openAt(i) + 0.08),
    f = cl((t - pet + 0.1) / 1.1);
  return (
    <g>
      <Paint />
      <Bench t={t} v={v} pot={2} kids={(i) => {
        const a = openAt(i);
        return {k: KIDS2[i], grow: 1, open: t < a ? 0 : pr(t, a, a + 0.3, back), hop: a > 0 ? bump(t, a, 0.35) * 14 : 0, mood: 'happy', ly: t > drops ? 0.8 : 0};
      }}>
        <Plant t={t} x={960} y={1072} s={0.5} pot={2} fl={{mood: t > pet ? 'calm' : 'worry', lx: t > pet + 0.2 ? 0.9 : 0, ly: t > pet + 0.2 ? -0.9 : 0}} />
        {t > pet - 0.1 && <Petal k="V" x={900 - f * 70 + sn(t, 0.9) * 18 * (1 - f)} y={mix(850, 1052, f)} a={-f * 130} s={0.75} />}
      </Bench>
      <Tally t={t} V={seen.filter((k) => k === 'V').length} w={seen.filter((k) => k === 'v').length} width={1360} s={popIn(t, cutD + 0.05) * (1 - pr(t, drops + 0.1, drops + 0.4))}>
        <g opacity={pr(t, half - 0.25, half)}><Txt x={300} y={24} s={62} c={INK}>about half and half</Txt></g>
      </Tally>
    </g>
  );
};

/* 14  Why forty? Because chance is a joker */
const SETS = ['VvV', 'vvV', 'VVv', 'vVV', 'VVV', 'vVv', 'vvv', 'Vvv'];
const S14: React.FC<T> = ({t}) => {
  const bec = wd(14, 'Because') - 0.1,
    jok = wd(14, 'joker'),
    cutB = wd(14, 'A', 2) - 0.2,
    three = wd(14, 'three', 2),
    oneT = wd(14, 'one'),
    cutC = wd(14, 'Forty', 2) - 0.2,
    cutD = wd(14, 'One', 2) - 0.2,
    white = wd(14, 'white'),
    proof = wd(14, 'proof'),
    all = wd(14, 'All'),
    ev = wd(14, 'evidence');
  if (t < cutB) {
    const v = fly(t, [[L(14) - 0.4, 800, 590, 1.2], [wd(14, 'three') - 0.4, 800, 590, 1.23], [bec, 960, 570, 1.04], [jok, 1080, 570, 1.12], [cutB + 0.1, 1080, 570, 1.16]]),
      j = pr(t, bec, bec + 0.7, lin),
      th = popIn(t, wd(14, 'three') - 0.1);
    return (
      <g>
        <Paint />
        <Bench t={t} v={v} blur>
          <Kid t={t} id="sellthink" x={430} y={1096} gh={900} mood={t > bec ? 'sly' : 'calm'} lx={0.8} ly={0.3} shade={0} />
          <TableTop />
          {[...Array(40)].map((_, i) => <g key={i}><rect x={700 - 62 + rnd(i) * 8} y={1010 - i * 5} width={124} height={26} rx={8} fill={i % 2 ? '#1fa9bd' : '#fffaf0'} stroke={PLUM} strokeWidth={3} /></g>)}
          <Txt x={704} y={780} s={76} c={INK}>40</Txt>
          {[-1, 0, 1].map((d) => <Card key={d} t={t} x={1030 + d * 112} y={930 + Math.abs(d) * 10} s={1.75 * th} a={d * 13} />)}
          {t > bec && <Joker t={t} x={mix(2200, 1450, pr(j, 0, 0.75, eo))} y={1030 - Math.abs(Math.sin(j * Math.PI * 2)) * 190} s={1.35} spin={j < 1 ? Math.cos(j * Math.PI * 4) : 1} mood={t > jok - 0.1 ? 'laugh' : 'sly'} hl={t > jok - 0.1 ? [-190, -330 + sn(t, 0.35) * 20] : [-190, -190]} hr={t > jok - 0.1 ? [190, -330 - sn(t, 0.35) * 20] : [190, -190]} />}
        </Bench>
        <Pop t={t} a={wd(14, 'forty') - 0.05} b={bec} x={1250} y={130} s={104}>WHY 40, NOT 3?</Pop>
        <Pop t={t} a={wd(14, 'chance') - 0.05} x={960} y={96} s={120} c="#ffe15a">CHANCE</Pop>
      </g>
    );
  }
  if (t < cutC) {
    const v = fly(t, [[cutB, 960, 560, 1.0], [oneT, 960, 560, 1.02], [cutC + 0.1, 960, 560, 1.05]], 0.6),
      hit = popIn(t, oneT - 0.05);
    return (
      <g>
        <Paint />
        <Bench t={t} v={v} blur>
          <rect x={60} y={230} width={1800} height={760} rx={50} fill="#1f8a7a" stroke={WARM} strokeWidth={14} />
          <rect x={92} y={262} width={1736} height={696} rx={36} fill="none" stroke="#ffe9a0" strokeWidth={4} opacity={0.6} />
          {SETS.map((q, i) => {
            const X = 300 + (i % 4) * 440,
              Y = 430 + Math.floor(i / 4) * 350,
              win = q === 'VVV';
            return (
              <g key={i} transform={win ? `translate(${X} ${Y}) scale(${1 + 0.14 * hit}) translate(${-X} ${-Y})` : undefined}>
                {win && hit > 0 && <rect x={X - 196 * hit} y={Y - 130 * hit} width={392 * hit} height={260 * hit} rx={34} fill="#ffe15a" stroke="#fff" strokeWidth={8} />}
                {[...q].map((k, j) => <Card key={j} t={t} x={X + (j - 1) * 118} y={Y - (win ? Math.abs(sn(t, 0.8, j * 0.1)) * 14 * hit : 0)} s={1.12} k={k as Colour} turn={pr(t, three - 0.55 + i * 0.09 + j * 0.05, three - 0.25 + i * 0.09 + j * 0.05)} />)}
              </g>
            );
          })}
        </Bench>
        <Pop t={t} a={three - 0.1} b={oneT - 0.1} x={960} y={120} s={92}>THREE VIOLETS IN A ROW?</Pop>
        <Pop t={t} a={oneT - 0.05} x={960} y={120} s={130} c="#ffe15a">1 IN 8</Pop>
      </g>
    );
  }
  if (t < cutD) {
    const n = Math.max(1, Math.min(40, Math.floor(mix(1, 40.99, cl((t - cutC - 0.1) / 1.55))))),
      v = fly(t, [[cutC, 960, 560, 1.0], [cutD + 0.1, 960, 560, 1.04]], 0.6);
    return (
      <g>
        <Paint />
        <Bench t={t} v={v} blur>
          <rect x={60} y={230} width={1800} height={790} rx={50} fill="#1f8a7a" stroke={WARM} strokeWidth={14} />
          {[...Array(40)].map((_, i) => i < n && <Card key={i} t={t} x={166 + (i % 10) * 122} y={340 + Math.floor(i / 10) * 190} s={1.12 * popIn(t, cutC + 0.1 + (i / 40) * 1.55, 0.2)} a={(rnd(i) - 0.5) * 6} />)}
          <Joker t={t} x={1590} y={1000} s={1.32} mood={n > 20 ? 'shock' : 'worry'} lx={-0.8} hl={[-170, -120]} hr={[150, -350]} />
        </Bench>
        <Sheet x={960} y={118} w={1500} h={168}>
          <Txt x={0} y={34} s={96} c={INK}>{'1 in ' + (2 ** n).toLocaleString('en-US')}</Txt>
        </Sheet>
      </g>
    );
  }
  const v = knock(fly(t, [[cutD, 900, 590, 1.05], [proof, 860, 600, 1.12], [all, 1060, 600, 1.06], [ev, 960, 590, 1.0], [LE(14) + 1, 960, 590, 1.03]]), t, proof - 0.02, 22),
    drop = pr(t, white, proof, ei),
    p1 = t < proof ? 0 : cl(1 - 0.12 * Math.exp(-(t - proof) * 6) * Math.abs(Math.cos((t - proof) * 22))),
    rows = [10, 9, 8, 7, 6],
    heap = rows.flatMap((m, r) => [...Array(m)].map((_, j) => [(j - (m - 1) / 2) * 38, -396 - r * 40] as P)),
    land = (i: number) => all + 0.05 + (i / 40) * (ev - all - 0.35),
    p2 = 0.93 * pr(t, all + 0.25, ev + 0.1, eio);
  return (
    <g>
      <Paint />
      <Bench t={t} v={v} blur>
        <TableTop />
        <Dial x={540} y={1010} s={1.1} p={p1} c="#3fb2ea">
          <Flower t={t} x={0} y={mix(-760, -462, drop)} s={0.72 * popIn(t, cutD + 0.1)} k="v" mood="happy" />
        </Dial>
        <Dial x={1380} y={1010} s={1.1} p={p2} c="#a45be8">
          {heap.map(([x, y], i) => {
            const q = pr(t, land(i), land(i) + 0.35, ei);
            return q > 0 ? <Flower key={i} t={t} x={x} y={mix(-1200, y, q)} s={0.21} mini seed={rnd(i) * 2} /> : null;
          })}
        </Dial>
      </Bench>
      <Pop t={t} a={proof - 0.03} b={all} x={960} y={130} s={150} c="#ffffff">PROOF</Pop>
      <Note t={t} a={all + 0.1} x={520} y={110} s={70}>1 white: proof</Note>
      <Note t={t} a={ev - 0.35} x={1370} y={110} s={54}>40 violet: very good evidence</Note>
    </g>
  );
};

/* 15  A hidden allele is not a lost allele */
const S15: React.FC<T> = ({t}) => {
  const lost = wd(15, 'lost'),
    fade = wd(15, 'fade'),
    cutB = wd(15, 'and') - 0.15,
    mixT = wd(15, 'mix'),
    cutC = wd(15, 'It', 3) - 0.15,
    gen = wd(15, 'generations'),
    then = wd(15, 'then') - 0.1,
    white = wd(15, 'white');
  if (t < cutB) {
    const x = mix(240, 1240, pr(t, L(15) - 0.3, cutB + 0.2, lin)),
      v = fly(t, [[L(15) - 0.4, 420, 640, 1.22], [cutB + 0.1, 1240, 640, 1.22]]);
    return (
      <g>
        <Paint />
        <Gallery t={t} v={v}>
          {FRAMES.map((X, i) => <Portrait key={i} t={t} x={X} i={i} up={1} wave={Math.abs(X - x) < 260} />)}
          <Al t={t} k="v" x={x} y={1034} s={1.35} go={1} mood="happy" lx={0.5} hl={[-52, -52]} hr={[52, -52]}>
            <Book x={0} y={-34} s={0.8} p={(t * 0.8) % 1.6} />
          </Al>
        </Gallery>
        <Pop t={t} a={wd(15, 'not') - 0.05} b={fade - 0.3} x={960} y={130} s={110}>HIDDEN, NOT LOST</Pop>
        <Pop t={t} a={fade - 0.12} x={960} y={130} s={110} c="#ffffff">NEVER FADES</Pop>
      </g>
    );
  }
  if (t < cutC) {
    const v = fly(t, [[cutB, 960, 600, 1.0], [cutC + 0.1, 960, 620, 1.08]]),
      k = pr(t, cutB + 0.1, cutB + 0.3) * (1 - pr(t, mixT + 0.05, mixT + 0.2)),
      sh = Math.sin(t * 34) * k;
    return (
      <g>
        <Paint />
        <Gallery t={t} v={v}>
          {FRAMES.map((X, i) => <Portrait key={i} t={t} x={X} i={i} up={1} />)}
          <g transform={`translate(${960 + sh * 34} ${1034 - Math.abs(sh) * 26}) rotate(${sh * 9}) scale(1.12)`}>
            <Jar>
              <Al t={t} k="V" x={-92 + Math.sin(t * 17) * 46 * k} y={-14 - Math.abs(Math.sin(t * 13)) * 130 * k} s={1.15} a={sh * 26} mood={k > 0.2 ? 'shock' : 'happy2'} hl={[-60, -40]} hr={[60, -40]} />
              <Al t={t} k="v" x={108 + Math.sin(t * 15) * 46 * k} y={-14 - Math.abs(Math.sin(t * 11)) * 190 * k} s={1.35} a={-sh * 30} mood={k > 0.2 ? 'shock' : 'happy'} hl={[-60, -40]} hr={[60, -40]} />
            </Jar>
          </g>
        </Gallery>
        <Pop t={t} a={mixT - 0.1} x={960} y={130} s={110} c="#ffffff">NEVER MIXES</Pop>
      </g>
    );
  }
  const v = fly(t, [[cutC, 1330, 640, 1.2], [then, 1420, 600, 1.34]]),
    p = pr(t, then, then + 0.75, ei),
    vb = fly(t, [[then, 960, 620, 1.2], [LE(15) + 1, 960, 600, 1.04]]),
    walk = pr(t, then + 0.1, white - 0.1);
  return (
    <g>
      <Paint />
      <Gallery t={t} v={v}>
        {FRAMES.map((X, i) => <Portrait key={i} t={t} x={X} i={(i + Math.floor((t - cutC) / 0.45)) % 5} clip={i} up={1} />)}
        <Al t={t} k="v" x={1660} y={930} s={1.2} mood="happy" ly={0.9} hl={[-50, -48]} hr={[50, -48]}>
          <Book x={0} y={-34} s={0.8} p={(t * 1.1) % 1.6} />
        </Al>
      </Gallery>
      <Pop t={t} a={gen - 0.1} b={then + 0.1} x={960} y={130} s={100}>IT CAN WAIT</Pop>
      <Iris id="s15i" x={1806} y={478} p={p}>
        <Ballroom t={t} v={vb}>
          <Rays x={960} y={560} n={16} r={1100} c="#ffffff" o={0.6} a={t * 12} />
          {[[360, 960, 0.86], [640, 950, 0.8], [1280, 950, 0.8], [1560, 960, 0.86]].map(([x, y, s], i) => <Guest key={i} t={t} x={x} y={y} s={s} seed={i * 0.3} fl={{mask: 1, mood: 'shock', lx: x < 960 ? 0.9 : -0.9}} />)}
          <Guest t={t} x={960} y={mix(900, 1034, walk)} s={mix(0.62, 1.2, walk)} k="v" go={walk < 1 ? 1 : 0} fl={{mood: 'happy2'}} la={walk < 1 ? -38 : 22} ra={walk < 1 ? -38 : 22} pocket={popIn(t, white + 0.1)} al={['v', 'v']} />
        </Ballroom>
      </Iris>
      <Pop t={t} a={white - 0.1} x={960} y={96} s={110} c="#ffffff">WHITE AS EVER</Pop>
    </g>
  );
};

/* 16  Now every seed comes from number one */
const S16: React.FC<T> = ({t}) => {
  const own = wd(16, 'own'),
    cutB = wd(16, 'Now') - 0.2,
    cutC = wd(16, 'She', 2) - 0.2,
    al = wd(16, 'Always'),
    vi = wd(16, 'Violet'),
    cutD = wd(16, 'This') - 0.2,
    not = wd(16, 'not'),
    ly = wd(16, 'lying');
  if (t < cutB) {
    const X = mix(1500, 700, pr(t, L(16) - 0.4, cutB + 0.4, lin)),
      bob = Math.abs(sn(t, 0.84)) * 11,
      gh = 820,
      A = at('sellcarry', X, 1046 - bob, gh, 612, 512, true),
      v = fly(t, [[L(16) - 0.4, 1080, 560, 1.06], [cutB + 0.1, 800, 560, 1.06]]);
    return (
      <g>
        <Paint />
        <Doorstep t={t} v={v}>
          <Plant t={t} x={A[0]} y={A[1] + 13} s={0.62} pot={2} a={sn(t, 0.84) * 2} fl={{mood: 'sour', lx: 0.9, ly: -0.5}} />
          <Suitcase x={A[0] + 62} y={A[1] - 66} s={0.55} a={sn(t, 0.84) * 8} />
          <Kid t={t} id="sellcarry" x={X} y={1046 - bob} gh={gh} flip mood="happy" a={-sn(t, 0.84, 0.2) * 1.3} lx={0.6} />
        </Doorstep>
        <Pop t={t} a={own - 0.05} x={960} y={90} s={96}>TO HER OWN GARDEN</Pop>
        <Note t={t} a={L(16) + 1.0} x={1580} y={215} s={34}>Real pea plants live one season.</Note>
      </g>
    );
  }
  if (t < cutC) {
    const v = fly(t, [[cutB, 960, 580, 1.08], [cutC + 0.1, 920, 580, 1.14]]);
    return (
      <g>
        <Paint />
        <Glasshouse t={t} v={v} behind={<Kid t={t} id="sellproud" x={960} y={1062} gh={780} mood="happy" lx={-0.4} ly={0.4} shade={0} />}>
          <Plant t={t} x={X1} y={PY} s={PS} pot={1} seed={0.2} pods={1} fl={{mood: 'happy2', lx: 0.5}} la={10} />
          <ellipse cx={X2} cy={1046} rx={74} ry={12} fill="none" stroke="#c9b9ae" strokeWidth={6} opacity={0.8} />
          <Packet t={t} x={1150} y={925} s={0.78} a={5} w={0} />
          {[...Array(16)].map((_, i) => {
            const p = pr(t, cutB + 0.15 + i * 0.12, cutB + 1.0 + i * 0.12, lin);
            return p > 0 && p < 1 ? <Seed key={i} x={mix(X1 + 70, 1150, p)} y={mix(800, 800, p) - Math.sin(p * Math.PI) * 170} r={15} a={p * 500} /> : null;
          })}
        </Glasshouse>
        <Pop t={t} a={wd(16, 'every') - 0.05} x={960} y={84} s={84}>EVERY SEED FROM 1</Pop>
      </g>
    );
  }
  if (t < cutD) {
    const v = knock(knock(fly(t, [[cutC, 960, 560, 1.02], [cutD + 0.1, 960, 550, 1.1]]), t, al, 12), t, vi, 12);
    return (
      <g>
        <Paint />
        <Doorstep t={t} v={v}>
          {t > al && <Rays x={1180} y={540} n={14} r={900} c="#ffffff" o={0.7 * (1 - pr(t, al, cutD))} a={t * 20} />}
          <Kid t={t} id="sellproud" x={440} y={1042} gh={850} mood="happy" lx={0.8} />
        </Doorstep>
        <Packet t={t} x={1180} y={mix(1500, 555, pr(t, cutC, cutC + 0.45, back))} s={2.5 + 0.1 * bump(t, al, 0.3)} a={4 + sn(t, 2.4) * 2} w={pr(t, al - 0.06, al + 0.14, lin)} seal={popIn(t, vi + 0.05)} />
      </g>
    );
  }
  const swap = ly + 0.12,
    v = t < swap ? fly(t, [[cutD, 960, 600, 1.08], [swap + 0.1, 1000, 590, 1.0]]) : fly(t, [[swap, 1200, 600, 1.25], [LE(16) + 1, 1260, 600, 1.32]]),
    dance = (i: number) => Math.abs(sn(t, 1.1, i * 0.06)) * 8;
  return (
    <g>
      <Paint />
      <Hotel t={t} v={v} plants={(i) => ({k: 'V', grow: 1, open: 1, mood: 'happy', hop: dance(i)})}>
        <Kid t={t} id={t < swap ? 'manjoy' : 'manphone'} x={1640} y={976} gh={760} mood={t < swap ? 'laugh' : 'happy'} a={t < swap ? sn(t, 0.6) * 2 : 0} lx={-0.6} />
        {/* the last flowers of the front bed grow in front of his shoes */}
        {BEDS.slice(-2).map((q) => <Child key={q.i} t={t} x={q.x} y={q.y - dance(q.i)} s={q.s} k="V" grow={1} open={1} fs={1.15} pot={null} seed={q.i} />)}
        <Confetti t={t} a={not} x={700} y={360} n={60} v={800} />
      </Hotel>
      <Pop t={t} a={not - 0.1} x={760} y={110} s={110} c="#e2c4ff">48 OF 48 VIOLET</Pop>
      <Bubble x={1130} y={330} w={330} h={120} tail={130} s={popIn(t, swap + 0.1)}><Txt x={0} y={18} s={48} c={INK}>Thank you!</Txt></Bubble>
    </g>
  );
};

/* 17  What you see is what you get */
const S17: React.FC<T> = ({t}) => {
  const plants = wd(17, 'plants'),
    door = wd(17, 'door'),
    sign = wd(17, 'sign'),
    say = [wd(17, 'What'), wd(17, 'you'), wd(17, 'see'), wd(17, 'is'), wd(17, 'what', 2), wd(17, 'you', 2), wd(17, 'get')],
    words = say.filter((a) => t > a - 0.08).length,
    rec = LE(17) + 1.25;
  if (t < plants - 0.15) {
    const X = mix(1640, 900, pr(t, L(17) - 0.4, plants - 0.3, lin)),
      go = t < plants - 0.3 ? 1 : 0,
      bob = Math.abs(sn(t, 0.84)) * 11 * go,
      gh = 830,
      A = at('sellcarry', X, 1052 - bob, gh, 612, 512, true),
      v = fly(t, [[L(17) - 0.4, 1140, 580, 1.14], [plants, 760, 590, 1.2]]);
    return (
      <g>
        <Paint />
        <Doorstep t={t} v={v}>
          <Packet t={t} x={1300} y={900} s={0.5} a={-9} seal={1} />
          <Plant t={t} x={A[0]} y={A[1] + 13} s={0.62} k="v" pot={0} a={sn(t, 0.84) * 2 * go} fl={{mood: 'happy', lx: -0.5}} />
          <Kid t={t} id="sellcarry" x={X} y={1052 - bob} gh={gh} flip mood="happy" a={-sn(t, 0.84, 0.2) * 1.3 * go} lx={0.6} />
        </Doorstep>
        <Pop t={t} a={wd(17, 'solved') - 0.05} x={470} y={100} s={92}>CASE SOLVED</Pop>
      </g>
    );
  }
  const v = knock(fly(t, [[plants - 0.15, 660, 600, 1.24], [door, 740, 590, 1.18], [sign, 860, 600, 1.12], [say[0] - 0.13, 860, 600, 1.13], [say[0] - 0.12, 850, 600, 1.16], [LE(17) + 0.2, 850, 600, 1.2], [LE(17) + 1.1, 960, 550, 1.02], [246, 960, 560, 1.06]]), t, sign + 0.12, 14),
    down = pr(t, plants - 0.15, plants + 0.3, back),
    st = bump(t, plants + 0.5, 1.2),
    hit = pr(t, sign - 0.3, sign + 0.1, ei),
    curt = bump(t, LE(17) + 0.1, 0.8);
  return (
    <g>
      <Paint />
      <Doorstep t={t} v={v}>
        <Glow17 t={t} a={plants} />
        {/* suspect 2, in its new bed at the far left, trying to look white */}
        <g transform="translate(118 1000)">
          <Plant t={t} x={0} y={0} s={0.62} pot={2} fl={{mood: 'worry', lx: 0.8}} />
          <g transform={`translate(8 ${-0.62 * 540 + sn(t, 2) * 2})`}>
            <path d="M-78 34Q-84 -34 0 -46Q84 -34 78 34L52 20L30 38L8 20L-14 38L-38 20L-58 38Z" fill="#fff" stroke="#5d6690" strokeWidth={4} strokeLinejoin="round" />
          </g>
        </g>
        <Kid t={t} id={t < say[0] - 0.12 ? 'sellpoint' : 'sellproud'} x={360} y={1046} gh={800} mood="happy" lx={0.8} ly={0.1} />
        <Sign x={1080} y={mix(-300, 952, hit)} s={0.98} words={words} a={sn(t, 3.1) * 0.6} />
        <path d="M1010 958Q1080 924 1150 958Q1080 974 1010 958Z" fill="#4d3322" opacity={hit} />
        <Plant t={t} x={700} y={mix(560, 940, down)} s={0.86 * (1 + st * 0.06)} pot={null} k="v" sq={-st * 0.5 + curt * 0.5} a={curt * 8} la={mix(-14, 34, st)} ra={mix(-8, 34, st)} fl={{mood: curt > 0 || st > 0.3 ? 'laugh' : t > say[0] ? 'happy2' : 'happy', lx: 0.2}} />
        <path d="M600 952Q700 900 800 952Q700 976 600 952Z" fill="#4d3322" />
        <path d="M640 940Q700 912 760 940" stroke="#7a5438" strokeWidth={7} fill="none" strokeLinecap="round" />
        <Packet t={t} x={1390} y={900} s={0.5} a={-9} seal={1} />
        <Poof t={t} a={plants + 0.25} x={700} y={950} r={70} c="#8a6040" n={10} />
        <Poof t={t} a={sign + 0.08} x={1080} y={955} r={70} c="#8a6040" n={9} seed={3} />
      </Doorstep>
      <Recap t={t} a={rec} rows={['Dominant V shows. Recessive v waits.', 'Segregation: one allele to each pollen or egg cell', 'Vv pollinates itself: about 3 violet : 1 white', 'Test cross: the unknown plant × vv', 'One white: Vv. All violet: almost surely VV.']} />
    </g>
  );
};
const Glow17: React.FC<{t: number; a: number}> = ({t, a}) => <Rays x={700} y={560} n={14} r={620} c="#fff3a0" o={0.35 * pr(t, a + 0.3, a + 0.8)} a={t * 10} />;

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, from: ['#ffffff', 1440, 540]},
  {C: S3, k: 'zoom'},
  {C: S4, k: 'dis'},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#e2c4ff', 1240, 700]},
  {C: S7, k: 'dis'},
  {C: S8, k: 'dis'},
  {C: S9, k: 'dis'},
  {C: S10, from: ['#e2c4ff', 960, 540]},
  {C: S11, k: 'dis'},
  {C: S12, k: 'dis'},
  {C: S13, from: ['#ffb29f', 960, 540]},
  {C: S14, k: 'dis'},
  {C: S15, from: ['#bfe6f5', 960, 540]},
  {C: S16, k: 'dis'},
  {C: S17, k: 'dis'},
];
