// "Why Is Nobody Home on Venus?"  One scene per line of script.txt.
import React from 'react';
import {held, Glow, L, LE, Layer, Motes, Place, Point, Poof, Pop, Rays, Recap, Shimmer, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {AirM, Agent, Big, Blanket, CO2, COBALT, CORAL, Dial, Door, Heat, House, INK, Ira, Keys, LEMON, Lead, MINT, NotToScale, Notebook, PEARL, PFace, Paint, PlaceCut, Planet, Space, Steam, TANGERINE, Thermo, Zip, handAt, pinXY, popIn, type PK} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/** fast streaks across the screen: a whip pan */
const Whip: React.FC<{t: number; a: number; d?: number; dir?: number}> = ({t, a, d = 0.36, dir = 1}) => {
  const q = (t - a) / d;
  if (q < 0 || q > 1) return null;
  return (
    <g opacity={Math.sin(q * Math.PI)}>
      <rect width={1920} height={1080} fill="#fff6e0" opacity={0.6} />
      {[...Array(16)].map((_, i) => (
        <rect key={i} x={dir > 0 ? -600 + q * 2600 - rnd(i) * 600 : 2000 - q * 2600 + rnd(i) * 600} y={rnd(i * 3) * 1080} width={500 + rnd(i * 5) * 600} height={6 + rnd(i * 7) * 16} rx={8} fill={i % 3 ? '#ffffff' : '#ffd9a0'} opacity={0.8} />
      ))}
    </g>
  );
};
/** a round window opening onto another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = LEMON}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 6} />
    </g>
  );

/* ---- the office: the painting, life in its windows, and the glass counter drawn again in front of whoever stands behind it ---- */
const COUNTER = 'M-120 958Q960 846 2040 900L2040 1240L-120 1240Z';
const WIN: [number, number, number][] = [
  [1620, 465, 180],
  [1305, 470, 140],
  [1065, 490, 100],
  [905, 498, 72],
];
const Office: React.FC<{t: number; v: View; back?: any; behind?: any; front?: any; win?: any; dust?: boolean}> = ({t, v, back: bk, behind, front, win, dust = true}) => (
  <g>
    <Place id="office" v={v} d={1}>
      {WIN.map(([x, y, r], i) => (
        <g key={i}>
          <Sparks t={t + i * 1.3} n={3} x={x - r * 0.6} y={y - r * 0.6} w={r * 1.2} h={r * 1.2} seed={i * 5} r={10} />
        </g>
      ))}
      {win}
      {[[310, 20], [437, 82], [637, 68], [985, 88], [1185, 210], [1470, 130]].map(([x, y], i) => (
        <Glow key={i} x={x} y={y} r={70 + 8 * sn(t, 2.3, i * 0.3)} c="#fff6c8" o={0.5} />
      ))}
      {bk}
    </Place>
    <Layer v={v}>{behind}</Layer>
    <PlaceCut id="office" v={v} d={1} clip={COUNTER} cid="counter" />
    <Layer v={v}>
      <path d="M-120 958Q960 846 2040 900" stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.55 + 0.2 * sn(t, 3)} />
      {front}
    </Layer>
    {dust && <Motes t={t} n={26} c="#fff2c0" o={0.55} r={3.5} />}
  </g>
);

/* the pedestal on the counter where a planet is shown off */
const Pedestal: React.FC<{t: number; x: number; y: number; kind?: PK; r?: number; mood?: any; hot?: number; children?: any}> = ({t, x, y, kind = 'mercury', r = 95, mood = 'happy2', hot = 0, children}) => (
  <g>
    <ellipse cx={x} cy={y + 4} rx={92} ry={12} fill="#3a2a7a" opacity={0.25} />
    <path d={`M${x - 70} ${y}L${x - 40} ${y - 120}H${x + 40}L${x + 70} ${y}Z`} fill="url(#pChrome)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${x - 30} ${y - 112}L${x - 48} ${y - 8}`} stroke="#fff" strokeWidth={8} opacity={0.7} strokeLinecap="round" />
    <path d={`M${x - 120} ${y - 120}Q${x - 130} ${y - 160} ${x - 90} ${y - 170}H${x + 90}Q${x + 130} ${y - 160} ${x + 120} ${y - 120}Q${x} ${y - 96} ${x - 120} ${y - 120}Z`} fill="url(#pCoral)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${x + d * 118} ${y - 128}q${d * 8} 24 ${d * 2} ${44 + sn(t, 1.6, d) * 4}`} stroke={LEMON} strokeWidth={6} fill="none" />
        <circle cx={x + d * 120} cy={y - 80 + sn(t, 1.6, d) * 4} r={10} fill="url(#pLemon)" stroke={INK} strokeWidth={3} />
      </g>
    ))}
    {hot > 0 && <Glow x={x} y={y - 170 - r} r={r * 2.2} c="#ffb04a" o={hot * 0.7} />}
    <Planet t={t} kind={kind} x={x} y={y - 160 - r + sn(t, 2.2) * 4} r={r} mood={mood} spin={0.6} ly={0.2} />
    {hot > 0 && <Steam t={t} x={x + 20} y={y - 170 - r * 1.8} s={0.8} o={hot * 0.7} />}
    {children}
  </g>
);

