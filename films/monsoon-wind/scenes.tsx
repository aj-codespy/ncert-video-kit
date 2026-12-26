// "Who Tells the Rain When to Come?"  One scene per line of script.txt.
// The wind is the second hero: one ribbon, gold when dry, blue when it carries the sea. It always flows from high pressure to low.
import React from 'react';
import {fontFamily, Glow, Pic, Roll, L, LE, Layer, Lit, Motes, Place, Pop, Rays, Shimmer, Sparks, Streaks, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Air, at, Board, Book, Card, Chime, Compass, Cup, Downpour, Drop, Fish, GOLDEN, Gran, House, INK, Leaf, M, MapWorld, Paint, Petals, Press, Puff, Raceme, Ribbon, Ring, Sapling, Sun, Thermo, Vane, along, popIn, spline, type Pose} from './cast';

type T = {t: number};
type P = [number, number];
const lin = (x: number) => x;
const between = (t: number, a: number, b: number) => t >= a && t < b;

/* a round window that opens on the next place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff3c4'}) =>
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
/** the camera seen through a mirror: for the coast drawn with the sea on the left */
const mirror = (v: View): View => ({...v, cx: 1920 - v.cx, r: -(v.r || 0)});
const Flipped: React.FC<{children: any}> = ({children}) => <g transform="translate(1920 0) scale(-1 1)">{children}</g>;

/* ---------------- the villa ---------------- */
const RACEMES: [number, number, number][] = [...Array(16)].map((_, i) => [60 + (i % 8) * 125 + rnd(i) * 60, 60 + Math.floor(i / 8) * 130 + rnd(i * 3) * 80, 110 + rnd(i * 5) * 90]);
/** the veranda with its props pinned to the painting. bloom 0..1 sweeps left to right; wind = how hard the breeze is blowing */
const Villa: React.FC<{t: number; v: View; bloom?: number; wind?: number; vane?: number; pages?: number; board?: number; boardO?: number; cup?: boolean; lit?: number; dark?: number; children?: any}> = ({
  t,
  v,
  bloom = 1,
  wind = 0.3,
  vane = 180,
  pages = 0,
  board = 0,
  boardO = 0,
  cup = false,
  lit = 0,
  dark = 0,
  children,
}) => (
  <g>
    <Place id="villa" v={v} d={0.55} />
    {lit > 0 && <Lit id="villa" v={v} d={0.55} x={300} y={120} r={1900} on={lit} />}
    <Place id="villa" v={v} d={0.55} op={0}>
      {RACEMES.map(([x, y, l], i) => (
        <Raceme key={i} t={t} x={x} y={y} len={l} open={cl(bloom * 1.6 - (x / 1100) * 0.6)} seed={i * 0.37} wind={wind * sn(t, 1.1, i * 0.1)} />
      ))}
      <Vane x={1585} y={178} a={vane} s={0.75} />
      <Chime t={t} x={1215} y={70} k={wind} />
      <Book x={1590} y={858} f={pages} s={0.62} />
      <Board t={t} x={1330} y={500} n={board} s={0.62} o={boardO} />
      {cup && (
        <g>
          <ellipse cx={850} cy={1000} rx={80} ry={12} fill="#3b1d14" opacity={0.25} />
          <path d="M790 995L800 905H900L910 995" stroke={INK} strokeWidth={5} fill="url(#pWood)" strokeLinejoin="round" />
          <ellipse cx={850} cy={903} rx={90} ry={18} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
          <Cup t={t} x={850} y={895} s={0.8} />
        </g>
      )}
    </Place>
    {dark > 0 && <rect width={1920} height={1080} fill="#5a6a9a" opacity={dark * 0.28} />}
    <Layer v={v} d={0.55}>
      <Shimmer t={t} y0={560} y1={760} x0={420} x1={1500} n={40} c="#ffffff" o={0.45} />
    </Layer>
    {children}
    <Motes t={t} n={34} c="#fff3b8" o={0.65} r={4} vx={-20 - wind * 60} vy={-8} />
  </g>
);

/* 0  Every year, the wind in India changes its mind. And in this house by the sea, one grandmother always knows when. */
const C0: P[] = [
  [1900, 520],
  [1500, 470],
  [1050, 380],
  [640, 300],
  [330, 260],
  [200, 380],
  [380, 470],
  [620, 330],
  [1000, 250],
  [1500, 180],
  [1585, 70],
];
const S0: React.FC<T> = ({t}) => {
  const mind = wd(0, 'mind'),
    house = wd(0, 'house'),
    gm = wd(0, 'grandmother'),
    knows = wd(0, 'knows');
  const v = fly(t, [
    [0, 1060, 430, 1.32],
    [mind, 980, 380, 1.22],
    [house - 0.1, 980, 400, 1.2],
    [gm, 1210, 560, 1.42],
    [LE(0) + 0.6, 1250, 590, 1.5],
  ]);
  // the ribbon flies in from the sea, curls through the tree, then changes its mind and races back
  const sHead = kf(t, [
    [0.3, 0.02],
    [mind - 0.25, 0.97],
    [mind + 0.1, 1],
  ]);
  const back2 = pr(t, mind + 0.1, house + 0.6, eio);
  const vaneA = t < mind ? 180 : 180 + 360 * 2 + 180 * pr(t, mind, mind + 1.3, eo);
  const pts = back2 > 0 ? along(C0, 1 - back2 * 0.95, 1 - back2 * 0.95 + 0.32, t, 26).reverse() : along(C0, Math.max(0, sHead - 0.34), sHead, t, 26);
  // in the second shot it whirls round her
  const g0 = house + 0.3,
    swirl: P[] = [...Array(48)].map((_, i) => {
      const q = i / 47,
        a = q * Math.PI * 2.4 + (t - g0) * 3.2;
      return [1150 + Math.cos(a) * (240 - q * 60) + (1 - q) * 500, 640 + Math.sin(a) * 90 - q * 160 + sn(t, 1.4) * 10];
    });
  const pages = pr(t, house, LE(0), lin) * 5;
  return (
    <g>
      <Paint />
      <Villa t={t} v={v} wind={t < house ? 1 : 0.6} vane={vaneA} pages={pages}>
        <Layer v={v} d={0.55}>
          {t < house + 0.9 && <Ribbon t={t} pts={pts} w={46} o={1 - pr(t, house + 0.4, house + 0.9)} />}
          <Petals t={t} n={26} x={-60} y={60} w={1100} vx={t < mind ? -40 : 120} vy={90} seed={2} />
        </Layer>
        <Layer v={v}>
          <Gran t={t} id="tea" x={1180} y={1046} gh={700} mood={t > knows ? 'sly' : t > gm ? 'happy2' : 'calm'} lx={t > knows ? 0 : t > gm ? -0.6 : 0.6} ly={t > knows ? 0.1 : -0.2} />
          {t > g0 && <Ribbon t={t} pts={swirl} w={34} o={pr(t, g0, g0 + 0.5)} seed={1} />}
        </Layer>
        <Pop t={t} a={mind - 0.15} b={house - 0.1} x={760} y={830} s={92} c={GOLDEN} edge={INK} r={-3}>
          changes its mind
        </Pop>
      </Villa>
    </g>
  );
};

/* 1  Her secret is in the garden. When the golden shower tree flowers, she starts to count. The old saying gives the rain fifty days. But who tells the rain? */
const S1: React.FC<T> = ({t}) => {
  const fl = wd(1, 'flowers'),
    starts = wd(1, 'starts'),
    saying = wd(1, 'saying'),
    days = wd(1, 'days'),
    but = wd(1, 'But'),
    who = wd(1, 'who');
  const v = fly(t, [
    [L(1) - 0.4, 1250, 590, 1.5],
    [wd(1, 'garden'), 860, 400, 1.38],
    [fl, 760, 360, 1.48],
    [starts - 0.2, 800, 380, 1.4],
    [starts + 0.5, 1230, 500, 1.7],
    [days + 0.3, 1250, 520, 1.85],
    [but, 1180, 520, 1.6],
    [who + 0.4, 1240, 470, 1.22],
    [LE(1) + 0.6, 1300, 470, 1.18],
  ]);
  const bloom = pr(t, fl - 0.5, fl + 1.1, eio);
  const n = pr(t, saying, days, lin) * 50;
  const pose: Pose = t < starts - 0.1 ? 'look' : t < but ? 'count' : 'look';
  // the ribbon arrives to tickle the chime
  const C: P[] = [
    [2000, 420],
    [1700, 380],
    [1400, 300],
    [1250, 220],
    [1180, 170],
    [1260, 140],
    [1330, 190],
  ];
  const s = pr(t, who - 0.6, who + 0.6, eo);
  return (
    <g>
      <Paint />
      <Villa t={t} v={v} bloom={bloom} wind={t > who ? 1.2 : 0.35} pages={5} board={n} boardO={pr(t, starts - 0.3, starts + 0.2)}>
        <Layer v={v} d={0.55}>
          <Petals t={t} a={fl} n={40} x={0} y={40} w={1050} vx={30} vy={130} seed={5} />
          {t > who - 0.6 && <Ribbon t={t} pts={along(C, Math.max(0, s - 0.6), s, t, 14)} w={30} seed={2} />}
          {t > days - 0.05 && (
            <Pop t={t} a={days - 0.05} b={but} x={1330} y={250} s={70} c={GOLDEN} edge={INK}>
              50 days
            </Pop>
          )}
        </Layer>
        <Layer v={v}>
          <Gran
            t={t}
            id={pose}
            x={pose === 'count' ? 1170 : 1180}
            y={1046}
            gh={700}
            flip={pose === 'look' && t < starts}
            mood={t > who ? 'worry' : pose === 'count' ? (t > days ? 'happy2' : 'calm') : 'happy'}
            lx={pose === 'count' ? 0.8 * sn(t, 0.9) : 0.6}
            ly={pose === 'count' ? 0.3 : -0.4}
          />
        </Layer>
        <Pop t={t} a={who} x={1560} y={560} s={120} c="#ffffff" edge={INK} r={4}>
          who?
        </Pop>
      </Villa>
    </g>
  );
};

