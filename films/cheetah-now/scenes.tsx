// "How Fast Is the Cheetah Right Now?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, Glow, Pic, Roll, L, LE, Layer, Motes, Place, Poof, Pop, Rays, Sparks, Streaks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Books, Card, Dial, FilmStrip, Finder, Flash, Gilt, GOLDC, HAND, INK, IVORY, Laila, NAVY, Paint, Paw, Photo, Plate, Readout, ROSE, SAFFRON, SpeedSign, Span, SunHat, Tape, Ticket, W, ZArrow,
  Blades, Meera, fade, lailaAt, meeraAt, popIn, type MeeraPose,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;
const TEAL = '#16928f';

/** where a point of a painting (Place with d = 1) lands on the screen: the same clamp that Place uses */
const pin = (v: View, x: number, y: number): [number, number] => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z,
    cx = 960 + cl(v.cx - 960, -X, X),
    cy = 540 + cl(v.cy - 540, -Y, Y);
  return [960 + (x - cx) * z, 540 + (y - cy) * z];
};
/** things that live in a Roll'd place (its camera always looks at x = 960) */
const RollWorld: React.FC<{v: View; children: any}> = ({v, children}) => {
  const z = Math.max(1.02, v.z),
    Y = 588 - 540 / z,
    cy = 540 + cl(v.cy - 540, -Y, Y);
  return <g transform={`translate(960 540) scale(${z}) translate(-960 ${-cy})`}>{children}</g>;
};
/** a camera that holds one shot after another: [start time, view] */
const shots = (t: number, list: [number, View][]) => {
  let v = list[0][1];
  for (const [a, w] of list) if (t >= a) v = w;
  return v;
};
/** the centre of a photo of width w resting on a palm at height hy (stamp font fs) */
const palmY = (hy: number, w: number, fs?: number) => {
  const h = w * 0.62,
    m = w * 0.05,
    F = fs || w * 0.085,
    B = Math.max(m * 3.4, F * 1.5 + m);
  return hy - (h / 2 + B - m) + 6;
};
const at = (t: number, list: number[]) => list.filter((a) => t >= a).length; // how many moments have passed

/** dust kicked up behind a runner; frozen when `still` */
const Dust: React.FC<{t: number; x: number; y: number; s?: number; n?: number}> = ({t, x, y, s = 1, n = 7}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const age = (t * 2.6 + i / n) % 1;
      return <circle key={i} cx={x - age * 320 * s - rnd(i) * 30} cy={y - age * 50 * s - rnd(i * 3) * 20} r={(16 + age * 52) * s} fill="#f3dcae" opacity={(1 - age) * 0.55} />;
    })}
  </g>
);
/** Laila at full gallop: her body bobs and tilts with the stride */
const gallop = (t: number, h: number) => h * (0.14 + 0.1 * Math.abs(Math.sin(t * 6.6)));

/* ================= 0  This cheetah has just been given a speeding ticket ... She intends to fight it. ================= */
const S0: React.FC<T> = ({t}) => {
  const fl = wd(0, 'speeding') + 0.1,
    tk = wd(0, 'ticket'),
    e8 = wd(0, 'Eighty'),
    sg = wd(0, 'sign'),
    th = wd(0, 'thirty'),
    will = wd(0, 'Will'),
    no = wd(0, 'No'),
    fight = wd(0, 'fight');
  const tf = Math.min(t, fl),
    lx = mix(260, 820, pr(tf, 0, fl, lin)),
    H = 330,
    lift = gallop(tf, H),
    tilt = sn(tf, 0.95) * 2.5;
  const v = shots(t, [
    [0, fly(t, [[0, 600, 650, 1.22], [fl, 780, 660, 1.3], [e8, 800, 650, 1.36]])],
    [e8, knock(fly(t, [[e8, 1240, 640, 1.28], [will, 1340, 610, 1.4]]), t, th, 10)],
    [will, knock(fly(t, [[will, 1100, 660, 1.22], [LE(0) + 0.7, 1080, 650, 1.36]]), t, no + 0.15, 14)],
  ]);
  const shot = at(t, [e8, will]);
  const SX = 1200,
    SY = 975,
    SH = 430,
    [px, py] = lailaAt('sit', SX, SY, SH, 46, 884); // the tip of her raised claw
  const drop = pr(t, no - 0.35, no, ei);
  const [fx, fy] = pin(v, lx + 20, 965 - H / 2 - lift);
  return (
    <g>
      <Paint />
      <Place id="road" v={v} d={1}>
        <Blades t={t} x0={-60} x1={1980} y={905} n={60} h={60} still={t > fl && shot === 0} />
        {shot < 1 && <Dust t={tf} x={lx - 200} y={955} />}
        {shot < 1 && (
          <g>
            {t < fl && (
              <g opacity={0.35}>
                <Laila t={t} pose="run" x={lx - 70} y={965} h={H} lift={gallop(tf - 0.05, H)} a={tilt} shadow={0} />
              </g>
            )}
            <Laila t={t} pose="run" x={lx} y={965} h={H} lift={lift} a={tilt} breathe={0} />
          </g>
        )}
        {shot > 0 && <SpeedSign t={t} x={1560} y={980} s={1.05} wob={pr(t, th - 0.05, th + 0.2) * (1 - pr(t, th + 0.4, th + 1.6))} />}
        {shot === 2 && (
          <g>
            <Laila t={t} pose="sit" x={SX} y={SY} h={SH} open={fade(t, fight + 0.2, LE(0) + 2, 0.4) * 0.8} look={-0.6} />
            <Ticket t={t} x={px - 30} y={mix(py - 700, py - 70, drop)} s={0.78} a={mix(-30, -10, drop)} stamp={pr(t, fight, fight + 0.35)} />
            <Poof t={t} a={no} x={px} y={py} r={90} n={9} c="#fff8e0" />
          </g>
        )}
      </Place>
      {shot === 0 && <Streaks t={t} n={14} v={2600} o={t < fl ? 0.35 : 0} y0={520} y1={980} c="#fff9e8" />}
      <Flash t={t} a={fl} x={pin(v, 78, 232)[0]} y={pin(v, 78, 232)[1]} />
      {shot === 0 && <Finder t={t} x={fx} y={fy} w={H * 3.1 * v.z} h={H * 1.45 * v.z} p={pr(t, fl + 0.05, tk + 0.3, eo)} read="86 km/h" stamp="07:00:03" />}
      {shot === 1 && (
        <g>
          <Ticket t={t} x={mix(-300, 620, pr(t, e8, e8 + 0.5, eo))} y={400 + sn(t, 2.3) * 8} s={1.5} a={mix(-25, -5, pr(t, e8, e8 + 0.6, back))} />
          {t > th && (
            <g transform={`translate(${pin(v, 1560, 520)[0]} ${pin(v, 1560, 520)[1]})`}>
              <circle r={190 + 30 * sn(t, 0.5)} fill="none" stroke="#ff5a4a" strokeWidth={10} opacity={0.6 * (1 - pr(t, will - 0.25, will))} />
            </g>
          )}
        </g>
      )}
      {shot === 2 && (
        <Pop t={t} a={no} x={pin(v, SX, 0)[0] - 470} y={300} s={130} c={GOLDC} edge={NAVY} r={-6}>
          NO.
        </Pop>
      )}
    </g>
  );
};

/* ================= 1  Her name is Laila. She was chasing a sun hat ... does not have pockets. ================= */
const S1: React.FC<T> = ({t}) => {
  const nm = wd(1, 'Laila'),
    ch = wd(1, 'chasing'),
    fine = wd(1, 'fine'),
    two = wd(1, 'two'),
    but = wd(1, 'But'),
    pk = wd(1, 'pockets');
  const shot = at(t, [fine - 0.2, but - 0.1]);
  const roll = (t - L(1)) * 900;
  const v = shots(t, [
    [0, fly(t, [[L(1) - 0.4, 900, 720, 1.18], [fine, 1000, 700, 1.25]])],
    [fine - 0.2, fly(t, [[fine - 0.2, 980, 700, 1.3], [but, 1000, 650, 1.42]])],
    [but - 0.1, fly(t, [[but - 0.1, 900, 820, 1.35], [pk, 1050, 830, 1.55], [LE(1) + 0.7, 1060, 830, 1.58]])],
  ]);
  /* shot 0: a camera that runs with her, the hat cartwheeling ahead */
  const run = (
    <g>
      <Roll id="grass" x={roll * 0.3} v={v} d={1} />
      <RollWorld v={v}>
        <Blades t={t} x0={-60} x1={2000} y={1000} n={50} h={80} />
        <Dust t={t} x={720} y={990} s={1.2} />
        <Laila t={t} pose="run" x={mix(420, 760, pr(t, L(1), ch, eo))} y={1000} h={300} lift={gallop(t, 300)} a={sn(t, 0.95) * 2.5} breathe={0} />
        <SunHat x={1380 + sn(t, 1.7) * 60} y={820 - Math.abs(Math.sin(t * 4.2)) * 150} s={0.9} a={t * 520} tip={Math.abs(Math.sin(t * 3))} />
      </RollWorld>
      <Streaks t={t} n={16} v={3200} o={0.3} y0={700} y1={1060} c="#fffbe6" />
    </g>
  );
  const [sx, sy] = [1080, 1010];
  return (
    <g>
      <Paint />
      {shot === 0 && run}
      {shot === 1 && (
        <Place id="grass" v={v} d={1}>
          <Blades t={t} x0={-60} x1={2000} y={1005} n={50} h={80} />
          <Laila t={t} pose="sit" x={sx} y={sy} h={470} open={fade(t, two, but + 1, 0.3) * 0.7} look={-0.8} />
          {(() => {
            const [hx, hy] = lailaAt('sit', sx, sy, 470, 200, 40);
            return <SunHat x={hx} y={hy + 18} s={0.72} a={-14 + sn(t, 2) * 2} />;
          })()}
          <Ticket t={t} x={560} y={640 + sn(t, 1.6) * 10} s={0.95} a={sn(t, 2.1) * 4 - 4} p={popIn(t, fine - 0.15)} />
        </Place>
      )}
      {shot === 2 && (
        <Place id="grass" v={v} d={1}>
          <Blades t={t} x0={-60} x1={2000} y={1060} n={40} h={60} />
          <Laila t={t} pose="lie" x={960} y={1040} h={430} open={fade(t, pk + 0.5, LE(1) + 2, 0.4)} look={-0.7} />
          <SunHat x={540} y={1030} s={0.8} a={6} />
          {[0, 1].map((i) => {
            const cx = 1030 + i * 190,
              cy = 905,
              p = pr(t, pk - 0.3 + i * 0.15, pk + 0.2 + i * 0.15);
            return (
              <g key={i} opacity={p}>
                <path d={`M${cx - 80} ${cy - 60}H${cx + 80}V${cy + 36}Q${cx} ${cy + 96} ${cx - 80} ${cy + 36}Z`} fill="#fff" fillOpacity={0.25} stroke="#fff" strokeWidth={7} strokeDasharray="16 12" strokeLinejoin="round" />
              </g>
            );
          })}
        </Place>
      )}
      {shot === 0 && (
        <Pop t={t} a={nm} b={fine - 0.2} x={760} y={300} s={120} c={GOLDC} edge={NAVY} r={-3}>
          LAILA
        </Pop>
      )}
      {shot === 1 && (
        <Pop t={t} a={two} x={pin(v, 560, 0)[0]} y={pin(v, 0, 420)[1]} s={110} c="#ffffff" edge={ROSE}>
          ₹2000
        </Pop>
      )}
      {shot === 2 &&
        [0, 1].map((i) => {
          const [cx, cy] = pin(v, 1030 + i * 190, 905);
          return <Cross key={i} t={t} a={pk + 0.45 + i * 0.2} x={cx} y={cy} s={44} />;
        })}
    </g>
  );
};

