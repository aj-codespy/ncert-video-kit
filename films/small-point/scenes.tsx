// "How Can One Small Dot Cost a Fortune?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, Glow, L, LE, Layer, Motes, Pic, Place, Poof, Roll, Sparks, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Big, Bill, Card, Cup, DCOL, Desk, Dot, GOLD, Gleam, Guest, Hop, INK, Lock, NAVY, PLUM, Paint, Plate, ROSE, ROYAL, Room, Rupee, SAFF, Shade, Shafts, Stack, Ten, Tick, Who, at, fade, popIn} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** a painted place with everything pinned to it (positions read off work/check/place_<id>.jpg) */
const Set: React.FC<{id: string; v: View; children?: any}> = ({id, v, children}) => (
  <Place id={id} v={v} d={1}>
    {children}
  </Place>
);
/** a point rotated about (0,0) by a degrees */
const rot = (x: number, y: number, a: number): [number, number] => {
  const r = (a * Math.PI) / 180;
  return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)];
};
/** a small comma that sits on the floor between digits */
const Comma: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 150, o = 1}) =>
  o <= 0 ? null : (
    <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="url(#gGoldV)" stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={cl(o)} transform={`scale(1)`}>
      ,
    </text>
  );

/* ---------- the tea trolley beside Mrs Kapoor (scenes 0 and 14) ---------- */
const KX = 800,
  KY = 1050,
  KH = 860;
const TROLLEY_Y = 664;
const Trolley: React.FC = () => (
  <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <Shade x={1080} y={1052} w={360} />
    {[950, 1200].map((x) => (
      <g key={x}>
        <rect x={x - 7} y={TROLLEY_Y} width={14} height={370} fill="url(#gGoldV)" />
        <circle cx={x} cy={1040} r={14} fill="#5a3a40" />
      </g>
    ))}
    <rect x={930} y={870} width={290} height={18} rx={6} fill="url(#gGoldH)" />
    <path d={`M920 ${TROLLEY_Y}H1230L1222 ${TROLLEY_Y + 22}H928Z`} fill="url(#gIvory)" />
    <path d={`M920 ${TROLLEY_Y}H1230`} stroke={GOLD} strokeWidth={5} />
    <Cup t={0} x={1150} y={862} s={0.55} steam={0} tea={0} />
  </g>
);

/* 0  The tea was excellent. The bill said one lakh rupees. Mrs Kapoor put her cup down very slowly, as if it might go off. */
const S0: React.FC<T> = ({t}) => {
  const bill = wd(0, 'bill'),
    lakh = wd(0, 'lakh'),
    cup = wd(0, 'cup'),
    off = wd(0, 'off');
  const lean = 9 * pr(t, cup, off + 0.05, eio),
    k = (KH / 1425) * 0.95,
    [hx, hy] = rot((548 - 355) * k, (505 - 1245) * k, lean);
  const v = fly(t, [
    [0, 860, 470, 1.5],
    [bill - 0.2, 900, 500, 1.42],
    [bill + 0.7, 1030, 640, 1.12],
    [lakh - 0.1, 1060, 700, 1.2],
    [lakh + 0.45, 1100, 680, 1.45],
    [cup - 0.2, 1060, 690, 1.42],
    [cup + 0.8, 960, 640, 1.5],
    [off, 990, 660, 1.55],
    [LE(0) + 0.8, 990, 650, 1.52],
  ]);
  const roll = pr(t, bill + 0.35, bill + 1.3, eo),
    bx = mix(1700, 1095, pr(t, bill - 0.1, bill + 0.4, eo)),
    blen = mix(0.3, 1.1, roll),
    bs = 0.5,
    shock = t > lakh;
  return (
    <g>
      <Paint />
      <Set id="lounge" v={v}>
        <Shafts t={t} x={1150} y={-60} n={4} a={32} o={0.2} w={110} />
        <Trolley />
        {t > bill - 0.2 && <Bill t={t} x={bx} y={TROLLEY_Y + (560 * blen * bs) / 2 + 6} s={bs} amount="₹1,00,000" col={shock ? '#c8323c' : NAVY} len={blen} gold={shock ? 0.7 * fade(t, lakh, lakh + 1.4) : 0} a={sn(t, 3) * 0.6} />}
        <Who t={t} id="kapoor_sit" x={KX} y={KY} h={KH} a={lean} mood={t < wd(0, 'excellent') ? 'shut' : t < bill + 0.2 ? 'smug' : t < lakh ? 'calm' : t < cup ? 'shock' : 'worry'} lx={t > bill ? 0.8 : 0.2} ly={t > cup ? 0.85 : t > bill ? 0.6 : 0} />
        <Cup t={t} x={KX + hx} y={KY + hy + 6} s={0.62} steam={1 - pr(t, lakh, lakh + 0.6)} tilt={sn(t, 0.9) * (t > lakh && t < cup ? 2.5 : 0.4)} />
        {t > off && <Poof t={t} a={off} x={KX + hx} y={KY + hy + 6} r={60} n={8} c="#fff6d8" />}
        {t > off && [0, 1, 2].map((i) => <Gleam key={i} t={t} x={KX + hx + (i - 1) * 50} y={KY + hy - 30 - i * 10} r={22} a={off + i * 0.08} per={9} />)}
        {t > cup && [0, 1].map((i) => <path key={i} d={`M${KX + 25 + i * 18} ${KY - 690 + ((t * 40 + i * 20) % 50)}q6 9 0 12q-6 -3 0 -12`} fill="#bfe6ff" stroke="#6aa6c8" strokeWidth={1.5} opacity={0.9} />)}
        <Motes t={t} n={30} c="#fff0b8" o={0.6} r={3} />
      </Set>
      <Card t={t} a={lakh} b={cup - 0.2} x={1420} y={300} s={66} text="1 lakh!" fg="#c8323c" tail={-80} r={-3} />
    </g>
  );
};

/* 1  Mr Bhalla runs the hotel ... What harm can a dot do? */
const S1: React.FC<T> = ({t}) => {
  const marble = wd(1, 'marble'),
    chand = wd(1, 'chandelier'),
    car = wd(1, 'car'),
    tea = wd(1, 'tea'),
    thou = wd(1, 'thousand'),
    printer = wd(1, 'printer'),
    dot = wd(1, 'dot'),
    smile = wd(1, 'smiles'),
    only = wd(1, 'only'),
    harm = wd(1, 'harm'),
    dot3 = wd(1, 'dot', 3);
  const v = fly(t, [
    [L(1) - 0.3, 960, 700, 1.22],
    [marble - 0.2, 980, 640, 1.3],
    [chand, 960, 380, 1.4],
    [car + 0.3, 960, 360, 1.45],
    [thou - 0.1, 980, 590, 1.18],
    [printer, 900, 580, 1.16],
    [dot + 0.2, 760, 525, 1.36],
    [smile + 0.2, 820, 530, 1.3],
    [harm, 760, 525, 1.3],
    [LE(1) + 0.6, 660, 505, 1.38],
  ]);
  const bow = t < tea,
    BX = 960,
    BY = 1056,
    BH = 900;
  const [px, py] = at('bhalla_smile', BX, BY, BH, 905, 445),
    swing = sn(t, 2.4) * 2 + (t > car ? Math.sin((t - car) * 6) * Math.exp(-(t - car) * 1.2) * 4 : 0);
  const bl = pr(t, printer - 0.3, printer + 0.4, back),
    gx = 430 + 62 * 0.75,
    gy = 620 + 230 * 0.75 - 22,
    mp = pr(t, dot - 0.5, dot, eio),
    mx = mix(gx - 220, gx, mp),
    my = mix(gy - 160, gy, mp);
  return (
    <g>
      <Paint />
      <Set id="lobby" v={v}>
        <g transform={`rotate(${swing} 960 0)`}>
          {[...Array(14)].map((_, i) => (
            <Gleam key={i} t={t} x={800 + rnd(i) * 330} y={140 + rnd(i * 3) * 220} r={18 + rnd(i * 7) * 14} a={rnd(i * 5) * 3} per={1.6 + rnd(i) * 1.4} />
          ))}
        </g>
        {t > marble && [0, 1, 2, 3].map((i) => <Gleam key={i} t={t} x={[200, 470, 1450, 1720][i]} y={[520, 470, 470, 520][i]} r={36} a={marble + i * 0.12} per={2.2} />)}
        {t > car - 0.3 && (
          <g opacity={fade(t, car - 0.3, thou - 0.3)} transform={`translate(960 205) scale(${popIn(t, car - 0.3)})`}>
            <path d="M-190 40V0Q-180 -20 -130 -26L-80 -80Q-60 -96 -20 -96H60Q90 -96 112 -74L150 -28Q190 -24 196 0V40Z" fill="#ffffff" fillOpacity={0.25} stroke="#ffffff" strokeWidth={8} strokeDasharray="22 14" strokeLinejoin="round" />
            {[-110, 120].map((x) => (
              <circle key={x} cx={x} cy={44} r={34} fill="#ffffff" fillOpacity={0.3} stroke="#ffffff" strokeWidth={8} strokeDasharray="16 10" />
            ))}
          </g>
        )}
        <Card t={t} a={car} b={thou - 0.3} x={1300} y={150} s={52} text="a car!" tail={-90} />
        <Who t={t} id="bhalla_bow" x={BX} y={BY} h={BH} o={bow ? 1 : 0} seed={0.7} />
        <Who t={t} id="bhalla_smile" x={BX} y={BY} h={BH} o={bow ? 0 : 1} mood={t > harm ? 'laugh' : t > smile ? 'happy' : 'calm'} lx={t > printer && t < smile ? -0.7 : 0} seed={0.7} />
        {!bow && (
          <g>
            <Cup t={t} x={px - 6} y={py - 8} s={0.6} />
            <g transform={`translate(${px + 40} ${py - 30}) rotate(${12 + sn(t, 1.7) * 6})`}>
              <path d="M0 0L18 40" stroke={INK} strokeWidth={3} />
              <Plate x={40} y={70} s={34} text="₹1,000" c="#fffaf0" />
            </g>
          </g>
        )}
        {t > printer - 0.3 && (
          <g transform={`translate(${430} ${620}) scale(${bl}) translate(${-430} ${-620})`}>
            <g transform={`translate(430 620) scale(.75)`}>
              <Bill t={t} x={0} y={0} amount=" " />
              <text x={40} y={230} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={72} fill={NAVY}>
                ₹1,000
              </text>
              <text x={84} y={230} fontFamily={fontFamily} fontWeight={800} fontSize={72} fill={NAVY}>
                00
              </text>
            </g>
          </g>
        )}
        {t > dot - 0.5 && t < only + 0.2 && (
          <g opacity={fade(t, dot - 0.5, only)} transform={`translate(${mx} ${my})`}>
            <circle r={46} fill="#fffbe6" fillOpacity={0.35} stroke="#3b1d2a" strokeWidth={12} />
            <circle r={46} fill="none" stroke={GOLD} strokeWidth={7} />
            <path d="M34 34L96 96" stroke="#5a3a40" strokeWidth={20} strokeLinecap="round" />
            <circle r={13} fill="none" stroke="#c8323c" strokeWidth={4} strokeDasharray="6 5" opacity={pr(t, dot, dot + 0.2)} />
          </g>
        )}
        {t > harm - 0.1 && <Dot t={t} x={gx} y={gy + 2 - Math.abs(sn(t, 0.7)) * 4 * pr(t, dot3, dot3 + 0.3)} r={15 * popIn(t, harm - 0.1)} mood={t > dot3 ? 'worry' : 'calm'} lx={0.6} ly={-0.4} />}
        <Motes t={t} n={34} c="#fff3c0" o={0.6} r={3} />
      </Set>
      <Card t={t} a={dot + 0.1} b={only + 0.3} x={820} y={170} s={56} text="no dot!" fg="#c8323c" r={-4} />
    </g>
  );
};

