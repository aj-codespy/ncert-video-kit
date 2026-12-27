// "What If the Frogs Went Silent?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Glow, L, LE, Layer, Lit, Motes, Place, Rays, Recap, Roll, Shimmer, Sparks, Txt, back, cl, ei, eio, eo, fly, knock, mix, pr, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Bag, Bird, Boy, Calendar, Clock, Cook, Curtains, Dome, DryLeaf, Eagle, Frog, Germ, Glide, Grass, Hopper, Lily, Loose, LotusHat, Lotus, Loud, Meter, Moth, Mouse, NAVY, Near, Note, Paint, Plate, Puff, Rabbit, Rice, Rings, Say, Shroom, Slither, Snake, Sprayer, Stamp, Sugar, Table, Thread, Truck, Way, Wish, bend, croak, during, lin, on, pin, popIn, type Curve} from './cast';

type T = {t: number};

/* a round window that opens on another place; p > 1 never happens, p = 1 fills the screen */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={40 * (1 - p) + 10} />
    </g>
  );

/* ---- the bedroom. Everything in it is pinned to the painting ---- */
const BEDX = 1490,
  BEDY = 925,
  GH = 620;
const Room: React.FC<{t: number; v: View; lift: number; shake?: number; children?: any; front?: any}> = ({t, v, lift, shake = 0, children, front}) => (
  <g>
    <Place id="bedroom" v={v} d={1}>
      <g style={{mixBlendMode: 'screen'}}>
        {[0, 1, 2].map((i) => (
          <polygon key={i} points={`${760 + i * 130},120 ${860 + i * 130},120 ${1180 + i * 260 + sn(t, 7, i * 0.3) * 40},1100 ${900 + i * 240 + sn(t, 7, i * 0.3) * 40},1100`} fill="#fff0b8" opacity={0.13 + 0.05 * sn(t, 3.3, i * 0.3)} />
        ))}
      </g>
      <Curtains t={t} lift={lift} />
      <Clock t={t} x={1150} y={716} s={0.92} shake={shake} />
      {children}
    </Place>
    <Motes t={t} n={24} c="#fff3c4" o={0.7} r={3.6} />
    {front}
  </g>
);
/* the front of the light quilt he sleeps under */
const Quilt: React.FC<{t: number; up?: number; x?: number}> = ({t, up = 0, x = 1330}) => (
  <g transform={`translate(${x} ${BEDY - up * 0.5})`} stroke="#8a5a44" strokeWidth={5} strokeLinejoin="round">
    <path d={`M-250 34Q-262 -60 -190 ${-104 - up * 0.5}Q-90 ${-168 - up} 40 ${-160 - up + sn(t, 3) * 5}Q104 -150 118 -92Q134 -20 116 36Q-60 66 -250 34Z`} fill="#fff" />
    <path d={`M40 ${-160 - up + sn(t, 3) * 5}Q104 -150 118 -92Q134 -20 116 36L74 41Q92 -30 78 -86Q64 -142 -2 ${-161 - up}Z`} fill="#ffb9cf" />
    {[[-190, -40], [-120, -84], [-60, -20], [-10, -96], [30, -30], [-140, 12]].map(([a, b], i) => (
      <path key={i} d={`M${a} ${b - 14}q-13 -10 -14 3q1 8 14 16q13 -8 14 -16q-1 -13 -14 -3Z`} fill="#ffd0de" stroke="none" />
    ))}
  </g>
);
const Zed: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.45 + i / 3) % 1;
      return (
        <Txt key={i} x={x + q * 60 + sn(q, 0.7) * 10} y={y - q * 130} s={28 + q * 34} c="#7b95e0" o={Math.sin(q * Math.PI)}>
          z
        </Txt>
      );
    })}
  </g>
);

/* ---- the frog's leaf, close up ---- */
const FX = 960,
  FY = 905;
const Leaf: React.FC<{t: number; v: View; children?: any; lift?: number; pale?: number; back?: any}> = ({t, v, children, lift = 0, pale = 0, back: bk}) => (
  <g>
    <Place id="pond" v={{...v, cx: v.cx + 120, cy: v.cy + 150, z: 1.16 + (v.z - 1) * 0.6}} d={1}>
      <Shimmer t={t} y0={520} y1={900} x0={650} x1={1800} n={40} c="#ffffff" o={0.7} />
    </Place>
    <rect width={1920} height={1080} fill="#eef3fb" opacity={pale} />
    <Layer v={v}>
      {bk}
      <Rings t={t} x={FX} y={930} r={560} o={0.85 * (1 - pale * 2)} />
      <Lily t={t} x={FX} y={930} s={2.7} lift={lift} />
      {children}
    </Layer>
  </g>
);
/* the pond from far away: a very small frog on the big painted leaf */
const LX = 1312,
  LY = 962;
const Pond: React.FC<{t: number; v: View; children?: any; pale?: number; calm?: boolean}> = ({t, v, children, pale = 0, calm}) => (
  <g>
    <Place id="pond" v={v} d={1}>
      <Shimmer t={t} y0={500} y1={960} x0={620} x1={1880} n={56} c="#ffffff" o={0.75} />
      <Clouds t={t} y={130} n={3} c="#ffffff" o={0.5} v={calm ? 0 : 22} s={0.8} />
      {pale > 0 && <rect x={-200} y={-200} width={2400} height={1500} fill="#eef3fb" opacity={pale} />}
      {children}
    </Place>
  </g>
);

/* 0  At five in the morning, a frog is shouting under your window ... Who would miss a frog? */
const S0: React.FC<T> = ({t}) => {
  const w = (q: string, n = 1) => wd(0, q, n),
    CR = [w('five'), w('morning,'), w('frog'), w('shouting'), w('window.'), w('only'), w('sleep.'), w('you'), w('make') + 0.1, w('more')],
    k = croak(t, CR),
    dive = w('morning,') + 0.35,
    pondA = w('a'),
    hero = w('shouting') - 0.12,
    back1 = w('window.') + 0.45,
    wish = w('So') - 0.05,
    go = w('No'),
    over = go + 0.42,
    gone = w('once,'),
    hush = w('silence.'),
    end = w('Who') - 0.15;
  const shot = t < pondA ? 0 : t < hero ? 1 : t < back1 ? 2 : t < wish ? 3 : t < over ? 4 : t < end ? 5 : 6;
  const lift = Math.min(1, k * 1.1);
  if (shot === 0 || shot === 1) {
    const v = knock(fly(t, [[0, 1500, 790, 1.55], [CR[0], 1480, 780, 1.5], [CR[0] + 0.5, 960, 540, 1.03], [dive, 960, 520, 1.06], [pondA + 0.2, 960, 420, 2.6]]), t, CR[0], 20),
      [ix, iy] = pin(v, 1, 960, 420),
      p = pr(t, dive + 0.25, pondA + 0.05, ei),
      pv = knock(fly(t, [[dive, 1312, 800, 1.5], [pondA + 0.25, 1100, 600, 1.12], [hero, 1160, 640, 1.2]]), t, CR[2], 16);
    return (
      <g>
        <Paint />
        {p < 1 && (
          <Room t={t} v={v} lift={lift} shake={k}>
            <Boy t={t} id="sleep" flip x={BEDX} y={BEDY - k * 34} gh={GH} mood={t > CR[0] + 0.08 ? 'shock' : 'calm'} shut={t > CR[0] + 0.08 ? 0 : 1} a={k * -2} />
            <Quilt t={t} up={k * 70} />
            {t < CR[0] && <Zed t={t} x={1700} y={660} />}
            <Loud t={t} at={[CR[0], CR[1]]} x={960} y={640} r={900} />
          </Room>
        )}
        <Iris id="i0a" x={ix} y={iy} p={p}>
          <Pond t={t} v={pv}>
            <Rings t={t} x={LX} y={LY + 6} r={210} />
            <Frog t={t} x={LX} y={LY} s={0.5} throat={k} feel={k > 0.2 ? 'shut' : 'calm'} />
            <Loud t={t} at={CR} x={LX} y={LY - 60} r={1500} w={26} life={1.1} />
          </Pond>
        </Iris>
      </g>
    );
  }
  if (shot === 2) {
    const v = knock(knock(fly(t, [[hero, 960, 720, 1.5], [hero + 0.35, 960, 600, 1.12], [back1, 960, 590, 1.18]]), t, CR[3], 26, 0.6), t, CR[4], 26, 0.6);
    return (
      <g>
        <Paint />
        <Leaf t={t} v={v} back={<Loud t={t} at={CR} x={FX} y={FY - 300} r={1300} w={34} />}>
          <Frog t={t} x={FX} y={FY} s={2.35} throat={k} feel={k > 0.15 ? 'shut' : 'joy'} />
        </Leaf>
        <Say t={t} a={CR[3] + 0.04} b={back1} x={380} y={230} s={150} c="#2f9a46" r={-9}>
          CROAK!
        </Say>
        <Say t={t} a={CR[4] + 0.04} b={back1 + 0.2} x={1460} y={215} s={160} c="#e0387a" r={8}>
          CROAK!
        </Say>
      </g>
    );
  }
  if (shot === 3 || shot === 4) {
    const v = shot === 3 ? knock(knock(fly(t, [[back1, 1420, 700, 1.32], [wish, 1390, 680, 1.45]]), t, CR[5], 18), t, CR[6], 18) : fly(t, [[wish, 760, 560, 1.12], [go - 0.1, 760, 480, 1.42], [over, 900, 440, 1.55]]);
    return (
      <g>
        <Paint />
        <Room t={t} v={v} lift={lift} shake={k}>
          {shot === 3 ? (
            <g>
              <Boy t={t} id="grumpy" flip x={1450} y={BEDY + 16 - k * 40} gh={GH + 60} mood="worry" lx={0.7} ly={0.2} a={k * 3} />
            </g>
          ) : (
            <g>
              <Boy t={t} id="wish" x={590} y={1012} gh={GH + 40} mood={t > go ? 'happy2' : k > 0.5 ? 'worry' : 'calm'} shut={t > w('wish.') - 0.2 && t < go ? 1 : 0} lx={0.6} ly={-0.6} />
              <Glow x={672} y={600} r={170 * pr(t, w('make'), go)} c="#fff3a8" />
              {t > w('make') && <Sparks t={t} n={12} x={580} y={480} w={200} h={220} r={24} c="#fff" />}
              <Wish t={t} a={go - 0.1} b={go + 0.6} c={[[680, 600], [800, 260], [1010, 430]]} />
            </g>
          )}
          <Loud t={t} at={CR} x={960} y={640} r={1000} />
        </Room>
      </g>
    );
  }
  if (shot === 5) {
    const ta = Math.min(t, hush),
      land = pr(t, gone + 0.05, hush - 0.05, lin),
      wide = pr(t, hush - 0.15, hush, lin),
      v = fly(t, [[over, 960, 620, 1.1], [gone, 960, 600, 1.2], [hush, 960, 610, 1.1]], t < hush ? 1 : 0.2),
      f = 1 - pr(t, gone, gone + 0.22),
      swirl = pr(t, over + 0.35, gone, lin);
    if (wide >= 1)
      return (
        <g>
          <Paint />
          <Pond t={hush} v={fly(t, [[hush, 1250, 760, 1.5], [end + 0.4, 1060, 600, 1.12]], 0)} pale={0.26} calm>
            <Frog t={hush} x={LX} y={LY} s={0.5} fill={0} dots={0.95 - 0.5 * pr(t, hush + 0.3, end + 0.3)} hat={false} />
            <LotusHat x={LX + 58} y={LY + 8} a={64} s={0.55} />
          </Pond>
        </g>
      );
    return (
      <g>
        <Paint />
        <Leaf t={ta} v={v} pale={0.2 * pr(t, gone, hush)}>
          <Frog t={ta} x={FX} y={FY} s={2.35} throat={t < gone ? Math.max(k, 0.55 * pr(t, w('frogs.'), w('frogs.') + 0.3) * (1 - pr(t, gone - 0.5, gone - 0.2))) : 0} feel={t > over + 0.4 ? 'wow' : 'joy'} lx={Math.cos(swirl * 14)} ly={Math.sin(swirl * 14)} fill={f} dots={1 - f} hat={f >= 1} mouth={t > gone - 0.5 ? 'o' : 'smile'} />
          {f < 1 && <LotusHat x={FX + 14 + Math.sin(land * 9) * 90 * (1 - land) + land * 250} y={mix(FY - 500, FY + 24, land)} a={Math.sin(land * 9) * 34 + land * 60} s={2.2} />}
          <Wish t={t} a={over - 0.2} b={over + 0.55} c={[[300, -160], [700, 60], [FX, FY - 300]]} n={26} />
          {swirl > 0 &&
            swirl < 1 &&
            [...Array(16)].map((_, i) => {
              const g = swirl * 16 + (i / 16) * 6.28,
                R = mix(470, 330, swirl);
              return <path key={i} d="M0 14Q-15 -6 0 -28Q15 -6 0 14Z" fill={i % 2 ? '#ffd84a' : '#ff9fbf'} stroke="#fff" strokeWidth={3} transform={`translate(${FX + Math.cos(g) * R} ${FY - 260 + Math.sin(g) * R * 0.62}) rotate(${g * 57}) scale(1.4)`} />;
            })}
          <Puff t={t} a={gone} x={FX} y={FY - 260} r={400} n={14} d={0.95} />
        </Leaf>
      </g>
    );
  }
  const drop = w('miss') + 0.2,
    settle = t < drop ? 1 : Math.max(0, 1 - pr(t, drop, drop + 0.3, ei)) + Math.max(0, Math.sin((t - drop - 0.3) * 9)) * 0.12 * cl(1 - (t - drop - 0.3) * 1.4) * (t > drop + 0.3 ? 1 : 0),
    v = fly(t, [[end, 1060, 560, 1.12], [drop, 1140, 600, 1.2], [LE(0) + 1, 1400, 740, 1.5]]),
    shrug = Math.sin(cl((t - w('frog?')) / 0.5) * Math.PI);
  return (
    <g>
      <Paint />
      <Room t={t} v={v} lift={settle}>
        <Boy t={t} id="sleep" flip x={BEDX} y={BEDY - shrug * 22} gh={GH} mood="happy2" shut={1} a={-shrug * 3} />
        <Quilt t={t} up={shrug * 30} />
        <Zed t={t} x={1700} y={660} />
      </Room>
    </g>
  );
};