/* ================= 2  Inspector Meera Joshi has the photo ... in this picture I am not moving. ================= */
const S2: React.FC<T> = ({t}) => {
  const ph = wd(2, 'photo'),
    sev = wd(2, 'seven'),
    thr = wd(2, 'three'),
    st = wd(2, 'studies'),
    resp = wd(2, 'respect'),
    mov = wd(2, 'moving');
  const shot = at(t, [wd(2, 'This') - 0.1, st - 0.4]);
  const v = shots(t, [
    [0, fly(t, [[L(2) - 0.4, 960, 640, 1.08], [sev, 900, 650, 1.18]])],
    [wd(2, 'This') - 0.1, fly(t, [[wd(2, 'This') - 0.1, 840, 470, 1.42], [st - 0.4, 880, 460, 1.5]])],
    [st - 0.4, fly(t, [[st - 0.4, 1020, 600, 1.26], [resp, 1200, 560, 1.46], [mov - 0.4, 1210, 560, 1.5], [mov + 0.3, 980, 560, 1.3], [LE(2) + 0.7, 970, 560, 1.32]])],
  ]);
  const MX = 560,
    MY = 1010,
    GH = 780,
    pose: MeeraPose = t < ph ? 'meera_think' : 'meera_show',
    [hx, hy] = meeraAt('meera_show', MX, MY, GH, HAND.show[0], HAND.show[1]);
  const LX = 1340,
    LY = 1010,
    lean = pr(t, st, st + 0.6) * (1 - pr(t, resp - 0.2, resp + 0.3));
  const sec = '07:00:03.000';
  const pw = 250;
  return (
    <g>
      <Paint />
      <Place id="lodge" v={v} d={1}>
        <Laila t={t} pose="sit" x={LX} y={LY} h={440} a={-lean * 7} open={shot === 2 ? fade(t, st + 0.1, resp, 0.3) : 0} look={-1} />
        <Meera t={t} id={pose} x={MX} y={MY} gh={GH} mood={t > mov + 0.3 ? 'worry' : t > ph ? 'sly' : 'calm'} lx={0.6} />
        <Photo t={t} id="ph2" x={hx + 10} y={palmY(hy, pw, 30)} w={pw} fs={30} a={-4 + sn(t, 2.6) * 1.5} pos={0.5} stamp={sec} p={popIn(t, ph - 0.1)} glow={fade(t, mov, LE(2) + 1, 0.3) * 0.7} />
        {t > mov && (
          <g transform={`translate(${hx + 20} ${hy - 110}) scale(${popIn(t, mov)})`}>
            <circle r={52} fill="#fff" opacity={0.9} stroke={NAVY} strokeWidth={6} />
            <rect x={-20} y={-24} width={13} height={48} rx={4} fill={NAVY} />
            <rect x={7} y={-24} width={13} height={48} rx={4} fill={NAVY} />
          </g>
        )}
      </Place>
      <Motes t={t} n={24} c="#fff2c8" o={0.5} r={4} />
      {shot === 0 && (
        <g transform={`translate(${pin(v, 1300, 0)[0]} 200) scale(${popIn(t, sev - 0.1)})`}>
          <Readout x={0} y={0} w={560} h={140} s={78}>
            07:00:00
          </Readout>
          <W x={0} y={128} s={48} c={NAVY} edge="#fff" ew={0.3}>
            start
          </W>
        </g>
      )}
      {shot === 1 && (
        <g>
          <Readout x={1400} y={200} w={600} h={140} s={78} c={t > thr ? '#7dffb0' : GOLDC}>
            {t < thr ? '07:00:00' : '07:00:03'}
          </Readout>
          <Pop t={t} a={thr + 0.15} x={1400} y={350} s={70} c="#ffffff" edge={NAVY}>
            +3 seconds
          </Pop>
        </g>
      )}
    </g>
  );
};

/* ================= 3  She has a point. A perfect photo is one instant ... Laila has read him. Twice. ================= */
const Slider: React.FC<{t: number; x: number; y: number; w: number; at3: number; glow: number}> = ({t, x, y, w, at3, glow}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 70} y={-60} width={w + 140} height={150} rx={40} fill="#fff8ea" opacity={0.92} stroke={INK} strokeWidth={5} />
    <rect x={-w / 2} y={-8} width={w} height={16} rx={8} fill="#d8c6a0" />
    <rect x={-w / 2} y={-8} width={w * at3} height={16} rx={8} fill={SAFFRON} />
    {[0, 1, 2, 3, 4].map((s) => (
      <g key={s}>
        <rect x={-w / 2 + (s * w) / 4 - 2} y={14} width={4} height={18} fill={INK} />
        <W x={-w / 2 + (s * w) / 4} y={70} s={34} c={NAVY}>
          {`${s} s`}
        </W>
      </g>
    ))}
    <Glow x={-w / 2 + w * at3} y={0} r={90} c="#ffcf4a" o={glow * (0.7 + 0.3 * sn(t, 0.6))} />
    <circle cx={-w / 2 + w * at3} cy={0} r={26} fill="url(#cRed)" stroke="#fff" strokeWidth={6} />
  </g>
);
const S3: React.FC<T> = ({t}) => {
  const inst = wd(3, 'instant'),
    noth = wd(3, 'nothing'),
    so = wd(3, 'So'),
    now = wd(3, 'now'),
    gr = wd(3, 'Greek'),
    zen = wd(3, 'Zeno'),
    two = wd(3, 'two'),
    rd = wd(3, 'Laila'),
    tw = wd(3, 'Twice');
  const shot = at(t, [so - 0.1, gr - 0.1, rd - 0.15]);
  const v = shots(t, [
    [0, fly(t, [[L(3) - 0.4, 820, 760, 1.5], [inst, 860, 740, 1.42], [so - 0.1, 900, 720, 1.32]])],
    [so - 0.1, fly(t, [[so - 0.1, 1000, 700, 1.15], [gr, 1060, 690, 1.24]])],
    [gr - 0.1, fly(t, [[gr - 0.1, 700, 560, 1.12], [zen + 1, 900, 540, 1.3], [rd, 1150, 560, 1.36]])],
    [rd - 0.15, fly(t, [[rd - 0.15, 980, 860, 1.42], [LE(3) + 0.7, 1000, 860, 1.52]])],
  ]);
  const H = 330,
    LXp = 900,
    lift = gallop(2.1, H);
  const tryGo = pr(t, noth, noth + 0.6, eo) * (1 - pr(t, noth + 0.7, noth + 1.0, back));
  const [nx, ny] = pin(v, ...lailaAt('run', LXp, 975, H, 1305, 180, false, lift));
  return (
    <g>
      <Paint />
      {shot < 2 && (
        <g>
          <Place id="road" v={v} d={1}>
            <Blades t={t} x0={-60} x1={1980} y={905} n={60} h={60} still />
            <Dust t={2.1} x={LXp - 220} y={965} />
            <Laila t={t} pose="run" x={LXp} y={975} h={H} lift={lift} a={1.5} breathe={0} />
          </Place>
          {/* every speck of dust hangs still: the photo is one instant */}
          {[...Array(26)].map((_, i) => (
            <circle key={i} cx={rnd(i) * 1920} cy={rnd(i * 3) * 900 + 60} r={3 + rnd(i * 5) * 5} fill="#fff6d8" opacity={0.75} />
          ))}
          <rect x={30} y={30} width={1860} height={1020} rx={24} fill="none" stroke="#fff" strokeWidth={14} opacity={0.85} />
          {shot === 0 && <Slider t={t} x={960} y={930} w={1100} at3={0.75} glow={pr(t, inst - 0.1, inst + 0.3)} />}
          {shot === 0 &&
            (() => {
              const [fx, fy] = pin(v, LXp + 40, 975 - H / 2 - lift);
              return <Finder t={t} x={fx} y={fy} w={H * 2.9 * v.z} h={H * 1.35 * v.z} p={fade(t, wd(3, 'photo') - 0.1, so - 0.1, 0.3)} stamp="07:00:03" />;
            })()}
          {shot === 0 && t > noth && t < noth + 1.2 && (
            <g>
              <path d={`M${nx + 20} ${ny}h${tryGo * 260}`} stroke="#fff" strokeWidth={14} strokeDasharray="22 14" strokeLinecap="round" />
              <Cross t={t} a={noth + 0.75} b={noth + 1.2} x={nx + 160} y={ny - 70} s={46} />
            </g>
          )}
          {shot === 0 && (
            <Pop t={t} a={inst} b={so - 0.1} x={pin(v, 1250, 0)[0]} y={230} s={92} c={GOLDC} edge={NAVY}>
              1 instant
            </Pop>
          )}
          {shot === 1 && (
            <g>
              <Readout x={960} y={250} w={720} h={170} s={100} p={popIn(t, so)} unit="m/s">
                {t < now ? '?' : ['?', '??', '?!'][Math.floor(t * 3) % 3]}
              </Readout>
              <Pop t={t} a={now} x={560} y={395} s={84} c="#ffffff" edge={NAVY}>
                right now?
              </Pop>
            </g>
          )}
        </g>
      )}
      {shot === 2 && (
        <g>
          <Place id="greek" v={v} d={1}>
            <ellipse cx={1020} cy={930} rx={240} ry={18} fill="#8a6a3a" opacity={0.22} />
            <ZArrow x={1020} y={600} s={1.05} a={-2} />
            {[...Array(10)].map((_, i) => (
              <circle key={i} cx={720 + rnd(i) * 620} cy={500 + rnd(i * 4) * 220} r={4 + rnd(i * 2) * 4} fill="#fff" opacity={0.8} />
            ))}
          </Place>
          <Rays x={1500} y={-100} n={10} c="#fff4c8" o={0.18} a={t * 2} />
          <Card x={pin(v, 1020, 0)[0]} y={200} w={720} h={170} p={popIn(t, zen)} c={TEAL}>
            <W x={0} y={-8} s={58} c={NAVY}>
              Zeno of Elea
            </W>
            <W x={0} y={50} s={36} c={TEAL}>
              about 2500 years ago
            </W>
          </Card>
          <Pop t={t} a={wd(3, 'arrow')} b={rd - 0.3} x={pin(v, 1020, 0)[0]} y={430} s={84} c="#ffffff" edge={NAVY}>
            still?
          </Pop>
        </g>
      )}
      {shot === 3 && (
        <Place id="greek" v={v} d={1}>
          <Laila t={t} pose="lie" x={1000} y={1010} h={360} open={fade(t, tw + 0.3, LE(3) + 2, 0.4)} look={0.8} />
          <g transform={`translate(0 ${-(1 - pr(t, wd(3, 'read') - 0.3, wd(3, 'read'), ei)) * 700})`}>
            <Books x={1330} y={1000} s={0.9} n={1} />
          </g>
          {t > tw - 0.3 && (
            <g transform={`translate(8 ${-52 - (1 - pr(t, tw - 0.3, tw, ei)) * 700}) rotate(-4 1330 1000)`}>
              <Books x={1330} y={1000} s={0.9} n={1} i0={1} />
            </g>
          )}
          <Poof t={t} a={tw} x={1330} y={960} r={110} n={9} c="#fff6e0" />
          {t > tw + 0.3 && (
            <g transform={`translate(1480 820) scale(${popIn(t, tw + 0.3)}) rotate(-8)`}>
              <circle r={62} fill={ROSE} stroke="#fff" strokeWidth={8} />
              <W x={0} y={20} s={60} c="#fff">
                ×2
              </W>
            </g>
          )}
        </Place>
      )}
    </g>
  );
};