/* 2  His niece Zoya looks up from her homework ... One thousand becomes one lakh. */
const S2: React.FC<T> = ({t}) => {
  const up = wd(2, 'up'),
    without = wd(2, 'without'),
    point = wd(2, 'point'),
    two = wd(2, 'two'),
    join = wd(2, 'join'),
    whole = wd(2, 'whole'),
    one = wd(2, 'one'),
    lakh = wd(2, 'lakh');
  const v = fly(t, [
    [L(2) - 0.3, 1330, 780, 1.45],
    [up + 0.2, 1340, 720, 1.4],
    [without - 0.1, 1280, 700, 1.3],
    [without + 0.8, 900, 680, 1.12],
    [point + 0.6, 960, 700, 1.2],
    [join + 0.6, 880, 720, 1.24],
    [one, 900, 700, 1.18],
    [LE(2) + 0.6, 920, 680, 1.22],
  ]);
  const Y = 1010,
    H = 170;
  const xs = [360, 525, 690, 855];
  const jp = pr(t, join - 0.1, join + 0.9, eio),
    after = [mix(1060, 1020, jp), mix(1225, 1185, jp)];
  const dotGone = pr(t, point + 0.05, point + 0.8, ei),
    dx = mix(960, 1500, dotGone),
    dy = mix(940, 200, dotGone) - Math.sin(dotGone * Math.PI) * 260;
  return (
    <g>
      <Paint />
      <Set id="lounge" v={v}>
        <Shafts t={t} x={1200} y={-60} n={4} a={30} o={0.18} />
        <g transform="translate(1250 1052) scale(1.5)" stroke={INK} strokeWidth={3} strokeLinejoin="round">
          <Shade x={0} y={4} w={230} />
          <path d="M-110 0L-80 -40H100L120 0Z" fill="#ffffff" />
          <path d="M5 -40V0" stroke="#c8b8a0" />
          <path d="M-90 -14H-10M-80 -26H-14M20 -14H100M24 -26H96" stroke="#9fb4e0" strokeWidth={3} />
          <text x={-46} y={-8} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={22} fill={NAVY} stroke="none" transform="skewX(-20)">
            1,000.00
          </text>
        </g>
        <Who t={t} id="zoya_sit" x={1530} y={1056} h={900} mood={t > lakh ? 'smug' : t > without ? 'calm' : 'calm'} lx={t < up ? -0.7 : t < without ? -0.2 : -0.8} ly={t < up ? 0.8 : t < without ? -0.6 : 0.1} seed={0.2} />
        {xs.map((x, i) => (
          <Guest key={i} t={t} ch={i ? '0' : '1'} x={x} y={Y} h={H * popIn(t, without + i * 0.1)} col={i ? 'plum' : 'royal'} seed={i + 1} lx={0.5} mood={t > lakh ? 'laugh' : 'calm'} bag={false} />
        ))}
        <Comma x={426} y={Y - 36} s={210} o={popIn(t, without + 0.05)} />
        <Comma x={773} y={Y - 36} s={210} o={popIn(t, lakh - 0.05)} />
        {t > lakh - 0.05 && <Poof t={t} a={lakh - 0.05} x={773} y={Y - 30} r={70} n={8} c="#fff3c0" />}
        {after.map((x, i) => (
          <Guest key={i} t={t} ch="0" x={x} y={Y} h={H * popIn(t, without + 0.45 + i * 0.1)} col="teal" seed={i + 7} lx={-0.5} go={t > join - 0.1 && t < join + 0.9 ? 1 : 0} mood={t > two && t < join ? 'shock' : t > lakh ? 'laugh' : 'calm'} bag={false} />
        ))}
        {t > two && t < join + 0.4 && after.map((x, i) => <circle key={i} cx={x} cy={Y - 130} r={110} fill="none" stroke={GOLD} strokeWidth={8} strokeDasharray="20 14" opacity={fade(t, two, join + 0.2)} />)}
        {dotGone < 1 && <Dot t={t} x={dx} y={dy} r={50 * popIn(t, without + 0.4)} mood={t > point - 0.4 ? 'shock' : 'happy'} legs={dotGone === 0} a={dotGone * 540} />}
        {t > whole && (
          <g opacity={fade(t, whole, LE(2) + 2)}>
            <path d={`M290 ${Y + 18}V${Y + 34}H${after[1] + 70}V${Y + 18}`} fill="none" stroke={GOLD} strokeWidth={10} strokeLinejoin="round" strokeDasharray={`${pr(t, whole, whole + 0.6) * 1100} 2000`} />
          </g>
        )}
        <Motes t={t} n={26} c="#fff0b8" o={0.55} r={3} />
      </Set>
      <Card t={t} a={lakh} x={800} y={250} s={74} text="1 lakh" tail={-40} />
      <Card t={t} a={one + 0.05} b={lakh - 0.1} x={800} y={250} s={74} text="1000 × 100" />
    </g>
  );
};

/* 3  How? Think of a number as a hotel ... Each room is ten times grander than the last. */
const ROOMS = [
  {x: 1590, h: 170, lvl: 0, name: 'ONES', w: 'ones'},
  {x: 1430, h: 300, lvl: 1, name: 'TENS', w: 'tens'},
  {x: 1150, h: 470, lvl: 2, name: 'HUNDREDS', w: 'hundreds'},
  {x: 650, h: 800, lvl: 3, name: 'THOUSANDS', w: 'thousands'},
];
const S3: React.FC<T> = ({t}) => {
  const hotel = wd(3, 'hotel'),
    digit = wd(3, 'digit'),
    point = wd(3, 'point'),
    rec = wd(3, 'reception'),
    left = wd(3, 'left'),
    thou = wd(3, 'thousands'),
    each = wd(3, 'each'),
    ten = wd(3, 'ten');
  const at3 = ROOMS.map((r) => wd(3, r.w));
  const v = fly(t, [
    [L(3) - 0.3, 900, 620, 1.12],
    [hotel, 960, 600, 1.08],
    [digit + 0.2, 700, 470, 1.25],
    [point, 1300, 640, 1.2],
    [rec + 0.3, 1600, 760, 1.32],
    [left + 0.1, 1500, 780, 1.35],
    [at3[1], 1350, 760, 1.35],
    [at3[2], 1120, 700, 1.3],
    [thou - 0.1, 820, 640, 1.3],
    [thou + 0.6, 760, 430, 1.32],
    [each + 0.3, 960, 570, 1.06],
    [LE(3) + 0.6, 980, 580, 1.08],
  ]);
  const dropY = kf(t, [[point - 0.2, -400], [rec, 1046]], ei),
    land = rec;
  return (
    <g>
      <Paint />
      <Set id="reception" v={v}>
        {[...Array(16)].map((_, i) => (
          <Gleam key={i} t={t} x={150 + (i % 8) * 60} y={210 + Math.floor(i / 8) * 60 + (i % 3) * 52} r={20} a={digit + rnd(i) * 0.8} per={t > digit && t < point + 0.5 ? 0.9 : 99} />
        ))}
        {t > digit && t < point + 0.6 && <rect x={128} y={176} width={518} height={214} fill="#fff3a0" opacity={0.25 * fade(t, digit, point + 0.3)} style={{mixBlendMode: 'screen'}} />}
        {ROOMS.map((r, i) => (
          <Room key={r.name} x={r.x} y={1046} h={r.h * popIn(t, at3[i], 0.45)} lvl={r.lvl} label={r.name} ls={r.lvl >= 2 ? 44 : 34} glow={t > ten ? 0.5 * fade(t, ten + i * 0.18, LE(3) + 2) : 0} />
        ))}
        {[0, 1, 2, 3].map((i) => {
          const walkIn = pr(t, digit + 0.4 + i * 0.12, rec + 0.4 + i * 0.12, lin),
            line = mix(2100 + i * 150, 700 + i * 170, walkIn),
            room = 3 - i,
            gone = pr(t, at3[room], at3[room] + 0.6, eio),
            x = mix(line, ROOMS[room].x - (room === 3 ? 0 : 0), gone),
            walking = (walkIn > 0 && walkIn < 1) || (gone > 0 && gone < 1);
          return (
            <Guest
              key={i}
              t={t}
              ch={i ? '0' : '1'}
              x={x}
              y={1060}
              h={118}
              col={i ? 'plum' : 'royal'}
              seed={i + 2}
              go={walking ? 1 : 0}
              up={gone > 0 && gone < 1 ? Math.sin(gone * Math.PI) * 60 : 0}
              lx={walking ? -0.8 : 0}
              ly={i === 0 && t > thou ? -0.9 : 0}
              mood={i === 0 && t > thou ? 'shock' : 'calm'}
            />
          );
        })}
        <Who t={t} id="zoya_point" x={170} y={1062} h={900} mood={t > thou ? 'smug' : 'calm'} lx={0.6} ly={-0.3} seed={0.4} />
        <Desk x={1770} y={1046} s={0.95} o={t > point - 0.2 ? 1 : 0} />
        {t > point - 0.2 && <g transform={`translate(0 ${dropY - 1046})`}><Desk x={1770} y={1046} s={0.95} o={t < land ? 1 : 0} /></g>}
        {t > land && <Poof t={t} a={land} x={1770} y={1040} r={170} n={12} c="#fff3d8" />}
        {t > land + 0.3 && <Dot t={t} x={1770} y={1046 - 133 * 0.95 - 30 - Math.abs(Math.sin((t - land - 0.3) * 5)) * 30 * Math.exp(-(t - land - 0.3) * 2)} r={30 * popIn(t, land + 0.3)} mood={t > thou ? 'laugh' : 'happy'} lx={-0.7} />}
        <Motes t={t} n={24} c="#fff0b8" o={0.5} r={3} />
      </Set>
      <Ten t={t} a={ten} x={1420} y={260} s={64} text="×10 each" />
      <Plate x={1420} y={372} s={30} text="not to scale" c="#fffaf0" o={pr(t, ten + 0.2, ten + 0.6)} />
    </g>
  );
};

/* the long corridor, made from one door of the painting repeated, so that every room has its own painted door.
   p = 3 thousands ... 0 ones, -1 tenths. The desk (the point) stands on the wall panel between ones and tenths. */
const RS = 386,
  STRIP = 165;
