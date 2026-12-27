// "How Do You Add Two Squares of Barfi?"  One scene per line of script.txt. Every square, cut and triangle is computed, never drawn by eye.
import React from 'react';
import {Confetti, Glow, L, LE, fontFamily, Layer, Motes, Place, Poof, Pop, Rays, Spark, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Barfi, Brick, Calendar, Card, Count, Foot, Ghost, INK, Knife, MirrorPlace, NAVY, Notes, PURPLE, Paint, PegSide, PegTop, Pencil, Person, Petals, RightMark, Rope, Shout, Spoon, Stamp, Sun, Tray, TrayP, Twinkle, arc, at, popIn, type Kind, type P} from './cast';

type T = {t: number};
const lin = (x: number) => x;
const GOLD = '#ffd23a',
  RED = '#d4264f';
/** camera that holds still on a painted place: the place is at the depth of the action */
const Pl: React.FC<{id: string; v: View; children?: any; mirror?: boolean}> = ({id, v, children, mirror}) =>
  mirror ? (
    <MirrorPlace id={id} v={v} d={1}>
      {children}
    </MirrorPlace>
  ) : (
    <Place id={id} v={v} d={1}>
      {children}
    </Place>
  );
/** fast streaks across the screen: a whip pan */
const Whip: React.FC<{t: number; a: number; d?: number; dir?: number}> = ({t, a, d = 0.35, dir = 1}) => {
  const q = (t - a) / d;
  if (q < 0 || q > 1) return null;
  return (
    <g opacity={Math.sin(q * Math.PI)}>
      <rect width={1920} height={1080} fill="#fff6e0" opacity={0.55} />
      {[...Array(16)].map((_, i) => (
        <rect key={i} x={dir > 0 ? -600 + q * 2600 - rnd(i) * 600 : 2000 - q * 2600 + rnd(i) * 600} y={rnd(i * 3) * 1080} width={500 + rnd(i * 5) * 600} height={6 + rnd(i * 7) * 16} rx={8} fill={i % 3 ? '#ffffff' : '#ffd9a0'} opacity={0.8} />
      ))}
    </g>
  );
};
/** a round window opening onto another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = GOLD}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 6} />
    </g>
  );
/** the wedding invitation: two rings on a gold card */
const Invite: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 1.9) * 6}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 -260V-70" stroke="#b9811a" strokeWidth={3} />
    <rect x={-95} y={-70} width={190} height={140} rx={14} fill="#c6283f" />
    <rect x={-82} y={-58} width={164} height={116} rx={8} fill="url(#bGold)" />
    <circle cx={-18} cy={2} r={30} fill="none" stroke="#fffaf0" strokeWidth={10} />
    <circle cx={18} cy={2} r={30} fill="none" stroke="#fffaf0" strokeWidth={10} />
    <circle cx={-18} cy={2} r={30} fill="none" stroke="#b9811a" strokeWidth={3} />
    <circle cx={18} cy={2} r={30} fill="none" stroke="#b9811a" strokeWidth={3} />
    {[-70, 70].map((d) => (
      <circle key={d} cx={d} cy={-48} r={12} fill="#ff9f1c" />
    ))}
  </g>
);

/* 0  Two sweet shops. One wedding. And a fight about barfi that has now lasted eleven days. How does anybody fight about barfi? */
const S0: React.FC<T> = ({t}) => {
  const one = wd(0, 'One'),
    wed = wd(0, 'wedding'),
    f = wd(0, 'fight'),
    el = wd(0, 'eleven'),
    how = wd(0, 'How');
  const v = fly(t, [[0, 430, 640, 1.42], [one - 0.25, 1500, 640, 1.42], [wed + 0.6, 960, 560, 1.05], [f + 0.3, 960, 570, 1.08], [el - 0.2, 1140, 520, 1.2], [wd(0, 'days') + 0.5, 1120, 520, 1.22], [how + 0.6, 960, 400, 1.52], [LE(0) + 0.6, 960, 390, 1.56]]);
  // time slows to a crawl once the narrator asks the question
  const tt = t < how ? t : how + (t - how) * 0.06;
  const day = Math.min(11, 1 + Math.floor(Math.max(0, t - f - 0.1) / 0.24)),
    tear = day < 11 && t > f + 0.1 ? ((t - f - 0.1) / 0.24) % 1 : 0;
  const shots = [0, 0.55, 1.0, 1.5, 2.1, 2.6, 3.0].map((d, i) => ({a: f - 0.2 + d, r: i % 2 === 0}));
  const hero = how - 1.1,
    hp = cl((tt - hero) / 2.2),
    big = pr(t, how, how + 0.9, eio);
  const [hx, hy] = arc([520, 760], [1420, 760], 420, hp);
  const angry = t > f - 0.1 && t < how;
  return (
    <g>
      <Paint />
      <Pl id="street" v={v}>
        <Calendar x={1252} y={420} s={0.6} day={day} tear={tear} t={t} />
        {t > wed - 0.1 && <Invite x={960} y={mix(-120, 330, pr(t, wed - 0.1, wed + 0.5, back))} s={0.62} t={t} />}
        <Foot x={330} y={1010} w={150} />
        <Person t={t} id="aunty_cross" x={330} y={1012} s={0.5} mood={angry ? 'shout' : 'sour'} lx={0.9} seed={0.2} a={angry ? sn(t, 0.4) * 2 : 0} />
        <Foot x={1610} y={1010} w={160} />
        <Person t={t} id="uncle_boast" x={1610} y={1012} s={0.5} mood={angry ? 'shout' : 'sly'} lx={-0.9} seed={0.7} a={angry ? sn(t, 0.45, 0.3) * 2 : 0} />
        <Shout t={t} a={f} b={how} x={560} y={330} tx={420} ty={470} s={44}>
          HMPH!
        </Shout>
        <Shout t={t} a={f + 0.5} b={how} x={1380} y={300} tx={1540} ty={460} s={44}>
          BAH!
        </Shout>
        {shots.map(({a, r}, i) => {
          const p = cl((tt - a) / 2.2);
          if (tt < a || p >= 1) return null;
          const from: P = r ? [520, 760] : [1420, 760],
            to: P = r ? [1440, 780] : [500, 780];
          const [x, y] = arc(from, to, 380 + (i % 3) * 40, p);
          return (
            <g key={i}>
              {[0.06, 0.04, 0.02].map((d, k) => {
                const [a2, b2] = arc(from, to, 380 + (i % 3) * 40, Math.max(0, p - d));
                return <circle key={k} cx={a2} cy={b2} r={18 - k * 4} fill="#fff6e0" opacity={0.35 + k * 0.15} />;
              })}
              <Barfi x={x} y={y} w={70} kind={r ? 'rose' : 'pista'} a={tt * 400 * (r ? 1 : -1)} seed={i} />
            </g>
          );
        })}
        {tt > hero && hp < 1 && (
          <g>
            <Glow x={hx} y={hy} r={200 * big} c="#fff3c0" o={big} />
            <Barfi x={hx} y={hy} w={70} s={1 + big * 1.6} kind="rose" a={mix(tt * 400 % 360, 0, big)} seed={9} t={t} face={t > how + 0.4 ? (t > wd(0, 'barfi', 2) - 0.1 ? 'shock' : 'worry') : null} />
          </g>
        )}
      </Pl>
      <Petals t={t} n={14} o={0.8} />
      <Sun t={t} o={0.8} />
      <Pop t={t} a={wd(0, 'barfi', 2)} x={1240} y={250} s={150} c={GOLD}>
        ?
      </Pop>
    </g>
  );
};

/* 1  Aunty's shop makes square trays, three pieces along each side. Uncle's shop ... four ... For the wedding, one tray. One square. As much as the two together. */
const S1: React.FC<T> = ({t}) => {
  const three = wd(1, 'three'),
    each = wd(1, 'each'),
    un = wd(1, 'Uncles'),
    four = wd(1, 'four'),
    each2 = wd(1, 'each', 2),
    forW = wd(1, 'For'),
    one = wd(1, 'one'),
    one2 = wd(1, 'One'),
    tog = wd(1, 'together');
  const slide = pr(t, L(1) - 0.3, wd(1, 'makes') + 0.2, eo),
    drop = pr(t, four - 0.45, four - 0.15, ei);
  if (t < un - 0.1) {
    const v = fly(t, [[L(1) - 0.4, 640, 760, 1.22], [three, 720, 800, 1.32], [each + 0.6, 740, 800, 1.36]]);
    const tx = mix(-300, 720, slide);
    const lit = (i: number, j: number) => (j === 2 && t > three + i * 0.3 ? 1 : 0) + (i === 0 && t > each + (2 - j) * 0.12 ? 1 : 0);
    return (
      <g>
        <Paint />
        <Pl id="shop" v={v}>
          <TrayP x={tx} y={960} S={420} k={0.36} n={3} kind="rose" seed={1} glow={t > each ? 0.6 : 0} />
          {[0, 1, 2].map((i) => (
            <Count key={i} t={t} a={three + i * 0.3} x={tx - 140 + i * 140} y={1045} n={i + 1} s={28} />
          ))}
          {[0, 1, 2].map((j) => (
            <Count key={'s' + j} t={t} a={each + j * 0.12} x={tx - 275} y={1005 - j * 46} n={j + 1} s={24} c="#ff9fc0" />
          ))}
          <Person t={t} id="aunty_delight" x={1380} y={1330} s={0.8} mood={t > three ? 'happy' : 'calm'} lx={-0.6} ly={0.4} seed={0.2} />
          <Sparks t={t} n={8} x={tx - 160} y={880} w={320} h={120} r={14} />
        </Pl>
        <Sun t={t} />
        <Motes t={t} n={20} c="#fff2c0" />
        <Whip t={t} a={un - 0.35} />
        {lit(0, 0) > 5 && null}
      </g>
    );
  }
  if (t < forW - 0.1) {
    const v = knock(fly(t, [[un - 0.1, 1300, 760, 1.3], [four, 1200, 800, 1.32], [forW, 1180, 790, 1.36]]), t, four - 0.15, 18);
    const ty = mix(-400, 960, drop);
    return (
      <g>
        <Paint />
        <Pl id="shop" v={v} mirror>
          <g transform="translate(1920 0) scale(-1 1)">
            <TrayP x={1180} y={ty} S={400} k={0.36} n={4} kind="pista" seed={4} glow={t > each2 ? 0.6 : 0} />
            <Poof t={t} a={four - 0.15} x={1180} y={1010} r={150} n={9} c="#fff4dc" />
            {[0, 1, 2, 3].map((i) => (
              <Count key={i} t={t} a={four + i * 0.17} x={1030 + i * 100} y={1045} n={i + 1} s={26} c="#c8ee8a" />
            ))}
            {[0, 1, 2, 3].map((j) => (
              <Count key={'s' + j} t={t} a={each2 + j * 0.1} x={1180 + 262} y={1010 - j * 36} n={j + 1} s={22} c="#c8ee8a" />
            ))}
            <Person t={t} id="uncle_boast" x={630} y={1180} s={0.56} mood={t > four ? 'happy' : 'sly'} lx={0.7} ly={0.3} seed={0.6} a={kf(t, [[four - 0.2, 0], [four, -4], [four + 0.4, 0]])} />
          </g>
        </Pl>
        <Sun t={t} />
        <Whip t={t} a={un - 0.1} d={0.3} />
      </g>
    );
  }
  // from above: two trays, and an empty square that wants to hold them both
  const v = fly(t, [[forW - 0.1, 960, 600, 1.0], [one2, 1000, 560, 1.08], [tog + 0.4, 960, 560, 1.12], [LE(1) + 0.6, 980, 560, 1.16]]);
  const inA = pr(t, forW - 0.1, forW + 0.6, eo),
    fr = pr(t, wd(1, 'wedding') - 0.1, wd(1, 'wedding') + 0.3, back),
    breath = 1 + 0.12 * sn(t, 1.1),
    side = 430 * breath,
    wave = (i: number, j: number) => 1 + 0.12 * Math.max(0, Math.sin(Math.PI * cl((t - wd(1, 'exactly') - (i + j) * 0.06) / 0.4)));
  return (
    <g>
      <Paint />
      <Place id="marble" v={v} d={0.7} />
      <Layer v={v}>
        <Tray x={mix(-500, 190, inA)} y={420} n={3} u={100} kind="rose" seed={1} show={wave} />
        <Tray x={mix(2200, 580, inA)} y={370} n={4} u={100} kind="pista" seed={4} show={wave} />
        <Txt x={mix(-350, 340, inA)} y={360} s={56} c={RED}>
          3 × 3
        </Txt>
        <Txt x={mix(2400, 780, inA)} y={310} s={56} c="#4f8a1e">
          4 × 4
        </Txt>
        {fr > 0 && (
          <g transform={`translate(${1460} ${570}) scale(${fr})`}>
            <rect x={-side / 2} y={-side / 2} width={side} height={side} rx={24} fill="#fffaf0" fillOpacity={0.6} stroke={t > one2 ? GOLD : '#b9811a'} strokeWidth={t > one2 ? 16 : 9} strokeDasharray="34 20" strokeDashoffset={-t * 40} />
            <text y={70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={200} fill={PURPLE} opacity={0.85}>
              ?
            </text>
          </g>
        )}
        {[...Array(25)].map((_, k) => {
          const a = wd(1, 'much') + k * 0.05,
            p = pr(t, a, a + 0.9, eio);
          if (p <= 0 || p >= 1) return null;
          const from: P = k < 9 ? [190 + ((k % 3) + 0.5) * 100, 420 + (Math.floor(k / 3) + 0.5) * 100] : [580 + (((k - 9) % 4) + 0.5) * 100, 370 + (Math.floor((k - 9) / 4) + 0.5) * 100];
          const to: P = [1460 + (rnd(k) - 0.5) * 200, 570 + (rnd(k * 3) - 0.5) * 200];
          const [x, y] = arc(from, to, 160, p);
          return <Barfi key={k} x={x} y={y} w={60} kind={k < 9 ? 'rose' : 'pista'} o={0.75 * Math.sin(Math.PI * p)} s={1 - 0.5 * p} seed={k} />;
        })}
        <Pop t={t} a={tog - 0.3} x={530} y={570} s={110} c={GOLD}>
          +
        </Pop>
        <Pop t={t} a={tog} x={1100} y={570} s={110} c={GOLD}>
          =
        </Pop>
      </Layer>
      <Sun t={t} o={0.7} />
    </g>
  );
};

/* 2  Easy, says Uncle. Three and four make seven ... A seven by seven tray holds forty-nine. Uncle has just invented twenty-four pieces of barfi. */
const S2: React.FC<T> = ({t}) => {
  const make = wd(2, 'make'),
    sev = wd(2, 'Seven'),
    but = wd(2, 'But'),
    nine = wd(2, 'nine'),
    six = wd(2, 'sixteen'),
    tf = wd(2, 'twentyfive'),
    a7 = wd(2, 'A'),
    fn = wd(2, 'fortynine'),
    inv = wd(2, 'invented'),
    t24 = wd(2, 'twentyfour');
  if (t < but - 0.15) {
    const v = fly(t, [[L(2) - 0.4, 900, 820, 1.4], [make, 860, 860, 1.5], [sev + 0.3, 900, 780, 1.2], [but, 920, 760, 1.14]]);
    const j = pr(t, make - 0.2, make + 0.3, eio),
      grow = (r: number) => pr(t, sev + 0.15 + r * 0.14, sev + 0.4 + r * 0.14, back);
    const u = 100,
      x0 = 860 - 3.5 * u;
    return (
      <g>
        <Paint />
        <Pl id="kitchen" v={v}>
          <g transform={`translate(0 930) scale(1 0.46) translate(0 -930)`}>
            {[1, 2, 3, 4, 5, 6].map((r) =>
              [0, 1, 2, 3, 4, 5, 6].map((c) => {
                const g = grow(r);
                return g > 0 ? <rect key={r * 10 + c} x={x0 + c * u + 4} y={930 - u / 2 - r * u * g + 4} width={u - 8} height={u - 8} rx={10} fill="#fffaf0" fillOpacity={0.5} stroke={PURPLE} strokeWidth={5} strokeDasharray="14 10" /> : null;
              }),
            )}
            {[0, 1, 2, 3, 4, 5, 6].map((c) => {
              const rose = c < 3,
                x = rose ? mix(x0 - 140 + c * u, x0 + c * u, j) : mix(x0 + 140 + c * u, x0 + c * u, j);
              return <Barfi key={c} x={x + u / 2} y={930} w={u * 0.9} kind={rose ? 'rose' : 'pista'} seed={c * 3} />;
            })}
          </g>
          <Count t={t} a={wd(2, 'Three')} b={make} x={x0 - 140 + 1.5 * u} y={1000} n={3} s={34} c="#ff9fc0" />
          <Count t={t} a={wd(2, 'four')} b={make} x={x0 + 140 + 5 * u} y={1000} n={4} s={34} c="#c8ee8a" />
          <Count t={t} a={wd(2, 'seven')} x={860} y={1010} n={7} s={44} />
          <Foot x={1560} y={1130} w={200} />
          <Person t={t} id="uncle_boast" x={1600} y={1320} s={0.82} flip mood={t < wd(2, 'says') ? 'talk' : t > sev ? 'happy' : 'sly'} lx={0.6} ly={0.4} seed={0.6} a={sn(t, 1.2) * 1.5} />
        </Pl>
        <Shout t={t} a={L(2)} b={wd(2, 'Three')} x={1140} y={300} tx={1420} ty={420} s={58}>
          EASY!
        </Shout>
        <Sun t={t} />
        <Motes t={t} n={22} />
      </g>
    );
  }
  // from above: count every piece, then try the seven by seven tray
  const u = 96,
    G = {x: 960 - 3.5 * u, y: 520 - 3.5 * u};
  const v = fly(t, [[but - 0.15, 960, 560, 1.12], [nine, 860, 560, 1.12], [six, 1080, 560, 1.12], [tf, 960, 560, 1.05], [a7 + 0.4, 960, 540, 1.0], [inv, 1010, 540, 0.96], [LE(2) + 0.6, 1020, 540, 0.95]]);
  const A0 = {x: 430, y: 380},
    B0 = {x: 1110, y: 330};
  const fill = (k: number) => pr(t, a7 + k * 0.045, a7 + 0.45 + k * 0.045, eio);
  const pieces: {kind: Kind; from: P; n: number}[] = [];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) pieces.push({kind: 'rose', from: [A0.x + (i + 0.5) * u, A0.y + (j + 0.5) * u], n: pieces.length});
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) pieces.push({kind: 'pista', from: [B0.x + (i + 0.5) * u, B0.y + (j + 0.5) * u], n: pieces.length});
  const cnt = (k: number) => (k < 9 ? nine - 0.42 + k * 0.08 : six - 0.55 + (k - 9) * 0.06);
  const trayO = 1 - pr(t, a7 + 1.1, a7 + 1.5);
  return (
    <g>
      <Paint />
      <Place id="marble" v={v} d={0.7} />
      <Layer v={v}>
        <Tray x={A0.x} y={A0.y} n={3} u={u} o={trayO} />
        <Tray x={B0.x} y={B0.y} n={4} u={u} o={trayO} />
        {t > a7 - 0.3 && (
          <g opacity={pr(t, a7 - 0.3, a7)}>
            <rect x={G.x - 26} y={G.y - 26} width={7 * u + 52} height={7 * u + 52} rx={26} fill="url(#bGold)" stroke={INK} strokeWidth={4} />
            <rect x={G.x - 8} y={G.y - 8} width={7 * u + 16} height={7 * u + 16} rx={12} fill="#fffaf0" />
            {[...Array(49)].map((_, k) => (
              <rect key={k} x={G.x + (k % 7) * u + 6} y={G.y + Math.floor(k / 7) * u + 6} width={u - 12} height={u - 12} rx={10} fill="none" stroke="#e8d2a0" strokeWidth={3} />
            ))}
          </g>
        )}
        {[...Array(24)].map((_, k) => {
          const c = 25 + k;
          return <Ghost key={k} x={G.x + ((c % 7) + 0.5) * u} y={G.y + (Math.floor(c / 7) + 0.5) * u} w={u * 0.86} t={t} seed={k} o={pr(t, fn - 0.2 + k * 0.02, fn + 0.1 + k * 0.02) * (t > inv ? 1 : 0.7)} />;
        })}
        {pieces.map((q) => {
          const to: P = [G.x + ((q.n % 7) + 0.5) * u, G.y + (Math.floor(q.n / 7) + 0.5) * u],
            p = fill(q.n),
            [x, y] = arc(q.from, to, 120, p),
            lit = t > cnt(q.n) ? Math.max(0, 1 - (t - cnt(q.n)) / 0.5) : 0;
          return <Barfi key={q.n} x={x} y={y} w={u * 0.88} kind={q.kind} seed={q.n * 1.7} glow={lit} s={1 + Math.sin(Math.PI * p) * 0.25} />;
        })}
        {pieces.map((q) => (
          <Count key={'c' + q.n} t={t} a={cnt(q.n)} b={a7 - 0.1} x={q.from[0]} y={q.from[1]} n={q.n + 1} s={22} c={q.kind === 'rose' ? '#ffc4d4' : '#dcefae'} />
        ))}
        <Count t={t} a={nine} b={a7} x={A0.x + 1.5 * u} y={A0.y - 70} n={9} s={50} c="#ff9fc0" />
        <Count t={t} a={six} b={a7} x={B0.x + 2 * u} y={B0.y - 70} n={16} s={50} c="#c8ee8a" />
        <Card t={t} a={tf - 0.1} b={a7} x={960} y={860} s={80}>
          9 + 16 = 25
        </Card>
        <Count t={t} a={fn} x={G.x + 7 * u + 95} y={G.y + 40} n={49} s={58} />
        <Stamp t={t} a={t24 - 0.1} x={G.x + 4.5 * u} y={G.y + 5.5 * u} s={110} c={PURPLE} r={-10}>
          +24 ?!
        </Stamp>
      </Layer>
      <Person t={t} id="aunty_cross" x={150} y={mix(2100, 1330, pr(t, nine - 0.3, nine + 0.2, back))} s={0.62} mood={t > inv ? 'sly' : 'calm'} lx={0.8} ly={-0.2} seed={0.3} />
      {t < inv - 0.1 ? (
        <Person t={t} id="uncle_boast" x={1780} y={mix(2100, 1330, pr(t, six - 0.3, six + 0.2, back))} s={0.62} mood="sly" lx={-0.8} seed={0.5} />
      ) : (
        <Person t={t} id="uncle_shock" x={1760} y={1290 - Math.sin(Math.PI * cl((t - inv + 0.1) / 0.4)) * 60} s={0.72} mood="shock" lx={-0.6} ly={0.3} seed={0.5} />
      )}
      <Sun t={t} o={0.6} />
    </g>
  );
};

