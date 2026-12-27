// "Why Has This Iron Pillar Not Rusted Away?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Glow, Inset, L, LE, Layer, Motes, Place, Point, Poof, Pop, Rain, Rays, Recap, Roll, Shimmer, Spark, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Atom, Bird, Biscuit, Boat, Brush, Card, Crown, Drop, Earth, GOLD, GW, Gate, HANDS, INK, LunchBox, Magnifier, Moon, NAVY, Oxy, Paint, Pillar, RUST, SAPPHIRE, SPOT, Space, Stool, Sun, Tablet, TeaCup, WeightTag, Who, hand, lin, popIn} from './cast';

type T = {t: number};

/* ---- where things stand in the paintings (positions from work/check/place_*.jpg) ---- */
const GX = 203, // the gate's left hinge in the drive painting
  GY = 1040;
const PX = 880, // the pillar in the Qutb courtyard
  PY = 820,
  PH = 800;

/** horizontal speed lines for a whip pan */
const Whip: React.FC<{t: number; a: number; d?: number}> = ({t, a, d = 0.5}) => {
  const p = (t - a) / d;
  if (p < -1 || p > 1) return null;
  const o = 1 - Math.abs(p);
  return (
    <g opacity={o}>
      <rect width={1920} height={1080} fill="#fff8ea" opacity={o * 0.35} />
      {[...Array(22)].map((_, i) => (
        <rect key={i} x={((rnd(i) * 2400 - p * 3000) % 2400) - 200} y={rnd(i * 3) * 1080} width={300 + rnd(i * 5) * 500} height={6 + rnd(i * 7) * 10} rx={6} fill="#fff" opacity={0.7} />
      ))}
    </g>
  );
};
/** a round close-up of the gate around its orange spot; drop = 0..1 a water drop sliding down past it */
const SpotView: React.FC<{t: number; a: number; b?: number; x: number; y: number; r: number; drop?: number; rust?: number; id: string}> = ({t, a, b, x, y, r, drop = -1, rust = 0, id}) => {
  const K = r / 70;
  return (
    <Inset t={t} a={a} b={b} x={x} y={y} r={r} id={id} bg="#cfe9f5">
      <rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#e8d8c0" />
      <Gate t={t} x={-SPOT[0] * K} y={-SPOT[1] * K} s={K} spot={1} rust={rust} />
      {drop >= 0 && drop <= 1 && <Drop t={t} x={0} y={mix(-r * 1.3, r * 1.3, drop)} r={r * 0.17} mood={drop > 0.45 ? 'sly' : 'calm'} lx={-0.6} />}
    </Inset>
  );
};