const rx = (p: number) => (8 - p) * RS + 90;
const DESKX = rx(0) + RS / 2;
const PNAME: Record<number, string> = {5: 'LAKHS', 4: 'TEN THOUSANDS', 3: 'THOUSANDS', 2: 'HUNDREDS', 1: 'TENS', 0: 'ONES', [-1]: 'TENTHS', [-2]: 'HUNDREDTHS', [-3]: 'THOUSANDTHS'};
const hallView = (v: View): View => {
  const Y = 588 - 540 / v.z;
  return {...v, cy: 540 + cl(v.cy - 540, -Y, Y), r: 0};
};
const PLAIN = 1140; // a stretch of the painting with wall panels and no door: the small rooms after the desk
const Hall: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => {
  const w = hallView(v),
    k0 = Math.floor((w.cx - 960 / w.z) / RS) - 1,
    n = Math.ceil(1920 / w.z / RS) + 3;
  return (
    <g>
      <Layer v={w}>
        {[...Array(n)].map((_, j) => {
          const k = k0 + j;
          return (
            <g key={k}>
              <clipPath id={`hall${k}`}>
                <rect x={k * RS - 0.5} y={-60} width={RS + 1} height={1200} />
              </clipPath>
              <g clipPath={`url(#hall${k})`}>
                <Pic id="corridor" x={k * RS - (k * RS >= rx(0) + RS / 2 - 1 ? PLAIN : STRIP) - 96} y={-54} w={2112} />
              </g>
            </g>
          );
        })}
        <Shafts t={t} x={w.cx - 300} y={-80} n={5} a={26} o={0.14} w={140} />
        {children}
      </Layer>
    </g>
  );
};

/* 4  Take the desk away, and everyone moves ... That is place value. */
const FY = 1000; // where feet stand on the corridor carpet
const PY = 262; // the name plates, on the door lintels
const S4: React.FC<T> = ({t}) => {
  const away = wd(4, 'away'),
    moves = wd(4, 'moves'),
    thou = wd(4, 'thousands'),
    two = wd(4, 'two'),
    left = wd(4, 'left'),
    ten1 = wd(4, 'ten'),
    again = wd(4, 'again'),
    digit = wd(4, 'digit'),
    only = wd(4, 'only'),
    place = wd(4, 'place');
  const shift = pr(t, two - 0.1, left + 0.4, eio) * 2,
    walking = t > two - 0.1 && t < left + 0.4;
  const v = fly(t, [
    [L(4) - 0.3, DESKX, 640, 1.2],
    [away + 0.5, DESKX - 100, 600, 1.12],
    [moves + 0.3, rx(1), 640, 1.1],
    [thou - 0.2, rx(3), 650, 1.2],
    [two - 0.1, rx(3), 650, 1.2],
    [left + 0.4, rx(5) + 80, 650, 1.2],
    [ten1, rx(4), 620, 1.1],
    [again + 0.3, rx(4) - 40, 620, 1.12],
    [digit + 0.2, rx(5), 780, 1.5],
    [only - 0.2, rx(5), 700, 1.35],
    [only + 0.6, rx(5), 640, 1.22],
    [place - 0.1, rx(2.5) + 10, 560, 0.92],
    [LE(4) + 0.6, rx(2.5) + 10, 560, 0.93],
  ]);
  const deskUp = pr(t, away - 0.15, away + 0.6, ei) * 1100;
  const hop = (s: number) => (t > moves - 0.2 && t < moves + 0.5 ? Math.abs(Math.sin((t - moves + 0.2 + s * 0.05) * 9)) * 40 : 0);
  const digits = ['1', '0', '0', '0', '0', '0'],
    start = [3, 2, 1, 0, -1, -2];
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        {[5, 4, 3, 2, 1, 0, -1, -2].map((p) => {
          const gone = p < 0 ? 1 - pr(t, away, away + 0.5) : 1,
            lit = p === 3 ? fade(t, thou - 0.2, two + 0.2) : p === 5 ? fade(t, only - 0.1, place) : 0;
          return (
            <g key={p}>
              {lit > 0 && <ellipse cx={rx(p)} cy={FY} rx={170} ry={36} fill="#fff3a0" opacity={0.6 * lit} />}
              {lit > 0 && <path d={`M${rx(p) - 50} ${PY + 30}L${rx(p) - 170} ${FY}H${rx(p) + 170}L${rx(p) + 50} ${PY + 30}Z`} fill="#fff6c8" opacity={0.35 * lit} />}
              <Plate x={rx(p)} y={PY} s={p === 4 ? 30 : 34} text={PNAME[p]} o={gone} c={lit > 0.3 ? '#fff2a0' : 'url(#gGoldV)'} />
            </g>
          );
        })}
        {deskUp < 1100 && (
          <g transform={`translate(0 ${-deskUp})`}>
            {deskUp > 0 && <path d={`M${DESKX} ${FY - 150}V-1400`} stroke="#9c7a3a" strokeWidth={5} />}
            <Desk x={DESKX} y={FY} s={0.9} />
            <Dot t={t} x={DESKX} y={FY - 126 - 28} r={28} mood={t > away - 0.2 ? 'laugh' : 'happy'} />
          </g>
        )}
        {t > away && <Poof t={t} a={away + 0.1} x={DESKX} y={FY - 10} r={140} n={10} c="#fff3d8" />}
        {digits.map((ch, i) => {
          const p = start[i],
            x = rx(p + shift),
            hi = i === 0;
          return (
            <Guest
              key={i}
              t={t}
              ch={ch}
              x={x}
              y={FY}
              h={hi ? 215 : 200}
              col={hi ? 'royal' : p < 0 ? 'teal' : 'plum'}
              seed={i + 3}
              go={walking ? 1 : 0}
              up={hop(i)}
              lx={walking ? -0.8 : hi && t > digit ? 0 : -0.3}
              mood={t > moves - 0.2 && t < moves + 0.6 ? 'shock' : hi && t > digit ? 'happy' : t > place ? 'laugh' : 'calm'}
            />
          );
        })}
        {t > ten1 - 0.1 && <Hop x0={rx(3)} y0={620} x1={rx(4)} y1={620} bend={-110} p={pr(t, ten1 - 0.1, ten1 + 0.3)} />}
        {t > again - 0.4 && <Hop x0={rx(4)} y0={620} x1={rx(5)} y1={620} bend={-110} p={pr(t, again - 0.4, again)} />}
        <g opacity={1 - pr(t, digit - 0.4, digit - 0.05) + pr(t, only + 0.3, only + 0.7)}>
          <Ten t={t} a={ten1} x={(rx(3) + rx(4)) / 2} y={430} s={56} />
          <Ten t={t} a={again} x={(rx(4) + rx(5)) / 2} y={430} s={56} />
        </g>
        {t > digit && t < place && (
          <g opacity={fade(t, digit, place - 0.2) * 0.6}>
            <text x={rx(3)} y={FY - 56} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={215 / 0.72} fill="none" stroke={ROYAL} strokeWidth={5} strokeDasharray="14 10">
              1
            </text>
          </g>
        )}
        <Motes t={t} n={30} c="#fff3c8" o={0.5} r={3} />
      </Hall>
      <Big t={t} a={place} x={960} y={150} s={120} text="PLACE VALUE" c={PLUM} />
      <Card t={t} a={place + 0.4} x={960} y={470} s={60} text="1,00,000" />
    </g>
  );
};

/* 5  But nothing after the desk matters ... A tenth cut into ten is a hundredth. */
const SMALL = [
  {p: -1, h: 230, lvl: 1},
  {p: -2, h: 96, lvl: 0},
  {p: -3, h: 40, lvl: 0},
];
const S5: React.FC<T> = ({t}) => {
  const desk = wd(5, 'desk'),
    small = wd(5, 'small'),
    zoya = wd(5, 'zoya'),
    other = wd(5, 'other'),
    there = wd(5, 'there'),
    smaller = wd(5, 'smaller'),
    rupee = wd(5, 'rupee'),
    ten = wd(5, 'ten', 2),
    tenth = wd(5, 'tenth'),
    paise = wd(5, 'paise'),
    tenth2 = wd(5, 'tenth', 2),
    ten3 = wd(5, 'ten', 4),
    hund = wd(5, 'hundredth');
  const v = fly(t, [
    [L(5) - 0.3, DESKX - 300, 620, 1.15],
    [desk, DESKX - 240, 610, 1.12],
    [small + 0.3, DESKX - 400, 600, 1.2],
    [zoya + 0.2, DESKX - 640, 600, 1.06],
    [other + 0.2, DESKX - 500, 610, 1.08],
    [there + 0.3, rx(-2), 640, 1.3],
    [smaller + 0.4, rx(-2.1), 740, 1.4],
    [rupee - 0.3, rx(-2), 640, 1.15],
    [rupee + 0.9, rx(-1.6), 600, 1.05],
    [tenth2, rx(-1.6), 600, 1.08],
    [LE(5) + 0.6, rx(-1.6), 600, 1.12],
  ]);
  const BX = DESKX - 400,
    [hx, hy] = at('bhalla_smile', BX, FY, 800, 905, 430),
    ZX = DESKX - 1300 + 250 * pr(t, zoya - 0.4, zoya + 0.3, eo);
  const cx = rx(-1.6),
    cy = mix(FY - 190, 600, pr(t, ten - 0.3, ten + 0.3, eio)),
    rollP = pr(t, rupee - 0.6, rupee + 0.6, eo),
    coinX = mix(cx + 1400, cx, rollP),
    split1 = pr(t, ten, ten + 0.5, back),
    lift = pr(t, tenth - 0.1, tenth + 0.4, eo),
    focus = pr(t, tenth2 - 0.1, tenth2 + 0.6, eio),
    split2 = pr(t, ten3, ten3 + 0.5, back),
    R = 190;
  const coinOn = t > rupee - 0.6;
  return (
    <g>
      <Paint />
      <Hall t={t} v={v}>
        {[2, 1, 0, -1, -2, -3].map((p) => (
          <Plate key={p} x={rx(p)} y={PY} s={34} text={PNAME[p]} o={p < 0 ? 1 - 0.85 * (coinOn ? pr(t, rupee, rupee + 0.4) : 0) : 1} />
        ))}
        {SMALL.map((r, i) => (
          <Room key={r.p} x={rx(r.p)} y={FY} h={r.h * popIn(t, there + 0.3 + i * 0.35, 0.4)} lvl={r.lvl} glow={0.3} />
        ))}
        <Desk x={DESKX} y={FY} s={0.9} />
        <Dot t={t} x={DESKX} y={FY - 126 - 28} r={28} mood={t > there && t < rupee ? 'shock' : 'happy'} lx={t > other ? 0.8 : -0.6} />
        <Who t={t} id="bhalla_smile" x={BX} y={FY} h={800} mood={t > small ? 'smug' : 'happy'} o={1 - pr(t, other + 0.6, other + 1.1)} seed={0.6} />
        {t > small &&
          [0, 1, 2].map((i) => {
            const d = t - small - i * 0.12,
              x = hx + 20 + i * 30 + d * 120,
              y = hy - 10 + d * 200 * 0 + Math.min(FY - 20 - hy, 0.5 * 2600 * d * d - 260 * d);
            return d > 0 && d < 2 ? <Rupee key={i} x={x} y={y} r={16} label={false} /> : null;
          })}
        <Who t={t} id="zoya_point" x={ZX} y={FY + 6} h={880} o={pr(t, zoya - 0.4, zoya)} mood={t > there ? 'smug' : 'calm'} lx={0.8} ly={-0.2} seed={0.1} />
        {coinOn && (
          <g>
            <g>
            <Rupee spin={t < ten ? ((coinX - cx) / R) * -57.3 : 0} x={coinX} y={cy} r={R} n={t < ten ? 1 : 10} split={split1 * (1 - focus)} hi={t > tenth - 0.1 ? 0 : -1} o={1 - focus * 0.75} />
            </g>
            {t > tenth - 0.1 && (
              <g transform={`translate(${mix(cx, cx + 20, focus)} ${mix(cy - lift * 140, cy - 30, focus)}) scale(${mix(1, 2.6, focus)})`}>
                <Glow x={0} y={-R * 0.6} r={R * 0.9} c="#fff2a0" o={0.6 * lift} />
                {[...Array(t > ten3 ? 10 : 1)].map((_, i) => {
                  const a0 = -90 + i * 3.6,
                    a1 = a0 + (t > ten3 ? 3.6 : 36),
                    m = ((a0 + a1) / 2) * (Math.PI / 180),
                    d = split2 * 18 * (i === 4 ? 2.4 : 1),
                    A = (q: number) => [Math.cos((q * Math.PI) / 180) * R, Math.sin((q * Math.PI) / 180) * R];
                  const [x0, y0] = A(a0),
                    [x1, y1] = A(a1);
                  return (
                    <path
                      key={i}
                      transform={`translate(${Math.cos(m) * d - R * 0.3} ${Math.sin(m) * d + R * 0.75})`}
                      d={`M0 0L${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}Z`}
                      fill={t > hund && i === 4 ? '#fff6b0' : 'url(#gGold)'}
                      stroke={INK}
                      strokeWidth={t > ten3 ? 1.2 : 2.4}
                      strokeLinejoin="round"
                    />
                  );
                })}
              </g>
            )}
          </g>
        )}
        <Motes t={t} n={28} c="#fff3c8" o={0.5} r={3} />
      </Hall>
      <Card t={t} a={small} b={zoya - 0.1} x={1380} y={240} s={60} text="small change!" tail={-160} />
      <Card t={t} a={tenth} b={tenth2 - 0.2} x={1420} y={240} s={84} text="0.1" fg={PLUM} />
      <Card t={t} a={paise} b={tenth2 - 0.2} x={1420} y={400} s={58} text="10 paise" />
      <Card t={t} a={hund} x={1440} y={260} s={84} text="0.01" fg={PLUM} />
      <Plate x={1600} y={990} s={30} text="not to scale" c="#fffaf0" o={t > there && t < rupee - 0.3 ? pr(t, there, there + 0.4) : 0} />
    </g>
  );
};