/* Ira's thermometer lying on the counter, with its reading above it */
const LyingThermo: React.FC<{t: number; x: number; y: number; a: number; tag: number; v?: number}> = ({t, x, y, a, tag, v = 22}) => (
  <g>
    <Thermo t={t} x={x} y={y} v={v} s={0.55} a={a} tag={false} />
    {tag > 0 && (
      <g transform={`translate(${x - 90} ${y - 96 + sn(t, 2.3) * 3}) scale(${tag * 0.75})`}>
        <path d="M-10 36L0 58L10 36Z" fill={PEARL} stroke={INK} strokeWidth={5} />
        <rect x={-74} y={-40} width={148} height={80} rx={22} fill={PEARL} stroke={INK} strokeWidth={6} />
        <Txt x={0} y={18} s={48} c={INK}>
          {`${v}°`}
        </Txt>
      </g>
    )}
  </g>
);
/* a tumbleweed rolling past: no neighbours */
const Tumble: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y - 40 * s - Math.abs(Math.sin(t * 5)) * 30 * s}) scale(${s}) rotate(${-t * 400})`}>
    {[...Array(9)].map((_, i) => (
      <ellipse key={i} rx={40} ry={18 + (i % 3) * 6} fill="none" stroke={i % 2 ? '#c8904a' : '#9c6a2a'} strokeWidth={4} transform={`rotate(${i * 20})`} />
    ))}
  </g>
);

/* 0  For sale. One planet ... she has brought a thermometer. */
const S0: React.FC<T> = ({t}) => {
  const sun = wd(0, 'Sun'),
    views = wd(0, 'views'),
    nb = wd(0, 'neighbours'),
    mr = wd(0, 'Mr'),
    today = wd(0, 'Today'),
    th = wd(0, 'thermometer');
  const v = knock(fly(t, [[0, 640, 640, 1.56], [sun, 800, 660, 1.5], [views, 1060, 540, 1.42], [nb, 1000, 620, 1.46], [nb + 0.8, 760, 700, 1.55], [mr - 0.1, 740, 690, 1.52], [mr + 0.8, 860, 560, 1.06], [today, 900, 560, 1.06], [today + 1.2, 1150, 600, 1.16], [th, 1150, 620, 1.2], [LE(0) + 0.9, 1160, 600, 1.24]]), t, th + 0.35, 16);
  const kUp = pr(t, mr - 0.4, mr + 0.2, back),
    thr = pr(t, th - 0.1, th + 0.45, (x) => x),
    land = t > th + 0.35;
  const tx = mix(1470, 1130, thr),
    ty = land ? 872 - Math.abs(Math.sin((t - th - 0.35) * 9)) * 30 * Math.exp(-(t - th - 0.35) * 4) : mix(560, 872, thr) - Math.sin(thr * Math.PI) * 260;
  const KX = 430;
  return (
    <g>
      <Paint />
      <Office
        t={t}
        v={v}
        win={t > sun && t < mr + 1 && <Rays x={1612} y={458} n={10} c="#fff3b0" o={0.32 * pr(t, sun, sun + 0.5) * (1 - pr(t, mr, mr + 1))} a={t * 6} r={700} />}
        behind={
          <g>
            <Agent t={t} id={t > today ? 'agent_smile' : 'agent_present'} x={KX + (t > today ? 60 : 0)} y={1180 + (1 - kUp) * 900} gh={820} mood={t > th + 0.3 ? 'shock' : t > today ? 'sly' : 'happy2'} lx={t > th + 0.3 ? 0.6 : 0.4} ly={t > th + 0.3 ? 0.5 : 0} shadow={0} />
          </g>
        }
        front={
          <g>
            {t > sun && t < mr + 1.2 && (
              <path d={`M1612 458L${760 - 130} 560L${760 + 120} 720Z`} fill="#fff6c8" opacity={0.16 * pr(t, sun, sun + 0.5) * (1 - pr(t, mr, mr + 1.2))} style={{mixBlendMode: 'screen'}} />
            )}
            <Pedestal t={t} x={760} y={888} hot={pr(t, sun, sun + 0.6) * (1 - pr(t, mr + 0.5, mr + 1.5))} mood={t > nb && t < mr ? 'sour' : 'happy2'} />
            {/* the price tag on a ribbon */}
            <g transform={`translate(${885} ${745}) rotate(${sn(t, 2.4) * 10 - 8})`}>
              <path d="M0 0L40 80" stroke={CORAL} strokeWidth={5} />
              <g transform="translate(40 80) rotate(14)">
                <path d="M-50 0L-30 -26H70V26H-30Z" fill={PEARL} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                <circle cx={-28} r={7} fill={INK} />
                <Txt x={20} y={12} s={30} c={INK}>
                  SALE
                </Txt>
              </g>
            </g>
            {t > views - 0.3 && t < nb + 0.5 && <Sparks t={t} n={8} x={600} y={520} w={340} h={260} seed={3} r={18} c="#fffbe0" />}
            {t > nb - 0.3 && t < mr + 0.8 && <Tumble t={t} x={mix(1240, 300, pr(t, nb - 0.3, mr + 0.8, lin))} y={884} s={0.8} />}
            {t > th - 0.1 && <LyingThermo t={t} x={tx} y={ty} a={land ? -78 : mix(-20, -78, thr) + thr * 360} tag={land ? popIn(t, th + 0.4) : 0} />}
            {land && <Poof t={t} a={th + 0.35} x={1060} y={872} r={70} n={8} c="#fff6d0" />}
          </g>
        }
      />
      <Pop t={t} a={wd(0, 'sale')} b={sun} x={760} y={300} s={120} c={LEMON}>
        FOR SALE
      </Pop>
      {t > today - 0.2 && (
        <Layer v={v}>
          <Ira t={t} id="ira_stand" x={1660} y={1110} gh={720} mood={t > th + 0.4 ? 'sly' : 'sour'} lx={-0.7} a={0} />
        </Layer>
      )}
      <Pop t={t} a={wd(0, 'fourteen')} b={th - 0.15} x={1270} y={300} s={96} c={MINT}>
        14
      </Pop>
    </g>
  );
};

/* the eight planets in a showroom row */
const EIGHT: [PK, number][] = [
  ['mercury', 40],
  ['venus', 50],
  ['earth', 52],
  ['mars', 44],
  ['jupiter', 72],
  ['saturn', 50],
  ['uranus', 54],
  ['neptune', 54],
];
const rowX = (i: number) => 430 + i * 140;
const Parade: React.FC<{t: number; a: number; y?: number; skip?: number}> = ({t, a, y = 600, skip = -1}) => (
  <g>
    {EIGHT.map(([k, r], i) => {
      if (i === skip) return null;
      const q = pr(t, a + i * 0.12, a + i * 0.12 + 0.9, back),
        x = mix(2300 + i * 200, rowX(i), q),
        yy = y + sn(t, 2.3, i * 0.17) * 8;
      return (
        <g key={k}>
          <ellipse cx={x} cy={y + 140} rx={r * 0.9} ry={10} fill="#3a2a7a" opacity={0.2} />
          <path d={`M${x - 34} ${y + 140}L${x - 18} ${yy + r * 0.7}H${x + 18}L${x + 34} ${y + 140}Z`} fill="url(#pChrome)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <Planet t={t} kind={k} x={x} y={yy - r * 0.2} r={r} spin={0.5} seed={i} />
          <g transform={`translate(${x} ${y + 176}) rotate(${sn(t, 2.9, i * 0.3) * 4})`}>
            <circle r={26} fill={LEMON} stroke={INK} strokeWidth={4} />
            <Txt x={0} y={11} s={30} c={INK}>
              {String(i + 1)}
            </Txt>
          </g>
        </g>
      );
    })}
  </g>
);

/* 1  Her name is Ira ... There are eight to choose from. */
const S1: React.FC<T> = ({t}) => {
  const some = wd(1, 'somewhere'),
    how = wd(1, 'How'),
    eight = wd(1, 'There');
  const v = fly(t, [[L(1) - 0.5, 1250, 600, 1.24], [L(1) + 0.4, 1370, 520, 1.42], [some, 1360, 470, 1.5], [how - 0.25, 1350, 480, 1.5], [how + 0.1, 600, 560, 1.48], [eight - 0.2, 640, 560, 1.44], [eight + 0.7, 960, 560, 1.04], [LE(1) + 0.7, 960, 560, 1.02]]);
  const dream = pr(t, some, some + 0.5, back) * (1 - pr(t, how - 0.3, how, ei));
  const pose = t > eight ? 'agent_present' : 'agent_smile';
  return (
    <g>
      <Paint />
      <Office
        t={t}
        v={v}
        behind={
          <g>
            {t > eight - 0.3 && <Parade t={t} a={eight - 0.2} y={560} />}
            <Agent t={t} id={pose} x={t > eight ? mix(490, 250, pr(t, eight - 0.3, eight + 0.5)) : 490} y={1180} gh={820} mood={t > how ? 'sly' : 'happy2'} lx={t > eight ? cl((t - eight - 0.3) * 1.4 - 0.7, -0.7, 1) : 0.6} a={t > how && t < eight ? sn(t, 0.9) * 4 + 3 : 0} shadow={0} />
          </g>
        }
        front={<LyingThermo t={t} x={1130} y={872} a={-78} tag={0} />}
      />
      <Layer v={v}>
        <Ira t={t} id="ira_stand" x={1660} y={1110} gh={720} mood={dream > 0.5 ? 'happy2' : t > how ? 'sour' : 'calm'} lx={t > eight ? mix(-1, 1, cl((t - eight - 0.2) / 1.6)) : dream > 0.3 ? -0.5 : -0.7} ly={dream > 0.3 ? -0.6 : 0} />
        {dream > 0 && (
          <g transform={`translate(1330 320) scale(${dream})`}>
            {[[150, 160, 14], [190, 120, 20]].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} fill={PEARL} stroke={INK} strokeWidth={4} />
            ))}
            <path d="M-170 0Q-180 -110 -70 -120Q-20 -190 60 -140Q160 -160 170 -60Q230 20 140 80Q60 130 -40 100Q-170 120 -170 0Z" fill={PEARL} stroke={INK} strokeWidth={6} />
            <clipPath id="dream">
              <path d="M-160 0Q-170 -100 -66 -110Q-18 -176 58 -130Q150 -148 160 -56Q214 18 134 72Q56 118 -38 92Q-160 110 -160 0Z" />
            </clipPath>
            <g clipPath="url(#dream)">
              <rect x={-200} y={-200} width={420} height={360} fill="#9fd8ff" />
              <circle cx={110} cy={-90} r={30} fill="url(#pLemon)" stroke={INK} strokeWidth={3} />
              <rect x={-200} y={50} width={420} height={120} fill="#7fd06a" />
              <House t={t} x={-10} y={70} s={0.42} />
              <g transform="translate(110 70)">
                <rect x={-6} y={-60} width={12} height={60} fill="#9c6a2a" />
                <circle cy={-74} r={34} fill="#5fc85a" stroke={INK} strokeWidth={3} />
              </g>
            </g>
          </g>
        )}
      </Layer>
      <Pop t={t} a={wd(1, 'Ira')} b={some - 0.1} x={1200} y={260} s={110} c={CORAL}>
        IRA
      </Pop>
      {t > eight + 0.6 && <NotToScale x={1300} y={1050} o={pr(t, eight + 0.6, eight + 1)} />}
    </g>
  );
};

/* 2  First, Mercury ... Next, please. */
const MSUN: [number, number] = [960, 340];
const S2: React.FC<T> = ({t}) => {
  const merc = wd(2, 'Mercury'),
    plenty = wd(2, 'Plenty'),
    looks = wd(2, 'looks'),
    air = wd(2, 'air'),
    blank = wd(2, 'blanket'),
    roast = wd(2, 'roasts'),
    frz = wd(2, 'freezes'),
    next = wd(2, 'Next');
  // shot A: dive into Mercury in the showroom row
  const vo = fly(t, [[L(2) - 0.6, 960, 560, 1.02], [merc, 900, 560, 1.1], [merc + 0.8, 860, 540, 1.16]]);
  const [m0x, m0y] = proj(vo, rowX(0), 560 - 8);
  const grow = pr(t, merc - 0.5, merc + 0.45, ei);
  const mx = mix(m0x, 960, grow),
    my = mix(m0y, 540, grow) - Math.sin(grow * Math.PI) * 120,
    mr = mix(40 * vo.z, 900, grow);
  const dive = pr(t, merc + 0.2, merc + 0.75, eio);
  // shot B and C on Mercury
  const v = knock(
    fly(t, [[merc + 0.2, 960, 420, 1.45], [plenty, 900, 520, 1.12], [looks, 980, 560, 1.06], [air, 1060, 520, 1.14], [blank - 0.1, 1100, 560, 1.12], [blank + 0.3, 1280, 640, 1.3], [frz, 1250, 640, 1.32], [next, 1300, 620, 1.36], [LE(2) + 0.7, 1320, 610, 1.4]]),
    t,
    roast,
    10,
  );
  const shotC = t > blank + 0.2;
  const heat = pr(t, roast - 0.2, roast + 0.6) * (1 - pr(t, frz - 0.1, frz + 0.7));
  const night = pr(t, frz - 0.1, frz + 0.8, eio);
  const reading = kf(t, [[looks, 22], [looks + 1.4, 170], [roast - 0.1, 170], [roast + 0.6, 430], [frz, 430], [frz + 0.8, -180]]);
  const sweep = mix(-300, 2400, night);
  return (
    <g>
      <Paint />
      {dive < 1 && (
        <Office t={t} v={vo} behind={<g><Parade t={t} a={-10} y={560} skip={0} /><Agent t={t} id="agent_present" x={250} y={1180} gh={820} mood="happy2" lx={-0.6} shadow={0} /></g>} front={<LyingThermo t={t} x={1130} y={872} a={-78} tag={1} />} />
      )}
      {dive < 1 && (
        <Layer v={vo}>
          <Ira t={t} id="ira_stand" x={1660} y={1110} gh={720} mood="calm" lx={-1} ly={-0.2} />
        </Layer>
      )}
      {dive < 1 && <Planet t={t} kind="mercury" x={mx} y={my} r={mr} mood={grow > 0.3 ? 'happy2' : null} spin={0.5} />}
      <Iris id="i2" x={mx} y={my} p={dive >= 1 ? 1 : dive * 0.5} c="#fff6d0">
        <g>
          <Place id="mercury" v={v} d={1}>
            <Glow x={MSUN[0]} y={MSUN[1]} r={420 + 20 * sn(t, 1.7)} c="#fff8d8" o={0.55 * (1 - night)} />
            <Rays x={MSUN[0]} y={MSUN[1]} n={16} c="#fff6c8" o={0.18 * (1 - night) + heat * 0.2} a={t * 3} />
          </Place>
          <Heat t={t} x0={300} x1={1800} y={1000} h={420} n={14} o={0.25 + heat * 0.6} />
          {heat > 0 && <rect width={1920} height={1080} fill="#ff9a3a" opacity={heat * 0.22} style={{mixBlendMode: 'screen'}} />}
          {night > 0 && (
            <g>
              <defs>
                <linearGradient id="term" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#5d6cff" stopOpacity=".5" />
                  <stop offset=".85" stopColor="#5d6cff" stopOpacity=".5" />
                  <stop offset="1" stopColor="#5d6cff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <rect x={sweep - 2600} y={-100} width={2600} height={1300} fill="url(#term)" style={{mixBlendMode: 'multiply'}} />
              <rect x={sweep - 2600} y={-100} width={2600} height={1300} fill="#cfe0ff" opacity={0.18} />
              <Sparks t={t} n={14} x={0} y={0} w={Math.max(0, sweep - 200)} h={420} seed={9} r={12} c="#ffffff" />
            </g>
          )}
          <Layer v={v}>
            {/* a little flag that hangs dead: there is no air to stir it */}
            {!shotC && (
              <g transform="translate(700 1010)">
                <ellipse rx={30} ry={6} fill="#3a2a7a" opacity={0.3} />
                <rect x={-7} y={-330} width={14} height={330} rx={7} fill="url(#pChrome)" stroke={INK} strokeWidth={4} />
                <circle cy={-334} r={13} fill="url(#pLemon)" stroke={INK} strokeWidth={4} />
                <path d="M7 -318h60l-6 40l8 40l-8 40l6 30h-60Z" fill="url(#pCoral)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                <path d="M27 -310v150M47 -310v150" stroke="#fff" strokeWidth={6} opacity={0.6} />
                <circle cx={37} cy={-232} r={12} fill={PEARL} stroke={INK} strokeWidth={3} />
              </g>
            )}
            {!shotC && (
              <g>
                <Agent t={t} id={t > air ? 'agent_sweat' : 'agent_present'} x={470} y={1040} gh={640} mood={t > air ? 'worry' : 'happy2'} lx={t > air ? 0.7 : 0.3} ly={t > air ? -0.3 : -0.4} bubble shades={t > wd(2, 'sunshine') - 0.2 && t < air ? popIn(t, wd(2, 'sunshine') - 0.2) : 0} />
                <Ira t={t} id={t > looks - 0.2 ? 'ira_check' : 'ira_stand'} x={1420} y={1040} gh={600} mood={t > air ? 'sour' : 'calm'} lx={t > looks && t < air ? sn(t, 1.6) : -0.6} bubble read={t > looks - 0.2 ? reading : undefined} />
              </g>
            )}
            {shotC && (
              <g>
                <Agent t={t} id="agent_sweat" x={820} y={1080} gh={660} mood={night > 0.5 ? 'shock' : 'worry'} lx={0.6} ly={-0.4} bubble sweat={heat} frost={night} ice={night} />
                <g transform="translate(1330 1040)">
                  <ellipse rx={70} ry={12} fill="#3a2a7a" opacity={0.3} />
                  <path d="M-50 0Q0 -30 50 0Z" fill="#c9c2bf" stroke={INK} strokeWidth={4} />
                </g>
                <Thermo t={t} x={1330} y={1000} v={reading} s={1.15} frost={night} tag={false} />
                <Ira t={t} id="ira_stand" x={1680} y={1090} gh={640} mood={t > next ? 'sour' : night > 0.5 ? 'shock' : 'calm'} lx={-0.6} bubble frost={night} />
              </g>
            )}
          </Layer>
          <Point t={t} a={air} b={blank + 0.2} x={1150} y={330} dx={-150} dy={-120} s={44}>
            no air
          </Point>
          <Big t={t} a={roast + 0.3} b={frz} x={1260} y={250}>
            430°C
          </Big>
          <Big t={t} a={frz + 0.6} b={LE(2) + 1} x={1260} y={250} c="#1f6fd8">
            –180°C
          </Big>
          <Pop t={t} a={roast} b={frz - 0.1} x={1260} y={105} s={70} c={TANGERINE}>
            day
          </Pop>
          <Pop t={t} a={frz + 0.2} b={next} x={1260} y={105} s={70} c="#bfe0ff">
            night
          </Pop>
        </g>
      </Iris>
    </g>
  );
};

/* a long dashed distance line from the Sun */
const Dist: React.FC<{t: number; a: number; x0: number; x1: number; y: number; c?: string}> = ({t, a, x0, x1, y, c = LEMON}) => {
  if (t < a) return null;
  const q = pr(t, a, a + 0.7, eo),
    x = mix(x0, x1, q);
  return (
    <g>
      <path d={`M${x0} ${y}H${x}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${x0} ${y}H${x}`} stroke={c} strokeWidth={7} strokeDasharray="18 14" strokeDashoffset={-t * 40} strokeLinecap="round" />
      <path d={`M${x - 4} ${y - 18}L${x + 20} ${y}L${x - 4} ${y + 18}Z`} fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};
/** a tag on a stick: name plates in the ground */
const Plate: React.FC<{t: number; x: number; y: number; c?: string; s?: number; children: string}> = ({t, x, y, c = PEARL, s = 1, children}) => {
  const w = children.length * 22 + 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 3.1, x / 500) * 1.5})`}>
      <rect x={-5} y={-10} width={10} height={60} fill="url(#pChrome)" stroke={INK} strokeWidth={3} />
      <rect x={-w / 2} y={-34} width={w} height={46} rx={14} fill={c} stroke={INK} strokeWidth={4} />
      <Txt x={0} y={1} s={30} c={INK}>
        {children}
      </Txt>
    </g>
  );
};

