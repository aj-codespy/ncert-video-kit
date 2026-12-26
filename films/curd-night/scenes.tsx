// "The Night Shift in Your Kitchen"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, L, LE, Layer, Motes, Place, Point, Pop, Rays, Recap, Shimmer, Spark, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Acid, BH, Bed, Bowl, Bubble, Crew, DOOR, Earth, Germ, Globe, Hall, INKY, Iris, Jug, Kid, Kitchen, Lacto, Meter, NAVY, Near, Count, Dust, NotToScale, Paint, Peel, Pond, Pool, RIM, SPOT, Samosa, Ship, Slice, Snow, Soily, Splitter, Swell, Yeast, Zs, arc, at, lin, pin, popIn, type Feel, type PondKind, type Pose} from './cast';

type T = {t: number};
const BOY = 950, // how tall the boy is drawn in the kitchen
  FEET = 1140; // his feet are hidden behind the front table

/* the dark room where the boy sleeps; the kitchen glows behind the door */
const Bedroom: React.FC<{t: number; v: View; kv: View}> = ({t, v, kv}) => {
  const {x, y} = DOOR,
    w = 250,
    top = 210;
  return (
    <g>
      <Kitchen t={t} v={kv} />
      <Layer v={v} d={0.85}>
        <path fillRule="evenodd" d={`M-900 -900H3000V2000H-900ZM${x - w} 1010V${top + 170}Q${x - w} ${top} ${x} ${top - 60}Q${x + w} ${top} ${x + w} ${top + 170}V1010Z`} fill="url(#pWall)" />
        {[...Array(70)].map((_, i) => {
          const X = -300 + (i % 14) * 190 + (Math.floor(i / 14) % 2) * 95,
            Y = 40 + Math.floor(i / 14) * 190;
          return X > x - w - 90 && X < x + w + 90 ? null : <Spark key={i} x={X} y={Y} r={26} c="#2c5670" o={0.7} />;
        })}
        <path d={`M${x - w} 1010V${top + 170}Q${x - w} ${top} ${x} ${top - 60}Q${x + w} ${top} ${x + w} ${top + 170}V1010`} fill="none" stroke={INKY} strokeWidth={62} />
        <path d={`M${x - w} 1010V${top + 170}Q${x - w} ${top} ${x} ${top - 60}Q${x + w} ${top} ${x + w} ${top + 170}V1010`} fill="none" stroke="#9a5f36" strokeWidth={46} />
        <path d={`M${x - w - 10} 1010V${top + 170}Q${x - w - 10} ${top - 8} ${x} ${top - 70}`} fill="none" stroke="#d99a5c" strokeWidth={9} />
        {/* marigolds over the door */}
        {[...Array(15)].map((_, i) => {
          const q = i / 14,
            X = x - w + q * 2 * w,
            Y = top + 26 + Math.sin(q * Math.PI * 3) ** 2 * 44 + sn(t, 3, q) * 3;
          return <circle key={i} cx={X} cy={Y} r={19} fill={i % 2 ? '#ffb52e' : '#ef6a2e'} stroke={INKY} strokeWidth={4} />;
        })}
        <rect x={-900} y={1006} width={3900} height={900} fill="#2a1c2c" />
        <polygon points={`${x - w + 30},1010 ${x + w - 30},1010 ${x + w - 260},1300 ${x - w - 500},1300`} fill="#ffca7a" opacity=".3" />
        {/* a kite and a picture on the wall */}
        <g transform={`translate(150 230) rotate(${-12 + sn(t, 4) * 2})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
          <path d="M0 -110L86 0L0 120L-86 0Z" fill="#ef6a55" />
          <path d="M0 -110V120M-86 0Q0 -40 86 0" fill="none" />
          <path d={`M0 120q${30 + sn(t, 2) * 10} 40 0 80t0 80`} fill="none" stroke="#ffd98a" />
        </g>
        <g transform="translate(900 330)" stroke={INKY} strokeWidth={7}>
          <rect x={-105} y={-84} width={210} height={168} rx={8} fill="#c98a4a" />
          <rect x={-86} y={-66} width={172} height={132} fill="#7cc3da" />
          <path d="M-86 66L-30 -10L10 34L40 4L86 66Z" fill="#3f8a6a" />
          <circle cx={44} cy={-32} r={17} fill="#ffd23a" />
        </g>
      </Layer>
      <Layer v={v}>
        <Bed t={t} x={560} y={905} k={0.96} />
      </Layer>
      <polygon points={`0,0 700,0 1500,1080 300,1080`} fill="#a9c8ff" opacity={0.07 + 0.015 * sn(t, 4)} />
      <Motes t={t} n={22} c="#cfe0ff" o={0.4} r={3} />
    </g>
  );
};
/* the crew standing on the spoon, with the kitchen behind them */
const SPOONERS: [number, number, number, Pose, Feel][] = [
  [-430, -58, 150, 'walk', 'go'], [-300, -94, 172, 'hammer', 'go'], [-165, -84, 160, 'wave', 'joy'], [150, -92, 176, 'hug', 'sly'], [290, -90, 158, 'up', 'joy'], [420, -58, 146, 'walk', 'shock'],
  [-370, 22, 214, 'walk', 'sly'], [-190, 40, 236, 'salute', 'go'], [225, 42, 232, 'wave', 'joy'], [385, 20, 208, 'hammer', 'go'],
];
const OnSpoon: React.FC<{t: number; v: View; on: (i: number) => number; heroPose?: Pose; heroFeel?: Feel; act?: boolean; kv: View; night?: number}> = ({t, v, on, heroPose = 'hug', heroFeel = 'go', act, kv, night = 0.55}) => (
  <g>
    <Kitchen t={t} v={kv} dim={0.25} />
    <Pool x={1100} y={330} r={900} o={0.35} />
    <rect width={1920} height={1080} fill="#0a1030" opacity={night} />
    <Layer v={v}>
      <g transform={`translate(0 ${sn(t, 2.9) * 12}) rotate(${sn(t, 3.7) * 1.2} 960 820)`}>
        <Ship t={t} x={960} y={800} w={1330}>
          {SPOONERS.map(([x, y, h, pose, feel], i) => {
            const o = on(i + 1),
              hop = Math.abs(sn(t, 0.8 + rnd(i) * 0.4, rnd(i * 3))) * (act && (i === 2 || i === 4 || i === 8) ? 26 : 0);
            return (
              <Lacto key={i} t={t} x={x} y={y} h={h} seed={i * 2.3 + 1} sil={o < 0.5} lamp={o} feel={act && i === 1 ? 'eat' : feel} pose={pose} hit={pose === 'hammer' ? Math.max(0, sn(t, 0.8, i * 0.3)) : 0} up={hop} look={x < 0 ? 0.6 : -0.6} />
            );
          })}
          <Lacto t={t} x={14} y={62} h={306} seed={7} boss sil={on(0) < 0.5} lamp={on(0)} pose={heroPose} feel={heroFeel} look={0.1} />
        </Ship>
      </g>
    </Layer>
    <Motes t={t} n={26} c="#ffe9b0" r={5} o={0.5} />
  </g>
);

/* 0  Last night, while you were asleep, millions of workers got into your kitchen ... So who are they? */
const S0: React.FC<T> = ({t}) => {
  const go = wd(0, 'asleep') + 0.45,
    mil = wd(0, 'millions'),
    breakIn = wd(0, 'break') - 0.1,
    you = wd(0, 'You', 2) - 0.15,
    spoon = wd(0, 'spoon') - 0.1,
    who = wd(0, 'who');
  const v = fly(t, [[0, 640, 640, 1.42], [1.5, 760, 600, 1.16], [go, 900, 570, 1.08], [go + 1.15, 1330, 600, 4.6]]),
    kv = fly(t, [[0, 1010, 560, 1.02], [go, 1060, 560, 1.06], [go + 1.2, 1230, 600, 1.35], [breakIn - 0.3, 1040, 560, 1.18], [breakIn, 1010, 540, 1.12], [you, 1010, 540, 1.16]]),
    bv = knock(fly(t, [[you, 1060, 590, 1.2], [spoon - 0.25, 1090, 590, 1.32], [spoon + 0.3, 1158, 604, 6]]), t, you + 0.05, 8),
    sv = fly(t, [[spoon, 960, 700, 1.7], [spoon + 0.8, 960, 640, 1.05], [who, 960, 640, 1.08], [LE(0) + 0.6, 965, 610, 1.3]]);
  const inKitchen = t > go + 1.0,
    caught = t > breakIn,
    walk = (Math.min(t, breakIn) - go) * 150,
    enter = pr(t, spoon + 0.02, spoon + 0.42, ei),
    [tx, ty] = pin(bv, 1158, 604);
  return (
    <g>
      <Paint />
      {!inKitchen && <Bedroom t={t} v={v} kv={kv} />}
      {inKitchen && t < you && (
        <g>
          <Kitchen
            t={t}
            v={kv}
            lamp={1}
            back={
              <g>
                {/* huge shadows on the tiled wall, thrown by the lamp */}
                {[0, 1, 2, 3, 4].map((i) => {
                  const x = -150 + i * 400 + walk - 260;
                  return <Lacto key={i} t={caught ? breakIn : t} x={x} y={856} h={[560, 470, 610, 500, 560][i] + (caught ? 26 * arc(t, breakIn, breakIn + 0.3) : 0)} ghost="#0a1430" o={0.74} seed={i * 1.9} go={caught ? 0 : 1} pace={1.4} pose={caught ? 'up' : i % 2 ? 'hammer' : 'walk'} hit={i % 2 ? Math.max(0, sn(t, 1.1, i)) : 0} />;
                })}
                {/* and a line of tiny lamps along the counter */}
                {[...Array(46)].map((_, i) => {
                  const x = i * 44 + walk * 0.7 - 260,
                    b = Math.abs(sn(caught ? breakIn : t, 0.5, i * 0.31)) * 5;
                  return x > 1990 ? null : (
                    <g key={i}>
                      <circle cx={x} cy={842 - b} r={25} fill="url(#pLight)" />
                      <Lacto t={t} x={x} y={856 - b} h={27} sil seed={i} go={caught ? 0 : 1} pose={caught ? 'up' : 'walk'} />
                    </g>
                  );
                })}
              </g>
            }
          />
          {/* the police light finds them */}
          {caught && (
            <g>
              <path fillRule="evenodd" d={`M-10 -10H1930V1090H-10ZM${960 + sn(t, 1.4) * 60 - 560} 520a560 430 0 1 0 1120 0a560 430 0 1 0 -1120 0Z`} fill="#050a20" opacity=".72" />
              <Pop t={t} a={breakIn} b={you} x={960} y={300} s={150} c="#ffffff" r={-5}>
                BREAK-IN?
              </Pop>
              <Cross t={t} a={wd(0, 'in') + 0.1} b={you} x={960} y={540} s={150} />
            </g>
          )}
          <NotToScale t={t} a={mil} b={breakIn} />
        </g>
      )}
      {t >= you && enter < 1 && (
        <g>
          <Kitchen t={t} v={bv}>
            <Bowl t={t} {...SPOT} steam={0.8} />
            <Kid t={t} id="spoon" x={965} y={FEET + 60 * (1 - pr(t, you, you + 0.35, back))} gh={BOY} mood={t > you + 0.9 ? 'happy2' : 'sly'} lx={t > you + 0.9 ? 0.7 : -0.1} ly={t > you + 0.9 ? 0.8 : 0} />
            {[...Array(9)].map((_, i) => (
              <Lacto key={i} t={t} x={1132 + i * 6.6} y={601 + (i % 2) * 3} h={19} seed={i} pose={i % 3 === 1 ? 'wave' : 'walk'} feel="joy" />
            ))}
            <Pool x={1158} y={594} r={70} o={0.8} />
          </Kitchen>
          <NotToScale t={t} a={you + 0.4} b={spoon} />
        </g>
      )}
      <Iris id="i0" x={tx} y={ty} p={enter}>
        <OnSpoon t={t} v={sv} kv={{cx: 1230, cy: 480, z: 1.7}} on={(i) => 0} heroPose={t > who ? 'hug' : 'walk'} />
        <Pop t={t} a={who} x={960} y={170} s={150} c={GOLD}>
          who are they?
        </Pop>
      </Iris>
    </g>
  );
};

/* 1  They are microorganisms: living things so small that nobody had ever seen one until the sixteen sixties. */
const S1: React.FC<T> = ({t}) => {
  const lights = wd(1, 'are'),
    word = wd(1, 'microorganisms'),
    out = wd(1, 'so') - 0.45,
    nobody = wd(1, 'nobody'),
    old = wd(1, 'until') - 0.1;
  const v = fly(t, [[L(1) - 0.4, 965, 610, 1.3], [lights, 965, 600, 1.34], [word + 0.3, 960, 630, 1.04], [out, 960, 650, 1.1], [out + 0.5, 975, 740, 2]]);
  /* one long pull back: the worker is 300 px tall, the grain of salt a hundred times taller */
  const far = kf(t, [[out + 0.1, 0], [wd(1, 'small') + 0.05, 1.52], [nobody - 0.35, 1.72], [nobody + 0.65, 2.92]], eio),
    S = Math.pow(10, -far),
    ax = 700,
    ay = 850 + 160 * pr(far, 1.9, 2.7),
    X = (x: number) => ax + x * S,
    Y = (y: number) => ay + y * S,
    side = 30000,
    kit = cl((far - 1.95) / 0.7),
    kz = Math.max(1.04, mix(6, 1.12, pr(kit, 0, 1, lin)));
  const boy = pr(t, nobody + 0.1, nobody + 0.6, back),
    p1 = pr(t, out, out + 0.45, ei),
    p2 = pr(t, old, old + 0.55, ei);
  const yr = Math.round(mix(1990, 1660, pr(t, old + 0.15, wd(1, 'sixteen') + 0.25, eo)) / 10) * 10;
  const sv = fly(t, [[old, 1090, 560, 1.32], [LE(1), 1030, 600, 1.12]]);
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <g>
          <OnSpoon t={t} v={v} kv={{cx: 1230, cy: 480, z: 1.7}} night={mix(0.55, 0.06, pr(t, lights, lights + 0.3))} on={(i) => (t > lights + i * 0.045 ? 1 : 0)} heroPose={t > word ? 'salute' : t > lights ? 'up' : 'hug'} heroFeel={t < lights + 0.4 ? 'shock' : 'joy'} act={t > lights} />
          {t > lights && t < lights + 0.16 && <rect width={1920} height={1080} fill="#fff7d0" opacity={0.75 * (1 - (t - lights) / 0.16)} />}
          <Pop t={t} a={word} b={out + 0.1} x={960} y={165} s={128} c={GOLD}>
            microorganisms
          </Pop>
        </g>
      )}
      {p1 > 0 && p2 < 1 && (
        <Iris id="i1" x={960} y={740} p={p1}>
          <Kitchen t={t} v={{cx: 1000, cy: mix(860, 600, kit), z: kz}}>
            <g opacity={cl(kit * 1.6 - 0.6)}>
              <Kid t={t} id="spoon" x={820} y={FEET + 700 * (1 - boy)} gh={BOY} mood={t > nobody + 0.8 ? 'worry' : 'calm'} lx={0.75 + 0.25 * sn(t, 0.9)} ly={0.9} />
            </g>
          </Kitchen>
          {/* close up, the counter is a wide pale desert */}
          <g opacity={1 - pr(kit, 0, 0.55, lin)}>
            <Kitchen t={t} v={{cx: 1210, cy: 620, z: 2.4}} dim={0.3} />
            <path d={`M-20 ${Math.max(620, Y(-40)) - 40}Q500 ${Y(-60) - 70} 1000 ${Y(-30) - 60}T1940 ${Y(-50) - 50}V1100H-20Z`} fill="#9c8f86" stroke={INKY} strokeWidth={6} />
            {[...Array(34)].map((_, i) => {
              const q = 1 - ((far * 0.9 + rnd(i * 3)) % 1),
                gx = 960 + (rnd(i) - 0.5) * 2600 * q;
              return <ellipse key={i} cx={gx} cy={Y(0) + 26 + rnd(i * 5) * 230 * q} rx={60 * q} ry={9 * q} fill="#d9cbb8" opacity={0.7 * Math.sin(q * Math.PI)} />;
            })}
          </g>
          {/* the grain of salt */}
          {[[260, 0, 1], [-60000, 5200, 0.8], [52000, 7000, 0.9], [-34000, -5000, 0.7], [92000, -3000, 1.1], [-104000, -1000, 0.9], [20000, 14000, 0.75], [-70000, 15000, 1], [128000, 9000, 0.8], [150000, -2000, 0.7]].map(([gx, gy, k], i) => {
            const s = side * k * S,
              x = X(gx),
              y = Y(gy) + 4;
            if (x > 2400 || x + s * 1.4 < -300) return null;
            return (
              <g key={i} stroke="#6f8ba6" strokeWidth={cl(s * 0.01, 1, 9)} strokeLinejoin="round">
                <ellipse cx={x + s * 0.6} cy={y + s * 0.02} rx={s * 0.86} ry={s * 0.07} fill="#24160e" opacity=".3" stroke="none" />
                <path d={`M${x + s} ${y}L${x + s * 1.34} ${y - s * 0.2}V${y - s * 1.18}L${x + s} ${y - s}Z`} fill="url(#pSalt2)" />
                <path d={`M${x} ${y - s}L${x + s * 0.36} ${y - s * 1.18}H${x + s * 1.34}L${x + s} ${y - s}Z`} fill="#ffffff" />
                <rect x={x} y={y - s} width={s} height={s} fill="url(#pSalt)" />
                <g stroke="none">
                  <path d={`M${x} ${y - s}L${x + s * 0.34} ${y - s * 0.66}L${x + s * 0.34} ${y}H${x}Z`} fill="#ffffff" opacity=".4" />
                  <path d={`M${x + s} ${y - s}L${x + s * 0.34} ${y - s * 0.66}L${x + s * 0.62} ${y}H${x + s}Z`} fill="#7ea6cb" opacity=".22" />
                  <path d={`M${x + s * 0.34} ${y - s * 0.66}L${x + s * 0.62} ${y}H${x + s * 0.34}Z`} fill="#ffffff" opacity=".28" />
                </g>
                <g stroke="none">{s > 30 && s < 3000 && <Spark x={x + s * 0.8} y={y - s * 0.86} r={s * 0.16 * Math.abs(sn(t, 1.3, i * 0.3))} c="#ffffff" />}</g>
                {s < 5000 && <path d={`M${x + s * 0.12} ${y - s * 0.2}V${y - s * 0.86}H${x + s * 0.6}`} stroke="#fff" strokeWidth={s * 0.03} fill="none" strokeLinecap="round" />}
              </g>
            );
          })}
          {/* marks on the cliff, so that it is a wall and not a blank page */}
          {far < 0.9 &&
            [...Array(16)].map((_, i) => {
              const cx = X(420 + rnd(i) * 1900),
                cy = Y(-60 - rnd(i * 3) * 1500),
                w = (120 + 240 * rnd(i * 5)) * S;
              return <path key={i} d={`M${cx} ${cy}l${w} ${-w * 0.9}l${w * 0.7} ${w * 0.5}l${-w * 0.9} ${w * 0.9}Z`} fill={i % 2 ? '#ffffff' : '#86abcd'} opacity=".34" />;
            })}
          {S * 300 > 3 && <Lacto t={t} x={X(0)} y={Y(0)} h={300 * S} seed={7} boss pose="wave" feel={t > wd(1, 'small') ? 'shock' : 'joy'} look={0.9} ly={-0.9} />}
          <Point t={t} a={wd(1, 'small') - 0.05} b={nobody} x={X(0) + 4} y={Y(0) - 300 * S - 6} dx={-190} dy={-170} s={54}>
            our worker
          </Point>
          <Point t={t} a={wd(1, 'small') + 0.25} b={nobody} x={X(side * 0.55)} y={Y(-side * 0.72)} dx={250} dy={-190} s={54} c="#e4f1ff">
            a grain of salt
          </Point>
          <Point t={t} a={nobody + 0.6} b={old + 0.1} x={X(18000)} y={Y(-20000)} dx={330} dy={-190} s={52} c="#e4f1ff">
            the salt
          </Point>
          {t > nobody + 0.75 && (
            <Txt x={880 + sn(t, 1) * 10} y={250} s={150 * popIn(t, nobody + 0.75)} c={GOLD}>
              ?
            </Txt>
          )}
        </Iris>
      )}
      {p2 > 0 && (
        <Iris id="i2" x={960} y={560} p={p2} c="#ffcf7a">
          <Study t={t} v={sv} />
          <Pop t={t} a={old + 0.12} x={1390} y={290} s={190} c={GOLD} r={-3}>
            {`${yr}s`}
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* the study with its brass microscope. built 0..3 = lenses that have clicked in */
const MIC = {x: 890, y: 1000};
const Study: React.FC<{t: number; v: View; built?: number; drop?: number}> = ({t, v, built = 0, drop = 1}) => (
  <g>
    <Place id="study" v={v} d={1}>
      {[[36, 610, 150], [144, 520, 170], [250, 600, 150], [500, 590, 260], [1253, 330, 170], [1764, 320, 170]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r * (1 + 0.07 * sn(t, 0.45 + rnd(i) * 0.4, i * 0.3))} fill="url(#pLight)" opacity={0.7} />
      ))}
      <g transform={`translate(${MIC.x} ${MIC.y})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
        <ellipse cx={20} cy={6} rx={230} ry={22} fill="#120805" opacity=".5" stroke="none" />
        <path d="M-180 0Q-184 -42 -130 -46H130Q184 -42 180 0Q0 22 -180 0Z" fill="url(#pBrass)" />
        <path d="M112 -44Q250 -200 120 -520L84 -510Q186 -210 66 -44Z" fill="url(#pBrassH)" />
        <rect x={-120} y={-150} width={250} height={24} rx={10} fill="url(#pBrass)" />
        <path d="M-90 -46V-126M100 -46V-126" stroke="url(#pBrassH)" strokeWidth={20} />
        {/* the tube is cut open so that we can see the lenses */}
        <path d="M-74 -640L-60 -330L-26 -230H26L60 -330L74 -640Z" fill="#241008" />
        {[[-590, 64], [-440, 58], [-296, 42]].map(([y, w], i) => {
          const q = eo(cl(built - i)),
            X = (1 - q) * (i % 2 ? -560 : 620),
            Y = y - (1 - q) * 180 - Math.sin(q * Math.PI) * 120;
          return q <= 0 ? null : (
            <g key={i} transform={`translate(${X} ${Y}) rotate(${(1 - q) * (i % 2 ? -300 : 300)})`}>
              <ellipse rx={w} ry={24} fill="#bfeaf5" fillOpacity=".85" stroke="#3a7f9a" strokeWidth={5} />
              <path d={`M${-w * 0.6} -6Q0 -20 ${w * 0.5} -9`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>
          );
        })}
        {built >= 2.9 && <polygon points="-58,-590 58,-590 40,-296 8,-150 -8,-150 -40,-296" fill="#fff0a0" opacity={0.5 + 0.08 * sn(t, 0.7)} stroke="none" />}
        <path d="M-74 -640L-60 -330L-26 -230H-8L-38 -334L-48 -640ZM74 -640L60 -330L26 -230H8L38 -334L48 -640Z" fill="url(#pBrassH)" />
        <path d="M-92 -640H92V-672Q0 -694 -92 -672Z" fill="url(#pBrass)" />
        <path d="M-70 -470H-55M70 -470H55" stroke="#fff3c0" />
        <circle cx={118} cy={-420} r={30} fill="url(#pBrass)" />
        {/* the drop of water on its glass plate */}
        <rect x={-96} y={-162} width={200} height={13} rx={5} fill="#cfeef5" fillOpacity=".9" strokeWidth={4} />
        <g transform={`translate(0 -161) scale(${drop} ${drop * (1 + sn(t, 0.9) * 0.05)})`}>
          <path d="M-46 0Q-44 -44 0 -46Q44 -44 46 0Z" fill="#5fd0d8" stroke="#0c4a5e" strokeWidth={5} />
          <path d="M-28 -12Q-26 -30 -8 -34" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={-24 + i * 12 + sn(t, 0.7, i * 0.3) * 6} cy={-14 - sn(t, 0.9, i * 0.4) * 7} r={3} fill="#0c4a3e" stroke="none" />
          ))}
        </g>
      </g>
    </Place>
    <rect width={1920} height={1080} fill="#120a20" opacity=".12" />
    <Motes t={t} n={34} c="#ffdf9a" o={0.55} r={3.6} />
  </g>
);

