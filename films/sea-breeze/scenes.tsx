// "Who Turns the Beach Wind Around?"  One scene per line of script.txt.
// In every place the land is on the left and the sea on the right. The wind of a moment is one number, w: +1 out to sea, -1 home to the land.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Lit, Motes, Pic, Place, Point, Poof, Pop, Recap, Sparks, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {BigArrow, Blanket, Boat, Cloudlet, Crab, Curtains, Deckchair, Fish, Girl, GrainFace, Gust, Hat, Jetty, Land, LP, Lunch, MoonFace, NAVY, Paint, Pan, Puff, Sea, SeaBoss, Shade, Sun, Sway, Thermo, Water, Wave, Wheel, loopAt, loopHeat, popIn} from './cast';

type T = {t: number};
const lin = (x: number) => x;
const CORAL = '#ff6a4d',
  BLUE = '#2f86d6',
  WHITE = '#ffffff';
/** big words in a strong colour with a white edge */
const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = (p) => <Pop edge={WHITE} c={CORAL} {...p} />;
/** a painted place with its palms, water and windows all moving in the wind w */
const Set: React.FC<{t: number; id: 'noon' | 'dawn' | 'evening' | 'opensea' | 'slice'; v: View; w?: number; children?: any}> = ({t, id, v, w = 0, children}) => (
  <Place id={id} v={v} d={1}>
    {id !== 'opensea' && <Sway t={t} id={id} wind={w} />}
    {id !== 'slice' && <Water t={t} id={id} />}
    {id !== 'opensea' && id !== 'slice' && <Curtains t={t} wind={w} />}
    {children}
  </Place>
);
/** a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={40 * (1 - p) + 8} />}
    </g>
  );
/** pictures side by side or on top of each other: the camera swings from the first to the second */
const Swing: React.FC<{p: number; dx?: number; dy?: number; a: any; b: any}> = ({p, dx = 0, dy = 0, a, b}) => (
  <g>
    {p < 1 && <g transform={`translate(${-dx * p * 1920} ${-dy * p * 1080})`}>{a}</g>}
    {p > 0 && (
      <g>
        <clipPath id={`swc${dx}${dy}`}>
          <rect x={dx * (1 - p) * 1920} y={dy * (1 - p) * 1080} width={1920} height={1080} />
        </clipPath>
        <g clipPath={`url(#swc${dx}${dy})`}>
          <g transform={`translate(${dx * (1 - p) * 1920} ${dy * (1 - p) * 1080})`}>{b}</g>
        </g>
      </g>
    )}
  </g>
);
const hop = (t: number, a: number, d: number, h: number) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI) * h);
/** drops thrown up by a splash */
const Splash: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 1}) => {
  const p = (t - a) / 0.9;
  if (p < 0 || p > 1) return null;
  return (
    <g>
      {[...Array(18)].map((_, i) => {
        const g = -Math.PI * (0.12 + 0.76 * rnd(i)),
          v = (190 + 260 * rnd(i * 3)) * s;
        return <circle key={i} cx={x + Math.cos(g) * v * p} cy={y + Math.sin(g) * v * p * 1.3 + 420 * s * p * p} r={(17 - 12 * p) * (0.5 + rnd(i * 7)) * s} fill="#fff" stroke="#6fd0e2" strokeWidth={3} />;
      })}
      <ellipse cx={x} cy={y} rx={190 * s * eo(p)} ry={30 * s * eo(p)} fill="none" stroke="#fff" strokeWidth={9 * (1 - p)} />
    </g>
  );
};
/** heat, as little lights that sink slowly down the sunbeams of the sea */
const Warmth: React.FC<{t: number; n?: number; o?: number}> = ({t, n = 16, o = 1}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.045 + rnd(i * 3)) % 1,
        x = 330 + rnd(i * 7) * 1250 + q * (rnd(i) - 0.5) * 160,
        clear = cl((Math.hypot(x - 960, 60 + q * 800 - 450) - 150) / 90); // never on the face of the Sea
      return (
        <g key={i} opacity={Math.sin(Math.PI * q) ** 0.5 * clear}>
          <Glow x={x} y={60 + q * 800} r={74 + sn(t, 2, rnd(i)) * 8} c="#ffb27a" o={0.95} />
          <circle cx={x} cy={60 + q * 800} r={17} fill="#ffd2a0" stroke="#ff8f5c" strokeWidth={4} />
        </g>
      );
    })}
  </g>
);

/* 0  This boat has no engine, and its captain hates rowing ... So who turned the wind around? */
const DawnJetty: React.FC<{t: number; v: View; w: number; bx: number; boat?: any; children?: any}> = ({t, v, w, bx, boat, children}) => (
  <Set t={t} id="dawn" v={v} w={w}>
    <Boat t={t} x={bx} y={990} s={0.95} wind={w} {...boat} />
    <Wave t={t} y={1022} a={9} c="#a9dfdc" c2="#6fbfc8" o={0.9} v={50 + w * 60} />
    <Jetty x={-120} y={884} w={800} />
    {children}
  </Set>
);
const S0: React.FC<T> = ({t}) => {
  const eng = wd(0, 'engine'),
    cap = wd(0, 'captain') - 0.2,
    hate = wd(0, 'hates'),
    before = wd(0, 'Before'),
    push = wd(0, 'wind') - 0.05,
    now = wd(0, 'Now') - 0.06,
    who = wd(0, 'So') - 0.12,
    turned = wd(0, 'turned');
  if (t < now) {
    const w = kf(t, [[before - 0.2, 0.06], [before + 0.5, 0.3], [push, 0.45], [push + 0.35, 1.12], [push + 0.7, 1]]),
      leap = pr(t, before + 0.15, before + 0.85, lin),
      aboard = t > before + 0.85,
      gone = Math.max(0, t - push - 0.15),
      bx = 1010 + 250 * gone ** 1.7,
      jx = mix(470, bx - 66, leap),
      jy = mix(872, 1004, leap) - Math.sin(leap * Math.PI) * 180;
    const v = knock(fly(t, [[0, 850, 690, 1.28], [1.1, 870, 700, 1.34], [eng, 880, 730, 1.43], [cap, 760, 700, 1.42], [cap + 0.6, 610, 670, 1.38], [hate + 0.9, 640, 660, 1.35], [before + 0.2, 830, 600, 1.16], [push, 900, 620, 1.18], [push + 1.2, 1120, 660, 1.24], [now, 1300, 660, 1.3]]), t, before + 0.85, 9);
    return (
      <g>
        <Paint />
        <DawnJetty t={t} v={v} w={w} bx={bx} boat={{go: cl(gone * 1.2), tilt: aboard ? 5 * Math.exp(-(t - before - 0.85) * 3) * Math.sin((t - before - 0.85) * 9) : 0, girl: aboard ? {mood: t > push ? 'laugh' : 'happy2'} : null, face: {mood: t > push ? 'laugh' : t > eng - 0.1 && t < cap ? 'worry' : 'happy2', lx: t < eng - 0.3 ? sn(t, 2) * 0.5 : t < before ? -0.9 : 0.7}}}>
          {/* where an engine would be */}
          {t > eng - 0.25 && t < cap + 0.35 && (
            <g transform={`translate(752 962) scale(${popIn(t, eng - 0.25) * (1 - pr(t, cap, cap + 0.3, ei))})`} fill="#ffffff" fillOpacity=".55" stroke={NAVY} strokeWidth={6} strokeDasharray="14 12" strokeLinejoin="round" strokeLinecap="round">
              <path d="M-44 -70H30Q46 -70 44 -50L38 -8H-38L-50 -50Q-52 -70 -44 -70Z" />
              <path d="M-14 -8H18V70H-14Z" />
              <ellipse cx={-26} cy={78} rx={12} ry={28} />
            </g>
          )}
          <Cross t={t} a={eng + 0.12} b={cap + 0.3} x={752} y={950} s={46} />
          {!aboard && (
            <g>
              <Shade x={470} y={876} r={120 * (1 - leap)} />
              {leap > 0 ? <Girl t={t} id="cheer" x={jx} y={jy + 20} gh={430} mood="laugh" a={mix(-6, 8, leap)} wind={w} flip /> : <Girl t={t} id={t > hate - 0.1 ? 'look' : 'yawn'} x={470} y={876} gh={430} mood={t > hate - 0.1 ? 'sour' : 'calm'} lx={0.9} ly={0.5} shut={t > hate - 0.1 ? 0 : 1} wind={w} sq={1 + hop(t, hate - 0.1, 0.3, 0.05) + hop(t, before - 0.15, 0.3, -0.1)} a={t > hate - 0.1 ? 0 : sn(t, 1.9) * 2.4} />}
            </g>
          )}
          {/* what she thinks of rowing */}
          {t > hate - 0.15 && t < before + 0.15 && (
            <g transform={`scale(1)`}>
              <Cloudlet t={t} x={830} y={425} s={popIn(t, hate - 0.15) * 0.9 * (1 - pr(t, before - 0.1, before + 0.12, ei))} tail={[[606, 530], [640, 494]]}>
                <g stroke={NAVY} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
                  {[-1, 1].map((d) => (
                    <g key={d} transform={`rotate(${d * (38 + sn(t, 0.7) * 5)})`}>
                      <path d="M0 96V-40" strokeWidth={20} />
                      <path d="M0 96V-40" stroke="#e0a866" strokeWidth={10} />
                      <path d="M-22 -36Q-28 -96 0 -108Q28 -96 22 -36Q0 -24 -22 -36Z" fill={GOLD} />
                    </g>
                  ))}
                </g>
                <Cross t={t} a={wd(0, 'rowing')} x={78} y={58} s={48} />
              </Cloudlet>
            </g>
          )}
          {/* the wind arrives and pushes */}
          {t > before - 0.1 && <Gust t={t} dir={1} n={8} y0={420} y1={960} v={1.7} o={cl((t - before + 0.1) * 2) * 0.95} />}
          {t > push - 0.3 &&
            [0, 1, 2].map((i) => <Puff key={i} t={t} x={mix(-200 - i * 80, bx - 330 - i * 44, pr(t, push - 0.3 + i * 0.06, push + 0.45 + i * 0.08))} y={690 + i * 108} r={62} seed={i} h={0.05} mood="joy" lx={1} go={[1, 0]} />)}
        </DawnJetty>
        <Big t={t} a={before + 0.1} b={now - 0.02} x={960} y={112} s={100} c="#e0508a">
          before sunrise
        </Big>
      </g>
    );
  }
  if (t < who) {
    const q = t - now,
      bx = mix(1540, 1010, pr(t, now, who + 0.2, lin)),
      v = fly(t, [[now, 1060, 560, 1.2], [now + 1.4, 960, 570, 1.1], [who, 900, 570, 1.12]]);
    return (
      <g>
        <Paint />
        <Set t={t} id="opensea" v={v} w={-1}>
          <Sun t={t} x={700} y={222} r={70} mood="laugh" />
          <Gust t={t} dir={-1} n={9} y0={260} y1={880} v={1.9} />
          <Boat t={t} x={bx} y={934 + sn(t, 1.1) * 8} s={1.08} flip wind={-1} go={1} girl={{mood: t > wd(0, 'lunch') - 0.2 ? 'laugh' : 'happy2'}} face={{mood: 'laugh'}} tilt={sn(t, 1.1, 0.25) * 2.5} />
          {[0, 1, 2].map((i) => (
            <Puff key={i} t={t} x={bx + 400 + i * 50 + sn(t, 0.9, i * 0.3) * 14} y={560 + i * 118} r={62} seed={i} h={0.05} mood="joy" lx={-1} go={[-1, 0]} />
          ))}
          <Wave t={t} y={985} a={15} v={-150} />
          <Cloudlet t={t} x={bx + 330} y={330} s={popIn(t, wd(0, 'home') + 0.1) * 0.8} tail={[[bx + 180, 548], [bx + 206, 500]]}>
            <Lunch t={t} x={0} y={24} s={1.05} />
          </Cloudlet>
        </Set>
        <Big t={t} a={now + 0.1} b={who} x={215} y={150} s={112} c="#0f8fa6">
          now
        </Big>
        {q < 0.12 && <rect width={1920} height={1080} fill="#fff" opacity={0.6 * (1 - q / 0.12)} />}
      </g>
    );
  }
  // both at once: the same boat, the same day
  const p = pr(t, who, who + 0.4, eo),
    v = fly(t, [[who, 960, 600, 1.12], [LE(0) + 1, 960, 610, 1.2]]),
    spin = kf(t, [[turned - 0.05, 0], [turned + 0.55, 180], [turned + 0.95, 180], [turned + 1.45, 360]]),
    edge = (o: number) => `M${1180 + o} -10L${740 + o} 1090`;
  return (
    <g>
      <Paint />
      <clipPath id="sp1">
        <path d="M0 0H1176L744 1080H0Z" />
      </clipPath>
      <clipPath id="sp2">
        <path d="M1176 0H1920V1080H744Z" />
      </clipPath>
      <g transform={`translate(${-(1 - p) * 900} 0)`}>
        <g clipPath="url(#sp1)">
          <g transform="translate(-270 0)">
            <Set t={t} id="dawn" v={{...v, cx: 1060, z: 1.2}} w={1}>
              <Gust t={t} dir={1} n={7} y0={300} y1={860} x0={200} x1={1400} v={1.6} />
              <Boat t={t} x={mix(760, 920, pr(t, who, LE(0) + 1, lin))} y={950} s={0.78} wind={1} go={0.8} girl={{mood: 'happy2'}} face={{mood: 'happy2'}} />
              <Wave t={t} y={990} a={10} c="#a9dfdc" c2="#6fbfc8" v={110} />
            </Set>
          </g>
        </g>
      </g>
      <g transform={`translate(${(1 - p) * 1000} 0)`}>
        <g clipPath="url(#sp2)">
          <g transform="translate(230 0)">
            <Set t={t} id="opensea" v={{...v, cx: 960}} w={-1}>
              <Gust t={t} dir={-1} n={7} y0={300} y1={860} x0={700} x1={1900} v={1.6} seed={9} />
              <Boat t={t} x={mix(1260, 1080, pr(t, who, LE(0) + 1, lin))} y={950} s={0.78} flip wind={-1} go={0.8} girl={{mood: 'happy2'}} face={{mood: 'happy2'}} />
              <Wave t={t} y={990} a={10} v={-150} seed={2} />
            </Set>
          </g>
        </g>
        <path d={edge(0)} stroke="#fff" strokeWidth={22} />
      </g>
      <BigArrow t={t} x={330} y={245} dir={1} l={250} c="#e0508a" p={pr(t, who + 0.15, who + 0.5, back)} />
      <BigArrow t={t} x={1590} y={245} dir={-1} l={250} c="#0f8fa6" p={pr(t, who + 0.25, who + 0.6, back)} />
      <Big t={t} a={who + 0.1} x={420} y={110} s={88} c="#e0508a">
        before sunrise
      </Big>
      <Big t={t} a={who + 0.2} x={1540} y={110} s={100} c="#0f8fa6">
        now
      </Big>
      <g transform={`translate(960 500) scale(${popIn(t, who + 0.25)})`}>
        <circle r={150} fill="#fffaf0" stroke={NAVY} strokeWidth={10} />
        <g transform={`rotate(${spin})`}>
          <BigArrow t={0} x={-18} y={0} dir={1} l={130} c={CORAL} s={0.95} />
        </g>
        <Big t={t} a={turned + 0.9} x={0} y={-218} s={190} c={GOLD}>
          ?
        </Big>
      </g>
    </g>
  );
};

