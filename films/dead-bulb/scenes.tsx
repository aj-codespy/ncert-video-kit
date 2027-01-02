// "Why Did One Dead Bulb Darken the Whole Wedding?"  One scene per line of script.txt.
import React from 'react';
import {type P, Confetti, L, LE, Layer, Motes, Pic, Place, Pop, Rays, Recap, Sparks, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, mixc, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Actor,
  Bokeh,
  Branch,
  Bulb,
  Card,
  Dancer,
  Dial,
  Flash,
  GOLDL,
  Gate,
  Glow,
  Hmm,
  INK,
  Join,
  Ladder,
  MARI,
  NAVY,
  Note,
  PINK,
  Paint,
  Petals,
  ROYAL,
  Shadow,
  Stopwatch,
  Strand,
  Supply,
  along,
  at,
  dOf,
  flashAt,
  lin,
  mkPath,
  popIn,
  roundRect,
  swag,

  type Path,
} from './cast';

type T = {t: number};
const pulse = (t: number, a: number, d = 0.5) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));

/* ================= the garden gate: where all the lights hang ================= */
// Rohan's side (left): string A on the top two rows, string B on the low row. They meet at J, on the first pole.
const J: P = [177, 640];
const PA = mkPath([...swag([[-40, 262], [177, 232], [336, 322], [446, 388]], 26).pts, ...swag([[446, 470], [336, 420], [177, 352]], 22).pts, [177, 360], [177, 600], J]);
const PB = mkPath([J, ...swag([[177, 640], [336, 662], [446, 640], [585, 612]], 22).pts]);
// Ishaan's side (right): ladder C on top, ladder D (added later) below it
const PC = swag([[1990, 262], [1748, 232], [1590, 322], [1480, 388]], 26);
const PD = swag([[1990, 452], [1748, 432], [1590, 502], [1480, 560]], 22);
const NA = 30,
  NB = 22,
  NC = 24;
const DEADB = 19; // the bulb that dies in Rohan's second string (number 98 of its hundred: the third from the far end)
const DEADC = 19; // the bulb that dies in Ishaan's top string