/* a cloud of insects round a point; the bigger ones are nearer */
const Swarm: React.FC<{t: number; n: number; from: P; to: P; a: number; spread?: number; s?: number; feel?: any}> = ({t, n, from, to, a, spread = 420, s = 0.8, feel}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const b = a + (i / n) * 1.0,
        p = pr(t, b, b + 0.7, eo);
      if (p <= 0) return null;
      const g = t * (1.2 + rnd(i) * 1.6) * (i % 2 ? 1 : -1) + i * 2.4,
        R = spread * (0.35 + 0.65 * rnd(i * 3));
      return <Moth key={i} t={t} seed={i} x={mix(from[0], to[0] + Math.cos(g) * R * 1.25, p)} y={mix(from[1], to[1] + Math.sin(g * 1.3) * R * 0.62, p)} s={s * (0.6 + 0.7 * rnd(i * 5)) * (0.3 + 0.7 * p)} feel={feel || (i % 3 ? 'joy' : 'calm')} />;
    })}
  </g>
);

/* 1  Lovely. For about a week ... All night, it was eating insects. */
const S1: React.FC<T> = ({t}) => {
  const w = (q: string, n = 1) => wd(1, q, n),
    ear = w('Then') - 0.05,
    many = w('Then', 2) - 0.02,
    mem = w('That') - 0.25,
    night = w('All') - 0.1,
    CR = [w('frog'), w('only'), w('shouting.')],
    k = croak(t, CR, 0.6);
  if (t < mem + 0.5) {
    const shot = t < ear ? 0 : t < many ? 1 : 2,
      v = shot === 0 ? fly(t, [[L(1) - 0.4, 1460, 700, 1.5], [w('For'), 1420, 560, 1.32], [ear, 1420, 540, 1.38]]) : shot === 1 ? fly(t, [[ear, 860, 520, 1.3], [w('buzzes.'), 820, 450, 1.42], [many, 830, 440, 1.52]]) : knock(fly(t, [[many, 960, 520, 1.3], [many + 0.9, 960, 540, 1.04], [mem + 0.5, 960, 540, 1.1]]), t, many + 0.4, 14, 0.7);
    const q = pr(t, ear + 0.05, many + 0.2, lin),
      path = (z: number): P => [mix(1080, 640, Math.min(1, z * 1.5)) + Math.sin(z * 13) * 120, mix(420, 470, z) + Math.cos(z * 13) * 86],
      [mx, my] = path(q);
    const foot = sn(t, 1.4) * 1.5;
    return (
      <g>
        <Paint />
        <Room t={t} v={v} lift={shot === 2 ? 0.35 + 0.15 * sn(t, 0.9) : 0.04}>
          <Calendar t={t} x={1636} y={330} s={0.98} days={7} from={w('For')} to={ear} />
          {shot === 0 && (
            <g>
              <Boy t={t} id="happy" flip x={BEDX - 10} y={BEDY + 6} gh={GH + 40} mood="happy" a={foot} />
              {[0, 1, 2].map((i) => {
                const z = (t * 0.5 + i / 3) % 1;
                return <Note key={i} x={1660 - z * 220} y={690 - z * 260 + sn(t, 1.1, i * 0.3) * 14} s={0.8} k={i} a={sn(t, 1.3, i) * 14} o={Math.sin(z * Math.PI)} c={i % 2 ? '#8fd8f5' : '#ffcf3f'} />;
              })}
            </g>
          )}
          {shot === 1 && (
            <g>
              <Boy t={t} id="listen" x={600} y={1014} gh={GH + 40} mood={q > 0.6 ? 'worry' : 'calm'} lx={cl((mx - 640) / 150, -1, 1)} ly={cl((my - 480) / 100, -1, 1)} />
              <path d={'M' + [...Array(24)].map((_, i) => path(q - (i / 24) * 0.34).join(' ')).join('L')} fill="none" stroke="#a884c8" strokeWidth={6} strokeDasharray="2 17" strokeLinecap="round" />
              <Moth t={t} x={mx} y={my} s={1.15} seed={3} feel="joy" />
            </g>
          )}
          {shot === 2 && (
            <g>
              <Swarm t={t} n={14} from={[960, 420]} to={[820, 460]} a={many - 0.1} s={0.75} />
              <Boy t={t} id="swat" x={800 + Math.sin(t * 17) * 7} y={1016 - Math.abs(Math.sin(t * 9)) * 26} gh={GH + 50} mood="shock" lx={sn(t, 0.7)} ly={sn(t, 0.5)} a={Math.sin(t * 13) * 3} />
              <Swarm t={t} n={16} from={[960, 420]} to={[860, 560]} a={many + 0.15} spread={620} s={1.05} />
            </g>
          )}
        </Room>
        {shot === 2 && (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <Moth key={i} t={t} seed={i + 40} x={mix(960, [150, 1700, 380, 1560][i], popIn(t, many + 0.45 + i * 0.12, 0.5)) + sn(t, 1.3, i * 0.3) * 60} y={mix(400, [240, 260, 900, 860][i], popIn(t, many + 0.45 + i * 0.12, 0.5)) + sn(t, 0.9, i * 0.2) * 40} s={2.3 * popIn(t, many + 0.45 + i * 0.12, 0.5)} feel="joy" />
            ))}
          </g>
        )}
        {shot === 1 && (
          <Say t={t} a={w('buzzes.')} b={many} x={1330} y={250} s={110} c="#8a55c4" r={6}>
            bzzz?
          </Say>
        )}
        <Iris id="i1m" x={960} y={560} p={pr(t, mem, mem + 0.5, ei)} c="#ffd0de">
          <S1mem t={t} night={night} k={k} CR={CR} mem={mem} />
        </Iris>
      </g>
    );
  }
  return (
    <g>
      <Paint />
      <S1mem t={t} night={night} k={k} CR={CR} mem={mem} />
    </g>
  );
};
const S1mem: React.FC<{t: number; night: number; k: number; CR: number[]; mem: number}> = ({t, night, k, CR, mem}) => {
  const n0 = night + 0.35,
    N = 8,
    gapT = (wd(1, 'insects.') + 0.25 - n0) / N,
    done = t < n0 ? 0 : Math.min(N, Math.floor((t - n0) / gapT)),
    ph = t < n0 ? 0 : cl((t - n0) / gapT - done),
    full = done >= N,
    burp = n0 + N * gapT + 0.12,
    dusk = pr(t, night - 0.1, night + 0.3) * (1 - pr(t, burp - 0.1, burp + 0.5)),
    v = knock(fly(t, [[mem, 960, 660, 1.35], [CR[0], 960, 600, 1.12], [night, 960, 600, 1.08], [night + 0.5, 960, 560, 1.0], [burp, 960, 590, 1.1], [LE(1) + 0.7, 960, 590, 1.15]]), t, CR[2], 16),
    moon = pr(t, night, burp + 0.3, lin);
  return (
    <g>
      <Leaf
        t={t}
        v={v}
        back={
          <g>
            <rect x={-600} y={-600} width={3120} height={2000} fill="#9fa8f0" opacity={dusk * 0.4} />
            {dusk > 0 && (
              <g opacity={dusk}>
                <Glow x={mix(220, 1720, moon)} y={330 - Math.sin(moon * Math.PI) * 210} r={230} c="#fffbe0" />
                <circle cx={mix(220, 1720, moon)} cy={330 - Math.sin(moon * Math.PI) * 210} r={62} fill="#fffdf0" stroke="#e8dca0" strokeWidth={5} />
                <circle cx={mix(220, 1720, moon) - 18} cy={318 - Math.sin(moon * Math.PI) * 210} r={13} fill="#f3e8b8" />
              </g>
            )}
            <Loud t={t} at={CR} x={FX} y={FY - 300} r={1200} w={30} />
          </g>
        }>
        <Frog t={t} x={FX} y={FY - 10} s={1.95} throat={k} feel={full ? (t > burp && t < burp + 0.45 ? 'shut' : 'joy') : t > n0 ? (ph < 0.35 ? 'wow' : 'joy') : k > 0.15 ? 'shut' : 'joy'} chew={full ? 0 : t > n0 ? Math.sin(ph * Math.PI) : 0} arms={t > burp ? 'burp' : 'down'} lx={t > n0 && !full ? (done % 2 ? 0.9 : -0.9) : 0} ly={-0.4} sq={t > burp ? Math.sin(cl((t - burp) / 0.35) * Math.PI) * 0.09 : 0} />
        {t > night - 0.1 && (
          <g transform={`translate(0 ${(1 - popIn(t, night - 0.05, 0.4)) * 700})`}>
            <Table x={FX} y={FY + 96} s={1.55} w={330} />
            <Plate x={FX} y={FY - 40} s={1.35} shine={full ? 1.2 : 0} />
            {[...Array(done)].map((_, i) => {
              const side = i % 2 ? 1 : -1,
                r = Math.floor(i / 2),
                q = i === done - 1 && !full ? popIn(t, n0 + (i + 1) * gapT, gapT * 0.8) : 1;
              return <Plate key={i} x={FX + side * 420 + sn(t, 1.1, r * 0.1) * r * 1.6} y={FY + 60 - r * 44 - (1 - q) * 240} s={1.3} />;
            })}
          </g>
        )}
        {t > n0 && !full && ph < 0.5 && (
          <g>
            {done % 3 === 2 ? <Hopper t={t} x={mix(done % 2 ? 1700 : 200, FX, ph * 1.5)} y={mix(320, FY - 120, ph * 1.4)} s={1.1} feel="wow" flip={done % 2 === 1} shadow={false} kick={1} /> : <Moth t={t} seed={done} x={mix(done % 2 ? 1700 : 200, FX, ph * 1.5)} y={mix(300, FY - 170, ph * 1.4)} s={1.6} feel="wow" />}
          </g>
        )}
        {t > n0 && !full && ph >= 0.42 && <path d="M0 -92L18 -30L78 -52L42 0L78 52L18 30L0 92L-18 30L-78 52L-42 0L-78 -52L-18 -30Z" fill="#fff" stroke="#ffcf3f" strokeWidth={14} strokeLinejoin="round" transform={`translate(${FX} ${FY - 190}) rotate(${done * 23}) scale(${1.9 * Math.sin(cl((ph - 0.42) / 0.5) * Math.PI)})`} />}
      </Leaf>
      <Say t={t} a={CR[2] + 0.04} b={night} x={1520} y={230} s={130} c="#2f9a46" r={7}>
        CROAK!
      </Say>
      {t > burp && (
        <g transform={`translate(1290 330) scale(${popIn(t, burp)})`}>
          <path d="M-150 -66H150Q190 -66 190 -26V26Q190 66 150 66H-70L-140 122L-116 66H-150Q-190 66 -190 26V-26Q-190 -66 -150 -66Z" fill="#fff" stroke={NAVY} strokeWidth={6} />
          <Txt x={0} y={20} s={58} c="#2f9a46">
            Pardon!
          </Txt>
        </g>
      )}
    </g>
  );
};

