// "How Can One Girl Lift an Elephant?"  One scene per line of script.txt.
import React from 'react';
import {fontFamily, Pic, Confetti, CoinBurst, Cross, GOLD, Glow, L, LE, Layer, Place, Pop, Rays, Recap, Roll, Sparks, Streaks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Txt, BigCoin, Birds, Floor, Clock, Weight, Crate, PriceTag, Brick, Card, Dust, FArrow, Fulcrum, Hanger, Marigold, Meter, Moti, Motes, NAVY, Paint, Parrot, Petals, Phone, Plank, Rhea, Shadow, Tape, mAt, popIn, rAt, HANDS, INK, type Pose} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* ---------------------------------------------------------------- the courtyard: Moti sits here all afternoon */
// world: floor at y 1010; 1 m = 292 px. Moti's sitting picture is 760 px tall; Rhea stands 467 px.
const CY = 1010,
  MX = 1030,
  MH = 720,
  RHH = 445;
const PHONE: [number, number] = [mAt('sit', MX, CY, MH, 300, 1100)[0], CY + 2];

/** depth of the painting: 1 (locked to the floor) up to zoom 1.6, then farther away for the macro shots, where Floor takes over */
const dOf = (v: View) => (v.z <= 1.6 ? 1 : Math.max(0.36, 1 - (v.z - 1.6) * 0.5));
/** keep the camera inside the courtyard painting, so the painted floor and the feet stay together */
const cvv = (v: View): View => {
  const z = Math.min(v.z, 1.6),
    up = Math.max(0, v.z - 1.6) * 500,
    X = 1050 - 960 / z + up,
    Y = 588 - 540 / z + up;
  return {...v, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y)};
};
const floorO = (v: View) => cl((v.z - 1.6) / 0.35);
const Court: React.FC<{t: number; v: View; d?: number; children?: any; birds?: boolean}> = ({t, v, d = dOf(v), children, birds = true}) => (
  <g>
    <Place id="court" v={v} d={d}>
      {/* the fountain keeps running */}
      {[...Array(16)].map((_, i) => {
        const q = (t * 1.3 + rnd(i)) % 1,
          sx = 1530 + (i % 2 ? -1 : 1) * (40 + 70 * q) * (0.6 + rnd(i * 3) * 0.6);
        return <circle key={i} cx={sx} cy={800 + q * q * 110} r={5 * (1 - q) + 2} fill="#e6fbff" opacity={0.8 * (1 - q)} />;
      })}
      {[...Array(8)].map((_, i) => (
        <ellipse key={'r' + i} cx={1530 + (rnd(i * 7) - 0.5) * 360} cy={918 + rnd(i * 3) * 16} rx={20 + 30 * Math.abs(sn(t, 1.6, rnd(i)))} ry={4} fill="#ffffff" opacity={0.5 * Math.abs(sn(t, 1.6, rnd(i)))} />
      ))}
      {birds && <Birds t={t} y={120} n={3} s={0.8} />}
    </Place>
    <Rays x={1700} y={-200} c="#fff3c4" o={0.16} n={9} a={sn(t, 30) * 3} />
    {children}
    <Motes t={t} n={34} c="#fff1b8" r={4} o={0.6} />
  </g>
);

/* 0  Rhea's phone is ringing ... Because the phone is under the elephant. */
const S0: React.FC<T> = ({t}) => {
  const ninth = wd(0, 'ninth'),
    why = wd(0, 'why'),
    under = wd(0, 'under'),
    eleph = wd(0, 'elephant');
  const v = cvv(fly(t, [
    [0, PHONE[0] - 60, PHONE[1] - 30, 4.6],
    [ninth - 0.6, PHONE[0] + 10, PHONE[1] - 60, 3.6],
    [ninth + 0.4, PHONE[0] + 30, PHONE[1] - 90, 3.3],
    [why - 0.3, PHONE[0] + 120, PHONE[1] - 200, 1.9],
    [under, 900, 720, 1.12],
    [LE(0) + 0.7, 960, 600, 1.06],
  ]));
  const buzz = Math.max(0, sn(t, 1.1)) > 0.2 ? 1 : 0;
  const walk = pr(t, why - 0.9, why + 0.2, eo);
  const rx = mix(-200, 470, walk);
  const pose: Pose = t > wd(0, 'Because') ? 'lift' : 'stand';
  return (
    <g>
      <Paint />
      <Court t={t} v={v}>
        <Layer v={v}>
          <Floor y={CY - 30} o={floorO(v)} />
          <Shadow x={MX + 30} y={CY} w={1000} h={70} />
          <Phone t={t} x={PHONE[0]} y={PHONE[1]} s={80} ring={1} calls={t < ninth ? 8 : 9} a={8} />
          {/* tassels jiggle with each buzz: Moti is ticklish */}
          <Moti t={t} x={MX} y={CY} h={MH} sq={buzz * Math.abs(Math.sin(t * 40)) * 0.15} peek={0} />
          {t > why - 1 && (
            <g>
              <Shadow x={rx} y={CY} w={220} h={26} />
              <Rhea t={t} pose={pose} x={pose === 'lift' ? rx + 40 : rx + Math.abs(sn(t, 0.5)) * 0} y={CY - (walk < 1 ? Math.abs(Math.sin(walk * Math.PI * 4)) * 14 : 0)} h={RHH} mood={t > eleph ? 'shock' : t > wd(0, 'pick') ? 'worry' : 'calm'} lx={0.8} ly={pose === 'lift' ? 0.6 : 0} />
            </g>
          )}
        </Layer>
      </Court>
      <Pop t={t} a={ninth + 0.05} b={why - 0.4} x={960} y={190} s={96} c={GOLD}>
        9 missed calls
      </Pop>
    </g>
  );
};


/* 1  This is Moti. ... She only needs him to go up by the width of her hand. */
const REAR = mAt('sit', MX, CY, MH, 243, 930); // the side of his bottom, where hands can push
const FIST = rAt('lift', 0, 0, RHH, HANDS.lift[0], HANDS.lift[1]);
const RLX = REAR[0] - FIST[0] - 6; // Rhea's feet when her fists are on Moti
const S1: React.FC<T> = ({t}) => {
  const moti = wd(1, 'Moti'),
    kg = wd(1, 'kilograms'),
    sat = wd(1, 'sat'),
    four = wd(1, 'four'),
    plans = wd(1, 'plans'),
    rhea = wd(1, 'Rhea'),
    fifty = wd(1, 'fifty'),
    only = wd(1, 'only'),
    hand = wd(1, 'hand');
  const v = knock(
    cvv(
      fly(t, [
        [L(1) - 0.3, 1260, 520, 1.6],
        [moti + 0.6, 1150, 580, 1.45],
        [kg - 0.3, 720, 640, 1.2],
        [sat - 0.1, 740, 620, 1.18],
        [four - 0.35, 900, 330, 1.55],
        [plans - 0.5, 900, 340, 1.5],
        [plans + 0.3, 1000, 600, 1.25],
        [rhea - 0.25, 620, 700, 1.45],
        [fifty + 0.4, 640, 720, 1.4],
        [only, MX - 120, 790, 1.6],
        [LE(1) + 0.6, MX - 110, 790, 1.6],
      ]),
    ),
    t,
    kg + 0.25,
    18,
  );
  const drop = (a: number) => (t < a ? -1400 : -1400 * (1 - pr(t, a, a + 0.28, ei)));
  const low = t > only - 0.25;
  const lift = 28 * (0.55 + 0.45 * Math.sin((t - only) * 3.4 - 1.2)) * pr(t, only, only + 0.5);
  const rx = mix(-300, 560, pr(t, rhea - 0.45, rhea + 0.25, eo)),
    hop = t < rhea + 0.35 ? Math.abs(Math.sin((t - rhea + 0.45) * 7)) * 30 * (1 - pr(t, rhea, rhea + 0.35)) : 0;
  const under = mAt('sit', MX, CY, MH, 420, 1040);
  const [bx, by] = proj(v, under[0] - 150, CY - lift / 2);
  return (
    <g>
      <Paint />
      <Court t={t} v={v}>
        <Place id="court" v={v} d={dOf(v)}>
          <g transform={`translate(842 200) scale(${popIn(t, sat - 0.6, 0.4)}) translate(-842 -200)`}>
            <Clock t={t} x={842} y={200} r={56} h={kf(t, [[sat, 3.55], [four, 4]], eo)} ring={pr(t, four, four + 0.2) * (1 - pr(t, plans, plans + 0.5))} />
          </g>
        </Place>
        <Layer v={v}>
          <Floor y={CY - 30} o={floorO(v)} />
          <Shadow x={MX + 30} y={CY} w={1000} h={70} />
          <Phone t={t} x={PHONE[0]} y={PHONE[1]} s={80} ring={0.6} calls={9} a={8} />
          <Moti t={t} x={MX} y={CY} h={MH} peek={pr(t, plans - 0.2, plans + 0.1) * (1 - pr(t, rhea - 0.6, rhea - 0.3))} look={-0.7} />
          {/* a ghost of Moti, lifted by one hand's width, and sunlight in the gap */}
          {low && (
            <g>
              <path d={`M${under[0] - 170} ${CY - 2}H${under[0] + 260}`} stroke="#fff8c8" strokeWidth={4 + lift * 0.5} strokeLinecap="round" opacity={0.85 * cl(lift / 14)} />

              <path d={`M${under[0] - 150} ${CY - 2}v${-lift}`} stroke={NAVY} strokeWidth={5} />
              <path d={`M${under[0] - 166} ${CY - 2}h32M${under[0] - 166} ${CY - 2 - lift}h32`} stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
            </g>
          )}
          {!low && <Weight x={230} y={CY + 6 + drop(kg)} s={250} label="3,000 kg" />}
          {t > kg && <Dust t={t} a={kg + 0.28} x={230} y={CY} w={260} />}
          {t > rhea - 0.5 && !low && (
            <g>
              <Shadow x={rx} y={CY} w={220} h={26} />
              <Rhea t={t} x={rx} y={CY - hop} h={RHH} mood={t > fifty ? 'happy2' : 'happy'} lx={t > fifty ? -0.8 : 0.4} />
              <Weight x={rx + 135} y={CY + 4 + drop(fifty)} s={62} label="50 kg" />
              {t > fifty && <Dust t={t} a={fifty + 0.28} x={rx + 135} y={CY} w={60} n={5} />}
            </g>
          )}
          {low && (
            <g>
              <Shadow x={RLX} y={CY} w={220} h={26} />
              <Rhea t={t} pose="lift" x={RLX} y={CY} h={RHH} mood="happy2" lx={0.9} ly={0.7} />
            </g>
          )}
        </Layer>
      </Court>
      <Card t={t} a={moti} b={kg - 0.2} x={620} y={260} s={96} c="#fff2c4">
        MOTI
      </Card>
      <Card t={t} a={plans - 0.35} b={rhea - 0.4} x={1300} y={860} s={44} r={4}>
        DO NOT DISTURB
      </Card>
      <Card t={t} a={hand - 0.25} x={bx - 190} y={by - 20} s={58} c="#d8fbf6">
        10 cm
      </Card>
    </g>
  );
};

