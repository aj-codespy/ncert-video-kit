// Lines 0 to 6: the evening in the lane, the plan, and the national capital.
import React from 'react';
import {Confetti, Face, L, LE, Layer, Place, Rays, cl, ei, eio, eo, fly, kf, mix, pr, sn, wd, type Scene, type View} from '@kit';
import {Above, Bang, BLU, Bird, Bush, COR, CREAM, Chair, Ghost, Glow, INK, Key, LH, LX, LY, Lamp, LampPal, Lane, Man, NAVY, Net, Paint, Poof, Racket, Say, Score, Shots, Shuttle, Stamp, Statue, Torch, Txt, VIO, World, bonk, cam, hand, inOut, lin, popIn, type LampMood} from './cast';
import {Coin, Country, Crown, Cup, Item, Law, List, Lunch, Office, Train as TrainAt, Trophy} from './props';

const TX = 480,
  TY = 1000,
  KX = 1500,
  KY = 1000,
  GH = 430;
/** a racket whose grip sits in that person's fist */
export const Held: React.FC<{id: 'tarahit' | 'taraargue' | 'kabirwin' | 'kabirmiss' | 'union' | 'state'; x: number; y: number; gh: number; a: number; c?: string; s?: number; flip?: boolean; hop?: number}> = ({id, x, y, gh, a, c, s, flip, hop = 0}) => {
  const [hx, hy] = hand(id, x, y - hop, gh, flip);
  return <Racket x={hx} y={hy} a={a} c={c} s={s ?? gh / 430} />;
};

/* 0 ---- match point, and the lamp goes to bed */
const S0: Scene['C'] = ({t}) => {
  const hit = wd(0, 'goes') + 0.02,
    off = wd(0, 'out'),
    [hx, hy] = hand('tarahit', TX, TY, GH),
    swing = kf(t, [[hit - 0.5, -38], [hit, 26], [hit + 0.3, 34], [hit + 1, 12]]),
    rx = hx + Math.sin((26 * Math.PI) / 180) * 158,
    ry = hy - Math.cos((26 * Math.PI) / 180) * 158 - 36,
    p = pr(t, hit - 1.5, hit, lin),
    q = pr(t, hit, hit + 1.15, eo),
    sx = t < hit ? mix(960, rx, p) : mix(rx, 1090, q),
    sy = t < hit ? mix(300, ry, p) - Math.sin(p * Math.PI) * 130 : mix(ry, -160, q),
    on = t < off - 0.55 ? 1 : t < off ? (sn(t, 0.16) > -0.2 ? 0.75 : 0.15) : 0,
    mood: LampMood = t < off - 1.1 ? 'happy2' : t < off ? 'yawn' : 'sleep',
    v = cam(t, [[0.1, 650, 660, 1.3], [hit, 690, 640, 1.28], [hit + 0.95, 1060, 330, 1.42], [off + 0.35, 1110, 330, 1.55], [off + 1, 1000, 560, 1.06], [LE(0) + 1, 980, 580, 1.12]]),
    ly = t < hit ? 0 : t < wd(0, 'come') ? -1 : mix(-1, 0.9, pr(t, wd(0, 'come'), wd(0, 'down'))),
    dn = t > wd(0, 'down') - 0.1;
  return (
    <g>
      <Paint />
      <Lane t={t} v={v} dark={mix(0.12, 0.62, pr(t, off - 0.05, off + 0.35))} on={on} behind={<Net t={t} />}>
        <Statue t={t} x={205} y={880} s={0.95} lx={0.6} ly={ly} wide={t > off} />
        <Chair t={t} id="c0" x={835} y={905} mood={t < off ? 'calm' : dn ? 'worry' : 'shock'} lx={t < hit ? -0.7 : 0.4} ly={ly} />
        <Lamp t={t} on={on} mood={mood} lx={-0.5} ly={0.6} head={t > off ? 5 * pr(t, off, off + 0.4) + bonk(t, off + 0.1) * 3 : sn(t, 3) * 1.2} />
        <Bush t={t} x={1716} y={915} s={0.9} />
        <Bird t={t} x={1340} y={900} s={0.8} flip look={t > hit ? -30 : 0} />
        <Held id="kabirwin" x={KX} y={KY} gh={GH} a={20 + sn(t, 1.4) * 5} c="#ffb52e" hop={Math.abs(sn(t, 0.8)) * 9 * (t < hit ? 1 : 0)} />
        <Man t={t} id="kabirwin" x={KX} y={KY} gh={GH} mood={t < off ? 'worry' : dn ? 'shock' : 'worry'} lx={-0.5} ly={ly} hop={Math.abs(sn(t, 0.8)) * 9 * (t < hit ? 1 : 0)} seed={0.2} />
        <Held id="tarahit" x={TX} y={TY} gh={GH} a={swing} hop={Math.sin(pr(t, hit - 0.2, hit + 0.35, lin) * Math.PI) * 40} />
        <Man t={t} id="tarahit" x={TX} y={TY} gh={GH} mood={t < off ? 'happy2' : dn ? 'shock' : 'worry'} lx={0.5} ly={ly} hop={Math.sin(pr(t, hit - 0.2, hit + 0.35, lin) * Math.PI) * 40} />
        {t < hit + 1.2 && <Shuttle x={sx} y={sy} s={0.62} a={t < hit ? mix(60, 20, p) : 188} />}
        <Bang t={t} a={hit} x={rx} y={ry} r={80} />
        <Poof t={t} a={off} x={LX} y={LY - LH} r={90} n={9} c="#e9e4ff" />
        {t > off + 0.4 && [0, 1, 2].map((i) => <Txt key={i} x={LX + 90 + i * 34} y={LY - LH - 30 - i * 40 - ((t * 20) % 16)} s={30 + i * 10} c="#fff">z</Txt>)}
      </Lane>
      <Key t={t} a={wd(0, 'Match')} b={hit + 0.35} x={1320} y={905} s={124}>MATCH POINT</Key>
    </g>
  );
};

