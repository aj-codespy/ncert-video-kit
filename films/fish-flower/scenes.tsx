// "How Does a Fish Grow a Flower?"  One scene per line of script.txt.
import React from 'react';
import {
  Clouds,
  Pic,
  fontFamily,
  Confetti,
  GOLD,
  Glow,
  L,
  LE,
  Layer,
  Motes,
  Place,
  Point,
  Poof,
  Pop,
  Roll,
  Sparks,
  Tag,
  Txt,
  back,
  cl,
  ei,
  eio,
  eo,
  fly,
  kf,
  knock,
  mix,
  pr,
  proj,
  rnd,
  sn,
  wd,
  type Scene,
  type View,
} from '@kit';
import {
  Badge,
  Beams,
  Bee,
  Bubble,
  Bubbles,
  Bush,
  Butterfly,
  Dragonfly,
  Fish,
  Fly,
  Golden,
  Her,
  Iris,
  Larva,
  MoreLess,
  Paint,
  Pollen,
  RED,
  Ripples,
  Seed,
  Splash,
  Stake,
  Surface,
  Thread,
  Weeds,
  Whip,
  popIn,
  type FishMood,
  type Who,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* ---------- the garden: both ponds share one layout (painting coordinates) ---------- */
const POND = {x: 965, y: 877, rx: 680, ry: 102};
/** fish moving under the surface of the full pond, seen from above as golden shapes */
const PondFish: React.FC<{t: number; o?: number; skip?: number}> = ({t, o = 0.55, skip = -1}) => (
  <g opacity={o}>
    <clipPath id="pondclip">
      <ellipse cx={POND.x} cy={POND.y} rx={POND.rx - 30} ry={POND.ry - 12} />
    </clipPath>
    <g clipPath="url(#pondclip)">
      {[0, 1, 2].map((i) =>
        i === skip ? null : (
          <g key={i} transform={`translate(${POND.x + Math.cos(t * 0.35 + i * 2.1) * (420 - i * 90)} ${POND.y + 10 + Math.sin(t * 0.35 + i * 2.1) * 50}) scale(1 0.55)`}>
            <Fish t={t} id={'pf' + i} x={0} y={0} w={150 - i * 20} flip={Math.sin(t * 0.35 + i * 2.1 + Math.PI / 2) > 0} o={0.9} />
          </g>
        ),
      )}
    </g>
  </g>
);
/** a sparkle on the water */
const Glints: React.FC<{t: number; n?: number}> = ({t, n = 10}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const x = POND.x + (rnd(i) - 0.5) * POND.rx * 1.6,
        y = POND.y + (rnd(i * 3) - 0.5) * POND.ry * 1.4,
        o = Math.max(0, sn(t, 1.3 + rnd(i), rnd(i * 5)));
      return <path key={i} d={`M${x} ${y - 14}L${x + 4} ${y}L${x} ${y + 14}L${x - 4} ${y}ZM${x - 14} ${y}L${x} ${y + 4}L${x + 14} ${y}L${x} ${y - 4}Z`} fill="#fff" opacity={o * 0.9} />;
    })}
  </g>
);
/** a garden shot: painting, fish, glints, air */
const Garden: React.FC<{
  t: number;
  v: View;
  bare?: boolean;
  fish?: number;
  children?: any;
  front?: any;
  d?: number;
}> = ({t, v, bare, fish = 0.55, children, front, d = 1}) => (
  <g>
    <Place id={bare ? 'pondbare' : 'pondfull'} v={v} d={d}>
      <Clouds t={t} y={110} n={3} c="#ffffff" o={0.35} v={10} />
      {!bare && fish > 0 && <PondFish t={t} o={fish} />}
      <Glints t={t} />
      {children}
    </Place>
    <Motes t={t} n={22} c="#fff3c0" o={0.55} r={3.5} />
    {front}
  </g>
);
/** the place under the water */
const Under: React.FC<{
  t: number;
  v: View;
  children?: any;
  front?: any;
  tint?: number;
}> = ({t, v, children, front, tint = 0}) => (
  <g>
    <Place id="underwater" v={v} d={1}>
      <Beams t={t} n={5} o={0.8} x0={300} x1={1500} />
      <Bubbles t={t} n={14} x0={100} x1={1800} y0={60} y1={1000} seed={3} r={8} />
      {children}
    </Place>
    {tint > 0 && <rect width={1920} height={1080} fill="#1f6a7a" opacity={tint} />}
    <Motes t={t} n={26} c="#e8ffff" o={0.4} r={3} vx={4} vy={-20} seed={2} />
    {front}
  </g>
);
/** the meadow at insect height */
const Meadow: React.FC<{
  t: number;
  v: View;
  children?: any;
  roll?: number;
}> = ({t, v, children, roll}) => (
  <g>
    {roll === undefined ? <Place id="meadow" v={v} d={1} /> : <Roll id="meadow" x={roll} v={v} d={0.5} />}
    <Clouds t={t} y={200} n={3} c="#ffffff" o={0.3} v={16} />
    <Motes t={t} n={30} c="#fff6b0" o={0.75} r={4} vx={30} seed={5} />
    <Layer v={v}>{children}</Layer>
  </g>
);
/** where a fish's mouth is */
const mouth = (x: number, y: number, w: number, a = 0, flip = false): [number, number] => {
  const k = w / 1156,
    dx = (flip ? -1 : 1) * 526 * k,
    dy = 37 * k,
    g = (a * Math.PI) / 180;
  return [x + dx * Math.cos(g) - dy * Math.sin(g), y + dx * Math.sin(g) + dy * Math.cos(g)];
};

/* 0  Two ponds. Around this one, flowers everywhere. Around that one, hardly any. ... This pond has fish. */
const S0: React.FC<T> = ({t}) => {
  const w1 = wd(0, 'that') - 0.3,
    w2 = wd(0, 'and') - 0.15,
    hop = wd(0, 'fish') - 0.25;
  if (t < w1 + 0.18) {
    const v = fly(t, [
      [0, 330, 960, 2.6],
      [wd(0, 'this') + 0.2, 700, 760, 1.5],
      [wd(0, 'everywhere') + 0.2, 960, 600, 1.08],
      [w1 + 0.3, 1060, 590, 1.12],
    ]);
    const bp = pr(t, 0, w1, lin),
      bx = mix(150, 2200, bp),
      by = 760 - Math.sin(bp * Math.PI) * 420 + sn(t, 0.9) * 30;
    return (
      <g>
        <Paint />
        <g transform={`translate(${-pr(t, w1 - 0.12, w1 + 0.18, ei) * 2200} 0)`}>
          <Garden t={t} v={v}>
            <Stake t={t} x={250} y={800} s={1.1} text="1" p={popIn(t, wd(0, 'this'))} />
          </Garden>
          <Bee t={t} x={bx} y={by} w={300} a={-8} seed={1} />
          <Layer v={{...v, cx: v.cx * 1.4 - 380}} d={1.5}>
            <Bush t={t} id="s0f1" x={1800} y={1220} w={900} bloom={1} />
          </Layer>
        </g>
        <Whip t={t} a={w1 - 0.15} />
      </g>
    );
  }
  if (t < w2 + 0.18) {
    const v = fly(t, [
      [w1, 960, 600, 1.2],
      [w2 + 0.4, 880, 640, 1.3],
    ]);
    const turn = wd(0, 'hardly') - 0.1,
      bx = t < turn ? mix(2100, 1080, pr(t, w1, turn, eo)) : mix(1080, 2200, pr(t, turn + 0.35, w2 + 0.3, ei)),
      by = 520 + sn(t, 0.8) * 20;
    return (
      <g>
        <Paint />
        <g transform={`translate(${2200 * (1 - pr(t, w1 - 0.12, w1 + 0.18, eo)) - pr(t, w2 - 0.12, w2 + 0.18, ei) * 2200} 0)`}>
          <Garden t={t} v={v} bare>
            <Stake t={t} x={250} y={800} s={1.1} text="2" p={popIn(t, w1 + 0.2)} />
            <Bee t={t} x={bx} y={by} w={230} flip={t < turn + 0.25} seed={2} />
            {t > turn && t < turn + 0.6 && (
              <Txt x={bx} y={by - 150} s={90} c="#ff5a4a">
                ?
              </Txt>
            )}
          </Garden>
        </g>
        <Whip t={t} a={w1 - 0.15} />
        <Whip t={t} a={w2 - 0.15} />
      </g>
    );
  }
  // only one clue: the naturalist spies; the fish leaps
  const v = knock(
    fly(t, [
      [w2, 900, 600, 1.15],
      [wd(0, 'clue'), 960, 640, 1.25],
      [hop, 990, 720, 1.4],
      [LE(0) + 1, 1000, 700, 1.45],
    ]),
    t,
    hop + 1.0,
    8,
  );
  const p = pr(t, hop, hop + 1.0, lin),
    fx = mix(820, 1120, p),
    fy = 880 - Math.sin(p * Math.PI) * 330,
    fa = mix(-55, 55, p);
  return (
    <g>
      <Paint />
      <g transform={`translate(${2200 * (1 - pr(t, w2 - 0.12, w2 + 0.18, eo))} 0)`}>
        <Garden t={t} v={v}>
          <Stake t={t} x={250} y={800} s={1.1} text="1" />
          <Ripples t={t} a={hop} x={820} y={880} r={200} />
          <Ripples t={t} a={hop + 1} x={1120} y={880} r={240} />
          {t > hop && t < hop + 1.02 && <Fish t={t} id="leap" x={fx} y={fy} w={230} a={fa} mood="happy" />}
          <Splash t={t} a={hop} x={820} y={880} s={0.8} seed={1} />
          <Splash t={t} a={hop + 1} x={1120} y={880} s={1} seed={4} />
        </Garden>
        <Her t={t} id="spy" x={1700} y={1240} gh={1100} flip mood={t > hop + 0.2 ? 'shock' : 'calm'} a={-4} />
      </g>
      <Pop t={t} a={wd(0, 'clue')} b={hop} x={760} y={200} s={100} c="#fff3c0" edge="#7a3a10">
        ONE CLUE
      </Pop>
      <Pop t={t} a={hop + 0.25} x={760} y={200} s={130} c="#ffb04a" edge="#7a2a10" r={-4}>
        FISH!
      </Pop>
      <Whip t={t} a={w2 - 0.15} />
    </g>
  );
};

