// "Why Does Your Kidney Throw Everything Out First?"  One scene per line of script.txt.
import React from 'react';
import {Arrow, Confetti, Cross, GOLD, Glow, L, LE, Layer, Motes, Pic, Point, Poof, Pop, Rays, Recap, Shimmer, Spark, Sparks, Tag, Txt, back, cl, ei, eio, eo, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Acid, BackView, Bean, Boat, Bottle, Brain, BRASS, Bubble, CREEK, Can, Cell, Clock, Clutter, Cup, DEEP, DUCTX, Dew, Envelope, FH, FW, Facade, Flood, Foam, Folk, Garden, Hatch, INKY, Jug, KID, KINDS, KP, Kettle, Kidney, Laddu, NEP, NQ, Nephron, Note, PALE, Paint, Porter, Protein, RED, RIVER, Ride, Salon, Salt, Seq, Sheet, Sock, Spoon, Stuff, Sugar, TEA, Tank, Tick, Tumbler, Tunnel, Uncle, Urea, Vessel, WATER, Wheel, World, cam, doorAt, kfl, lin, popIn, ribbon, track, type Feel, type Kind} from './cast';

type T = {t: number};
const deg = (r: number) => (r * 180) / Math.PI;

/* ---- the wave out of the gate, seen from the front (positions of the painting facade) ---- */
type Toss = {at: number; dx: number; big?: number; dur?: number; draw: (s: number, a: number) => any; spin?: number};
const Spill: React.FC<{t: number; a: number; end?: number; items?: Toss[]}> = ({t, a, end = 1e9, items = []}) => {
  const p = pr(t, a, a + 1, eo),
    q = 1 - pr(t, end, end + 0.8, eio),
    y = mix(560, 1010, p),
    side = (Y: number) => (Y < 775 ? 128 : mix(132, 262, cl((Y - 775) / 185))) * mix(0.4, 1, q);
  if (t < a) return null;
  const rows = [775, 806, 838, 870, 902, 934].filter((r) => r < y);
  const pts = [610, 700, 775, 838, 902, 960, 1010].filter((r) => r <= y + 1);
  return (
    <g>
      <g opacity={q}>
        <path d={`M${960 - side(560)} 560L${[...pts, y].map((r) => `${960 - side(r)} ${r}`).join('L')}L${[...pts, y].reverse().map((r) => `${960 + side(r)} ${r}`).join('L')}L${960 + side(560)} 560Q960 ${520 + 12 * sn(t, 0.8)} ${960 - side(560)} 560Z`} fill="url(#gWave)" />
        {[...Array(16)].map((_, i) => {
          const u = (t * 1.3 + rnd(i * 3)) % 1,
            Y = mix(570, y, u),
            X = 960 + (rnd(i * 7) - 0.5) * 1.7 * side(Y);
          return <path key={i} d={`M${X} ${Y}v${40 + 40 * u}`} stroke="#fff" strokeWidth={5 + 5 * u} strokeLinecap="round" opacity={0.6} />;
        })}
        {rows.map((r, k) =>
          [...Array(5)].map((_, i) => {
            const w = side(r) * (0.26 + 0.2 * rnd(i + k * 3)),
              x = 960 + (((i + 0.5) / 5 - 0.5) * 2 + 0.1 * sn(t, 0.9, rnd(i + k * 7))) * side(r) * 0.9;
            return <path key={k + '_' + i} d={`M${x - w / 2} ${r + 3 * sn(t, 0.5, i * 0.3)}q${w / 4} -9 ${w / 2} 0t${w / 2} 0`} stroke="#fff" strokeWidth={8 + k} fill="none" strokeLinecap="round" opacity={0.9} />;
          }),
        )}
        {[...Array(26)].map((_, i) => {
          const u = i / 25,
            X = 960 + (u - 0.5) * 2.15 * side(y);
          return <circle key={i} cx={X} cy={y + 14 * Math.sin(u * Math.PI) + 8 * sn(t, 0.5, rnd(i))} r={18 + 16 * rnd(i * 5)} fill="#fff" />;
        })}
        {[...Array(18)].map((_, i) => {
          const u = (t * 1.1 + rnd(i * 5)) % 1,
            d = i % 2 ? 1 : -1;
          return <circle key={i} cx={960 + d * (130 + u * 190 * rnd(i * 2))} cy={mix(690, 960, rnd(i)) - 260 * u * (1 - u) + 60 * u} r={11 * (1 - u) + 2} fill="#dff6ff" stroke="#6fbfe6" strokeWidth={2} />;
        })}
      </g>
      {items.map((o, i) => {
        const u = (t - o.at) / (o.dur ?? 1.7);
        if (u < 0 || u > 1) return null;
        const s = 0.22 + (o.big ?? 2) * u ** 1.7,
          x = 960 + o.dx * u ** 1.35,
          Y = 640 - 210 * Math.sin(Math.min(1, u * 1.25) * Math.PI) + 640 * u * u;
        return (
          <g key={i} transform={`translate(${x} ${Y})`}>
            {o.draw(s, (o.spin ?? 200) * (t - o.at))}
          </g>
        );
      })}
    </g>
  );
};
const thing = (k: Kind, n = 0) => (s: number, a: number) => <Stuff k={k} x={0} y={0} s={s} a={a} n={n} />;
/** what floats on the garden stream: the things of the house, and always the grey sock */
const drift = (t: number, laddu = true) => (i: number, x: number, y: number, s: number, r: number) =>
  i === 3 ? <Sock t={t} x={x} y={y} s={s * 0.9} a={-80 + r} feel="go" wave /> : i === 7 && laddu ? <Laddu t={t} x={x} y={y - 12 * s} s={s} /> : <Stuff k={KINDS[(i * 5) % KINDS.length]} x={x} y={y} s={s * 0.95} a={r + i * 40} n={i} />;

/* 0  The new butler has just washed the whole house into the garden ... Who hired this man? */
const S0: React.FC<T> = ({t}) => {
  const g = wd(0, 'garden') - 0.3,
    he = wd(0, 'He') - 0.1,
    who = wd(0, 'Who') - 0.12,
    X = kfl(t, [[0, -240], [0.5, -40], [3.7, 1650]]),
    v0 = cam(t, [[0, 520, 720, 1.5], [1.6, 600, 740, 1.52], [3.6, 830, 740, 1.42]]),
    lad = wd(0, 'laddu');
  const v1 = knock(cam(t, [[g, 960, 640, 1.5], [g + 1, 960, 610, 1.12], [lad - 0.4, 960, 620, 1.1], [lad + 0.8, 960, 640, 1.16]]), t, g + 0.1, 14);
  const v2 = cam(t, [[he, 760, 560, 1.12], [who, 560, 640, 1.3]]);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s0"
        shots={[
          {
            a: 0,
            C: () => (
              <Salon t={t} v={v0} m={412} behind={<Clutter t={t} gone={(x) => (X - x + 60) / 900} />}>
                <Flood t={t} x={X} y={1090} h={mix(430, 520, pr(t, 0.4, 2))} />
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <Stuff key={i} k={KINDS[i * 2]} x={X - 160 - i * 170} y={730 + 60 * rnd(i) + 26 * sn(t, 0.9, i * 0.3)} s={0.95} a={t * 90 + i * 60} n={i} />
                ))}
              </Salon>
            ),
          },
          {
            a: g,
            k: 'push',
            C: () => (
              <Facade t={t} v={v1}>
                <Spill
                  t={t}
                  a={g + 0.05}
                  items={[
                    {at: g + 0.4, dx: -500, draw: thing('umbrella', 2)},
                    {at: g + 0.6, dx: 420, draw: thing('lamp', 3)},
                    {at: wd(0, 'Cushions') - 0.15, dx: -300, big: 3, draw: thing('cushion', 1)},
                    {at: wd(0, 'Cushions') + 0.1, dx: 470, big: 2.6, draw: thing('cushion', 4)},
                    {at: wd(0, 'Cushions') + 0.35, dx: -640, big: 2.2, draw: thing('cushion', 6)},
                    {at: wd(0, 'keys') - 0.15, dx: 250, big: 2.4, draw: thing('key')},
                    {at: wd(0, 'keys') + 0.05, dx: 560, big: 2, draw: thing('key')},
                    {at: wd(0, 'rubbish') - 0.1, dx: -420, big: 2.4, draw: thing('banana')},
                    {at: wd(0, 'rubbish') + 0.1, dx: 330, big: 2.2, draw: thing('paper')},
                    {at: wd(0, 'rubbish') + 0.3, dx: -120, big: 2, draw: thing('tin', 3)},
                    {at: wd(0, 'birthday') + 0.05, dx: 30, big: 7, dur: 1.55, spin: 0, draw: (s) => <Laddu t={t} x={0} y={-60 * s * 0.4} s={s} look={0} a={3 * sn(t, 1.2)} />},
                  ]}
                />
              </Facade>
            ),
          },
          {
            a: he,
            k: 'iris',
            x: 960,
            y: 700,
            C: () => (
              <World id="garden" v={v2}>
                <Shimmer t={t} x0={900} x1={1420} y0={112} y1={200} o={0.5} n={26} c="#fff" />
                <Ride t={t} k={RIVER} n={17} v={0.03} s={0.95} b={0.93} draw={drift(t)} />
                <Folk t={t} id="proud" x={330} y={1030} k={0.5} look={t > wd(0, 'pleased') - 0.2 ? 'proud' : 'happy'} a={0.7 * sn(t, 2.4)} />
                {t > wd(0, 'pleased') && <Spark x={430} y={520} r={34 * Math.sin(cl((t - wd(0, 'pleased')) / 0.6) * Math.PI)} />}
              </World>
            ),
          },
          {
            a: who,
            k: 'cut',
            C: () => (
              <Salon t={t} v={knock(cam(t, [[who, 960, 560, 1.12], [who + 0.5, 960, 470, 1.5], [L(1), 960, 460, 1.56]]), t, who, 18)} m={414}>
                <Drips t={t} />
                <Folk t={t} id="shock" x={960} y={1130} k={0.68} look="shock" ly={-0.05} />
              </Salon>
            ),
          },
        ]}
      />
    </g>
  );
};
/** water still dripping from the empty room */
const Drips: React.FC<T> = ({t}) => (
  <g>
    {[...Array(12)].map((_, i) => {
      const p = (t * 0.9 + rnd(i * 3)) % 1,
        x = [90, 180, 330, 430, 545, 600, 660, 700, 830, 900, 980, 1810][i];
      return (
        <g key={i}>
          <path transform={`translate(${x} ${mix(330, 960, p * p)})`} d="M0 -14Q11 2 0 10Q-11 2 0 -14Z" fill={WATER} opacity={0.9} />
          <ellipse cx={x} cy={966} rx={50 * p} ry={9 * p} fill="none" stroke="#7fcdf0" strokeWidth={4} opacity={1 - p} />
        </g>
      );
    })}
  </g>
);

