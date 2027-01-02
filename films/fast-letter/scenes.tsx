// "How Did a Letter Outrun an Army?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Glow, L, LE, Layer, Motes, Place, Point, Poof, Pop, Rays, Roll, Sparks, Streaks, Tag, Txt, back, cl, ei, eio, eo, fly, fontFamily, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {
  Banner, Bed, Bird, Bowl, CRIMSON, Calendar, Cushion, Dust, GOLDC, Ger, HAND, HUNG, Hand, INK, KARA, Kid, Ledger, Letter, MP, MilkPot, NSTATION, NearRoad, Paint, Paiza, ParchMap, Peek, Pony, Puff,
  ROYAL, SAFFRON, Saddlebag, Scales, Sheep, Shield, Shout, Silk, Smoke, Snow, Spinner, Stamp, StationDot, Sun, Thought, Token, at, onRoute, popIn, type Pose,
} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** a painted place may not be blown up past 1.55; things drawn in code may */
const capZ = (v: View, m = 1.55): View => ({...v, z: Math.min(v.z, m)});
const fmt = (n: number) => (n >= 1000 ? Math.floor(n / 1000) + ',' + String(Math.floor(n % 1000)).padStart(3, '0') : String(Math.floor(n)));
/** a round window that opens on something else */
const Iris: React.FC<{id: string; x: number; y: number; p: number; r?: number; ring?: string; children: any}> = ({id, x, y, p, r = 2100, ring = '#fff3d6', children}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * r} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * r} fill="none" stroke={ring} strokeWidth={p >= 1 && r < 2000 ? 12 : 30 * (1 - p) + 6} />
    </g>
  );
/** sunlight through the high windows of the hall: keeps the court bright */
const Sunlit: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g style={{mixBlendMode: 'screen'}} opacity={o}>
    <rect width={1920} height={1080} fill="#fff2d8" opacity={0.1} />
    <Rays x={380} y={-260} n={9} r={2200} c="#fff6dc" o={0.11 + 0.03 * sn(t, 4)} a={58 + sn(t, 9) * 1.5} w={0.5} />
  </g>
);
/** a wooden table under the map */
const Table: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="wood" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#c27a3c" />
        <stop offset="1" stopColor="#9a5626" />
      </linearGradient>
    </defs>
    <rect x={-2000} y={-1500} width={6400} height={4000} fill="url(#wood)" />
    {[...Array(30)].map((_, i) => (
      <path key={i} d={`M-2000 ${-1500 + i * 140}H4400`} stroke="#7e4218" strokeWidth={4} opacity={0.5} />
    ))}
    {[...Array(60)].map((_, i) => (
      <path key={'g' + i} d={`M${-1800 + rnd(i) * 6000} ${-1440 + Math.floor(rnd(i * 3) * 28) * 140 + 40}q200 ${-20 + rnd(i * 5) * 40} 420 0`} stroke="#dc9a5a" strokeWidth={3} fill="none" opacity={0.5} />
    ))}
  </g>
);
/** Bolad on horseback; galloping bounce, and the letter in his coat when peek is set */
const Rider: React.FC<{t: number; pose?: Pose; x: number; y: number; gh: number; mood?: any; lx?: number; peek?: any; bob?: number; flip?: boolean; seed?: number; a?: number; letterMood?: any; ll?: number; back?: any; front?: any}> = ({
  t, pose = 'bolad_gallop', x, y, gh, mood = 'happy2', lx = 0.6, peek, bob = 1, flip, seed = 0, a = 0, letterMood = 'happy2', ll = 0.6, back: behind, front,
}) => {
  const ph = (t * 2.4 + seed) % 1,
    up = Math.abs(Math.sin(ph * Math.PI)) * gh * 0.03 * bob,
    rot = Math.sin(ph * Math.PI * 2) * 1.6 * bob + a;
  const [hx, hy] = at(pose, x, y, gh, HAND.gallop[0], HAND.gallop[1], flip);
  return (
    <g transform={`translate(0 ${-up}) rotate(${rot} ${x} ${y})`}>
      {behind}
      <Kid t={t} id={pose} x={x} y={y} gh={gh} mood={mood} lx={lx} flip={flip} seed={seed} />
      {peek && pose === 'bolad_gallop' && <Peek t={t} x={hx + (flip ? -1 : 1) * gh * 0.01} y={hy + gh * 0.02} s={gh * 0.00056} a={flip ? 8 : -8} mood={letterMood} lx={ll} />}
      {front}
    </g>
  );
};

/* the rolling land twice, 3 px apart: where two copies of the painting meet, sky shows through the join and not a light line */
const Rolling: React.FC<{id: string; x: number; v: View; d?: number}> = (p) => (
  <g>
    <Roll {...p} x={p.x + 3} />
    <Roll {...p} />
  </g>
);

/* ========== 0  I am a letter, and I have one job ... I have no legs. ========== */
const S0: React.FC<T> = ({t}) => {
  const back0 = wd(0, 'letter'),
    job = wd(0, 'job'),
    army = wd(0, 'army'),
    turn = wd(0, 'turn'),
    legs = wd(0, 'legs'),
    no = wd(0, 'no');
  const SX = 960,
    SY = 690,
    S = 0.62;
  const v = fly(t, [
    [0, SX, SY - 72 * S, 22],
    [back0 - 0.1, SX, SY - 72 * S, 19],
    [back0 + 1.4, SX, SY - 120, 2.1],
    [job + 0.4, SX, SY - 110, 1.85],
    [wd(0, 'catch'), SX, 520, 1.5],
    [turn + 0.3, 950, 520, 1.52],
    [no - 0.5, SX, SY - 90, 2.4],
    [LE(0) + 1, SX + 30, SY - 70, 2.6],
  ]);
  const mapIn = pr(t, wd(0, 'catch') - 0.3, army, eio) * (1 - pr(t, no - 0.6, no, eio));
  const flop = pr(t, legs + 0.55, legs + 0.95, ei),
    hop = Math.sin(pr(t, legs + 0.2, legs + 0.6, lin) * Math.PI) * 26;
  const look = t > no - 0.3 ? 'down' : t > army && t < no - 0.6 ? 'left' : 'front';
  return (
    <g>
      <Paint />
      <Place id="court" v={capZ(v)} d={1}>
        {/* the map, hung in the alcove behind the throne */}
        {mapIn > 0 && (
          <g>
            <clipPath id="m0">
              <rect x={560} y={330} width={800} height={300 * mapIn} />
            </clipPath>
            <g clipPath="url(#m0)">
              <g transform="translate(600 360) scale(0.3)">
                <ParchMap t={t} labels={false} route={0}>
                  {[0, 1, 2, 3, 4].map((i) => {
                    const back = t > turn ? 1 : 0,
                      f = 0.6 + i * 0.07 + pr(t, army, turn, lin) * 0.25 - pr(t, turn, turn + 1.5, eo) * 0.12;
                    const [x, y] = onRoute(cl(f, 0, 1));
                    return <Token key={i} x={x} y={y + (i % 2) * 40} s={3.6} dir={back ? 1 : -1} t={t} seed={i * 0.17} />;
                  })}
                </ParchMap>
              </g>
            </g>
            <rect x={545} y={318} width={830} height={22} rx={11} fill="url(#fGold)" stroke={INK} strokeWidth={4} />
            <rect x={545} y={318 + 300 * mapIn} width={830} height={26} rx={13} fill="#e9cf98" stroke={INK} strokeWidth={4} />
          </g>
        )}
      </Place>
      <Sunlit t={t} />
      <Layer v={v}>
        <Glow x={SX} y={SY - 70} r={260} c="#fff1b8" o={0.5 + 0.3 * pr(t, job - 0.2, job + 0.3)} />
        <g transform={`translate(${SX} ${SY}) rotate(${flop * 88})`}>
          <Letter
            t={t}
            x={0}
            y={-hop}
            s={S}
            mood={t > legs + 0.95 ? 'sour' : t > no - 0.3 ? 'worry' : t > army ? 'sly' : t > back0 + 0.6 ? 'happy2' : 'calm'}
            lx={look === 'left' ? -0.9 : 0}
            ly={look === 'down' ? 1 : 0}
            squash={pr(t, legs, legs + 0.2) * (1 - pr(t, legs + 0.2, legs + 0.3))}
            glint={pr(t, job, job + 0.3, back) * (1 - pr(t, job + 0.6, job + 1, lin))}
            shadow={flop < 0.5}
          />
        </g>
        {t > no - 0.2 && (
          <g opacity={pr(t, no - 0.2, no + 0.2) * (1 - flop)}>
            <path d={`M${SX - 30} ${SY + 4}v40M${SX + 30} ${SY + 4}v40`} stroke="#8a5a2a" strokeWidth={4} strokeDasharray="6 8" strokeLinecap="round" />
            <Txt x={SX + 70} y={SY + 44} s={42} c="#8a2a1a">
              ?
            </Txt>
          </g>
        )}
        <Poof t={t} a={legs + 0.95} x={SX + 70} y={SY} r={90} c="#fff1d6" />
      </Layer>
      <Motes t={t} n={30} c="#fff3c4" o={0.5} />
      <Pop t={t} a={job - 0.15} b={wd(0, 'catch')} x={1420} y={220} s={96} c={GOLDC} r={-5}>
        ONE JOB
      </Pop>
    </g>
  );
};

/* ========== 1  Winter, 1241. Karakorum ... Who will tell them? ========== */
const CUSH = [...Array(10)]
  .map((_, i) => {
    const g = Math.PI * 2 * (i / 10) + 0.31;
    return [960 + Math.cos(g) * 560, 965 + Math.sin(g) * 85] as [number, number];
  })
  .sort((p, q) => p[1] - q[1]);