/* 1  But a fish cannot plant a seed. It cannot even leave the water. So how does a fish grow a flower? */
const S1: React.FC<T> = ({t}) => {
  const plant = wd(1, 'plant'),
    seed = wd(1, 'seed'),
    up = wd(1, 'it') - 0.2,
    bonk = wd(1, 'water') - 0.05,
    gard = wd(1, 'so') - 0.2;
  if (t < gard + 0.4) {
    const v = knock(
      fly(t, [
        [L(1) - 0.4, 900, 600, 1.1],
        [plant, 960, 700, 1.3],
        [up, 960, 640, 1.2],
        [bonk - 0.2, 1000, 300, 1.45],
        [gard + 0.4, 1000, 280, 1.5],
      ]),
      t,
      bonk,
      12,
    );
    const fx = kf(t, [
        [L(1) - 0.4, 300],
        [plant - 0.2, 860],
        [up, 900],
        [bonk - 0.05, 960],
        [bonk + 0.6, 940],
      ]),
      fy = kf(t, [
        [L(1) - 0.4, 640],
        [plant - 0.2, 760],
        [plant + 0.3, 850],
        [up, 760],
        [bonk - 0.05, 210],
        [bonk + 0.5, 330],
      ]),
      fa = kf(t, [
        [plant - 0.3, 0],
        [plant + 0.2, 32],
        [seed + 0.2, 32],
        [up + 0.1, -10],
        [bonk - 0.25, -55],
        [bonk + 0.4, -20],
      ]),
      mood: FishMood = t > bonk ? 'shock' : t > seed + 0.15 ? 'puzzled' : 'calm';
    const [mx, my] = mouth(fx, fy, 420, fa);
    const loose = pr(t, seed, seed + 2.2, lin),
      sx = t < seed ? mx : mix(mx, mx + 120, loose),
      sy = t < seed ? my : mix(950, 80, pr(t, seed, seed + 2.6, ei));
    const dive = pr(t, gard - 0.1, gard + 0.4, ei);
    return (
      <g>
        <Paint />
        <Under t={t} v={v}>
          {t < seed + 0.05 ? (
            <Seed x={mx + 22} y={my + 6} s={1.1} />
          ) : (
            <Seed x={sx + sn(t, 0.7) * 14} y={t < seed + 0.4 ? mix(my, 950, pr(t, seed - 0.05, seed + 0.1)) : sy} s={1.1} o={1 - pr(t, seed + 2.2, seed + 2.6)} />
          )}
          <Fish t={t} id="s1f" x={fx} y={fy} w={420} a={fa} mood={mood} look={t > seed ? -0.6 : 0.4} wag={t > bonk ? 2 : 1} />
          {t > plant && t < seed + 0.4 && <Poof t={t} a={plant + 0.3} x={mx + 10} y={985} r={70} n={6} c="#e8d8b0" />}
          <Ripples t={t} a={bonk} x={1000} y={120} r={260} sq={0.2} />
          {t > bonk &&
            t < bonk + 1.4 &&
            [0, 1, 2].map((i) => {
              const g = t * 4 + (i * Math.PI * 2) / 3;
              return <Pollen key={i} x={fx + 140 + Math.cos(g) * 70} y={fy - 110 + Math.sin(g) * 22} r={11} t={t} o={1 - pr(t, bonk + 1, bonk + 1.4)} />;
            })}
        </Under>
        <Weeds t={t} xs={[60, 150, 1780, 1870]} y={1120} h={520} />
        <Pop t={t} a={seed + 0.1} b={up - 0.05} x={960} y={190} s={92} c="#fff3c0" edge="#0f4a5a">
          CAN'T PLANT
        </Pop>
        <Pop t={t} a={bonk + 0.1} b={gard} x={960} y={900} s={92} c="#fff3c0" edge="#0f4a5a">
          CAN'T LEAVE
        </Pop>
        {dive > 0 && (
          <g opacity={dive}>
            <rect width={1920} height={1080} fill="#ffffff" />
          </g>
        )}
      </g>
    );
  }
  const v = fly(t, [
    [gard, 960, 560, 1.25],
    [wd(1, 'flower'), 1000, 520, 1.08],
    [LE(1) + 1, 1010, 520, 1.1],
  ]);
  const q = wd(1, 'grow') - 0.1;
  return (
    <g>
      <Paint />
      <Garden t={t} v={v}>
        <Thread
          t={t}
          pts={[
            [760, 330],
            [990, 440],
          ]}
          draw={pr(t, q - 0.2, q + 0.4)}
          pins={false}
          sag={30}
        />
        <Thread
          t={t}
          pts={[
            [1460, 330],
            [1230, 440],
          ]}
          draw={pr(t, q, q + 0.6)}
          pins={false}
          sag={30}
        />
        <Badge t={t} who="fish" x={720} y={330} r={110} p={popIn(t, wd(1, 'fish', 2) - 0.2, 0.45)} seed={1} />
        <Badge t={t} who="flower" x={1500} y={330} r={110} p={popIn(t, wd(1, 'flower') - 0.15, 0.45)} seed={2} tint="#ffcf3a" />
        <Her t={t} id="puzzled" x={330} y={1075} gh={720} mood={t > wd(1, 'flower') ? 'worry' : 'calm'} lx={0.6} ly={-0.4} />
      </Garden>
      <Pop t={t} a={wd(1, 'flower') + 0.1} x={1110} y={400} s={190} c="#ffffff" edge={RED}>
        ?
      </Pop>
      <g opacity={1 - pr(t, gard, gard + 0.4)}>
        <rect width={1920} height={1080} fill="#ffffff" />
      </g>
    </g>
  );
};

