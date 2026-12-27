// Lines 0 to 6: the door, the closed hotel, the first minutes, the balance.
import React from 'react';
import {Glow, L, LE, Layer, Motes, Place, Pop, Rain, Rays, Spark, Sparks, Txt, back, cl, eio, eo, ei, fly, knock, mix, pr, rnd, sn, wd} from '@kit';
import {BLUE, Board, Both, Bubble, CREAM, Chair, GOLDY, Guest, Kid, LINE, NAVY, Paint, RUBY, Shade, Sweat, WallClock, at, popIn} from './cast';
import {Ballroom, Band, Dancers, House, Lobby, Shots} from './sets';
import {SIM, clock, count} from './sim';

type T = {t: number};
export const BX = 792,
  BY = 966,
  BG = 410; // the boy at the door of the lobby
/** the letter z, for things that look asleep */
export const Zzz: React.FC<{t: number; x: number; y: number; s?: number; o?: number; c?: string}> = ({t, x, y, s = 1, o = 1, c = NAVY}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const q = (t / 2.6 + i / 3) % 1;
      return (
        <g key={i} transform={`translate(${x + (q * 90 + sn(t, 1.7, i * 0.3) * 8) * s} ${y - q * 110 * s}) rotate(${sn(t, 2.1, i * 0.3) * 14})`} opacity={Math.sin(q * Math.PI)}>
          <text fontFamily="Montserrat" fontWeight={800} fontSize={(26 + q * 40) * s} fill={c} stroke={CREAM} strokeWidth={9 * s} paintOrder="stroke" strokeLinejoin="round" textAnchor="middle">
            z
          </text>
        </g>
      );
    })}
  </g>
);
const flows = clock([[0, 12], [42, 24]]); // the calm quarter of an hour at 80 and 40

/* 0  Nothing is happening in this hotel ... about to fall over? */
export const S0: React.FC<T> = ({t}) => {
  const boy = wd(0, 'So', 2) - 0.1,
    fall = wd(0, 'fall') - 0.1,
    slip = pr(t, fall, fall + 0.8, eio);
  const v = knock(fly(t, [[0, 960, 372, 3.5], [2.2, 960, 376, 3.1], [boy, 960, 420, 2.1], [boy + 0.75, 960, 700, 1.08], [wd(0, 'door'), 930, 720, 1.2], [fall, 880, 770, 1.75], [LE(0) + 0.8, 860, 790, 1.9]]), t, boy + 0.62, 14);
  const g = (n: string) => (t - wd(0, n)) / 0.9;
  return (
    <g>
      <Paint />
      <Lobby t={t} v={v} C={flows} board={{glint: [g('eighty'), g('forty')]}}
        stuff={[{y: BY, el: (
          <g key="boy">
            <Shade x={BX - 10} y={BY} w={120} />
            {t < fall + 0.25 ? (
              <Kid t={t} id="push" x={BX + sn(t, 0.9) * 4} y={BY} gh={BG} mood="worry" pant={1} a={sn(t, 0.9) * 0.8} />
            ) : (
              <Kid t={t} id="tired" x={BX + 46} y={BY + 4} gh={BG} mood="tired" pant={2} a={5 + slip * 9 + sn(t, 2.2) * 2} />
            )}
            <Sweat t={t} x={BX + (t < fall + 0.25 ? 14 : 50)} y={BY - BG * 0.84} s={0.8} n={5} />
          </g>
        )}, {y: 1052, el: <Chair key="c" t={t} x={250} y={1056} gh={BG} soft={0.1} card />}]}>
        <Motes t={t} n={26} c="#fff6d0" o={0.6} />
      </Lobby>
      {t < boy + 0.3 && <Zzz t={t} x={1590} y={360} s={1.9} o={1 - pr(t, boy, boy + 0.3)} />}
    </g>
  );
};