/* 2  She tries lifting. ... So how can one girl lift an elephant? */
// the courtyard with the sky stacked above it, so the camera can climb out of the palace
const PlaceStack: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="skyFade" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".8" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </linearGradient>
      <mask id="skyMask" maskUnits="userSpaceOnUse" x={-800} y={-1600} width={3600} height={2100}>
        <rect x={-800} y={-1600} width={3600} height={2100} fill="url(#skyFade)" />
      </mask>
    </defs>
    <Pic id="court" x={-96} y={-54} w={2112} />
    <linearGradient id="skyTop" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#8fc8ef" />
      <stop offset="1" stopColor="#8fc8ef" stopOpacity="0" />
    </linearGradient>
    <rect x={-200} y={-60} width={2400} height={200} fill="url(#skyTop)" />
    <g mask="url(#skyMask)">
      <Pic id="sky" x={960 - 1690} y={20 - 1901} w={3380} />
    </g>
    <Birds t={t} y={-700} n={5} s={1.2} />
  </g>
);
const S2: React.FC<T> = ({t}) => {
  const tries = wd(2, 'tries'),
    motiW = wd(2, 'Moti'),
    raise = wd(2, 'raise'),
    force = wd(2, 'force'),
    sixty = wd(2, 'sixty'),
    weight = wd(2, 'weight'),
    how = wd(2, 'how');
  const slip = t < raise ? Math.max(0, sn(t - tries, 1.0, 0.25)) * 26 : 0;
  const RX = RLX - slip,
    SX = RLX - 60;
  const SEG = 26,
    grow = pr(t, sixty - 0.2, weight + 0.4, (x) => x),
    n = Math.floor(grow * 60),
    base = CY - 700;
  const top = base - 60 * SEG;
  const gone = 1 - pr(t, how, how + 0.4);
  const v = knock(
    fly(t, [
      [L(2) - 0.3, RX + 60, 790, 1.6],
      [motiW - 0.3, RX + 140, 780, 1.55],
      [motiW + 0.3, 1250, 600, 1.45],
      [raise - 0.2, 1200, 610, 1.4],
      [force - 0.1, 960, 560, 1.02],
      [sixty, 960, 540, 1.02],
      [weight + 0.4, 960, top + 420, 1.0],
      [how - 0.3, 960, top + 380, 1.0],
      [how + 0.35, 960, 560, 1.02],
      [LE(2) + 0.6, 960, 570, 1.06],
    ]),
    t,
    how + 0.35,
    14,
  );
  const tipY = base - n * SEG;
  const stand = t > force - 0.2;
  return (
    <g>
      <Paint />
      <Layer v={v}>
        <PlaceStack t={t} />
      </Layer>
      <Rays x={1700} y={-200} c="#fff3c4" o={0.14} n={9} />
      <Layer v={v}>
        <Floor y={CY - 30} o={floorO(v)} />
        <Shadow x={MX + 30} y={CY} w={1000} h={70} />
        <Phone t={t} x={PHONE[0]} y={PHONE[1]} s={80} ring={0.5} calls={9} a={8} />
        <Moti t={t} x={MX} y={CY} h={MH} flower={t > tries ? popIn(t, tries) : 0} sq={!stand ? Math.max(0, Math.sin(t * 30)) * 0.03 : 0} />
        <Shadow x={(stand ? SX : RX) + 20} y={CY} w={220} h={26} />
        <Rhea t={t} pose={stand ? 'stand' : 'lift'} x={stand ? SX : RX} y={CY} h={RHH} mood={t > how ? 'worry' : stand ? 'shock' : 'worry'} lx={stand ? 0.6 : 0.9} ly={stand ? -0.8 : 0.6} sw={!stand ? 1 : 0} sq={!stand ? Math.abs(Math.sin(t * 14)) * 0.4 : 0} />
        {!stand && [0, 1, 2].map((i) => <Dust key={i} t={t} a={tries + 0.25 + i * 1.0} x={RX - 30} y={CY} w={110} n={6} seed={i} />)}
        {/* her own push: one arrow. Moti needs sixty of them */}
        {stand && (
          <g opacity={gone}>
            <g transform={`translate(${SX} ${CY - RHH - 30}) scale(${popIn(t, force - 0.2)})`}>
              <rect x={-20} y={-SEG} width={40} height={SEG - 4} rx={8} fill="#ff6a3d" stroke={NAVY} strokeWidth={4} />
              <path d={`M-40 ${-SEG + 2}L0 ${-SEG - 44}L40 ${-SEG + 2}Z`} fill="#ff6a3d" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
            </g>
            {[...Array(n)].map((_, i) => (
              <rect key={i} x={MX - 20} y={base - (i + 1) * SEG} width={40} height={SEG - 4} rx={8} fill={i % 10 === 9 ? '#ffb02e' : '#ff6a3d'} stroke={NAVY} strokeWidth={4} />
            ))}
            {n > 0 && <path d={`M${MX - 44} ${tipY + 2}L${MX} ${tipY - 50}L${MX + 44} ${tipY + 2}Z`} fill="#ff6a3d" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />}
            {n > 0 && (
              <g transform={`translate(${MX + 150} ${tipY + 20})`}>
                <rect x={-95} y={-50} width={190} height={90} rx={45} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
                <text y={18} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={56} fill={NAVY}>
                  {'× ' + n}
                </text>
              </g>
            )}
          </g>
        )}
      </Layer>
      <Card t={t} a={how + 0.3} x={560} y={240} s={110} c="#fff2c4" r={-3}>
        HOW?
      </Card>
    </g>
  );
};

/* ---------------------------------------------------------------- the workshop of wooden cogs, where ideas are built */
// world: floor at y 975. A joule brick is 30 px wide (0.1 m) and 14 px tall (500 N, Rhea's weight): it is worth 50 J.
const WY = 975,
  RW = 420,
  BW = 30,
  BH = 12,
  COLX = 1450;
const Shop: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="machine" v={v} d={1}>
      {/* sunbeams through the tall windows */}
      <g style={{mixBlendMode: 'screen'}}>
        {[0, 1, 2].map((i) => (
          <polygon key={i} points={`${1560 + i * 120},40 ${1640 + i * 120},40 ${1100 + i * 140 + sn(t, 8, i * 0.3) * 30},980 ${960 + i * 140 + sn(t, 8, i * 0.3) * 30},980`} fill="#fff2c0" opacity={0.16 + 0.05 * sn(t, 3, i * 0.4)} />
        ))}
      </g>
    </Place>
    {children}
    <Motes t={t} n={40} c="#fff1c0" r={4} o={0.7} vx={-10} vy={-8} />
  </g>
);
/** a column of brick places, one wide: n bricks fill it from the bottom */
const Column: React.FC<{x: number; y: number; slots: number; n: number; o?: number; glow?: number}> = ({x, y, slots, n, o = 1, glow = 0}) => (
  <g opacity={o}>
    {glow > 0 && <rect x={x - 30} y={y - slots * BH - 30} width={BW + 60} height={slots * BH + 40} rx={30} fill="#fff1a0" opacity={glow * 0.5} />}
    <rect x={x - 3} y={y - slots * BH - 3} width={BW + 6} height={slots * BH + 6} rx={6} fill="#fffaf0" fillOpacity={0.55} stroke={NAVY} strokeWidth={4} strokeDasharray="10 8" />
    {[...Array(Math.min(n, slots))].map((_, i) => (
      <Brick key={i} x={x} y={y - (i + 1) * BH} w={BW} h={BH} />
    ))}
  </g>
);

/* 3  First, what would it cost? ... But ten centimetres is a very small distance. */
const S3: React.FC<T> = ({t}) => {
  const cost = wd(3, 'cost'),
    work = wd(3, 'work'),
    force = wd(3, 'force'),
    dist = wd(3, 'distance'),
    dir = wd(3, 'direction'),
    moti = wd(3, 'Moti'),
    big = wd(3, 'big'),
    ten = wd(3, 'ten'),
    small = wd(3, 'small');
  const shotC = moti - 0.5;
  const push = pr(t, force + 0.1, dir + 0.2, (x) => x);
  const cx = mix(640, 980, push),
    CS = 320;
  const palm = cx - CS / 2 + 16,
    k = RW / 1300,
    px = palm - (HANDS.push[0] - 513) * k,
    walkIn = pr(t, L(3) - 0.3, L(3) + 0.9, eo);
  const v = cvv(
    fly(t, [
      [L(3) - 0.3, 900, 560, 1.06],
      [cost - 0.3, 860, 500, 1.2],
      [cost + 0.5, 860, 470, 1.32],
      [work - 0.3, 760, 640, 1.18],
      [dir + 0.3, 900, 640, 1.18],
      [shotC, 1300, 520, 1.15],
      [big - 0.2, 1430, 420, 1.45],
      [ten - 0.4, 1440, 800, 1.6],
      [small, 1440, 800, 1.6],
      [LE(3) + 0.6, 1300, 760, 1.4],
    ]),
  );
  const [MXi, MYi] = [COLX + BW / 2, WY - 60 * BH];
  const motiIn = popIn(t, moti, 0.4);
  const C = t > shotC;
  return (
    <g>
      <Paint />
      <Shop t={t} v={v}>
        <Place id="machine" v={v} d={1}>
          {t < work + 0.2 && (
            <g transform={`translate(832 262) scale(${1 - pr(t, work - 0.1, work + 0.2, ei)}) translate(-832 -262)`}>
              <PriceTag t={t} x={832} y={262} s={1.1} label="? J" len={90} />
            </g>
          )}
        </Place>
        <Layer v={v}>
          <Floor y={WY - 30} c="#f6dfbf" c2="#e0b98a" id="flw" o={floorO(v)} />
          {/* the crate and the two arrows that make work */}
          <Shadow x={cx} y={WY} w={CS * 1.2} h={30} />
          <Crate x={cx} y={WY} s={CS} a={t > force && t < dir ? sn(t, 0.25) * 0.6 : 0} />
          {t > force - 0.1 && t < shotC + 0.4 && (
            <g opacity={1 - pr(t, shotC, shotC + 0.4)}>
              <FArrow a={[cx - 120, WY - CS - 70]} b={[cx + 220, WY - CS - 70]} w={44} c="#ff6a3d" p={popIn(t, force - 0.1)} />
              {t > dist - 0.1 && <FArrow a={[640, WY + 40]} b={[Math.max(cx + 4, 800), WY + 40]} w={30} c="#2fd1c4" />}
              {t > dir - 0.1 && (
                <g opacity={pr(t, dir - 0.1, dir + 0.3)}>
                  <rect x={cx - 150} y={WY - CS - 120} width={420} height={100} rx={50} fill="none" stroke="#fff3a0" strokeWidth={10} opacity={0.6 + 0.4 * sn(t, 0.5)} />
                  <rect x={600} y={WY + 4} width={cx - 540} height={72} rx={36} fill="none" stroke="#fff3a0" strokeWidth={10} opacity={0.6 + 0.4 * sn(t, 0.5)} />
                </g>
              )}
            </g>
          )}
          {/* Rhea: thinks, then pushes, then goes to look at the column */}
          {!C && t < force + 0.1 && <Rhea t={t} x={mix(100, 370, walkIn)} y={WY - (walkIn < 1 ? Math.abs(Math.sin(walkIn * 9)) * 14 : 0)} h={RW} mood={t > cost ? 'sly' : 'calm'} lx={0.8} ly={-0.6} />}
          {!C && t >= force + 0.1 && <Rhea t={t} pose="push" x={px} y={WY} h={RW} mood={push < 1 ? 'worry' : 'happy'} sw={push < 1 ? 0.8 : 0} />}
          {C && (
            <g>
              <Column x={COLX} y={WY} slots={60} n={0} o={pr(t, shotC, shotC + 0.5)} />
              {t > big - 0.2 && <FArrow a={[COLX - 40, WY]} b={[COLX - 40, WY - 60 * BH]} w={30} c="#ff6a3d" p={pr(t, big - 0.2, big + 0.4, eo)} />}
              {t > moti && <Moti t={t} x={MXi} y={MYi - 2 + (1 - motiIn) * -300} h={110} sq={t < moti + 0.5 ? (1 - pr(t, moti + 0.3, moti + 0.6)) * 0.4 : 0} />}
              <Shadow x={1290} y={WY} w={200} h={24} />
              <Rhea t={t} x={1290} y={WY} h={RW} mood={t > small ? 'shock' : t > ten ? 'sly' : 'calm'} lx={0.8} ly={t > ten ? 0.7 : -0.8} />
              {t > ten - 0.2 && (
                <g opacity={pr(t, ten - 0.2, ten + 0.2)}>
                  <path d={`M${COLX} ${WY + 30}v24M${COLX + BW} ${WY + 30}v24M${COLX} ${WY + 42}h${BW}`} stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
                </g>
              )}
            </g>
          )}
        </Layer>
      </Shop>
      <Card t={t} a={work} b={shotC} x={960} y={170} s={64} c="#fff2c4">
        WORK = FORCE × DISTANCE
      </Card>
      <Card t={t} a={big - 0.15} b={ten - 0.5} x={proj(v, COLX + 210, 0)[0]} y={proj(v, 0, WY - 50 * BH)[1]} s={70} c="#ffe1d6" r={-3}>
        30,000 N
      </Card>
      <Card t={t} a={ten} x={proj(v, COLX + 200, 0)[0]} y={proj(v, 0, WY + 42)[1]} s={64} c="#d8fbf6">
        10 cm
      </Card>
    </g>
  );
};