/* 2  Follow the clues. To make seeds, these flowers need pollen from other flowers. And it comes by air, on the legs of bees, butterflies and flies. */
const S2: React.FC<T> = ({t}) => {
  const dive = wd(2, 'to') - 0.25,
    pol = wd(2, 'pollen'),
    other = wd(2, 'other'),
    air = wd(2, 'and') - 0.3;
  const BX = 1560,
    BY = 1060;
  const gv = fly(t, [
    [L(2) - 0.4, 1010, 560, 1.12],
    [wd(2, 'clues'), 1300, 760, 1.6],
    [dive + 0.4, 1500, 790, 2.8],
  ]);
  const [ix, iy] = proj(gv, 1530, 820);
  const p = pr(t, dive, dive + 0.6, ei);
  /* the meadow: pollen from the daisy to the pink flower */
  const mv = fly(t, [
    [dive, 1300, 520, 1.7],
    [dive + 1.2, 960, 540, 1.08],
    [pol, 1100, 500, 1.25],
    [other + 0.6, 600, 560, 1.3],
    [air, 560, 560, 1.4],
  ]);
  const fl = pr(t, pol + 0.2, other + 0.5, eio);
  const grains = [...Array(9)].map((_, i) => {
    const q = cl(fl * 1.3 - rnd(i) * 0.3),
      x = mix(1515 + (rnd(i * 3) - 0.5) * 70, 330 + (rnd(i * 5) - 0.5) * 70, q),
      y = mix(470 + (rnd(i * 7) - 0.5) * 50, 560 + (rnd(i * 9) - 0.5) * 50, q) - Math.sin(q * Math.PI) * (180 + 60 * rnd(i));
    return [x, y] as [number, number];
  });
  const arrived = pr(t, other + 0.4, other + 0.9);
  if (t < air + 0.2) {
    return (
      <g>
        <Paint />
        {p < 1 && (
          <Garden t={t} v={gv}>
            <Bush t={t} id="s2b" x={BX} y={BY} w={560} bloom={1} />
            <Her t={t} id="crouch" x={1180} y={1090} gh={720} mood="happy" lx={0.8} ly={0.4} />
          </Garden>
        )}
        <Iris id="s2i" x={ix} y={iy} p={p}>
          <Meadow t={t} v={mv}>
            <Glow x={1515} y={470} r={150 + 20 * sn(t, 0.8)} c="#fff2a0" o={pr(t, pol - 0.3, pol + 0.2) * (1 - fl)} />
            {grains.map(([x, y], i) => (
              <Pollen key={i} x={x + sn(t, 1.3, i * 0.2) * 6} y={y} r={14} t={t + i} o={pr(t, pol - 0.4, pol)} />
            ))}
            <Glow x={330} y={560} r={180} c="#fff2a0" o={arrived * 0.8} />
            {t > wd(2, 'seeds') && (
              <g transform={`translate(330 790) scale(${pr(t, wd(2, 'seeds'), wd(2, 'seeds') + 0.4, back)})`}>
                <circle r={86} fill="#fffdf4" stroke="#ff7a5a" strokeWidth={8} />
                {[0, 1, 2].map((i) => (
                  <g key={i}>
                    <path
                      d={`M${-36 + i * 36} -26C${-18 + i * 36} -22 ${-14 + i * 36} 8 ${-36 + i * 36} 26C${-58 + i * 36} 8 ${-54 + i * 36} -22 ${-36 + i * 36} -26Z`}
                      fill="none"
                      stroke="#a86a2a"
                      strokeWidth={4}
                      strokeDasharray="7 6"
                    />
                    <Seed x={-36 + i * 36} y={0} s={0.75 * pr(t, other + 0.6 + i * 0.25, other + 1.0 + i * 0.25, back)} />
                  </g>
                ))}
              </g>
            )}
            <Point t={t} a={pol} b={air + 0.15} x={grains[4][0]} y={grains[4][1] - 20} dx={60} dy={-140} s={44}>
              pollen
            </Point>
            <Tag t={t} a={wd(2, 'seeds') + 0.2} b={air + 0.15} x={330} y={930} s={40} c="#7a3a10">
              seeds
            </Tag>
          </Meadow>
        </Iris>
      </g>
    );
  }
  /* by air: follow a bee along the meadow, then a butterfly and a fly join */
  const legs = wd(2, 'legs'),
    bees = wd(2, 'bees'),
    bfly = wd(2, 'butterflies'),
    flies = wd(2, 'flies');
  const bx = mix(300, 980, pr(t, air, bfly, lin)),
    by = 560 + sn(t, 1.7) * 30;
  const v = fly(t, [
    [air, 560, 560, 1.4],
    [legs - 0.3, 700, 560, 1.3],
    [legs + 0.15, bx - 20, by + 100, 2.1],
    [bees + 0.3, bx - 10, by + 80, 2.0],
    [bfly - 0.1, 1000, 540, 1.1],
    [LE(2) + 1, 980, 540, 1.04],
  ]);
  const bfx = mix(2100, 1350, pr(t, bfly - 0.4, bfly + 0.5, eo)),
    flx = mix(-200, 470, pr(t, flies - 0.3, flies + 0.3, eo));
  return (
    <g>
      <Paint />
      <Meadow t={t} v={v}>
        <Bee t={t} x={bx} y={by} w={380} load={pr(t, legs - 0.2, legs + 0.2) * (1 - pr(t, bfly, bfly + 0.4)) * 0.9} seed={3} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Pollen key={i} x={bx - 90 - ((t * 200 + i * 90) % 520)} y={by + 80 + sn(t, 1.1, i * 0.3) * 30 + i * 6} r={7} t={t} o={0.8 * (1 - ((t * 200 + i * 90) % 520) / 520)} />
        ))}
        <Butterfly t={t} x={bfx} y={360} h={220} a={-12} seed={2} o={pr(t, bfly - 0.4, bfly - 0.2)} />
        {t > bfly && <Pollen x={bfx + 10} y={420} r={8} t={t} />}
        <Tag t={t} a={bees + 0.1} b={LE(2) + 1} x={bx} y={by + 230} s={40} c="#7a4a08">
          bee
        </Tag>
        <Fly t={t} x={flx} y={330} s={1.6} o={pr(t, flies - 0.3, flies - 0.15)} />
        {t > flies && <Pollen x={flx + 4} y={366} r={7} t={t} />}
      </Meadow>

      <Tag t={t} a={bfly + 0.1} b={LE(2) + 1} x={1350} y={600} s={44} c="#a83a1a">
        butterfly
      </Tag>
      <Tag t={t} a={flies + 0.05} b={LE(2) + 1} x={470} y={480} s={44} c="#2e3c48">
        fly
      </Tag>
    </g>
  );
};

/* the clue chain: round cards on the red thread, each with "more" or "fewer" */
type Link = {who: Who; a: number; up?: boolean; ua?: number};
const Chain: React.FC<{
  t: number;
  links: Link[];
  y?: number;
  x0?: number;
  gap?: number;
  r?: number;
  o?: number;
  panel?: boolean;
  wave?: (i: number) => number;
}> = ({t, links, y = 140, x0, gap = 250, r = 74, o = 1, panel = true, wave}) => {
  if (o <= 0) return null;
  const n = links.length,
    X0 = x0 ?? 960 - ((n - 1) * gap) / 2,
    pts = links.map((_, i) => [X0 + i * gap, y + (wave ? wave(i) : 0)] as [number, number]),
    shown = links.filter((l) => t > l.a).length,
    grown = links.reduce((g, l, i) => (i ? g + pr(t, l.a - 0.2, l.a + 0.2) : g), 0);
  return (
    <g opacity={o}>
      {panel && (
        <rect
          x={X0 - r - 50}
          y={y - r - 26}
          width={grown * gap + 2 * r + 100}
          height={2 * r + 70}
          rx={40}
          fill="#fffdf4"
          opacity={0.82 * pr(t, links[0].a - 0.05, links[0].a + 0.25)}
          stroke="#ffcf3a"
          strokeWidth={5}
        />
      )}
      {shown > 1 && <Thread t={t} pts={pts.slice(0, shown)} sag={22} pins={false} w={6} draw={1} />}
      {links.map((l, i) => (
        <g key={i}>
          <Badge t={t} who={l.who} x={pts[i][0]} y={pts[i][1]} r={r} p={popIn(t, l.a, 0.4)} seed={i + 1} tint={l.up === undefined ? '#ff7a5a' : l.up ? '#3cc26a' : '#ff5a4a'} />
          {l.up !== undefined && <MoreLess x={pts[i][0] + r * 0.82} y={pts[i][1] + r * 0.62} up={l.up} p={pr(t, l.ua ?? l.a + 0.15, (l.ua ?? l.a + 0.15) + 0.35, lin)} s={0.72} />}
        </g>
      ))}
    </g>
  );
};

/* 3  Then who is keeping the bees away? Four wings. Enormous eyes. A terrible appetite. The dragonfly. It eats flies, butterflies and bees. */
const S3: React.FC<T> = ({t}) => {
  const away = wd(3, 'away'),
    four = wd(3, 'four') - 0.2,
    eyes = wd(3, 'enormous') - 0.1,
    app = wd(3, 'terrible'),
    name = wd(3, 'dragonfly') - 0.2,
    f1 = wd(3, 'flies'),
    f2 = wd(3, 'butterflies'),
    f3 = wd(3, 'bees', 2);
  if (t < four) {
    const v = fly(t, [
      [L(3) - 0.4, 980, 540, 1.04],
      [away, 960, 560, 1.15],
      [four, 940, 560, 1.2],
    ]);
    const sh = pr(t, away - 0.45, away + 0.15, lin);
    const flee = pr(t, away, away + 0.5, ei);
    return (
      <g>
        <Paint />
        <Meadow t={t} v={v}>
          {[0, 1, 2].map((i) => {
            const hx = [520, 960, 1400][i] + Math.cos(t * 1.6 + i * 2) * 60,
              hy = [600, 450, 560][i] + Math.sin(t * 2.1 + i) * 40;
            return <Bee key={i} t={t} x={hx + flee * (i - 1) * 900} y={hy + flee * (i === 1 ? -700 : 200)} w={200} flip={i === 2} seed={i + 4} a={flee * (i - 1) * 20} />;
          })}
        </Meadow>
        {sh > 0 && sh < 1 && (
          <g opacity={0.92}>
            <Dragonfly t={t} x={mix(2600, -900, sh)} y={mix(300, 200, sh)} w={1500} hover={1} flip seed={7} />
          </g>
        )}
        {t > away &&
          t < four &&
          [0, 1, 2].map((i) => (
            <Txt key={i} x={[520, 960, 1400][i] + (i - 1) * 260 * flee} y={[440, 290, 400][i]} s={80} c="#ff5a4a" o={1 - flee}>
              !
            </Txt>
          ))}
        <Pop t={t} a={wd(3, 'who')} b={four} x={960} y={190} s={120} c="#ffffff" edge={RED}>
          WHO?
        </Pop>
      </g>
    );
  }
  if (t < name) {
    // close-ups on a big dragonfly: wings, eyes, jaws
    const DX = 960,
      DY = 640,
      W = 1500;
    const v = knock(
      fly(t, [
        [four, 760, 330, 1.25],
        [eyes - 0.25, 900, 380, 1.15],
        [eyes + 0.2, 1537, 586, 2.3],
        [app - 0.25, 1540, 600, 2.2],
        [app + 0.2, 1580, 690, 2.6],
        [name, 1580, 690, 2.7],
      ]),
      t,
      app + 0.3,
      14,
    );
    return (
      <g>
        <Paint />
        <Meadow
          t={t}
          v={fly(t, [
            [four, 900, 500, 1.3],
            [name, 1100, 560, 1.4],
          ])}
        />
        <rect width={1920} height={1080} fill="#2a1830" opacity={0.18} />
        <Layer v={v}>
          <Dragonfly t={t} x={DX} y={DY} w={W} hover={1} chomp={t > app ? 1 : 0} seed={1} />
          {/* bees reflected in the big eye */}
          <clipPath id="s3eye">
            <ellipse cx={1537} cy={586} rx={70} ry={102} />
          </clipPath>
          <g clipPath="url(#s3eye)" opacity={0.45 * pr(t, eyes, eyes + 0.4)}>
            {[...Array(9)].map((_, i) => (
              <Bee key={i} t={t} x={1495 + (i % 3) * 38 + sn(t, 1.4, i * 0.2) * 6} y={520 + Math.floor(i / 3) * 52} w={34} seed={i} />
            ))}
          </g>
        </Layer>
        <Pop t={t} a={four + 0.2} b={eyes - 0.1} x={1450} y={300} s={110} c="#e8fbff" edge="#0f4a5a">
          4 WINGS
        </Pop>
        <Pop t={t} a={app + 0.3} b={name} x={1480} y={900} s={100} c="#ffb0a0" edge="#5a0610" r={-3}>
          HUNGRY!
        </Pop>
      </g>
    );
  }
  // the dragonfly, whole, and its meals
  const v = fly(t, [
    [name, 960, 560, 1.3],
    [f1 - 0.2, 960, 540, 1.06],
    [LE(3) + 1, 960, 540, 1.04],
  ]);
  const dx = kf(t, [
      [name, 960],
      [f1 - 0.25, 960],
      [f1 + 0.05, 560],
      [f2 - 0.25, 600],
      [f2 + 0.05, 1330],
      [f3 - 0.25, 1300],
      [f3 + 0.05, 900],
      [LE(3) + 1, 960],
    ]),
    dy = kf(t, [
      [name, 520],
      [f1 - 0.25, 520],
      [f1 + 0.05, 360],
      [f2 - 0.25, 380],
      [f2 + 0.05, 400],
      [f3 - 0.25, 420],
      [f3 + 0.05, 690],
      [LE(3) + 1, 560],
    ]),
    flip = t > f1 - 0.25 && t < f2 - 0.25;
  const gone = (a: number) => t > a + 0.03;
  return (
    <g>
      <Paint />
      <Meadow t={t} v={v}>
        {!gone(f1) && <Fly t={t} x={500 + sn(t, 0.9) * 20} y={350} s={1.6} flip seed={1} />}
        {!gone(f2) && <Butterfly t={t} x={1420} y={380} h={200} seed={3} />}
        {!gone(f3) && <Bee t={t} x={820} y={700} w={200} seed={5} />}
        <Poof t={t} a={f1 + 0.03} x={500} y={350} r={70} n={7} c="#ffffff" />
        <Poof t={t} a={f2 + 0.03} x={1420} y={380} r={90} n={8} c="#ffd0a0" />
        <Poof t={t} a={f3 + 0.03} x={820} y={700} r={80} n={8} c="#fff2a0" />
        {gone(f3) && <Pollen x={820 + (t - f3) * 30} y={700 + (t - f3) * 60} r={10} t={t} o={1 - pr(t, f3 + 1.2, f3 + 1.8)} />}
        {gone(f2) && (
          <g opacity={1 - pr(t, f2 + 1, f2 + 1.6)}>
            <path d={`M${1420 + (t - f2) * 40} ${380 + (t - f2) * 90}l18 -10l6 20z`} fill="#ff8a3a" stroke="#5a2a08" strokeWidth={3} />
          </g>
        )}
        <Dragonfly t={t} x={dx} y={dy} w={520} hover={1} flip={flip} chomp={t > f1 ? 0.6 : 0} seed={2} />
      </Meadow>
      <Pop t={t} a={name + 0.25} b={f1 - 0.1} x={960} y={190} s={130} c="#7fe8c8" edge="#0f3a3a">
        DRAGONFLY
      </Pop>
      {[f1, f2, f3].map((a, i) => (
        <Badge key={i} t={t} who={(['fly', 'butterfly', 'bee'] as Who[])[i]} x={760 + i * 200} y={950} r={80} p={popIn(t, a + 0.1)} dim={0.7 * pr(t, a + 0.25, a + 0.5)} seed={i + 7} />
      ))}
    </g>
  );
};