/* 2  Then people made better lenses, and looked closely at a drop of water. It was crowded. */
const CROWD: [PondKind, number, number, number, number][] = [
  ['slipper', 330, 330, 122, -14], ['ball', 690, 270, 108, 0], ['bell', 1010, 330, 108, 6], ['boat', 1360, 250, 112, 10], ['blob', 1660, 390, 120, 0],
  ['spiral', 270, 610, 92, 12], ['blob', 560, 560, 128, 0], ['boat', 830, 620, 116, -18], ['slipper', 1180, 560, 128, 10], ['bell', 1480, 610, 108, -8], ['ball', 1740, 690, 104, 0],
  ['bell', 270, 850, 114, 8], ['slipper', 640, 860, 134, 6], ['ball', 960, 860, 122, 0], ['spiral', 1290, 830, 104, -8], ['blob', 1590, 890, 128, 0], ['boat', 420, 1010, 110, 12], ['spiral', 1010, 1030, 100, 4], ['slipper', 1360, 1020, 118, -6],
];
const S2: React.FC<T> = ({t}) => {
  const lens = wd(2, 'people') - 0.15,
    look = wd(2, 'looked'),
    dive = wd(2, 'drop') - 0.1,
    crowd = wd(2, 'crowded') - 0.28;
  const v = knock(knock(knock(fly(t, [[L(2) - 0.4, 1030, 600, 1.12], [lens, 1020, 570, 1.1], [look - 0.1, 940, 600, 1.2], [dive - 0.35, 890, 800, 2.2], [dive + 0.35, 890, 818, 11]]), t, lens + 0.55, 7), t, lens + 1.1, 7), t, lens + 1.65, 9);
  const built = cl((t - lens) / 0.56, 0, 3),
    p = pr(t, dive - 0.05, dive + 0.45, ei),
    w = knock(fly(t, [[dive, 960, 420, 1.8], [dive + 0.9, 960, 540, 1.12], [crowd + 0.3, 960, 540, 1.06], [LE(2) + 0.6, 960, 600, 1.2]]), t, crowd + 0.25, 18),
    eye = pr(t, crowd + 0.35, crowd + 0.75, back);
  const [dx, dy] = pin(v, 890, 818);
  return (
    <g>
      <Paint />
      {p < 1 && <Study t={t} v={v} built={built} />}
      {t < look + 0.3 && (
        <Pop t={t} a={wd(2, 'lenses')} b={look + 0.3} x={1440} y={250} s={92} c="#c9f2ff">
          better lenses
        </Pop>
      )}
      <Iris id="i3" x={dx} y={dy} p={p} c="#c9f6ff">
        <Place id="dropworld" v={w} d={0.5} />
        <Rays x={960} y={-220} c="#c9fff0" o={0.12} a={90 + t * 3} />
        <Layer v={w}>
          {/* more of them behind, squeezed into the gaps */}
          {[...Array(24)].map((_, i) => {
            const q = pr(t, crowd - 0.05 + rnd(i) * 0.3, crowd + 0.35 + rnd(i) * 0.3, back),
              x = 60 + (i % 8) * 258 + (Math.floor(i / 8) % 2) * 120,
              y = 420 + Math.floor(i / 8) * 260;
            return q <= 0 ? null : <Pond key={'b' + i} t={t} kind={(['ball', 'slipper', 'boat', 'blob', 'spiral', 'bell'] as PondKind[])[(i * 5) % 6]} x={x + (x < 960 ? -1 : 1) * 1300 * (1 - q)} y={y + sn(t, 1.4, rnd(i)) * 12} r={62} seed={i + 40} a={(rnd(i * 3) - 0.5) * 50} feel="go" lx={sn(t, 2, i)} />;
          })}
          {CROWD.map(([kind, x, y, r, a], i) => {
            const first = i === 13,
              q = first ? 1 : pr(t, crowd + rnd(i * 3) * 0.22, crowd + 0.3 + rnd(i * 3) * 0.22, back),
              g = Math.atan2(y - 540, x - 960);
            const X = first ? mix(700, x, pr(t, dive, crowd, eio)) : x + Math.cos(g) * 1500 * (1 - q),
              Y = first ? mix(470, y, pr(t, crowd, crowd + 0.3, eio)) : y + Math.sin(g) * 1100 * (1 - q);
            const push = t > crowd + 0.3 ? 9 : 0;
            return <Pond key={i} t={t} kind={kind} x={X + sn(t, 0.9, i * 0.37) * push} y={Y + sn(t, 1.1, i * 0.23) * push} r={r * (first && t < crowd ? 1.25 : 1)} seed={i} a={a} feel={eye > 0.4 && i < 11 ? 'shock' : first && t > crowd ? 'shock' : (['go', 'joy', 'sly', 'go', 'tired'] as Feel[])[i % 5]} lx={eye > 0.4 ? cl((960 - x) / 500, -1, 1) : sn(t, 2, i)} ly={eye > 0.4 ? -1 : 0} />;
          })}
        </Layer>
        {/* somebody is looking in */}
        {eye > 0 && (
          <g transform={`translate(960 ${mix(-420, -40, eye)})`}>
            <ellipse rx={560} ry={270} fill="#f3c79c" stroke="#5a2c14" strokeWidth={14} />
            <ellipse cy={14} rx={430} ry={180} fill="#fffaf0" stroke="#5a2c14" strokeWidth={12} />
            <circle cx={sn(t, 1.3) * 90} cy={60} r={128} fill="#4f9f8a" stroke="#143a34" strokeWidth={12} />
            <circle cx={sn(t, 1.3) * 90} cy={64} r={66} fill="#0a1a20" />
            <circle cx={sn(t, 1.3) * 90 + 42} cy={18} r={28} fill="#fff" />
          </g>
        )}
        <Motes t={t} n={40} c="#d8fff4" o={0.7} r={5} vy={-40} />
        <Pop t={t} a={crowd + 0.28} x={960} y={970} s={150} c={GOLD}>
          crowded!
        </Pop>
      </Iris>
    </g>
  );
};