/* 1  You might blame the sea ... But the answer is under your feet. And it is burning them. */
const S1: React.FC<T> = ({t}) => {
  const up = wd(1, 'You') - 0.15,
    big = wd(1, 'big'),
    boss = wd(1, 'boss'),
    but = wd(1, 'But'),
    under = wd(1, 'under') - 0.25,
    hot = wd(1, 'feet') + 0.25,
    burn = wd(1, 'burning') - 0.1;
  const puff = kf(t, [[big - 0.1, 0], [big + 0.4, 1], [but, 1], [but + 0.6, -0.35]]),
    v = knock(knock(fly(t, [[L(1) - 0.4, 900, 620, 1.08], [wd(1, 'sea'), 1000, 640, 1.16], [big, 1040, 640, 1.12], [big + 0.5, 1000, 560, 1.02], [boss, 1010, 560, 1.06], [but, 1100, 600, 1.2], [under, 1100, 620, 1.24]]), t, boss, 22), t, big + 0.3, 8);
  const slip = pr(t, but + 0.1, but + 0.55, back),
    sea = (
      <Set t={t} id="opensea" v={v} w={-0.4}>
        <Gust t={t} dir={-1} n={5} y0={220} y1={560} v={0.9} o={0.6} />
        <g transform={`translate(0 ${pr(t, big, big + 0.5) * 6})`}>
          <Boat t={t} x={mix(520, 430, pr(t, up, under))} y={962} s={0.7} flip wind={-0.5} girl={{mood: t > but ? 'happy2' : 'sour', lx: -1, ly: -0.4, id: 'relax'}} face={{mood: t > boss ? 'shock' : 'worry', lx: -1, ly: -0.7}} />
        </g>
        <Splash t={t} a={up + 0.15} x={1230} y={1000} s={1.8} />
        <SeaBoss t={t} x={1230} y={mix(1600, 1040, pr(t, up, up + 0.75, back))} s={1.08} puff={puff} crown={pr(t, boss - 0.3, boss, ei)} slip={slip} mood={t > but ? 'worry' : t > big ? 'sly' : 'calm'} lx={t > but ? -0.2 : -0.7} ly={t > but ? 0.5 : 0} hands={t > but ? pr(t, but, but + 0.4, back) : pr(t, wd(1, 'sea') + 0.1, wd(1, 'sea') + 0.5, back)} />
        {t > boss && t < but && <Sparks t={t} n={12} x={990} y={180} w={500} h={260} r={28} />}
        <Wave t={t} y={990} a={15} v={-80} />
      </Set>
    );
  const jump = t > hot ? Math.abs(Math.sin(((t - hot) / (t > burn ? 0.36 : 0.46)) * Math.PI)) * (t > burn ? 105 : 70) : 0,
    n = Math.floor((t - hot) / (t > burn ? 0.36 : 0.46)),
    give = pr(t, burn, burn + 0.4, back),
    v2 = fly(t, [[under, 640, 790, 1.58], [hot - 0.1, 650, 780, 1.56], [hot + 0.7, 720, 760, 1.36], [LE(1) + 0.6, 760, 740, 1.3]]);
  const sand = (
    <Set t={t} id="noon" v={v2} w={-0.5}>
      <g transform="translate(680 1010) scale(1 0.2)">
        <Glow x={0} y={0} r={820} c="#ff6a3a" o={0.62 + 0.12 * sn(t, 0.8)} />
      </g>
      {[...Array(12)].map((_, i) => {
        const q = (t * 0.8 + rnd(i * 3)) % 1;
        return <path key={i} d={`M${200 + i * 88} ${980 + (i % 3) * 34 - q * 90}q16 -18 0 -36t0 -36`} stroke="#ff7a4a" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.75} />;
      })}
      <Shade x={630} y={1016} r={130 - jump * 0.6} />
      <Girl t={t} id={t > hot ? 'hop' : 'relax'} x={630} y={1016 - jump} gh={545} flip={t > hot && n % 2 === 1} mood={t > hot ? 'shock' : 'calm'} lx={t > burn ? (n % 2 ? -0.8 : 0.8) : 0} ly={t < hot ? 1 : 0.4} wind={-0.6} a={t > hot ? (n % 2 ? 5 : -5) : 0} />
      {t > hot && [0, 1, 2, 3, 4, 5, 6].map((i) => <Poof key={i} t={t} a={hot + 0.05 + i * 0.4} x={630} y={1010} r={95} n={8} c="#fff6e6" seed={i} />)}
      <g transform={`translate(${mix(1500, 960, pr(t, hot, burn + 0.1, eo))} 0)`}>
        <Crab t={t} x={0} y={1010} s={1.25} go={t < burn ? 1 : 0} hold="flops" give={give} lx={-1} />
      </g>
    </Set>
  );
  return (
    <g>
      <Paint />
      <Swing p={pr(t, under, under + 0.42)} dy={1} a={sea} b={sand} />
    </g>
  );
};