/* ================= 4  Meera does not argue. Speed needs two moments ... a thousand pictures a second. ================= */
const S4: React.FC<T> = ({t}) => {
  const two = wd(4, 'two'),
    luck = wd(4, 'Luckily'),
    thou = wd(4, 'thousand'),
    sec = wd(4, 'second');
  const shot = at(t, [luck - 0.1]);
  const v = shots(t, [
    [0, fly(t, [[L(4) - 0.4, 900, 600, 1.2], [luck, 960, 620, 1.28]])],
    [luck - 0.1, fly(t, [[luck - 0.1, 800, 480, 1.22], [LE(4) + 0.7, 1150, 480, 1.2]])],
  ]);
  const count = Math.round(1000 * pr(t, thou - 0.2, sec + 0.3, lin));
  return (
    <g>
      <Paint />
      <Place id="studio" v={v} d={1}>
        {[0, 1].map((i) => {
          const a = i ? two + 0.15 : wd(4, 'argue') - 0.2,
            d = pr(t, a, a + 0.4, back);
          return (
            <g key={i} transform={`translate(${1060 + i * 300} ${mix(300, 708, d)}) rotate(${i ? 4 : -3})`} opacity={cl(d * 3)}>
              <rect x={-110} y={-80} width={220} height={160} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
              <rect x={-92} y={-62} width={184} height={110} fill="#eef6fb" stroke="#9bb" strokeWidth={2} />
              <W x={0} y={14} s={50} c="#9fb4c4">
                ?
              </W>
              <W x={0} y={74} s={26} c={NAVY}>
                {i ? 'moment 2' : 'moment 1'}
              </W>
            </g>
          );
        })}
        {shot === 1 && <FilmStrip t={t} x={250} y={190} n={14} fw={150} shown={pr(t, luck, thou + 0.6, eo)} />}
        <Meera t={t} id={t < luck ? 'meera_think' : 'meera_point'} x={t < luck ? 560 : 520} y={1075} gh={760} mood={t < luck ? 'calm' : 'happy'} lx={t < luck ? 0.4 : 0.7} ly={-0.2} />
      </Place>
      <Motes t={t} n={20} c="#ffffff" o={0.45} r={4} />
      {shot === 1 && (
        <Readout x={1300} y={470} w={520} h={150} s={88} p={popIn(t, thou - 0.25)} unit="/ s">
          {`${count}`}
        </Readout>
      )}
    </g>
  );
};

/* ================= 5  At three seconds, you had run thirty six metres ... That is your average speed. ================= */
const PX = 24,
  X0 = 150; // the tape on the road: 24 px a metre from 0 m at x = 150
const NOSE = 605; // laila_run: from the middle of the picture to the tip of her nose, in its pixels
const S5: React.FC<T> = ({t}) => {
  const a3 = wd(5, 'thirty') - 0.1,
    f4 = wd(5, 'four'),
    s64 = wd(5, 'sixty') + 0.35,
    tw = wd(5, 'twenty'),
    av = wd(5, 'average');
  const v = fly(t, [[L(5) - 0.4, 520, 760, 1.25], [a3, 900, 740, 1.25], [f4, 1200, 740, 1.25], [s64 + 0.4, 1240, 740, 1.24], [tw, 960, 700, 1.04], [LE(5) + 0.7, 960, 690, 1.06]]);
  const H = 210,
    k = H / 536;
  // the simplified model: distance = 4 t² metres
  const model = t < a3 ? 3 * pr(t, L(5), a3, lin) : t < f4 ? 3 : 3 + pr(t, f4, s64, lin),
    dist = 4 * model * model,
    running = (t < a3 || (t > f4 && t < s64)) && t > L(5),
    noseX = X0 + dist * PX,
    lx = noseX - NOSE * k;
  const ghost = (m: number, a: number, stamp: string) => {
    const gx = X0 + m * PX - NOSE * k;
    return t > a ? (
      <g>
        <g opacity={0.55}>
          <Laila t={t} pose="run" x={gx} y={985} h={H} lift={gallop(2.1, H)} shadow={0} breathe={0} />
        </g>
        <path d={`M${X0 + m * PX} 1000V${600}`} stroke="#fff" strokeWidth={5} strokeDasharray="10 10" />
        <Photo t={t} id={`ph5${m}`} x={X0 + m * PX} y={500} w={210} fs={42} stamp={stamp} pos={0.55} p={popIn(t, a)} a={sn(t, 3, m) * 2} />
      </g>
    ) : null;
  };
  return (
    <g>
      <Paint />
      <Place id="road" v={v} d={1}>
        <Blades t={t} x0={-60} x1={1980} y={905} n={50} h={60} />
        <Tape x0={X0} y={1010} px={PX} to={68} p={pr(t, L(5) - 0.3, L(5) + 0.6)} />
        {ghost(36, a3, '3 s')}
        {ghost(64, s64, '4 s')}
        {running && <Dust t={t} x={lx - 150} y={975} s={0.8} />}
        {t > L(5) && t < s64 + 0.25 && <Laila t={t} pose="run" x={lx} y={985} h={H} lift={running ? gallop(t, H) : gallop(2.1, H)} breathe={0} a={running ? sn(t, 0.95) * 2 : 0} />}
        <Span x0={X0 + 36 * PX} x1={X0 + 64 * PX} y={760} p={pr(t, tw - 0.1, tw + 0.6)} label="28 m" s={60} />
      </Place>
      <Card x={1080} y={185} w={1080} h={230} p={popIn(t, av - 0.3)} c={SAFFRON}>
        <W x={0} y={-30} s={56} c={SAFFRON}>
          average speed
        </W>
        <W x={0} y={56} s={64} c={NAVY}>
          28 m ÷ 1 s = 28 m/s
        </W>
      </Card>
      <W x={80} y={150} s={36} c="#fff" a="start" edge={NAVY} ew={0.3}>
        a simplified model
      </W>
    </g>
  );
};

