// "Who Left a Sea Creature on Top of Everest?"  One scene per line of script.txt.
//
// Shot plan (each line: the shots, what moves, the word that starts it, the joke)
//  0  ridge climb, close on her boots, pull back to the whole peak on "highest" | kneel on "pick", the stone rises out of the snow into her glove |
//     palm close-up on "And": the stone splits like a book on "inside", a golden sea lily uncurls on "creature", bubbles on "sea".
//  1  "Nobody": a thought of a gull dropping a stone, crossed out (joke) | "fossil": the stone big, a counter rolls to 400,000,000+ |
//     "So how": the camera drops off the summit, down through the rock layers full of fossils, into the old sea on "sea"; a trilobite looks up: "?".
//  2  "Rewind": the clock runs backwards, clouds race back, the mountain sinks out of the picture and leaves the green coast of long ago |
//     the coast becomes the map: India close on "India", pull back to all of Gondwana on "giant", Africa on "neighbour" with a washing line across (joke).
//  3  close on India's north coast: the warm sea glows on "northern", dive into it on "sea" | under water: sea lilies, walking trilobites; one dozes off on "died",
//     mud snows down on "sank" | cut down below the sand: layer after layer of mud stacks up and turns to bright stone with a thump on "stone".
//  4  crack between India and Madagascar on "broke", India slides off, a little sail pops up on "sail" (joke) | low over the ocean: India the ship, bow wave,
//     day and night flicker, a dial spins through millions of years, clouds pass beneath.
//  5  map: the ocean between India and Eurasia narrows, slow; IMPACT on "into", shake and dust | side-on: two blocks of land with gritted faces push like wrestlers on "neither".
//  6  the living room: she pushes a trunk labelled INDIA over a patterned carpet to the wall; "wall": it stops; crosses on "forward" and "back";
//     the carpet wrinkles on "wrinkles" and rises on "rises", a toy shell rides up a fold (joke) | match cut: the carpet fold dissolves into the folded cliff.
//  7  out of the sea: a block of rock layers bends and climbs out of the water, water pouring off it, a fossil trilobite in the rock wakes up and looks down (joke),
//     snow lands on top | it becomes the painted summit: "Himalayas".
//  8  map: India still pressing, a pulsing arrow, "5 cm a year" | her plait grows past the India arrow on "hair" (joke) | the peak with a tiny tick on "millimetres".
//  9  she squints at a 5 mm tick on "nothing" | ticks run up a ruler beside the peak to 5 m on "thousand"; a giraffe in goggles pops up for scale (joke).
// 10  an icicle drips on "melts", ride the drop | down the valley river | map: Ganga, Indus, Brahmaputra draw themselves on their names | the delta and the sea.
// 11  her palm with the stone on the summit | a trilobite in climbing gear, crossed out on "never" (joke) | the camera rises from the old sea up through the rock
//     to the summit on "picked up ... carried"; she raises the stone in triumph; the sea lily drawn in light over the peak; a short list of what to remember.
import React from 'react';
import {ASIA, INDIA, RIVERS, Confetti, Cross, GOLD, Glow, L, LE, Layer, Motes, Pic, Place, Point, Poof, Pop, Rays, Recap, Roll, Shimmer, Clouds, Sparks, Streaks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {BANDS, Bubbles, Card, Carpet, Counter, Eurasia, GOND, Giraffe, INDIA_END, INKY, Kid, Land, NAVY, NorthSea, PALM, Paint, Ridge, Ruler, SeaLily, Shafts, Shell, SnowFlags, Stone, Strata, Sumo, Trilobite, Trunk, WaterDrop, at, carpetH, indiaAt, popIn, type Pose} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#7ff0e6'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );
/* a cross-fade between two layers */
const Fade: React.FC<{p: number; children: any}> = ({p, children}) => (p <= 0 ? null : <g opacity={cl(p)}>{children}</g>);

/* the map camera works in the units of the map pieces */
type MV = {cx: number; cy: number; z: number};
const mapFly = (t: number, stops: [number, number, number, number][]): MV => {
  const v = fly(t, stops, 0.4);
  return {cx: v.cx, cy: v.cy, z: v.z};
};
const MapG: React.FC<{v: MV; children: any}> = ({v, children}) => <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>{children}</g>;
const mapPt = (v: MV, x: number, y: number): [number, number] => [960 + (x - v.cx) * v.z, 540 + (y - v.cy) * v.z];
/* the ocean seen from high above, behind every map: the horizon kept out of sight */
const Sea: React.FC<{t: number; v: MV; dark?: number}> = ({t, v, dark = 0}) => {
  const bv = {cx: 960 + ((v.cx * 0.04) % 400), cy: 760, z: 1.38 + sn(t, 9) * 0.01};
  return (
    <g>
      <Place id="ocean" v={bv} d={1} />
      <Shimmer t={t} y0={300} y1={1080} n={50} c="#e6fbff" o={0.35} />
      {dark > 0 && <rect width={1920} height={1080} fill="#0b2a4a" opacity={dark} />}
    </g>
  );
};
/* Gondwana and India on the map; ip = India's journey, 0..1 */
const Lands: React.FC<{t: number; ip?: number; drift?: number; shine?: number; sea?: number; sail?: number; eurasia?: number; ridge?: number; wake?: boolean}> = ({t, ip = 0, drift = 0, shine = 0, sea = 0, sail = 0, eurasia = 0, ridge = 0, wake = true}) => {
  const [ix, iy, ia] = indiaAt(ip);
  return (
    <g>
      {eurasia > 0 && (
        <g opacity={eurasia}>
          <Eurasia />
        </g>
      )}
      {Object.entries(GOND).map(([k, [x, y, a]]) =>
        k === 'india' ? null : <Land key={k} id={k as any} x={x - (k === 'southAmerica' ? drift * 260 : k === 'africa' || k === 'madagascar' ? drift * 60 : -drift * 120)} y={y + (k === 'antarctica' || k === 'australia' ? drift * 220 : 0)} a={a} shine={shine} />,
      )}
      <g>
        {ip > 0.02 && wake && (
          // the wake India leaves behind it
          <path d={`M${GOND.india[0]} ${GOND.india[1] + 40}Q${(GOND.india[0] + ix) / 2 + 80} ${(GOND.india[1] + iy) / 2} ${ix} ${iy + 60}`} stroke="#fff" strokeWidth={10} fill="none" strokeDasharray="4 22" strokeLinecap="round" opacity={0.7} />
        )}
        <g transform={`translate(${ix} ${iy}) rotate(${ia})`}>
          <NorthSea t={t} o={sea} />
        </g>
        <Land id="india" x={ix} y={iy} a={ia} fill="url(#pIndia)" shine={shine} />
        {sail > 0 && (
          <g transform={`translate(${ix + 6} ${iy - 6}) scale(${sail * 0.55}) rotate(${sn(t, 1.4) * 4})`} strokeLinejoin="round">
            <path d="M0 0V-96" stroke={INKY} strokeWidth={5} />
            <path d="M3 -92Q46 -60 40 -14H3Z" fill="#fff8e8" stroke={INKY} strokeWidth={3.5} />
            <path d="M0 -96L-26 -88L0 -80Z" fill="#e8573f" stroke={INKY} strokeWidth={2.5} />
          </g>
        )}
      </g>
      <Ridge h={ridge} t={t} />
    </g>
  );
};

/* the summit: painting, blowing snow, sun; children ride the action layer */
const Summit: React.FC<{t: number; v: View; children?: any; sun?: number}> = ({t, v, children, sun = 1}) => (
  <g>
    <Place id="summit" v={v} d={0.45}>
      <SnowFlags t={t} x={600} y={120} s={1.2} />
      <SnowFlags t={t + 3} x={160} y={300} s={1} o={0.7} />
    </Place>
    <Layer v={v} d={0.3}>
      <Glow x={1720} y={120} r={420} c="#fff3c0" o={0.55 * sun} />
    </Layer>
    <Layer v={v}>{children}</Layer>
    <Motes t={t} n={34} c="#ffffff" o={0.75} r={4} vx={60} vy={8} />
  </g>
);

/* a ragged edge where one world meets the next in the long vertical shots */
const Torn: React.FC<{y: number; c: string}> = ({y, c}) => (
  <path d={`M-200 ${y - 60}` + [...Array(47)].map((_, i) => `L${-200 + i * 50} ${y + (i % 2 ? 26 : -18) + rnd(i * 3.3 + y) * 30}`).join('') + `L2200 ${y - 60}Z`} fill={c} stroke={INKY} strokeWidth={4} strokeLinejoin="round" />
);

/* the last bright ridge she climbs: a snow bank in front of the painting, so that her boots stand on something */
const ridgeY = (x: number) => (x < 900 ? 1058 - 0.06 * x : 1004) + sn(x, 700) * 6;
const SnowRidge: React.FC<{t: number; bottom?: number}> = ({t, bottom = 1500}) => {
  const xs = [...Array(41)].map((_, i) => -400 + i * 70);
  const top = xs.map((x) => `${x} ${ridgeY(x)}`).join('L');
  return (
    <g>
      <defs>
        <linearGradient id="ridge" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".35" stopColor="#eef6fd" />
          <stop offset="1" stopColor="#b8d2ea" />
        </linearGradient>
      </defs>
      <path d={`M${top}L2400 ${bottom}L-400 ${bottom}Z`} fill="url(#ridge)" />
      <path d={'M' + top} stroke="#8fb2d4" strokeWidth={5} fill="none" opacity={0.7} />
      <path d={'M' + xs.map((x) => `${x} ${ridgeY(x) + 26}`).join('L')} stroke="#ffffff" strokeWidth={10} fill="none" opacity={0.8} />
      {[...Array(16)].map((_, i) => (
        <path key={i} d="M0 -1Q.12 -.12 1 0Q.12 .12 0 1Q-.12 .12 -1 0Q-.12 -.12 0 -1Z" fill="#fff" transform={`translate(${rnd(i) * 1900} ${ridgeY(rnd(i) * 1900) + 30 + rnd(i * 3) * 50}) scale(${8 * Math.abs(sn(t, 1.6 + rnd(i), rnd(i * 2)))})`} />
      ))}
    </g>
  );
};

/* 0  You are a few steps from the top of Everest ... a creature from the bottom of the sea. */
const S0: React.FC<T> = ({t}) => {
  const pick = wd(0, 'pick'),
    and = wd(0, 'And'),
    inside = wd(0, 'inside'),
    crea = wd(0, 'creature'),
    sea = wd(0, 'sea');
  const walk = pr(t, 0, pick - 0.3, lin),
    kx = mix(330, 860, walk),
    step = Math.sin(walk * Math.PI * 9),
    gh = 620,
    pose: Pose = t < pick ? 'climb' : t < and ? 'pick' : 'stone';
  const [hx, hy] = at('pick', 860, ridgeY(860) + 4, gh, PALM.pick[0], PALM.pick[1]);
  const [px, py] = at('stone', 860, ridgeY(860) + 4, gh, PALM.stone[0], PALM.stone[1]);
  const v = fly(t, [
    [0, 480, 770, 1.6],
    [2.4, 640, 700, 1.5],
    [wd(0, 'highest'), 900, 540, 1.0],
    [pick - 0.1, 900, 560, 1.04],
    [pick + 0.7, hx - 60, hy - 120, 2.3],
    [and - 0.05, hx - 20, hy - 60, 2.6],
    [and + 0.35, px - 90, py - 60, 2.9],
    [crea, px - 40, py - 40, 3.3],
    [LE(0) + 0.8, px - 30, py - 50, 3.45],
  ]);
  const rise = pr(t, pick + 0.25, pick + 0.9, back),
    open = pr(t, inside, inside + 0.8, eio),
    glow = pr(t, crea - 0.1, crea + 0.6);
  return (
    <g>
      <Paint />
      <Summit t={t} v={v}>
        <SnowRidge t={t} />
        <ellipse cx={(t < pick ? kx : 860) + 40} cy={ridgeY(t < pick ? kx : 860) + 4} rx={180} ry={16} fill="#5a7da0" opacity={0.3} />
        {/* boot prints behind her */}
        {[...Array(12)].map((_, i) => {
          const x = 80 + i * 62;
          return x < kx - 60 ? <ellipse key={i} cx={x} cy={ridgeY(x) + 10 + (i % 2) * 12} rx={20} ry={7} fill="#9fb8d0" opacity={0.6} /> : null;
        })}
        <Kid
          t={t}
          id={pose}
          x={t < pick ? kx : 860}
          y={ridgeY(t < pick ? kx : 860) + 4 - (t < pick ? Math.abs(step) * 10 : 0)}
          gh={gh}
          a={t < pick ? step * 1.5 : 0}
          mood={t > crea ? 'shock' : t > inside ? 'happy2' : t > pick ? 'calm' : 'happy2'}
          lx={pose === 'stone' ? 0.7 : 0.5}
          ly={pose === 'climb' ? -0.1 : 0.8}
        />
        {t > pick && t < and && <Stone t={t} x={hx} y={mix(hy + 70, hy - 4, rise)} r={17} a={-10} />}
        {t > pick + 0.25 && t < pick + 1.2 && <Poof t={t} a={pick + 0.25} x={hx} y={hy + 50} r={60} n={8} c="#ffffff" />}
        {t >= and && (
          <g>
            <Stone t={t} x={px} y={py - 8} r={17} open={open} glow={glow} />
            {t > sea - 0.2 && <Bubbles t={t - sea} n={12} x0={px - 50} x1={px + 50} o={pr(t, sea - 0.2, sea + 0.3)} />}
            {t > sea &&
              [0, 1, 2].map((i) => {
                const q = ((t - sea) * 0.8 + i / 3) % 1;
                return <ellipse key={i} cx={px - 15} cy={py - 14} rx={20 + q * 90} ry={(20 + q * 90) * 0.4} fill="none" stroke="#9ff3ff" strokeWidth={3} opacity={(1 - q) * 0.8} />;
              })}
          </g>
        )}
      </Summit>
      <Pop t={t} a={wd(0, 'Everest')} b={pick - 0.2} x={1340} y={230} s={120} c="#ffffff" r={-3}>
        EVEREST
      </Pop>
      <Pop t={t} a={wd(0, 'highest')} b={pick - 0.2} x={1340} y={350} s={58} c={GOLD} r={-3}>
        highest place on Earth
      </Pop>
      <Pop t={t} a={crea + 0.2} b={LE(0) + 1} x={1280} y={240} s={84} c="#9ff3ff" r={-2}>
        a sea creature!
      </Pop>
    </g>
  );
};

/* 1  Nobody dropped it there. It is a fossil, more than 400 million years old. So how did the floor of a sea get to the top of the world? */
const S1: React.FC<T> = ({t}) => {
  const fossil = wd(1, 'fossil'),
    four = wd(1, 'four'),
    so = wd(1, 'So'),
    sea = wd(1, 'sea'),
    world = wd(1, 'world');
  const gh = 620,
    [px, py] = at('stone', 860, ridgeY(860) + 4, gh, PALM.stone[0], PALM.stone[1]);
  // shot A: her and the stone, close
  const va = fly(t, [[L(1) - 0.4, px - 30, py - 50, 3.4], [fossil, px - 70, py - 70, 3.0], [four - 0.3, px - 20, py - 30, 3.6]]);
  // shot C: the long drop, in a world where the summit sits on top of the rock and the old sea lies beneath it
  const ROCK = 1080,
    SEA = 2760;
  const vc = fly(t, [
    [so - 0.1, 960, 560, 1.02],
    [so + 0.5, 880, 560, 1.1],
    [sea - 0.05, 960, SEA + 560, 1.0],
    [LE(1) + 0.8, 990, SEA + 600, 1.06],
  ]);
  const speed = cl(Math.abs(kf(t + 0.05, [[so + 0.5, 0], [sea - 0.05, 1]]) - kf(t, [[so + 0.5, 0], [sea - 0.05, 1]])) * 60);
  const big = t > four - 0.3 && t < so - 0.05,
    drop = t >= so - 0.05;
  const n = Math.round(4e8 * pr(t, four - 0.1, wd(1, 'years') + 0.1, eo));
  return (
    <g>
      <Paint />
      {!big && !drop && (
        <Summit t={t} v={va}>
          <SnowRidge t={t} />
          <Kid t={t} id="stone" x={860} y={ridgeY(860) + 4} gh={gh} mood={t > fossil ? 'happy2' : 'calm'} lx={0.7} ly={0.8} />
          <Stone t={t} x={px} y={py - 8} r={17} open={1} glow={1} />
          {/* the thought: a gull dropping it? No. */}
          <g transform={`translate(${px + 120} ${py - 150}) scale(${popIn(t, L(1) - 0.1, 0.4) * (1 - pr(t, fossil - 0.25, fossil)) * 0.55})`}>
            {[[-150, 160, 14], [-110, 120, 22]].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill="#fffaf0" stroke={INKY} strokeWidth={6} />
            ))}
            <ellipse cx={0} cy={0} rx={150} ry={110} fill="#fffaf0" stroke={INKY} strokeWidth={8} />
            {/* a gull flapping over a mountain, a stone falling from its feet */}
            <path d="M-120 90L-50 -10L0 50L40 0L120 90Z" fill="#e8f2fb" stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
            <path d="M-62 8L-50 -10L-36 8Z" fill="#fff" />
            <g transform={`translate(${-10 + sn(t, 0.6) * 12} -46)`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
              <path d={`M-6 -4L-56 ${-34 + sn(t, 0.3) * 22}L-30 2Z`} fill="#b9c6d2" />
              <path d={`M6 -4L56 ${-34 + sn(t, 0.3) * 22}L30 2Z`} fill="#b9c6d2" />
              <ellipse cx={0} cy={0} rx={34} ry={16} fill="#fff" />
              <circle cx={30} cy={-8} r={13} fill="#fff" />
              <path d="M40 -10l22 5l-22 6Z" fill="#f5a623" />
              <circle cx={33} cy={-11} r={3} fill={INKY} stroke="none" />
            </g>
            <g transform={`translate(-10 ${-24 + ((t * 90) % 60)})`}>
              <ellipse rx={13} ry={9} fill="#a9a6a0" stroke={INKY} strokeWidth={4} />
            </g>
          </g>
          <Cross t={t} a={wd(1, 'dropped') + 0.15} b={fossil} x={px + 150} y={py - 120} s={26} />
        </Summit>
      )}
      {!big && !drop && (
        <Pop t={t} a={fossil} b={four - 0.3} x={1300} y={300} s={130} c={GOLD} r={-4}>
          FOSSIL
        </Pop>
      )}
      {big && (
        <g>
          <Place id="summit" v={{cx: 900, cy: 500, z: 1.3 + (t - four) * 0.02}} d={1} />
          <rect width={1920} height={1080} fill="#eaf6ff" opacity={0.45} />
          <Rays x={960} y={560} n={16} c="#fff6c8" o={0.35} a={t * 6} />
          <Stone t={t} x={960} y={600} r={150 + (t - four) * 6} open={1} glow={1} />
          <Counter t={t} x={960} y={250} v={n} s={124} suffix={t > wd(1, 'years') ? '+' : ''} />
          <Pop t={t} a={wd(1, 'years')} b={so - 0.1} x={960} y={960} s={74} c={GOLD}>
            years old
          </Pop>
        </g>
      )}
      {drop && (
        <g>
          <Layer v={vc}>
            <Pic id="summit" x={-96} y={-54} w={2112} />
            <rect x={-200} y={ROCK} width={2320} height={SEA - ROCK + 60} fill="#c9a77a" />
            <Strata x0={-200} x1={2120} y0={ROCK + 20} bh={105} n={16} t={t} seed={1} />
            <Torn y={ROCK + 82} c="#eef6fd" />
            <Pic id="seafloor" x={-96} y={SEA} w={2112} />
            <Torn y={SEA + 20} c="#c9a77a" />
            {[[300, 1.0], [1500, 1.2], [1180, 0.8]].map(([x, s], i) => (
              <SeaLily key={i} t={t} x={x} y={SEA + 1060} h={380 * s} s={1.3 * s} seed={i} />
            ))}
            <Trilobite t={t} x={960} y={SEA + 960} s={1.2} a={-8} walk={0} mood={t > world - 0.4 ? 'shock' : 'happy'} />
            {/* the way up, as a question */}
            {t > sea + 0.3 && <path d={`M960 ${SEA + 860}V${SEA + 860 - 1600 * pr(t, sea + 0.3, world, eo)}`} stroke="#fff" strokeWidth={12} strokeDasharray="6 26" strokeLinecap="round" />}
          </Layer>
          <Streaks t={t} n={20} v={2600} o={speed * 0.5} />
          {speed > 0.05 && <g opacity={speed}>{/* speed lines run upwards while we fall */}
            {[...Array(14)].map((_, i) => {
              const q = (t * 3 + rnd(i)) % 1;
              return <rect key={i} x={100 + rnd(i * 3) * 1720} y={1100 - q * 1300} width={6} height={180} rx={3} fill="#fff" opacity={0.5} />;
            })}
          </g>}
          <Bubbles t={t} n={16} o={pr(t, sea - 0.3, sea + 0.3)} />
          <Pop t={t} a={sea + 0.1} x={960} y={200} s={70} c="#ffffff">
            floor of a sea
          </Pop>
          <Pop t={t} a={world - 0.1} x={1400} y={420} s={230} c={GOLD} r={8}>
            ?
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 2  Rewind. Long before there was an Everest, India was part of one giant land called Gondwana. Our next-door neighbour was Africa. */
const S2: React.FC<T> = ({t}) => {
  const rew = wd(2, 'Rewind'),
    ev = wd(2, 'Everest'),
    india = wd(2, 'India'),
    giant = wd(2, 'giant'),
    gond = wd(2, 'Gondwana'),
    nb = wd(2, 'neighbour'),
    afr = wd(2, 'Africa');
  const sink = pr(t, rew + 0.25, ev + 0.1, eio),
    toMap = pr(t, ev + 0.3, india - 0.05, eio);
  const v = fly(t, [[L(2) - 0.4, 960, 560, 1.12], [ev, 960, 520, 1.0], [india, 900, 500, 1.15]]);
  const mv = mapFly(t, [
    [india - 0.3, 258, -30, 5.2],
    [india + 0.6, 250, -20, 3.6],
    [giant, 200, 20, 2.6],
    [gond, 30, 50, 1.45],
    [nb - 0.5, 40, 40, 1.42],
    [nb + 0.2, 175, -80, 4.2],
    [afr + 0.3, 140, -60, 3.0],
    [LE(2) + 0.8, 150, -50, 2.9],
  ]);
  const [ix, iy] = mapPt(mv, 258, -60),
    [ax, ay] = mapPt(mv, 0, 0),
    [h1x, h1y] = mapPt(mv, 150, -96),
    [h2x, h2y] = mapPt(mv, 215, -70);
  return (
    <g>
      <Paint />
      {toMap < 1 && (
        <g>
          <Place id="gondwana" v={v} d={0.5} />
          <Clouds t={-t * 30} y={160} n={5} c="#ffffff" o={0.6 * (1 - sink * 0.4)} v={20} />
          {/* the present day, sinking away: the mountain goes back down */}
          {sink < 1 && (
            <g transform={`translate(0 ${sink * 700})`} opacity={(1 - sink) ** 0.8}>
              <Place id="summit" v={v} d={0.5} />
              <Clouds t={-t * 30} y={300} n={4} c="#ffffff" o={0.5} v={22} />
            </g>
          )}
          {/* the sun runs backwards across the sky */}
          <Glow x={mix(1700, 200, pr(t, rew, ev + 0.4, lin))} y={180 + Math.sin(pr(t, rew, ev + 0.4, lin) * Math.PI) * -80} r={260} c="#fff3c0" o={0.8} />
          <g transform={`translate(1580 260) scale(${popIn(t, rew - 0.1)})`}>
            <circle r={96} fill="#fff8e8" stroke={INKY} strokeWidth={8} />
            {[...Array(12)].map((_, i) => (
              <rect key={i} x={-4} y={-86} width={8} height={i % 3 ? 12 : 22} rx={3} fill={NAVY} transform={`rotate(${i * 30})`} />
            ))}
            <rect x={-6} y={-70} width={12} height={74} rx={6} fill="#e8573f" transform={`rotate(${-(t - rew) * 900})`} />
            <rect x={-6} y={-48} width={12} height={52} rx={6} fill={NAVY} transform={`rotate(${-(t - rew) * 90})`} />
            <circle r={10} fill={NAVY} />
          </g>
          <Pop t={t} a={rew} b={india - 0.3} x={560} y={200} s={110} c="#ffffff" r={-2}>
            ◀◀ REWIND
          </Pop>
        </g>
      )}
      <Fade p={toMap}>
        <Sea t={t} v={mv} />
        <MapG v={mv}>
          <Lands t={t} shine={pr(t, gond - 0.1, gond + 0.3) * (1 - pr(t, gond + 0.6, gond + 1.2)) * 0.5} />
          {/* next-door neighbours: a washing line across the narrow gap */}
          {t > nb - 0.1 && (
            <g opacity={popIn(t, nb - 0.1)}>
              <path d={`M150 -96Q182 ${-74 + sn(t, 1.4) * 3} 215 -70`} stroke="#fff8e8" strokeWidth={2} fill="none" />
              {[0, 1, 2].map((i) => {
                const q = 0.25 + i * 0.25;
                return <rect key={i} x={mix(150, 215, q) - 3} y={mix(-96, -70, q) + 6 + sn(t, 1.1, i * 0.3) - 2} width={6} height={8} fill={['#e8573f', GOLD, '#2a8fc0'][i]} stroke={INKY} strokeWidth={0.6} transform={`rotate(${sn(t, 1.2, i * 0.2) * 8} ${mix(150, 215, q)} ${mix(-96, -70, q)})`} />;
              })}
            </g>
          )}
        </MapG>
        {t > nb - 0.1 &&
          [[h1x, h1y], [h2x, h2y]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${popIn(t, nb - 0.1 + i * 0.12) * mv.z * 0.13})`} strokeLinejoin="round" stroke={INKY} strokeWidth={5}>
              <rect x={-40} y={-60} width={80} height={60} fill="#fff4d8" />
              <path d="M-54 -56L0 -104L54 -56Z" fill="#e8573f" />
              <rect x={-12} y={-34} width={24} height={34} fill="#9c5d2e" />
            </g>
          ))}
        <Point t={t} a={india} b={giant + 0.2} x={ix} y={iy + 40} dx={260} dy={-190} s={54}>
          INDIA
        </Point>
        <Pop t={t} a={gond - 0.05} b={nb - 0.4} x={960} y={150} s={120} c={GOLD}>
          GONDWANA
        </Pop>
        <Point t={t} a={afr - 0.1} x={ax + 40} y={ay - 20} dx={-160} dy={-140} s={52}>
          AFRICA
        </Point>
        <Txt x={1820} y={1040} s={30} c="#ffffff" o={0.85} anchor="end">
          map simplified
        </Txt>
      </Fade>
    </g>
  );
};

/* 3  Along India's northern edge lay a warm, shallow sea. Creatures lived there ... Slowly, the mud turned to stone. */
const S3: React.FC<T> = ({t}) => {
  const north = wd(3, 'northern'),
    warm = wd(3, 'warm'),
    sea = wd(3, 'sea'),
    crea = wd(3, 'Creatures'),
    died = wd(3, 'died'),
    sank = wd(3, 'sank'),
    slowly = wd(3, 'Slowly'),
    stone = wd(3, 'stone');
  const mv = mapFly(t, [[L(3) - 0.4, 150, -50, 2.9], [north, 250, -90, 4.2], [sea - 0.2, 262, -112, 6.5], [sea + 0.4, 262, -112, 9]]);
  const [sx, sy] = mapPt(mv, 262, -112);
  const dive = pr(t, sea - 0.15, sea + 0.45, ei);
  // under water: the camera glides along, then sinks below the sand
  const SAND = 930;
  const v = knock(
    fly(t, [
      [sea, 760, 560, 1.25],
      [crea, 900, 600, 1.12],
      [died, 1040, 660, 1.2],
      [sank + 0.3, 980, 720, 1.1],
      [slowly - 0.2, 960, 980, 0.95],
      [stone, 960, 1180, 0.88],
      [LE(3) + 0.8, 960, 1200, 0.9],
    ]),
    t,
    stone,
    16,
  );
  const lay = 5 + 7 * pr(t, sank + 0.2, stone - 0.2, lin),
    hard = pr(t, stone - 0.05, stone + 0.25);
  const sleepy = (i: number) => (t > died + i * 0.25 ? 1 : 0);
  return (
    <g>
      <Paint />
      {dive < 1 && (
        <g>
          <Sea t={t} v={mv} />
          <MapG v={mv}>
            <Lands t={t} sea={pr(t, north - 0.2, north + 0.4)} />
          </MapG>
          <Point t={t} a={warm} b={sea - 0.1} x={sx} y={sy} dx={-320} dy={-170} s={50}>
            warm, shallow sea
          </Point>
        </g>
      )}
      <Iris id="i3" x={sx} y={sy} p={dive}>
        <Layer v={v}>
          <Pic id="seafloor" x={-96} y={-54} w={2112} />
          <Shafts t={t} o={0.16} />
          {/* below the sand: the mud piles up layer by layer and turns to stone */}
          <defs>
            <linearGradient id="sandMud" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#e6d3a6" />
              <stop offset=".25" stopColor="#c9b07e" />
              <stop offset="1" stopColor="#8e7556" />
            </linearGradient>
          </defs>
          <rect x={-200} y={SAND + 40} width={2320} height={900} fill="url(#sandMud)" />
          <Strata x0={-200} x1={2120} y0={SAND + 70} bh={62} n={12} lay={lay} t={t} seed={2} mud={1 - hard} fossils={false} />
          {hard > 0 && hard < 1 && <rect x={-200} y={SAND + 60} width={2320} height={800} fill="#fff6c8" opacity={(1 - hard) * 0.7} />}
          {/* the living sea */}
          {[[420, 1.0, 0], [1260, 1.25, 1], [1640, 0.9, 2], [760, 0.75, 3]].map(([x, s, i]) => (
            <g key={i} opacity={t > stone - 0.2 ? 0.85 : 1}>
              <SeaLily t={t} x={x} y={SAND + 40 + pr(t, sank, slowly, eio) * 240} h={330 * s * (1 - pr(t, sank, slowly) * 0.5)} s={1.2 * s} seed={i} droop={pr(t, died + i * 0.3, died + i * 0.3 + 1.2) * 0.6 + pr(t, sank, slowly) * 0.35} open={1 - pr(t, died + i * 0.3, died + i * 0.3 + 1.2) * 0.5} c={t > stone - 0.2 ? 'stone' : 'pink'} sway={t > stone - 0.2 ? 0 : 1} />
            </g>
          ))}
          {[0, 1, 2].map((i) => {
            const x0 = [520, 980, 1420][i],
              x = x0 + Math.min(t, died + i * 0.25) * 30 - L(3) * 30;
            return (
              <Trilobite key={i} t={t} x={x} y={SAND - 20 + i * 14 + pr(t, sank, slowly, eio) * 260} s={0.8 + i * 0.12} a={80 + sn(t, 3, i * 0.3) * 6 * (1 - hard)} walk={1 - sleepy(i)} mood={sleepy(i) ? 'asleep' : i === 1 && t > crea ? 'happy' : 'calm'} c={t > stone - 0.2 ? 'print' : 'live'} />
            );
          })}
          {/* the mud snowing down */}
          {t > sank - 0.3 &&
            [...Array(60)].map((_, i) => {
              const q = ((t - sank + 0.3) * (0.35 + rnd(i) * 0.3) + rnd(i * 3)) % 1;
              return <circle key={i} cx={rnd(i * 7) * 1920 + sn(t, 3, rnd(i)) * 20} cy={-40 + q * (SAND + 120)} r={3 + rnd(i * 5) * 5} fill="#e9dcc0" opacity={0.75 * pr(t, sank - 0.3, sank + 0.4) * (1 - hard * 0.8)} />;
            })}
        </Layer>
        <Bubbles t={t} n={20} />
        <Pop t={t} a={crea} b={died - 0.1} x={960} y={170} s={78} c="#ffffff">
          lived there
        </Pop>
        <Pop t={t} a={sank} b={slowly - 0.2} x={960} y={170} s={78} c="#ffffff">
          sank into the mud
        </Pop>
        <Pop t={t} a={stone} x={960} y={190} s={110} c={GOLD}>
          STONE
        </Pop>
      </Iris>
    </g>
  );
};

/* 4  Then India broke away, and began to sail north. A whole country, crossing an ocean, for millions and millions of years. */
const S4: React.FC<T> = ({t}) => {
  const broke = wd(4, 'broke'),
    sail = wd(4, 'sail'),
    north = wd(4, 'north'),
    whole = wd(4, 'whole'),
    cross = wd(4, 'crossing'),
    mil = wd(4, 'millions'),
    years = wd(4, 'years');
  const ip = pr(t, broke + 0.1, whole, eio) * 0.07,
    drift = pr(t, broke + 0.1, whole, eio) * 0.25;
  const mv0 = mapFly(t, [[L(4) - 0.4, 150, -50, 2.9], [broke, 230, -30, 3.3], [sail, 280, -60, 3.0], [whole, 300, -80, 2.6]]);
  const mv = {...mv0, cx: mv0.cx + (t > broke && t < broke + 0.4 ? Math.sin(t * 90) * 3 : 0)};
  const [cx1, cy1] = mapPt(mv, 205, -40);
  const ride = t >= whole - 0.25;
  // shot B: low over the ocean, India the ship
  const v = fly(t, [[whole - 0.25, 960, 560, 1.25], [cross, 960, 540, 1.08], [LE(4) + 0.8, 1000, 520, 1.02]]);
  const flick = t > cross && t < years + 0.3 ? 0.5 + 0.5 * Math.sin((t - cross) * Math.PI * 2 * 1.4) : 1,
    night = (1 - flick) * 0.55 * pr(t, cross, cross + 0.3);
  const crack = `M182 -104L192 -80L184 -58L196 -34L186 -10L196 16L188 44L198 76`;
  return (
    <g>
      <Paint />
      {!ride && (
        <g>
          <Sea t={t} v={mv} />
          <MapG v={mv}>
            <Lands t={t} ip={ip} drift={drift} sea={1} sail={popIn(t, sail - 0.1, 0.45)} />
            {t > broke - 0.1 && t < whole && <path d={crack} stroke="#fff6a0" strokeWidth={4 * (1 - pr(t, broke + 0.5, whole))} fill="none" strokeLinejoin="round" opacity={pr(t, broke - 0.1, broke + 0.1)} />}
          </MapG>
          <Sparks t={t} n={t > broke && t < broke + 1 ? 14 : 0} x={cx1 - 60} y={cy1 - 160} w={120} h={320} c="#fff6a0" r={20} />
          <Pop t={t} a={broke} b={sail - 0.1} x={1300} y={200} s={100} c="#ffffff" r={-3}>
            CRACK!
          </Pop>
          {/* which way is north */}
          <g transform={`translate(1700 230) scale(${popIn(t, north - 0.15)})`} strokeLinejoin="round">
            <circle r={78} fill="#fff8e8" stroke={INKY} strokeWidth={6} />
            <path d="M0 -60L22 10H-22Z" fill="#e8573f" stroke={INKY} strokeWidth={4} />
            <path d="M0 60L22 10H-22Z" fill="#9fb3c4" stroke={INKY} strokeWidth={4} />
            <Txt x={0} y={-90} s={46} c={NAVY}>
              N
            </Txt>
          </g>
          <Txt x={1820} y={1040} s={30} c="#ffffff" o={0.85} anchor="end">
            map simplified
          </Txt>
        </g>
      )}
      {ride && (
        <g>
          <Roll id="ocean" x={(t - whole) * 520} v={v} d={0.6} />
          <Layer v={v}>
            {/* India, lying on the water, bow to the right (north), sail up */}
            <g transform={`translate(${880 + sn(t, 5) * 20} ${700 + sn(t, 1.6) * 6})`}>
              {[0, 1, 2, 3].map((i) => {
                const q = ((t - whole) * 0.9 + i / 4) % 1;
                return <path key={i} d={`M${-200 - q * 900} ${-40 - q * 60}Q${-120 - q * 500} 0 ${-200 - q * 900} ${40 + q * 60}`} stroke="#fff" strokeWidth={8 * (1 - q)} fill="none" opacity={1 - q} strokeLinecap="round" />;
              })}
              <g transform="scale(2.6 1.25) rotate(90)">
                <path d="M-90 -80Q0 -140 100 -60" stroke="none" fill="none" />
                <Land id="india" x={0} y={0} fill="url(#pIndia)" />
                <NorthSea t={t} o={1} />
              </g>
              {/* bow wave */}
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M${250 + i * 18} ${-120 - i * 30}Q${330 + i * 20 + sn(t, 0.4, i * 0.3) * 10} 0 ${250 + i * 18} ${120 + i * 30}`} stroke="#fff" strokeWidth={14 - i * 4} fill="none" opacity={0.85 - i * 0.25} strokeLinecap="round" />
              ))}
              <g transform={`translate(20 -40) rotate(${sn(t, 1.4) * 3})`} strokeLinejoin="round">
                <path d="M0 0V-300" stroke={INKY} strokeWidth={12} />
                <path d="M8 -290Q150 -190 128 -40H8Z" fill="#fff8e8" stroke={INKY} strokeWidth={8} />
                <path d="M8 -250Q100 -180 92 -80" stroke="#e8573f" strokeWidth={10} fill="none" opacity={0.6} />
                <path d="M0 -300L-80 -276L0 -252Z" fill="#e8573f" stroke={INKY} strokeWidth={6} />
              </g>
            </g>
          </Layer>
          <Layer v={v} d={1.5}>
            <Clouds t={t * 14} y={980} n={4} c="#ffffff" o={0.55} v={60} s={2.2} />
            <Clouds t={t * 10} y={120} n={3} c="#ffffff" o={0.45} v={40} s={2} seed={3} />
          </Layer>
          <rect width={1920} height={1080} fill="#0b1b4a" opacity={night} />
          {night > 0.05 &&
            [...Array(30)].map((_, i) => <circle key={i} cx={rnd(i) * 1920} cy={rnd(i * 3) * 420} r={2 + rnd(i * 5) * 3} fill="#fff" opacity={night * 1.4} />)}
          {/* the days and nights tick past on a dial */}
          <g transform={`translate(1660 220) scale(${popIn(t, cross - 0.1)})`}>
            <circle r={110} fill="#fff8e8" stroke={INKY} strokeWidth={8} />
            <path d="M0 0L0 -96A96 96 0 0 1 0 96Z" fill="#14314a" transform={`rotate(${(t - cross) * 500})`} />
            <circle cx={0} cy={-60} r={22} fill={GOLD} stroke={INKY} strokeWidth={4} transform={`rotate(${(t - cross) * 500 + 180})`} />
            <circle r={12} fill={INKY} />
          </g>
          <Pop t={t} a={whole} b={mil - 0.15} x={760} y={200} s={88} c="#ffffff">
            a whole country
          </Pop>
          {/* from high above: the whole long crossing */}
          {t > mil - 0.25 && (
            <g opacity={pr(t, mil - 0.25, mil + 0.1)}>
              {(() => {
                const jp = mix(0.07, 0.6, pr(t, mil - 0.25, LE(4) + 0.6, lin)),
                  [jx, jy] = indiaAt(jp),
                  mw = mapFly(t, [[mil - 0.25, 330, -220, 1.3], [LE(4) + 0.6, jx - 20, jy - 120, 1.05]]);
                return (
                  <g>
                    <Sea t={t} v={mw} />
                    <MapG v={mw}>
                      <Lands t={t} ip={jp} drift={0.25} sea={1} sail={1} />
                    </MapG>
                    <Txt x={1820} y={1040} s={30} c="#ffffff" o={0.85} anchor="end">
                      map simplified
                    </Txt>
                  </g>
                );
              })()}
            </g>
          )}
          <Pop t={t} a={mil} x={760} y={200} s={88} c={GOLD}>
            millions of years
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 5  About fifty million years ago, it ran into Eurasia. And neither side stopped. */
const S5: React.FC<T> = ({t}) => {
  const fifty = wd(5, 'fifty'),
    hit = wd(5, 'into'),
    eu = wd(5, 'Eurasia'),
    neither = wd(5, 'neither'),
    stop = wd(5, 'stopped');
  const ip = kf(t, [[L(5) - 0.4, 0.6], [fifty, 0.75], [hit, 1]], (x) => x * x * (3 - 2 * x)),
    [ix, iy] = indiaAt(ip);
  const mv0 = mapFly(t, [[L(5) - 0.4, 560, -560, 0.95], [hit - 0.6, 670, -900, 1.7], [hit, 690, -980, 2.4], [neither, 690, -990, 2.55]]);
  const k = knock({cx: mv0.cx, cy: mv0.cy, z: mv0.z}, t, hit, 10, 0.7),
    mv = {cx: k.cx, cy: k.cy, z: mv0.z};
  const [hx, hy] = mapPt(mv, INDIA_END[0] + 5, INDIA_END[1] - 70);
  const side = t > neither - 0.3;
  const sv = knock(fly(t, [[neither - 0.3, 960, 560, 1.18], [stop, 960, 540, 1.06], [LE(5) + 1.2, 960, 520, 1.1]]), t, neither - 0.3, 12, 0.5);
  const grind = Math.max(0, t - neither + 0.3) * 30;
  return (
    <g>
      <Paint />
      {!side && (
        <g>
          <Sea t={t} v={mv} />
          <MapG v={mv}>
            <Lands t={t} ip={ip} sea={1 - pr(t, hit, hit + 0.5)} eurasia={pr(t, L(5) - 0.4, fifty)} ridge={pr(t, hit, hit + 1.2, eo) * 0.6} drift={0.25} />
          </MapG>
          <Poof t={t} a={hit} x={hx} y={hy} r={170} n={14} c="#fff3d0" />
          <Poof t={t} a={hit + 0.1} x={hx - 160} y={hy + 30} r={110} n={10} c="#f3dfa6" seed={3} />
          <Pop t={t} a={fifty - 0.1} b={hit - 0.15} x={960} y={170} s={84} c="#ffffff">
            50 million years ago
          </Pop>
          <Pop t={t} a={hit} b={neither - 0.3} x={1460} y={330} s={150} c={GOLD} r={-4}>
            BOOM!
          </Pop>
          <Pop t={t} a={eu} b={neither - 0.3} x={1460} y={470} s={76} c="#ffffff">
            EURASIA
          </Pop>
          <Txt x={1820} y={1040} s={30} c="#ffffff" o={0.85} anchor="end">
            map simplified
          </Txt>
        </g>
      )}
      {side && (
        <g>
          <Place id="folds" v={sv} d={0.5} />
          <rect width={1920} height={1080} fill="#fff6e0" opacity={0.25} />
          <Layer v={sv}>
            <ellipse cx={960} cy={1000} rx={1100} ry={40} fill="#3a2412" opacity={0.25} />
            {/* the land between them, crumpling upwards */}
            <Strata x0={700 - grind * 0.2} x1={1220 + grind * 0.2} y0={720} bh={44} n={6} t={t} seed={3} fossils={false} lift={(x) => (Math.abs(Math.sin((x - 700) / 52)) * 50 + 90) * pr(t, neither - 0.3, stop + 0.6) * Math.sin(cl((x - 690) / 540) * Math.PI)} />
            <Sumo t={t} x={760 - Math.min(grind, 30)} y={1000} w={700} h={420} c="#f4a640" label="INDIA" strain={1} />
            <Sumo t={t} x={1160 + Math.min(grind, 30)} y={1000} w={700} h={460} c="#8fc070" label="EURASIA" strain={1} flip />
          </Layer>
          <Poof t={t} a={neither - 0.2} x={960} y={720} r={200} n={12} c="#fff3d0" />
          <Pop t={t} a={neither} x={960} y={170} s={96} c={GOLD}>
            neither side stopped
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 6  Push a carpet against a wall ... The land between India and Eurasia did exactly that. */
const WALL = 1690,
  FLOOR = 960,
  CLEN = 1180;
const S6: React.FC<T> = ({t}) => {
  const push = wd(6, 'Push'),
    wall = wd(6, 'wall'),
    fwd = wd(6, 'forward'),
    back_ = wd(6, 'back'),
    so = wd(6, 'So'),
    wr = wd(6, 'wrinkles'),
    rises = wd(6, 'rises'),
    land = wd(6, 'land'),
    india = wd(6, 'India'),
    eu = wd(6, 'Eurasia');
  const x0 = kf(t, [[push - 0.2, WALL - CLEN - 190], [wall, WALL - CLEN], [so, WALL - CLEN + 8], [wr, WALL - CLEN + 140], [rises + 0.4, WALL - CLEN + 360], [LE(6) + 1, WALL - CLEN + 380]], (x) => x * (2 - x)),
    gh = 640,
    tx = x0 + 20, // the trunk's left side
    feet = tx - 185;
  const hitWall = t > wall;
  const v = knock(
    fly(t, [
      [L(6) - 0.4, 820, 640, 1.08],
      [wall, 1000, 620, 1.1],
      [fwd, 1240, 700, 1.25],
      [back_, 760, 660, 1.25],
      [so, 980, 700, 1.1],
      [rises, 1200, 740, 1.4],
      [land - 0.1, 1240, 780, 1.6],
      [land + 0.5, 1240, 760, 2.4],
    ]),
    t,
    wall,
    8,
  );
  const toFold = pr(t, land - 0.05, land + 0.6);
  const fv = fly(t, [[land, 520, 470, 1.5], [india, 620, 500, 1.15], [LE(6) + 0.8, 760, 520, 1.05]]);
  const squeeze = 1 - 0.035 * pr(t, india, eu + 0.4) * (0.7 + 0.3 * Math.abs(sn(t, 0.7)));
  const shellX = 1260,
    shellH = carpetH(shellX, x0, WALL, CLEN);
  return (
    <g>
      <Paint />
      {toFold < 1 && (
        <g>
          <Place id="home" v={v} d={0.6} />
          <Shafts t={t} o={0.14} />
          <Layer v={v}>
            {/* the wall the carpet runs into */}
            <defs>
              <linearGradient id="wallG" x1="0" x2="1">
                <stop offset="0" stopColor="#e9d9b8" />
                <stop offset=".2" stopColor="#fbf0d8" />
                <stop offset="1" stopColor="#f1e1c0" />
              </linearGradient>
            </defs>
            <rect x={WALL} y={-200} width={700} height={FLOOR + 300} fill="url(#wallG)" />
            <rect x={WALL} y={-200} width={26} height={FLOOR + 300} fill="#c9b48e" opacity={0.6} />
            <rect x={WALL} y={FLOOR - 40} width={700} height={160} fill="#9c6a3c" stroke={INKY} strokeWidth={4} />
            <g transform={`translate(${WALL + 190} 420) rotate(${t > eu ? sn(t, 1.3) * 2 : 0})`} strokeLinejoin="round">
              <rect x={-120} y={-80} width={240} height={160} rx={8} fill="#c98b52" stroke={INKY} strokeWidth={5} />
              <rect x={-100} y={-60} width={200} height={120} fill="#fff8e8" />
              <Txt x={0} y={14} s={36} c="#2f7a4c" o={pr(t, wall - 0.4, wall)}>
                EURASIA
              </Txt>
            </g>
            <ellipse cx={(WALL + x0) / 2} cy={FLOOR + 80} rx={900} ry={30} fill="#5a3418" opacity={0.18} />
            <Carpet x0={x0} wall={WALL} len={CLEN} y={FLOOR} t={t} />
            {/* a big spiral shell ornament rides the carpet up a fold */}
            <g transform={`translate(${shellX + (x0 - (WALL - CLEN)) * 0.35} ${FLOOR - 40 - shellH}) rotate(${sn(t, 1.1) * 4 * cl(shellH / 60)})`}>
              <Shell x={0} y={0} r={46} />
            </g>
            <Trunk x={tx + 140} y={FLOOR + 30 - carpetH(tx + 140, x0, WALL, CLEN)} w={280} tall={1.4} />
            <ellipse cx={feet + 40} cy={FLOOR + 104} rx={170} ry={16} fill="#3a1d0c" opacity={0.25} />
            <Kid t={t} id="push" x={feet} y={FLOOR + 100} gh={gh} mood={t > wr ? 'shock' : t > wall ? 'worry' : 'happy2'} lx={0.8} ly={t > wr ? -0.4 : 0.2} a={sn(t, 0.5) * 0.8} />
            {[0, 1, 2].map((i) => (t > wall && t < so ? <path key={i} d={`M${feet + 260 + i * 16} ${FLOOR - 470 - i * 30}q10 -14 0 -26`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.7 * Math.abs(sn(t, 0.6, i * 0.3))} /> : null))}
          </Layer>
          <Poof t={t} a={wall} x={proj(v, WALL, FLOOR)[0]} y={proj(v, WALL, FLOOR)[1]} r={110} n={8} c="#fff3d0" />
          {/* "cannot go forward", "will not go back" */}
          {t > fwd - 0.4 && t < back_ - 0.45 && (
            <g>
              <Cross t={t} a={fwd} x={proj(v, WALL - 250, FLOOR - 200)[0]} y={proj(v, WALL - 250, FLOOR - 200)[1]} s={56} />
              <Pop t={t} a={fwd - 0.4} x={proj(v, WALL - 250, FLOOR - 330)[0]} y={proj(v, WALL - 250, FLOOR - 330)[1]} s={64} c="#ffffff">
                forward →
              </Pop>
            </g>
          )}
          {t > back_ - 0.5 && t < so && (
            <g>
              <Cross t={t} a={back_} x={proj(v, feet - 110, FLOOR - 160)[0]} y={proj(v, feet - 110, FLOOR - 160)[1]} s={56} />
              <Pop t={t} a={back_ - 0.5} x={proj(v, feet - 90, FLOOR - 290)[0]} y={proj(v, feet - 90, FLOOR - 290)[1]} s={64} c="#ffffff">
                ← back
              </Pop>
            </g>
          )}
          <Pop t={t} a={wr} b={land - 0.1} x={760} y={200} s={100} c={GOLD}>
            it wrinkles
          </Pop>
          <Pop t={t} a={rises} b={land - 0.1} x={760} y={320} s={100} c="#ffffff">
            and rises
          </Pop>
        </g>
      )}
      <Fade p={toFold}>
        <g transform={`translate(960 0) scale(${squeeze} 1) translate(-960 0)`}>
          <Place id="folds" v={fv} d={0.7} />
        </g>
        <Motes t={t} n={24} c="#fff3c0" o={0.6} r={4} />
        <g transform={`translate(${130 + pr(t, india, india + 0.4) * 30 + Math.abs(sn(t, 0.7)) * 14} 820)`} opacity={pr(t, india - 0.2, india + 0.1)}>
          <path d="M0 -36H200V-80L290 0L200 80V36H0Z" fill="#f4a640" stroke={INKY} strokeWidth={6} strokeLinejoin="round" />
          <Txt x={130} y={18} s={44} c="#3a2400">
            INDIA
          </Txt>
        </g>
        <g transform={`translate(${1790 - pr(t, eu, eu + 0.4) * 30 - Math.abs(sn(t, 0.7)) * 14} 820) scale(-1 1)`} opacity={pr(t, eu - 0.2, eu + 0.1)}>
          <path d="M0 -36H260V-80L350 0L260 80V36H0Z" fill="#8fc070" stroke={INKY} strokeWidth={6} strokeLinejoin="round" />
          <g transform="scale(-1 1)">
            <Txt x={-170} y={18} s={44} c="#1d3a1a">
              EURASIA
            </Txt>
          </g>
        </g>
      </Fade>
    </g>
  );
};

/* 7  Up went the mud, the stone, and the old sea floor, with its creatures still inside. That crumpled carpet is the Himalayas. */
const S7: React.FC<T> = ({t}) => {
  const up = wd(7, 'Up'),
    sea = wd(7, 'sea'),
    crea = wd(7, 'creatures'),
    inside = wd(7, 'inside'),
    that = wd(7, 'That'),
    him = wd(7, 'Himalayas');
  const h = pr(t, L(7) - 0.45, inside + 0.2, (x) => eio(x) * 0.85 + x * 0.15),
    WL = 780; // the water line
  const lift = (x: number) => {
    const q = (x - 960) / 560;
    return h * (660 * Math.exp(-q * q * 1.6) + Math.sin(x / 80) * 34 * Math.exp(-q * q));
  };
  const top = 850; // the top of the stack before it rises: just under the water
  const v = fly(t, [
    [L(7) - 0.4, 960, 620, 1.0],
    [sea, 960, 500, 1.0],
    [crea - 0.1, 1060, 520, 1.5],
    [inside, 1040, 500, 1.9],
    [that, 960, 470, 1.05],
    [him, 960, 480, 1.0],
  ]);
  const toPaint = pr(t, that + 0.1, him - 0.1);
    return (
    <g>
      <Paint />
      {toPaint < 1 && (
        <g>
          <Place id="ocean" v={v} d={0.35} />
          <Layer v={v}>
            <Strata x0={-200} x1={2120} y0={top} bh={88} n={12} t={t} seed={4} lift={lift} wake={pr(t, crea - 0.1, crea + 0.2)} />
            {/* snow settles on the top */}
            {t > inside - 0.5 && (
              <path
                d={`M${960 - 170} ${top - lift(960 - 170) + 4}` + [...Array(18)].map((_, i) => `L${960 - 170 + i * 20} ${top - lift(960 - 170 + i * 20) + 2}`).join('') + [...Array(18)].map((_, i) => `L${960 + 170 - i * 20} ${top - lift(960 + 170 - i * 20) + 30 + (i % 2) * 22}`).join('') + 'Z'}
                fill="url(#pSnow)"
                stroke="#9fb8d0"
                strokeWidth={3}
                opacity={pr(t, inside - 0.5, inside + 0.3)}
              />
            )}
            {/* water pours off the rising rock, running down its slopes */}
            {h > 0.05 &&
              [...Array(8)].map((_, i) => {
                const x = 560 + i * 115 + (i > 3 ? 120 : 0),
                  dir = x < 960 ? -1 : 1,
                  pts = [...Array(9)].map((_, k) => {
                    const xx = x + dir * k * 45;
                    return `${xx} ${top - lift(xx) + 14}`;
                  });
                return <path key={i} d={'M' + pts.join('L')} stroke="#eafcff" strokeWidth={12 + 5 * Math.abs(sn(t, 0.3, i * 0.2))} fill="none" opacity={0.8 * (1 - pr(t, crea, inside))} strokeDasharray="40 26" strokeDashoffset={-t * 320} strokeLinecap="round" />;
              })}
            {/* the sea in front */}
            <rect x={-200} y={WL} width={2400} height={700} fill="#1fa2b8" opacity={0.88} />
            <rect x={-200} y={WL} width={2400} height={16} fill="#bff6ff" opacity={0.8} />
            <Shimmer t={t} y0={WL + 10} y1={1200} n={60} c="#e6fbff" o={0.6} />
            {h > 0.02 && h < 0.98 && [0, 1, 2].map((i) => <Poof key={i} t={t} a={up + i * 0.6} x={700 + i * 260} y={WL} r={140} n={10} c="#ffffff" seed={i} />)}
          </Layer>
          <Bubbles t={t} n={10} x0={300} x1={1600} o={0.4} />
          <Pop t={t} a={wd(7, 'mud')} b={crea - 0.2} x={1180} y={200} s={80} c="#ffffff">
            up went the sea floor
          </Pop>
          <Pop t={t} a={crea + 0.3} b={that} x={960} y={140} s={74} c={GOLD}>
            creatures still inside
          </Pop>
        </g>
      )}
      <Fade p={toPaint}>
        <Summit t={t} v={fly(t, [[that, 760, 400, 1.35], [LE(7) + 0.8, 860, 500, 1.04]])} />
        <Pop t={t} a={him} x={1320} y={260} s={130} c="#ffffff" r={-3}>
          HIMALAYAS
        </Pop>
      </Fade>
    </g>
  );
};

/* 8  And the pushing has not stopped. India still moves about 5 cm a year, slower than your hair grows. So the mountains are still rising, about 5 mm every year. */
const S8: React.FC<T> = ({t}) => {
  const moves = wd(8, 'moves'),
    cm = wd(8, 'centimetres'),
    slower = wd(8, 'slower'),
    hair = wd(8, 'hair'),
    so = wd(8, 'So'),
    rising = wd(8, 'rising'),
    mm = wd(8, 'millimetres');
  const mv = mapFly(t, [[L(8) - 0.4, 690, -960, 2.4], [moves, 700, -1010, 3.1], [slower - 0.3, 720, -1020, 3.4]]);
  const nudge = Math.max(0, Math.sin((t - L(8)) * Math.PI * 1.6)) * 3,
    [ax, ay] = mapPt(mv, INDIA_END[0] + 6, INDIA_END[1] + 30 - nudge);
  const shotB = t > slower - 0.3 && t < so - 0.1,
    shotC = t >= so - 0.1;
  // shot B: her plait against India's arrow
  const gh = 1500,
    fx = 760,
    fy = 1500;
  const [tx, ty] = at('stone', fx, fy, gh, 287, 604);
  const grow = pr(t, slower - 0.1, so - 0.2, lin);
  // shot C: the peak, close
  const v = fly(t, [[so - 0.1, 700, 300, 1.6], [mm, 620, 200, 2.4], [LE(8) + 0.8, 610, 190, 2.5]]);
  return (
    <g>
      <Paint />
      {!shotB && !shotC && (
        <g>
          <Sea t={t} v={mv} />
          <MapG v={mv}>
            <Lands t={t} ip={1} eurasia={1} ridge={0.6 + 0.4 * pr(t, L(8), slower)} drift={0.25} wake={false} />
          </MapG>
          {/* India keeps pushing north */}
          <g transform={`translate(${ax} ${ay - nudge * 4})`}>
            <path d="M-40 140V40H-90L0 -60L90 40H40V140Z" fill="#f4a640" stroke={INKY} strokeWidth={7} strokeLinejoin="round" opacity={0.92} />
          </g>
          {[0, 1, 2].map((i) => {
            const q = ((t - L(8)) * 1.6 + i / 3) % 1;
            return <path key={i} d={`M${ax - 120 + i * 120} ${ay - 150 - q * 40}l-14 -24l14 -12l14 12Z`} fill="#fff6c0" opacity={(1 - q) * 0.9} />;
          })}
          <Pop t={t} a={L(8)} b={moves - 0.1} x={960} y={160} s={84} c="#ffffff">
            still pushing
          </Pop>
          <Card t={t} a={cm - 0.1} b={slower - 0.3} x={1420} y={760} s={64}>
            5 cm a year
          </Card>
        </g>
      )}
      {shotB && (
        <g>
          <Place id="summit" v={{cx: 960, cy: 560, z: 1.25 + (t - slower) * 0.02}} d={1} />
          <Layer v={{cx: 960, cy: 540, z: 1}}>
            <Kid t={t} id="stone" x={fx} y={fy} gh={gh} mood={t > hair + 0.3 ? 'laugh' : 'happy2'} lx={0.8} ly={0.1} />
          </Layer>
          {/* a race in one year: her hair against India */}
          <g transform="translate(1180 330)">
            <rect x={-40} y={-90} width={640} height={760} rx={30} fill="#fff8e8" opacity={0.92} stroke={INKY} strokeWidth={5} />
            <Txt x={140} y={-30} s={40} c={NAVY}>
              hair
            </Txt>
            <Txt x={420} y={-30} s={40} c={NAVY}>
              India
            </Txt>
            <path d="M20 0H580" stroke={INKY} strokeWidth={5} />
            {[...Array(Math.max(1, Math.floor(grow * 15)))].map((_, i) => (
              <ellipse key={i} cx={140 + (i % 2 ? 10 : -10)} cy={20 + i * 40} rx={30} ry={24} fill="#2a2540" stroke="#11101c" strokeWidth={3} transform={`rotate(${i % 2 ? 20 : -20} ${140 + (i % 2 ? 10 : -10)} ${20 + i * 40})`} />
            ))}
            <rect x={385} y={0} width={70} height={200 * grow} rx={12} fill="#f4a640" stroke={INKY} strokeWidth={5} />
          </g>
          <Pop t={t} a={hair} x={1480} y={140} s={70} c={GOLD} r={-3}>
            hair wins!
          </Pop>
        </g>
      )}
      {shotC && (
        <g>
          <Summit t={t} v={v}>
            {[0, 1, 2].map((i) => {
              const q = ((t - so) * 0.9 + i / 3) % 1;
              return <path key={i} d={`M572 ${60 - q * 110}L612 ${26 - q * 110}L652 ${60 - q * 110}`} stroke={i === 0 ? GOLD : '#fff'} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(q * Math.PI)} />;
            })}
            {t > mm - 0.2 && (
              <g opacity={pr(t, mm - 0.2, mm + 0.2)}>
                <path d="M590 70L612 52L634 70" stroke={GOLD} strokeWidth={6} fill="none" strokeLinecap="round" />
                <Glow x={612} y={60} r={60 + 6 * sn(t, 0.6)} c="#fff3c0" o={0.8} />
              </g>
            )}
          </Summit>
          <Pop t={t} a={rising - 0.2} b={mm - 0.1} x={1300} y={260} s={90} c="#ffffff">
            still rising
          </Pop>
          <Card t={t} a={mm} x={1320} y={300} s={64}>
            5 mm a year
          </Card>
        </g>
      )}
    </g>
  );
};

/* 9  That sounds like nothing. Give it a thousand years, and it is five metres. */
const S9: React.FC<T> = ({t}) => {
  const nothing = wd(9, 'nothing'),
    give = wd(9, 'Give'),
    thou = wd(9, 'thousand'),
    five = wd(9, 'five'),
    metres = wd(9, 'metres');
  const wide = t > give - 0.15;
  const gh = 1300,
    [px, py] = at('stone', 700, 1400, gh, PALM.stone[0], PALM.stone[1]);
  const fill = pr(t, thou - 0.1, five + 0.1, (x) => x),
    years = Math.round(1000 * fill);
  const v = fly(t, [[give - 0.15, 1300, 640, 1.45], [thou, 1200, 600, 1.15], [five, 1150, 580, 1.02], [LE(9) + 0.8, 1120, 570, 1.04]]);
  return (
    <g>
      <Paint />
      {!wide && (
        <g>
          <Place id="summit" v={{cx: 960, cy: 600, z: 1.3}} d={1} />
          <Layer v={{cx: 960, cy: 540, z: 1}}>
            <Kid t={t} id="stone" x={700} y={1400} gh={gh} mood={t > nothing ? 'sly' : 'calm'} lx={0.8} ly={0.7} />
            {/* a ruler in her palm with one tiny 5 mm gap marked */}
            <g transform={`translate(${px + 30} ${py - 26}) rotate(-8)`}>
              <rect x={-150} y={-24} width={300} height={48} rx={6} fill="url(#pRuler)" stroke={INKY} strokeWidth={4} />
              {[...Array(21)].map((_, i) => (
                <path key={i} d={`M${-140 + i * 14} -24v${i % 5 ? 12 : 22}`} stroke={INKY} strokeWidth={2.5} />
              ))}
              <rect x={-14} y={-26} width={14} height={52} fill="#e8573f" opacity={0.85} />
            </g>
          </Layer>
          <Pop t={t} a={L(9) - 0.1} x={1340} y={240} s={110} c={GOLD} r={-3}>
            5 mm?
          </Pop>
          <Pop t={t} a={nothing} x={1420} y={400} s={58} c="#ffffff" r={-3}>
            that's nothing...
          </Pop>
        </g>
      )}
      {wide && (
        <g>
          <Summit t={t} v={v}>
            <SnowRidge t={t} />
            {/* 100 px for a metre: the ruler, and a giraffe of the same height */}
            <ellipse cx={1090} cy={ridgeY(1060) + 6} rx={60} ry={8} fill="#5a7da0" opacity={0.3} />
            <Kid t={t} id={t > metres ? 'amazed' : 'stone'} x={1060} y={ridgeY(1060) + 4} gh={170} mood={t > metres ? 'shock' : 'happy2'} lx={0.6} ly={-0.6} />
            <Ruler x={1240} y={1000} n={5} px={100} every={1} unit=" m" fill={fill} w={70} />
            {t > five - 0.15 && <Giraffe t={t} x={1520} y={1004} h={500 * popIn(t, five - 0.15, 0.5)} mood={t > metres + 0.2 ? 'laugh' : 'happy2'} />}
            {t > five && <Poof t={t} a={five - 0.1} x={1520} y={1000} r={140} n={10} c="#ffffff" />}
          </Summit>
          <Counter t={t} x={620} y={250} v={years} s={120} suffix=" years" c={GOLD} />
          <Pop t={t} a={metres - 0.05} x={620} y={390} s={110} c="#ffffff">
            5 metres
          </Pop>
          <Txt x={1820} y={1040} s={30} c={NAVY} o={0.8} anchor="end">
            not to scale
          </Txt>
        </g>
      )}
    </g>
  );
};

/* 10  And every summer, the snow up there melts, and runs down through the Ganga, the Indus and the Brahmaputra, all the way back to the sea. */
const RIV: [keyof typeof RIVERS, string, number, number][] = [
  ['ganga', 'Ganga', 455, 300],
  ['indus', 'Indus', 175, 210],
  ['brahmaputra', 'Brahmaputra', 560, 205],
];
const S10: React.FC<T> = ({t}) => {
  const summer = wd(10, 'summer'),
    melts = wd(10, 'melts'),
    runs = wd(10, 'runs'),
    ganga = wd(10, 'Ganga'),
    indus = wd(10, 'Indus'),
    brahma = wd(10, 'Brahmaputra'),
    all = wd(10, 'all'),
    back_ = wd(10, 'back'),
    sea = wd(10, 'sea');
  const way = wd(10, 'way'),
    sh = t < runs - 0.25 ? 0 : t < ganga - 0.35 ? 1 : t < way - 0.1 ? 2 : 3;
  // shot A: the ice ledge and its icicle; the drop falls and the camera rides it
  const fall = pr(t, melts, runs - 0.25, ei),
    v = fly(t, [[L(10) - 0.4, 980, 420, 1.35], [melts, 970, 420, 1.55], [runs - 0.25, 960, 900, 1.4]]);
  const ledge = (x: number) => 190 + Math.sin(x / 260) * 40 + Math.sin(x / 90) * 10,
    tip = ledge(980) + 150;
  const dropY = mix(tip, 1300, fall);
  // shot B: down the valley river
  const vb = fly(t, [[runs - 0.25, 700, 560, 1.5], [ganga - 0.35, 620, 760, 1.35]]);
  const rq = pr(t, runs - 0.25, ganga - 0.35, lin);
  const [rx, ry] = [mix(760, 560, rq), mix(470, 980, rq)];
  // shot C: the map of India with the three rivers
  const mv = mapFly(t, [[ganga - 0.35, 380, 260, 1.9], [indus, 330, 260, 1.75], [brahma, 420, 270, 1.7], [way, 440, 310, 1.55]]);
  // shot D: the delta and the sea
  const vd = fly(t, [[way - 0.1, 700, 420, 1.25], [sea, 960, 560, 1.05], [LE(10) + 0.8, 1000, 580, 1.08]]);
  const reveal = (a: number) => pr(t, a - 0.1, a + 1.0, eo);
  return (
    <g>
      <Paint />
      {sh === 0 && (
        <g>
          <Summit t={t} v={v} sun={1.4}>
            {/* an overhang of snow and ice, close to us, with icicles along its edge */}
            <defs>
              <linearGradient id="iceLedge" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset=".6" stopColor="#e4f1fb" />
                <stop offset="1" stopColor="#9cc4e4" />
              </linearGradient>
            </defs>
            <path d={`M300 -300L2300 -300L2300 230${[...Array(41)].map((_, i) => `L${2300 - i * 50} ${ledge(2300 - i * 50)}`).join('')}Z`} fill="url(#iceLedge)" stroke="#7fa6c8" strokeWidth={5} strokeLinejoin="round" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${420 + i * 520} ${ledge(420 + i * 520) - 70}Q${620 + i * 520} ${ledge(620 + i * 520) - 120} ${800 + i * 520} ${ledge(800 + i * 520) - 60}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
            ))}
            {[...Array(12)].map((_, i) => {
              const x = 560 + i * 80 + (i === 5 ? 20 : 0),
                y = ledge(x) + 6,
                L0 = x === 980 ? 0 : 50 + rnd(i) * 110;
              return <path key={i} d={`M${x - 16} ${y}L${x} ${y + L0}L${x + 16} ${y}Z`} fill="#dff4ff" stroke="#8fb2d4" strokeWidth={3} strokeLinejoin="round" />;
            })}
            <path d={`M962 ${ledge(980) + 6}L980 ${ledge(980) + 120}L998 ${ledge(980) + 6}Z`} fill="#dff4ff" stroke="#8fb2d4" strokeWidth={3} strokeLinejoin="round" />
            {t < melts && <WaterDrop t={t} x={980} y={tip - 30 + 30 * pr(t, summer, melts)} r={16 + 14 * pr(t, summer, melts)} mood="calm" stretch={pr(t, summer, melts)} />}
            {t >= melts && <WaterDrop t={t} x={980} y={dropY} r={32} mood="happy2" stretch={0.3} />}
            {t >= melts && <path d={`M980 ${dropY - 70}V${dropY - 200}`} stroke="#fff" strokeWidth={4} opacity={0.6} strokeDasharray="10 10" />}
          </Summit>
          <Rays x={1700} y={80} n={14} c="#fff6c8" o={0.25} a={t * 4} />
          <Pop t={t} a={summer} b={melts - 0.1} x={560} y={240} s={90} c={GOLD}>
            summer
          </Pop>
          <Pop t={t} a={melts} x={620} y={900} s={90} c="#ffffff">
            the snow melts
          </Pop>
        </g>
      )}
      {sh === 1 && (
        <g>
          <Place id="valley" v={vb} d={0.9} />
          <Layer v={vb}>
            <WaterDrop t={t} x={rx} y={ry - 30} r={34} mood="laugh" a={sn(t, 0.5) * 12} />
            {[0, 1, 2].map((i) => {
              const q = (t * 2 + i / 3) % 1;
              return <ellipse key={i} cx={rx} cy={ry} rx={30 + q * 70} ry={(30 + q * 70) * 0.3} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - q} />;
            })}
          </Layer>
          <Motes t={t} n={20} c="#fff6d0" o={0.6} r={4} />
        </g>
      )}
      {sh === 2 && (
        <g>
          <Sea t={t} v={{cx: mv.cx * 3, cy: mv.cy, z: 1}} />
          <MapG v={mv}>
            <path d={ASIA} fill="url(#pLand)" stroke={INKY} strokeWidth={1.5} opacity={0.9} />
            <path d={INDIA} fill="url(#pIndia)" stroke={INKY} strokeWidth={1.6} />
            <g transform="translate(420 362) scale(3.48) translate(-700 1010)">
              <Ridge h={0.55} t={t} />
            </g>
            {RIV.map(([id, , a], i) => {
              const at_ = [ganga, indus, brahma][i];
              return (
                <g key={id} fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d={RIVERS[id]} stroke="#0f5e8a" strokeWidth={7} pathLength={1000} strokeDasharray={`${reveal(at_) * 1000} 1000`} />
                  <path d={RIVERS[id]} stroke="#7fe3ff" strokeWidth={4} pathLength={1000} strokeDasharray={`${reveal(at_) * 1000} 1000`} />
                </g>
              );
            })}
          </MapG>
          {RIV.map(([id, name, x, y], i) => {
            const a = [ganga, indus, brahma][i],
              [sx, sy] = mapPt(mv, x, y);
            return (
              <Point key={id} t={t} a={a + 0.1} x={sx} y={sy} dx={[60, -120, 120][i]} dy={[140, -120, -140][i]} s={44}>
                {name}
              </Point>
            );
          })}
          <Txt x={1820} y={1040} s={30} c="#ffffff" o={0.85} anchor="end">
            map simplified
          </Txt>
        </g>
      )}
      {sh === 3 && (
        <g>
          <Place id="delta" v={vd} d={0.7} />
          <Shafts t={t} o={0.12} c="#ffe0c0" />
          <Layer v={vd}>
            <WaterDrop t={t} x={mix(800, 1500, pr(t, way - 0.1, sea + 0.3))} y={mix(620, 720, pr(t, way - 0.1, sea + 0.3)) - Math.abs(sn(t, 0.5)) * 30} r={32} mood="laugh" />
          </Layer>
          <Motes t={t} n={24} c="#ffe8c0" o={0.6} r={4} />
          <Pop t={t} a={back_} x={960} y={190} s={96} c="#ffffff">
            back to the sea
          </Pop>
        </g>
      )}
    </g>
  );
};

/* 11  So look again at that small grey stone ... The mountain picked up the floor of the sea, and carried it into the sky. */
const S11: React.FC<T> = ({t}) => {
  const look = wd(11, 'look'),
    crea = wd(11, 'creature'),
    never = wd(11, 'never'),
    mt2 = wd(11, 'mountain', 2),
    picked = wd(11, 'picked'),
    floor = wd(11, 'floor'),
    carried = wd(11, 'carried'),
    sky = wd(11, 'sky'),
    end = LE(11);
  const gh = 620,
    [px, py] = at('stone', 860, ridgeY(860) + 4, gh, PALM.stone[0], PALM.stone[1]);
  const sh = t < crea - 0.25 ? 0 : t < mt2 - 0.3 ? 1 : 2;
  const va = fly(t, [[L(11) - 0.4, 900, 560, 1.1], [wd(11, 'stone'), px - 60, py - 40, 2.6], [crea - 0.25, px - 40, py - 40, 3.0]]);
  const vb = fly(t, [[crea - 0.25, 960, 700, 1.5], [never, 980, 700, 1.6], [mt2, 1000, 680, 1.7]]);
  // shot C: the whole column: old sea floor at the bottom, rock in the middle, the summit on top; the camera rises with it
  const ROCK = 1080,
    SEA = 2760;
  const rise = pr(t, picked - 0.2, sky + 0.2, eio);
  const vc = fly(t, [[mt2 - 0.3, 960, SEA + 520, 1.0], [picked - 0.2, 960, SEA + 500, 1.02], [sky + 0.2, 960, 560, 1.0], [end + 3, 900, 560, 1.03], [end + 9, 860, 540, 1.06]], 0.6);
  const lily = pr(t, sky - 0.2, sky + 1.4);
  const lift = pr(t, sky - 0.5, sky + 0.1, back);
  return (
    <g>
      <Paint />
      {sh === 0 && (
        <Summit t={t} v={va}>
          <SnowRidge t={t} />
          <Kid t={t} id="stone" x={860} y={ridgeY(860) + 4} gh={gh} mood="happy2" lx={0.7} ly={0.8} />
          <Stone t={t} x={px} y={py - 8} r={17} open={1 - pr(t, wd(11, 'top'), wd(11, 'Everest') + 0.3)} glow={1 - pr(t, wd(11, 'top'), wd(11, 'Everest') + 0.3) * 0.6} />
        </Summit>
      )}
      {sh === 1 && (
        <g>
          <Summit t={t} v={vb}>
            <SnowRidge t={t} />
            {/* the joke: a trilobite in climbing gear. It never did this. */}
            <Trilobite t={t} x={940 + (t - crea) * 40} y={880 - (t - crea) * 16} s={1.6} a={62} walk={0.6} mood={t > never ? 'shock' : 'happy'} gear />
          </Summit>
          <Cross t={t} a={never} x={1300} y={420} s={110} />
          <Pop t={t} a={wd(11, 'climbed')} x={700} y={240} s={86} c="#ffffff">
            never climbed it
          </Pop>
        </g>
      )}
      {sh === 2 && (
        <g>
          <Layer v={vc}>
            <Pic id="summit" x={-96} y={-54} w={2112} />
            <rect x={-200} y={ROCK} width={2320} height={SEA - ROCK + 60} fill="#c9a77a" />
            <Strata x0={-200} x1={2120} y0={ROCK + 20} bh={105} n={16} t={t} seed={1} />
            <Torn y={ROCK + 82} c="#eef6fd" />
            <Pic id="seafloor" x={-96} y={SEA} w={2112} />
            <Torn y={SEA + 20} c="#c9a77a" />
            {[[300, 1.0], [1500, 1.2], [1180, 0.8]].map(([x, s], i) => (
              <SeaLily key={i} t={t} x={x} y={SEA + 1060} h={380 * s} s={1.3 * s} seed={i} />
            ))}
            <SnowRidge t={t} bottom={1134} />
            <SnowFlags t={t} x={600} y={120} s={1.2} />
            {t > sky - 0.6 && (
              <g>
                <ellipse cx={900} cy={ridgeY(860) + 8} rx={160} ry={16} fill="#5a7da0" opacity={0.3} />
                <Kid t={t} id="triumph" x={860} y={ridgeY(860) + 4 - lift * 30 + 30} gh={gh} mood="laugh" a={sn(t, 3.3) * 1.2} />
                {(() => {
                  const [fx, fy] = at('triumph', 860, ridgeY(860) + 4 - lift * 30 + 30, gh, PALM.triumph[0], PALM.triumph[1]);
                  return <Stone t={t} x={fx + 4} y={fy - 14} r={20} glow={1} print={1} />;
                })()}
              </g>
            )}
            {/* one sea lily rides all the way up: from the old sea floor, through the rock, into her hand */}
            {t > picked - 0.3 && t < sky - 0.3 && (
              <g transform={`translate(${mix(960, 760, rise)} ${mix(SEA + 880, 420, rise)}) scale(${mix(1, 0.5, rise)})`}>
                <Glow x={0} y={-160} r={260} c="#ffe27a" o={0.8} />
                <SeaLily t={t} x={0} y={0} h={300} s={1.3} c="gold" open={1 - rise * 0.5} seed={4} />
              </g>
            )}
            {/* the sea lily drawn in light over the peak */}
            {lily > 0 && (
              <g opacity={lily * (0.85 + 0.1 * sn(t, 2.2))}>
                <Glow x={420} y={330} r={320} c="#fff3b0" o={0.6} />
                <SeaLily t={t} x={420} y={640} h={380} s={1.8} c="gold" open={0.5 + 0.5 * lily} seed={9} />
              </g>
            )}
          </Layer>
          {rise > 0.05 && rise < 0.95 && <Streaks t={t} n={16} v={2400} o={0.35} />}
          <Bubbles t={t} n={14} o={1 - pr(t, picked, floor + 0.6)} />
          <Pop t={t} a={picked} b={carried - 0.1} x={960} y={190} s={84} c="#ffffff">
            picked up the sea floor
          </Pop>
          <Pop t={t} a={sky - 0.1} b={end + 1.3} x={1260} y={170} s={110} c={GOLD} r={-3}>
            into the sky!
          </Pop>
          <Sparks t={t} n={t > sky ? 10 : 0} x={1000} y={80} w={700} h={500} c="#fff6c0" r={18} />
          {/* what to remember: a cream card beside the living picture */}
          {t > end + 1.4 && (
            <g opacity={pr(t, end + 1.4, end + 1.9)} transform={`translate(${(1 - pr(t, end + 1.4, end + 1.9, eo)) * 60} 0)`}>
              <rect x={1150} y={240} width={700} height={560} rx={34} fill="#1b2433" opacity={0.2} transform="translate(10 12)" />
              <rect x={1150} y={240} width={700} height={560} rx={34} fill="#fff8e8" stroke={INKY} strokeWidth={5} />
              <rect x={1150} y={240} width={700} height={100} rx={34} fill={GOLD} stroke={INKY} strokeWidth={5} />
              <Txt x={1500} y={308} s={52} c="#3a2400">
                REMEMBER
              </Txt>
              {['India pushed into Eurasia.', 'The old sea floor folded up.', 'That made the Himalayas.', 'They are still rising.'].map((r, i) => {
                const q = pr(t, end + 1.9 + i * 0.45, end + 2.3 + i * 0.45, eo);
                return (
                  <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
                    <circle cx={1215} cy={410 + i * 100} r={26} fill={GOLD} stroke={INKY} strokeWidth={3} />
                    <Txt x={1215} y={422 + i * 100} s={32} c="#3a2400">
                      {String(i + 1)}
                    </Txt>
                    <Txt x={1258} y={424 + i * 100} s={39} c={NAVY} anchor="start">
                      {r}
                    </Txt>
                  </g>
                );
              })}
            </g>
          )}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'dis'},
  {C: S3, k: 'cut'},
  {C: S4, k: 'dis'},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#f6c453', 960, 540]},
  {C: S7, k: 'dis'},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#ffffff', 960, 540]},
  {C: S10, k: 'dis'},
  {C: S11, k: 'dis'},
];