/* 1  It is his aunt's hotel ... He thinks about it a lot. */
export const S1: React.FC<T> = ({t}) => {
  const push = wd(1, 'push') - 0.7,
    sit = wd(1, 'may') - 0.2,
    vel = wd(1, 'velvet') - 0.35,
    think = wd(1, 'thinks') - 0.25;
  const v = fly(t, [[L(1) - 0.4, 420, 660, 1.75], [push - 0.5, 440, 670, 1.7], [push + 0.35, 900, 740, 1.55], [sit - 0.1, 920, 740, 1.62], [sit + 0.8, 560, 800, 1.35], [vel - 0.2, 560, 860, 1.6]]);
  const beam = pr(t, sit + 0.5, sit + 1.3),
    cl2 = popIn(t, think, 0.5);
  const lob = (view: any, chairGh = BG) => (
    <Lobby t={t} v={view} C={flows} show={(w) => (w.x < 760 && w.y > 990 && w.x > 380 && t > sit - 0.6 ? null : {})}
      stuff={[
        {y: 760, el: (
          <g key="aunt">
            <Shade x={236} y={862} w={86} />
            <Kid t={t} id="auntcome" x={236} y={864} gh={366} mood={t > wd(1, 'holiday') ? 'happy' : 'happy2'} flip lx={0.6} a={sn(t, 2.4) * 0.8} />
          </g>
        )},
        {y: BY, el: (
          <g key="boy">
            <Shade x={BX - 10} y={BY} w={120} />
            <Kid t={t} id="push" x={BX + sn(t, 0.9) * 4} y={BY} gh={BG} mood={t > sit ? 'happy2' : 'worry'} pant={1} />
            {t < sit && <Sweat t={t} x={BX + 14} y={BY - BG * 0.84} s={0.7} />}
          </g>
        )},
        {y: 1040, el: <Chair key="c" t={t} x={470} y={1046} gh={chairGh} soft={0.25} card glow={beam} />},
      ]}>
      {beam > 0 && <path d="M150 100L420 100L790 1060H400Z" fill="#fff3b8" opacity={0.36 * beam} />}
      {beam > 0 && <Motes t={t} n={34} c="#fff0a8" o={0.9 * beam} />}
    </Lobby>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => lob(v)],
        [vel, () => {
          const z = fly(t, [[vel, 900, 500, 1.02], [think + 0.3, 960, 620, 1.2]]);
          return (
            <g>
              <Place id="lobby_blur" v={fly(t, [[vel, 700, 600, 1.3], [think, 800, 600, 1.4]])} d={1} />
              <Glow x={960} y={420} r={900} c="#fff0b0" o={0.8} />
              <Rays x={960} y={460} n={14} r={1500} c="#fff3b8" o={0.35} a={t * 6} />
              <Layer v={z}>
                <Chair t={t} x={720} y={1130} gh={1060} soft={0.55 + 0.4 * Math.abs(sn(t, 1.6))} />
                <Sparks t={t} n={12} x={960} y={560} w={760} h={700} r={26} c="#fff6d0" />
              </Layer>
            </g>
          );
        }, 'iris', [700, 640]],
        [think, () => (
          <g>
            {lob(fly(t, [[think, 660, 740, 1.42], [LE(1) + 0.7, 650, 750, 1.5]]))}
            <Bubble x={530} y={310} s={cl2 * 0.86} w={760} h={520} tail={[600, 262]} think>
              <clipPath id="dream">
                <rect x={-374} y={-254} width={748} height={508} rx={120} />
              </clipPath>
              <g clipPath="url(#dream)">
                <rect x={-380} y={-260} width={760} height={520} fill="#ffe9ee" />
                <Rays x={-30} y={0} n={12} r={620} c="#fff" o={0.7} a={t * 8} />
                <Chair t={t} x={-200} y={226} gh={430} soft={1} sat={1} stool={1} />
                <Kid t={t} id="sit" x={-200 + 455 * (430 / 1257)} y={230} gh={430} mood="bliss" a={sn(t, 2.6) * 1.2} />
                {[0, 1, 2].map((i) => (
                  <Spark key={i} x={[-300, 220, 300][i]} y={[-120, -170, 40][i]} r={30 + 8 * sn(t, 1.3, i * 0.3)} c="#ffc4cf" />
                ))}
              </g>
            </Bubble>
          </g>
        )],
      ]} />
    </g>
  );
};