/* 4  Multiply them, and you get three thousand joules. ... climbs two floors of stairs. */
const STEPS: [number, number, number][] = [
  // x, y (feet), size: up the first flight (away from us), then the second (to the right)
  [380, 1040, 1],
  [520, 600, 0.62],
  [780, 575, 0.6],
  [1340, 340, 0.5],
];
const S4: React.FC<T> = ({t}) => {
  const mult = wd(4, 'Multiply'),
    joules = wd(4, 'joules'),
    surp = wd(4, 'surprise'),
    not = wd(4, 'not'),
    it = wd(4, 'It'),
    climbs = wd(4, 'climbs'),
    stairs = wd(4, 'stairs');
  const fill = Math.floor(pr(t, mult, joules + 0.05, (x) => x) * 60);
  const pour = pr(t, not - 0.1, not + 0.8, ei);
  const stairShot = t > it - 0.25;
  const v = cvv(
    fly(t, [
      [L(4) - 0.3, 1420, 800, 1.6],
      [mult, 1430, 760, 1.55],
      [joules, 1400, 300, 1.45],
      [surp - 0.2, 1300, 330, 1.35],
      [not - 0.1, 1000, 560, 1.04],
      [it, 960, 600, 1.06],
    ]),
  );
  // up the stairs: q = how high she has climbed, from 0 to 1 (six metres)
  const q = pr(t, it, stairs + 0.3, (x) => x);
  const seg = Math.min(2, Math.floor(q * 3)),
    u = q * 3 - seg,
    a = STEPS[seg],
    b = STEPS[seg + 1];
  const sx = mix(a[0], b[0], u),
    sy = mix(a[1], b[1], u) - Math.abs(Math.sin(q * Math.PI * 18)) * 16 * a[2],
    ss = mix(a[2], b[2], u);
  const sv = cvv(fly(t, [[it - 0.3, 560, 640, 1.3], [climbs, 640, 560, 1.3], [stairs, 1100, 420, 1.3], [LE(4) + 0.6, 1120, 410, 1.32]]));
  const heap = (i: number): [number, number] => {
    const row = Math.floor(Math.sqrt(i * 2)),
      col = i - (row * (row + 1)) / 2;
    return [1040 + (col - row / 2) * 34, WY - 16 - (10 - row) * 15];
  };
  return (
    <g>
      <Paint />
      {!stairShot && (
        <Shop t={t} v={v}>
          <Layer v={v}>
            <Floor y={WY - 30} c="#f6dfbf" c2="#e0b98a" id="flw" o={floorO(v)} />
            <Column x={COLX} y={WY} slots={60} n={pour > 0 ? 0 : fill} glow={pr(t, joules, joules + 0.3) * (1 - pour)} />
            {pour > 0 &&
              [...Array(60)].map((_, i) => {
                const [hx, hy] = heap(i),
                  w = pr(t, not - 0.1 + (59 - i) * 0.008, not + 0.5 + (59 - i) * 0.008, eio);
                return <Brick key={i} x={mix(COLX, hx, w)} y={mix(WY - (i + 1) * BH, hy, w) - Math.sin(w * Math.PI) * 120} w={BW} h={BH} />;
              })}
            <Moti t={t} x={COLX + BW / 2} y={pour > 0 ? mix(WY - 60 * BH, WY, pour) : WY - 60 * BH - 2} h={110} a={pour * 0} sq={pour > 0 && pour < 1 ? 0.2 : 0} />
            <Shadow x={1290} y={WY} w={200} h={24} />
            <Rhea t={t} x={1290} y={WY} h={RW} mood={t > not + 0.3 ? 'happy' : t > surp ? 'sly' : 'happy2'} lx={-0.8} ly={t < surp ? -0.9 : 0.4} />
            {fill > 0 && pour <= 0 && <Meter t={t} x={COLX - 260} y={WY - 60 * BH + 60} v={fill * 50} s={0.8} />}
            {fill > 0 && pour <= 0 && (
              <text x={COLX - 260} y={WY - 60 * BH + 150} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={24} fill={NAVY} opacity={0.75}>
                g = 10 m/s²
              </text>
            )}
          </Layer>
        </Shop>
      )}
      {stairShot && (
        <g>
          <Place id="stairs" v={sv} d={1}>
            <g style={{mixBlendMode: 'screen'}}>
              <polygon points={`150,0 330,0 ${700 + sn(t, 6) * 20},1080 ${420 + sn(t, 6) * 20},1080`} fill="#fff6d0" opacity={0.25} />
            </g>
          </Place>
          <Layer v={sv}>
            {/* a brick appears for every ten centimetres she rises */}
            {[...Array(Math.floor(q * 60))].map((_, i) => (
              <Brick key={i} x={1660} y={1000 - (i + 1) * 12.5} w={34} h={12.5} />
            ))}
            <path d="M1720 1000V250" stroke={NAVY} strokeWidth={4} strokeDasharray="8 10" opacity={0.5} />
            <Shadow x={sx} y={sy + 4} w={180 * ss} h={20 * ss} />
            <Rhea t={t} pose="push" x={sx} y={sy} h={RW * 1.2 * ss} mood="happy2" sw={q > 0.5 ? 0.6 : 0} />
            <Txt x={1630} y={640} s={56} c={NAVY} anchor="end">
              6 m
            </Txt>
          </Layer>
          <Meter t={t} x={420} y={170} v={q * 3000} s={0.95} tag="CLIMB" />
          <Meter t={t} x={420} y={420} v={3000} s={0.75} tag="MOTI" />
        </g>
      )}
    </g>
  );
};

/* 5  So she has plenty of energy. ... She just needs to pay in smaller coins. */
const Gauge: React.FC<{t: number; x: number; y: number; val: number; s?: number}> = ({t, x, y, val, s = 1}) => {
  const a = -120 + 240 * cl(val / 30000) + sn(t, 0.13) * (val > 0 ? 1.2 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-12} y={120} width={24} height={300} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
      <circle r={168} fill="#5b3f73" opacity=".25" transform="translate(8 12)" />
      <circle r={170} fill="url(#pBrass)" stroke={INK} strokeWidth={7} />
      <circle r={146} fill="#fffaf0" stroke={INK} strokeWidth={4} />
      <path d="M0 0L-126.4 73A146 146 0 0 1 -126.4 -73Z" fill="#9cf07a" opacity={0.6} transform="rotate(30)" />
      <path d={`M0 0L${126 * Math.sin((100 * Math.PI) / 180)} ${-126 * Math.cos((100 * Math.PI) / 180)}A126 126 0 0 1 ${126 * Math.sin((120 * Math.PI) / 180)} ${-126 * Math.cos((120 * Math.PI) / 180)}Z`} fill="#ff6a3d" />
      {[...Array(13)].map((_, i) => (
        <rect key={i} x={-3} y={-140} width={6} height={i % 3 ? 14 : 24} fill={NAVY} transform={`rotate(${-120 + i * 20})`} />
      ))}
      <text y={70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={NAVY}>
        FORCE
      </text>
      <g transform={`rotate(${a})`}>
        <path d="M-9 0L0 -128L9 0Z" fill="#e8473c" stroke={INK} strokeWidth={3} />
      </g>
      <circle r={16} fill="url(#pGold)" stroke={INK} strokeWidth={4} />
      <rect x={-130} y={420} width={260} height={30} rx={12} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
    </g>
  );
};
const S5: React.FC<T> = ({t}) => {
  const plenty = wd(5, 'plenty'),
    energy = wd(5, 'energy'),
    enough = wd(5, 'enough'),
    force = wd(5, 'force'),
    afford = wd(5, 'afford'),
    pay = wd(5, 'pay'),
    coins = wd(5, 'coins');
  const B = t > afford - 0.5;
  const v = cvv(
    fly(t, [
      [L(5) - 0.3, 600, 700, 1.4],
      [energy, 580, 720, 1.45],
      [enough - 0.3, 680, 700, 1.42],
      [force + 0.4, 740, 660, 1.48],
      [afford - 0.4, 900, 680, 1.25],
      [afford + 0.3, 1010, 640, 1.18],
      [pay, 980, 640, 1.16],
      [LE(5) + 0.6, 960, 620, 1.1],
    ]),
  );
  // the gauge plate is pushed by her palms
  const GX = 860,
    k = RHH / 1300,
    pushing = t > enough - 0.3 && !B,
    rx = GX - 70 - (HANDS.push[0] - 513) * k * 1;
  const burst = coins - 0.25;
  const roll = pr(t, afford - 0.2, pay - 0.1, eo);
  const bx = mix(-200, 760, roll),
    by = CY - 150;
  return (
    <g>
      <Paint />
      <Court t={t} v={v}>
        <Layer v={v}>
          <Shadow x={MX + 30} y={CY} w={1000} h={70} />
          <Phone t={t} x={PHONE[0]} y={PHONE[1]} s={80} ring={0.4} calls={9} a={8} />
          <Moti t={t} x={MX} y={CY} h={MH} flower={1} peek={B ? pr(t, afford, afford + 0.3) * (1 - pr(t, coins + 0.2, coins + 0.5)) : 0} look={-0.8} />
          {B && <PriceTag t={t} x={mAt('sit', MX, CY, MH, 1300, 470)[0]} y={mAt('sit', MX, CY, MH, 1300, 470)[1]} label="3,000 J" len={60} s={0.9} />}
          {!B && (
            <g>
              {/* her energy: a tall glowing jar, full */}
              <g transform={`translate(250 ${CY})`}>
                <Shadow x={0} y={0} w={200} h={24} />
                <rect x={-70} y={-380} width={140} height={380} rx={30} fill="#fffaf0" fillOpacity={0.5} stroke={NAVY} strokeWidth={6} />
                <rect x={-58} y={-368 + 356 * (1 - pr(t, plenty - 0.3, energy + 0.3, eo))} width={116} height={356 * pr(t, plenty - 0.3, energy + 0.3, eo)} rx={22} fill="url(#pGold)" />
                <Sparks t={t} n={6} x={-60} y={-370} w={120} h={360} c="#fffbe0" r={14} />
                <rect x={-50} y={-372} width={18} height={340} rx={9} fill="#fff" opacity={0.45} />
                <text y={-400} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY}>
                  ENERGY
                </text>
              </g>
              <Gauge t={t} x={GX + 130} y={CY - 520} val={pushing ? 500 * pr(t, force - 0.2, force + 0.3) : 0} s={0.7} />
              <rect x={GX - 80} y={CY - 360} width={30} height={200} rx={10} fill="url(#pSteel)" stroke={INK} strokeWidth={5} />
              <path d={`M${GX - 50} ${CY - 260}H${GX + 130}V${CY - 410}`} stroke={INK} strokeWidth={8} fill="none" />
              <Shadow x={pushing ? rx : 520} y={CY} w={220} h={26} />
              {pushing ? (
                <Rhea t={t} pose="push" x={rx - 40} y={CY} h={RHH} mood="worry" sw={1} sq={Math.abs(Math.sin(t * 12)) * 0.3} />
              ) : (
                <Rhea t={t} x={520} y={CY} h={RHH} mood="happy2" lx={-0.8} />
              )}
            </g>
          )}
          {B && (
            <g>
              <Shadow x={500} y={CY} w={220} h={26} />
              <Rhea t={t} x={500} y={CY} h={RHH} mood={t > coins ? 'laugh' : t > pay ? 'sly' : 'happy'} lx={0.8} />
              {t < burst && (
                <g>
                  <Shadow x={bx} y={CY} w={300} h={30} />
                  <BigCoin x={bx} y={by} r={150} a={sn(t, 0.5) * 6 * (1 - roll)} f={0.9 + 0.1 * Math.abs(Math.cos(roll * 9))} label="30,000 N" />
                </g>
              )}
              <CoinBurst t={t} a={burst} x={bx} y={by} n={40} v={520} up={0.8} r={24} />
              {t > burst + 0.4 &&
                [...Array(60)].map((_, i) => {
                  const p = popIn(t, burst + 0.4 + i * 0.008, 0.2),
                    col = i % 15,
                    row = Math.floor(i / 15);
                  return <BigCoin key={i} x={640 + col * 30} y={CY - 18 - row * 40} r={18 * p} f={0.45} />;
                })}
            </g>
          )}
        </Layer>
      </Court>
      <Card t={t} a={force - 0.1} b={afford - 0.5} x={1200} y={200} s={60} c="#ffe1d6">
        500 N
      </Card>
      <Card t={t} a={coins + 0.05} x={960} y={200} s={60} c="#fff2c4">
        60 × 500 N
      </Card>
    </g>
  );
};

