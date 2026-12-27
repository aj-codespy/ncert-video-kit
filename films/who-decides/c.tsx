// Lines 14 to 19: the third level, a door nobody could read in the dark, and the light.
import React from 'react';
import {Confetti, L, LE, Rays, Recap, Star, cl, ei, eio, eo, mix, pr, sn, wd, type Scene, type View} from '@kit';
import {Held} from './a';
import {Paper} from './b';
import {Arm, Bang, BLU, Bird, Bush, COR, Chair, Glow, INK, Key, LH, LX, LY, Lamp, LampHead, LampPal, Lane, Man, NAVY, Net, Paint, Poof, Score, Shots, Shuttle, Statue, Txt, VIO, World, at, bonk, cam, hand, inOut, lin, popIn} from './cast';
import {Ballot, Book, Bulb, Country, Day, Item, Ladder, Office, Sandwich, Seat, Trophy, Van} from './props';

const GH = 430;
/* 14 ---- weak, and then not */
const S14: Scene['C'] = ({t}) => {
  const B = wd(14, 'In') - 0.1,
    C = wd(14, 'Now') - 0.2,
    D = wd(14, 'and') - 0.2,
    weak = wd(14, 'weak'),
    ch = wd(14, 'changed');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s14"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(14) - 0.4, 900, 600, 1.12], [weak, 900, 660, 1.34], [B + 0.4, 900, 660, 1.4]]),
                sag = popIn(t, weak - 0.1, 0.5);
              return (
                <World id="ward" v={v}>
                  <g transform={`rotate(${-3 - sag * 5 + sn(t, 0.9) * 0.8} 900 960) translate(900 960) scale(${1 + sag * 0.08} ${1 - sag * 0.13}) translate(-900 -960)`}>
                    <Office t={t} k={2} x={900} y={960} s={1.6} mood="worry" ly={0.6} lit={0} />
                    <g transform="translate(1010 590) rotate(18)" stroke={INK} strokeWidth={4}>
                      <rect x={-54} y={-15} width={108} height={30} rx={12} fill="#fff3dc" />
                      <rect x={-54} y={-15} width={108} height={30} rx={12} transform="rotate(80)" fill="#fff3dc" />
                    </g>
                  </g>
                  {/* a stick keeps it up */}
                  <path d="M1190 974L1096 640" stroke={INK} strokeWidth={30} strokeLinecap="round" />
                  <path d="M1190 974L1096 640" stroke="#c98f5b" strokeWidth={18} strokeLinecap="round" />
                  {t > weak && [0, 1, 2].map((i) => {
                    const u = cl((t - weak - i * 0.12) / 0.7);
                    return u < 1 ? <rect key={i} x={760 + i * 90} y={620 + u * u * 340} width={22} height={16} rx={3} fill="#e7a08f" stroke={INK} strokeWidth={4} /> : null;
                  })}
                </World>
              );
            },
          },
          {
            a: B,
            k: 'slide',
            f: () => {
              const v = cam(t, [[B, 960, 560, 1.06], [ch, 980, 580, 1.1], [C + 0.3, 1000, 590, 1.18]]),
                op = pr(t, B + 0.1, wd(14, 'nineteen') + 0.3),
                g = popIn(t, ch - 0.1, 0.5);
              return (
                <World id="ward" v={v}>
                  <Rays x={680} y={520} r={900} n={18} c="#fff3b0" o={0.4 * op} a={t * 8} />
                  <Book t={t} x={680} y={605 + sn(t, 2.6) * 8} s={1.32} open={op} page="1992" mood="happy2" />
                  <Glow x={1420} y={740} r={420 * g} c="#ffe08a" o={0.9} />
                  <Confetti t={t} a={ch} x={1420} y={600} n={36} v={760} />
                  <Office t={t} k={2} x={1420} y={960} s={mix(1.0, 1.55, g)} mood={g > 0.3 ? 'happy2' : 'worry'} lx={-0.7} ly={-0.2} sq={bonk(t, ch)} lit={g} />
                </World>
              );
            },
          },
          {
            a: C,
            k: 'slide',
            f: () => {
              const v = cam(t, [[C, 760, 620, 1.16], [D + 0.3, 1160, 620, 1.16]], 0.5);
              return (
                <World id="ward" v={v}>
                  {/* boxes at exactly the same distance, papers falling at exactly the same beat */}
                  <path d="M60 962H1860" stroke={INK} strokeWidth={12} strokeLinecap="round" />
                  <path d="M60 962H1860" stroke="#ffd047" strokeWidth={5} strokeLinecap="round" />
                  {[0, 1, 2, 3, 4].map((i) => {
                    const a = wd(14, 'elections') - 0.2 + i * 0.38;
                    return (
                      <g key={i}>
                        <Ballot x={300 + i * 330} y={960} s={1.32 * (1 + bonk(t, a + 0.42) * 0.07)} drop={pr(t, a, a + 0.42, ei)} />
                        <circle cx={300 + i * 330} cy={962} r={17} fill={t > a + 0.4 ? COR : '#fff'} stroke={INK} strokeWidth={5} />
                      </g>
                    );
                  })}
                </World>
              );
            },
          },
          {
            a: D,
            k: 'up',
            f: () => {
              const v = cam(t, [[D, 960, 600, 1.05], [LE(14) + 1, 960, 640, 1.14]], 0.6),
                third = wd(14, 'third');
              return (
                <World id="ward" v={v}>
                  {[...Array(9)].map((_, i) => {
                    const r = i < 5 ? 0 : 1,
                      x = r ? 420 + (i - 5) * 360 : 300 + i * 330,
                      w = i % 3 === 1;
                    return (
                      <g key={i}>
                        {w && t > third && <Glow x={x} y={(r ? 1040 : 800) - 120} r={210} c="#ffe08a" o={0.8} />}
                        <Seat t={t} x={x} y={r ? 1040 : 800} s={(r ? 1.5 : 1.25) * popIn(t, D + 0.1 + i * 0.05)} on={w ? pr(t, third - 0.05 + i * 0.09, third + 0.35 + i * 0.09, lin) : 0} />
                      </g>
                    );
                  })}
                </World>
              );
            },
          },
        ]}
      />
      <Key t={t} a={weak - 0.1} b={B + 0.1} x={960} y={150} s={150}>WEAK</Key>
      <Key t={t} a={wd(14, 'Constitution')} b={C} x={960} y={130} s={104}>CONSTITUTION CHANGED</Key>
      <Key t={t} a={wd(14, 'elections')} b={D} x={960} y={170} s={120}>REGULAR ELECTIONS</Key>
      <Key t={t} a={wd(14, 'third') - 0.15} x={960} y={150} s={104}>AT LEAST 1/3 FOR WOMEN</Key>
      {t > wd(14, 'seats') && (
        <g transform={`translate(960 268) scale(${popIn(t, wd(14, 'seats'))})`}>
          <rect x={-470} y={-34} width={940} height={66} rx={33} fill="#fff" stroke={INK} strokeWidth={4} />
          <Txt x={0} y={13} s={34} c={NAVY}>Seats are kept for SC, ST and OBC members too</Txt>
        </g>
      )}
    </g>
  );
};

