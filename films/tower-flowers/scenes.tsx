// "How Tall Is a Tower You Cannot Climb?"  One scene per line of script.txt.
import React from 'react';
import timing from '@film/data/timing.json';
import {Bg, Clouds, Confetti, Cross, Glow, L, LE, Layer, Motes, Pic, Place, Point, Poof, Pop, Rays, Shimmer, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {AngleArc, Badge, Card, Chalk, ChalkText, Clino, COBALT, Cow, Crowd, D2R, Flood, Garland, Glass, Heap, HOOK, INK, Key, Kid, MARI, Man, Minar, NAVY, Padlock, Paint, Petals, Pigeon, RightMark, Shade, Sighter, TEAL, Theodolite, Tripod, TURM, Writer, ZH, at, chalkAt, hang, popIn, rot, sightPose, tower, type Who} from './cast';
import type {P} from '@kit';

type T = {t: number};
const lin = (x: number) => x;

/* ---- the square, seen straight on: the tower stands in its empty middle ---- */
const SQ = {x: 960, y: 860, h: 1480};
const SQT = tower(SQ.x, SQ.y, SQ.h);
/** keep a view inside a painting drawn at depth 1 */
const inPic = (v: View): View => {
  const X = 1056 - 960 / v.z,
    Y = 594 - 540 / v.z;
  return {...v, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y)};
};
const Painting: React.FC<{id: string; op?: number}> = ({id, op}) => <Pic id={id} x={-96} y={-54} w={2112} op={op} />;
/** open sky above the square, for when the camera climbs the tower */
const SkyAbove: React.FC<{v: View; o: number; warm?: number}> = ({v, o, warm = 0}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <Place id="towerdetail" v={{cx: v.cx, cy: cl(300 + (v.cy + 700) * 0.1, 300, 330), z: 1.5}} d={1} />
      {warm > 0 && (
        <g>
          <defs>
            <linearGradient id="warmSky" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#ff9a7a" />
              <stop offset="1" stopColor="#ffd08a" />
            </linearGradient>
          </defs>
          <rect width={1920} height={1080} fill="url(#warmSky)" opacity={warm * 0.42} />
        </g>
      )}
    </g>
  );

/* ---- the side view: everything to scale, S px for one metre ---- */
const G = 1000,
  S = 26,
  HX = 1500, // the garland line (below the hook) stands here
  TX = HX + HOOK * S; // the axis of the tower
const TOP: P = [HX, G - 30 * S];
const EYE_Y = G - 1.5 * S;
/** a stage of paving in front of a painting: the ground of the side view */
const Paving: React.FC<{c?: string}> = ({c = '#f1d2a6'}) => (
  <g>
    <defs>
      <linearGradient id="pPave" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={c} />
        <stop offset="1" stopColor="#d9a77c" />
      </linearGradient>
    </defs>
    <rect x={-3000} y={G - 6} width={8000} height={900} fill="url(#pPave)" />
    <path d={`M-3000 ${G - 6}H5000`} stroke="#fff3dc" strokeWidth={4} />
    {[...Array(60)].map((_, i) => (
      <path key={i} d={`M${-3000 + i * 130} ${G}l${-40} 400`} stroke="#c9946c" strokeWidth={2} opacity={0.5} />
    ))}
    {[30, 90, 200].map((y) => (
      <path key={y} d={`M-3000 ${G + y}H5000`} stroke="#c9946c" strokeWidth={2} opacity={0.45} />
    ))}
  </g>
);
/** where Zara must stand (feet) so that her eye is d metres from the garland line */
const feetFor = (d: number, gh: number, ang: number) => {
  const p = sightPose(0, G, gh, ang);
  return HX - d * S - p.eye[0];
};
/** the true angle of elevation from distance d (metres) */
const elev = (d: number) => Math.atan(28.5 / d) / D2R;
const dist = (a: number) => 28.5 / Math.tan(a * D2R);

/* a round window that opens on another shot */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = TURM}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />
    </g>
  );
/** a soft white daydream frame */
const Dream: React.FC<{o: number}> = ({o}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <defs>
        <radialGradient id="dream" cx=".5" cy=".5" r=".72">
          <stop offset=".62" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity=".95" />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#dream)" />
      <rect width={1920} height={1080} fill="#f3e8ff" opacity={0.14} />
    </g>
  );

/* 0  The door is locked. The festival starts at six. ... Nobody knows how tall the tower is. */
const S0: React.FC<T> = ({t}) => {
  const lock = wd(0, 'locked'),
    six = wd(0, 'six'),
    zara = wd(0, 'Zara') - 0.5,
    top = wd(0, 'top'),
    tw = wd(0, 'tower'),
    down = wd(0, 'all'),
    gnd = wd(0, 'ground'),
    nob = wd(0, 'Nobody');
  const [hx, hy] = SQT.top;
  const drop = pr(t, down, gnd, ei),
    tipY = mix(hy, SQ.y - 8, drop);
  let v = fly(t, [
    [0, 960, 760, 1.6],
    [lock + 0.6, 960, 700, 1.52],
    [six - 0.3, 960, 430, 1.38],
    [six + 0.3, 960, 420, 1.4],
    [zara + 0.6, 820, 600, 1.06],
    [top - 0.2, 880, 560, 1.12],
    [tw, hx + 40, hy + 120, 1.22],
    [down + 0.05, hx + 40, hy + 140, 1.2],
  ]);
  if (t > down) v = {...v, cx: mix(hx + 40, 930, pr(t, gnd, nob + 0.3)), cy: Math.max(mix(tipY + 60, 560, pr(t, gnd - 0.15, nob + 0.4)), tipY - 300), z: mix(1.2, 1.02, pr(t, gnd, nob + 0.4))};
  v = knock(v, t, lock, 10);
  v = knock(v, t, gnd, 14);
  const vv = t > top - 0.4 && t < gnd ? v : inPic(v);
  const skyO = cl((380 - vv.cy) / 160);
  const worry = t > nob;
  return (
    <g>
      <Paint />
      <Layer v={vv}>
        <Painting id="square" />
      </Layer>
      <SkyAbove v={vv} o={skyO} />
      <Layer v={vv}>
        <Minar t={t} x={SQ.x} y={SQ.y} h={SQ.h} locked={0} clock={30 + pr(t, six - 0.2, six + 0.6) * 0.5} />
        {/* the padlock gets a tug */}
        <Padlock x={SQ.x} y={SQ.y - 2.05 * SQT.k} s={SQT.k * 0.022} t={t} jig={t > lock && t < lock + 0.5 ? 1 - (t - lock) * 2 : 0} />
        {/* pigeons living on the balconies */}
        <Pigeon t={t} x={SQ.x + 70} y={SQ.y - 7.85 * SQT.k} s={0.9} seed={1} />
        <Pigeon t={t} x={SQ.x - 90} y={SQ.y - 19.85 * SQT.k} s={0.9} flip seed={2} />
        {/* the imagined garland from the top to the ground */}
        {t > down - 0.05 && t < nob + 0.7 && (
          <g opacity={1 - pr(t, nob, nob + 0.7)}>
            <Garland pts={hang(hx, hy, tipY - hy, sn(t, 1.6) * 8, 40)} r={14} />
          </g>
        )}
        <Poof t={t} a={gnd} x={hx} y={SQ.y} r={120} c="#ffe2b8" />
        {/* Zara with the coil of marigolds at her feet */}
        <Shade x={540} y={1074} w={150} />
        <Kid t={t} id="zara_stand" x={540} y={1076} gh={620} mood={worry ? 'worry' : 'calm'} lx={worry ? 0.6 : 0.3} ly={-1} a={sn(t, 3.1) * 0.8} />
        <Heap x={760} y={1062} w={120} r={17} turns={4} />
        {t > nob && (
          <g>
            {/* a tape measure that climbs the tower and runs out of numbers */}
            <rect x={SQ.x + 2.1 * SQT.k} y={SQ.y - pr(t, nob, nob + 1.2, eo) * 1300} width={26} height={pr(t, nob, nob + 1.2, eo) * 1300} fill={TURM} stroke={INK} strokeWidth={3} />
            {[...Array(26)].map((_, i) => (SQ.y - i * 50 > SQ.y - pr(t, nob, nob + 1.2, eo) * 1300 ? <rect key={i} x={SQ.x + 2.1 * SQT.k} y={SQ.y - i * 50} width={i % 2 ? 10 : 18} height={3} fill={INK} /> : null))}
          </g>
        )}
      </Layer>
      <Motes t={t} n={26} c="#fff4c8" o={0.55} r={3.4} />
      <Card t={t} a={six} b={zara + 0.4} x={1270} y={330} s={60} r={-3}>
        festival at 6:00
      </Card>
      <Pop t={t} a={wd(0, 'tall')} x={1320} y={170} s={120} c={TURM}>
        ? m
      </Pop>
    </g>
  );
};