/* 4  And dragonflies have a secret. They begin life under the water, as hungry little larvae, hiding in the pond. */
const S4: React.FC<T> = ({t}) => {
  const sec = wd(4, 'secret'),
    down = wd(4, 'under') - 0.6,
    hung = wd(4, 'hungry'),
    lar = wd(4, 'larvae'),
    hide = wd(4, 'hiding');
  const sink = pr(t, down, down + 0.9, eio);
  const gv = fly(t, [
    [L(4) - 0.4, 1240, 760, 2.2],
    [sec, 1290, 760, 2.5],
    [down, 1290, 780, 2.5],
    [down + 0.9, 1200, 900, 3.0],
  ]);
  const uv = fly(t, [
    [down + 0.3, 960, 400, 1.3],
    [hung - 0.3, 900, 700, 1.25],
    [lar, 880, 760, 1.5],
    [hide, 860, 780, 1.6],
    [LE(4) + 1, 860, 790, 1.65],
  ]);
  const lx = kf(t, [
      [down, 460],
      [lar, 820],
      [hide + 0.4, 640],
    ]),
    look = t > hide + 0.2 ? 0 : 1;
  return (
    <g>
      <Paint />
      {sink < 1 && (
        <Garden t={t} v={gv}>
          <Dragonfly t={t} x={1300} y={666} w={300} hover={t > down - 0.2 ? 1 : 0.15} wink={t > sec - 0.1 && t < sec + 0.6 ? Math.sin(pr(t, sec - 0.1, sec + 0.6, lin) * Math.PI) : 0} seed={3} />
        </Garden>
      )}
      <Pop t={t} a={sec + 0.1} b={down + 0.2} x={560} y={300} s={100} c="#ffffff" edge="#0f4a5a" r={-4}>
        shh...
      </Pop>
      <Surface t={t} id="s4s" y={mix(1160, -60, sink)}>
        <Under t={t} v={uv}>
          <Larva t={t} x={1400} y={930} w={220} seed={2} o={0.75} />
          <Larva t={t} x={300} y={980} w={200} seed={5} flip o={0.7} />
          <Larva t={t} x={lx} y={800} w={480} seed={1} walk={1} />
          <Weeds t={t} xs={[520, 580, 640, 700, 760]} y={1010} h={420} seed={2} />
          <Point t={t} a={lar} b={LE(4) + 2} x={lx + 120} y={730} dx={140} dy={-200} s={44}>
            larva
          </Point>
        </Under>
      </Surface>
      <Pop t={t} a={down + 0.6} b={hung} x={960} y={190} s={88} c="#e8fbff" edge="#0f4a5a">
        UNDER THE WATER
      </Pop>
    </g>
  );
};

/* 5  In the pond with no fish, nobody bothers them. They grow up. They fly out. Dozens of them. So fewer bees. Less pollen. Fewer flowers. */
const S5: React.FC<T> = ({t}) => {
  const grow = wd(5, 'grow'),
    out = wd(5, 'fly') - 0.5,
    doz = wd(5, 'dozens'),
    fb = wd(5, 'fewer'),
    lp = wd(5, 'less'),
    ff = wd(5, 'fewer', 2);
  const surf = pr(t, out - 0.3, out + 0.4, eio);
  const uv = fly(t, [
    [L(5) - 0.4, 860, 760, 1.5],
    [wd(5, 'nobody'), 960, 640, 1.1],
    [grow, 960, 600, 1.15],
    [out, 960, 300, 1.4],
  ]);
  const climb = pr(t, grow - 0.2, out + 0.2, eio);
  const gv = fly(t, [
    [out, 960, 820, 1.6],
    [doz - 0.2, 960, 560, 1.06],
    [ff, 960, 560, 1.04],
    [LE(5) + 1, 980, 570, 1.08],
  ]);
  const LARV = [
    [400, 880],
    [700, 960],
    [1000, 860],
    [1300, 940],
    [1560, 870],
  ];
  const swarm = (i: number): [number, number] => {
    const q = pr(t, out + 0.15 + rnd(i) * 0.5, doz + 0.3 + rnd(i) * 0.6, eo),
      a = t * (0.6 + rnd(i * 3) * 0.5) + i * 1.7,
      cx = 960 + Math.cos(a) * (300 + rnd(i * 5) * 500),
      cy = 470 + Math.sin(a * 1.3) * (120 + rnd(i * 7) * 120);
    return [mix(POND.x + (rnd(i * 9) - 0.5) * 900, cx, q), mix(POND.y, cy, q)];
  };
  const BUSH = [
    [470, 745, 330],
    [1520, 745, 360],
    [120, 1130, 520],
    [1800, 1130, 520],
  ];
  return (
    <g>
      <Paint />
      {surf < 1 && (
        <Under t={t} v={uv} tint={0.06}>
          <Badge t={t} who="fish" x={300} y={300} r={90} p={popIn(t, wd(5, 'no'))} dim={pr(t, wd(5, 'fish'), wd(5, 'fish') + 0.3)} />
          {LARV.map(([x, y], i) => (
            <g key={i}>
              <Larva
                t={t}
                x={x + sn(t, 3, i * 0.3) * 10}
                y={mix(y, -200 - i * 60, pr(t, grow - 0.2 + i * 0.1, out + 0.3, ei))}
                w={260 * mix(1, 1.4, climb)}
                a={-80 * pr(t, grow - 0.3 + i * 0.1, grow + 0.2 + i * 0.1)}
                seed={i}
                flip={i % 2 === 1 && t < grow - 0.3}
              />
              {i % 2 === 0 && t < grow - 0.3 && (
                <Txt x={x + 70 + ((t * 30) % 40)} y={y - 130 - ((t * 40) % 60)} s={66} c="#e8fbff" o={0.85}>
                  z
                </Txt>
              )}
            </g>
          ))}
          <Weeds t={t} xs={[80, 160, 1780, 1860]} y={1120} h={560} seed={4} />
        </Under>
      )}
      {surf < 1 && (
        <Pop t={t} a={wd(5, 'nobody')} b={grow} x={960} y={190} s={88} c="#e8fbff" edge="#0f4a5a">
          no fish here
        </Pop>
      )}
      <Surface t={t} id="s5s" y={surf >= 1 ? -100 : mix(1160, -60, surf)}>
        <Garden t={t} v={gv} bare>
          <Stake t={t} x={250} y={800} s={1.1} text="2" />
          {BUSH.map(([x, y, w], i) => (
            <Bush key={i} t={t} id={'s5b' + i} x={x} y={y} w={w} bloom={1 - pr(t, ff + i * 0.15, ff + 0.6 + i * 0.15)} />
          ))}
          {[0, 1, 2].map((i) => {
            const q = pr(t, fb - 0.1 + i * 0.12, fb + 0.6 + i * 0.12, ei);
            return (
              <Bee
                key={i}
                t={t}
                x={[420, 1560, 1000][i] + q * (i === 0 ? -900 : 900)}
                y={[560, 540, 640][i] - q * 300 + sn(t, 1, i) * 20}
                w={130}
                flip={i === 0 && q > 0}
                seed={i + 9}
                o={1 - pr(t, fb + 0.4, fb + 0.8)}
              />
            );
          })}
          <Sparks t={t} n={12} x={250} y={560} w={1500} h={500} r={18} c="#ffe25a" />
          {[...Array(22)].map((_, i) => {
            const [x, y] = swarm(i);
            return (
              <Dragonfly
                key={i}
                t={t}
                x={x}
                y={y}
                w={90 + rnd(i * 11) * 90}
                hover={1}
                flip={Math.cos(t * (0.6 + rnd(i * 3) * 0.5) + i * 1.7) > 0}
                seed={i}
                spread={pr(t, out + 0.1 + rnd(i) * 0.4, out + 0.6 + rnd(i) * 0.4)}
                o={pr(t, out + rnd(i) * 0.5, out + 0.2 + rnd(i) * 0.5)}
              />
            );
          })}
          <Splash t={t} a={out + 0.2} x={800} y={880} s={0.7} seed={2} />
          <Splash t={t} a={out + 0.45} x={1150} y={870} s={0.7} seed={6} />
          <Ripples t={t} a={out + 0.2} x={800} y={880} r={180} />
          <Ripples t={t} a={out + 0.45} x={1150} y={870} r={180} />
        </Garden>
        <Chain
          t={t}
          y={150}
          links={[
            {who: 'dragonfly', a: doz, up: true},
            {who: 'bee', a: fb, up: false},
            {who: 'pollen', a: lp, up: false},
            {who: 'flower', a: ff, up: false},
          ]}
        />
      </Surface>
    </g>
  );
};