type GateState = {
  a?: number; // brightness of A (0 off, 1 full)
  b?: number; // brightness of B; -1 = not hung yet
  dimL?: boolean;
  deadB?: boolean;
  c?: number;
  d?: number; // -1 = not hung yet
  deadC?: boolean;
  joined?: boolean; // the plug at J is in
  openJ?: number;
  flickL?: number;
};
const GateLights: React.FC<{t: number; s: GateState}> = ({t, s}) => {
  const {a = 1, b = -1, dimL, deadB, c = 1, d = -1, deadC, openJ = 0, flickL = 0} = s;
  return (
    <g>
      <Strand t={t} pa={PA} n={NA} r={9} on={a} dim={dimL} seed={1} flick={flickL} />
      {b >= 0 && <Strand t={t} pa={PB} n={NB} r={9} on={b} dim={dimL} dead={deadB ? [DEADB] : []} seed={2} flick={flickL} />}
      {b < 0 && (
        <g transform={`translate(${J[0]} ${J[1]})`}>
          <rect x={-10} y={0} width={20} height={26} rx={5} fill="#f6f1e6" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {b >= 0 && <Join x={J[0]} y={J[1] + 6} s={0.22} open={openJ} a={90} />}
      <Ladder t={t} pa={PC} gap={34} n={NC} r={9} on={c} dead={deadC ? [DEADC] : []} seed={3} />
      {d >= 0 && <Ladder t={t} pa={PD} gap={34} n={NC} r={9} on={d} seed={4} />}
    </g>
  );
};
/** the garden at sunset with its lights; children are pinned to the painting */
const Garden: React.FC<{t: number; v: View; s: GateState; children?: any; front?: any; petals?: number}> = ({t, v, s, children, front, petals = 1}) => (
  <g>
    <Place id="gate" v={v} d={1}>
      <g style={{mixBlendMode: 'screen'}} opacity={0.5}>
        <Rays x={960} y={470} n={16} r={1500} c="#ffd9a0" o={0.18 + 0.04 * sn(t, 5)} a={t * 1.2} />
      </g>
      {[[255, 880], [413, 830], [517, 905], [548, 800], [735, 800], [765, 905], [870, 830], [1020, 880]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={60 + 6 * sn(t, 1.7, i * 0.2)} fill="url(#gHalo)" opacity={0.55} />
      ))}
      <GateLights t={t} s={s} />
      {children}
    </Place>
    <Layer v={v} d={1.3}>
      <Petals t={t} n={22} o={petals} />
    </Layer>
    <Motes t={t} n={28} c="#fff0c0" o={0.55} r={3.4} />
    {front}
  </g>
);

/* 0  One bulb died at eight o'clock. ... The horse took it very well. */
const S0: React.FC<T> = ({t}) => {
  const pop = wd(0, 'died'),
    flare = wd(0, 'bulb') - 0.35,
    why = wd(0, 'why'),
    grm = wd(0, 'groom'),
    horse = wd(0, 'horse', 2),
    very = wd(0, 'very');
  const dark = t > pop;
  const hx = kf(t, [[grm - 0.6, -520], [horse - 0.4, 640], [LE(0) + 2, 760]], (x) => x),
    walk = t < horse - 0.4 ? 1 : 0.25,
    bob = Math.abs(Math.sin(t * 4.2)) * 10 * walk;
  const head = at('horse_walk', hx, 1076 - bob, 520, 150, 356, true);
  const [bx, by] = along(PB, ((DEADB + 0.5) / NB) * PB.len);
  const v = knock(
    fly(t, [
      [0, bx + 10, by - 10, 1.5],
      [pop, bx, by, 1.58],
      [wd(0, 'oclock') + 0.3, bx - 30, by - 30, 1.56],
      [why + 0.2, 440, 620, 1.5],
      [wd(0, 'hundred') + 0.3, 900, 560, 1.04],
      [grm, 820, 600, 1.08],
      [horse - 0.5, 700, 640, 1.18],
      [horse + 0.3, head[0] - 60, head[1] + 60, 1.58],
      [LE(0) + 1, head[0] - 40, head[1] + 70, 1.6],
    ]),
    t,
    pop,
    16,
  );
  // before it dies, the bulb flares and flickers: the one thing to look at in the first second
  const fl = t < flare || t > pop ? 0 : pr(t, flare, pop, ei) * (0.75 + 0.25 * Math.sin(t * 47));
  return (
    <g>
      <Paint />
      <Garden t={t} v={v} s={{a: dark ? 0 : 0.55, b: dark ? 0 : 0.55, dimL: true, deadB: t > pop, c: 1}}>
        {fl > 0 && (
          <g transform={`translate(${bx} ${by + 18})`}>
            <circle r={60 + 170 * fl} fill="url(#gHalo)" opacity={0.95} />
            {[...Array(8)].map((_, i) => (
              <path key={i} d={`M0 0L${Math.cos(i * 0.785 + t * 2) * (50 + 110 * fl)} ${Math.sin(i * 0.785 + t * 2) * (50 + 110 * fl)}`} stroke="#ffb52a" strokeWidth={5 + 5 * fl} strokeLinecap="round" opacity={0.95 * fl} />
            ))}
            <circle r={12 + 14 * fl} fill="#fffef6" opacity={0.6 + 0.4 * fl} />
          </g>
        )}
        {t > pop && t < pop + 0.8 && (
          <g>
            <circle cx={bx} cy={by + 18} r={160 * (1 - (t - pop) / 0.8)} fill="url(#gHalo)" opacity={1 - (t - pop) / 0.8} />
            <Sparks t={t} n={12} x={bx - 60} y={by - 30} w={120} h={110} r={14} c="#fff6c0" />
            <circle cx={bx} cy={by + 18} r={20 + (t - pop) * 160} fill="none" stroke="#fff" strokeWidth={8 * (1 - (t - pop) / 0.8)} />
          </g>
        )}
        {t > pop + 0.3 && t < why + 0.3 && (
          <circle cx={bx} cy={by + 18} r={30 + 2 * sn(t, 0.6)} fill="none" stroke={NAVY} strokeWidth={3} strokeDasharray="8 6" opacity={pr(t, pop + 0.3, pop + 0.6) * (1 - pr(t, why, why + 0.3))} />
        )}
        <Shadow x={hx + 40} y={1080} w={560} />
        <Actor t={t} id="horse_walk" x={hx} y={1076 - bob} h={520} flip a={sn(t, 0.48) * 1.2 * walk} shut={pulse(t, very, 0.55)} seed={0.7} />
      </Garden>
      <Card t={t} a={wd(0, 'hundred') - 0.2} b={grm - 0.2} x={300} y={150} s={64} c="#fffaf0" bg={NAVY}>
        200 dark
      </Card>
      <Card t={t} a={why + 1.3} b={grm - 0.2} x={1580} y={150} s={56} c={NAVY} bg="#fff3c8">
        all still lit
      </Card>
    </g>
  );
};

/* ================= the lawn in the afternoon ================= */
const LAWNY = 1046;
const Lawn: React.FC<{t: number; v: View; children?: any; warm?: number; sun?: number}> = ({t, v, children, warm = 0, sun = 0}) => (
  <g>
    <Place id="lawn" v={v} d={1}>
      <g transform={`translate(${mix(1500, 1880, sun)} ${mix(60, 200, sun)})`}>
        <circle r={150} fill="url(#gHalo)" opacity={0.8} />
        <circle r={46} fill="#fff6d0" />
      </g>
      {children}
    </Place>
    <rect width={1920} height={1080} fill="#ff9a40" opacity={warm * 0.18} style={{mixBlendMode: 'multiply'}} />
    <Motes t={t} n={22} c="#fff7d8" o={0.6} r={3} />
  </g>
);
// Rohan's single wire on the left poles, Ishaan's two wires on the right poles
const PR = swag([[397, 383], [775, 378], [1092, 372]], 20);
const PI = swag([[1360, 572], [1587, 566], [1780, 560]], 12);

/* 1  That afternoon, the bride gave her two brothers one job. Lights. ... Hmm, says Ishaan. */
const S1: React.FC<T> = ({t}) => {
  const gave = wd(1, 'gave'),
    job = wd(1, 'Lights'),
    left = wd(1, 'left'),
    right = wd(1, 'right'),
    ten = wd(1, 'Ten'),
    hmm = wd(1, 'Hmm');
  const rx = kf(t, [[left - 0.5, 760], [left + 0.1, 470]], back),
    ix = kf(t, [[right - 0.5, 1180], [right + 0.1, 1460]], back);
  const v = fly(t, [
    [L(1) - 0.4, 960, 520, 1.12],
    [job, 960, 500, 1.06],
    [left, 900, 560, 1.03],
    [ten - 0.3, 900, 560, 1.03],
    [ten + 0.3, 520, 640, 1.48],
    [hmm - 0.3, 560, 640, 1.48],
    [hmm + 0.3, 1400, 640, 1.48],
    [LE(1) + 1, 1420, 650, 1.52],
  ]);
  const scroll = pr(t, gave, gave + 0.8, eo),
    unroll = pr(t, job - 0.35, job + 0.15, eo);
  return (
    <g>
      <Paint />
      <Lawn t={t} v={v}>
        <Shadow x={rx} y={LAWNY} w={260} />
        <Shadow x={ix} y={LAWNY} w={240} />
        <Actor t={t} id="rohan_proud" x={rx} y={LAWNY} h={620} mood={t > ten ? 'grin' : t > job ? 'happy' : 'calm'} ly={t < job + 0.6 ? -0.6 : 0} lx={t > ten ? 0.4 : 0.2} a={t > left - 0.3 && t < left + 0.5 ? -4 : sn(t, 3.3) * 0.6} sq={GOLDL} seed={0.2} />
        <Actor t={t} id="ishaan_think" x={ix} y={LAWNY} h={620} mood={t > hmm ? 'focus' : 'calm'} ly={t < job + 0.6 ? -0.6 : 0} lx={t > ten ? -0.7 : -0.3} a={t > right - 0.3 && t < right + 0.5 ? 4 : sn(t, 3.7, 0.4) * 0.6} seed={0.6} />
      </Lawn>
      {/* the job, on a scroll from the bride (she stays out of the picture) */}
      {t > gave && t < left && (
        <g transform={`translate(960 ${mix(-160, 230, scroll) + sn(t, 2.2) * 6}) rotate(${sn(t, 2.6) * 2}) scale(${1 - pr(t, left - 0.4, left, ei)})`}>
          <path d="M-6 -200V-80M6 -200V-80" stroke={PINK} strokeWidth={6} />
          <rect x={-260} y={-90} width={520} height={30} rx={15} fill="url(#gBrassH)" stroke={INK} strokeWidth={4} />
          <rect x={-230} y={-66} width={460} height={unroll * 200} fill="url(#gIvory)" stroke={INK} strokeWidth={4} />
          {unroll > 0.6 && (
            <text y={52} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={96} fill={PINK} opacity={pr(t, job - 0.1, job + 0.2)}>
              LIGHTS
            </text>
          )}
          <rect x={-260} y={-66 + unroll * 200} width={520} height={30} rx={15} fill="url(#gBrassH)" stroke={INK} strokeWidth={4} />
        </g>
      )}
      {(() => {
        const [x1, y1] = [960 + (rx - v.cx) * v.z, 540 + (LAWNY - 690 - v.cy) * v.z],
          [x2, y2] = [960 + (ix - v.cx) * v.z, 540 + (LAWNY - 690 - v.cy) * v.z];
        return (
          <g>
            <Card t={t} a={wd(1, 'Rohan')} b={ten - 0.35} x={x1} y={y1} s={48}>
              Rohan
            </Card>
            <Card t={t} a={wd(1, 'Ishaan')} b={ten - 0.35} x={x2} y={y2} s={48}>
              Ishaan
            </Card>
          </g>
        );
      })()}
      {t > ten && t < hmm + 0.3 && (
        <g>
          <Stopwatch t={t} x={430} y={250} s={popIn(t, ten) * 1.1} k={pr(t, ten + 0.2, hmm, lin) * 0.9} />
          <Pop t={t} a={ten + 0.15} b={hmm + 0.3} x={760} y={200} s={92} c={GOLDL}>
            10 min!
          </Pop>
        </g>
      )}
      <Hmm t={t} x={1250} y={300} p={pr(t, hmm, LE(1) + 0.8, lin) * 2.2} s={2.6} />
    </g>
  );
};

/* 2  Rohan runs one wire from bulb to bulb ... changes outfit twice. */
const S2: React.FC<T> = ({t}) => {
  const runs = wd(2, 'runs'),
    line = wd(2, 'line'),
    ish = wd(2, 'Ishaan'),
    lays = wd(2, 'lays'),
    every = wd(2, 'every'),
    them = wd(2, 'them'),
    all = wd(2, 'all'),
    so = wd(2, 'So'),
    ch = wd(2, 'changes'),
    tw = wd(2, 'twice');
  const hang = pr(t, runs, line + 0.2, lin),
    rails = pr(t, lays, wd(2, 'wires') + 0.4, eo),
    rung = t < every ? 0 : pr(t, every, all + 0.2, lin) * 0.4 + pr(t, all, so - 0.1, (x) => x * x) * 0.6;
  // Rohan steps along with the end of his wire in his hands
  const [fx, fy] = along(PR, PR.len * hang),
    [hdx, hdy] = at('rohan_reach', 0, 0, 640, 540, 70),
    rx = fx - hdx,
    ry = Math.min(1056, fy - hdy);
  const [gx] = along(PI, PI.len * Math.max(0.15, Math.min(rung, 1))),
    [jdx] = at('ishaan_join', 0, 0, 640, 655, 392),
    ix = cl(gx - jdx, 1300, 1700);
  const inRoom = t > so - 0.15;
  const v = fly(t, [
    [L(2) - 0.4, 560, 560, 1.32],
    [line, 900, 560, 1.32],
    [ish - 0.1, 1000, 560, 1.18],
    [lays + 0.5, 1500, 580, 1.36],
    [every, 1520, 560, 1.4],
    [wd(2, 'bridge'), 1560, 540, 1.58],
    [them + 0.2, 1540, 540, 1.5],
    [all + 0.2, 1000, 560, 1.04],
    [so, 980, 560, 1.06],
  ]);
  const room = fly(t, [[so - 0.2, 1000, 560, 1.22], [ch, 940, 560, 1.3], [LE(2) + 0.6, 960, 570, 1.34]]);
  // in the dressing room: walk behind the screen, come out in a new pocket square; twice
  const dx = kf(t, [[so - 0.1, 1560], [so + 0.6, 900], [so + 0.85, 740], [ch - 0.1, 740], [ch + 0.25, 1180], [ch + 0.4, 1190], [tw - 0.55, 720], [tw - 0.15, 720], [tw + 0.2, 1180]], eio),
    sqc = t < ch ? GOLDL : t < tw ? PINK : '#2fb88a',
    behind = dx < 1060 && t > so + 0.5;
  return (
    <g>
      <Paint />
      {!inRoom && (
        <Lawn t={t} v={v} warm={pr(t, all - 0.3, so)} sun={pr(t, all - 0.4, so - 0.1, eio)}>
          <Supply t={t} x={330} y={935} s={0.46} on={0} plug={0} />
          <Supply t={t} x={1240} y={925} s={0.42} on={0} plug={0} />
          <Strand t={t} pa={PR} n={14} r={11} on={0} reveal={hang} seed={5} />
          {hang < 1 && hang > 0 && <path d={`M${fx} ${fy}q-30 60 -10 120`} stroke="#2d5a2a" strokeWidth={4} fill="none" />}
          <Shadow x={rx} y={ry} w={240} />
          <Actor o={t < line + 0.4 ? 1 : 0} t={t} id="rohan_reach" x={rx} y={ry - Math.abs(Math.sin(t * 5)) * 6 * (hang > 0 && hang < 1 ? 1 : 0)} h={640} mood={hang >= 1 ? 'smug' : 'focus'} lx={0.6} ly={-0.5} seed={0.2} />
          <Ladder t={t} pa={PI} gap={40} n={12} r={10} on={0} reveal={rails} rungs={rung} seed={6} />
          <Shadow x={ix} y={1040} w={240} />
          <Actor t={t} id="ishaan_join" x={ix} y={1040} h={640} mood="focus" lx={0.5} ly={0.6} seed={0.6} />
          {t >= line + 0.4 && (
            <g>
              <Shadow x={kf(t, [[line + 0.4, rx], [line + 1.6, 560]])} y={1060} w={230} />
              <Actor t={t} id="rohan_proud" x={kf(t, [[line + 0.4, rx], [line + 1.6, 560]])} y={1060 - (t < line + 1.6 ? Math.abs(Math.sin(t * 6)) * 6 : 0)} h={600} mood={t > all ? 'smug' : 'happy'} lx={t < line + 1.6 ? -0.8 : 0.8} sq={GOLDL} a={sn(t, 1.4) * 1.5} seed={0.4} />
            </g>
          )}
        </Lawn>
      )}
      {!inRoom && (
        <g>
          <Card t={t} a={wd(2, 'single')} b={ish} x={960} y={150} s={58}>
            one wire, one line
          </Card>
          <Card t={t} a={wd(2, 'own')} b={all - 0.1} x={960} y={150} s={58} c="#fffaf0" bg={PINK}>
            a bridge for every bulb
          </Card>
          {t > all - 0.1 && (
            <g transform={`translate(1660 190) scale(${popIn(t, all - 0.1)})`}>
              <Stopwatch t={t} x={0} y={0} s={0.8} k={pr(t, all, so, lin) * 3} />
            </g>
          )}
          <Note t={t} a={L(2) + 0.5} b={so - 0.2}>
            bulbs not to scale
          </Note>
        </g>
      )}
      {inRoom && (
        <g>
          <Place id="dressing" v={room} d={1}>
            <Shadow x={dx} y={832} w={230} />
            <Actor t={t} id="rohan_proud" x={dx} y={832 - Math.abs(Math.sin(t * 6)) * 5} h={610} mood={t > ch + 0.3 ? 'grin' : 'happy'} sq={sqc} lx={-0.5} seed={0.4} />
            {behind && (
              <g>
                <clipPath id="scr">
                  <path d="M478 290L1008 290L1008 834L478 834Z" />
                </clipPath>
                <g clipPath="url(#scr)">
                  <Pic id="dressing" x={-96} y={-54} w={2112} />
                </g>
              </g>
            )}
            {[ch, tw].map((c, i) => (
              <g key={i} opacity={pulse(t, c - 0.05, 0.7)}>
                <Sparks t={t} n={7} x={dx - 110} y={420} w={220} h={200} r={20} c="#fff6c0" />
              </g>
            ))}
          </Place>
          <Pop t={t} a={tw} x={1500} y={260} s={110} c={GOLDL} r={-4}>
            x2
          </Pop>
        </g>
      )}
    </g>
  );
};

/* ================= inside the wire: the loop and the procession ================= */
const LOOP = roundRect(330, 240, 1260, 600, 150);
const SUP: P = [960, 840]; // the supply sits on the bottom of the loop
const BULB: P = [960, 240]; // the bulb sits on the top
/** the loop of wire, the supply on it, the bulb on top, and the dancers going round. gap = 0..1 how open the break is */
const Loop: React.FC<{t: number; shift: number; on: number; gap?: number; gapU?: number; mode?: 'dance' | 'freeze' | 'walk'; n?: number; meters?: number; dead?: boolean; snap?: number}> = ({
  t,
  shift,
  on,
  gap = 0,
  gapU = 0,
  mode = 'dance',
  n = 34,
  meters = -1,
  dead,
  snap = 0,
}) => {
  const d = dOf(LOOP),
    G = along(LOOP, gapU);
  return (
    <g>
      <g fill="none" strokeLinejoin="round">
        <path d={d} stroke="#ffcf80" strokeWidth={130} opacity={0.18 + 0.12 * on} />
        <path d={d} stroke="#5a2408" strokeWidth={92} />
        <path d={d} stroke="url(#gCopper)" strokeWidth={84} />
        <path d={d} stroke="#ffe9c0" strokeWidth={62} opacity={0.85} />
        <path d={d} stroke="#fff" strokeWidth={10} strokeDasharray="120 340" strokeDashoffset={-shift} opacity={0.5 * on} transform="translate(0 -22)" />
      </g>
      {gap > 0 && (
        <g transform={`translate(${G[0]} ${G[1]}) rotate(${G[2]})`}>
          <rect x={-60} y={-60} width={120} height={120} fill="#fff4d8" />
          <g transform={`translate(-60 0) rotate(${-50 * gap})`}>
            <rect x={0} y={-46} width={120} height={92} rx={16} fill="url(#gBrass)" stroke={INK} strokeWidth={5} />
            <circle r={18} fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
          </g>
        </g>
      )}
      {[...Array(n)].map((_, i) => {
        const u = (i / n) * LOOP.len + shift,
          [x, y] = along(LOOP, u),
          near = Math.abs(((((u - gapU) % LOOP.len) + LOOP.len * 1.5) % LOOP.len) - LOOP.len / 2);
        if (gap > 0.05 && near < 70) return null;
        const inB = Math.hypot(x - BULB[0], y - BULB[1]) < 70,
          inS = Math.hypot(x - SUP[0], y - SUP[1]) < 120;
        return <Dancer key={i} t={t} x={x} y={y + 18} r={inB ? 24 : 26} seed={i * 1.3} mode={mode} look={0.6} o={inS ? 0.0 : 1} />;
      })}
      <g transform={`translate(${BULB[0]} ${BULB[1] - 50})`}>
        <Bulb x={0} y={0} r={46} on={on} dead={dead ? 1 : 0} snap={snap} />
      </g>
      <Supply t={t} x={SUP[0]} y={SUP[1] + 120} s={0.9} on={1} plug={1} />
      {meters >= 0 &&
        [[330, 540], [1590, 540], [640, 240], [1280, 840]].map(([x, y], i) => <Dial key={i} t={t} x={x} y={y} s={1} v={meters} shake={meters > 0 ? 1 : 0} />)}
    </g>
  );
};
const WireBg: React.FC<{t: number; v: View; o?: number}> = ({t, v, o = 0}) => (
  <g>
    <Place id="wire" v={v} d={0.5} />
    <rect width={1920} height={1080} fill="#fff4dc" opacity={o} />
    <Motes t={t} n={30} c="#fff6d8" o={0.7} r={4} />
  </g>
);

/* 3  But both need the same thing. Electric current is a flow of charge ... while the procession passes through. */
const S3: React.FC<T> = ({t}) => {
  const flow = wd(3, 'flow'),
    loop = wd(3, 'loop') - 0.9,
    comp = wd(3, 'complete'),
    out = wd(3, 'out'),
    back2 = wd(3, 'back'),
    like = wd(3, 'Like'),
    bulb = wd(3, 'bulb'),
    pass = wd(3, 'passes');
  const tunnel = t < loop + 0.4;
  const v = fly(t, [[L(3) - 0.4, 960, 560, 1.02], [flow, 960, 580, 1.2], [loop, 960, 600, 1.4]]);
  // dancers coming up the tunnel, nearer and nearer
  const crowd = [...Array(36)].map((_, i) => {
    const z = (((((t - L(3)) * 0.16 + rnd(i * 2.3)) % 1) + 1) % 1) ** 1.6,
      lane = (rnd(i * 5.1) - 0.5) * 1.5;
    return {i, z, x: 960 + lane * mix(40, 900, z), y: mix(640, 1180, z), r: mix(4, 70, z)};
  });
  const go = t < comp ? 0 : 1;
  const shift = Math.max(0, t - comp) * 170;
  const lv = fly(t, [
    [loop, 960, 560, 1.6],
    [loop + 1.0, 960, 560, 0.92],
    [out, 960, 600, 0.95],
    [back2 + 0.2, 960, 620, 0.98],
    [like, 1380, 380, 1.5],
    [bulb - 0.4, 1260, 320, 1.55],
    [bulb + 0.2, 960, 260, 1.9],
    [LE(3) + 1, 960, 250, 2.0],
  ]);
  return (
    <g>
      <Paint />
      <WireBg t={t} v={v} o={tunnel ? 0 : 0.45} />
      {tunnel && (
        <g>
          {crowd
            .sort((p, q) => p.z - q.z)
            .map((c) => (
              <Dancer key={c.i} t={t} x={c.x} y={c.y} r={c.r * popIn(t, L(3) + rnd(c.i) * 1.2, 0.5)} seed={c.i} mode="dance" look={0} />
            ))}
          <Card t={t} a={wd(3, 'current')} b={loop + 0.3} x={960} y={170} s={66} c="#fffaf0" bg={MARI}>
            current = flow of charge
          </Card>
        </g>
      )}
      {!tunnel && (
        <g>
          <Layer v={lv}>
            <Loop t={t} shift={shift} on={go} gap={1 - pr(t, comp - 0.25, comp + 0.05, back)} gapU={LOOP.len * 0.31} mode={go ? 'dance' : 'walk'} />
            {t > out && t < like && (
              <g opacity={pr(t, out, out + 0.3) * (1 - pr(t, like - 0.3, like))}>
                <path d="M1100 900Q1300 900 1500 760" stroke={PINK} strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray="30 22" strokeDashoffset={-t * 80} />
                <path d="M1470 720L1530 740L1490 800Z" fill={PINK} />
                <path d="M420 760Q620 900 820 900" stroke={PINK} strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray="30 22" strokeDashoffset={-t * 80} opacity={pr(t, back2 - 0.3, back2)} />
                <path d="M800 870L860 900L800 930Z" fill={PINK} opacity={pr(t, back2 - 0.3, back2)} />
              </g>
            )}
          </Layer>
          <Card t={t} a={comp} b={like - 0.2} x={960} y={140} s={62}>
            a complete loop
          </Card>
          <Card t={t} a={wd(3, 'procession')} b={bulb - 0.3} x={560} y={860} s={52} c="#fffaf0" bg={PINK}>
            the procession = the current
          </Card>
          <Note t={t} a={like} b={LE(3) + 1}>
            a picture of the current, not its real speed
          </Note>
        </g>
      )}
    </g>
  );
};

/* 4  At seven, Rohan switches on. ... More bulbs, less light. How? */
const S4: React.FC<T> = ({t}) => {
  const on1 = wd(4, 'on'),
    off = wd(4, 'so') - 0.1,
    joins = wd(4, 'joins'),
    end = wd(4, 'end'),
    on2 = wd(4, 'whole') - 0.25,
    dim = wd(4, 'dimmer'),
    more = wd(4, 'More'),
    how = wd(4, 'How');
  const pw = t < on1 ? 0 : t < off ? 1 : t < on2 ? 0 : 1,
    lever = t < on1 - 0.2 ? 0 : t < off ? pr(t, on1 - 0.2, on1, back) : t < on2 - 0.2 ? 1 - pr(t, off, off + 0.2, back) : pr(t, on2 - 0.2, on2, back),
    hung = t > joins - 0.3,
    a = t < off ? pw : t < on2 ? 0 : 0.55 - 0.1 * pr(t, on2, dim);
  const plug = 1 - pr(t, joins + 0.4, end, eio);
  const v = fly(t, [
    [L(4) - 0.4, 330, 640, 1.22],
    [on1 + 0.2, 330, 620, 1.2],
    [wd(4, 'short') - 0.2, 260, 690, 1.42],
    [joins + 0.2, 250, 760, 1.5],
    [end + 0.2, 240, 760, 1.55],
    [on2 + 0.3, 560, 600, 1.08],
    [dim, 600, 580, 1.05],
    [more, 620, 580, 1.08],
    [LE(4) + 1, 640, 600, 1.16],
  ]);
  const [hx, hy] = at('rohan_reach', 0, 0, 700, 540, 70);
  return (
    <g>
      <Paint />
      <Garden t={t} v={v} s={{a, b: hung ? (t < on2 ? 0 : a) : -1, dimL: t > on2, c: 1, openJ: plug}}>
        <Supply t={t} x={330} y={1010} s={0.5} on={lever} plug={1} />
        {t < joins - 0.3 && (
          <g>
            <Shadow x={470} y={1066} w={240} />
            <Actor t={t} id="rohan_proud" x={470} y={1066} h={600} mood={t > on1 ? 'grin' : 'happy'} lx={-0.6} ly={-0.5} sq={GOLDL} seed={0.2} />
          </g>
        )}
        {hung && t < on2 + 0.3 && <Actor t={t} id="rohan_reach" x={J[0] - hx - 66} y={J[1] - hy + 40 - plug * 6} h={700} mood="focus" lx={0.6} ly={0.2} seed={0.2} o={pr(t, joins - 0.3, joins)} />}
        {t > end && t < end + 0.6 && <circle cx={J[0]} cy={J[1] + 6} r={20 + (t - end) * 120} fill="none" stroke="#fff" strokeWidth={8 * (1 - (t - end) / 0.6)} />}
        {t > on2 + 0.3 && (
          <g>
            <Shadow x={800} y={1066} w={260} />
            <Actor t={t} id={t > how - 0.2 ? 'rohan_slump' : 'rohan_proud'} x={800} y={1066} h={600} mood={t > how - 0.2 ? 'shock' : t > dim ? 'worry' : 'grin'} ly={-0.7} lx={-0.8} a={t > how - 0.2 ? 0 : -5 * pr(t, dim, dim + 0.5, eio)} sq={GOLDL} seed={0.2} o={pr(t, on2 + 0.3, on2 + 0.6)} />
          </g>
        )}
      </Garden>
      {/* the switch is shown big whenever it moves */}
      {[on1, off, on2].map((m, i) => (
        <g key={i}>
          <Card t={t} a={m - 0.1} b={i === 1 ? on2 - 0.15 : m + 1.1} x={1450} y={200} s={70} c="#fffaf0" bg={i === 1 ? '#d22e3a' : '#1f9a4a'}>
            {i === 1 ? 'power OFF' : 'power ON'}
          </Card>
        </g>
      ))}
      <Card t={t} a={end - 0.2} b={on2 - 0.15} x={1450} y={340} s={54}>
        joined end to end
      </Card>
      {t > joins - 0.2 && t < on2 && (
        <g transform={`translate(1150 640) scale(${popIn(t, joins - 0.2) * (1 - pr(t, on2 - 0.25, on2))})`}>
          <circle r={210} fill="#fffaf0" stroke={INK} strokeWidth={8} />
          <clipPath id="plg4">
            <circle r={202} />
          </clipPath>
          <g clipPath="url(#plg4)">
            <Join x={0} y={0} s={1.5} open={plug} />
          </g>
          {t > end && t < end + 0.6 && <circle r={40 + (t - end) * 300} fill="none" stroke={GOLDL} strokeWidth={10 * (1 - (t - end) / 0.6)} />}
        </g>
      )}
      {/* a light meter that sinks */}
      {t > on2 && (
        <g transform={`translate(1700 ${420}) scale(${popIn(t, on2)})`}>
          <rect x={-56} y={-40} width={112} height={420} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <rect x={-36} y={-20 + 380 * (1 - mix(1, 0.3, pr(t, on2, dim + 0.5)))} width={72} height={380 * mix(1, 0.3, pr(t, on2, dim + 0.5))} rx={18} fill={mixc('#ffd23a', '#e8892c', pr(t, on2, dim))} />
          <g transform="translate(0 -96)">
            <circle r={36} fill={GOLDL} stroke={INK} strokeWidth={4} />
            {[...Array(8)].map((_, i) => (
              <rect key={i} x={-4} y={-62} width={8} height={18} rx={4} fill={GOLDL} stroke={INK} strokeWidth={2} transform={`rotate(${i * 45})`} />
            ))}
          </g>
        </g>
      )}
      <Card t={t} a={more} x={1250} y={180} s={64} c={NAVY} bg="#fff3c8">
        200 bulbs
      </Card>
      <Pop t={t} a={how} x={1250} y={330} s={110} c={GOLDL}>
        How?
      </Pop>
      <Note t={t} a={on2 + 0.5}>
        bulbs not to scale
      </Note>
    </g>
  );
};


/* ================= the old-city street: the procession and its gates ================= */
const ROAD = 1032;
const Street: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="parade" v={v} d={1}>
      {[[60, 510], [232, 555], [420, 555], [612, 562], [780, 525], [810, 112], [1162, 112], [1342, 45]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y + 30} r={70 + 8 * sn(t, 1.9, i * 0.3)} fill="url(#gHalo)" opacity={0.6} />
      ))}
      {children}
    </Place>
    <Layer v={v} d={1.25}>
      <Petals t={t} n={16} seed={4} v={0.7} />
    </Layer>
    <Motes t={t} n={22} c="#fff0c8" o={0.5} r={3} />
  </g>
);
/** dancers in single file along the road; x0 = how far the line has moved; gates squeeze them */
const File: React.FC<{t: number; x0: number; gates: number[]; gw?: number; mode?: 'freeze' | 'walk'; pace?: number; gap?: number}> = ({t, x0, gates, gw = 70, mode, pace = 1, gap = 92}) => (
  <g>
    {[...Array(Math.ceil(2300 / gap))].map((_, i) => {
      const x = ((((i * gap + x0) % 2300) + 2300) % 2300) - 190,
        inG = gates.some((g) => Math.abs(g - x) < gw);
      return <Dancer key={i} t={t} x={x} y={ROAD + 14} r={inG ? 25 : 30} seed={i * 2.1} mode={mode || (inG ? 'squeeze' : 'walk')} look={0.8} pace={pace} />;
    })}
  </g>
);
const G5 = [300, 620, 940, 1260, 1580],
  G10 = [220, 380, 540, 700, 860, 1020, 1180, 1340, 1500, 1660];

