// "Why Has This Iron Pillar Not Rusted Away?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Glow, Inset, L, LE, Layer, Motes, Place, Point, Poof, Pop, Rain, Rays, Recap, Roll, Shimmer, Spark, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Atom, Bird, Biscuit, Boat, Brush, Card, Crown, Drop, Earth, GOLD, GW, Gate, HANDS, INK, LunchBox, Magnifier, Moon, NAVY, Oxy, Paint, Pillar, RUST, SAPPHIRE, SPOT, Space, Stool, Sun, Tablet, TeaCup, WeightTag, Who, hand, lin, popIn} from './cast';

type T = {t: number};

/* ---- where things stand in the paintings (positions from work/check/place_*.jpg) ---- */
const GX = 305, // the gate's left hinge in the drive painting
  GY = 1050,
  GS = 0.8; // the gate's size there
const PX = 937, // the pillar on its platform in the Qutb courtyard
  PY = 915,
  PH = 840;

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
  const v0 = fly(t, [[0, 960, 560, 1.16], [0.8, 975, 590, 1.06], [car, 1000, 600, 1.05], [black, 940, 480, 1.25], [grand, 960, 460, 1.32], [tue, 820, 560, 1.12], [grew, 1000, 650, 1.2], [spot, 1103, 706, 1.5], [LE(0) + 0.6, 1103, 706, 1.56]]),
    v = knock(v0, t, 0.75, 16);
  const dark = pr(t, tue - 0.2, night, eio) * (1 - pr(t, grew - 0.5, grew + 0.1, eio)),
    roll = pr(t, more - 0.2, car + 0.1, eo),
    shine = pr(t, black - 0.1, grand + 0.4, lin),
    angry = t > spot + 0.2,
    // the grand gate swings shut the moment the film opens, and clangs
    shut = t < 0.75 ? Math.cos(pr(t, 0, 0.75, ei) * Math.PI / 2) * 0.9 : Math.abs(Math.sin((t - 0.75) * 9)) * 0.05 * Math.exp(-(t - 0.75) * 5),
    billO = 1 - pr(t, spot - 0.3, spot + 0.2);
  const [sx, sy] = proj(v, GX + SPOT[0] * GS, GY + SPOT[1] * GS);
  return (
    <g>
      <Paint />
      <Place id="drive" v={v} d={1}>
        <Glow x={183} y={375} r={120} c="#ffe9a0" o={dark} />
        <Glow x={1735} y={375} r={120} c="#ffe9a0" o={dark} />
        <Gate t={t} x={GX} y={GY} s={GS} spot={popIn(t, spot - 0.15, 0.5)} open={shut} shine={shine > 0 && shine < 1 ? shine : (t > 0.75 && t < 2.2 ? (t - 0.75) / 1.45 : -1)} />
        <Car x={1640} y={1075} s={0.95} />
        {/* the bill hangs from the gate and unrolls to the ground */}
        <g transform={`translate(${GX + 300} ${GY - 590}) rotate(${sn(t, 2.4) * 2})`} opacity={billO}>
          <path d="M0 0V40" stroke={INK} strokeWidth={4} />
          <rect x={-56} y={40} width={112} height={roll > 0 ? 30 + roll * 380 : 0} fill="#fffdf6" stroke={INK} strokeWidth={4} />
          {[...Array(Math.floor(roll * 5))].map((_, i) => (
            <Txt key={i} x={0} y={110 + i * 72} s={46} c={i === Math.floor(roll * 5) - 1 ? '#c8342a' : NAVY}>
              ₹₹₹
            </Txt>
          ))}
          {roll > 0 && <ellipse cx={0} cy={70 + roll * 380} rx={62} ry={14} fill="#f2ece0" stroke={INK} strokeWidth={4} />}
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
      {/* the clang: a gold flash where the two leaves meet */}
      {t > 0.7 && t < 1.6 && (
        <g opacity={1 - pr(t, 0.9, 1.6)}>
          <Glow x={proj(v, GX + (GW / 2) * GS, GY - 420)[0]} y={proj(v, GX + (GW / 2) * GS, GY - 420)[1]} r={260 * pr(t, 0.7, 1.0, eo)} c="#fff2b0" o={0.9} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Spark key={i} x={proj(v, GX + (GW / 2) * GS, GY - 420)[0] + Math.cos(i * 1.05) * 170 * pr(t, 0.75, 1.3, eo)} y={proj(v, GX + (GW / 2) * GS, GY - 420)[1] + Math.sin(i * 1.05) * 170 * pr(t, 0.75, 1.3, eo)} r={26} c="#fff6c0" />
          ))}
        </g>
      )}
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
    mine = wd(1, 'mine'),
    night = wd(1, 'night');
  const out = pr(t, drives - 0.15, drives + 0.25, ei);
  if (t < drives + 0.1) {
    const v = fly(t, [[L(1) - 0.4, 1103, 706, 1.45], [neel + 0.6, 1150, 690, 1.3], [coming, 1170, 680, 1.34], [drives, 1190, 680, 1.36]]);
    return (
      <g>
        <Paint />
        <g transform={`translate(${-out * 1900} 0)`}>
          <Place id="drive" v={v} d={1}>
            <Gate t={t} x={GX} y={GY} s={GS} spot={1} />
            <Car x={1640} y={1075} s={0.95} />
            <Who t={t} id="neel_shrug" x={940} y={1078} gh={620} sq={pr(t, coming - 0.4, coming, back) * (1 - pr(t, coming + 0.3, coming + 0.8)) * -1} />
            <Who t={t} id="kapoor_cross" x={1470} y={1074} gh={610} mood="sour" lx={-1} />
            {t > coming - 0.2 && <path d={`M${1015} ${520 + ((t - coming) * 30) % 30}q10 16 0 22q-10 -6 0 -22`} fill="#9fe0ff" stroke={NAVY} strokeWidth={3} />}
          </Place>
          <Point t={t} a={neel + 0.3} x={proj(v, GX + SPOT[0] * GS, GY + SPOT[1] * GS)[0]} y={proj(v, GX + SPOT[0] * GS, GY + SPOT[1] * GS)[1]} dx={160} dy={-260} s={44}>
            his gate
          </Point>
        </g>
        <Whip t={t} a={drives} />
      </g>
    );
  }
  const v = fly(t, [[drives, 1150, 600, 1.15], [meh, 1000, 600, 1.06], [points, 960, 620, 1.05], [tall - 0.1, 940, 600, 1.08], [pillar + 0.7, 937, 330, 1.45], [asks + 0.2, 900, 560, 1.1], [why, 960, 600, 1.14], [mine - 0.2, 1060, 580, 1.18], [LE(1) + 0.6, 1100, 570, 1.22]]);
  const kx = mix(2150, 1400, pr(t, points - 0.7, points, eo)),
    [fx, fy] = hand('kapoor_point', kx, 1065, 600, ...HANDS.pointTip);
  return (
    <g>
      <Paint />
      <g transform={`translate(${(1 - pr(t, drives - 0.1, drives + 0.3, eo)) * 1900} 0)`}>
        <Place id="qutb" v={v} d={1}>
          <Clouds t={t} y={150} n={3} c="#ffffff" o={0.5} v={18} />
          <Pillar t={t} x={PX} y={PY} h={PH} glow={pr(t, tall, pillar) * (1 - pr(t, asks, asks + 1))} />
          <Who t={t} id={t < why ? 'neel_explain' : 'neel_shrug'} x={420} y={1075} gh={600} mood={t > tall && t < why ? 'shock' : 'calm'} ly={t > tall && t < why ? -0.6 : 0} />
          {t < mine ? (
            <Who t={t} id="kapoor_point" x={kx} y={1065} gh={600} mood={t > why ? 'sour' : 'sly'} lx={-1} ly={0.1} />
          ) : (
            <Who t={t} id="kapoor_cross" x={kx + 120} y={1068} gh={600} mood="sour" lx={-1} sq={pr(t, mine, mine + 0.2, back) * (1 - pr(t, mine + 0.3, mine + 0.7))} />
          )}
          {t > points && t < mine && <circle cx={fx} cy={fy} r={10 + 6 * sn(t, 0.5)} fill="#fff" opacity={0.6} />}
        </Place>
        <Motes t={t} n={24} c="#fff3c0" o={0.5} />
        {t > meh - 0.1 && t < points + 1.2 && <Card x={560} y={130} w={600} text="MEHRAULI, DELHI" s={50} sc={popIn(t, meh - 0.1) * (1 - pr(t, points + 1, points + 1.2))} />}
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
  let v = fly(t, [[L(2) - 0.4, 960, 590, 1.02], [seven, 950, 590, 1.02], [six, 900, 595, 1.06], [stood - 0.2, 900, 595, 1.06], [stood + 0.6, 960, 560, 1.03], [it2 - 0.3, 960, 570, 1.04], [it2 + 0.6, 960, 700, 1.3], [late, 1040, 690, 1.34], [LE(2) + 0.6, 1060, 690, 1.38]]);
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
        {/* the sun of the years going by: in the open sky, behind the pillar, never in front of a building */}
        {t > stood && t < it2 && (
          <g transform={`translate(${910 - Math.cos((cyc % 1) * Math.PI) * 470} ${330 - Math.sin((cyc % 1) * Math.PI) * 230})`} opacity={(1 - wet) * pr(t, stood, stood + 0.15)}>
            <Glow x={0} y={0} r={160} c="#fff2a0" />
            <circle r={44} fill="url(#pSun)" />
          </g>
        )}
        {/* the ground cut open beside the pillar, to show the part that is buried */}
        <g opacity={diag}>
          <path d={`M${PX - 150} ${PY - 4}L${PX - 120} ${PY + 160}H${PX + 130}L${PX + 160} ${PY - 4}Z`} fill="url(#pWood)" stroke={INK} strokeWidth={4} />
          <path d={`M${PX - 150} ${PY - 4}H${PX + 160}`} stroke="#d9c6a6" strokeWidth={10} />
          {[...Array(16)].map((_, i) => (
            <ellipse key={i} cx={PX - 120 + rnd(i * 3.3) * 250} cy={PY + 20 + rnd(i * 5.1) * 125} rx={7 + rnd(i) * 9} ry={5 + rnd(i * 2) * 5} fill={i % 3 ? '#8a5228' : '#c9a27a'} stroke="#5a3418" strokeWidth={2} />
          ))}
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
            <WeightTag t={t} x={PX - 190} y={tagY - 250 * 0.8} s={0.8} text="6 tonnes" swing={t > land ? sn(t - land, 0.6) * 6 * Math.exp(-(t - land) * 2) : 0} />
          </g>
        )}
        <Poof t={t} a={land} x={PX - 170} y={PY} r={160} n={12} c="#f2dcc0" />
        <Who t={t} id={t > late + 0.3 ? 'neel_shrug' : 'neel_explain'} x={mix(300, 560, pr(t, it2 - 0.6, it2 + 0.2, eo))} y={1078} gh={600} o={pr(t, it2 - 0.6, it2 - 0.2)} />
        <Who t={t} id="kapoor_cross" x={1330} y={1072} gh={600} mood={t > late ? 'sly' : 'calm'} lx={-0.9} o={pr(t, it2 - 0.4, it2)} />
      </Place>
      {rod > 0.95 && diag > 0 && <Pop t={t} a={long} b={stood - 0.1} x={1340} y={330} s={84} c="#ffffff" edge={NAVY}>over 7 m</Pop>}
      {/* the years go by: rain between the suns */}
      {t > stood - 0.1 && t < it2 && (
        <g>
          <rect width={1920} height={1080} fill="#3a4c96" opacity={wet * 0.3} />
          <Rain t={t} n={90} o={wet * 0.6} />
          <Pop t={t} a={stood} b={it2 - 0.1} x={500} y={170} s={110} c={GOLD} edge={NAVY}>{`${yrs} years`}</Pop>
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
    <rect width={1920} height={1080} fill={tint} opacity={0.32} />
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
          <Oxy t={t} x={mix(300, 760, pr(t, enemy - 0.4, enemy + 0.4, eo))} y={640 + sn(t, 0.9) * 10} r={54} mood="sly" lx={0.8} o={pr(t, enemy - 0.4, enemy)} />
          <Drop t={t} x={mix(1400, 1080, pr(t, enemy - 0.2, enemy + 0.6, eo))} y={600 + sn(t, 1.1, 0.3) * 10} r={46} mood="sly" lx={-0.8} o={pr(t, enemy - 0.2, enemy + 0.2)} />
        </Place>
        <circle cx={960} cy={540} r={p * 1300} fill="#fff6e8" opacity={p} />
      </g>
    );
  }
  const v = fly(t, [[dive, 960, 740, 1.45], [oxy, 940, 690, 1.25], [tog + 0.6, 960, 710, 1.35], [weak, 1000, 730, 1.45], [flakes + 0.8, 960, 690, 1.25], [fresh, 900, 720, 1.3], [LE(3) + 0.6, 900, 740, 1.38]]);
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
        <Who t={t} id={(t > chips && t < plastic) || t > box + 0.2 ? 'neel_shrug' : 'neel_explain'} x={mix(380, 700, pr(t, L(4) - 0.3, tried + 0.4, eo)) - pr(t, oil - 0.7, oil - 0.2, eio) * (1 - pr(t, plastic + 0.3, mrs - 0.3, eio)) * 380} y={1078} gh={620} />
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
  // Mrs Kapoor holds the glass by its handle, pinched in her fingertips
  const kx = mix(2150, 1500, pr(t, letters - 0.7, letters - 0.1, eo)) - pr(t, letters, sharp + 0.8, eio) * 300,
    [qx, qy] = hand('kapoor_cup', kx, 1150, 800, ...HANDS.cupPinch, true),
    mx = qx - 336,
    my = qy - 90;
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
          <Who t={t} id="kapoor_cup" x={kx} y={1150} gh={800} mood={t > sharp ? 'shock' : 'calm'} lx={1} ly={0.2} shadow={0} flip />
          <Magnifier x={mx} y={my} r={150} a={-75} id="mg5">
            <rect x={-200} y={-200} width={400} height={400} fill="#f3e4cc" />
            <g transform={`scale(1.9) translate(${-mx} ${-my})`}>
              <Close />
            </g>
          </Magnifier>
          {t > sharp - 0.1 && [0, 1, 2].map((i) => <Spark key={i} x={mx - 70 + i * 70} y={my - 50 + (i % 2) * 80} r={34 * Math.abs(sn(t, 0.6, i * 0.3))} c="#ffffff" />)}
        </g>
      )}
      {t > sharp && <Pop t={t} a={sharp} x={560} y={960} s={84} c="#ffffff" edge={NAVY}>still sharp</Pop>}
    </g>
  );
};