/* 0  Mrs Kapoor's new gate cost more than her car ... it grew a small orange spot. */
const Car: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={250} ry={18} fill="#2a1a10" opacity={0.3} stroke="none" />
    <path d="M-230 -30Q-236 -96 -170 -104L-110 -110Q-60 -176 30 -176Q110 -176 160 -112L210 -100Q244 -90 240 -30Z" fill={SAPPHIRE} />
    <path d="M-92 -112Q-50 -160 20 -160Q80 -160 120 -112Z" fill="#cfe9f5" />
    <path d="M10 -160V-112" strokeWidth={8} />
    <path d="M-200 -86H220" stroke="#8fb2ff" strokeWidth={6} opacity={0.6} />
    {[-140, 150].map((q) => (
      <g key={q}>
        <circle cx={q} cy={-26} r={44} fill="#22262e" />
        <circle cx={q} cy={-26} r={20} fill="url(#pSteel)" />
      </g>
    ))}
    <rect x={200} y={-80} width={36} height={18} rx={8} fill="#fff6c0" />
  </g>
);
const S0: React.FC<T> = ({t}) => {
  const gate = wd(0, 'gate'),
    more = wd(0, 'more'),
    car = wd(0, 'car'),
    black = wd(0, 'Black'),
    gold = wd(0, 'gold'),
    grand = wd(0, 'grand'),
    tue = wd(0, 'Tuesday'),
    night = wd(0, 'night'),
    grew = wd(0, 'grew'),
    spot = wd(0, 'spot');
  const v = fly(t, [[0, 980, 600, 1.03], [car, 1000, 600, 1.05], [black, 780, 520, 1.25], [grand, 760, 500, 1.32], [tue, 820, 560, 1.12], [grew, 800, 600, 1.2], [spot, 795, 610, 1.5], [LE(0) + 0.6, 795, 610, 1.56]]);
  const dark = pr(t, tue - 0.2, night, eio) * (1 - pr(t, grew - 0.5, grew + 0.1, eio)),
    roll = pr(t, more - 0.2, car + 0.1, eo),
    shine = pr(t, black - 0.1, grand + 0.4, lin),
    angry = t > spot + 0.2;
  const [sx, sy] = proj(v, GX + SPOT[0], GY + SPOT[1]);
  return (
    <g>
      <Paint />
      <Place id="drive" v={v} d={1}>
        <Glow x={122} y={250} r={120} c="#ffe9a0" o={dark} />
        <Glow x={1157} y={250} r={120} c="#ffe9a0" o={dark} />
        <Car x={1640} y={1075} s={0.95} />
        <Gate t={t} x={GX} y={GY} spot={popIn(t, spot - 0.15, 0.5)} shine={shine > 0 && shine < 1 ? shine : -1} />
        {/* the bill hangs from the gate and unrolls to the ground */}
        <g transform={`translate(${GX + 230} ${GY - 770}) rotate(${sn(t, 2.4) * 2})`}>
          <path d="M0 0V40" stroke={INK} strokeWidth={4} />
          <rect x={-56} y={40} width={112} height={30 + roll * 640} fill="#fffdf6" stroke={INK} strokeWidth={4} />
          {[...Array(Math.floor(roll * 9))].map((_, i) => (
            <Txt key={i} x={0} y={110 + i * 70} s={46} c={i === Math.floor(roll * 9) - 1 ? '#c8342a' : NAVY}>
              ₹₹₹
            </Txt>
          ))}
          <ellipse cx={0} cy={70 + roll * 640} rx={62} ry={14} fill="#f2ece0" stroke={INK} strokeWidth={4} />
        </g>
        {/* the car's bill is short */}
        {t > car - 0.3 && (
          <g transform={`translate(1500 925) scale(${popIn(t, car - 0.3)}) rotate(${sn(t, 2) * 3})`}>
            <path d="M0 -40V0" stroke={INK} strokeWidth={4} />
            <rect x={-46} y={0} width={92} height={70} fill="#fffdf6" stroke={INK} strokeWidth={4} />
            <Txt x={0} y={50} s={40} c={NAVY}>
              ₹
            </Txt>
          </g>
        )}
        <Who t={t} id={angry ? 'kapoor_cross' : 'kapoor_proud'} x={1290} y={1072} gh={610} mood={angry ? 'shock' : 'happy'} lx={-0.9} ly={0.2} sq={angry ? 0 : pr(t, grand - 0.3, grand, back) * (1 - pr(t, grand + 0.3, grand + 0.8))} />
        {/* a puddle that catches the light */}
        <ellipse cx={620} cy={1040} rx={150} ry={14} fill="#ffffff" opacity={0.15 + 0.12 * sn(t, 1.6)} />
      </Place>
      {dark > 0 && (
        <g>
          <rect width={1920} height={1080} fill="#3a4c96" opacity={dark * 0.32} />
          <Rain t={t} n={110} o={dark * 0.55} />
        </g>
      )}
      <Sparks t={t} n={8} x={0} y={850} w={1920} h={200} r={12} c="#ffffff" />
      {t > tue - 0.1 && t < grew + 0.2 && (
        <g transform={`translate(1560 180) scale(${popIn(t, tue - 0.1) * (1 - pr(t, grew, grew + 0.2))}) rotate(${-4 + sn(t, 2.2) * 2})`}>
          <rect x={-150} y={-90} width={300} height={190} rx={22} fill="#fffdf6" stroke={INK} strokeWidth={6} />
          <rect x={-150} y={-90} width={300} height={62} rx={22} fill="#e5484d" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={-44} s={40}>
            TUESDAY
          </Txt>
          <path d="M-60 40q20 -50 60 -30q40 -20 60 30z" fill="#dfe9f5" stroke={NAVY} strokeWidth={5} />
          {[-40, 0, 40].map((q) => (
            <path key={q} d={`M${q} 58l-8 22`} stroke="#4a86e0" strokeWidth={7} strokeLinecap="round" />
          ))}
        </g>
      )}
      {t > spot - 0.2 && (
        <g>
          <circle cx={sx} cy={sy} r={40 + 14 * sn(t, 0.7)} fill="none" stroke="#ff8a3a" strokeWidth={6} opacity={0.8} />
          <path d={`M${sx - 330} ${sy - 120}L${sx - 50} ${sy - 18}`} stroke="#ff8a3a" strokeWidth={6} strokeDasharray="14 10" opacity={popIn(t, spot)} />
        </g>
      )}
      <SpotView t={t} a={spot - 0.05} x={470} y={330} r={240} drop={pr(t, spot + 0.4, LE(0) + 0.9, lin)} id="sv0" />
    </g>
  );
};