/* ---------------- the beach ---------------- */
/* 2  Walk across the beach at noon. Hop, hop, hop. The sand is burning. Now step into the sea. Cool. Same sun, all morning. But land heats up fast, and water takes its time. */
const S2: React.FC<T> = ({t}) => {
  const hops = [wd(2, 'hop'), wd(2, 'hop', 2), wd(2, 'hop', 3)],
    burn = wd(2, 'burning'),
    step = wd(2, 'step'),
    cool = wd(2, 'Cool'),
    same = wd(2, 'Same'),
    fast = wd(2, 'heats'),
    water = wd(2, 'water');
  const v = knock(
    fly(t, [
      [L(2) - 0.4, 640, 640, 1.25],
      [hops[0], 700, 680, 1.3],
      [burn + 0.3, 640, 720, 1.38],
      [step, 940, 700, 1.3],
      [cool, 1120, 700, 1.34],
      [same - 0.2, 1140, 700, 1.3],
      [same + 0.8, 960, 520, 1.02],
      [LE(2) + 0.6, 960, 540, 1.05],
    ]),
    t,
    step + 0.3,
    12,
  );
  // where she is: walking, three hops, then a long hop into the water
  const hx = kf(t, [
    [L(2), 260],
    [hops[0], 420],
    [hops[1], 560],
    [hops[2], 680],
    [burn + 0.4, 760],
    [step, 790],
    [step + 0.5, 1180],
  ]);
  const hopUp = (a: number, b: number, hgt: number) => (t > a && t < b ? Math.sin(((t - a) / (b - a)) * Math.PI) * hgt : 0);
  const up = hopUp(hops[0] - 0.15, hops[0] + 0.25, 80) + hopUp(hops[1] - 0.12, hops[1] + 0.12, 70) + hopUp(hops[2] - 0.08, hops[2] + 0.3, 90) + hopUp(step, step + 0.5, 140) + (t < hops[0] - 0.2 ? Math.abs(sn(t, 0.7)) * 14 : 0);
  const inSea = t > step + 0.45;
  const pose: Pose = t > cool - 0.1 ? 'breeze' : 'hop';
  const fy = inSea ? 1040 : 1030;
  // the two thermometers
  const sandT = t < same ? kf(t, [[burn - 0.3, 0.3], [burn + 0.5, 0.97]]) : kf(t, [[same, 0.25], [same + 0.6, 0.3], [fast - 0.2, 0.4], [fast + 0.8, 0.92]], eo);
  const seaT = t < same ? 0.28 : kf(t, [[same, 0.25], [water, 0.32], [LE(2) + 0.5, 0.46]], lin);
  const sunA = pr(t, same, wd(2, 'morning') + 0.4, eio);
  const sx = t < same ? 1460 : mix(380, 1500, sunA),
    sy = t < same ? 210 : 330 - Math.sin(sunA * Math.PI * 0.9) * 210;
  return (
    <g>
      <Paint />
      <Place id="beach" v={v} d={0.6} />
      <Layer v={v} d={0.6}>
        <Sun t={t} x={sx} y={sy} r={72} hot={1} />
        <Rays x={sx} y={sy} c="#fff6c8" o={0.12} n={16} a={t * 3} />
        {[...Array(14)].map((_, i) => {
          const y = 760 + (i % 7) * 44,
            x = 60 + (i % 5) * 150 + rnd(i) * 80;
          return <path key={i} d={`M${x} ${y}q16 ${-10 + sn(t, 0.6, i * 0.2) * 8} 32 0t32 0t32 0`} stroke="#fff4d8" strokeWidth={3} fill="none" opacity={0.35 + 0.25 * sn(t, 0.9, i * 0.13)} />;
        })}
        <Shimmer t={t} y0={650} y1={1080} x0={900} x1={2000} n={60} c="#ffffff" o={0.55} />
      </Layer>
      <Layer v={v}>
        {/* footprints that steam */}
        {[340, 420, 560, 680].map((x, i) =>
          t > [hops[0] - 0.4, hops[0], hops[1], hops[2]][i] ? (
            <g key={i}>
              <ellipse cx={x} cy={1036} rx={20} ry={7} fill="#c9925a" opacity={0.6} />
              {[0, 1].map((k) => {
                const q = (t * 0.9 + k * 0.5 + i * 0.3) % 1;
                return <path key={k} d={`M${x - 8 + k * 14} ${1026 - q * 90}q-10 -14 0 -26q10 -12 0 -26`} stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.65} />;
              })}
            </g>
          ) : null,
        )}
        <Thermo t={t} x={t < same ? 420 : 600} y={t < same ? 1000 : 960} h={t < same ? 320 : 470} level={sandT} mood={sandT > 0.8 ? 'shock' : 'calm'} tag={t > same ? 'LAND' : undefined} tc="#e0562f" o={pr(t, burn - 0.5, burn - 0.1, back)} shake={sandT > 0.85 ? 1 : 0} />
        <Thermo t={t} x={t < same ? 1440 : 1220} y={t < same ? 1010 : 960} h={t < same ? 320 : 470} level={seaT} mood="calm" shut={t > water ? 0.55 : 0} tag={t > same ? 'SEA' : undefined} tc="#1f7fbf" o={pr(t, cool, cool + 0.4, back)} />
        <Gran t={t} id={pose} x={t < same ? hx : mix(1180, 1580, pr(t, same, same + 0.8))} y={fy} gh={t < same ? 500 : 380} up={up} mood={pose === 'breeze' ? (t > same ? 'happy2' : 'happy') : 'worry'} lx={0.7} ly={-0.2} sh={inSea ? 0 : 1} />
        {inSea && (
          <g>
            <Pool x={t < same ? 1180 : mix(1180, 1580, pr(t, same, same + 0.8))} y={fy - 8} w={t < same ? 300 : 230} t={t} />
            <Ring t={t} a={step + 0.5} x={1180} y={fy - 10} r={190} />
            <Ring t={t} a={cool} x={1180} y={fy - 10} r={240} />
            <Ring t={t} a={cool + 0.5} x={1180} y={fy - 10} r={200} />
          </g>
        )}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const d = t - (step + 0.45);
          if (d < 0 || d > 0.9) return null;
          const a = -Math.PI / 2 + (i - 3.5) * 0.3;
          return <Drop key={i} x={1180 + Math.cos(a) * 300 * d} y={fy - 20 + Math.sin(a) * 420 * d + 900 * d * d} r={10} />;
        })}
      </Layer>
      <Card t={t} a={fast} b={LE(2) + 1} x={600} y={130} s={58} c="#c0392b">
        land: fast
      </Card>
      <Card t={t} a={water + 0.2} b={LE(2) + 1} x={1220} y={130} s={58} c="#1f6fa8">
        water: slow
      </Card>
    </g>
  );
};

/** water round her ankles: a soft-edged pool of sea with a bright wavy rim */
const Pool: React.FC<{t: number; x: number; y: number; w: number}> = ({t, x, y, w}) => (
  <g>
    <defs>
      <radialGradient id="pool" cx=".5" cy=".4" r=".5">
        <stop offset="0" stopColor="#4fd2e0" stopOpacity=".95" />
        <stop offset=".7" stopColor="#3cc4d8" stopOpacity=".8" />
        <stop offset="1" stopColor="#3cc4d8" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx={x} cy={y + 30} rx={w} ry={w * 0.3} fill="url(#pool)" />
    <path d={`M${x - w * 0.55} ${y}${[...Array(6)].map((_, i) => `q${w * 0.092} ${(i % 2 ? 1 : -1) * (6 + sn(t, 0.9, i * 0.2) * 3)} ${w * 0.183} 0`).join('')}`} stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
  </g>
);