/* 1  Too short ... necktie. Too long ... heap. The flower man will only cut it once. So how do you measure something you cannot climb? */
const S1: React.FC<T> = ({t}) => {
  const short = wd(1, 'short'),
    long = wd(1, 'long'),
    heap = wd(1, 'heap'),
    fm = wd(1, 'flower') - 0.3,
    once = wd(1, 'once'),
    so = wd(1, 'So') - 0.2,
    climb = wd(1, 'climb');
  // the daydream: a smaller copy of the same tower
  const DX = 980,
    DY = 1010,
    DH = 940,
    D = tower(DX, DY, DH);
  const [hx, hy] = D.top;
  let out: any;
  if (t < fm) {
    const isLong = t > long - 0.25;
    const fall = pr(t, long - 0.1, heap - 0.1, ei);
    const v = fly(t, [
      [L(1) - 0.4, 1000, 300, 1.25],
      [short + 0.4, 980, 320, 1.3],
      [long - 0.4, 1000, 380, 1.22],
      [long + 0.4, 1080, 680, 1.18],
      [heap, 1120, 760, 1.32],
      [fm, 1130, 780, 1.36],
    ]);
    const sway = isLong ? 0 : sn(t, 0.85) * 90 * pr(t, L(1), short + 0.3);
    const len = isLong ? 0 : DH * 0.3;
    const heapW = 30 + 210 * pr(t, long + 0.2, heap + 0.1, eo);
    out = (
      <g>
        <Place id="square" v={v} d={0.35} />
        <Layer v={v}>
          <Paving />
          <Minar t={t} x={DX} y={DY} h={DH} face={isLong ? (t > heap ? 'worry' : 'calm') : 'worry'} look={isLong ? 1 : -0.6} />
          {!isLong && (
            <g>
              <Garland pts={hang(hx, hy + 4, len, sway, 16)} r={13} />
              {/* the knot of a tie */}
              <path d={`M${hx - 18} ${hy}L${hx + 18} ${hy}L${hx + 10} ${hy + 26}L${hx - 10} ${hy + 26}Z`} fill="url(#pMariO)" stroke={INK} strokeWidth={3} />
            </g>
          )}
          {isLong && (
            <g>
              <Garland pts={hang(hx, hy + 4, mix(0, DY - hy - 20, fall), 0, 30)} r={13} />
              <Cow t={t} x={1230} y={DY + 4 - pr(t, heap + 0.25, heap + 0.6, back) * 80} s={1.15} flip mood={t > heap + 0.6 ? (t > heap + 1.3 ? 'calm' : 'shock') : 'calm'} look={-0.5} />
              {fall >= 1 && <Heap x={1060} y={DY + 10} w={heapW} r={15} turns={7} up={1.05} seed={3} />}
              {fall >= 1 && <Heap x={hx + 20} y={DY + 12} w={heapW * 0.55} r={15} turns={3} up={0.8} seed={8} />}
              {t > heap + 0.6 && <Bloom2 x={1105} y={DY - 236 - 80 * pr(t, heap + 0.25, heap + 0.6, back) + 64} t={t} />}
            </g>
          )}
        </Layer>
        <Dream o={1} />
        <Pop t={t} a={short} b={long - 0.3} x={400} y={210} s={96} c="#ffb08a">
          too short
        </Pop>
        <Pop t={t} a={long} b={fm} x={1500} y={300} s={96} c="#ffb08a">
          too long
        </Pop>
      </g>
    );
  } else if (t < so) {
    // the flower man and his one cut
    const v = knock(fly(t, [[fm, 1080, 600, 1.12], [once - 0.4, 1060, 560, 1.25], [once + 0.3, 1100, 500, 1.36], [so, 1110, 500, 1.38]]), t, once, 16);
    const vv = inPic(v);
    const mx = 1450,
      my = 1075,
      gh = 820;
    const palm = at('man_cut', mx, my, gh, 236, 585);
    const snap = t > once ? Math.max(0, 1 - (t - once) * 4) : 0;
    out = (
      <g>
        <Layer v={vv}>
          <Painting id="market" />
          <Garland pts={[[-120, 900], [300, 930], [700, 880], [palm[0] - 40, palm[1] + 6], palm]} r={16} />
          <Shade x={mx + 40} y={my} w={210} />
          <Man t={t} id="man_cut" x={mx} y={my} gh={gh} lx={-0.8} ly={0.6} a={-snap * 3 + sn(t, 2.6) * 0.6} />
          {snap > 0 && <Sparks t={t} n={8} x={mx - 560} y={260} w={260} h={220} r={30} c="#fff6c8" />}
        </Layer>
        <Motes t={t} n={24} c="#fff0c0" o={0.5} r={3} />
        <Badge t={t} a={once} x={620} y={330} s={1.15} ring>
          1 cut
        </Badge>
      </g>
    );
  } else {
    // at the foot of the tower: you cannot climb it
    const v = fly(t, [[so, 900, 640, 1.28], [climb, 960, 560, 1.36], [LE(1) + 0.6, 980, 520, 1.4]]);
    const vv = inPic(v);
    const wob = t > climb ? Math.sin((t - climb) * 16) * 3 * Math.exp(-(t - climb) * 2) : 0;
    out = (
      <g>
        <Layer v={vv}>
          <Painting id="square" />
          <Minar t={t} x={SQ.x} y={SQ.y} h={SQ.h} clock={34} />
          {/* a ladder that reaches only the first balcony */}
          <g transform={`rotate(${wob} 1170 ${SQ.y})`} stroke={INK} strokeWidth={4}>
            {[0, 1].map((i) => (
              <path key={i} d={`M${1170 + i * 60} ${SQ.y}L${1035 + i * 60} ${SQ.y - 7.3 * SQT.k}`} stroke="#b9773a" strokeWidth={12} />
            ))}
            {[...Array(14)].map((_, i) => {
              const q = (i + 0.6) / 14.5;
              return <path key={i} d={`M${1170 - 135 * q} ${SQ.y - 7.3 * SQT.k * q}h60`} stroke="#d99a52" strokeWidth={8} />;
            })}
          </g>
          <Pigeon t={t} x={1090} y={SQ.y - 7.3 * SQT.k - 4} s={1.1} seed={3} />
          <Shade x={640} y={1074} w={170} />
          <Kid t={t} id="zara_stand" x={640} y={1078} gh={720} mood={t > climb ? 'worry' : 'calm'} lx={0.5} ly={-1} a={sn(t, 2.9) * 0.8} />
        </Layer>
        <Pop t={t} a={climb} x={proj(vv, 610, 320)[0] + 200} y={proj(vv, 610, 320)[1] - 40} s={150} c={TURM}>
          ?
        </Pop>
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {out}
    </g>
  );
};
/* a single marigold that lands on the cow's head */
const Bloom2: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 2) * 10})`}>
    <circle r={16} fill="url(#pMariY)" stroke={INK} strokeWidth={3} />
  </g>
);

/* 2  Zara borrows the straw from her juice. She tapes it ... Now she can look at the top of the tower, and read the angle. */
const S2: React.FC<T> = ({t}) => {
  const straw = wd(2, 'straw'),
    tapes = wd(2, 'tapes') - 0.25,
    prot = wd(2, 'protractor'),
    hangs = wd(2, 'hangs'),
    weight = wd(2, 'weight'),
    middle = wd(2, 'middle'),
    now = wd(2, 'Now') - 0.15,
    look = wd(2, 'look'),
    top = wd(2, 'top'),
    read = wd(2, 'read'),
    ang = wd(2, 'angle');
  let out: any;
  if (t < tapes) {
    const v = fly(t, [[L(2) - 0.4, 1420, 640, 1.42], [straw - 0.2, 1560, 680, 1.55], [tapes, 1500, 560, 1.5]]);
    const vv = inPic(v);
    const up = pr(t, straw - 0.05, straw + 0.3, eo),
      catchT = straw + 0.85,
      fl = pr(t, straw + 0.3, catchT, eio),
      csp = sightPose(1262, 1075, 680, 24),
      cat = csp.up([510, 100]);
    out = (
      <g>
        <Layer v={vv}>
          <Painting id="rooftop" />
          {/* the tower, far away over the town */}
          <clipPath id="parapet">
            <rect x={1380} y={0} width={400} height={606} />
          </clipPath>
          <g clipPath="url(#parapet)">
            <Minar t={t} x={1520} y={640} h={400} clock={36} />
          </g>
          <Shade x={1250} y={1072} w={160} />
          {t < catchT ? (
            <Kid t={t} id="zara_stand" x={1250} y={1075} gh={680} mood={t > straw ? 'sly' : 'calm'} lx={0.9} ly={t > straw ? -0.2 : -0.9} a={sn(t, 3.2) * 0.8} />
          ) : (
            <Sighter t={t} x={1262} y={1075} gh={680} ang={24} mood="sly" tool={false} />
          )}
          <Glass t={t} x={1700} y={746} s={0.8} straw={t < straw + 0.3 ? up : 3} />
          {t > straw + 0.3 && t < catchT && (
            <g transform={`translate(${mix(1712, cat[0], fl)} ${mix(746 - 0.8 * 330, cat[1], fl) - Math.sin(fl * Math.PI) * 140}) rotate(${mix(-80, -22, fl) + Math.sin(fl * Math.PI) * 200})`}>
              <rect x={-90} y={-5} width={180} height={10} rx={4} fill="#fbe6a0" stroke={INK} strokeWidth={2.5} />
            </g>
          )}
          {t > straw && [0, 1, 2].map((i) => {
            const q = (t - straw - i * 0.12) * 1.4;
            return q > 0 && q < 1 ? <ellipse key={i} cx={1712 + i * 8} cy={746 - 0.8 * 300 + q * q * 260} rx={4} ry={6} fill="#ffb020" /> : null;
          })}
        </Layer>
        <Motes t={t} n={22} c="#fff2c4" o={0.5} r={3} />
      </g>
    );
  } else if (t < now) {
    // a small cheerful how-to on the cafe table
    const v = fly(t, [[tapes, 960, 560, 1.0], [weight, 960, 580, 1.08], [now, 960, 560, 1.12]]);
    const strawIn = pr(t, tapes, tapes + 0.5, back),
      pIn = pr(t, prot - 0.25, prot + 0.25, back),
      tapeP = pr(t, prot + 0.25, prot + 0.6),
      thr = pr(t, hangs, wd(2, 'thread') + 0.3, eo),
      wt = t > weight ? Math.sin((t - weight) * 7) * 18 * Math.exp(-(t - weight) * 2.2) : 0,
      tilt = -26 * pr(t, middle + 0.2, now - 0.1, eio);
    const cx = 960,
      cy = 500;
    out = (
      <g>
        <Place id="rooftop" v={{cx: 1100, cy: 420, z: 1.2}} d={1} />
        <rect width={1920} height={1080} fill="#fff8ee" opacity={0.38} />
        <Layer v={v}>
          {/* the table top */}
          <ellipse cx={960} cy={1130} rx={1150} ry={330} fill="#cdb9d6" opacity={0.5} />
          <ellipse cx={960} cy={1100} rx={1120} ry={320} fill="#fffdf8" stroke={INK} strokeWidth={5} />
          <ellipse cx={760} cy={1010} rx={520} ry={90} fill="#ffffff" opacity={0.8} />
          {/* marble veins and the dappled shade of the pergola */}
          <path d="M120 1060q200 -40 360 -10t380 -20M900 1180q160 -70 420 -60t420 -40M300 1150q120 -30 260 0" stroke="#d9cfe6" strokeWidth={4} fill="none" opacity={0.8} />
          {[...Array(9)].map((_, i) => (
            <ellipse key={i} cx={200 + rnd(i) * 1500 + sn(t, 6, i * 0.1) * 12} cy={990 + rnd(i * 3) * 160} rx={50 + rnd(i * 5) * 60} ry={14 + rnd(i * 7) * 10} fill="#b8a6cf" opacity={0.18} />
          ))}
          <ellipse cx={cx} cy={980} rx={420 * (0.6 + 0.4 * strawIn)} ry={30} fill="#7a5a8a" opacity={0.18} />
          {/* the juice, without its straw now, and a roll of tape */}
          <Glass t={t} x={1560} y={940} s={1.5} straw={3} />
          <g transform={`translate(${mix(-200, 400, pr(t, tapes + 0.2, prot + 0.2, eo))} 950) rotate(${pr(t, tapes + 0.2, prot + 0.2, eo) * 400})`}>
            <circle r={70} fill="#fdf6e0" stroke={INK} strokeWidth={5} />
            <circle r={44} fill="#e9dcc0" stroke={INK} strokeWidth={4} />
            <circle r={30} fill="#fffaf0" stroke={INK} strokeWidth={3} />
          </g>
          <g transform={`translate(${cx} ${cy - (1 - strawIn) * 600}) rotate(${tilt})`}>
            <rect x={-460} y={-16} width={920} height={32} rx={14} fill="#fbe6a0" stroke={INK} strokeWidth={5} />
            <rect x={-450} y={-11} width={900} height={8} rx={4} fill="#fffbe6" />
            {[-380, -200, -20, 160, 340].map((u) => (
              <rect key={u} x={u} y={-14} width={34} height={28} fill="#f6a23a" opacity={0.85} />
            ))}
            {pIn > 0 && (
              <g transform={`translate(0 ${(1 - pIn) * 700})`}>
                <Clino t={t} x={0} y={16} r={250} ang={-tilt} tilt={0} gravity={-tilt} thread={thr} tape={tapeP} nums reading={t > middle} swing={wt} />
              </g>
            )}
          </g>
        </Layer>
        <Point t={t} a={tapes + 0.3} b={prot - 0.1} x={cx - 300} y={cy - 20} dx={-60} dy={-150} s={46}>
          straw
        </Point>
        <Point t={t} a={prot + 0.1} b={hangs} x={cx + 150} y={cy + 160} dx={260} dy={-60} s={46}>
          protractor
        </Point>
        <Point t={t} a={hangs + 0.2} b={weight} x={cx + 6} y={cy + 140} dx={260} dy={60} s={46}>
          thread
        </Point>
        <Point t={t} a={weight + 0.1} b={middle + 0.3} x={cx + 6} y={cy + 330} dx={280} dy={20} s={46}>
          weight
        </Point>
      </g>
    );
  } else {
    // in the square: she aims at the top along a golden line; the protractor reads the angle
    const gh = 700,
      A = 60,
      [hx, hy] = SQT.top;
    // stand her where the line from her eye at 60 degrees meets the top of the tower
    const p0 = sightPose(0, 1075, gh, A),
      ey = p0.eye[1],
      ex = hx - (ey - hy) / Math.tan(A * D2R),
      fx = ex - p0.eye[0];
    const sp = sightPose(fx, 1075, gh, A);
    const c = sp.up([348 + Math.cos(-22.2 * D2R) * 140, 152 + Math.sin(-22.2 * D2R) * 140]);
    const ray = pr(t, look, top + 0.15, eio);
    const back2 = pr(t, read - 0.35, read + 0.25, eio);
    let v = fly(t, [
      [now, 760, 600, 1.12],
      [look, 800, 560, 1.15],
      [top + 0.15, hx + 80, hy + 200, 1.2],
      [read - 0.35, hx + 60, hy + 180, 1.22],
    ]);
    if (t > read - 0.35) v = {cx: mix(v.cx, c[0] + 90, back2), cy: mix(v.cy, c[1] + 40, back2), z: Math.exp(mix(Math.log(v.z), Math.log(2.3), back2)), r: 0};
    const rx = mix(ex, hx, ray),
      ry = mix(ey, hy, ray);
    if (t > look && t < read - 0.35) v = {...v, cx: mix(v.cx, rx + 120, 0.6 * (1 - pr(t, top, top + 0.3))), cy: Math.min(v.cy, ry + 160)};
    const vv = v.cy < 380 ? v : inPic(v);
    const skyO = cl((380 - vv.cy) / 160);
    out = (
      <g>
        <Layer v={vv}>
          <Painting id="square" />
        </Layer>
        <SkyAbove v={vv} o={skyO} />
        <Layer v={vv}>
          <Minar t={t} x={SQ.x} y={SQ.y} h={SQ.h} clock={40} />
          <path d={`M${ex} ${ey}L${rx} ${ry}`} stroke="#ffe46a" strokeWidth={12} strokeLinecap="round" opacity={0.9} />
          <path d={`M${ex} ${ey}L${rx} ${ry}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
          <Glow x={rx} y={ry} r={70 + 12 * sn(t, 0.4)} c="#fff1a0" o={ray > 0 ? 0.9 : 0} />
          {ray >= 1 && <Sparks t={t} n={8} x={hx - 120} y={hy - 120} w={240} h={240} r={22} />}
          <Shade x={fx + 30} y={1074} w={170} />
          <Sighter t={t} x={fx} y={1075} gh={gh} ang={A} mood={t > ang ? 'happy2' : 'calm'} toolR={62} />
        </Layer>
        <Badge t={t} a={ang} x={1460} y={330} s={1.15}>
          {`${A}°`}
        </Badge>
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {out}
    </g>
  );
};

/* ---- side-view helpers ---- */
/** the square far behind, the tower to scale in front */
const Side: React.FC<{t: number; v: View; id?: string; children?: any; clock?: number; lamps?: number; under?: any}> = ({t, v, id = 'square', children, clock = 42, lamps = 0, under}) => (
  <g>
    <Place id={id} v={v} d={0.22} />
    <Layer v={v}>
      {under}
      <ellipse cx={TX} cy={G + 4} rx={140} ry={14} fill="#5a3a6a" opacity={0.22} />
      <Minar t={t} x={TX} y={G} h={30 * S} clock={clock} lamps={lamps} />
      {children}
    </Layer>
  </g>
);
/** a golden line of sight from a to b, drawn as far as p */
const Ray: React.FC<{a: P; b: P; p?: number; z?: number; c?: string}> = ({a, b, p = 1, z = 1, c = '#ffe46a'}) => {
  if (p <= 0) return null;
  const e: P = [mix(a[0], b[0], p), mix(a[1], b[1], p)];
  return (
    <g strokeLinecap="round">
      <path d={`M${a[0]} ${a[1]}L${e[0]} ${e[1]}`} stroke={c} strokeWidth={10 / z + 1} opacity={0.9} />
      <path d={`M${a[0]} ${a[1]}L${e[0]} ${e[1]}`} stroke="#fff" strokeWidth={3.5 / z + 0.4} />
    </g>
  );
};
const Level: React.FC<{a: P; b: P; p?: number; z?: number}> = ({a, b, p = 1, z = 1}) =>
  p <= 0 ? null : <path d={`M${a[0]} ${a[1]}L${mix(a[0], b[0], p)} ${b[1]}`} stroke="#ffffff" strokeWidth={6 / z + 0.6} strokeDasharray={`${18 / z} ${12 / z}`} strokeLinecap="round" />;
/** Zara walking: the walking pose with a bounce. dir 1 = to the right */
const Walk: React.FC<{t: number; x: number; y: number; gh: number; flip?: boolean; pace?: number; go?: number; mood?: any; lx?: number; ly?: number}> = ({t, x, y, gh, flip, pace = 2.4, go = 1, mood = 'calm', lx = 0.6, ly = -0.9}) => {
  const ph = t * pace * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * gh * 0.018 * go;
  return (
    <g>
      <Shade x={x} y={y} w={gh * 0.2} />
      <Kid t={t} id="zara_back" x={x} y={y - bob} gh={gh} flip={flip} a={Math.sin(ph) * 2 * go} mood={mood} lx={lx} ly={ly} />
    </g>
  );
};
/** a small card with the true side view: where she stands and what angle she sees */
const MiniMap: React.FC<{t: number; d: number; x: number; y: number; w: number; o?: number}> = ({t, d, x, y, w, o = 1}) => {
  if (o <= 0) return null;
  const s = (w - 80) / 34,
    gx = x + w - 60,
    gy = y + w * 0.78,
    ex = gx - d * s,
    ey = gy - 1.5 * s,
    ty = gy - 30 * s,
    a = Math.atan(28.5 / d) / D2R;
  return (
    <g opacity={o}>
      <rect x={x + 8} y={y + 10} width={w} height={w * 0.86} rx={28} fill="#5a3a6a" opacity={0.18} />
      <rect x={x} y={y} width={w} height={w * 0.86} rx={28} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
      <path d={`M${x + 24} ${gy}H${x + w - 24}`} stroke="#c9946c" strokeWidth={5} />
      <path d={`M${gx - 6} ${gy}V${ty + 6}`} stroke={ROSE} strokeWidth={16} strokeLinecap="round" />
      <circle cx={gx - 6} cy={ty} r={10} fill="#fff" stroke={NAVY} strokeWidth={3} />
      <path d={`M${ex} ${ey}H${gx - 6}`} stroke="#9aa9b8" strokeWidth={4} strokeDasharray="10 8" />
      <path d={`M${ex} ${ey}L${gx - 6} ${ty}`} stroke={MARI} strokeWidth={6} strokeLinecap="round" />
      <AngleArc c={[ex, ey]} r={56} a0={-a} a1={0} w={3} o={0.6} />
      <circle cx={ex} cy={ey} r={11} fill={COBALT} stroke="#fff" strokeWidth={3} />
      <text x={ex + 64} y={ey - 14} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>{`${Math.round(a)}°`}</text>
    </g>
  );
};
const ROSE = '#e48b78';