/* 3  Venus is further from the Sun ... Hot enough to melt lead. */
const S3: React.FC<T> = ({t}) => {
  const fur = wd(3, 'further'),
    cool = wd(3, 'cooler'),
    opens = wd(3, 'opens'),
    care = wd(3, 'carefully'),
    puz = wd(3, 'puzzle'),
    hot = wd(3, 'hotter'),
    four = wd(3, 'Four'),
    melt = wd(3, 'melt');
  const vs = fly(t, [[L(3) - 0.7, 520, 560, 1.25], [fur, 720, 560, 1.12], [cool, 860, 540, 1.1], [opens, 900, 540, 1.16]]);
  const vo = fly(t, [[opens - 0.4, 960, 600, 1.12], [opens + 0.3, 960, 560, 1.28], [care, 980, 560, 1.34], [puz - 0.5, 1000, 560, 1.4]]);
  const crack = pr(t, opens + 0.1, care + 0.3, (x) => x * x) * 0.5 + sn(t, 0.3) * 0.02 * pr(t, care, care + 0.5);
  const into = pr(t, puz - 0.55, puz + 0.25, ei);
  const v = knock(fly(t, [[puz - 0.2, 900, 560, 1.4], [puz + 0.8, 900, 600, 1.08], [hot, 920, 580, 1.1], [four, 960, 560, 1.08], [melt - 0.3, 1240, 740, 1.28], [LE(3) + 0.7, 1280, 750, 1.34]]), t, hot + 0.2, 18);
  const venusRead = kf(t, [[puz + 0.4, 22], [hot, 560]]);
  const venusTag = Math.min(450, venusRead);
  const burst = pr(t, hot, hot + 0.9, eo);
  const inSpace = t < opens - 0.1;
  return (
    <g>
      <Paint />
      {inSpace && (
        <g>
          <Space t={t} v={vs} id="orbit" />
          <Layer v={vs}>
            <Dist t={t} a={L(3) + 0.1} x0={200} x1={560 - 60} y={760} c="#bfe0ff" />
            <Dist t={t} a={fur - 0.2} x0={200} x1={1000 - 80} y={820} />
            <Planet t={t} kind="mercury" x={560} y={560} r={72} mood="happy2" lx={-0.5} />
            <Planet t={t} kind="venus" x={1000} y={560} r={110} mood={t > cool ? 'sly' : 'calm'} lx={-0.5} seed={2} />
            <g transform="translate(560 430)">
              <rect x={-70} y={-36} width={140} height={64} rx={20} fill={PEARL} stroke={INK} strokeWidth={5} />
              <Txt x={0} y={14} s={40} c="#e0283c">
                170°
              </Txt>
            </g>
            {t > cool - 0.2 && (
              <g transform={`translate(1000 380) scale(${popIn(t, cool - 0.2)})`}>
                <rect x={-80} y={-36} width={160} height={64} rx={20} fill={PEARL} stroke={INK} strokeWidth={5} />
                <Txt x={0} y={14} s={40} c="#1f6fd8">
                  less?
                </Txt>
                <path d={`M110 -30V${20 + sn(t, 0.8) * 6}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
                <path d={`M110 -30V${20 + sn(t, 0.8) * 6}`} stroke="#5fb0ff" strokeWidth={7} strokeLinecap="round" />
                <path d={`M94 ${14 + sn(t, 0.8) * 6}L110 ${40 + sn(t, 0.8) * 6}L126 ${14 + sn(t, 0.8) * 6}Z`} fill="#5fb0ff" stroke={INK} strokeWidth={4} />
              </g>
            )}
            <Ira t={t} id="ira_float" x={1400} y={900 + sn(t, 3) * 14} gh={520} mood={t > cool ? 'sly' : 'calm'} lx={-0.8} a={sn(t, 4) * 3} bubble />
          </Layer>
          <Pop t={t} a={fur} b={cool - 0.3} x={760} y={930} s={70} c={LEMON}>
            further
          </Pop>
          <NotToScale />
        </g>
      )}
      {!inSpace && into < 1 && (
        <Office
          t={t}
          v={vo}
          behind={
            <g>
              <Door t={t} x={960} y={560} r={210} open={crack} name="VENUS" plate={TANGERINE} id="dv" glow="#ffb347">
                <rect x={-300} y={-300} width={600} height={600} fill="#ff9a3a" />
                <Glow x={0} y={0} r={260} c="#fff0a0" />
              </Door>
              {crack > 0.02 && <Heat t={t} x0={760} x1={860} y={600} h={420} n={8} o={0.9} c="#fff0c0" />}
              {crack > 0.02 && <Glow x={780} y={560} r={300} c="#ffb347" o={crack * 1.6} />}
              {crack > 0.02 && <Steam t={t} x={790} y={460} s={1.2} o={0.8} />}
              <Agent t={t} id="agent_sweat" x={620} y={1180} gh={820} mood="worry" lx={0.7} sweat={pr(t, opens, opens + 0.6)} shadow={0} />
              <Ira t={t} id="ira_stand" x={1360} y={1180} gh={720} mood="sly" lx={-0.7} shadow={0} />
            </g>
          }
        />
      )}
      <Iris id="i3" x={proj(vo, 1100, 560)[0]} y={proj(vo, 1100, 560)[1]} p={into} c="#ffb347">
        <g>
          <Place id="venus" v={v} d={1} />
          <Heat t={t} x0={100} x1={1800} y={1050} h={500} n={16} o={0.5} />
          <Layer v={v}>
            <Ira t={t} id="ira_check" x={360} y={1060} gh={600} mood={t > hot ? 'shock' : 'calm'} lx={0.7} flip bubble fog={0.4} read={venusTag} />
            
            <Thermo t={t} x={760} y={930} v={170} s={0.95} tag={false} />
            <Plate t={t} x={760} y={990} c="#e6ecf4">
              MERCURY
            </Plate>
            <Thermo t={t} x={1080} y={930} v={venusRead} s={0.95} tag={false} burst={burst} />
            <Plate t={t} x={1080} y={990} c={LEMON}>
              VENUS
            </Plate>
            <g transform="translate(760 500)">
              <rect x={-66} y={-34} width={132} height={60} rx={20} fill={PEARL} stroke={INK} strokeWidth={5} />
              <Txt x={0} y={13} s={38} c="#e0283c">
                170°
              </Txt>
            </g>
            <Lead t={t} x={1320} y={1000} s={0.85} melt={pr(t, melt, melt + 1.1)} />
            <Agent t={t} id="agent_sweat" x={1620} y={1070} gh={620} mood={t > melt ? 'shock' : 'worry'} lx={-0.6} ly={0.3} bubble sweat={1} fog={0.4} />
          </Layer>
          <Big t={t} a={four} b={melt - 0.1} x={1080} y={190}>
            450°C
          </Big>
        </g>
      </Iris>
    </g>
  );
};

/* the thick cloud bank of carbon dioxide, molecules arm in arm */
const Bank: React.FC<{t: number; y: number; h: number; on: number; block?: number; arrive?: number}> = ({t, y, h, on, block = 0, arrive = 1}) => (
  <g opacity={on}>
    <rect x={-100} y={y - h / 2} width={2120} height={h} fill="#ffe6b0" opacity={0.85} />
    {[...Array(18)].map((_, i) => (
      <ellipse key={i} cx={i * 120 + ((t * 10) % 120) - 60} cy={y - h / 2 + sn(t, 3, i * 0.2) * 6} rx={90} ry={50} fill="#fff6dc" stroke="#e8b060" strokeWidth={3} />
    ))}
    {[...Array(18)].map((_, i) => (
      <ellipse key={'b' + i} cx={i * 120 + 20 - ((t * 8) % 120)} cy={y + h / 2 + sn(t, 3.4, i * 0.3) * 6} rx={86} ry={40} fill="#ffd890" stroke="#d89040" strokeWidth={3} />
    ))}
    {[...Array(2)].map((_, row) =>
      [...Array(9)].map((_, i) => (
        <CO2 key={row + '-' + i} t={t} x={60 + i * 225 + row * 110 + sn(t, 2.5, i * 0.3) * 8} y={y - 44 + row * 90 - (1 - back(cl(arrive * 2.2 - rnd(i + row * 9) * 1.2))) * 420} r={32} mood={block > 0.5 ? 'sly' : 'calm'} seed={i + row * 9} arms={row ? block : 0} />
      )),
    )}
  </g>
);
/* a wavy heat arrow from a to b (orange) or a straight sunbeam (yellow) */
const Beam: React.FC<{x0: number; y0: number; x1: number; y1: number; q: number; wavy?: boolean; c: string}> = ({x0, y0, x1, y1, q, wavy, c}) => {
  if (q <= 0) return null;
  const n = 26,
    L0 = Math.hypot(x1 - x0, y1 - y0),
    ux = (x1 - x0) / L0,
    uy = (y1 - y0) / L0;
  const pts = [...Array(n + 1)].map((_, i) => {
    const s = (i / n) * cl(q),
      w = wavy ? Math.sin(s * L0 * 0.05) * 16 : 0;
    return [x0 + ux * s * L0 - uy * w, y0 + uy * s * L0 + ux * w];
  });
  const d = 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
  const [ex, ey] = pts[n];
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={d} stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" />
      <path transform={`translate(${ex} ${ey}) rotate(${(Math.atan2(uy, ux) * 180) / Math.PI})`} d="M-6 -24L28 0L-6 24Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

/* 4  So what went wrong? The air ... That is the greenhouse effect. */
const S4: React.FC<T> = ({t}) => {
  const air = wd(4, 'air'),
    wrap = wd(4, 'wrapped'),
    carbon = wd(4, 'carbon'),
    sun = wd(4, 'Sunlight'),
    ground = wd(4, 'ground'),
    gas = wd(4, 'gas'),
    leave = wd(4, 'leave'),
    green = wd(4, 'greenhouse');
  const shotB = t > wrap - 0.4,
    shotC = t > green - 0.75;
  const va = fly(t, [[L(4) - 0.6, 1120, 730, 1.26], [air, 1000, 600, 1.2], [wrap - 0.4, 960, 380, 1.3]]);
  const vb = knock(fly(t, [[wrap - 0.4, 960, 300, 1.3], [wrap + 0.6, 960, 560, 1.04], [sun, 940, 560, 1.06], [gas, 980, 520, 1.1], [green, 1000, 520, 1.16]]), t, gas + 0.8, 8);
  const vc = fly(t, [[green - 0.75, 1200, 560, 1.4], [green + 0.3, 1200, 560, 1.12], [LE(4) + 0.7, 1180, 560, 1.06]]);
  // sunbeams (yellow) come down through the bank; packets of heat (orange) rise, and once the gas holds them, bounce between bank and ground
  const BEAMS = [300, 640, 980, 1320, 1660];
  const TOP = 400,
    BOT = 880;
  const hotG = pr(t, sun + 0.5, ground + 0.8);
  const level = kf(t, [[sun, 330], [gas, 400], [leave + 0.5, 470], [green, 480]]);
  const packets: [number, number][] = [];
  BEAMS.forEach((x, i) => {
    const n = t < gas ? 1 : 1 + Math.floor(cl((t - gas) / 0.5, 0, 3));
    for (let k = 0; k < n; k++) packets.push([x + 80 + k * 40, ground + i * 0.18 + k * 0.5]);
  });
  return (
    <g>
      <Paint />
      {!shotB && (
        <g>
          <Place id="venus" v={va} d={1} />
          <Heat t={t} x0={300} x1={1800} y={1050} h={400} n={14} o={0.5} />
          <Layer v={va}>
            <Ira t={t} id="ira_stand" x={780} y={1070} gh={600} mood="worry" ly={-1} lx={0.3} bubble fog={0.4} />
            <Agent t={t} id="agent_sweat" x={1260} y={1080} gh={620} mood="worry" ly={-1} lx={-0.3} bubble sweat={1} fog={0.4} />
          </Layer>
        </g>
      )}
      {shotB && !shotC && (
        <g>
          <Place id="venus" v={vb} d={1} />
          <Layer v={vb}>
            <rect x={-100} y={900} width={2120} height={300} fill="#ff6a1a" opacity={hotG * (0.35 + 0.08 * sn(t, 0.6))} style={{mixBlendMode: 'screen'}} />
            <Bank t={t} y={250} h={250} on={pr(t, wrap - 0.4, wrap + 0.2)} block={pr(t, gas, gas + 0.5)} arrive={pr(t, wrap - 0.2, carbon + 0.8, lin)} />
            {BEAMS.map((x, i) => (
              <Beam key={'s' + i} x0={x - 160} y0={-60} x1={x} y1={880} q={pr(t, sun + i * 0.12, sun + i * 0.12 + 0.7, lin)} c={LEMON} />
            ))}
            {packets.map(([x, a0], i) => {
              if (t < a0) return null;
              const run = 0.8,
                p = (t - a0) / run,
                held = t < gas,
                seg = held ? Math.min(p, 1) : p,
                k = held ? 0 : Math.floor(seg),
                f = held ? Math.min(seg, 1) : seg - k,
                up = k % 2 === 0;
              const y = up ? mix(BOT, TOP, eio(f)) : mix(TOP, BOT, eio(f));
              const hit = !held && f < 0.15 && k > 0 && !up;
              return (
                <g key={i}>
                  <g transform={`translate(${x + sn(t, 0.7, i * 0.3) * 10} ${y}) rotate(${up ? 0 : 180})`}>
                    <path d="M0 70q-16 -16 0 -32t0 -32t0 -32" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
                    <path d="M0 70q-16 -16 0 -32t0 -32t0 -32" stroke={up ? TANGERINE : '#ff5a3a'} strokeWidth={13} fill="none" strokeLinecap="round" />
                    <path d="M-20 -16L0 -48L20 -16Z" fill={up ? TANGERINE : '#ff5a3a'} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                  </g>
                  {hit && <Glow x={x} y={TOP - 30} r={90} c="#fff3b0" o={1 - f / 0.15} />}
                </g>
              );
            })}
            <Thermo t={t} x={1760} y={960} v={level} s={0.8} tag={false} />
          </Layer>
          <Pop t={t} a={carbon} b={sun - 0.2} x={960} y={500} s={80} c={PEARL}>
            carbon dioxide
          </Pop>
          <Point t={t} a={sun + 0.3} b={ground - 0.1} x={600} y={640} dx={-200} dy={-40} s={40}>
            sunlight
          </Point>
          <Point t={t} a={ground + 0.9} b={gas} x={proj(vb, 1078, 435)[0]} y={proj(vb, 1078, 435)[1]} dx={185} dy={40} s={40}>
            heat
          </Point>
        </g>
      )}
      {shotC && (
        <g>
          <Space t={t} v={vc} id="orbit" />
          <Layer v={vc}>
            <Planet t={t} kind="venus" x={1200} y={600} r={200} mood="worry" lx={-0.3} seed={2} />
            {/* a greenhouse of glass round the planet */}
            <g opacity={pr(t, green - 0.5, green + 0.2)}>
              <path d="M880 860V520Q880 200 1200 200Q1520 200 1520 520V860Z" fill="#dff6ff" fillOpacity={0.22} stroke="#ffffff" strokeWidth={10} />
              <path d="M880 860V520Q880 200 1200 200Q1520 200 1520 520V860Z" fill="none" stroke={INK} strokeWidth={3} />
              {[960, 1040, 1120, 1200, 1280, 1360, 1440].map((x) => (
                <path key={x} d={`M${x} 860V${520 - Math.sqrt(Math.max(0, 320 ** 2 - (x - 1200) ** 2)) + 0}`} stroke="#ffffff" strokeWidth={4} opacity={0.7} />
              ))}
              <path d="M890 640H1510M900 420H1500" stroke="#ffffff" strokeWidth={4} opacity={0.7} />
              <path d="M960 330Q1040 240 1140 230" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
              <rect x={860} y={856} width={680} height={30} rx={10} fill="url(#pChrome)" stroke={INK} strokeWidth={4} />
            </g>
            {[0, 1, 2].map((i) => {
              const q = (t * 0.8 + i / 3) % 1;
              const y = 250 + Math.abs(Math.sin(q * Math.PI * 2)) * 300;
              return <path key={i} d={`M${980 + q * 440} ${y}q10 -14 0 -28t0 -28`} stroke="#ff5a3a" strokeWidth={10} fill="none" strokeLinecap="round" />;
            })}
          </Layer>
          <Pop t={t} a={green} x={640} y={130} s={90} c={LEMON}>
            greenhouse effect
          </Pop>
          <NotToScale />
        </g>
      )}
    </g>
  );
};

/* a small bed with a pillow, for a planet */
const Bed: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 300}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cy={6} rx={w * 0.6} ry={14} fill="#5a2a1a" opacity={0.3} />
    <rect x={-w / 2} y={-60} width={w} height={44} rx={14} fill="url(#pChrome)" stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 - 14} y={-170} width={24} height={170} rx={10} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
    <rect x={w / 2 - 10} y={-110} width={24} height={110} rx={10} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 6} y={-96} width={w - 12} height={40} rx={16} fill={PEARL} stroke={INK} strokeWidth={4} />
    <ellipse cx={-w / 2 + 50} cy={-104} rx={46} ry={24} fill="#fff" stroke={INK} strokeWidth={4} />
  </g>
);

/* 5  A little of it keeps a planet cosy ... Mr Khanna's shoes have begun to melt. Next. */
const S5: React.FC<T> = ({t}) => {
  const little = wd(5, 'little'),
    cosy = wd(5, 'cosy'),
    ven = wd(5, 'Venus'),
    much = wd(5, 'much'),
    mr = wd(5, 'Mr'),
    shoes = wd(5, 'shoes'),
    melt = wd(5, 'melt'),
    next = wd(5, 'Next');
  const shotB = t > mr - 0.3;
  const va = fly(t, [[L(5) - 0.6, 620, 760, 1.4], [cosy, 640, 760, 1.44], [ven, 1100, 680, 1.24], [much, 1150, 560, 1.1], [mr - 0.3, 1150, 540, 1.08]]);
  const vb = fly(t, [[mr - 0.3, 1100, 760, 1.15], [shoes, 1150, 860, 1.36], [melt, 1150, 900, 1.5], [next, 1180, 860, 1.4], [LE(5) + 0.7, 1100, 760, 1.12]]);
  const drops = [ven, ven + 0.35, wd(5, 'far', 1) + 0.2, wd(5, 'far', 2), wd(5, 'too'), much, much + 0.25, much + 0.5];
  const fled = pr(t, next, next + 0.6, ei);
  const KX = 1150 + fled * 1200;
  const G = 700 * 1.14;
  const shoeAt = (px: number, py: number) => [KX + (px - 390) * (G / 1304), 1050 - (1318 - py) * (G / 1304)];
  const m = pr(t, shoes - 0.2, melt + 0.6);
  return (
    <g>
      <Paint />
      {!shotB && (
        <g>
          <Place id="venus" v={va} d={1} />
          <Heat t={t} x0={300} x1={1800} y={1050} h={400} n={12} o={0.45} />
          <Layer v={va}>
            <Bed x={600} y={990} w={430} />
            <Planet t={t} kind="earth" x={530} y={826} r={96} mood={t > cosy - 0.3 ? 'happy' : 'happy2'} seed={4} lx={0.3} />
            <Blanket x={620} y={896} w={410} h={50} c="url(#pMint)" a={-2} />
            {t > cosy &&
              [0, 1].map((i) => {
                const q = ((t - cosy) * 0.6 + i * 0.5) % 1;
                return (
                  <Txt key={i} x={650 + q * 40} y={700 - q * 80} s={34 + q * 22} c={PEARL} o={Math.sin(q * Math.PI)}>
                    z
                  </Txt>
                );
              })}
            <Bed x={1250} y={990} w={430} />
            {(() => {
              const n = drops.filter((a0) => t > a0 + 0.3).length,
                land = drops.map((a0) => pr(t, a0 + 0.22, a0 + 0.4, back));
              const top = 900 - drops.reduce((acc, a0, i) => acc + 46 * land[i], 0);
              return (
                <g>
                  <Planet t={t} kind="venus" x={1200} y={top - 24 - 66} r={96} mood={t > ven ? 'worry' : 'calm'} seed={2} lx={0.4} ly={-0.3} />
                  <Blanket x={1270} y={900} w={410} h={50} c="url(#pCoral)" a={2} />
                  {drops.map((a0, i) => {
                    const q = pr(t, a0, a0 + 0.3, ei);
                    if (t < a0 - 0.01) return null;
                    const yl = 900 - (i + 1) * 46;
                    return <Blanket key={i} x={1270 + (rnd(i) - 0.5) * 50} y={mix(-300, yl, q)} w={410 - (i % 3) * 30} h={48} c={i % 2 ? 'url(#pCoral)' : 'url(#pTang)'} a={(rnd(i * 3) - 0.5) * 8} />;
                  })}
                  {n > 0 && <Steam t={t} x={1180} y={top - 170} s={1.2} />}
                  {n > 0 && <Poof t={t} a={drops[n - 1] + 0.3} x={1500} y={900 - n * 46} r={60} n={6} c="#fff6dc" />}
                </g>
              );
            })()}
          </Layer>
          <Plate t={t} x={proj(va, 600, 1040)[0]} y={proj(va, 600, 1040)[1]} c={MINT}>
            a little
          </Plate>
          {t > ven && (
            <Plate t={t} x={proj(va, 1250, 1040)[0]} y={proj(va, 1250, 1040)[1]} c={TANGERINE}>
              far too much
            </Plate>
          )}
        </g>
      )}
      {shotB && (
        <g>
          <Place id="venus" v={vb} d={1} />
          <Heat t={t} x0={300} x1={1800} y={1050} h={400} n={14} o={0.5} />
          <Layer v={vb}>
            {[[190, 1300], [547, 1280]].map(([px, py], i) => {
              const [sx, sy] = shoeAt(px, py);
              return (
                <g key={i}>
                  <ellipse cx={t > next ? 1150 + (px - 390) * (G / 1304) : sx} cy={1052} rx={30 + m * 70} ry={8 + m * 12} fill="#fffaf0" stroke="#d8d0c0" strokeWidth={3} />
                  {fled < 0.5 && [0, 1, 2].map((k) => <path key={k} d={`M${sx - 30 + k * 30} ${sy - 20}q-6 ${20 + m * 40 * (1 + k * 0.3)} 4 ${30 + m * 50 * (1 + k * 0.3)}q8 -10 4 -${30 + m * 50 * (1 + k * 0.3)}Z`} fill="#fffaf0" stroke="#c8c0b0" strokeWidth={2} opacity={m} />)}
                </g>
              );
            })}
            <Agent t={t} id="agent_sweat" x={KX} y={1050 - (t > next ? Math.abs(Math.sin((t - next) * 14)) * 60 : 0)} gh={700} mood={t > melt ? 'shock' : 'worry'} lx={-0.4} ly={t > shoes ? 1 : 0} bubble sweat={1} fog={0.4} a={t > next ? 8 : 0} />
            {[0, 1].map((i) => <Steam key={i} t={t + i} x={shoeAt(i ? 547 : 190, 1290)[0]} y={1030} s={0.8} o={m * 0.8} />)}
            <Ira t={t} id="ira_stand" x={560} y={1060} gh={620} mood={t > melt ? 'sly' : 'sour'} lx={0.8} ly={0.5} bubble fog={0.4} />
          </Layer>
        </g>
      )}
    </g>
  );
};

/* a pink lawn flamingo: Mr Khanna's idea of a garden */
const Flamingo: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse rx={40} ry={8} fill="#5a2a1a" opacity={0.3} />
    <path d="M-6 0V-90M8 0V-90" stroke={INK} strokeWidth={5} />
    <path d="M-50 -110Q-40 -150 10 -146Q60 -140 50 -104Q30 -84 -20 -90Z" fill="#ff8fb8" stroke={INK} strokeWidth={5} />
    <path d="M40 -130Q70 -170 50 -220Q36 -250 60 -262" stroke={INK} strokeWidth={16} fill="none" />
    <path d="M40 -130Q70 -170 50 -220Q36 -250 60 -262" stroke="#ff8fb8" strokeWidth={9} fill="none" />
    <circle cx={64} cy={-264} r={16} fill="#ff8fb8" stroke={INK} strokeWidth={4} />
    <path d="M78 -266l22 8l-20 10Z" fill={INK} />
    <circle cx={66} cy={-268} r={3.5} fill={INK} />
    <path d="M-30 -112Q-10 -126 20 -120" stroke="#fff" strokeWidth={5} opacity={0.6} fill="none" />
  </g>
);
/* a glass jar of air: n molecules inside */
const Jar: React.FC<{t: number; x: number; y: number; n: number; label: string; c?: string; shiver?: boolean}> = ({t, x, y, n, label, c = '#7fc8ff', shiver}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cy={6} rx={170} ry={18} fill="#5a2a1a" opacity={0.3} />
    <path d="M-150 0V-330Q-150 -360 -120 -366H120Q150 -360 150 -330V0Z" fill="#e6f8ff" fillOpacity={0.35} stroke={INK} strokeWidth={6} />
    {[...Array(n)].map((_, i) => {
      const cx = n === 1 ? sn(t, 0.18) * 3 : -125 + (i % 10) * 27.5 + sn(t, 0.9, i * 0.07) * 3,
        cy = n === 1 ? -160 : -26 - Math.floor(i / 10) * 32 + sn(t, 1.1, i * 0.13) * 3;
      return n === 1 ? <AirM key={i} t={t} x={cx + (shiver ? Math.sin(t * 40) * 3 : 0)} y={cy} r={44} mood="worry" c={c} /> : <circle key={i} cx={cx} cy={cy} r={11} fill={c} stroke={INK} strokeWidth={2.5} />;
    })}
    <rect x={-160} y={-394} width={320} height={40} rx={14} fill="url(#pChrome)" stroke={INK} strokeWidth={5} />
    <path d="M-120 -320V-60" stroke="#fff" strokeWidth={12} opacity={0.6} strokeLinecap="round" />
    <g transform="translate(0 60)">
      <rect x={-label.length * 14 - 24} y={-28} width={label.length * 28 + 48} height={52} rx={16} fill={PEARL} stroke={INK} strokeWidth={5} />
      <Txt x={0} y={10} s={34} c={INK}>
        {label}
      </Txt>
    </g>
  </g>
);

/* 6  Mars, then. Cool. Quiet. Lovely red garden ... a hundred times thinner than ours. */
const S6: React.FC<T> = ({t}) => {
  const cool = wd(6, 'Cool'),
    quiet = wd(6, 'Quiet'),
    lovely = wd(6, 'Lovely'),
    but = wd(6, 'But'),
    small = wd(6, 'small'),
    grav = wd(6, 'gravity'),
    lost = wd(6, 'lost'),
    what = wd(6, 'What'),
    hund = wd(6, 'hundred');
  const shotC = t > what - 0.3;
  const v = fly(t, [[L(6) - 0.6, 760, 520, 1.3], [cool, 820, 600, 1.12], [lovely, 760, 680, 1.24], [but, 900, 600, 1.06], [grav, 1100, 520, 1.12], [lost, 1100, 440, 1.16], [what - 0.3, 1080, 460, 1.12]]);
  const vc = fly(t, [[what - 0.3, 960, 700, 1.04], [hund, 960, 760, 1.26], [LE(6) + 0.7, 960, 760, 1.32]]);
  const jump = pr(t, grav + 0.1, grav + 1.4, eo) * (1 - pr(t, lost + 0.6, what, eio));
  const up = jump * 430;
  return (
    <g>
      <Paint />
      {!shotC && (
        <g>
          <Place id="mars" v={v} d={1}>
            <Glow x={1388} y={88} r={160} c="#fff4e0" o={0.6} />
          </Place>
          <Motes t={t} n={22} c="#ffd8c0" o={0.45} r={3} vx={30} vy={-4} />
          <Layer v={v}>
            {t > lovely && <Flamingo t={t} x={860} y={1000 + (1 - popIn(t, lovely + 0.1)) * 40} s={0.9 * popIn(t, lovely + 0.1)} />}
            {t > lovely && <Poof t={t} a={lovely + 0.1} x={860} y={1000} r={80} n={8} c="#ffd0b0" />}
            {t > lost &&
              [...Array(9)].map((_, i) => {
                const a0 = lost + i * 0.18,
                  q = pr(t, a0, a0 + 2.4, lin);
                if (q <= 0 || q >= 1) return null;
                return <AirM key={i} t={t} x={200 + i * 190 + sn(t, 2, i * 0.3) * 30} y={980 - q * 1100} r={30} mood="happy2" seed={i} wave={1} />;
              })}
            <Agent t={t} id={t > lovely && t < but ? 'agent_present' : t > grav ? 'agent_sweat' : 'agent_present'} x={560} y={1030} gh={620} mood={t > grav ? 'shock' : 'happy2'} lx={t > grav ? 0.8 : 0.4} ly={t > grav ? -0.8 * jump : 0} bubble />
            {jump > 0.02 ? (
              <Ira t={t} id="ira_float" x={1360} y={1030 - up} gh={560} mood="laugh" bubble a={sn(t, 3) * 6} />
            ) : (
              <Ira t={t} id="ira_check" x={1360} y={1030} gh={600} mood={t > quiet ? 'sly' : 'calm'} lx={-0.6} bubble frost={0.3} />
            )}
            {jump > 0.02 && <ellipse cx={1360} cy={1032} rx={90 * (1 - jump * 0.6)} ry={12} fill="#5a2a1a" opacity={0.3 * (1 - jump * 0.5)} />}
          </Layer>
          {t > lovely + 0.2 && (
            <Plate t={t} x={proj(v, 860, 1050)[0]} y={proj(v, 860, 1050)[1]} c="#ffb0d0" s={popIn(t, lovely + 0.2)}>
              garden
            </Plate>
          )}
          {t > small - 0.3 && (
            <g transform={`translate(1600 240) scale(${popIn(t, small - 0.3) * 0.85 * (1 - pr(t, grav - 0.3, grav))})`}>
              <circle r={190} fill="#bfe0ff" stroke={PEARL} strokeWidth={14} />
              <circle r={190} fill="none" stroke={INK} strokeWidth={4} />
              <Planet t={t} kind="earth" x={-70} y={10} r={100} mood="happy2" seed={3} />
              <Planet t={t} kind="mars" x={105} y={52} r={53} mood="worry" seed={6} />
            </g>
          )}
          <Pop t={t} a={grav} b={lost} x={720} y={170} s={84} c={PEARL}>
            weak gravity
          </Pop>
        </g>
      )}
      {shotC && (
        <g>
          <Place id="mars" v={vc} d={1} />
          <Layer v={vc}>
            <Jar t={t} x={700} y={1000} n={100} label="EARTH" />
            <Jar t={t} x={1220} y={1000} n={1} label="MARS" c="#ffb08a" shiver />
          </Layer>
          <Big t={t} a={hund} x={960} y={250} c={COBALT}>
            100 times thinner
          </Big>
        </g>
      )}
    </g>
  );
};

/* the old river bed of the painting, from the front to far away */
const RIVER: [number, number, number][] = [
  [-60, 955, 70],
  [225, 922, 62],
  [450, 885, 56],
  [675, 855, 48],
  [820, 812, 40],
  [835, 758, 34],
  [705, 705, 28],
  [650, 668, 24],
  [760, 638, 20],
  [975, 615, 17],
  [1200, 570, 14],
  [1330, 527, 12],
  [1230, 503, 9],
  [1050, 488, 7],
  [975, 477, 6],
  [1140, 458, 5],
  [1275, 447, 4],
];
const GhostWater: React.FC<{t: number; q: number; o: number; lake: number}> = ({t, q, o, lake}) => {
  if (o <= 0) return null;
  const n = RIVER.length - 1,
    k = q * n;
  return (
    <g opacity={o}>
      {RIVER.slice(0, -1).map((a, i) => {
        if (i > k) return null;
        const b = RIVER[i + 1],
          f = cl(k - i),
          bx = mix(a[0], b[0], f),
          by = mix(a[1], b[1], f);
        return (
          <g key={i}>
            <path d={`M${a[0]} ${a[1]}L${bx} ${by}`} stroke="#3a9ff0" strokeWidth={a[2] * 1.5} strokeLinecap="round" opacity={0.55} />
            <path d={`M${a[0]} ${a[1]}L${bx} ${by}`} stroke="#8fdcff" strokeWidth={a[2] * 0.9} strokeLinecap="round" opacity={0.75} />
            <path d={`M${a[0]} ${a[1]}L${bx} ${by}`} stroke="#ffffff" strokeWidth={Math.max(2, a[2] * 0.16)} strokeLinecap="round" strokeDasharray={`${a[2]} ${a[2] * 2}`} strokeDashoffset={-t * 80} opacity={0.8} />
          </g>
        );
      })}
      {lake > 0 && (
        <g>
          <ellipse cx={1390} cy={560} rx={190 * lake} ry={40 * lake} fill="#2a8fe8" opacity={0.8} />
          <ellipse cx={1390} cy={556} rx={160 * lake} ry={30 * lake} fill="#7fd4ff" />
          <ellipse cx={1350} cy={548} rx={60 * lake} ry={6 * lake} fill="#fff" opacity={0.7 + 0.2 * sn(t, 1.3)} />
        </g>
      )}
    </g>
  );
};

/* 7  There are dry river beds, though ... forgot to close the roof. */
const S7: React.FC<T> = ({t}) => {
  const dry = wd(7, 'dry'),
    water = wd(7, 'water'),
    lakes = wd(7, 'lakes'),
    like = wd(7, 'like'),
    house = wd(7, 'house'),
    forgot = wd(7, 'forgot'),
    roof = wd(7, 'roof');
  const v = fly(t, [[L(7) - 0.6, 900, 700, 1.16], [dry, 620, 820, 1.32], [water - 0.6, 700, 760, 1.3], [lakes, 1150, 600, 1.34], [like - 0.2, 1000, 620, 1.18], [house, 1000, 700, 1.22], [roof, 1020, 640, 1.16], [LE(7) + 0.7, 1020, 620, 1.12]]);
  const fill = pr(t, water - 0.7, water + 1.1, lin);
  const fade = 1 - pr(t, forgot - 0.2, roof + 0.4);
  const lift = pr(t, forgot, forgot + 0.7, back);
  const shotB = t > like - 0.2;
  return (
    <g>
      <Paint />
      <Place id="mars" v={v} d={1}>
        <GhostWater t={t} q={fill} o={(t > water - 0.7 ? 1 : 0) * fade} lake={pr(t, lakes - 0.3, lakes + 0.6, back) * fade} />
        {t > water && <Sparks t={t} n={10} x={300} y={500} w={1100} h={450} seed={4} r={14} c="#ffffff" />}
      </Place>
      <Motes t={t} n={20} c="#ffd8c0" o={0.45} r={3} vx={30} vy={-4} />
      <Layer v={v}>
        {t < water && <Tumble t={t} x={mix(-100, 880, pr(t, L(7) - 0.3, water, lin))} y={mix(960, 850, pr(t, L(7) - 0.3, water, lin))} s={0.9} />}
        {shotB && (
          <g opacity={pr(t, like - 0.2, like + 0.3)}>
            <House t={t} x={1000} y={900} s={0.9 * popIn(t, like - 0.2, 0.5)} roof={lift} />
            {t > forgot &&
              [...Array(6)].map((_, i) => {
                const a0 = forgot + 0.3 + i * 0.25,
                  q = pr(t, a0, a0 + 2, lin);
                if (q <= 0 || q >= 1) return null;
                return <AirM key={i} t={t} x={1000 + (i - 2.5) * 40 + sn(t, 1.5, i * 0.2) * 30} y={740 - q * 800} r={26} mood="happy2" seed={i + 3} wave={1} c={i % 2 ? '#7fc8ff' : '#9fe8ff'} />;
              })}
            {t > forgot &&
              [0, 1, 2].map((i) => {
                const q = pr(t, forgot + 0.6 + i * 0.4, forgot + 2.4 + i * 0.4, lin);
                return q > 0 && q < 1 ? <path key={'w' + i} transform={`translate(${960 + i * 50} ${740 - q * 700})`} d="M0 -24q18 24 0 34q-18 -10 0 -34Z" fill="#7fd4ff" stroke={INK} strokeWidth={3} /> : null;
              })}
            <Agent t={t} id="agent_keys" x={1540} y={1040} gh={600} mood={t > forgot ? 'worry' : 'happy2'} lx={-0.7} ly={t > forgot ? -0.6 : 0} bubble />
          </g>
        )}
        <Ira t={t} id={shotB ? 'ira_stand' : 'ira_write'} x={shotB ? 470 : 1500} y={shotB ? 1040 : 1080} gh={shotB ? 580 : 540} mood={t > roof ? 'sour' : shotB ? 'sly' : 'happy2'} lx={shotB ? 0.7 : -0.5} ly={shotB ? -0.2 : 0.7} bubble />
      </Layer>
      <Point t={t} a={dry} b={water - 0.6} x={proj(held(v), 450, 885)[0]} y={proj(held(v), 450, 885)[1]} dx={120} dy={-170} s={42}>
        dry river bed
      </Point>
    </g>
  );
};

/* 8  You want something bigger? ... Ira writes that down. No floor. */
const S8: React.FC<T> = ({t}) => {
  const big = wd(8, 'bigger'),
    jup = wd(8, 'Jupiter'),
    opens = wd(8, 'opens'),
    no = wd(8, 'no'),
    gas = wd(8, 'gas'),
    ira = wd(8, 'Ira'),
    writes = wd(8, 'writes'),
    nof = wd(8, 'No');
  const vo = fly(t, [[L(8) - 0.6, 760, 580, 1.36], [big, 820, 560, 1.3], [jup, 960, 540, 1.08], [opens, 980, 520, 1.2], [opens + 0.8, 990, 520, 1.4]]);
  const doorS = popIn(t, big - 0.2, 0.5);
  const open = pr(t, opens - 0.1, opens + 0.4, back);
  const into = pr(t, opens + 0.35, opens + 0.95, ei);
  const fq = pr(t, no + 0.55, gas + 1.3, (x) => x * (2 - x));
  const drop = (x0: number, y0: number) => [mix(x0, 1000, fq) + Math.sin(fq * 9) * 120 * fq * (1 - fq) * 4, mix(y0, 800, fq)];
  const vj = fly(t, [[opens + 0.4, 960, 300, 1.3], [no, 960, 360, 1.12], [no + 0.6, 960, 380, 1.1], [gas, 980, 600, 1.2], [ira, 1000, 700, 1.3]]);
  const back2 = t > ira - 0.35;
  const vb = fly(t, [[ira - 0.35, 900, 540, 1.16], [writes, 880, 560, 1.24], [LE(8) + 0.7, 860, 560, 1.28]]);
  return (
    <g>
      <Paint />
      {into < 1 && (
        <Office
          t={t}
          v={vo}
          behind={
            <g>
              <g transform={`translate(1060 560) scale(${doorS}) translate(-1060 -560)`}>
                <Door t={t} x={1060} y={560} r={250} open={open} name="JUPITER" plate={TANGERINE} id="dj" glow="#ffe8c8">
                  <rect x={-300} y={-300} width={600} height={600} fill="#fff0d8" />
                  {[-150, -70, 10, 90, 170].map((y, i) => (
                    <rect key={i} x={-300} y={y} width={600} height={34} fill={i % 2 ? '#e8a878' : '#f8d8b0'} />
                  ))}
                </Door>
              </g>
              <Agent t={t} id={t > jup ? 'agent_present' : 'agent_smile'} x={t > jup ? 560 : 640} y={1180} gh={820} mood={t > jup ? 'happy2' : 'sly'} lx={0.6} a={t < jup ? sn(t, 0.9) * 3 + 3 : 0} shadow={0} />
            </g>
          }
          front={<LyingThermo t={t} x={1260} y={872} a={-78} tag={0} />}
        />
      )}
      {into < 1 && (
        <Layer v={vo}>
          <Ira t={t} id="ira_stand" x={1700} y={1110} gh={720} mood={t > jup ? 'sly' : 'sour'} lx={-0.9} ly={-0.2} />
        </Layer>
      )}
      <Iris id="i8" x={proj(vo, 1060, 560)[0]} y={proj(vo, 1060, 560)[1]} p={back2 ? 0 : into} c="#ffe8c8">
        <g>
          <Place id="jupiter" v={vj} d={1} />
          <Motes t={t} n={24} c="#fff6e8" o={0.6} r={4} vx={40} vy={-6} />
          <Layer v={vj}>
            {fq < 0.97 && (
              <g>
                <Agent t={t} id={t > no ? 'agent_sweat' : 'agent_present'} x={drop(780, 560)[0]} y={drop(780, 560)[1]} gh={480 * (1 - fq * 0.92)} mood={t > no ? 'shock' : 'happy2'} lx={0.2} ly={t > no ? 1 : 0} bubble shadow={0} a={fq * 300} />
                <Ira t={t} id="ira_stand" x={drop(1150, 560)[0] + 60 * fq} y={drop(1150, 560)[1]} gh={440 * (1 - fq * 0.92)} mood={t > no ? 'shock' : 'sly'} lx={-0.3} ly={t > no ? 1 : 0} bubble shadow={0} a={-fq * 340} />
              </g>
            )}
            {t > no - 0.2 && t < no + 0.55 &&
              [780, 1150].map((x, i) => (
                <g key={i} opacity={pr(t, no - 0.2, no)}>
                  <path d={`M${x - 80} 575q80 26 160 0`} stroke={INK} strokeWidth={5} strokeDasharray="10 12" fill="none" />
                  <Txt x={x} y={640} s={60} c={INK}>
                    ?
                  </Txt>
                </g>
              ))}
            <Poof t={t} a={gas + 1.25} x={1000} y={800} r={120} n={10} c="#fff6e8" />
          </Layer>
          <Pop t={t} a={no} b={gas - 0.1} x={960} y={200} s={110} c={TANGERINE}>
            no floor
          </Pop>
          <Pop t={t} a={gas} b={ira - 0.4} x={960} y={200} s={110} c={PEARL}>
            all gas
          </Pop>
        </g>
      </Iris>
      {back2 && (
        <g>
          <Office
            t={t}
            v={vb}
            behind={
              <g>
                <Agent t={t} id="agent_sweat" x={1480} y={1180} gh={820} mood="worry" lx={-0.6} sweat={0.6} shadow={0} />
                {[0, 1, 2].map((i) => (
                  <ellipse key={i} cx={1440 + i * 40 + sn(t, 2, i) * 6} cy={300 - i * 14} rx={60 - i * 10} ry={26} fill="#fff6e8" stroke="#e8b080" strokeWidth={3} opacity={0.95} />
                ))}
              </g>
            }
          />
          <Layer v={vb}>
            <Ira t={t} id="ira_write" x={1050} y={1130} gh={720} mood="sour" ly={0.8} lx={-0.2} />
          </Layer>
          <Notebook t={t} x={520} y={540} s={1.05} a={-4} title="JUPITER" rows={[['no floor.', nof]]} />
          {t > nof + 0.4 && <path d={`M300 ${486}H${300 + 210 * pr(t, nof + 0.4, nof + 0.8)}`} stroke="#e0283c" strokeWidth={10} strokeLinecap="round" transform="rotate(-4 520 540)" />}
        </g>
      )}
    </g>
  );
};

/* the list Ira keeps from here on */
const LIST = () => [
  ['1  distance', wd(9, 'One')],
  ['2  size', wd(10, 'two')],
  ['3  air', wd(11, 'Three')],
  ['4  a guard', wd(12, 'Four')],
] as [string, number][];

/* a drop of water with a face: liquid, boiling, or frozen */
const Drop: React.FC<{t: number; x: number; y: number; r?: number; state: 'ok' | 'boil' | 'ice'; seed?: number}> = ({t, x, y, r = 40, state, seed = 0}) => (
  <g transform={`translate(${x} ${y + (state === 'ok' ? sn(t, 1.2, seed) * 6 : 0)}) translate(${state === 'ice' ? Math.sin(t * 40) * 2 : 0} 0)`}>
    {state === 'ice' ? (
      <g>
        <rect x={-r} y={-r} width={r * 2} height={r * 2} rx={r * 0.25} fill="#e6f8ff" stroke={INK} strokeWidth={4} />
        <path d={`M${-r * 0.7} ${-r * 0.6}L${-r * 0.2} ${-r * 0.75}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        <PFace t={t} r={r} mood="worry" seed={seed} skin="#e6f8ff" />
      </g>
    ) : (
      <g>
        <path d={`M0 ${-r * 1.5}Q${r * 1.1} ${-r * 0.1} ${r} ${r * 0.3}A${r} ${r} 0 1 1 ${-r} ${r * 0.3}Q${-r * 1.1} ${-r * 0.1} 0 ${-r * 1.5}Z`} fill={state === 'boil' ? '#9fd8ff' : '#5fb8ff'} stroke={INK} strokeWidth={4} />
        <ellipse cx={-r * 0.4} cy={-r * 0.2} rx={r * 0.18} ry={r * 0.3} fill="#fff" opacity={0.7} />
        <g transform={`translate(0 ${r * 0.3})`}>
          <PFace t={t} r={r} mood={state === 'boil' ? 'shock' : 'happy2'} seed={seed} skin="#5fb8ff" />
        </g>
        {state === 'boil' && <Steam t={t} x={0} y={-r * 1.4} s={0.7} />}
      </g>
    )}
  </g>
);

/* 9  So she makes her own list ... That distance is called the habitable zone. */
const SUNC: [number, number] = [-420, 560];
const orb = (r: number, deg: number): [number, number] => [SUNC[0] + Math.cos((deg * Math.PI) / 180) * r, SUNC[1] + Math.sin((deg * Math.PI) / 180) * r];
const S9: React.FC<T> = ({t}) => {
  const makes = wd(9, 'makes'),
    one = wd(9, 'One'),
    near = wd(9, 'near'),
    far = wd(9, 'far'),
    water = wd(9, 'water'),
    hab = wd(9, 'habitable');
  const shotB = t > one + 0.4;
  const va = fly(t, [[L(9) - 0.6, 860, 560, 1.28], [one, 900, 560, 1.3]]);
  const flip = pr(t, makes - 0.1, makes + 0.5, eio);
  const v = fly(t, [[one + 0.4, 520, 560, 1.4], [near + 0.4, 480, 560, 1.36], [far - 0.3, 900, 560, 1.18], [far + 0.3, 1220, 560, 1.36], [water - 0.1, 1100, 560, 1.3], [water + 0.6, 860, 560, 1.4], [hab - 0.6, 900, 560, 1.12], [LE(9) + 0.7, 940, 560, 1.06]]);
  const zone = pr(t, water + 0.6, hab, eo);
  return (
    <g>
      <Paint />
      {!shotB && (
        <g>
          <Office t={t} v={va} behind={<Agent t={t} id="agent_sweat" x={1500} y={1180} gh={820} mood="calm" lx={-0.6} shadow={0} />} />
          <Layer v={va}>
            <Ira t={t} id="ira_write" x={1080} y={1130} gh={720} mood="sly" ly={0.8} lx={-0.2} />
          </Layer>
          <g transform={`translate(520 540) scale(${Math.abs(Math.cos(flip * Math.PI))} 1) translate(-520 -540)`}>
            <Notebook t={t} x={520} y={540} s={1.05} a={-4} title={flip > 0.5 ? 'A HOME' : 'JUPITER'} rows={flip > 0.5 ? LIST().slice(0, 1) : [['no floor.', 0]]} />
          </g>
        </g>
      )}
      {shotB && (
        <g>
          <Space t={t} v={v} id="orbit" d={1} />
          <Layer v={v}>
            {[720, 940, 1260, 1620].map((r, i) => (
              <path key={i} d={`M${orb(r, -32)[0]} ${orb(r, -32)[1]}A${r} ${r} 0 0 1 ${orb(r, 32)[0]} ${orb(r, 32)[1]}`} stroke="#ffffff" strokeWidth={3} strokeDasharray="10 14" fill="none" opacity={0.6} />
            ))}
            {zone > 0 && (
              <g opacity={zone}>
                <path d={`M${orb(1260, -34)[0]} ${orb(1260, -34)[1]}A1260 1260 0 0 1 ${orb(1260, 34)[0]} ${orb(1260, 34)[1]}`} stroke={MINT} strokeWidth={250 * zone} fill="none" opacity={0.35 + 0.08 * sn(t, 1.1)} />
                <path d={`M${orb(1140, -34)[0]} ${orb(1140, -34)[1]}A1140 1140 0 0 1 ${orb(1140, 34)[0]} ${orb(1140, 34)[1]}`} stroke="#c8ffe9" strokeWidth={5} fill="none" />
                <path d={`M${orb(1380, -34)[0]} ${orb(1380, -34)[1]}A1380 1380 0 0 1 ${orb(1380, 34)[0]} ${orb(1380, 34)[1]}`} stroke="#c8ffe9" strokeWidth={5} fill="none" />
              </g>
            )}
            <Planet t={t} kind="mercury" x={orb(720, -9)[0]} y={orb(720, -9)[1]} r={52} mood={t > near ? 'shock' : 'calm'} lx={-0.5} />
            <Planet t={t} kind="venus" x={orb(940, 9)[0]} y={orb(940, 9)[1]} r={74} mood={t > near ? 'worry' : 'calm'} seed={2} lx={-0.5} />
            <Planet t={t} kind="earth" x={orb(1260, -4)[0]} y={orb(1260, -4)[1]} r={78} mood={t > water ? 'happy' : 'happy2'} seed={3} />
            <Planet t={t} kind="mars" x={orb(1620, 8)[0]} y={orb(1620, 8)[1]} r={62} mood={t > far ? 'worry' : 'calm'} seed={6} />
            <Drop t={t} x={orb(720, -9)[0] + 20} y={orb(720, -9)[1] - 130} r={30} state="boil" seed={1} />
            <Drop t={t} x={orb(940, 9)[0] + 30} y={orb(940, 9)[1] - 150} r={32} state="boil" seed={2} />
            <Drop t={t} x={orb(1260, -4)[0] + 10} y={orb(1260, -4)[1] - 160} r={36} state="ok" seed={3} />
            <Drop t={t} x={orb(1620, 8)[0] + 10} y={orb(1620, 8)[1] - 140} r={32} state="ice" seed={4} />
          </Layer>
          <Pop t={t} a={near} b={far - 0.3} x={560} y={980} s={84} c={TANGERINE}>
            too hot
          </Pop>
          <Pop t={t} a={far} b={water - 0.2} x={1320} y={980} s={84} c="#bfe0ff">
            too cold
          </Pop>
          <Pop t={t} a={water + 0.2} b={hab - 0.3} x={900} y={980} s={84} c={MINT}>
            liquid water
          </Pop>
          <Pop t={t} a={hab} x={900} y={980} s={96} c={MINT}>
            habitable zone
          </Pop>
          <NotToScale x={1820} y={60} />
        </g>
      )}
    </g>
  );
};

/* a picnic table on the Moon */
const Picnic: React.FC<{t: number; x: number; y: number; pour: number; boil: number}> = ({t, x, y, pour, boil}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cy={8} rx={250} ry={20} fill="#2a2a6a" opacity={0.25} />
    <path d="M-170 0L-140 -150M170 0L140 -150" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M-170 0L-140 -150M170 0L140 -150" stroke="url(#pChrome)" strokeWidth={8} strokeLinecap="round" />
    <path d="M-230 -150H230L210 -110H-210Z" fill={PEARL} stroke={INK} strokeWidth={5} />
    <path d="M-230 -150H230L222 -134H-222Z" fill="url(#pCoral)" />
    {[-150, -60, 30, 120].map((cx, i) => (
      <rect key={i} x={cx} y={-150} width={40} height={40} fill={CORAL} opacity={0.35} />
    ))}
    {/* teapot */}
    <g transform={`translate(-80 -150) rotate(${-pour * 40})`}>
      <ellipse cy={-40} rx={50} ry={40} fill="url(#pMint)" stroke={INK} strokeWidth={5} />
      <path d="M45 -50Q80 -60 86 -88" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M45 -50Q80 -60 86 -88" stroke={MINT} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M-46 -60Q-80 -50 -46 -20" stroke={INK} strokeWidth={7} fill="none" />
      <circle cy={-84} r={10} fill="url(#pLemon)" stroke={INK} strokeWidth={4} />
    </g>
    {/* cup */}
    <g transform="translate(60 -150)">
      <path d="M-30 0Q-36 -50 -36 -54H36Q36 -50 30 0Z" fill={PEARL} stroke={INK} strokeWidth={5} />
      <path d="M36 -44Q56 -40 36 -16" stroke={INK} strokeWidth={6} fill="none" />
      {pour > 0.5 && boil < 1 && <ellipse cy={-50} rx={32} ry={6} fill="#c8803a" opacity={1 - boil} />}
      {boil > 0 &&
        [0, 1, 2, 3, 4].map((i) => {
          const q = ((t * 1.4 + i / 5) % 1) * boil;
          return <circle key={i} cx={sn(t, 0.8, i * 0.2) * 20 + (i - 2) * 8} cy={-60 - q * 260} r={10 + q * 30} fill="#fff" opacity={(1 - q) * 0.9} />;
        })}
    </g>
    {/* a sandwich that floats a little */}
    <g transform={`translate(160 ${-162 - boil * 20 * Math.abs(sn(t, 2))}) rotate(${boil * 10})`}>
      <path d="M-34 0L0 -30L34 0Z" fill="#ffe0a0" stroke={INK} strokeWidth={4} />
      <path d="M-30 -4H30" stroke="#5fc85a" strokeWidth={6} />
    </g>
  </g>
);
/* Earth and its blue skin of air, with arms that hug it */
const Hugger: React.FC<{t: number; x: number; y: number; r: number; hug: number}> = ({t, x, y, r, hug}) => (
  <g>
    <circle cx={x} cy={y} r={r * 1.22} fill="#7fc8ff" opacity={0.35 + 0.05 * sn(t, 1.3)} />
    <circle cx={x} cy={y} r={r * 1.22} fill="none" stroke="#e8f8ff" strokeWidth={5} opacity={0.9} />
    {[...Array(10)].map((_, i) => {
      const g = (i / 10) * Math.PI * 2 + t * 0.3;
      return <AirM key={i} t={t} x={x + Math.cos(g) * r * 1.12} y={y + Math.sin(g) * r * 1.12} r={14} seed={i} mood="happy2" />;
    })}
    <Planet t={t} kind="earth" x={x} y={y} r={r} mood={hug > 0.5 ? 'happy' : 'happy2'} seed={3} />
    {[-1, 1].map((d) => (
      <g key={d} opacity={cl(hug * 2)}>
        <path d={`M${x + d * r * 0.85} ${y + r * 0.3}Q${x + d * r * (1.5 - 0.3 * hug)} ${y - r * 0.2} ${x + d * r * (1.0 - 0.2 * hug)} ${y - r * (0.95 + 0.1 * hug)}`} stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d={`M${x + d * r * 0.85} ${y + r * 0.3}Q${x + d * r * (1.5 - 0.3 * hug)} ${y - r * 0.2} ${x + d * r * (1.0 - 0.2 * hug)} ${y - r * (0.95 + 0.1 * hug)}`} stroke="#5fc85a" strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={x + d * r * (1.0 - 0.2 * hug)} cy={y - r * (0.95 + 0.1 * hug)} r={12} fill="#fff" stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);

/* 10  But the Moon is just as far from the Sun as we are ... Heavy enough to hold on to an atmosphere. */
const S10: React.FC<T> = ({t}) => {
  const moon = wd(10, 'Moon'),
    far = wd(10, 'far'),
    nobody = wd(10, 'nobody'),
    lunch = wd(10, 'lunch'),
    two = wd(10, 'two'),
    size = wd(10, 'size'),
    heavy = wd(10, 'Heavy'),
    atm = wd(10, 'atmosphere');
  const shotB = t > two - 0.4;
  const v = fly(t, [[L(10) - 0.6, 960, 700, 1.3], [moon, 960, 640, 1.12], [far, 1040, 560, 1.06], [nobody, 980, 715, 1.28], [lunch + 0.5, 980, 720, 1.34], [two - 0.4, 980, 700, 1.2]]);
  const vb = fly(t, [[two - 0.4, 960, 600, 1.12], [size, 960, 470, 1.06], [heavy, 960, 460, 1.08], [LE(10) + 0.7, 980, 460, 1.12]]);
  const pour = pr(t, nobody - 0.3, nobody + 0.3);
  const boil = pr(t, lunch - 0.1, lunch + 0.5);
  return (
    <g>
      <Paint />
      {!shotB && (
        <g>
          <Space t={t} v={v} id="moonview" />
          <Layer v={v}>
            <Glow x={1500} y={250} r={260} c="#bfe6ff" o={0.7} />
            <Planet t={t} kind="earth" x={1500} y={250} r={120} mood="happy2" seed={3} lx={-0.6} ly={0.5} />
            {t > far - 0.3 &&
              [250, 640].map((y, i) => {
                const q = pr(t, far - 0.3 + i * 0.15, far + 0.5 + i * 0.15, eo) * (1 - pr(t, nobody, nobody + 0.5));
                return <path key={i} d={`M-60 ${y}H${-60 + q * (i ? 1400 : 1360)}`} stroke={LEMON} strokeWidth={10} strokeDasharray="30 20" strokeDashoffset={-t * 120} opacity={0.75 * (q > 0 ? 1 : 0)} strokeLinecap="round" />;
              })}
            <Picnic t={t} x={960} y={1010} pour={pour} boil={boil} />
            <Agent t={t} id={t > lunch + 0.3 ? 'agent_sweat' : 'agent_present'} x={560} y={1040} gh={600} mood={t > lunch + 0.3 ? 'worry' : 'happy2'} lx={0.6} ly={0.3} bubble />
            <Ira t={t} id="ira_check" x={1400} y={1040} gh={570} mood={t > lunch ? 'sour' : 'calm'} lx={-0.7} bubble />
          </Layer>
          <Pop t={t} a={far} b={nobody - 0.2} x={880} y={80} s={62} c={LEMON}>
            same distance from the Sun
          </Pop>
        </g>
      )}
      {shotB && (
        <g>
          <Space t={t} v={vb} id="moonview" />
          <Layer v={vb}>
            <Planet t={t} kind="moon" x={720} y={330} r={70} mood="worry" seed={9} />
            {[...Array(6)].map((_, i) => {
              const a0 = two + i * 0.4,
                q = ((t - a0) / 2.4) % 1;
              if (t < a0) return null;
              const g = -Math.PI / 2 + (i - 2.5) * 0.5;
              return <AirM key={i} t={t} x={720 + Math.cos(g) * (90 + q * 300)} y={330 + Math.sin(g) * (90 + q * 300)} r={20} seed={i} wave={1} mood="happy2" />;
            })}
            <Hugger t={t} x={1200} y={350} r={140} hug={pr(t, heavy, heavy + 0.6, back)} />
            <Picnic t={t} x={960} y={1010} pour={0} boil={1} />
            <Agent t={t} id="agent_sweat" x={300} y={1050} gh={480} mood="calm" lx={0.6} ly={-0.8} bubble />
            <Ira t={t} id="ira_stand" x={1680} y={1050} gh={460} mood="sly" lx={-0.6} ly={-0.8} bubble />
          </Layer>
          <Plate t={t} x={proj(vb, 720, 470)[0]} y={proj(vb, 720, 470)[1]} c="#e6ecf4">
            too small
          </Plate>
          <Point t={t} a={atm - 0.2} x={proj(vb, 1200 + 140 * 1.22 * 0.7, 350 - 140 * 1.22 * 0.7)[0]} y={proj(vb, 1200 + 140 * 1.22 * 0.7, 350 - 140 * 1.22 * 0.7)[1]} dx={170} dy={-60} s={42}>
            atmosphere
          </Point>
          <Notebook t={t} x={280} y={200} s={0.5} a={-6} rows={LIST().slice(0, 2)} />
        </g>
      )}
    </g>
  );
};

/* the air of the Earth as a layered cake on a stand */
const Cake: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={170} ry={16} fill="#3a2a7a" opacity={0.25} />
    <path d="M-30 0L-14 -60H14L30 0Z" fill="url(#pChrome)" stroke={INK} strokeWidth={5} />
    <ellipse cy={-62} rx={170} ry={22} fill="url(#pChrome)" stroke={INK} strokeWidth={5} />
    {/* oxygen layer: thick, mint, full of bubbles */}
    <path d="M-150 -70V-210Q0 -236 150 -210V-70Q0 -44 -150 -70Z" fill="url(#pMint)" stroke={INK} strokeWidth={5} />
    {[...Array(9)].map((_, i) => (
      <circle key={i} cx={-120 + i * 30} cy={-100 - ((t * 30 + i * 37) % 90)} r={8 + (i % 3) * 3} fill="#e8fff6" stroke="#2aa07a" strokeWidth={2} opacity={0.9} />
    ))}
    {/* carbon dioxide: a thin warm stripe */}
    <path d="M-150 -210V-236Q0 -262 150 -236V-210Q0 -236 -150 -210Z" fill="url(#pCoral)" stroke={INK} strokeWidth={4} />
    {/* whipped cream sky */}
    <path d="M-150 -236V-300Q0 -330 150 -300V-236Q0 -262 -150 -236Z" fill="#d8f0ff" stroke={INK} strokeWidth={4} />
    <ellipse cy={-302} rx={150} ry={26} fill="#eef9ff" stroke={INK} strokeWidth={4} />
    {/* the ozone parasol on top */}
    <g transform={`translate(30 -320) rotate(${-8 + sn(t, 2.6) * 3})`}>
      <path d="M0 0V-150" stroke={INK} strokeWidth={6} />
      <path d="M-110 -130Q0 -230 110 -130Q82 -142 55 -128Q27 -142 0 -128Q-27 -142 -55 -128Q-82 -142 -110 -130Z" fill="#a070ff" stroke={INK} strokeWidth={5} />
      <path d="M-55 -128Q-40 -190 0 -200M55 -128Q40 -190 0 -200" stroke="#d8c0ff" strokeWidth={5} fill="none" />
      <circle cy={-204} r={8} fill="url(#pLemon)" stroke={INK} strokeWidth={3} />
    </g>
  </g>
);

/* 11  Three. The right air ... to stop the Sun's harmful ultraviolet rays. */
const S11: React.FC<T> = ({t}) => {
  const three = wd(11, 'Three'),
    oxy = wd(11, 'Oxygen'),
    carbon = wd(11, 'carbon'),
    high = wd(11, 'high'),
    ozone = wd(11, 'ozone'),
    stop = wd(11, 'stop'),
    uv = wd(11, 'ultraviolet');
  const shotB = t > high - 0.2;
  const va = fly(t, [[L(11) - 0.6, 960, 600, 1.1], [oxy, 910, 640, 1.18], [carbon, 900, 620, 1.21], [high - 0.2, 900, 540, 1.24]]);
  const vb = fly(t, [[high - 0.2, 1100, 900, 1.3], [ozone, 1000, 640, 1.1], [stop, 940, 600, 1.06], [LE(11) + 0.7, 920, 580, 1.1]]);
  const breathe = pr(t, oxy, oxy + 0.5) * (1 - pr(t, oxy + 0.8, oxy + 1.4));
  const E: [number, number, number] = [1450, 1350, 700];
  return (
    <g>
      <Paint />
      {!shotB && (
        <g>
          <Office
            t={t}
            v={va}
            behind={<Agent t={t} id="agent_present" x={430} y={1180} gh={820} mood="happy2" lx={0.5} ly={0.4} shadow={0} />}
            front={
              <g>
                <Cake t={t} x={930} y={880} s={1.1} />
                <LyingThermo t={t} x={1260} y={872} a={-78} tag={0} />
              </g>
            }
          />
          <Layer v={va}>
            <g transform={`translate(1540 1110) scale(${1 + breathe * 0.03} ${1 + breathe * 0.02}) translate(-1540 -1110)`}>
              <Ira t={t} id="ira_stand" x={1540} y={1110} gh={720} mood={breathe > 0.3 ? 'happy' : 'calm'} lx={-0.8} ly={0.3} />
            </g>
          </Layer>
          <Point t={t} a={oxy} b={carbon - 0.1} x={proj(va, 860, 760)[0]} y={proj(va, 860, 760)[1]} dx={-260} dy={-60} s={42}>
            oxygen
          </Point>
          <Point t={t} a={carbon} b={high - 0.2} x={proj(va, 1060, 630)[0]} y={proj(va, 1060, 630)[1]} dx={222} dy={-80} s={42}>
            carbon dioxide
          </Point>
          <Notebook t={t} x={1450} y={190} s={0.5} a={5} rows={LIST().slice(0, 3)} />
        </g>
      )}
      {shotB && (
        <g>
          <Space t={t} v={vb} id="orbit" />
          <Layer v={vb}>
            <circle cx={E[0]} cy={E[1]} r={E[2] + 120} fill="#a070ff" opacity={0.16 + 0.05 * sn(t, 1.4)} />
            <circle cx={E[0]} cy={E[1]} r={E[2] + 120} fill="none" stroke="#c8a8ff" strokeWidth={22} opacity={0.6 + 0.2 * sn(t, 0.9)} />
            <circle cx={E[0]} cy={E[1]} r={E[2] + 60} fill="#9fd8ff" opacity={0.35} />
            <Planet t={t} kind="earth" x={E[0]} y={E[1]} r={E[2]} mood={null} seed={3} spin={0.2} />
            {/* land on the great curve of the Earth */}
            <clipPath id="earth11">
              <circle cx={E[0]} cy={E[1]} r={E[2]} />
            </clipPath>
            <g clipPath="url(#earth11)">
              {[[900, 760, 1.6], [1250, 690, 1.2], [1650, 700, 1.8], [1900, 820, 1.3]].map(([x, y, k], i) => (
                <path key={i} transform={`translate(${x} ${y}) scale(${k})`} d="M-60 -20Q-20 -60 30 -40Q80 -20 60 20Q30 50 -20 40Q-80 20 -60 -20Z" fill="#5fc85a" stroke="#2f8a3a" strokeWidth={3} />
              ))}
              {[0, 1, 2].map((i) => (
                <ellipse key={i} cx={((t * 20 + i * 500) % 1600) + 600} cy={740 + i * 50} rx={140} ry={18} fill="#fff" opacity={0.8} />
              ))}
            </g>
            {/* visible light passes through to the ground; ultraviolet bounces off the ozone */}
            {(() => {
              const hit = (x0: number, y0: number, dx: number, dy: number, R: number) => {
                const fx = x0 - E[0],
                  fy = y0 - E[1],
                  b = fx * dx + fy * dy,
                  c = fx * fx + fy * fy - R * R,
                  s0 = -b - Math.sqrt(Math.max(0, b * b - c));
                return [x0 + dx * s0, y0 + dy * s0, s0];
              };
              const N = Math.hypot(1, 0.32),
                dx = 1 / N,
                dy = 0.32 / N;
              const rays: any[] = [];
              [0, 1, 2].forEach((i) => {
                const a0 = stop - 0.6 + i * 0.5,
                  y0 = 330 + i * 150;
                if (t < a0) return;
                const [hx, hy, L0] = hit(140, y0, dx, dy, E[2]);
                const q = ((t - a0) / 1.3) % 1;
                rays.push(<path key={'y' + i} d={`M140 ${y0}L${140 + dx * L0 * q} ${y0 + dy * L0 * q}`} stroke={LEMON} strokeWidth={10} strokeLinecap="round" opacity={0.85} />);
                if (q > 0.9) rays.push(<Glow key={'yg' + i} x={hx} y={hy} r={60} c="#fff6b0" o={1} />);
              });
              [0, 1, 2, 3].forEach((i) => {
                const a0 = ozone + i * 0.45,
                  y0 = 260 + i * 110;
                if (t < a0) return;
                const R = E[2] + 120,
                  [hx, hy, L0] = hit(140, y0, dx, dy, R);
                const nx = (hx - E[0]) / R,
                  ny = (hy - E[1]) / R,
                  dot = dx * nx + dy * ny,
                  rx = dx - 2 * dot * nx,
                  ry = dy - 2 * dot * ny;
                const q = ((t - a0) / 1.7) % 1,
                  inQ = cl(q / 0.6),
                  out = cl((q - 0.6) / 0.4);
                const tipx = q < 0.6 ? 140 + dx * L0 * inQ : hx + rx * 420 * out,
                  tipy = q < 0.6 ? y0 + dy * L0 * inQ : hy + ry * 420 * out;
                const ux = q < 0.6 ? dx : rx,
                  uy = q < 0.6 ? dy : ry;
                const zz = [...Array(9)].map((_, k) => `${k ? 'L' : 'M'}${(tipx - ux * k * 20 - uy * (k % 2 ? -12 : 12)).toFixed(1)} ${(tipy - uy * k * 20 + ux * (k % 2 ? -12 : 12)).toFixed(1)}`).join('');
                rays.push(
                  <g key={'u' + i}>
                    <path d={zz} stroke={INK} strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" />
                    <path d={zz} stroke="#b070ff" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />
                    {q > 0.55 && q < 0.75 && <Glow x={hx} y={hy} r={90} c="#e0c8ff" o={1} />}
                  </g>,
                );
              });
              return rays;
            })()}
          </Layer>
          <Pop t={t} a={ozone} b={uv - 0.1} x={960} y={160} s={96} c="#d0b0ff">
            ozone layer
          </Pop>
          <Pop t={t} a={uv} x={960} y={160} s={86} c="#d0b0ff">
            ultraviolet: stopped
          </Pop>
          <Notebook t={t} x={1720} y={170} s={0.42} a={5} rows={LIST().slice(0, 3)} />
          <NotToScale x={1820} y={1040} />
        </g>
      )}
    </g>
  );
};

/* the guard at the gate: a horseshoe magnet in a cap */
const Guard: React.FC<{t: number; x: number; y: number; s?: number; mood?: any}> = ({t, x, y, s = 1, mood = 'sly'}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.2) * 3})`} strokeLinejoin="round">
    <path d="M-60 0V-90A60 60 0 0 1 60 -90V0H24V-90A24 24 0 0 0 -24 -90V0Z" fill="url(#pCoral)" stroke={INK} strokeWidth={5} />
    <rect x={-62} y={-24} width={40} height={26} fill="url(#pChrome)" stroke={INK} strokeWidth={4} />
    <rect x={22} y={-24} width={40} height={26} fill="url(#pChrome)" stroke={INK} strokeWidth={4} />
    <g transform="translate(0 -98)">
      <PFace t={t} r={46} mood={mood} skin="#ff6f61" />
    </g>
    <path d="M-50 -150Q0 -190 50 -150L56 -138H-56Z" fill={COBALT} stroke={INK} strokeWidth={4} />
    <rect x={-64} y={-142} width={128} height={12} rx={6} fill={INK} />
  </g>
);

/* 12  Four. A guard at the gate ... A magnetic field turns most of them away. */
const S12: React.FC<T> = ({t}) => {
  const four = wd(12, 'Four'),
    guard = wd(12, 'guard'),
    sun = wd(12, 'Sun'),
    dang = wd(12, 'dangerous'),
    mag = wd(12, 'magnetic'),
    turns = wd(12, 'turns');
  const v = fly(t, [[L(12) - 0.6, 1100, 420, 1.3], [guard, 1180, 360, 1.36], [sun, 960, 380, 1.12], [mag - 0.3, 960, 420, 1.08], [mag + 0.6, 960, 520, 1.02], [LE(12) + 0.7, 960, 540, 1.04]]);
  const E: [number, number, number] = [1180, 400, 150];
  const field = pr(t, mag - 0.1, mag + 0.9, eo);
  // the field: loops from pole to pole, in the plane of the screen
  const loops = [1.6, 2.2, 2.9, 3.7];
  const loopPath = (k: number, side: number) => {
    const pts = [...Array(41)].map((_, i) => {
      const th = 0.12 + (i / 40) * (Math.PI - 0.24),
        r = E[2] * k * Math.sin(th) ** 2;
      return [E[0] + side * r * Math.sin(th), E[1] - r * Math.cos(th)];
    });
    return 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
  };
  return (
    <g>
      <Paint />
      <Space t={t} v={v} id="moonview" />
      <Layer v={v}>
        <Glow x={E[0]} y={E[1]} r={E[2] * 2.2} c="#bfe6ff" o={0.7} />
        {field > 0 &&
          loops.map((k) =>
            [-1, 1].map((side) => (
              <g key={k + '-' + side} opacity={field}>
                <path d={loopPath(k, side)} stroke="#ffffff" strokeWidth={16} fill="none" opacity={0.35} strokeLinecap="round" />
                <path d={loopPath(k, side)} stroke={MINT} strokeWidth={6} fill="none" strokeDasharray={`${1400 * field} 2000`} strokeLinecap="round" />
                <path d={loopPath(k, side)} stroke="#fff" strokeWidth={3} fill="none" strokeDasharray="6 40" strokeDashoffset={-t * 60} strokeLinecap="round" />
              </g>
            )),
          )}
        <Planet t={t} kind="earth" x={E[0]} y={E[1]} r={E[2]} mood={t > mag ? 'happy' : t > dang ? 'worry' : 'happy2'} seed={3} lx={-0.7} />
        {t > mag + 0.4 &&
          [-1, 1].map((d) => (
            <g key={d} opacity={pr(t, mag + 0.4, mag + 1)}>
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M${E[0] - 70 + i * 50} ${E[1] + d * (E[2] - 8)}q${10} ${d * -30 - sn(t, 0.9, i * 0.3) * 10} 0 ${d * -60}`} stroke={i % 2 ? '#ff8fd8' : '#7dffb0'} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
              ))}
            </g>
          ))}
        <Guard t={t} x={E[0] - 10} y={E[1] - E[2] + 8} s={0.9 * popIn(t, guard - 0.2)} mood={t > mag ? 'happy2' : 'sly'} />
        {/* particles from the Sun, off to the left */}
        {t > sun &&
          [...Array(10)].map((_, i) => {
            const a0 = sun + i * 0.32,
              q = ((t - a0) / 1.6) % 1;
            if (t < a0) return null;
            const y0 = 140 + rnd(i * 3) * 540,
              protectedNow = t > mag + 0.2;
            const reach = E[0] - E[2] * 3.9;
            let x = mix(-80, E[0] - 60, q),
              y = y0;
            const turned = protectedNow && x > reach;
            if (turned) {
              const f = x - reach,
                side = y0 < E[1] ? -1 : 1;
              x = reach + f * 0.75;
              y = y0 + side * (f * 1.1 + f * f * 0.002);
            }
            return y < -60 || y > 1140 ? null : <Zip key={i} t={t} x={x} y={y} r={26} a={turned ? (y0 < E[1] ? -50 : 50) : 0} seed={i} mood={turned ? 'shock' : 'sour'} />;
          })}
        <Agent t={t} id="agent_sweat" x={420} y={1080} gh={420} mood={t > mag ? 'happy2' : 'worry'} lx={0.6} ly={-0.8} bubble />
        <Ira t={t} id="ira_stand" x={640} y={1080} gh={400} mood={t > mag ? 'happy2' : 'calm'} lx={0.6} ly={-0.8} bubble />
      </Layer>
      <Point t={t} a={dang} b={mag - 0.2} x={proj(v, 300, 400)[0]} y={proj(v, 300, 400)[1]} dx={90} dy={-150} s={40}>
        particles from the Sun
      </Point>
      <Pop t={t} a={mag} x={680} y={150} s={96} c={MINT}>
        magnetic field
      </Pop>
      <Notebook t={t} x={1720} y={900} s={0.42} a={5} rows={LIST()} />
    </g>
  );
};

