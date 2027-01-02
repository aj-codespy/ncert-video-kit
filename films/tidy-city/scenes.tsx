// "Who Kept a City Clean Four Thousand Years Ago?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Layer, Motes, Place, Poof, Pop, Recap, Sparks, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Actor,
  Balance,
  Beads,
  BRASS,
  Brick,
  BrassSign,
  Bubble,
  Card,
  Crown,
  Cube,
  Days,
  DrainCut,
  Figure,
  Ghost,
  Glass,
  Glint,
  Glyph,
  GoldHeap,
  INK,
  IVORY,
  LAPIS,
  MiniTown,
  NAVY,
  Paint,
  Plan,
  PLUM,
  Pot,
  Print,
  Ropes,
  SAFFRON,
  Seal,
  SiteMap,
  Spot,
  Statue,
  Sump,
  VELVET,
  Word,
  at,
  lin,
  live,
  popIn,
} from './cast';

type T = {t: number};

/* ---------------- the gallery, used at the start, the middle and the end ---------------- */
const PX = 955, // the velvet top of the plinth in the painting
  PY = 815,
  SIGN_X = 470,
  SIGN_Y = 1052;
const Carpet: React.FC<{p: number}> = ({p}) => {
  if (p <= 0) return null;
  const y1 = mix(1000, 1150, p),
    w1 = mix(110, 210, p);
  return (
    <g>
      <path d={`M${PX - 110} 1000L${PX + 110} 1000L${PX + w1} ${y1}L${PX - w1} ${y1}Z`} fill={VELVET} stroke="#5e1028" strokeWidth={3} />
      <path d={`M${PX - 96} 1004L${PX - w1 + 16} ${y1}M${PX + 96} 1004L${PX + w1 - 16} ${y1}`} stroke={BRASS} strokeWidth={6} />
      {p < 1 && <ellipse cx={PX} cy={y1} rx={w1 + 6} ry={20} fill="#b52a55" stroke="#5e1028" strokeWidth={3} />}
    </g>
  );
};
const Gallery: React.FC<{
  t: number;
  dimSpot?: number;
  v: View;
  spot: number;
  aim?: [number, number, number];
  carpet?: number;
  ropes?: number;
  sign?: number;
  plate?: number;
  lines?: string[];
  shown?: number;
  children?: any;
  front?: any;
}> = ({t, v, spot, aim = [PX, PY, 250], carpet = 0, ropes = 0, sign = 0, plate = 0, lines, shown = 0, children, front}) => (
  <g>
    <Place id="gallery" v={v} d={1}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#fff8ec" opacity={0.12} />
      {/* sunlight through the tall windows */}
      <g style={{mixBlendMode: 'screen'}} opacity={0.35 + 0.05 * sn(t, 5)}>
        <path d="M-60 300L80 260L700 1100L300 1100Z" fill="#fff1c0" opacity={0.35} />
        <path d="M1980 300L1840 260L1220 1100L1620 1100Z" fill="#fff1c0" opacity={0.35} />
      </g>
      <Carpet p={carpet} />
      {ropes > 0 && <Ropes t={t} xs={[1240, 1440, 1640]} y={1070} h={150} p={ropes} />}
      {children}
      <BrassSign t={t} x={SIGN_X} y={SIGN_Y} s={0.8} up={sign} plate={plate} lines={lines} shown={shown} />
      <Spot t={t} x={mix(PX, aim[0], 0.35)} y0={-60} tx={aim[0]} ty={aim[1]} w={aim[2]} on={spot} id="gsp" />
      {front}
    </Place>
    <Motes t={t} n={30} c="#fff3c8" o={0.55} r={3.4} />
  </g>
);
/** the little card that sat on the empty velvet */
const Reserved: React.FC<{t: number; p: number}> = ({t, p}) =>
  p <= 0 ? null : (
    <g transform={`translate(${PX} ${PY + 6}) scale(${p}) rotate(${sn(t, 3) * 1})`} stroke={INK} strokeWidth={3}>
      <path d="M-110 0L-96 -66H96L110 0Z" fill="#fffaf0" />
      <text y={-22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={VELVET} stroke="none">
        RESERVED
      </text>
    </g>
  );

/* 0  The spotlight is ready ... Nobody has ever found the king. */
const S0: React.FC<T> = ({t}) => {
  const on = wd(0, 'spotlight') - 0.15,
    vel = wd(0, 'velvet'),
    br = wd(0, 'brass'),
    only = wd(0, 'only'),
    nob = wd(0, 'Nobody'),
    king2 = wd(0, 'king', 2);
  const v = knock(fly(t, [[0, 955, 780, 1.56], [on + 0.5, 955, 770, 1.52], [1.9, 955, 600, 1.2], [vel + 0.3, 955, 640, 1.3], [br, 900, 700, 1.3], [br + 1.2, 700, 720, 1.4], [only - 0.1, 760, 700, 1.36], [only + 1.2, 960, 560, 1.04], [nob, 960, 570, 1.06], [LE(0) + 0.8, 955, 760, 1.42]]), t, on + 0.05, 16);
  const burst = t < on ? 0 : Math.exp(-(t - on) * 2.2);
  const flick = t < on ? 0 : t < on + 0.25 ? (rnd(Math.floor(t * 30)) > 0.4 ? 1 : 0.3) : 1;
  const speck = pr(t, nob, king2 + 0.6, lin);
  return (
    <g>
      <Paint />
      <Gallery t={t} v={v} spot={flick} carpet={pr(t, vel, vel + 1.2, eo)} ropes={pr(t, wd(0, 'ready') - 0.2, wd(0, 'ready') + 0.9)} sign={pr(t, br - 0.1, br + 0.7, back)}>
        <Reserved t={t} p={popIn(t, wd(0, 'problem'))} />
        {/* the light slams onto the empty velvet: a flash and a ring that runs out across the floor */}
        {burst > 0.01 && (
          <g style={{mixBlendMode: 'screen'}}>
            <Glow x={PX} y={PY - 30} r={200 + 260 * (1 - burst)} c="#fff6cc" o={burst} />
            <ellipse cx={PX} cy={PY + 10} rx={240 + 700 * (1 - burst)} ry={60 + 170 * (1 - burst)} fill="none" stroke="#ffd86a" strokeWidth={6 + 18 * burst} opacity={burst} />
            <ellipse cx={PX} cy={PY + 10} rx={160 + 420 * (1 - burst)} ry={40 + 100 * (1 - burst)} fill="none" stroke="#fffbe8" strokeWidth={4 + 10 * burst} opacity={burst * 0.8} />
          </g>
        )}
        {t > on && t < on + 1.6 && <Sparks t={t} n={12} x={PX - 260} y={PY - 260} w={520} h={240} r={20} c="#fff1a8" />}
        {/* one speck of dust drifts down the beam onto the empty velvet */}
        {t > nob && (
          <g>
            <circle cx={PX + 120 - speck * 150 + sn(t, 1.7) * 26 * (1 - speck)} cy={mix(200, PY - 4, speck)} r={7} fill="#fff" />
            <Glow x={PX + 120 - speck * 150} y={mix(200, PY - 4, speck)} r={40} c="#fff6c8" o={0.8} />
          </g>
        )}
        {t > king2 + 0.6 && <Glint t={t} x={PX - 30} y={PY - 6} r={26} seed={0} per={1.8} />}
      </Gallery>
      <Pop t={t} a={nob + 0.2} x={960} y={150} s={96} c="#ffe9a8">
        no king
      </Pop>
    </g>
  );
};

/* 1  Find him, Mr Sethi tells Inspector Tara Bose ... head start of four and a half thousand years. */
const S1: React.FC<T> = ({t}) => {
  const find = wd(1, 'Find'),
    insp = wd(1, 'Inspector'),
    gal = wd(1, 'gallery'),
    who = wd(1, 'Who'),
    tara2 = wd(1, 'Tara', 2),
    just = wd(1, 'Just'),
    four = wd(1, 'four'),
    yrs = wd(1, 'years');
  const shot2 = tara2 - 0.3;
  const v = t < shot2 ? fly(t, [[L(1) - 0.4, 1265, 620, 1.5], [insp - 0.2, 1270, 620, 1.48], [insp + 0.9, 760, 640, 1.22], [gal, 820, 600, 1.16], [gal + 1.1, 960, 560, 1.04], [who, 1080, 600, 1.12], [who + 0.9, 1320, 620, 1.42], [shot2, 1325, 620, 1.43]]) : fly(t, [[shot2, 610, 530, 1.45], [just, 680, 540, 1.38], [yrs + 0.4, 830, 560, 1.26], [LE(1) + 0.8, 840, 560, 1.27]]);
  const walk = pr(t, insp - 0.6, insp + 0.9, eo),
    tx = mix(-160, 220, walk),
    worry = t > who && (t < shot2 || t > four - 0.7),
    G = 640;
  const [hx, hy] = at('tara_stand', tx, 1062, G, 568, 282);
  const yearsNow = Math.round(pr(t, four - 0.2, yrs + 0.2, (x) => 1 - (1 - x) ** 3) * 4500);
  const ban = pr(t, gal - 0.2, gal + 0.5, back);
  return (
    <g>
      <Paint />
      <Gallery t={t} v={v} spot={1} carpet={1} ropes={1} sign={1}>
        <Reserved t={t} p={1} />
        {/* the banner for Saturday drops between the columns */}
        {ban > 0 && (
          <g transform={`translate(960 ${-170 + ban * 540}) rotate(${sn(t, 3.2) * 1.2})`}>
            <path d="M-260 -320V-60M260 -320V-60" stroke={BRASS} strokeWidth={6} />
            <path d="M-290 -60H290V90L0 140L-290 90Z" fill={PLUM} stroke={INK} strokeWidth={5} />
            <path d="M-270 -44H270" stroke={BRASS} strokeWidth={6} />
            <Word x={0} y={18} s={56} c="#ffe9a8">
              OPENS SATURDAY
            </Word>
            <Glint t={t} x={230} y={-30} r={20} seed={1} />
          </g>
        )}
        <Actor t={t} id={worry ? 'sethi_worry' : 'sethi_proud'} x={t > shot2 ? kf(t, [[four - 0.7, 1760], [four + 0.3, 1470]], eo) : 1420} y={1066 - (t > four - 0.7 && t < four + 0.3 ? Math.abs(Math.sin(t * 12)) * 10 : 0)} gh={G} a={worry ? sn(t, 0.5) * 1.2 : 0} />
        <Actor t={t} id={t < shot2 ? 'tara_stand' : t < just ? 'tara_point' : 'tara_think'} flip={t >= shot2 && t < just} x={tx} y={1062 - Math.abs(Math.sin(walk * Math.PI * 4)) * 10 * (1 - walk)} gh={G} mood={t > just ? 'sly' : t > shot2 ? 'happy2' : t > who ? 'calm' : 'happy2'} lx={t > who ? 0.8 : 0.6} ly={t > shot2 && t < just ? -0.4 : 0} seed={0.7} />
        {t < shot2 && <Glass x={hx - 6} y={hy - 70} r={44} a={-8 + sn(t, 2.4) * 4} id="gl1" />}
        {/* a crown and a question, over Mr Sethi */}
        <Bubble t={t} x={1110} y={560} w={300} h={210} tx={1330} ty={500} p={pr(t, who + 0.2, who + 0.6, back) * (1 - pr(t, shot2 - 0.3, shot2))}>
          <Crown x={1070} y={580} s={1.2} />
          <Word x={1170} y={600} s={110} c={VELVET}>
            ?
          </Word>
        </Bubble>
        {/* everybody she was sent to find: found */}
        {t > shot2 &&
          [0, 1, 2, 3].map((i) => {
            const a = wd(1, 'found') + i * 0.35,
              p = popIn(t, a);
            if (p <= 0) return null;
            const x = 640 + i * 150,
              y = 460 + (i % 2) * 20;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${(rnd(i) - 0.5) * 14}) scale(${p * 0.85})`} stroke={INK} strokeWidth={3}>
                <rect x={-60} y={-74} width={120} height={148} rx={6} fill="#fffaf0" />
                <rect x={-48} y={-62} width={96} height={92} fill="#bfe0f2" />
                <circle cx={0} cy={-28} r={20} fill="#8a6a5a" stroke="none" />
                <path d="M-34 30Q0 -14 34 30Z" fill="#8a6a5a" stroke="none" />
                <g transform={`rotate(-14) scale(${pr(t, a + 0.2, a + 0.45, back)})`}>
                  <rect x={-62} y={8} width={124} height={44} rx={6} fill="none" stroke="#d6283a" strokeWidth={5} />
                  <text y={41} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={28} fill="#d6283a" stroke="none">
                    FOUND
                  </text>
                </g>
              </g>
            );
          })}
        {/* the head start, rolling like an odometer */}
        {t > four - 0.4 && (
          <g transform={`translate(860 618) scale(${popIn(t, four - 0.4) * 0.8})`}>
            <rect x={-250} y={-90} width={500} height={150} rx={22} fill="#1f2a4a" stroke={INK} strokeWidth={5} />
            {String(yearsNow)
              .padStart(4, '0')
              .split('')
              .map((d, i) => (
                <g key={i}>
                  <rect x={-220 + i * 112} y={-70} width={96} height={110} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={3} />
                  <text x={-172 + i * 112} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={86} fill={NAVY}>
                    {d}
                  </text>
                </g>
              ))}
            <rect x={-250} y={70} width={500} height={70} rx={14} fill={SAFFRON} stroke={INK} strokeWidth={4} />
            <Word x={0} y={120} s={44} c={NAVY}>
              YEARS HEAD START
            </Word>
          </g>
        )}
      </Gallery>
    </g>
  );
};

/* 2  She starts with the city ... So who drew the lines? */
const CIT = 'M0 300L60 110L460 80L770 260L770 420L640 540L330 560L0 560Z',
  LOW = 'M600 480L1960 470L1960 1120L-40 1120L-40 600L330 590Z';
const S2: React.FC<T> = ({t}) => {
  const cit = wd(2, 'Citadel'),
    below = wd(2, 'Below'),
    low = wd(2, 'Lower'),
    st = wd(2, 'streets'),
    grid = wd(2, 'grid'),
    right = wd(2, 'right'),
    who = wd(2, 'who');
  const v = knock(fly(t, [[L(2) - 0.4, 1500, 420, 1.5], [L(2) + 1.2, 1200, 420, 1.45], [wd(2, 'platform'), 420, 330, 1.5], [cit + 0.4, 400, 360, 1.3], [below, 520, 440, 1.25], [low + 0.6, 1180, 700, 1.16], [st - 0.2, 1200, 700, 1.2], [st + 0.6, 960, 560, 1.04], [LE(2) + 0.8, 1000, 580, 1.08]]), t, st + 0.5, 10);
  const ring = (a: number, d: string, c: string, b = 1e9) => {
    const p = pr(t, a - 0.3, a + 0.5) * (1 - pr(t, b, b + 0.4));
    return (
      p > 0 && (
        <g opacity={p}>
          <path d={d} fill={c} fillOpacity={0.28 + 0.06 * sn(t, 1.2)} stroke="none" style={{mixBlendMode: 'screen'}} />
          <path d={d} fill="none" stroke={c} strokeWidth={12} strokeLinejoin="round" opacity={0.9} />
        </g>
      )
    );
  };
  const plan = pr(t, st - 0.2, st + 0.6, back),
    pen = pr(t, who - 0.2, who + 1.4, eio);
  return (
    <g>
      <Paint />
      <Place id="citadel" v={v} d={1}>
        <g opacity={1 - plan * 0.25}>
          {ring(wd(2, 'high'), CIT, '#fff2a0', st)}
          {ring(low, LOW, '#9fd4ff', st)}
        </g>
        {/* birds over the river */}
        {[...Array(6)].map((_, i) => {
          const q = ((t - L(2)) * 0.05 + rnd(i * 3)) % 1,
            bx = 2000 - q * 2200,
            by = 150 + rnd(i) * 160 + sn(t, 2.5, i * 0.3) * 14,
            f = Math.sin(t * 9 + i) * 10;
          return <path key={i} d={`M${bx - 18} ${by - f}Q${bx - 8} ${by - 6} ${bx} ${by}Q${bx + 8} ${by - 6} ${bx + 18} ${by - f}`} stroke="#4a3a40" strokeWidth={4} fill="none" strokeLinecap="round" />;
        })}
        {/* the river glitters */}
        {[...Array(12)].map((_, i) => (
          <path key={i} d={`M${880 + rnd(i) * 900} ${430 + rnd(i * 3) * 60}h${30 + rnd(i * 5) * 40}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6 * Math.abs(sn(t, 1.6 + rnd(i), rnd(i * 7)))} />
        ))}
      </Place>
      <Pop t={t} a={cit} b={st} x={420} y={170} s={92} c="#fff2a0">
        CITADEL
      </Pop>
      <Pop t={t} a={low} b={st} x={1180} y={300} s={92} c="#cfe9ff">
        LOWER TOWN
      </Pop>
      {plan > 0 && (
        <g transform={`translate(${mix(1300, 600, plan)} ${mix(700, 160, plan)}) scale(${0.95 * plan}) rotate(${(1 - plan) * 8 + sn(t, 6) * 0.4})`}>
          <Plan t={t} s={1} d={0} h={1} lines={pr(t, grid - 0.3, grid + 1.2)} ang={pr(t, right - 0.1, right + 1)} />
          {/* a pencil that draws a line by itself, then wonders who is holding it */}
          {t > who - 0.4 && (
            <g transform={`translate(${mix(1180, 1000, pen)} ${mix(120, 640, pen)}) rotate(${-30 + (t > who + 1.4 ? sn(t, 0.8) * 14 : 0)}) scale(${popIn(t, who - 0.4)})`}>
              <path d="M0 0L-14 -40H14Z" fill="#f4d6a8" stroke={INK} strokeWidth={4} />
              <path d="M0 0L-5 -14H5Z" fill={NAVY} />
              <rect x={-14} y={-240} width={28} height={200} fill={SAFFRON} stroke={INK} strokeWidth={4} />
              <rect x={-14} y={-268} width={28} height={30} rx={6} fill="#f08a9a" stroke={INK} strokeWidth={4} />
            </g>
          )}
          {t > who - 0.4 && <path d={`M1180 120L${mix(1180, 1000, pen)} ${mix(120, 640, pen)}`} stroke={NAVY} strokeWidth={5} strokeDasharray="12 8" opacity={0.7} />}
        </g>
      )}
      {plan > 0 && <Actor t={t} id="tara_think" x={250} y={1130} gh={820} mood={t > who ? 'worry' : 'calm'} lx={0.8} ly={-0.3} o={pr(t, st + 0.3, st + 0.9)} seed={0.2} />}
      {t > who + 0.8 && (
        <g transform={`translate(1700 230) scale(${popIn(t, who + 0.8)}) rotate(${sn(t, 1.2) * 8})`}>
          <text textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={190} fill={GOLD} stroke={NAVY} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">
            ?
          </text>
        </g>
      )}
      <Pop t={t} a={right} b={LE(2) + 0.6} x={1060} y={1010} s={80} c="#ffd9e2">
        right angles
      </Pop>
    </g>
  );
};

