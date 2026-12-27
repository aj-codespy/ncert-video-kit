// "Why Does a Magnet Do Nothing Until You Move It?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Layer, Pic, Place, Poof, Pop, Rays, Recap, Sparks, Spark, Streaks, Tag, Txt, back, cl, ei, eio, eo, fly, knock, mix, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {CROWD, BLUE, Bike, Bubble, Bulb, Car, Clock, Close, Coat, DESK, Door, Field, Graph, Guest, Hall, Holder, INK, Kid, Magnet, Mug, NAVY, PHI, Paint, Plate, onPlace, Push, RED, RIGS, RIGY, Revolve, Rig, RingRun, Room, Samosa, Shade, Sofa, Spin, Table, Till, Turbine, Cake, Zzz, at, glow, popIn, popUp, Greek, rate, ringing, Scarf, struck, turned, through, type Feel, type Path} from './cast';

type T = {t: number};
const lin = (x: number) => x,
  still: Path = () => 0;
/** words on screen for a bright film: strong colour, white edge */
const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = (p) => <Pop edge="#ffffff" c={NAVY} {...p} />;
/** a neat white card with one line of small print */
const Note: React.FC<{t: number; a: number; b: number; x: number; y: number; s?: number; w: number; children: string}> = ({t, a, b, x, y, s = 34, w, children}) => {
  const p = pr(t, a, a + 0.35, eo) * (1 - pr(t, b - 0.25, b));
  return p <= 0 ? null : (
    <g opacity={p} transform={`translate(${x} ${y + (1 - p) * 20})`}>
      <rect x={-w / 2} y={-s} width={w} height={s * 1.9} rx={s * 0.95} fill="#fffdf6" stroke={NAVY} strokeWidth={4} />
      <Txt x={0} y={s * 0.32} s={s} c={NAVY}>
        {children}
      </Txt>
    </g>
  );
};
/** a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = GOLD}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );
/** which shot are we in? */
const shot = (t: number, cuts: number[]) => cuts.filter((c) => t >= c).length;

/* the sofa, very close, with his project under it */
const UX = 960,
  UY = 1000;
const Under: React.FC<{t: number; v: View; feel?: Feel; mood?: any; lx?: number; ly?: number; shut?: number; pull?: number; bulb?: Feel; children?: any; hat?: number}> = ({t, v, feel = 'sleep', mood = 'happy2', lx = 0.6, ly = 0, shut = 0, pull = 0, bulb, children, hat = 0}) => (
  <g>
    <Place id="party_blur" v={v} d={0.4} />
    <Layer v={v}>
      <rect x={-1500} y={UY - 178} width={5000} height={30} fill="#efe0c8" stroke="#d9c4a0" strokeWidth={5} />
      <rect x={-1500} y={UY - 148} width={5000} height={1300} fill="#fbf0df" />
      {[-900, -420, 60, 540, 1020, 1500, 1980, 2460].map((x) => (
        <path key={x} d={`M${x} ${UY - 146}L${960 + (x - 960) * 2.6} ${UY + 700}`} stroke="#e8d3b2" strokeWidth={6} />
      ))}
      <path d={`M-1500 ${UY + 34}H3500`} stroke="#e8d3b2" strokeWidth={6} />
      <Sofa x={UX} y={UY} s={2} dent={1} />
      <rect x={UX - 570} y={UY - 166} width={1140} height={150} fill="#a79bcb" opacity=".34" />
      {/* what lives under a sofa: dust, a slipper, a marble */}
      {[-500, 300, 420].map((q, i) => (
        <g key={q} transform={`translate(${UX + q + sn(t, 4, i / 3) * 12} ${UY - 26})`}>
          {[...Array(9)].map((_, k) => (
            <path key={k} d={`M${Math.cos(k * 0.7) * 30} ${Math.sin(k * 0.7) * 22}Q0 ${k % 2 ? 9 : -9} ${-Math.cos(k * 0.7 + 0.5) * 30} ${-Math.sin(k * 0.7 + 0.5) * 22}`} stroke="#a296a8" strokeWidth={3} fill="none" />
          ))}
          <circle cx={-7} cy={-3} r={4} fill={INK} />
          <circle cx={9} cy={-3} r={4} fill={INK} />
        </g>
      ))}
      <g transform={`translate(${UX + 505} ${UY - 14})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
        <path d="M-70 0Q-76 -22 -40 -24Q0 -26 24 -40Q64 -44 68 0Z" fill="#e6336b" />
        <path d="M10 -32Q30 -8 66 -10" fill="none" stroke={GOLD} strokeWidth={6} />
      </g>
      <Rig t={t} x={mix(UX - 40, UX - 210, pull)} y={mix(UY - 12, UY + 78, pull) - 232 * mix(0.43, 0.86, pull)} s={mix(0.43, 0.86, pull)} pos={still} feel={feel} bulb={bulb} hat={hat} />
      <Kid t={t} id="boylounge" x={UX - 20} y={UY + 30} gh={1628} mood={mood} lx={lx} ly={ly} shut={shut} />
      {children}
    </Layer>
  </g>
);

/* 0  The lights have just died at Grandma's birthday party ... Which one moves first? */
const S0: React.FC<T> = ({t}) => {
  const die = wd(0, 'died') - 0.05,
    dive = wd(0, 'magnet') - 0.75,
    boy = wd(0, 'boy') - 0.75,
    which = wd(0, 'Which') - 0.25,
    power = t < die ? 1 : t < die + 0.12 ? 0.2 : t < die + 0.24 ? 0.9 : 1 - pr(t, die + 0.24, die + 0.7),
    beat = Math.min(t, die + 0.35) / 0.52;
  const close = t > dive + 0.42;
  const v = knock(fly(t, [[-0.5, 1010, 520, 1.12], [die, 960, 530, 1.02], [wd(0, 'two'), 860, 560, 1.08], [dive - 0.2, 640, 760, 1.3], [dive + 0.55, 500, 940, 2.6]]), t, die, 8);
  const u = fly(t, [[dive + 0.3, 960, 930, 1.5], [dive + 1.1, 950, 905, 2.35], [boy - 0.1, 935, 905, 2.5], [boy + 0.85, 900, 120, 0.78], [which - 0.1, 900, 150, 0.82], [which + 0.7, 930, 420, 0.7], [LE(0) + 0.8, 930, 430, 0.72]]);
  const D: [number, number, number, number][] = [[980, 960, 360, 45], [1160, 1000, 400, 46], [1350, 950, 370, 37], [1560, 1010, 410, 59], [1760, 960, 370, 54], [830, 930, 330, 41]];
  return (
    <g>
      <Paint />
      {!close ? (
        <g>
          <Room t={t} v={v} power={power} cloth={0} lounge={t > die + 0.5 ? 'calm' : 'happy2'} lx={0.6} ly={t > die + 0.5 ? -0.7 : 0}>
            {D.map(([x, y, s, k], i) => (
              <Guest key={k} t={t} x={x} y={y} s={s} seed={k} feel={t < die ? 'joy' : t < die + 1.7 ? 'shock' : 'calm'} arms={t < die ? 1 : Math.max(0, 1 - pr(t, die + 0.5, die + 0.9)) || (i === 2 ? 1 : 0)} up={i === 2 && t > die ? 0 : Math.abs(Math.sin((beat + i * 0.17) * Math.PI)) * 34 * (t < die ? 1 : 1 - pr(t, die, die + 0.35))} a={t < die ? Math.sin((beat + i * 0.2) * Math.PI) * 9 : i === 2 ? 11 : 0} look={t > die + 0.5 ? sn(t, 3, i * 0.23) : 0} />
            ))}
            {t < die && (
              <g>
                {[0, 1, 2, 3, 4].map((i) => {
                  const q = (t * 0.6 + i / 5) % 1;
                  return (
                    <g key={i} transform={`translate(${880 + i * 200 + sn(t, 1.4, i / 5) * 20} ${560 - q * 260})`} fill={['#e6336b', '#2aa7a4', '#f0a014'][i % 3]} opacity={Math.sin(q * Math.PI)}>
                      <ellipse rx={15} ry={11} transform="rotate(-20)" />
                      <path d="M10 -2V-58L38 -46V-30L18 -38V-2Z" />
                    </g>
                  );
                })}
              </g>
            )}
          </Room>
          <Big t={t} a={die + 0.2} b={4.1} x={960} y={170} s={104} c="#e6336b">
            lights out!
          </Big>
        </g>
      ) : (
        <Under t={t} v={u} feel={t > which + 0.15 && t < which + 1.5 ? 'sly' : 'sleep'} mood={t > which ? 'sly' : 'calm'} lx={t > which ? -0.2 : 0.5} ly={t > which ? 1 : -0.3} shut={t > boy + 0.9 && t < which ? 1 : 0}>
          {t < boy + 0.4 && <Zzz t={t} x={940} y={840} s={34} />}
          {t > boy + 0.7 && t < which + 0.1 && <Zzz t={t} x={1050} y={-60} s={92} />}
        </Under>
      )}
      <Big t={t} a={wd(0, 'nothing') - 0.1} b={boy} x={960} y={150} s={86} c={BLUE}>
        doing nothing
      </Big>
      <Big t={t} a={wd(0, 'nothing', 2) - 0.35} b={which + 0.2} x={1310} y={250} s={86} c="#e07a00">
        also doing nothing
      </Big>
    </g>
  );
};

/* 1  Grandma walks in at six. He had one job ... It is ten to six. */
const S1: React.FC<T> = ({t}) => {
  const walk = wd(1, 'walks'),
    job = wd(1, 'He') - 0.3,
    seventy = wd(1, 'seventy'),
    she = wd(1, 'she') - 0.35,
    ten = wd(1, 'It') - 0.2,
    s = shot(t, [job, she, ten]);
  const vh = fly(t, [[L(1) - 0.4, 960, 560, 1.06], [walk + 0.6, 960, 600, 1.42], [job, 960, 590, 1.5]]),
    v = knock(fly(t, [[job, 620, 700, 1.4], [wd(1, 'job') + 0.2, 660, 660, 1.32], [wd(1, 'seventy') + 0.2, 962, 480, 1.36], [she, 962, 480, 1.5]]), t, seventy + 0.75, 10),
    v3 = fly(t, [[ten - 0.2, 940, 560, 1.12], [LE(1) + 0.8, 900, 580, 1.3]]);
  const fall = pr(t, seventy - 0.15, seventy + 0.75, ei),
    drop = wd(1, 'must') + 0.1,
    d = cl(t - drop, 0, 0.75);
  const cloud = (
    <path d={`M-200 -200H2120V1280H-200Z M${[...Array(26)].map((_, i) => {
      const g = (i / 26) * Math.PI * 2,
        x = 960 + Math.cos(g) * 860,
        y = 540 + Math.sin(g) * 455;
      return `${i ? 'A118 118 0 0 1 ' : ''}${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join('')}A118 118 0 0 1 1820 540Z`} fill="#fffdf6" fillRule="evenodd" stroke="#9fc9e8" strokeWidth={14} strokeLinejoin="round" />
  );
  const arrive = (from: number, mood: any) => {
    const p = pr(t, from, from + 1.3, eo);
    return (
      <g>
        <Shade x={960} y={mix(900, 962, p)} w={mix(90, 150, p)} />
        <Kid t={t} id="grandma" x={960} y={mix(884, 962, p) - Math.abs(Math.sin(p * 9)) * 9} gh={mix(500, 660, p)} mood={mood} a={Math.sin(p * 9) * 2.4} />
      </g>
    );
  };
  return (
    <g>
      <Paint />
      {s === 0 && (
        <g>
          <Door t={t} v={vh} open={pr(t, walk - 0.35, walk + 0.35, back)} outside={t < walk + 0.35 && arrive(walk - 0.2, 'happy2')}>
            {t >= walk + 0.35 && arrive(walk - 0.2, 'laugh')}
          </Door>
          {cloud}
          <Big t={t} a={wd(1, 'at')} b={job} x={1560} y={210} s={110} c="#e6336b" r={6}>
            6:00
          </Big>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={210 - i * 62} cy={900 + i * 58} r={44 - i * 11} fill="#fffdf6" stroke="#9fc9e8" strokeWidth={9} />
          ))}
        </g>
      )}
      {s === 1 && (
        <g>
          <Room t={t} v={v} power={0} cloth={fall} lounge="sly" lx={0.9} ly={-0.6}>
            {[[700, 1030, 330, 41], [1250, 1020, 350, 46], [1430, 1000, 380, 45], [1640, 1010, 350, 54]].map(([x, y, h, k]) => (
              <Guest key={k} t={t} x={x} y={y} s={h} seed={k} feel={t > seventy + 0.4 ? 'joy' : 'calm'} look={-0.8} arms={t > seventy + 0.4 && t < drop ? 1 : 0} />
            ))}
            {t > drop && (
              <g transform={`translate(${1064 + d * 60} ${640 + 900 * d * d - 150 * d}) rotate(${d * 400})`}>
                <circle r={13} fill="#dfe9ec" stroke={INK} strokeWidth={3} />
                <rect x={-6} y={10} width={12} height={9} fill="#7f929d" stroke={INK} strokeWidth={2.5} />
              </g>
            )}
          </Room>
          <Big t={t} a={wd(1, 'one')} b={wd(1, 'giant') + 0.1} x={1240} y={260} s={120} c="#e6336b" r={-3}>
            one job
          </Big>
          <Big t={t} a={wd(1, 'made')} b={she} x={960} y={1000} s={62} c={BLUE}>
            all made of bulbs
          </Big>
        </g>
      )}
      {s === 2 && (
        <g>
          <Room t={t} v={fly(t, [[she, 962, 520, 1.3], [ten, 962, 530, 1.12]])} power={1} cloth={1} sofa={false} sign={(i) => pr(t, wd(1, 'opens') - 0.45 + rnd(i) * 0.4, wd(1, 'opens') + rnd(i) * 0.4)}>
            <Shade x={1270} y={1005} w={130} />
            <Kid t={t} id="grandma" x={1270} y={1005} gh={620} mood={t > wd(1, 'opens') ? 'laugh' : 'happy2'} lx={-0.8} ly={-0.6} />
          </Room>
          {cloud}
          <Big t={t} a={wd(1, 'opens')} b={ten} x={400} y={230} s={76} c="#e07a00" r={-5}>
            the plan
          </Big>
        </g>
      )}
      {s === 3 && (
        <g>
          <Room t={t} v={v3} power={0} cloth={1} lounge="worry" lx={0.9} ly={-0.5}>
            {[[1500, 1020, 380, 37], [1690, 1000, 350, 45]].map(([x, y, h, k]) => (
              <Guest key={k} t={t} x={x} y={y} s={h} seed={k} feel="shock" look={-1} />
            ))}
          </Room>
          <Clock t={t} x={1430} y={mix(-400, 450, popIn(t, ten, 0.5))} r={270} mins={350} />
          <Big t={t} a={wd(1, 'ten')} x={1130} y={935} s={92} c="#e6336b">
            10 minutes left
          </Big>
        </g>
      )}
    </g>
  );
};

