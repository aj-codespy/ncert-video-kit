// "Can a Country Be Safe When Its People Are Not?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, Cross, GOLD, Glow, L, LE, Label, Layer, Motes, Pic, Place, Point, Poof, Pop, Rays, Recap, Streaks, Tag, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Mood, type P, type Scene, type View} from '@kit';
import {Beads, Bed, Bird, Brick, CORAL, Cart, Clinic, ClinicDoor, Clock, Dog, Drum, FISTS, Dust, Fig, Gate, Hack, Heart, Home, InBed, Iris, LILAC, Ledger, NAVY, NetGuard, Over, Paint, Pages, Puff, ROW, SKY, Speech, Square, Street, TRUMPET, TallHat, TickMark, Top, Townie, Tray, Twin, WOOD, Wall, YELLOW, at, bump, jerk, lin, popIn, type Arm} from './cast';

type T = {t: number};
const PALE = '#cdbcf0';

/* ---------------- things more than one scene needs ---------------- */

/** a crowd standing in a row; f = what each one does */
const Row: React.FC<{t: number; n: number; x0: number; x1: number; y: number; s?: number; seed?: number; f?: (i: number) => Partial<React.ComponentProps<typeof Townie>>}> = ({t, n, x0, x1, y, s = 1, seed = 0, f}) => (
  <g>
    {[...Array(n)].map((_, i) => <Townie key={i} t={t} x={mix(x0, x1, n > 1 ? i / (n - 1) : 0.5) + (rnd(i * 3 + seed) - 0.5) * 24} y={y + (rnd(i * 5 + seed) - 0.5) * 16} s={s} seed={seed + i * 1.37} child={rnd(i * 7 + seed) > 0.8} {...(f ? f(i) : {})} />)}
  </g>
);
/** outside the king's wall: open sky, meadow, and honey-coloured stone */
const Outside: React.FC<{t: number; v: View; children?: any; front?: any; door?: boolean; top?: any}> = ({t, v, children, front, door, top}) => (
  <g>
    <Place id="walltop" v={v} d={0.4} />
    <Clouds t={t} y={120} n={3} c="#ffffff" o={0.7} v={30} s={0.8} seed={2} />
    <Layer v={v}>
      {!door && <Fig t={t} id="salute" x={960} y={330} gh={270} ground={false} lx={0.2} ly={0.5} />}
      {top}
      <Wall x={-700} y={842} w={3300} h={640} s={1.25} />
      <Wall x={250} y={850} w={330} h={760} s={1.25} />
      <Wall x={1420} y={850} w={330} h={760} s={1.25} />
      {door && (
        <g stroke={WOOD} strokeWidth={8} strokeLinejoin="round">
          <path d="M740 850V520A220 220 0 0 1 1180 520V850Z" fill="#f0d3a2" />
          <path d="M776 850V524A184 184 0 0 1 1144 524V850Z" fill="url(#pWood)" />
          <path d="M837 370V850M898 345V850M960 340V850M1022 345V850M1083 370V850" strokeWidth={4} opacity={0.6} />
          <path d="M776 560H1144M776 740H1144" stroke="#7e90a5" strokeWidth={22} />
        </g>
      )}
      <path d="M-700 850Q200 818 960 836T2700 842V1700H-700Z" fill="#a9d36c" stroke="#6f9a42" strokeWidth={5} />
      <path d="M-700 950Q300 900 1100 936T2700 930V1700H-700Z" fill="#96c65b" />
      {[...Array(46)].map((_, i) => {
        const x = -500 + rnd(i) * 2900,
          y = 890 + rnd(i * 3) * 230;
        return i % 3 ? <path key={i} d={`M${x} ${y}q-5 -14 -11 -18M${x} ${y}q0 -16 2 -23M${x} ${y}q6 -13 12 -16`} stroke="#6f9a42" strokeWidth={4} fill="none" strokeLinecap="round" /> : <circle key={i} cx={x} cy={y} r={6} fill={i % 2 ? '#fff' : '#ffd97a'} stroke="#6f9a42" strokeWidth={2} />;
      })}
      {children}
    </Layer>
    {front && <Layer v={v} d={1.3}>{front}</Layer>}
    <Motes t={t} n={18} c="#fffbe0" o={0.7} r={3.6} />
  </g>
);
/** nothing but painted sky: the open left part of the wall-top painting, close up */
const Sky: React.FC<{t: number; x?: number}> = ({t, x = 0}) => (
  <g>
    <g transform={`translate(${-40 - x + sn(t, 11) * 14} 100) scale(2.2)`}>
      <Pic id="walltop" x={-96} y={-54} w={2112} />
    </g>
    <Clouds t={t} y={250} n={3} c="#ffffff" o={0.5} v={26} s={1.1} seed={3} />
  </g>
);
/** the sign on top of the wall */
const Sign: React.FC<{x: number; y: number; s?: number; children: string}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={WOOD} strokeWidth={6} strokeLinejoin="round">
    <path d="M-70 0V-70M70 0V-70" strokeWidth={14} />
    <rect x={-190} y={-160} width={380} height={104} rx={14} fill="#fffaf0" />
    <g stroke="none">
      <Txt x={0} y={-90} s={54} c={CORAL}>
        {children}
      </Txt>
    </g>
  </g>
);
/** a scaffold in front of the wall, with bricks going up on ropes */
const Scaffold: React.FC<{t: number; x: number; w: number; top: number; y?: number; seed?: number}> = ({t, x, w, top, y = 930, seed = 0}) => (
  <g stroke={WOOD} strokeLinecap="round">
    {[0, 1, 2].map((i) => <path key={i} d={`M${x + (i * w) / 2} ${y}V${top - 40}`} strokeWidth={15} />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M${x + (i * w) / 2} ${y}V${top - 40}`} stroke="#d8a566" strokeWidth={8} />)}
    {[0.12, 0.42, 0.72].map((q, i) => (
      <g key={i}>
        <path d={`M${x - 26} ${mix(top, y, q)}H${x + w + 26}`} strokeWidth={20} />
        <path d={`M${x - 26} ${mix(top, y, q)}H${x + w + 26}`} stroke="#eac48c" strokeWidth={12} />
      </g>
    ))}
    <path d={`M${x + w / 2} ${top - 40}H${x + w + 80}`} strokeWidth={12} />
    <circle cx={x + w + 74} cy={top - 30} r={15} fill="url(#pGold)" strokeWidth={4} />
    {[0, 1].map((i) => {
      const q = ((t * 0.33 + i * 0.5 + seed) % 1) * 1.1,
        by = mix(y - 20, top, Math.min(1, q));
      return (
        <g key={i} opacity={cl((1.1 - q) * 12)}>
          <path d={`M${x + w + 62 + i * 25} ${top - 30}V${by - 40}`} strokeWidth={3} />
          <path d={`M${x + w + 30 + i * 25} ${by - 26}L${x + w + 62 + i * 25} ${by - 44}L${x + w + 94 + i * 25} ${by - 26}`} fill="none" strokeWidth={3} />
          <Brick x={x + w + 52 + i * 25} y={by - 32} w={30} />
          <Brick x={x + w + 76 + i * 25} y={by - 32} w={30} />
          <path d={`M${x + w + 26 + i * 25} ${by - 26}H${x + w + 98 + i * 25}L${x + w + 88 + i * 25} ${by + 8}H${x + w + 36 + i * 25}Z`} fill="#d8a566" strokeWidth={4} strokeLinejoin="round" />
        </g>
      );
    })}
  </g>
);
/** the brass band on the square; drummer and trumpeter at their places in lines 0 and 8 */
const TX = 1010,
  TY = 1046,
  TG = 660;
const horn = (): P => at('trumpet', TX, TY, TG, ...TRUMPET);
const Drummer: React.FC<{t: number; x: number; y: number; gh?: number; cough?: number; mood?: Mood}> = ({t, x, y, gh = 640, cough = -9, mood = 'calm'}) => {
  const hit = Math.max(bump(t, cough, 0.3) * 1.8, Math.abs(sn(t, 0.52)) * 0.1);
  return (
    <Fig t={t} id="salute" flip x={x} y={y - bump(t, cough, 0.3) * 14} gh={gh} seed={0.2} mood={t > cough && t < cough + 1.2 ? 'shock' : mood} a={jerk(t, cough)}
      front={
        <g>
          <path d="M240 330Q300 560 330 640M392 320Q400 520 360 640" stroke="#fffaf0" strokeWidth={16} fill="none" />
          <Drum t={t} x={330} y={770} s={2.5} hit={hit * 1.4} />
        </g>
      } />
  );
};

/* 0  The highest wall in the world has just been defeated by a cough. */
const S0: React.FC<T> = ({t}) => {
  const top = wd(0, 'wall') + 0.02,
    down = wd(0, 'has') - 0.12,
    land = down + 0.5,
    c = wd(0, 'cough.');
  /* up: we ride with the last brick */
  const rise = kf(t, [[0, 0], [top - 0.1, 1]], (x) => 1 - Math.pow(1 - x, 1.6)),
    off = mix(1900, 0, rise) - pr(t, down, land, ei) * 2300, // how far below the top we are
    v0 = knock({cx: 960, cy: 540, z: 1.0 + 0.05 * pr(t, top, down), r: 0}, t, top, 22),
    swing = (1 - rise) * Math.sin(t * 9) * 16 + (t > top ? Math.sin((t - top) * 20) * 6 * Math.exp(-(t - top) * 7) : 0);
  /* down on the square */
  const v = knock(fly(t, [[down, 960, 380, 1.3], [land + 0.05, 960, 560, 1.03], [wd(0, 'defeated'), 940, 590, 1.08], [c - 0.05, 1050, 650, 1.4], [c + 0.5, 1090, 610, 1.36], [LE(0) + 1.2, 1080, 560, 1.22]]), t, c, 12),
    [hx, hy] = horn(),
    blow = pr(t, wd(0, 'been'), c - 0.15) * (1 - pr(t, c, c + 0.12)),
    after = t > c;
  return (
    <g>
      <Paint />
      {t < land ? (
        <g>
          <rect width={1920} height={1080} fill="url(#pSky)" />
          <g transform={`translate(0 ${-off * 0.25 + 300})`}>
            <Clouds t={t} y={120} n={4} c="#ffffff" o={0.9} v={30} s={1.3} seed={3} />
          </g>
          <Place id="walltop" v={v0} d={1} op={0}>
            <g transform={`translate(0 ${-off})`}>
              <Wall x={-140} y={3800} w={2200} h={3180} s={1.9} />
              <Sign x={1420} y={590} s={1.15}>
                HIGHEST
              </Sign>
              {[[260, 1300], [1560, 1750], [380, 2150]].map(([x, y], i) => <Bird key={i} t={t} x={x + t * 160} y={y} s={1.5} seed={i} />)}
              <g transform="translate(300 1500)">
                <Clouds t={t} y={0} n={2} c="#ffffff" o={0.9} v={60} s={1.4} seed={8} />
              </g>
            </g>
            <g transform={`rotate(${swing} 960 -200)`}>
              {t < top + 0.1 && <path d="M960 -300V480" stroke={WOOD} strokeWidth={9} />}
              {t < top + 0.1 && <path d="M866 540L960 474L1054 540" stroke={WOOD} strokeWidth={8} fill="none" strokeLinejoin="round" />}
            </g>
            <g transform={`rotate(${t < top ? swing : 0} 960 -200)`}>
              <g transform={`translate(0 ${t < top ? mix(-30, 0, rise) : -off})`}>
                <Glow x={960} y={560} r={330} c="#fff3b0" o={0.8} />
                <Brick x={960} y={562} w={210} ribbon a={(1 - rise) * swing * 0.5} />
              </g>
            </g>
            <g transform={`translate(0 ${-off})`}>
              <Dust t={t} a={top} x={960} y={616} w={900} r={60} n={22} />
            </g>
          </Place>
          {t < top && (
            <g opacity={0.55 * (1 - pr(t, top - 0.5, top - 0.1))}>
              {[...Array(12)].map((_, i) => <rect key={i} x={60 + i * 168 + rnd(i) * 60} y={((rnd(i * 3) * 1500 + t * 3600) % 1500) - 320} width={8} height={280} rx={4} fill="#fff" />)}
            </g>
          )}
        </g>
      ) : (
        <Square t={t} v={v} rows={10} clinic={2} h={6} m={0}>
          <Row t={t} n={8} x0={620} x1={1330} y={972} s={0.84} seed={20} f={() => ({look: after ? 0.6 : 0.2, mood: after ? 'oh' : 'joy', arm: after ? 'down' : 'wave'})} />
          <Drummer t={t} x={1440} y={1042} mood={after ? 'shock' : 'calm'} />
          <Fig t={t} id="command" x={500} y={1050} gh={700} mood={after ? 'shock' : 'happy2'} lx={0.8} />
          <Fig t={t} id="trumpet" x={TX} y={TY} gh={TG} blow={blow} a={-blow * 4 + jerk(t, c) * 1.2} mood={after ? 'shock' : 'calm'} lx={0.8} ly={after ? -0.4 : 0} />
          {after && (
            <g>
              {t < c + 0.4 && [-34, 0, 34].map((g) => <path key={g} d={`M${hx + 26} ${hy + g * 0.6 - 6}l${50 * (0.4 + (t - c) * 2)} ${g * (0.4 + (t - c) * 2) - 8}`} stroke="#7a62b5" strokeWidth={10} strokeLinecap="round" />)}
              <Puff t={t} x={hx + mix(10, 84, pr(t, c, c + 0.7, eo))} y={hy - mix(0, 70, pr(t, c + 0.1, c + 1.1, eo))} s={1.25 * popIn(t, c, 0.5)} mood={t > c + 0.35 ? 'wow' : 'sleepy'} up={-1} look={-0.5} />
            </g>
          )}
        </Square>
      )}
    </g>
  );
};

/* 1  It belongs to a king who cannot sleep ... counts its bricks to fall asleep. */
const Moth: React.FC<{t: number; x: number; y: number; s?: number; land: number; salute: number}> = ({t, x, y, s = 1, land, salute}) => {
  const p = pr(t, land - 1.1, land, eo),
    f = p < 1 ? Math.abs(Math.sin(t * 26)) : 0.35 + 0.08 * sn(t, 1.4),
    X = mix(x + 420, x, p) + (1 - p) * Math.sin(t * 7) * 60,
    Y = mix(y - 330, y, p) + (1 - p) * Math.cos(t * 9) * 40,
    q = popIn(t, salute, 0.25);
  return (
    <g transform={`translate(${X} ${Y}) scale(${s})`} stroke={WOOD} strokeWidth={3.4} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d} 1)`}>
          <path d={`M4 -22Q${30 + 40 * f} ${-74 + 20 * f} ${26 + 46 * f} ${-18}Q${22 + 26 * f} 8 6 4Z`} fill="#fbe9c6" />
          <circle cx={22 + 24 * f} cy={-32} r={8 * f + 2} fill="#e8a25a" strokeWidth={2} />
          <path d="M3 -36Q10 -58 20 -60" fill="none" />
        </g>
      ))}
      <ellipse cy={-12} rx={9} ry={22} fill="#e3c08a" />
      <circle cy={-34} r={11} fill="#f3dcb0" />
      <circle cx={-4} cy={-35} r={2.6} fill={NAVY} stroke="none" />
      <circle cx={4} cy={-35} r={2.6} fill={NAVY} stroke="none" />
      {q > 0 && <path d={`M8 -20L${8 + 20 * q} ${-20 - 14 * q}L${8 + 4 * q} ${-20 - 22 * q}`} fill="none" strokeWidth={5} />}
    </g>
  );
};
const S1: React.FC<T> = ({t}) => {
  const k = wd(1, 'king'),
    cant = wd(1, 'cannot'),
    noise = wd(1, 'noise') - 0.5,
    army = wd(1, 'army.'),
    so = wd(1, 'So') - 0.1,
    cnt = wd(1, 'counts') - 0.25;
  const v = fly(t, [[L(1) - 0.4, 640, 700, 1.4], [k, 640, 690, 1.5], [cant + 0.8, 640, 640, 1.38], [noise, 700, 640, 1.3], [noise + 0.6, 1020, 560, 1.06], [so, 1040, 540, 1.1]]),
    vs = knock(fly(t, [[so, 960, 640, 1.3], [so + 0.5, 960, 500, 1.06], [cnt + 0.2, 960, 420, 1.12]]), t, wd(1, 'wall,'), 12),
    vb = fly(t, [[cnt, 640, 460, 1.42], [LE(1), 640, 560, 1.5], [LE(1) + 0.8, 640, 580, 1.52]]),
    up = kf(t, [[k - 0.15, 0.08], [k + 0.2, 0.24], [cant - 0.1, 0.24], [cant + 0.35, 0.9]], back),
    sh = pr(t, wd(1, 'noise') + 0.15, army + 0.2, eio),
    rows = kf(t, [[wd(1, 'built') - 0.1, 0], [wd(1, 'wall,') + 0.15, 6]], lin),
    done = (t - wd(1, 'counts')) / 0.17,
    p1 = pr(t, so, so + 0.5, ei),
    late = t > cnt;
  return (
    <g>
      <Paint />
      {!late && p1 < 1 && (
        <Bed t={t} v={v} dusk={0.7}
          behind={
            <g>
              {/* the shadow on the wall: first a moth, then a row of tall hats */}
              <g opacity={0.42 * pr(t, noise + 0.3, noise + 0.6)} fill="#7d68ad">
                {[...Array(4)].map((_, i) => {
                  const q = cl(sh * 1.7 - i * 0.12),
                    X = 1390 + i * 142;
                  return (
                    <g key={i} transform={`translate(${X} ${mix(960, 930, q)}) scale(${0.5 + 0.95 * q} ${0.05 + 1.75 * q})`}>
                      <path d="M-46 0V-58Q-46 -86 -14 -90V-98Q-33 -104 -33 -128V-138H-46V-146H-31L-27 -218Q0 -228 27 -218L31 -146H46V-138H33V-128Q33 -104 14 -98V-90Q46 -86 46 -58V0Z" />
                    </g>
                  );
                })}
              </g>
            </g>
          }>
          <InBed t={t} up={up} mood={t > noise + 0.4 ? 'shock' : 'worry'} lx={t > noise ? 1 : sn(t, 1.3)} ly={0} />
          <Beads t={t} />
          <Moth t={t} x={1010} y={808} s={1.5} land={wd(1, 'noise')} salute={army} />
        </Bed>
      )}
      {!late && p1 > 0 && (
        <Iris id="i1" x={960} y={600} p={p1}>
          <Square t={t} v={vs} rows={rows} h={9} m={20}>
            <Scaffold t={t} x={560} w={230} top={260} />
            <Scaffold t={t} x={1120} w={230} top={260} seed={0.3} />
            <Row t={t} n={11} x0={470} x1={1500} y={1010} s={0.8} seed={4} f={(i) => ({look: 0, mood: 'oh', arm: i % 3 ? 'down' : 'wave'})} />
            <Dust t={t} a={wd(1, 'wall,') + 0.1} x={960} y={180} w={1200} n={26} />
          </Square>
        </Iris>
      )}
      {late && (
        <Bed t={t} v={vb} dusk={0.7}>
          <InBed t={t} up={0.9} mood={t > LE(1) ? 'shock' : 'worry'} ly={-0.9} lx={mix(-0.9, 0.9, cl(done / 13))} shut={t > LE(1) - 0.05 ? 0 : cl((t - wd(1, 'fall')) * 2) * 0.8} />
          <Beads t={t} done={done} />
          {[0, 1, 2, 3].map((i) => {
            const a = wd(1, 'counts') + i * 0.42,
              p = cl((t - a) / 1.3);
            return t > a && p < 1 ? (
              <Txt key={i} x={470 + i * 70 + p * 30} y={330 - p * 120} s={64} c="#8a6236" o={1 - p}>
                {String(i + 1)}
              </Txt>
            ) : null;
          })}
        </Bed>
      )}
    </g>
  );
};

