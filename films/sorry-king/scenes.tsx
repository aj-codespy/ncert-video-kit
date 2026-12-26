// "The King Who Won and Said Sorry".  One scene per line of script.txt.
// A dark film: torchlight and night for the war, colour returning only in the second half, ending in sunrise.
import React from 'react';
import {fontFamily, Glow, L, LE, Layer, Lit, Motes, Place, Rays, Shimmer, Clouds, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, mapXY, type Scene, type View} from '@kit';
import {
  Bodhi, Capital, Chip, Chisel, Diya, Drain, Drum, Elephant, Embers, EmpireMap, Flag, Flame, Grade, KALINGA, Lens, Marks, Ox, Paint, PalmLeaf, Person, Pillar, SITES, Soldier, Souls, Sword, Tint, Title, Torch, Tree, WallShadow, Wheel, at, lin, popIn, smooth, type Pose,
} from './cast';

type T = {t: number};

/** a person who changes pose on spoken words, with a short dissolve between poses */
const Acting: React.FC<{t: number; poses: [number, Pose][]; x: number | ((p: Pose) => number); y: number; h: number; flip?: boolean; dark?: number; rim?: number; rimc?: string; seed?: number; tint?: string; shadow?: number; o?: number}> = ({t, poses, x, y, h, ...rest}) => {
  let k = 0;
  poses.forEach(([a], i) => {
    if (t >= a) k = i;
  });
  const [a, cur] = poses[k],
    q = k > 0 ? pr(t, a, a + 0.22, lin) : 1,
    prev = k > 0 ? poses[k - 1][1] : null,
    X = (p: Pose) => (typeof x === 'function' ? x(p) : x);
  return (
    <g>
      {prev && q < 1 && <Person t={t} id={prev} x={X(prev)} y={y} h={h} {...rest} o={(rest.o ?? 1) * (1 - q)} />}
      <Person t={t} id={cur} x={X(cur)} y={y} h={h} {...rest} o={(rest.o ?? 1) * q} />
    </g>
  );
};
/** a round window that opens onto another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffb45a'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 6} opacity={0.8} />
    </g>
  );
/** a flash of white light that fades */
const Flash: React.FC<{t: number; a: number; d?: number; c?: string}> = ({t, a, d = 0.9, c = '#fff6e6'}) =>
  t < a - 0.05 || t > a + d ? null : <rect width={1920} height={1080} fill={c} opacity={t < a ? (t - a + 0.05) * 20 : (1 - (t - a) / d) ** 2} />;

/* the low ridge the king stands on in the camp, black against the fires */
const Ridge: React.FC<{y: number; c?: string}> = ({y, c = '#0e060a'}) => (
  <path d={`M-200 ${y + 260}L-200 ${y + 120}Q300 ${y + 60} 700 ${y + 10}Q960 ${y - 14} 1220 ${y + 10}Q1620 ${y + 60} 2120 ${y + 120}V${y + 260}Z`} fill={c} stroke="#ff8a3a" strokeOpacity={0.35} strokeWidth={4} />
);

/* 0  He won. That is the strange part. ... So why did he have his regret carved into stone? */
const S0: React.FC<T> = ({t}) => {
  const won = wd(0, 'won'),
    hush = wd(0, 'strange'),
    most = wd(0, 'most'),
    war = wd(0, 'war'),
    so = wd(0, 'So'),
    carved = wd(0, 'carved'),
    stone = wd(0, 'stone');
  const v = knock(fly(t, [[0, 960, 640, 1.12], [won, 960, 600, 1.16], [hush, 970, 560, 1.22], [most, 975, 520, 1.45], [war, 985, 470, 2.0], [so + 0.1, 985, 452, 2.2]]), t, won, 9);
  const quiet = pr(t, hush, hush + 1.1),
    cheer = 1 - quiet,
    face = at('victory', 960, 905, 560, 590, 300);
  const rock = t > so - 0.05;
  const rv = fly(t, [[so - 0.1, 480, 620, 1.25], [carved, 520, 560, 1.5], [stone + 0.4, 560, 540, 1.6]]);
  const per = 0.36,
    hits = Math.floor(cl((t - carved) / per, 0, 4)),
    ph = ((t - carved) / per + 10) % 1,
    strike = t > carved - 0.3 && t < carved + per * 4 ? (ph < 0.15 ? 1 - ph / 0.15 : ph > 0.7 ? (ph - 0.7) / 0.3 : 0) : 0,
    tip = at('carver', 300, 1010, 700, 740, 255);
  return (
    <g>
      <Paint />
      {!rock && (
        <g>
          <Place id="camp" v={v} d={0.35} />
          <Tint c="#2a1440" o={0.35 + quiet * 0.25} />
          <Layer v={v} d={0.55}>
            {[...Array(9)].map((_, i) => (
              <Soldier key={i} t={t} x={120 + i * 220 + rnd(i) * 60} y={840} s={0.55} seed={i + 40} torch={i % 3 === 1} cheer={cheer * 0.7} c="#1a0c14" />
            ))}
          </Layer>
          <Layer v={v}>
            <Glow x={face[0] - 60} y={face[1] + 40} r={520} c="#ff9a4a" o={0.22 + 0.04 * sn(t, 0.31)} />
            <Person t={t} id="victory" x={960} y={905} h={560} rim={0.55 - quiet * 0.25} dark={0.1 + quiet * 0.12} seed={1} />
          </Layer>
          <Layer v={v} d={1.15}>
            {[...Array(13)].map((_, i) => (
              <Soldier key={i} t={t} x={-80 + i * 170 + rnd(i * 3) * 50} y={1150 + rnd(i) * 40} s={1.3} seed={i} torch={i % 4 === 2} cheer={cheer} />
            ))}
            {[150, 1770].map((x, i) => (
              <Torch key={x} t={t} x={x} y={1150} h={480} seed={i * 3} glow={1 - quiet * 0.55} on={1 - quiet * 0.35} />
            ))}
          </Layer>
          {/* the silence: the roar drains away, and ash replaces the sparks */}
          <Embers t={t} n={46} o={0.85 * (1 - quiet * 0.6)} vy={70 - quiet * 50} />
          {t > war - 0.8 && <Embers t={t} n={30} c="#bdb4c4" o={0.5 * pr(t, war - 0.8, war + 0.6)} vy={-30} seed={7} />}
          <Drain p={quiet * 0.35} />
          <Grade id="s0" night={0.75 + quiet * 0.2} cx={(face[0] - v.cx) / 1920 + 0.5} />
        </g>
      )}
      {rock && (
        <g opacity={pr(t, so - 0.05, so + 0.35)}>
          <Place id="rockdawn" v={rv} d={0.6} />
          <Tint c="#1a1030" o={0.72} />
          <Layer v={rv}>
            <Glow x={330} y={600} r={620 + 14 * sn(t, 0.3)} c="#ff9a4a" o={0.55} />
            <Diya t={t} x={250} y={1000} s={1.1} />
            <Marks x={548} y={442} cols={6} rows={3} s={34} n={hits * 1.5 + cl((t - carved) / per - hits) * 0.9} c="#2a1810" lit="#ffcf9a" seed={2} />
            <Person t={t} id="carver" x={300} y={1010} h={700} a={strike * 1.6} rim={0.5} dark={0.28} tint="#1a0e14" seed={5} />
            {[0, 1, 2, 3].map((i) => (
              <Chip key={i} t={t} a={carved + i * per} x={tip[0] + 4} y={tip[1] + 4} s={0.8} seed={i} />
            ))}
          </Layer>
          <Grade id="s0b" night={0.9} cx={0.35} />
        </g>
      )}
    </g>
  );
};