/* 1 ---- twenty to nineteen, and one rule */
const S1: Scene['C'] = ({t}) => {
  const A = wd(1, 'Her') - 0.15,
    B = wd(1, 'Their') - 0.25,
    C = wd(1, 'the', 2) - 0.2,
    did = wd(1, 'Did'),
    ft = Math.min(t, did),
    land = wd(1, 'lands');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s1"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(1) - 0.4, 900, 560, 1.05], [A, 1000, 520, 1.16]]);
              return (
                <Lane t={t} v={v} dark={0.3} blur>
                  <g transform={`translate(1240 ${mix(-300, 470, popIn(t, L(1) - 0.2, 0.5))}) rotate(${sn(t, 2.6) * 1.4})`}>
                    <path d="M-150 -800V-250M150 -800V-250" stroke={INK} strokeWidth={13} />
                    <path d="M-150 -800V-250M150 -800V-250" stroke="#e6b683" strokeWidth={6} />
                    <Score t={t} x={0} y={0} s={2} a={t > wd(1, 'twenty') ? 20 : 19} a0={19} b={t > wd(1, 'nineteen') ? 19 : 18} b0={18} flip={t > wd(1, 'nineteen') ? wd(1, 'nineteen') : wd(1, 'twenty')} />
                  </g>
                  <Held id="taraargue" x={500} y={1090} gh={760} a={24 + sn(t, 2) * 3} s={1.55} />
                  <Man t={t} id="taraargue" x={500} y={1090} gh={760} mood={t > wd(1, 'twenty') ? 'sly' : 'happy2'} lx={0.8} ly={-0.3} sh={0} sq={bonk(t, wd(1, 'twenty')) * 0.4} />
                </Lane>
              );
            },
          },
          {
            a: A,
            k: 'slide',
            f: () => {
              const v = cam(t, [[A, 1380, 680, 1.45], [did, 1420, 640, 1.55], [did + 0.35, 1470, 600, 1.75], [B + 0.3, 1480, 600, 1.8]], 0.5);
              return (
                <Lane t={t} v={v} dark={0.34} behind={<Net t={t} />}>
                  <Rays x={KX} y={760} r={700} n={16} c="#fff0b0" o={0.3 * pr(t, wd(1, 'Kabir'), wd(1, 'Kabir') + 0.3) * (t > did ? 0.35 : 1)} a={ft * 14} />
                  <Bush t={t} x={1750} y={915} s={0.9} />
                  <Confetti t={ft} a={wd(1, 'Kabir')} x={KX} y={650} n={60} v={620} life={3} />
                  <Held id="kabirwin" x={KX} y={KY} gh={GH} a={sn(ft, 0.5) * 24} c="#ffb52e" hop={Math.abs(sn(ft, 0.85)) * 60} />
                  <Man t={ft} id="kabirwin" x={KX} y={KY} gh={GH} mood={t > did ? 'worry' : 'happy2'} lx={t > did ? -0.9 : 0} hop={Math.abs(sn(ft, 0.85)) * 60} seed={0.2} />
                  <Say t={t} a={wd(1, 'says')} b={did + 0.1} x={1240} y={560} tx={KX - 48} ty={618} s={50}>I WON!</Say>
                </Lane>
              );
            },
          },
          {
            a: B,
            k: 'up',
            f: () => {
              const v = cam(t, [[B, 790, 800, 1.75], [wd(1, 'umpire'), 830, 510, 1.8], [C + 0.3, 830, 500, 1.95]], 0.6);
              return (
                <g>
                  <Lane t={t} v={v} dark={0.3}>
                    <Lamp t={t} mood="sleep" head={5} />
                    <Chair t={t} id="c1" x={790} y={905} mood={t > wd(1, 'she') ? 'sly' : 'calm'} lx={t > wd(1, 'she') ? 0 : 0.6} whistle={inOut(t, wd(1, 'umpire') + 0.15, wd(1, 'she'))} a={bonk(t, wd(1, 'umpire') + 0.15) * 3} />
                  </Lane>
                  <Key t={t} a={wd(1, 'umpire')} b={C + 0.1} x={1330} y={300} s={140}>UMPIRE</Key>
                </g>
              );
            },
          },
          {
            a: C,
            k: 'iris',
            x: 800,
            y: 480,
            f: () => {
              const v = cam(t, [[C, 960, 600, 1.1], [LE(1) + 1, 960, 640, 1.22]]),
                p = pr(t, C + 0.2, land, (x) => x),
                y = mix(180, 846, p ** 1.25),
                x = 1240 + Math.sin(p * 13) * 120 * (1 - p),
                down = t > land;
              return (
                <Lane t={t} v={v} dark={0.18} blur>
                  <path d="M560 1130L690 880H1790L1930 1130Z" fill="#f2d9c6" stroke={INK} strokeWidth={5} />
                  <path d="M640 976H1845M595 1062H1890M960 880L900 1130M1240 880V1130M1520 880L1580 1130" stroke="#e3bfae" strokeWidth={5} fill="none" />
                  <path d="M640 1090L740 910H1740L1850 1090Z" fill="none" stroke="#fff" strokeWidth={12} />
                  <ellipse cx={mix(x, 1240, p)} cy={968} rx={mix(30, 82, p)} ry={mix(6, 17, p)} fill="#5a4580" opacity={0.15 + 0.2 * p} />
                  <Ghost t={t} x={x} y={y + 108} s={mix(1.5, 1.7, p)} a={down ? 70 : Math.sin(p * 13 + 1.5) * 24 * (1 - p)} c={down ? COR : NAVY} />
                  <Poof t={t} a={land} x={1240} y={960} r={120} n={10} c="#fff" />
                  <Man t={t} id="gran" x={470} y={1110} gh={800} mood={down ? 'happy2' : 'calm'} lx={0.8} ly={mix(-0.7, 0.7, p)} sh={0} />
                  <g transform={`translate(1470 330) scale(${popIn(t, wd(1, 'point') - 0.1)})`}>
                    <rect x={-176} y={-90} width={352} height={180} rx={24} fill={down ? COR : '#5fb35a'} stroke={INK} strokeWidth={6} />
                    <Txt x={0} y={-22} s={42}>THE POINT IS</Txt>
                    <Txt x={0} y={56} s={down ? 76 : 60}>{down ? 'OVER' : 'NOT OVER'}</Txt>
                  </g>
                  <Stamp t={t} a={land + 0.12} x={1390} y={560} s={76} r={8}>LANDED</Stamp>
                </Lane>
              );
            },
          },
        ]}
      />
    </g>
  );
};