/* 3  So adding the sides does not work. How do you add two squares, and still get a square? */
const S3: React.FC<T> = ({t}) => {
  const add = wd(3, 'adding'),
    not = wd(3, 'not'),
    how = wd(3, 'How'),
    two = wd(3, 'two'),
    sq = wd(3, 'square');
  if (t < how - 0.2) {
    // the side of 3 and the side of 4 join into a stick of 7 and try to stand up as a square frame: it is far too big and falls over
    const v = fly(t, [[L(3) - 0.35, 960, 480, 1.02], [add + 0.4, 960, 600, 1.1], [not, 960, 560, 1.04], [how, 960, 560, 1.1]]);
    const U = 60,
      j = pr(t, L(3) - 0.1, add + 0.4, eio),
      bend = pr(t, add + 0.4, not - 0.1, back),
      fall = pr(t, not - 0.05, not + 0.45, ei);
    const x0 = 960 - 3.5 * U,
      y0 = 860;
    // the four sides of a 7x7 frame folding up from one stick; when it falls, every piece tumbles
    const ang = mix(0, 90, bend);
    const seg = (k: number): [P, P] => {
      const L7 = 7 * U;
      let p: P = [x0, y0],
        d = 0;
      for (let s = 0; s < k; s++) {
        const a = (-(s * ang) * Math.PI) / 180;
        p = [p[0] + Math.cos(a) * L7 * (s === 0 ? 1 : 1), p[1] + Math.sin(a) * L7];
        d = s + 1;
      }
      const a = (-(d * ang) * Math.PI) / 180;
      return [p, [p[0] + Math.cos(a) * 7 * U, p[1] + Math.sin(a) * 7 * U]];
    };
    return (
      <g>
        <Paint />
        <Place id="floor" v={v} d={0.7} />
        <Layer v={v}>
          <Tray x={330} y={220} n={3} u={60} kind="rose" seed={1} m={14} />
          <Tray x={1350} y={210} n={4} u={60} kind="pista" seed={4} m={14} />
          {t < add + 0.4 ? (
            <g>
              <rect x={mix(330, x0, j)} y={mix(430, y0, j) - 16} width={3 * U} height={32} rx={14} fill="url(#bRose)" stroke={INK} strokeWidth={5} />
              <rect x={mix(1350, x0 + 3 * U, j)} y={mix(470, y0, j) - 16} width={4 * U} height={32} rx={14} fill="url(#bPista)" stroke={INK} strokeWidth={5} />
              <Txt x={mix(330, x0, j) + 1.5 * U} y={mix(430, y0, j) + 60} s={54} c={RED}>
                3
              </Txt>
              <Txt x={mix(1350, x0 + 3 * U, j) + 2 * U} y={mix(470, y0, j) + 60} s={54} c="#4f8a1e">
                4
              </Txt>
            </g>
          ) : (
            [0, 1, 2, 3].map((k) => {
              const [a, b] = seg(k);
              if (k > 0 && bend <= 0.01) return null;
              const dx = (rnd(k * 3) - 0.5) * 300 * fall,
                dy = fall * (rnd(k) * 120 + 60),
                rr = (rnd(k * 7) - 0.5) * 140 * fall;
              const cx = (a[0] + b[0]) / 2,
                cy = (a[1] + b[1]) / 2;
              return (
                <g key={k} transform={`translate(${dx} ${dy}) rotate(${rr} ${cx} ${cy})`}>
                  <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke={INK} strokeWidth={36} strokeLinecap="round" />
                  <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke={k ? '#d9b6f0' : '#ffd23a'} strokeWidth={26} strokeLinecap="round" />
                  {k === 0 && (
                    <Txt x={cx} y={cy + 70} s={56} c={NAVY}>
                      7
                    </Txt>
                  )}
                </g>
              );
            })
          )}
          <Poof t={t} a={not + 0.4} x={960} y={900} r={200} n={10} c="#fff0d8" />
        </Layer>
        <Stamp t={t} a={not + 0.3} x={960} y={420} s={120} c={RED}>
          NOPE!
        </Stamp>
        <Sun t={t} o={0.7} />
      </g>
    );
  }
  // up into the sky: two squares circle each other, and a square-shaped question waits between them
  const v = fly(t, [[how - 0.2, 960, 900, 1.25], [two, 960, 640, 1.1], [sq, 960, 560, 1.04], [LE(3) + 0.6, 960, 540, 1.08]]);
  const g = (t - how) * 1.3,
    q = pr(t, sq - 0.3, sq + 0.4, back),
    tilt = mix(0, -36.87, pr(t, sq, sq + 0.6, eio));
  return (
    <g>
      <Paint />
      <Place id="sky" v={v} d={0.6} />
      <Layer v={v}>
        {q > 0 && (
          <g transform={`translate(960 560) rotate(${tilt}) scale(${q})`}>
            <Glow x={0} y={0} r={360} c="#fff6c8" />
            <rect x={-190} y={-190} width={380} height={380} rx={20} fill="#fffaf0" fillOpacity={0.55} stroke={GOLD} strokeWidth={14} strokeDasharray="30 18" strokeDashoffset={-t * 40} />
            <text y={80} textAnchor="middle" fontWeight={800} fontSize={230} fill={PURPLE} transform={`rotate(${-tilt})`}>
              ?
            </text>
          </g>
        )}
        {[0, 1].map((k) => {
          const a = g + k * Math.PI,
            x = 960 + Math.cos(a) * 560,
            y = 600 + Math.sin(a) * 160 + mix(380, 0, pr(t, how - 0.2, two + 0.3, eo)),
            n = k ? 4 : 3,
            uu = 62;
          return <Tray key={k} x={x - (n * uu) / 2} y={y - (n * uu) / 2} n={n} u={uu} kind={k ? 'pista' : 'rose'} seed={k * 9} a={a * 30} rim="gold" />;
        })}
      </Layer>
      <Petals t={t} n={16} />
    </g>
  );
};