/* 1  His name was Ashoka. ... On the east coast, one land had not bowed. Kalinga. */
const MS = 1.25,
  MX = 960 - 420 * MS,
  MY = 600 - 362 * MS;
const onMap = (lon: number, lat: number): [number, number] => {
  const [x, y] = mapXY(lon, lat);
  return [MX + x * MS, MY + y * MS];
};
const Table: React.FC<{t: number; v: View; id: string; spread: number; kal?: number; dawn?: number; label?: number; children?: any}> = ({t, v, id, spread, kal, dawn = 0, label, children}) => (
  <g>
    <rect width={1920} height={1080} fill={mixc('#1a0c08', '#3a2416', dawn)} />
    <Layer v={v}>
      {[...Array(9)].map((_, i) => (
        <rect key={i} x={-400} y={-300 + i * 230} width={2800} height={226} fill={i % 2 ? '#2a1610' : '#24120c'} stroke="#0a0402" strokeWidth={4} />
      ))}
      <path d="M380 40Q960 10 1560 50Q1600 560 1540 1060Q960 1090 360 1050Q330 560 380 40Z" fill="#100604" opacity={0.6} transform="translate(18 24)" />
      <path d="M380 40Q960 10 1560 50Q1600 560 1540 1060Q960 1090 360 1050Q330 560 380 40Z" fill="url(#pParch)" stroke="#3a1a08" strokeWidth={6} />
      <g transform={`translate(${MX} ${MY}) scale(${MS})`}>
        <EmpireMap t={t} id={id} spread={spread} kal={kal} dawn={dawn} label={label} />
      </g>
      {children}
    </Layer>
  </g>
);
const S1: React.FC<T> = ({t}) => {
  const name = wd(1, 'Ashoka'),
    ago = wd(1, 'years'),
    ruled = wd(1, 'ruled'),
    almost = wd(1, 'Almost', 2),
    east = wd(1, 'east'),
    bowed = wd(1, 'bowed'),
    kal = wd(1, 'Kalinga');
  const [kx, ky] = onMap(85.8, 19.8);
  const v = fly(t, [[L(1) - 0.4, 900, 600, 0.95], [name, 940, 560, 1.0], [ruled, 960, 560, 1.02], [almost - 0.3, 960, 560, 1.06], [east, kx - 60, ky - 40, 1.9], [bowed, kx, ky, 2.6]]);
  const spread = pr(t, ruled - 0.2, almost - 0.2, (x) => smooth(x)),
    kp = pr(t, almost, almost + 0.6) * (0.85 + 0.15 * sn(t, 0.7)),
    [ix, iy] = proj(v, kx, ky),
    ip = pr(t, bowed - 0.25, bowed + 0.55, ei);
  const kv = fly(t, [[bowed, 760, 560, 1.4], [kal, 980, 560, 1.18], [LE(1) + 0.8, 1080, 560, 1.12]]);
  return (
    <g>
      <Paint />
      {ip < 1 && (
        <g>
          <Table t={t} v={v} id="m1" spread={spread} kal={kp} label={pr(t, ruled + 0.8, ruled + 1.4)}>
            {t > east - 0.2 && (
              <g transform={`translate(${kx + 40} ${ky - 40}) scale(${popIn(t, east - 0.2) * 0.7})`}>
                <path d={`M60 -60L8 -8`} stroke="#ffb04a" strokeWidth={8} strokeLinecap="round" />
                <path d="M2 -2L26 -10L10 -26Z" fill="#ffb04a" stroke="#5a1a08" strokeWidth={3} />
                <Flame t={t} x={66} y={-62} s={30} />
              </g>
            )}
          </Table>
          {/* torches at the edges of the table */}
          <Torch t={t} x={110} y={1180} h={560} seed={2} />
          <Torch t={t} x={1810} y={1180} h={560} seed={5} />
          <Embers t={t} n={18} o={0.6} seed={3} />
          <Title t={t} a={name - 0.1} b={east - 0.6} x={960} y={150} s={118} c="#ffe2a8">
            ASHOKA
          </Title>
          <Title t={t} a={ago - 0.3} b={east - 0.6} x={960} y={222} s={40} sp={0.06} c="#f6dfb0">
            ruled about 268 to 232 BCE
          </Title>
          <Grade id="s1" night={0.85} warm={0.3} />
          <Title t={t} a={ruled + 0.8} b={bowed - 0.3} x={330} y={1010} s={30} sp={0.04} c="#ffe6c0">
            about 250 BCE, simplified
          </Title>
        </g>
      )}
      <Iris id="i1" x={ix} y={iy} p={ip} c="#ffb45a">
        <Place id="kalinga" v={kv} d={0.6} />
        <Layer v={kv} d={0.6}>
          <Shimmer t={t} y0={880} y1={1100} x0={600} x1={2000} n={60} c="#ffe0a0" o={0.6} />
          {[[1215, 535], [1735, 470], [1830, 570], [1640, 720], [1170, 720]].map(([x, y], i) => (
            <Glow key={i} x={x} y={y} r={40 + 8 * sn(t, 1.3, i * 0.2)} c="#ffc46a" o={0.7} />
          ))}
        </Layer>
        <Motes t={t} n={20} c="#ffe2b0" o={0.4} r={3} />
        <Grade id="s1b" night={0.5} warm={0.4} />
        <Title t={t} a={kal - 0.05} x={960} y={190} s={120} c="#fff0d0">
          KALINGA
        </Title>
        <Title t={t} a={kal + 0.4} x={960} y={258} s={38} sp={0.06} c="#ffe6c0">
          today's Odisha
        </Title>
      </Iris>
    </g>
  );
};