const S1: React.FC<T> = ({t}) => {
  const a = L(1),
    great = wd(1, 'Great'),
    gen = wd(1, 'Genghis'),
    died = wd(1, 'died'),
    princes = wd(1, 'princes'),
    kur = wd(1, 'kurultai'),
    hung = wd(1, 'Hungary'),
    tell = wd(1, 'tell');
  const v = fly(t, [
    [a - 0.6, 960, 300, 1.55],
    [a + 0.6, 960, 305, 1.55],
    [great - 0.2, 960, 560, 1.06],
    [died + 0.4, 960, 560, 1.1],
    [princes + 0.6, 960, 690, 1.28],
    [kur + 0.4, 960, 700, 1.25],
    [hung + 0.6, 920, 680, 1.2],
    [tell, 960, 690, 1.3],
    [LE(1) + 0.8, 960, 700, 1.4],
  ]);
  const up = pr(t, a + 0.2, a + 1.6, back);
  const iris = pr(t, hung - 0.3, hung + 0.15, back) * (1 - pr(t, tell - 0.35, tell, ei));
  return (
    <g>
      <Paint />
      <Place id="court" v={capZ(v)} d={1}>
        {/* snow beyond the high windows */}
        <clipPath id="win1">
          <rect x={585} y={60} width={210} height={120} />
          <rect x={850} y={60} width={220} height={120} />
          <rect x={1120} y={60} width={215} height={120} />
        </clipPath>
        <g clipPath="url(#win1)">
          <g transform="translate(500 0) scale(.5)">
            <Snow t={t} n={70} />
          </g>
        </g>
        <Banner t={t} x={1225} y={260} c={CRIMSON} drop={t < great ? 1 - pr(t, great - 0.5, great, eo) : pr(t, died, died + 1.4, ei)} seed={0.3} w={150} h={360} />
        <Banner t={t} x={690} y={240} c={ROYAL} drop={1 - pr(t, gen - 0.5, gen, eo)} seed={0.7} w={170} h={420} />
        <g transform={`translate(960 690) rotate(${(1 - up) * 88})`}>
          <Letter t={t} x={0} y={0} s={0.62} mood={t > tell ? 'shock' : t > died ? 'worry' : 'calm'} lx={t > hung - 0.3 && t < tell ? -0.8 : 0} ly={t > princes && t < kur ? 0.8 : 0} />
        </g>
        {CUSH.map(([x, y], i) => {
          const k = popIn(t, princes + 0.3 + i * 0.32),
            lk = t > tell - 0.1 ? cl((960 - x) / 300, -1, 1) : t > hung ? -0.9 : sn(t, 2, i * 0.3) * 0.5;
          return <Cushion key={i} t={t} x={x} y={y} s={k * (0.8 + (y - 880) / 500)} look={lk} up={t > tell - 0.1 ? Math.abs(Math.sin((t - tell) * 9)) * 10 * cl(1 - (t - tell)) : 0} seed={i} />;
        })}
      </Place>
      <Sunlit t={t} />
      <Motes t={t} n={24} c="#fff3c4" o={0.45} />
      <Pop t={t} a={wd(1, 'twelve')} b={great - 0.4} x={960} y={150} s={110} c="#ffffff" edge="#2a3f7a">
        WINTER 1241
      </Pop>
      <Pop t={t} a={wd(1, 'Karakorum')} b={great - 0.4} x={960} y={270} s={84} c={GOLDC}>
        KARAKORUM
      </Pop>
      <Tag t={t} a={wd(1, 'capital')} b={great - 0.4} x={960} y={365} s={44} c="#7a1f2a">
        the Mongol capital
      </Tag>
      <Tag t={t} a={gen} b={died + 0.9} x={proj(capZ(v), 690, 700)[0]} y={proj(capZ(v), 690, 700)[1]} s={42} c={ROYAL}>
        Genghis Khan
      </Tag>
      <Tag t={t} a={wd(1, 'son')} b={died + 0.9} x={proj(capZ(v), 1225, 660)[0]} y={proj(capZ(v), 1225, 660)[1]} s={42} c="#9c1c26">
        his son
      </Tag>
      <Tag t={t} a={kur} b={hung - 0.2} x={960} y={120} s={50} c="#7a1f2a">
        quriltai
      </Tag>
      <Iris id="i1" x={430} y={330} p={iris} r={250}>
        <rect x={100} y={0} width={700} height={700} fill="#f4e2b8" />
        <g transform={`translate(${430 - HUNG[0] * 1.3 - 40} ${330 - HUNG[1] * 1.3}) scale(1.3)`}>
          <ParchMap t={t} labels={false}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Token key={i} x={HUNG[0] + 70 + (i % 3) * 56 + sn(t, 1.2, i * 0.2) * 8} y={HUNG[1] - 30 + Math.floor(i / 3) * 46} s={1.6} dir={-1} t={t} seed={i * 0.2} />
            ))}
          </ParchMap>
        </g>
        <Txt x={430} y={530} s={54} c="#4a2410">
          Hungary
        </Txt>
      </Iris>
    </g>
  );
};

/* ========== 2  Hungary is about six thousand kilometres away ... how does a letter outrun one? ========== */
const S2: React.FC<T> = ({t}) => {
  const a = L(2),
    six = wd(2, 'six'),
    road = wd(2, 'longer'),
    one = wd(2, 'One'),
    months = wd(2, 'months'),
    famous = wd(2, 'Mongol'),
    so = wd(2, 'So');
  const MC: [number, number] = [1110, 400];
  const v = fly(t, [
    [a - 0.5, HUNG[0] + 200, HUNG[1], 1.5],
    [a + 0.4, HUNG[0] + 250, HUNG[1], 1.4],
    [six + 0.3, MC[0], MC[1] + 20, 0.74],
    [road + 0.9, MC[0], MC[1] + 30, 0.78],
    [one + 0.5, KARA[0] - 120, KARA[1] + 60, 1.45],
    [months + 0.3, KARA[0] - 200, KARA[1] + 60, 1.5],
    [famous + 0.3, HUNG[0] + 300, HUNG[1] + 60, 1.35],
    [so - 0.2, HUNG[0] + 380, HUNG[1] + 60, 1.3],
    [so + 0.6, 950, 520, 0.95],
    [LE(2) + 0.8, 940, 530, 0.98],
  ]);
  const route = pr(t, wd(2, 'about'), wd(2, 'away'), eio);
  const wig = pr(t, road, wd(2, 'road') + 0.3, lin);
  const ride = pr(t, one + 0.3, LE(2), lin) * 0.05;
  const [rx, ry] = onRoute(ride);
  const page = Math.min(5, Math.floor(pr(t, wd(2, 'take') - 0.2, months + 0.6, lin) * 5) + 1),
    flip = ((pr(t, wd(2, 'take') - 0.2, months + 0.6, lin) * 5) % 1) * (page < 5 ? 1 : 0);
  // the letter measures the map with its own length
  const m0 = so + 0.2,
    flips = Math.min(3, Math.max(0, (t - m0) / 0.55)),
    k = Math.floor(flips),
    q = eio(flips - k);
  const LX = 1300 - k * 230,
    giveUp = pr(t, wd(2, 'outrun') + 0.1, wd(2, 'outrun') + 0.5, ei);
  return (
    <g>
      <Paint />
      <Layer v={v}>
        <Table />
        <ParchMap t={t} route={route} wiggle={wig}>
          {/* one rider, plodding */}
          {t > one && <Token x={rx} y={ry - 6} s={2.2} dir={-1} t={t * 0.4} c="#2a4f9a" />}
          {/* the army, fast, in Hungary */}
          {[0, 1, 2, 3, 4].map((i) => {
            const z = t > famous ? (t - famous) * 2.2 : 0,
              x = HUNG[0] + 120 + i * 50 + Math.sin(z + i) * 140,
              y = HUNG[1] - 30 + (i % 2) * 40 + Math.cos(z * 0.7 + i) * 50,
              dir = Math.cos(z + i) > 0 ? 1 : -1;
            return (
              <g key={i}>
                {t > famous && [1, 2, 3].map((j) => <path key={j} d={`M${x - dir * (30 + j * 22)} ${y + 2 + j * 0}h${-dir * 30}`} stroke="#7a4a22" strokeWidth={6 - j} strokeLinecap="round" opacity={0.5} />)}
                <Token x={x} y={y} s={1.8} dir={dir} t={t * (t > famous ? 2.5 : 1)} seed={i * 0.21} />
              </g>
            );
          })}
          {t > so - 0.1 && (
            <g transform={`translate(${LX} 660)`}>
              {[...Array(k)].map((_, j) => (
                <g key={j} transform={`translate(${(j + 1) * 230 - 115} 0)`}>
                  <path d="M0 -20V20" stroke="#a8242c" strokeWidth={6} strokeLinecap="round" />
                  <Txt x={0} y={74} s={50} c="#a8242c">
                    {String(k - j)}
                  </Txt>
                </g>
              ))}
              <g transform={`rotate(${giveUp > 0 ? 90 : -90 + q * -180 * (k < 3 ? 1 : 0)})`}>
                <Letter t={t} x={0} y={115} s={1.0 * popIn(t, so - 0.1)} mood={giveUp > 0 ? 'sour' : 'worry'} lx={-0.6} ly={-0.3} shadow={false} />
              </g>
            </g>
          )}
        </ParchMap>
      </Layer>
      {t > six - 0.3 && t < one + 0.4 && (
        <g transform={`translate(960 110) scale(${pr(t, six - 0.3, six, back) * (1 - pr(t, one, one + 0.4, ei))})`}>
          <rect x={-300} y={-62} width={600} height={124} rx={62} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          <text y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={84} fill="#8e1c26">
            {fmt(6000 * pr(t, six - 0.3, wd(2, 'kilometres') + 0.4, eo)) + (t > road ? '+' : '') + ' km'}
          </text>
        </g>
      )}
      {t > one + 0.3 && t < famous && (
        <g transform={`scale(${pr(t, one + 0.3, one + 0.7, back) * (1 - pr(t, famous - 0.3, famous, ei))})`} style={{transformOrigin: '1640px 800px'}}>
          <Calendar x={1640} y={800} s={1.1} n={String(page)} top="MONTH" flip={flip} />
        </g>
      )}
      {t > famous && t < so && (
        <Pop t={t} a={wd(2, 'famous')} b={so} x={760} y={200} s={92} c={GOLDC} r={-3}>
          FAST!
        </Pop>
      )}
    </g>
  );
};

/** distance travelled when the speed changes in straight lines between [time, speed] stops */
const travel = (t: number, k: [number, number][]) => {
  let d = 0;
  if (t <= k[0][0]) return (t - k[0][0]) * k[0][1];
  for (let i = 1; i < k.length; i++) {
    const [t0, v0] = k[i - 1],
      [t1, v1] = k[i];
    if (t <= t1) {
      const u = t - t0,
        vt = v0 + ((v1 - v0) * u) / (t1 - t0);
      return d + ((v0 + vt) / 2) * u;
    }
    d += ((v0 + v1) / 2) * (t1 - t0);
  }
  return d + (t - k[k.length - 1][0]) * k[k.length - 1][1];
};
const GH = 640; // Bolad's standing height that sets the size of a rider on the open road
const GROUND = 1010;
const SILK_AT: [number, number] = [470, 622]; // behind the saddle, in bolad_gallop's own pixels
/* the letter's place in a galloping rider's coat, in world coordinates */
const chest = (x: number, y: number, gh: number): [number, number] => at('bolad_gallop', x, y, gh, HAND.gallop[0], HAND.gallop[1] - 60);