/* 2  Under the sofa is his physics project ... and waits for science. */
const S2: React.FC<T> = ({t}) => {
  const pull = wd(2, 'physics') - 0.2,
    m = wd(2, 'magnet') - 0.15,
    c = wd(2, 'coil') - 0.15,
    b = wd(2, 'bulb') - 0.35,
    puts = wd(2, 'He') - 0.3,
    wait = wd(2, 'waits') - 0.35,
    s = shot(t, [puts, wait]);
  const p = pr(t, pull, pull + 0.8, back);
  const u = fly(t, [[L(2) - 0.4, 930, 330, 0.8], [wd(2, 'sofa') + 0.3, 930, 880, 1.7], [pull + 0.9, 830, 870, 1.62], [m, 720, 860, 1.75], [c + 0.3, 760, 850, 1.75], [b + 0.4, 930, 860, 1.75], [puts, 860, 850, 1.3]]);
  const put = pr(t, puts, wd(2, 'table') + 0.1, eio),
    cx = mix(700, DESK[0], put),
    cy = RIGY - 30 * Math.sin(put * Math.PI) - 20 * (1 - put),
    k = 0.455,
    walk = Math.abs(Math.sin(put * Math.PI * 4)) * 10;
  const vr = fly(t, [[puts, 860, 640, 1.3], [wd(2, 'table') + 0.1, 1260, 640, 1.34], [wait + 0.1, 960, 640, 1.12], [LE(2) + 0.7, 900, 660, 1.2]]);
  const gleam = (a: number, x: number, y: number, r: number) => <Spark x={x} y={y} r={r * Math.sin(cl((t - a) / 0.7) * Math.PI)} c="#fff" />;
  return (
    <g>
      <Paint />
      {s === 0 && (
        <g>
          <Under t={t} v={u} pull={p} feel={t > m && t < m + 1.1 ? 'sly' : 'sleep'} mood="calm" lx={0.2} ly={0.9} bulb={t > b ? 'calm' : 'bored'}>
            <Poof t={t} a={pull + 0.35} x={880} y={1050} r={260} c="#d9cfe0" />
            {gleam(m, 610, 840, 90)}
            {gleam(c, 750, 790, 90)}
            {gleam(b, 1060, 830, 110)}
          </Under>
          <Big t={t} a={wd(2, 'physics')} b={m - 0.2} x={960} y={170} s={92} c={BLUE}>
            his physics project
          </Big>
          <Big t={t} a={m} b={c} x={620} y={190} s={98} c={RED}>
            strong magnet
          </Big>
          <Big t={t} a={c} b={b} x={960} y={190} s={98} c="#b4561d">
            coil of wire
          </Big>
          <Big t={t} a={b} b={puts} x={1300} y={190} s={98} c="#e07a00">
            one small bulb
          </Big>
        </g>
      )}
      {s > 0 && (
        <Room t={t} v={vr} cloth={1} lounge={s === 2 ? 'happy2' : null} lx={0.9} ly={-0.1} pos={s === 2 ? still : null} hat={popIn(t, wd(2, 'science') - 0.15)} feel={t > wd(2, 'science') ? 'bored' : 'sleep'} bulb="bored">
          {s === 1 && (
            <g>
              <Table x={DESK[0]} y={DESK[1]} w={500} h={290} />
              <Shade x={cx - 312} y={1012} w={130} />
              <Rig t={t} x={cx} y={cy} s={RIGS} pos={still} />
              <Kid t={t} id="boypush" x={cx - 170 - 160} y={1010 - walk} gh={1322 * k} mood="calm" lx={0.9} ly={0.3} a={Math.sin(put * Math.PI * 4) * 2} />
            </g>
          )}
          {[[850, 1040, 340, 41], [1740, 1010, 370, 54], [1010, 1020, 360, 59]].map(([x, y, h, q]) => (
            <Guest key={q} t={t} x={x} y={y} s={h} seed={q} look={0.9} feel={s === 2 ? 'calm' : 'shock'} o={s === 1 && q !== 54 ? 0 : 1} />
          ))}
        </Room>
      )}
      {s === 2 && (
        <g>
          <Clock t={t} x={1700} y={210} r={110} mins={350 + (t - wait) * 0.3} />
          <Big t={t} a={wd(2, 'waits')} x={740} y={112} s={84} c={BLUE}>
            waiting for science...
          </Big>
        </g>
      )}
    </g>
  );
};

/* a magnet that comes straight at us, down the tunnel of the coil */
const MagEnd: React.FC<{t: number; x: number; y: number; s: number; pole?: 'N' | 'S'; feel?: Feel; lines?: number}> = ({t, x, y, s, pole = 'N', feel = 'sleep', lines = 0}) => {
  const c = pole === 'N' ? 'url(#mRed)' : 'url(#mBlue)',
    c2 = pole === 'N' ? 'url(#mBlue)' : 'url(#mRed)';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lines > 0 &&
        [...Array(18)].map((_, i) => {
          const g = (i / 18) * Math.PI * 2 + 0.17,
            r0 = 100,
            r1 = 100 + 560 * lines,
            P0 = [Math.cos(g) * r0, Math.sin(g) * r0 * 0.8],
            P1 = [Math.cos(g) * r1, Math.sin(g) * r1 * 0.8];
          return (
            <g key={i} strokeLinecap="round" fill="none">
              <path d={`M${P0}Q${Math.cos(g + 0.16) * r1 * 0.5} ${Math.sin(g + 0.16) * r1 * 0.4} ${P1}`} stroke="#fff" strokeWidth={15} opacity=".6" />
              <path d={`M${P0}Q${Math.cos(g + 0.16) * r1 * 0.5} ${Math.sin(g + 0.16) * r1 * 0.4} ${P1}`} stroke="#ff9d2e" strokeWidth={8} />
              <path d="M-16 -13L6 0L-16 13" stroke="#ff9d2e" strokeWidth={8} strokeLinejoin="round" transform={`translate(${P1}) rotate(${((g - 0.12) * 180) / Math.PI})`} />
            </g>
          );
        })}
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
        <path d="M-118 -96L-74 -150H74L118 -96Z" fill={c2} />
        <path d="M-118 -96L-96 -124H96L118 -96Z" fill={c} />
        <rect x={-120} y={-98} width={240} height={196} rx={24} fill={c} />
      </g>
      <rect x={-100} y={-84} width={200} height={16} rx={8} fill="#fff" opacity=".5" />
      <Txt x={0} y={72} s={78}>
        {pole}
      </Txt>
      <g transform="translate(0 -34)">
        <ellipse rx={76} ry={40} cy={2} fill="#fff3df" stroke={INK} strokeWidth={5} />
        <g transform="translate(0 -10)">
          <Mug t={t} r={60} feel={feel} seed={2} skin="#ffe0b8" />
        </g>
      </g>
    </g>
  );
};
/* the desk of the experiment, close: board stands on the cloth */
const RX = 1010,
  RS = 1.15,
  RY = 583;