/* 2 ---- one thing falls over after another */
const Slab: React.FC<{x: number; y: number; a: number; c: string; children: any}> = ({x, y, a, c, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <path d="M-250 0L-222 -26V-616L-250 -590Z" fill="#fff" />
    <path d="M-250 -590L-222 -616H28L0 -590Z" fill="#fffaf0" />
    <rect x={-250} y={-590} width={250} height={590} rx={10} fill={c} />
    <rect x={-228} y={-568} width={206} height={546} rx={8} fill="#fff" opacity=".28" stroke="none" />
    <g transform="translate(-125 -300)">{children}</g>
  </g>
);
const S2: Scene['C'] = ({t}) => {
  const n1 = wd(2, 'No') + 0.05,
    n2 = wd(2, 'No', 2),
    n3 = wd(2, 'winner') - 0.12,
    B = wd(2, 'Somebody') - 0.2,
    fall = (a: number, to: number) => pr(t, a, a + 0.55, ei) * to + (t > a + 0.55 ? bonk(t, a + 0.55) * 2 : 0),
    who = wd(2, 'who');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s2"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(2) - 0.4, 900, 520, 1.1], [n2, 940, 540, 1.06], [B, 980, 600, 1.08]]),
                kf3 = pr(t, n3 + 0.3, n3 + 0.62, ei);
              return (
                <Lane t={t} v={v} dark={0.2} blur>
                  <g transform="translate(150 150) scale(.86)">
                  <ellipse cx={950} cy={1010} rx={900} ry={36} fill="#5a4580" opacity=".2" />
                  {/* the last slab first: each one leans on the next */}
                  <Slab x={1590} y={1004} a={fall(n3, 74)} c="#ffcf4a">
                    <Trophy t={t} x={0} y={190} s={0.92} name="?" shine={0} />
                  </Slab>
                  {t < n3 + 1.6 && (
                    <g transform={`translate(${1476 + kf3 * 170} ${mix(414, 1000, kf3)}) rotate(${kf3 * 14})`}>
                      <Man t={t} id={t > n3 + 0.2 ? 'kabirmiss' : 'kabirwin'} x={0} y={0} gh={330} mood={t > n1 + 0.4 ? 'shock' : 'happy2'} lx={-1} ly={0.4} sh={0} />
                    </g>
                  )}
                  <Poof t={t} a={n3 + 0.6} x={1650} y={1000} r={170} n={14} c="#f4e6ff" />
                  <Slab x={1190} y={1004} a={fall(n2, 50)} c="#8fd0f4">
                    <Ghost t={t} x={0} y={70} s={1.5} />
                  </Slab>
                  <Slab x={790} y={1004} a={fall(n1, 50)} c="#b9a3ef">
                    <g transform="translate(0 40)">
                      <Lamp t={t} x={0} y={200} h={250} r={56} mood="sleep" />
                    </g>
                  </Slab>
                  </g>
                  <Man t={t} id="taraargue" x={330} y={1060} gh={620} mood={t > n3 ? 'shock' : 'worry'} lx={0.8} seed={0.7} />
                </Lane>
              );
            },
          },
          {
            a: B,
            k: 'slide',
            f: () => {
              const v = cam(t, [[B, 1120, 620, 1.25], [who - 0.2, 1120, 400, 1.42], [LE(2) + 1, 1130, 380, 1.6]], 0.6),
                turn = pr(t, who - 0.1, who + 0.3, eio);
              return (
                <Lane t={t} v={v} dark={0.5}>
                  <Lamp t={t} mood={t < wd(2, 'charge') ? 'sleep' : 'worry'} lx={0.8} ly={0.5} head={bonk(t, wd(2, 'charge')) * 4} />
                  <Bird t={t} x={1392} y={352} s={1.05} flip look={mix(0, 16, 0.5 + 0.5 * sn(t, 1.7))} />
                  <path d="M1330 356Q1420 340 1600 356" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" opacity="0" />
                  <Torch x={hand('taraidea', 860, 1010, GH, true)[0]} y={hand('taraidea', 860, 1010, GH, true)[1] - 8} a={-46 + sn(t, 2.3) * 7} />
                  <Man t={t} id="taraidea" x={860} y={1010} gh={GH} flip mood="worry" lx={-0.8} ly={-0.8} />
                  {/* its label: who does it belong to? */}
                  <g transform={`translate(${LX + 34} ${LY - LH + 92}) rotate(${sn(t, 2.2) * 7 + bonk(t, wd(2, 'charge')) * 22})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
                    <path d="M-20 -10Q10 10 0 40" fill="none" />
                    <g transform={`scale(${Math.cos(turn * Math.PI * 2)} 1)`}>
                      <path d="M-112 74L0 34L112 74V214H-112Z" fill="url(#gPaper)" />
                      <circle cy={62} r={9} fill="#7f7bd8" />
                      <Txt x={0} y={116} s={32} c={NAVY}>IN CHARGE:</Txt>
                      <Txt x={0} y={198} s={92} c={COR}>?</Txt>
                    </g>
                  </g>
                </Lane>
              );
            },
          },
        ]}
      />
      <Key t={t} a={who} x={420} y={250} s={210}>WHO?</Key>
    </g>
  );
};

/* 3 ---- the biggest office, the night train, nine sandwiches */
const Hill: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = '#a5cd72'}) => (
  <path d={`M${x - w} ${y + h}C${x - w * 0.8} ${y + 40} ${x - w * 0.62} ${y} ${x - w * 0.4} ${y}H${x + w * 0.4}C${x + w * 0.62} ${y} ${x + w * 0.8} ${y + 40} ${x + w} ${y + h}Z`} fill={c} stroke="#6f9a4c" strokeWidth={5} />
);
const S3: Scene['C'] = ({t}) => {
  const B = wd(3, 'So') - 0.2,
    C = wd(3, 'with') - 0.1,
    big = wd(3, 'biggest'),
    boss = wd(3, 'boss'),
    crown = pr(t, wd(6, 'You') - 0.1, boss, ei);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s3"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(3) - 0.4, 760, 560, 1.12], [big, 1000, 560, 1.06], [B + 0.4, 1130, 520, 1.16]]);
              const o = (i: number) => popIn(t, wd(3, 'plan') - 0.1 + i * 0.32, 0.45);
              return (
                <Country t={t} v={v}>
                  <rect x={-100} y={-60} width={2120} height={1200} fill="#fff8e0" opacity=".34" />
                  <Hill x={1560} y={850} w={480} h={330} c="#b7d97f" />
                  <Hill x={1140} y={900} w={360} h={280} c="#a5cd72" />
                  <Hill x={790} y={950} w={300} h={230} c="#97c266" />
                  <g transform={`translate(1560 862) scale(${o(2)})`}>
                    <Office t={t} k={0} x={0} y={0} s={1.24} mood={t > boss ? 'happy2' : 'sly'} lx={-0.6} ly={0.3} sq={bonk(t, boss)} />
                  </g>
                  <g transform={`translate(1130 908) scale(${o(1)})`}>
                    <Office t={t} k={1} x={0} y={0} s={0.86} mood={t > boss ? 'sour' : 'calm'} lx={0.8} ly={-0.4} />
                  </g>
                  <g transform={`translate(800 956) scale(${o(0)})`}>
                    <Office t={t} k={2} x={0} y={0} s={0.72} mood={t > boss ? 'worry' : 'calm'} lx={0.8} ly={-0.6} />
                  </g>
                  {t > wd(6, 'You') - 0.1 && <Crown x={1560} y={mix(-160, 408, crown) - Math.abs(bonk(t, boss)) * 40} s={1.5} a={bonk(t, boss) * 8} />}
                  <Poof t={t} a={boss} x={1560} y={450} r={150} n={12} c="#fff3b8" />
                  <Man t={t} id="taraidea" x={380} y={1120} gh={760} mood={t > boss ? 'happy2' : 'sly'} lx={0.9} ly={-0.2} sh={0} flip />
                </Country>
              );
            },
          },
          {
            a: B,
            k: 'slide',
            f: () => {
              const v = cam(t, [[B, 1000, 540, 1.2], [C, 1300, 480, 1.4]]),
                p = pr(t, B - 0.3, C + 0.7, lin);
              return (
                <g>
                  <NightTrain t={t} v={v} p={p} />
                  <Key t={t} a={wd(3, 'national')} b={C + 0.3} x={960} y={130} s={104} c={VIO}>NATIONAL CAPITAL</Key>
                </g>
              );
            },
          },
          {
            a: C,
            k: 'slide',
            f: () => {
              const v = cam(t, [[C, 1120, 500, 1.3], [wd(3, 'umpire') + 0.3, 1100, 500, 1.3], [wd(3, 'nine') + 0.1, 960, 560, 1.06], [LE(3) + 1, 960, 590, 1.14]]),
                nine = wd(3, 'nine'),
                j = Math.abs(sn(t, 0.42)) * 3;
              return (
                <World id="train" v={v} pin={<Window t={t} />}>
                  {/* the umpire's chair travels on the rack */}
                  <g transform={`translate(1250 ${236 + j}) rotate(-90) scale(.62)`}>
                    <Chair t={t} id="c3" x={0} y={0} empty />
                  </g>
                  <Above y={742} id="tr3">
                    <Man t={t} id="taraidea" x={610} y={1010 + j} gh={600} mood={t > nine ? 'happy2' : 'calm'} lx={0.6} ly={0.4} sh={0} />
                    <Man t={t} id="gran" x={1300} y={1020 - j} gh={620} mood={t > nine ? 'sly' : 'calm'} lx={-0.5} ly={0.5} sh={0} seed={0.9} />
                  </Above>
                  <Lunch t={t} x={945} y={748} s={0.86} n={9} a={nine - 0.35} lid={popIn(t, nine - 0.45)} />
                </World>
              );
            },
          },
        ]}
      />
      <Key t={t} a={wd(3, 'umpire')} b={wd(3, 'nine') - 0.05} x={470} y={250} s={100}>1 UMPIRE</Key>
      <Key t={t} a={wd(3, 'nine')} x={960} y={945} s={118}>9 SANDWICHES</Key>
    </g>
  );
};
/** an evening landscape rolling past the carriage window */
export const Window: React.FC<{t: number; day?: boolean}> = ({t, day}) => (
  <g>
    <clipPath id="win">
      <rect x={374} y={292} width={1188} height={376} rx={16} />
    </clipPath>
    <g clipPath="url(#win)">
      <rect x={374} y={290} width={1190} height={380} fill={day ? 'url(#gDay)' : 'url(#gDusk)'} />
      <circle cx={1330} cy={390} r={46} fill="#fff8d8" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 1700 - ((t * 60 + i * 290) % 1740);
        return <path key={i} d={`M${x - 220} 670Q${x} ${470 + (i % 3) * 26} ${x + 240} 670Z`} fill={day ? '#9ccf86' : '#8f86cf'} />;
      })}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 1700 - ((t * 330 + i * 260) % 1820);
        return i % 3 ? (
          <g key={i} stroke={INK} strokeWidth={3}>
            <path d={`M${x} 680V560`} strokeWidth={10} stroke="#6b4a58" />
            <path d={`M${x} 580q-60 -10 -44 -56q14 -40 50 -34q50 -8 46 42q-4 46 -52 48Z`} fill={day ? '#6fae58' : '#5f7fa8'} />
          </g>
        ) : (
          <g key={i} stroke={INK} strokeWidth={3}>
            <rect x={x - 60} y={596} width={120} height={90} fill={day ? '#fff1dc' : '#d9c4e8'} />
            <path d={`M${x - 74} 600L${x} 548L${x + 74} 600Z`} fill="#e07a62" />
            <rect x={x - 38} y={618} width={26} height={28} fill="#ffe08a" />
            <rect x={x + 12} y={618} width={26} height={28} fill="#ffe08a" />
          </g>
        );
      })}
      <path d="M470 292L560 292L420 668H330ZM620 292H650L510 668H480Z" fill="#fff" opacity=".2" />
    </g>
  </g>
);
const NightTrain: React.FC<{t: number; v: View; p: number}> = ({t, v, p}) => (
  <Country t={t} v={v}>
    <rect x={-100} y={-60} width={2120} height={1200} fill="#8f86dd" opacity=".34" style={{mixBlendMode: 'multiply'}} />
    <TrainAt p={p} />
    {[...Array(22)].map((_, i) => (
      <circle key={i} cx={1380 + ((i * 83) % 520)} cy={250 + ((i * 47) % 220)} r={5} fill="#ffe99a" opacity={0.6 + 0.4 * sn(t, 1.4, i * 0.3)} />
    ))}
    <g transform="translate(1620 470)">
      <Office t={t} k={0} x={0} y={0} s={0.56} mood="calm" lx={-0.7} ly={0.5} />
      <Glow x={0} y={-110} r={260} c="#ffe08a" o={0.55} />
    </g>
  </Country>
);

/* 4 ---- the Union Government opens a list */
const Tin: React.FC = () => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-118 8Q-104 -84 0 -88Q104 -84 118 8Q0 28 -118 8Z" fill="url(#gSteel)" />
    <path d="M-86 -14Q-70 -60 -22 -70" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M22 -100L30 -82L48 -80L34 -68L38 -50L22 -60" fill="url(#gGold)" opacity="0" />
  </g>
);
const S4: Scene['C'] = ({t}) => {
  const B = wd(4, 'Is') - 0.25,
    C = wd(4, 'Is', 2) - 0.2,
    op = wd(4, 'opens'),
    list = wd(4, 'list');
  const desk = (v: View, kids: any, front?: any) => (
    <World id="unionhall" v={v}>
      {kids}
      {front}
    </World>
  );
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s4"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(4) - 0.4, 960, 560, 1.04], [op, 960, 560, 1.12], [list + 0.4, 1000, 560, 1.03], [B, 980, 540, 1.1]]);
              return desk(
                v,
                <g>
                  <Above y={758} id="d4">
                    <Man t={t} id="union" x={1240} y={1010} gh={640} mood={t > op ? 'happy2' : 'calm'} lx={-0.7} ly={t > op ? -0.2 : 0.2} sh={0} />
                  </Above>
                  <List t={t} id="u4" x={775} y={mix(690, 160, pr(t, op - 0.1, op + 0.4, eo))} s={0.98 * popIn(t, op - 0.15)} c="vio" title="UNION LIST" open={pr(t, op + 0.25, list + 0.5, eo)} mood={t > wd(4, 'Defence') ? 'happy2' : 'calm'} lx={0.5} doors={[{k: 'shield', a: wd(4, 'Defence')}, {k: 'globe', a: wd(4, 'Foreign')}, {k: 'bank', a: wd(4, 'Banking')}]} out={250} />
                  <Man t={t} id="taraargue" x={215} y={1070} gh={600} mood={t > wd(4, 'Defence') ? 'shock' : 'happy2'} lx={0.8} ly={-0.3} />
                  <Man t={t} id="gran" x={1715} y={1070} gh={560} mood="calm" lx={-0.7} />
                </g>,
              );
            },
          },
          {
            a: B,
            k: 'iris',
            x: 700,
            y: 500,
            f: () => {
              const v = cam(t, [[B, 960, 700, 1.3], [C, 960, 690, 1.42]], 0.6),
                no = wd(4, 'No');
              return desk(
                v,
                <g>
                  <Glow x={960} y={620} r={620} c="#fff0c0" o={0.6} />
                  {/* a bit nervous behind its own shield */}
                  <LampPal t={t} x={960} y={985} s={1.55} mood={t > no ? 'happy2' : 'worry'} lx={Math.sin(t * 3)} arms={[0.25, 0.8]} hat={<Tin />} hop={Math.abs(bonk(t, no)) * 50} />
                  <g transform={`translate(${805 + sn(t, 0.5) * 5} 830) rotate(-8)`}>
                    <Item k="shield" t={t} s={1.5} />
                  </g>
                  {[0, 1, 2, 3].map((i) => {
                    const p = ((t - B) * 0.9 + i * 0.27) % 1;
                    return <Item2 key={i} x={mix(1720, 1010, p)} y={560 - Math.sin(p * Math.PI) * 150 + i * 40} a={p * 500} o={t > no ? 0 : 1} />;
                  })}
                </g>,
              );
            },
          },
          {
            a: C,
            k: 'slide',
            f: () => {
              const v = cam(t, [[C, 960, 600, 1.12], [LE(4) + 1, 960, 590, 1.22]], 0.6),
                no = wd(4, 'no', 2);
              return desk(
                v,
                <g>
                  <Above y={760} id="d4c">
                    <LampPal t={t} x={960} y={905} s={1.5} mood={t > no ? 'worry' : 'sly'} lx={0.2} ly={0.3} arms={[0.3, 0.3]} />
                  </Above>
                  {/* the bank counter */}
                  <g stroke={INK} strokeWidth={6} fill="none">
                    <path d="M640 756V356Q640 320 676 320H1244Q1280 320 1280 356V756" strokeWidth={20} />
                    <path d="M640 756V356Q640 320 676 320H1244Q1280 320 1280 356V756" stroke="#f5c04a" strokeWidth={11} />
                    {[720, 1200].map((x) => (
                      <g key={x}>
                        <path d={`M${x} 326V756`} strokeWidth={13} />
                        <path d={`M${x} 326V756`} stroke="#f5c04a" strokeWidth={6} />
                      </g>
                    ))}
                  </g>
                  <g transform="translate(960 312)">
                    <rect x={-120} y={-46} width={240} height={88} rx={16} fill="url(#gVio)" stroke={INK} strokeWidth={6} />
                    <Txt x={0} y={20} s={60}>BANK</Txt>
                  </g>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <g key={i} transform={`translate(${1100 + (i % 2) * 4} ${742 - i * 22 - (1 - popIn(t, C + 0.1 + i * 0.1, 0.25)) * 300}) scale(1 .34)`} opacity={t > C + 0.1 + i * 0.1 ? 1 : 0}>
                      <Coin r={56} />
                    </g>
                  ))}
                </g>,
              );
            },
          },
        ]}
      />
      <Key t={t} a={wd(4, 'Union')} b={op - 0.1} x={960} y={170} s={120} c={VIO}>UNION GOVERNMENT</Key>
      <Key t={t} a={wd(4, 'Defence')} b={wd(4, 'Foreign') - 0.04} x={1290} y={210} s={104} c={VIO}>DEFENCE</Key>
      <Key t={t} a={wd(4, 'Foreign')} b={wd(4, 'Banking') - 0.04} x={1420} y={210} s={86} c={VIO}>FOREIGN AFFAIRS</Key>
      <Key t={t} a={wd(4, 'Banking')} b={B} x={1290} y={210} s={104} c={VIO}>BANKING</Key>
      <Stamp t={t} a={wd(4, 'No')} b={C + 0.25} x={1400} y={300} s={170}>NO</Stamp>
      <Stamp t={t} a={wd(4, 'no', 2)} x={1500} y={420} s={170} r={8}>NO</Stamp>
    </g>
  );
};
/** a paper dart: the only thing ever thrown at this lamp */
const Item2: React.FC<{x: number; y: number; a: number; o: number}> = ({x, y, a, o}) => (
  <g transform={`translate(${x} ${y}) rotate(${-14 + (a % 20)})`} opacity={o} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-60 0L50 -34L20 24Z" fill="#fff" />
    <path d="M-60 0L20 24L4 4Z" fill="#dcd3ee" />
  </g>
);

/* 5 ---- one rule for the whole country */
const S5: Scene['C'] = ({t}) => {
  const B = wd(5, 'Like') - 0.2,
    C = wd(5, 'Imagine') - 0.25,
    D = wd(5, 'Here') - 0.2,
    one = wd(5, 'one'),
    cu = wd(5, 'currency');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s5"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(5) - 0.4, 1000, 520, 1.2], [one, 960, 560, 1.03], [B + 0.4, 960, 560, 1.1]]),
                whole = wd(5, 'whole');
              return (
                <Country t={t} v={v}>
                  {/* one ring of the same colour runs over all of it */}
                  {t > whole - 0.2 && [0, 1, 2].map((i) => {
                    const p = pr(t, whole - 0.2 + i * 0.16, whole + 1 + i * 0.16, eo);
                    return <ellipse key={i} cx={960} cy={600} rx={1500 * p} ry={760 * p} fill="none" stroke={VIO} strokeWidth={40 * (1 - p) + 6} opacity={0.8 * (1 - p)} />;
                  })}
                  {[[230, 330], [230, 560], [150, 760], [820, 560], [1230, 600], [1660, 330], [1840, 640]].map(([x, y], i) => {
                    const a = whole + 0.05 + i * 0.09,
                      q = popIn(t, a, 0.3);
                    return q ? (
                      <g key={i} transform={`translate(${x} ${y}) scale(${q})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
                        <path d="M0 0L-16 -26H16Z" fill="#fff" />
                        <circle cy={-56} r={40} fill="url(#gVio)" />
                        <path d="M-18 -56L-5 -42L20 -72" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
                      </g>
                    ) : null;
                  })}
                  <g transform={`translate(${mix(700, 560, pr(t, one - 0.3, one + 0.2))} ${mix(120, 90, pr(t, one - 0.3, one + 0.2))}) scale(${mix(1.24, 0.7, pr(t, one - 0.3, one + 0.2))})`}>
                    <List t={t} id="u5" x={0} y={0} c="vio" title="UNION LIST" open={pr(t, L(5) - 0.2, L(5) + 0.4, eo)} doors={[{k: 'shield', a: wd(5, 'Union')}, {k: 'globe', a: wd(5, 'List')}, {k: 'bank', a: wd(5, 'things')}]} out={260} mood="happy2" />
                  </g>
                </Country>
              );
            },
          },
          {
            a: B,
            k: 'iris',
            x: 960,
            y: 540,
            c: '#ffd047',
            f: () => {
              const v = cam(t, [[B, 960, 560, 1.3], [C + 0.3, 960, 560, 1.12]]);
              return (
                <Country t={t} v={v}>
                  <Rays x={960} y={560} r={1200} n={20} c="#fff3b8" o={0.5} a={t * 9} />
                  <g transform={`translate(960 ${560 - Math.abs(bonk(t, cu)) * 60}) scale(${popIn(t, B + 0.05, 0.5)}) rotate(${sn(t, 2.4) * 5})`}>
                    <Coin r={270} />
                  </g>
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                    const g = i * 0.785 + t * 0.5;
                    return (
                      <g key={i} transform={`translate(${960 + Math.cos(g) * 560} ${560 + Math.sin(g) * 330}) scale(${popIn(t, cu + 0.1 + i * 0.05)})`}>
                        <Coin r={62} />
                      </g>
                    );
                  })}
                </Country>
              );
            },
          },
          {
            a: C,
            k: 'slide',
            f: () => {
              const v = cam(t, [[C, 960, 520, 1.08], [D + 0.3, 960, 540, 1.2]]),
                st = [wd(5, 'changing'), wd(5, 'money') + 0.05, wd(5, 'every') - 0.1, wd(5, 'State')],
                k = st.filter((a) => t > a).length,
                j = Math.abs(sn(t, 0.42)) * 3,
                last = st[Math.max(0, k - 1)],
                [px, py] = hand('taraidea', 640, 1010, 600);
              return (
                <World id="train" v={v} pin={<Window t={t} day />}>
                  <Above y={742} id="tr5">
                    <Man t={t} id="taraidea" x={640} y={1010 + j} gh={600} mood={k > 2 ? 'sour' : k > 1 ? 'shock' : 'worry'} lx={-0.4} ly={-0.3} sh={0} a={bonk(t, last) * 3} />
                    <Man t={t} id="gran" x={1330} y={1020 - j} gh={620} mood="laugh" lx={-0.6} ly={0} sh={0} seed={0.9} />
                  </Above>
                  {/* money that is something else after every signpost */}
                  <g transform={`translate(${px} ${py - 34}) scale(${popIn(t, last, 0.28) * 1.1})`}>
                    <Silly k={k} t={t} />
                  </g>
                  {st.map((a, i) => (t > a ? <g key={i} transform={`translate(${1000 + i * 92} ${726 - 0}) rotate(${i * 9 - 12}) scale(${popIn(t, a + 0.3, 0.3) * 0.62})`}><Silly k={i} t={t} /></g> : null))}
                  <Poof t={t} a={last} x={px} y={py - 34} r={84} n={9} c="#fff" />
                </World>
              );
            },
          },
          {
            a: D,
            k: 'slide',
            f: () => {
              const law = wd(5, 'laws'),
                v = cam(t, [[D, 960, 600, 1.12], [law, 960, 660, 1.3], [LE(5) + 1, 960, 660, 1.34]]),
                hit = pr(t, law - 0.35, law, ei),
                up = pr(t, law + 0.25, law + 0.6);
              return (
                <World id="unionhall" v={v}>
                  <Above y={758} id="d5">
                    <Man t={t} id="union" x={1130} y={1010} gh={640} mood={t > law ? 'happy2' : 'calm'} lx={-0.6} ly={0.4} sh={0} />
                  </Above>
                  <g transform="translate(800 748) scale(1 .3) rotate(-3)">
                    <path d="M-190 -110H190V110H-190Z" fill="url(#gPaper)" stroke={INK} strokeWidth={6} />
                    <Txt x={0} y={-34} s={70} c={VIO}>LAW</Txt>
                    {[10, 44].map((d) => <path key={d} d={`M-150 ${d}H150`} stroke="#c9b698" strokeWidth={11} />)}
                    {t > law && <circle cx={110} cy={52} r={54} fill="none" stroke={VIO} strokeWidth={14} />}
                    {t > law && <path d="M84 52L104 72L140 30" fill="none" stroke={VIO} strokeWidth={14} />}
                  </g>
                  <g transform={`translate(910 ${mix(450, 762, hit) - up * 150})`} stroke={INK} strokeWidth={6}>
                    <rect x={-24} y={-150} width={48} height={92} rx={22} fill="url(#gWood)" />
                    <path d="M-46 -62H46L62 -20H-62Z" fill="url(#gBrass)" />
                    <rect x={-66} y={-22} width={132} height={20} rx={5} fill={VIO} />
                  </g>
                  <Poof t={t} a={law} x={910} y={764} r={110} n={9} c="#fff" />
                  <Man t={t} id="taraargue" x={330} y={1060} gh={600} mood="calm" lx={0.7} ly={0.1} />
                </World>
              );
            },
          },
        ]}
      />
      <Key t={t} a={wd(5, 'Union')} b={one - 0.1} x={1390} y={230} s={118} c={VIO}>UNION LIST</Key>
      <Key t={t} a={one} b={B} x={1220} y={170} s={120} c={VIO}>ONE RULE</Key>
      <Key t={t} a={cu} b={C} x={960} y={118} s={116} c={VIO}>CURRENCY</Key>
      <Key t={t} a={wd(5, 'Union', 2)} x={960} y={955} s={112} c={VIO}>ONLY THE UNION</Key>
    </g>
  );
};
/** what money could look like in the next State: made up on purpose */
const Silly: React.FC<{k: number; t: number}> = ({k, t}) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {k <= 0 && <Coin r={54} />}
    {k === 1 && (
      <g>
        <path d="M-62 -34H62V34H-62Z" fill="#8fd6a4" />
        <circle r={20} fill="#fff" />
        <path d="M-50 -22h14M36 22h14" />
      </g>
    )}
    {k === 2 && (
      <g>
        <path d="M-50 40Q-66 -30 0 -52Q66 -30 50 40Q0 60 -50 40Z" fill="#ff9fb4" />
        <path d="M0 -52V48M-26 -42L-18 46M26 -42L18 46" fill="none" strokeWidth={3.4} />
      </g>
    )}
    {k === 3 && (
      <g>
        <path d="M-70 -8Q-66 -62 0 -58Q70 -62 72 0Q70 30 24 32Q-30 34 -58 60Q-72 30 -70 -8Z" fill="#ffd047" />
        <circle cx={0} cy={-14} r={18} fill="#fff" />
        <circle cx={34} cy={-8} r={9} fill="#fff" />
        <circle cx={-34} cy={-12} r={9} fill="#fff" />
      </g>
    )}
    {k >= 4 && (
      <g transform={`rotate(${sn(t, 0.5) * 7})`}>
        <path d="M-70 0Q-40 -46 20 -30L62 -52L56 0L62 48L20 28Q-40 44 -70 0Z" fill="#8fd0f4" />
        <circle cx={-36} cy={-6} r={9} fill="#fff" />
        <circle cx={-38} cy={-6} r={4} fill={INK} />
        <path d="M-4 -26Q10 0 -4 24" fill="none" />
      </g>
    )}
  </g>
);