/** the full garden spreading over the bare one, from x,y outwards, with petals riding the edge */
const Blossom: React.FC<{
  t: number;
  v: View;
  p: number;
  x: number;
  y: number;
  id: string;
  children?: any;
  under?: any;
  some?: [number, number, number][];
}> = ({t, v, p, x, y, id, children, under, some}) => {
  const r = p * 1500;
  return (
    <g>
      <Garden t={t} v={v} bare fish={0}>
        {under}
      </Garden>
      {/* this pond has fish, so a few flowers grow beside it from the start */}
      {p < 1 && some && (
        <g>
          <radialGradient id={id + 'g'}>
            <stop offset=".55" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id={id + 'm'} maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
            {some.map(([wx, wy, wr], i) => {
              const [sx, sy] = proj(v, wx, wy);
              return <ellipse key={i} cx={sx} cy={sy} rx={wr * v.z} ry={wr * 0.7 * v.z} fill={`url(#${id}g)`} />;
            })}
          </mask>
          <g mask={`url(#${id}m)`}>
            <Garden t={t} v={v} fish={0} />
          </g>
        </g>
      )}
      {p > 0 && (
        <g>
          <clipPath id={id}>
            <circle cx={x} cy={y} r={r} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <Garden t={t} v={v}>
              {children}
            </Garden>
          </g>
          {p < 1 &&
            [...Array(36)].map((_, i) => {
              const a = (i / 36) * Math.PI * 2 + rnd(i) * 0.2,
                rr = r + (rnd(i * 3) - 0.3) * 40;
              return (
                <g key={i} transform={`translate(${x + Math.cos(a) * rr} ${y + Math.sin(a) * rr * 0.8}) rotate(${t * 200 + i * 40})`}>
                  <path d="M0 0C10 -18 26 -14 22 0C26 14 10 18 0 0Z" fill={['#ffd23a', '#ff7a8a', '#ffffff', '#ff9a4a'][i % 4]} stroke="#a8461a" strokeWidth={2} />
                </g>
              );
            })}
        </g>
      )}
    </g>
  );
};

/* 6  But in this pond, somebody thinks larvae are delicious. Snap. Fewer larvae, so fewer dragonflies. More bees. More pollen. More seeds. More flowers. */
const S6: React.FC<T> = ({t}) => {
  const some = wd(6, 'somebody'),
    del = wd(6, 'delicious'),
    snap = wd(6, 'snap') - 0.05,
    rise = wd(6, 'fewer') + 0.1,
    fd = wd(6, 'fewer', 2),
    mb = wd(6, 'more'),
    mp = wd(6, 'more', 2),
    ms = wd(6, 'more', 3),
    mf = wd(6, 'more', 4);
  const up = pr(t, rise, rise + 0.8, eio);
  const uv = knock(
    fly(t, [
      [L(6) - 0.4, 900, 640, 1.15],
      [some, 880, 680, 1.3],
      [snap - 0.1, 1000, 700, 1.55],
      [snap + 0.2, 1040, 690, 1.7],
      [rise, 1040, 600, 1.6],
      [rise + 0.8, 1040, 200, 1.9],
    ]),
    t,
    snap,
    24,
  );
  const lunge = pr(t, snap - 0.12, snap + 0.02, ei);
  const fx =
      kf(t, [
        [L(6) - 0.4, 120],
        [some, 520],
        [snap - 0.15, 640],
        [snap + 0.02, 1010],
        [snap + 1, 1040],
      ]) -
      lunge * 0,
    fy = kf(t, [
      [L(6) - 0.4, 640],
      [some, 760],
      [snap - 0.15, 780],
      [snap + 0.02, 790],
      [rise + 0.8, 520],
    ]);
  const mood: FishMood = t > snap + 0.05 ? 'chew' : t > some ? 'sly' : 'calm';
  const gv = fly(t, [
    [rise + 0.3, 965, 720, 1.5],
    [fd, 960, 600, 1.3],
    [mb, 960, 640, 1.3],
    [mf, 960, 580, 1.08],
    [LE(6) + 1.2, 960, 560, 1.03],
  ]);
  const bloom = pr(t, ms + 0.2, mf + 0.9, eio);
  const fewer = pr(t, fd - 0.2, fd + 0.6, ei);
  return (
    <g>
      <Paint />
      {up > 0 && (
        <Blossom
          t={t}
          v={gv}
          p={bloom}
          x={965}
          y={860}
          id="s6bl"
          some={[[740, 640, 190], [1240, 640, 150]]}
          under={
            <g>
              <Stake t={t} x={250} y={800} s={1.1} text="1" />
              {[0, 1, 2].map((i) => (
                <Dragonfly
                  key={i}
                  t={t}
                  x={[600, 1100, 1450][i] + fewer * (i - 1) * 1200}
                  y={[480, 400, 520][i] - fewer * 300}
                  w={150}
                  hover={1}
                  flip={i === 0}
                  seed={i + 2}
                  o={1 - pr(t, fd + 0.3, fd + 0.6)}
                />
              ))}
            </g>
          }
        >
          <Stake t={t} x={250} y={800} s={1.1} text="1" />
        </Blossom>
      )}
      {up > 0 && (
        <g>
          <Layer v={gv}>
            {[0, 1, 2, 3, 4].map((i) => {
              const q = pr(t, mb - 0.3 + i * 0.12, mb + 0.6 + i * 0.12, eo),
                hx = [380, 700, 1180, 1500, 1700][i] + Math.cos(t * 1.4 + i * 2) * 40,
                hy = [640, 560, 560, 640, 760][i] + Math.sin(t * 1.9 + i) * 30;
              return <Bee key={i} t={t} x={mix(i < 2 ? -300 : 2200, hx, q)} y={mix(200, hy, q)} w={140} flip={i >= 2} seed={i + 11} load={pr(t, mp, mp + 0.3) * 0.8} />;
            })}
            {t > mp && <Sparks t={t} n={16} x={200} y={520} w={1520} h={420} r={20} c="#ffe25a" />}
            {[...Array(12)].map((_, i) => {
              const q = pr(t, ms + i * 0.05, ms + 0.4 + i * 0.05, back);
              return <Seed key={i} x={200 + rnd(i * 5) * 1520} y={640 + rnd(i * 7) * 90 - q * 40} s={0.55 * q} o={1 - pr(t, mf + 0.4, mf + 0.9)} />;
            })}
          </Layer>
          <Chain
            t={t}
            y={140}
            gap={238}
            r={70}
            links={[
              {who: 'larva', a: rise - 0.6, up: false},
              {who: 'dragonfly', a: fd, up: false},
              {who: 'bee', a: mb, up: true},
              {who: 'pollen', a: mp, up: true},
              {who: 'seed', a: ms, up: true},
              {who: 'flower', a: mf, up: true},
            ]}
          />
        </g>
      )}
      <Surface t={t} id="s6s" y={up > 0 ? mix(-60, 1160, up) : -100}>
        <Under t={t} v={uv}>
          <Stake t={t} x={1790} y={1010} s={1} text="1" />
          {t < snap && <Larva t={t} x={1150} y={830} w={360} seed={3} scared={pr(t, del, del + 0.3)} a={t > del ? sn(t, 0.15) * 3 : 0} />}
          <Weeds t={t} xs={[300, 360, 420]} y={1010} h={380} seed={7} />
          <Fish
            t={t}
            id="s6f"
            x={fx}
            y={fy}
            w={460}
            mood={mood}
            look={0.8}
            open={t < snap ? pr(t, snap - 0.35, snap - 0.1) : 0}
            wag={t > snap - 0.2 && t < snap + 0.2 ? 3 : 1}
            a={t > snap + 0.6 ? -10 * up : 0}
          />
          {t > snap && <Bubbles t={t - snap} n={10} x0={900} x1={1250} y0={300} y1={900} seed={9} r={12} />}
          {t > snap &&
            t < snap + 1.2 &&
            [...Array(14)].map((_, i) => {
              const a = (i / 14) * Math.PI * 2 + rnd(i),
                d = (t - snap) * (300 + 200 * rnd(i * 3));
              return <Bubble key={i} x={1120 + Math.cos(a) * d} y={820 + Math.sin(a) * d * 0.7 - (t - snap) * 120} r={10 + 12 * rnd(i * 5)} o={1 - pr(t, snap + 0.7, snap + 1.2)} />;
            })}
        </Under>
        <Pop t={t} a={snap} b={rise} x={1000} y={260} s={200} c="#ffe27a" edge="#7a2a10" r={-6}>
          SNAP!
        </Pop>
        <Pop t={t} a={some + 0.2} b={snap - 0.1} x={1250} y={330} s={70} c="#ffffff" edge="#0f4a5a">
          yum?
        </Pop>
      </Surface>
    </g>
  );
};