/* ---------------- the map ---------------- */
const BEACH_AT = M(79.95, 10.6); // a beach on the coast of Tamil Nadu, where the zoom out begins
/* 3  Now make that beach as big as Asia. All summer, the land bakes. The air above it warms, and rises, and leaves low pressure behind. */
const S3: React.FC<T> = ({t}) => {
  const big = wd(3, 'big'),
    asia = wd(3, 'Asia'),
    bakes = wd(3, 'bakes'),
    air = wd(3, 'air'),
    rises = wd(3, 'rises'),
    low = wd(3, 'low');
  const z0 = 42;
  const zz = Math.exp(kf(t, [[L(3) - 0.2, Math.log(z0)], [asia + 0.2, 0]], (x) => eio(x) * 0.6 + x * 0.4));
  const g = 1 - Math.log(zz) / Math.log(z0);
  const late = fly(t, [
    [asia + 0.2, 900, 470, 1.0],
    [bakes, 900, 470, 1.04],
    [air - 0.3, 880, 440, 1.25],
  ]);
  const v: View = t < asia + 0.2 ? {cx: BEACH_AT[0] - ((BEACH_AT[0] - 900) * g) / zz, cy: BEACH_AT[1] - ((BEACH_AT[1] - 470) * g) / zz, z: zz, r: 0} : late;
  const heat = pr(t, wd(3, 'summer') - 0.3, bakes + 0.3, eio);
  const beachW = 2112 / z0,
    beachO = cl((v.z - 2.6) / 2.4);
  // second shot: the plains, where warm air rises and leaves a low behind
  const ip = pr(t, air - 0.25, air + 0.35, ei);
  const pv = fly(t, [
    [air - 0.3, 960, 700, 1.3],
    [rises, 960, 520, 1.15],
    [low - 0.2, 980, 420, 1.12],
    [LE(3) + 0.6, 980, 480, 1.08],
  ]);
  const hole = popIn(t, low - 0.05, 0.5);
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <MapWorld t={t} v={v} heat={heat}>
          {beachO > 0 && (
            <g opacity={beachO}>
              <Pic id="beach" x={BEACH_AT[0] - beachW / 2} y={BEACH_AT[1] - (beachW * 1188) / 2112 / 2} w={beachW} />
              <rect x={BEACH_AT[0] - beachW / 2} y={BEACH_AT[1] - (beachW * 1188) / 2112 / 2} width={beachW} height={(beachW * 1188) / 2112} fill="none" stroke="#ffffff" strokeWidth={10} vectorEffect="non-scaling-stroke" />
            </g>
          )}
          {heat > 0 &&
            [...Array(22)].map((_, i) => {
              const [x, y] = M(64 + rnd(i * 3) * 48, 16 + rnd(i * 7) * 26),
                q = (t * 0.6 + rnd(i)) % 1;
              return <path key={i} d={`M${x} ${y - q * 60}q8 -10 0 -20t0 -20`} stroke="#fff1c8" strokeWidth={4} fill="none" strokeLinecap="round" opacity={heat * Math.sin(q * Math.PI) * 0.8} />;
            })}
          <Sun t={t} x={M(78, 36)[0]} y={M(78, 36)[1] - 140} r={70 * pr(t, wd(3, 'summer') - 0.3, wd(3, 'summer') + 0.3, back)} hot={heat} o={cl(heat * 3)} />
        </MapWorld>
      )}
      {g > 0.05 && g < 0.95 &&
        [...Array(10)].map((_, i) => {
          const a = (i / 10) * Math.PI * 2 + 0.3,
            q = cl((g - 0.08 - rnd(i) * 0.25) / 0.55),
            r = 200 + eo(q) * 1100;
          return q <= 0 || q >= 1 ? null : <Puff key={i} x={960 + Math.cos(a) * r} y={540 + Math.sin(a) * r * 0.7} s={1.2 + q * 2.5} o={Math.min(1, Math.sin(q * Math.PI) * 2.2)} seed={i} />;
        })}
      <Card t={t} a={asia} b={air - 0.25} x={960} y={140} s={64}>
        as big as Asia
      </Card>
      <Iris id="i3" x={960} y={560} p={ip}>
        <Place id="plains" v={pv} d={0.6} />
        <Layer v={pv} d={0.6}>
          <Sun t={t} x={1500} y={120} r={80} hot={1} />
          <Rays x={1500} y={120} c="#fff1b0" o={0.14} n={14} a={t * 2} />
        </Layer>
        <Layer v={pv}>
          {/* warm air: soft golden parcels that wobble upwards, and heat haze over the fields */}
          <defs>
            <radialGradient id="warm" cx=".4" cy=".35" r=".65">
              <stop offset="0" stopColor="#fffbe0" stopOpacity=".95" />
              <stop offset=".5" stopColor="#ffc35a" stopOpacity=".55" />
              <stop offset="1" stopColor="#ff8a2a" stopOpacity="0" />
            </radialGradient>
          </defs>
          {[...Array(8)].map((_, i) => {
            const y = 820 - i * 22 - ((t * 40) % 22);
            return <path key={'h' + i} d={`M-100 ${y}${[...Array(14)].map((_, j) => `q${80} ${(j % 2 ? 1 : -1) * (8 + sn(t, 0.8, i * 0.2) * 4)} 160 0`).join('')}`} stroke="#fff6d8" strokeWidth={4} fill="none" opacity={0.25 * pr(t, air - 0.2, air + 0.4)} />;
          })}
          {[...Array(14)].map((_, i) => {
            const st = air - 0.2 + rnd(i * 3) * 1.4,
              q = cl((t - st) / 3.2),
              x = 160 + rnd(i * 5) * 1600 + sn(t, 2.2, i * 0.3) * 30,
              y = 900 - eo(q) * 980,
              r = 60 + rnd(i * 7) * 50 + q * 40;
            return q <= 0 ? null : <circle key={i} cx={x} cy={y} r={r} fill="url(#warm)" opacity={Math.sin(cl(q * 1.2) * Math.PI) * 0.95} />;
          })}
          {[...Array(70)].map((_, i) => {
            const st = air - 0.3 + rnd(i * 2.3) * 2.6,
              x = rnd(i * 4.1) * 1920 + sn(t, 1.7, i * 0.2) * 14,
              y0 = 640 + rnd(i * 6.7) * 330,
              y = t < st ? y0 + sn(t, 1.2, i) * 8 : y0 - (t - st) ** 1.4 * 260,
              r = 10 + rnd(i * 9) * 5;
            return y < -60 ? null : (
              <g key={'a' + i}>
                <circle cx={x} cy={y} r={r} fill="#ffcf8a" stroke="#8a3a0e" strokeWidth={2.4} opacity={0.9} />
                <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.3} fill="#ffffff" opacity={0.85} />
              </g>
            );
          })}
          <Press t={t} x={980} y={600} s={1.7 * hole} kind="L" mood="shock" ly={-0.6} />
          {hole > 0 &&
            [0, 1, 2].map((i) => {
              const q = (t * 0.7 + i / 3) % 1;
              return <ellipse key={i} cx={980} cy={700} rx={420 * (1 - q)} ry={70 * (1 - q)} fill="none" stroke="#ff8a4a" strokeWidth={6} opacity={q * hole * 0.8} />;
            })}
        </Layer>
        <Card t={t} a={low + 0.1} x={980} y={150} s={64} c="#c0392b">
          low pressure
        </Card>
      </Iris>
    </g>
  );
};

/* ---------------- many ribbons at once: a stream of wind ---------------- */
/** n ribbons travel along curves made by path(k); each one is born, flows and fades, over and over */
const Stream: React.FC<{t: number; n: number; path: (k: number) => P[]; rate?: number; len?: number; w?: number; load?: number; dry?: number; o?: number; seed?: number; wob?: number; twist?: number}> = ({
  t,
  n,
  path,
  rate = 0.5,
  len = 0.38,
  w = 22,
  load = 0,
  dry = 0,
  o = 1,
  seed = 0,
  wob = 12,
  twist = 1.6,
}) =>
  o <= 0 ? null : (
    <g>
      {[...Array(n)].map((_, k) => {
        const ph = (t * rate * (0.8 + 0.4 * rnd(k + seed)) + rnd(k * 3 + seed)) % 1,
          head = ph * (1 + len),
          s0 = Math.max(0, head - len),
          s1 = Math.min(1, head);
        if (s1 - s0 < 0.03) return null;
        const fade = cl(ph * 6) * cl((1 - ph) * 5);
        return <Ribbon key={k} t={t} pts={along(path(k), s0, s1, t, wob, 30, k)} w={w * (0.7 + 0.6 * rnd(k * 5 + seed))} load={load} dry={dry} o={o * fade} seed={k} glints={k % 3 === 0} edge={0.7} twist={twist} />;
      })}
    </g>
  );
/* the coast seen side-on, with the sea on the left and the land on the right */
const Coast: React.FC<{t: number; v: View; cold?: number; children?: any}> = ({t, v, cold = 0, children}) => (
  <g>
    <Flipped>
      <Place id="beach" v={mirror(v)} d={0.6} />
    </Flipped>
    {cold > 0 && <rect width={1920} height={1080} fill="#8fb8e8" opacity={0.3 * cold} style={{mixBlendMode: 'multiply'}} />}
    {cold > 0 && <rect width={1920} height={1080} fill="#ffffff" opacity={0.12 * cold} />}
    <Layer v={v} d={0.6}>
      <Shimmer t={t} y0={650} y1={1080} x0={-100} x1={1000} n={60} c="#ffffff" o={0.5} />
    </Layer>
    {children}
  </g>
);