/* 6  And that is what a simple machine is for. ... The price stays the same. */
const S6: React.FC<T> = ({t}) => {
  const simple = wd(6, 'simple'),
    inst = wd(6, 'Instead'),
    big = wd(6, 'big'),
    short = wd(6, 'short'),
    small = wd(6, 'small'),
    long = wd(6, 'long'),
    price = wd(6, 'price'),
    same = wd(6, 'same');
  const W2 = 20, // in this shot a brick is 20 px wide, so six metres fit in the workshop
    X0 = 340,
    RY = WY;
  const v = cvv(
    fly(t, [
      [L(6) - 0.3, 560, 330, 1.5],
      [simple, 620, 360, 1.5],
      [inst - 0.4, 520, 520, 1.3],
      [big, 470, 470, 1.36],
      [short, 450, 740, 1.5],
      [small - 0.4, 700, 760, 1.4],
      [long + 0.3, 1000, 760, 1.3],
      [price - 0.3, 960, 620, 1.05],
      [LE(6) + 0.6, 960, 600, 1.03],
    ]),
  );
  // brick i leaves the top of the column and lands in the row: the last one in the column is the first to go
  const go = (i: number) => pr(t, small - 0.2 + (59 - i) * 0.026, small + 0.25 + (59 - i) * 0.026, eio);
  const rowX = (j: number) => X0 + 60 + j * W2;
  const done = pr(t, long + 0.3, long + 0.6);
  const ring = pr(t, same - 0.2, same + 0.1) * (1 - pr(t, LE(6) + 0.6, LE(6) + 1));
  return (
    <g>
      <Paint />
      <Shop t={t} v={v}>
        <Layer v={v}>
          <Floor y={WY - 30} c="#f6dfbf" c2="#e0b98a" id="flw" o={floorO(v)} />
          {/* turning cogs drawn over the painted machine: it is alive */}
          <g transform={`translate(640 380) rotate(${t * 30})`} opacity={0.9}>
            {[...Array(10)].map((_, i) => (
              <rect key={i} x={-9} y={-128} width={18} height={30} rx={5} fill="url(#pWood)" stroke={INK} strokeWidth={3} transform={`rotate(${i * 36})`} />
            ))}
            <circle r={104} fill="none" stroke="url(#pWood)" strokeWidth={22} />
            <circle r={104} fill="none" stroke={INK} strokeWidth={3} />
            {[0, 60, 120].map((g) => (
              <rect key={g} x={-7} y={-100} width={14} height={200} rx={6} fill="url(#pWood)" stroke={INK} strokeWidth={3} transform={`rotate(${g})`} />
            ))}
            <circle r={22} fill="url(#pTeal)" stroke={INK} strokeWidth={4} />
          </g>
          <Shadow x={X0 + W2 / 2} y={RY} w={120} h={16} />
          <rect x={X0 - 3} y={RY - 60 * BH - 3} width={W2 + 6} height={60 * BH + 6} rx={5} fill="#fffaf0" fillOpacity={0.45} stroke={NAVY} strokeWidth={4} strokeDasharray="10 8" opacity={1 - done} />
          {[...Array(60)].map((_, i) => {
            const p = go(i),
              x = mix(X0, rowX(i), p),
              y = mix(RY - (i + 1) * BH, RY - BH, p) - Math.sin(p * Math.PI) * (80 + (59 - i) * 2);
            return <Brick key={i} x={x} y={y} w={W2} h={BH} hot={p > 0 && p < 1 ? 1 : 0} />;
          })}
          {t > long + 0.2 && (
            <rect x={rowX(0) - 3} y={RY - BH - 3} width={60 * W2 + 6} height={BH + 6} rx={5} fill="none" stroke={NAVY} strokeWidth={4} strokeDasharray="10 8" opacity={pr(t, long + 0.2, long + 0.5)} />
          )}
          {/* how tall, how wide */}
          {t > big - 0.2 && t < small && (
            <g opacity={pr(t, big - 0.2, big + 0.2) * (1 - pr(t, small - 0.3, small))}>
              <FArrow a={[X0 - 60, RY]} b={[X0 - 60, RY - 60 * BH]} w={34} c="#ff6a3d" />
              {t > short - 0.1 && <path d={`M${X0} ${RY + 24}v20M${X0 + W2} ${RY + 24}v20M${X0} ${RY + 34}h${W2}`} stroke={NAVY} strokeWidth={5} strokeLinecap="round" />}
            </g>
          )}
          {t > small + 0.2 && (
            <g opacity={pr(t, small + 0.2, small + 0.6)}>
              <FArrow a={[rowX(0) - 50, RY]} b={[rowX(0) - 50, RY - 60]} w={26} c="#ff6a3d" />
              {t > long - 0.1 && <FArrow a={[rowX(0), RY + 46]} b={[rowX(0) + 60 * W2 * pr(t, long - 0.1, long + 0.5, eo), RY + 46]} w={26} c="#2fd1c4" />}
            </g>
          )}
          <Shadow x={1700} y={RY} w={200} h={24} />
          <Rhea t={t} x={1700} y={RY} h={RW} mood={t > same ? 'happy2' : t > small ? 'happy' : 'calm'} lx={-0.9} ly={t > small ? 0.6 : -0.5} />
          {t > price - 0.4 && <Meter t={t} x={1000} y={560} v={3000} s={0.9 + ring * 0.08} tag="SAME PRICE" />}
        </Layer>
      </Shop>
      <Card t={t} a={simple - 0.05} b={inst - 0.4} x={960} y={190} s={76} c="#fff2c4">
        SIMPLE MACHINE
      </Card>
      <Card t={t} a={big} b={small - 0.2} x={proj(v, X0 + 230, 0)[0]} y={proj(v, 0, RY - 50 * BH)[1]} s={58} c="#ffe1d6" r={-3}>
        big force
      </Card>
      <Card t={t} a={short} b={small - 0.2} x={proj(v, X0 + 240, 0)[0]} y={proj(v, 0, RY + 36)[1]} s={50} c="#d8fbf6" r={2}>
        short distance
      </Card>
      <Card t={t} a={small + 0.3} b={price - 0.5} x={proj(v, rowX(0) + 120, 0)[0]} y={proj(v, 0, RY - 130)[1]} s={52} c="#ffe1d6" r={-2}>
        small force
      </Card>
      <Card t={t} a={long} b={price - 0.5} x={proj(v, rowX(30), 0)[0]} y={proj(v, 0, RY + 120)[1]} s={52} c="#d8fbf6" r={2}>
        long distance
      </Card>
    </g>
  );
};

/* 7  A ramp does it. ... Moti, however, does not do slopes. */
// the ramp runs up the painting along y = 790 - 0.43 (x - 480); its front railing is drawn again over anyone walking on it
const RAMP = (x: number) => 790 - 0.43 * (x - 480);
const FrontRail: React.FC<{v: View}> = ({v}) => (
  <g>
    <defs>
      <clipPath id="rail">
        <path d="M596 690L640 690L1800 318V452L724 862V968H596Z" />
      </clipPath>
    </defs>
    <g clipPath="url(#rail)">
      <Place id="ramp" v={v} d={1} />
    </g>
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const ramp = wd(7, 'ramp'),
    pushing = wd(7, 'Pushing'),
    slope = wd(7, 'slope'),
    lifting = wd(7, 'lifting'),
    straight = wd(7, 'straight'),
    push = wd(7, 'push'),
    walk = wd(7, 'walk'),
    moti = wd(7, 'Moti'),
    not = wd(7, 'not'),
    slopes = wd(7, 'slopes');
  const B = t > moti - 0.45;
  const v = cvv(
    fly(t, [
      [L(7) - 0.3, 900, 560, 1.12],
      [pushing, 800, 640, 1.3],
      [slope + 0.6, 1100, 520, 1.25],
      [lifting - 0.2, 960, 560, 1.06],
      [walk + 0.5, 980, 550, 1.06],
      [moti - 0.45, 600, 780, 1.45],
      [LE(7) + 0.6, 620, 790, 1.5],
    ]),
  );
  const v2 = knock(v, t, not + 0.05, 20, 0.6);
  // the box goes up the ramp while she pushes it
  const q = pr(t, pushing + 0.2, walk + 0.6, (x) => mix(x, x * x * (3 - 2 * x), 0.5));
  const bxp = mix(560, 1300, q),
    bsc = mix(1, 0.78, q),
    bs = 120 * bsc;
  const hk = (RHH * 0.46 * bsc) / 1300,
    rxp = bxp - bs / 2 - (HANDS.push[0] - 513) * hk + 6;
  const top = RAMP(1380);
  return (
    <g>
      <Paint />
      <Place id="ramp" v={v2} d={1}>
        <Petals t={t} n={10} seed={3} o={0.8} />
      </Place>
      <Layer v={v2}>
        {!B && (
          <g>
            {/* straight up: a big push over a short way. Up the slope: a small push over a long way */}
            {t > lifting - 0.3 && (
              <g opacity={pr(t, lifting - 0.3, lifting)}>
                <path d={`M520 ${RAMP(520) + 10}V${top}`} stroke="#2fd1c4" strokeWidth={10} strokeDasharray="4 16" strokeLinecap="round" />
                <path d={`M520 ${top}H1380`} stroke={NAVY} strokeWidth={4} strokeDasharray="10 10" opacity={0.6} />
                <FArrow a={[440, RAMP(520) - 20]} b={[440, RAMP(520) - 330]} w={50} c="#ff6a3d" p={pr(t, straight - 0.2, straight + 0.3, eo)} />
              </g>
            )}
            {t > push - 0.2 && (
              <g opacity={pr(t, push - 0.2, push + 0.2)}>
                <path d={`M560 ${RAMP(560) + 30}L1400 ${RAMP(1400) + 30}`} stroke="#2fd1c4" strokeWidth={10} strokeDasharray="4 16" strokeLinecap="round" opacity={pr(t, walk - 0.2, walk + 0.3)} />
              </g>
            )}
            <g transform={`translate(${bxp} ${RAMP(bxp)}) rotate(-23)`}>
              <Crate x={0} y={4} s={bs} />
            </g>
            {t > pushing && <FArrow a={[bxp - 40, RAMP(bxp) - bs * 1.25]} b={[bxp - 40 + 110 * Math.cos(0.4), RAMP(bxp) - bs * 1.25 - 110 * Math.sin(0.4)]} w={26} c="#ff6a3d" p={popIn(t, pushing)} />}
            <Rhea t={t} pose="push" x={rxp} y={RAMP(rxp) + 4} h={RHH * 0.46 * bsc} mood={q < 1 ? 'happy2' : 'happy'} a={-12} />
          </g>
        )}
        {B && (
          <g>
            <Shadow x={470} y={980} w={620} h={50} />
            <Moti t={t} x={470} y={985} h={470} flower={1} sq={pr(t, not, not + 0.12) * (1 - pr(t, not + 0.3, not + 0.7)) * 0.6} peek={pr(t, slopes - 0.1, slopes + 0.2)} look={-0.9} />
            <Dust t={t} a={not + 0.05} x={470} y={985} w={360} n={12} />
            <Shadow x={230} y={985} w={200} h={24} />
            <Rhea t={t} pose="push" x={mAt('sit', 470, 985, 470, 222, 870)[0] - (HANDS.push[0] - 513) * (290 / 1300) + 10} y={985} h={290} mood={t > not ? 'shock' : 'worry'} sw={1} sq={t < not ? Math.abs(Math.sin(t * 13)) * 0.4 : 0} />
          </g>
        )}
      </Layer>
      {!B && <FrontRail v={v2} />}
      <Card t={t} a={ramp} b={pushing + 0.4} x={960} y={190} s={80} c="#fff2c4">
        RAMP
      </Card>
    </g>
  );
};

/* ---------------------------------------------------------------- the lever, in the courtyard where Moti sits */
// 1 m = 277 px here. The fulcrum is 0.13 m tall; Moti's end of the plank lies on the floor until he goes up.
const PPC = 277,
  HF = 0.13,
  TH = 0.1,
  LX = mAt('sit', MX, CY, MH, 420, 1100)[0], // where his weight presses on the plank
  FX = LX - 0.5 * PPC; // the fulcrum, half a metre away
/** the plank: its underside lies on the line through the fulcrum tip at angle th (radians, the far end up) */
const plankEnds = (fx: number, th: number, back: number, front: number): [P2, P2] => {
  const py = CY - HF * PPC,
    c = Math.cos(th),
    s2 = Math.sin(th),
    n: P2 = [Math.sin(th) * TH * PPC * 0.5, -Math.cos(th) * TH * PPC * 0.5]; // half a thickness, up off the line
  return [
    [fx - back * PPC * c + n[0], py - back * PPC * s2 + n[1]],
    [fx + front * PPC * c + n[0], py + front * PPC * s2 + n[1]],
  ];
};
type P2 = [number, number];
/** angle of the plank when Moti's end is on the floor, for a fulcrum `d` metres from him */
const restTh = (d: number) => Math.asin(HF / d);
const CourtLever: React.FC<{t: number; fx: number; th: number; back: number; glow?: number; fo?: number}> = ({t, fx, th, back, glow = 0, fo = 1}) => {
  const [a, b] = plankEnds(fx, th, back, (LX - fx) / PPC + 0.06);
  return (
    <g>
      <Shadow x={(a[0] + b[0]) / 2} y={CY + 4} w={Math.abs(b[0] - a[0])} h={22} o={0.7} />
      <g opacity={fo}>
        <Fulcrum t={t} x={fx} y={CY - HF * PPC} s={HF * PPC} glow={glow} />
      </g>
      <Plank a={a} b={b} th={TH * PPC} />
    </g>
  );
};

