// "You Have Never Sucked Up a Drink"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Cross, GOLD, Glow, L, LE, Layer, Motes, Pic, Place, Point, Poof, Pop, Rain, Rays, Shimmer, Sparks, Stars, Streaks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Arm, BIG, Bank, BehindTable, BigGlass, Board, Cafe, Calendar, Camp, Dial, Drink, Gauge, Giant, Girl, INKY, Iris, Kite, Lemon, PINH, Paint, Pan, Pancake, Pin, Puff, Shove, Slab, Stack, Stand, Sucker, Thumb, levels, lips, pj, popIn, type Pose} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* where the girl and her drink are, in every scene at the cafe */
const GX = 700,
  GY = 1560,
  GH = 1250,
  DX = 1060,
  DY = 1030,
  LIPS = lips(GX, GY, GH);
const CafeGirl: React.FC<{t: number; id: Pose; mood?: any; lx?: number; ly?: number; since?: number; shut?: number; gulp?: number; a?: number; x?: number; y?: number}> = ({x = GX, y = GY, ...p}) => (
  <BehindTable>
    <Girl x={x} y={y} gh={GH} {...p} />
  </BehindTable>
);
/* flying along the inside of the straw */
const VP: [number, number] = [205, 515];
const Tunnel: React.FC<{t: number; go: number; children?: any}> = ({t, go, children}) => {
  const q = ((go % 1) + 1) % 1,
    at = (s: number, o: number) => (
      <g opacity={o} transform={`translate(430 530) scale(${s}) translate(${-VP[0]} ${-VP[1]})`}>
        <Pic id="tube" x={-96} y={-54} w={2112} />
      </g>
    );
  return (
    <g>
      {at(1.5 * Math.pow(2.4, q), 1)}
      {q > 0.6 && at(1.5 * Math.pow(2.4, q - 1) < 1.44 ? 1.45 : 1.5, (q - 0.6) / 0.4)}
      {[...Array(5)].map((_, i) => {
        const k = (((go * 1.6 + i / 5) % 1) + 1) % 1,
          R = 60 * Math.pow(32, k);
        return <circle key={i} cx={430} cy={530} r={R} fill="none" stroke={i % 2 ? '#ffffff' : '#ff9d8a'} strokeWidth={R * 0.07} opacity={0.5 * Math.sin(k * Math.PI)} />;
      })}
      {[...Array(22)].map((_, i) => {
        const k = (go * 1.9 + rnd(i * 3)) % 1,
          g = rnd(i * 7) * Math.PI * 2,
          r0 = 70 * Math.pow(26, k);
        return <path key={i} d={`M${430 + Math.cos(g) * r0} ${530 + Math.sin(g) * r0}L${430 + Math.cos(g) * r0 * 1.22} ${530 + Math.sin(g) * r0 * 1.22}`} stroke="#fff" strokeWidth={3 + 7 * k} strokeLinecap="round" opacity={0.7 * Math.sin(k * Math.PI)} />;
      })}
      {children}
    </g>
  );
};

/* 0  You have never sucked a drink up a straw. Not once. Something else has been doing it for you, your whole life. */
const S0: React.FC<T> = ({t}) => {
  const no = wd(0, 'Not'),
    turn = wd(0, 'once') - 0.05,
    dive = wd(0, 'Something') + 0.15,
    splash = wd(0, 'been') + 0.1,
    out = wd(0, 'you', 2) + 0.05;
  const late = t > out - 0.1,
    end = LE(0) + 0.7;
  const rise = late ? pr(t, out + 0.35, out + 1.2, eio) : kf(t, [[0, 0.35], [wd(0, 'drink') - 0.1, 0.72], [wd(0, 'straw') - 0.1, 1], [no, 1], [no + 0.45, 0]]);
  const v = late
    ? fly(t, [[out - 0.1, 1010, 480, 1.35], [out + 0.7, 960, 520, 1.08], [end, 985, 500, 1.13]])
    : knock(fly(t, [[0, 1000, 600, 2.35], [wd(0, 'drink'), 1010, 620, 2.15], [no - 0.1, 980, 560, 2.0], [turn + 0.35, 890, 520, 1.5], [dive - 0.05, 900, 530, 1.55], [dive + 0.5, LIPS[0], LIPS[1], 9]]), t, turn, 14);
  const p = pr(t, dive + 0.12, dive + 0.55, ei),
    q = pr(t, splash, splash + 0.35, ei),
    back0 = pr(t, out - 0.1, out + 0.4, ei);
  const peek = pr(t, splash + 0.2, splash + 0.8, back);
  const cafe = (
    <Cafe
      t={t}
      v={v}
      behind={late ? <Giant t={t} x={1010} y={262} r={150} mood="sly" lx={-0.5} ly={0.7} wink={pr(t, wd(0, 'life') - 0.1, wd(0, 'life') + 0.1) * (1 - pr(t, wd(0, 'life') + 0.5, wd(0, 'life') + 0.65))} /> : undefined}
    >
      <CafeGirl t={t} id={!late && t > turn ? 'shock' : 'sip'} mood={!late && t > no ? 'shock' : late ? 'happy' : 'calm'} lx={late ? 0.4 : t > turn ? 0 : 0.7} ly={late ? 0.6 : t > turn ? 0 : 0.6} since={turn} gulp={rise > 0.95 ? 1 : 0} />
      <Drink t={t} x={DX} y={DY} level={0.74} rise={rise} mouth={LIPS} lemon={t > no && !late ? 'shock' : late ? 'laugh' : 'happy2'} lemonLook={late ? 0.6 : -0.8} lemonHop={t > no && t < no + 0.5 ? Math.sin(((t - no) / 0.5) * Math.PI) * 40 : 0} />
      {late && (
        <g>
          <Arm t={t} from={[1225, 350]} bow={[70, 190]} hand={{x: 1046, y: 476, a: -9 + sn(t, 1.4) * 3, pose: 'shh', h: 62, flip: true}} w={76} />
        </g>
      )}
    </Cafe>
  );
  return (
    <g>
      <Paint />
      {(p < 1 || back0 > 0) && cafe}
      <Pop t={t} a={turn} b={dive + 0.1} x={1390} y={330} s={170} c="#ff8a70" r={-5}>
        NOT ONCE
      </Pop>
      {back0 < 1 && (
        <g opacity={1}>
          <Iris id="i0" x={960} y={540} p={p}>
            <Tunnel t={t} go={(t - dive) * 0.95} />
          </Iris>
          <Iris id="i0b" x={430} y={530} p={q} c="#fff6b8">
            <Place id="lemonade" v={fly(t, [[splash, 700, 560, 1.7], [out, 960, 540, 1.12]])} d={1}>
              {/* somebody is looking in through the glass */}
              <g opacity={0.93}>
                <Giant t={t} x={1040} y={620 + (1 - peek) * 700} r={270} mood="sly" lx={sn(t, 1.2) * 0.5} ly={0} />
              </g>
              <rect x={-96} y={-54} width={2112} height={1188} fill="#ffcf2a" opacity=".22" />
            </Place>
            <Motes t={t} n={40} c="#fffbe0" vy={-160} r={7} o={0.8} />
          </Iris>
        </g>
      )}
      {back0 > 0 && back0 < 1 && (
        <Iris id="i0c" x={960} y={540} p={back0}>
          {cafe}
        </Iris>
      )}
    </g>
  );
};

/* 1  It is the air. It looks like nothing. But there is a tall stack of it above you, and it pushes on everything, from every side. */
const TOP = 1500;
/* where the air pushes on her: x, y, direction */
const HUG: [number, number, number][] = [[700, 308, 90], [796, 340, 122], [604, 340, 58], [856, 440, 170], [544, 440, 10], [862, 570, 184], [538, 570, -4], [896, 745, 190], [504, 745, -10], [806, 890, 180], [594, 890, 0]];
const S1: React.FC<T> = ({t}) => {
  const air = wd(1, 'air'),
    none = wd(1, 'nothing') - 0.25,
    tall = wd(1, 'tall') - 0.35,
    up = wd(1, 'above'),
    down = wd(1, 'and'),
    every = wd(1, 'everything') - 0.55,
    side = wd(1, 'every') - 0.55,
    end = LE(1) + 0.6;
  const c = TOP * (pr(t, tall, up, eio) - pr(t, down, down + 0.75, eio)),
    fast = t < down ? Math.sin(cl((t - tall) / (up - tall)) * Math.PI) : Math.sin(cl((t - down) / 0.75) * Math.PI);
  const back1 = t > down;
  const LX = 1240,
    LYY = mix(700, 400, pr(t, side - 0.1, side + 0.4, back));
  const v = !back1
    ? fly(t, [[L(1) - 0.4, 985, 500, 1.13], [air + 0.4, 1000, 480, 1.18], [none + 0.6, 960, 500, 1.12], [tall, 960, 540, 1.03]])
    : fly(t, [[down + 0.5, 960, 540, 1.03], [every, 960, 560, 1.06], [side, 1000, 560, 1.12], [side + 0.75, LX - 30, LYY + 40, 1.9], [end, LX - 30, LYY + 40, 2.02]]);
  const aside = 180 * pr(t, L(1) - 0.05, air + 0.15, eio), // he floats clear of her pointing finger
    ghost = pr(t, none, none + 0.5),
    wv = t > air - 0.2 && t < none ? sn(t, 0.55) * 20 : 0;
  const rows = [...Array(24)].map((_, i) => i);
  const ring = (n: number, cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, r: number, at: number, seed: number, closed = false) =>
    [...Array(n)].map((_, i) => {
      const g = ((a0 + ((a1 - a0) * i) / (closed ? n : n - 1)) * Math.PI) / 180,
        k = pr(t, at + rnd(i + seed) * 0.25, at + 0.4 + rnd(i + seed) * 0.25, back),
        far = 1 + (1 - k) * 4;
      return <Puff key={seed + '' + i} t={t} x={cx + Math.cos(g) * rx * far} y={cy + Math.sin(g) * ry * far} a={(Math.atan2(-Math.sin(g) * ry, -Math.cos(g) * rx) * 180) / Math.PI} r={r} seed={i * 1.7 + seed} o={cl(k * 3)} />;
    });
  return (
    <g>
      <Paint />
      <g transform={`translate(0 ${c})`}>
        <Cafe
          t={t}
          v={v}
          behind={t < tall ? <Giant t={t} x={1010 + aside} y={262 - aside * 0.14} r={150} mood={t > none ? 'sly' : 'happy'} lx={-0.4} ly={0.6} ghost={ghost} /> : undefined}
        >
          <CafeGirl
            t={t}
            id={back1 ? 'shock' : t > none ? 'shock' : t > air - 0.1 ? 'point' : 'shock'}
            mood={back1 ? 'happy2' : t > none ? 'worry' : t > air - 0.1 ? 'happy2' : 'shock'}
            lx={back1 ? cl((t - side) * 2) : t > none && t < tall ? sn(t, 0.9) : 0.7}
            ly={back1 ? 0 : t > none ? -0.5 : -0.7}
            since={back1 ? down : t > none ? none : air - 0.1}
          />
          <Drink t={t} x={DX} y={DY} level={0.74} rise={0} mouth={LIPS} lemon={t > side - 0.15 && back1 ? null : 'calm'} lemonLook={0.2} />
          {t < tall && <Arm t={t} from={[1230 + aside, 330 - aside * 0.14]} bow={[70, 70]} hand={{x: 1385 + aside, y: 430 - aside * 0.1, a: 10 + wv, pose: 'open', h: 66}} w={76} o={1 - ghost} />}
          {back1 && (
            <g>
              <g>
                {HUG.map(([x, y, a], i) => {
                  const k = pr(t, every + rnd(i) * 0.25, every + 0.4 + rnd(i) * 0.25, back),
                    g = (a * Math.PI) / 180,
                    far = (1 - k) * 700;
                  return <Puff key={i} t={t} x={x - Math.cos(g) * far} y={y - Math.sin(g) * far} a={a} r={38} seed={i * 1.7 + 3} o={cl(k * 3)} />;
                })}
                {ring(5, DX, 905, 112, 150, -28, 28, 24, every + 0.1, 20)}
                {ring(6, 1405, 910, 128, 128, 178, 372, 26, every + 0.2, 40)}
                {ring(5, 268, 910, 122, 110, 190, 350, 26, every + 0.15, 60)}
              </g>
              {t > side - 0.15 && (
                <g>
                  <Lemon t={t} x={LX} y={LYY} r={70 * (1 - 0.04 * (0.5 + 0.5 * sn(t, 0.85)))} mood={t > side + 0.6 ? 'worry' : 'shock'} a={(1 - pr(t, side - 0.1, side + 0.4)) * -200} />
                  {ring(8, LX, LYY, 74, 74, 0, 360, 23, side + 0.4, 80, true)}
                  {[...Array(8)].map((_, i) => {
                    const g = (i * 45 + 22.5) * (Math.PI / 180),
                      k = pr(t, side + 0.75, side + 1.05, back);
                    return <Shove key={i} t={t} x={LX + Math.cos(g) * 80} y={LYY + Math.sin(g) * 80} a={i * 45 + 22.5 + 180} l={92} w={15} c="blue" p={k} />;
                  })}
                </g>
              )}
            </g>
          )}
        </Cafe>
        {c > 2 && (
          <g>
            {/* higher and higher: the painted sky, and above it the first stars */}
            <g transform={`translate(0 ${-1188})`}>
              <Pic id="sky" x={-96} y={0} w={2112} />
            </g>
            <rect x={-20} y={-2600} width={1960} height={1414} fill="#0c1c33" />
            <g transform="translate(0 -2200)">
              <Stars t={t} n={60} c="#dbe8ff" />
            </g>
            <Bank t={t} y={0} />
            {rows.map((i) => {
              const n = i < 7 ? 3 : i < 15 ? 2 : 1,
                y = 330 - i * 76;
              return [...Array(n)].map((_, j) => (
                <Stand key={i + '_' + j} t={t} x={GX + (j - (n - 1) / 2) * 92 + sn(t, 3, i * 0.07) * (2 + i * 1.1)} y={y} r={38} feel={i === 23 ? 'joy' : i < 5 ? 'tired' : i < 14 ? 'calm' : 'joy'} seed={i * 3.1 + j} look={sn(t, 2, i * 0.13)} shadow={false} arms={i > 13 ? 1 : 0} />
              ));
            })}
          </g>
        )}
      </g>
      {fast > 0.3 && c > 2 && (
        <g opacity={fast * 0.6}>
          {[...Array(16)].map((_, i) => {
            const q = (((t * (t < down ? 1.7 : -2.6) + rnd(i * 3)) % 1) + 1) % 1;
            return <rect key={i} x={rnd(i * 7) * 1900} y={-300 + q * 1500} width={6} height={240} rx={3} fill="#fff" opacity=".7" />;
          })}
        </g>
      )}
      <Pop t={t} a={air} b={none - 0.05} x={430} y={190} s={130} c={GOLD} r={-4}>
        the air!
      </Pop>
      <Pop t={t} a={up - 0.15} b={down + 0.05} x={1290} y={420} s={92}>
        a tall stack of air
      </Pop>
      <Pop t={t} a={wd(1, 'every') + 0.05} x={960} y={985} s={104} c={GOLD}>
        from every side
      </Pop>
    </g>
  );
};