/* a pool of light and an open roof: the way into the milk */
const Hatch: React.FC<{open: number; y?: number}> = ({open, y = 40}) =>
  open <= 0 ? null : (
    <g>
      <polygon points={`${960 - 330 * open},${y} ${960 + 330 * open},${y} ${960 + 760 * open},1080 ${960 - 760 * open},1080`} fill="#fff6d0" opacity={0.34 * open} style={{mixBlendMode: 'screen'}} />
      <ellipse cx={960} cy={y} rx={420 * open} ry={74 * open} fill="#fffdf0" stroke="#c79a5a" strokeWidth={12} />
    </g>
  );

/* 3  Tonight, the job is curd. Take a bowl of warm milk ... Put the lid on. Goodnight. */
const S3: React.FC<T> = ({t}) => {
  const pour = wd(3, 'bowl') - 0.25,
    add = wd(3, 'Add') - 0.15,
    dip = wd(3, 'curd', 2) - 0.1,
    land = wd(3, 'full') + 0.6,
    name = wd(3, 'Lactobacillus'),
    lid = wd(3, 'Put') - 0.1,
    shut = wd(3, 'on') + 0.05,
    night = wd(3, 'Goodnight') - 0.3;
  const kv = fly(t, [[L(3) - 0.4, 960, 540, 1.06], [pour, 1060, 600, 1.22], [add - 0.2, 1100, 640, 1.42], [add + 0.5, 1080, 600, 1.35], [dip - 0.35, 1150, 640, 1.7], [dip + 0.3, SPOT.x, RIM, 7]]);
  const milk = pr(t, pour + 0.2, add - 0.25, lin),
    tip = pr(t, pour - 0.1, pour + 0.3) - pr(t, add - 0.4, add - 0.1),
    dive = pr(t, dip - 0.02, dip + 0.42, ei),
    back2 = pr(t, night, night + 0.45, eo);
  const swap = t > add + 0.12,
    [jx, jy] = [910 + 190, 1084 - 0.592 * 744];
  const drop = pr(t, dip + 0.12, land, (x) => 1 - Math.pow(1 - x, 1.8)),
    hv = knock(knock(fly(t, [[dip, 960, 420, 1.5], [land, 960, 620, 1.12], [name, 960, 640, 1.06], [name + 0.5, 960, 640, 1.16], [lid, 960, 600, 1.1], [shut, 960, 560, 1.04]]), t, land, 30, 0.6), t, shut, 26);
  const shipY = mix(-520, 770, drop) + (t > land ? 26 * Math.exp(-(t - land) * 6) * Math.cos((t - land) * 22) : 0),
    march = Math.max(0, t - land - 0.25),
    cover = pr(t, lid, shut, eio),
    dark = pr(t, lid + 0.2, shut + 0.1);
  const [bx, by] = pin(kv, SPOT.x, RIM + 8);
  const gv = fly(t, [[night, 1120, 660, 2.2], [night + 0.7, 1060, 570, 1.2], [LE(3) + 1, 1060, 570, 1.12]]),
    [gx, gy] = pin(gv, SPOT.x, RIM);
  return (
    <g>
      <Paint />
      {dive < 1 && back2 <= 0 && (
        <g>
          <Kitchen t={t} v={kv}>
            <Bowl t={t} {...SPOT} milk={t > add - 0.2 ? 1 : milk} steam={pr(t, wd(3, 'warm') - 0.2, wd(3, 'warm') + 0.3)} inside={
              tip > 0.75 && (
                <g transform={`translate(${-SPOT.x} ${-SPOT.y})`}>
                  <path d={`M${jx + 40} ${jy + 8}Q${SPOT.x - 4} ${jy + 24} ${SPOT.x - 6} ${jy + 80}V${RIM + mix(104, 14, milk)}h26V${jy + 74}Q${SPOT.x + 20} ${jy - 6} ${jx + 46} ${jy - 16}Z`} fill="#fffaf0" stroke="#d9bf92" strokeWidth={4} strokeLinejoin="round" />
                  {/* where it meets the milk: no hard end, and rings that run outwards */}
                  <ellipse cx={SPOT.x + 7} cy={RIM + mix(104, 14, milk) + 1} rx={20} ry={6} fill="#fffaf0" />
                  {milk > 0.35 && [0, 0.5].map((o) => {
                    const q = (t * 1.5 + o) % 1;
                    return <ellipse key={o} cx={SPOT.x + 7} cy={RIM + mix(104, 14, milk) + 1} rx={18 + q * 90} ry={5 + q * 20} fill="none" stroke="#d9bf92" strokeWidth={3} opacity={(1 - q) * 0.8} />;
                  })}
                  {[0, 1, 2, 3].map((i) => {
                    const q = (t * 2.4 + i / 4) % 1;
                    return <circle key={i} cx={SPOT.x + 6 + (i - 1.5) * 60 * q} cy={RIM + mix(60, 6, milk) - Math.sin(q * Math.PI) * 46} r={8 * (1 - q)} fill="#fff" />;
                  })}
                </g>
              )
            } />
            {!swap ? (
              <g>
                <Kid t={t} id="peek" x={910} y={1084 - Math.abs(sn(t, 1.2)) * 4} gh={BOY} mood={t > pour ? 'happy2' : 'calm'} lx={0.8} ly={0.7} />
                <Jug t={t} x={jx - 34} y={jy + 2} w={116} a={8 + tip * 62} />
              </g>
            ) : (
              <g>
                <Kid t={t} id="spoon" x={965} y={FEET + 14 - 14 * popIn(t, add + 0.12) + pr(t, dip - 0.4, dip, ei) * 46} gh={BOY} mood="happy2" lx={0.7} ly={0.9} />
                {[...Array(9)].map((_, i) => (
                  <Lacto key={i} t={t} x={1132 + i * 6.6} y={601 + (i % 2) * 3 + pr(t, dip - 0.4, dip, ei) * 46} h={21} seed={i} pose={i % 3 === 1 ? 'wave' : 'up'} feel="joy" />
                ))}
              </g>
            )}
          </Kitchen>
          <Pop t={t} a={wd(3, 'job')} b={pour + 0.15} x={1430} y={190} s={108} c={GOLD}>
            tonight: curd
          </Pop>
          <Pop t={t} a={wd(3, 'warm')} b={add} x={1500} y={330} s={110} c="#ffd9a0" r={4}>
            warm milk
          </Pop>
          <NotToScale t={t} a={add + 0.5} b={dip} x={300} />
        </g>
      )}
      {dive > 0 && back2 < 1 && (
        <Iris id="i4" x={bx} y={by} p={dive}>
          <Hall t={t} v={hv} night={mix(0.42, 1.2, dark)} globes={1}>
            <Layer v={hv}>
              <Hatch open={1 - cover} y={-40} />
              {/* the spoon comes down like a spaceship */}
              <Ship t={t} x={960} y={shipY} w={900} lights={1} jet={1 - pr(t, land - 0.1, land + 0.3)} a={sn(t, 1.1) * 2 * (1 - drop)}>
                {[-330, -235, -140, 140, 240, 330].map((x, i) => {
                  const gone = march > 0.25 + (5 - Math.abs(x) / 70) * 0.12;
                  return gone ? null : <Lacto key={x} t={t} x={x} y={-30} h={150 + (i % 2) * 16} seed={i + 1} feel={drop < 0.98 ? (i % 2 ? 'joy' : 'shock') : 'go'} pose={drop < 0.98 ? 'up' : 'walk'} />;
                })}
                <Lacto t={t} x={0} y={-6} h={236} seed={7} boss feel={t > name ? 'joy' : 'go'} pose={t > name ? 'up' : t > land ? 'point' : 'salute'} />
              </Ship>
              {/* the crew marches out to both sides */}
              {[-1, 1].map((d) =>
                [...Array(9)].map((_, i) => {
                  const s = march * 330 - i * 118,
                    x = 960 + d * (330 + Math.min(s, 760 - i * 62));
                  if (s <= 0) return null;
                  const go = s < 760 - i * 62 ? 1 : 0;
                  return <Lacto key={d + '_' + i} t={t} x={x} y={mix(800, 985 + (i % 2) * 34, cl(s / 170))} h={mix(150, 190, cl(s / 170)) + (i % 3) * 10} seed={i * 3 + d} go={go} pace={2.6} flip={d < 0} pose={i % 3 === 0 ? 'hammer' : 'walk'} bag={i % 3 === 1} hit={0} feel={go ? 'go' : 'joy'} up={go ? 0 : Math.abs(sn(t, 0.7, rnd(i))) * 14} lamp={0.6 + dark * 0.4} />;
                }),
              )}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Dust key={i} t={t} a={land} x={960 + (i - 2.5) * 190} y={985} w={420} n={10} seed={i} />
              ))}
            </Layer>
            {/* the lid slides across like a hangar door */}
            {t > lid && (
              <g transform={`translate(${mix(2400, 0, cover)} ${sn(t, 0.05) * 5 * arc(t, lid, shut)})`}>
                <path d="M-140 -40H2060V150Q960 330 -140 150Z" fill="url(#pSteel)" stroke={NAVY} strokeWidth={14} />
                <path d="M-140 96Q960 276 2060 96" fill="none" stroke={NAVY} strokeWidth={8} />
                {[...Array(12)].map((_, i) => (
                  <circle key={i} cx={-40 + i * 182} cy={132 + Math.sin((i / 11) * Math.PI) * 88} r={13} fill="#5d707c" stroke={NAVY} strokeWidth={4} />
                ))}
              </g>
            )}
          </Hall>
          <Pop t={t} a={name - 0.05} b={lid + 0.1} x={960} y={170} s={138} c={GOLD}>
            Lactobacillus
          </Pop>
        </Iris>
      )}
      {back2 > 0 && (
        <Iris id="i5" x={gx} y={gy} p={back2} c="#ffd98a">
          <Kitchen t={t} v={gv} lamp={1 - 0.75 * pr(t, night + 0.6, night + 1)} dim={0.42 * pr(t, night + 0.6, night + 1)}>
            <Bowl t={t} {...SPOT} lid={1} lidY={Math.sin(t * 40) * 3 * arc(t, night, night + 0.5)} />
            {[-1, -0.6, -0.2, 0.2, 0.6, 1].map((q) => (
              <Pool key={q} x={SPOT.x + q * 128} y={RIM + 34 - q * q * 30} r={26 + 7 * sn(t, 0.8, q)} o={0.95} />
            ))}
            <Yawner t={t} x={760} y={FEET + 20} gh={BOY} />
          </Kitchen>
          <Pop t={t} a={wd(3, 'Goodnight')} x={1400} y={300} s={120} c="#cfe0ff">
            goodnight
          </Pop>
        </Iris>
      )}
    </g>
  );
};
/* the boy yawning: his mouth is drawn here, because the pose is painted without one */
const Yawner: React.FC<{t: number; x: number; y: number; gh: number; joy?: boolean}> = ({t, x, y, gh, joy}) => {
  const [mx, my] = at('yawn', x, y, gh, 352, 405),
    k = gh / 1605,
    o = 0.86 + 0.14 * sn(t, 1.4);
  return (
    <g>
      <Kid t={t} id="yawn" x={x} y={y} gh={gh} shut={1} mood={joy ? 'laugh' : 'calm'} />
      <ellipse cx={mx} cy={my} rx={27 * k} ry={35 * k * o} fill="#6b1f28" stroke="#3a1014" strokeWidth={5 * k} />
      <ellipse cx={mx} cy={my + 17 * k * o} rx={17 * k} ry={12 * k} fill="#ef7a78" />
    </g>
  );
};