/* 4  Out over the ocean the air is cooler, and the pressure is high. And air has one habit. It always moves from high pressure to low. So the sea wind comes rushing in. */
const S4: React.FC<T> = ({t}) => {
  const cooler = wd(4, 'cooler'),
    high = wd(4, 'high'),
    high2 = wd(4, 'high', 2),
    ocean = wd(4, 'ocean'),
    And = wd(4, 'and', 2),
    habit = wd(4, 'habit'),
    moves = wd(4, 'moves'),
    low = wd(4, 'low'),
    So = wd(4, 'So'),
    rush = wd(4, 'rushing');
  const land = high + 0.05;
  const v = knock(
    fly(t, [
      [L(4) - 0.4, 1100, 330, 1.18],
      [cooler, 1060, 420, 1.15],
      [high - 0.3, 960, 560, 1.1],
      [And, 960, 600, 1.14],
    ]),
    t,
    land,
    22,
    0.6,
  );
  const hy = t < high - 0.5 ? -500 : mix(-500, 600, pr(t, high - 0.5, land, ei));
  const sq = t > land ? Math.exp(-(t - land) * 5) * Math.cos((t - land) * 22) * 0.9 : 0;
  const ip = pr(t, And - 0.1, And + 0.45, ei);
  // second shot: the coast side-on
  const cv = fly(t, [
    [And, 960, 540, 1.02],
    [moves, 960, 540, 1.05],
    [So, 1000, 560, 1.1],
    [rush, 1060, 580, 1.18],
    [LE(4) + 0.6, 1120, 580, 1.22],
  ]);
  const flowO = pr(t, moves - 0.2, high2 + 0.3);
  const path = (k: number): P[] => {
    const y = 560 + (k % 5) * 60 + rnd(k) * 30;
    return [
      [260 + rnd(k * 2) * 140, 470 + rnd(k * 3) * 40],
      [520, y],
      [900, y + 10],
      [1250, y - 20],
      [1500, 560],
      [1560, 470],
    ];
  };
  const gulp = t > low ? Math.abs(Math.sin((t - low) * 6)) : 0;
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <g>
          <Place id="ocean" v={v} d={0.6} />
          <rect width={1920} height={1080} fill="#bfe6ff" opacity={0.18 * pr(t, cooler - 0.6, cooler + 0.3)} />
          <Layer v={v} d={0.6}>
            <Shimmer t={t} y0={760} y1={1080} n={70} c="#ffffff" o={0.55} />
          </Layer>
          <Layer v={v}>
            {/* cool air sinking: soft blue chevrons that drift down */}
            {[...Array(12)].map((_, i) => {
              const q = (t * 0.45 + rnd(i * 3)) % 1,
                x = 260 + (i % 6) * 280 + rnd(i) * 60,
                y = 80 + q * 560;
              return <path key={i} d={`M${x - 34} ${y - 16}L${x} ${y + 14}L${x + 34} ${y - 16}`} stroke="#e8f7ff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(q * Math.PI) * 0.75 * pr(t, cooler - 0.6, cooler)} />;
            })}
            {t > land &&
              [...Array(16)].map((_, i) => {
                const d = t - land,
                  a = -Math.PI / 2 + (i - 7.5) * 0.18;
                return d > 1.1 ? null : <Drop key={i} x={960 + Math.cos(a) * 700 * d * (0.6 + rnd(i) * 0.6)} y={740 + Math.sin(a) * 700 * d + 1300 * d * d} r={14} />;
              })}
            <Ring t={t} a={land} x={960} y={760} r={500} life={1.4} />
            <Air t={t} x0={-100} x1={2020} y0={60} y1={760} dense={pr(t, ocean - 0.3, high, eio)} n={110} drift={-t * 8} />
            <Press t={t} x={960} y={hy} s={1.5} kind="H" mood={t > land ? 'sly' : 'calm'} squash={sq + (t > land ? 0.15 : 0)} ly={0.4} shadow={t > land ? 1 : 0} />
          </Layer>
          <Card t={t} a={high} b={And} x={960} y={130} s={64} c="#1f5f9f">
            high pressure
          </Card>
        </g>
      )}
      <Iris id="i4" x={960} y={620} p={ip} c="#dff4ff">
        <Coast t={t} v={cv}>
          <Layer v={cv}>
            <Air t={t} x0={-100} x1={880} y0={140} y1={700} dense={1} n={70} drift={flowO * t * 30} />
            <Air t={t} x0={1100} x1={2020} y0={140} y1={700} dense={0} n={50} c="#ffd9a8" drift={-t * 6} />
            <Stream t={t} n={9} path={path} rate={0.45} w={40} o={flowO} wob={6} twist={0.9} />
            <Press t={t} x={430} y={300} s={1.05} kind="H" mood={t > moves ? 'happy2' : 'sly'} lx={1} squash={0.15 - flowO * 0.12} />
            <Press t={t} x={1560} y={330} s={1.05 + gulp * 0.06} kind="L" mood={t > low ? 'laugh' : t > habit ? 'happy' : 'shock'} lx={-1} />
            {t > So &&
              [...Array(16)].map((_, i) => {
                const q = (t * 1.6 + rnd(i)) % 1;
                return <circle key={i} cx={900 + q * 900} cy={980 - rnd(i * 3) * 160 - Math.sin(q * Math.PI) * 30} r={4 + rnd(i * 5) * 5} fill="#f6d9a0" opacity={Math.sin(q * Math.PI) * 0.8} />;
              })}
          </Layer>
          <Streaks t={t} n={18} v={2400} c="#ffffff" o={0.3 * pr(t, So, rush)} y0={500} y1={1000} h={6} />
          <Pop t={t} a={habit - 0.1} b={moves - 0.05} x={960} y={150} s={80} c="#ffffff" edge={INK}>
            one habit
          </Pop>
          <Card t={t} a={moves + 0.1} b={So + 0.2} x={960} y={140} s={64}>
            high → low
          </Card>
          <Card t={t} a={rush - 0.1} x={1200} y={140} s={64} c="#1f6fa8">
            sea wind
          </Card>
        </Coast>
      </Iris>
    </g>
  );
};

/* 5  It does not come empty-handed. It has crossed a whole ocean, drinking all the way. This is the southwest monsoon. */
const SW_PATH = (k: number): P[] => [M(52 + k * 2, -9 + k * 1.5), M(62 + k, -1 + k), M(70 + k * 0.6, 6.5 + k * 0.4), M(76.2, 10.5 + k * 1.6), M(79 + k, 17 + k), M(83 + k, 24 + k * 0.6)];
const S5: React.FC<T> = ({t}) => {
  const empty = wd(5, 'empty-handed'),
    crossed = wd(5, 'crossed'),
    drink = wd(5, 'drinking'),
    way = wd(5, 'way'),
    This = wd(5, 'This'),
    sw = wd(5, 'southwest');
  const v = fly(t, [
    [L(5) - 0.4, 960, 560, 1.06],
    [crossed, 960, 600, 1.1],
    [way, 960, 560, 1.08],
  ]);
  const roll = (t - L(5)) * 520;
  const load = pr(t, crossed, way + 0.2, lin);
  const w = 44 + load * 40;
  const pts: P[] = [...Array(50)].map((_, i) => {
    const q = i / 49;
    return [mix(-200, 1450, q), 560 + Math.sin(q * 5 - t * 2.4) * 60 + Math.sin(t * 0.9) * 30 - q * 40];
  });
  const head = pts[49];
  const sips = [crossed + 0.3, drink, drink + 0.45, way - 0.1];
  const bulge = sips.reduce((b, s) => (t > s && t < s + 1 ? 1 - (t - s) : b), -9);
  const ip = pr(t, This - 0.15, This + 0.4, ei);
  const mv = fly(t, [
    [This - 0.2, 760, 700, 1.25],
    [sw, 820, 640, 1.05],
    [LE(5) + 0.6, 840, 620, 1.0],
  ]);
  const flow = pr(t, This - 0.2, sw + 0.4, eo);
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <g>
          <Place id="ocean" v={v} d={0.4} op={0} />
          <g>{/* the ocean rolls past: we fly with the wind */}</g>
          <RollOcean t={t} x={roll} v={v} />
          <Layer v={v}>
            {[...Array(22)].map((_, i) => {
              const per = 1.1 + rnd(i) * 0.6,
                q = ((t + rnd(i * 3) * per) % per) / per,
                x0 = 100 + rnd(i * 7 + Math.floor((t + rnd(i * 3) * per) / per)) * 1300,
                y0 = 980 - rnd(i * 5) * 60,
                tx = x0 + 120,
                ty = 560 + Math.sin((tx / 1650) * 5 - t * 2.4) * 60;
              return t < crossed - 0.3 ? null : <Drop key={i} x={mix(x0, tx, q) - q * 200} y={mix(y0, ty, eo(q))} r={9 + 5 * (1 - q)} o={Math.sin(q * Math.PI) * 1.2} a={-20} />;
            })}
            {[0, 1, 2, 3].map((i) => {
              const q = i / 3,
                p = pts[Math.round(10 + q * 34)];
              return <Puff key={i} t={t} x={p[0] + sn(t, 3, i) * 10} y={p[1] - 70 - load * 90} s={(0.25 + load * 0.55) * (0.8 + rnd(i) * 0.4) * pr(t, crossed + i * 0.4, crossed + i * 0.4 + 1.2, back)} dark={load * 0.25} seed={i} />;
            })}
            <Ribbon t={t} pts={pts} w={w} load={load} bulge={bulge} />
            <Glow x={head[0]} y={head[1]} r={160} c="#e8fbff" o={0.4} />
          </Layer>
          <Streaks t={t} n={14} v={1800} c="#ffffff" o={0.25} y0={150} y1={950} h={5} />
          <Card t={t} a={empty - 0.1} b={crossed} x={960} y={150} s={60}>
            not empty-handed
          </Card>
        </g>
      )}
      <Iris id="i5" x={head[0]} y={head[1]} p={ip} c="#dff4ff">
        <MapWorld t={t} v={mv} heat={0.85}>
          {[0, 1, 2].map((k) => (
            <Ribbon key={k} t={t} pts={along(SW_PATH(k), 0, flow * (0.95 - k * 0.08), t, 10, 50, k)} w={54 - k * 8} load={1} seed={k} o={flow > 0.02 ? 1 : 0} />
          ))}
          <Press t={t} x={M(76, 27)[0]} y={M(76, 27)[1] - 40} s={0.7} kind="L" mood="laugh" lx={-0.8} ly={0.6} />
          <Press t={t} x={M(66, 0)[0]} y={M(66, 0)[1]} s={0.7} kind="H" mood="happy2" lx={0.8} ly={-0.6} />
        </MapWorld>
        <Compass t={t} x={230} y={250} from={225} o={pr(t, sw - 0.2, sw + 0.3)} />
        <Card t={t} a={sw} x={1060} y={130} s={66} c="#1f6fa8">
          southwest monsoon
        </Card>
      </Iris>
    </g>
  );
};
/** the ocean, rolling past for ever */
const RollOcean: React.FC<{t: number; x: number; v: View}> = ({t, x, v}) => (
  <g>
    <Roll id="ocean" x={x} v={v} d={0.5} />
    <Layer v={v} d={0.5}>
      <Shimmer t={t} y0={760} y1={1080} n={70} c="#ffffff" o={0.5} />
    </Layer>
  </g>
);