/* 2  Tara, who is seventeen, checks his counting ... I shall sleep like a baby. */
const S2: React.FC<T> = ({t}) => {
  const chk = wd(2, 'checks'),
    one = wd(2, 'One') - 0.2,
    say = wd(2, 'sleep') - 0.55,
    row = wd(2, 'row');
  const v1 = fly(t, [[L(2) - 0.5, 780, 640, 1.4], [chk, 960, 640, 1.34], [wd(2, 'his'), 1010, 650, 1.32], [one, 1120, 650, 1.32]]),
    v2 = fly(t, [[one, 960, 470, 1.08], [row, 960, 500, 1.1], [say, 960, 560, 1.06], [LE(2) + 0.8, 980, 560, 1.12]]),
    go = pr(t, L(2) - 0.4, chk + 0.1, lin),
    bob = go < 1 ? Math.abs(Math.sin(t * 7)) * 9 : 0,
    show = t > wd(2, 'his'),
    p = pr(t, one, one + 0.45, ei);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Top t={t} v={v1}>
          {[...Array(9)].map((_, i) => (t > L(2) + 0.1 + i * 0.22 ? <TickMark key={i} t={t} a={L(2) + 0.1 + i * 0.22} x={640 + i * 82} y={876 + (i % 2) * 52} s={0.36} /> : null))}
          <Fig t={t} id="think" x={mix(320, 800, go)} y={1046 - (go < 1 ? Math.abs(Math.sin(t * 6 + 1)) * 8 : 0)} gh={580} mood={show ? 'worry' : 'calm'} lx={0.8} a={go < 1 ? Math.sin(t * 6) * 1.2 : 0} />
          <Fig t={t} id={show ? 'book' : 'point'} x={mix(700, 1180, go)} y={1050 - bob} gh={580} mood={show ? 'happy2' : 'calm'} lx={show ? -0.7 : 0.6} ly={show ? 0.5 : 0} a={go < 1 ? Math.sin(t * 7) * 1.4 : 0} book={show} />
          {show && (
            <g transform={`translate(1560 600) scale(${popIn(t, chk + 0.25)})`}>
              <rect x={-230} y={-104} width={460} height={196} rx={22} fill="#fffaf0" stroke={WOOD} strokeWidth={6} />
              <Txt x={0} y={-28} s={56} c="#8b7a66">
                3,999,999
              </Txt>
              <path d={`M-170 -46L${mix(-170, 170, pr(t, wd(2, 'counting.'), wd(2, 'counting.') + 0.25))} -50`} stroke={CORAL} strokeWidth={10} strokeLinecap="round" />
              {t > wd(2, 'counting.') + 0.3 && (
                <Txt x={0} y={62} s={68} c={CORAL}>
                  4,000,000
                </Txt>
              )}
            </g>
          )}
        </Top>
      )}
      {p > 0 && (
        <Iris id="i2" x={960} y={500} p={p}>
          <Square t={t} v={v2} rows={6 + pr(t, row, wd(2, 'today,') + 0.2, eo)} h={5} m={50}>
            <Scaffold t={t} x={520} w={250} top={230} />
            <Scaffold t={t} x={1200} w={250} top={230} seed={0.4} />
            {[...Array(9)].map((_, i) => {
              const a = row - 0.3 + i * 0.06,
                q = pr(t, a, a + 0.4, ei);
              return t > a && q < 1 ? <Brick key={i} x={620 + i * 90} y={mix(60, 160, q)} w={60} a={(1 - q) * 40} /> : null;
            })}
            <Row t={t} n={7} x0={860} x1={1560} y={985} s={0.74} seed={9} f={(i) => ({walk: i % 2, flip: i % 3 === 0, arm: 'hold', front: <Brick x={0} y={6} w={44} />})} />
            <Fig t={t} id="command" x={470} y={1056} gh={700} mood="happy2" lx={0.7} ly={-0.3} a={sn(t, 1.6)} />
          </Square>
          {/* what he imagines */}
          {t > say && (
            <g>
              {[[690, 470, 16], [760, 440, 26], [850, 415, 38]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * popIn(t, say + i * 0.06)} fill="#fff" stroke={NAVY} strokeWidth={6} />)}
              <g transform={`translate(1290 440) scale(${popIn(t, say + 0.15, 0.45)})`}>
                <clipPath id="dream">
                  <path d="M-400 40A170 170 0 0 1 -330 -230A220 220 0 0 1 0 -330A240 240 0 0 1 340 -220A180 180 0 0 1 410 60A170 170 0 0 1 280 270A230 230 0 0 1 -40 310A230 230 0 0 1 -330 240A150 150 0 0 1 -400 40Z" />
                </clipPath>
                <g clipPath="url(#dream)">
                  <g transform="translate(-535 -1185) scale(1.5)">
                    <Bed t={t} v={{cx: 960, cy: 540, z: 1.02, r: 0}} dusk={0.8}>
                      <InBed
                        t={t}
                        up={0.5 + 0.02 * sn(t, 2)}
                        shut={1}
                        front={
                          <g stroke={WOOD} strokeWidth={5}>
                            <ellipse cx={232} cy={230} rx={34} ry={17} fill="#7cc0e0" />
                            <circle cx={232} cy={252} r={20} fill="none" stroke={WOOD} strokeWidth={13} />
                            <circle cx={232} cy={252} r={20} fill="none" stroke="#ffd95a" strokeWidth={7} />
                            <circle cx={232} cy={230} r={11} fill="#fffaf0" stroke={WOOD} strokeWidth={4} />
                          </g>
                        }
                      />
                      {[0, 1, 2].map((i) => {
                        const q = (t * 0.5 + i / 3) % 1;
                        return (
                          <Txt key={i} x={450 + q * 150} y={620 - q * 210} s={50 + q * 50} c={LILAC} o={Math.sin(q * Math.PI)}>
                            z
                          </Txt>
                        );
                      })}
                    </Bed>
                  </g>
                </g>
                <path d="M-400 40A170 170 0 0 1 -330 -230A220 220 0 0 1 0 -330A240 240 0 0 1 340 -220A180 180 0 0 1 410 60A170 170 0 0 1 280 270A230 230 0 0 1 -40 310A230 230 0 0 1 -330 240A150 150 0 0 1 -400 40Z" fill="none" stroke={NAVY} strokeWidth={8} />
              </g>
            </g>
          )}
        </Iris>
      )}
    </g>
  );
};