/* 8  So Rhea builds a lever. ... Only half a metre away. */
const S8: React.FC<T> = ({t}) => {
  const lever = wd(8, 'lever'),
    plank = wd(8, 'plank'),
    fixed = wd(8, 'fixed'),
    fulc = wd(8, 'fulcrum'),
    motiW = wd(8, 'Moti'),
    rheaW = wd(8, 'Rhea'),
    puts = wd(8, 'puts'),
    close = wd(8, 'close'),
    half = wd(8, 'half');
  const LEN = 2.6;
  const slide = pr(t, puts - 0.1, close + 0.3, eio);
  const d = mix(1.5, 0.5, slide),
    fx = LX - d * PPC;
  const fIn = pr(t, fixed - 0.2, fixed + 0.35, eo);
  const fxShown = mix(fx - 500, fx, fIn);
  // before the fulcrum comes, the plank lies flat; then it rocks on the fulcrum and settles
  const rock = t > fixed + 0.35 && t < motiW ? Math.sin((t - fixed - 0.35) * 7) * Math.exp(-(t - fixed - 0.35) * 1.6) * 0.05 : 0;
  const th = t < fixed + 0.35 ? restTh(d) * fIn : restTh(d) + rock;
  const drop = t < plank ? -1200 : -1200 * (1 - pr(t, plank, plank + 0.3, ei));
  const hop = t > rheaW ? Math.abs(Math.sin((t - rheaW) * 7.5)) * 34 * (1 - pr(t, puts - 0.4, puts - 0.1)) : 0;
  const motiHop = t < motiW ? 0 : Math.sin(pr(t, motiW, motiW + 0.45) * Math.PI) * 50;
  const [endA] = plankEnds(fx, th, LEN - d, 0);
  const v = knock(
    knock(
      cvv(
        fly(t, [
          [L(8) - 0.3, 760, 640, 1.25],
          [lever, 700, 660, 1.3],
          [plank + 0.2, 560, 760, 1.4],
          [fixed, 640, 820, 1.6],
          [fulc + 0.4, 700, CY - 60, 2.6],
          [motiW - 0.2, 780, 700, 1.4],
          [rheaW - 0.1, 600, 720, 1.25],
          [puts, 600, 760, 1.5],
          [close + 0.2, 640, 760, 1.5],
          [half - 0.1, 760, CY - 40, 3.2],
          [LE(8) + 0.6, 780, CY - 30, 3.4],
        ]),
      ),
      t,
      plank + 0.3,
      14,
    ),
    t,
    motiW + 0.45,
    20,
  );
  return (
    <g>
      <Paint />
      <Court t={t} v={v}>
        <Layer v={v}>
          <Floor y={CY - 30} o={floorO(v)} />
          <Shadow x={MX + 30} y={CY} w={1000} h={70} />
          <g transform={`translate(0 ${drop})`}>
            {t > fixed - 0.2 ? (
              <CourtLever t={t} fx={fxShown} th={th} back={LEN - d} glow={pr(t, fulc - 0.1, fulc + 0.2) * (1 - pr(t, motiW - 0.5, motiW))} />
            ) : (
              <Plank a={[LX - LEN * PPC, CY - TH * PPC * 0.5]} b={[LX + 0.06 * PPC, CY - TH * PPC * 0.5]} th={TH * PPC} />
            )}
          </g>
          <Dust t={t} a={plank + 0.3} x={LX - 300} y={CY} w={420} n={12} />
          <Phone t={t} x={PHONE[0]} y={PHONE[1]} s={80} ring={0.4} calls={9} a={8} />
          <Moti t={t} x={MX} y={CY - motiHop} h={MH} flower={1} sq={t > motiW + 0.45 && t < motiW + 0.8 ? 0.25 : 0} peek={pr(t, half, half + 0.3)} look={-0.9} />
          <Dust t={t} a={motiW + 0.45} x={LX} y={CY} w={300} n={10} seed={4} />
          {/* Rhea: watches, then jumps on her end (nothing happens), then slides the fulcrum in */}
          {t < rheaW - 0.3 ? (
            <g>
              <Shadow x={250} y={CY} w={220} h={26} />
              <Rhea t={t} x={250} y={CY} h={RHH} mood={t > fulc ? 'happy2' : 'happy'} lx={0.8} ly={0.3} />
            </g>
          ) : t < puts - 0.1 ? (
            <g>
              <Shadow x={endA[0] + 40} y={CY} w={220} h={26} />
              <Rhea t={t} x={endA[0] + 40} y={endA[1] + 6 - hop} h={RHH} mood={t > rheaW + 1.2 ? 'worry' : 'happy2'} lx={0.9} ly={0.4} a={-8} />
            </g>
          ) : (
            <g>
              <Shadow x={fx - 260} y={CY} w={220} h={26} />
              <Rhea t={t} x={fx - 260} y={CY - (slide > 0 && slide < 1 ? Math.abs(Math.sin(t * 11)) * 16 : 0)} h={RHH} mood={slide < 1 ? 'sly' : 'happy2'} lx={0.9} ly={0.8} />
            </g>
          )}
          {t > half - 0.3 && (
            <g opacity={pr(t, half - 0.3, half)}>
              <path d={`M${fx} ${CY + 26}H${LX}`} stroke={NAVY} strokeWidth={4} />
              <path d={`M${fx} ${CY + 14}v24M${LX} ${CY + 14}v24`} stroke={NAVY} strokeWidth={4} strokeLinecap="round" />
            </g>
          )}
        </Layer>
      </Court>
      <Card t={t} a={lever} b={plank - 0.2} x={960} y={190} s={84} c="#fff2c4">
        LEVER
      </Card>
      <Card t={t} a={fulc} b={motiW - 0.4} x={proj(v, fx, 0)[0]} y={proj(v, 0, CY - 120)[1] - 60} s={60} c="#fff2c4">
        FULCRUM
      </Card>
      <Card t={t} a={half} x={proj(v, (fx + LX) / 2, 0)[0]} y={proj(v, 0, CY + 30)[1] + 60} s={48} c="#d8fbf6">
        0.5 m
      </Card>
    </g>
  );
};

/* ---------------------------------------------------------------- out on the terrace, where Rhea's end of the long plank is */
// 1 m = 90 px here. The pivot is far to the right; Rhea's end of the 30 m plank swings down to the left.
const GT = 1000,
  PPT = 90,
  PIV: P2 = [3108, GT - HF * PPT];
const endT = (sth: number): P2 => {
  const c = Math.sqrt(1 - sth * sth);
  return [PIV[0] - 30 * PPT * c, PIV[1] - 30 * PPT * sth];
};
const S0TH = (7.9 - HF) / 30, // sin of the plank's angle when Moti sits: her end is 7.9 m up
  S1TH = (1.9 - HF) / 30; // after: her end is 1.9 m up and Moti 10 cm up
const Terrace: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Roll id="wide" x={v.cx - 960} v={v} d={1} />
    <Layer v={v} d={0.2}>
      <Birds t={t} y={200} n={4} s={0.9} dir={-1} />
    </Layer>
    {children}
    <Petals t={t} n={10} seed={7} o={0.85} />
    <Motes t={t} n={26} c="#fff6d0" r={3.5} o={0.55} />
  </g>
);
const TerraceLever: React.FC<{t: number; sth: number}> = ({sth}) => {
  const e = endT(sth),
    c = Math.sqrt(1 - sth * sth),
    n: P2 = [sth * 9 * 0.5, -c * 9 * 0.5];
  return (
    <g>
      <Shadow x={e[0] + 900} y={GT + 2} w={1800} h={20} o={0.5} />
      <Plank a={[e[0] - 10 * c + n[0], e[1] - 10 * sth + n[1]]} b={[PIV[0] + n[0], PIV[1] + n[1]]} th={9} />
    </g>
  );
};