/* 3  Nothing. The magnet is strong. The coil is perfect ... What is missing? */
const S3: React.FC<T> = ({t}) => {
  const mag = wd(3, 'The') - 0.12,
    coil = wd(3, 'The', 2) - 0.1,
    bulb = wd(3, 'The', 3) - 0.15,
    what = wd(3, 'What') - 0.25,
    s = shot(t, [mag, bulb, what]);
  const v0 = fly(t, [[L(3) - 0.4, 1040, 560, 1.05], [mag + 0.1, 1080, 575, 1.22]]),
    v1 = fly(t, [[mag, 960, 640, 1.9], [coil - 0.1, 960, 630, 1.45], [coil + 0.5, 960, 560, 1.12], [bulb + 0.1, 960, 560, 1.04]]),
    v2 = fly(t, [[bulb, 1230, 560, 1.35], [what, 1330, 555, 1.75]]),
    v3 = fly(t, [[what, 780, 660, 1.42], [LE(3) + 0.9, 700, 640, 1.6]]);
  const [mx, my] = proj(v1, 960, 690);
  return (
    <g>
      <Paint />
      {s === 0 && (
        <g>
          <Close t={t} v={v0}>
            <Rig t={t} x={RX} y={RY} s={RS} pos={still} hat={1} bulb="bored" />
          </Close>
          <g transform={`translate(${-200 + pr(t, L(3) - 0.2, mag + 0.5, lin) * 1500} ${905 - Math.abs(sn(t, 0.9)) * 60}) rotate(${t * 330})`}>
            {[...Array(8)].map((_, i) => (
              <ellipse key={i} rx={62} ry={24 + (i % 3) * 8} fill="none" stroke={i % 2 ? '#b98a4a' : '#8a5f2c'} strokeWidth={5} transform={`rotate(${i * 23})`} />
            ))}
          </g>
          <Big t={t} a={wd(3, 'Nothing') - 0.05} b={mag} x={960} y={190} s={150} c={BLUE}>
            nothing.
          </Big>
        </g>
      )}
      {s === 1 && (
        <g>
          <Place id="coilworld" v={v1} d={1} />
          {[...Array(7)].map((_, i) => {
            const q = pr(t, coil + i * 0.09, coil + 0.7 + i * 0.09, lin),
              g = Math.PI * (0.95 + q * 1.1),
              r = 230 + i * 95;
            return <Spark key={i} x={960 + Math.cos(g) * r} y={620 + Math.sin(g) * r} r={(26 + i * 10) * Math.sin(q * Math.PI)} c="#ffffff" />;
          })}
          <MagEnd t={t} x={mx} y={my} s={v1.z * 0.8} feel="sleep" lines={pr(t, wd(3, 'strong') - 0.2, wd(3, 'strong') + 0.35, back) * 0.55} />
          <Zzz t={t} x={mx + 130 * v1.z} y={my - 150 * v1.z} s={56} />
          <Big t={t} a={wd(3, 'strong') - 0.05} b={coil} x={960} y={180} s={120} c={RED}>
            strong magnet: yes
          </Big>
          <Big t={t} a={wd(3, 'perfect') - 0.1} b={bulb} x={960} y={180} s={120} c="#b4561d">
            perfect coil: yes
          </Big>
        </g>
      )}
      {s === 2 && (
        <g>
          <Close t={t} v={v2}>
            <Rig t={t} x={RX} y={RY} s={RS} pos={still} hat={1} bulb="bored" blx={t < wd(3, 'not') ? -0.9 : 0} bturn={Math.cos(pr(t, wd(3, 'not'), wd(3, 'not') + 0.7) * Math.PI)} />
          </Close>
          <Big t={t} a={wd(3, 'less')} b={what} x={620} y={250} s={100} c={BLUE} r={-3}>
            not interested
          </Big>
        </g>
      )}
      {s === 3 && (
        <g>
          <Room t={t} v={v3} lounge={t > wd(3, 'missing') + 0.5 ? 'worry' : 'sly'} lx={0.95} ly={-0.1} pos={still} hat={1} bulb="bored">
            {[[1090, 1030, 360, 59], [900, 1000, 350, 46]].map(([x, y, h, k]) => (
              <Guest key={k} t={t} x={x} y={y} s={h} seed={k} look={-0.8} feel="calm" />
            ))}
          </Room>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${900 + i * 190} ${330 - i * 60}) rotate(${sn(t, 1.7, i * 0.3) * 12}) scale(${popIn(t, wd(3, 'is', 3) - 0.1 + i * 0.16)})`}>
              <Big t={t} a={what} x={0} y={60} s={200 - i * 24} c={['#e6336b', '#e07a00', BLUE][i]}>
                ?
              </Big>
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/* 4  He stretches for a samosa, and knocks the magnet out ... This may involve moving. */
const S4: React.FC<T> = ({t}) => {
  const grab = wd(4, 'samosa'),
    kn = wd(4, 'knocks') + 0.35,
    rep = wd(4, 'the', 2) - 0.12,
    re2 = wd(4, 'blinks') - 0.2,
    push = wd(4, 'He', 2) - 0.2,
    go = wd(4, 'in') + 0.12,
    let_ = wd(4, 'He', 3) + 0.05,
    may = wd(4, 'This') - 0.25,
    s = shot(t, [rep, push, may]),
    O = -330;
  const pos: Path = (q) => (q < rep ? O * pr(q, kn, kn + 0.42) : q < push ? O * pr(q, re2, re2 + 0.6) : q < let_ + 9 ? O * (1 - pr(q, go, go + 0.55)) : 0);
  const e = rate(pos, t),
    X = 1130;
  const v = knock(fly(t, [[L(4) - 0.4, 820, 560, 1.02], [grab, 800, 560, 1.12], [rep, 900, 570, 1.1]]), t, kn + 0.05, 14),
    vr = fly(t, [[rep, 1190, 570, 1.5], [push, 1290, 565, 1.7]]),
    vp = knock(fly(t, [[push, 900, 570, 1.02], [go + 0.5, 980, 570, 1.16], [let_ + 0.5, 1060, 575, 1.2], [may, 1290, 580, 1.55]]), t, go + 0.5, 10),
    vf = fly(t, [[may, 960, 540, 1], [LE(4) + 0.7, 960, 520, 1.14]]);
  const px = X + (pos(t) - 200) * RS - 92,
    pull = pr(t, kn, kn + 0.42),
    reach = pr(t, L(4) - 0.2, grab, eio);
  const flash = glow(e);
  return (
    <g>
      <Paint />
      {s === 0 && (
        <g>
          <Close
            t={t}
            v={v}
            behind={
              <g>
                <Kid t={t} id="boyreach" x={mix(60, 460, reach) - pull * 210} y={1390} gh={1060} mood={t > kn + 0.05 ? 'shock' : 'happy2'} lx={0.9} ly={0.2} a={mix(-10, 4, reach) - pull * 9} />
              </g>
            }
          >
            <g transform={`translate(${px} 0)`}>
              <path d="M-14 640L-22 850H22L14 640Z" fill="url(#mBrass)" stroke={INK} strokeWidth={5} />
              <ellipse cy={852} rx={62} ry={13} fill="url(#mBrass)" stroke={INK} strokeWidth={5} />
              <Plate x={0} y={628} n={3} s={1.15} />
              {t > kn &&
                [0, 1, 2].map((i) => {
                  const d = cl(t - kn - 0.05, 0, 1.1);
                  return <Samosa key={i} x={-60 + i * 50 - d * (120 - i * 130)} y={600 - d * (620 - i * 60) + d * d * 900} a={d * (300 - i * 200)} s={0.9} />;
                })}
            </g>
            <Rig t={t} x={X} y={RY} s={RS} pos={pos} feel={t > kn ? 'shock' : 'sleep'} bulb={t > kn + 0.45 ? 'shock' : undefined} />
          </Close>
          {t > kn && <Poof t={t} a={kn} x={proj(v, X - 260, 580)[0]} y={580} r={130} c="#fff" />}
        </g>
      )}
      {s === 1 && (
        <g>
          <Close t={t} v={vr}>
            <Rig t={t} x={X} y={RY} s={RS} pos={pos} feel="shock" bulb={flash > 0.1 ? 'joy' : t > re2 ? 'shock' : 'bored'} poles={false} />
          </Close>
          <g transform={`translate(330 150) scale(${popIn(t, rep)})`}>
            <rect x={-190} y={-52} width={380} height={104} rx={26} fill="#fffdf6" stroke={INK} strokeWidth={6} />
            <path d="M-150 0L-112 -26V26ZM-112 0L-74 -26V26Z" fill={RED} />
            <Txt x={56} y={19} s={54} c={NAVY}>
              replay
            </Txt>
          </g>
          <Big t={t} a={wd(4, 'blinks') - 0.05} b={push} x={1010} y={190} s={150} c="#e07a00">
            blink!
          </Big>
        </g>
      )}
      {s === 2 && (
        <g>
          <Close t={t} v={vp} held={<Holder t={t} pos={pos} x={X} y={RY + 6} s={RS} k={0.8} back={pr(t, let_, let_ + 0.6) * 620} mood={t > let_ + 0.4 ? 'happy2' : t > go ? 'shock' : 'calm'} lx={0.95} />}>
            <Rig t={t} x={X} y={RY} s={RS} pos={pos} feel={t > let_ + 0.5 ? 'sleep' : 'strain'} bulb={flash > 0.1 ? 'joy' : t > go + 0.6 && t < let_ + 0.9 ? 'shock' : 'bored'} />
          </Close>
          <Big t={t} a={wd(4, 'Blink') - 0.12} b={let_ + 0.1} x={1010} y={190} s={150} c="#e07a00">
            blink!
          </Big>
          <Big t={t} a={wd(4, 'Dark') - 0.05} b={may} x={760} y={200} s={140} c={BLUE}>
            dark again.
          </Big>
        </g>
      )}
      {s === 3 && (
        <g>
          <Place id="party_blur" v={vf} d={0.8} />
          <Rays x={620} y={520} c="#fff" o={0.55} a={t * 7} />
          <Layer v={vf}>
            <Kid t={t} id="boylounge" x={760} y={2160} gh={2380} mood={t > wd(4, 'moving') - 0.15 ? 'shock' : 'worry'} lx={0.8} ly={0.3} />
            <g transform={`translate(${1500 + sn(t, 0.8) * 8} 660) rotate(-9)`}>
              <Bulb t={t} x={0} y={0} r={190} on={0} feel="sly" lx={-1} ly={-0.3} />
            </g>
          </Layer>
          <Big t={t} a={wd(4, 'moving') - 0.1} x={1240} y={210} s={190} c="#e6336b" r={-4}>
            moving?!
          </Big>
        </g>
      )}
    </g>
  );
};

/* 5  Around the magnet is a magnetic field ... Think of it as guests in a room. */
const S5: React.FC<T> = ({t}) => {
  const field = wd(5, 'magnet') - 0.1,
    amount = wd(5, 'amount') - 0.35,
    flux = wd(5, 'magnetic', 2) - 0.1,
    think = wd(5, 'Think') - 0.1,
    X = mix(660, 268, pr(t, amount, wd(5, 'passing') + 0.5));
  const v = fly(t, [[L(5) - 0.4, 960, 560, 1.35], [field + 1.2, 960, 560, 0.98], [amount + 0.2, 1010, 560, 1.02], [flux, 1100, 560, 1.16], [think - 0.1, 1100, 560, 1.2], [think + 0.4, 1230, 560, 1.7]]),
    cv = fly(t, [[think, 960, 640, 1.35], [LE(5) + 0.7, 960, 600, 1.06]]);
  const mx = 740,
    my = 560,
    S = 1.2,
    n = [0, 1, 2, 3, 4, 5, 6].filter((i) => through(i, X, 172)).length * 2,
    hoop = t > amount;
  const Hoop = ({front}: {front: boolean}) => (
    <g transform={`translate(${mx + X * S} ${my}) scale(${S})`} fill="none" strokeLinecap="round">
      {[-22, 0, 22].map((q) => (
        <g key={q} transform={`translate(${q} 0)`}>
          <path d={front ? 'M0 -176A58 176 0 0 0 0 176' : 'M0 -176A58 176 0 0 1 0 176'} stroke={INK} strokeWidth={24} />
          <path d={front ? 'M0 -176A58 176 0 0 0 0 176' : 'M0 -176A58 176 0 0 1 0 176'} stroke={front ? '#d9793f' : '#a4552a'} strokeWidth={15} />
          {front && <path d="M-6 -168A54 170 0 0 0 -6 168" stroke="#ffd2a6" strokeWidth={4} />}
        </g>
      ))}
    </g>
  );
  const [ix, iy] = proj(v, mx + X * S, my),
    open = pr(t, think, think + 0.75, ei),
    come = (i: number) => wd(5, 'Think') - 0.5 + rnd(i * 3) * 1.0;
  return (
    <g>
      <Paint />
      {open < 1 && (
        <g>
          <Place id="coilworld" v={v} d={0.4} />
          <rect width={1920} height={1080} fill="#fff" opacity=".45" />
          <Layer v={v}>
            {hoop && <Hoop front={false} />}
            <Field t={t} x={mx} y={my} s={S} p={pr(t, field, field + 1.5, lin)} w={7} hit={hoop ? (i) => through(i, X, 172) : undefined} />
            <Magnet t={t} x={mx} y={my} s={S} feel={t > field + 0.9 ? 'joy' : 'sleep'} lx={0.6} />
            {hoop && <Hoop front />}
          </Layer>
          <Big t={t} a={wd(5, 'magnetic') - 0.1} b={amount} x={960} y={150} s={130} c="#e07a00">
            magnetic field
          </Big>
          {hoop && (
            <g transform={`translate(${ix} ${iy + 212 * v.z + 72}) scale(${popUp(t, amount + 0.2, think)})`}>
              <rect x={-190} y={-50} width={380} height={96} rx={48} fill="#fffdf6" stroke="#e6336b" strokeWidth={8} />
              <Txt x={0} y={18} s={48} c="#e6336b">
                {`${n} lines inside`}
              </Txt>
            </g>
          )}
          <Big t={t} a={flux} b={think + 0.2} x={560} y={170} s={128} c="#e6336b">
            magnetic flux
          </Big>
          {t > flux + 0.35 && (
            <g transform={`translate(560 300) scale(${popIn(t, flux + 0.35)})`}>
              <rect x={-250} y={-56} width={500} height={112} rx={28} fill="#fffdf6" stroke={NAVY} strokeWidth={6} />
              <Greek k="phi" x={-208} y={24} s={68} c={NAVY} />
              <Txt x={-164} y={24} s={68} c={NAVY} anchor="start">
                = B A cos
              </Txt>
              <Greek k="theta" x={206} y={24} s={68} c={NAVY} />
            </g>
          )}
          <Note t={t} a={wd(5, 'field', 2)} b={think + 0.1} x={960} y={1010} w={1180}>
            Field lines are drawn to help us. Nothing flows along them.
          </Note>
        </g>
      )}
      <Iris id="i5" x={ix} y={iy} p={open} c="#d9793f">
        <Hall
          t={t}
          v={cv}
          bell={{swing: 0, feel: 'sleep'}}
          crowd={(i) => {
            const p = pr(t, come(i), come(i) + 0.9, eo);
            return {up: (1 - p) * 500 + Math.abs(Math.sin(p * 9)) * 20 * (1 - p), feel: 'joy', arms: i % 3 ? 0 : 1, gift: i % 5 === 2, o: p > 0.02 ? 1 : 0};
          }}
        />
        <Big t={t} a={wd(5, 'guests') - 0.1} x={960} y={170} s={130} c="#e6336b">
          flux = guests
        </Big>
      </Iris>
    </g>
  );
};

/* 6  Now, the bell on the door. A full room does not ring it ... It only cares about change. */
const S6: React.FC<T> = ({t}) => {
  const full = wd(6, 'A') - 0.25,
    some = wd(6, 'It') - 0.05,
    inn = wd(6, 'in') + 0.02,
    out = wd(6, 'out') + 0.02,
    only = wd(6, 'only') - 0.25,
    chg = wd(6, 'change') - 0.02,
    s = shot(t, [some, only]);
  const hits: [number, number][] = [[inn, 1], [out, 1], [chg, 1.25]],
    sw = struck(t, hits),
    rg = ringing(t, hits);
  const v0 = fly(t, [[L(6) - 0.4, 960, 600, 1.06], [wd(6, 'bell') - 0.1, 250, 450, 1.56], [full, 250, 450, 1.6], [full + 0.8, 960, 640, 1.12], [some + 0.2, 900, 650, 1.18]]),
    v1 = fly(t, [[some, 430, 620, 1.36], [only, 400, 610, 1.46]]),
    v2 = fly(t, [[only, 440, 580, 1.42], [LE(6) + 0.8, 470, 590, 1.36]]);
  const gx = t < wd(6, 'or') ? mix(-140, 470, pr(t, inn - 0.75, inn + 0.45, lin)) : mix(470, -160, pr(t, out - 0.55, out + 0.35, lin)),
    going = (t > inn - 0.75 && t < inn + 0.45) || (t > out - 0.55 && t < out + 0.35),
    hx = mix(-160, 700, pr(t, chg - 0.35, chg + 0.9, lin));
  return (
    <g>
      <Paint />
      {s === 0 && (
        <g>
          <Hall t={t} v={v0} bell={{swing: 0, feel: 'sleep'}} crowd={(i) => ({feel: 'calm', look: sn(t, 4, i * 0.17) > 0.3 ? -1 : 0, gift: i % 5 === 2})} />
          {t > full + 0.7 && <Zzz t={t} x={onP(v0, 215, 290)[0]} y={onP(v0, 215, 290)[1]} s={52} />}
          {t < full && <Zzz t={t} x={onP(v0, 250, 330)[0]} y={onP(v0, 250, 330)[1]} s={60} />}
          <Big t={t} a={wd(6, 'full')} b={some} x={1040} y={170} s={130} c={BLUE}>
            full room: no ring
          </Big>
        </g>
      )}
      {s === 1 && (
        <g>
          <Hall t={t} v={v1} bell={{swing: sw, ring: rg, feel: rg > 0.15 ? 'joy' : 'sleep'}} crowd={(i, x) => (x > 640 ? {feel: rg > 0.3 ? 'shock' : 'calm', look: -0.9} : null)}>
            <Guest t={t} x={gx} y={1020} s={330} seed={46} go={going ? 1 : 0} pace={2.6} flip={t > wd(6, 'or')} look={0.8} gift={t < wd(6, 'or') && t > 0} />
          </Hall>
          <Big t={t} a={inn - 0.1} b={wd(6, 'or')} x={1180} y={250} s={170} c="#2a9a4c">
            in: ding!
          </Big>
          <Big t={t} a={out - 0.12} b={only} x={1180} y={250} s={170} c="#e6336b">
            out: ding!
          </Big>
        </g>
      )}
      {s === 2 && (
        <g>
          <Hall t={t} v={v2} bell={{swing: sw, ring: rg, feel: t > chg ? 'joy' : 'calm', lx: 0.4}} crowd={(i, x) => (x > 900 ? {feel: t > chg ? 'joy' : 'calm', look: -0.9} : null)}>
            <Guest t={t} x={hx} y={1010} s={330} seed={63} go={1} pace={2.8} feel="joy" gift />
          </Hall>
          <Big t={t} a={wd(6, 'only')} b={chg - 0.05} x={1200} y={330} s={100} c={BLUE}>
            it only cares about
          </Big>
          <Big t={t} a={chg - 0.06} x={1200} y={400} s={230} c="#e6336b" r={-3}>
            change
          </Big>
        </g>
      )}
    </g>
  );
};
/** a point of the ballroom on the screen (the ballroom is filmed at depth 1) */
const onP = (v: View, x: number, y: number) => onPlace(v, 1, x, y);

/* a magnet moved in and out again and again, from moment a, once every `per` seconds */
const shake = (a: number, per: number, far = -330): Path => (q) => (q < a ? far : (far / 2) * (1 + Math.cos(((q - a) / per) * Math.PI * 2)));

/* 7  So does the coil. Change the flux, and you get a voltage, called an induced EMF ... electromagnetic induction. */
const S7: React.FC<T> = ({t}) => {
  const chg = wd(7, 'Change') + 0.02,
    volt = wd(7, 'voltage') - 0.35,
    emf = wd(7, 'induced') - 0.12,
    loop = wd(7, 'the', 3) - 0.02,
    this_ = wd(7, 'This') - 0.1,
    s = shot(t, [loop, this_]);
  const far: Path = (q) => (q < volt ? -330 * (1 - pr(q, chg, chg + 0.75)) : q < emf ? -330 * pr(q, volt, emf - 0.02) : -330 * (1 - pr(q, emf, emf + 0.7))),
    e = rate(far, t),
    u = far(t),
    on = glow(e);
  const v = knock(fly(t, [[L(7) - 0.4, 960, 600, 1.02], [chg + 0.8, 960, 620, 1.24], [volt + 0.8, 960, 600, 1.04], [loop, 960, 620, 1.2]]), t, chg + 0.4, 9);
  const k = pr(u, -330, 0, lin),
    [mx, my] = proj(v, 960, mix(650, 610, k));
  const X = 1130,
    osc = shake(loop - 0.4, 1.15),
    [wx, wy] = [X + 150 * RS, RY + 170 * RS],
    vr = fly(t, [[loop, wx - 60, wy - 40, 2.1], [wd(7, 'closes') + 0.3, X + 330 * RS, RY + 110, 2], [wd(7, 'so'), 1240, 610, 1.36], [this_ + 0.1, 1000, 570, 1.06], [LE(7) + 0.7, 1000, 575, 1.16]]);
  return (
    <g>
      <Paint />
      {s === 0 && (
        <g>
          <Place id="coilworld" v={v} d={1}>
            <RingRun t={t} q={PHI(u)} on={on} dir={e > 0 ? 1 : -1} />
          </Place>
          <MagEnd t={t} x={mx} y={my} s={mix(0.55, 1.75, k) * v.z} feel={on > 0.1 ? 'joy' : 'calm'} lines={0.3 + 0.5 * k} />
          <Big t={t} a={L(7)} b={chg - 0.1} x={960} y={190} s={120} c="#b4561d">
            so does the coil
          </Big>
          <Big t={t} a={wd(7, 'flux') - 0.4} b={volt} x={960} y={190} s={130} c="#e6336b">
            change the flux
          </Big>
          <Big t={t} a={wd(7, 'voltage')} b={emf} x={960} y={190} s={150} c="#e07a00">
            a voltage!
          </Big>
          <Big t={t} a={emf} b={loop} x={960} y={190} s={190} c="#e6336b">
            induced emf
          </Big>
        </g>
      )}
      {s > 0 && (
        <g>
          <Close t={t} v={vr} held={<Holder t={t} pos={osc} x={X} y={RY + 10} s={RS} k={0.86} lazy mood="sly" lx={0.95} />}>
            <Rig t={t} x={X} y={RY} s={RS} pos={osc} feel="joy" bulb="joy" />
          </Close>
          <Big t={t} a={wd(7, 'closes') - 0.1} b={wd(7, 'so') - 0.02} x={640} y={210} s={110} c="#b4561d">
            closed loop
          </Big>
          <Big t={t} a={wd(7, 'current') - 0.15} b={this_ + 0.35} x={820} y={190} s={150} c="#e07a00">
            current!
          </Big>
          <Big t={t} a={wd(7, 'electromagnetic') - 0.12} x={960} y={180} s={114} c="#e6336b">
            electromagnetic induction
          </Big>
        </g>
      )}
    </g>
  );
};

/* a small round window on the ballroom door: how many guests come in at once */
const Peep: React.FC<{t: number; x: number; y: number; r: number; p: number; id: string; children: any}> = ({x, y, r, p, id, children}) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r + 14} fill="#fff" stroke={INK} strokeWidth={5} />
      <g clipPath={`url(#${id})`}>
        <g transform={`scale(${(r * 2) / 720}) translate(-330 -640)`}>
          <Pic id="ballroom" x={-96} y={-54} w={2112} />
          {children}
        </g>
      </g>
    </g>
  );
/* 8  How loud is the bell? Ask Faraday's law ... More turns of wire help too. */
const S8: React.FC<T> = ({t}) => {
  const ask = wd(8, 'Ask') - 0.2,
    slow = wd(8, 'Slow') - 0.35,
    fast = wd(8, 'Fast') - 0.12,
    more = wd(8, 'More') - 0.25,
    s = shot(t, [ask, slow, fast, more]);
  const rush = [...Array(26)].map((_, i) => ask + 0.3 + 4.4 * (1 - (1 - i / 26) ** 2)),
    hits: [number, number][] = s === 0 ? [[wd(8, 'loud'), 1], [wd(8, 'bell'), 1.2]] : rush.map((h, i) => [h, 0.18 + (i / 26) * 0.75]),
    sw = cl(struck(t, hits), -44, 44),
    rg = ringing(t, hits);
  const vb = fly(t, [[L(8) - 0.4, 300, 440, 1.45], [ask, 230, 420, 1.6]]),
    va = fly(t, [[ask, 620, 620, 1.12], [wd(8, 'bigger'), 520, 600, 1.24], [slow, 460, 590, 1.34]]);
  const X = 1130,
    F = -400,
    pS: Path = (q) => F * (1 - pr(q, slow + 0.05, slow + 2.2, lin)),
    fa = wd(8, 'push', 2) + 0.36,
    pF: Path = (q) => F * (1 - pr(q, fa, fa + 0.3, lin)),
    vs = fly(t, [[slow, 960, 570, 1.02], [fast, 1040, 575, 1.12]]),
    vf = knock(fly(t, [[fast, 940, 570, 1.02], [fa, 900, 570, 1.0], [fa + 0.3, 1090, 575, 1.2], [more, 1110, 575, 1.24]]), t, fa + 0.2, 18),
    vm = fly(t, [[more, 960, 575, 1.05], [LE(8) + 0.8, 965, 590, 1.0]]),
    osc = shake(more - 0.3, 1.9);
  return (
    <g>
      <Paint />
      {s === 0 && (
        <g>
          <Hall t={t} v={vb} bell={{swing: sw, ring: rg, feel: rg > 0.2 ? 'joy' : 'calm'}}>
            <Guest t={t} x={520} y={860} s={400} seed={45} feel="shock" arms={rg > 0.1 ? 0.75 : 0} look={-1} />
          </Hall>
          <Big t={t} a={wd(8, 'loud') - 0.1} b={ask} x={1250} y={300} s={170} c="#e07a00" r={-3}>
            how loud?
          </Big>
        </g>
      )}
      {s === 1 && (
        <g>
          <Hall t={t} v={va} bell={{swing: sw, ring: rg, feel: t > wd(8, 'bigger') ? 'shock' : 'joy'}}>
            {rush.map((h, i) => {
              const x = 110 + (t - h) * mix(470, 640, i / 26);
              return x < -170 || x > 2100 ? null : <Guest key={i} t={t} x={x} y={930 + (i % 5) * 28} s={250 + (i % 5) * 26} seed={CROWD[i].k} go={1} pace={mix(2.4, 3.4, i / 26)} feel={i > 14 ? 'joy' : 'calm'} arms={i > 17 ? 1 : 0} gift={i % 6 === 1} />;
            })}
          </Hall>
          <Big t={t} a={wd(8, "Faraday's") - 0.1} b={wd(8, 'faster') - 0.05} x={1120} y={230} s={170} c="#e6336b">
            Faraday's law
          </Big>
          <Big t={t} a={wd(8, 'faster') - 0.05} b={slow} x={1190} y={180} s={104} c={BLUE}>
            faster change of flux,
          </Big>
          <Big t={t} a={wd(8, 'bigger') - 0.05} b={slow} x={1190} y={330} s={mix(120, 180, pr(t, wd(8, 'bigger'), wd(8, 'EMF')))} c="#e6336b">
            bigger emf
          </Big>
        </g>
      )}
      {(s === 2 || s === 3) && (
        <g>
          <Close t={t} v={s === 2 ? vs : vf} held={<Holder t={t} pos={s === 2 ? pS : pF} x={X} y={RY + 6} s={RS} k={0.8} mood={s === 2 ? 'calm' : 'shock'} lx={0.95} />}>
            <Rig t={t} x={X} y={RY} s={RS} pos={s === 2 ? pS : pF} feel={s === 2 ? 'calm' : t > fa ? 'shock' : 'strain'} />
          </Close>
          {s === 3 && t > fa && t < fa + 0.5 && <Streaks t={t} n={20} v={5200} c="#fff" o={0.8} y0={420} y1={760} />}
          {s === 3 && <Glow x={1500} y={560} r={1500} c="#fff3b0" o={cl(1 - Math.abs(t - fa - 0.2) / 0.3) * 0.75} />}
          <Big t={t} a={wd(8, 'Slow') - 0.1} b={fast} x={780} y={150} s={104} c={BLUE}>
            slow push, faint glow
          </Big>
          <Big t={t} a={wd(8, 'Fast') - 0.02} b={more} x={780} y={150} s={106} c="#e6336b">
            fast push, bright flash!
          </Big>
          <Peep t={t} id="pp8" x={1700} y={222} r={178} p={popIn(t, s === 2 ? slow + 0.05 : fast)}>
            {s === 2 ? (
              <Guest t={t} x={mix(20, 560, pr(t, slow, fast, lin))} y={960} s={420} seed={27} go={1} pace={1.1} />
            ) : (
              [...Array(12)].map((_, i) => <Guest key={i} t={t} x={-180 + (t - fast) * 760 - i * 62 + (i % 3) * 40} y={900 + (i % 4) * 34} s={390} seed={CROWD[i + 3].k} go={1} pace={4.4} feel="joy" arms={i % 2} />)
            )}
          </Peep>
        </g>
      )}
      {s === 4 && (
        <g>
          <Close t={t} v={vm}>
            <Rig t={t} x={560} y={650} s={0.87} pos={osc} turns={5} feel="joy" />
            <Rig t={t} x={1460} y={650} s={0.87} pos={osc} turns={10} feel="joy" />
          </Close>
          <Tag t={t} a={more + 0.25} x={500} y={940} s={58} c={BLUE}>
            5 turns
          </Tag>
          <Tag t={t} a={wd(8, 'turns')} x={1440} y={940} s={58} c="#e6336b">
            10 turns
          </Tag>
          <Big t={t} a={wd(8, 'More') - 0.1} x={960} y={150} s={120} c="#b4561d">
            more turns, bigger emf
          </Big>
          <g transform={`translate(960 268) scale(${popIn(t, wd(8, 'wire'))})`}>
            <rect x={-385} y={-52} width={770} height={104} rx={28} fill="#fffdf6" stroke={NAVY} strokeWidth={6} />
            <Txt x={-322} y={20} s={56} c={NAVY} anchor="start">
              size of emf = N
            </Txt>
            <Greek k="delta" x={150} y={20} s={56} c={NAVY} />
            <Greek k="phi" x={190} y={20} s={56} c={NAVY} />
            <Txt x={222} y={20} s={56} c={NAVY} anchor="start">
              /
            </Txt>
            <Greek k="delta" x={274} y={20} s={56} c={NAVY} />
            <Txt x={294} y={20} s={56} c={NAVY} anchor="start">
              t
            </Txt>
          </g>
        </g>
      )}
    </g>
  );
};

/* the forces on the magnet: what he does (orange) and what the coil answers (purple). Both follow the same path of the magnet */
const Forces: React.FC<{t: number; pos: Path; x: number; y: number; s: number; words?: boolean}> = ({t, pos, x, y, s, words}) => {
  const e = rate(pos, t),
    on = glow(e) * 1.15,
    d = Math.sign(e);
  const x0 = x - 330 * s;
  return on < 0.06 ? null : (
    <g>
      <Push x={x0 - 105 * d * s} y={y + 104 * s} l={d * 210 * Math.min(1, 0.45 + on) * s} c="#f08a1d" s={36 * s} />
      <Push x={x0 + 105 * d * s} y={y - 118 * s} l={-d * 210 * Math.min(1, 0.45 + on) * s} c="#7b4dd6" s={36 * s} />
      {words && (
        <g opacity={cl(on * 4)} stroke="#fff" strokeWidth={9 * s} strokeLinejoin="round" paintOrder="stroke">
          <Txt x={x0} y={y - 172 * s} s={46 * s} c="#5a2fb5">
            coil
          </Txt>
          <Txt x={x0} y={y + 181 * s} s={38 * s} c="#a8500a">
            him
          </Txt>
        </g>
      )}
    </g>
  );
};

/* 9  So he shakes the magnet. In, out ... his arm has resigned. */
const S9: React.FC<T> = ({t}) => {
  const but = wd(9, 'But') - 0.2,
    sign = wd(9, 'The', 2) - 0.2,
    five = wd(9, 'It') - 0.2,
    arm = wd(9, 'and') - 0.1,
    s = shot(t, [but, sign, five, arm]);
  const pos = shake(wd(9, 'In') + 0.25 - 2.45, 0.98),
    X = 1130;
  const v = fly(t, [[L(9) - 0.4, 900, 570, 1.03], [but, 1000, 575, 1.14]]),
    vb = fly(t, [[but, 1500, 560, 1.7], [sign, 1480, 560, 1.5]]),
    vs = fly(t, [[sign, 1240, 600, 1.55], [wd(9, 'two'), 962, 560, 1.2], [five, 962, 560, 1.12]]),
    va = fly(t, [[arm, 760, 600, 1.12], [LE(9) + 0.8, 700, 600, 1.3]]);
  const tired: Path = (q) => (q < five ? pos(q) : -330),
    q9 = pr(t, wd(9, 'resigned') - 0.35, wd(9, 'resigned') + 0.15, back);
  return (
    <g>
      <Paint />
      {s < 2 && (
        <g>
          <Close t={t} v={s ? vb : v} held={<Holder t={t} pos={pos} x={X} y={RY + 6} s={RS} k={0.8} mood={t > L(9) + 1.6 ? 'worry' : 'happy2'} lx={0.95} a={sn(t, 0.98) * 1.5} />}>
            <Rig t={t} x={X} y={RY} s={RS} pos={pos} feel="shock" bulb="joy" />
          </Close>
          <Big t={t} a={wd(9, 'shakes') - 0.1} b={wd(9, 'In') - 0.1} x={1010} y={170} s={130} c={BLUE}>
            shake it!
          </Big>
          <Big t={t} a={wd(9, 'In') - 0.05} b={but} x={820} y={170} s={150} c="#2a9a4c">
            in!
          </Big>
          <Big t={t} a={wd(9, 'out') - 0.05} b={but} x={1160} y={170} s={150} c="#e6336b">
            out!
          </Big>
          <Big t={t} a={wd(9, 'one') - 0.1} b={sign} x={520} y={250} s={190} c="#e07a00">
            1 bulb
          </Big>
        </g>
      )}
      {s === 2 && (
        <g>
          <Room t={t} v={vs} pos={pos} feel="shock" sofa={false}>
            <Holder t={t} pos={pos} x={DESK[0]} y={RIGY + 2} s={RIGS} k={0.454} mood="worry" lx={-0.8} />
            <Shade x={730} y={1004} w={120} />
          </Room>
          <Big t={t} a={wd(9, 'two') - 0.1} b={five} x={960} y={200} s={170} c="#e6336b">
            200 bulbs!
          </Big>
        </g>
      )}
      {s === 3 && (
        <g>
          <Place id="party_blur" v={fly(t, [[five, 960, 540, 1.2], [arm, 960, 540, 1.3]])} d={0.8} />
          <Rays x={960} y={560} c="#fff" o={0.5} a={t * 9} />
          <Clock t={t} x={960} y={640} r={310 * popIn(t, five - 0.02, 0.35)} mins={mix(350, 355, pr(t, five + 0.1, wd(9, 'five') + 0.15))} />
          <Big t={t} a={wd(9, 'five') - 0.08} x={960} y={170} s={150} c="#e6336b">
            5 minutes left
          </Big>
        </g>
      )}
      {s === 4 && (
        <g>
          <Room t={t} v={va} pos={tired} feel="sleep" sofa={false}>
            <Shade x={760} y={1004} w={130} />
            <Kid t={t} id="boytired" x={760} y={1004} gh={600} mood="worry" lx={0.4} ly={0.6} a={sn(t, 1.6) * 1.2} />
            <Guest t={t} x={1130} y={1010} s={360} seed={46} feel="shock" look={-1} />
            <g transform={`translate(${mix(840, 1010, q9)} ${mix(800, 500, q9)}) rotate(${mix(-40, 5, q9)}) scale(${0.25 + 0.55 * q9})`} opacity={cl(q9 * 4)}>
              <rect x={-190} y={-130} width={380} height={270} rx={10} fill="#fffdf6" stroke={INK} strokeWidth={6} />
              <Txt x={0} y={-60} s={50} c={RED}>
                I resign.
              </Txt>
              <path d="M-140 -22H140M-140 14H110" stroke="#b8c6cf" strokeWidth={8} strokeLinecap="round" />
              <Txt x={0} y={92} s={36} c={NAVY}>
                yours, his arm
              </Txt>
            </g>
          </Room>
        </g>
      )}
    </g>
  );
};

/* 10  But something is fighting him. He pushes the magnet in, and the coil pushes back ... Just like his aunt at the door. */
const S10: React.FC<T> = ({t}) => {
  const he = wd(10, 'He') - 0.15,
    he2 = wd(10, 'He', 2) - 0.12,
    just = wd(10, 'Just') - 0.2,
    door = wd(10, 'at') - 0.15,
    s = shot(t, [he, he2, just]),
    F = -340;
  const wig: Path = (q) => F * 0.62 + Math.sin(q * 9) * 26 + Math.sin(q * 5.1) * 18,
    pIn: Path = (q) => F * (1 - pr(q, wd(10, 'pushes') - 0.1, wd(10, 'back') + 0.2, lin)),
    pOut: Path = (q) => F * pr(q, wd(10, 'pulls') - 0.1, wd(10, 'back', 2) + 0.25, lin),
    pos = s === 0 ? wig : s === 1 ? pIn : pOut;
  const X = 1130;
  const v = fly(t, [[L(10) - 0.4, 1000, 560, 1.12], [he, 930, 560, 1.24], [he + 0.02, 960, 570, 1.02], [he2, 1040, 565, 1.16], [he2 + 0.02, 1040, 565, 1.16], [just, 960, 570, 1.02]]),
    va = fly(t, [[just, 1080, 620, 1.12], [LE(10) + 0.8, 1040, 620, 1.24]]);
  const stop = t < door,
    lean = stop ? pr(t, just, just + 0.4, back) : pr(t, door, door + 0.4, back);
  return (
    <g>
      <Paint />
      {s < 3 && (
        <g>
          <Close t={t} v={v} held={<Holder t={t} pos={pos} x={X} y={RY + 6} s={RS} k={0.8} mood={s === 0 ? 'shock' : 'worry'} lx={0.95} a={s === 1 ? 2 : s === 2 ? -4 : sn(t, 0.7) * 2} />}>
            <Rig t={t} x={X} y={RY} s={RS} pos={pos} feel="strain" poles={s > 0} coilFace={s === 0 ? 'sly' : 'strain'} />
            {s > 0 && <Forces t={t} pos={pos} x={X} y={RY} s={RS} words />}
          </Close>
          <Big t={t} a={wd(10, 'fighting') - 0.12} b={he} x={860} y={150} s={120} c="#7b4dd6" r={-3}>
            fighting him?
          </Big>
          <Big t={t} a={wd(10, 'coil') - 0.05} b={he2} x={960} y={160} s={118} c="#7b4dd6">
            in: it pushes back
          </Big>
          <Big t={t} a={wd(10, 'coil', 2) - 0.05} b={just} x={960} y={160} s={118} c="#7b4dd6">
            out: it pulls back
          </Big>
        </g>
      )}
      {s === 3 && (
        <g>
          <Door t={t} v={va} open={0}>
            <Shade x={1270} y={985} w={140} />
            <Kid t={t} id={stop ? 'auntstop' : 'auntpull'} x={1270} y={985} gh={620} mood="sly" lx={-0.9} a={(1 - lean) * 8} />
            {!stop && <Scarf a={[886 + lean * 70, 800]} b={at('auntpull', 1270, 985, 620, 60, 300) as [number, number]} sag={mix(70, 10, lean)} />}
            <Guest t={t} x={stop ? 900 - lean * 60 : 880 + lean * 70} y={1000} s={390} seed={59} feel="shock" look={0.9} a={stop ? -lean * 14 : lean * 14} gift={stop} arms={0} />
          </Door>
          <Peep3 t={t} p={popIn(t, just + 0.15)} pos={stop ? (q) => -300 + 300 * pr(q, just, door, lin) : (q) => -300 * pr(q, door, door + 1.2, lin)} />
        </g>
      )}
    </g>
  );
};
/* the coil and the magnet in a small round window, with the coil wearing her earrings */
const Peep3: React.FC<{t: number; p: number; pos: Path}> = ({t, p, pos}) =>
  p <= 0.01 ? null : (
    <g transform={`translate(340 300) scale(${p})`}>
      <clipPath id="pp10">
        <circle r={230} />
      </clipPath>
      <circle r={246} fill="#fff" stroke={INK} strokeWidth={5} />
      <circle r={230} fill="#d8f1fb" />
      <g clipPath="url(#pp10)">
        <Rig t={t} x={20} y={10} s={0.78} pos={pos} feel="strain" coilFace="sly" earrings={1.1} poles={false} />
      </g>
    </g>
  );

/* 11  You arrive, and she says, you are late, go home ... The induced current opposes the change in flux that made it. */
const S11: React.FC<T> = ({t}) => {
  const leave = wd(11, 'You', 3) - 0.2,
    that = wd(11, 'That') - 0.15,
    ind = wd(11, 'The') - 0.12,
    s = shot(t, [leave, that]);
  const AX = 1290,
    gh = 640,
    palm = at('auntstop', AX, 985, gh, 42, 229),
    fist = at('auntpull', AX, 985, gh, 60, 300);
  const come = pr(t, L(11) - 0.3, wd(11, 'she') - 0.1, lin),
    backw = pr(t, wd(11, 'late') - 0.1, wd(11, 'home') + 0.2, eo),
    gx = mix(mix(120, palm[0] - 56, come), 560, backw);
  const go = pr(t, leave - 0.1, wd(11, 'she', 2) - 0.1, lin),
    tug = pr(t, wd(11, 'nobody') - 0.15, wd(11, 'leaves', 1) + 0.25, back),
    lx = mix(mix(1010, 520, go), 800, tug);
  const v = fly(t, [[L(11) - 0.4, 860, 640, 1.14], [wd(11, 'late'), 1040, 610, 1.36], [leave, 1000, 620, 1.3]]),
    v2 = fly(t, [[leave, 960, 620, 1.2], [wd(11, 'cake'), 1010, 610, 1.36], [that, 1010, 610, 1.4]]);
  const X = 1130,
    chg = wd(11, 'opposes') - 0.2,
    out = wd(11, 'change') - 0.15,
    pos: Path = (q) => (q < out ? -340 * (1 - pr(q, ind, out, lin)) : -340 * pr(q, out, LE(11) + 0.5, lin)),
    vl = fly(t, [[that, 960, 560, 1.0], [ind, 990, 565, 1.04], [LE(11) + 0.8, 1060, 570, 1.18]]);
  return (
    <g>
      <Paint />
      {s === 0 && (
        <g>
          <Door t={t} v={v} open={0}>
            <Shade x={AX} y={985} w={140} />
            <Guest t={t} x={gx} y={1000} s={400} seed={46} gift go={(come < 1 && come > 0) || (backw > 0 && backw < 0.95) ? 1 : 0} pace={2.7} look={0.9} feel={t > wd(11, 'late') - 0.1 ? 'shock' : 'joy'} a={backw > 0 && backw < 1 ? -9 : 0} />
            <Kid t={t} id="auntstop" x={AX} y={985} gh={gh} mood={t > wd(11, 'late') - 0.2 ? 'sour' : 'sly'} lx={-0.9} a={-3 * pr(t, wd(11, 'late') - 0.2, wd(11, 'late') + 0.1, back)} />
          </Door>
          <Bubble x={860} y={150} w={600} h={190} p={popIn(t, wd(11, 'you', 2) - 0.1)} tail={[400, 60]}>
            <Txt x={0} y={-14} s={56} c={RED}>
              You are late.
            </Txt>
            {t > wd(11, 'go') - 0.1 && (
              <Txt x={0} y={58} s={56} c={NAVY}>
                Go home!
              </Txt>
            )}
          </Bubble>
        </g>
      )}
      {s === 1 && (
        <g>
          <Door t={t} v={v2} open={0}>
            <Shade x={AX} y={985} w={150} />
            <g stroke={INK} strokeWidth={5}>
              <path d="M1500 770H1680L1664 985H1516Z" fill="#fffaf0" />
              <path d="M1500 770H1680V792H1500Z" fill="#f0a014" />
            </g>
            <Cake t={t} x={1590} y={766} s={1.35} />
            {/* his scarf, and she has hold of the end of it */}
            <Scarf a={[lx + 6, 794]} b={fist as [number, number]} sag={mix(120, 10, go)} />
            <Guest t={t} x={lx} y={1000} s={400} seed={59} go={go > 0 && go < 1 ? 1 : 0} pace={2.7} flip look={0.9} feel={tug > 0.05 ? 'shock' : 'joy'} a={tug * -13} />
            <Kid t={t} id="auntpull" x={AX} y={985} gh={gh} mood={tug > 0.1 ? 'happy2' : 'sly'} lx={-0.9} a={4 * tug} />
          </Door>
          <Bubble x={860} y={150} w={680} h={190} p={popIn(t, wd(11, 'nobody') - 0.12)} tail={[480, 90]}>
            <Txt x={0} y={-14} s={56} c={RED}>
              Nobody leaves
            </Txt>
            <Txt x={0} y={58} s={56} c={NAVY}>
              before cake!
            </Txt>
          </Bubble>
        </g>
      )}
      {s === 2 && (
        <g>
          <Close t={t} v={vl} bg="ballroom" d={0.25} held={<Holder t={t} pos={pos} x={X} y={RY + 6} s={RS} k={0.8} mood="calm" lx={0.95} a={t < out ? 2 : -4} />}>
            <Rig t={t} x={X} y={RY} s={RS} pos={pos} feel="strain" poles />
            <Forces t={t} pos={pos} x={X} y={RY} s={RS} words />
          </Close>
          <Big t={t} a={wd(11, "Lenz's") - 0.12} b={chg} x={960} y={190} s={200} c="#7b4dd6">
            Lenz's law
          </Big>
          <Big t={t} a={chg} x={960} y={92} s={84} c={NAVY}>
            the induced current
          </Big>
          <Big t={t} a={chg + 0.25} x={960} y={196} s={108} c="#7b4dd6">
            opposes the change
          </Big>
          <Note t={t} a={ind + 0.2} b={out} x={1130} y={1000} w={760}>
            flux growing: the coil pushes it away
          </Note>
          <Note t={t} a={out + 0.05} b={400} x={1130} y={1000} w={760}>
            flux falling: the coil pulls it back
          </Note>
        </g>
      )}
    </g>
  );
};

/* 12  It has to. If the coil helped him, one push would make light for ever, for free ... His arm is paying for this light. */
const S12: React.FC<T> = ({t}) => {
  const iff = wd(12, 'If') - 0.2,
    but = wd(12, 'But') - 0.2,
    his = wd(12, 'His') - 0.25,
    s = shot(t, [iff, but, his]);
  const X = 1260,
    p0 = wd(12, 'push') - 0.1,
    fly_: Path = (q) => {
      const d = Math.max(0, q - p0);
      return q < p0 ? -340 : -170 * (1 + Math.cos(Math.PI * 2 * (d * 0.55 + d * d * 0.33)));
    },
    has: Path = (q) => -340 + 200 * pr(q, L(12) - 0.4, iff + 0.4, lin);
  const v0 = fly(t, [[L(12) - 0.4, 900, 560, 1.16], [iff, 880, 560, 1.24]]),
    v1 = fly(t, [[iff, 960, 560, 1.0], [but, 1080, 570, 1.12]]),
    v3 = fly(t, [[his, 800, 640, 1.26], [LE(12) + 0.8, 900, 640, 1.4]]);
  const rewind = pr(t, but, but + 0.5);
  return (
    <g>
      <Paint />
      {s === 0 && (
        <Close t={t} v={v0} held={<Holder t={t} pos={has} x={1130} y={RY + 6} s={RS} k={0.8} mood="worry" lx={0.95} />}>
          <Rig t={t} x={1130} y={RY} s={RS} pos={has} feel="strain" poles coilFace="strain" />
          <Forces t={t} pos={has} x={1130} y={RY} s={RS} words />
        </Close>
      )}
      {s === 1 && (
        <g>
          <Place id="coilworld" v={v1} d={0.4} />
          <rect width={1920} height={1080} fill="#ffe6f3" opacity=".62" />
          <Rays x={1300} y={560} n={18} c="#fff6c0" o={0.75} a={t * 16} />
          <Layer v={v1}>
            <Rig t={t} x={X} y={RY} s={RS} pos={fly_} feel="joy" poles flipPoles />
            {t < p0 + 0.35 && <Kid t={t} id="boypush" x={X - 540 * RS - 270 - 260 * pr(t, p0 + 0.05, p0 + 0.35)} y={RY + 750} gh={1058} mood="happy2" lx={0.9} />}
            {t > p0 + 0.6 && <Kid t={t} id="boylounge" x={400} y={1010} gh={860} mood="laugh" lx={0.8} o={cl((t - p0 - 0.6) * 5)} />}
          </Layer>
          {t > wd(12, 'ever') - 0.2 && <Sparks t={t} n={26} x={100} y={80} w={1720} h={800} c="#ffb21f" r={36} />}
          <Big t={t} a={wd(12, 'helped') - 0.1} b={p0} x={960} y={170} s={120} c="#2a9a4c">
            if the coil helped...
          </Big>
          <Big t={t} a={wd(12, 'light') - 0.1} b={wd(12, 'free') - 0.1} x={960} y={170} s={120} c="#e07a00">
            light for ever?!
          </Big>
          <Big t={t} a={wd(12, 'free') - 0.1} b={but + 1} x={960} y={170} s={150} c="#e6336b">
            free light?!
          </Big>
        </g>
      )}
      {s === 2 && (
        <g>
          <Place id="coilworld" v={fly(t, [[but, 960, 560, 1.2], [his, 960, 560, 1.1]])} d={0.4} />
          <rect width={1920} height={1080} fill="#fff" opacity=".5" />
          <Layer v={fly(t, [[but, 1080, 570, 1.12], [his, 980, 570, 1.0]])}>
            <Rig t={t} x={X} y={RY} s={RS} pos={still} feel="sad" bulb="sad" on={0} />
          </Layer>
          {rewind < 1 && <Streaks t={-t} n={18} v={5200} c="#ff9ab0" o={0.8} />}
          <g transform={`translate(960 470) rotate(-9) scale(${popIn(t, wd(12, 'nature') - 0.1, 0.3)})`}>
            <rect x={-640} y={-150} width={1280} height={290} rx={34} fill="#fff5f0" stroke={RED} strokeWidth={22} />
            <rect x={-606} y={-116} width={1212} height={222} rx={20} fill="none" stroke={RED} strokeWidth={7} />
            <Txt x={0} y={62} s={176} c={RED}>
              impossible
            </Txt>
          </g>
          <Big t={t} a={wd(12, 'free', 2) - 0.35} x={960} y={860} s={110} c={NAVY}>
            nature does not do free
          </Big>
        </g>
      )}
      {s === 3 && (
        <g>
          <Room t={t} v={v3} sofa={false} behind={null}>
            <Shade x={720} y={1004} w={130} />
            <Kid t={t} id="boytired" x={720} y={1004} gh={620} mood={t > wd(12, 'paying') ? 'worry' : 'calm'} lx={0.8} ly={0.4} />
            <Table x={1130} y={1000} w={460} h={190} />
            <Till x={1130} y={750} s={0.78} out={pr(t, his + 0.1, wd(12, 'light', 2) + 0.2, lin)} rows={[['1 bulb', 'lit'], ['magnet', 'free'], ['coil', 'free'], ['work done', ''], ['paid by', 'arm']]} />
            <Guest t={t} x={1470} y={1010} s={390} seed={23} feel="calm" look={-1} />
          </Room>
          <Big t={t} a={wd(12, 'paying') - 0.1} x={560} y={150} s={100} c="#e6336b" r={-3}>
            work in, light out
          </Big>
        </g>
      )}
    </g>
  );
};

/* the time, in a corner */
const MiniClock: React.FC<{t: number; a: number; b?: number; mins: number; x?: number; y?: number; text: string}> = ({t, a, b = 1e9, mins, x = 210, y = 200, text}) => {
  const p = popUp(t, a, b);
  return p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <Clock t={t} x={0} y={0} r={120} mins={mins} />
      <rect x={-92} y={118} width={184} height={74} rx={20} fill="#fffdf6" stroke={INK} strokeWidth={5} />
      <Txt x={0} y={172} s={50} c={RED}>
        {text}
      </Txt>
    </g>
  );
};
/* 13  Then, a car horn. Grandma is early ... A revolving door. */
const S13: React.FC<T> = ({t}) => {
  const horn = wd(13, 'horn') - 0.05,
    he = wd(13, 'He') - 0.2,
    what = wd(13, 'What') - 0.2,
    rev = wd(13, 'A', 3) - 0.12,
    s = shot(t, [he, what, rev]);
  const drive = pr(t, L(13) - 0.6, horn - 0.1, eo),
    cx = mix(2500, 1010, drive),
    hop = t > horn ? Math.abs(Math.sin((t - horn) * 15)) * 14 * Math.exp(-(t - horn) * 3) : 0;
  const v = knock(fly(t, [[L(13) - 0.4, 1080, 600, 1.02], [horn, 1000, 640, 1.14], [wd(13, 'is') - 0.05, 1050, 660, 1.2], [he, 1090, 720, 1.52]]), t, horn, 8);
  const v1 = fly(t, [[he, 700, 600, 1.16], [what, 760, 590, 1.28]]);
  const flat = wd(13, 'flux') + 0.2,
    f = (q: number) => (q < flat ? 0.55 * Math.sin((q - he) * 5.2) : q < wd(13, 'never') - 0.1 ? 0.55 * Math.sin((flat - he) * 5.2) : 0.95 * Math.sin((q - wd(13, 'never') + 0.1) * 6.4 + Math.asin((0.55 * Math.sin((flat - he) * 5.2)) / 0.95)));
  const v2 = fly(t, [[what, 420, 620, 1.36], [rev, 520, 640, 1.24]]),
    v3 = fly(t, [[rev, 961, 560, 1.55], [rev + 0.8, 900, 580, 1.1], [LE(13) + 0.8, 930, 570, 1.16]]);
  const hits: [number, number][] = [0, 1, 2, 3, 4, 5, 6].map((i) => [what + 0.35 + i * 0.52, 0.8]),
    tired = pr(t, wd(13, 'never', 2) - 0.1, wd(13, 'tired'));
  return (
    <g>
      <Paint />
      {s === 0 && (
        <g>
          <Place id="gate" v={v} d={1}>
            <Car t={t} x={cx} y={1016 - hop} s={1.12} roll={(cx - 1010) * 1.1} honk={popUp(t, horn, horn + 1.1)}>
              <Kid t={t} id="grandma" x={150} y={384} gh={760} mood={t > horn ? 'laugh' : 'happy2'} lx={-0.8} />
            </Car>
          </Place>
          <Big t={t} a={horn - 0.05} b={wd(13, 'is')} x={620} y={330} s={170} c="#e07a00" r={-8}>
            beep beep!
          </Big>
          <Big t={t} a={wd(13, 'early') - 0.3} b={he} x={1200} y={170} s={150} c="#e6336b">
            early!
          </Big>
          <MiniClock t={t} a={wd(13, 'Grandma')} mins={357} text="5:57" />
        </g>
      )}
      {s === 1 && (
        <g>
          <Room t={t} v={v1} sofa={false}>
            <Shade x={410} y={1004} w={130} />
            <Kid t={t} id="boyidea" x={410} y={1004} gh={690} mood="worry" lx={0.9} ly={-0.5} />
          </Room>
          <Graph t={t} a={he} from={he - 4} x={1300} y={475} w={900} h={550} span={3.2} rows={[{f, c: '#e6336b', name: 'flux'}]} p={popIn(t, he + 0.1)} />
          <Big t={t} a={wd(13, 'never') - 0.1} x={1290} y={850} s={92} c="#e6336b">
            never stops changing
          </Big>
        </g>
      )}
      {s === 2 && (
        <g>
          <Hall t={t} v={v2} bell={{swing: cl(struck(t, hits), -40, 40), ring: ringing(t, hits), feel: 'strain'}}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const d = i % 2 ? -1 : 1,
                q = ((t - what) * mix(0.62, 0.3, tired) + i * 0.29) % 1;
              return <Guest key={i} t={t} x={d > 0 ? mix(-160, 1150, q) : mix(1150, -160, q)} y={900 + i * 24} s={300 + i * 14} seed={CROWD[i + 20].k} go={1} pace={mix(3.4, 1.3, tired)} flip={d < 0} feel={tired > 0.3 ? 'dizzy' : 'joy'} a={tired * 9} />;
            })}
            <Shade x={1010} y={1010} w={120} />
            <Kid t={t} id="boyidea" x={1010} y={1000} gh={600} mood={t > wd(13, 'never', 2) ? 'sly' : 'calm'} lx={-0.9} />
          </Hall>
          <Big t={t} a={wd(13, 'in') - 0.05} b={wd(13, 'never', 2) - 0.1} x={1200} y={130} s={120} c={BLUE}>
            in and out, all day
          </Big>
          <Big t={t} a={wd(13, 'never', 2) - 0.05} b={rev} x={1200} y={130} s={120} c="#e6336b">
            and never tired?
          </Big>
        </g>
      )}
      {s === 3 && (
        <g>
          <Turnstile t={t} v={v3} a={(t - rev) * 1.9} />
          <Big t={t} a={wd(13, 'revolving') - 0.12} x={960} y={140} s={140} c="#e6336b">
            a revolving door!
          </Big>
        </g>
      )}
    </g>
  );
};
/* the revolving door with guests who go round in it, and the boy who has just understood */
const Turnstile: React.FC<{t: number; v: View; a: number; boy?: boolean}> = ({t, v, a, boy = true}) => (
  <Revolve
    t={t}
    v={v}
    a={a}
    guests={(behind) =>
      [0, 1, 2, 3].map((i) => {
        const g = a + Math.PI / 4 + (i * Math.PI) / 2,
          z = Math.cos(g);
        return z <= 0 === behind ? <Guest key={i} t={t} x={961 + Math.sin(g) * 165} y={858 + z * 34} s={330 + z * 34} seed={[46, 45, 68, 37][i]} go={1} pace={2.2} feel="joy" flip={z < 0} look={z > 0 ? 0.8 : -0.8} gift={i === 0} /> : null;
      })
    }
  >
    {[0, 1, 2].map((i) => {
      const q = (t * 0.13 + i / 3 + 0.2) % 1;
      return <Guest key={i} t={t} x={i % 2 ? mix(2120, -200, q) : mix(-200, 2120, q)} y={1000 + i * 26} s={360 + i * 14} seed={[63, 54, 23][i]} go={1} pace={2.3} flip={i % 2 === 1} look={0.8} feel="joy" />;
    })}
    {boy && (
      <g>
        <Shade x={440} y={1010} w={140} />
        <Kid t={t} id="boyidea" x={440} y={1010} gh={720} mood="happy2" lx={0.8} />
      </g>
    )}
  </Revolve>
);