/* 2  Everyone by this pond is tied to someone else ... They are called producers. */
const S2: React.FC<T> = ({t}) => {
  const w = (q: string, n = 1) => wd(2, q, n),
    tie = w('tied'),
    close = w('Start') - 0.05,
    into = w('grass.') + 0.35,
    out = w('called') - 0.1,
    prod = w('producers.');
  if (t < close) {
    const v = fly(t, [[L(2) - 0.4, 620, 700, 1.45], [w('pond'), 860, 600, 1.1], [tie, 900, 590, 1.06], [w('someone'), 620, 700, 1.3], [close, 560, 720, 1.42]]),
      go = pr(t, L(2) - 0.6, tie + 0.15, lin),
      step = t < tie + 0.15 ? Math.abs(Math.sin(t * 7.5)) : 0,
      kick = t > tie + 0.3 ? Math.sin(t * 19) * cl((t - tie - 0.3) * 3) : 0,
      bx = mix(-60, 350, go),
      by = 1000 + bx * 0.05,
      th = (i: number) => pr(t, L(2) - 0.1 + i * 0.36, L(2) + 0.45 + i * 0.36, eo);
    const C1 = bend([190, 560], [700, 545], 60),
      C2 = bend([760, 500], [LX - 40, LY - 120], 120),
      C3 = bend([LX + 30, LY - 120], [1205, 530], 40),
      C4 = bend([1150, 385], [655, 235], 60),
      C5 = bend([1605, 610], [bx + 128, by - 26], 40);
    return (
      <g>
        <Paint />
        <Pond t={t} v={v}>
          <Grass t={t} x={150} y={650} s={0.62} />
          <Hopper t={t} x={760} y={596} s={0.85} feel="joy" kick={Math.abs(sn(t, 0.8)) * 0.3} />
          <g transform="translate(1140 10)">
            <Lily t={t} x={20} y={560} s={0.62} />
            <Snake t={t} x={20} y={556} s={0.55} lx={-0.6} />
          </g>
          <Eagle t={t} x={600} y={300 + sn(t, 3) * 2} s={0.52} lx={0.6} ly={0.5} />
          <path d="M500 316Q600 296 730 306" stroke="#6b4a34" strokeWidth={17} strokeLinecap="round" fill="none" />
          <path d="M500 312Q600 292 726 303" stroke="#a87a55" strokeWidth={7} strokeLinecap="round" fill="none" />
          <Frog t={t} x={LX} y={LY} s={0.5} fill={0} dots={1} hat={false} />
          <LotusHat x={LX + 62} y={LY + 8} a={64} s={0.55} />
          <Thread t={t} c={C1} p={th(0)} w={9} n={2} />
          <Thread t={t} c={C2} p={th(1)} w={9} n={4} />
          <Thread t={t} c={C3} p={th(2)} w={9} n={3} />
          <Thread t={t} c={C4} p={th(3)} w={9} n={3} />
          <Boy t={t} id="walk" x={bx + kick * 5} y={by - step * 12} gh={600} mood={t > tie + 0.2 ? 'shock' : 'calm'} lx={t > tie + 0.2 ? 0.3 : 0.6} ly={t > tie + 0.2 ? 0.9 : 0} a={t < tie + 0.15 ? Math.sin(t * 7.5) * 1.6 : kick * 3.5} />
          <Thread t={t} c={C5} p={pr(t, tie - 0.35, tie + 0.15, eo)} w={11} n={5} buzz={Math.abs(kick) * 13} />
        </Pond>
        <Near t={t} seed={4} side={1} />
      </g>
    );
  }
  const inP = pr(t, into, into + 0.55, ei),
    outP = pr(t, out, out + 0.4, eio);
  if (inP >= 1 && outP <= 0) return <LeafKitchen t={t} into={into} out={out} />;
  const v = t < out ? fly(t, [[close, 960, 640, 1.08], [w('the'), 960, 640, 1.22], [into, 960, 600, 1.4], [into + 0.5, 960, 560, 3]]) : fly(t, [[out, 960, 600, 1.25], [prod, 960, 580, 1.05], [LE(2) + 0.7, 960, 590, 1.12]]),
    hat = popIn(t, prod - 0.1, 0.45);
  return (
    <g>
      <Paint />
      {outP < 1 && t > out && <LeafKitchen t={t} into={into} out={out} />}
      <Iris id="i2o" x={960} y={560} p={t > out ? outP : 1} c="#d6f27e">
        <Place id="meadow" v={{...v, z: Math.min(v.z, 1.5)}} d={0.9} />
        {t > out && <Rays x={960} y={600} c="#fff3b0" o={0.4 * hat} a={t * 9} />}
        <Motes t={t} n={34} c="#ffffff" o={0.8} />
        <Layer v={v}>
          {t > out && (
            <g>
              <Rice t={t} x={430} y={960} s={2.5 * popIn(t, out + 0.1)} />
              <Lotus t={t} x={1490} y={960} s={2.1 * popIn(t, out + 0.2)} />
              <LayHat t={t} p={popIn(t, prod + 0.12, 0.45)} x={430} y={700} s={0.95} />
              <LayHat t={t} p={popIn(t, prod + 0.24, 0.45)} x={1490} y={758} s={0.95} />
            </g>
          )}
          <Grass t={t} x={960} y={990} s={2.05} feel="joy" lx={sn(t, 2)} chef={t > out ? hat : 0} glow={t > out ? 1 : pr(t, w('the'), into)} />
        </Layer>
      </Iris>
      <Say t={t} a={prod} x={960} y={150} s={150} c="#2f9a46">
        producers
      </Say>
      {t < into + 0.55 && (
        <Iris id="i2i" x={960} y={560} p={inP} c="#d6f27e">
          <LeafKitchen t={t} into={into} out={out} />
        </Iris>
      )}
      <Near t={t} seed={7} x={t < out ? (t - close) * -30 : 0} />
    </g>
  );
};
const LayHat: React.FC<{t: number; p: number; x: number; y: number; s: number}> = ({t, p, x, y, s}) => (p <= 0 ? null : <g transform={`translate(${x} ${y - (1 - p) * 260}) rotate(${sn(t, 2.2) * 4}) scale(${s})`}><HatOnly /></g>);
const HatOnly: React.FC = () => (
  <g stroke="#4a5a88" strokeWidth={5} strokeLinejoin="round">
    <path d="M-38 -22Q-76 -34 -62 -68Q-46 -92 -24 -78Q0 -110 26 -78Q52 -90 64 -64Q72 -34 38 -22V8H-38Z" fill="#fff" />
    <path d="M-38 8Q0 18 38 8V-14Q0 -4 -38 -14Z" fill="#f2719f" />
  </g>
);
/* inside the blade: sunlight, water and carbon dioxide go in, sugar comes out */
const LeafKitchen: React.FC<{t: number; into: number; out: number; soft?: number}> = ({t, into, out, soft = 1}) => {
  const a = into + 0.55,
    make = wd(2, 'make') - 0.05,
    food = wd(2, 'food.') - 0.15,
    v = fly(t, [[into, 1010, 620, 1.55], [a + 0.4, 1000, 590, 1.2], [food, 1000, 600, 1.24], [out + 0.4, 1000, 620, 1.36]]),
    [sx, sy] = pin(v, 1, 1230, 130),
    P0 = (x: number, y: number) => pin(v, 1, x, y);
  const stream = (n: number, from: P, to: P, a0: number, speed: number, f: (i: number, q: number) => any) =>
    [...Array(n)].map((_, i) => {
      const q = ((t - a0) * speed + i / n) % 1;
      if (t < a0 + (1 - i / n) * 0.1 || q < 0 || t - a0 < q / speed - 0.01) return null;
      return (
        <g key={i} transform={`translate(${mix(from[0], to[0], q)} ${mix(from[1], to[1], q) - Math.sin(q * Math.PI) * 60}) scale(${Math.sin(q * Math.PI) ** 0.35})`}>
          {f(i, q)}
        </g>
      );
    });
  return (
    <g>
      <Paint />
      <Place id="leafworld" v={v} d={1}>
        <g style={{mixBlendMode: 'screen'}}>
          {[0, 1, 2, 3].map((i) => (
            <polygon key={i} points={`${1130 + i * 60},40 ${1190 + i * 60},40 ${900 + i * 160 + sn(t, 5, i * 0.2) * 40},1000 ${760 + i * 160 + sn(t, 5, i * 0.2) * 40},1000`} fill="#fff3a0" opacity={(0.25 + 0.1 * sn(t, 2.1, i * 0.3)) * soft} />
          ))}
        </g>
        {stream(6, [1240, 130], [1010, 760], a - 0.3, 0.8, () => <path d="M0 -26Q3 -3 26 0Q3 3 0 26Q-3 3 -26 0Q-3 -3 0 -26Z" fill="#ffe16a" stroke="#f0a020" strokeWidth={3} />)}
        {stream(5, [640, 1010], [900, 800], a + 0.05, 0.75, () => <path d="M0 -30C11 -11 19 0 19 10A19 19 0 0 1 -19 10C-19 0 -11 -11 0 -30Z" fill="#7cc8f4" stroke="#2f6fae" strokeWidth={4} />)}
        {stream(5, [1420, 620], [1130, 790], a + 0.35, 0.75, () => (
          <g>
            <circle r={27} fill="#fff" fillOpacity=".9" stroke="#7a8fc0" strokeWidth={4} />
            <Txt x={0} y={8} s={20} c={NAVY}>
              CO₂
            </Txt>
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <Cook key={i} t={t} x={890 + i * 130} y={960 + (i % 2) * 22} s={1.2} seed={i} up={0.5 + 0.5 * sn(t, 0.8, i * 0.33)} lx={i - 1} />
        ))}
        {[...Array(8)].map((_, i) => {
          const b = food - 0.1 + i * 0.12,
            p = pr(t, b, b + 0.45, lin);
          if (p <= 0) return null;
          const ex = 1290 - (i % 4) * 62 + (i > 3 ? -30 : 0),
            ey = 1010 - (i > 3 ? 54 : 0);
          return <Sugar key={i} x={mix(1020, ex, p)} y={mix(800, ey, p) - Math.sin(p * Math.PI) * 230} r={31} a={p * 200} />;
        })}
      </Place>
      <Motes t={t} n={40} c="#fff8c0" o={0.9} r={5} />
      <Glow x={sx} y={sy} r={330 + 20 * sn(t, 1.1)} c="#fffbe0" o={0.8} />
      <Sign t={t} a={a - 0.15} b={out + 0.2} p={P0(1240, 270)} s={44} c="#fff0a0">
        sunlight
      </Sign>
      <Sign t={t} a={make + 0.12} b={out + 0.2} p={P0(655, 800)} s={44} c="#cdeeff">
        water
      </Sign>
      <Sign t={t} a={make + 0.44} b={out + 0.2} p={P0(1430, 500)} s={44} c="#ffffff">
        carbon dioxide
      </Sign>
      <Say t={t} a={food} b={out + 0.25} x={P0(1010, 500)[0]} y={P0(1010, 500)[1]} s={130} c="#d9870c">
        sugar!
      </Say>
    </g>
  );
};
/* a small sign on the screen */
const Sign: React.FC<{t: number; a: number; b?: number; p: P; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, p, s = 40, c = '#fffdf6', children}) => {
  if (t < a || t > b) return null;
  const k = popIn(t, a) * (1 - pr(t, b - 0.2, b)),
    W = [...children].reduce((n, ch) => n + (/[mw]/.test(ch) ? 0.95 : /[il .,']/.test(ch) ? 0.34 : 0.64), 0) * s + s * 1.3;
  return (
    <g transform={`translate(${p[0]} ${p[1] + sn(t, 2.7, p[0]) * 4}) scale(${k})`}>
      <rect x={-W / 2} y={-s * 0.86} width={W} height={s * 1.72} rx={s * 0.6} fill={c} stroke={NAVY} strokeWidth={5.5} />
      <Txt x={0} y={s * 0.35} s={s} c={NAVY}>
        {children}
      </Txt>
    </g>
  );
};

/* 3  A grasshopper eats the grass ... They are all consumers. */
const G3 = 935;
const S3: React.FC<T> = ({t}) => {
  const w = (q: string, n = 1) => wd(3, q, n),
    hop = w('grasshopper'),
    e1 = w('eats'),
    fr = w('frog'),
    e2 = w('eats', 2),
    sna = w('snake'),
    e3 = w('eats', 3),
    tree = w('eagle') - 0.3,
    e4 = w('eats', 4),
    all = w('They') - 0.1,
    con = w('consumers.');
  if (t < tree) {
    const v = fly(t, [[L(3) - 0.4, 520, 640, 1.5], [hop, 620, 640, 1.3], [e1, 760, 640, 1.26], [w('grass.') + 0.3, 800, 640, 1.3], [fr, 1420, 640, 1.18], [e2, 1450, 640, 1.2], [w('A', 3) - 0.35, 1500, 640, 1.26], [sna, 2110, 640, 1.18], [e3, 2130, 640, 1.2], [tree, 2230, 600, 1.34]]);
    const hq = pr(t, hop - 0.32, e1 - 0.1, lin),
      hx = mix(1750, 1050, hq),
      hy = G3 - Math.abs(Math.sin(hq * Math.PI * 2)) * 250,
      land = t > e1 - 0.1,
      k = croak(t, [fr + 0.05, e2 + 0.75], 0.5),
      fill = pr(t, fr - 0.08, fr + 0.22),
      sp = popIn(t, sna - 0.12, 0.5);
    const T1 = bend([470, 640], [1035, 740], 100),
      T2 = bend([1120, 740], [1690, 620], 110),
      T3 = bend([1790, 620], [2405, 545], 100);
    return (
      <g>
        <Paint />
        <Roll id="meadow" x={v.cx - 960} v={v} d={1} />
        <Clouds t={t} y={150} n={3} c="#ffffff" o={0.6} v={24} />
        <Motes t={t} n={36} c="#ffffff" o={0.85} />
        <Layer v={v}>
          <Grass t={t} x={420} y={G3} s={1.35} h={1 - 0.16 * pr(t, e1, e1 + 0.3, back)} feel={t > hop && t < e1 + 0.2 ? 'wow' : 'joy'} lx={0.8} />
          {t < hop + 0.5 && t > hop - 0.32 && <path d="M1500 935Q1540 900 1600 935" stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} />}
          <Thread t={t} c={T1} p={pr(t, e1 - 0.05, e1 + 0.45, eo)} w={13} n={3} buzz={Math.max(0, 1 - Math.abs(t - e1 - 0.5) / 0.4) * 22} />
          {hq > 0 && <Hopper t={t} x={hx} y={hy} s={1.55} flip={t < e1 + 0.9} feel={t > e1 + 0.15 ? 'joy' : 'calm'} kick={land ? 0 : 0.9} a={land ? 0 : Math.cos(hq * Math.PI * 4) * 12} plate={popIn(t, e1 + 0.12)} />}
          <Thread t={t} c={T2} p={pr(t, e2 - 0.05, e2 + 0.45, eo)} w={13} n={3} buzz={Math.max(0, 1 - Math.abs(t - e2 - 0.5) / 0.4) * 22} />
          <Frog t={t} x={1740} y={G3} s={1.3} fill={fill} dots={1 - fill} hat={fill >= 1} throat={k} feel={k > 0.2 ? 'shut' : t > e2 + 0.2 ? 'joy' : 'calm'} lx={-0.7} arms="down" sq={fill > 0 && fill < 1 ? 0.12 : 0} />
          <Loud t={t} at={[fr + 0.05]} x={1740} y={G3 - 170} r={700} />
          {t > e2 && <Plate x={1905} y={G3 - 14} s={1.05 * popIn(t, e2 + 0.12)} shine={popIn(t, e2 + 0.35)} />}
          <Thread t={t} c={T3} p={pr(t, e3 - 0.05, e3 + 0.45, eo)} w={13} n={3} buzz={Math.max(0, 1 - Math.abs(t - e3 - 0.5) / 0.4) * 22} />
          {sp > 0 && (
            <g transform={`translate(2430 ${G3}) scale(${mix(0.8, 1, sp)} ${sp})`}>
              <Snake t={t} x={0} y={0} s={1.25} low={1 - pr(t, sna, sna + 0.5, back)} bib={popIn(t, sna + 0.15)} feel={t > e3 + 0.15 ? 'joy' : 'calm'} lx={-0.7} plate={popIn(t, e3 + 0.12)} tail={[140, -150]} />
            </g>
          )}
          {[250, 620, 1310, 1420, 2010, 2160, 2690].map((x, i) => (
            <g key={x} transform={`translate(${x} ${G3 + 60 + (i % 3) * 14}) scale(${1 + (i % 2) * 0.3})`} fill={i % 2 ? '#79bd4e' : '#93cf5c'}>
              <path d={`M-50 0Q-46 -46 ${-66 + sn(t, 2.8, i * 0.2) * 5} -72Q-30 -50 -22 -8Q-18 -70 ${2 + sn(t, 2.8, i * 0.2) * 7} -104Q12 -60 14 -8Q30 -50 ${60 + sn(t, 2.8, i * 0.2) * 5} -66Q44 -36 46 0Z`} />
            </g>
          ))}
        </Layer>
        <Near t={t} seed={2} x={((L(3) - t) * 70) % 400} side={-1} />
      </g>
    );
  }
  if (t < all) {
    const v = knock(fly(t, [[tree, 900, 480, 1.35], [e4, 860, 560, 1.12], [all, 800, 580, 1.2]]), t, e4 - 0.12, 10),
      q = pr(t, tree - 0.1, e4 - 0.12, eo),
      down = t > e4 - 0.12;
    return (
      <g>
        <Paint />
        <Place id="treetop" v={v} d={1}>
          <Clouds t={t} y={300} n={3} c="#ffffff" o={0.6} v={30} s={0.8} />
          <Snake t={t} x={330} y={838} s={0.92} feel={down ? 'joy' : 'wow'} lx={0.8} ly={-0.4} bib={1} />
          <Thread t={t} c={bend([345, 535], [935, 405], 90)} p={pr(t, e4 - 0.02, e4 + 0.45, eo)} w={13} n={3} buzz={Math.max(0, 1 - Math.abs(t - e4 - 0.5) / 0.4) * 22} />
          {down ? (
            <g transform={`translate(985 772) scale(${1 + 0.1 * Math.max(0, 1 - (t - e4 + 0.12) / 0.3)} ${1 - 0.16 * Math.max(0, 1 - (t - e4 + 0.12) / 0.3)})`}>
              <Eagle t={t} x={0} y={0} s={1.12} feel={t > e4 + 0.2 ? 'joy' : 'calm'} lx={-0.8} ly={0.2} wings={0.9 * pr(t, e4 + 0.1, e4 + 0.4, back)} plate={popIn(t, e4 + 0.2)} />
            </g>
          ) : (
            <Glide t={t} x={mix(1900, 990, q)} y={mix(120, 640, q)} s={1.2} flip flap={0.8} a={-8} />
          )}
          <Puff t={t} a={e4 - 0.12} x={985} y={780} r={120} n={9} />
        </Place>
        <Motes t={t} n={24} c="#ffffff" o={0.8} />
      </g>
    );
  }
  const v = fly(t, [[all, 960, 600, 1.3], [con, 965, 600, 1.0], [LE(3) + 0.7, 965, 605, 1.03]]),
    up = pr(t, w('all') - 0.05, w('all') + 0.3, back),
    j = (i: number) => Math.abs(Math.sin(Math.max(0, t - con - i * 0.07) * 6.5)) * 34 * cl(1.3 - (t - con) * 0.6) * (t > con ? 1 : 0),
    toast = popIn(t, w('all') - 0.05);
  return (
    <g>
      <Paint />
      <Place id="meadow" v={v} d={1} />
      <Rays x={1130} y={620} c="#fff3b0" o={0.4 * pr(t, con, con + 0.3)} a={t * 7} />
      <Layer v={v}>
        <Grass t={t} x={235} y={950} s={1.15} h={0.95} feel="joy" chef={1} />
        <Hopper t={t} x={560} y={960 - j(0)} s={1.3} feel="joy" plate={toast} />
        <Frog t={t} x={895} y={965 - j(1)} s={1.12} feel="joy" arms="up" />
        <Plate x={895} y={965 - j(1) - 300 * up} s={1.35 * toast} />
        <Snake t={t} x={1205} y={960 - j(2)} s={1.12} feel="joy" bib={1} plate={toast} tail={[112, -60 - 130 * up]} />
        <Eagle t={t} x={1590} y={960 - j(3)} s={1.06} feel="joy" wings={0.95 * up} plate={toast} />
      </Layer>
      <Say t={t} a={con} x={1130} y={150} s={150} c="#d9660c">
        consumers
      </Say>
      <Near t={t} seed={9} side={-1} x={-60} />
    </g>
  );
};

/* 4  Who eats whom, all in one line. That is a food chain. Now take out the frog, and look both ways. */
const N4: P[] = [[250, 968], [620, 978], [960, 985], [1310, 982], [1660, 972]];
const T4: Curve[] = [bend([285, 668], [592, 838], 60), bend([662, 838], [905, 742], 60), bend([1015, 742], [1282, 676], 60), bend([1345, 676], [1618, 660], 60)];
const Island: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="networld" v={v} d={1}>
      <Clouds t={t} y={260} n={4} c="#ffffff" o={0.45} v={20} s={0.75} />
      <Shimmer t={t} y0={1005} y1={1070} x0={230} x1={800} n={18} c="#ffffff" o={0.8} />
      {children}
    </Place>
    <Motes t={t} n={30} c="#ffffff" o={0.9} />
  </g>
);
const S4: React.FC<T> = ({t}) => {
  const w = (q: string, n = 1) => wd(4, q, n),
    line = w('line.'),
    chain = w('food'),
    now = w('Now'),
    gone = w('frog,'),
    look = w('look') - 0.12,
    right = w('ways.') - 0.08,
    ride = pr(t, L(4) + 0.05, line + 0.1, lin);
  let v = fly(t, [[L(4) - 0.4, 400, 760, 1.55], [L(4) + 0.1, 420, 760, 1.55], [line + 0.1, 1500, 720, 1.5], [chain - 0.05, 955, 640, 1.1], [now, 955, 650, 1.13], [gone - 0.1, 960, 700, 1.42], [gone + 0.5, 960, 700, 1.4], [look + 0.35, 740, 690, 1.34], [right - 0.02, 735, 690, 1.34], [right + 0.4, 1075, 690, 1.2], [LE(4) + 0.6, 1070, 690, 1.22]]);
  v = knock(v, t, gone, 20);
  const f = 1 - pr(t, gone, gone + 0.2),
    off = t > gone,
    cut = pr(t, gone, gone + 0.5, back),
    tw = t > chain - 0.05 ? 26 * Math.exp(-(t - chain) * 1.5) : 0,
    u = cl(ride) * 4,
    seg = Math.min(3, Math.floor(u)),
    [ox, oy] = on(T4[seg], cl(u - seg)),
    pass = (i: number) => (ride < 1 ? Math.max(0, 1 - Math.abs(u - i) / 0.3) : tw / 60),
    swirl = pr(t, now, gone, lin);
  const lookX = t < look + 0.1 ? 0 : t < right ? -1 : 1;
  return (
    <g>
      <Paint />
      <Island t={t} v={v}>
        <Thread t={t} c={T4[0]} w={12} n={2} buzz={tw} />
        <Thread t={t} c={T4[3]} w={12} n={2} buzz={tw} />
        {!off && <Thread t={t} c={T4[1]} w={12} n={2} buzz={tw + swirl * 5} />}
        {!off && <Thread t={t} c={T4[2]} w={12} n={2} buzz={tw + swirl * 5} />}
        <Grass t={t} x={N4[0][0]} y={N4[0][1] - pass(0) * 14} s={0.95} feel="joy" lx={0.6} />
        <Hopper t={t} x={N4[1][0]} y={N4[1][1] - pass(1) * 26 - (t > look ? Math.abs(Math.sin((t - look) * 9)) * 34 : 0)} s={1.1} feel={t > gone + 0.35 ? 'joy' : off ? 'wow' : 'calm'} hands={off ? 1 : 0} />
        <Frog t={t} x={N4[2][0]} y={N4[2][1] - pass(2) * 26} s={0.92} fill={f} dots={1 - f} hat={f >= 1} feel={swirl > 0 ? 'wow' : 'joy'} lx={Math.cos(swirl * 12)} ly={Math.sin(swirl * 12)} throat={ride >= 1 && t < now ? croak(t, [chain], 0.6) : 0} />
        {off && <LotusHat x={N4[2][0] + 60 * cut} y={mix(N4[2][1] - 195, N4[2][1] + 14, pr(t, gone, gone + 0.7, ei))} a={cut * 66} s={0.92} />}
        <Snake t={t} x={N4[3][0]} y={N4[3][1] - pass(3) * 26} s={0.94} feel={t > right ? 'sad' : off ? 'wow' : 'calm'} lx={off ? -0.8 : 0} plate={popIn(t, right - 0.05)} tail={[118, -110]} bib={popIn(t, right - 0.1)} />
        <Eagle t={t} x={N4[4][0]} y={N4[4][1] - pass(4) * 26} s={0.92} lx={off ? -0.8 : 0} feel={off ? 'wow' : 'calm'} />
        {off && <Loose t={t} a={[738, 902]} dir={1} w={12} l={92} cut={cut} eyes={1} swing={1.2} />}
        {off && <Loose t={t} a={[1236, 696]} dir={-1} w={12} l={170} cut={cut} eyes={-1} swing={1.2} />}
        {ride < 1 && ride > 0 && (
          <g>
            <Glow x={ox} y={oy} r={110} c="#fff0a0" />
            <Sugar x={ox} y={oy - 6} r={30} a={t * 300} />
          </g>
        )}
        {swirl > 0 &&
          swirl < 1 &&
          [...Array(12)].map((_, i) => {
            const g = swirl * 13 + (i / 12) * 6.28,
              R = mix(280, 150, swirl);
            return <path key={i} d="M0 14Q-15 -6 0 -28Q15 -6 0 14Z" fill={i % 2 ? '#ffd84a' : '#ff9fbf'} stroke="#fff" strokeWidth={3} transform={`translate(${960 + Math.cos(g) * R} ${870 + Math.sin(g) * R * 0.62}) rotate(${g * 57}) scale(${0.9 * cl(swirl * 5)})`} />;
          })}
        <Puff t={t} a={gone} x={960} y={880} r={190} />
        <Way t={t} a={look + 0.2} x={560} y={455} way={1} s={1.1} />
        <Way t={t} a={right + 0.1} x={1360} y={455} way={-1} s={1.1} />
      </Island>
      <Say t={t} a={chain} b={now} x={960} y={230} s={170}>
        food chain
      </Say>
      {t > gone + 0.25 && <Boy t={t} id="shock" x={960 + (960 - v.cx) * v.z} y={1500 + (1 - popIn(t, gone + 0.25, 0.4)) * 380} gh={790} mood="shock" lx={lookX * 1.1} a={lookX * 3} />}
    </g>
  );
};

/* 5  On this side, the grasshoppers cannot believe their luck ... and then the farmer's rice. */
const S5: React.FC<T> = ({t}) => {
  const w = (q: string, n = 1) => wd(5, q, n),
    see = w('grasshoppers'),
    luck = w('luck.') - 0.05,
    more = w('More'),
    more2 = w('more.') - 0.1,
    eat = w('They') - 0.08,
    munch = w('eat'),
    field = w('and') + 0.18,
    rice = w('then', 2);
  const SX = 1310,
    SY = 928;
  if (t < eat) {
    const v = knock(fly(t, [[L(5) - 0.4, 1180, 700, 1.5], [w('side,'), 1080, 690, 1.38], [see, 1060, 680, 1.4], [luck, 1100, 660, 1.45], [more, 1060, 640, 1.3], [more2, 960, 610, 1.12], [eat, 960, 560, 1.02]]), t, luck + 0.25, 12);
    const q1 = pr(t, L(5) - 0.1, w('side,') + 0.2, lin),
      q2 = pr(t, see - 0.1, see + 0.6, lin),
      hx = mix(560, 760, q1) + 210 * q2,
      hy = 985 - Math.abs(Math.sin(q1 * Math.PI * 3)) * 26 - Math.sin(q2 * Math.PI) * 170 - (t > luck ? Math.abs(Math.sin((t - luck) * 7)) * 120 * (t < more ? 1 : 0.4) : 0);
    const band = [[620, 960, 0], [480, 1000, 0], [830, 930, 0], [250, 960, 1], [390, 925, 1], [700, 905, 1], [1010, 905, 1], [560, 895, 1], [1590, 960, 1], [1730, 1000, 1], [1500, 915, 1], [1680, 915, 1], [150, 1010, 1], [1850, 950, 1]];
    const rock = popIn(t, more2 + 0.05);
    return (
      <g>
        <Paint />
        <Place id="meadow" v={v} d={1}>
          <Frog t={t} x={SX} y={SY} s={0.95} fill={0} dots={1 - 0.75 * rock} hat={false} shadow={false} />
          <LotusHat x={SX + 165} y={SY + 8} a={52} s={0.95} />
          {band
            .slice()
            .sort((a, b) => a[1] - b[1])
            .map(([x, y, late], i) => {
              const a0 = late ? more2 + rnd(x) * 0.35 : more + 0.05 + rnd(x) * 0.4,
                p = pr(t, a0, a0 + 0.4, eo);
              return p <= 0 ? null : <Hopper key={x} t={t} seed={x} x={x + (1 - p) * (x > 960 ? 500 : -500)} y={y - Math.sin(p * Math.PI) * 220 - (p >= 1 ? Math.abs(Math.sin(t * 6 + x)) * 10 : 0)} s={0.78 + (y - 890) * 0.004} flip={x > 1100} feel="joy" fiddle={p >= 1 ? 1 : 0} kick={p < 1 ? 1 : 0} />;
            })}
          {rock > 0 && (
            <g>
              <Hopper t={t} x={SX - 10} y={SY + 4 - (1 - rock) * 300 - Math.abs(Math.sin(t * 6)) * 14} s={1.35} flip feel="joy" crown hands={0.6 + 0.6 * Math.sin(t * 12)} />
              <path d={`M${SX - 150} ${SY - 128}L${SX - 230 + Math.sin(t * 12) * 26} ${SY - 200 - Math.sin(t * 12) * 34}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
            </g>
          )}
          <Hopper t={t} x={hx} y={hy} s={1.25} feel={t > luck ? 'joy' : t > w('cannot') ? 'wow' : 'calm'} lx={t < see ? sn(t, 0.5) * 1.1 : 0.9} hands={t > luck ? 1 : 0} kick={t > luck ? 0.7 : 0} seed={3} fiddle={t > more2 ? 1 : 0} />
          <Confetti t={t} a={luck} x={960} y={700} n={46} v={1100} life={2.2} />
          {t > more &&
            [...Array(9)].map((_, i) => {
              const z = (t * 0.5 + rnd(i)) % 1;
              return <Note key={i} x={260 + i * 175 + sn(t, 1.2, i * 0.3) * 24} y={840 - z * 560} s={1.1} k={i} a={sn(t, 1.1, i * 0.4) * 16} o={Math.sin(z * Math.PI) * pr(t, more, more + 0.5)} c={['#f2719f', '#ffcf3f', '#7ccaf5'][i % 3]} />;
            })}
        </Place>
        <Motes t={t} n={30} c="#ffffff" o={0.8} />
        <Near t={t} seed={5} />
      </g>
    );
  }
  if (t < field) {
    const v = knock(fly(t, [[eat, 960, 640, 1.18], [munch, 960, 660, 1.3], [field, 960, 700, 1.42]]), t, munch, 12),
      bites = [munch, munch + 0.24, munch + 0.48],
      h = 1 - bites.reduce((m, b) => m + 0.2 * pr(t, b, b + 0.12), 0);
    return (
      <g>
        <Paint />
        <Place id="meadow" v={{...v, cx: 700}} d={0.9} />
        <Layer v={v}>
          <Grass t={t} x={960} y={985} s={1.95} h={h} feel={t < munch ? 'wow' : 'sad'} lx={sn(t, 0.6)} />
          {[[480, 990, 0], [1440, 990, 1], [640, 930, 0], [1290, 930, 1]].map(([x, y, fl], i) => (
            <Hopper key={i} t={t} seed={i} x={x + (1 - pr(t, eat, eat + 0.35, eo)) * (fl ? 700 : -700) + Math.sin(t * 16 + i) * 5} y={y - (i > 1 ? 150 : 0) * 0} s={i > 1 ? 1.2 : 1.7} flip={!!fl} feel={i % 2 ? 'joy' : 'shut'} plate={i < 2 ? popIn(t, munch + i * 0.1) : 0} />
          ))}
          {bites.map((b, i) => (
            <g key={i}>
              {[...Array(12)].map((_, k) => {
                const d = t - b;
                if (d < 0 || d > 0.9) return null;
                const g = rnd(k + i * 20) * 6.28,
                  V = 300 + rnd(k * 3 + i) * 500;
                return <path key={k} d="M-16 0Q0 -14 16 0Q0 14 -16 0Z" fill={k % 2 ? '#8fd94f' : '#c9ee7a'} stroke="#2d6a34" strokeWidth={3} transform={`translate(${960 + Math.cos(g) * V * d} ${620 + i * 70 + Math.sin(g) * V * d + 900 * d * d}) rotate(${d * 600 + k * 40}) scale(${1.4 - d})`} />;
              })}
            </g>
          ))}
        </Layer>
        <Motes t={t} n={24} c="#ffffff" o={0.8} />
      </g>
    );
  }
  const v = fly(t, [[field, 620, 620, 1.3], [rice, 760, 600, 1.16], [LE(5) + 0.7, 1060, 590, 1.12]]),
    wave = mix(-250, 2150, pr(t, field - 0.1, LE(5) + 0.5, lin)),
    gone = cl((wave - 100) / 1700);
  const row = (y: number, s: number, step: number, k: number) =>
    [...Array(Math.ceil(2100 / step))].map((_, i) => {
      const x = -60 + i * step + k * 30;
      return <Rice key={i} t={t} x={x} y={y} s={s} seed={i + k * 40} cut={pr(wave, x + 40, x + 130, lin)} />;
    });
  const pack = (n: number, y: number, s: number, seed: number) =>
    [...Array(n)].map((_, i) => {
      const ph = t * 1.7 + rnd(i + seed),
        q = ph % 1;
      return <Hopper key={i} t={t} seed={i + seed} x={wave - 40 - i * 118 + rnd(i * 3 + seed) * 60 + q * 40} y={y - Math.sin(q * Math.PI) * 120} s={s} feel="joy" kick={q < 0.5 ? 1 : 0.2} crown={i === 1 && seed === 9} />;
    });
  return (
    <g>
      <Paint />
      <Place id="field" v={v} d={1}>
        <Clouds t={t} y={130} n={3} c="#ffffff" o={0.6} v={24} />
        {row(800, 0.82, 105, 0)}
        {pack(9, 800, 0.72, 1)}
        {row(885, 1.05, 128, 1)}
        {pack(8, 890, 0.95, 9)}
        {row(985, 1.35, 158, 2)}
        <Boy t={t} id="swat" x={1500 + pr(t, w("farmer's"), LE(5) + 0.4) * 60 + Math.sin(t * 15) * 6} y={1062 - Math.abs(Math.sin(t * 8)) * 18} gh={540} mood="shock" lx={-0.9} a={Math.sin(t * 12) * 3} />
        {pack(6, 1010, 1.3, 20)}
      </Place>
      <Meter
        t={t}
        x={1130}
        y={470}
        s={1.02}
        a={rice - 0.35}
        cols={[
          {h: 0.2 + 0.78 * gone, c: 'cHop', name: 'grasshoppers', way: 1, icon: <Hopper t={t} x={0} y={2} s={0.6} feel="joy" shadow={false} />},
          {h: 1 - 0.8 * gone, c: 'cBlade', name: 'rice', way: -1, icon: <Rice t={t} x={0} y={2} s={0.72} cut={gone * 0.49} />},
        ]}
      />
    </g>
  );
};

/* 6  On that side, the snake comes for dinner ... the eagle has nothing to stay for. */
const S6: React.FC<T> = ({t}) => {
  const w = (q: string, n = 1) => wd(6, q, n),
    sit = w('comes') + 0.12,
    din = w('dinner.'),
    lid = w('no') - 0.12,
    so = w('So') - 0.08,
    leave = w('leaves.') - 0.1,
    tree = w('Soon,') - 0.12,
    sigh = w('nothing'),
    off = w('stay') - 0.02;
  if (t < tree) {
    const v = fly(t, [[L(6) - 0.4, 1250, 800, 1.5], [w('that') + 0.1, 1230, 800, 1.45], [sit, 640, 760, 1.32], [din, 640, 780, 1.4], [lid, 660, 800, 1.55], [so, 660, 800, 1.58], [leave + 0.2, 640, 700, 1.24], [tree, 900, 640, 1.12]]);
    const q = pr(t, L(6) + 0.3, sit, (x) => 1 - (1 - x) ** 1.6),
      open = pr(t, lid, lid + 0.3, eo),
      bib = popIn(t, din - 0.25) * (1 - pr(t, so, so + 0.2)),
      go = pr(t, leave, tree + 0.3, ei),
      hat = popIn(t, so + 0.12, 0.4);
    const SX = 470,
      TX = 760;
    return (
      <g>
        <Paint />
        <Pond t={t} v={v}>
          <Frog t={t} x={LX} y={LY} s={0.5} fill={0} dots={1} hat={false} />
          <LotusHat x={LX + 62} y={LY + 8} a={64} s={0.55} />
          {t < sit ? (
            <Slither t={t} x={mix(-220, SX + 20, q)} y={1000} s={0.95} go={-q * 1500} feel="joy" />
          ) : t < leave ? (
            <Snake t={t} x={SX} y={1000} s={1} bib={bib} hat={hat} feel={t > lid + 0.15 ? 'sad' : 'joy'} low={1 - pr(t, sit, sit + 0.3, back)} lx={0.8} ly={t > lid ? 0.6 : 0.2} tail={[112, -60]} />
          ) : null}
          {t > so && t < leave + 0.05 && <Bag x={SX - 120} y={1000 - (1 - popIn(t, so + 0.15)) * 200} s={0.95} />}
          <Table x={TX} y={1040} s={1} w={300} />
          <Plate x={TX} y={948} s={1.15} shine={popIn(t, lid + 0.45) * 0.9} />
          {open < 1 || t < so ? <Dome x={TX + open * 150} y={948 - open * 190} a={open * 38} s={1.05} /> : <Dome x={TX + 190} y={1040} s={0.9} />}
          {t >= leave && <Slither t={t} x={SX - 20 - go * 900} y={1000} s={0.95} flip go={-go * 1700} feel="sad" hat={1} bag />}
          {t > lid + 0.1 && t < tree && (
            <g>
              <path d={'M' + [...Array(18)].map((_, i) => {
                const z = Math.max(0, (t - lid - 0.1) * 0.8 - i * 0.02);
                return `${TX + z * 190 + Math.sin(z * 8) * 50} ${930 - z * 190}`;
              }).join('L')} fill="none" stroke="#a884c8" strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" />
              <Moth t={t} seed={3} x={TX + (t - lid - 0.1) * 152 + Math.sin((t - lid - 0.1) * 6.4) * 50} y={930 - (t - lid - 0.1) * 152} s={0.72 * popIn(t, lid + 0.1)} feel="joy" />
            </g>
          )}
          {bib === 0 && t > so && (
            <path d="M-34 -22L34 -22L30 18L-30 18Z" fill="#fff" stroke="#7a8fc0" strokeWidth={4} transform={`translate(${TX - 96} ${mix(800, 944, pr(t, so, so + 0.35))}) rotate(${(1 - pr(t, so, so + 0.35)) * 160}) scale(.8 .5)`} />
          )}
        </Pond>
        <Near t={t} seed={4} side={1} />
      </g>
    );
  }
  const v = fly(t, [[tree, 900, 700, 1.4], [w('the', 2) + 0.2, 900, 560, 1.16], [sigh, 900, 570, 1.18], [off, 940, 520, 1.12], [LE(6) + 0.7, 940, 590, 1.22]]),
    droop = pr(t, sigh - 0.25, sigh + 0.25),
    fl = pr(t, off, LE(6) + 0.5, ei),
    level = pr(t, tree + 0.3, off + 0.4, eio);
  const BX = 960,
    BY = 772;
  return (
    <g>
      <Paint />
      <Place id="treetop" v={v} d={1}>
        <Clouds t={t} y={330} n={3} c="#ffffff" o={0.6} v={26} s={0.8} />
        {t < off ? (
          <g>
            <Eagle t={t} x={BX} y={BY} s={1.15} feel={droop > 0.5 ? 'sad' : 'calm'} lx={droop > 0.4 ? 0 : 0.7} ly={0.9} droop={droop * 1.2} />
            {t < sigh - 0.15 && (
              <g transform={`translate(${BX + 74} ${BY - 262}) rotate(${48 + sn(t, 1.2) * 5}) scale(${popIn(t, tree + 0.15)})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
                <rect x={-34} y={-15} width={62} height={30} rx={6} fill="#ffcf3f" />
                <rect x={26} y={-20} width={56} height={40} rx={6} fill="#f2719f" />
                <rect x={78} y={-26} width={18} height={52} rx={6} fill="#a6dcfa" />
              </g>
            )}
            {t > sigh &&
              [0, 1, 2].map((i) => {
                const z = cl((t - sigh - i * 0.08) / 0.8);
                return <ellipse key={i} cx={BX + 40 + z * 170 + i * 20} cy={BY - 220 + z * 24 - i * 14} rx={24 + z * 26} ry={16 + z * 14} fill="#fff" opacity={(1 - z) * 0.95} />;
              })}
          </g>
        ) : (
          <Glide t={t} x={BX + 30 + fl * 1250} y={BY - 170 + Math.sin(fl * 3) * 60 - fl * 420} s={1.2 * mix(1, 0.6, fl)} flap={0.9} feel="sad" a={-fl * 14} bag />
        )}
        <Puff t={t} a={off} x={BX} y={BY - 40} r={150} n={9} />
        {t > off && (
          <g transform={`translate(${BX - 10} ${BY + 14 - Math.abs(Math.sin(cl((t - off) / 0.5) * Math.PI)) * 110})`}>
            <Plate x={0} y={0} s={0.7} />
            <ellipse cy={-8} rx={22} ry={11} fill="url(#cGold)" stroke="#8a5a08" strokeWidth={4} />
            <path d="M0 -40Q2 -18 18 -16Q2 -14 0 6Q-2 -14 -18 -16Q-2 -18 0 -40Z" fill="#fff" transform={`translate(26 -26) scale(${0.8 + 0.4 * sn(t, 0.7)})`} />
          </g>
        )}
      </Place>
      <Motes t={t} n={24} c="#ffffff" o={0.8} />
      <Meter
        t={t}
        x={440}
        y={560}
        s={0.92}
        a={tree + 0.35}
        cols={[
          {h: 0.55 + 0.42 * level, c: 'cHop', name: 'grasshoppers', way: 1, icon: <Hopper t={t} x={0} y={2} s={0.6} feel="joy" shadow={false} />},
          {h: 0.9 - 0.72 * level, c: 'cSnake', name: 'snakes', way: -1, icon: <Snake t={t} x={-6} y={2} s={0.34} feel="sad" shadow={false} />},
          {h: 0.9 - 0.62 * pr(t, tree + 0.8, LE(6)), c: 'cEagle', name: 'eagles', way: -1, icon: <Eagle t={t} x={0} y={0} s={0.34} feel="sad" />},
        ]}
      />
    </g>
  );
};

/* 7  And real food chains cross, like threads in a net ... the whole web shakes. */
const W7: Record<string, [number, number, number]> = {
  lotus: [330, 985, 1.05], grass: [610, 985, 0.62], rice: [1470, 985, 1.45],
  moth: [290, 665, 1.25], hopper: [745, 745, 0.95], mouse: [1190, 745, 0.95], rabbit: [1660, 720, 0.95],
  bird: [215, 385, 0.95], frog: [640, 470, 0.72], snake: [1150, 455, 0.68], eagle: [1560, 390, 0.72],
};
const E7: [string, string, number][] = [
  ['grass', 'hopper', 0], ['hopper', 'frog', 0], ['frog', 'snake', 0], ['snake', 'eagle', 0],
  ['lotus', 'moth', 1], ['moth', 'frog', 1.4], ['rice', 'mouse', 1.8], ['mouse', 'snake', 2.1], ['rice', 'hopper', 2.5], ['hopper', 'bird', 2.8], ['moth', 'bird', 3.1], ['grass', 'rabbit', 3.4], ['rabbit', 'eagle', 3.7], ['mouse', 'eagle', 4],
];
const TALL: Record<string, number> = {lotus: 110, grass: 330, rice: 100, moth: 45, hopper: 95, mouse: 125, rabbit: 180, bird: 125, frog: 235, snake: 290, eagle: 320};
const CloudSeat: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-104 16Q-122 -16 -84 -20Q-70 -46 -34 -30Q-6 -52 28 -30Q66 -46 80 -18Q120 -14 104 16Q92 34 64 28Q40 44 10 32Q-24 46 -48 30Q-88 38 -104 16Z" fill="#fff" stroke="#b9cbe8" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-70 14Q-40 26 -14 18" stroke="#dfe9f7" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);
const Who: React.FC<{t: number; id: string; x: number; y: number; s: number; feel?: any; throat?: number}> = ({t, id, x, y, s, feel, throat = 0}) => {
  const p = {t, x, y, s, feel};
  return id === 'lotus' ? <Lotus {...p} /> : id === 'grass' ? <Grass {...p} shadow={false} /> : id === 'rice' ? <Rice t={t} x={x} y={y} s={s} /> : id === 'moth' ? <Moth {...p} seed={3} /> : id === 'hopper' ? <Hopper {...p} shadow={false} /> : id === 'mouse' ? <Mouse {...p} /> : id === 'rabbit' ? <Rabbit {...p} /> : id === 'bird' ? <Bird {...p} /> : id === 'frog' ? <Frog {...p} shadow={false} throat={throat} /> : id === 'snake' ? <Snake {...p} shadow={false} /> : <Eagle {...p} />;
};
/* the whole web. k = how much of it has been tied (0..4.6), quake = how hard it shakes, lost = the thread that has been pulled out */
const Web: React.FC<{t: number; k: number; quake?: number; lost?: number; o?: number; feel?: any}> = ({t, k, quake = 0, lost = 0, feel}) => {
  const q = (id: string): P => {
      const [x, y] = W7[id],
        ph = x * 0.013 + y * 0.021,
        ground = y > 900 ? 0.25 : 1;
      return [x + sn(t, 4.3, ph) * 7 * ground + Math.sin(t * 27 + ph * 9) * 24 * quake * ground, y + sn(t, 3.7, ph) * 8 * ground + Math.cos(t * 23 + ph * 7) * 18 * quake * ground + (id === 'frog' || id === 'hopper' ? Math.sin(cl(lost) * Math.PI * 0.5) * 18 : 0)];
    },
    born = (id: string) => Math.min(...E7.filter((e) => e[0] === id || e[1] === id).map((e) => e[2]));
  return (
    <g>
      {E7.map(([a, b, w], i) => {
        const A = q(a),
          B = q(b),
          sa = W7[a][2],
          p = pr(k, w, w + 0.55, eo);
        if (i === 1 && lost > 0) return null;
        const c: Curve = [[A[0] + (B[0] - A[0]) * 0.06, A[1] - TALL[a] * sa * 0.8], [(A[0] + B[0]) / 2 + (i % 2 ? 26 : -26), (A[1] + B[1]) / 2 - 60], [B[0] - (B[0] - A[0]) * 0.08, B[1] + 34]];
        return <Thread key={i} t={t} c={c} p={p} w={9} n={2} bows={false} buzz={quake * 17} />;
      })}
      {Object.keys(W7).map((id) => {
        const s0 = popIn(k, born(id) - 0.02, 0.5);
        if (s0 <= 0) return null;
        const [x, y] = q(id),
          s = W7[id][2];
        return (
          <g key={id} transform={`rotate(${Math.sin(t * 25 + x) * 7 * quake} ${x} ${y})`}>
            {W7[id][1] < 900 && id !== 'moth' && <CloudSeat x={x} y={y + 8} s={s0 * (id === 'eagle' || id === 'snake' ? 0.9 : 0.95)} />}
            <Who t={t} id={id} x={x} y={y} s={s * s0} feel={quake > 0.15 ? 'wow' : feel || (id === 'grass' || id === 'lotus' ? 'joy' : 'calm')} />
          </g>
        );
      })}
    </g>
  );
};
const S7: React.FC<T> = ({t}) => {
  const w = (q: string, n = 1) => wd(7, q, n),
    cross = w('chains'),
    net = w('net.'),
    name = w('food', 2),
    pull = w('Pull') - 0.1,
    pop = w('thread,') + 0.1,
    whole = w('whole') - 0.1;
  let v = fly(t, [[L(7) - 0.4, 930, 760, 1.5], [w('real'), 950, 680, 1.36], [cross + 0.7, 960, 600, 1.12], [net, 960, 565, 1.03], [pull, 960, 570, 1.03], [pop - 0.1, 960, 600, 1.1], [pop + 0.35, 960, 590, 1.08], [whole + 0.3, 960, 565, 1.02], [LE(7) + 0.6, 960, 565, 1.05]]);
  v = knock(knock(v, t, pop, 22), t, whole, 24, 1);
  const k = t < cross ? 0.7 : 0.7 + pr(t, cross - 0.2, net + 0.2, lin) * 4,
    quake = t < pop ? 0 : t < whole ? 0.28 : cl(1.05 - (t - whole) * 0.33),
    stroll = pr(t, pull, pop, lin),
    bx = mix(905, 975, stroll),
    by = 1066,
    step = stroll > 0 && stroll < 1 ? Math.abs(Math.sin(t * 8)) * 10 : 0,
    foot: P = [bx + 100, by - 24 - step],
    snag = pr(t, pull + 0.05, pull + 0.4, eo);
  const hop = W7.hopper,
    fro = W7.frog;
  return (
    <g>
      <Paint />
      <Island t={t} v={v}>
        <Web t={t} k={k} quake={quake} lost={t > pop ? t - pop : 0} />
        {/* the thread on his slipper, again */}
        {t > pull && t < pop && <Thread t={t} c={[foot, [980, 760], [mix(foot[0], (hop[0] + fro[0]) / 2 + 20, snag), mix(foot[1], 600, snag)]]} w={9} n={0} bows={false} buzz={stroll * 9} />}
        {t >= pop && (
          <Thread t={t} c={[foot, [mix(900, 980, pr(t, pop, pop + 0.5)), mix(700, 1090, pr(t, pop, pop + 0.5, ei))], [mix(700, 800, pr(t, pop, pop + 0.5)), mix(600, 1040, pr(t, pop, pop + 0.6, ei))]]} w={9} n={0} />
        )}
        <Puff t={t} a={pop} x={700} y={600} r={110} n={9} />
        {t > pull - 0.3 &&
          (t < pop ? (
            <Boy t={t} id="walk" x={bx} y={by - step + (1 - popIn(t, pull - 0.3, 0.3)) * 420} gh={395} mood="happy2" lx={0.7} a={Math.sin(t * 8) * 1.6} />
          ) : (
            <Boy t={t} id="shock" x={bx + 40} y={by - Math.max(0, Math.sin((t - pop) * 9)) * 40 * cl(1 - (t - pop) * 2)} gh={395} mood="shock" lx={t < whole + 0.4 ? -0.8 : sn(t, 0.9)} ly={-0.9} a={Math.sin(t * 24) * 2.4 * quake} />
          ))}
      </Island>
      <Say t={t} a={name} b={pull + 0.1} x={960} y={130} s={150}>
        food web
      </Say>
    </g>
  );
};

/* 8  This really happened. In the nineteen eighties, India sold so many frogs abroad ... So the trade was banned. */
const F8 = [190, 470, 750, 1030, 1310, 1590];
const S8: React.FC<T> = ({t}) => {
  const w = (q: string, n = 1) => wd(8, q, n),
    year = w('nineteen'),
    drive = w('India') - 0.55,
    away = w('crop') - 0.1,
    pest = w('crop') - 0.35,
    multi = w('multiplied.'),
    farm = w('Farmers'),
    more = w('more'),
    so = w('So', 2) - 0.05,
    ban = w('banned.');
  let v = fly(t, [[L(8) - 0.4, 640, 760, 1.5], [w('happened.'), 820, 690, 1.3], [year, 960, 600, 1.08], [drive + 0.8, 900, 620, 1.12], [away, 1080, 600, 1.1], [multi, 960, 640, 1.18], [farm, 900, 620, 1.12], [more, 1000, 620, 1.14], [so, 960, 580, 1.06], [ban, 1010, 590, 1.08], [LE(8) + 0.8, 1130, 650, 1.24]]);
  v = knock(knock(v, t, ban, 30, 0.6), t, multi, 8);
  const tx = mix(-420, 2450, pr(t, drive, away + 0.1, lin)),
    TY = 1062,
    TS = 0.92,
    when = (x: number) => drive + ((x + 420 + 80) / 2870) * (away + 0.1 - drive),
    CR = [w('This'), w('really'), w('happened.')],
    pests = pr(t, pest, farm + 0.2, lin),
    frogs = 1 - pr(t, when(F8[0]), when(F8[5]) + 0.1, lin) * 0.88,
    spray = t > so ? 1 - pr(t, so, so + 0.5) : 1;
  const row = (y: number, s: number, step: number, k: number) =>
    [...Array(Math.ceil(2100 / step))].map((_, i) => <Rice key={i} t={t} x={-60 + i * step + k * 30} y={y} s={s} seed={i + k * 40} cut={rnd(i * 3 + k) < 0.7 ? pr(t, pest + rnd(i + k * 9) * 1.2, pest + 0.3 + rnd(i + k * 9) * 1.2) : 0} />);
  const HOP = [...Array(20)].map((_, i) => ({x: 110 + ((i * 397) % 1720), y: 800 + (i % 3) * 82, a: pest + 0.1 + (i / 20) * 1.15}));
  const SP = [
    [330, farm, 0.95],
    [760, w('had'), 0.95],
    [1160, more - 0.1, 1.0],
    [1500, more + 0.12, 1.0],
  ];
  const peek = pr(t, ban + 0.12, ban + 0.42, back);
  return (
    <g>
      <Paint />
      <Place id="field" v={v} d={1}>
        <Clouds t={t} y={120} n={3} c="#ffffff" o={0.55} v={20} />
        {row(800, 0.8, 118, 0)}
        {HOP.filter((h) => h.y < 850).map((h, i) => <Pest key={i} t={t} h={h} i={i} spray={t > more ? 1 : 0} s={0.62} />)}
        {row(885, 1.0, 144, 1)}
        {HOP.filter((h) => h.y > 850 && h.y < 930).map((h, i) => <Pest key={i} t={t} h={h} i={i + 9} spray={t > more ? 1 : 0} s={0.78} />)}
        {F8.map((x, i) => {
          const a = when(x),
            q = pr(t, a - 0.08, a + 0.3, lin),
            fly1 = q > 0 && q < 1;
          return (
            <g key={x}>
              {q > 0 && <Frog t={t} x={x} y={985} s={0.6} fill={0} dots={1} hat={false} />}
              {q < 1 && <Frog t={t} x={fly1 ? mix(x, tx - 83 * TS - 150 + i * 62, q) : x} y={(fly1 ? mix(985, TY - 160, q) : 985) - Math.sin(q * Math.PI) * 190} s={0.6 * mix(1, 0.8, q)} hat={false} seed={i * 0.7} throat={t < drive ? croak(t, i % 2 ? CR : CR.map((c) => c + 0.22), 0.45) : 0} feel={t > drive ? 'wow' : 'joy'} lx={t > drive ? -0.8 : 0} />}
            </g>
          );
        })}
        {row(990, 1.2, 280, 2.2)}
        {HOP.filter((h) => h.y > 930).map((h, i) => <Pest key={i} t={t} h={{...h, y: 1005}} i={i + 20} spray={t > more ? 1 : 0} s={0.95} />)}
        {t > drive && t < away + 0.3 && (
          <Truck t={t} x={tx} y={TY} s={TS} roll={tx}>
            {F8.map((x, i) => (t > when(x) + 0.3 ? <Frog key={i} t={t} x={-170 + i * 67} y={-6 - Math.abs(Math.sin(t * 9 + i)) * 7} s={0.46} hat={false} feel="wow" lx={-0.8} shadow={false} seed={i} /> : null))}
          </Truck>
        )}
        {SP.map(([x, a, s], i) => (t < a ? null : <Sprayer key={i} t={t} x={x} y={1062 - (1 - popIn(t, a)) * -300} s={s * popIn(t, a)} on={spray * pr(t, a + 0.2, a + 0.4)} />))}
        {/* one frog has been hiding all along */}
        {peek > 0 && (
          <g>
            <Frog t={t} x={1610} y={mix(1130, 1010, peek)} s={0.85} hat={false} feel="calm" lx={t < ban + 0.5 ? -1 : t < ban + 0.75 ? 1 : 0} throat={croak(t, [ban + 0.8], 0.4) * 0.8} shadow={false} />
            <Rice t={t} x={1540} y={1062} s={1.7} seed={5} />
            <Rice t={t} x={1680} y={1066} s={1.6} seed={8} />
            <Rice t={t} x={1610} y={1090} s={1.3} seed={11} />
          </g>
        )}
      </Place>
      <Motes t={t} n={20} c="#ffffff" o={0.7} />
      <Say t={t} a={year} b={w('so')} x={1010} y={200} s={190} c="#d9660c">
        1980s
      </Say>
      <Meter
        t={t}
        x={1010}
        y={556}
        s={1.2}
        a={w('so') + 0.05}
        b={so + 0.1}
        cols={[
          {h: frogs, c: 'cFrog', name: 'frogs', way: -1, icon: <Frog t={t} x={0} y={2} s={0.34} hat={false} shadow={false} fill={frogs < 0.2 ? 0 : 1} dots={frogs < 0.2 ? 1 : 0} />},
          {h: 0.14 + 0.84 * pests, c: 'cHop', name: 'crop pests', way: 1, icon: <Hopper t={t} x={0} y={2} s={0.6} feel="joy" shadow={false} />},
          {h: 0.12 + 0.84 * pr(t, farm, more + 0.5, lin), c: 'cBlue', name: 'pesticide', way: t > farm ? 1 : 0, icon: <Sprayer t={t} x={0} y={2} s={0.5} on={0} />},
        ]}
      />
      {t > so && (
        <g transform={`translate(860 ${mix(-420, 400, pr(t, so, so + 0.45, back))}) rotate(${sn(t, 3) * 1.2 - 2})`} strokeLinejoin="round">
          <rect x={-432} y={-272} width={880} height={560} rx={26} fill="#2b3a6b" opacity=".16" />
          <rect x={-440} y={-280} width={880} height={560} rx={26} fill="#fffdf6" stroke={NAVY} strokeWidth={7} />
          <rect x={-440} y={-280} width={880} height={118} rx={26} fill="#8fd8f5" stroke={NAVY} strokeWidth={7} />
          <Txt x={0} y={-198} s={66} c={NAVY}>
            Frogs for sale abroad
          </Txt>
          {[-280, -95, 95, 280].map((x, i) => (
            <Frog key={x} t={t} x={x} y={70} s={0.66} hat={false} feel={t > ban ? 'joy' : 'sad'} seed={i} arms={t > ban + 0.15 ? 'up' : 'down'} shadow={false} />
          ))}
          <path d="M-360 130H360M-360 180H220" stroke="#cfdcf0" strokeWidth={18} strokeLinecap="round" />
          <Stamp t={t} a={ban} x={30} y={96} s={1.02}>
            BANNED
          </Stamp>
        </g>
      )}
    </g>
  );
};
const Pest: React.FC<{t: number; h: {x: number; y: number; a: number}; i: number; spray: number; s: number}> = ({t, h, i, spray, s}) => {
  const p = pr(t, h.a, h.a + 0.35, eo);
  if (p <= 0) return null;
  return <Hopper t={t} seed={i} x={h.x + Math.sin(t * 2 + i) * 14} y={h.y - Math.sin(p * Math.PI) * 130 - Math.abs(Math.sin(t * (4 + rnd(i) * 3) + i)) * 26} s={s * mix(0.4, 1, p)} flip={i % 2 === 0} feel={spray ? 'wow' : 'joy'} kick={Math.abs(Math.sin(t * 5 + i)) * 0.5} />;
};

/* 9  And our pond can heal. In the soil, decomposers ... All it needs is one loud friend. */
const ROOTS: P[] = [[1066, 566], [598, 744], [1492, 606], [350, 470], [780, 590], [1400, 560]];
const S9: React.FC<T> = ({t}) => {
  const w = (q: string, n = 1) => wd(9, q, n),
    soil = w('In') - 0.05,
    dec = w('decomposers'),
    fun = w('fungi'),
    bac = w('bacteria'),
    turn = w('turn'),
    nut = w('nutrients') - 0.1,
    up = w('for') + 0.12,
    mead = w('producers.') + 0.1,
    all = w('All') + 0.1;
  const p = pr(t, soil - 0.3, soil + 0.25, ei);
  if (t < soil + 0.25 || (t < up && t >= soil)) {
    const v0 = fly(t, [[L(9) - 0.4, 1240, 700, 1.4], [w('pond'), 1150, 640, 1.2], [w('heal.'), 1100, 660, 1.24], [soil + 0.25, 860, 1000, 1.9]]),
      v = fly(t, [[soil - 0.3, 900, 420, 1.5], [dec, 900, 640, 1.22], [fun - 0.1, 1060, 700, 1.36], [bac, 860, 700, 1.36], [turn, 960, 640, 1.22], [nut, 960, 560, 1.1], [up, 1040, 420, 1.35]]),
      melt = pr(t, turn, nut + 0.1, lin),
      glow = pr(t, turn + 0.4, nut + 0.3),
      fall = pr(t, soil - 0.1, dec + 0.05, lin),
      carry = pr(t, dec + 0.05, turn - 0.1, eio),
      LXX = mix(1180, 930, fall) - 30 * Math.sin(carry * Math.PI),
      LYY = mix(-120, 770, eo(fall)) - Math.abs(Math.sin(carry * 14)) * 10 * (carry < 1 ? 1 : 0),
      [rx, ry] = pin(v, 1, 1066, 420);
    return (
      <g>
        <Paint />
        {p < 1 && (
          <Pond t={t} v={v0}>
            <Glow x={1312} y={860} r={420} c="#fff3b0" o={0.7 * pr(t, L(9), w('heal.'))} />
            <Frog t={t} x={LX} y={LY} s={0.5} fill={0} dots={1} hat={false} />
            <LotusHat x={LX + 62} y={LY + 8} a={64} s={0.55} />
            {[[1240, 730], [1604, 600], [1790, 760]].map(([x, y], i) => (
              <Sparks key={i} t={t} n={4} x={x - 60} y={y - 60} w={120} h={110} r={20} seed={i * 9} c="#fff" />
            ))}
            <Grass t={t} x={420} y={940} s={0.72} h={mix(0.42, 0.75, pr(t, w('can'), soil))} feel="calm" />
            <Grass t={t} x={160} y={860} s={0.6} h={mix(0.42, 0.7, pr(t, w('can') + 0.15, soil))} feel="calm" seed={2} />
          </Pond>
        )}
        <Iris id="i9" x={960} y={760} p={p} c="#ffe0b0">
          <Place id="soilworld" v={v} d={1} />
          <Lit id="soilworld" v={v} d={1} x={rx} y={ry} r={1900} on={0.35 + 0.65 * glow} />
          <Place id="soilworld" v={v} d={1} op={0}>
            {/* the leaf and its carriers */}
            {[[-230, 0], [-80, 2], [90, 4], [230, 5]].map(([dx, sd], i) => (
              <Germ key={i} t={t} x={LXX * 0 + mix(dx < 0 ? -200 : 2100, 930 - 30 * Math.sin(carry * Math.PI) + dx, pr(t, soil - 0.1 + i * 0.06, dec, eo))} y={968 + (i % 2) * 10} s={1.35} seed={sd} go={t < dec || (carry > 0 && carry < 1) ? 1 : 0} up={melt < 0.5 ? 1 : 0.6 + 0.4 * Math.abs(sn(t, 0.7, i * 0.2))} feel={t > turn ? 'joy' : 'calm'} lx={i < 2 ? 0.5 : -0.5} />
            ))}
            <g opacity={1 - pr(melt, 0.35, 0.8, lin)}>
              <DryLeaf x={LXX} y={LYY} s={1.35 * (1 - 0.25 * melt)} a={(1 - fall) * Math.sin(t * 5) * 40 + sn(t, 1.1) * 3} />
            </g>
            <Shroom t={t} x={1330} y={985} s={1.25 * popIn(t, dec - 0.3, 0.5)} feel={t > fun ? 'joy' : 'calm'} up={t > fun ? 0.8 + 0.2 * sn(t, 0.7) : 0} lx={-0.6} />
            <Shroom t={t} x={1500} y={1000} s={0.85 * popIn(t, dec - 0.15, 0.5)} seed={0.4} feel="joy" lx={-0.6} />
            <Shroom t={t} x={545} y={1000} s={0.95 * popIn(t, dec - 0.05, 0.5)} seed={0.7} feel="calm" lx={0.6} />
            {/* sign here, please */}
            <Germ t={t} x={mix(1900, 1185, pr(t, bac - 0.7, bac + 0.1, eo))} y={1015} s={1.3} seed={3} clip={pr(t, bac - 0.2, turn + 0.3)} flip feel="calm" go={t < bac ? 1 : 0} />
            {/* the leaf comes apart into nutrients, and the roots take them up */}
            {melt > 0 &&
              [...Array(34)].map((_, i) => {
                const b = turn + 0.15 + (i / 34) * 0.9,
                  q = cl((t - b) / 1.35);
                if (t < b) return null;
                const R = ROOTS[i % 6],
                  sx = LXX + (rnd(i) - 0.5) * 420,
                  sy = LYY + (rnd(i * 3) - 0.5) * 120,
                  e = eio(q);
                return (
                  <g key={i} transform={`translate(${mix(sx, R[0], e) + Math.sin(q * 9 + i) * 46 * (1 - q)} ${mix(sy, R[1], e) - Math.sin(q * Math.PI) * 90})`} opacity={cl((1 - q) * 6)}>
                    <Glow x={0} y={0} r={46} c={i % 3 ? '#fff0a0' : '#c9f59a'} />
                    <circle r={11 + 5 * rnd(i * 5)} fill={i % 3 ? 'url(#cGold)' : 'url(#cFrog)'} stroke="#fff" strokeWidth={4} />
                  </g>
                );
              })}
            {ROOTS.slice(0, 3).map(([x, y], i) => (
              <Glow key={i} x={x} y={y} r={150 + 20 * sn(t, 0.8, i * 0.3)} c="#fff6b0" o={glow * 0.9} />
            ))}
          </Place>
          <Motes t={t} n={34} c="#fff3c0" o={0.9} vy={-26} />
        </Iris>
        <Say t={t} a={dec} b={fun - 0.05} x={960} y={190} s={130} c="#c2571a">
          decomposers
        </Say>
        <Sign t={t} a={fun} b={turn + 0.3} p={[pin(v, 1, 1330, 740)[0], pin(v, 1, 1330, 740)[1]]} s={56} c="#ffe0ec">
          fungi
        </Sign>
        <Sign t={t} a={bac} b={turn + 0.3} p={pin(v, 1, 880, 610)} s={56} c="#d9f1ff">
          bacteria
        </Sign>
        <Say t={t} a={nut + 0.05} b={up + 0.2} x={960} y={200} s={150} c="#c2571a">
          nutrients
        </Say>
      </g>
    );
  }
  if (t < mead) {
    const v = fly(t, [[up, 1000, 700, 1.4], [mead, 1000, 580, 1.2]]),
      q = pr(t, up, mead, lin);
    return (
      <g>
        <Paint />
        <Place id="leafworld" v={v} d={1}>
          <Glow x={1000} y={900} r={620} c="#fff6b0" o={0.75 * q} />
          {[0, 1, 2, 3].map((i) => (
            <Cook key={i} t={t} x={760 + i * 165} y={950 + (i % 2) * 24} s={1.35} seed={i} up={1} lx={0} />
          ))}
          {[...Array(26)].map((_, i) => {
            const z = cl(q * 1.5 - rnd(i) * 0.5);
            return z <= 0 ? null : <circle key={i} cx={1000 + (rnd(i * 3) - 0.5) * 760 + Math.sin(z * 6 + i) * 30} cy={1120 - z * (420 + rnd(i * 7) * 460)} r={12 + 7 * rnd(i * 5)} fill={i % 3 ? 'url(#cGold)' : 'url(#cFrog)'} stroke="#fff" strokeWidth={4} />;
          })}
        </Place>
        <Motes t={t} n={40} c="#fff8c0" o={0.9} r={5} />
      </g>
    );
  }
  if (t < all + 0.35) {
    const v = fly(t, [[mead, 900, 700, 1.3], [all + 0.35, 1010, 600, 1.08]]),
      g = pr(t, mead - 0.1, mead + 0.55, back),
      go = pr(t, mead - 0.2, all + 0.5, lin);
    return (
      <g>
        <Paint />
        <Place id="meadow" v={v} d={1}>
          <Rays x={960} y={250} c="#fff3b0" o={0.4} a={t * 6} />
          {[[300, 900, 0.95], [1520, 890, 0.95], [980, 880, 0.85]].map(([x, y, s], i) => (
            <Grass key={i} t={t} x={x} y={y} s={s} h={mix(0.4, 1.05, pr(t, mead - 0.1 + i * 0.08, mead + 0.5 + i * 0.08, back))} seed={i} feel="joy" glow={g * 0.7} />
          ))}
          <Boy t={t} id="walk" x={mix(420, 1000, go)} y={1010 - Math.abs(Math.sin(t * 7.5)) * 13} gh={600} mood="happy2" lx={0.7} ly={0.3} a={Math.sin(t * 7.5) * 1.6} />
          {[[560, 1050, 0.72], [1290, 1050, 0.8], [130, 1040, 0.9], [1800, 1050, 0.9]].map(([x, y, s], i) => (
            <Grass key={i} t={t} x={x} y={y} s={s} h={mix(0.4, 1, pr(t, mead + i * 0.07, mead + 0.55 + i * 0.07, back))} seed={i + 4} feel="joy" />
          ))}
        </Place>
        <Motes t={t} n={34} c="#fff3a0" o={0.9} />
      </g>
    );
  }
  const v = fly(t, [[all + 0.3, 980, 620, 1.0], [w('one'), 960, 620, 1.12], [LE(9) + 0.7, 960, 640, 1.3]]),
    beat = croak(t, [w('one'), w('loud'), w('friend.')], 0.5);
  return (
    <g>
      <Paint />
      <Leaf
        t={t}
        v={v}
        back={
          <g style={{mixBlendMode: 'screen'}}>
            <polygon points={`820,-200 1110,-200 ${1340 + sn(t, 5) * 20},1010 ${580 + sn(t, 5) * 20},1010`} fill="#fff3b0" opacity={0.55 + 0.08 * sn(t, 2.3)} />
            <Glow x={960} y={800} r={620} c="#fff6c8" o={0.8} />
          </g>
        }>
        <g transform={`translate(${FX} ${FY}) scale(${1 + beat * 0.05}) translate(${-FX} ${-FY})`}>
          <Frog t={t} x={FX} y={FY} s={2.1} fill={0} dots={1} hat={false} />
        </g>
        <LotusHat x={FX + 262} y={FY + 24} a={60 + beat * 8} s={2.2} />
        <Sparks t={t} n={10} x={FX - 330} y={FY - 560} w={660} h={560} r={26} c="#fff" />
      </Leaf>
      <Boy t={t} id="listen" x={300} y={1210 + (1 - pr(t, all + 0.4, all + 0.9, back)) * 300} gh={860} mood={t > w('friend.') ? 'worry' : 'calm'} lx={0.9} ly={-0.1} a={sn(t, 2.4) * 1.2} />
    </g>
  );
};

/* 10  So take back your wish ... That is a pond in balance. */
const S10: React.FC<T> = ({t}) => {
  const w = (q: string, n = 1) => wd(10, q, n),
    go = w('back') - 0.05,
    over = w('your') + 0.02,
    full = w('wish.') + 0.12,
    CR = [w('five') + 0.02, w('morning,'), w('frog'), w('shouting,'), w('you') - 0.1, w('smile.') + 0.2, w('That'), w('not'), w('noise.'), w('noise.') + 0.62, w('pond'), w('balance.')],
    wide = w('the') - 0.12,
    room = w('is') - 0.06,
    grin = w('you') + 0.12,
    notes = w('That') - 0.12,
    snore = w('noise.') - 0.12,
    end = w('That', 2) - 0.1,
    card = LE(10) + 1.6;
  const k = croak(t, CR);
  if (t < over) {
    const v = fly(t, [[L(10) - 0.4, 900, 620, 1.12], [go, 740, 520, 1.42], [over, 860, 460, 1.52]]);
    return (
      <g>
        <Paint />
        <Room t={t} v={v} lift={0.05}>
          <Boy t={t} id="wish" x={590} y={1012} gh={GH + 40} mood="happy2" shut={t > w('take') - 0.1 && t < go ? 1 : 0} lx={0.6} ly={-0.6} />
          <Glow x={672} y={600} r={190 * pr(t, w('take') - 0.2, go)} c="#fff3a8" />
          <Sparks t={t} n={12} x={580} y={480} w={200} h={220} r={24} c="#fff" />
          <Wish t={t} a={go - 0.05} b={go + 0.55} c={[[680, 600], [800, 260], [1010, 430]]} />
        </Room>
      </g>
    );
  }
  if (t < wide) {
    const f = pr(t, full, full + 0.55, eio),
      v = knock(fly(t, [[over, 960, 640, 1.25], [full, 960, 620, 1.14], [CR[0], 960, 600, 1.06], [wide, 960, 590, 1.1]]), t, CR[0], 30, 0.7),
      hh = pr(t, full + 0.25, full + 0.62, lin);
    return (
      <g>
        <Paint />
        <Leaf t={t} v={v} back={<Loud t={t} at={CR} x={FX} y={FY - 300} r={1400} w={36} />}>
          {t > full && <Glow x={FX} y={FY - 260} r={760} c="#fff3b0" o={0.9 * (1 - pr(t, full + 0.6, CR[0] + 0.3))} />}
          <Frog t={t} x={FX} y={FY} s={2.35} fill={f} dots={1 - f} hat={hh >= 1} throat={k} feel={k > 0.15 ? 'shut' : f >= 1 ? 'joy' : 'wow'} sq={f > 0 && f < 1 ? Math.sin(f * Math.PI) * 0.1 : 0} />
          {hh < 1 && <LotusHat x={mix(FX + 262, FX, hh)} y={mix(FY + 24, FY - 500, hh) - Math.sin(hh * Math.PI) * 170} a={mix(60, 0, hh) - hh * 360} s={2.3} />}
          <Wish t={t} a={over - 0.25} b={full + 0.1} c={[[300, -160], [700, 60], [FX, FY - 300]]} n={26} />
          <Confetti t={t} a={full + 0.4} x={FX} y={FY - 320} n={60} v={1500} life={2} />
        </Leaf>
        <Say t={t} a={CR[0] + 0.04} b={wide} x={960} y={150} s={190} c="#2f9a46" r={-3}>
          CROAK!
        </Say>
      </g>
    );
  }
  if (t < room) {
    const v = knock(fly(t, [[wide, 1200, 720, 1.35], [w('frog'), 1000, 610, 1.1], [room, 960, 590, 1.05]]), t, w('shouting,'), 20);
    return (
      <g>
        <Paint />
        <Home t={t} v={v} k={k} CR={CR} a={wide} />
      </g>
    );
  }
  if (t < notes) {
    const shot = t < grin,
      v = shot ? knock(fly(t, [[room, 1400, 690, 1.3], [grin, 1420, 700, 1.5]]), t, CR[3], 18) : knock(fly(t, [[grin, 1380, 660, 1.2], [notes, 1500, 700, 1.52]]), t, CR[5], 14);
    return (
      <g>
        <Paint />
        <Room t={t} v={v} lift={Math.min(1, k * 1.1 + 0.08)} shake={k}>
          {shot ? <Boy t={t} id="grumpy" flip x={1450} y={BEDY + 16 - k * 40} gh={GH + 60} mood={t > w('and') + 0.1 ? 'happy2' : 'worry'} lx={0.7} ly={0.2} a={k * 3} /> : <Boy t={t} id="happy" flip x={BEDX - 10} y={BEDY + 6 - k * 26} gh={GH + 40} mood="laugh" a={sn(t, 1.4) * 1.5} />}
          <Loud t={t} at={CR} x={960} y={640} r={1000} />
        </Room>
      </g>
    );
  }
  if (t < snore) {
    const v = knock(fly(t, [[notes, 960, 640, 1.3], [snore, 960, 600, 1.14]]), t, w('not'), 16);
    return (
      <g>
        <Paint />
        <Leaf t={t} v={v} back={<Loud t={t} at={CR} x={FX} y={FY - 300} r={1300} w={30} />}>
          <Tune t={t} a={notes - 0.5} x={FX} y={FY - 260} n={16} s={2} R={960} />
          <Frog t={t} x={FX} y={FY} s={2.35} throat={k} feel={k > 0.15 ? 'shut' : 'joy'} />
        </Leaf>
      </g>
    );
  }
  if (t < end) {
    const v = knock(fly(t, [[snore, 1200, 600, 1.12], [end, 1330, 660, 1.36]]), t, w('noise.'), 12);
    return (
      <g>
        <Paint />
        <Room t={t} v={v} lift={Math.min(1, k * 1.05 + 0.06)} shake={k}>
          <Boy t={t} id="sleep" flip x={BEDX} y={BEDY - k * 22} gh={GH} mood="happy2" shut={1} a={k * -1.5} />
          <Quilt t={t} up={k * 40} />
          <Tune t={t} a={snore - 0.3} x={960} y={560} n={12} s={1.05} R={760} />
          <Zed t={t} x={1700} y={660} />
        </Room>
      </g>
    );
  }
  if (t < card) {
    const v = fly(t, [[end, 1150, 680, 1.3], [w('pond') + 0.3, 960, 570, 1.02], [card + 1, 960, 550, 1.05]]),
      web = during(t, w('is', 2) + 0.05, w('balance.') + 0.25, 0.5, 0.5);
    return (
      <g>
        <Paint />
        <Home t={t} v={v} k={k} CR={CR} a={end - 9} net={web} />
        <Balance t={t} a={w('pond') - 0.15} />
        <Say t={t} a={w('balance.') - 0.05} x={1190} y={150} s={180} c="#e0387a">
          in balance
        </Say>
      </g>
    );
  }
  const CC = [0, 1, 2, 3, 4].map((i) => card + 0.95 + i * 0.4).concat([3.4, 4.4, 5.4, 6.2, 7].map((q) => card + q)),
    kk = croak(t, CC, 0.5),
    rise = popIn(t, card + 0.6, 0.5);
  return (
    <g>
      <Paint />
      <Place id="bedroom_blur" v={{cx: 960 + sn(t, 9) * 30, cy: 540, z: 1.1}} d={1} />
      <Motes t={t} n={30} c="#fff3c4" o={0.8} />
      <Loud t={t} at={CC} x={1650} y={860} r={420} w={18} />
      <Tune t={t} a={card + 1} x={1650} y={800} n={9} s={1.25} R={620} />
      <Recap t={t} a={card} rows={['Producers make food. Consumers eat others.', 'A food chain shows who eats whom.', 'Crossing food chains make a food web.', 'Lose one animal, and both sides change.', 'Decomposers return nutrients to the soil.']} />
      <Frog t={t} x={1650} y={1062 + (1 - rise) * 420} s={1.25} throat={kk} feel={kk > 0.15 ? 'shut' : 'joy'} />
    </g>
  );
};
/* notes that pour out of the frog instead of noise */
const Tune: React.FC<{t: number; a: number; x: number; y: number; n: number; s: number; R: number}> = ({t, a, x, y, n, s, R}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = ((t - a) * 0.75 + i / n) % 1,
        g = -Math.PI * (0.06 + 0.88 * rnd(i * 3.3));
      if (t < a || (t - a) * 0.75 < q) return null;
      return <Note key={i} k={i} x={x + Math.cos(g) * R * q} y={y + Math.sin(g) * R * 0.62 * q + sn(t, 0.9, i * 0.2) * 16} s={s * (0.4 + 0.6 * q)} a={sn(t, 1.2, i * 0.3) * 18} c={['#f2719f', '#ffcf3f', '#6cc4f5', '#8fd94f'][i % 4]} o={cl(q * 6) * cl((1 - q) * 4)} />;
    })}
  </g>
);
/* everyone is back at the pond */
const Home: React.FC<{t: number; v: View; k: number; CR: number[]; a: number; net?: number}> = ({t, v, k, CR, a, net = 0}) => {
  const sn1 = pr(t, a + 0.05, a + 0.7, (x) => 1 - (1 - x) ** 1.5),
    eg = pr(t, a + 0.1, a + 0.75, eo),
    th = (i: number) => pr(t, a + 0.5 + i * 0.1, a + 0.75 + i * 0.1, eo),
    SX = 700,
    SY = 588;
  const C = [bend([190, 560], [440, 520], 50), bend([548, 585], [LX - 74, LY - 74], 105), bend([LX - 20, LY - 145], [SX + 90, SY - 80], 60), bend([SX, SY - 180], [628, 262], 30)];
  return (
    <Pond t={t} v={v}>
      <path d="M470 312Q590 292 740 304" stroke="#6b4a34" strokeWidth={17} strokeLinecap="round" fill="none" />
      <path d="M470 308Q590 288 736 300" stroke="#a87a55" strokeWidth={7} strokeLinecap="round" fill="none" />
      {C.map((c, i) => (
        <Thread key={i} t={t} c={c} p={th(i)} w={9} n={3} gold={net} />
      ))}
      {net > 0 && (
        <g opacity={net}>
          <Thread t={t} c={bend([1604, 610], [1190, 420], 60)} p={net} w={7} n={3} bows={false} gold={1} />
          <Thread t={t} c={bend([1190, 380], [LX + 30, LY - 130], -40)} p={net} w={7} n={3} bows={false} gold={1} />
          <Thread t={t} c={bend([205, 560], [300, 610], 50)} p={net} w={7} n={1} bows={false} gold={1} />
          <Thread t={t} c={bend([335, 560], [590, 270], 60)} p={net} w={7} n={2} bows={false} gold={1} />
        </g>
      )}
      <Grass t={t} x={150} y={650} s={0.62} />
      <Rabbit t={t} x={320} y={690} s={0.75} feel="joy" />
      <Moth t={t} x={1190 + sn(t, 3.1) * 26} y={400 + sn(t, 1.9) * 18} s={0.85} seed={3} feel="joy" />
      {sn1 < 1 ? <Slither t={t} x={mix(-300, SX, sn1)} y={SY + 4} s={0.6} go={-sn1 * 2000} feel="joy" hat={1} bag /> : <Snake t={t} x={SX} y={SY} s={0.62} feel="joy" hat={1} lx={0.8} />}
      <Hopper t={t} x={480} y={606} s={0.82} feel={k > 0.4 ? 'wow' : 'joy'} />
      {eg < 1 ? <Glide t={t} x={mix(2000, 625, eg)} y={mix(-60, 230, eg)} s={mix(0.9, 0.6, eg)} flip flap={0.8} feel="joy" /> : <Eagle t={t} x={605} y={304} s={0.55} feel="joy" lx={0.6} ly={0.5} />}
      <Rings t={t} x={LX} y={LY + 6} r={230} />
      <Loud t={t} at={CR} x={LX} y={LY - 60} r={1300} w={24} life={1.1} />
      <Frog t={t} x={LX} y={LY} s={0.68} throat={k} feel={k > 0.2 ? 'shut' : 'joy'} />
    </Pond>
  );
};
/* balance is not standing still: every column sways a little */
const Balance: React.FC<{t: number; a: number}> = ({t, a}) => {
  if (t < a) return null;
  const h = (i: number) => 0.76 + 0.08 * sn(t, 2.2, i * 0.37);
  return (
    <Meter
      t={t}
      x={640}
      y={1000}
      s={0.92}
      a={a}
      cols={[
        {h: h(0), c: 'cBlade', name: 'grass', icon: <Grass t={t} x={0} y={0} s={0.28} shadow={false} />},
        {h: h(1), c: 'cHop', name: 'grasshoppers', icon: <Hopper t={t} x={0} y={2} s={0.56} feel="joy" shadow={false} />},
        {h: h(2), c: 'cFrog', name: 'frogs', icon: <Frog t={t} x={0} y={2} s={0.36} feel="joy" shadow={false} />},
        {h: h(3), c: 'cSnake', name: 'snakes', icon: <Snake t={t} x={-6} y={2} s={0.32} feel="joy" shadow={false} />},
        {h: h(4), c: 'cEagle', name: 'eagles', icon: <Eagle t={t} x={0} y={0} s={0.3} feel="joy" />},
      ]}
    />
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, from: ['#ffffff', 960, 935]},
  {C: S3, k: 'dis'},
  {C: S4, from: ['#ffd84a', 960, 620]},
  {C: S5, from: ['#d8dc4a', 620, 700]},
  {C: S6, from: ['#d8dc4a', 1100, 760]},
  {C: S7, k: 'dis'},
  {C: S8, from: ['#ff9fbf', 960, 620]},
  {C: S9, from: ['#bfe8cf', 960, 560]},
  {C: S10, from: ['#fff3b0', 960, 600]},
];