/* 5  In a single line, the procession squeezes through every bulb in turn ... current times resistance. */
const S5: React.FC<T> = ({t}) => {
  const sq = wd(5, 'squeezes'),
    each = wd(5, 'Each'),
    total = wd(5, 'total'),
    tw = wd(5, 'Twice'),
    half = wd(5, 'half'),
    ohm = wd(5, 'Ohms'),
    pd = wd(5, 'Potential'),
    cur = wd(5, 'current', 2),
    res = wd(5, 'resistance', 3);
  const dbl = pr(t, tw - 0.1, tw + 0.6, eio),
    I = t < half ? 1 : mix(1, 0.5, pr(t, half, half + 0.6)),
    x0 = (t - L(5)) * 150 - Math.max(0, t - half) * 75;
  const gates = dbl > 0.5 ? G10 : G5;
  const v = fly(t, [
    [L(5) - 0.4, 300, 840, 1.5],
    [sq, 400, 830, 1.5],
    [each - 0.2, 900, 800, 1.32],
    [total, 960, 640, 1.03],
    [half + 0.5, 960, 640, 1.04],
    [ohm - 0.1, 960, 560, 1.1],
    [LE(5) + 1, 960, 520, 1.16],
  ]);
  const eq = t > ohm - 0.2;
  const sI = mix(1, 0.62, pr(t, ohm + 0.6, ohm + 1.3, back)),
    sR = mix(1, 1.4, pr(t, ohm + 0.6, ohm + 1.3, back));
  return (
    <g>
      <Paint />
      <Street t={t} v={v}>
        {G5.map((g, i) => (
          <g key={g} transform={`translate(${mix(g, G10[i * 2], dbl)} 0)`}>
            <Gate t={t} x={0} y={ROAD} s={0.62} w={70} on={0.35 + 0.65 * I} dim={I < 0.9} />
          </g>
        ))}
        {G5.map((g, i) => (
          <g key={'n' + g} opacity={dbl} transform={`translate(${mix(2100, G10[i * 2 + 1], dbl)} 0)`}>
            <Gate t={t} x={0} y={ROAD} s={0.62} w={70} on={0.35 + 0.65 * I} dim={I < 0.9} />
          </g>
        ))}
        <File t={t} x0={x0} gates={gates} gw={40} pace={I} />
        {/* every gate adds its resistance */}
        {G5.map((g, i) => (
          <Card key={i} t={t} a={each + 0.25 + i * 0.32} b={tw - 0.15} x={g} y={760} s={46} c="#fffaf0" bg={ROYAL}>
            +R
          </Card>
        ))}
      </Street>
      {/* the total: resistance up, current down */}
      {t > total - 0.3 && t < ohm && (
        <g transform={`translate(0 0) scale(1)`} opacity={pr(t, total - 0.3, total) * (1 - pr(t, ohm - 0.3, ohm))}>
          <rect x={150} y={90} width={760} height={130} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <Txt x={250} y={178} s={64} c={ROYAL}>
            R
          </Txt>
          <rect x={320} y={128} width={540} height={52} rx={26} fill="#e9dcc4" />
          <rect x={320} y={128} width={270 * (1 + dbl)} height={52} rx={26} fill={ROYAL} />
          <Txt x={590 * 1 + 135 * dbl - 135 + 0} y={168} s={40} c="#fffaf0">
            {dbl > 0.5 ? 'x 2' : ''}
          </Txt>
          <Dial t={t} x={1420} y={170} s={1} v={0.85 * I} label="I" />
          <Card t={t} a={half} b={ohm} x={1420} y={330} s={52} c="#fffaf0" bg={PINK}>
            half
          </Card>
        </g>
      )}
      {/* Ohm's law, written across the lanterns */}
      {eq && (
        <g transform={`translate(960 ${300}) scale(${popIn(t, ohm - 0.2, 0.5)})`}>
          <rect x={-560} y={-150} width={1120} height={300} rx={40} fill="#fffaf0" stroke={INK} strokeWidth={6} opacity={0.96} />
          <rect x={-540} y={-130} width={1080} height={260} rx={30} fill="none" stroke={GOLDL} strokeWidth={6} />
          <Txt x={-330} y={52} s={150} c={NAVY}>
            V
          </Txt>
          <Txt x={-160} y={42} s={110} c={NAVY}>
            =
          </Txt>
          <g transform={`translate(40 0) scale(${sI})`}>
            <Txt x={0} y={52} s={150} c={PINK}>
              I
            </Txt>
          </g>
          <g transform={`translate(260 0) scale(${sR})`}>
            <Txt x={0} y={52} s={150} c={ROYAL}>
              R
            </Txt>
          </g>
          <g opacity={pr(t, pd, pd + 0.3)}>
            <Txt x={-330} y={128} s={34} c={NAVY}>
              potential difference
            </Txt>
          </g>
          <g opacity={pr(t, cur, cur + 0.3)}>
            <Txt x={40} y={128} s={34} c={PINK}>
              current
            </Txt>
          </g>
          <g opacity={pr(t, res, res + 0.3)}>
            <Txt x={300} y={128} s={34} c={ROYAL}>
              resistance
            </Txt>
          </g>
        </g>
      )}
      <Note t={t} a={half - 0.2}>
        bulbs treated as fixed resistors
      </Note>
    </g>
  );
};