/* 2  So he marched. Drums. Elephants. Torches, as far as you could see. The war was ferocious. And Ashoka got exactly what he wanted. */
const S2: React.FC<T> = ({t}) => {
  const marched = wd(2, 'marched'),
    drums = wd(2, 'Drums'),
    eleph = wd(2, 'Elephants'),
    torches = wd(2, 'Torches'),
    war = wd(2, 'war'),
    fer = wd(2, 'ferocious'),
    ash = wd(2, 'Ashoka'),
    wanted = wd(2, 'wanted');
  const beat = (a: number) => {
    const d = t - a;
    if (d < 0) return 0;
    const k = d % 0.42;
    return k < 0.3 ? k / 0.3 : 1;
  };
  const march = (t - L(2)) * 1;
  // shot 1: the king sends the army; shot 2: torches in the lens; shot 3: the flash; shot 4: the hollow victory
  const s2 = t > torches - 0.15,
    s4 = t > ash - 0.35;
  let v = fly(t, [[L(2) - 0.4, 820, 560, 1.12], [marched, 760, 580, 1.22], [drums, 900, 600, 1.16], [eleph, 1000, 600, 1.05], [torches, 1060, 600, 1.08]]);
  if (s2) v = fly(t, [[torches - 0.15, 960, 760, 1.3], [war, 1000, 700, 1.16], [fer + 0.6, 1000, 640, 1.08]]);
  v = knock(knock(v, t, drums, 10), t, fer, 22, 0.8);
  if (s4) v = fly(t, [[ash - 0.35, 960, 640, 1.0], [wanted, 965, 560, 1.22], [LE(2) + 0.8, 970, 520, 1.3]]);
  const red = pr(t, fer - 0.05, fer + 0.4);
  return (
    <g>
      <Paint />
      <Place id="camp" v={v} d={0.3} />
      <Tint c="#2a1440" o={0.3} />
      {!s4 && (
        <g>
          {/* the far army: torches as far as you could see */}
          <Layer v={v} d={0.45}>
            {[...Array(70)].map((_, i) => {
              const x = ((rnd(i) * 2600 + march * (40 + rnd(i * 3) * 30)) % 2600) - 340,
                y = 600 + rnd(i * 7) * 120;
              return <Flame key={i} t={t} x={x} y={y} s={10 + rnd(i * 5) * 10} seed={i} o={s2 ? 1 : 0.7} />;
            })}
          </Layer>
          {/* elephants and soldiers marching left to right */}
          <Layer v={v} d={0.7}>
            {t > eleph - 1.4 &&
              [0, 1, 2].map((i) => {
                const x = -500 + (t - (eleph - 1.4)) * 210 + i * 640;
                return <Elephant key={i} t={t} x={x} y={900} s={0.82} ph={(t - eleph) * 0.7 + i * 0.3} seed={i} />;
              })}
            {[...Array(16)].map((_, i) => {
              const x = ((i * 170 + march * 120) % 2720) - 400;
              return <Soldier key={i} t={t} x={x} y={960} s={0.85} seed={i + 10} walk={march * 1.4 + i * 0.37} torch={i % 3 === 0} />;
            })}
          </Layer>
          {!s2 && (
            <Layer v={v}>
              <Person t={t} id="command" x={470} y={1050} h={640} rim={0.6} dark={0.12} seed={2} />
              {t > drums - 0.4 &&
                [0, 1].map((i) => <Drum key={i} x={1420 + i * 300} y={1090} s={1.1 - i * 0.15} hit={beat(drums + i * 0.21)} />)}
            </Layer>
          )}
          {s2 && (
            <Layer v={v} d={1.5}>
              {/* torches pass right through the lens */}
              {[...Array(6)].map((_, i) => {
                const x = 2200 - ((t - torches) * 700 + i * 420) % 2800;
                return (
                  <g key={i} transform={`rotate(${(rnd(i * 7) - 0.5) * 22} ${x} 1300)`}>
                    <Torch t={t} x={x} y={1300 + rnd(i) * 80} h={440 + rnd(i * 3) * 120} seed={i + 60} glow={1.8} />
                  </g>
                );
              })}
            </Layer>
          )}
          <Embers t={t} n={40} o={0.8} vy={110} seed={2} />
        </g>
      )}
      {s4 && (
        <g>
          <Layer v={v} d={0.6}>
            {[...Array(14)].map((_, i) => (
              <Soldier key={i} t={t} x={60 + i * 140} y={880} s={0.6} seed={i + 90} c="#14080e" />
            ))}
          </Layer>
          <Layer v={v}>
            <Ridge y={890} />
            <Person t={t} id="victory" x={960} y={894} h={560} rim={0.7} dark={0.18} seed={3} />
          </Layer>
          <Embers t={t} n={24} o={0.5} vy={30} c="#ffb070" />
          <Embers t={t} n={24} c="#b8aebc" o={0.45} vy={-24} seed={5} />
          <Drain p={0.35 * pr(t, wanted - 0.4, wanted + 0.8)} />
        </g>
      )}
      {/* the war itself is never shown: a white flash, then the sky turns to blood and smoke */}
      <Tint c="#c01a10" o={red * (s4 ? 0.45 : 0.55)} mode="multiply" />
      {t > fer - 0.1 && !s4 && (
        <g opacity={red}>
          {[...Array(9)].map((_, i) => (
            <Glow key={i} x={(rnd(i) * 2200 + (t - fer) * 90 * (1 + rnd(i * 2))) % 2200 - 140} y={200 + rnd(i * 3) * 500 - (t - fer) * 30} r={260 + rnd(i * 5) * 200} c="#1a0c10" o={0.7} />
          ))}
        </g>
      )}
      <Flash t={t} a={fer} d={1.1} />
      <Grade id="s2" night={0.8} warm={0.25} />
    </g>
  );
};