/* 6  But small change can be serious ... so the dot cannot hide. (calm, no jokes) */
const Label: React.FC<{x: number; y: number; s?: number; children: any; o?: number; edge?: string}> = ({x, y, s = 1, children, o = 1, edge = '#9fb8d0'}) =>
  o <= 0 ? null : (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3}>
      <rect x={-200} y={-118} width={410} height={250} rx={22} fill="#3b1d2a" opacity={0.12} stroke="none" />
      <rect x={-205} y={-125} width={410} height={250} rx={22} fill="#ffffff" stroke={edge} strokeWidth={5} />
      <path d="M-205 -80V-103Q-205 -125 -183 -125H183Q205 -125 205 -103V-80Z" fill="#cfe3f3" stroke="none" />
      <text x={-180} y={-91} fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#3a6a90" stroke="none">
        DOSE
      </text>
      {children}
    </g>
  );
const S6: React.FC<T> = ({t}) => {
  const serious = wd(6, 'serious'),
    forbid = wd(6, 'forbid'),
    hosp = wd(6, 'hospitals'),
    writing = wd(6, 'writing'),
    fades = wd(6, 'fades'),
    fifty = wd(6, 'fifty'),
    always = wd(6, 'always'),
    zero = wd(6, 'zero', 2),
    never = wd(6, 'never'),
    dot2 = wd(6, 'dot', 2),
    hide = wd(6, 'hide');
  const v = fly(t, [
    [L(6) - 0.3, 960, 520, 1.04],
    [serious, 950, 580, 1.18],
    [hosp, 945, 610, 1.3],
    [writing, 940, 640, 1.42],
    [fifty + 0.4, 940, 640, 1.5],
    [always - 0.1, 960, 620, 1.2],
    [never, 960, 620, 1.22],
    [hide + 0.2, 1120, 640, 1.42],
    [LE(6) + 0.6, 1120, 640, 1.45],
  ]);
  const f = pr(t, fades, fades + 0.7, eio),
    mid = t < always - 0.3,
    lab2 = pr(t, always - 0.3, always + 0.3, eo),
    hid = pr(t, hide - 0.2, hide + 0.6, eio);
  const big = 104;
  return (
    <g>
      <Paint />
      <Set id="clinic" v={v}>
        <Shafts t={t} x={60} y={-80} n={3} a={-24} o={0.25} w={130} />
        {mid && (
          <g transform={`translate(940 ${mix(900, 650, pr(t, serious - 0.5, serious + 0.3, eo))})`} opacity={pr(t, serious - 0.5, serious)}>
            <Label x={0} y={0} edge={t > fifty - 0.4 ? '#e05a5a' : '#9fb8d0'}>
              <g>
              <text x={-26 - 10 * f} y={45} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={big} fill={t > fifty - 0.4 ? '#c8323c' : NAVY} stroke="none">
                5
              </text>
              <circle cx={-6} cy={36} r={11} fill={NAVY} stroke="none" opacity={1 - f} />
              <text x={6 - 32 * f} y={45} fontFamily={fontFamily} fontWeight={800} fontSize={big} fill={t > fifty - 0.4 ? '#c8323c' : NAVY} stroke="none">
                0
              </text>
              <text x={94 - 32 * f} y={45} fontFamily={fontFamily} fontWeight={800} fontSize={54} fill="#5a6a80" stroke="none">
                mg
              </text>
              </g>
            </Label>
            <Cross t={t} a={forbid} x={190} y={-125} s={44} />
          </g>
        )}
        {!mid && (
          <g>
            <g transform={`translate(${mix(960, 760, lab2)} 650)`}>
              <Label x={0} y={0} s={0.9}>
                <text x={-24} y={45} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={big} fill={NAVY} stroke="none">
                  0
                </text>
                <circle cx={-6} cy={36} r={11} fill={NAVY} stroke="none" />
                <text x={8} y={45} fontFamily={fontFamily} fontWeight={800} fontSize={big} fill={NAVY} stroke="none">
                  5
                </text>
                <text x={86} y={45} fontFamily={fontFamily} fontWeight={800} fontSize={54} fill="#5a6a80" stroke="none">
                  mg
                </text>
              </Label>
              <Lock x={-6} y={-40} s={0.8 * popIn(t, hide)} />
              <Tick t={t} a={zero} x={170} y={-130} s={44} />
            </g>
            <g transform={`translate(${mix(960, 1160, lab2)} 650)`} opacity={lab2}>
              <Label x={0} y={0} s={0.9} edge={t > hide ? '#e05a5a' : '#9fb8d0'}>
                <circle cx={-6} cy={36} r={11 * (1 - hid)} fill={NAVY} stroke="none" />
                <text x={8 - 14 * hid} y={45} fontFamily={fontFamily} fontWeight={800} fontSize={big} fill={t > hide ? '#c8323c' : NAVY} stroke="none">
                  5
                </text>
                <text x={86 - 14 * hid} y={45} fontFamily={fontFamily} fontWeight={800} fontSize={54} fill="#5a6a80" stroke="none">
                  mg
                </text>
              </Label>
              <Cross t={t} a={never} x={170} y={-130} s={44} />
            </g>
          </g>
        )}
        <Motes t={t} n={20} c="#ffffff" o={0.6} r={3} vy={-6} />
      </Set>
      <Card t={t} a={fifty} b={always - 0.4} x={1350} y={300} s={66} text="50 mg?" fg="#c8323c" />
    </g>
  );
};

/* 7  Mrs Kapoor would like a discount ... Everybody knows that. */
const S7: React.FC<T> = ({t}) => {
  const disc = wd(7, 'discount'),
    bows = wd(7, 'bows'),
    five = wd(7, 'five'),
    make = wd(7, 'make'),
    three = wd(7, 'three'),
    agrees = wd(7, 'agrees'),
    once = wd(7, 'once'),
    much = wd(7, 'much'),
    every = wd(7, 'everybody');
  const v = fly(t, [
    [L(7) - 0.3, 960, 640, 1.1],
    [disc + 0.3, 900, 620, 1.18],
    [bows, 1100, 620, 1.2],
    [five + 0.3, 1200, 600, 1.3],
    [make - 0.1, 1150, 620, 1.2],
    [three + 0.2, 720, 560, 1.38],
    [agrees, 980, 620, 1.15],
    [much, 1180, 620, 1.18],
    [every, 1250, 480, 1.4],
    [LE(7) + 0.6, 1270, 440, 1.52],
  ]);
  const smile = t > agrees,
    nod = t > agrees && t < once + 0.8 ? Math.sin((t - agrees) * 14) * 4 : 0,
    bow = t > bows && !smile;
  const tall = pr(t, much - 0.1, much + 0.5, back);
  return (
    <g>
      <Paint />
      <Set id="lounge" v={v}>
        <Shafts t={t} x={900} y={-60} n={4} a={30} o={0.2} />
        <Who t={t} id="kapoor_stand" x={640} y={1050} h={890} flip mood={t > three ? 'smug' : t > five ? 'sly' : 'calm'} lx={0.7} seed={0.2} />
        <Who t={t} id="bhalla_smile" x={1330} y={1056} h={900} o={bow ? 0 : 1} a={nod} mood={t > every ? 'smug' : smile ? 'happy' : 'happy'} lx={t > every ? 0 : -0.6} ly={t > every ? 0.1 : 0} seed={0.5} />
        <Who t={t} id="bhalla_bow" x={1330} y={1056} h={900} o={bow ? 1 : 0} seed={0.5} />
        {t > much - 0.1 && (
          <g transform={`rotate(${nod} 1330 1056)`}>
            <Guest t={t} ch="25" x={1588} y={445} h={150 * tall} col="rose" seed={11} mood="smug" lx={-0.6} bag={false} up={Math.abs(sn(t, 0.9)) * 6} />
            <Guest t={t} ch="3" x={1082} y={445} h={56 * tall} col="teal" seed={12} mood="worry" lx={0.6} ly={-0.6} bag={false} />
          </g>
        )}
        <Motes t={t} n={26} c="#fff0b8" o={0.55} r={3} />
        <Card t={t} a={disc - 0.1} b={bows - 0.1} x={900} y={250} s={56} text="a discount?" tail={-150} />
        <Card t={t} a={five - 0.1} b={make - 0.1} x={1000} y={275} s={66} text="0.25 off" tail={120} />
        <Card t={t} a={three - 0.1} b={agrees} x={860} y={250} s={80} text="0.3" fg={PLUM} tail={-90} />
        <Card t={t} a={once} b={much - 0.1} x={1010} y={270} s={60} text="at once!" tail={140} />
      </Set>
    </g>
  );
};

/* 8  Zoya sighs. But Uncle, you gave away more ... before the hundredths can even speak. */
const BCOL = [330, 520, 720, 960],
  BROW = [300, 480];