/* 14  So turn the coil. Facing the field, it catches plenty. Edge on, it catches none ... Now, something that spins. */
const S14: React.FC<T> = ({t}) => {
  const coil = wd(14, 'coil') - 0.35,
    face = wd(14, 'Facing') - 0.1,
    edge = wd(14, 'Edge') - 0.3,
    keep = wd(14, 'Keep') - 0.05,
    now = wd(14, 'Now') - 0.15;
  const turn = (q: number) => (q < face ? -Math.PI * 1.0 * (1 - pr(q, coil, face)) : q < keep ? (Math.PI / 2) * pr(q, edge, edge + 0.7) : Math.PI / 2 + turned(q, [[keep, 0], [keep + 0.7, 3.4], [now, 4.2]])),
    a = turn(t),
    w = Math.abs((turn(t + 0.02) - turn(t - 0.02)) / 0.04),
    flux = Math.abs(Math.cos(a)),
    open = pr(t, coil, coil + 0.7, ei);
  const v0 = fly(t, [[L(14) - 0.4, 930, 570, 1.16], [coil + 0.7, 961, 560, 1.55]]),
    v = fly(t, [[coil, 960, 560, 1.25], [face, 960, 560, 1.02], [edge, 990, 560, 1.08], [keep, 960, 560, 1.12], [now, 930, 570, 1.02]]),
    vp = fly(t, [[now, 960, 560, 1.02], [LE(14) + 0.8, 1010, 540, 1.18]]);
  const PX = 1000,
    PY = 1110,
    PH = 800,
    tip = at('boyidea', PX, PY, PH, 684, 22);
  return (
    <g>
      <Paint />
      {open < 1 && <Turnstile t={t} v={v0} a={(t - wd(13, 'A', 3) + 0.12) * 1.9} />}
      {t < now && (
        <Iris id="i14" x={960} y={560} p={open} c="#d9793f">
          <Place id="revolve" v={v} d={0.35} />
          <rect width={1920} height={1080} fill="#f4fbff" opacity=".66" />
          <Layer v={v}>
            <Spin t={t} x={960} y={600} s={1.22} a={a} w={w} field={cl((t - face + 0.5) * 2)} />
          </Layer>
          <Big t={t} a={face} b={edge} x={960} y={140} s={116} c="#e07a00">
            facing the field: plenty
          </Big>
          <Big t={t} a={edge + 0.15} b={keep} x={960} y={140} s={130} c={BLUE}>
            edge on: none
          </Big>
          <Big t={t} a={wd(14, 'spinning') - 0.15} b={now} x={960} y={140} s={116} c="#e6336b">
            spinning: always changing
          </Big>
          <g transform={`translate(1790 560) scale(${popIn(t, face + 0.1)})`}>
            <rect x={-62} y={-290} width={124} height={580} rx={30} fill="#fffdf6" stroke={INK} strokeWidth={6} />
            <rect x={-40} y={262 - 470 * flux} width={80} height={470 * flux + 4} rx={18} fill="#ff8a1f" />
            <Txt x={0} y={-236} s={42} c={NAVY}>
              flux
            </Txt>
          </g>
        </Iris>
      )}
      {t >= now && (
        <g>
          <Place id="party_blur" v={vp} d={0.6} />
          <Layer v={vp}>
            <Kid t={t} id="boyidea" x={PX} y={PY} gh={PH} mood={t > wd(14, 'spins') - 0.1 ? 'happy2' : 'calm'} lx={0.8} ly={-0.8} />
            <g transform={`translate(${tip[0] + sn(t, 0.5) * 5} ${tip[1] - 8}) rotate(${sn(t, 0.5) * 5})`}>
              <ellipse rx={190} ry={30} fill="#fff" stroke={INK} strokeWidth={6} />
              <ellipse cy={-5} rx={140} ry={18} fill="#d8edf2" />
              {[0, 1, 2, 3, 4].map((i) => {
                const g = t * 11 + (i * Math.PI * 2) / 5;
                return <Samosa key={i} x={Math.cos(g) * 105} y={-8 + Math.sin(g) * 12} s={0.95} />;
              })}
              <path d="M-215 -14Q-240 20 -200 40M215 -14Q240 20 200 40" stroke={BLUE} strokeWidth={9} fill="none" strokeLinecap="round" />
            </g>
            <Guest t={t} x={480} y={1070} s={470} seed={63} feel="joy" arms={0.7} look={0.9} />
            <Guest t={t} x={1610} y={1070} s={490} seed={46} feel="shock" look={-0.9} />
          </Layer>
          <Big t={t} a={wd(14, 'something') - 0.05} x={960} y={115} s={110} c="#e6336b">
            something that spins...
          </Big>
        </g>
      )}
    </g>
  );
};