/* 3  Under the streets run drains ... Only the water flows on. */
const S3: React.FC<T> = ({t}) => {
  const dr = wd(3, 'drains'),
    mort = wd(3, 'mortar'),
    lift = wd(3, 'lift'),
    every = wd(3, 'Every'),
    each = wd(3, 'Each'),
    sump = wd(3, 'sump'),
    sink = wd(3, 'sinks'),
    flows = wd(3, 'flows');
  const v = fly(t, [[L(3) - 0.4, 960, 520, 1.06], [dr - 0.3, 940, 560, 1.12], [dr + 0.9, 760, 785, 1.5], [lift + 0.6, 720, 790, 1.55], [every, 900, 700, 1.3], [every + 1.0, 960, 560, 1.04], [each, 980, 560, 1.06], [LE(3) + 0.8, 1040, 560, 1.1]]);
  const cut = pr(t, dr - 0.2, dr + 0.8, eio),
    X0 = -100,
    TX = 330,
    TG = 560,
    [palmX] = at('tara_crouch', TX, 790, TG, 810, 660),
    K = Math.floor((palmX + 60 - X0) / 118),
    up = kf(t, [[lift - 0.1, 0], [lift + 0.35, 1], [lift + 1.2, 1], [lift + 1.6, 0]], eio),
    pipes = pr(t, every - 0.1, every + 0.9),
    lens = pr(t, each - 0.3, each + 0.4, back);
  return (
    <g>
      <Paint />
      <Place id="street" v={v} d={1}>
        {cut > 0 && (
          <g>
            <clipPath id="cut3">
              <rect x={-120} y={560} width={2200} height={226 + 400 * cut} />
            </clipPath>
            <g clipPath="url(#cut3)">
              <DrainCut t={t} x0={X0} x1={2040} y={786} lift={up} k={K} mortar={pr(t, mort - 0.3, mort + 0.4) * (1 - pr(t, mort + 1.4, mort + 1.8))} />
            </g>
            <path d={`M-120 ${786 + 400 * cut}H2060`} stroke={INK} strokeWidth={5} opacity={cut < 1 ? 1 : 0} />
          </g>
        )}
        {/* every house is joined to the street drain */}
        {pipes > 0 &&
          [640, 1060, 1500, 1790].map((x, i) => {
            const q = pr(pipes, i * 0.12, i * 0.12 + 0.5),
              ye = 786;
            if (q <= 0) return null;
            // under each house front, a drain pipe goes down through the paving into the street drain
            const yb = mix(ye, 905, q);
            return (
              <g key={i}>
                <ellipse cx={x} cy={ye - 4} rx={26} ry={9} fill="#3a2010" stroke="#8a5a3a" strokeWidth={3} />
                <path d={`M${x} ${ye}V${yb}`} stroke={INK} strokeWidth={36} strokeLinecap="round" />
                <path d={`M${x} ${ye}V${yb}`} stroke="#c0743f" strokeWidth={28} strokeLinecap="round" />
                <path d={`M${x} ${ye + 4}V${yb - 4}`} stroke={LAPIS} strokeWidth={13} strokeDasharray="20 10" strokeDashoffset={-t * 60} strokeLinecap="round" />
              </g>
            );
          })}
        {t < each ? (
          <Actor t={t} id="tara_crouch" x={TX} y={790} gh={TG} mood={t > lift ? 'happy2' : 'calm'} lx={0.6} ly={0.8} sw={120} seed={0.4} />
        ) : (
          <Actor t={t} id="tara_point" flip x={TX} y={790} gh={TG} mood={t > sink ? 'happy2' : 'sly'} lx={0.9} ly={0} seed={0.4} />
        )}
      </Place>
      <Pop t={t} a={mort - 0.1} b={lift - 0.2} x={1220} y={1000} s={64} c="#fff3d6">
        bricks in mortar
      </Pop>
      <Pop t={t} a={lift + 0.1} b={every - 0.2} x={1200} y={380} s={78} c="#ffe9a8">
        lift out to clean
      </Pop>
      <Pop t={t} a={every + 0.3} b={each - 0.3} x={960} y={150} s={84} c="#cfe2ff">
        every house joined
      </Pop>
      {/* a sump, opened up */}
      {lens > 0 && (
        <g transform={`translate(1260 600) scale(${lens * 0.9})`}>
          <circle r={440} fill="#fff" stroke={INK} strokeWidth={6} />
          <clipPath id="lens3">
            <circle r={426} />
          </clipPath>
          <g clipPath="url(#lens3)">
            <rect x={-440} y={-440} width={880} height={880} fill="url(#gEarth)" />
            <rect x={-440} y={-440} width={880} height={170} fill="#f3d4a8" />
            <path d="M-440 -270H440" stroke={INK} strokeWidth={4} />
            <Sump t={t} x={0} y={-200} flow={1} settle={pr(t, sink - 0.3, sink + 1.4)} on={1} />
          </g>
          <text x={0} y={-326} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={38} fill="#6b4226">
            simplified, not to scale
          </text>
          <text x={-300} y={-120} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={IVORY} stroke={INK} strokeWidth={8} paintOrder="stroke">
            house
          </text>
          <text x={300} y={-40} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={IVORY} stroke={INK} strokeWidth={8} paintOrder="stroke">
            street
          </text>
        </g>
      )}
      <Pop t={t} a={sump} x={1260} y={140} s={90} c={GOLD}>
        SUMP
      </Pop>
      <Pop t={t} a={sink} b={flows - 0.2} x={470} y={990} s={80} c="#e8c8a8">
        dirt sinks
      </Pop>
      <Pop t={t} a={flows} x={470} y={990} s={80} c="#cfeaff">
        water flows on
      </Pop>
    </g>
  );
};