/* 3  Is he silly? No. Countries do get attacked, and nobody stands above them ... That is traditional security. */
const Isle: React.FC<{t: number; x: number; y: number; s?: number; seed: number; fence?: number; shake?: number}> = ({t, x, y, s = 1, seed, fence = 1, shake = 0}) => {
  const hue = seed === 0 ? '#f0d3a2' : ['#f0d3a2', '#d6c6e2', '#f6c0ae', '#bfe0ee', '#cfe6b0'][Math.floor(rnd(seed * 3.1) * 5)],
    roof = ['#d9774f', '#8a78ad', '#5f8fae', '#d79a3a'][Math.floor(rnd(seed * 5.3) * 4)],
    n = 11;
  return (
    <g transform={`translate(${x + sn(t, 0.09) * shake * 5} ${y + sn(t, 4, rnd(seed)) * 4}) scale(${s})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
      <path d="M-150 20Q-140 76 -60 84Q20 100 90 80Q150 66 150 16Z" fill="#c69a6a" />
      <ellipse cx={0} cy={14} rx={152} ry={62} fill="#a9d36c" />
      <path d="M-60 6V-40H-12V6ZM30 14V-26H74V14Z" fill={hue} />
      <path d="M-70 -40L-36 -70L-2 -40ZM20 -26L52 -52L84 -26Z" fill={roof} />
      <path d="M-10 0V-84H24V0Z" fill={hue} />
      <path d="M-18 -84L7 -122L32 -84Z" fill={roof} />
      {fence > 0 &&
        [...Array(n)].map((_, i) => {
          const g = Math.PI * (0.03 + (0.94 * i) / (n - 1));
          return <rect key={i} x={Math.cos(g) * 138 - 9} y={14 + Math.sin(g) * 52 - 30 * fence} width={18} height={30 * fence} rx={3} fill="#fff6e2" strokeWidth={3} />;
        })}
    </g>
  );
};
const S3: React.FC<T> = ({t}) => {
  const no = wd(3, 'No.'),
    many = wd(3, 'Countries') - 0.35,
    hit = wd(3, 'attacked,'),
    up = wd(3, 'nobody') - 0.2,
    so = wd(3, 'So') - 0.25,
    land = wd(3, 'land'),
    free = wd(3, 'freedom.'),
    ts = wd(3, 'traditional');
  const v1 = fly(t, [[L(3) - 0.4, 920, 560, 1.18], [no, 930, 550, 1.22], [many + 0.1, 960, 560, 1.06]]),
    zoom = kf(t, [[many, 2], [many + 0.8, 1.03], [up, 1]]),
    v2 = fly(t, [[up, 960, 560, 1.0], [up + 0.8, 960, 420, 1.12], [so, 960, 400, 1.22]]),
    v3 = fly(t, [[so, 960, 560, 1.12], [land, 820, 560, 1.12], [free + 0.3, 1100, 560, 1.12], [ts, 960, 550, 1.03]]),
    p1 = pr(t, many, many + 0.35),
    p2 = pr(t, up, up + 0.45, ei),
    p3 = pr(t, so, so + 0.45, ei),
    sit = up + 1.15,
    off = up + 1.9,
    bq = t < sit ? pr(t, up + 0.2, sit, eo) : 1,
    bo = pr(t, off, off + 0.8, ei);
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <Twin t={t} v={v1} his={300} hers={270}>
          <Fig t={t} id="think" x={330} y={1010} gh={620} mood={t > no - 0.1 ? 'calm' : 'worry'} lx={0.8} ly={-0.3} />
          {t < no + 0.2 && (
            <Speech x={690} y={420} w={170} h={150} tip={[-160, 40]} p={popIn(t, L(3) + 0.1)}>
              <Txt x={0} y={40} s={110} c={CORAL}>
                ?
              </Txt>
            </Speech>
          )}
          <Fig t={t} id="book" x={1480} y={1010} gh={600} mood={t > no - 0.1 ? 'calm' : 'sly'} lx={-0.8} />
        </Twin>
      )}
      {p1 > 0 && p2 < 1 && (
        <g opacity={p1}>
          <Sky t={t} />
          <Clouds t={t} y={760} n={4} c="#ffffff" o={0.5} v={20} s={1.4} seed={9} />
          <g transform={`translate(960 560) scale(${zoom}) translate(-960 -560)`}>
            {[0, 1, 2].map((j) =>
              [0, 1, 2, 3, 4].map((i) => {
                const k = i + j * 5,
                  mid = k === 7,
                  x = 216 + i * 366 + (j % 2 ? 0 : 24),
                  y = 250 + j * 330,
                  sh = k === 8 ? bump(t, hit - 0.05, 0.9) : 0;
                return (
                  <g key={k}>
                    <Isle t={t} x={x} y={y} s={mid ? 1.08 : 0.98 * popIn(t, many + rnd(k) * 0.55)} seed={mid ? 0 : k + 1} fence={popIn(t, many + 0.6 + rnd(k * 3) * 0.5)} shake={sh} />
                    {k === 8 && t > hit - 0.75 && (
                      <g opacity={1 - pr(t, up - 0.1, up + 0.3)}>
                        {[0, 1, 2, 3].map((q) => <TallHat key={q} x={x + mix(260, 120, pr(t, hit - 0.75, hit, eo)) + q * 34} y={y + 64 + (q % 2) * 22 - Math.abs(Math.sin(t * 9 + q)) * 8} s={0.62} />)}
                      </g>
                    )}
                  </g>
                );
              }),
            )}
          </g>
          <Pop t={t} a={hit} b={up + 0.2} x={1400} y={890} s={74} c="#ffffff">
            attacked!
          </Pop>
        </g>
      )}
      {p2 > 0 && p3 < 1 && (
        <Iris id="i3a" x={960} y={260} p={p2}>
          <Sky t={t} x={260} />
          <Rays x={960} y={430} c="#fff6cf" o={0.35} a={t * 5} />
          <Place id="walltop" v={v2} d={1} op={0}>
            <g transform={`translate(0 ${sn(t, 4) * 8})`}>
              {/* a golden chair above everybody, and nobody in it */}
              <g stroke={WOOD} strokeWidth={7} strokeLinejoin="round">
                <path d="M826 640V350Q826 250 960 236Q1094 250 1094 350V640Z" fill="url(#pGold)" />
                <path d="M862 600V366Q864 290 960 280Q1056 290 1058 366V600Z" fill="#ef8f7d" />
                {[[826, 336], [960, 226], [1094, 336]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20} fill="#ffe27a" />)}
                <path d="M806 560H1114V640H806Z" fill="#ef8f7d" />
                <path d="M786 500H838V660H786ZM1082 500H1134V660H1082Z" fill="url(#pGold)" />
                <path d="M800 640H1120V690H800Z" fill="url(#pGold)" />
              </g>
              {/* a cobweb */}
              <g stroke="#ffffff" strokeWidth={3.4} fill="none" opacity={0.95}>
                <path d="M1094 350L1010 300M1094 350L990 380M1094 350L1020 450M1094 350L1090 470" />
                <path d="M1050 324Q1040 350 1038 366Q1046 386 1054 402Q1074 410 1092 410M1026 310Q1014 346 1010 374Q1022 400 1034 430Q1062 446 1090 446" />
                <path d={`M1034 430V${470 + sn(t, 2.4) * 14}`} />
                <circle cx={1034} cy={476 + sn(t, 2.4) * 14} r={8} fill={NAVY} stroke="none" />
              </g>
              <g fill="#ffffff">
                {[[760, 720, 74], [860, 700, 92], [980, 712, 104], [1100, 704, 88], [1190, 726, 66], [920, 760, 92], [1050, 764, 88], [800, 770, 60], [1150, 772, 56]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y + sn(t, 3, i * 0.13) * 4} r={q} />)}
              </g>
              <path d="M720 780Q960 850 1220 780" stroke="#cfe4f2" strokeWidth={16} fill="none" strokeLinecap="round" />
              <Bird t={t} x={mix(mix(300, 950, bq), 1900, bo)} y={mix(mix(200, 540, bq) - Math.sin(bq * Math.PI) * 70, 120, bo)} s={2} sit={t > sit && t < off} seed={3} />
            </g>
          </Place>
          <Pop t={t} a={wd(3, 'nobody')} b={so + 0.1} x={960} y={930} s={92} c="#ffffff">
            nobody above
          </Pop>
        </Iris>
      )}
      {p3 > 0 && (
        <Iris id="i3b" x={960} y={620} p={p3}>
          <Pages t={t} v={v3}>
            {/* land */}
            <g transform={`translate(500 690) scale(1 ${popIn(t, land - 0.1, 0.45)}) translate(-500 -690)`} stroke="#6f9a42" strokeWidth={5} strokeLinejoin="round">
              <path d="M200 700Q250 560 400 560Q520 470 660 560Q780 580 800 700Z" fill="#b9dd7c" />
              <path d="M170 712Q330 610 520 660T830 712Z" fill="#8fc255" />
              {[...Array(9)].map((_, i) => (
                <g key={i} transform={`translate(${250 + i * 62} ${702 - (i % 3) * 12}) rotate(${sn(t, 2.4, i * 0.1) * 6})`} stroke="#b9811f" strokeWidth={3}>
                  <path d="M0 0V-74" strokeWidth={5} />
                  {[0, 1, 2].map((k) => <g key={k}><ellipse cx={-7} cy={-50 - k * 13} rx={5} ry={10} fill="#ffd05a" transform={`rotate(-28 -7 ${-50 - k * 13})`} /><ellipse cx={7} cy={-50 - k * 13} rx={5} ry={10} fill="#ffd05a" transform={`rotate(28 7 ${-50 - k * 13})`} /></g>)}
                  <ellipse cy={-92} rx={5} ry={11} fill="#ffd05a" />
                </g>
              ))}
              <circle cx={700} cy={440 + sn(t, 4) * 5} r={42} fill="#ffd95a" stroke="#d79a2e" />
            </g>
            {/* freedom: an open door */}
            <g transform={`translate(1420 700) scale(1 ${popIn(t, free - 0.1, 0.45)}) translate(-1420 -700)`} stroke={WOOD} strokeWidth={6} strokeLinejoin="round">
              <path d="M1330 700V430A90 90 0 0 1 1510 430V700Z" fill="#dff3fc" />
              <path d="M1330 650Q1400 600 1510 640V700H1330Z" fill="#b9dd7c" strokeWidth={3} />
              <path d={`M1510 700V430A90 90 0 0 1 1510 380L${1630 + sn(t, 3) * 6} 350V742Z`} fill="#5fb0d8" />
              <path d="M1330 700V430A90 90 0 0 1 1510 430V700" fill="none" strokeWidth={14} />
              <Bird t={t} x={1420 + ((t * 40) % 60)} y={470} s={0.7} />
            </g>
            {[-1, 1].map((d) => (
              <Wall key={d} x={d < 0 ? 150 : 1120} y={d < 0 ? 806 : 806} w={d < 0 ? 700 : 600} h={118 * popIn(t, ts - 0.4, 0.5)} s={0.9} />
            ))}
            <Fig t={t} id="salute" x={960} y={mix(1850, 1010, pr(t, so + 0.35, so + 0.95, back))} gh={690} mood="calm" />
          </Pages>
          <Label t={t} a={ts} b={LE(3) + 1} x={960} y={150} c="#d98a12" s={64}>
            TRADITIONAL SECURITY
          </Label>
        </Iris>
      )}
    </g>
  );
};

/* 4  And it works. One morning a strange army arrives ... it would cost too much. */
const Ladder: React.FC<{x: number; y: number; h: number; a?: number; n?: number}> = ({x, y, h, a = 0, n = 5}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={WOOD} strokeLinecap="round">
    {[0, 1].map((k) => (
      <g key={k} stroke={k ? '#d8a566' : WOOD} strokeWidth={k ? 9 : 17}>
        <path d={`M-28 0V${-h}M28 0V${-h}`} />
        {[...Array(n)].map((_, i) => <path key={i} d={`M-28 ${(-h * (i + 0.7)) / n}H28`} />)}
      </g>
    ))}
  </g>
);
const S4: React.FC<T> = ({t}) => {
  const army = wd(4, 'army') - 0.7,
    look = wd(4, 'looks') - 0.1,
    fall = wd(4, 'hats'),
    turn = wd(4, 'off,'),
    home = wd(4, 'goes') - 0.1,
    det = wd(4, 'deterrence:'),
    war = wd(4, 'war') - 0.2,
    cost = wd(4, 'cost');
  const come = pr(t, army, look - 0.1, eo),
    back2 = pr(t, home, det + 0.7, lin),
    v = knock(fly(t, [[L(4) - 0.4, 960, 470, 1.0], [wd(4, 'works.'), 960, 440, 1.12], [army, 960, 560, 1.02], [look, 900, 640, 1.1], [look + 0.1, 900, 620, 1.12], [home, 960, 560, 1.02], [war, 1040, 540, 1.06]]), t, wd(4, 'works.'), 10),
    close = t > look && t < home,
    v2 = fly(t, [[look, 960, 640, 1.0], [look + 0.9, 960, 560, 1.05], [home, 960, 600, 1.1]]),
    p3 = pr(t, war, war + 0.45, ei),
    v3 = fly(t, [[war, 960, 560, 1.02], [cost, 1000, 540, 1.1], [LE(4) + 0.6, 1100, 540, 1.16]]),
    roll = pr(t, cost - 0.1, wd(4, 'much.') + 0.2, lin);
  return (
    <g>
      <Paint />
      {!close && p3 < 1 && (
        <Outside t={t} v={v}
          front={t > home && <g transform="translate(0 40)">{[0, 1, 2].map((i) => <Townie key={i} t={t} x={500 - i * 210 - back2 * 1300 + 700} y={1130} s={1.5} seed={60 + i} kind="soldier" walk={1.2} flip arm="up" hat={false} />)}{[0, 1, 2].map((i) => <TallHat key={i} x={500 - i * 210 - back2 * 1300 + 700} y={790 - Math.abs(Math.cos(t * 13 + i)) * 8} s={1.4} />)}</g>}>
          {t > look - 0.5 && <Ladder x={1440} y={870} h={150 * popIn(t, look - 0.5, 0.4)} a={8} n={4} />}
          {[...Array(3)].map((_, j) =>
            [...Array(11)].map((_, i) => {
              const k = i + j * 11,
                x0 = 380 + i * 122 + (j % 2) * 58,
                away = t > home;
              return (
                <Townie key={k} t={t} x={x0 - (1 - come) * 1900 - (away ? back2 * 2300 : 0)} y={916 + j * 46} s={0.72 + j * 0.1} seed={40 + k} kind="soldier" walk={come < 1 || away ? 1 : 0} flip={away} arm={away ? 'up' : 'down'} look={0.3} mood={away ? 'oh' : 'calm'} />
              );
            }),
          )}
          {t > home + 0.7 && (
            <Townie t={t} x={mix(2100, -100, pr(t, home + 0.7, war + 0.5, lin))} y={1070} s={1.25} seed={57} kind="soldier" walk={1.3} flip arm="up" mood="oh" look={-0.6} />
          )}
          <Pop t={t} a={wd(4, 'works.') - 0.1} b={army + 0.3} x={960} y={470} s={130} c={GOLD}>
            It works!
          </Pop>
        </Outside>
      )}
      {!close && p3 < 1 && (
        <Label t={t} a={det} b={war + 0.4} x={960} y={330} c="#d98a12" s={76}>
          DETERRENCE
        </Label>
      )}
      {close && (
        <Outside t={t} v={v2}>
          {[...Array(2)].map((_, j) =>
            [...Array(6)].map((_, i) => {
              const k = i + j * 6,
                x = 190 + i * 300 + (j ? 0 : 150),
                y = 940 + j * 240,
                s = j ? 2.1 : 1.6,
                up = pr(t, look + i * 0.04, look + 0.5 + i * 0.04),
                f = t - (fall - 0.12 + i * 0.09 + (1 - j) * 0.16),
                d = Math.max(0, f);
              return (
                <g key={k}>
                  <g transform={`translate(${x} ${y}) rotate(${-up * 4})`}>
                    <Townie t={t} x={0} y={0} s={s} seed={40 + k} kind="soldier" hat={false} mood={t > look + 0.3 ? 'oh' : 'calm'} arm="down" a={0} />
                  </g>
                  <TallHat x={x - up * 26 * s - d * 190} y={y - 203 * s + up * 5 * s - (d > 0 ? 260 * d - 900 * d * d : 0)} a={-up * 26 - d * 330} s={0.92 * s} />
                </g>
              );
            }),
          )}
        </Outside>
      )}
      {close && t < turn + 0.4 && (
        <g>
          {[340, 960, 1580].map((x, i) => (
            <path key={i} d={`M${x} ${430 - ((t * 260 + i * 60) % 130)}l-46 46M${x} ${430 - ((t * 260 + i * 60) % 130)}l46 46`} stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.8 * (1 - pr(t, fall - 0.2, fall))} />
          ))}
        </g>
      )}
      {p3 > 0 && (
        <Iris id="i4" x={960} y={560} p={p3}>
          <Outside t={t} v={v3}>
            <Ladder x={1500} y={880} h={170} a={7} n={4} />
            <Townie t={t} x={560} y={960} s={2.5} seed={41} kind="soldier" arm="give" look={0.8} mood={t > cost ? 'oh' : 'calm'} />
          </Outside>
          {/* the bill: it runs off the edge */}
          <Place id="walltop" v={v3} d={1} op={0}>
            <g transform="translate(700 660)">
              <path d={`M0 -70H${300 + roll * 760}V84H0Z`} fill="#fffdf6" stroke={WOOD} strokeWidth={6} strokeLinejoin="round" />
              <Txt x={40} y={30} s={78} c={CORAL} anchor="start">
                COST
              </Txt>
              <clipPath id="bill">
                <rect x={270} y={-70} width={Math.max(1, roll * 760)} height={150} />
              </clipPath>
              <g clipPath="url(#bill)">
                <Txt x={310} y={30} s={78} c={NAVY} anchor="start">
                  1,000,000,000
                </Txt>
              </g>
              <circle cx={300 + roll * 760} cy={6} r={56} fill="#f3e6c8" stroke={WOOD} strokeWidth={6} />
              <circle cx={300 + roll * 760} cy={6} r={24} fill="#fffdf6" stroke={WOOD} strokeWidth={5} />
            </g>
          </Place>
          <Pop t={t} a={wd(4, 'never')} b={LE(4) + 1} x={960} y={230} s={92} c="#ffffff">
            no war at all
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 5  But next door lives a queen who cannot sleep either ... Both watch the balance of power. */
const S5: React.FC<T> = ({t}) => {
  const q = wd(5, 'queen') - 0.15,
    plan = wd(5, 'planning,'),
    b1 = wd(5, 'builds') - 0.3,
    h1 = wd(5, 'higher'),
    so = wd(5, 'So'),
    h2 = wd(5, 'higher', 2),
    both = wd(5, 'Both') - 0.3,
    bal = wd(5, 'balance');
  const v1 = fly(t, [[L(5) - 0.4, 900, 560, 1.04], [q, 900, 520, 1.12], [plan, 960, 460, 1.3], [b1 + 0.4, 980, 440, 1.36]]),
    up = popIn(t, q, 0.5),
    hers = kf(t, [[h1 - 0.35, 230], [h1 + 0.25, 330], [h2 + 0.1, 330], [h2 + 0.4, 520], [h2 + 0.75, 520], [h2 + 1, 760]], back),
    his = kf(t, [[h2 - 0.4, 280], [h2, 430], [h2 + 0.4, 430], [h2 + 0.7, 650], [h2 + 0.95, 650], [h2 + 1.2, 860]], back),
    v2 = knock(knock(fly(t, [[b1, 960, 620, 1.3], [h1 + 0.3, 1040, 560, 1.32], [so + 0.2, 900, 560, 1.3], [h2 + 0.2, 960, 480, 1.14], [both, 960, 420, 1.06]]), t, h1, 10), t, h2, 12),
    p1 = pr(t, b1, b1 + 0.45, ei),
    p2 = pr(t, both, both + 0.45, ei),
    v3 = fly(t, [[both, 960, 600, 1.2], [bal, 960, 540, 1.0], [LE(5) + 0.6, 960, 530, 1.06]]),
    tilt = Math.sin((t - both) * 2.1) * 7;
  const pan = (d: number): P => [960 + Math.cos(((tilt + (d < 0 ? 180 : 0)) * Math.PI) / 180) * 520, 330 + Math.sin(((tilt + (d < 0 ? 180 : 0)) * Math.PI) / 180) * 520];
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <Top t={t} v={v1}
          far={
            <g>
              <Fig t={t} id="folded" x={1230} y={mix(1080, 762, up)} gh={500} mood={t > plan - 0.3 ? 'sly' : 'worry'} lx={-0.8} ground={false} seed={0.9} />
              <g transform={`translate(1040 ${mix(700, 440, up)}) scale(1.25)`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
                <path d="M0 0L-26 90M0 0L26 90M0 0V90" strokeWidth={9} stroke="#8a6a4a" />
                <g transform={`rotate(${-8 + sn(t, 3) * 5})`}>
                  <path d="M-62 -14L-16 -11V11L-62 14Z" fill="url(#pGold)" />
                  <path d="M-18 -10H38V10H-18Z" fill="#c9a6de" />
                  <path d="M38 -7H70V7H38Z" fill="url(#pGold)" />
                </g>
              </g>
            </g>
          }
          name="tp5">
          <Fig t={t} id="think" x={480} y={1050} gh={600} mood={t > q ? 'worry' : 'calm'} lx={0.9} />
          {t > plan - 0.5 && (
            <g>
              {[[1130, 310, 9], [1084, 280, 14]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * popIn(t, plan - 0.5 + i * 0.08)} fill="#fff" stroke={NAVY} strokeWidth={4} />)}
              <g transform={`translate(920 196) scale(${popIn(t, plan - 0.3, 0.45)})`}>
                <path d="M-140 10A62 62 0 0 1 -110 -82A80 80 0 0 1 10 -110A84 84 0 0 1 120 -70A66 66 0 0 1 134 40A70 70 0 0 1 50 100A90 90 0 0 1 -70 94A60 60 0 0 1 -140 10Z" fill="#fff" stroke={NAVY} strokeWidth={5} />
                <Wall x={-72} y={70} w={144} h={92} s={0.7} line={3} />
                <Txt x={0} y={52} s={86} c={CORAL}>
                  ?
                </Txt>
              </g>
            </g>
          )}
        </Top>
      )}
      {p1 > 0 && p2 < 1 && (
        <Iris id="i5a" x={960} y={500} p={p1}>
          <Twin t={t} v={v2} his={his} hers={hers}>
            <Dust t={t} a={h1 + 0.1} x={1190} y={842 - hers} w={190} n={9} r={26} />
            <Dust t={t} a={h2} x={730} y={842 - his} w={190} n={9} r={26} />
            <Dust t={t} a={h2 + 0.4} x={1190} y={842 - hers} w={190} n={9} r={26} />
            {/* a cloud that has to go round */}
            <g transform={`translate(${mix(520, 960, pr(t, so, both, eio))} ${mix(300, 150, pr(t, so, both - 0.3, eio))}) scale(.62)`}>
              {[[-80, 10, 50], [-20, -20, 66], [50, -14, 60], [100, 14, 44], [10, 24, 60]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" stroke="#9fc4dc" strokeWidth={6} />)}
              {[[-80, 10, 50], [-20, -20, 66], [50, -14, 60], [100, 14, 44], [10, 24, 60]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" />)}
              <path d="M-20 -6v14M30 -6v14M-6 26q10 -8 20 0" stroke={NAVY} strokeWidth={7} strokeLinecap="round" fill="none" />
            </g>
          </Twin>
          {[[h1, 1290, 'higher'], [h2, 610, 'higher']].map(([a, x], i) => (
            <Arrow3 key={i} t={t} a={(a as number) - 0.1} x={x as number} y={430} c={i ? '#d98a12' : LILAC} />
          ))}
        </Iris>
      )}
      {p2 > 0 && (
        <Iris id="i5b" x={960} y={420} p={p2}>
          <Sky t={t} x={120} />
          <Clouds t={t} y={860} n={6} c="#ffffff" o={0.9} v={18} s={1.5} seed={5} />
          <Clouds t={t} y={1010} n={6} c="#ffffff" o={0.95} v={-14} s={1.7} seed={8} />
          <Place id="walltop" v={v3} d={1} op={0}>
            <g stroke={WOOD} strokeWidth={7} strokeLinejoin="round">
              <path d="M936 330L916 960H1004L984 330Z" fill="url(#pGold)" />
              <path d="M800 960H1120L1090 910H830Z" fill="url(#pGold)" />
              <g transform={`translate(960 330) rotate(${tilt})`}>
                <path d="M-530 -14Q0 -54 530 -14V14Q0 -10 -530 14Z" fill="url(#pGold)" />
              </g>
              <circle cx={960} cy={318} r={34} fill="#ffe27a" />
              {[-1, 1].map((d) => {
                const [x, y] = pan(d);
                return (
                  <g key={d}>
                    <path d={`M${x} ${y}L${x - 190} ${y + 330}M${x} ${y}L${x + 190} ${y + 330}`} strokeWidth={6} stroke="#a8812f" />
                    <path d={`M${x - 216} ${y + 326}H${x + 216}Q${x + 150} ${y + 396} ${x} ${y + 396}Q${x - 150} ${y + 396} ${x - 216} ${y + 326}Z`} fill="url(#pGold)" />
                  </g>
                );
              })}
            </g>
            {[-1, 1].map((d) => {
              const [x, y] = pan(d);
              return (
                <g key={d}>
                  <Wall x={x - (d < 0 ? 20 : 150)} y={y + 328} w={170} h={236} tone={d < 0 ? 'honey' : 'lilac'} s={0.9} />
                  <Fig t={t} id={d < 0 ? 'call' : 'folded'} x={x + d * 94} y={y + 330} gh={250} flip={d < 0 && Math.sin(t * 1.4) > 0.6} mood="worry" seed={d < 0 ? 0.3 : 0.8} ground={false} lx={d < 0 ? 0.8 : -0.9} />
                </g>
              );
            })}
          </Place>
          <Label t={t} a={bal} b={LE(5) + 1} x={960} y={150} c="#d98a12" s={68}>
            BALANCE OF POWER
          </Label>
        </Iris>
      )}
    </g>
  );
};
/** a fat arrow that points up */
const Arrow3: React.FC<{t: number; a: number; x: number; y: number; c: string}> = ({t, a, x, y, c}) =>
  t < a || t > a + 0.9 ? null : (
    <g transform={`translate(${x} ${y - 50 * pr(t, a, a + 0.9)}) scale(${popIn(t, a, 0.25)})`} opacity={1 - pr(t, a + 0.6, a + 0.9)}>
      <path d="M0 -90L74 0H34V84H-34V0H-74Z" fill={c} stroke="#fff" strokeWidth={10} strokeLinejoin="round" />
    </g>
  );

/* 6  They could talk. Countries sign treaties, join alliances ... Then he orders more bricks. */
const Arm2: React.FC<{x: number; y: number; d: number; c: string; cuff: string; skin: string}> = ({x, y, d, c, cuff, skin}) => (
  <g transform={`translate(${x} ${y}) scale(${d} 1)`} stroke={WOOD} strokeWidth={6} strokeLinejoin="round">
    <path d="M-900 -62H-120V62H-900Z" fill={c} />
    <path d="M-150 -72H-84V72H-150Z" fill={cuff} />
    <path d="M-84 -46Q-20 -58 26 -40L86 -36Q104 -26 86 -12L30 -8L88 2Q104 16 84 24L24 26L70 38Q80 54 58 58Q-20 66 -84 46Z" fill={skin} />
  </g>
);
const S6: React.FC<T> = ({t}) => {
  const tr = wd(6, 'Countries') - 0.3,
    al = wd(6, 'join') - 0.2,
    so = wd(6, 'even') - 0.15,
    king = wd(6, 'The') - 0.25,
    more = wd(6, 'orders') - 0.15;
  const v0 = fly(t, [[L(6) - 0.4, 960, 520, 1.03], [tr, 960, 480, 1.14]]),
    v1 = fly(t, [[tr, 957, 470, 1.35], [al - 0.2, 957, 450, 1.55], [al + 0.4, 960, 640, 1.16], [so, 960, 660, 1.2]]),
    v3 = fly(t, [[king, 1000, 560, 1.3], [more, 1060, 540, 1.36], [more + 0.3, 1040, 540, 1.24], [LE(6) + 0.8, 1060, 540, 1.3]]),
    p1 = pr(t, tr, tr + 0.4, ei),
    p2 = pr(t, so, so + 0.4, ei),
    p3 = pr(t, king, king + 0.4, ei),
    H = 420,
    Y = 842 - H,
    br = pr(t, wd(6, 'sign') - 0.3, wd(6, 'treaties,') + 0.1, eio),
    sg = pr(t, wd(6, 'treaties,'), al - 0.05, lin),
    hand = pr(t, so + 0.2, wd(6, 'soldiers') - 0.1, eio);
  const w = 370 * br;
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <Top t={t} v={v0} far={<Fig t={t} id="folded" x={1230} y={762} gh={500} mood="calm" lx={t > wd(6, 'talk.') ? -0.9 : 0.5} ground={false} seed={0.9} />} name="tp6">
          <Fig t={t} id="think" x={560} y={1050} gh={600} mood="calm" lx={t > wd(6, 'talk.') - 0.1 ? 0.9 : -0.8} />
          <Speech x={840} y={420} w={190} h={130} tip={[-150, 60]} p={popIn(t, wd(6, 'talk.') - 0.2) * 0.9}>
            {[-46, 0, 46].map((d, i) => <circle key={d} cx={d} cy={-sn(t, 0.8, i * 0.2) * 8} r={13} fill="#d98a12" />)}
          </Speech>
          <Speech x={1010} y={250} w={190} h={130} tip={[140, 40]} p={popIn(t, wd(6, 'talk.') + 0.1) * 0.9}>
            {[-46, 0, 46].map((d, i) => <circle key={d} cx={d} cy={-sn(t, 0.8, i * 0.2 + 0.4) * 8} r={13} fill={LILAC} />)}
          </Speech>
        </Top>
      )}
      {p1 > 0 && p2 < 1 && (
        <Iris id="i6a" x={960} y={420} p={p1}>
          <Twin t={t} v={v1} his={H} hers={H - 6}>
            {/* a treaty is a paper bridge between two walls */}
            <g stroke={WOOD} strokeWidth={4} strokeLinejoin="round">
              <path d={`M765 ${Y - 10}Q${772 + w / 2} ${Y + 34 * br} ${772 + w} ${Y - 10}V${Y + 86}Q${772 + w / 2} ${Y + 130 * br} 765 ${Y + 86}Z`} fill="#fffdf6" />
              {[1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${772 + (w * i) / 6} ${Y - 10 + 44 * br * Math.sin((i / 6) * Math.PI) * 0.75}v94`} stroke="#d8c7a4" strokeWidth={3} />)}
            </g>
            {br > 0.95 && (
              <g>
                <Txt x={957} y={Y + 62} s={42} c={NAVY}>
                  TREATY
                </Txt>
                {[-1, 1].map((d) => {
                  const x0 = 957 + d * 132 - 32,
                    q = sg * 64;
                  return (
                    <g key={d}>
                      <path d={`M${x0} ${Y + 92}${[...Array(9)].map((_, i) => (i * 8 <= q ? `q4 ${i % 2 ? 13 : -15} 8 0` : '')).join('')}`} stroke={d < 0 ? '#d98a12' : '#7f5fb8'} strokeWidth={5} fill="none" strokeLinecap="round" />
                      <g transform={`translate(${x0 + q} ${Y + 90 + Math.sin(t * 24) * 4 * (sg < 1 ? 1 : 0)}) rotate(${d < 0 ? -30 : 30})`} stroke={WOOD} strokeWidth={3} strokeLinejoin="round">
                        <path d="M0 0L-8 -20H8Z" fill="#dfe3e8" />
                        <path d="M-8 -20H8V-104Q0 -112 -8 -104Z" fill={d < 0 ? YELLOW : '#b492dd'} />
                      </g>
                    </g>
                  );
                })}
              </g>
            )}
            {t > al && (
              <g>
                <ellipse cx={960} cy={900} rx={760 * popIn(t, al)} ry={130} fill="#fffbe6" opacity={0.75} />
                {[0, 1].map((i) => {
                  const p = popIn(t, wd(6, 'alliances,') - 0.1 + i * 0.12);
                  return (
                    <g key={i} transform={`translate(${735 + i * 450} ${890 + sn(t, 0.9, i * 0.5) * 6})`} stroke={NAVY} strokeWidth={5} strokeLinecap="round">
                      <path d={`M${-90} 0Q-40 ${-40 * p} ${-90 + 90 * p} ${-10 * p}M90 0Q40 ${-40 * p} ${90 - 90 * p} ${-10 * p}`} stroke={NAVY} strokeWidth={26} fill="none" />
                      <path d={`M${-90} 0Q-40 ${-40 * p} ${-90 + 90 * p} ${-10 * p}M90 0Q40 ${-40 * p} ${90 - 90 * p} ${-10 * p}`} stroke="#ffd9a8" strokeWidth={17} fill="none" />
                      {p > 0.9 && <circle cy={-10} r={18} fill="#ffd9a8" />}
                    </g>
                  );
                })}
                {[0, 1, 2].map((i) => <Isle key={i} t={t} x={510 + i * 450} y={880 + sn(t, 0.9, i * 0.5) * 6} s={1.15 * popIn(t, al + i * 0.12)} seed={[0, 5, 8][i]} />)}
              </g>
            )}
          </Twin>
          <Label t={t} a={wd(6, 'alliances,')} b={so + 0.3} x={960} y={170} c="#d98a12" s={62}>
            ALLIANCE
          </Label>
        </Iris>
      )}
      {p2 > 0 && p3 < 1 && (
        <Iris id="i6b" x={960} y={540} p={p2}>
          <Place id="walltop" v={fly(t, [[so, 960, 470, 1.2], [king, 1000, 460, 1.3]])} d={1} />
          <Clouds t={t} y={820} n={5} c="#ffffff" o={0.9} v={20} s={1.4} seed={4} />
          <g transform={`translate(${mix(-560, 0, hand)} ${sn(t, 2.2) * 6})`}>
            <g transform="translate(960 560) rotate(-2)" stroke={WOOD} strokeWidth={7} strokeLinejoin="round">
              <rect x={-250} y={-200} width={500} height={330} rx={24} fill="#fffdf6" />
              <rect x={-250} y={-200} width={500} height={86} rx={24} fill="#ffe08a" />
              <g stroke="none">
                <Txt x={0} y={-138} s={48} c={NAVY}>
                  WE ARE HERE
                </Txt>
              </g>
              {[...Array(21)].map((_, i) => <circle key={i} cx={-186 + (i % 7) * 62} cy={-66 + Math.floor(i / 7) * 62} r={16 * popIn(t, so + 0.3 + i * 0.03)} fill="#33496e" strokeWidth={4} />)}
            </g>
            <Arm2 x={690} y={650} d={1} c="#f8ecd2" cuff="#f3bb3c" skin="#c8885c" />
          </g>
          <g transform={`translate(${mix(700, 0, pr(t, wd(6, 'where') - 0.1, wd(6, 'soldiers') + 0.1, eio))} ${sn(t, 2.2, 0.3) * 6})`}>
            <Arm2 x={1250} y={500} d={-1} c="#8a5aa8" cuff="#d9d9e2" skin="#cd8d61" />
          </g>
        </Iris>
      )}
      {p3 > 0 && (
        <Iris id="i6c" x={1330} y={440} p={p3}>
          <Bed t={t} v={v3}>
            {/* an easel with a treaty nobody has signed */}
            <g stroke={WOOD} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
              <path d="M1290 380L1190 1010M1390 380L1500 1010M1340 380V960" strokeWidth={18} />
              <path d="M1290 380L1190 1010M1390 380L1500 1010M1340 380V960" stroke="#d8a566" strokeWidth={9} />
              <path d="M1150 772H1530" strokeWidth={24} />
              <path d="M1150 772H1530" stroke="#d8a566" strokeWidth={14} />
              <rect x={1170} y={360} width={340} height={400} fill="#fffdf6" />
            </g>
            <Txt x={1340} y={446} s={58} c={NAVY}>
              TREATY
            </Txt>
            <path d="M1212 500H1468M1212 536H1468M1212 572H1400" stroke="#cbbfa6" strokeWidth={9} strokeLinecap="round" />
            <path d="M1220 706H1460" stroke={NAVY} strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" />
            {t > more && (
              <g strokeDasharray={900} strokeDashoffset={900 * (1 - pr(t, more, wd(6, 'bricks.') + 0.1, lin))} fill="none" stroke={CORAL} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round">
                <path d="M1210 560H1410V690H1210ZM1210 560L1260 500H1460L1410 560M1460 500V630L1410 690" fill={t > wd(6, 'bricks.') ? '#f0d3a2' : 'none'} />
              </g>
            )}
            <Fig t={t} id={t > more ? 'command' : 'think'} x={t > more ? 800 : 900} y={1046} gh={760} mood={t > more ? 'happy2' : 'worry'} lx={0.9} ly={t > more ? 0 : 0.2} a={bump(t, more, 0.3) * -3} />
          </Bed>
        </Iris>
      )}
    </g>
  );
};

/* 7  But only the clinic has any left ... and the doctor works next door. */
const CX = 950,
  CY = 908,
  CS = 1.42;
