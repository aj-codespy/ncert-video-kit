// Lines 7 to 13: the court with its lines, the State, the shared list, and the level nobody asked yet.
import React from 'react';
import {Confetti, Cross, L, LE, Rain, Rays, Star, cl, ei, eo, mix, pr, sn, wd, type Scene} from '@kit';
import {Held, Window} from './a';
import {Face, Above, Arm, Bang, BLU, Bird, Bush, COR, Chair, Ghost, Glow, INK, Key, LX, Lamp, LampPal, Lane, Man, NAVY, Net, Paint, Poof, SKIN, Say, Shots, Stamp, Statue, Txt, VIO, World, bonk, cam, hand, inOut, lin, popIn} from './cast';
import {Book, Bulb, Country, Day, GradCap, Item, Judge, Law, List, Lunch, Office, Pizza, Pumpkin, Trophy} from './props';

/** the lines of a doubles court on the painted floor; p = how much of them is drawn; pull bends the middle line */
const Lines: React.FC<{p?: number; pull?: number; c?: string}> = ({p = 1, pull = 0, c = '#fff'}) => {
  const D = ['M330 800H1590L1800 1062H120Z', 'M292 846H1628M176 992H1744', `M960 800Q${960 + pull} 930 960 1062`, 'M700 800L628 1062M1220 800L1292 1062'];
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {D.map((d, i) => {
        const q = cl(p * 1.6 - i * 0.2);
        return q > 0 ? (
          <g key={i}>
            <path d={d} stroke="#8e7bb0" strokeWidth={16} opacity=".35" pathLength={1} strokeDasharray={`${q} 2`} transform="translate(0 4)" />
            <path d={d} stroke={c} strokeWidth={11} pathLength={1} strokeDasharray={`${q} 2`} />
          </g>
        ) : null;
      })}
    </g>
  );
};
/** the net of that court, seen from the side */
const CourtNet: React.FC<{t: number}> = ({t}) => (
  <g stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <rect x={954} y={560} width={12} height={242} fill="url(#gPost)" />
    <path d={`M962 572Q${950 + sn(t, 3) * 4} 640 936 700V${888}Q${952 + sn(t, 3) * 4} 800 962 700Z`} fill="#fff" fillOpacity=".6" />
    <g strokeWidth={2} stroke="#7b7597" fill="none">
      {[0.17, 0.34, 0.5, 0.67, 0.83].map((q) => (
        <path key={q} d={`M${mix(962, 936, q)} ${mix(572, 700, q)}V${mix(700, 888, q)}M962 ${mix(572, 700, q)}L936 ${mix(700, 888, q)}`} />
      ))}
    </g>
    <path d="M964 566L936 694V712L964 584Z" fill="#fff" />
    <rect x={928} y={684} width={16} height={380} fill="url(#gPost)" />
    <path d="M906 1066H966" strokeWidth={13} />
  </g>
);
const Orb: React.FC<{x: number; y: number; r: number; t: number}> = ({x, y, r, t}) => (
  <g>
    <Glow x={x} y={y} r={r * 2.6} c="#ffe27a" o={0.9} />
    <circle cx={x} cy={y} r={r} fill="url(#gGoldR)" stroke={INK} strokeWidth={5} />
    <path transform={`translate(${x} ${y}) scale(${r / 60}) rotate(${sn(t, 1.4) * 6})`} d="M8 -40L-22 6H-2L-10 40L24 -8H4Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/* 7 ---- power, divided by lines nobody can move alone */
const S7: Scene['C'] = ({t}) => {
  const B = wd(7, 'and') - 0.15,
    C = wd(7, 'Think') - 0.15,
    D = wd(7, 'and', 2) - 0.12,
    div = wd(7, 'divided'),
    fed = wd(7, 'federalism');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s7"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(7) - 0.4, 960, 520, 1.3], [div, 960, 560, 1.12], [B + 0.3, 960, 580, 1.04]]),
                q = pr(t, div, div + 0.45, eo),
                O: [number, number, 0 | 1 | 2, number, number][] = [[430, 930, 0, 1.1, 74], [1040, 930, 1, 1.1, 62], [1540, 930, 2, 1.05, 44]];
              return (
                <World id="court" v={v}>
                  {O.map(([x, y, k, s], i) => (
                    <g key={i} transform={`translate(${x} ${y}) scale(${popIn(t, wd(7, 'between') - 0.2 + i * 0.14, 0.45)})`}>
                      <Office t={t} k={k} x={0} y={0} s={s} mood="happy2" ly={-0.9} sq={bonk(t, wd(7, 'levels') + 0.1 + i * 0.1)} />
                    </g>
                  ))}
                  {t < div ? (
                    <Orb t={t} x={960} y={470 + sn(t, 1.6) * 14} r={150 * popIn(t, L(7) - 0.1)} />
                  ) : (
                    O.map(([x, , , s, r], i) => <Orb key={i} t={t} x={mix(960, x, q)} y={mix(470, [360, 420, 520][i], q) - Math.sin(q * Math.PI) * 110 + sn(t, 1.8, i * 0.3) * 9} r={mix(80, r * s, q)} />)
                  )}
                  {t > div && t < div + 0.3 && <Star x={960} y={470} r={240 * pr(t, div, div + 0.25, eo)} a={15} c="#fffbe0" />}
                </World>
              );
            },
          },
          {
            a: B,
            k: 'slide',
            f: () => {
              const v = cam(t, [[B, 700, 640, 1.42], [wd(7, 'draws'), 760, 700, 1.3], [fed, 960, 600, 1.05], [C + 0.3, 960, 600, 1.09]]),
                p = pr(t, wd(7, 'draws') - 0.1, wd(7, 'lines') + 0.9, (x) => x),
                bx = mix(330, 1500, pr(t, wd(7, 'draws') - 0.1, wd(7, 'lines') + 0.7));
              return (
                <World id="court" v={v}>
                  <Lines p={p} />
                  <ellipse cx={bx} cy={906} rx={170} ry={18} fill="#5a4580" opacity=".25" />
                  <Book t={t} x={bx} y={686 - Math.abs(sn(t, 0.7)) * 14} s={1.05} a={sn(t, 1.4) * 5} mood="happy2" lx={0.4} ly={0.5} />
                  {/* its big piece of chalk */}
                  <g transform={`translate(${bx + 190} ${890 + sn(t, 0.35) * 10}) rotate(24)`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                    <path d="M-60 -150Q-20 -120 0 -64" fill="none" strokeWidth={13} />
                    <rect x={-20} y={-96} width={40} height={96} rx={10} fill="#fff" />
                    <circle cx={0} cy={-84} r={21} fill="#ffa595" />
                  </g>
                  <Poof t={t} a={wd(7, 'lines')} x={bx + 160} y={900} r={70} n={8} />
                </World>
              );
            },
          },
          {
            a: C,
            k: 'slide',
            f: () => {
              const v = cam(t, [[C, 640, 640, 1.3], [wd(7, 'partners'), 640, 660, 1.42], [D + 0.4, 720, 660, 1.34]]),
                /* a rally that comes back over the net again and again; the shuttle is only talked about, so it is an outline */
                P = 0.95,
                k = (t - C) / P,
                f = k - Math.floor(k),
                who = Math.floor(k) % 2,
                sx = f < 0.5 ? mix(1500, who ? 760 : 520, f * 2) : mix(who ? 760 : 520, 1500, f * 2 - 1),
                sy = 520 - Math.sin((f < 0.5 ? f * 2 : f * 2 - 1) * Math.PI) * 130,
                near = Math.exp(-(((f - 0.5) / 0.1) ** 2));
              return (
                <World id="court" v={v}>
                  <Lines />
                  <Held id="state" x={380} y={872} gh={440} a={2 - 26 * near * (who ? 0 : 1)} c="#ffb52e" flip s={1.1} hop={who ? 0 : near * 34} />
                  <Man t={t} id="state" x={380} y={872} gh={440} flip mood="happy2" lx={-0.4} ly={-0.3} hop={who ? 0 : near * 34} />
                  <Held id="union" x={700} y={1030} gh={520} a={12 - 34 * near * who} flip s={1.25} hop={who ? near * 34 : 0} />
                  <Man t={t} id="union" x={700} y={1030} gh={520} flip mood="happy2" lx={-0.4} ly={-0.3} hop={who ? near * 34 : 0} />
                  <CourtNet t={t} />
                  <Ghost t={t} x={sx} y={sy} s={0.8} a={f < 0.5 ? 70 : -70} c={COR} />
                  {/* one team */}
                  <g transform={`translate(590 ${948}) scale(${popIn(t, wd(7, 'team') - 0.05)})`} opacity="0" />
                </World>
              );
            },
          },
          {
            a: D,
            k: 'cut',
            f: () => {
              const snap = wd(7, 'alone') - 0.1,
                p1 = pr(t, wd(7, 'neither') - 0.1, wd(7, 'can') + 0.2, eo),
                p2 = pr(t, wd(7, 'move') - 0.05, snap - 0.1, eo),
                pull = t < snap ? -190 * p1 * (1 - p2) + 210 * p2 : bonk(t, snap) * 120,
                hx = 960 + pull * 0.5,
                v = cam(t, [[D, 960, 760, 1.4], [LE(7) + 1, 960, 740, 1.5]], 0.5);
              return (
                <World id="court" v={v}>
                  <Lines pull={pull} />
                  <Book t={t} x={960} y={620} s={0.86} mood={t > snap ? 'happy2' : 'calm'} lx={cl(pull / 100, -1, 1)} ly={0.7} />
                  <Arm x={t < snap ? hx - 18 : hx - 18 - pr(t, snap, snap + 0.25, eo) * 420} y={930} a={180} s={0.95} c="#6b4fc0" grip />
                  <Arm x={t < snap ? hx + 18 : hx + 18 + pr(t, snap, snap + 0.25, eo) * 420} y={930} a={0} s={0.95} c={BLU} grip />
                  <Poof t={t} a={snap} x={960} y={930} r={100} n={9} />
                </World>
              );
            },
          },
        ]}
      />
      <Key t={t} a={wd(7, 'Power')} b={B} x={960} y={150} s={130}>POWER IS DIVIDED</Key>
      <Key t={t} a={wd(7, 'Constitution')} b={wd(7, 'That') - 0.1} x={1290} y={180} s={118}>CONSTITUTION</Key>
      <Key t={t} a={fed} b={C + 0.1} x={960} y={190} s={176}>FEDERALISM</Key>
      <Key t={t} a={wd(7, 'Two')} b={D} x={1530} y={790} s={92}>2 PARTNERS</Key>
      <Key t={t} a={wd(7, 'one')} b={D + 0.5} x={1545} y={960} s={136} c={VIO}>1 TEAM</Key>
    </g>
  );
};