/* 6  Early in June, it touches the southern tip of India. Then it runs into a wall: the Western Ghats. The wind climbs. The clouds burst. One side turns a hundred shades of green. The other side gets the leftovers. */
const GREENS = ['#2e8b3a', '#4caf50', '#7ccf4a', '#1f6f3a', '#9be05a', '#3fa860', '#5cc26a', '#2a9a5a'];
const S6: React.FC<T> = ({t}) => {
  const june = wd(6, 'June'),
    touch = wd(6, 'touches'),
    runs = wd(6, 'runs'),
    wall = wd(6, 'wall'),
    west = wd(6, 'Western'),
    climbs = wd(6, 'climbs'),
    clouds = wd(6, 'clouds'),
    burst = wd(6, 'burst'),
    one = wd(6, 'One'),
    green = wd(6, 'green'),
    other = wd(6, 'other'),
    left = wd(6, 'leftovers');
  const TIP = M(77.3, 8.4);
  const v = knock(
    fly(t, [
      [L(6) - 0.4, 840, 640, 1.0],
      [june, 840, 700, 1.5],
      [touch + 0.3, 850, 760, 2.3],
      [runs, 830, 700, 2.0],
      [west + 0.3, 810, 690, 2.05],
      [LE(6), 810, 690, 2.1],
    ]),
    t,
    wall,
    14,
  );
  const arrive = pr(t, L(6) - 0.3, touch, eio);
  const ghat = pr(t, runs - 0.1, wall + 0.2, eo);
  const fronts = pr(t, runs, wall, eo);
  const ip = pr(t, wd(6, 'wind') - 0.35, wd(6, 'wind') + 0.25, ei);
  // the side view of the Ghats
  const gv = fly(t, [
    [climbs - 0.4, 560, 600, 1.15],
    [burst, 560, 540, 1.1],
    [one + 0.3, 520, 560, 1.12],
    [green, 600, 580, 1.08],
    [other, 1360, 680, 1.45],
    [LE(6) + 0.6, 1400, 700, 1.55],
  ]);
  const CL: P[] = [
    [-200, 980],
    [150, 860],
    [420, 640],
    [640, 420],
    [820, 250],
    [960, 170],
    [1200, 230],
    [1500, 330],
    [2000, 360],
  ];
  const climb = pr(t, climbs - 0.6, other + 0.2, (x) => x);
  const sHead = mix(0.1, 1, climb);
  const flash = t > burst ? Math.exp(-(t - burst) * 6) : 0;
  const rain = pr(t, burst - 0.05, burst + 0.4) * (1 - pr(t, other + 0.5, LE(6), lin) * 0.5);
  const leaves = pr(t, one - 0.1, green + 0.4, lin);
  const drops = [0, 1, 2, 3, 4, 5, 6].map((i) => other + 0.05 + i * 0.2);
  const lastHit = drops[6] + 0.55;
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <g>
          <MapWorld t={t} v={v} heat={0.85} ghats={ghat}>
            {[0, 1, 2].map((k) => {
              const path: P[] = k === 0 ? [M(66, -2), M(71, 3), M(75, 6.5), TIP] : [M(64 + k, 4 + k * 2), M(68 + k, 8 + k * 2.6), M(72 - k * 0.2, 11 + k * 3), M(74.4 - k * 0.6, 12.5 + k * 3.6)];
              const p = k === 0 ? arrive : fronts;
              return <Ribbon key={k} t={t} pts={along(path, 0, Math.max(0.02, p), t, 6, 40, k)} w={22} load={1} seed={k} o={p > 0.02 ? 1 : 0} />;
            })}
            <Ring t={t} a={touch} x={TIP[0]} y={TIP[1]} r={60} c="#ffffff" />
            <Ring t={t} a={touch + 0.3} x={TIP[0]} y={TIP[1]} r={40} c="#ffffff" />
            {t > wall &&
              [...Array(10)].map((_, i) => {
                const d = t - wall,
                  [gx, gy] = M(73.8 + i * 0.25, 18 - i * 0.9);
                return d > 0.9 ? null : <Drop key={i} x={gx - 30 * d - 10} y={gy - 40 * d + 60 * d * d} r={3.5} o={1 - d} />;
              })}
          </MapWorld>
          <Card t={t} a={june} b={runs} x={960} y={140} s={64} c="#1f6fa8">
            early June
          </Card>
          <Card t={t} a={west} x={960} y={140} s={64} c="#1f7a2a">
            Western Ghats
          </Card>
        </g>
      )}
      <Iris id="i6" x={960} y={560} p={ip} c="#dff4ff">
        <Place id="ghats" v={gv} d={0.6} />
        {flash > 0 && <rect width={1920} height={1080} fill="#ffffff" opacity={flash * 0.6} />}
        <Layer v={gv} d={0.6}>
          {/* leaf by leaf the wet side turns green: clumps sprout from the slope, from the bottom up */}
          <rect x={-200} y={0} width={1120} height={1200} fill="#3fd04a" opacity={0.16 * leaves} style={{mixBlendMode: 'overlay'}} />
          {[...Array(54)].map((_, i) => {
            const bx = 30 + rnd(i * 3.1) * 820,
              by = 560 + rnd(i * 7.7) * 520 - bx * 0.18,
              k = (1 - by / 1080) * 0.6 + rnd(i * 2) * 0.4;
            return (
              <g key={i}>
                {[...Array(7)].map((_, j) => {
                  const p = pr(leaves, k * 0.8 + j * 0.012, k * 0.8 + j * 0.012 + 0.12, back);
                  return <Leaf key={j} x={bx} y={by} s={p * (0.45 + rnd(i * 5 + j) * 0.4)} a={-160 + j * 23 + sn(t, 2.2, i * 0.1 + j * 0.05) * 6} c={GREENS[(i + j) % 8]} />;
                })}
              </g>
            );
          })}
          <Sparks t={t} n={leaves > 0 ? 16 : 0} x={60} y={300} w={420} h={700} c="#ffffff" r={14} />
          <Sapling t={t} x={1420} y={905} s={1.1} joy={pr(t, lastHit, lastHit + 0.4)} lx={-0.3} />
          {drops.map((a, i) => {
            const q = (t - a) / 0.55;
            if (q < 0 || q > 1) return null;
            const tx = i === 6 ? 1420 : 1300 + rnd(i * 3) * 280;
            return <Drop key={i} x={tx} y={mix(320, i === 6 ? 770 : 900, q * q)} r={12} />;
          })}
          {drops.map((a, i) => (
            <Ring key={'r' + i} t={t} a={a + 0.55} x={i === 6 ? 1420 : 1300 + rnd(i * 3) * 280} y={i === 6 ? 780 : 905} r={30} c="#ffffff" />
          ))}
          <Downpour t={t} o={rain} n={150} x0={-150} x1={950} y0={60} floor={1080} slant={-0.12} rings={0} c="#f4fbff" />
        </Layer>
        <Layer v={gv}>
          {[0, 1, 2, 3].map((i) => {
            const p = spline(CL, 0.22 + i * 0.07);
            return <Puff key={i} t={t} x={p[0] - 260 + i * 40} y={p[1] - 40 + (i % 2) * 50} s={pr(t, clouds - 0.4 + i * 0.12, clouds + 0.2 + i * 0.12, back) * (0.45 + i * 0.06) * (1 - pr(t, other, other + 1) * 0.3)} dark={0.2 + 0.4 * pr(t, burst - 0.2, burst)} seed={i} o={0.92} />;
          })}
          <Ribbon t={t} pts={along(CL, Math.max(0, sHead - 0.45), sHead, t, 16)} w={70 - climb * 40} load={1 - climb * 0.85} />
        </Layer>
        <Card t={t} a={one + 0.2} b={other - 0.1} x={560} y={130} s={60} c="#1f7a2a">
          wet side
        </Card>
        <Card t={t} a={other + 0.1} x={1340} y={130} s={60} c="#a8641a">
          dry side
        </Card>
      </Iris>
    </g>
  );
};

