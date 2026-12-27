// Fire never appears here: "heat" is a soft glow, and nobody tries to warm the page.
import React from 'react';
import {Clouds, Cross, Glow, L, LE, Layer, Motes, Pic, Place, Poof, Pop, Rays, Recap, Roll, Spark, Sparks, Txt, back, cl, ei, eio, eo, fly, knock, kf, mix, mixc, pr, proj, rnd, sn, wd, type P, type View} from '@kit';
import {Actor, Alarm, Atom, BROWN, Bag, Bead, Book, Bug, CORAL, Card, Chain, Clock, Deck, Diamond, Flag, Gift, Glass, HAND, INK, Land, LittleFace, Mini, Oxy, PX, PY, Page, Paint, Pencil, Phone, SKY, SPOTS, SUN, Snail, Study, Thermometer, XF, XS, XT, YC, YF, YS, YT, attempt, during, hill, lin, low, popIn, scribble, slope, smooth, type Feel, type Mood} from './cast';

type S = React.FC<{t: number}>;
export type Scene = {C: S; from?: [string, number, number]; k?: 'zoom' | 'dis' | 'cut'};
/** the student at the desk: the desk hides his legs */
const DeskBoy: React.FC<{t: number; id: 'wait' | 'write' | 'slump' | 'admire'; x?: number; mood?: Mood; lx?: number; ly?: number; [k: string]: any}> = ({t, id, x = 960, ...q}) => {
  const p = {wait: [266, 598], write: [277, 590], slump: [272, 546], admire: [330, 610]}[id];
  return <Actor t={t} id={id} x={x} y={986} k={0.85} ax={p[0]} ay={p[1]} clip={p[1] + 2} {...q} />;
};
/** everybody in the room looks at the page */
const toPage = (x: number, y: number) => ({lx: cl((PX - x) / 200, -1, 1), ly: cl((PY - 100 - y) / 300, -1, 1)});
const Queue: React.FC<{t: number; x0?: number; n?: number; a?: number; feel?: Feel; hop?: number}> = ({t, x0 = 800, n = 10, a = 0, feel = 'keen', hop = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const x = x0 + i * 112;
      return <Oxy key={i} t={t} x={x} y={1070} s={0.78 * popIn(t, a + i * 0.07)} seed={i + 30} feel={feel} lx={-0.9} ly={-0.1} arm={hop} up={hop * 26 * Math.abs(sn(t, 0.8, i * 0.17))} />;
    })}
  </g>
);

/** a small sign that is always wide enough for its capitals */
const Tag: React.FC<{t: number; a: number; b?: number; x: number; y: number; c?: string; s?: number; children: string}> = ({t, a, b = 1e9, x, y, c = '#22304f', s = 40, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.3, back) * (1 - pr(t, b - 0.2, b, ei)),
    w = [...children].reduce((n, q) => n + (/[MW]/.test(q) ? 0.96 : /[I .,1]/.test(q) ? 0.38 : 0.74), 1.1) * s;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.5} fill={c} stroke="#fff" strokeWidth={s * 0.09} />
      <Txt x={0} y={s * 0.35} s={s}>
        {children}
      </Txt>
    </g>
  );
};
/** the number of the condition we are at */
const Step: React.FC<{t: number; a: number; b?: number; n: number; children: string}> = ({t, a, b = 1e9, n, children}) =>
  t < a || t > b ? null : (
    <g transform={`translate(${mix(-700, 130, pr(t, a, a + 0.45, back) * (1 - pr(t, b - 0.25, b, ei)))} 120)`}>
      <rect x={0} y={-50} width={children.length * 46 + 90} height={100} rx={30} fill="#22304f" stroke="#fff" strokeWidth={5} />
      <Txt x={70} y={21} s={58} anchor="start">
        {children}
      </Txt>
      <circle r={62} fill={SUN} stroke={INK} strokeWidth={7} />
      <Txt x={0} y={28} s={80} c={INK}>
        {n}
      </Txt>
    </g>
  );

/* 0 ------------------------------------------------------------------ the page and its neighbours */
const S0: S = ({t}) => {
  const paper = wd(0, 'paper'),
    burns = wd(0, 'burns'),
    ox = wd(0, 'oxygen', 2),
    now = wd(0, 'now'),
    caught = wd(0, 'caught'),
    v = fly(t, [[0, 575, 890, 2.9], [paper + 0.6, 590, 895, 2.75], [burns, 690, 905, 2.6], [wd(0, 'there') - 0.1, 715, 890, 2.4], [ox + 0.7, 960, 540, 1.02], [caught - 0.55, 960, 540, 1.04], [caught + 0.05, 1330, 110, 2.7], [L(1), 1320, 110, 2.8]]),
    drop = pr(t, burns - 0.35, burns + 0.1, ei),
    hop = during(t, now, now + 0.9),
    eye = during(t, caught + 0.05, L(1) - 0.45, 0.2);
  return (
    <g>
      <Paint />
      <Study
        t={t}
        v={v}
        hour={10.7}
        behind={<DeskBoy t={t} id="slump" mood="sleepy" lx={-0.8} ly={0.5} />}
        alarm={<Alarm t={t} x={1390} y={64} eye={eye} one lx={-1} ly={1} />}
        page={<Page t={t} x={PX} y={PY} stand name={pr(t, paper - 0.5, paper + 0.9, eio)} title={pr(t, 0.9, 1.5)} snore />}
      >
        {SPOTS.map(([x, y], i) => (
          <Oxy key={i} t={t} x={x} y={y} s={0.64 * popIn(t, ox - 0.25 + i * 0.07)} seed={i} feel={t > now ? 'joy' : 'keen'} {...(t > now - 0.1 ? toPage(x, y) : {lx: sn(t, 2.2, rnd(i))})} arm={hop} up={hop * 24 * Math.abs(sn(t, 0.7, rnd(i)))} />
        ))}
        <Queue t={t} x0={940} n={10} a={ox - 0.4} hop={hop} />
        {t > burns - 0.35 && <Oxy t={t} x={812} y={mix(700, 1040, drop)} s={0.92} seed={2.2} arm={mix(1, 0.35 + 0.3 * sn(t, 0.36), drop)} feel={t > now ? 'joy' : 'keen'} lx={t > ox ? 0.8 : -1} ly={-0.2} sq={during(t, burns + 0.08, burns + 0.36, 0.1) * 0.3} up={hop * 24 * Math.abs(sn(t, 0.7))} />}
        <Tag t={t} a={wd(0, 'oxygen')} b={wd(0, 'there')} x={812} y={905} s={24} c={CORAL}>
          OXYGEN
        </Tag>
        <Motes t={t} n={22} c="#fff2c8" o={0.6} r={3} />
      </Study>
    </g>
  );
};

/* 1 ------------------------------------------------------------------ his evening so far */
const S1: S = ({t}) => {
  const know = wd(1, 'know'),
    eight = wd(1, 'eight'),
    title = wd(1, 'title'),
    name = wd(1, 'written'),
    beau = wd(1, 'beautifully') - 0.3,
    v = fly(t, [[L(1) - 0.3, 960, 600, 1.12], [know - 0.4, 900, 640, 1.22], [know + 0.35, 800, 760, 1.6], [wd(1, 'essay') + 0.5, 660, 880, 2.5], [title, 640, 850, 2.7], [name - 0.3, 575, 800, 5.4], [name + 0.7, 655, 812, 5.4]]),
    look = pr(t, know - 0.1, know + 0.2);
  if (t < beau)
    return (
      <g>
        <Paint />
        <Study
          t={t}
          v={v}
          hour={mix(8, 11, pr(t, L(1) - 0.1, wd(1, 'eleven') + 0.1))}
          behind={<DeskBoy t={t} id="slump" mood={look > 0.5 ? 'worry' : 'flat'} lx={-look} ly={mix(0.1, 0.55, look)} a={sn(t, 4) * 0.5} />}
          page={<Page t={t} x={PX} y={PY} stand eye={pr(t, know + 0.1, know + 0.4)} lx={t < wd(1, 'essay') ? 1 : 0.2 + 0.6 * pr(t, eight - 0.3, eight)} ly={t < wd(1, 'essay') ? -0.6 : -0.2} feel={t > title ? 'proud' : 'calm'} under={pr(t, title, title + 0.5)} />}
        >
          <Queue t={t} x0={1010} n={9} />
          {t > eight - 0.4 && (
            <g transform={`translate(800 850) scale(${popIn(t, eight - 0.35)})`}>
              <ellipse cx={-52} cy={46} rx={9} ry={6} fill="#fff" stroke={INK} strokeWidth={3} />
              <circle r={62} fill="#fff" stroke={INK} strokeWidth={4} />
              <Clock t={t} x={0} y={44} r={36} h={8} ring={during(t, eight, eight + 0.8)} />
            </g>
          )}
        </Study>
      </g>
    );
  const w = fly(t, [[beau, 960, 540, 1.04], [L(2), 930, 520, 1.12]]);
  return (
    <g>
      <Paint />
      <Study t={t} v={w} blur>
        <Actor t={t} id="admire" x={1290} y={1500} k={1.18} mood="focus" wink={t > beau + 0.35} lx={0.9} ly={-0.1} flip back={<Pencil x={534} y={236} a={6 + sn(t, 1.6) * 3} l={200} w={19} />} />
        <g transform={`rotate(${-3 + sn(t, 4) * 0.6} 420 900)`}>
          <Page t={t} x={420} y={1100} h={860} eye={1} feel="proud" lx={1} ly={-0.4} curl={pr(t, beau + 0.4, beau + 1.1)} />
        </g>
        <Sparks t={t} n={5} x={270} y={380} w={330} h={130} c="#ffd23a" r={20} />
      </Study>
    </g>
  );
};