/* 2  All morning, the same Sun shines on the sand and on the sea ... The water is still lovely. */
const S2: React.FC<T> = ({t}) => {
  const morn = wd(2, 'morning'),
    shine = wd(2, 'shines') - 0.1,
    noon = wd(2, 'By') - 0.1,
    run = wd(2, 'sand', 2) - 0.1,
    lands = wd(2, 'on', 3) + 0.25,
    cut = wd(2, 'water') - 0.22;
  const sandT = kf(t, [[morn, 0.24], [noon + 0.5, 0.93]], lin),
    seaT = kf(t, [[morn, 0.24], [noon + 0.5, 0.34]], lin),
    climb = pr(t, L(2) - 0.4, shine + 0.4, eio),
    sx = mix(1840, 960, climb),
    sy = 620 - Math.sin((climb * Math.PI) / 2) * 460;
  if (t < cut) {
    const jumps = 3,
      q = cl((t - run) / (lands - run)) * jumps,
      f = Math.min(jumps - 1, Math.floor(q)),
      k = q - f,
      gx = 330 + (f + eio(cl(k * 1.15))) * 245,
      gy = 985 - Math.sin(cl(k * 1.15) * Math.PI) * 165,
      v = fly(t, [[L(2) - 0.4, 1010, 530, 1.06], [shine, 960, 540, 1.02], [noon - 0.2, 960, 540, 1.02], [run, 560, 720, 1.36], [lands, 960, 740, 1.36], [cut + 0.4, 1100, 760, 1.4]]);
    const beam = (x: number, a: number) => {
      const o = pr(t, a, a + 0.35) * (1 - pr(t, run - 0.3, run + 0.2));
      return o <= 0 ? null : (
        <g opacity={o}>
          <path d={`M${sx - 34} ${sy + 60}L${x - 190} 955H${x + 190}L${sx + 34} ${sy + 60}Z`} fill="#ffe66a" opacity=".42" />
          <ellipse cx={x} cy={957} rx={196} ry={34} fill="#fff6b8" opacity=".85" />
          {[0, 1, 2, 3, 4].map((i) => {
            const e = (t * 0.75 + i * 0.2) % 1,
              z = (i - 2) * 0.32,
              X = mix(sx + z * 50, x + z * 260, e),
              Y = mix(sy + 90, 930, e);
            return <circle key={i} cx={X} cy={Y} r={mix(9, 19, e)} fill="#ffd23a" stroke="#fff" strokeWidth={5} />;
          })}
        </g>
      );
    };
    return (
      <g>
        <Paint />
        <Set t={t} id="noon" v={v} w={-0.35}>
          <Sun t={t} x={sx} y={sy} r={88} mood={t > shine ? 'laugh' : 'happy2'} ly={0.6} />
          {beam(400, wd(2, 'sand') - 0.2)}
          {beam(1480, wd(2, 'sea') - 0.2)}
          <Thermo t={t} x={190} y={1030} s={0.96} v={sandT} a={-3} />
          <g transform={`translate(0 ${sn(t, 1.9) * 7})`}>
            <Thermo t={t} x={1700} y={1020} s={0.96} v={seaT} a={4 + sn(t, 2.3) * 3} />
          </g>
          <ellipse cx={1700} cy={1024} rx={90} ry={12} fill="none" stroke="#fff" strokeWidth={6} opacity=".9" />
          <g transform="translate(480 1010) scale(1 0.17)">
        <Glow x={0} y={0} r={720} c="#ff6a3a" o={0.62 * pr(t, noon, run)} />
      </g>
          <Crab t={t} x={mix(600, 800, pr(t, L(2) - 0.4, cut + 0.5, lin))} y={1000} s={0.86} go={0.7} hold="shade" lx={0.8} />
          {t > noon - 0.5 && t <= run && <Girl t={t} id="walk" x={mix(-140, 330, pr(t, noon - 0.5, run - 0.05, lin))} y={990 - Math.abs(Math.sin((t - noon) * 9)) * 14} a={Math.sin((t - noon) * 9) * 2.5} gh={500} mood="calm" lx={0.6} wind={-0.5} />}
          {t > run && (
            <g>
              <Shade x={gx} y={990} r={110 - (985 - gy) * 0.35} />
              <Girl t={t} id="hop" x={gx} y={gy} gh={500} flip={f === 1} mood="shock" lx={0.9} ly={0.3} wind={-0.7} a={6} />
              {[1, 2].map((i) => (
                <Poof key={i} t={t} a={run + ((lands - run) / jumps) * i} x={330 + i * 245} y={985} r={90} n={9} c="#fff0d4" seed={i} />
              ))}
            </g>
          )}
          <Splash t={t} a={lands - 0.05} x={1065} y={985} s={1.2} />
        </Set>
        <Big t={t} a={wd(2, 'same')} b={noon} x={960} y={400} s={100} c="#ef8a10">
          same Sun
        </Big>
        <Big t={t} a={wd(2, 'too')} b={cut} x={1480} y={150} s={128}>
          too hot!
        </Big>
      </g>
    );
  }
  const v = fly(t, [[cut, 1240, 700, 1.46], [LE(2) + 0.7, 1320, 700, 1.34]]);
  return (
    <g>
      <Paint />
      <Set t={t} id="noon" v={v} w={-0.35}>
        <Thermo t={t} x={1590} y={1016 + sn(t, 1.9) * 6} s={0.86} v={seaT} a={4 + sn(t, 2.3) * 3} />
        <clipPath id="wade">
          <rect x={900} y={0} width={800} height={986} />
        </clipPath>
        <g clipPath="url(#wade)">
          <Girl t={t} id="relax" x={1240} y={1040} gh={545} mood="happy" wind={-0.55} a={sn(t, 3) * 1.4} />
        </g>
        {[0, 1, 2].map((i) => {
          const q = (t * 0.5 + i / 3) % 1;
          return <ellipse key={i} cx={1240} cy={986} rx={70 + q * 230} ry={(70 + q * 230) * 0.15} fill="none" stroke="#fff" strokeWidth={7 * (1 - q)} />;
        })}
        <Splash t={t} a={cut - 0.35} x={1240} y={990} s={1.3} />
        {/* the crab has found its own way to do this */}
        <g transform={`translate(${mix(700, 960, pr(t, cut, LE(2) + 0.7, lin))} ${1000 + sn(t, 1.6) * 6}) rotate(${sn(t, 1.6, 0.2) * 4})`}>
          <path d="M-100 0Q-104 -22 -60 -22H70Q116 -20 112 0Q90 22 0 22Q-84 22 -100 0Z" fill={GOLD} stroke={NAVY} strokeWidth={6} />
          <Crab t={t} x={0} y={-16} s={0.72} hold="shade" lx={0.8} />
        </g>
        <Sparks t={t} n={12} x={980} y={560} w={560} h={420} r={20} c="#ffffff" />
      </Set>
      <Big t={t} a={wd(2, 'still')} x={960} y={150} s={116} c="#0f8fa6">
        still lovely
      </Big>
    </g>
  );
};