/* 7  By the middle of July, it has covered the whole country. And in Mawsynram, in Meghalaya, one year of rain would stand eleven metres deep. That is your house, with fish in the bedroom. */
const MAWS = M(91.58, 25.3);
const S7: React.FC<T> = ({t}) => {
  const july = wd(7, 'July'),
    country = wd(7, 'country'),
    maws = wd(7, 'Mawsynram'),
    megh = wd(7, 'Meghalaya'),
    one = wd(7, 'one'),
    eleven = wd(7, 'eleven'),
    deep = wd(7, 'deep'),
    That = wd(7, 'That'),
    house = wd(7, 'house'),
    fish = wd(7, 'fish');
  const v = fly(t, [
    [L(7) - 0.4, 900, 480, 1.0],
    [country, 900, 470, 1.04],
    [maws - 0.2, 980, 470, 1.15],
    [megh, MAWS[0], MAWS[1], 2.4],
  ]);
  const front = kf(t, [
    [L(7) - 0.3, 8],
    [country, 34],
  ]);
  const ip = pr(t, megh - 0.05, megh + 0.5, ei);
  const PX = 68,
    GX = 700,
    GY = 1000;
  const mv = fly(t, [
    [megh, 760, 560, 1.1],
    [one, 760, 520, 1.0],
    [deep, 760, 500, 0.98],
    [That, 760, 560, 1.02],
    [house + 0.3, 760, 560, 1.03],
    [fish, 700, 730, 1.5],
    [LE(7) + 0.6, 690, 750, 1.6],
  ]);
  const water = pr(t, one - 0.2, deep, eio) * 11;
  const fishX = t < house ? 0 : mix(1000, 640, pr(t, house, fish + 0.2, eio));
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <g>
          <MapWorld t={t} v={v} heat={0.85} front={front}>
            {[0, 1].map((k) => (
              <Stream key={k} t={t} n={6} path={(j) => (k ? [M(86, 6 + j), M(89, 14 + j), M(90, 21 + j * 0.5), M(86 - j * 2, 26 + j * 0.4), M(78 - j * 2, 29)] : SW_PATH(j % 3))} rate={0.45} w={18} load={1} seed={k * 9} />
            ))}
            {t > maws - 0.2 && (
              <g transform={`translate(${MAWS[0]} ${MAWS[1]}) scale(${popIn(t, maws - 0.2) / Math.max(1, v.z * 0.6)})`}>
                <path d="M0 0C-18 -22 -26 -34 -26 -48A26 26 0 1 1 26 -48C26 -34 18 -22 0 0Z" fill="#e0562f" stroke={INK} strokeWidth={4} />
                <circle cy={-48} r={10} fill="#ffffff" />
              </g>
            )}
          </MapWorld>
          <Card t={t} a={L(7) - 0.2} b={july} x={960} y={1000} s={58} c="#1f6fa8">
            early June
          </Card>
          <Card t={t} a={july} b={maws} x={960} y={130} s={64} c="#1f7a2a">
            mid-July: all of India
          </Card>
          <Card t={t} a={maws} x={1250} y={330} s={58} c="#c0392b">
            Mawsynram
          </Card>
        </g>
      )}
      <Iris id="i7" x={960} y={540} p={ip} c="#dff4ff">
        <Place id="meghalaya" v={mv} d={0.6} />
        <Layer v={mv} d={0.6}>
          <Downpour t={t} o={0.5} n={70} y0={-100} floor={1080} rings={0} v={1300} />
        </Layer>
        <Layer v={mv}>
          <House t={t} x={GX} y={GY} px={PX} water={water} fishX={fishX} show={popIn(t, That, 0.6)} />
          {/* a metre stick beside the glass */}
          <g opacity={pr(t, one - 0.4, one)}>
            <rect x={GX - 380} y={GY - 11 * PX - 20} width={46} height={11 * PX + 20} rx={8} fill="url(#pCream)" stroke={INK} strokeWidth={4} />
            {[...Array(12)].map((_, i) => (
              <g key={i}>
                <path d={`M${GX - 334} ${GY - i * PX}h-${i % 5 ? 18 : 30}`} stroke={INK} strokeWidth={4} />
                {(i === 0 || i === 5 || i === 11) && (
                  <text x={GX - 395} y={GY - i * PX + 12} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill="#ffffff" stroke={INK} strokeWidth={9} paintOrder="stroke">
                    {i + ' m'}
                  </text>
                )}
              </g>
            ))}
          </g>
          <Gran t={t} id="look" x={1120} y={GY} gh={108} mood="shock" ly={-0.8} />
        </Layer>
        <Card t={t} a={one} x={960} y={110} s={56} c="#1f6fa8">
          one year of rain: 11 m
        </Card>
        <Card t={t} a={That + 0.2} x={1440} y={250} s={40} c={INK}>
          an amount, not a flood
        </Card>
      </Iris>
    </g>
  );
};

/* 8  Then winter comes, and the trick runs backwards. Now the land cools first, and the sea stays warm. So the wind turns round, and blows from the land to the sea. Dry. */
const S8: React.FC<T> = ({t}) => {
  const winter = wd(8, 'winter'),
    trick = wd(8, 'trick'),
    runs = wd(8, 'runs'),
    Now = wd(8, 'Now'),
    cools = wd(8, 'cools'),
    stays = wd(8, 'stays'),
    So = wd(8, 'So'),
    turns = wd(8, 'turns'),
    blows = wd(8, 'blows'),
    dry = wd(8, 'Dry');
  const v = fly(t, [
    [L(8) - 0.4, 900, 560, 1.12],
    [trick, 960, 520, 1.08],
    [Now - 0.3, 1000, 520, 1.15],
  ]);
  const C: P[] = [
    [-300, 700],
    [200, 600],
    [700, 640],
    [1200, 520],
    [1700, 560],
    [2300, 470],
  ];
  const s = kf(t, [
    [L(8) - 0.4, 0.3],
    [trick - 0.4, 0.66],
    [trick + 0.25, 0.7],
    [runs + 0.15, 0.68],
    [Now, 0.25],
  ]);
  const rew = between(t, runs - 0.05, Now - 0.2);
  const ip = pr(t, Now - 0.25, Now + 0.3, ei);
  const cv = fly(t, [
    [Now - 0.3, 960, 560, 1.08],
    [stays, 960, 560, 1.04],
    [So, 960, 540, 1.02],
    [blows, 900, 560, 1.06],
    [LE(8) + 0.6, 820, 560, 1.12],
  ]);
  const landT = kf(t, [[Now, 0.62], [cools, 0.58], [wd(8, 'first') + 0.4, 0.12]], eo),
    seaT = 0.56 + sn(t, 3) * 0.01;
  const thO = 1 - pr(t, So - 0.1, So + 0.3, ei);
  const flowO = pr(t, turns - 0.1, blows);
  const path = (k: number): P[] => {
    const y = 560 + (k % 5) * 60 + rnd(k) * 30;
    return [
      [1660 - rnd(k * 2) * 140, 470 + rnd(k * 3) * 40],
      [1400, y],
      [1020, y + 10],
      [670, y - 20],
      [420, 560],
      [380, 470],
    ];
  };
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <g>
          <Place id="winter" v={v} d={0.6} />
          <Layer v={v} d={0.6}>
            <Clouds2 t={t} />
          </Layer>
          <Layer v={v}>
            <Ribbon t={t} pts={along(C, Math.max(0, s - 0.42), s, t * (rew ? -1.5 : 1), 22)} w={46} dry={0.35} />
            {rew &&
              [0, 1, 2, 3, 4, 5].map((i) => {
                const q = (t * 2.2 + i / 6) % 1;
                return <path key={i} d={`M${1500 - q * 1300} ${480 + i * 40}h${-120 - i * 20}`} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.7} />;
              })}
          </Layer>
          <Motes t={t} n={50} c="#ffffff" o={0.8} r={3.5} vx={-30} vy={10} />
          {rew && (
            <g transform={`translate(960 300) scale(${popIn(t, runs - 0.05)})`}>
              <circle r={92} fill="url(#pPanel)" stroke={INK} strokeWidth={6} />
              <path d="M8 -40L-46 0L8 40ZM58 -40L4 0L58 40Z" fill="#1f6fa8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            </g>
          )}
          <Card t={t} a={winter} b={runs - 0.1} x={960} y={140} s={64} c="#1f6fa8">
            winter
          </Card>
        </g>
      )}
      <Iris id="i8" x={960} y={540} p={ip} c="#e8f6ff">
        <Coast t={t} v={cv} cold={1 - pr(t, dry - 0.2, dry + 0.3) * 0.5}>
          <Layer v={cv}>
            <Air t={t} x0={1040} x1={2020} y0={140} y1={700} dense={pr(t, So - 0.2, So + 0.6)} n={70} c="#e8f2ff" drift={-flowO * t * 30} o={pr(t, So - 0.4, So)} />
            <Air t={t} x0={-100} x1={860} y0={140} y1={700} dense={0} n={50} c="#ffe2b8" drift={t * 6} o={pr(t, So - 0.4, So)} />
            <Stream t={t} n={9} path={path} rate={0.45} w={40} o={flowO} wob={6} twist={0.9} dry={1} />
            <Thermo t={t} x={1450} y={940} h={430} level={landT} mood={landT < 0.3 ? 'worry' : 'calm'} tag="LAND" tc="#e0562f" shake={landT < 0.3 ? 1 : 0} scarf={landT < 0.4} o={thO * pr(t, Now - 0.1, Now + 0.3, back)} />
            <Thermo t={t} x={480} y={940} h={430} level={seaT} mood="happy2" tag="SEA" tc="#1f7fbf" o={thO * pr(t, Now + 0.1, Now + 0.5, back)} />
            <Press t={t} x={1500} y={300} s={1.05 * popIn(t, So - 0.1, 0.5)} kind="H" mood="sly" lx={-1} />
            <Press t={t} x={420} y={330} s={1.05 * popIn(t, So + 0.1, 0.5)} kind="L" mood={t > blows ? 'happy' : 'shock'} lx={1} />
            {t > dry - 0.1 &&
              [0, 1, 2].map((i) => <Poofy key={i} t={t} a={dry - 0.1 + i * 0.12} x={1250 + i * 200} y={900 - i * 40} />)}
          </Layer>
          <Card t={t} a={cools} b={So - 0.1} x={1450} y={140} s={58} c="#1f6fa8">
            land cools fast
          </Card>
          <Card t={t} a={stays} b={So - 0.1} x={480} y={140} s={58} c="#c0392b">
            sea stays warm
          </Card>
          <Card t={t} a={blows} b={dry - 0.1} x={960} y={140} s={64}>
            land → sea
          </Card>
          <Pop t={t} a={dry} x={960} y={160} s={130} c="#fff3c4" edge={INK} r={-3}>
            DRY
          </Pop>
        </Coast>
      </Iris>
    </g>
  );
};
/** soft winter clouds drifting high up */
const Clouds2: React.FC<{t: number}> = ({t}) => (
  <g opacity={0.8}>
    {[0, 1, 2].map((i) => (
      <Puff key={i} t={t} x={((200 + i * 700 + t * 18) % 2400) - 240} y={120 + i * 40} s={0.35 + i * 0.08} seed={i} o={0.7} />
    ))}
  </g>
);
/** a puff of dry dust */
const Poofy: React.FC<{t: number; a: number; x: number; y: number}> = ({t, a, x, y}) => {
  const q = (t - a) / 1.1;
  if (q < 0 || q > 1) return null;
  return (
    <g opacity={1 - q}>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={x + Math.cos(i * 1.3) * 90 * eo(q)} cy={y + Math.sin(i * 1.3) * 40 * eo(q) - q * 30} r={(30 + i * 6) * (1 - q * 0.5)} fill="#f3e2bf" stroke="#c9a36a" strokeWidth={3} />
      ))}
    </g>
  );
};