/** the king's head, big, against one of the places */
const BigKing: React.FC<{t: number; lx: number; ly?: number; mood?: Mood; flip?: boolean}> = ({t, lx, ly = 0, mood = 'calm', flip}) => <Fig t={t} id="think" x={960} y={1690} gh={1300} mood={mood} lx={lx} ly={ly} flip={flip} ground={false} />;
const SATCHEL = (
  <g stroke={WOOD} strokeWidth={7} strokeLinejoin="round">
    <path d="M96 320Q40 520 60 700" fill="none" stroke="#8a5a3c" strokeWidth={16} />
    <rect x={-22} y={690} width={170} height={130} rx={20} fill="#c97b4a" />
    <rect x={-22} y={690} width={170} height={56} rx={20} fill="#dd9560" />
    <Heart x={63} y={782} s={0.9} c="#fff3df" />
  </g>
);
const S7: React.FC<T> = ({t}) => {
  const cl0 = wd(7, 'clinic'),
    k1 = wd(7, 'The', 2) - 0.1,
    c1 = wd(7, 'at') + 0.05,
    k2 = wd(7, 'He') - 0.08,
    w1 = wd(7, 'at', 2) + 0.05,
    fri = wd(7, 'By') - 0.12,
    up = wd(7, 'wall', 2) - 0.25,
    doc = wd(7, 'and') - 0.05,
    gate = wd(7, 'works') - 0.05,
    gone = pr(t, fri + 0.1, up + 0.1, lin);
  const v1 = fly(t, [[L(7) - 0.4, 960, 560, 1.03], [cl0, 950, 640, 1.2], [k1, 950, 650, 1.28]]),
    v3 = fly(t, [[fri, 950, 640, 1.18], [up, 980, 520, 1.05]]),
    v4 = fly(t, [[up, 960, 380, 1.45], [wd(7, 'higher,'), 960, 330, 1.3], [doc, 960, 420, 1.12]]),
    v5 = fly(t, [[doc, 960, 690, 1.5], [gate, 960, 690, 1.42]]),
    v6 = fly(t, [[gate, 960, 640, 1.12], [LE(7) + 0.8, 960, 690, 1.4]]),
    rowsUp = pr(t, up + 0.15, wd(7, 'higher,'), eio),
    walk = pr(t, gate - 0.3, LE(7) + 1.0, lin);
  return (
    <g>
      <Paint />
      {t < k1 ? (
        <Street t={t} v={v1}>
          <Clinic t={t} x={CX} y={CY} s={CS} open={pr(t, cl0 - 0.1, cl0 + 0.3)} />
          <Fig t={t} id="doctor" x={mix(CX, 700, pr(t, cl0, cl0 + 0.7, eio))} y={mix(CY - 4, 960, pr(t, cl0, cl0 + 0.7, eio))} gh={400} mood="happy2" o={t > cl0 ? 1 : 0} />
          <Fig t={t} id="think" x={1540} y={1050} gh={560} flip mood="calm" lx={0.9} />
        </Street>
      ) : t < c1 ? (
        <Street t={t} v={{cx: 600, cy: 420, z: 1.5, r: 0}}>
          <BigKing t={t} lx={-1} mood="calm" />
        </Street>
      ) : t < k2 ? (
        <Street t={t} v={fly(t, [[c1, 950, 660, 1.46], [k2, 950, 650, 1.54]])}>
          <Clinic t={t} x={CX} y={CY} s={CS} open={1} />
          <Fig t={t} id="doctor" x={1240} y={960} gh={400} mood="worry" flip />
          <Fig t={t} id="point" x={680} y={985} gh={430} mood="worry" lx={0.2} a={Math.sin(t * 17) * 4} />
        </Street>
      ) : t < w1 ? (
        <Street t={t} v={{cx: 1300, cy: 420, z: 1.5, r: 0}}>
          <BigKing t={t} lx={1} ly={-0.6} mood="sly" />
        </Street>
      ) : t < fri ? (
        <Square t={t} v={fly(t, [[w1, 960, 420, 1.35], [fri, 960, 360, 1.45]])} rows={8} name="sq7a" />
      ) : t < up ? (
        <Street t={t} v={v3}>
          <Clinic t={t} x={CX} y={CY} s={CS} gone={gone} open={0} />
          {[...Array(26)].map((_, i) => {
            const a = fri + 0.05 + i * 0.055,
              q = (t - a) / 0.75,
              side = rnd(i * 3) - 0.5;
            if (q < 0 || q > 1) return null;
            const y0 = CY - 384 * (1 - i / 27);
            return <Brick key={i} x={CX + side * 640 * (1 - q * 0.3) + q * q * 700} y={y0 - q * 260 - q * q * 620} w={58} tone="clinic" a={q * 260 * (side > 0 ? 1 : -1)} />;
          })}
          <Dust t={t} a={fri + 0.1} x={CX} y={CY} w={900} n={18} r={40} />
          <Fig t={t} id="doctor" x={1430} y={985} gh={430} mood="shock" flip lx={0.9} />
          <Fig t={t} id="book" x={470} y={1000} gh={450} mood="worry" lx={0.6} ly={-0.3} />
        </Street>
      ) : t < doc ? (
        <Square t={t} v={knock(v4, t, wd(7, 'higher,') - 0.05, 12)} rows={8 + 2 * rowsUp} clinic={2 * rowsUp} name="sq7b">
          {[...Array(16)].map((_, i) => {
            const a = up + (i % 8) * 0.1 + (i > 7 ? 0.35 : 0),
              q = (t - a) / 0.5;
            return q > 0 && q < 1 ? <Brick key={i} x={500 + (i % 8) * 150 + (1 - q) * -260} y={mix(-90, 118 - (i > 7 ? 22 : 0), q * q)} w={54} tone="clinic" a={(1 - q) * -120} /> : null;
          })}
          <Dust t={t} a={wd(7, 'higher,') - 0.05} x={960} y={84} w={1300} n={26} />
          <Point t={t} a={wd(7, 'two')} b={doc + 1} x={1240} y={98} dx={90} dy={190} s={46}>
            2 rows higher
          </Point>
        </Square>
      ) : t < gate ? (
        <Street t={t} v={v5}>
          <Clinic t={t} x={CX} y={CY} s={CS} gone={1} open={pr(doc + 0.35 - t, 0, 0.3)} />
          <Fig t={t} id="doctor" x={820} y={965} gh={430} mood="worry" lx={0.8} front={SATCHEL} />
          <g transform={`translate(${mix(1010, 1002, pr(t, doc + 0.4, doc + 0.6))} 792) rotate(${pr(t, doc + 0.55, doc + 0.85) * 90})`} stroke={WOOD} strokeWidth={4}>
            <path d="M0 0H-40M-30 0V11M-40 0V11" stroke="url(#pGold)" strokeWidth={8} fill="none" />
            <circle cx={12} r={13} fill="none" stroke="#e0a030" strokeWidth={8} />
          </g>
        </Street>
      ) : (
        <Gate t={t} v={v6} name="gt7"
          out={<Fig t={t} id="doctor" x={mix(880, 962, walk)} y={mix(950, 838, walk) - Math.abs(Math.sin(t * 8)) * 6} gh={mix(420, 190, walk)} mood="worry" lx={0.9} a={Math.sin(t * 8) * 1.8} front={SATCHEL} />}>
          <Fig t={t} id="salute" x={490} y={1035} gh={560} mood="calm" lx={0.7} />
          <Townie t={t} x={1390} y={1040} s={1.7} seed={8} arm="wave" flip mood="oh" look={0.6} />
          <Townie t={t} x={1540} y={1050} s={1.7} seed={12} child arm="wave" flip mood="oh" look={0.6} />
        </Gate>
      )}
    </g>
  );
};

/* 8  Today, six o'clock. The last brick goes in. The trumpeter takes a deep breath, and coughs. The drummer ... The front row ... */
const S8: React.FC<T> = ({t}) => {
  const six = wd(8, 'six') - 0.05,
    inn = wd(8, 'in.'),
    br = wd(8, 'trumpeter') - 0.2,
    c1 = wd(8, 'coughs.'),
    d1 = wd(8, 'coughs.', 2),
    f1 = wd(8, 'coughs.', 3);
  const v = knock(knock(fly(t, [[L(8) - 0.4, 960, 560, 1.03], [six - 0.2, 760, 480, 1.18], [six + 0.55, 720, 470, 1.22], [wd(8, 'last'), 960, 470, 1.06], [inn, 960, 400, 1.12], [br + 0.4, 1030, 640, 1.32], [c1, 1040, 630, 1.34], [d1 - 0.35, 1070, 660, 1.24], [d1, 1075, 660, 1.27], [f1 - 0.45, 970, 720, 1.3], [LE(8) + 0.7, 960, 700, 1.2]]), t, inn, 20), t, c1, 10),
    q = pr(t, wd(8, 'last') - 0.2, inn, ei),
    blow = pr(t, wd(8, 'takes'), c1 - 0.12) * (1 - pr(t, c1, c1 + 0.12)),
    [hx, hy] = horn(),
    sw = Math.sin(t * 3.4) * 5 * (1 - q);
  const row = 8;
  return (
    <g>
      <Paint />
      <Square t={t} v={v} rows={10} clinic={2} h={6} m={0} name="sq8" behind={null}>
        {/* six strokes of the clock */}
        {t > six && t < six + 1.1 && [0, 1, 2].map((i) => {
          const p = cl((t - six - i * 0.2) / 0.7);
          return p > 0 && p < 1 ? <circle key={i} cx={300} cy={240} r={56 + p * 90} fill="none" stroke={GOLD} strokeWidth={14 * (1 - p)} opacity={1 - p} /> : null;
        })}
        {[...Array(26)].map((_, i) => <rect key={i} x={((rnd(i) * 1900 + t * 30) % 1900) + 20} y={(rnd(i * 3) * 900 + t * (60 + 50 * rnd(i * 5))) % 900} width={13} height={20} rx={3} fill={['#ffd23a', '#ef7d6a', '#7cc0e0', '#b8a2ea'][i % 4]} opacity={t < c1 ? 0.9 : 0.9 * (1 - pr(t, c1, c1 + 1))} transform={`rotate(${(t * 90 + i * 40) % 360} ${((rnd(i) * 1900 + t * 30) % 1900) + 26} ${((rnd(i * 3) * 900 + t * (60 + 50 * rnd(i * 5))) % 900) + 10})`} />)}
        <g transform={`rotate(${sw} 960 -300)`}>
          {t < inn && <path d={`M960 -300V${mix(-160, 26, q) - 26}`} stroke={WOOD} strokeWidth={5} />}
          <Brick x={960} y={mix(-160, 50, q)} w={74} ribbon />
        </g>
        <Dust t={t} a={inn} x={960} y={76} w={900} n={24} />
        <Row t={t} n={row} x0={620} x1={1330} y={972} s={0.84} seed={20}
          f={(i) => {
            const a = f1 - 0.12 + i * 0.09;
            return {look: t > c1 && t < f1 ? 0.5 : 0, mood: t > a ? 'sick' : t > c1 ? 'oh' : 'joy', arm: t > c1 || i % 2 ? 'down' : 'wave', a: jerk(t, a, a + 0.75)};
          }} />
        {[...Array(row)].map((_, i) => <Hack key={i} t={t} a={f1 - 0.12 + i * 0.09} x={mix(620, 1330, i / 7) + 18} y={820} s={0.5} far={24} rise={64 + rnd(i) * 40} life={3} seed={i + 5} dir={i % 2 ? 1 : -1} />)}
        <Drummer t={t} x={1440} y={1042} cough={d1} mood={t > d1 + 1 ? 'worry' : t > c1 ? 'shock' : 'calm'} />
        <Fig t={t} id="command" x={500} y={1050} gh={700} mood={t > c1 ? 'shock' : 'happy2'} lx={0.8} />
        <Fig t={t} id="trumpet" x={TX} y={TY} gh={TG} blow={blow} a={-blow * 4 + jerk(t, c1) * 1.2} mood={t > c1 ? 'worry' : 'calm'} lx={0.8} />
        <Hack t={t} a={c1} x={hx + 6} y={hy} s={1.1} far={70} rise={70} life={4.5} />
        <Hack t={t} a={d1} x={1350} y={570} dir={-1} s={0.95} far={60} rise={80} life={4} seed={3} />
      </Square>
    </g>
  );
};

/* 9  Arrest that cough, says the king. A hundred guards march out ... every one has caught it. */
const S9: React.FC<T> = ({t}) => {
  const hun = wd(9, 'A') - 0.15,
    turn = wd(9, 'guards'),
    out = wd(9, 'march') - 0.12,
    later = wd(9, 'An') - 0.15,
    c1 = wd(9, 'caught') + 0.02,
    c2 = wd(9, 'caught') + 0.62;
  const v1 = fly(t, [[L(9) - 0.4, 800, 650, 1.46], [wd(9, 'Arrest'), 780, 650, 1.56], [hun, 820, 660, 1.5]]),
    v2 = fly(t, [[hun, 960, 620, 1.2], [turn, 960, 580, 1.03], [out, 960, 600, 1.08]]),
    v3 = fly(t, [[out, 900, 620, 1.1], [later, 1060, 620, 1.2]]),
    v4 = fly(t, [[later, 760, 560, 1.12], [wd(9, 'every'), 900, 650, 1.14], [c1, 960, 700, 1.2], [LE(9) + 0.7, 1080, 690, 1.3]]),
    side = t > turn,
    sq = Math.abs(t - turn) < 0.12 ? Math.abs(t - turn) / 0.12 : 1;
  const run = (t - out) * 330,
    hour = pr(t, later, wd(9, 'later,') + 0.3, eio);
  return (
    <g>
      <Paint />
      {t < hun ? (
        <Place id="square_blur" v={v1} d={1}>
          <Fig t={t} id="command" x={560} y={1120} gh={780} mood="sly" lx={1} a={bump(t, wd(9, 'Arrest'), 0.35) * -4} />
          <Puff t={t} x={mix(1000, 1120, pr(t, wd(9, 'Arrest'), hun))} y={520} s={1.35} look={-1} mood={t > wd(9, 'that') ? 'wow' : 'sleepy'} />
        </Place>
      ) : t < out ? (
        <Square t={t} v={v2} rows={10} clinic={2} h={6} m={5} name="sq9b">
          {[...Array(100)].map((_, k) => {
            const j = Math.floor(k / 10),
              i = k % 10,
              gh = 220 + j * 26,
              w = 1080 + j * 74,
              dx = popIn(t, hun + (9 - j) * 0.02, 0.3);
            return (
              <g key={k} transform={`translate(${960 + (i - 4.5) * (w / 9.6)} ${(1 - dx) * 60}) scale(${side ? -sq : sq} 1)`}>
                <Fig t={t} id="salute" x={0} y={760 + j * 47} gh={gh} lx={side ? 0.8 : 0} seed={rnd(k)} ground={false} />
              </g>
            );
          })}
        </Square>
      ) : t < later ? (
        <Street t={t} v={v3}>
          <Puff t={t} x={760 + run * 1.05} y={560 + sn(t, 1.1) * 30} s={1.3} look={-1} />
          {[...Array(6)].map((_, i) => <NetGuard key={i} t={t} x={470 - i * 190 + run} y={1040 + (i % 2) * 14} gh={520} flip march={1} lx={-0.7} seed={i * 0.13} />)}
        </Street>
      ) : (
        <Square t={t} v={v4} rows={10} clinic={2} h={6} m={5 + 60 * hour} name="sq9c">
          {t < wd(9, 'every') && <circle cx={300} cy={240} r={62} fill="none" stroke={GOLD} strokeWidth={8} opacity={0.5 + 0.5 * sn(t, 0.5)} />}
          {[...Array(8)].map((_, i) => {
            const x = 1640 + i * 200 - pr(t, later, c1 - 0.2, lin) * 1240 - Math.max(0, t - c1 + 0.2) * 30,
              still = pr(t, c1 - 0.3, c1);
            return (
              <g key={i}>
                <NetGuard t={t} x={x} y={1040 + (i % 2) * 14} gh={540} march={1 - still * 0.8} mood={t > c1 ? 'worry' : 'calm'} seed={i * 0.13} puff={popIn(t, c1 + i * 0.03)} lx={-0.4} a={jerk(t, c1, c2)} />
                {i === 5 && <Puff t={t} x={x + 74} y={600} s={0.62 * popIn(t, c1 + 0.5)} seed={9} />}
              </g>
            );
          })}
        </Square>
      )}
    </g>
  );
};