/* 4  Pihu is thirteen ... a man who solved this nearly three thousand years ago. His name was Baudhayana. He designed altars, with ropes and pegs ... */
const S4: React.FC<T> = ({t}) => {
  const read = wd(4, 'read'),
    three = wd(4, 'three'),
    ago = wd(4, 'ago'),
    name = wd(4, 'Baudhayana'),
    alt = wd(4, 'altars'),
    ropes = wd(4, 'ropes'),
    pegs = wd(4, 'pegs'),
    areas = wd(4, 'areas'),
    right = wd(4, 'right');
  const dive = ago + 0.15;
  const vk = fly(t, [[L(4) - 0.4, 820, 640, 1.2], [read, 760, 700, 1.3], [three, 700, 760, 1.42], [dive, 700, 800, 1.55]]);
  const p = pr(t, dive - 0.1, dive + 0.6, ei);
  const year = Math.round(kf(t, [[three - 0.2, 2026], [ago + 0.1, -800]], (x) => x * x * (3 - 2 * x)));
  const pages = (t - read) * 3;
  const va = fly(t, [[dive, 960, 700, 1.35], [name, 960, 620, 1.12], [alt, 920, 640, 1.06], [ropes, 980, 660, 1.1], [areas, 1000, 680, 1.18], [LE(4) + 0.6, 1000, 680, 1.22]]);
  // the altar in perspective on the earth: a square rope frame and bricks laid in it
  const Q = (x: number, z: number): P => {
    const f = 900 / (900 + z);
    return [960 + (x - 960) * f + 60, 560 + 520 * f];
  };
  const pg: P[] = [Q(700, 0), Q(1220, 0), Q(1220, 520), Q(700, 520)];
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Pl id="kitchen" v={vk}>
            <g transform="translate(700 930)">
              <ellipse cx={10} cy={40} rx={300} ry={40} fill="#6a3a2a" opacity={0.25} />
              <path d="M-280 20L0 0L280 20L270 -20L0 -40L-270 -20Z" fill="#7a2a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <path d="M-262 -16L0 -36V-180L-250 -150Z" fill="url(#bPaper)" stroke={INK} strokeWidth={4} />
              <path d="M262 -16L0 -36V-180L250 -150Z" fill="url(#bPaper)" stroke={INK} strokeWidth={4} />
              {[0, 1, 2].map((k) => {
                const q = (pages + k / 3) % 1;
                return t > read && t < ago ? <path key={k} d={`M0 -36L${mix(250, -250, q)} ${-16 - Math.sin(q * Math.PI) * 90}L${mix(240, -240, q)} ${-150 - Math.sin(q * Math.PI) * 120}L0 -180Z`} fill="#fffdf5" stroke={INK} strokeWidth={3} opacity={0.95} /> : null;
              })}
              <Glow x={0} y={-110} r={260} c="#fff2b0" o={pr(t, read, read + 0.6) * 0.9} />
              <g transform="translate(130 -100) rotate(4)">
                <Txt x={0} y={20} s={56} c={NAVY}>
                  {year > 0 ? String(year) : `${-year} BCE`}
                </Txt>
              </g>
              <path d="M-200 -110q40 -20 80 0t80 0M-200 -80q40 -20 80 0t80 0" stroke="#8a6a50" strokeWidth={4} fill="none" opacity={0.6} />
            </g>
            <Person t={t} id="pihu_think" x={1280} y={1300} s={0.95} mood={t > read ? 'sly' : 'happy'} lx={-0.8} ly={0.5} seed={0.4} />
            <Count t={t} a={wd(4, 'thirteen')} b={read + 0.8} x={1460} y={430} n={13} s={52} c="#ff9fc0" />
          </Pl>
          <Rays x={700} y={820} c="#fff3c0" o={pr(t, three, ago) * 0.25} a={t * 6} />
          <Sun t={t} />
        </g>
      )}
      <Iris id="i4" x={960} y={560} p={p} c="#ffe2a0">
        <Pl id="altarfield" v={va}>
          {/* rope frame and pegs */}
          {pg.map((q, k) => (
            <PegSide key={k} x={q[0]} y={q[1]} h={90 * (k < 2 ? 1 : 0.72)} s={popIn(t, ropes - 0.3 + k * 0.18)} />
          ))}
          {(() => {
            const rp = pr(t, ropes, pegs + 0.4, eio),
              per = pg.map((q, k) => [q, pg[(k + 1) % 4]] as [P, P]);
            return per.map(([a, b], k) => {
              const q = cl(rp * 4 - k);
              if (q <= 0) return null;
              const e: P = [mix(a[0], b[0], q), mix(a[1], b[1], q)];
              return <Rope key={k} d={`M${a[0]} ${a[1] - 40}L${e[0]} ${e[1] - 40}`} w={10} />;
            });
          })()}
          {/* bricks fill the square, row by row, exactly */}
          {[...Array(36)].map((_, k) => {
            const i = k % 6,
              j = Math.floor(k / 6),
              a = areas - 0.4 + k * 0.045,
              q = pr(t, a, a + 0.25, back);
            if (q <= 0) return null;
            const [x, y] = Q(700 + (i + 0.5) * (520 / 6), 520 - (j + 0.5) * (520 / 6));
            const f = 900 / (900 + 520 - (j + 0.5) * (520 / 6));
            return <Brick key={k} x={x} y={y - 26 - (1 - q) * 120} w={78 * f} h={34 * f} />;
          })}
          {t > right && <Twinkle t={t} a={right} x={Q(960, 260)[0]} y={Q(960, 260)[1] - 40} r={140} n={8} />}
          {/* the altar's own bricks being stacked at the left */}
          {[...Array(8)].map((_, k) => {
            const q = pr(t, alt - 0.2 + k * 0.1, alt + 0.1 + k * 0.1, back);
            return q > 0 ? <Brick key={'b' + k} x={420 + (k % 4) * 92 - (Math.floor(k / 4) * 46)} y={980 - Math.floor(k / 4) * 38 - (1 - q) * 200} w={88} h={36} /> : null;
          })}
          <Person t={t} id="pihu_think" x={1640} y={1240} s={0.62} mood={t > right ? 'happy' : t > ropes ? 'sly' : 'calm'} lx={-0.8} ly={0.4} seed={0.4} />
        </Pl>
        <Card t={t} a={name - 0.1} b={LE(4) + 1} x={960} y={150} s={78} c="#7a3a12" bg="#ffe9c8">
          BAUDHAYANA
        </Card>
        <Card t={t} a={name + 0.4} b={LE(4) + 1} x={960} y={250} s={40} c="#7a3a12" bg="#fff6e4">
          c. 800 BCE
        </Card>
        <Motes t={t} n={26} c="#fff4c8" />
      </Iris>
    </g>
  );
};

/* the courtyard where Baudhayana's squares are laid out with rope: everything is measured from B, the corner at the middle */
const SQ = 300,
  B5: P = [1000, 660];
