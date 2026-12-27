// "Can a Plant Move When You're Not Looking?"  One scene per line of script.txt.
import React from 'react';
import {L, LE, Motes, Recap, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Beam, Bean, Board, Breeze, Button, Can, Cane, Car, Card, CatSit, CatWalk, Climber, Crumb, DESKPANES, Dusk, Dust, Embryo, Finger, Flower, Fly, Frond, Gauge, Grain, Green, Halo, Hud, Iris, Kid, Leaf, NAVY, PALE, Paint, Plant, Pod, Pom, Pot, REST, ROOT, Race, SILLPANES, Shot, Swish, Tube, UpArrow, Water, Word, Worm, Wound,
  at, climb, during, fast, fingerAt, grown, helix, lin, on, onFor, popIn, ran, seen, shape, smooth, soilAt, spine, through, type LeafSpec, type PlantSpec, type Pt,
} from './cast';

type T = {t: number};
const hump = (t: number, a: number, d: number) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));

/* 0  I am a bean. I am moving right now. You have not noticed. */
const S0: React.FC<T> = ({t}) => {
  const mov = wd(0, 'moving'),
    wide = wd(0, 'You') - 0.15,
    nob = wd(0, 'Nobody'),
    BX = 1040,
    BY = 978;
  const v = fly(t, [[0, BX - 10, BY - 30, 6.4], [1.6, BX, BY - 26, 5.2], [mov + 0.1, BX + 40, BY - 30, 4.3], [wide, BX + 46, BY - 30, 4.5], [wide + 0.75, 930, 610, 1.24], [nob, 900, 650, 1.4], [LE(0) + 1.3, 880, 670, 1.55]]);
  // the fly: lands on the bean, then goes round the boy, then parks on his nose
  const nap = pr(t, nob, nob + 0.9),
    lap = (t - 4.1) * 3.1,
    gh = 1060,
    kx = 716,
    base = 942 + 322 * (gh / 1655),
    [nx, ny] = at('stare', kx, base, gh, 486, 250),
    noseX = nx + nap * 34,
    noseY = ny + nap * 52;
  const fx = t < 3.6 ? kf(t, [[0.5, 1250], [1.25, 1010], [1.5, 1022], [2.6, 1022], [3.6, 1060]]) : t < 7.1 ? mix(1060, 850, pr(t, 3.6, 4.2)) + Math.cos(lap) * 250 * cl((t - 3.6) * 1.6) * cl((7.1 - t) * 1.6) + (t > 6.4 ? (noseX - 850) * pr(t, 6.4, 7.1) : 0) : noseX;
  const fy = t < 3.6 ? kf(t, [[0.5, 830], [1.25, 935], [1.5, 941], [2.6, 941], [3.6, 860]]) : t < 7.1 ? mix(860, 640, pr(t, 3.6, 4.2)) + Math.sin(lap) * 90 * cl((7.1 - t) * 1.6) + (t > 6.4 ? (noseY - 640) * pr(t, 6.4, 7.1) : 0) : noseY;
  const sits = during(t, 1.45, 2.65) || t > 7.1;
  return (
    <g>
      <Paint />
      <Shot id="desk" v={v} blur>
        <Race t={t} id="c0" x0={1040} x1={1930} y0={0} y1={460} panes={DESKPANES} n={5} k={0.6} />
        <clipPath id="behind0">
          <rect x={0} y={0} width={1920} height={944} />
        </clipPath>
        <g clipPath="url(#behind0)" opacity={t > wide - 0.05 ? 1 : 0}>
          <Kid t={t} id="stare" x={kx - nap * 8} y={base + nap * 44 + sn(t, 3) * 2} gh={gh} a={nap * 7} mood="calm" lx={nap > 0.1 ? 0.6 : cl((fx - kx) / 260, -1, 1)} ly={cl((fy - 720) / 200, -1, 1)} shut={nap} />
        </g>
        <path d="M560 944H900" stroke="#8a6a4a" strokeWidth={3} opacity={t > wide ? 0.5 : 0} />
        <Bean t={t} x={BX} y={BY} s={0.72} shadow={1} look={during(t, mov + 0.5, wide) ? 'side' : 'flat'} lx={during(t, mov + 0.5, wide) ? 1 : cl((fx - BX) / 200, -1, 1) * (t < 3 ? 0.7 : 0)} ly={during(t, 0.9, mov) ? -0.6 : 0} brow={hump(t, 1.2, 0.5) * 6 + hump(t, wd(0, 'worry'), 0.5) * 6} />
        <Fly t={t} x={fx} y={fy} s={t < 3.6 ? 0.42 : 0.85} rest={sits} a={sits && t > 7 ? 0 : sn(t, 0.7) * 18} />
      </Shot>
      {during(t, mov - 0.05, wide + 0.1) && (
        <g transform={`translate(1500 420) scale(${popIn(t, mov - 0.05) * (1 - pr(t, wide - 0.1, wide + 0.1))}) translate(-1500 -420)`}>
          <Gauge t={t} x={1500} y={420} s={1.25} />
        </g>
      )}
      <Motes t={t} n={26} c="#fff7d0" o={0.8} r={3.4} />
    </g>
  );
};