/* where the bike stands in the den */
const BX = 900,
  BY = 606,
  BS = 0.62;
const COATS: [number, number, number, number, number][] = [[-40, 20, -8, 0, 1.25], [180, -60, 5, 1, 1.35], [420, 0, -4, 2, 1.35], [640, 110, 7, 3, 1.3], [60, 210, 4, 4, 1.3], [330, 190, -6, 5, 1.4], [560, 280, 3, 6, 1.3], [780, 300, 12, 7, 1.2], [270, 330, 2, 8, 1.3]];
const Den: React.FC<{t: number; v: View; children: any; art?: number}> = ({v, children, art = 0}) => (
  <Place id="den" v={v} d={1}>
    {art > 0 && (
      <g transform={`translate(1470 330) scale(${art})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
        <rect x={-160} y={-110} width={320} height={220} rx={8} fill="url(#mBrass)" />
        <rect x={-138} y={-88} width={276} height={176} fill="#ffe9d2" />
        <Sofa x={0} y={74} s={0.33} />
      </g>
    )}
    {children}
  </Place>
);
/* 15  His uncle has an exercise bike. It has been holding coats since the day it was bought. */
const S15: React.FC<T> = ({t}) => {
  const it = wd(15, 'It') - 0.1,
    slide = wd(15, 'day'),
    v = fly(t, [[L(15) - 0.4, 1330, 540, 1.5], [it, 1080, 640, 1.42], [slide, 960, 640, 1.2], [LE(15) + 0.8, 1010, 680, 1.36]]),
    d = pr(t, slide, slide + 0.75, ei);
  return (
    <g>
      <Paint />
      <Den t={t} v={v}>
        <Shade x={470} y={985} w={140} />
        <Kid t={t} id="boyidea" x={470} y={985} gh={690} mood={t > slide + 0.5 ? 'happy2' : 'sly'} lx={0.9} ly={0.2} />
        <Bike t={t} x={BX} y={BY} s={BS} ang={0.4} w={0} rider={null} tag />
        {COATS.map(([x, y, a, k, s], i) => (i === 8 || i === 4 ? <Coat key={i} x={BX + x * BS + d * (i === 8 ? 330 : -210)} y={BY + y * BS - 20 + d * (i === 8 ? 170 : 210)} s={s * 0.8} a={a + d * (i === 8 ? 84 : -80)} k={k} /> : <Coat key={i} x={BX + x * BS} y={BY + y * BS - 20} s={s * 0.8} a={a + sn(t, 3.3, i / 9)} k={k} />))}
        {t > slide + 0.4 && <Sparks t={t} n={5} x={BX + 30} y={BY + 200} w={170} h={140} c="#fff" r={26} />}
      </Den>
      <Big t={t} a={wd(15, 'exercise') - 0.1} b={it + 0.2} x={1330} y={160} s={130} c={BLUE}>
        exercise bike
      </Big>
      <Big t={t} a={wd(15, 'coats') - 0.1} x={1380} y={160} s={120} c="#e6336b" r={3}>
        coat holder
      </Big>
    </g>
  );
};

/* the speed of the coil through scenes 16, 17 and 18, in one place, so that wheel, graph and lamps always agree */
const SPEED = (): [number, number][] => [
  [wd(16, 'pedals') - 0.25, 0],
  [wd(16, 'pedals') + 0.5, 2.3],
  [wd(16, 'That') - 0.1, 2.3],
  [wd(16, 'from') + 0.2, 7],
  [wd(17, 'pedals') - 0.1, 8],
  [wd(17, 'heavy') + 0.3, 3],
  [wd(17, 'work'), 4],
  [wd(17, 'pedals', 2), 5],
  [wd(17, 'boy'), 14],
  [wd(18, 'stops') - 0.1, 14],
  [wd(18, 'stops') + 0.45, 0],
  [wd(18, 'shouts') - 0.1, 0],
  [wd(18, 'party'), 11],
];
const W_ = SPEED(),
  angle = (t: number) => turned(t, W_),
  speed = (t: number) => (angle(t + 0.02) - angle(t - 0.02)) / 0.04,
  /** the light of the sign: the size of the EMF, blurred a little by the eye when it flickers fast */
  shine = (t: number) => cl(speed(t) / 9) * (0.86 + 0.14 * Math.abs(Math.sin(angle(t))));

/* 16  Off go the coats. On goes the coil, between two magnets. He pedals ... from an AC generator. */
const S16: React.FC<T> = ({t}) => {
  const off = wd(16, 'Off') - 0.05,
    coil = wd(16, 'coil') - 0.1,
    mags = wd(16, 'magnets') - 0.25,
    ped = wd(16, 'He') - 0.05,
    every = wd(16, 'Every') - 0.2,
    that = wd(16, 'from') - 0.25,
    s = shot(t, [every, that]);
  const a = angle(t),
    w = speed(t);
  const v = knock(fly(t, [[L(16) - 0.4, 1010, 680, 1.36], [off, 1010, 680, 1.36], [off + 0.6, 1130, 620, 1.14], [wd(16, 'On') + 0.1, 1150, 620, 1.16], [coil + 0.2, 1300, 760, 1.5], [mags + 0.4, 1300, 740, 1.42], [ped, 1130, 640, 1.18], [every, 1130, 640, 1.24]]), t, coil + 0.25, 9),
    v2 = fly(t, [[that, 1180, 640, 1.3], [L(17) - 0.32, 1100, 600, 1.08]]),
    vc = fly(t, [[every, 960, 540, 1.1], [that, 960, 540, 1.0]]);
  const near = mix(0, 1, pr(t, mags, mags + 0.45, back));
  const e = Math.sin(a),
    dir = e > 0;
  const emf = (q: number) => Math.sin(angle(q));
  return (
    <g>
      <Paint />
      {s === 0 && (
        <Den t={t} v={v}>
          {t < ped - 0.05 && (
            <g>
              <Shade x={470} y={985} w={140} />
              <Kid t={t} id="boyidea" x={470} y={985} gh={690} mood="happy2" lx={0.9} ly={0.2} />
            </g>
          )}
          <Kid t={t} id="auntstop" x={mix(2100, 1690, pr(t, off - 0.3, off + 0.2))} y={985} gh={620} mood="shock" lx={-0.8} o={t < coil ? 1 : 0} />
          <Bike t={t} x={BX} y={BY} s={BS} ang={0.0 + a} w={w} rider={t > ped - 0.1 ? 'happy2' : null} coil={popIn(t, coil)} magnets={near} tag={t < ped - 0.1} />
          {t > ped - 0.15 && t < ped + 0.6 && <Poof t={t} a={ped - 0.12} x={BX + 90} y={BY - 60} r={190} c="#fff" />}
          {t < coil &&
            COATS.map(([x, y, g, k, s_], i) => {
              const q = pr(t, off + i * 0.09, off + 0.55 + i * 0.09);
              const fell = i === 8 ? [330, 170, 84] : i === 4 ? [-210, 210, -80] : [0, 0, 0];
              return <Coat key={i} x={mix(BX + x * BS + fell[0], 1660 + (i % 3) * 34, q)} y={mix(BY + y * BS - 20 + fell[1], 770 - i * 44, q) - Math.sin(q * Math.PI) * 300} s={mix(s_ * 0.8, 0.72, q)} a={mix(g + fell[2], g + (i % 2 ? 380 : -340), q)} k={k} />;
            })}
          <Glow x={BX + 700 * BS} y={BY + 372 * BS} r={330} c="#ffe27a" o={popUp(t, coil, coil + 0.8) * 0.8} />
        </Den>
      )}
      {s === 0 && (
        <g>
          <Big t={t} a={off + 0.1} b={wd(16, 'On') - 0.05} x={620} y={180} s={130} c={BLUE}>
            coats off
          </Big>
          <Big t={t} a={coil - 0.05} b={mags} x={1380} y={180} s={140} c="#b4561d">
            coil on
          </Big>
          <Big t={t} a={mags} b={ped} x={1380} y={180} s={130} c="#e6336b">
            two magnets
          </Big>
        </g>
      )}
      {s === 1 && (
        <g>
          <Place id="den_blur" v={vc} d={0.6} />
          <rect width={1920} height={1080} fill="#f4fbff" opacity=".4" />
          <Layer v={vc}>
            <g transform="translate(560 610)">
              <Bike t={t} x={-700 * 1.42} y={-372 * 1.42} s={1.42} ang={a} w={Math.max(w, 2)} rider={null} coil={1} magnets={1} field={1} close />
            </g>
          </Layer>
          <Graph t={t} a={every} from={wd(16, 'pedals')} x={1450} y={560} w={830} h={420} span={4.4} rows={[{f: emf, c: '#e6336b', name: 'current'}]} p={popIn(t, every + 0.1)} />
          <g transform={`translate(1450 860) scale(${popIn(t, wd(16, 'current') - 0.1)})`}>
            <rect x={-330} y={-56} width={660} height={112} rx={56} fill={dir ? '#e6336b' : BLUE} stroke="#fff" strokeWidth={8} />
            <Txt x={0} y={20} s={58}>
              {dir ? 'pink side: out' : 'pink side: in'}
            </Txt>
          </g>
          <Big t={t} a={wd(16, 'half') - 0.1} b={wd(16, 'alternating') - 0.15} x={960} y={150} s={110} c={NAVY}>
            every half turn, it flips
          </Big>
          <Big t={t} a={wd(16, 'alternating') - 0.12} b={that + 0.1} x={960} y={150} s={140} c="#e6336b">
            alternating current
          </Big>
        </g>
      )}
      {s === 2 && (
        <g>
          <Den t={t} v={v2}>
            <Bike t={t} x={BX} y={BY} s={BS} ang={a} w={w} rider="happy2" coil={1} magnets={1} />
          </Den>
          <Big t={t} a={wd(16, 'AC') - 0.15} x={1420} y={150} s={116} c="#e6336b">
            AC generator
          </Big>
        </g>
      )}
      <Note t={t} a={every + 0.4} b={400} x={960} y={1022} w={960}>
        Simplified. A real one needs many turns of wire.
      </Note>
    </g>
  );
};

/* the wire from the bike to the sign, with a plug that goes in at moment a */
const Plug: React.FC<{t: number; a: number; on: number}> = ({t, a, on}) => {
  const p = pr(t, a - 0.45, a), // it goes in on the word
   
    x = mix(1500, 1640, p),
    y = mix(700, 640, p),
    d = `M${BX + 700 * BS} ${BY + 566 * BS}C1400 1050 1610 1060 1590 880C1575 760 ${x - 150} ${y} ${x - 60} ${y}`;
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={17} fill="none" />
      <path d={d} stroke={on > 0.1 ? '#ffd23a' : '#d9793f'} strokeWidth={10} fill="none" />
      <g transform={`translate(1770 640)`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <rect x={-80} y={-96} width={170} height={192} rx={18} fill="#fffdf6" />
        <g stroke="none"><Txt x={8} y={-34} s={52} c="#1f6e74">
          70
        </Txt></g>
        <circle cx={8} cy={30} r={34} fill={on > 0.1 ? '#fff2a0' : '#dfe9ec'} />
        <rect x={-96} y={-26} width={26} height={52} rx={6} fill="url(#mSteel)" />
      </g>
      <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <path d="M20 -13H52M20 13H52" strokeWidth={10} />
        <rect x={-62} y={-32} width={86} height={64} rx={15} fill="#e6336b" />
      </g>
      {t > a && t < a + 0.5 && <Sparks t={t} n={6} x={1600} y={560} w={120} h={140} c={GOLD} r={24} />}
    </g>
  );
};
/* 17  But when he plugs in the sign, the pedals turn heavy ... He pedals like a boy who has never seen a sofa. */
const S17: React.FC<T> = ({t}) => {
  const plug = wd(17, 'in') + 0.05,
    heavy = wd(17, 'heavy') - 0.1,
    lenz = wd(17, "Lenz's") - 0.2,
    handle = wd(17, 'the', 3) - 0.15,
    mad = wd(17, 'he', 2) - 0.2,
    s = shot(t, [lenz, handle, mad]);
  const a = angle(t),
    w = speed(t),
    on = t > plug ? shine(t) : 0;
  const v = knock(fly(t, [[L(17) - 0.32, 1100, 600, 1.08], [wd(17, 'when'), 1300, 640, 1.2], [plug, 1400, 640, 1.3], [plug + 0.7, 1160, 620, 1.12], [heavy, 1040, 620, 1.26], [lenz, 1010, 600, 1.36]]), t, plug, 8),
    v1 = fly(t, [[lenz, 1300, 650, 1.24], [handle, 1260, 650, 1.32]]),
    vh = fly(t, [[handle, 1010, 640, 1.3], [wd(17, 'handle'), 985, 645, 1.58], [mad, 985, 645, 1.6]]),
    vm = fly(t, [[mad, 1080, 640, 1.3], [wd(17, 'boy') + 0.1, 1090, 580, 1.1], [LE(17) + 0.8, 1060, 560, 1.18]]),
    grow = pr(t, wd(17, 'More') - 0.1, wd(17, 'work') + 0.1, lin);
  return (
    <g>
      <Paint />
      {s < 2 && (
        <Den t={t} v={s ? v1 : v}>
          <Bike t={t} x={BX} y={BY} s={BS} ang={a} w={w} rider={t > heavy ? 'worry' : 'happy2'} coil={1} magnets={1} load={pr(t, heavy, heavy + 0.4) * 1.1} lean={t > heavy ? 5 : 0} sweatN={t > heavy + 0.2 ? 4 : 0} />
          <g transform={`translate(${(1 - pr(t, L(17) - 0.2, L(17) + 0.45)) * 700} 0)`}>
            <Plug t={t} a={plug} on={on} />
          </g>
          {s === 1 && <Kid t={t} id="auntstop" x={mix(1920, at0(1424), pr(t, lenz, lenz + 0.4, back))} y={985} gh={620} mood="sly" lx={-0.9} a={sn(t, 0.5) * 1.5} />}
        </Den>
      )}
      {s === 0 && (
        <g>
          <Big t={t} a={wd(17, 'plugs') - 0.1} b={wd(17, 'pedals') - 0.1} x={1400} y={150} s={104} c={BLUE}>
            sign plugged in
          </Big>
          <Big t={t} a={heavy} b={lenz} x={1500} y={200} s={160} c="#7b4dd6">
            heavy!
          </Big>
        </g>
      )}
      {s === 1 && (
        <g>
          <Big t={t} a={lenz + 0.1} b={handle} x={1420} y={120} s={96} c="#7b4dd6">
            Lenz's law again
          </Big>
          {[['light', '#ffb21f', 0], ['work', '#7b4dd6', 1]].map(([n, c, i]) => (
            <g key={n} transform={`translate(${470 + +i * 940} 1000) scale(${popIn(t, wd(17, 'More', 1 + +i) - 0.12)})`}>
              <rect x={-400} y={-52} width={900} height={104} rx={30} fill="#fffdf6" stroke={INK} strokeWidth={6} />
              <Txt x={-370} y={20} s={56} c={NAVY} anchor="start">
                {'more ' + n}
              </Txt>
              <rect x={0} y={-28} width={470 * mix(0.25, 1, grow)} height={56} rx={16} fill={c as string} />
            </g>
          ))}
        </g>
      )}
      {s === 2 && (
        <g>
          <Door t={t} v={vh} open={0.0} handle={Math.max(0.01, pr(t, wd(17, 'handle'), wd(17, 'moves') + 0.2) * (0.8 + 0.2 * sn(t, 0.3)))} />
          <MiniClock t={t} a={handle + 0.1} mins={359} text="5:59" />
          <Big t={t} a={wd(17, 'moves') - 0.3} x={1390} y={260} s={130} c="#e6336b" r={-4}>
            she's here!
          </Big>
        </g>
      )}
      {s === 3 && (
        <g>
          <Den t={t} v={vm} art={1}>
            <Bike t={t} x={BX - 60} y={BY} s={BS} ang={a} w={w} rider={t > wd(17, 'boy') ? 'shock' : 'worry'} coil={1} magnets={1} load={0.7} lean={6} sweatN={6} lx={0.9} />
          </Den>
          {t > wd(17, 'boy') - 0.2 && <Streaks t={t} n={22} v={4600} c="#fff" o={0.75} y0={160} y1={1000} />}
          <Big t={t} a={wd(17, 'never') - 0.1} x={620} y={150} s={110} c={BLUE}>
            what is a sofa?
          </Big>
        </g>
      )}
    </g>
  );
};
/** stand the aunt so that her palm rests on something at x */
const at0 = (x: number) => x - at('auntstop', 0, 985, 620, 38, 229)[0];

const FANS: [number, number, number, number][] = [[420, 1000, 380, 45], [560, 1040, 400, 37], [250, 1040, 380, 59], [1330, 1010, 390, 46], [1490, 1040, 410, 63], [1650, 1000, 380, 54], [1790, 1040, 400, 43], [700, 1050, 370, 41]];
const FANS18: [number, number, number, number][] = [[430, 1000, 380, 45], [590, 1040, 390, 37], [260, 1040, 380, 59], [730, 1055, 350, 41], [1660, 1010, 390, 46], [1800, 1040, 400, 54]];
/* the lamps of the sign come on in a wave from left to right */
const wave = (t: number, a: number) => (i: number) => cl((t - a) * 5 - rnd(i) * 0.6 - (i < 90 ? 0 : 0.7));
/* 18  The door opens. Seventy! Grandma gasps. Everybody cheers. So the boy stops, to take a bow. Dark ... */
const S18: React.FC<T> = ({t}) => {
  const op = wd(18, 'opens') - 0.3,
    sev = wd(18, 'Seventy') - 0.12,
    gasp = wd(18, 'Grandma') + 0.35,
    so = wd(18, 'So') - 0.2,
    dark = wd(18, 'Dark') - 0.12,
    keep = wd(18, 'Keep') - 0.1,
    s = shot(t, [sev, so, dark, keep]);
  const a = angle(t),
    w = speed(t);
  const vh = fly(t, [[L(18) - 0.4, 960, 600, 1.2], [sev, 960, 600, 1.45]]),
    v = fly(t, [[sev, 962, 540, 1.5], [sev + 0.7, 962, 540, 1.42], [gasp, 1130, 580, 1.2], [wd(18, 'Everybody'), 1180, 620, 1.32], [so, 962, 560, 1.03]]),
    vb = fly(t, [[so, 1100, 640, 1.16], [wd(18, 'bow') - 0.1, 900, 620, 1.3], [dark, 860, 620, 1.36]]),
    vd = fly(t, [[dark, 980, 580, 1.12], [keep, 980, 580, 1.2]]),
    vk = fly(t, [[keep, 1000, 620, 1.12], [LE(18) + 0.8, 1060, 610, 1.24]]);
  const enter = pr(t, op, op + 1.0, eo),
    cheer = wd(18, 'cheers') - 0.35,
    bowed = wd(18, 'take') - 0.1,
    back2 = wd(18, 'shouts');
  return (
    <g>
      <Paint />
      {s === 0 && (
        <Door
          t={t}
          v={vh}
          open={pr(t, op, op + 0.6, back)}
          outside={
            <g>
              <Shade x={960} y={mix(900, 930, enter)} w={130} />
              <Kid t={t} id="grandma" x={960} y={mix(890, 930, enter)} gh={mix(520, 620, enter)} mood="happy2" ly={-0.2} />
            </g>
          }
        />
      )}
      {(s === 1 || s === 3) && (
        <g>
          <Room t={t} v={s === 1 ? v : vd} power={0} sign={s === 1 ? wave(t, sev + 0.05) : 0} sofa={false}>
            <Shade x={1400} y={1004} w={140} />
            {FANS18.map(([x, y, h, k], i) => {
              const j = s === 1 && t > cheer ? Math.abs(Math.sin((t - cheer) * 7 + i)) * 60 : 0;
              return <Guest key={k} t={t} x={x} y={y} s={h} seed={k} up={j} feel={s === 3 ? 'shock' : t > cheer ? 'joy' : 'shock'} arms={s === 1 && t > cheer ? 1 : 0} look={s === 3 ? 0 : x > 960 ? -0.8 : 0.8} />;
            })}
            <Kid t={t} id="grandma" x={1400} y={1004} gh={640} mood={s === 3 ? 'shock' : t > cheer ? 'laugh' : t > gasp - 0.2 ? 'shock' : 'happy2'} lx={s === 3 ? 0 : -0.7} ly={-0.5} />
          </Room>
          {s === 1 && <Confetti t={t} a={cheer} x={960} y={420} n={90} v={1500} />}
          <Big t={t} a={wd(18, 'Seventy') - 0.05} b={wd(18, 'Everybody') - 0.1} x={960} y={130} s={170} c="#e6336b">
            seventy!
          </Big>
          <Big t={t} a={dark} b={keep} x={960} y={180} s={200} c={BLUE}>
            dark!
          </Big>
        </g>
      )}
      {(s === 2 || s === 4) && (
        <g>
          <Den t={t} v={s === 2 ? vb : vk} art={1}>
            <Bike t={t} x={BX} y={BY} s={BS} ang={a} w={w} rider={(s === 2 && t < bowed) || (s === 4 && t > back2 + 0.1) ? (s === 4 ? 'worry' : 'happy') : null} coil={1} magnets={1} sweatN={3} />
            {s === 2 && t > bowed && (
              <g>
                <Shade x={640} y={985} w={150} />
                <Kid t={t} id="boybow" x={640} y={985} gh={690} mood="happy" a={-7 * Math.sin(cl((t - bowed) / 1.2) * Math.PI)} />
              </g>
            )}
            {s === 4 && t <= back2 + 0.1 && (
              <g>
                <Shade x={640} y={985} w={150} />
                <Kid t={t} id="boybow" x={640} y={985} gh={690} mood="shock" lx={0.7} />
              </g>
            )}
            {s === 2 && <Poof t={t} a={bowed - 0.05} x={BX - 80} y={BY + 60} r={190} c="#fff" />}
            {s === 4 && <Poof t={t} a={back2} x={BX - 40} y={BY} r={210} c="#fff" />}
            {s === 4 &&
              [[330, 1010, 400, 45], [170, 1040, 420, 46], [480, 1050, 380, 41]].map(([x, y, h, k]) => <Guest key={k} t={t} x={x} y={y} s={h} seed={k} feel="cross" point={1} look={0.9} up={Math.abs(sn(t, 0.5, k)) * 22} />)}
            {s === 4 && [[1560, 1010, 400, 37], [1720, 1040, 410, 63]].map(([x, y, h, k]) => <Guest key={k} t={t} x={x} y={y} s={h} seed={k} feel="cross" point={1} flip look={0.9} up={Math.abs(sn(t, 0.5, k)) * 22} />)}
          </Den>
          <Big t={t} a={wd(18, 'stops') - 0.05} b={bowed} x={620} y={180} s={120} c={BLUE}>
            he stops...
          </Big>
          <Big t={t} a={keep} x={540} y={130} s={122} c="#e6336b">
            keep moving!
          </Big>
        </g>
      )}
    </g>
  );
};

/* 19  The power comes back, and he falls on the sofa. Far away, falling water or steam is turning a generator, so he can sit down. */
const S19: React.FC<T> = ({t}) => {
  const pow = wd(19, 'power') + 0.1,
    fall = wd(19, 'falls') - 0.15,
    far = wd(19, 'Far') - 0.2,
    so = wd(19, 'so') - 0.15,
    s = shot(t, [far, so]);
  const power = t < pow ? 0 : t < pow + 0.1 ? 0.8 : t < pow + 0.2 ? 0.2 : 1,
    d = pr(t, fall, fall + 0.45, ei),
    landed = t > fall + 0.45;
  const v = knock(fly(t, [[L(19) - 0.4, 960, 540, 1.03], [pow + 0.4, 960, 560, 1.06], [fall, 780, 620, 1.16], [far, 640, 650, 1.36]]), t, fall + 0.45, 12),
    vd = fly(t, [[far, 760, 600, 1.45], [wd(19, 'water') - 0.2, 900, 560, 1.1], [so, 960, 555, 1.02]]),
    vs = fly(t, [[so, 560, 700, 1.3], [LE(19) + 0.9, 560, 660, 1.5]]);
  return (
    <g>
      <Paint />
      {(s === 0 || s === 2) && (
        <Room t={t} v={s ? vs : v} power={s ? 1 : power} sign={s ? 1 : Math.max(power, 0)} lounge={landed || s ? (s ? 'happy2' : 'laugh') : null} lx={0.5} ly={-0.1} shut={s && t > wd(19, 'down') ? 1 : 0}>
          {s === 0 && t > pow + 0.2 && t < fall && (
            <g>
              <Shade x={640} y={1010} w={140} />
              <Kid t={t} id="boybow" x={640} y={1010} gh={690} mood="happy2" a={-6 * Math.sin(cl((t - pow - 0.2) / 0.9) * Math.PI)} />
            </g>
          )}
          {!landed && s === 0 && (t <= pow + 0.2 || t >= fall) && <Kid t={t} id="boytired" x={mix(620, 480, d)} y={mix(1020, 900, d) - Math.sin(d * Math.PI) * 130} gh={651} mood="worry" a={-70 * d} lx={0.2} ly={0.4} />}
          {(s === 0 ? FANS.slice(3, 7) : FANS.slice(3, 5)).map(([x, y, h, k], i) => (
            <Guest key={k} t={t} x={x - 250} y={y} s={h} seed={k} feel={t > pow ? 'joy' : 'shock'} arms={t > pow ? 1 : 0} up={t > pow ? Math.abs(Math.sin(t * 6 + i)) * 34 : 0} a={t > pow ? Math.sin(t * 6 + i) * 8 : 0} />
          ))}
        </Room>
      )}
      {s === 0 && (
        <Big t={t} a={wd(19, 'power') - 0.05} b={fall} x={960} y={170} s={150} c="#e07a00">
          power's back!
        </Big>
      )}
      {s === 1 && (
        <g>
          <Place id="dam" v={vd} d={1}>
            {[...Array(34)].map((_, i) => {
              const q = (t * 1.15 + rnd(i * 3)) % 1,
                x = 330 + rnd(i) * 660;
              return <path key={i} d={`M${x} ${440 + q * 320}v${46 + rnd(i * 5) * 50}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.75 * Math.sin(q * Math.PI)} />;
            })}
            {[...Array(12)].map((_, i) => {
              const q = (t * 0.55 + rnd(i * 7)) % 1;
              return <circle key={i} cx={340 + rnd(i * 2) * 640} cy={830 - q * 110} r={20 + q * 46} fill="#fff" opacity={0.5 * (1 - q)} />;
            })}
          </Place>
          <Turbine t={t} x={500} y={765} s={1.05} p={popIn(t, wd(19, 'water') - 0.3)} />
          <Turbine t={t} x={1390} y={765} s={1.05} steam p={popIn(t, wd(19, 'steam') - 0.15)} />
          <Tag t={t} a={wd(19, 'water') - 0.1} x={500} y={1008} s={50} c={BLUE}>
            falling water
          </Tag>
          <Tag t={t} a={wd(19, 'steam')} x={1390} y={1008} s={50} c="#e0672a">
            steam
          </Tag>
          <Big t={t} a={wd(19, 'generator') - 0.2} x={960} y={160} s={130} c="#e6336b">
            still turning!
          </Big>
        </g>
      )}
    </g>
  );
};