/* ========== 3  I am sealed with the Khan's own seal ... milk on the fire. ========== */
const S3: React.FC<T> = ({t}) => {
  const a = L(3),
    sealed = wd(3, 'sealed'),
    seal = wd(3, 'seal'),
    mag = wd(3, 'magnificent'),
    rider = wd(3, 'rider'),
    bolad = wd(3, 'Bolad'),
    tucks = wd(3, 'tucks'),
    coat = wd(3, 'coat'),
    gal = wd(3, 'gallops'),
    milk = wd(3, 'milk');
  const SX = 960,
    SY = 690,
    S = 0.62;
  if (t < gal - 0.05) {
    const v = knock(
      fly(t, [
        [a - 0.6, SX, SY - 40, 1.5],
        [sealed - 0.1, SX, SY - 30, 2.2],
        [seal + 0.3, SX, SY - 25, 2.5],
        [mag + 0.4, SX, SY - 20, 2.7],
        [rider + 0.2, 1080, 640, 1.2],
        [coat, 1110, 650, 1.25],
        [gal, 1130, 650, 1.3],
      ]),
      t,
      seal,
      14,
    );
    const st = kf(t, [[sealed - 0.2, -360], [seal - 0.08, 0], [seal + 0.35, 0], [seal + 1.1, -460]], eio);
    const bx = kf(t, [[rider - 0.2, 1760], [bolad + 0.2, 1330]], eo),
      walk = t < bolad + 0.2 ? Math.abs(Math.sin(t * 7)) * 14 : 0,
      by = 1010;
    const [cx, cy] = at('bolad_proud', bx, by - walk, 640, 405, 520);
    const fl = pr(t, tucks, coat, eio),
      inCoat = t > coat;
    const lx = mix(SX, cx, fl),
      ly = mix(SY, cy + 40, fl) - Math.sin(fl * Math.PI) * 260;
    return (
      <g>
        <Paint />
        <Place id="court" v={capZ(v)} d={1}>
          {t > rider - 0.3 && (
            <g>
              <ellipse cx={bx} cy={by + 4} rx={150} ry={22} fill="#5a2a10" opacity={0.25} />
              <Kid t={t} id="bolad_proud" x={bx} y={by - walk} gh={640} mood={t > tucks ? 'happy2' : 'happy'} lx={-0.8} />
              {inCoat && <Peek t={t} x={cx} y={cy + 30} s={0.3} mood="sly" lx={-0.6} />}
            </g>
          )}
        </Place>
        <Sunlit t={t} />
        <Layer v={v}>
          <Rays x={SX} y={SY - 80} n={16} r={700} c="#ffe9a0" o={0.3 * pr(t, mag - 0.3, mag + 0.2) * (1 - pr(t, rider - 0.3, rider + 0.3))} a={t * 8} />
          <Glow x={SX} y={SY - 70} r={300} c="#fff1b8" o={0.5 + 0.4 * pr(t, mag - 0.3, mag + 0.2)} />
          {!inCoat && (
            <Letter
              t={t}
              x={lx}
              y={ly}
              s={mix(S, 0.32, fl)}
              a={fl * 30 * Math.sin(fl * Math.PI)}
              mood={t > tucks ? 'shock' : t > mag - 0.2 ? 'happy2' : t > seal ? 'sly' : 'calm'}
              lx={t > rider ? 0.8 : 0}
              glint={pr(t, seal + 0.3, seal + 0.6, back) * (1 - pr(t, seal + 0.9, seal + 1.3, lin)) + pr(t, mag, mag + 0.3, back) * (1 - pr(t, mag + 0.6, mag + 1.0, lin))}
              shadow={fl < 0.1}
            />
          )}
          {t > sealed - 0.3 && t < seal + 1.2 && <Stamp x={SX} y={SY - 72 * S + 26 + st} s={0.62} />}
          {t > seal && t < seal + 0.8 && <Poof t={t} a={seal} x={SX} y={SY - 30} r={110} n={10} c="#fff4d8" />}
          {t > mag && <Sparks t={t} n={14} x={SX - 160} y={SY - 260} w={320} h={260} c="#fff6c0" r={18} />}
        </Layer>
        <Motes t={t} n={30} c="#fff3c4" o={0.5} />
        {t > bolad - 0.1 && <Point t={t} a={bolad} b={tucks + 0.4} x={proj(v, bx - 90, by - 470)[0]} y={proj(v, bx - 90, by - 470)[1]} dx={-260} dy={-150} s={48}>Bolad</Point>}
      </g>
    );
  }
  // gallops off across the steppe
  const g0 = gal - 0.05;
  const dist = travel(t, [[g0, 1500], [g0 + 1.5, 900]]);
  const rx = kf(t, [[g0, -500], [g0 + 1.6, 760], [LE(3) + 1, 860]], eo);
  const v = fly(t, [[g0, 900, 600, 1.12], [g0 + 1.6, 940, 620, 1.12], [milk, 980, 560, 1.06], [LE(3) + 1, 990, 560, 1.06]]);
  const [hx, hy] = at('bolad_gallop', rx, GROUND, GH, 957, 150);
  return (
    <g>
      <Paint />
      <Rolling id="steppe" x={dist * 0.25} v={v} d={0.4} />
      <Layer v={v}>
        <Dust t={t} x={rx - 140} y={GROUND - 30} k={1.1} />
        <NearRoad x={dist} y={GROUND - 40} t={t} />
        <ellipse cx={rx} cy={GROUND + 4} rx={230} ry={20} fill="#6a4a1a" opacity={0.25} />
        <Rider t={t} x={rx} y={GROUND} gh={GH} peek mood={t > milk ? 'shock' : 'happy2'} letterMood={t > milk ? 'worry' : 'happy2'} />
        <Thought t={t} x={hx + 330} y={hy - 230} r={150} p={pr(t, milk - 0.2, milk + 0.2, back)} tail={[hx + 60, hy - 20]}>
          <MilkPot t={t} s={1.15} />
        </Thought>
      </Layer>
      <Streaks t={t} n={14} v={2600} o={0.35 * (1 - pr(t, g0 + 1, g0 + 2))} y0={200} y1={900} />
    </g>
  );
};

/* ========== 4  For one glorious hour ... extremely late. ========== */
const S4: React.FC<T> = ({t}) => {
  const a = L(4),
    fast = wd(4, 'fastest'),
    asia = wd(4, 'Asia'),
    wheeze = wd(4, 'wheeze'),
    bdoes = wd(4, 'does'),
    no = wd(4, 'No'),
    day = wd(4, 'day'),
    ext = wd(4, 'extremely'),
    late = wd(4, 'late');
  const sp = (x: number) => x;
  const dist = travel(t, [[a - 1, 1300], [wd(4, 'Then') - 0.2, 1300], [bdoes, 700], [day, 300], [LE(4) + 2, 260]]);
  const bob = kf(t, [[wd(4, 'Then'), 1], [day, 0.45]]);
  const RX = 860;
  const [px, py] = chest(RX, GROUND, GH);
  const v = fly(t, [
    [a - 0.7, RX + 120, 640, 1.35],
    [fast - 0.6, RX + 240, 560, 1.3],
    [asia + 0.3, RX + 200, 560, 1.32],
    [wheeze - 0.2, RX + 260, 600, 1.65],
    [bdoes + 0.2, RX + 120, 560, 1.75],
    [no - 0.1, RX + 160, 590, 1.6],
    [no + 1, 980, 540, 1.04],
    [ext - 0.4, 980, 540, 1.02],
    [ext + 0.3, px, py + 20, 2.4],
    [LE(4) + 1, px + 6, py + 20, 2.5],
  ]);
  const sunP = pr(t, no, late + 0.2, sp);
  const sx = mix(-240, 1700, sunP),
    sy = 620 - Math.sin(sunP * Math.PI * 0.82 + 0.25) * 520;
  const bx = RX + 800 - (t - (fast - 1.2)) * 420;
  const [nx, ny] = at('bolad_gallop', RX, GROUND, GH, 1372, 600);
  const [mx, my] = at('bolad_gallop', RX, GROUND, GH, 990, 214);
  return (
    <g>
      <Paint />
      <Rolling id="steppe" x={dist * 0.22} v={v} d={0.4} />
      <rect width={1920} height={1080} fill="url(#fSky)" opacity={pr(t, no + 1, late, lin) * 0.8} />
      <Layer v={v} d={0.45}>
        <Sun t={t} x={sx} y={sy} r={62} c={sunP > 0.7 ? '#ffd27a' : '#fff4b8'} />
      </Layer>
      <Layer v={v}>
        <NearRoad x={dist} y={GROUND - 40} t={t} />
        <Dust t={t} x={RX - 160} y={GROUND - 30} k={bob} />
        <ellipse cx={RX} cy={GROUND + 4} rx={230} ry={20} fill="#6a4a1a" opacity={0.25} />
        <Rider t={t * mix(0.55, 1, bob)} x={RX} y={GROUND} gh={GH} peek bob={bob} mood={t > bdoes ? 'worry' : t > asia ? 'happy' : 'happy2'} lx={0.6} letterMood={t > ext - 0.4 ? 'worry' : t > wheeze ? 'shock' : t > fast ? 'happy2' : 'happy'} ll={t > ext ? 0 : 0.6} />
        <Puff t={t} x={nx + 20} y={ny} dir={1} on={pr(t, wheeze - 0.2, wheeze + 0.2)} s={1.6} />
        <Puff t={t + 0.33} x={nx + 10} y={ny + 10} dir={1} on={pr(t, wheeze - 0.2, wheeze + 0.2)} s={1.2} />
        <Puff t={t} x={mx + 14} y={my} dir={1} on={pr(t, bdoes - 0.3, bdoes)} s={0.7} />
        {t > bdoes && t < no + 1 && [0, 1].map((i) => <path key={i} d={`M${mx - 40 + i * 70} ${my - 70 + ((t * 60 + i * 20) % 40)}q8 12 0 16q-8 -4 0 -16`} fill="#8fdcf5" stroke={INK} strokeWidth={2} />)}
        {t > fast - 1.3 && t < no + 0.5 && (
          <g>
            <Bird t={t} x={bx} y={430 + sn(t, 1.5) * 16} s={1.3} sour={t > fast + 0.3} flip={false} />
            {t > fast + 0.3 && t < asia + 1.2 && (
              <Txt x={bx + 20} y={360} s={44} c={INK}>
                !?
              </Txt>
            )}
          </g>
        )}
      </Layer>
      <Streaks t={t} n={16} v={2800} o={0.32 * (1 - pr(t, wd(4, 'Then'), wheeze))} y0={150} y1={950} />
      {t > ext - 0.1 && (
        <g transform={`translate(1500 220) rotate(${-4 + sn(t, 0.7) * 2}) scale(${pr(t, ext - 0.1, ext + 0.25, back)})`}>
          <rect x={-170} y={-60} width={340} height={120} rx={20} fill="#fffaf0" stroke={INK} strokeWidth={6} />
          <text y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={76} fill={CRIMSON}>
            LATE!
          </text>
        </g>
      )}
    </g>
  );
};