/* ---- the building opposite the lamp ---- */
/** lit = 0: nobody can read the sign */
const Opposite: React.FC<{t: number; v: View; lit: number; open?: boolean; children?: any}> = ({t, v, lit, open, children}) => (
  <World
    id="across"
    v={v}
    pin={
      <g>
        <rect x={690} y={462} width={540} height={64} fill={lit > 0.5 ? COR : '#a79cc0'} opacity={mix(0.35, 0.94, lit)} rx={6} />
        <g opacity={lit}>
          <Txt x={960} y={508} s={37}>MUNICIPAL CORPORATION</Txt>
        </g>
        <g opacity={1 - lit} fill="#766b96">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <rect key={i} x={716 + i * 50} y={484 + (i % 3) * 4} width={30 + (i % 2) * 10} height={18} rx={8} opacity=".55" />)}
        </g>
        <rect x={-100} y={-60} width={2120} height={1200} fill="#7f7bd8" opacity={0.62 * (1 - lit)} style={{mixBlendMode: 'multiply'}} />
        {lit > 0.02 && (
          <g opacity={lit}>
            <Glow x={960} y={700} r={760} c="#ffe8a8" o={0.5} />
            <path d="M882 662A78 78 0 0 1 1040 662Z" fill="#ffe08a" opacity=".75" />
            {open && (
              <g stroke="#6b4634" strokeWidth={3.4} strokeLinejoin="round">
                <rect x={880} y={676} width={163} height={229} fill="#ffeab4" />
                <path d="M906 700H1017V868H906Z" fill="#fff4d2" stroke="#d9a860" strokeWidth={2.4} />
                <path d="M880 905L906 868H1017L1043 905Z" fill="#e8b878" stroke="#d9a860" strokeWidth={2.4} />
                <path d="M880 676L910 694V882L880 905ZM1043 676L1013 694V882L1043 905Z" fill="#e8705c" />
                <path d="M886 694L904 704V780L886 780ZM886 800H904V868L886 880ZM1037 694L1019 704V780L1037 780ZM1037 800H1019V868L1037 880Z" fill="none" stroke="#a8483a" strokeWidth={2.4} />
              </g>
            )}
            {[810, 1108].map((x) => <Glow key={x} x={x} y={680} r={150} c="#ffe08a" o={0.95} />)}
            <ellipse cx={960} cy={975} rx={720} ry={76} fill="#fff0b0" opacity=".4" />
          </g>
        )}
      </g>
    }
  >
    {children}
  </World>
);