/* 3  The line from her eye to the top is called the line of sight. ... The closer she stands, the steeper it gets. */
const S3: React.FC<T> = ({t}) => {
  const sight = wd(3, 'sight'),
    eyeW = wd(3, 'eye'),
    topW = wd(3, 'top'),
    angW = wd(3, 'angle'),
    level = wd(3, 'level'),
    elevW = wd(3, 'elevation'),
    closer = wd(3, 'closer'),
    steep = wd(3, 'steeper');
  const gh = ZH * S;
  // she starts 23.9 m away (50 degrees) and walks in to 13 m
  const d0 = dist(50),
    d1 = 13;
  const walking = t > closer - 0.1 && t < steep - 0.1;
  const d = mix(d0, d1, pr(t, closer - 0.1, steep - 0.1, eio));
  const A = elev(d);
  let E: P, fx: number;
  if (walking) {
    fx = HX - d * S;
    E = [fx - 0.5, G - 1.5 * S];
  } else {
    fx = feetFor(d, gh, A);
    E = sightPose(fx, G, gh, A).eye;
  }
  const a = Math.atan2(E[1] - TOP[1], TOP[0] - E[0]) / D2R;
  const C: P = [HX, E[1]];
  const v = fly(t, [
    [L(3) - 0.4, E[0] + 120, E[1] - 110, 1.9],
    [eyeW, E[0] + 140, E[1] - 120, 1.95],
    [topW, 1250, 560, 1.2],
    [sight, 1230, 600, 1.12],
    [angW, 1150, 760, 1.6],
    [elevW + 0.5, 1120, 740, 1.55],
    [closer, 1230, 640, 1.18],
    [LE(3) + 0.6, 1290, 640, 1.22],
  ]);
  const ray = pr(t, wd(3, 'line'), topW, eio),
    lv = pr(t, angW, level + 0.2, eo),
    fan = pr(t, wd(3, 'between'), level + 0.4, eio);
  // where the earlier lines were, so the steepening shows
  const ghosts = t > closer ? [dist(50), dist(56), dist(62)].filter((q) => q > d + 0.5) : [];
  const mid: P = [mix(E[0], TOP[0], 0.55), mix(E[1], TOP[1], 0.55)];
  return (
    <g>
      <Paint />
      <Side t={t} v={v}>
        {ghosts.map((q, i) => (
          <path key={i} d={`M${HX - q * S} ${E[1]}L${TOP[0]} ${TOP[1]}`} stroke="#fff" strokeWidth={3} opacity={0.5} strokeDasharray="10 10" />
        ))}
        <Level a={E} b={C} p={lv} z={v.z} />
        {fan > 0 && <AngleArc c={E} r={150} a0={0} a1={-a * fan} w={4} o={0.7} />}
        <Ray a={E} b={TOP} p={ray} z={v.z} />
        {ray >= 1 && <Glow x={TOP[0]} y={TOP[1]} r={50 + 8 * sn(t, 0.5)} c="#fff1a0" o={0.8} />}
        <Pigeon t={t} x={TX + 40} y={G - 25.3 * S} s={0.5} seed={4} />
        {walking ? (
          <Walk t={t} x={fx} y={G} gh={gh} flip pace={2.2} />
        ) : (
          <g>
            <Shade x={fx + 2} y={G} w={10} />
            <Sighter t={t} x={fx} y={G} gh={gh} ang={a} mood={t > steep ? 'shock' : 'calm'} reading={false} />
          </g>
        )}
        {fan > 0.6 && (
          <text x={E[0] + 160} y={E[1] - 40} fontFamily={fontFamily} fontWeight={800} fontSize={44 / Math.max(1, v.z * 0.8)} fill="#fff" stroke={NAVY} strokeWidth={10 / Math.max(1, v.z * 0.8)} paintOrder="stroke">{`${Math.round(a)}°`}</text>
        )}
      </Side>
      {t > sight && t < closer && (
        <g transform={`translate(${proj(v, ...mid)[0]} ${proj(v, ...mid)[1]}) rotate(${-a})`}>
          <Card t={t} a={sight} b={closer} x={0} y={-60} s={50}>
            line of sight
          </Card>
        </g>
      )}
      <Card t={t} a={elevW - 0.3} b={closer} x={proj(v, E[0] + 420, E[1] + 70)[0]} y={proj(v, E[0] + 420, E[1] + 70)[1]} s={50} c={MARI} fg="#fff">
        angle of elevation
      </Card>
      {/* a round window that shows her up close: the line starts at her eye */}
      {(() => {
        const o = pr(t, L(3) - 0.3, L(3) + 0.2) * (1 - pr(t, sight + 0.3, sight + 0.7));
        if (o <= 0) return null;
        const [px, py] = proj(v, E[0], E[1] - 10),
          bx = px + 330,
          by = py - 120,
          R = 230,
          bfx = bx - 60 - sightPose(0, by + 700, 820, A).eye[0];
        return (
          <g opacity={o}>
            <path d={`M${px} ${py}L${bx - R * 0.7} ${by + R * 0.7}`} stroke="#fff" strokeWidth={5} />
            <circle cx={px} cy={py} r={22} fill="none" stroke="#fff" strokeWidth={5} />
            <clipPath id="bub3">
              <circle cx={bx} cy={by} r={R} />
            </clipPath>
            <circle cx={bx} cy={by} r={R + 10} fill="#fff" />
            <g clipPath="url(#bub3)">
              <Place id="square" v={{cx: 600, cy: 420, z: 1.5}} d={1} />
              <Sighter t={t} x={bfx} y={by + 700} gh={820} ang={A} mood="calm" reading={false} />
              <Ray a={[bx - 60, by + 10]} b={[bx - 60 + 600 * Math.cos(A * D2R), by + 10 - 600 * Math.sin(A * D2R)]} p={ray} />
            </g>
          </g>
        );
      })()}
      <Pop t={t} a={steep} x={700} y={190} s={110} c={TURM}>
        steeper!
      </Pop>
    </g>
  );
};