const Cubby: React.FC<{x: number; y: number; open: number; glow?: number; children?: any}> = ({x, y, open, glow = 0, children}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    {glow > 0 && <rect x={-90} y={-90} width={180} height={180} rx={20} fill="#fff2a0" opacity={glow} stroke="none" />}
    <path d="M-66 80V-40A66 66 0 0 1 66 -40V80Z" fill="url(#gGoldH)" />
    <path d="M-54 74V-36A54 54 0 0 1 54 -36V74Z" fill="#fff6d8" />
    {children}
    <g transform={`translate(-54 0) scale(${1 - 0.9 * open} 1)`}>
      <path d="M0 74V-36A54 54 0 0 1 108 -36V74Z" fill="url(#gIvory)" />
      <rect x={20} y={-30} width={68} height={86} rx={8} fill="none" stroke={GOLD} strokeWidth={4} />
      <circle cx={92} cy={18} r={6} fill="url(#gGold)" strokeWidth={2} />
    </g>
  </g>
);
const S8: React.FC<T> = ({t}) => {
  const sighs = wd(8, 'sighs'),
    more = wd(8, 'more'),
    compare = wd(8, 'compare'),
    biggest = wd(8, 'biggest'),
    three2 = wd(8, 'three', 2),
    two2 = wd(8, 'two', 2),
    tenths2 = wd(8, 'tenths', 2),
    decide = wd(8, 'decide'),
    hund = wd(8, 'hundredths'),
    speak = wd(8, 'speak');
  const v = fly(t, [
    [L(8) - 0.3, 1300, 620, 1.2],
    [more, 1250, 600, 1.18],
    [compare - 0.2, 900, 480, 1.1],
    [compare + 0.6, 720, 440, 1.24],
    [three2, 740, 440, 1.28],
    [decide, 780, 440, 1.3],
    [hund, 880, 450, 1.34],
    [LE(8) + 0.6, 900, 450, 1.4],
  ]);
  const board = pr(t, more - 0.2, compare + 0.2, eo),
    sweep = pr(t, compare + 0.1, biggest + 0.6, eio),
    shut = pr(t, speak - 0.15, speak + 0.05, ei);
  const rows = [
    ['0', '', '3', ''],
    ['0', '', '2', '5'],
  ];
  return (
    <g>
      <Paint />
      <Set id="reception" v={v}>
        <g opacity={board} transform={`translate(0 ${(1 - board) * -40})`}>
          <rect x={170} y={92} width={960} height={540} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          <rect x={186} y={108} width={928} height={508} rx={18} fill="none" stroke={GOLD} strokeWidth={6} />
          {['ONES', '', 'TENTHS', 'HUNDREDTHS'].map((n, i) =>
            n ? <Plate key={i} x={BCOL[i]} y={150} s={i === 3 ? 28 : 32} text={n} c={(i === 0 && t > biggest && t < three2) || (i === 2 && t > decide) ? '#fff2a0' : 'url(#gGoldV)'} /> : null,
          )}
          {BROW.map((y, r) => (
            <g key={r}>
              {[0, 2, 3].map((c) => {
                const ch = rows[r][c],
                  o = c === 0 ? 1 : c === 2 ? pr(t, r ? two2 - 0.2 : three2 - 0.2, r ? two2 + 0.2 : three2 + 0.2) : r === 1 ? pr(t, two2 + 0.3, two2 + 0.7) * (1 - shut) : 0;
                const lit = c === 2 && t > decide ? 0.5 + 0.2 * sn(t, 0.8) : 0;
                return (
                  <Cubby key={c} x={BCOL[c]} y={y} open={o} glow={lit}>
                    {ch && <Guest t={t} ch={ch} x={0} y={66} h={88} col={c === 2 ? 'royal' : c === 3 ? 'teal' : 'plum'} seed={r * 4 + c} bag={false} mood={c === 3 && t > hund ? (t > speak ? 'shock' : 'shock') : c === 2 && t > decide ? 'happy' : 'calm'} lx={c === 3 ? -0.6 : 0} />}
                  </Cubby>
                );
              })}
              <Dot t={t} x={BCOL[1]} y={y + 50} r={22} mood="happy" lx={0.5} />
            </g>
          ))}
          {t > compare && <Hop x0={250} y0={595} x1={250 + 800 * sweep} y1={595} bend={0} p={1} w={10} />}
          <Ten t={t} a={decide} x={620} y={392} s={40} text="3 > 2" c={PLUM} />
        </g>
        <Who t={t} id="zoya_point" x={1250} y={1062} h={900} flip sq={t > sighs && t < more ? 0.025 * Math.sin(pr(t, sighs, more) * Math.PI) : 0} mood={t < more ? 'shut' : t > decide ? 'smug' : 'calm'} lx={0.6} ly={-0.4} seed={0.8} />
        <Motes t={t} n={22} c="#fff0b8" o={0.5} r={3} />
      </Set>
      <Card t={t} a={wd(8, 'uncle')} b={more + 0.3} x={1180} y={240} s={62} text="you gave more!" tail={-60} />
    </g>
  );
};

/* 9  Not sure? Fill the empty room with a zero ... A longer decimal is not always a bigger decimal. */
const S9: React.FC<T> = ({t}) => {
  const fill = wd(9, 'fill'),
    zero = wd(9, 'zero'),
    thirty = wd(9, 'thirty'),
    twenty = wd(9, 'twenty'),
    thirty2 = wd(9, 'thirty', 2),
    paise = wd(9, 'paise'),
    longer = wd(9, 'longer'),
    not = wd(9, 'not', 2),
    bigger = wd(9, 'bigger');
  const v = fly(t, [
    [L(9) - 0.3, 780, 720, 1.42],
    [zero + 0.3, 800, 740, 1.45],
    [thirty - 0.2, 960, 660, 1.1],
    [thirty2, 1000, 640, 1.06],
    [longer, 1200, 680, 1.25],
    [bigger, 1200, 660, 1.3],
    [LE(9) + 0.6, 1060, 640, 1.08],
  ]);
  const drop = pr(t, zero - 0.5, zero, ei),
    st = pr(t, thirty - 0.2, thirty + 1.2, eo),
    tip = pr(t, longer - 0.1, longer + 0.4, back) * (1 - pr(t, bigger + 0.3, bigger + 0.8)) * 40;
  const A = [560, 710, 860, 1010],
    B = [1150, 1300, 1450, 1600],
    Y = 990,
    H = 150;
  return (
    <g>
      <Paint />
      <Set id="lobby" v={v}>
        <Who t={t} id="bhalla_shock" x={930} y={800} h={520} o={pr(t, longer - 0.3, longer)} mood="shock" lx={0.3} ly={0.5} seed={0.9} />
        {t > fill && t < zero && <rect x={A[3] - 50} y={Y - 180} width={100} height={170} rx={16} fill="#fff6c8" stroke={GOLD} strokeWidth={6} strokeDasharray="16 10" opacity={fade(t, fill, zero)} />}
        <Guest t={t} ch="0" x={A[0]} y={Y} h={H} col="plum" seed={1} bag={false} mood={t > thirty ? 'happy' : 'calm'} />
        <Dot t={t} x={A[1] - 40} y={Y - 26} r={22} />
        <Guest t={t} ch="3" x={A[2] - 30} y={Y} h={H} col="royal" seed={2} bag={false} mood={t > thirty ? 'happy' : 'calm'} />
        <Guest t={t} ch="0" x={A[3] - 50} y={Y - (1 - drop) * 700} h={H} col="royal" seed={3} bag={false} mood={drop < 1 ? 'shock' : 'happy'} />
        {t > zero && <Poof t={t} a={zero} x={A[3] - 50} y={Y} r={90} n={9} c="#fff3d8" />}
        <g opacity={pr(t, thirty - 0.5, thirty)}>
        <Guest t={t} ch="0" x={B[0]} y={Y} h={H} col="plum" seed={4} bag={false} tip={tip} mood={t > bigger ? 'worry' : t > longer ? 'sly' : 'calm'} />
        <Dot t={t} x={B[1] - 40} y={Y - 26 - tip} r={22} />
        <Guest t={t} ch="2" x={B[2] - 30} y={Y} h={H} col="rose" seed={5} bag={false} tip={tip} mood={t > bigger ? 'worry' : t > longer ? 'sly' : 'calm'} />
        <Guest t={t} ch="5" x={B[3] - 50} y={Y} h={H} col="rose" seed={6} bag={false} tip={tip} mood={t > bigger ? 'worry' : t > longer ? 'sly' : 'calm'} />
        </g>
        {t > thirty - 0.2 && (
          <g>
            <Stack x={330} y={1050} n={30 * st} r={60} h={14} />
            <Stack x={1745} y={1050} n={(t > twenty ? 25 : 0) * pr(t, twenty - 0.2, twenty + 1, eo)} r={60} h={14} />
          </g>
        )}
        <Motes t={t} n={26} c="#fff3c0" o={0.55} r={3} />
      </Set>
      <Card t={t} a={thirty} b={longer - 0.2} x={420} y={280} s={60} text="30 hundredths" />
      <Card t={t} a={twenty} b={longer - 0.2} x={1500} y={280} s={60} text="25 hundredths" />
      <Card t={t} a={paise} b={longer - 0.2} x={960} y={130} s={56} text="30 paise > 25 paise" fg={PLUM} />
      <Card t={t} a={not} x={1150} y={240} s={86} text="0.30 > 0.25" fg={PLUM} />
    </g>
  );
};