/** a gold medal on a sapphire ribbon */
const Medal: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 1.6) * 6})`} strokeLinejoin="round">
      <path d="M-40 -150L-10 -40H10L40 -150H14L0 -90L-14 -150Z" fill={SAPPHIRE} stroke={INK} strokeWidth={5} />
      <circle r={62} fill="url(#pGold)" stroke={INK} strokeWidth={6} />
      <circle r={46} fill="none" stroke="#a8701a" strokeWidth={5} />
      <Txt x={0} y={20} s={50} c="#6a3e06">
        1st
      </Txt>
      <Spark x={-30} y={-30} r={20 + 8 * sn(t, 0.7)} c="#ffffff" />
    </g>
  );

/* 6  Then Neel reads what scientists found, and has to sit down ... It is just extremely good at it. */
const S6: React.FC<T> = ({t}) => {
  const reads = wd(6, 'reads'),
    found = wd(6, 'found'),
    sit = wd(6, 'sit'),
    the = wd(6, 'The'),
    rusting = wd(6, 'rusting'),
    sixteen = wd(6, 'sixteen'),
    years = wd(6, 'years'),
    ext = wd(6, 'extremely'),
    good = wd(6, 'good');
  const big = t > the - 0.15 && t < good - 0.1;
  const Screen: React.FC<{w: number}> = ({w}) => {
    const k = w / 1000;
    return (
      <g transform={`scale(${k})`}>
        <rect width={1000} height={660} fill="#f4f9ff" />
        <rect width={1000} height={70} fill={SAPPHIRE} />
        <Txt x={500} y={50} s={40}>
          WHAT SCIENTISTS FOUND
        </Txt>
        <rect x={60} y={110} width={300} height={500} rx={20} fill="#bfe3fa" stroke={INK} strokeWidth={4} />
        <rect x={60} y={480} width={300} height={130} fill="#e8c9a0" />
        <Pillar t={t} x={210} y={560} h={400} />
        {t > rusting - 0.1 && (
          <g transform={`translate(680 230) rotate(-8) scale(${mix(1.8, 1, pr(t, rusting - 0.1, rusting + 0.15, ei))})`} opacity={pr(t, rusting - 0.1, rusting + 0.05)}>
            <rect x={-250} y={-62} width={500} height={124} rx={14} fill="none" stroke="#d8342a" strokeWidth={12} />
            <Txt x={0} y={30} s={86} c="#d8342a">
              RUSTING
            </Txt>
          </g>
        )}
        {t > sixteen - 0.2 && (
          <g>
            <rect x={440} y={380} width={500} height={60} rx={30} fill="#e6eef6" stroke={INK} strokeWidth={4} />
            <rect x={444} y={384} width={492 * pr(t, sixteen - 0.2, years + 0.3, eio)} height={52} rx={26} fill="url(#pRust)" />
            <Txt x={690} y={510} s={56} c={NAVY}>
              {`${Math.round(pr(t, sixteen - 0.2, years + 0.3, eio) * 16) * 100} years`}
            </Txt>
          </g>
        )}
        {t > ext - 0.2 && <Medal t={t} x={300} y={330} s={popIn(t, ext - 0.2) * 1.1} />}
      </g>
    );
  };
  if (big) {
    const v = fly(t, [[the - 0.15, 960, 540, 0.8], [the + 0.4, 960, 540, 1.0], [years, 940, 520, 1.06], [good, 900, 470, 1.12]]);
    return (
      <g>
        <Paint />
        <Place id="lab" v={{cx: 760 + sn(t, 8) * 20, cy: 520, z: 1.3}} d={1} />
        <rect width={1920} height={1080} fill="#f4fbff" opacity={0.3} />
        <Layer v={v}>
          <Tablet x={960} y={540} w={1100} a={sn(t, 5) * 0.8}>
            <Screen w={1100} />
          </Tablet>
        </Layer>
        <Motes t={t} n={20} c="#ffffff" o={0.6} />
      </g>
    );
  }
  const late = t > good - 0.2;
  const v = late
    ? fly(t, [[good - 0.2, 760, 720, 1.4], [LE(6) + 0.6, 720, 730, 1.48]])
    : fly(t, [[L(6) - 0.4, 820, 600, 1.06], [reads, 760, 640, 1.18], [found, 700, 700, 1.36], [sit, 690, 740, 1.42], [the, 690, 720, 1.5]]);
  const nx = mix(200, 640, pr(t, L(6) - 0.4, reads, eo)),
    seated = t > sit - 0.05,
    [hx, hy] = hand('neel_explain', nx, 1072, 600, ...HANDS.explainPalm),
    drop = pr(t, sit - 0.05, sit + 0.35, ei);
  return (
    <g>
      <Paint />
      <Place id="lab" v={v} d={1}>
        {(late || t > sit - 0.5) && <g opacity={late ? 1 : pr(t, sit - 0.5, sit - 0.1)}><Stool x={late ? 560 : 640} y={1074} top={185} w={250} /></g>}
        {!seated && <Who t={t} id="neel_explain" x={nx} y={1072} gh={600} />}
        {seated && <Who t={t} id="neel_sit" x={late ? 560 : 640} y={1074} gh={600} sq={pr(t, sit - 0.05, sit + 0.2, back) * (1 - pr(t, sit + 0.25, sit + 0.6))} />}
        {!late ? (
          <g transform={`translate(${seated ? mix(hx, 900, drop) : hx} ${seated ? mix(hy - 56, 1012, drop) - Math.sin(drop * Math.PI) * 60 : hy - 56 + sn(t, 0.9) * 3}) rotate(${seated ? -8 + 4 * drop : -8})`}>
            <Tablet x={0} y={0} w={120}>
              <Screen w={120} />
            </Tablet>
            {t > found - 0.3 && !seated && <Glow x={0} y={0} r={200} c="#e8f6ff" o={0.6} />}
          </g>
        ) : (
          <g transform="translate(880 950) rotate(-4)">
            <ellipse cx={20} cy={124} rx={200} ry={14} fill="#3a2410" opacity={0.2} />
            <Tablet x={0} y={0} w={300}>
              <Screen w={300} />
            </Tablet>
          </g>
        )}
        {seated && <path d={`M${(late ? 560 : 640) + 70} ${770 + ((t * 30) % 30)}q10 16 0 22q-10 -6 0 -22`} fill="#9fe0ff" stroke={NAVY} strokeWidth={3} />}
      </Place>
      <Pop t={t} a={sit} b={the - 0.2} x={1300} y={260} s={90} c="#ffffff" edge={NAVY} r={4}>sit down</Pop>
      {late && <Pop t={t} a={good} x={1300} y={150} s={86} c={GOLD} edge={NAVY} r={-4}>very good at it</Pop>}
    </g>
  );
};

/** a smooth, tight rust skin on iron: tiles that close up; gap = how open the seams still are */
const Seal: React.FC<{y: number; th: number; gap?: number; x0?: number; x1?: number; glow?: number}> = ({y, th, gap = 0, x0 = -200, x1 = 2200, glow = 0}) => {
  const n = Math.ceil((x1 - x0) / 120),
    one = 1 - cl(gap * 4);
  return (
    <g>
      {one < 1 &&
        [...Array(n)].map((_, i) => (
          <rect key={i} x={x0 + i * 120 + gap * 14} y={y - th} width={120 - gap * 28} height={th} rx={th * 0.3} fill="url(#pSkin)" stroke="#7a3412" strokeWidth={3} opacity={1 - one} />
        ))}
      {one > 0 && <rect x={x0} y={y - th} width={x1 - x0} height={th} rx={th * 0.3} fill="url(#pSkin)" stroke="#7a3412" strokeWidth={3} opacity={one} />}
      <rect x={x0} y={y - th + 3} width={x1 - x0} height={Math.max(2, th * 0.16)} fill="#ffd2a0" opacity={0.7} />
      {glow > 0 && <rect x={x0} y={y - th - 8} width={x1 - x0} height={th + 16} rx={10} fill="#fff1b0" opacity={glow * 0.5} />}
    </g>
  );
};

/* 7  Your book calls it a thin layer. It is not flakes, but one skin, about as thin as a hair ... The rust is the paint. */
const S7: React.FC<T> = ({t}) => {
  const book = wd(7, 'book'),
    layer = wd(7, 'layer'),
    flakes = wd(7, 'flakes'),
    skin = wd(7, 'skin'),
    hair = wd(7, 'hair'),
    tight = wd(7, 'tight'),
    air = wd(7, 'Air'),
    hardly = wd(7, 'hardly'),
    paint = wd(7, 'paint');
  const split = flakes - 0.5;
  if (t < split) {
    // an open book with a note stuck on it
    const v = fly(t, [[L(7) - 0.4, 960, 560, 0.9], [book, 960, 540, 1.0], [layer, 1010, 520, 1.12], [split, 1040, 500, 1.2]]);
    return (
      <g>
        <Paint />
        <Place id="lab" v={{cx: 1100 + sn(t, 8) * 20, cy: 560, z: 1.3}} d={1} />
        <rect width={1920} height={1080} fill="#f4fbff" opacity={0.28} />
        <Layer v={v}>
          <g transform="translate(960 600) rotate(-4)" strokeLinejoin="round">
            <path d="M-560 -300Q-280 -350 0 -290Q280 -350 560 -300V300Q280 250 0 310Q-280 250 -560 300Z" fill="#fffdf6" stroke={INK} strokeWidth={6} />
            <path d="M0 -290V310" stroke={INK} strokeWidth={4} />
            <path d="M-560 300Q-280 250 0 310Q280 250 560 300V330Q280 280 0 340Q-280 280 -560 330Z" fill={SAPPHIRE} stroke={INK} strokeWidth={5} />
            {[...Array(9)].map((_, i) => (
              <rect key={i} x={-500} y={-220 + i * 50} width={i % 3 === 2 ? 280 : 420} height={12} rx={6} fill="#d8dde6" />
            ))}
            <Pillar t={t} x={290} y={220} h={420} />
            <path d={`M${290 - 17} ${220 - 340}V220`} stroke="#ff8a3a" strokeWidth={6} opacity={pr(t, layer, layer + 0.3)} />
          </g>
          {t > layer - 0.1 && (
            <g transform={`translate(1180 300) rotate(${6 + sn(t, 3) * 2}) scale(${popIn(t, layer - 0.1)})`}>
              <rect x={-170} y={-90} width={340} height={180} fill="#fff27a" stroke={INK} strokeWidth={5} />
              <Txt x={0} y={20} s={58} c={NAVY}>
                thin layer
              </Txt>
            </g>
          )}
        </Layer>
      </g>
    );
  }
  const v = fly(t, [[split, 960, 790, 1.3], [flakes + 0.3, 960, 760, 1.1], [skin, 1200, 790, 1.3], [hair, 1320, 800, 1.55], [tight + 0.6, 1320, 800, 1.5], [air, 1300, 730, 1.22], [paint - 0.3, 1320, 790, 1.4], [LE(7) + 0.6, 1340, 790, 1.46]]);
  const Y = 820,
    th = 26;
  const bounce = (k: number, i: number) => {
    const a = air + i * 0.35,
      q = t - a;
    if (q < 0) return -400;
    return q < 0.5 ? mix(-200, Y - th - 60, q / 0.5) : Y - th - 60 - Math.abs(Math.sin(((q - 0.5) / 0.9) * Math.PI)) * 260 * Math.exp(-(q - 0.5) * 0.8) * k;
  };
  const bx = mix(980, 1700, pr(t, paint - 0.4, LE(7) + 0.4, eio));
  return (
    <g>
      <Paint />
      <Macro t={t} v={v} tint="#f2fbff">
        <Plate y={Y} />
        {/* left: loose flakes. right: one tight skin */}
        <Crust y={Y} th={60} crack={1} n={4} x0={0} w={220} off={() => 0} />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${220 * i + 20} ${Y - 4}q20 -40 40 -10`} stroke="#4a86e0" strokeWidth={6} fill="none" opacity={0.7} />
        ))}
        <Seal y={Y} th={th} x0={1000} x1={2100} gap={1 - pr(t, skin - 0.3, skin + 0.4)} glow={t > tight && t < tight + 1 ? Math.sin(((t - tight) / 1) * Math.PI) : 0} />
        <path d={`M960 ${Y - 300}V${Y + 260}`} stroke="#ffffff" strokeWidth={8} strokeDasharray="20 16" />
        {/* a hair, drawn as thick as the skin */}
        {t > hair - 0.2 && (
          <g transform={`translate(${mix(2200, 1200, pr(t, hair - 0.2, hair + 0.4, eo)) - pr(t, air - 0.6, air, ei) * 1600} ${Y - th - 70})`}>
            <path d={`M-260 0Q0 ${-12} 600 6`} stroke="#3a2418" strokeWidth={th} fill="none" strokeLinecap="round" />
            <path d={`M-250 -6Q0 -18 590 0`} stroke="#8a6a50" strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        )}
        {t > air - 0.1 &&
          [0, 1, 2, 3].map((i) =>
            i % 2 ? (
              <Drop key={i} t={t} x={1150 + i * 150} y={bounce(1, i)} r={40} mood={t > air + i * 0.35 + 0.5 ? 'shock' : 'sly'} seed={i} />
            ) : (
              <Oxy key={i} t={t} x={1150 + i * 150} y={bounce(1, i)} r={40} mood={t > air + i * 0.35 + 0.5 ? 'shock' : 'sly'} seed={i} />
            ),
          )}
        {t > paint - 0.5 && <Brush x={bx} y={Y - th - 4} a={-20} s={1.1} c={RUST} />}
        {t > paint - 0.4 && <rect x={980} y={Y - th - 2} width={bx - 980} height={6} rx={3} fill="#fff3d0" opacity={0.8} />}
      </Macro>
      {t > flakes - 0.2 && <Pop t={t} a={flakes - 0.2} b={skin - 0.1} x={480} y={200} s={76} c="#ffb070" edge={NAVY}>flakes</Pop>}
      {t > skin - 0.2 && <Pop t={t} a={skin - 0.2} b={hair - 0.2} x={1440} y={200} s={76} c="#ffd2a0" edge={NAVY}>one skin</Pop>}
      {t > flakes + 0.2 && t < skin + 1 && (
        <g transform={`translate(480 330) scale(${popIn(t, flakes + 0.2)})`}>
          <circle r={50} fill="#e5484d" stroke="#fff" strokeWidth={8} />
          <path d="M-20 -20L20 20M20 -20L-20 20" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
        </g>
      )}
      {t > hair && t < air && (
        <g opacity={pr(t, hair, hair + 0.3) * (1 - pr(t, air - 0.4, air))}>
          <Card x={1500} y={240} w={520} text="about 0.05 mm" s={54} />
          <Txt x={1500} y={340} s={40} c={NAVY}>
            not to scale
          </Txt>
        </g>
      )}
      {t > hardly && <Pop t={t} a={hardly} b={paint - 0.3} x={960} y={170} s={84} c="#ffffff" edge={NAVY}>hardly gets through</Pop>}
      {t > paint && <Pop t={t} a={paint} x={1300} y={160} s={92} c={GOLD} edge={NAVY}>rust = paint</Pop>}
    </g>
  );
};