/* 4  So she walks backwards. Seventy degrees. Sixty. Past the chai stall. Fifty. Through somebody's family photo. Sorry. Forty-five. Stop. */
const S4: React.FC<T> = ({t}) => {
  const w70 = wd(4, 'Seventy'),
    w60 = wd(4, 'Sixty'),
    chai = wd(4, 'chai'),
    w50 = wd(4, 'Fifty'),
    photo = wd(4, 'photo'),
    sorry = wd(4, 'Sorry'),
    w45 = wd(4, 'Fortyfive'),
    stop = wd(4, 'Stop');
  // her true distance from the garland line, metre by metre
  const d = kf(t, [[L(4), 8.6], [w70, dist(70)], [w60, dist(60)], [w50, dist(50)], [w45 - 0.1, dist(45)]], (x) => x);
  const A = elev(d);
  const gh = 600,
    PX = 300; // px of road for one metre (the road is far behind, so it moves less)
  const moving = t < w45 - 0.1;
  const zx = 1060; // she stays here; the world slides
  const dChai = kf(chai, [[L(4), 8.6], [w70, dist(70)], [w60, dist(60)], [w50, dist(50)], [w45 - 0.1, dist(45)]], (x) => x);
  const roll = -(d - dChai) * PX + 150 - (zx - 60) / 1.08;
  const v = knock(fly(t, [[L(4) - 0.4, 960, 560, 1.06], [chai, 980, 560, 1.12], [photo, 960, 540, 1.05], [stop, 1000, 540, 1.18], [LE(4) + 0.6, 1010, 540, 1.2]]), t, stop, 14);
  // the eye and the line of sight up to the tower, off the top right of the screen
  const sp = sightPose(zx, 1060, gh, A);
  const eyeW = moving ? ([zx + 4, 1060 - gh * 0.88] as P) : sp.eye;
  const far = 1600;
  const tip: P = [eyeW[0] + Math.cos(A * D2R) * far, eyeW[1] - Math.sin(A * D2R) * far];
  // things she passes: placed along the road in metres
  const at_ = (m: number) => zx + (m - d) * PX * -1 + 0; // a thing m metres from the tower is here on screen
  const famX = at_(dist(48.2));
  const flash = photo < t ? Math.max(0, 1 - (t - photo) * 2.5) : 0;
  const wob = t > chai ? Math.sin((t - chai) * 22) * 18 * Math.exp(-(t - chai) * 3) : 0;
  const nums: [number, string, number][] = [[w70, '70°', 70], [w60, '60°', 60], [w50, '50°', 50], [w45, '45°', 45]];
  const cur = nums.filter(([a]) => t >= a).pop();
  return (
    <g>
      <Paint />
      <Layer v={v}>
        <g transform="translate(0 -40) scale(1.08)">
          <RollPic id="market" x={roll} />
          {/* a glass of chai on the painted counter nearly goes */}
          <g transform={`translate(${210 - roll} 0)`}>
            <g transform={`translate(0 702) rotate(${wob})`}>
              <path d="M-20 0L-24 -60H24L20 0Z" fill="#c97a2a" stroke={INK} strokeWidth={3.5} />
              <path d="M-22 -46H22" stroke="#fff0c8" strokeWidth={6} />
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M${-10 + i * 10} -70q-8 -16 0 -30`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.5 + 0.3 * sn(t, 1.2, i * 0.3)} />
              ))}
            </g>
          </g>
        </g>
        {/* the family photo: the flower man and his cow */}
        <g transform={`translate(${famX} 0)`}>
          <Cow t={t} x={-120} y={1020} s={1.25} mood={t > photo && t < photo + 0.6 ? 'shock' : 'happy'} />
          <Man t={t} id="man_wait" x={170} y={1030} gh={560} lx={t > photo ? -0.7 : 0} ly={0.2} shut={t > photo && t < photo + 0.25 ? 1 : 0} />
        </g>
        {/* Zara */}
        {moving ? (
          <Walk t={t} x={zx} y={1060} gh={gh} flip pace={2.6} mood={t > photo && t < sorry + 0.6 ? 'shock' : 'calm'} lx={0.6} ly={-0.9} />
        ) : (
          <g>
            <Shade x={zx + 10} y={1058} w={130} />
            <Sighter t={t} x={zx} y={1060} gh={gh} ang={A} mood={t > stop ? 'happy2' : 'calm'} />
          </g>
        )}
        <Ray a={eyeW} b={tip} p={1} />
        {/* the camera on its tripod stands in front */}
        <Tripod t={t} x={famX + 40} y={1160} s={1.5} flash={flash} blinkOn={t < photo} />
      </Layer>
      {flash > 0 && <rect width={1920} height={1080} fill="#fff" opacity={flash * 0.8} />}
      {/* the photo that comes out */}
      {t > photo + 0.15 && (
        <g transform={`translate(${mix(1500, 1560, pr(t, photo + 0.15, photo + 0.6, back))} ${mix(1250, 820, pr(t, photo + 0.15, photo + 0.6, back))}) rotate(${-8 + sn(t, 3) * 2})`}>
          <rect x={-150} y={-120} width={300} height={260} rx={8} fill="#fff" stroke={NAVY} strokeWidth={5} />
          <clipPath id="photo4">
            <rect x={-130} y={-100} width={260} height={190} />
          </clipPath>
          <g clipPath="url(#photo4)">
            <rect x={-130} y={-100} width={260} height={190} fill="#bfe3f5" />
            <g transform="translate(0 92) scale(0.22)">
              <Cow t={0} x={-300} y={0} s={1.3} mood="happy" chew={false} />
              <Man t={0.5} id="man_wait" x={380} y={0} gh={600} />
              <Kid t={0.5} id="zara_back" x={40} y={0} gh={600} flip mood="shock" lx={0.6} ly={-0.9} />
            </g>
          </g>
          <text y={124} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={26} fill={NAVY}>family photo</text>
        </g>
      )}
      <MiniMap t={t} d={d} x={70} y={70} w={430} />
      {cur && (
        <Badge t={t} a={cur[0]} x={1550} y={180} s={cur[2] === 45 ? 1.35 : 1.05} ring c={cur[2] === 45 ? TURM : '#fffaf0'}>
          {cur[1]}
        </Badge>
      )}
      <Pop t={t} a={sorry} b={w45 - 0.1} x={1000} y={330} s={90} c="#ffd0c8">
        sorry!
      </Pop>
      <Pop t={t} a={stop} x={560} y={560} s={130} c={TURM} r={-6}>
        STOP
      </Pop>
    </g>
  );
};
/** a painting repeated sideways, mirrored every other time, so a long walk never runs out of street */
const RollPic: React.FC<{id: string; x: number}> = ({id, x}) => {
  const W = 2111,
    i0 = Math.floor((x - 1100) / W);
  return (
    <g>
      {[0, 1, 2, 3].map((k) => {
        const i = i0 + k,
          X = i * W - x;
        if (X > 2000 || X + W < -100) return null;
        return (
          <g key={i} transform={i % 2 ? `translate(${2 * X + W} 0) scale(-1 1)` : undefined}>
            <Pic id={id} x={X} y={-54} w={2112} />
          </g>
        );
      })}
    </g>
  );
};

/* 5  Forty-five is a gift. Look at the triangle. ... And two equal angles mean two equal sides. */
const S5: React.FC<T> = ({t}) => {
  const gift = wd(5, 'gift'),
    tri = wd(5, 'triangle'),
    corner = wd(5, 'corner'),
    right = wd(5, 'right'),
    f1 = wd(5, 'fortyfive'),
    last = wd(5, 'last'),
    f2 = wd(5, 'fortyfive', 2),
    two = wd(5, 'two'),
    equal = wd(5, 'equal', 2),
    sides = wd(5, 'sides');
  const gh = ZH * S,
    d = 28.5,
    fx = feetFor(d, gh, 45),
    E = sightPose(fx, G, gh, 45).eye,
    C: P = [HX, E[1]],
    Tp: P = [HX, E[1] - (HX - E[0])]; // 45 degrees: as high as it is far
  const lift = pr(t, tri - 0.1, tri + 0.9, eio);
  const v = fly(t, [[L(5) - 0.4, 1180, 640, 1.12], [gift, 1160, 620, 1.15], [tri, 1160, 620, 1.1], [LE(5) + 0.6, 1160, 620, 1.12]]);
  // the triangle in the world, and where it floats to
  const cxW = (E[0] + 2 * HX) / 3,
    cyW = (2 * E[1] + Tp[1]) / 3;
  const [sx, sy] = proj(v, cxW, cyW);
  const K = mix(v.z, 0.74, lift),
    X = mix(sx, 1130, lift),
    Y = mix(sy, 640, lift) - Math.sin(lift * Math.PI) * 80,
    spin = Math.cos(pr(t, tri - 0.1, tri + 0.9, eio) * Math.PI * 2);
  // the camera leans in to each corner as it is named
  const fz = kf(t, [[corner - 0.4, 1], [corner + 0.2, 1.45], [f1 - 0.5, 1.45], [f1, 1.4], [last - 0.4, 1.4], [last + 0.1, 1.22], [two - 0.3, 1.22], [two + 0.3, 1], [LE(5) + 1, 1.04]]);
  const map0 = (p: P): P => [X + (p[0] - cxW) * K * (lift > 0 && lift < 1 ? spin : 1), Y + (p[1] - cyW) * K];
  const focus = t < f1 - 0.2 ? map0(C) : t < last - 0.2 ? map0(E) : t < two ? map0([HX, E[1] - (HX - E[0])]) : [X, Y];
  const fpt = [kf(t, [[corner - 0.4, X], [corner + 0.2, map0(C)[0]], [f1 - 0.5, map0(C)[0]], [f1, map0(E)[0] + 200], [last - 0.4, map0(E)[0] + 200], [last + 0.1, map0([HX, E[1] - (HX - E[0])])[0] - 100], [two - 0.3, map0([HX, E[1] - (HX - E[0])])[0] - 100], [two + 0.3, X]]), kf(t, [[corner - 0.4, Y], [corner + 0.2, map0(C)[1] - 60], [f1 - 0.5, map0(C)[1] - 60], [f1, map0(E)[1] - 60], [last - 0.4, map0(E)[1] - 60], [last + 0.1, map0([HX, E[1] - (HX - E[0])])[1] + 120], [two - 0.3, map0([HX, E[1] - (HX - E[0])])[1] + 120], [two + 0.3, Y]])];
  void focus;
  const map = (p: P): P => {
    const q = map0(p);
    return [fpt[0] + (q[0] - fpt[0]) * fz, fpt[1] + (q[1] - fpt[1]) * fz];
  };
  const e = map(E),
    c = map(C),
    tp = map(Tp);
  // folding along the line that halves the right angle: the two legs swap
  const fold = pr(t, equal - 0.2, sides + 0.1, eio),
    fl = Math.cos(fold * Math.PI);
  const mH: P = [(e[0] + tp[0]) / 2, (e[1] + tp[1]) / 2];
  const ux = (mH[0] - c[0]) / Math.hypot(mH[0] - c[0], mH[1] - c[1]),
    uy = (mH[1] - c[1]) / Math.hypot(mH[0] - c[0], mH[1] - c[1]);
  const fp = (p: P): P => {
    const dx = p[0] - c[0],
      dy = p[1] - c[1],
      along = dx * ux + dy * uy,
      px = dx - along * ux,
      py = dy - along * uy;
    return [c[0] + along * ux + px * fl, c[1] + along * uy + py * fl];
  };
  const wash = pr(t, tri, tri + 0.8);
  const ribbon = pr(t, gift - 0.1, gift + 0.4, back) * (1 - pr(t, tri + 0.3, tri + 0.8));
  const glowL = t > two ? 0.5 + 0.5 * Math.abs(sn(t, 0.8)) : 0;
  const ang = (p: P, a: P, b: P) => [Math.atan2(a[1] - p[1], a[0] - p[0]) / D2R, Math.atan2(b[1] - p[1], b[0] - p[0]) / D2R];
  const [a0, a1] = ang(e, c, tp);
  const [b0, b1] = ang(tp, e, c);
  return (
    <g>
      <Paint />
      <Side t={t} v={v}>
        <Level a={E} b={C} z={v.z} />
        <Ray a={E} b={Tp} z={v.z} />
        <Shade x={fx + 2} y={G} w={10} />
        <Sighter t={t} x={fx} y={G} gh={gh} ang={45} mood="happy" reading={false} />
      </Side>
      <rect width={1920} height={1080} fill="#fff6ea" opacity={wash * 0.55} />
      {/* the triangle itself */}
      <g>
        <path d={`M${e[0]} ${e[1]}L${c[0]} ${c[1]}L${tp[0]} ${tp[1]}Z`} fill={TURM} opacity={0.25 + 0.45 * pr(t, gift - 0.2, gift + 0.3)} stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
        {fold > 0 && fold < 1 && (
          <path d={`M${fp(e)[0]} ${fp(e)[1]}L${c[0]} ${c[1]}L${fp(tp)[0]} ${fp(tp)[1]}Z`} fill={MARI} opacity={0.55} stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
        )}
        {/* the two equal sides */}
        {[[e, c], [c, tp]].map(([p, q], i) => (
          <g key={i}>
            <path d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke={glowL ? TEAL : '#ffffff'} strokeWidth={glowL ? 14 + 6 * glowL : 7} strokeLinecap="round" />
            {t > two && <path d={`M${(p[0] + q[0]) / 2 + (i ? -18 : 0)} ${(p[1] + q[1]) / 2 + (i ? 0 : -18)}l${i ? 36 : 0} ${i ? 0 : 36}`} stroke={NAVY} strokeWidth={7} strokeLinecap="round" />}
          </g>
        ))}
        {/* corners */}
        {t > corner && <RightMark c={c} s={46 * Math.max(0.5, K)} stroke={NAVY} w={6} />}
        {t > f1 - 0.2 && <AngleArc c={e} r={120 * pr(t, f1 - 0.2, f1 + 0.3, back)} a0={a1} a1={a0} fill={MARI} stroke="#fff" w={5} o={0.85} />}
        {t > f2 - 0.3 && <AngleArc c={tp} r={110 * pr(t, f2 - 0.3, f2 + 0.2, back)} a0={b0} a1={b1} fill={MARI} stroke="#fff" w={5} o={0.85} />}
        {ribbon > 0 && (
          <g opacity={ribbon}>
            <clipPath id="tri5">
              <path d={`M${e[0]} ${e[1]}L${c[0]} ${c[1]}L${tp[0]} ${tp[1]}Z`} />
            </clipPath>
            <g clipPath="url(#tri5)">
              <rect x={mix(e[0], c[0], 0.62) - 22 * K} y={tp[1]} width={44 * K} height={Math.abs(c[1] - tp[1])} fill="#e8453c" />
              <rect x={Math.min(e[0], c[0])} y={mix(tp[1], c[1], 0.66) - 22 * K} width={Math.abs(c[0] - e[0])} height={44 * K} fill="#e8453c" />
              <rect x={mix(e[0], c[0], 0.62) - 8 * K} y={tp[1]} width={10 * K} height={Math.abs(c[1] - tp[1])} fill="#ff8a80" />
            </g>
            <g transform={`translate(${mix(e[0], c[0], 0.62)} ${mix(tp[1], c[1], 0.66)}) scale(${ribbon * K * 1.5}) rotate(${sn(t, 2) * 4})`} stroke={INK} strokeWidth={4}>
              <path d="M0 0C-70 -60 -90 10 -40 24Z" fill="#ff5a4e" />
              <path d="M0 0C70 -60 90 10 40 24Z" fill="#ff5a4e" />
              <path d="M-6 6L-30 60L-14 56L-4 70ZM6 6L30 60L14 56L4 70Z" fill="#e8453c" />
              <circle r={16} fill="#e8453c" />
            </g>
          </g>
        )}
      </g>
      <Badge t={t} a={right} x={c[0] + 120} y={c[1] + 20} s={0.8} c="#fffaf0">
        90°
      </Badge>
      <Badge t={t} a={f1} x={e[0] + 40} y={e[1] + 110} s={0.8}>
        45°
      </Badge>
      {t > last - 0.2 && (
        <Badge t={t} a={last - 0.2} x={tp[0] + 150} y={tp[1] - 10} s={0.8} c={t > f2 ? TURM : '#fffaf0'} ring={t > f2 && t < f2 + 1}>
          {t > f2 ? '45°' : '?'}
        </Badge>
      )}
      <Card t={t} a={last + 0.3} b={two - 0.1} x={1000} y={110} s={56}>
        90 + 45 + ? = 180
      </Card>
      {/* Zara herself, looking up at her gift */}
      {t > tri + 0.4 && (
        <g transform={`translate(${mix(-420, 0, pr(t, tri + 0.4, tri + 1.1, eo))} 0)`}>
          <Shade x={330} y={1088} w={150} />
          {t < two ? (
            <Kid t={t} id="zara_stand" x={330} y={1092} gh={640} mood={t > f2 ? 'happy2' : 'calm'} lx={0.8} ly={-0.6} a={sn(t, 3) * 0.8} />
          ) : (
            <Kid t={t} id="zara_shout" x={330} y={1092 - Math.max(0, Math.sin(pr(t, two, two + 0.5) * Math.PI)) * 40} gh={640} mood="happy2" lx={0.8} ly={-0.3} a={sn(t, 2.4) * 1} />
          )}
        </g>
      )}
      <Pop t={t} a={gift} b={tri + 0.2} x={760} y={200} s={110} c={TURM}>
        a gift!
      </Pop>
    </g>
  );
};

/** a measuring stick with marks, from a to b */
const Stick: React.FC<{a: P; b: P; w?: number; c?: string; marks?: number}> = ({a, b, w = 18, c = TURM, marks = 10}) => {
  const L0 = Math.hypot(b[0] - a[0], b[1] - a[1]),
    g = Math.atan2(b[1] - a[1], b[0] - a[0]) / D2R;
  if (L0 < 1) return null;
  return (
    <g transform={`translate(${a[0]} ${a[1]}) rotate(${g})`}>
      <rect x={0} y={-w / 2} width={L0} height={w} rx={w * 0.3} fill={c} stroke={INK} strokeWidth={3} />
      {[...Array(marks + 1)].map((_, i) => (
        <path key={i} d={`M${(i / marks) * L0} ${-w / 2}v${i % 5 ? w * 0.4 : w * 0.7}`} stroke={INK} strokeWidth={2.5} />
      ))}
    </g>
  );
};

/* 6  So the tower rises above her eye by exactly as much as she is standing away from it. ... Twenty-eight and a half metres. */
const S6: React.FC<T> = ({t}) => {
  const rises = wd(6, 'rises'),
    exactly = wd(6, 'exactly'),
    away = wd(6, 'away'),
    sh = wd(6, 'She') - 0.25,
    up = wd(6, 'up'),
    sh2 = wd(6, 'She', 2) - 0.25,
    along = wd(6, 'along'),
    tw = wd(6, 'Twentyeight');
  const gh = ZH * S,
    d = 28.5,
    fx = feetFor(d, gh, 45),
    E = sightPose(fx, G, gh, 45).eye,
    C: P = [HX, E[1]];
  let out: any;
  if (t < sh) {
    const grow = pr(t, rises - 0.1, rises + 0.8, eo),
      tip = pr(t, exactly - 0.1, away + 0.1, (x) => (x < 1 ? x * x * x : 1)),
      bounce = t > away + 0.1 ? Math.sin((t - away - 0.1) * 14) * 3 * Math.exp(-(t - away - 0.1) * 4) : 0;
    const len = (HX - E[0]) * grow;
    const g = (-90 - 90 * tip + bounce) * D2R;
    const end: P = [C[0] + Math.cos(g) * len, C[1] + Math.sin(g) * len];
    const v = knock(fly(t, [[L(6) - 0.4, 1160, 620, 1.12], [rises, 1180, 560, 1.16], [exactly, 1160, 600, 1.12], [away + 0.2, 1080, 760, 1.4], [sh, 1060, 760, 1.42]]), t, away + 0.1, 18);
    out = (
      <g>
        <Side t={t} v={v}>
          <path d={`M${E[0]} ${E[1]}L${C[0]} ${C[1]}L${TOP[0]} ${TOP[1]}Z`} fill={TURM} opacity={0.18} stroke="#fff" strokeWidth={3} strokeDasharray="12 10" />
          <Level a={E} b={C} z={v.z} />
          <Shade x={fx + 2} y={G} w={10} />
          <Sighter t={t} x={fx} y={G} gh={gh} ang={45} mood={t > away ? 'happy2' : 'calm'} reading={false} />
          <Stick a={C} b={end} w={20} marks={28} />
          {t > away + 0.1 && <Glow x={E[0]} y={E[1]} r={70} c="#fff3a0" o={1 - pr(t, away + 0.4, sh)} />}
          {t > away + 0.1 && <Sparks t={t} n={6} x={E[0] - 60} y={E[1] - 80} w={120} h={120} r={18} />}
        </Side>
        <Card t={t} a={rises + 0.3} b={exactly} x={proj(v, HX + 150, (E[1] + TOP[1]) / 2)[0]} y={proj(v, HX + 150, (E[1] + TOP[1]) / 2)[1]} s={46}>
          above her eye
        </Card>
        <Pop t={t} a={away} b={sh} x={proj(v, (E[0] + HX) / 2, E[1])[0]} y={proj(v, (E[0] + HX) / 2, E[1])[1] - 150} s={100} c={TURM}>
          same!
        </Pop>
      </g>
    );
  } else if (t < sh2) {
    // measuring up the tower: no
    const climb = pr(t, sh, up + 0.2, eo);
    const v = fly(t, [[sh, 960, 700, 1.35], [up, 960, 300, 1.3], [sh2, 960, 260, 1.32]]);
    const vv = inPic(v);
    out = (
      <g>
        <Layer v={vv}>
          <Painting id="square" />
          <Minar t={t} x={SQ.x} y={SQ.y} h={SQ.h} clock={44} />
          <Stick a={[SQ.x + 1.9 * SQT.k, SQ.y]} b={[SQ.x + 1.9 * SQT.k, SQ.y - 1000 * climb]} w={26} marks={20} />
          <Pigeon t={t} x={SQ.x + 1.9 * SQT.k + 4} y={SQ.y - 1000 * climb - 6} s={1.2} seed={6} />
          <Shade x={560} y={1074} w={160} />
          <Kid t={t} id="zara_stand" x={560} y={1078} gh={700} mood={t > up ? 'sly' : 'worry'} lx={t > up ? 0.2 : 0.7} ly={t > up ? 0 : -0.9} a={t > up ? Math.sin((t - up) * 9) * 3 * Math.exp(-(t - up) * 1.5) : sn(t, 3) * 0.8} />
        </Layer>
        <Cross t={t} a={up} x={1180} y={340} s={110} />
        <Pop t={t} a={wd(6, 'not')} b={sh2} x={700} y={200} s={100} c="#ffd0c8">
          no climbing
        </Pop>
      </g>
    );
  } else {
    // along the ground: Zara chalks the distance on the paving
    const PXm = 118;
    const m = 28.5 * pr(t, sh2 + 0.3, tw - 0.1, (x) => x * x * (3 - 2 * x));
    const zx = 980;
    const roll = -m * PXm - 620;
    const v = fly(t, [[sh2, 1200, 640, 1.2], [along, 1060, 680, 1.14], [tw, 1000, 640, 1.12], [LE(6) + 0.6, 990, 630, 1.15]]);
    const tipX = chalkAt(zx, 1010, 520)[0];
    const crawl = t > sh2 + 0.3 && t < tw ? Math.abs(Math.sin(t * 10)) * 8 : 0;
    out = (
      <g>
        <Layer v={v}>
          <RollPic id="stonewall" x={roll} />
          {/* the foot of the tower, which she is leaving behind */}
          <g transform={`translate(${tipX + m * PXm} 0)`}>
            <Minar t={t} x={HOOK * PXm} y={1000} h={30 * PXm} clock={46} />
          </g>
          {/* the chalk line and the metres */}
          <Chalk pts={[[tipX, 1004], [tipX + m * PXm, 1004]]} w={9} />
          {[0, 5, 10, 15, 20, 25].map((q) =>
            q <= m ? (
              <g key={q}>
                <path d={`M${tipX + (m - q) * PXm} 990v28`} stroke="#fffdf6" strokeWidth={6} opacity={0.9} />
                <ChalkText x={tipX + (m - q) * PXm} y={1060} s={42} p={1}>{`${q}`}</ChalkText>
              </g>
            ) : null,
          )}
          {t > tw && <ChalkText x={tipX + 300} y={975} s={54} p={pr(t, tw, tw + 0.6)} c={TURM}>28.5 m</ChalkText>}
          {t > tw && <Sparks t={t} n={5} x={tipX + 160} y={900} w={280} h={100} r={18} />}
          <Writer t={t} x={zx} y={1010 - crawl} gh={520} look={0.5} joy={t > tw} />
        </Layer>
        <Badge t={t} a={sh2 + 0.3} b={tw} x={1460} y={200} s={1.0} c="#fffaf0">
          {`${m.toFixed(1)} m`}
        </Badge>
        <Badge t={t} a={tw} x={1460} y={200} s={1.25} ring>
          28.5 m
        </Badge>
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {out}
    </g>
  );
};

/* 7  The scissors open. Wait! shouts Zara. That was from my eye. And my eye is not on the ground. Add one and a half metres, for me. Thirty metres. */
const S7: React.FC<T> = ({t}) => {
  const open = wd(7, 'open'),
    wait = wd(7, 'Wait'),
    that = wd(7, 'That') - 0.2,
    eye2 = wd(7, 'eye', 2),
    ground = wd(7, 'ground'),
    add = wd(7, 'Add') - 0.25,
    half = wd(7, 'half'),
    me = wd(7, 'me'),
    thirty = wd(7, 'Thirty');
  let out: any;
  if (t < that) {
    const mx = 1360,
      my = 1075,
      gh = 860;
    const palm = at('man_cut', mx, my, gh, 236, 585);
    const freeze = t > wait;
    const zin = pr(t, wait - 0.15, wait + 0.25, eo);
    const v = knock(fly(t, [[L(7) - 0.4, 1100, 560, 1.12], [open, 1000, 420, 1.45], [wait - 0.1, 980, 420, 1.5], [wait + 0.3, 960, 560, 1.06], [that, 960, 560, 1.08]]), t, wait, 20);
    const vv = inPic(v);
    out = (
      <g>
        <Layer v={vv}>
          <Painting id="market" />
          <Garland pts={[[-120, 960], [300, 980], [700, 930], [palm[0] - 40, palm[1] + 6], palm]} r={16} />
          <Card t={t} a={L(7)} b={wait} x={520} y={890} s={42} r={-4}>
            28.5 m
          </Card>
          <Shade x={mx + 40} y={my} w={220} />
          <Man t={t} id="man_cut" x={mx} y={my} gh={gh} lx={freeze ? -1 : -0.7} ly={freeze ? 0 : 0.6} a={freeze ? 0 : -pr(t, open - 0.3, open + 0.2) * 3} />
          {!freeze && t > open - 0.2 && <Sparks t={t} n={7} x={mx - 600} y={300} w={240} h={200} r={30} c="#fffbe0" />}
          {/* Zara bursts in */}
          {t > wait - 0.15 && (
            <g>
              {[...Array(7)].map((_, i) => (
                <rect key={i} x={mix(-600, 80, zin) - 300 - i * 40} y={500 + i * 70} width={260} height={8} rx={4} fill="#fff" opacity={0.7 * (1 - pr(t, wait + 0.3, wait + 0.8))} />
              ))}
              <Shade x={mix(-300, 440, zin)} y={1080} w={160} />
              <Kid t={t} id="zara_shout" x={mix(-300, 440, zin)} y={1082} gh={740} mood="shock" lx={0.8} ly={0} a={(1 - zin) * 10 + sn(t, 1.5) * 1} />
              <Poof t={t} a={wait + 0.2} x={440} y={1070} r={160} c="#fff0d0" />
            </g>
          )}
        </Layer>
        <Pop t={t} a={wait} x={900} y={200} s={150} c={TURM} r={-5}>
          WAIT!
        </Pop>
      </g>
    );
  } else if (t < add) {
    // her eye is not on the ground
    const v = fly(t, [[that, 900, 520, 1.12], [eye2, 860, 560, 1.18], [ground, 860, 640, 1.22], [add, 880, 640, 1.24]]);
    const vv = inPic(v);
    const zx = 760,
      zy = 1078,
      gh = 820;
    const eyeP = at('zara_shout', zx, zy, gh, 352, 304);
    const lv = pr(t, that + 0.2, that + 0.8, eo),
      dn = pr(t, wd(7, 'not') - 0.1, ground + 0.2, eo);
    out = (
      <g>
        <Layer v={vv}>
          <Painting id="square" />
          <Minar t={t} x={SQ.x + 420} y={SQ.y} h={SQ.h} clock={47} />
          <Shade x={zx} y={zy - 2} w={180} />
          <Kid t={t} id="zara_shout" x={zx} y={zy} gh={gh} mood={t > ground ? 'happy2' : 'sly'} lx={0.8} ly={0.2} a={sn(t, 2.4) * 0.8} />
          <path d={`M${eyeP[0] + 50} ${eyeP[1]}H${mix(eyeP[0] + 50, 1900, lv)}`} stroke="#fff" strokeWidth={7} strokeDasharray="22 14" />
          {dn > 0 && (
            <g>
              <path d={`M${zx + 260} ${eyeP[1]}V${mix(eyeP[1], zy, dn)}`} stroke={MARI} strokeWidth={14} strokeLinecap="round" />
              <path d={`M${zx + 230} ${eyeP[1]}h60M${zx + 230} ${zy}h60`} stroke={MARI} strokeWidth={10} strokeLinecap="round" opacity={dn >= 1 ? 1 : 0} />
            </g>
          )}
        </Layer>
        <Card t={t} a={that + 0.4} b={add} x={proj(vv, eyeP[0] + 520, eyeP[1] - 70)[0]} y={proj(vv, eyeP[0] + 520, eyeP[1] - 70)[1]} s={46}>
          from my eye
        </Card>
        <Badge t={t} a={ground - 0.1} x={proj(vv, zx + 420, (eyeP[1] + zy) / 2)[0]} y={proj(vv, zx + 420, (eyeP[1] + zy) / 2)[1]} s={0.9}>
          1.5 m
        </Badge>
      </g>
    );
  } else {
    // add 1.5 m under the triangle: 30 m
    const gh = ZH * S,
      d = 28.5,
      fx = feetFor(d, gh, 45),
      E = sightPose(fx, G, gh, 45).eye,
      C: P = [HX, E[1]];
    const slide = pr(t, half - 0.3, me, back),
      glow = t > thirty ? 0.5 + 0.5 * Math.abs(sn(t, 0.9)) : 0;
    const v = knock(fly(t, [[add, 1180, 720, 1.5], [me, 1300, 760, 1.6], [thirty - 0.2, 1240, 600, 1.12], [LE(7) + 0.6, 1240, 600, 1.14]]), t, me, 10);
    const bw = 34;
    out = (
      <g>
        <Side t={t} v={v}>
          <path d={`M${E[0]} ${E[1]}L${C[0]} ${C[1]}L${TOP[0]} ${TOP[1]}Z`} fill={TURM} opacity={0.3} stroke="#fff" strokeWidth={3} />
          <Level a={E} b={C} z={v.z} />
          <Shade x={fx + 2} y={G} w={10} />
          <Sighter t={t} x={fx} y={G} gh={gh} ang={45} mood={t > thirty ? 'happy2' : 'calm'} reading={false} />
          {/* 28.5 above the eye */}
          <rect x={HX - bw / 2} y={TOP[1]} width={bw} height={C[1] - TOP[1]} fill={MARI} stroke={INK} strokeWidth={3} opacity={0.85} />
          {/* her 1.5 m, sliding in under it */}
          <g transform={`translate(${mix(E[0] - 60, HX, slide)} 0)`}>
            <rect x={-bw / 2} y={C[1]} width={bw} height={G - C[1]} fill={COBALT} stroke={INK} strokeWidth={3} />
          </g>
          {glow > 0 && <rect x={HX - bw / 2 - 8} y={TOP[1] - 8} width={bw + 16} height={G - TOP[1] + 16} rx={10} fill="none" stroke="#fff" strokeWidth={6 + 6 * glow} />}
        </Side>
        <Card t={t} a={add} x={proj(v, HX - 150, (C[1] + TOP[1]) / 2)[0]} y={proj(v, HX - 150, (C[1] + TOP[1]) / 2)[1]} s={46} c={MARI} fg="#fff">
          28.5 m
        </Card>
        <Card t={t} a={half} x={proj(v, HX + 120, (C[1] + G) / 2)[0]} y={proj(v, HX + 120, (C[1] + G) / 2)[1]} s={46} c={COBALT} fg="#fff">
          + 1.5 m
        </Card>
        <Badge t={t} a={thirty} x={1560} y={240} s={1.4} ring>
          30 m
        </Badge>
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {out}
    </g>
  );
};

/* 8  But what if there had been a lake behind her ... Then she could stand closer, and use any angle she liked. */
const S8: React.FC<T> = ({t}) => {
  const lake = wd(8, 'lake'),
    back_ = wd(8, 'back'),
    far = wd(8, 'far'),
    then = wd(8, 'Then') - 0.2,
    closer = wd(8, 'closer'),
    any = wd(8, 'any'),
    liked = wd(8, 'liked');
  // the lakeside: she is on the narrow bank, the lake is behind her
  const bankY = 806; // the lowest step
  const step = pr(t, back_ - 0.15, back_ + 0.25),
    fwd = pr(t, closer - 0.3, any - 0.1, eio);
  const zx = mix(mix(1480, 1418, step), 1540, fwd);
  const flood = pr(t, lake - 0.3, lake + 1.2, eo);
  const show = pr(t, lake + 0.5, lake + 1.3);
  const v = fly(t, [[L(8) - 0.4, 960, 560, 1.04], [lake, 900, 600, 1.06], [back_ - 0.3, 1360, 640, 1.42], [far, 1380, 630, 1.45], [then, 1420, 560, 1.3], [liked, 1460, 520, 1.28], [LE(8) + 0.6, 1470, 520, 1.3]]);
  const vv = inPic(v);
  const T8 = tower(1720, 640, 980);
  const gh = 340;
  const eyeP: P = t < closer - 0.3 ? at('zara_back', zx, bankY, gh, 262, 140, true) : sightPose(zx, bankY, gh, 30).eye;
  const fan = pr(t, any - 0.2, liked + 0.3, eio);
  return (
    <g>
      <Paint />
      {show < 1 && (
        <g>
          <Layer v={vv}>
            <Painting id="square" />
            <Minar t={t} x={SQ.x} y={SQ.y} h={SQ.h} clock={50} />
            <Kid t={t} id="zara_stand" x={520} y={1076} gh={600} mood={t > lake ? 'shock' : 'calm'} lx={-0.6} ly={0.4} />
          </Layer>
          <Flood t={t} y={mix(1200, 780, flood)} />
        </g>
      )}
      {show > 0 && (
        <g opacity={show}>
          <Layer v={vv}>
            <Painting id="lakeside" />
            <Shimmer t={t} y0={640} y1={1060} x0={0} x1={1000} n={50} c="#e8fbff" o={0.5} />
            <clipPath id="balus">
              <rect x={1300} y={-100} width={700} height={600} />
            </clipPath>
            <g clipPath="url(#balus)">
              <Minar t={t} x={1610} y={560} h={1150} clock={50} />
            </g>
            <Shade x={zx} y={bankY} w={110} />
            {t < closer - 0.3 ? (
              <Kid t={t} id="zara_back" x={zx} y={bankY} gh={gh} flip mood={t > back_ ? 'shock' : 'worry'} lx={-0.6} ly={0.2} a={step > 0 && step < 1 ? -4 : 0} />
            ) : (
              <Sighter t={t} x={zx} y={bankY} gh={gh} ang={30 + 28 * (0.5 + 0.5 * Math.sin((t - any) * 2.4)) * fan} mood="happy2" reading={false} />
            )}
            {/* one wet sneaker */}
            {t > back_ && t < back_ + 0.9 && [...Array(9)].map((_, i) => {
              const q = (t - back_) / 0.9,
                a = -60 - rnd(i) * 70;
              return <ellipse key={i} cx={zx - 30 + Math.cos(a * D2R) * 120 * q} cy={bankY + 10 + Math.sin(a * D2R) * 160 * q + 300 * q * q} rx={6} ry={9} fill="#cfefff" stroke="#5aa8d0" strokeWidth={2} />;
            })}
            {fan > 0 &&
              [25, 35, 45, 55, 65, 75].map((a, i) => {
                const L0 = 900;
                return <path key={a} d={`M${eyeP[0]} ${eyeP[1]}l${Math.cos(a * D2R) * L0 * fan} ${-Math.sin(a * D2R) * L0 * fan}`} stroke={[MARI, TURM, TEAL, COBALT, '#e8453c', '#c23a7a'][i]} strokeWidth={6} strokeLinecap="round" opacity={0.85} />;
              })}
          </Layer>
          <Motes t={t} n={20} c="#ffffff" o={0.5} r={3} />
        </g>
      )}
      <Pop t={t} a={lake} b={then} x={760} y={200} s={110} c="#bfefff" edge={NAVY}>
        a lake?
      </Pop>
      <Pop t={t} a={any} x={760} y={200} s={110} c={TURM}>
        any angle
      </Pop>
    </g>
  );
};
void tower;

/* 9  In a right angled triangle, take the side facing your angle, and divide it by the side along the ground. ... That number is called tan. */
const S9: React.FC<T> = ({t}) => {
  const right = wd(9, 'right'),
    tri = wd(9, 'triangle'),
    take = wd(9, 'take'),
    facing = wd(9, 'facing'),
    divide = wd(9, 'divide'),
    along = wd(9, 'along'),
    same = wd(9, 'same'),
    number = wd(9, 'number'),
    tiny = wd(9, 'Tiny'),
    giant = wd(9, 'giant'),
    diff = wd(9, 'difference'),
    tanW = wd(9, 'tan');
  const zx = 400,
    zy = 912,
    gh = 430;
  const [ax, ay] = chalkAt(zx, zy, gh);
  const A: P = [ax + 4, ay - 2];
  const ANG = 40,
    TN = Math.tan(ANG * D2R);
  const tri_ = (W: number) => ({B: [A[0] + W, A[1]] as P, C: [A[0] + W, A[1] - W * TN] as P});
  const {B, C} = tri_(700);
  // the chalk follows her hand: base, then up, then back down the long side
  const pB = pr(t, right - 0.3, tri + 0.3, lin),
    pU = pr(t, tri + 0.3, tri + 0.9, lin),
    pH = pr(t, tri + 0.9, take, lin);
  const lift1 = pr(t, facing + 0.1, divide, eio),
    lift2 = pr(t, along + 0.1, wd(9, 'ground') + 0.3, eio);
  const fr: P = [1440, 400]; // where the fraction is written
  const small = pr(t, same - 0.4, tiny - 0.2, eio);
  const v = fly(t, [
    [L(9) - 0.4, 820, 640, 1.18],
    [take, 900, 600, 1.08],
    [divide, 1080, 560, 1.06],
    [same - 0.4, 1060, 560, 1.05],
    [tiny - 0.1, A[0] + 160, A[1] - 90, 1.6],
    [giant - 0.3, A[0] + 260, A[1] - 160, 1.45],
    [giant + 0.6, 960, 540, 1.03],
    [tanW - 0.3, 960, 520, 1.04],
    [LE(9) + 0.6, 960, 520, 1.08],
  ]);
  const vv = inPic(v);
  const ratio = (W: number) => (W * TN) / W;
  const sizes = [190, 700, 1700];
  const showN = (i: number) => (i === 0 ? t > tiny : i === 1 ? t > number - 0.2 : t > giant + 0.1);
  return (
    <g>
      <Paint />
      <Layer v={vv}>
        <Painting id="stonewall" />
        {/* the main triangle */}
        <Chalk pts={[A, B]} p={pB} w={10} />
        <Chalk pts={[B, C]} p={pU} w={10} c={t > facing ? '#ffd29a' : '#fffdf6'} />
        <Chalk pts={[C, A]} p={pH} w={10} />
        {t > tri + 0.4 && <RightMark c={B} s={40} stroke="#fffdf6" w={7} />}
        {t > wd(9, 'angle') - 0.2 && <AngleArc c={A} r={t > same - 0.4 ? 70 : 130} a0={-ANG} a1={0} fill="#ffe46a" stroke="#fffdf6" w={6} o={0.5} />}
        {t > wd(9, 'angle') && <ChalkText x={A[0] + 170} y={A[1] - 34} s={44} p={1}>{`${ANG}°`}</ChalkText>}
        {/* the side facing the angle lifts off, lies down and goes on top; the side along goes under it */}
        {t > facing && t < same - 0.3 && (() => {
          const h = B[1] - C[1],
            q = lift1,
            mx = mix(B[0] + 40, fr[0], q),
            my = mix((B[1] + C[1]) / 2, fr[1] - 40, q),
            g = mix(-90, 0, q) * D2R,
            hl = h * mix(1, 0.6, q) / 2;
          return <Chalk pts={[[mx - Math.cos(g) * hl, my - Math.sin(g) * hl], [mx + Math.cos(g) * hl, my + Math.sin(g) * hl]]} w={16} c={MARI} o={1} />;
        })()}
        {t > along && t < same - 0.3 && <Chalk pts={[[mix(A[0], fr[0] - 0.3 * 700, lift2), mix(A[1] + 30, fr[1] + 50, lift2)], [mix(B[0], fr[0] + 0.3 * 700, lift2), mix(B[1] + 30, fr[1] + 50, lift2)]]} w={16} c={COBALT} o={1} />}
        {t > divide && t < same - 0.3 && <Chalk pts={[[fr[0] - 240, fr[1] + 6], [fr[0] + 240, fr[1] + 6]]} p={pr(t, divide, divide + 0.4)} w={8} />}
        {t > wd(9, 'ground') && t < same - 0.3 && <ChalkText x={fr[0]} y={fr[1] + 170} s={80} p={pr(t, wd(9, 'ground'), wd(9, 'ground') + 0.4)}>{`= ${ratio(700).toFixed(2)}`}</ChalkText>}
        {/* tiny, middle and giant triangles with the same angle */}
        {small > 0 &&
          [0, 2].map((i) => {
            const W = sizes[i],
              q = i === 0 ? pr(t, same - 0.4, tiny, eo) : pr(t, giant - 0.2, giant + 0.5, eo),
              T = tri_(W * q);
            return q > 0 ? (
              <g key={i}>
                <Chalk pts={[A, T.B, T.C, A]} w={i ? 12 : 9} c={i ? '#bfe9ff' : TURM} o={1} />
              </g>
            ) : null;
          })}
        {[0, 1, 2].map((i) => {
          if (!showN(i) || t < same - 0.4) return null;
          const T = tri_(sizes[i]);
          const y = i === 2 ? 210 : (T.B[1] + T.C[1]) / 2;
          return <Card key={i} t={t} a={same - 0.4} x={T.B[0] + (i ? 90 : 70)} y={i === 0 ? T.B[1] + 52 : y} s={i === 0 ? 34 : 44} c={i === 1 ? '#ffd29a' : i ? '#bfe9ff' : TURM}>{ratio(sizes[i]).toFixed(2)}</Card>;
        })}
        {t > tanW - 0.2 && (
          <g>
            <ChalkText x={640} y={300} s={180} p={pr(t, tanW - 0.2, tanW + 0.3)} c={TURM}>tan</ChalkText>
            <Chalk pts={[[480, 330], [800, 326]]} p={pr(t, tanW + 0.2, tanW + 0.6)} w={10} c={TURM} />
            <Sparks t={t} n={6} x={470} y={150} w={340} h={190} r={22} />
          </g>
        )}
        <Writer t={t} x={zx} y={zy} gh={gh} look={0.4} joy={t > diff} />
      </Layer>
      <Card t={t} a={facing} b={along} x={1500} y={160} s={44} c={MARI} fg="#fff">
        side facing
      </Card>
      <Card t={t} a={along} b={same - 0.3} x={1500} y={160} s={44} c={COBALT} fg="#fff">
        side along
      </Card>
      <Pop t={t} a={tiny} b={giant - 0.1} x={600} y={160} s={84} c="#ffe9a8">
        tiny
      </Pop>
      <Pop t={t} a={giant} b={tanW - 0.3} x={600} y={160} s={110} c="#bfe9ff">
        giant
      </Pop>
    </g>
  );
};

/* 10  For forty-five degrees, tan is exactly one. For sixty, it is about one point seven three. ... Twenty-eight and a half. The same tower. */
const S10: React.FC<T> = ({t}) => {
  const f45 = wd(10, 'fortyfive'),
    one = wd(10, 'one'),
    sixty = wd(10, 'sixty'),
    p73 = wd(10, 'three'),
    so = wd(10, 'So') - 0.25,
    s60 = wd(10, 'sixty', 2),
    sixteen = wd(10, 'sixteen'),
    times = wd(10, 'Times'),
    tw = wd(10, 'Twentyeight'),
    same = wd(10, 'same');
  let out: any;
  if (t < so) {
    // garland units in the market: one along, one up ... then 1.73 up
    const P0: P = [430, 990],
      U = 360;
    const up = kf(t, [[L(10), 0], [f45 + 0.4, 1], [sixty - 0.1, 1], [p73, 1.73]]),
      along = pr(t, L(10) - 0.2, f45, eo);
    const P1: P = [P0[0] + U * along, P0[1]],
      P2: P = [P0[0] + U, P0[1] - U * up];
    const a = Math.atan2(up, 1) / D2R;
    const v = fly(t, [[L(10) - 0.4, 760, 720, 1.2], [one, 780, 700, 1.24], [sixty, 790, 680, 1.2], [so, 820, 660, 1.18]]);
    const vv = inPic(v);
    out = (
      <g>
        <Layer v={vv}>
          <Painting id="market" />
          {/* a bamboo pole to hang the upright garland on */}
          <rect x={P0[0] + U + 14} y={P0[1] - U * 1.9} width={18} height={U * 1.9 + 10} rx={8} fill="#d9b26a" stroke={INK} strokeWidth={4} />
          {[0.5, 1, 1.5].map((q) => (
            <path key={q} d={`M${P0[0] + U + 14} ${P0[1] - U * q * 1.2}h18`} stroke={INK} strokeWidth={3} />
          ))}
          <Garland pts={[P0, P1]} r={18} />
          <Garland pts={[[P0[0] + U, P0[1] - U * up], [P0[0] + U, P0[1]]]} r={18} seed={1} />
          {up > 0.2 && <path d={`M${P0[0]} ${P0[1]}L${P2[0]} ${P2[1]}`} stroke="#fff" strokeWidth={7} strokeDasharray="20 14" />}
          {up > 0.2 && <AngleArc c={P0} r={130} a0={-a} a1={0} w={5} o={0.75} />}
          {up > 0.2 && <text x={P0[0] + 150} y={P0[1] - 40} fontFamily={fontFamily} fontWeight={800} fontSize={48} fill="#fff" stroke={NAVY} strokeWidth={10} paintOrder="stroke">{`${Math.round(a)}°`}</text>}
          <text x={P0[0] + U / 2} y={P0[1] + 66} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={52} fill="#fff" stroke={NAVY} strokeWidth={10} paintOrder="stroke">1</text>
          {up > 0.5 && <text x={P0[0] + U + 70} y={P0[1] - (U * up) / 2} fontFamily={fontFamily} fontWeight={800} fontSize={52} fill="#fff" stroke={NAVY} strokeWidth={10} paintOrder="stroke">{up > 1.05 ? up.toFixed(2) : '1'}</text>}
          <Shade x={1460} y={1075} w={200} />
          <Man t={t} id="man_wait" x={1460} y={1078} gh={780} lx={-0.8} ly={0.3} a={sn(t, 3) * 0.8} />
        </Layer>
        <Card t={t} a={one} b={sixty - 0.1} x={1000} y={170} s={64}>
          tan 45° = 1
        </Card>
        <Card t={t} a={p73 - 0.4} b={so} x={1000} y={170} s={64}>
          tan 60° = 1.73…
        </Card>
      </g>
    );
  } else {
    // at the lake: 16.5 m away, 60 degrees; 16.5 x 1.73 = 28.5
    const gh = ZH * S,
      d = 16.5,
      A = elev(d),
      fx = feetFor(d, gh, A),
      E = sightPose(fx, G, gh, A).eye,
      C: P = [HX, E[1]];
    const ray = pr(t, so + 0.2, s60, eio),
      grow = pr(t, times, tw, eio),
      glow = t > same ? pr(t, same, same + 0.4) : 0;
    const v = fly(t, [[so, fx + 120, E[1] - 100, 2.2], [s60, 1300, 700, 1.4], [sixteen, 1300, 800, 1.5], [times, 1330, 620, 1.12], [same, 1330, 600, 1.1], [LE(10) + 0.6, 1330, 600, 1.12]]);
    out = (
      <g>
        <Side t={t} v={v} id="lakeside" under={<Paving c="#efd0b2" />}>
          <Level a={E} b={C} z={v.z} />
          <Ray a={E} b={TOP} p={ray} z={v.z} />
          {t > s60 - 0.2 && <AngleArc c={E} r={90} a0={-A} a1={0} w={3} o={0.75} />}
          <Shade x={fx + 2} y={G} w={10} />
          <Sighter t={t} x={fx} y={G} gh={gh} ang={A} mood={t > tw ? 'happy2' : 'calm'} reading={false} />
          {/* 16.5 m along the ground */}
          {t > sixteen - 0.2 && <rect x={E[0]} y={G + 14} width={(HX - E[0]) * pr(t, sixteen - 0.2, wd(10, 'away'), eo)} height={16} rx={6} fill={COBALT} stroke={INK} strokeWidth={2} />}
          {/* and the same length, 1.73 times, standing up */}
          {grow > 0 && <rect x={HX - 9} y={C[1] - (C[1] - TOP[1]) * grow} width={18} height={(C[1] - TOP[1]) * grow} rx={6} fill={MARI} stroke={INK} strokeWidth={2} />}
          {glow > 0 && <Glow x={TX} y={G - 15 * S} r={420} c="#fff1b0" o={glow * 0.5} />}
        </Side>
        <Badge t={t} a={s60} b={times} x={proj(v, E[0] + 140, E[1] - 60)[0] + 120} y={proj(v, E[0] + 140, E[1] - 60)[1] - 60} s={0.8}>
          60°
        </Badge>
        <Card t={t} a={sixteen} x={proj(v, (E[0] + HX) / 2, G + 60)[0]} y={proj(v, (E[0] + HX) / 2, G + 60)[1]} s={44} c={COBALT} fg="#fff">
          16.5 m
        </Card>
        <Card t={t} a={times} b={same - 0.1} x={proj(v, HX - 170, (C[1] + TOP[1]) / 2)[0]} y={proj(v, HX - 170, (C[1] + TOP[1]) / 2)[1]} s={44} c={MARI} fg="#fff">
          × 1.73
        </Card>
        <Badge t={t} a={tw} x={proj(v, HX - 220, TOP[1] + 60)[0]} y={proj(v, HX - 220, TOP[1] + 60)[1]} s={1.0} ring>
          28.5 m
        </Badge>
        <Card t={t} a={same} x={560} y={300} s={56}>
          16.5 × 1.73 = 28.5
        </Card>
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {out}
    </g>
  );
};

/* 11  Does it work on anything bigger? This is how people measured Everest. ... the highest mountain on Earth. */
const PEAK: P = [952, 168];
const Plate: React.FC<{x: number; y: number; s: number; t: number}> = ({x, y, s, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 0L-30 -120H30L40 0Z" fill="url(#pStone)" stroke={INK} strokeWidth={4} />
    <rect x={-300} y={-330} width={600} height={230} rx={22} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
    <rect x={-280} y={-310} width={560} height={190} rx={14} fill="none" stroke="#fff3c0" strokeWidth={4} opacity={0.7} />
    <text y={-236} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={45} fill="#5a3208">RADHANATH SIKDAR</text>
    <text y={-160} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={58} fill="#5a3208">1852</text>
    <path d={`M${-240 + ((t * 120) % 600)} -320l60 0l-90 210l-60 0Z`} fill="#fff" opacity={0.25} />
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const bigger = wd(11, 'bigger'),
    everest = wd(11, 'Everest'),
    stood = wd(11, 'stood'),
    plains = wd(11, 'plains'),
    angles = wd(11, 'angles'),
    y1852 = wd(11, '1852'),
    rs = wd(11, 'Radhanath'),
    highest = wd(11, 'highest'),
    earth = wd(11, 'Earth');
  let out: any;
  if (t < wd(11, 'This') - 0.1) {
    // the tower gets smaller and smaller in front of the mountains
    const k = pr(t, L(11), wd(11, 'This') - 0.1, eio);
    const z = Math.exp(mix(Math.log(1.12), Math.log(0.12), k)),
      ys = mix(540 + (G - 620) * 1.12, 1000, k),
      xs = mix(960 + (TX - 1300) * 1.12, 980, k);
    const v: View = {cx: TX - (xs - 960) / z, cy: G - (ys - 540) / z, z, r: 0};
    out = (
      <g>
        <Place id="himalaya" v={{cx: 960, cy: 560, z: 1.05 + 0.1 * (1 - k)}} d={1} />
        <g opacity={1 - pr(t, L(11), bigger)}>
          <Place id="square" v={{cx: 960 + (1300 - 960) * 0.22, cy: 540 + 80 * 0.22, z: 1.03}} d={1} />
        </g>
        <Layer v={v}>
          <Minar t={t} x={TX} y={G} h={30 * S} clock={52} />
        </Layer>
        <Pop t={t} a={bigger - 0.3} x={960} y={200} s={110} c={TURM}>
          bigger?
        </Pop>
      </g>
    );
  } else {
    const st1: P = [360, 1030],
      st2: P = [1540, 1036];
    const pop1 = popIn(t, stood - 0.2),
      pop2 = popIn(t, plains - 0.2);
    const line = pr(t, angles - 0.5, angles + 0.2, eio);
    const v = fly(t, [[wd(11, 'This') - 0.1, 960, 560, 1.05], [everest, 960, 380, 1.3], [stood, 960, 640, 1.1], [angles + 0.4, 960, 560, 1.04], [y1852, 960, 760, 1.2], [rs + 0.6, 960, 800, 1.32], [highest - 0.3, 960, 560, 1.12], [earth, 960, 380, 1.3], [LE(11) + 0.6, 960, 370, 1.32]]);
    const vv = inPic(v);
    const tel = (p: P): P => [p[0], p[1] - 170 * 0.9];
    const ang = (p: P) => Math.atan2(tel(p)[1] - PEAK[1], Math.abs(PEAK[0] - p[0])) / D2R;
    out = (
      <g>
        <Layer v={vv}>
          <Painting id="himalaya" />
          {line > 0 &&
            [st1, st2].map((p, i) => (
              <g key={i}>
                <Ray a={tel(p)} b={PEAK} p={line} />
                <AngleArc c={tel(p)} r={110} a0={i ? 180 + ang(p) : -ang(p)} a1={i ? 180 : 0} w={4} o={0.7 * line} />
              </g>
            ))}
          <g transform={`translate(${st1[0]} ${st1[1]}) scale(${pop1})`}>
            <Theodolite x={0} y={0} s={0.9} a={-ang(st1) * 0.3} />
          </g>
          <g transform={`translate(${st2[0]} ${st2[1]}) scale(${-pop2} ${pop2})`}>
            <Theodolite x={0} y={0} s={0.9} a={-ang(st2) * 0.3} />
          </g>
          {line >= 1 && <Glow x={PEAK[0]} y={PEAK[1]} r={90 + 10 * sn(t, 0.6)} c="#fff6c0" o={0.9} />}
          {t > highest && <Rays x={PEAK[0]} y={PEAK[1]} c="#fff2b0" o={0.2 * pr(t, highest, highest + 0.5)} r={900} a={t * 6} />}
          {t > y1852 - 0.3 && <Plate x={960} y={1110} s={popIn(t, y1852 - 0.3) * 0.95} t={t} />}
        </Layer>
        <Point t={t} a={everest - 0.1} b={stood} x={proj(vv, ...PEAK)[0]} y={proj(vv, ...PEAK)[1]} dx={300} dy={40} s={50}>
          Everest
        </Point>
        <Card t={t} a={stood + 0.4} b={y1852 - 0.3} x={1660} y={1010} s={30}>
          not to scale
        </Card>
        <Pop t={t} a={highest} x={960} y={150} s={100} c={TURM}>
          highest on Earth
        </Pop>
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {out}
    </g>
  );
};

/* the square at golden evening, the same tower in the same place */
const Evening: React.FC<{t: number; v: View; clock: number; lamps?: number; locked?: number; children?: any; front?: any}> = ({t, v, clock, lamps = 0.6, locked = 1, children, front}) => {
  const skyO = cl((380 - v.cy) / 160);
  return (
    <g>
      <Layer v={v}>
        <Painting id="evening" />
        {/* the little lamps of the painting twinkle */}
        {[[140, 865], [215, 905], [330, 990], [435, 1010], [900, 860], [960, 935], [1530, 905], [1600, 950], [1720, 1000], [1780, 1030]].map(([x, y], i) => (
          <Glow key={i} x={x} y={y} r={30 + 6 * sn(t, 1.3, i * 0.21)} c="#ffd98a" o={0.7} />
        ))}
      </Layer>
      <SkyAbove v={v} o={skyO} warm={1} />
      <Layer v={v}>
        <Minar t={t} x={SQ.x} y={SQ.y} h={SQ.h} clock={clock} lamps={lamps} locked={locked} />
        {children}
      </Layer>
      <rect width={1920} height={1080} fill="#ffd9a0" opacity={0.16} style={{mixBlendMode: 'screen'}} />
      {front}
      <Motes t={t} n={24} c="#ffe2a0" o={0.55} r={3.2} />
    </g>
  );
};

/* 12  Snip. Thirty metres of marigolds. And at ten to six, a man arrives with the key. He is very sorry. He carries the flowers up. The whole square looks at the bottom of the string. */
const S12: React.FC<T> = ({t}) => {
  const snip = wd(12, 'Snip'),
    thirty = wd(12, 'Thirty'),
    and_ = wd(12, 'And') - 0.2,
    arrives = wd(12, 'arrives'),
    key = wd(12, 'key'),
    sorry = wd(12, 'sorry'),
    carries = wd(12, 'carries') - 0.15,
    up = wd(12, 'up'),
    whole = wd(12, 'The', 3) - 0.1,
    bottom = wd(12, 'bottom');
  let out: any;
  if (t < and_) {
    const mx = 1360,
      my = 1075,
      gh = 860;
    const palm = at('man_cut', mx, my, gh, 236, 585),
      jaw = at('man_cut', mx, my, gh, 128, 232);
    const cut = t > snip;
    const fall = pr(t, snip, snip + 0.9, ei);
    const heap = t > thirty - 0.15;
    const v = knock(fly(t, [[L(12) - 0.4, jaw[0] + 60, jaw[1] + 60, 1.4], [snip, jaw[0] + 40, jaw[1] + 50, 1.58], [snip + 0.5, 1000, 520, 1.2], [and_, 1040, 540, 1.15]]), t, snip, 22);
    const vv = inPic(v);
    out = (
      <g>
        <Layer v={vv}>
          <Painting id="market" />
          {!heap && (
            <g>
              {/* the part that is cut off falls away; the 30 m stays */}
              <g transform={`translate(${-fall * 40} ${fall * 420}) rotate(${-fall * 12} ${jaw[0]} ${jaw[1]})`}>
                <Garland pts={[[-120, 760], [300, 600], [700, 420], [jaw[0] - 20, jaw[1] + 4]]} r={17} />
              </g>
              <Garland pts={[[jaw[0] + (cut ? 18 : -20), jaw[1] + 4], [jaw[0] + 60, jaw[1] + 160], palm]} r={17} seed={1} />
              <Shade x={mx + 40} y={my} w={220} />
              <Man t={t} id="man_cut" x={mx} y={my} gh={gh} lx={-0.9} ly={-0.6} shut={cut && t < snip + 0.3 ? 1 : 0} />
              {cut && <Poof t={t} a={snip} x={jaw[0]} y={jaw[1]} r={90} c="#ffe08a" n={10} />}
              {cut && [...Array(12)].map((_, i) => {
                const q = cl((t - snip) / 1.4),
                  g = rnd(i) * Math.PI * 2;
                return q < 1 ? <ellipse key={i} cx={jaw[0] + Math.cos(g) * 220 * q} cy={jaw[1] + Math.sin(g) * 160 * q + 300 * q * q} rx={9} ry={5} fill={i % 2 ? MARI : TURM} stroke={INK} strokeWidth={1.5} /> : null;
              })}
              {cut && <Sparks t={t} n={8} x={jaw[0] - 120} y={jaw[1] - 120} w={240} h={240} r={26} />}
            </g>
          )}
          {heap && (
            <g>
              <Shade x={1080} y={1075} w={220} />
              <Man t={t} id="man_wait" x={1080} y={1078} gh={800} lx={0.6} ly={0} a={sn(t, 2.6) * 1} />
            </g>
          )}
        </Layer>
        <Pop t={t} a={snip} b={thirty - 0.2} x={700} y={240} s={170} c={MARI} r={-6}>
          SNIP!
        </Pop>
        <Badge t={t} a={thirty} x={1500} y={300} s={1.3} ring>
          30 m
        </Badge>
      </g>
    );
  } else if (t < carries) {
    // ten to six: a man with the key
    const walk = pr(t, and_ + 0.2, arrives + 0.9, eio);
    const mx = mix(2150, 1290, walk),
      bob = walk > 0 && walk < 1 ? Math.abs(Math.sin(t * 9)) * 14 : 0;
    const bow = t > sorry - 0.3 ? Math.sin(pr(t, sorry - 0.3, sorry + 0.8) * Math.PI) : 0;
    const open = pr(t, sorry + 0.6, sorry + 0.9, back);
    const v = fly(t, [[and_, 960, 400, 1.32], [wd(12, 'six'), 960, 410, 1.36], [arrives, 1080, 640, 1.12], [key, 1150, 660, 1.2], [carries, 1120, 640, 1.22]]);
    const vv = inPic(v);
    const hand = at('man_wait', mx, 1078 - bob, 780, 500, 630);
    out = (
      <g>
        <Evening t={t} v={vv} clock={110} locked={0}>
          <Padlock x={SQ.x} y={SQ.y - 2.05 * SQT.k} s={SQT.k * 0.022} t={t} open={open} jig={t > sorry + 0.5 && t < sorry + 0.9 ? 1 : 0} />
          <Shade x={640} y={1074} w={160} />
          <Kid t={t} id="zara_stand" x={640} y={1078} gh={700} mood={t > key ? 'sly' : 'worry'} lx={0.8} ly={t > arrives ? 0.2 : -0.9} a={sn(t, 3) * 0.8} />
          <Shade x={mx} y={1074} w={190} />
          <g transform={`translate(0 ${bow * 30}) rotate(${-bow * 4} ${mx} 1078)`}>
            <Man t={t} id="man_wait" x={mx} y={1078 - bob} gh={780} lx={-0.6} ly={0.3} shut={bow > 0.3 ? 1 : 0} />
            {t > key - 0.2 && (
              <g>
                <Key x={hand[0]} y={hand[1]} s={1.3 * popIn(t, key - 0.2)} a={Math.sin((t - key) * 12) * 18 * Math.exp(-(t - key) * 1.5)} />
                <Sparks t={t} n={5} x={hand[0] - 70} y={hand[1] - 40} w={140} h={160} r={20} />
              </g>
            )}
            {bow > 0.2 && [0, 1].map((i) => sweat(t, mx + 120 + i * 30, 1078 - 780 * 0.86, 10, i))}
          </g>
        </Evening>
        <Card t={t} a={wd(12, 'ten') - 0.1} b={arrives} x={1340} y={300} s={56} r={-3}>
          5:50
        </Card>
        <Pop t={t} a={sorry} b={carries} x={1500} y={240} s={90} c="#ffd0c8">
          so sorry!
        </Pop>
      </g>
    );
  } else if (t < whole) {
    // he carries the flowers up: we see them pass each window
    const v0 = fly(t, [[carries, 960, 720, 1.25], [up + 0.25, 920, -420, 1.25], [whole, 900, -500, 1.28]]);
    const v = v0.cy < 380 ? v0 : inPic(v0);
    const climb = pr(t, carries, up + 0.25, (x) => x) * 28;
    const wins = [5.3, 10, 15.4, 21.2];
    out = (
      <g>
        <Evening t={t} v={v} clock={112} locked={0}>
          {wins.map((h, i) =>
            Math.abs(climb - h - 0.6) < 1.6 ? (
              <g key={i}>
                <Glow x={SQ.x} y={SQ.y - (h + 0.7) * SQT.k} r={60} c="#ffb43a" o={1} />
                {[[-8, 0], [8, 6], [0, -10], [-4, 14]].map(([dx, dy], j) => (
                  <Bloom3 key={j} x={SQ.x + dx} y={SQ.y - (h + 0.7) * SQT.k + dy} r={11} />
                ))}
              </g>
            ) : null,
          )}
          {climb > 26 && <Man t={t} id="man_wait" x={SQ.x + 1.35 * SQT.k} y={SQ.y - 25.35 * SQT.k} gh={1.7 * SQT.k * 1.05} lx={-0.6} ly={0.4} />}
        </Evening>
        <Pop t={t} a={carries + 0.2} x={1400} y={300} s={90} c={TURM}>
          up, up, up
        </Pop>
      </g>
    );
  } else {
    // the whole square looks up
    const v = fly(t, [[whole, 960, 560, 1.1], [whole + 0.4, 960, 540, 1.1], [bottom - 0.4, 900, -420, 1.25], [LE(12) + 0.6, 890, -460, 1.28]]);
    const vv = v.cy < 380 ? v : inPic(v);
    const sink = cl((560 - v.cy) / 900) * 700;
    out = (
      <g>
        <Evening
          t={t}
          v={vv}
          clock={114}
          locked={0}
          front={
            <g transform={`translate(0 ${sink})`}>
              <Crowd t={t} y={1010} n={13} s={1.5} phones={0.6} lamp={1} seed={2} />
              <Crowd t={t} y={1100} n={9} s={1.9} phones={0.4} lamp={1} seed={7} />
            </g>
          }
        >
          <Man t={t} id="man_wait" x={SQ.x + 1.35 * SQT.k} y={SQ.y - 25.35 * SQT.k} gh={1.7 * SQT.k * 1.05} lx={-0.6} ly={0.4} />
          <Garland pts={hang(SQT.top[0], SQT.top[1] + 2, 60, 0, 4)} r={13} />
        </Evening>
        <Point t={t} a={bottom - 0.2} x={proj(vv, SQT.top[0], SQT.top[1] + 64)[0]} y={proj(vv, SQT.top[0], SQT.top[1] + 64)[1]} dx={-260} dy={60} s={44}>
          the bottom
        </Point>
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {out}
    </g>
  );
};
const Bloom3: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => <circle cx={x} cy={y} r={r} fill="url(#pMariO)" stroke={INK} strokeWidth={2} />;
const sweat = (t: number, x: number, y: number, r: number, i: number) => {
  const p = (t * 0.9 + i * 0.4) % 1;
  return <path key={i} transform={`translate(${x} ${y + p * 50}) scale(${r * Math.min(1, p * 5)})`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#bfe6ff" opacity={p > 0.75 ? (1 - p) * 4 : 1} />;
};

/* 13  But is it long enough? Down it comes. Down. Down. It swings, very slightly. And it stops, one finger above the ground. */
const S13: React.FC<T> = ({t}) => {
  const enough = wd(13, 'enough'),
    downA = wd(13, 'Down'),
    d2 = wd(13, 'Down', 2),
    d3 = wd(13, 'Down', 3),
    swings = wd(13, 'swings'),
    andW = wd(13, 'And') - 0.2,
    stops = wd(13, 'stops'),
    finger = wd(13, 'finger'),
    ground = wd(13, 'ground');
  const [hx, hy] = SQT.top;
  const gap = 1; // px at this scale: about a finger
  let out: any;
  if (t < swings - 0.1) {
    const q = kf(t, [[downA - 0.1, 0], [d2, 0.4], [d3, 0.78], [swings - 0.1, 0.99]], (x) => x * (2 - x));
    const tipY = mix(hy, SQ.y - gap, q);
    const v0: View = t < downA ? fly(t, [[L(13) - 0.4, hx + 40, hy + 120, 1.45], [enough, hx + 30, hy + 140, 1.5], [downA, hx + 30, hy + 160, 1.5]]) : {cx: hx + 60, cy: Math.min(tipY + 120, 560), z: 1.4, r: 0};
    const v = v0.cy < 380 ? v0 : inPic(v0);
    const drum = t > enough && t < downA ? Math.sin(t * 60) * 1.5 : 0;
    out = (
      <g transform={`translate(${drum} 0)`}>
        <Evening t={t} v={v} clock={116} locked={0}>
          <Man t={t} id="man_wait" x={SQ.x + 1.35 * SQT.k} y={SQ.y - 25.35 * SQT.k} gh={1.7 * SQT.k * 1.05} lx={-0.8} ly={0.8} />
          {[[70, 19.85, 1], [-80, 13.85, 2], [60, 7.85, 3]].map(([dx, h, sd]) => {
            const by = SQ.y - h * SQT.k,
              gone = tipY > by - 40;
            const fq = gone ? cl((t - (downA + (sd as number) * 0.5)) * 1.2) : 0;
            return <Pigeon key={sd} t={t} x={SQ.x + (dx as number) + fq * 500 * Math.sign(dx as number)} y={by - fq * 300} s={1.1} fly={gone ? 1 : 0} flip={(dx as number) < 0} seed={sd as number} />;
          })}
          <Garland pts={hang(hx, hy + 2, tipY - hy, 0, 40)} r={14} />
        </Evening>
        <Pop t={t} a={enough - 0.5} b={downA} x={1350} y={260} s={100} c={TURM}>
          long enough?
        </Pop>
        <Pop t={t} a={downA} b={d2 - 0.05} x={1450} y={540} s={110} c="#fff">
          down
        </Pop>
        <Pop t={t} a={d2} b={d3 - 0.05} x={1450} y={540} s={110} c="#fff">
          down
        </Pop>
        <Pop t={t} a={d3} b={swings - 0.1} x={1450} y={540} s={110} c="#fff">
          down
        </Pop>
      </g>
    );
  } else if (t < andW) {
    const sway = Math.sin((t - swings) * 2.6) * 14 * Math.exp(-(t - swings) * 0.5);
    const v = inPic(fly(t, [[swings - 0.1, 960, 300, 1.04], [andW, 960, 340, 1.08]]));
    out = (
      <g>
        <Evening t={t} v={v} clock={117} locked={0} front={<Crowd t={t} y={1060} n={12} s={1.6} phones={0.5} lamp={1} seed={4} />}>
          <Garland pts={hang(hx, hy + 2, SQ.y - gap - hy, sway, 40)} r={14} />
          <Man t={t} id="man_wait" x={SQ.x + 1.35 * SQT.k} y={SQ.y - 25.35 * SQT.k} gh={1.7 * SQT.k * 1.05} lx={-0.8} ly={0.8} />
        </Evening>
        <Card t={t} a={swings} x={1450} y={260} s={52}>
          very slightly...
        </Card>
      </g>
    );
  } else {
    // down at the stones: one finger above the ground
    const GY = 1010,
      gx = 1010,
      R = 24,
      gapPx = 16;
    const land = pr(t, andW, stops + 0.1, eo);
    const tip = mix(GY - 420, GY - gapPx - R, land) + (t > stops ? Math.sin((t - stops) * 9) * 3 * Math.exp(-(t - stops) * 3) : 0);
    const v = fly(t, [[andW, 980, 820, 1.4], [finger, 1000, 900, 1.55], [ground + 0.3, 1004, 910, 1.6], [LE(13) + 0.6, 1004, 912, 1.6]]);
    const vv = inPic(v);
    const petal = pr(t, ground - 0.2, ground + 0.9, (x) => x);
    out = (
      <g>
        <Layer v={vv}>
          <Painting id="evening" />
          <Garland pts={[[gx, -300], [gx, tip]]} r={R} />
          {t > stops && (
            <g opacity={pr(t, stops, stops + 0.3)}>
              <path d={`M${gx + R + 14} ${tip + R}v${GY - tip - R}`} stroke={NAVY} strokeWidth={3} />
              <path d={`M${gx + R + 7} ${tip + R}h14M${gx + R + 7} ${GY}h14`} stroke={NAVY} strokeWidth={3} />
            </g>
          )}
          {petal > 0 && petal < 1 && <ellipse cx={gx + Math.sin(petal * 6) * 10} cy={mix(tip + R, GY - 3, petal)} rx={6} ry={4} fill={MARI} stroke={INK} strokeWidth={1.4} />}
          {petal >= 1 && <ellipse cx={gx} cy={GY - 3} rx={7} ry={3} fill={MARI} stroke={INK} strokeWidth={1.4} />}
          <Writer t={t} x={gx - 175} y={GY + 6} gh={430} look={0.6} joy={t > ground + 0.5} />
        </Layer>
        <rect width={1920} height={1080} fill="#ffd9a0" opacity={0.16} style={{mixBlendMode: 'screen'}} />
        <Motes t={t} n={24} c="#ffe2a0" o={0.55} r={3.2} />
        <Card t={t} a={finger} x={proj(vv, gx + 200, GY - 110)[0]} y={proj(vv, gx + 200, GY - 110)[1]} s={48}>
          one finger
        </Card>
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {out}
    </g>
  );
};

/* 14  Everybody cheers. Zara takes a small bow. And then she unsticks the straw, and puts it back in her juice. */
const S14: React.FC<T> = ({t}) => {
  const cheers = wd(14, 'cheers'),
    zara = wd(14, 'Zara') - 0.15,
    bowW = wd(14, 'bow'),
    then = wd(14, 'then') - 0.3,
    unsticks = wd(14, 'unsticks'),
    puts = wd(14, 'puts'),
    juice = wd(14, 'juice'),
    end = LE(14);
  const [hx, hy] = SQT.top;
  let out: any;
  if (t < then) {
    const v = inPic(fly(t, [[L(14) - 0.4, 960, 360, 1.05], [zara, 960, 420, 1.06], [zara + 0.3, 820, 640, 1.25], [then, 800, 660, 1.3]]));
    const bow = Math.sin(pr(t, bowW - 0.3, bowW + 0.6) * Math.PI);
    const ring = t > L(14) ? Math.max(0, Math.sin((t - L(14)) * 8)) * Math.exp(-(t - L(14)) * 0.8) : 0;
    out = (
      <g>
        <Evening
          t={t}
          v={v}
          clock={120}
          lamps={1}
          locked={0}
          front={
            <g>
              {t > zara && (
                <g transform={`translate(0 ${bow * 46}) rotate(${-bow * 6} 800 1090) translate(800 1090) scale(1 ${1 - bow * 0.06}) translate(-800 -1090)`}>
                  <Kid t={t} id="zara_stand" x={800} y={1090} gh={720} mood={t > bowW + 0.3 ? 'laugh' : 'happy2'} lx={0} ly={bow * 0.9} a={0} shut={bow > 0.5 ? 1 : 0} />
                </g>
              )}
              <Crowd t={t} y={1060} n={12} s={1.6} cheer={1} seed={4} />
            </g>
          }
        >
          <Garland pts={hang(hx, hy + 2, SQ.y - 1 - hy, Math.sin(t * 1.3) * 4, 40)} r={14} />
          <Man t={t} id="man_wait" x={SQ.x + 1.35 * SQT.k} y={SQ.y - 25.35 * SQT.k} gh={1.7 * SQT.k * 1.05} lx={0} ly={0.8} />
          {ring > 0 && <circle cx={SQ.x} cy={SQ.y - 9.6 * SQT.k} r={SQT.k * (1 + ring)} fill="none" stroke={TURM} strokeWidth={8 * ring} />}
        </Evening>
        <Confetti t={t} a={cheers - 0.3} x={960} y={300} n={80} v={1500} life={3.5} />
        <Petals t={t} a={cheers - 0.5} n={30} />
        <Card t={t} a={L(14)} b={zara + 0.3} x={1400} y={250} s={64} r={-3}>
          6:00
        </Card>
      </g>
    );
  } else if (t < puts - 0.1) {
    // the straw comes off the protractor
    const peel = pr(t, unsticks - 0.2, unsticks + 0.4, eio),
      lift = pr(t, unsticks + 0.3, puts - 0.1, eio);
    out = (
      <g>
        <Place id="evening" v={{cx: 960, cy: 520, z: 1.3}} d={1} />
        <rect width={1920} height={1080} fill="#fff4e0" opacity={0.3} />
        <Motes t={t} n={30} c="#ffe2a0" o={0.7} r={4} />
        <g transform={`translate(960 600) rotate(${-10 + sn(t, 3) * 1.5})`}>
          <g transform={`translate(${lift * 300} ${-lift * 500}) rotate(${lift * 30})`}>
            <rect x={-460} y={-16} width={920} height={32} rx={14} fill="#fbe6a0" stroke={INK} strokeWidth={5} />
            {[-380, -200, -20, 160, 340].map((u) => (
              <rect key={u} x={u} y={-14} width={34} height={28} fill="#f6a23a" opacity={0.85} />
            ))}
          </g>
          <g transform={`translate(0 ${lift * 40})`}>
            <Clino t={t} x={0} y={16} r={250} ang={10} tilt={0} gravity={-10} thread={1} tape={1 - peel} nums reading={false} />
          </g>
          {/* the tape curls away */}
          {peel > 0 &&
            [-0.62, 0.62].map((u, i) => (
              <path key={i} d={`M${u * 250 - 30} ${-80 - peel * 120}q30 ${-40 * peel} 60 0`} stroke="#fffef4" strokeWidth={22} fill="none" opacity={1 - lift} strokeLinecap="round" />
            ))}
        </g>
      </g>
    );
  } else {
    // back in her juice; then the last picture
    const drop = pr(t, puts - 0.1, juice + 0.05, ei),
      wide = pr(t, juice + 0.5, juice + 1.6, eio);
    const v = fly(t, [[puts, 960, 540, 1.0], [end + 6, 970, 540, 1.04]]);
    const rec = end + 1.4;
    out = (
      <g>
        {wide < 1 && (
          <g opacity={1 - wide}>
            <Place id="evening" v={{cx: 960, cy: 600, z: 1.45}} d={1} />
            <rect width={1920} height={1080} fill="#fff4e0" opacity={0.22} />
            <Glass t={t} x={960} y={1010} s={4.2} straw={1 - drop} tower />
            {t > juice && <Poof t={t} a={juice} x={1010} y={1010 - 150 * 4.2 * 0.22} r={160} c="#ffe08a" />}
          </g>
        )}
        {wide > 0 && (
          <g opacity={wide}>
            <Layer v={v}>
              <Painting id="evening" />
              <Minar t={t} x={SQ.x} y={SQ.y} h={SQ.h} clock={121} lamps={1} locked={0} />
              <Garland pts={hang(hx, hy + 2, SQ.y - 1 - hy, Math.sin(t * 1.1) * 4, 40)} r={14} />
              {[[140, 865], [330, 990], [900, 860], [1530, 905], [1720, 1000]].map(([x, y], i) => (
                <Glow key={i} x={x} y={y} r={30 + 6 * sn(t, 1.3, i * 0.21)} c="#ffd98a" o={0.7} />
              ))}
              <Shade x={520} y={1074} w={160} />
              <Kid t={t} id="zara_sip" x={520} y={1078} gh={760} mood="calm" lx={0.5} ly={-0.4} a={sn(t, 3.4) * 1} />
            </Layer>
            <Petals t={t} a={juice} n={24} v={70} />
            <Motes t={t} n={30} c="#ffe2a0" o={0.6} r={3.4} />
          </g>
        )}
        <EndCard t={t} a={rec} rows={['Line of sight: from your eye to the top', 'Angle of elevation: up from the level', 'At 45°, height above eye = distance', 'tan = side facing ÷ side along', 'Then add the height of your eye']} />
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {out}
    </g>
  );
};
/** the last card: what to remember, on the right, so the evening stays alive beside it */
const EndCard: React.FC<{t: number; a: number; rows: string[]}> = ({t, a, rows}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.6, eo);
  return (
    <g opacity={p} transform={`translate(${(1 - p) * 60} 0)`}>
      <rect x={968} y={168} width={880} height={740} rx={34} fill="#5a3a6a" opacity={0.16} />
      <rect x={960} y={160} width={880} height={740} rx={34} fill="#fffaf0" stroke={NAVY} strokeWidth={5} />
      <rect x={960} y={160} width={880} height={110} rx={34} fill={TURM} />
      <rect x={960} y={236} width={880} height={34} fill={TURM} />
      <text x={1400} y={238} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill={NAVY}>
        REMEMBER
      </text>
      {rows.map((r, i) => {
        const q = pr(t, a + 0.5 + i * 0.4, a + 0.9 + i * 0.4, eo);
        return (
          <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
            <circle cx={1022} cy={340 + i * 124} r={28} fill="url(#pMariO)" stroke={INK} strokeWidth={3} />
            <text x={1022} y={353 + i * 124} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={NAVY}>
              {i + 1}
            </text>
            <text x={1072} y={353 + i * 124} fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={NAVY}>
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
  {C: S1, k: 'dis'},
  {C: S2, from: [TURM, 960, 540]},
  {C: S3, k: 'zoom'},
  {C: S4, from: ['#ffe46a', 1200, 300]},
  {C: S5, k: 'dis'},
  {C: S6, k: 'dis'},
  {C: S7, from: [MARI, 300, 600]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#fffdf6', 470, 900]},
  {C: S10, k: 'dis'},
  {C: S11, k: 'zoom'},
  {C: S12, from: [MARI, 1200, 300]},
  {C: S13, k: 'dis'},
  {C: S14, k: 'dis'},
];