/** the street side of the hotel. open = how far the glass doors stand open */
export const Porch: React.FC<{t: number; v: any; open: number; rain?: number; children?: any; behind?: any}> = ({t, v, open, rain = 1, children, behind}) => (
  <g>
    <Place id="porch" v={v} d={1}>
      {behind}
      {open < 1 && (
        <g>
          <clipPath id="gate">
            <path d="M780 508H1140V858H780Z" />
          </clipPath>
          <g clipPath="url(#gate)">
            {[-1, 1].map((d) => (
              <g key={d} transform={`translate(${960 + d * 176} 510) scale(${-d * mix(0.3, 1, 1 - open)} 1)`} opacity={cl((1 - open) * 8)}>
                <rect width={175} height={346} fill="#7a4e2c" stroke={LINE} strokeWidth={4} />
                <rect x={16} y={18} width={143} height={238} fill="#d3e9f2" stroke={LINE} strokeWidth={3} />
                <path d="M16 100H159M88 18V256" stroke="#7a4e2c" strokeWidth={9} />
                <path d="M24 170L92 40H120L24 220Z" fill="#fff" opacity={0.7} />
                <rect x={16} y={272} width={143} height={60} fill="url(#hBrass)" stroke={LINE} strokeWidth={3} />
                <path d="M150 128V218" stroke={LINE} strokeWidth={15} strokeLinecap="round" />
                <path d="M150 128V218" stroke="#ffe08a" strokeWidth={9} strokeLinecap="round" />
              </g>
            ))}
          </g>
        </g>
      )}
      {rain > 0 && (
        <g opacity={rain}>
          <rect x={-100} y={-60} width={2130} height={1200} fill="#8fb4cc" opacity={0.18} />
          {/* splashes and running puddles on the drive */}
          {[...Array(26)].map((_, i) => {
            const q = (t * 1.6 + rnd(i * 3.1)) % 1;
            return <ellipse key={i} cx={rnd(i * 7.7) * 1920} cy={985 + rnd(i * 5.3) * 85} rx={8 + q * 30} ry={2 + q * 7} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - q} />;
          })}
          {[...Array(16)].map((_, i) => {
            const q = (t * 1.9 + rnd(i * 2.3)) % 1;
            return <path key={i} d={`M${326 + i * 84} ${304 + q * q * 560}v${10 + q * 22}`} stroke="#bfe4f5" strokeWidth={5} strokeLinecap="round" opacity={1 - q * 0.6} />;
          })}
        </g>
      )}
      {children}
    </Place>
    {rain > 0 && <Rain t={t} n={110} o={0.75 * rain} />}
  </g>
);