/* 6  And in a series circuit, the current is the same in every bulb ... a power cut that is trying its best. */
const S6: React.FC<T> = ({t}) => {
  const ser = wd(6, 'series'),
    same = wd(6, 'same'),
    so = wd(6, 'So'),
    half = wd(6, 'half'),
    side = wd(6, 'Rohans') - 0.25,
    cut = wd(6, 'cut'),
    best = wd(6, 'trying');
  const I = mix(0.85, 0.42, pr(t, half - 0.3, half + 0.4, eio)),
    street = t < side;
  const v = fly(t, [[L(6) - 0.4, 520, 820, 1.42], [ser, 700, 800, 1.3], [same, 960, 760, 1.14], [so, 960, 760, 1.12], [half + 0.4, 960, 740, 1.16]]);
  const gv = fly(t, [[side, 600, 760, 1.45], [cut, 520, 700, 1.36], [LE(6) + 1, 500, 680, 1.3]]);
  // a moth comes to Rohan's lights, looks, and leaves for the bright side
  const mt = (t - side) / (LE(6) + 1 - side),
    mx = kf(t, [[side, -80], [side + 2, 420], [cut + 0.5, 430], [LE(6) + 1.2, 1500]]),
    my = 470 + sn(t, 0.7) * 30 + Math.sin(mt * 9) * 20;
  return (
    <g>
      <Paint />
      {street && (
        <g>
          <Street t={t} v={v}>
            {G10.map((g) => (
              <Gate key={g} t={t} x={g} y={ROAD} s={0.62} w={70} on={0.35 + 0.65 * (I / 0.85)} dim={I < 0.8} />
            ))}
            <File t={t} x0={(t - L(6)) * 75} gates={G10} gw={40} pace={0.6 + 0.4 * (I / 0.85)} />
            <Dial t={t} x={250} y={600} s={1.35} v={I} label="I" />
            <Dial t={t} x={1640} y={600} s={1.35} v={I} label="I" />
            {t > same && (
              <g transform={`translate(940 620) scale(${popIn(t, same)})`}>
                <circle r={70} fill="#fffaf0" stroke={INK} strokeWidth={5} />
                <Txt x={0} y={32} s={96} c={PINK}>
                  =
                </Txt>
              </g>
            )}
            <path d="M380 620H860M1020 620H1510" stroke="#fffaf0" strokeWidth={8} strokeDasharray="6 22" strokeLinecap="round" opacity={pr(t, same, same + 0.4)} />
          </Street>
          <Card t={t} a={ser - 0.1} b={side} x={960} y={150} s={64} c="#fffaf0" bg={ROYAL}>
            series circuit
          </Card>
          <Card t={t} a={half} b={side} x={960} y={290} s={56} c={NAVY} bg="#fff3c8">
            half the current
          </Card>
        </g>
      )}
      {!street && (
        <Garden t={t} v={gv} s={{a: 0.45, b: 0.45, dimL: true, c: 1, flickL: 0.25}}>
          <Supply t={t} x={330} y={1010} s={0.5} on={1} plug={1} />
          <Shadow x={640} y={1090} w={300} />
          <Actor t={t} id="rohan_slump" x={640} y={1096} h={700} mood="worry" ly={-0.7} lx={-0.5} sq={GOLDL} a={sn(t, 2.2) * 1.2} seed={0.3} />
        </Garden>
      )}
      {!street && (
        <g transform={`translate(${mx} ${my}) rotate(${sn(t, 0.4) * 12 + (t > cut + 0.5 ? 18 : 0)}) scale(2.3)`} strokeLinejoin="round">
          <defs>
            <linearGradient id="mothW" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#fff3dc" />
              <stop offset="1" stopColor="#e6c08a" />
            </linearGradient>
          </defs>
          {[-1, 1].map((d) => {
            const f = 0.35 + 0.65 * Math.abs(Math.sin(t * 26));
            return (
              <g key={d} transform={`scale(${d * f} 1)`}>
                <path d="M2 -6C14 -26 34 -26 36 -12C38 0 22 4 4 0Z" fill="url(#mothW)" stroke="#6a4420" strokeWidth={2.2} />
                <path d="M3 2C16 4 28 10 24 20C20 26 8 18 2 8Z" fill="url(#mothW)" stroke="#6a4420" strokeWidth={2.2} />
                <circle cx={24} cy={-12} r={4.5} fill="#e2386f" stroke="#6a4420" strokeWidth={1.5} />
                <circle cx={24} cy={-12} r={1.6} fill="#fff" />
              </g>
            );
          })}
          <ellipse rx={5} ry={14} cy={2} fill="#b98a56" stroke="#5a3a1a" strokeWidth={2} />
          <circle cy={-12} r={5.5} fill="#c99a62" stroke="#5a3a1a" strokeWidth={2} />
          <circle cx={-2} cy={-13} r={1.6} fill={INK} />
          <circle cx={2.5} cy={-13} r={1.6} fill={INK} />
          <path d="M-2 -17q-5 -10 -11 -12M2 -17q5 -10 11 -12" stroke="#5a3a1a" strokeWidth={1.8} fill="none" strokeLinecap="round" />
        </g>
      )}
      {!street && (
        <Pop t={t} a={best} x={1540} y={640} s={84} c={GOLDL} r={-3}>
          trying its best
        </Pop>
      )}
    </g>
  );
};