/* 9  Now, the rule. ... That is thirty metres. */
const S9: React.FC<T> = ({t}) => {
  const rule = wd(9, 'rule'),
    load = wd(9, 'Load'),
    equals = wd(9, 'equals'),
    effort = wd(9, 'effort'),
    motiW = wd(9, 'Moti'),
    sixty = wd(9, 'sixty'),
    heavier = wd(9, 'heavier'),
    stand = wd(9, 'stand'),
    out = wd(9, 'out'),
    thirty = wd(9, 'thirty');
  const th = restTh(0.5),
    LEN = 2.6;
  const terr = t > stand + 0.15;
  const v = cvv(
    fly(t, [
      [L(9) - 0.3, 760, CY - 40, 3.2],
      [rule, 700, 700, 1.4],
      [load, 760, 640, 1.2],
      [effort + 0.6, 640, 640, 1.2],
      [motiW - 0.2, 900, 600, 1.12],
      [heavier + 0.4, 820, 610, 1.1],
      [stand - 0.3, 600, 760, 1.4],
      [stand + 0.15, 380, 760, 1.5],
    ]),
  );
  const tv = fly(t, [[stand + 0.15, 2500, 820, 1.4], [out + 0.3, 1500, 760, 1.4], [thirty - 0.1, 700, 700, 1.25], [LE(9) + 0.6, 760, 590, 1.04]]);
  const tapeP = pr(t, stand - 0.4, thirty + 0.2, (x) => x);
  const rx = mix(2400, 520, pr(t, stand + 0.15, thirty, (x) => mix(x, x * x * (3 - 2 * x), 0.4)));
  const crowd = popIn(t, sixty, 0.3) * (1 - pr(t, stand - 0.6, stand - 0.3));
  return (
    <g>
      <Paint />
      {!terr && (
        <Court t={t} v={v}>
          <Layer v={v}>
            <Floor y={CY - 30} o={floorO(v)} />
            <Shadow x={MX + 30} y={CY} w={1000} h={70} />
            <CourtLever t={t} fx={FX} th={th} back={LEN - 0.5} />
            {/* the tape starts at the fulcrum and runs out to the left */}
            {t > stand - 0.4 && <TapeL x0={FX} y={CY + 40} ppm={PPC} p={tapeP} />}
            {t > load - 0.1 && t < stand && (
              <g opacity={1 - pr(t, stand - 0.4, stand)}>
                <path d={`M${FX} ${CY + 30}H${LX}`} stroke="#ff6a3d" strokeWidth={10} strokeLinecap="round" opacity={pr(t, load + 0.5, load + 0.8)} />
                {t > effort - 0.1 && <FArrow a={[FX - 2.1 * PPC, CY - 330]} b={[FX - 2.1 * PPC, CY - 232]} w={28} c="#2fd1c4" p={popIn(t, effort - 0.1)} />}
                {t > effort + 0.5 && <path d={`M${FX - 2.1 * PPC} ${CY + 30}H${FX}`} stroke="#2fd1c4" strokeWidth={10} strokeLinecap="round" />}
              </g>
            )}
            <Phone t={t} x={PHONE[0]} y={PHONE[1]} s={80} ring={0.4} calls={9} a={8} />
            <Moti t={t} x={MX} y={CY} h={MH} flower={1} sq={crowd > 0 ? 0.05 : 0} />
            {t > load - 0.1 && t < stand && <FArrow a={[LX, CY - 330]} b={[LX, CY - 120]} w={46} c="#ff6a3d" p={popIn(t, load - 0.1)} o={1 - pr(t, stand - 0.4, stand)} />}
            {/* sixty Rheas weigh as much as one Moti */}
            {crowd > 0 &&
              [...Array(60)].map((_, i) => {
                const r = 5 - Math.floor(i / 10),
                  c = i % 10,
                  sc2 = (1 - r * 0.09) * 0.62;
                return <Rhea key={i} t={t + i * 0.37} x={-20 + c * 74 + (r % 2) * 30} y={CY - r * 30 - (1 - crowd) * 60} h={RHH * sc2} o={crowd} mood={i % 7 === 3 ? 'happy' : 'happy2'} lx={0.8} seed={rnd(i)} />;
              })}
            {!terr && t > stand - 0.3 && (
              <g>
                <Shadow x={mix(FX - 300, -300, pr(t, stand - 0.3, stand + 0.15))} y={CY} w={220} h={26} />
                <Rhea t={t} x={mix(FX - 300, -300, pr(t, stand - 0.3, stand + 0.15, ei))} y={CY - Math.abs(Math.sin(t * 12)) * 26} h={RHH} mood="happy2" lx={-0.9} />
              </g>
            )}
          </Layer>
        </Court>
      )}
      {terr && (
        <Terrace t={t} v={tv}>
          <Layer v={tv}>
            <Floor y={GT - 30} c="#f1e6d2" c2="#e2cfb0" id="flt" fade={40} o={0} />
            <TapeL x0={PIV[0]} y={GT + 30} ppm={PPT} p={pr(t, stand - 0.4, thirty + 0.2, (x) => x)} s={0.7} />
            <Shadow x={rx} y={GT} w={110} h={16} />
            <Rhea t={t} x={rx} y={GT - (t < thirty ? Math.abs(Math.sin(t * 12)) * 18 : 0)} h={RPT} mood={t > thirty ? 'laugh' : 'happy2'} lx={-0.9} />
          </Layer>
          <Streaks t={t} n={18} o={0.5 * (1 - pr(t, stand + 0.2, stand + 1.2))} />
        </Terrace>
      )}
      <Card t={t} a={load} b={stand - 0.3} x={560} y={190} s={52} c="#ffe1d6" r={-2}>
        LOAD × DISTANCE
      </Card>
      <Card t={t} a={equals} b={stand - 0.3} x={960} y={190} s={64} c="#fffaf0" r={0}>
        =
      </Card>
      <Card t={t} a={effort} b={stand - 0.3} x={1360} y={190} s={52} c="#d8fbf6" r={2}>
        EFFORT × DISTANCE
      </Card>
      <Card t={t} a={sixty} b={stand - 0.4} x={560} y={400} s={70} c="#fff2c4">
        60 ×
      </Card>
      <Card t={t} a={thirty} x={960} y={190} s={100} c="#fff2c4">
        30 m
      </Card>
      <Card t={t} a={thirty + 0.5} x={960} y={330} s={44} c="#fffaf0" r={1}>
        3,000 × 0.5 = 50 × 30
      </Card>
    </g>
  );
};
const RPT = 1.6 * PPT; // Rhea's height on the terrace
/** a tape measure that runs out to the left from x0 */
const TapeL: React.FC<{x0: number; y: number; ppm: number; p: number; s?: number}> = ({x0, y, ppm, p, s = 1}) => {
  const X = x0 - 30 * ppm * p,
    marks = [1, 2, 3, 5, 10, 15, 20, 25, 30];
  return (
    <g>
      <rect x={X} y={y - 22 * s} width={x0 - X} height={44 * s} rx={10 * s} fill="#ffd84a" stroke={INK} strokeWidth={4} />
      {[...Array(Math.floor(30 * p * 2))].map((_, i) => (
        <path key={i} d={`M${x0 - (i + 1) * 0.5 * ppm} ${y - 22 * s}v${(i % 2 ? 10 : 18) * s}`} stroke={INK} strokeWidth={3} />
      ))}
      {marks
        .filter((m) => m <= 30 * p + 0.01)
        .map((m) => (
          <text key={m} x={x0 - m * ppm} y={y + 14 * s} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30 * s} fill={INK}>
            {m + ' m'}
          </text>
        ))}
      <circle cx={X} cy={y} r={28 * s} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/* 10  She borrows the longest plank in the palace. ... Real planks do both. */
const Kite: React.FC<{t: number; x: number; y: number; s?: number; c?: string; c2?: string; seed?: number}> = ({t, x, y, s = 1, c = '#ff9a1a', c2 = '#f2668b', seed = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.3, seed) * 6}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d={`M0 72Q${-30 + sn(t, 1.1, seed) * 20} 120 ${-10 + sn(t, 0.9, seed) * 26} 170`} fill="none" stroke={c2} strokeWidth={6} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${-12 + sn(t, 0.9, seed + i * 0.2) * 18} ${100 + i * 26}l14 -6l-2 14z`} fill={c2} strokeWidth={2} />
    ))}
    <path d="M0 -80L56 0L0 72L-56 0Z" fill={c} />
    <path d="M0 -80L56 0L0 0Z" fill="#fff" opacity=".35" stroke="none" />
    <path d="M0 -80V72M-56 0H56" strokeWidth={3} />
  </g>
);
const S10: React.FC<T> = ({t}) => {
  const borrows = wd(10, 'borrows'),
    palace = wd(10, 'palace'),
    story = wd(10, 'storybook'),
    nothing = wd(10, 'nothing'),
    never = wd(10, 'never'),
    bends = wd(10, 'bends'),
    real = wd(10, 'Real'),
    both = wd(10, 'both');
  const B = t > story - 0.45;
  const v = cvv(fly(t, [[L(10) - 0.3, 800, 600, 1.15], [palace, 1100, 580, 1.15], [story - 0.45, 1200, 580, 1.12]]));
  const sv = cvv(fly(t, [[story - 0.45, 960, 520, 1.12], [never, 940, 560, 1.18], [real - 0.2, 960, 620, 1.12], [LE(10) + 0.6, 960, 640, 1.08]]));
  const walk = pr(t, L(10) - 0.4, palace + 0.6, (x) => x),
    rx = mix(-260, 2150, walk),
    RHU = 520,
    k = RHU / 1300,
    fy = 1030 - (1383 - 40) * k - Math.abs(Math.sin(t * 9)) * 14;
  // the storybook plank in the sky, held up by two kites
  const py = 560 + sn(t, 2.6) * 10;
  const land = pr(t, never - 0.3, never + 0.1, ei),
    hopP = t > never + 0.1 ? Math.abs(Math.sin((t - never - 0.1) * 6)) * 60 * (1 - pr(t, bends + 0.4, real)) : 0;
  const sag = pr(t, real, both, eo) * 150,
    snap = t > both + 0.15,
    fall = t > both + 0.15 ? (t - both - 0.15) ** 2 * 1800 : 0;
  const ry2 = 860 + sn(t, 2.2, 0.3) * 8;
  return (
    <g>
      <Paint />
      {!B && (
        <g>
          <Place id="under" v={v} d={1} />
          <Layer v={v}>
            <Shadow x={rx} y={1032} w={220} h={26} />
            <Shadow x={rx + 200} y={1040} w={3400} h={30} o={0.5} />
            <Plank a={[rx - 3200, fy]} b={[rx + 3600, fy]} th={30} />
            <Hanger t={t} x={rx} y={fy} h={RHU} mood="happy2" />
            <Parrot t={t} x={rx + 520} y={fy - 42 - Math.abs(sn(t, 0.6)) * 6} s={0.9} flap={0.15} />
          </Layer>
          <Motes t={t} n={30} c="#fff3c8" r={4} o={0.6} />
        </g>
      )}
      {B && (
        <g>
          <Place id="sky" v={sv} d={1} />
          <Layer v={sv}>
            {/* strings from the plank up to the kites */}
            {[380, 1540].map((x, i) => (
              <path key={i} d={`M${x} ${py - 15}Q${x + 40} ${py - 160} ${x + 80 + sn(t, 3, i) * 20} ${270 + sn(t, 2.3, i * 0.4) * 10}`} stroke="#fff" strokeWidth={4} fill="none" />
            ))}
            <Kite t={t} x={460 + sn(t, 3, 0) * 20} y={200} s={0.9} />
            <Kite t={t} x={1620 + sn(t, 3, 1) * 20} y={200} s={0.9} c="#2fd1c4" c2="#ffd84a" seed={0.4} />
            <Plank a={[320, py]} b={[1600, py]} th={34} glow={pr(t, story, story + 0.3) * (1 - pr(t, nothing + 0.5, never))} />
            {/* the parrot lands in the middle and bounces: the plank stays dead straight */}
            {t > never - 0.4 && <Parrot t={t} x={mix(1900, 960, land)} y={mix(200, py - 50, land) - hopP} s={1} flap={land < 1 || hopP > 5 ? 1 : 0.1} flip />}
            {/* a real plank: it is heavy and it bends */}
            {t > real - 0.3 && (
              <g opacity={pr(t, real - 0.3, real)}>
                {[480, 1440].map((x, i) => (
                  <path key={i} d={`M${x} ${ry2 + (snap ? fall : 0) - 10}L${x + (i ? 60 : -60)} ${ry2 - 220 + sag * 1.2 + (snap ? fall * 0.5 : 0)}`} stroke="#fff" strokeWidth={4} />
                ))}
                <Kite t={t} x={420} y={ry2 - 250 + sag * 1.2 + (snap ? fall * 0.5 : 0)} s={0.6} c="#ff6a3d" c2="#7b4dff" seed={0.7} />
                <Kite t={t} x={1500} y={ry2 - 250 + sag * 1.2 + (snap ? fall * 0.5 : 0)} s={0.6} c="#7b4dff" c2="#ff6a3d" seed={0.9} />
                {!snap ? (
                  <path d={`M480 ${ry2}Q960 ${ry2 + sag * 2} 1440 ${ry2}`} stroke="#7a4a22" strokeWidth={36} fill="none" strokeLinecap="round" />
                ) : (
                  <g>
                    <path d={`M480 ${ry2 + fall}L${930} ${ry2 + 150 + fall * 1.2}`} stroke="#7a4a22" strokeWidth={36} strokeLinecap="round" />
                    <path d={`M990 ${ry2 + 150 + fall * 1.2}L1440 ${ry2 + fall}`} stroke="#7a4a22" strokeWidth={36} strokeLinecap="round" />
                  </g>
                )}
                {!snap && <path d={`M480 ${ry2 - 6}Q960 ${ry2 + sag * 2 - 6} 1440 ${ry2 - 6}`} stroke="#a8743e" strokeWidth={10} fill="none" strokeLinecap="round" />}
              </g>
            )}
          </Layer>
          <Rays x={1700} y={-100} c="#fff6d0" o={0.18} n={10} a={t * 2} />
        </g>
      )}
      <Card t={t} a={story} b={real - 0.3} x={960} y={170} s={70} c="#fff2c4">
        STORYBOOK PLANK
      </Card>
      <Card t={t} a={nothing} b={real - 0.3} x={proj(sv, 700, 0)[0]} y={proj(sv, 0, py + 110)[1]} s={60} c="#fffaf0" r={-3}>
        0 kg
      </Card>
      <Card t={t} a={real} x={960} y={1000} s={50} c="#ffe1d6" r={2}>
        REAL PLANK
      </Card>
    </g>
  );
};

/* ---------------------------------------------------------------- the lift itself: one number drives both ends */
const LIFT0 = wd(11, 'slowly') - 0.1,
  LIFT1 = wd(12, 'Ten') + 0.06;
/** sin of the plank's angle at time t (her end up, Moti down at first) */
const sinTh = (t: number) => mix(S0TH, S1TH, pr(t, LIFT0, LIFT1, (x) => mix(x, x * x * (3 - 2 * x), 0.6)));
/** how far Moti has gone up, in metres */
const upM = (t: number) => HF - 0.5 * sinTh(t);
/** Moti on his end of the long plank, in the courtyard, lifted by u metres */
const LiftedMoti: React.FC<{t: number; u: number; peek?: number; sw?: number}> = ({t, u, peek = 0, sw = 0}) => {
  const up = u * PPC,
    a = (Math.atan2(up, 452) * 180) / Math.PI;
  const sth = HF / 0.5 - (u / 0.5),
    th = Math.asin(cl(sth, -1, 1));
  const [, b] = plankEnds(FX, th, 0, (LX - FX) / PPC + 0.06);
  return (
    <g>
      <Shadow x={MX + 30} y={CY} w={1000} h={70} o={1 - u * 3} />
      {u > 0.002 && <path d={`M${LX - 260} ${CY - 4}H${LX + 330}`} stroke="#fff8c8" strokeWidth={Math.min(up, 30)} strokeLinecap="round" opacity={0.9} />}
      <Fulcrum t={t} x={FX} y={CY - HF * PPC} s={HF * PPC} />
      <Plank a={[FX - 4000 * Math.cos(th), CY - HF * PPC - 4000 * Math.sin(th) - 14]} b={[b[0], b[1]]} th={TH * PPC} />
      <Phone t={t} x={PHONE[0]} y={PHONE[1]} s={80} ring={0.6} calls={9} a={8} />
      <g transform={`rotate(${a} ${MX + 200} ${CY})`}>
        <Moti t={t} x={MX} y={CY - up * 0.9} h={MH} flower={1} peek={peek} look={-0.4} sw={sw} />
      </g>
    </g>
  );
};

/* 11  Then she jumps, and hangs from the far end ... Moti goes up. */
const PILLAR = 380;
const Pillar: React.FC<{x: number; top: number}> = ({x, top}) => (
  <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <rect x={x - 34} y={top} width={68} height={GT - top} fill="url(#pStone)" />
    <rect x={x - 46} y={top - 16} width={92} height={22} rx={6} fill="url(#pStone)" />
    <rect x={x - 48} y={GT - 26} width={96} height={26} rx={6} fill="url(#pStone)" />
    <path d={`M${x - 14} ${top + 16}V${GT - 30}M${x + 12} ${top + 16}V${GT - 30}`} stroke="#c9a891" strokeWidth={3} />
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const jumps = wd(11, 'jumps'),
    hangs = wd(11, 'hangs'),
    weight = wd(11, 'weight'),
    moment = wd(11, 'moment'),
    nothing = wd(11, 'nothing'),
    slowly = wd(11, 'slowly'),
    dignity = wd(11, 'dignity'),
    up = wd(11, 'up');
  const sth = sinTh(t),
    E = endT(sth),
    top = GT - 8.4 * PPT;
  const fly2 = pr(t, jumps - 0.05, jumps + 0.55, (x) => x);
  const jx = mix(PILLAR, E[0], fly2),
    jy = mix(top - 40, E[1], fly2) - Math.sin(fly2 * Math.PI) * 110;
  const hanging = t > jumps + 0.55;
  const swing = hanging ? Math.sin((t - jumps - 0.55) * 3.2) * 14 * Math.exp(-(t - jumps - 0.55) * 0.9) : 0;
  const C = t > slowly - 0.35;
  const tv = fly(t, [[L(11) - 0.3, 520, 420, 1.45], [jumps + 0.6, 520, 400, 1.5], [weight, 560, 420, 1.42], [moment - 0.2, 900, 600, 1.02], [slowly - 0.35, 940, 590, 1.04]]);
  const cv = cvv(fly(t, [[slowly - 0.35, LX - 40, CY - 80, 2.7], [dignity, LX + 60, CY - 160, 2.2], [up, MX - 40, 700, 1.5], [LE(11) + 0.6, MX - 60, 690, 1.45]]));
  const u = upM(t);
  return (
    <g>
      <Paint />
      {!C && (
        <Terrace t={t} v={tv}>
          <Layer v={tv}>
            <TerraceLever t={t} sth={sth} />
            <Pillar x={PILLAR} top={top} />
            {t < jumps - 0.05 && <Rhea t={t} x={PILLAR} y={top - 16 - (t > jumps - 0.4 ? pr(t, jumps - 0.4, jumps - 0.1) * -8 : 0)} h={RPT} mood="happy2" lx={0.8} sq={t > jumps - 0.4 ? 0.4 : 0} />}
            {t >= jumps - 0.05 && <Hanger t={t} x={hanging ? E[0] - 4 : jx} y={hanging ? E[1] + 2 : jy} h={RPT} mood={t > nothing ? 'worry' : 'happy2'} swing={swing} sw={t > moment ? 0.5 : 0} />}
            {t > weight - 0.2 && t < slowly && <FArrow a={[E[0] - 4, E[1] + RPT * 1.25]} b={[E[0] - 4, E[1] + RPT * 1.25 + 70]} w={22} c="#2fd1c4" p={popIn(t, weight - 0.2)} />}
          </Layer>
        </Terrace>
      )}
      {C && (
        <Court t={t} v={cv}>
          <Layer v={cv}>
            <Floor y={CY - 30} o={floorO(cv)} />
            <LiftedMoti t={t} u={u} peek={pr(t, dignity, dignity + 0.3)} />
          </Layer>
        </Court>
      )}
      <Card t={t} a={nothing - 0.1} b={slowly - 0.4} x={960} y={190} s={70} c="#fffaf0">
        . . .
      </Card>
    </g>
  );
};

/* 12  One centimetre. Five. Ten. ... No machine gives you work for free. */
const S12: React.FC<T> = ({t}) => {
  const one = wd(12, 'One'),
    five = wd(12, 'Five'),
    ten = wd(12, 'Ten'),
    look = wd(12, 'look'),
    six = wd(12, 'six'),
    sixty = wd(12, 'Sixty'),
    less = wd(12, 'less'),
    more = wd(12, 'more'),
    three = wd(12, 'Three'),
    inW = wd(12, 'in'),
    three2 = wd(12, 'three', 2),
    out = wd(12, 'out'),
    no = wd(12, 'No'),
    free = wd(12, 'free');
  // the close look at Moti goes up with the counting: 1, then 5, then 10 cm on the ruler
  const u = kf(t, [[L(12) - 0.3, 0.001], [one + 0.1, 0.002], [one + 0.6, 0.01], [five - 0.05, 0.012], [five + 0.3, 0.05], [ten - 0.05, 0.053], [ten + 0.35, 0.1]]),
    sth = sinTh(t),
    E = endT(sth),
    E0 = endT(S0TH);
  const shot = t < look - 0.15 ? 0 : t < sixty - 0.25 ? 1 : t < three - 0.3 ? 2 : 3;
  const cv = cvv(fly(t, [[L(12) - 0.3, LX + 60, CY - 40, 3.2], [ten + 0.2, LX + 70, CY - 50, 3.3]]));
  const tv = fly(t, [[look - 0.15, 1300, 640, 1.25], [look + 0.3, 640, 640, 1.25], [six, 600, 620, 1.22], [sixty - 0.25, 620, 620, 1.2]]);
  const wv = fly(t, [[three - 0.3, 900, 600, 1.08], [LE(12) + 0.6, 930, 590, 1.04]]);
  const cm = t < five ? 1 : t < ten ? 5 : 10;
  const ruler = (
    <g>
      <rect x={LX + 120} y={CY - 13 * 2.77 - 10} width={60} height={13 * 2.77 + 12} rx={6} fill="#fffaf0" stroke={NAVY} strokeWidth={3} />
      {[...Array(13)].map((_, i) => (
        <path key={i} d={`M${LX + 120} ${CY - i * 2.77}h${i % 5 ? 14 : 26}`} stroke={NAVY} strokeWidth={i % 5 ? 1.5 : 2.5} />
      ))}
      {[5, 10].map((n) => (
        <text key={n} x={LX + 152} y={CY - n * 2.77 + 4} fontFamily={fontFamily} fontWeight={800} fontSize={12} fill={NAVY}>
          {n}
        </text>
      ))}
      <path d={`M${LX + 100} ${CY - u * PPC}H${LX + 149}`} stroke="#e8473c" strokeWidth={3} />
    </g>
  );
  const bricksIn = Math.floor(60 * pr(t, three - 0.1, inW + 0.2, (x) => x)),
    bricksOut = Math.floor(60 * pr(t, three2 - 0.1, out + 0.1, (x) => x));
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <Court t={t} v={cv}>
          <Layer v={cv}>
            <Floor y={CY - 30} o={floorO(cv)} />
            <LiftedMoti t={t} u={u} peek={1} />
            {ruler}
          </Layer>
        </Court>
      )}
      {(shot === 1 || shot === 3) && (
        <Terrace t={t} v={shot === 1 ? tv : wv}>
          <Layer v={shot === 1 ? tv : wv}>
            {/* where her end started, and where it is now */}
            <g opacity={0.35}>
              <path d={`M${E0[0]} ${E0[1]}L${E0[0] + 1500} ${E0[1] + 1500 * Math.tan(Math.asin(S0TH))}`} stroke={NAVY} strokeWidth={6} strokeDasharray="14 12" />
            </g>
            <TerraceLever t={t} sth={sth} />
            <Pillar x={PILLAR} top={GT - 8.4 * PPT} />
            {shot === 1 && t > look && (
              <g opacity={pr(t, look, look + 0.4)}>
                <path d={`M${E0[0] + 110} ${E0[1]}V${E[1]}`} stroke={NAVY} strokeWidth={6} />
                <path d={`M${E0[0] + 90} ${E0[1]}h40M${E0[0] + 90} ${E[1]}h40`} stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
              </g>
            )}
            <Hanger t={t} x={E[0] - 4} y={E[1] + 2} h={RPT} mood={shot === 3 ? 'happy' : 'happy2'} />
            {shot === 3 &&
              [...Array(bricksIn)].map((_, i) => <Brick key={i} x={E0[0] + 150} y={E[1] - (i + 1) * ((E[1] - E0[1]) / 60)} w={26} h={(E[1] - E0[1]) / 60} />)}
          </Layer>
          {shot === 1 && <Streaks t={t} n={20} o={0.6 * (1 - pr(t, look - 0.1, look + 0.5))} />}
        </Terrace>
      )}
      {shot === 3 && (
        <g>
          {t > three - 0.2 && <Meter t={t} x={420} y={200} v={bricksIn * 50} s={0.85} tag="IN" />}
          {t > three2 - 0.2 && <Meter t={t} x={1500} y={200} v={bricksOut * 50} s={0.85} tag="OUT · MOTI" />}
          {/* the work travels along the plank to Moti */}
          {t > three2 - 0.2 &&
            [...Array(12)].map((_, i) => {
              const q = (t * 0.9 + i / 12) % 1,
                [x, y] = proj(wv, mix(E[0] + 80, 2100, q), mix(E[1], E[1] + (2100 - E[0]) * Math.tan(Math.asin(sth)), q) - 22);
              return <Brick key={i} x={x - 15} y={y - 8} w={30} h={14} o={Math.sin(q * Math.PI) * pr(t, three2 - 0.2, three2 + 0.2) * (1 - pr(t, no - 0.2, no + 0.2))} />;
            })}
        </g>
      )}
      {shot === 2 && <Split t={t} less={less} more={more} />}
      <Card t={t} a={one} b={look - 0.15} x={proj(cv, LX + 300, 0)[0]} y={proj(cv, 0, CY - 70)[1]} s={74} c="#fff2c4">
        {cm + ' cm'}
      </Card>
      <Card t={t} a={six} b={sixty - 0.3} x={proj(tv, E0[0] + 290, 0)[0]} y={proj(tv, 0, (E0[1] + E[1]) / 2)[1]} s={84} c="#d8fbf6">
        6 m
      </Card>
      {t > no - 0.1 && (
        <g>
          <Card t={t} a={no - 0.1} x={960} y={430} s={110} c="#fff2c4" r={-4}>
            FREE
          </Card>
          <Cross t={t} a={free - 0.15} x={960} y={430} s={110} />
        </g>
      )}
    </g>
  );
};
/** two views side by side: Moti's end and Rhea's end, at the same moment */
const Split: React.FC<{t: number; less: number; more: number}> = ({t, less, more}) => {
  const cvL: View = {cx: LX + 120, cy: CY - 330, z: 1.15, r: 0},
    E = endT(S1TH),
    E0 = endT(S0TH),
    tvR: View = {cx: 560, cy: 600, z: 1.0, r: 0},
    k = pr(t, less - 0.9, less - 0.5, eo);
  return (
    <g>
      <defs>
        <clipPath id="spL">
          <path d="M0 0H1010L910 1080H0Z" />
        </clipPath>
        <clipPath id="spR">
          <path d="M1010 0H1920V1080H910Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#spL)">
        <g transform="translate(-380 0)">
          <Court t={t} v={cvL}>
            <Layer v={cvL}>
              <LiftedMoti t={t} u={0.1} peek={1} />
              <FArrow a={[LX - 60, CY - 40]} b={[LX - 60, CY - 560]} w={56} c="#ff6a3d" p={k} />
              <path d={`M${LX - 150} ${CY}v${-0.1 * PPC}`} stroke="#2fd1c4" strokeWidth={14} strokeLinecap="round" opacity={k} />
            </Layer>
          </Court>
        </g>
      </g>
      <g clipPath="url(#spR)">
        <g transform="translate(560 0)">
          <Terrace t={t} v={tvR}>
            <Layer v={tvR}>
              <TerraceLever t={t} sth={S1TH} />
              <Pillar x={PILLAR} top={GT - 8.4 * PPT} />
              <Hanger t={t} x={E[0] - 4} y={E[1] + 2} h={RPT} mood="happy" />
              <FArrow a={[E[0] - 4, E[1] - 10]} b={[E[0] - 4, E[1] - 80]} w={22} c="#ff6a3d" p={k} />
              <path d={`M${E[0] + 100} ${E0[1]}V${E[1]}`} stroke="#2fd1c4" strokeWidth={14} strokeLinecap="round" opacity={k} />
            </Layer>
          </Terrace>
        </g>
      </g>
      <path d="M1010 0L910 1080" stroke="#fffaf0" strokeWidth={16} />
      <path d="M1010 0L910 1080" stroke={NAVY} strokeWidth={4} />
      <Card t={t} a={less} x={1400} y={170} s={56} c="#ffe1d6" r={-2}>
        force ÷ 60
      </Card>
      <Card t={t} a={more} x={1450} y={300} s={56} c="#d8fbf6" r={2}>
        distance × 60
      </Card>
    </g>
  );
};

/* 13  That number, sixty, is called the mechanical advantage. ... the seesaw in the park. */
const Glint: React.FC<{t: number; x: number; y: number; on: number}> = ({t, x, y, on}) =>
  on > 0 ? (
    <g stroke="none">
      <Glow x={x} y={y} r={70 + 10 * sn(t, 0.5)} c="#fff19a" o={on} />
    </g>
  ) : null;
const Scissors: React.FC<{t: number; x: number; y: number; open: number; on: number}> = ({t, x, y, open, on}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {[1, -1].map((d) => (
      <g key={d} transform={`rotate(${d * open * 18})`}>
        <path d={`M0 0L190 ${d * -8}L196 ${d * 4}L0 ${d * 14}Z`} fill="url(#pSteel)" />
        <path d={`M0 0L-80 ${d * 30}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <ellipse cx={-120} cy={d * 44} rx={44} ry={30} fill="none" stroke={d > 0 ? '#e8473c' : '#2fd1c4'} strokeWidth={16} />
      </g>
    ))}
    <Glint t={t} x={0} y={0} on={on} />
    <circle r={12} fill="url(#pGold)" />
  </g>
);
const Opener: React.FC<{t: number; x: number; y: number; pop: number; on: number}> = ({t, x, y, pop, on}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-50} y={-10} width={100} height={210} rx={30} fill="#5fd06a" />
    <rect x={-30} y={-60} width={60} height={60} rx={10} fill="#7fe38a" />
    <rect x={-34} y={-10} width={16} height={190} rx={8} fill="#fff" opacity=".3" stroke="none" />
    <g transform={`translate(0 ${-66 - pop * 80}) rotate(${pop * 40})`}>
      <rect x={-36} y={-12} width={72} height={20} rx={5} fill="url(#pGold)" />
    </g>
    <g transform={`translate(-30 -66) rotate(${-14 - pop * 14})`}>
      <rect x={0} y={-14} width={220} height={28} rx={14} fill="url(#pSteel)" />
    </g>
    <Glint t={t} x={0} y={-74} on={on} />
    <circle cx={0} cy={-74} r={8} fill="url(#pGold)" />
  </g>
);
const Barrow: React.FC<{t: number; x: number; y: number; on: number; roll: number}> = ({t, x, y, on, roll}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-60 -60L-200 -110" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M-120 -150H120L80 -60H-80Z" fill="url(#pTeal)" />
    {[0, 1, 2, 3, 4].map((i) => (
      <Marigold key={i} x={-90 + i * 45} y={-160 - (i % 2) * 14} r={24} t={t} />
    ))}
    <path d="M-60 -60L-40 0M60 -60L120 -40" stroke={INK} strokeWidth={10} />
    <g transform={`translate(120 -40) rotate(${roll * 300})`}>
      <circle r={40} fill="#3a3a52" />
      <circle r={22} fill="url(#pSteel)" />
      <path d="M0 -22V22M-22 0H22" strokeWidth={4} />
    </g>
    <Glint t={t} x={120} y={-40} on={on} />
  </g>
);
const Mouse: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <path d={`M-30 -10Q-70 ${-20 + sn(t, 1) * 10} -90 -40`} fill="none" strokeWidth={4} />
    <ellipse cx={0} cy={-22} rx={34} ry={22} fill="#c9c3d6" />
    <circle cx={30} cy={-36} r={16} fill="#c9c3d6" />
    <circle cx={22} cy={-54} r={12} fill="#ffc0cf" />
    <circle cx={36} cy={-38} r={3.5} fill={INK} />
    <circle cx={46} cy={-32} r={4} fill="#f2668b" />
  </g>
);
const S13: React.FC<T> = ({t}) => {
  const sixty = wd(13, 'sixty'),
    mech = wd(13, 'mechanical'),
    tells = wd(13, 'tells'),
    mult = wd(13, 'multiplied'),
    sciss = wd(13, 'Scissors'),
    bottle = wd(13, 'bottle'),
    wheel = wd(13, 'wheelbarrows'),
    seesaw = wd(13, 'seesaw'),
    park = wd(13, 'park');
  const v = cvv(
    fly(t, [
      [L(13) - 0.3, 960, 520, 1.1],
      [mech + 0.5, 960, 520, 1.12],
      [tells, 960, 560, 1.08],
      [mult + 0.4, 960, 560, 1.08],
      [sciss - 0.3, 560, 760, 1.5],
      [bottle - 0.1, 760, 760, 1.5],
      [wheel - 0.1, 1080, 760, 1.5],
      [seesaw - 0.3, 1700, 800, 1.25],
      [LE(13) + 0.6, 1720, 800, 1.22],
    ]),
  );
  const A = t < sciss - 0.3;
  const drop = popIn(t, sixty - 0.05, 0.5);
  const grow = pr(t, tells + 0.3, mult + 0.2, eo);
  const see = pr(t, seesaw, seesaw + 0.8, back);
  const sa = -6 + 10 * see; // the seesaw tips: Moti's end goes up
  return (
    <g>
      <Paint />
      <Place id="park" v={v} d={1}>
        <Petals t={t} n={8} seed={9} />
      </Place>
      <Layer v={v}>
        {A && (
          <g>
            <g transform={`translate(960 ${mix(-300, 380, drop)}) rotate(${sn(t, 2.4) * 4})`}>
              <path d="M-60 -200L-20 -60H20L60 -200" fill="#e8473c" stroke={INK} strokeWidth={5} />
              <path d="M-30 -200L0 -60L30 -200" fill="#2f6fd1" stroke={INK} strokeWidth={4} />
              <BigCoin x={0} y={60} r={150} label="60" />
            </g>
            {t > tells && (
              <g opacity={pr(t, tells, tells + 0.3)}>
                <FArrow a={[300, 840]} b={[300 + 60 * mix(1, 1, grow), 840]} w={24} c="#2fd1c4" />
                <path d={`M${420} 840H${520}`} stroke={NAVY} strokeWidth={6} strokeDasharray="8 10" />
                <FArrow a={[560, 840]} b={[560 + 1000 * grow + 20, 840]} w={24 + 36 * grow} c="#ff6a3d" />
              </g>
            )}
          </g>
        )}
        {!A && (
          <g>
            <Shadow x={330} y={1000} w={420} h={30} />
            <Scissors t={t} x={330} y={880} open={Math.abs(Math.sin((t - sciss) * 5)) * (t > sciss ? 1 : 0.3)} on={pr(t, sciss, sciss + 0.2)} />
            {t > sciss + 0.2 && <Marigold x={550} y={880 + (t - sciss - 0.2) ** 2 * 900} r={24} t={t} />}
            <Shadow x={760} y={1000} w={200} h={26} />
            <Opener t={t} x={760} y={800} pop={pr(t, openerAt(t, bottle), openerAt(t, bottle) + 0.25, back)} on={pr(t, bottle, bottle + 0.2)} />
            <Shadow x={1110} y={1000} w={440} h={30} />
            <Barrow t={t} x={1110 + pr(t, wheel, wheel + 1.2) * 40} y={1000} on={pr(t, wheel, wheel + 0.2)} roll={pr(t, wheel, wheel + 1.2)} />
            {/* the seesaw: Moti on the short end, a mouse very far out on the long end */}
            <g transform={`translate(1560 ${960}) rotate(${sa})`}>
              <Plank a={[-160, -20]} b={[440, -20]} th={30} />
              <Moti t={t} pose="up" x={-90} y={-36} h={230} />
              <Mouse t={t} x={360} y={-36} s={1.2} />
            </g>
            <Fulcrum t={t} x={1560} y={948} s={54} glow={pr(t, seesaw, seesaw + 0.3)} />
          </g>
        )}
      </Layer>
      <Card t={t} a={mech} b={sciss - 0.4} x={960} y={690} s={66} c="#fff2c4">
        MECHANICAL ADVANTAGE
      </Card>
      <Card t={t} a={mech + 0.6} b={tells} x={960} y={850} s={44} c="#fffaf0" r={1}>
        3,000 kg ÷ 50 kg = 60
      </Card>
      <Card t={t} a={mult - 0.2} b={sciss - 0.4} x={proj(v, 1200, 0)[0]} y={proj(v, 0, 950)[1]} s={60} c="#ffe1d6">
        × 60
      </Card>
    </g>
  );
};
const openerAt = (_t: number, b: number) => b + 0.25;