/* 3  Land has a quick temper. It heats up fast, and it cools down fast. The sea stays calm. */
const Grains: React.FC<{t: number; v: View; heat: number; children?: any}> = ({t, v, heat, children}) => {
  const cold = cl(1 - heat * 2.2),
    j = heat > 0.6 ? sn(t, 0.1) * 3 : 0;
  return (
    <g>
      <Place id="sandworld" v={v} d={1} />
      <Lit id="sandworld" v={v} d={1} x={960} y={400} r={1700} on={cl(heat * 1.1)} />
      <rect width={1920} height={1080} fill="#ffb03a" opacity={0.2 * heat} />
      <rect width={1920} height={1080} fill="#b8a8ff" opacity={0.36 * cold} />
      <Place id="sandworld" v={v} d={1} op={0}>
        <g transform={`translate(${j} 0)`}>
          {heat > 0.15 && ([[420, 520], [1650, 520], [690, 700], [1180, 620], [1400, 330]] as const).map(([x, y], i) => <Glow key={i} x={x} y={y} r={(260 - i * 20) * (0.9 + 0.1 * sn(t, 0.7, i * 0.2))} c="#ff9a4a" o={heat * 0.62} />)}
          <GrainFace t={t} x={410} y={500} s={1.35} heat={heat} seed={1} a={-6} />
          <GrainFace t={t} x={1620} y={560} s={1.5} heat={heat} seed={2} a={5} />
          <GrainFace t={t} x={688} y={706} s={0.62} heat={heat} seed={3} />
          <GrainFace t={t} x={1236} y={630} s={0.9} heat={heat} seed={4} a={-10} />
          <GrainFace t={t} x={640} y={370} s={0.8} heat={heat} seed={5} />
          {children}
        </g>
      </Place>
      <Motes t={t} n={34} c={heat > 0.5 ? '#fff0a0' : '#ffffff'} o={0.8} r={4.5} vy={-20 - heat * 40} />
    </g>
  );
};
const Under: React.FC<{t: number; v: View; o?: number; children?: any}> = ({t, v, o = 1, children}) => (
  <g>
    <Place id="seaworld" v={v} d={1}>
      <g style={{mixBlendMode: 'screen'}}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${420 + i * 330 + sn(t, 6, i * 0.2) * 30} -60h120l${90 + i * 26} 960h-300Z`} fill="#ffffff" opacity={0.1 + 0.05 * sn(t, 3.4, i * 0.27)} />
        ))}
      </g>
      <Warmth t={t} o={o} />
      {children}
    </Place>
    <Motes t={t} n={30} c="#ffffff" o={0.7} r={5} vy={-30} vx={4} />
  </g>
);
const S3: React.FC<T> = ({t}) => {
  const quick = wd(3, 'quick'),
    heats = wd(3, 'heats'),
    cools = wd(3, 'cools'),
    sea = wd(3, 'The') - 0.05,
    calm = wd(3, 'calm'),
    take = wd(3, 'takes') - 0.35;
  const dive = pr(t, heats - 0.22, heats + 0.35, ei),
    v = knock(fly(t, [[L(3) - 0.4, 960, 600, 1.06], [quick - 0.15, 930, 620, 1.08], [quick + 0.45, 560, 780, 1.46], [heats, 470, 850, 1.58]]), t, quick + 0.35, 16);
  const heat = kf(t, [[heats, 0.3], [heats + 0.75, 1], [cools - 0.1, 1], [cools + 0.85, 0]]),
    v2 = fly(t, [[heats - 0.2, 620, 600, 1.5], [heats + 0.8, 900, 560, 1.16], [cools, 960, 560, 1.08], [cools + 0.9, 1240, 620, 1.3], [sea + 0.5, 1300, 620, 1.3]]),
    v3 = fly(t, [[sea, 760, 560, 1.16], [calm, 960, 540, 1.04], [take + 0.4, 960, 540, 1.1]]),
    back2 = pr(t, take, take + 0.5, ei),
    tick = (t - take) / 0.62, // land has changed its mind already
    zig = 0.5 + 0.5 * Math.cos(tick * Math.PI),
    v4 = fly(t, [[take, 960, 760, 1.3], [take + 0.8, 960, 640, 1.08], [LE(3) + 0.7, 960, 640, 1.12]]);
  return (
    <g>
      <Paint />
      {back2 < 1 && (
        <g>
          {dive < 1 && (
            <Set t={t} id="slice" v={v} w={-0.3}>
              <Sun t={t} x={960} y={190} r={80} ly={0.6} mood={t > quick + 0.3 ? 'shock' : 'happy2'} />
              <Land t={t} temper={kf(t, [[quick, 0.5], [quick + 0.5, 1]])} mood={t > quick ? 'sour' : 'happy2'} lx={t > quick ? 0.4 : 0.9} />
              <Sea t={t} tea={1} lx={-0.6} />
              <Crab t={t} x={690} y={694 - (t > quick + 0.3 ? Math.abs(sn(t, 0.36)) * 60 : 0)} s={0.6} air={t > quick + 0.3 ? 0.6 : 0} hold={t > quick + 0.3 ? 'wave' : 'none'} />
            </Set>
          )}
          <Iris id="i3" x={620} y={720} p={dive} c="#ffd27a">
            <Swing
              p={pr(t, sea - 0.05, sea + 0.4)}
              dx={1}
              a={<Grains t={t} v={v2} heat={heat} />}
              b={
                <Under t={t} v={v3}>
                  <Sea t={t} x={960} y={430} lx={sn(t, 5) * 0.6} mood="calm" lid={0.42} />
                  <Fish t={t} x={mix(300, 780, pr(t, sea, take + 0.6, lin))} y={690} s={0.9} />
                  <Fish t={t} x={mix(180, 640, pr(t, sea, take + 0.6, lin))} y={770} s={0.62} c="#ff8f7a" />
                </Under>
              }
            />
          </Iris>
          <Big t={t} a={heats + 0.35} b={cools - 0.08} x={960} y={160} s={124}>
            heats up fast
          </Big>
          <Big t={t} a={cools} b={sea - 0.05} x={960} y={160} s={124} c="#7a5fd0">
            cools down fast
          </Big>
          <Big t={t} a={calm - 0.35} b={take + 0.1} x={960} y={150} s={110} c="#0f8fa6">
            stays calm
          </Big>
        </g>
      )}
      <Iris id="i3b" x={960} y={560} p={back2} c="#ffffff">
        <Set t={t} id="slice" v={v4} w={-0.3}>
          <Land t={t} temper={zig} mood={zig > 0.6 ? 'sour' : zig < 0.35 ? 'worry' : 'shock'} fan={cl(zig * 2 - 0.6)} lx={0.6} />
          <Sea t={t + 0.4} tea={1} lx={-0.7} lid={0.4} />
          <Thermo t={t} x={800} y={716} s={1.15} v={0.12 + 0.8 * zig} a={-3} />
          <Thermo t={t} x={1130} y={742 + sn(t, 2) * 5} s={1.15} v={0.36 + 0.06 * sn(t, 5)} a={3} />
        </Set>
        <Big t={t} a={take + 0.45} x={500} y={150} s={100}>
          quick
        </Big>
        <Big t={t} a={wd(3, 'time') - 0.1} x={1430} y={150} s={100} c="#0f8fa6">
          slow
        </Big>
      </Iris>
    </g>
  );
};

/* the row of air: it comes in low from the sea, warms over the land and goes up. d = how far along, from the right edge */
const RUN = 2100 - (LP.x0 + LP.r);
const rowAt = (d: number): [number, number, number, [number, number]] => {
  if (d < RUN) return [2100 - d, LP.y1, cl((d - RUN + 330) / 330) * 0.45, [-1, 0]];
  const q = (Math.PI * LP.r) / 2;
  if (d < RUN + q) {
    const a = Math.PI / 2 + (d - RUN) / LP.r;
    return [LP.x0 + LP.r + Math.cos(a) * LP.r, LP.y1 - LP.r + Math.sin(a) * LP.r, 0.45 + 0.55 * cl((d - RUN) / q), [Math.cos(a + Math.PI / 2), Math.sin(a + Math.PI / 2)]];
  }
  return [LP.x0, LP.y1 - LP.r - (d - RUN - q), 1, [0, -1]];
};

/* 4  Now watch the air. Hot land warms the air above it. Warm air spreads out, gets lighter, and floats up. */
const S4: React.FC<T> = ({t}) => {
  const air = wd(4, 'air'),
    warms = wd(4, 'warms') - 0.1,
    spread = wd(4, 'spreads') - 0.05,
    light = wd(4, 'gets') - 0.05,
    floats = wd(4, 'floats') - 0.2;
  const up = pr(t, floats, floats + 0.55, ei),
    sw = pr(t, spread, spread + 0.7, back),
    lift = pr(t, light, floats + 0.7, ei),
    bob = pr(t, light, light + 0.5, back) * 60;
  const v = knock(fly(t, [[L(4) - 0.4, 1200, 640, 1.2], [air, 960, 620, 1.1], [warms, 960, 700, 1.32], [spread, 960, 680, 1.32], [spread + 0.6, 960, 600, 1.08], [light, 960, 580, 1.06], [floats + 0.5, 960, 420, 1.2]]), t, spread + 0.45, 18);
  const X = [380, 660, 960, 1260, 1540],
    v2 = fly(t, [[floats, 620, 760, 1.5], [LE(4) + 0.2, 700, 420, 1.3], [LE(4) + 0.8, 760, 440, 1.2]]);
  return (
    <g>
      <Paint />
      {up < 1 && (
        <g>
          <Grains t={t} v={v} heat={0.95}>
            {/* heat rising off the grains */}
            {t > warms - 0.3 &&
              [...Array(16)].map((_, i) => {
                const q = (t * 0.8 + rnd(i * 3)) % 1;
                return <path key={i} d={`M${240 + i * 98} ${1040 - q * 190}q16 -18 0 -36t0 -36`} stroke="#ff7a3a" strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.8} />;
              })}
            <Poof t={t} a={spread + 0.42} x={960} y={990} r={210} n={13} c="#fff3da" />
            {X.map((x, i) => {
              const come = pr(t, L(4) - 0.25 + i * 0.16, air + 0.45 + i * 0.14, eo),
                h = pr(t, warms + i * 0.14 + (i === 2 ? -0.1 : 0), warms + 1.3 + i * 0.14, eio),
                hero = i === 2,
                shove = (i - 2) * 95 * sw,
                y0 = hero ? 868 : 930 - (i % 2) * 40,
                r = (hero ? 74 : 62) * (1 + sw * (hero ? 1.0 : 0.3)),
                rise = bob * (0.7 + 0.3 * rnd(i)) + lift * (900 + 200 * rnd(i * 3));
              return (
                <g key={i}>
                  {hero && <Deckchair x={960} y={1000} s={popIn(t, warms - 0.4) * 1.05} flat={t > spread + 0.42 ? pr(t, spread + 0.42, spread + 0.55, eo) : 0} />}
                  <Shade x={mix(x + 1500, x, come) + shove} y={1006} r={(80 + sw * 40) * come * (1 - lift) * (1 - bob / 200)} o={0.28} />
                  <Puff t={t} x={mix(x + 1500, x, come) + shove} y={y0 - sw * (hero ? 40 : 6) - rise + (come < 1 ? sn(t, 0.7, i * 0.2) * 20 : 0)} r={r} h={h} seed={i} mood={t > spread && t < light ? (hero ? 'shock' : 'sly') : t > light ? 'joy' : h > 0.5 ? 'joy' : 'calm'} lx={t > spread && t < light && !hero ? Math.sign(2 - i) : come < 1 ? -1 : 0} go={come < 0.98 ? [-1, 0] : lift > 0.1 ? [0, -1] : undefined} sx={1 + sw * 0.12} />
                </g>
              );
            })}
            {t > spread && t < light && (
              <g>
                <BigArrow t={t} x={1290} y={745} dir={1} l={110} p={pr(t, spread + 0.1, spread + 0.4, back)} s={0.9} />
                <BigArrow t={t} x={630} y={745} dir={-1} l={110} p={pr(t, spread + 0.1, spread + 0.4, back)} s={0.9} />
              </g>
            )}
          </Grains>
          <Big t={t} a={warms + 0.35} b={spread - 0.05} x={960} y={150} s={118}>
            warm air
          </Big>
          <Big t={t} a={spread + 0.1} b={light - 0.05} x={960} y={150} s={118}>
            spreads out
          </Big>
          <Big t={t} a={light + 0.05} b={floats + 0.1} x={960} y={150} s={118}>
            gets lighter
          </Big>
        </g>
      )}
      <Iris id="i4" x={960} y={420} p={up} c="#ffd2bd">
        <Set t={t} id="slice" v={v2} w={-0.15}>
          <Land t={t} temper={0.95} mood="happy2" ly={-0.8} lx={0.2} />
          <Sea t={t} lx={-0.8} ly={-0.5} />
          <Boat t={t} x={1690} y={735} s={0.42} flip wind={-0.15} girl={{}} />
          {[...Array(7)].map((_, i) => {
            const q = (((t - floats) * 0.62 + i / 7) % 1 + 1) % 1;
            return <Puff key={i} t={t} x={LP.x0 + (i % 2 ? 92 : -20) + sn(t, 1.6, i * 0.3) * 16} y={640 - q * 760} r={mix(38, 72, cl(q * 2))} h={cl(0.4 + q * 2)} seed={i} o={cl(q * 6)} ly={-1} />;
          })}
        </Set>
        <Big t={t} a={floats + 0.4} x={1390} y={420} s={106}>
          warm air rises
        </Big>
      </Iris>
    </g>
  );
};

/* 5  And cooler air slides in from the sea to take its place. That is the wind on your face. It is called a sea breeze. */
const S5: React.FC<T> = ({t}) => {
  const slide = wd(5, 'cooler') - 0.2,
    face = wd(5, 'That') - 0.2,
    you = wd(5, 'your'),
    called = wd(5, 'It') - 0.15,
    name = wd(5, 'sea', 2) - 0.1;
  if (t < face) {
    const S = kf(t, [[L(5) - 0.4, 0], [slide, 90], [wd(5, 'sea') + 0.35, 1560], [face + 0.2, 2020]], lin),
      v = fly(t, [[L(5) - 0.4, 760, 440, 1.2], [slide + 0.2, 1000, 560, 1.06], [wd(5, 'from'), 1040, 570, 1.07], [wd(5, 'take'), 800, 560, 1.1], [face, 760, 540, 1.08]]);
    return (
      <g>
        <Paint />
        <Set t={t} id="slice" v={v} w={-cl((t - slide) * 1.2, 0.15, 1)}>
          <Land t={t} temper={0.92} mood="happy2" lx={0.9} ly={-0.4} />
          <Sea t={t} mood={t > slide ? 'happy2' : 'calm'} lx={-0.8} ly={-0.6} />
          <Gust t={t} dir={-1} n={5} y0={500} y1={680} x0={600} x1={1800} v={1.3} o={cl((t - slide) * 2) * 0.8} s={0.8} />
          {/* what was already warm goes on up */}
          {[0, 1, 2, 3].map((i) => (
            <Puff key={i} t={t} x={LP.x0 + (i % 2 ? 80 : -20)} y={520 - i * 170 - (t - L(5) + 0.4) * 210} r={62} h={1} seed={i + 9} go={[0, -1]} />
          ))}
          {[...Array(13)].map((_, i) => {
            const d = S - i * 152;
            if (d < 0) return null;
            const [x, y, h, g] = rowAt(d);
            return y < -100 ? null : <Puff key={i} t={t} x={x} y={y + sn(t, 1.1, i * 0.17) * 8} r={56} h={h} seed={i} go={g} lx={g[0]} ly={g[1]} mood={h > 0.6 ? 'joy' : 'calm'} />;
          })}
          <Boat t={t} x={mix(1720, 1120, pr(t, slide, face + 0.3, eio))} y={748} s={0.5} flip wind={-cl((t - slide) * 1.4, 0.15, 1)} go={cl(t - slide)} girl={{mood: 'laugh'}} face={{mood: 'laugh'}} />
        </Set>
        <Big t={t} a={slide + 0.25} b={face} x={1330} y={250} s={112} c={BLUE}>
          cooler air
        </Big>
      </g>
    );
  }
  const jump = pr(t, name - 0.05, name + 0.95, lin);
  if (t < called) {
    const v = fly(t, [[face, 900, 700, 1.36], [you, 900, 640, 1.56], [called, 880, 650, 1.5]]),
      hat = pr(t, you - 0.5, called + 0.5, lin);
    return (
      <g>
        <Paint />
        <Set t={t} id="noon" v={v} w={-1}>
          <Gust t={t} dir={-1} n={9} y0={360} y1={980} v={2} />
          {[0, 1, 2, 3].map((i) => {
            const q = ((t - face) * 0.52 + i * 0.27) % 1;
            return <Puff key={i} t={t} x={1800 - q * 1700} y={[330, 900, 730, 990][i] + sn(t, 1.4, i * 0.3) * 18} r={52} h={0.04} seed={i} go={[-1, 0]} lx={-1} mood="joy" />;
          })}
          <Shade x={840} y={1022} r={170} />
          <Girl t={t} id="wind" x={840} y={1024} gh={670} mood={t > you - 0.1 ? 'happy' : 'calm'} lx={0.9} wind={-1} a={sn(t, 1.3) * 1.6 - 2} />
          {/* a kiss on the cheek from the sea */}
          <Puff t={t} x={mix(1560, 985, pr(t, face + 0.3, you, eo)) - pr(t, you + 0.55, called + 0.6, ei) * 40} y={520 + sn(t, 1) * 6} r={50} h={0.05} seed={20} lx={-1} mood="joy" go={t < you - 0.3 ? [-1, 0] : undefined} />
          <g transform={`translate(${mix(1760, 120, hat)} ${830 - Math.sin(hat * Math.PI) * 50}) rotate(${-10 + sn(t, 0.9) * 14})`}>
            <Hat x={0} y={0} s={1.05} />
            <Crab t={t} x={0} y={112} s={0.82} air={1} />
          </g>
        </Set>
      </g>
    );
  }
  const v = knock(fly(t, [[called, 960, 600, 1.2], [name, 960, 560, 1.04], [LE(5) + 0.7, 940, 550, 1.08]]), t, name + 0.95, 10),
    gx = mix(980, 600, eio(jump)),
    gy = 1006 - Math.sin(jump * Math.PI) * 150;
  return (
    <g>
      <Paint />
      <Set t={t} id="noon" v={v} w={-1}>
        <Gust t={t} dir={-1} n={10} y0={330} y1={980} v={1.9} />
        <Boat t={t} x={mix(1760, 1500, pr(t, called, LE(5) + 0.6, lin))} y={800} s={0.42} flip wind={-1} go={1} girl={null} face={{mood: 'laugh'}} />
        <Shade x={gx} y={1010} r={130 * (1 - 0.5 * Math.sin(jump * Math.PI))} />
        {jump > 0 && jump < 1 ? <Girl t={t} id="cheer" x={gx} y={gy} gh={440} mood="laugh" wind={-1} a={-8 * Math.sin(jump * Math.PI)} /> : <Girl t={t} id={jump >= 1 ? 'cheer' : 'wind'} x={gx} y={1010 - (jump >= 1 ? Math.abs(Math.sin(((t - name - 0.95) / 0.52) * Math.PI)) * 62 : 0)} gh={440} mood={jump >= 1 ? 'laugh' : 'happy2'} lx={0.8} wind={-1} sq={1 - hop(t, name + 0.95, 0.25, 0.1) - hop(t, name - 0.3, 0.28, 0.1)} />}
        {[0, 1, 2, 3].map((i) => (
          <Puff key={i} t={t} x={mix(2050, gx + 210, cl(pr(t, called - 0.1 + i * 0.1, name + 0.2 + i * 0.1))) - 0 + (i % 2) * 66} y={gy - 420 + i * 104} r={56} h={0.05} seed={i} go={[-1, 0]} lx={-1} mood="joy" />
        ))}
        <Crab t={t} x={mix(260, 210, pr(t, called, LE(5)))} y={1012} s={0.86} hold="wave" lx={1} />
        <Hat x={mix(260, 210, pr(t, called, LE(5)))} y={898 + sn(t, 0.8) * 5} s={0.9} a={-6} />
      </Set>
      <BigArrow t={t} x={1190} y={322} dir={-1} l={480} c={BLUE} p={pr(t, name + 0.1, name + 0.6, eo)} />
      <Big t={t} a={name} x={960} y={175} s={170} c={BLUE}>
        sea breeze
      </Big>
      <Point t={t} a={name + 0.5} x={1330} y={860} dx={120} dy={110} s={46}>
        from the sea
      </Point>
    </g>
  );
};

/* 6  High up, the warm air cools, sinks, and goes round again ... that is convection. */
const S6: React.FC<T> = ({t}) => {
  const cools = wd(6, 'cools') - 0.05,
    sinks = wd(6, 'sinks') - 0.05,
    round = wd(6, 'goes') - 0.1,
    when = wd(6, 'When') - 0.12,
    water = wd(6, 'water') - 0.1,
    that = wd(6, 'that') - 0.12;
  if (t < when) {
    const open = pr(t, round, round + 0.5, ei),
      v = fly(t, [[L(6) - 0.4, 640, 700, 1.4], [L(6) + 0.6, 820, 560, 1.16], [cools, 960, 540, 1.1], [sinks, 1240, 600, 1.3], [round + 0.4, 1290, 680, 1.4]]),
      v2 = fly(t, [[round, 960, 460, 1.32], [when, 960, 540, 1.03]]);
    // over the cloud tops: up on the left, along, and down on the right
    const path = (q: number): [number, number] => (q < 0.32 ? [330 + (q / 0.32) * 160, 1180 - (q / 0.32) * 660] : q < 0.7 ? [490 + ((q - 0.32) / 0.38) * 780, 520 - Math.sin(((q - 0.32) / 0.38) * Math.PI) * 70] : [1270 + Math.sin(((q - 0.7) / 0.3) * Math.PI * 0.5) * 210, 520 + ((q - 0.7) / 0.3) ** 1.25 * 720]);
    return (
      <g>
        <Paint />
        <Place id="skyworld" v={v} d={1}>
          {[...Array(9)].map((_, i) => {
            const q = (t - L(6) + 0.4) * 0.2 + 0.62 - i * 0.105;
            if (q < 0 || q > 1.05) return null;
            const [x, y] = path(q),
              h = cl(1 - pr(t, cools + i * 0.05, cools + 0.8 + i * 0.05) * 1.1) * cl(1.5 - q),
              down = q > 0.73;
            return <Puff key={i} t={t} x={x} y={y + sn(t, 1.2, i * 0.2) * 9} r={66} h={h} seed={i} mood={down ? 'joy' : t > cools && t < cools + 0.95 ? 'brr' : h > 0.5 ? 'joy' : 'calm'} lx={down ? 0.5 : 1} ly={down ? 1 : 0} go={down ? [0.25, 0.97] : q < 0.28 ? [0, -1] : [1, 0]} />;
          })}
          {/* soft cloud in front, so that they come out of it and go into it */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <ellipse key={i} cx={120 + i * 250 + sn(t, 7, i * 0.2) * 24} cy={1050 + (i % 2) * 24} rx={230} ry={96} fill={i % 2 ? '#fff6ee' : '#ffe9df'} opacity=".96" />
          ))}
          {t > cools && t < sinks + 0.3 && <Sparks t={t} n={16} x={420} y={330} w={1000} h={320} r={20} c="#ffffff" />}
        </Place>
        <Big t={t} a={L(6) - 0.05} b={cools - 0.05} x={960} y={160} s={110}>
          high up
        </Big>
        <Big t={t} a={cools} b={sinks - 0.03} x={960} y={160} s={130} c={BLUE}>
          cools
        </Big>
        <Big t={t} a={sinks} b={round + 0.1} x={960} y={160} s={130} c={BLUE}>
          sinks
        </Big>
        <Iris id="i6" x={1320} y={620} p={open} c="#cfeeff">
          <Set t={t} id="slice" v={v2} w={-1}>
            <Land t={t} temper={0.85} mood="happy2" ly={-0.7} lx={sn(t, 2) * 0.7} />
            <Sea t={t} mood="happy2" ly={-0.7} lx={sn(t, 2) * 0.7} />
            <Wheel t={t} turn={(t - round) * 0.2} dir={1} />
          </Set>
        </Iris>
      </g>
    );
  }
  if (t < that) {
    const v = fly(t, [[when, 960, 540, 1.1], [that, 960, 540, 1.16]]),
      air = popIn(t, when + 0.02, 0.45),
      wa = popIn(t, water - 0.1, 0.45),
      carry = wd(6, 'carries') - 0.1;
    return (
      <g>
        <Paint />
        <Place id="noon_blur" v={v} d={1} />
        {/* air, in a picture frame */}
        <g transform={`translate(505 560) scale(${air}) rotate(${sn(t, 4) * 0.8})`}>
          <rect x={-420} y={-290} width={840} height={580} rx={44} fill="#fff" stroke={NAVY} strokeWidth={9} />
          <clipPath id="fr">
            <rect x={-398} y={-268} width={796} height={536} rx={30} />
          </clipPath>
          <g clipPath="url(#fr)">
            <g transform="scale(.56) translate(-965 -475)">
              <Pic id="slice" x={-96} y={-54} w={2112} />
              <Wheel t={t} turn={(t - round) * 0.2} dir={1} r={66} n={10} />
            </g>
          </g>
        </g>
        <g transform={`translate(1420 540) scale(${wa * 1.05})`}>
          <Pan t={t} x={0} y={0} a={water} />
          {t > carry &&
            [-1, 1].map((d) =>
              [0, 1, 2].map((i) => {
                const q = ((t - carry) * 0.6 + i / 3) % 1;
                return q < 0.42 ? <Glow key={d + '' + i} x={d * q * 40} y={110 - q * 440} r={60} c="#ff9a4a" o={0.9} /> : <Glow key={d + '' + i} x={d * (20 + (q - 0.42) * 330)} y={-76} r={60 * (1 - q) + 18} c="#ff9a4a" o={0.9 * (1 - q)} />;
              }),
            )}
        </g>
        <Big t={t} a={wd(6, 'air', 2) - 0.12} x={505} y={170} s={104} c={BLUE}>
          air
        </Big>
        <Big t={t} a={water} x={1420} y={170} s={104} c="#b0489a">
          water
        </Big>
        <Big t={t} a={carry} x={560} y={970} s={96}>
          both carry heat
        </Big>
      </g>
    );
  }
  const name = wd(6, 'convection') - 0.1,
    v = fly(t, [[that, 960, 560, 1.2], [name, 960, 540, 1.03], [LE(6) + 0.7, 960, 540, 1.05]]),
    turn = (t - round) * 0.2,
    [hx, hy] = loopAt(1 / 12 + turn + 0.013),
    g = Math.atan2(hy - 520, hx - 215);
  return (
    <g>
      <Paint />
      <Set t={t} id="slice" v={v} w={-1}>
        <Land t={t} temper={0.85} mood="laugh" />
        <Sea t={t} mood="laugh" />
        <Gust t={t} dir={-1} n={4} y0={520} y1={650} x0={700} x1={1600} o={0.6} s={0.7} />
        <Wheel t={t} turn={turn} dir={1} />
        <Boat t={t} x={mix(1760, 1640, pr(t, that, LE(6) + 0.6, lin))} y={742} s={0.4} flip wind={-1} go={0.7} girl={null} face={{mood: 'laugh'}} />
        <Shade x={215} y={704} r={80} />
        {/* her whole head goes round with it */}
        <Girl t={t} id="look" x={215} y={706} gh={330} mood="happy2" lx={Math.cos(g)} ly={Math.sin(g)} a={Math.sin(g) * 9} wind={-1} />
      </Set>
      <Big t={t} a={name} x={966} y={378} s={128} c="#d8357f">
        convection
      </Big>
      {t > name && <Sparks t={t} n={9} x={600} y={280} w={740} h={200} r={22} />}
    </g>
  );
};

/** slice in the evening: lilac and pink, still light */
const Dusk: React.FC<{o: number}> = ({o}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <defs>
        <linearGradient id="dusk" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#a99df2" stopOpacity=".5" />
          <stop offset=".5" stopColor="#ffc4cf" stopOpacity=".42" />
          <stop offset="1" stopColor="#c0a8f0" stopOpacity=".16" />
        </linearGradient>
      </defs>
      <rect x={-100} y={-60} width={2120} height={1200} fill="url(#dusk)" />
    </g>
  );
const Moon: React.FC<{t: number; x: number; y: number; r?: number}> = ({t, x, y, r = 62}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 72})`}>
    <circle r={76} fill="#fffbe8" stroke="#d8cfe8" strokeWidth={5} />
    <circle cx={-30} cy={-34} r={10} fill="#ece2cf" />
    <circle cx={34} cy={38} r={13} fill="#ece2cf" />
    <g transform="translate(-1650 -224)">
      <MoonFace t={t} mood="happy2" />
    </g>
  </g>
);