/* 8 ---- meanwhile, in the dark */
const S8: Scene['C'] = ({t}) => {
  const B = wd(8, 'The') - 0.15,
    C = wd(8, 'And') - 0.2,
    give = wd(8, 'delivered'),
    hi = wd(8, 'good') - 0.1,
    tw = wd(8, 'Twice') - 0.05;
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s8"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(8) - 0.4, 900, 560, 1.05], [wd(8, 'worse'), 760, 620, 1.2], [give - 0.2, 470, 720, 1.62], [B + 0.4, 470, 700, 1.72]]),
                q = pr(t, wd(8, 'pizza') - 0.2, give, eo),
                out = pr(t, wd(8, 'to'), wd(8, 'statue') + 0.1, ei),
                [px, py] = [330 + 138 * 1.15, 990 - 240 * 1.15];
              return (
                <Lane t={t} v={v} dark={0.4} behind={<Net t={t} />}>
                  <Chair t={t} id="c8" x={835} y={905} empty />
                  <Lamp t={t} mood="sleep" head={5} bump={popIn(t, wd(8, 'things'))} clue={1} />
                  <Bird t={t} x={LX - 150} y={352} s={0.95} look={-4} />
                  <Statue t={t} x={330} y={990} s={1.15} wide={t > give} lx={t > give ? 0.9 : 0} ly={t > give ? 0.4 : 0} hold={t > give ? <Pizza t={t} y={-12} s={0.86} /> : undefined} />
                  {t > wd(8, 'pizza') - 0.3 && t < B + 0.6 && (
                    <Arm x={mix(1250, px + 92, q) + out * 800} y={py + 4 + out * 30} a={-4} s={0.8} c={COR} glove={SKIN}>
                      {t < give && <Pizza t={t} x={-114} y={-32} s={1.07} />}
                    </Arm>
                  )}
                </Lane>
              );
            },
          },
          {
            a: B,
            k: 'slide',
            f: () => {
              const v = cam(t, [[B, 1500, 640, 1.34], [C + 0.4, 1490, 640, 1.42]]),
                tip = Math.max(0, bonk(t, hi)) * 0 + pr(t, hi - 0.25, hi) * (1 - pr(t, hi + 0.55, hi + 0.8)) + pr(t, tw - 0.3, tw) * (1 - pr(t, tw + 0.6, tw + 0.9));
              return (
                <Lane t={t} v={v} dark={0.44}>
                  <Lamp t={t} mood="sleep" head={5} bump={1} clue={1} />
                  <Bird t={t} x={1348} y={352} s={1.05} flip look={sn(t, 1.9) > 0.3 ? 14 : -4} />
                  <Bush t={t} x={1700} y={1000} s={1.35} />
                  <Neighbour t={t} x={1370} y={1030} s={1.12} tip={tip} near={pr(t, tw - 0.35, tw)} />
                  <Say t={t} a={hi} b={tw - 0.25} x={1745} y={500} tx={1445} ty={610} s={42}>GOOD EVENING!</Say>
                  <Say t={t} a={tw} b={C + 0.3} x={1705} y={440} tx={1575} ty={560} s={50}>GOOD EVENING!</Say>
                </Lane>
              );
            },
          },
          {
            a: C,
            k: 'iris',
            x: 1100,
            y: 500,
            f: () => {
              const v = cam(t, [[C, 960, 560, 1.1], [LE(8) + 1, 960, 560, 1.18]]),
                tap = wd(8, 'ordered');
              return (
                <Lane t={t} v={v} dark={0.3} blur>
                  <Man t={t} id="kabirwin" x={560} y={1150} gh={760} mood={t > tap ? 'happy2' : 'sly'} lx={0.8} ly={-0.2} sh={0} hop={Math.abs(sn(t, 0.7)) * (t > tap ? 40 : 0)} />
                  <g transform={`translate(1290 560) rotate(6) scale(${1 + bonk(t, tap) * 0.05})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
                    <rect x={-250} y={-420} width={500} height={840} rx={54} fill="#33467f" />
                    <rect x={-222} y={-376} width={444} height={752} rx={30} fill="#fff8e8" />
                    <rect x={-222} y={-376} width={444} height={96} rx={30} fill="url(#gCor)" stroke="none" />
                    <Txt x={0} y={-306} s={54}>TROPHIES</Txt>
                    <g stroke="none">
                      <Rays x={0} y={-60} r={215} n={12} c="#ffe9a0" o={0.8} a={t * 20} />
                    </g>
                    <Trophy t={t} x={0} y={160} s={1.02} name="KABIR" shine={0.6} />
                    <rect x={-170} y={216 + (t > tap && t < tap + 0.2 ? 8 : 0)} width={340} height={104} rx={50} fill={t > tap ? '#5fb35a' : 'url(#gGold)'} />
                    <Txt x={0} y={286} s={56} c={t > tap ? '#fff' : NAVY}>{t > tap ? 'ORDERED' : 'ORDER'}</Txt>
                  </g>
                  <Arm x={mix(1720, 1400, pr(t, tap - 0.4, tap, eo)) + pr(t, tap + 0.15, tap + 0.6) * 420} y={862} a={14} s={1.2} c="#ffb52e" />
                  <Confetti t={t} a={tap + 0.05} x={1290} y={560} n={44} v={700} />
                </Lane>
              );
            },
          },
        ]}
      />
      <Key t={t} a={wd(8, 'worse') - 0.1} b={wd(8, 'pizza') - 0.1} x={960} y={930} s={110}>MEANWHILE...</Key>
    </g>
  );
};
/** the man next door: very polite, not very observant. x, y = feet */
const Neighbour: React.FC<{t: number; x: number; y: number; s: number; tip: number; near: number}> = ({t, x, y, s, tip, near}) => (
  <g transform={`translate(${x + near * 40} ${y}) rotate(${near * 7 + tip * 6}) scale(${s})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={96} ry={12} fill="#5a4580" opacity=".28" stroke="none" />
    <path d="M-44 -8V-150H-4L0 -60L4 -150H44V-8Z" fill="#fff3dc" />
    <path d="M-50 0Q-50 -20 -26 -20H-4V0ZM4 0V-20H26Q56 -20 56 0Z" fill="#8a5b3d" />
    <path d="M-62 -130Q-74 -250 -50 -300Q0 -326 50 -300Q74 -250 64 -130Q0 -112 -62 -130Z" fill="url(#gLeaf)" />
    <path d="M0 -312V-124" strokeWidth={3} />
    {[-270, -230, -190].map((d) => <circle key={d} cx={6} cy={d} r={4} fill="#fff" strokeWidth={2} />)}
    <path d={`M44 -280Q${mix(86, 104, tip)} ${mix(-220, -300, tip)} ${mix(74, 62, tip)} ${mix(-160, -414, tip)}`} fill="none" strokeWidth={36} />
    <path d={`M44 -280Q${mix(86, 104, tip)} ${mix(-220, -300, tip)} ${mix(74, 62, tip)} ${mix(-160, -414, tip)}`} fill="none" stroke="#7fbb63" strokeWidth={27} />
    <path d="M-46 -282Q-92 -220 -70 -160" fill="none" strokeWidth={36} />
    <path d="M-46 -282Q-92 -220 -70 -160" fill="none" stroke="#7fbb63" strokeWidth={27} />
    <circle cx={-70} cy={-152} r={16} fill="#c98c62" />
    <path d="M-18 -330V-298Q0 -286 18 -298V-330Z" fill="#c98c62" />
    <path d="M-50 -372Q-54 -426 0 -430Q54 -426 50 -372Q44 -320 0 -316Q-44 -320 -50 -372Z" fill="#c98c62" />
    <path d="M-52 -376Q-58 -410 -40 -424L-44 -376ZM52 -376Q58 -410 40 -424L44 -376Z" fill="#8f8a94" />
    <g stroke="none" transform="translate(4 -366)">
      <Face t={t} r={78} mood="happy2" lx={0.9} skin="#c98c62" ink={INK} seed={7} gap={0.3} />
    </g>
    <g fill="#fff" fillOpacity=".5" strokeWidth={4}>
      <circle cx={-18} cy={-372} r={18} />
      <circle cx={27} cy={-372} r={18} />
      <path d="M0 -374H9" />
    </g>
    <path d="M4 -346Q-10 -354 -22 -344Q-10 -336 4 -342Q18 -336 32 -344Q18 -354 4 -346Z" fill="#8f8a94" strokeWidth={3} />
    <g transform={`translate(${tip * 14} ${tip * -46}) rotate(${tip * 16} 0 -420)`}>
      <path d="M-46 -414Q-44 -474 0 -474Q44 -474 46 -414Z" fill="#d9b98a" />
      <path d="M-46 -426H46V-412H-46Z" fill={COR} strokeWidth={3} />
      <ellipse cx={0} cy={-412} rx={78} ry={10} fill="#e7cb9f" />
    </g>
    <circle cx={mix(74, 62, tip)} cy={mix(-152, -420, tip)} r={16} fill="#c98c62" />
  </g>
);

/* 9 ---- day three: the State */
const S9: Scene['C'] = ({t}) => {
  const B = wd(9, 'Has') - 0.15,
    C = wd(9, 'Is') - 0.2,
    D = wd(9, 'Here') - 0.1,
    E = wd(9, 'A', 3) - 0.2,
    list = wd(9, 'State', 2);
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s9"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(9) - 0.4, 960, 540, 1.16], [list, 960, 540, 1.06], [B, 980, 540, 1.12]]);
              return (
                <World id="statehall" v={v}>
                  <Man t={t} id="taraargue" x={230} y={1040} gh={590} mood={t > wd(9, 'police') ? 'shock' : 'happy2'} lx={0.8} ly={-0.2} />
                  <List t={t} id="b9" x={820} y={mix(560, 150, pr(t, list - 0.5, list, eo))} s={0.98 * popIn(t, list - 0.5)} c="blu" title="STATE LIST" open={pr(t, list - 0.1, list + 0.5, eo)} mood={t > wd(9, 'police') ? 'happy2' : 'calm'} lx={0.4} doors={[{k: 'police', a: wd(9, 'police')}, {k: 'truck', a: wd(9, 'trade')}, {k: 'wheat', a: wd(9, 'agriculture')}]} out={262} />
                  <Man t={t} id="state" x={1370} y={1010} gh={620} mood={t > list ? 'happy2' : 'calm'} lx={-0.7} />
                </World>
              );
            },
          },
          {
            a: B,
            k: 'iris',
            x: 800,
            y: 500,
            f: () => {
              const v = cam(t, [[B, 960, 560, 1.12], [C, 960, 570, 1.2]], 0.6),
                fl = [wd(9, 'lamp') - 0.05, wd(9, 'crime') - 0.1],
                k = fl.reduce((p, a) => p + (t > a ? Math.exp(-(t - a) * 7) : 0), 0),
                no = wd(9, 'No');
              return (
                <World id="statehall" v={v}>
                  {/* the wall where they take your picture */}
                  <rect x={420} y={130} width={1080} height={860} fill="#fff6e4" stroke={INK} strokeWidth={7} />
                  {[...Array(8)].map((_, i) => (
                    <g key={i}>
                      <path d={`M420 ${220 + i * 96}H1500`} stroke="#b9c6de" strokeWidth={i % 2 ? 5 : 9} />
                      <Txt x={474} y={208 + i * 96} s={34} c="#6c83ad">{String(8 - i)}</Txt>
                    </g>
                  ))}
                  <LampPal t={t} x={960} y={1000} s={1.72} mood={t > no ? 'happy2' : 'shock'} lx={0} ly={0.1} arms={[0.36, 0.36]} hop={Math.abs(bonk(t, no)) * 60} front={
                    <g transform="translate(0 -116)">
                      <rect x={-88} y={-38} width={176} height={84} rx={8} fill={NAVY} stroke={INK} strokeWidth={4} />
                      <Txt x={0} y={-4} s={20}>STREET LAMP</Txt>
                      <Txt x={0} y={32} s={30} c="#ffd98a">No. 47</Txt>
                      {[-88, 88].map((d) => <circle key={d} cx={d} cy={4} r={15} fill="#fff" stroke={INK} strokeWidth={4} />)}
                    </g>
                  } />
                  <rect x={-100} y={-60} width={2120} height={1200} fill="#fff" opacity={cl(k) * 0.85} />
                </World>
              );
            },
          },
          {
            a: C,
            k: 'slide',
            f: () => {
              const v = cam(t, [[C, 960, 560, 1.06], [D, 960, 580, 1.16]], 0.6),
                no = wd(9, 'no', 2);
              return (
                <World id="statehall" v={v}>
                  {/* the vegetable stall */}
                  <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
                    <path d="M330 1000V250M1590 1000V250" strokeWidth={24} />
                    <path d="M330 1000V250M1590 1000V250" stroke="#c98f5b" strokeWidth={14} />
                    {[...Array(9)].map((_, i) => (
                      <path key={i} d={`M${290 + i * 149} 150H${290 + (i + 1) * 149}V290Q${290 + (i + 0.5) * 149} 350 ${290 + i * 149} 290Z`} fill={i % 2 ? '#fff' : 'url(#gBlu)'} />
                    ))}
                  </g>
                  <Pumpkin t={t} x={600} y={800} s={1.45} mood={t > no ? 'laugh' : 'sour'} lx={0.9} seed={1} />
                  <LampPal t={t} x={960} y={900} s={1.42} mood={t > no ? 'worry' : 'sly'} lx={Math.sin(t * 2.2)} arms={[0.12, 0.12]} hat={
                    <g transform="translate(0 0)" stroke={INK} strokeWidth={4} strokeLinejoin="round">
                      {[-46, -16, 16, 46].map((g) => <path key={g} transform={`rotate(${g})`} d="M-7 6Q-26 -50 0 -92Q26 -50 7 6Z" fill="url(#gLeaf)" />)}
                    </g>
                  } />
                  <Pumpkin t={t} x={1330} y={800} s={1.55} mood={t > no ? 'laugh' : 'calm'} lx={-0.9} seed={2} />
                  <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
                    <path d="M300 780H1620L1590 1010H330Z" fill="url(#gWood)" />
                    <path d="M312 850H1608M322 926H1598" stroke="#8a5b3d" strokeWidth={5} />
                    {[...Array(12)].map((_, i) => <circle key={i} cx={370 + i * 108} cy={776} r={30} fill={i % 3 === 1 ? 'url(#gLeaf)' : 'url(#gRed)'} />)}
                  </g>
                </World>
              );
            },
          },
          {
            a: D,
            k: 'slide',
            f: () => {
              const law = wd(9, 'laws'),
                v = cam(t, [[D, 1080, 560, 1.12], [law, 1040, 600, 1.24], [E, 1040, 600, 1.28]]);
              return (
                <World id="statehall" v={v}>
                  <Man t={t} id="state" x={1360} y={1030} gh={660} mood={t > law ? 'happy2' : 'calm'} lx={-0.8} ly={0.1} />
                  {[0, 1, 2].map((i) => (
                    <Law key={i} t={t} x={mix(1500, 420 + i * 230, pr(t, D + 0.2 + i * 0.25, law + 0.1, eo))} y={1010 - i * 8} s={0.95} c="blu" mood="happy2" lx={-0.6} go={t < law + 0.1 ? 1 : 0} hop={Math.abs(bonk(t, law + 0.1 + i * 0.1)) * 50} />
                  ))}
                </World>
              );
            },
          },
          {a: E, k: 'up', f: () => <Farms t={t} a={E} />},
        ]}
      />
      <Day t={t} a={L(9) - 0.1} b={list - 0.15} x={960} y={420} n="3" s={1.5} c={BLU} />
      <Key t={t} a={wd(9, 'State')} b={list - 0.1} x={960} y={880} s={118} c={BLU}>STATE CAPITAL</Key>
      <Key t={t} a={wd(9, 'police')} b={wd(9, 'trade') - 0.04} x={1450} y={180} s={104} c={BLU}>POLICE</Key>
      <Key t={t} a={wd(9, 'trade')} b={wd(9, 'agriculture') - 0.04} x={1450} y={180} s={104} c={BLU}>TRADE</Key>
      <Key t={t} a={wd(9, 'agriculture')} b={B} x={1450} y={180} s={92} c={BLU}>AGRICULTURE</Key>
      <Stamp t={t} a={wd(9, 'No')} b={C + 0.25} x={1500} y={330} s={170}>NO</Stamp>
      <Stamp t={t} a={wd(9, 'no', 2)} b={D + 0.25} x={1560} y={440} s={170} r={8}>NO</Stamp>
      <Key t={t} a={wd(9, 'only')} b={E} x={700} y={170} s={112} c={BLU}>ONLY THE STATE</Key>
    </g>
  );
};
/** two farms that need different rules */
const Farms: React.FC<{t: number; a: number}> = ({t, a}) => {
  const p = pr(t, wd(9, 'and') - 0.05, wd(9, 'rainy') + 0.1, eo),
    X = mix(2150, 1010, p),
    dif = wd(9, 'differently');
  const crow = (x: number, y: number, wet: boolean) => (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 1.6, wet ? 0.4 : 0) * 3 + bonk(t, dif) * 6})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 0V-240" strokeWidth={22} />
      <path d="M0 0V-240" stroke="#a9743f" strokeWidth={12} />
      <path d="M-150 -230H150" strokeWidth={22} />
      <path d="M-150 -230H150" stroke="#a9743f" strokeWidth={12} />
      <path d="M-122 -262Q0 -286 122 -262L128 -198L66 -190L84 -70H-84L-66 -190L-128 -198Z" fill={wet ? '#ffd047' : '#fff'} />
      {wet ? <path d="M0 -270V-74M-20 -220h2M-20 -170h2M-20 -120h2" strokeWidth={7} /> : <path d="M-60 -200H60M-64 -160H64M-70 -120H70" stroke={COR} strokeWidth={9} />}
      {[-1, 1].map((d) => <path key={d} d={`M${d * 128} -230l${d * 34} -16m${-d * 34} 16l${d * 38} 2m${-d * 38} -2l${d * 32} 18`} stroke="#d99a2b" strokeWidth={6} />)}
      <circle cy={-334} r={66} fill="#f4dba6" />
      <g stroke="none" transform="translate(0 -330)">
        <Face t={t} r={84} mood={wet ? 'happy2' : 'sly'} lx={wet ? -0.6 : 0.6} skin="#f4dba6" ink={INK} seed={wet ? 3 : 5} gap={0.36} />
      </g>
      {wet ? (
        <path d="M-84 -340Q-80 -430 0 -432Q80 -430 84 -340L70 -300Q66 -384 0 -386Q-66 -384 -70 -300Z" fill="#ffd047" />
      ) : (
        <g>
          <path d="M-74 -372Q-82 -420 -40 -424Q-20 -450 20 -436Q74 -440 76 -396Q86 -376 72 -364Q0 -396 -74 -372Z" fill="url(#gCor)" />
          <path d="M-56 -346H-8Q-10 -314 -32 -314Q-54 -316 -56 -346ZM8 -346H56Q54 -314 32 -314Q10 -316 8 -346ZM-8 -342H8" fill="#3a3648" />
          <path d="M-44 -338l10 14M20 -338l10 14" stroke="#fff" strokeWidth={4} />
        </g>
      )}
    </g>
  );
  return (
    <g>
      <rect width={1920} height={1080} fill="url(#gHot)" />
      <circle cx={420} cy={210} r={96} fill="#fff3b0" />
      <Rays x={420} y={210} r={2100} n={16} c="#fff3b0" o={0.6} a={t * 6} />
      <path d="M-20 560Q240 440 520 520Q820 420 1100 530Q1500 450 1960 560V1100H-20Z" fill="#f3d08e" stroke="#c79a58" strokeWidth={4} />
      <path d="M-20 700Q360 590 780 690Q1200 610 1960 700V1100H-20Z" fill="#ecbf74" stroke="#c79a58" strokeWidth={4} />
      {/* dry fields: small plants, each with its own drop */}
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <path d={`M-20 ${800 + r * 104}H1960`} stroke="#3f4a66" strokeWidth={8} />
          {[...Array(12)].map((_, i) => {
            const x = 60 + i * 150 + r * 50,
              y = 800 + r * 104,
              d = ((t * 0.9 + i * 0.37 + r * 0.2) % 1) * 44;
            return (
              <g key={i}>
                <path d={`M${x} ${y + 50}q-10 -34 -34 -40M${x} ${y + 50}q10 -34 34 -40M${x} ${y + 50}V${y - 4}`} stroke="#6b8f3c" strokeWidth={9} fill="none" strokeLinecap="round" />
                <circle cx={x + 40} cy={y + 8 + d} r={6} fill="#4fb4e8" />
              </g>
            );
          })}
        </g>
      ))}
      <g transform="translate(480 1000) scale(1.35) translate(-480 -960)">{crow(480, 960, false)}</g>
      <g>
        <clipPath id="wet">
          <path d={`M${X + 90} -10H1930V1090H${X - 90}Z`} />
        </clipPath>
        <g clipPath="url(#wet)">
          <rect width={1920} height={1080} fill="url(#gRain)" />
          <path d="M900 470H1960V640H900Z" fill="url(#gSea)" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1000 + i * 190 + sn(t, 3, i * 0.2) * 16} ${520 + (i % 2) * 50}q26 -16 52 0t52 0`} fill="none" stroke="#fff" strokeWidth={6} opacity=".8" />)}
          <path d="M880 640Q1400 590 1960 640V1100H880Z" fill="#7cc27a" stroke="#4d9155" strokeWidth={4} />
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <path d={`M880 ${730 + r * 118}Q1420 ${690 + r * 118} 1960 ${730 + r * 118}V${810 + r * 118}Q1420 ${780 + r * 118} 880 ${810 + r * 118}Z`} fill="#a9def0" stroke="#4d9155" strokeWidth={6} />
              {[...Array(9)].map((_, i) => (
                <path key={i} d={`M${950 + i * 116 + r * 40} ${790 + r * 118}q-6 -40 -26 -60m26 60q0 -50 4 -74m-4 74q10 -40 28 -56`} stroke="#3f9a4c" strokeWidth={8} fill="none" strokeLinecap="round" />
              ))}
            </g>
          ))}
          {[[1180, 650, 1.9], [1810, 660, 2.3]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.2, i * 0.3) * 3 + 4})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
              <path d="M-8 0Q-14 -70 6 -138L16 -134Q0 -70 10 0Z" fill="url(#gWood)" />
              {[-160, -120, -60, -20, 20, 200].map((g) => <path key={g} transform={`translate(10 -138) rotate(${g})`} d="M0 0Q34 -34 84 -4Q58 4 50 0Q44 12 34 4Q24 12 0 0Z" fill="#5fae5c" />)}
            </g>
          ))}
          {[0, 1, 2].map((i) => <path key={i} transform={`translate(${1130 + i * 330 + sn(t, 7, i * 0.3) * 20} ${190 + (i % 2) * 40}) scale(1.7)`} d="M-80 30Q-112 6 -72 -16Q-60 -54 -12 -42Q30 -66 56 -28Q104 -24 88 20Q80 34 -80 30Z" fill="#fff" stroke="#8fa9c6" strokeWidth={3} />)}
          <g transform="translate(1480 1030) scale(1.35) translate(-1500 -1000)">{crow(1500, 1000, true)}</g>
          <Rain t={t} n={90} x0={900} x1={1960} y0={200} y1={1080} o={0.7} />
        </g>
        <path d={`M${X + 90} -10L${X - 90} 1090`} stroke="#fff" strokeWidth={18} />
      </g>
      <Key t={t} a={Math.max(a, wd(9, 'desert') - 0.1)} x={440} y={130} s={118} c="#d9702a">DESERT</Key>
      <Key t={t} a={wd(9, 'rainy')} x={1435} y={130} s={100} c={BLU}>RAINY COAST</Key>
    </g>
  );
};

/* 10 ---- "My lamp is education!" */
const S10: Scene['C'] = ({t}) => {
  const B = wd(10, 'Without') - 0.2,
    C = wd(10, 'So') - 0.2,
    D = wd(10, 'Both') - 0.2,
    E = wd(10, 'Education', 2) - 0.12,
    idea = wd(10, 'idea'),
    edu = wd(10, 'education'),
    jump = wd(10, 'jump');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s10"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(10) - 0.4, 900, 560, 1.1], [idea, 860, 520, 1.3], [B + 0.4, 860, 510, 1.36]]),
                on = popIn(t, idea - 0.1, 0.25);
              return (
                <World id="statehall" v={v}>
                  <Rays x={800} y={330} r={900} n={18} c="#fff3b0" o={0.55 * on} a={t * 12} />
                  <Man t={t} id="state" x={1370} y={1010} gh={600} mood={t > idea ? 'worry' : 'calm'} lx={-0.8} />
                  <Man t={t} id="taraidea" x={890} y={1060} gh={680} mood={t > idea ? 'happy2' : 'sly'} lx={-0.2} ly={-0.8} hop={Math.abs(bonk(t, idea)) * 60} />
                  <g transform={`translate(650 400) scale(${popIn(t, wd(10, 'brilliant') - 0.2)})`}>
                    <Bulb x={0} y={0} s={1.6} on={on} a={sn(t, 1.4) * 6} />
                  </g>
                </World>
              );
            },
          },
          {
            a: B,
            k: 'iris',
            x: 700,
            y: 400,
            f: () => {
              const v = cam(t, [[B, 1080, 540, 1.1], [B + 1, 1080, 540, 1.1], [C + 0.4, 1000, 700, 1.4]]);
              return (
                <Lane t={t} v={v} dark={0.5}>
                  <Lamp t={t} mood="sleep" head={5} bump={1} clue={1} />
                  <Man t={t} id="tararead" x={910} y={1010} gh={GH10} mood="worry" lx={sn(t, 1.4) * 0.6} ly={0.8} />
                  <Paper x={910} y={1010} gh={GH10} />
                  {[0, 1, 2].map((i) => <Txt key={i} x={820 - i * 46} y={600 - i * 34 - ((t * 24) % 20)} s={60 + i * 12} c="#fff">?</Txt>)}
                </Lane>
              );
            },
          },
          {
            a: C,
            k: 'slide',
            f: () => {
              const v = cam(t, [[C, 960, 560, 1.1], [edu, 960, 560, 1.18], [D + 0.3, 960, 560, 1.22]]);
              return (
                <World id="statehall" v={v}>
                  <g transform="translate(1210 520)" stroke={INK} strokeWidth={7} strokeLinejoin="round">
                    <path d="M-280 200L-330 480M280 200L330 480" strokeWidth={20} />
                    <path d="M-280 200L-330 480M280 200L330 480" stroke="#c98f5b" strokeWidth={11} />
                    <rect x={-360} y={-250} width={720} height={470} rx={14} fill="url(#gWood)" />
                    <rect x={-332} y={-222} width={664} height={414} rx={8} fill="#4f9a7e" />
                    <Txt x={0} y={-104} s={74}>LAMP = LIGHT</Txt>
                    <Txt x={0} y={4} s={74} c="#ffe9a0">LIGHT = STUDY</Txt>
                    {t > edu - 0.1 && <Txt x={0} y={122} s={54} c="#ffc4b8">SO LAMP = SCHOOL</Txt>}
                  </g>
                  <LampPal t={t} x={620} y={1010} s={1.75} mood={t > edu ? 'happy2' : 'sly'} lx={0.7} arms={[0.1, 0.72]} hop={Math.abs(bonk(t, edu)) * 70} hat={<g transform="translate(0 6) scale(1.2)"><GradCap t={t} /></g>} />
                  <Confetti t={t} a={edu} x={640} y={420} n={40} v={640} />
                </World>
              );
            },
          },
          {
            a: D,
            k: 'cut',
            f: () => {
              const v = cam(t, [[D, 960, 560, 1.16], [jump, 960, 560, 1.06], [E, 960, 570, 1.12]]),
                j = t < jump - 0.2 ? 0 : Math.sin(cl((t - jump + 0.2) / 0.75) * Math.PI),
                up = pr(t, jump - 0.22, jump, eo);
              return (
                <World id="unionhall" v={v}>
                  <Above y={758} id="d10">
                    <Man t={t} id="state" x={1230} y={1420 - up * 420} gh={610} mood="shock" lx={-0.9} sh={0} hop={j * 90} />
                    <Man t={t} id="union" x={720} y={1430 - up * 420} gh={630} flip mood="shock" lx={-0.9} sh={0} hop={j * 110} />
                  </Above>
                  <Poof t={t} a={jump - 0.15} x={720} y={740} r={130} n={9} />
                  <Poof t={t} a={jump - 0.08} x={1230} y={740} r={130} n={9} />
                </World>
              );
            },
          },
          {
            a: E,
            k: 'slide',
            f: () => {
              const v = cam(t, [[E, 960, 540, 1.2], [wd(10, 'Concurrent'), 960, 560, 1.05], [LE(10) + 1, 960, 560, 1.1]]),
                cc = wd(10, 'Concurrent');
              return (
                <World id="court" v={v}>
                  <Lines />
                  <Man t={t} id="union" x={560} y={1010} gh={600} flip mood="happy2" lx={-0.8} hop={Math.abs(bonk(t, cc)) * 30} />
                  <Man t={t} id="state" x={1400} y={1010} gh={580} mood="happy2" lx={-0.8} hop={Math.abs(bonk(t, cc)) * 30} />
                  <List t={t} id="cc" x={968} y={mix(700, 300, pr(t, E, cc, eo))} s={0.98} c="both" title="CONCURRENT LIST" open={pr(t, E + 0.1, cc, eo)} mood="happy2" lx={Math.sin(t * 2.4)} doors={[{k: 'school', a: E + 0.45}, {k: 'tree', a: wd(10, 'list', 2)}]} out={236} />
                </World>
              );
            },
          },
        ]}
      />
      <Key t={t} a={edu} b={D} x={960} y={955} s={130}>EDUCATION!</Key>
      <Key t={t} a={wd(10, 'Concurrent')} x={960} y={118} s={118} c="#4b52b8">CONCURRENT LIST</Key>
    </g>
  );
};
const GH10 = 430;

/* 11 ---- when two laws bump into each other */
const S11: Scene['C'] = ({t}) => {
  const clash = wd(11, 'clash'),
    win = wd(11, 'wins'),
    B = wd(11, 'If', 2) - 0.2,
    C = wd(11, 'the', 3) - 0.2,
    D = wd(11, 'Grandmother') - 0.2,
    shot = wd(11, 'shot'),
    dec = wd(11, 'decide');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s11"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(11) - 0.4, 960, 640, 1.2], [clash, 960, 640, 1.3], [win, 900, 640, 1.34], [B + 0.3, 880, 620, 1.4]]),
                p = pr(t, wd(11, 'two') - 0.1, clash, ei),
                bump = Math.max(0, bonk(t, clash)),
                fall = pr(t, wd(11, 'Union') - 0.05, wd(11, 'law') + 0.1, ei),
                a = popIn(t, L(11) - 0.3),
                b = popIn(t, L(11) - 0.15);
              return (
                <World id="court" v={v}>
                  <Lines />
                  <g transform={`translate(0 0)`}>
                    <Law t={t} x={mix(1470, 1072, p) + bump * 60 + pr(t, clash, clash + 0.6, eo) * 60} y={990} s={1.35 * b} c="blu" name="STATE" mood={t < clash - 0.2 ? 'happy2' : t > win ? 'worry' : 'shock'} lx={-0.7} go={t < clash && p > 0 ? 1 : 0} a={fall * 13} sq={bonk(t, clash)} />
                    <Law t={t} x={mix(450, 848, p) - bump * 60} y={990} s={mix(1.35, 1.62, pr(t, win - 0.15, win + 0.15)) * a} c="vio" name="UNION" mood={t < clash - 0.2 ? 'happy2' : t > win ? 'happy2' : 'shock'} lx={0.7} go={t < clash && p > 0 ? 1 : 0} sq={bonk(t, clash)} hop={Math.abs(bonk(t, win)) * 60} />
                  </g>
                  <Bang t={t} a={clash} x={960} y={760} r={210} />
                  <Poof t={t} a={clash} x={960} y={780} r={170} n={12} />
                  {t > win - 0.05 && (
                    <g transform={`translate(${848} ${505}) scale(${popIn(t, win - 0.05)}) rotate(${sn(t, 2) * 5})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
                      <path d="M-30 40L-46 130L-14 108L4 132L10 40ZM10 40L20 130L40 106L62 120L40 36Z" fill="url(#gCor)" />
                      <circle r={62} fill="url(#gGoldR)" />
                      <Txt x={0} y={28} s={78} c={VIO}>1</Txt>
                    </g>
                  )}
                </World>
              );
            },
          },
          {
            a: B,
            k: 'slide',
            f: () => {
              const v = cam(t, [[B, 720, 640, 1.24], [shot, 720, 640, 1.42], [C + 0.3, 740, 620, 1.5]]),
                p = pr(t, B, shot, lin),
                k = bonk(t, shot);
              return (
                <World id="court" v={v}>
                  <Lines />
                  <Held id="union" x={mix(380, 500, p) - Math.max(0, k) * 40} y={1000} gh={540} a={34 * p + sn(t, 0.5) * 5} flip s={1.3} hop={Math.sin(p * Math.PI) * 30} />
                  <Man t={t} id="union" x={mix(380, 500, p) - Math.max(0, k) * 40} y={1000} gh={540} flip mood={t > shot ? 'sour' : 'happy2'} lx={-0.9} ly={-0.4} hop={Math.sin(p * Math.PI) * 30} />
                  <Held id="state" x={mix(1120, 990, p) + Math.max(0, k) * 40} y={960} gh={500} a={-40 * p + sn(t, 0.45) * 5} c="#ffb52e" s={1.2} hop={Math.sin(p * Math.PI) * 30} />
                  <Man t={t} id="state" x={mix(1120, 990, p) + Math.max(0, k) * 40} y={960} gh={500} mood={t > shot ? 'sour' : 'happy2'} lx={-0.9} ly={-0.4} hop={Math.sin(p * Math.PI) * 30} />
                  <Ghost t={t} x={750} y={mix(210, 520, p) + (t > shot ? -60 * pr(t, shot, shot + 0.4, eo) : 0)} s={1} a={t > shot ? (t - shot) * 200 : sn(t, 0.8) * 14} c={COR} />
                  <Bang t={t} a={shot} x={750} y={540} r={120} />
                  <Say t={t} a={wd(11, 'argue')} b={C} x={335} y={332} tx={425} ty={440} s={52} c={VIO}>MINE!</Say>
                  <Say t={t} a={wd(11, 'over')} b={C} x={1190} y={345} tx={1070} ty={500} s={52} c={BLU}>MINE!</Say>
                </World>
              );
            },
          },
          {
            a: C,
            k: 'up',
            f: () => {
              const kind = wd(11, 'The', 4),
                v = cam(t, [[C, 960, 620, 1.34], [kind, 960, 600, 1.3], [wd(11, 'judges') + 0.2, 960, 520, 1.5], [D + 0.3, 960, 520, 1.54]], 0.7);
              return (
                <World id="court" v={v}>
                  <Lines />
                  <Judge t={t} x={960} y={960} s={1.2} hit={t > dec - 0.6 ? dec : wd(11, 'courts') + 0.02} mood={t > kind ? 'sly' : 'calm'} lx={t > kind ? 0 : -0.5} ly={0.2} />
                  <Poof t={t} a={dec} x={1080} y={800} r={90} n={8} />
                </World>
              );
            },
          },
          {
            a: D,
            k: 'slide',
            f: () => {
              const ok = wd(11, 'approves'),
                v = cam(t, [[D, 960, 540, 1.06], [ok, 900, 520, 1.2], [LE(11) + 1, 900, 520, 1.26]]),
                nod = Math.max(0, bonk(t, ok));
              return (
                <World id="court" v={v}>
                  <Lines />
                  <Chair t={t} id="c11" x={610} y={1010} s={1.55} mood="happy2" lx={0.8} ly={0.2} a={nod * 7} whistle={inOut(t, ok + 0.1, LE(11) + 1.2)} />
                  <Judge t={t} x={1270} y={1000} s={1.02} mood="happy2" lx={-0.9} nod={Math.max(0, bonk(t, ok + 0.25)) * 1.2} />
                </World>
              );
            },
          },
        ]}
      />
      <Key t={t} a={wd(11, 'both')} b={wd(11, 'If')} x={960} y={150} s={112} c="#4b52b8">BOTH MAKE LAWS</Key>
      <Key t={t} a={wd(11, 'Union') - 0.05} b={B} x={960} y={150} s={116} c={VIO}>UNION LAW WINS</Key>
      <Key t={t} a={wd(11, 'courts')} b={D} x={960} y={130} s={118}>COURTS DECIDE</Key>
    </g>
  );
};