/* 2 ------------------------------------------------------------------ the theory */
type A3 = ['C' | 'H' | 'O', number, number, number, number];
/** one link of paper (6 C, 10 H, 5 O) and six oxygen pairs, before and after: 6 CO2 and 5 H2O. Nothing is lost */
const ATOMS: A3[] = (() => {
  const co2 = (i: number) => [900 + (i % 2) * 230, 330 + Math.floor(i / 2) * 150] as P, // six of them
    h2o = (i: number) => [1430 + (i % 2) * 190, 330 + Math.floor(i / 2) * 150] as P, // five
    ring: P[] = [[925, 540], [860, 640], [740, 640], [675, 540], [740, 440]], // C1 to C5
    c6: P = [675, 345],
    o5: P = [860, 440],
    o: P[] = [[1010, 500], [905, 735], [695, 735], [590, 330]], // O1 O2 O3 O6
    h: P[] = [[985, 600], [832, 712], [768, 712], [610, 585], [780, 375], [725, 285], [640, 270], [962, 770], [640, 770], [535, 375]],
    out: A3[] = [];
  [...ring, c6].forEach((p, i) => out.push(['C', ...p, ...co2(i)]));
  [o5, ...o].forEach((p, i) => out.push(['O', ...p, ...h2o(i)]));
  h.forEach((p, i) => {
    const q = h2o(Math.floor(i / 2));
    out.push(['H', ...p, q[0] + (i % 2 ? 26 : -26), q[1] + 26]);
  });
  for (let i = 0; i < 6; i++)
    for (const d of [-1, 1]) {
      const q = co2(i);
      out.push(['O', 1330 + (i % 2) * 250 + d * 27, 350 + Math.floor(i / 2) * 160, q[0] + d * 54, q[1]]);
    }
  return out;
})();
const BONDS = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 6], [6, 0], [4, 5], [0, 7], [1, 8], [2, 9], [5, 10], [0, 11], [1, 12], [2, 13], [3, 14], [4, 15], [5, 16], [5, 17], [8, 18], [9, 19], [10, 20]];
const S2: S = ({t}) => {
  const th = wd(2, 'theory'),
    pap = wd(2, 'paper'),
    car = wd(2, 'carbon'),
    wat = wd(2, 'water'),
    heat = wd(2, 'heat'),
    cut1 = wd(2, 'on') - 0.05,
    down = wd(2, 'downhill'),
    cut2 = wd(2, 'so') - 0.12,
    chair = wd(2, 'pulls'),
    arms = wd(2, 'folds'),
    waits = wd(2, 'waits');
  if (t < cut1) {
    const v = fly(t, [[L(2) - 0.3, 520, 560, 1.4], [th, 620, 550, 1.25], [pap, 960, 540, 1.03], [cut1, 985, 535, 1.08]]),
      out = pr(t, th + 0.1, pap + 0.2, eo),
      go = (k: string, i: number) => (k === 'H' || (i > 5 && i < 11) ? pr(t, wat - 0.9 + (i % 5) * 0.05, wat + 0.15 + (i % 5) * 0.05) : pr(t, car - 0.9 + (i % 6) * 0.05, car + 0.15 + (i % 6) * 0.05)),
      at = (i: number): P => {
        const [k, a, b, c, d] = ATOMS[i],
          g = go(k, i),
          x = mix(a, c, g) + sn(t, 3, i * 0.13) * 3,
          y = mix(b, d, g) - Math.sin(g * Math.PI) * (50 + 40 * rnd(i)) + sn(t, 2.6, i * 0.21) * 3;
        return [mix(330, x, out), mix(690, y, out)];
      },
      un = 1 - pr(t, car - 0.95, car - 0.55),
      un2 = 1 - pr(t, wat - 0.95, wat - 0.6),
      done = pr(t, car + 0.1, car + 0.35),
      done2 = pr(t, wat + 0.1, wat + 0.35),
      line = (i: number, j: number, o: number, off = 0, key = i + '-' + j + '-' + off) => {
        const [a, b] = at(i), [c, d] = at(j);
        return o > 0 && <path key={key} d={`M${a} ${b + off}L${c} ${d + off}`} stroke={INK} strokeWidth={off ? 6 : 8} opacity={o} strokeLinecap="round" />;
      },
      glow = pr(t, heat - 0.1, heat + 0.4);
    return (
      <g>
        <Paint />
        <Study t={t} v={v} blur>
          <Glow x={1130} y={520} r={980} c="#fff0b8" o={out * (0.85 + glow * 0.15)} />
          {glow > 0 && <Rays x={1200} y={470} n={16} r={1000} c="#fff3c4" o={glow * 0.35} a={t * 9} />}
          <Actor t={t} id="read" x={250} y={1420} k={1.02} mood={glow > 0.3 ? 'joy' : t > th ? 'smile' : 'focus'} lx={t > pap ? 0.8 : 0.3} ly={t > pap ? -0.3 : 0.9}>
            <Book x={372} y={420} w={300} open={pr(t, th - 0.3, th + 0.1)} glow={out * (1 - glow)} />
          </Actor>
          {out > 0 && (
            <g opacity={cl(out * 4)}>
              {BONDS.map(([a, b]) => line(a, b, ATOMS[b][0] === 'H' || (b > 6 && b < 11) || a === 6 || b === 6 ? Math.min(un2, un + 0) : un))}
              {[...Array(6)].map((_, i) => [-7, 7].map((o) => line(21 + i * 2, 22 + i * 2, un, o)))}
              {[...Array(6)].map((_, i) => [21, 22].map((k) => [-6, 6].map((o) => line(i, k + i * 2, done, o))))}
              {[...Array(5)].map((_, i) => [11, 12].map((k) => line(6 + i, k + i * 2, done2)))}
              {ATOMS.map(([k], i) => {
                const [x, y] = at(i);
                return (
                  <g key={i}>
                    <Atom k={k} x={x} y={y} s={mix(0.4, 1.12, out)} />
                    {i > 20 && (
                      <g transform={`translate(${x} ${y})`}>
                        <LittleFace t={t} feel={glow > 0.2 ? 'joy' : done > 0 ? 'keen' : un < 1 ? 'shock' : 'keen'} lx={i % 2 ? -0.5 : 0.5} seed={i} s={1.1} />
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          )}
          <Tag t={t} a={pap} b={car - 0.7} x={790} y={860} s={36}>
            A LINK OF PAPER
          </Tag>
          <Tag t={t} a={wd(2, 'oxygen')} b={car - 0.7} x={1455} y={860} s={36} c={CORAL}>
            6 OXYGEN
          </Tag>
          <Tag t={t} a={car} x={1015} y={775} s={36}>
            6 CARBON DIOXIDE
          </Tag>
          <Tag t={t} a={wat} x={1525} y={775} s={36} c={SKY}>
            5 WATER
          </Tag>
          <Pop t={t} a={heat} x={1250} y={905} s={96} c={SUN}>
            + HEAT
          </Pop>
        </Study>
      </g>
    );
  }
  if (t < cut2) {
    const v = fly(t, [[cut1, 700, 560, 1.35], [down - 0.1, 760, 580, 1.25], [cut2, 960, 640, 1.04]]),
      q = ((t - down) / 0.85) % 1,
      gx = mix(XS, XF + 60, cl(q));
    return (
      <g>
        <Paint />
        <Place id="meadow" v={v} d={0.35} />
        <Clouds t={t} c="#ffffff" o={0.5} y={150} />
        <Layer v={v}>
          <Land t={t} h={0} />
          {t > down && <Glow x={gx} y={hill(gx, 0) - 6} r={70} c="#fff6c0" o={Math.sin(cl(q) * Math.PI)} />}
          {t > down && [0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${900 + i * 170} ${hill(900 + i * 170, 0) - 74}) rotate(${slope(900 + i * 170, (x) => hill(x, 0))}) scale(${popIn(t, down + i * 0.14)})`}>
              <path d="M-34 -9H10V-28L48 0L10 28V9H-34Z" fill={SUN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            </g>
          ))}
          <g transform={`translate(${392 + 6 * sn(t, 1.1)} ${YS + 2}) rotate(${sn(t, 1.1) * 1.4})`}>
            <Page t={t} x={0} y={-26} h={250} eye={1} feel="proud" lx={1} ly={0.4} />
            <path d="M-100 -4H96Q126 -6 124 -36M-84 -4V-26M70 -4V-26M-110 -28H110" stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" />
            <path d="M-100 -4H96Q126 -6 124 -36M-84 -4V-26M70 -4V-26M-110 -28H110" stroke="#ea5a4c" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
          <Curtain t={t} x={690} />
          <Flag t={t} x={1500} y={YF + 4} h={190} />
        </Layer>
      </g>
    );
  }
  const v = fly(t, [[cut2, 1020, 600, 1.12], [arms, 960, 640, 1.2], [waits + 0.6, 960, 700, 1.4]]),
    roll = pr(t, chair - 0.2, chair + 0.75, eo),
    ext = popIn(t, waits - 0.05, 0.4);
  return (
    <g>
      <Paint />
      <Study
        t={t}
        v={v}
        hour={11.1}
        ext={ext}
        behind={<DeskBoy t={t} id="wait" x={mix(1900, 960, roll)} a={(1 - roll) * 9 + during(t, chair + 0.5, chair + 1) * -3} mood={t > waits ? 'focus' : 'smile'} lx={-0.8} ly={0.5} goggles={t > arms ? pr(t, arms, arms + 0.4, back) : 0} />}
        page={<Page t={t} x={PX} y={PY} stand eye={pr(t, waits - 0.3, waits)} lx={1} ly={-0.5} />}
      >
        <Queue t={t} x0={760} n={5} feel={t > waits ? 'shock' : 'keen'} />
      </Study>
    </g>
  );
};
/** hides something. open 0..1 */
const Curtain: React.FC<{t: number; x: number; open?: number; o?: number}> = ({t, x, open = 0, o = 1}) => (
  <g opacity={o} transform={`translate(${x} ${hill(x, 0) + 14})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-124 0V-214M124 14V-214" strokeWidth={13} />
    {[-1, 1].map((d) => (
      <g key={d}>
        {[0, 1, 2].map((i) => {
          const w = mix(41, 12, open),
            a = d * (120 - i * w),
            b = d * (120 - (i + 1) * w),
            q = sn(t, 2.8, i * 0.2) * 4 * (1 - open);
          return <path key={i} d={`M${a} -206H${b}Q${b + q} -100 ${b + q} 0Q${(a + b) / 2} 12 ${a + q} 0Q${a + q} -100 ${a} -206Z`} fill={i % 2 ? '#ea5a4c' : '#f27a6a'} />;
        })}
      </g>
    ))}
    <path d="M-140 -212H140" strokeWidth={17} />
    <path d="M-140 -212H140" stroke="#f6c445" strokeWidth={9} />
    <circle cx={-144} cy={-212} r={11} fill="#f6c445" />
    <circle cx={144} cy={-212} r={11} fill="#f6c445" />
  </g>
);
/* 3 ------------------------------------------------------------------ two questions */
const S3: S = ({t}) => {
  const no = wd(3, 'nothing'),
    cut1 = wd(3, 'there') + 0.25,
    can = wd(3, 'happen'),
    fast = wd(3, 'fast'),
    th = wd(3, 'thermodynamics'),
    ki = wd(3, 'kinetics'),
    cut2 = wd(3, 'so') - 0.05,
    shr = wd(3, 'shrink'),
    in2 = shr + 0.52,
    land = wd(3, 'page');
  if (t < cut1) {
    const v = fly(t, [[L(3) - 0.3, 960, 700, 1.4], [no, 960, 680, 1.45], [cut1, 960, 650, 1.62]]),
      f = pr(t, no - 0.2, no + 0.85, lin),
      hop = pr(t, no + 0.15, no + 0.5);
    return (
      <g>
        <Paint />
        <Study t={t} v={v} hour={mix(11.1, 11.35, hop)} ring={during(t, no + 0.1, no + 0.55)} ext={1} behind={<DeskBoy t={t} id="wait" mood={t > no + 0.4 ? 'flat' : 'focus'} lx={t > no + 0.6 ? 0 : -0.8} ly={t > no + 0.6 ? 0 : 0.5} goggles={1} />} page={<Page t={t} x={PX} y={PY} stand snore />}>
          <g transform={`translate(${470 + Math.sin(f * 9) * 34} ${mix(690, 872, f)}) rotate(${40 + Math.sin(f * 9) * 50})`}>
            <path d="M0 0Q18 -20 42 -4Q22 14 0 0Z" fill="#7dae5a" stroke={INK} strokeWidth={3} />
          </g>
          <Queue t={t} x0={760} n={5} feel="calm" />
        </Study>
      </g>
    );
  }
  if (t < cut2) {
    const v = fly(t, [[cut1, 960, 560, 1.02], [can, 860, 545, 1.08], [fast, 1060, 545, 1.08], [th, 860, 550, 1.12], [ki, 1060, 550, 1.12], [cut2, 1000, 550, 1.05]]),
      A = pr(t, can - 0.25, can + 0.15),
      B = pr(t, fast - 0.25, fast + 0.15),
      up = (a: number) => (1 - popIn(t, a, 0.45)) * 900,
      on1 = t > th - 0.1 && t < ki - 0.4,
      on2 = t > ki - 0.4,
      walk = ((t - fast) / 5.2) % 1,
      sx = walk < 0.5 ? mix(-60, 82, walk * 2) : mix(82, -60, walk * 2 - 1);
    return (
      <g>
        <Paint />
        <Study t={t} v={v} blur>
          <Glow x={on2 ? 1270 : 650} y={480} r={620} c="#fff0b8" o={on1 || on2 ? 0.9 : 0.4} />
          <Card x={650} y={450 + up(cut1 + 0.02)} w={480} h={600} turn={A} a={-2 + sn(t, 4.1)} s={on1 ? 1.05 : 1} c="#4fae8a">
            <circle cy={-60} r={132} fill="#dff5e6" stroke={INK} strokeWidth={6} />
            <path d="M-66 -58L-18 -8L74 -118" stroke={INK} strokeWidth={46} fill="none" />
            <path d="M-66 -58L-18 -8L74 -118" stroke="#3fae6a" strokeWidth={30} fill="none" strokeDasharray={300} strokeDashoffset={300 * (1 - pr(t, can, can + 0.4))} />
            <g stroke="none">
              <Txt x={0} y={196} s={78} c={INK}>
                CAN IT?
              </Txt>
            </g>
          </Card>
          <Card x={1270} y={450 + up(cut1 + 0.14)} w={480} h={600} turn={B} a={2 + sn(t, 4.6)} s={on2 ? 1.05 : 1}>
            <path d="M-190 40H190" strokeWidth={7} />
            <Snail t={t} x={sx} y={38} s={1.12} flip={walk > 0.5} />
            <g stroke="none">
              <Txt x={0} y={196} s={62} c={INK}>
                HOW FAST?
              </Txt>
            </g>
          </Card>
          <Tag t={t} a={th} x={650} y={808} s={42} c="#2f8a62">
            THERMODYNAMICS
          </Tag>
          <Tag t={t} a={ki} x={1270} y={808} s={42} c="#2f74ad">
            CHEMICAL KINETICS
          </Tag>
          <Page t={t} x={960} y={1050} h={170} eye={1} lx={t < fast - 0.2 || on1 ? -1 : 1} ly={-0.8} feel={on2 ? 'keen' : 'calm'} />
        </Study>
      </g>
    );
  }
  if (t < in2) {
    const z = pr(t, shr - 0.15, in2, ei),
      v: View = {cx: mix(860, 585, Math.min(1, z * 3)), cy: mix(720, 930, Math.min(1, z * 3)), z: Math.exp(mix(Math.log(1.3), Math.log(26), z))};
    return (
      <g>
        <Paint />
        <Study t={t} v={v} hour={11.35} ext={1} behind={<DeskBoy t={t} id="wait" mood={t > shr - 0.2 ? 'shock' : 'smirk'} lx={-0.7} ly={0.4} goggles={1 - pr(t, cut2, cut2 + 0.3)} o={1 - pr(t, shr, shr + 0.15)} />} page={<Page t={t} x={PX} y={PY} stand eye={1} feel="shock" />} />
        <rect width={1920} height={1080} fill="#f7f1e4" opacity={pr(t, in2 - 0.16, in2, lin)} />
      </g>
    );
  }
  const v = knock(fly(t, [[in2, 900, 380, 1.5], [land, 900, 620, 1.12], [L(4), 960, 560, 1.03]]), t, land, 18),
    f = pr(t, in2 - 0.1, land, (x) => x * x),
    down = t > land;
  return (
    <g>
      <Paint />
      <Place id="pageland" v={v} d={1}>
        <Motes t={t} n={24} c="#ffffff" o={0.8} />
        <Pencil x={1370} y={930} a={16} l={1250} w={120} />
        <ellipse cx={1366} cy={936} rx={130} ry={20} fill="#6a5a72" opacity={0.22} />
        <ellipse cx={790} cy={1000} rx={150 * (0.4 + 0.6 * f)} ry={17} fill="#6a5a72" opacity={0.25 * f} />
        <Actor t={t} id="run" x={790} y={mix(120, 1000, f)} k={0.52} a={(1 - f) * -50} mood={down ? (t > land + 0.7 ? 'smile' : 'shock') : 'shock'} lx={0.8} ly={down ? -0.6 : 0.8} sq={during(t, land, land + 0.35, 0.12) * 0.22} />
        <Poof t={t} a={land} x={790} y={1000} r={120} c="#fffaf0" />
        <Oxy t={t} x={1130} y={1000} s={0.95 * popIn(t, land + 0.35)} feel="joy" arm={1} lx={-0.8} seed={4} />
      </Place>
      <rect width={1920} height={1080} fill="#f7f1e4" opacity={1 - pr(t, in2, in2 + 0.25, lin)} />
    </g>
  );
};

/* 4 ------------------------------------------------------------------ the wrong party */
/** oxygen that arrives in a straight line, hits, and leaves in a straight line */
const Swarm: React.FC<{t: number; n: number; seed: number; y: number; dy?: number; s: number; D?: number; x0?: number; x1?: number; sp?: number}> = ({t, n, seed, y, dy = 60, s, D = 1150, x0 = -100, x1 = 2020, sp = 1}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const T = (1.5 + rnd(i + seed) * 0.9) / sp,
        u = t / T + rnd(i * 3 + seed),
        c = Math.floor(u),
        q = u - c,
        hx = mix(x0, x1, rnd(i * 7 + c * 13 + seed)),
        hy = y + (rnd(i * 5 + c * 3 + seed) - 0.5) * dy,
        an = 0.7 + rnd(i * 11 + c * 5 + seed) * 0.75,
        dir = rnd(i + c * 7 + seed) > 0.5 ? 1 : -1,
        w = (q - 0.5) * 2 * D,
        hit = cl((q - 0.5) / 0.13);
      return (
        <g key={i}>
          {hit > 0 && hit < 1 && <ellipse cx={hx} cy={hy + 20 * s} rx={(30 + 70 * hit) * s * 1.6} ry={(12 + 22 * hit) * s * 1.6} fill="none" stroke="#fff" strokeWidth={9 * s} opacity={1 - hit} />}
          <Mini x={hx + w * Math.cos(an) * dir} y={hy - Math.abs(w) * Math.sin(an)} s={s} rot={(rnd(i * 2 + c) * 360 + t * 190 * dir) % 360} />
        </g>
      );
    })}
  </g>
);
/** digit i of a counter with six places; it only ever counts up */
const digit = (n: number, i: number) => Math.floor(n / 10 ** (5 - i)) % 10;
const NotScale: React.FC<{t: number; a: number}> = ({t, a}) => (
  <Tag t={t} a={a} x={1720} y={1030} s={26}>
    NOT TO SCALE
  </Tag>
);
const S4: S = ({t}) => {
  const crash = wd(4, 'crash'),
    cut1 = wd(4, 'more') - 0.1,
    cnt = wd(4, 'count'),
    cut2 = wd(4, 'so') - 0.25,
    bounce = wd(4, 'bounce'),
    guest = wd(4, 'guest') - 0.5,
    party = wd(4, 'party');
  if (t < cut1) {
    const v = knock(knock(fly(t, [[L(4) - 0.3, 960, 560, 1.03], [crash - 0.3, 820, 600, 1.14], [cut1, 780, 640, 1.3]]), t, crash, 26), t, crash + 0.5, 16),
      rx = mix(300, 860, pr(t, L(4) - 0.3, cut1, lin));
    return (
      <g>
        <Paint />
        <Place id="pageland" v={v} d={1}>
          <Swarm t={t} n={46} seed={1} y={560} dy={160} s={0.3} D={800} />
          <Swarm t={t} n={36} seed={40} y={770} dy={120} s={0.55} />
          <Swarm t={t} n={17} seed={80} y={1000} dy={60} s={1} D={1400} x0={800} />
          <ellipse cx={rx} cy={1004} rx={160} ry={16} fill="#6a5a72" opacity={0.25} />
          <Actor t={t} id="run" x={rx} y={1000 - 16 * Math.abs(sn(t, 0.62))} k={0.52} mood="shock" lx={sn(t, 0.9)} ly={-0.7} a={sn(t, 0.5) * 2} sq={0.03 + 0.05 * during(t, crash, crash + 0.5)} />
        </Place>
        <NotScale t={t} a={wd(4, 'oxygen')} />
      </g>
    );
  }
  if (t < cut2) {
    const v = knock(fly(t, [[cut1, 760, 640, 1.3], [cnt, 960, 640, 1.35], [cut2, 1040, 600, 1.2]]), t, cnt, 20),
      off = Math.max(0, t - cnt);
    return (
      <g>
        <Paint />
        <Place id="pageland" v={v} d={0.7} />
        <Layer v={v} d={0.8}>
          <Swarm t={t} n={26} seed={140} y={760} dy={120} s={0.5} sp={1.4} />
        </Layer>
        <Layer v={v}>
          <Chain t={t} x={380} y={870} n={11} feel={(i) => (i === 4 || i === 5 ? 'shock' : 'cross')} look={(i) => (i < 5 ? 0.6 : -0.6)} ly={-0.5} />
          <Swarm t={t} n={20} seed={170} y={800} dy={30} s={0.9} sp={1.5} x0={360} x1={1580} />
          <g stroke={INK} strokeLinejoin="round" strokeWidth={8}>
            <path d="M960 830V620" strokeWidth={26} />
            <path d="M960 830V620" stroke="#c6d2dc" strokeWidth={12} />
            <rect x={600} y={400} width={720} height={230} rx={34} fill="url(#hBlue)" />
            <rect x={640} y={440} width={640} height={150} rx={16} fill="#fffaf0" />
            {[...Array(6)].map((_, i) => {
              const d = digit(312408 + (Math.min(t, cnt) - cut1) * 143217, i),
                x = 698 + i * 105,
                fl = off * (1 + rnd(i));
              return (
                <g key={i} transform={`translate(${x + (i - 2.5) * 330 * fl} ${515 - 900 * fl + 1500 * fl * fl}) rotate(${(i - 2.5) * 200 * fl})`}>
                  <rect x={-46} y={-64} width={92} height={128} rx={14} fill={i % 2 ? '#fff' : '#ffe9a8'} strokeWidth={5} />
                  <g stroke="none">
                    <Txt x={0} y={34 + (i > 2 ? sn(t, 0.09, i) * 9 : 0)} s={96} c={INK}>
                      {d}
                    </Txt>
                  </g>
                </g>
              );
            })}
          </g>
        </Layer>
        <NotScale t={t} a={0} />
      </g>
    );
  }
  const v = fly(t, [[cut2, 980, 640, 1.18], [bounce, 1020, 660, 1.24], [guest + 0.6, 860, 720, 1.4], [L(5), 800, 740, 1.5]]),
    T0 = bounce - 0.12,
    q = t - T0,
    slide = pr(t, bounce + 0.15, bounce + 1.05, ei),
    bx = q < 0 ? 1130 + q * 420 : 1130 + 60 * Math.min(q, 0.3) + slide * 760,
    by = q < 0 ? 668 + q * 900 : 668 - Math.sin(cl(q / 0.3) * Math.PI) * 60 + slide * slide * 500,
    walk = pr(t, guest, party - 0.35, lin),
    back2 = pr(t, party + 0.1, party + 0.4);
  return (
    <g>
      <Paint />
      <Place id="pageland_blur" v={v} d={0.7} />
      <Layer v={v} d={0.8}>
        <Swarm t={t} n={9} seed={220} y={640} dy={120} s={0.4} />
      </Layer>
      <Layer v={v}>
        <ellipse cx={960} cy={915} rx={900} ry={34} fill="#6a5a72" opacity={0.18} />
        <Chain t={t} x={390} y={790} n={7} gap={112} s={1.72} cuffAt={5} feel={(i) => (t > guest + 0.3 ? 'cross' : i === 4 || i === 3 ? 'cross' : 'calm')} look={(i) => (t < guest + 0.2 ? cl((bx - 390 - i * 193) / 260, -1, 1) : cl((420 + walk * 300 - 390 - i * 193) / 260, -1, 1))} ly={t < guest ? -0.6 : 0.4} up={(i) => during(t, bounce, bounce + 0.4) * (i === 3 || i === 4 ? -9 : 0)} />
        <Oxy t={t} x={bx} y={by} s={1.5} legs={q > 0} rot={q < 0 ? q * 200 : slide * 160} feel={q < 0 ? 'joy' : slide > 0 ? 'sad' : 'shock'} arm={q < 0 ? 1 : 0.5} lx={0.3} seed={3} shadow={false} />
        <Oxy t={t} x={mix(-120, 690, walk)} y={1010} s={1.55} hat go={walk < 1 ? 1 : 0} seed={7} feel={t > party - 0.15 ? 'tired' : 'joy'} arm={0.15} arm2={mix(0.55, 0.05, back2)} lx={t > party + 0.15 ? 0 : 0.7} ly={t > party + 0.15 ? 0 : -0.8}>
          <Gift x={mix(72, 86, back2)} y={mix(8, 52, back2)} s={0.95} a={sn(t, 0.7) * 5} />
        </Oxy>
      </Layer>
      <NotScale t={t} a={0} />
    </g>
  );
};

/* 5 ------------------------------------------------------------------ the right way round */
/** a big friendly arm in a sleeve that ends in a white glove; the palm is at 0,0 and the arm goes left */
const Arm: React.FC<{c: string; l?: number}> = ({c, l = 700}) => (
  <g stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-l - 150} y={-74} width={l} height={148} rx={26} fill={c} />
    <rect x={-182} y={-84} width={52} height={168} rx={20} fill="#fffaf0" />
    <path d="M-134 -58Q-70 -84 0 -70Q70 -66 92 -34Q100 -10 78 0Q90 40 40 58Q-40 78 -134 56Z" fill="#fff" />
    <path d="M-60 -70Q-20 -116 30 -96Q52 -84 34 -62Q12 -52 -8 -46" fill="#fff" />
  </g>
);
const Fingers: React.FC<{x: number; y: number; a?: number}> = ({x, y, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={7} fill="#fff">
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-22 + i * 5} y={-56 + i * 30} width={84 - i * 7} height={32} rx={16} />
    ))}
  </g>
);
const Lane: React.FC<{t: number; y: number; right: boolean; hit: number; id: string}> = ({t, y, right, hit, id}) => {
  const q = t - hit,
    cx = 1150, // the middle of the bead with the cuff
    hy = y + 92 - HAND * 1.5, // its open hand
    sp = 780,
    px = right ? cx - 100 + Math.min(0, q) * sp : q < 0 ? cx - 128 + q * sp : cx - 128 - q * sp * 0.45,
    py = right ? hy + 58 : q < 0 ? hy + 50 : hy + 50 - q * 120,
    rot = right ? mix(-200, 0, pr(t, hit - 0.95, hit - 0.12)) : q < 0 ? 180 + mix(-90, 0, cl(1 + q)) : 180 - q * 90;
  return (
    <g>
      <clipPath id={id}>
        <rect x={-400} y={y - 262} width={2800} height={524} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <Pic id="pageland_blur" x={-200} y={y - 700} w={2400} />
        <path d={`M${cx - 1200} ${hy + 50}H${cx - 190}`} stroke={right ? '#3fae6a' : '#e5484d'} strokeWidth={8} strokeDasharray="4 26" strokeLinecap="round" opacity={0.8} />
        {right && q > 0 && <Glow x={cx} y={hy} r={150} c="#fff0a0" o={cl(q * 4) * 0.9} />}
        <Chain t={t} x={cx - 118 * 1.5 * 3} y={y + 92} n={7} s={1.5} cuffAt={3} reach={right ? pr(t, hit - 0.2, hit) * 0.6 : 0} feel={(i) => (right && q > 0 ? 'joy' : i === 3 && q > 0 ? 'cross' : 'calm')} look={(i) => (i < 4 ? -0.8 : -1)} ly={-0.6} />
        <Oxy t={t} x={px} y={py + 69} s={1.5} legs={false} rot={rot} seed={right ? 11 : 12} feel={right ? (q > 0 ? 'joy' : 'keen') : q > 0 ? 'dizzy' : 'keen'} arm={right ? 0.35 : 0.7} arm2={right ? mix(0.3, 0.72, pr(t, hit - 0.2, hit)) : 0.8} lx={0.8} />
      </g>
    </g>
  );
};
const S5: S = ({t}) => {
  const ang = wd(5, 'angle'),
    cut1 = wd(5, 'must') - 0.05,
    hit = wd(5, 'round') - 0.1,
    nev = wd(5, 'never'),
    cut2 = wd(5, 'think') - 0.12,
    shake = wd(5, 'handshake'),
    hand = wd(5, 'hand') - 0.12,
    elb = wd(5, 'elbow'),
    noc = wd(5, 'count'),
    cut3 = wd(5, 'that') - 0.12,
    ori = wd(5, 'orientation');
  if (t < cut1) {
    const v = fly(t, [[L(5) - 0.3, 760, 480, 1.05], [ang, 900, 600, 1.25], [cut1, 960, 680, 1.45]]),
      q = pr(t, L(5) - 0.5, ang + 0.32, lin),
      x = mix(150, 812, q),
      y = mix(60, 700, q),
      done = pr(t, ang + 0.32, ang + 0.6);
    return (
      <g>
        <Paint />
        <Place id="pageland" v={v} d={0.7} />
        <Layer v={v}>
          <Swarm t={t} n={7} seed={300} y={760} dy={40} s={0.5} x0={1200} x1={1900} />
          <path d="M150 60L812 700" stroke={CORAL} strokeWidth={8} strokeDasharray="3 24" strokeLinecap="round" opacity={0.75} />
          <Chain t={t} x={370} y={830} n={8} gap={118} s={1.5} cuffAt={4} feel={(i) => (done && i > 1 && i < 6 ? 'cross' : 'calm')} look={(i) => cl((x - 370 - i * 177) / 260, -1, 1)} ly={-0.6} />
          <Oxy t={t} x={x} y={y + 68} s={1.5} legs={false} rot={mix(-560, 180, q)} feel={done ? 'dizzy' : 'shock'} arm={0.9} seed={5} sq={during(t, ang + 0.28, ang + 0.6, 0.12) * 0.2} />
        </Layer>
        <Step t={t} a={wd(5, 'first')} n={1}>
          THE ANGLE
        </Step>
      </g>
    );
  }
  if (t < cut2) {
    const v = fly(t, [[cut1, 960, 540, 1.04], [hit, 1060, 540, 1.13], [cut2, 1090, 540, 1.17]], 0.5);
    return (
      <g>
        <Paint />
        <Layer v={v}>
          <Lane t={t} y={270} right hit={hit} id="laneA" />
          <Lane t={t} y={810} right={false} hit={hit} id="laneB" />
          <rect x={-300} y={531} width={2600} height={18} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <Tick t={t} a={hit + 0.1} x={1600} y={190} s={64} />
          <Cross t={t} a={nev} x={1600} y={730} s={64} />
        </Layer>
      </g>
    );
  }
  if (t < cut3) {
    const v = fly(t, [[cut2, 960, 560, 1.12], [hand - 0.1, 960, 550, 1.03], [cut3, 960, 540, 1.1]]),
      el = t > hand,
      a = pr(t, cut2 - 0.05, shake + 0.05, eo),
      wob = sn(t, 0.42) * 5 * pr(t, shake, shake + 0.2),
      b = pr(t, hand, elb + 0.05, eo),
      wob2 = sn(t, 0.5) * 4 * pr(t, elb, elb + 0.2);
    return (
      <g>
        <Paint />
        <Place id="pageland_blur" v={v} d={0.7} />
        <Layer v={v}>
          <Glow x={960} y={520} r={620} c="#fff0b8" o={0.9} />
          {!el ? (
            <g transform={`translate(960 540) scale(1.25) rotate(${wob})`}>
              <g transform={`translate(${mix(900, 26, a)} 0) scale(-1 1)`}>
                <Arm c="#ea5a4c" />
              </g>
              <g transform={`translate(${mix(-900, -26, a)} 0)`}>
                <Arm c="#3f97d6" />
              </g>
              {a > 0.95 && <Fingers x={66} y={8} />}
            </g>
          ) : (
            <g transform={`translate(960 560) scale(1.25) rotate(${wob2})`}>
              {/* the other arm is bent: the glove holds the elbow */}
              <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
                <path d="M620 330L150 60L250 -290" strokeWidth={164} />
                <path d="M620 330L150 60L250 -290" stroke="#ea5a4c" strokeWidth={148} />
                <path d="M196 -20Q170 10 180 60" stroke="#b93a35" strokeWidth={8} />
              </g>
              <g transform={`translate(262 -332) rotate(-72) scale(.9)`}>
                <Arm c="#ea5a4c" l={10} />
              </g>
              <g transform={`translate(${mix(-900, 40, b)} 40)`}>
                <Arm c="#3f97d6" />
              </g>
              {b > 0.95 && <Fingers x={122} y={46} a={-8} />}
            </g>
          )}
          {!el && <Tick t={t} a={shake + 0.15} x={1420} y={230} s={74} />}
          <Cross t={t} a={noc - 0.05} x={1480} y={240} s={74} />
        </Layer>
      </g>
    );
  }
  const v = fly(t, [[cut3, 960, 620, 1.2], [L(6), 960, 600, 1.08]]),
    q = pr(t, cut3 - 0.2, cut3 + 0.75, eio);
  return (
    <g>
      <Paint />
      <Place id="pageland" v={v} d={0.7} />
      <Layer v={v}>
        <Glow x={960} y={620} r={330} c="#fff0a0" o={q * 0.9} />
        <Chain t={t} x={960 - 118 * 1.7 * 4} y={870} n={9} s={1.7} cuffAt={4} reach={q * 0.5} feel={() => (q > 0.95 ? 'joy' : 'calm')} look={(i) => cl((820 - 158 - i * 200) / 260, -1, 1)} ly={-0.6} />
        <Oxy t={t} x={mix(420, 844, q)} y={mix(500, 816, q)} s={1.7} legs={false} rot={mix(-150, 0, q)} feel={q > 0.95 ? 'joy' : 'keen'} arm={0.4} arm2={0.72 + 0.12 * sn(t, 0.45) * q} lx={0.8} seed={11} />
      </Layer>
      <Pop t={t} a={wd(5, 'proper') - 0.05} x={960} y={240} s={104} c={SUN} r={mix(-11, 0, pr(t, ori - 0.05, ori + 0.25, back))}>
        PROPER ORIENTATION
      </Pop>
    </g>
  );
};
const Tick: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number}> = ({t, a, b = 1e9, x, y, s = 40}) =>
  t < a || t > b ? null : (
    <g transform={`translate(${x} ${y}) scale(${pr(t, a, a + 0.25, back)})`}>
      <circle r={s} fill="#3fae6a" />
      <path d={`M${-s * 0.46} ${s * 0.02}L${-s * 0.12} ${s * 0.36}L${s * 0.48} ${-s * 0.34}`} stroke="#fff" strokeWidth={s * 0.24} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
/* 6 ------------------------------------------------------------------ the hill */
/** a pair standing on the hill, leaning with the ground */
const On: React.FC<{x: number; f?: (x: number) => number; lean?: number; children: any}> = ({x, f = hill, lean = 0.75, children}) => <g transform={`translate(${x} ${f(x)}) rotate(${slope(x, f) * lean})`}>{children}</g>;
const Sledge: React.FC<{t: number; feel: Feel; lx?: number; ly?: number; x?: number}> = ({t, feel, lx = 1, ly = 0.2, x = 392}) => (
  <g transform={`translate(${x + 5 * sn(t, 1.1)} ${YS + 2}) rotate(${sn(t, 1.1) * 1.2})`}>
    <Page t={t} x={0} y={-26} h={250} eye={1} feel={feel} lx={lx} ly={ly} />
    <path d="M-100 -4H96Q126 -6 124 -36M-84 -4V-26M70 -4V-26M-110 -28H110" stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" />
    <path d="M-100 -4H96Q126 -6 124 -36M-84 -4V-26M70 -4V-26M-110 -28H110" stroke="#ea5a4c" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
/** the graph that the landscape has been all along */
const Axis: React.FC<{t: number; a: number}> = ({t, a}) => {
  const p = pr(t, a, a + 0.6, eo);
  return (
    <g>
      <path d={`M126 1010V${mix(1010, 150, p)}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M102 152L126 104L150 152Z" fill={INK} stroke={INK} strokeWidth={8} strokeLinejoin="round" opacity={p > 0.98 ? 1 : 0} />
      <g transform="translate(92 420) rotate(-90)" opacity={pr(t, a + 0.3, a + 0.6)}>
        <Txt x={0} y={0} s={46} c={INK}>
          ENERGY
        </Txt>
      </g>
    </g>
  );
};
const Ends: React.FC<{t: number; a: number}> = ({t, a}) => (
  <g>
    <Tag t={t} a={a} x={290} y={736} s={28} c={CORAL}>
      PAPER + OXYGEN
    </Tag>
    <Tag t={t} a={a + 0.2} x={1620} y={1034} s={32} c="#2f74ad">
      CARBON DIOXIDE + WATER
    </Tag>
  </g>
);
const S6: S = ({t}) => {
  const down = wd(6, 'downhill'),
    h1 = wd(6, 'hill') - 0.2,
    high = wd(6, 'high'),
    cut1 = wd(6, 'old') - 0.08,
    loose = wd(6, 'loosen'),
    neu = wd(6, 'new'),
    cut2 = wd(6, 'the', 3) - 0.1,
    extra = wd(6, 'extra'),
    top = wd(6, 'top'),
    act = wd(6, 'activation');
  if (t < cut1) {
    const g = pr(t, h1, high + 0.15, eio),
      v = knock(fly(t, [[L(6) - 0.3, 700, 600, 1.3], [down, 860, 640, 1.12], [h1 - 0.1, 740, 600, 1.2], [high + 0.2, 880, 470, 1.05], [cut1, 800, 440, 1.16]]), t, h1 + 0.1, 12, 1.4),
      op = pr(t, h1 - 0.5, h1 - 0.05);
    return (
      <g>
        <Paint />
        <Place id="meadow" v={v} d={0.35} />
        <Clouds t={t} c="#ffffff" o={0.5} y={150} />
        <Layer v={v}>
          <Land t={t} h={g} />
          {t > down - 0.1 && [0, 1, 2].map((i) => {
            const x = 1000 + i * 150;
            return (
              <g key={i} opacity={1 - g} transform={`translate(${x} ${hill(x, g) - 74}) rotate(${slope(x, (q) => hill(q, g))}) scale(${popIn(t, down - 0.1 + i * 0.14) * (1 + 0.12 * sn(t, 0.8, -i * 0.2))})`}>
                <path d="M-34 -9H10V-28L48 0L10 28V9H-34Z" fill={SUN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              </g>
            );
          })}
          <Curtain t={t} x={690} open={op} o={1 - pr(t, h1 + 0.1, h1 + 0.35)} />
          <Sledge t={t} feel={t > h1 ? 'shock' : 'proud'} ly={mix(0.2, -1, g)} />
          {[0, 1, 2].map((i) => (
            <Oxy key={i} t={t} x={60 + i * 90} y={YS} s={0.6} seed={i + 2} feel={t > h1 ? 'shock' : 'keen'} lx={0.8} ly={-g} />
          ))}
          <Flag t={t} x={1500} y={YF + 4} h={190} />
          {g > 0 && g < 1 && [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={XS + 40 + i * 130 + sn(t, 0.2, i) * 8} cy={hill(XS + 40 + i * 130, g) - 14 - 40 * rnd(i + Math.floor(t * 8))} r={8 + 6 * rnd(i)} fill="#b98a5a" stroke={INK} strokeWidth={3} />)}
        </Layer>
        <Step t={t} a={wd(6, 'second')} b={h1 - 0.2} n={2}>
          THE ENERGY
        </Step>
      </g>
    );
  }
  if (t < cut2) {
    const v = fly(t, [[cut1, 860, 190, 2.1], [loose, 925, 160, 2.45], [cut2, 940, 150, 2.6]]),
      c = pr(t, cut1 - 0.1, loose - 0.15, eo),
      st = pr(t, loose - 0.1, loose + 0.5) * (1 + 0.12 * sn(t, 0.3)),
      nw = pr(t, neu - 0.05, wd(6, 'form'), eio),
      ox = mix(790, 868, c),
      bx = mix(915, 1022, c),
      y = 215;
    return (
      <g>
        <Paint />
        <Place id="meadow" v={v} d={0.25} />
        <Clouds t={t} c="#ffffff" o={0.55} y={250} s={1.3} />
        <Layer v={v}>
          <Land t={t} />
          <Glow x={940} y={y - 60} r={150} c="#fff0a0" o={nw * 0.9} />
          {/* the new bond begins before the old one has let go */}
          {nw > 0 &&
            [-6, 6].map((q) => {
              const a = (slope(ox) * 0.55 * Math.PI) / 180,
                b = (slope(bx) * 0.5 * Math.PI) / 180,
                r = (27 + st * 17) * 0.95,
                x1 = ox + r * Math.cos(a) + 44 * Math.sin(a),
                y1 = hill(ox) + r * Math.sin(a) - 44 * Math.cos(a),
                x2 = bx + 56 * Math.sin(b),
                y2 = hill(bx) - 56 * Math.cos(b);
              return <path key={q} d={`M${x1} ${y1 + q}L${mix(x1, x2, nw)} ${mix(y1, y2, nw) + q}`} stroke="#2f8a62" strokeWidth={4.6} strokeDasharray="7 7" strokeLinecap="round" />;
            })}
          <g transform={`translate(0 ${sn(t, 0.16) * 1.2 * st})`}>
            <On x={ox} lean={0.55}>
              <Oxy t={t} x={0} y={2} s={0.95} stretch={st * 17} feel={nw > 0.4 ? 'joy' : t > loose - 0.1 ? 'cross' : 'tired'} go={c < 0.98 ? 0.8 : 0} arm={0.15} lx={0.9} seed={6} />
            </On>
            <On x={bx} lean={0.5}>
              <Bead t={t} x={0} y={-56} s={0.92} feel={nw > 0.4 ? 'joy' : 'cross'} lx={-0.9} seed={2} />
            </On>
          </g>
          {t > loose - 0.1 && [0, 1, 2, 3].map((i) => {
            const q = (t * 1.5 + i * 0.27) % 1;
            return <path key={i} transform={`translate(${ox + (i % 2 ? 46 : -46) * (1 + q * 0.6)} ${y - 76 - 34 * Math.sin(q * Math.PI)}) scale(${0.7 * (1 - q)})`} d="M0 -12Q10 4 0 9Q-10 4 0 -12Z" fill="#8cc8ee" stroke={INK} strokeWidth={3} />;
          })}
        </Layer>
        <Tag t={t} a={loose} x={620} y={900} s={44} c={CORAL}>
          OLD BOND STRETCHES
        </Tag>
        <Tag t={t} a={neu} x={1370} y={900} s={44} c="#2f8a62">
          NEW BOND BEGINS
        </Tag>
      </g>
    );
  }
  const v = fly(t, [[cut2, 960, 540, 1.06], [top, 960, 540, 1], [L(7), 960, 530, 1.03]], 0.4),
    g = pr(t, extra - 0.05, top + 0.05, eio),
    m = popIn(t, cut2 + 0.25, 0.6);
  return (
    <g>
      <Paint />
      <Place id="meadow" v={v} d={0.35} />
      <Clouds t={t} c="#ffffff" o={0.5} y={130} />
      <Layer v={v}>
        <Land t={t} />
        <Axis t={t} a={cut2} />
        <Ends t={t} a={cut2 + 0.35} />
        <Flag t={t} x={1500} y={YF + 4} h={150} />
        {/* the map of the hill is as tall as the hill */}
        <g transform={`translate(290 ${YS - 50}) scale(1 ${m})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d="M-66 0L-22 -14L22 0L66 -14V-380L22 -366L-22 -380L-66 -366Z" fill="#fffaf0" />
          <path d="M-22 -14V-380M22 0V-366" stroke="#cfd8e6" strokeWidth={4} />
          <path d="M-54 -70C-20 -76 -20 -320 4 -320C26 -320 24 -30 56 -34" fill="none" stroke={CORAL} strokeWidth={8} strokeLinecap="round" />
        </g>
        <Oxy t={t} x={290} y={YS} s={0.95} arm={0.5} feel={t > act ? 'tired' : 'shock'} ly={-1} lx={0.2} seed={4} />
        {[0, 1].map((i) => (
          <Oxy key={i} t={t} x={430 + i * 78} y={YS} s={0.62} seed={i + 20} lx={1} ly={-0.8} feel="shock" />
        ))}
        <path d={`M${XS - 20} ${YS}H${XT + 170}`} stroke={INK} strokeWidth={6} strokeDasharray="18 14" strokeLinecap="round" opacity={pr(t, extra - 0.3, extra)} />
        {g > 0.02 && (
          <g strokeLinejoin="round" strokeLinecap="round">
            <path d={`M${XT} ${YS - 6}V${mix(YS - 40, YT + 70, g)}`} stroke={INK} strokeWidth={34} />
            <path d={`M${XT - 40} ${mix(YS - 30, YT + 76, g)}H${XT + 40}L${XT} ${mix(YS - 90, YT + 16, g)}Z`} fill={SUN} stroke={INK} strokeWidth={9} />
            <path d={`M${XT} ${YS - 6}V${mix(YS - 40, YT + 80, g)}`} stroke={SUN} strokeWidth={18} />
          </g>
        )}
      </Layer>
      <Pop t={t} a={act - 0.05} x={850} y={766} s={61} c={SUN}>
        ACTIVATION ENERGY
      </Pop>
      <Tag t={t} a={extra + 0.4} x={960} y={1030} s={26}>
        ONE HILL DRAWN. REAL LIFE HAS MANY STEPS
      </Tag>
    </g>
  );
};

/* 7 ------------------------------------------------------------------ they run up, and they roll back */
/** the crowd at the foot of the hill: it always moves, and it meets a little more often when it is warm */
const Crowd: React.FC<{t: number; n?: number; x0?: number; x1?: number; seed?: number; s?: number; warm?: number; feel?: Feel}> = ({t, n = 9, x0 = 190, x1 = 500, seed = 0, s = 0.62, warm = 0, feel = 'keen'}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const x = mix(x0, x1, (i + 0.5) / n) + sn(t, 1.9 + rnd(i + seed) * 0.8, rnd(i * 3 + seed)) * 26;
      return <Oxy key={i} t={t} x={x} y={YS + 1 + (i % 3) * 5} s={s} go={0.7} pace={2 + warm * 0.4} seed={i + seed} feel={feel} lx={sn(t, 1.9, i)} />;
    })}
  </g>
);
/** 14 tries, each up to its own height, all too low */
const TRY = [...Array(14)].map((_, i) => ({x0: 200 + i * 22, top: 590 - 230 * rnd(i * 3.7 + 1) ** 1.6, d: rnd(i * 5) * 0.3}));
const Pack: React.FC<{t: number; a: number; T?: number}> = ({t, a, T = 2.05}) => (
  <g>
    {TRY.map((r, i) => {
      const q = (t - a - r.d) / T,
        p = attempt(q, r.x0, r.top),
        rolling = q > 0.5 && q < 1;
      return (
        <On key={i} x={p.x} lean={rolling ? 0 : 0.7}>
          <Oxy t={t} x={0} y={2} s={0.66} rot={rolling ? p.roll : 0} go={q > 0 && q < 0.45 ? 1.4 : 0.5} pace={3} arm={p.top ? 0.9 : rolling ? 0.6 : 0.1} feel={q <= 0 ? 'keen' : p.up ? 'keen' : q >= 1 ? 'tired' : 'dizzy'} seed={i + 50} lx={0.8} ly={q <= 0 ? -0.5 : 0} shadow={!rolling} />
        </On>
      );
    })}
  </g>
);
const S7: S = ({t}) => {
  const run1 = wd(7, 'they') - 0.05,
    run2 = wd(7, 'they', 3) - 0.05,
    cut1 = wd(7, 'up', 3) - 0.08,
    four = wd(7, 'four'),
    noth = wd(7, 'nothing'),
    cut2 = wd(7, 'so') - 0.1,
    know = wd(7, 'knows'),
    feel = wd(7, 'feeling');
  if (t < cut1) {
    const v = fly(t, [[L(7) - 0.3, 420, 600, 1.7], [wd(7, 'nobody'), 560, 520, 1.3], [run1, 560, 500, 1.35], [run1 + 0.9, 720, 440, 1.45], [run2 - 0.2, 520, 520, 1.45], [run2 + 0.75, 830, 290, 2], [run2 + 1.1, 830, 300, 2], [cut1, 640, 470, 1.6]]),
      q = (t - run2 + 0.05) / 2.1,
      p = attempt(q, 480, 262),
      rolling = q > 0.5;
    return (
      <g>
        <Paint />
        <Place id="meadow" v={v} d={0.3} />
        <Clouds t={t} c="#ffffff" o={0.55} y={170} />
        <Layer v={v}>
          <Land t={t} />
          <Thermometer x={-20} y={YS + 14} h={330} v={5 + 0.15 * sn(t, 2)} />
          <Deck x={118} y={YS + 2} s={0.95} />
          <g transform="rotate(-24 118 600)">
            <Oxy t={t} x={112} y={YS - 26} s={0.66} legs feel="proud" arm={0.1} seed={9} shadow={false} />
          </g>
          {t < run2 - 0.1 ? <Pack t={t} a={run1} /> : <Pack t={t} a={run2} />}
          {/* the best of them: one hat almost reaches the top */}
          <On x={q > 0 ? p.x : 500} lean={rolling ? 0 : 0.7}>
            <Oxy t={t} x={0} y={2} s={0.72} hat rot={rolling ? p.roll : 0} go={q > 0 && q < 0.45 ? 1.4 : 0.4} pace={3} arm={p.top ? 1 : 0.2} feel={q <= 0 ? 'keen' : rolling ? 'dizzy' : p.top ? 'shock' : 'keen'} lx={0.8} ly={-0.5} seed={77} shadow={!rolling} />
          </On>
        </Layer>
      </g>
    );
  }
  if (t < cut2) {
    const v = fly(t, [[cut1, 960, 640, 1.15], [four, 1040, 700, 1.4], [noth - 0.3, 900, 760, 1.55], [cut2, 760, 840, 1.9]]);
    return (
      <g>
        <Paint />
        <Study t={t} v={v} hour={11.7} ext={1} extX={1390} clock={false} behind={<DeskBoy t={t} id="admire" x={920} mood={t > noth - 0.2 ? 'worry' : 'focus'} lx={0.6} ly={0.4} back={<Pencil x={534} y={236} a={6} l={170} w={17} c="#f0695a" />} />} page={<Page t={t} x={PX} y={PY} stand eye={pr(t, noth - 0.4, noth - 0.1)} feel="cross" lx={1} ly={-0.3} />}>
          {[150, 128, 106, 84].map((l, i) => (
            <g key={l} transform={`translate(${1130 + i * 52} 1034) scale(${popIn(t, wd(7, 'sharpened') + i * 0.16)})`}>
              <Pencil x={0} y={-l} a={180} l={l * 1.0} w={20} c={['#ffd23a', '#3f97d6', '#4fae8a', '#f0695a'][i]} />
            </g>
          ))}
          {[...Array(12)].map((_, i) => (
            <path key={i} d="M-12 0A12 12 0 1 1 6 9A6 6 0 0 0 -3 3Z" transform={`translate(${1010 + rnd(i) * 80} ${1040 - (1 - Math.abs(rnd(i) - 0.5) * 2) * 24 * rnd(i * 3)}) rotate(${rnd(i * 7) * 360}) scale(${popIn(t, wd(7, 'sharpened') + i * 0.05)})`} fill={i % 3 ? '#f4cf98' : '#ffd23a'} stroke={INK} strokeWidth={2.4} />
          ))}
        </Study>
      </g>
    );
  }
  const v = fly(t, [[cut2, 860, 830, 1.75], [feel, 980, 790, 1.9], [L(8), 860, 830, 1.8]]),
    u = t < know + 0.35 ? pr(t, cut2 + 0.05, know + 0.35, eo) * 0.78 : 0.78 * (1 - pr(t, know + 0.5, feel + 0.6, ei)),
    sl = t > know + 0.45,
    rx = mix(790, 1230, u),
    ry = mix(1030, 720, u);
  return (
    <g>
      <Paint />
      <Study t={t} v={v} hour={11.75} clock={false} page={<Page t={t} x={PX} y={PY} stand eye={1} lx={1} ly={-u} feel={sl ? 'joy' : 'calm'} />}>
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={1120 + [0, 18, -8, 22, 30][i]} y={1044 - (i + 1) * 54} width={[250, 220, 240, 190, 170][i]} height={54} rx={7} fill={['#4fae8a', '#ffd23a', '#8b9bd6', '#f27a6a', '#6db7e6'][i]} />
              <path d={`M${1150 + [0, 18, -8, 22, 30][i]} ${1030 - (i + 1) * 54 + 26}h90`} stroke="#fff" strokeWidth={6} />
            </g>
          ))}
          <path d="M740 1040L1276 662L1300 690L766 1068Z" fill="#fffdf6" />
          <path d="M728 1032L1266 652L1280 668L742 1048Z" fill="#3f97d6" />
        </g>
        <Actor t={t} id="run" x={rx} y={ry - (sl ? 36 : 6)} k={0.24} a={sl ? -74 : -30} mood={sl ? 'shock' : 'joy'} lx={1} ly={-0.5} />
      </Study>
    </g>
  );
};