/* 7  Then the Sun goes down. The land loses its heat as fast as it found it. But the sea is still warm. */
const S7: React.FC<T> = ({t}) => {
  const down = wd(7, 'goes') - 0.3,
    land = wd(7, 'The', 2) - 0.12,
    loses = wd(7, 'loses'),
    sea = wd(7, 'But') - 0.1,
    warm = wd(7, 'still'),
    lend = wd(7, 'warm') + 0.12;
  if (t < land) {
    const sink = pr(t, down, down + 1.05, ei),
      wake = down + 0.85,
      v = fly(t, [[L(7) - 0.4, 700, 460, 1.5], [down + 0.4, 740, 460, 1.5], [down + 1.2, 1330, 430, 1.42], [land + 0.4, 1400, 420, 1.5]]);
    return (
      <g>
        <Paint />
        <Set t={t} id="evening" v={v} w={-0.08}>
          <rect x={-100} y={-60} width={2120} height={1200} fill="#ffe2a8" opacity={0.15 * (1 - sink)} />
          {/* it goes down behind the houses: it came up out of the sea this morning */}
          <clipPath id="roof">
            <path d="M380 -60H1000V480H757L605 456L403 474H380Z" />
          </clipPath>
          <g clipPath="url(#roof)">
            <Sun t={t} x={672} y={360 + sink * 275} r={58} wave={pr(t, L(7), L(7) + 0.35, back)} mood="laugh" glow={0.9} />
          </g>
          {[[78, 435], [220, 440], [78, 610], [220, 630], [672, 530], [672, 645], [955, 585], [1020, 585]].map(([x, y], i) => (
            <Glow key={i} x={x} y={y} r={110} c="#ffd98a" o={0.6 * popIn(t, down + 0.5 + i * 0.07)} />
          ))}
          <MoonFace t={t} shut={t < wake ? 1 : 0} yawn={hop(t, wake - 0.05, 0.55, 1)} mood="happy2" />
          {[...Array(7)].map((_, i) => (
            <circle key={i} cx={1080 + rnd(i * 3) * 800} cy={60 + rnd(i * 7) * 260} r={5 * popIn(t, wake + i * 0.06) * (0.8 + 0.3 * sn(t, 1.2, i * 0.2))} fill="#fff" />
          ))}
        </Set>
      </g>
    );
  }
  if (t < lend) {
    const heat = kf(t, [[loses - 0.3, 1], [wd(7, 'fast') + 0.4, 0]]),
      v = fly(t, [[land, 640, 560, 1.4], [loses, 760, 560, 1.26], [wd(7, 'fast'), 960, 540, 1.06], [sea + 0.4, 1200, 560, 1.2]]),
      v2 = fly(t, [[sea, 760, 560, 1.2], [warm, 960, 520, 1.08], [lend + 0.4, 960, 500, 1.18]]);
    return (
      <g>
        <Paint />
        <Swing
          p={pr(t, sea, sea + 0.45)}
          dx={1}
          a={
            <g>
              <Grains t={t} v={v} heat={heat}>
                {/* the heat packs up and leaves */}
                {[...Array(18)].map((_, i) => {
                  const q = (t - loses + 0.25 - rnd(i) * 1.1) / 1.15;
                  if (q < 0 || q > 1) return null;
                  const x = 230 + i * 86 + (rnd(i * 5) - 0.5) * 90 + sn(t, 1.3, i * 0.2) * 24,
                    y = 940 - rnd(i * 11) * 380 - ei(q) * 820;
                  return (
                    <g key={i} opacity={Math.sin(q * Math.PI) ** 0.5}>
                      <Glow x={x} y={y} r={86} c="#ff9a4a" o={0.95} />
                      <circle cx={x} cy={y} r={18} fill="#ffd2a0" stroke="#ff8f5c" strokeWidth={4} />
                    </g>
                  );
                })}
              </Grains>
              <Big t={t} a={loses} b={sea + 0.1} x={960} y={160} s={118} c="#7a5fd0">
                land cools fast
              </Big>
            </g>
          }
          b={
            <Under t={t} v={v2}>
              <Glow x={960} y={480} r={760} c="#ffb27a" o={0.62 + 0.06 * sn(t, 2)} />
              <Sea t={t} x={960} y={440} mood="happy" />
              <Fish t={t} x={mix(420, 610, pr(t, sea, lend + 0.4, lin))} y={700} s={0.9} />
              <Fish t={t} x={mix(1520, 1330, pr(t, sea, lend + 0.4, lin))} y={730} s={0.8} flip c="#ff8f7a" />
            </Under>
          }
        />
        <Big t={t} a={warm - 0.05} x={960} y={160} s={128}>
          still warm
        </Big>
      </g>
    );
  }
  const v = fly(t, [[lend, 900, 700, 1.3], [lend + 1, 960, 560, 1.03]]);
  return (
    <g>
      <Paint />
      <Set t={t} id="slice" v={v} w={-0.05}>
        <Dusk o={1} />
        <Moon t={t} x={1720} y={170} />
        <Land t={t} temper={0.06} mood={t > lend + 0.6 ? 'happy2' : 'worry'} lx={0.8} ly={-0.4} />
        <Sea t={t} warm={0.8} mood="happy2" lx={-0.8} />
        <Blanket t={t} p={pr(t, lend + 0.05, lend + 0.75)} />
      </Set>
    </g>
  );
};