/* 1  Naina did. Aunt Lata arrives at seven ... By lunchtime, she had cleaned one drawer. */
const PILE = [...Array(120)].map((_, i) => {
  const row = Math.floor(Math.sqrt(rnd(i * 2.3)) * 9), // more at the bottom
    w = 90 + row * 58;
  return {k: KINDS[(i * 5) % KINDS.length], x: 1010 + (rnd(i * 5.7) - 0.5) * 2 * w, y: 330 + row * 78 + rnd(i * 1.9) * 40, a: (rnd(i * 3.1) - 0.5) * 120, s: 0.95 + 0.35 * rnd(i * 8.8), n: i};
}).sort((a, b) => a.y - b.y);
const Chest: React.FC<{t: number; x: number; y: number; open: number}> = ({t, x, y, open}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cy={2} rx={210} ry={18} fill="#3a2040" opacity={0.22} />
    <path d="M-170 0l12 -30h40l-8 30zM170 0l-12 -30h-40l8 30z" fill="#a86f3a" stroke={INKY} strokeWidth={5} />
    <rect x={-190} y={-430} width={380} height={404} rx={12} fill="#c98a4e" stroke={INKY} strokeWidth={6} />
    <rect x={-204} y={-452} width={408} height={32} rx={10} fill="#e0a868" stroke={INKY} strokeWidth={6} />
    {[0, 1, 2].map((i) => {
      const o = i === 1 ? open : 0;
      return (
        <g key={i} transform={`translate(0 ${-405 + i * 126})`}>
          {o > 0 && (
            <>
              <path d={`M-166 4H166L${166 + 26 * o} ${46 * o}H${-166 - 26 * o}Z`} fill="#fffdf2" stroke={INKY} strokeWidth={5} />
              <Glow x={0} y={20 * o} r={330 * o} c="#ffe9a0" o={0.8} />
            </>
          )}
          <g transform={`translate(0 ${46 * o}) scale(${1 + 0.157 * o})`}>
            <rect x={-166} y={0} width={332} height={112} rx={8} fill="#dba067" stroke={INKY} strokeWidth={5} />
            <rect x={-146} y={16} width={292} height={80} rx={6} fill="none" stroke="#b87a40" strokeWidth={5} />
            <circle cx={0} cy={56} r={14} fill="url(#gBrass)" stroke={INKY} strokeWidth={4} />
          </g>
        </g>
      );
    })}
  </g>
);
const Clip: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill="none" strokeLinecap="round">
    {[[INKY, 13], ['#8fb8d8', 6]].map(([c, w]) => (
      <path key={c} d="M-9 -20V26Q-9 40 5 40Q19 40 19 26V-32Q19 -50 0 -50Q-21 -50 -21 -32V22" stroke={c as string} strokeWidth={w as number} />
    ))}
  </g>
);
const S1: React.FC<T> = ({t}) => {
  const aunt = wd(1, 'Aunt') - 0.15,
    seven = wd(1, 'seven'),
    na = wd(1, 'Naina', 2) - 0.15,
    by = wd(1, 'By'),
    dr = wd(1, 'drawer'),
    m = t < seven - 0.05 ? 240 + (t - aunt) * 6 : 420,
    tr = t > seven ? 1.6 * Math.sin(t * 60) * cl(1.2 - (t - seven)) : 0,
    ev = wd(1, 'everything');
  const v1 = cam(t, [[aunt, 1297, 330, 1.25], [seven, 1297, 250, 2], [wd(1, 'Aunt', 2) - 0.2, 1297, 250, 2.05], [wd(1, 'notices'), 640, 250, 2.1], [na, 620, 250, 2.25]]);
  const v2 = cam(t, [[na, 520, 660, 1.42], [wd(1, 'herself'), 860, 600, 1.34], [by + 0.2, 1000, 620, 1.34], [dr - 0.5, 1590, 730, 1.62], [L(2) + 0.4, 1600, 740, 1.72]]);
  const p = pr(t, dr - 0.25, dr + 0.35, back);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s1"
        shots={[
          {
            a: 0,
            C: () => (
              <Salon t={t} v={cam(t, [[L(1) - 0.4, 900, 520, 1.16], [aunt, 960, 500, 1.26]])} m={235} blur>
                <Folk t={t} id="tidy" x={640} y={1150} k={0.72} look="happy" />
                <g transform={`rotate(${1.5 * sn(t, 2)} 1010 720)`}>
                  <rect x={930} y={640} width={250} height={150} rx={10} fill="#fffaf0" stroke={INKY} strokeWidth={5} transform="rotate(-6 1050 715)" />
                  <g transform="rotate(-6 1050 715)">
                    <Txt x={1055} y={692} s={38} c={RED}>
                      BUTLER
                    </Txt>
                    <path d="M960 740H1150" stroke="#c9b893" strokeWidth={4} />
                    <path d="M966 736q10 -34 20 -4t18 -8t16 6t22 -14t16 12t30 -10" stroke="#2f6fb0" strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={300} strokeDashoffset={300 * (1 - pr(t, wd(1, 'Naina') - 0.1, wd(1, 'did') + 0.5, lin))} />
                  </g>
                </g>
                <Folk t={t} id="present" x={1400} y={1160} k={0.72} look="happy" flip />
              </Salon>
            ),
          },
          {
            a: aunt,
            k: 'iris',
            x: 1200,
            y: 300,
            C: () => (
              <Salon t={t} v={knock(v1, t, seven, 8)} m={m + tr} eyes={t < ev - 0.1 ? [-0.6, 0.2] : [mix(-0.6, 0.9, pr(t, ev - 0.1, ev + 0.25)), 0.8]} behind={<Clutter t={t} />}>
                {t > wd(1, 'notices') - 0.3 && (
                  <g transform={`translate(${716 + 8 * sn(t, 2.3)} ${mix(180, 262, pr(t, wd(1, 'notices') - 0.3, ev + 0.2, lin))})`}>
                    <path d="M-13 2Q-17 -8 -7 -9Q-3 -17 5 -11Q15 -12 13 -2Q18 7 8 10Q1 16 -5 10Q-15 11 -13 2Z" fill="#b9aca0" stroke="#7d6e62" strokeWidth={2.5} strokeLinejoin="round" />
                    <circle cx={-3} cy={-1} r={1.8} fill={INKY} />
                    <circle cx={4} cy={-1} r={1.8} fill={INKY} />
                  </g>
                )}
              </Salon>
            ),
          },
          {
            a: na,
            k: 'iris',
            x: 700,
            y: 500,
            C: () => (
              <Salon t={t} v={v2} m={t < by ? 540 : 720}>
                <ellipse cx={1010} cy={1010} rx={640} ry={46} fill="#3a2040" opacity={0.18} />
                {PILE.map((q, i) => (
                  <Stuff key={i} {...q} a={q.a + 1.5 * sn(t, 2.2, rnd(i))} />
                ))}
                <Sock t={t} x={930} y={560} s={1} a={-10} feel="wait" />
                <Laddu t={t} x={1030} y={300 + 3 * sn(t, 2)} s={0.95} />
                <Chest t={t} x={1660} y={1000} open={p} />
                {p > 0 && <Rays x={1660} y={740} n={12} r={300} c="#fff3b8" o={0.3 * p} a={t * 12} />}
                {p > 0 && <Sparks t={t} n={12} x={1480} y={640} w={360} h={160} r={20} />}
                {/* a bin just for the paperclip */}
                <g transform="translate(610 1040)" strokeLinejoin="round">
                  <path d="M-34 -70H34L26 0H-26Z" fill="#8fb8a8" stroke={INKY} strokeWidth={5} />
                  <ellipse cy={-70} rx={36} ry={9} fill="#4f7a6c" stroke={INKY} strokeWidth={4} />
                </g>
                <Folk t={t} id="tidy" x={345} y={1030} k={0.58} look={t > wd(1, 'rubbish') ? 'worry' : 'calm'}>
                  <Clip x={806} y={700} s={1.25} a={8 * sn(t, 1.4)} />
                </Folk>
              </Salon>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 2  "You pick out the rubbish?" says Mr Rajma, kindly ... So does he. */
const Bench: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-430} y={20 + i * 62} width={860} height={44} rx={12} fill={i % 2 ? '#d79a5c' : '#e2a96c'} stroke={INKY} strokeWidth={6} />
    ))}
    {[-380, 380].map((q) => (
      <rect key={q} x={q - 20} y={4} width={40} height={420} rx={10} fill="#fffaf0" stroke={INKY} strokeWidth={6} />
    ))}
  </g>
);
const S2: React.FC<T> = ({t}) => {
  const doo = wd(2, 'Do') - 0.15,
    no = wd(2, 'No'),
    th = wd(2, 'They') - 0.05,
    so = wd(2, 'So') - 0.1,
    twz = popIn(t, wd(2, 'kidneys') + 0.05) * (t < no ? 1 : 0),
    v1 = cam(t, [[doo, 960, 560, 1.05], [wd(2, 'kidneys') + 0.4, 960, 640, 1.5], [th, 960, 650, 1.6]]),
    v2 = cam(t, [[th, 960, 620, 1.1], [so, 960, 610, 1.18]]);
  const said = (a: string, b: string) => t > wd(2, a) - 0.05 && t < wd(2, b) + 0.35;
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s2"
        shots={[
          {
            a: 0,
            C: () => (
              <Salon t={t} v={cam(t, [[L(2) - 0.4, 960, 520, 1.12], [wd(2, 'kindly'), 900, 500, 1.24], [doo, 940, 490, 1.3]])} m={414} blur>
                <Folk t={t} id={t < wd(2, 'says') - 0.1 ? 'tidy' : 'doubt'} x={t < wd(2, 'says') - 0.1 ? 1370 : 1420} y={1150} k={0.72} flip look={t < wd(2, 'says') - 0.1 ? 'happy' : t > wd(2, 'sweet') ? 'worry' : 'calm'}>
                  {t < wd(2, 'says') - 0.1 ? <Clip x={806} y={700} s={1.25} a={6 * sn(t, 1.4)} /> : <Clip x={650} y={345} s={1.1} a={80} />}
                </Folk>
                <Folk t={t} id="present" x={500} y={1160} k={0.74} look="happy" say={said('You', 'rubbish') || said('How', 'sweet')} a={mix(0, 1.6, Math.sin(pr(t, wd(2, 'kindly') - 0.2, wd(2, 'kindly') + 0.9, lin) * Math.PI))} />
              </Salon>
            ),
          },
          {
            a: doo,
            k: 'iris',
            c: '#d9cdfa',
            C: () => (
              <World id="garden" v={v1}>
                <Shimmer t={t} x0={900} x1={1420} y0={112} y1={200} o={0.5} n={26} c="#fff" />
                <BackView t={t} x={960} y={860} s={1.22}>
                  {KP.map(([x, y], i) => {
                    const g = popIn(t, wd(2, 'your') + 0.05 + i * 0.12);
                    return g > 0 ? (
                      <g key={i}>
                        <Glow x={x} y={y} r={120 * g} c="#ff9d8d" o={0.7} />
                        <Kidney t={t} x={x} y={y} s={0.8 * g} flip={i > 0} feel={t > no ? 'smug' : 'wait'} look={i ? -0.6 : 0.6} tweezers={twz} seed={i + 4} />
                      </g>
                    ) : null;
                  })}
                  {t > no &&
                    [0, 1].map((i) => {
                      const d = t - no;
                      return <path key={i} transform={`translate(${(i ? 1 : -1) * (170 + d * 40)} ${-120 + 620 * d * d}) rotate(${d * 300})`} d="M-26 -10L22 0L-26 10" stroke="#8fa3b2" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
                    })}
                </BackView>
                <Bench x={960} y={880} s={1.22} />
              </World>
            ),
          },
          {
            a: th,
            k: 'iris',
            x: 850,
            y: 480,
            c: '#b23343',
            C: () => (
              <g>
                <Facade t={t} v={v2}>
                  <Spill
                    t={t}
                    a={th + 0.25}
                    items={[...Array(13)].map((_, i) => ({at: th + 0.5 + i * 0.16, dx: (rnd(i * 3.3) - 0.5) * 900, big: 1.6 + rnd(i), draw: i === 6 ? (s: number) => <Laddu t={t} x={0} y={0} s={s} /> : i === 9 ? (s: number, a: number) => <Sock t={t} x={0} y={0} s={s} a={a * 0.4} feel="shock" /> : thing(KINDS[(i * 3) % KINDS.length], i)}))}
                  />
                </Facade>
                {/* the villa seen inside a kidney */}
                <g transform={`translate(1010 540) scale(${7.4 + 0.1 * sn(t, 1.6)})`}>
                  <path d={`M-400 -300H400V300H-400ZM20 -76C50 -72 54 -40 29 -21C14 -8 14 14 29 29C46 46 42 72 12 77C-28 84 -57 56 -60 10C-63 -32 -40 -82 20 -76Z`} fillRule="evenodd" fill="url(#inBody)" />
                  <defs>
                    <radialGradient id="inBody" gradientUnits="userSpaceOnUse" cx={0} cy={0} r={150}>
                      <stop offset=".4" stopColor="#ffd9dc" />
                      <stop offset=".75" stopColor="#dccffb" />
                      <stop offset="1" stopColor="#c6b4f3" />
                    </radialGradient>
                  </defs>
                  {/* the back it sits in: ribs, spine, the tube down */}
                  <g fill="none" strokeLinecap="round">
                    {[-62, -30, 2].map((q) => (
                      <g key={q} stroke="#fff" strokeWidth={5} opacity={0.6}>
                        <path d={`M-78 ${q + 8}Q-106 ${q + 14} -138 ${q + 44}`} />
                      </g>
                    ))}
                    <path d="M36 4Q62 6 66 30V90" stroke="#6b1220" strokeWidth={13} />
                    <path d="M36 4Q62 6 66 30V90" stroke="#f0d27a" strokeWidth={9} />
                    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                      <rect key={i} x={88} y={-84 + i * 25 + 0.6 * sn(t, 2, i * 0.1)} width={26} height={18} rx={5} fill="#fbf7ff" stroke="#8f7bd0" strokeWidth={1.4} />
                    ))}
                  </g>
                  <path d={KID} fill="none" stroke="url(#gKid)" strokeWidth={9} />
                  <path d={KID} fill="none" stroke={INKY} strokeWidth={0.8} transform="scale(1.055)" />
                </g>
              </g>
            ),
          },
          {
            a: so,
            k: 'cut',
            C: () => (
              <Facade t={t} v={cam(t, [[so, 960, 560, 1.12], [L(3) + 0.4, 960, 540, 1.24]])}>
                <Spill t={t} a={so - 3} />
                <Folk t={t} id="proud" x={690} y={1120} k={0.66} look="happy" lx={0.8} />
                <ellipse cx={1230} cy={1065} rx={130} ry={16} fill="#3a2040" opacity={0.2} />
                <Kidney t={t} x={1250} y={790 - 10 * Math.abs(sn(t, 1.4))} s={2.7} feel="smug" look={-0.8} tie={popIn(t, wd(2, 'does', 1) + 0.05)} />
              </Facade>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 3  Each kidney has about a million tiny tubes, the nephrons ... leaky blood vessels. */
const TubeIcon: React.FC<{x: number; y: number; s: number; c?: string; bow?: boolean; a?: number}> = ({x, y, s, c = '#eaf8ff', bow, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {[['#1f6a99', 17], [c, 10], [WATER, 5]].map(([q, w]) => (
      <path key={q} d={bow ? 'M-30 -92Q-6 -100 -6 -70Q0 -20 -34 -6Q-60 10 -40 30Q-10 34 0 0Q10 34 40 30Q60 10 34 -6Q0 -20 14 -60Q18 -92 44 -80V130' : 'M-30 -92Q-4 -104 -6 -70T-14 -30V74Q-14 96 2 96T18 74V-40Q18 -70 32 -70T44 -46V130'} stroke={q as string} strokeWidth={w as number} />
    ))}
    <circle cx={-34} cy={-92} r={17} fill="#eaf8ff" stroke="#1f6a99" strokeWidth={4} />
    <circle cx={-34} cy={-92} r={9} fill="#e2555a" stroke="#7c1a26" strokeWidth={3} />
  </g>
);
const S3: React.FC<T> = ({t}) => {
  const ab = wd(3, 'about') - 0.15,
    ne = wd(3, 'nephrons') - 0.2,
    gate = wd(3, 'gate'),
    glo = wd(3, 'glomerulus') - 0.12;
  const n = Math.round((pr(t, ab + 0.1, wd(3, 'million') + 0.5, eo) * 1000000) / 1) || 0,
    str = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const z = kf(t, [[ab, 0], [ne, 1]], lin);
  const v1 = cam(t, [[ne, 860, 540, 1.04], [wd(3, 'starts') - 0.1, 850, 520, 1.08], [gate + 0.1, 540, 200, 2.3], [glo + 0.3, 530, 130, 4.2]]);
  const v2 = cam(t, [[glo, 960, 420, 1.5], [glo + 0.7, 960, 520, 1.05], [wd(3, 'leaky') - 0.3, 960, 500, 1.1], [LE(3), 960, 430, 1.35]]);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s3"
        shots={[
          {
            a: 0,
            C: () => {
              const v = cam(t, [[L(3) - 0.4, 960, 600, 1.2], [ab + 0.3, 850, 690, 1.95]]);
              return (
                <World id="garden" v={v}>
                  <BackView t={t} x={960} y={860} s={1.22}>
                    {KP.map(([x, y], i) => (
                      <g key={i}>
                        <Glow x={x} y={y} r={120 + 14 * sn(t, 0.9)} c="#ff9d8d" o={0.7} />
                        <Kidney t={t} x={x} y={y} s={0.8} flip={i > 0} feel="wait" look={i ? -0.6 : 0.6} seed={i + 4} />
                      </g>
                    ))}
                  </BackView>
                  <Bench x={960} y={880} s={1.22} />
                </World>
              );
            },
          },
          {
            a: ab,
            k: 'zoom',
            x: 960,
            y: 560,
            C: () => (
              <g>
                <World id="deep" v={cam(t, [[ab, 960, 500, 1.06], [ne, 960, 560, 1.4]])} />
                {[3, 2, 1, 0].map((r) => {
                  const k = 0.55 + (3 - r) * 0.42 + z * 0.55,
                    w = 118 * k,
                    y = 330 + (3 - r) * 185 + z * 60 * (3 - r),
                    c = Math.ceil(1100 / w);
                  return (
                    <g key={r}>
                      {[...Array(c * 2 + 1)].map((_, i) => {
                        const x = 960 + (i - c + (r % 2) * 0.5) * w - z * 90;
                        return x < -90 || x > 2010 ? null : <TubeIcon key={i} x={x} y={y + 6 * sn(t, 2.4, i * 0.13 + r * 0.3)} s={k} bow={r === 1 && i === c + 1} a={r === 1 && Math.abs(i - c - 1) === 1 ? (i - c - 1) * 9 : 1.6 * sn(t, 3, i * 0.21)} />;
                      })}
                    </g>
                  );
                })}
                <Pop t={t} a={ab + 0.1} x={960} y={150} s={150} c={GOLD}>
                  {str}
                </Pop>
              </g>
            ),
          },
          {
            a: ne,
            k: 'iris',
            C: () => (
              <g>
                <World id="deep" v={v1}>
                  <Nephron t={t} draw={pr(t, ne + 0.1, ne + 1.2, eio)} grains={0} duct={pr(t, ne + 0.9, ne + 1.6)} />
                  <Point t={t} a={gate + 0.05} b={glo + 0.2} x={522} y={184} dx={-70} dy={52} s={19}>
                    Bowman's capsule
                  </Point>
                </World>
                <Pop t={t} a={ne + 0.25} b={gate - 0.35} x={1690} y={420} s={76}>
                  NEPHRON
                </Pop>
                <Tag t={t} a={ne + 0.7} b={gate - 0.35} x={1690} y={510} s={27}>
                  one of a million, drawn large
                </Tag>
              </g>
            ),
          },
          {
            a: glo,
            k: 'zoom',
            C: () => (
              <g>
                <GateHall t={t} v={v2} push={0} sweat={pr(t, wd(3, 'leaky') - 0.1, wd(3, 'leaky') + 0.5)} pulse={1} />
                <Pop t={t} a={glo + 0.1} b={L(4) - 0.1} x={960} y={190} s={112}>
                  GLOMERULUS
                </Pop>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* ---- the gate hall: blood behind the wall, water in front of it ---- */
const HOLES: [number, number][] = [...Array(14)].map((_, i) => [430 + (i % 7) * 178 + (i > 6 ? 40 : 0) - (i > 6 ? 0 : 10), i > 6 ? 735 + 8 * sn(i, 5) : 600]);
const WALL = 'M344 436L386 432Q960 556 1546 432L1590 448V1016H344Z';
const GateHall: React.FC<{t: number; v: View; push: number; sweat?: number; pulse?: number; holes?: number; jets?: number; dry?: number[]; crowd?: any; inHole?: (i: number) => any; children?: any}> = ({t, v, push, sweat = 0, pulse = 0, holes = 0, jets = 0, dry = [], crowd, inHole, children}) => (
  <World id="gatehall" v={v}>
    {/* red cells rolling along inside the big vessels */}
    {[...Array(22)].map((_, i) => {
      const u = (t * (0.07 + 0.09 * push) + i / 22) % 1,
        k = i % 2;
      const x = k ? mix(-90, 2010, u) : mix(2010, -90, u),
        y = k ? 660 - 575 * Math.sin(cl((x - 380) / 1500) * Math.PI) ** 0.9 - (x < 380 ? 0 : 0) : 560 - 390 * Math.sin(cl((x + 260) / 1500) * Math.PI) ** 0.9;
      return y > 520 ? null : <Cell key={i} t={t} x={x} y={y + 14 * (rnd(i) - 0.5)} s={0.72} a={30 * sn(t, 2, rnd(i))} seed={i} />;
    })}
    {pulse > 0 && <Glow x={960} y={330} r={760} c="#ff6b5e" o={0.16 + 0.14 * Math.max(0, sn(t, 0.86))} />}
    {crowd}
    <clipPath id="wall">
      <path d={WALL} />
    </clipPath>
    <g clipPath="url(#wall)">
      <Pic id="gatehall" x={-96} y={-54} w={2112} />
    </g>
    {sweat > 0 &&
      [...Array(26)].map((_, i) => {
        const p = (t * 0.55 + rnd(i * 5)) % 1,
          x = 460 + rnd(i * 3) * 1160,
          y0 = 718 - 575 * Math.sin(cl((x - 380) / 1500) * Math.PI) ** 0.9 + 10 * rnd(i * 7),
          g = cl(p * 2.4),
          f = cl((p - 0.42) / 0.58);
        return <path key={i} transform={`translate(${x} ${y0 + f * f * (1000 - y0)}) scale(${g * sweat * (0.9 + 0.6 * rnd(i))})`} d="M0 -20Q15 2 0 14Q-15 2 0 -20Z" fill="url(#gDrop)" stroke="#1f5f8c" strokeWidth={2} opacity={1 - f * 0.6} />;
      })}
    {holes > 0 &&
      HOLES.map(([x, y], i) => {
        const o = pr(holes, i * 0.03, i * 0.03 + 0.5, back);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${o})`}>
            <ellipse rx={35} ry={38} fill="url(#gBrass)" stroke={INKY} strokeWidth={4} />
            <clipPath id={`ho${i}`}>
              <ellipse rx={27} ry={30} />
            </clipPath>
            <ellipse rx={27} ry={30} fill="#8c2a35" stroke={INKY} strokeWidth={3} />
            <g clipPath={`url(#ho${i})`}>{inHole?.(i)}</g>
          </g>
        );
      })}
    {jets > 0 &&
      HOLES.map(([x, y], i) => {
        const p = pr(jets, i * 0.02, 0.6 + i * 0.02, eo),
          b = 1010 + 14 * rnd(i),
          e = mix(y, b, p),
          w = 24;
        return dry.includes(i) ? null : (
          <g key={i}>
            <path d={`M${x - 13} ${y - 6}Q${x - w - 4} ${mix(y, e, 0.35)} ${x - w - 8} ${e}H${x + w + 8}Q${x + w + 4} ${mix(y, e, 0.35)} ${x + 13} ${y - 6}Z`} fill="url(#gWater)" stroke="#e9f9ff" strokeWidth={4} />
            {[0, 1, 2].map((k) => {
              const u = (t * 1.7 + k / 3 + rnd(i)) % 1;
              return <path key={k} d={`M${x + (k - 1) * 11} ${mix(y + 14, e, u)}v${34 * p}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.75 * (1 - u * 0.5)} />;
            })}
            {p > 0.9 && [0, 1, 2, 3].map((k) => <circle key={k} cx={x + (k - 1.5) * 24} cy={b + 5 * sn(t, 0.4, k * 0.3 + i * 0.1)} r={13 + 5 * rnd(k + i)} fill="#fff" />)}
          </g>
        );
      })}
    {jets > 0 && (
      <g opacity={cl(jets * 2 - 0.6)}>
        <path d={`M-100 1018${[...Array(11)].map((_, i) => `q50 ${(i % 2 ? 10 : -10) * sn(t, 1.4)} 100 0t100 0`).join('')}V1150H-100Z`} fill="url(#gWater)" />
        <Shimmer t={t} y0={1030} y1={1100} n={40} c="#fff" o={0.7} />
      </g>
    )}
    {children}
  </World>
);
/** the crowd that waits in the blood, pressed to the wall when the heart beats */
const Blood: React.FC<{t: number; beat: number; big?: boolean}> = ({t, beat, big}) => (
  <g>
    {[...Array(26)].map((_, i) => {
      const x = 400 + ((i * 47) % 1150),
        edge = 500 - Math.abs(x - 960) * 0.105,
        y = edge - 28 - (i % 3) * 58 + 12 * sn(t, 1.3, rnd(i)) + beat * 34,
        k = i % 13;
      return k === 5 && !big ? <Sugar key={i} t={t} x={x} y={y} s={1} seed={i} /> : k === 8 ? <Dew key={i} t={t} x={x} y={y} s={1.1} seed={i} /> : <Cell key={i} t={t} x={x} y={y} s={0.95} sq={beat} seed={i} feel={beat > 0.4 ? 'shock' : 'go'} a={14 * sn(t, 2, rnd(i))} />;
    })}
  </g>
);
const beatAt = (t: number, a: number[]) => a.reduce((m, q) => Math.max(m, t < q ? 0 : Math.exp(-(t - q) * 5) * cl((t - q) * 20)), 0);

/* 4  The heart pushes blood against it. Water rushes through ... That is filtration. */
const S4: React.FC<T> = ({t}) => {
  const h1 = wd(4, 'heart'),
    h2 = wd(4, 'pushes'),
    h3 = wd(4, 'against'),
    ru = wd(4, 'Water') - 0.05,
    nob = wd(4, 'Nobody') - 0.15,
    that = wd(4, 'That') - 0.12,
    f = wd(4, 'filtration');
  const beat = beatAt(t, [h1, h1 + 0.28, h2 + 0.2, h3, h3 + 0.3, ru + 0.4, ru + 1.3, ru + 2.2]);
  let v = cam(t, [[L(4) - 0.4, 960, 420, 1.2], [ru - 0.1, 960, 470, 1.28], [ru + 0.6, 960, 690, 1.3], [wd(4, 'waste') + 0.3, 900, 720, 1.42], [nob, 960, 720, 1.4], [nob + 0.6, 1420, 790, 1.72], [that, 1440, 790, 1.8]]);
  v = knock(knock(v, t, h1, 16), t, h3, 20);
  /** one passenger drops out of hole i at time a and is carried off by the water */
  const out = (a: number, i: number, draw: (x: number, y: number, r: number) => any) => {
    const d = t - a;
    if (d < 0) return null;
    const [x, y] = HOLES[i],
      p = cl(d / 0.55),
      Y = mix(y, 1035, p * p);
    return draw(x + Math.max(0, d - 0.5) * 95, p < 1 ? Y : 1035 + 7 * sn(t, 1.1, i * 0.3), p < 1 ? d * 260 : 10 * sn(t, 1.5, i));
  };
  const su = wd(4, 'sugar') - 0.1,
    sa = wd(4, 'salt') - 0.1,
    wa = wd(4, 'waste') - 0.05;
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s4"
        shots={[
          {
            a: 0,
            C: () => (
              <g>
                <GateHall t={t} v={v} push={1} pulse={1} holes={cl((t - ru + 0.3) * 1.6)} jets={cl((t - ru) * 1.2)} crowd={<Blood t={t} beat={beat} />} inHole={(i) => <circle cx={0} cy={0} r={34} fill={i % 3 ? WATER : '#7fd3f5'} />}>
                  {[4, 3].map((h, k) => out(su + k * 0.16, h, (x, y, r) => <Sugar key={'s' + k} t={t} x={x} y={y} a={r} s={1.5} seed={k} />))}
                  {[2, 0].map((h, k) => out(sa + k * 0.09, h, (x, y, r) => <Salt key={'n' + k} t={t} x={x} y={y} a={r * 0.3} s={1.4} seed={k} />))}
                  {[8, 10].map((h, k) => out(wa + k * 1.1, h, (x, y, r) => <Urea key={'u' + k} t={t} x={x} y={y} a={r * 0.4} s={1.5} seed={k} />))}
                  {/* the doorman's stool, empty, and his visitors' book, blank */}
                  <g transform="translate(1805 1010)" strokeLinejoin="round" strokeLinecap="round">
                    <path d="M70 -96L56 0M118 -96L134 0M94 -96V0" stroke={INKY} strokeWidth={15} />
                    <path d="M70 -96L56 0M118 -96L134 0M94 -96V0" stroke="#c98a4e" strokeWidth={8} />
                    <ellipse cx={94} cy={-100} rx={48} ry={15} fill={RED} stroke={INKY} strokeWidth={5} />
                    <path d="M-60 -150V0M-96 0H-24" stroke={INKY} strokeWidth={18} />
                    <path d="M-60 -150V0M-96 0H-24" stroke={BRASS} strokeWidth={9} />
                    <path d="M-170 -180L-60 -156L50 -180V-238Q-10 -240 -60 -214Q-110 -240 -170 -238Z" fill="#fffaf0" stroke={INKY} strokeWidth={5} />
                    <path d="M-60 -214V-156M-150 -216Q-112 -216 -80 -202M-150 -198Q-112 -198 -80 -184M30 -216Q-8 -216 -40 -202M30 -198Q-8 -198 -40 -184" stroke="#cdbf9f" strokeWidth={4} fill="none" />
                    <rect x={-150} y={-296} width={180} height={42} rx={10} fill={RED} stroke={INKY} strokeWidth={4} />
                    <Txt x={-60} y={-266} s={28}>
                      VISITORS
                    </Txt>
                  </g>
                  {t > nob && <Sugar t={t} x={mix(1430, 1575, pr(t, nob + 0.2, nob + 0.9))} y={1000 - 12 * Math.abs(sn(t, 0.8))} s={1.7} feel={t > wd(4, 'name') ? 'wait' : 'joy'} ticket look={0.9} seed={3} />}
                </GateHall>
                {t < ru && <HeartIcon t={t} beat={beat} />}
              </g>
            ),
          },
          {
            a: that,
            k: 'iris',
            C: () => {
              const sh = pr(t, f - 0.12, f + 0.12, ei),
                w = knock(cam(t, [[that, 860, 600, 1.12], [L(5) + 0.4, 880, 590, 1.2]]), t, f + 0.12, 18);
              return (
                <g>
                  <Facade t={t} v={w} shut={sh}>
                    <Spill t={t} a={that - 2} items={[...Array(6)].map((_, i) => ({at: f + 0.25 + i * 0.17, dx: (rnd(i * 3.3) - 0.5) * 420, big: 1.1, spin: 40, draw: (s: number) => (i % 3 === 0 ? <Sugar t={t} x={0} y={0} s={s * 1.7} seed={i} /> : i % 3 === 1 ? <Salt t={t} x={0} y={0} s={s * 1.6} seed={i} /> : <Dew t={t} x={0} y={0} s={s * 1.7} seed={i} />)}))} />
                    <Folk t={t} id="lever" x={420} y={1110} k={0.62} look="happy" a={mix(0, 3, sh)}>
                      <Wheel x={700} y={385} r={138} a={mix(0, 150, sh)} />
                      <Fists />
                    </Folk>
                  </Facade>
                  <Pop t={t} a={f - 0.02} b={L(5) + 0.1} x={1180} y={170} s={128} c={GOLD}>
                    FILTRATION
                  </Pop>
                </g>
              );
            },
          },
        ]}
      />
    </g>
  );
};
/** the butler's gloves again, over the wheel they hold */
const Fists: React.FC = () => (
  <g>
    <clipPath id="fists">
      <path d="M590 200H746V325H590ZM500 318H660V440H500Z" />
    </clipPath>
    <g clipPath="url(#fists)">
      <Pic id="lever" x={0} y={0} w={FW('lever')} />
    </g>
  </g>
);
const HeartIcon: React.FC<{t: number; beat: number}> = ({t, beat}) => (
  <g transform={`translate(960 830) scale(${popIn(t, L(4) - 0.2) * (1.25 + 0.3 * beat)})`} strokeLinejoin="round">
    <path d="M0 74C-84 22 -92 -20 -78 -44C-60 -76 -18 -72 0 -34C18 -72 60 -76 78 -44C92 -20 84 22 0 74Z" fill="url(#gKid)" stroke={INKY} strokeWidth={6} />
    <path d="M-60 -30Q-52 -52 -32 -50" stroke="#ffd0c8" strokeWidth={9} fill="none" strokeLinecap="round" />
    {beat > 0.05 && <path d="M-112 -50Q-128 0 -104 46M112 -50Q128 0 104 46" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" opacity={beat} />}
  </g>
);

/* 5  But blood cells and most proteins are too big. They stay in the blood, like Naina's piano ... */
const S5: React.FC<T> = ({t}) => {
  const ce = wd(5, 'cells'),
    po = wd(5, 'proteins'),
    big = wd(5, 'big'),
    st = wd(5, 'stay'),
    li = wd(5, 'like') - 0.12,
    un = wd(5, 'uncle') - 0.25;
  const beat = beatAt(t, [ce - 0.2, ce + 0.25, ce + 0.7]);
  const v = cam(t, [[L(5) - 0.4, 960, 560, 1.3], [po - 0.3, 960, 540, 1.32], [po + 0.4, 1130, 510, 1.55], [li, 1130, 470, 1.66]]);
  const arm = Math.sin(pr(t, po - 0.05, po + 0.75, lin) * Math.PI),
    v2 = cam(t, [[li, 480, 620, 1.3], [un - 0.1, 520, 640, 1.42], [un + 0.8, 1150, 660, 1.5], [L(6) + 0.4, 1200, 650, 1.66]]);
  const px = kfl(t, [[wd(5, 'asleep') - 0.7, 700], [L(6) + 0.5, 960]]);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s5"
        shots={[
          {
            a: 0,
            C: () => (
              <GateHall
                t={t}
                v={knock(v, t, ce, 10)}
                push={0.6}
                holes={1}
                jets={1}
                dry={[3, 6, 11]}
                crowd={
                  <g>
                    {[...Array(13)].map((_, i) => {
                      const x = 430 + i * 90,
                        e = 505 - Math.abs(x - 960) * 0.105,
                        b = Math.abs(sn(t, 1.15, rnd(i * 3)));
                      return x > 1000 && x < 1290 && t > po - 0.4 ? null : <Cell key={i} t={t} x={x} y={e - 24 - 130 * b} s={1.05} sq={b < 0.2 ? 1 : 0} seed={i} feel={b < 0.25 ? 'shock' : 'go'} a={20 * sn(t, 1.7, rnd(i))} />;
                    })}
                    <g transform={`translate(0 ${mix(260, 0, popIn(t, po - 0.4))})`}>
                      <Protein t={t} x={1140} y={432} s={1.15} feel={t > st ? 'smug' : t > big - 0.1 ? 'sad' : 'go'} arm={0} paper={t > st - 0.1} />
                    </g>
                  </g>
                }
                inHole={(i) => (i === 3 || i === 11 || i === 6 ? <Cell t={t} x={6 * sn(t, 0.9, i)} y={4 + 8 * beat} s={0.95} seed={i} feel="shock" /> : <circle r={34} fill={WATER} />)}
              >
                {/* one lilac arm tries a hole: far too thick */}
                {arm > 0.02 && (
                  <g transform="translate(1124 600)" strokeLinecap="round">
                    <path d={`M0 0Q${-20 * arm} ${40 * arm} ${-14 + 8 * sn(t, 0.4)} ${96 * arm}`} stroke="#4b3488" strokeWidth={30} fill="none" />
                    <path d={`M0 0Q${-20 * arm} ${40 * arm} ${-14 + 8 * sn(t, 0.4)} ${96 * arm}`} stroke="#b79cf0" strokeWidth={21} fill="none" />
                    {[-1, 0, 1].map((d) => (
                      <path key={d} d={`M${-14 + 8 * sn(t, 0.4)} ${96 * arm}l${d * 15} ${17 * arm}`} stroke="#b79cf0" strokeWidth={10} />
                    ))}
                  </g>
                )}
                <Cross t={t} a={big - 0.05} b={li} x={1124} y={600} s={36} />
              </GateHall>
            ),
          },
          {
            a: li,
            k: 'iris',
            C: () => (
              <Salon t={t} v={knock(v2, t, wd(5, 'piano'), 7)} m={416} behind={<Drips t={t} />} uncle>
                <Puddle t={t} />
                {t > wd(5, 'piano') - 0.15 && t < un + 0.3 && (
                  <g strokeLinecap="round" stroke={RED} strokeWidth={9}>
                    {[-1, 1].map((d) => (
                      <path key={d} d={`M${265 + d * 262} 700v-46M${265 + d * 262} 700h${-d * 46}`} fill="none" opacity={popIn(t, wd(5, 'piano') - 0.15)} />
                    ))}
                  </g>
                )}
                <Folk t={t} id="proud" x={px} y={1000 - 7 * Math.abs(sn(t, 0.7))} k={0.47} look="sly" lx={0.9} a={2 * sn(t, 1.4)} />
              </Salon>
            ),
          },
        ]}
      />
    </g>
  );
};
/** a thin sheet of water on the salon floor that has politely left out the uncle's feet */
const Puddle: React.FC<T> = ({t}) => {
  const e = 'M-100 955Q200 940 480 950T900 952Q1000 950 1016 930Q1090 1010 1200 962Q1420 948 1620 956T2020 950';
  return (
    <g>
      <path d={e + 'V1150H-100Z'} fill="url(#gWater)" opacity={0.62} />
      <path d={e} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" />
      <Shimmer t={t} y0={985} y1={1100} n={44} c="#fff" o={0.75} />
      <Foam t={t} x={1108} y={985} w={170} />
    </g>
  );
};

/* ---- the wall of the channel cut open: water on the left, blood on the right ---- */
const WL = 740,
  WR = 1130;
/** Arrows and passengers move left to right when something is taken back, right to left when something is thrown in. */
const WallCut: React.FC<{t: number; v?: View; signs?: number; pumps?: number; spin?: number; hands?: (i: number) => number; children?: any; front?: any}> = ({t, v = {cx: 960, cy: 540, z: 1, r: 0}, signs = -1, pumps = 1, spin = 0, children, front}) => (
  <Layer v={v}>
    <rect x={-200} y={-200} width={WL + 230} height={1500} fill="url(#gWater)" />
    {[...Array(26)].map((_, i) => {
      const u = (t * (0.16 + 0.1 * rnd(i)) + rnd(i * 3)) % 1;
      return <path key={i} d={`M${rnd(i * 7) * 700 - 20} ${mix(-120, 1160, u)}q${14 * sn(t, 2, rnd(i))} 40 0 ${70 + 50 * rnd(i * 2)}`} stroke="#fff" strokeWidth={6 + 5 * rnd(i)} fill="none" strokeLinecap="round" opacity={0.5} />;
    })}
    <rect x={WR - 20} y={-200} width={1100} height={1500} fill="url(#gBlood)" />
    <defs>
      <linearGradient id="gBlood" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#f58a7c" />
        <stop offset=".5" stopColor="#ee6f68" />
        <stop offset="1" stopColor="#d9535a" />
      </linearGradient>
      <linearGradient id="gWallc" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#ffd9bd" />
        <stop offset=".5" stopColor="#ffc9ac" />
        <stop offset="1" stopColor="#f3ab93" />
      </linearGradient>
    </defs>
    {[...Array(13)].map((_, i) => {
      const u = (t * (0.1 + 0.05 * rnd(i)) + rnd(i * 3.7)) % 1;
      return <Cell key={i} t={t} x={1370 + rnd(i * 5) * 560} y={mix(1200, -120, u)} s={1.15 + 0.5 * rnd(i * 2)} a={30 * sn(t, 3, rnd(i))} seed={i} />;
    })}
    {/* the velvet wall: soft fingers on the side of the water */}
    {[...Array(36)].map((_, i) => (
      <path key={i} d={`M${WL + 26} ${-160 + i * 40}q-34 ${6 * sn(t, 2.2, i * 0.11)} -62 ${10 * sn(t, 2.2, i * 0.11 + 0.1)}`} stroke="#c9765c" strokeWidth={31} strokeLinecap="round" fill="none" />
    ))}
    {[...Array(36)].map((_, i) => (
      <path key={i} d={`M${WL + 30} ${-160 + i * 40}q-34 ${6 * sn(t, 2.2, i * 0.11)} -65 ${10 * sn(t, 2.2, i * 0.11 + 0.1)}`} stroke="#ffd9bd" strokeWidth={23} strokeLinecap="round" fill="none" />
    ))}
    <path d={`M${WL + 10} -200V1300H${WR}V-200Z`} fill="url(#gWallc)" />
    <path d={`M${WR} -200V1300`} stroke="#8c2a35" strokeWidth={12} />
    {[90, 420, 750, 1080].map((y) => (
      <path key={y} d={`M${WL + 14} ${y - 15}Q${(WL + WR) / 2} ${y + 14} ${WR} ${y - 15}`} stroke="#d98f74" strokeWidth={6} fill="none" opacity={0.7} />
    ))}
    {children}
    {pumps > 0 &&
      PY.map((y, i) => (
        <g key={i} transform={`translate(${(WL + WR) / 2} ${y})`}>
          <rect x={-196} y={-62} width={392} height={124} fill="#8c2a35" stroke={INKY} strokeWidth={5} />
          <circle r={128} fill="url(#gBrass)" stroke={INKY} strokeWidth={6} />
          <circle r={108} fill="#7a2f38" stroke={INKY} strokeWidth={4} />
          <g transform={`rotate(${spin * 180 + i * 60})`}>
            <path d="M-104 0H104M-52 -90L52 90M-52 90L52 -90" stroke={BRASS} strokeWidth={9} opacity={0.55} />
          </g>
          <g transform="translate(0 72)">
            <Porter t={t} x={0} y={0} s={0.95} seed={i + 1} half hands={[[-92, -76 + 7 * sn(t, 0.8, i * 0.3)], [92, -76 - 7 * sn(t, 0.8, i * 0.3)]]} feel="go" look={sn(t, 1.6, i * 0.3)} />
          </g>
        </g>
      ))}
    {front}
    {signs >= 0 && (
      <>
        <Tag t={t} a={signs} x={300} y={86} s={42} c="#1f6a99">
          the channel
        </Tag>
        <Tag t={t} a={signs + 0.15} x={1590} y={86} s={42} c="#8c2a35">
          the blood
        </Tag>
      </>
    )}
  </Layer>
);
const PY = [255, 585, 915];
/** a passenger goes through pump i: u 0..1 from the water to the blood */
const through = (u: number, i: number): [number, number] => {
  const y = PY[i];
  if (u < 0.35) return [mix(420, WL - 40, u / 0.35), y + 30 * Math.sin(u * 9) * (1 - u / 0.35)];
  if (u < 0.65) {
    const g = mix(Math.PI, 0, (u - 0.35) / 0.3);
    return [(WL + WR) / 2 + Math.cos(g) * 195, y - Math.sin(g) * 92];
  }
  return [mix(WR + 0, 1420, (u - 0.65) / 0.35), y - 260 * ((u - 0.65) / 0.35) ** 2];
};

/* 6  Your kidneys filter about 125 millilitres a minute. One small cup of tea ... 180 litres. */
/** the nine cans of 20 litres: eight on the roof, the ninth on the post of the balustrade */
const NINE: [number, number, number][] = [...Array(8)].map((_, i) => [262 + i * 190, 1000 + (i % 2) * 12, 1.2] as [number, number, number]).concat([[1308, 682, 1.2]]);
const S6: React.FC<T> = ({t}) => {
  const fi = wd(6, 'filter'),
    hu = wd(6, 'hundred') - 0.1,
    mi = wd(6, 'minute'),
    ha = wd(6, 'Harmless'),
    day = wd(6, 'In') - 0.1,
    h2 = wd(6, 'hundred', 2) - 0.35,
    ei80 = wd(6, 'eighty');
  const full = pr(t, hu, mi, lin),
    v = knock(cam(t, [[L(6) - 0.4, 960, 560, 1.3], [mi, 960, 640, 1.62], [ha + 0.3, 960, 660, 1.85], [day, 960, 650, 1.85], [day + 0.9, 960, 540, 1.04], [L(7) + 0.4, 960, 560, 1.08]]), t, ei80, 12),
    sun = pr(t, day, L(7) + 0.2, lin);
  return (
    <g>
      <Paint />
      <World id="roof" v={v}>
        {t > day - 0.2 && <Glow x={mix(150, 1800, sun)} y={430 - 380 * Math.sin(sun * Math.PI)} r={230} c="#fff3a8" o={cl((t - day) * 3)} />}
        <Shimmer t={t} x0={700} x1={1500} y0={600} y1={690} n={30} c="#fff" o={0.6} />
        {/* what the kidneys filter pours out of a brass spout */}
        <g opacity={1 - pr(t, day - 0.2, day + 0.1)}>
          <path d="M1240 330H1010Q944 330 944 400" stroke={INKY} strokeWidth={56} fill="none" />
          <path d="M1240 330H1010Q944 330 944 400" stroke={BRASS} strokeWidth={44} fill="none" />
          <path d="M1230 318H1010Q960 318 936 350" stroke="#ffedb8" strokeWidth={8} fill="none" />
          <g transform="translate(1290 330)">
            <Kidney t={t} x={0} y={0} s={1} flip feel="go" look={-0.7} />
          </g>
          {t > fi && t < mi + 0.15 && <rect x={932} y={402} width={24} height={mix(0, 230, pr(t, hu - 0.15, hu + 0.15, lin))} rx={10} fill={WATER} stroke="#e9f9ff" strokeWidth={4} />}
        </g>
        <Cup t={t} x={944} y={814} s={1.75} full={full} c={WATER} feel={t > ha ? 'smug' : 'wait'} />
        {/* one minute on a small clock */}
        <g opacity={1 - pr(t, day - 0.2, day + 0.1)}>
          <circle cx={1150} cy={676} r={14} fill="url(#gBrass)" stroke={INKY} strokeWidth={5} />
          <circle cx={1150} cy={748} r={62} fill="url(#gBrass)" stroke={INKY} strokeWidth={5} />
          <circle cx={1150} cy={748} r={49} fill="#fffaf0" stroke={INKY} strokeWidth={4} />
          <path d={`M1150 748V706A42 42 0 ${full > 0.5 ? 1 : 0} 1 ${1150 + 42 * Math.sin(full * 6.27)} ${748 - 42 * Math.cos(full * 6.27)}Z`} fill="#f2a24a" />
          <path d="M1150 748V708" stroke={INKY} strokeWidth={6} strokeLinecap="round" transform={`rotate(${full * 359} 1150 748)`} />
        </g>
        {t > day &&
          [...Array(46)].map((_, i) => {
            const a = day + i * 0.042,
              p = (t - a) / 0.75;
            if (p < 0 || p > 1) return null;
            const [x, y] = NINE[i % 9];
            return <Cup key={i} t={t} x={mix(x + (rnd(i) - 0.5) * 260, x, p)} y={mix(-160, y - 120, p * p)} s={0.62} a={(rnd(i * 3) - 0.5) * 80 * (1 - p) + 50 * p} full={1} c={WATER} saucer={false} />;
          })}
        {NINE.map(([x, y, s], i) => {
          const a = h2 + i * 0.1,
            p = popIn(t, a, 0.3);
          return p > 0 ? <Can key={i} x={x} y={y} s={s * p} full={pr(t, a, a + 0.35)} t={t} feel={i === 8 ? 'shock' : 'wait'} /> : null;
        })}
      </World>
      <Pop t={t} a={hu + 0.1} b={ha - 0.1} x={440} y={300} s={140} c={GOLD}>
        125 ml
      </Pop>
      <Pop t={t} a={mi - 0.1} b={ha - 0.1} x={440} y={420} s={62}>
        every minute
      </Pop>
      <Pop t={t} a={ei80 - 0.1} x={960} y={230} s={190} c={GOLD}>
        180 litres
      </Pop>
      <Tag t={t} a={ei80 + 0.35} x={960} y={390} s={46}>
        every day
      </Tag>
    </g>
  );
};

/* 7  But plasma, the liquid in your blood, is only about three litres ... Aunt Lata will want tea. */
const BloodTube: React.FC<{t: number; p: number}> = ({t, p}) => (
  <g strokeLinejoin="round">
    <path d="M-150 -330V200Q-150 340 0 340Q150 340 150 200V-330Z" fill="#f6fdff" stroke={INKY} strokeWidth={8} />
    <clipPath id="btube">
      <path d="M-138 -270V200Q-138 328 0 328Q138 328 138 200V-270Z" />
    </clipPath>
    <g clipPath="url(#btube)">
      <rect x={-150} y={-270} width={300} height={620} fill={mixc('#e2685c', '#f7d777', p)} />
      {[...Array(54)].map((_, i) => {
        const x = -118 + (i % 6) * 47 + (Math.floor(i / 6) % 2) * 14,
          y1 = 306 - Math.floor(i / 6) * 32,
          y0 = -240 + rnd(i * 3.3) * 540;
        return <Cell key={i} t={t} x={x + 8 * sn(t, 1.5, rnd(i)) * (1 - p)} y={mix(y0, y1, pr(p, 0.25 * rnd(i), 0.7 + 0.3 * rnd(i)))} s={0.72} seed={i} feel={p > 0.9 ? 'sleep' : 'go'} />;
      })}
      <path d="M-108 -240V180" stroke="#fff" strokeWidth={20} opacity={0.6} strokeLinecap="round" />
    </g>
    <rect x={-172} y={-352} width={344} height={34} rx={14} fill="#f6fdff" stroke={INKY} strokeWidth={8} />
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const pl = wd(7, 'plasma') - 0.05,
    on = wd(7, 'only') - 0.45,
    th = wd(7, 'three') - 0.1,
    no = wd(7, 'nothing') - 0.1,
    half = wd(7, 'half'),
    hr = wd(7, 'hour'),
    na = wd(7, 'Naina') - 0.15,
    em = wd(7, 'Empty') - 0.05,
    au = wd(7, 'Aunt') - 0.1;
  const drain = pr(t, no, hr, lin);
  const v2 = cam(t, [[on, 960, 620, 1.12], [th + 0.4, 960, 740, 1.32], [no + 0.2, 960, 740, 1.36], [na, 960, 700, 1.44]]);
  const v3 = cam(t, [[na, 800, 620, 1.24], [em - 0.2, 860, 640, 1.46], [em + 0.6, 880, 640, 1.42], [au + 0.4, 980, 540, 1.12], [L(8) + 0.4, 980, 540, 1.16]]);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s7"
        shots={[
          {
            a: 0,
            C: () => (
              <World id="gatehall" v={cam(t, [[L(7) - 0.4, 960, 560, 1.1], [on, 960, 560, 1.24]])}>
                <ellipse cx={960} cy={1000} rx={330} ry={30} fill="#3a2040" opacity={0.18} />
                <path d="M700 1000V560M1220 1000V560M700 640H1220M640 1000H1280" stroke={INKY} strokeWidth={30} strokeLinecap="round" fill="none" />
                <path d="M700 1000V560M1220 1000V560M700 640H1220M640 1000H1280" stroke={BRASS} strokeWidth={19} strokeLinecap="round" fill="none" />
                <g transform="translate(960 640)">
                  <BloodTube t={t} p={pr(t, pl - 0.3, wd(7, 'liquid') + 0.4)} />
                </g>
                <Point t={t} a={pl + 0.15} x={1080} y={470} dx={300} dy={-90} s={58}>
                  plasma
                </Point>
                <Point t={t} a={wd(7, 'blood') - 0.1} x={1070} y={840} dx={330} dy={-30} s={44}>
                  blood cells
                </Point>
              </World>
            ),
          },
          {
            a: on,
            k: 'iris',
            C: () => (
              <g>
                <World id="roof" v={v2}>
                  {NINE.map(([x, y, s], i) => (
                    <Can key={i} x={i < 8 ? 330 + i * 180 : x} y={i < 8 ? 905 : y} s={s * 0.94} t={t} feel="smug" />
                  ))}
                  {[0, 1, 2].map((i) => {
                    const p = popIn(t, th + i * 0.16);
                    return p > 0 ? (
                      <g key={i}>
                        <ellipse cx={780 + i * 180} cy={1046} rx={70 * p} ry={11} fill="#3a2040" opacity={0.2} />
                        <Jug x={780 + i * 180} y={1044} s={1.2 * p} full={cl(1 - (drain * 3 - (2 - i)))} t={t} feel={drain > 0.05 ? 'shock' : 'go'} />
                      </g>
                    ) : null;
                  })}
                  {t > no - 0.2 && (
                    <g transform={`translate(1430 880) scale(${popIn(t, no - 0.2)})`}>
                      <rect x={-12} y={60} width={24} height={110} fill="url(#gBrass)" stroke={INKY} strokeWidth={5} />
                      <Clock x={0} y={0} r={92} m={360 + 24 * drain} />
                      <path d={`M0 0V-80A80 80 0 0 1 ${80 * Math.sin(drain * 2.513)} ${-80 * Math.cos(drain * 2.513)}Z`} fill="#f2a24a" opacity={0.45} />
                    </g>
                  )}
                </World>
                <Pop t={t} a={th} b={no - 0.1} x={960} y={170} s={150} c={GOLD}>
                  3 litres
                </Pop>
                <Pop t={t} a={half - 0.15} b={na + 0.1} x={960} y={170} s={104} c="#ffb4a4">
                  not even half an hour
                </Pop>
              </g>
            ),
          },
          {
            a: na,
            k: 'iris',
            x: 1000,
            y: 560,
            C: () => {
              const d = cl((t - em) / 0.42);
              return (
                <World id="roof" v={v3}>
                  <Shimmer t={t} x0={700} x1={1500} y0={600} y1={690} n={30} c="#fff" o={0.6} />
                  <Tank t={t} x={960} y={786} s={1.05} lv={0} />
                  <path d="M1500 380H1100Q1050 380 1050 420" stroke={INKY} strokeWidth={36} fill="none" />
                  <path d="M1500 380H1100Q1050 380 1050 420" stroke={BRASS} strokeWidth={26} fill="none" />
                  {t < em ? (
                    <path transform={`translate(1050 ${440 + 3 * sn(t, 0.7)}) scale(${pr(t, na + 0.4, em)})`} d="M0 -16Q12 2 0 11Q-12 2 0 -16Z" fill={WATER} stroke="#1f5f8c" strokeWidth={2.5} />
                  ) : d < 1 ? (
                    <path transform={`translate(1050 ${mix(440, 762, d * d)})`} d="M0 -16Q12 2 0 11Q-12 2 0 -16Z" fill={WATER} stroke="#1f5f8c" strokeWidth={2.5} />
                  ) : (
                    [0, 1].map((i) => {
                      const q = cl((t - em - 0.42 - i * 0.16) / 0.7);
                      return <ellipse key={i} cx={1050} cy={766} rx={70 * q} ry={9 * q} fill="none" stroke={WATER} strokeWidth={5} opacity={1 - q} />;
                    })
                  )}
                  {t < em + 0.35 ? <Folk t={t} id="tidy" x={572} y={1070} k={0.62} look={t > wd(7, 'tank') ? 'worry' : 'calm'} lx={0.9} /> : <Folk t={t} id="shock" x={480} y={1070} k={0.62} look="shock" lx={0.5} ly={-0.3} />}
                  <Bubble id="bt" x={1470} y={330} w={560} h={470} p={popIn(t, au + 0.05, 0.45)} tx={620} ty={200}>
                    <rect x={-300} y={-260} width={600} height={520} fill="#e6f3f8" />
                    <Folk t={t} id="tea" x={40} y={470} k={0.55} look={t > wd(7, 'want') ? 'worry' : 'calm'} shade={false} ly={0.1} lx={-0.4}>
                      <g transform="translate(-6 290) scale(-1 1)"><Cup t={t} x={0} y={0} s={1.15} a={174 + 6 * sn(t, 1.3)} saucer={false} /></g>
                    </Folk>
                  </Bubble>
                </World>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* 8  "Now," says Mr Rajma, "the list." Not of rubbish. Rubbish is endless. A list of what to keep. */
const LONG = track([[-120, 1000, 1.5], [260, 930, 1.3], [560, 1010, 1.25], [900, 960, 1.1], [1230, 700, 0.75], [1130, 600, 0.6], [1250, 520, 0.48], [1420, 545, 0.42], [1560, 640, 0.42], [1760, 660, 0.4], [1990, 560, 0.34]]);
const BACKIN = track([[-120, 560, 0.5], [120, 520, 0.5], [330, 580, 0.6], [470, 760, 0.8], [330, 860, 1], [60, 800, 1.1], [-140, 830, 1.2]]);
const Roll: React.FC<{t: number; k: ReturnType<typeof track>; p: number; w?: number; n?: number}> = ({t, k, p, w = 190, n = 20}) => {
  const [x, y, s, g] = k.at(p);
  if (p <= 0.01) return null;
  return (
    <g strokeLinejoin="round">
      <path d={ribbon(k, (q) => w * k.at(q)[2] * 0.62, 0, p)} fill="url(#gPaper)" stroke={INKY} strokeWidth={4.5} />
      {[...Array(n)].map((_, i) => {
        const q = (i + 0.5) / n;
        if (q > p - 0.02) return null;
        const [a, b, z] = k.at(q);
        return <Stuff key={i} k={KINDS[(i * 5 + 2) % KINDS.length]} x={a} y={b} s={z * 0.52} a={20 * sn(i, 3)} n={i} />;
      })}
      {p < 1 && (
        <g transform={`translate(${x} ${y - 16 * s}) rotate(${deg(g) + 90}) scale(${s})`}>
          <rect x={-w * 0.36} y={-30} width={w * 0.72} height={60} rx={28} fill="#f3e8cf" stroke={INKY} strokeWidth={5} />
          <path d={`M${-w * 0.3} ${12 * Math.sin(t * 20)}H${w * 0.3}`} stroke="#cbb993" strokeWidth={5} />
        </g>
      )}
    </g>
  );
};
const S8: React.FC<T> = ({t}) => {
  const li = wd(8, 'list') - 0.1,
    no = wd(8, 'Not') - 0.1,
    ru = wd(8, 'Rubbish', 2) - 0.1,
    en = wd(8, 'endless'),
    a2 = wd(8, 'A') - 0.12,
    ke = wd(8, 'keep');
  const u = pr(t, li, li + 0.6, back);
  const vv = cam(t, [[L(8) - 0.4, 700, 560, 1.1], [li + 0.2, 600, 620, 1.36], [no + 0.2, 640, 600, 1.28], [ru, 800, 610, 1.12]]);
  const q = pr(t, no, ru + 0.1, lin);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s8"
        shots={[
          {
            a: 0,
            C: () => (
              <Facade t={t} v={vv}>
                <Spill t={t} a={-9} end={-2} />
                {/* the other list drops out of the gate and comes down the steps */}
                {q > 0 && (
                  <g strokeLinejoin="round">
                    <path d={`M${960 - 40} 700H${960 + 40}L${960 + mix(40, 210, q)} ${mix(700, 1130, q)}H${960 - mix(40, 210, q)}Z`} fill="url(#gPaper)" stroke={INKY} strokeWidth={5} />
                    {[...Array(7)].map((_, i) => {
                      const z = (i + 0.4) / 7;
                      return z < q - 0.05 ? <Stuff key={i} k={KINDS[(i * 5 + 2) % 14]} x={960} y={mix(700, 1130, z)} s={mix(0.3, 1.25, z)} n={i} a={10 * sn(i, 2.7)} /> : null;
                    })}
                    <rect x={960 - mix(46, 230, q)} y={mix(700, 1130, q) - 26 * (0.4 + q)} width={2 * mix(46, 230, q)} height={56 * (0.4 + q)} rx={28 * (0.4 + q)} fill="#f3e8cf" stroke={INKY} strokeWidth={5} />
                  </g>
                )}
                <Folk t={t} id="list" x={530} y={1110} k={0.64} look={t > no - 0.1 ? 'stern' : 'calm'} say={(t > wd(8, 'Now') - 0.05 && t < wd(8, 'says') - 0.1) || (t > li && t < no - 0.05)}>
                  <Sheet t={t} x={252} y={450} s={1.35} p={0.14 + 0.86 * u} a={2 * sn(t, 1.7)} ticks={0} />
                  <clipPath id="lglove">
                    <path d="M150 380H345V505H150Z" />
                  </clipPath>
                  <g clipPath="url(#lglove)">
                    <GloveOver />
                  </g>
                </Folk>
              </Facade>
            ),
          },
          {
            a: ru,
            k: 'push',
            C: () => (
              <g>
                <World id="garden" v={cam(t, [[ru, 900, 600, 1.14], [a2 + 0.5, 960, 580, 1.06]])}>
                  <Roll t={t} k={LONG} p={pr(t, ru + 0.05, en + 0.35, lin)} />
                  <Roll t={t} k={BACKIN} p={pr(t, en + 0.2, a2 + 0.5, lin)} n={12} />
                </World>
                <Pop t={t} a={ru + 0.1} b={a2 + 0.1} x={1120} y={170} s={120} c="#ffe9b8">
                  RUBBISH
                </Pop>
              </g>
            ),
          },
          {
            a: a2,
            k: 'iris',
            C: () => (
              <Salon t={t} v={cam(t, [[a2, 960, 540, 1.1], [L(9) + 0.4, 980, 540, 1.2]])} m={417} blur>
                <Folk t={t} id="present" x={470} y={1150} k={0.76} look="happy" lx={0.9} />
                <Sheet t={t} x={1210} y={80} s={2.05} a={1.2 * sn(t, 2.6)} p={pr(t, a2 + 0.1, a2 + 0.7, back)} ticks={kfl(t, [[wd(8, 'what'), 0], [ke + 0.4, 3]])} uncle />
              </Salon>
            ),
          },
        ]}
      />
    </g>
  );
};
const GloveOver: React.FC = () => (
  <g>
    <clipPath id="glove2">
      <path d="M176 402Q230 372 300 384L352 408L352 470Q300 486 250 484L190 498Z" />
    </clipPath>
    <g clipPath="url(#glove2)">
      <Pic id="list" x={0} y={0} w={FW('list')} />
    </g>
  </g>
);

/* 9  Everything floats into a winding channel, the tubule, where his staff wait ... That is reabsorption. */
/** the hatches in the velvet wall of bend: x, y, size */
const HAT: [number, number, number][] = [[120, 560, 1.05], [330, 420, 0.95], [350, 700, 1.05], [545, 560, 0.85], [585, 300, 0.75], [140, 270, 0.95], [690, 700, 0.62], [1740, 560, 1.05], [1790, 300, 0.95], [1620, 740, 0.7], [1580, 160, 0.7], [360, 150, 0.8], [1180, 640, 0.36], [1080, 580, 0.34], [980, 640, 0.4]];
const Bend: React.FC<{t: number; v: View; open?: (i: number) => number; porter?: (i: number) => any; stream?: any; children?: any}> = ({t, v, open = () => 1, porter, stream, children}) => (
  <World id="bend" v={v}>
    {HAT.map(([x, y, s], i) => (
      <Hatch key={i} t={t} x={x} y={y} s={s} open={open(i)} id={'b' + i}>
        {porter ? porter(i) : <Porter t={t} x={0} y={84} s={0.95} half seed={i} look={x > 1300 ? -0.8 : 0.8} ly={0.5} hands={[[-44, -46 + 10 * sn(t, 1.1, i * 0.2)], [44, -46 - 10 * sn(t, 1.1, i * 0.2)]]} />}
      </Hatch>
    ))}
    <Shimmer t={t} x0={880} x1={1180} y0={880} y1={1060} n={18} c="#fff" o={0.6} />
    {stream}
    {children}
  </World>
);
const S9: React.FC<T> = ({t}) => {
  const wh = wd(9, 'where') - 0.12,
    st = wd(9, 'staff'),
    inn = wd(9, 'In') - 0.12,
    pu = wd(9, 'pumps'),
    su = wd(9, 'Sugar') - 0.1,
    bl = wd(9, 'blood'),
    la = wd(9, 'laddu') - 0.25,
    ho = wd(9, 'home'),
    th = wd(9, 'That') - 0.12,
    re = wd(9, 'reabsorption');
  const v1 = cam(t, [[L(9) - 0.4, 700, 420, 1.85], [wd(9, 'winding'), 860, 470, 1.6], [wh, 900, 640, 1.3]]);
  const v2 = cam(t, [[wh, 960, 540, 1.04], [inn, 700, 640, 1.32]]);
  const cut = (from: number, label: boolean) => (
    <WallCut t={t} v={{cx: 960 + 8 * sn(t, 7), cy: 540, z: 1.02 + 0.03 * pr(t, from, from + 6, lin), r: 0}} signs={inn + 0.4} spin={kfl(t, [[pu, 0], [pu + 8, 9]])}>
      {null}
    </WallCut>
  );
  /** sugar: every piece in the water goes through a pump, none is left after "blood" */
  const sweets = (a0: number, b0: number, n: number) =>
    [...Array(n)].map((_, i) => {
      const a = mix(a0, b0, i / n),
        u = (t - a) / 1.15,
        wait: [number, number] = [150 + rnd(i * 3) * 330, PY[i % 3] + (rnd(i * 5) - 0.5) * 230 + 14 * sn(t, 1.5, rnd(i))];
      if (u > 1) return null;
      if (u < 0) return <Sugar key={i} t={t} x={wait[0]} y={wait[1]} s={1.35} seed={i} feel="go" look={0.9} a={10 * sn(t, 1.9, rnd(i))} />;
      const [x, y] = through(u, i % 3),
        k = cl(u / 0.2);
      return <Sugar key={i} t={t} x={mix(wait[0], x, k)} y={mix(wait[1], y, k)} s={1.35} seed={i} a={u * 200} />;
    });
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s9"
        shots={[
          {
            a: 0,
            C: () => (
              <g>
                <World id="garden" v={v1}>
                  <Ride t={t} k={RIVER} n={26} v={0.045} s={0.95} b={0.93} spread={44} draw={(i, x, y, s, r) => (i % 3 === 1 ? <Sugar t={t} x={x} y={y} s={s * 1.2} seed={i} a={r} /> : i % 5 === 2 ? <Salt t={t} x={x} y={y} s={s * 1.2} seed={i} a={r} /> : drift(t)(i, x, y, s, r))} />
                </World>
                <Pop t={t} a={wd(9, 'tubule') - 0.1} b={wh + 0.35} x={1330} y={220} s={128}>
                  TUBULE
                </Pop>
              </g>
            ),
          },
          {
            a: wh,
            k: 'zoom',
            x: 1100,
            y: 700,
            C: () => (
              <g>
                <Bend
                  t={t}
                  v={v2}
                  open={(i) => pr(t, st - 0.15 + i * 0.05, st + 0.15 + i * 0.05, back)}
                  stream={<Ride t={t} k={CREEK} n={9} v={0.07} s={0.9} b={0.86} spread={56} draw={(i, x, y, s, r) => (i % 3 === 0 ? <Laddu t={t} x={x} y={y - 14 * s} s={s} /> : i % 3 === 1 ? <Sugar t={t} x={x} y={y} s={s * 1.4} seed={i} a={r} /> : <Salt t={t} x={x} y={y} s={s * 1.4} seed={i} a={r} />)} />}
                >
                  {[[250, 1010, 1], [430, 960, 0.9], [610, 925, 0.8]].map(([x, y, s], i) => (
                    <Porter key={i} t={t} x={x} y={y} s={s * 1.25} seed={i + 20} feel="go" look={0.9} hands={[[-40, -30], [58, -64 + 14 * sn(t, 0.7, i * 0.2)]]} />
                  ))}
                </Bend>
                <Tag t={t} a={st + 0.2} b={inn + 0.1} x={1440} y={70} s={36}>
                  the first bend (PCT)
                </Tag>
              </g>
            ),
          },
          {
            a: inn,
            k: 'iris',
            C: () => (
              <g>
                {cut(inn, true)}
                {sweets(su - 1.6, bl + 0.2, 21)}
                {t > su && <BigArrow t={t} a={su} y={750} />}
              </g>
            ),
          },
          {
            a: la,
            k: 'iris',
            C: () => {
              const wr = cl(Math.sin(pr(t, ho + 0.3, wd(9, 'damp') + 0.3, lin) * Math.PI * 3)),
                dr = pr(t, ho + 0.4, wd(9, 'damp') + 0.3);
              return (
                <Salon t={t} v={cam(t, [[la, 960, 560, 1.2], [th + 0.4, 900, 580, 1.42]])} m={418}>
                  <Folk t={t} id="doubt" x={1390} y={1090} k={0.62} flip look={t > wd(9, 'slightly') ? 'worry' : 'happy'} lx={0.8} ly={0.25} />
                  <Folk t={t} id="present" x={570} y={1100} k={0.64} look="happy" lx={0.9}>
                    <g transform="translate(700 505)">
                      <path d="M-96 14Q-60 -16 0 -12Q60 -16 96 14Q60 40 0 38Q-60 40 -96 14Z" fill="#7fb6a8" stroke={INKY} strokeWidth={6} />
                      <Laddu t={t} x={0} y={-64} s={1.35} damp={1} sq={wr} a={6 * sn(t, 1.1)} feel={t > wd(9, 'slightly') ? 'wait' : 'smug'} />
                    </g>
                  </Folk>
                  <ellipse cx={776} cy={1060} rx={66 * dr} ry={11 * dr} fill={WATER} stroke="#fff" strokeWidth={4} opacity={0.9} />
                </Salon>
              );
            },
          },
          {
            a: th,
            k: 'iris',
            c: '#f58a7c',
            C: () => (
              <g>
                {cut(th, false)}
                {[...Array(12)].map((_, i) => {
                  const u = (t - th + 0.6 - i * 0.2) / 1.15,
                    [x, y] = through(cl(u), i % 3);
                  return u > 0 && u < 1 ? <Salt key={i} t={t} x={x} y={y} s={1.35} seed={i} feel="go" look={0.9} /> : null;
                })}
                <BigArrow t={t} a={th + 0.15} y={420} />
                <BigArrow t={t} a={th + 0.3} y={750} />
                <Pop t={t} a={re - 0.08} x={960} y={1000} s={132} c={GOLD}>
                  REABSORPTION
                </Pop>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};
/** a big arrow through the wall: out of the channel into the blood, or (into) the other way round */
const BigArrow: React.FC<{t: number; a: number; y: number; into?: boolean; c?: string; h?: number}> = ({t, a, y, into, c = '#fff', h = 26}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.5, eo),
    x0 = into ? 1330 : 540,
    d = into ? -1 : 1,
    l = 790 * p,
    f = 10 * sn(t, 0.9);
  return (
    <g transform={`translate(${x0 + f * d} ${y}) scale(${d} 1)`} strokeLinejoin="round">
      <path d={`M0 ${-h}H${l}V${-h * 2.3}L${l + h * 2.9} 0L${l} ${h * 2.3}V${h}H0Q-14 0 0 ${-h}Z`} fill={c} stroke={INKY} strokeWidth={7} />
    </g>
  );
};

/* 10  They carry back salt too. But nobody can carry water ... Most of the water comes home. */
const S10: React.FC<T> = ({t}) => {
  const sa = wd(10, 'salt') - 0.1,
    bu = wd(10, 'But') - 0.12,
    it = wd(10, 'It') - 0.12,
    fo = wd(10, 'follows'),
    os = wd(10, 'osmosis') - 0.1,
    mo = wd(10, 'Most') - 0.15,
    ho = wd(10, 'home');
  const v1 = cam(t, [[L(10) - 0.4, 760, 640, 1.25], [bu, 620, 660, 1.4]]);
  const lift = (d: number) => (d < 0 ? 0 : d < 0.45 ? eio(d / 0.45) : d < 0.95 ? 1 : cl(1 - (d - 0.95) * 5)),
    d1 = t - wd(10, 'nobody') + 0.1,
    d2 = d1 - 1.05,
    up = Math.max(lift(d1), lift(d2)),
    left = d1 > 1.02 ? 1 - cl((d2 - 0.3) / 0.6) : 1 - cl((d1 - 0.3) / 0.6);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s10"
        shots={[
          {
            a: 0,
            C: () => (
              <Bend t={t} v={v1} stream={<Ride t={t} k={CREEK} n={10} v={0.07} b={0.86} spread={56} draw={(i, x, y, s, r) => (i % 4 === 1 ? <Urea t={t} x={x} y={y} s={s * 1.3} seed={i} a={r} /> : <Salt t={t} x={x} y={y} s={s * 1.4} seed={i} a={r} />)} />}>
                {[[250, 1030, 1.35], [470, 975, 1.2], [670, 935, 1.05]].map(([x, y, s], i) => {
                  const T0 = 0.95,
                    u = (((t - sa + i * 0.31) / T0) % 1 + 1) % 1,
                    h: [number, number] = u < 0.35 ? [64, -40] : u < 0.55 ? [mix(64, -10, (u - 0.35) / 0.2), mix(-40, -180, (u - 0.35) / 0.2)] : [mix(-10, 64, (u - 0.55) / 0.45), mix(-180, -40, (u - 0.55) / 0.45)];
                  const f = cl((u - 0.5) / 0.5),
                    [hx, hy, hs] = HAT[[2, 3, 6][i]];
                  return (
                    <g key={i}>
                      {u > 0.5 && <Salt t={t} x={mix(x - 10 * s, hx, f)} y={mix(y - 190 * s, hy, f) - 190 * Math.sin(f * Math.PI)} s={mix(1.3, 0.8 * hs, f)} a={-300 * f} seed={i} feel="shock" />}
                      <Porter t={t} x={x} y={y} s={s} seed={i + 20} feel="go" look={u < 0.4 ? 0.9 : -0.4} hands={[[-34, -34], h]}>
                        {u < 0.5 && u > 0.08 && <Salt t={t} x={h[0] + 8} y={h[1] - 22} s={0.95} seed={i} />}
                      </Porter>
                    </g>
                  );
                })}
              </Bend>
            ),
          },
          {
            a: bu,
            k: 'cut',
            C: () => (
              <Bend t={t} v={cam(t, [[bu, 760, 760, 1.6], [it, 780, 740, 1.75]])}>
                <Porter t={t} x={470} y={985} s={1.25} seed={23} feel={up > 0.5 ? 'shock' : 'wait'} look={0.9} />
                <Porter t={t} x={760} y={1000} s={1.9} seed={21} feel={left < 0.4 && up > 0 ? 'sad' : up > 0.3 ? 'joy' : 'stern'} look={0.6} ly={up > 0.3 ? -0.2 : 0.7} hands={[[mix(30, -36, up), mix(-20, -58, up)], [mix(66, 42, up), mix(-20, -60, up)]]}>
                  {up > 0.05 && (
                    <g>
                      <path transform={`translate(4 ${mix(-34, -60, up)}) scale(${Math.max(0.01, left)})`} d="M-40 0Q-44 -34 -14 -36Q6 -58 26 -36Q52 -30 42 0Q0 24 -40 0Z" fill="url(#gDrop)" stroke="#1f5f8c" strokeWidth={3} />
                      {left < 1 &&
                        left > 0 &&
                        [-26, -6, 14, 32].map((q, i) => {
                          const p = (t * 2.6 + i * 0.27) % 1;
                          return <path key={i} transform={`translate(${q} ${mix(-52, 6, p)})`} d="M0 -14Q9 2 0 9Q-9 2 0 -14Z" fill={WATER} stroke="#1f5f8c" strokeWidth={2} />;
                        })}
                    </g>
                  )}
                </Porter>
              </Bend>
            ),
          },
          {
            a: it,
            k: 'iris',
            C: () => {
              const go = pr(t, it + 0.1, mo + 0.6, lin);
              return (
                <g>
                  <WallCut t={t} v={{cx: 960, cy: 540, z: 1.03 + 0.04 * go, r: 0}} signs={it + 0.2} pumps={0}>
                    {[230, 480, 730, 960].map((y, r) => (
                      <g key={r}>
                        {/* the salt walks off; the water gets up and walks after it */}
                        {[0, 1].map((i) => {
                          const x = mix(640, 1660, go * 0.95) + i * 120 + r * 34 - 20;
                          return <Salt key={i} t={t} x={x} y={y} s={1.5} seed={r * 3 + i} legs={1} feel="stern" look={0.9} />;
                        })}
                        {[0, 1, 2, 3].map((i) => {
                          const g = pr(t, fo - 0.1 + i * 0.12 + r * 0.05, mo + 0.7, lin),
                            x = mix(430 - i * 105, 1500 - i * 118, g) + r * 20;
                          return <Dew key={i} t={t} x={x} y={y + 6} s={1.45} seed={r * 5 + i} legs={g > 0.01 ? 1 : 0} feel={g > 0.01 ? 'joy' : 'wait'} look={0.9} />;
                        })}
                      </g>
                    ))}
                  </WallCut>
                  <Pop t={t} a={os} b={mo + 0.1} x={960} y={606} s={130} c={GOLD}>
                    OSMOSIS
                  </Pop>
                </g>
              );
            },
          },
          {
            a: mo,
            k: 'iris',
            x: 960,
            y: 640,
            C: () => <RoofTank t={t} v={cam(t, [[mo, 960, 560, 1.12], [L(11) + 0.4, 960, 600, 1.34]])} lv={kf(t, [[mo + 0.1, 0.02], [ho + 0.35, 0.66]], eio)} march={1} left={<Folk t={t} id="tidy" x={430} y={1080} k={0.6} look="happy" lx={0.9} />} />,
          },
        ]}
      />
    </g>
  );
};
/** the tank on the roof; march = drops walk along the balustrade and jump in */
const RoofTank: React.FC<{t: number; v: View; lv: number; march?: number; ring?: number; left?: any; children?: any}> = ({t, v, lv, march = 0, ring = 0, left, children}) => (
  <World id="roof" v={v}>
    <Shimmer t={t} x0={700} x1={1500} y0={600} y1={690} n={30} c="#fff" o={0.6} />
    <Tank t={t} x={960} y={786} s={1.05} lv={lv} ring={ring} />
    {march > 0 &&
      [...Array(11)].map((_, i) => {
        const u = (t * 0.42 + i / 11) % 1,
          x = u < 0.8 ? mix(1990, 1262, u / 0.8) : mix(1262, 1040, (u - 0.8) / 0.2),
          j = cl((u - 0.8) / 0.2);
        return <Dew key={i} t={t} x={x} y={u < 0.8 ? (x < 1370 ? 646 : 668) : mix(646, 500, j) - 800 * j * (1 - j)} s={1} seed={i} legs={u < 0.8 ? 1 : 0} feel={j > 0 ? 'joy' : 'go'} look={-0.9} a={-60 * j} />;
      })}
    {left}
    {children}
  </World>
);

/* 11  Urea, a waste, is not on the list ... Extra acid is thrown in late. That is secretion. */
const S11: React.FC<T> = ({t}) => {
  const no = wd(11, 'not') - 0.05,
    so = wd(11, 'Some') - 0.12,
    th = wd(11, 'The', 2) - 0.12,
    gr = wd(11, 'grey'),
    ex = wd(11, 'Extra') - 0.12,
    ac = wd(11, 'acid'),
    se = wd(11, 'secretion') - 0.1,
    shrug = pr(t, no, no + 0.3);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s11"
        shots={[
          {
            a: 0,
            C: () => (
              <g>
                <Bend
                  t={t}
                  v={cam(t, [[L(11) - 0.4, 960, 700, 1.3], [so, 860, 720, 1.5]])}
                  porter={(i) => <Porter t={t} x={0} y={84} s={0.95} half seed={i} feel={shrug > 0.5 ? 'smug' : 'wait'} look={HAT[i][0] > 1300 ? -0.8 : 0.8} ly={shrug > 0.5 ? -0.9 : 0.5} hands={shrug > 0.5 ? [[-50, -70], [50, -70]] : [[-44, -46], [44, -46]]} />}
                  stream={<Ride t={t} k={CREEK} n={8} v={0.09} b={0.84} spread={40} draw={(i, x, y, s, r) => <Urea t={t} x={x} y={y} s={s * 2} seed={i} a={r} feel={i % 3 ? 'sleep' : 'go'} />} />}
                >
                  <Porter t={t} x={600} y={990} s={1.75} seed={21} feel={shrug > 0.5 ? 'stern' : 'wait'} look={shrug > 0.5 ? 0.9 : -0.6} ly={0.5} hands={[[-54, -60], [mix(30, 66, shrug), mix(-50, -92, shrug)]]}>
                    <Sheet t={t} x={-66} y={-92} s={0.4} a={-6} />
                  </Porter>
                </Bend>
                <Pop t={t} a={wd(11, 'Urea') - 0.05} b={so + 0.1} x={1330} y={200} s={130} c="#fff0a0">
                  UREA
                </Pop>
              </g>
            ),
          },
          {
            a: so,
            k: 'cut',
            C: () => {
              const g = pr(t, so - 0.1, th + 0.5, lin);
              return (
                <WallCut t={t} v={{cx: 960, cy: 540, z: 1.12, r: 0}} pumps={0} signs={so}>
                  {[...Array(7)].map((_, i) => (
                    <Urea key={'r' + i} t={t} x={90 + rnd(i * 3) * 380} y={200 + i * 130 + 60 * g} s={1.7} seed={i} />
                  ))}
                  {[330, 690].map((y, i) => (
                    <g key={i} transform={`translate(${mix(420, 1330, g) + i * 70} ${y})`}>
                      <path d="M-70 6Q-40 26 -14 8" stroke={INKY} strokeWidth={7} fill="none" strokeLinecap="round" />
                      <Dew t={t} x={24} y={0} s={1.9} seed={i} legs={1} look={0.9} />
                      <Urea t={t} x={-98} y={0} s={1.7} seed={i + 9} feel="joy" a={8 * sn(t, 0.7)} />
                    </g>
                  ))}
                </WallCut>
              );
            },
          },
          {
            a: th,
            k: 'iris',
            C: () => {
              const q = mix(0.42, 0.66, pr(t, th - 0.3, ex + 0.6, lin)),
                [sx, sy] = RIVER.at(q);
              return (
                <World id="garden" v={cam(t, [[th, 900, 640, 1.35], [gr, 860, 700, 1.6], [ex + 0.4, 900, 720, 1.66]])}>
                  <Ride t={t} k={RIVER} n={9} v={0.03} s={1.35} b={0.93} spread={36} draw={(i, x, y, s, r) => (Math.abs(x - sx) < 110 && Math.abs(y - sy) < 90 ? null : <Urea t={t} x={x} y={y} s={s * 1.25} seed={i} a={r} />)} />
                  <Sock t={t} x={sx} y={sy - 6} s={1.05} a={-84 + 6 * sn(t, 1.8)} wave feel="joy" />
                  <Folk t={t} id="list" x={470} y={1130} k={0.5} look="stern" lx={0.9} ly={0.2}>
                    <Sheet t={t} x={252} y={450} s={1.35} />
                    <GloveOver />
                  </Folk>
                </World>
              );
            },
          },
          {
            a: ex,
            k: 'iris',
            C: () => (
              <g>
                <WallCut t={t} v={{cx: 960, cy: 540, z: 1.03 + 0.03 * pr(t, ex, ex + 4, lin), r: 0}} signs={ex + 0.2} spin={-t * 0.7}>
                  {null}
                </WallCut>
                {[...Array(12)].map((_, i) => {
                  const u = (t - (ac - 0.35) - i * 0.17) / 1.25;
                  if (u > 1.9) return null;
                  if (u < 0) return <Acid key={i} t={t} x={1330 + rnd(i * 3) * 330} y={PY[i % 3] + (rnd(i * 5) - 0.5) * 200} s={1.35} seed={i} />;
                  const [x, y] = through(1 - cl(u), i % 3);
                  return <Acid key={i} t={t} x={x - 150 * Math.max(0, u - 1)} y={y + 260 * Math.max(0, u - 1)} s={1.35} seed={i} />;
                })}
                <BigArrow t={t} a={wd(11, 'thrown')} y={420} into c="#ffb45a" />
                <BigArrow t={t} a={wd(11, 'thrown') + 0.2} y={750} into c="#ffb45a" />
                <Pop t={t} a={se} x={960} y={1000} s={132} c={GOLD}>
                  SECRETION
                </Pop>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 12  But dozens of litres a day are still in the channel ... the loop of Henle. */
const Desk: React.FC<{t: number; x: number; y: number; s: number; up: number; seed: number}> = ({t, x, y, s, up, seed}) => (
  <g>
    <Porter t={t} x={x} y={y - 40 * s} s={s} half seed={seed} feel={up > 0.5 ? 'shock' : 'wait'} ly={up > 0.5 ? -0.4 : 0.7} hands={[[-30, -40], [mix(30, 42, up), mix(-40, -196 + 8 * sn(t, 0.35, seed * 0.3), up)]]} />
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-74 -62L-84 6M74 -62L84 6" stroke={INKY} strokeWidth={13} />
      <path d="M-74 -62L-84 6M74 -62L84 6" stroke="#c98a4e" strokeWidth={6} />
      <path d="M-86 -76H86L98 -52H-98Z" fill="#e2a96c" stroke={INKY} strokeWidth={5} />
      <path d="M-30 -73H22L26 -58H-32Z" fill="#fffaf0" stroke={INKY} strokeWidth={2.5} />
    </g>
  </g>
);
const DeepNotes: React.FC<{t: number; a: number; b?: number}> = ({t, a, b}) => (
  <g>
    <Tag t={t} a={a} b={b} x={300} y={250} s={30} c="#a0522d">
      cortex
    </Tag>
    <Tag t={t} a={a + 0.1} b={b} x={300} y={560} s={30} c="#a63a4c">
      medulla
    </Tag>
  </g>
);
const S12: React.FC<T> = ({t}) => {
  const st = wd(12, 'Stop') - 0.12,
    ex = wd(12, 'exam'),
    so = wd(12, 'So') - 0.12,
    di = wd(12, 'dives'),
    me = wd(12, 'medulla'),
    tu = wd(12, 'turns'),
    cb = wd(12, 'climbs'),
    lo = wd(12, 'loop') - 0.2,
    he = wd(12, 'Henle') - 0.55;
  const p = kf(t, [[so, NQ.down * 0.35], [di, NQ.down * 0.8], [tu - 0.1, NQ.turn - 0.03], [cb - 0.25, NQ.turn + 0.03], [wd(12, 'up') + 0.35, NQ.top], [lo + 0.5, 1]], lin),
    [px, py] = NEP.at(p),
    near: View = cam(t, [[0, px + 90, mix(py, 540, 0.12), 1.95]]),
    wide = pr(t, lo, lo + 0.7, eio),
    vv: View = {cx: mix(near.cx, 960, wide), cy: mix(near.cy, 540, wide), z: Math.exp(mix(Math.log(near.z), Math.log(1.05), wide)), r: near.r};
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s12"
        shots={[
          {
            a: 0,
            C: () => (
              <World id="garden" v={cam(t, [[L(12) - 0.4, 960, 600, 1.12], [st, 940, 640, 1.3]])}>
                <Ride t={t} k={RIVER} n={7} v={0.03} b={0.93} spread={14} draw={(i, x, y, s, r) => (i % 2 ? <Urea t={t} x={x} y={y} s={s * 1.2} seed={i} a={r} /> : <Dew t={t} x={x} y={y} s={s * 1.5} seed={i} a={r * 0.5} />)} />
                {[0.47, 0.62, 0.77].map((q, i) => {
                  const [x, y, s] = RIVER.at(q + (t - L(12)) * 0.012);
                  return (
                    <g key={i}>
                      <Can x={x} y={y + 40 * s + 5 * sn(t, 1.6, i * 0.3)} s={s * 0.98} a={5 * sn(t, 2.2, i * 0.4)} t={t} feel="smug" />
                      <path d={`M${x - 74 * s} ${y + 32 * s}q${37 * s} ${16 * s} ${74 * s} 0t${74 * s} 0V${y + 52 * s}H${x - 74 * s}Z`} fill="#62bfe4" />
                      <path d={`M${x - 78 * s} ${y + 32 * s}q${39 * s} ${16 * s} ${78 * s} 0t${78 * s} 0`} stroke="#fff" strokeWidth={6 * s} fill="none" strokeLinecap="round" />
                    </g>
                  );
                })}
              </World>
            ),
          },
          {
            a: st,
            k: 'iris',
            C: () => (
              <Salon t={t} v={cam(t, [[st, 960, 560, 1.1], [so + 0.4, 960, 600, 1.24]])} m={414} blur>
                <Folk t={t} id="shock" x={960} y={1010} k={0.56} look={t > ex ? 'shock' : 'worry'} />
                {[[330, 900, 1.15], [660, 880, 1.1], [1260, 880, 1.1], [1590, 900, 1.15], [230, 1100, 1.5], [720, 1110, 1.5], [1210, 1110, 1.5], [1690, 1100, 1.5]].map(([x, y, s], i) => (
                  <Desk key={i} t={t} x={x} y={y} s={s} seed={i + 3} up={popIn(t, wd(12, 'never') + rnd(i) * 0.35, 0.3)} />
                ))}
              </Salon>
            ),
          },
          {
            a: so,
            k: 'iris',
            C: () => (
              <g>
                <World id="deep" v={vv}>
                  <Garden t={t} g={0.34} />
                  <Nephron t={t} draw={Math.max(0.02, p)} grains={0.6} />
                  {p < 0.99 && (
                    <g>
                      <Foam t={t} x={px} y={py} w={56} />
                      <Dew t={t} x={px} y={py - 6} s={1.15} feel="joy" a={12 * sn(t, 0.6)} />
                    </g>
                  )}
                  {/* halfway down, a signpost that does not know either */}
                  <g transform="translate(640 700)" strokeLinejoin="round">
                    <path d="M0 0V150" stroke={INKY} strokeWidth={15} strokeLinecap="round" />
                    <path d="M0 0V150" stroke="#c98a4e" strokeWidth={8} strokeLinecap="round" />
                    <path d="M-66 -46H40L70 -12L40 22H-66Z" fill="#e2a96c" stroke={INKY} strokeWidth={5} />
                    <g transform="translate(-10 -14)">
                      <Mug2 t={t} />
                    </g>
                  </g>
                </World>
                <Tag t={t} a={me - 0.05} b={lo} x={1500} y={300} s={66} c="#a63a4c">
                  the medulla
                </Tag>
                <Pop t={t} a={he} x={1420} y={520} s={104} c={GOLD}>
                  LOOP OF
                </Pop>
                <Pop t={t} a={he + 0.2} x={1420} y={650} s={104} c={GOLD}>
                  HENLE
                </Pop>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};
const Mug2: React.FC<T> = ({t}) => (
  <g stroke={INKY} strokeLinecap="round" fill="none">
    {[-14, 14].map((d) => (
      <g key={d}>
        <circle cx={d} cy={-3} r={8} fill="#fff" strokeWidth={2.4} />
        <circle cx={d + 3 * sn(t, 1.3)} cy={-4} r={3.4} fill={INKY} stroke="none" />
      </g>
    ))}
    <path d="M-7 13q5 -5 8 0t8 0" strokeWidth={3.4} />
  </g>
);

/* 13  Going down, it lets out water, not salt. Going up, salt, not water ... "for nothing?" */
const S13: React.FC<T> = ({t}) => {
  const dn = wd(13, 'down'),
    ou = wd(13, 'out'),
    no1 = wd(13, 'not'),
    up = wd(13, 'Going', 2) - 0.25,
    sa = wd(13, 'salt', 2),
    no2 = wd(13, 'not', 2),
    so = wd(13, 'So') - 0.15,
    wa = wd(13, 'watery') - 0.1,
    al = wd(13, 'All') - 0.12,
    nt = wd(13, 'nothing');
  const v = cam(t, [[L(13) - 0.4, 860, 540, 1.1], [dn + 0.2, 790, 660, 1.75], [up, 800, 680, 1.8], [up + 0.6, 950, 660, 1.8], [so, 960, 620, 1.8], [so + 0.8, 1010, 250, 1.75], [al, 1010, 260, 1.8]]);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s13"
        shots={[
          {
            a: 0,
            C: () => (
              <g>
                <World id="deep" v={v}>
                  <Garden t={t} g={0.34 + 0.12 * pr(t, sa, so)} />
                  <Nephron t={t} thin={pr(t, ou - 0.2, up)} />
                  {/* the way down: water steps out through the wall, salt knocks and stays */}
                  {[...Array(12)].map((_, i) => {
                    const u = (t - ou + 0.35 - i * 0.16) / 1.7;
                    if (u < 0 || u > 1) return null;
                    const d = i % 2 ? -1 : 1,
                      y = 420 + ((i * 97) % 420);
                    return <Dew key={i} t={t} x={790 + d * mix(8, d > 0 ? 74 : 190, eo(u))} y={y + 14 * u} s={0.75} seed={i} legs={u > 0.25 ? 1 : 0} feel="joy" look={d * 0.8} o={cl((1 - u) * 4)} />;
                  })}
                  {t < up + 0.8 && [470, 600, 730, 850].map((y, i) => <Salt key={i} t={t} x={790 + 9 * sn(t, 0.55, i * 0.27)} y={y + ((t * 22 + i * 9) % 40)} s={0.62} seed={i} feel={t > no1 ? 'stern' : 'wait'} />)}
                  {/* the way up: salt marches out, the water leans on the wall */}
                  {[...Array(14)].map((_, i) => {
                    const u = (t - sa + 0.45 - i * 0.14) / 1.8;
                    if (u < 0 || u > 1) return null;
                    const d = i % 2 ? 1 : -1,
                      y = 860 - ((i * 89) % 470);
                    return <Salt key={i} t={t} x={930 + d * mix(8, d < 0 ? 68 : 180, eo(u))} y={y + 10 * u} s={0.72} seed={i} legs={u > 0.2 ? 1 : 0} feel="stern" look={d * 0.8} o={cl((1 - u) * 4)} />;
                  })}
                  {t > up - 0.2 && t < so + 0.7 && [820, 700, 580, 460].map((y, i) => <Dew key={i} t={t} x={930 + (i % 2 ? 9 : -9)} y={y - ((t * 22 + i * 9) % 40)} s={0.66} seed={i} feel={t > no2 ? 'sad' : 'wait'} a={i % 2 ? 14 : -14} />)}
                </World>
                <Tag t={t} a={ou - 0.1} b={up + 0.1} x={1570} y={400} s={70} c="#1f6a99">
                  water out
                </Tag>
                <Tag t={t} a={no1} b={up + 0.1} x={1570} y={530} s={48} c="#5a6f86">
                  salt stays in
                </Tag>
                <Tag t={t} a={sa - 0.1} b={so + 0.1} x={1570} y={400} s={70} c="#5a6f86">
                  salt out
                </Tag>
                <Tag t={t} a={no2} b={so + 0.1} x={1570} y={530} s={48} c="#1f6a99">
                  water stays in
                </Tag>
                {t > wa - 0.1 && (
                  <g transform={`translate(420 ${860 + 5 * sn(t, 2)}) scale(${popIn(t, wa)})`}>
                    <Glow x={0} y={-160} r={330} c="#ffffff" o={0.8} />
                    <Tumbler t={t} x={0} y={0} s={2} dots={0} c="#e2f7fe" />
                    <Salt t={t} x={20} y={-120} s={1} feel="wait" />
                  </g>
                )}
                <Tag t={t} a={wa + 0.1} b={al + 0.1} x={420} y={960} s={58} c="#1f6a99">
                  watery again
                </Tag>
              </g>
            ),
          },
          {
            a: al,
            k: 'iris',
            C: () => (
              <World id="garden" v={cam(t, [[al, 860, 600, 1.2], [L(14) + 0.3, 760, 590, 1.34]])}>
                <Folk t={t} id="doubt" x={560} y={1130} k={0.66} look="worry" say={(t > al && t < wd(13, 'that') + 0.3) || (t > wd(13, 'for') - 0.05 && t < nt + 0.45)} />
                <Bubble id="b13" x={1160} y={470} w={540} h={490} p={popIn(t, al + 0.15, 0.4)} tx={700} ty={420}>
                  <rect x={-330} y={-300} width={660} height={600} fill="#ffe3d6" />
                  <g transform="translate(0 20) scale(.62)" fill="none" strokeLinecap="round">
                    {[['#1f6a99', 84], ['#eaf8ff', 70], [WATER, 44]].map(([c, w]) => (
                      <path key={c} d="M-330 -210H-120V170Q-120 260 0 260T120 170V-210H330" stroke={c as string} strokeWidth={w as number} strokeLinejoin="round" />
                    ))}
                  </g>
                  <Loopers t={t} />
                </Bubble>
              </World>
            ),
          },
        ]}
      />
    </g>
  );
};
/** one drop goes all the way down and all the way up again, and is not amused */
const LP = track([[-230, -110, 1], [-90, -108, 1], [-74, -90, 1], [-74, 100, 1], [-50, 160, 1], [0, 180, 1], [50, 160, 1], [74, 100, 1], [74, -90, 1], [90, -108, 1], [230, -110, 1]]);
const Loopers: React.FC<T> = ({t}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const [x, y] = LP.at((t * 0.2 + i / 3) % 1);
      return <Dew key={i} t={t} x={x} y={y} s={0.85} seed={i} feel="stern" />;
    })}
  </g>
);

/* 14  "Look at the garden," says Mr Rajma. The salt stayed there ... He was setting a trap for it. */
const S14: React.FC<T> = ({t}) => {
  const sa = wd(14, 'The', 2) - 0.12,
    sl = wd(14, 'salt'),
    bo = wd(14, 'bottom') - 0.1,
    fo = wd(14, 'four') - 0.05,
    he = wd(14, 'He') - 0.12,
    hs = wd(14, 'He', 2) - 0.12,
    tr = wd(14, 'trap');
  const g = kf(t, [[sl - 0.1, 0.34], [wd(14, 'there') + 0.6, 1]], eio),
    v = cam(t, [[sa, 860, 640, 1.35], [bo - 0.1, 880, 680, 1.4], [bo + 0.5, 960, 540, 1.05], [he, 960, 550, 1.08]]),
    v2 = cam(t, [[hs, 960, 640, 1.2], [tr, 960, 720, 1.4], [tr + 1.4, 1130, 740, 1.62], [L(15) + 0.4, 1180, 720, 1.55]]),
    ghost = pr(t, tr + 1.3, tr + 2.8);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s14"
        shots={[
          {
            a: 0,
            C: () => (
              <World id="garden" v={cam(t, [[L(14) - 0.4, 700, 600, 1.3], [wd(14, 'garden') + 0.3, 900, 600, 1.3], [sa, 1010, 600, 1.34]])}>
                <Ride t={t} k={RIVER} n={8} v={0.03} b={0.93} spread={14} draw={(i, x, y, s, r) => <Dew t={t} x={x} y={y} s={s * 1.3} seed={i} a={r * 0.5} />} />
                <Folk t={t} id="present" x={560} y={1120} k={0.66} look="happy" lx={0.9} say={t < wd(14, 'garden') + 0.35} a={mix(-2, 2, pr(t, L(14), wd(14, 'garden')))} />
                {/* white salt between the flowers: it was there all the time */}
                {[...Array(16)].map((_, i) => {
                  const k = popIn(t, wd(14, 'garden') - 0.2 + i * 0.07);
                  return k > 0 ? <Salt key={i} t={t} x={1090 + ((i * 7) % 16) * 44 + 24 * rnd(i)} y={430 + i * 14 + 14 * rnd(i * 5)} s={(0.55 + 0.034 * i) * k} seed={i} look={-0.7} feel="wait" /> : null;
                })}
              </World>
            ),
          },
          {
            a: sa,
            k: 'iris',
            C: () => (
              <g>
                <World id="deep" v={v}>
                  <Garden t={t} g={g} urea skip={(x) => x > 1330 && t > bo - 0.3} />
                  <Nephron t={t} thin={1} />
                  {[...Array(10)].map((_, i) => {
                    const u = (t - sa - i * 0.17) / 1.6;
                    return u > 0 && u < 1 ? <Salt key={i} t={t} x={930 + mix(8, 170, eo(u)) * (i % 2 ? 1 : -0.38)} y={860 - ((i * 89) % 430)} s={0.72} seed={i} legs={1} o={cl((1 - u) * 4)} /> : null;
                  })}
                  {t > bo - 0.1 && (
                    <g>
                      <g transform={`translate(1480 255) scale(${popIn(t, fo - 0.45)})`}>
                        <Tumbler t={t} x={0} y={0} s={0.98} dots={1} label="300" />
                      </g>
                      <g transform={`translate(1480 905) scale(${popIn(t, bo + 0.05)})`}>
                        <Tumbler t={t} x={0} y={0} s={1.25} dots={4} label="1200" />
                      </g>
                      <path d={`M1480 ${mix(640, 420, pr(t, fo, fo + 0.4))}V640`} stroke={INKY} strokeWidth={22} strokeLinecap="round" opacity={t > fo ? 1 : 0} />
                      <path d={`M1480 ${mix(640, 420, pr(t, fo, fo + 0.4))}V640`} stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={t > fo ? 1 : 0} />
                      {t > fo && <path d="M1452 612L1480 652L1508 612" stroke={INKY} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
                      {t > fo && <path d="M1452 612L1480 652L1508 612" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
                    </g>
                  )}
                  <DeepNotes t={t} a={bo + 0.3} />
                  <Tag t={t} a={bo + 0.5} x={300} y={930} s={27} c="#5a6f86">
                    salt (NaCl) + urea
                  </Tag>
                </World>
                <Pop t={t} a={fo} x={1690} y={560} s={130} c={GOLD}>
                  ×4
                </Pop>
              </g>
            ),
          },
          {
            a: he,
            k: 'iris',
            C: () => (
              <Salon t={t} v={cam(t, [[he, 960, 480, 1.3], [hs + 0.3, 960, 430, 1.5]])} m={414} blur>
                <Folk t={t} id="proud" x={960} y={1330} k={0.86} look="sly" lx={0.6} />
              </Salon>
            ),
          },
          {
            a: hs,
            k: 'iris',
            C: () => (
              <World id="deep" v={v2}>
                <Garden t={t} g={1} urea smile={t > tr - 0.05 ? 1 : 0} />
                {ghost > 0 && (
                  <g fill="none" strokeLinecap="round">
                    <path d={`M${DUCTX - 40} 60V${60 + 1080 * ghost}M${DUCTX + 40} 60V${60 + 1080 * ghost}`} stroke="#fff" strokeWidth={8} strokeDasharray="26 24" strokeDashoffset={-t * 40} />
                  </g>
                )}
                <Nephron t={t} thin={1} />
                {/* one drop has already noticed */}
                <Dew t={t} x={kf(t, [[tr + 0.9, 1010], [tr + 3.4, 1092]], lin)} y={690} s={1.05} legs={t > tr + 0.9 ? 1 : 0} feel={t > tr + 1.2 ? 'go' : 'wait'} look={0.9} />
              </World>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 15  The last channel, the collecting duct, runs down through that salty garden ... home to the blood. */
/** drops leave the stream of the tunnel through door i */
const Leavers: React.FC<{t: number; a: number; n?: number; b?: number}> = ({t, a, n = 26, b = 1e9}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const u = ((t - a) / 1.05 + rnd(i * 3)) % 1,
        st = t - u * 1.05;
      if (t < a || st < a || st > b) return null;
      const k = i % 4,
        [dx, dy, ds] = doorAt(k, i % 3 === 2 ? 1 : -1),
        q = [0.62, 0.36, 0.2, 0.11][k],
        x0 = mix(1533, 764, q * 1.25) + (rnd(i) - 0.5) * 80 * ds,
        y0 = mix(702, 1160, q * 1.25),
        y1 = dy + 62 * ds;
      return <Dew key={i} t={t} x={mix(x0, dx, u)} y={mix(y0, y1, u) - 150 * ds * Math.sin(u * Math.PI)} s={mix(1.25, 0.95, u) * ds} seed={i} feel="joy" look={dx < x0 ? -0.9 : 0.9} a={(dx < x0 ? -1 : 1) * 14} o={cl((1 - u) * 6)} />;
    })}
  </g>
);
const S15: React.FC<T> = ({t}) => {
  const la = wd(15, 'last'),
    co = wd(15, 'collecting') - 0.1,
    ru = wd(15, 'runs'),
    it = wd(15, 'It') - 0.12,
    op = wd(15, 'Open'),
    ou = wd(15, 'out'),
    ho = wd(15, 'home') - 0.3;
  const v = cam(t, [[L(15) - 0.4, 1090, 330, 1.5], [co, 1120, 300, 1.55], [ru, 1130, 500, 1.5], [wd(15, 'garden'), 1130, 740, 1.5], [it + 0.4, 1130, 760, 1.6]]);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s15"
        shots={[
          {
            a: 0,
            C: () => (
              <g>
                <World id="deep" v={v}>
                  <Garden t={t} g={1} urea smile={t > wd(15, 'salty') ? 1 : 0} />
                  <Nephron t={t} thin={1} duct={kf(t, [[la - 0.2, 0.02], [co, 0.28], [wd(15, 'garden'), 1]], eio)} />
                  <Tag t={t} a={la + 0.1} b={ru + 0.3} x={1026} y={290} s={22} c="#1f6a99">
                    DCT
                  </Tag>
                </World>
                <Pop t={t} a={co} b={it + 0.1} x={1560} y={440} s={92} c={GOLD}>
                  COLLECTING
                </Pop>
                <Pop t={t} a={co + 0.3} b={it + 0.1} x={1560} y={555} s={92} c={GOLD}>
                  DUCT
                </Pop>
              </g>
            ),
          },
          {
            a: it,
            k: 'zoom',
            x: 1060,
            y: 540,
            C: () => (
              <Tunnel t={t} v={cam(t, [[it, 1000, 560, 1.2], [op, 900, 560, 1.06], [ho + 0.3, 860, 560, 1.14]])} open={(i) => pr(t, op + i * 0.13, op + i * 0.13 + 0.4, back)} w={kf(t, [[ou - 0.3, 0.95], [ho + 0.4, 0.5]])} c={WATER} face={(i, s) => (s < 0 && i < 3 ? (t > op - 0.3 ? 'shock' : 'sleep') : undefined)}>
                <Leavers t={t} a={op + 0.45} />
              </Tunnel>
            ),
          },
          {
            a: ho,
            k: 'iris',
            C: () => (
              <g>
                <World id="deep" v={cam(t, [[ho, 1240, 700, 1.65], [L(16) + 0.4, 1290, 520, 1.6]])}>
                  <Garden t={t} g={1} urea smile={1} skip={(x) => x > 1240 && x < 1470} />
                  <Vessel t={t} x={1390} y0={-60} y1={1140} w={96} drops={1} />
                  <Nephron t={t} thin={1} duct={1} end={[18, '#f4e6a0']} />
                  {[...Array(14)].map((_, i) => {
                    const u = (t * 0.75 + rnd(i * 3)) % 1;
                    return <Dew key={i} t={t} x={mix(DUCTX + 30, 1350, u)} y={470 + i * 42} s={0.8} seed={i} legs={1} feel="joy" look={0.9} o={cl((1 - u) * 6) * cl(u * 6)} />;
                  })}
                </World>
                <Tag t={t} a={wd(15, 'blood') - 0.1} x={1610} y={200} s={52} c="#8c2a35">
                  the blood
                </Tag>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 16  Who opens the doors? Your brain ... Drink plenty, ADH falls, and the doors shut. */
const Office: React.FC<{t: number; v: View; lv: number; feel: Feel; arm?: number; look?: number; children?: any; glass?: boolean}> = ({t, v, lv, feel, arm = 0, look = 0.7, children, glass}) => (
  <World id="roof" v={v}>
    <Shimmer t={t} x0={700} x1={1500} y0={600} y1={690} n={30} c="#fff" o={0.6} />
    <Tank t={t} x={1120} y={790} s={0.86} lv={lv} />
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={560} cy={1006} rx={330} ry={24} fill="#3a2040" opacity={0.2} />
      <path d="M430 1000V330" stroke={INKY} strokeWidth={20} />
      <path d="M430 1000V330" stroke="#fffaf0" strokeWidth={10} />
      <path d={`M130 470Q150 300 430 270Q710 300 730 470Q680 430 630 466Q580 430 530 466Q480 430 430 466Q380 430 330 466Q280 430 230 466Q180 430 130 470Z`} fill="#fffaf0" stroke={INKY} strokeWidth={6} />
      <path d="M230 466Q260 330 430 270Q360 340 330 466Q280 430 230 466ZM530 466Q500 340 430 270Q600 330 630 466Q580 430 530 466Z" fill={RED} stroke={INKY} strokeWidth={4} />
    </g>
    <Brain t={t} x={500} y={884} s={1.35} feel={feel} look={look} arm={arm} />
    <g strokeLinejoin="round">
      <path d="M320 880V1000M700 880V1000" stroke={INKY} strokeWidth={24} />
      <path d="M320 880V1000M700 880V1000" stroke="#c98a4e" strokeWidth={13} />
      <rect x={280} y={852} width={460} height={34} rx={9} fill="#e2a96c" stroke={INKY} strokeWidth={6} />
      <rect x={330} y={835} width={90} height={18} rx={3} fill="#fffaf0" stroke={INKY} strokeWidth={4} />
    </g>
    {glass && <Tumbler t={t} x={672} y={852} s={0.72} dots={0} c={WATER} />}
    {/* the way into the blood: a red pipe beside the desk */}
    <path d="M800 1100V830" stroke="#7c1a26" strokeWidth={92} />
    <path d="M800 1100V830" stroke="#df4b4d" strokeWidth={74} />
    <ellipse cx={800} cy={830} rx={46} ry={14} fill="#a81f2e" stroke="#7c1a26" strokeWidth={7} />
    {children}
  </World>
);
const S16: React.FC<T> = ({t}) => {
  const br = wd(16, 'brain'),
    sh = wd(16, 'short'),
    se = wd(16, 'sends'),
    ad = wd(16, 'ADH') - 0.1,
    th = wd(16, 'The', 2) - 0.12,
    op = wd(16, 'open'),
    co = wd(16, 'concentrated') - 0.1,
    dr = wd(16, 'Drink') - 0.12,
    fa = wd(16, 'falls'),
    ds = wd(16, 'doors', 3) - 0.35,
    shut = wd(16, 'shut');
  const v = cam(t, [[L(16) - 0.4, 900, 560, 1.12], [br, 560, 640, 1.7], [sh - 0.2, 600, 640, 1.66], [sh + 0.4, 900, 620, 1.3], [se, 680, 660, 1.5], [th, 700, 680, 1.62]]);
  const u = (i: number) => cl((t - se - i * 0.42) / 0.75);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s16"
        shots={[
          {
            a: 0,
            C: () => (
              <g>
                <Office t={t} v={v} lv={kf(t, [[wd(16, 'When'), 0.66], [sh + 0.6, 0.6]])} feel={t > sh ? 'stern' : t > br - 0.1 ? 'joy' : 'wait'} arm={t > se - 0.2 ? Math.abs(sn(t - se, 0.84)) : 0} look={0.8}>
                  {[0, 1, 2].map((i) => {
                    const q = u(i);
                    return q > 0 && q < 1 ? <Envelope key={i} t={t} x={mix(640, 800, q)} y={mix(770, 840, q) - 160 * q * (1 - q) * 2} s={mix(0.75, 0.6, q)} a={q * 30} /> : null;
                  })}
                  <path d="M763 836A37 11 0 0 0 837 836V900H763Z" fill="#df4b4d" />
                </Office>
                <Pop t={t} a={ad} b={th + 0.2} x={1190} y={150} s={170} c={GOLD}>
                  ADH
                </Pop>
              </g>
            ),
          },
          {
            a: th,
            k: 'iris',
            C: () => {
              const c = pr(t, op + 0.4, co + 0.2);
              return (
                <g>
                  <Tunnel t={t} v={cam(t, [[th, 960, 560, 1.06], [dr + 0.3, 900, 590, 1.18]])} open={(i) => pr(t, op - 0.15 + i * 0.16, op + 0.25 + i * 0.16, back)} w={mix(0.95, 0.24, c)} c={mixc(mixc(WATER, '#e8f4f4', cl(c * 2)), DEEP, cl(c * 2 - 1))}>
                    <Leavers t={t} a={op + 0.2} b={co + 0.4} />
                    {[0, 1, 2].map((i) => {
                      const [x, y, s] = doorAt(i),
                        q = cl((t - th - 0.05 - i * 0.12) / 0.45);
                      return q < 1 ? <Envelope key={i} t={t} x={mix(x + 340 * s, x, q)} y={y - 120 * s * (1 - q)} s={0.9 * s} a={10} /> : null;
                    })}
                  </Tunnel>
                  <Tag t={t} a={co} b={dr + 0.1} x={1010} y={130} s={64} c="#8a5a10">
                    doors open: little, dark urine
                  </Tag>
                </g>
              );
            },
          },
          {
            a: dr,
            k: 'iris',
            C: () => (
              <g>
                <Office t={t} v={cam(t, [[dr, 700, 620, 1.36], [ds + 0.3, 740, 620, 1.3]])} lv={0.66} feel="joy" look={0.2} glass>
                  <Envelope t={t} x={375} y={818} s={0.42} a={-4} />
                </Office>
                <g opacity={t > wd(16, 'ADH', 2) - 0.1 ? 1 : 0}>
                  <g transform={`translate(0 ${mix(0, 110, pr(t, fa - 0.1, fa + 0.6))}) `}>
                    <Pop t={t} a={wd(16, 'ADH', 2) - 0.08} x={1130} y={150} s={140} c={GOLD}>
                      ADH
                    </Pop>
                    <path d="M1360 90V200M1322 166L1360 210L1398 166" stroke={INKY} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M1360 90V200M1322 166L1360 210L1398 166" stroke="#fff" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </g>
                </g>
              </g>
            ),
          },
          {
            a: ds,
            k: 'cut',
            C: () => (
              <g>
                <Tunnel t={t} v={knock(cam(t, [[ds, 900, 570, 1.08], [L(17) + 0.4, 900, 580, 1.14]]), t, shut + 0.05, 9)} open={(i, s) => 1 - (i === 1 && s < 0 ? pr(t, shut + 0.4, shut + 0.55, ei) : pr(t, ds + 0.08 + (4 - i) * 0.07, ds + 0.4 + (4 - i) * 0.07, ei))} w={mix(0.24, 1, pr(t, ds + 0.1, shut + 0.4))} c={mixc(DEEP, PALE, pr(t, ds + 0.1, shut + 0.3))} face={(i, s) => (s < 0 && i < 3 ? (i === 1 ? 'shock' : 'sleep') : undefined)} />
                <Tag t={t} a={shut - 0.05} x={1010} y={130} s={64} c="#8a7a2a">
                  doors shut: plenty, pale urine
                </Tag>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 17  But it is five to seven. The tank is still low ... Every door flies open, and the tank sings. */
const S17: React.FC<T> = ({t}) => {
  const th = wd(17, 'The') - 0.12,
    na = wd(17, 'Naina') - 0.12,
    wa = wd(17, 'Water') - 0.12,
    ev = wd(17, 'Every') - 0.12,
    fl = wd(17, 'flies') - 0.05,
    an = wd(17, 'and') - 0.05,
    si = wd(17, 'sings') - 0.1;
  const nx = kfl(t, [[na - 0.1, 180], [wa + 0.4, 1720]]);
  const lv = kf(t, [[an, 0.73], [L(18) - 0.05, 0.97]], eio);
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s17"
        shots={[
          {
            a: 0,
            C: () => <Salon t={t} v={cam(t, [[L(17) - 0.4, 1297, 330, 1.5], [wd(17, 'five'), 1297, 250, 2.1], [th, 1297, 250, 2.2]])} m={415} />,
          },
          {
            a: th,
            k: 'iris',
            C: () => <RoofTank t={t} v={cam(t, [[th, 900, 560, 1.24], [na + 0.4, 880, 560, 1.42]])} lv={0.71 + 0.004 * sn(t, 1.2)} left={<Folk t={t} id="shock" x={470} y={1070} k={0.62} look="worry" lx={0.8} />} />,
          },
          {
            a: na,
            k: 'push',
            C: () => (
              <Salon t={t} v={cam(t, [[na, 760, 580, 1.22], [wa + 0.4, 1100, 580, 1.22]])} m={416} uncle>
                <Folk t={t} id="note" x={nx} y={1040 - 26 * Math.abs(sn(t, 0.62))} k={0.6} look="worry" lx={0.9} a={3 + 2 * sn(t, 0.62)} behind={<Note t={t} x={905} y={110} s={1.05} a={10 + 6 * sn(t, 0.3)} />} />
              </Salon>
            ),
          },
          {
            a: wa,
            k: 'iris',
            C: () => (
              <Salon t={t} v={cam(t, [[wa, 960, 530, 1.14], [ev + 0.4, 960, 510, 1.28]])} m={416} blur>
                <Folk t={t} id="present" x={1500} y={1160} k={0.72} flip look="happy" lx={0.9} />
                <Folk t={t} id="note" x={360} y={1180} k={0.74} look={t > wd(17, 'please') ? 'happy' : 'worry'} lx={0.9} a={1.2 * sn(t, 1.3)} behind={<Note t={t} x={1010} y={150} s={3.1} a={-3 + 1.5 * sn(t, 2.7)} />} />
              </Salon>
            ),
          },
          {
            a: ev,
            k: 'iris',
            C: () => (
              <Tunnel t={t} v={knock(cam(t, [[ev, 940, 570, 1.04], [an + 0.3, 1040, 580, 1.24]]), t, fl, 16)} open={(i) => pr(t, fl + i * 0.03, fl + 0.22 + i * 0.03, back)} w={mix(1, 0.24, pr(t, fl + 0.1, an + 0.2))} c={mixc(PALE, DEEP, pr(t, fl + 0.1, an + 0.2))} face={(i, s) => (s < 0 && i < 3 ? 'shock' : undefined)}>
                {t > fl && <Glow x={mix(1565, 200, cl((t - fl) / 0.5))} y={600} r={760} c="#fffbe0" o={1 - cl((t - fl) / 0.9)} />}
                <Leavers t={t} a={fl + 0.1} n={44} />
                <Folk t={t} id="lever" x={1590} y={1110} k={0.5} flip look="happy" a={-3 * pr(t, fl - 0.1, fl + 0.1)}>
                  <Wheel x={700} y={385} r={138} a={150 * pr(t, fl - 0.15, fl + 0.12)} />
                  <Fists />
                </Folk>
              </Tunnel>
            ),
          },
          {
            a: an,
            k: 'iris',
            C: () => (
              <RoofTank t={t} v={cam(t, [[an, 960, 600, 1.12], [L(18) + 0.4, 960, 590, 1.24]])} lv={lv} march={1} ring={t > si ? cl(1.3 - (t - si) * 0.4) : 0} left={<Folk t={t} id="tidy" x={430} y={1080} k={0.6} look="joy" lx={0.9} />}>
                {[1240, 1440, 1620].map((x, i) => (
                  <Kettle key={i} t={t} x={x} y={1030 - 8 * Math.abs(sn(t, 0.5, i * 0.3)) * (t > si ? 1 : 0)} s={1.1} boil={pr(t, si - 0.1 + i * 0.12, si + 0.2 + i * 0.12)} />
                ))}
                {t > si &&
                  [0, 1, 2].map((i) => {
                    const p = ((t - si) * 0.8 + i / 3) % 1;
                    return <path key={i} d={`M${960 - 215 - p * 90} ${520 - 100 * p}q-22 60 0 120M${960 + 215 + p * 90} ${520 - 100 * p}q22 60 0 120`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={1 - p} />;
                  })}
              </RoofTank>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 18  180 litres went out. Ninety-nine per cent came home. About one and a half leave as urine ... */
const S18: React.FC<T> = ({t}) => {
  const hu = wd(18, 'hundred'),
    ni = wd(18, 'Ninety-nine') - 0.12,
    ho = wd(18, 'home'),
    ab = wd(18, 'About') - 0.12,
    ur = wd(18, 'urine') - 0.1,
    he = wd(18, 'He') - 0.12,
    no = wd(18, 'nothing');
  const [bx, by] = RIVER.at(mix(0.68, 0.83, pr(t, ab, he + 0.6, lin)));
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s18"
        shots={[
          {
            a: 0,
            C: () => (
              <g>
                <Facade t={t} v={cam(t, [[L(18) - 0.4, 960, 620, 1.3], [ni + 0.4, 960, 600, 1.06]])}>
                  <Spill t={t} a={L(18) - 0.5} items={[...Array(9)].map((_, i) => ({at: L(18) - 0.1 + i * 0.17, dx: [-620, 420, -260, 640, 90, -480, 300, -120, 520][i], big: 1.2, dur: 1.6, spin: (i % 2 ? 1 : -1) * 60, draw: (s: number, a: number) => <Can x={0} y={60 * s} s={s} a={a} t={t} feel="joy" />}))} />
                </Facade>
                <Pop t={t} a={hu - 0.1} b={ni + 0.1} x={960} y={170} s={150} c={GOLD}>
                  180 litres
                </Pop>
              </g>
            ),
          },
          {
            a: ni,
            k: 'iris',
            C: () => (
              <g>
                <World id="garden" v={cam(t, [[ni, 1000, 600, 1.12], [ab + 0.4, 800, 500, 1.24]])}>
                  {/* the nine cans walk home over the lawn */}
                  {[...Array(9)]
                    .map((_, i) => {
                      const q = cl(0.05 + i * 0.075 + pr(t, ni, ab + 0.4, lin) * 0.42);
                      return {i, q, p: HOMEWARD.at(q)};
                    })
                    .sort((a, b) => a.p[1] - b.p[1])
                    .map(({i, p: [x, y, s]}) => (
                      <g key={i}>
                        <ellipse cx={x} cy={y + 2} rx={62 * s} ry={9 * s} fill="#2c4a20" opacity={0.25} />
                        <Can x={x} y={y - 6 * s * Math.abs(sn(t, 0.42, rnd(i)))} s={s} t={t} legs={1} feel="joy" a={3 * sn(t, 0.42, rnd(i))} />
                      </g>
                    ))}
                </World>
                <Pop t={t} a={ni + 0.1} b={ab + 0.1} x={1620} y={230} s={190} c={GOLD}>
                  99%
                </Pop>
                <Tag t={t} a={ho - 0.35} b={ab + 0.1} x={1620} y={390} s={62} c="#1f6a99">
                  came home
                </Tag>
              </g>
            ),
          },
          {
            a: ab,
            k: 'iris',
            C: () => (
              <g>
                <World id="garden" v={cam(t, [[ab, bx, by - 60, 1.9], [he + 0.4, bx + 10, by - 70, 1.75]])}>
                  <Boat t={t} x={bx} y={by - 10} s={0.82}>
                    <Bottle x={-74} y={-28} s={0.98} full={1} tag="1 L" t={t} />
                    <Bottle x={26} y={-28} s={0.98} full={0.5} tag="½ L" t={t} />
                    <Sock t={t} x={118} y={-82} s={0.72} salute feel="smug" />
                    <Urea t={t} x={-140} y={-44} s={0.8} feel="sleep" />
                  </Boat>
                </World>
                <Pop t={t} a={wd(18, 'one') - 0.1} b={he + 0.1} x={440} y={210} s={128} c="#ffe27a">
                  1.5 litres
                </Pop>
                <Tag t={t} a={ur} b={he + 0.1} x={440} y={350} s={62} c="#8a5a10">
                  urine
                </Tag>
              </g>
            ),
          },
          {
            a: he,
            k: 'iris',
            C: () => (
              <Salon t={t} v={cam(t, [[he, 960, 540, 1.1], [L(19) + 0.4, 930, 520, 1.26]])} m={419} blur>
                <Folk t={t} id="proud" x={770} y={1200} k={0.8} look={t > wd(18, 'almost') ? 'proud' : 'happy'} lx={0.6} />
                <Sheet t={t} x={1300} y={90} s={1.95} a={1.2 * sn(t, 2.6)} ticks={kfl(t, [[wd(18, 'nearly'), 0], [no + 0.1, 3]])} uncle />
              </Salon>
            ),
          },
        ]}
      />
    </g>
  );
};
const HOMEWARD = track([[1700, 830, 1], [1400, 730, 0.86], [1180, 640, 0.72], [1140, 520, 0.58], [1080, 420, 0.46], [880, 350, 0.38], [640, 330, 0.33], [420, 318, 0.28], [300, 296, 0.24]]);

/* 19  Seven o'clock. Aunt Lata takes her tea, her laddu, and a long look round ... */
const S19: React.FC<T> = ({t}) => {
  const au = wd(19, 'Aunt') - 0.5,
    ta = wd(19, 'takes') - 0.1,
    lk = wd(19, 'long') - 0.12,
    nt = wd(19, 'Nothing') - 0.12,
    no = wd(19, 'No') - 0.12,
    co = wd(19, 'compliment');
  const strike = beatAt(t, [wd(19, 'Seven') - 0.05, wd(19, "o'clock"), au + 0.1]),
    roll = kf(t, [[co + 0.1, 0], [co + 0.8, 1]], ei),
    look = kf(t, [[ta, 0.1], [lk + 0.2, 0.1], [lk + 0.6, -1], [lk + 1.2, 1]]);
  const Room = (v: View, kids: any, eyes = true) => (
    <Salon t={t} v={v} m={420} behind={<Clutter t={t} only={(y) => y < 850} />} uncle eyes={eyes ? [-0.4, 0.2] : undefined}>
      {kids}
    </Salon>
  );
  const Aunt = (
    <Folk t={t} id="tea" x={1535} y={905} k={0.42} shade={false} look={t > nt + 1.3 ? 'happy' : 'calm'} lx={look * 0.9} say={t > nt + 0.1 && t < wd(19, 'changed') + 0.45}>
      <Cup t={t} x={52} y={336} s={0.92} full={1} steam saucer={false} />
      <ellipse cx={300} cy={634} rx={92} ry={17} fill="#fff" stroke={INKY} strokeWidth={5} />
      <Laddu t={t} x={300} y={588} s={0.98} feel="smug" look={0} />
    </Folk>
  );
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s19"
        shots={[
          {
            a: 0,
            C: () => (
              <Salon t={t} v={cam(t, [[L(19) - 0.4, 1297, 330, 1.7], [au, 960, 540, 1.04], [ta, 960, 550, 1.1]])} m={420 + strike * 1.2 * Math.sin(t * 50)} behind={<Clutter t={t} only={(y) => y < 850} />} uncle>
                {strike > 0.04 && <circle cx={1297} cy={190} r={78 + 70 * (1 - strike)} fill="none" stroke="#fff" strokeWidth={10} opacity={strike} />}
                {t > au - 0.5 && <Folk t={t} id="inspect" x={kfl(t, [[au - 0.4, -220], [ta + 0.3, 700]])} y={1050 - 5 * Math.abs(sn(t, 0.7))} k={0.55} flip look="stern" lx={-0.8} ly={0.4} glasses a={1.5 * sn(t, 1.4)} />}
              </Salon>
            ),
          },
          {a: ta, k: 'iris', x: 1300, y: 600, C: () => Room(cam(t, [[ta, 1420, 640, 1.6], [lk + 0.3, 1480, 620, 1.75]]), Aunt)},
          {
            a: lk,
            k: 'iris',
            C: () => (
              <Salon t={t} v={cam(t, [[lk, 760, 470, 1.4], [nt + 0.4, 740, 460, 1.55]])} m={420} behind={<Clutter t={t} only={(y) => y < 850} />}>
                <Folk t={t} id="inspect" x={1010} y={1170} k={0.74} look="stern" lx={look * 0.8 - 0.2} ly={0.3} glasses />
              </Salon>
            ),
          },
          {a: nt, k: 'cut', C: () => Room(cam(t, [[nt, 1470, 620, 1.75], [no + 0.4, 1500, 590, 1.9]]), Aunt)},
          {
            a: no,
            k: 'iris',
            C: () => (
              <Salon t={t} v={cam(t, [[no, 960, 500, 1.12], [co + 0.4, 960, 500, 1.28], [L(20) + 0.4, 960, 500, 1.3]])} m={421} blur>
                <Folk t={t} id="tidy" x={400} y={1170} k={0.72} look="joy" />
                <Folk t={t} id="proud" x={960} y={1420} k={0.98} look="proud">
                  {t > co - 0.3 && <path transform={`translate(${199 - 5 * roll} ${124 + 150 * roll}) scale(${0.75 * popIn(t, co - 0.3)})`} d="M0 -20Q14 2 0 13Q-14 2 0 -20Z" fill="url(#gDrop)" stroke="#1f5f8c" strokeWidth={3} opacity={roll < 1 ? 1 : 0} />}
                </Folk>
                {roll >= 1 && <Dew t={t} x={930 + (t - co - 0.8) * 420} y={420 + 900 * Math.min(0.5, t - co - 0.8) ** 2} s={1.1} legs={1} feel="joy" look={0.9} />}
                <Sparks t={t} n={8} x={800} y={90} w={330} h={260} r={18} c="#fff" />
              </Salon>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 20  And yours? Since this film began, they have thrown out almost half a litre ... all but a teaspoon. */
const Screen: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <path d="M-60 130L-130 340M60 130L130 340M0 130V320" stroke={INKY} strokeWidth={14} strokeLinecap="round" />
    <rect x={-236} y={-140} width={472} height={280} rx={18} fill="#2b2330" stroke={INKY} strokeWidth={6} />
    <clipPath id="scr">
      <rect x={-216} y={-121.5} width={432} height={243} rx={6} />
    </clipPath>
    <g clipPath="url(#scr)">
      <g transform="translate(-216 -121.5) scale(.225)">
        <Pic id="facade" x={-96} y={-54} w={2112} />
        <Spill t={t} a={0} />
        <Folk t={t} id="proud" x={470} y={1080} k={0.62} look="happy" shade={false} />
      </g>
    </g>
  </g>
);
const S20: React.FC<T> = ({t}) => {
  const si = wd(20, 'Since'),
    ou = wd(20, 'thrown') - 0.2,
    li = wd(20, 'litre'),
    pu = wd(20, 'put') - 0.1,
    bk = wd(20, 'back'),
    bu = wd(20, 'but') - 0.15,
    te = wd(20, 'teaspoon');
  const f = kf(t, [[ou, 0], [li, 0.94]], lin) * (1 - pr(t, pu, bu, lin) * 0.99);
  const v = cam(t, [[L(20) - 0.4, 900, 560, 1.1], [si, 960, 560, 1.06], [ou - 0.2, 960, 560, 1.06], [ou + 0.5, 1020, 660, 1.36], [bu, 1020, 660, 1.42]]);
  /** the pipe between the kidneys and the bottle */
  const flow = t < pu ? 1 : -1;
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s20"
        shots={[
          {
            a: 0,
            C: () => (
              <g>
                <World id="garden" v={v}>
                  <Shimmer t={t} x0={900} x1={1420} y0={112} y1={200} o={0.5} n={26} c="#fff" />
                  <Screen t={t} x={1240} y={300} />
                  <BackView t={t} x={760} y={880} s={1.12}>
                    {KP.map(([x, y], i) => (
                      <g key={i}>
                        <Glow x={x} y={y} r={118 + 12 * sn(t, 0.9)} c="#ff9d8d" o={0.7} />
                        <Kidney t={t} x={x} y={y} s={0.8} flip={i > 0} feel={t > pu ? 'joy' : 'smug'} look={0.6} seed={i + 4} tie={0} />
                      </g>
                    ))}
                  </BackView>
                  <Bench x={760} y={900} s={1.12} />
                  {t > ou - 0.3 && (
                    <g transform={`translate(1290 1010) scale(${popIn(t, ou - 0.3)})`}>
                      <ellipse cy={2} rx={120} ry={14} fill="#2c4a20" opacity={0.3} />
                      <Bottle x={0} y={0} s={2.1} full={f} c={WATER} tag="½ L" t={t} mark />
                    </g>
                  )}
                  {t > ou && t < bu + 0.4 && (t < li || t > pu) && (
                    <g>
                      {[...Array(9)].map((_, i) => {
                        const u = (((flow * t * 1.1 + i / 9) % 1) + 1) % 1,
                          x = mix(880, 1290, u),
                          y = mix(760, 610, u) - 560 * u * (1 - u);
                        return <Dew key={i} t={t} x={x} y={y} s={0.72} seed={i} feel="joy" a={flow * 30} o={cl(Math.min(u, 1 - u) * 8)} />;
                      })}
                    </g>
                  )}
                </World>
                <Pop t={t} a={L(20) - 0.02} b={ou - 0.2} x={1500} y={850} s={150} c={GOLD}>
                  yours?
                </Pop>
                <Tag t={t} a={pu} b={bu + 0.2} x={1660} y={530} s={34} c="#1f6a99">
                  all your plasma:
                </Tag>
                <Tag t={t} a={bk} b={bu + 0.2} x={1660} y={600} s={34} c="#1f6a99">
                  about 60 times a day
                </Tag>
              </g>
            ),
          },
          {
            a: bu,
            k: 'iris',
            C: () => (
              <g>
                <World id="roof" v={cam(t, [[bu, 960, 640, 1.5], [L(21) + 0.4, 960, 650, 1.66]])}>
                  <Shimmer t={t} x0={700} x1={1500} y0={600} y1={690} n={30} c="#fff" o={0.6} />
                  <ellipse cx={985} cy={800} rx={330} ry={14} fill="#3a2040" opacity={0.18} />
                  <Spoon t={t} x={860} y={744 + 3 * sn(t, 2)} s={1.5} a={-3} full />
                  {t < te + 0.3 && <path transform={`translate(860 ${mix(400, 725, cl((t - bu) / (te + 0.1 - bu)) ** 2)})`} d="M0 -30Q22 4 0 20Q-22 4 0 -30Z" fill={DEEP} stroke={INKY} strokeWidth={3} opacity={t < te + 0.1 ? 1 : 0} />}
                </World>
                <Pop t={t} a={te - 0.1} x={960} y={250} s={120} c="#ffe27a">
                  one teaspoon
                </Pop>
              </g>
            ),
          },
        ]}
      />
    </g>
  );
};

/* 21  So if a butler washes your whole house into the garden, stay calm ... Rajma is Hindi for kidney bean. */
const S21: React.FC<T> = ({t}) => {
  const bu = wd(21, 'butler'),
    ga = wd(21, 'garden'),
    st = wd(21, 'stay') - 0.15,
    th = wd(21, 'There') - 0.12,
    tw = wd(21, 'two') - 0.15,
    an = wd(21, 'And') - 0.1,
    nm = wd(21, 'name'),
    ra = wd(21, 'Rajma') - 0.1,
    hi = wd(21, 'Hindi') - 0.15,
    ki = wd(21, 'kidney') - 0.1,
    be = wd(21, 'bean'),
    end = LE(21) + 0.75;
  const Twins = (v: View, beans: number) => (
    <Salon t={t} v={v} m={422} blur>
      <Folk t={t} id="present" x={mix(960, 1400, pr(t, tw - 0.05, tw + 0.5, back))} y={1160} k={0.72} flip look={t > ra ? 'happy' : 'sly'} seed={2} lx={0.6}>
        {beans > 0 && <Bean t={t} x={700} y={462} s={0.92 * beans} a={6 * sn(t, 1.5)} />}
      </Folk>
      <Folk t={t} id="present" x={mix(960, 520, pr(t, tw - 0.05, tw + 0.5, back))} y={1160} k={0.72} look={t > ra ? 'happy' : 'calm'} lx={0.6}>
        {beans > 0 && <Bean t={t} x={700} y={462} s={0.92 * beans} a={-6 * sn(t, 1.5)} />}
      </Folk>
    </Salon>
  );
  return (
    <g>
      <Paint />
      <Seq
        t={t}
        id="s21"
        shots={[
          {
            a: 0,
            C: () => (
              <Facade t={t} v={knock(cam(t, [[L(21) - 0.4, 960, 640, 1.5], [bu, 960, 610, 1.12], [st + 0.4, 960, 640, 1.16]]), t, L(21) + 0.3, 12)}>
                <Spill
                  t={t}
                  a={L(21) - 0.1}
                  items={[
                    {at: L(21) + 0.3, dx: -500, draw: thing('umbrella', 2)},
                    {at: L(21) + 0.45, dx: 420, draw: thing('lamp', 3)},
                    {at: bu, dx: -300, big: 3, draw: thing('cushion', 1)},
                    {at: bu + 0.25, dx: 470, big: 2.6, draw: thing('cushion', 4)},
                    {at: wd(21, 'washes'), dx: 250, big: 2.4, draw: thing('key')},
                    {at: wd(21, 'whole'), dx: -420, big: 2.4, draw: thing('banana')},
                    {at: wd(21, 'house'), dx: 330, big: 2.2, draw: thing('paper')},
                    {at: ga - 0.55, dx: 30, big: 6, dur: 1.6, spin: 0, draw: (s) => <Laddu t={t} x={0} y={-60 * s * 0.4} s={s} look={0} a={3 * sn(t, 1.2)} goggles feel="joy" />},
                  ]}
                />
              </Facade>
            ),
          },
          {
            a: st,
            k: 'iris',
            C: () => <Salon t={t} v={cam(t, [[st, 1240, 640, 1.6], [th + 0.4, 1240, 610, 1.72]])} m={422} uncle roll={pr(t, st + 0.3, st + 0.8)} behind={<Clutter t={t} only={(y) => y < 850} />} />,
          },
          {a: th, k: 'iris', C: () => Twins(cam(t, [[th, 960, 520, 1.2], [an, 960, 510, 1.1], [hi, 960, 510, 1.2]]), popIn(t, nm - 0.15))},
          {
            a: hi,
            k: 'cut',
            C: () => (
              <g>
                {Twins(cam(t, [[hi, 960, 510, 1.2], [end + 0.5, 960, 510, 1.3]]), 1)}
                {/* the bean, the kidney: one shape, one red */}
                <g transform={`translate(${mix(960, 805, pr(t, ki, ki + 0.4, back))} 415) scale(${popIn(t, hi + 0.05) * 2.3})`}>
                  <Glow x={0} y={0} r={130} c="#fff6dc" o={0.95} />
                  <Bean t={t} x={0} y={0} a={3 * sn(t, 1.8)} />
                </g>
                {t > ki && (
                  <g transform={`translate(${mix(960, 1105, pr(t, ki, ki + 0.4, back))} 415) scale(2.3)`}>
                    <Glow x={0} y={0} r={130} c="#fff6dc" o={0.95} />
                    <Kidney t={t} x={0} y={0} feel="joy" tie={1} a={3 * sn(t, 1.8)} />
                  </g>
                )}
                <Pop t={t} a={be - 0.5} b={end + 0.1} x={960} y={920} s={120} c={GOLD}>
                  rajma = kidney bean
                </Pop>
              </g>
            ),
          },
        ]}
      />
      <Pop t={t} a={ra} b={hi + 0.1} x={960} y={200} s={170} c={GOLD}>
        RAJMA
      </Pop>
      <Recap t={t} a={end} rows={['FILTER nearly everything out first', 'TAKE BACK what you need', 'The LOOP OF HENLE salts the medulla', 'ADH opens the doors: water comes home', '180 litres out, 1.5 litres of urine']} />
      {t > end + 4 && (
        <g transform={`translate(1560 ${mix(1230, 880, popIn(t, end + 4, 0.5))}) rotate(${-8 + 2 * sn(t, 1.4)})`} strokeLinejoin="round">
          {/* the grey sock comes home by post */}
          <Sock t={t} x={-10} y={-120} s={1.5} feel="joy" wave />
          <rect x={-170} y={-60} width={340} height={200} rx={14} fill="#e8c99a" stroke={INKY} strokeWidth={7} />
          <path d="M-166 -54L0 60L166 -54" fill="#f3dcb4" stroke={INKY} strokeWidth={6} />
          <rect x={92} y={62} width={56} height={62} rx={4} fill="#fff" stroke={INKY} strokeWidth={4} />
          <Stuff k="teacup" x={120} y={94} s={0.42} />
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#f6c94c', 960, 480]},
  {C: S2, k: 'zoom'},
  {C: S3, from: ['#d9cdfa', 1200, 640]},
  {C: S4, k: 'dis'},
  {C: S5, from: ['#e2555a', 960, 560]},
  {C: S6, from: ['#5cc3ee', 1100, 800]},
  {C: S7, k: 'dis'},
  {C: S8, from: ['#fff6dc', 1400, 330]},
  {C: S9, k: 'zoom'},
  {C: S10, from: ['#a52a38', 960, 540]},
  {C: S11, k: 'dis'},
  {C: S12, from: ['#ffb45a', 420, 560]},
  {C: S13, k: 'dis'},
  {C: S14, from: ['#ffe3d6', 1270, 400]},
  {C: S15, k: 'cut'},
  {C: S16, from: ['#8c2a35', 1390, 500]},
  {C: S17, k: 'zoom'},
  {C: S18, from: ['#5cc3ee', 960, 520]},
  {C: S19, k: 'dis'},
  {C: S20, from: ['#d9cdfa', 960, 420]},
  {C: S21, from: ['#ffe27a', 880, 760]},
];