/* 3  Then he saw what it had cost. By his own count, a hundred thousand people killed, and even more carried away from their homes. */
const TORCHES = [380, 700, 1020, 1340, 1660, 1980, 2300];
const S3: React.FC<T> = ({t}) => {
  const saw = wd(3, 'saw'),
    count = wd(3, 'count'),
    hund = wd(3, 'hundred'),
    killed = wd(3, 'killed'),
    more = wd(3, 'more'),
    away = wd(3, 'carried');
  const wide = t > hund - 0.3;
  const kx = wide ? 1460 : 240 + (t - L(3) + 0.4) * 150; // he walks slowly to the right
  const v = wide
    ? fly(t, [[hund - 0.3, 1300, 700, 1.4], [killed + 0.4, 1160, 600, 1.08], [LE(3) + 0.8, 1100, 560, 1.02]])
    : fly(t, [[L(3) - 0.4, kx + 140, 700, 1.5], [saw, kx + 180, 690, 1.45], [count, kx + 200, 680, 1.35], [hund - 0.3, kx + 220, 680, 1.32]]);
  const passed = (x: number) => L(3) - 0.4 + (x - 240 + 30) / 150;
  const H = wide ? 360 : 460,
    GY = wide ? 900 : 950;
  return (
    <g>
      <Paint />
      <Place id="afterwar" v={v} d={wide ? 0.5 : 0.6} />
      <Tint c="#2a1838" o={0.42} />
      <Drain p={0.68} />
      <Layer v={v}>
        {!wide &&
          TORCHES.map((x, i) => {
            const out = passed(x);
            return <Torch key={x} t={t} x={x} y={GY - 40 - (i % 2) * 30} h={300} seed={i} on={1 - pr(t, out, out + 0.5)} out={out} />;
          })}
        {wide && (
          <g>
            <Souls t={t} a={hund - 0.2} n={320} x0={-300} x1={2300} y0={620} y1={1080} span={4.5} seed={1} />
            <Souls t={t} a={killed} n={220} x0={-300} x1={2300} y0={640} y1={1100} span={3.5} seed={5} r={4} />
            {/* the people carried away: a long line of small lamps leaving for the far hills */}
            {t > away - 0.6 &&
              [...Array(26)].map((_, i) => {
                const q = cl(((t - (away - 0.6)) * 0.05 + i * 0.035) % 1),
                  x = mix(1700, 1180, q),
                  y = mix(700, 540, q);
                return <Glow key={i} x={x} y={y} r={14 * (1 - q * 0.6)} c="#ffd08a" o={cl((t - away + 0.6) * 2) * (1 - q)} />;
              })}
          </g>
        )}
        <Acting t={t} poses={wide ? [[0, 'walkslow'], [killed, 'kneeldown']] : [[0, 'walkslow']]} x={kx} y={GY} h={H} dark={0.32} tint="#1a1428" seed={4} rim={0.25} rimc="#c8a8c8" />
      </Layer>
      <Motes t={t} n={28} c="#c8c0d0" o={0.4} r={3} vx={-30} vy={-4} />
      <Title t={t} a={count - 0.1} b={hund - 0.4} x={1300} y={230} s={40} sp={0.06} c="#e8dcea">
        by his own count
      </Title>
      <Title t={t} a={hund + 0.1} x={960} y={200} s={110} c="#fff4e6">
        1,00,000 killed
      </Title>
      <Title t={t} a={more} x={960} y={272} s={46} sp={0.06} c="#e8dcea">
        1,50,000 carried away
      </Title>
      <Grade id="s3" night={0.85} />
    </g>
  );
};

/* 4  He could have hidden it. Kings usually do. Instead, this winner wrote down the worst thing he ever did. */
const S4: React.FC<T> = ({t}) => {
  const hidden = wd(4, 'hidden'),
    usually = wd(4, 'usually'),
    inst = wd(4, 'Instead'),
    wrote = wd(4, 'wrote'),
    worst = wd(4, 'worst'),
    did = wd(4, 'did');
  const close = t > inst - 0.3;
  const kx = close ? 600 : mix(180, 560, pr(t, L(4) - 0.4, inst - 0.3, lin));
  const v = close
    ? fly(t, [[inst - 0.3, 720, 700, 1.35], [wrote, 790, 760, 1.6], [worst, 860, 840, 2.1], [LE(4) + 0.8, 880, 850, 2.25]])
    : fly(t, [[L(4) - 0.4, 820, 560, 1.04], [usually, 760, 600, 1.12], [inst - 0.3, 720, 640, 1.2]]);
  const LX = 700,
    LY = 1040,
    [sx, sy] = proj(v, LX, LY - 40),
    bow = pr(t, inst, inst + 1.2),
    n = pr(t, wrote - 0.1, did + 0.3, lin) * 40;
  return (
    <g>
      <Paint />
      <Place id="throne" v={v} d={0.55} />
      <Tint c="#140a24" o={0.55} />
      <Lit id="throne" v={v} d={0.55} x={sx} y={sy} r={1000} on={0.75 + 0.05 * sn(t, 0.37)} />
      <Layer v={v}>
        <Glow x={560} y={520} r={760} c="#ff9a4a" o={0.55} />
        {/* two shadows on the wall: the hero the songs would remember, and the man who is sorry */}
        <WallShadow id="victory" x={kx} y={1010} h={500} lx={LX} ly={LY} s={1.9} o={0.62 * (1 - bow)} c="#0e0406" />
        <WallShadow id={close ? 'kneeldown' : 'walkslow'} x={kx} y={1010} h={500} lx={LX} ly={LY} s={1.9} o={0.62 * bow} c="#0e0406" />
        <Glow x={LX + 40} y={LY - 60} r={360} c="#ffb04a" o={0.6} />
        <PalmLeaf x={980} y={1012} s={1.05} n={n} />
        <Diya t={t} x={LX} y={LY + 8} s={1.0} />
        <Acting t={t} poses={close ? [[0, 'kneeldown']] : [[0, 'walkslow']]} x={kx} y={1012} h={500} rim={0.55} dark={0.12} seed={6} />
      </Layer>
      <Embers t={t} n={16} o={0.5} vy={40} seed={9} />
      <Grade id="s4" night={0.9} warm={0.3} cx={sx / 1920} cy={sy / 1080} r={0.7} />
      <Title t={t} a={worst} b={LE(4) + 0.4} x={960} y={190} s={46} sp={0.08} c="#ffe6c0">
        in his own words: Rock Edict 13
      </Title>
    </g>
  );
};

/* 5  We cannot ask him why. ... He turned to the teachings of the Buddha, and gave up violence, as far as a king could. */
const S5: React.FC<T> = ({t}) => {
  const why = wd(5, 'why'),
    next = wd(5, 'next'),
    turned = wd(5, 'turned'),
    buddha = wd(5, 'Buddha'),
    gave = wd(5, 'gave'),
    far = wd(5, 'far'),
    could = wd(5, 'could');
  const close = t > turned - 0.3;
  const kx = close ? 900 : mix(260, 860, pr(t, L(5) - 0.4, turned - 0.3, lin));
  const v = close
    ? fly(t, [[turned - 0.3, 1050, 700, 1.3], [buddha, 1080, 660, 1.25], [gave, 960, 780, 1.55], [far, 980, 740, 1.4], [LE(5) + 0.8, 1040, 640, 1.18]])
    : fly(t, [[L(5) - 0.4, kx + 100, 640, 1.1], [why, kx + 160, 640, 1.12], [next, kx + 220, 640, 1.15], [turned - 0.3, 1000, 660, 1.2]]);
  const warm = pr(t, buddha - 0.3, could + 0.8),
    kneel = t > gave - 0.1 && t < far,
    hand = at('kneeldown', kx, 990, 460, 672, 824),
    swordDown = t > gave + 0.15,
    leaf = pr(t, turned, buddha + 0.4, eo);
  return (
    <g>
      <Paint />
      <Place id="nightpath" v={v} d={0.5} />
      <Tint c="#0c1430" o={0.45 * (1 - warm * 0.6)} />
      <Layer v={v} d={0.5}>
        <Glow x={1560} y={800} r={140 + 60 * warm} c="#ffcf7a" o={0.7} />
        <Motes t={t} n={34} c="#d6ff8a" o={0.7} r={3.6} vx={6} vy={-6} />
      </Layer>
      <Layer v={v}>
        <Bodhi t={t} x={1340} y={520} s={0.75 * leaf} o={leaf} />
        {swordDown && <Sword x={hand[0] - 30} y={hand[1] + 14} a={-4} s={0.62} glint={pr(t, gave + 0.4, gave + 1.4, lin)} />}
        <Acting
          t={t}
          poses={close ? [[0, 'folded'], [gave - 0.1, 'kneeldown'], [far, 'folded']] : [[0, 'walkslow']]}
          x={(p) => (p === 'folded' ? kx - 40 : kx)}
          y={990}
          h={close ? 460 : 330}
          rim={0.35 + warm * 0.3}
          rimc={warm > 0.5 ? '#ffcf7a' : '#a8c8ff'}
          dark={0.35 * (1 - warm * 0.7)}
          tint="#0c1430"
          seed={7}
        />
        {kneel && !swordDown && <Sword x={hand[0] - 30} y={hand[1] + 14} a={-4} s={0.62} />}
      </Layer>
      <Grade id="s5" night={0.8 - warm * 0.2} warm={warm * 0.6} wc="#ffb04a" />
      <Title t={t} a={buddha - 0.2} b={gave - 0.5} x={1400} y={620} s={56} sp={0.08} c="#fff0c8">
        the Buddha's teaching
      </Title>
      <Title t={t} a={gave + 0.2} x={1400} y={620} s={64} sp={0.08} c="#fff0c8">
        no more war
      </Title>
    </g>
  );
};