/* 8  So the convection turns around ... That is a land breeze. */
const S8: React.FC<T> = ({t}) => {
  const stop = wd(8, 'turns') - 0.02,
    back1 = wd(8, 'around') + 0.02,
    rises = wd(8, 'warm') - 0.1,
    cool = wd(8, 'cooler') - 0.15,
    that = wd(8, 'That') - 0.15,
    name = wd(8, 'land', 2) - 0.1;
  if (t < that) {
    const t0 = L(8) - 0.4,
      turn = 0.1 + 0.05 * (Math.min(t, stop) - t0) + (t > stop ? 0.02 * (1 - Math.exp(-(t - stop) * 7)) : 0) - (t > back1 ? 0.125 * (t - back1 - 0.5 * (1 - Math.exp(-(t - back1) / 0.5))) : 0),
      halt = t > stop && t < back1 + 0.25,
      dir = t < stop ? 0.7 : t < back1 ? 0 : -cl((t - back1) * 1.4),
      night = pr(t, back1, rises + 0.8),
      w = kf(t, [[stop, -0.15], [back1, 0], [back1 + 1, 0.7]]),
      v = knock(fly(t, [[t0, 960, 540, 1.04], [stop, 960, 520, 1.05], [back1, 960, 460, 1.12], [rises - 0.1, 1020, 500, 1.08], [rises + 0.7, 1330, 470, 1.3], [cool - 0.1, 1300, 500, 1.3], [cool + 0.8, 720, 620, 1.3], [that, 860, 600, 1.16]]), t, stop, 18);
    return (
      <g>
        <Paint />
        <Set t={t} id="slice" v={v} w={w}>
          <Dusk o={1} />
          <Moon t={t} x={1720} y={170} />
          <Land t={t} temper={0.1} mood={halt ? 'shock' : 'happy2'} lx={0.6} ly={-0.6} />
          <Sea t={t} warm={0.85} mood={halt ? 'shock' : 'happy2'} lx={-0.4} ly={-0.6} />
          <Blanket t={t} p={1} />
          <g transform={halt ? `rotate(${sn(t, 0.09) * 0.9} 965 375)` : undefined}>
            <Wheel t={t} turn={turn} dir={dir} night={night} n={10} mood={halt ? () => 'shock' : undefined} />
          </g>
          {t > back1 && <Gust t={t} dir={1} n={5} y0={500} y1={680} x0={300} x1={1600} v={0.9} o={0.7 * cl((t - back1) * 1.2)} s={0.75} />}
          <Boat t={t} x={mix(1130, 1500, pr(t, rises, that + 0.4, eio))} y={744} s={0.4} wind={w} go={cl((t - rises) * 0.6)} girl={{mood: halt ? 'shock' : 'happy2'}} face={{mood: halt ? 'shock' : 'happy2'}} />
        </Set>
        {/* the arrow in the middle swings round with it */}
        <g transform={`translate(${1920 / 2} 0)`}>
          {t > stop - 0.5 && t < rises + 0.05 && (
            <g transform={`translate(0 400) scale(${popIn(t, stop - 0.5) * (1 - pr(t, rises - 0.2, rises + 0.05, ei))})`}>
              <circle r={132} fill="#fffaf0" stroke={NAVY} strokeWidth={10} />
              <g transform={`rotate(${kf(t, [[stop, 180], [stop + 0.25, 170], [back1 - 0.05, 176], [back1 + 0.45, 360]], back)})`}>
                <BigArrow t={0} x={-16} y={0} dir={1} l={112} c="#d8357f" s={0.86} />
              </g>
            </g>
          )}
        </g>
        <Big t={t} a={rises + 0.1} b={cool - 0.05} x={680} y={420} s={92}>
          warm air rises
        </Big>
        <Big t={t} a={cool + 0.35} b={that - 0.02} x={1200} y={300} s={104} c={BLUE}>
          cooler air
        </Big>
      </g>
    );
  }
  const v = fly(t, [[that, 820, 660, 1.3], [name, 960, 560, 1.06], [LE(8) + 0.7, 980, 550, 1.08]]),
    hat = pr(t, that + 0.1, LE(8) + 0.75, lin);
  return (
    <g>
      <Paint />
      <Set t={t} id="evening" v={v} w={0.8}>
        <MoonFace t={t} mood="happy2" lx={-1} ly={0.6} />
        <Gust t={t} dir={1} n={7} y0={330} y1={960} v={1.1} o={0.9} />
        {[0, 1, 2].map((i) => {
          const q = ((t - that) * 0.36 + 0.12 + i * 0.31) % 1;
          return <Puff key={i} t={t} x={mix(-120, 2040, q)} y={[600, 800, 940][i] + sn(t, 1.6, i * 0.3) * 14} r={54} h={0.04} seed={i} go={[1, 0]} lx={1} mood="joy" />;
        })}
        <Shade x={760} y={1024} r={130} />
        <Girl t={t} id="look" x={760} y={1026} gh={560} mood={t > name ? 'laugh' : 'happy2'} lx={0.8} ly={hat > 0.2 ? 0.6 : 0} wind={0.85} a={2 + sn(t, 1.7) * 1.4} />
        {/* the hat comes back, and so does the crab */}
        <g transform={`translate(${mix(120, 1660, hat)} ${820 - Math.sin(hat * Math.PI) * 50}) rotate(${8 + sn(t, 0.9) * 12})`}>
          <Hat x={0} y={0} s={1.05} />
          <Crab t={t} x={0} y={112} s={0.82} air={1} lx={1} />
        </g>
      </Set>
      <BigArrow t={t} x={1190} y={305} dir={1} l={440} c="#7a5fd0" p={pr(t, name + 0.1, name + 0.5, eo)} />
      <Big t={t} a={name} x={960} y={175} s={160} c="#7a5fd0">
        land breeze
      </Big>
    </g>
  );
};