/* 4  The bacteria eat the sugar in the milk. And they multiply ... than people on Earth. */
const nice = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const S4: React.FC<T> = ({t}) => {
  const eat = wd(4, 'eat') - 0.2,
    sugar = wd(4, 'sugar'),
    mult = wd(4, 'multiply') - 0.15,
    one = wd(4, 'One') - 0.35,
    two = wd(4, 'two') - 0.45,
    four = wd(4, 'four') - 0.45,
    morn = wd(4, 'morning'),
    out = wd(4, 'more') - 0.35,
    ppl = wd(4, 'people') - 0.1;
  const v1 = knock(fly(t, [[L(4) - 0.4, 760, 620, 1.5], [eat + 0.3, 900, 640, 1.12], [mult, 960, 660, 1.08], [one, 960, 760, 1.7]]), t, eat + 0.5, 10),
    v2 = fly(t, [[one, 960, 800, 1.75], [two, 960, 780, 1.6], [two + 0.7, 960, 740, 1.32], [four, 960, 730, 1.28], [four + 0.7, 960, 680, 1.1], [out, 960, 600, 1.02]]),
    v3 = fly(t, [[out, SPOT.x, RIM, 3.4], [out + 0.9, 1080, 620, 1.36], [LE(4) + 0.6, 1100, 600, 1.3]]);
  const solo = pr(t, one - 0.1, one + 0.35, ei),
    exit = pr(t, out, out + 0.55, eo);
  /* everyone doubles: 1, 2, 4, 8, 16 ... each step takes less time to watch */
  const T2 = two,
    T4 = four,
    T8 = wd(4, 'By') - 0.1,
    T16 = T8 + 0.55;
  const gen = t < T2 ? 0 : t < T4 ? 1 : t < T8 ? 2 : 3,
    from = [0, T2, T4, T8][gen],
    p = gen ? cl((t - from) / 0.95) : 0,
    place = (g: number, i: number) => 960 + (i - (Math.pow(2, g) - 1) / 2) * [0, 330, 260, 212][g],
    size = (g: number) => [330, 300, 262, 226][g];
  const count = t < T16 ? Math.pow(2, t < T2 + 0.5 ? 0 : t < T4 + 0.5 ? 1 : t < T8 + 0.5 ? 2 : 3) : Math.pow(2, 4 + Math.floor((t - T16) * 9));
  const pile = pr(t, out + 0.18, ppl + 0.7, (x) => 1 - (1 - x) ** 1.6);
  return (
    <g>
      <Paint />
      {solo < 1 && (
        <Hall t={t} v={v1} night={0.55}>
          <Layer v={v1}>
            <Crew t={t} rows={[[915, 112, 118]]} mood={(x, s) => (t > eat && rnd(s) > 0.35 ? 'eat' : 'go')} pose={(_, s) => (rnd(s * 3) > 0.6 ? 'up' : 'walk')} hop={(x, _, s) => Math.abs(sn(t, 0.8, rnd(s))) * 9} />
            {/* lunch comes down from the ceiling */}
            {[[480, 208, 1], [1060, 250, 7], [1590, 196, 4]].map(([x, h, s], i) => {
              const down = pr(t, L(4) - 0.3 + i * 0.16, eat + 0.25 + i * 0.1, eo),
                bites = cl((t - eat - 0.45 - i * 0.1) * 3.1, 0, 7.4),
                r = [96, 124, 90][i],
                gy = mix(-260, 1000 - r * 1.1, down);
              return (
                <g key={i}>
                  {[-1, 1].map((d) => (
                    <Lacto key={d} t={t} x={x + d * (r + 62)} y={1008} h={h * (d > 0 ? 0.92 : 1)} seed={s + d} boss={i === 1 && d < 0} flip={d > 0} look={0.9} feel={t < eat + 0.4 ? 'shock' : bites > 6.6 ? 'full' : 'eat'} pose={bites > 6.6 ? 'hug' : 'out'} sq={t > eat + 0.4 && bites < 6.6 ? Math.max(0, sn(t, 0.33, d * 0.25)) * 0.5 : 0} a={t > eat + 0.4 && bites < 6.6 ? 8 : 0} />
                  ))}
                  <Globe t={t} x={x} y={gy} r={r * (bites > 7 ? cl((7.4 - bites) * 2.5) : 1)} seed={s} bites={bites} />
                  {bites > 0.2 &&
                    bites < 7 &&
                    [0, 1, 2, 3, 4, 5].map((k) => {
                      const q = (t * 1.7 + k / 6) % 1;
                      return <circle key={k} cx={x + (k - 2.5) * 46 * q * 1.6} cy={gy - Math.sin(q * Math.PI) * 120 + q * 70} r={11 * (1 - q)} fill="url(#pGlobe)" stroke="#8a4a0c" strokeWidth={2} />;
                    })}
                </g>
              );
            })}
          </Layer>
          <Point t={t} a={sugar - 0.05} b={wd(4, 'And')} x={proj(v1, 1060, 0)[0]} y={proj(v1, 0, 820)[1]} dx={0} dy={-330} s={64} c="#ffe9a0">
            milk sugar
          </Point>
          <Pop t={t} a={mult + 0.05} b={one + 0.1} x={960} y={190} s={150} c={GOLD}>
            they multiply!
          </Pop>
        </Hall>
      )}
      {solo > 0 && exit < 1 && (
        <Iris id="i6" x={960} y={760} p={solo} c="#ffd23a">
          <Hall t={t} v={v2} night={0.62}>
            <Pool x={960} y={700} r={900} o={0.5} />
            <Layer v={v2}>
              {t > T16 && (
                <Crew t={t} rows={[[882, 84, 74], [912, 104, 92], [946, 128, 116]]} feel="joy" pose={(_, s) => (rnd(s) > 0.5 ? 'up' : 'walk')} show={(x, r) => popIn(t, T16 + (2 - r) * 0.16 + Math.abs(x - 960) / 2600, 0.28)} hop={(x, _, s) => arc(t, T16 + (Math.abs(x - 960) / 2600), T16 + Math.abs(x - 960) / 2600 + 0.4) * 60 + Math.abs(sn(t, 0.6, rnd(s))) * 12} />
              )}
              {gen === 0 ? (
                <Lacto t={t} x={960} y={1000} h={330} seed={7} boss feel={t > two - 0.35 ? 'shock' : 'full'} pose={t > two - 0.35 ? 'up' : 'hug'} sq={sn(t, 0.5) * 0.12} />
              ) : (
                [...Array(Math.pow(2, gen - 1))].map((_, i) => {
                  const x = place(gen - 1, i),
                    k = mix(size(gen - 1), size(gen), eio(cl((p - 0.6) / 0.4)));
                  return <Splitter key={i} t={t} x={x} y={1000} h={k} p={p} dx0={place(gen, i * 2) - x} dx1={place(gen, i * 2 + 1) - x} seed={7 + i} boss={i === 0} />;
                })
              )}
              {[T2, T4, T8].map((a) => (
                <Dust key={a} t={t} a={a + 0.93} x={960} y={1004} w={520} n={14} seed={a} />
              ))}
              {t > T16 + 0.2 && <Crew t={t} rows={[[1064, 170, 150]]} feel="joy" pose={(_, s) => (rnd(s) > 0.4 ? 'up' : 'wave')} show={(x) => popIn(t, T16 + 0.25 + Math.abs(x - 960) / 3000, 0.28)} hop={(_, __, s) => Math.abs(sn(t, 0.55, rnd(s))) * 16} />}
            </Layer>
          </Hall>
          {t > one + 0.2 && (
            <Count x={mix(430, 960, pr(t, T16 - 0.1, T16 + 0.3))} y={mix(330, 200, pr(t, T16 - 0.1, T16 + 0.3)) + sn(t, 3) * 4} s={(count < 1000 ? 280 : count < 1e8 ? 180 : 150) * popIn(t, one + 0.2) * (1 + 0.22 * Math.max(0, 1 - Math.min(...[T2 + 0.5, T4 + 0.5, T8 + 0.5].map((a) => (t < a ? 9 : t - a))) / 0.25))}>
              {nice(Math.min(count, 2e10))}
            </Count>
          )}
        </Iris>
      )}
      {exit > 0 && (
        <g>
          <clipPath id="i7">
            <path clipRule="evenodd" d={`M-10 -10H1930V1090H-10ZM${pin(v3, SPOT.x, 0)[0] - 2200 * (1 - exit)} ${pin(v3, 0, RIM)[1]}a${2200 * (1 - exit)} ${2200 * (1 - exit)} 0 1 0 ${4400 * (1 - exit)} 0a${2200 * (1 - exit)} ${2200 * (1 - exit)} 0 1 0 ${-4400 * (1 - exit)} 0Z`} />
          </clipPath>
          <g clipPath={exit < 1 ? 'url(#i7)' : undefined}>
            <Kitchen t={t} v={v3} day={pr(t, out, ppl + 0.6)}>
              {/* the crew spills up out of the bowl in a heap */}
              <Earth t={t} x={860} y={718 - Math.abs(sn(t, 0.9)) * 5} r={popIn(t, ppl - 0.15, 0.4) * 118} feel={t > ppl + 0.45 ? 'shock' : 'go'} lx={0.9} />
              <Bowl
                t={t}
                {...SPOT}
                glow={0.5}
                inside={
                  <g>
                    {[...Array(8)].map((_, r) => {
                      const n = 8 - r;
                      return [...Array(n)].map((__, i) => {
                        const up = cl(pile * 10 - r);
                        return up <= 0 ? null : <Lacto key={r + '_' + i} t={t} x={(i - (n - 1) / 2) * 33} y={44 - r * 41} h={72 * back(up)} seed={r * 11 + i} feel={(r + i) % 3 ? 'joy' : 'go'} pose={(r * 3 + i) % 4 === 0 ? 'up' : (r + i) % 5 === 0 ? 'wave' : 'walk'} a={sn(t, 0.8, rnd(r * 7 + i)) * 5} lamp={0.4} />;
                      });
                    }).reverse()}
                  </g>
                }
              />
            </Kitchen>
            {t > ppl + 0.1 && (
              <g>
                <Pop t={t} a={ppl + 0.1} x={560} y={950} s={56} c="#c9ecff">
                  8 billion people
                </Pop>
                <Pop t={t} a={wd(4, 'Earth') - 0.1} x={1300} y={950} s={56} c={GOLD}>
                  over 20 billion bacteria
                </Pop>
              </g>
            )}
            <NotToScale t={t} a={out + 0.9} x={280} />
          </g>
        </g>
      )}
    </g>
  );
};