/* 8 ------------------------------------------------------------------ what counts */
const Board: React.FC<{t: number; a: number; x: number; y: number; title: string; n: (i: number) => number; c: string; hot?: boolean}> = ({t, a, x, y, title, n, c, hot}) => (
  <g transform={`translate(${x} ${y + (1 - popIn(t, a, 0.45)) * 900})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <path d="M-190 150V420M190 150V420" strokeWidth={24} />
    <path d="M-190 150V420M190 150V420" stroke="#c6d2dc" strokeWidth={11} />
    <rect x={-300} y={-170} width={600} height={340} rx={36} fill={c} />
    <rect x={-262} y={-36} width={524} height={168} rx={18} fill="#fffaf0" />
    <g stroke="none">
      <Txt x={0} y={-74} s={68}>
        {title}
      </Txt>
    </g>
    {[...Array(6)].map((_, i) => (
      <g key={i} transform={`translate(${-215 + i * 86} 48)`}>
        <rect x={-37} y={-60} width={74} height={120} rx={12} fill={hot && i === 5 ? SUN : i % 2 ? '#fff' : '#eef3fa'} strokeWidth={4} />
        <g stroke="none">
          <Txt x={0} y={29} s={80} c={INK}>
            {n(i)}
          </Txt>
        </g>
      </g>
    ))}
  </g>
);
/** a glove that counts */
const Count: React.FC<{x: number; y: number; n: number; flip?: boolean}> = ({x, y, n, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} stroke={INK} strokeWidth={4} strokeLinejoin="round" fill="#fff">
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-23 + i * 12} y={i < n ? -58 + (i === 1 || i === 2 ? -6 : 0) : -24} width={12} height={i < n ? 50 : 20} rx={6} />
    ))}
    <rect x={18} y={-22} width={12} height={n > 4 ? 32 : 20} rx={6} transform={`rotate(${n > 4 ? 52 : 12} 24 -4)`} />
    <rect x={-24} y={-22} width={50} height={40} rx={15} />
  </g>
);
const S8: S = ({t}) => {
  const h1 = wd(8, 'round') - 0.05,
    h2 = wd(8, 'energy') - 0.05,
    h3 = wd(8, 'effective'),
    cut1 = wd(8, 'only') - 0.12,
    count = wd(8, 'count'),
    rate = wd(8, 'rate'),
    cut2 = wd(8, 'not') - 0.12,
    works = wd(8, 'works');
  if (t < cut1) {
    const v = knock(knock(fly(t, [[L(8) - 0.3, 840, 660, 1.2], [h1, 860, 640, 1.3], [h2 + 0.3, 900, 640, 1.22], [h3 + 0.2, 920, 640, 1.42], [cut1, 940, 620, 1.3]]), t, h2, 12), t, h3, 14),
      hy = 850 - HAND * 1.6,
      A = t - h1,
      B = t - h2,
      C = t - h3,
      ok = C > 0;
    return (
      <g>
        <Paint />
        <Place id="pageland" v={v} d={0.7} />
        <Layer v={v}>
          <Glow x={960} y={hy + 30} r={mix(80, 420, pr(t, h3, h3 + 0.5))} c="#fff0a0" o={ok ? 0.95 : 0} />
          <Chain t={t} x={960 - 118 * 1.6 * 3} y={850} n={7} s={1.6} cuffAt={3} reach={cl(during(t, h1 - 0.3, h1 + 0.3) * 0.5 + pr(t, h3 - 0.2, h3) * 0.6)} feel={() => (ok ? 'joy' : t > h1 + 0.2 ? 'cross' : 'calm')} look={(i) => (i < 4 ? 0.4 : -0.7)} ly={-0.6} up={(i) => (ok ? 22 * Math.abs(sn(t, 0.6, i * 0.12)) * (i === 3 ? 0 : 1) : 0)} />
          {/* right way round, but slow */}
          {A < 0.9 && <Oxy t={t} x={A < 0 ? 846 + A * 230 : 846 - A * 260} y={hy + 118 - Math.max(0, A) * 160} s={1.55} legs={false} feel={A < 0 ? 'calm' : 'sad'} arm={0.35} arm2={0.7} lx={A < 0 ? 0.9 : -0.6} seed={11} rot={Math.max(0, A) * -30} o={1 - pr(t, h1 + 0.55, h1 + 0.9)} />}
          {/* fast, but the wrong way */}
          {B > -0.62 && B < 0.7 && (
            <g>
              {B < 0 && [0, 1, 2].map((i) => <path key={i} d={`M${600 + B * 1500 - i * 30} ${hy + 20 + i * 34 + B * 500}l-190 -62`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.9} />)}
              <Oxy t={t} x={B < 0 ? 800 + B * 1500 : 800 - B * 900} y={(B < 0 ? hy + 80 + B * 500 : hy + 80 - B * 900) + 40} s={1.55} legs={false} feel={B < 0 ? 'cross' : 'dizzy'} arm={0.8} rot={180 + (B > 0 ? B * -500 : B * 160)} seed={12} />
            </g>
          )}
          {/* both */}
          {C > -0.6 && (
            <g>
              {C < 0 && [0, 1, 2].map((i) => <path key={i} d={`M${640 + C * 1500 - i * 30} ${hy + 20 + i * 34 + C * 380}l-190 -48`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.9} />)}
              <Oxy t={t} x={C < 0 ? 846 + C * 1500 : 846} y={(C < 0 ? hy + 50 + C * 380 : hy + 50) + 68 - (ok ? Math.abs(sn(t, 0.6)) * 8 : 0)} s={1.55} legs={false} feel={ok ? 'joy' : 'keen'} arm={ok ? 1 : 0.35} arm2={0.75} lx={0.9} seed={13} rot={C < 0 ? C * 60 : 0} />
            </g>
          )}
          {ok && <Sparks t={t} n={9} x={760} y={hy - 170} w={400} h={260} c="#ffd23a" r={30} />}
        </Layer>
        <Tag t={t} a={h1 + 0.05} b={h2 - 0.15} x={1420} y={250} s={48} c={CORAL}>
          TOO SLOW
        </Tag>
        <Cross t={t} a={h1 + 0.05} b={h2 - 0.15} x={1180} y={250} s={50} />
        <Tag t={t} a={h2 + 0.05} b={h3 - 0.15} x={1440} y={250} s={48} c={CORAL}>
          WRONG WAY
        </Tag>
        <Cross t={t} a={h2 + 0.05} b={h3 - 0.15} x={1180} y={250} s={50} />
        <Pop t={t} a={h3} x={960} y={190} s={100} c={SUN}>
          EFFECTIVE COLLISION
        </Pop>
      </g>
    );
  }
  if (t < cut2) {
    const v = fly(t, [[cut1, 960, 560, 1.05], [count + 0.3, 960, 540, 1], [rate, 1000, 545, 1.04], [cut2, 1015, 545, 1.07]]);
    return (
      <g>
        <Paint />
        <Place id="pageland" v={v} d={0.6} />
        <Layer v={v}>
          <Swarm t={t} n={34} seed={400} y={940} dy={60} s={0.62} sp={1.3} />
          <Board t={t} a={cut1 - 0.05} x={560} y={430} title="HITS" c="#2f74ad" n={(i) => digit(618230 + (t - cut1) * 61379, i)} />
          <Board t={t} a={count - 0.45} x={1330} y={430} title="EFFECTIVE" c="#2f8a62" n={(i) => (i === 5 && t > count - 0.05 ? 1 : 0)} hot={t > count - 0.05} />
          {t > rate && <Arrow3 x={1330} y={690} t={t} a={rate} />}
        </Layer>
        <Pop t={t} a={rate + 0.05} x={proj(v, 1330, 0)[0]} y={910} s={120} c={SUN}>
          RATE
        </Pop>
      </g>
    );
  }
  const often = wd(8, 'often'),
    it = wd(8, 'it') - 0.1,
    n = t < it ? Math.min(10, Math.floor(Math.max(0, (t - cut2) * 9))) : t > works - 0.25 ? 1 : 0,
    v = fly(t, [[cut2, 960, 560, 1.05], [often, 960, 600, 1.15], [works, 980, 620, 1.32]]);
  return (
    <g>
      <Paint />
      <Study t={t} v={v} blur>
        <Glow x={960} y={560} r={700} c="#fff0b8" o={0.85} />
        {t > often - 0.1 && t < works - 0.3 && [0, 1, 2, 3, 4].map((i) => <Mini key={i} x={300 + rnd(i) * 1400} y={((t * 260 + i * 230) % 1200) - 60} s={0.8} rot={t * 120 + i * 60} />)}
        <Page
          t={t}
          x={960}
          y={1010}
          h={720}
          eye={1}
          feel={t > works - 0.25 ? 'proud' : t > it - 0.4 ? 'shock' : 'keen'}
          lx={t > works - 0.25 ? 0.9 : Math.floor(t * 4.5) % 2 ? 1 : -1}
          ly={-0.4}
          arms={
            <g strokeLinecap="round" fill="none">
              {[-1, 1].map((d) => {
                const one = t > works - 0.25,
                  up = one ? (d > 0 ? 1 : 0) : 1,
                  hy = mix(-40, -190, up) + sn(t, 0.7, d * 0.2) * 3;
                return (
                  <g key={d}>
                    <path d={`M${d * 100} -110Q${d * 160} -80 ${d * 172} ${hy + 14}`} stroke={INK} strokeWidth={8} />
                    <Count x={d * 172} y={hy} flip={d < 0} n={one ? (d > 0 ? 1 : 0) : d < 0 ? Math.min(5, n) : Math.max(0, n - 5)} />
                  </g>
                );
              })}
            </g>
          }
        />
        {t > works - 0.2 && <Sparks t={t} n={5} x={1290} y={360} w={170} h={170} c="#ffd23a" r={26} />}
      </Study>
    </g>
  );
};
/** a fat arrow that points down */
const Arrow3: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => (
  <g transform={`translate(${x} ${y + sn(t, 0.7) * 6}) scale(${popIn(t, a)})`}>
    <path d="M-20 -50H20V6H48L0 58L-48 6H-20Z" fill={SUN} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  </g>
);

/* 9 ------------------------------------------------------------------ warm it */
/** the way of a runner with enough energy: slower and slower to the top, then down */
const climb = (q: number, x0: number, f = 1) =>
  kf(cl(q), [[0, x0], [0.18, 600], [0.36, 790], [0.5, 905], [0.56, 950], [0.7, 1130], [0.84, 1400], [1, 1760 * f]], lin);
const Over: React.FC<{t: number; a: number; T: number; x0: number; seed: number; s?: number}> = ({t, a, T, x0, seed, s = 0.9}) => {
  const q = (t - a) / T;
  if (q <= 0 || q >= 1) return null;
  const x = climb(q, x0);
  return (
    <On x={x} lean={0.8}>
      <Oxy t={t} x={0} y={2} s={s} go={1.3} pace={3.4} feel={q > 0.5 ? 'joy' : 'cross'} arm={q > 0.5 ? 1 : 0.15} lx={0.9} seed={seed} />
    </On>
  );
};
const S9: S = ({t}) => {
  const warm = wd(9, 'warm'),
    little = wd(9, 'little'),
    more = wd(9, 'more', 2),
    cut1 = wd(9, 'for') - 0.12,
    ten = wd(9, 'ten'),
    twice = wd(9, 'twice');
  const lit = pr(t, warm, warm + 1);
  if (t < cut1) {
    const v = fly(t, [[L(9) - 0.3, 960, 540, 1.04], [warm + 0.1, 640, 520, 1.25], [little - 0.5, 960, 520, 1.04], [more, 960, 520, 1.05], [cut1, 980, 520, 1.03]], 0.5),
      cool: number[] = [], // starts: one every 1.1 s in the cool, two in the warm
      T = 2.1;
    for (let a = warm - 6.6; a < warm; a += 1.1) cool.push(a);
    for (let a = warm; a < cut1; a += 0.55) cool.push(a);
    const p1 = pr(t, little - 0.3, little + 0.2),
      p2 = pr(t, more - 0.3, more + 0.5);
    return (
      <g>
        <Paint />
        <Place id="meadow" v={v} d={0.35} />
        {lit > 0 && <Place id="meadow_lit" v={v} d={0.35} op={lit * 0.9} />}
        <Clouds t={t} c="#ffffff" o={0.5} y={130} />
        <Layer v={v}>
          <Land t={t} warm={lit} />
          <Flag t={t} x={1600} y={YF + 4} h={150} />
          <Thermometer x={108} y={YS + 14} h={400} v={mix(5, 15, pr(t, warm, warm + 0.9))} />
          <Crowd t={t} n={6} s={0.8} x0={210} x1={510} warm={lit} feel={lit > 0.5 ? 'joy' : 'keen'} />
          {[...Array(8)].map((_, i) => {
            // the bumps: hardly more of them when it is warm
            const per = mix(0.92, 0.9, lit),
              q = (t / per + i / 8) % 1;
            return q < 0.25 ? <Spark key={i} x={225 + i * 40} y={YS - 84 - (i % 2) * 12} r={22 * Math.sin((q / 0.25) * Math.PI)} c="#fff" /> : null;
          })}
          {[0, 1, 2, 3].map((i) => {
            const q = (((t / 1.9 + i * 0.27) % 1) + 1) % 1,
              r = attempt(q, 500, 470 - i * 36);
            return (
              <On key={i} x={r.x} lean={q > 0.5 ? 0 : 0.7}>
                <Oxy t={t} x={0} y={2} s={0.8} rot={q > 0.5 ? r.roll : 0} go={q < 0.45 ? 1.3 : 0} feel={q > 0.5 ? 'dizzy' : 'keen'} seed={i + 90} shadow={false} />
              </On>
            );
          })}
          {cool.map((a, i) => (
            <Over key={i} t={t} a={a} T={T} x0={500} seed={i + 9} />
          ))}
        </Layer>
        {t > little - 0.5 && (
          <g transform={`translate(1545 ${mix(-260, 205, pr(t, little - 0.5, little - 0.1, back))})`}>
            <rect x={-320} y={-150} width={640} height={320} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={6} />
            {[
              ['MEETINGS', 400, mix(1, 1.02, p1), '#3f97d6'],
              ['OVER THE HILL', 200, mix(1, 2, p2), '#f0695a'],
            ].map(([w, l, k, c], i) => (
              <g key={i} transform={`translate(-285 ${-90 + i * 145})`}>
                <Txt x={0} y={0} s={40} c={INK} anchor="start">
                  {w}
                </Txt>
                <rect x={0} y={22} width={(l as number) * (k as number)} height={48} rx={14} fill={c as string} stroke={INK} strokeWidth={5} />
                <path d={`M${l} 12V80`} stroke={INK} strokeWidth={5} strokeDasharray="9 8" />
              </g>
            ))}
            {p2 > 0.9 && (
              <Txt x={225} y={108} s={66} c={INK}>
                x 2
              </Txt>
            )}
          </g>
        )}
      </g>
    );
  }
  const v = fly(t, [[cut1, 960, 620, 1.04], [L(10), 990, 620, 1.08]]),
    go = Math.max(0, t - cut1),
    d = 150;
  return (
    <g>
      <Paint />
      <Place id="meadow_lit" v={v} d={0.35} />
      <Layer v={v}>
        {[0, 1].map((i) => {
          const y = 560 + i * 330,
            x = 330 + go * d * (1 + i);
          return (
            <g key={i}>
              <path d={`M-200 ${y}H2200`} stroke={INK} strokeWidth={58} />
              <path d={`M-200 ${y}H2200`} stroke={i ? '#ffd98a' : '#bcd6f2'} strokeWidth={46} />
              {[...Array(14)].map((_, k) => (
                <path key={k} d={`M${330 + k * d} ${y - 20}V${y + 20}`} stroke="#fff" strokeWidth={6} />
              ))}
              <path d={`M330 ${y - 2}H${x}`} stroke={i ? CORAL : SKY} strokeWidth={14} strokeLinecap="round" opacity={0.75} />
              <Thermometer x={160} y={y - 20} h={230} v={i ? 15 : 5} />
              <Snail t={t} x={x} y={y - 24} s={1.35} c={i ? 'url(#hRed)' : 'url(#hBlue)'} pace={i ? 0.4 : 0.8} feel={i && t > twice ? 'joy' : 'keen'} />
            </g>
          );
        })}
      </Layer>
      <Tag t={t} a={ten} x={960} y={92} s={54} c="#c9483c">
        10 DEGREES WARMER
      </Tag>
      <Pop t={t} a={twice - 0.1} x={960} y={218} s={84} c={SUN}>
        NEARLY TWICE
      </Pop>
    </g>
  );
};
/* 10 ----------------------------------------------------------------- milk */
const S10: S = ({t}) => {
  const bac = wd(10, 'bacteria'),
    sour = wd(10, 'sour'),
    rea = wd(10, 'reactions'),
    hurry = wd(10, 'hurry'),
    cut1 = wd(10, 'in') - 0.1,
    time = wd(10, 'time');
  if (t < cut1) {
    const v = fly(t, [[L(10) - 0.3, 900, 540, 1.06], [bac, 760, 640, 1.3], [hurry, 740, 660, 1.42], [cut1, 740, 660, 1.46]]),
      n = 3 + 3 * pr(t, sour, sour + 0.3) + 5 * pr(t, rea, rea + 0.3) + 9 * pr(t, hurry - 0.3, hurry + 0.1);
    return (
      <g>
        <Paint />
        <Place id="kitchen" v={v} d={1}>
          <Motes t={t} n={18} c="#fff6d8" o={0.7} />
          <Glass x={740} y={1024} h={720} level={0.86}>
            {[...Array(20)].map((_, i) => {
              const row = Math.floor(i / 4),
                x = ((i % 4) - 1.5) * 70 + (row % 2 ? 8 : -8) + sn(t, 0.9 + rnd(i) * 0.5, rnd(i * 3)) * 11,
                y = -86 - ((row * 3) % 5) * 104;
              return <g key={i} transform={`translate(${x} ${y}) scale(${cl(n - i)})`}>{n > i && <Bug t={t} x={0} y={0} s={0.76} seed={i + 1} flip={i % 2 === 1} plate={i % 3 === 0} feel={i % 4 ? 'keen' : 'joy'} />}</g>;
            })}
          </Glass>
          <Oxy t={t} x={1130} y={1010} s={0.95} seed={3} lx={-0.9} feel="shock" />
        </Place>
        <Tag t={t} a={bac} b={wd(10, 'table') - 0.5} x={1400} y={420} s={56} c="#2f8a62">
          BACTERIA
        </Tag>
        <Tag t={t} a={wd(10, 'table')} x={1500} y={420} s={56} c="#c9483c">
          WARM: FAST
        </Tag>
      </g>
    );
  }
  const v = fly(t, [[cut1, 1500, 420, 2.3], [wd(10, 'fridge') + 0.2, 1515, 520, 3.3], [L(11), 1515, 525, 3.6]]);
  return (
    <g>
      <Paint />
      <Place id="kitchen" v={v} d={1}>
        <Glow x={1520} y={400} r={260} c="#e6f7ff" o={0.8} />
        <Glass x={1520} y={625} h={168} level={0.86}>
          {[0, 1, 2].map((i) => (
            <Bug key={i} t={t} x={(i - 1) * 29} y={-40 - (i % 2) * 42} s={0.34} seed={i + 1} busy={0} scarf file={i === 0 && t > time - 0.8} feel={i === 1 ? 'sleep' : 'calm'} />
          ))}
        </Glass>
        <g stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.95}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} transform={`translate(${1400 + rnd(i) * 240} ${430 + ((t * 16 + i * 40) % 170)}) rotate(${t * 20 + i * 30})`} d="M-7 0H7M-3.5 -6L3.5 6M3.5 -6L-3.5 6" />
          ))}
        </g>
      </Place>
      <Tag t={t} a={wd(10, 'fridge')} x={1440} y={200} s={56} c="#2f74ad">
        COLD: SLOW
      </Tag>
    </g>
  );
};

/* 11 ----------------------------------------------------------------- midnight */
/** the door that fits the painted opening, hinged on the left; open 0..1 */
const Door: React.FC<{open: number}> = ({open}) => {
  const a = open * 1.42,
    w = 512 * Math.cos(a),
    d = 62 * Math.sin(a),
    p = (u: number, q: number): P => [704 + w * u, mix(150 - d * u, 1003 + d * u, q)],
    poly = (q: P[]) => 'M' + q.map((z) => z.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
  return (
    <g stroke={BROWN} strokeWidth={5} strokeLinejoin="round">
      <path d={poly([p(0, 0), p(1, 0), p(1, 1), p(0, 1)])} fill="#f7ead2" />
      {[[0.1, 0.44], [0.52, 0.94]].map(([m, n], i) => (
        <path key={i} d={poly([p(0.14, m), p(0.86, m), p(0.86, n), p(0.14, n)])} fill="#efdcba" strokeWidth={4} />
      ))}
      <circle cx={p(0.92, 0.5)[0]} cy={p(0.92, 0.5)[1]} r={13} fill="url(#hGold)" />
    </g>
  );
};
const Hall: React.FC<{t: number; v: View; open: number; behind?: any; children?: any}> = ({t, v, open, behind, children}) => (
  <Place id="doorway" v={v} d={1}>
    {behind}
    <Door open={open} />
    {open > 0 && <path d={`M716 1006H1204L${mix(1204, 1330, open)} 1100H${mix(716, 590, open)}Z`} fill="#fff6d0" opacity={0.55 * open} />}
    {children}
  </Place>
);
const S11: S = ({t}) => {
  const mid = wd(11, 'midnight'),
    white = wd(11, 'white'),
    fire = wd(11, 'fire'),
    cut1 = wd(11, 'the', 2) - 0.12,
    door = wd(11, 'door'),
    opens = wd(11, 'opens'),
    mum = wd(11, 'mother');
  if (t < cut1) {
    const v = fly(t, [[L(11) - 0.3, 1080, 700, 1.3], [mid + 0.4, 1060, 780, 1.6], [wd(11, 'page'), 720, 860, 1.9], [white + 0.2, 660, 870, 2.1], [fire - 0.35, 1300, 150, 2.2], [cut1, 1310, 130, 2.5]]);
    return (
      <g>
        <Paint />
        <Study
          t={t}
          v={v}
          hour={mix(11.72, 12, pr(t, L(11) - 0.1, mid + 0.25))}
          ring={during(t, mid + 0.25, mid + 0.9)}
          ext={1}
          behind={<DeskBoy t={t} id="slump" mood={t > mid ? 'worry' : 'sleepy'} lx={-0.9} ly={0.5} />}
          alarm={<Alarm t={t} x={1390} y={64} eye={during(t, fire - 0.35, fire + 0.6, 0.15)} lx={-1} ly={1} shake={during(t, fire - 0.1, fire + 0.55)} />}
          page={<Page t={t} x={PX} y={PY} stand eye={during(t, wd(11, 'page') - 0.1, white + 0.4)} feel={t > white - 0.2 ? 'proud' : 'keen'} lx={0.7} ly={-0.3} />}
        >
          {SPOTS.filter((q) => q[1] < 250).map(([x, y], i) => (
            <Oxy key={i} t={t} x={x} y={y} s={0.62} seed={i} feel="tired" {...toPage(x, y)} />
          ))}
          <Queue t={t} x0={800} n={5} feel="tired" />
        </Study>
      </g>
    );
  }
  const v = fly(t, [[cut1, 960, 560, 1.04], [opens, 960, 560, 1.12], [mum, 930, 500, 1.4], [L(12), 910, 480, 1.5]]),
    o = pr(t, door + 0.05, opens + 0.35, eo),
    inn = pr(t, opens - 0.05, mum + 0.1, eo),
    stand = t > opens;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} open={o}>
        <Glow x={960} y={560} r={520} c="#fff3c4" o={o * 0.7} />
        <Actor t={t} id="enter" x={mix(1010, 950, inn)} y={mix(990, 1030, inn)} k={mix(0.55, 0.6, inn)} o={pr(t, door + 0.25, door + 0.5)} mood={t > mum - 0.2 ? 'smile' : 'calm'} lx={-0.8} ly={0.1}>
          <Glass x={372} y={590} h={150} level={0.8} />
        </Actor>
        {[60, 170, 280, 390].map((x, i) => (
          <Oxy key={i} t={t} x={x} y={704} s={0.85} seed={i} feel={stand ? 'shock' : 'tired'} lx={0.9} up={stand ? 26 * Math.max(0, 1 - Math.abs(t - opens - 0.2) * 6) : 0} arm={0} />
        ))}
        {[340, 480, 1390, 1530].map((x, i) => (
          <Oxy key={'f' + i} t={t} x={x} y={1012} s={1} seed={i + 9} feel={stand ? 'shock' : 'tired'} lx={i < 2 ? 0.9 : -0.9} ly={-0.4} up={stand ? 30 * Math.max(0, 1 - Math.abs(t - opens - 0.25) * 6) : 0} />
        ))}
      </Hall>
    </g>
  );
};

/* 12 ----------------------------------------------------------------- four small things */
/** his page, lying on the desk in front of him while he writes */
const Flat: React.FC<{t: number; x: number; y: number; text: number; feel?: Feel; w?: number}> = ({t, x, y, text, feel = 'joy', w = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${1.32 * w} ${0.44 * w})`}>
    <Page t={t} x={0} y={0} h={300} eye={1} feel={feel} text={text} sq={0.02 * sn(t, 0.3)} />
  </g>
);
const Writing: React.FC<{t: number; text: number; mood?: Mood; feel?: Feel}> = ({t, text, mood = 'focus', feel}) => {
  const j = sn(t, 0.27) * 16 + sn(t, 0.11) * 4;
  return (
    <g>
      <DeskBoy t={t} id="write" x={960} mood={mood} lx={-0.1 + j * 0.012} ly={0.9} a={sn(t, 0.54) * 0.5} />
      <Flat t={t} x={950} y={1052} text={text} feel={feel} />
      <Pencil x={934 + j} y={952 + Math.abs(sn(t, 0.27)) * 4} a={24 - j * 0.5} l={176} w={15} />
      {/* his thumb over the pencil */}
      <ellipse cx={962} cy={888} rx={18} ry={10} fill="#dfa074" stroke={INK} strokeWidth={3} transform="rotate(-24 962 888)" />
    </g>
  );
};
const S12: S = ({t}) => {
  const opens = wd(12, 'opens'),
    book = wd(12, 'book'),
    page = wd(12, 'page'),
    puts = wd(12, 'puts'),
    milk = wd(12, 'milk'),
    picks = wd(12, 'picks'),
    phone = wd(12, 'phone'),
    cut1 = wd(12, 'and') - 0.05,
    cut2 = wd(12, 'suddenly') - 0.15,
    wr = wd(12, 'writing');
  if (t < cut1) {
    const v = fly(t, [[L(12) - 0.3, 1010, 640, 1.2], [wd(12, 'word'), 980, 640, 1.26], [opens, 1100, 700, 1.4], [page, 1080, 840, 1.85], [puts + 0.1, 1150, 760, 1.45], [milk, 1080, 830, 1.75], [picks, 1160, 800, 1.6], [cut1, 1220, 740, 1.5]]),
      op = pr(t, book - 0.15, page - 0.1),
      ph = pr(t, picks + 0.1, phone + 0.1, eio),
      // her hand: at the book, away, back with the glass, to the phone, away with it
      hx = kf(t, [[page + 0.05, 1130], [puts, 1470], [milk - 0.35, 1190], [milk + 0.1, 1190], [picks + 0.05, 1310], [phone + 0.25, 1420]]),
      hy = mix(0, 14, during(t, opens - 0.1, page)) + 16 * during(t, milk - 0.5, milk) + 14 * during(t, picks - 0.1, picks + 0.35),
      held = t < milk - 0.3;
    return (
      <g>
        <Paint />
        <Study t={t} v={v} clock={false} page={null}>
          <DeskBoy t={t} id="slump" x={730} mood={t > milk ? 'shock' : t > book ? 'worry' : 'flat'} lx={0.9} ly={t > opens ? 0.7 : -0.2} />
          <Actor t={t} id="set" x={hx} y={984 + hy} k={0.85} ax={40} ay={648} clip={652} mood={t > picks ? 'smile' : 'calm'} lx={-0.8} ly={0.9} a={during(t, book - 0.2, page) * -1.5} />
          <Page t={t} x={520} y={PY} stand eye={1} feel={t > milk ? 'joy' : 'calm'} lx={1} ly={-0.2} />
          <Book x={1010} y={1024} w={250} open={op} glow={during(t, page - 0.2, puts + 0.4)} />
          <Phone x={ph > 0 ? hx + mix(0, -14, ph) : 1300} y={mix(1036, 930, ph)} a={mix(-64, 8, ph)} h={118} on={1 - pr(t, phone - 0.3, phone - 0.05)} />
          {t > page + 0.3 && <Glass x={held ? hx - 4 : 1186} y={held ? 1022 + hy : 1040} h={140} level={0.8} />}
          <Queue t={t} x0={1500} n={4} feel="shock" />
        </Study>
      </g>
    );
  }
  if (t < cut2) {
    const v = fly(t, [[cut1, 900, 540, 1.15], [cut2, 1000, 530, 1.22]]),
      q = pr(t, cut1 - 0.4, cut2 - 0.35, lin);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} open={1} behind={<Actor t={t} id="leave" x={mix(925, 1075, q)} y={1010 - 6 * Math.abs(sn(t, 0.9))} k={0.58} mood="smile" lx={0.2} ly={0} back={<Phone x={536} y={300} a={12} h={120} on={0} />} />}>
          {[340, 480, 1390].map((x, i) => (
            <Oxy key={i} t={t} x={x} y={985} s={1} seed={i + 9} feel="calm" lx={x < 900 ? 0.9 : -0.9} ly={-0.5} />
          ))}
        </Hall>
      </g>
    );
  }
  const v = fly(t, [[cut2, 960, 720, 1.4], [wr, 950, 830, 1.8], [L(13), 950, 840, 1.9]]);
  return (
    <g>
      <Paint />
      <Study t={t} v={v} hour={12.1} page={null}>
        <Writing t={t} text={pr(t, cut2 - 0.1, L(13) + 0.2, lin) * 5} feel="joy" />
        <Glass x={740} y={1030} h={140} level={0.7} />
        {t > wr - 0.3 && <Sparks t={t} n={5} x={780} y={880} w={340} h={130} c="#ffd23a" r={16} />}
      </Study>
    </g>
  );
};