/* 9  And our captain knew. Out on the land breeze ... She has not touched the oars. */
const S9: React.FC<T> = ({t}) => {
  const walk = L(9) + 0.12,
    knew = wd(9, 'knew') - 0.12,
    out = wd(9, 'Out') - 0.15,
    home = wd(9, 'Home') - 0.3,
    she = wd(9, 'She') - 0.12,
    oars = wd(9, 'touched') - 0.1;
  if (t < out) {
    const v = fly(t, [[L(9) - 0.4, 560, 700, 1.36], [knew, 640, 660, 1.46], [out, 660, 600, 1.58]]),
      x = mix(180, 520, pr(t, walk, knew, lin));
    return (
      <g>
        <Paint />
        <DawnJetty t={t} v={v} w={0.55} bx={1010} boat={{girl: null, face: {mood: t > knew ? 'laugh' : 'happy2', lx: -0.9, ly: -0.4}}}>
          <Gust t={t} dir={1} n={6} y0={380} y1={900} v={1.1} o={0.8} />
          <Shade x={x} y={876} r={110} />
          {t < walk ? <Girl t={t} id="yawn" x={x} y={876} gh={430} shut={1} wind={0.6} /> : t < knew ? <Girl t={t} id="walk" x={x} y={876 - Math.abs(Math.sin((t - walk) * 9)) * 16} a={Math.sin((t - walk) * 9) * 3} gh={430} mood="happy2" lx={0.6} wind={0.6} /> : <Girl t={t} id="look" x={x} y={876} gh={430} mood={t > knew + 0.35 ? 'happy' : 'sly'} lx={0.8} wind={0.6} sq={1 + hop(t, knew, 0.3, 0.05)} />}
        </DawnJetty>
        {t > knew + 0.3 && <Sparks t={t} n={7} x={890} y={260} w={420} h={300} r={24} />}
      </g>
    );
  }
  if (t < she) {
    // the whole day on one little map
    const day = pr(t, wd(9, 'sunrise') + 0.1, home + 0.2),
      goO = pr(t, out, home - 0.25, eio),
      goH = pr(t, home + 0.25, she + 0.1, eio),
      back0 = t > home,
      w = kf(t, [[out, 0.8], [wd(9, 'sunrise') + 0.2, 0.8], [home, 0], [home + 0.35, -1]]),
      x = mix(1010, 1700, goO - goH),
      turn = -0.13 * (Math.min(t, home) - out) + 0.17 * Math.max(0, t - home),
      v = fly(t, [[out, 1010, 610, 1.12], [home, 1050, 580, 1.06], [she, 990, 600, 1.12]]);
    return (
      <g>
        <Paint />
        <Set t={t} id="slice" v={v} w={w}>
          <Dusk o={1 - day} />
          {day < 1 && (
            <g transform={`translate(0 ${-day * 460})`}>
              <Moon t={t} x={1700} y={235} r={54} />
            </g>
          )}
          <clipPath id="dawnsea">
            <rect x={0} y={-400} width={2400} height={1124} />
          </clipPath>
          {/* it comes up out of the sea, so never in front of the water */}
          <g clipPath="url(#dawnsea)">{day > 0 && <Sun t={t} x={mix(1790, 1700, day)} y={820 - Math.sin((day * Math.PI) / 2) * 590} r={62} />}</g>
          <g opacity=".9">
            <Wheel t={t} turn={turn} dir={back0 ? cl((t - home) * 3) : -1} night={1 - pr(t, home - 0.5, home + 0.3)} n={11} r={46} />
          </g>
          <Land t={t} temper={mix(0.2, 0.9, day)} mood="happy2" lx={0.9} ly={-0.2} />
          <Sea t={t} warm={0.8 * (1 - day)} mood="happy2" lx={cl((x - 1470) / 200, -1, 1)} ly={-0.9} />
          {/* the way she went */}
          <path d={`M1010 772H${mix(1010, 1700, back0 ? 1 : goO)}`} stroke="#7a5fd0" strokeWidth={10} strokeDasharray="4 22" strokeLinecap="round" />
          {back0 && <path d={`M1700 798H${mix(1700, 1010, goH)}`} stroke={BLUE} strokeWidth={10} strokeDasharray="4 22" strokeLinecap="round" />}
          <Boat t={t} x={x} y={748} s={0.56} flip={back0} wind={w} go={cl(Math.abs(w))} girl={{mood: 'laugh'}} face={{mood: 'laugh'}} />
        </Set>
        <Big t={t} a={wd(9, 'land') - 0.1} b={home + 0.05} x={850} y={270} s={92} c="#7a5fd0">
          out: land breeze
        </Big>
        <Big t={t} a={wd(9, 'sea') - 0.1} b={she} x={870} y={270} s={92} c={BLUE}>
          home: sea breeze
        </Big>
      </g>
    );
  }
  const v = fly(t, [[she, 900, 620, 1.18], [oars - 0.1, 960, 640, 1.2], [oars + 0.65, 1230, 740, 1.6], [LE(9) + 0.7, 1250, 730, 1.6]]),
    bx = 900 - (t - she) * 14;
  return (
    <g>
      <Paint />
      <Set t={t} id="opensea" v={v} w={-1}>
        <Gust t={t} dir={-1} n={7} y0={240} y1={800} v={1.4} o={0.8} />
        <Boat t={t} x={bx} y={950} s={1.24} flip wind={-1} go={0.8} web girl={{mood: 'laugh'}} face={{mood: 'happy2'}} />
        {t > oars + 0.4 && <Sparks t={t} n={9} x={1080} y={700} w={330} h={190} r={18} />}
        <Wave t={t} y={1004} a={12} v={-140} />
      </Set>
      <Big t={t} a={wd(9, 'oars') - 0.05} x={1370} y={150} s={108} c="#ef8a10">
        still brand new
      </Big>
    </g>
  );
};