const sqPts = (s: number): P[] => [[B5[0] - s, B5[1]], [B5[0], B5[1]], [B5[0], B5[1] - s], [B5[0] - s, B5[1] - s]]; // A B C D
const ropePath = (pts: P[]) => 'M' + pts.map((p) => `${p[0]} ${p[1]}`).join('L') + 'Z';
/** the first part of a path through pts, q = 0..1 of its length */
const partial = (pts: P[], q: number): P[] => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])),
    tot = seg.reduce((a, b) => a + b, 0);
  let left = cl(q) * tot;
  const out: P[] = [pts[0]];
  for (let i = 0; i < seg.length; i++) {
    if (left >= seg[i]) {
      out.push(pts[i + 1]);
      left -= seg[i];
    } else {
      const k = left / seg[i];
      out.push([mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)]);
      break;
    }
  }
  return out;
};
const line = (pts: P[]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
/** a wooden mallet seen from above; lift = 0 on the peg, 1 raised high */
const Mallet: React.FC<{x: number; y: number; lift: number}> = ({x, y, lift}) => (
  <g>
    <ellipse cx={x + 30 + lift * 60} cy={y + 40 + lift * 70} rx={70} ry={40} fill="#5a3418" opacity={0.18 * (1 - lift * 0.5)} />
    <g transform={`translate(${x} ${y}) scale(${1 + lift * 0.35}) rotate(${-30 + lift * 10})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <rect x={-12} y={10} width={24} height={210} rx={10} fill="url(#bWood)" />
      <rect x={-70} y={-40} width={140} height={64} rx={18} fill="#c08a52" />
      <path d="M-60 -28H58" stroke="#ffe3b0" strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);
const Coil: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <ellipse cx={x + 12} cy={y + 16} rx={120} ry={110} fill="#5a3418" opacity={0.2} />
    {[100, 78, 56, 34].map((r, i) => (
      <Rope key={i} d={`M${x - r} ${y}a${r} ${r * 0.92} 0 1 0 ${2 * r} 0a${r} ${r * 0.92} 0 1 0 ${-2 * r} 0`} w={14} />
    ))}
  </g>
);

/* 5  He started with something small. How do you double a square? Twice the side is far too much. Instead, he drew the diagonal ... built a new square on that line. */
const S5: React.FC<T> = ({t}) => {
  const small = wd(5, 'small'),
    dbl = wd(5, 'double'),
    tw = wd(5, 'Twice'),
    far = wd(5, 'far'),
    ins = wd(5, 'Instead'),
    drew = wd(5, 'drew'),
    corner = wd(5, 'corner'),
    corner2 = wd(5, 'corner', 2),
    built = wd(5, 'built'),
    ln = wd(5, 'line');
  const v = fly(t, [[L(5) - 0.35, 800, 560, 1.22], [small, 850, 510, 1.32], [dbl, 850, 510, 1.36], [tw + 0.2, 720, 400, 0.98], [far + 0.6, 720, 400, 0.96], [ins + 0.3, 850, 510, 1.28], [drew + 0.6, 850, 510, 1.3], [built, 1000, 640, 1.0], [LE(5) + 0.6, 1000, 650, 0.96]]);
  const grow = pr(t, tw - 0.1, tw + 0.5, back) * (1 - pr(t, ins - 0.2, ins + 0.3, eio)),
    s = SQ * (1 + grow);
  const P4 = sqPts(s);
  const [A, , C] = sqPts(SQ);
  const dg = pr(t, drew - 0.05, drew + 0.6, eio),
    up = pr(t, built - 0.1, ln + 0.1, eio);
  const E: P = [B5[0] + SQ, B5[1]],
    F: P = [B5[0], B5[1] + SQ];
  const sq2 = [A, [mix(A[0], F[0], up), mix(A[1], F[1], up)] as P, [mix(C[0], E[0], up), mix(C[1], E[1], up)] as P, C];
  const pegT = (k: number) => L(5) + k * 0.32;
  const draw = pr(t, pegT(3) + 0.2, small + 0.4, eio);
  const COIL: P = [430, 930];
  // which peg the mallet is on, and how high it is
  let mk = 0;
  for (let k = 0; k < 4; k++) if (t > pegT(k) - 0.16) mk = k;
  const lift = t > pegT(3) + 0.35 ? cl((t - pegT(3) - 0.35) * 3) * 3 : Math.abs(Math.cos(((t - pegT(mk)) / 0.32) * Math.PI));
  const mp = P4[mk];
  const rope = draw < 1 ? [COIL, ...partial([...P4, P4[0]], draw)] : null;
  return (
    <g>
      <Paint />
      <Place id="floor" v={v} d={0.75} />
      <Layer v={v}>
        <Coil x={COIL[0]} y={COIL[1]} />
        {grow > 0.02 &&
          [0, 1, 2, 3].map((k) => {
            const ox = k % 2,
              oy = Math.floor(k / 2),
              x = B5[0] - s + ox * (s / 2),
              y = B5[1] - s + oy * (s / 2),
              lit = t > far - 0.5 + k * 0.15;
            return (
              <g key={k} opacity={grow}>
                <rect x={x + 8} y={y + 8} width={s / 2 - 16} height={s / 2 - 16} rx={10} fill={lit ? '#ffd23a' : '#fff3d0'} fillOpacity={lit ? 0.6 : 0.3} />
                <Count t={t} a={far - 0.5 + k * 0.15} b={ins} x={x + s / 4} y={y + s / 4} n={k + 1} s={44} />
              </g>
            );
          })}
        {grow > 0.02 && <path d={`M${B5[0] - s / 2} ${B5[1] - s}V${B5[1]}M${B5[0] - s} ${B5[1] - s / 2}H${B5[0]}`} stroke="#a8743a" strokeWidth={6} strokeDasharray="14 12" opacity={grow} />}
        <path d={ropePath(sqPts(SQ))} fill="#ffb3c8" fillOpacity={0.35 * pr(t, small, small + 0.5) * (1 - grow)} />
        {up > 0 && <path d={ropePath(sq2)} fill="#ffe9a8" fillOpacity={0.5 * up} />}
        {rope ? <Rope d={line(rope)} w={13} /> : <Rope d={ropePath(P4)} w={13} />}
        {!rope && <Rope d={`M${COIL[0]} ${COIL[1]}Q${(COIL[0] + P4[0][0]) / 2} ${P4[0][1] + 120} ${P4[0][0]} ${P4[0][1]}`} w={13} />}
        {up > 0 && <Rope d={ropePath(sq2)} w={13} />}
        {dg > 0 && (
          <g>
            <path d={`M${A[0]} ${A[1]}L${mix(A[0], C[0], dg)} ${mix(A[1], C[1], dg)}`} stroke="#fff3a0" strokeWidth={40} strokeLinecap="round" opacity={0.6 + 0.2 * sn(t, 0.5)} />
            <Rope d={`M${A[0]} ${A[1]}L${mix(A[0], C[0], dg)} ${mix(A[1], C[1], dg)}`} w={13} />
          </g>
        )}
        {P4.map((q, k) => (
          <g key={k}>
            <PegTop x={q[0]} y={q[1]} r={22} s={popIn(t, pegT(k))} />
            <Poof t={t} a={pegT(k)} x={q[0]} y={q[1]} r={60} n={6} c="#ffe0c0" />
          </g>
        ))}
        {up > 0.6 && [sq2[1], sq2[2]].map((q, k) => <PegTop key={'n' + k} x={q[0]} y={q[1]} r={22} s={popIn(t, ln - 0.1 + k * 0.1)} />)}
        <Twinkle t={t} a={corner} x={A[0]} y={A[1]} r={80} />
        <Twinkle t={t} a={corner2} x={C[0]} y={C[1]} r={80} />
        <Twinkle t={t} a={ln + 0.2} x={F[0]} y={F[1]} r={80} />
        <Twinkle t={t} a={ln + 0.3} x={E[0]} y={E[1]} r={80} />
        {lift < 2.9 && <Mallet x={mp[0] + 20} y={mp[1] - 10 - lift * 40} lift={cl(lift)} />}
      </Layer>
      <Card t={t} a={dbl - 0.1} b={tw - 0.1} x={1450} y={250} s={90}>
        × 2 ?
      </Card>
      <Stamp t={t} a={far} b={ins - 0.1} x={1500} y={300} s={110} c={RED}>
        × 4 !
      </Stamp>
      <Pop t={t} a={drew + 0.2} b={corner2 + 0.6} x={1450} y={200} s={84} c={GOLD}>
        diagonal
      </Pop>
      <Petals t={t} n={10} o={0.7} />
      <Sun t={t} o={0.8} />
    </g>
  );
};

/* the barfi triangles: the old square ABCD is two triangles; the new one, on its diagonal, is four, all meeting at B */
const triPath = (pts: P[]) => 'M' + pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join('L') + 'Z';
const Slab: React.FC<{pts: P[]; kind: Kind; seed?: number; o?: number; glow?: number}> = ({pts, kind, seed = 0, o = 1, glow = 0}) => {
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length,
    cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  return (
    <g opacity={o}>
      <path d={triPath(pts)} fill="#5a2a3a" opacity={0.2} transform="translate(10 14)" />
      <path d={triPath(pts)} fill={kind === 'rose' ? 'url(#bRose)' : 'url(#bPista)'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {glow > 0 && <path d={triPath(pts)} fill="#fff6b0" opacity={glow * 0.6} />}
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={cx + (rnd(seed + i) - 0.5) * 60} cy={cy + (rnd(seed * 3 + i) - 0.5) * 60} rx={9} ry={4} fill={i % 2 ? '#5f9e34' : '#e3eaf2'} transform={`rotate(${rnd(seed + i * 7) * 180} ${cx + (rnd(seed + i) - 0.5) * 60} ${cy + (rnd(seed * 3 + i) - 0.5) * 60})`} />
      ))}
    </g>
  );
};

/* 6  Look. The old square is two triangles. The new one is four of the very same triangles. Exactly double. The answer had been hiding inside the square all along. */
const S6: React.FC<T> = ({t}) => {
  const two = wd(6, 'two'),
    tri = wd(6, 'triangles'),
    nw = wd(6, 'new'),
    four = wd(6, 'four'),
    very = wd(6, 'very'),
    same = wd(6, 'same'),
    ex = wd(6, 'Exactly'),
    ans = wd(6, 'answer'),
    hid = wd(6, 'hiding');
  if (t < ans - 0.3) {
    const s = 280,
      B: P = [1010, 600],
      A: P = [B[0] - s, B[1]],
      C: P = [B[0], B[1] - s],
      D: P = [B[0] - s, B[1] - s],
      E: P = [B[0] + s, B[1]],
      F: P = [B[0], B[1] + s];
    const v = fly(t, [[L(6) - 0.35, 870, 460, 1.4], [tri, 870, 470, 1.36], [nw, 990, 560, 1.06], [ex, 1000, 580, 1.0], [ans, 990, 560, 1.04]]);
    const cut = pr(t, two - 0.3, two + 0.2, eio),
      sep = pr(t, tri, tri + 0.4, back) * (1 - pr(t, nw - 0.1, nw + 0.3));
    // three flips, each a mirror image across one edge of the last: across BC, then BE, then BF
    const f1 = pr(t, four - 0.15, four + 0.3, eio),
      f2 = pr(t, very - 0.1, very + 0.3, eio),
      f3 = pr(t, same + 0.05, same + 0.45, eio);
    const flipX = (p: P, ax: number, q: number): P => [ax + (p[0] - ax) * Math.cos(q * Math.PI), p[1]],
      flipY = (p: P, ay: number, q: number): P => [p[0], ay + (p[1] - ay) * Math.cos(q * Math.PI)];
    const t1 = [B, C, flipX(A, B[0], f1)],
      t2 = [B, E, flipY(C, B[1], f2)],
      t3 = [B, F, flipX(E, B[0], f3)];
    const glow = (a: number) => Math.max(0, 1 - Math.abs(t - a) / 0.5);
    const old = t < nw - 0.1;
    return (
      <g>
        <Paint />
        <Place id="marble" v={v} d={0.7} />
        <Layer v={v}>
          <Slab pts={[A, C, D].map((p) => [p[0] - sep * 24, p[1] - sep * 24] as P)} kind="rose" seed={1} glow={glow(two)} o={old ? 1 : 0.55} />
          <Slab pts={[A, B, C].map((p) => [p[0] + sep * 24, p[1] + sep * 24] as P)} kind="rose" seed={2} glow={glow(tri) + glow(four - 0.3)} />
          {f1 > 0 && <Slab pts={t1} kind="rose" seed={3} glow={glow(four + 0.3)} />}
          {f2 > 0 && <Slab pts={t2} kind="rose" seed={4} glow={glow(very + 0.3)} />}
          {f3 > 0 && <Slab pts={t3} kind="rose" seed={5} glow={glow(same + 0.45)} />}
          {cut > 0 && cut < 1 && <Knife x={mix(A[0], C[0], cut)} y={mix(A[1], C[1], cut)} a={-45} s={0.9} />}
          <path d={triPath([A, F, E, C])} fill="none" stroke={GOLD} strokeWidth={10} strokeDasharray="26 16" strokeDashoffset={-t * 30} opacity={pr(t, nw - 0.2, nw + 0.2)} />
          <Count t={t} a={two} b={nw - 0.1} x={D[0] + 80} y={D[1] + 80} n={1} s={38} c="#ffc4d4" />
          <Count t={t} a={tri} b={nw - 0.1} x={B[0] - 80} y={B[1] - 80} n={2} s={38} c="#ffc4d4" />
          <Count t={t} a={nw} x={B[0] - 80} y={B[1] - 80} n={1} s={38} c={GOLD} />
          <Count t={t} a={four + 0.3} x={B[0] + 86} y={B[1] - 80} n={2} s={38} c={GOLD} />
          <Count t={t} a={very + 0.3} x={B[0] + 86} y={B[1] + 86} n={3} s={38} c={GOLD} />
          <Count t={t} a={same + 0.45} x={B[0] - 80} y={B[1] + 86} n={4} s={38} c={GOLD} />
          <Card t={t} a={tri + 0.3} x={D[0] + s / 2} y={D[1] - 70} s={46} c={RED}>
            2 halves
          </Card>
          <Card t={t} a={same + 0.6} x={A[0] - 70} y={F[1] - 60} s={46} c="#9a6a10">
            4 halves
          </Card>
          <Twinkle t={t} a={ex} x={B[0]} y={B[1]} r={200} n={10} />
        </Layer>
        <Stamp t={t} a={ex} x={1540} y={250} s={120} c="#b9811a" r={8}>
          × 2
        </Stamp>
        <Person t={t} id="pihu_think" x={190} y={mix(2000, 1420, pr(t, L(6) - 0.2, L(6) + 0.4, back))} s={0.85} mood={t > ex ? 'happy' : 'calm'} lx={0.8} ly={-0.4} seed={0.4} />
        <Person t={t} id="uncle_shock" x={1720} y={1330 - Math.sin(Math.PI * cl((t - ex + 0.2) / 0.5)) * 50} s={0.6} mood="shock" lx={-0.7} ly={-0.3} seed={0.5} o={t > ex - 0.2 ? 1 : 0} />
        <Sun t={t} o={0.7} />
        <Petals t={t} n={8} o={0.6} />
      </g>
    );
  }
  // Pihu weighs the two squares in her hands: the new one is twice as heavy
  const v = fly(t, [[ans - 0.3, 900, 560, 1.15], [hid, 940, 540, 1.24], [LE(6) + 0.6, 960, 540, 1.28]]);
  const tip = kf(t, [[ans - 0.3, 0], [ans + 0.3, 1], [hid, 0.7], [hid + 0.5, 1]], eio);
  const X = 900,
    Y = 1260,
    S = 0.78;
  const lt = at('pihu_cut', X, Y, S, 165, 410),
    rt = at('pihu_cut', X, Y, S, 722, 560);
  const mini = (c: P, n: number) => {
    const s = n === 2 ? 90 : 128;
    const B: P = [0, 0];
    const pts: P[][] =
      n === 2
        ? [[[-s / 2, s / 2], [s / 2, s / 2], [s / 2, -s / 2]], [[-s / 2, s / 2], [s / 2, -s / 2], [-s / 2, -s / 2]]]
        : [[[-s / 2, 0], B, [0, -s / 2]], [[0, -s / 2], B, [s / 2, 0]], [[s / 2, 0], B, [0, s / 2]], [[0, s / 2], B, [-s / 2, 0]]];
    const k = 0.42;
    return (
      <g transform={`translate(${c[0]} ${c[1] - 14})`}>
        <path d={n === 2 ? `M${-s / 2} ${(s / 2) * k}h${s}v14h${-s}Z` : `M${-s / 2} 0L0 ${(s / 2) * k}L${s / 2} 0v14L0 ${(s / 2) * k + 14}L${-s / 2} 14Z`} fill="#d2607f" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <g transform={`scale(1 ${k})`}>
          {pts.map((p, i) => (
            <path key={i} d={triPath(p)} fill="url(#bRose)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          ))}
        </g>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Pl id="kitchen" v={v}>
        <g transform={`rotate(${tip * 7} ${X} ${Y - 650})`}>
          <Person t={t} id="pihu_cut" x={X} y={Y} s={S} mood={t > hid ? 'sly' : 'happy'} lx={0.6} ly={0.5} seed={0.4} />
          {mini(lt, 2)}
          {mini(rt, 4)}
          <Count t={t} a={ans} x={lt[0]} y={lt[1] - 100} n={2} s={40} c="#ffc4d4" />
          <Count t={t} a={ans + 0.3} x={rt[0]} y={rt[1] - 110} n={4} s={40} c={GOLD} />
        </g>
        <Person t={t} id="aunty_delight" x={1560} y={1300} s={0.7} mood={t > hid ? 'happy' : 'calm'} lx={-0.8} ly={0.3} seed={0.2} />
        <Sparks t={t} n={10} x={rt[0] - 120} y={rt[1] - 150} w={240} h={140} r={16} />
      </Pl>
      <Sun t={t} />
      <Motes t={t} n={20} />
    </g>
  );
};

/* the paper triangle: right angle at R, 3 up, 4 along. Everything later is built on these three points */
const U7 = 92;
const R7: P = [760, 640];
const P7: P = [R7[0], R7[1] - 3 * U7],
  Q7: P = [R7[0] + 4 * U7, R7[1]];
const Paper: React.FC<{x?: number; y?: number; w?: number; h?: number}> = ({x = 180, y = -140, w = 1600, h = 1480}) => (
  <g>
    <rect x={x + 14} y={y + 20} width={w} height={h} fill="#5a2a3a" opacity={0.18} />
    <rect x={x} y={y} width={w} height={h} fill="url(#bPaper)" stroke="#d8c8a8" strokeWidth={4} />
    {[...Array(Math.floor(h / 46))].map((_, i) => (
      <path key={i} d={`M${x + 20} ${y + 46 + i * 46}H${x + w - 20}`} stroke="#bcd6ea" strokeWidth={2} opacity={0.6} />
    ))}
  </g>
);
const Ticks: React.FC<{a: P; b: P; n: number; t: number; t0: number; dt: number; col: string; side: number}> = ({a, b, n, t, t0, dt, col, side}) => {
  const dx = (b[0] - a[0]) / n,
    dy = (b[1] - a[1]) / n,
    l = Math.hypot(dx, dy),
    nx = (-dy / l) * side,
    ny = (dx / l) * side;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const q = popIn(t, t0 + i * dt);
        const x = a[0] + dx * (i + 1),
          y = a[1] + dy * (i + 1);
        return q > 0 ? (
          <g key={i}>
            <path d={`M${x - nx * 14} ${y - ny * 14}L${x + nx * 14} ${y + ny * 14}`} stroke={col} strokeWidth={5} strokeLinecap="round" />
            <Count t={t} a={t0 + i * dt} x={a[0] + dx * (i + 0.5) + nx * 48} y={a[1] + dy * (i + 0.5) + ny * 48} n={i + 1} s={24} c={col === RED ? '#ffc4d4' : '#dcefae'} />
          </g>
        ) : null;
      })}
    </g>
  );
};

/** a wooden ruler lying along a to b */
const Ruler: React.FC<{a: P; b: P; o: number; flip?: boolean}> = ({a, b, o, flip}) => {
  if (o <= 0) return null;
  const L0 = Math.hypot(b[0] - a[0], b[1] - a[1]),
    g = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g opacity={o} transform={`translate(${a[0]} ${a[1]}) rotate(${g})`}>
      <rect x={6} y={(flip ? 0 : -44) + 8} width={L0} height={44} rx={6} fill="#5a2a3a" opacity={0.18} />
      <rect y={flip ? 0 : -44} width={L0} height={44} rx={6} fill="url(#bWood)" stroke={INK} strokeWidth={3} />
      {[...Array(Math.floor(L0 / 23))].map((_, i) => (
        <path key={i} d={`M${12 + i * 23} ${flip ? 0 : 0}v${(flip ? 1 : -1) * (i % 4 ? 10 : 20)}`} stroke={INK} strokeWidth={2.5} />
      ))}
    </g>
  );
};
/** Pihu's paper on the courtyard floor, with her eraser, her tea and two pieces of barfi */
const Desk: React.FC<{t: number}> = ({t}) => (
  <g>
    <Paper />
    <g transform="translate(420 1080) rotate(-14)" stroke={INK} strokeWidth={3}>
      <rect x={-60} y={-24} width={120} height={48} rx={10} fill="#ff8fa3" />
      <rect x={10} y={-24} width={50} height={48} rx={6} fill="#5b8de0" />
    </g>
    <g transform="translate(330 140)">
      <ellipse cx={10} cy={16} rx={110} ry={104} fill="#5a2a3a" opacity={0.15} />
      <circle r={104} fill="url(#bSilver)" stroke={INK} strokeWidth={4} />
      <circle r={66} fill="#fffaf0" stroke={INK} strokeWidth={4} />
      <circle r={52} fill="#c98a50" />
      <ellipse cx={-14} cy={-16} rx={22} ry={10} fill="#e8b47a" />
      {[0, 1, 2].map((i) => {
        const q = (t * 0.4 + i / 3) % 1;
        return <path key={i} d={`M${-30 + i * 30} ${-40 - q * 120}q14 -20 0 -40`} stroke="#ffffff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.7} />;
      })}
    </g>
    <g transform="translate(1520 1000)">
      <ellipse cx={10} cy={14} rx={150} ry={110} fill="#5a2a3a" opacity={0.15} />
      <ellipse rx={150} ry={110} fill="url(#bGold)" stroke={INK} strokeWidth={4} />
      <Barfi x={-44} y={0} w={76} kind="rose" a={-8} seed={3} />
      <Barfi x={44} y={4} w={76} kind="pista" a={10} seed={5} />
    </g>
  </g>
);

/* 7  Now for two different squares. Pihu draws a corner. A perfect right angle. Three along one side. Four along the other. Then she joins the ends. */
const S7: React.FC<T> = ({t}) => {
  const draws = wd(7, 'draws'),
    corner = wd(7, 'corner'),
    right = wd(7, 'right'),
    three = wd(7, 'Three'),
    four = wd(7, 'Four'),
    joins = wd(7, 'joins'),
    ends = wd(7, 'ends');
  const dive = corner + 0.25;
  // the street, Pihu kneeling on the road with both families watching
  const vs = fly(t, [[L(7) - 0.35, 960, 560, 1.05], [draws, 940, 680, 1.25], [dive, 900, 790, 1.55]]);
  const X = 980,
    Y = 1000,
    S = 0.5;
  const paper = (u: number, w: number): P => {
    // the paper in her pose: corners (487,825) (703,720) (967,742) (750,878)
    const a = [487, 825],
      b = [703, 720],
      c = [967, 742],
      d = [750, 878];
    const x = mix(mix(a[0], b[0], u), mix(d[0], c[0], u), w),
      y = mix(mix(a[1], b[1], u), mix(d[1], c[1], u), w);
    return at('pihu_draw', X, Y, S, x, y);
  };
  const p = pr(t, dive - 0.1, dive + 0.5, ei);
  const v = fly(t, [[dive, 780, 620, 1.9], [right, 790, 610, 1.8], [three + 0.6, 800, 520, 1.55], [four + 0.5, 900, 580, 1.5], [joins, 930, 520, 1.45], [LE(7) + 0.6, 940, 520, 1.42]]);
  const l3 = pr(t, three - 0.2, wd(7, 'side') + 0.2, eio),
    l4 = pr(t, four - 0.2, wd(7, 'other') + 0.2, eio),
    lh = pr(t, joins - 0.1, ends + 0.3, eio);
  const pen: P = t < right + 0.3 ? [mix(R7[0] - 60, R7[0], pr(t, dive, right, eio)), R7[1]] : t < four - 0.2 ? [R7[0], mix(R7[1], P7[1], l3)] : t < joins - 0.1 ? [mix(R7[0], Q7[0], l4), R7[1]] : [mix(P7[0], Q7[0], lh), mix(P7[1], Q7[1], lh)];
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Pl id="street" v={vs}>
            <Person t={t} id="aunty_cross" x={300} y={960} s={0.38} mood="sly" lx={1} ly={0.6} seed={0.2} />
            <Person t={t} id="uncle_boast" x={1640} y={960} s={0.38} mood="sly" lx={-1} ly={0.6} seed={0.6} />
            <Foot x={X - 20} y={Y - 4} w={240} />
            <Person t={t} id="pihu_draw" x={X} y={Y} s={S} mood="calm" lx={0.5} ly={0.9} seed={0.4} />
            {(() => {
              const k = pr(t, draws - 0.2, corner + 0.2);
              const r = paper(0.3, 0.75),
                a = paper(0.3, 0.75 - 0.5 * k),
                b = paper(0.3 + 0.5 * cl(k * 2 - 1), 0.75);
              return <path d={`M${a[0]} ${a[1]}L${r[0]} ${r[1]}L${b[0]} ${b[1]}`} stroke={NAVY} strokeWidth={2.5} fill="none" strokeLinejoin="round" />;
            })()}
          </Pl>
          <Sun t={t} o={0.7} />
        </g>
      )}
      <Iris id="i7" x={960} y={760} p={p} c="#fff3d0">
        <Place id="floor" v={v} d={0.6} />
        <Layer v={v}>
          <Desk t={t} />
          {(() => {
            const k = pr(t, dive - 0.1, right - 0.1, eio);
            return k > 0 && l3 <= 0 ? <path d={`M${R7[0]} ${R7[1] - 0.6 * U7 * k}L${R7[0]} ${R7[1]}L${R7[0] + 0.6 * U7 * k} ${R7[1]}`} stroke={NAVY} strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" /> : null;
          })()}
          <Ruler a={[R7[0] - 34, R7[1] + 40]} b={[P7[0] - 34, P7[1] - 40]} o={pr(t, three - 0.5, three - 0.2) * (1 - pr(t, four - 0.5, four - 0.25))} />
          <Ruler a={[R7[0] - 40, R7[1] + 34]} b={[Q7[0] + 40, Q7[1] + 34]} o={pr(t, four - 0.45, four - 0.2) * (1 - pr(t, joins - 0.4, joins - 0.15))} flip />
          <RightMark c={R7} u={[1, 0]} v={[0, -1]} s={40} o={popIn(t, right)} />
          <path d={`M${R7[0]} ${R7[1]}L${R7[0]} ${mix(R7[1], P7[1], l3)}`} stroke={RED} strokeWidth={9} strokeLinecap="round" />
          <path d={`M${R7[0]} ${R7[1]}L${mix(R7[0], Q7[0], l4)} ${R7[1]}`} stroke="#4f8a1e" strokeWidth={9} strokeLinecap="round" />
          {lh > 0 && <path d={`M${P7[0]} ${P7[1]}L${mix(P7[0], Q7[0], lh)} ${mix(P7[1], Q7[1], lh)}`} stroke={NAVY} strokeWidth={9} strokeLinecap="round" />}
          <Ticks a={R7} b={P7} n={3} t={t} t0={three} dt={0.28} col={RED} side={1} />
          <Ticks a={R7} b={Q7} n={4} t={t} t0={four} dt={0.2} col="#4f8a1e" side={1} />
          <Twinkle t={t} a={right} x={R7[0]} y={R7[1]} r={70} />
          <Twinkle t={t} a={ends + 0.2} x={Q7[0]} y={Q7[1]} r={60} />
          <Pencil x={pen[0]} y={pen[1]} a={-50} s={0.8} />
        </Layer>
        <Pop t={t} a={right} b={three - 0.1} x={1380} y={250} s={84} c={RED}>
          right angle
        </Pop>
      </Iris>
    </g>
  );
};

/* the three squares on the paper triangle, computed from R7, P7, Q7 */
const OUT7: P = [Q7[1] - P7[1], -(Q7[0] - P7[0])]; // (276, -368): from the hypotenuse, away from the right angle
const HYP = (k: number): P[] => [P7, Q7, [Q7[0] + OUT7[0] * k, Q7[1] + OUT7[1] * k], [P7[0] + OUT7[0] * k, P7[1] + OUT7[1] * k]];
const HC: P = [(P7[0] + Q7[0]) / 2 + OUT7[0] / 2, (P7[1] + Q7[1]) / 2 + OUT7[1] / 2];
const ANG7 = (Math.atan2(Q7[1] - P7[1], Q7[0] - P7[0]) * 180) / Math.PI; // 36.87°
/** the square of barfi on a leg: 3 rose pieces to the left of RP, or 4 pistachio pieces below RQ; k = how far it has grown */
const LegSquare: React.FC<{n: 3 | 4; k: number; glow?: number; t: number; lit?: (i: number) => number}> = ({n, k, glow = 0, lit}) => {
  if (k <= 0) return null;
  const u = U7,
    S = n * u;
  const x = n === 3 ? R7[0] - S * k : R7[0],
    y = n === 3 ? P7[1] : R7[1],
    w = n === 3 ? S * k : S,
    h = n === 3 ? S : S * k;
  return (
    <g>
      <clipPath id={'leg' + n}>
        <rect x={x} y={y} width={w} height={h} />
      </clipPath>
      <rect x={x} y={y} width={w} height={h} fill={n === 3 ? '#ffe3ec' : '#eef8d8'} stroke={n === 3 ? RED : '#4f8a1e'} strokeWidth={6} />
      <g clipPath={`url(#leg${n})`}>
        {[...Array(n * n)].map((_, q) => {
          const i = q % n,
            j = Math.floor(q / n);
          const cx = n === 3 ? R7[0] - S * k + (i + 0.5) * u : R7[0] + (i + 0.5) * u,
            cy = n === 3 ? P7[1] + (j + 0.5) * u : R7[1] - S + S * k + (j + 0.5) * u;
          return <Barfi key={q} x={cx} y={cy} w={u * 0.88} kind={n === 3 ? 'rose' : 'pista'} seed={q * 2 + n} glow={glow + (lit ? lit(q) : 0)} />;
        })}
      </g>
    </g>
  );
};

/* 8  That slanting side, facing the right angle, is called the hypotenuse. And Baudhayana says, build a square on it. Its area will be the other two squares, added together. */
const S8: React.FC<T> = ({t}) => {
  const sl = wd(8, 'slanting'),
    fac = wd(8, 'facing'),
    right = wd(8, 'right'),
    hyp = wd(8, 'hypotenuse'),
    bau = wd(8, 'Baudhayana'),
    build = wd(8, 'build'),
    area = wd(8, 'area'),
    other = wd(8, 'other'),
    added = wd(8, 'added');
  const M: P = [(P7[0] + Q7[0]) / 2, (P7[1] + Q7[1]) / 2];
  const v = fly(t, [[L(8) - 0.35, 940, 520, 1.42], [sl, 960, 500, 1.55], [hyp + 0.4, 960, 480, 1.5], [bau, 980, 460, 1.3], [build + 0.8, 980, 420, 1.0], [other, 940, 470, 0.95], [LE(8) + 0.6, 940, 480, 0.92]]);
  const sing = pr(t, sl, sl + 0.4) * (1 - pr(t, bau, bau + 0.6)),
    wob = sing * 10 * Math.sin(t * 18);
  const k = pr(t, build - 0.05, build + 0.8, back),
    g3 = pr(t, other - 0.15, other + 0.5, eo),
    g4 = pr(t, wd(8, 'two') - 0.1, wd(8, 'two') + 0.5, eo);
  const nx = -0.6,
    ny = -0.8; // unit normal of the slant, pointing away from R
  const bend = `M${P7[0]} ${P7[1]}Q${M[0] + nx * wob} ${M[1] + ny * wob} ${Q7[0]} ${Q7[1]}`;
  const face = pr(t, fac - 0.1, fac + 0.6, eio) * (1 - pr(t, hyp + 0.8, hyp + 1.2));
  return (
    <g>
      <Paint />
      <Place id="floor" v={v} d={0.6} />
      <Layer v={v}>
        <Desk t={t} />
        {k > 0 && (
          <g>
            <path d={triPath(HYP(k))} fill="#fff4c4" fillOpacity={0.85} stroke="#b9811a" strokeWidth={7} strokeLinejoin="round" />
            {k > 0.9 && (
              <text x={HC[0]} y={HC[1] + 60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={170} fill={PURPLE} opacity={0.8 * pr(t, area, area + 0.4)} transform={`rotate(${sn(t, 2) * 4} ${HC[0]} ${HC[1]})`}>
                ?
              </text>
            )}
          </g>
        )}
        <LegSquare n={3} k={g3} t={t} />
        <LegSquare n={4} k={g4} t={t} />
        <RightMark c={R7} u={[1, 0]} v={[0, -1]} s={40} o={1} />
        <path d={`M${R7[0]} ${R7[1]}V${P7[1]}`} stroke={RED} strokeWidth={9} strokeLinecap="round" />
        <path d={`M${R7[0]} ${R7[1]}H${Q7[0]}`} stroke="#4f8a1e" strokeWidth={9} strokeLinecap="round" />
        <path d={bend} stroke="#fff08a" strokeWidth={40} fill="none" strokeLinecap="round" opacity={0.75 * (sing + pr(t, hyp, hyp + 0.3) * (1 - pr(t, build, build + 0.5)))} />
        <path d={bend} stroke={NAVY} strokeWidth={10} fill="none" strokeLinecap="round" />
        {face > 0 && (
          <g opacity={face}>
            <path d={`M${R7[0] + 30} ${R7[1] - 30}Q${R7[0] + 90} ${M[1] + 10} ${M[0] - 26} ${M[1] + 30}`} stroke={RED} strokeWidth={6} fill="none" strokeDasharray="14 10" strokeLinecap="round" />
            <path d={`M${M[0] - 26} ${M[1] + 30}l-30 -6l14 26z`} fill={RED} />
          </g>
        )}
        <Notes t={t} a={sl + 0.2} x={M[0] + 60} y={M[1] - 70} n={5} />
        <Twinkle t={t} a={right} x={R7[0] + 20} y={R7[1] - 20} r={60} />
        <g transform={`translate(${M[0] + nx * 70} ${M[1] + ny * 70}) rotate(${ANG7})`}>
          <Card t={t} a={hyp} b={build} x={0} y={0} s={52} c={PURPLE}>
            hypotenuse
          </Card>
        </g>
        <Pop t={t} a={added - 0.25} x={R7[0] - 40} y={R7[1] + 40} s={110} c={GOLD}>
          +
        </Pop>
        <Pop t={t} a={added + 0.1} x={M[0] + 30} y={M[1] + 40} s={110} c={GOLD}>
          =
        </Pop>
      </Layer>
      <Card t={t} a={bau - 0.1} b={build + 0.6} x={960} y={110} s={54} c="#7a3a12" bg="#ffe9c8">
        Baudhayana says...
      </Card>
      <Sun t={t} o={0.6} />
    </g>
  );
};

/* 9  She measures the slant. Five. Five by five is twenty-five. Nine and sixteen is twenty-five. For the first time in eleven days, nobody is shouting. */
const S9: React.FC<T> = ({t}) => {
  const meas = wd(9, 'measures'),
    sl = wd(9, 'slant'),
    five = wd(9, 'Five'),
    by = wd(9, 'by'),
    tf = wd(9, 'twentyfive'),
    nine = wd(9, 'Nine'),
    six = wd(9, 'sixteen'),
    tf2 = wd(9, 'twentyfive', 2),
    first = wd(9, 'For'),
    nob = wd(9, 'nobody');
  if (t < first - 0.2) {
    const v = fly(t, [[L(9) - 0.35, 960, 470, 1.35], [sl, 970, 480, 1.4], [five + 0.3, 1010, 430, 1.2], [tf, 1010, 420, 1.12], [nine, 940, 480, 0.94], [first, 940, 480, 0.92]]);
    const grid = pr(t, by - 0.2, tf - 0.2, eio);
    const cellT = (q: number) => by + 0.1 + q * 0.04;
    const corner = (a: number, b: number): P => [P7[0] + ((Q7[0] - P7[0]) * a) / 5 + (OUT7[0] * b) / 5, P7[1] + ((Q7[1] - P7[1]) * a) / 5 + (OUT7[1] * b) / 5];
    return (
      <g>
        <Paint />
        <Place id="floor" v={v} d={0.6} />
        <Layer v={v}>
          <Desk t={t} />
          <path d={triPath(HYP(1))} fill="#fff4c4" fillOpacity={0.85} stroke="#b9811a" strokeWidth={7} strokeLinejoin="round" />
          {[...Array(25)].map((_, q) => {
            const a = q % 5,
              b = Math.floor(q / 5),
              g = Math.max(0, 1 - Math.abs(t - cellT(q)) / 0.4) + (t > tf2 ? 0.25 + 0.25 * sn(t, 0.8, q * 0.07) : 0);
            return g > 0 ? <path key={q} d={triPath([corner(a, b), corner(a + 1, b), corner(a + 1, b + 1), corner(a, b + 1)])} fill={GOLD} opacity={g * 0.6} /> : null;
          })}
          {[1, 2, 3, 4].map((i) => (
            <g key={i} opacity={grid}>
              <path d={line([corner(i, 0), corner(i, 5 * grid)])} stroke="#b9811a" strokeWidth={4} />
              <path d={line([corner(0, i), corner(5 * grid, i)])} stroke="#b9811a" strokeWidth={4} />
            </g>
          ))}
          <LegSquare n={3} k={1} t={t} glow={Math.max(0, 1 - Math.abs(t - nine) / 0.5)} />
          <LegSquare n={4} k={1} t={t} glow={Math.max(0, 1 - Math.abs(t - six) / 0.5)} />
          <RightMark c={R7} u={[1, 0]} v={[0, -1]} s={40} />
          <path d={`M${R7[0]} ${R7[1]}V${P7[1]}`} stroke={RED} strokeWidth={9} strokeLinecap="round" />
          <path d={`M${R7[0]} ${R7[1]}H${Q7[0]}`} stroke="#4f8a1e" strokeWidth={9} strokeLinecap="round" />
          <path d={`M${P7[0]} ${P7[1]}L${Q7[0]} ${Q7[1]}`} stroke={NAVY} strokeWidth={10} strokeLinecap="round" />
          <Ruler a={[P7[0] + 22, P7[1] + 30]} b={[Q7[0] + 22, Q7[1] + 30]} o={pr(t, meas - 0.3, meas) * (1 - pr(t, five + 0.4, five + 0.7))} flip />
          {[0, 1, 2, 3, 4].map((i) => {
            const c = corner(i + 0.5, 0);
            return <Count key={i} t={t} a={sl - 0.1 + i * 0.16} b={by} x={c[0] - 0.6 * 70} y={c[1] + 0.8 * 70} n={i + 1} s={28} c="#d9c8ff" />;
          })}
          <Count t={t} a={five} x={(P7[0] + Q7[0]) / 2 - 60} y={(P7[1] + Q7[1]) / 2 + 80} n={5} s={48} c="#d9c8ff" />
          <Count t={t} a={tf} x={HC[0]} y={HC[1]} n={25} s={64} />
          <Count t={t} a={nine} x={R7[0] - 1.5 * U7} y={P7[1] + 1.5 * U7} n={9} s={56} c="#ff9fc0" />
          <Count t={t} a={six} x={R7[0] + 2 * U7} y={R7[1] + 2 * U7} n={16} s={56} c="#c8ee8a" />
        </Layer>
        <Card t={t} a={nine - 0.1} x={960} y={110} s={76}>
          {t > tf2 ? '9 + 16 = 25' : t > six ? '9 + 16' : '9'}
        </Card>
        <Twinkle t={t} a={tf2} x={960} y={110} r={200} n={10} />
      </g>
    );
  }
  // the street goes quiet: the shouting is over
  const v = fly(t, [[first - 0.2, 960, 600, 1.05], [nob, 960, 600, 1.14], [LE(9) + 0.6, 960, 590, 1.18]]);
  const hush = pr(t, nob - 0.2, nob + 0.4, ei);
  const bird = pr(t, first, nob + 0.4, eo);
  const [bx, by2] = arc([1900, 200], [1252, 395], -120, bird);
  return (
    <g>
      <Paint />
      <Pl id="street" v={v}>
        <Calendar x={1252} y={420} s={0.6} day={11} t={t} />
        <g transform={`translate(${bx} ${by2})`}>
          <ellipse cx={0} cy={0} rx={26} ry={18} fill="#a8683a" stroke={INK} strokeWidth={3} />
          <circle cx={-20} cy={-12} r={13} fill="#a8683a" stroke={INK} strokeWidth={3} />
          <path d="M-32 -12l-12 4l12 4z" fill={GOLD} stroke={INK} strokeWidth={2} />
          <circle cx={-23} cy={-15} r={3} fill={INK} />
          <path d={`M-4 -10q20 ${bird < 1 ? -30 * Math.sin(t * 30) : -4} 34 -4`} fill="#c98a50" stroke={INK} strokeWidth={3} />
        </g>
        <Foot x={330} y={1010} w={150} />
        <Person t={t} id="aunty_cross" x={330} y={1012} s={0.5} mood={t < nob ? 'shout' : 'calm'} lx={0.9} seed={0.2} />
        <Foot x={1610} y={1010} w={160} />
        <Person t={t} id="uncle_shock" x={1610} y={1012} s={0.5} mood={t < nob ? 'shock' : 'calm'} lx={-0.9} seed={0.7} />
        <Foot x={960} y={1030} w={130} />
        <Person t={t} id="pihu_point" x={960} y={1032} s={0.5} mood="happy" lx={0.4} ly={-0.6} seed={0.4} />
        <g opacity={1 - hush} transform={`translate(0 ${hush * 260})`}>
          <Shout t={t} a={first - 0.2} x={560} y={330} tx={420} ty={470} s={44}>
            HMPH!
          </Shout>
          <Shout t={t} a={first - 0.2} x={1380} y={300} tx={1540} ty={460} s={44}>
            BAH!
          </Shout>
        </g>
        <Pop t={t} a={nob + 0.2} x={960} y={360} s={90} c="#ffffff" edge={PURPLE}>
          shhh...
        </Pop>
      </Pl>
      <Petals t={t} n={14} vy={30} />
      <Sun t={t} />
    </g>
  );
};

/* the dissection of Chapter 2: squares of 3 and 4 side by side, base on one line. In units: small [0,3]x[0,3], big [3,7]x[0,4] */
const U10 = 96,
  OX = 960 - 3.5 * U10,
  OY = 560 + 3.5 * U10;
const S10p = (x: number, y: number): P => [OX + x * U10, OY - y * U10];
const T1 = [[0, 0], [4, 0], [0, 3]] as P[],
  T2 = [[4, 0], [7, 0], [7, 4]] as P[],
  RM = [[0, 3], [3, 3], [3, 4], [7, 4], [4, 0]] as P[];
const poly = (pts: P[]) => triPath(pts.map(([x, y]) => S10p(x, y)));
const Pieces: React.FC = () => (
  <g>
    {[...Array(9)].map((_, q) => {
      const [x, y] = S10p((q % 3) + 0.5, Math.floor(q / 3) + 0.5);
      return <Barfi key={'r' + q} x={x} y={y} w={U10 * 0.9} kind="rose" seed={q * 3} />;
    })}
    {[...Array(16)].map((_, q) => {
      const [x, y] = S10p(3 + (q % 4) + 0.5, Math.floor(q / 4) + 0.5);
      return <Barfi key={'p' + q} x={x} y={y} w={U10 * 0.9} kind="pista" seed={q * 5 + 1} />;
    })}
  </g>
);
/** one piece of the cut slab: the region, turned a degrees about a pivot (in units) */
const Part: React.FC<{id: string; pts: P[]; pv?: P; a?: number; lift?: number}> = ({id, pts, pv = [0, 0], a = 0, lift = 0}) => {
  const [px, py] = S10p(pv[0], pv[1]);
  return (
    <g transform={`rotate(${a} ${px} ${py})`}>
      <clipPath id={id}>
        <path d={poly(pts)} />
      </clipPath>
      {lift > 0 && <path d={poly(pts)} fill="#5a2a3a" opacity={0.25 * lift} transform={`translate(${16 * lift} ${22 * lift})`} />}
      <g transform={`translate(${-6 * lift} ${-8 * lift})`}>
        <path d={poly(pts)} fill="#fff2d8" />
        <g clipPath={`url(#${id})`}>
          <Pieces />
        </g>
        <path d={poly(pts)} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </g>
    </g>
  );
};

/* 10  Luck, says Uncle. Show me. So she puts the two trays side by side, and makes just two cuts. This triangle swings up here. That one swings over there ... one perfect square. Nothing added. Nothing left over. */
const S10: React.FC<T> = ({t}) => {
  const luck = wd(10, 'Luck'),
    show = wd(10, 'Show'),
    so = wd(10, 'So'),
    side = wd(10, 'side'),
    makes = wd(10, 'makes'),
    cuts = wd(10, 'cuts'),
    sw1 = wd(10, 'swings'),
    sw2 = wd(10, 'swings', 2),
    closes = wd(10, 'closes'),
    sq = wd(10, 'square'),
    na = wd(10, 'Nothing'),
    nl = wd(10, 'Nothing', 2);
  if (t < so - 0.1) {
    const v = fly(t, [[L(10) - 0.35, 700, 640, 1.3], [luck + 0.3, 720, 620, 1.36], [show, 760, 600, 1.42], [so, 780, 600, 1.46]]);
    return (
      <g>
        <Paint />
        <Pl id="shop" v={v} mirror>
          <g transform="translate(1920 0) scale(-1 1)">
            <Person t={t} id="uncle_boast" x={1200} y={1330} s={0.9} mood={t > show ? 'sly' : 'talk'} lx={-0.3} ly={0.2} seed={0.6} a={t > show ? kf(t, [[show, 0], [show + 0.3, -5]]) : sn(t, 0.6) * 2} />
          </g>
        </Pl>
        <Shout t={t} a={luck} x={600} y={300} tx={880} ty={420} s={70}>
          LUCK!
        </Shout>
        <Pop t={t} a={show} x={560} y={560} s={130} c={GOLD}>
          ?
        </Pop>
        <Sun t={t} />
      </g>
    );
  }
  if (t < side + 0.25) {
    // Pihu carries the two trays in
    const v = fly(t, [[so - 0.1, 940, 560, 1.12], [side, 940, 600, 1.26]]);
    const X = 960,
      Y = 1250,
      S = 0.76;
    const lt = at('pihu_cut', X, Y, S, 165, 410),
      rt = at('pihu_cut', X, Y, S, 722, 560);
    return (
      <g>
        <Paint />
        <Pl id="kitchen" v={v}>
          <Person t={t} id="pihu_cut" x={X - mix(260, 0, pr(t, so - 0.1, so + 0.6, eo))} y={Y} s={S} mood="happy" lx={0.5} ly={0.4} seed={0.4} />
          <g transform={`translate(${-mix(260, 0, pr(t, so - 0.1, so + 0.6, eo))} 0)`}>
            <TrayP x={lt[0]} y={lt[1] - 26} S={190} k={0.32} n={3} kind="rose" seed={1} />
            <TrayP x={rt[0]} y={rt[1] - 30} S={250} k={0.32} n={4} kind="pista" seed={4} />
          </g>
          <Person t={t} id="uncle_boast" x={1640} y={1300} s={0.72} flip mood="sly" lx={0.8} ly={0.2} seed={0.6} />
        </Pl>
        <Whip t={t} a={side - 0.1} d={0.35} />
        <Sun t={t} />
      </g>
    );
  }
  // from above: the trays side by side, two cuts, two swings
  const v = fly(t, [[side + 0.25, 960, 640, 1.2], [cuts, 960, 620, 1.12], [sw1, 900, 520, 1.06], [sw2, 1020, 520, 1.06], [closes, 960, 500, 1.04], [na, 960, 520, 0.96], [LE(10) + 0.6, 960, 520, 0.94]]);
  const slide = pr(t, side + 0.2, side + 0.8, eo),
    guide = pr(t, makes - 0.1, makes + 0.3),
    c1 = pr(t, wd(10, 'two') - 0.45, wd(10, 'two') + 0.05, eio),
    c2 = pr(t, cuts - 0.25, cuts + 0.3, eio),
    r1 = pr(t, sw1 - 0.2, wd(10, 'here') + 0.1, eio),
    r2 = pr(t, sw2 - 0.2, wd(10, 'there') + 0.1, eio),
    done = pr(t, closes, closes + 0.4);
  const gapX = (1 - slide) * 160;
  const cutAt = (a: P, b: P, q: number): P => S10p(mix(a[0], b[0], q), mix(a[1], b[1], q));
  const k1 = cutAt([4, 0], [0, 3], c1),
    k2 = cutAt([4, 0], [7, 4], c2);
  const sq5 = [[0, 3], [4, 0], [7, 4], [3, 7]] as P[];
  return (
    <g>
      <Paint />
      <Place id="marble" v={v} d={0.7} />
      <Layer v={v}>
        {/* the trays the barfi came in; they slide apart once the barfi is lifted out */}
        <g opacity={1 - pr(t, makes, makes + 0.5)}>
          <Tray x={OX - gapX} y={OY - 3 * U10} n={3} u={U10} m={18} />
          <Tray x={OX + 3 * U10 + gapX} y={OY - 4 * U10} n={4} u={U10} m={18} />
        </g>
        {/* where the triangles came from, so it is plain that nothing is left behind */}
        {r1 > 0 && <path d={poly(T1)} fill="none" stroke="#b9811a" strokeWidth={4} strokeDasharray="12 10" opacity={1 - done} />}
        {r2 > 0 && <path d={poly(T2)} fill="none" stroke="#b9811a" strokeWidth={4} strokeDasharray="12 10" opacity={1 - done} />}
        {t < makes ? (
          <g>
            <g transform={`translate(${-gapX} 0)`}>
              <Part id="a10" pts={[[0, 0], [3, 0], [3, 3], [0, 3]]} />
            </g>
            <g transform={`translate(${gapX} 0)`}>
              <Part id="b10" pts={[[3, 0], [7, 0], [7, 4], [3, 4]]} />
            </g>
          </g>
        ) : (
          <g>
            <Part id="m10" pts={RM} />
            <Part id="t10a" pts={T1} pv={[0, 3]} a={-90 * r1} lift={Math.sin(Math.PI * r1)} />
            <Part id="t10b" pts={T2} pv={[7, 4]} a={90 * r2} lift={Math.sin(Math.PI * r2)} />
          </g>
        )}
        {guide > 0 && c1 < 1 && <path d={line([S10p(4, 0), S10p(0, 3)])} stroke={RED} strokeWidth={4} strokeDasharray="10 10" opacity={guide} />}
        {guide > 0 && c2 < 1 && <path d={line([S10p(4, 0), S10p(7, 4)])} stroke={RED} strokeWidth={4} strokeDasharray="10 10" opacity={guide} />}
        {c1 > 0 && c1 < 1 && <Knife x={k1[0]} y={k1[1]} a={-36.87 + 180} s={0.9} />}
        {c2 > 0 && c2 < 1 && <Knife x={k2[0]} y={k2[1]} a={53.13 + 180} s={0.9} />}
        {(() => {
          const [px, py] = S10p(4, 0);
          return <PegTop x={px} y={py} r={14} s={popIn(t, makes)} />;
        })()}
        {done > 0 && <path d={poly(sq5)} fill="none" stroke={GOLD} strokeWidth={14 + 6 * sn(t, 0.6)} strokeLinejoin="round" opacity={done} />}
        {done > 0 &&
          sq5.map((p, i) => {
            const q = sq5[(i + 1) % 4],
              [ax, ay] = S10p(p[0], p[1]),
              [bx, by] = S10p(q[0], q[1]);
            return <Count key={i} t={t} a={closes + 0.2 + i * 0.12} x={(ax + bx) / 2 + (ax + bx - 2 * 960) * 0.08} y={(ay + by) / 2 + (ay + by - 2 * 520) * 0.08} n={5} s={34} c="#d9c8ff" />;
          })}
        {sq5.map((p, i) => {
          const [x, y] = S10p(p[0], p[1]);
          return <Twinkle key={i} t={t} a={closes + 0.35} x={x} y={y} r={70} />;
        })}
        <Card t={t} a={makes} b={closes} x={960} y={OY + 80} s={52} c={RED}>
          2 cuts
        </Card>
      </Layer>
      <Stamp t={t} a={na + 0.3} x={1560} y={300} s={90} c="#4f8a1e" r={6}>
        + 0
      </Stamp>
      <Stamp t={t} a={nl + 0.3} x={1560} y={470} s={90} c={RED} r={-5}>
        − 0
      </Stamp>
      <Person t={t} id="aunty_delight" x={200} y={mix(2100, 1320, pr(t, sq - 0.2, sq + 0.3, back))} s={0.6} mood="happy" lx={0.8} seed={0.2} />
      <Person t={t} id="uncle_shock" x={1760} y={mix(2100, 1330, pr(t, sq, sq + 0.5, back))} s={0.6} mood="shock" lx={-0.8} ly={-0.3} seed={0.6} />
      <Sun t={t} o={0.6} />
    </g>
  );
};

/** a right triangle with its three squares: legs a (up) and b (along), unit u, right angle at x,y */
const TriSquares: React.FC<{x: number; y: number; a: number; b: number; u: number; ok?: number; t: number}> = ({x, y, a, b, u, ok = 0, t}) => {
  const R: P = [x, y],
    Pp: P = [x, y - a * u],
    Qp: P = [x + b * u, y];
  const o: P = [a * u, b * u].map((v, i) => (i ? -b * u : a * u)) as P; // outward from the slant: (a, -b) * u
  const H = [Pp, Qp, [Qp[0] + o[0], Qp[1] + o[1]] as P, [Pp[0] + o[0], Pp[1] + o[1]] as P];
  return (
    <g>
      <rect x={x - a * u} y={y - a * u} width={a * u} height={a * u} fill="url(#bRose)" stroke={INK} strokeWidth={4} />
      <rect x={x} y={y} width={b * u} height={b * u} fill="url(#bPista)" stroke={INK} strokeWidth={4} />
      <path d={triPath(H)} fill="url(#bGold)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={triPath([R, Pp, Qp])} fill="#fffaf0" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
      <RightMark c={R} u={[1, 0]} v={[0, -1]} s={Math.min(a, b) * u * 0.25} w={3} />
      {ok > 0 && (
        <g transform={`translate(${(H[2][0] + H[3][0]) / 2 + 30} ${(H[2][1] + H[3][1]) / 2 - 30}) scale(${ok})`}>
          <circle r={30} fill="#3fae5a" stroke="#fff" strokeWidth={5} />
          <path d="M-14 0l9 10l17 -20" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {t < 0 && null}
    </g>
  );
};

/* 11  It works for every right angled triangle. a squared plus b squared equals c squared. The world calls it the Pythagoras theorem. But it was in Baudhayana's book more than two hundred years before Pythagoras was born. */
const S11: React.FC<T> = ({t}) => {
  const works = wd(11, 'works'),
    a2 = wd(11, 'a'),
    plus = wd(11, 'plus'),
    b2 = wd(11, 'b'),
    eq = wd(11, 'equals'),
    c2 = wd(11, 'c'),
    world = wd(11, 'world'),
    pyth = wd(11, 'Pythagoras'),
    but = wd(11, 'But'),
    book = wd(11, 'book'),
    two = wd(11, 'two'),
    born = wd(11, 'born');
  if (t < world - 0.2) {
    const v = fly(t, [[L(11) - 0.35, 960, 560, 1.06], [a2 - 0.2, 960, 560, 1.0], [LE(11), 960, 560, 1.04]]);
    const drift = (t - L(11)) * 300;
    const TRI = [[2, 1], [1, 1], [1, 2.5], [3, 1.4], [2, 2], [1.2, 3], [2.6, 0.9]];
    const hero = pr(t, a2 - 0.6, a2 - 0.1, eio);
    const terms = [['a²', a2, '#ff9fc0'], ['+', plus, '#ffffff'], ['b²', b2, '#c8ee8a'], ['=', eq, '#ffffff'], ['c²', c2, GOLD]] as [string, number, string][];
    return (
      <g>
        <Paint />
        <Place id="sky" v={v} d={0.5} />
        <Layer v={v}>
          <g opacity={1 - hero}>
            {TRI.map(([a, b], i) => {
              const x = 1250 + i * 500 - drift,
                y = 560 + (i % 2 ? 120 : -60) + sn(t, 3, i * 0.3) * 20;
              return x < -500 || x > 2600 ? null : <TriSquares key={i} x={x} y={y} a={a} b={b} u={62} ok={popIn(t, L(11) + (1250 + i * 500 - 1500) / 300)} t={t} />;
            })}
          </g>
          {hero > 0 && (
            <g opacity={hero}>
              <TriSquares x={560} y={560} a={3} b={4} u={56} t={t} />
              <Txt x={540 - 1.5 * 56 - 110} y={560 - 1.5 * 56 + 20} s={64} c={RED}>
                a
              </Txt>
              <Txt x={560 + 2 * 56} y={560 + 4 * 56 + 80} s={64} c="#4f8a1e">
                b
              </Txt>
              <Txt x={560 + 2 * 56 + 40} y={560 - 1.5 * 56 - 30} s={64} c="#9a6a10">
                c
              </Txt>
            </g>
          )}
          {terms.map(([s, a, c], i) => {
            const q = popIn(t, a);
            return q > 0 ? (
              <g key={i} transform={`translate(${1120 + i * 150} ${540}) scale(${q})`}>
                {s.length > 1 && <circle r={66} fill={c} stroke={NAVY} strokeWidth={6} />}
                <text y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s.length > 1 ? 80 : 96} fill={NAVY} stroke={s.length > 1 ? 'none' : '#fff'} strokeWidth={8} paintOrder="stroke">
                  {s}
                </text>
              </g>
            ) : null;
          })}
        </Layer>
        <Card t={t} a={works} b={a2 - 0.2} x={960} y={130} s={60}>
          every right angle
        </Card>
        <Petals t={t} n={12} />
      </g>
    );
  }
  // a timeline laid out with rope on the riverbank: Baudhayana's book, then, centuries later, a cradle
  const XB = 470,
    XP = 1420,
    YL = 930;
  const v = fly(t, [[world - 0.2, XP, 760, 1.35], [pyth + 0.4, XP, 740, 1.3], [but, XP - 100, 740, 1.25], [book, XB + 40, 740, 1.3], [two - 0.2, 940, 720, 1.04], [born - 0.6, 1100, 740, 1.12], [LE(11) + 0.6, 1160, 750, 1.18]]);
  const rope = pr(t, but - 0.3, two + 0.6, eio);
  const yr = (x: number) => -800 + ((x - XB) / (XP - XB)) * 230;
  const rock = t > born - 0.6 ? sn(t, 0.9) * 10 : sn(t, 2.2) * 3;
  return (
    <g>
      <Paint />
      <Pl id="altarfield" v={v}>
        <Rope d={`M${XB} ${YL}L${mix(XB, XP, rope)} ${YL}`} w={12} />
        {[-700, -600].map((y) => {
          const x = XB + ((y + 800) / 230) * (XP - XB);
          return rope > (x - XB) / (XP - XB) ? (
            <g key={y}>
              <ellipse cx={x} cy={YL + 4} rx={22} ry={12} fill="#c9b8a0" stroke={INK} strokeWidth={3} />
              <Txt x={x} y={YL + 56} s={30} c="#7a3a12">
                {`${-y} BCE`}
              </Txt>
            </g>
          ) : null;
        })}
        <path d={`M${XB} ${YL - 70}H${mix(XB, XP, rope)}`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" opacity={pr(t, two - 0.2, two + 0.3)} />
        <PegSide x={XB} y={YL} h={110} />
        <PegSide x={XP} y={YL} h={110} />
        {/* the palm-leaf book */}
        <g transform={`translate(${XB - 10} ${YL - 150})`}>
          <Glow x={0} y={0} r={160} c="#fff2b0" o={0.4 + 0.5 * pr(t, but, book)} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={-120} y={-i * 12} width={240} height={30} rx={14} fill={i % 2 ? '#e9c98a' : '#d9b46e'} stroke={INK} strokeWidth={3} />
          ))}
          <path d="M-60 -40V30M60 -40V30" stroke="#8a3a2a" strokeWidth={5} />
          <path d="M-100 -26h80M-100 -14h60M20 -26h80" stroke="#7a4a2a" strokeWidth={3} opacity={0.6} />
        </g>
        {/* the cradle, rocking */}
        <g transform={`translate(${XP + 170} ${YL - 20}) rotate(${rock})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M-110 0Q0 70 110 0" fill="none" strokeWidth={10} stroke="#8a5a30" />
          <path d="M-90 -10H90L74 -80H-74Z" fill="url(#bWood)" />
          <path d="M-74 -80Q0 -50 74 -80" fill="#ff9fc0" />
          <g transform="translate(0 -100)">
            {[...Array(9)].map((_, i) => {
              const g = Math.PI * (0.1 + (i / 8) * 0.8);
              return <ellipse key={i} cx={-Math.cos(g) * 44} cy={-Math.sin(g) * 30} rx={13} ry={7} fill="#5f9e34" transform={`rotate(${-90 + (g * 180) / Math.PI} ${-Math.cos(g) * 44} ${-Math.sin(g) * 30})`} />;
            })}
          </g>
        </g>
        {t > born - 0.3 && <Sparks t={t} n={8} x={XP + 50} y={YL - 260} w={240} h={140} r={14} />}
        <Card t={t} a={pyth} x={XP} y={YL - 330} s={50} c={NAVY}>
          Pythagoras
        </Card>
        <Card t={t} a={pyth + 0.4} x={XP} y={YL - 250} s={36} c={NAVY}>
          born c. 570 BCE
        </Card>
        <Card t={t} a={book - 0.3} x={XB} y={YL - 330} s={50} c="#7a3a12" bg="#ffe9c8">
          Baudhayana
        </Card>
        <Card t={t} a={book} x={XB} y={YL - 250} s={36} c="#7a3a12" bg="#ffe9c8">
          c. 800 BCE
        </Card>
        <Card t={t} a={two} x={(XB + XP) / 2} y={YL - 130} s={56} c="#9a6a10">
          200+ years
        </Card>
        {yr(XB) > 0 && null}
      </Pl>
      <Card t={t} a={world} b={but} x={960} y={130} s={66} c={PURPLE}>
        "Pythagoras theorem"
      </Card>
      <Motes t={t} n={20} c="#fff4c8" />
    </g>
  );
};

/* 12  And it needs that right angle. Close the corner a little, and the slant is too short. Open it, and the slant is too long. So builders use it backwards. A rope of three, four and five makes a perfect corner. */
const S12: React.FC<T> = ({t}) => {
  const needs = wd(12, 'needs'),
    right = wd(12, 'right'),
    close = wd(12, 'Close'),
    short = wd(12, 'short'),
    open = wd(12, 'Open'),
    long = wd(12, 'long'),
    so = wd(12, 'So'),
    rope = wd(12, 'rope'),
    three = wd(12, 'three'),
    four = wd(12, 'four'),
    five = wd(12, 'five'),
    perf = wd(12, 'perfect'),
    corner = wd(12, 'corner', 2);
  if (t < so - 0.2) {
    const U = 110,
      C: P = [800, 800],
      th = kf(t, [[L(12), 90], [close, 90], [close + 0.9, 68], [open, 68], [open + 1.0, 114], [so - 0.4, 114]]);
    const g = (th * Math.PI) / 180;
    const Pp: P = [C[0], C[1] - 3 * U],
      Qp: P = [C[0] + 4 * U * Math.sin(g), C[1] - 4 * U * Math.cos(g)];
    const d = Math.hypot(Qp[0] - Pp[0], Qp[1] - Pp[1]),
      ux = (Qp[0] - Pp[0]) / d,
      uy = (Qp[1] - Pp[1]) / d;
    const end: P = [Pp[0] + ux * 5 * U, Pp[1] + uy * 5 * U];
    const v = fly(t, [[L(12) - 0.35, 960, 600, 1.12], [right, 980, 580, 1.18], [close, 1000, 560, 1.1], [open + 0.5, 1040, 560, 1.04], [so, 1040, 560, 1.02]]);
    const exact = cl(1 - Math.abs(th - 90) / 3);
    const val = d / U;
    const nx = -uy,
      ny = ux;
    return (
      <g>
        <Paint />
        <Place id="floor" v={v} d={0.7} />
        <Layer v={v}>
          {/* the slant drawn on the floor in chalk */}
          <path d={line([Pp, Qp])} stroke="#ffffff" strokeWidth={8} strokeDasharray="20 12" opacity={0.85} />
          {/* the rod that is exactly 5 long, lying along the slant */}
          <g transform={`translate(${nx * 34} ${ny * 34})`}>
            <path d={line([Pp, end])} stroke={INK} strokeWidth={30} strokeLinecap="round" />
            <path d={line([Pp, end])} stroke={GOLD} strokeWidth={20} strokeLinecap="round" />
            {[1, 2, 3, 4].map((i) => (
              <circle key={i} cx={Pp[0] + ux * i * U} cy={Pp[1] + uy * i * U} r={5} fill={INK} />
            ))}
            {val < 4.97 && <path d={line([Qp, end])} stroke={RED} strokeWidth={22} strokeLinecap="round" opacity={0.9} />}
            {val > 5.03 && <path d={line([end, Qp])} stroke={RED} strokeWidth={8} strokeDasharray="10 10" strokeLinecap="round" />}
          </g>
          <Ruler a={[C[0] - 30, C[1]]} b={[Pp[0] - 30, Pp[1]]} o={1} />
          <g transform={`rotate(${th - 90} ${C[0]} ${C[1]})`}>
            <Ruler a={[C[0], C[1] + 30]} b={[C[0] + 4 * U, C[1] + 30]} o={1} flip />
          </g>
          <RightMark c={C} u={[0, -1]} v={[Math.sin(g), -Math.cos(g)]} s={46} o={exact} col="#3fae5a" />
          <circle cx={C[0]} cy={C[1]} r={26} fill="url(#bGold)" stroke={INK} strokeWidth={4} />
          <circle cx={C[0]} cy={C[1]} r={8} fill={INK} />
          <Txt x={C[0] - 90} y={C[1] - 1.5 * U} s={52} c={RED}>
            3
          </Txt>
          <g transform={`rotate(${th - 90} ${C[0]} ${C[1]})`}>
            <Txt x={C[0] + 2 * U} y={C[1] + 110} s={52} c="#4f8a1e">
              4
            </Txt>
          </g>
          <g transform={`translate(${(Pp[0] + Qp[0]) / 2 - nx * 70} ${(Pp[1] + Qp[1]) / 2 - ny * 70})`}>
            <circle r={52} fill={exact > 0.5 ? '#3fae5a' : val < 5 ? '#ff9fc0' : '#d9c8ff'} stroke={NAVY} strokeWidth={5} />
            <text y={16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY}>
              {val.toFixed(1)}
            </text>
          </g>
          <Twinkle t={t} a={right} x={C[0]} y={C[1]} r={90} n={8} />
          <Txt x={C[0] + 4 * U * Math.sin(g) * 0.5 + 60} y={C[1] - 4 * U * Math.cos(g) * 0.5 - 60} s={46} c={NAVY} o={1 - exact}>
            {`${Math.round(th)}°`}
          </Txt>
        </Layer>
        <Stamp t={t} a={short - 0.2} b={open} x={1520} y={260} s={84} c={RED}>
          too short
        </Stamp>
        <Stamp t={t} a={long - 0.2} b={so} x={1520} y={260} s={84} c={PURPLE} r={6}>
          too long
        </Stamp>
        <Card t={t} a={needs} b={close} x={1500} y={240} s={60} c="#2f8a4a">
          90°
        </Card>
      </g>
    );
  }
  // the rope of twelve knots pulled tight round three pegs, in perspective on the riverbank
  const v = fly(t, [[so - 0.2, 940, 760, 1.15], [rope, 940, 860, 1.3], [five + 0.3, 930, 860, 1.32], [LE(12) + 0.6, 930, 850, 1.38]]);
  const G = (x: number, z: number): P => {
    const f = 900 / (900 + z);
    return [960 + (x - 960) * f, 560 + 560 * f];
  };
  const u = 150,
    R: P = [640, 200],
    A: P = [640, 200 + 3 * u],
    B: P = [640 + 4 * u, 200];
  const taut = (k: number): P => {
    // k units round the loop: R to A (3), A to B (5), B back to R (4)
    if (k <= 3) return [R[0], R[1] + k * u];
    if (k <= 8) return [mix(A[0], B[0], (k - 3) / 5), mix(A[1], B[1], (k - 3) / 5)];
    return [mix(B[0], R[0], (k - 8) / 4), R[1]];
  };
  const loose = (k: number): P => {
    const g = (k / 12) * Math.PI * 2;
    return [930 + Math.cos(g) * 280 + Math.sin(g * 3) * 40, 400 + Math.sin(g) * 200];
  };
  const pA = pr(t, three - 0.2, three + 0.3, eio),
    pB = pr(t, four - 0.2, four + 0.3, eio),
    pC = pr(t, five - 0.2, five + 0.3, eio);
  const side = (k: number) => (k <= 3 ? pA : k <= 8 ? pC : pB);
  // a knot belongs to two sides at a corner: it is tight once either side is
  const pk = (k: number) => (k === 0 || k === 12 ? Math.max(pA, pB) : k === 3 ? Math.max(pA, pC) : k === 8 ? Math.max(pC, pB) : side(k));
  const knots = [...Array(12)].map((_, k) => {
    const q = pk(k),
      a = loose(k),
      b = taut(k);
    return G(mix(a[0], b[0], q), mix(a[1], b[1], q));
  });
  const ropeD = 'M' + [...knots, knots[0]].map((p) => `${p[0].toFixed(1)} ${(p[1] - 6).toFixed(1)}`).join('L');
  const [rx, ry] = G(R[0], R[1]),
    [ax, ay] = G(A[0], A[1]),
    [bx, by] = G(B[0], B[1]);
  const okc = pr(t, perf, perf + 0.3, back);
  return (
    <g>
      <Paint />
      <Pl id="altarfield" v={v}>
        <Rope d={ropeD} w={11} />
        {knots.map((p, k) => (
          <circle key={k} cx={p[0]} cy={p[1] - 6} r={11} fill="#8a5a30" stroke={INK} strokeWidth={3} />
        ))}
        <PegSide x={rx} y={ry} h={80} s={popIn(t, rope - 0.3)} />
        <PegSide x={ax} y={ay} h={60} s={popIn(t, three)} />
        <PegSide x={bx} y={by} h={76} s={popIn(t, four)} />
        <Card t={t} a={three} x={rx - 80} y={(ry + ay) / 2} s={46} c={RED}>
          3
        </Card>
        <Card t={t} a={four} x={(rx + bx) / 2} y={ry + 64} s={46} c="#4f8a1e">
          4
        </Card>
        <Card t={t} a={five} x={(ax + bx) / 2 + 60} y={(ay + by) / 2 - 40} s={46} c={PURPLE}>
          5
        </Card>
        {okc > 0 && (
          <g opacity={okc}>
            <path d={`M${G(R[0], R[1] + 40)[0]} ${G(R[0], R[1] + 40)[1]}L${G(R[0] + 40, R[1] + 40)[0]} ${G(R[0] + 40, R[1] + 40)[1]}L${G(R[0] + 40, R[1])[0]} ${G(R[0] + 40, R[1])[1]}`} fill="#3fae5a" fillOpacity={0.3} stroke="#3fae5a" strokeWidth={6} />
          </g>
        )}
        {/* a wall corner, built along the two short sides */}
        {[...Array(7)].map((_, i) => {
          const q = pr(t, corner - 0.2 + i * 0.07, corner + 0.1 + i * 0.07, back);
          if (q <= 0) return null;
          const [x, y] = i < 3 ? G(R[0] - 30, R[1] + (i + 0.5) * u) : G(R[0] + (i - 3 + 0.5) * u, R[1] - 30);
          return <Brick key={i} x={x} y={y - 18 - (1 - q) * 100} w={i < 3 ? 46 : 96} h={36} />;
        })}
        <Twinkle t={t} a={perf} x={rx} y={ry} r={110} n={8} />
        <Person t={t} id="pihu_point" x={330} y={1240} s={0.66} mood={t > perf ? 'happy' : 'calm'} lx={0.8} ly={0.4} seed={0.4} o={1} />
      </Pl>
      <Pop t={t} a={so} b={rope} x={960} y={160} s={70} c="#ffffff" edge="#7a3a12">
        builders' trick
      </Pop>
      <Motes t={t} n={20} c="#fff4c8" />
    </g>
  );
};

/** the wedding cart that carries the great tray */
const Cart: React.FC<{x: number; y: number; t: number; roll: number; veil: number; fill?: (i: number, j: number) => number; glow?: number; corners?: number}> = ({x, y, t, roll, veil, fill, glow = 0, corners = 0}) => (
  <g>
    <ellipse cx={x} cy={y + 150} rx={330} ry={30} fill="#6a3a5a" opacity={0.25} />
    {[-210, 210].map((d) => (
      <g key={d} transform={`translate(${x + d} ${y + 110}) rotate(${(roll * 180) / Math.PI})`}>
        <circle r={42} fill="url(#bGold)" stroke={INK} strokeWidth={5} />
        {[0, 60, 120].map((a) => (
          <path key={a} d="M-38 0H38" stroke={INK} strokeWidth={4} transform={`rotate(${a})`} />
        ))}
      </g>
    ))}
    <path d={`M${x - 290} ${y + 20}H${x + 290}L${x + 260} ${y + 100}H${x - 260}Z`} fill="#c6283f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[...Array(12)].map((_, i) => (
      <circle key={i} cx={x - 260 + i * 47} cy={y + 64 + Math.sin(i * 0.9) * 10} r={13} fill={i % 2 ? '#ff9f1c' : '#ffd23a'} stroke="#b85a2a" strokeWidth={2} />
    ))}
    <TrayP x={x} y={y - 10} S={420} k={0.34} n={5} rim="gold" glow={glow} />
    {fill && (
      <g transform={`translate(${x} ${y - 10}) scale(1 0.34) translate(${-210} ${-210})`}>
        {[...Array(25)].map((_, q) => {
          const i = q % 5,
            j = Math.floor(q / 5),
            s = fill(i, j),
            c = (i === 0 || i === 4) && (j === 0 || j === 4);
          return s > 0 ? <Barfi key={q} x={(i + 0.5) * 84} y={(j + 0.5) * 84} w={76} kind={i < 3 && j < 3 ? 'rose' : 'pista'} seed={q * 1.7} s={s} glow={c ? corners * (0.6 + 0.4 * sn(t, 0.5)) : 0} /> : null;
        })}
      </g>
    )}
    {veil < 1 && (
      <g transform={`translate(${x} ${y - 40 - veil * 700}) rotate(${veil * 30})`} opacity={1 - veil}>
        <path d={`M-250 40Q${-120} ${-120 + sn(t, 1.3) * 10} 0 -140Q120 ${-120 + sn(t, 1.1) * 10} 250 40Q0 70 -250 40Z`} fill="#e8304f" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-250 40Q0 70 250 40" stroke={GOLD} strokeWidth={14} fill="none" />
        {[-160, -60, 40, 140].map((d) => (
          <circle key={d} cx={d} cy={-40 + Math.abs(d) * 0.25} r={9} fill={GOLD} />
        ))}
      </g>
    )}
  </g>
);

/* 13  So there was one tray at the wedding. Five by five. Both families put in every piece they had, and not a crumb was missing. */
const S13: React.FC<T> = ({t}) => {
  const tray = wd(13, 'tray'),
    wed = wd(13, 'wedding'),
    five = wd(13, 'Five'),
    both = wd(13, 'Both'),
    every = wd(13, 'every'),
    not = wd(13, 'not'),
    miss = wd(13, 'missing');
  const arrive = pr(t, L(13) - 0.3, wed + 0.4, eo),
    cx = mix(2350, 960, arrive),
    roll = -(cx - 960) / 42;
  const veil = pr(t, five - 0.1, five + 0.8, ei);
  // nine rose pieces fill the corner block, sixteen pistachio pieces the L round it
  const order: [number, number][] = [];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) order.push([i, j]);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) if (!(i < 3 && j < 3)) order.push([i, j]);
  const when = (i: number, j: number) => {
    const k = order.findIndex(([a, b]) => a === i && b === j);
    return k < 9 ? both + 0.3 + k * 0.1 : every - 0.2 + (k - 9) * 0.08;
  };
  const fill = (i: number, j: number) => pr(t, when(i, j) + 0.3, when(i, j) + 0.45, back);
  const v = fly(t, [[L(13) - 0.35, 960, 600, 1.04], [wed + 0.5, 960, 620, 1.1], [five + 0.4, 960, 680, 1.16], [both, 960, 700, 1.26], [not, 960, 710, 1.3], [LE(13) + 0.6, 960, 700, 1.28]]);
  const Y = 880;
  const bow = (a: number) => kf(t, [[wed - 0.2, 0], [wed + 0.3, a], [five + 0.3, a], [five + 0.8, 0]]);
  return (
    <g>
      <Paint />
      <Pl id="tent" v={v}>
        <Foot x={400} y={1010} w={150} />
        <Person t={t} id="aunty_delight" x={400} y={1012} s={0.52} mood="happy" lx={0.8} ly={0.3} seed={0.2} a={bow(8)} />
        <Foot x={1540} y={1010} w={160} />
        <Person t={t} id="uncle_boast" x={1540} y={1012} s={0.52} mood="happy" lx={-0.8} ly={0.3} seed={0.6} a={bow(-8)} />
        <Cart x={cx} y={Y} t={t} roll={roll} veil={veil} fill={fill} glow={t > miss ? 0.7 : 0} />
        {/* pieces flying in: rose from Aunty's side, pistachio from Uncle's */}
        {order.map(([i, j], k) => {
          const a = when(i, j),
            p = pr(t, a, a + 0.35, lin);
          if (p <= 0 || p >= 1) return null;
          const to: P = [cx - 210 + (i + 0.5) * 84, Y - 10 - 210 * 0.34 + (j + 0.5) * 84 * 0.34];
          const from: P = k < 9 ? [520, 640] : [1420, 620];
          const [x, y] = arc(from, to, 160, p);
          return <Barfi key={k} x={x} y={y} w={52} kind={k < 9 ? 'rose' : 'pista'} a={p * 360} seed={k} />;
        })}
        {(() => {
          const q = pr(t, not - 0.3, miss + 0.2, eio);
          if (q <= 0 || q >= 1) return null;
          const mx = mix(cx - 220, cx + 220, q);
          return (
            <g transform={`translate(${mx} ${Y - 40 + Math.sin(q * Math.PI * 3) * 20})`}>
              <circle r={56} fill="#e8f6ff" fillOpacity={0.5} stroke={INK} strokeWidth={10} />
              <circle r={56} fill="none" stroke="url(#bGold)" strokeWidth={6} />
              <path d="M40 40L90 90" stroke={INK} strokeWidth={22} strokeLinecap="round" />
              <path d="M40 40L90 90" stroke={PURPLE} strokeWidth={14} strokeLinecap="round" />
            </g>
          );
        })()}
        <Twinkle t={t} a={miss} x={cx} y={Y - 20} r={220} n={10} />
        <Card t={t} a={five} x={cx} y={Y - 260} s={62} c="#9a6a10">
          5 × 5
        </Card>
      </Pl>
      <Petals t={t} n={22} />
      <Sun t={t} o={0.6} />
    </g>
  );
};

/** a stopwatch whose hand sweeps once in a minute (here, much faster) */
const Watch: React.FC<{x: number; y: number; s: number; a: number; t: number}> = ({x, y, s, a, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 0.25) * 3})`} stroke={INK} strokeWidth={5}>
    <rect x={-18} y={-128} width={36} height={30} rx={6} fill="url(#bGold)" />
    <circle r={110} fill="url(#bGold)" />
    <circle r={90} fill="#fffaf0" />
    {[...Array(12)].map((_, i) => (
      <path key={i} d="M0 -80V-68" transform={`rotate(${i * 30})`} strokeWidth={i % 3 ? 3 : 6} />
    ))}
    <path d={`M0 0L0 -72`} transform={`rotate(${a})`} stroke={RED} strokeWidth={7} strokeLinecap="round" />
    <circle r={9} fill={RED} />
  </g>
);

/* 14  The fight about barfi was finally over. It was replaced, in under a minute, by a fight about who gets the corner piece. */
const S14: React.FC<T> = ({t}) => {
  const over = wd(14, 'over'),
    fin = wd(14, 'finally'),
    rep = wd(14, 'replaced'),
    under = wd(14, 'under'),
    min = wd(14, 'minute'),
    who = wd(14, 'who'),
    corner = wd(14, 'corner'),
    piece = wd(14, 'piece');
  const Y = 880;
  const v = fly(t, [[L(14) - 0.35, 960, 620, 1.3], [over, 960, 610, 1.18], [rep, 960, 620, 1.12], [min, 960, 680, 1.24], [who, 960, 680, 1.26], [piece + 0.6, 960, 660, 1.15], [LE(14) + 3, 960, 640, 1.1], [LE(14) + 7, 960, 630, 1.08]]);
  const day = t > fin ? 12 : 11,
    tear = t > fin - 0.3 && t < fin + 0.4 ? pr(t, fin - 0.3, fin + 0.4, lin) : 0;
  const fight = t > who - 0.2;
  const grab = pr(t, piece + 0.8, piece + 1.6, eio);
  const spoons = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => {
    const q = pr(t, who + i * 0.18, who + 0.35 + i * 0.18, back);
    const tx = 960 + sx * 168,
      ty = Y - 10 + sy * 68;
    return {q, tx, ty, sx, sy, i};
  });
  return (
    <g>
      <Paint />
      <Pl id="tent" v={v}>
        <Calendar x={830} y={430} s={0.5} day={day} tear={tear > 0 ? tear : 0} t={t} />
        <Foot x={430} y={1010} w={150} />
        {fight ? (
          <Person t={t} id="aunty_cross" x={430} y={1012} s={0.55} mood={t > piece + 0.9 ? 'shock' : t > corner ? 'shout' : 'sour'} lx={0.8} ly={0.4} seed={0.2} a={sn(t, 0.5) * 2} />
        ) : (
          <Person t={t} id="aunty_delight" x={430} y={1012} s={0.55} mood="happy" lx={0.8} ly={0.2} seed={0.2} />
        )}
        <Foot x={1500} y={1010} w={160} />
        {fight && t < piece + 0.8 ? (
          <Person t={t} id="uncle_boast" x={1500} y={1012} s={0.55} mood="shout" lx={-0.8} ly={0.4} seed={0.6} a={sn(t, 0.45) * 2} />
        ) : fight ? (
          <Person t={t} id="uncle_shock" x={1500} y={1012} s={0.55} mood="shock" lx={-0.6} ly={0.4} seed={0.6} />
        ) : (
          <Person t={t} id="uncle_boast" x={1500} y={1012} s={0.55} mood="happy" lx={-0.8} ly={0.2} seed={0.6} />
        )}
        {/* Pihu slips in behind the cart, and leaves with a corner piece */}
        {grab > 0 && (
          <g>
            <Person t={t} id="pihu_cut" x={mix(1120, 960, grab)} y={1000} s={0.56} mood="sly" lx={0.6} ly={0.2} seed={0.4} o={pr(t, piece + 0.8, piece + 1.1)} />
            {(() => {
              const [hx, hy] = at('pihu_cut', mix(1120, 960, grab), 1000, 0.56, 722, 556);
              return <Barfi x={hx} y={hy - 18} w={46} kind="pista" seed={4} glow={0.4 + 0.3 * sn(t, 0.6)} />;
            })()}
          </g>
        )}
        <Cart x={960} y={Y} t={t} roll={0} veil={1} fill={(i, j) => (grab > 0.6 && i === 4 && j === 4 ? 0 : 1)} corners={pr(t, under, min)} />
        {spoons.map(({q, tx, ty, sx, sy, i}) =>
          q > 0 ? <Spoon key={i} x={mix(tx + sx * 700, tx, q) + Math.sin(t * 40 + i) * 4 * q} y={mix(ty + sy * 160 - 200, ty, q)} a={sx > 0 ? 180 - sy * 15 : sy * 15} s={0.62} /> : null,
        )}
        {spoons.map(({tx, ty, i}) => <Twinkle key={'c' + i} t={t} a={who + 0.35 + i * 0.18} x={tx} y={ty} r={50} n={5} />)}
        <Shout t={t} a={corner - 0.1} b={piece + 1.2} x={680} y={320} tx={520} ty={420} s={52}>
          MINE!
        </Shout>
        <Shout t={t} a={corner + 0.15} b={piece + 1.2} x={1240} y={300} tx={1410} ty={400} s={52}>
          MINE!
        </Shout>
        <Confetti t={t} a={over} x={960} y={560} n={90} v={1500} life={3.2} />
        <Watch x={1130} y={330} s={0.8 * popIn(t, rep) * (1 - pr(t, corner - 0.4, corner - 0.1))} a={pr(t, under - 0.2, min + 0.2, lin) * 354} t={t} />
      </Pl>
      <Petals t={t} n={26} />
      <Sun t={t} o={0.7} />
      <Ending t={t} a={LE(14) + 1.2} />
    </g>
  );
};
/** the last card: small, at the top, so the wedding stays alive below it */
const Ending: React.FC<{t: number; a: number}> = ({t, a}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.6, eo);
  const rows = ['square on 3 + square on 4 = square on 5', 'a² + b² = c²  (only with a right angle)', 'Baudhayana wrote it down, c. 800 BCE'];
  return (
    <g opacity={p} transform={`translate(0 ${(1 - p) * -40})`}>
      <rect x={580} y={40} width={760} height={200} rx={26} fill="#5a2a4a" opacity={0.2} transform="translate(8 10)" />
      <rect x={580} y={40} width={760} height={200} rx={26} fill="#fffaf0" stroke="#b9811a" strokeWidth={6} />
      {rows.map((r, i) => {
        const q = pr(t, a + 0.4 + i * 0.35, a + 0.8 + i * 0.35, eo);
        return (
          <g key={i} opacity={q}>
            <circle cx={622} cy={88 + i * 54} r={17} fill={[ROSE_, '#c8ee8a', GOLD][i]} stroke={NAVY} strokeWidth={3} />
            <text x={652} y={99 + i * 54} fontFamily={fontFamily} fontWeight={800} fontSize={30} fill={NAVY}>
              {r}
            </text>
          </g>
        );
      })}
    </g>
  );
};
const ROSE_ = '#ff9fc0';

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffd23a', 960, 470]},
  {C: S2, from: ['#a9cf6a', 1300, 560]},
  {C: S3, k: 'zoom'},
  {C: S4, from: ['#ff9fc0', 960, 540]},
  {C: S5, from: ['#ffe2a0', 960, 640]},
  {C: S6, k: 'dis'},
  {C: S7, from: ['#ff9fc0', 960, 540]},
  {C: S8, k: 'dis'},
  {C: S9, k: 'dis'},
  {C: S10, from: ['#ffd23a', 960, 500]},
  {C: S11, from: ['#ffe9a8', 960, 540]},
  {C: S12, from: ['#a9cf6a', 960, 600]},
  {C: S13, from: ['#ff9fc0', 960, 600]},
  {C: S14, k: 'dis'},
];
void [Confetti, Spoon, Notes, Brick, eo, back, lin, Spark, Glow];