/* 8  Why? This old iron holds far more phosphorus ... Did the smiths plan it? Nobody knows. */
const S8: React.FC<T> = ({t}) => {
  const why = wd(8, 'Why'),
    old = wd(8, 'old'),
    phos = wd(8, 'phosphorus'),
    today = wd(8, 'today'),
    helps = wd(8, 'helps'),
    seal = wd(8, 'seal'),
    delhi = wd(8, 'Delhis'),
    dry = wd(8, 'dry'),
    little = wd(8, 'little'),
    did = wd(8, 'Did'),
    nobody = wd(8, 'Nobody');
  const inSeal = t > helps - 0.3 && t < delhi - 0.3;
  if (inSeal) {
    const v = fly(t, [[helps - 0.3, 960, 700, 1.45], [seal, 960, 660, 1.25], [delhi - 0.3, 980, 660, 1.3]]);
    const Y = 760;
    return (
      <g>
        <Paint />
        <Place id="smithy" v={{cx: 700 + sn(t, 8) * 20, cy: 560, z: 1.4}} d={1} />
        <rect width={1920} height={1080} fill="#fff4e0" opacity={0.3} />
        <Layer v={v}>
          <Plate y={Y} />
          <Seal y={Y} th={46} gap={1 - pr(t, helps + 0.3, seal + 0.2, eio)} glow={t > seal ? 0.6 + 0.3 * sn(t, 0.8) : 0} />
          {[...Array(9)].map((_, i) => (
            <Atom key={i} t={t} x={60 + i * 240} y={Y - 23} r={26} el="P" o={pr(t, helps - 0.2 + i * 0.08, helps + 0.2 + i * 0.08)} />
          ))}
          {[0, 1].map((i) => (
            <Oxy key={i} t={t} x={600 + i * 700} y={Y - 160 - Math.abs(sn(t, 0.7, i * 0.5)) * 120} r={44} mood={t > seal ? 'worry' : 'sly'} seed={i} />
          ))}
        </Layer>
        {t > seal && <Pop t={t} a={seal} x={960} y={170} s={96} c="#ffd2a0" edge={NAVY}>tight seal</Pop>}
      </g>
    );
  }
  const after = t > delhi - 0.3;
  const v = after
    ? fly(t, [[delhi - 0.3, 1200, 520, 1.15], [dry, 1260, 500, 1.1], [did, 900, 560, 1.12], [nobody, 600, 600, 1.3], [LE(8) + 0.6, 580, 610, 1.34]])
    : fly(t, [[L(8) - 0.4, 1300, 600, 1.1], [why + 0.3, 1100, 620, 1.12], [old, 760, 680, 1.35], [phos, 700, 700, 1.5], [today, 820, 700, 1.4], [helps, 820, 700, 1.4]]);
  const xray = pr(t, phos - 0.3, phos + 0.3);
  const shrug = after ? pr(t, nobody - 0.2, nobody + 0.3, back) * (1 - pr(t, nobody + 0.8, nobody + 1.4)) : 0;
  return (
    <g>
      <Paint />
      <g transform={`translate(960 540) rotate(${shrug * 3}) scale(${1 + shrug * 0.1}) translate(-960 -540)`}>
        <Place id="smithy" v={v} d={1}>
          <Glow x={510} y={610} r={260 + 20 * sn(t, 0.5)} c="#ffb04a" o={0.65} />
          {/* the glowing iron bloom, just out of the furnace */}
          <g transform="translate(640 880)">
            <ellipse cx={0} cy={8} rx={150} ry={20} fill="#3a2410" opacity={0.3} />
            <path d="M-120 0Q-140 -70 -80 -100Q-30 -150 40 -120Q130 -110 120 -40Q130 0 100 6Z" fill={mixc('#ff8a2a', '#7a8796', xray)} stroke={INK} strokeWidth={5} />
            <path d="M-80 -60Q-40 -100 20 -90" stroke="#ffe08a" strokeWidth={10} fill="none" opacity={1 - xray} strokeLinecap="round" />
            <Glow x={0} y={-50} r={200} c="#ffcf6a" o={(1 - xray) * 0.8} />
            {xray > 0 && [...Array(7)].map((_, i) => <Atom key={i} t={t} x={[-80, -25, 30, 85, -52, 3, 58][i]} y={i < 4 ? -28 : -76} r={21} el="P" o={pr(t, phos - 0.2 + i * 0.06, phos + 0.1 + i * 0.06)} />)}
          </g>
          {t > today - 0.4 && (
            <g transform={`translate(1000 ${mix(600, 880, pr(t, today - 0.4, today, ei))})`}>
              <ellipse cx={0} cy={8} rx={170} ry={16} fill="#3a2410" opacity={0.3} />
              <rect x={-160} y={-70} width={320} height={70} rx={10} fill="url(#pPlate)" stroke={INK} strokeWidth={5} />
              <Atom t={t} x={60} y={-36} r={22} el="P" />
            </g>
          )}
          {/* the furnace breathes out a question mark */}
          {after && t > nobody - 0.6 && (
            <g transform={`translate(560 ${560 - (t - nobody + 0.6) * 50}) scale(${pr(t, nobody - 0.6, nobody, eo)}) rotate(${sn(t, 2.2) * 6})`} opacity={cl(2.4 - (t - nobody) * 0.4)}>
              <circle cx={0} cy={60} r={90} fill="#fbf6ee" opacity={0.5} />
              <text y={90} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={300} fill="#fbf6ee" stroke="#b8a690" strokeWidth={10} paintOrder="stroke">
                ?
              </text>
            </g>
          )}
        </Place>
      </g>
      {!after && t > old && t < helps - 0.5 && <Point t={t} a={old + 0.1} b={helps - 0.3} x={proj(v, 640, 790)[0]} y={proj(v, 640, 790)[1]} dx={-140} dy={-220} s={46}>old iron</Point>}
      {!after && t > today && t < helps - 0.5 && <Point t={t} a={today} b={helps - 0.3} x={proj(v, 1000, 810)[0]} y={proj(v, 1000, 810)[1]} dx={120} dy={-200} s={46}>today</Point>}
      {!after && t > phos && <Pop t={t} a={phos} b={helps - 0.3} x={960} y={150} s={90} c={GOLD} edge={NAVY}>phosphorus</Pop>}
      {after && t < did && (
        <g transform={`translate(1060 300) scale(${popIn(t, delhi - 0.2)})`}>
          <rect x={-560} y={-110} width={1120} height={250} rx={30} fill="#fff8ea" stroke={INK} strokeWidth={6} />
          <Txt x={0} y={-50} s={44} c={NAVY}>
            A YEAR IN DELHI
          </Txt>
          {[...Array(12)].map((_, i) => {
            const wet = i >= 6 && i <= 8,
              x = -495 + i * 90,
              on = pr(t, delhi + i * 0.08, delhi + 0.3 + i * 0.08, back);
            return (
              <g key={i} transform={`translate(${x} 50) scale(${on})`}>
                <rect x={-38} y={-50} width={76} height={100} rx={14} fill={wet ? '#cfe6fa' : '#fff1c0'} stroke={INK} strokeWidth={3} />
                {wet ? (
                  <g>
                    <ellipse cx={0} cy={-8} rx={26} ry={14} fill="#8fb2d8" stroke={NAVY} strokeWidth={3} />
                    <path d="M-12 14l-4 12M0 14l-4 12M12 14l-4 12" stroke="#4a86e0" strokeWidth={4} strokeLinecap="round" />
                  </g>
                ) : (
                  <g>
                    <circle cy={0} r={20} fill="url(#pSun)" stroke="#c96a0a" strokeWidth={3} />
                  </g>
                )}
              </g>
            );
          })}
        </g>
      )}
      {after && t > little && t < did && <Pop t={t} a={little} b={did - 0.1} x={1060} y={600} s={70} c="#ffffff" edge={NAVY}>helps a little</Pop>}
      {after && t > nobody && <Pop t={t} a={nobody} x={1390} y={190} s={96} c="#ffffff" edge={NAVY} r={-4}>Nobody knows</Pop>}
    </g>
  );
};