/* 10  So the wind never changed its mind. It has one rule. Go where it is warmer ... Now, it is home. */
const S10: React.FC<T> = ({t}) => {
  const never = wd(10, 'never'),
    rule = wd(10, 'one') - 0.1,
    go = wd(10, 'Go') - 0.05,
    warmer = wd(10, 'warmer') - 0.05,
    bef = wd(10, 'Before') - 0.15,
    was = wd(10, 'sea') - 0.15,
    now = wd(10, 'Now') - 0.12,
    home = wd(10, 'home'),
    card = LE(10) + 2.95;
  if (t < bef) {
    const k = kf(t, [[go - 0.3, 0], [go + 0.1, 1], [warmer - 0.35, 1], [warmer + 0.1, -1]]), // +1 the sea is warmer, -1 the land
      px = 975 + (t > go ? k * 355 : 0),
      sit = pr(t, rule - 0.35, rule + 0.08, eio), // it makes itself small and hops up over the thermometers
      shake = t > never && t < rule ? sn(t, 0.55) * 14 : 0,
      v = fly(t, [[L(10) - 0.4, 960, 600, 1.06], [never, 965, 590, 1.14], [rule, 965, 580, 1.12], [go, 965, 560, 1.06], [bef, 940, 560, 1.08]]);
    return (
      <g>
        <Paint />
        <Set t={t} id="slice" v={v} w={k * (t > go ? 0.9 : 0)}>
          <Land t={t} temper={mix(0.5, k > 0 ? 0.12 : 0.92, Math.abs(k))} mood={k < -0.5 ? 'laugh' : 'happy2'} lx={0.7} ly={-0.7} />
          <Sea t={t} warm={k > 0 ? 0.7 * k : 0} mood={k > 0.5 ? 'laugh' : 'happy2'} lx={-0.7} ly={-0.7} />
          <Thermo t={t} x={620} y={704} s={0.76 * popIn(t, rule + 0.1)} v={0.5 - k * 0.38} a={-3} />
          <Thermo t={t} x={1330} y={742} s={0.76 * popIn(t, rule + 0.2)} v={0.42 + k * 0.12} a={3} />
          {t > go && <Gust t={t} dir={k > 0 ? 1 : -1} n={5} y0={300} y1={640} x0={500} x1={1500} v={1.8} o={Math.abs(k)} />}
          <Puff t={t} x={px + shake} y={mix(420, 352, sit) + sn(t, 1.4) * 10} r={mix(165, 98, sit)} h={0.08} seed={3} mood={t < never ? 'shock' : t < rule ? 'sly' : 'joy'} lx={t > go ? k : sn(t, 1.1)} go={t > go && Math.abs(k) > 0.4 && Math.abs(k) < 0.98 ? [Math.sign(k), 0] : undefined} />
          {t > never - 0.2 && t < rule - 0.3 && (
            <g>
              {[-1, 1].map((d) => (
                <g key={d} transform={`translate(${975 + shake + d * 196} ${440 - pr(t, never - 0.2, never + 0.15, back) * 30}) rotate(${d * 34}) scale(${d * 0.9} .9)`} fill="#dff1ff" stroke="#2f78b8" strokeWidth={6} strokeLinejoin="round">
                  <path d="M-24 40Q-40 -20 -10 -44Q0 -52 6 -38L4 -14L22 -36Q36 -44 38 -28L26 4L42 -8Q56 -8 50 8Q30 44 6 54Z" />
                </g>
              ))}
            </g>
          )}
        </Set>
        <Big t={t} a={rule} b={go - 0.05} x={960} y={118} s={120} c="#ef8a10">
          one rule
        </Big>
        <Big t={t} a={go} b={bef} x={960} y={128} s={104}>
          go where it is warmer
        </Big>
      </g>
    );
  }
  if (t < now) {
    const bx = mix(980, 1500, pr(t, bef, now + 0.4, lin)),
      v = fly(t, [[bef, 960, 640, 1.18], [now, 1180, 620, 1.24]]);
    return (
      <g>
        <Paint />
        <Set t={t} id="dawn" v={v} w={0.85}>
          <Glow x={1700} y={690} r={420} c="#fff2b0" o={0.8} />
          <Gust t={t} dir={1} n={7} y0={340} y1={900} v={1.4} />
          <Boat t={t} x={bx} y={960} s={0.92} wind={0.95} go={0.8} girl={{mood: 'happy2'}} face={{mood: 'happy2'}} />
          {[0, 1, 2].map((i) => (
            <Puff key={i} t={t} x={bx - 380 - i * 50 + sn(t, 0.9, i * 0.3) * 14} y={620 + i * 108} r={58} seed={i} h={0.05} mood="joy" lx={1} go={[1, 0]} />
          ))}
          <Wave t={t} y={1000} a={10} c="#a9dfdc" c2="#6fbfc8" v={110} />
        </Set>
        <Big t={t} a={wd(10, 'sunrise') - 0.3} b={was - 0.05} x={960} y={150} s={112} c="#e0508a">
          before sunrise
        </Big>
        <Big t={t} a={was} x={1180} y={160} s={130} c="#0f8fa6">
          the sea
        </Big>
        <BigArrow t={t} x={680} y={160} dir={1} l={210} c="#0f8fa6" p={pr(t, was, was + 0.35, eo)} />
      </g>
    );
  }
  const land = home + 0.15,
    off = land + 0.15,
    jump = pr(t, off, off + 0.75, lin),
    wk = pr(t, off + 0.95, off + 1.75, lin),
    puffy = off + 1.75,
    eat = off + 2.45,
    bx = mix(1840, 1120, pr(t, now - 0.1, land, (x) => 1 - (1 - x) ** 1.8)),
    gx = t < off + 0.75 ? mix(bx + 66, 850, jump) : mix(850, 610, wk),
    v = knock(fly(t, [[now, 1340, 660, 1.26], [land, 1080, 650, 1.22], [off + 0.8, 860, 650, 1.2], [eat, 770, 670, 1.27], [card + 0.4, 740, 670, 1.3]]), t, land, 16);
  return (
    <g>
      <Paint />
      {t < card + 0.6 ? (
        <Set t={t} id="noon" v={v} w={-0.9}>
          <Sun t={t} x={mix(1400, 1320, pr(t, off, eat, eio))} y={352} r={64} mood="laugh" />
          <Gust t={t} dir={-1} n={7} y0={360} y1={940} v={1.6} o={0.85} />
          <Poof t={t} a={land - 0.05} x={900} y={990} r={170} n={13} c="#fff0d0" />
          <Boat t={t} x={bx} y={984 - pr(t, land - 0.15, land + 0.1) * 6} s={0.95} flip wind={-0.95} go={t < land ? 0.9 : 0} tilt={-pr(t, land - 0.1, land + 0.15, back) * 5} girl={t < off ? {mood: 'laugh'} : null} face={{mood: 'laugh'}} wet={t < land + 0.1} />
          {/* lunch is ready */}
          <g>
            <Shade x={330} y={1012} r={130} />
            <path d="M330 1006V900M270 1008L330 950L390 1008" stroke={NAVY} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M330 1006V900M270 1008L330 950L390 1008" stroke="#d99a55" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M190 884H470Q474 908 450 910H210Q186 908 190 884Z" fill="#fff" stroke={NAVY} strokeWidth={6} />
            <Lunch t={t} x={330} y={862} s={0.82} />
          </g>
          <Crab t={t} x={180} y={1030} s={0.8} hold="wave" lx={1} />
          <Hat x={180} y={924 + sn(t, 0.8) * 4} s={0.86} a={-5} />
          {t > off && (
            <g>
              <Shade x={gx} y={1012} r={120 * (1 - 0.5 * Math.sin(jump * Math.PI))} />
              {jump < 1 ? (
                <Girl t={t} id="cheer" x={gx} y={mix(1000, 1012, jump) - Math.sin(jump * Math.PI) * 130} gh={450} mood="laugh" wind={-1} a={-6} />
              ) : wk <= 0 ? (
                <Girl t={t} id="cheer" x={gx} y={1012} gh={450} mood="laugh" wind={-1} sq={1 - hop(t, off + 0.75, 0.2, 0.12)} />
              ) : t < puffy ? (
                <Girl t={t} id="walk" flip x={gx} y={1012 - Math.abs(Math.sin((t - off) * 9)) * 16} a={Math.sin((t - off) * 9) * 3} gh={450} mood="happy2" lx={0.7} wind={-1} />
              ) : t < eat ? (
                <Girl t={t} id="wind" x={gx} y={1012} gh={450} mood="happy" lx={0.8} wind={-1.1} a={-3 + sn(t, 0.8) * 2} />
              ) : (
                <Girl t={t} id="relax" x={gx + 20} y={1012} gh={450} mood="laugh" wind={-0.8} sq={1 + hop(t, eat, 0.3, 0.05)} />
              )}
            </g>
          )}
        </Set>
      ) : (
        <Place id="noon_blur" v={v} d={1} />
      )}
      <Big t={t} a={home - 0.08} b={card} x={960} y={122} s={150}>
        home
      </Big>
      <Confetti t={t} a={off + 0.7} x={960} y={360} n={36} v={1400} life={2.6} />
      <Recap
        t={t}
        a={card}
        rows={[
          'Land heats up and cools down faster than the sea.',
          'Warm air rises. Cooler air slides in to replace it.',
          'By day: sea breeze, from the sea to the land.',
          'At night: land breeze, from the land to the sea.',
          'Moving air or water carries heat: convection.',
        ]}
      />
      {t > card + 0.6 && (
        <g>
          {[0, 1, 2].map((i) => {
            const q = ((t - card) * 0.17 + i / 3) % 1;
            return <Puff key={i} t={t} x={mix(1570, 300, q)} y={1018 + sn(t, 1.5, i * 0.3) * 6} r={36 * Math.min(1, Math.sin(q * Math.PI) * 5) * pr(t, card + 0.8, card + 1.3)} h={0.05} seed={i} go={[-1, 0]} lx={-1} mood="joy" />;
          })}
          <g transform={`translate(${mix(-260, 126, pr(t, card + 0.6, card + 1.3, back))} 0)`}>
            <Crab t={t} x={0} y={1030} s={0.95} hold="wave" lx={1} />
            <Hat x={0} y={904 + sn(t, 0.8) * 4} s={0.95} a={-5} />
          </g>
          <g transform={`translate(${mix(400, 0, pr(t, card + 0.8, card + 1.7, eo))} 0)`}>
            <Boat t={t} x={1764} y={1012} s={0.4} flip wind={-0.95} go={0.5} girl={{mood: 'laugh'}} face={{mood: 'laugh'}} />
          </g>
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#25b8c4', 960, 640]},
  {C: S2, from: [GOLD, 1500, 420]},
  {C: S3, from: ['#fff0b8', 960, 400]},
  {C: S4, from: ['#ffb27a', 480, 760]},
  {C: S5, k: 'cut'},
  {C: S6, from: ['#cfeeff', 960, 240]},
  {C: S7, from: ['#ffd9b0', 760, 480]},
  {C: S8, k: 'cut'},
  {C: S9, from: ['#ffd0dc', 700, 560]},
  {C: S10, from: ['#fff0b8', 1200, 760]},
];