/* 2  Go back to eleven o'clock ... Next door, a band begins. */
export const S2: React.FC<T> = ({t}) => {
  const porch = wd(2, 'pouring') - 0.5,
    shut = wd(2, 'shut') - 0.25,
    seal = wd(2, 'closed') - 0.2,
    all = wd(2, 'All') - 0.3,
    band = wd(2, 'Next') - 0.15;
  const back11 = pr(t, L(2) + 0.1, wd(2, "o'clock") + 0.2, eio),
    M0 = clock([[0, -40], [60, -30]]);
  const nobody = wd(2, 'Nobody'),
    bump = nobody + 0.35;
  const loop = pr(t, seal, seal + 1.3, eio);
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <g>
            <Place id="lobby_blur" v={fly(t, [[L(2) - 0.4, 960, 500, 1.35], [porch, 960, 440, 1.15]])} d={1} />
            <Layer v={fly(t, [[L(2) - 0.4, 960, 540, 1.06], [porch, 960, 540, 0.96]])}>
              {[...Array(9)].map((_, i) => (
                <path key={'l' + i} d={`M${200 + i * 14} ${540 + (i - 4) * 90}Q${960} ${540 + (i - 4) * 90 - 60} ${1740 - i * 9} ${540 + (i - 4) * 90}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.5 * Math.sin(back11 * Math.PI)} strokeDasharray="220 260" strokeDashoffset={t * -1400 - i * 90} />
              ))}
              {[...Array(17)].map((_, i) => (
                <Guest key={i} t={-t} x={((((i * 131 - t * 520 * (0.4 + back11)) % 2230) + 2230) % 2230) - 150} y={1090 + (i % 2) * 26} h={250} id={i * 5 + 2} walk={1} dir={1} feel="shock" look={-1} />
              ))}
              <WallClock x={520} y={470} r={280} min={mix(11 * 60 + 14 + 660, 660, back11)} />
              <Board t={t} x={1330} y={480} s={1.42} chains={420} value={(q) => count(mix(12, -1, pr(q, L(2) + 0.1, wd(2, "o'clock") + 0.2, eio)))} a={sn(t, 2.3) * 0.8} />
            </Layer>
          </g>
        )],
        [porch, () => {
          const v = knock(fly(t, [[porch, 960, 640, 1.7], [seal - 0.2, 960, 660, 1.36], [seal + 1, 960, 540, 1.04]]), t, shut + 0.32, 12);
          const open = 1 - pr(t, shut - 0.1, shut + 0.32, ei);
          const run = pr(t, porch + 0.4, bump, ei),
            boing = t > bump ? Math.exp(-(t - bump) * 3) * Math.abs(Math.sin((t - bump) * 9)) : 0,
            off = pr(t, bump + 0.05, bump + 0.6, eo),
            gx = mix(1640, 1010, run) + off * 130,
            gy = mix(1050, 900, run) + off * 60;
          return (
            <g>
              <Porch t={t} v={v} open={open}>
                {/* the last three run in from the rain */}
                {[0, 1, 2].map((i) => {
                  const a = porch - 0.5 + i * 0.5,
                    q = pr(t, a, a + 1.5, (z) => z);
                  return q > 0 && q < 1 ? <Guest key={'r' + i} t={t} x={mix([420, 1560, 380][i], 960, q)} y={mix(1060, 850, q)} h={mix(230, 140, q)} id={[8, 44, 71][i]} walk={1} dir={i === 1 ? -1 : 1} feel="wet" wet arms={0.6} pace={3.2} o={cl((1 - q) * 8)} /> : null;
                })}
                {/* faces pressed against the glass from inside */}
                {t > shut && [0, 1, 2, 3].map((i) => <g key={i} clipPath="url(#gate)"><Guest t={t} x={842 + i * 72 + (i > 1 ? 24 : 0)} y={866} h={176} id={i * 7 + 3} feel="calm" look={sn(t, 2, i * 0.2)} o={0.6 * pr(t, shut + 0.3, shut + 0.7)} /></g>)}
                <g transform={`rotate(${off * 14} ${gx} ${gy})`}>
                  <Guest t={t} x={gx} y={gy - boing * 34} h={205} id={31} feel={t > bump ? 'shock' : 'wet'} walk={t < bump ? 1 : 0} dir={t < bump ? -1 : 0} wet arms={t > bump ? 0.7 : 0} />
                  <g transform={`translate(${gx + 34} ${gy - 214 - boing * 34}) scale(${t > bump ? 1.05 : 1}) rotate(${t > bump ? 24 : -8})`}>
                    <path d="M0 -20V130Q0 146 12 142" stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" />
                    <path d={t > bump ? 'M-94 -50Q-60 40 0 26Q60 40 94 -50Q50 -4 0 -8Q-50 -4 -94 -50Z' : 'M-94 20Q-90 -62 0 -72Q90 -62 94 20Q70 0 47 18Q24 0 0 18Q-24 0 -47 18Q-70 0 -94 20Z'} fill="url(#vRubyLit)" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
                  </g>
                </g>
                {/* the gold ribbon that seals the hotel */}
                {loop > 0 && (
                  <g fill="none" strokeLinecap="round">
                    <path d="M960 1008H150V-6H1770V1008Z" pathLength={1} stroke={LINE} strokeWidth={28} strokeDasharray={`${loop} 2`} />
                    <path d="M960 1008H150V-6H1770V1008Z" pathLength={1} stroke={GOLDY} strokeWidth={20} strokeDasharray={`${loop} 2`} />
                  </g>
                )}
              </Porch>
              <Pop t={t} a={wd(2, 'closed') - 0.1} b={all + 0.25} x={960} y={330} s={150} c={RUBY} edge={CREAM} r={-3}>
                CLOSED SYSTEM
              </Pop>
              <Pop t={t} a={nobody} b={seal} x={540} y={250} s={76} c={NAVY} edge={CREAM}>
                nobody in
              </Pop>
              <Pop t={t} a={wd(2, 'nobody', 2)} b={seal + 0.05} x={1380} y={250} s={76} c={NAVY} edge={CREAM}>
                nobody out
              </Pop>
            </g>
          );
        }],
        [all, () => {
          const n = Math.round(mix(0, 120, pr(t, all + 0.05, wd(2, 'guests') - 0.1, eo)));
          return (
            <Lobby t={t} v={fly(t, [[all, 700, 760, 1.5], [all + 1.1, 960, 600, 1.06], [band + 0.5, 960, 610, 1.12]])} C={M0} still={78}
              board={{value: () => [Math.max(n, 0), 0], glint: [(t - wd(2, 'guests')) / 0.9, 0]}}
              show={(w) => ({feel: rnd(w.id) > 0.6 ? 'joy' : 'calm', y: w.y - Math.abs(Math.sin(cl((t - all - rnd(w.id) * 0.8) * 2.6, 0, 1) * Math.PI)) * 46})}
              stuff={[{y: BY, el: <Kid key="b" t={t} id="offer" x={BX - 60} y={BY} gh={BG} mood="happy2" lx={0.5} />}, {y: 1050, el: <Chair key="c" t={t} x={330} y={1056} gh={BG} soft={0.3} card />}]} />
          );
        }],
        [band, () => (
          <g>
            <Ballroom v={fly(t, [[band, 1300, 700, 1.15], [band + 0.9, 760, 700, 1.3], [LE(2) + 0.8, 740, 720, 1.42]])}>
              <Glow x={620} y={900} r={620} c="#fff3b8" o={0.6} />
              <Band t={t} x={640} y={mix(1180, 990, popIn(t, wd(2, 'band') - 0.35, 0.5))} h={280} play={pr(t, wd(2, 'begins') - 0.2, wd(2, 'begins') + 0.1)} tune={pr(t, wd(2, 'begins') - 0.1, wd(2, 'begins') + 0.3)} />
            </Ballroom>
          </g>
        )],
      ]} />
    </g>
  );
};

/* 3  Each minute, one lobby guest in ten ... Easy, he thinks. */
export const S3: React.FC<T> = ({t}) => {
  const go = wd(3, 'goes') - 0.1,
    twelve = wd(3, 'twelve'),
    noone = wd(3, 'Nobody') - 0.15,
    easy = wd(3, 'Easy') - 0.35;
  const C = clock([[L(3) - 1, -0.6], [go, 0], [noone + 0.1, 1], [easy, 1.6], [easy + 5, 2.7]]);
  const goer = (id: number) => {
    const i = SIM.passes.findIndex((p) => p.g === id);
    return i >= 0 && i < 12 ? i : -1;
  };
  const boyIn = (mood: any, gh = 250) => ({y: 1012, el: (
    <g key="boy">
      <Shade x={770} y={1012} w={74} />
      <Kid t={t} id="push" x={768} y={1012} gh={gh} mood={mood} />
    </g>
  )});
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <g>
            <House t={t} C={C} v={fly(t, [[L(3) - 0.4, 640, 760, 1.75], [go - 0.2, 660, 760, 1.6], [go + 0.9, 960, 640, 1.16], [noone + 0.3, 1000, 640, 1.18]])} chairX={250} soft={0.3} chairProps={{card: true}} boy={[boyIn('happy2')]}
              board={{rates: [Math.min(12, SIM.passes.filter((p) => p.m <= C.m(t)).length), 0], ratesO: popIn(t, go, 0.4)}}
              show={(w) => {
                const i = goer(w.id),
                  on = i < 0 ? 0 : pr(t, wd(3, 'ten') - 0.35 + i * 0.03, wd(3, 'ten') - 0.1 + i * 0.03);
                return {ring: on, feel: i >= 0 && on > 0 ? 'joy' : w.phase === 'B' ? 'joy' : 'calm', y: w.phase === 'L' && !w.walk ? w.y - on * Math.abs(sn(t, 0.7, i * 0.1)) * 14 : w.y};
              }} />
            <Pop t={t} a={wd(3, 'one') - 0.1} b={go + 0.3} x={960} y={210} s={130} c={RUBY} edge={CREAM}>
              1 in 10
            </Pop>
            <Pop t={t} a={twelve - 0.05} b={noone + 0.2} x={420} y={400} s={130} c={RUBY} edge={CREAM} r={-4}>
              12 go in
            </Pop>
          </g>
        )],
        [noone, () => {
          const land = wd(3, 'yet') - 0.55,
            p = pr(t, land, land + 0.55, eo);
          return (
            <Ballroom v={fly(t, [[noone, 1000, 680, 1.12], [land, 1100, 700, 1.25], [easy + 0.3, 1180, 700, 1.4]])}>
              <Glow x={1200} y={930} r={520} c="#fff3b8" o={0.75} />
              <ellipse cx={1200} cy={985} rx={300} ry={52} fill="#fff6cf" opacity={0.75} />
              <Band t={t} x={420} y={1000} h={235} />
              {/* the way out has nothing to do */}
              <g transform={`translate(1590 520) rotate(${sn(t, 2.8) * 3})`}>
                <g transform="scale(-1 1)">
                  <path d="M-150 -34H40V-84L150 0L40 84V34H-150Z" fill="#a9c9dd" stroke={LINE} strokeWidth={7} strokeLinejoin="round" />
                </g>
                <Txt x={14} y={16} s={48} c={NAVY}>OUT</Txt>
                <path d="M-108 -6q10 10 20 0M-76 -6q10 10 20 0" stroke={NAVY} strokeWidth={5} fill="none" strokeLinecap="round" />
              </g>
              <Zzz t={t} x={1640} y={450} s={1} />
              {p > 0 && <Shade x={mix(2150, 1200, p)} y={992} w={90 - 40 * Math.sin(p * Math.PI)} />}
              {p > 0 && <Kid t={t} id="dancer" x={mix(2150, 1200, p)} y={990 - Math.sin(p * Math.PI) * 170 - Math.abs(sn(t, 0.98)) * 14} gh={430} mood="laugh" a={sn(t, 0.98) * 5 - (1 - p) * 20} flip={sn(t, 1.96) > 0} />}
            </Ballroom>
          );
        }],
        [easy, () => (
          <g>
            <House t={t} C={C} v={fly(t, [[easy, 860, 820, 1.75], [LE(3) + 0.8, 850, 830, 1.95]])} chairX={430} soft={0.4} chairProps={{card: true}} board={null} boy={[boyIn('happy2', 262)]} />
            <Pop t={t} a={wd(3, 'Easy') - 0.05} x={1570} y={190} s={150} c={GOLDY} edge={LINE} r={5}>
              Easy!
            </Pop>
          </g>
        )],
      ]} />
    </g>
  );
};

/* 4  But the band knows one song ... His arms have another word for it. */
export const S4: React.FC<T> = ({t}) => {
  const five = wd(4, 'one', 2) - 0.1,
    out = wd(4, 'out') - 0.1,
    rev = wd(4, 'run') - 0.15,
    word = wd(4, 'reversible'),
    arms = wd(4, 'arms') - 0.35;
  const song = wd(4, 'one'),
    C = clock([[L(4) - 1, 3], [L(4) + 20, 9]]);
  const push = (mood: any, extra?: any) => (
    <g key="boy">
      <Shade x={BX - 10} y={BY} w={120} />
      <Kid t={t} id="push" x={BX + sn(t, 0.8) * 5} y={BY} gh={BG} mood={mood} pant={1.2} />
      {extra}
    </g>
  );
  return (
    <g>
      <Paint />
      <Shots t={t} s={[
        [0, () => (
          <g>
            <Ballroom v={fly(t, [[L(4) - 0.4, 520, 740, 1.6], [song + 0.2, 620, 740, 1.4], [five, 1100, 740, 1.16], [out + 0.4, 1180, 740, 1.22]])}>
              <Dancers t={t} n={30} show={(i) => {
                const fifth = i % 5 === 2,
                  on = pr(t, five + 0.1, five + 0.45),
                  go = fifth ? pr(t, five + 0.7 + (i % 3) * 0.12, five + 2.4 + (i % 3) * 0.12, ei) : 0,
                  sad = t > song + 0.25 + rnd(i) * 0.7;
                const X = 860 + (i % 6) * 172 + (Math.floor(i / 6) % 2) * 80 + rnd(i) * 34,
                  Y = [872, 906, 946, 994, 1048][Math.floor(i / 6)];
                return {id: fifth && i === 2 ? 5 : i * 3 + 1, x: X + go * 1300, y: Y, dance: sad ? 0.25 : 1, feel: sad ? 'bored' : 'joy', ring: fifth ? on : 0, walk: go > 0 ? 1 : 0, dir: go > 0 ? 1 : 0, o: 1};
              }} />
              <Band t={t} x={430} y={1010} h={240} />
            </Ballroom>
            <Pop t={t} a={wd(4, 'song') - 0.05} b={five + 0.1} x={1240} y={220} s={104} c={RUBY} edge={CREAM} r={-3}>
              again, and again
            </Pop>
            <Pop t={t} a={five} b={out + 0.4} x={1000} y={220} s={130} c={BLUE} edge={CREAM}>
              1 in 5
            </Pop>
          </g>
        )],
        [out, () => {
          const p = pr(t, out + 0.1, rev + 0.2, eo);
          return (
            <Lobby t={t} v={fly(t, [[out, 1010, 740, 1.5], [rev + 0.3, 1060, 730, 1.36]])} C={C} board={null}
              stuff={[{y: BY, el: push('shock')}, {y: 1020, el: (
                <g key="p">
                  <Shade x={mix(1000, 1180, p)} y={1022} w={90} />
                  <Kid t={t} id="pearls" x={mix(1000, 1180, p)} y={1024 - Math.abs(Math.sin(p * 9)) * 8} gh={mix(380, 440, p)} mood="calm" a={Math.sin(p * 9) * 2} />
                </g>
              )}, {y: 1050, el: <Chair key="c" t={t} x={420} y={1052} gh={BG} soft={0.45} card />}]}>
            </Lobby>
          );
        }],
        [rev, () => (
          <g>
            <House t={t} C={C} v={fly(t, [[rev, 960, 760, 1.5], [word, 960, 680, 1.24], [arms + 0.4, 960, 670, 1.2]])} board={null} chairX={400} soft={0.45} boy={[{y: 1012, el: <Kid key="b" t={t} id="push" x={768} y={1012} gh={250} mood="worry" pant={1} />}]} />
            <Pop t={t} a={word - 0.1} b={arms + 0.35} x={960} y={190} s={170} c={RUBY} edge={CREAM}>
              REVERSIBLE
            </Pop>
            <Both x={960} y={350} l={620} p={pr(t, wd(4, 'both') - 0.1, wd(4, 'both') + 0.35, eo)} q={pr(t, wd(4, 'ways') - 0.05, wd(4, 'ways') + 0.4, eo)} w={24} edge={CREAM} />
          </g>
        )],
        [arms, () => {
          const s = popIn(t, wd(4, 'another'), 0.4);
          return (
            <g>
              <Lobby t={t} v={fly(t, [[arms, 900, 700, 1.6], [LE(4) + 0.7, 890, 700, 1.72]])} C={C} board={null}
                stuff={[{y: BY, el: push('worry', <Sweat t={t} x={BX + 14} y={BY - BG * 0.84} s={0.8} n={6} />)}, {y: 1050, el: <Chair key="c" t={t} x={470} y={1052} gh={BG} soft={0.5} card />}]} />
              <Bubble x={1290} y={170} s={s} w={620} h={220} tail={[-330, 196]}>
                <path d="M-190 20Q-170 -60 -130 -10T-70 -10Q-50 -70 -20 10T40 0" stroke={RUBY} strokeWidth={18} fill="none" strokeLinecap="round" />
                <Spark x={96} y={-6} r={50} c={RUBY} />
                <path d="M160 -56L156 24M160 54V56M206 -56L210 24M206 54V56" stroke={RUBY} strokeWidth={22} strokeLinecap="round" />
              </Bubble>
            </g>
          );
        }],
      ]} />
    </g>
  );
};