/* 6  And he began to talk to his people. ... edicts ... rocks ... tall polished pillars, right across the land, mostly in Prakrit ... */
const S6: React.FC<T> = ({t}) => {
  const talk = wd(6, 'talk'),
    messages = wd(6, 'messages'),
    edicts = wd(6, 'edicts'),
    rocks = wd(6, 'rocks'),
    pillars = wd(6, 'tall'),
    right = wd(6, 'right'),
    prakrit = wd(6, 'Prakrit'),
    spoke = wd(6, 'spoke');
  const shot = t < messages - 0.2 ? 0 : t < pillars - 0.2 ? 1 : t < right - 0.2 ? 2 : t < prakrit - 0.6 ? 3 : 4;
  const per = 0.3,
    cut = (a: number) => cl((t - a) / per, 0, 99);
  const strike = (a: number) => {
    const ph = (((t - a) / per) % 1 + 1) % 1;
    return t > a - 0.2 ? (ph < 0.15 ? 1 - ph / 0.15 : ph > 0.7 ? (ph - 0.7) / 0.3 : 0) : 0;
  };
  const tip = at('carver', 300, 1010, 700, 740, 255);
  let body: any = null;
  if (shot === 0) {
    const v = fly(t, [[L(6) - 0.4, 1240, 640, 1.08], [talk, 1280, 620, 1.16], [messages, 1300, 600, 1.24]]);
    body = (
      <g>
        <Place id="rockdawn" v={v} d={0.5} />
        <Tint c="#5a3a6a" o={0.4} />
        <Layer v={v} d={0.5}>
          <Glow x={1700} y={300} r={600} c="#ffc890" o={0.4} />
          {[...Array(16)].map((_, i) => (
            <Glow key={i} x={1480 + rnd(i) * 520} y={470 + rnd(i * 3) * 130} r={16 + 6 * sn(t, 1.4, i * 0.2)} c="#ffcf7a" o={0.8 * popIn(t, talk + i * 0.08)} />
          ))}
        </Layer>
        <Layer v={v}>
          <Acting t={t} poses={[[0, 'folded'], [talk - 0.1, 'speak']]} x={1180} y={1050} h={560} rim={0.4} rimc="#ffd0a0" dark={0.1} seed={8} />
        </Layer>
        <Motes t={t} n={24} c="#ffe2c8" o={0.45} r={3} />
        <Grade id="s6a" night={0.55} warm={0.3} wc="#ff9a7a" />
      </g>
    );
  } else if (shot === 1 || shot === 4) {
    const a0 = shot === 1 ? messages : prakrit - 0.6;
    const v = shot === 1 ? fly(t, [[messages - 0.2, 470, 620, 1.2], [edicts, 520, 580, 1.4], [rocks, 560, 560, 1.5]]) : fly(t, [[prakrit - 0.6, 620, 560, 1.5], [prakrit, 640, 560, 1.6], [spoke + 0.6, 660, 560, 1.7]]);
    const n = shot === 1 ? cut(messages) * 0.9 : 18 + cut(a0) * 0.5;
    body = (
      <g>
        <Place id="rockdawn" v={v} d={0.6} />
        <Tint c="#4a3060" o={shot === 1 ? 0.35 : 0.2} />
        <Layer v={v}>
          <Glow x={700} y={300} r={700} c="#ffd8a0" o={0.35} />
          <Marks x={548} y={442} cols={7} rows={5} s={34} n={n} c="#3a2418" lit="#fff0d8" seed={3} glow={shot === 4 ? 0.4 + 0.2 * sn(t, 2) : 0} />
          <Person t={t} id="carver" x={300 - (shot === 4 ? 60 : 0)} y={1010} h={700} a={strike(a0) * 1.6} rim={0.4} rimc="#ffd0a0" seed={5} />
          {[...Array(12)].map((_, i) => (
            <Chip key={i} t={t} a={a0 + i * per} x={tip[0] + 4 - (shot === 4 ? 60 : 0)} y={tip[1] + 4} s={0.7} seed={i} />
          ))}
        </Layer>
        <Motes t={t} n={20} c="#fff0d8" o={0.4} r={3} />
        <Grade id="s6b" night={0.5} warm={0.3} wc="#ffb07a" />
        {shot === 1 && (
          <Title t={t} a={edicts} x={1280} y={240} s={110} c="#fff0d8">
            EDICTS
          </Title>
        )}
        {shot === 4 && (
          <g>
            <Title t={t} a={prakrit} x={1300} y={230} s={104} c="#fff0d8">
              PRAKRIT
            </Title>
            <Title t={t} a={prakrit + 0.7} x={1300} y={300} s={40} sp={0.05} c="#fff0d8">
              written in Brahmi script
            </Title>
          </g>
        )}
      </g>
    );
  } else if (shot === 2) {
    const v = fly(t, [[pillars - 0.2, 960, 760, 1.3], [wd(6, 'pillars'), 960, 520, 1.12], [right - 0.2, 960, 420, 1.2]]);
    body = (
      <g>
        <Place id="sarnath" v={v} d={0.4} />
        <Tint c="#4a3a6a" o={0.3} />
        <Layer v={v}>
          <Glow x={960} y={420} r={500} c="#fff0c8" o={0.35} />
          <Pillar t={t} x={960} y={930} h={640} s={1.3} rise={pr(t, pillars - 0.25, pillars + 0.5, eo)} glint={pr(t, wd(6, 'polished'), wd(6, 'polished') + 1, lin)} />
        </Layer>
        <Motes t={t} n={20} c="#fff0d8" o={0.4} r={3} />
        <Grade id="s6c" night={0.45} warm={0.3} wc="#ffb07a" />
      </g>
    );
  } else {
    const v = fly(t, [[right - 0.2, 960, 600, 1.0], [right + 0.8, 960, 600, 1.05], [prakrit - 0.6, 940, 600, 1.08]]);
    body = (
      <g>
        <Table t={t} v={v} id="m6" spread={1} dawn={1}>
          {SITES.map(([lo, la], i) => {
            const [x, y] = onMap(lo, la),
              p = popIn(t, right + 0.1 + i * 0.09);
            return p <= 0 ? null : (
              <g key={i}>
                <Glow x={x} y={y} r={46 * p} c="#fff2c0" o={0.9} />
                <circle cx={x} cy={y} r={7 * p} fill="#fffaf0" stroke="#7a4a10" strokeWidth={2.5} />
              </g>
            );
          })}
        </Table>
        <Grade id="s6d" night={0.45} warm={0.4} wc="#ffc890" />
        <Title t={t} a={right + 0.4} x={420} y={1000} s={40} sp={0.05} c="#ffe6c0">
          where his edicts are found
        </Title>
      </g>
    );
  }
  return (
    <g>
      <Paint />
      {body}
    </g>
  );
};