/* 1  Neel made that gate, and he knows what is coming ... and mine did in one night? */
const S1: React.FC<T> = ({t}) => {
  const neel = wd(1, 'Neel'),
    coming = wd(1, 'coming'),
    drives = wd(1, 'drives'),
    meh = wd(1, 'Mehrauli'),
    points = wd(1, 'points'),
    tall = wd(1, 'tall'),
    pillar = wd(1, 'pillar'),
    asks = wd(1, 'asks'),
    why = wd(1, 'Why'),
    night = wd(1, 'night');
  const out = pr(t, drives - 0.15, drives + 0.25, ei);
  if (t < drives + 0.1) {
    const v = fly(t, [[L(1) - 0.4, 795, 640, 1.42], [neel + 0.6, 870, 660, 1.3], [coming, 880, 650, 1.34], [drives, 900, 650, 1.36]]);
    return (
      <g>
        <Paint />
        <g transform={`translate(${-out * 1900} 0)`}>
          <Place id="drive" v={v} d={1}>
            <Car x={1640} y={1075} s={0.95} />
            <Gate t={t} x={GX} y={GY} spot={1} />
            <Who t={t} id="neel_shrug" x={560} y={1078} gh={620} sq={pr(t, coming - 0.4, coming, back) * (1 - pr(t, coming + 0.3, coming + 0.8)) * -1} />
            <Who t={t} id="kapoor_cross" x={1190} y={1074} gh={610} mood="sour" lx={-1} />
            {t > coming - 0.2 && <path d={`M${640} ${520 + ((t - coming) * 30) % 30}q10 16 0 22q-10 -6 0 -22`} fill="#9fe0ff" stroke={NAVY} strokeWidth={3} />}
          </Place>
          <Point t={t} a={neel + 0.3} x={proj(v, GX + SPOT[0], GY + SPOT[1])[0]} y={proj(v, GX + SPOT[0], GY + SPOT[1])[1]} dx={160} dy={-260} s={44}>
            his gate
          </Point>
        </g>
        <Whip t={t} a={drives} />
      </g>
    );
  }
  const v = fly(t, [[drives, 1150, 600, 1.15], [meh, 1000, 600, 1.06], [points, 960, 620, 1.05], [tall - 0.1, 940, 600, 1.08], [pillar + 0.7, 880, 300, 1.45], [asks + 0.2, 900, 560, 1.1], [why, 960, 600, 1.14], [LE(1) + 0.6, 990, 610, 1.18]]);
  const kx = mix(2150, 1400, pr(t, points - 0.7, points, eo)),
    [fx, fy] = hand('kapoor_point', kx, 1065, 600, ...HANDS.pointTip);
  return (
    <g>
      <Paint />
      <g transform={`translate(${(1 - pr(t, drives - 0.1, drives + 0.3, eo)) * 1900} 0)`}>
        <Place id="qutb" v={v} d={1}>
          <Clouds t={t} y={150} n={3} c="#ffffff" o={0.5} v={18} />
          <Pillar t={t} x={PX} y={PY} h={PH} glow={pr(t, tall, pillar) * (1 - pr(t, asks, asks + 1))} />
          <Who t={t} id="neel_shrug" x={420} y={1075} gh={600} />
          <Who t={t} id="kapoor_point" x={kx} y={1065} gh={600} mood={t > why ? 'sour' : 'sly'} lx={-1} ly={0.1} />
          {t > points && <circle cx={fx} cy={fy} r={10 + 6 * sn(t, 0.5)} fill="#fff" opacity={0.6} />}
        </Place>
        <Motes t={t} n={24} c="#fff3c0" o={0.5} />
        {t > meh - 0.1 && t < points + 1.2 && <Card x={960} y={120} w={460} text="MEHRAULI, DELHI" s={50} sc={popIn(t, meh - 0.1) * (1 - pr(t, points + 1, points + 1.2))} />}
      </g>
      <SpotView t={t} a={night - 0.6} x={1580} y={200} r={150} id="sv1" />
      <Whip t={t} a={drives} />
    </g>
  );
};

/* 2  The pillar is over seven metres long, and weighs six tonnes ... Then you are late, says Mrs Kapoor. */
const S2: React.FC<T> = ({t}) => {
  const seven = wd(2, 'seven'),
    long = wd(2, 'long'),
    six = wd(2, 'six'),
    tonnes = wd(2, 'tonnes'),
    stood = wd(2, 'stood'),
    years = wd(2, 'years'),
    it2 = wd(2, 'It', 2),
    neel = wd(2, 'Neel'),
    late = wd(2, 'late');
  const land = tonnes + 0.1;
  let v = fly(t, [[L(2) - 0.4, 900, 520, 1.05], [seven, 910, 500, 1.06], [six, 860, 560, 1.12], [stood - 0.2, 860, 560, 1.12], [stood + 0.6, 960, 560, 1.03], [it2 - 0.3, 960, 570, 1.04], [it2 + 0.6, 960, 700, 1.3], [late, 1040, 690, 1.34], [LE(2) + 0.6, 1060, 690, 1.38]]);
  v = knock(v, t, land, 22);
  const rod = pr(t, seven - 0.3, long, eio),
    lapse = pr(t, stood, years, (x) => x),
    yrs = Math.round(lapse * 16) * 100,
    cyc = (t - stood) * 2.2,
    wet = t > stood && t < years + 0.3 ? Math.max(0, Math.sin(cyc * Math.PI)) : 0,
    diag = 1 - pr(t, stood - 0.2, stood + 0.4),
    total = PH * 1.18,
    tagY = mix(-500, PY - 6, pr(t, six - 0.4, land, ei));
  return (
    <g>
      <Paint />
      <Place id="qutb" v={v} d={1}>
        {/* the ground cut open beside the pillar, to show the part that is buried */}
        <g opacity={diag}>
          <path d={`M${PX - 150} ${PY - 4}L${PX - 120} ${PY + 160}H${PX + 130}L${PX + 160} ${PY - 4}Z`} fill="#a86a3a" stroke={INK} strokeWidth={4} />
          <path d={`M${PX - 140} ${PY + 50}H${PX + 150}M${PX - 128} ${PY + 110}H${PX + 138}`} stroke="#7a4420" strokeWidth={5} strokeDasharray="20 14" />
        </g>
        <Pillar t={t} x={PX} y={PY} h={PH} under={diag} />
        {/* the measuring rod: from the bottom of the buried part to the top */}
        {rod > 0 && diag > 0 && (
          <g opacity={diag}>
            <rect x={PX + 92} y={PY + PH * 0.18 - total * rod} width={26} height={total * rod} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
            {[...Array(7)].map((_, i) =>
              i * (total / 7.21) < total * rod && i % 2 === 0 ? <rect key={i} x={PX + 94} y={PY + PH * 0.18 - (i + 1) * (total / 7.21)} width={22} height={total / 7.21} fill="#ff6f61" /> : null,
            )}
          </g>
        )}
        {t > tonnes - 1 && diag > 0 && (
          <g opacity={diag}>
            <WeightTag t={t} x={PX - 170} y={tagY - 250 * 0.62} s={0.62} text="6 tonnes" swing={t > land ? sn(t - land, 0.6) * 6 * Math.exp(-(t - land) * 2) : 0} />
          </g>
        )}
        <Poof t={t} a={land} x={PX - 170} y={PY} r={160} n={12} c="#f2dcc0" />
        <Who t={t} id="neel_explain" x={mix(300, 560, pr(t, it2 - 0.6, it2 + 0.2, eo))} y={1078} gh={600} o={pr(t, it2 - 0.6, it2 - 0.2)} />
        <Who t={t} id="kapoor_cross" x={1330} y={1072} gh={600} mood={t > late ? 'sly' : 'calm'} lx={-0.9} o={pr(t, it2 - 0.4, it2)} />
      </Place>
      {rod > 0.95 && diag > 0 && <Pop t={t} a={long} b={stood - 0.1} x={1340} y={330} s={84} c="#ffffff" edge={NAVY}>over 7 m</Pop>}
      {/* the years go by: sun, rain, sun, rain */}
      {t > stood - 0.1 && t < it2 && (
        <g>
          <rect width={1920} height={1080} fill="#3a4c96" opacity={wet * 0.3} />
          <Rain t={t} n={90} o={wet * 0.6} />
          <g transform={`translate(${960 + Math.cos((cyc % 1) * Math.PI) * -820} ${360 - Math.sin((cyc % 1) * Math.PI) * 260})`} opacity={1 - wet}>
            <Glow x={0} y={0} r={160} c="#fff2a0" />
            <circle r={44} fill="url(#pSun)" />
          </g>
          <Pop t={t} a={stood} b={it2 - 0.1} x={960} y={170} s={110} c={GOLD} edge={NAVY}>{`${yrs} years`}</Pop>
        </g>
      )}
      {t > late && <Pop t={t} a={late} x={1580} y={330} s={80} c="#ff9a80" edge={NAVY} r={6}>LATE!</Pop>}
    </g>
  );
};