/* ========== 5  But on the horizon ... on a fresh horse. ========== */
const HORSE_GH = 378; // a horse standing at the rail, 330 px tall
const S5: React.FC<T> = ({t}) => {
  const a = L(5),
    hor = wd(5, 'horizon'),
    tents = wd(5, 'tents'),
    row = wd(5, 'row'),
    stn = wd(5, 'station'),
    yam = wd(5, 'yam'),
    bolad = wd(5, 'Bolad'),
    leans = wd(5, 'leans'),
    fresh = wd(5, 'fresh'),
    hand = wd(5, 'hand'),
    horse = wd(5, 'horse');
  const rise = pr(t, a - 0.4, tents + 0.4, eio);
  const v = fly(t, [
    [a - 0.6, 900, 780, 1.4],
    [hor, 920, 720, 1.3],
    [tents + 0.5, 1000, 580, 1.12],
    [stn, 1300, 640, 1.35],
    [yam + 0.3, 1250, 660, 1.4],
    [bolad, 700, 720, 1.3],
    [leans + 0.2, 1000, 700, 1.32],
    [hand + 0.5, 1260, 700, 1.38],
    [LE(5) + 1, 1340, 690, 1.34],
  ]);
  // two riders on the road in front of the station
  const R1 = kf(t, [[bolad - 0.8, -300], [leans, 760], [hand + 0.2, 1100], [LE(5) + 1, 1180]], (x) => x),
    R2 = kf(t, [[bolad, 1000], [leans, 1180], [hand + 0.2, 1400], [LE(5) + 1, 1760]], (x) => x);
  const ride = t > bolad - 0.8;
  const pass = pr(t, fresh - 0.2, hand + 0.1, eio);
  const [h1x, h1y] = at('bolad_reach', R1, 1040, 600, HAND.reach[0], HAND.reach[1]);
  const [c2x, c2y] = chest(R2, 1075, 620);
  const reach = t > leans - 0.1 && t < LE(5) + 0.3;
  return (
    <g>
      <Paint />
      <Place id="station" v={capZ(v)} d={1}>
        {[1200, 1430, 1660].map((x, i) => {
          const k = popIn(t, row + i * 0.28);
          return k <= 0 ? null : (
            <g key={x}>
              <ellipse cx={x} cy={856} rx={130 * k} ry={14} fill="#5a3a10" opacity={0.25} />
              <g transform={`translate(${x} 856) scale(${k}) translate(${-x} -856)`}>
                <Kid t={t} id="horse_fresh" x={x} y={856 - Math.abs(sn(t, 1.1, i * 0.3)) * 6} gh={HORSE_GH * 0.85} flip={i === 1} seed={i} />
              </g>
            </g>
          );
        })}
        {/* the station's sign */}
        <g transform={`translate(1250 370) rotate(${sn(t, 2.6) * 3})`} opacity={popIn(t, yam - 0.1)}>
          <path d="M70 -50H76" stroke="#7a4a22" strokeWidth={8} />
          <path d="M-40 -60V-40M40 -60V-40" stroke="#7a4a22" strokeWidth={5} />
          <rect x={-90} y={-44} width={180} height={88} rx={10} fill="#f6d08a" stroke={INK} strokeWidth={5} />
          <text y={22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill={CRIMSON}>
            YAM
          </text>
        </g>
        {ride && (
          <g>
            <Dust t={t} x={R1 - 150} y={1030} k={0.9} />
            <ellipse cx={R1} cy={1044} rx={220} ry={18} fill="#5a3a10" opacity={0.22} />
            <Rider t={t} pose={reach ? 'bolad_reach' : 'bolad_gallop'} x={R1} y={1040} gh={600} peek={!reach} mood={t > hand ? 'happy' : 'happy2'} lx={0.8} seed={0.3} letterMood="happy2" />
            {t > bolad && (
              <g>
                <Dust t={t} x={R2 - 150} y={1065} k={0.9} seed={3} />
                <ellipse cx={R2} cy={1079} rx={230} ry={18} fill="#5a3a10" opacity={0.22} />
                <Rider t={t + 0.21} x={R2} y={1075} gh={620} peek={t > hand} mood={t > hand ? 'happy2' : 'calm'} lx={-0.4} seed={0.7} letterMood="happy" />
              </g>
            )}
            {reach && t < hand && (
              <Letter t={t} x={mix(h1x + 10, c2x, pass)} y={mix(h1y + 40, c2y + 50, pass) - Math.sin(pass * Math.PI) * 90} s={0.26} a={-70 + pass * 70} mood={pass > 0 ? 'shock' : 'happy2'} lx={0.6} shadow={false} />
            )}
            {t > hand - 0.1 && <Sparks t={t} n={8} x={R2 - 200} y={760} w={420} h={260} c="#fff8c8" r={16} />}
          </g>
        )}
      </Place>
      <Layer v={v} d={1.25}>
        {/* the hill the camera rises over: golden grass, flowers, a soft crest */}
        <defs>
          <linearGradient id="hill5" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f0d872" />
            <stop offset=".25" stopColor="#d2b84a" />
            <stop offset="1" stopColor="#8f9a34" />
          </linearGradient>
        </defs>
        {(() => {
          const Y = (x: number) => 860 + rise * 560 - Math.sin((x + 400) / 2800 * Math.PI) * 150 + Math.sin(x / 210) * 10;
          const d = [...Array(41)].map((_, i) => `${i ? 'L' : 'M'}${-400 + i * 70} ${Y(-400 + i * 70)}`).join('');
          return (
            <g>
              <path d={d + 'V2400H-400Z'} fill="url(#hill5)" />
              <path d={d} stroke="#fff1a8" strokeWidth={8} fill="none" opacity={0.8} />
              {[...Array(46)].map((_, i) => {
                const x = -380 + i * 62 + rnd(i) * 30,
                  y = Y(x) + 10 + rnd(i * 3) * 60,
                  h = 50 + rnd(i * 5) * 60;
                return <path key={i} d={`M${x} ${y}q${-8 + sn(t, 1.7, i * 0.1) * 6} ${-h * 0.6} ${-4 + sn(t, 1.7, i * 0.1) * 12} ${-h}M${x + 10} ${y}q8 ${-h * 0.5} 20 ${-h * 0.8}`} stroke={i % 3 ? '#b49a32' : '#f4e08a'} strokeWidth={6} fill="none" strokeLinecap="round" />;
              })}
              {[...Array(12)].map((_, i) => {
                const x = -300 + i * 230 + rnd(i * 7) * 80;
                return <circle key={'f' + i} cx={x} cy={Y(x) + 70 + rnd(i) * 80} r={9} fill={i % 2 ? '#ffffff' : '#f6a6c0'} stroke="#7a4a22" strokeWidth={2} />;
              })}
            </g>
          );
        })()}
      </Layer>
      {t > fresh - 0.3 && t < hand + 0.5 && <rect width={1920} height={1080} fill="#fff6d8" opacity={0.18 * Math.sin(pr(t, fresh - 0.3, hand + 0.5) * Math.PI)} />}
      <Tag t={t} a={yam + 0.1} b={bolad - 0.2} x={960} y={120} s={44} c="#7a1f2a">
        a relay station
      </Tag>
    </g>
  );
};
/* the map seen from high above, at an angle */
const TILT = (x: number, y: number): [number, number] => [x - 0.28 * y + 160, 0.6 * y + 260];
const Tilted: React.FC<{children: any}> = ({children}) => <g transform="matrix(1 0 -0.28 0.6 160 260)">{children}</g>;
const stF = (i: number) => (i + 0.5) / NSTATION;

/* ========== 6  So every thirty or forty kilometres ... two hundred kilometres a day. ========== */
const S6: React.FC<T> = ({t}) => {
  const a = L(6),
    thirty = wd(6, 'thirty'),
    across = wd(6, 'across'),
    stn = wd(6, 'station'),
    horses = wd(6, 'horses'),
    riders = wd(6, 'riders'),
    I = wd(6, 'I'),
    tog = wd(6, 'Together'),
    two = wd(6, 'two'),
    day = wd(6, 'day');
  const lit = Math.max(pr(t, across - 0.3, stn + 0.2, (x) => x * x * (3 - 2 * x)) * 1.02, (t > thirty - 0.5 ? 23 / NSTATION : 0) * popIn(t, thirty - 0.5));
  const [p0x, p0y] = TILT(...onRoute(stF(20))),
    [p1x, p1y] = TILT(...onRoute(stF(21)));
  const d0 = 0.34,
    d1 = d0 + 200 / 6000,
    run = pr(t, tog, day, lin),
    [lx, ly] = TILT(...onRoute(mix(d0, d1, run)));
  const v =
    t < horses - 0.2
      ? fly(t, [
          [a - 0.6, (p0x + p1x) / 2, (p0y + p1y) / 2 - 4, 8.6],
          [across - 0.2, (p0x + p1x) / 2, (p0y + p1y) / 2 - 2, 8.0],
          [stn + 0.4, 1060, 520, 0.92],
          [horses, 1040, 520, 0.95],
        ])
      : fly(t, [
          [tog - 0.6, 1040, 520, 0.95],
          [tog + 0.5, lx, ly, 2.4],
          [day + 1, lx - 30, ly, 2.6],
        ]);
  const split = t > horses - 0.25 && t < tog - 0.05;
  const sp = pr(t, horses - 0.25, horses + 0.25, eo);
  const vl = fly(t, [[horses - 0.3, 520, 640, 1.45], [tog, 600, 660, 1.4]]),
    vr = fly(t, [[horses - 0.3, 1360, 700, 1.4], [tog, 1300, 690, 1.45]]);
  const streak = pr(t, I - 0.05, wd(6, 'not') + 0.2, eio);
  return (
    <g>
      <Paint />
      {!split ? (
        <g>
          <Layer v={v}>
            <Table />
            <Tilted>
              <ParchMap t={t} lit={t > tog - 0.3 ? 1.1 : lit} labels={t > stn - 0.3}>
                {t > tog - 0.3 && (
                  <path
                    d={(() => {
                      const o: string[] = [];
                      for (let i = 0; i <= 30; i++) {
                        const [x, y] = onRoute(mix(d0, mix(d0, d1, run), i / 30));
                        o.push(`${i ? 'L' : 'M'}${x} ${y}`);
                      }
                      return o.join('');
                    })()}
                    fill="none"
                    stroke="#ffcf3a"
                    strokeWidth={12}
                    strokeLinecap="round"
                    opacity={0.85}
                  />
                )}
              </ParchMap>
            </Tilted>
            {t < across + 0.3 && t > thirty - 0.4 && (
              <g opacity={1 - pr(t, across, across + 0.3)}>
                <path d={`M${p0x} ${p0y - 16}Q${(p0x + p1x) / 2} ${(p0y + p1y) / 2 - 30} ${p1x} ${p1y - 16}`} fill="none" stroke={CRIMSON} strokeWidth={1} strokeLinecap="round" strokeDasharray="2 1.4" />
                <path d={`M${p0x} ${p0y - 12}v-8M${p1x} ${p1y - 12}v-8`} stroke={CRIMSON} strokeWidth={0.8} strokeLinecap="round" />
                <text x={(p0x + p1x) / 2} y={(p0y + p1y) / 2 - 31} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={7} fill={CRIMSON} stroke="#fff6dc" strokeWidth={1.6} paintOrder="stroke">
                  30-40 km
                </text>
              </g>
            )}
            {t > tog - 0.3 && <Letter t={t} x={lx} y={ly + 14} s={0.2} a={-80} mood="happy2" lx={-0.6} shadow={false} />}
          </Layer>
          {t > two - 0.3 && (
            <g transform={`translate(960 140) scale(${pr(t, two - 0.3, two, back)})`}>
              <rect x={-450} y={-62} width={900} height={124} rx={62} fill="#fffaf0" stroke={INK} strokeWidth={6} />
              <text y={28} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={72} fill="#8e1c26">
                {'about ' + fmt(Math.round(200 * pr(t, two - 0.3, wd(6, 'kilometres', 2) + 0.3, eo))) + ' km a day'}
              </text>
            </g>
          )}
          {t > stn - 0.3 && t < horses && (
            <Tag t={t} a={stn - 0.3} b={horses} x={960} y={980} s={44} c="#7a1f2a">
              a station every 30-40 km
            </Tag>
          )}
        </g>
      ) : (
        <g>
          <clipPath id="spl">
            <path d={`M-40 -40H${mix(-40, 1110, sp)}L${mix(-40, 830, sp)} 1120H-40Z`} />
          </clipPath>
          <clipPath id="spr">
            <path d={`M1980 -40H${mix(1980, 1130, sp)}L${mix(1980, 850, sp)} 1120H1980Z`} />
          </clipPath>
          <g clipPath="url(#spl)">
            <Place id="station" v={vl} d={1}>
              <ellipse cx={420} cy={866} rx={170} ry={16} fill="#5a3a10" opacity={0.25} />
              <g transform={`rotate(${sn(t, 1.6) * 1.2} 420 860)`}>
                <Kid t={t} id="horse_tired" x={420} y={860 + Math.abs(sn(t, 1.6)) * 4} gh={452} />
              </g>
              {[0, 1, 2].map((i) => {
                const q = (t * 0.8 + i / 3) % 1;
                return <ellipse key={i} cx={262} cy={740} rx={10 + q * 50} ry={3 + q * 10} fill="none" stroke="#e6f6ff" strokeWidth={3} opacity={1 - q} />;
              })}
            </Place>
          </g>
          <g clipPath="url(#spr)">
            <Place id="station" v={vr} d={1}>
              <ellipse cx={1530} cy={960} rx={220} ry={20} fill="#5a3a10" opacity={0.25} />
              <Kid t={t} id="bolad_tired" x={1530} y={958} gh={580} mood={t > I ? 'happy2' : 'happy'} lx={-0.5} a={sn(t, 3) * 1.2} />
            </Place>
          </g>
          <path d={`M${mix(-40, 1110, sp)} -40L${mix(-40, 830, sp)} 1120`} stroke="#fffaf0" strokeWidth={14} />
          <path d={`M${mix(1980, 1130, sp)} -40L${mix(1980, 850, sp)} 1120`} stroke="#fffaf0" strokeWidth={14} />
          {streak > 0 && streak < 1 && (
            <g>
              {[1, 2, 3, 4].map((j) => (
                <path key={j} d={`M${mix(850, 1130, streak - j * 0.06)} ${mix(1120, -40, streak - j * 0.06)}l-40 160`} stroke="#fff" strokeWidth={10 - j * 2} strokeLinecap="round" opacity={0.8} />
              ))}
              <Letter t={t} x={mix(850, 1130, streak)} y={mix(1120, -40, streak) + 60} s={0.55} a={14} mood="happy2" lx={0.3} ly={-0.6} shadow={false} />
            </g>
          )}
          <Tag t={t} a={horses} x={430} y={110} s={46} c="#1f4f8a">
            horses rest
          </Tag>
          <Tag t={t} a={riders} x={1500} y={110} s={46} c="#7a1f2a">
            riders rest
          </Tag>
        </g>
      )}
    </g>
  );
};

/* ========== 7  But this is a shock ... a very professional relationship. ========== */
const RELAY = 560;
const Relay: React.FC<{t: number; t0: number; t1: number; n: number; v0: View; v1: View; glance?: boolean; id?: string}> = ({t, t0, t1, n, v0, v1, glance, id = 'steppe'}) => {
  // the letter goes from hand to hand: rider i holds it, reaches, the next one takes it
  const q = pr(t, t0, t1, lin) * n,
    k = Math.min(n - 1, Math.floor(q)),
    f = eio(cl((q - k) * 1.6 - 0.3));
  const ride = (t - t0) * 700;
  const X = (i: number) => 300 + i * RELAY + ride;
  const [ax, ay] = at('bolad_reach', X(k), GROUND, GH, HAND.reach[0], HAND.reach[1]),
    [bx, by] = at('bolad_reach', X(k + 1), GROUND, GH, 905, 330);
  const lx = mix(ax, bx, f),
    ly = mix(ay + 30, by + 30, f) - Math.sin(f * Math.PI) * 120;
  const v: View = {cx: lx + 200, cy: mix(v0.cy, v1.cy, 0.5), z: mix(v0.z, v1.z, pr(t, t0, t1))};
  return (
    <g>
      <Rolling id={id} x={ride * 0.3 + lx * 0.25} v={v} d={0.4} />
      <Layer v={v}>
        {/* the road goes along with the camera: it never comes to an end */}
        <g transform={`translate(${v.cx - 960} 0)`}>
          <NearRoad x={lx} y={GROUND - 40} t={t} kind={id} />
        </g>
        {[...Array(n + 1)].map((_, i) => {
          const x = X(i),
            bob = Math.abs(Math.sin((t * 2.4 + i * 0.37) * Math.PI)) * 16;
          return (
            <g key={i} transform={`translate(0 ${-bob})`}>
              <ellipse cx={x} cy={GROUND + 4 + bob} rx={220} ry={18} fill="#5a3a10" opacity={0.22} />
              <Kid t={t} id="bolad_reach" x={x} y={GROUND} gh={GH} mood={i === k ? 'happy2' : i === k + 1 ? 'happy' : 'calm'} lx={glance && Math.abs(x - lx) < 400 ? 0.9 : 0.6} seed={i * 0.31} />
            </g>
          );
        })}
        <Letter t={t} x={lx} y={ly} s={0.24} a={-70 + Math.sin(f * Math.PI) * 40} mood={glance ? 'sly' : 'happy2'} lx={0.6} shadow={false} glint={glance ? Math.abs(sn(t, 0.9)) : 0} />
      </Layer>
      <Streaks t={t} n={10} v={2400} o={0.25} y0={180} y1={900} />
    </g>
  );
};
const S7: React.FC<T> = ({t}) => {
  const a = L(7),
    shock = wd(7, 'shock'),
    thought = wd(7, 'thought'),
    just = wd(7, 'just'),
    passed = wd(7, 'passed'),
    bolad = wd(7, 'Bolad'),
    fam = wd(7, 'family'),
    never = wd(7, 'never'),
    names = wd(7, 'names'),
    they = wd(7, 'They'),
    prof = wd(7, 'professional'),
    rel = wd(7, 'relationship');
  const RX = 860;
  const [px, py] = chest(RX, GROUND, GH);
  if (t < just - 0.05) {
    const v = fly(t, [[a - 0.6, px + 40, py + 20, 2.1], [shock, px + 20, py + 30, 2.4], [thought + 0.4, px + 260, py - 80, 1.7], [just, px + 280, py - 90, 1.75]]);
    const dist = (t - a) * 900;
    return (
      <g>
        <Paint />
        <Rolling id="steppe" x={dist * 0.25} v={v} d={0.4} />
        <Layer v={v}>
          <NearRoad x={dist} y={GROUND - 40} t={t} />
          <Rider t={t} x={RX} y={GROUND} gh={GH} peek mood="calm" lx={0.7} letterMood={t > shock - 0.1 && t < thought ? 'shock' : 'sly'} ll={t > thought ? -0.2 : 0.4} />
          <Thought t={t} x={px + 330} y={py - 230} r={140} p={pr(t, thought - 0.1, thought + 0.3, back)} tail={[px + 50, py - 80]}>
            <g transform={`rotate(-80) translate(0 115)`}>
              <Letter t={t} x={0} y={0} s={0.5} mood="happy2" shadow={false} />
            </g>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${-170 - ((t * 300 + i * 30) % 60)} ${-30 + i * 30}h-50`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            ))}
            <path d="M80 -70l40 -30M90 -40l50 -6" stroke={GOLDC} strokeWidth={7} strokeLinecap="round" />
          </Thought>
        </Layer>
        {t > shock - 0.1 && t < thought && (
          <Pop t={t} a={shock - 0.1} b={thought} x={1450} y={240} s={110} c={GOLDC} r={6}>
            !
          </Pop>
        )}
      </g>
    );
  }
  if (t < bolad - 0.1) {
    return (
      <g>
        <Paint />
        <Relay t={t} t0={just - 0.05} t1={bolad - 0.1} n={4} v0={{cx: 0, cy: 640, z: 1.15}} v1={{cx: 0, cy: 640, z: 1.1}} id="desert" />
        <Pop t={t} a={passed} b={bolad - 0.1} x={960} y={150} s={80} c="#ffffff" edge={CRIMSON}>
          PASSED AROUND
        </Pop>
      </g>
    );
  }
  if (t < they - 0.1) {
    // Bolad, home, at his tent door
    const v = fly(t, [[bolad - 0.1, 620, 640, 1.2], [fam, 560, 660, 1.4], [they, 580, 650, 1.45]]);
    const [bx, by] = at('bolad_home', 540, 900, 560, HAND.home[0], HAND.home[1]);
    return (
      <g>
        <Paint />
        <Place id="station" v={v} d={1}>
          <ellipse cx={540} cy={902} rx={210} ry={22} fill="#5a3a10" opacity={0.28} />
          <Kid t={t} id="bolad_home" x={540} y={900} gh={560} mood="happy" />
          <Bowl t={t} x={bx} y={by + 4} s={0.62} steam={0.35} />
          {/* a little family table: a second steaming bowl and a toy horse */}
          <g transform="translate(820 880)">
            <rect x={-80} y={-20} width={160} height={24} rx={8} fill="#b0662e" stroke={INK} strokeWidth={4} />
            <path d="M-66 4V40M66 4V40" stroke={INK} strokeWidth={8} />
            <Bowl t={t + 1.3} x={-24} y={-22} s={0.45} />
            <Pony t={t} x={46} y={-22} s={0.7} />
          </g>
        </Place>
        <Motes t={t} n={20} c="#fff3c4" o={0.4} />
        <Tag t={t} a={names} b={they - 0.1} x={960} y={110} s={46} c="#7a1f2a">
          names: ???
        </Tag>
      </g>
    );
  }
  if (t < prof - 0.1) {
    return (
      <g>
        <Paint />
        <Relay t={t} t0={they - 0.1} t1={prof - 0.1} n={3} v0={{cx: 0, cy: 600, z: 1.3}} v1={{cx: 0, cy: 600, z: 1.35}} glance />
        <Tag t={t} a={wd(7, 'read')} b={prof - 0.1} x={960} y={110} s={46} c="#7a1f2a">
          still sealed
        </Tag>
      </g>
    );
  }
  // a curt nod between colleagues
  const v = fly(t, [[prof - 0.1, px + 40, py - 60, 2.0], [LE(7) + 1, px + 30, py - 70, 2.15]]);
  const nod = Math.sin(pr(t, rel - 0.1, rel + 0.35, lin) * Math.PI);
  const dist = (t - a) * 900;
  return (
    <g>
      <Paint />
      <Rolling id="steppe" x={dist * 0.25} v={v} d={0.4} />
      <Layer v={v}>
        <NearRoad x={dist} y={GROUND - 40} t={t} />
        <Rider t={t} x={RX} y={GROUND} gh={GH} peek a={nod * -2.5} bob={0.6} mood={nod > 0.2 ? 'sly' : 'calm'} lx={-0.5} letterMood={nod > 0.2 ? 'sly' : 'calm'} ll={-0.9} />
      </Layer>
    </g>
  );
};
/* ========== 8  Each rider carries a paiza ... fits in a saddlebag. ========== */
const S8: React.FC<T> = ({t}) => {
  const a = L(8),
    paiza = wd(8, 'paiza'),
    metal = wd(8, 'metal'),
    show = wd(8, 'Show'),
    horse = wd(8, 'horse'),
    meal = wd(8, 'meal'),
    bed = wd(8, 'bed'),
    most = wd(8, 'most'),
    fits = wd(8, 'fits'),
    bag = wd(8, 'saddlebag');
  const BX = 960,
    BY = 1000,
    G = 720;
  const rise = kf(t, [[a - 0.3, 560], [paiza - 0.1, 0]], back);
  const [hx, hy] = at('bolad_proud', BX, BY + rise, G, HAND.proud[0], HAND.proud[1]);
  const [cx, cy] = at('bolad_proud', BX, BY + rise, G, 405, 520);
  const v = fly(t, [
    [a - 0.6, hx + 120, hy + 60, 1.55],
    [metal + 0.3, hx + 160, hy + 80, 1.5],
    [show + 0.3, 1000, 560, 1.06],
    [bed + 0.5, 1020, 560, 1.08],
    [most + 0.4, hx + 140, hy + 120, 1.5],
    [fits, BX + 200, 650, 1.2],
    [LE(8) + 1, BX + 210, 650, 1.24],
  ]);
  // the paiza travels from the raised hand into the saddlebag
  const slide = pr(t, fits - 0.1, bag + 0.1, eio);
  const SBX = BX + 340,
    SBY = BY - 60;
  const px = mix(hx + 8, SBX, slide),
    py = mix(hy - 10, SBY - 70, slide) - Math.sin(slide * Math.PI) * 140;
  const shine = pr(t, most - 0.2, wd(8, 'powerful'), eo) * (1 - pr(t, fits - 0.3, fits, lin));
  const icons: [number, string, number][] = [
    [horse, 'horse', 1170],
    [meal, 'meal', 1440],
    [bed, 'bed', 1710],
  ];
  return (
    <g>
      <Paint />
      <Place id="station" v={capZ(v)} d={1}>
        <ellipse cx={BX} cy={BY + 6} rx={150} ry={20} fill="#5a3a10" opacity={0.28} />
        <Kid t={t} id="bolad_proud" x={BX} y={BY + rise} gh={G} mood={t > most ? 'happy2' : 'happy'} lx={-0.6} ly={-0.5} />
        <Peek t={t} x={cx} y={cy + 30} s={0.32} mood={t > most ? 'sour' : 'calm'} lx={-0.9} ly={-0.9} />
        {t > fits - 0.6 && (
          <g opacity={popIn(t, fits - 0.6)}>
            <Saddlebag x={SBX} y={SBY} s={0.9} open={pr(t, fits - 0.4, fits, eo) * (1 - pr(t, bag + 0.05, bag + 0.4, back))} />
          </g>
        )}
        {slide < 0.97 && (
          <g>
            <Rays x={px} y={py + 10} n={14} r={1500} c="#fff1a8" o={0.22 * shine} a={t * 10} />
            <Paiza t={t} x={px} y={py + 10} s={0.62 * (1 - slide * 0.35)} a={sn(t, 2.2) * 4 + slide * 30} shine={0.4 + shine} />
          </g>
        )}
        {t > bag && <Sparks t={t} n={6} x={SBX - 80} y={SBY - 120} w={160} h={80} c="#fff3b0" r={12} />}
      </Place>
      {t > show && t < most + 0.2 &&
        icons.map(([w, k, x], i) => {
          const p = popIn(t, w - 0.05) * (1 - pr(t, most - 0.1, most + 0.2, ei));
          return p <= 0 ? null : (
            <g key={k} transform={`translate(${x} ${200 + sn(t, 2.5, i * 0.3) * 8}) scale(${p})`}>
              <circle r={120} fill="#fffaf0" stroke={INK} strokeWidth={6} />
              <circle r={104} fill="none" stroke={GOLDC} strokeWidth={6} />
              {k === 'horse' && <Kid t={t} id="horse_fresh" x={0} y={84} gh={200} />}
              {k === 'meal' && <Bowl t={t} x={0} y={30} s={1.05} />}
              {k === 'bed' && <Bed x={0} y={40} s={1.05} />}
            </g>
          );
        })}
      <Tag t={t} a={paiza + 0.05} b={show} x={960} y={980} s={50} c="#8a5a08">
        paiza: a metal pass
      </Tag>
    </g>
  );
};

/* ========== 9  But who feeds all these horses? ... many benefits. ========== */
const HERDS = [
  {x: 360, y: 900, kind: 'sheep', s: 1.25},
  {x: 1500, y: 930, kind: 'pony', s: 1.15},
  {x: 1180, y: 800, kind: 'sheep', s: 0.8},
];
const herdPos = (h: (typeof HERDS)[number], i: number): [number, number] => [h.x + ((i % 5) - 2) * 62 * h.s + (Math.floor(i / 5) % 2) * 30 * h.s, h.y + Math.floor(i / 5) * 40 * h.s];
const S9: React.FC<T> = ({t}) => {
  const a = L(9),
    herders = wd(9, 'herders'),
    every = wd(9, 'Every'),
    one = wd(9, 'one'),
    ten = wd(9, 'ten'),
    tax = wd(9, 'tax'),
    qub = wd(9, 'qubchur'),
    paid = wd(9, 'paid'),
    because = wd(9, 'because'),
    ben = wd(9, 'benefits');
  if (t < herders - 0.1) {
    // the station's horses, eating everything
    const v = fly(t, [[a - 0.6, 820, 700, 1.5], [herders, 760, 720, 1.55]]);
    return (
      <g>
        <Paint />
        <Place id="station" v={v} d={1}>
          <ellipse cx={420} cy={866} rx={170} ry={16} fill="#5a3a10" opacity={0.25} />
          <Kid t={t} id="horse_tired" x={420} y={860} gh={452} />
          {/* a pile of hay, getting smaller */}
          <g transform={`translate(840 880) scale(${1 - pr(t, a, herders, lin) * 0.6})`}>
            <ellipse cx={0} cy={4} rx={150} ry={16} fill="#5a3a10" opacity={0.25} />
            <path d="M-140 0Q-150 -60 -100 -90Q-60 -130 0 -124Q70 -132 110 -92Q150 -60 140 0Z" fill="#e8c35a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            {[...Array(26)].map((_, i) => {
              const x = -120 + rnd(i) * 240,
                y = -10 - rnd(i * 3) * 100;
              return <path key={i} d={`M${x} ${y}l${-20 + rnd(i * 5) * 40} ${-14 + rnd(i * 7) * 10}`} stroke={i % 2 ? '#c99a2a' : '#fff0a8'} strokeWidth={4} strokeLinecap="round" />;
            })}
            {[...Array(8)].map((_, i) => (
              <path key={'s' + i} d={`M${-150 + i * 40} ${-2}l${-14 + i * 4} ${-30}`} stroke="#c99a2a" strokeWidth={4} strokeLinecap="round" />
            ))}
          </g>
          <Kid t={t} id="horse_fresh" x={1250} y={870 - Math.abs(sn(t, 0.9)) * 8} gh={HORSE_GH} flip />
        </Place>
        <Pop t={t} a={wd(9, 'feeds')} b={herders} x={1300} y={240} s={110} c={GOLDC} r={4}>
          ?
        </Pop>
      </g>
    );
  }
  const close = t > tax - 0.1 && t < paid - 0.1;
  const v = close
    ? fly(t, [[tax - 0.1, 960, 560, 1.06], [paid, 980, 560, 1.1]])
    : fly(t, [
        [herders - 0.1, 960, 620, 1.3],
        [every + 0.3, 900, 640, 1.18],
        [ten + 0.4, 960, 600, 1.08],
        [paid, 960, 600, 1.08],
        [LE(9) + 1, 980, 590, 1.12],
      ]);
  const go = pr(t, ten - 0.2, tax + 0.6, eio),
    back2 = pr(t, because, ben + 0.4, eio);
  const SPOT: [number, number] = [920, 770]; // the far station, on the road
  return (
    <g>
      <Paint />
      <Place id="steppe" v={capZ(v)} d={1}>
        {[
          [220, 860, 1.4],
          [1700, 880, 1.3],
          [1320, 760, 0.8],
        ].map(([x, y, s], i) => (
          <g key={i}>
            <Glow x={x} y={y - 30} r={120} c="#fff1a8" o={back2 * 0.8} />
            <Ger x={x} y={y} s={s} />
          </g>
        ))}
        {/* the far station */}
        <g transform={`translate(${SPOT[0]} ${SPOT[1]}) scale(.5)`}>
          <Ger x={-40} y={0} s={0.9} />
          <Ger x={50} y={6} s={0.9} />
          <path d="M100 0V-120" stroke="#7a4a22" strokeWidth={5} />
          <path d="M100 -120l50 12l-50 12Z" fill={ROYAL} />
        </g>
        {HERDS.map((h, hi) =>
          [...Array(10)].map((_, i) => {
            const [x0, y0] = herdPos(h, i),
              tenth = i === 7,
              p = tenth ? go : 0,
              x = mix(x0, SPOT[0] + (hi - 1) * 50, p),
              y = mix(y0, SPOT[1] + 10, p),
              s = mix(h.s, 0.55, p),
              A = h.kind === 'sheep' ? Sheep : Pony;
            return (
              <g key={hi + '-' + i}>
                {tenth && t > one - 0.2 && go < 0.95 && <ellipse cx={x} cy={y - 10 * s} rx={46 * s} ry={30 * s} fill="none" stroke={GOLDC} strokeWidth={5} opacity={popIn(t, one - 0.2)} />}
                <A t={t} x={x} y={y} s={s} flip={tenth && p > 0 ? x > SPOT[0] : rnd(i + hi * 10) > 0.5} seed={i + hi * 3} go={tenth && p > 0 && p < 1 ? 1 : 0} />
                {t > every && t < ten + 0.6 && hi === 0 && (
                  <g opacity={pr(t, every + i * 0.12, every + i * 0.12 + 0.15) * (1 - pr(t, ten + 0.3, ten + 0.6))}>
                    <circle cx={x0} cy={y0 - 66 * h.s} r={22} fill={i === 7 ? CRIMSON : '#fffaf0'} stroke={INK} strokeWidth={3} />
                    <Txt x={x0} y={y0 - 54 * h.s} s={30} c={i === 7 ? '#fff' : INK}>
                      {String(i + 1)}
                    </Txt>
                  </g>
                )}
              </g>
            );
          }),
        )}
        {/* what the road brings back to the families */}
        {back2 > 0 &&
          [
            [220, 820],
            [1700, 840],
            [1320, 730],
          ].map(([gx, gy], i) => {
            const q = cl(back2 * 1.3 - i * 0.15),
              x = mix(SPOT[0], gx, q),
              y = mix(SPOT[1] - 40, gy - 90, q) - Math.sin(q * Math.PI) * 160;
            return q <= 0 ? null : (
              <g key={i} transform={`translate(${x} ${y})`}>
                {i === 0 && (
                  <g transform="rotate(-70) translate(0 40)">
                    <Letter t={t} x={0} y={0} s={0.55} mood="happy2" shadow={false} />
                  </g>
                )}
                {i === 1 && <Silk t={t} x={0} y={0} s={0.9} tail={0.6} />}
                {i === 2 && <Shield x={0} y={0} s={1.4} />}
              </g>
            );
          })}
      </Place>
      {close && (
        <g transform={`translate(960 560) scale(${pr(t, tax - 0.1, tax + 0.3, back) * (1 - pr(t, paid - 0.4, paid - 0.1, ei))})`}>
          <Ledger t={t} x={0} y={0} s={1.5} ticks={pr(t, tax, paid - 0.5, lin) * 20} />
        </g>
      )}
      <Pop t={t} a={one} b={tax - 0.1} x={960} y={170} s={110} c={GOLDC}>
        1 IN 10
      </Pop>
      <Tag t={t} a={qub} b={paid - 0.1} x={960} y={150} s={54} c="#7a1f2a">
        qubcur (qubchur)
      </Tag>
      {back2 > 0.05 &&
        [
          ['news', 420],
          ['trade', 960],
          ['protection', 1500],
        ].map(([w, x]: any, i) => (
          <Tag key={w} t={t} a={because + 0.2 + i * 0.35} x={x} y={130} s={46} c={['#1f4f8a', '#8e1c26', '#7a4a22'][i]}>
            {w}
          </Tag>
        ))}
    </g>
  );
};

/* ========== 10  But I should be honest ... the other side of this road. ========== */
const S10: React.FC<T> = ({t}) => {
  const a = L(10),
    built = wd(10, 'built'),
    conq = wd(10, 'army'),
    cities = wd(10, 'cities'),
    buk = wd(10, 'Bukhara'),
    killed = wd(10, 'killed'),
    that = wd(10, 'That');
  const v =
    t < that - 0.1
      ? fly(t, [[a - 0.6, 960, 560, 1.03], [killed, 940, 540, 1.16], [that, 935, 540, 1.18]], 0.4)
      : fly(t, [[that - 0.1, 760, 600, 1.42], [LE(10) + 1.5, 1060, 600, 1.45]], 0.4);
  const smoke = pr(t, killed - 0.3, killed + 1.5, lin);
  const inset = pr(t, cities, cities + 0.5, eo) * (1 - pr(t, that - 0.4, that - 0.1, ei));
  return (
    <g>
      <Paint />
      <Place id="city" v={capZ(v)} d={1}>
        <Clouds t={t} y={160} n={5} c="#ffffff" o={0.35} v={18} s={1.4} />
        {[440, 760, 1180, 1500].map((x, i) => (
          <Smoke key={i} t={t} x={x} y={560} p={smoke} seed={i} h={380} />
        ))}
        {/* the army that built the empire, far off on the plain, riding at the walls */}
        {t > conq - 0.3 &&
          [...Array(12)].map((_, i) => {
            const row = i % 3,
              p = pr(t, conq - 0.3 + (i % 4) * 0.12, killed + 0.4, lin),
              o = popIn(t, conq - 0.3 + (i % 4) * 0.12) * (1 - pr(t, killed + 0.2, killed + 1.2, ei));
            return o <= 0 ? null : (
              <g key={i} opacity={o}>
                <Token x={120 + Math.floor(i / 3) * 110 + row * 36 + p * 520} y={745 + row * 40} s={1.9 + row * 0.25} dir={1} t={t} seed={i * 0.13} c="#6a2a1e" />
              </g>
            );
          })}
      </Place>
      <rect width={1920} height={560} fill="#f2f2ee" opacity={0.22 * smoke} />
      <Motes t={t} n={16} c="#fffaf0" o={0.3} vx={4} vy={-4} />
      {inset > 0 && (
        <g transform={`translate(330 230) scale(${inset})`}>
          <rect x={-260} y={-170} width={520} height={340} rx={16} fill="url(#fParch)" stroke="#8a5a2a" strokeWidth={6} />
          <clipPath id="ins10">
            <rect x={-250} y={-160} width={500} height={320} rx={12} />
          </clipPath>
          <g clipPath="url(#ins10)">
            <g transform={`scale(1.1) translate(${-MP(63.5, 38)[0]} ${-MP(63.5, 38)[1]})`}>
              <ParchMap t={t} labels={false} cities />
            </g>
          </g>
        </g>
      )}
    </g>
  );
};
/* ========== 11  Desert. Mountains. Snow ... silk and news share one road. ========== */
const S11: React.FC<T> = ({t}) => {
  const a = L(11),
    mtn = wd(11, 'Mountains'),
    snow = wd(11, 'Snow'),
    change = wd(11, 'change'),
    stop = wd(11, 'stop'),
    under = wd(11, 'Under'),
    china = wd(11, 'China'),
    persia = wd(11, 'Persia'),
    so = wd(11, 'So', 2),
    silk = wd(11, 'silk'),
    news = wd(11, 'news');
  if (t < change - 0.05) {
    const shot = t < mtn - 0.05 ? 0 : t < snow - 0.05 ? 1 : 2;
    const id = ['desert', 'pass', 'pass'][shot],
      s0 = [a - 0.8, mtn - 0.05, snow - 0.05][shot];
    const v = fly(t, [[s0, [900, 1000, 860][shot], 600, 1.2], [s0 + 1.2, [1000, 900, 940][shot], 610, 1.26]], 0.5);
    const r0 = [wd(11, 'Desert') - 0.45, mtn - 0.05, snow - 0.05][shot];
    const rx = mix(-450, 2300, pr(t, r0, r0 + [1.25, 1.0, 1.8][shot], lin));
    return (
      <g>
        <Paint />
        <Place id={id} v={v} d={1}>
          <Dust t={t} x={rx - 140} y={GROUND - 30} k={1} seed={shot} />
          <ellipse cx={rx} cy={GROUND + 4} rx={230} ry={20} fill="#4a3a20" opacity={0.25} />
          <Rider t={t} x={rx} y={GROUND} gh={GH} peek mood={shot === 2 ? 'worry' : 'happy2'} letterMood={shot === 2 ? 'shock' : 'happy2'} seed={shot * 0.3} />
        </Place>
        {shot === 2 && <Snow t={t} n={140} v={1.8} />}
        <Streaks t={t} n={10} v={2600} o={0.3} y0={150} y1={950} />
        <Pop t={t} a={s0 + 0.05} b={s0 + 0.62 + (shot === 2 ? 0.6 : 0)} x={960} y={160} s={110} c={['#ffd23a', '#ffffff', '#dff4ff'][shot]} edge={['#7a3a08', '#1f3f7a', '#1f3f7a'][shot]}>
          {['DESERT', 'MOUNTAINS', 'SNOW'][shot]}
        </Pop>
      </g>
    );
  }
  if (t < under - 0.05) {
    return (
      <g>
        <Paint />
        <Relay t={t} t0={change - 0.05} t1={under - 0.05} n={6} v0={{cx: 0, cy: 640, z: 1.1}} v1={{cx: 0, cy: 640, z: 1.05}} id="pass" />
        <Snow t={t} n={90} v={1.4} o={0.7} />
        <g transform={`translate(960 170) scale(${popIn(t, change)})`}>
          <Spinner t={t} x={0} y={0} s={0.9} v={pr(t, change, stop + 0.4, ei) * 3 + 0.3} />
        </g>
        <Tag t={t} a={change + 0.2} x={960} y={290} s={40} c="#7a1f2a">
          hand-overs
        </Tag>
      </g>
    );
  }
  // the bazaar: silk and news on one road
  const v = fly(t, [[under - 0.05, 700, 640, 1.3], [persia, 980, 600, 1.15], [so, 1100, 640, 1.3], [LE(11) + 1, 1200, 660, 1.4]]);
  const strip = pr(t, under + 0.2, china, eo) * (1 - pr(t, so - 0.3, so, ei));
  return (
    <g>
      <Paint />
      <Place id="bazaar" v={capZ(v)} d={1}>
        <Rays x={1300} y={-100} n={7} r={1500} c="#fff3c8" o={0.12 + 0.04 * sn(t, 3)} a={100 + sn(t, 8) * 2} w={0.6} />
        {t > silk - 1.2 && (() => {
          // one rider down the bazaar: the news in his coat, a bolt of silk tied behind the saddle
          const RX = mix(380, 1560, pr(t, silk - 1.2, LE(11) + 1, lin)),
            RY = 1000,
            G = 520;
          const [sx, sy] = at('bolad_gallop', RX, RY, G, SILK_AT[0], SILK_AT[1]);
          return (
            <g>
              <Dust t={t} x={RX - 140} y={RY - 26} k={0.8} />
              <ellipse cx={RX} cy={RY + 4} rx={190} ry={18} fill="#5a3a10" opacity={0.25} />
              <Rider
                t={t}
                x={RX}
                y={RY}
                gh={G}
                peek
                mood="happy2"
                lx={0.6}
                letterMood={t > news ? 'happy2' : 'sly'}
                ll={t > silk && t < news ? -0.9 : 0.6}
                front={<Silk t={t} x={sx} y={sy} s={0.5} a={-6} tail={1} />}
              />
            </g>
          );
        })()}
      </Place>
      <Motes t={t} n={40} c="#fff3c4" o={0.6} />
      {strip > 0 && (
        <g transform={`translate(960 210) scale(${strip} 1)`}>
          <rect x={-760} y={-110} width={1520} height={220} rx={20} fill="url(#fParch)" stroke="#8a5a2a" strokeWidth={6} />
          <path d="M-560 10Q0 -40 560 10" stroke="#a8242c" strokeWidth={8} strokeDasharray="20 14" fill="none" />
          <Txt x={-620} y={24} s={52} c="#4a2410">
            Persia
          </Txt>
          <Txt x={620} y={24} s={52} c="#4a2410">
            China
          </Txt>
          {[0, 1, 2].map((i) => {
            const q = ((t - under) * 0.22 + i * 0.18) % 1,
              x = mix(480, -480, q);
            return (
              <g key={i} transform={`translate(${x} ${-8 - Math.sin(q * Math.PI) * 26}) scale(-1 1)`}>
                <path d="M-26 0Q-30 -18 -14 -20Q-6 -34 4 -20L20 -22Q30 -30 34 -40L40 -36L34 -16Q30 -4 16 -2H-18Z" fill="#c9853a" stroke="#4a2410" strokeWidth={2.5} />
                <path d="M-16 -2v18M-6 -2v18M8 -2v18M18 -2v18" stroke="#4a2410" strokeWidth={3} />
                <rect x={-16} y={-34} width={20} height={14} rx={4} fill={CRIMSON} stroke="#4a2410" strokeWidth={2} />
              </g>
            );
          })}
          <Txt x={0} y={88} s={40} c="#8a5a2a">
            safer roads under Mongol rule
          </Txt>
        </g>
      )}
    </g>
  );
};

/* ========== 12  So this is how a nomadic empire is run ... a matter of weeks. ========== */
const S12: React.FC<T> = ({t}) => {
  const a = L(12),
    nom = wd(12, 'nomadic'),
    cannot = wd(12, 'cannot'),
    shout = wd(12, 'shouting'),
    yam = wd(12, 'yam'),
    hear = wd(12, 'hear'),
    largest = wd(12, 'largest'),
    matter = wd(12, 'matter'),
    weeks = wd(12, 'weeks');
  const MC: [number, number] = [1110, 400];
  if (t < cannot - 0.1 || t > yam - 0.1) {
    const second = t > yam - 0.1;
    const [lx, ly] = onRoute(0.62);
    const v = !second
      ? fly(t, [[a - 0.6, lx, ly - 30, 4], [a + 0.4, lx, ly - 30, 3.6], [nom + 0.6, MC[0], MC[1] + 30, 0.76], [cannot, MC[0], MC[1] + 30, 0.74]])
      : fly(t, [
          [yam - 0.1, MC[0], MC[1] + 30, 0.74],
          [hear - 0.1, HUNG[0] + 300, HUNG[1] + 60, 1.4],
          [largest - 0.3, KARA[0] - 200, KARA[1] + 60, 1.3],
          [largest + 0.7, MC[0], MC[1] + 30, 0.76],
          [LE(12) + 1, MC[0] + 40, MC[1] + 20, 0.8],
        ]);
    const pulse = pr(t, hear, largest - 0.2, eio);
    const [qx, qy] = onRoute(1 - pulse);
    return (
      <g>
        <Paint />
        <Layer v={v}>
          <Table />
          <ParchMap t={t} lit={1.1} route={1} east>
            {!second && (
              <g transform={`translate(${lx} ${ly}) rotate(-80)`}>
                <Letter t={t} x={0} y={40} s={0.18} mood="happy2" shadow={false} />
              </g>
            )}
            {second && pulse > 0 && pulse < 1 && (
              <g>
                <path
                  d={[...Array(25)].map((_, i) => {
                    const [x, y] = onRoute(mix(1, 1 - pulse, i / 24));
                    return `${i ? 'L' : 'M'}${x} ${y}`;
                  }).join('')}
                  fill="none"
                  stroke="#ffcf3a"
                  strokeWidth={16}
                  strokeLinecap="round"
                  opacity={0.8}
                />
                <circle cx={qx} cy={qy} r={80} fill="#fff6c0" opacity={0.6} />
                <circle cx={qx} cy={qy} r={34} fill="#fffdf0" stroke="#ffb020" strokeWidth={8} />
              </g>
            )}
            {second && t > largest - 0.3 && <Glow x={KARA[0]} y={KARA[1]} r={260 * pr(t, largest - 0.3, largest + 0.3, back)} c="#ffe27a" />}
          </ParchMap>
        </Layer>
        <Pop t={t} a={nom} b={cannot - 0.1} x={960} y={130} s={92} c={GOLDC}>
          NOMADIC EMPIRE
        </Pop>
        <Tag t={t} a={largest} x={960} y={130} s={50} c="#7a1f2a">
          largest land empire in history
        </Tag>
        {t > matter - 0.4 && (
          <g transform={`translate(1660 820) scale(${popIn(t, matter - 0.4)})`}>
            <Calendar x={0} y={0} s={1} n={String(Math.min(4, 1 + Math.floor(pr(t, matter - 0.3, weeks + 0.5, lin) * 4)))} top="WEEK" flip={((pr(t, matter - 0.3, weeks + 0.5, lin) * 4) % 1) * (t < weeks + 0.5 ? 1 : 0)} />
          </g>
        )}
      </g>
    );
  }
  // shouting from the throne does not reach far
  const v = fly(t, [[cannot - 0.1, 960, 640, 1.2], [shout + 0.6, 960, 660, 1.26]]);
  return (
    <g>
      <Paint />
      <Place id="court" v={v} d={1}>
        <Shout t={t} a={wd(12, 'rule')} x={960} y={640} reach={200} />
        <Shout t={t} a={shout - 0.1} x={960} y={640} reach={240} />
        {CUSH.map(([x, y], i) => (
          <Cushion key={i} t={t} x={x} y={y} s={0.8 + (y - 880) / 500} look={cl((960 - x) / 300, -1, 1)} seed={i} up={0} />
        ))}
        {t > shout && CUSH.map(([x, y], i) => (Math.abs(x - 960) > 300 ? <Txt key={i} x={x + 50} y={y - 70 - ((t * 20) % 20)} s={34} c="#4a2410" o={0.8}>z</Txt> : null))}
        <Txt x={960} y={600} s={70} c="#fffaf0" o={pr(t, wd(12, 'rule'), wd(12, 'rule') + 0.2) * (1 - pr(t, shout + 0.4, shout + 0.8))}>
          HEY!
        </Txt>
      </Place>
      <Sunlit t={t} />
      <Tag t={t} a={wd(12, 'half')} x={960} y={130} s={46} c="#7a1f2a">
        half a continent?
      </Tag>
    </g>
  );
};

/* ========== 13  Then, one frosty morning ... Historians still argue about why. ========== */
const S13: React.FC<T> = ({t}) => {
  const a = L(13),
    camp = wd(13, 'camp'),
    prince = wd(13, 'prince'),
    reads = wd(13, 'reads'),
    silence = wd(13, 'silence'),
    soon = wd(13, 'Soon'),
    turned = wd(13, 'turned'),
    east = wd(13, 'east'),
    book = wd(13, 'book'),
    hist = wd(13, 'Historians'),
    argue = wd(13, 'argue');
  if (t < book - 0.1) {
    const v = fly(t, [
      [a - 0.6, 1100, 520, 1.06],
      [camp + 0.4, 900, 600, 1.22],
      [prince - 0.1, 700, 660, 1.5],
      [silence + 0.3, 690, 670, 1.55],
      [soon + 0.3, 960, 540, 1.04],
      [LE(13), 980, 540, 1.06],
    ]);
    const TX = 640,
      TY = 690; // the dark opening of the tall tent
    const R = kf(t, [[camp - 0.4, -300], [prince - 0.3, 220]], eo);
    const [hx, hy] = at('bolad_reach', R, 960, 600, HAND.reach[0], HAND.reach[1]);
    const take = pr(t, prince - 0.1, reads + 0.25, eio),
      pull = pr(t, silence + 0.1, soon - 0.1, eio);
    const swing = pr(t, turned - 0.2, east + 0.4, back);
    return (
      <g>
        <Paint />
        <Place id="camp" v={capZ(v)} d={1}>
          <Sun t={t} x={1780} y={330 - pr(t, a - 1, LE(13), lin) * 60} r={52} />
          <Sparks t={t} n={26} x={0} y={820} w={1920} h={240} c="#ffffff" r={10} />
          {/* new pennants on the poles: they swing round to point east */}
          {[
            [1492, 488],
            [1612, 458],
            [1800, 450],
            [287, 346],
            [412, 300],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${mix(-1, 1, swing)} 1)`}>
              <path d={`M0 0Q40 ${-8 + sn(t, 1, i * 0.3) * 8} 86 ${4 + sn(t, 1.2, i * 0.2) * 6}L70 18L86 32Q40 ${30 + sn(t, 1, i * 0.3) * 6} 0 26Z`} fill={CRIMSON} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            </g>
          ))}
          {t > camp - 0.5 && t < soon && (
            <g>
              <ellipse cx={R} cy={964} rx={210} ry={18} fill="#5a3a10" opacity={0.25} />
              <Kid t={t} id="bolad_reach" x={R} y={960} gh={600} mood="calm" lx={0.9} />
              {take < 1 && <Letter t={t} x={mix(hx + 6, TX - 30, take)} y={mix(hy + 40, TY + 16, take) - Math.sin(take * Math.PI) * 80} s={0.26} a={-70 + take * 20} mood="calm" lx={0.8} shadow={false} />}
            </g>
          )}
          {t > prince - 0.6 && t < soon && (
            <g>
              <path d={`M${TX - 36} ${TY + 6}L${TX} ${TY - 90}L${TX + 36} ${TY + 6}Z`} fill="#3a2418" opacity={0.85} />
              <clipPath id="flap13">
                <rect x={TX - 400} y={TY - 200} width={400 + 30} height={400} />
              </clipPath>
              <g clipPath="url(#flap13)">
                <Hand x={TX + 70 - pr(t, prince - 0.6, prince - 0.1, eo) * 80 + pull * 140} y={TY - 10} s={0.6} a={180} grip={take} />
                {take >= 1 && pull < 1 && (
                  <g transform={`translate(${TX - 30 + pull * 140} ${TY + 16}) rotate(-50)`}>
                    <Letter t={t} x={0} y={0} s={0.26} crack={pr(t, silence - 0.4, silence, back)} mood="calm" shut={1} shadow={false} />
                  </g>
                )}
              </g>
            </g>
          )}
        </Place>
        <Motes t={t} n={30} c="#ffffff" o={0.55} vx={6} vy={-6} />
        {t > turned - 0.3 && (
          <g transform={`translate(960 160) scale(${pr(t, turned - 0.3, turned, back) * (1 - pr(t, book - 0.4, book - 0.1, ei))})`}>
            <rect x={-420} y={-90} width={840} height={180} rx={18} fill="url(#fParch)" stroke="#8a5a2a" strokeWidth={6} />
            {[0, 1, 2, 3].map((i) => (
              <Token key={i} x={-220 + i * 70 + pr(t, turned, east + 1, eo) * 330} y={10 + (i % 2) * 14} s={1.8} dir={t > turned ? 1 : -1} t={t} seed={i * 0.2} />
            ))}
            <path d="M260 -40h90l-20 -18M350 -40l-20 18" stroke="#a8242c" strokeWidth={8} fill="none" strokeLinecap="round" opacity={pr(t, turned, turned + 0.3)} />
            <Txt x={-300} y={-36} s={40} c="#4a2410">
              Hungary
            </Txt>
            <Txt x={330} y={66} s={40} c="#4a2410">
              home
            </Txt>
          </g>
        )}
      </g>
    );
  }
  // the reason: family politics, and historians still argue
  const v = fly(t, [[book - 0.1, 960, 700, 1.3], [hist, 960, 680, 1.25], [LE(13) + 1, 960, 660, 1.2]]);
  return (
    <g>
      <Paint />
      <Place id="court" v={v} d={1}>
        <Glow x={960} y={700} r={200} c="#fff1b8" o={0.6} />
        {CUSH.map(([x, y], i) => (
          <Cushion key={i} t={t} x={x} y={y} s={0.8 + (y - 880) / 500} look={sn(t, 1.4, i * 0.37)} seed={i} up={t > wd(13, 'politics') && i % 3 === 0 ? Math.abs(Math.sin((t + i) * 6)) * 12 : 0} />
        ))}
        <Txt x={960} y={720} s={120} c={CRIMSON} o={pr(t, wd(13, 'next'), wd(13, 'Khan'))}>
          ?
        </Txt>
      </Place>
      <Sunlit t={t} />
      <Tag t={t} a={wd(13, 'family')} b={hist - 0.1} x={960} y={130} s={50} c="#7a1f2a">
        who will be the next Khan?
      </Tag>
      {t > hist - 0.2 && (
        <g transform={`scale(${popIn(t, hist - 0.2)})`} style={{transformOrigin: '960px 360px'}}>
          <Scales t={t} x={960} y={300} s={1} tip={Math.sin((t - hist) * 2.6)} />
        </g>
      )}
    </g>
  );
};