/* 10  Shut the gate! No flour, no post, no doctor. But the cough does not mind. It is already inside. */
const S10: React.FC<T> = ({t}) => {
  const slam = wd(10, 'gate!') - 0.05,
    fl = wd(10, 'flour,'),
    po = wd(10, 'post,'),
    dr = wd(10, 'doctor.'),
    out = wd(10, 'No') - 0.12,
    inn = wd(10, 'But') - 0.12,
    mind = wd(10, 'mind.'),
    ins = wd(10, 'inside.');
  const v1 = knock(fly(t, [[L(10) - 0.4, 960, 560, 1.1], [slam, 960, 580, 1.2], [out, 960, 580, 1.14]]), t, slam, 26),
    v2 = fly(t, [[out, 960, 600, 1.02], [dr, 960, 620, 1.12], [inn, 960, 620, 1.15]]),
    v3 = fly(t, [[inn, 960, 640, 1.12], [mind, 960, 600, 1.42], [ins, 960, 680, 1.34], [LE(10) + 0.6, 960, 640, 1.16]]),
    open = 1 - pr(t, wd(10, 'Shut') - 0.1, slam, ei);
  const comeA = pr(t, out - 0.1, fl + 0.2, eo),
    comeB = pr(t, po - 0.6, po + 0.1, eo),
    comeC = pr(t, dr - 0.7, dr + 0.05, eo),
    let1 = pr(t, wd(10, 'already') - 0.5, ins - 0.1, eo),
    cg = ins + 0.1;
  return (
    <g>
      <Paint />
      {t < out ? (
        <Gate t={t} v={v1} open={open} bolt={pr(t, slam, slam + 0.2)} name="gt10">
          <Dust t={t} a={slam} x={960} y={960} w={620} n={20} r={44} />
          <Fig t={t} id="command" x={330} y={1046} gh={620} mood="sly" lx={1} />
          <Fig t={t} id="salute" x={1400} y={1040} gh={560} mood={t > slam ? 'shock' : 'calm'} lx={-0.6} />
          <Puff t={t} x={1580} y={500} s={0.9} look={-0.8} />
        </Gate>
      ) : t < inn ? (
        <Outside t={t} v={v2} door>
          <Cart t={t} x={mix(-300, 560, comeA)} y={980} s={1.35} roll={comeA * 700} />
          <Townie t={t} x={mix(-500, 330, comeA)} y={984} s={1.5} seed={11} walk={comeA < 0.97 ? 1 : 0} arm="give" mood={comeA > 0.9 ? 'oh' : 'calm'} look={0.8} />
          {t > po - 0.7 && (
            <Townie t={t} x={mix(-300, 850, comeB)} y={1010} s={1.55} seed={5} cloth={1} walk={comeB < 0.97 ? 1 : 0} arm="hold" mood={comeB > 0.9 ? 'oh' : 'calm'} look={0.4}
              front={
                <g stroke={WOOD} strokeWidth={4} strokeLinejoin="round">
                  <path d="M-40 -8H40V44H-40Z" fill="#c97b4a" />
                  {[-22, 2, 24].map((x, i) => <path key={i} d={`M${x - 16} -8V${-34 - i * 5}H${x + 16}V-8Z`} fill="#fffdf6" />)}
                  <path d="M-40 -8L0 20L40 -8" fill="none" />
                </g>
              } />
          )}
          {t > dr - 0.8 && <Fig t={t} id="doctor" x={mix(2300, 1230, comeC)} y={1016} gh={470} flip mood={comeC > 0.9 ? 'worry' : 'calm'} lx={0.8} front={SATCHEL} a={comeC < 0.97 ? Math.sin(t * 9) * 2 : 0} />}
          {[960, 960, 960].map((x, i) => {
            const a = [fl, po, dr][i] + 0.25;
            return t > a && t < a + 0.35 ? <path key={i} d={`M${x - 90 + i * 60} 600l-26 -36M${x - 60 + i * 60} 590v-44M${x - 30 + i * 60} 600l26 -36`} stroke="#fff" strokeWidth={9} strokeLinecap="round" /> : null;
          })}
        </Outside>
      ) : (
        <Gate t={t} v={v3} open={0} name="gt10b">
          <Fig t={t} id="trumpet" x={430} y={1040} gh={580} mood={t > cg ? 'worry' : 'calm'} blow={pr(t, mind + 0.3, ins) * (1 - pr(t, cg, cg + 0.15))} a={jerk(t, cg)} />
          <Townie t={t} x={1420} y={1030} s={1.75} seed={8} mood={t > mind + 0.8 ? 'sick' : 'calm'} a={jerk(t, mind + 0.8, ins + 0.6)} look={-0.5} />
          <Townie t={t} x={1580} y={1044} s={1.75} seed={14} old mood={t > ins ? 'sick' : 'calm'} a={jerk(t, ins, ins + 0.5)} look={-0.5} />
          <Hack t={t} a={mind + 0.8} x={1390} y={690} dir={-1} s={0.7} />
          <Hack t={t} a={ins} x={1550} y={700} dir={-1} s={0.7} seed={2} />
          {/* it was in here all the time: it sits on the bolt and swings its feet */}
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${960 + d * 26} 566) rotate(${sn(t, 1.0, d * 0.15) * 26})`} stroke="#7a62b5" strokeWidth={11} strokeLinecap="round">
              <path d="M0 0V44" />
              <path d="M0 46h12" strokeWidth={14} />
            </g>
          ))}
          <Puff t={t} x={960} y={516} s={1.5} look={sn(t, 3) * 0.6} />
          {let1 > 0 && (
            <g transform={`translate(1090 ${mix(930, 992, let1)}) rotate(${mix(0, -5, let1)})`}>
              <clipPath id="slip">
                <rect x={-240} y={mix(26, -70, let1)} width={480} height={200} />
              </clipPath>
              <g clipPath="url(#slip)">
                <rect x={-190} y={-44} width={380} height={84} rx={8} fill="#fffdf6" stroke={WOOD} strokeWidth={5} />
                <Txt x={0} y={14} s={38} c={CORAL}>
                  OPEN THE DOOR
                </Txt>
              </g>
            </g>
          )}
        </Gate>
      )}
    </g>
  );
};

/* 11  Whose cough is it? Did it begin there, or here? Nobody knows ... people cough in the same language. */
/** the same picture on both sides of the walls: his on the left, hers mirrored on the right */
const Both: React.FC<{side: (d: number) => any; top?: any; name: string; tint?: number}> = ({side, top, name, tint = 0.16}) => (
  <g>
    <clipPath id={name + 'L'}>
      <rect x={0} y={0} width={915} height={1080} />
    </clipPath>
    <clipPath id={name + 'R'}>
      <rect x={0} y={0} width={915} height={1080} />
    </clipPath>
    <g clipPath={`url(#${name}L)`}>{side(-1)}</g>
    <g transform="translate(1920 0) scale(-1 1)">
      <g clipPath={`url(#${name}R)`}>
        {side(1)}
        <rect width={920} height={1080} fill="#a98ade" opacity={tint} />
      </g>
    </g>
    <Wall x={866} y={1120} w={74} h={1180} s={0.9} crown={false} />
    <Wall x={980} y={1120} w={74} h={1180} tone="lilac" s={0.9} crown={false} />
    <rect x={940} y={0} width={40} height={1080} fill="#d5effb" />
    {top}
  </g>
);
const S11: React.FC<T> = ({t}) => {
  const c0 = wd(11, 'cough'),
    there = wd(11, 'there,'),
    here = wd(11, 'here?'),
    kn = wd(11, 'Nobody') - 0.2,
    two = wd(11, 'people') - 0.35,
    c = wd(11, 'cough', 2),
    lang = wd(11, 'language.');
  const v1 = fly(t, [[L(11) - 0.4, 960, 560, 1.03], [there, 960, 500, 1.12], [kn, 960, 480, 1.2]]),
    p1 = pr(t, kn, kn + 0.4, ei),
    p2 = pr(t, two, two + 0.35, ei),
    beat = [wd(11, 'knows,'), wd(11, 'knowing') + 0.2, wd(11, 'nobody.', 2) , wd(11, 'both') + 0.1];
  const spots: P[] = [[480, 280], [250, 470], [590, 430], [330, 360], [560, 560]];
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <Twin t={t} v={v1} his={430} hers={408}>
          {spots.map(([x, y], i) => {
            const a = [c0, there, here, here + 0.2, here + 0.35][i],
              s = popIn(t, a, 0.45) * [1.3, 0.8, 0.8, 0.6, 0.6][i];
            return [-1, 1].map((d) => <Puff key={d + '' + i} t={t} x={d < 0 ? x : 1912 - x} y={y - Math.max(0, t - a) * 9} s={s} seed={i} look={-d * 0.9} mood={i === 0 && t > there ? 'wow' : 'sleepy'} />);
          })}
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${957 + d * 300} ${300 + sn(t, 1.2) * 6}) scale(${popIn(t, there) * (1 - pr(t, kn, kn + 0.2))})`}>
              <Txt x={0} y={0} s={120} c="#6a4fb0">
                ?
              </Txt>
            </g>
          ))}
        </Twin>
      )}
      {p1 > 0 && p2 < 1 && (
        <Iris id="i11a" x={960} y={500} p={p1}>
          <Both name="b11"
            side={(d) => {
              const v = fly(t, [[kn, 880, 600, 1.16], [two, 840, 640, 1.26]]),
                coughing = (i: number) => jerk(t, ...beat.map((b) => b + i * 0.1));
              return (
                <Home t={t} v={v} name={'hm11' + d}
                  behind={[0, 1, 2].map((i) => <Townie key={i} t={t} x={270 + i * 205} y={1120 - (i === 1 ? 24 : 0)} s={1.95} seed={d < 0 ? [2, 7, 15][i] : [9, 4, 18][i]} old={i === 2} child={i === 1} mood="sick" a={coughing(i)} arm={i === 0 && t > beat[3] - 1 && t < beat[3] - 0.2 ? 'wave' : 'down'} look={0.4} />)}>
                  {beat.map((b, k) => [0, 1, 2].map((i) => <Hack key={k + '' + i} t={t} a={b + i * 0.1} x={i === 2 ? 640 : 340 + i * 205} dir={i === 2 ? -1 : 1} y={i === 1 ? 800 : 668} s={0.62} rise={120} far={34} life={2.2} seed={k + i} />))}
                </Home>
              );
            }}
          />
        </Iris>
      )}
      {p2 > 0 && (
        <Iris id="i11b" x={960} y={560} p={p2}>
          <Both name="b11c"
            side={(d) => (
              <Street t={t} v={fly(t, [[two, 930, 560, 1.08], [LE(11) + 0.7, 905, 570, 1.16]])}>
                {/* the right half is mirrored, so the queen is flipped back */}
                {d < 0 ? (
                  <Fig t={t} id="think" x={420} y={1040} gh={680} mood={t > c - 0.1 ? 'shock' : 'worry'} lx={0.8} a={jerk(t, c, c + 0.6)} />
                ) : t > lang ? (
                  <g transform="translate(860 0) scale(-1 1)">
                    <Fig t={t} id="shout" x={430} y={1040} gh={680} mood="worry" lx={-0.8} a={-jerk(t, lang + 0.2)} />
                  </g>
                ) : (
                  <g transform="translate(860 0) scale(-1 1)">
                    <Fig t={t} id="folded" x={430} y={1040} gh={680} mood={t > c - 0.1 ? 'shock' : 'worry'} lx={-0.8} a={-jerk(t, c, c + 0.6)} />
                  </g>
                )}
                <Dog t={t} x={700} y={1020} s={1.05} tilt={-24 * popIn(t, c + 0.5, 0.3)} c={d < 0 ? '#e2a866' : '#c9a288'} />
                <Speech x={655} y={310} w={230} h={190} tip={[-145, 80]} p={popIn(t, c, 0.35)}>
                  <Puff t={t} x={0} y={0} s={1.25} seed={1} />
                </Speech>
              </Street>
            )}
          />
        </Iris>
      )}
    </g>
  );
};

/* 12  Is every cough a matter of security? No. If everything is a danger, the word means nothing ... The kingdom has stopped. */
const Stamp: React.FC<{t: number; a: number; x: number; y: number; s?: number; r?: number}> = ({t, a, x, y, s = 1, r = -10}) =>
  t < a ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * mix(1.9, 1, pr(t, a, a + 0.12, ei))})`} opacity={pr(t, a, a + 0.08)}>
      <rect x={-140} y={-44} width={280} height={88} rx={14} fill="#fff4f0" fillOpacity={0.55} stroke="#e5484d" strokeWidth={10} />
      <Txt x={0} y={20} s={56} c="#e5484d">
        DANGER
      </Txt>
    </g>
  );
const Cat: React.FC<{t: number; x: number; y: number; s?: number; proud?: boolean}> = ({t, x, y, s = 1, proud}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#3b3040" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M44 -10Q${104} ${-10} ${92 + sn(t, 1.6) * 10} -74`} fill="none" strokeWidth={24} />
    <path d={`M44 -10Q${104} ${-10} ${92 + sn(t, 1.6) * 10} -74`} fill="none" stroke="#f0a04e" strokeWidth={14} />
    <path d="M-46 0Q-52 -84 0 -92Q52 -84 48 0Z" fill="#f0a04e" />
    <path d="M-20 0Q-22 -50 0 -54Q22 -50 20 0Z" fill="#fff3dc" />
    <g transform={`translate(0 ${-112 - (proud ? 8 : 0)}) rotate(${sn(t, 3) * 3})`}>
      <path d="M-46 -4L-42 -56L-16 -36H16L42 -56L46 -4Q42 40 0 40Q-42 40 -46 -4Z" fill="#f0a04e" />
      {[-18, 18].map((d) => (proud ? <path key={d} d={`M${d - 8} -2q8 -10 16 0`} fill="none" /> : <ellipse key={d} cx={d} cy={-2} rx={6} ry={8} fill="#3b3040" stroke="none" />))}
      <path d="M-5 12h10l-5 6zM0 18q-6 9 -13 3M0 18q6 9 13 3" fill="#f58a8a" strokeWidth={3} />
      <path d="M-30 12h-28M-30 20l-26 8M30 12h28M30 20l26 8" strokeWidth={3} />
    </g>
  </g>
);
const S12: React.FC<T> = ({t}) => {
  const c = wd(12, 'cough'),
    no = wd(12, 'No.'),
    all = wd(12, 'If') - 0.25,
    ev = wd(12, 'everything'),
    dan = wd(12, 'danger,'),
    word = wd(12, 'word') - 0.3,
    wipe = wd(12, 'But') - 0.35,
    now = wd(12, 'nobody') - 0.3,
    g = wd(12, 'stand') - 0.3,
    k = wd(12, 'The', 2) - 0.05,
    stop = wd(12, 'stopped.') - 0.15;
  const drink = pr(t, c + 0.7, c + 1.1),
    v1 = fly(t, [[L(12) - 0.4, 760, 640, 1.18], [no, 800, 660, 1.4]]),
    v2 = knock(fly(t, [[all, 960, 540, 1.03], [word, 960, 530, 1.1], [wipe + 0.6, 960, 540, 1.03]]), t, dan, 14),
    p1 = pr(t, all, all + 0.4, ei),
    p2 = pr(t, now, now + 0.4, ei),
    wx = mix(-300, 2200, pr(t, wipe, wipe + 0.75, lin)),
    red = pr(t, dan, word + 0.3);
  const items: [number, number][] = [[270, 420], [560, 380], [430, 720], [790, 560], [1270, 400], [1560, 430], [1380, 690]];
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <Home t={t} v={v1} soft name="hm12"
          behind={
            <Townie t={t} x={760} y={1180} s={2.45} seed={6} cloth={3} hair={1} mood={t < c + 1 && t > c - 0.2 ? 'sick' : t > no - 0.4 ? 'joy' : 'calm'} a={jerk(t, c)} arm="give" look={0.4}
              front={
                <g transform="translate(12 0)" stroke="#3f7fa3" strokeWidth={4}>
                  <path d="M-15 -26L-12 16H12L15 -26Z" fill="#eaf7fd" />
                  <path d={`M-14 ${mix(-14, 8, drink)}L-12 16H12L14 ${mix(-14, 8, drink)}Z`} fill="#7cc6ea" stroke="none" />
                </g>
              } />
          }>
          <Puff t={t} x={870} y={690 - pr(t, c, c + 0.6) * 70} s={0.8 * popIn(t, c, 0.4) * (1 - pr(t, c + 1.15, c + 1.6))} look={-0.8} mood={t > c + 0.9 ? 'wow' : 'sleepy'} />
          <Poof t={t} a={c + 1.3} x={870} y={610} r={70} n={10} c="#e8dcfb" />
          <TickMark t={t} a={no - 0.1} x={1010} y={620} s={1.1} />
        </Home>
      )}
      {p1 > 0 && p2 < 1 && (
        <Iris id="i12a" x={960} y={540} p={p1}>
          <Pages t={t} v={v2}>
            <g stroke={WOOD} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
              <g transform={`translate(270 420) rotate(${30 + sn(t, 3) * 3})`}>
                <path d="M0 40V150" strokeWidth={18} />
                <path d="M0 40V150" stroke="#c6d2dc" strokeWidth={10} />
                <ellipse cy={0} rx={34} ry={50} fill="#dfe8ee" />
              </g>
              <path d="M530 310H600V400Q600 430 630 440L664 456Q676 500 630 500H580Q530 496 530 440Z" fill="#7cc0e0" />
              <path d="M530 336H600M530 360H600" stroke="#fff" />
              <g transform="translate(1270 400)">
                {[[-60, 10, 40], [-16, -16, 52], [40, -8, 46], [76, 16, 32]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill="#fff" stroke="#8fb9d3" />)}
                {[[-60, 10, 36], [-16, -16, 48], [40, -8, 42], [76, 16, 28], [10, 18, 30]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill="#fff" stroke="none" />)}
              </g>
              <g transform="translate(790 560)">
                <path d="M0 90V0" stroke="#5e9a48" strokeWidth={10} />
                {[0, 72, 144, 216, 288].map((q) => <ellipse key={q} rx={17} ry={30} cy={-34} transform={`rotate(${q})`} fill="#ff9d8a" strokeWidth={4} />)}
                <circle r={16} fill={YELLOW} strokeWidth={4} />
              </g>
              <g transform="translate(1560 440)">
                <path d="M-56 -40H50V40Q46 70 0 70Q-50 70 -56 40Z" fill={YELLOW} />
                <path d="M50 -20Q90 -20 86 14Q80 40 48 36" fill="none" strokeWidth={14} />
              </g>
              <g transform="translate(1380 690)">
                <circle r={50} fill="#ef6a55" />
                <path d="M0 -50Q4 -74 24 -78" fill="none" />
                <path d="M4 -58Q30 -84 48 -62Q28 -46 4 -58Z" fill="#7dbb5c" />
              </g>
            </g>
            <Cat t={t} x={430} y={800} s={1.25} proud={t > wipe + 0.4} />
            {/* everything is stamped, and then nothing can be read */}
            <clipPath id="wiped">
              <rect x={Math.max(-120, wx)} y={-100} width={2400} height={1300} />
            </clipPath>
            <g clipPath="url(#wiped)">
              {items.map(([x, y], i) => i !== 2 && <Stamp key={i} t={t} a={ev + i * 0.13} x={x} y={y + 10} r={-14 + rnd(i) * 26} s={0.95} />)}
              {[...Array(34)].map((_, i) => <Stamp key={i} t={t} a={dan + i * 0.026} x={140 + ((i * 397) % 1660)} y={210 + ((i * 233) % 660)} r={-40 + rnd(i * 3) * 80} s={0.9 + rnd(i) * 0.7} />)}
              <rect x={-100} y={-60} width={2120} height={1200} fill="#ef5a55" opacity={red * 0.72} />
            </g>
            <Stamp t={t} a={ev + 0.26} x={430} y={762} r={-8} s={0.8} />
            {t > wipe - 0.05 && t < wipe + 0.85 && (
              <g>
                <path d={`M${wx} 120V980`} stroke="#fff" strokeWidth={30} opacity={0.8} />
                <Fig t={t} id="knock" x={wx - 40} y={1060} gh={860} mood="calm" />
              </g>
            )}
          </Pages>
        </Iris>
      )}
      {p2 > 0 && (
        <Iris id="i12b" x={760} y={760} p={p2}>
          {t < g ? (
            <Place id="square_blur" v={fly(t, [[now, 800, 720, 1.4], [g, 840, 730, 1.5]])} d={1}>
              <g stroke={WOOD} strokeWidth={6} strokeLinejoin="round">
                <path d="M800 1000V800Q800 690 950 690Q1100 690 1100 800V1000Z" fill="url(#br-honey)" />
                <path d="M868 940V860Q868 790 950 790Q1032 790 1032 860V940Z" fill="#8f7a86" />
                <path d="M880 936Q950 900 1020 936Z" fill="#c9b9a6" />
                <rect x={780} y={940} width={340} height={26} fill="#d8a566" />
                <path d="M925 690V600H975V690" fill="#e8c792" />
              </g>
              <path d="M868 850Q900 850 890 806M868 830Q884 826 880 812" stroke="#fff" strokeWidth={2.6} fill="none" />
              <Townie t={t} x={680} y={1010} s={1.75} seed={3} kind="baker" mood="sick" arm="hold" front={<ellipse cx={0} cy={0} rx={34} ry={17} fill="#f7e3bd" stroke={WOOD} strokeWidth={4} />} a={jerk(t, now + 0.45, wd(12, 'bake,') - 0.1)} />
              <Hack t={t} a={now + 0.45} x={775} y={690} s={0.8} rise={90} far={40} />
              <Hack t={t} a={wd(12, 'bake,') - 0.1} x={775} y={690} s={0.8} rise={90} far={40} seed={2} />
            </Place>
          ) : t < k ? (
            <Top t={t} v={fly(t, [[g, 960, 640, 1.2], [k, 960, 640, 1.3]])}>
              <g transform="translate(960 1050)">
                <path d="M-88 0Q-96 -330 -60 -420Q-150 -400 -160 -470Q-120 -560 -60 -590Q0 -630 60 -590Q70 -500 60 -440Q110 -360 100 -200L88 0Z" fill="#fff" fillOpacity={0.35 * pr(t, wd(12, 'stand'), k)} stroke="#fff" strokeWidth={7} strokeDasharray="4 18" strokeLinecap="round" opacity={pr(t, wd(12, 'stand'), wd(12, 'guard.'))} />
              </g>
              <Fig t={t} id="salute" x={960} y={1050} gh={620} mood="worry" o={1 - pr(t, wd(12, 'stand') + 0.1, wd(12, 'guard.') + 0.2)} a={jerk(t, g + 0.15)} />
              <Hack t={t} a={g + 0.15} x={1085} y={560} s={0.9} />
            </Top>
          ) : (
            <Square t={t} v={fly(t, [[k, 900, 600, 1.05], [stop - 0.3, 820, 540, 1.12], [stop + 0.4, 640, 380, 1.4], [LE(12) + 0.7, 620, 370, 1.52]])} rows={10} clinic={2} h={7} m={30} droop={popIn(t, stop, 0.7)} name="sq12b" birds={false}>
              {/* everything has been put down where it was */}
              <Cart t={t} x={760} y={1000} s={1.15} />
              <Cat t={t} x={1180} y={1010} s={1.05} proud />
              {[0, 1, 2].map((i) => {
                const q = ((t - k) * 0.3 + i * 0.3) % 1;
                return <path key={i} d="M0 0Q14 -16 30 0Q14 14 0 0Z" fill="#a9c76a" stroke="#6f9a42" strokeWidth={3} transform={`translate(${1500 - q * 1400} ${300 + i * 130 + Math.sin(q * 14) * 40}) rotate(${q * 600})`} />;
              })}
              <Pop t={t} a={stop + 0.05} x={920} y={470} s={82} c="#ffffff">
                stopped
              </Pop>
            </Square>
          )}
        </Iris>
      )}
    </g>
  );
};

/* 13  That night, the king counts. Every brick is there. His land is safe. His crown is safe. So why does nobody feel safe? */
const Dusk: React.FC<{o?: number}> = ({o = 0.2}) => <rect width={1920} height={1080} fill="#a893ee" opacity={o} />;
const Card: React.FC<{t: number; a: number; x: number; y: number; children: any}> = ({t, a, x, y, children}) =>
  t < a ? null : (
    <g transform={`translate(${x} ${y + sn(t, 3, x) * 6}) scale(${popIn(t, a, 0.4)})`}>
      <rect x={-150} y={-130} width={300} height={260} rx={30} fill="#fffaf0" stroke={NAVY} strokeWidth={6} />
      {children}
    </g>
  );
const S13: React.FC<T> = ({t}) => {
  const every = wd(13, 'Every') - 0.25,
    br = wd(13, 'there.'),
    land = wd(13, 'land') - 0.1,
    s1 = wd(13, 'safe.'),
    crown = wd(13, 'crown') - 0.1,
    s2 = wd(13, 'safe.', 2),
    why = wd(13, 'So') - 0.2,
    end = wd(13, 'safe?', 3) - 0.02;
  const v1 = fly(t, [[L(13) - 0.4, 720, 560, 1.1], [every, 640, 560, 1.44]]),
    v2 = fly(t, [[every, 940, 590, 1.12], [br, 960, 560, 1.06], [why, 960, 540, 1.02]]),
    v3 = fly(t, [[why, 960, 540, 1.04], [end, 960, 520, 1.18]]),
    v4 = fly(t, [[end, 660, 480, 1.5], [LE(13) + 0.7, 660, 480, 1.56]]),
    done = (t - L(13) - 0.1) / 0.2,
    lit = pr(t, every + 0.1, br + 0.1, lin);
  const roofs: [number, number][] = [[120, 480], [235, 430], [370, 395], [610, 400], [560, 480], [180, 640], [90, 560], [350, 565], [470, 500], [560, 620], [430, 600], [300, 510]];
  return (
    <g>
      <Paint />
      {t < every ? (
        <Bed t={t} v={v1} dusk={1}>
          <InBed t={t} up={0.9} mood="worry" ly={-0.8} lx={mix(-0.9, 0.9, cl(done / 13))} />
          <Beads t={t} done={done} />
        </Bed>
      ) : t < why ? (
        <g>
          <Top t={t} v={v2}>
            {/* every brick answers to its name */}
            {[...Array(33)].map((_, i) => {
              const j = i % 3,
                x = [60, 0, 100][j] + Math.floor(i / 3) * 172 + 20,
                q = cl(lit * 13 - Math.floor(i / 3));
              return <rect key={i} x={x} y={848 + j * 50} width={124} height={40} rx={7} fill="#fff2a8" opacity={0.75 * q * (1 - 0.35 * pr(t, br + 0.3, br + 1))} />;
            })}
          </Top>
          <Dusk />
          <Place id="walltop" v={v2} d={1} op={0}>
            <Card t={t} a={every + 0.3} x={420} y={330}>
              <Brick x={0} y={0} w={170} />
            </Card>
            <Card t={t} a={land} x={800} y={330}>
              <path d="M-110 60Q-60 -20 0 0Q60 -50 110 60Z" fill="#a9d36c" stroke="#6f9a42" strokeWidth={6} strokeLinejoin="round" />
              <circle cx={50} cy={-54} r={24} fill="#ffd95a" stroke="#d79a2e" strokeWidth={5} />
            </Card>
            <Card t={t} a={crown} x={1180} y={330}>
              <path d="M-90 60L-104 -40L-50 0L0 -70L50 0L104 -40L90 60Z" fill="url(#pGold)" stroke={WOOD} strokeWidth={7} strokeLinejoin="round" />
              <path d="M-88 34H88" stroke={WOOD} strokeWidth={5} />
            </Card>
            <TickMark t={t} a={br} x={550} y={436} s={1.1} />
            <TickMark t={t} a={s1} x={930} y={436} s={1.1} />
            <TickMark t={t} a={s2} x={1310} y={436} s={1.1} />
            <Fig t={t} id="think" x={330} y={1048} gh={560} mood="calm" lx={0.8} ly={-0.6} />
            <Fig t={t} id="point" x={1520} y={1050} gh={590} mood="calm" lx={-0.5} a={(bump(t, br, 0.25) + bump(t, s1, 0.25) + bump(t, s2, 0.25)) * -5} />
          </Place>
        </g>
      ) : t < end ? (
        <g>
          <Twin t={t} v={v3} his={430} hers={408}>
            {roofs.map(([x, y], i) => [0, 1].map((k) => <Hack key={i + '' + k} t={t} a={why - 0.2 + rnd(i * 3 + k) * 1.5 + k * 0.5} x={x} y={y} s={0.55} rise={90} far={30} life={2.3} seed={i} dir={i % 2 ? 1 : -1} />))}
            {roofs.map(([x, y], i) => [0, 1].map((k) => <Hack key={i + '' + k} t={t} a={why - 0.1 + rnd(i * 5 + k) * 1.5 + k * 0.5} x={1912 - x} y={y + 10} s={0.55} rise={90} far={30} life={2.3} seed={i + 20} dir={i % 2 ? 1 : -1} />))}
          </Twin>
          <Dusk />
          {[0, 1, 2].map((i) => <TickMark key={i} t={t} a={why - 1} x={860 + i * 100} y={110} s={0.9} />)}
        </g>
      ) : (
        <Bed t={t} v={v4} dusk={1}>
          <InBed t={t} up={0.9} mood="shock" ly={-0.8} lx={0.7} />
          <Beads t={t} done={13} hit={end + 0.1} />
          <Hack t={t} a={end + 0.2} x={440} y={400} s={0.8} rise={50} far={90} life={3} />
        </Bed>
      )}
    </g>
  );
};