/* 7  They tell of wells dug along the roads. Trees planted for shade. Rest houses for travellers. Medicine, for people and for animals. */
const S7: React.FC<T> = ({t}) => {
  const wells = wd(7, 'wells'),
    trees = wd(7, 'Trees'),
    rest = wd(7, 'Rest'),
    med = wd(7, 'Medicine'),
    animals = wd(7, 'animals');
  const close = t > med - 0.3;
  const v = close
    ? fly(t, [[med - 0.3, 1500, 760, 1.6], [animals, 1460, 780, 1.7], [LE(7) + 0.8, 1440, 790, 1.74]])
    : fly(t, [[L(7) - 0.4, 520, 640, 1.45], [wells + 0.6, 520, 640, 1.5], [trees, 900, 700, 1.15], [rest, 1250, 600, 1.25], [med - 0.3, 1300, 600, 1.3]]);
  const water = pr(t, wells, wells + 1.4, eo),
    bucket = pr(t, wells + 0.2, wells + 1.6),
    kx = mix(-200, 2100, pr(t, L(7) - 0.4, LE(7) + 0.8, lin));
  return (
    <g>
      <Paint />
      <Place id="road" v={v} d={0.7} />
      <Layer v={v} d={0.7}>
        {/* water rises in the new well and the bucket comes up full */}
        <ellipse cx={451} cy={668} rx={84 * water} ry={13 * water} fill="url(#pWater)" opacity={0.85} />
        {water > 0 && <ellipse cx={451 + sn(t, 1.2) * 16} cy={667} rx={34 * water} ry={4} fill="#fff" opacity={0.6 * water} />}
        <path d={`M451 ${560}V${672 - bucket * 70}`} stroke="#4a3018" strokeWidth={3} />
        <g transform={`translate(451 ${672 - bucket * 70})`}>
          <path d="M-18 0L-14 26H14L18 0Z" fill="url(#pWood)" stroke="#1a0b08" strokeWidth={3} />
          <ellipse rx={18} ry={4} fill="#9fd4f0" />
        </g>
        {/* the rest house lights its lamp for travellers */}
        <Glow x={1336} y={660} r={120 * pr(t, rest, rest + 0.6)} c="#ffc46a" o={0.9} />
        <Diya t={t} x={1300} y={742} s={0.5 * popIn(t, rest)} />
        <Motes t={t} n={30} c="#fff6d0" o={0.6} r={3.6} />
        {[760, 1020, 1640, 1900].map((x, i) => (
          <Tree key={x} t={t} x={x} y={848 + (i % 2) * 10} s={0.8} g={pr(t, trees - 0.2 + i * 0.18, trees + 1.2 + i * 0.18, eo)} seed={i} />
        ))}
      </Layer>
      <Layer v={v}>
        {!close && <Person t={t} id="walkslow" x={kx} y={1000} h={430} seed={9} rim={0.3} rimc="#fff0c0" />}
        {close && (
          <g>
            <Ox t={t} x={1500} y={930} s={0.85} bandage={pr(t, animals - 0.4, animals + 0.4, lin)} head={pr(t, med, med + 1)} />
            {/* a bowl of healing herbs */}
            <g transform={`translate(1290 930) scale(${popIn(t, med - 0.1)})`} stroke="#1a0b08" strokeWidth={3.5}>
              <path d="M-46 -20Q-40 20 0 20Q40 20 46 -20Z" fill="#a8542a" />
              <ellipse cy={-20} rx={46} ry={10} fill="#5a8a2a" />
              {[-24, -6, 12, 28].map((x, i) => (
                <path key={i} d={`M${x} -22q${6 + i} -26 ${-4 + i * 3} -40q12 16 4 40z`} fill="#7ac040" stroke="#2a4a12" strokeWidth={2} />
              ))}
            </g>
          </g>
        )}
      </Layer>
      <Grade id="s7" night={0.3} warm={0.25} wc="#ffd890" />
      <Title t={t} a={wells} b={trees - 0.7} x={960} y={200} s={70} c="#fffaf0">
        wells
      </Title>
      <Title t={t} a={trees} b={rest - 0.7} x={960} y={200} s={70} c="#fffaf0">
        shade trees
      </Title>
      <Title t={t} a={rest + 0.1} b={med - 0.7} x={960} y={200} s={70} c="#fffaf0">
        rest houses
      </Title>
      <Title t={t} a={med} x={960} y={200} s={70} c="#fffaf0">
        medicine for animals too
      </Title>
    </g>
  );
};

/* the inscribed rock face, close: 5 lines of marks, all cut */
const RX = 500,
  RY = 404,
  RS = 40;
const lineY = (r: number) => RY + r * RS * 1.55;
const Inscribed: React.FC<{t: number; glow?: number}> = ({t, glow = 0}) => <Marks x={RX} y={RY} cols={9} rows={5} s={RS} n={45} c="#3a2418" lit="#fff0d8" seed={3} glow={glow} />;