/* 13 ----------------------------------------------------------------- another path */
/** a low garden gate at the start of the other path */
const Gate: React.FC<{open: number}> = ({open}) => {
  const w = mix(92, 20, open);
  return (
    <g transform={`translate(${XS + 6} ${YS + 6})`} strokeLinejoin="round" strokeLinecap="round">
      {[INK, '#fffaf0'].map((c, k) => (
        <g key={k} stroke={c} strokeWidth={k ? 9 : 17} fill="none">
          <path d="M0 0V-104" />
          <path d={`M10 -24L${w} ${-24 + open * 16}M10 -74L${w} ${-74 - open * 6}`} />
          {[0.25, 0.6, 1].map((q) => (
            <path key={q} d={`M${10 + (w - 10) * q} ${-6 + open * 16 * q}V${-88 - open * 6 * q}`} />
          ))}
        </g>
      ))}
    </g>
  );
};
const Walkers: React.FC<{t: number; from: number; n?: number; T?: number; gap?: number}> = ({t, from, n = 12, T = 2.4, gap = 0.42}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t - from - i * gap) / T;
      if (q <= 0 || q >= 1) return null;
      return (
        <On key={i} x={mix(XS - 20, XF + 240, q)} f={low} lean={0.7}>
          <Oxy t={t} x={0} y={6} s={0.85} go={1.1} pace={2.6} feel="joy" arm={0.3} lx={0.9} seed={i + 60} />
        </On>
      );
    })}
  </g>
);
const Pass: S = ({t}) => {
  const v = fly(t, [[wd(13, 'path'), 960, 620, 1.16], [wd(14, 'place'), 960, 600, 1.06]]),
    x = (t - wd(13, 'path')) * 125 - 190;
  return (
    <g>
      <Paint />
      <Roll id="pass" v={v} x={x} d={1} />
      <Layer v={v}>
        {[0, 1, 2, 3, 4].map((i) => (
          <Oxy key={i} t={t} x={[190, 420, 1090, 1370, 1640][i] + sn(t, 3, i * 0.3) * 16} y={1040 + (i % 2) * 16} s={1.6} go={1} pace={1.6} feel={i % 2 ? 'joy' : 'proud'} arm={i % 2 ? 0.25 : 0.6} lx={i % 2 ? -0.7 : 0.8} seed={i + 60} />
        ))}
        <Actor t={t} id="stroll" x={760} y={1040 - 9 * Math.abs(sn(t, 0.95))} k={0.56} a={sn(t, 0.95) * 1.2} mood="smile" lx={0.7} ly={0.2} />
      </Layer>
    </g>
  );
};
const S13: S = ({t}) => {
  const cat = wd(13, 'catalyst'),
    push = wd(13, 'push'),
    old = wd(13, 'old'),
    there = wd(13, 'there'),
    now = wd(13, 'now'),
    path = wd(13, 'path'),
    cut1 = wd(13, 'with') + 0.12;
  if (t >= cut1) return <Pass t={t} />;
  const v = fly(t, [[L(13) - 0.3, 520, 520, 1.75], [cat + 0.4, 520, 500, 1.7], [push, 560, 540, 1.8], [old - 0.1, 620, 500, 1.55], [there, 860, 400, 1.35], [now, 760, 470, 1.25], [path + 0.1, 900, 520, 1.1], [cut1, 920, 520, 1.1]]),
    gate = pr(t, now - 0.05, now + 0.35, back),
    q = (t - old + 0.2) / 2,
    r = attempt(q, 470, 330),
    look = during(t, push - 0.25, old - 0.2);
  return (
    <g>
      <Paint />
      <Place id="meadow" v={v} d={0.35} />
      <Clouds t={t} c="#ffffff" o={0.5} y={150} />
      <Layer v={v}>
        <Land t={t} path={pr(t, now + 0.15, path + 0.25, eio)} />
        <Flag t={t} x={1500} y={YF + 4} h={150} />
        <Actor t={t} id="enter" x={400} y={YS + 6} k={0.27} flip mood="smile" lx={-0.7} ly={0.2} />
        <Gate open={gate} />
        {/* it waits to be pushed; nobody pushes */}
        <Oxy t={t} x={XS - 60 + 6 * look} y={YS + 2} s={0.85} feel={t > push + 0.6 && t < old ? 'tired' : t > now ? 'joy' : 'keen'} lx={look > 0.3 ? -1 : 0.8} ly={look > 0.3 ? -0.3 : -0.7} sq={during(t, push - 0.1, push + 0.6) * 0.14} arm={during(t, push + 0.5, old - 0.1) * 0.7} seed={5} />
        {[0, 1, 2].map((i) => (
          <Oxy key={i} t={t} x={150 + i * 82} y={YS + 2} s={0.8} seed={i + 40} lx={0.9} ly={-0.3} feel={t > now ? 'joy' : 'keen'} />
        ))}
        {q > 0 && q < 1 && (
          <On x={r.x} lean={q > 0.5 ? 0 : 0.7}>
            <Oxy t={t} x={0} y={2} s={0.85} rot={q > 0.5 ? r.roll : 0} go={q < 0.45 ? 1.3 : 0} feel={q > 0.5 ? 'dizzy' : 'cross'} seed={91} shadow={false} />
          </On>
        )}
        {t > path && <Walkers t={t} from={path} T={2.6} gap={0.3} n={3} />}
      </Layer>
      <Pop t={t} a={cat} b={old - 0.2} x={1180} y={230} s={120} c={SUN}>
        CATALYST
      </Pop>
      <Tag t={t} a={there - 0.1} b={now + 0.1} x={proj(v, XT, YT)[0]} y={proj(v, XT, YT)[1] - 70} s={44}>
        SAME OLD HILL
      </Tag>
      <Tag t={t} a={wd(13, 'another') - 0.1} x={proj(v, XT, YC)[0]} y={proj(v, XT, YC)[1] + 150} s={50} c="#2f8a62">
        ANOTHER PATH
      </Tag>
    </g>
  );
};