/* 15 ---- the door opposite the lamp */
const S15: Scene['C'] = ({t}) => {
  const B = wd(15, 'This') - 0.2,
    C = wd(15, 'Tara') - 0.2,
    D = wd(15, 'The', 3) - 0.1,
    down = wd(15, 'hand'),
    lamps = wd(15, 'lamps'),
    city = wd(15, 'city'),
    r1 = wd(15, 'reads'),
    r2 = wd(15, 'twice');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s15"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(15) - 0.4, 960, 530, 1.1], [down, 960, 540, 1.03], [B + 0.3, 960, 540, 1.06]]),
                much = wd(15, 'much');
              return (
                <Country t={t} v={v}>
                  <rect x={-100} y={-60} width={2120} height={1200} fill="#fff8e0" opacity=".3" />
                  {[330, 960, 1590].map((x, i) => {
                    const R = [34, 58, 86][i],
                      p = pr(t, down - 0.35 + i * 0.12, down + 0.55 + i * 0.12),
                      y = mix(R * 2 + 405, 640 + i * 24, p),
                      s = [0.95, 0.95, 0.95][i];
                    return (
                      <g key={i}>
                        <Office t={t} k={2} x={x} y={1020} s={s} mood={p > 0.9 ? ['worry', 'happy2', 'laugh'][i] as any : 'calm'} ly={-0.8} sq={bonk(t, down + 0.55 + i * 0.12)} />
                        <g transform={`translate(${x} 0) scale(${popIn(t, much - 0.3 + i * 0.14)} 1)`}>
                          <path d={`M-${R + 12} ${y}L-6 ${y - R * 2 - 60}V330M${R + 12} ${y}L6 ${y - R * 2 - 60}`} stroke={INK} strokeWidth={6} fill="none" />
                          <Glow x={0} y={y - R * 0.6} r={R * 2.6} c="#ffe27a" o={0.9} />
                          <circle cy={y - R * 0.6} r={R} fill="url(#gGoldR)" stroke={INK} strokeWidth={5} />
                          <path transform={`translate(0 ${y - R * 0.6}) scale(${R / 60})`} d="M8 -40L-22 6H-2L-10 40L24 -8H4Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
                          <path d={`M-${R + 20} ${y - 6}H${R + 20}L${R + 6} ${y + 50}H-${R + 6}Z`} fill="url(#gWood)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                          <path d={`M-${R + 14} ${y + 14}H${R + 14}`} stroke="#8a5b3d" strokeWidth={4} />
                        </g>
                      </g>
                    );
                  })}
                  {/* the State upstairs */}
                  <path d="M120 330H1800" stroke={INK} strokeWidth={26} strokeLinecap="round" />
                  <path d="M120 330H1800" stroke="#fff3dc" strokeWidth={15} strokeLinecap="round" />
                  <Office t={t} k={1} x={960} y={326} s={0.84} mood="happy2" ly={0.9} lx={sn(t, 2.4) * 0.8} />
                </Country>
              );
            },
          },
          {
            a: B,
            k: 'slide',
            f: () => {
              const v = cam(t, [[B, 700, 600, 1.2], [lamps, 960, 540, 1.08], [C + 0.3, 1160, 560, 1.18]]),
                p = pr(t, wd(15, 'street') - 0.1, city + 0.05, lin);
              return (
                <Country t={t} v={v}>
                  <path d="M-100 930Q500 890 1000 910T2020 930V1200H-100Z" fill="#a5cd72" stroke="#6f9a4c" strokeWidth={5} />
                  <Office t={t} k={1} x={430} y={950} s={1.35} mood="happy2" lx={0.9} ly={-0.3} sq={bonk(t, wd(15, 'gave'))} />
                  <Office t={t} k={2} x={1500} y={950} s={1.5} mood={t > city ? 'shock' : 'happy2'} lx={-0.8} ly={-0.4} sq={bonk(t, city + 0.05)} />
                  {[0, 1, 2].map((i) => {
                    const q = cl(p * 1.92 - i * 0.45);
                    return q > 0 && q <= 1 ? (
                      <g key={i} transform={`translate(${mix(560, 1500 + (i - 1) * 150, q)} ${mix(620, i === 1 ? 466 : 940, q) - Math.sin(q * Math.PI) * [270, 330, 210][i]}) rotate(${q * 360}) translate(0 90)`}>
                        <Lamp t={t} x={0} y={0} h={210} r={34} mood={q < 1 ? 'shock' : 'happy2'} on={q < 1 ? 0 : 0.6} />
                      </g>
                    ) : null;
                  })}
                </Country>
              );
            },
          },
          {
            a: C,
            k: 'slide',
            f: () => {
              const z = pr(t, r1, r1 + 0.25, eo) * 0.08 + pr(t, r2 - 0.1, r2 + 0.12, eo) * 0.2,
                own = wd(15, 'own'),
                v = cam(t, [[C, 960, 560, 1.08], [D + 0.4, 960, 560, 1.12]], 0.5);
              return (
                <World id="statehall" v={{...v, z: v.z + z * 0.5}}>
                  <Man t={t} id="tararead" x={520} y={1090} gh={720} mood={t > own ? 'shock' : t > r2 - 0.1 ? 'worry' : 'calm'} lx={0.5} ly={t > own ? 0 : 0.7} a={bonk(t, r2) * 2} sh={0} />
                  <Paper x={520} y={1090} gh={720} note />
                  {/* what is written on it */}
                  <g transform={`translate(1225 ${520 + sn(t, 3) * 5}) rotate(3) scale(${popIn(t, r1 - 0.1, 0.45) * (1 + z * 0.7)})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
                    <path d="M-370 -230H320L370 -180V230H-370Z" fill="url(#gPaper)" />
                    <path d="M320 -230V-180H370Z" fill="#e6d2ab" />
                    <Txt x={0} y={-128} s={46} c="#8d7bb5">WHO HAS THE LAMPS?</Txt>
                    <Txt x={0} y={-20} s={78} c={NAVY}>TARA'S LANE</Txt>
                    <Txt x={0} y={72} s={50} c={NAVY}>the door opposite</Txt>
                    <Txt x={0} y={140} s={50} c={NAVY}>the lamp</Txt>
                    {t > r2 - 0.1 && <path d="M-250 8Q-60 28 250 2" pathLength={1} strokeDasharray={`${pr(t, r2 - 0.1, r2 + 0.25)} 2`} fill="none" stroke={COR} strokeWidth={14} strokeLinecap="round" />}
                    {t > own && <path d="M-260 60Q-270 170 0 176Q270 170 250 90Q230 14 0 22Q-250 20 -260 90" pathLength={1} strokeDasharray={`${pr(t, own, own + 0.5)} 2`} fill="none" stroke={COR} strokeWidth={10} strokeLinecap="round" opacity={t > wd(15, 'lane') ? 1 : 0} />}
                  </g>
                </World>
              );
            },
          },
          {
            a: D,
            k: 'iris',
            x: 960,
            y: 560,
            f: () => {
              const def = wd(15, 'In'),
                v = cam(t, [[D, 960, 600, 1.5], [wd(15, 'lamp') + 0.2, 960, 560, 1.06], [def + 0.2, 900, 600, 1.12], [LE(15) + 1, 620, 700, 1.45]]);
              return (
                <Opposite t={t} v={v} lit={0}>
                  <Man t={t} id="gran" x={330} y={1040} gh={440} mood={t > def ? 'sly' : 'calm'} lx={t > def ? 0 : 0.8} ly={0} />
                  <Man t={t} id="taraargue" x={590} y={1050} gh={430} mood={t > def ? 'worry' : 'shock'} lx={t > def ? 0 : 0.6} ly={t > def ? 0 : -0.5} />
                  <Lamp t={t} x={1500} y={1060} h={720} r={76} mood={t > def ? 'sleep' : 'sour'} lx={-0.8} head={5} bump={1} clue={1} />
                </Opposite>
              );
            },
          },
        ]}
      />
      <Key t={t} a={wd(15, 'State')} b={wd(15, 'power')} x={430} y={150} s={96} c={BLU}>EACH STATE</Key>
      <Key t={t} a={wd(15, 'decides') + 0.1} b={B} x={1500} y={150} s={104} c={BLU}>DECIDES</Key>
      <Key t={t} a={wd(15, 'street')} b={C} x={960} y={140} s={118}>STREET LAMPS: THE CITY</Key>
    </g>
  );
};

/* 16 ---- the councillor, who has met the lamp */
const S16: Scene['C'] = ({t}) => {
  const B = wd(16, 'Does') - 0.2,
    C = wd(16, 'walked') - 0.35,
    D = wd(16, 'That') - 0.2,
    co = wd(16, 'councillor'),
    el = wd(16, 'elected');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s16"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(16) - 0.4, 960, 560, 1.05], [co, 1000, 560, 1.16], [B + 0.3, 1000, 550, 1.24]]);
              return (
                <World id="ward" v={v}>
                  <Glow x={1080} y={520} r={520 * pr(t, el, el + 0.5)} c="#ffe8a8" o={0.8} />
                  <Man t={t} id="taraargue" x={420} y={1040} gh={570} mood="happy2" lx={0.8} />
                  {/* votes from every house of these streets */}
                  {t > el - 0.1 && [...Array(18)].map((_, i) => {
                    const a = el - 0.1 + i * 0.07,
                      u = cl((t - a) / 1.1),
                      g = (i / 18) * Math.PI * 2;
                    return t > a ? (
                      <g key={i} transform={`translate(${mix(1090 + Math.cos(g) * 1100, 1090 + Math.cos(g + t * 0.25) * 360, eo(u))} ${mix(690 + Math.sin(g) * 800, 690 + Math.sin(g + t * 0.25) * 400, eo(u))}) rotate(${sn(t, 2, i * 0.2) * 14})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
                        <path d="M-32 -40H32V40H-32Z" fill="#fff" />
                        <path d="M-15 0L-4 14L18 -16" fill="none" stroke={COR} strokeWidth={9} strokeLinecap="round" />
                      </g>
                    ) : null;
                  })}
                  <Man t={t} id="councillor" x={mix(1500, 1090, pr(t, wd(16, 'The') - 0.3, co + 0.1, eo))} y={1030} gh={620} mood="happy2" lx={-0.8} />
                </World>
              );
            },
          },
          {
            a: B,
            k: 'cut',
            f: () => {
              const v = cam(t, [[B, 960, 470, 1.24], [C + 0.4, 960, 440, 1.4]], 0.5),
                kn = wd(16, 'know');
              return (
                <World id="ward" v={v}>
                  <Man t={t} id="councillor" x={1010} y={1130} gh={860} mood={t > kn + 0.3 ? 'sour' : 'happy2'} lx={-0.7} ly={-0.2} a={bonk(t, kn + 0.3) * -2} />
                  {/* what she is thinking of */}
                  <g transform={`translate(560 390) scale(${popIn(t, kn - 0.05)})`}>
                    <path d="M-210 80Q-280 20 -210 -60Q-200 -170 -70 -160Q20 -230 120 -160Q240 -150 230 -40Q290 40 210 100Q150 180 30 140Q-110 190 -210 80Z" fill="#fff" stroke={INK} strokeWidth={6} />
                    <circle cx={266} cy={34} r={22} fill="#fff" stroke={INK} strokeWidth={5} />
                    <circle cx={312} cy={14} r={12} fill="#fff" stroke={INK} strokeWidth={5} />
                    <LampHead t={t} x={6} y={36} r={68} mood="sour" bump={1} lx={0.6} />
                  </g>
                </World>
              );
            },
          },
          {
            a: C,
            k: 'iris',
            x: 560,
            y: 390,
            f: () => {
              const h = wd(16, 'it') - 0.02,
                k = t > h ? Math.exp(-(t - h) * 6) : 0,
                v0 = cam(t, [[C, 1180, 680, 1.26], [h, 1150, 660, 1.4]]),
                v = {...v0, cx: v0.cx + Math.sin(t * 90) * 11 * k};
              return (
                <Lane t={t} v={v} dark={0.5}>
                  <Lamp t={t} mood={t > h ? 'shock' : 'sleep'} head={5 + bonk(t, h) * -12} lean={bonk(t, h) * -3} bump={1} clue={1} />
                  <Man t={t} id="councillor" x={t < h ? mix(1560, 1262, pr(t, C, h, lin)) : 1262 + eo(cl((t - h) / 0.5)) * 54} y={1000} gh={GH} mood={t > h ? 'shock' : 'happy2'} lx={-0.8} a={t > h ? 7 + bonk(t, h) * 9 : sn(t, 0.5) * 2} hop={t < h ? Math.abs(sn(t, 0.5)) * 12 : 0} />
                  <Bang t={t} a={h} x={1180} y={640} r={110} />
                  {t > h && [0, 1, 2].map((i) => <Star key={i} x={1290 + Math.cos(t * 4 + i * 2.1) * 80} y={545 + Math.sin(t * 4 + i * 2.1) * 20} r={18} c="#ffd84a" />)}
                </Lane>
              );
            },
          },
          {
            a: D,
            k: 'slide',
            f: () => {
              const van = wd(16, 'van'),
                arr = wd(16, 'arrives') + 0.2,
                lad = wd(16, 'ladder'),
                bul = wd(16, 'bulb'),
                p = pr(t, van - 0.8, arr, eo),
                x = mix(2400, 1650, p),
                v = cam(t, [[D, 1060, 560, 1.06], [arr, 1240, 660, 1.2], [lad, 1180, 560, 1.12], [bul, 1080, 400, 1.5], [LE(16) + 1, 1080, 380, 1.56]]),
                h = 700 * pr(t, lad - 0.35, lad + 0.45, eio),
                up = pr(t, bul - 0.75, bul, eo);
              return (
                <Lane t={t} v={v} dark={0.42}>
                  <Statue t={t} x={205} y={880} s={0.95} lx={0.9} wide />
                  <Lamp t={t} mood={t > bul - 0.4 ? 'happy2' : t > lad ? 'shock' : 'sleep'} lx={-0.8} ly={0.4} head={5 * (1 - up)} bump={1} clue={1} />
                  {up > 0 && (
                    <Arm x={mix(560, 880, up)} y={mix(700, 372, up)} a={162} s={0.74} c="#f5c04a" glove="#f0604f" grip>
                      <Bulb x={36} y={-4} s={1.02} on={popIn(t, bul) * 0.4} a={14} />
                    </Arm>
                  )}
                  <Bush t={t} x={1790} y={905} s={0.8} />
                  <g transform={`translate(${x * 2} 0) scale(-1 1)`}>
                    <Van t={t} x={x} y={1010} s={1.12} go={p < 1 && p > 0 ? 1 : 0} rack={t < lad - 0.35} />
                  </g>
                  <Ladder x={1290} y={990} h={h} a={-7} />
                  <Man t={t} id="taraidea" x={620} y={1010} gh={GH} mood="happy2" flip lx={-0.8} ly={-0.6} />
                </Lane>
              );
            },
          },
        ]}
      />
      <Day t={t} a={L(16) - 0.1} b={wd(16, 'The') + 0.25} x={730} y={430} n="5" s={1.4} />
      <Key t={t} a={co} b={B} x={960} y={150} s={124}>COUNCILLOR</Key>
      <Key t={t} a={el} b={B} x={960} y={960} s={96}>ELECTED BY THESE STREETS</Key>
    </g>
  );
};