/* 5  As they eat, they make lactic acid. That is what turns the milk thick, and makes curd taste sour. */
const S5: React.FC<T> = ({t}) => {
  const lactic = wd(5, 'lactic') - 0.1,
    turn = wd(5, 'turns') - 0.5,
    thick = wd(5, 'thick'),
    taste = wd(5, 'makes') - 0.1,
    sour = wd(5, 'sour') - 0.05;
  const v = fly(t, [[L(5) - 0.4, 560, 700, 1.45], [lactic - 0.2, 860, 680, 1.2], [lactic + 0.9, 1080, 670, 1.14], [turn + 0.2, 1240, 640, 1.1]]),
    m = knock(fly(t, [[turn, 760, 640, 1.25], [thick, 960, 640, 1.08], [taste + 0.2, 980, 640, 1.14]]), t, thick, 16),
    s = knock(fly(t, [[taste, 960, 600, 1.0], [sour - 0.1, 960, 600, 1.2], [sour + 0.15, 960, 590, 1.36], [LE(5) + 0.6, 960, 600, 1.3]]), t, sour, 26, 0.6);
  const p1 = pr(t, turn, turn + 0.45, ei),
    p2 = pr(t, taste, taste + 0.4, ei),
    k = pr(t, turn + 0.5, thick + 0.1),
    beat = 0.92;
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <Hall t={t} v={v} night={0.5}>
          <Layer v={v}>
            <Crew t={t} rows={[[905, 100, 120]]} mood={(_, q) => (rnd(q) > 0.5 ? 'eat' : 'go')} />
            {/* the line: a globe goes in, a chew, and a sour drop pops out */}
            <g strokeLinejoin="round">
              <rect x={-400} y={742} width={2800} height={34} rx={16} fill="#8a5230" stroke={INKY} strokeWidth={6} />
              {[...Array(32)].map((_, i) => (
                <circle key={i} cx={-380 + i * 90 - ((t * 105) % 90)} cy={759} r={11} fill="url(#pBrass)" stroke={INKY} strokeWidth={4} />
              ))}
              {[...Array(8)].map((_, i) => (
                <rect key={i} x={-300 + i * 390} y={776} width={22} height={240} fill="url(#pWood)" stroke={INKY} strokeWidth={5} />
              ))}
            </g>
            {[...Array(5)].map((_, i) => {
              const x = 330 + i * 330,
                ph = (((t + i * 0.23) / beat) % 1 + 1) % 1,
                chew = ph > 0.3 && ph < 0.7,
                pop = ph >= 0.7,
                q = pop ? (ph - 0.7) / 0.3 : 0,
                q2 = cl(ph / 0.55);
              return (
                <g key={i}>
                  <Globe t={t} x={x + 90 - (chew || pop ? 60 : (ph / 0.3) * 60)} y={704 + (ph < 0.3 ? 0 : 60)} r={ph < 0.3 ? 36 : 0} seed={i} />
                  <Lacto t={t} x={x} y={1010} h={262} seed={i === 1 ? 7 : i * 2 + 1} boss={i === 1} feel={chew ? 'eat' : pop ? 'burp' : 'joy'} look={0.5} ly={0.4} pose={ph < 0.3 ? 'up' : 'hug'} sq={chew ? Math.abs(sn(t, 0.2)) * 0.5 : pop ? -0.3 * Math.sin(q * Math.PI) : 0} />
                  {pop && <Acid t={t} x={x + 40 + q * 80} y={872 - Math.sin(q * Math.PI * 0.6) * 60} r={42 * Math.min(1, q * 3)} seed={i} a={q * 40} />}
                  {!pop && <Acid t={t} x={x + 120 + q2 * 26} y={mix(815, 1030, q2 * q2)} r={42} seed={i} a={40 - q2 * 40} feel={q2 > 0.7 ? 'shock' : 'sour'} />}
                  <ellipse cx={x + 146} cy={1036} rx={90 * q2} ry={14 * q2} fill="none" stroke="#d8f25a" strokeWidth={9 * (1 - q2)} />
                </g>
              );
            })}
            {[...Array(14)].map((_, i) => (
              <Globe key={i} t={t} x={-250 + i * 180 - ((t * 105) % 180)} y={712} r={27} seed={i + 20} glow={0.4} />
            ))}
          </Layer>
          <Pop t={t} a={lactic} b={turn + 0.15} x={960} y={190} s={150} c="#d8f25a">
            lactic acid
          </Pop>
        </Hall>
      )}
      {p1 > 0 && p2 < 1 && (
        <Iris id="i8" x={960} y={900} p={p1} c="#d8f25a">
          <Hall t={t} v={m} night={0.42} front={false}>
            <Layer v={m}>
              {/* wading while it is thin; bouncing on top once it has set */}
              <Swell t={t} y={820} thick={k} amp={18} seed={2} />
              {[180, 480, 1420, 1720].map((x, i) => (
                <Lacto key={x} t={t} x={x} y={mix(945, 858, k)} h={190} seed={i * 3 + 2} go={(1 - k) * 0.8} pace={1.4} feel={k > 0.6 ? 'joy' : 'go'} pose={k > 0.6 ? 'up' : 'walk'} up={k > 0.6 ? Math.abs(sn(t, 0.8, i * 0.2)) * 70 : 0} />
              ))}
              <Swell t={t} y={905} thick={k} amp={22} />
              {[...Array(11)].map((_, i) => {
                const q = (t * 0.95 + rnd(i * 3)) % 1,
                  x = 80 + i * 176;
                return (
                  <g key={i}>
                    <Acid t={t} x={x} y={-60 + q * q * 990} r={32} seed={i} feel="sly" o={1 - pr(t, thick, thick + 0.2)} />
                    {q > 0.9 && <ellipse cx={x} cy={920} rx={(q - 0.9) * 900} ry={(q - 0.9) * 130} fill="none" stroke="#d8f25a" strokeWidth={8} opacity={1 - pr(t, thick, thick + 0.2)} />}
                  </g>
                );
              })}
              <Lacto t={t} x={960} y={mix(1060, 1002, k) - (k > 0.9 ? 0 : 6 * sn(t, 1))} h={340} seed={7} boss feel={k > 0.55 ? 'shock' : 'go'} pose={k > 0.35 ? 'up' : 'walk'} a={k > 0.35 ? sn(t, 0.36) * 9 : 0} sq={k > 0.35 ? -Math.abs(sn(t, 0.36)) * 0.35 : 0} ly={0.8} look={0} />
            </Layer>
            <Swell t={t} y={1000} v={m} thick={k} amp={24} seed={1} />
          </Hall>
          <Pop t={t} a={thick - 0.05} b={taste + 0.2} x={960} y={190} s={190} c="#fff6e0">
            thick!
          </Pop>
        </Iris>
      )}
      {p2 > 0 && (
        <Iris id="i9" x={960} y={700} p={p2} c="#d8f25a">
          <Hall t={t} v={s} night={0.45} thick={1}>
            {t > sour && <Rays x={960} y={560} c="#d8f25a" o={0.34} a={t * 30} n={18} />}
            <Layer v={s}>
              <Crew t={t} rows={[[915, 120, 132]]} mood={() => (t > sour ? 'shock' : 'go')} look={(x) => cl((960 - x) / 300, -1, 1)} hop={(x) => arc(t, sour + Math.abs(x - 960) / 4000, sour + 0.35 + Math.abs(x - 960) / 4000) * 46} clear={[760, 1160]} />
              {(() => {
                const q = pr(t, sour - 0.35, sour - 0.05, ei),
                  sh = t > sour ? Math.sin(t * 70) * 7 * Math.exp(-(t - sour) * 1.4) : 0;
                return (
                  <g>
                    <Lacto t={t} x={960 + sh} y={1030} h={560} seed={7} boss helm={t > sour ? 0 : 1} feel={t > sour ? 'sour' : q > 0.2 ? 'burp' : 'joy'} pose={t > sour ? 'up' : 'carry'} sq={t > sour ? 0.35 + 0.1 * sn(t, 0.16) : 0} ly={-0.8} look={0} />
                    {t <= sour && <Acid t={t} x={960} y={mix(270, 680, q)} r={mix(82, 34, q)} seed={3} feel={q > 0 ? 'shock' : 'sly'} />}
                    {t > sour && (
                      <g transform={`translate(${960 + (t - sour) * 260} ${540 - 560 * (t - sour) + 380 * (t - sour) ** 2}) rotate(${(t - sour) * 300}) scale(5)`} stroke={INKY} strokeWidth={2.4} strokeLinejoin="round">
                        <path d="M-20 3Q-20 -18 0 -18Q20 -18 20 3Z" fill="url(#pHelm)" />
                        <rect x={-25} y={0} width={50} height={6} rx={3} fill="#e39a12" />
                      </g>
                    )}
                  </g>
                );
              })()}
            </Layer>
          </Hall>
          <Pop t={t} a={sour} x={440} y={215} s={180} c="#e6ff5a" r={-4}>
            SOUR!
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 6  But why warm milk? Because in cold milk, they hardly work at all. You wake up to a bowl of cold milk. */
const S6: React.FC<T> = ({t}) => {
  const warm = wd(6, 'warm'),
    cold = wd(6, 'cold') - 0.45,
    hardly = wd(6, 'hardly'),
    wake = wd(6, 'You') - 0.15,
    spill = wd(6, 'bowl') - 0.1;
  const v = fly(t, [[L(6) - 0.4, 1060, 600, 1.05], [warm, 980, 640, 1.18], [cold, 960, 640, 1.12], [cold + 0.8, 900, 640, 1.08], [hardly, 960, 700, 1.3], [wake, 960, 720, 1.5]]),
    kv = fly(t, [[wake, 1080, 600, 1.2], [spill, 1110, 620, 1.36], [LE(6) + 0.6, 1130, 610, 1.62]]);
  const ice = pr(t, cold, cold + 0.75, eio),
    temp = kf(t, [[cold, 0.9], [cold + 0.8, 0.06]]),
    p = pr(t, wake, wake + 0.45, eo);
  const swing = (t - cold) / 3.1, // one blow of the hammer takes for ever
    hit = Math.max(0, Math.sin(swing * Math.PI * 0.62)) * 0.9;
  const lift = pr(t, wake + 0.45, wake + 0.8, back);
  const edge = mix(-300, 2300, ice);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Hall t={t} v={v} night={0.4} lit={0.25}>
            <Layer v={v}>
              <Crew t={t} rows={[[905, 110, 130]]} feel="joy" go={0.7} pace={2.6} x={(t * 70) % 1300} />
              <Crew t={t} rows={[[1000, 196, 230]]} feel="go" pose={(_, s) => (rnd(s) > 0.5 ? 'hammer' : 'up')} hop={(_, __, s) => Math.abs(sn(t, 0.5, rnd(s))) * 18} x0={1320} />
              <Lacto t={t} x={640} y={1002} h={200} seed={4} feel="joy" pose="up" up={Math.abs(sn(t, 0.5)) * 18} />
              <Globe t={t} x={1130} y={856} r={100} seed={3} />
              <Lacto t={t} x={860} y={1010} h={300} seed={7} boss feel={t > warm ? 'joy' : 'go'} pose="hammer" hit={Math.max(0, sn(t, 0.42))} look={0.8} ly={0} />
            </Layer>
          </Hall>
          {/* the cold sweeps through the hall behind a wall of frost */}
          {ice > 0 && (
            <g>
              <clipPath id="frost">
                <path d={`M-10 -10H${edge}` + [...Array(14)].map((_, i) => `L${edge + (i % 2 ? 90 : -40) + sn(t, 0.6, i) * 12} ${i * 84}`).join('') + `V1100H-10Z`} />
              </clipPath>
              <g clipPath="url(#frost)">
                <Place id="icehall" v={v} d={0.6} />
                <rect width={1920} height={1080} fill="#1c3f78" opacity=".16" />
                <Snow t={t} n={44} o={0.7} />
                <Layer v={v}>
                  <Crew t={t} rows={[[905, 110, 150]]} feel="cold" pose={() => 'hug'} x={0} more={{cold: 0.55, scarf: true, lamp: 0.35}} />
                  {[640, 1480, 1740].map((x, i) => (
                    <Lacto key={x} t={t} x={x + sn(t, 0.09, i * 0.3) * 2.4} y={1004} h={204} seed={i + 2} cold={0.55} scarf feel={i === 1 ? 'tired' : 'cold'} pose="hug" lamp={0.35} look={0.2} />
                  ))}
                  {/* lunch is there, but nobody hurries */}
                  <g>
                    <Globe t={0} x={1130} y={856} r={100} seed={3} glow={0.3} />
                    <circle cx={1130} cy={856} r={100} fill="#bfe8f5" opacity=".45" />
                    {[-60, -20, 26, 64].map((d, i) => (
                      <path key={d} d={`M${1130 + d - 13} ${856 + Math.sqrt(9800 - d * d) - 8}h26l-13 ${34 + (i % 2) * 16}z`} fill="url(#pIce)" stroke="#4f93b0" strokeWidth={3} />
                    ))}
                  </g>
                  <Lacto t={t} x={860 + sn(t, 0.09) * 3} y={1010} h={300} seed={7} boss cold={0.55} scarf feel="cold" pose="hammer" hit={hit} lamp={0.4} look={0.7} ly={0} />
                  <path d={`M${905} ${800}q30 -20 60 -6`} stroke="#fff" strokeWidth={14} fill="none" opacity={0.5 * Math.max(0, sn(t, 1.2))} strokeLinecap="round" />
                </Layer>
                <Swell t={t * 0.12} y={1046} v={v} thick={0.2} amp={9} o={0.85} />
              </g>
              {ice < 1 && [...Array(14)].map((_, i) => <Spark key={i} x={edge + (i % 2 ? 90 : -40)} y={i * 84} r={46} c="#f4fdff" />)}
            </g>
          )}
          <Meter t={t} x={270} y={850} h={620} k={temp} />
          <Pop t={t} a={warm} b={cold} x={1120} y={180} s={104} c="#ffd08a">
            warm: hard at work
          </Pop>
          <Pop t={t} a={hardly - 0.1} b={wake} x={1120} y={180} s={130} c="#d4f3ff">
            cold: too slow
          </Pop>
        </g>
      )}
      {p > 0 && (
        <Iris id="i10" x={960} y={540} p={p} c="#ffd98a">
          <Kitchen t={t} v={kv} day={1}>
            <Bowl t={t} {...SPOT} set={0} lid={1} lidX={lift * 30} lidY={-lift * 98} lidA={lift * 13} tilt={t > spill ? sn(t - spill, 0.72) * 4 * Math.exp(-(t - spill) * 0.8) : 0} inside={
              t > spill && [...Array(9)].map((_, i) => {
                const q = ((t - spill) * 1.1 + i * 0.11) % 1;
                return <path key={i} transform={`translate(${(i - 4) * 24 + (i - 4) * 14 * q} ${-SPOT.w * BH - Math.sin(q * Math.PI) * (54 + 34 * rnd(i))})`} d="M0 -13q10 14 0 22q-10 -8 0 -22z" fill="#fff" stroke="#cbb48a" strokeWidth={2.4} />;
              })
            } />
            <Kid t={t} id="peek" x={1012 + lift * 14} y={FEET + 16 - lift * 78} gh={BOY} mood={t > spill ? 'worry' : t > wake + 0.75 ? 'shock' : 'happy2'} lx={0.8} ly={0.9} />
          </Kitchen>
          <Pop t={t} a={spill} x={1470} y={250} s={118} c="#d4f3ff" r={3}>
            still milk!
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* the bakery at night, with a ball of dough on the board. rise 0..1 */
const DOUGH = {x: 1190, y: 1006};
const Bakery: React.FC<{t: number; v: View; rise: number; children?: any; cloth?: boolean}> = ({t, v, rise, children, cloth = true}) => {
  const w = mix(150, 300, rise) * (1 + sn(t, 1.7) * 0.012),
    h = mix(120, 400, rise) * (1 - sn(t, 1.7) * 0.016),
    {x, y} = DOUGH;
  const X = (q: number) => x + q * w,
    Y = (q: number) => y - q * h;
  return (
    <g>
      <Place id="bakery" v={v} d={1}>
        <circle cx={1310} cy={610} r={420 + 26 * sn(t, 0.7) + 14 * sn(t, 0.29)} fill="url(#pLight)" opacity=".6" />
        {[...Array(9)].map((_, i) => {
          const q = (t * 0.6 + rnd(i)) % 1;
          return <circle key={i} cx={1240 + rnd(i * 3) * 160 + sn(t, 1, i) * 14} cy={640 - q * 190} r={5 * (1 - q)} fill="#ffd98a" />;
        })}
        {children ?? (
          <g strokeLinejoin="round">
            <ellipse cx={x + 16} cy={y} rx={w * 1.12} ry={30} fill="#1c0e06" opacity=".45" />
            <path d={`M${X(-1)} ${Y(0)}Q${X(-1.12)} ${Y(0.62)} ${X(-0.62)} ${Y(0.9)}Q${X(-0.2)} ${Y(1.1)} ${X(0.3)} ${Y(0.97)}Q${X(1.08)} ${Y(0.78)} ${X(1)} ${Y(0)}Q${x} ${y + 26} ${X(-1)} ${Y(0)}Z`} fill="url(#pDough)" stroke={INKY} strokeWidth={7} />
            {[...Array(12)].map((_, i) => {
              const q = pr(rise, 0.1 + rnd(i) * 0.6, 0.35 + rnd(i) * 0.6, eo),
                bx = X((rnd(i * 3) - 0.5) * 1.5),
                by = Y(0.16 + rnd(i * 7) * 0.62);
              return (
                <g key={i}>
                  <ellipse cx={bx} cy={by} rx={34 * q * (0.6 + rnd(i * 2))} ry={26 * q * (0.6 + rnd(i * 2))} fill="#fff6d8" stroke="#c9924a" strokeWidth={3} opacity=".85" />
                  <ellipse cx={bx - 8 * q} cy={by - 7 * q} rx={9 * q} ry={5 * q} fill="#fff" />
                </g>
              );
            })}
            {cloth && (
              <path d={`M${X(-0.86)} ${Y(0.5)}Q${X(-0.9)} ${Y(0.84)} ${X(-0.56)} ${Y(0.98)}Q${X(-0.1)} ${Y(1.2)} ${X(0.36)} ${Y(1.03)}Q${X(0.92)} ${Y(0.92)} ${X(0.86)} ${Y(0.46)}Q${X(0.6)} ${Y(0.66)} ${X(0.4)} ${Y(0.56)}Q${X(0.1)} ${Y(0.8)} ${X(-0.2)} ${Y(0.6)}Q${X(-0.5)} ${Y(0.72)} ${X(-0.86)} ${Y(0.5)}Z`} fill="#eaf3f6" stroke={NAVY} strokeWidth={5} />
            )}
            {cloth && <path d={`M${X(-0.7)} ${Y(0.72)}Q${X(-0.1)} ${Y(0.98)} ${X(0.76)} ${Y(0.7)}`} stroke="#ef6a55" strokeWidth={12} fill="none" opacity=".85" />}
          </g>
        )}
      </Place>
      <Motes t={t} n={30} c="#fff0d0" o={0.5} r={4} />
    </g>
  );
};
/* 7  Next door, in the bread dough, yeast is on duty too ... Every hole in your bread is a burp. */
const HOLES: [number, number, number][] = [[-110, -250, 36], [-20, -282, 24], [70, -252, 40], [140, -262, 20], [-120, -160, 26], [-40, -186, 38], [48, -160, 26], [112, -176, 30], [-84, -84, 38], [6, -92, 30], [88, -80, 36], [-136, -96, 12], [-20, -36, 16], [130, -30, 14], [-70, -300, 14]];
const S7: React.FC<T> = ({t}) => {
  const dive = wd(7, 'dough') - 0.15,
    name = wd(7, 'yeast'),
    feed = wd(7, 'feeds') - 0.25,
    gas = wd(7, 'carbon') - 0.2,
    puff = wd(7, 'bubbles') - 0.1,
    out = wd(7, 'dough', 2) - 0.45,
    hole = wd(7, 'Every') - 0.15,
    burp = wd(7, 'burp') - 0.05;
  const v = fly(t, [[L(7) - 0.4, 900, 560, 1.1], [dive - 0.45, 1010, 620, 1.2], [dive + 0.4, 1190, 940, 7]]),
    cv = fly(t, [[dive, 960, 760, 1.7], [name + 0.3, 960, 660, 1.14], [feed + 0.2, 760, 700, 1.3], [gas, 960, 660, 1.16], [puff, 960, 700, 1.1], [puff + 0.7, 960, 560, 1.04], [out, 960, 480, 1.02]]),
    bv = fly(t, [[out, 1190, 860, 2.2], [out + 0.6, 1080, 640, 1.18], [hole, 1080, 640, 1.12]]),
    sv = knock(fly(t, [[hole, 1000, 700, 1.1], [hole + 0.6, 1000, 700, 1.28], [burp, 1000, 700, 1.34], [LE(7) + 0.6, 1000, 700, 1.44]]), t, burp, 14);
  const p = pr(t, dive - 0.05, dive + 0.42, ei),
    p2 = pr(t, out, out + 0.45, eo),
    p3 = pr(t, hole, hole + 0.35, ei),
    lift = pr(t, puff - 0.1, puff + 1.05, eio),
    roof = mix(330, -190, lift) + sn(t, 1.4) * 6,
    [dx, dy] = pin(v, 1190, 940);
  const ROW: [number, number, number, number][] = [[300, 960, 78, 3], [600, 1006, 104, 5], [960, 1012, 128, 1], [1330, 1006, 106, 8], [1630, 960, 80, 11]];
  return (
    <g>
      <Paint />
      {p < 1 && <Bakery t={t} v={v} rise={0.1 + 0.04 * sn(t, 1.2)} />}
      {p > 0 && p2 < 1 && (
        <Iris id="i11" x={dx} y={dy} p={p} c="#fff0c8">
          <Place id="doughcave" v={cv} d={0.6} />
          <rect width={1920} height={1080} fill="#5a2410" opacity=".2" />
          <Pool x={960} y={500} r={900} o={0.28 + 0.06 * sn(t, 2.4)} />
          <Layer v={cv}>
            {[140, 460, 780, 1130, 1470, 1790].map((x, i) => (
              <Yeast key={x} t={t} x={x} y={905} r={46 + (i % 2) * 6} seed={i + 20} bud={(i % 3) * 0.4} feel={t > gas ? 'burp' : 'go'} pose={t > puff ? 'up' : 'walk'} />
            ))}
            {ROW.map(([x, y, r, s], i) => {
              const eating = t > feed && t < gas - 0.05,
                b = t > gas ? Math.max(0, sn(t - gas, 0.8, 0.25 - i * 0.13)) : 0;
              return (
                <g key={i}>
                  <Yeast t={t} x={x} y={y} r={r} seed={s} bud={i === 2 ? mix(0.1, 0.92, pr(t, name + 0.2, gas, lin)) : 0.35 + rnd(s) * 0.4} go={t < name ? 0.6 : 0} feel={eating ? 'eat' : b > 0.25 ? 'burp' : t > gas ? 'joy' : 'go'} puff={eating ? 0.4 : b} pose={eating ? 'eat' : t > puff ? 'up' : 'walk'} up={t > gas ? b * 16 : 0} look={i === 2 ? 0.1 : 0.4} ly={t > puff ? -0.9 : 0} />
                  {eating && <Globe t={t} x={x} y={y - r * 0.98} r={r * 0.26} seed={i + 40} bites={cl((t - feed - 0.25) * 6, 0, 7.9)} glow={0.6} />}
                </g>
              );
            })}
            {/* breath after breath floats up and pushes the roof */}
            {[...Array(26)].map((_, i) => {
              const [x, y, r] = ROW[i % 5],
                born = gas + 0.05 + Math.floor(i / 5) * 0.42 + (i % 5) * 0.09,
                q = t - born;
              if (q < 0) return null;
              const R = (34 + rnd(i) * 40) * cl(q * 3.2) * (1 + lift * 0.3),
                top = roof + 96 + R + rnd(i * 3) * 130;
              return <Bubble key={i} t={t} x={x + (rnd(i * 5) - 0.5) * 330 * cl(q * 0.8) + sn(t, 1.7, rnd(i)) * 14} y={Math.max(top, y - r * 1.5 - q * 420)} r={R} seed={i} />;
            })}
          </Layer>
          {/* the soft roof of the dough */}
          <Layer v={cv} d={1.05}>
            {(() => {
              const pts = [...Array(34)].map((_, i) => {
                const x = -300 + i * 76;
                return [x, roof + Math.sin(i * 0.9) * 34 + Math.sin(i * 2.3 + 1) * 18 - lift * 46 * Math.abs(Math.sin(i * 0.7 + t))];
              });
              const d = 'M-300 -900L-300 ' + pts[0][1] + pts.slice(0, -1).map((q, i) => `Q${q.join(' ')} ${(q[0] + pts[i + 1][0]) / 2} ${(q[1] + pts[i + 1][1]) / 2}`).join('') + 'L2260 -900Z';
              return (
                <g strokeLinejoin="round">
                  <path d={d} fill="url(#pDough)" stroke="#8a4a18" strokeWidth={26} />
                  <path d={d} fill="url(#pDough)" stroke="#f3d596" strokeWidth={14} />
                  {[...Array(13)].map((_, i) => (
                    <ellipse key={i} cx={-120 + i * 180} cy={roof - 90 - rnd(i) * 130} rx={36 + rnd(i * 3) * 40} ry={24 + rnd(i * 3) * 22} fill="#e0ab64" stroke="#a86a2c" strokeWidth={5} />
                  ))}
                </g>
              );
            })()}
          </Layer>
          <Motes t={t} n={34} c="#fff0c0" o={0.6} r={5} vy={-30} />
          <Pop t={t} a={name - 0.05} b={feed} x={960} y={330} s={150} c="#c8fff4">
            yeast
          </Pop>
          <Pop t={t} a={gas + 0.1} b={puff + 0.35} x={960} y={130} s={112}>
            carbon dioxide gas
          </Pop>
        </Iris>
      )}
      {p2 > 0 && p3 < 1 && (
        <Iris id="i12" x={960} y={640} p={p2} c="#fff0c8">
          <Bakery t={t} v={bv} rise={pr(t, out - 0.1, hole + 0.1, eio)} />
          <NotToScale t={t} a={1e6} />
        </Iris>
      )}
      {p3 > 0 && (
        <Iris id="i13" x={1000} y={700} p={p3} c="#c97a2c">
          <Bakery t={t} v={sv} rise={1}>
            <g>
              <Slice t={t} x={1320} y={985} w={470} a={9} holes={HOLES.map(([a, b, r]) => [a * 0.9, b, r * 0.9])} />
              <Slice t={t} x={960} y={1010} w={650} a={-2} holes={HOLES} />
              {HOLES.slice(0, 11).map(([a, b, r], i) => {
                const born = i < 3 ? hole + 0.45 + i * 0.28 : burp + (i - 3) * 0.055,
                  q = (t - born) / 0.95;
                if (q < 0 || q > 1) return null;
                const x = 960 + a * 1.62,
                  y = 1010 + b * 1.62;
                return (
                  <g key={i} opacity={cl((1 - q) * 3)}>
                    <Bubble t={t} x={x + (rnd(i) - 0.5) * 80 * q} y={y - q * 190} r={mix(r * 0.8, r * 1.9, eo(q))} seed={i} name={false} />
                    <Txt x={x + (rnd(i) - 0.5) * 80 * q} y={y - q * 190 + 12} s={mix(r * 0.8, r * 1.9, eo(q)) * 0.66} c="#6b2f0c">
                      burp
                    </Txt>
                  </g>
                );
              })}
            </g>
          </Bakery>
          <Pop t={t} a={burp} x={960} y={150} s={190} c={GOLD} r={-4}>
            BURP!
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 8  Yes, some microbes make us ill. So wash your hands, and cover your food. But many are on our side ... feed the plant. */
const S8: React.FC<T> = ({t}) => {
  const ill = wd(8, 'ill'),
    wash = wd(8, 'So') - 0.1,
    cover = wd(8, 'and') + 0.05,
    clang = wd(8, 'cover') + 0.12,
    many = wd(8, 'many') - 0.35,
    soil = wd(8, 'soil') - 0.55,
    peels = wd(8, 'peels'),
    manure = wd(8, 'manure') - 0.2,
    roots = wd(8, 'roots') - 0.55,
    feed = wd(8, 'feed') - 0.35;
  const v = knock(fly(t, [[L(8) - 0.4, 1010, 600, 1.1], [wd(8, 'microbes'), 1090, 700, 1.5], [ill, 1130, 740, 1.75], [wash, 1120, 730, 1.7]]), t, ill, 12),
    w = fly(t, [[wash, 420, 660, 1.35], [cover - 0.1, 430, 720, 1.62]]),
    c = knock(fly(t, [[cover, 1160, 680, 1.4], [clang, 1160, 710, 1.6], [many, 1150, 700, 1.5]]), t, clang, 20),
    f = fly(t, [[many, 960, 600, 1.22], [soil, 960, 600, 1.1]]),
    g = fly(t, [[soil, 1240, 260, 1.5], [soil + 0.9, 1500, 860, 1.7], [manure, 1520, 880, 1.8], [roots, 1440, 850, 1.7], [roots + 0.9, 430, 800, 1.72], [feed, 330, 780, 1.72], [feed + 0.9, 400, 330, 1.5], [LE(8) + 0.6, 420, 320, 1.55]]);
  const clean = pr(t, wash + 0.55, cover, lin),
    dome = pr(t, cover + 0.02, clang, ei),
    rot = pr(t, peels - 0.2, manure + 0.3, eio),
    p = pr(t, soil, soil + 0.5, ei);
  const plate = {x: 1165, y: 862};
  const Food = (
    <g>
      <ellipse cx={plate.x + 8} cy={plate.y + 2} rx={190} ry={22} fill="#0a0c18" opacity=".45" />
      <ellipse cx={plate.x} cy={plate.y - 8} rx={180} ry={26} fill="url(#pSteel)" stroke={NAVY} strokeWidth={5} />
      <ellipse cx={plate.x} cy={plate.y - 14} rx={140} ry={17} fill="#dfe8ec" stroke={NAVY} strokeWidth={2.5} />
      <Samosa x={plate.x - 72} y={plate.y - 16} s={1.05} a={-5} />
      <Samosa x={plate.x + 78} y={plate.y - 16} s={1} a={6} />
      <Samosa x={plate.x} y={plate.y - 4} s={1.2} />
    </g>
  );
  /* food for the plant climbs from the knots up the root and the stem */
  const LINE: [number, number][] = [[150, 960], [152, 860], [140, 760], [146, 660], [145, 560], [142, 430], [170, 300], [170, 150]];
  const along = (q: number): [number, number] => {
    const s = cl(q) * (LINE.length - 1.001),
      i = Math.floor(s);
    return [mix(LINE[i][0], LINE[i + 1][0], s - i), mix(LINE[i][1], LINE[i + 1][1], s - i)];
  };
  const KNOTS: [number, number, number, number][] = [[66, 706, 30, 1], [232, 690, 34, 2], [104, 812, 36, 3], [206, 838, 40, 4], [268, 770, 26, 5], [30, 790, 24, 6], [132, 930, 34, 7], [182, 966, 24, 8], [312, 706, 22, 9]];
  return (
    <g>
      <Paint />
      {t < wash && (
        <Kitchen t={t} v={v} dim={0.18}>
          {Food}
          {[0, 1, 2, 3, 4].map((i) => {
            const q = pr(t, L(8) - 0.2 + i * 0.16, wd(8, 'microbes') + 0.45 + i * 0.12, eio),
              d = i % 2 ? 1 : -1,
              x = plate.x + d * mix(620, 235 - i * 6 - (i > 1 ? 0 : 0) + (i > 2 ? 70 : 0), q);
            return <Germ key={i} t={t} x={x} y={plate.y - 40 - (i > 2 ? 0 : 6)} r={34 + (i % 3) * 7} seed={i} feel={t > ill - 0.2 ? 'sly' : 'angry'} go={1} a={q < 1 ? sn(t, 0.4) * 8 : 0} />;
          })}
          {(() => {
            const y = mix(180, 716, pr(t, wd(8, 'make') - 0.3, ill, ei));
            return (
              <g>
                <Germ t={t} x={plate.x + 4} y={y} r={48} seed={9} feel="sly" go={0.5} />
                <g transform={`translate(${plate.x + 74} ${y - 6}) rotate(${24 + sn(t, 0.7) * 10})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
                  <path d="M-5 50V-14Q-20 -18 -19 -52H-11V-28H-4V-52H4V-28H11V-52H19Q20 -18 5 -14V50Z" fill="url(#pSteel)" />
                </g>
              </g>
            );
          })()}
        </Kitchen>
      )}
      {t >= wash && t < cover && (
        <Kitchen t={t} v={w} front={<Near />}>
          <Kid t={t} id="wash" x={300} y={1384} gh={BOY} mood={t > wash + 0.5 ? 'happy2' : 'calm'} lx={0.6} ly={0.8} />
          {(() => {
            const [hx, hy] = at('wash', 300, 1384, BOY, 468, 560);
            return (
              <g>
                {/* the water falls from the painted tap on to his hands */}
                <path d={`M385 713Q${384 + sn(t, 0.3) * 2} ${(713 + hy) / 2} ${383 + sn(t, 0.23) * 3} ${hy - 22}`} stroke="#5fb8dc" strokeWidth={21} fill="none" strokeLinecap="butt" />
                <path d={`M385 713Q${384 + sn(t, 0.3) * 2} ${(713 + hy) / 2} ${383 + sn(t, 0.23) * 3} ${hy - 22}`} stroke="#d4f4ff" strokeWidth={14} fill="none" strokeLinecap="butt" />
                <path d={`M381 716V${hy - 30}`} stroke="#fff" strokeWidth={4} strokeDasharray="26 16" strokeDashoffset={-t * 420} opacity=".95" />
                {[...Array(10)].map((_, i) => {
                  const q = (t * 2.6 + rnd(i * 7)) % 1,
                    d = (i % 2 ? 1 : -1) * (24 + rnd(i) * 66);
                  return <circle key={i} cx={383 + d * q} cy={hy - 24 - Math.sin(q * Math.PI * 0.9) * (22 + rnd(i * 3) * 34) + q * q * 30} r={7 * (1 - q * 0.6)} fill="#d4f4ff" stroke="#5fb8dc" strokeWidth={2} />;
                })}
                {[0, 1, 2, 3, 4].map((i) => {
                  const q = (t * 2 + i / 5) % 1;
                  return <path key={i} d={`M${hx - 40 + i * 20} ${hy + 40 + q * 60}v18`} stroke="#d8f6ff" strokeWidth={8} strokeLinecap="round" opacity={1 - q} />;
                })}
                {[...Array(13)].map((_, i) => {
                  const q = (t * 0.7 + rnd(i)) % 1;
                  return <circle key={i} cx={hx + (rnd(i * 3) - 0.5) * 200 + sn(t, 1, i) * 10} cy={hy - q * 190} r={(8 + rnd(i * 5) * 16) * Math.sin(q * Math.PI)} fill="#fff" fillOpacity=".5" stroke="#8fd3e8" strokeWidth={2.5} />;
                })}
                {[0, 1, 2, 3].map((i) => {
                  const q = cl((t - wash - 0.35 - i * 0.14) / 0.55);
                  return <Germ key={i} t={t} x={hx + [-66, 44, 76, -30][i] + q * [-30, 60, 110, 20][i]} y={hy + [-6, -34, 8, 22][i] - Math.sin(q * Math.PI) * [30, 80, 60, 10][i] + q * q * 150} r={25 * (1 - 0.5 * q)} seed={i} feel="shock" a={q * 300} o={cl((1 - q) * 5)} />;
                })}
              </g>
            );
          })()}
        </Kitchen>
      )}
      {t < cover && t > wash && clean > 0.4 && <Sparks t={t} n={10} x={600} y={440} w={380} h={330} r={34} c="#ffffff" />}
      {t >= cover && t < many && (
        <Kitchen t={t} v={c}>
          <Dust t={t} a={clang} x={plate.x} y={plate.y - 2} w={400} n={14} />
          {Food}
          <g transform={`translate(${plate.x} ${mix(-300, plate.y - 6, dome) - 26 * arc(t, clang, clang + 0.18)})`} strokeLinejoin="round">
            <path d="M-206 0Q-206 -196 0 -204Q206 -196 206 0Q0 40 -206 0Z" fill="#d6f2f6" fillOpacity=".3" stroke={NAVY} strokeWidth={7} />
            {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
              <path key={i} d={`M${i * 60} ${18 - Math.abs(i) * 5}Q${i * 62} -140 0 -204`} stroke="#fff" strokeWidth={3.4} fill="none" opacity=".8" />
            ))}
            {[-50, -100, -148].map((y) => (
              <path key={y} d={`M${-Math.sqrt(1 - (y / 204) ** 2) * 206} ${y}Q0 ${y + 34} ${Math.sqrt(1 - (y / 204) ** 2) * 206} ${y}`} stroke="#fff" strokeWidth={3.4} fill="none" opacity=".8" />
            ))}
            <path d="M-206 0Q0 40 206 0" fill="none" stroke="#ef6a55" strokeWidth={13} />
            <circle cy={-216} r={18} fill="url(#pBrass)" stroke={NAVY} strokeWidth={5} />
          </g>
          {[0, 1, 2, 3, 4].map((i) => {
            const d = i % 2 ? 1 : -1,
              q = Math.max(0, t - clang - 0.02),
              x = plate.x + d * (232 + (i > 2 ? 70 : 0) + q * (520 + i * 60)),
              y = plate.y - 40 - Math.max(0, q * 700 - q * q * 1100);
            return <Germ key={i} t={t} x={x} y={y} r={36 + (i % 3) * 6} seed={i} feel={q > 0 ? 'shock' : 'sly'} a={q * 500 * d} />;
          })}
        </Kitchen>
      )}
      {t >= many && p < 1 && (
        <g>
          <Kitchen t={t} v={f} day={0}>
            <Pool x={1000} y={700} r={760} o={0.5} />
            {(() => {
              const hop = (i: number) => Math.abs(sn(t, 0.62, i * 0.17)) * 30,
                inn = (i: number) => (1 - popIn(t, many + 0.03 + i * 0.06, 0.32)) * 700;
              return (
                <g>
                  <Lacto t={t} x={690} y={866 - inn(0)} h={236} seed={7} boss feel="joy" pose="wave" up={hop(0)} />
                  <Lacto t={t} x={560} y={862 - inn(1)} h={196} seed={3} feel="joy" pose="up" up={hop(1)} />
                  <Yeast t={t} x={870} y={870 - inn(2)} r={82} seed={3} feel="joy" pose="up" up={hop(2)} bud={0.6} />
                  <Soily t={t} x={1060} y={866 - inn(3)} r={76} kind="rot" seed={2} feel="joy" pose="up" up={hop(3)} />
                  <Soily t={t} x={1240} y={868 - inn(4)} r={74} kind="bean" seed={4} feel="joy" pose="up" up={hop(4)} />
                  <Yeast t={t} x={1410} y={866 - inn(5)} r={66} seed={8} feel="joy" pose="up" up={hop(5)} bud={0.3} />
                </g>
              );
            })()}
          </Kitchen>
          <Pop t={t} a={wd(8, 'on') - 0.05} b={soil + 0.35} x={960} y={230} s={150} c={GOLD}>
            on our side!
          </Pop>
          <NotToScale t={t} a={many + 0.3} b={soil + 0.3} />
        </g>
      )}
      {p > 0 && (
        <Iris id="i14" x={960} y={780} p={p} c="#7a4a2c">
          <Place id="garden" v={g} d={1}>
            {/* a gang in the soil takes old peels to pieces */}
            <g>
              {rot > 0.02 && (
                <g transform={`translate(1520 1050) scale(${0.6 + 0.4 * rot} ${rot})`} strokeLinejoin="round">
                  <path d="M-330 0Q-318 -52 -262 -50Q-246 -108 -182 -98Q-150 -152 -84 -134Q-36 -178 22 -146Q84 -172 122 -122Q184 -128 206 -78Q272 -80 288 -36Q326 -30 334 0Q0 34 -330 0Z" fill="url(#pSoil)" stroke="#150a05" strokeWidth={6} />
                  <path d="M-250 -38Q-226 -84 -178 -80M-90 -112Q-40 -148 14 -124M120 -100Q166 -104 190 -64" stroke="#b07a4c" strokeWidth={8} fill="none" strokeLinecap="round" opacity=".7" />
                  {[...Array(30)].map((_, i) => (
                    <ellipse key={i} cx={(rnd(i) - 0.5) * 500} cy={-12 - rnd(i * 3) * 84 * (1 - Math.abs(rnd(i) - 0.5) * 1.5)} rx={6 + rnd(i * 5) * 12} ry={4 + rnd(i * 5) * 7} fill={['#6b4326', '#2c180c', '#a8743c', '#74863a'][i % 4]} />
                  ))}
                </g>
              )}
              {[1330, 1480, 1700].map((x, i) => (
                <g key={x} transform={`translate(${x} ${[968, 902, 960][i]}) scale(${1.1 * popIn(t, manure + 0.25 + i * 0.12, 0.45)}) rotate(${sn(t, 1.5, i * 0.3) * 6})`} stroke="#1c4a24" strokeWidth={4} strokeLinejoin="round">
                  <path d="M0 6Q-3 -22 0 -46" fill="none" strokeWidth={7} />
                  <path d="M0 -44Q-34 -72 -48 -44Q-24 -26 0 -44ZM0 -44Q34 -76 50 -46Q24 -26 0 -44Z" fill="#8fe05a" />
                </g>
              ))}
              <Peel x={1420} y={930} s={1.35} a={-8} eaten={rot} />
              <Peel x={1640} y={938} s={1.2} a={14} eaten={cl(rot * 1.2 - 0.1)} />
              {[[1240, 1000, 42, 1], [1330, 838, 34, 2], [1530, 836, 42, 3], [1730, 850, 36, 4], [1810, 1000, 42, 5], [1440, 1040, 44, 6], [1600, 1046, 42, 7]].map(([x, y, r, s], i) => (
                <Soily key={i} t={t} x={x + sn(t, 0.7, i * 0.2) * 8} y={mix(y, [1004, 958, 906, 962, 1004, 1046, 1050][i], rot)} r={r} kind="rot" seed={s} go={1} feel={t > manure + 0.2 ? 'joy' : 'eat'} pose={t > manure + 0.2 ? 'up' : 'walk'} up={t > manure + 0.2 ? Math.abs(sn(t, 0.6, i * 0.2)) * 18 : 0} look={x < 1520 ? 0.8 : -0.8} ly={0.5} />
              ))}
              {t > peels - 0.2 && t < manure + 0.4 && [...Array(12)].map((_, i) => {
                const q = (t * 1.5 + rnd(i)) % 1;
                return <rect key={i} x={1430 + rnd(i * 3) * 200 + (rnd(i * 7) - 0.5) * 180 * q} y={880 - Math.sin(q * Math.PI) * 90 + q * 50} width={15 * (1 - q)} height={10 * (1 - q)} rx={3} fill={i % 2 ? '#f4c62c' : '#8a5a20'} transform={`rotate(${q * 200} ${1430 + rnd(i * 3) * 200} 880)`} />;
              })}
            </g>
            {/* knots on the bean roots, full of helpers */}
            <g>
              {t > roots && (
                <g>
                  <path d={'M' + LINE.map((q) => q.join(' ')).join('L')} fill="none" stroke="#d8ff9a" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" opacity={0.3 * pr(t, feed - 0.2, feed + 0.4)} />
                  {[...Array(22)].map((_, i) => {
                    const q = (t - roots - 0.7) * 0.62 - i * 0.075 + 0.35;
                    if (q < 0 || q > 1) return null;
                    const [x, y] = along(q % 1);
                    return (
                      <g key={i}>
                        <circle cx={x} cy={y} r={34} fill="url(#pLight)" />
                        <circle cx={x + sn(t, 0.6, i) * 4} cy={y} r={11} fill="#c6f36a" stroke="#3c5608" strokeWidth={3} />
                      </g>
                    );
                  })}
                </g>
              )}
              {KNOTS.map(([x, y, r, s], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r={r * 1.5} fill="#f4b6e4" opacity={0.2 + 0.08 * sn(t, 1.2, i * 0.2)} />
                  <path d={`M${x - r * 1.22} ${y}Q${x - r * 1.2} ${y - r * 1.2} ${x} ${y - r * 1.18}Q${x + r * 1.24} ${y - r * 1.16} ${x + r * 1.2} ${y + r * 0.1}Q${x + r * 1.1} ${y + r * 1.2} ${x} ${y + r * 1.16}Q${x - r * 1.16} ${y + r * 1.1} ${x - r * 1.22} ${y}Z`} fill="#c99a6a" stroke="#4a2a14" strokeWidth={4} />
                  <circle cx={x} cy={y} r={r * 0.92} fill="#8a4a5a" stroke="#4a2a14" strokeWidth={3} />
                  <Soily t={t} x={x} y={y + r * 1.02} r={r * 0.82} kind="bean" seed={s} feel={t > feed ? 'joy' : 'go'} pose="walk" look={sn(t, 2, i * 0.3)} />
                </g>
              ))}
              {/* and the plant perks up */}
              {t > feed && (
                <g>
                  {[[176, 150, -34, 1.2], [120, 250, 200, 1.1], [232, 300, 10, 1.3], [70, 380, 190, 1.2], [255, 420, 14, 1.1], [330, 150, -20, 1.1], [360, 330, 20, 1.2], [420, 210, -10, 1]].map(([x, y, a, s], i) => (
                    <g key={i} transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.6, i * 0.2) * 5}) scale(${s * 0.95 * popIn(t, feed + 0.25 + i * 0.09, 0.45)})`} stroke="#1c4a24" strokeWidth={4} strokeLinejoin="round">
                      <path d="M0 0Q34 -46 98 -14Q56 40 0 0Z" fill="#7fd45a" />
                      <path d="M4 0Q44 -8 88 -12" fill="none" stroke="#3c8a3c" strokeWidth={3} />
                    </g>
                  ))}
                  {[[205, 170, 0.9], [300, 290, 1.1], [90, 300, 0.95], [410, 260, 0.9]].map(([x, y, s], i) => (
                    <g key={i} transform={`translate(${x} ${y}) rotate(${sn(t, 1.1, i * 0.3) * 9}) scale(${s * popIn(t, feed + 0.5 + i * 0.12, 0.5)})`} stroke="#1c4a24" strokeWidth={4.5} strokeLinejoin="round">
                      <path d="M-4 -8Q-26 70 4 140Q14 156 20 138Q44 66 14 -8Z" fill="#a8e86a" />
                      {[22, 60, 98].map((q) => (
                        <ellipse key={q} cx={6} cy={q} rx={14} ry={15} fill="#c9f58a" strokeWidth={2.5} />
                      ))}
                      <g strokeLinecap="round" fill="none">
                        <path d="M-5 34q5 -6 9 0M9 34q5 -6 9 0" />
                        <path d="M0 47q6 9 13 0" />
                      </g>
                    </g>
                  ))}
                  <Sparks t={t} n={10} x={40} y={80} w={440} h={380} r={24} c="#f4ffb0" />
                </g>
              )}
            </g>
          </Place>
          <Motes t={t} n={24} c="#ffe9b0" o={0.4} r={3.4} />
          <Pop t={t} a={manure + 0.1} b={roots + 0.1} x={960} y={190} s={140} c="#ffd9a0">
            rich manure
          </Pop>
          <Pop t={t} a={roots + 0.75} b={feed + 0.25} x={1290} y={240} s={80} c="#ffd4f2">
            helpers on bean roots
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 9  So in the morning, lift the lid. It worked. You did nothing. They did everything. And now, you are going to eat the staff. */
const S9: React.FC<T> = ({t}) => {
  const lift = wd(9, 'lift') + 0.05,
    worked = wd(9, 'worked') - 0.1,
    none = wd(9, 'You') - 0.12,
    they = wd(9, 'They') - 0.12,
    now = wd(9, 'And') - 0.15,
    you = wd(9, 'you', 2) - 0.1,
    eat = wd(9, 'eat') - 0.25,
    staff = wd(9, 'staff');
  const kv = knock(fly(t, [[L(9) - 0.4, 960, 560, 1.05], [lift - 0.1, 1090, 620, 1.36], [worked, 1130, 610, 1.4], [none, 1150, 620, 1.5]]), t, worked, 12),
    bv = fly(t, [[none, 640, 640, 1.5], [they, 700, 640, 1.4]]),
    hv = fly(t, [[they, 960, 640, 1.3], [they + 0.8, 960, 620, 1.08], [now, 960, 600, 1.06], [you, 960, 560, 1.02], [eat, 960, 560, 1.06]]),
    ev = knock(fly(t, [[eat, 1000, 560, 1.7], [eat + 0.5, 960, 540, 1.08], [staff - 0.1, 950, 530, 1.1], [staff + 0.6, 900, 430, 1.5], [staff + 2, 900, 430, 1.56]]), t, staff + 0.05, 10);
  const up = pr(t, lift, lift + 0.4, back),
    enter = pr(t, now, now + 0.4, eo),
    ufo = pr(t, now + 0.15, you + 0.55, eo),
    p = pr(t, eat, eat + 0.45, ei);
  return (
    <g>
      <Paint />
      {t < none && (
        <g>
          <Kitchen t={t} v={kv} day={pr(t, L(9) - 0.3, L(9) + 0.7)}>
            {t > lift && <g style={{mixBlendMode: 'screen'}}><Rays x={SPOT.x} y={RIM} c="#ffe9a0" o={0.35 * up} a={t * 14} n={16} r={900} /></g>}
            <Bowl t={t} {...SPOT} set={1} jig={t > worked ? Math.exp(-(t - worked) * 2.2) * 2 : 0.3} lid={1} lidX={up * 34} lidY={-up * 104} lidA={up * 14} glow={0.7 * up} />
            <Kid t={t} id="peek" x={1012 + up * 14} y={FEET + 16 - up * 82} gh={BOY} mood={t > worked ? 'happy2' : t > lift + 0.2 ? 'shock' : 'calm'} lx={0.8} ly={0.9} />
            {t > lift + 0.2 && <Sparks t={t} n={9} x={SPOT.x - 170} y={RIM - 170} w={340} h={190} r={26} c="#fffbd0" />}
          </Kitchen>
          <Pop t={t} a={worked} b={none} x={1480} y={230} s={170} c={GOLD} r={4}>
            curd!
          </Pop>
        </g>
      )}
      {t >= none && t < they && (
        <g>
          <Bedroom t={t} v={bv} kv={{cx: 1060, cy: 560, z: 1.05}} />
          <Pop t={t} a={none + 0.08} b={they} x={1150} y={920} s={120} c="#cfe0ff" r={-2}>
            your night shift
          </Pop>
        </g>
      )}
      {t >= they && p < 1 && (
        <Hall t={t} v={hv} night={mix(0.6, 0.12, enter)} lit={0.6 * enter} thick={1}>
          <Layer v={hv}>
            <Hatch open={enter} y={-60} />
            <Crew
              t={t}
              rows={[[888, 104, 96], [922, 128, 122], [968, 164, 160]]}
              go={t < now ? 0.9 : 0}
              pace={3}
              x={(Math.min(t, now) - they) * 90}
              mood={(x, s) => (t < now ? (rnd(s) > 0.6 ? 'eat' : 'go') : t < you + 0.2 ? 'shock' : 'joy')}
              pose={(_, s) => (t < now ? (rnd(s) > 0.55 ? 'hammer' : 'walk') : t < you + 0.2 ? 'walk' : rnd(s) > 0.5 ? 'wave' : 'up')}
              look={(x) => (t < now ? 0.5 : cl((960 - x) / 500, -1, 1))}
              ly={t < now ? 0 : -1}
              hop={(_, __, s) => (t > you + 0.2 ? Math.abs(sn(t, 0.55, rnd(s))) * 22 : 0)}
              clear={[830, 1090]}
            />
            {t < now &&
              [0, 1, 2, 3, 4].map((i) => {
                const x = ((i * 460 + (t - they) * 420) % 2300) - 200;
                return <Lacto key={i} t={t} x={x} y={1046} h={236} seed={i + 30} go={1} pace={3} pose="carry" feel="joy" load={i % 2 ? <Acid t={t} x={0} y={-16} r={20} seed={i} /> : <Globe t={t} x={0} y={-20} r={23} seed={i + 60} glow={0.6} />} />;
              })}
            {t >= now && (
              <g>
                <polygon points={`${800},${mix(-300, 330, ufo)} 1120,${mix(-300, 330, ufo)} 1420,1080 500,1080`} fill="#fff3a8" opacity={0.4 * ufo + 0.05 * sn(t, 0.3)} style={{mixBlendMode: 'screen'}} />
                <Ship t={t} x={960 + sn(t, 1.9) * 24} y={mix(-400, 330, ufo) + sn(t, 1.3) * 10} w={860} lights={1} jet={0.35} curd={false} a={sn(t, 1.7) * 3} />
                <Lacto t={t} x={960} y={1040} h={310} seed={7} boss feel={t < you + 0.3 ? 'shock' : 'go'} pose={t < you + 0.3 ? 'point' : 'salute'} ly={-1} look={0} bag={t > you} up={t < now + 0.35 ? arc(t, now + 0.05, now + 0.35) * 70 : 0} />
              </g>
            )}
          </Layer>
          <Pop t={t} a={they + 0.1} b={now} x={960} y={190} s={130} c={GOLD}>
            their night shift
          </Pop>
        </Hall>
      )}
      {p > 0 && (
        <Iris id="i15" x={960} y={400} p={p} c="#ffe9a0">
          <Kitchen t={t} v={ev} day={1} />
          <Layer v={ev}>
            {(() => {
              const gh = 1150,
                x = 960,
                y = 1190 - Math.abs(sn(t, 1.24)) * 14,
                [sx, sy] = at('eat', x, y, gh, 262, 436);
              return (
                <g>
                  <Kid t={t} id="eat" x={x} y={y} gh={gh} mood={t > staff ? 'laugh' : 'happy2'} lx={-0.4} ly={0.9} a={t > staff ? sn(t, 1.24) * 1.6 : 0} />
                  {[-17, -3, 11, 25].map((d, i) => (
                    <Lacto key={d} t={t} x={sx + d} y={sy - 4 + Math.abs(d - 4) * 0.12} h={i === 1 ? 66 : 52} boss={i === 1} seed={i === 1 ? 7 : i} feel={i === 1 ? 'shock' : 'joy'} pose={i === 1 ? 'salute' : 'wave'} />
                  ))}
                </g>
              );
            })()}
          </Layer>
          <Pop t={t} a={staff - 0.05} b={LE(9) + 1.75} x={960} y={960} s={116} c={GOLD} r={-2}>
            thank you, staff!
          </Pop>
          <NotToScale t={t} a={eat + 0.5} b={LE(9) + 1.75} x={300} />
          <Confetti t={t} a={staff + 0.1} x={960} y={420} n={80} v={1700} life={3.2} />
        </Iris>
      )}
      <Recap
        t={t}
        a={LE(9) + 1.7}
        rows={[
          'Microorganisms are too small to see.',
          'Lactobacillus turns warm milk into curd.',
          'Its lactic acid makes curd thick and sour.',
          'In cold milk the bacteria hardly work.',
          'Yeast makes carbon dioxide; dough puffs up.',
        ]}
      />
      {/* the night shift walks home under the card, and the foreman waves from the top of it */}
      {t > LE(9) + 1.9 && (
        <g>
          <Lacto t={t} x={1440} y={134} h={112 * popIn(t, LE(9) + 2.3)} seed={7} boss feel="joy" pose="wave" up={Math.abs(sn(t, 0.7)) * 9} />
          {[...Array(11)].map((_, i) => {
            const x = -140 + (t - LE(9) - 1.9) * 330 - i * 168;
            return i % 4 === 3 ? (
              <Yeast key={i} t={t} x={x} y={1052} r={38} seed={i} feel="joy" pose="walk" go={1} bud={0.5} />
            ) : (
              <Lacto key={i} t={t} x={x} y={1056} h={108} seed={i + 3} feel={i % 3 ? 'joy' : 'tired'} pose={i % 2 ? 'hammer' : 'walk'} go={1} pace={0.7} bag={i % 3 === 0} look={0.8} />
            );
          })}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#5fd0d8', 960, 560]},
  {C: S4, k: 'zoom', from: ['#ffd98a', 1100, 690]},
  {C: S5, from: ['#ffd23a', 1160, 620]},
  {C: S6, from: ['#d8f25a', 960, 560]},
  {C: S7, from: ['#ffe9b8', 960, 620]},
  {C: S8, from: ['#c97a2c', 960, 620]},
  {C: S9, from: ['#ffe9a0', 640, 420]},
];