/* ---- the terrace: a brass side table with the teacup on it ---- */
const SideTable: React.FC<{t: number; x: number; y: number; cup?: boolean; tape?: number}> = ({t, x, y, cup = true, tape = 0}) => (
  <g>
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <ellipse cx={20} cy={0} rx={150} ry={16} fill="#3a2410" opacity={0.25} stroke="none" />
      <path d="M-60 0L-20 -250H20L60 0Z" fill="url(#pBrass)" />
      <ellipse cx={0} cy={-260} rx={150} ry={28} fill="url(#pBrass)" />
      <ellipse cx={0} cy={-266} rx={124} ry={18} fill="#ffe9a0" opacity={0.6} stroke="none" />
    </g>
    {cup && <TeaCup t={t} x={x} y={y - 262} w={170} tape={tape} />}
  </g>
);
/** the sky turning: stars on arcs about a point near the top of the screen; a = how far it has turned, in degrees */
const Wheel: React.FC<{t: number; a: number; o?: number; trail?: number}> = ({t, a, o = 1, trail = 24}) => (
  <g opacity={o}>
    {[...Array(46)].map((_, i) => {
      const r = 120 + rnd(i * 3.1) * 900,
        g0 = rnd(i * 7.7) * 360,
        g = ((g0 + a) * Math.PI) / 180,
        cx = 960,
        cy = 60,
        x = cx + Math.cos(g) * r,
        y = cy + Math.sin(g) * r * 0.75;
      if (y > 620) return null;
      const g1 = ((g0 + a - trail) * Math.PI) / 180;
      return (
        <g key={i}>
          <path d={`M${cx + Math.cos(g1) * r} ${cy + Math.sin(g1) * r * 0.75}A${r} ${r * 0.75} 0 0 1 ${x} ${y}`} stroke="#fff6d8" strokeWidth={3} fill="none" opacity={0.45} strokeLinecap="round" />
          <Spark x={x} y={y} r={8 + rnd(i) * 10} c="#ffffff" />
        </g>
      );
    })}
    <Spark x={960} y={60} r={22 + 4 * sn(t, 1.3)} c="#fff6c0" />
  </g>
);