/* ================= 6  Objection, says Laila ... So she brings the second photo closer. ================= */
const S6: React.FC<T> = ({t}) => {
  const obj = wd(6, 'Objection'),
    sp = wd(6, 'speeding'),
    f4 = wd(6, 'four'),
    th = wd(6, 'three'),
    avg = wd(6, 'average'),
    fair = wd(6, 'Fair'),
    br = wd(6, 'brings'),
    cl2 = wd(6, 'closer');
  const shot = at(t, [fair - 0.15]);
  const v = shots(t, [
    [0, knock(fly(t, [[L(6) - 0.4, 1240, 640, 1.45], [sp, 1180, 620, 1.35], [fair, 1160, 630, 1.4]]), t, obj, 16)],
    [fair - 0.15, fly(t, [[fair - 0.15, 900, 580, 1.16], [br, 920, 560, 1.2], [LE(6) + 0.7, 930, 550, 1.24]])],
  ]);
  const LX = 1460,
    LY = 1010,
    jolt = Math.sin(pr(t, obj, obj + 0.4) * Math.PI) * 40;
  const [hx, hy] = meeraAt('meera_show', 520, 1010, 780, HAND.show[0], HAND.show[1]);
  const slide = pr(t, br, cl2 + 0.5, eio);
  return (
    <g>
      <Paint />
      <Place id="lodge" v={v} d={1}>
        <Laila t={t} pose="sit" x={LX} y={LY} h={470} lift={jolt} squash={-jolt / 200} open={shot === 0 ? fade(t, sp, fair, 0.3) * 0.9 : 0} look={-1} />
        {shot === 0 && (
          <g>
            {[
              [3, th, 0.55],
              [4, f4, 0.95],
            ].map(([s, a, w], i) => {
              const p = pr(t, a - 0.1, a + 0.5, back),
                q = popIn(t, sp - 0.1 + i * 0.12);
              return (
                <g key={i} transform={`translate(860 ${560 + i * 130}) scale(${q})`}>
                  <W x={-20} y={22} s={52} c={NAVY} a="end" edge="#fff" ew={0.25}>
                    {`${s} s`}
                  </W>
                  <rect x={0} y={-30} width={360} height={60} rx={30} fill="#fff" stroke={INK} strokeWidth={5} opacity={0.9} />
                  <rect x={6} y={-24} width={Math.max(0, 348 * w * p)} height={48} rx={24} fill={i ? 'url(#cRed)' : 'url(#cSaffron)'} />
                </g>
              );
            })}
          </g>
        )}
        {shot === 1 && (
          <g>
            <Meera t={t} id={t < br - 0.2 ? 'meera_open' : 'meera_show'} x={520} y={1010} gh={780} mood="calm" lx={0.5} />
            <Photo t={t} id="ph6a" x={hx + 10} y={palmY(hy, 250, 40)} w={250} fs={40} stamp="3 s" pos={0.5} p={popIn(t, br - 0.2)} a={-4} />
            <Photo t={t} id="ph6b" x={mix(hx + 620, hx + 300, slide)} y={palmY(hy, 250, 40) - 30 - 40 * Math.sin(slide * Math.PI)} w={250} fs={40} stamp={slide < 0.5 ? '4 s' : '3.1 s'} pos={mix(0.95, 0.56, slide)} p={popIn(t, br)} a={4 - slide * 6} />
          </g>
        )}
      </Place>
      {shot === 0 && (
        <g>
          <Pop t={t} a={obj} b={sp - 0.1} x={pin(v, LX - 160, 0)[0]} y={250} s={110} c={GOLDC} edge={NAVY} r={-5}>
            OBJECTION!
          </Pop>
          <Pop t={t} a={sp} b={avg - 0.25} x={pin(v, 1040, 0)[0]} y={260} s={80} c="#ffffff" edge={NAVY}>
            speeding up
          </Pop>
          {t > avg - 0.2 && (
            <g transform={`translate(${pin(v, 1040, 0)[0]} 260) scale(${popIn(t, avg - 0.2)})`}>
              <Readout x={0} y={0} w={420} h={140} s={80} unit="m/s">
                28
              </Readout>
              <Cross t={t} a={wd(6, 'not')} x={190} y={-60} s={50} />
              <W x={0} y={130} s={44} c={NAVY} edge="#fff" ew={0.3}>
                average
              </W>
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* ================= the tape seen close up: pin A at 36 m (3 s), pin B a gap after it ================= */
const AX = 420;
const Macro: React.FC<{t: number; px: number; gap: number; bLabel: string; zoomTag?: number; aLabel?: string}> = ({t, px, gap, bLabel, zoomTag = 0, aLabel = '3 s'}) => {
  const steps = [1, 0.5, 0.1, 0.05, 0.01, 0.005, 0.001, 0.0005],
    step = steps.find((s) => s * px < 420 && s * px >= 160) || steps[steps.length - 1],
    dec = step >= 1 ? 0 : step >= 0.1 ? 1 : step >= 0.01 ? 2 : 3,
    k0 = Math.floor((-AX) / (px * step)) - 1,
    k1 = Math.ceil((1920 - AX) / (px * step)) + 1;
  const bx = AX + gap * px;
  return (
    <g>
      <rect x={-20} y={770} width={1960} height={120} fill="url(#cPaper)" stroke={INK} strokeWidth={6} />
      {[...Array(Math.max(0, k1 - k0))].map((_, i) => {
        const k = k0 + i,
          x = AX + k * step * px;
        return (
          <g key={k}>
            <rect x={x - 3} y={770} width={6} height={50} fill={INK} />
            {[1, 2, 3, 4].map((j) => (
              <rect key={j} x={x + (j * step * px) / 5 - 1.5} y={770} width={3} height={24} fill={INK} opacity={0.7} />
            ))}
            {k % 2 === 0 && (
              <W x={x} y={870} s={36} c={NAVY}>
                {(36 + k * step).toFixed(dec)}
              </W>
            )}
          </g>
        );
      })}
      {[
        [AX, aLabel, SAFFRON],
        [bx, bLabel, ROSE],
      ].map(([x, lab, c], i) => (
        <g key={i} transform={`translate(${x} 770)`}>
          <rect x={-5} y={-330} width={10} height={330} fill="url(#cSteel)" stroke={INK} strokeWidth={2} />
          <path d={i ? 'M5 -330h200l-30 45l30 45h-200z' : 'M-5 -330h-200l30 45l-30 45h200z'} fill={c as string} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <W x={i ? 96 : -96} y={-270} s={40} c="#fff">
            {lab as string}
          </W>
          <Photo t={t} id={'mac' + i} x={i ? 150 : -150} y={-440} w={240} pos={0.5 + (i ? 0.004 : 0)} a={i ? 3 : -3} />
          <circle r={14} fill={c as string} stroke="#fff" strokeWidth={5} />
        </g>
      ))}
      {zoomTag > 0 && (
        <g opacity={zoomTag}>
          <rect x={1460} y={940} width={400} height={72} rx={36} fill="#fff" opacity={0.92} stroke={NAVY} strokeWidth={4} />
          <W x={1660} y={989} s={36} c={NAVY}>
            zoomed in ×10
          </W>
        </g>
      )}
    </g>
  );
};
/** the backdrop of the close-up: the road, close and softened */
const MacroBack: React.FC<{t: number; v: View}> = ({t, v}) => (
  <g>
    <Place id="road" v={v} d={1} />
    <rect x={-50} y={-50} width={2020} height={1180} fill="#fff8ea" opacity={0.2} />
    <Motes t={t} n={22} c="#fffbe8" o={0.6} r={5} />
  </g>
);

/* ================= 7  A tenth of a second later ... A thousandth, twenty four point zero zero four. ================= */
const S7: React.FC<T> = ({t}) => {
  const tenth = wd(7, 'tenth'),
    d1 = wd(7, 'two'),
    r1 = wd(7, 'twenty'),
    still = wd(7, 'Still') - 0.1,
    closer = wd(7, 'Closer'),
    hun = wd(7, 'hundredth'),
    r2 = wd(7, 'twenty', 2),
    tho = wd(7, 'thousandth'),
    r3 = wd(7, 'twenty', 3);
  // the gap (in metres) and the scale (px a metre), stage by stage; each zoom is ×10
  const G = [28, 2.44, 0.2404, 0.024004];
  const z1 = pr(t, L(7), d1 - 0.1, eio), // B slides in from 64 m
    s2 = pr(t, closer, closer + 0.5, eio),
    z2 = pr(t, closer + 0.5, closer + 1.1, eio),
    s3 = pr(t, tho - 0.9, tho - 0.4, eio),
    z3 = pr(t, tho - 0.4, tho + 0.2, eio);
  let px = 960 / 2.44,
    gap = mix(28, 2.44, z1);
  if (t > closer) {
    gap = mix(2.44, 0.2404, s2);
    px = (960 / 2.44) * Math.pow(10.15, z2);
  }
  if (t > tho - 0.9) {
    gap = mix(0.2404, 0.024004, s3);
    px = (960 / 0.2404) * Math.pow(10.015, z3);
  }
  const stage = t < closer + 0.5 ? 1 : t < tho - 0.4 ? 2 : 3;
  const shot = t > still && t < closer - 0.05 ? 1 : 0;
  const v = shot ? fly(t, [[still, 1150, 760, 1.36], [closer, 1180, 760, 1.42]]) : fly(t, [[L(7) - 0.4, 820, 860, 1.45], [LE(7) + 0.7, 1060, 860, 1.5]]);
  const bLab = ['4 s', '3.1 s', '3.01 s', '3.001 s'][stage];
  const dist = ['', '2.44 m', '0.2404 m', '0.024004 m'][stage],
    time = ['', '0.1 s', '0.01 s', '0.001 s'][stage],
    spd = ['', '24.4', '24.04', '24.004'][stage],
    show = [0, t > r1 - 0.1, t > r2 - 0.1, t > r3 - 0.1][stage],
    dShow = stage === 1 ? t > d1 - 0.1 : true;
  const zt = fade(t, closer + 0.5, closer + 2.6, 0.2) + fade(t, tho - 0.4, tho + 1.8, 0.2);
  return (
    <g>
      <Paint />
      {shot === 0 ? (
        <g>
          <MacroBack t={t} v={v} />
          <Macro t={t} px={px} gap={gap} bLabel={bLab} zoomTag={cl(zt)} />
          {gap * px > 320 && t > d1 - 0.6 &&
            (() => {
              const H = 150,
                k = H / 536,
                q = ((t - d1 + 0.6) / 1.3) % 1,
                nose = AX + 40 + q * (gap * px - 40),
                o = cl(Math.min(q * 6, (1 - q) * 6)) * pr(t, d1 - 0.6, d1 - 0.2);
              return (
                <g opacity={o * 0.9}>
                  <Laila t={t} pose="run" x={nose - 605 * k} y={768} h={H} lift={gallop(t, H) * 0.5} a={sn(t, 0.95) * 2} shadow={0.18} breathe={0} />
                </g>
              );
            })()}
          {stage >= 1 && (
            <Span x0={AX} x1={AX + gap * px} y={940} p={pr(t, (stage === 1 ? d1 : stage === 2 ? hun : tho) - 0.1, (stage === 1 ? d1 : stage === 2 ? hun : tho) + 0.5)} label={dShow ? dist : ''} s={50} up={false} />
          )}
          <Card x={1010} y={148} w={1120} h={190} p={popIn(t, tenth - 0.2)} c={ROSE}>
            <W x={0} y={-30} s={46} c={ROSE}>
              {`gap ${time}`}
            </W>
            <W x={0} y={54} s={stage === 3 ? 52 : 60} c={NAVY}>
              {dShow ? `${dist} ÷ ${time} = ${show ? spd + ' m/s' : '…'}` : `${bLab} - 3 s = ${time}`}
            </W>
          </Card>
        </g>
      ) : (
        <g>
          <Place id="road" v={v} d={1}>
            <Tape x0={X0} y={1010} px={PX} to={68} />
            <Laila t={t} pose="sit" x={1180} y={1000} h={460} open={0.85} look={-1} />
          </Place>
          <g transform={`translate(${pin(v, 820, 0)[0]} 330) scale(${popIn(t, still)}) rotate(-4)`}>
            <Readout x={0} y={0} w={480} h={150} s={84} unit="m/s">
              24.4
            </Readout>
            <W x={0} y={140} s={50} c={NAVY} edge="#fff" ew={0.3}>
              still an average
            </W>
          </g>
        </g>
      )}
    </g>
  );
};

/* ================= gallery: numbers in the frames, a gold line at 24 ================= */
const FR = [
  [555, 555, 210, 430],
  [1000, 592, 150, 300],
  [1312, 620, 108, 250],
  [1540, 635, 80, 210],
  [1707, 652, 56, 180],
]; // the painted frames: centre x, centre y, inner width, inner height
const LINE24 = 640;
const CW = [230, 200, 180, 170, 160], // card widths, nearest frame first
  OFF = [250, 150, 70, 22]; // how far a card sits from the line for 4, 0.4, 0.04, 0.004 away (not to scale)
const NumCard: React.FC<{x: number; y: number; w: number; txt: string; c: string; p: number}> = ({x, y, w, txt, c, p}) =>
  p <= 0.001 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2} y={-w * 0.3} width={w} height={w * 0.6} rx={w * 0.1} fill="#fff" stroke={c} strokeWidth={w * 0.04} />
      <W x={0} y={w * 0.13} s={w * (txt.length > 4 ? 0.24 : 0.36)} c={NAVY}>
        {txt}
      </W>
    </g>
  );
const Line24: React.FC<{t: number; x0: number; x1: number; y: number; on: number}> = ({t, x0, x1, y, on}) => (
  <g opacity={on}>
    <path d={`M${x0} ${y}H${x1}`} stroke="#ffd45a" strokeWidth={30} opacity={0.35 + 0.15 * sn(t, 0.8)} strokeLinecap="round" />
    <path d={`M${x0} ${y}H${x1}`} stroke="#f0a818" strokeWidth={9} strokeLinecap="round" />
    <path d={`M${x0} ${y}H${x1}`} stroke="#fff6c8" strokeWidth={3} strokeLinecap="round" />
  </g>
);

/* ================= 8  Twenty eight. Twenty four point four ... never stepping past it. ================= */
const S8: React.FC<T> = ({t}) => {
  const a = [wd(8, 'Twenty'), wd(8, 'Twenty', 2), wd(8, 'Twenty', 3)],
    cr = wd(8, 'creeping'),
    nev = wd(8, 'never');
  const v = fly(t, [[L(8) - 0.4, 640, 560, 1.35], [a[1], 900, 580, 1.4], [a[2], 1180, 600, 1.5], [cr + 0.6, 1360, 620, 1.55], [nev, 1100, 600, 1.2], [LE(8) + 0.7, 1060, 590, 1.16]]);
  const vals = ['28', '24.4', '24.04', '24.004'],
    stamps = ['4 s', '3.1 s', '3.01 s', '3.001 s'],
    when = [a[0], a[1], a[2], cr - 0.2];
  return (
    <g>
      <Paint />
      <Place id="gallery" v={v} d={1}>
        <Line24 t={t} x0={-100} x1={1800} y={LINE24} on={pr(t, L(8), L(8) + 0.6)} />
        {vals.map((s, i) => {
          const [x, fy, fw] = FR[i],
            cw = CW[i],
            p = popIn(t, when[i] - 0.05),
            y = LINE24 - OFF[i] - cw * 0.3;
          return (
            <g key={i}>
              {p > 0 && <path d={`M${x} ${y + cw * 0.3}V${LINE24}`} stroke={ROSE} strokeWidth={6} strokeDasharray="10 8" opacity={p} />}
              <Photo t={t} id={'g8' + i} x={x} y={fy + fw * 0.35} w={fw * 0.86} fs={Math.max(26, fw * 0.17)} stamp={i < 2 ? stamps[i] : undefined} pos={0.5 + [0.4, 0.04, 0.004, 0][i]} p={popIn(t, when[i] - 0.45)} />
              <NumCard x={x} y={y} w={cw} txt={s} c={ROSE} p={p} />
            </g>
          );
        })}
        <g transform={`translate(1790 ${LINE24})`}>
          <circle r={34} fill="#f0a818" stroke="#fff" strokeWidth={6} />
          <W x={0} y={13} s={34} c="#fff">
            24
          </W>
        </g>
      </Place>
      <Motes t={t} n={22} c="#fff6d0" o={0.5} r={4} />
      <Pop t={t} a={nev} x={960} y={930} s={76} c="#ffffff" edge={ROSE}>
        never below 24
      </Pop>
      <W x={1850} y={1040} s={32} c={NAVY} a="end" edge="#fff" ew={0.3}>
        heights not to scale
      </W>
    </g>
  );
};

/* ================= 9  But Laila has one last trick ... Laila is surrounded. ================= */
const S9: React.FC<T> = ({t}) => {
  const lk = wd(9, 'Look'),
    so = wd(9, 'So'),
    b1 = wd(9, 'twenty'),
    b2 = wd(9, 'twenty', 2),
    cl9 = wd(9, 'climb'),
    sur = wd(9, 'surrounded');
  const shot = at(t, [so - 0.1, wd(9, 'Laila', 2) - 0.2]);
  const v = shots(t, [
    [0, fly(t, [[L(9) - 0.4, 1200, 700, 1.3], [lk, 1260, 690, 1.42], [so, 1240, 680, 1.45]])],
    [so - 0.1, fly(t, [[so - 0.1, 1420, 600, 1.4], [b1, 1340, 620, 1.4], [b2, 1060, 610, 1.32], [cl9 + 0.4, 820, 600, 1.2]])],
    [wd(9, 'Laila', 2) - 0.2, fly(t, [[wd(9, 'Laila', 2) - 0.2, 960, 620, 1.1], [LE(9) + 0.8, 960, 640, 1.22]])],
  ]);
  const mirror = (c: any) => <g transform="translate(1920 0) scale(-1 1)">{c}</g>;
  const below = [
    ['23.6', b1, OFF[1], '2.9 s'],
    ['23.96', b2, OFF[2], '2.99 s'],
  ] as const;
  // mirrored frames: in the mirror the nearest frame is on the right
  const F = (i: number) => [1920 - FR[i][0], FR[i][1], FR[i][2], FR[i][3]];
  const pinch = pr(t, sur - 0.6, sur + 0.4, eio);
  return (
    <g>
      <Paint />
      {mirror(<Place id="gallery" v={{...v, cx: 1920 - v.cx}} d={1} />)}
      <Place id="gallery" v={v} d={1} op={0}>
        <Line24 t={t} x0={-100} x1={2020} y={LINE24} on={pr(t, so, so + 0.5)} />
        {shot === 1 &&
          below.map(([s, a, dn, st], i) => {
            const [x, fy, fw] = F(i),
              cw = CW[i],
              p = popIn(t, a - 0.05),
              y = LINE24 + dn + cw * 0.3;
            return (
              <g key={i}>
                {p > 0 && <path d={`M${x} ${y - cw * 0.3}V${LINE24}`} stroke={TEAL} strokeWidth={6} strokeDasharray="10 8" opacity={p} />}
                <Photo t={t} id={'g9' + i} x={x} y={fy - fw * 0.5} w={fw * 0.8} fs={Math.max(28, fw * 0.17)} stamp={st} pos={0.46 - i * 0.03} p={popIn(t, i ? a - 0.9 : so + 0.5)} />
                <NumCard x={x} y={y} w={cw} txt={s} c={TEAL} p={p} />
                {t > cl9 - 0.2 &&
                  [0, 1].map((j) => {
                    const q = ((t - cl9 + 0.2) * 0.9 + j * 0.5) % 1,
                      yy = mix(y - cw * 0.3 - 10, LINE24 + 14, q);
                    return <path key={j} d={`M${x - 22} ${yy + 14}L${x} ${yy - 6}L${x + 22} ${yy + 14}`} stroke={TEAL} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(q * Math.PI) * pr(t, cl9 - 0.2, cl9 + 0.2)} />;
                  })}
              </g>
            );
          })}
        {shot === 1 && <Meera t={t} id="meera_point" x={1640} y={1080} gh={820} flip mood={t > b2 ? 'sly' : 'calm'} lx={-0.6} ly={-0.3} />}
        {shot === 0 && <Laila t={t} pose="sit" x={1230} y={1020} h={470} flip={t > lk} open={fade(t, lk + 0.3, so, 0.3) * 0.8} look={-1} />}
        {shot === 2 && (
          <g>
            <Laila t={t} pose="lie" x={960} y={1040} h={300} squash={pinch * 0.6} open={0.6} look={Math.sin(t * 2.4)} />
            {[
              ['28', 1560, 330, ROSE],
              ['24.4', 1340, 450, ROSE],
              ['24.04', 1215, 540, ROSE],
              ['23.6', 330, 860, TEAL],
              ['23.96', 560, 740, TEAL],
            ].map(([s, x, y, c], i) => {
              const side = i < 3 ? 1 : -1, // above the line from the right, below it from the left
                X = mix((x as number) + side * 700, x as number, pinch * 0.6 + 0.4 * popIn(t, wd(9, 'Laila', 2) - 0.2 + i * 0.12));
              return (
                <g key={i}>
                  <path d={`M${X} ${(y as number) + (i < 3 ? 1 : -1) * 57}L${mix(X, 960, 0.85)} ${LINE24}`} stroke={c as string} strokeWidth={5} strokeDasharray="10 8" opacity={pinch} />
                  <NumCard x={X} y={y as number} w={190} txt={s as string} c={c as string} p={popIn(t, wd(9, 'Laila', 2) - 0.2 + i * 0.12)} />
                </g>
              );
            })}
            <g transform={`translate(960 ${LINE24}) scale(${popIn(t, sur)})`}>
              <Glow x={0} y={0} r={190} c="#ffd45a" o={0.9} />
              <circle r={70} fill="#f0a818" stroke="#fff" strokeWidth={8} />
              <W x={0} y={26} s={72} c="#fff">
                24
              </W>
            </g>
          </g>
        )}
      </Place>
      <Motes t={t} n={20} c="#fff6d0" o={0.5} r={4} />
      {shot === 0 && (
        <Pop t={t} a={lk} b={so - 0.1} x={pin(v, 1230, 0)[0]} y={240} s={90} c="#ffffff" edge={TEAL}>
          before?
        </Pop>
      )}
    </g>
  );
};

/* ================= 10  Photos after lead to the right hand limit ... Instantaneous speed. ================= */
const GX = (s: number) => 420 + (s - 2) * 600, // time of the second photo, 2 s to 4 s
  GY = (m: number) => 880 - (m - 20) * 75; // average speed, 20 to 28 m/s
const S10: React.FC<T> = ({t}) => {
  const rh = wd(10, 'right'),
    lh = wd(10, 'left'),
    agr = wd(10, 'agree'),
    lim = wd(10, 'limit', 3),
    tw = wd(10, 'Twenty'),
    gap = wd(10, 'gap'),
    ins = wd(10, 'Instantaneous');
  const v = fly(t, [[L(10) - 0.4, 1150, 560, 1.12], [rh + 0.5, 1150, 560, 1.18], [lh, 820, 600, 1.18], [agr, 1020, 580, 1.08], [gap - 0.5, 1020, 590, 1.12], [gap + 0.8, 1020, 560, 1.3], [ins, 1010, 565, 1.28], [LE(10) + 0.7, 1010, 565, 1.3]]);
  const R = [4, 3.1, 3.01, 3.001],
    Lf = [2, 2.9, 2.99, 2.999],
    avg = (s: number) => 4 * (3 + s); // average speed of 4 t² between 3 s and s
  const pr1 = pr(t, wd(10, 'Photos') - 0.1, rh + 0.4, lin),
    pl1 = pr(t, wd(10, 'Photos', 2) - 0.1, lh + 0.4, lin),
    full = pr(t, lim - 0.1, lim + 0.3, back);
  const Board = (
    <g>
      <rect x={300} y={140} width={1440} height={860} rx={40} fill="#fffaf0" opacity={0.62} stroke="#fff" strokeWidth={6} />
      {[20, 22, 24, 26, 28].map((m) => (
        <g key={m}>
          <path d={`M${GX(2)} ${GY(m)}H${GX(4)}`} stroke="#c9b48a" strokeWidth={2} opacity={0.6} />
          <W x={GX(2) - 20} y={GY(m) + 13} s={36} c={NAVY} a="end">
            {`${m}`}
          </W>
        </g>
      ))}
      {[2, 3, 4].map((s) => (
        <W key={s} x={GX(s)} y={GY(20) + 56} s={36} c={NAVY}>
          {`${s} s`}
        </W>
      ))}
      <path d={`M${GX(2)} ${GY(20)}H${GX(4) + 40}M${GX(2)} ${GY(20)}V${GY(28) - 40}`} stroke={NAVY} strokeWidth={7} strokeLinecap="round" />
      <W x={GX(4) + 10} y={GY(20) - 24} s={34} c={NAVY} a="end">
        second photo
      </W>
      <W x={GX(2) + 20} y={GY(28) - 40} s={34} c={NAVY} a="start">
        average speed (m/s)
      </W>
      <path d={`M${GX(3)} ${GY(20)}V${GY(24)}`} stroke={NAVY} strokeWidth={3} strokeDasharray="8 8" opacity={0.5} />
      <path d={`M${GX(2)} ${GY(24)}H${GX(3)}`} stroke={NAVY} strokeWidth={3} strokeDasharray="8 8" opacity={0.5} />
    </g>
  );
  const dot = (s: number, c: string, i: number, p: number) =>
    p > 0 ? <circle key={c + i} cx={GX(s)} cy={GY(avg(s))} r={16 * popIn(p, 0, 0.3)} fill={c} stroke="#fff" strokeWidth={5} /> : null;
  // the travelling dot slides along the line towards 3 s
  const along = (from: number, p: number) => mix(from, 3, 1 - Math.pow(1 - p, 3)) + (from > 3 ? 0.004 : -0.004) * (1 - p);
  const sR = along(4, pr1),
    sL = along(2, pl1);
  const cx = GX(3),
    cy = GY(24);
  return (
    <g>
      <Paint />
      <Place id="dawn" v={v} d={1}>
        {Board}
        <path d={`M${GX(2)} ${GY(avg(2))}L${GX(4)} ${GY(avg(4))}`} stroke="#fff" strokeWidth={4} opacity={0.6} strokeDasharray="4 10" />
        {R.map((s, i) => dot(s, ROSE, i, pr(t, wd(10, 'Photos') + i * 0.5, wd(10, 'Photos') + i * 0.5 + 0.1)))}
        {Lf.map((s, i) => dot(s, TEAL, i, pr(t, wd(10, 'Photos', 2) + i * 0.45, wd(10, 'Photos', 2) + i * 0.45 + 0.1)))}
        {t > wd(10, 'Photos') && t < lim && <path d={`M${GX(4)} ${GY(avg(4))}L${GX(sR)} ${GY(avg(sR))}`} stroke={ROSE} strokeWidth={10} strokeLinecap="round" />}
        {t > wd(10, 'Photos', 2) && t < lim && <path d={`M${GX(2)} ${GY(avg(2))}L${GX(sL)} ${GY(avg(sL))}`} stroke={TEAL} strokeWidth={10} strokeLinecap="round" />}
        {t > agr && t < ins - 0.2 && (() => {
          const h = (t > gap - 0.3 ? 0.5 * Math.exp(-1.7 * (t - gap + 0.3)) : 0.5 * Math.exp(-2.2 * Math.max(0, t - agr))) + 0.002,
            o = pr(t, agr, agr + 0.4) * (1 - pr(t, ins - 0.5, ins - 0.2));
          return (
            <g opacity={o}>
              <path d={`M${GX(3 - h)} ${GY(20) - 30}H${GX(3 + h)}`} stroke={NAVY} strokeWidth={6} />
              <path d={`M${GX(3 - h)} ${GY(20) - 46}v32M${GX(3 + h)} ${GY(20) - 46}v32`} stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
              <circle cx={GX(3 + h)} cy={GY(avg(3 + h))} r={15} fill={ROSE} stroke="#fff" strokeWidth={5} />
              <circle cx={GX(3 - h)} cy={GY(avg(3 - h))} r={15} fill={TEAL} stroke="#fff" strokeWidth={5} />
            </g>
          );
        })()}
        {t > ins - 0.2 ? (
          <Laila t={t} pose="run" x={cx + 30} y={cy + 52} h={118 * popIn(t, ins - 0.2)} shadow={0} lift={Math.abs(Math.sin(t * 6)) * 10} breathe={0} />
        ) : (
          <g>
            <Glow x={cx} y={cy} r={70} c="#ffd45a" o={full} />
            <circle cx={cx} cy={cy} r={22} fill={full > 0 ? '#f0a818' : '#fffaf0'} stroke={NAVY} strokeWidth={6} />
          </g>
        )}
      </Place>
      {(() => {
        const [rx, ry] = pin(v, GX(3.55), GY(avg(3.55)) - 130),
          [qx, qy] = pin(v, 640, 560),
          [mx, my] = pin(v, cx, cy);
        return (
          <g>
            <Pop t={t} a={rh} b={gap - 0.6} x={rx} y={ry} s={54} c={ROSE} edge="#fff">
              right hand limit
            </Pop>
            <Pop t={t} a={lh} b={gap - 0.6} x={qx} y={qy} s={54} c={TEAL} edge="#fff">
              left hand limit
            </Pop>
            <Pop t={t} a={lim} b={ins - 0.3} x={mx} y={my - 110} s={66} c={NAVY} edge="#fff">
              {t > tw ? 'limit = 24' : 'limit'}
            </Pop>
            <g transform={`translate(${mx} ${my + 150}) scale(${popIn(t, ins)})`}>
              <rect x={-430} y={-50} width={860} height={100} rx={50} fill={NAVY} stroke="#fff" strokeWidth={6} />
              <W x={0} y={18} s={50} c={GOLDC}>
                instantaneous speed: 24 m/s
              </W>
            </g>
          </g>
        );
      })()}
    </g>
  );
};

/* ================= 11  But notice what never happens ... where the averages are heading. ================= */
const S11: React.FC<T> = ({t}) => {
  const zero = wd(11, 'zero'),
    z2 = wd(11, 'Zero'),
    noth = wd(11, 'nothing'),
    zen = wd(11, 'Zeno'),
    wr = wd(11, 'wrong'),
    lv = wd(11, 'lives'),
    hd = wd(11, 'heading');
  const shot = at(t, [zen - 0.2]);
  const v = shots(t, [
    [0, knock(fly(t, [[L(11) - 0.4, 900, 860, 1.45], [noth, 960, 860, 1.5]]), t, noth, 18)],
    [zen - 0.2, fly(t, [[zen - 0.2, 900, 560, 1.32], [wr, 1000, 560, 1.38], [lv, 1060, 560, 1.25], [LE(11) + 0.7, 1400, 520, 1.2]])],
  ]);
  const close = kf(t, [[L(11) - 0.2, 0], [wd(11, 'gap'), 0.55], [zero, 1]], eio);
  const px = 960 / 0.024004;
  const fly2 = pr(t, hd - 0.2, LE(11) + 0.6, ei);
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <g>
          <MacroBack t={t} v={v} />
          <Macro t={t} px={px} gap={mix(0.024004, 0, close)} bLabel={close < 1 ? '3.001 s' : '3 s'} />
          <Card x={1010} y={148} w={1000} h={190} p={popIn(t, z2 - 0.2) * (t < noth ? 1 : 0)} c={ROSE}>
            <W x={0} y={-28} s={46} c={ROSE}>
              gap 0 s
            </W>
            <W x={0} y={56} s={68} c={NAVY}>
              {`0 m ÷ 0 s = ${['?', '??', '!?'][Math.floor(t * 4) % 3]}`}
            </W>
          </Card>
          <Confetti t={t} a={noth} x={1010} y={170} n={70} v={1300} life={2} />
          <Cross t={t} a={noth} x={1010} y={170} s={70} />
        </g>
      )}
      {shot === 1 && (
        <g>
          <Place id="greek" v={v} d={1}>
            <ellipse cx={1020 + fly2 * 900} cy={930} rx={240} ry={18} fill="#8a6a3a" opacity={0.22 * (1 - fly2)} />
            {t > lv && (
              <path d={`M1280 600Q1700 ${560 - 60 * pr(t, lv, hd)} 2200 600`} stroke="#fff" strokeWidth={10} strokeDasharray="26 18" fill="none" strokeLinecap="round" opacity={pr(t, lv, lv + 0.4) * (1 - fly2)} />
            )}
            {t > lv && [0, 1, 2].map((i) => {
              const q = pr(t, lv + i * 0.25, hd, eo);
              return <circle key={i} cx={1290 + q * (260 + i * 160)} cy={600 - Math.sin(q * Math.PI) * 30} r={14} fill={[ROSE, GOLDC, TEAL][i]} stroke="#fff" strokeWidth={4} opacity={1 - fly2} />;
            })}
            <ZArrow x={1020 + fly2 * 1300} y={600 - fly2 * 60} s={1.05} a={-2 - fly2 * 4} />
            <Books x={810} y={950} s={0.8} n={2} />
            <Laila t={t} pose="lie" x={470} y={958} h={280} flip open={fade(t, zen, 1e9, 0.4) * (t > hd ? 1 : 0.72)} look={t > hd ? 1 : 0.5} />
            {fly2 > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${700 + fly2 * 1300 - i * 30} ${590 + i * 14}h${-120 - i * 40}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7 * (1 - fly2)} />)}
          </Place>
          <Finder t={t} x={pin(v, 1020, 600)[0]} y={pin(v, 1020, 600)[1]} w={760 * v.z} h={260 * v.z} p={fade(t, zen - 0.1, lv - 0.2, 0.3)} stamp="1 instant" />
          <Cross t={t} a={wr} b={lv - 0.2} x={pin(v, 1020, 380)[0]} y={pin(v, 1020, 380)[1]} s={60} />
          <Pop t={t} a={hd - 0.1} x={pin(v, 1500, 0)[0]} y={300} s={86} c={GOLDC} edge={NAVY}>
            heading
          </Pop>
        </g>
      )}
    </g>
  );
};