/* ---- the macro world: an iron surface seen very close, with the workshop far behind ---- */
const Macro: React.FC<{t: number; v: View; children: any; tint?: string}> = ({t, v, children, tint = '#fff6e8'}) => (
  <g>
    <Place id="workshop" v={{cx: 700 + sn(t, 9) * 30, cy: 420, z: 1.5}} d={1} />
    <rect width={1920} height={1080} fill={tint} opacity={0.55} />
    <g style={{mixBlendMode: 'screen'}}>
      {[0, 1, 2].map((i) => (
        <polygon key={i} points={`${200 + i * 520 + sn(t, 7, i * 0.3) * 50},-20 ${360 + i * 520 + sn(t, 7, i * 0.3) * 50},-20 ${700 + i * 480},1100 ${300 + i * 480},1100`} fill="#fff1c8" opacity={0.25} />
      ))}
    </g>
    <Layer v={v}>{children}</Layer>
    <Motes t={t} n={30} c="#fff3d0" r={5} o={0.6} />
  </g>
);
/** a bar of iron in close-up: its top is at y; worn = how far the dashed line of its old surface sits above it */
const Plate: React.FC<{y: number; worn?: number}> = ({y, worn = 0}) => (
  <g>
    <rect x={-400} y={y} width={2800} height={1200} fill="url(#pPlate)" stroke={INK} strokeWidth={6} />
    {[...Array(14)].map((_, i) => (
      <path key={i} d={`M${-300 + i * 190} ${y + 40 + rnd(i) * 200}l${120 + rnd(i * 3) * 120} 0`} stroke="#eef3f6" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
    ))}
    <rect x={-400} y={y + 4} width={2800} height={10} fill="#ffffff" opacity={0.65} />
    {worn > 0 && <path d={`M-400 ${y - worn}H2400`} stroke={NAVY} strokeWidth={5} strokeDasharray="22 16" opacity={0.6} />}
  </g>
);
/** a crust of loose rust on the iron: n chunks; crack = how far apart they have split; off(i) = 0..1 how far chunk i has flaked away */
const Crust: React.FC<{y: number; th: number; crack?: number; off?: (i: number) => number; x0?: number; n?: number; w?: number}> = ({y, th, crack = 0, off = () => 0, x0 = -200, n = 12, w = 220}) =>
  th <= 0 ? null : (
    <g strokeLinejoin="round">
      {[...Array(n)].map((_, i) => {
        const f = off(i);
        if (f >= 1) return null;
        const cx = x0 + i * w + w / 2,
          bump = (k: number) => th * (0.75 + 0.5 * rnd(i * 7 + k)),
          g = crack * 18;
        const d = `M${-w / 2 + g} 0L${-w / 2 + g + 8} ${-bump(1)}L${-w / 4} ${-bump(2)}L0 ${-bump(3)}L${w / 4} ${-bump(4)}L${w / 2 - g - 8} ${-bump(5)}L${w / 2 - g} 0Z`;
        const lift = f * f;
        return (
          <g key={i} transform={`translate(${cx + f * 260 * (rnd(i) + 0.5)} ${y - Math.sin(f * Math.PI) * 220 + lift * 900}) rotate(${f * (rnd(i * 3) - 0.3) * 260})`}>
            <path d={d} fill="url(#pRust)" stroke="#6e2c10" strokeWidth={5} />
            {[0, 1, 2].map((k) => (
              <circle key={k} cx={(rnd(i * 5 + k) - 0.5) * w * 0.7} cy={-th * (0.3 + rnd(i * 9 + k) * 0.4)} r={5 + rnd(i + k) * 6} fill="#8a3a16" opacity={0.7} />
            ))}
            <path d={`M${-w / 2 + g + 12} ${-th * 0.75}L${-w / 4} ${-th * 0.85}`} stroke="#ffc08a" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
          </g>
        );
      })}
    </g>
  );