/* 9  Mrs Kapoor is not convinced. Good rust? ... anyone could also see the sky going round the Earth. */
const S9: React.FC<T> = ({t}) => {
  const conv = wd(9, 'convinced'),
    good = wd(9, 'Good'),
    bad = wd(9, 'bad'),
    shrugs = wd(9, 'shrugs'),
    gupta = wd(9, 'Gupta'),
    sky = wd(9, 'sky'),
    round = wd(9, 'round');
  const v = fly(t, [[L(9) - 0.4, 960, 640, 1.06], [conv, 840, 660, 1.22], [good + 0.3, 800, 650, 1.28], [shrugs - 0.4, 1200, 660, 1.3], [gupta - 0.2, 1100, 640, 1.2], [sky, 960, 380, 1.3], [LE(9) + 0.6, 960, 370, 1.34]]);
  const turn = pr(t, gupta, LE(9) + 1, (x) => x) * 50;
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={1}>
        <Glow x={430} y={760} r={90 + 8 * sn(t, 0.8)} c="#ffd98a" o={0.7} />
        <Glow x={850} y={760} r={90 + 8 * sn(t, 0.9, 0.3)} c="#ffd98a" o={0.7} />
        <SideTable t={t} x={960} y={1050} />
        <Who t={t} id="kapoor_cross" x={600} y={1062} gh={600} mood={t > good ? 'sly' : 'sour'} lx={0.9} />
        {t < shrugs ? <Who t={t} id="neel_explain" x={1300} y={1066} gh={600} flip mood={t > good ? 'sly' : 'calm'} /> : <Who t={t} id="neel_shrug" x={1300} y={1066} gh={600} mood={t > gupta ? 'calm' : 'sly'} sq={pr(t, shrugs, shrugs + 0.2, back) * (1 - pr(t, shrugs + 0.3, shrugs + 0.7))} />}
      </Place>
      <Wheel t={t} a={turn} o={pr(t, gupta - 0.3, gupta + 0.4)} />
      {t > good - 0.1 && <Pop t={t} a={good - 0.1} b={shrugs - 0.2} x={1200} y={240} s={92} c="#ffd2a0" edge={NAVY} r={-4}>GOOD rust?</Pop>}
      <Inset t={t} a={bad - 0.5} b={shrugs} x={600} y={250} r={170} id="bad9" bg="#e8eef4">
        <rect x={-180} y={20} width={360} height={200} fill="url(#pPlate)" />
        <g transform="translate(-130 26)">
          <Crust y={0} th={40} crack={1} n={3} x0={0} w={90} off={(i) => (i === 1 ? ((t - bad) % 1.2) / 1.2 : 0)} />
        </g>
        <g transform={`translate(0 -60) scale(${popIn(t, bad)})`}>
          <circle r={46} fill="#e5484d" stroke="#fff" strokeWidth={8} />
          <path d="M-18 -18L18 18M18 -18L-18 18" stroke="#fff" strokeWidth={11} strokeLinecap="round" />
        </g>
      </Inset>
      {t > round - 0.2 && (
        <g transform="translate(960 60)" opacity={popIn(t, round - 0.2)}>
          <path d={`M-380 120A420 300 0 0 0 380 120`} stroke="#ffffff" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="40 26" strokeDashoffset={-t * 80} />
          <path d="M380 120l-46 -6l26 -40Z" fill="#ffffff" transform="rotate(-30 380 120)" />
        </g>
      )}
    </g>
  );
};