/* 1  Your toy car can race. I just sit here. So which of us is living? */
const S1: React.FC<T> = ({t}) => {
  const race = wd(1, 'race'),
    sill = wd(1, 'So') - 0.2,
    drop = wd(1, 'Careful'),
    hit = drop + 0.42,
    leap = wd(1, 'fast-forward') + 0.1,
    press = wd(1, 'first');
  if (t < sill) {
    const v = knock(fly(t, [[8, 960, 640, 1.22], [wd(1, 'car') + 0.1, 960, 600, 1.05], [race + 0.5, 980, 620, 1.12], [wd(1, 'just'), 960, 900, 2.3], [sill + 0.3, 970, 915, 2.7]]), t, race + 0.72, 12);
    // in from the left behind the bean, round it, and a hard stop nose to nose
    const x = kf(t, [[wd(1, 'toy') - 0.25, -260], [wd(1, 'car') + 0.18, 1560], [race + 0.02, 420], [race + 0.24, 420], [race + 0.7, 850]], (q) => (q < 0.5 ? 2 * q * q : 1 - (1 - q) ** 2 * 2)),
      y = kf(t, [[wd(1, 'car'), 962], [wd(1, 'car') + 0.4, 1034], [race, 1034], [race + 0.6, 1006]]),
      dir = kf(t, [[wd(1, 'car') + 0.1, 1], [wd(1, 'car') + 0.28, -1], [race, -1], [race + 0.2, 1]]),
      moving = t < race + 0.7,
      rev = during(t, wd(1, 'just') - 0.1, sill) ? 0.4 + 0.6 * Math.abs(sn(t, 0.9)) : moving ? 0.8 : 0.2,
      car = <Car t={t} x={x} y={y} s={0.82} dir={dir} roll={x * 2.2} rev={rev} tilt={moving ? -dir * 3 : -hump(t, wd(1, 'sit'), 0.3) * 9} lx={0.7} look="cool" squash={hump(t, race + 0.68, 0.25)} />;
    return (
      <g>
        <Paint />
        <Shot id="desk" v={v} blur>
          <Race t={t} id="c1" x0={1040} x1={1930} y0={0} y1={460} panes={DESKPANES} n={5} k={0.6} />
          {y < 1000 && car}
          <Bean t={t} x={1070} y={972} s={0.72} shadow={1} look={t > race + 0.7 ? 'side' : 'flat'} lx={t > race + 0.7 ? -1 : cl((x - 1070) / 300, -1, 1)} brow={hump(t, wd(1, 'here'), 0.45) * 6} />
          {y >= 1000 && car}
          {[0, 1, 2, 3, 4].map((i) => <Dust key={i} t={t} a={wd(1, 'car') + 0.15 + i * 0.07} x={1500 - i * 120} y={1030} r={80} n={6} way={1} />)}
          <Dust t={t} a={race + 0.62} x={760} y={1010} r={150} n={12} way={-1} />
          {moving && [0, 1, 2, 3].map((i) => <path key={i} d={`M${x - dir * (150 + i * 34)} ${y - 20 - i * 26}h${-dir * (90 + 40 * rnd(i + Math.floor(t * 20)))}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity=".85" />)}
        </Shot>
        <Motes t={t} n={22} c="#fff7d0" o={0.8} r={3.4} />
        <Swish t={t} a={sill} />
      </g>
    );
  }
  const v = knock(knock(fly(t, [[sill - 0.2, 980, 760, 1.42], [sill + 1, 960, 720, 1.24], [drop, 960, 720, 1.26], [hit + 0.3, 960, 760, 1.3], [press, 1000, 780, 1.36], [press + 0.35, 1010, 740, 1.2], [16.0, 1400, 960, 2.7], [16.6, 1400, 960, 2.9]]), t, hit, 26), t, press, 20);
  const by = mix(-260, 1032, pr(t, drop - 0.05, hit, ei)),
    down = t > press ? 1 : 0,
    jump = cl((t - leap) / (press - leap)),
    air = Math.sin(jump * Math.PI),
    cx = t < leap - 0.5 ? 560 : t < leap ? mix(560, 480, pr(t, leap - 0.5, leap)) : mix(480, 960, jump),
    cy = t < leap ? 1022 : mix(1022, 1032 - 118 + down * 30, jump) - air * 230,
    jolt = hump(t, hit, 0.4);
  return (
    <g>
      <Paint />
      <Shot id="sill" v={v} back={<Race t={t} id="c2" x0={740} x1={1930} y0={0} y1={340} panes={SILLPANES} n={6} k={0.62} />}>
        <Board t={t} x={960} y={500 + jolt * 8} s={1.16} a={jolt * 2.5} legs rows={[{name: 'moves', at: sill - 1, car: '1', bean: '0', carAt: wd(1, 'which'), beanAt: wd(1, 'living')}]} />
        {t < leap && <Car t={t} x={cx} y={cy - jolt * 46} s={0.86} roll={cx * 3} rev={t > leap - 0.6 ? 1 : 0.3} look={during(t, drop, leap - 0.4) ? 'wow' : 'cool'} lx={t > drop ? 1 : 0.5} squash={hump(t, leap - 0.25, 0.3)} />}
        <Bean t={t} x={1400} y={988 - jolt * 26} s={1.02} shadow={1} look={t > drop ? 'side' : 'flat'} lx={t > drop ? -1 : 0} brow={hump(t, wd(1, 'living'), 0.6) * 8 + hump(t, drop, 0.4) * 5} seed={1} />
        {t > drop - 0.05 && <Button t={t} x={960} y={by} s={0.95} down={down} />}
        {t >= leap && <Car t={t} x={cx} y={cy} s={0.86} roll={cx * 3} tilt={-air * 16 * Math.cos(jump * Math.PI)} look={t > press ? 'wow' : 'cool'} lx={0.8} squash={hump(t, press, 0.3) * 1.4} />}
        <Dust t={t} a={hit} x={960} y={1036} r={260} n={16} />
        <Dust t={t} a={leap} x={460} y={1026} r={130} n={9} way={-1} />
        {during(t, press, press + 0.5) && <circle cx={960} cy={940} r={(t - press) * 1500} fill="none" stroke="#ffd955" strokeWidth={40 * (1 - (t - press) / 0.5)} opacity={0.8} />}
      </Shot>
      <Dusk t={t} />
      <Swish t={t} a={sill} />
      <Hud t={t} a={press + 0.12} />
    </g>
  );
};

/* the pot on the balcony, and where the boy's hand is when he stands beside it */
const PX = 860,
  PY = 1034,
  PW = 236;
const [SX, SY] = soilAt(PX, PY, PW);
const STONES: [number, number, number, string][] = [
  [-78, 0, 17, '#c9b79c'],
  [-49, 7, 13, '#b7a7b8'],
  [46, 6, 15, '#d8c7a4'],
  [76, -1, 18, '#b9aeb0'],
  [-22, -9, 9, '#cdbd9e'],
];
const Balcony: React.FC<{t: number; v: View; id: string; children: any}> = ({t, v, id, children}) => (
  <Shot id="balcony" v={v} back={<Race t={t} id={id} x0={410} x1={1470} y0={0} y1={400} n={6} k={0.95} />}>
    {children}
  </Shot>
);

/* 2  Day one. I look like a small stone. But inside me is a tiny plant, called an embryo. */
const S2: React.FC<T> = ({t}) => {
  const let_ = 16.5,
    land = 16.92,
    dive = wd(2, 'inside') - 0.05,
    emb = wd(2, 'embryo'),
    wat = wd(2, 'water'),
    air = wd(2, 'air');
  const gh = 830,
    bx = 640,
    [hx, hy] = at('water', bx, PY + 6, gh, 792, 790);
  const v = fly(t, [[16, 800, 610, 1.06], [land + 0.2, 830, 680, 1.2], [wd(2, 'look'), SX, SY - 14, 4.6], [wd(2, 'stone') + 0.2, SX + 4, SY - 10, 5.2], [dive, SX + 2, SY - 14, 5.6], [dive + 0.55, SX, SY - 14, 14]]);
  const fall = cl((t - let_) / (land - let_)),
    b1 = hump(t, land, 0.3),
    ex = mix(hx + 4, SX, cl(fall * 1.1)),
    ey = t < let_ ? hy + 20 : mix(hy + 20, SY - 20, fall * fall) - b1 * 44,
    ea = t < let_ ? 0 : mix(0, 540, pr(t, let_, land + 0.3, (q) => 1 - (1 - q) ** 1.6)) - 360 * (t > land + 0.3 ? 1 : 0);
  const p = pr(t, dive + 0.02, dive + 0.55, ei),
    [ix, iy] = seen(v, SX, SY - 20),
    v2 = fly(t, [[dive, 960, 760, 2.2], [dive + 1.2, 940, 720, 1.42], [emb, 960, 640, 1.16], [wat, 1060, 640, 1.14], [air, 880, 640, 1.14], [LE(2) + 0.7, 960, 800, 1.5]]);
  const knockX = 1480 + Math.max(0, sn(t, 0.3)) * 34 * (during(t, wat + 0.3, wat + 1.1) ? 1 : 0);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Balcony t={t} v={v} id="c3">
          <Kid t={t} id="water" x={bx} y={PY + 6} gh={gh} mood={t > land ? 'happy2' : 'calm'} lx={0.8} ly={0.7} a={hump(t, land, 0.4) * -1.5} />
          <Pot x={PX} y={PY} w={PW} />
          {STONES.map(([x, y, r, c], i) => (
            <g key={i} transform={`translate(${SX + x} ${SY + y - 4 - hump(t, land + 0.02 * i, 0.22) * 16})`}>
              <ellipse rx={r} ry={r * 0.7} fill={c} stroke="#5a4636" strokeWidth={1.6} />
              <ellipse cx={-r * 0.3} cy={-r * 0.3} rx={r * 0.35} ry={r * 0.16} fill="#fff" opacity=".6" transform="rotate(-18)" />
            </g>
          ))}
          <Bean t={t} x={ex} y={ey} s={0.3} a={ea} look={t < wd(2, 'stone') - 0.05 && t > land + 0.2 ? 'shut' : t < land ? 'wide' : 'flat'} seed={2} brow={hump(t, wd(2, 'stone'), 0.6) * 9} />
          {t > land && <path d={`M${SX - 26} ${SY - 4}q13 -7 26 -1q14 -7 27 1q-26 9 -53 0z`} fill="#8a5a38" />}
          <Dust t={t} a={land} x={SX} y={SY - 6} r={70} n={10} c="#c08c5e" />
        </Balcony>
      )}
      <Iris id="i2" x={ix} y={iy} p={p}>
        <Shot id="seedroom" v={v2}>
          <Halo x={960} y={640} r={620} o={0.75} />
          <Breeze t={t} x={mix(-420, 330, pr(t, air - 0.35, air + 0.3, back))} y={690} s={0.95} />
          <Water t={t} x={mix(2140, knockX, pr(t, wat - 0.35, wat + 0.2, back))} y={866 - Math.abs(sn(t, 0.9)) * 18} r={62} face lx={-1} a={-6} />
          {during(t, wat + 0.3, wat + 1.2) && [0, 1, 2].map((i) => <path key={i} d={`M${1360 - i * 22} ${800 + i * 14}a60 60 0 0 0 0 ${76 - i * 28}`} stroke="#6db6e0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={Math.max(0, sn(t, 0.3))} />)}
          <Embryo t={t} x={930} y={975} s={1.4} roll={pr(t, wd(2, 'tiny') - 0.1, wd(2, 'plant') + 0.45, lin)} look={t > air + 0.25 ? 'open' : 'shut'} />
        </Shot>
        <Motes t={t} n={34} c="#fffef2" o={0.95} r={5} />
        <Word t={t} a={emb - 0.15} b={LE(2) + 0.45} x={1010} y={215} s={150} c="#3f9b36">
          embryo
        </Word>
      </Iris>
      <Hud t={t} />
    </g>
  );
};

/* the root and the neck of the shoot, as one line from the seed, over the top, and down.
   up = how far the neck has pushed towards the surface. The lower part of the root never moves once it has grown */
const SEED: [number, number, number] = [950, 432, 1.55];
const bendPath = (up: number): Pt[] =>
  through([
    [950, 392],
    [951, mix(332, 268, up)],
    [mix(984, 976, up), mix(262, 130, up)],
    [mix(1056, 1052, up), mix(228, 42, up)],
    [mix(1128, 1130, up), mix(266, 132, up)],
    [1158, mix(362, 290, up)],
    [1166, 470],
    [1156, 610],
    [1164, 760],
    [1152, 900],
    [1160, 1130],
  ], 14);
/** what is under the garden: the light shaft, and the days going by up there */
const Under: React.FC<{t: number; v: View; children: any; back?: any}> = ({t, v, children, back: far}) => (
  <Shot id="underground" v={v} back={far}>
    <Halo x={960} y={60} r={700} o={0.62} />
    {children}
  </Shot>
);

/* 3  You water me. My hard seed coat goes soft. A few days later, crack. That is germination. */
const S3: React.FC<T> = ({t}) => {
  const pour = wd(3, 'You') - 0.05,
    dive = wd(3, 'hard') - 0.25,
    soft = wd(3, 'soft'),
    few = wd(3, 'few'),
    crack = wd(3, 'crack'),
    wake = wd(3, 'wakes'),
    ger = wd(3, 'germination'),
    dark = wd(3, 'It') - 0.2,
    no = wd(3, 'no');
  const gh = 830,
    bx = 520,
    [hx, hy] = at('water', bx, PY + 6, gh, 780, 760),
    tilt = kf(t, [[pour - 0.4, -6], [pour + 0.15, 26], [dive + 0.4, 30]]),
    g = (tilt * Math.PI) / 180,
    mx = hx + (172 * Math.cos(g) - 66 * Math.sin(g)) * 0.92,
    my = hy + (172 * Math.sin(g) + 66 * Math.cos(g)) * 0.92;
  const v = fly(t, [[25.2, 760, 600, 1.08], [wd(3, 'me'), 810, 660, 1.2], [dive, SX, SY - 20, 3.2], [dive + 0.5, SX, SY, 9]]),
    p = pr(t, dive + 0.05, dive + 0.5, ei),
    [ix, iy] = seen(v, SX, SY);
  const vis = pr(t, few, crack, lin),
    swell = pr(t, soft, crack),
    v2 = knock(fly(t, [[dive, 960, 420, 1.5], [soft, 960, 700, 1.3], [few, 960, 690, 1.22], [crack - 0.15, 960, 700, 1.5], [crack + 0.3, 960, 660, 1.2], [wake + 0.3, 960, 640, 1.34], [ger, 960, 560, 1.06], [dark + 0.4, 960, 540, 1.04]]), t, crack, 34, 0.6),
    open = kf(t, [[crack, 0], [crack + 0.18, 0.42], [wake + 0.5, 0.62]], eo),
    nub = kf(t, [[crack + 0.05, 0], [crack + 0.4, 60], [ger, 74], [ger + 0.4, 96]], eo);
  const day1 = fast(t) ? 0.5 - 0.5 * Math.cos(vis * 4 * Math.PI * 2) : 0,
    look = during(t, crack + 0.1, crack + 0.9) || during(t, wake, wake + 0.6) ? 'wide' : 'flat';
  const v3 = fly(t, [[dark, 760, 540, 1.24], [wd(3, 'here') + 0.2, 820, 510, 1.5], [wd(3, 'mind') - 0.1, 920, 440, 2.3], [wd(3, 'bean'), 910, 450, 2.1], [no, 880, 480, 1.4], [wd(3, 'start'), 980, 400, 1.7], [40.2, 1010, 390, 1.75]]),
    lamp = t < no ? 1 : 0,
    worm = mix(-260, 560, pr(t, dark + 0.1, wd(3, 'here') + 0.2, eo));
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Balcony t={t} v={v} id="c4">
          <Kid t={t} id="water" x={bx} y={PY + 6} gh={gh} mood="happy2" lx={0.8} ly={0.8} a={sn(t, 1.4) * 0.8} />
          <Pot x={PX} y={PY} w={PW} damp={pr(t, pour + 0.4, dive + 0.3)} />
          {[...Array(22)].map((_, i) => {
            const q = (t * 2.1 + i / 22) % 1,
              s0 = (i % 4) - 1.5;
            return t < pour + 0.12 + q * 0.4 ? null : <Water key={i} x={mix(mx + s0 * 5, SX + s0 * 22, q)} y={mix(my, SY - 4, q * q * 0.75 + q * 0.25)} r={6 + 3 * rnd(i)} />;
          })}
          {[...Array(7)].map((_, i) => {
            const q = (t * 3 + rnd(i)) % 1;
            return t < pour + 0.6 ? null : <circle key={i} cx={SX + (rnd(i * 3) - 0.5) * 150 + (rnd(i) - 0.5) * 60 * q} cy={SY - 26 * Math.sin(q * Math.PI)} r={4 * (1 - q * 0.5)} fill="#bfeaff" stroke="#1f6fa5" strokeWidth={1.5} />;
          })}
          <Can x={hx} y={hy} s={0.92} a={tilt} />
        </Balcony>
      )}
      <Iris id="i3" x={ix} y={iy} p={p} c="#bfeaff">
        {t < dark ? (
          <Under t={t} v={v2}>
            <rect x={-200} y={-200} width={2400} height={1500} fill="#8ea6ff" opacity={0.3 * day1} style={{mixBlendMode: 'multiply'}} />
            {/* the drops race each other down */}
            {[...Array(9)].map((_, i) => {
              const a = dive + 0.05 + i * 0.16,
                q = cl((t - a) / 0.75),
                x = 960 + ((i % 5) - 2) * 84;
              return q <= 0 || q >= 1 ? null : <Water key={i} x={mix(x * 0.6 + 384, x, q)} y={mix(-60, 640 + Math.abs(i % 5 - 2) * 26, q * q)} r={i % 3 ? 26 : 36} face={i % 3 === 0} t={t} />;
            })}
            <Crumb t={t} x={470} y={928} r={66} a={mix(0, 172, pr(t, wd(3, 'soft') + 0.2, wd(3, 'few'), back))} lx={1} wow={t > crack} />
            <Crumb t={t} x={330} y={980} r={46} seed={3} lx={1} a={sn(t, 3) * 4} wow={t > crack} />
            <Crumb t={t} x={mix(1400, 1660, pr(t, ger + 0.5, dark, eio))} y={940 - Math.abs(Math.sin(t * 9)) * (during(t, ger + 0.5, dark) ? 18 : 0)} r={74} seed={2} lx={-1} ly={t > ger - 0.2 ? -1 : 0} wow={during(t, crack, wake) || during(t, ger, ger + 0.8)} />
            <ellipse cx={960} cy={908} rx={230} ry={22} fill="#7a4a1c" opacity=".3" />
            {nub > 0 && <Tube pts={through([[960, 700 - swell * 18], [962, 690 - swell * 18 - nub * 0.6], [972 + nub * 0.1, 680 - swell * 18 - nub]], 10)} w={(u) => mix(54, 26, u * u)} c={ROOT} line={6} />}
            <g transform={`translate(${fast(t) ? Math.sin(t * 60) * (2 + 5 * vis) : 0} 0)`}>
              <Bean t={t} x={960} y={772 - swell * 10} s={2.65 + swell * 0.35} a={180 + sn(t, 3.3) * 1.2 + hump(t, crack, 0.3) * 5} look={look} open={open} wrinkle={pr(t, soft - 0.4, soft + 0.4) * (1 - pr(t, few, crack))} brow={hump(t, soft, 0.5) * 8} />
            </g>
            {[...Array(10)].map((_, i) => {
              const a = dive + 0.75 + i * 0.13,
                q = cl((t - a) / 0.5);
              return q <= 0 || q >= 1 ? null : <circle key={i} cx={960 + (rnd(i) - 0.5) * 340 * (0.6 + q)} cy={660 - 70 * Math.sin(q * Math.PI)} r={9 * (1 - q)} fill="#bfeaff" stroke="#1f6fa5" strokeWidth={3} />;
            })}
            {t > crack && t < crack + 0.9 && [...Array(12)].map((_, i) => {
              const q = (t - crack) / 0.9,
                a = -Math.PI * (0.06 + 0.88 * rnd(i * 3 + 2)),
                far = 0.5 + 0.8 * rnd(i * 7);
              return <path key={i} d="M-14 -8L12 -11L6 13Z" fill="#e2513a" stroke="#46180f" strokeWidth={4} strokeLinejoin="round" transform={`translate(${960 + Math.cos(a) * 620 * far * (1 - (1 - q) ** 2)} ${680 + Math.sin(a) * 420 * far * (1 - (1 - q) ** 2) + q * q * 420}) rotate(${q * 500 + i * 40}) scale(${1.5 - q})`} />;
            })}
          </Under>
        ) : (
          <Under t={t} v={v3}>
            <ellipse cx={952} cy={506} rx={118} ry={12} fill="#7a4a1c" opacity=".3" />
            <rect x={-200} y={-200} width={2400} height={1500} fill="#a99cff" opacity={0.27 * pr(t, dark, wd(3, 'dark')) * (1 - 0.7 * pr(t, no + 0.6, 40.2))} style={{mixBlendMode: 'multiply'}} />
            <Halo x={950} y={440} r={420} o={lamp * 0.8 * pr(t, wd(3, 'dark'), wd(3, 'here'))} />
            <Tube pts={grown(bendPath(0), mix(0.05, 0.16, pr(t, no - 0.2, 40.2, eio)))} w={(u) => mix(34, 20, u * u)} c={ROOT} line={5} />
            <Bean t={t} x={SEED[0]} y={SEED[1]} s={SEED[2]} a={180} open={0.62} look={t < no && t > wd(3, 'here') ? 'side' : 'flat'} lx={t < no + 0.4 ? 1 : 0} brow={hump(t, wd(3, 'mind'), 0.6) * 9} />
            <Worm t={t} x={worm} y={668} s={0.86} on={lamp} go={t < wd(3, 'here') + 0.2 ? 1 : 0.2} look={t > no ? 'wow' : 'calm'} />
            <Crumb t={t} x={1500} y={650} r={48} seed={4} lx={-1} a={168} />
          </Under>
        )}
        <Motes t={t} n={34} c="#fff3c2" o={0.9} r={5} vy={8} />
        <Word t={t} a={ger - 0.25} b={dark - 0.02} x={960} y={290} s={158} c="#3f9b36">
          germination
        </Word>
        {t > no - 0.1 && (
          <Card t={t} a={no - 0.1} x={1430} y={250} s={50}>
            light? not needed yet
          </Card>
        )}
        <Swish t={t} a={dark} c="#fff3d0" />
      </Iris>
      <Hud t={t} />
    </g>
  );
};

/* 4  My root goes down. My shoot goes up. You planted me upside down, by the way. */
const S4: React.FC<T> = ({t}) => {
  const root = wd(4, 'root'),
    down = wd(4, 'down'),
    shoot = wd(4, 'shoot'),
    up = wd(4, 'up'),
    flip = wd(4, 'upside') - 0.12,
    unflip = wd(4, 'complain') + 0.1,
    bent = wd(4, 'bent');
  const p = kf(t, [[root - 0.25, 0.16], [root + 0.42, 0.25], [down - 0.05, 0.265], [down + 0.35, 0.47], [shoot, 0.84], [flip, 0.93], [unflip, 0.93], [bent, 1]]),
    rise = kf(t, [[shoot - 0.1, 0], [up + 0.45, 0.82], [unflip, 0.82], [bent + 0.4, 1]]),
    path = grown(bendPath(rise), p),
    tip = path[path.length - 1],
    roll = 180 * pr(t, flip, flip + 0.5, back) - 180 * pr(t, unflip, unflip + 0.55, back);
  const v0 = fly(t, [[40, 1010, 420, 1.24], [down - 0.1, 1030, 330, 1.45], [down + 0.5, 1080, 540, 1.2], [shoot - 0.1, 1040, 470, 1.16], [up + 0.1, 1010, 380, 1.24], [flip, 970, 405, 1.3], [unflip, 970, 415, 1.38], [unflip + 0.6, 1010, 480, 1.1], [LE(4) + 0.9, 1040, 420, 1.2]]),
    v = {...v0, r: 0},
    g = (roll * Math.PI) / 180,
    cover = Math.abs(Math.cos(g)) + (Math.abs(Math.sin(g)) * 16) / 9;
  const glow = pr(t, wd(4, 'just') - 0.1, bent + 0.2, lin);
  return (
    <g>
      <Paint />
      <g transform={`rotate(${roll + (v0.r || 0)} 960 540) translate(960 540) scale(${cover}) translate(-960 -540)`}>
        <Under t={t} v={v}>
          <ellipse cx={952} cy={506} rx={118} ry={12} fill="#7a4a1c" opacity=".3" />
          {/* side roots */}
          {[[0.62, 1, 100], [0.7, -1, 120], [0.8, 1, 130], [0.88, -1, 90]].map(([u, d, len], i) => {
            const q = pr(t, shoot - 0.2 + i * 0.25, shoot + 1 + i * 0.25, eo);
            if (q <= 0 || p < u + 0.03) return null;
            const a = on(bendPath(rise), u);
            return <Tube key={i} pts={spine(a[0], a[1], len * q, (k) => 180 - d * (74 - 40 * k), 12)} w={(k) => mix(11, 4, k)} c={ROOT} line={3} />;
          })}
          <Tube pts={path} w={(u) => mix(34, 24, u) * (u > 0.97 ? 1 - (u - 0.97) * 8 : 1)} c={ROOT} line={5} />
          {(() => {
            const full = bendPath(rise),
              n = Math.min(path.length - 1, 74);
            return t > shoot - 0.3 ? <g opacity={pr(t, shoot - 0.3, shoot + 0.3)}><Tube pts={full.slice(0, Math.max(3, n))} w={(u) => mix(35, 31, u)} c={PALE} line={5} /></g> : null;
          })()}
          {glow > 0 && (
            <path d={'M' + grown(bendPath(rise), glow * p).map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')} stroke="#ffc928" strokeWidth={17} fill="none" strokeLinecap="round" strokeDasharray="26 22" strokeDashoffset={-t * 60} />
          )}
          {/* it signals before it turns */}
          {during(t, root + 0.1, down + 0.45) && (
            <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${tip[2]})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
              {[0, 1, 2].map((i) => {
                const on_ = (t * 3.4 - i * 0.22 + 9) % 1 < 0.5;
                return (
                  <g key={i} transform={`translate(0 ${-40 - i * 34})`}>
                    <path d="M-24 12L0 -12L24 12" stroke={NAVY} strokeWidth={22} />
                    <path d="M-24 12L0 -12L24 12" stroke={on_ ? '#ffd02e' : '#ff8a6b'} strokeWidth={12} />
                  </g>
                );
              })}
            </g>
          )}
          <Bean t={t} x={SEED[0]} y={SEED[1]} s={SEED[2]} a={180} open={0.62} look={during(t, wd(4, 'planted') + 0.3, flip) ? 'side' : 'flat'} lx={during(t, wd(4, 'planted') + 0.3, flip) ? -0.6 : t < flip ? -0.8 : 0} ly={t < flip ? 0.2 : 0} sticker={popIn(t, wd(4, 'planted')) * (1 - pr(t, unflip + 0.8, unflip + 1))} brow={hump(t, wd(4, 'way'), 0.5) * 9} />
          <Dust t={t} a={down + 0.55} x={1160} y={700} r={120} n={10} c="#e8c890" />
          <Dust t={t} a={up} x={1050} y={90} r={150} n={12} c="#e8c890" />
          <Crumb t={t} x={mix(1180, 1330, pr(t, down + 0.15, down + 0.5, back))} y={mix(872, 930, pr(t, down + 0.15, down + 0.5)) - hump(t, down + 0.15, 0.35) * 110} r={52} seed={5} lx={-1} ly={-0.8} wow={during(t, down, shoot)} />
          <Worm t={t} x={600} y={668} s={0.86} on={0} go={0.2} look={during(t, flip, unflip + 0.4) || during(t, down, down + 0.6) ? 'wow' : 'calm'} />
        </Under>
        <Motes t={t} n={34} c="#fff3c2" o={0.9} r={5} vy={8} />
      </g>
      <Card t={t} a={down} b={shoot - 0.12} x={1500} y={620} tx={seen(v, tip[0], tip[1])[0] + 30} ty={seen(v, tip[0], tip[1])[1] - 30} s={62}>
        root ↓
      </Card>
      <Card t={t} a={up - 0.2} b={flip - 0.05} x={1480} y={180} tx={seen(v, bendPath(rise)[42][0], 0)[0] + 20} ty={seen(v, 0, bendPath(rise)[42][1])[1] + 10} s={62}>
        shoot ↑
      </Card>
      <Hud t={t} />
    </g>
  );
};

/* 5  Now I am out, and I need sunlight to grow. The light is a stimulus. Leaning is my response. */
const WX = 880,
  WY = 1024,
  WW = 290;
const [LX, LY] = soilAt(WX, WY, WW);
const OUTSIDE = 'M772 186L1146 152V712L772 690ZM1206 150L1722 104V768L1206 738ZM1788 112L1930 104V790L1788 776Z';
const S5: React.FC<T> = ({t}) => {
  const out = wd(5, 'out'),
    sun = wd(5, 'sunlight') - 0.12,
    win = wd(5, 'The') - 0.12,
    lean = wd(5, 'lean'),
    big = wd(5, 'The', 2) - 0.1,
    stim = wd(5, 'stimulus'),
    resp = wd(5, 'response'),
    world = wd(5, 'In') - 0.12,
    chase = wd(5, 'this');
  // everything the plant does on the window sill, from one set of numbers
  const hook = 178 * (1 - pr(t, out - 0.05, out + 0.95, eio)) - hump(t, out + 0.95, 0.5) * 7,
    neck = kf(t, [[48.6, 26], [out - 0.05, 250], [out + 0.9, 236], [world, 250]]),
    tilt = kf(t, [[lean - 0.55, 0], [lean - 0.1, -9], [lean + 0.42, 38], [lean + 0.7, 33], [big + 0.4, 34], [chase, 48], [chase + 1.25, 68]]),
    run = pr(t, chase, chase + 1.3, (q) => q * q * (3 - 2 * q)),
    shoot = kf(t, [[out + 0.3, 4], [sun + 0.2, 90], [win, 110], [lean, 150], [big, 190], [chase, 230]]) + run * 270,
    wide = pr(t, out + 0.55, win + 0.3);
  const leaves: LeafSpec[] = [
    {u: 0.62 - run * 0.25, side: -1, L: 30 + 105 * wide + 20 * run, open: 0.12 + 0.88 * wide},
    {u: 0.62 - run * 0.25, side: 1, L: 30 + 105 * wide + 20 * run, open: 0.12 + 0.88 * wide},
    {u: 1, side: 1, L: 16 + 44 * pr(t, lean, chase) + 74 * run, open: 0.25 + 0.6 * run, kind: 'tri', spread: 18},
  ];
  const q: PlantSpec = {x: LX, y: LY + 4, neck, an: (u) => hook * smooth((u - 0.3) / 0.62) + tilt * 0.42 * smooth(u * 1.15), shoot, as: (u) => hook * (1 - u) + mix(tilt * 0.42, tilt, smooth(u * 1.5)) + tilt * 0.22 * u, w: 24, bs: 1.12, leaves},
    s = shape(q);
  const inLeaf = during(t, sun, win),
    closeUp = during(t, big, world);
  if (inLeaf) {
    const v = fly(t, [[sun, 860, 760, 1.5], [win + 0.1, 1060, 640, 1.14]]);
    return (
      <g>
        <Paint />
        <Shot id="leafhall" v={v}>
          {[[1420, 520], [1800, 480], [1215, 560], [530, 560], [720, 560], [140, 480]].map(([x, y], i) => (
            <Halo key={i} x={x} y={y} r={330} c="#f4ff9a" o={0.8 * pr(t, sun + 0.05 + i * 0.12, sun + 0.3 + i * 0.12)} />
          ))}
          <Beam t={t} id="b5a" x={820} y={920} fx={1990} fy={-60} w={330} o={pr(t, sun, sun + 0.4)} />
          {[[560, 960], [800, 990], [1060, 960], [1320, 1000], [1560, 960]].map(([x, y], i) => (
            <Green key={i} t={t} x={x} y={y} r={58} seed={i} joy={1} shades={pr(t, sun + 0.25 + i * 0.07, sun + 0.6 + i * 0.07, back)} />
          ))}
        </Shot>
        <Motes t={t} n={40} c="#fffde0" o={1} r={6} vx={-60} vy={40} />
        <Swish t={t} a={sun} c="#eaffc2" />
        <Swish t={t} a={win} />
        <Hud t={Math.min(t, 61.69)} />
      </g>
    );
  }
  if (closeUp) {
    const g = kf(t, [[big - 0.2, 12], [resp + 0.2, 46], [world, 50]]),
      Q: PlantSpec = {x: 770, y: 1190, neck: 470, an: (u) => g * 0.45 * smooth(u), shoot: 330, as: (u) => mix(g * 0.45, g * 1.05, smooth(u * 1.3)), w: 58, bs: 2.5, leaves: [
        {u: 0.6, side: -1, L: 300, open: 1},
        {u: 0.6, side: 1, L: 300, open: 1},
        {u: 1, side: 1, L: 120, open: 0.4, kind: 'tri', spread: 18},
      ]},
      z = shape(Q),
      v = fly(t, [[big, 900, 600, 1.3], [stim, 1010, 500, 1.12], [resp, 900, 560, 1.2], [world, 940, 540, 1.1]]),
      nk = z.neck[Math.floor(z.neck.length * 0.42)],
      [rx, ry] = seen(v, nk[0], nk[1]);
    return (
      <g>
        <Paint />
        <Shot id="skyroad" v={v} back={<Race t={t} id="c5b" x0={600} x1={1190} y0={0} y1={520} n={4} k={0.7} />}>
          <Beam t={t} id="b5b" x={mix(1240, 1000, 0.6)} y={640} fx={1860} fy={-160} w={250} o={0.95} />
          <path d="M770 1010V60" stroke="#fffdf6" strokeWidth={17} strokeDasharray="34 30" strokeLinecap="round" opacity={0.95 * pr(t, big + 0.2, big + 0.7)} />
          <Plant t={t} q={Q} look="flat" lx={1} ly={-0.7} line={6} wind={1.2} lit={0.25 + 0.2 * sn(t, 1.6)} brow={hump(t, resp, 0.6) * 7} />
          {t > wd(5, 'Leaning') - 0.1 && (() => {
            const k = pr(t, wd(5, 'Leaning') - 0.1, resp, eio),
              g = mix(2, 25, k),
              pt = (d: number, r: number) => [770 + Math.sin((d * Math.PI) / 180) * r, 1010 - Math.cos((d * Math.PI) / 180) * r],
              [x1, y1] = pt(g, 790),
              arc = `M770 220A790 790 0 0 1 ${x1} ${y1}`;
            return (
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                {[[NAVY, 32], ['#ff8a6b', 20]].map(([c, w]) => (
                  <g key={c} stroke={c as string} strokeWidth={w}>
                    <path d={arc} />
                    <path d="M-46 -34L0 0L-46 34" transform={`translate(${x1} ${y1}) rotate(${g})`} />
                  </g>
                ))}
              </g>
            );
          })()}
        </Shot>
        <Motes t={t} n={34} c="#fffde0" o={1} r={6} vx={-40} vy={36} />
        <Dusk t={t} o={0.2} />
        <Card t={t} a={stim - 0.1} x={1590} y={450} s={74} c="#ffe27a" tx={1560} ty={215}>
          STIMULUS
        </Card>
        <Card t={t} a={resp - 0.1} x={400} y={800} s={74} c="#cdf29a" tx={rx - 26} ty={ry}>
          RESPONSE
        </Card>
        <Swish t={t} a={big} />
        <Swish t={t} a={world} />
        <Hud t={Math.min(t, 61.69)} />
      </g>
    );
  }
  const slow = t >= world;
  const v = slow
      ? fly(t, [[world - 0.1, 1050, 600, 1.1], [chase, 1050, 620, 1.14], [chase + 0.35, 1060, 610, 1.2], [chase + 1.3, 1120, 590, 1.16]])
      : knock(fly(t, [[48.4, WX, 800, 2.1], [out, WX + 10, 720, 1.8], [sun, WX + 10, 640, 1.9], [win, 960, 620, 1.12], [wd(5, 'over') + 0.1, 1260, 540, 1.34], [wd(5, 'So') - 0.1, 940, 610, 1.24], [lean - 0.4, 940, 620, 1.28], [lean + 0.3, 1010, 600, 1.34], [big, 1040, 600, 1.4]]), t, lean + 0.42, 10),
    // the boy strolls past outside, at the only speed he knows; then the button goes down again
    stroll = 820 + (t - world) * 640 + (t > chase ? (t - chase) * 5200 : 0),
    raceX = kf(t, [[chase - 0.05, 300], [chase + 0.55, 1080], [chase + 1.0, 1300], [chase + 1.5, 1400]], lin),
    winX = 1500,
    touch = t > chase + 1.12;
  return (
    <g>
      <Paint />
      <Shot
        id="sill"
        v={v}
        back={
          <g>
            <Race t={t} id="c5" x0={740} x1={1930} y0={0} y1={340} panes={SILLPANES} n={6} k={0.62} />
            {slow && stroll < 2300 && (
              <g>
                <clipPath id="out5">
                  <path d={OUTSIDE} />
                </clipPath>
                <g clipPath="url(#out5)">
                  <Kid t={t} id="walk" x={stroll} y={1090 - Math.abs(Math.sin((t - world) * 6.5)) * 14} gh={840} mood="happy2" lx={0.9} a={Math.sin((t - world) * 6.5) * 1.6} />
                </g>
              </g>
            )}
          </g>
        }
      >
        <Beam t={t} id="b5" x={LX + 60} y={LY - 240} fx={1960} fy={-140} w={210} o={slow ? 0.55 : 0.8 * pr(t, win, win + 0.6)} />
        {slow && (
          <g>
            <path d={`M${winX} 1000V330`} stroke={NAVY} strokeWidth={17} strokeLinecap="round" />
            <path d={`M${winX} 1000V330`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
            {[...Array(12)].map((_, i) => (
              <rect key={i} x={winX + 6 + (i % 4) * 34 + sn(t, 0.7, -i * 0.05) * 3} y={334 + Math.floor(i / 4) * 34 + sn(t, 0.8, -(i % 4) * 0.16) * 8} width={34} height={34} fill={(i + Math.floor(i / 4)) % 2 ? '#fffdf6' : NAVY} stroke={NAVY} strokeWidth={2} />
            ))}
          </g>
        )}
        <Pot x={WX} y={WY} w={WW} a={hump(t, lean + 0.05, 0.4) * 2.4} />
        <clipPath id="soil5">
          <path d={`M-200 -400H2200V${LY + 1}H${LX + 118}Q${LX} ${LY + 22} ${LX - 118} ${LY + 1}H-200Z`} />
        </clipPath>
        <g clipPath="url(#soil5)">
          <Plant t={t} q={q} look={t < out + 0.4 ? 'shut' : during(t, out + 0.4, out + 0.95) ? 'wide' : t < win + 0.1 ? 'flat' : 'flat'} lx={t > win ? 1 : 0} ly={t > win ? -0.6 : 0} brow={hump(t, out + 0.45, 0.6) * 7 + hump(t, wd(5, 'So'), 0.4) * 8} />
        </g>
        <path d={`M${LX - 40} ${LY + 5}q12 -17 34 -11q24 -9 44 3q10 9 -8 13q-40 9 -70 -5z`} fill="#8a5a38" stroke="#5b3a24" strokeWidth={3} />
        <Dust t={t} a={out - 0.45} x={LX} y={LY - 6} r={120} n={12} c="#c08c5e" />
        {[0, 1, 2, 3].map((i) => <Dust key={i} t={t} a={lean - 0.02 + i * 0.07} x={WX - 90 - i * 26} y={WY - 4} r={150} n={8} way={-1} />)}
        {during(t, lean - 0.02, lean + 0.45) && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${s.mid[0] - 150 - i * 34} ${s.mid[1] - 190 + i * 66}q60 -8 ${120 + i * 14} 6`} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" />)}
        {t > chase - 0.05 && (
          <g>
            <Car t={t} x={raceX} y={1034} s={0.86} roll={raceX * 3} rev={1} look={run > 0.72 ? 'wow' : 'cool'} lx={run > 0.6 ? 0.9 : 0.4} tilt={touch ? 5 : -4} />
            {!touch && [0, 1, 2, 3].map((i) => <path key={i} d={`M${raceX - 150 - i * 30} ${1010 - i * 26}h${-90 - 50 * rnd(i + Math.floor(t * 20))}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />)}
          </g>
        )}
        {touch && <Sparks t={t} n={14} x={winX - 90} y={380} w={260} h={300} r={28} c="#ffd02e" />}
      </Shot>
      {during(t, win + 0.1, lean + 0.4) && <Halo x={1800} y={260} r={620} o={0.75 * pr(t, win + 0.1, win + 0.5) * (1 - pr(t, lean, lean + 0.4))} />}
      <Motes t={t} n={24} c="#fffde0" o={0.9} r={4.5} />
      <Dusk t={t} o={0.22} />
      <Swish t={t} a={win} />
      <Swish t={t} a={world} />
      <Hud t={Math.min(t, 61.69)} />
    </g>
  );
};

/* 6  Then the cat knocks me over. You scream. I bend. Up is still up. */
const S6: React.FC<T> = ({t}) => {
  const hit = wd(6, 'knocks') + 0.02,
    over = wd(6, 'over'),
    boo = wd(6, 'You') - 0.05,
    cut = wd(6, 'I') - 0.12,
    bend = wd(6, 'bend'),
    still = wd(6, 'still');
  if (t < cut) {
    const X = 960,
      a = kf(t, [[hit, 0], [hit + 0.14, 13], [over + 0.12, REST], [over + 0.24, REST - 9], [over + 0.36, REST], [over + 0.44, REST - 3], [over + 0.52, REST]], (q) => q * q),
      slide = pr(t, over, over + 0.8, eo) * 60,
      [px, py] = soilAt(X + slide, PY, PW, a),
      wob = Math.sin((t - hit) * 21) * Math.exp(-Math.max(0, t - over) * 3) * (t > hit ? 9 : 0) + sn(t, 2.7) * 1.4 * (t < hit ? 1 : 0),
      q: PlantSpec = {x: px, y: py, neck: 150, an: (u) => a + wob * u, shoot: 250, as: (u) => a + wob * (1 + u), w: 20, bs: 0.9, leaves: [
        {u: 0.45, side: -1, L: 128, open: 1}, {u: 0.45, side: 1, L: 128, open: 1}, {u: 0.8, side: 1, L: 86, open: 0.9, kind: 'tri'}, {u: 1, side: -1, L: 48, open: 0.4, kind: 'tri', spread: 20}]},
      catX = t < hit ? 655 + (t - hit) * 640 : mix(655, 720, pr(t, hit, hit + 0.5, eo));
    const v = knock(fly(t, [[61.4, 760, 640, 1.2], [hit, 960, 700, 1.32], [over - 0.05, 960, 590, 1.05], [over + 0.3, 960, 600, 1.05], [boo, 900, 580, 1.08], [boo + 0.35, 690, 470, 1.3], [cut + 0.1, 700, 480, 1.38]]), t, over + 0.12, 26);
    const jumpIn = pr(t, over - 0.05, over + 0.15, eo),
      fright = Math.sin(t * 46) * 4 * (t > boo ? 1 : 0);
    return (
      <g>
        <Paint />
        <Balcony t={t} v={v} id="c6">
          {t > over - 0.05 && <Kid t={t} id="scream" x={600 + fright} y={PY - 6 - Math.abs(Math.sin((t - boo) * 11)) * 26 * cl(1.4 - (t - boo))} gh={830} mood="shock" lx={0.7} ly={0.7} o={jumpIn} />}
          <Pot x={X + slide} y={PY} w={PW} a={a} />
          <Plant t={t} q={q} look={t > hit && t < boo ? 'wide' : 'flat'} lx={t < hit ? -0.8 : 0} brow={hump(t, hit, 0.6) * 5} wind={1} />
          {t > over && [...Array(14)].map((_, i) => {
            const d = pr(t, over + 0.1, over + 0.6, eo);
            return <ellipse key={i} cx={px + d * (20 + 190 * rnd(i))} cy={mix(py, PY - 2 + 16 * rnd(i * 3), d) - Math.sin(d * Math.PI) * 60 * rnd(i * 5)} rx={7 + 8 * rnd(i * 2)} ry={6 + 4 * rnd(i * 2)} fill={i % 2 ? '#a8754b' : '#744a2e'} stroke="#4a2a1a" strokeWidth={2} />;
          })}
          <CatWalk t={t} x={catX} y={PY + 26} s={1.06} go={1 - pr(t, hit + 0.1, hit + 0.5)} look={t > hit + 0.1 ? 'smug' : 'calm'} />
          <Dust t={t} a={over + 0.1} x={X + 190} y={PY} r={230} n={16} />
        </Balcony>
        {t > boo && [...Array(9)].map((_, i) => {
          const g = -Math.PI * (0.08 + 0.105 * i),
            [bx, by] = seen(v, 600, 340),
            r = 330 + 26 * Math.sin(t * 24 + i);
          return <path key={i} d={`M${bx + Math.cos(g) * r} ${by + Math.sin(g) * r * 0.86}L${bx + Math.cos(g) * (r + 90)} ${by + Math.sin(g) * (r + 90) * 0.86}`} stroke="#ff8a6b" strokeWidth={17} strokeLinecap="round" />;
        })}
        <Swish t={t} a={cut} />
        <Hud t={Math.min(t, 67.79)} />
      </g>
    );
  }
  // down at bean height: the ground is now a wall, and the stem works out where up is
  const W = 400,
    X = 60,
    Y = 1010,
    [px, py] = soilAt(X, Y, W, REST),
    k = pr(t, bend - 0.1, still + 0.25, (u) => u * u * (3 - 2 * u)),
    from = mix(1.05, 0.1, k),
    // the bend starts near the tip and moves down the stem
    ang = (u: number) => REST * (1 - pr(t, bend - 0.1, bend + 0.5) * smooth((u - from) / 0.34 + 0.02)) - hump(t, still + 0.2, 0.5) * 6 * u,
    share = 0.36,
    q: PlantSpec = {x: px, y: py, neck: 290, an: (u) => ang(u * share), shoot: 440, as: (u) => ang(share + u * (1 - share)), w: 40, bs: 1.75, leaves: [
      {u: 0.42, side: -1, L: 225, open: 1}, {u: 0.42, side: 1, L: 225, open: 1}, {u: 0.78, side: 1, L: 140, open: 0.9, kind: 'tri'}, {u: 1, side: -1, L: 74, open: 0.4, kind: 'tri', spread: 20}]},
    s = shape(q);
  const v = fly(t, [[cut, 860, 760, 1.35], [bend + 0.3, 860, 640, 1.16], [still, 930, 500, 1.02], [68.4, 910, 470, 1.06]]);
  return (
    <g>
      <Paint />
      <Shot id="skyroad" v={v} back={<Race t={t} id="c6b" x0={600} x1={1190} y0={0} y1={520} n={4} k={0.7} />}>
        <UpArrow t={t} a={wd(6, 'Up')} x={1230} y={820} h={540} s={1.15} />
        <Pot x={X} y={Y} w={W} a={REST} />
        <CatSit t={t} x={1670} y={1010} s={1.55} tilt={-s.turn * 0.75} look={t < still ? 'wow' : 'calm'} lx={-1} />
        <Plant t={t} q={q} look="flat" lx={0.6} ly={-0.5} line={5} brow={hump(t, wd(6, 'Up'), 0.6) * 8} />
        {[...Array(9)].map((_, i) => (
          <ellipse key={i} cx={px + 10 + 130 * rnd(i)} cy={Y - 4 + 20 * rnd(i * 3)} rx={11 + 10 * rnd(i * 2)} ry={8 + 5 * rnd(i * 2)} fill={i % 2 ? '#a8754b' : '#744a2e'} stroke="#4a2a1a" strokeWidth={3} />
        ))}
        {k > 0.02 && k < 0.98 && [0, 1, 2].map((i) => <path key={i} d={`M${s.tip[0] + 90 + i * 40} ${s.tip[1] + 190 + i * 30}q34 -80 10 -150`} stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.9} />)}
      </Shot>
      <Motes t={t} n={30} c="#fffde0" o={0.95} r={5} />
      <Dusk t={t} o={0.2} />
      <Swish t={t} a={cut} />
      <Hud t={Math.min(t, 67.79)} />
    </g>
  );
};

/* 7  I am a climbing bean, so I swing my tip round in slow circles, searching. I find a stick. */
const S7: React.FC<T> = ({t}) => {
  const go = wd(7, 'so') - 0.1,
    near = wd(7, 'round') - 0.15,
    cut = wd(7, 'searching') + 0.5,
    find = wd(7, 'stick'),
    wrap = wd(7, 'wrap') - 0.05,
    up = wd(7, 'climb') - 0.15;
  if (t < cut) {
    const X = 900,
      [sx, sy] = soilAt(X, PY, PW),
      laps = onFor(t, [[go, 99]]) * 0.92,
      f = laps * Math.PI * 2 - Math.PI / 2,
      grow = pr(t, go, cut, lin),
      rx = mix(24, 190, smooth(grow * 1.15)),
      ry = rx * 0.27,
      cx = sx + 6,
      cy = 356,
      T0: [number, number] = [cx + rx * Math.cos(f), cy - ry * Math.sin(f)];
    const pts = (top: [number, number]) => through([top, [top[0] + 2, mix(top[1], cy, 0.34)], [mix(cx, T0[0], 0.12), mix(top[1], cy, 0.72)], [mix(cx, T0[0], 0.52), cy - 34 + ry * 0.2 * -Math.sin(f)], T0], 12),
      q: PlantSpec = {x: sx, y: sy + 3, neck: 62, an: () => 0, shoot: 10, as: () => 0, pts, w: 21, bs: 0.95, leaves: [
        {u: 0.14, side: -1, L: 112, open: 1}, {u: 0.14, side: 1, L: 112, open: 1}, {u: 0.36, side: -1, L: 92, open: 1, kind: 'tri'}, {u: 0.55, side: 1, L: 74, open: 0.95, kind: 'tri'}, {u: 0.98, side: 1, L: 34, open: 0.4, kind: 'tri', spread: 14}]};
    const tail = {x: 746, y: 392},
      brush = Math.hypot(T0[0] - tail.x, (T0[1] - tail.y) * 1.3) < 105 && t > near + 0.5,
      since = t > near + 1;
    const v = fly(t, [[67.6, 900, 600, 1.02], [wd(7, 'climbing'), 960, 560, 1.12], [near + 0.3, 960, 470, 1.24], [cut + 0.1, 990, 450, 1.34]]);
    const cat = <CatSit t={t} x={630} y={540} s={0.82} tail={1} look={brush || (since && t % 1.4 < 0.7) ? 'wow' : 'calm'} lx={cl((T0[0] - 630) / 200, -1, 1)} tilt={brush ? 8 : sn(t, 2) * 3} />;
    return (
      <g>
        <Paint />
        <Balcony t={t} v={v} id="c7">
          {cat}
          <Pot x={1250} y={PY - 8} w={176} />
          <Cane x={1256} y0={870} y1={90} r={11} />
          <Kid t={t} id="lean" x={1570} y={PY} gh={800} mood={t > near + 0.8 ? 'happy2' : 'calm'} lx={cl((T0[0] - 1500) / 400, -1, 0)} ly={-0.2} a={sn(t, 3.3) * 1.2} />
          <Pot x={X} y={PY} w={PW} />
          {/* the ring it draws, growing with every lap */}
          {t > go + 0.2 && (
            <g>
              {[...Array(42)].map((_, i) => {
                const g = f - (i + 1) * 0.15,
                  when = grow - ((i + 1) * 0.15) / (Math.PI * 2 * 0.92) / (cut - go);
                if (when < 0) return null;
                const r = mix(24, 190, smooth(when * 1.15));
                return <circle key={i} cx={cx + r * Math.cos(g)} cy={cy - r * 0.27 * Math.sin(g)} r={7 * (1 - i / 48)} fill="#ff8a6b" stroke="#fff" strokeWidth={2.5} opacity={1 - i / 46} />;
              })}
            </g>
          )}
          <Plant t={t} q={q} look="side" lx={Math.cos(f) * (t > go ? 1 : 0)} ly={-0.7} wind={0.7} brow={hump(t, wd(7, 'climbing'), 0.5) * 7} />
        </Balcony>
        <Motes t={t} n={22} c="#fffde0" o={0.8} r={4} />
        <Dusk t={t} o={0.22} />
        <Swish t={t} a={cut} />
        <Hud t={t} />
      </g>
    );
  }
  // the meeting, seen from bean height
  const CX = 1110,
    R = 42,
    Y0 = 690,
    h = helix(CX, Y0, R, 190, 5),
    turns = kf(t, [[wrap, 0], [wd(7, 'it') + 0.15, 2.05], [up, 2.15], [77.9, 4.9]], (q) => q * (2 - q) * 0.35 + q * 0.65),
    p = turns / 5,
    sw = t < find ? pr(t, cut, find, eio) : 1,
    tx = mix(700, CX - R - 6, sw),
    ty = mix(560, Y0, sw) - Math.sin(sw * Math.PI) * 130,
    line = through([[430, 760], [500, 665], [mix(560, 690, sw), mix(560, 670, sw)], [mix(640, 930, sw), mix(530, 770, sw)], [tx, ty]], 14),
    e = on(h.pts, p),
    tip = spine(t < wrap ? tx : e[0], t < wrap ? ty : e[1], 74, (u) => mix(t < wrap ? mix(70, 14, sw) : e[2] * 0.6, 8 + sn(t, 0.9) * 10, u), 10),
    b = tip[10];
  const v = knock(fly(t, [[cut - 0.1, 780, 620, 1.3], [find + 0.1, 900, 640, 1.34], [wrap + 0.7, 920, 580, 1.3], [up, 920, 560, 1.26], [77.7, 1040, 320, 1.4]]), t, find, 9);
  return (
    <g>
      <Paint />
      <Shot id="skyroad" v={v} back={<Race t={t} id="c7b" x0={600} x1={1190} y0={0} y1={520} n={4} k={0.7} />}>
        {t > wrap && <Wound h={h} p={p} near={false} w={28} line={5.5} />}
        <Cane x={CX} y0={1200} y1={-260} r={25} />
        {t > wrap && <Wound h={h} p={p} near w={28} line={5.5} />}
        <Tube pts={spine(430, 1200, 330, () => 0, 6)} w={() => 46} line={6} />
        <Frond t={t} p={[500, 665, 40]} f={{u: 0.2, side: -1, L: 230, open: 1}} line={5} />
        <Tube pts={line} w={(u) => mix(38, 28, u)} line={5.5} />
        <Frond t={t} p={[line[38][0], line[38][1], 60]} f={{u: 0.5, side: 1, L: 170, open: 1, kind: 'tri'}} line={5} />
        <Frond t={t} p={[line[30][0], line[30][1], 60]} f={{u: 0.7, side: -1, L: 170, open: 1, kind: 'tri', spread: 50}} line={5} />
        <Bean t={t} x={430} y={828} s={2.1} open={1} look={t > find && t < wrap ? 'wide' : t > up ? 'proud' : 'side'} lx={1} ly={-0.7} brow={hump(t, find, 0.6) * 5} />
        {[0.7, 1.35, 2.1, 2.75, 3.5, 4.2].map((n, i) => {
          const age = turns - n;
          if (age <= 0) return null;
          const a = on(h.pts, n / 5);
          return <Frond key={i} t={t} p={[a[0], a[1], 0]} f={{u: i * 0.3, side: i % 2 ? 1 : -1, L: 46 + 130 * smooth(age * 1.1), open: smooth(age * 1.3), kind: 'tri', spread: 74}} line={5} />;
        })}
        <Tube pts={tip} w={(u) => mix(27, 13, u)} line={5} />
        <Leaf x={b[0]} y={b[1]} a={b[2] - 24} L={62} open={0.5} curl={-14} line={4.5} />
        <Leaf x={b[0]} y={b[1]} a={b[2] + 22} L={54} open={0.5} curl={14} line={4.5} />
        {during(t, find, find + 0.6) && <Sparks t={t} n={12} x={CX - 170} y={Y0 - 130} w={260} h={230} r={30} c="#ffd02e" />}
        {t > up && [0, 1, 2].map((i) => <path key={i} d={`M${CX - 190 + i * 190} ${e[1] + 260 + i * 30}v90`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.85} />)}
      </Shot>
      <Motes t={t} n={30} c="#fffde0" o={0.95} r={5} />
      <Dusk t={t} o={0.18} />
      <Swish t={t} a={cut} />
      <Hud t={t} />
    </g>
  );
};

/* 8  Some plants are quicker. Touch a touch-me-not and it folds its leaves. Show-off. */
const MX = 1085,
  MY = 940;
const PETIOLES: {a: number; L: number; f: {a: number; L: number; bow: number}[]; d: number}[] = [
  {a: 58, L: 210, d: 1.5, f: [{a: 20, L: 170, bow: 16}, {a: 62, L: 190, bow: 14}, {a: 104, L: 160, bow: 12}]},
  {a: 22, L: 265, d: 1.0, f: [{a: -22, L: 165, bow: -14}, {a: 12, L: 190, bow: 10}, {a: 50, L: 175, bow: 16}]},
  {a: -14, L: 250, d: 0.6, f: [{a: -56, L: 170, bow: -14}, {a: -18, L: 185, bow: -8}, {a: 20, L: 160, bow: 12}]},
  {a: -52, L: 190, d: 0, f: [{a: -122, L: 178, bow: -8}, {a: -82, L: 185, bow: -10}, {a: -42, L: 165, bow: -12}]},
];
const S8: React.FC<T> = ({t}) => {
  const tap = wd(8, 'Touch') + 0.38,
    close = wd(8, 'Touch') - 0.12,
    stim = wd(8, 'stimulus'),
    resp = wd(8, 'response'),
    out = wd(8, 'It') - 0.1,
    show = wd(8, 'Show-off') - 0.16,
    gh = 820,
    bx = mix(560, 598, pr(t, close, tap, eio)),
    by = 1000;
  const [fx, fy] = at('touch', bx, by, gh, 795, 795);
  const v = fly(t, [[77.3, 1120, 640, 1.24], [wd(8, 'plants'), 960, 600, 1.1], [close, 900, 700, 1.36], [tap, 850, 780, 2.3], [stim, 820, 760, 1.95], [out, 900, 730, 1.6], [out + 0.35, 960, 610, 1.1], [show, 1060, 640, 1.16], [show + 0.35, 1140, 680, 1.28], [show + 0.8, 1590, 720, 1.75], [86.5, 1600, 710, 1.86]]);
  const down8 = wd(8, 'quicker') - 0.2,
    leapt = t > out + 0.1,
    hop = pr(t, out + 0.1, out + 0.55, (q) => q),
    jy = Math.sin(hop * Math.PI) * 60 + Math.abs(Math.sin((t - out) * 5.5)) * 34 * pr(t, out + 0.55, out + 0.7);
  const q = {x: 1650, y: 985, w: 200, turns: 6.2 + 0.05 * (t - 77), top: 60, max: 8, tipA: mix(10, 44, pr(t, show + 0.25, show + 0.7, back))};
  return (
    <g>
      <Paint />
      <Shot id="garden" v={v}>
        <Climber t={t} q={q} look={t > show - 0.6 ? 'side' : 'flat'} lx={-1} brow={hump(t, show + 0.35, 0.7) * 6} />
        <ellipse cx={MX} cy={MY + 6} rx={190} ry={24} fill="#5b7a2a" opacity=".3" />
        {t < down8 && <Kid t={t} id="walk" x={mix(180, 480, pr(t, 77.2, down8, lin))} y={by - Math.abs(Math.sin(t * 7)) * 11} gh={gh} mood="happy2" lx={0.9} />}
        {!leapt && t >= down8 && <Kid t={t} id="touch" x={bx} y={by} gh={gh} mood={t > tap + 0.5 ? 'shock' : t > close - 0.6 ? 'happy2' : 'calm'} lx={0.8} ly={0.2} />}
        {leapt && t < show + 0.85 && <Kid t={t} id="jump" x={mix(590, 520, hop)} y={mix(1000, 1030, hop) - jy} gh={gh} mood="happy2" lx={0.9} ly={0.3} a={hump(t, out + 0.55, 0.3) * -2} />}
        {PETIOLES.map((p, i) => {
          // the answer runs from the touched leaf to its neighbours
          const go = tap + 0.08 + p.d * 0.85,
            limp = pr(t, wd(8, 'folds') + 0.05 + i * 0.05 - 0.15, wd(8, 'leaves') + 0.1, (u) => u * u * (3 - 2 * u)),
            push = i === 3 ? hump(t, tap - 0.05, 0.4) * 5 : 0,
            a = p.a + Math.sign(p.a) * limp * (i === 0 || i === 3 ? 34 : 46) + sn(t, 3.1, i * 0.3) * 1.6 + push,
            stalk = spine(MX + (i - 1.5) * -9, MY, p.L, (u) => mix(a * 0.45, a * 1.2, u), 18),
            e = stalk[stalk.length - 1];
          return (
            <g key={i}>
              <Tube pts={stalk} w={(u) => mix(15, 10, u)} c={['#7a3a4a', '#c97a80', '#f4b4b0']} line={3.5} />
              {p.f.map((f, j) => {
                const fold = pr(t, go + (j === 0 || i !== 3 ? 0 : 0.35 + j * 0.12) + j * 0.06, go + 0.95 + (i !== 3 ? 0 : j * 0.3), lin);
                return <Finger key={j} t={t} pts={fingerAt(e[0], e[1], f.a + (a - p.a) * 0.8 + sn(t, 2.7, i + j * 0.2) * 1.5 + mix(0, (e[2] - f.a) * 0.42, smooth(fold)), f.L, f.bow)} fold={fold} seed={i + j * 0.3} k={0.74} />;
              })}
            </g>
          );
        })}
        <Tube pts={spine(MX + 4, MY, 120, () => 6, 8)} w={() => 9} c={['#7a3a4a', '#c97a80', '#f4b4b0']} line={3.5} />
        <Pom t={t} x={MX + 18} y={MY - 150} r={40} />
        {[...Array(9)].map((_, i) => <Leaf key={i} x={MX - 110 + i * 27} y={MY + 12 + 8 * rnd(i)} a={(i - 4) * 14 + sn(t, 2.2, i * 0.2) * 5} L={52 + 26 * rnd(i * 3)} W={13} line={3} />)}
        {during(t, tap - 0.02, tap + 0.5) && [0, 1, 2, 3, 4].map((i) => {
          const g = -2.7 + i * 0.55,
            r = 26 + 60 * pr(t, tap, tap + 0.45, eo);
          return <path key={i} d={`M${fx + 4 + Math.cos(g) * r} ${fy + Math.sin(g) * r}l${Math.cos(g) * 24} ${Math.sin(g) * 24}`} stroke="#ffd02e" strokeWidth={9} strokeLinecap="round" opacity={1 - pr(t, tap + 0.2, tap + 0.5)} />;
        })}
        {t > out + 0.55 && <Dust t={t} a={out + 0.55} x={520} y={1030} r={120} n={10} />}
      </Shot>
      <Motes t={t} n={26} c="#fffde0" o={0.9} r={4.5} />
      <Card t={t} a={stim - 0.1} b={out + 0.05} x={690} y={975} s={72} c="#ffe27a" tx={seen(v, fx, 0)[0] - 4} ty={seen(v, 0, fy)[1] - 6}>
        STIMULUS
      </Card>
      <Card t={t} a={resp - 0.1} b={out + 0.05} x={1010} y={130} s={72} c="#cdf29a" tx={seen(v, 905, 0)[0]} ty={seen(v, 0, 765)[1]}>
        RESPONSE
      </Card>
      <Card t={t} a={wd(8, 'seconds') - 0.1} b={out + 0.05} x={1540} y={960} s={66}>
        in seconds!
      </Card>
      <Hud t={t} x={1438} />
    </g>
  );
};

/* 9  Which of us is living? Moving is not enough: a living thing also grows, needs food and respires. */
const S9: React.FC<T> = ({t}) => {
  const car = wd(9, 'car'),
    never = wd(9, 'never'),
    grow = wd(9, 'I') - 0.05,
    leaf = wd(9, 'I', 2) - 0.12,
    all = wd(9, 'I', 4) - 0.12;
  if (t >= all) {
    const jump = wd(9, 'do') - 0.02,
      you = wd(9, 'you') - 0.02,
      hw = wd(9, 'do', 2) + 0.2,
      cry = wd(9, 'homework') + 0.02,
      v = fly(t, [[all - 0.1, 960, 560, 1.12], [jump + 0.5, 960, 580, 1.02], [hw, 960, 580, 1.04], [cry, 940, 560, 1.06], [100.3, 940, 555, 1.08]]),
      hop = cl((t - jump) / 0.98),
      up = hop > 0 && hop < 1 ? Math.sin(hop * Math.PI) : 0,
      book = pr(t, hw - 0.1, hw + 0.3, back),
      no = pr(t, cry - 0.2, cry + 0.2, back),
      q = {x: 900, y: 1012, w: 200, turns: 3.75 + 0.02 * (t - 96), top: 90, max: 8, cheer: up, lean: 0, tipA: t < jump ? 14 + sn(t, 0.86) * 26 : t < you ? -10 : mix(38 * pr(t, you, you + 0.4, back), 64, no), tipL: 0.7};
    return (
      <g>
        <Paint />
        <Shot id="garden" v={v}>
          {t < jump ? (
            <Kid t={t} id="walk" x={mix(380, 500, pr(t, all, jump, lin))} y={1015 - Math.abs(Math.sin(t * 7)) * 12} gh={850} mood="happy2" lx={0.8} />
          ) : t < you ? (
            <Kid t={t} id="jump" x={500} y={1015 - up * 110} gh={850} mood="happy2" lx={0.9} />
          ) : t < hw - 0.12 ? (
            <Kid t={t} id="lean" x={500} y={1015} gh={850} flip mood="happy2" lx={-0.8} a={hump(t, you, 0.35) * -3} />
          ) : t < cry ? (
            <Kid t={t} id="water" x={470} y={1015} gh={850} mood="happy2" lx={0.9} a={hump(t, hw - 0.1, 0.35) * 2} />
          ) : (
            <Kid t={t} id="scream" x={470 + Math.sin(t * 46) * 3} y={1015 - hump(t, cry, 0.3) * 40} gh={850} mood="shock" lx={0.8} ly={0.4} />
          )}
          {t > hw - 0.12 && (() => {
            const [hx, hy] = at('water', 470, 1015, 850, 792, 790);
            return (
              <g transform={`translate(${hx + 22 + 20 * cl((t - cry) * 4)} ${mix(hy + 6, 940, cl((t - cry) / 0.34) ** 2)}) rotate(${mix(-40, -8, book) + sn(t, 0.5) * 2 * (t < cry ? 1 : 0) + 88 * cl((t - cry) / 0.34)}) scale(${0.4 + 0.6 * book})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
                <rect x={-20} y={-92} width={150} height={186} rx={10} fill="#ff8a6b" />
                <rect x={-4} y={-84} width={126} height={170} rx={6} fill="#fffdf6" strokeWidth={3} />
                {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M12 ${-56 + i * 28}h${i === 4 ? 50 : 92}`} stroke="#8fb8d8" strokeWidth={5} />)}
                <g transform="translate(120 40) rotate(38)">
                  <path d="M-9 -70H9V44L0 66L-9 44Z" fill="#ffd02e" strokeWidth={4} />
                </g>
              </g>
            );
          })()}
          <Climber t={t} q={q} look={t > hw + 0.2 ? 'side' : up > 0 ? 'proud' : 'flat'} lx={t > hw + 0.2 ? 1 : -0.6} brow={hump(t, hw + 0.4, 0.6) * 8} />
          <Board t={t} x={1420} y={330} s={0.98} legs you a={hump(t, hw + 0.1, 0.4) * 2} rows={[
            {name: 'grows', at: all + 0.1, car: 'yes', bean: 'yes'},
            {name: 'needs food', at: all + 0.45, car: 'yes', bean: 'yes'},
            {name: 'respires', at: all + 0.8, car: 'yes', bean: 'yes'},
            {name: 'homework', at: wd(9, 'except') - 0.05, car: 'yes', bean: 'no', carAt: cry, beanAt: cry + 0.2},
          ]} />
          <Dust t={t} a={jump + 0.98} x={500} y={1015} r={130} n={10} />
        </Shot>
        <Motes t={t} n={26} c="#fffde0" o={0.9} r={4.5} />
        <Swish t={t} a={all} c="#eaffc2" />
        <Hud t={Math.min(t, 99.49)} x={1438} />
      </g>
    );
  }
  if (t >= leaf) {
    // inside the leaf: food is made with light, then food and air together give energy
    const food = wd(9, 'food'),
      resp = wd(9, 'respire'),
      air = wd(9, 'air'),
      en = wd(9, 'energy'),
      last = wd(9, 'food', 2),
      v = fly(t, [[leaf - 0.1, 700, 660, 1.42], [food + 0.4, 840, 640, 1.22], [resp, 960, 620, 1.08], [en, 1000, 610, 1.14], [all + 0.1, 960, 620, 1.2]]),
      join = pr(t, en - 0.12, en + 0.16, ei),
      EX = 1000,
      EY = 560;
    return (
      <g>
        <Paint />
        <Shot id="leafhall" v={v}>
          <Beam t={t} id="b9" x={620} y={900} fx={1990} fy={-60} w={250} o={0.8} />
          {/* fresh air through the little doors in the floor, used air out again */}
          {[[280, 1], [1665, -1]].map(([x, d], i) => t > resp - 0.1 && <Breeze key={i} t={t} x={x + d * (90 + 250 * ((t * 0.5 + i * 0.5) % 1))} y={760 - 70 * ((t * 0.5 + i * 0.5) % 1)} dir={d} s={0.7} o={Math.sin(((t * 0.5 + i * 0.5) % 1) * Math.PI)} />)}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const arrive = leaf + 0.05 + i * 0.13,
              home = 300 + i * 262,
              x = mix(home - 260, home, pr(t, arrive - 0.12, arrive + 0.3, eo)),
              y = 905 + (i % 2) * 62,
              hop = Math.abs(sn(t, 0.84, rnd(i))) * 24,
              give = pr(t, resp + 0.1 + i * 0.09, resp + 0.55 + i * 0.09, eio);
            return (
              <g key={i}>
                <Green t={t} x={x} y={y} r={62} seed={i} joy={1} shades={i % 3 === 1 ? 1 : 0} />
                {give < 1 && <Grain x={mix(x, EX - 230, give)} y={mix(y - 116 - hop, EY + 20, give) - Math.sin(give * Math.PI) * 130} r={44 * popIn(t, food - 0.3 + i * 0.06)} a={give * 200 + sn(t, 1.2, i) * 8} />}
              </g>
            );
          })}
          {t > en + 0.1 && (
            <g>
              <Halo x={EX} y={EY} r={430 + 30 * sn(t, 0.7)} c="#fff27a" o={pr(t, en + 0.1, en + 0.3)} />
              <g transform={`translate(${EX} ${EY}) scale(${popIn(t, en + 0.1, 0.4) * (1 + 0.05 * sn(t, 0.6))}) rotate(${t * 26})`}>
                <path d={[...Array(24)].map((_, i) => `${i ? 'L' : 'M'}${Math.cos((i * Math.PI) / 12) * (i % 2 ? 98 : 158)} ${Math.sin((i * Math.PI) / 12) * (i % 2 ? 98 : 158)}`).join('') + 'Z'} fill="#ffd02e" stroke="#9a5f08" strokeWidth={9} strokeLinejoin="round" />
                <circle r={74} fill="#fff6b8" />
              </g>
              <Sparks t={t} n={14} x={EX - 330} y={EY - 260} w={660} h={480} r={28} c="#fff27a" />
            </g>
          )}
          {t > resp + 0.2 && t < en + 0.16 && (
            <g>
              <g transform={`translate(${mix(EX - 230, EX, join)} ${EY + 20}) scale(${popIn(t, resp + 0.45) * (1 - 0.5 * join)})`}>
                {[[-44, 34], [44, 34], [0, -34], [0, 56], [-70, 80], [70, 80]].map(([x, y], i) => <Grain key={i} x={x} y={y} r={46} a={i * 9 + sn(t, 2, i) * 4} />)}
              </g>
              <g transform={`translate(${mix(EX + 270 + 900 * (1 - pr(t, air - 0.4, air, back)), EX, join)} ${EY + 20}) scale(${1 - 0.5 * join})`}>
                <Breeze t={t} x={0} y={0} s={1.02} />
              </g>
              {t > air && <path d={`M${EX - 34} ${EY + 20}h68M${EX} ${EY - 14}v68`} stroke={NAVY} strokeWidth={22} strokeLinecap="round" opacity={popIn(t, air) * (1 - join)} />}
            </g>
          )}
        </Shot>
        <Motes t={t} n={36} c="#fffde0" o={1} r={5.5} vy={30} />
        <Word t={t} a={resp - 0.08} b={all + 0.6} x={1090} y={150} s={150} c="#ff7d62">
          respire
        </Word>
        <Card t={t} a={food - 0.1} b={en} x={seen(v, 770, 0)[0]} y={350} s={64} c="#ffe27a">
          food
        </Card>
        <Card t={t} a={air - 0.1} b={en} x={seen(v, 1270, 0)[0]} y={350} s={64} c="#c5edff">
          air
        </Card>
        <Card t={t} a={en + 0.12} x={seen(v, EX, 0)[0]} y={seen(v, 0, EY + 215)[1]} s={80} c="#fffdf6">
          energy
        </Card>
        <Card t={t} a={last - 0.1} x={seen(v, EX - 400, 0)[0]} y={seen(v, 0, EY)[1]} s={64} c="#ffe27a" tx={seen(v, EX - 170, 0)[0]} ty={seen(v, 0, EY)[1]}>
          from food
        </Card>
        <Swish t={t} a={leaf} c="#eaffc2" />
        <Swish t={t} a={all} c="#eaffc2" />
        <Hud t={Math.min(t, 99.49)} />
      </g>
    );
  }
  // the desk: a board, a car that only moves, and a ruler that proves it
  const RX = 1140,
    land = wd(9, 'living') - 0.1,
    drop = cl((t - land + 0.36) / 0.36),
    turns = kf(t, [[85, 0.9], [grow, 0.9], [leaf, 7.8]], lin),
    drive = kf(t, [[car - 0.2, 1330], [wd(9, 'moves') - 0.05, 560], [wd(9, 'moves') + 0.12, 560], [wd(9, 'but') + 0.25, 1300]], eio),
    dir = kf(t, [[car - 0.45, 1], [car - 0.25, -1], [wd(9, 'moves') - 0.1, -1], [wd(9, 'moves') + 0.12, 1]]),
    still = t > wd(9, 'but') + 0.3,
    duel = t < car - 0.45,
    v = fly(t, [[85.6, 1470, 850, 2.1], [wd(9, 'of') + 0.1, 1460, 860, 1.8], [wd(9, 'living') + 0.1, 980, 640, 1.1], [car, 960, 640, 1.08], [wd(9, 'but') + 0.2, 1100, 700, 1.22], [never + 0.1, 1420, 860, 1.9], [grow - 0.05, 1440, 850, 2.0], [grow + 0.4, 1060, 600, 1.1], [leaf + 0.1, 1060, 570, 1.08]]);
  return (
    <g>
      <Paint />
      <Shot id="desk" v={v}>
        <Race t={t} id="c9" x0={1040} x1={1930} y0={0} y1={460} panes={DESKPANES} n={5} k={0.6} />
        <Board t={t} x={690} y={mix(-560, 440, drop * drop) - hump(t, land, 0.24) * 34} s={1.22} legs a={hump(t, never, 0.35) * -1.5 + hump(t, land, 0.5) * 2} rows={[
          {name: 'moves', at: wd(9, 'living'), car: 'yes', bean: 'yes', carAt: wd(9, 'moves'), beanAt: wd(9, 'moves') + 0.25},
          {name: 'grows', at: wd(9, 'but'), car: 'no', bean: 'yes', carAt: never + 0.1, beanAt: grow + 0.1},
        ]} />
        {/* the ruler: nobody gets taller by racing */}
        <g stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
          <rect x={RX} y={250} width={74} height={770} rx={10} fill="#ffe27a" />
          {[...Array(24)].map((_, i) => <path key={i} d={`M${RX + 74} ${990 - i * 30}h${i % 5 ? -22 : -42}`} strokeWidth={5} />)}
          {still && <path d={`M${RX - 20} ${1034 - 150}H1440`} stroke="#ff7d62" strokeWidth={8} strokeDasharray="20 14" />}
        </g>
        <Climber t={t} q={{x: 1640, y: 1034, w: 196, turns, top: -200, max: 10, tipL: 0.6, tipA: 8 + sn(t, fast(t) ? 0.3 : 2.4) * 10}} look={during(t, grow, leaf) ? 'proud' : 'side'} lx={-1} brow={hump(t, grow, 0.5) * 6} />
        <Car t={t} x={drive} y={1036} s={0.84} dir={dir} roll={drive * 2.2} rev={still ? 0.1 : 0.9} look={t > grow || during(t, land, land + 0.5) ? 'wow' : still ? 'glum' : 'cool'} lx={t > grow ? 0.9 : 0.4} tilt={still ? 0 : duel ? -4 * Math.max(0, sn(t, 0.7)) : -dir * 3} squash={still ? hump(t, never + 0.1, 0.4) : hump(t, land, 0.25)} />
        {!still && t > car - 0.15 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${drive - dir * (140 + i * 26)} ${1012 - i * 26}h${-dir * (80 + 60 * rnd(i + Math.floor(t * 20)))}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />)}
        <Dust t={t} a={land} x={690} y={960} r={340} n={16} />
        <Dust t={t} a={car - 0.18} x={1410} y={1036} r={150} n={12} way={1} />
        <Dust t={t} a={wd(9, 'moves') - 0.02} x={560} y={1036} r={170} n={14} />
        <Dust t={t} a={wd(9, 'but') + 0.22} x={1330} y={1036} r={130} n={10} />
      </Shot>
      <Dusk t={t} o={0.2} />
      <Swish t={t} a={leaf} c="#eaffc2" />
      <Hud t={Math.min(t, 99.49)} />
    </g>
  );
};

/* 10  I reproduce: a pod full of new beans. They look like stones doing nothing. Exactly what we want you to think. */
const S10: React.FC<T> = ({t}) => {
  const rep = wd(10, 'reproduce'),
    pod = wd(10, 'pod'),
    full = wd(10, 'full'),
    inside = wd(10, 'new') - 0.15,
    desk = wd(10, 'They') - 0.1,
    we = wd(10, 'we'),
    think = wd(10, 'think'),
    click = 110.35;
  if (t < desk) {
    const q = {x: 900, y: PY, w: 200, turns: 7.9, top: -160, max: 9, tipA: 12 + sn(t, fast(t) ? 0.4 : 2.6) * 12},
      c = climb(q),
      A = on(c.h.pts, 2.75 / 9),
      B = on(c.h.pts, 1.75 / 9),
      C = on(c.h.pts, 3.75 / 9);
    const bloom = pr(t, rep - 0.2, rep + 0.35, back),
      wilt = pr(t, rep + 0.75, rep + 1.35, lin),
      size = pr(t, rep + 0.95, pod + 0.1, (u) => u * u * (3 - 2 * u)),
      ripe = pr(t, pod + 0.05, full + 0.1),
      gape = pr(t, full - 0.08, full + 0.32, back);
    const stalk = spine(A[0], A[1], 74, (u) => mix(60, 152, u), 10),
      s0 = stalk[10],
      hang = spine(s0[0], s0[1], mix(20, 360, size), (u) => mix(150, 186, u) + sn(t, 2.2) * 2, 90);
    const v = fly(t, [[99.2, 920, 620, 1.04], [rep, c.cx + 70, 420, 1.9], [pod, c.cx + 120, 480, 1.8], [full + 0.2, c.cx + 120, 520, 1.8], [inside, s0[0] + 10, s0[1] + 180, 3.4], [inside + 0.5, s0[0] + 6, s0[1] + 185, 9]]);
    const dive = pr(t, inside, inside + 0.45, ei),
      [ix, iy] = seen(v, s0[0] + 4, s0[1] + 180);
    const v2 = fly(t, [[inside, 960, 780, 2], [inside + 0.8, 930, 700, 1.26], [desk + 0.2, 930, 700, 1.2]]);
    return (
      <g>
        <Paint />
        {dive < 1 && (
          <Balcony t={t} v={v} id="c10">
            <CatSit t={t} x={1330} y={540} s={0.74} look={t > full ? 'wow' : 'calm'} lx={-1} tail={1} tilt={hump(t, full, 0.7) * -8} />
            <Climber t={t} q={q} look="proud" brow={hump(t, rep, 0.5) * 6} />
            {[[B, -1, 0.12], [C, -1, 0.2]].map(([p, d, late], i) => {
              const P0 = p as Pt,
                st = spine(P0[0], P0[1], 56, (u) => (d as number) * mix(50, 100, u), 8),
                e = st[8],
                l = late as number;
              return (
                <g key={i}>
                  <Tube pts={st} w={() => 8} line={3} />
                  {t > rep + 1.05 + l && <Pod t={t} pts={spine(e[0], e[1], mix(10, 170, pr(t, rep + 1.05 + l, pod + 0.2)), (u) => mix(196, 176, u) + sn(t, 2.4, i) * 3, 60)} w={mix(6, 32, pr(t, rep + 1.05 + l, pod + 0.2))} ripe={ripe} />}
                  <Flower t={t} x={e[0]} y={e[1]} s={0.72} a={(d as number) * 24} open={pr(t, rep - 0.1 + l, rep + 0.45 + l, back)} wilt={pr(t, rep + 0.85 + l, rep + 1.45 + l, lin)} />
                </g>
              );
            })}
            <Tube pts={stalk} w={() => 11} line={3.2} />
            {size > 0 && <Pod t={t} pts={hang} w={mix(8, 66, size)} ripe={ripe} gape={gape} />}
            <Flower t={t} x={s0[0]} y={s0[1]} s={1.05} a={20} open={bloom} wilt={wilt} />
          </Balcony>
        )}
        <Iris id="i10" x={ix} y={iy} p={dive}>
          <Shot id="seedroom" v={v2}>
            <Halo x={960} y={640} r={620} o={0.75} />
            <Embryo t={t} x={930} y={975} s={1.4} />
          </Shot>
        </Iris>
        <Motes t={t} n={26} c="#fff7d0" o={0.9} r={4} />
        <Dusk t={t} o={0.2} />
        <Swish t={t} a={desk} />
        <Hud t={t} />
      </g>
    );
  }
  // back on the desk where it all began: five new beans, five plain stones, and a boy who sees nothing
  const stop = wd(10, 'think') + 0.42,
    away = pr(t, think - 0.05, think + 0.15);
  const v = fly(t, [[desk - 0.1, 1020, 680, 1.2], [wd(10, 'like'), 1230, 860, 1.6], [wd(10, 'doing'), 1300, 930, 2.1], [wd(10, 'nothing') + 0.4, 1300, 940, 2.35], [we - 0.15, 1270, 910, 1.95], [we + 0.3, 1090, 760, 1.3], [think + 0.1, 1080, 750, 1.27], [click - 0.2, 1100, 750, 1.29], [click + 0.35, 1560, 900, 2.0], [112.3, 1600, 920, 2.4], [113.2, 960, 640, 1.2], [118, 960, 620, 1.1]]);
  const down = t > click ? 1 : 0;
  return (
    <g>
      <Paint />
      <Shot id="desk" v={v}>
        <Race t={t} id="c11" x0={1040} x1={1930} y0={0} y1={460} panes={DESKPANES} n={5} k={0.6} />
        <clipPath id="behind10">
          <rect x={0} y={0} width={1920} height={944} />
        </clipPath>
        <g clipPath="url(#behind10)">
          <Kid t={t} id="stare" x={660} y={942 + 322 * (1060 / 1655) + sn(t, 3) * 2} gh={1060} flip={t < we + 0.1 || t > think + 0.5} mood={during(t, we + 0.1, think + 0.5) ? 'worry' : 'calm'} lx={during(t, we + 0.1, think + 0.5) ? 0.9 : 0.5} ly={0.4} />
        </g>
        <path d="M480 944H850" stroke="#8a6a4a" strokeWidth={3} opacity=".5" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${1045 + i * 170} ${993 + 5 * (i % 2)}) scale(.9)`} strokeLinejoin="round">
            <ellipse cy={20} rx={44} ry={8} fill="#6a4a3a" opacity=".22" />
            <path d={['M-40 16Q-46 -14 -18 -24Q14 -32 34 -10Q46 14 30 20Q-10 26 -40 16Z', 'M-34 18Q-44 0 -26 -18Q0 -34 26 -20Q44 0 34 18Q0 26 -34 18Z', 'M-44 14Q-40 -10 -10 -18Q30 -24 42 0Q46 18 20 20Q-20 24 -44 14Z', 'M-34 18Q-40 -8 -16 -24Q10 -30 30 -12Q42 10 28 19Q0 24 -34 18Z'][i]} fill={['#c9d2dc', '#d9cfc0', '#bcc8d4', '#d3d8dc'][i]} stroke="#5c6b7c" strokeWidth={4.500} />
            <path d="M-22 -8Q-10 -16 2 -16" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity=".8" />
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((i) => {
          const a = desk + 0.12 + i * 0.11,
            f = cl((t - a) / 0.32),
            b = hump(t, a + 0.32, 0.22) * 34 + hump(t, a + 0.54, 0.14) * 10,
            x = 960 + i * 170,
            peek = during(t, we - 0.05 + i * 0.07, think + 0.05) || (i === 4 && t > click + 0.45),
            sly = i === 4 && t > click + 0.95,
            wob = i === 4 && t > click + 0.15 ? sn(t, 0.32) * 7 * Math.exp(-(t - click - 0.15) * 1.1) : 0;
          return t > a && <Bean key={i} t={t} x={x} y={mix(420, 984, f * f) - b} s={0.7} a={(1 - f) * (i % 2 ? 260 : -220) + wob} shadow={f} seed={30 + i} look={sly ? 'side' : peek ? 'peek' : t < desk + 1.25 ? 'flat' : 'shut'} lx={-1} brow={hump(t, we + i * 0.07, 0.4) * 6 + (sly ? hump(t, click + 1, 0.5) * 7 : 0)} />;
        })}
        {during(t, wd(10, 'stones') - 0.3, think + 0.6) && (
          <Fly
            t={t}
            x={kf(t, [[wd(10, 'stones') - 0.3, 1900], [wd(10, 'doing') + 0.35, 1306], [we, 1306], [think + 0.5, 1500]]) + (t > we ? sn(t, 0.5) * 40 : 0)}
            y={kf(t, [[wd(10, 'stones') - 0.3, 700], [wd(10, 'doing') - 0.1, 830], [wd(10, 'doing') + 0.35, 948], [we, 948], [think + 0.5, 300]])}
            s={0.75}
            rest={during(t, wd(10, 'doing') + 0.35, we)}
            a={during(t, wd(10, 'doing') + 0.35, we) ? 0 : sn(t, 0.6) * 20}
          />
        )}
        <Button t={t} x={1800} y={1012} s={0.5} down={down} />
        {during(t, click, click + 0.6) && [0, 1, 2, 3, 4].map((i) => {
          const g = -2.7 + i * 0.56,
            r = 74 + 50 * pr(t, click, click + 0.4, eo);
          return <path key={i} d={`M${1800 + Math.cos(g) * r} ${960 + Math.sin(g) * r * 0.8}l${Math.cos(g) * 26} ${Math.sin(g) * 22}`} stroke="#ffb52e" strokeWidth={8} strokeLinecap="round" opacity={1 - pr(t, click + 0.3, click + 0.6)} />;
        })}
      </Shot>
      <Motes t={t} n={26} c="#fff7d0" o={0.8} r={3.4} />
      <Dusk t={t} o={0.14} />
      <Swish t={t} a={desk} />
      <Hud t={t} />
      <Recap t={t} a={112.3} rows={[
        'Water softens the seed coat. The embryo wakes.',
        'Germination: a seed starts to grow into a plant.',
        'Stimulus: the cause. Response: what it does.',
        'Plants respond by growing and bending, slowly.',
        'Living things grow, need food and respire.',
      ]} />
    </g>
  );
};
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#8fd6ff', 260, 620]},
  {C: S2, from: ['#ffd955', 1180, 700]},
  {C: S3, from: ['#bfeaff', 700, 600]},
  {C: S4, from: ['#ffe9b0', 1000, 380]},
  {C: S5, from: ['#cdf29a', 1010, 60]},
  {C: S6, from: ['#ffd955', 1300, 560]},
  {C: S7, from: ['#cdf29a', 900, 500]},
  {C: S8, from: ['#ffc6e4', 1100, 500]},
  {C: S9, from: ['#ffe27a', 1300, 640]},
  {C: S10, from: ['#cdf29a', 860, 640]},
];