/* ================= 12  And Laila's distance follows a rule ... eight threes are twenty four. ================= */
const S12: React.FC<T> = ({t}) => {
  const ds = wd(12, 'distance'),
    f4 = wd(12, 'Four'),
    tt1 = wd(12, 'times'),
    tt2 = wd(12, 'times', 2),
    sp = wd(12, 'speed'),
    e8 = wd(12, 'Eight'),
    der = wd(12, 'derivative'),
    th = wd(12, 'three'),
    e3 = wd(12, 'eight', 2), // "eight threes" (the first "Eight" is the rule)
    tw = wd(12, 'twenty');
  const shot = at(t, [th - 0.3]);
  const v = shots(t, [
    [0, fly(t, [[L(12) - 0.4, 900, 440, 1.22], [sp, 930, 460, 1.26], [der, 920, 470, 1.2]])],
    [th - 0.3, fly(t, [[th - 0.3, 1020, 800, 1.4], [LE(12) + 0.7, 1060, 790, 1.48]])],
  ]);
  const term = (a: number) => popIn(t, a - 0.1);
  const Term: React.FC<{x: number; a: number; c?: string; children: string}> = ({x, a, c = NAVY, children}) => {
    const p = term(a);
    return p > 0 ? (
      <g transform={`translate(${x} 0) scale(${p})`}>
        <W x={0} y={0} s={64} c={c} a="middle">
          {children}
        </W>
      </g>
    ) : null;
  };
  return (
    <g>
      <Paint />
      <Place id="studio" v={v} d={1}>
        <g transform="translate(760 290)">
          <rect x={-300} y={-70} width={1120} height={420} rx={26} fill="#fffdf6" opacity={0.9} stroke={INK} strokeWidth={4} />
          <g transform="translate(130 20)">
            <Term x={-140} a={ds} c={SAFFRON}>
              distance
            </Term>
            <Term x={60} a={ds + 0.3}>=</Term>
            <Term x={150} a={f4}>4</Term>
            <Term x={230} a={tt1}>×</Term>
            <Term x={300} a={wd(12, 'time')}>t</Term>
            <Term x={370} a={tt2}>×</Term>
            <Term x={440} a={wd(12, 'time', 2)}>t</Term>
          </g>
          {t > sp - 0.2 && (
            <g transform={`translate(280 105) scale(${popIn(t, sp - 0.2)})`}>
              <path d="M0 -30V40" stroke={ROSE} strokeWidth={12} strokeLinecap="round" />
              <path d="M-26 22L0 56L26 22Z" fill={ROSE} stroke={ROSE} strokeWidth={6} strokeLinejoin="round" />
            </g>
          )}
          <g transform="translate(130 230)">
            <Term x={-140} a={sp} c={ROSE}>
              speed
            </Term>
            <Term x={60} a={sp + 0.3}>=</Term>
            <Term x={150} a={e8}>8</Term>
            <Term x={230} a={wd(12, 'times', 3)}>×</Term>
            <Term x={300} a={wd(12, 'time', 3)}>t</Term>
          </g>
          {t > der - 0.2 && (
            <g transform={`translate(640 232) scale(${0.72 * popIn(t, der - 0.1)}) rotate(-4)`}>
              <rect x={-220} y={-56} width={440} height={112} rx={56} fill={NAVY} stroke="#fff" strokeWidth={6} />
              <W x={0} y={20} s={56} c={GOLDC}>
                derivative
              </W>
            </g>
          )}
          <W x={-270} y={325} s={32} c={NAVY} a="start">
            t in seconds, distance in metres · a simplified model
          </W>
        </g>
        <Meera t={t} id="meera_point" x={400} y={1110} gh={820} mood={t > der ? 'happy' : 'calm'} lx={0.8} ly={-0.4} />
        {shot === 1 &&
          [0, 1, 2].map((g) =>
            [...Array(8)].map((_, i) => {
              const a = e3 + g * 0.4 + i * 0.04;
              const x = 760 + g * 330 + (i % 4) * 62,
                y = 770 + Math.floor(i / 4) * 52;
              return t > a ? <Paw key={g * 8 + i} x={x} y={y} s={0.85 * popIn(t, a, 0.2)} c={[SAFFRON, ROSE, TEAL][g]} a={-8 + i * 3} /> : null;
            }),
          )}
      </Place>
      {shot === 1 && (
        <g>
          {[0, 1, 2].map((g) => {
            const [x] = pin(v, 853 + g * 330, 0);
            return (
              <g key={g} transform={`translate(${x} ${pin(v, 0, 700)[1]}) scale(${popIn(t, e3 + g * 0.4 + 0.35)})`}>
                <circle r={48} fill={[SAFFRON, ROSE, TEAL][g]} stroke="#fff" strokeWidth={6} />
                <W x={0} y={18} s={50} c="#fff">
                  {`${(g + 1) * 8}`}
                </W>
              </g>
            );
          })}
          <Readout x={pin(v, 1110, 0)[0]} y={pin(v, 0, 940)[1]} w={760} h={150} s={84} p={popIn(t, th - 0.2)} unit="m/s" c={t > tw ? '#7dffb0' : GOLDC}>
            {t > tw ? '8 × 3 = 24' : '8 × 3'}
          </Readout>
        </g>
      )}
    </g>
  );
};