/* 14 ----------------------------------------------------------------- the same end */
const S14: S = ({t}) => {
  const cut0 = wd(14, 'same') - 0.22,
    same = wd(14, 'same'),
    sooner = wd(14, 'sooner'),
    cut1 = wd(14, 'and') + 0.35,
    un = wd(14, 'unchanged'),
    cut2 = wd(14, 'she') - 0.12,
    six = wd(14, 'sixteen');
  if (t < cut0) return <Pass t={t} />;
  if (t < cut1) {
    const v = fly(t, [[cut0, 980, 540, 1.02], [cut1, 1010, 545, 1.06]], 0.5),
      T = 3;
    return (
      <g>
        <Paint />
        <Place id="meadow" v={v} d={0.35} />
        <Layer v={v}>
          <Land t={t} path={1} />
          <Flag t={t} x={1500} y={YF + 4} h={190} />
          <Gate open={1} />
          <Actor t={t} id="enter" x={400} y={YS + 6} k={0.27} flip mood="smile" lx={-0.7} ly={0.2} />
          <Walkers t={t} from={cut0 - 3} T={2.4} gap={0.55} n={10} />
          {[0, 1].map((i) => (
            <g key={i}>
              <Deck x={1660 + i * 140} y={YF + 2} s={1.1} c={i ? '#ffd23a' : '#3f97d6'} />
              <g transform={`rotate(-24 ${1660 + i * 140} ${YF - 40})`}>
                <Oxy t={t} x={1654 + i * 140} y={YF - 30} s={0.8} feel="proud" arm={0.6} seed={i + 31} shadow={false} />
              </g>
            </g>
          ))}
          <Over t={t} a={sooner - 0.56 * T} T={T} x0={480} seed={9} />
        </Layer>
        <Tag t={t} a={same - 0.1} x={proj(v, 300, 0)[0]} y={proj(v, 0, 745)[1]} s={36} c={CORAL}>
          SAME START
        </Tag>
        <Tag t={t} a={same + 0.1} x={proj(v, 1560, 0)[0]} y={proj(v, 0, 1025)[1]} s={36} c={CORAL}>
          SAME FINISH
        </Tag>
        <Tag t={t} a={same + 0.4} x={proj(v, XT, 0)[0]} y={proj(v, 0, YC + 136)[1]} s={36} c="#2f8a62">
          LOWER HILL
        </Tag>
      </g>
    );
  }
  if (t < cut2) {
    const v = fly(t, [[cut1, 960, 540, 1.04], [cut2, 960, 520, 1.12]]),
      mx = kf(t, [[cut1, 420], [un - 0.2, 640], [un + 0.35, 1330], [cut2, 1300]]),
      my = 430 + 60 * sn(t, 1.4);
    return (
      <g>
        <Paint />
        <Place id="doorway" v={v} d={1}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#fff6e0" opacity={0.45} />
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${620 + i * 690} ${470 + (1 - popIn(t, cut1 - 0.05 + i * 0.18, 0.4)) * 900}) rotate(${(i ? 1.5 : -1.5) + sn(t, 4, i * 0.3) * 0.6})`}>
              <rect x={-270} y={-360} width={540} height={720} rx={14} fill="url(#hWood)" stroke={INK} strokeWidth={6} />
              <rect x={-236} y={-326} width={472} height={652} fill="#cfeaf6" stroke={INK} strokeWidth={5} />
              <Actor t={0.5} id="set" x={6} y={318} k={0.47} mood="smile" lx={-0.8} ly={0.7} seed={2} />
              <rect x={-120} y={372} width={240} height={66} rx={18} fill="#22304f" stroke="#fff" strokeWidth={4} />
              <Txt x={0} y={419} s={40}>
                {i ? 'AFTER' : 'BEFORE'}
              </Txt>
            </g>
          ))}
          <g transform={`translate(965 480) scale(${popIn(t, un - 0.05)})`}>
            <circle r={74} fill={SUN} stroke={INK} strokeWidth={8} />
            <path d="M-34 -16H34M-34 16H34" stroke={INK} strokeWidth={15} strokeLinecap="round" />
          </g>
          <g transform={`translate(${mx} ${my})`} strokeLinecap="round">
            <path d="M66 66L140 146" stroke={INK} strokeWidth={36} />
            <path d="M66 66L140 146" stroke="#ea5a4c" strokeWidth={22} />
            <circle r={92} fill="#fff" fillOpacity=".28" stroke={INK} strokeWidth={24} />
            <circle r={92} fill="none" stroke="#c6d2dc" strokeWidth={11} />
            <path d="M-52 -34A62 62 0 0 1 -14 -60" stroke="#fff" strokeWidth={10} fill="none" />
          </g>
        </Place>
      </g>
    );
  }
  const v = fly(t, [[cut2, 760, 640, 1.2], [six, 1000, 610, 1.08], [L(15), 1050, 600, 1.05]]),
    q = pr(t, cut2 - 0.3, L(15) + 0.3, lin);
  return (
    <g>
      <Paint />
      <Hall t={t} v={v} open={1}>
        <Actor t={t} id="leave" x={mix(330, 1240, q)} y={1006 - 8 * Math.abs(sn(t, 0.8))} k={0.6} a={sn(t, 0.8) * 0.8} mood="smile" lx={0.7} ly={0.1} back={<Phone x={536} y={300} a={12} h={120} on={0} />} />
        {[...Array(16)].map((_, i) => {
          const x = 120 + i * 90 + i * i * 1.9,
            g = popIn(t, cut2 + 0.1 + i * 0.115, 0.3);
          return g > 0.02 && <Glass key={i} x={x} y={1066} h={(44 + i * 6.4) * g} level={0.78} />;
        })}
      </Hall>
      <Pop t={t} a={six} x={1330} y={190} s={110} c={SUN}>
        16 YEARS
      </Pop>
    </g>
  );
};

/* 15 ----------------------------------------------------------------- four pages */
const Sheet: React.FC<{t: number; a: number; x: number; y: number; tilt: number; n: number; gather: number; children: any}> = ({t, a, x, y, tilt, n, gather, children}) => {
  const q = pr(t, a - 0.4, a + 0.25, eo);
  if (t < a - 0.4) return null;
  return (
    <g transform={`translate(${mix(x, 960 + (n - 1.5) * 26, gather) + (1 - q) * 60 * Math.sin(q * 7)} ${mix(mix(-360, y, q) + sn(t, 3, n * 0.2) * 7, 300, gather)}) rotate(${mix(tilt + (1 - q) * 24, (n - 1.5) * 5, gather)})`} stroke={INK} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-130} y={-170} width={260} height={340} rx={6} fill="url(#hPaper)" strokeWidth={5} />
      {[-138, 108, 130, 150].map((l, i) => (
        <path key={l} d={scribble(n * 5 + i, i === 3 ? 120 : 210, 6)} transform={`translate(-108 ${l})`} stroke="#35508f" strokeWidth={2.6} fill="none" />
      ))}
      {children}
    </g>
  );
};
const S15: S = ({t}) => {
  const w = [wd(15, 'collisions'), wd(15, 'orientation'), wd(15, 'activation'), wd(15, 'temperature'), wd(15, 'catalyst')],
    four = wd(15, 'four'),
    cut1 = wd(15, 'he') - 0.02,
    twice = wd(15, 'twice'),
    good = wd(15, 'good'),
    cut2 = wd(15, 'he', 2) - 0.12,
    ann = wd(15, 'annoyed');
  if (t < cut1) {
    const v = fly(t, [[L(15) - 0.3, 1040, 800, 1.6], [w[0] - 0.2, 960, 560, 1.06], [w[4] + 0.4, 960, 540, 1.02], [cut1, 960, 520, 1.12]]),
      g = pr(t, four - 0.1, four + 0.35, eio),
      show = (a: number) => popIn(t, a, 0.3);
    return (
      <g>
        <Paint />
        <Study t={t} v={v} hour={13} ring={during(t, L(15) + 0.2, L(15) + 0.9)} page={null}>
          <Writing t={t} text={mix(3, 7, pr(t, L(15), four, lin))} mood={t > four - 0.1 ? 'smile' : 'focus'} />
          <Glass x={700} y={1030} h={140} level={0.3} />
          <Sheet t={t} a={w[0]} x={300} y={420} tilt={-6} n={0} gather={g}>
            <g transform={`translate(-52 -56) scale(${show(w[0]) * 0.72})`}>
              <Mini x={-34} y={0} s={0.7} rot={40} />
              <path d="M22 -30L34 -8L58 -14L44 8L58 30L34 24L22 46L14 22L-6 30L4 8" fill={SUN} strokeWidth={5} />
            </g>
            <g transform={`translate(44 34) scale(${show(w[1]) * 0.26})`} strokeWidth={14}>
              <path d="M-330 -60H-120V80H-330Z" fill="#3f97d6" />
              <path d="M330 -60H120V80H330Z" fill="#ea5a4c" />
              <path d="M-120 -50Q0 -110 120 -50V60Q0 110 -120 60Z" fill="#fff" />
              <path d="M10 -40V60M44 -36V56M78 -30V50" />
            </g>
          </Sheet>
          <Sheet t={t} a={w[2]} x={620} y={300} tilt={4} n={1} gather={g}>
            <g transform={`translate(0 0) scale(${show(w[2])})`} fill="none">
              <path d="M-104 20H-70C-34 20 -30 -96 0 -96C30 -96 32 76 66 76H104" strokeWidth={9} />
              <path d="M-60 20H30" strokeWidth={3} strokeDasharray="7 6" />
              <path d="M0 18V-70M-15 -58L0 -80L15 -58" stroke={CORAL} strokeWidth={8} />
            </g>
          </Sheet>
          <Sheet t={t} a={w[3]} x={1290} y={300} tilt={-4} n={2} gather={g}>
            <g transform={`scale(${show(w[3])})`}>
              <Thermometer x={0} y={86} h={190} v={mix(4, 16, pr(t, w[3], w[3] + 0.8))} />
            </g>
          </Sheet>
          <Sheet t={t} a={w[4]} x={1610} y={420} tilt={6} n={3} gather={g}>
            <g transform={`scale(${show(w[4])})`} fill="none">
              <path d="M-104 20H-70C-34 20 -30 -96 0 -96C30 -96 32 76 66 76H104" strokeWidth={9} />
              <path d="M-70 20C-34 20 -30 -30 0 -30C30 -30 32 76 66 76" stroke="#2f8a62" strokeWidth={8} strokeDasharray="13 11" />
            </g>
          </Sheet>
        </Study>
        <Pop t={t} a={four} x={1500} y={470} s={88} c={SUN}>
          4 PAGES
        </Pop>
      </g>
    );
  }
  if (t < cut2) {
    const v = fly(t, [[cut1, 930, 560, 1.15], [good, 940, 520, 1.3], [cut2, 940, 510, 1.34]]),
      eye = ((t - cut1) * 1.45) % 1,
      nod = during(t, twice + 0.2, good + 0.4);
    return (
      <g>
        <Paint />
        <Study t={t} v={v} blur>
          <Glow x={960} y={480} r={620} c="#fff0b8" o={0.6} />
          <Actor t={t} id="read" x={920} y={1610} k={1.1} mood={t > good ? 'smile' : 'focus'} lx={t > good ? 0.4 : mix(-0.5, 0.9, eye)} ly={t > good ? 0.4 : mix(0.4, 1, ((t - cut1) / 1.2) % 1)} a={nod * sn(t, 0.7) * 1}>
            {[2, 1, 0].map((i) => (
              <g key={i} transform={`translate(${402 + i * 14} ${545 - i * 9}) rotate(${7 + i * 5})`}>
                {i ? (
                  <rect x={-108} y={-296} width={216} height={296} fill="#fdfcf8" stroke={INK} strokeWidth={4.4} />
                ) : (
                  <Page t={t} x={0} y={0} eye={1} feel={t > good ? 'joy' : 'keen'} text={7} lx={-0.8} ly={-0.7} />
                )}
              </g>
            ))}
            {/* his fingers hold the edge of the paper */}
            {[0, 1, 2].map((i) => (
              <rect key={i} x={282} y={402 + i * 20} width={40} height={19} rx={9.5} fill="#dfa074" stroke={INK} strokeWidth={3.4} transform={`rotate(${8 + i * 3} 300 ${410 + i * 20})`} />
            ))}
          </Actor>
        </Study>
        {t > good - 0.1 && <Tick t={t} a={good - 0.05} x={1450} y={330} s={86} />}
      </g>
    );
  }
  const v = fly(t, [[cut2, 940, 740, 1.4], [ann, 920, 740, 1.6], [L(16), 920, 740, 1.7]]),
    gl = pr(t, ann - 0.1, ann + 0.1) - pr(t, ann + 0.65, ann + 0.85);
  return (
    <g>
      <Paint />
      <Study t={t} v={v} hour={13.4} clock={false} page={<Page t={t} x={PX} y={PY} stand eye={1} text={7} feel="proud" />}>
        <DeskBoy t={t} id="wait" mood="grump" lx={mix(0, 0.9, gl)} ly={mix(0, 0.7, gl)}>
          {/* he has drunk the milk */}
          <path d="M243 204Q255 194 267 201Q279 194 291 204Q281 211 267 207Q253 211 243 204Z" fill="#fff" stroke="#d9d4c6" strokeWidth={2} />
        </DeskBoy>
        <Glass x={1180} y={1032} h={150} level={0.02} />
      </Study>
    </g>
  );
};

/* 16 ----------------------------------------------------------------- slowly */
const S16: S = ({t}) => {
  const rea = wd(16, 'reacting'),
    slow = wd(16, 'slowly'),
    cut1 = wd(16, 'old') - 0.12,
    yel = wd(16, 'yellow'),
    oxy = wd(16, 'oxygen'),
    years = wd(16, 'years'),
    cut2 = wd(16, 'even') - 0.12,
    dia = wd(16, 'diamond'),
    gra = wd(16, 'graphite'),
    noti = wd(16, 'notice'),
    waits = wd(16, 'waits');
  if (t < cut1) {
    const v = fly(t, [[L(16) - 0.3, 960, 560, 1.03], [rea - 0.3, 1200, 640, 1.35], [slow, 1330, 690, 2.1], [cut1, 1335, 690, 2.25]]),
      C = t - rea,
      tone = pr(t, rea + 0.3, slow + 0.5),
      hy = 770 - HAND * 0.9;
    return (
      <g>
        <Paint />
        <Place id="pageland" v={v} d={1}>
          <Swarm t={t} n={38} seed={1} y={560} dy={160} s={0.3} D={800} />
          <Swarm t={t} n={16} seed={40} y={960} dy={90} s={0.8} x1={1000} />
          <Glow x={1330} y={hy + 20} r={170} c="#fff0a0" o={cl(C * 4) * 0.8} />
          <Chain t={t} x={1330 - 118 * 0.9 * 3} y={770} n={7} s={0.9} cuffAt={3} reach={pr(t, rea - 0.2, rea) * 0.6} tone={(i) => (i === 3 ? tone : Math.abs(i - 3) === 1 ? tone * 0.4 : 0)} feel={(i) => (C > 0 && Math.abs(i - 3) < 2 ? 'joy' : 'calm')} look={(i) => (i < 3 ? 0.7 : -0.7)} ly={-0.5} />
          <Oxy t={t} x={C < 0 ? 1266 + C * 620 : 1266} y={(C < 0 ? hy + C * 330 : hy) + 68} s={0.9} legs={false} feel={C > 0 ? 'joy' : 'keen'} arm={C > 0 ? 0.9 : 0.35} arm2={0.75} lx={0.9} seed={13} o={pr(t, rea - 1, rea - 0.8)} />
          <Swarm t={t} n={9} seed={80} y={1000} dy={60} s={1} D={1400} x0={0} x1={900} />
        </Place>
        <Pop t={t} a={slow - 0.3} x={960} y={190} s={92} c={SUN}>
          VERY SLOWLY
        </Pop>
      </g>
    );
  }
  if (t < cut2) {
    const v = fly(t, [[cut1, 960, 560, 1.03], [yel, 960, 680, 1.25], [oxy, 1080, 760, 1.55], [cut2, 1130, 770, 1.7]]),
      y = pr(t, yel - 0.7, yel + 1.2, eio),
      day = Math.max(0, sn(t, 0.62)),
      b = pr(t, oxy, years + 0.2);
    return (
      <g>
        <Paint />
        <Place id="archive" v={v} d={1}>
          {/* the days go past the window */}
          <Glow x={960} y={600} r={420} c="#fff3c4" o={0.35 + 0.65 * day} />
          <ellipse cx={960} cy={1016} rx={420} ry={22} fill="#3a3560" opacity={0.2} />
          <Paper t={t} x={960} y={1016} y1={y} />
          <Oxy t={t} x={1270} y={1024} s={1.05} beard={b} feel={b > 0.6 ? 'tired' : 'keen'} arm={0.55 + 0.2 * sn(t, 0.8)} arm2={0.1} lx={-0.9} ly={-0.3} seed={3} />
          <Oxy t={t} x={1420} y={1036} s={1.05} beard={b} feel={b > 0.6 ? 'tired' : 'keen'} arm={0.4 + 0.2 * sn(t, 0.9, 0.4)} arm2={0.1} lx={-0.9} ly={-0.3} seed={8} />
          <Motes t={t} n={34} c="#fff0b8" o={0.8} r={3.4} />
        </Place>
      </g>
    );
  }
  const v = fly(t, [[cut2, 760, 780, 1.7], [dia, 740, 800, 1.95], [gra, 830, 800, 1.75], [noti, 780, 800, 1.9], [waits - 0.1, 1180, 760, 1.35], [L(17), 1200, 760, 1.42]]),
    look = sn(t, 2.4) > 0;
  return (
    <g>
      <Paint />
      <Place id="archive" v={v} d={1}>
        <Glow x={960} y={600} r={420} c="#fff3c4" o={0.7} />
        {/* a velvet box, a diamond, a hand mirror */}
        <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d="M520 1000L550 880H850L880 1000Z" fill="#8b9bd6" />
          <path d="M500 1000H900V1050H500Z" fill="#6f7fc0" />
        </g>
        <Diamond t={t} x={700} y={996} s={1.25} lx={-1} ly={look ? 0 : -0.6} feel={t > noti - 0.3 ? 'calm' : 'sad'} />
        <g transform={`translate(${470 + sn(t, 2.4) * 8} 900) rotate(-8)`} stroke={INK} strokeWidth={6} strokeLinecap="round">
          <path d="M0 74V140" strokeWidth={26} />
          <path d="M0 74V140" stroke="#ea5a4c" strokeWidth={14} />
          <ellipse rx={58} ry={74} fill="#ea5a4c" />
          <ellipse rx={44} ry={60} fill="#dff4fc" strokeWidth={4} />
          <g transform="scale(.3) translate(0 70)">
            <Diamond t={t} x={0} y={0} s={1} lx={1} />
          </g>
        </g>
        {t > gra - 0.3 && (
          <g transform={`translate(0 ${(1 - popIn(t, gra - 0.25)) * -240})`} opacity={pr(t, gra - 0.3, gra - 0.1)}>
            <Pencil x={985} y={1040} l={270} w={36} />
            <Tag t={t} a={gra - 0.1} x={985} y={715} s={26}>
              GRAPHITE
            </Tag>
          </g>
        )}
        <Chair x={1370} y={1050} t={t} />
        <Motes t={t} n={30} c="#fff0b8" o={0.8} r={3.4} />
      </Place>
    </g>
  );
};
/** an old newspaper on its stand; y1 = how yellow */
const Paper: React.FC<{t: number; x: number; y: number; y1: number}> = ({x, y, y1}) => {
  const c = mixc('#ffffff', '#f2d580', y1),
    k = mixc('#8d98a5', '#a8905a', y1);
  return (
    <g transform={`translate(${x} ${y}) rotate(-1.500)`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <path d="M-262 0L-236 -372H246L262 0Q0 -16 -262 0Z" fill={mixc('#eef1f6', '#dcb95e', y1)} transform="translate(12 -10)" />
      <path d="M-262 0L-236 -372H246L262 0Q0 -16 -262 0Z" fill={c} />
      <g stroke="none" fill={k}>
        <rect x={-200} y={-344} width={410} height={44} rx={6} fill={mixc('#5c6a80', '#8a7038', y1)} />
        <rect x={-206} y={-284} width={420} height={6} />
        <rect x={-206} y={-262} width={190} height={120} rx={4} fill={mixc('#c3d8ea', '#d8b45c', y1)} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={10} y={-260 + i * 18} width={i % 3 === 2 ? 150 : 204} height={8} rx={4} />
        ))}
        {[0, 1, 2].map((q) =>
          [0, 1, 2, 3, 4].map((i) => <rect key={q + '-' + i} x={-212 + q * 146} y={-122 + i * 19} width={i === 4 ? 80 : 126} height={8} rx={4} />),
        )}
      </g>
    </g>
  );
};
/** a chair in which nobody waits */
const Chair: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-84 0V-150M84 0V-150M-62 -20V-150M62 -20V-150" stroke={INK} strokeWidth={22} />
    <path d="M-84 0V-150M84 0V-150M-62 -20V-150M62 -20V-150" stroke="#dca765" strokeWidth={12} />
    <path d="M-80 -160V-392Q0 -430 80 -392V-160Z" fill="url(#hWood)" stroke={INK} strokeWidth={6} />
    <path d="M-54 -186V-370Q0 -394 54 -370V-186Z" fill="#6db7e6" stroke={INK} strokeWidth={5} />
    <path d="M-104 -178H104L112 -138H-112Z" fill="#8cc8ee" stroke={INK} strokeWidth={6} />
    <g stroke="#ffffff" strokeWidth={4} fill="none" transform={`rotate(${sn(t, 3.4) * 1.4} 80 -392)`}>
      <path d="M82 -400L100 -176M82 -400L150 -210M82 -400L-20 -180" />
      <path d="M90 -340Q104 -336 104 -344M92 -300Q114 -296 118 -306M95 -250Q126 -240 136 -258M66 -346Q78 -330 90 -340M46 -304Q72 -284 92 -300M20 -258Q60 -230 95 -250" />
    </g>
    <g transform={`translate(136 ${-190 + sn(t, 2.6) * 16})`}>
      <path d="M0 -200V0" stroke="#fff" strokeWidth={2.4} />
      <circle r={12} fill="#4d5f82" stroke={INK} strokeWidth={3} />
      <path d="M-10 -5L-22 -14M-11 3L-23 6M10 -5L22 -14M11 3L23 6" stroke={INK} strokeWidth={3} />
      <circle cx={-4} cy={-1} r={3} fill="#fff" />
      <circle cx={5} cy={-1} r={3} fill="#fff" />
    </g>
  </g>
);

/* 17 ----------------------------------------------------------------- morning */
const BAG: P = [1330, 1052];
/** the bag on the desk with the first page looking out */
const Packed: React.FC<{t: number; x?: number; y?: number; s?: number; q?: number; eye?: number; snore?: boolean}> = ({t, x = BAG[0], y = BAG[1], s = 1, q = 1, eye = 0, snore}) => (
  <Bag x={x} y={y} s={s} flap={1}>
    {[1, 2, 3].map((i) => (
      <rect key={i} x={-88 + i * 9} y={-340 + i * 12 + (1 - q) * 300} width={176} height={210} fill="#fdfcf8" stroke={INK} strokeWidth={4} transform={`rotate(${i * 2.5})`} />
    ))}
    <g transform={`translate(0 ${(1 - q) * 300})`}>
      <Page t={t} x={-8} y={-116} h={262} eye={eye} snore={snore} text={7} a={-2} />
    </g>
  </Bag>
);
const S17: S = ({t}) => {
  const puts = wd(17, 'puts'),
    bag = wd(17, 'bag'),
    cut1 = wd(17, 'oxygen') - 0.12,
    down = wd(17, 'downhill'),
    hl = wd(17, 'hill'),
    high = wd(17, 'high'),
    ton = wd(17, 'tonight');
  if (t < cut1) {
    const v = fly(t, [[L(17) - 0.3, 960, 600, 1.1], [puts, 1040, 640, 1.25], [bag, 1160, 720, 1.5], [cut1, 1200, 740, 1.6]]),
      k = pr(t, puts, bag - 0.05, eio),
      x = mix(1010, BAG[0] - 6, k),
      y = mix(935, 936, k) - Math.sin(k * Math.PI) * 260;
    return (
      <g>
        <Paint />
        <Study t={t} v={v} day clock={false} ext={1} extX={1620} phones={1} page={null}>
          <Actor t={t} id="read" x={880} y={990} k={0.85} ax={240} ay={650} clip={654} mood={t > bag ? 'smile' : 'calm'} lx={0.8} ly={t > puts ? 0.8 : 0.6} />
          <Bag x={BAG[0]} y={BAG[1]} flap={1}>
            {k < 1 ? null : <Page t={t} x={-8} y={-116} h={262} text={7} eye={1 - pr(t, bag + 0.2, bag + 0.6)} feel="joy" a={-2} />}
          </Bag>
          {k < 1 && <Page t={t} x={x} y={y} h={262} a={mix(-6, 8, Math.sin(k * Math.PI))} eye={1} feel={k > 0.1 ? 'shock' : 'proud'} text={7} />}
          <Queue t={t} x0={330} n={4} feel="keen" />
          <Motes t={t} n={24} c="#ffffff" o={0.8} />
        </Study>
      </g>
    );
  }
  const v = fly(t, [[cut1, 640, 760, 1.35], [wd(17, 'around'), 700, 740, 1.3], [down, 1060, 740, 1.3], [wd(17, 'between'), 960, 700, 1.12], [hl + 0.2, 880, 640, 1.2], [high + 0.2, 820, 600, 1.35], [L(18), 860, 600, 1.35]]),
    K = 0.6,
    ox = 330,
    oy = 1044 - YF * K, // the finish lies on the desk
    X = (x: number) => ox + x * K,
    Y = (x: number) => oy + hill(x) * K,
    up = pr(t, hl - 0.2, high),
    f = ((t - down) / 0.9) % 1,
    fx = mix(XT, XF + 80, cl(f));
  let d = `M${X(-460)} ${Y(-460)}`;
  for (let x = -440; x <= 1560; x += 20) d += `L${X(x).toFixed(1)} ${Y(x).toFixed(1)}`;
  return (
    <g>
      <Paint />
      <Study t={t} v={v} day clock={false} page={null} ext={1} extX={1700} phones={1}>
        <Packed t={t} x={1420} y={1050} s={0.96} snore />
        <path d={`${d}V1050H${X(-460)}Z`} fill="#dff4ff" fillOpacity={0.5} stroke="none" />
        <path d={`${d}V1050H${X(-460)}Z`} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d={d} fill="none" stroke="#ffffff" strokeWidth={9} strokeLinecap="round" transform="translate(0 10)" opacity={0.95} />
        <path d={`M${X(840)} ${Y(840) + 60}Q${X(900)} ${Y(XT) + 40} ${X(930)} ${Y(XT) + 40}`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * sn(t, 1.6)} />
        {t > down && t < wd(17, 'and') + 0.3 && <Glow x={X(fx)} y={Y(fx) - 4} r={60} c="#ffe27a" o={Math.sin(cl(f) * Math.PI)} />}
        {t > hl - 0.1 && <Sparks t={t} n={6} x={X(700)} y={Y(XT) - 60} w={280} h={200} c="#ffffff" r={26} />}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const back1 = i === 0 ? pr(t, ton - 0.5, ton + 0.1) * 26 : 0;
          return <Oxy key={i} t={t} x={X(430) - i * 112 - back1} y={Y(0) + 2} s={0.9} seed={i + 30} lx={0.9} ly={-up} feel={up > 0.5 ? (i % 2 ? 'tired' : 'shock') : 'keen'} go={back1 > 0 && back1 < 26 ? 0.8 : 0} arm={t < down ? 0.4 + 0.4 * sn(t, 0.9, i * 0.2) : 0} />;
        })}
        <Motes t={t} n={24} c="#ffffff" o={0.8} />
      </Study>
      <Tag t={t} a={high - 0.1} x={960} y={120} s={50}>
        TOO HIGH FOR TONIGHT
      </Tag>
    </g>
  );
};

/* 18 ----------------------------------------------------------------- he checked */
const S18: S = ({t}) => {
  const fire = wd(18, 'fire'),
    cut1 = wd(18, 'not', 2) - 0.15,
    sorry = wd(18, 'sorry'),
    chk = wd(18, 'checked'),
    go = LE(18) + 0.75,
    end = LE(18) + 2.5;
  if (t < cut1) {
    const v = fly(t, [[L(18) - 0.3, 1330, 830, 2.1], [wd(18, 'not'), 1325, 810, 2.4], [fire - 0.45, 1330, 790, 2.4], [fire + 0.1, 1370, 120, 2.4], [cut1, 1370, 110, 2.6]]);
    return (
      <g>
        <Paint />
        <Study t={t} v={v} day clock={false} ext={1} extX={1620} phones={1} page={null} alarm={<Alarm t={t} x={1390} y={64} eye={pr(t, fire - 0.05, fire + 0.2)} one={t < fire + 0.45} lx={-0.4} ly={1} smile={pr(t, fire + 0.2, fire + 0.6)} />}>
          <Packed t={t} snore />
          <Oxy t={t} x={1130} y={1046} s={0.95} seed={31} lx={0.9} ly={-0.4} feel="calm" />
          {SPOTS.filter((q) => q[1] < 250).map(([x, y], i) => (
            <Oxy key={i} t={t} x={x} y={y} s={0.62} seed={i} feel="sleep" />
          ))}
          <Motes t={t} n={24} c="#ffffff" o={0.8} />
        </Study>
      </g>
    );
  }
  if (t < end) {
    const v = fly(t, [[cut1, 760, 560, 1.12], [sorry, 900, 560, 1.15], [chk, 800, 460, 1.45], [go, 800, 460, 1.5], [end, 1000, 560, 1.1]]),
      look = t > chk - 0.45 && t < go,
      p1 = pr(t, cut1 - 0.3, chk - 0.55, lin),
      p2 = pr(t, go, end + 0.2, lin),
      x = t < chk ? mix(250, 800, p1) : mix(800, 1150, p2);
    return (
      <g>
        <Paint />
        <Hall t={t} v={v} open={1}>
          <Glow x={960} y={560} r={480} c="#fff3c4" o={0.6} />
          {[430, 560].map((q, i) => (
            <Oxy key={i} t={t} x={q - 200} y={704} s={0.85} seed={i} feel={look ? 'shock' : 'calm'} lx={0.9} arm={p2 > 0 ? 0.8 : 0} />
          ))}
          {look ? (
            <Actor t={t} id="read" x={800} y={1040} k={0.6} mood={t > chk + 0.75 ? 'smirk' : 'worry'} lx={0.5} ly={0.9} a={during(t, chk, chk + 0.7) * 5}>
              <Page t={t} x={392} y={530} h={290} a={mix(8, -16, during(t, chk, chk + 0.7))} text={7} snore />
              {[0, 1, 2].map((i) => (
                <rect key={i} x={282} y={402 + i * 20} width={40} height={19} rx={9.5} fill="#dfa074" stroke={INK} strokeWidth={3.4} transform={`rotate(${8 + i * 3} 300 ${410 + i * 20})`} />
              ))}
            </Actor>
          ) : (
            <Actor t={t} id="stroll" x={x} y={1040 - 9 * Math.abs(sn(t, 0.9))} k={0.6} a={sn(t, 0.9) * 1.1} mood="smile" lx={0.7} ly={0.1} back={<g transform="translate(150 640) rotate(4) scale(1.5)"><Packed t={t} x={0} y={0} /></g>} />
          )}
        </Hall>
      </g>
    );
  }
  const v = fly(t, [[end, 960, 560, 1.12], [LE(18) + 9, 960, 540, 1.02]]);
  return (
    <g opacity={1}>
      <Paint />
      <Place id="meadow" v={v} d={0.35} />
      <Clouds t={t} c="#ffffff" o={0.5} y={150} />
      <Layer v={v}>
        <Land t={t} path={1} />
      </Layer>
      <Recap t={t} a={end + 0.15} rows={['EFFECTIVE COLLISION = RIGHT WAY + ENOUGH ENERGY', 'ACTIVATION ENERGY = THE HILL', 'WARMER = MORE GET OVER THE HILL', 'CATALYST = LOWER HILL, SAME END']} />
      <g opacity={pr(t, end + 1.9, end + 2.4)} transform="translate(960 838)" fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
        <path d="M-560 30H-240C-120 30 -110 -76 -10 -76C90 -76 100 86 220 86H560" strokeWidth={11} />
        <path d="M-240 30C-120 30 -110 -16 -10 -16C90 -16 100 86 220 86" stroke="#2f8a62" strokeWidth={9} strokeDasharray="16 15" />
      </g>
      <g opacity={pr(t, end + 1.9, end + 2.4)}>
        {[0, 1, 2].map((i) => {
          const q = (t * 0.22 + i / 3) % 1,
            u = mix(-540, 540, q),
            yy = u < -240 ? 30 : u < -10 ? mix(30, -16, smooth((u + 240) / 230)) : u < 220 ? mix(-16, 86, smooth((u + 10) / 230)) : 86;
          return <Oxy key={i} t={t} x={960 + u} y={838 + yy - 4} s={0.62} go={1} feel="joy" lx={0.9} seed={i + 3} shadow={false} o={Math.min(1, q * 12, (1 - q) * 12)} />;
        })}
      </g>
    </g>
  );
};
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffe08a', 1390, 300]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ffe08a', 960, 640]},
  {C: S4, k: 'dis'},
  {C: S5, from: ['#f0695a', 900, 700]},
  {C: S6, from: ['#a5d268', 960, 560]},
  {C: S7, k: 'dis'},
  {C: S8, from: ['#ffd23a', 960, 700]},
  {C: S9, k: 'dis'},
  {C: S10, from: ['#ffffff', 700, 640]},
  {C: S11, k: 'dis'},
  {C: S12, from: ['#f0695a', 900, 500]},
  {C: S13, from: ['#a5d268', 960, 800]},
  {C: S14, k: 'cut'},
  {C: S15, k: 'dis'},
  {C: S16, from: ['#fbeecb', 960, 560]},
  {C: S17, from: ['#ffe08a', 1200, 560]},
  {C: S18, k: 'dis'},
];