/* 14  Tara opens her book. Bricks, four million. Guards, one hundred. People: an empty page ... Nobody asked me to count us. */
const S14: React.FC<T> = ({t}) => {
  const op = wd(14, 'opens'),
    dive = wd(14, 'Bricks,') - 0.35,
    four = wd(14, 'four'),
    hun = wd(14, 'one') - 0.15,
    ppl = wd(14, 'People:') - 0.2,
    you = wd(14, 'You') - 0.3,
    nob = wd(14, 'Nobody'),
    us = wd(14, 'us.');
  const enter = pr(t, L(14) - 0.35, op + 0.1, eo),
    TX0 = 960;
  const v1 = fly(t, [[L(14) - 0.4, 800, 580, 1.08], [dive, 960, 720, 1.5]]),
    v2 = fly(t, [[dive, 700, 540, 1.3], [four + 0.3, 640, 540, 1.18], [hun, 990, 540, 1.04], [ppl, 1000, 540, 1.05], [ppl + 0.6, 960, 540, 1.04], [you, 1240, 520, 1.2]]),
    v3 = fly(t, [[you, 720, 600, 1.18], [nob, 760, 580, 1.26], [us, 830, 545, 1.42], [LE(14) + 1.6, 840, 540, 1.5]], 0.6),
    p1 = pr(t, dive, dive + 0.45, ei),
    p2 = pr(t, you, you + 0.45, ei),
    turn = pr(t, ppl, ppl + 0.6, eio);
  const pile: P[] = [];
  for (let j = 0; j < 9; j++) for (let i = 0; i < 9 - j; i++) pile.push([500 + (i - (8 - j) / 2) * 76, 740 - j * 42]);
  const beads = (
    <g transform={`translate(0 ${pr(t, us + 0.35, us + 1.3, eio) * 260})`}>
      <path d="M176 452Q232 520 292 452" fill="none" stroke="#a8793f" strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={184 + i * 21} y={[456, 474, 480, 474, 456][i]} width={19} height={30} rx={4} fill="#f0cf9a" stroke="#8a6236" strokeWidth={4} />)}
    </g>
  );
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <Bed t={t} v={v1} dusk={0.6} lamp={0.75}>
          <InBed t={t} up={0.9} mood="worry" lx={0.9} front={beads} warm={0.75} />
          <Beads t={t} done={13} />
          <Fig t={t} id="book" book x={mix(1900, TX0, enter)} y={1056 - (enter < 0.97 ? Math.abs(Math.sin(t * 9)) * 9 : 0)} gh={680} mood="calm" lx={-0.8} />
        </Bed>
      )}
      {p1 > 0 && p2 < 1 && (
        <Iris id="i14a" x={960} y={620} p={p1}>
          <Pages t={t} v={v2}>
            {turn < 1 && (
              <g opacity={1 - pr(turn, 0.45, 0.55)}>
                {pile.map(([x, y], i) => {
                  const a = four - 0.4 + (i / pile.length) * 0.9;
                  return t > a ? <Brick key={i} x={x} y={y - (1 - pr(t, a, a + 0.18, ei)) * 220} w={74} /> : null;
                })}
                <Tag t={t} a={four + 0.1} x={500} y={250} s={64} c="#fffaf0" fg="#b9791c">
                  4,000,000
                </Tag>
                {[...Array(100)].map((_, k) => {
                  const j = Math.floor(k / 10),
                    i = k % 10;
                  return <g key={k} transform={`translate(${1223 + i * 46} ${418 + j * 42})`}>{t > hun - 0.1 + j * 0.05 && <Fig t={t} id="salute" x={0} y={0} gh={60} o={pr(t, hun - 0.1 + j * 0.05, hun + j * 0.05)} ground={false} seed={rnd(k)} />}</g>;
                })}
                <Tag t={t} a={hun + 0.2} x={1430} y={250} s={64} c="#fffaf0" fg="#33496e">
                  100
                </Tag>
              </g>
            )}
            {/* the page turns */}
            {turn > 0 && turn < 1 && <path d={`M955 250Q${mix(1400, 500, turn)} ${mix(130, 90, Math.sin(turn * Math.PI))} ${mix(1830, 60, turn)} ${mix(240, 240, turn) - Math.sin(turn * Math.PI) * 120}V${mix(860, 850, turn) - Math.sin(turn * Math.PI) * 60}Q${mix(1400, 500, turn)} 760 955 930Z`} fill="#fdf6e6" stroke="#8d7a5c" strokeWidth={5} />}
            <Txt x={1430} y={300} s={86} c={CORAL} o={pr(t, wd(14, 'People:'), wd(14, 'People:') + 0.25)}>
              PEOPLE
            </Txt>
            <path d={`M1200 336H${mix(1200, 1660, pr(t, wd(14, 'People:') + 0.1, wd(14, 'empty')))}`} stroke={CORAL} strokeWidth={8} strokeLinecap="round" />
          </Pages>
        </Iris>
      )}
      {p2 > 0 && (
        <Iris id="i14b" x={960} y={560} p={p2}>
          <Bed t={t} v={v3} dusk={0.55} lamp={0.8}>
            <InBed t={t} up={0.9} mood={t > nob ? 'worry' : 'calm'} lx={0.9} ly={t > us + 0.4 && t < us + 1.5 ? 0.8 : 0} front={beads} warm={0.8} />
            <Beads t={t} done={13} />
            <Fig t={t} id="book" book x={TX0} y={1056} gh={680} mood={t > nob ? 'worry' : 'calm'} lx={-0.8} />
          </Bed>
        </Iris>
      )}
    </g>
  );
};

/* 15  Safe for whom? ... Traditional security protects the country. Human security protects its people ... */
const Boots: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} stroke={WOOD} strokeWidth={4} strokeLinejoin="round">
    {[-24, 24].map((d) => <path key={d} d={`M${d - 18} -50H${d + 14}V0Q${d + 34} 2 ${d + 34} 22H${d - 18}Z`} fill={YELLOW} />)}
    <path d="M-42 -38H-10M6 -38H38" stroke="#fff3c2" />
  </g>
);
const Loaf: React.FC = () => (
  <g stroke={WOOD} strokeWidth={4} strokeLinejoin="round">
    <path d="M-40 12Q-48 -24 -16 -26H20Q48 -24 40 12Z" fill="#e8a85a" />
    <path d="M-20 -20l10 18M-2 -22l10 18M16 -20l8 16" stroke="#fbe3b5" />
  </g>
);
const Soap: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-30} y={-12} width={60} height={30} rx={12} fill="#f7b8c8" stroke={WOOD} strokeWidth={4} />
    {[[-20, 0], [4, 0.33], [22, 0.66]].map(([x, o], i) => {
      const q = (t * 0.6 + o) % 1;
      return <circle key={i} cx={x * 1.5 + 34 + Math.sin(q * 7) * 8} cy={-4 - q * 54} r={6 + i * 3} fill="#e8f8ff" fillOpacity={0.7} stroke="#5fb0d8" strokeWidth={3} opacity={1 - q} />;
    })}
  </g>
);
const Shield: React.FC = () => (
  <g stroke={WOOD} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 -46Q24 -32 42 -34Q44 20 0 46Q-44 20 -42 -34Q-24 -32 0 -46Z" fill="#ffe08a" />
    <Heart x={0} y={4} s={0.9} />
  </g>
);
const S15: React.FC<T> = ({t}) => {
  const safe = wd(15, 'Safe'),
    forgot = wd(15, 'He'),
    tr = wd(15, 'Traditional') - 0.15,
    hu = wd(15, 'Human') - 0.1,
    give = [wd(15, 'violence'), wd(15, 'hunger,'), wd(15, 'disease'), wd(15, 'disaster.')];
  const v = fly(t, [[L(15) - 0.4, 960, 500, 1.2], [forgot, 960, 540, 1.06], [tr, 640, 540, 1.12], [hu - 0.2, 660, 540, 1.14], [hu + 0.6, 1000, 545, 1.035], [give[0], 1005, 550, 1.045], [give[1] - 0.4, 1000, 550, 1.04], [LE(15) - 0.3, 960, 545, 1.03]]),
    big = 1 - pr(t, tr - 0.35, tr - 0.05, ei),
    wall = pr(t, tr + 0.1, wd(15, 'protects') + 0.3, eio),
    walk = pr(t, hu + 0.6, LE(15), lin);
  const gifts = [<Shield key="a" />, <Loaf key="b" />, <Soap key="c" t={t} />, <g key="d" transform="translate(-4 62)"><Boots s={1.25} /></g>];
  return (
    <g>
      <Paint />
      <Pages t={t} v={v}>
        {big > 0 && (
          <g transform={`translate(960 470) scale(${big})`}>
            <Pop t={t} a={safe} x={0} y={-60} s={190} c={CORAL} edge="#fffdf6">
              SAFE
            </Pop>
            <Pop t={t} a={wd(15, 'for')} x={0} y={130} s={130} c={NAVY} edge="#fffdf6">
              FOR WHOM?
            </Pop>
          </g>
        )}
        {big > 0 && <Fig t={t} id="think" x={330} y={1050} gh={620} mood="worry" lx={0.8} ly={t > forgot ? 0.7 : -0.4} o={big} />}
        {t > tr - 0.1 && (
          <g>
            {/* the country, with a wall round it */}
            <g transform={`translate(500 560) scale(${popIn(t, tr, 0.45)})`} strokeLinejoin="round">
              <path d="M-250 30Q-280 -90 -150 -130Q-60 -190 60 -140Q200 -160 250 -50Q290 60 190 130Q40 190 -90 160Q-230 150 -250 30Z" fill="#b9dd7c" stroke="#6f9a42" strokeWidth={7} />
              <path d="M-60 60V-10H0V60ZM20 60V-40L56 -80L92 -40V60Z" fill="#f0d3a2" stroke={WOOD} strokeWidth={5} />
              <path d="M-74 -10L-30 -56L14 -10ZM8 -36L56 -88L104 -36" fill="#d9774f" stroke={WOOD} strokeWidth={5} />
              <path d="M-160 -40q14 -26 28 0M-190 40q14 -26 28 0M130 40q14 -26 28 0" stroke="#5e9a48" strokeWidth={7} fill="none" strokeLinecap="round" />
            </g>
            {[...Array(26)].map((_, i) => {
              const g = (i / 26) * Math.PI * 2 - Math.PI / 2,
                on = popIn(wall * 26, i, 1.4);
              return on > 0 ? <g key={i} transform={`translate(${500 + Math.cos(g) * 318} ${570 + Math.sin(g) * 214}) scale(${on})`}><Wall x={-36} y={30} w={72} h={44} s={0.62} line={3} /></g> : null;
            })}
          </g>
        )}
        {t > hu && (
          <g>
            {[0, 1, 2, 3].map((i) => {
              const a = hu + 0.15 + i * 0.22,
                got = t > give[i],
                x = 1205 + i * 148 + (i === 3 ? 14 : 0);
              return (
                <g key={i} transform={`translate(0 ${(1 - popIn(t, a)) * 120})`} opacity={cl((t - a) * 6)}>
                  <Townie t={t} x={x} y={790} s={i === 3 ? 1.75 : 1.5} seed={[2, 13, 6, 10][i]} cloth={[0, 9, 4, 0][i]} old={i === 1} child={i === 3} arm={got ? 'hold' : 'down'} mood={got ? 'joy' : 'calm'}
                    front={<g transform={`translate(0 ${(1 - popIn(t, give[i], 0.3)) * -70}) scale(${i === 3 ? 1.15 : 1})`}>{gifts[i]}</g>} />
                </g>
              );
            })}
            {/* rain over the last one */}
            {t > give[3] - 0.25 && [...Array(7)].map((_, i) => <path key={i} d={`M${1610 + i * 24} ${440 + ((t * 420 + i * 47) % 130)}l-6 24`} stroke="#5fb0d8" strokeWidth={5} strokeLinecap="round" opacity={0.8} />)}
          </g>
        )}
        {t > hu + 0.5 && <Fig t={t} id="think" x={mix(-120, 860, walk)} y={1064 - Math.abs(Math.sin(t * 6)) * 6} gh={360} mood={t > give[1] ? 'happy2' : 'calm'} lx={0.9} ly={-0.4} a={Math.sin(t * 6) * 1.4} />}
      </Pages>
      <Place id="walltop" v={v} d={1} op={0}>
        <Label t={t} a={tr + 0.15} b={LE(15) + 1.4} x={490} y={262} c="#d98a12" s={40}>
          TRADITIONAL SECURITY
        </Label>
        <Label t={t} a={hu + 0.1} b={LE(15) + 1.4} x={1430} y={262} c="#e2543f" s={46}>
          HUMAN SECURITY
        </Label>
      </Place>
    </g>
  );
};

/* 16  Was the wall a mistake? No. An attack hurts people too. A safe country is where safety starts, not where it ends. */
const S16: React.FC<T> = ({t}) => {
  const mis = wd(16, 'mistake?'),
    no = wd(16, 'No.'),
    at0 = wd(16, 'attack') - 0.2,
    safe = wd(16, 'A', 2) - 0.2,
    land = wd(16, 'country'),
    st = wd(16, 'starts,'),
    end = wd(16, 'ends.');
  const v1 = fly(t, [[L(16) - 0.4, 880, 660, 1.2], [mis + 0.2, 880, 660, 1.25], [at0, 920, 560, 1.1], [safe, 980, 560, 1.12]]),
    v2 = fly(t, [[safe, 960, 720, 1.4], [land + 0.3, 960, 700, 1.3], [st, 960, 600, 1.1], [LE(16) + 0.6, 960, 520, 1.03]]),
    p1 = pr(t, safe, safe + 0.45, ei),
    wig = t < no ? sn(t, 0.36) * 7 * pr(t, L(16), L(16) + 0.3) : 0;
  const floors: [string, any][] = [
    ['#ffe3b8', <Loaf key="l" />],
    ['#d3eefb', <path key="w" d="M0 -30Q26 4 26 16A26 26 0 0 1 -26 16Q-26 4 0 -30Z" fill="#5fb6e2" stroke={WOOD} strokeWidth={4} />],
    ['#ffd6cc', <Heart key="h" x={0} y={2} s={1.3} />],
  ];
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <Top t={t} v={v1}>
          <g transform={`translate(912 916) rotate(${wig * 0.6})`}>
            <rect x={-62} y={-24} width={124} height={48} rx={6} fill="#e9c084" stroke="#8a6236" strokeWidth={5} />
          </g>
          <Fig t={t} id="think" x={720} y={1048} gh={620} mood={t > no ? 'calm' : 'worry'} lx={0.7} ly={t > at0 ? -0.6 : 0.8} />
          <Fig t={t} id="salute" x={1400} y={1048} gh={600} mood={t > at0 + 0.6 ? 'worry' : 'calm'} a={jerk(t, wd(16, 'people'))} />
          <Hack t={t} a={wd(16, 'people')} x={1500} y={590} s={0.8} />
          {/* the memory of the strange army */}
          {t > mis - 0.3 && (
            <g>
              {[[830, 470, 11], [880, 430, 17]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q * popIn(t, at0 - 0.2 + i * 0.07)} fill="#fff" stroke={NAVY} strokeWidth={5} />)}
              <g transform={`translate(1050 290) scale(${popIn(t, at0, 0.45)})`}>
                <path d="M-230 10A96 96 0 0 1 -190 -130A120 120 0 0 1 10 -170A130 130 0 0 1 190 -120A100 100 0 0 1 220 50A110 110 0 0 1 80 140A130 130 0 0 1 -110 136A96 96 0 0 1 -230 10Z" fill="#fff" stroke={NAVY} strokeWidth={6} />
                {[-120, -40, 40, 120].map((x, i) => <Townie key={x} t={t} x={x} y={116} s={0.66} seed={40 + i} kind="soldier" walk={0.7} />)}
              </g>
            </g>
          )}
        </Top>
      )}
      {p1 > 0 && (
        <Iris id="i16" x={960} y={700} p={p1}>
          <Pages t={t} v={v2}>
            {floors.map(([c, icon], j) => {
              const a = st - 0.1 + j * 0.42,
                q = popIn(t, a, 0.35),
                y = 706 - j * 128;
              return q <= 0 ? null : (
                <g key={j} transform={`translate(0 ${(1 - q) * -160})`} opacity={cl((t - a) * 8)}>
                  <rect x={600} y={y - 128} width={720} height={128} fill={c} stroke={WOOD} strokeWidth={6} />
                  {[680, 1240].map((x, i) => (
                    <g key={x}>
                      <rect x={x - 48} y={y - 108} width={96} height={92} rx={8} fill="#fffbe6" stroke={WOOD} strokeWidth={5} />
                      <clipPath id={`w16${j}${i}`}>
                        <rect x={x - 46} y={y - 106} width={92} height={88} />
                      </clipPath>
                      <g clipPath={`url(#w16${j}${i})`}>
                        <Townie t={t} x={x} y={y + 88 + (1 - popIn(t, a + 0.35)) * 110} s={0.86} seed={j * 5 + i * 3 + 1} mood="joy" arm={i ? 'wave' : 'down'} />
                      </g>
                    </g>
                  ))}
                  <g transform={`translate(960 ${y - 62}) scale(1.5)`}>{icon}</g>
                </g>
              );
            })}
            {t > st + 1.1 && <path d={`M570 ${706 - 384}L960 ${706 - 500}L1350 ${706 - 384}Z`} fill="#e98a63" stroke={WOOD} strokeWidth={6} strokeLinejoin="round" transform={`translate(0 ${(1 - popIn(t, st + 1.1)) * -80})`} opacity={cl((t - st - 1.1) * 8)} />}
            {/* the wall is the ground floor */}
            <g transform={`translate(960 850) scale(1 ${popIn(t, land - 0.25, 0.45)})`} >
              <Wall x={-430} y={0} w={860} h={134} s={1.05} />
            </g>
            {t > land && <Fig t={t} id="salute" x={mix(1480, 1440, popIn(t, land))} y={860} gh={300} mood="calm" lx={-0.6} />}
            {t > end - 0.35 && (
              <g opacity={cl((t - end + 0.35) * 6)} strokeLinejoin="round">
                <path d="M1080 742Q1220 772 1384 742" stroke={WOOD} strokeWidth={4} fill="none" />
                {[1130, 1220, 1310].map((x, i) => (
                  <g key={x} transform={`translate(${x} ${756 + (i === 1 ? 4 : 0)}) rotate(${sn(t, 1.7, i * 0.2) * 6})`}>
                    <path d={i === 1 ? 'M-24 0H24V50H4V22H-4V50H-24Z' : 'M-30 0H30L38 18L24 24V48H-24V24L-38 18Z'} fill={['#7cc0e0', '#ef8f7d', '#ffe08a'][i]} stroke={WOOD} strokeWidth={4} />
                  </g>
                ))}
              </g>
            )}
          </Pages>
          <Place id="walltop" v={v2} d={1} op={0}>
            <Point t={t} a={wd(16, 'safety') + 0.1} b={LE(16) + 1} x={560} y={800} dx={-200} dy={-150} s={42} c="#ffe08a">
              starts here
            </Point>
          </Place>
        </Iris>
      )}
    </g>
  );
};