/* 4  Then Tara spots the order ... He bought the spotlight before the king. */
const S4: React.FC<T> = ({t}) => {
  const st = wd(4, 'streets'),
    dr = wd(4, 'drains'),
    hs = wd(4, 'houses'),
    mr = wd(4, 'Mr') - 0.3,
    bought = wd(4, 'bought'),
    spot = wd(4, 'spotlight'),
    king = wd(4, 'king');
  const gal = t > mr;
  const v1 = fly(t, [[L(4) - 0.4, 1100, 620, 1.2], [st, 1080, 580, 1.12], [hs + 1, 1050, 560, 1.08], [mr, 1040, 560, 1.1]]);
  const v2 = fly(t, [[mr, 1000, 640, 1.42], [bought, 1000, 600, 1.3], [spot + 0.6, 1000, 600, 1.2], [LE(4) + 0.8, 1010, 610, 1.24]]);
  const swing = pr(t, spot - 0.3, spot + 0.5, back);
  const ticks = [wd(4, 'bought') + 0.1, spot - 0.2, spot + 0.3];
  return (
    <g>
      <Paint />
      {!gal && (
        <g>
          <Place id="citadel" v={v1} d={1}>
            <rect x={-200} y={-200} width={2400} height={1500} fill="#fff8e8" opacity={0.35} />
          </Place>
          <Layer v={v1}>
            <g transform="translate(820 180) scale(0.86)">
              <Plan t={t} c={1} s={pr(t, wd(4, 'order') - 0.2, st + 0.8)} d={pr(t, dr - 0.1, dr + 1.0)} h={pr(t, hs, hs + 1.6, lin)} />
            </g>
            <Actor t={t} id="tara_point" x={520} y={1150} gh={900} flip mood={t > st ? 'happy2' : 'calm'} lx={0.9} ly={0} seed={0.6} />
          </Layer>
          <Pop t={t} a={st + 0.2} b={hs - 0.1} x={1330} y={1000} s={70} c="#cfe2ff">
            1. streets and drains
          </Pop>
          <Pop t={t} a={hs} x={1330} y={1000} s={70} c="#ffd9b8">
            2. then houses
          </Pop>
        </g>
      )}
      {gal && (
        <g>
          <Gallery t={t} v={v2} spot={1} aim={[mix(PX, 1290, swing), mix(PY, 1060, swing), mix(250, 210, swing)]} carpet={1} ropes={1} sign={1}>
            <Reserved t={t} p={1} />
            <Actor t={t} id="sethi_worry" x={1290} y={1074} gh={640} a={sn(t, 0.45) * 1.4} />
          </Gallery>
          {/* Mr Sethi's own order of work */}
          <g transform={`translate(520 375) scale(${popIn(t, mr + 0.3)}) rotate(${-3 + sn(t, 4) * 1})`}>
            <Card x={0} y={0} w={520} h={470} a={0}>
              <Word x={0} y={-150} s={50} c={PLUM}>
                MY PLAN
              </Word>
              {['1. spotlight', '2. velvet stand', '3. brass sign', '4. a king'].map((r, i) => (
                <g key={i}>
                  <text x={-200} y={-70 + i * 82} fontFamily={fontFamily} fontWeight={800} fontSize={48} fill={NAVY}>
                    {r}
                  </text>
                  {i < 3 && t > ticks[i] && <path d={`M192 ${-88 + i * 82}l14 16 28 -36`} stroke="#2a9a4a" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`scale(${popIn(t, ticks[i])})`} />}
                  {i === 3 && t > king && (
                    <text x={214} y={-70 + i * 82} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64 * popIn(t, king)} fill={VELVET}>
                      ?
                    </text>
                  )}
                </g>
              ))}
            </Card>
          </g>
        </g>
      )}
    </g>
  );
};