/* 9  Almost dry. Part of it crosses the Bay of Bengal, drinks again, and rains on the east and the south. That is the northeast monsoon. */
const NE_PATH = (k: number): P[] => [M(97 - k, 30 - k * 0.5), M(88 - k * 2, 26 - k * 1.2), M(80 - k * 2, 22 - k * 1.5), M(72 - k * 1.5, 17 - k * 1.5), M(64 - k, 12 - k)];
const BAY_PATH: P[] = [M(93, 24), M(91, 19), M(87.5, 14.5), M(83.5, 12), M(80.3, 11.2), M(77.8, 9.8)];
const S9: React.FC<T> = ({t}) => {
  const almost = wd(9, 'Almost'),
    part = wd(9, 'Part'),
    bay = wd(9, 'Bay'),
    drinks = wd(9, 'drinks'),
    rains = wd(9, 'rains'),
    south = wd(9, 'south'),
    That = wd(9, 'That'),
    ne = wd(9, 'northeast');
  const v = fly(t, [
    [L(9) - 0.4, 920, 470, 1.15],
    [part, 980, 520, 1.3],
    [bay, 1000, 600, 1.55],
    [rains, 920, 660, 1.85],
    [south, 900, 680, 1.95],
  ]);
  const s = pr(t, part - 0.2, rains, eio);
  const load = pr(t, drinks - 0.3, drinks + 0.8);
  const rain = pr(t, rains - 0.3, rains + 0.3);
  const [rx, ry] = M(79.8, 11.5);
  const ip = pr(t, south + 0.1, south + 0.6, ei);
  const ev = fly(t, [
    [south, 960, 560, 1.12],
    [LE(9) + 0.6, 1000, 600, 1.2],
  ]);
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <g>
          <MapWorld t={t} v={v} heat={-1} seaWarm={0.6}>
            <Stream t={t} n={8} path={(k) => NE_PATH(k % 3)} rate={0.4} w={20} dry={1} wob={6} />
            <Ribbon t={t} pts={along(BAY_PATH, Math.max(0, s - 0.45), Math.max(0.03, s), t, 8, 44)} w={34} dry={1 - load} load={load} o={s > 0.02 ? 1 : 0} />
            {t > drinks - 0.4 &&
              [...Array(14)].map((_, i) => {
                const per = 0.9,
                  q = ((t + rnd(i) * per) % per) / per,
                  [bx, by] = M(84 + rnd(i * 3) * 6, 12.5 + rnd(i * 5) * 5);
                return <Drop key={i} x={bx} y={by - q * 50} r={4 * (1 - q * 0.5)} o={Math.sin(q * Math.PI) * (1 - rain * 0.7)} />;
              })}
            {/* the one drop still clinging on, when it is almost dry */}
            {t > almost - 0.1 && t < part + 0.5 && <Drop x={M(83, 23)[0]} y={M(83, 23)[1] + 18 + sn(t, 0.5) * 3} r={9 * popIn(t, almost - 0.1)} />}
            <Puff t={t} x={rx + 10} y={ry - 70} s={0.28 * pr(t, rains - 0.6, rains, back)} dark={0.35} />
            {rain > 0 &&
              [...Array(16)].map((_, i) => {
                const q = (t * 1.8 + rnd(i)) % 1;
                return <path key={i} d={`M${rx - 50 + rnd(i * 3) * 110} ${ry - 50 + q * 70}l-3 12`} stroke="#e8f6ff" strokeWidth={2.5} strokeLinecap="round" opacity={rain * Math.sin(q * Math.PI)} />;
              })}
            {rain > 0 && [0, 1, 2].map((i) => <Ring key={i} t={t} a={rains + i * 0.4} x={rx - 10 + i * 12} y={ry + 26} r={40} c="#ffffff" />)}
          </MapWorld>
          <Pop t={t} a={almost} b={part + 0.3} x={1380} y={520} s={90} c="#ffffff" edge={INK}>
            almost
          </Pop>
          <Card t={t} a={bay} b={south} x={1250} y={150} s={58} c="#1f6fa8">
            Bay of Bengal
          </Card>
        </g>
      )}
      <Iris id="i9" x={960} y={620} p={ip} c="#e8f6ff">
        <Place id="eastcoast" v={ev} d={0.6} />
        <Layer v={ev} d={0.6}>
          <Downpour t={t} o={0.7} n={90} y0={-100} floor={1080} slant={-0.15} rings={22} v={1300} />
          <Shimmer t={t} y0={700} y1={1080} x0={0} x1={1500} n={50} c="#ffffff" o={0.5} />
        </Layer>
        <Compass t={t} x={1680} y={250} from={45} c="#8fb0c8" o={pr(t, ne - 0.2, ne + 0.3)} />
        <Card t={t} a={ne} x={900} y={150} s={66} c="#1f6fa8">
          northeast monsoon
        </Card>
      </Iris>
    </g>
  );
};

/* 10  Two winds. One reason. Land is quick, and water is slow. */
const S10: React.FC<T> = ({t}) => {
  const two = wd(10, 'Two'),
    one = wd(10, 'One'),
    land = wd(10, 'Land'),
    quick = wd(10, 'quick'),
    water = wd(10, 'water');
  const breath = sn(t, 2.2);
  const mv = (dx: number): View => ({cx: 920 - dx, cy: 470, z: 1.02, r: 0});
  const ip = pr(t, land - 0.35, land + 0.15, ei);
  const bv = fly(t, [
    [land - 0.4, 960, 600, 1.12],
    [LE(10) + 0.6, 960, 580, 1.08],
  ]);
  const win = (k: number, children: any) => {
    const x0 = k ? 990 : 90,
      sc = 1 + (k ? -breath : breath) * 0.025,
      p = popIn(t, L(10) - 0.3 + k * 0.15, 0.5);
    return (
      <g transform={`translate(${x0 + 420} 560) scale(${sc * p}) translate(${-(x0 + 420)} -560)`}>
        <clipPath id={'w10' + k}>
          <rect x={x0} y={170} width={840} height={780} rx={40} />
        </clipPath>
        <rect x={x0 + 8} y={180} width={840} height={780} rx={40} fill="#3b1d14" opacity={0.25} />
        <g clipPath={`url(#w10${k})`}>{children}</g>
        <rect x={x0} y={170} width={840} height={780} rx={40} fill="none" stroke="#ffffff" strokeWidth={12} />
        <rect x={x0} y={170} width={840} height={780} rx={40} fill="none" stroke={INK} strokeWidth={4} />
      </g>
    );
  };
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <g>
          <Place id="villa" v={fly(t, [[L(10) - 0.4, 960, 540, 1.04]])} d={0.5} />
          <rect width={1920} height={1080} fill="#fff6e0" opacity={0.35} />
          {win(
            0,
            <g transform="translate(-450 30)">
              <MapWorld t={t} v={mv(0)} heat={0.85} id="mA">
                {[0, 1, 2].map((k) => (
                  <Ribbon key={k} t={t} pts={along(SW_PATH(k), 0.05, 0.85 - k * 0.05 + breath * 0.06, t, 8, 40, k)} w={30} load={1} seed={k} />
                ))}
              </MapWorld>
            </g>,
          )}
          {win(
            1,
            <g transform="translate(450 30)">
              <MapWorld t={t} v={mv(0)} heat={-1} id="mB">
                {[0, 1, 2].map((k) => (
                  <Ribbon key={k} t={t} pts={along(NE_PATH(k), 0.05, 0.8 - k * 0.05 - breath * 0.06, t, 8, 40, k)} w={26} dry={1} seed={k} />
                ))}
              </MapWorld>
            </g>,
          )}
          <Card t={t} a={two} x={510} y={230} s={50} c="#c0392b">
            summer: sea → land
          </Card>
          <Card t={t} a={two + 0.25} x={1410} y={230} s={50} c="#1f6fa8">
            winter: land → sea
          </Card>
          <Sun t={t} x={960} y={560} r={70 * popIn(t, one - 0.1, 0.5)} hot={1} o={pr(t, one - 0.1, one + 0.2)} />
          <Card t={t} a={one} x={960} y={1010} s={58}>
            one reason: heat
          </Card>
        </g>
      )}
      <Iris id="i10" x={960} y={560} p={ip}>
        <Place id="beach" v={bv} d={0.6} />
        <Layer v={bv} d={0.6}>
          <Sun t={t} x={1460} y={200} r={70} hot={1} />
          <Shimmer t={t} y0={650} y1={1080} x0={900} x1={2000} n={60} c="#ffffff" o={0.55} />
        </Layer>
        <Layer v={bv}>
          <Thermo t={t} x={560} y={960} h={480} level={0.5 + 0.38 * Math.sin((t - land) * 9)} mood="laugh" tag="LAND" tc="#e0562f" />
          <Thermo t={t} x={1260} y={960} h={480} level={0.42 + 0.06 * Math.sin((t - land) * 0.9)} mood="calm" shut={0.6} tag="SEA" tc="#1f7fbf" />
          <Gran t={t} id="breeze" x={1640} y={1040} gh={380} mood="happy2" lx={-0.5} sh={0} />
          <path d={`M1380 1018${[...Array(8)].map((_, i) => `q32 ${i % 2 ? 12 : -12} 65 0`).join('')}V1100H1380Z`} fill="#3fc6d8" opacity={0.82} />
        </Layer>
        <Card t={t} a={quick - 0.1} x={560} y={140} s={64} c="#c0392b">
          quick
        </Card>
        <Card t={t} a={water + 0.1} x={1260} y={140} s={64} c="#1f6fa8">
          slow
        </Card>
      </Iris>
    </g>
  );
};