/* 7  Scientists checked this at eight real ponds. The fish has never met a bee. The bee has never met the fish. And still, one is quietly looking after the other. */
const S7: React.FC<T> = ({t}) => {
  const eight = wd(7, 'eight'),
    split = wd(7, 'the') - 0.25,
    m1 = wd(7, 'never'),
    m2 = wd(7, 'never', 2),
    still = wd(7, 'still') - 0.2,
    qt = wd(7, 'quietly');
  if (t < split) {
    const v = fly(t, [
      [L(7) - 0.4, 900, 560, 1.06],
      [eight, 960, 540, 1.1],
      [split, 1040, 520, 1.16],
    ]);
    return (
      <g>
        <Paint />
        <Place id="pondfull_blur" v={v} d={0.5} />
        <Motes t={t} n={22} c="#fff3c0" o={0.6} r={4} />
        <Layer v={v}>
          <Her t={t} id="notes" x={400} y={1100} gh={900} mood="happy" lx={0.5} ly={0.6} />
          <g transform={`translate(1220 610) rotate(${-3 + sn(t, 4) * 0.6}) scale(${0.88 * popIn(t, wd(7, 'scientists') - 0.2, 0.5)})`}>
            <rect x={-500} y={-360} width={1000} height={720} rx={28} fill="#0b2531" opacity={0.2} transform="translate(12 16)" />
            <rect x={-500} y={-360} width={1000} height={720} rx={28} fill="url(#gCard)" stroke="#c8a060" strokeWidth={6} />
            {[...Array(9)].map((_, i) => (
              <path key={i} d={`M-450 ${-250 + i * 70}H450`} stroke="#b8d8e8" strokeWidth={2} />
            ))}
            {[...Array(8)].map((_, i) => {
              const cx = -330 + (i % 4) * 220,
                cy = -120 + Math.floor(i / 4) * 260,
                q = pr(t, wd(7, 'checked') + i * 0.16, wd(7, 'checked') + 0.3 + i * 0.16, back),
                fishy = i % 2 === 0;
              return (
                <g key={i} transform={`translate(${cx} ${cy}) scale(${q})`}>
                  {fishy &&
                    [...Array(7)].map((_, k) => {
                      const a = (k / 7) * Math.PI * 2;
                      return <circle key={k} cx={Math.cos(a) * 88} cy={Math.sin(a) * 52} r={13} fill={['#ffd23a', '#ff7a8a', '#ffffff'][k % 3]} stroke="#a8461a" strokeWidth={2.5} />;
                    })}
                  <ellipse rx={74} ry={42} fill="#5cc0e8" stroke="#2a6f8a" strokeWidth={5} />
                  <ellipse cx={-20} cy={-12} rx={30} ry={8} fill="#fff" opacity={0.6} />
                  {fishy && <Fish t={t} id={'s7f' + i} x={8} y={6} w={70} />}
                </g>
              );
            })}
            <text x={0} y={330} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#7a3a10" opacity={pr(t, eight + 0.6, eight + 1)}>
              a real study in Florida, USA
            </text>
          </g>
        </Layer>
        <Pop t={t} a={eight} b={split + 0.1} x={1220} y={150} s={120} c="#ffd23a" edge="#7a3a10" r={-3}>
          8 PONDS
        </Pop>
      </g>
    );
  }
  // split world: air above, water below
  const v = fly(t, [
    [split, 960, 560, 1.12],
    [still, 960, 540, 1.04],
    [LE(7) + 1, 960, 540, 1.1],
  ]);
  const fx = kf(t, [
      [split, 300],
      [m1 + 0.6, 820],
      [m2, 1060],
      [still, 1150],
      [LE(7) + 1, 1250],
    ]),
    bx = kf(t, [
      [split, 1700],
      [m1 + 0.6, 1300],
      [m2 + 0.4, 960],
      [still, 760],
      [qt + 0.6, 1490],
      [LE(7) + 1, 1490],
    ]),
    by = kf(t, [
      [still, 300],
      [qt + 0.6, 210],
    ]);
  const glow = pr(t, qt, qt + 1);
  const KN: [number, number][] = [
    [fx + 120, 790],
    [1180, 600],
    [1290, 470],
    [bx - 40, by + 40],
    [1500, 330],
  ];
  return (
    <g>
      <Paint />
      <Meadow t={t} v={v}>
        <Bush t={t} id="s7b" x={1500} y={640} w={400} bloom={pr(t, qt + 0.6, qt + 1.4)} />
        <Bee t={t} x={bx} y={by} w={200} flip={!(t > still)} seed={4} />
      </Meadow>
      <Surface t={t} id="s7s" y={560} amp={14}>
        <Under t={t} v={{...v, cy: v.cy + 300}}>
          <Fish t={t} id="s7f" x={fx} y={790} w={340} mood={t > qt ? 'happy' : t > m1 ? 'puzzled' : 'calm'} look={t > m1 && t < m2 ? -0.8 : 0.5} />
        </Under>
      </Surface>
      <Thread t={t} pts={KN} draw={pr(t, still, qt + 0.6, eio)} sag={20} glow={glow} c="#ff4a5a" w={6} />
      <Badge t={t} who="larva" x={1180} y={600} r={46} p={popIn(t, still + 0.4)} seed={1} />
      <Badge t={t} who="dragonfly" x={1290} y={470} r={46} p={popIn(t, still + 0.7)} seed={2} />
      {glow > 0 && <Glow x={fx + 120} y={790} r={140} c="#ffe27a" o={glow * 0.7} />}
      {t > m1 && t < m2 + 0.2 && (
        <Txt x={fx + 110} y={650} s={80} c="#ffffff">
          ?
        </Txt>
      )}
      {t > m2 + 0.2 && t < still && (
        <Txt x={bx} y={by - 120} s={70} c="#ff5a4a">
          ?
        </Txt>
      )}
      <Pop t={t} a={m1} b={still} x={960} y={130} s={90} c="#ffffff" edge="#0f4a5a">
        NEVER MET
      </Pop>
    </g>
  );
};