/* 8  Should you believe every word? Careful. This is a king describing himself. Historians call these his claims, and they check. But look at what he chose to be proud of. Wells. */
const S8: React.FC<T> = ({t}) => {
  const careful = wd(8, 'Careful'),
    king = wd(8, 'This'),
    hist = wd(8, 'Historians'),
    claims = wd(8, 'claims'),
    check = wd(8, 'check'),
    but = wd(8, 'But'),
    proud = wd(8, 'proud'),
    wells = wd(8, 'Wells');
  const hall = t > king - 0.2 && t < hist - 0.25;
  if (hall) {
    const v = fly(t, [[king - 0.2, 960, 760, 1.35], [wd(8, 'describing'), 960, 700, 1.22], [hist - 0.25, 960, 660, 1.16]]);
    return (
      <g>
        <Paint />
        <Place id="throne_lit" v={v} d={0.5} />
        <Layer v={v} d={0.5}>
          <Rays x={960} y={380} c="#ffe2a0" o={0.08} n={16} a={t * 3} />
        </Layer>
        <Layer v={v}>
          <Glow x={960} y={600} r={700} c="#ffb04a" o={0.35} />
          <WallShadow id="victory" x={960} y={1030} h={560} lx={1060} ly={1120} s={1.7} o={0.4 * pr(t, king, king + 0.8)} c="#3a1408" />
          <Person t={t} id="speak" x={960} y={1030} h={560} rim={0.5} rimc="#ffe0a0" seed={10} />
        </Layer>
        <Embers t={t} n={20} c="#ffe0a0" o={0.5} vy={30} />
        <Title t={t} a={wd(8, 'describing')} x={960} y={190} s={56} sp={0.08} c="#fff0d0">
          his own words about himself
        </Title>
        <Grade id="s8b" night={0.55} warm={0.35} />
      </g>
    );
  }
  const late = t > hist - 0.25;
  const v = late
    ? fly(t, [[hist - 0.25, 720, 560, 1.55], [check, 760, 560, 1.6], [but, 720, 600, 1.5], [wells, 700, 600, 1.75], [LE(8) + 0.8, 700, 600, 1.8]])
    : fly(t, [[L(8) - 0.4, 640, 600, 1.3], [careful, 700, 560, 1.6], [king, 720, 560, 1.62]]);
  // the magnifier glides along the lines, stops on "careful", reads, and finally rests on one line, where it shows a well
  const lx = late
    ? kf(t, [[hist, 560], [claims, 700], [check, 860], [but, 760], [proud, 640], [wells - 0.3, 620]])
    : kf(t, [[L(8), 540], [careful - 0.1, 760], [careful + 0.6, 770], [king, 800]]);
  const ly = late ? kf(t, [[hist, lineY(0)], [claims, lineY(1)], [check, lineY(3)], [but, lineY(2)], [wells - 0.3, lineY(2)]]) : kf(t, [[L(8), lineY(0)], [careful, lineY(1)], [king, lineY(1)]]);
  const shake = t > careful && t < careful + 0.4 ? Math.sin((t - careful) * 60) * 6 * (1 - (t - careful) / 0.4) : 0;
  const well = pr(t, proud, wells, eio),
    shine = pr(t, wells - 0.1, wells + 0.5);
  return (
    <g>
      <Paint />
      <Place id="rockdawn" v={v} d={0.6} />
      <Tint c="#4a3060" o={0.15} />
      <Layer v={v}>
        <Glow x={760} y={420} r={600} c="#ffe0b0" o={0.3} />
        <Inscribed t={t} />
        {late &&
          [0, 1, 3].map((r, i) => {
            const a = claims + i * 0.28;
            if (t < a) return null;
            const p = pr(t, a, a + 0.25, eo);
            return (
              <g key={r} transform={`translate(${RX + 9 * RS * 1.05 + 70} ${lineY(r)}) rotate(-8) scale(${2 - p})`} opacity={p * 0.85}>
                <rect x={-66} y={-22} width={132} height={44} rx={6} fill="none" stroke="#c8402a" strokeWidth={4} />
                <text textAnchor="middle" y={11} fontFamily={fontFamily} fontWeight={800} fontSize={30} letterSpacing={3} fill="#c8402a">
                  CLAIM
                </text>
              </g>
            );
          })}
        <Lens id="l8" t={t} x={lx + shake} y={ly} r={well > 0 ? 110 + 40 * well : 96} k={1.7}>
          {well < 1 && <Inscribed t={t} />}
          {well > 0 && (
            <g opacity={well}>
              <g transform={`translate(${lx} ${ly}) scale(${0.35 / 1.7}) translate(-451 -640)`}>
                <Place id="road" v={{cx: 960, cy: 540, z: 1}} d={1} />
              </g>
              <Glow x={lx} y={ly} r={160} c="#fff4c0" o={shine * 0.6} />
            </g>
          )}
        </Lens>
      </Layer>
      <Motes t={t} n={20} c="#fff0d8" o={0.4} r={3} />
      <Grade id="s8" night={0.45} warm={0.25} wc="#ffc890" />
      <Title t={t} a={careful} b={king - 0.3} x={1350} y={230} s={92} c="#ffe0c0">
        careful
      </Title>
      <Title t={t} a={wells} x={1350} y={230} s={92} c="#fff6d8">
        wells
      </Title>
    </g>
  );
};

/* 9  And you know his work already. The four lions from his pillar at Sarnath are India's national emblem. And the wheel is on the flag. */
const S9: React.FC<T> = ({t}) => {
  const work = wd(9, 'work'),
    four = wd(9, 'four'),
    sarnath = wd(9, 'Sarnath'),
    emblem = wd(9, 'national'),
    wheel = wd(9, 'wheel'),
    flag = wd(9, 'flag');
  const close = t > four - 0.3,
    flagShot = t > wheel - 0.4;
  const v = !close
    ? fly(t, [[L(9) - 0.4, 960, 760, 1.15], [work, 960, 620, 1.12], [four - 0.3, 960, 420, 1.3]])
    : fly(t, [[four - 0.3, 960, 640, 1.25], [sarnath, 960, 580, 1.08], [emblem, 960, 560, 1.0], [wheel, 960, 540, 0.98], [LE(9) + 0.8, 960, 540, 1.02]]);
  const lift = pr(t, wheel - 0.3, flag - 0.1, eio),
    unfurl = pr(t, wheel - 0.4, wheel + 0.6, eo);
  // the carved wheel on the capital, and where it flies to on the flag
  const CX = flagShot ? 520 : 960,
    CY = 700,
    CS = 1.55,
    wx0 = CX,
    wy0 = CY - 37 * CS,
    FX = 920,
    FY = 330,
    FW = 760,
    wx1 = FX + FW / 2,
    wy1 = FY + FW / 3;
  return (
    <g>
      <Paint />
      <Place id="sarnath" v={v} d={close ? 0.25 : 0.45} />
      <Layer v={v} d={0.3}>
        <Glow x={330} y={540} r={500} c="#fff0c0" o={0.5} />
        <Rays x={330} y={540} c="#fff0c8" o={0.05 + 0.02 * sn(t, 3)} n={18} a={t * 2} />
      </Layer>
      {!close && (
        <Layer v={v}>
          <Pillar t={t} x={960} y={950} h={700} s={1.4} glint={pr(t, work - 0.4, work + 1.2, lin)} />
        </Layer>
      )}
      {close && (
        <Layer v={v}>
          <g transform={`translate(${mix(0, -440, pr(t, wheel - 0.4, wheel + 0.5))} 0)`}>
            <Capital t={t} x={960} y={CY} s={CS} wheel={1 - lift} turn={0} />
          </g>
          {flagShot && (
            <g opacity={pr(t, wheel - 0.05, wheel + 0.35)}>
              <Flag t={t} x={FX} y={FY} w={FW} unfurl={unfurl} wheel={pr(t, flag - 0.15, flag + 0.1)} />
            </g>
          )}
          {lift > 0 && lift < 1 && (
            <g>
              <Glow x={mix(wx0, wx1, lift)} y={mix(wy0, wy1, lift) - Math.sin(lift * Math.PI) * 160} r={120} c="#fff4c8" o={0.7} />
              <Wheel x={mix(wx0, wx1, lift)} y={mix(wy0, wy1, lift) - Math.sin(lift * Math.PI) * 160} r={mix(28 * CS, (FW / 9) * 0.92, lift)} spokes={24} c={mixc('#6a4a32', '#000080', lift)} w={mix(4.5, FW * 0.008, lift)} turn={lift * 360} />
            </g>
          )}
        </Layer>
      )}
      <Motes t={t} n={24} c="#fff4d8" o={0.45} r={3} />
      <Grade id="s9" night={0.3} warm={0.3} wc="#ffd0a0" />
      <Title t={t} a={sarnath - 0.1} b={emblem - 0.5} x={960} y={1000} s={54} sp={0.1} c="#fff6e0">
        the lion capital, Sarnath
      </Title>
      <Title t={t} a={emblem} b={wheel - 0.5} x={960} y={1000} s={64} sp={0.08} c="#fff6e0">
        India's national emblem
      </Title>
      <Title t={t} a={flag} x={1300} y={1000} s={50} sp={0.08} c="#fff6e0">
        24 spokes
      </Title>
    </g>
  );
};