/* 17  So the king and Tara knock on every door. Who is ill? Who is alone? ... windows open, the coughing fades. On Monday it is back. */
const Chess: React.FC<{t: number; fall: number}> = ({t, fall}) => (
  <g stroke={WOOD} strokeWidth={4} strokeLinejoin="round">
    <path d="M730 1000H1150L1196 1080H684Z" fill="#e8c792" />
    {[...Array(8)].map((_, i) => [0, 1].map((j) => ((i + j) % 2 ? <path key={i + '' + j} d={`M${730 + i * 52.5 - j * 23} ${1000 + j * 40}h52.5l-3 40h-54z`} fill="#a8703f" stroke="none" /> : null)))}
    {[[780, 1016, 0], [850, 1040, 1], [1010, 1016, 0], [930, 1050, 1]].map(([x, y, c], i) => (
      <path key={i} d={`M${x - 16} ${y}Q${x - 6} ${y - 22} ${x - 8} ${y - 34}A13 13 0 1 1 ${x + 8} ${y - 34}Q${x + 6} ${y - 22} ${x + 16} ${y}Z`} fill={c ? '#fff8ea' : '#6a5a8f'} />
    ))}
    <g transform={`translate(1090 1030) rotate(${fall * -84})`}>
      <path d="M-20 0Q-8 -40 -14 -62H14Q8 -40 20 0Z" fill="#fff8ea" />
      <path d="M-16 -62L-20 -88L-7 -76L0 -94L7 -76L20 -88L16 -62Z" fill={YELLOW} />
    </g>
  </g>
);
const Casements: React.FC<{open: number}> = ({open}) => (
  <g stroke="#a99a86" strokeWidth={4} strokeLinejoin="round">
    {[[345, 665], [850, 1165]].map(([a, b]) => {
      const w = (b - a) / 2,
        k = mix(1, 0.34, open);
      return [0, 1].map((d) => (
        <g key={a + '' + d} transform={`translate(${d ? b : a} 0) scale(${(d ? -1 : 1) * k} 1)`}>
          <path d={`M0 330L${w} ${330 - open * 40}V${860 + open * 40}L0 860Z`} fill="#dff3fc" fillOpacity={mix(0.18, 0.5, open)} strokeWidth={14} stroke="#a99a86" />
          <path d={`M0 330L${w} ${330 - open * 40}V${860 + open * 40}L0 860ZM${w / 2} ${330 - open * 20}V${860 + open * 20}M0 595H${w}`} fill="none" stroke="#fffaf0" strokeWidth={9} />
        </g>
      ));
    })}
  </g>
);
const S17: React.FC<T> = ({t}) => {
  const kn = wd(17, 'knock'),
    ev = wd(17, 'every') - 0.05,
    ill = wd(17, 'Who') - 0.12,
    al = wd(17, 'Who', 2) - 0.1,
    ppl = wd(17, 'People') - 0.15,
    op = wd(17, 'windows') - 0.1,
    fade = wd(17, 'coughing'),
    book = wd(17, 'fades.') + 0.15,
    mon = wd(17, 'Monday') + 0.3,
    back1 = wd(17, 'back.');
  const tap = (a: number) => Math.sin(cl((t - a) / 0.5) * Math.PI * 4) * 2.5;
  const v1 = fly(t, [[L(17) - 0.4, 640, 700, 1.42], [ev, 600, 720, 1.56]]),
    v2 = fly(t, [[ev, 1380, 710, 1.44], [ill, 1370, 720, 1.52]]),
    v3 = fly(t, [[ill, 560, 660, 1.3], [al, 600, 680, 1.36]]),
    v4 = fly(t, [[al, 900, 760, 1.4], [ppl, 940, 780, 1.5]]),
    v5 = fly(t, [[ppl, 760, 660, 1.24], [op + 0.5, 760, 560, 1.06], [book, 760, 570, 1.12]]),
    v6 = fly(t, [[book, 1000, 540, 1.04], [mon, 1080, 540, 1.1]]),
    v7 = fly(t, [[mon, 860, 640, 1.3], [LE(17) + 0.7, 860, 620, 1.44]]),
    open = pr(t, op, op + 0.6, back),
    climb = pr(t, mon + 0.05, back1 + 0.1, eio);
  return (
    <g>
      <Paint />
      {t < ev ? (
        <Street t={t} v={v1}>
          <Fig t={t} id="knock" x={505} y={860} gh={340} flip mood="calm" a={tap(kn - 0.1)} />
          <Fig t={t} id="awake" x={690} y={880} gh={350} mood="calm" lx={-0.8} front={<Tray t={t} />} hands={FISTS} a={sn(t, 0.8) * 0.8} />
          {t > kn && t < kn + 0.5 && [0, 1, 2].map((i) => <path key={i} d={`M${412 - i * 4} ${620 + i * 26}l22 ${-12 + i * 10}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />)}
        </Street>
      ) : t < ill ? (
        <Street t={t} v={v2}>
          <g transform="translate(1520 772)">
            <rect x={-20} y={-180} width={38} height={180} fill="#ffe6a6" stroke={WOOD} strokeWidth={4} opacity={pr(t, ev + 0.6, ev + 0.75)} />
          </g>
          <Fig t={t} id="knock" x={1405} y={866} gh={340} mood="calm" a={tap(ev + 0.1)} />
          <Fig t={t} id="awake" x={1225} y={890} gh={350} mood="calm" lx={0.8} front={<Tray t={t} />} hands={FISTS} a={sn(t, 0.8) * 0.8} />
        </Street>
      ) : t < al ? (
        <Home t={t} v={v3} soft name="hm17a">
          <Townie t={t} x={270} y={1130} s={2.3} seed={3} kind="baker" mood="sick" look={0.7} a={-4 + jerk(t, ill + 0.3)} />
          <path d={`M60 1120Q50 ${900 + sn(t, 2.4) * 4} 180 890Q300 870 420 900Q520 930 520 1120Z`} fill="#ffb8a4" stroke={WOOD} strokeWidth={7} />
          <path d="M100 960Q280 920 500 980M90 1040Q280 1000 520 1050" stroke="#fff1e6" strokeWidth={14} fill="none" />
          <g transform="translate(292 738) rotate(18)" stroke={WOOD} strokeWidth={3}>
            <rect x={0} y={-6} width={74} height={12} rx={6} fill="#fff" />
            <rect x={46} y={-3} width={24} height={6} rx={3} fill="#e5484d" stroke="none" />
          </g>
          <Fig t={t} id="awake" x={900} y={1130} gh={760} mood="calm" lx={-0.9} ly={0.2} front={<Tray t={t} />} hands={FISTS} />
          <Hack t={t} a={ill + 0.3} x={390} y={690} s={0.8} rise={60} />
        </Home>
      ) : t < ppl ? (
        <Home t={t} v={v4} name="hm17b"
          behind={
            <g>
              <Townie t={t} x={720} y={1130} s={2.25} seed={9} old mood={t > al + 0.75 ? 'joy' : 'calm'} arm={t > al + 0.75 ? 'up' : 'down'} look={0.7} />
              <Fig t={t} id="think" x={1190} y={1300} gh={860} mood={t > al + 0.75 ? 'shock' : 'worry'} flip lx={0.8} ly={0.6} ground={false} />
            </g>
          }>
          <Chess t={t} fall={pr(t, al + 0.55, al + 0.8, ei)} />
          <Puff t={t} x={610} y={600} s={0.6} seed={3} />
        </Home>
      ) : t < book ? (
        <Home t={t} v={v5} name="hm17c"
          air={
            <g>
              <Casements open={open} />
              <rect width={1920} height={1080} fill="#fff6cf" opacity={0.24 * open} />
            </g>
          }
          behind={
            <g>
              <Townie t={t} x={560} y={1130} s={2.05} seed={2} mood={t > op + 0.5 ? 'joy' : 'sleep'} />
              <Townie t={t} x={760} y={1130} s={2.05} seed={7} child mood={t > op + 0.3 ? 'joy' : 'sleep'} arm={t > op + 0.6 ? 'wave' : 'down'} />
              <Townie t={t} x={960} y={1130} s={2.05} seed={15} old mood={t > op + 0.7 ? 'joy' : 'sleep'} />
            </g>
          }>
          {[0, 1, 2, 3, 4].map((i) => {
            const q = pr(t, op + 0.3 + i * 0.12, fade + 0.6 + i * 0.1, ei);
            return <Puff key={i} t={t} x={mix(470 + i * 150, i < 3 ? 500 : 1000, q)} y={mix(640 - (i % 2) * 90, 380, q)} s={mix(0.72, 0.18, q)} o={1 - pr(q, 0.75, 1)} seed={i} mood={q > 0.1 ? 'wow' : 'sleepy'} />;
          })}
          {[...Array(7)].map((_, i) => {
            const q = ((t - op) * 0.34 + i * 0.14) % 1;
            return t > op ? <path key={i} d="M0 0Q14 -16 30 0Q14 14 0 0Z" fill="#a9c76a" stroke="#6f9a42" strokeWidth={3} transform={`translate(${(i % 2 ? 500 : 1000) + Math.sin(q * 9 + i) * 90 + q * 260} ${420 + q * 560}) rotate(${q * 500})`} opacity={cl(q * 6) * cl((1 - q) * 5)} /> : null;
          })}
        </Home>
      ) : t < mon ? (
        <Pages t={t} v={v6}>
          <Txt x={1430} y={310} s={76} c={CORAL}>
            PEOPLE
          </Txt>
          <path d="M1210 340H1650" stroke={CORAL} strokeWidth={8} strokeLinecap="round" />
          {[...Array(48)].map((_, k) => {
            const i = k % 8,
              j = Math.floor(k / 8),
              q = popIn(t, book - 0.4 + k * 0.02, 0.22);
            return (
              <g key={k} transform={`translate(${1205 + i * 63} ${392 + j * 62}) scale(${q})`} stroke={WOOD} strokeWidth={3}>
                <path d="M-18 24Q-18 2 0 2Q18 2 18 24Z" fill={['#ef7d6a', '#7cc0e0', '#ffd95a', '#8fc97a', '#b8a2ea'][(k * 3) % 5]} />
                <circle cy={-8} r={12} fill="#d79a6b" />
              </g>
            );
          })}
          <Fig t={t} id="point" x={560} y={1050} gh={760} mood="happy2" lx={0.6} />
        </Pages>
      ) : (
        <Home t={t} v={v7} name="hm17d"
          air={<Casements open={1} />}
          behind={
            <g>
              <Townie t={t} x={560} y={1130} s={2.05} seed={2} mood={t > back1 - 0.1 ? 'oh' : 'joy'} look={0.7} />
              <Townie t={t} x={760} y={1130} s={2.05} seed={7} child mood={t > back1 - 0.1 ? 'oh' : 'joy'} look={0.7} />
            </g>
          }>
          <Puff t={t} x={mix(1050, 950, climb)} y={mix(600, 740, climb) - Math.abs(Math.sin(climb * 9)) * 26} s={mix(0.3, 1.3, climb)} look={-1} seed={1} />
        </Home>
      )}
    </g>
  );
};

/* 18  Next door is still coughing, and says the same about us. Epidemics cross borders. So does a warming climate ... */
const DOTS: P[] = [[130, 590], [250, 470], [330, 580], [430, 620], [540, 690], [640, 640], [610, 450], [500, 520], [580, 530], [180, 700], [390, 440], [60, 520]];
const S18: React.FC<T> = ({t}) => {
  const same = wd(18, 'same'),
    ep = wd(18, 'Epidemics') - 0.3,
    cr = wd(18, 'cross'),
    wa = wd(18, 'warming') - 0.4,
    cli = wd(18, 'climate.'),
    no = wd(18, 'No') - 0.3,
    alone = wd(18, 'alone.');
  const v1 = fly(t, [[L(18) - 0.4, 960, 560, 1.03], [same, 960, 520, 1.12], [ep, 960, 500, 1.2]]),
    v2 = fly(t, [[ep, 960, 560, 1.16], [wa, 960, 540, 1.04], [no, 960, 560, 1.1]]),
    p1 = pr(t, ep, ep + 0.45, ei),
    out = pr(t, wa - 0.15, wa + 0.2),
    fl = pr(t, wa + 0.2, cli + 0.4, eio);
  const both = [0, 1, 2, 3];
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <Top t={t} v={v1} name="tp18"
          far={
            <g>
              <Fig t={t} id="folded" x={1330} y={770} gh={540} mood="worry" lx={-0.8} ground={false} a={jerk(t, wd(18, 'coughing,'))} />
              <Fig t={t} id="salute" x={1570} y={770} gh={500} mood="worry" lx={-0.8} ground={false} seed={0.2} />
            </g>
          }>
          <Fig t={t} id="think" x={480} y={1050} gh={620} mood="worry" lx={0.9} a={jerk(t, wd(18, 'coughing,'))} />
          <Fig t={t} id="trumpet" x={250} y={1050} gh={600} mood="worry" lx={0.9} horn seed={0.7} />
          {both.map((i) => {
            const a = L(18) + 0.1 + i * 0.7,
              q = pr(t, a, a + 2.4, eio);
            return [0, 1].map((d) => {
              const u = d ? 1 - q : q;
              return q > 0 && q < 1 ? <Puff key={i + '' + d} t={t} x={mix(640, 1190, u)} y={(d ? 470 : 610) - Math.sin(q * Math.PI) * 190} s={0.85} seed={i + d * 7} look={d ? -0.9 : 0.9} o={cl(q * 8) * cl((1 - q) * 8)} /> : null;
            });
          })}
          <Speech x={690} y={250} w={410} h={120} tip={[-120, 60]} p={popIn(t, same - 0.15, 0.35)}>
            <Txt x={0} y={16} s={46} c="#b9791c">
              YOUR cough!
            </Txt>
          </Speech>
          <Speech x={1110} y={140} w={410} h={120} tip={[120, 60]} p={popIn(t, same - 0.15, 0.35)}>
            <Txt x={0} y={16} s={46} c="#7a55b8">
              YOUR cough!
            </Txt>
          </Speech>
        </Top>
      )}
      {p1 > 0 && t < no && (
        <Iris id="i18" x={960} y={500} p={p1}>
          <Twin t={t} v={v2} his={430} hers={408} flood={fl}
            back={
              <g>
                {/* one sun for both sides */}
                <circle cx={960} cy={150} r={mix(60, 104, fl) * popIn(t, wa + 0.25, 0.5)} fill="#ffb13d" stroke="#ef8a2f" strokeWidth={7} />
                {t > wa + 0.5 && [...Array(12)].map((_, i) => <path key={i} d={`M0 ${-122 - fl * 34}v${-20 - fl * 20 + sn(t, 0.9, i * 0.08) * 6}`} stroke="#ff9a3c" strokeWidth={11} strokeLinecap="round" transform={`translate(960 150) rotate(${i * 30 + t * 9})`} />)}
              </g>
            }>
            {DOTS.map(([x, y], i) => {
              const s = popIn(t, ep + 0.25 + rnd(i * 3) * 0.5, 0.35) * (1 - out);
              return s > 0 ? [0, 1].map((d) => <Puff key={i + '' + d} t={t} x={d ? 1912 - x : x} y={y - 24} s={0.62 * s} seed={i} look={d ? -0.8 : 0.8} />) : null;
            })}
            {/* they join up over both walls, both ways at once */}
            {[[610, 450, 1302, 450, 170], [500, 520, 1420, 560, 90], [640, 640, 1240, 560, 230]].map(([x, y, x2, y2, top], i) => {
              const q = pr(t, cr - 0.05 + i * 0.1, cr + 0.8 + i * 0.1, eio),
                mx = (x + x2) / 2;
              return (
                <g key={i} opacity={(1 - out) * cl(q * 10)}>
                  <path d={`M${x} ${y - 20}Q${mx} ${top * 2 - (y + y2) / 2 - 20} ${x2} ${y2 - 20}`} fill="none" stroke="#7a62b5" strokeWidth={8} strokeDasharray="4 20" strokeLinecap="round" strokeDashoffset={-t * 30} pathLength={undefined} />
                  {[0, 1].map((d) => {
                    const u = d ? 1 - q : q,
                      by = (1 - u) * (1 - u) * (y - 20) + 2 * u * (1 - u) * (top * 2 - (y + y2) / 2 - 20) + u * u * (y2 - 20);
                    return <Puff key={d} t={t} x={mix(x, x2, u)} y={by} s={0.75} seed={i * 2 + d} look={d ? -0.9 : 0.9} />;
                  })}
                </g>
              );
            })}
            {fl > 0 && <Over id="twin" d="M1168 838L1198 834L1262 836L1336 934V966L1322 968L1300 930L1256 972L1244 972L1240 930Q1210 884 1190 896L1172 862Z" name="bridge18" />}
            {fl > 0.05 && [300, 560, 1420, 1660].map((x, i) => (
              <g key={x} transform={`translate(${x} ${[900, 950, 935, 985][i]}) scale(1 ${fl})`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none">
                <path d="M0 0V-60M-16 -44L0 -62L16 -44" />
              </g>
            ))}
          </Twin>
          <Label t={t} a={ep + 0.4} b={wa} x={960} y={1000} c="#7a55b8" s={58}>
            EPIDEMICS
          </Label>
          <Label t={t} a={wa + 0.15} b={no + 1} x={960} y={1010} c="#d96f1e" s={50}>
            WARMING CLIMATE
          </Label>
        </Iris>
      )}
      {t >= no && (
        <Both name="b18" tint={0.14}
          side={(d) => <Street t={t} v={fly(t, [[no, 930, 580, 1.08], [LE(18) + 0.7, 900, 590, 1.18]])} >{d < 0 && <Fig t={t} id="book" book x={440} y={1040} gh={720} mood={t > alone - 0.2 ? 'worry' : 'calm'} lx={t > alone - 0.4 ? 0.8 : 0} />}</Street>}
          top={
            <g>
              <Fig t={t} id="doctor" x={1430} y={1070} gh={800} mood={t > alone - 0.2 ? 'worry' : 'calm'} lx={t > alone - 0.4 ? -0.9 : 0.4} front={<Ledger x={478} y={120} w={300} />} />
              <Bird t={t} x={mix(300, 1700, pr(t, no, LE(18) + 0.6, lin))} y={130 + sn(t, 2) * 14} s={1.5} seed={2} c="#ffffff" />
            </g>
          }
        />
      )}
    </g>
  );
};

/** one soft cloud */
const Cloudlet: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity={0.95}>
    <ellipse rx={100} ry={22} />
    <ellipse cx={-34} cy={-18} rx={42} ry={26} />
    <ellipse cx={20} cy={-28} rx={50} ry={36} />
    <ellipse cx={64} cy={-10} rx={36} ry={20} />
  </g>
);
/* 19  So the king climbs his wall and shouts: we are ill! Are you? A long silence. Terribly, shouts the queen ... */
const S19: React.FC<T> = ({t}) => {
  const cu = wd(19, 'climbs'),
    sh = wd(19, 'shouts:') - 0.1,
    ill = wd(19, 'ill!'),
    you = wd(19, 'you?'),
    lng = wd(19, 'A') - 0.15,
    ter = wd(19, 'Terribly,') - 0.12,
    we = wd(19, 'We', 2) - 0.2,
    sec = wd(19, 'secret!');
  const step = (t - L(19) + 0.25) / 0.4,
    up = cl((Math.floor(step) + eo(cl((step % 1) / 0.6))) / 5),
    v1 = fly(t, [[L(19) - 0.4, 800, 560, 1.1], [sh, 760, 620, 1.3]]),
    v2 = fly(t, [[sh, 860, 640, 1.34], [ill, 900, 640, 1.42], [lng, 960, 560, 1.16]]),
    v3 = fly(t, [[lng, 960, 540, 1.02], [ter, 960, 540, 1.1]]),
    v4 = knock(fly(t, [[ter, 1080, 560, 1.2], [we, 1060, 560, 1.12], [LE(19) + 0.7, 980, 560, 1.08]]), t, ter + 0.05, 14),
    call = t > sh && t < lng;
  const rings = (a: number) =>
    [0, 1, 2, 3].map((i) => {
      const q = cl((t - a - i * 0.12) / 0.75);
      return q > 0 && q < 1 ? <path key={a + '' + i} d={`M${860 + q * 620} ${620 - 70 - q * 60}q${40 + q * 40} ${70 + q * 60} 0 ${140 + q * 120}`} stroke="#fff" strokeWidth={13} opacity={1 - q} fill="none" strokeLinecap="round" /> : null;
    });
  return (
    <g>
      <Paint />
      {t < sh ? (
        <Top t={t} v={v1}>
          {/* he comes up his own stairs, one at a time */}
          <g>
            <Fig t={t} id="think" x={mix(420, 640, up)} y={mix(1700, 1048, up)} gh={640} mood="worry" lx={0.7} ground={false} a={sn(t, 0.36) * 2} />
          </g>
          {[...Array(3)].map((_, i) => {
            const q = cl((t - cu - 0.4 - i * 0.3) / 0.8);
            return q > 0 && q < 1 ? <circle key={i} cx={740 + q * 70} cy={mix(1200, 560, up) - q * 60} r={12 + q * 20} fill="#fff" opacity={(1 - q) * 0.9} /> : null;
          })}
        </Top>
      ) : t < lng ? (
        <Top t={t} v={v2}>
          <Fig t={t} id="call" x={620} y={1050} gh={700} mood="worry" a={-bump(t, ill - 0.3, 0.6) * 4 - bump(t, you - 0.3, 0.5) * 4} lx={0.8} />
          {rings(ill - 0.35)}
          {rings(you - 0.2)}
          <Pop t={t} a={wd(19, 'we')} b={wd(19, 'Are', 2) - 0.05} x={1130} y={440} s={84} c={YELLOW}>
            We are ill!
          </Pop>
          <Pop t={t} a={wd(19, 'Are', 2)} b={lng + 0.3} x={1150} y={440} s={84} c="#ffffff">
            Are you?
          </Pop>
        </Top>
      ) : t < ter ? (
        <Top t={t} v={v3}>
          <Fig t={t} id="think" x={560} y={1050} gh={560} mood="worry" lx={mix(0.9, -0.2, pr(t, ter - 0.8, ter - 0.5))} />
<Cloudlet x={mix(700, 1500, pr(t, lng, ter, lin))} y={320} s={1.5} />
          <Bird t={t} x={mix(900, 1330, pr(t, lng, ter, lin))} y={783 - Math.abs(Math.sin(t * 8)) * 8} s={1.4} sit c="#ffffff" />
          {[0, 1, 2].map((i) => <circle key={i} cx={700 + i * 56} cy={410} r={14 * popIn(t, lng + 0.3 + i * 0.32)} fill="#fff" stroke={NAVY} strokeWidth={5} />)}
        </Top>
      ) : (
        <Top t={t} v={v4} name="tp19"
          far={<Fig t={t} id={t > sec - 0.05 ? 'folded' : 'shout'} x={1360} y={mix(1300, 930, popIn(t, ter, 0.35))} gh={800} mood={t > sec ? 'happy2' : 'worry'} lx={-0.8} ground={false} a={jerk(t, ter + 0.45, sec + 0.25)} />}>
          <Fig t={t} id={t > sec - 0.1 || t < we ? 'think' : 'call'} x={520} y={1050} gh={680} mood={t > sec ? 'happy2' : t > we ? 'calm' : 'shock'} lx={0.9} a={jerk(t, sec + 0.25)} />
          <Hack t={t} a={ter + 0.45} x={1200} y={470} dir={-1} s={0.9} rise={30} far={90} />
          <Hack t={t} a={sec + 0.25} x={1200} y={420} dir={-1} s={0.9} seed={2} />
          <Hack t={t} a={sec + 0.25} x={690} y={560} s={0.9} seed={4} />
          <Pop t={t} a={ter + 0.08} b={we + 0.2} x={900} y={250} s={96} c="#d8c2ff">
            Terribly!
          </Pop>
        </Top>
      )}
    </g>
  );
};

/* 20  The gate opens. The doctor teaches both sides: rest, clean hands, cough into your elbow ... cooperative security. */
const S20: React.FC<T> = ({t}) => {
  const op = wd(20, 'gate'),
    doc = wd(20, 'The', 2) - 0.2,
    rest = wd(20, 'rest,'),
    clean = wd(20, 'clean') - 0.05,
    elb = wd(20, 'cough'),
    drill = wd(20, 'elbow.') + 0.42,
    week = wd(20, 'weeks,') + 0.32,
    tog = wd(20, 'together.'),
    coop = wd(20, 'cooperative') - 0.1;
  const v1 = fly(t, [[L(20) - 0.4, 960, 600, 1.12], [doc, 960, 640, 1.26]]),
    v2 = fly(t, [[doc, 960, 620, 1.04], [rest, 960, 650, 1.09], [elb, 960, 640, 1.14], [drill, 960, 640, 1.16]]),
    v3 = fly(t, [[drill, 960, 700, 1.26], [week, 960, 690, 1.16]]),
    v4 = fly(t, [[week, 960, 560, 1.12], [tog, 960, 540, 1.04], [LE(20) + 0.7, 960, 530, 1.12]]),
    o = pr(t, op, op + 0.55, eio),
    roll = pr(t, op + 0.25, doc + 0.3, eio),
    day = (t - week) / 1.15,
    night = t < tog + 0.3 ? 0.5 - 0.5 * Math.cos(day * Math.PI * 2) : 0;
  const pupils = [230, 420, 590, 1330, 1500, 1690];
  return (
    <g>
      <Paint />
      {t < doc ? (
        <Gate t={t} v={v1} open={o} bolt={0} name="gt20"
          out={
            <g transform={`translate(${mix(960, 930, roll)} ${mix(838, 962, roll)}) scale(${mix(0.42, 1.1, roll)})`}>
              <Cart t={t} x={0} y={0} s={1} roll={roll * 500} />
              <Townie t={t} x={-196} y={4} s={1.3} seed={11} walk={1} arm="give" mood="joy" />
            </g>
          }>
          <Fig t={t} id="trumpet" x={440} y={1040} gh={580} mood="calm" blow={bump(t, op + 0.05, 1.1)} />
          {[0, 1, 2].map((i) => {
            const q = cl((t - op - 0.1 - i * 0.22) / 1.2);
            return q > 0 && q < 1 ? (
              <g key={i} transform={`translate(${640 + q * 190} ${520 - q * 180 - i * 20 + Math.sin(q * 8) * 14}) scale(${0.8 + q * 0.5})`} opacity={cl((1 - q) * 4)} stroke={NAVY} strokeWidth={5}>
                <ellipse cx={0} cy={0} rx={14} ry={10} fill={NAVY} transform="rotate(-20)" />
                <path d="M12 -4V-52Q30 -44 28 -26" fill="none" />
              </g>
            ) : null;
          })}
          <Townie t={t} x={1420} y={1030} s={1.75} seed={8} mood="joy" arm="wave" look={-0.5} />
          <Townie t={t} x={1580} y={1044} s={1.75} seed={14} old mood="joy" look={-0.5} />
        </Gate>
      ) : t < drill ? (
        <Gate t={t} v={v2} open={1} name="gt20b" out={null}>
          <Fig t={t} id="doctor" x={960} y={1000} gh={600} mood="happy2" lx={sn(t, 1.8) * 0.7} />
          {pupils.map((x, i) => {
            const e = elb + Math.abs(x - 230) / 1460 * 0.35;
            return (
              <g key={x}>
                <Townie t={t} x={x} y={1040 + (i % 2) * 14} s={1.65} seed={[2, 7, 15, 9, 4, 18][i]} child={i === 1 || i === 4} old={i === 2} arm={t > e ? 'elbow' : t > clean ? 'hold' : 'down'} mood={t > rest && t < clean ? 'sleep' : t > clean ? 'joy' : 'calm'} look={i < 3 ? 0.7 : -0.7}
                  front={t > clean && t < e ? <Soap t={t + i * 0.3} /> : undefined} />
                {t > rest && t < clean && <Txt x={x + 60} y={640 - ((t - rest) * 60 + i * 9) % 60 + (i === 1 || i === 4 ? 90 : 0)} s={44} c="#8f78d6">z</Txt>}
                {t > clean && t < elb + 0.2 && [0, 1, 2].map((k) => {
                  const q = ((t - clean) * 0.8 + k * 0.33 + i * 0.17) % 1;
                  return <circle key={k} cx={x + (k - 1) * 40 + Math.sin(q * 6 + i) * 16} cy={860 - q * 420} r={12 + k * 7} fill="#e8f8ff" fillOpacity={0.55} stroke="#8fd0ec" strokeWidth={4} opacity={cl((1 - q) * 3)} />;
                })}
              </g>
            );
          })}
          <Tag t={t} a={rest - 0.05} b={clean} x={960} y={330} s={60} c="#fffaf0" fg="#7a62b5">
            rest
          </Tag>
          <Tag t={t} a={clean + 0.05} b={elb - 0.05} x={960} y={330} s={60} c="#fffaf0" fg="#2f86b4">
            clean hands
          </Tag>
          <Tag t={t} a={elb} b={drill + 1} x={960} y={330} s={60} c="#fffaf0" fg="#e2543f">
            elbow
          </Tag>
        </Gate>
      ) : t < week ? (
        <Square t={t} v={v3} rows={10} clinic={2} h={10} m={0} name="sq20">
          {[0, 1].map((j) => [...Array(7)].map((_, i) => <Townie key={i + '' + j} t={t} x={420 + i * 180 + (j ? 0 : 90)} y={j ? 1040 : 960} s={j ? 1.5 : 1.25} seed={i + j * 9} kind="guard" arm={(t - drill) % 0.6 < 0.38 ? 'elbow' : 'down'} mood="calm" />))}
        </Square>
      ) : (
        <g>
          <Twin t={t} v={v4} his={430} hers={408}
            back={
              <g>
                {t < tog + 0.6 && <circle cx={960 - Math.cos(((day + 0.5) % 1) * Math.PI) * 820} cy={330 - Math.sin(((day + 0.5) % 1) * Math.PI) * 220} r={52} fill="#ffd95a" stroke="#f0a83a" strokeWidth={6} opacity={1 - night} />}
              </g>
            }>
            {DOTS.map(([x, y], i) => {
              const gone = week + 0.35 + rnd(i * 7) * 1.7,
                again = i % 4 === 1 ? popIn(t, gone + 0.7, 0.3) * (1 - pr(t, coop - 0.2 + i * 0.03, coop + 0.5 + i * 0.03)) : 0,
                s = Math.max(1 - pr(t, gone, gone + 0.6), again);
              return s > 0.02 ? [0, 1].map((d) => <Puff key={i + '' + d} t={t} x={d ? 1912 - x : x} y={y - 24 - (1 - s) * 30} s={0.62 * s} seed={i} look={d ? -0.8 : 0.8} mood={s < 0.9 ? 'wow' : 'sleepy'} />) : null;
            })}
            {/* both sides stand on the grass in the middle and link arms */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const q = popIn(t, wd(20, 'they') + Math.abs(i - 2.5) * -0.08 + 0.2, 0.4);
              return q > 0 ? <g key={i} transform={`translate(${830 + i * 52} 838) scale(${q})`}><Townie t={t} x={0} y={0} s={0.72} seed={[2, 7, 15, 9, 4, 18][i]} arm={t > tog - 0.1 ? 'link' : 'down'} mood="joy" child={i === 1} old={i === 4} /></g> : null;
            })}
          </Twin>
          <rect width={1920} height={1080} fill="#9a86e6" opacity={night * 0.26} />
          <Label t={t} a={coop} b={LE(20) + 1} x={960} y={985} c="#2f8f6a" s={62}>
            COOPERATIVE SECURITY
          </Label>
        </g>
      )}
    </g>
  );
};

/* 21  And the clinic needs its bricks. The king looks at the wall. Ten rows come down. The rest stays, and so do the guards. */
const S21: React.FC<T> = ({t}) => {
  const lk = wd(21, 'king') - 0.12,
    wl = wd(21, 'at'),
    nod = wd(21, 'wall.') + 0.06,
    ten = wd(21, 'Ten') - 0.1,
    down = wd(21, 'down.'),
    grow = down + 0.25,
    rest = wd(21, 'rest') + 0.2,
    gds = wd(21, 'guards.'),
    r = 10 * (1 - pr(t, ten + 0.05, down + 0.15, eio)),
    back1 = 1 - pr(t, grow, grow + 0.75, eio);
  const v1 = fly(t, [[L(21) - 0.4, 960, 660, 1.16], [lk, 950, 690, 1.4]]),
    v2 = fly(t, [[ten, 960, 430, 1.1], [down, 960, 560, 1.03], [grow, 960, 560, 1.04]]),
    v3 = fly(t, [[grow, 950, 640, 1.12], [rest, 950, 650, 1.18]]),
    v4 = fly(t, [[rest, 960, 560, 1.04], [gds + 0.2, 960, 500, 1.16]]),
    v5 = fly(t, [[gds + 0.2, 1100, 520, 1.22], [LE(21) + 0.8, 1130, 500, 1.36]]);
  return (
    <g>
      <Paint />
      {t < lk ? (
        <Street t={t} v={v1}>
          <Clinic t={t} x={CX} y={CY} s={CS} gone={1} open={0} />
          <Fig t={t} id="doctor" x={690} y={975} gh={440} mood="worry" lx={0.8} />
          <Townie t={t} x={1190} y={960} s={1.7} seed={6} cloth={3} hair={1} mood="sick" arm="elbow" a={jerk(t, wd(21, 'needs'))} look={-0.5} />
          <Hack t={t} a={wd(21, 'needs')} x={1140} y={650} dir={-1} s={0.6} />
          <g transform={`translate(1002 ${792 + Math.abs(Math.sin(t * 9)) * 3}) rotate(90)`} stroke={WOOD} strokeWidth={4}>
            <circle cx={12} r={13} fill="none" stroke="#e0a030" strokeWidth={8} />
          </g>
        </Street>
      ) : t < wl ? (
        <Street t={t} v={{cx: 600, cy: 420, z: 1.5, r: 0}}>
          <BigKing t={t} lx={-1} mood="worry" />
        </Street>
      ) : t < nod ? (
        <Square t={t} v={fly(t, [[wl, 960, 420, 1.35], [nod, 960, 360, 1.45]])} rows={10} clinic={2} h={10} m={0} name="sq21a" />
      ) : t < ten ? (
        <Street t={t} v={fly(t, [[nod, 960, 660, 1.3], [ten, 960, 650, 1.36]])}>
          <Clinic t={t} x={CX} y={CY} s={CS} gone={1} open={0} />
          <Fig t={t} id="think" x={680} y={1000} gh={520} mood="happy2" lx={0.9} />
          <Fig t={t} id="point" x={1260} y={1000} gh={500} mood="happy2" lx={-0.5} a={sn(t, 0.32) * 4} />
        </Street>
      ) : t < grow ? (
        <Square t={t} v={v2} rows={Math.max(0.01, r)} clinic={Math.max(0, r - 8)} h={10} m={0} name="sq21b">
          {/* hand to hand, the light clinic bricks first */}
          {[...Array(22)].map((_, i) => {
            const a = ten + i * 0.05,
              q = (t - a) / 0.55;
            return q > 0 && q < 1 ? <Brick key={i} x={mix(520 + ((i * 7) % 10) * 100, 560 + ((i * 7) % 8) * 115, q)} y={mix(90 + i * 8, 800, q * q)} w={52} tone={i < 8 ? 'clinic' : 'honey'} a={q * 130 * (i % 2 ? 1 : -1)} /> : null;
          })}
          {[...Array(8)].map((_, i) => <Townie key={i} t={t} x={480 + i * 138} y={1030 + (i % 2) * 14} s={1.4} seed={i * 1.7 + 3} arm="give" mood="joy" look={0.5} a={sn(t, 0.5, i * 0.25) * 3} old={i === 5} />)}
          {[...Array(9)].map((_, i) => {
            const u = ((t - ten) * 1.1 + i) / 9;
            return u < 1 ? <Brick key={i} x={440 + u * 1180} y={880 - Math.abs(Math.sin(u * 9 * Math.PI)) * 26} w={54} tone={i > 4 ? 'clinic' : 'honey'} /> : null;
          })}
        </Square>
      ) : t < rest ? (
        <Street t={t} v={v3}>
          <Clinic t={t} x={CX} y={CY} s={CS} gone={back1} open={pr(t, grow + 0.75, rest)} />
          {[...Array(20)].map((_, i) => {
            const q = (t - grow - i * 0.03) / 0.3,
              side = i % 2 ? 1 : -1;
            return q > 0 && q < 1 ? <Brick key={i} x={mix(CX + side * 900, CX + side * 200 * rnd(i), q)} y={mix(620, CY - 380 * (i / 20), q) - Math.sin(q * Math.PI) * 160} w={56} tone="clinic" a={(1 - q) * 160 * side} /> : null;
          })}
          <Fig t={t} id="doctor" x={1430} y={985} gh={440} mood="happy2" flip lx={0.8} />
          <Fig t={t} id="book" x={460} y={1000} gh={450} mood="happy2" lx={0.8} />
          <Dust t={t} a={grow + 0.6} x={CX} y={CY} w={900} n={16} r={36} />
        </Street>
      ) : t < gds + 0.25 ? (
        <Outside t={t} v={v4} top={<Fig t={t} id="trumpet" x={1210} y={mix(680, 336, popIn(t, wd(21, 'so') - 0.1, 0.4))} gh={280} ground={false} blow={bump(t, gds - 0.05, 0.5)} />}>
          <Townie t={t} x={560} y={980} s={1.5} seed={2} mood="joy" arm="wave" look={0.4} />
          <Townie t={t} x={690} y={990} s={1.5} seed={7} child mood="joy" arm="wave" look={0.4} />
          <Townie t={t} x={1310} y={985} s={1.5} seed={15} old mood="joy" look={-0.4} />
          <Point t={t} a={wd(21, 'stays,') - 0.1} b={gds + 1} x={800} y={330} dx={-60} dy={230} s={44} c="#ffe08a">
            the wall stays
          </Point>
        </Outside>
      ) : (
        <Top t={t} v={v5} name="tp21"
          far={<Fig t={t} id="folded" x={1330} y={790} gh={620} mood={t > LE(21) + 0.1 ? 'happy2' : 'sly'} lx={-0.7} ly={0.7} ground={false} />}>
          {/* exactly one brick higher: she checks */}
          <Brick x={1120} y={446} w={76} tone="lilac" />
          <g transform={`translate(1120 ${mix(330, 414, popIn(t, gds + 0.4, 0.35))}) rotate(${sn(t, 1.1) * 1.2})`} stroke={WOOD} strokeWidth={4}>
            <rect x={-96} y={-15} width={192} height={30} rx={7} fill={YELLOW} />
            <rect x={-32} y={-9} width={64} height={18} rx={9} fill="#d5f7c0" />
            <circle cx={sn(t, 1.1) * 8} cy={0} r={6} fill="#fff" />
            <path d="M-12 -9V9M12 -9V9" strokeWidth={2.4} />
          </g>
          <Fig t={t} id="think" x={620} y={1050} gh={600} mood="sly" lx={0.9} ly={-0.4} />
        </Top>
      )}
    </g>
  );
};

/* 22  One night, somebody coughs. The king sits up, but calls no guards ... falls asleep behind the second highest wall in the world. */
const LIGHTS: P[] = [[99, 657], [156, 657], [309, 638], [344, 642], [340, 688], [393, 660], [447, 655], [507, 708], [545, 712], [585, 772], [624, 668], [650, 712], [508, 750], [230, 480], [605, 505], [1284, 670], [1301, 752], [1350, 715], [1405, 710], [1402, 745], [1476, 687], [1511, 682], [1545, 677], [1476, 735], [1545, 722], [1605, 645], [1636, 640], [1732, 610], [1798, 605], [1840, 600], [1408, 552], [1554, 548]];
const HIS = 250,
  HERS = 276;
const Night: React.FC<{t: number; v: View; lit: number; z?: number}> = ({t, v, lit, z = 0}) => (
  <g>
    <Twin t={t} v={v} his={HIS} hers={HERS}
      back={<g><path d="M984 196A48 48 0 1 0 1002 280A40 40 0 1 1 984 196Z" fill="#fff8dc" /></g>}>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#8f80e4" opacity={0.24} />
      {LIGHTS.map(([x, y], i) => {
        const o = pr(t, lit + ((i * 7) % 32) * 0.045, lit + ((i * 7) % 32) * 0.045 + 0.2);
        return o > 0 ? (
          <g key={i} opacity={o}>
            <circle cx={x} cy={y} r={22} fill="#ffe27a" opacity={0.4} />
            <rect x={x - 8} y={y - 10} width={16} height={20} fill="#fff1a0" stroke="#e0a030" strokeWidth={2} />
          </g>
        ) : null;
      })}
      <Sign x={726} y={842 - HIS + 116} s={0.62}>
        2nd
      </Sign>
      <Puff t={t} x={726} y={842 - HIS - 40} s={0.86} mood="sleep" look={0} />
      {[0, 1, 2].map((i) => {
        const q = ((t * 0.45 + i / 3) % 1);
        return <Txt key={i} x={766 + q * 60} y={842 - HIS - 60 - q * 90} s={24 + q * 16} c="#7a62b5" o={Math.sin(q * Math.PI)}>z</Txt>;
      })}
      {/* his snore moves a cloud */}
      {z > 0 && <Cloudlet x={mix(560, 880, z) + sn(t, 2.6) * 34} y={450} s={1.1} />}
    </Twin>
  </g>
);
const S22: React.FC<T> = ({t}) => {
  const co = wd(22, 'coughs.'),
    sit = wd(22, 'sits') - 0.1,
    no = wd(22, 'no'),
    any = wd(22, 'Is') - 0.2,
    is = wd(22, 'is.', 2),
    cnt = wd(22, 'So') - 0.1,
    lit = wd(22, 'lighted') - 0.3,
    bed = wd(22, 'windows,') + 0.25,
    asleep = wd(22, 'asleep'),
    out = wd(22, 'behind') + 0.55;
  const v1 = fly(t, [[L(22) - 0.4, 760, 560, 1.08], [sit, 640, 580, 1.3], [any, 560, 600, 1.46]]),
    v2 = fly(t, [[any, 1360, 690, 1.3], [cnt, 1390, 690, 1.46]]),
    v3 = fly(t, [[cnt, 960, 600, 1.3], [bed, 960, 580, 1.16]]),
    v4 = fly(t, [[bed, 620, 560, 1.4], [out, 640, 580, 1.26]]),
    v5 = fly(t, [[out, 800, 560, 1.5], [LE(22) + 0.5, 930, 540, 1.1], [250, 960, 540, 1.03]]),
    up = mix(0.42, 0.9, popIn(t, sit, 0.4)),
    door = pr(t, is - 0.5, is - 0.1, eio);
  const bell = (
    <g transform={`translate(560 770) rotate(${bump(t, sit + 0.35, 0.3) * 4})`} stroke={WOOD} strokeWidth={5} strokeLinejoin="round">
      <path d="M-46 60Q-40 40 -36 10Q-30 -34 0 -34Q30 -34 36 10Q40 40 46 60Z" fill="url(#pGold)" />
      <circle cx={0} cy={-42} r={9} fill={YELLOW} />
      <circle cx={0} cy={66} r={9} fill="#c98a1c" />
    </g>
  );
  return (
    <g>
      <Paint />
      {t < any ? (
        <Bed t={t} v={v1} dusk={1}>
          <InBed t={t} up={up} mood={t > sit ? (t > no ? 'calm' : 'worry') : 'calm'} shut={t > co + 0.15 ? 0 : 1} lx={t > no - 0.1 && t < any ? sn(t, 0.42) * 0.9 : 0.9} ly={t > sit + 0.3 && t < no ? 0.5 : 0} />
          <Beads t={t} done={0} />
          {bell}
          <Hack t={t} a={co} x={1010} y={640} dir={-1} s={0.75} life={3.2} />
        </Bed>
      ) : t < cnt ? (
        <g>
          <Street t={t} v={v2}>
            <rect x={-200} y={-200} width={2320} height={1480} fill="#8f80e4" opacity={0.26} />
            {door > 0 && (
              <g>
                <path d={`M1503 590H1539V772H1503Z`} fill="#ffe9a0" opacity={door} />
                <path d={`M1503 772H1539L${mix(1539, 1500, door)} 880H${mix(1503, 1330, door)}Z`} fill="#fff0b0" opacity={0.5 * door} />
              </g>
            )}
            {[[1437, 602, 32, 86], [1438, 405, 24, 94], [1508, 366, 26, 112], [1480, 240, 14, 62]].map(([x, y, w, h], i) => <path key={i} d={`M${x} ${y}h${w}v${h}h${-w}zM${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`} fill="#ffe58a" stroke="#d9b25a" strokeWidth={3} opacity={i === 0 ? pr(t, is - 0.15, is + 0.1) : pr(t, is + 0.1 + i * 0.12, is + 0.3 + i * 0.12)} />)}
            <Fig t={t} id="knock" x={1405} y={866} gh={340} mood={t > is ? 'happy2' : 'calm'} a={Math.sin(cl((t - wd(22, 'with')) / 0.5) * Math.PI * 4) * 2.5} />
            <Townie t={t} x={1235} y={900} s={1.45} seed={9} cloth={2} arm="hold" mood="calm" look={0.7} front={<g stroke={WOOD} strokeWidth={4}><path d="M-34 -6H34Q30 26 0 26Q-30 26 -34 -6Z" fill="#fffaf0" /><ellipse cy={-6} rx={34} ry={9} fill="#f2a65a" /></g>} />
          </Street>
        </g>
      ) : t < bed ? (
        <Night t={t} v={v3} lit={lit - 0.6} />
      ) : t < out ? (
        <Bed t={t} v={v4} dusk={0.9}>
          <InBed t={t} up={mix(0.9, 0.42, pr(t, asleep - 0.55, asleep + 0.05, eio))} mood="calm" shut={pr(t, asleep - 0.4, asleep - 0.1)} ly={-0.8} lx={0.4} />
          <Beads t={t} done={13} lit={pr(t, bed - 0.2, wd(22, 'bricks,') + 0.1, lin)} />
        </Bed>
      ) : (
        <Night t={t} v={v5} lit={-99} z={cl((t - out) / 6)} />
      )}
      {t > out + 0.9 && t < LE(22) + 0.7 && (
        <Place id="walltop" v={v5} d={1} op={0}>
          <Point t={t} a={out + 0.95} b={LE(22) + 0.5} x={1190} y={842 - HERS - 14} dx={140} dy={-130} s={38}>
            1 brick higher
          </Point>
        </Place>
      )}
      <Recap t={t} a={LE(22) + 0.55} rows={['TRADITIONAL SECURITY guards the country', 'HUMAN SECURITY guards the people', 'NO WALL stops an epidemic', 'COOPERATION does what no country can alone']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: [PALE, 960, 560]},
  {C: S2, from: ['#ffe08a', 960, 420]},
  {C: S3, from: ['#ffffff', 1290, 440]},
  {C: S4, from: ['#ffe08a', 960, 560]},
  {C: S5, from: [PALE, 960, 430]},
  {C: S6, from: ['#ffffff', 960, 420]},
  {C: S7, from: ['#ffd9cf', 1300, 560]},
  {C: S8, from: ['#ffe08a', 300, 240]},
  {C: S9, from: ['#d9ccf5', 1300, 330]},
  {C: S10, from: [PALE, 960, 560]},
  {C: S11, from: [PALE, 960, 500]},
  {C: S12, from: ['#ffffff', 700, 640]},
  {C: S13, from: [PALE, 500, 340]},
  {C: S14, from: ['#ffe9b8', 1300, 560]},
  {C: S15, k: 'zoom'},
  {C: S16, from: ['#ffe08a', 500, 600]},
  {C: S17, from: ['#ffd9cf', 480, 700]},
  {C: S18, from: [PALE, 960, 640]},
  {C: S19, from: ['#ffffff', 960, 500]},
  {C: S20, from: ['#ffe08a', 960, 600]},
  {C: S21, from: ['#ffd9cf', 950, 760]},
  {C: S22, from: [PALE, 420, 700]},
];