/* 10  A number line climbs from zero to one in ten steps ... looking up. */
const STEPS: [number, number, number][] = [
  // [unused, top of the step, where someone stands]
  [0, 1068, 330],
  [0, 1000, 478],
  [0, 945, 626],
  [0, 880, 774],
  [0, 828, 922],
  [0, 778, 1070],
  [0, 728, 1218],
  [0, 688, 1366],
  [0, 645, 1514],
  [0, 615, 1662],
  [0, 578, 1810],
];
const S10: React.FC<T> = ({t}) => {
  const climbs = wd(10, 'climbs'),
    steps = wd(10, 'steps'),
    zero2 = wd(10, 'zero', 2),
    third = wd(10, 'third'),
    zero3 = wd(10, 'zero', 3),
    halfway = wd(10, 'halfway'),
    second = wd(10, 'second'),
    third2 = wd(10, 'third', 2),
    looking = wd(10, 'looking');
  const v = fly(t, [
    [L(10) - 0.3, 600, 860, 1.4],
    [climbs + 0.3, 700, 800, 1.3],
    [steps, 1010, 680, 1.06],
    [zero2, 700, 780, 1.25],
    [third + 0.3, 720, 780, 1.3],
    [zero3 + 0.2, 760, 700, 1.15],
    [halfway + 0.4, 760, 680, 1.12],
    [looking, 700, 780, 1.4],
    [LE(10) + 0.6, 700, 790, 1.44],
  ]);
  const tickAt = (k: number) => mix(climbs - 0.2, steps + 0.1, k / 10);
  // 0.3 hops from the floor to the third step
  const hopT = [zero2 - 0.1, zero2 + 0.6, third - 0.6, third - 0.05];
  const stepOf = t < hopT[0] ? 0 : t < hopT[1] ? 1 : t < hopT[2] ? 2 : 3;
  const hp = (i: number) => pr(t, hopT[i] - 0.35, hopT[i], eio);
  let ax = STEPS[0][2],
    ay = STEPS[0][1],
    up = 0;
  for (let i = 0; i < 4; i++) {
    const q = hp(i);
    if (q > 0) {
      const a = STEPS[i][1],
        b2 = STEPS[i + 1 > 3 ? 3 : i + 1][1];
      if (i < 3) {
        ax = mix(STEPS[i][2], STEPS[i + 1][2], q);
        ay = mix(a, b2, q);
        up = Math.sin(q * Math.PI) * 70;
      }
    }
  }
  void stepOf;
  const bx = mix(-200, STEPS[2][2] - 60, pr(t, zero3 - 0.6, zero3 + 0.4, eo)),
    block = popIn(t, halfway, 0.4),
    onBlock = pr(t, halfway + 0.3, halfway + 0.7, eio),
    rise = (STEPS[2][1] - STEPS[3][1]) / 2;
  return (
    <g>
      <Paint />
      <Set id="steps" v={v}>
        {STEPS.map(([x, y], k) => {
          const o = pr(t, tickAt(k), tickAt(k) + 0.25, back);
          const hl = (k === 3 && t > third - 0.1) || ((k === 2 || k === 3) && t > halfway && t < third2 + 0.6);
          return o <= 0 ? null : (
            <g key={k} transform={`translate(${STEPS[k][2] - (k === 0 ? 105 : 0)} ${y + (k === 0 ? -10 : 24)}) scale(${o})`}>
              <rect x={-46} y={-22} width={92} height={42} rx={12} fill={hl ? '#fff2a0' : '#fffaf0'} stroke={GOLD} strokeWidth={5} />
              <text textAnchor="middle" y={12} fontFamily={fontFamily} fontWeight={800} fontSize={32} fill={NAVY}>
                {k === 0 ? '0' : k === 10 ? '1' : '0.' + k}
              </text>
            </g>
          );
        })}
        {t > climbs && <path d={'M' + STEPS.map(([, y, x]) => `${x} ${y}`).join('L')} fill="none" stroke={GOLD} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${pr(t, climbs - 0.2, steps + 0.1, lin) * 1700} 3000`} opacity={0.9} />}
        {t > halfway - 0.1 && (
          <g transform={`translate(${STEPS[2][2] - 60} ${STEPS[2][1]}) scale(1 ${block})`} stroke={INK} strokeWidth={4}>
            <rect x={-80} y={-rise} width={160} height={rise} rx={6} fill="url(#gGoldV)" />
          </g>
        )}
        <Guest t={t} ch="0.3" x={ax} y={ay} h={76} col="royal" seed={21} up={up} bag={false} mood={t > looking ? 'smug' : t > third ? 'happy' : 'calm'} lx={t > looking ? -0.5 : 0.4} ly={t > looking ? 0.6 : 0} />
        {t > zero3 - 0.6 && (
          <Guest t={t} ch="0.25" x={bx} y={STEPS[2][1] - rise * onBlock * block} h={70} col="rose" seed={22} up={Math.sin(onBlock * Math.PI) * 30} bag={false} go={t < zero3 + 0.4 ? 1 : 0} mood={t > looking ? 'worry' : 'calm'} lx={t > looking ? 0.6 : -0.4} ly={t > looking ? -0.9 : 0} />
        )}
        <Motes t={t} n={22} c="#ffffff" o={0.6} r={3} vy={-8} />
      </Set>
      {t > halfway - 0.2 && (
        <g opacity={fade(t, halfway - 0.2, 1e9)} transform={`translate(0 ${(1 - pr(t, halfway - 0.2, halfway + 0.3, eo)) * -60})`}>
          <rect x={300} y={90} width={1320} height={150} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={5} opacity={0.94} />
          <path d="M380 160H1540" stroke={NAVY} strokeWidth={8} strokeLinecap="round" />
          {[...Array(11)].map((_, k) => (
            <g key={k}>
              <path d={`M${380 + k * 116} 140V180`} stroke={NAVY} strokeWidth={k % 10 ? 5 : 8} />
              {(k === 0 || k === 10 || k === 2 || k === 3) && (
                <text x={380 + k * 116} y={226} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill={NAVY}>
                  {k === 0 ? '0' : k === 10 ? '1' : '0.' + k}
                </text>
              )}
            </g>
          ))}
          <circle cx={380 + 3 * 116} cy={160} r={18} fill={ROYAL} stroke="#fff" strokeWidth={5} />
          <circle cx={380 + 2.5 * 116} cy={160} r={16 * popIn(t, halfway + 0.2)} fill={ROSE} stroke="#fff" strokeWidth={5} />
          <text x={380 + 2.5 * 116} y={122} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill={PLUM} opacity={pr(t, halfway + 0.2, halfway + 0.5)}>
            0.25
          </text>
        </g>
      )}
    </g>
  );
};

/* 11  So what is the discount? ... Seven hundred rupees. */
const Note: React.FC<{x: number; y: number; a?: number; o?: number}> = ({x, y, a = 0, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <rect x={-110} y={-52} width={220} height={104} rx={8} fill="#f2a7c3" />
      <rect x={-98} y={-40} width={196} height={80} rx={6} fill="none" stroke="#c45a87" strokeWidth={3} />
      <circle cx={52} cy={0} r={26} fill="#f8cfe0" stroke="#c45a87" strokeWidth={3} />
      <text x={-30} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={38} fill="#7a1f4a" stroke="none">
        ₹100
      </text>
    </g>
  );
const S11: React.FC<T> = ({t}) => {
  const disc = wd(11, 'discount'),
    tenth = wd(11, 'tenth'),
    hund = wd(11, 'hundred'),
    three = wd(11, 'three'),
    hund2 = wd(11, 'hundred', 2),
    lines = wd(11, 'lines'),
    dots = wd(11, 'dots'),
    guests = wd(11, 'guests'),
    seven = wd(11, 'seven');
  const v = fly(t, [
    [L(11) - 0.3, 1000, 600, 1.1],
    [tenth, 1000, 590, 1.14],
    [hund2 + 0.2, 980, 590, 1.13],
    [lines, 1060, 585, 1.18],
    [dots + 0.3, 1000, 520, 1.42],
    [seven, 1000, 515, 1.45],
    [LE(11) + 0.6, 1080, 540, 1.32],
  ]);
  const fan = pr(t, tenth - 0.3, tenth + 0.4, eo),
    out = pr(t, three + 0.1, hund2 + 0.1, eo),
    nap = pr(t, lines - 0.4, lines + 0.3, eo),
    line = pr(t, dots - 0.1, dots + 0.7, eio),
    ans = pr(t, seven - 0.2, seven + 0.6, lin);
  const NX = 980,
    NY = 560;
  const row = (y: number, txt: string, c: string, reveal = 1) => (
    <g>
      <clipPath id={`nr${y}`}>
        <rect x={NX - 240} y={NY + y - 70} width={520 * reveal} height={90} />
      </clipPath>
      <text x={NX + 40} y={NY + y} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={c} clipPath={`url(#nr${y})`}>
        {txt.split('.')[0]}
      </text>
      <text x={NX + 76} y={NY + y} fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={c} clipPath={`url(#nr${y})`}>
        {txt.split('.')[1]}
      </text>
    </g>
  );
  return (
    <g>
      <Paint />
      <Set id="lounge" v={v}>
        <Shafts t={t} x={700} y={-60} n={4} a={30} o={0.2} />
        <Who t={t} id="kapoor_sit" x={430} y={1050} h={860} mood={t > seven ? 'smug' : 'calm'} lx={0.8} ly={0.1} seed={0.3} />
        <Cup t={t} x={430 + 109 * 0.573 + 0} y={1050 - 740 * 0.573 + 6} s={0.62} />
        <Who t={t} id="bhalla_smile" x={1560} y={1056} h={900} mood={t > seven ? 'worry' : t > lines ? 'calm' : 'happy'} lx={-0.8} ly={0.2} seed={0.6} />
        {t > seven && [0, 1].map((i) => <path key={i} d={`M${1600 + i * 30} ${330 + ((t * 50 + i * 25) % 60)}q7 10 0 14q-7 -4 0 -14`} fill="#bfe6ff" stroke="#6aa6c8" strokeWidth={1.5} />)}
        {nap < 1 &&
          [...Array(10)].map((_, i) => {
            const ang = (i - 4.5) * 9 * fan,
              goOut = i >= 7 ? out : 0;
            return <Note key={i} x={NX + Math.sin((ang * Math.PI) / 180) * 260 + goOut * 420} y={NY + 260 - Math.cos((ang * Math.PI) / 180) * 260 + 60 - goOut * 80} a={ang + goOut * 12} o={(1 - nap) * pr(t, disc - 0.2, disc + 0.2)} />;
          })}
        {nap > 0 && (
          <g opacity={nap} transform={`translate(${NX} ${NY}) scale(${0.8 + 0.2 * nap}) rotate(${-2 + sn(t, 4) * 0.5}) translate(${-NX} ${-NY})`}>
            <rect x={NX - 300} y={NY - 250} width={600} height={500} rx={10} fill="#3b1d2a" opacity={0.15} transform="translate(12 14)" />
            <path d={`M${NX - 300} ${NY - 250}H${NX + 300}V${NY + 250}H${NX - 300}Z`} fill="#ffffff" stroke={INK} strokeWidth={4} />
            <path d={`M${NX - 280} ${NY - 230}H${NX + 280}V${NY + 230}H${NX - 280}Z`} fill="none" stroke={ROSE} strokeWidth={4} strokeDasharray="4 10" />
            <path d={`M${NX + 300} ${NY + 150}L${NX + 200} ${NY + 250}`} stroke="#e8dccb" strokeWidth={4} />
            {row(-120, '1,000.00', NAVY)}
            {row(-20, '300.00', NAVY)}
            <text x={NX - 220} y={NY - 22} fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={NAVY}>
              -
            </text>
            <path d={`M${NX - 200} ${NY + 22}H${NX + 230}`} stroke={NAVY} strokeWidth={6} />
            {row(110, '700.00', '#b07a10', ans)}
            <path d={`M${NX + 58} ${NY - 200}V${NY - 200 + 360 * line}`} stroke={GOLD} strokeWidth={6} strokeDasharray="6 12" strokeLinecap="round" />
            {[-120, -20].map((y) => <circle key={y} cx={NX + 58} cy={NY + y - 6} r={9} fill={NAVY} opacity={1 - pr(t, dots - 0.3, dots)} />)}
            {[-120, -20, 110].map((y, i) => (
              <Dot key={y} t={t} x={NX + 58} y={NY + y - 8 + (1 - pr(t, dots - 0.3 + i * 0.25, dots + i * 0.25, back)) * -40} r={12 * (i < 2 ? popIn(t, dots - 0.3 + i * 0.25) : popIn(t, seven))} mood={i === 2 ? 'happy' : 'calm'} lx={0.5} />
            ))}
          </g>
        )}
        <Motes t={t} n={24} c="#fff0b8" o={0.55} r={3} />
      </Set>
      <Card t={t} a={tenth} b={three - 0.1} x={1000} y={170} s={64} text="1000 ÷ 10 = 100" />
      <Card t={t} a={three} b={lines - 0.3} x={1000} y={170} s={64} text="3 tenths = 300" fg={PLUM} />
      <Card t={t} a={guests} b={seven - 0.2} x={1000} y={130} s={52} text="dots in a line" />
      <Card t={t} a={seven + 0.3} x={1000} y={130} s={70} text="₹700" fg="#b07a10" />
    </g>
  );
};

/* 12  But the dot was not always a dot ... The dot does the job anyway. */
const CommaGuy: React.FC<{t: number; x: number; y: number; r: number; mood?: 'calm' | 'happy' | 'shock'; a?: number}> = ({t, x, y, r, mood = 'calm', a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 50})`}>
    <path d="M-50 0A50 50 0 1 1 46 20Q34 78 -18 112Q-10 70 -26 42Q-50 28 -50 0Z" fill="url(#gPlum)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={-18} cy={-24} rx={14} ry={7} fill="#fff" opacity={0.5} transform="rotate(-30 -18 -24)" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <ellipse cx={d * 15} cy={-4} rx={9} ry={mood === 'shock' ? 13 : 11} fill="#fff" stroke={INK} strokeWidth={2} />
        <circle cx={d * 15 + 2} cy={-3} r={4.5} fill={INK} />
      </g>
    ))}
    {mood === 'shock' ? <ellipse cy={22} rx={6} ry={8} fill="#2a0f18" /> : <path d="M-12 18Q0 30 12 18" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />}
  </g>
);
const S12: React.FC<T> = ({t}) => {
  const always = wd(12, 'always'),
    over = wd(12, 'over'),
    dam = wd(12, 'damascus'),
    stroke = wd(12, 'stroke'),
    caught = wd(12, 'caught'),
    four = wd(12, 'four'),
    much = wd(12, 'much'),
    comma = wd(12, 'comma'),
    anyway = wd(12, 'anyway'),
    job = wd(12, 'job');
  const v = fly(t, [
    [L(12) - 0.3, 960, 560, 1.02],
    [over, 960, 600, 1.12],
    [dam, 900, 560, 1.25],
    [stroke, 860, 540, 1.32],
    [caught + 0.4, 900, 560, 1.22],
    [much, 960, 620, 1.1],
    [comma + 0.3, 920, 740, 1.3],
    [LE(12) + 0.6, 920, 750, 1.36],
  ]);
  const unroll = pr(t, over - 0.2, over + 0.8, eo),
    sk = pr(t, stroke - 0.3, stroke + 0.1, eo),
    morph = pr(t, caught - 0.2, caught + 0.4, eio),
    year = Math.round(mix(952, 1600, pr(t, four - 0.4, four + 0.9, eio)) / 10) * 10,
    bump = t > comma ? Math.exp(-(t - comma) * 3) * Math.sin((t - comma) * 14) * 10 : 0,
    cx = mix(1700, 1180, pr(t, much - 0.2, comma - 0.05, eo));
  const SX = 860,
    SY = 470;
  return (
    <g>
      <Paint />
      <Set id="study" v={v}>
        {[[620, 280], [400, 260], [1270, 260]].map(([x, y], i) => (
          <Glow key={i} x={x + [20, 0, 0][i]} y={y - 70 + [0, 160, 160][i] * 0} r={70 + 10 * sn(t, 1.6, i * 0.3)} c="#ffd98a" o={0.6} />
        ))}
        {unroll > 0 && t < much + 0.4 && (
          <g opacity={1 - pr(t, much, much + 0.4)} transform={`translate(${SX} ${SY})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
            <rect x={-330 * unroll} y={-170} width={660 * unroll} height={360} fill="url(#gParch)" />
            {[-1, 1].map((d) => (
              <g key={d} transform={`translate(${d * 330 * unroll} 0)`}>
                <rect x={-22} y={-190} width={44} height={380} rx={20} fill="url(#gWood)" />
                <ellipse cx={0} cy={-190} rx={28} ry={10} fill="url(#gGoldV)" />
                <ellipse cx={0} cy={190} rx={28} ry={10} fill="url(#gGoldV)" />
              </g>
            ))}
            {unroll > 0.95 && (
              <g stroke="none">
                {['3', '4', '5'].map((d, i) => (
                  <text key={i} x={-130 + i * 130} y={60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={130} fill="#5a3418" opacity={pr(t, over + 0.8 + i * 0.15, over + 1.1 + i * 0.15)}>
                    {d}
                  </text>
                ))}
                <path d={`M${-8} ${-70}L${8} ${-70 - 60 * sk}`} stroke="#a0281e" strokeWidth={14 * (1 - morph)} strokeLinecap="round" opacity={sk * (1 - morph)} />
                {morph > 0 && <Dot t={t} x={mix(0, 65, morph)} y={mix(-100, 44, morph)} r={18} mood="happy" />}
                <text x={0} y={140} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#7a5030" opacity={pr(t, stroke, stroke + 0.3)}>
                  = 34.5
                </text>
              </g>
            )}
          </g>
        )}
        <Dot t={t} x={t < much ? 1330 : mix(1330, 820, pr(t, much - 0.3, much + 0.4, eo)) + bump} y={mix(850, 1010, pr(t, much - 0.3, much + 0.4, eo))} r={52 * popIn(t, L(12) + 0.1)} legs mood={t < always + 0.5 ? 'happy' : t < over ? 'worry' : t > anyway ? 'laugh' : t > comma ? 'shock' : 'happy'} lx={t > much ? 0.7 : -0.5} a={t > anyway ? sn(t, 0.8) * 8 : 0} />
        {t > much - 0.2 && <CommaGuy t={t} x={cx - 180 - bump} y={985} r={52} mood={t > anyway ? 'happy' : t > comma && t < job ? 'shock' : 'calm'} a={t > anyway ? -sn(t, 0.8) * 8 : -6} />}
        {t > comma && <Poof t={t} a={comma} x={920} y={1010} r={80} n={8} c="#fff6d8" />}
        <Motes t={t} n={30} c="#ffe9a8" o={0.6} r={3} />
      </Set>
      <Card t={t} a={dam - 0.2} b={caught - 0.3} x={1440} y={200} s={52} text="Damascus, about 952" />
      {t > four - 0.4 && t < much && (
        <g transform={`translate(1440 220) scale(${popIn(t, four - 0.4)}) rotate(${sn(t, 2) * 2})`} stroke={INK} strokeWidth={5}>
          <rect x={-150} y={-80} width={300} height={170} rx={18} fill="#fffaf0" />
          <rect x={-150} y={-80} width={300} height={50} rx={18} fill={PLUM} />
          <text y={60} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={72} fill={NAVY} stroke="none">
            {String(year)}
          </text>
        </g>
      )}
      <Card t={t} a={comma} x={700} y={300} s={78} text="34,5" fg={PLUM} />
      <Card t={t} a={comma + 0.4} x={1220} y={300} s={78} text="34.5" fg={NAVY} />
    </g>
  );
};