/* 6 ---- "You are the boss!" */
const S6: Scene['C'] = ({t}) => {
  const boss = wd(6, 'boss'),
    tea = wd(6, 'drops'),
    grab = wd(6, 'tea') + 0.12,
    B = wd(6, 'On') - 0.25,
    back2 = wd(6, 'not');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s6"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(6) - 0.4, 620, 560, 1.25], [boss - 0.4, 700, 540, 1.2], [boss + 0.5, 1000, 500, 1.3], [tea, 1000, 560, 1.36], [grab + 0.3, 980, 620, 1.46], [B + 0.4, 990, 610, 1.5]], 0.7),
                r = pr(t, grab, grab + 0.35, eo),
                [ux, uy] = hand('union', 1100, 1010, 640),
                u0 = cl((t - tea) / (grab - tea)),
                cy = uy - 22 - Math.sin(u0 * Math.PI) * 170 + (t > grab ? bonk(t, grab) * 12 : 0),
                cx = ux - 4 - Math.sin(u0 * Math.PI) * 30 + sn(t, 0.12) * (t > boss + 0.7 && t < tea ? 5 : 0),
                hx = popIn(t, boss - 0.1, 0.4) * (1 - pr(t, tea - 0.1, tea + 0.25));
              return (
                <World id="unionhall" v={v}>
                  <Above y={758} id="d6">
                    <Man t={t} id="union" x={1100} y={1010} gh={640} mood={t < boss ? 'calm' : t < grab ? 'shock' : 'worry'} lx={-0.8} ly={t > tea ? 0.7 : 0} sh={0} sq={bonk(t, tea) * 0.5} />
                    {hx > 0 && <Crown x={1152} y={mix(-100, 268, cl(hx))} s={1.05} a={8} />}
                  </Above>
                  <Cup t={t} x={cx} y={cy + 6} s={0.95} a={t > tea ? Math.sin(u0 * Math.PI * 2) * 38 : 0} steam={t < tea} slosh={t > tea ? (1 - r) * Math.sin(u0 * 3) : 0} />
                  {t > tea && [0, 1, 2, 3].map((i) => {
                    const u = cl((t - tea - i * 0.06) / 0.8);
                    return u < 1 ? <path key={i} transform={`translate(${ux + (i - 1.5) * 90 * u} ${uy - 130 - Math.sin(u * Math.PI) * 140 + u * 220})`} d="M0 -16Q15 6 0 14Q-15 6 0 -16Z" fill="#c98246" stroke={INK} strokeWidth={4} /> : null;
                  })}
                  <Man t={t} id="taraargue" x={360} y={1070} gh={640} mood={t > boss ? 'happy2' : 'sour'} lx={0.8} ly={-0.1} a={bonk(t, boss) * -3} />
                </World>
              );
            },
          },
          {
            a: B,
            k: 'slide',
            f: () => {
              const v = cam(t, [[B, 1240, 560, 1.18], [back2, 1080, 540, 1.06], [LE(6) + 1, 960, 540, 1.04]]),
                q = pr(t, wd(6, 'State') - 0.5, back2 + 0.05, lin),
                w = pr(t, back2 + 0.05, LE(6) + 0.1, lin),
                X = t < back2 + 0.05 ? mix(620, 1330, q) : mix(1330, 640, w),
                Y = (t < back2 + 0.05 ? 430 - Math.sin(q * Math.PI) * 190 : 430 - Math.sin(w * Math.PI) * 230),
                back3 = t > back2 + 0.05;
              return (
                <Country t={t} v={v}>
                  <rect x={-100} y={-60} width={2120} height={1200} fill="#fff8e0" opacity=".3" />
                  {/* two hills, just as high */}
                  <Hill x={500} y={850} w={560} h={330} c="#b7d97f" />
                  <Hill x={1420} y={850} w={560} h={330} c="#a5cd72" />
                  <Office t={t} k={0} x={480} y={862} s={1.16} mood={t > back2 + 0.6 ? 'shock' : 'sly'} lx={0.8} ly={0} sq={bonk(t, LE(6) + 0.05)} />
                  <Office t={t} k={1} x={1440} y={862} s={1.36} mood={t > back2 ? 'sly' : 'calm'} lx={-0.8} ly={0} sq={bonk(t, back2)} />
                  {[['shield', 230], ['globe', 760]].map(([k, x], i) => (
                    <g key={i} transform={`translate(${x} ${800 + sn(t, 2, i * 0.4) * 8}) scale(${popIn(t, B + 0.3 + i * 0.12)})`}>
                      <Item k={k as any} t={t} s={0.9} />
                    </g>
                  ))}
                  {[['police', 1150], ['truck', 1740], ['wheat', 1690]].map(([k, x], i) => (
                    <g key={i} transform={`translate(${x} ${(i === 2 ? 640 : 800) + sn(t, 2, i * 0.4) * 8}) scale(${popIn(t, wd(6, 'own') + i * 0.12)})`}>
                      <Item k={k as any} t={t} s={0.9} />
                    </g>
                  ))}
                  {t > wd(6, 'State') - 0.5 && (
                    <g transform={`translate(${X} ${Y}) rotate(${back3 ? mix(-26, 26, w) : mix(-26, 26, q)}) scale(${back3 ? -1.5 : 1.5} 1.5)`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
                      <path d="M70 0L-60 -40L-30 26Z" fill="#fff" />
                      <path d="M70 0L-30 26L-22 2Z" fill="#cdbdf0" />
                    </g>
                  )}
                  <Poof t={t} a={back2 + 0.02} x={1330} y={430} r={90} n={9} c="#dff3ff" />
                </Country>
              );
            },
          },
        ]}
      />
      <Say t={t} a={wd(6, 'order')} b={wd(6, 'says') + 0.5} x={760} y={250} tx={560} ty={400} s={58}>FIX IT!</Say>
      <Key t={t} a={wd(6, 'You') - 0.1} b={tea - 0.1} x={960} y={955} s={112}>YOU ARE THE BOSS!</Key>
      <Key t={t} a={wd(6, 'subjects')} b={wd(6, 'does')} x={1300} y={170} s={100} c={BLU}>ITS OWN SUBJECTS</Key>
      <Stamp t={t} a={wd(6, 'orders')} x={960} y={230} s={96} c={BLU} r={-4}>NO ORDERS</Stamp>
    </g>
  );
};

export const A: Scene[] = [
  {C: S0},
  {C: S1, from: ['#8e7bd8', 960, 540]},
  {C: S2, k: 'dis'},
  {C: S3, from: ['#ffd98a', 960, 540]},
  {C: S4, from: [VIO, 960, 540]},
  {C: S5, k: 'zoom'},
  {C: S6, k: 'cut'},
];