/* ================= 13  Twenty four metres a second ... she offers to pay in sun hats. ================= */
const S13: React.FC<T> = ({t}) => {
  const tm = wd(13, 'Times'),
    e86 = wd(13, 'eighty'),
    tk = wd(13, 'ticket'),
    lk = wd(13, 'looks'),
    of = wd(13, 'offers'),
    hats = wd(13, 'hats');
  const shot = at(t, [tk - 0.3, lk - 0.2]);
  const v = shots(t, [
    [0, fly(t, [[L(13) - 0.4, 960, 560, 1.15], [e86, 960, 560, 1.22]])],
    [tk - 0.3, fly(t, [[tk - 0.3, 760, 600, 1.3], [lk - 0.2, 780, 600, 1.36]])],
    [lk - 0.2, fly(t, [[lk - 0.2, 1080, 670, 1.18], [of - 0.3, 1060, 660, 1.24], [of + 0.4, 1000, 640, 1.22], [LE(13) + 0.7, 980, 650, 1.26]])],
  ]);
  const spin = kf(t, [[tm, 0], [e86, 360 * 2 + 120], [e86 + 0.6, 360 * 2 + 104]], eio);
  const push = pr(t, of, hats + 0.3, eo);
  const [ox, oy] = meeraAt('meera_open', 560, 1010, 780, HAND.openR[0], HAND.openR[1]);
  return (
    <g>
      <Paint />
      <Place id="lodge" v={v} d={1}>
        {shot === 0 && (
          <g>
            <Readout x={520} y={560} w={420} h={150} s={84} unit="m/s" p={popIn(t, L(13))}>
              24
            </Readout>
            <Dial t={t} x={960} y={560} r={150} spin={spin} p={popIn(t, tm - 0.2)} />
            <g transform={`translate(960 780) scale(${popIn(t, tm)})`}>
              <W x={0} y={0} s={64} c={NAVY} edge="#fff" ew={0.3}>
                × 3.6
              </W>
            </g>
            <Readout x={1450} y={560} w={520} h={150} s={84} unit="km/h" p={popIn(t, e86)} c="#7dffb0">
              86.4
            </Readout>
            <Laila t={t} pose="sit" x={1580} y={1010} h={330} open={t > e86 ? 1 : 0.7} look={t > e86 ? -0.2 : -1} />
          </g>
        )}
        {shot >= 1 && <Meera t={t} id="meera_open" x={560} y={1010} gh={780} mood={shot === 2 ? 'sly' : 'happy'} lx={0.6} />}
        {shot === 1 && <Ticket t={t} x={1010} y={470} s={0.95} a={-5 + sn(t, 2) * 2} gold={pr(t, tk, tk + 0.6)} />}
        {shot === 2 && (
          <g>
            <Laila t={t} pose="sit" x={1400} y={1010} h={460} open={fade(t, lk, of, 0.6) * 0.9} look={-1} />
            {(() => {
              const g = pr(t, of - 0.2, of + 0.6, eio);
              return <Ticket t={t} x={mix(1010, ox + 30, g)} y={mix(470 + sn(t, 2) * 6, oy - 76, g)} s={mix(0.95, 0.6, g)} a={mix(-5, -6, g)} gold={mix(1, 0.4, g)} />;
            })()}
            {[0, 1, 2].map((i) => (
              <SunHat key={i} x={mix(1180, 900, push)} y={1000 - i * 34} s={0.62} a={sn(t, 1.4, i * 0.3) * 2 * (1 - push)} />
            ))}
          </g>
        )}
      </Place>
      <Motes t={t} n={22} c="#fff2c8" o={0.5} r={4} />
      {shot === 1 && (
        <Pop t={t} a={wd(13, 'right')} x={pin(v, 1010, 0)[0]} y={640} s={96} c={GOLDC} edge={NAVY}>
          RIGHT
        </Pop>
      )}
      {shot === 2 && (
        <Pop t={t} a={hats} x={pin(v, 1130, 0)[0]} y={pin(v, 0, 400)[1]} s={72} c="#ffffff" edge={ROSE}>
          3 sun hats?
        </Pop>
      )}
    </g>
  );
};