/* a little circuit drawing: the supply and two strings, in a line (p = 0) or side by side (p = 1) */
const Diagram: React.FC<{t: number; x: number; y: number; s?: number; p: number; lit?: [number, number]; dead?: [boolean, boolean]; title?: string}> = ({t, x, y, s = 1, p, lit = [1, 1], dead = [false, false], title}) => {
  // two boxes (strings). In a line: one after the other on the top wire. Side by side: one on the top wire, one on a middle rung.
  const b1: P = [mix(-90, 0, p), -120],
    b2: P = [mix(90, 0, p), mix(-120, 0, p)];
  const box = (c: P, k: number) => (
    <g transform={`translate(${c[0]} ${c[1]})`}>
      <rect x={-70} y={-26} width={140} height={52} rx={14} fill={lit[k] > 0.2 ? '#fff2b0' : '#c9cdd8'} stroke={INK} strokeWidth={5} />
      {[...Array(5)].map((_, i) => (
        <circle key={i} cx={-48 + i * 24} cy={0} r={8} fill={dead[k] && i === 3 ? '#4c5370' : lit[k] > 0.2 ? (lit[k] < 0.7 ? '#e8892c' : GOLDL) : '#8b92a8'} stroke={INK} strokeWidth={2} />
      ))}
      {lit[k] > 0.2 && <circle r={90} fill="url(#gHalo)" opacity={0.5 * lit[k]} />}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-250} y={-220} width={500} height={420} rx={40} fill="#fffaf0" stroke={INK} strokeWidth={6} />
      {title && (
        <Txt x={0} y={-160} s={40} c={NAVY}>
          {title}
        </Txt>
      )}
      <g fill="none" stroke={NAVY} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">
        <path d="M-180 -120H180V130H-180Z" />
        <path d={`M-180 0H180`} opacity={p} />
      </g>
      {box(b1, 0)}
      {box(b2, 1)}
      <g transform="translate(0 130)">
        <rect x={-46} y={-30} width={92} height={60} rx={10} fill="url(#gBrass)" stroke={INK} strokeWidth={5} />
        <Txt x={0} y={13} s={34} c={NAVY}>
          V
        </Txt>
      </g>
    </g>
  );
};

/* 7  Ishaan adds a second string too, but side by side. ... That is a parallel circuit. */
const S7: React.FC<T> = ({t}) => {
  const adds = wd(7, 'adds'),
    side = wd(7, 'side'),
    his = wd(7, 'His'),
    fl = wd(7, 'flicker'),
    each = wd(7, 'Each'),
    whole = wd(7, 'whole'),
    par = wd(7, 'parallel');
  const swing = pr(t, side - 0.5, side + 0.4, back),
    br = t < each ? 0 : 1;
  const [hdx, hdy] = at('ishaan_join', 0, 0, 700, 655, 392);
  const end = along(PD, PD.len);
  const v = fly(t, [
    [L(7) - 0.4, 1560, 640, 1.22],
    [side, 1520, 600, 1.3],
    [his - 0.1, 1560, 560, 1.32],
    [his + 0.4, 1690, 300, 1.58],
    [fl + 0.3, 1680, 300, 1.58],
    [each + 0.2, 1560, 520, 1.12],
    [par, 1440, 560, 1.05],
    [LE(7) + 1, 1420, 560, 1.08],
  ]);
  return (
    <g>
      <Paint />
      <Garden t={t} v={v} s={{a: 0.45, b: 0.45, dimL: true, c: 1, d: t > adds - 0.3 ? br : -1}}>
        <Supply t={t} x={1660} y={1010} s={0.5} on={1} plug={1} />
        {/* the new string's own switch, clipped on where its two wires end */}
        <path d={`M${end[0]} ${end[1]}L${end[0] - 24} ${end[1] + 17}L${end[0]} ${end[1] + 34}`} stroke="#c2275e" strokeWidth={5} fill="none" strokeLinejoin="round" />
        <Branch x={end[0] - 92} y={end[1] + 17} s={1.15} on={br} />
        {t < each + 0.6 && (
          <g opacity={1 - pr(t, his - 0.3, his + 0.1)}>
            <Shadow x={end[0] - hdx - 20} y={1050} w={260} />
            <Actor t={t} id="ishaan_join" x={end[0] - hdx - 20} y={end[1] - hdy + mix(40, 0, swing)} h={700} mood="focus" lx={0.6} ly={0.4} seed={0.6} />
          </g>
        )}
        {/* a flat line: the first string's brightness, rock steady */}
        {t > his && t < each + 0.4 && (
          <g transform="translate(1560 170)" opacity={pr(t, his, his + 0.3) * (1 - pr(t, each, each + 0.4))}>
            <rect x={-190} y={-74} width={380} height={140} rx={24} fill="#fffaf0" stroke={INK} strokeWidth={4} />
            <Txt x={0} y={-24} s={34} c={NAVY}>
              first string
            </Txt>
            <path d={`M-160 30${[...Array(31)].map((_, i) => `L${-160 + i * 10.6} ${30 + sn(t + i * 0.1, 0.3) * 1.2}`).join('')}`} stroke="#1f9a4a" strokeWidth={7} fill="none" strokeLinecap="round" />
          </g>
        )}
      </Garden>
      <Card t={t} a={side - 0.1} b={his} x={760} y={170} s={60}>
        side by side
      </Card>
      <Card t={t} a={adds + 0.3} b={side - 0.2} x={760} y={170} s={56} c="#fffaf0" bg="#d22e3a">
        new string: OFF
      </Card>
      {[0, 1].map((k) => {
        const pa = k ? PD : PC,
          [x, y] = along(pa, pa.len * 0.42),
          sx = 960 + (x - v.cx) * v.z,
          sy = 540 + (y + 60 - v.cy) * v.z;
        return (
          <Card key={k} t={t} a={whole + k * 0.25} b={LE(7) + 1} x={sx} y={sy} s={50} c="#fffaf0" bg={ROYAL}>
            full V
          </Card>
        );
      })}
      <Diagram t={t} x={400} y={560} s={popIn(t, each + 0.6) * 0.95} p={1} title="parallel" />
      <Pop t={t} a={par} x={960} y={140} s={110} c={GOLDL}>
        parallel circuit
      </Pop>
    </g>
  );
};

/* ================= the hall of arches: more ways through ================= */
const ARCH = [
  {x: 960, w: 250, top: 300},
  {x: 605, w: 186, top: 330},
  {x: 1305, w: 204, top: 330},
  {x: 232, w: 118, top: 330},
  {x: 1635, w: 220, top: 330},
];
const FLOOR = 735;
/* 8  Now the strange part. ... though every gate is just as narrow. */
const S8: React.FC<T> = ({t}) => {
  const added = wd(8, 'added'),
    down = wd(8, 'down'),
    each = wd(8, 'Each'),
    give = wd(8, 'Give'),
    fast = wd(8, 'faster'),
    narrow = wd(8, 'narrow'),
    though = wd(8, 'though');
  const opens = [L(8) - 1, wd(8, 'new'), wd(8, 'bridge'), wd(8, 'more'), wd(8, 'way')];
  const op = (i: number) => (i === 0 ? 1 : pr(t, opens[i] - 0.1, opens[i] + 0.35, back));
  const nOpen = opens.filter((o, i) => i === 0 || t > o).length;
  const R = 0.92 / (1 + ARCH.slice(1).reduce((s, _, i) => s + op(i + 1), 0));
  const v = fly(t, [
    [L(8) - 0.4, 1200, 620, 1.3],
    [added, 1100, 600, 1.22],
    [each - 0.2, 960, 560, 1.04],
    [give, 960, 560, 1.03],
    [fast + 0.2, 960, 600, 1.1],
    [though, 860, 620, 1.3],
    [LE(8) + 1, 800, 600, 1.42],
  ]);
  // dancers on the floor walk towards the open arches and through them
  const dancers = [...Array(60)].map((_, i) => {
    const k = i % 5,
      a = ARCH[k],
      open = op(k),
      rate = 0.22,
      q = ((((t - L(8)) * rate + rnd(i * 3.7)) % 1) + 1) % 1,
      sx = 960 + (rnd(i * 1.9) - 0.5) * 1700,
      ok = open > 0.5;
    const x = ok ? mix(sx, a.x + (rnd(i) - 0.5) * 30, Math.min(1, q * 1.2)) : sx + sn(t, 3, rnd(i)) * 20,
      y = ok ? mix(1100, FLOOR + 10, q) : 1060 + rnd(i * 2.3) * 40,
      r = ok ? mix(34, 14, q) : 32;
    return {i, x, y, r, inside: ok && q > 0.85, o: ok ? 1 - pr(q, 0.9, 1) : 1};
  });
  return (
    <g>
      <Paint />
      <Place id="arches" v={v} d={1}>
        {ARCH.map((a, i) => {
          const p = op(i);
          if (p <= 0) return null;
          const L0 = a.x - a.w / 2,
            R0 = a.x + a.w / 2;
          return (
            <g key={i}>
              {i > 0 && <path d={`M${L0} ${FLOOR}V${a.top + 80}Q${L0} ${a.top} ${a.x} ${a.top - 20}Q${R0} ${a.top} ${R0} ${a.top + 80}V${FLOOR}Z`} fill="#fff6d8" opacity={0.92 * cl(p)} />}
              <ellipse cx={a.x} cy={FLOOR - 120} rx={a.w * 0.9} ry={260} fill="url(#gHalo)" opacity={0.55 * cl(p)} />
              <g transform={`translate(${a.x} ${FLOOR}) scale(${0.62 * cl(p)})`}>
                <Gate t={t} x={0} y={0} s={1} w={70} on={1} />
              </g>
            </g>
          );
        })}
        {dancers
          .sort((p, q) => p.y - q.y)
          .map((d) => (
            <Dancer key={d.i} t={t} x={d.x} y={d.y} r={d.r} seed={d.i * 1.7} mode={d.r > 30 && d.y > 1050 && op(d.i % 5) < 0.5 ? 'walk' : 'dance'} o={d.o} look={0} pace={t > give ? 1.6 : 1} />
          ))}
        {t > though && (
          <g opacity={pr(t, though, though + 0.3)}>
            {ARCH.map((a, i) => (
              <g key={i} transform={`translate(${a.x} ${FLOOR - 70})`}>
                <path d="M-22 0H22M-22 -12V12M22 -12V12" stroke={PINK} strokeWidth={6} strokeLinecap="round" />
              </g>
            ))}
          </g>
        )}
      </Place>
      <Motes t={t} n={34} c="#fff6d0" o={0.7} r={4} />
      {t < each + 0.2 && (
        <g>
          <Shadow x={1660} y={1110} w={320} />
          <Actor t={t} id="ishaan_think" x={1660} y={1130} h={800} mood={t > down ? 'shock' : 'focus'} lx={-0.8} ly={-0.2} seed={0.6} o={1 - pr(t, each - 0.2, each + 0.2)} />
        </g>
      )}
      <g transform={`translate(250 200) scale(${popIn(t, L(8))})`}>
        <Dial t={t} x={0} y={0} s={1.5} v={R} label="R total" />
      </g>
      <Card t={t} a={down - 0.3} b={give} x={760} y={150} s={56} c="#fffaf0" bg={ROYAL}>
        total R goes down
      </Card>
      <Card t={t} a={give + 0.4} b={though} x={960} y={150} s={58} c={NAVY} bg="#fff3c8">
        {`${nOpen} gates: more get through`}
      </Card>
      <Card t={t} a={narrow - 0.5} x={960} y={150} s={52} c="#fffaf0" bg={PINK}>
        each gate just as narrow
      </Card>
      <Note t={t} a={fast} y={1020}>
        total resistance is less than any one path
      </Note>
    </g>
  );
};