/* 10  Then an astronomer called Aryabhata said, no. The Earth spins ... We are in the boat. */
const S10: React.FC<T> = ({t}) => {
  const ary = wd(10, 'Aryabhata'),
    no = wd(10, 'no'),
    earth = wd(10, 'Earth'),
    sit = wd(10, 'Sit'),
    trees = wd(10, 'trees'),
    slide = wd(10, 'slide'),
    stars = wd(10, 'stars'),
    we = wd(10, 'We'),
    boat2 = wd(10, 'boat', 2);
  if (t < earth - 0.2) {
    const stop = no + 0.05;
    const turn = 50 + (t < stop ? (t - L(10)) * 6 : (stop - L(10)) * 6);
    const v = knock(fly(t, [[L(10) - 0.4, 960, 370, 1.34], [no, 960, 380, 1.3]]), t, stop, 18);
    return (
      <g>
        <Paint />
        <Place id="terrace" v={v} d={1} />
        <Wheel t={t} a={turn} trail={t < stop ? 24 : 24 * (1 - pr(t, stop, stop + 0.4))} />
        {t > ary - 0.3 && (
          <g transform={`translate(960 700) scale(${popIn(t, ary - 0.3)}) rotate(${sn(t, 3) * 1.5})`}>
            <rect x={-420} y={-70} width={840} height={140} rx={60} fill="#e8c77a" stroke={INK} strokeWidth={6} />
            {[-1, 1].map((d) => (
              <circle key={d} cx={d * 420} cy={0} r={22} fill="#a8701a" stroke={INK} strokeWidth={5} />
            ))}
            <path d="M-380 -40H380M-380 40H380" stroke="#b8923e" strokeWidth={4} />
            <Txt x={0} y={24} s={66} c="#4a2a06">
              ARYABHATA
            </Txt>
          </g>
        )}
        {t > no && <Pop t={t} a={no} x={960} y={330} s={170} c="#ffffff" edge={NAVY}>NO.</Pop>}
      </g>
    );
  }
  if (t < sit - 0.2) {
    const s = earth - 0.2;
    return (
      <g>
        <Paint />
        <Space t={t} />
        <g transform={`translate(960 560) scale(${mix(0.5, 1, pr(t, s, s + 0.7, eo))})`}>
          <Earth t={t} x={0} y={0} r={320} lon={110 - (t - s) * 40} lat={20} id="e10" />
          <path d="M-430 -60A440 140 0 0 0 430 -60" stroke="#ffffff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.9} />
          <path d="M430 -60l-54 10l30 -44Z" fill="#ffffff" />
        </g>
        <Pop t={t} a={earth + 0.1} x={960} y={140} s={100} c="#ffffff" edge={NAVY}>it spins</Pop>
      </g>
    );
  }
  const pull = we - 0.25;
  if (t < pull) {
    const go = (t - sit) * 260,
      dusk = pr(t, stars - 0.3, stars + 0.4),
      v = fly(t, [[sit - 0.2, 960, 560, 1.1], [trees, 960, 520, 1.04], [stars, 960, 470, 1.04], [pull, 960, 480, 1.06]]);
    return (
      <g>
        <Paint />
        <Roll id="river" x={go} v={v} d={1} />
        <rect width={1920} height={640} fill="url(#pDusk)" opacity={dusk * 0.75} />
        <defs>
          <linearGradient id="pDusk" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#2c3f9a" />
            <stop offset=".7" stopColor="#7a6cc4" />
            <stop offset="1" stopColor="#ffb070" stopOpacity="0" />
          </linearGradient>
        </defs>
        {dusk > 0 &&
          [...Array(30)].map((_, i) => {
            const W = 2200,
              x = ((((rnd(i) * W - (t - stars) * 260 * 0.4) % W) + W) % W) - 140;
            return <Spark key={i} x={x} y={40 + rnd(i * 3) * 380} r={(6 + rnd(i * 5) * 10) * dusk} c="#ffffff" />;
          })}
        <Shimmer t={t} y0={820} y1={1080} n={50} c="#ffffff" o={0.5} />
        {/* Neel in the boat, the bank sliding past */}
        <g transform={`translate(0 ${sn(t, 2.2) * 6}) rotate(${sn(t, 3.1) * 0.8} 960 1000)`}>
          <Who t={t} id="neel_sit" x={980} y={1150} gh={560} shadow={0} />
          <Boat t={t} x={960} y={1010} L={1150} front />
        </g>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${1520 + i * 40} ${1030 + i * 12}q-60 10 -140 0`} stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.6 * Math.abs(sn(t, 0.8, i * 0.3))} strokeLinecap="round" />
        ))}
        {t > slide - 0.1 && t < stars - 0.2 && (
          <g opacity={pr(t, slide - 0.1, slide + 0.2)}>
            <path d="M1300 360H700" stroke="#ffffff" strokeWidth={16} strokeLinecap="round" />
            <path d="M660 360l50 -32v64Z" fill="#ffffff" />
            <Txt x={1000} y={320} s={56} c={NAVY}>
              the bank seems to move
            </Txt>
          </g>
        )}
        {t > stars + 0.2 && <Pop t={t} a={stars + 0.2} b={pull} x={960} y={520} s={70} c="#ffffff" edge={NAVY}>so do the stars</Pop>}
      </g>
    );
  }
  const z = pr(t, pull, pull + 1.2, eio);
  return (
    <g>
      <Paint />
      <Space t={t} />
      <g transform={`translate(960 ${mix(1500, 600, z)}) scale(${mix(3.2, 1, z)})`}>
        <Earth t={t} x={0} y={0} r={300} lon={100 - (t - pull) * 30} lat={22} id="e10b" />
        <g transform="translate(0 -300) scale(0.14)">
          <clipPath id="inboat">
            <rect x={-600} y={-700} width={1200} height={760} />
          </clipPath>
          <g clipPath="url(#inboat)">
            <Who t={t} id="neel_sit" x={20} y={190} gh={560} shadow={0} />
          </g>
          <Boat t={t} x={0} y={50} L={1150} front />
        </g>
        <path d="M-400 120A420 140 0 0 0 400 120" stroke="#ffffff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={z} />
        <path d="M400 120l-50 -14l40 -36Z" fill="#ffffff" opacity={z} />
      </g>
      {t > boat2 - 0.3 && <Pop t={t} a={boat2 - 0.3} x={960} y={140} s={96} c={GOLD} edge={NAVY}>we are in the boat</Pop>}
    </g>
  );
};

/* 11  And an eclipse? Just a shadow, he said ... Mrs Kapoor checks it on her teacup. It works. She is not pleased. */
const S11: React.FC<T> = ({t}) => {
  const ecl = wd(11, 'eclipse'),
    shadow = wd(11, 'shadow'),
    gave = wd(11, 'gave'),
    circle = wd(11, 'circle'),
    three = wd(11, 'three'),
    six = wd(11, 'six'),
    width = wd(11, 'width'),
    mrs = wd(11, 'Mrs'),
    works = wd(11, 'works'),
    pleased = wd(11, 'pleased');
  if (t < gave - 0.2) {
    const m = pr(t, ecl, shadow + 0.3, eio),
      mx = mix(1760, 1480, m),
      my = mix(300, 560, m),
      dark = cl((1 - Math.abs(my - 560) / 130) * (mx < 1560 ? 1 : 0.4)) * pr(t, shadow - 0.4, shadow + 0.3);
    return (
      <g>
        <Paint />
        <Space t={t} dx={-(t - L(11)) * 10} />
        <Sun t={t} x={240} y={560} r={150} />
        <path d="M960 450L1900 535V585L960 670Z" fill="#1a2a6a" opacity={0.28} />
        <path d="M960 450L1900 535M960 670L1900 585" stroke="#ffffff" strokeWidth={3} strokeDasharray="12 10" opacity={0.5} />
        <Earth t={t} x={960} y={560} r={110} lon={60 - (t - L(11)) * 20} lat={10} id="e11" dark={0.35} />
        <Moon t={t} x={mx} y={my} r={60} dark={dark} mood={dark > 0.5 ? 'shock' : 'calm'} />
        <Txt x={1700} y={1020} s={40} c={NAVY}>
          not to scale
        </Txt>
        <Pop t={t} a={ecl} b={shadow - 0.1} x={960} y={170} s={92} c="#ffffff" edge={NAVY}>an eclipse?</Pop>
        {t > shadow && <Pop t={t} a={shadow} x={960} y={170} s={92} c={GOLD} edge={NAVY}>just a shadow</Pop>}
        {t > shadow + 0.3 && <Point t={t} a={shadow + 0.3} x={1300} y={600} dx={0} dy={230} s={42}>Earth's shadow</Point>}
      </g>
    );
  }
  if (t < mrs - 0.2) {
    // the rim of a circle, rolled out along a line, is a little more than three of its widths
    const D = 300,
      x0 = 330,
      roll = pr(t, circle, width + 0.2, eio),
      cx = x0 + roll * Math.PI * D,
      ang = (roll * 360) % 360,
      Y = 720;
    return (
      <g>
        <Paint />
        <Place id="terrace" v={{cx: 960 + sn(t, 8) * 20, cy: 560, z: 1.3}} d={1} />
        <rect width={1920} height={1080} fill="#fff6e8" opacity={0.32} />
        <rect x={x0 - 20} y={Y} width={Math.PI * D + 40} height={14} rx={7} fill={NAVY} opacity={0.25} />
        <rect x={x0} y={Y - 5} width={roll * Math.PI * D} height={10} rx={5} fill="#e0a030" stroke={INK} strokeWidth={3} />
        {[1, 2, 3].map((k) =>
          roll * Math.PI * D >= k * D - 2 ? (
            <g key={k}>
              <path d={`M${x0 + k * D} ${Y - 30}V${Y + 40}`} stroke={NAVY} strokeWidth={5} />
              <Txt x={x0 + k * D - D / 2} y={Y + 90} s={56} c={NAVY}>
                {String(k)}
              </Txt>
            </g>
          ) : null,
        )}
        <path d={`M${x0} ${Y - 30}V${Y + 40}`} stroke={NAVY} strokeWidth={5} />
        <g transform={`translate(${cx} ${Y - D / 2 - 5}) rotate(${ang})`}>
          <circle r={D / 2} fill="#fff8ea" fillOpacity={0.5} stroke="#e0a030" strokeWidth={14} />
          <circle r={D / 2} fill="none" stroke={INK} strokeWidth={3} />
          <path d={`M${-D / 2} 0H${D / 2}`} stroke={SAPPHIRE} strokeWidth={8} strokeLinecap="round" />
          <circle cx={0} cy={D / 2} r={12} fill="#e5484d" stroke={INK} strokeWidth={3} />
        </g>
        {t > three - 0.1 && <Pop t={t} a={three - 0.1} x={960} y={200} s={110} c={GOLD} edge={NAVY}>3.1416 × width</Pop>}
        {roll >= 1 && <Point t={t} a={width + 0.2} x={x0 + 3 * D + 0.1416 * D / 2} y={Y} dx={60} dy={-170} s={42}>0.1416</Point>}
      </g>
    );
  }
  const v = fly(t, [[mrs - 0.2, 900, 640, 1.2], [works, 960, 640, 1.3], [pleased, 860, 620, 1.34], [LE(11) + 0.6, 840, 620, 1.38]]);
  const cross = t > pleased - 0.2,
    [px, py] = hand('kapoor_cup', 700, 1062, 600, ...HANDS.cupPinch),
    unwrap = pr(t, mrs + 0.6, works - 0.2, eio);
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={1}>
        <SideTable t={t} x={1000} y={1050} tape={1 - unwrap} />
        {!cross && <Who t={t} id="kapoor_cup" x={700} y={1062} gh={600} mood="calm" lx={0.9} ly={0.5} />}
        {cross && <Who t={t} id="kapoor_cross" x={700} y={1062} gh={600} mood="sour" lx={0.7} />}
        {!cross && (
          <g>
            <path d={`M${px} ${py}Q${mix(px + 60, 1000, unwrap)} ${mix(py + 120, 620, unwrap)} ${mix(1000, 1346, unwrap)} ${mix(724, 600, unwrap)}`} stroke="#e0a030" strokeWidth={5} fill="none" />
            {unwrap > 0.6 && <circle cx={1000} cy={600} r={9} fill="#e5484d" stroke={INK} strokeWidth={3} />}
            {unwrap > 0.3 &&
              [0, 1, 2].map((k) => (
                <g key={k} opacity={pr(t, works - 1.2 + k * 0.25, works - 0.9 + k * 0.25)}>
                  <rect x={1000 + k * 110} y={608} width={106} height={16} rx={8} fill={k % 2 ? '#7aa8f0' : SAPPHIRE} stroke={INK} strokeWidth={3} />
                  <Txt x={1053 + k * 110} y={660} s={40} c={NAVY}>
                    {String(k + 1)}
                  </Txt>
                </g>
              ))}
          </g>
        )}
      </Place>
      {t > works && (
        <g transform={`translate(1450 300) scale(${popIn(t, works)})`}>
          <circle r={90} fill="#3fbf6a" stroke="#fff" strokeWidth={10} />
          <path d="M-40 0L-10 34L44 -30" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {t > pleased && <Pop t={t} a={pleased} x={1450} y={520} s={80} c="#ffffff" edge={NAVY} r={-4}>not pleased</Pop>}
    </g>
  );
};

/* a round badge that floats in the sky */
const Badge: React.FC<{t: number; x: number; y: number; s: number; kind: 'metal' | 'numbers' | 'stars'}> = ({t, x, y, s, kind}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 2.3, x * 0.001) * 8}) scale(${s})`}>
      <Glow x={0} y={0} r={240} c="#fff2b0" o={0.7} />
      <circle r={150} fill="#fff8ea" stroke={INK} strokeWidth={7} />
      <circle r={134} fill="none" stroke={GOLD} strokeWidth={10} />
      {kind === 'metal' && <Pillar t={t} x={0} y={100} h={200} />}
      {kind === 'numbers' && (
        <g>
          <circle r={70} fill="none" stroke="#e0a030" strokeWidth={10} />
          <path d="M-70 0H70" stroke={SAPPHIRE} strokeWidth={8} />
          <Txt x={0} y={122} s={46} c={NAVY}>
            3.1416
          </Txt>
        </g>
      )}
      {kind === 'stars' && <Earth t={t} x={0} y={0} r={90} lon={80 - t * 20} id={'eb' + Math.round(x)} />}
      <Txt x={0} y={-176} s={52} c={NAVY}>
        {kind}
      </Txt>
    </g>
  );

/* 12  Metal, numbers, stars ... even when it is backwards. Especially then. */
const S12: React.FC<T> = ({t}) => {
  const metal = wd(12, 'Metal'),
    numbers = wd(12, 'numbers'),
    stars = wd(12, 'stars'),
    tire = wd(12, 'tireless'),
    trick = wd(12, 'trick'),
    look = wd(12, 'Look'),
    believe = wd(12, 'believe'),
    back = wd(12, 'backwards'),
    esp = wd(12, 'Especially');
  const flip = pr(t, back - 0.3, back + 0.6, eio);
  const v = fly(t, [[L(12) - 0.4, 960, 500, 1.04], [tire, 960, 480, 1.06], [look, 880, 620, 1.3], [believe, 900, 620, 1.3], [back, 960, 560, 1.1], [LE(12) + 0.6, 960, 560, 1.14]]);
  const mx = mix(600, PX, pr(t, look - 0.3, look + 0.6, eio)),
    my = mix(400, 650, pr(t, look - 0.3, look + 0.6, eio));
  return (
    <g>
      <Paint />
      <g transform={`rotate(${flip * 180} 960 540)`}>
        {/* more sky and more stone, for the corners while it turns */}
        {flip > 0 && flip < 1 && (
          <g>
            <rect x={-300} y={-700} width={2520} height={1300} fill="#62a7e6" />
            <rect x={-300} y={600} width={2520} height={1200} fill="#d2b591" />
          </g>
        )}
        <Place id="qutb" v={v} d={1}>
          <Clouds t={t} y={160} n={3} c="#ffffff" o={0.5} v={18} />
          <Pillar t={t} x={PX} y={PY} h={PH} glow={pr(t, look, look + 0.5) * 0.8} />
          <Who t={t} id={t > believe ? 'neel_shrug' : 'neel_explain'} x={420} y={1075} gh={600} />
          <Who t={t} id="kapoor_cross" x={1400} y={1072} gh={600} mood={t > esp ? 'happy' : 'calm'} lx={-0.8} />
        </Place>
        {[0, 1, 2].map((i) => {
          const a = [metal, numbers, stars][i],
            gone = pr(t, look - 0.6, look - 0.1);
          return <Badge key={i} t={t} x={[400, 1180, 1560][i]} y={mix(300, 230, pr(t, trick, trick + 0.6))} s={popIn(t, a - 0.1) * 0.78 * (1 - gone)} kind={(['metal', 'numbers', 'stars'] as const)[i]} />;
        })}
        {t > tire - 0.1 && t < look - 0.2 && (
          <g transform={`translate(960 ${mix(930, 900, pr(t, trick, trick + 0.6))}) scale(${popIn(t, tire - 0.1) * (1 - pr(t, look - 0.5, look - 0.2))})`}>
            <path d="M-560 -60H560L520 0L560 60H-560L-520 0Z" fill="#e5484d" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <Txt x={0} y={20} s={56}>
              an age of tireless creativity
            </Txt>
          </g>
        )}
        {t > look - 0.3 && (
          <g opacity={pr(t, look - 0.3, look)}>
            <Magnifier x={mx} y={my} r={190} a={40} id="mg12">
              <g transform={`scale(2.2) translate(${-mx} ${-my})`}>
                <Place id="qutb" v={v} d={1}>
                  <Pillar t={t} x={PX} y={PY} h={PH} />
                </Place>
              </g>
            </Magnifier>
          </g>
        )}
      </g>
      {t > believe && t < back && <Pop t={t} a={believe} b={back} x={960} y={180} s={90} c="#ffffff" edge={NAVY}>believe what you find</Pop>}
      {t > back + 0.5 && <Pop t={t} a={back + 0.5} x={960} y={170} s={100} c={GOLD} edge={NAVY}>even backwards</Pop>}
    </g>
  );
};

/* 13  So Neel comes back with a plan ... Bridges are made of it, and many are never painted. */
const S13: React.FC<T> = ({t}) => {
  const plan = wd(13, 'plan'),
    modern = wd(13, 'modern'),
    weather = wd(13, 'weathering'),
    copper = wd(13, 'copper'),
    phos = wd(13, 'phosphorus'),
    seals = wd(13, 'seals'),
    bridges = wd(13, 'Bridges'),
    never = wd(13, 'never'),
    painted = wd(13, 'painted');
  const v = fly(t, [[L(13) - 0.4, 700, 640, 1.08], [plan, 760, 620, 1.12], [modern, 900, 480, 1.25], [weather, 960, 440, 1.35], [copper - 0.2, 960, 460, 1.3], [bridges - 0.3, 700, 460, 1.3], [never, 1250, 470, 1.32], [LE(13) + 0.6, 1300, 480, 1.36]]);
  const sweep = pr(t, bridges - 0.2, never, lin),
    bt = t - painted,
    brush = t > never - 0.6;
  const bxp = bt < 0 ? mix(-200, 1150, pr(t, never - 0.6, painted, ei)) : 1150 - bt * 1100,
    byp = bt < 0 ? mix(160, 300, pr(t, never - 0.6, painted, ei)) : 300 - bt * 500 - bt * bt * 300;
  return (
    <g>
      <Paint />
      <Place id="bridge" v={v} d={1}>
        <Clouds t={t} y={150} n={3} c="#ffffff" o={0.5} v={18} />
        {sweep > 0 && sweep < 1 && <Glow x={mix(160, 1700, sweep)} y={mix(520, 520, sweep) - Math.sin(sweep * Math.PI) * 150} r={200} c="#fff6c0" o={0.9} />}
        <Shimmer t={t} y0={640} y1={860} x0={500} x1={1700} n={40} c="#ffffff" o={0.45} />
        <Who t={t} id={t > never - 0.2 || (t > seals - 0.1 && t < bridges - 0.3) ? 'neel_shrug' : 'neel_explain'} mood={t > seals - 0.1 && t < bridges - 0.3 ? 'happy' : 'calm'} sq={pr(t, seals - 0.1, seals + 0.1, back) * (1 - pr(t, seals + 0.2, seals + 0.6))} x={mix(-100, 520, pr(t, L(13) - 0.4, plan, eo)) + pr(t, modern, bridges, eio) * 360} y={1078} gh={600} />
        {t > bridges - 0.8 && <Who t={t} id="kapoor_point" x={mix(2300, 1720, pr(t, bridges - 0.8, bridges, eo))} y={1072} gh={600} mood={t > painted ? 'happy' : 'sly'} lx={-1} ly={-0.3} />}
      </Place>
      {t > plan - 0.2 && t < modern + 0.3 && (
        <g transform={`translate(1300 360) rotate(${-4 + sn(t, 3)}) scale(${popIn(t, plan - 0.2) * (1 - pr(t, modern, modern + 0.3))})`}>
          <rect x={-330} y={-220} width={660} height={440} rx={14} fill="#2f6bc4" stroke={INK} strokeWidth={6} />
          {[...Array(8)].map((_, i) => (
            <path key={i} d={`M${-330 + i * 82} -220V220M-330 ${-220 + i * 62}H330`} stroke="#5f93e0" strokeWidth={2} />
          ))}
          <g opacity={0.95}>
            <Gate t={t} x={-263} y={200} s={0.32} rust={1} />
          </g>
          <Txt x={0} y={-172} s={44} c="#ffffff">
            THE PLAN
          </Txt>
        </g>
      )}
      {t > weather - 0.1 && t < copper - 0.3 && <Point t={t} a={weather - 0.1} b={copper - 0.3} x={proj(v, 960, 362)[0]} y={proj(v, 960, 362)[1]} dx={0} dy={-170} s={50}>weathering steel</Point>}
      <Inset t={t} a={copper - 0.3} b={bridges - 0.2} x={1400} y={380} r={250} id="ws13" bg="#e8f4ff">
        <rect x={-260} y={-260} width={520} height={520} fill="#dfeefa" />
        <g transform="translate(-260 60)">
          <Plate y={0} />
          <Seal y={0} th={40} x0={0} x1={520} gap={1 - pr(t, seals - 0.2, seals + 0.6, eio)} glow={t > seals + 0.4 ? 0.5 : 0} />
        </g>
        <Atom t={t} x={-90} y={mix(-300, -100, pr(t, copper - 0.2, copper + 0.3, ei))} r={46} el="Cu" />
        <Atom t={t} x={90} y={mix(-300, -100, pr(t, phos - 0.2, phos + 0.3, ei))} r={46} el="P" />
      </Inset>
      {brush && bt < 1.4 && (
        <g>
          <Brush x={bxp} y={byp} a={bt < 0 ? -40 : -40 - bt * 400} s={1.2} c={GOLD} />
        </g>
      )}
      {t > painted + 0.1 && (
        <g transform={`translate(1150 330) scale(${popIn(t, painted + 0.1)})`}>
          <circle r={60} fill="#e5484d" stroke="#fff" strokeWidth={8} />
          <path d="M-24 -24L24 24M24 -24L-24 24" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
        </g>
      )}
      {t > never && <Pop t={t} a={never} x={760} y={170} s={90} c="#ffffff" edge={NAVY}>no paint</Pop>}
    </g>
  );
};

/* 14  A month later, Mrs Kapoor stands at her new gate. It is brown. It is rusty ... Call me in sixteen hundred years. */
const S14: React.FC<T> = ({t}) => {
  const month = wd(14, 'month'),
    brown = wd(14, 'brown'),
    rusty = wd(14, 'rusty'),
    comp = wd(14, 'Completely'),
    perfect = wd(14, 'Perfect'),
    call = wd(14, 'Call'),
    years = wd(14, 'years'),
    end = LE(14);
  const v = fly(t, [[L(14) - 0.4, 980, 600, 1.03], [brown, 900, 580, 1.12], [comp, 760, 520, 1.28], [perfect, 900, 600, 1.18], [call, 840, 480, 1.3], [years + 0.4, 1060, 560, 1.18], [end + 6, 1060, 555, 1.22]]);
  const proud = t > perfect - 0.1,
    land = rusty + 0.2,
    bx = mix(1900, GX + (GW / 2) * GS + 30, pr(t, rusty - 0.8, land, eo)),
    by = mix(150, 230, pr(t, rusty - 0.8, land, eo)) - (t < land ? Math.sin(pr(t, rusty - 0.8, land) * Math.PI) * 100 : Math.abs(sn(t - land, 1.3)) * (t > end ? 14 : 0));
  return (
    <g>
      <Paint />
      <Place id="drive" v={v} d={1}>
        <Gate t={t} x={GX} y={GY} s={GS} rust={pr(t, L(14) - 0.4, brown, eio) * 0.4 + 0.6} shine={pr(t, comp - 0.1, comp + 1.8, lin) < 1 ? pr(t, comp - 0.1, comp + 1.8, lin) : (((t - end) / 3) % 1 + 1) % 1} />
        <Car x={1640} y={1075} s={0.95} />
        <Bird t={t} x={bx} y={by} s={1.1} flap={t < land ? 1 : 0} flip />
        <Who t={t} id={proud ? 'kapoor_proud' : 'kapoor_cross'} x={1290} y={1072} gh={610} mood={proud ? 'happy' : t > rusty ? 'sly' : t > brown ? 'shock' : 'calm'} lx={-0.9} sq={proud ? pr(t, perfect - 0.1, perfect + 0.15, back) * (1 - pr(t, perfect + 0.3, perfect + 0.8)) : 0} />
        <ellipse cx={620} cy={1040} rx={150} ry={14} fill="#ffffff" opacity={0.15 + 0.12 * sn(t, 1.6)} />
      </Place>
      <Motes t={t} n={30} c="#fff3c0" o={0.6} />
      {t < brown && (
        <g transform={`translate(1380 150) scale(${popIn(t, L(14) - 0.2) * (1 - pr(t, brown - 0.3, brown))})`}>
          <Card x={0} y={0} w={560} text="A MONTH LATER" s={60} />
        </g>
      )}
      {t > brown && t < perfect - 0.2 && <Pop t={t} a={brown} b={perfect - 0.2} x={1500} y={200} s={86} c="#ffb070" edge={NAVY}>{t > rusty ? 'rusty!' : 'brown'}</Pop>}
      {t > perfect && t < call && <Pop t={t} a={perfect} b={call} x={1520} y={260} s={110} c={GOLD} edge={NAVY} r={-5}>Perfect.</Pop>}
      <Confetti t={t} a={perfect} x={1290} y={400} n={60} v={1100} life={2.6} />
      {t > years && <Pop t={t} a={years} b={end + 2.1} x={600} y={960} s={80} c="#ffffff" edge={NAVY}>see you in 1600 years</Pop>}
      <Recap
        t={t}
        a={end + 2.2}
        rows={['Iron rusts when it meets oxygen and water.', 'Loose rust flakes off; a tight rust skin protects.', 'Iron pillar: Chandragupta II, Gupta age.', 'Aryabhata: the Earth spins on its axis.', 'Eclipses are shadows. Round a circle: 3.1416 × width.']}
      />
    </g>
  );
};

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