/* 8  Every living thing here is a biotic part ... abiotic parts. All of them, acting on each other, make an ecosystem. */
const S8: React.FC<T> = ({t}) => {
  const liv = wd(8, 'living'),
    bio = wd(8, 'biotic'),
    wat = wd(8, 'water'),
    lig = wd(8, 'light'),
    soil = wd(8, 'soil'),
    air = wd(8, 'air'),
    abio = wd(8, 'abiotic'),
    all = wd(8, 'all') - 0.1,
    eco = wd(8, 'ecosystem');
  const v = fly(t, [
    [L(8) - 0.4, 960, 600, 1.15],
    [bio, 960, 560, 1.05],
    [soil - 0.3, 960, 640, 1.1],
    [air, 960, 520, 1.06],
    [all, 960, 560, 1.06],
    [eco, 960, 560, 1.03],
    [LE(8) + 1, 960, 550, 1.06],
  ]);
  const LIVING: [number, number, number][] = [
    [700, 890, 0],
    [140, 650, 0.25],
    [440, 700, 0.4],
    [1660, 760, 0.55],
    [540, 300, 0.7],
    [1000, 300, 0.8],
    [1180 + Math.cos(t * 0.8) * 60, 700 + Math.sin(t * 1.3) * 20, 0.9],
    [640 + Math.cos(t * 1.1) * 50, 540 + Math.sin(t * 1.7) * 30, 1.0],
    [1520, 880, 1.1],
  ];
  const gold = pr(t, liv - 0.1, liv + 0.3) * (1 - pr(t, wat - 0.4, wat));
  const soilUp = pr(t, soil - 0.3, soil + 0.3, back);
  const arrows = pr(t, all, eco, lin);
  const ARR: [number, number, number, number][] = [
    [160, 120, 420, 640],
    [960, 860, 1180, 700],
    [640, 540, 1500, 740],
    [1180, 700, 640, 540],
    [960, 1000, 1520, 760],
    [1700, 260, 640, 540],
    [520, 820, 1380, 900],
  ];
  return (
    <g>
      <Paint />
      <Garden t={t} v={v}>
        <Dragonfly t={t} x={1180 + Math.cos(t * 0.8) * 60} y={700 + Math.sin(t * 1.3) * 20} w={150} hover={1} seed={4} />
        <Bee t={t} x={640 + Math.cos(t * 1.1) * 50} y={540 + Math.sin(t * 1.7) * 30} w={120} seed={6} />
        <Her t={t} id={t > abio ? 'aha' : 'notes'} x={1660} y={1075} gh={620} mood={t > eco ? 'happy' : 'happy2'} lx={-0.6} />
        {/* living things glow gold */}
        {LIVING.map(([x, y, d], i) => {
          const q = pr(t, liv + d * 1.1, liv + d * 1.1 + 0.3, back) * gold;
          return q <= 0 ? null : (
            <g key={i}>
              <Glow x={x} y={y} r={150 * q} c="#ffe27a" o={0.9} />
              <circle cx={x} cy={y} r={80 * q * (1 + sn(t, 1.2, i * 0.1) * 0.05)} fill="none" stroke="#6a3a08" strokeWidth={14} opacity={0.35} />
              <circle cx={x} cy={y} r={80 * q * (1 + sn(t, 1.2, i * 0.1) * 0.05)} fill="none" stroke="#ffd23a" strokeWidth={9} />
              <path d={`M${x + 60} ${y - 80}l8 18l18 8l-18 8l-8 18l-8 -18l-18 -8l18 -8z`} fill="#fff6c0" transform={`rotate(${t * 40} ${x + 60} ${y - 54})`} />
            </g>
          );
        })}
        {/* water */}
        <ellipse
          cx={POND.x}
          cy={POND.y}
          rx={POND.rx - 20}
          ry={POND.ry - 6}
          fill="#3fb8ff"
          opacity={0.35 * pr(t, wat - 0.1, wat + 0.3) * (1 - 0.5 * pr(t, all, all + 0.5))}
          style={{mixBlendMode: 'screen'}}
        />
        {/* light */}
        <g opacity={pr(t, lig - 0.1, lig + 0.4)}>
          <circle cx={160} cy={120} r={140 + 8 * sn(t, 1)} fill="url(#gSun)" />
          {[...Array(7)].map((_, i) => {
            const a = 0.25 + i * 0.14 + sn(t, 5, i * 0.1) * 0.02;
            return (
              <path key={i} d={`M160 120L${160 + Math.cos(a) * 1400 - 30} ${120 + Math.sin(a) * 1400}L${160 + Math.cos(a) * 1400 + 30} ${120 + Math.sin(a) * 1400}Z`} fill="#fff6c0" opacity={0.16} />
            );
          })}
        </g>
        {/* air */}
        {[0, 1, 2].map((i) => {
          const q = pr(t, air - 0.1 + i * 0.12, air + 0.8 + i * 0.12),
            x = 300 + i * 420 + (((t - air) * 260) % 300),
            y = 200 + i * 90;
          return q <= 0 ? null : (
            <path
              key={i}
              d={`M${x} ${y}q80 -50 160 0t160 0q50 -40 20 -70q-30 -20 -50 10`}
              stroke="#bfe6ff"
              strokeWidth={9}
              fill="none"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={`${q} 2`}
              opacity={0.9 * (1 - 0.5 * arrows)}
            />
          );
        })}
        {/* acting on each other */}
        {ARR.map(([x1, y1, x2, y2], i) => {
          const q = pr(t, all + i * 0.25, all + 0.5 + i * 0.25),
            mx = (x1 + x2) / 2,
            my = Math.min(y1, y2) - 120;
          return q <= 0 ? null : (
            <g key={i}>
              <path d={`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`} stroke="#0b2531" strokeWidth={14} fill="none" opacity={0.4} pathLength={1} strokeDasharray={`${q} 2`} strokeLinecap="round" />
              <path d={`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`} stroke={i % 2 ? '#ffd23a' : '#7fd8ff'} strokeWidth={7} fill="none" pathLength={1} strokeDasharray={`${q} 2`} strokeLinecap="round" />
              <circle cx={mix(mix(x1, mx, q), mix(mx, x2, q), q)} cy={mix(mix(y1, my, q), mix(my, y2, q), q)} r={12} fill="#fff" stroke="#0b2531" strokeWidth={3} />
            </g>
          );
        })}
      </Garden>
      {/* soil: the ground opens like a pop-up book */}
      {soilUp > 0 && (
        <g transform={`translate(0 ${(1 - soilUp) * 300})`}>
          <path d={`M-20 1100V${930 + sn(t, 3) * 3}Q480 900 960 925T1940 915V1100Z`} fill="#8a5a2a" stroke="#4a2a08" strokeWidth={6} />
          <path d="M-20 1100V990Q480 970 960 985T1940 975V1100Z" fill="#6a4018" />
          {[...Array(16)].map((_, i) => (
            <ellipse key={i} cx={60 + i * 120 + rnd(i) * 40} cy={985 + rnd(i * 3) * 70} rx={16 + rnd(i * 5) * 14} ry={10 + rnd(i * 7) * 6} fill="#b8946a" stroke="#4a2a08" strokeWidth={3} />
          ))}
          {[300, 820, 1500].map((x, i) => (
            <path key={i} d={`M${x} 930q-20 50 10 90q20 30 -10 70M${x} 940q30 40 70 50`} stroke="#e8d0a0" strokeWidth={5} fill="none" />
          ))}
        </g>
      )}
      <Tag t={t} a={wat} b={all + 0.5} x={proj(v, POND.x, POND.y)[0]} y={proj(v, POND.x, POND.y)[1]} s={40} c="#1f6aa8">
        water
      </Tag>
      <Tag t={t} a={lig} b={all + 0.5} x={330} y={150} s={40} c="#1f6aa8">
        light
      </Tag>
      <Tag t={t} a={soil} b={all + 0.5} x={960} y={1010} s={40} c="#1f6aa8">
        soil
      </Tag>
      <Tag t={t} a={air} b={all + 0.5} x={1400} y={330} s={40} c="#1f6aa8">
        air
      </Tag>
      <Pop t={t} a={bio} b={wat - 0.1} x={960} y={140} s={130} c="#ffd23a" edge="#6a3a08">
        BIOTIC
      </Pop>
      <Pop t={t} a={bio + 0.3} b={wat - 0.1} x={960} y={265} s={58} c="#ffffff" edge="#6a3a08">
        living
      </Pop>
      <Pop t={t} a={abio} b={all + 0.3} x={960} y={140} s={130} c="#9fe0ff" edge="#0f3a6a">
        ABIOTIC
      </Pop>
      <Pop t={t} a={abio + 0.3} b={all + 0.3} x={960} y={265} s={58} c="#ffffff" edge="#0f3a6a">
        not living
      </Pop>
      <Confetti t={t} a={eco + 0.1} x={960} y={300} n={70} v={1400} life={3} />
      <Pop t={t} a={eco} x={960} y={150} s={140} c="#ffffff" edge="#1a5a2a">
        ECOSYSTEM
      </Pop>
    </g>
  );
};