/* 3  So, know your enemy. Iron rusts when it meets oxygen and water together ... the fresh iron under it starts to rust too. */
const S3: React.FC<T> = ({t}) => {
  const enemy = wd(3, 'enemy'),
    iron = wd(3, 'Iron'),
    oxy = wd(3, 'oxygen'),
    water = wd(3, 'water'),
    tog = wd(3, 'together'),
    weak = wd(3, 'weak'),
    flakes = wd(3, 'flakes'),
    bis = wd(3, 'biscuit'),
    tea = wd(3, 'tea'),
    fresh = wd(3, 'fresh'),
    too = wd(3, 'too');
  const dive = iron - 0.1;
  if (t < dive + 0.45) {
    const v = fly(t, [[L(3) - 0.4, 980, 560, 1.04], [enemy, 900, 640, 1.2], [dive, 940, 700, 1.55]]);
    const p = pr(t, dive, dive + 0.45, ei);
    return (
      <g>
        <Paint />
        <Place id="workshop" v={v} d={1}>
          {/* a new gate bar lying on the anvil */}
          <g transform="translate(940 742) rotate(-3)">
            <rect x={-150} y={-14} width={300} height={22} rx={6} fill="#3a4050" stroke={INK} strokeWidth={4} />
            <rect x={-140} y={-10} width={280} height={5} rx={3} fill="#b8c4dc" />
          </g>
          <Oxy t={t} x={mix(380, 700, pr(t, enemy - 0.4, enemy + 0.4, eo))} y={660 + sn(t, 0.9) * 10} r={30} mood="sly" o={pr(t, enemy - 0.4, enemy)} />
          <Drop t={t} x={mix(560, 820, pr(t, enemy - 0.2, enemy + 0.6, eo))} y={560 + sn(t, 1.1, 0.3) * 10} r={24} mood="sly" o={pr(t, enemy - 0.2, enemy + 0.2)} />
        </Place>
        <circle cx={960} cy={540} r={p * 1300} fill="#fff6e8" opacity={p} />
      </g>
    );
  }
  const v = fly(t, [[dive, 960, 600, 1.25], [oxy, 940, 560, 1.05], [tog + 0.6, 960, 560, 1.1], [weak, 1000, 580, 1.2], [flakes + 0.8, 960, 560, 1.05], [fresh, 900, 600, 1.15], [LE(3) + 0.6, 900, 620, 1.22]]);
  const Y = 760,
    eat = pr(t, fresh - 0.2, fresh + 0.8) * 50, // the iron under the crust is used up a little
    th = 20 + pr(t, tog, weak, eo) * 70,
    crack = pr(t, weak - 0.4, weak + 0.3, back),
    th2 = pr(t, wd(3, 'starts'), too + 0.4, eo) * 60;
  const meet = pr(t, tog - 0.3, tog + 0.1, eio);
  return (
    <g>
      <Paint />
      <Macro t={t} v={v}>
        <Plate y={Y + eat} worn={eat} />
        {t > tog && <Crust y={Y} th={th} crack={crack} off={(i) => pr(t, flakes - 0.1 + rnd(i * 4) * 1.2, flakes + 0.9 + rnd(i * 4) * 1.2, ei)} />}
        {t > fresh - 0.1 && <Crust y={Y + eat} th={th2} n={12} x0={-100} w={200} />}
        <Glow x={960} y={Y} r={360} c="#ffb070" o={pr(t, tog, tog + 0.4) * (1 - pr(t, tog + 0.6, weak))} />
        {/* the two troublemakers */}
        <Oxy t={t} x={mix(-200, mix(780, 900, meet), pr(t, oxy - 0.6, oxy + 0.2, eo))} y={mix(560, Y - 60, meet)} r={64} mood={t > tog ? 'laugh' : 'sly'} lx={0.8} />
        <Drop t={t} x={mix(1060, 1010, meet)} y={mix(-200, mix(520, Y - 60, meet), pr(t, water - 0.6, water + 0.1, ei))} r={56} mood={t > tog ? 'laugh' : 'sly'} lx={-0.8} sq={t > water + 0.1 && t < water + 0.4 ? Math.sin(((t - water - 0.1) / 0.3) * Math.PI) : 0} />
        {/* the second wave, at the fresh iron */}
        {t > fresh - 0.4 &&
          [0, 1, 2].map((i) => (
            <g key={i}>
              <Oxy t={t} x={300 + i * 560} y={mix(-150, Y + eat - 70, pr(t, fresh - 0.4 + i * 0.25, fresh + 0.3 + i * 0.25, eo))} r={44} mood="sly" seed={i} lx={0.5} />
              <Drop t={t} x={460 + i * 560} y={mix(-150, Y + eat - 60, pr(t, fresh - 0.2 + i * 0.25, fresh + 0.5 + i * 0.25, ei))} r={38} mood="sly" seed={i + 3} />
            </g>
          ))}
      </Macro>
      <Point t={t} a={iron + 0.1} b={oxy - 0.2} x={960} y={900} dx={0} dy={-200} s={52}>
        iron
      </Point>
      <Pop t={t} a={oxy} b={tog + 1.2} x={520} y={250} s={70} c="#ffb3a8" edge={NAVY}>oxygen</Pop>
      <Pop t={t} a={water} b={tog + 1.2} x={1400} y={250} s={70} c="#bfeaff" edge={NAVY}>water</Pop>
      <Pop t={t} a={tog + 0.3} b={flakes - 0.2} x={960} y={150} s={100} c="#ff9a50" edge={NAVY}>RUST</Pop>
      <Inset t={t} a={bis - 0.3} b={fresh + 0.3} x={1520} y={300} r={230} id="tea3" bg="#fff3dc">
        <rect x={-240} y={60} width={480} height={200} fill="#f0d9b8" />
        <TeaCup t={t} x={0} y={170} w={300} steam={0.8} />
        <Biscuit x={-10} y={mix(-150, -40, pr(t, bis, bis + 0.5, eio)) - pr(t, tea + 0.3, tea + 0.8) * 80} a={-90} soak={pr(t, bis + 0.3, tea)} droop={pr(t, tea - 0.2, tea + 0.3)} gone={pr(t, tea + 0.2, tea + 0.8, ei)} s={0.9} />
      </Inset>
    </g>
  );
};