/* 12 ---- one sandwich, one level */
const S12: Scene['C'] = ({t}) => {
  const B = wd(12, 'One') - 0.2,
    C = wd(12, 'and') + 0.2,
    D = wd(12, 'And', 2) - 0.2,
    E = wd(12, 'The') - 0.2,
    cap = wd(12, 'but') - 0.1,
    lv = wd(12, 'level');
  return (
    <g>
      <Paint />
      <Shots
        t={t}
        id="s12"
        list={[
          {
            a: 0,
            f: () => {
              const v = cam(t, [[L(12) - 0.4, 960, 560, 1.1], [cap, 960, 560, 1.18], [B + 0.3, 960, 600, 1.3]]),
                q = pr(t, cap, cap + 0.7, eo),
                q2 = pr(t, cap + 0.75, cap + 1.35, ei),
                plain = wd(12, 'lamp', 2) - 0.1;
              return (
                <World id="statehall" v={v}>
                  <Man t={t} id="taraargue" x={330} y={1050} gh={620} mood={t > cap ? 'worry' : 'happy2'} lx={0.9} />
                  <LampPal t={t} x={960} y={1000} s={1.75} mood={t > plain ? 'sleep' : t > cap ? 'worry' : 'happy2'} ly={-0.6} arms={[t > cap ? 0.05 : 0.7, t > cap ? 0.05 : 0.7]} hat={q <= 0 ? <g transform="translate(0 6) scale(1.2)"><GradCap t={t} /></g> : undefined} />
                  {q > 0 && (
                    <g transform={`translate(${960 + q * 420 + q2 * 900} ${430 - Math.sin(q * 2.2) * 280 - q2 * 500}) rotate(${q * 60}) scale(2.1)`}>
                      <GradCap t={t} />
                      <Arm x={36} y={6} a={-24} s={0.42} c="#b99be0" glove="#cf916b" grip l={1800} />
                    </g>
                  )}
                  <Man t={t} id="state" x={1500} y={1030} gh={600} mood="sly" lx={-0.9} />
                </World>
              );
            },
          },
          {
            a: B,
            k: 'slide',
            f: () => {
              const j = Math.abs(sn(t, 0.42)) * 3,
                v = cam(t, [[B, 960, 560, 1.12], [C, 950, 610, 1.6]]);
              return (
                <World id="train" v={v} pin={<Window t={t} />}>
                  <Above y={742} id="tr12">
                    <Man t={t} id="taraargue" x={590} y={1010 + j} gh={600} mood="worry" lx={0.9} ly={0.7} sh={0} />
                    <Man t={t} id="gran" x={1340} y={1020 - j} gh={620} mood="sly" lx={-0.9} ly={0.6} sh={0} seed={0.9} />
                  </Above>
                  <Lunch t={t} x={955} y={748} s={0.82} n={1} a={B - 1} face />
                </World>
              );
            },
          },
          {
            a: C,
            k: 'slide',
            f: () => {
              const v = cam(t, [[C, 960, 560, 1.04], [lv, 1040, 600, 1.12], [D + 0.3, 1200, 640, 1.34]]);
              return (
                <Country t={t} v={v}>
                  <rect x={-100} y={-60} width={2120} height={1200} fill="#fff8e0" opacity=".4" />
                  <path d="M-100 900Q500 860 1000 890T2020 900V1200H-100Z" fill="#a5cd72" stroke="#6f9a4c" strokeWidth={5} />
                  <g style={{filter: 'saturate(.3) brightness(1.06)'}}>
                    <Office t={t} k={0} x={400} y={930} s={1.05} mood="calm" lx={0.9} />
                    <Office t={t} k={1} x={960} y={930} s={1.05} mood="calm" lx={0.9} />
                  </g>
                  <Cross t={t} a={C + 0.15} x={400} y={700} s={110} />
                  <Cross t={t} a={C + 0.3} x={960} y={720} s={110} />
                  <Glow x={1440} y={740} r={420 * popIn(t, lv - 0.1)} c="#ffe08a" o={0.95} />
                  <Office t={t} k={2} x={1440} y={930} s={1.05} mood={t > lv + 0.5 ? 'happy2' : 'shock'} lx={t > lv ? Math.sin((t - lv) * 6) : 0} ly={0} sq={bonk(t, lv)} />
                </Country>
              );
            },
          },
          {
            a: D,
            k: 'iris',
            x: 1300,
            y: 640,
            f: () => {
              const v = cam(t, [[D, 1130, 480, 1.36], [E + 0.3, 1130, 420, 1.5]]);
              return (
                <Lane t={t} v={v} dark={0.52}>
                  <Lamp t={t} mood="sour" lx={sn(t, 2.2) * 0.9} ly={0.5} head={5} bump={1} clue={1} />
                  <Bird t={t} x={1372} y={352} s={1.05} flip look={12} />
                </Lane>
              );
            },
          },
          {
            a: E,
            k: 'cut',
            f: () => {
              const h1 = wd(12, 'into'),
                h2 = wd(12, 'on') + 0.05,
                v0 = cam(t, [[E, 1100, 700, 1.2], [h1, 1130, 700, 1.34], [LE(12) + 1, 1130, 700, 1.38]]),
                k = (t > h1 ? Math.exp(-(t - h1) * 7) : 0) + (t > h2 ? Math.exp(-(t - h2) * 7) : 0),
                v = {...v0, cx: v0.cx + Math.sin(t * 90) * k * 9},
                x1 = t < h1 ? mix(1560, 1262, pr(t, E, h1, lin)) : 1262 + eo(cl((t - h1) / 0.5)) * 70,
                x2 = t < h2 ? mix(560, 1010, pr(t, E, h2, lin)) : 1010 - eo(cl((t - h2) / 0.5)) * 70;
              return (
                <Lane t={t} v={v} dark={0.5}>
                  <Lamp t={t} mood={k > 0.2 ? 'shock' : 'sour'} head={5 + bonk(t, h1) * 10 - bonk(t, h2) * 10} lean={bonk(t, h1) * -2.4 + bonk(t, h2) * 2.4} bump={1} clue={1} />
                  <Man t={t} id="kabirwin" x={x1} y={1000} gh={GH10} mood={t > h1 ? 'shock' : 'worry'} lx={-0.9} a={t < h1 ? sn(t, 0.5) * 4 : bonk(t, h1) * 10 + 6} hop={t < h1 ? Math.abs(sn(t, 0.5)) * 12 : 0} />
                  <Neighbour t={t} x={x2} y={1010} s={0.94} tip={0} near={t < h2 ? 0.4 : -1.2} />
                  {[[h1, 1185, 640], [h2, 1075, 640]].map(([a, x, y], i) => <Bang key={i} t={t} a={a} x={x} y={y} r={105} />)}
                  {t > h1 && [0, 1, 2].map((i) => <Star key={i} x={x1 + Math.cos(t * 4 + i * 2.1) * 80} y={520 + Math.sin(t * 4 + i * 2.1) * 20} r={17} c="#ffd84a" />)}
                </Lane>
              );
            },
          },
        ]}
      />
      <Key t={t} a={wd(12, 'Nice')} b={cap} x={960} y={140} s={130}>NICE TRY</Key>
      <Key t={t} a={wd(12, 'sandwich')} b={C} x={960} y={945} s={112}>1 SANDWICH LEFT</Key>
      <Key t={t} a={lv - 0.1} b={D + 0.1} x={960} y={150} s={118}>1 LEVEL LEFT</Key>
      <Key t={t} a={wd(12, 'who')} b={E} x={960} y={945} s={112}>WHO KNOWS BEST?</Key>
    </g>
  );
};