/* 13  Mr Khanna goes quiet ... the tenants keep turning up the heating. */
const S13: React.FC<T> = ({t}) => {
  const quiet = wd(13, 'quiet'),
    have = wd(13, 'have'),
    blue = wd(13, 'Blue'),
    run = wd(13, 'Running'),
    sec = wd(13, 'Excellent'),
    but = wd(13, 'But'),
    full = wd(13, 'full'),
    ten = wd(13, 'tenants'),
    heat = wd(13, 'heating');
  const WX = 1622,
    WY = 458,
    WR = 170,
    RX = 96;
  const blind = pr(t, have - 0.2, blue - 0.4, (x) => x);
  const inEarth = t > blue - 0.25 && t < but;
  const vo = fly(t, [[L(13) - 0.6, 1200, 560, 1.2], [quiet, 1260, 540, 1.24], [have, 1320, 520, 1.26], [blue - 0.3, 1370, 500, 1.4], [but, 1100, 560, 1.12], [full, 1060, 560, 1.06], [ten - 0.3, 760, 560, 1.1], [ten + 0.3, 560, 560, 1.4], [LE(13) + 0.7, 560, 560, 1.44]]);
  const ve = fly(t, [[blue - 0.25, 1380, 420, 1.4], [run - 0.1, 1300, 420, 1.3], [run + 0.4, 620, 640, 1.34], [sec, 900, 400, 1.1], [but, 960, 400, 1.06]]);
  const glowB = pr(t, have + 0.3, blue - 0.4);
  const dial = pr(t, ten - 0.2, ten + 0.3, back);
  const [px, py] = pinXY(vo, 1, 172, 548);
  return (
    <g>
      <Paint />
      {!inEarth && (
        <g>
          <Office
            t={t}
            v={vo}
            win={
              <g>
                <clipPath id="win13">
                  <ellipse cx={WX} cy={WY} rx={RX} ry={WR} />
                </clipPath>
                <g>
                <g clipPath="url(#win13)">
                  <rect x={WX - WR} y={WY - WR} width={WR * 2} height={WR * 2} fill="#4f8bff" />
                  <Glow x={WX} y={WY} r={200} c="#bfe6ff" o={0.9} />
                  <Planet t={t} kind="earth" x={WX} y={WY - 20} r={80} mood={null} seed={3} spin={0.4} />
                  {/* the dusty blind, rising */}
                  <g transform={`translate(0 ${-blind * WR * 2})`}>
                    <rect x={WX - WR} y={WY - WR} width={WR * 2} height={WR * 2} fill="#b8c2d8" />
                    {[...Array(12)].map((_, i) => (
                      <path key={i} d={`M${WX - WR} ${WY - WR + i * 30 + 15}H${WX + WR}`} stroke="#8f9ab8" strokeWidth={4} />
                    ))}
                    <rect x={WX - 30} y={WY + WR - 26} width={60} height={14} rx={7} fill="url(#pBrass)" stroke={INK} strokeWidth={3} />
                  </g>
                  {t > full - 0.1 && (
                    <g transform={`translate(${WX} ${WY + 90}) scale(${popIn(t, full - 0.1) * 0.62})`}>
                      <rect x={-140} y={-34} width={280} height={68} rx={20} fill="#fff" opacity={0.92} stroke="#ff4f8f" strokeWidth={7} />
                      <Txt x={0} y={12} s={34} c="#ff3f7f">
                        NO VACANCY
                      </Txt>
                    </g>
                  )}
                </g>
                </g>
                {glowB > 0 && <Glow x={WX} y={WY} r={420} c="#9fd8ff" o={glowB * 0.5} />}
              </g>
            }
            behind={<Agent t={t} id={t > full ? 'agent_keys' : t > have ? 'agent_present' : 'agent_sweat'} x={1180} y={1180} gh={820} mood={t > full ? 'worry' : t > have ? 'calm' : 'worry'} lx={t > have ? 0.8 : -0.6} shadow={0} />}
            front={<LyingThermo t={t} x={900} y={880} a={-78} tag={0} />}
          />
          {glowB > 0 && <rect width={1920} height={1080} fill="#7fb8ff" opacity={glowB * 0.16} style={{mixBlendMode: 'screen'}} />}
          <Layer v={vo}>
            <Ira t={t} id="ira_stand" x={560} y={1110} gh={720} mood={t > have + 1 ? 'happy2' : 'calm'} lx={t > ten ? -0.8 : 0.9} ly={-0.2} />
          </Layer>
          {dial > 0 && (
            <g>
              <g transform={`translate(${mix(px, 300, dial)} ${mix(py, 320, dial)}) scale(${dial * 0.8})`}>
                <circle r={230} fill="#fffaf0" stroke={INK} strokeWidth={8} />
                <Dial t={t} x={0} y={10} r={150} v={kf(t, [[ten, 0.45], [heat + 0.6, 0.62], [LE(13) + 1, 0.68]])} hands={pr(t, ten, heat)} />
              </g>
            </g>
          )}
        </g>
      )}
      {inEarth && (
        <g>
          <Place id="earth" v={ve} d={1} />
          <Motes t={t} n={20} c="#ffffff" o={0.5} r={3} />
          <Layer v={ve}>
            {t > run - 0.1 && <Shimmer2 t={t} />}
            {t > sec - 0.1 &&
              [0, 1, 2].map((i) => (
                <path key={i} d={`M-100 ${700 - i * 40}Q960 ${-260 - i * 120} 2020 ${700 - i * 40}`} stroke={MINT} strokeWidth={8} fill="none" opacity={pr(t, sec - 0.1 + i * 0.1, sec + 0.3 + i * 0.1) * (0.6 + 0.2 * sn(t, 0.8, i * 0.3))} strokeDasharray="4 18" strokeLinecap="round" />
              ))}
          </Layer>
          <Pop t={t} a={blue} b={run - 0.1} x={960} y={170} s={96} c={COBALT}>
            blue
          </Pop>
          <Pop t={t} a={run} b={sec - 0.1} x={960} y={170} s={96} c={PEARL}>
            running water
          </Pop>
          <Pop t={t} a={sec} b={but} x={960} y={170} s={96} c={MINT}>
            excellent security
          </Pop>
        </g>
      )}
    </g>
  );
};
/* light glancing on the sea and in the falls of the earth painting */
const Shimmer2: React.FC<T> = ({t}) => (
  <g>
    {[...Array(26)].map((_, i) => {
      const x = 1120 + rnd(i) * 700,
        y = 330 + rnd(i * 3) * 300,
        l = Math.abs(sn(t, 1.6 + rnd(i), rnd(i * 7)));
      return <rect key={i} x={x - 30 * l} y={y} width={60 * l} height={4} rx={2} fill="#fff" opacity={0.8 * l} />;
    })}
    {[...Array(14)].map((_, i) => {
      const q = (t * 0.9 + rnd(i)) % 1;
      return <rect key={'f' + i} x={640 + rnd(i * 5) * 100} y={420 + q * 180} width={5} height={40} rx={2} fill="#fff" opacity={0.7 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

/* 14  Ira stands at the door for a long time ... I would like to speak to the other tenants. */
const S14: React.FC<T> = ({t}) => {
  const stands = wd(14, 'stands'),
    long = wd(14, 'long'),
    gives = wd(14, 'gives'),
    keys = wd(14, 'keys'),
    others = wd(14, 'others'),
    thisO = wd(14, 'This'),
    speak = wd(14, 'speak'),
    tenants = wd(14, 'tenants');
  const outside = t > thisO - 0.5;
  const vo = fly(t, [[L(14) - 0.6, 900, 560, 1.12], [long, 860, 560, 1.2], [gives, 1000, 600, 1.16], [keys, 1100, 560, 1.28], [others + 0.4, 1060, 560, 1.32]]);
  const ve = fly(t, [[thisO - 0.5, 700, 760, 1.4], [thisO + 0.5, 760, 720, 1.3], [speak, 820, 700, 1.28], [tenants + 0.6, 900, 640, 1.16], [LE(14) + 3, 1000, 560, 1.06], [LE(14) + 9, 1060, 520, 1.03]]);
  const toss = pr(t, gives + 0.2, keys + 0.3, lin);
  const [hx, hy] = handAt('agent_keys', 1460, 1180, 820);
  const kx = mix(1010, hx + 10, toss),
    ky = mix(820, hy + 40, toss) - Math.sin(toss * Math.PI) * 300;
  const clock = (t - stands) * 1.8;
  return (
    <g>
      <Paint />
      {!outside && (
        <g>
          <Office
            t={t}
            v={vo}
            behind={
              <g>
                <Door t={t} x={700} y={560} r={220} open={1} name="EARTH" plate={MINT} id="de" glow="#bfe6ff">
                  <Mini t={t} />
                </Door>
                {/* a wall clock whose hands spin: time passes */}
                <g transform="translate(1180 300)">
                  <circle r={56} fill={PEARL} stroke={INK} strokeWidth={6} />
                  <path d={`M0 0L${Math.sin(clock) * 40} ${-Math.cos(clock) * 40}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
                  <path d={`M0 0L${Math.sin(clock / 12) * 26} ${-Math.cos(clock / 12) * 26}`} stroke={CORAL} strokeWidth={8} strokeLinecap="round" />
                  <circle r={6} fill={INK} />
                </g>
                <Agent t={t} id={t > keys ? 'agent_keys' : 'agent_sweat'} x={1460} y={1180} gh={820} mood={t > keys + 0.2 ? 'shock' : t > long ? 'worry' : 'calm'} lx={-0.8} shut={t > long - 0.3 && t < gives ? 0.5 : 0} shadow={0} />
              </g>
            }
            front={<LyingThermo t={t} x={1150} y={872} a={-78} tag={0} />}
          />
          <Layer v={vo}>
            <Ira t={t} id="ira_stand" x={900} y={1110} gh={720} mood={t > gives ? 'sly' : 'calm'} lx={t > gives ? 0.9 : -0.9} ly={-0.1} />
            {t > gives + 0.2 && toss < 1 && <Keys t={t} x={kx} y={ky} s={0.9} a={toss * 540} />}
            {toss >= 1 && <Keys t={t} x={hx + 10} y={hy + 40} s={0.9} a={10} />}
          </Layer>
          <Glow x={proj(vo, 700, 560)[0]} y={proj(vo, 700, 560)[1]} r={420} c="#dff4ff" o={0.35} />
          <Pop t={t} a={long} b={gives - 0.1} x={960} y={1000} s={70} c={PEARL}>
            a long time
          </Pop>
        </g>
      )}
      {outside && (
        <g>
          <Place id="earth" v={ve} d={1} />
          <Motes t={t} n={24} c="#ffffff" o={0.55} r={3} vx={14} vy={-8} />
          <Layer v={ve}>
            <Shimmer2 t={t} />
            {[0, 1, 2].map((i) => {
              const x = ((t * (40 + i * 12) + i * 600) % 2200) - 100,
                y = 200 + i * 60 + sn(t, 2, i) * 20,
                f = Math.sin(t * 9 + i) * 8;
              return <path key={i} d={`M${x - 16} ${y - f}Q${x - 8} ${y - 6} ${x} ${y}Q${x + 8} ${y - 6} ${x + 16} ${y - f}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />;
            })}
            {/* the door she came through, standing on the hill */}
            <g transform="translate(1500 1010) scale(0.9)">
              <Door t={t} x={0} y={-250} r={220} open={1} name="" plate={MINT} id="de2" glow="#fff3d0">
                <rect x={-300} y={-300} width={600} height={600} fill="#fff6e0" />
              </Door>
            </g>
            <Agent t={t} id="agent_sweat" x={1520} y={1060} gh={520} mood={t > speak ? 'shock' : 'worry'} lx={-0.8} sweat={t > speak ? 1 : 0} />
            <Ira t={t} id="ira_stand" x={760} y={1070} gh={600} mood={t > speak ? 'sly' : 'happy2'} lx={t > speak ? 0.8 : -0.2} ly={t > speak ? 0 : -0.3} />
          </Layer>
          <Recap
            t={t}
            a={LE(14) + 1.4}
            rows={['Venus is hottest: thick CO2 traps the heat.', 'Right distance: the habitable zone.', 'Right size: gravity holds an atmosphere.', 'Right air: oxygen, a little CO2, ozone.', 'A magnetic field turns particles away.']}
          />
        </g>
      )}
    </g>
  );
};
/* the earth painting, small, seen through a door */
const Mini: React.FC<T> = ({t}) => (
  <g transform="scale(0.38) translate(-960 -540)">
    <Place id="earth" v={{cx: 960, cy: 540, z: 1}} d={1} />
  </g>
);

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#bfe0ff', 960, 540]},
  {C: S4, k: 'cut'},
  {C: S5, k: 'dis'},
  {C: S6, from: ['#ff9a6a', 1300, 700]},
  {C: S7, k: 'dis'},
  {C: S8, from: ['#ffe8c8', 960, 540]},
  {C: S9, k: 'cut'},
  {C: S10, from: ['#bfe0ff', 960, 300]},
  {C: S11, from: ['#c8ffe9', 960, 540]},
  {C: S12, from: ['#b070ff', 960, 300]},
  {C: S13, from: ['#bfe6ff', 1180, 500]},
  {C: S14, k: 'dis'},
];