/* 10  History is full of kings who won. We remember this one for the morning after. He looked at what he had done. He was sorry. And he said so, in stone. */
const S10: React.FC<T> = ({t}) => {
  const hist = wd(10, 'History'),
    won = wd(10, 'won'),
    remember = wd(10, 'remember'),
    morning = wd(10, 'morning'),
    looked = wd(10, 'looked'),
    sorry = wd(10, 'sorry'),
    said = wd(10, 'said'),
    stone = wd(10, 'stone'),
    end = LE(10);
  const sky = t < remember - 0.2;
  const sun = pr(t, L(10), end + 4, lin);
  const v = sky
    ? fly(t, [[L(10) - 0.4, 960, 200, 1.25], [won, 960, 260, 1.2], [remember - 0.2, 960, 300, 1.16]])
    : fly(t, [[remember - 0.2, 760, 620, 1.2], [morning, 700, 600, 1.3], [looked - 0.2, 560, 520, 1.75], [sorry, 560, 500, 1.95], [said, 600, 520, 1.6], [stone + 0.4, 760, 560, 1.0], [end + 6, 820, 520, 0.95]]);
  const kx = t < looked - 0.2 ? mix(1250, 600, pr(t, remember - 0.2, looked - 0.2, lin)) : 390;
  const tap = stone + 0.15,
    glow = pr(t, morning - 0.3, morning + 1.5) * (0.6 + 0.2 * sn(t, 2.5));
  return (
    <g>
      <Paint />
      <Place id="rockdawn" v={v} d={0.55} />
      <Tint c="#4a2a5a" o={0.3 * (1 - sun)} />
      <Layer v={v} d={0.4}>
        <Glow x={200} y={300} r={500 + 400 * sun} c="#fff0c0" o={0.4 + 0.4 * sun} />
        <Rays x={200} y={300} c="#fff0c8" o={0.03 + 0.05 * sun} n={18} a={t * 1.5} />
        <Clouds t={t} y={180} n={5} c="#ffd8c0" o={0.25} v={10} />
      </Layer>
      {sky && (
        <Layer v={v} d={0.7}>
          {/* the kings who won: great shadows on the sky, fading */}
          {[0, 1, 2, 3, 4].map((i) => (
            <WallShadow key={i} id="victory" x={220 + i * 370} y={400} h={230} lx={960} ly={600} s={1} o={0.35 * (1 - pr(t, won + i * 0.12, won + 0.8 + i * 0.12))} c="#4a2a3a" flip={i % 2 === 1} />
          ))}
        </Layer>
      )}
      <Layer v={v}>
        <Inscribed t={t} glow={glow} />
        {!sky && (
          <Acting t={t} poses={t < looked - 0.2 ? [[0, 'walkslow']] : [[0, 'touch'], [sorry + 0.3, 'folded'], [said + 0.2, 'touch']]} x={(p) => (p === 'folded' ? kx - 30 : kx)} y={1004} h={600} flip={t < looked - 0.2} rim={0.45} rimc="#ffe0b0" seed={11} />
        )}
        <Chip t={t} a={tap} x={RX + 8 * RS * 1.05} y={lineY(4)} s={0.9} />
        {/* birds cross the morning */}
        {t > said &&
          [0, 1, 2, 3, 4].map((i) => {
            const q = (t - said) * 140 + i * 50,
              f = Math.sin(t * 9 + i) * 10;
            return <path key={i} d={`M${-200 + q * 1.5} ${370 - i * 18 + sn(t, 3, i * 0.2) * 10}q14 ${-f} 28 0q14 ${-f} 28 0`} fill="none" stroke="#3a2030" strokeWidth={4} strokeLinecap="round" />;
          })}
      </Layer>
      <Motes t={t} n={30} c="#fff4d8" o={0.5} r={3} />
      <Grade id="s10" night={0.45 - 0.25 * sun} warm={0.2 + 0.3 * sun} wc="#ffc890" />
      <Title t={t} a={sorry} b={end + 0.4} x={1400} y={230} s={88} c="#fff6e0">
        sorry
      </Title>
      <g>
        <rect x={756} y={104} width={1088} height={252} rx={40} fill="#160a14" opacity={0.62 * pr(t, end + 0.9, end + 1.5)} />
        {['After Kalinga, Ashoka chose peace.', 'He cut his words into rock and pillars.', 'Read them as a king\'s claims.'].map((r, i) => (
          <Title key={i} t={t} a={end + 1.2 + i * 1.1} x={1300} y={170 + i * 70} s={44} sp={0.03} c="#fff6e8">
            {r}
          </Title>
        ))}
      </g>
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'dis'},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#0a0610', 1100, 560]},
  {C: S4, k: 'dis'},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#0c0a18', 960, 560]},
  {C: S7, k: 'dis'},
  {C: S8, k: 'dis'},
  {C: S9, k: 'dis'},
  {C: S10, k: 'dis'},
];