/* 17 ---- light */
const Dish: React.FC<{t: number; top: number; push?: number; on?: number; look?: number; glint?: number}> = ({t, top, push = 0, on = 1, look = 0, glint = 0}) => {
  /* the lamp's head, large, and the shuttlecock that has been lying in it for five days */
  const x = 960,
    y = 700,
    r = 200;
  return (
    <g>
      <LampHead
        t={t}
        x={x}
        y={y}
        r={r}
        on={on}
        mood={push > 0 ? 'shock' : 'happy2'}
        lx={look}
        ly={-0.9}
        top={top}
        bump={1}
        inside={
          <g transform={`translate(${-20 + push * 250} ${-r * 1.62 + 6 + (1 - cl(top / 0.95)) * 150 - Math.sin(cl(push) * Math.PI) * 60})`} opacity={top > 0.05 ? 1 : 0}>
            <ellipse cx={-30} cy={34} rx={110} ry={20} fill="#33406f" opacity={0.35 * (1 - cl(push * 2))} />
            <Shuttle x={60} y={14} s={1.75} a={-68 + push * 130} />
          </g>
        }
      />
      <path d={`M${x - 62} ${y + 178}Q${x} ${y + 214} ${x + 62} ${y + 178}L${x + 44} ${y + 262}H${x - 44}Z`} fill="url(#gBrass)" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <rect x={x - 32} y={y + 260} width={64} height={500} fill="url(#gPost)" stroke={INK} strokeWidth={9} />
      {glint > 0 && [0, 1, 2, 3, 4].map((i) => {
        const g = i * 1.26 + 0.4,
          d = 190 + 60 * glint;
        return <path key={i} transform={`translate(${950 + Math.cos(g) * d * 1.4} ${350 + Math.sin(g) * d * 0.7}) scale(${34 * glint * (0.7 + 0.3 * sn(t, 1.1, i * 0.3))})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fff" stroke="#f5c04a" strokeWidth={0.05} />;
      })}
    </g>
  );
};
const S17: Scene['C'] = ({t}) => {
  const click = wd(17, 'Click'),
    light = wd(17, 'Light') - 0.08,
    B = wd(17, 'Light') + 0.22,
    C = wd(17, 'there') + 0.1,
    D = wd(17, 'It') - 0.2,
    E = wd(17, 'The', 4) - 0.2,
    sh = wd(17, 'shuttlecock'),
    push = wd(17, 'push') - 0.05,
    not = wd(17, 'not');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s17"
        list={[
          {
            a: 0,
            f: () => {
              const on = t < click ? 0 : t < light ? (sn(t, 0.13) > 0.1 ? 0.55 : 0.05) : 1,
                p = pr(t, light, light + 0.3, eo),
                v = cam(t, [[L(17) - 0.4, 1090, 420, 1.45], [click + 0.1, 1090, 420, 1.45], [light + 0.4, 960, 580, 1.05]]);
              return (
                <Lane t={t} v={v} dark={mix(0.5, 0.06, p)} on={on} behind={<Net t={t} />}>
                  <Statue t={t} x={205} y={880} s={0.95} lx={0.9} ly={-0.6} wide />
                  <Chair t={t} id="c17" x={790} y={905} mood="happy2" lx={0.6} ly={-0.4} />
                  <Lamp t={t} on={on} mood={t < click ? 'sleep' : t < light ? 'shock' : 'happy2'} head={5 * (1 - p)} bump={1} clue={1} />
                  <Ladder x={1290} y={990} h={690} a={-7} />
                  <Man t={t} id="taraidea" x={500} y={1010} gh={GH} mood={p > 0 ? 'happy2' : 'calm'} flip lx={-0.8} ly={-0.5} hop={Math.abs(bonk(t, light + 0.1)) * 60} />
                  <Man t={t} id="kabirwin" x={1580} y={1010} gh={GH} mood={p > 0 ? 'happy2' : 'calm'} lx={-0.6} ly={-0.5} hop={Math.abs(bonk(t, light + 0.18)) * 60} seed={0.2} />
                  {p > 0 && p < 1 && <circle cx={LX} cy={LY - LH} r={p * 1500} fill="none" stroke="#fff6cf" strokeWidth={70 * (1 - p)} opacity={0.8} />}
                </Lane>
              );
            },
          },
          {
            a: B,
            k: 'cut',
            f: () => {
              const v = cam(t, [[B, 960, 600, 1.08], [C + 0.1, 960, 560, 1.34]]);
              return (
                <Opposite t={t} v={v} lit={pr(t, B, B + 0.3, eo)}>
                  <Man t={t} id="gran" x={330} y={1040} gh={440} mood="sly" lx={0.8} ly={-0.4} />
                  <Man t={t} id="taraargue" x={590} y={1050} gh={430} mood="shock" lx={0.6} ly={-0.5} />
                </Opposite>
              );
            },
          },
          {
            a: C,
            k: 'down',
            f: () => {
              const top = pr(t, C + 0.25, sh - 0.35),
                v = cam(t, [[C, 960, 700, 1.15], [sh - 0.2, 960, 540, 1.1], [D + 0.3, 960, 500, 1.24]], 0.6);
              return (
                <Lane t={t} v={v} dark={0.1} blur>
                  <Rays x={960} y={360} r={1300} n={22} c="#fff3b0" o={0.5 * pr(t, sh - 0.2, sh + 0.2)} a={t * 10} />
                  <Dish t={t} top={top * 0.95} glint={popIn(t, sh, 0.4)} look={0.2} />
                  <Bird t={t} x={1130} y={mix(-60, 280, popIn(t, sh + 0.25, 0.4))} s={1.9} flip look={18} hop={Math.abs(bonk(t, sh + 0.7)) * 30} />
                </Lane>
              );
            },
          },
          {
            a: D,
            k: 'slide',
            f: () => {
              const v = cam(t, [[D, 900, 540, 1.04], [not, 820, 520, 1.08], [E + 0.3, 800, 510, 1.18]]),
                p = pr(t, wd(17, 'It'), wd(17, 'landed') + 0.15, lin),
                [hx, hy] = hand('tarahit', 480, 1000, GH),
                sx = hx + 70,
                sy = hy - 142,
                q = (u: number): [number, number] => [mix(sx, LX - 10, u), mix(sy, LY - LH - 100, u) - Math.sin(u * Math.PI) * 105];
              return (
                <Lane t={t} v={v} dark={0.08} on={1} behind={<Net t={t} />}>
                  <Statue t={t} x={205} y={880} s={0.95} lx={0.9} ly={-0.6} wide />
                  <Chair t={t} id="c17b" x={790} y={905} mood="happy2" lx={0} whistle={inOut(t, wd(17, 'point') - 0.1, E)} a={bonk(t, wd(17, 'point')) * 4} />
                  <Lamp t={t} on={1} mood="happy2" lx={-0.4} ly={-0.6} bump={1} clue={1} />
                  <Held id="tarahit" x={480} y={1000} gh={GH} a={26} hop={t > not ? Math.abs(sn(t, 0.8)) * 36 * pr(t, not, not + 0.2) : 0} />
                  <Man t={t} id="tarahit" x={480} y={1000} gh={GH} mood={t > not ? 'happy2' : 'shock'} lx={0.6} ly={-0.8} hop={t > not ? Math.abs(sn(t, 0.8)) * 36 * pr(t, not, not + 0.2) : 0} />
                  <Man t={t} id="kabirwin" x={1560} y={1000} gh={GH} mood={t > not ? 'shock' : 'worry'} lx={-0.6} ly={-0.6} seed={0.2} />
                  {/* where it really went */}
                  {[...Array(26)].map((_, i) => {
                    const u = (i + 0.5) / 26;
                    if (u > p) return null;
                    const [x, y] = q(u);
                    return <circle key={i} cx={x} cy={y} r={9} fill="#fff" stroke={COR} strokeWidth={5} />;
                  })}
                  {p > 0 && p < 1 && <Shuttle x={q(p)[0]} y={q(p)[1]} s={0.62} a={mix(200, 320, p)} />}
                  {p >= 1 && <Star x={LX - 10} y={LY - LH - 112} r={34 + sn(t, 0.6) * 6} c="#ffd84a" />}
                </Lane>
              );
            },
          },
          {
            a: E,
            k: 'up',
            f: () => {
              const q = pr(t, push, push + 0.5, eo),
                ap = pr(t, wd(17, 'electrician') - 0.1, wd(17, 'gives') + 0.2, eo),
                nud = t > push ? Math.min(1, (t - push) / 0.16) * (1 - pr(t, push + 0.2, push + 0.6)) : 0,
                v = cam(t, [[E, 900, 560, 1.06], [push, 940, 500, 1.3], [LE(17) + 1, 960, 560, 1.16]], 0.6),
                fall = t > push + 0.42 ? (t - push - 0.42) ** 2 * 900 : 0;
              return (
                <Lane t={t} v={v} dark={0.1} blur>
                  <Ladder x={1370} y={1200} h={1050} a={-7} />
                  <Dish t={t} top={0.95} push={q > 0.98 ? 9 : q} look={q} />
                  {q > 0.98 && <Shuttle x={1330 + fall * 0.16} y={410 + fall} s={1.75} a={70 - fall * 0.05} />}
                  <Arm x={mix(120, 700, ap) + nud * 70} y={mix(500, 344, ap)} a={164} s={1.3} c="#f5c04a" glove="#f0604f" />
                  <Bird t={t} x={1130} y={280 - Math.sin(cl((t - push) / 1.1) * Math.PI) * 190} s={1.9} flip look={mix(-6, 30, pr(t, push, push + 0.5))} />
                </Lane>
              );
            },
          },
        ]}
      />
      <Key t={t} a={click} b={light} x={520} y={260} s={130}>CLICK</Key>
      <Key t={t} a={wd(17, 'landed') - 0.4} b={not - 0.1} x={960} y={950} s={120}>IT NEVER LANDED</Key>
      <Key t={t} a={not} b={E} x={960} y={950} s={130}>NOT OVER!</Key>
    </g>
  );
};

/* 18 ---- five days to get ready */
const S18: Scene['C'] = ({t}) => {
  const B = wd(18, 'He') - 0.28,
    C = wd(18, 'Twenty-one') - 0.2,
    D = wd(18, 'Tara') - 0.2,
    miss = wd(18, 'misses'),
    five = wd(18, 'five'),
    rdy = wd(18, 'ready');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s18"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(18) - 0.4, 1300, 460, 1.2], [five, 1420, 620, 1.32], [B, 1470, 640, 1.42]]),
                p = pr(t, L(18) - 0.6, B + 1.6, lin);
              return (
                <Lane t={t} v={v} dark={0.08} on={1} behind={<Net t={t} />}>
                  <Lamp t={t} on={1} mood="happy2" lx={0.7} ly={0.6} bump={1} />
                  <Bush t={t} x={1760} y={915} s={0.9} />
                  <Held id="kabirwin" x={KX} y={KY} gh={GH} a={sn(t, 0.36) * 26} c="#ffb52e" hop={Math.abs(sn(t, 0.62)) * 34} />
                  <Man t={t} id="kabirwin" x={KX} y={KY} gh={GH} mood={t > rdy ? 'happy2' : 'sly'} lx={-0.4} ly={-0.9} hop={Math.abs(sn(t, 0.62)) * 34} />
                  <Band x={KX} y={KY} t={t} hop={Math.abs(sn(t, 0.62)) * 34} />
                  <Shuttle x={mix(1200, 1500, p)} y={mix(190, 620, p)} s={0.66} a={-28 + sn(t, 1.1) * 12} />
                </Lane>
              );
            },
          },
          {
            a: B,
            k: 'cut',
            f: () => {
              const land = miss + 0.26,
                k = t > land ? Math.exp(-(t - land) * 7) : 0,
                v0 = cam(t, [[B, 1420, 760, 1.42], [C + 0.3, 1450, 800, 1.6]], 0.4),
                v = {...v0, cy: v0.cy + Math.sin(t * 90) * 9 * k},
                p = pr(t, B - 0.1, land, ei),
                bounce = t > land ? Math.abs(Math.sin((t - land) * 9)) * 40 * Math.exp(-(t - land) * 5) : 0,
                fl = pr(t, B, miss + 0.1, eo);
              return (
                <Lane t={t} v={v} dark={0.08} on={1} behind={<Net t={t} />}>
                  <Lamp t={t} on={1} mood={t > land ? 'laugh' : 'shock'} lx={0.8} ly={0.9} bump={1} />
                  <Bush t={t} x={1790} y={915} s={0.9} />
                  <Held id="kabirmiss" x={mix(1480, 1290, fl)} y={1010} gh={GH} a={-70} c="#ffb52e" hop={Math.sin(cl((t - B) / 0.6) * Math.PI) * 40} />
                  <Man t={t} id="kabirmiss" x={mix(1480, 1290, fl)} y={1010} gh={GH} mood={t > land ? 'worry' : 'shock'} lx={t > land ? 0.9 : -0.6} ly={0.2} hop={Math.sin(cl((t - B) / 0.6) * Math.PI) * 40} />
                  <Band x={mix(1480, 1290, fl)} y={1010} t={t} hop={Math.sin(cl((t - B) / 0.6) * Math.PI) * 40} dive />
                  <ellipse cx={1520} cy={982} rx={34} ry={7} fill="#5a4580" opacity={0.3 * p} />
                  <Shuttle x={1520} y={mix(560, 966, p) - bounce} s={0.7} a={t > land ? pr(t, land, land + 0.4) * 74 : -8} />
                  <Poof t={t} a={land} x={1520} y={972} r={90} n={9} />
                </Lane>
              );
            },
          },
          {
            a: C,
            k: 'slide',
            f: () => {
              const v = cam(t, [[C, 960, 540, 1.05], [D + 0.3, 960, 530, 1.18]]),
                f = wd(18, 'Twenty-one');
              return (
                <Lane t={t} v={v} dark={0.08} blur>
                  <Rays x={960} y={480} r={1300} n={20} c="#fff3b0" o={0.5} a={t * 12} />
                  <Confetti t={t} a={f + 0.1} x={960} y={420} n={80} v={1250} />
                  <g transform={`rotate(${sn(t, 2.4) * 1.2 + bonk(t, f + 0.15) * 2} 960 100)`}>
                    <path d="M780 -60V240M1140 -60V240" stroke={INK} strokeWidth={13} />
                    <path d="M780 -60V240M1140 -60V240" stroke="#e6b683" strokeWidth={6} />
                    <Score t={t} x={960} y={500} s={2.3} a={21} a0={20} b={19} flip={f - 0.05} />
                  </g>
                  <Man t={t} id="kabirmiss" x={1500} y={1010} gh={520} mood="worry" lx={0.6} ly={-0.8} />
                  <Band x={1500} y={1010} gh={520} t={t} hop={0} dive />
                  <Man t={t} id="taraidea" x={400} y={1090} gh={600} flip mood="happy2" lx={-0.9} ly={-0.3} hop={Math.abs(sn(t, 0.7)) * 30} />
                </Lane>
              );
            },
          },
          {
            a: D,
            k: 'iris',
            x: 700,
            y: 540,
            f: () => {
              const tr = wd(18, 'gets') - 0.1,
                nm = wd(18, 'name'),
                v = cam(t, [[D, 900, 560, 1.12], [tr, 940, 560, 1.12], [nm - 0.1, 1100, 655, 1.44], [LE(18) + 1, 1100, 660, 1.5]]);
              return (
                <Lane t={t} v={v} dark={0.08} on={0.6} blur>
                  <Rays x={1130} y={600} r={1200} n={20} c="#fff3b0" o={0.42} a={t * 9} />
                  <Man t={t} id="kabirwin" x={1600} y={1090} gh={560} mood={t > nm ? 'laugh' : 'worry'} lx={-0.8} ly={0.3} seed={0.2} />
                  <Man t={t} id="taraargue" x={660} y={1110} gh={680} mood={t > nm + 0.7 ? 'sly' : t > nm ? 'sour' : 'happy2'} lx={0.9} ly={t > nm ? 0.5 : 0} hop={t < tr + 0.6 ? Math.abs(sn(t, 0.8)) * 30 : 0} />
                  <Confetti t={t} a={tr} x={1120} y={420} n={50} v={900} />
                  <Trophy t={t} x={1120} y={mix(420, 930, pr(t, tr - 0.35, tr, ei))} s={1.55 * popIn(t, tr - 0.4)} sticker={pr(t, nm + 0.42, nm + 0.6, ei)} />
                  <Poof t={t} a={tr} x={1120} y={930} r={190} n={12} />
                </Lane>
              );
            },
          },
        ]}
      />
      <Key t={t} a={five} b={B + 0.1} x={560} y={250} s={150}>5 DAYS!</Key>
    </g>
  );
};
const KX = 1500,
  KY = 1000;
/** the headband of somebody who has trained; sits on Kabir while he hops */
const Band: React.FC<{x: number; y: number; t: number; hop: number; dive?: boolean; gh?: number}> = ({x, y, t, hop, dive, gh = GH}) => {
  const [a, b] = dive ? at('kabirmiss', x, y, gh, 408, 126) : at('kabirwin', x, y, gh, 388, 168);
  return (
    <g transform={`translate(${a} ${b - hop}) rotate(${dive ? -4 : 0}) scale(${gh / GH})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <path d="M-31 -10Q0 -20 31 -10V2Q0 -8 -31 2Z" fill={COR} />
      <path d={`M31 -8l${22 + sn(t, 0.5) * 5} -10l-6 12l10 8l-24 -4Z`} fill={COR} />
    </g>
  );
};

/* 19 ---- three doors, and one of them has the light on */
const S19: Scene['C'] = ({t}) => {
  const u = wd(19, 'Union'),
    st = wd(19, 'State', 2),
    B = wd(19, 'For', 3) - 0.2,
    C = wd(19, 'Try') - 0.2,
    on = wd(19, 'on', 2),
    dec = wd(19, 'decides'),
    c0 = wd(19, 'country'),
    s0 = wd(19, 'State');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s19"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(19) - 0.4, 960, 560, 1.05], [c0 - 0.4, 760, 560, 1.1], [s0 - 0.5, 780, 570, 1.14], [s0, 1180, 570, 1.16], [B + 0.3, 1200, 560, 1.2]]),
                a = popIn(t, c0 - 0.15, 0.5),
                b = popIn(t, s0 - 0.1, 0.5);
              return (
                <Country t={t} v={v}>
                  <path d="M-100 930Q500 890 1000 910T2020 930V1200H-100Z" fill="#a5cd72" stroke="#6f9a4c" strokeWidth={5} />
                  <Glow x={960} y={700} r={460 * inOut(t, L(19) - 0.2, c0)} c="#ffe08a" o={0.9} />
                  <LampPal t={t} x={960} y={1000} s={1.5 * inOut(t, L(19) - 0.2, c0)} on={1} mood="happy2" lx={sn(t, 1.1) * 0.9} hop={Math.abs(sn(t, 0.8)) * 26} arms={[0.8, 0.8]} />
                  <Glow x={600} y={640} r={560 * a} c="#cdbcff" o={0.8} />
                  <Office t={t} k={0} x={600} y={960} s={1.42 * a} mood="happy2" lx={0.4} sq={bonk(t, u)} />
                  {(['shield', 'coin', 'globe'] as const).map((k, i) => (
                    <g key={k} transform={`translate(${290 + i * 310} ${[600, 350, 600][i] + sn(t, 2, i * 0.3) * 9}) scale(${popIn(t, u - 0.05 + i * 0.13) * 0.92})`}>
                      <Item k={k} t={t} />
                    </g>
                  ))}
                  <Glow x={1370} y={640} r={520 * b} c="#b7e0ff" o={0.8} />
                  <Office t={t} k={1} x={1370} y={960} s={1.5 * b} mood="happy2" lx={-0.4} sq={bonk(t, st)} />
                  {(['police', 'truck', 'wheat'] as const).map((k, i) => (
                    <g key={k} transform={`translate(${1090 + i * 290} ${[600, 390, 600][i] + sn(t, 2, i * 0.3) * 9}) scale(${popIn(t, st - 0.05 + i * 0.13) * 0.92})`}>
                      <Item k={k} t={t} />
                    </g>
                  ))}
                </Country>
              );
            },
          },
          {
            a: B,
            k: 'slide',
            f: () => {
              const la = wd(19, 'lamp'),
                v = cam(t, [[B, 1090, 420, 1.4], [la, 1090, 420, 1.42], [C + 0.3, 960, 580, 1.05]]);
              return (
                <Lane t={t} v={v} dark={0.12} on={1} behind={<Net t={t} />}>
                  <Statue t={t} x={205} y={880} s={0.95} lx={0.9} ly={-0.3} wide />
                  <Chair t={t} id="c19" x={790} y={905} mood="happy2" lx={0.5} ly={-0.3} />
                  <Lamp t={t} on={1} mood="happy2" lx={0} bump={1} head={bonk(t, la) * 6} />
                  <Bush t={t} x={1720} y={915} s={0.9} />
                  <Bird t={t} x={LX + 60} y={LY - LH - 106} s={0.9} flip look={sn(t, 2) * 6} />
                  <Man t={t} id="taraidea" x={520} y={1000} gh={GH} mood="happy2" flip lx={-0.8} ly={-0.6} />
                  <Man t={t} id="kabirwin" x={1500} y={1000} gh={GH} mood="happy2" lx={-0.5} ly={-0.6} seed={0.2} hop={Math.abs(sn(t, 0.9)) * 16} />
                </Lane>
              );
            },
          },
          {
            a: C,
            k: 'iris',
            x: 960,
            y: 560,
            f: () => {
              const v = cam(t, [[C, 960, 620, 1.06], [wd(19, 'road'), 960, 620, 1.42], [on + 0.3, 960, 610, 1.46], [LE(19) + 1.6, 960, 580, 1.06], [LE(19) + 9, 960, 580, 1.12]]),
                lit = mix(0.86, 1, pr(t, on - 0.1, on + 0.15, eo)),
                [gx, gy] = hand('kabirwin', 1430, 1050, 430);
              return (
                <Opposite t={t} v={v} lit={lit} open>
                  <Glow x={960} y={740} r={420 * popIn(t, on - 0.05)} c="#fff0b0" o={0.9} />
                  <Man t={t} id="councillor" x={962} y={912} gh={286} mood="happy2" lx={-0.2} />
                  <Man t={t} id="gran" x={330} y={1040} gh={440} mood="happy2" lx={0.7} />
                  <Man t={t} id="taraargue" x={590} y={1050} gh={430} mood={t > on ? 'laugh' : 'happy2'} lx={0.8} ly={-0.1} hop={Math.abs(bonk(t, on)) * 50} />
                  <Man t={t} id="kabirwin" x={1430} y={1050} gh={430} mood="happy2" lx={-0.7} ly={-0.2} seed={0.2} hop={0} />
                  <Sandwich x={gx + 4} y={gy - 34} s={0.62} a={8} />
                  <Lamp t={t} x={1690} y={1064} h={740} r={76} on={1} mood="happy2" lx={-0.8} ly={0.2} bump={1} />
                </Opposite>
              );
            },
          },
        ]}
      />
      <Key t={t} a={dec - 0.3} b={c0 - 0.3} x={960} y={170} s={130}>SO WHO DECIDES?</Key>
      <Key t={t} a={u} b={s0 - 0.35} x={960} y={150} s={118} c={VIO}>THE UNION</Key>
      <Key t={t} a={st} b={B} x={960} y={150} s={118} c={BLU}>THE STATE</Key>
      <Key t={t} a={wd(19, 'door')} b={LE(19) + 1.4} x={960} y={150} s={110}>ACROSS THE ROAD</Key>
      <Recap t={t} a={LE(19) + 1.7} rows={['Union: defence, foreign affairs, currency', 'State: police, trade, agriculture', 'Both share education. In a clash, Union law wins', 'Local government: the lamp on your street']} />
    </g>
  );
};

export const C: Scene[] = [
  {C: S14, k: 'dis'},
  {C: S15, from: [BLU, 960, 540]},
  {C: S16, from: [COR, 960, 540]},
  {C: S17, k: 'cut'},
  {C: S18, k: 'zoom'},
  {C: S19, from: ['#ffe08a', 960, 540]},
];