/* 13  Mr Bhalla is a changed man ... But nobody told the printer where. */
const S13: React.FC<T> = ({t}) => {
  const changed = wd(13, 'changed'),
    printer = wd(13, 'printer'),
    big = wd(13, 'big'),
    bold = wd(13, 'bold'),
    gold = wd(13, 'gold'),
    brings = wd(13, 'brings'),
    bowing = wd(13, 'bowing'),
    nobody = wd(13, 'nobody'),
    where = wd(13, 'where');
  const v = knock(
    knock(
      knock(
        fly(t, [
          [L(13) - 0.3, 700, 590, 1.12],
          [changed + 0.3, 640, 590, 1.14],
          [printer, 1100, 570, 1.12],
          [big - 0.2, 1110, 575, 1.15],
          [gold + 0.3, 1110, 565, 1.18],
          [brings, 760, 600, 1.12],
          [bowing + 0.4, 640, 640, 1.18],
          [nobody, 1100, 560, 1.15],
          [where, 1260, 470, 1.5],
          [LE(13) + 0.6, 1270, 460, 1.55],
        ]),
        t,
        big,
        10,
      ),
      t,
      bold,
      13,
    ),
    t,
    gold,
    16,
  );
  const stamps = [big, bold, gold],
    dotR = stamps.reduce((r, a, i) => (t > a ? [26, 40, 56][i] : r), 0),
    slide = pr(t, printer + 0.2, big - 0.2, eo),
    press = Math.max(...stamps.map((a) => (t > a - 0.15 && t < a + 0.2 ? Math.sin(((t - a + 0.15) / 0.35) * Math.PI) : 0)));
  const bowX = mix(1050, 560, pr(t, brings - 0.2, bowing + 0.4, eio)) - 260 * pr(t, nobody, where + 0.3, eio),
    [tx, ty] = at('bhalla_bow', bowX, 1040, 900, 70, 600),
    wink = t > where ? (Math.sin((t - where) * 3) > 0.6 ? 1 : 0) : 0;
  return (
    <g>
      <Paint />
      <Set id="press" v={v}>
        <Shafts t={t} x={1300} y={150} n={3} a={40} o={0.25} w={120} />
        <g transform={`translate(0 ${press * 22})`}>
          <rect x={1210} y={545} width={300} height={40} rx={8} fill="url(#gGoldV)" stroke={INK} strokeWidth={4} opacity={0.9} />
        </g>
        {t < brings && (
          <g transform={`translate(${mix(1080, 1260, slide)} 715) skewX(-28) scale(1 .42)`}>
            <rect x={-150} y={-90} width={300} height={180} rx={6} fill="#ffffff" stroke={INK} strokeWidth={4} />
            <rect x={-150} y={-90} width={300} height={36} fill={PLUM} />
            {dotR > 0 && <circle cx={0} cy={30} r={dotR} fill="url(#gGold)" stroke={INK} strokeWidth={4} />}
          </g>
        )}
        {stamps.map((a, i) => t > a && <Poof key={i} t={t} a={a} x={1260} y={712} r={90 + i * 20} n={10} c="#ffe9a0" />)}
        {stamps.map((a, i) => [0, 1, 2].map((j) => <Gleam key={i * 3 + j} t={t} x={1220 + j * 40} y={690 - j * 10} r={22} a={a + j * 0.05} per={30} />))}
        <g transform={`translate(1463 500)`}>
          <circle r={26} fill={t > where ? '#fff3a0' : '#d9c48a'} stroke={INK} strokeWidth={4} />
          {t > nobody && (
            <g>
              <Glow x={0} y={0} r={70} c="#fff0a0" o={0.6} />
              {wink ? <path d="M-12 2Q0 -8 12 2" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /> : <circle cx={0} cy={0} r={9} fill={INK} />}
            </g>
          )}
        </g>
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${[1560, 1648][i]} ${[640, 760][i]}) rotate(${(t * 60 * (i ? -1 : 1)) % 360})`}>
            <circle r={10} fill="url(#gGold)" stroke={INK} strokeWidth={3} />
          </g>
        ))}
        <Who t={t} id="bhalla_smile" x={560} y={1040} h={900} o={t < brings - 0.1 ? 1 : 0} mood={t > big ? 'laugh' : 'happy'} lx={t > printer ? 0.8 : 0} seed={0.4} />
        {t < brings - 0.1 && [0, 1, 2, 3, 4].map((i) => <Gleam key={i} t={t} x={[380, 740, 420, 700, 560][i]} y={[300, 340, 620, 580, 95][i]} r={30} a={changed + i * 0.15} per={1.8} />)}
        {t >= brings - 0.1 && (
          <g>
            <Who t={t} id="bhalla_bow" x={bowX} y={1040 - Math.abs(Math.sin(t * 5)) * 8 * (t < bowing + 0.4 ? 1 : 0)} h={900} seed={0.4} />
            <g transform={`translate(${tx} ${ty - 6})`} stroke={INK} strokeWidth={3}>
              <ellipse cx={0} cy={0} rx={90} ry={16} fill="url(#gSilver)" />
              <path d="M-50 -6L-20 -40H60L36 -6Z" fill="#ffffff" />
              <circle cx={14} cy={-22} r={9} fill="url(#gGold)" />
            </g>
          </g>
        )}
        <Motes t={t} n={26} c="#fff0b8" o={0.55} r={3} />
      </Set>
      <Big t={t} a={big} b={brings - 0.2} x={735} y={200} s={92} text="BIG" c={SAFF} r={-6} />
      <Big t={t} a={bold} b={brings - 0.2} x={1000} y={200} s={92} text="BOLD" c={PLUM} r={3} />
      <Big t={t} a={gold} b={brings - 0.2} x={1305} y={200} s={92} text="GOLD" c="#c98a0a" r={-3} />
    </g>
  );
};

/* the last picture: what to remember, on a gold-rimmed card over the lounge, with the dot keeping watch */
const EndCard: React.FC<{t: number; a: number; rows: string[]}> = ({t, a, rows}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.5, eo),
    X = 330,
    Y = 190,
    W = 1260,
    H = 690;
  return (
    <g opacity={p}>
      <rect width={1920} height={1080} fill="#fff8ec" opacity={0.42} />
      <g transform={`translate(0 ${(1 - p) * 40})`} stroke={INK} strokeLinejoin="round">
        <rect x={X + 14} y={Y + 18} width={W} height={H} rx={40} fill={INK} opacity={0.18} stroke="none" />
        <rect x={X} y={Y} width={W} height={H} rx={40} fill="#fffaf0" strokeWidth={6} />
        <rect x={X + 16} y={Y + 16} width={W - 32} height={H - 32} rx={28} fill="none" stroke={GOLD} strokeWidth={6} />
        <path d={`M${X + 16} ${Y + 140}V${Y + 44}Q${X + 16} ${Y + 16} ${X + 44} ${Y + 16}H${X + W - 44}Q${X + W - 16} ${Y + 16} ${X + W - 16} ${Y + 44}V${Y + 140}Z`} fill="url(#gGoldV)" strokeWidth={0} />
        <text x={960} y={Y + 104} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={70} fill={NAVY} stroke="none">
          REMEMBER
        </text>
        {rows.map((r, i) => {
          const q = pr(t, a + 0.5 + i * 0.4, a + 0.9 + i * 0.4, eo),
            y = Y + 240 + i * 118;
          return (
            <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
              <circle cx={X + 90} cy={y - 15} r={32} fill="url(#gGold)" strokeWidth={4} />
              <text x={X + 90} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={38} fill={NAVY} stroke="none">
                {i + 1}
              </text>
              <text x={X + 150} y={y} fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY} stroke="none">
                {r}
              </text>
            </g>
          );
        })}
      </g>
      <Dot t={t} x={X + W - 70} y={Y + H - 30 - Math.abs(Math.sin((t - a) * 2.4)) * 26 * Math.exp(-(t - a - 2) * 0.25)} r={58 * popIn(t, a + 2.2, 0.5)} legs mood="happy" lx={-0.6} ly={-0.3} wink={Math.sin(t * 1.7) > 0.93 ? 1 : 0} />
    </g>
  );
};

/* 14  Mrs Kapoor reads it. Seven rupees ... It is only a dot, she says. */
const S14: React.FC<T> = ({t}) => {
  const reads = wd(14, 'reads'),
    seven = wd(14, 'seven'),
    moved = wd(14, 'moved'),
    two = wd(14, 'two'),
    rooms = wd(14, 'rooms'),
    left = wd(14, 'left'),
    gulp = wd(14, 'gulp'),
    pays = wd(14, 'pays'),
    stands = wd(14, 'stands'),
    only = wd(14, 'only');
  const v = fly(t, [
    [L(14) - 0.3, 980, 620, 1.1],
    [reads + 0.2, 1050, 600, 1.2],
    [seven - 0.1, 1250, 560, 1.5],
    [left + 0.3, 1250, 560, 1.52],
    [left + 0.9, 1000, 620, 1.12],
    [pays + 0.3, 1050, 620, 1.12],
    [stands + 0.3, 1100, 600, 1.12],
    [only, 1000, 560, 1.22],
    [LE(14) + 1.2, 1020, 560, 1.2],
    [LE(14) + 6, 1060, 580, 1.12],
  ]);
  const standing = t > stands,
    tilt = kf(t, [[gulp - 0.5, 0], [gulp - 0.1, -70], [gulp + 0.4, -70], [gulp + 0.8, 0]]),
    [hx, hy] = [109 * 0.573, -740 * 0.573];
  // the bill on Mr Bhalla's tray: 7 0 0 0 0 with the gold dot hopping two rooms left
  const BX = 1290,
    BY = 500,
    fall = pr(t, stands - 0.05, stands + 1.1, ei),
    hop1 = pr(t, two - 0.25, two + 0.15, eio),
    hop2 = pr(t, rooms - 0.25, rooms + 0.15, eio),
    pos = mix(mix(3, 2, hop1), 1, hop2),
    showMove = t > moved - 0.6 && t < left + 0.8,
    dpos = showMove ? pos : 1,
    note = pr(t, pays - 0.3, pays + 0.3, eo);
  const DX = (i: number) => BX - 112 + i * 56;
  return (
    <g>
      <Paint />
      <Set id="lounge" v={v}>
        <Shafts t={t} x={1150} y={-60} n={4} a={32} o={0.2} w={110} />
        <Trolley />
        <Who t={t} id="kapoor_sit" x={KX} y={KY} h={KH} o={standing ? 0 : 1} mood={t > gulp - 0.5 && t < gulp + 0.5 ? 'shut' : t > seven ? 'smug' : 'calm'} lx={0.8} ly={0.2} />
        {!standing && <Cup t={t} x={KX + hx} y={KY + hy + 6} s={0.62} tilt={tilt} tea={1 - pr(t, gulp - 0.1, gulp + 0.4)} steam={1 - pr(t, gulp, gulp + 0.4)} />}
        {standing && <Cup t={t} x={1110} y={TROLLEY_Y + 4} s={0.55} tea={0} steam={0} />}
        <Who t={t} id="kapoor_stand" x={KX + 20} y={KY} h={890} flip o={standing ? 1 : 0} mood={t > only ? 'smug' : 'sly'} lx={0.6} seed={0.2} />
        <Who t={t} id="bhalla_bow" x={1560} y={1056} h={900} o={t < stands ? 1 : 0} seed={0.5} />
        <Who t={t} id="bhalla_shock" x={1600} y={1056} h={900} o={t < stands ? 0 : 1} mood="shock" lx={-0.7} ly={0.4} a={t > stands ? Math.sin(t * 30) * 0.8 : 0} seed={0.5} />
        {fall < 1 && (
          <g transform={`translate(${-fall * 120} ${fall * 520}) rotate(${fall * -35} ${BX} ${BY})`} opacity={1 - pr(t, stands + 0.8, stands + 1.1)}>
            {t < stands && <ellipse cx={1339} cy={BY + 128} rx={118} ry={16} fill="url(#gSilver)" stroke={INK} strokeWidth={3} />}
            <g transform={`translate(${BX} ${BY}) scale(.8 .8)`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
              <path d="M-215 -140H215V140H-215Z" fill="url(#gPaper)" />
              <rect x={-215} y={-140} width={430} height={56} fill={PLUM} />
              <text y={-100} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={32} fill="#ffe8a8" stroke="none">
                TEA LOUNGE
              </text>
              <text x={-190} y={-30} fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#7a6a70" stroke="none">
                TOTAL
              </text>
              <text x={-200} y={80} fontFamily={fontFamily} fontWeight={800} fontSize={96} fill="#c8323c" stroke="none">
                ₹
              </text>
            </g>
            <g transform={`translate(${BX} ${BY}) scale(.8) translate(${-BX} ${-BY})`}>
            {['7', '0', '0', '0', '0'].map((d, i) => {
              const x = DX(i) + 46 * cl(i - dpos + 1);
              return (
                <text key={i} x={x} y={BY + 80} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={88} fill={NAVY}>
                  {d}
                </text>
              );
            })}
            <g>
              {showMove && <Hop x0={DX(3) - 8} y0={BY + 2} x1={DX(2) - 8} y1={BY + 2} bend={-50} p={hop1} w={7} />}
              {showMove && <Hop x0={DX(2) - 8} y0={BY + 2} x1={DX(1) - 8} y1={BY + 2} bend={-50} p={hop2} w={7} />}
              <circle cx={DX(dpos) - 7} cy={BY + 62 - (Math.sin(hop1 * Math.PI) + Math.sin(hop2 * Math.PI)) * 80} r={20} fill="url(#gGold)" stroke={INK} strokeWidth={4} />
              <Gleam t={t} x={DX(dpos) - 22} y={BY + 52} r={26} a={seven} per={1.6} />
            </g>
            </g>
          </g>
        )}
        {t > pays - 0.3 && (
          <g transform={`translate(${mix(KX + 150, 1340, note) - fall * 160} ${mix(KY - 450, BY + 125, note) - Math.sin(note * Math.PI) * 120 + fall * 560}) rotate(${mix(-20, 8, note) + fall * 60}) scale(.7)`} stroke={INK} strokeWidth={3} opacity={1 - pr(t, stands + 0.8, stands + 1.1)}>
            <rect x={-110} y={-52} width={220} height={104} rx={8} fill="#e9b57a" />
            <rect x={-98} y={-40} width={196} height={80} rx={6} fill="none" stroke="#a8682a" strokeWidth={3} />
            <text x={-20} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill="#6a3a10" stroke="none">
              ₹10
            </text>
          </g>
        )}
        {t > only - 0.3 && (
          <g>
            <Dot t={t} x={1000} y={TROLLEY_Y - 40 - Math.abs(Math.sin((t - only + 0.3) * 4)) * 40 * Math.exp(-(t - only) * 0.9)} r={36 * popIn(t, only - 0.3, 0.5)} legs mood={t > wd(14, 'says') ? 'laugh' : 'happy'} lx={-0.6} wink={t > wd(14, 'says') + 1.2 && Math.sin(t * 2) > 0.7 ? 1 : 0} />
            <Gleam t={t} x={1016} y={TROLLEY_Y - 92} r={36} a={only} per={2.2} />
          </g>
        )}
        <Motes t={t} n={30} c="#fff0b8" o={0.6} r={3} />
        <Sparks t={t} n={8} x={1000} y={110} w={420} h={110} c="#fff6d0" r={14} />
      </Set>
      <Card t={t} a={seven} b={moved - 0.2} x={560} y={170} s={70} text="₹7!" fg="#c8323c" />
      <EndCard t={t} a={LE(14) + 1.4} rows={['The decimal point fixes every digit\'s place.', 'Each place is 10 times the one on its right.', 'After the point: tenths, then hundredths.', 'Compare from the left: 0.3 > 0.25']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [GOLD, 1100, 960]},
  {C: S2, k: 'dis'},
  {C: S3, from: [GOLD, 960, 700]},
  {C: S4, k: 'zoom'},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#fff6b0', 960, 600]},
  {C: S7, from: [ROSE, 640, 500]},
  {C: S8, k: 'dis'},
  {C: S9, from: [GOLD, 960, 700]},
  {C: S10, k: 'dis'},
  {C: S11, from: [GOLD, 980, 560]},
  {C: S12, k: 'dis'},
  {C: S13, from: [GOLD, 1260, 712]},
  {C: S14, from: ['#ffffff', 1250, 600]},
];