/* ========== 14  I do not argue ... everybody else's. ========== */
const S14: React.FC<T> = ({t}) => {
  const a = L(14),
    legs = wd(14, 'legs'),
    crossed = wd(14, 'crossed'),
    world = wd(14, 'world'),
    need = wd(14, 'need'),
    every = wd(14, 'everybody'),
    end = LE(14);
  const SX = 960,
    SY = 690,
    S = 0.62;
  const v = fly(t, [
    [a - 0.6, SX, SY - 72 * S, 20],
    [a + 0.4, SX, SY - 72 * S, 18],
    [legs, SX, SY - 120, 2.0],
    [crossed, SX, 520, 1.5],
    [need, SX, 505, 1.42],
    [every - 0.3, SX, 500, 1.5],
    [every + 0.8, SX, 490, 1.55],
    [end + 1.2, SX, 495, 1.52],
    [end + 2.4, 1180, 540, 1.06],
    [end + 7, 1180, 545, 1.07],
  ]);
  const mapIn = pr(t, legs + 0.2, crossed + 0.3, eio);
  const fill = pr(t, every - 0.3, end + 1.2, eo);
  const recap = end + 2.0;
  const rows = ['Yam: relay stations, fresh horses', 'Paiza: a pass for horse, meal, bed', 'Qubchur: herders gave 1 in 10', 'Fast news ran a nomadic empire', 'Built by conquest, at a terrible cost'];
  return (
    <g>
      <Paint />
      <Place id="court" v={capZ(v)} d={1}>
        {mapIn > 0 && (
          <g>
            <clipPath id="m14">
              <rect x={560} y={330} width={800} height={300 * mapIn} />
            </clipPath>
            <g clipPath="url(#m14)">
              <g transform="translate(600 360) scale(0.3)">
                <ParchMap t={t} labels={false} route={pr(t, crossed - 0.2, world + 0.4, eio)} lit={fill * 1.1}>
                  {fill > 0 &&
                    [...Array(260)].map((_, i) => {
                      const [x, y] = onRoute(rnd(i * 1.3));
                      const q = cl((fill - rnd(i * 2.1) * 0.8) * 5);
                      return q <= 0 ? null : <circle key={i} cx={x + (rnd(i * 3) - 0.5) * 340} cy={y + (rnd(i * 5) - 0.5) * 420} r={26 * q * (0.7 + 0.5 * Math.abs(sn(t, 1.3, rnd(i))))} fill="#ffd24a" stroke="#fff6c8" strokeWidth={6} opacity={0.9} />;
                    })}
                </ParchMap>
              </g>
            </g>
            <rect x={545} y={318} width={830} height={22} rx={11} fill="url(#fGold)" stroke={INK} strokeWidth={4} />
            <rect x={545} y={318 + 300 * mapIn} width={830} height={26} rx={13} fill="#e9cf98" stroke={INK} strokeWidth={4} />
          </g>
        )}
      </Place>
      <Sunlit t={t} />
      <Layer v={v}>
        <Glow x={SX} y={SY - 70} r={260} c="#fff1b8" o={0.5 + 0.4 * fill} />
        <Letter t={t} x={SX} y={SY} s={S} a={-4 + sn(t, 4) * 1.5} crack={1} dust={1} mood={t > every + 0.5 ? 'happy' : t > crossed ? 'happy2' : 'calm'} lx={t > legs && t < crossed ? 0 : -0.2} ly={t > wd(14, 'no') - 0.2 && t < crossed ? 1 : -0.3} />
      </Layer>
      <Motes t={t} n={36} c="#fff3c4" o={0.55} />
      {t > recap && (
        <g opacity={pr(t, recap, recap + 0.6, eo)} transform={`translate(${(1 - pr(t, recap, recap + 0.6, eo)) * 60} 0)`}>
          <rect x={900} y={120} width={960} height={840} rx={30} fill="url(#fParch)" stroke="#8a5a2a" strokeWidth={8} />
          <rect x={900} y={120} width={960} height={130} rx={30} fill={CRIMSON} />
          <rect x={900} y={210} width={960} height={40} fill={CRIMSON} />
          <text x={1380} y={210} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill="#fff3d6">
            REMEMBER
          </text>
          {rows.map((r, i) => {
            const q = pr(t, recap + 0.5 + i * 0.45, recap + 0.9 + i * 0.45, eo);
            return (
              <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
                <circle cx={965} cy={330 + i * 135} r={28} fill={GOLDC} stroke={INK} strokeWidth={3} />
                <text x={965} y={344 + i * 135} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={INK}>
                  {i + 1}
                </text>
                <text x={1015} y={344 + i * 135} fontFamily={fontFamily} fontWeight={800} fontSize={37} fill="#3a1a10">
                  {r}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, from: ['#f4e2b8', 430, 330]},
  {C: S3, from: ['#ffd23a', 960, 600]},
  {C: S4, k: 'dis'},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#ffd24a', 960, 540]},
  {C: S7, k: 'zoom'},
  {C: S8, from: ['#f3c13a', 960, 420]},
  {C: S9, k: 'dis'},
  {C: S10, k: 'dis'},
  {C: S11, k: 'cut'},
  {C: S12, from: ['#f4e2b8', 960, 540]},
  {C: S13, k: 'dis'},
  {C: S14, from: ['#ffd23a', 960, 600]},
];