/* the street, sharp or soft */
const Street: React.FC<{t: number; v: View; children?: any; wind?: number}> = ({t, v, children, wind = 0.2}) => {
  const near = cl((v.z - 1.5) / 0.8);
  return (
    <g>
      <Place id="street" v={v} d={1} />
      {near > 0 && <Place id="street_blur" v={v} d={1} op={near * 0.5} />}
      <Place id="street" v={v} d={1} op={0}>
        <Shimmer t={t} x0={1130} x1={1920} y0={712} y1={820} n={36} c="#d8fbff" o={0.6 * (1 - near)} />
        {[0, 1, 2].map((i) => {
          const bx = ((t * (70 + i * 16) + i * 640) % 2200) - 120,
            f = Math.sin(t * 9 + i) * 14;
          return <path key={i} d={`M${bx - 24} ${190 + i * 56 - f}Q${bx - 9} ${178 + i * 56} ${bx} ${190 + i * 56}Q${bx + 9} ${178 + i * 56} ${bx + 24} ${190 + i * 56 - f}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />;
        })}
        {children}
      </Place>
      <Motes t={t} n={22} c="#ffd7dd" r={5} vx={-40 - wind * 300} vy={18} o={0.8} />
    </g>
  );
};
/* the top of her head, when she stands on the pavement gh tall */
const HGH = 330,
  HX = 960,
  HY = 1012,
  HK = HGH / 1779;
const TOPS = {shock: [HX - 2 * HK, HY - 1772 * HK], squash: [HX + 112 * HK, HY - 1520 * HK]} as const;
const Patch: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => (
  <g transform={`translate(${x} ${y}) scale(${p})`} strokeLinejoin="round">
    <path d="M-34 0L-22 -13H34L24 0Z" fill="#ffc92e" stroke={INKY} strokeWidth={2.4} />
    <path d="M-34 0V6H24V0ZM24 0L34 -13V-7L24 6Z" fill="#d98a0c" stroke={INKY} strokeWidth={2.4} />
    {[1, 2, 3, 4].map((i) => (
      <path key={i} d={`M${-34 + i * 11.6} 0l${12 - i * 0.4} -13M${-34 + i * 2.6 * 1} ${-i * 2.6}h57`} stroke={INKY} strokeWidth={0.9} opacity=".55" />
    ))}
  </g>
);
/* 2  How hard? On a patch just fifteen centimetres square ... three grown men, standing on your head. */
const S2: React.FC<T> = ({t}) => {
  const patch = wd(2, 'patch'),
    fif = wd(2, 'fifteen'),
    square = wd(2, 'centimetres') + 0.35,
    pushes = wd(2, 'pushes'),
    drop = wd(2, 'weight'),
    kg = wd(2, 'kilograms'),
    three = wd(2, 'three') - 0.05,
    lands = [three + 0.12, wd(2, 'men') + 0.05, wd(2, 'standing') + 0.35],
    head = wd(2, 'head');
  const heavy = t > drop,
    id: Pose = heavy ? 'squash' : 'shock',
    [px, py] = TOPS[heavy ? 'squash' : 'shock'],
    count = Math.round(225 * pr(t, drop, kg + 0.1, (x) => x)),
    grow = mix(0.36, 1, count / 225),
    out = pr(t, three - 0.42, three - 0.15, ei);
  let v = fly(t, [[L(2) - 0.4, 960, 800, 2.0], [patch, 960, 720, 3.7], [fif + 0.8, 960, 705, 3.9], [pushes + 0.2, 960, 690, 3.2], [drop - 0.3, 960, 640, 2.5], [kg, 965, 700, 1.95], [three - 0.2, 965, 640, 1.6], [lands[1], 960, 560, 1.08], [LE(2) + 0.6, 960, 545, 1.03]]);
  v = knock(v, t, drop, 16);
  lands.forEach((a, i) => (v = knock(v, t, a, 12 + i * 4)));
  const fall = pr(t, drop - 0.35, drop, (x) => x * x),
    [tx, ty] = pj(v, px, py);
  const quake = heavy ? Math.sin(t * 46) * 0.5 * (t > lands[0] ? 1.2 : count / 225) : 0;
  return (
    <g>
      <Paint />
      <Street t={t} v={v}>
        <ellipse cx={HX} cy={HY - 2} rx={72} ry={8} fill="#3a2414" opacity=".4" />
        <Girl t={t} id={id} x={HX + quake} y={HY} gh={HGH} mood={t < patch ? 'calm' : !heavy ? 'happy2' : t > lands[2] ? 'worry' : 'shock'} lx={heavy ? sn(t, 1.4) * 0.5 : 0} ly={-0.8} since={drop} />
        <Patch x={px + quake} y={py} p={popIn(t, patch)} />
        {/* two of the crowd measure it */}
        {!heavy && t > patch - 0.5 && (
          <g>
            <Puff t={t} x={px - 38} y={py - 4} a={20} r={17} seed={2} feel="sly" o={popIn(t, patch - 0.4)} />
            <Puff t={t} x={px + 42} y={py - 8} a={160} r={17} seed={5} feel="calm" o={popIn(t, patch - 0.25)} />
          </g>
        )}
        {/* the air climbs on and pushes, until the weight that pushes just as hard takes over */}
        {!heavy &&
          [-22, 0, 22].map((d, i) => (
            <Puff key={d} t={t} x={px + d} y={py - 11 - (1 - pr(t, square + i * 0.12, square + 0.25 + i * 0.12, (x) => x * x)) * 90} a={90} r={12} seed={i * 3 + 7} o={popIn(t, square - 0.05 + i * 0.12) * (1 - pr(t, drop - 0.12, drop - 0.02))} />
          ))}
        {t > pushes && t < drop - 0.1 && <Shove t={t} x={px} y={py - 46} a={90} l={78} p={popIn(t, pushes)} w={26} c="blue" />}
        {t > drop - 0.35 && out < 1 && (
          <g transform={`translate(${px + quake} ${py - 12 - (1 - fall) * 420}) scale(${grow * (1 - out)})`} strokeLinejoin="round" stroke={INKY}>
            <path d="M-34 -176a36 36 0 1 1 68 0" fill="none" strokeWidth={26} />
            <path d="M-34 -176a36 36 0 1 1 68 0" fill="none" stroke="#8fa2ad" strokeWidth={13} />
            <path d="M-62 -178H62L112 0H-112Z" fill="#3f566a" strokeWidth={7} />
            <path d="M-54 -168H-30L-74 -8H-100Z" fill="#7f97a8" stroke="none" opacity=".7" />
            <Txt x={0} y={-72} s={74}>
              {count}
            </Txt>
            <Txt x={0} y={-22} s={48} c="#ffc92e">
              kg
            </Txt>
          </g>
        )}
        <Poof t={t} a={three - 0.25} x={px} y={py - 90} r={130} n={12} c="#fff" />
        <Stack t={t} x={px + quake} y={py - 8} land={lands} sway={1} />
        {lands.map((a, i) => (
          <Poof key={i} t={t} a={a} x={px} y={py - i * 196} r={60} n={8} c="#fff3dc" seed={i} />
        ))}
        {heavy && [-1, 1].map((d) => <Poof key={d} t={t} a={drop} x={HX + d * 60} y={HY} r={50} n={6} c="#e9d9bd" />)}
      </Street>
      <Point t={t} a={fif} b={drop - 0.4} x={tx + 60} y={ty - 6} dx={430} dy={-190} s={56}>
        15 cm × 15 cm
      </Point>
      <Pop t={t} a={L(2) + 0.05} b={patch - 0.2} x={500} y={300} s={150} c={GOLD} r={-5}>
        how hard?
      </Pop>
      <Pop t={t} a={kg + 0.05} b={three - 0.2} x={1440} y={300} s={130} c={GOLD}>
        225 kg!
      </Pop>
      {lands.map((a, i) => (
        <Pop key={i} t={t} a={a + 0.08} x={1330} y={640 - i * 200} s={70} c={['#ffb09a', '#fff3c0', '#9ff0ea'][i]}>
          75 kg
        </Pop>
      ))}
      <Pop t={t} a={head} x={440} y={380} s={92} c={GOLD}>
        = 225 kg
      </Pop>
    </g>
  );
};
/* the kitchen: sunlight that moves, steam, dust in the light */
const Kitchen: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="kitchen" v={v} d={1}>
      <g style={{mixBlendMode: 'screen'}}>
        {[0, 1, 2].map((i) => (
          <polygon key={i} points={`${1500 + i * 150 + sn(t, 7, i * 0.2) * 20},-60 ${1590 + i * 150 + sn(t, 7, i * 0.2) * 20},-60 ${620 + i * 260},920 ${460 + i * 260},920`} fill="#fff0c0" opacity={0.12 + 0.05 * sn(t, 4, i * 0.3)} />
        ))}
      </g>
      {children}
    </Place>
    <Motes t={t} n={26} c="#fff6d8" o={0.7} r={3.6} />
  </g>
);
/* inside a body: warm, busy, full of cells */
const Inside: React.FC<{t: number; x?: number; w?: number}> = ({t, x = -100, w = 2120}) => (
  <g>
    <defs>
      <radialGradient id="body" cx=".5" cy=".45" r=".8">
        <stop offset="0" stopColor="#ffb79e" />
        <stop offset=".6" stopColor="#ec7a66" />
        <stop offset="1" stopColor="#a63a3c" />
      </radialGradient>
    </defs>
    <rect x={x} y={-100} width={w} height={1300} fill="url(#body)" />
    {[...Array(22)].map((_, i) => {
      const k = 0.6 + rnd(i * 3) * 1.1,
        cx = x + ((rnd(i) * w + t * 26 * k) % w),
        cy = -40 + ((rnd(i * 5) * 1180 + sn(t, 5, rnd(i)) * 40 + 1180) % 1180);
      return (
        <g key={i} transform={`translate(${cx} ${cy}) rotate(${rnd(i * 7) * 180 + t * 14}) scale(${k})`} opacity=".62">
          <ellipse rx={46} ry={34} fill="#d14b48" stroke="#8a2630" strokeWidth={5} />
          <ellipse rx={22} ry={14} fill="#b03a3e" />
          <path d="M-32 -14Q-18 -28 6 -27" stroke="#ff9d8a" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

/* 3  So why are you not a pancake? Because the pressure inside your body pushes back, just as hard. The two pushes balance. */
const S3: React.FC<T> = ({t}) => {
  const slam = wd(3, 'not') + 0.02,
    cut = wd(3, 'Because') - 0.15,
    inn = wd(3, 'inside') - 0.1,
    pb = wd(3, 'pushes'),
    duel = wd(3, 'The', 2) - 0.3,
    bal = wd(3, 'balance'),
    end = LE(3) + 0.9;
  const press = pr(t, slam - 0.3, slam, (x) => x * x),
    lift = pr(t, slam + 0.22, slam + 0.75, eio),
    flat = t > slam;
  const vk = knock(fly(t, [[L(3) - 0.4, 960, 560, 1.15], [slam, 960, 640, 1.35], [slam + 0.6, 960, 800, 1.7], [cut + 0.3, 960, 800, 1.8]]), t, slam, 34, 0.6);
  const headY = 962 - 477 * (1 - press * 0.72),
    handY = flat ? 850 - lift * 1000 : mix(60, headY, pr(t, L(3), slam - 0.36, eio)); // the fingertips: they touch her head, then follow it down
  const p = pr(t, cut - 0.1, cut + 0.4, ei),
    q = pr(t, duel, duel + 0.5, ei);
  const CX = 700,
    CY = 812,
    CR = 138 * popIn(t, inn - 0.1, 0.45);
  const vb = fly(t, [[cut, 760, 560, 1.12], [inn, 760, 700, 1.4], [pb, 790, 690, 1.56], [duel + 0.4, 780, 700, 1.62]]);
  const [ix, iy] = pj(vb, CX + CR, CY);
  const tremble = (1 - pr(t, bal - 0.2, bal + 0.2)) * Math.sin(t * 7) * 26 + Math.sin(t * 31) * 3;
  const vd = fly(t, [[duel, 960, 540, 1.35], [bal, 960, 540, 1.08], [end, 960, 540, 1.04]]);
  const mem = 'M' + [...Array(9)].map((_, i) => `${960 + tremble * Math.sin((i / 8) * Math.PI) + Math.sin(i * 2.1 + t * 5) * 5} ${-120 + i * 170}`).join('L');
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Kitchen t={t} v={vk}>
          <Pancake t={t} x={960} y={968} s={1.12} cakes={flat ? 1 : 0} plate mood={t > slam + 1 ? 'worry' : 'shock'} lx={sn(t, 1.1) * 0.8} jig={flat ? Math.sin((t - slam) * 22) * Math.exp(-(t - slam) * 4) * 2 : 0} />
          <Arm t={t} from={[1060, -420]} bow={[60, 0]} hand={{x: 960, y: handY - 302, a: 180, pose: 'press', h: 170}} w={190} />
          {!flat && (
            <g>
              <g transform={`translate(960 962) scale(${1 + press * 0.5} ${1 - press * 0.72})`}>
                <Girl t={t} id="squash" x={0} y={0} gh={560} mood="shock" ly={-1} />
              </g>
            </g>
          )}
          <Poof t={t} a={slam} x={960} y={950} r={200} n={22} c="#fff6dc" />
        </Kitchen>
      )}
      <Cross t={t} a={wd(3, 'pancake') + 0.42} b={cut + 0.2} x={1500} y={300} s={120} />
      <Pop t={t} a={wd(3, 'pancake')} b={cut + 0.05} x={960} y={190} s={150} c={GOLD}>
        a pancake?
      </Pop>
      {p > 0 && q < 1 && (
        <Iris id="i3" x={960} y={540} p={p}>
          <Cafe t={t} v={vb} id="c3">
            <CafeGirl t={t} id="shock" mood={t > pb ? 'happy2' : 'calm'} ly={t > inn ? 0.9 : 0} since={cut} />
            <Drink t={t} x={DX} y={DY} level={0.74} rise={0} mouth={LIPS} lemon="happy2" lemonLook={-0.8} />
            {CR > 1 && (
              <g>
                <clipPath id="xray">
                  <circle cx={CX} cy={CY} r={CR} />
                </clipPath>
                <g clipPath="url(#xray)">
                  <g transform={`translate(${CX - 260} ${CY - 170}) scale(.3)`}>
                    <Inside t={t} />
                  </g>
                  {[...Array(8)].map((_, i) => {
                    const a = i * 45 + 22.5,
                      g = (a * Math.PI) / 180;
                    return <Puff key={i} t={t} x={CX + Math.cos(g) * (CR - 5)} y={CY + Math.sin(g) * (CR - 5)} a={a} r={25} seed={i * 2.3} inner o={popIn(t, inn + 0.1 + i * 0.03)} />;
                  })}
                </g>
                <circle cx={CX} cy={CY} r={CR} fill="none" stroke={INKY} strokeWidth={13} />
                <circle cx={CX} cy={CY} r={CR} fill="none" stroke="#ffe0cf" strokeWidth={6} />
                {[...Array(8)].map((_, i) => {
                  const a = i * 45 + 22.5,
                    g = (a * Math.PI) / 180,
                    k = pr(t, pb - 0.1 + i * 0.02, pb + 0.3 + i * 0.02, back);
                  return <Puff key={i} t={t} x={CX + Math.cos(g) * (CR + 7 + (1 - k) * 300)} y={CY + Math.sin(g) * (CR + 7 + (1 - k) * 300)} a={a + 180} r={25} seed={i * 1.9 + 30} o={cl(k * 3)} />;
                })}
                {/* pairs of arrows: just as long, in and out */}
                {[...Array(8)].map((_, i) => {
                  const a = i * 45,
                    g = (a * Math.PI) / 180,
                    k = pr(t, wd(3, 'back') + i * 0.03, wd(3, 'back') + 0.35 + i * 0.03, back);
                  return (
                    <g key={i}>
                      <Shove t={t} x={CX + Math.cos(g) * (CR + 12)} y={CY + Math.sin(g) * (CR + 12)} a={a + 180} l={74} w={14} c="blue" p={k} />
                      <Shove t={t} x={CX + Math.cos(g) * (CR - 10)} y={CY + Math.sin(g) * (CR - 10)} a={a} l={74} w={14} p={k} />
                    </g>
                  );
                })}
              </g>
            )}
          </Cafe>
          <Pop t={t} a={wd(3, 'just')} b={duel + 0.1} x={1480} y={150} s={104} c={GOLD}>
            just as hard
          </Pop>
        </Iris>
      )}
      {q > 0 && (
        <Iris id="i3b" x={ix} y={iy} p={q} c="#ffd9c8">
          <Layer v={vd}>
            <g transform="translate(-430 0)">
              <Pic id="cafe" x={-96} y={-120} w={2300} />
            </g>
            <rect x={-300} y={-200} width={1260} height={1500} fill="#dff2ff" opacity=".28" />
            <clipPath id="half">
              <path d={mem + 'L2400 1240L2400 -120Z'} />
            </clipPath>
            <g clipPath="url(#half)">
              <Inside t={t} x={900} w={1200} />
            </g>
            <path d={mem} stroke={INKY} strokeWidth={62} fill="none" strokeLinejoin="round" />
            <path d={mem} stroke="#e3a271" strokeWidth={46} fill="none" strokeLinejoin="round" />
            <path d={mem} stroke="#f7cfa8" strokeWidth={12} fill="none" strokeLinejoin="round" transform="translate(-13 0)" />
            {[250, 550, 850].map((y, i) => (
              <g key={y}>
                <Shove t={t} x={560} y={y - 0} a={0} l={250} w={54} c="blue" />
                <Shove t={t} x={1360} y={y - 0} a={180} l={250} w={54} />
                <Puff t={t} x={960 - 32 + tremble * 0.9} y={y} a={0} r={100} seed={[2.2, 7.1, 4.4][i]} />
                <Puff t={t} x={960 + 32 + tremble * 0.9} y={y} a={180} r={100} seed={[1.2, 5.1, 9.4][i]} inner />
                {[-1, 1].map((d) => {
                  const k = (t * 0.9 + i * 0.3 + (d > 0 ? 0.5 : 0)) % 1;
                  return <path key={d} d="M0-14C5-5 8 0 8 4A8 8 0 0 1-8 4C-8 0-5-5 0-14Z" transform={`translate(${960 + d * (175 + k * 60)} ${y - 90 - Math.sin(k * Math.PI) * 50}) scale(1.6)`} fill="#bfe6ff" stroke={INKY} strokeWidth={2} opacity={1 - k} />;
                })}
              </g>
            ))}
          </Layer>
          <Pop t={t} a={wd(3, 'two')} b={end} x={380} y={985} s={84} c="#cdeeff">
            outside
          </Pop>
          <Pop t={t} a={wd(3, 'two') + 0.12} b={end} x={1540} y={985} s={84} c="#ffd9cf">
            inside
          </Pop>
          <Pop t={t} a={bal} x={960} y={1028} s={84} c={GOLD}>
            balanced
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 4  Pressure means force, shared out over an area ... Same force. Smaller area. More pressure. */
const FORCE = 230; // one length for the same push, everywhere in this scene
const S4: React.FC<T> = ({t}) => {
  const force = wd(4, 'force') - 0.1,
    share = wd(4, 'shared') - 0.05,
    area = wd(4, 'area'),
    b = wd(4, 'Press') - 0.35,
    thumb = wd(4, 'thumb') + 0.02,
    noth = wd(4, 'nothing'),
    again = wd(4, 'Press', 2) - 0.35,
    onpin = wd(4, 'pin') - 0.05,
    go = wd(4, 'in'),
    same = wd(4, 'Same') - 0.3,
    small = wd(4, 'Smaller'),
    more = wd(4, 'More');
  const BY = 770,
    X = 960,
    split = t > same;
  let v = fly(t, [[L(4) - 0.4, 960, 560, 1.12], [share, 960, 580, 1.2], [area + 0.3, 960, 600, 1.16], [b, 960, 590, 1.2], [thumb, 960, 660, 1.5], [noth + 0.4, 960, 730, 1.66], [again, 960, 640, 1.35], [onpin, 960, 660, 1.75], [go - 0.12, 960, 730, 3.2], [go + 0.15, 960, 740, 3.0], [go + 0.7, 960, 740, 1.7], [same - 0.05, 960, 720, 1.6]]);
  v = knock(knock(v, t, thumb, 10), t, go, 20);
  const v2 = knock(fly(t, [[same, 960, 560, 1.16], [same + 0.6, 960, 540, 1.03], [more, 960, 560, 1.06], [LE(4) + 0.8, 1010, 560, 1.12]]), t, more, 16);
  const down1 = (0.62 * pr(t, b - 0.1, b + 0.35, eo) + 0.38 * pr(t, thumb - 0.3, thumb, (x) => x * x)) * (1 - pr(t, again - 0.35, again + 0.1)),
    down2 = pr(t, onpin - 0.5, onpin, eio),
    sink = 104 * pr(t, go - 0.05, go + 0.12, eo) + 6 * pr(t, onpin, go - 0.05, lin),
    pinIn = popIn(t, again);
  const tip1 = BY + 4 - (1 - down1) * 760,
    pinTip = BY + sink,
    tip2 = BY - PINH * 1.0 + 2 + sink - (1 - down2) * 700;
  const spread = pr(t, share, share + 0.45, back),
    pushy = pr(t, force - 0.35, force, (x) => x * x);
  return (
    <g>
      <Paint />
      {!split && (
        <Kitchen t={t} v={v}>
          <Board t={t} x={X} y={BY} w={980} h={186} mood={t > go - 0.03 ? 'shock' : t > onpin ? 'worry' : t > noth && t < again ? 'calm' : 'sly'} bend={t > again ? 0 : down1 * 3} hole={t > again && t > onpin ? Math.max(0, sink - 6) : 0} ly={t > go ? -1 : -0.7} lx={t > b ? 0.1 : sn(t, 2) * 0.6} faceX={t > again ? -210 : 0} />
          {t < b + 0.2 && (
            <g opacity={1 - pr(t, b - 0.05, b + 0.2)}>
              {/* one push from above lands on a tray, and is shared out along the board */}
              <Shove t={t} x={X} y={BY - 178 - (1 - pushy) * 560} a={90} l={FORCE + 40} w={80} c="gold" />
              <g transform={`translate(0 ${-(1 - pushy) * 500})`}>
                <rect x={X - 400} y={BY - 172} width={800} height={34} rx={14} fill="url(#uSteel)" stroke={INKY} strokeWidth={8} />
              </g>
              {[...Array(9)].map((_, i) => (
                <Shove key={i} t={t} x={mix(X, X - 360 + i * 90, spread)} y={BY - 4} a={90} l={122} w={24} p={spread} />
              ))}
              {[-1, 1].map((d) => (
                <Puff key={d} t={t} x={X + d * 215} y={BY - 178 - (1 - pushy) * 500} a={90} r={56} seed={d + 4.3} />
              ))}
              {t > area - 0.1 && (
                <g opacity={pr(t, area - 0.1, area + 0.1)}>
                  <rect x={X - 400 * pr(t, area - 0.1, area + 0.3, eo)} y={BY - 10} width={800 * pr(t, area - 0.1, area + 0.3, eo)} height={24} rx={12} fill={GOLD} stroke={INKY} strokeWidth={5} />
                </g>
              )}
            </g>
          )}
          {t > b - 0.1 && t < again + 0.35 && (
            <g>
              <Thumb t={t} x={X} y={tip1} s={0.95} press={t > thumb ? 1 : 0} />
              <Shove t={t} x={X - 190} y={BY - 40} a={90} l={FORCE} w={54} c="gold" p={popIn(t, thumb) * (1 - pr(t, again - 0.2, again))} />
            </g>
          )}
          {t > again && (
            <g>
              {t < go - 0.03 && <Pin x={X} y={pinTip} s={pinIn} />}
              {t >= go - 0.03 && (
                <g>
                  <Pin x={X} y={pinTip} />
                  {/* the part inside the wood, seen through the cut */}
                  {[...Array(9)].map((_, i) => {
                    const d = t - go,
                      g = -Math.PI * (0.12 + 0.76 * rnd(i * 3));
                    return d < 1 ? <path key={i} d="M-18 -8L20 -11L12 12Z" transform={`translate(${X + Math.cos(g) * 420 * d} ${BY + Math.sin(g) * 420 * d + 620 * d * d}) rotate(${d * 500 + i * 40})`} fill="#eab678" stroke={INKY} strokeWidth={3} /> : null;
                  })}
                  <Rays x={X} y={BY + sink} n={16} r={150} c="#ff5a30" o={0.75 * (1 - pr(t, go + 0.6, go + 1.2))} a={t * 20} />
                </g>
              )}
              <Thumb t={t} x={X} y={tip2} s={0.95} press={t > onpin ? 1 : 0} />
              <Shove t={t} x={X - 190} y={BY - PINH - 30 + sink} a={90} l={FORCE} w={54} c="gold" p={popIn(t, onpin)} />
            </g>
          )}
        </Kitchen>
      )}
      {!split && (
        <g>
          <Pop t={t} a={wd(4, 'Pressure')} b={b} x={480} y={130} s={100} c={GOLD}>
            pressure
          </Pop>
          <Pop t={t} a={force} b={b} x={960} y={130} s={100}>
            = force
          </Pop>
          <Pop t={t} a={area} b={b} x={1390} y={130} s={100} c="#ffb09a">
            ÷ area
          </Pop>
          <Pop t={t} a={noth} b={again} x={330} y={250} s={120} r={-4}>
            nothing.
          </Pop>
          <Pop t={t} a={go} b={same} x={1440} y={960} s={150} c="#ff8a70" r={-5}>
            in it goes!
          </Pop>
        </g>
      )}
      {split && (
        <g>
          <Kitchen t={t} v={v2}>
            {/* the same push twice: the arrows are exactly as long */}
            <Board t={t} x={500} y={BY + 20} w={680} h={172} mood={t > more ? 'happy2' : 'sly'} ly={-0.8} bend={2} faceX={170} />
            <Board t={t} x={1420} y={BY + 20} w={680} h={172} mood="shock" ly={-0.9} hole={104} faceX={-170} />
            <Thumb t={t} x={500} y={BY + 26} s={0.8} press={1} flip />
            <Pin x={1420} y={BY + 20 + 104} />
            <Thumb t={t} x={1420} y={BY + 20 + 104 - PINH + 2} s={0.8} press={1} />
            <Shove t={t} x={690} y={BY - 90} a={90} l={FORCE} w={62} c="gold" p={popIn(t, wd(4, 'Same') - 0.1)} />
            <Shove t={t} x={1230} y={BY - 90} a={90} l={FORCE} w={62} c="gold" p={popIn(t, wd(4, 'Same') - 0.1)} />
            {t > small - 0.1 && (
              <g>
                <rect x={500 - 46 * popIn(t, small - 0.1)} y={BY + 18} width={92 * popIn(t, small - 0.1)} height={20} rx={8} fill={GOLD} stroke={INKY} strokeWidth={5} />
                <Glow x={1420} y={BY + 126} r={120 + 90 * pr(t, more, more + 0.3, back)} c="#ff3d1a" o={0.9} />
                <circle cx={1420} cy={BY + 126} r={10} fill={GOLD} stroke={INKY} strokeWidth={4} />
              </g>
            )}
            {t > more && <Rays x={1420} y={BY + 126} n={14} r={120} c="#ff7a40" o={0.8} a={t * 25} />}
          </Kitchen>
          {(() => {
            const [ax, ay] = pj(v2, 500, BY + 30),
              [cx, cy] = pj(v2, 1420, BY + 126);
            return (
              <g>
                <Point t={t} a={small - 0.05} b={more - 0.05} x={ax} y={ay} dx={-150} dy={190} s={48}>
                  wide area
                </Point>
                <Point t={t} a={small + 0.15} b={more - 0.05} x={cx} y={cy} dx={190} dy={110} s={48}>
                  tiny area
                </Point>
              </g>
            );
          })()}
          <Pop t={t} a={wd(4, 'Same') - 0.05} b={more - 0.05} x={960} y={340} s={104} c={GOLD}>
            same force
          </Pop>
          <Pop t={t} a={more} x={960} y={200} s={150} c="#ff8a70">
            MORE PRESSURE
          </Pop>
        </g>
      )}
    </g>
  );
};

/* ---- the glass cut open: the same crowd stands on the drink outside the straw and inside it ---- */
const GAP = 82,
  ROW = 88;
const COLS = [0, 1, 2, 3, 4, 5];
const outX = (i: number, d: number) => (d < 0 ? 384 + i * GAP : 1920 - 384 - i * GAP);
const Crew: React.FC<{t: number; y: number; at: number; rows?: number; zzz?: number; crush?: number; hide?: boolean}> = ({t, y, at, rows = 3, zzz = 1e9, crush = 0}) => (
  <g>
    {[-1, 1].map((d) =>
      COLS.map((i) =>
        [...Array(rows)].map((_, r) => {
          const seed = i * 2.7 + r * 11 + (d > 0 ? 50 : 0),
            a = at + rnd(seed) * 0.35 + r * 0.22,
            k = pr(t, a, a + 0.42, (x) => 1 - (1 - x) ** 3),
            land = Math.sin(cl((t - a - 0.3) / 0.3) * Math.PI) * 9;
          return k <= 0 ? null : <Puff key={d + '_' + i + '_' + r} t={t} x={outX(i, d) + (r % 2 ? 9 : 0)} y={y - r * ROW * (1 - crush * 0.12) - (1 - k) * 900 + land} r={34} a={90} seed={seed} feel={t > zzz + rnd(seed) * 0.8 && rnd(seed * 3) < 0.6 ? 'sleep' : 'push'} push={1 + crush} />;
        }),
      ),
    )}
  </g>
);
/* behind the giant glass: the rooftop, far away */
const Far: React.FC<{t: number; v: View; behind?: any}> = ({t, v, behind}) => (
  <g>
    <Place id="cafe" v={{...v, cy: v.cy - 90, z: Math.max(1.5, 1.05 + v.z * 0.42)}} d={1}>
      <Motes t={t} n={10} c="#fff" o={0.4} />
    </Place>
    <rect width={1920} height={1080} fill="#e6f4ff" opacity=".34" />
    {behind}
  </g>
);

/* 5  Now, the straw. Air pushes down on the drink outside it, and air pushes down on the drink inside it. It is a tie. Nothing moves. */
const S5: React.FC<T> = ({t}) => {
  const dive = wd(5, 'straw') + 0.1,
    a1 = wd(5, 'Air') - 0.25,
    a2 = wd(5, 'air', 2) - 0.25,
    tie = wd(5, 'tie') - 0.08,
    noth = wd(5, 'Nothing');
  const v0 = fly(t, [[L(5) - 0.4, 900, 560, 1.15], [wd(5, 'the') + 0.1, 1020, 760, 2.0], [dive - 0.1, 1050, 820, 2.4], [dive + 0.4, 1050, 850, 9]]);
  const [ix, iy] = pj(v0, 1050, 820),
    p = pr(t, dive + 0.02, dive + 0.45, ei);
  const v = fly(t, [[dive, 960, 660, 1.7], [a1 + 0.4, 960, 560, 1.03], [wd(5, 'outside'), 760, 590, 1.2], [a2 + 0.3, 960, 560, 1.32], [wd(5, 'inside') + 0.4, 960, 560, 1.3], [tie, 960, 560, 1.02], [LE(5) + 0.7, 960, 580, 1.12]]);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Cafe t={t} v={v0}>
          <CafeGirl t={t} id="shock" mood="happy2" lx={0.8} ly={0.7} />
          <Drink t={t} x={DX} y={DY} level={0.74} rise={0} mouth={LIPS} lemon="happy2" lemonLook={-0.6} lemonHop={Math.abs(sn(t, 0.9)) * 12} />
        </Cafe>
      )}
      <Iris id="i5" x={ix} y={iy} p={p}>
        <Far t={t} v={v} />
        <Layer v={v}>
          <BigGlass
            t={t}
            rise={0}
            id="bg5"
            air={
              <g>
                {[0, 1, 2].map((j) =>
                  [0, 1, 2].map((r) => {
                    const seed = j * 3.1 + r * 7 + 90,
                      a = a2 + rnd(seed) * 0.25 + r * 0.2,
                      k = pr(t, a, a + 0.42, (x) => 1 - (1 - x) ** 3);
                    return k <= 0 ? null : <Puff key={j + '_' + r} t={t} x={960 + (j - 1) * 76} y={BIG.rest - r * ROW - (1 - k) * 900} r={34} a={90} seed={seed} band feel={t > noth + rnd(seed) && j === 1 ? 'sleep' : 'push'} />;
                  }),
                )}
              </g>
            }
          >
            <Crew t={t} y={BIG.rest} at={a1} zzz={noth} />
            {/* the same push on every part of the drink */}
            {[384 + GAP * 1.5, 384 + GAP * 4, 1920 - 384 - GAP * 4, 1920 - 384 - GAP * 1.5].map((x, i) => (
              <Shove key={i} t={t} x={x} y={352} a={90} l={170} w={46} c="blue" p={popIn(t, wd(5, 'pushes') + 0.3 + i * 0.05)} />
            ))}
            <Shove t={t} x={960} y={352} a={90} l={170} w={46} c="blue" p={popIn(t, wd(5, 'pushes', 2) + 0.4)} />
            {/* equal heights */}
            {t > tie - 0.1 && <path d={`M${330} ${BIG.rest}H${330 + 1260 * pr(t, tie - 0.1, tie + 0.4, eio)}`} stroke="#0b1f33" strokeWidth={15} strokeDasharray="34 22" strokeLinecap="round" />}
            {t > tie - 0.1 && <path d={`M${330} ${BIG.rest}H${330 + 1260 * pr(t, tie - 0.1, tie + 0.4, eio)}`} stroke={GOLD} strokeWidth={8} strokeDasharray="34 22" strokeLinecap="round" />}
          </BigGlass>
          <Lemon t={t} x={1630} y={214 - Math.abs(Math.sin(cl((t - tie) / 0.5) * Math.PI)) * 60} r={104} ref_ mood={t > noth ? 'calm' : t > tie ? 'laugh' : 'calm'} lx={-0.9} ly={0.5} arms={t > tie ? [12 + sn(t, 0.5) * 5, 12 + sn(t, 0.5) * 5] : [-50, -50]} />
        </Layer>
        <Point t={t} a={wd(5, 'outside')} b={a2 + 0.3} x={pj5(v, 590, BIG.rest)[0]} y={pj5(v, 590, BIG.rest)[1]} dx={0} dy={170} s={56}>
          outside
        </Point>
        <Point t={t} a={wd(5, 'inside')} b={tie} x={pj5(v, 960, BIG.rest)[0]} y={pj5(v, 960, BIG.rest)[1]} dx={0} dy={150} s={56}>
          inside
        </Point>
        <Pop t={t} a={tie} x={960} y={850} s={170} c={GOLD}>
          a tie!
        </Pop>
      </Iris>
    </g>
  );
};
/* a point of the big glass on the screen (it moves with the camera, without the limits of a painting) */
const pj5 = (v: View, x: number, y: number): [number, number] => [960 + (x - v.cx) * v.z, 540 + (y - v.cy) * v.z];
/* 6  Then you take a sip. All you really do is take some air out of the straw. The pressure inside drops. The pressure outside does not. */
const S6: React.FC<T> = ({t}) => {
  const sip = wd(6, 'sip') - 0.05,
    cut = wd(6, 'All') + 0.1,
    go = wd(6, 'take', 2) - 0.45,
    dropp = wd(6, 'drops'),
    keep = wd(6, 'pressure', 2),
    not = wd(6, 'not');
  const lean = pr(t, sip - 0.75, sip - 0.05, back);
  const v0 = fly(t, [[L(6) - 0.4, 930, 560, 1.18], [sip - 0.2, 960, 580, 1.4], [cut, 985, 570, 2.1], [cut + 0.4, 1000, 580, 4]]);
  const p = pr(t, cut - 0.05, cut + 0.4, ei),
    [ix, iy] = pj(v0, 1020, 600);
  const v = fly(t, [[cut, 960, 420, 1.7], [go + 0.2, 960, 440, 1.22], [dropp + 0.2, 960, 450, 1.2], [keep, 900, 500, 1.06], [LE(6) + 0.6, 960, 560, 1.0]]);
  const leave = (n: number) => go + n * 0.42,
    order = [null, 5, null, 4, 3, 6, 0, 1, 2]; // who goes when: bottom row, middle row, top row. Two stay behind
  const gone = [0, 1, 2, 3, 4, 5, 6].filter((n) => t > leave(n) + 0.35).length,
    inside = kf(t, [[go + 0.3, 0.62], [leave(6) + 0.5, 0.14]], lin),
    lift = 30 * pr(t, not - 0.1, LE(6) + 0.6, eio);
  const y = levels(lift);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Cafe t={t} v={v0}>
          <CafeGirl t={t} id="sip" x={GX - 190 * (1 - lean)} a={-5 * (1 - lean)} mood={t > sip ? 'calm' : 'happy2'} lx={0.8} ly={0.5} since={sip} />
          <Drink t={t} x={DX} y={DY} level={0.74} rise={0} mouth={LIPS} lemon={t > sip ? 'shock' : 'happy2'} lemonLook={-0.9} />
        </Cafe>
      )}
      <Iris id="i6" x={ix} y={iy} p={p}>
        <Far t={t} v={v} />
        <Layer v={v}>
          <BigGlass
            t={t}
            rise={lift}
            id="bg6"
            air={
              <g>
                {order.map((n, i) => {
                  const j = i % 3,
                    r0 = Math.floor(i / 3),
                    seed = j * 3.1 + r0 * 7 + 90,
                    x = 960 + (j - 1) * 76,
                    y0 = y[1] - r0 * ROW;
                  // they go by themselves: a jump, and up along the straw with their suitcases
                  const a = n === null ? 1e9 : leave(n),
                    k = cl((t - a) / 1.15);
                  if (k >= 1) return null;
                  if (k > 0 || t > a - 0.3)
                    return <Stand key={i} t={t} x={x + sn(t, 0.7, j * 0.3) * 12 * k} y={y0 - 34 * pr(t, a - 0.3, a) - k * k * 1200} r={34} seed={seed} band feel="joy" bag go={1} pace={3.4} shadow={false} look={0} />;
                  return <Puff key={i} t={t} x={x} y={y0} r={34} a={90} seed={seed} band feel={t > leave(5) ? (sn(t, 1.4, j * 0.2) > 0.3 ? 'shock' : 'tired') : 'push'} push={1} />;
                })}
              </g>
            }
          >
            <Crew t={t} y={y[0]} at={-9} crush={pr(t, keep, not)} />
            {[408, 1920 - 408].map((x, i) => (
              <Shove key={i} t={t} x={x} y={352} a={90} l={170} w={46} c="blue" />
            ))}
            <Shove t={t} x={960} y={mix(352, 540, 1 - inside / 0.62) + 0} a={90} l={mix(40, 170, (inside - 0.14) / 0.48)} w={mix(20, 46, (inside - 0.14) / 0.48)} c="blue" o={t > go + 0.6 && t < leave(6) + 0.2 ? 0 : 1} />
          </BigGlass>
          {/* two dials with feelers: one in the straw, one in the open air */}
          <g fill="none" strokeLinecap="round">
            <path d="M1232 190Q1120 190 1094 300" stroke={INKY} strokeWidth={16} />
            <path d="M1232 190Q1120 190 1094 300" stroke="#f2705c" strokeWidth={8} />
            <circle cx={1062} cy={312} r={13} fill={GOLD} stroke={INKY} strokeWidth={5} />
            <path d="M1072 312L1096 300" stroke={INKY} strokeWidth={9} />
            <path d="M688 190Q760 200 752 330" stroke={INKY} strokeWidth={16} />
            <path d="M688 190Q760 200 752 330" stroke="#3c9ed8" strokeWidth={8} />
            <circle cx={752} cy={338} r={13} fill={GOLD} stroke={INKY} strokeWidth={5} />
          </g>
          <Dial t={t} x={618} y={150} r={106} v={0.62} title="outside" mood={t > not ? 'sly' : 'calm'} />
          <Dial t={t} x={1302} y={150} r={106} v={inside} title="inside" mood={gone > 3 ? 'worry' : gone > 0 ? 'shock' : 'calm'} />
        </Layer>
        <Pop t={t} a={leave(0) + 0.2} b={dropp - 0.1} x={960} y={930} s={110} c="#ffffff" r={-3}>
          bye bye, air!
        </Pop>
        <Pop t={t} a={dropp} b={keep - 0.1} x={960} y={930} s={110} c="#ff9d8a">
          low pressure inside
        </Pop>
        <Pop t={t} a={not - 0.6} x={960} y={930} s={110} c="#bfe6ff">
          outside: no change
        </Pop>
      </Iris>
    </g>
  );
};

/* 7  And the whole sky leans on your lemonade, and shoves it up into your mouth. */
const S7: React.FC<T> = ({t}) => {
  const sky = wd(7, 'whole'),
    lean = wd(7, 'leans'),
    lem = wd(7, 'lemonade'),
    shove = wd(7, 'shoves') - 0.05,
    cut = wd(7, 'into') - 0.1,
    mouth = wd(7, 'mouth');
  const rise = kf(t, [[L(7) - 0.4, 28], [lean, 34], [lean + 0.55, 130], [lem, 190], [shove - 0.1, 235]], eio) + (t > shove ? 1900 * Math.pow(Math.max(0, t - shove) / 0.8, 1.6) : 0),
    [out, inn] = levels(rise);
  const press = pr(t, lean - 0.45, lean, (x) => x * x),
    look = pr(t, L(7) - 0.4, sky + 0.4, eio);
  const wide = fly(t, [[L(7) - 0.4, 960, 560, 1.0], [sky + 0.1, 960, 440, 0.76], [lean, 960, 470, 0.8], [lem, 960, 500, 0.92], [shove, 960, 480, 0.95]]);
  const follow = pr(t, shove, shove + 0.35, eio);
  const v = knock({...wide, cy: mix(wide.cy, inn + 120, follow), z: mix(wide.z, 1.45, follow)}, t, lean, 26, 0.6);
  const p = pr(t, cut, cut + 0.3, ei);
  const vc = knock(fly(t, [[cut, 1010, 600, 2.3], [mouth, 960, 540, 1.7], [LE(7) + 0.7, 960, 520, 1.1]]), t, mouth, 10);
  const top = out - 3 * ROW + 26;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Far t={t} v={v} />
          <Layer v={v}>
            <Giant t={t} x={650} y={mix(-560, -30, look) + press * 50} r={215} mood={t > lean - 0.3 ? 'push' : 'sly'} ly={0.9} lx={sn(t, 2.2) * 0.3} />
            {[-1, 1].map((d) => (
              <Arm key={d} t={t} from={[d < 0 ? 330 : 1010, (d < 0 ? 20 : 90) + press * 50]} bow={[d < 0 ? -150 : 260, d < 0 ? 30 : -230]} hand={{x: 960 + d * 455, y: top - 218 - (1 - press) * mix(420, 40, look), a: 180, pose: 'press', h: 116, flip: d > 0}} w={140} />
            ))}
            <BigGlass
              t={t}
              rise={rise}
              id="bg7"
              calm={0.2}
              air={
                <g>
                  {[-1, 1].map((d) => (
                    <Stand key={d} t={t} x={960 + d * 76} y={inn + 4} r={34} seed={d * 3.1 + 93} band feel="shock" arms={t > lean ? 1 : 0} look={0} shadow={false} />
                  ))}
                  <Lemon t={t} x={960} y={inn - 62 - Math.abs(sn(t, 0.8)) * 8} r={48} shades arms={[20, 20]} legs a={sn(t, 1.1) * 8} />
                  <path d={`M890 ${inn + 6}Q960 ${inn + 28} 1030 ${inn + 6}`} stroke={INKY} strokeWidth={26} strokeLinecap="round" />
                  <path d={`M890 ${inn + 6}Q960 ${inn + 28} 1030 ${inn + 6}`} stroke="#f2705c" strokeWidth={14} strokeLinecap="round" fill="none" />
                </g>
              }
            >
              <Crew t={t} y={out} at={-9} crush={press} />
              {/* where the push goes: down on the outside, under the edge of the straw, and up the inside */}
              {t > lean &&
                [-1, 1].map((d) => (
                  <g key={d} fill="none" strokeLinecap="round" opacity={pr(t, lean, lean + 0.3)}>
                    <path d={`M${960 + d * 420} ${out + 40}Q${960 + d * 400} 985 ${960 + d * 200} 985Q${960 + d * 56} 990 ${960 + d * 52} 890V${Math.min(880, inn + 90)}`} stroke="#b5710a" strokeWidth={24} strokeDasharray="34 40" strokeDashoffset={-t * 330} opacity=".55" />
                    <path d={`M${960 + d * 420} ${out + 40}Q${960 + d * 400} 985 ${960 + d * 200} 985Q${960 + d * 56} 990 ${960 + d * 52} 890V${Math.min(880, inn + 90)}`} stroke="#fffbe0" strokeWidth={13} strokeDasharray="34 40" strokeDashoffset={-t * 330} />
                  </g>
                ))}
              {[-1, 1].map((d) => (
                <Arm hideArm key={d} t={t} from={[d < 0 ? 330 : 1010, (d < 0 ? 20 : 90) + press * 50]} bow={[d < 0 ? -150 : 260, d < 0 ? 30 : -230]} hand={{x: 960 + d * 455, y: top - 218 - (1 - press) * mix(420, 40, look), a: 180, pose: 'press', h: 116, flip: d > 0}} w={140} />
              ))}
              {[-1, 1].map((d) => (
                <Shove key={d} t={t} x={960 + d * 175} y={top - 8} a={90} l={190} w={48} c="blue" p={popIn(t, lean)} />
              ))}
            </BigGlass>
          </Layer>
          {follow > 0.1 && (
            <g opacity={follow * 0.7}>
              {[...Array(18)].map((_, i) => (
                <rect key={i} x={rnd(i * 7) * 1900} y={-300 + ((t * 2.6 + rnd(i * 3)) % 1) * 1500} width={8} height={260} rx={4} fill="#fff" opacity=".7" />
              ))}
            </g>
          )}
        </g>
      )}
      <Pop t={t} a={lean} b={shove - 0.05} x={300} y={960} s={120} c="#bfe6ff" r={-4}>
        PUSH!
      </Pop>
      <Pop t={t} a={shove} b={cut + 0.1} x={400} y={330} s={140} c={GOLD} r={-6}>
        whoosh!
      </Pop>
      <Iris id="i7" x={960} y={400} p={p}>
        <Cafe t={t} v={vc} behind={<Giant t={t} x={1010} y={262} r={150} mood="happy" />} id="c7">
          <CafeGirl t={t} id="sip" mood={t > mouth ? 'happy' : 'shock'} lx={0.8} ly={0.5} gulp={t > mouth ? 1 : 0} since={mouth} />
          <Drink t={t} x={DX} y={DY} level={0.7 - 0.05 * pr(t, cut, LE(7) + 0.6)} rise={pr(t, cut, mouth, lin)} mouth={LIPS} lemon="laugh" lemonHop={Math.abs(sn(t, 0.7)) * 30} />
          {t > mouth && <Sparks t={t} n={9} x={LIPS[0] - 140} y={LIPS[1] - 260} w={300} h={260} r={24} />}
        </Cafe>
        <Pop t={t} a={mouth} x={1400} y={420} s={150} c={GOLD} r={-5}>
          gulp!
        </Pop>
      </Iris>
    </g>
  );
};

/* 8  A rubber sucker plays the same trick. Press it, and the air is squeezed out. Then the air outside pins it to the wall. */
const WX = 1190,
  WY = 540;
const S8: React.FC<T> = ({t}) => {
  const trick = wd(8, 'trick'),
    cut = wd(8, 'Press') - 0.4,
    press = wd(8, 'Press') + 0.05,
    sq = wd(8, 'squeezed') - 0.35,
    gone = wd(8, 'out') + 0.15,
    out = wd(8, 'Then') + 0.05,
    pins = wd(8, 'pins'),
    pan = wd(8, 'wall') - 0.25,
    end = LE(8) + 0.7;
  const hopT = (t - (L(8) - 0.3)) / 0.44,
    walk = cl(hopT, 0, 4),
    f = walk % 1,
    hopY = walk < 4 && walk > 0 ? Math.sin(f * Math.PI) * 120 : 0,
    bow = Math.sin(cl((t - trick + 0.15) / 0.55) * Math.PI),
    jump = pr(t, cut - 0.15, cut + 0.35, ei);
  const v0 = fly(t, [[L(8) - 0.4, 900, 640, 1.45], [trick - 0.3, 960, 640, 1.6], [cut, 980, 640, 1.75]]);
  const p = pr(t, cut, cut + 0.4, ei);
  const deep = 1 - 0.34 * pr(t, press, sq, eio) - 0.66 * pr(t, sq, gone, eio);
  const v = knock(knock(fly(t, [[cut, 1050, 540, 1.5], [press, 1010, 540, 1.32], [sq, 1050, 540, 1.6], [gone + 0.2, 1040, 540, 1.6], [out + 0.6, 900, 550, 1.14], [pins, 960, 560, 1.22], [pan + 0.1, 980, 610, 1.3], [end, 960, 600, 1.16]]), t, pins, 18), t, pan, 12);
  const thumbX = WX - 1.2 * (mix(40, 190, deep) + 104) - (1 - pr(t, cut, press, eio)) * 700 - pr(t, gone + 0.25, gone + 0.75, ei) * 900;
  // where the crowd outside gets a hold
  const D = 40 * 1.2;
  const HOLD: [number, number][] = [[-D * 0.45, -232], [-D * 0.95, -154], [-D * 0.95, -76], [-D * 0.95, 76], [-D * 0.95, 154], [-D * 0.45, 232]];
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Kitchen t={t} v={v0}>
          <ellipse cx={mix(420, 960, walk / 4) + jump * 700} cy={946} rx={170 - hopY * 0.5} ry={16} fill="#5a2f10" opacity=".3" />
          <Sucker t={t} x={mix(420, 960, walk / 4) + jump * 700} y={942 - hopY - jump * 380 * (1 - jump * 0.3)} s={0.86} a={90 - bow * 13 - jump * 90} deep={1 - 0.35 * Math.sin(cl(walk < 4 ? 1 - Math.abs(f - 0.5) * 2.6 : 0) * Math.PI * 0.5) * 0 - (walk < 4 && (f < 0.12 || f > 0.9) ? 0.35 : 0)} hook={false} whole hat={1} mood={t > trick - 0.1 ? 'sly' : 'happy2'} lx={0.5} />
          {t > trick - 0.1 && t < trick + 0.9 && <Sparks t={t} n={14} x={760} y={420} w={420} h={380} r={34} c="#fff0a0" />}
        </Kitchen>
      )}
      <Pop t={t} a={trick - 0.05} b={cut + 0.2} x={1450} y={260} s={130} c={GOLD} r={-5}>
        ta-da!
      </Pop>
      <Iris id="i8" x={1300} y={520} p={p} c="#ffb09a">
        <Kitchen t={t} v={v}>
          <Slab x={WX} />
          {/* the air that was under the cup, and its way out */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const s = i < 3 ? -1 : 1,
              n = i % 3,
              a = sq + n * 0.2 + (i > 2 ? 0.08 : 0),
              k = cl((t - a) / 0.8),
              x0 = WX - 38 - (n === 1 ? 58 : n === 2 ? 20 : 0) * deep,
              y0 = WY + s * (36 + n * 62);
            if (k >= 1) return null;
            const slip = pr(t, a, a + 0.22, eio),
              fly0 = cl((t - a - 0.22) / 0.58),
              px = mix(x0, WX - 22, slip) - fly0 * (260 + n * 120),
              py = mix(y0, WY + s * 262, slip) + s * fly0 * (180 - n * 70);
            return <Puff key={i} t={t} x={px} y={py} mid r={(k > 0 ? 26 : 27) * mix(1, 0.8, slip * (1 - fly0))} a={k > 0 ? (fly0 > 0 ? 180 + s * -30 : s * 90) : n * 60} feel={k > 0 ? 'shock' : t > press ? 'tired' : 'calm'} seed={i * 2.2 + 3} run={k > 0 ? 1 : 0} />;
          })}
          <Sucker t={t} x={WX} y={WY} s={1.2} deep={deep} mood={t > pan ? 'worry' : t > pins ? 'happy2' : t > sq && t < gone + 0.3 ? 'shock' : 'calm'} lx={t > out ? -0.8 : 0} ly={t > pan ? 0.9 : 0} />
          {t < gone + 0.8 && (
            <g>
              <Thumb t={t} x={thumbX} y={WY} a={-90} s={0.8} press={t > press && t < gone + 0.2 ? 1 : 0} />
            </g>
          )}
          {t > out - 0.1 && (
            <g>
              {HOLD.map(([dx, dy], i) => {
                const a = out + i * 0.1 + rnd(i) * 0.1,
                  k = pr(t, a, a + 0.4, eo);
                return <Puff key={i} t={t} x={WX + dx - (1 - k) * 900} y={WY + dy + (i % 2 ? -1 : 1) * (1 - k) * 160} a={0} r={33} seed={i * 1.7 + 2} o={cl(k * 4)} />;
              })}
              {HOLD.map(([dx, dy], i) => {
                const a = out + 0.55 + i * 0.1,
                  k = pr(t, a, a + 0.4, eo);
                return <Puff key={i} t={t} x={WX + dx - 104 - (1 - k) * 900} y={WY + dy + (i % 2 ? 10 : -10)} a={0} r={33} seed={i * 2.7 + 22} o={cl(k * 4)} />;
              })}
              {HOLD.map(([, dy], i) => (
                <Shove key={i} t={t} x={WX - 262} y={WY + dy} a={0} l={190} w={36} c="blue" p={popIn(t, wd(8, 'outside') + 0.1 + i * 0.04)} />
              ))}
            </g>
          )}
          {t > pan - 0.35 && (() => {
            const k = pr(t, pan - 0.35, pan, (x) => x * x);
            return <Pan t={t} x={WX - 1.2 * (40 + 128)} y={mix(-500, WY + 112, k)} s={0.95} a={t > pan ? Math.sin((t - pan) * 7) * 15 * Math.exp(-(t - pan) * 1.6) : -12} mood={t > pan ? 'happy2' : 'shock'} />;
          })()}
          <Poof t={t} a={gone - 0.1} x={WX - 20} y={WY - 270} r={90} n={9} c="#fff" />
          <Poof t={t} a={gone - 0.05} x={WX - 20} y={WY + 270} r={90} n={9} c="#fff" seed={4} />
        </Kitchen>
        <Pop t={t} a={sq + 0.25} b={out} x={620} y={190} s={150} c="#ffffff" r={-6}>
          pffft!
        </Pop>
        <Pop t={t} a={pins} x={340} y={130} s={110} c={GOLD}>
          stuck!
        </Pop>
      </Iris>
    </g>
  );
};
/* 9  Wind is the same story, only bigger. Air moves from high pressure to low pressure. A small difference is a breeze. A huge one is a storm. */
const S9: React.FC<T> = ({t}) => {
  const open = wd(9, 'moves') - 0.1,
    hi = wd(9, 'high'),
    lo = wd(9, 'low'),
    small = wd(9, 'A') - 0.2,
    huge = wd(9, 'A', 2) - 0.12,
    storm = wd(9, 'storm'),
    end = LE(9) + 0.7;
  const GRD = 1005;
  const v1 = knock(fly(t, [[L(9) - 0.4, 1300, 620, 1.7], [wd(9, 'only'), 1200, 600, 1.35], [wd(9, 'bigger') + 0.2, 960, 560, 1.04], [open, 960, 560, 1.06], [small, 940, 570, 1.12]]), t, open, 12);
  const v2 = fly(t, [[small, 900, 640, 1.3], [huge + 0.3, 960, 640, 1.22]]);
  const v3 = knock(knock(fly(t, [[huge, 960, 640, 1.5], [storm - 0.3, 960, 560, 1.06], [end, 930, 570, 1.14]]), t, storm, 30, 0.9), t, wd(9, 'huge') + 0.1, 20, 0.7);
  const p2 = pr(t, small, small + 0.45, ei),
    p3 = pr(t, huge, huge + 0.4, ei);
  const rush = Math.max(0, t - open);
  const crowd = [...Array(42)].map((_, i) => {
    const c = i % 7,
      r = Math.floor(i / 7),
      x0 = 1330 + c * 84 + (r % 2) * 34,
      y = GRD - 14 - r * 80 + (rnd(i) - 0.5) * 12,
      wait = c * 0.11 + rnd(i * 3) * 0.12,
      q = Math.max(0, rush - wait),
      ran = q * q * 620 < 420 ? q * q * 620 : 420 + (q - 0.823) * 640,
      gone = c < 3 ? ran : Math.min(ran * 0.35, 20 + (6 - c) * 22); // the front ones run; the high side stays the fuller one
    return {x: x0 - gone, y: y + (q > 0 ? sn(t, 0.8, rnd(i)) * (c < 3 ? 16 : 6) : 0), run: q > 0 && (c < 3 || q < 1.2), i};
  });
  const blown = rush > 0.45;
  const stream = (n: number, speed: number, r: number, seed: number, feel: 'push' | 'joy' | 'shock', y0 = 250, y1 = 960) =>
    [...Array(n)].map((_, i) => {
      const sp = speed * (0.75 + rnd(i * 3 + seed) * 0.5),
        W = 2500,
        x = 2200 - ((((rnd(i * 7 + seed) * W + t * sp) % W) + W) % W);
      return <Puff key={seed + '_' + i} t={t} x={x} y={mix(y0, y1, rnd(i * 5 + seed)) + sn(t, 1.1, rnd(i)) * 18} mid a={180 + sn(t, 0.9, rnd(i)) * 8} r={r * (0.7 + rnd(i * 2) * 0.6)} seed={i * 1.9 + seed} feel={feel} run={1} />;
    });
  const k = Math.floor(t / 1.1),
    fl = t - k * 1.1 - rnd(k) * 0.5,
    bolt = fl > 0 && fl < 0.22 ? (rnd(Math.floor(t * 24)) > 0.35 ? 0.4 : 0.1) : 0,
    fly3 = (t - (storm - 0.75)) / 1.5;
  const gx = 980 - Math.max(0, t - huge) * 46;
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <Street t={t} v={v1} wind={blown ? 2.5 : 0.1}>
          {/* a crowd on one side, almost nobody on the other */}
          {[[210, 0], [420, 1], [120, 2]].map(([x, i]) => (
            <Stand key={i} t={t} x={x - (blown ? (rush - 0.45) * 300 : 0)} y={GRD - (i === 2 ? 26 : 0)} r={36} seed={i * 4 + 2} feel={rush > 0.2 ? 'shock' : 'sleep'} look={1} />
          ))}
          <ellipse cx={790} cy={GRD + 2} rx={120} ry={13} fill="#3a2414" opacity=".4" />
          <Girl t={t} id={blown ? 'wind' : 'shock'} x={790} y={GRD + 4} gh={560} mood={blown ? 'worry' : t > wd(9, 'bigger') ? 'worry' : 'happy2'} lx={0.9} ly={0} since={open + 0.45} a={blown ? sn(t, 0.7) * 1.4 : 0} />
          {crowd.map((c) => (
            <Puff key={c.i} t={t} x={c.x} y={c.y} mid a={180} r={38} seed={c.i * 1.7} feel={c.run ? 'joy' : 'push'} run={c.run ? 1 : 0} />
          ))}
          {/* the rope that holds them back, and the one who opens it */}
          <g strokeLinecap="round">
            {[0, 1].map((i) => (
              <g key={i}>
                <rect x={1232} y={i ? 560 : GRD - 130} width={0} height={0} />
              </g>
            ))}
            <rect x={1236} y={500} width={24} height={GRD - 498} rx={12} fill="url(#uWood)" stroke={INKY} strokeWidth={6} />
            <g transform={`translate(1248 516) rotate(${-86 * pr(t, open - 0.1, open + 0.16, back)})`}>
              <rect x={-14} y={0} width={28} height={GRD - 530} rx={12} fill="#fff" stroke={INKY} strokeWidth={6} />
              {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M-11 ${30 + i * 92}v44l22 -16v-44z`} fill="#f05a43" />
              ))}
            </g>
            <Lemon t={t} x={1248} y={452} r={62} ref_ mood={rush > 0 ? 'laugh' : 'calm'} lx={rush > 0 ? -0.6 : 0.7} arms={rush > 0 ? [60, 60] : [-40, -40]} />
          </g>
          {blown && [...Array(9)].map((_, i) => {
            const q = (t * 1.5 + rnd(i * 3)) % 1;
            return <path key={i} d={`M${2000 - q * 2300} ${360 + rnd(i * 7) * 560}q-90 -26 -180 0t-190 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75 * Math.sin(q * Math.PI)} />;
          })}
        </Street>
      )}
      <Pop t={t} a={hi} b={small + 0.1} x={1500} y={160} s={92} c="#ff9d8a">
        high pressure
      </Pop>
      <Pop t={t} a={lo} b={small + 0.1} x={440} y={160} s={92} c="#bfe6ff">
        low pressure
      </Pop>
      {p2 > 0 && p3 < 1 && (
        <Iris id="i9" x={960} y={560} p={p2} c="#bfe6ff">
          <Street t={t} v={v2} wind={0.6}>
            {stream(6, 200, 30, 7, 'joy', 380, 760)}
            <ellipse cx={1090} cy={GRD + 2} rx={110} ry={12} fill="#3a2414" opacity=".4" />
            <Kite t={t} x={720 + sn(t, 2.3) * 24} y={400 + sn(t, 1.9) * 16} hand={[1090 - (960 - 497) * (600 / 1779), GRD + 4 - (1760 - 60) * (600 / 1779)]} a={-34} />
            <Girl t={t} id="point" x={1090} y={GRD + 4} gh={600} flip mood="happy2" lx={0.7} ly={-0.6} />
            {[0, 1, 2, 3].map((i) => {
              const x = 1500 - (t - small) * 120 - i * 210;
              return <Stand key={i} t={t} x={x} y={GRD + 6 + (i % 2) * 12} r={34} seed={i * 3 + 1} feel={i === 1 ? 'joy' : 'calm'} go={0.7} pace={1.4} look={-1} />;
            })}
            {[0, 1, 2].map((i) => {
              const q = (t * 0.45 + i * 0.33) % 1;
              return <path key={i} d={`M${1800 - q * 1500} ${470 + i * 130}q-70 -22 -140 0t-130 0q-60 -50 -20 -70q34 -6 30 22`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8 * Math.sin(q * Math.PI)} />;
            })}
          </Street>
          <Gauge t={t} x={300} y={720} low={4} high={5} p={popIn(t, wd(9, 'small'))} />
          <Pop t={t} a={wd(9, 'breeze') - 0.05} b={huge + 0.1} x={960} y={160} s={140} c="#ffffff">
            a breeze
          </Pop>
        </Iris>
      )}
      {p3 > 0 && (
        <Iris id="i9b" x={960} y={560} p={p3} c="#4a6a86">
          <Place id="storm" v={v3} d={1}>
            <Shimmer t={t} y0={930} y1={1090} n={50} c="#cfe9f5" o={0.5} />
            {[0, 1, 2, 3].map((i) => {
              const q = (t * 0.6 + i * 0.25) % 1;
              return <path key={i} d={`M${1500 - i * 380 - q * 120} 900Q${1440 - i * 380 - q * 160} ${900 - 260 * Math.sin(q * Math.PI)} ${1330 - i * 380 - q * 240} 890`} stroke="#eafaff" strokeWidth={26 * Math.sin(q * Math.PI)} fill="none" strokeLinecap="round" opacity={0.45 * Math.sin(q * Math.PI)} />;
            })}
          </Place>
          <rect width={1920} height={1080} fill="#d6ecff" opacity={bolt} style={{mixBlendMode: 'screen'}} />
          <Place id="storm" v={v3} d={1} op={0}>
            {stream(20, 1500, 34, 3, 'push', 130, 700)}
            {/* old friends */}
            {fly3 > 0 && fly3 < 1.25 && (
              <g transform={`translate(${mix(2250, -500, fly3)} ${430 + Math.sin(fly3 * 5) * 70}) rotate(${-74 - fly3 * 46}) scale(.82)`}>
                <Stack t={t} x={0} y={280} land={[-9, -8, -7]} sway={1.6} mood="shock" />
              </g>
            )}
            <ellipse cx={gx + 10} cy={992} rx={150} ry={14} fill="#04101a" opacity=".5" />
            <Girl t={t} id="wind" x={gx} y={998} gh={640} mood="worry" lx={0.8} a={3 + sn(t, 0.45) * 2.4} />
            {/* her feet plough through the water */}
            {[0, 1, 2, 3, 4].map((i) => {
              const q = (t * 2.2 + i * 0.2) % 1;
              return <circle key={i} cx={gx - 60 - q * 190 + (i % 2) * 130} cy={986 - Math.sin(q * Math.PI) * (40 + i * 9)} r={9 * (1 - q) + 2} fill="#dff4ff" opacity={1 - q} />;
            })}
            {stream(8, 2100, 46, 31, 'push', 700, 1010)}
          </Place>
          <g stroke="#dff1fb" strokeLinecap="round" opacity=".55">
            {[...Array(70)].map((_, i) => {
              const q = (t * (1.7 + rnd(i)) + rnd(i * 3)) % 1,
                x = 2300 - q * 1700 - rnd(i * 7) * 900 + rnd(i * 11) * 500;
              return <path key={i} d={`M${x} ${-60 + q * 1240}l-74 54`} strokeWidth={2.5 + rnd(i * 5) * 3} />;
            })}
          </g>
          <Gauge t={t} x={300} y={760} low={1} high={mix(5, 10, pr(t, wd(9, 'huge') - 0.1, wd(9, 'huge') + 0.4, back))} p={popIn(t, huge + 0.15)} />
          <Pop t={t} a={storm - 0.05} x={960} y={170} s={190} c="#ffd23a" r={-3}>
            A STORM!
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 10  On the Moon there is no air to push. You could suck on that straw until Tuesday. So here, after the very last sip, say thank you. To the sky. */
const DAYS = ['WED', 'THU', 'FRI', 'SAT', 'SUN', 'MON', 'TUE'];
const S10: React.FC<T> = ({t}) => {
  const noair = wd(10, 'no') - 0.1,
    suck = wd(10, 'suck') - 0.1,
    tue = wd(10, 'Tuesday') + 0.05,
    home = wd(10, 'So') - 0.2,
    last = wd(10, 'last'),
    sip = wd(10, 'sip'),
    thank = wd(10, 'thank') - 0.1,
    sky = wd(10, 'sky') - 0.05,
    card = LE(10) + 1.5;
  const mg = 620,
    MX = 780,
    MY = 985,
    [lx, ly] = lips(MX, MY, mg),
    K = 0.72,
    ox = 1010,
    oy = 792;
  const vm = fly(t, [[L(10) - 0.4, 620, 380, 1.75], [noair, 900, 560, 1.12], [suck, 930, 600, 1.5], [suck + 0.9, 1010, 590, 1.36], [tue + 0.2, 1040, 580, 1.42], [home + 0.05, 1000, 560, 1.3], [home + 0.6, 420, 240, 7]]);
  const strain = t > suck - 0.2 ? Math.sin(t * 34) * 1.6 : 0;
  const dn = cl((t - suck) / (tue - suck)) * 6,
    di = Math.min(6, Math.floor(dn)),
    [cx, cy] = [1420, 560];
  const p = pr(t, home + 0.15, home + 0.6, ei);
  const level = kf(t, [[home, 0.3], [wd(10, 'after'), 0.3], [sip + 0.25, 0.0]], lin),
    drained = pr(t, sip + 0.05, sip + 0.45),
    lit = 0.85 * pr(t, home + 0.3, thank + 0.6);
  const v = fly(t, [[home, 1000, 700, 1.9], [last, 1010, 690, 1.75], [sip + 0.35, 980, 620, 1.45], [thank + 0.4, 940, 500, 1.12], [sky + 0.3, 985, 480, 1.2], [LE(10) + 0.8, 960, 510, 1.06], [card + 0.6, 960, 520, 1.03], [card + 7, 960, 530, 1.06]]);
  const up = pr(t, card, card + 0.6, back),
    jump = t > sky + 0.5 && t < card ? Math.abs(Math.sin(((t - sky - 0.5) / 0.6) * Math.PI)) * 46 : 0,
    wave = sn(t, 0.55) * 20,
    pose: Pose = t > sky + 0.5 ? 'cheer' : t > thank ? 'point' : 'sip';
  const rows = ['Pressure = force ÷ area.', 'Air pushes on everything, from every side.', 'The air outside pushes the drink up the straw.', 'Wind blows from high pressure to low pressure.'];
  const winkT = card + 5.2;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Place id="moon" v={vm} d={1}>
            <Glow x={412} y={230} r={330} c="#5fb4ff" o={0.4 + 0.1 * sn(t, 2.2)} />
            {[...Array(14)].map((_, i) => (
              <circle key={i} cx={640 + rnd(i * 3) * 1240} cy={40 + rnd(i * 7) * 540} r={2.5 + 2.5 * Math.abs(sn(t, 2 + rnd(i), rnd(i * 5)))} fill="#fff" />
            ))}
            {/* a flag that does not wave: there is no wind either */}
            <g stroke={INKY} strokeWidth={6} strokeLinejoin="round">
              <rect x={470} y={560} width={12} height={330} rx={6} fill="url(#uSteel)" />
              <path d="M482 566H640V664H482Z" fill="#f26d58" />
              <circle cx={561} cy={615} r={32} fill="url(#uLemon)" strokeWidth={4} />
            </g>
            <ellipse cx={MX + 40} cy={MY + 2} rx={150} ry={15} fill="#05070f" opacity=".6" />
            <Camp x={ox} y={MY + 6} w={330} h={MY - oy + 2} />
            {/* her air supply */}
            <g stroke={INKY} strokeWidth={7} strokeLinejoin="round">
              <path d={`M${MX - 58} 560Q${MX - 130} 510 ${MX - 54} 478`} fill="none" strokeWidth={22} />
              <path d={`M${MX - 58} 560Q${MX - 130} 510 ${MX - 54} 478`} fill="none" stroke="#c3d0d7" strokeWidth={10} />
              <rect x={MX - 156} y={560} width={96} height={170} rx={26} fill="url(#uSteel)" transform={`rotate(14 ${MX - 108} 645)`} />
              <rect x={MX - 140} y={590} width={52} height={36} rx={8} fill="#f26d58" transform={`rotate(14 ${MX - 108} 645)`} strokeWidth={5} />
            </g>
            <Girl t={t} id="sip" x={MX + strain} y={MY} gh={mg} helmet mood={t > suck ? 'worry' : 'calm'} lx={0.8} ly={0.7} shut={t > suck + 0.4 && sn(t, 0.9) > 0.4 ? 1 : 0} />
            <g transform={`translate(${ox} ${oy}) scale(${K})`}>
              <Drink t={t} x={0} y={0} w={160} h={262} level={0.74} rise={0} mouth={[(lx - ox) / K, (ly - oy) / K]} lemon={t > suck + 0.6 ? 'calm' : 'worry'} lemonLook={-0.8} />
              <circle cx={90} cy={-268} r={70} fill="#bfe9ff" fillOpacity=".2" stroke={INKY} strokeWidth={8} />
              <path d="M46 -300A54 54 0 0 1 80 -324" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity=".9" />
            </g>
            {/* the days go by, and the drink does not move */}
            {t > suck - 0.1 && (
              <g>
                <Calendar t={t} x={cx} y={cy} s={popIn(t, suck - 0.1) * 0.92} day={DAYS[di]} turn={di < 6 ? cl((dn - di) * 1.6) : 0} />
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const d = t - (suck + ((i + 1) * (tue - suck)) / 6);
                  return d > 0 && d < 1.6 ? (
                    <g key={i} transform={`translate(${cx + 30 + d * (120 + i * 26)} ${cy - 60 - d * 90 + d * d * 95}) rotate(${d * 130}) scale(.6)`}>
                      <rect x={-110} y={-90} width={220} height={180} rx={12} fill="#fffaf0" stroke={INKY} strokeWidth={8} />
                      <Txt x={0} y={30} s={76} c={INKY}>
                        {DAYS[i]}
                      </Txt>
                    </g>
                  ) : null;
                })}
              </g>
            )}
            {/* a cobweb grows between the straw and the helmet */}
            {t > suck + 0.7 && (
              <g stroke="#fff" strokeWidth={2.6} fill="none" opacity={0.85 * pr(t, suck + 0.7, tue)}>
                <path d="M915 470L1000 620M920 420L1005 540M915 470Q930 440 920 420M936 508Q952 470 942 451M960 550Q974 512 966 486M984 592Q996 552 988 516" />
              </g>
            )}
          </Place>
          <Pop t={t} a={noair + 0.05} b={suck - 0.05} x={1430} y={190} s={104} c="#ffffff">
            no air, no push
          </Pop>
          <Pop t={t} a={tue} b={home + 0.2} x={1390} y={190} s={100} c={GOLD}>
            still nothing
          </Pop>
        </g>
      )}
      <Iris id="i10" x={960} y={540} p={p} c="#9fd8ff">
        <Cafe
          t={t}
          v={v}
          id="c10"
          lit={lit}
          behind={<Giant t={t} x={1190} y={236 - (1 - pr(t, thank - 0.2, thank + 0.5, back)) * 460 - up * 700} r={150} mood={t > sky + 0.1 ? 'happy' : 'wow'} lx={-0.6} ly={0.5} />}
        >
          <CafeGirl t={t} id={pose} y={GY - jump} mood={pose === 'sip' ? (t > sip ? 'happy' : 'calm') : pose === 'cheer' ? 'laugh' : 'happy2'} lx={0.7} ly={pose === 'sip' ? 0.7 : -0.7} since={pose === 'cheer' ? sky + 0.5 : thank} gulp={pose === 'sip' ? 1 : 0} />
          <Drink t={t} x={DX} y={DY} level={level} rise={1 - drained} mouth={LIPS} lemon={t > thank ? 'laugh' : 'happy2'} lemonLook={-0.5} lemonHop={t > sky ? Math.abs(sn(t, 1.1)) * 34 : 0} />
          {/* the last push, on the last of the drink */}
          {level > 0.02 && t < sip + 0.3 &&
            [-34, 34].map((d) => <Puff key={d} t={t} x={DX + d + 8} y={DY - 16 - 230 * level} a={90} r={17} seed={d + 40} o={popIn(t, home + 0.35)} />)}
          {t > thank + 0.4 && t < card + 0.3 && <Arm t={t} from={[1395, 334 - up * 700]} bow={[70, 70]} hand={{x: 1560, y: 420 - up * 700, a: 10 + wave, pose: 'open', h: 66}} w={76} />}
        </Cafe>
        <Motes t={t} n={36} c="#ffd7a0" r={5} o={0.8} vy={-26} />
        <Pop t={t} a={thank} b={sky + 0.35} x={1500} y={990} s={120} c={GOLD} r={-3}>
          thank you!
        </Pop>
        <Confetti t={t} a={sky + 0.1} x={960} y={420} n={80} v={1500} life={3} />
        {/* the sky holds up what to remember */}
        {up > 0 && (
          <g transform={`translate(0 ${(1 - up) * -1100})`}>
            <Giant t={t} x={960} y={150} r={150} mood={t > winkT - 0.6 ? 'happy' : 'calm'} ly={0.9} lx={sn(t, 3.7) * 0.5} />
            <g transform={`rotate(${sn(t, 4.1) * 0.35} 960 300)`}>
              <rect x={330} y={322} width={1280} height={690} rx={40} fill="#0b1f33" opacity=".35" />
              <rect x={320} y={306} width={1280} height={690} rx={40} fill="url(#uWood)" stroke={INKY} strokeWidth={12} />
              <rect x={352} y={338} width={1216} height={626} rx={24} fill="#fff8e6" stroke={INKY} strokeWidth={5} />
              <path d="M352 362Q352 338 376 338H1544Q1568 338 1568 362V442H352Z" fill="#ffd23a" stroke={INKY} strokeWidth={5} />
              <Txt x={960} y={414} s={66} c="#3a2400">
                REMEMBER
              </Txt>
              {rows.map((q, i) => {
                const k = pr(t, card + 0.35 + i * 0.5, card + 0.75 + i * 0.5, eo);
                return (
                  <g key={i} opacity={k} transform={`translate(${(1 - k) * 40} 0)`}>
                    <circle cx={418} cy={514 + i * 118} r={34 + 7 * Math.max(0, sn(t - card, 4, -i / 4)) ** 6} fill={['#ffd23a', '#9fd8f5', '#ffb09a', '#9ff0d0'][i]} stroke={INKY} strokeWidth={5} />
                    <Txt x={418} y={530 + i * 118} s={42} c={INKY}>
                      {i + 1}
                    </Txt>
                    <Txt x={480} y={529 + i * 118} s={40} c={INKY} anchor="start">
                      {q}
                    </Txt>
                  </g>
                );
              })}
            </g>
            {[-1, 1].map((d) => (
              <Arm key={d} t={t} from={[960 + d * 210, 200]} bow={[d * 110, -60]} hand={{x: 960 + d * 540, y: 236, a: 180 + d * 8, pose: 'press', h: 62, flip: d > 0}} w={80} />
            ))}
          </g>
        )}
        {up > 0 && (
          <g>
            {/* the air that left the straw comes home with its suitcases */}
            {[0, 1, 2, 3].map((i) => (
              <Stand key={i} t={t} x={-80 + (t - card - 1.9) * 290 - i * 120} y={1066} r={36} seed={i * 3.1 + 90} band bag feel="joy" go={1} pace={2.4} look={1} />
            ))}
            <Lemon t={t} x={150} y={mix(1300, 900, pr(t, card + 0.6, card + 1, back)) - Math.abs(sn(t, 1.4)) * 16} r={96} mood="laugh" arms={[40, 60]} legs />
            <Girl t={t} id="point" x={1735} y={mix(1700, 1085, pr(t, card + 0.7, card + 1.1, back))} gh={600} flip mood="happy2" lx={0.7} ly={-0.4} />
          </g>
        )}
      </Iris>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#ffd23a', 1240, 480]},
  {C: S3, from: ['#ffe9b8', 981, 480]},
  {C: S4, from: ['#ffd23a', 960, 540]},
  {C: S5, from: ['#ffe9b8', 1200, 600]},
  {C: S6, from: ['#ffe36a', 960, 640]},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#f26d58', 960, 560]},
  {C: S9, from: ['#bfe6ff', 1200, 560]},
  {C: S10, from: ['#101a33', 960, 540]},
];