/* 20  The magnet? Back in its coil, doing nothing. It was never the magnet that lit the party. It was the change. */
const S20: React.FC<T> = ({t}) => {
  const it = wd(20, 'It') - 0.2,
    was = wd(20, 'It', 2) - 0.2,
    chg = wd(20, 'change') - 0.15,
    s = shot(t, [it, was]);
  const pos: Path = (q) => -330 * pr(q, chg, chg + 0.55),
    X = 1130,
    XE = 1290;
  const v = fly(t, [[L(20) - 0.4, 1250, 570, 1.5], [wd(20, 'Back'), 1130, 570, 1.2], [it, 1100, 570, 1.1]]),
    vr = fly(t, [[it, 1100, 560, 1.2], [was, 962, 555, 1.03]]),
    vc = knock(fly(t, [[was, 900, 570, 1.02], [LE(20) + 1, 960, 575, 1.12]]), t, chg + 0.2, 10);
  return (
    <g>
      <Paint />
      {s === 0 && (
        <g>
          <Close t={t} v={v}>
            <Rig t={t} x={X} y={RY} s={RS} pos={still} hat={1} feel="sleep" bulb="bored" />
          </Close>
          {t < wd(20, 'doing') - 0.1 && <Zzz t={t} x={1110} y={330} s={80} />}
          <Big t={t} a={wd(20, 'doing') - 0.1} b={it} x={960} y={170} s={130} c={BLUE}>
            doing nothing. again.
          </Big>
        </g>
      )}
      {s === 1 && (
        <Room t={t} v={vr} power={1} sign={1} lounge="happy2" lx={0.9} pos={still} hat={1} bulb="calm">
          <Shade x={1130} y={1004} w={140} />
          {[[800, 1050, 330, 59], [1560, 1055, 340, 46], [1700, 1030, 380, 45], [1830, 1010, 370, 54]].map(([x, y, h, k], i) => (
            <Guest key={k} t={t} x={x} y={y} s={h} seed={k} feel="joy" arms={i % 2} up={Math.abs(Math.sin(t * 6 + i)) * 26} a={Math.sin(t * 6 + i) * 6} />
          ))}
          <Kid t={t} id="grandma" x={1130} y={1012} gh={640} mood="laugh" a={sn(t, 1.05) * 2.5} />
          <Cross t={t} a={wd(20, 'magnet', 2) - 0.1} x={1392} y={585} s={74} />
        </Room>
      )}
      {s === 2 && (
        <g>
          <Close t={t} v={vc} held={<Holder t={t} pos={pos} x={XE} y={RY + 10} s={RS} k={0.86} lazy mood={t > chg ? 'happy' : 'sly'} lx={0.95} />}>
            <Rig t={t} x={XE} y={RY} s={RS} pos={pos} feel={t > chg ? 'joy' : 'sleep'} bulb={t > chg ? 'joy' : 'calm'} />
          </Close>
          <Big t={t} a={wd(20, 'the', 4) - 0.1} b={LE(20) + 1.7} x={1010} y={190} s={190} c="#e6336b">
            the change!
          </Big>
        </g>
      )}
      <Recap t={t} a={LE(20) + 1.7} rows={['Magnetic flux: the field passing through a coil.', "Faraday's law: faster change of flux, bigger emf.", "Lenz's law: the current opposes that change.", 'AC generator: a turning coil, always changing flux.']} />
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#9fc9e8', 700, 500]},
  {C: S2, from: ['#3aa3a3', 520, 760]},
  {C: S3, k: 'cut'},
  {C: S4, from: [GOLD, 960, 540]},
  {C: S5, from: ['#d9793f', 1500, 600]},
  {C: S6, k: 'dis'},
  {C: S7, from: ['#d9793f', 1200, 420]},
  {C: S8, from: ['#e3a636', 400, 540]},
  {C: S9, k: 'cut'},
  {C: S10, from: ['#7b4dd6', 1200, 560]},
  {C: S11, k: 'dis'},
  {C: S12, k: 'zoom'},
  {C: S13, from: ['#f3b02c', 1300, 700]},
  {C: S14, k: 'cut'},
  {C: S15, from: ['#4b7bd8', 1300, 600]},
  {C: S16, k: 'cut'},
  {C: S17, k: 'cut'},
  {C: S18, from: ['#3aa3a3', 960, 600]},
  {C: S19, k: 'zoom'},
  {C: S20, from: [GOLD, 1300, 560]},
];