/* 5  Next, the bricks ... and a whole civilisation agreed. */
const S5: React.FC<T> = ({t}) => {
  const bricks = wd(5, 'bricks'),
    thick = wd(5, 'thick'),
    twice = wd(5, 'Twice'),
    four = wd(5, 'Four'),
    moh = wd(5, 'Mohenjodaro'),
    har = wd(5, 'Harappa'),
    sett = wd(5, 'settlement'),
    some = wd(5, 'Somebody'),
    agr = wd(5, 'agreed');
  const v = knock(fly(t, [[L(5) - 0.4, 900, 600, 1.16], [bricks + 0.3, 880, 680, 1.3], [thick, 800, 760, 1.3], [four + 1, 820, 760, 1.3], [moh - 0.4, 960, 560, 1.04], [some, 960, 560, 1.04], [some + 0.8, 960, 640, 1.18], [LE(5) + 0.8, 960, 660, 1.2]]), t, bricks + 0.45, 18);
  const fall = pr(t, bricks - 0.1, bricks + 0.45, ei),
    BX = 740,
    BY = 960,
    U = 95,
    map = pr(t, moh - 0.4, moh + 0.2, back) * (1 - pr(t, some - 0.3, some + 0.1)),
    dots = kf(t, [[moh, 0], [moh + 0.2, 0.1], [har, 0.1], [har + 0.2, 0.18], [sett, 0.2], [sett + 1.5, 1]]),
    row = some + 0.2;
  const arrow = (a: number, x1: number, y1: number, x2: number, y2: number, label: string, lx: number, ly: number, c: string) => {
    const p = pr(t, a - 0.1, a + 0.4) * (1 - pr(t, moh - 0.6, moh - 0.3));
    if (p <= 0) return null;
    return (
      <g opacity={p}>
        <path d={`M${x1} ${y1}L${mix(x1, x2, p)} ${mix(y1, y2, p)}`} stroke={NAVY} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${x1} ${y1}L${mix(x1, x2, p)} ${mix(y1, y2, p)}`} stroke={c} strokeWidth={7} strokeLinecap="round" />
        <circle cx={x1} cy={y1} r={9} fill={c} stroke={NAVY} strokeWidth={3} />
        <circle cx={mix(x1, x2, p)} cy={mix(y1, y2, p)} r={9} fill={c} stroke={NAVY} strokeWidth={3} />
        <g transform={`translate(${lx} ${ly}) scale(${popIn(t, a)})`}>
          <circle r={40} fill={c} stroke={NAVY} strokeWidth={5} />
          <text y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={62} fill={NAVY}>
            {label}
          </text>
        </g>
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Place id="house" v={v} d={1}>
        <Motes t={t} n={14} c="#fff3c8" o={0.5} r={3} seed={4} />
        {t < some + 0.1 && (
          <g>
            <Brick x={BX} y={mix(200, BY, fall)} u={U} a={(1 - fall) * -14} units={pr(t, four, four + 0.8)} />
            {t > bricks + 0.4 && t < bricks + 1.3 && <Poof t={t} a={bricks + 0.4} x={BX} y={BY} r={180} n={12} c="#f3d0a8" />}
            {arrow(thick, BX + 2 * U + 2 * U * 0.5 + 30, BY - 2 * U * 0.36, BX + 2 * U + 2 * U * 0.5 + 30, BY - U - 2 * U * 0.36, '1', BX + 3 * U + 100, BY - U * 1.2, '#fff3b0')}
            {arrow(twice, BX + 2 * U + 24, BY + 14, BX + 2 * U + U + 24, BY - 2 * U * 0.36 + 14, '2', BX + 3.6 * U + 60, BY + 50, '#bfe0ff')}
            {arrow(four, BX - 2 * U, BY + 40, BX + 2 * U, BY + 40, '4', BX, BY + 100, '#ffd0b0')}
          </g>
        )}
        {/* the same shape, everywhere: a row of bricks that all agree */}
        {t > row &&
          [...Array(13)].map((_, i) => {
            const top = i >= 7,
              k = top ? i - 7 : i,
              a = row + i * 0.11,
              d = pr(t, a, a + 0.35, ei),
              u = 44,
              y0 = top ? 1010 - u : 1010,
              x = 530 + k * 188 + (top ? 94 : 0),
              nod = t > agr ? Math.abs(Math.sin((t - agr) * 5 + k * 0.4)) * 14 * cl(1.5 - (t - agr) * 0.6) : 0;
            return <Brick key={i} x={x} y={mix(-100, y0, d) - nod} u={u} a={(1 - d) * (i % 2 ? 20 : -20)} />;
          })}
        {t < some ? (
          <Actor t={t} id="tara_point" x={300} y={1010} gh={620} flip mood={t > twice ? 'happy2' : 'calm'} lx={0.9} ly={0.4} seed={0.5} />
        ) : (
          <Actor t={t} id="tara_think" x={335} y={1010} gh={620} mood={t > agr ? 'happy2' : 'sly'} lx={0.9} ly={0.3} seed={0.5} />
        )}
      </Place>
      <SiteMap t={t} x={1360} y={440} w={760} h={640} p={map} dots={dots} />
      <Pop t={t} a={four + 0.2} b={moh - 0.4} x={960} y={160} s={110} c={GOLD}>
        4 : 2 : 1
      </Pop>
      <Pop t={t} a={moh} b={some - 0.3} x={460} y={200} s={70} c="#ffe1c8">
        same shape
      </Pop>
      <Pop t={t} a={agr - 0.1} x={960} y={180} s={96} c={GOLD}>
        one shape for all
      </Pop>
    </g>
  );
};

/* 6  So where is he? ... Not even a good chair. */
const S6: React.FC<T> = ({t}) => {
  const where = wd(6, 'where'),
    pal = wd(6, 'palace'),
    noth = wd(6, 'nothing'),
    thr = wd(6, 'throne'),
    tre = wd(6, 'treasure'),
    ch = wd(6, 'chair');
  const v = fly(t, [[L(6) - 0.4, 960, 500, 1.04], [pal, 960, 560, 1.12], [noth, 960, 640, 1.24], [ch + 0.6, 960, 680, 1.36], [LE(6) + 0.8, 960, 690, 1.4]]);
  const ghost = (kind: 'throne' | 'chest' | 'chair', word: number, x: number, s: number) => {
    const o = pr(t, word - 0.65, word - 0.25) * (1 - pr(t, word + 0.25, word + 0.35));
    return (
      <g key={kind}>
        <Ghost kind={kind} x={x} y={980 + sn(t, 1.4) * 6} s={s * 1.3 * (1 + 0.15 * pr(t, word + 0.1, word + 0.3))} o={o} />
        <Poof t={t} a={word + 0.3} x={x} y={780} r={240} n={14} c="#fff6d0" />
      </g>
    );
  };
  return (
    <g>
      <Paint />
      <Place id="hall" v={v} d={1}>
        <Motes t={t} n={18} c="#fff3c8" o={0.55} r={3.4} seed={2} />
        {/* a museum label for the building */}
        {t > pal - 0.2 && (
          <g transform={`translate(680 960) scale(${popIn(t, pal - 0.2)})`} stroke={INK} strokeWidth={4}>
            <rect x={-8} y={-200} width={16} height={200} fill="url(#gBrassH)" />
            <ellipse cy={-4} rx={44} ry={12} fill="url(#gBrass)" />
            <g transform={`rotate(${sn(t, 3) * 2} 0 -250)`}>
              <rect x={-150} y={-300} width={300} height={110} rx={12} fill="url(#gCard)" />
              <text y={-226} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={58} fill={PLUM} stroke="none">
                PALACE
              </text>
            </g>
            {t > noth && (
              <text x={196} y={-228} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={96 * popIn(t, noth)} fill={VELVET} stroke="#fff" strokeWidth={8} paintOrder="stroke">
                ?
              </text>
            )}
          </g>
        )}
        {ghost('throne', thr, 960, 0.85)}
        {ghost('chest', tre, 1000, 0.8)}
        {ghost('chair', ch, 980, 0.8)}
        {[thr, tre, ch].map((a, i) => (
          <g key={i}>
            <Cross t={t} a={a + 0.3} b={a + 0.8} x={960 + 20 * i} y={560} s={64} />
          </g>
        ))}
        {t > pal - 0.3 && t < noth ? <Actor t={t} id="sethi_proud" x={1420} y={1010} gh={560} /> : <Actor t={t} id="sethi_worry" x={1420} y={1010} gh={560} a={sn(t, 0.5) * 1.2} />}
        {t < thr - 0.2 ? (
          <Actor t={t} id="tara_think" x={330} y={1020} gh={560} mood={t > noth ? 'sly' : 'calm'} lx={0.8} ly={0.2} seed={0.9} />
        ) : (
          <Actor t={t} id="tara_point" flip x={400} y={1020} gh={560} mood="sly" lx={0.9} ly={0.2} seed={0.9} />
        )}
      </Place>
      <Pop t={t} a={where} b={pal - 0.2} x={960} y={160} s={96} c="#ffe9a8">
        where is he?
      </Pop>
      <Pop t={t} a={noth} b={thr - 0.3} x={960} y={160} s={78} c="#ffe1c8">
        nothing spectacular
      </Pop>
      <Pop t={t} a={ch + 0.4} x={960} y={160} s={80} c="#ffe1c8">
        not even a chair
      </Pop>
    </g>
  );
};

/* 7  A grand tomb, then ... There is no pile of gold. */
const S7: React.FC<T> = ({t}) => {
  const tomb = wd(7, 'tomb'),
    but = wd(7, 'But'),
    pots = wd(7, 'pots'),
    orn = wd(7, 'ornaments'),
    prec = wd(7, 'precious'),
    mr = wd(7, 'Mr'),
    gold = wd(7, 'gold'),
    no = wd(7, 'no'),
    gold2 = wd(7, 'gold', 2),
    asks = wd(7, 'asks');
  const v = fly(t, [[L(7) - 0.4, 1160, 560, 1.18], [tomb, 1120, 540, 1.2], [but, 1000, 600, 1.12], [pots - 0.4, 860, 760, 1.36], [prec + 0.4, 900, 740, 1.32], [mr, 1100, 600, 1.16], [no, 1180, 560, 1.22], [LE(7) + 0.8, 1160, 580, 1.2]]);
  const worry = (t > wd(7, 'modest') && t < asks) || t > no;
  const bub1 = pr(t, wd(7, 'grand') - 0.1, wd(7, 'grand') + 0.4, back) * (1 - pr(t, but - 0.2, but + 0.1));
  const bub2 = pr(t, asks - 0.1, asks + 0.4, back) * (1 - pr(t, gold2 + 0.9, gold2 + 1.2)),
    grow = pr(t, asks + 0.1, gold + 0.3, eo);
  const sag = pr(t, no, gold2 + 0.6, ei);
  const rise = (a: number) => pr(t, a - 0.2, a + 0.5, back);
  return (
    <g>
      <Paint />
      <Place id="dig" v={v} d={1}>
        <Motes t={t} n={16} c="#fff3c8" o={0.5} r={3} seed={5} />
        {/* what a grave really holds: pots and beads, rising out of the trench */}
        <g transform={`translate(0 ${(1 - rise(pots)) * 120})`} opacity={cl(rise(pots) * 3)}>
          <Pot x={620} y={880} s={0.95} kind={0} a={sn(t, 3) * 2} />
          <Pot x={780} y={890} s={0.8} kind={1} a={sn(t, 3.4, 0.3) * 2} />
        </g>
        <g transform={`translate(0 ${(1 - rise(orn)) * 120})`} opacity={cl(rise(orn) * 3)}>
          <Beads t={t} x={960} y={872} w={230} sag={0.1} />
        </g>
        {t > prec && <Glint t={t} x={1030} y={830} r={22} per={1.4} />}
        <Actor t={t} id={worry ? 'sethi_worry' : 'sethi_proud'} x={1430} y={1090} gh={700} a={worry ? -4 + sn(t, 0.5) * 1.5 : 0} />
        {/* his dream: a grand tomb, then a pile of gold */}
        <Bubble t={t} x={1000} y={300} w={460} h={330} tx={1320} ty={480} p={bub1}>
          <g transform="translate(1000 400)" stroke={INK} strokeWidth={5} strokeLinejoin="round">
            <path d="M-160 0V-110H160V0Z" fill="url(#gStone)" />
            <path d="M-110 -110Q0 -250 110 -110Z" fill="url(#gGold)" />
            <path d="M-30 0V-70Q0 -100 30 -70V0Z" fill={PLUM} />
            <Glint t={t} x={40} y={-190} r={22} per={1.3} />
          </g>
        </Bubble>
        <Bubble t={t} x={1000} y={300} w={460} h={330} tx={1320} ty={480} p={bub2}>
          <g transform={`translate(1000 420) scale(${0.25 + 0.75 * grow}) translate(-1000 -420)`}>
            <GoldHeap t={t} x={1000} y={420} s={1.15} sag={sag} />
          </g>
          {t > no + 0.2 && <Poof t={t} a={no + 0.2} x={1000} y={360} r={150} n={12} c="#fff6c8" />}
        </Bubble>
      </Place>
      <Pop t={t} a={but + 0.1} b={pots - 0.1} x={760} y={170} s={84} c="#ffe1c8">
        modest graves
      </Pop>
      <Pop t={t} a={pots} b={orn - 0.1} x={700} y={170} s={84} c="#ffd0b0">
        pots
      </Pop>
      <Pop t={t} a={orn} b={mr - 0.2} x={760} y={170} s={84} c="#cfe2ff">
        ornaments
      </Pop>
      <Pop t={t} a={gold2 + 0.3} x={760} y={980} s={96} c="#ffe9a8">
        no pile of gold
      </Pop>
    </g>
  );
};

/* 8  Then, a stone statue ... Nobody knows who he was. */
const S8: React.FC<T> = ({t}) => {
  const st = wd(8, 'statue'),
    bear = wd(8, 'bearded'),
    robe = wd(8, 'robe'),
    pk = wd(8, 'priestking'),
    cries = wd(8, 'cries'),
    borr = wd(8, 'borrowed'),
    meso = wd(8, 'Mesopotamia'),
    nob = wd(8, 'Nobody');
  const v = fly(t, [[L(8) - 0.4, 880, 560, 1.12], [st, 820, 560, 1.2], [bear, 800, 500, 1.5], [robe + 0.5, 800, 540, 1.45], [pk + 0.4, 900, 600, 1.22], [cries + 0.6, 1040, 600, 1.16], [borr, 900, 600, 1.26], [nob + 0.4, 820, 560, 1.4], [LE(8) + 0.8, 820, 560, 1.44]]);
  const up = pr(t, st - 0.3, st + 0.8, back),
    tag = pr(t, borr - 0.2, borr + 0.7, eo),
    q = pr(t, nob, nob + 0.5, back);
  return (
    <g>
      <Paint />
      <Place id="archive" v={v} d={1}>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#fff8e8" opacity={0.26} />
        <Glow x={330} y={620} r={260 + 10 * sn(t, 1.3)} c="#ffe8a8" o={0.6} />
        <Glow x={1300} y={570} r={240 + 10 * sn(t, 1.1)} c="#ffe8a8" o={0.6} />
        <Motes t={t} n={18} c="#fff3c8" o={0.5} r={3} seed={7} />
        <Statue t={t} x={800} y={770} s={1.08} up={up} />
        {/* the name plaque */}
        {t > pk - 0.2 && (
          <g transform={`translate(800 830) scale(${popIn(t, pk - 0.2)})`} stroke={INK} strokeWidth={4}>
            <rect x={-200} y={-46} width={400} height={92} rx={12} fill="url(#gBrass)" />
            <text y={20} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={56} fill="#4a2a08" stroke="none">
              PRIEST-KING
            </text>
            {t > nob && <path d={`M-180 0L${mix(-180, 180, pr(t, nob, nob + 0.4))} 0`} stroke={VELVET} strokeWidth={10} strokeLinecap="round" />}
          </g>
        )}
        {/* the tag that says where the name came from */}
        {tag > 0 && (
          <g transform={`translate(${mix(-300, 400, tag)} ${mix(300, 620, tag)}) rotate(${mix(-40, -8, tag) + sn(t, 1.6) * 3})`} stroke={INK} strokeWidth={4}>
            <path d={`M190 -10Q240 ${10 + sn(t, 1.6) * 8} 300 70`} stroke="#c9a46a" strokeWidth={4} fill="none" />
            <path d="M-170 -70H150L195 -10L150 50H-170Z" fill="#fff4d8" />
            <circle cx={160} cy={-10} r={10} fill="#e8c88a" />
            <text x={-10} y={-26} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={NAVY} stroke="none">
              borrowed from
            </text>
            <text x={-10} y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={42} fill={VELVET} stroke="none">
              Mesopotamia
            </text>
          </g>
        )}
        {q > 0 && (
          <g transform={`translate(1010 ${470 + sn(t, 1.4) * 8}) scale(${q}) rotate(${sn(t, 1.9) * 8})`}>
            <text textAnchor="middle" y={60} fontFamily={fontFamily} fontWeight={800} fontSize={200} fill={GOLD} stroke={NAVY} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">
              ?
            </text>
          </g>
        )}
        <Actor t={t} id={t > cries - 0.4 ? 'sethi_faint' : 'sethi_worry'} x={1350} y={1080} gh={720} flip={t > cries - 0.4} a={t > cries - 0.4 ? -3 + sn(t, 0.7) * 2 : 0} />
        {t > cries - 0.2 && t < borr && <Sparks t={t} n={10} x={1180} y={250} w={420} h={300} r={22} c="#fff1a8" />}
      </Place>
      <Pop t={t} a={robe - 0.1} b={pk - 0.2} x={1280} y={200} s={70} c="#ffd9cf">
        patterned robe
      </Pop>
      <Pop t={t} a={nob + 0.3} x={960} y={150} s={86} c="#ffe9a8">
        nobody knows
      </Pop>
    </g>
  );
};

/* 9  Surely somebody wrote it down ... And nobody alive can read it. */
const S9: React.FC<T> = ({t}) => {
  const wrote = wd(9, 'wrote'),
    seals = wd(9, 'seals'),
    four = wd(9, 'four'),
    rtl = wd(9, 'right'),
    lng = wd(9, 'longest'),
    tw = wd(9, 'twentysix'),
    nob = wd(9, 'nobody'),
    read = wd(9, 'read');
  const v = fly(t, [[L(9) - 0.4, 1060, 600, 1.2], [seals, 1060, 640, 1.5], [lng - 0.3, 1080, 640, 1.55], [lng + 0.4, 1000, 600, 1.3], [LE(9) + 0.8, 980, 600, 1.34]]);
  const sealIn = pr(t, L(9) + 0.2, L(9) + 1.0, back),
    cloud = pr(t, four - 0.2, four + 1.2) * (1 - pr(t, rtl + 0.6, rtl + 1.1)),
    sweep = pr(t, rtl - 0.1, rtl + 1.1, lin),
    strip = pr(t, lng - 0.1, tw + 0.2, lin),
    n26 = Math.min(26, Math.round(strip * 26)),
    qs = pr(t, nob - 0.1, read + 0.5);
  const sealX = 960,
    sealY = 500,
    S = 400;
  const G = 1300,
    TX = 210,
    TY = 1460,
    [hx, hy] = at('tara_stand', TX, TY, G, 568, 282);
  return (
    <g>
      <Paint />
      <Place id="archive" v={v} d={1}>
        <Glow x={1300} y={570} r={260 + 10 * sn(t, 1.1)} c="#ffe8a8" o={0.7} />
      </Place>
      <rect width={1920} height={1080} fill="#fff6e4" opacity={0.3} />
      <Motes t={t} n={22} c="#fff3c8" o={0.55} r={3.4} seed={9} />
      {/* a cloud of signs: about four hundred of them */}
      {cloud > 0 &&
        [...Array(400)].map((_, i) => {
          const a = i * 2.39996,
            r = 280 + Math.sqrt(i) * 34,
            q = pr(cloud, (i / 400) * 0.6, (i / 400) * 0.6 + 0.4, eo);
          if (q <= 0) return null;
          const x = sealX + Math.cos(a + t * 0.04) * r * q * 1.25,
            y = sealY + Math.sin(a + t * 0.04) * r * q * 0.8;
          if (x < -40 || x > 1960 || y < -40 || y > 1120) return null;
          return <Glyph key={i} i={i * 7 + (i % 3)} x={x} y={y} s={30} c="#6a4a2a" w={0.17} />;
        })}
      {t > seals - 0.2 && <Glow x={sealX} y={sealY} r={420} c="#fff1a8" o={pr(t, seals - 0.2, seals + 0.3) * (1 - pr(t, seals + 0.8, seals + 1.6))} />}
      {sealIn > 0 && (
        <g transform={`translate(0 ${(1 - sealIn) * 400}) `}>
          <Seal t={t} x={sealX} y={sealY} S={S * sealIn} a={sn(t, 5) * 1.5} signs={6} q={qs} light={t > rtl - 0.1 && t < rtl + 1.1 ? sweep : -1} />
        </g>
      )}
      {/* right to left */}
      {t > rtl - 0.1 && t < lng && (
        <g opacity={pr(t, rtl - 0.1, rtl + 0.2) * (1 - pr(t, lng - 0.3, lng))}>
          <path d={`M${1300} 240H${mix(1300, 620, sweep)}`} stroke={NAVY} strokeWidth={20} strokeLinecap="round" />
          <path d={`M${1300} 240H${mix(1300, 620, sweep)}`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
          <path d={`M${mix(1300, 620, sweep) + 40} 206L${mix(1300, 620, sweep)} 240L${mix(1300, 620, sweep) + 40} 274`} stroke={GOLD} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {/* the longest inscription: about 26 signs */}
      {strip > 0 && (
        <g transform="translate(960 850)">
          <rect x={-565} y={-70} width={1425} height={140} rx={26} fill="url(#gStone)" stroke={INK} strokeWidth={5} />
          {[...Array(n26)].map((_, i) => (
            <g key={i}>
              <Glyph i={(i * 3 + 1) % 10} x={800 - i * 52} y={0} s={46} c="#6e5a40" w={0.15} />
              {qs > 0 && (
 <text x={800 - i * 52} y={-84} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={50 * pr(qs, i / 40, i / 40 + 0.3, back)} fill={VELVET}>
                  ?
                </text>
              )}
            </g>
          ))}
        </g>
      )}
      {strip > 0 && (
        <g transform={`translate(1640 690) scale(${popIn(t, lng)})`}>
          <rect x={-120} y={-56} width={240} height={112} rx={24} fill={NAVY} stroke="#fff" strokeWidth={5} />
          <Word x={0} y={28} s={80} c={GOLD}>
            {String(n26)}
          </Word>
        </g>
      )}
      <Actor t={t} id="tara_stand" x={TX} y={TY} gh={G} mood={t > nob ? 'worry' : 'calm'} lx={0.9} ly={-0.2} seed={0.8} o={pr(t, wrote - 0.2, wrote + 0.4)} />
      {t > wrote - 0.2 && (
        <g opacity={pr(t, wrote - 0.2, wrote + 0.4)}>
          <Glass x={hx - 8} y={hy - 130} r={84} a={-10 + sn(t, 2.2) * 4} id="gl9">
            <rect x={-100} y={-100} width={200} height={200} fill="#fff6dc" opacity={0.5} />
            <Glyph i={4} x={0} y={0} s={90} c="#6e5a40" w={0.14} />
          </Glass>
        </g>
      )}
      <Pop t={t} a={four} b={rtl - 0.2} x={960} y={150} s={92} c={GOLD}>
        about 400 signs
      </Pop>
      <Pop t={t} a={rtl} b={lng - 0.3} x={960} y={150} s={92} c="#cfe2ff">
        right to left
      </Pop>
      <Pop t={t} a={read} x={960} y={150} s={92} c="#ffd9cf">
        still unread
      </Pop>
    </g>
  );
};

/* 10  So Tara does what good inspectors do ... looks for fingerprints. */
const S10: React.FC<T> = ({t}) => {
  const ins = wd(10, 'inspectors'),
    face = wd(10, 'face'),
    fp = wd(10, 'fingerprints');
  const v = knock(fly(t, [[L(10) - 0.4, 1260, 560, 1.18], [face, 1360, 520, 1.3], [fp, 1380, 520, 1.36], [LE(10) + 0.8, 1300, 560, 1.22]]), t, fp + 0.4, 10);
  const fall = pr(t, face + 0.1, face + 0.9, ei);
  const BX = 1400,
    BY = 470;
  const pins: [number, number, number][] = [[BX - 200, BY - 40, 0], [BX + 40, BY + 110, 1], [BX + 210, BY - 60, 2]];
  return (
    <g>
      <Paint />
      <Place id="archive" v={v} d={1}>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#fff8e8" opacity={0.26} />
        <Glow x={1300} y={570} r={250} c="#ffe8a8" o={0.6} />
        {/* the case board on an easel */}
        <g stroke={INK} strokeWidth={5}>
          <path d={`M${BX - 260} ${BY + 600}L${BX - 200} ${BY + 220}M${BX + 260} ${BY + 600}L${BX + 200} ${BY + 220}M${BX} ${BY + 640}L${BX} ${BY + 220}`} stroke="#6b3a22" strokeWidth={18} strokeLinecap="round" />
          <rect x={BX - 330} y={BY - 230} width={660} height={460} rx={14} fill="#c98f58" />
          <rect x={BX - 310} y={BY - 210} width={620} height={420} rx={8} fill="#e0b07a" stroke="#a8743e" strokeWidth={3} />
          {[...Array(30)].map((_, i) => (
            <circle key={i} cx={BX - 300 + rnd(i) * 600} cy={BY - 200 + rnd(i * 3) * 400} r={3} fill="#a8743e" stroke="none" />
          ))}
        </g>
        {/* three fingerprints: a drain, a brick, a weight, joined by red string */}
        {t > fp - 0.6 && (
          <g>
            <path d={`M${pins[0][0]} ${pins[0][1] - 70}L${pins[1][0]} ${pins[1][1] - 70}L${pins[2][0]} ${pins[2][1] - 70}`} stroke="#d6283a" strokeWidth={6} fill="none" strokeDasharray="1200" strokeDashoffset={1200 * (1 - pr(t, fp - 0.1, fp + 0.5))} />
            {pins.map(([x, y, k], i) => {
              const p = popIn(t, fp - 0.6 + i * 0.2, 0.3);
              return (
                <g key={i} transform={`translate(${x} ${y}) scale(${p}) rotate(${(rnd(i) - 0.5) * 10})`} stroke={INK} strokeWidth={4}>
                  <rect x={-90} y={-80} width={180} height={170} rx={8} fill="#fffaf0" />
                  {k === 0 && (
                    <g>
                      <rect x={-60} y={-10} width={120} height={46} fill="url(#gBrickF)" />
                      <rect x={-46} y={0} width={92} height={26} fill="url(#gWater)" strokeWidth={2} />
                      <rect x={-60} y={-26} width={120} height={16} fill="#e2814f" />
                    </g>
                  )}
                  {k === 1 && <Brick x={0} y={40} u={26} />}
                  {k === 2 && <Cube x={0} y={44} s={70} />}
                  <Print x={36} y={-30} r={34} o={0.75} a={20} />
                  <circle cx={0} cy={-70} r={12} fill="#d6283a" />
                </g>
              );
            })}
          </g>
        )}
        {/* the wanted poster, with no face on it */}
        {fall < 1 && (
          <g transform={`translate(${BX + fall * 120} ${BY + fall * 900}) rotate(${fall * 50})`} stroke={INK} strokeWidth={4}>
            <rect x={-170} y={-200} width={340} height={400} fill="#fff4d8" />
            <text y={-130} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill={VELVET} stroke="none">
              WANTED
            </text>
            <ellipse cx={0} cy={10} rx={86} ry={100} fill="#f0e0c0" strokeDasharray="14 10" />
            <text y={24} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={90} fill="#c9a46a" stroke="none">
              ?
            </text>
            <text y={170} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={NAVY} stroke="none">
              THE KING
            </text>
            <circle cx={0} cy={-190} r={12} fill="#d6283a" />
          </g>
        )}
        <Actor t={t} id={t > fp - 0.2 ? 'tara_point' : 'tara_think'} flip={t > fp - 0.2} x={760} y={1090} gh={760} mood={t > fp ? 'happy2' : t > ins ? 'sly' : 'calm'} lx={0.9} ly={-0.1} seed={0.3} />
      </Place>
      <Pop t={t} a={fp - 0.1} x={1340} y={120} s={84} c={GOLD}>
        fingerprints
      </Pop>
    </g>
  );
};

/* 11  Weights, first ... No shopkeeper invents that alone. */
const W = [1, 2, 4, 8, 16];
const S11: React.FC<T> = ({t}) => {
  const wts = wd(11, 'Weights'),
    cub = wd(11, 'cubes'),
    times = [wd(11, 'one'), wd(11, 'two'), wd(11, 'four'), wd(11, 'eight'), wd(11, 'sixteen')],
    dbl = wd(11, 'double'),
    pots = wd(11, 'Pots'),
    sh = wd(11, 'shopkeeper');
  const close = t < pots - 0.3;
  const v = close ? fly(t, [[L(11) - 0.4, 820, 600, 1.3], [cub, 790, 640, 1.55], [dbl + 1, 800, 630, 1.58]]) : fly(t, [[pots - 0.3, 900, 700, 1.3], [pots + 1.2, 960, 640, 1.1], [LE(11) + 0.8, 960, 620, 1.06]]);
  const xs = [586, 642, 710, 794, 897],
    CY = 716;
  const side = (n: number) => 41 * Math.cbrt(n);
  const row = (a: number, y: number, kind: number) => {
    const p = pr(t, a - 0.1, a + 0.7, eo);
    return [...Array(5)].map((_, i) => {
      const x = mix(-300, 640 + i * 175, p),
        bob = t > sh ? Math.abs(Math.sin((t - sh) * 4)) * 14 : 0;
      return (
        <g key={kind + '-' + i} transform={`translate(${x} ${y - bob})`}>
          {kind === 0 && <Pot x={0} y={0} s={0.7} kind={1} />}
          {kind === 1 && <Seal t={t} x={0} y={-40} S={78} signs={3} />}
          {kind === 2 && <Brick x={0} y={0} u={28} />}
        </g>
      );
    });
  };
  return (
    <g>
      <Paint />
      <Place id="market" v={v} d={1}>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#fff8ec" opacity={0.14} />
        <Motes t={t} n={16} c="#fff3c8" o={0.5} r={3} seed={11} />
        {/* the painted balance catches the light */}
        <Glow x={700} y={610} r={170} c="#fff1a8" o={pr(t, wts - 0.2, wts + 0.4) * (0.7 + 0.15 * sn(t, 1.1))} />
        <Glint t={t} x={700} y={560} r={16} per={1.7} />
        {close &&
          W.map((n, i) => {
            // the cubes rattle down onto the counter on 'cubes'; each one hops and is counted on its number
            const a = times[i] - 0.25,
              ap = cub - 0.3 + i * 0.12,
              drop = pr(t, ap, ap + 0.3, ei),
              d = pr(t, a, a + 0.35, eio);
            if (t < ap) return null;
            const y = mix(CY - 200, CY, drop) - Math.sin(d * Math.PI) * 60;
            return (
              <g key={n}>
                {d > 0 && d < 1 && <Glow x={xs[i]} y={CY - side(n) / 2} r={side(n) * 1.4} c="#fff1a8" o={Math.sin(d * Math.PI)} />}
                <Cube x={xs[i]} y={y} s={side(n)} />
                <Poof t={t} a={ap + 0.3} x={xs[i]} y={CY} r={34} n={6} c="#f3e0c0" />
                <Poof t={t} a={a + 0.35} x={xs[i]} y={CY} r={40} n={8} c="#f3e0c0" />
                <g transform={`translate(${xs[i] + 6} ${CY + 30}) scale(${popIn(t, a + 0.3)})`}>
                  <rect x={-19} y={-17} width={38} height={34} rx={8} fill={IVORY} stroke={INK} strokeWidth={2.5} />
                  <text y={10} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={27} fill={NAVY}>
                    {n}
                  </text>
                </g>
              </g>
            );
          })}
        {/* each double the last */}
        {close &&
          t > dbl - 0.3 &&
          [0, 1, 2, 3].map((i) => {
            const p = pr(t, dbl - 0.3 + i * 0.15, dbl + 0.1 + i * 0.15);
            const x1 = xs[i],
              x2 = xs[i + 1],
              top = CY - side(W[i + 1]) - 34,
              mx = (x1 + x2) / 2;
            return (
              <g key={i} opacity={p}>
                <path d={`M${x1} ${top + 14}Q${mx} ${top - 40} ${mix(x1, x2, p)} ${top + 14}`} stroke={NAVY} strokeWidth={7} fill="none" strokeLinecap="round" />
                <path d={`M${x1} ${top + 14}Q${mx} ${top - 40} ${mix(x1, x2, p)} ${top + 14}`} stroke={GOLD} strokeWidth={3.5} fill="none" strokeLinecap="round" />
                <g transform={`translate(${mx} ${top - 44}) scale(${popIn(t, dbl - 0.2 + i * 0.15)})`}>
                  <circle r={25} fill={GOLD} stroke={NAVY} strokeWidth={3} />
                  <text y={10} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={29} fill={NAVY}>
                    ×2
                  </text>
                </g>
              </g>
            );
          })}
        {!close && (
          <g>
            {row(pots, 835, 0)}
            {row(wd(11, 'seals'), 950, 1)}
            {row(wd(11, 'bricks'), 1045, 2)}
          </g>
        )}
        {!close && <Actor t={t} id="tara_crouch" x={380} y={1050} gh={620} mood={t > sh ? 'happy2' : 'calm'} lx={0.9} ly={0.4} sw={130} />}
      </Place>
      <Pop t={t} a={cub} b={times[0] - 0.2} x={760} y={170} s={84} c="#f3e6cf">
        little stone cubes
      </Pop>
      <Pop t={t} a={dbl} b={pots - 0.3} x={700} y={160} s={84} c={GOLD}>
        each double the last
      </Pop>
      <Pop t={t} a={pots + 0.9} x={960} y={150} s={84} c="#ffe1c8">
        just as alike
      </Pop>
    </g>
  );
};

/* 12  Drains before houses ... Your book thinks they probably had some kind of democracy. */
const S12: React.FC<T> = ({t}) => {
  const dr = wd(12, 'Drains'),
    one = wd(12, 'One'),
    hon = wd(12, 'Honest'),
    dec = wd(12, 'decisions'),
    cen = wd(12, 'centuries'),
    hist = wd(12, 'Historians'),
    no = wd(12, 'No'),
    each = wd(12, 'each'),
    state = wd(12, 'state'),
    book = wd(12, 'book'),
    demo = wd(12, 'democracy');
  const v = knock(knock(knock(fly(t, [[L(12) - 0.4, 1300, 720, 1.45], [one, 1250, 720, 1.38], [hon + 0.6, 1100, 640, 1.2], [dec, 960, 560, 1.06], [hist, 960, 540, 1.04], [LE(12) + 0.8, 960, 540, 1.06]]), t, dr + 0.3, 14), t, one + 0.3, 14), t, hon + 0.3, 14);
  const badges: [number, number, number, number][] = [[1050, 760, dr, 0], [1450, 820, one, 1], [1700, 640, hon, 2]];
  const gather = pr(t, hist - 0.3, hist + 0.6, eio);
  const cards = pr(t, hist - 0.2, hist + 0.5, back),
    dim = pr(t, book - 0.2, book + 0.4),
    four = pr(t, book, book + 0.6, back);
  const card = (i: number, a: number, title: string, kids: any) => {
    const p = pr(t, a - 0.2, a + 0.4, back) * cards;
    if (p <= 0) return null;
    const x = mix(420 + i * 540, 260 + i * 420, dim),
      y = mix(560, 330, dim);
    return (
      <g key={i} transform={`translate(${x} ${y}) scale(${p * mix(1.25, 0.95, dim)})`} opacity={mix(1, 0.7, dim)}>
        <Card x={0} y={0} w={400} h={340} a={(i - 1) * 2}>
          {kids}
          <Word x={0} y={142} s={44} c={NAVY}>
            {title}
          </Word>
        </Card>
      </g>
    );
  };
  const towns = [[-100, 40], [0, -30], [100, 40]];
  return (
    <g>
      <Paint />
      <Place id="citadel" v={v} d={1}>
        <Days t={t} a={dec - 0.2} b={hist} n={6} x0={700} x1={1900} y={300} h={220} />
        {badges.map(([x, y, a, k], i) => {
          const p = pr(t, a - 0.05, a + 0.3, back);
          if (p <= 0) return null;
          return (
            <g key={i} transform={`translate(${mix(x, 600 + i * 380, gather)} ${mix(y - (1 - p) * 200, 700 + (i === 1 ? 40 : 0), gather) - Math.abs(Math.sin((t - hist) * 4 + i)) * 16 * gather}) scale(${(1.5 - 0.5 * p) * (1 - pr(t, no - 0.35, no + 0.05))})`}>
              <Glow x={0} y={0} r={200} c="#fff1a8" o={0.6 + 0.1 * sn(t, 1.3, i * 0.3)} />
              <circle r={110} fill="#fffaf0" stroke={INK} strokeWidth={6} />
              <Print x={0} y={0} r={96} c="#e8c88a" o={0.8} />
              {k === 0 && (
                <g stroke={INK} strokeWidth={4}>
                  <rect x={-70} y={-24} width={140} height={58} fill="url(#gBrickF)" />
                  <rect x={-54} y={-10} width={108} height={30} fill="url(#gWater)" strokeWidth={2} />
                  <rect x={-70} y={-44} width={140} height={20} fill="#e2814f" />
                </g>
              )}
              {k === 1 && <Brick x={0} y={30} u={30} />}
              {k === 2 && <Cube x={-6} y={50} s={84} />}
            </g>
          );
        })}
      </Place>
      <Pop t={t} a={dr} b={one - 0.1} x={960} y={150} s={80} c="#cfe2ff">
        drains before houses
      </Pop>
      <Pop t={t} a={one} b={hon - 0.1} x={960} y={150} s={80} c="#ffd0b0">
        one brick for all
      </Pop>
      <Pop t={t} a={hon} b={dec - 0.1} x={960} y={150} s={80} c="#f3e6cf">
        honest weights
      </Pop>
      <Pop t={t} a={cen - 0.2} b={hist - 0.2} x={960} y={150} s={90} c={GOLD}>
        for centuries
      </Pop>
      {gather > 0 && t < no && (
        <g opacity={gather * (1 - pr(t, no - 0.35, no))}>
          <path d="M600 700Q790 560 980 740Q1170 560 1360 700" stroke="#d6283a" strokeWidth={8} fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - gather)} />
        </g>
      )}
      <Pop t={t} a={hist} b={no - 0.15} x={960} y={330} s={110} c="#ffe9a8">
        who decided?
      </Pop>
      {card(0, no, 'no rulers', (
        <g>
          {towns.map(([x, y], j) => (
            <MiniTown key={j} x={x} y={y} s={1} />
          ))}
          <Figure x={-60} y={110} s={0.8} c={LAPIS} />
          <Figure x={0} y={110} s={0.8} c={SAFFRON} />
          <Figure x={60} y={110} s={0.8} c={PLUM} />
        </g>
      ))}
      {card(1, each, 'one ruler each', (
        <g>
          {towns.map(([x, y], j) => (
            <g key={j}>
              <MiniTown x={x} y={y + 40} s={1} />
              <Crown x={x} y={y - 50 + sn(t, 1.4, j * 0.3) * 4} s={0.6} />
            </g>
          ))}
        </g>
      ))}
      {card(2, state, 'one state', (
        <g>
          {towns.map(([x, y], j) => (
            <g key={j}>
              <MiniTown x={x} y={y + 50} s={1} />
              <path d={`M0 -70L${x} ${y + 0}`} stroke={BRASS} strokeWidth={4} strokeDasharray="8 6" />
            </g>
          ))}
          <Crown x={0} y={-90 + sn(t, 1.4) * 4} s={1.1} />
        </g>
      ))}
      {/* Tara and Mr Sethi come in for the verdict */}
      {t > book + 0.1 && (
        <g>
          <Actor t={t} id="tara_point" flip x={mix(-200, 290, pr(t, book + 0.1, book + 0.8, eo))} y={1200} gh={720} mood={t > demo ? 'happy2' : 'sly'} lx={0.9} ly={0} seed={0.2} />
          <Actor t={t} id={t > demo - 0.1 ? 'sethi_worry' : 'sethi_proud'} x={mix(2200, 1690, pr(t, book + 0.2, book + 0.9, eo))} y={1230} gh={760} a={t > demo ? sn(t, 0.5) * 1.5 : 0} />
        </g>
      )}
      {/* what the book thinks */}
      {four > 0 && (
        <g transform={`translate(1000 ${mix(900, 760, four)}) scale(${four * 0.95})`}>
          <Glow x={0} y={0} r={360} c="#fff1a8" o={0.7} />
          <Card x={0} y={0} w={500} h={440} a={2}>
            {[...Array(7)].map((_, j) => {
              const a = (j / 7) * Math.PI * 2 - Math.PI / 2,
                up = t > demo ? Math.abs(Math.sin((t - demo) * 3 + j)) : 0;
              return <Figure key={j} x={Math.cos(a) * 140} y={Math.sin(a) * 90 + 40} s={0.9} c={[LAPIS, SAFFRON, PLUM, '#2a9a6a', VELVET, '#3aa0c8', '#e07a2a'][j]} arm={up} />;
            })}
            <circle cx={0} cy={30} r={36} fill="url(#gBrickF)" stroke={INK} strokeWidth={4} />
            <Word x={0} y={-150} s={46} c={PLUM}>
              your book:
            </Word>
            <Word x={0} y={196} s={46} c={NAVY}>
              some democracy?
            </Word>
          </Card>
        </g>
      )}
    </g>
  );
};

/* 13  And somebody did the actual cleaning ... We will never know their names. */
const S13: React.FC<T> = ({t}) => {
  const lifted = wd(13, 'lifted'),
    cleared = wd(13, 'cleared'),
    see = wd(13, 'see'),
    names = wd(13, 'names');
  const v = fly(t, [[L(13) - 0.4, 720, 760, 1.55], [lifted, 760, 760, 1.55], [cleared + 0.6, 820, 740, 1.45], [see, 900, 640, 1.25], [names, 960, 520, 1.05], [LE(13) + 1, 960, 500, 1.04]], 0.6);
  const CX = 820,
    CY = 812,
    up = kf(t, [[lifted - 0.1, 0], [lifted + 0.6, 1], [cleared + 0.8, 1], [cleared + 1.6, 0]], eio),
    glow = pr(t, see - 0.2, see + 2.4, lin),
    sw = kf(t, [[cleared - 0.4, 0], [cleared, 1], [cleared + 1.5, 1], [cleared + 2, 0]], eio);
  return (
    <g>
      <Paint />
      <Place id="street" v={v} d={1}>
        {/* the golden morning light */}
        <rect x={-200} y={-200} width={2400} height={1500} fill="#ffcf7a" opacity={0.16} style={{mixBlendMode: 'multiply'}} />
        <g style={{mixBlendMode: 'screen'}}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${-200 + i * 260} -100L${40 + i * 260} -100L${900 + i * 300} 1200L${600 + i * 300} 1200Z`} fill="#fff0c0" opacity={0.18 + 0.05 * sn(t, 4, i * 0.3)} />
          ))}
        </g>
        {/* a broom left against the wall, which sweeps by itself while the sumps are cleared */}
        <g transform={`translate(${mix(1140, 1000, sw)} ${mix(735, 800, sw)}) rotate(${mix(-14, 0, sw) + sw * Math.sin((t - cleared) * 7) * 16})`} stroke={INK} strokeWidth={3}>
          <rect x={-5} y={-260} width={10} height={220} rx={4} fill="#8a5a30" />
          <path d="M-34 -40H34L44 0H-44Z" fill="#d9b06a" />
          {[-30, -15, 0, 15, 30].map((x) => (
            <path key={x} d={`M${x * 0.9} -36L${x * 1.2} -2`} stroke="#a8843e" />
          ))}
        </g>
        {/* footprints of somebody we never see: they walk up to the cover, and later walk on */}
        {[...Array(18)].map((_, i) => {
          const first = i < 9,
            k = first ? i : i - 9,
            a = first ? mix(L(13) + 0.3, lifted - 0.2, k / 8) : mix(cleared + 1.7, see + 1.4, k / 8),
            x = first ? mix(150, CX - 70, k / 8) : mix(CX + 90, 1750, k / 8),
            y = 872 + (k % 2 ? 22 : -22) * (first ? 1 : -1),
            o = pr(t, a, a + 0.15) * (1 - pr(t, names, names + 1.2)) * 0.8;
          if (o <= 0) return null;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(90) scale(1.5 1.25)`} opacity={o}>
              <ellipse cx={0} cy={-8} rx={11} ry={16} fill="#7a4a2a" />
              <ellipse cx={0} cy={16} rx={8} ry={9} fill="#7a4a2a" />
            </g>
          );
        })}
        {/* the cover is lifted, as if by hands we cannot see, and put back */}
        <rect x={CX - 36} y={CY - 18} width={72} height={36} fill="#5a3422" opacity={up > 0.05 ? 0.85 : 0} />
        <g transform={`translate(${CX + up * 90} ${CY - Math.sin(up * Math.PI) * 120 - up * 10}) rotate(${up * 14})`}>
          <rect x={-38} y={-20} width={76} height={40} rx={5} fill="#e9bf90" stroke="#8a5a3a" strokeWidth={3} />
          <rect x={-38} y={8} width={76} height={12} rx={4} fill="#c99568" />
          <path d="M-28 -12H10" stroke="#fbe2c0" strokeWidth={4} strokeLinecap="round" />
        </g>
        {t > cleared && t < cleared + 1 && <Poof t={t} a={cleared} x={CX} y={CY} r={60} n={8} c="#e8c8a0" />}
        {[0, 1, 2].map((i) => {
          const a = cleared + 0.25 + i * 0.45;
          return t > a && t < a + 0.9 ? <Poof key={i} t={t} a={a} x={1000 + (i % 2 ? 40 : -40)} y={804} r={70} n={8} c="#f0d6b0" /> : null;
        })}
        {up > 0.05 && <Glow x={CX + up * 90} y={CY - 40} r={110} c="#fff1a8" o={0.6 * up} />}
        {/* their work, all along the street */}
        {glow > 0 &&
          [...Array(26)].map((_, i) => {
            const x = 30 + i * 74,
              q = cl(glow * 2.2 - Math.abs(x - CX) / 1000);
            return (
              <g key={i} opacity={q}>
                <ellipse cx={x} cy={812 + (i % 2) * 6} rx={40} ry={14} fill="#fff1a8" opacity={0.7} style={{mixBlendMode: 'screen'}} />
                <rect x={x - 32} y={800 + (i % 2) * 6} width={64} height={24} rx={6} fill="none" stroke="#ffd24a" strokeWidth={4} />
              </g>
            );
          })}
      </Place>
      <Motes t={t} n={34} c="#fff1c0" o={0.65} r={3.6} vx={18} vy={-6} />
    </g>
  );
};

/* 14  Saturday ... Or kings. Or nobody. Or everybody. */
const S14: React.FC<T> = ({t}) => {
  const sat = wd(14, 'Saturday'),
    spot = wd(14, 'spotlight'),
    brick = wd(14, 'brick'),
    four = wd(14, 'four'),
    brass = wd(14, 'brass'),
    under = wd(14, 'Underneath'),
    k = wd(14, 'kings'),
    nob = wd(14, 'nobody'),
    eve = wd(14, 'everybody');
  const v = fly(t, [[L(14) - 0.4, 960, 560, 1.04], [spot, 960, 600, 1.08], [four - 0.3, 900, 700, 1.3], [brass - 0.3, 890, 700, 1.32], [brass + 0.8, 650, 600, 1.4], [under, 670, 640, 1.42], [under + 1.2, 680, 640, 1.42], [eve + 0.8, 690, 650, 1.38], [eve + 2.6, 900, 700, 1.24], [LE(14) + 7, 955, 760, 1.4]]);
  const on = t < spot - 0.2 ? 0 : t < spot ? (rnd(Math.floor(t * 30)) > 0.4 ? 1 : 0.3) : 1;
  const bp = popIn(t, spot - 0.1, 0.5),
    shown = kf(t, [[wd(14, 'added'), 0], [wd(14, 'line') + 0.2, 1], [nob - 0.1, 1], [nob + 0.3, 2], [eve - 0.1, 2], [eve + 0.3, 3]]);
  const dims = pr(t, four - 0.1, four + 0.4) * (1 - pr(t, brass - 0.3, brass));
  const sx = kf(t, [[under - 0.8, 1440], [under + 0.3, 1225], [eve + 1.0, 1225], [eve + 1.8, 1370]], eio);
  return (
    <g>
      <Paint />
      <Gallery t={t} v={v} spot={on} carpet={1} ropes={1} sign={1} plate={pr(t, under - 0.1, under + 0.8, eo)} lines={['Or kings.', 'Or nobody.', 'Or everybody.']} shown={shown}>
        {/* opening day */}
        <g transform={`translate(960 ${180 + sn(t, 3.2) * 4})`}>
          <path d="M-260 -200V-60M260 -200V-60" stroke={BRASS} strokeWidth={6} />
          <path d="M-290 -60H290V90L0 140L-290 90Z" fill={PLUM} stroke={INK} strokeWidth={5} />
          <Word x={0} y={18} s={56} c="#ffe9a8">
            {t > sat ? 'OPEN TODAY' : 'OPENS SATURDAY'}
          </Word>
        </g>
        {bp > 0 && (
          <g transform={`translate(${PX} ${PY + 8}) scale(${bp})`}>
            <Brick x={-24} y={0} u={60} />
            <Glint t={t} x={60} y={-80} r={24} per={2} />
          </g>
        )}
        {dims > 0 && (
          <g opacity={dims}>
            {[
              ['4', PX - 20, PY + 58],
              ['2', PX + 150, PY - 10],
              ['1', PX - 160, PY - 30],
            ].map(([n, x, y], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(${popIn(t, four + i * 0.3)})`}>
                <circle r={30} fill="#fffaf0" stroke={NAVY} strokeWidth={4} />
                <text y={16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY}>
                  {n}
                </text>
              </g>
            ))}
          </g>
        )}
        {t > under - 0.2 && t < eve ? (
          <Actor t={t} id="tara_point" flip x={250} y={1066} gh={640} mood="sly" lx={0.9} ly={0.3} seed={0.6} />
        ) : (
          <Actor t={t} id="tara_stand" x={250} y={1066} gh={640} mood={t > eve ? 'happy2' : 'calm'} lx={0.6} ly={-0.2} seed={0.6} />
        )}
        <Actor t={t} id={t > brass && t < eve + 1.8 ? 'sethi_worry' : 'sethi_proud'} x={sx} y={1068 - Math.abs(Math.sin(sx * 0.05)) * 8 * ((t > under - 0.8 && t < under + 0.3) || (t > eve + 1.0 && t < eve + 1.8) ? 1 : 0)} gh={640} />
      </Gallery>
      <Confetti t={t} a={eve + 0.5} x={960} y={300} n={70} v={1300} life={3.4} />
      <Recap
        t={t}
        a={LE(14) + 1.7}
        rows={['Mohenjodaro: a high Citadel, a big Lower Town', 'Grid streets, covered drains laid out first', 'Bricks 4 : 2 : 1, weights 1, 2, 4, 8, 16', 'Script on seals: about 400 signs, unread', 'Planning shows decisions, rulers unknown']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, from: ['#9fd4ff', 960, 540]},
  {C: S3, from: ['#f3c48a', 960, 700]},
  {C: S4, from: ['#f6e2b4', 1240, 560]},
  {C: S5, from: ['#e2814f', 900, 900]},
  {C: S6, from: ['#fff2b0', 960, 600]},
  {C: S7, from: ['#ffd23a', 1000, 300]},
  {C: S8, from: ['#ffe8a8', 800, 560]},
  {C: S9, k: 'zoom'},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#f6dcae', 1400, 470]},
  {C: S12, from: ['#ffd23a', 960, 540]},
  {C: S13, k: 'dis'},
  {C: S14, from: ['#fff1a8', 955, 815]},
];