/* ---- a short test panel of gate bars on a stand ---- */
const TestBar: React.FC<{t: number; x: number; y: number; coat: 'paint' | 'oil' | 'plastic'; fail?: number; s?: number}> = ({t, x, y, coat, fail = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={130} ry={14} fill="#3a2410" opacity={0.25} />
    <rect x={-110} y={-24} width={220} height={24} rx={6} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
    {[-60, 0, 60].map((bx) => (
      <g key={bx}>
        <rect x={bx - 11} y={-380} width={22} height={360} fill={coat === 'plastic' ? 'url(#pPink)' : '#2e3445'} stroke={INK} strokeWidth={4} />
        <path d={`M${bx} -420l-14 30l14 26l14 -26Z`} fill={coat === 'plastic' ? '#ff6fa8' : GOLD} stroke={INK} strokeWidth={3} />
        <rect x={bx - 7} y={-370} width={5} height={340} fill="#ffffff" opacity={coat === 'oil' ? 0.25 + 0.55 * (1 - fail) : coat === 'plastic' ? 0.7 : 0.4} />
        {coat === 'oil' && fail < 1 && <path d={`M${bx + 6} ${-300 + ((t * 40 + bx) % 200)}q6 10 0 16q-6 -6 0 -16`} fill="#ffcf5a" opacity={1 - fail} />}
      </g>
    ))}
    {[-330, -120].map((ry) => (
      <rect key={ry} x={-80} y={ry} width={160} height={16} fill={coat === 'plastic' ? '#ff8fbf' : '#2e3445'} stroke={INK} strokeWidth={4} />
    ))}
    {coat === 'paint' && fail > 0 && (
      <g>
        <path d="M-6 -240q10 -8 18 2q6 12 -6 16q-14 0 -12 -18Z" fill="#e8742a" stroke="#8a3412" strokeWidth={2} transform={`scale(${fail})`} />
      </g>
    )}
    {coat === 'oil' && <ellipse cx={0} cy={-6} rx={90} ry={8} fill="#ffcf5a" opacity={0.5 * (1 - fail)} />}
    {coat === 'plastic' && <path d="M-118 -400Q-130 -200 -118 -10M118 -400Q130 -200 118 -10" stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.6} />}
  </g>
);