/* 13 ---- the third level, from a village to a city */
const Mayor: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-120 0Q-124 -110 -52 -132H52Q124 -110 120 0Z" fill="url(#gCor)" />
    <path d="M-30 -134L0 -60L30 -134Z" fill="#fff" />
    <path d="M-66 -128Q-50 -30 0 -22Q50 -30 66 -128" fill="none" strokeWidth={21} />
    <path d="M-66 -128Q-50 -30 0 -22Q50 -30 66 -128" fill="none" stroke="#ffd047" strokeWidth={12} strokeDasharray="15 6" />
    <circle cy={-14} r={26} fill="url(#gGoldR)" />
    <path d="M-22 -160V-126Q0 -112 22 -126V-160Z" fill="#b97a50" />
    <path d="M-88 -196Q-104 -322 0 -326Q104 -322 88 -196Q92 -150 60 -150H-60Q-92 -150 -88 -196Z" fill="#33283a" />
    <ellipse cy={-210} rx={62} ry={70} fill="#b97a50" />
    <path d="M-64 -214Q-60 -286 6 -286Q-4 -250 -64 -214ZM6 -286Q62 -284 64 -214Q30 -236 6 -286Z" fill="#33283a" />
    <g stroke="none" transform="translate(0 -204)">
      <Face t={t} r={92} mood="happy2" skin="#b97a50" ink={INK} seed={8} gap={0.32} />
    </g>
    <circle cx={-64} cy={-184} r={7} fill="#ffd047" strokeWidth={3} />
    <circle cx={64} cy={-184} r={7} fill="#ffd047" strokeWidth={3} />
  </g>
);
const S13: Scene['C'] = ({t}) => {
  const vi = wd(13, 'village'),
    to = wd(13, 'town'),
    ci = wd(13, 'city'),
    loc = wd(13, 'local'),
    may = wd(13, 'mayor'),
    v = cam(t, [[L(13) - 0.4, 960, 560, 1.04], [vi - 0.45, 940, 560, 1.08], [vi + 0.15, 330, 600, 1.62], [to - 0.35, 360, 600, 1.7], [to + 0.35, 1000, 560, 1.55], [ci - 0.5, 1040, 560, 1.62], [ci + 0.25, 1560, 440, 1.5], [LE(13) + 1, 1580, 440, 1.58]], 0.7);
  const drop = (a: number, x: number, y: number, s: number, seed: number) => {
    const p = pr(t, a, a + 0.32, ei);
    return t > a ? (
      <g>
        <Office t={t} k={2} x={x} y={mix(y - 700, y, p)} s={s} mood="happy2" lx={sn(t, 3, seed) * 0.6} ly={0.2} sq={bonk(t, a + 0.32)} />
        <Poof t={t} a={a + 0.3} x={x} y={y} r={130 * s} n={10} />
      </g>
    ) : null;
  };
  return (
    <g>
      <Paint />
      <Country t={t} v={v}>
        {t < vi - 0.1 && (
          <g transform={`translate(960 ${900}) scale(${popIn(t, L(13) - 0.05, 0.5) * (1 - pr(t, vi - 0.5, vi - 0.12, ei))})`}>
            <Glow x={0} y={-220} r={520} c="#ffe08a" o={0.95} />
            <Office t={t} k={2} x={0} y={0} s={1.9} mood="happy2" lx={0} sq={bonk(t, loc)} />
          </g>
        )}
        {/* the village meets under its tree */}
        {drop(vi - 0.05, 590, 700, 0.8, 0.1)}
        {t > vi && [0, 1, 2, 3, 4, 5, 6].map((i) => <Villager key={i} t={t} x={128 + i * 32 + (i % 2) * 5} y={634 + (i % 3) * 16} s={0.62 * popIn(t, vi + 0.25 + i * 0.07)} i={i} />)}
        {drop(to, 1000, 745, 1.02, 0.4)}
        {drop(ci, 1500, 610, 1.5, 0.7)}
        {t > may - 0.35 && <Mayor t={t} x={1800} y={740 - popIn(t, may - 0.3) * 100} s={0.95 * popIn(t, may - 0.3)} />}
      </Country>
      <Key t={t} a={loc - 0.05} b={vi - 0.35} x={960} y={150} s={124}>LOCAL GOVERNMENT</Key>
      <Key t={t} a={wd(13, 'gram')} b={to - 0.35} x={960} y={945} s={124}>GRAM PANCHAYAT</Key>
      <Key t={t} a={wd(13, 'municipality')} b={ci - 0.4} x={960} y={150} s={128}>MUNICIPALITY</Key>
      <Key t={t} a={wd(13, 'municipal')} x={960} y={945} s={108}>MUNICIPAL CORPORATION</Key>
      <Key t={t} a={may} x={1650} y={225} s={104}>MAYOR</Key>
    </g>
  );
};
/** somebody small, sitting at the meeting */
export const Villager: React.FC<{t: number; x: number; y: number; s: number; i: number}> = ({t, x, y, s, i}) => (
  <g transform={`translate(${x} ${y + Math.min(0, sn(t, 1.3, i * 0.23)) * 3}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={2} rx={40} ry={8} fill="#5a4580" opacity=".22" stroke="none" />
    <path d="M-36 0Q-34 -52 0 -54Q34 -52 36 0Z" fill={[COR, '#fff3dc', '#f5b53c', VIO, '#6fae58', BLU, '#ff9fb4'][i % 7]} />
    <circle cy={-70} r={23} fill={['#b97a50', '#c98c62', '#dc9a68'][i % 3]} />
    <path d={i % 2 ? 'M-26 -66Q-32 -104 0 -104Q32 -104 26 -66Q18 -88 0 -88Q-18 -88 -26 -66Z' : 'M-24 -76Q-22 -100 0 -100Q22 -100 24 -76Q0 -90 -24 -76Z'} fill={i % 4 === 1 ? COR : i % 4 === 3 ? '#f5b53c' : '#33283a'} strokeWidth={4} />
    <circle cx={-8} cy={-68} r={3} fill={INK} stroke="none" />
    <circle cx={8} cy={-68} r={3} fill={INK} stroke="none" />
  </g>
);

export const B: Scene[] = [
  {C: S7, from: ['#ffd98a', 960, 540]},
  {C: S8, from: ['#8e7bd8', 960, 540]},
  {C: S9, from: [BLU, 960, 540]},
  {C: S10, from: ['#ffe08a', 960, 540]},
  {C: S11, k: 'zoom'},
  {C: S12, k: 'dis'},
  {C: S13, from: [COR, 1440, 640]},
];

/** the sheet or book in the hands of the reading Tara */
export const Paper: React.FC<{x: number; y: number; gh: number; note?: boolean}> = ({x, y, gh, note}) => {
  const [hx, hy] = hand('tararead', x, y, gh),
    k = gh / 430;
  return (
    <g transform={`translate(${hx - 6 * k} ${hy - 26 * k}) rotate(-14) scale(${k})`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round">
      {note ? (
        <g>
          <path d="M-40 -46H44V30H-40Z" fill="#fff" />
          <path d="M-28 -30H30M-28 -14H30M-28 2H12" stroke="#8e98c9" strokeWidth={5} />
        </g>
      ) : (
        <g>
          <path d="M-58 -34Q-28 -48 0 -32Q28 -48 58 -34V26Q28 12 0 28Q-28 12 -58 26Z" fill="url(#gCor)" />
          <path d="M-52 -38Q-26 -50 0 -36Q26 -50 52 -38V18Q26 6 0 22Q-26 6 -52 18Z" fill="#fff" />
          <path d="M0 -36V22M-42 -24q18 -8 32 0M-42 -10q18 -8 32 0M12 -24q14 -8 30 0M12 -10q14 -8 30 0" fill="none" strokeWidth={2.4} />
        </g>
      )}
    </g>
  );
};