/* 14  A friend grabs the phone. ... I just gave someone a lift. */
const S14: React.FC<T> = ({t}) => {
  const friend = wd(14, 'friend'),
    phone = wd(14, 'phone'),
    down = wd(14, 'down'),
    hello = wd(14, 'Hello'),
    why = wd(14, 'Why'),
    what = wd(14, 'What'),
    nothing = wd(14, 'Nothing'),
    gave = wd(14, 'gave'),
    lift = wd(14, 'lift');
  const shot = t < down - 0.45 ? 0 : t < hello - 0.35 ? 1 : t < nothing - 0.2 ? 2 : 3;
  const grab = phone - 0.3;
  const pq = pr(t, friend - 0.3, grab, eio),
    pq2 = pr(t, grab, down - 0.45, ei);
  const [px0, py0] = [PHONE[0] - 300, PHONE[1] - 520];
  const parX = t < grab ? mix(px0 - 700, PHONE[0] + 40, pq) : mix(PHONE[0] + 40, PHONE[0] - 900, pq2),
    parY = t < grab ? mix(py0, PHONE[1] - 20, pq) : mix(PHONE[1] - 20, PHONE[1] - 700, pq2);
  const cv0 = cvv(fly(t, [[L(14) - 0.3, LX - 120, CY - 140, 2.0], [grab, LX - 60, CY - 80, 2.3], [down - 0.45, LX - 300, CY - 200, 1.8]]));
  const thud = down - 0.05;
  const cv1 = knock(cvv(fly(t, [[down - 0.45, 900, 620, 1.2], [hello - 0.35, 960, 600, 1.15]])), t, thud, 30, 0.7);
  const fall = 0.1 * (1 - pr(t, down - 0.4, thud, ei));
  const tv = fly(t, [[hello - 0.35, 760, 760, 1.4], [why, 780, 770, 1.5], [what, 760, 760, 1.45], [nothing - 0.2, 740, 760, 1.4]]);
  const fv = cvv(fly(t, [[nothing - 0.2, 760, 640, 1.35], [gave, 900, 600, 1.2], [LE(14) + 1, 960, 560, 1.06], [LE(14) + 6.5, 960, 540, 1.02]]));
  const E = endT(S1TH);
  const pant = Math.abs(sn(t, 0.55));
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <Court t={t} v={cv0}>
          <Layer v={cv0}>
            <Floor y={CY - 30} o={floorO(cv0)} />
            <LiftedMotiNoPhone t={t} u={0.1} hasPhone={t < grab} />
            <Parrot t={t} x={parX} y={parY} s={1.6} carry={t > grab} a={t < grab ? 20 : -20} />
          </Layer>
        </Court>
      )}
      {shot === 1 && (
        <Court t={t} v={cv1}>
          <Layer v={cv1}>
            <LiftedMotiNoPhone t={t} u={fall} hasPhone={false} />
            <Dust t={t} a={thud} x={LX} y={CY} w={520} n={14} />
            <Dust t={t} a={thud} x={MX + 300} y={CY} w={420} n={10} seed={3} />
          </Layer>
          <Birds t={t + 40} y={150} n={6} s={1.2} dir={-1} />
        </Court>
      )}
      {shot === 2 && (
        <Terrace t={t} v={tv}>
          <Layer v={tv}>
            <TerraceLever t={t} sth={S0TH} />
            <Pillar x={PILLAR} top={GT - 8.4 * PPT} />
            <Shadow x={700} y={1070} w={260} h={30} />
            <Rhea t={t} pose="phone" x={700} y={1070} h={330} mood={t > what ? 'sly' : t > why ? 'worry' : 'happy2'} lx={t > what ? 0.9 : 0} ly={0} sw={1} sq={pant * 0.25} />
            {/* puffing */}
            {[0, 1].map((i) => {
              const q = (t * 1.6 + i * 0.5) % 1;
              return <circle key={i} cx={780 + q * 60} cy={1070 - 330 * 0.82 - q * 24} r={8 + q * 14} fill="#fff" opacity={0.7 * (1 - q)} />;
            })}
            <Parrot t={t} x={560} y={1070 - 330 * 1.0 + Math.abs(sn(t, 0.7)) * 4} s={0.6} flap={0.1} flip />
          </Layer>
        </Terrace>
      )}
      {shot === 3 && (
        <Court t={t} v={fv}>
          <Layer v={fv}>
            <Shadow x={MX + 30} y={CY} w={1000} h={70} />
            <Moti t={t} pose="up" x={MX + 40} y={CY} h={MH} peek={pr(t, nothing, nothing + 0.3) * (1 - pr(t, LE(14) + 0.6, LE(14) + 0.75))} look={0} wink={pr(t, LE(14) + 0.7, LE(14) + 0.85)} />
            <Parrot t={t} x={mAt('up', MX + 40, CY, MH, 900, 150)[0]} y={mAt('up', MX + 40, CY, MH, 900, 150)[1] - Math.abs(sn(t, 0.8)) * 6} s={0.8} flap={t > lift ? 0.6 : 0.1} flip />
            <Shadow x={480} y={CY} w={220} h={26} />
            <Rhea t={t} pose="phone" x={480} y={CY} h={RHH} mood={t > gave ? 'laugh' : 'sly'} lx={0.8} />
          </Layer>
          <Confetti t={t} a={lift + 0.1} x={960} y={300} n={70} v={1400} life={3.5} />
          <Petals t={t} n={18} seed={11} />
        </Court>
      )}
      {shot === 2 && (
        <g transform={`translate(${proj(tv, 790, 0)[0]} ${proj(tv, 0, 1070 - 330 * 1.02)[1]}) scale(${popIn(t, hello + 0.6)})`}>
          {/* Maa on the line: a speech bubble with a phone face */}
          <path d="M20 -40Q20 -130 140 -130H300Q400 -130 400 -40Q400 40 300 40H120L60 80L80 36Q20 20 20 -40Z" fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
          <text x={210} y={-12} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={72} fill={NAVY}>
            {t > what ? '?!' : '?'}
          </text>
        </g>
      )}
      <Recap
        t={t}
        a={LE(14) + 1.4}
        rows={['Work = force × distance, in joules.', 'A machine trades force for distance.', 'Load × its distance = effort × its distance.', 'Mechanical advantage = load ÷ effort.', 'No machine gives you free work.']}
      />
    </g>
  );
};
/** the lifted Moti, with or without the phone still under him */
const LiftedMotiNoPhone: React.FC<{t: number; u: number; hasPhone: boolean}> = ({t, u, hasPhone}) => {
  const up = u * PPC,
    a = (Math.atan2(up, 452) * 180) / Math.PI,
    th = Math.asin(cl(HF / 0.5 - u / 0.5, -1, 1));
  const [, b] = plankEnds(FX, th, 0, (LX - FX) / PPC + 0.06);
  return (
    <g>
      <Shadow x={MX + 30} y={CY} w={1000} h={70} o={1 - u * 3} />
      {u > 0.002 && <path d={`M${LX - 260} ${CY - 4}H${LX + 330}`} stroke="#fff8c8" strokeWidth={Math.min(up, 30)} strokeLinecap="round" opacity={0.9} />}
      <Fulcrum t={t} x={FX} y={CY - HF * PPC} s={HF * PPC} />
      <Plank a={[FX - 4000 * Math.cos(th), CY - HF * PPC - 4000 * Math.sin(th) - 14]} b={[b[0], b[1]]} th={TH * PPC} />
      {hasPhone && <Phone t={t} x={PHONE[0]} y={PHONE[1]} s={80} ring={1} calls={9} a={8} />}
      <g transform={`rotate(${a} ${MX + 200} ${CY})`}>
        <Moti t={t} x={MX} y={CY - up * 0.9} h={MH} flower={1} peek={1} look={-0.8} />
      </g>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffe3ef', 960, 540]},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#ffc93a', 960, 540]},
  {C: S4, k: 'zoom'},
  {C: S5, from: ['#ffe3ef', 1500, 300]},
  {C: S6, from: ['#fff2c4', 960, 540]},
  {C: S7, from: ['#9cf07a', 960, 540]},
  {C: S8, from: ['#ffd9a0', 960, 800]},
  {C: S9, k: 'zoom'},
  {C: S10, from: ['#ffd9a0', 960, 540]},
  {C: S11, from: ['#bfe6f5', 960, 300]},
  {C: S12, k: 'cut'},
  {C: S13, from: ['#ffc93a', 960, 400]},
  {C: S14, from: ['#9cf07a', 960, 540]},
];