/* ================= 14  The lodge has framed the photo ... Perfectly still. Eighty six kilometres an hour. ================= */
const S14: React.FC<T> = ({t}) => {
  const fr = wd(14, 'framed'),
    un = wd(14, 'Under'),
    pf = wd(14, 'Perfectly'),
    e86 = wd(14, 'Eighty'),
    end = LE(14);
  const v = fly(t, [[L(14) - 0.4, 960, 560, 1.08], [fr, 960, 520, 1.15], [un, 965, 560, 1.22], [e86 + 0.4, 965, 575, 1.24], [end + 1.2, 1060, 590, 1.08], [end + 6.5, 1080, 600, 1.04]]);
  const W0 = 600,
    H0 = 372;
  const rec = end + 1.6;
  return (
    <g>
      <Paint />
      <Place id="hall" v={v} d={1}>
        <g transform={`translate(0 ${-(1 - pr(t, fr - 0.2, fr + 0.5, back)) * 40})`} opacity={pr(t, fr - 0.3, fr + 0.1)}>
          <Gilt x={965} y={420} w={W0} h={H0} />
          <clipPath id="frame14">
            <rect x={965 - W0 / 2} y={420 - H0 / 2} width={W0} height={H0} />
          </clipPath>
          <g clipPath="url(#frame14)">
            <g transform={`translate(${965 - W0 / 2} ${420 - H0 / 2})`}>
              <Pic0 w={W0} h={H0} />
            </g>
          </g>
        </g>
        <Plate x={965} y={720} w={520} h={130} p={popIn(t, un - 0.1)}>
          {t > pf && (
            <W x={0} y={-8} s={42} c="#3a2400" o={pr(t, pf, pf + 0.3)}>
              Perfectly still
            </W>
          )}
          {t > e86 && (
            <W x={0} y={44} s={40} c="#3a2400" o={pr(t, e86, e86 + 0.3)}>
              86 km/h
            </W>
          )}
        </Plate>
        <Laila t={t} pose="lie" x={1300} y={1008} h={240} open={fade(t, e86 + 0.6, 1e9, 0.6)} look={-0.9} />
        <SunHat x={1560} y={1004} s={0.5} a={-6} />
      </Place>
      <Rays x={2050} y={180} n={9} r={2300} c="#fff3c8" o={0.2} a={190 + sn(t, 9) * 3} />
      <Motes t={t} n={34} c="#fff4cc" o={0.6} r={4} vx={-8} vy={-6} />
      {t > rec && (
        <g transform={`translate(${mix(2300, 1540, pr(t, rec, rec + 0.8, eo))} 470)`}>
          <rect x={-320} y={-250} width={640} height={500} rx={30} fill="#fffaf0" opacity={0.95} stroke={INK} strokeWidth={5} />
          <rect x={-320} y={-250} width={640} height={86} rx={30} fill={GOLDC} />
          <rect x={-320} y={-194} width={640} height={30} fill={GOLDC} />
          <W x={0} y={-192} s={44} c="#3a2400">
            REMEMBER
          </W>
          {['Average = distance ÷ time', 'Shrink the gap both ways', 'Left = right: the limit', 'Derivative: speed rule'].map((r, i) => (
            <g key={i} opacity={pr(t, rec + 0.6 + i * 0.4, rec + 1 + i * 0.4)}>
              <circle cx={-272} cy={-96 + i * 92} r={24} fill={GOLDC} />
              <W x={-272} y={-84 + i * 92} s={30} c="#3a2400">
                {`${i + 1}`}
              </W>
              <W x={-236} y={-83 + i * 92} s={36} c={NAVY} a="start">
                {r}
              </W>
            </g>
          ))}
        </g>
      )}
    </g>
  );
};
/** the framed photo: the road at the moment of the ticket, Laila in mid-air */
const Pic0: React.FC<{w: number; h: number}> = ({w, h}) => {
  const s = w / 1200;
  return (
    <g>
      <PlaceStill s={s} />
      <Laila t={0} pose="run" x={w * 0.52} y={h * 0.86} h={h * 0.4} lift={h * 0.08} shadow={0.25} breathe={0} />
    </g>
  );
};
const PlaceStill: React.FC<{s: number}> = ({s}) => <Pic id="road" x={(-96 - 250) * s} y={(-54 - 300) * s} w={2112 * s} />;

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffe9b8', 960, 540]},
  {C: S2, from: [SAFFRON, 960, 540]},
  {C: S3, k: 'zoom'},
  {C: S4, from: ['#ffffff', 960, 540]},
  {C: S5, from: ['#ffe9b8', 960, 540]},
  {C: S6, from: [SAFFRON, 960, 540]},
  {C: S7, k: 'zoom'},
  {C: S8, from: [ROSE, 960, 540]},
  {C: S9, k: 'dis'},
  {C: S10, from: ['#ffd8a8', 960, 540]},
  {C: S11, k: 'zoom'},
  {C: S12, from: ['#ffffff', 960, 540]},
  {C: S13, from: [SAFFRON, 960, 540]},
  {C: S14, k: 'dis'},
];