/* 4  Neel has tried everything ... Plastic works, but Mrs Kapoor says it looks like a lunch box. */
const S4: React.FC<T> = ({t}) => {
  const tried = wd(4, 'tried'),
    paint = wd(4, 'Paint'),
    chips = wd(4, 'chips'),
    oil = wd(4, 'Oil'),
    wipes = wd(4, 'wipes'),
    plastic = wd(4, 'Plastic'),
    works = wd(4, 'works'),
    mrs = wd(4, 'Mrs'),
    box = wd(4, 'lunch');
  const B = [1000, 1300, 1600],
    BY = 1050;
  const v = fly(t, [[L(4) - 0.4, 900, 640, 1.08], [tried, 960, 640, 1.06], [paint - 0.2, 1000, 760, 1.5], [oil - 0.3, 1060, 760, 1.5], [oil + 0.1, 1300, 760, 1.5], [plastic - 0.3, 1330, 760, 1.5], [plastic + 0.2, 1580, 760, 1.5], [mrs - 0.2, 1500, 740, 1.32], [box, 1440, 720, 1.26], [LE(4) + 0.6, 1440, 700, 1.3]]);
  const chip = t > chips,
    wipe = pr(t, wipes - 0.2, wipes + 0.4),
    lunch = t > box - 0.05;
  const [cx0] = [mix(1180, 1420, wipe)];
  return (
    <g>
      <Paint />
      <Place id="workshop" v={v} d={1}>
        <TestBar t={t} x={B[0]} y={BY} coat="paint" fail={pr(t, chips, chips + 0.3, back)} />
        <TestBar t={t} x={B[1]} y={BY} coat="oil" fail={wipe} />
        {!lunch && <TestBar t={t} x={B[2]} y={BY} coat="plastic" />}
        {lunch && <LunchBox t={t} x={B[2]} y={BY - 10} w={330 * popIn(t, box - 0.05)} />}
        <Poof t={t} a={box - 0.05} x={B[2]} y={BY - 150} r={200} n={12} c="#ffd0e4" />
        {/* a chip of paint flies off */}
        {chip && t < chips + 1.2 && (
          <path d="M0 0l16 -6l6 14l-14 8Z" fill="#2e3445" stroke={INK} strokeWidth={2} transform={`translate(${B[0] + (t - chips) * 260} ${BY - 240 - (t - chips) * 300 + (t - chips) ** 2 * 700}) rotate(${(t - chips) * 600})`} />
        )}
        <Oxy t={t} x={B[0] - 100 + (chip ? 30 : 0)} y={BY - 250} r={34} mood={chip ? 'laugh' : 'sly'} lx={1} o={pr(t, paint - 0.3, paint)} />
        {/* the cloth that wipes the oil away */}
        {wipe > 0 && wipe < 1 && (
          <g transform={`translate(${cx0} ${BY - 260 + sn(t, 0.25) * 40}) rotate(${sn(t, 0.3) * 10})`}>
            <path d="M-60 -40Q0 -60 60 -40L70 40Q0 60 -70 40Z" fill="#f6efe0" stroke={INK} strokeWidth={4} />
            <path d="M-40 -20H40M-44 10H44" stroke="#d9c9a8" strokeWidth={5} />
          </g>
        )}
        <Drop t={t} x={B[1] + 90} y={BY - 180 + (wipe > 0.5 ? 0 : 0)} r={30} mood={wipe > 0.6 ? 'laugh' : 'worry'} o={pr(t, oil - 0.3, oil)} />
        {/* oxygen bounces off the plastic */}
        <Oxy t={t} x={B[2] - 160 - Math.abs(sn(t - works, 0.5)) * 50 * (t > works ? 1 : 0)} y={BY - 300} r={34} mood={t > works ? 'shock' : 'sly'} lx={1} o={pr(t, plastic - 0.3, plastic) * (1 - pr(t, box, box + 0.3))} />
        <Who t={t} id="neel_explain" x={mix(380, 700, pr(t, L(4) - 0.3, tried + 0.4, eo))} y={1078} gh={620} />
        <Who t={t} id="kapoor_cross" x={mix(2200, 1880, pr(t, mrs - 0.6, mrs, eo))} y={1074} gh={610} mood={t > box ? 'sour' : 'calm'} lx={-1} />
      </Place>
      <Pop t={t} a={chips} b={oil - 0.1} x={960} y={160} s={90} c="#ffffff" edge={NAVY}>chips</Pop>
      <Pop t={t} a={wipes} b={plastic - 0.1} x={960} y={160} s={90} c="#ffe08a" edge={NAVY}>wipes off</Pop>
      <Pop t={t} a={works} b={box - 0.2} x={960} y={160} s={90} c="#ffd0e4" edge={NAVY}>works!</Pop>
      {lunch && <Pop t={t} a={box + 0.1} x={760} y={200} s={80} c="#ff8fbf" edge={NAVY} r={-5}>a lunch box?</Pop>}
    </g>
  );
};