/* 9  Then, eight o'clock. The horse. In Rohan's line, one tiny filament snaps. ... now it is zero. */
const S9: React.FC<T> = ({t}) => {
  const horse = wd(9, 'horse'),
    inr = wd(9, 'In'),
    snap = wd(9, 'snaps'),
    gap = wd(9, 'gap'),
    stops = wd(9, 'stops'),
    same = wd(9, 'same'),
    zero = wd(9, 'zero');
  const v = fly(t, [[L(9) - 0.4, 300, 600, 1.38], [horse, 380, 640, 1.3], [inr + 0.3, 460, 620, 1.34]]);
  const hx = kf(t, [[horse - 0.8, -800], [inr + 0.6, 1500]], lin);
  const macro = t > inr && t < gap - 0.1;
  const loop = t >= gap - 0.1;
  const mv = fly(t, [[inr, 960, 560, 1], [snap, 960, 540, 1.06], [gap, 960, 540, 1.1]]);
  const lv = fly(t, [[gap - 0.1, 960, 300, 1.7], [stops - 0.5, 960, 540, 0.98], [same, 960, 560, 0.96], [LE(9) + 1, 960, 560, 1.0]]);
  const moved = (Math.min(t, gap) - L(9)) * 110;
  const k = pr(t, snap, snap + 0.25);
  return (
    <g>
      <Paint />
      {!macro && !loop && (
        <Garden t={t} v={v} s={{a: 0.45, b: 0.45, dimL: true, c: 1}}>
          <Shadow x={hx} y={1190} w={900} />
          <Actor t={t} id="horse_walk" x={hx} y={1190 - Math.abs(Math.sin(t * 4)) * 12} h={760} flip seed={0.7} a={sn(t, 0.5) * 1.2} />
        </Garden>
      )}
      {macro && (
        <g>
          <Place id="gate" v={mv} d={0.6} />
          <rect width={1920} height={1080} fill="#ffe8c8" opacity={0.45} />
          <Bokeh t={t} n={16} o={0.7} />
          <g transform={`translate(960 ${150 + sn(t, 2.3) * 8}) rotate(${sn(t, 2.6) * 2})`}>
            <path d="M-700 -40Q0 60 700 -40" stroke="#1a2a14" strokeWidth={26} fill="none" />
            <path d="M-700 -40Q0 60 700 -40" stroke="#2d5a2a" strokeWidth={14} fill="none" />
            {t < snap && <circle cy={8 + 250 * 1.9} r={760} fill="url(#gHaloDim)" opacity={0.75} />}
            <Bulb x={0} y={8} r={250} on={(0.55 + (t > snap - 0.6 ? 0.12 * Math.sin(t * 41) : 0)) * (1 - k)} dim dead={t > snap ? 1 : 0} snap={k} halo={false} />
            {t < snap && (
              <g style={{mixBlendMode: 'screen'}} opacity={0.85 + (t > snap - 0.6 ? 0.15 * Math.sin(t * 41) : 0)}>
                <circle cy={8 + 250 * 1.45} r={170} fill="url(#gHalo)" />
                <path d={`M-50 ${8 + 200}L-75 ${8 + 400}q25 -50 50 0t50 0t50 0L50 ${8 + 200}`} stroke="#fffbe0" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
            {t > snap && t < snap + 0.6 && (
              <g>
                <Sparks t={t} n={10} x={-120} y={300} w={240} h={200} r={30} c="#fff6c0" />
                <circle cy={8 + 250 * 1.4} r={40 + (t - snap) * 500} fill="none" stroke="#fff" strokeWidth={16 * (1 - (t - snap) / 0.6)} />
              </g>
            )}
          </g>
          <Pop t={t} a={snap} x={1520} y={820} s={110} c={GOLDL} r={6}>
            snap!
          </Pop>
        </g>
      )}
      {loop && (
        <g>
          <WireBg t={t} v={fly(t, [[gap, 960, 560, 1.3]])} o={0.45} />
          <Layer v={lv}>
            <Loop t={t} shift={moved} on={0} mode={t > gap ? 'freeze' : 'walk'} dead snap={1} meters={t > same - 0.2 ? 0 : -1} />
            <circle cx={BULB[0]} cy={BULB[1] + 40} r={110 + 6 * sn(t, 0.5)} fill="none" stroke="#d22e3a" strokeWidth={10} strokeDasharray="20 14" />
          </Layer>
          <Card t={t} a={gap} b={stops - 0.1} x={1330} y={330} s={60} c="#fffaf0" bg="#d22e3a">
            one gap
          </Card>
          <Card t={t} a={stops} b={same} x={960} y={540} s={60} c={NAVY} bg="#fff3c8">
            everyone stops
          </Card>
          <Pop t={t} a={zero} x={960} y={560} s={150} c={GOLDL}>
            0
          </Pop>
        </g>
      )}
    </g>
  );
};


/* 10  That same minute, one of Ishaan's bulbs dies too. ... One dark dot in a wall of light. */
const RUNGS = [500, 720, 940, 1160, 1380, 1600];
const BROKE = 2;
const S10: React.FC<T> = ({t}) => {
  const dies = wd(10, 'dies'),
    its = wd(10, 'Its'),
    takes = wd(10, 'takes'),
    one = wd(10, 'One', 2) - 0.3,
    wall = wd(10, 'wall');
  const ladder = t > its - 0.2 && t < one;
  const [dx, dy] = along(PC, ((DEADC + 0.5) / NC) * PC.len);
  const v = fly(t, [[L(10) - 0.4, 1640, 430, 1.4], [dies - 0.3, dx + 20, dy + 120, 1.6], [dies + 0.6, dx + 10, dy + 110, 1.6]]);
  const wv = fly(t, [[one, dx + 10, dy + 60, 1.6], [one + 0.9, dx, dy + 80, 1.6], [wall + 0.2, 1500, 520, 1.05], [LE(10) + 1, 1420, 540, 1.03]]);
  const lv = fly(t, [[its - 0.2, 960, 540, 1.12], [takes, 960, 540, 1.0], [one, 1000, 540, 1.04]]);
  const TOP = 380,
    BOT = 720,
    X0 = 330;
  // each dancer goes along the top wire, down its own bridge, and back along the bottom wire
  const flowing = [...Array(54)].map((_, i) => {
    const ok = RUNGS.filter((_, k) => k !== BROKE),
      rx = ok[i % ok.length],
      len = rx - X0 + (BOT - TOP) + rx - X0,
      q = ((((t - its) * 0.32 + rnd(i * 2.9)) % 1) + 1) % 1,
      u = q * len;
    const p: P = u < rx - X0 ? [X0 + u, TOP] : u < rx - X0 + BOT - TOP ? [rx, TOP + (u - (rx - X0))] : [rx - (u - (rx - X0) - (BOT - TOP)), BOT];
    return {i, p};
  });
  return (
    <g>
      <Paint />
      {!ladder && t < one && (
        <Garden t={t} v={v} s={{a: 0, b: 0, deadB: true, c: 1, d: 1, deadC: t > dies}}>
          {t > dies && t < dies + 0.7 && (
            <g>
              <circle cx={dx + 5} cy={dy + 30} r={110 * (1 - (t - dies) / 0.7)} fill="url(#gHalo)" opacity={1 - (t - dies) / 0.7} />
              <Sparks t={t} n={10} x={dx - 45} y={dy} w={90} h={80} r={12} c="#fff6c0" />
              <circle cx={dx + 5} cy={dy + 30} r={16 + (t - dies) * 130} fill="none" stroke="#fff" strokeWidth={7 * (1 - (t - dies) / 0.7)} />
            </g>
          )}
          {t > dies + 0.3 && <circle cx={dx + 5} cy={dy + 30} r={36 + 3 * sn(t, 0.6)} fill="none" stroke={NAVY} strokeWidth={4} strokeDasharray="10 8" opacity={pr(t, dies + 0.3, dies + 0.6)} />}
        </Garden>
      )}
      {ladder && (
        <g>
          <WireBg t={t} v={fly(t, [[its, 960, 560, 1.25]])} o={0.5} />
          <Layer v={lv}>
            <g fill="none" strokeLinecap="round">
              {[TOP, BOT].map((y) => (
                <g key={y}>
                  <path d={`M${X0 - 40} ${y}H1680`} stroke="#5a2408" strokeWidth={56} />
                  <path d={`M${X0 - 40} ${y}H1680`} stroke="url(#gCopper)" strokeWidth={48} />
                  <path d={`M${X0 - 40} ${y}H1680`} stroke="#ffe9c0" strokeWidth={30} opacity={0.85} />
                </g>
              ))}
              {RUNGS.map((x, k) => (
                <g key={x}>
                  <path d={`M${x} ${TOP}V${BOT}`} stroke="#5a2408" strokeWidth={40} />
                  <path d={`M${x} ${TOP}V${BOT}`} stroke="#ffe9c0" strokeWidth={24} opacity={k === BROKE ? 0.4 : 0.85} />
                </g>
              ))}
            </g>
            {RUNGS.map((x, k) => (
              <g key={x} transform={`translate(${x} ${(TOP + BOT) / 2 - 80})`}>
                <Bulb x={0} y={0} r={36} on={k === BROKE ? 0 : 1} dead={k === BROKE ? 1 : 0} snap={1} />
              </g>
            ))}
            {flowing.map((d) => (
              <Dancer key={d.i} t={t} x={d.p[0]} y={d.p[1] + 16} r={22} seed={d.i * 1.1} mode="dance" />
            ))}
            <g transform={`translate(${X0 - 30} ${(TOP + BOT) / 2 + 20})`}>
              <Supply t={t} x={0} y={160} s={0.55} on={1} />
            </g>
            <g transform={`translate(${RUNGS[BROKE] + 80} ${(TOP + BOT) / 2 + 40})`}>
              <circle r={36} fill="#d22e3a" stroke="#fff" strokeWidth={6} />
              <path d="M-14 -14L14 14M14 -14L-14 14" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
            </g>
          </Layer>
          <Card t={t} a={its + 0.3} b={one} x={960} y={150} s={58}>
            one bridge broken
          </Card>
          <Card t={t} a={takes} b={one} x={960} y={950} s={58} c="#fffaf0" bg={PINK}>
            every other path still works
          </Card>
        </g>
      )}
      {t >= one && (
        <Garden t={t} v={wv} s={{a: 0, b: 0, deadB: true, c: 1, d: 1, deadC: true}}>
          <circle cx={dx + 5} cy={dy + 30} r={40 + 4 * sn(t, 0.6)} fill="none" stroke={NAVY} strokeWidth={5} strokeDasharray="10 8" opacity={pr(t, one + 0.3, one + 0.6)} />
        </Garden>
      )}
      <Note t={t} a={L(10) + 0.3} b={its - 0.2}>
        bulbs not to scale
      </Note>
    </g>
  );
};

/* ================= the wedding stage ================= */
const SL = swag([[-40, 120], [300, 170], [640, 130], [980, 175]], 30),
  SL2 = swag([[-40, 250], [300, 300], [640, 262], [980, 300]], 26),
  SR = swag([[980, 175], [1320, 130], [1660, 170], [1990, 120]], 30),
  SR2 = swag([[980, 300], [1320, 262], [1660, 300], [1990, 250]], 26);
const Stage: React.FC<{t: number; v: View; a: number; b: number; children?: any; front?: any}> = ({t, v, a, b, children}) => (
  <g>
    <Place id="stage" v={v} d={1}>
      {[[415, 450], [1490, 450], [270, 840], [1440, 840]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={90 + 8 * sn(t, 2, i * 0.2)} fill="url(#gHalo)" opacity={0.5} />
      ))}
      <Strand t={t} pa={SL} n={26} r={10} on={a} seed={11} />
      <Strand t={t} pa={SL2} n={26} r={10} on={b} seed={12} dead={[19]} />
      <Strand t={t} pa={SR} n={26} r={10} on={1} seed={13} />
      <Strand t={t} pa={SR2} n={26} r={10} on={1} seed={14} dead={[9]} />
      {children}
    </Place>
    <Layer v={v} d={1.25}>
      <Petals t={t} n={18} seed={7} />
    </Layer>
    <Motes t={t} n={24} c="#fff3c8" o={0.6} r={3.4} />
  </g>
);

/* 11  Rohan faces two hundred dark bulbs. Which one would you test first? ... Rohan looks at the horse. */
const S11: React.FC<T> = ({t}) => {
  const which = wd(11, 'Which'),
    test = wd(11, 'test'),
    ph = wd(11, 'photographer'),
    now = wd(11, 'now'),
    bride = wd(11, 'bride'),
    looks2 = wd(11, 'Rohan', 3),
    horse = wd(11, 'horse');
  const pops = [ph + 0.1, now, now + 0.35];
  const v = fly(t, [
    [L(11) - 0.4, 960, 540, 1.04],
    [which, 600, 380, 1.3],
    [test + 0.2, 560, 420, 1.36],
    [ph - 0.1, 420, 600, 1.2],
    [now + 0.2, 360, 620, 1.24],
    [bride, 600, 520, 1.45],
    [looks2 - 0.1, 620, 520, 1.52],
    [looks2 + 0.3, 1500, 640, 1.6],
    [LE(11) + 1, 1520, 650, 1.6],
  ]);
  const glare = pr(t, bride + 0.2, bride + 0.6) * (1 - pr(t, looks2 - 0.2, looks2 + 0.2));
  const fl = flashAt(t, pops);
  return (
    <g>
      <Paint />
      <Stage t={t} v={v} a={0} b={0}>
        <Flash t={t} x={230} y={1075} s={0.95} pops={pops} />
        <Shadow x={620} y={1080} w={300} />
        <Actor t={t} id="rohan_slump" x={620} y={1084} h={700} mood={t > bride + 0.3 ? 'shock' : 'worry'} ly={t > looks2 ? 0 : -0.7} lx={t > looks2 ? 1 : t > bride ? 0.9 : 0} sq={GOLDL} a={sn(t, 1.6) * 1.2} seed={0.3} />
        {t > bride + 0.3 && (
          <g>
            {[0, 1].map((i) => {
              const q = ((t * 0.9 + i * 0.5) % 1);
              return <path key={i} d={`M${560 + i * 120} ${430 + q * 70}c-8 14 -8 22 0 24c8 -2 8 -10 0 -24Z`} fill="#bfe6ff" stroke="#4a8ab8" strokeWidth={2} opacity={1 - q} />;
            })}
          </g>
        )}
        <Shadow x={1520} y={1090} w={640} />
        <Actor t={t} id="horse_walk" x={1520} y={1090} h={520} chew={1} seed={0.9} a={sn(t, 3) * 0.6} />
        {t > which &&
          [...Array(14)].map((_, i) => {
            const pa = i % 2 ? SL2 : SL,
              [x, y] = along(pa, ((Math.floor(i / 2) * 3.7 + 2.5) / 26) * pa.len * 1.0 + (i % 2) * 40),
              a = which + i * 0.09;
            return (
              <g key={i} transform={`translate(${x} ${y + 72}) scale(${popIn(t, a) * (1 - pr(t, ph - 0.3, ph))})`}>
                <circle r={26} fill="#fffaf0" stroke={INK} strokeWidth={3} />
                <Txt x={0} y={13} s={36} c={PINK}>
                  ?
                </Txt>
              </g>
            );
          })}
      </Stage>
      {/* the bride's look: a rani-pink glare from beyond the frame */}
      {glare > 0 && (
        <g opacity={glare}>
          <defs>
            <linearGradient id="glr" x1="1" x2="0" y1="0" y2="0">
              <stop offset="0" stopColor="#ff5d8f" stopOpacity=".38" />
              <stop offset="1" stopColor="#ff5d8f" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x={1400} y={0} width={520} height={1080} fill="url(#glr)" />
        </g>
      )}
      <Card t={t} a={test - 0.2} b={ph - 0.2} x={1200} y={330} s={64} c="#fffaf0" bg={PINK}>
        which one?
      </Card>
      <Card t={t} a={wd(11, 'wants')} b={bride - 0.1} x={1240} y={180} s={60}>
        family photo, NOW
      </Card>
      {fl > 0 && <rect width={1920} height={1080} fill="#fff" opacity={fl * 0.55} />}
    </g>
  );
};

/* 12  Ishaan switches off, pulls out the join, and puts Rohan's two strings side by side. ... The other stays dark. */
const S12: React.FC<T> = ({t}) => {
  const off = wd(12, 'off'),
    pulls = wd(12, 'pulls'),
    puts = wd(12, 'puts'),
    sw = wd(12, 'Switch'),
    full = wd(12, 'full'),
    blaze = wd(12, 'blazes') - 0.5,
    other = wd(12, 'other');
  const lever = t < off - 0.2 ? 1 : t < sw ? 1 - pr(t, off - 0.2, off, back) : pr(t, sw, sw + 0.2, back),
    pw = t > sw + 0.1 ? 1 : 0;
  const [hdx, hdy] = at('ishaan_join', 0, 0, 720, 655, 392);
  const v = fly(t, [
    [L(12) - 0.4, 360, 820, 1.45],
    [off, 330, 820, 1.5],
    [pulls + 0.3, 300, 740, 1.45],
    [puts, 520, 600, 1.1],
    [sw - 0.2, 420, 760, 1.3],
    [sw + 0.5, 400, 740, 1.32],
    [full, 420, 560, 1.2],
    [blaze, 330, 360, 1.5],
    [other - 0.3, 330, 380, 1.5],
    [other + 0.3, 380, 620, 1.5],
    [LE(12) + 1, 390, 620, 1.52],
  ]);
  const open = pr(t, pulls, wd(12, 'join'), eio);
  return (
    <g>
      <Paint />
      <Garden t={t} v={v} s={{a: pw, b: pw, deadB: true, c: 1, d: 1, openJ: t < puts ? open : 1}}>
        <Supply t={t} x={330} y={1010} s={0.6} on={lever} plug={1} />
        {t > other - 0.1 && <path d={dOf(PB)} transform="translate(0 40)" stroke={NAVY} strokeWidth={6} strokeDasharray="14 12" fill="none" opacity={pr(t, other - 0.1, other + 0.3)} />}
        {/* after the change: B gets its own lead from the supply */}
        {t > puts + 1.2 && <path d={`M${330 + 126 * 0.6 * 0.5} ${1010 - 60 * 0.6}Q260 820 ${J[0] + 12} ${J[1] + 30}`} stroke="#2d5a2a" strokeWidth={6} fill="none" opacity={pr(t, puts + 1.2, puts + 1.6)} />}
        {t < puts + 0.4 && (
          <g opacity={1 - pr(t, puts, puts + 0.4)}>
            <Shadow x={330 - hdx - 120} y={1060} w={240} />
            <Actor t={t} id="ishaan_join" x={J[0] - hdx + 6} y={J[1] - hdy + 20} h={720} mood="focus" lx={0.7} ly={0.3} seed={0.6} />
          </g>
        )}
        {t > sw + 0.4 && (
          <g>
            <Shadow x={700} y={1066} w={260} o={0.28 * pr(t, sw + 0.4, sw + 0.8)} />
            <Actor t={t} id={t > other ? 'rohan_slump' : 'rohan_proud'} x={700} y={1066} h={640} mood={t > other ? 'worry' : t > blaze ? 'grin' : 'calm'} ly={-0.8} lx={-0.6} sq={GOLDL} seed={0.3} o={pr(t, sw + 0.4, sw + 0.8)} />
          </g>
        )}
      </Garden>
      {[
        [off - 0.15, sw - 0.1, 'power OFF', '#d22e3a'],
        [sw, sw + 1.4, 'power ON', '#1f9a4a'],
      ].map(([a, b, w, c], i) => (
        <Card key={i} t={t} a={a as number} b={b as number} x={1400} y={180} s={70} c="#fffaf0" bg={c as string}>
          {w as string}
        </Card>
      ))}
      {/* the plug coming apart, seen big */}
      {t > pulls - 0.3 && t < puts + 0.2 && (
        <g transform={`translate(1350 560) scale(${popIn(t, pulls - 0.3) * (1 - pr(t, puts, puts + 0.2))})`}>
          <circle r={230} fill="#fffaf0" stroke={INK} strokeWidth={8} />
          <clipPath id="plg">
            <circle r={222} />
          </clipPath>
          <g clipPath="url(#plg)">
            <Join x={0} y={0} s={1.6} open={open} />
          </g>
        </g>
      )}
      <Diagram t={t} x={1350} y={560} s={popIn(t, puts + 0.1) * (1 - pr(t, sw - 0.3, sw)) * 1.15} p={pr(t, puts + 0.6, sw - 0.6, eio)} lit={[0, 0]} title={t > puts + 1.2 ? 'side by side' : 'end to end'} />
      <Card t={t} a={full} b={blaze} x={1300} y={340} s={56} c="#fffaf0" bg={ROYAL}>
        each: own path, full V
      </Card>
      <Pop t={t} a={blaze + 0.4} b={other - 0.2} x={1200} y={300} s={96} c={GOLDL}>
        blazes!
      </Pop>
      <Card t={t} a={other} x={1450} y={200} s={64} c="#fffaf0" bg={NAVY}>
        stays dark
      </Card>
    </g>
  );
};

/* 13  So the dead bulb is in that one. Half the search, and bright photos. ... He started at the wrong end. */
const TER = mkPath([[1660, 905], [300, 905]]); // the dark string laid on the terrace floor, plug end on the right
const S13: React.FC<T> = ({t}) => {
  const half = wd(13, 'Half'),
    br = wd(13, 'bright'),
    rohan = wd(13, 'Rohan'),
    hmm = wd(13, 'hmm'),
    next = wd(13, 'Next') - 0.2,
    tests = wd(13, 'tests'),
    num = wd(13, 'Number'),
    nine = wd(13, 'ninetyeight'),
    wrong = wd(13, 'wrong');
  const pops = [br - 0.1, br + 0.25, br + 0.6];
  const fl = flashAt(t, pops);
  const sv = fly(t, [[L(13) - 0.4, 520, 360, 1.35], [half, 600, 420, 1.2], [br, 860, 560, 1.06], [br + 0.9, 880, 580, 1.12], [rohan + 0.3, 800, 560, 1.58], [hmm + 0.5, 820, 560, 1.6], [next, 830, 560, 1.6]]);
  const terrace = t > next;
  // he walks along the string, testing, from the plug end to bulb 19 (number 98)
  const k = pr(t, tests - 0.3, nine - 0.2, (x) => x),
    cur = Math.round(k * DEADB),
    [bx] = along(TER, ((cur + 0.5) / NB) * TER.len),
    [hx, hy] = at('rohan_crouch', 0, 0, 760, 62, 300),
    rx = bx - hx;
  const tv = fly(t, [[next, 1300, 640, 1.2], [tests, 1200, 660, 1.3], [num, 760, 660, 1.35], [wrong - 0.4, 640, 680, 1.42], [wrong + 0.4, 360, 700, 1.55], [LE(13) + 1, 340, 700, 1.58]]);
  const count = Math.max(1, Math.round(k * 98));
  return (
    <g>
      <Paint />
      {!terrace && (
        <g>
          <Stage t={t} v={sv} a={1} b={0}>
            <Flash t={t} x={230} y={1075} s={0.95} pops={pops} />
            <Shadow x={760} y={1076} w={270} />
            <Actor t={t} id="rohan_proud" x={760} y={1080} h={650} a={sn(t, 2.1) * 1.6} mood={t > hmm ? 'focus' : t > rohan ? 'sheepish' : 'grin'} lx={t > hmm ? 0.4 : t > rohan ? 0.7 : -0.6} ly={t > hmm ? -0.8 : t > rohan ? 0.3 : 0} sq={GOLDL} seed={0.3} />
            <Shadow x={1080} y={1076} w={250} />
            <Actor t={t} id="ishaan_think" x={1080} y={1080} h={650} a={t > rohan ? -3 * pr(t, rohan, rohan + 0.6) : 0} mood={t > hmm ? 'shock' : t > br ? 'happy' : 'calm'} lx={-0.9} ly={-0.1} seed={0.6} />
            {t < br && (
              <g opacity={pr(t, L(13), L(13) + 0.3) * (1 - pr(t, br - 0.3, br))}>
                <path d={`M${880 + sn(t, 0.6) * 10} 470L640 340`} stroke={PINK} strokeWidth={14} strokeLinecap="round" />
                <path d="M612 322L636 372L668 336Z" fill={PINK} />
              </g>
            )}
          </Stage>
          <Card t={t} a={L(13) + 0.1} b={half - 0.1} x={1380} y={480} s={56} c="#fffaf0" bg={NAVY}>
            the dead bulb is in here
          </Card>
          <Card t={t} a={half} b={br - 0.1} x={560} y={170} s={64} c={NAVY} bg="#fff3c8">
            200 to check? now 100
          </Card>
          <Hmm t={t} x={960 + (875 - sv.cx) * sv.z} y={540 + (445 - sv.cy) * sv.z} p={pr(t, hmm - 0.1, hmm + 0.9, lin) * 3} s={2.2} />
          {fl > 0 && <rect width={1920} height={1080} fill="#fff" opacity={fl * 0.55} />}
        </g>
      )}
      {terrace && (
        <g>
          <Place id="terrace" v={tv} d={1}>
            <Supply t={t} x={1830} y={960} s={0.55} on={0} plug={0} />
            <path d="M1735 935Q1700 905 1660 905" stroke="#1a2a14" strokeWidth={6} fill="none" />
            <Strand t={t} pa={TER} n={NB} r={13} on={0} seed={15} dead={[DEADB]} />
            {[...Array(NB)].map((_, i) => {
              const [x, y] = along(TER, ((i + 0.5) / NB) * TER.len);
              return i < cur ? (
                <g key={i} transform={`translate(${x} ${y + 70}) scale(${popIn(t, tests - 0.3 + ((i + 0.5) / DEADB) * (nine - 0.2 - tests + 0.3))})`}>
                  <circle r={16} fill="#2fbf5f" stroke="#fff" strokeWidth={3} />
                  <path d="M-7 0L-2 5L7 -5" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
                </g>
              ) : null;
            })}
            {t > wrong - 0.3 &&
              [DEADB, DEADB + 1, DEADB + 2].map((i, j) => {
                const [x, y] = along(TER, ((i + 0.5) / NB) * TER.len);
                return (
                  <g key={i} transform={`translate(${x} ${y - 40}) scale(${popIn(t, wrong - 0.3 + j * 0.15)})`}>
                    <circle r={30} fill={j === 0 ? '#d22e3a' : '#fffaf0'} stroke={INK} strokeWidth={3} />
                    <Txt x={0} y={11} s={j === 0 ? 26 : 30} c={j === 0 ? '#fffaf0' : NAVY}>
                      {String(98 + j)}
                    </Txt>
                  </g>
                );
              })}
            <Shadow x={rx} y={1000} w={300} />
            <Actor t={t} id="rohan_crouch" x={rx} y={1000 - Math.abs(Math.sin(t * 7)) * 8 * (k > 0 && k < 1 ? 1 : 0)} h={760} mood={t > wrong ? 'shock' : 'focus'} lx={-0.6} ly={0.5} seed={0.3} />
            <Bulb x={rx + hx - 2} y={1000 + hy - 18} r={10} on={0} />
          </Place>
          <Card t={t} a={next + 0.3} b={tests + 1.2} x={760} y={170} s={62} c="#fffaf0" bg="#d22e3a">
            power OFF, unplugged
          </Card>
          {t > tests && (
            <g transform={`translate(1500 190) scale(${popIn(t, tests)})`}>
              <rect x={-200} y={-80} width={400} height={160} rx={30} fill="#fffaf0" stroke={INK} strokeWidth={6} />
              <Txt x={0} y={36} s={100} c={count >= 98 ? '#d22e3a' : NAVY}>
                {`No. ${count}`}
              </Txt>
            </g>
          )}
          <Card t={t} a={wrong} x={560} y={150} s={60} c={NAVY} bg="#fff3c8">
            3rd from the other end
          </Card>
          <Note t={t} a={next + 0.3}>
            bulbs not to scale
          </Note>
        </g>
      )}
    </g>
  );
};

/* 14  At midnight, the couple ride away on that same white horse ... That was the whole idea. */
const S14: React.FC<T> = ({t}) => {
  const ride = wd(14, 'ride'),
    under = wd(14, 'under'),
    joined = wd(14, 'joined'),
    right = wd(14, 'right'),
    still = wd(14, 'still'),
    nob = wd(14, 'Nobody'),
    idea = wd(14, 'whole');
  const hx = kf(t, [[L(14) - 0.4, -1100], [under + 0.2, 2900]], lin);
  const [dx, dy] = along(PC, ((DEADC + 0.5) / NC) * PC.len);
  const v = fly(t, [
    [L(14) - 0.4, 960, 700, 1.04],
    [under + 0.2, 900, 680, 1.05],
    [under + 1.0, 380, 450, 1.35],
    [joined + 1, 330, 460, 1.3],
    [right, 1200, 420, 1.1],
    [still, dx + 10, dy + 60, 1.55],
    [nob + 0.6, dx + 10, dy + 60, 1.6],
    [idea + 0.3, 1300, 480, 1.08],
    [LE(14) + 7, 1240, 500, 1.04],
  ]);
  const swallow = pr(t, idea - 0.2, idea + 1.2, eio);
  return (
    <g>
      <Paint />
      <Garden t={t} v={v} s={{a: 1, b: 0, deadB: true, c: 1, d: 1, deadC: true, openJ: 1}}>
        <path d={`M${J[0] + 12} ${J[1] + 30}Q260 820 ${330 + 38} ${1010 - 36}`} stroke="#2d5a2a" strokeWidth={6} fill="none" />
        {[J, along(PB, PB.len)].map((p, i) => (
          <g key={i} opacity={pulse(t, joined + i * 0.4, 1.2)}>
            <Sparks t={t} n={6} x={p[0] - 40} y={p[1] - 40} w={80} h={80} r={16} c="#fff6c0" />
            <circle cx={p[0]} cy={p[1]} r={34} fill="none" stroke="#fff" strokeWidth={6} />
          </g>
        ))}
        <circle cx={dx + 5} cy={dy + 30} r={36 + 3 * sn(t, 0.6)} fill="none" stroke={NAVY} strokeWidth={4} strokeDasharray="10 8" opacity={pr(t, still - 0.2, still + 0.2) * (1 - pr(t, nob + 0.4, nob + 0.9))} />
        <circle cx={dx + 5} cy={dy + 30} r={90 * swallow + 1} fill="url(#gHalo)" opacity={swallow} />
        {/* the couple's horse, seen low: the camera stays below the saddle */}
        {t < under + 0.25 && <Actor t={t} id="horse_walk" x={hx} y={985 - Math.abs(Math.sin(t * 3)) * 8} h={1200} flip seed={0.7} />}
      </Garden>
      <Confetti t={t} a={idea + 0.2} x={1300} y={300} n={70} v={1300} life={3.6} />
      <Recap
        t={t}
        a={LE(14) + 0.7}
        rows={['Current flows only round a complete loop.', 'Series: resistances add, same current everywhere.', "Ohm's law: V = IR", 'Parallel: full V on each path, total R goes down.', 'Series: one break stops all. Parallel: only that path.']}
      />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fff3c8', 1500, 120]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ffd9a0', 960, 560]},
  {C: S4, from: ['#ffd23a', 330, 800]},
  {C: S5, from: ['#ff9d1c', 300, 900]},
  {C: S6, k: 'cut'},
  {C: S7, from: ['#ffd23a', 1560, 600]},
  {C: S8, k: 'dis'},
  {C: S9, from: ['#fff3c8', 400, 640]},
  {C: S10, k: 'dis'},
  {C: S11, from: ['#ffd23a', 700, 500]},
  {C: S12, from: ['#2fbf5f', 330, 900]},
  {C: S13, k: 'zoom'},
  {C: S14, from: ['#ffd23a', 960, 700]},
];