/* giant steel tweezers, tips at x,y; open 0..1 */
const Tweezers: React.FC<{
  x: number;
  y: number;
  open: number;
  a?: number;
}> = ({x, y, open, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <defs>
      <linearGradient id="gSteel" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#7b8d98" />
        <stop offset=".45" stopColor="#f3f8fa" />
        <stop offset="1" stopColor="#8a9ca8" />
      </linearGradient>
    </defs>
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * (8 + open * 50)} 0L${d * (22 + open * 50)} -18L${d * 30} -620L${d * 4} -640L${d * (2 + open * 44)} -10Z`} fill="url(#gSteel)" stroke="#2e3c48" strokeWidth={5} />
    ))}
    <rect x={-34} y={-700} width={68} height={70} rx={20} fill="url(#gSteel)" stroke="#2e3c48" strokeWidth={5} />
  </g>
);

/* 9  So be careful what you pull out. Take away the fish, and you may take away the flowers, without ever touching one. */
const S9: React.FC<T> = ({t}) => {
  const pull = wd(9, 'pull'),
    take = wd(9, 'take'),
    fl = wd(9, 'flowers'),
    touch = wd(9, 'without') - 0.1;
  const v = fly(t, [
    [L(9) - 0.4, 960, 600, 1.2],
    [pull, 960, 560, 1.08],
    [take, 960, 560, 1.05],
    [fl, 960, 600, 1.1],
    [touch, 1100, 640, 1.2],
    [LE(9) + 1, 1120, 650, 1.24],
  ]);
  const grab = pr(t, pull - 0.5, pull, eio),
    lift = pr(t, take - 0.1, take + 0.6, ei);
  const KX = [260, 590, 920, 1250, 1580],
    KY = mix(380, 220, pr(t, touch - 0.6, touch, eio));
  const tug = (i: number) => {
    const d = t - pull - i * 0.13;
    return d < 0 ? 0 : Math.sin(d * 14) * Math.exp(-d * 3) * 60;
  };
  const shake = (i: number) => {
    const d = t - take - 0.3 - i * 0.35;
    return d < 0 ? 0 : Math.sin(d * 16) * Math.exp(-d * 4) * 40;
  };
  const wave = (i: number) => tug(i) + shake(i);
  const bare = pr(t, fl - 0.5, fl + 1.2, eio);
  const FX = KX[0],
    FY = KY - lift * 700;
  const swarm = pr(t, take + 0.6, take + 1.4);
  return (
    <g>
      <Paint />
      <Garden t={t} v={v} fish={0.55 * (1 - pr(t, take, take + 0.3))}>
        {[...Array(8)].map((_, i) => (
          <Dragonfly
            key={i}
            t={t}
            x={300 + rnd(i * 3) * 1300 + Math.cos(t + i) * 80}
            y={460 + rnd(i * 5) * 240 + Math.sin(t * 1.3 + i) * 30}
            w={110 + rnd(i) * 60}
            hover={1}
            seed={i + 3}
            flip={i % 2 === 0}
            o={pr(t, take + 0.6 + i * 0.08, take + 0.9 + i * 0.08)}
            spread={1}
          />
        ))}
        {[0, 1, 2].map((i) => {
          const q = pr(t, take + 0.9 + i * 0.15, take + 1.6 + i * 0.15, ei);
          return (
            <Bee
              key={i}
              t={t}
              x={[480, 1100, 1500][i] + q * (i === 0 ? -900 : 900)}
              y={[620, 560, 700][i] - q * 300}
              w={120}
              flip={i === 0 && q > 0}
              seed={i + 21}
              o={1 - pr(t, take + 1.4, take + 1.8)}
            />
          );
        })}
        <Ripples t={t} a={take + 0.1} x={POND.x} y={POND.y} r={400} />
        {/* the bare garden spreads out from the pond */}
        {bare > 0 && (
          <g>
            <clipPath id="s9bare">
              <ellipse cx={POND.x} cy={POND.y - 60} rx={bare * 1500} ry={bare * 1100} />
            </clipPath>
            <g clipPath="url(#s9bare)">
              <Pic id="pondbare" x={-96} y={-54} w={2112} />
              <Glints t={t} />
            </g>
          </g>
        )}
        <Her t={t} id="puzzled" x={1500} y={1090} gh={600} mood={t > touch + 0.4 ? 'shock' : 'worry'} lx={-0.5} o={pr(t, touch - 0.3, touch + 0.1)} />
      </Garden>
      <g>
        <Thread t={t} pts={[[FX, FY + wave(0)], ...KX.slice(1).map((x, i) => [x, KY + wave(i + 1)] as [number, number])]} sag={34} w={6} pins={false} />
        {KX.map((x, i) =>
          i === 0 ? (
            <Badge key={i} t={t} who="fish" x={FX} y={FY + wave(0)} r={86} seed={1} />
          ) : (
            <g key={i}>
              <Badge
                t={t}
                who={(['fish', 'larva', 'dragonfly', 'bee', 'flower'] as Who[])[i]}
                x={x}
                y={KY + wave(i)}
                r={86}
                seed={i + 1}
                tint={t > take + 0.3 + i * 0.35 ? (i < 3 ? '#3cc26a' : '#ff5a4a') : '#ff7a5a'}
              />
              <MoreLess x={x + 72} y={KY + wave(i) + 56} up={i < 3} p={pr(t, take + 0.3 + i * 0.35, take + 0.65 + i * 0.35, lin)} s={0.8} />
            </g>
          ),
        )}
        <Tweezers x={FX} y={FY - 70 + (1 - grab) * -700} open={1 - pr(t, pull - 0.15, pull + 0.05)} />
      </g>
      <Pop t={t} a={wd(9, 'careful')} b={take - 0.1} x={960} y={150} s={100} c="#ffffff" edge={RED}>
        CAREFUL!
      </Pop>
      <Pop t={t} a={touch + 0.2} x={700} y={960} s={90} c="#ffffff" edge="#0f4a5a">
        NOT ONE TOUCHED
      </Pop>
    </g>
  );
};

/* 10  Next time you walk past a pond with flowers all around it, look down. Somewhere under the water, a fish is having lunch. */
const S10: React.FC<T> = ({t}) => {
  const look = wd(10, 'look'),
    dive = wd(10, 'down') + 0.25,
    lunch = wd(10, 'lunch'),
    rise = lunch + 0.7,
    card = LE(10) + 1.6;
  const walkP = pr(t, L(10) - 0.4, look - 0.15, lin),
    hx = mix(260, 760, walkP),
    step = t < look - 0.15 ? Math.abs(Math.sin(walkP * Math.PI * 7)) * 10 : 0;
  const gv = fly(t, [
    [L(10) - 0.4, 560, 720, 1.25],
    [look - 0.2, 860, 730, 1.3],
    [look + 0.2, 880, 820, 1.55],
    [dive + 0.5, 900, 930, 2.2],
  ]);
  const sink = pr(t, dive, dive + 0.8, eio);
  const up = pr(t, rise, rise + 1.4, eio);
  const uv = fly(t, [
    [dive, 960, 500, 1.4],
    [dive + 1.2, 900, 620, 1.15],
    [rise, 880, 640, 1.2],
    [rise + 1.4, 900, 640, 1.06],
    [117, 960, 640, 1.12],
  ]);
  const fx = 560 + Math.cos((t - dive) * 0.45) * 90,
    fy = 760 + Math.sin((t - dive) * 0.9) * 26;
  const ROWS = [
    'Fish eat dragonfly larvae.',
    'Fewer dragonflies: more bees.',
    'More bees: more seeds and flowers.',
    'Living parts are biotic.',
    'Water, light, soil, air: abiotic.',
    'Together: an ecosystem.',
  ];
  const cp = pr(t, card, card + 0.6, eo);
  return (
    <g>
      <Paint />
      {sink < 1 && (
        <g>
          <Garden t={t} v={gv}>
            <Her t={t} id={t > look - 0.15 ? 'crouch' : 'strollby'} x={hx} y={1060} gh={680} mood={t > look ? 'happy' : 'happy2'} lx={0.6} ly={t > look ? 0.6 : 0} bob={step} />
          </Garden>
          <Layer v={gv} d={1.35}>
            <Bush t={t} id="s10f1" x={1250} y={1240} w={620} bloom={1} />
            <Bush t={t} id="s10f2" x={140} y={1230} w={560} bloom={1} flip />
          </Layer>
        </g>
      )}
      <Surface t={t} id="s10s" y={mix(1160, -60, sink)}>
        <Meadow t={t} v={{cx: 960, cy: 540 + (1 - up) * 300, z: 1.08}} />
        <Surface t={t} id="s10u" y={mix(-60, 470, up)} amp={14}>
          <Under t={t} v={uv}>
            <Fish t={t} id="s10f" x={fx} y={fy} w={420} mood={t > lunch ? (t > lunch + 1.5 && t % 6 < 3 ? 'chew' : 'happy') : 'chew'} flip={Math.sin((t - dive) * 0.45) > 0.6} />
            {[0, 1].map((i) => {
              const a = wd(10, 'fish') + i * 3.5,
                q = (t - a) / 3;
              return q > 0 && q < 1 ? <Bubble key={i} x={fx + 200 + sn(t, 0.8) * 10} y={fy - 20 - q * 700} r={16 + q * 6} /> : null;
            })}
            <Weeds t={t} xs={[60, 140, 220]} y={1120} h={520} seed={11} />
            {[0, 1].map((i) => {
              const a = wd(10, 'under') + i * 0.9,
                q = pr(t, a, a + 0.3, back) * (1 - pr(t, a + 1.1, a + 1.4));
              const [mx, my] = mouth(fx, fy, 420, 0, Math.sin((t - dive) * 0.45) > 0.6);
              return q > 0 ? (
                <text
                  key={i}
                  x={mx + (i ? 40 : -60)}
                  y={my - 90 - i * 40}
                  fontFamily={fontFamily}
                  fontWeight={800}
                  fontSize={44 * q}
                  fill="#fffbe0"
                  stroke="#0f4a5a"
                  strokeWidth={8}
                  paintOrder="stroke"
                  textAnchor="middle"
                >
                  munch
                </text>
              ) : null;
            })}
          </Under>
        </Surface>
      </Surface>
      <Golden o={0.85 * (1 - sink)} />
      {cp > 0 && (
        <g opacity={cp} transform={`translate(${(1 - cp) * 80} 0)`}>
          <rect x={960} y={150} width={900} height={800} rx={36} fill="#0b2531" opacity={0.22} transform="translate(10 14)" />
          <rect x={960} y={150} width={900} height={800} rx={36} fill="url(#gCard)" stroke="#ffcf3a" strokeWidth={6} />
          <rect x={960} y={150} width={900} height={110} rx={36} fill="#ffcf3a" />
          <rect x={960} y={220} width={900} height={40} fill="#ffcf3a" />
          <text x={1410} y={228} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={58} fill="#5a2a00">
            REMEMBER
          </text>
          {ROWS.map((r, i) => {
            const q = pr(t, card + 0.5 + i * 0.35, card + 0.85 + i * 0.35, eo);
            return (
              <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
                <circle cx={1020} cy={330 + i * 104} r={28} fill={i < 3 ? '#ff7a5a' : i < 5 ? '#3fa9e0' : '#3cc26a'} />
                <text x={1020} y={342 + i * 104} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#fff">
                  {i + 1}
                </text>
                <text x={1068} y={344 + i * 104} fontFamily={fontFamily} fontWeight={800} fontSize={39} fill="#0b2531">
                  {r}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#7fe0f0', 1150, 820]},
  {C: S2, from: ['#ffd23a', 1500, 800]},
  {C: S3, from: ['#ffcf3a', 960, 540]},
  {C: S4, from: ['#7fe8c8', 960, 540]},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#7fe0f0', 960, 540]},
  {C: S7, from: ['#ffd23a', 960, 540]},
  {C: S8, k: 'dis'},
  {C: S9, k: 'dis'},
  {C: S10, k: 'dis'},
];