/* 11  So the wind never changed its mind. It only followed the heat. And the grandmother? She puts down her tea. She opens her umbrella. Three. Two. One. */
const S11: React.FC<T> = ({t}) => {
  const never = wd(11, 'never'),
    followed = wd(11, 'followed'),
    And = wd(11, 'And'),
    gm = wd(11, 'grandmother'),
    down = wd(11, 'down'),
    opens = wd(11, 'opens'),
    three = wd(11, 'Three'),
    two = wd(11, 'Two'),
    one = wd(11, 'One');
  const drop = one + 0.25,
    hit = one + 0.75,
    pour = one + 0.95,
    wink = pour + 1.3,
    recap = LE(11) + 2.6;
  // first shot: the heat moves, and the wind follows it like a puppy
  const LANDP = M(78, 25),
    SEAP = M(80, 2);
  const heatAt = (q: number): P => {
    const k = pr(q, followed - 0.2, followed + 1.0, eio);
    return [mix(LANDP[0], SEAP[0], k) + sn(q, 2.4) * 30, mix(LANDP[1], SEAP[1], k) + sn(q, 3.1) * 20];
  };
  const v = fly(t, [
    [L(11) - 0.4, 900, 520, 1.1],
    [followed, 900, 560, 1.12],
  ]);
  const START = M(62, -2);
  const trail: P[] = [...Array(40)].map((_, i) => {
    const q = t - 0.35 - (39 - i) * 0.045,
      h = heatAt(q),
      born = pr(q, L(11) - 0.6, L(11) + 0.9, eo);
    return [mix(START[0], h[0], born), mix(START[1], h[1], born)];
  });
  const fol = pr(t, followed - 0.2, followed + 1, eio);
  const ip = pr(t, And - 0.3, And + 0.25, ei);
  // the veranda
  const cv = fly(t, [
    [And - 0.3, 1040, 470, 1.22],
    [gm, 1100, 540, 1.3],
    [opens, 1150, 560, 1.38],
    [one, 1120, 520, 1.25],
    [pour + 1, 1060, 520, 1.18],
    [recap, 1000, 540, 1.14],
    [LE(11) + 8, 980, 540, 1.16],
  ]);
  const pose: Pose = t < down ? 'tea' : t < opens ? 'palm' : 'umbrella';
  const GX = 1180,
    GY = 1046,
    GH = 700;
  const [ux, uy] = proj(cv, ...(at('umbrella', GX, GY, GH, 455, 40) as P));
  const dark = pr(t, opens, one, eio) * (1 - pr(t, pour + 0.5, pour + 3) * 0.6);
  const rainO = pr(t, pour, pour + 0.6);
  const wk = pr(t, wink, wink + 0.12) * (1 - pr(t, wink + 0.9, wink + 1.05));
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <g>
          <MapWorld t={t} v={v} heat={mix(0.85, -0.8, fol)}>
            <Ribbon t={t} pts={trail} w={40} load={1 - fol} dry={fol * 0.7} />
            {(() => {
              const [hx, hy] = heatAt(t);
              return <Sun t={t} x={hx} y={hy} r={44} hot={1} />;
            })()}
          </MapWorld>
          <Card t={t} a={followed} x={960} y={140} s={64} c="#c0392b">
            it follows the heat
          </Card>
        </g>
      )}
      <Iris id="i11" x={960} y={500} p={ip}>
        <Villa t={t} v={cv} wind={t > opens ? 1 : 0.4} pages={t * 0.6} cup={t > down} dark={dark} lit={0}>
          <Layer v={cv} d={0.55}>
            {[0, 1, 2, 3].map((i) => (
              <Puff key={i} t={t} x={2200 - pr(t, opens - 0.5, one + 0.3, eo) * (900 - i * 120) + i * 160} y={150 + (i % 2) * 70} s={0.6 + i * 0.1} dark={0.35 * dark} seed={i} o={1 - pr(t, pour + 1.5, pour + 3.5) * 0.8} />
            ))}
            {t > opens - 0.6 && <Ribbon t={t} pts={along([[2100, 380], [1700, 300], [1300, 160], [900, 120], [600, 200]], 0, pr(t, opens - 0.6, three + 0.4, eo), t, 20)} w={44} load={1} o={1 - pr(t, pour - 0.2, pour + 0.3)} />}
            <Rainbow t={t} o={pr(t, pour + 2.2, pour + 4.2)} />
            <Petals t={t} a={pour} n={30} x={-60} y={40} w={1100} vx={40} vy={220} seed={9} />
          </Layer>
          <Layer v={cv}>
            <Gran t={t} id={pose} x={GX} y={GY} gh={GH} mood={t > pour ? 'happy2' : t > three ? 'sly' : t > gm ? 'happy' : 'calm'} lx={t > pour ? 0 : t > three ? -0.4 : 0.5} ly={t > three && t < pour ? -0.6 : 0} wink={wk} />
            {t > drop && t < hit + 0.05 && <Drop x={ux - 0} y={mix(-60, uy, pr(t, drop, hit, ei))} r={16} />}
            {t > hit &&
              [0, 1, 2, 3, 4, 5].map((i) => {
                const d = t - hit,
                  a = -Math.PI / 2 + (i - 2.5) * 0.45;
                return d > 0.5 ? null : <Drop key={i} x={ux + Math.cos(a) * 160 * d} y={uy + Math.sin(a) * 160 * d + 600 * d * d} r={6} />;
              })}
          </Layer>
          {rainO > 0 && <Rays x={-100} y={-120} c="#ffe9a0" o={0.22 * rainO} n={10} a={10 + sn(t, 9) * 2} />}
          {rainO > 0 && <rect width={1920} height={1080} fill="#ffe9b0" opacity={0.1 * rainO} />}
          <Downpour t={t} o={rainO * 0.7} n={160} floor={1070} slant={-0.1} c="#fff4d6" rings={0} v={1200} sw={1} />
          <Downpour t={t} o={rainO} n={260} floor={1075} slant={-0.12} c="#ffffff" rings={40} v={1900} sw={1.5} />
          {rainO > 0 &&
            [[22, 236], [100, 305], [180, 345], [760, 380], [835, 330]].map(([px, py], i) => {
              const [rx, ry] = proj(cv, ...(at('umbrella', GX, GY, GH, px, py) as P));
              return [0, 1, 2].map((k) => {
                const q = (t * 1.6 + i * 0.37 + k / 3) % 1;
                return <Drop key={i * 3 + k} x={rx} y={ry + q * q * 420} r={7 * (1 - q * 0.3)} o={rainO * Math.sin(q * Math.PI)} />;
              });
            })}
          <Digit t={t} a={three} b={two - 0.05} n="3" />
          <Digit t={t} a={two} b={one - 0.05} n="2" />
          <Digit t={t} a={one} b={pour + 0.4} n="1" />
          <Recap2 t={t} a={recap} />
        </Villa>
      </Iris>
    </g>
  );
};
/** one big number of the countdown */
const Digit: React.FC<{t: number; a: number; b: number; n: string}> = ({t, a, b, n}) =>
  t < a || t > b ? null : (
    <text transform={`translate(560 ${420 + sn(t, 3.1) * 4}) scale(${pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b))})`} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={260} fill={GOLDEN} stroke={INK} strokeWidth={34} strokeLinejoin="round" paintOrder="stroke">
      {n}
    </text>
  );
/** a rainbow over the sea, pinned to the villa painting */
const Rainbow: React.FC<{t: number; o: number}> = ({t, o}) =>
  o <= 0 ? null : (
    <g opacity={o * 0.4} fill="none" style={{mixBlendMode: 'screen'}}>
      {['#ff5a5a', '#ffa23a', '#ffe23a', '#5ad06a', '#4aa8ff', '#6a6aff', '#b06aff'].map((c, i) => (
        <path key={i} d={`M${150 + i * 18} 620A${720 - i * 18} ${520 - i * 18} 0 0 1 ${1590 - i * 18} 620`} stroke={c} strokeWidth={18} />
      ))}
    </g>
  );
/** the last card: what to remember, on cream, while it keeps raining */
const Recap2: React.FC<{t: number; a: number}> = ({t, a}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.6, eo);
  const rows = ['Land heats and cools fast. Sea: slow.', 'Summer: the sea wind brings rain.', 'Winter: it turns, land to sea: dry.'];
  return (
    <g opacity={p} transform={`translate(${(1 - p) * -60} 0)`}>
      <rect x={96} y={196} width={840} height={480} rx={34} fill="#3b1d14" opacity={0.22} />
      <rect x={84} y={180} width={840} height={480} rx={34} fill="url(#pPanel)" stroke={INK} strokeWidth={5} />
      <text x={150} y={270} fontFamily={fontFamily} fontWeight={800} fontSize={60} fill="#c0392b">
        Remember
      </text>
      {rows.map((r, i) => {
        const q = pr(t, a + 0.5 + i * 0.45, a + 0.95 + i * 0.45, eo);
        return (
          <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
            <circle cx={170} cy={366 + i * 100} r={28} fill={GOLDEN} stroke={INK} strokeWidth={4} />
            <text x={170} y={379 + i * 100} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={INK}>
              {i + 1}
            </text>
            <text x={218} y={379 + i * 100} fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={INK}>
              {r}
            </text>
          </g>
        );
      })}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#fff3c4', 1300, 470]},
  {C: S3, k: 'cut'},
  {C: S4, from: ['#bfe6ff', 960, 300]},
  {C: S5, k: 'dis'},
  {C: S6, k: 'dis'},
  {C: S7, k: 'dis'},
  {C: S8, k: 'dis'},
  {C: S9, k: 'dis'},
  {C: S10, k: 'dis'},
  {C: S11, k: 'dis'},
];