/* 5  So who made the pillar? An inscription ... Chandragupta the Second, of the Gupta dynasty. Its letters are still sharp. */
const S5: React.FC<T> = ({t}) => {
  const who = wd(5, 'who'),
    ins = wd(5, 'inscription'),
    chandra = wd(5, 'Chandra'),
    hist = wd(5, 'Historians'),
    cg = wd(5, 'Chandragupta'),
    gupta = wd(5, 'Gupta'),
    letters = wd(5, 'letters'),
    sharp = wd(5, 'sharp');
  const close = ins - 0.4;
  if (t < close + 0.3) {
    const v = fly(t, [[L(5) - 0.4, 980, 520, 1.04], [who, 900, 480, 1.12], [close, PX, PY - PH * 0.3, 1.55]]);
    return (
      <g>
        <Paint />
        <Place id="qutb" v={v} d={1}>
          <Clouds t={t} y={160} n={3} c="#ffffff" o={0.5} v={18} />
          <Pillar t={t} x={PX} y={PY} h={PH} />
        </Place>
        <Pop t={t} a={who - 0.1} x={1300} y={300} s={150} c={GOLD} edge={NAVY} r={8}>?</Pop>
        <circle cx={960} cy={540} r={pr(t, close, close + 0.3) * 1200} fill="#f6e6cc" opacity={pr(t, close, close + 0.3)} />
      </g>
    );
  }
  // close up: the same pillar drawn 9 times bigger, its marks across the screen
  const H = PH * 9,
    w0 = H / 12.5,
    band = 0.27 * H + 2.5 * 0.15 * w0,
    scan = pr(t, ins, chandra, lin),
    line = cg - 0.3,
    away = pr(t, line - 0.2, line + 0.4, eio) * (1 - pr(t, letters - 0.7, letters - 0.1, eio)),
    tl = pr(t, line, line + 0.8, eo) * (1 - pr(t, letters - 0.8, letters - 0.3));
  const v = fly(t, [[close, 960, 560, 1.0], [chandra, 960, 530, 1.08], [line, 960, 520, 1.1], [letters - 0.4, 960, 540, 1.04], [LE(5) + 0.6, 1000, 560, 1.12]]);
  const mx = mix(560, 1360, pr(t, letters - 0.1, sharp + 0.8, eio)),
    my = 560;
  const Close: React.FC = () => (
    <Layer v={v}>
      <g transform={`translate(0 ${away * 900})`}>
        <Pillar t={t} x={960} y={540 + band} h={H} marks={1} />
      </g>
    </Layer>
  );
  return (
    <g>
      <Paint />
      <Place id="qutb" v={{cx: 900 + sn(t, 8) * 20, cy: 400, z: 1.5}} d={1} />
      <rect width={1920} height={1080} fill="#fff4e0" opacity={0.4} />
      <Close />
      {/* sunlight on the iron */}
      <rect width={1920} height={1080} fill="#fff1d8" opacity={0.16} />
      {scan > 0 && scan < 1 && <rect x={960 - w0 * 0.42 + scan * w0 * 0.84 - 50} y={540 - w0 * 0.55} width={100} height={w0 * 1.1} fill="#fff6c0" opacity={0.4} />}
      {t > chandra - 0.2 && (
        <g opacity={1 - pr(t, letters - 0.8, letters - 0.3)}>
          <Crown t={t} x={960} y={mix(250, 200, away)} s={popIn(t, chandra - 0.2) * mix(0.85, 0.7, away)} />
        </g>
      )}
      {t > chandra && t < line && <Card x={960} y={900} w={460} text="King Chandra" s={60} sc={popIn(t, chandra)} />}
      {tl > 0 && (
        <g opacity={cl(tl * 3)}>
          <rect x={160} y={320} width={1600 * tl} height={150} rx={30} fill="#fff8ea" stroke={INK} strokeWidth={6} />
          <rect x={160} y={320} width={1600 * tl} height={40} rx={20} fill={SAPPHIRE} />
          <g opacity={pr(t, cg, cg + 0.3)}>
            <Txt x={960} y={436} s={66} c={NAVY}>
              Chandragupta II
            </Txt>
          </g>
          {t > gupta - 0.1 && <Card x={960} y={600} w={800} text="Gupta dynasty, c. 375–415 CE" s={50} c={GOLD} fg="#3a2400" sc={popIn(t, gupta - 0.1)} />}
        </g>
      )}
      {t > letters - 0.3 && (
        <g opacity={pr(t, letters - 0.3, letters)}>
          <Magnifier x={mx} y={my} r={170} a={30} id="mg5">
            <g transform={`scale(1.9) translate(${-mx} ${-my})`}>
              <Close />
            </g>
          </Magnifier>
          {t > sharp - 0.1 && [0, 1, 2].map((i) => <Spark key={i} x={mx - 70 + i * 70} y={my - 50 + (i % 2) * 80} r={34 * Math.abs(sn(t, 0.6, i * 0.3))} c="#ffffff" />)}
        </g>
      )}
      {t > sharp && <Pop t={t} a={sharp} x={1460} y={940} s={84} c="#ffffff" edge={NAVY}>still sharp</Pop>}
    </g>
  );
};

/* placeholders until each scene is built */
const stub = (id: string, i: number): React.FC<T> => ({t}) => {
  const v = fly(t, [[L(i), 900, 540, 1.05], [LE(i), 1000, 560, 1.15]]);
  return (
    <g>
      <Paint />
      <Place id={id} v={v} d={1} />
    </g>
  );
};
const S6 = stub('lab', 6), S7 = stub('lab', 7), S8 = stub('smithy', 8), S9 = stub('terrace', 9), S10 = stub('river', 10), S11 = stub('terrace', 11), S12 = stub('qutb', 12), S13 = stub('bridge', 13), S14 = stub('drive', 14);

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ff8a3a', 960, 540]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#c8622a', 960, 540]},
  {C: S4, k: 'dis'},
  {C: S5, from: [GOLD, 960, 540]},
  {C: S6, from: ['#ffffff', 960, 540]},
  {C: S7, k: 'zoom'},
  {C: S8, from: ['#ff9a3a', 960, 540]},
  {C: S9, k: 'dis'},
  {C: S10, from: ['#8fc4ff', 960, 300]},
  {C: S11, from: ['#ffd84a', 960, 540]},
  {C: S12, from: [GOLD, 960, 540]},
  {C: S13, k: 'dis'},
  {C: S14, from: ['#c8622a', 960, 540]},
];
