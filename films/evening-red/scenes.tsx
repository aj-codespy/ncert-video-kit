// "The Sun That Was Not There"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, GOLD, Glow, L, LE, Layer, Motes, Pic, Place, Point, Poof, Pop, Rays, Recap, Shimmer, Spark, Sparks, Stars, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type P, type Scene, type View} from '@kit';
import {Act, Beam, Brain, CamBack, CamFront, CamSide, Boat, Tongs, Clock, Cup, Earring, EyeCut, Framed, Gull, HUES, HZ, Helmet, Hue, INDEX, LX, LensGuy, Lunch, NAVY, NewPhoto, Note, OldPhoto, PY, Paint, Paper, Pearl, Rack, Snail, Town, Prism, Runner, SX, Sandwich, SEAT, Sun, Table, Taxi, Terrace, earOf, hop, lightOf, popIn, spot, trace, type Ear, type Feel, type Tri} from './cast';

type T = {t: number};
const lin = (x: number) => x;
/** where the place itself sits behind a close-up: it moves less than the action */
const WHITE = '#ffffff';
const Flash: React.FC<{t: number; a: number; d?: number}> = ({t, a, d = 0.5}) => (t < a || t > a + d ? null : <rect width={1920} height={1080} fill="#fff" opacity={1 - pr(t, a + 0.06, a + d, eo)} />);

/* the room where the photographs hang; in the painting both frames are PW wide */
const OLD: P = [625, 330],
  NEW: P = [1195, 330],
  PW = 470,
  K = PW / 1920;
/** a point inside a photograph, on the wall */
const inOld = (x: number, y: number): P => [OLD[0] + (x - 960) * K, OLD[1] + (y - 540) * K];
const inNew = (x: number, y: number): P => [NEW[0] + (x - 960) * K, NEW[1] + (y - 540) * K];
const Room: React.FC<{t: number; v: View; warm?: number; children?: any}> = ({t, v, warm = 0.25, children}) => (
  <Place id="gallery" v={v} d={1}>
    <rect x={-96} y={-54} width={2112} height={1188} fill="#ffc98a" opacity={warm} style={{mixBlendMode: 'soft-light'}} />
    <polygon points={`120,-54 420,-54 ${1250 + sn(t, 9) * 12},700 ${760 + sn(t, 9) * 12},700`} fill="#fff6d8" opacity={0.2} />
    {children}
  </Place>
);

/* 0  This photograph took a whole day ... the Sun was not there. */
const S0: React.FC<T> = ({t}) => {
  const day = wd(0, 'day'),
    down = wd(0, 'down'),
    click = wd(0, 'clicked'),
    gone = wd(0, 'not') - 0.12;
  const [sx, sy] = inNew(SX, PY);
  const v = knock(
    fly(t, [[0, ...inNew(960, 560), 3.9], [day + 0.5, ...inNew(960, 540), 3.35], [down, sx, sy - 6, 4.6], [click, sx, sy - 8, 5.6], [gone + 0.4, sx, sy - 12, 7.2], [L(1) - 0.32, ...inNew(960, 540), 2.7]]),
    t, click, 5, 0.35);
  const dusk = kf(t, [[0.25, 0], [day + 0.5, 3]]),
    sun = kf(t, [[0.2, 90], [day + 0.4, 400], [down, 440], [click, PY]]),
    q = pr(t, gone, gone + 0.55, back),
    off = pr(t, gone + 0.75, gone + 1.5, ei);
  const cut = HZ - PY; // the sticker is flat where the sea was
  return (
    <g>
      <Paint />
      <Room t={t} v={v}>
        <Framed id="s0" x={NEW[0]} y={NEW[1]} w={PW}>
          <NewPhoto t={t} id="s0" dusk={dusk} sun={t < gone ? sun : null} shut={t > click ? 1 : 0} mood="calm" />
          {t >= gone && (
            <g>
              <clipPath id="hole"><rect x={SX - 80} y={PY - 80} width={160} height={80 + cut} /></clipPath>
              <circle cx={SX} cy={PY} r={58} fill="#fffaf0" clipPath="url(#hole)" />
              <path d={`M${SX - 55} ${HZ}A58 58 0 1 1 ${SX + 55} ${HZ}Z`} fill="none" stroke="#8a3a4a" strokeWidth={3.5} strokeDasharray="9 7" />
              <g transform={`translate(${SX} ${PY - 22}) rotate(${sn(t, 1.6) * 7}) scale(${popIn(t, gone + 0.4)})`}>
                <path d="M-26 0L0 -20L26 0" fill="none" stroke={NAVY} strokeWidth={2.5} />
                <rect x={-41} y={0} width={82} height={36} rx={6} fill="#fff" stroke={NAVY} strokeWidth={3} />
                <Txt x={0} y={15} s={13} c="#d8383a">BACK</Txt>
                <Txt x={0} y={30} s={13} c="#d8383a">SOON</Txt>
              </g>
            </g>
          )}
          <Flash t={t} a={click} d={0.6} />
        </Framed>
        {t >= gone && (
          <g transform={`translate(${sx + q * 19 + off * 60} ${sy - q * 17 - Math.sin(off * Math.PI) * 26 + off * 160}) rotate(${q * 14 + off * 80}) scale(${K * (1 + q * 0.12)})`}>
            <path d={`M-68 ${cut + 10}A70 70 0 1 1 68 ${cut + 10}Z`} fill="#4a3a5a" opacity={0.25} transform={`translate(${8 * q} ${14 * q})`} />
            <path d={`M-67 ${cut + 9}A69 69 0 1 1 67 ${cut + 9}Z`} fill="#fff" stroke="#b9a4a8" strokeWidth={2} />
            <Sun t={t} id="stick" x={0} y={0} r={58} hue="Red" hz={cut} glow={0.35} />
            <g transform="translate(0 34) scale(1.15)" stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round">
              {[-17, 17].map((d) => <path key={d} d={`M${d - 8} -34q8 -9 16 0`} />)}
              <path d="M-11 -24Q0 -12 11 -24" />
            </g>
          </g>
        )}
      </Room>
      <Motes t={t} n={18} c="#fff2c0" o={0.4} r={3} />
    </g>
  );
};

/* the seven paint cards that try themselves on a grey sky */
const Cards: React.FC<{t: number; a: number}> = ({t, a}) => (
  <g>
    {HUES.map(([k, c], i) => {
      const p = popIn(t, a + i * 0.1, 0.4);
      return p <= 0 ? null : (
        <g key={k} transform={`translate(${330 + i * 210} ${142 + Math.abs(i - 3) * 12 + sn(t, 2.4, i * 0.13) * 8}) rotate(${(i - 3) * 4 + sn(t, 3.1, i * 0.2) * 2}) scale(${p * 0.84})`}>
          <rect x={-82} y={-126} width={176} height={268} rx={14} fill="#2b2440" opacity={0.25} />
          <rect x={-88} y={-134} width={176} height={268} rx={14} fill="#fffdf6" stroke={NAVY} strokeWidth={6} />
          <rect x={-72} y={-118} width={144} height={176} rx={8} fill={c} />
          <path d={`M-72 ${10 + sn(t, 2, i) * 5}Q-36 ${-12} 0 10T72 8V50Q72 58 64 58H-64Q-72 58 -72 50Z`} fill="#fff" opacity=".28" />
          <circle cx={28} cy={-66} r={24} fill="#fff" opacity=".5" />
          <text textAnchor="middle" y={112} fontSize={64} fontWeight={800} fontFamily="Montserrat" fill={NAVY}>?</text>
        </g>
      );
    })}
  </g>
);

/* 1  It begins with an older one: Nani, fifty years ago ... You had to be there, says Nani. */
const S1: React.FC<T> = ({t}) => {
  const nani = wd(1, 'Nani'),
    fifty = wd(1, 'fifty'),
    ter = wd(1, 'terrace'),
    col = wd(1, 'What') - 0.1,
    you = wd(1, 'You') - 0.3;
  const v = fly(t, [
    [L(1) - 0.32, ...inNew(960, 540), 2.7],
    [L(1) + 0.75, 930, 340, 1.5],
    [nani, ...inOld(960, 540), 2.9],
    [fifty + 0.7, ...inOld(960, 560), 4.3],
    [ter + 0.3, ...inOld(820, 480), 5.5],
    [wd(1, 'evening'), ...inOld(1000, 430), 5.0],
    [col, ...inOld(960, 540), 4.25],
    [you - 0.25, ...inOld(960, 520), 4.2],
    [you + 0.55, 870, 500, 1.16],
    [LE(1) + 0.6, 960, 480, 1.3],
  ]);
  return (
    <g>
      <Paint />
      <Room t={t} v={v}>
        {t < fifty && (
          <Framed id="s1n" x={NEW[0]} y={NEW[1]} w={PW}>
            <NewPhoto t={t} id="s1n" sun={null} />
            <path d={`M${SX - 55} ${HZ}A58 58 0 1 1 ${SX + 55} ${HZ}Z`} fill="#fffaf0" stroke="#8a3a4a" strokeWidth={3.5} strokeDasharray="9 7" />
          </Framed>
        )}
        <Framed id="s1o" x={OLD[0]} y={OLD[1]} w={PW} kind="wood">
          <OldPhoto t={t} id="s1o" />
          {t > fifty && t < you && [0, 1, 2].map((i) => <path key={i} d={`M${rnd(i + Math.floor(t * 5)) * 1900} 0V1080`} stroke="#fff" strokeWidth={2} opacity={0.25} />)}
          {t < you + 0.3 && <Cards t={t} a={col} />}
        </Framed>
        <CamSide x={1010} y={668} s={0.46} />
        {t > you - 0.3 && <Act t={t} id="nanisip" x={1210} y={1046} gh={800} mood={t > you + 0.9 ? 'sly' : 'calm'} lx={-0.8} ly={-0.1} sip={pr(t, you + 1.5, you + 2)} shrug={pr(t, you + 0.5, you + 0.8, back) * (1 - pr(t, you + 1.3, you + 1.7))} />}
      </Room>
      <Pop t={t} a={fifty + 0.15} b={ter + 0.5} x={1330} y={190} s={92} c="#ffffff">50 years ago</Pop>
      <Pop t={t} a={wd(1, 'black') - 0.1} b={col} x={1330} y={190} s={92} c="#ffffff">black and white</Pop>
      <Motes t={t} n={20} c="#fff2c0" o={0.45} r={3} />
    </g>
  );
};

/* 2  Tara wants that photograph again, in colour ... a hundred and twelve of a sandwich. */
const S2: React.FC<T> = ({t}) => {
  const col = wd(2, 'colour') - 0.2,
    cam = wd(2, 'camera') - 0.25,
    one = wd(2, 'one') - 0.55,
    hun = wd(2, 'hundred') - 0.75,
    last = wd(2, 'sandwich') - 0.1;
  const v = knock(fly(t, [[L(2) - 0.4, 760, 480, 1.18], [col, 830, 430, 1.42], [cam - 0.6, 800, 460, 1.36], [cam + 0.2, 640, 560, 1.75], [one, 560, 560, 2.3]]), t, cam + 0.42, 9);
  const f = pr(t, cam - 0.15, cam + 0.42, ei),
    [hx, hy] = spot('taraaim', 380, 1046, 800, 512, 246),
    land = t > cam + 0.42;
  const w = fly(t, [[hun, 960, 560, 1.9], [hun + 0.9, 960, 540, 1.0], [last, 960, 540, 1.0], [last + 0.6, 1560, 860, 1.85], [LE(2) + 0.7, 1575, 870, 2]]);
  const close = fly(t, [[one, 900, 540, 1.0], [hun + 0.2, 800, 470, 1.28]]);
  const roll = Math.max(0, 3 - Math.floor((t - one) / 0.2));
  return (
    <g>
      <Paint />
      {t < one + 0.02 && (
        <Room t={t} v={v}>
          <Framed id="s2o" x={OLD[0]} y={OLD[1]} w={PW} kind="wood"><OldPhoto t={t} id="s2o" /></Framed>
          {/* the photograph she can already see */}
          <g opacity={popIn(t, col - 0.4) > 0 ? 1 : 0}>
            <g transform={`translate(${NEW[0]} ${NEW[1]}) scale(${popIn(t, col - 0.4)}) translate(${-NEW[0]} ${-NEW[1]})`}>
              <rect x={NEW[0] - PW / 2} y={NEW[1] - PW * 0.28} width={PW} height={PW * 0.5625} rx={8} fill="#fff" opacity=".7" />
              <g transform={`translate(${NEW[0]} ${NEW[1]}) scale(${K}) translate(-960 -540)`}>
                <clipPath id="wish"><circle cx={960} cy={540} r={1150 * pr(t, col, col + 0.8)} /></clipPath>
                <clipPath id="wish2"><rect width={1920} height={1080} /></clipPath>
                <g clipPath="url(#wish2)"><g clipPath="url(#wish)"><Terrace t={t} v={{cx: 960, cy: 540, z: 1}} dusk={2} sun={470} id="wish" /></g></g>
              </g>
              <rect x={NEW[0] - PW / 2} y={NEW[1] - PW * 0.28} width={PW} height={PW * 0.5625} rx={8} fill="none" stroke={NAVY} strokeWidth={5} strokeDasharray="18 13" strokeDashoffset={-t * 26} />
            </g>
          </g>
          {!land && <CamSide x={mix(1010, hx, f)} y={mix(668, hy, f) - Math.sin(f * Math.PI) * 230} s={mix(0.46, 0.52, f)} a={f * 360} />}
          {land && <CamSide x={hx} y={hy + hop(t, cam + 0.42, -14, 0.3)} s={0.52} turn={t * 0.2} />}
          <Act t={t} id="taraaim" x={380} y={1046} gh={800} mood={land ? 'shock' : 'happy2'} lx={0.8} ly={land ? 0.4 : -0.5} a={land ? 2 * Math.exp(-(t - cam - 0.42) * 3) : 0} />
          {land && <Poof t={t} a={cam + 0.42} x={hx} y={hy + 40} r={70} n={9} c="#fff6dc" />}
        </Room>
      )}
      {t >= one && t < hun + 0.5 && (
        <g>
          <Room t={t} v={{cx: 900, cy: 300, z: 1.5}} />
          <Layer v={close}>
            <Glow x={960} y={520} r={760} c="#ffffff" o={0.8} />
            <CamBack x={1010} y={600} s={2.3} left={Math.max(1, roll)} a={sn(t, 3) * 1.2} />
            {/* her thumbs */}
            {[-1, 1].map((d) => (
              <g key={d} transform={`translate(${1010 + d * 505} ${650 + sn(t, 3, d * 0.2) * 5}) scale(${d} 1) rotate(${-8 + (d > 0 ? 9 * Math.exp(-Math.abs(t - one - 0.5) * 5) : 0)})`}>
                <path d="M330 520Q210 380 130 210Q90 90 -40 40Q-112 14 -108 -34Q-100 -84 -30 -74Q110 -50 190 60Q300 140 520 210L560 560Z" fill="#e2a273" stroke="#5a2e18" strokeWidth={9} strokeLinejoin="round" />
                <path d="M-92 -34Q-86 -62 -50 -56Q-20 -46 -22 -20Q-40 -2 -70 -10Q-92 -18 -92 -34Z" fill="#ffd3b8" stroke="#5a2e18" strokeWidth={4} />
                <path d="M96 92Q120 66 128 40" stroke="#b8754a" strokeWidth={7} fill="none" strokeLinecap="round" />
              </g>
            ))}
          </Layer>
          {roll <= 1 && <Point t={t} a={one + 0.45} b={hun + 0.3} x={proj(close, 730, 265)[0] - 90} y={proj(close, 730, 265)[1] - 60} dx={-250} dy={-10} s={62}>1 left</Point>}
        </g>
      )}
      {t >= hun && (
        <g opacity={pr(t, hun, hun + 0.25)}>
          <Room t={t} v={{cx: 900, cy: 330, z: 1.6}} />
          <Layer v={w}>
            {[...Array(112)].map((_, i) => {
              const c = i % 14,
                r = Math.floor(i / 14),
                p = popIn(t, hun + 0.05 + (c + r) * 0.035, 0.3);
              return p <= 0 ? null : (
                <g key={i} transform={`translate(${102 + c * 132} ${92 + r * 128}) rotate(${(rnd(i) - 0.5) * 7}) scale(${p})`}>
                  <rect x={-55} y={-50} width={116} height={112} fill="#4a3a5a" opacity=".2" />
                  <rect x={-58} y={-55} width={116} height={112} rx={4} fill="#fffdf8" stroke="#b9b4c8" strokeWidth={2} />
                  <rect x={-50} y={-47} width={100} height={80} fill={i === 111 ? '#8ec9ee' : ['#cdeaf8', '#ffe3cf', '#e3f3d3', '#ffd9de', '#e6ddfa'][Math.floor(rnd(i * 7) * 5)]} />
                  <g transform={`translate(0 -8) scale(${0.52 + rnd(i * 5) * 0.12})`}><Sandwich k={i} crumb={i === 111} /></g>
                </g>
              );
            })}
          </Layer>
          <Pop t={t} a={wd(2, 'twelve') - 0.35} b={last + 0.05} x={960} y={540} s={250} c={GOLD}>112</Pop>
        </g>
      )}
      <Motes t={t} n={16} c="#fff2c0" o={0.4} r={3} />
    </g>
  );
};

/* a cloud that has to stop as well */
const Puff: React.FC<{t: number; x: number; y: number; s?: number; a?: number; stop?: boolean}> = ({t, x, y, s = 1, a = 0, stop}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M-150 40Q-200 30 -180 -20Q-168 -58 -118 -50Q-100 -110 -36 -98Q8 -140 60 -98Q120 -104 128 -50Q184 -52 182 0Q184 42 140 42Z" fill="#fff" stroke="#8ab4dc" strokeWidth={6} strokeLinejoin="round" />
    <path d="M-150 38Q-60 10 20 26Q100 44 160 16Q160 42 140 42H-150Z" fill="#cfe6fa" />
    <g stroke={NAVY} strokeWidth={4} strokeLinecap="round" fill="none">
      {[-26, 26].map((d) => (stop ? <g key={d}><circle cx={d} cy={-34} r={13} fill="#fff" /><circle cx={d + sn(t, 1.4) * 5} cy={-33} r={6} fill={NAVY} /></g> : <path key={d} d={`M${d - 11} -34q11 10 22 0`} />))}
      <path d={stop ? 'M-7 -4a7 8 0 1 0 14 0a7 8 0 1 0 -14 0' : 'M-10 -8q10 9 20 0'} fill={stop ? NAVY : 'none'} />
    </g>
  </g>
);

/* 3  Noon. The sky is perfectly blue, so Tara lifts the camera. Wait ... It is not the sky. */
const S3: React.FC<T> = ({t}) => {
  const lift = wd(3, 'lifts') - 0.1,
    wait = wd(3, 'Wait') - 0.12,
    that = wd(3, 'That') - 0.1,
    not = wd(3, 'not') - 0.15;
  const v = knock(fly(t, [[L(3) - 0.4, 1000, 352, 1.45], [L(3) + 0.9, 980, 370, 1.3], [lift - 0.3, 780, 640, 1.2], [lift + 0.3, 740, 640, 1.3], [wait + 0.2, 880, 590, 1.36], [that - 0.1, 880, 580, 1.4], [that + 0.5, 960, 500, 1.06], [LE(3) + 0.6, 960, 490, 1.12]]), t, wait + 0.2, 14);
  const up = pr(t, lift, lift + 0.4, back),
    nx = mix(2150, 1230, pr(t, wait - 0.22, wait + 0.2, eo)),
    cx = 640 + (Math.min(t, wait + 0.15) - L(3)) * 150,
    skid = t > wait ? Math.exp(-(t - wait) * 3) : 0;
  const [hx, hy] = spot('taraaim', 650, 1040, 800, 512, 246),
    [bx, by] = spot('tarahuff', 650, 1040, 800, 378, 420);
  return (
    <g>
      <Paint />
      <Terrace t={t} v={v} sun={null} sky={
        <g>
          <Sun t={t} id="noon3" x={985} y={92} r={58} hue="Noon" />
          <Rays x={985} y={92} n={16} r={1700} c="#fffbd0" o={0.2} a={t * 5} />
          {skid > 0.02 && [0, 1, 2].map((i) => <path key={i} d={`M${cx - 330 - i * 30} ${250 + i * 28}h${70 + i * 20}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={skid} />)}
          <Puff t={t} x={cx} y={262} s={0.86} a={-skid * 16} stop={t > wait} />
        </g>
      }>
        {/* a clock on the wall post */}
        <path d="M1650 -60V130M1716 -60V130" stroke={NAVY} strokeWidth={6} />
        <Clock x={1683} y={212} r={98} h={12 - 0.18 * (1 - pr(t, L(3) - 0.3, L(3) + 0.3, back))} />
        {t < lift ? (
          <g>
            <Act t={t} id="tarahuff" x={650} y={1040} gh={800} mood="happy2" lx={0.4} ly={-0.8} />
            <path d={`M${bx - 34} ${by - 74}Q${bx - 38} ${by - 30} ${bx - 28} ${by}M${bx + 34} ${by - 74}Q${bx + 38} ${by - 30} ${bx + 28} ${by}`} stroke="#8a4c22" strokeWidth={6} fill="none" />
            <CamFront x={bx} y={by + 14} s={0.26} />
          </g>
        ) : (
          <g>
            <CamSide x={mix(bx, hx, up)} y={mix(by, hy, up) - 6} s={0.52} a={-13 * up} />
            <Act t={t} id="taraaim" x={650} y={1040} gh={800} mood={t > wait + 0.15 ? (t > not ? 'worry' : 'shock') : 'happy2'} lx={0.9} ly={t > that ? -0.6 : 0} a={t > wait ? -5 * Math.exp(-(t - wait) * 2.4) : 0} />
          </g>
        )}
        {t > wait - 0.25 && <Act t={t} id="naniwait" x={nx} y={1048} gh={800} mood={t > that ? 'sly' : 'calm'} lx={t > that + 0.5 ? -0.4 : -0.9} ly={t > that ? -0.4 : 0} a={-8 - 4 * Math.exp(-Math.max(0, t - wait) * 3)} />}
        {/* a sky, and the sky */}
        {[0, 1].map((i) => {
          const a = i ? not : that + 0.15,
            p = popIn(t, a, 0.4);
          return p <= 0 ? null : (
            <g key={i} transform={`translate(${i ? 742 : 330} ${212 + sn(t, 2.7, i * 0.4) * 6}) rotate(${i ? 3 : -3}) scale(${p * 0.94})`}>
              <rect x={-172} y={-122} width={360} height={270} rx={14} fill="#2b2440" opacity={0.2} />
              <rect x={-180} y={-132} width={360} height={270} rx={14} fill={i ? 'url(#pGold)' : '#fffdf8'} stroke={NAVY} strokeWidth={6} />
              <rect x={-156} y={-110} width={312} height={176} rx={6} fill={i ? '#fff8e6' : '#58b6f2'} stroke={NAVY} strokeWidth={4} />
              {i ? <Txt x={0} y={34 + sn(t, 1.4) * 4} s={150} c="#f0b93a">?</Txt> : <path d="M-90 30Q-120 20 -96 0Q-84 -30 -50 -18Q-24 -48 4 -16Q36 -20 34 10Q40 30 14 30Z" fill="#fff" opacity=".85" />}
              <Txt x={0} y={118} s={42} c={NAVY}>{i ? 'THE sky' : 'a sky'}</Txt>
            </g>
          );
        })}
      </Terrace>
    </g>
  );
};

/* what the camera sees, with its focus ring. f = 0 near, 1 far; both = everything is sharp */
const Finder: React.FC<{t: number; f: number; children: any; ok?: number}> = ({t, f, children, ok = 0}) => (
  <g>
    {children}
    <path d="M-20 -20H1940V1100H-20ZM120 60Q70 60 70 110V970Q70 1020 120 1020H1800Q1850 1020 1850 970V110Q1850 60 1800 60Z" fill="#fff" fillRule="evenodd" opacity=".55" />
    <rect x={70} y={60} width={1780} height={960} rx={50} fill="none" stroke={NAVY} strokeWidth={7} />
    <g stroke={NAVY} strokeWidth={5}>
      <path d="M260 1100Q960 760 1660 1100Z" fill="url(#pChrome)" />
      {[...Array(41)].map((_, i) => {
        const q = ((i / 41 + f * 0.23) % 1) * 2 - 1,
          x = 960 + q * 690;
        return <path key={i} d={`M${x} ${930 + q * q * 170 + 6}l${q * 26} 44`} stroke="#66789a" strokeWidth={8} />;
      })}
      <path d="M340 1100Q960 838 1580 1100Z" fill="#4a5578" />
    </g>
    {['near', '', '', 'far'].map((w, i) => {
      const g = (i / 3 - f) * 0.62,
        x = 960 + Math.sin(g) * 900,
        y = 1032 + (1 - Math.cos(g)) * 560;
      return w ? <Txt key={i} x={x} y={y} s={48} c={ok || Math.abs(i / 3 - f) < 0.2 ? '#ffe27a' : '#cfd8ee'}>{w}</Txt> : <circle key={i} cx={x} cy={y - 14} r={7} fill="#cfd8ee" />;
    })}
    <path d="M938 902L960 936L982 902Z" fill="#ef5b4c" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
const Corners: React.FC<{x: number; y: number; w: number; h: number; k: number; c?: string}> = ({x, y, w, h, k, c = '#37c765'}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${mix(1.25, 1, k)})`} opacity={cl(k)} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[NAVY, c].map((q, i) => (
        <path key={i} stroke={q} strokeWidth={i ? 9 : 18} d={`M${-w / 2} ${-h / 2 + 40}V${-h / 2}H${-w / 2 + 40}M${w / 2 - 40} ${-h / 2}H${w / 2}V${-h / 2 + 40}M${w / 2} ${h / 2 - 40}V${h / 2}H${w / 2 - 40}M${-w / 2 + 40} ${h / 2}H${-w / 2}V${h / 2 - 40}`} />
      ))}
    </g>
  );
/* a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}><circle cx={x} cy={y} r={p * 2200} /></clipPath>
      <g clipPath={p < 1 ? `url(#${id})` : undefined}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );

/* 4  So Tara practises ... and Nani is a cloud with pearls. */
const S4: React.FC<T> = ({t}) => {
  const makes = wd(4, 'Nani') - 1.05,
    n1 = wd(4, 'Nani') - 0.15,
    s2 = wd(4, 'sea', 2) - 0.25,
    cloud = wd(4, 'cloud') - 0.3,
    pearls = wd(4, 'pearls') - 0.1;
  const f = kf(t, [[makes, 0.7], [n1 - 0.1, 0.12], [n1 + 0.25, 0], [s2 - 0.1, 0], [s2 + 0.6, 1.08], [s2 + 0.85, 1]]),
    near = cl(1 - f * 1.6),
    far = cl(f * 1.6 - 0.6);
  const v = fly(t, [[L(4) - 0.4, 900, 660, 1.3], [makes + 0.2, 720, 660, 1.75]]),
    w = fly(t, [[makes, 960, 540, 1.0], [n1 + 0.4, 1000, 520, 1.1], [s2, 980, 520, 1.12], [s2 + 0.8, 900, 540, 1.02], [cloud, 940, 540, 1.04], [LE(4) + 0.5, 1130, 480, 1.3]]);
  const [hx, hy] = spot('taraaim', 520, 1040, 800, 512, 246),
    [ix, iy] = proj(v, hx - 40, hy - 20),
    k = popIn(t, cloud, 0.55),
    G = 1650,
    X = 1180,
    Y = 1720;
  const N = (px: number, py: number) => spot('nanisip', X, Y, G, px, py);
  const who = <Act t={t} id="nanisip" x={X} y={Y} gh={G} mood={t > n1 && t < s2 ? 'happy2' : 'calm'} lx={-0.7} sip={0} shade={false} cup={t < cloud} />;
  const U = G / 1306,
    [px, py] = N(272, 262),
    [cx, cy] = N(270, 420),
    [qx, qy] = N(150, 214),
    sip = pr(t, pearls, pearls + 0.4, back);
  return (
    <g>
      <Paint />
      <Terrace t={t} v={v}>
        <CamSide x={hx} y={hy} s={0.52} turn={t * 0.6} />
        <Act t={t} id="taraaim" x={520} y={1040} gh={800} mood="calm" lx={0.9} />
        <Act t={t} id="nanisip" x={1220} y={1040} gh={800} mood="calm" lx={-0.8} />
        <Gull t={t} x={1470} y={690} s={0.8} flip look={0.5} />
      </Terrace>
      <Iris id="i4" x={ix} y={iy} p={pr(t, makes, makes + 0.5, ei)}>
        <Finder t={t} f={f}>
          <Terrace t={t} v={w} soft={1 - far} d={0.5} sky={<g><Boat t={t} x={560} y={560} s={0.34} /><Corners x={560} y={534} w={230} h={150} k={pr(t, s2 + 0.6, s2 + 0.85) * far} /></g>} />
          <Pic id="terrace_blur" x={-96} y={-54} w={2112} op={(1 - far) * 0.35} />
          <Layer v={w}>
            {near < 1 && <g filter="url(#fSoft)" opacity={1}>{who}</g>}
            {near > 0 && <g opacity={near}>{who}</g>}
            {k > 0 && (
              <g>
                <g transform={`translate(${cx} ${cy}) scale(${k * U}) translate(0 ${sn(t, 2.2) * 6})`} filter="url(#fSoft2)">
                  <path d="M-250 350Q-360 350 -350 250Q-430 180 -330 110Q-370 0 -250 -10Q-260 -110 -150 -110Q-150 -140 -110 -160Q-150 -250 -90 -290Q-70 -370 10 -350Q90 -370 110 -290Q170 -240 120 -160Q200 -150 190 -70Q300 -80 300 20Q400 60 340 160Q420 240 320 300Q320 370 220 350Q150 400 60 360Q-30 410 -120 360Q-190 400 -250 350Z" fill="#fffdf6" stroke="#cfc6e4" strokeWidth={9} />
                  <path d="M-90 -285Q-70 -370 10 -350Q90 -370 110 -290Q60 -320 10 -300Q-40 -320 -90 -285Z" fill="#c9ccd8" />
                  <path d="M-150 -105Q-60 0 -20 130Q20 250 70 358Q130 384 190 356Q120 130 30 0Q-20 -90 -80 -140Z" fill="#ff9a90" opacity=".7" />
                  <path d="M-345 235Q-280 290 -200 250Q-120 310 -30 262Q60 312 150 256Q240 300 345 215Q380 270 320 300Q320 370 220 350Q150 400 60 360Q-30 410 -120 360Q-190 400 -250 350Q-350 350 -345 235Z" fill="#d6d0ee" opacity=".75" />
                </g>
                <g transform={`translate(${px} ${py}) scale(${U * k})`}>
                  {[...Array(13)].map((_, i) => {
                    const g = Math.PI * (0.06 + (0.88 * i) / 12);
                    return <circle key={i} cx={-Math.cos(g) * 80} cy={Math.sin(g) * 62 - 8} r={11 + 2 * Math.sin(g)} fill="url(#pPearl)" stroke="#6f6896" strokeWidth={2} />;
                  })}
                  <Spark x={-30} y={52} r={26 * Math.abs(sn(t, 0.9))} c="#fff" />
                </g>
                <Cup t={t} x={mix(qx, qx + 40, sip)} y={mix(qy, qy - 6, sip)} s={U * 1.25} a={sip * 34} />
              </g>
            )}
            <Corners x={N(255, 140)[0]} y={N(255, 160)[1]} w={430} h={330} k={pr(t, n1 + 0.1, n1 + 0.35) * near} />
          </Layer>
        </Finder>
        <Pop t={t} a={wd(4, 'soft') - 0.2} b={s2} x={480} y={250} s={100}>soft sea</Pop>
        <Pop t={t} a={pearls} x={470} y={215} s={92} c="#fff4e0">soft Nani</Pop>
      </Iris>
    </g>
  );
};

/* what Nani looks like on the screen at the back of the eye */
const Seen: React.FC<{t: number; id: string}> = ({t, id}) => (
  <g>
    <Terrace t={t} v={{cx: 960, cy: 540, z: 1}} id={id} />
    <Act t={t} id="nanisip" x={1000} y={1050} gh={960} mood="happy2" lx={-0.6} />
  </g>
);
/* 5  Your eye has the same problem ... and never mentions it. */
const S5: React.FC<T> = ({t}) => {
  const same = wd(5, 'same') - 0.35,
    thr = wd(5, 'problem') - 0.1,
    ret = wd(5, 'retina') - 0.55,
    up = wd(5, 'upside') - 0.1,
    sort = wd(5, 'sorts') - 0.15,
    never = wd(5, 'never') - 0.1;
  const G = 1900,
    [ex, ey] = spot('tarahuff', 960, 1830, G, 415, 160);
  const v = fly(t, [[L(5) - 0.4, 960, 430, 1.0], [same - 0.2, 985, 420, 1.12], [same + 0.6, ex, ey, 7]], 0.6),
    p = pr(t, same + 0.05, same + 0.6, ei);
  const d = fly(t, [[same + 0.1, 960, 540, 1.0], [thr + 0.7, 900, 540, 1.04], [ret, 1160, 520, 1.3], [ret + 0.6, 1470, 560, 5]]),
    q = pr(t, ret + 0.12, ret + 0.6, ei);
  const h = fly(t, [[ret, 960, 500, 1.3], [ret + 0.8, 960, 540, 1.02], [up + 0.6, 960, 520, 1.2], [sort, 960, 540, 1.06], [LE(5) + 0.6, 980, 560, 1.14]]);
  const EX = 1190, EY = 520, ES = 0.92,
    lx = EX + LX * ES,
    rx = EX + 262 * ES,
    k = pr(t, thr, thr + 0.9, eio);
  const top: P = [240, 318], bot: P = [240, 760],
    hit = (a: P): P => [rx, EY + ((a[1] - EY) / (a[0] - lx)) * (rx - lx)];
  const turn = 180 * (1 - pr(t, sort + 0.15, sort + 0.75, back)),
    bx = mix(2150, 1330, pr(t, sort - 0.55, sort, eo)) + (t > never ? 30 * pr(t, never, never + 0.5) : 0),
    hh = pr(t, sort - 0.05, sort + 0.15) * (1 - pr(t, sort + 0.85, sort + 1.1));
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Place id="terrace_blur" v={v} d={0.06} />
          <Layer v={v}>
            <Act t={t} id="tarahuff" x={960} y={1830} gh={G} mood="happy2" lx={0.1} shade={false} />
          </Layer>
        </g>
      )}
      <Iris id="i5" x={960} y={540} p={p} c="#ffb7a8">
        <Place id="eyehall" v={d} d={0.5} />
        <rect width={1920} height={1080} fill="#fff4ee" opacity=".45" />
        <Layer v={d}>
          <Act t={t} id="nanisip" x={240} y={760} gh={442} mood="calm" lx={0.2} flip />
          <EyeCut t={t} x={EX} y={EY} s={ES} tight={0.35} faces={false} rays={null} />
          {[[top, '#ff6a5c'], [bot, '#2b9dff']].map(([a, c]) => (
            <Beam key={c as string} pts={[a as P, [lx, EY], hit(a as P)]} c={c as string} w={11} k={k} t={t} />
          ))}
          <g opacity={pr(t, thr + 0.8, thr + 1.1)}>
            <Act t={t} id="nanisip" x={rx - 22} y={hit(bot)[1]} gh={(hit(top)[1] - hit(bot)[1])} a={180} shade={false} flip />
          </g>
        </Layer>
      </Iris>
      <Iris id="i5b" x={proj(d, rx, EY)[0]} y={proj(d, rx, EY)[1]} p={q} c="#ff9db0">
        <Place id="eyehall" v={h} d={1}>
          <clipPath id="screen"><ellipse cx={960} cy={500} rx={560} ry={392} /></clipPath>
          <Glow x={960} y={500} r={900} c="#ffffff" o={0.45} />
          <g clipPath="url(#screen)">
            <g transform={`translate(960 505) rotate(${turn}) scale(${0.74 * (1 + 0.55 * Math.sin((cl(turn, 0, 180) / 180) * Math.PI))}) translate(-960 -560)`}><Seen t={t} id="seen" /></g>
            <rect x={300} y={60} width={1320} height={900} fill="#ffb9a8" opacity=".12" />
          </g>
          <ellipse cx={960} cy={500} rx={560} ry={392} fill="none" stroke="#fff" strokeWidth={16} opacity=".8" />
          {t > sort - 0.6 && (
            <g>
              <Brain t={t} x={bx} y={1000} s={1.25} feel={t > never ? 'cool' : t > sort + 0.7 ? 'joy' : 'calm'} look={t > never ? 1 : -1} hands={hh} />
              {t > never && [0, 1].map((i) => {
                const z = (t * 0.7 + i * 0.5) % 1;
                return <g key={i} transform={`translate(${bx + 130 + z * 60 + i * 30} ${760 - z * 130})`} opacity={Math.sin(z * Math.PI)}><ellipse rx={13} ry={10} fill={NAVY} transform="rotate(-20)" /><path d="M11 -4V-52Q16 -34 32 -28" stroke={NAVY} strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
              })}
            </g>
          )}
        </Place>
      </Iris>
      <Pop t={t} a={wd(5, 'retina') - 0.1} b={sort} x={420} y={930} s={130} c={GOLD}>RETINA</Pop>
    </g>
  );
};

/* 6  A camera moves its lens. Your eye reshapes its own ... That is accommodation. */
const S6: React.FC<T> = ({t}) => {
  const cam = wd(6, 'moves') - 0.1,
    eye = wd(6, 'reshapes') - 0.75,
    re = wd(6, 'reshapes'),
    far = wd(6, 'far') - 0.35,
    relax = wd(6, 'relax'),
    thin = wd(6, 'thin') - 0.15,
    near = wd(6, 'near') - 0.25,
    tigh = wd(6, 'tighten') - 0.1,
    thick = wd(6, 'thick') - 0.15,
    acc = wd(6, 'accommodation') - 0.15;
  const tight = kf(t, [[re - 0.1, 0.3], [re + 0.25, 1], [re + 0.6, 0.05], [re + 0.95, 0.9], [far, 0.55], [relax - 0.1, 0.5], [relax + 0.5, 0], [tigh, 0], [tigh + 0.45, 0.85], [thick + 0.2, 1]]);
  const v = fly(t, [[L(6) - 0.4, -960, 540, 1.0], [cam + 0.5, -900, 540, 1.16], [eye, -880, 540, 1.14], [eye + 0.75, 1090, 540, 1.3], [far, 1050, 540, 1.24], [far + 0.6, 930, 550, 1.0], [relax - 0.6, 940, 550, 1.02], [relax - 0.1, 1100, 520, 1.62], [relax + 0.7, 1090, 520, 1.66], [thin + 0.15, 930, 550, 1.02], [near + 0.3, 930, 550, 1.0], [tigh - 0.1, 940, 550, 1.02], [tigh + 0.4, 1090, 520, 1.6], [thick - 0.2, 1090, 520, 1.62], [thick + 0.3, 930, 555, 1.0], [acc, 930, 560, 1.0], [LE(6) + 0.6, 940, 560, 1.08]]);
  const EX = 1240, EY = 520,
    lx = EX + LX,
    ry = 62,
    isFar = t < near;
  const kF = pr(t, far + 0.25, far + 0.9),
    kN = pr(t, near + 0.25, near + 0.8),
    fx = isFar ? mix(EX + 200, EX + 284, 1 - tight / 0.5) : mix(EX + 760, EX + 284, cl(tight)),
    WX = 330,
    obj: P = [WX + 206, EY],
    sharpFar = isFar ? 1 - tight / 0.5 : 1 - cl(tight * 1.6),
    sharpNear = isFar ? 0 : cl(tight * 1.25 - 0.25);
  // two rays: from far away they come in side by side, from near by they spread out
  const ray = (d: number): P[] => {
    const c: P = [EX - 316, EY + d * (isFar ? ry : 60)],
      l: P = [lx, EY + d * (isFar ? ry - 9 : 63)],
      s = (l[1] - EY) / (fx - l[0]),
      e: P = [EX + 284, EY + s * (fx - EX - 284)];
    return isFar ? [[WX + 60, EY + d * ry], c, l, e] : [obj, c, l, e];
  };
  const slide = sn(t - cam, 1.5) * 0.9 + 0.5;
  return (
    <g>
      <Paint />
      <Place id="eyehall" v={{...v, cx: t < eye + 0.4 ? 820 : 1040}} d={0.6} />
      <rect width={1920} height={1080} fill="#fff4ee" opacity=".22" />
      <Layer v={v}>
        {t < eye + 0.8 && (
          <g>
            <ellipse cx={-930} cy={846} rx={430} ry={26} fill="#7a3a5a" opacity=".22" />
            <rect x={-1240} y={800} width={940} height={36} rx={14} fill="url(#pGold)" stroke={NAVY} strokeWidth={7} />
            <CamSide x={-1010} y={560} s={3.1} out={slide} turn={slide * 0.4} />
            {/* the lens is a stiff piece of glass on a rail */}
            <g transform={`translate(${-560 + slide * 90} 560)`} stroke={NAVY} strokeWidth={7}>
              <path d="M0 210V250" strokeWidth={20} />
              <rect x={-34} y={238} width={68} height={30} rx={9} fill="url(#pGold)" />
              <path d="M0 -205Q76 0 0 205Q-76 0 0 -205Z" fill="url(#pLens)" />
              <path d="M-18 -90Q-30 0 -16 80" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
            </g>
            <path d={`M-650 890H-330M-650 890l34 -24M-650 890l34 24M-330 890l-34 -24M-330 890l-34 24`} stroke="#ef5b4c" strokeWidth={14} fill="none" strokeLinecap="round" />
          </g>
        )}
        {t > eye - 0.1 && (
          <g>
            {t > far && (
              <g transform={`translate(0 0) scale(1)`}>
                {/* what this eye is looking at: the sharp part changes over */}
                <clipPath id="win6"><circle cx={WX} cy={EY} r={270} /></clipPath>
                <circle cx={WX + 8} cy={EY + 16} r={286} fill="#7a3a5a" opacity=".2" />
                <circle cx={WX} cy={EY} r={286} fill="url(#pGold)" stroke={NAVY} strokeWidth={7} />
                <g clipPath="url(#win6)">
                  <g transform={`translate(${WX} ${EY}) scale(.72) translate(-960 -500)`}>
                    <Terrace t={t} v={{cx: 960, cy: 540, z: 1}} soft={1 - sharpFar} id="w6" sky={<g><g opacity={sharpFar}><Boat t={t} x={820} y={566} s={0.9} /></g>{sharpFar < 1 && <g filter="url(#fSoft2)" opacity={1 - sharpFar}><Boat t={t} x={820} y={566} s={0.9} /></g>}</g>} />
                  </g>
                  <g opacity={sharpNear}><Cup t={t} x={WX + 92} y={EY + 26} s={2.7} /></g>
                  {sharpNear < 1 && <g filter="url(#fSoft2)" opacity={1 - sharpNear}><Cup t={t} x={WX + 92} y={EY + 26} s={2.7} /></g>}
                </g>
                <circle cx={WX} cy={EY} r={270} fill="none" stroke={NAVY} strokeWidth={6} />
              </g>
            )}
            <EyeCut t={t} x={EX} y={EY} tight={tight} feel={t < far ? 'wow' : tight > 0.6 ? 'worry' : tight < 0.1 ? 'joy' : 'calm'} />
            {t > far && [-1, 1].map((d) => <Beam key={d} pts={ray(d)} c={isFar ? '#ffc21f' : '#ff7a3a'} w={9} k={isFar ? kF : kN} t={t} />)}
            {(isFar ? t > thin : t > thick + 0.1) && <Spark x={EX + 284} y={EY} r={34 + 10 * sn(t, 0.7)} c="#fff" />}
            <Note x={EX - 392} y={EY + 214} s={30} o={pr(t, far + 0.7, far + 1)}>cornea</Note>
            <Note x={EX - 38} y={EY + 118} s={30} o={pr(t, far + 0.7, far + 1)}>lens</Note>
            <Note x={EX + 176} y={EY - 128} s={30} o={pr(t, far + 0.7, far + 1)}>retina</Note>
          </g>
        )}
      </Layer>
      {t > re - 0.2 && t < far + 0.1 && <Pop t={t} a={re - 0.1} b={far + 0.1} x={400} y={300} s={110} c={GOLD}>stretch!</Pop>}
      <Point t={t} a={wd(6, 'ciliary') - 0.1} b={thin + 0.15} x={proj(v, lx + 10, EY - 205)[0]} y={proj(v, lx + 10, EY - 205)[1]} dx={-420} dy={-30} s={48}>ciliary muscles</Point>
      <Pop t={t} a={thin} b={near} x={960} y={965} s={118} c="#ffffff">thin: far</Pop>
      <Pop t={t} a={thick} b={acc + 0.05} x={960} y={965} s={118} c="#ffffff">thick: near</Pop>
      <Pop t={t} a={acc} x={960} y={960} s={128} c={GOLD}>ACCOMMODATION</Pop>
    </g>
  );
};

/* 7  Closer than about twenty-five centimetres, things blur ... Soon, she will need a longer arm. */
const S7: React.FC<T> = ({t}) => {
  const tw = wd(7, 'twenty-five') - 0.1,
    blur = wd(7, 'blur') - 0.25,
    age = wd(7, 'age') - 0.25,
    news = wd(7, 'newspaper') - 0.95,
    soon = wd(7, 'Soon') - 0.05,
    arm = wd(7, 'longer') + 0.1;
  const cm = kf(t, [[L(7) - 0.4, 56], [tw + 0.7, 27], [blur - 0.1, 26], [blur + 0.45, 11], [age, 9]]),
    X0 = 560,
    PX = 20,
    b = pr(cm, 26, 21, lin);
  const v = fly(t, [[L(7) - 0.4, 1120, 560, 1.04], [tw + 0.6, 1050, 590, 1.12], [blur + 0.5, 860, 580, 1.3], [age, 840, 580, 1.34]]),
    w = fly(t, [[age - 0.1, 960, 540, 1.7], [age + 0.7, 1010, 535, 2.0], [news, 1000, 530, 2.15]]),
    n = knock(fly(t, [[news, 860, 560, 1.32], [soon, 900, 560, 1.2], [soon + 0.5, 960, 545, 1.03], [LE(7) + 0.6, 1050, 560, 1.12]]), t, arm + 0.33, 10);
  const wob = t > age + 0.7 ? Math.sin((t - age - 0.7) * 40) * 0.05 * Math.exp(-(t - age - 0.7) * 1.2) : 0,
    tight = kf(t, [[age + 0.2, 0], [age + 1.0, 0.36], [age + 1.5, 0.3], [age + 2.0, 0.08]]) + wob;
  const NX = 1290,
    [hx, hy] = spot('naniwait', NX, 1046, 820, 60, 236),
    ext = pr(t, soon, arm - 0.1, ei) * 1000,
    back2 = pr(t, arm, arm + 0.35, eo);
  const paper = <Paper x={X0 + cm * PX} y={600 + Math.abs(sn(t, 0.5)) * -10 * (t < tw + 0.7 || t > blur ? 1 : 0)} s={1.05} a={sn(t, 0.5) * 2} />;
  return (
    <g>
      <Paint />
      {t < age + 0.4 && (
        <Table t={t} v={v}>
          {/* a ruler along the cloth, zero at the front of the eye */}
          <rect x={X0 - 40} y={806} width={1380} height={74} rx={10} fill="#8a90b8" opacity=".25" transform="translate(8 14)" />
          <rect x={X0 - 40} y={800} width={1380} height={72} rx={10} fill="#ffe08a" stroke={NAVY} strokeWidth={5} />
          <rect x={X0} y={803} width={25 * PX} height={66} fill="#ff8a78" opacity={0.7} />
          {[...Array(64)].map((_, i) => <rect key={i} x={X0 + i * PX - 1.5} y={802} width={i % 5 ? 3 : 5} height={i % 5 ? 16 : 28} fill={NAVY} />)}
          {[0, 10, 20, 30, 40, 50, 60].map((c) => <Txt key={c} x={X0 + c * PX} y={862} s={27} c={NAVY}>{c}</Txt>)}
          <g transform="translate(330 560) scale(-0.75 .75)"><EyeCut t={t} x={0} y={0} tight={cl(1.15 - cm / 60)} feel={b > 0.5 ? 'worry' : 'calm'} /></g>
          <g>
            {[-1, 1].map((d) => {
              const st = Math.sin(t * 13 + (d > 0 ? Math.PI : 0)) * (t < tw + 0.7 || t > blur ? 1 : 0);
              return <path key={d} d={`M${X0 + cm * PX + d * 44} 690L${X0 + cm * PX + d * 44 + st * 22} ${790 - Math.max(0, st) * 12}h-22`} stroke={NAVY} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
            })}
            {b < 1 && <g opacity={1 - b * 0.4}>{paper}</g>}
            {b > 0 && <g filter="url(#fSoft)" opacity={b}>{paper}</g>}
          </g>
          <g transform={`translate(${X0 + 25 * PX} 800) scale(${popIn(t, tw)})`}>
            <path d="M0 0V-472" stroke={NAVY} strokeWidth={13} strokeLinecap="round" />
            <path d={`M0 -472H250L${222 + sn(t, 0.9) * 6} -427L250 -382H0Z`} fill="#ef5b4c" stroke={NAVY} strokeWidth={7} strokeLinejoin="round" />
            <Txt x={112} y={-406} s={56}>25 cm</Txt>
          </g>
        </Table>
      )}
      {t >= age && t < news + 0.4 && (
        <g opacity={pr(t, age, age + 0.3)}>
          <Place id="eyehall" v={{cx: 760, cy: 420, z: 1.6}} d={1} />
          <rect width={1920} height={1080} fill="#fff4ee" opacity=".45" />
          <Layer v={w}>
            <EyeCut t={t} x={1150} y={540} tight={Math.max(0, tight)} faces={false} front={<LensGuy t={t} x={LX} y={0} tight={Math.max(0, tight)} feel="worry" old={1} />} />
            {t > age + 0.6 && [0, 1, 2].map((i) => <path key={i} d={`M${880 - i * 26} ${470 + i * 30}q-16 -12 -6 -28t-6 -28`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9 * Math.abs(sn(t, 0.7, i * 0.2))} />)}
          </Layer>
          <Pop t={t} a={age + 0.65} b={news + 0.1} x={1370} y={950} s={92} c="#ffffff">stiff with age</Pop>
        </g>
      )}
      {t >= news && (
        <g opacity={pr(t, news, news + 0.3)}>
          <Terrace t={t} v={n}>
            <Gull t={t} x={1500} y={690} s={0.85} look={-1} />
            {ext > 5 && <Tongs x0={hx - 16} x1={hx - ext} y={hy + 6} h={92} />}
            <Paper x={hx - 40 - ext} y={hy + 24} s={1.35} a={-4 + sn(t, 2.2) * 1.4} />
            {back2 > 0 && <Tongs x0={2060} x1={mix(2060, 1560, back2)} y={hy + 210} h={52} />}
            {back2 > 0 && <Paper x={mix(2200, 1530, back2)} y={hy + 230} s={1.25} a={6} />}
            <Act t={t} id="naniwait" x={NX} y={1046} gh={820} mood={back2 > 0.9 ? 'shock' : t > soon ? 'sly' : 'worry'} lx={back2 > 0.9 ? 0.9 : -1} ly={back2 > 0.9 ? 0.4 : 0.2} a={back2 > 0.9 ? -3 : 0} />
          </Terrace>
          <Pop t={t} a={wd(7, 'length') - 0.35} b={arm - 0.1} x={500} y={125} s={84}>arm's length</Pop>
        </g>
      )}
    </g>
  );
};

/* 8  So Nani stands far back, at the railing ... a stripe of seven colours across Nani's chin. */
const S8: React.FC<T> = ({t}) => {
  const rail = wd(8, 'railing'),
    sharp = wd(8, 'sharp') - 0.12,
    lift = wd(8, 'lifts') - 0.35,
    str = wd(8, 'stripe') - 0.75,
    chin = wd(8, 'chin') - 0.25;
  const q = pr(t, L(8) + 0.2, rail + 0.1, lin),
    st = cl(Math.floor(q * 6) / 6 + Math.min(1, ((q * 6) % 1) * 2.2) / 6),
    hopy = q > 0 && q < 1 ? Math.abs(Math.sin(q * 6 * Math.PI)) * 16 : 0;
  const v = fly(t, [[L(8) - 0.4, 960, 560, 1.02], [rail, 1000, 600, 1.12], [sharp, 1000, 620, 1.36], [lift, 1000, 620, 1.36], [lift + 0.4, 800, 600, 1.0], [str, 800, 600, 1.05]]);
  const far = pr(t, L(8) + 0.6, rail + 0.3);
  const c = fly(t, [[str, 960, 540, 1.0], [str + 0.8, 960, 560, 1.12], [chin - 0.3, 960, 570, 1.2], [chin + 0.3, 1060, 560, 1.12], [LE(8) + 0.6, 1060, 560, 1.16]]);
  const [hx, hy] = spot('taraaim', 380, 1160, 1080, 512, 246);
  const X = 900, Y = 2140, G = 2150, U = G / 1306,
    [fx, fy] = spot('nanipose', X, Y, G, 293, 214);
  const shy = pr(t, chin + 0.35, chin + 0.75);
  const nn = (
    <Act t={t} id="nanipose" x={mix(1120, 1000, st)} y={mix(1052, 926, st) - hopy} gh={mix(860, 440, st)} mood={t > sharp ? 'happy2' : 'calm'} lx={0} />
  );
  return (
    <g>
      <Paint />
      {t < str + 0.3 && (
        <g>
          <Finder t={t} f={mix(0.3, 0.62, far)} ok={t > sharp ? 1 : 0}>
            <Terrace t={t} v={v} soft={(1 - far) * 0.9} sky={<Boat t={t} x={620} y={562} s={0.34} />}>
              {nn}
              <Corners x={1000} y={720} w={260} h={420} k={pr(t, sharp, sharp + 0.25, back) * (t < lift + 0.2 ? 1 : 0)} />
              <Corners x={620} y={535} w={170} h={130} k={pr(t, sharp + 0.12, sharp + 0.37, back) * (t < lift + 0.2 ? 1 : 0)} />
            </Terrace>
          </Finder>
          {t > lift && (
            <g opacity={pr(t, lift, lift + 0.2)}>
              <Terrace t={t} v={v}>
                {nn}
                <g transform={`translate(${mix(-400, 0, pr(t, lift, lift + 0.4, eo))} 0)`}>
                  <CamSide x={hx} y={hy} s={0.7} />
                  <Act t={t} id="taraaim" x={380} y={1160} gh={1080} mood="happy2" lx={0.9} shade={false} />
                </g>
              </Terrace>
            </g>
          )}
          <Pop t={t} a={sharp + 0.1} b={lift + 0.1} x={960} y={190} s={104} c="#c9ffd0">both sharp</Pop>
        </g>
      )}
      {t > str && (
        <Iris id="i8" x={proj(v, 1000, 560)[0]} y={proj(v, 1000, 560)[1]} p={pr(t, str, str + 0.45, ei)} c="#fff">
          <Place id="terrace_blur" v={c} d={0.5} />
          <Layer v={c}>
            <Act t={t} id="nanipose" x={X} y={Y} gh={G} mood="calm" lx={sn(t, 3) * 0.3} shade={false} />
            <clipPath id="face8"><ellipse cx={spot('nanipose', X, Y, G, 296, 146)[0]} cy={spot('nanipose', X, Y, G, 296, 146)[1]} rx={66 * U} ry={88 * U} /></clipPath>
            {HUES.map(([k, col], i) => {
              const a = wd(8, 'stripe') - 0.3 + i * 0.05,
                y = fy + (3 - i) * 5.6 * U,
                p = pr(t, a, a + 0.3, eo);
              return (
                <g key={k}>
                  <path d={`M${-200} ${1330 + (3 - i) * 60}L${mix(-200, fx - 50 * U, p)} ${mix(1330 + (3 - i) * 60, y + 6 * U, p)}`} stroke={col} strokeWidth={9.4} opacity={0.42} strokeLinecap="round" />
                  <g clipPath="url(#face8)"><path d={`M${fx - 84 * U} ${y + 9 * U}Q${fx} ${y + 3 * U} ${fx - 84 * U + 168 * U * p} ${y - 7 * U}`} stroke={col} strokeWidth={6 * U} opacity={0.72} fill="none" /></g>
                </g>
              );
            })}
            <g transform={`translate(1600 ${mix(1240, 930, pr(t, str + 1.0, str + 1.5, back))})`}>
              <path d="M-240 6H700" stroke={NAVY} strokeWidth={42} strokeLinecap="round" />
              <path d="M-240 6H700" stroke="#fff" strokeWidth={30} strokeLinecap="round" />
              <Gull t={t} x={0} y={-12} s={3} flip look={1} shy={shy} />
            </g>
          </Layer>
        </Iris>
      )}
    </g>
  );
};

/* how far a colour has come along its path through the glass: 0 .. 1 */
const along = (pts: P[], k: number): [number, number, number] => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let u = cl(k) * seg.reduce((a, b) => a + b, 0);
  for (let i = 0; i < seg.length; i++) {
    if (u <= seg[i] || i === seg.length - 1) {
      const q = u / seg[i];
      return [mix(pts[i][0], pts[i + 1][0], q), mix(pts[i][1], pts[i + 1][1], q), (Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]) * 180) / Math.PI];
    }
    u -= seg[i];
  }
  return [0, 0, 0];
};
const White: React.FC<{t: number; a: P; b: P; k: number; w?: number; o?: number}> = ({t, a, b, k, w = 22, o = 1}) =>
  k <= 0 ? null : (
    <g opacity={o} strokeLinecap="round">
      <path d={`M${a[0]} ${a[1]}L${mix(a[0], b[0], k)} ${mix(a[1], b[1], k)}`} stroke="#ffd84a" strokeWidth={w * 2.1} opacity={0.5} />
      <path d={`M${a[0]} ${a[1]}L${mix(a[0], b[0], k)} ${mix(a[1], b[1], k)}`} stroke="#fff" strokeWidth={w} />
      <path d={`M${a[0]} ${a[1]}L${mix(a[0], b[0], k)} ${mix(a[1], b[1], k)}`} stroke="#fff3b8" strokeWidth={w * 0.5} strokeDasharray="30 90" strokeDashoffset={-t * 420} />
    </g>
  );

/* 9  The culprit is a glass prism ... violet, indigo, blue, green, yellow, orange and red come out. */
const S9: React.FC<T> = ({t}) => {
  const pris = wd(9, 'prism') - 0.1,
    nap = wd(9, 'napkins'),
    white = wd(9, 'white') - 0.35,
    goes = wd(9, 'goes'),
    tri: Tri = {ax: 860, ay: 400, w: 122, h: 316},
    from: P = [-160, 402],
    TY = 838;
  const says = HUES.map(([k]) => wd(9, k) - 0.12);
  const v = fly(t, [[L(9) - 0.4, 1470, 520, 1.6], [L(9) + 0.25, 1400, 600, 1.5], [pris, 880, 570, 1.52], [nap + 0.2, 850, 620, 1.55], [white, 800, 560, 1.2], [says[0], 1010, 600, 1.16], [says[3], 1110, 640, 1.2], [LE(9) + 0.6, 1210, 690, 1.3]]);
  const off = pr(t, nap - 0.1, nap + 0.4),
    k = t < white ? 1 : pr(t, white, goes + 0.2, lin),
    wo = t < white ? 1 - off : 1;
  const rays = INDEX.map((n) => trace(tri, from, 0.5, n));
  const land = rays.map((r): P => {
    const y = TY;
    return [r[2][0] + (y - r[2][1]) / Math.tan(r[3]), y];
  });
  const esc = pr(t, says[1], says[1] + 2.6, ei),
    peek = pr(t, nap + 0.3, nap + 0.8, back);
  const napkin = (y: number, c: string, i: number) => (
    <g key={i}>
      <path d={`M${668 + i * 5} ${y}L${1052 - i * 4} ${y - 2}Q${1066 - i * 4} ${y + 10} ${1056 - i * 4} ${y + 22}L${664 + i * 5} ${y + 24}Q${654 + i * 5} ${y + 12} ${668 + i * 5} ${y}Z`} fill={c} stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${676 + i * 5} ${y + 13}H${1046 - i * 4}`} stroke="#fff" strokeWidth={4} opacity=".7" />
    </g>
  );
  return (
    <g>
      <Paint />
      <Table t={t} v={v}>
        {/* a silver tray: it threw the colours up at Nani's chin */}
        <g strokeLinejoin="round">
          <ellipse cx={1220} cy={TY + 22} rx={258} ry={42} fill="#5a6aa8" opacity=".25" />
          <ellipse cx={1216} cy={TY + 6} rx={252} ry={42} fill="#8fa0b2" stroke={NAVY} strokeWidth={5} />
          <ellipse cx={1216} cy={TY} rx={252} ry={42} fill="url(#pChrome)" stroke={NAVY} strokeWidth={5} />
          <ellipse cx={1216} cy={TY} rx={222} ry={32} fill="#eef5fb" stroke="#8fa0b2" strokeWidth={3} />
        </g>
        <ellipse cx={870} cy={792} rx={250} ry={22} fill="#5a6aa8" opacity=".28" />
        {/* one napkin has had enough */}
        {t > nap && (
          <g transform={`translate(${mix(0, -150, peek) - esc * 900} ${-Math.abs(Math.sin(t * 16)) * 12 * (esc > 0 ? 1 : 0) + peek * 60}) `}>
            {[-1, 1].map((d) => <path key={d} d={`M${760 + d * 50} 770l${Math.sin(t * 16 + d) * 18 * (esc > 0 ? 1 : 0)} 38h-18`} stroke={NAVY} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
            <path d="M668 716L850 714Q864 740 854 772L664 774Q652 742 668 716Z" fill="#ffb5a8" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
            <path d="M676 730H846" stroke="#fff" strokeWidth={4} opacity=".8" />
            {[-1, 1].map((d) => (
              <g key={d}>
                <circle cx={730 + d * 17} cy={748} r={11} fill="#fff" stroke={NAVY} strokeWidth={3} />
                <circle cx={730 + d * 17 + (esc > 0 ? -4 : 4)} cy={748} r={5} fill={NAVY} />
              </g>
            ))}
          </g>
        )}
        {napkin(764, '#fff6df', 0)}
        {napkin(740, '#ffcf7a', 1)}
        {napkin(716, '#fff6df', 2)}
        {/* light in, seven colours out */}
        <White t={t} a={from} b={rays[3][1]} k={k} o={wo} />
        {rays.map((r, i) => {
          const a = says[i],
            first = t < white,
            q = first ? 1 : pr(t, a, a + 0.3, eo);
          return (
            <g key={i} opacity={first ? 1 - off : 1}>
              <Beam pts={[r[1], r[2], land[i]]} c={HUES[i][1]} w={11} k={q} t={first ? undefined : t} />
              {first && <Beam pts={[land[i], [land[i][0] + 700, TY - 700 * Math.tan(r[3])]]} c={HUES[i][1]} w={11} o={0.6} />}
            </g>
          );
        })}
        <Prism t={t} p={tri} />
        {t < white + 0.2 && <Sparks t={t} n={7} x={760} y={390} w={230} h={300} c="#fff" r={20} />}
        {HUES.map((_, i) => {
          const a = says[i],
            q = pr(t, a + 0.02, a + 0.3, lin),
            j = pr(t, a + 0.3, a + 0.68),
            [bx, by] = along([rays[i][2], land[i]], q),
            X = 1010 + i * 98,
            Y = 986;
          return t < a ? null : (
            <Hue key={i} t={t} i={i} x={mix(bx, X, j)} y={mix(by + 18, Y, j) - Math.sin(j * Math.PI) * 120} s={mix(0.7, 1.32, Math.max(j, q * 0.3))} a={j > 0 && j < 1 ? j * 360 : 0} feel={j < 1 ? 'wow' : i === 0 && t < a + 1.8 ? 'dizzy' : i === 6 ? 'cool' : 'joy'} hat={i === 6 ? pr(t, a + 0.8, a + 1.1, back) : 0} />
          );
        })}
      </Table>
      <Note x={420} y={985} s={30} o={pr(t, says[0], says[0] + 0.3)}>spread drawn bigger</Note>
      <Pop t={t} a={pris} b={white - 0.1} x={1340} y={250} s={130} c={GOLD}>PRISM</Pop>
    </g>
  );
};

/* 10  The glass bends red the least and violet the most ... seven colours, sharing one taxi. */
const S10: React.FC<T> = ({t}) => {
  const red = wd(10, 'red') - 0.15,
    vio = wd(10, 'violet') - 0.15,
    fan = wd(10, 'fan') - 0.2,
    disp = wd(10, 'dispersion') - 0.2,
    wh = wd(10, 'White') - 0.15,
    sev = wd(10, 'seven') - 0.35,
    taxi = wd(10, 'taxi') - 0.05;
  const tri: Tri = {ax: 700, ay: 250, w: 246, h: 640},
    from: P = [-220, 860],
    FAR = 940;
  const back1 = 1 - pr(t, wh, wh + 0.9, ei);
  const v = fly(t, [[L(10) - 0.4, 560, 560, 1.25], [red, 760, 560, 1.12], [red + 0.6, 1160, 540, 1.3], [vio - 0.2, 1160, 560, 1.3], [vio + 0.6, 1120, 620, 1.3], [fan, 1060, 600, 1.12], [fan + 0.6, 960, 560, 1.0], [wh, 960, 560, 1.02], [wh + 0.9, 760, 600, 1.12], [sev, 900, 680, 1.12], [sev + 0.7, 960, 760, 1.42], [LE(10) + 0.6, 970, 770, 1.56]]);
  const when = [vio, fan + 0.24, fan + 0.16, fan + 0.08, fan, fan + 0.08, red];
  const X = mix(-700, 960, pr(t, sev - 1.1, sev, eo)),
    Y = 1000,
    get = (i: number) => sev + 0.05 + SEAT.indexOf(i) * 0.17,
    aboard = (i: number) => pr(t, get(i) + 0.22, get(i) + 0.42, back);
  const rays = INDEX.map((n) => trace(tri, from, 0.47, 1.538 + (n - 1.538) * 1.5)),
    [, A] = rays[3];
  const dir = Math.atan2(A[1] - from[1], A[0] - from[0]);
  return (
    <g>
      <Paint />
      <Place id="prismhall" v={v} d={1}>
        {t < sev + 0.4 && (
          <g opacity={1 - pr(t, sev, sev + 0.4)}>
            <White t={t} a={from} b={A} k={pr(t, L(10) - 0.35, L(10) + 0.35, lin) * back1} w={30} />
            {/* where the light would have gone without the glass */}
            <path d={`M${A[0]} ${A[1]}L${A[0] + Math.cos(dir) * 1160 * pr(t, L(10) + 0.4, red)} ${A[1] + Math.sin(dir) * 1160 * pr(t, L(10) + 0.4, red)}`} stroke="#fff" strokeWidth={9} strokeDasharray="6 22" strokeLinecap="round" opacity={back1} />
            <path d={`M${A[0]} ${A[1]}L${A[0] + Math.cos(dir) * 1160 * pr(t, L(10) + 0.4, red)} ${A[1] + Math.sin(dir) * 1160 * pr(t, L(10) + 0.4, red)}`} stroke={NAVY} strokeWidth={4} strokeDasharray="6 22" strokeLinecap="round" opacity={back1 * 0.7} />
            {rays.map((r, i) => {
              const end: P = [r[2][0] + Math.cos(r[3]) * FAR, r[2][1] + Math.sin(r[3]) * FAR],
                k = pr(t, when[i], when[i] + 0.75, lin) * back1;
              return <Beam key={i} pts={[r[1], r[2], end]} c={HUES[i][1]} w={17} k={k} t={t} />;
            })}
            <Prism t={t} p={tri} />
            {rays.map((r, i) => {
              const d = [900, 700, 500, 900, 700, 500, 900][i],
                end: P = [r[2][0] + Math.cos(r[3]) * d, r[2][1] + Math.sin(r[3]) * d],
                k = pr(t, when[i], when[i] + 0.75, lin) * back1,
                [x, y, a] = along([r[1], r[2], end], k);
              return k <= 0.02 ? null : <Hue key={i} t={t} i={i} x={x} y={y + 4} a={a * 0.8 + (i === 0 && t < vio + 0.8 ? pr(t, vio + 0.3, vio + 0.7) * 360 : 0)} s={1.3} feel={t > wh ? 'wow' : i === 0 ? 'dizzy' : i === 6 ? 'cool' : 'joy'} look={0.6} flip={t > wh} hat={i === 6 ? pr(t, red + 0.9, red + 1.2, back) * (1 - pr(t, vio - 0.2, vio)) : 0} />;
            })}
          </g>
        )}
        {t > sev - 1.15 && (
          <g>
            <Taxi t={t} id="s10" x={X} y={Y} s={1.02} roll={X} go={t < sev ? 1 : 0.15} door={pr(t, sev - 0.1, sev + 0.1) * (1 - pr(t, taxi - 0.12, taxi + 0.05, ei))} inside={aboard} feel={(i) => (i === 0 ? 'worry' : i === 2 ? 'wow' : i === 6 ? 'cool' : 'joy')} look={0} />
            {HUES.map((_, i) => {
              const g = get(i),
                q = pr(t, g - 0.35, g, lin),
                j = pr(t, g, g + 0.26, lin);
              return t > g + 0.26 || t < g - 0.35 ? null : <Hue key={i} t={t} i={i} x={mix(mix(160, 700, q), X - 100, j)} y={mix(1010, 900, j) - Math.sin(j * Math.PI) * 150} s={mix(1.2, 0.8, j)} go={1} pace={4} feel="wow" look={1} />;
            })}
            {t > taxi && <Sparks t={t} n={12} x={X - 420} y={600} w={840} h={320} c="#ffffff" r={26} />}
          </g>
        )}
      </Place>
      <Pop t={t} a={red + 0.5} b={vio - 0.05} x={960} y={150} s={92} c="#ffb0a2">red: least</Pop>
      <Pop t={t} a={vio + 0.45} b={fan} x={960} y={150} s={92} c="#e2bcff">violet: most</Pop>
      <Pop t={t} a={disp} b={wh + 0.35} x={960} y={150} s={140} c={GOLD}>DISPERSION</Pop>
      <Note x={400} y={1000} s={30} o={pr(t, vio, vio + 0.3) * (1 - pr(t, wh, wh + 0.3))}>spread drawn bigger</Note>
    </g>
  );
};

/* the air above the cloud road, full of molecules */
const PEARLS: [number, number, number][] = [[560, 300, 46], [820, 180, 40], [1060, 360, 52], [1330, 210, 44], [1560, 400, 50], [760, 520, 48], [1240, 560, 46], [420, 560, 40], [1700, 180, 36], [980, 660, 36], [1480, 660, 40], [260, 330, 38]];
const Air: React.FC<{t: number; v: View; hits?: [number, number][]; gone?: number; children?: any; id?: string}> = ({t, v, hits = [], gone = 0, children, id = 'skyroad'}) => (
  <g>
    <Place id={id} v={v} d={1}>
      <Rays x={960} y={-200} n={14} r={1500} c="#ffffff" o={0.1} a={t * 3} />
      {PEARLS.map(([x, y, r], i) => {
        const h = hits.filter(([k, a]) => k === i && t >= a && t < a + 0.5).map(([, a]) => 1 - (t - a) / 0.5)[0] || 0;
        return <Pearl key={i} t={t} x={x + sn(t, 5 + (i % 3), i * 0.3) * 9} y={y + sn(t, 4 + (i % 4), i * 0.2) * 10} r={r * (1 - gone)} hit={h} />;
      })}
      {children}
    </Place>
  </g>
);
/* a blue one, thrown from molecule to molecule */
const Ping: React.FC<{t: number; a: number; path: P[]; step?: number; s?: number; seed?: number}> = ({t, a, path, step = 0.24, s = 0.95, seed = 0}) => {
  const u = (t - a) / step;
  if (u < 0 || u >= path.length - 1) return null;
  const i = Math.floor(u),
    q = u - i,
    p0 = path[i],
    p1 = path[i + 1];
  const tail = [...path.slice(0, i + 1), [mix(p0[0], p1[0], q), mix(p0[1], p1[1], q)] as P].slice(-4);
  return (
    <g>
      <path d={'M' + tail.map((p) => p.join(' ')).join('L')} stroke="#bfe8ff" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity=".75" />
      <Hue t={t + seed} i={2} x={mix(p0[0], p1[0], q)} y={mix(p0[1], p1[1], q) + 42} s={s} a={t * 620 + seed * 90} feel="wow" />
    </g>
  );
};
/** red and its neighbours stroll through, and the molecules let them; the same walk goes on into the next scene */
const Strollers: React.FC<{t: number}> = ({t}) => {
  const a = wd(11, 'mostly') - 0.2,
    red = wd(11, 'red'),
    walk = 260 + Math.max(0, t - a) * 330;
  if (t < a - 0.3) return null;
  return (
    <g>
      {[600, 900, 1240, 1560].map((x, i) => {
        const near = Math.exp(-(((walk - 40 - x) / 190) ** 2));
        return <Pearl key={x} t={t} x={x + near * 30} y={770 - near * 235 + sn(t, 3, i * 0.3) * 6} r={44} o={pr(t, a - 0.3, a)} />;
      })}
      <Hue t={t} i={6} x={walk} y={866} s={2} go={0.75} pace={1.7} feel="cool" look={0.7} pockets hat={pr(t, red, red + 0.3, back) * (1 - pr(t, red + 0.9, red + 1.2))} />
      {[0, 1, 2].map((i) => <Hue key={i} t={t} i={[5, 4, 3][i]} x={walk - 330 - i * 190} y={858} s={1.5} go={0.8} pace={1.9} feel="calm" look={0.7} />)}
    </g>
  );
};
/** many blue ones, each knocked off two molecules and away in its own direction */
const Blues: React.FC<{t: number; a: number; n: number}> = ({t, a, n}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const p = at3((i * 5) % 12),
        q = at3((i * 5 + 3 + (i % 3)) % 12),
        g = i * 2.4;
      return <Ping key={i} t={t} a={a + i * 0.11} step={0.4} path={[p, q, [q[0] + Math.cos(g) * 1300, q[1] + Math.sin(g) * 1300]]} s={1.2 + 0.4 * rnd(i)} seed={i} />;
    })}
  </g>
);
const at3 = (i: number): P => [PEARLS[i][0], PEARLS[i][1]];

/* 11  Then who painted the sky only blue? The air did ... That is scattering. */
const S11: React.FC<T> = ({t}) => {
  const paint = wd(11, 'painted') - 0.35,
    air = wd(11, 'air') - 0.5,
    mol = wd(11, 'molecules') - 0.1,
    wav = wd(11, 'waves') - 0.45,
    mostly = wd(11, 'mostly') - 0.2,
    red = wd(11, 'red'),
    knk = wd(11, 'knock') - 0.12,
    sca = wd(11, 'scattering') - 0.3;
  const q = pr(t, paint - 0.2, air - 0.1, lin),
    rows = 3,
    row = Math.min(rows - 1, Math.floor(q * rows)),
    f = q * rows - row,
    dir = row % 2 ? -1 : 1,
    rx = row % 2 ? mix(1840, 120, f) : mix(120, 1840, f),
    ry = 76 + row * 178;
  const v = fly(t, [[L(11) - 0.4, 960, 500, 1.02], [air - 0.3, 960, 470, 1.1], [air + 0.15, 1500, 352, 1.4]]),
    p = pr(t, air + 0.05, air + 0.6, ei);
  const w = fly(t, [[air, 1000, 420, 1.6], [mol, 1010, 420, 1.42], [wav, 960, 470, 1.12], [wav + 0.7, 960, 520, 1.05], [mostly, 700, 640, 1.3], [red + 0.6, 1000, 660, 1.4], [knk - 0.1, 1080, 600, 1.26], [knk + 0.5, 1000, 500, 1.06], [LE(11) + 0.4, 960, 500, 1.0]]);
  const wave = (len: number, amp: number, y: number, ph: number) => 'M' + [...Array(130)].map((_, i) => `${-120 + i * 17} ${y + Math.sin(((-120 + i * 17) / len - t * 1.1 + ph) * Math.PI * 2) * amp}`).join('L');
  const wo = pr(t, wav - 0.1, wav + 0.3) * (1 - pr(t, mostly - 0.2, mostly + 0.2));
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Terrace t={t} v={v} sky={
          <g>
            <clipPath id="skyonly"><rect x={-96} y={-54} width={2240} height={HZ + 54} /></clipPath>
            <g clipPath="url(#skyonly)">
              {/* the part that is not painted yet is blank */}
              {q < 1 && <path d={`M-96 ${ry + 90}H${2016}V${HZ}H-96Z M${dir > 0 ? rx : -96} ${ry - 100}H${dir > 0 ? 2016 : rx}V${ry + 91}H${dir > 0 ? rx : -96}Z`} fill="#fffdf6" opacity=".9" />}
              {[...Array(row + 1)].map((_, i) => <path key={i} d={i < row ? `M-100 ${60 + i * 180}H2130` : `M${dir > 0 ? -100 : 2130} ${ry}H${rx}`} stroke="#3fa9f5" strokeWidth={196} opacity={0.32} />)}
            </g>
            <g transform={`translate(${rx} ${ry})`} stroke={NAVY} strokeLinejoin="round">
              <path d={`M0 0V-120H150V-10`} fill="none" strokeWidth={22} /><path d={`M0 0V-120H150V-10`} fill="none" stroke="#c6d2dd" strokeWidth={11} />
              <rect x={-36} y={-100} width={72} height={200} rx={26} fill="#2b9dff" strokeWidth={7} />
              <path d={`M-18 -74V${60}`} stroke="#bfe8ff" strokeWidth={9} strokeLinecap="round" />
              <rect x={132} y={-24} width={36} height={130} rx={14} fill="#ef5b4c" strokeWidth={6} />
              {[[118, 96, 30], [182, 92, 32], [150, 130, 38], [214, 138, 24], [92, 146, 24]].map(([a, b, r], i) => <Pearl key={i} t={t} x={a} y={b + sn(t, 0.8, i * 0.2) * 5} r={r} />)}
              {[-1, 1].map((d) => <circle key={d} cx={150 + d * 12} cy={126} r={5} fill={NAVY} stroke="none" />)}
              <path d="M140 142q10 9 20 0" fill="none" strokeWidth={4} strokeLinecap="round" />
              <path d="M112 104Q120 72 158 78Q196 84 188 106Q150 92 112 104Z" fill="#d83a4a" strokeWidth={5} /><path d="M152 78v-12" strokeWidth={6} />
            </g>
          </g>
        }>
          <Act t={t} id="tarahuff" x={640} y={1046} gh={760} mood="shock" lx={(rx - 640) / 900} ly={-0.9} />
          <Act t={t} id="nanipose" x={1130} y={1046} gh={760} mood="sly" lx={(rx - 1130) / 900} ly={-0.9} />
        </Terrace>
      )}
      <Iris id="i11" x={proj(v, 1700, 420)[0]} y={300} p={p}>
        <Air t={t} v={w} gone={0.6 * wo} hits={[[7, knk + 0.02], [5, knk + 0.24], [2, knk + 0.48], [1, knk + 0.72], [3, knk + 0.96], [6, knk + 1.2], [4, knk + 0.8], [0, knk + 0.7]]}>
          {wo > 0 && (
            <g opacity={wo} fill="none" strokeLinecap="round">
              <path d={wave(640, 96, 420, 0)} stroke="#fff" strokeWidth={34} opacity=".55" /><path d={wave(640, 96, 420, 0)} stroke="#f23f3d" strokeWidth={18} />
              <path d={wave(400, 78, 640, 0.3)} stroke="#fff" strokeWidth={34} opacity=".55" /><path d={wave(400, 78, 640, 0.3)} stroke="#1f7df0" strokeWidth={18} />
            </g>
          )}
          <Strollers t={t} />
          <Ping t={t} a={knk - 0.22} path={[[60, 760], at3(7), at3(5), at3(2), at3(1), at3(3), at3(6), [1980, 900]]} s={1.5} />
          <Blues t={t} a={knk + 0.4} n={26} />
        </Air>
        <Point t={t} a={mol} b={wav} x={proj(w, 1060, 360)[0]} y={proj(w, 1060, 360)[1]} dx={330} dy={170} s={54}>air molecules</Point>
        <Pop t={t} a={wav} b={mostly} x={960} y={150} s={92}>waves of light</Pop>
        <Note x={330} y={1000} s={30} o={pr(t, mol, mol + 0.3) * (1 - pr(t, sca - 0.2, sca))}>molecules not to scale</Note>
        <Pop t={t} a={sca} x={960} y={150} s={150} c={GOLD}>SCATTERING</Pop>
      </Iris>
    </g>
  );
};

/* 12  So blue tumbles out of the taxi ... the sky would be black, in the middle of lunch. */
const S12: React.FC<T> = ({t}) => {
  const tum = wd(12, 'tumbles') - 0.3,
    rea = wd(12, 'reaches') - 0.2,
    no = wd(12, 'no') - 0.05,
    blk = wd(12, 'black') - 0.12,
    lun = wd(12, 'lunch') - 0.2;
  const v = fly(t, [[L(12) - 0.4, 960, 500, 1.0], [tum - 0.1, 880, 640, 1.2], [rea - 0.1, 900, 600, 1.26]]),
    w = knock(fly(t, [[rea, 960, 470, 1.18], [rea + 1.2, 960, 540, 1.03], [no, 960, 530, 1.05], [blk, 960, 500, 1.1], [blk + 0.3, 960, 540, 1.0], [lun, 1010, 560, 1.12], [LE(12) + 0.6, 1100, 590, 1.32]]), t, blk, 8),
    p = pr(t, rea - 0.25, rea + 0.3, ei);
  const X = mix(-560, 760, pr(t, L(12) - 0.5, tum, eo)) + Math.max(0, t - tum) * 60,
    door = pr(t, tum - 0.1, tum + 0.12, back);
  const outs = [...Array(9)].map((_, i) => tum + i * 0.24);
  const dark = pr(t, blk, blk + 0.25),
    helm = popIn(t, blk + 0.3, 0.4);
  const from: P[] = [[150, 80], [420, 40], [690, 110], [960, 30], [1230, 110], [1420, 90], [1770, 100], [250, 300], [1660, 310], [560, 290], [1380, 300]],
    TX = 640, NX = 1330,
    [ex, ey] = spot('tarahuff', TX, 1046, 760, 378, 160),
    [nx, ny] = spot('nanisip', NX, 1046, 780, 262, 130),
    cln = Math.max(0, sn(t - lun, 0.7)) * pr(t, lun - 0.1, lun + 0.1);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Air t={t} v={v} hits={outs.flatMap((a, i): [number, number][] => [[[5, 2, 6, 7, 9][i % 5], a + 0.36]])}>
          <Strollers t={t} />
          <Blues t={t} a={wd(11, 'knock') + 0.28} n={26} />
          <Taxi t={t} id="s12" x={X} y={930} s={1.05} roll={X * 1.2} go={1} door={door} inside={(i) => (i === 2 ? (t > tum && t < tum + 2.2 ? 0 : 1) : 1)} feel={(i) => (i === 2 ? 'worry' : i === 6 ? 'cool' : i === 0 ? 'worry' : 'wow')} look={-0.7} />
          {outs.map((a, i) => {
            const hit = at3([5, 2, 6, 7, 9][i % 5]),
              g = i * 2.4;
            return <Ping key={i} t={t} a={a} step={0.36} path={[[X - 130, 860], hit, [hit[0] + Math.cos(g) * 1500, hit[1] + Math.sin(g) * 1500]]} s={1.35} seed={i} />;
          })}
        </Air>
      )}
      <Iris id="i12" x={960} y={360} p={p}>
        <Terrace t={t} v={w} sky={
          <g>
            <Sun t={t} id="n12" x={1520} y={96} r={52} hue="Noon" glow={1 - dark * 0.6} />
            {dark > 0 && (
              <g opacity={dark}>
                <clipPath id="sky12"><rect x={-96} y={-54} width={2112} height={HZ + 54} /></clipPath>
                <g clipPath="url(#sky12)">
                  <g filter="url(#fSky)"><Pic id="terrace" x={-96} y={-54} w={2112} /></g>
                </g>
                {[...Array(110)].map((_, i) => {
                  const x = 130 + rnd(i * 1.7) * 1620, y = -30 + rnd(i * 3.1) * 540, r = 2 + rnd(i * 5) * 5;
                  return i % 6 ? <circle key={i} cx={x} cy={y} r={r * 0.8} fill="#fff" opacity={0.5 + 0.5 * Math.abs(sn(t, 2, rnd(i)))} /> : <Spark key={i} x={x} y={y} r={r * 3.4} c="#eaf2ff" />;
                })}
                <circle cx={1520} cy={96} r={52} fill="#fff" />
                <Glow x={1520} y={96} r={170} c="#ffffff" o={0.8} />
              </g>
            )}
          </g>
        }>
          {/* blue comes from every part of the sky, straight to the eye */}
          {t < no + 0.4 && from.map(([x, y], i) => {
            const a = rea + 0.15 + i * 0.09,
              q = pr(t, a, a + 0.5, lin),
              o = 1 - pr(t, no, no + 0.3),
              [gx, gy] = i % 2 ? [nx, ny] : [ex, ey];
            return q <= 0 ? null : (
              <g key={i} opacity={o}>
                <Beam pts={[[x, y + 40], [mix(x, gx, 0.94), mix(y + 40, gy - 40, 0.94)]]} c="#2b9dff" w={9} k={q} t={t} o={0.75} />
                <Hue t={t} i={2} x={x} y={y + 70} s={1.15 * popIn(t, a - 0.1)} feel="joy" a={sn(t, 1.2, i * 0.2) * 14} />
              </g>
            );
          })}
          {[...Array(9)].map((_, i) => <Poof key={i} t={t} a={no + i * 0.03} x={from[i][0]} y={from[i][1] + 40} r={90} n={8} c="#ffffff" seed={i} />)}
          <Lunch t={t} x={980} y={1050} s={1.12} />
          <Act t={t} id="tarahuff" x={TX} y={1046} gh={760} mood={t > blk ? 'shock' : 'happy2'} lx={-0.7} ly={-0.9} />
          <Act t={t} id="nanisip" x={NX} y={1046} gh={780} mood={t > blk + 0.2 ? 'sly' : 'happy2'} lx={-0.5} ly={t > lun ? 0 : -0.6} sip={t > blk ? cln * 0.9 : 0} />
          <Gull t={t} x={1610} y={690} s={0.95} flip look={1} />
          <Helmet x={ex} y={ey - 8} r={104} k={helm} />
          <Helmet x={nx + 4} y={ny - 6} r={98} k={popIn(t, blk + 0.42, 0.4)} />
          <Helmet x={1574} y={616} r={40} k={popIn(t, blk + 0.55, 0.4)} />
          {cln > 0.8 && [0, 1, 2].map((i) => <path key={i} d={`M${nx - 100 - i * 8} ${ny + 20 + i * 18}l-26 ${(i - 1) * 12}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />)}
        </Terrace>
        <Note x={960} y={1010} s={29} o={pr(t, rea + 0.5, rea + 0.8) * (1 - pr(t, no, no + 0.3))}>violet scatters even more, but there is less of it and our eyes notice it less</Note>
        <Pop t={t} a={no} b={blk} x={960} y={180} s={120}>no air?</Pop>
      </Iris>
      <Pop t={t} a={L(12) - 9} b={tum + 0.05} x={960} y={150} s={150} c={GOLD}>SCATTERING</Pop>
    </g>
  );
};

/* her dressing table indoors; the light in the window follows the sky */
const Mirror: React.FC<{t: number; v: View; dusk: number; ear: Ear; since: number; n: number; mood: any}> = ({t, v, dusk, ear, since, n, mood}) => {
  const X = 760, Y = 1390, G = 1240,
    pop = popIn(t, since, 0.45),
    [ex, ey] = spot('nanifix', X, Y, G, 124, 178),
    tint = ['#ffd84a', '#ff9a4a', '#ff6a5a'][Math.max(0, Math.round(dusk) - 1)];
  return (
    <Room t={t} v={v} warm={0.5}>
      <polygon points="-96,-54 118,-54 104,820 -96,930" fill={tint} opacity={0.5} style={{mixBlendMode: 'multiply'}} />
      <polygon points={`110,60 330,40 1500,1000 700,1000`} fill={tint} opacity={0.22} />
      <g filter={lightOf(dusk)}>
        {/* the round mirror on the sideboard */}
        <ellipse cx={1130} cy={712} rx={150} ry={16} fill="#4a2a1a" opacity=".3" />
        <path d="M1100 706L1118 600H1142L1160 706Z" fill="url(#pGold)" stroke={NAVY} strokeWidth={6} />
        <circle cx={1130} cy={420} r={208} fill="url(#pGold)" stroke={NAVY} strokeWidth={7} />
        <clipPath id="mir"><circle cx={1130} cy={420} r={182} /></clipPath>
        <g clipPath="url(#mir)">
          <rect x={960} y={200} width={440} height={440} fill="#e8f3f7" />
          <Pic id="gallery" x={300} y={-160} w={1500} op={0.5} />
          <Act t={t} id="nanifix" x={1104} y={1140} gh={910} flip mood={mood} lx={0.6} ear={ear} shade={false} />
          <path d="M970 600L1150 220H1230L1030 620Z" fill="#fff" opacity=".28" />
        </g>
        <circle cx={1130} cy={420} r={182} fill="none" stroke={NAVY} strokeWidth={5} />
        <Rack t={t} x={1436} y={714} s={0.82} n={n} />
        <Act t={t} id="nanifix" x={X} y={Y} gh={G} mood={mood} lx={0.8} ear={ear} shade={false} />
        {pop > 0 && t < since + 1.2 && [0, 1, 2, 3, 4].map((i) => <Spark key={i} x={ex + Math.cos(1.7 + i * 0.65) * 84 * pop} y={ey + 40 + Math.sin(1.7 + i * 0.65) * 84 * pop} r={26 * (1 - pr(t, since + 0.4, since + 1.2))} c="#fff6c0" />)}
      </g>
    </Room>
  );
};

/* 13  Evening. The sky turns gold. Now, says Tara. Wait, says Nani ... These are very slow earrings. */
const S13: React.FC<T> = ({t}) => {
  const gold = wd(13, 'gold'),
    now = wd(13, 'Now') - 0.1,
    wait = wd(13, 'Wait') - 0.12,
    goes = wd(13, 'goes') - 0.55,
    chg = wd(13, 'change') - 0.45,
    org = wd(13, 'gold', 2) - 0.35,
    slow = wd(13, 'These') - 0.15;
  const dusk = t < org ? pr(t, L(13) - 0.2, gold + 0.1) : 1 + pr(t, org + 0.2, wd(13, 'orange') + 0.2),
    sun = kf(t, [[L(13) - 0.4, 130], [gold, 290], [chg, 330], [org, 350], [wd(13, 'orange') + 0.3, 420], [slow, 430]]);
  const v = t < org ? knock(fly(t, [[L(13) - 0.4, 900, 400, 1.3], [gold, 960, 470, 1.12], [now - 0.1, 760, 600, 1.34], [now + 0.3, 740, 600, 1.4], [wait - 0.1, 760, 600, 1.38], [wait + 0.3, 960, 560, 1.18], [goes + 0.8, 1060, 560, 1.22]]), t, wait + 0.15, 10) : fly(t, [[org, 960, 540, 1.04], [slow, 780, 600, 1.42]]);
  const m = t < org ? fly(t, [[chg - 0.4, 960, 500, 1.22], [chg + 0.4, 960, 480, 1.36], [org, 940, 470, 1.42]]) : fly(t, [[slow, 1240, 560, 1.5], [slow + 0.9, 1130, 560, 1.32], [LE(13) + 0.6, 1100, 550, 1.28]]);
  const away = pr(t, goes + 0.1, goes + 0.95, ei),
    inside = (t > chg - 0.35 && t < org) || t > slow;
  return (
    <g>
      <Paint />
      {!inside ? (
        <Terrace t={t} v={v} dusk={dusk} sun={sun}>
          <g filter={lightOf(dusk)}>
            <CamBack x={350} y={610} s={0.62} legs={520} left={1} />
            <Act t={t} id="tarahuff" x={690} y={1046 - hop(t, now, 60, 0.4)} gh={800} mood={t > org ? 'worry' : t > wait + 0.15 ? 'shock' : 'happy2'} lx={t > org ? sn(t, 2.2) * 0.9 : t > now ? 0.9 : 0.2} ly={t > org ? 0.3 : 0} long={0.4 * cl(dusk)} a={t > org ? 3 : 0} />
            {t > wait - 0.3 && t < goes + 0.1 && <Act t={t} id="naniwait" x={mix(2150, 1330, pr(t, wait - 0.25, wait + 0.15, eo))} y={1048} gh={820} mood="calm" lx={-0.9} long={0.4} a={-3} />}
            {t >= goes + 0.1 && t < org && <Act t={t} id="nanifix" x={1330 + away * 900} y={1048 - Math.abs(Math.sin(t * 9)) * 14 * (away > 0 ? 1 : 0)} gh={820} mood="sly" lx={0.7} long={0.4} />}
            {t > org && <Gull t={t} x={1240} y={690} s={0.95} flip look={-1} />}
          </g>
        </Terrace>
      ) : (
        <Mirror t={t} v={m} dusk={t < org ? 1 : 2} ear={t < org ? (t > chg + 0.35 ? 'gold' : 'pearl') : t > slow + 0.35 ? 'orange' : 'gold'} since={t < org ? chg + 0.35 : slow + 0.35} n={t < org ? 2 : 8} mood={t < org ? 'happy2' : 'sly'} />
      )}
      {t > slow && <Snail t={t} x={proj(m, 1130, 0)[0] - 40 + (t - slow) * 46} y={proj(m, 1200, 722)[1]} s={1.05} kind="red" />}
      <Pop t={t} a={now} b={wait} x={1330} y={380} s={170} c={GOLD}>Now!</Pop>
      <Pop t={t} a={wait + 0.05} b={goes} x={600} y={190} s={130}>Wait.</Pop>
    </g>
  );
};

/* a small planet: how much air a ray has to cross, worked out for any height of the Sun */
const PR = 900, PH = 130, PX0 = 960, PY0 = 760;
const airPath = (deg: number) => {
  const g = (deg * Math.PI) / 180,
    c = PR * Math.sin(g);
  return -c + Math.sqrt(c * c + (PR + PH) ** 2 - PR * PR);
};
/* 14  The Sun is low, so its light crosses far more air ... Who is left at the end? Red. */
const S14: React.FC<T> = ({t}) => {
  const low = wd(14, 'low') - 0.45,
    cross = wd(14, 'crosses') - 0.2,
    ride = wd(14, 'On') - 0.35,
    blue = wd(14, 'blue') - 0.15,
    early = wd(14, 'early') - 0.1,
    some = wd(14, "somebody") - 0.35,
    who = wd(14, 'Who') - 0.25,
    red = wd(14, 'Red') - 0.12;
  const deg = kf(t, [[low, 90], [cross + 0.2, 0]]),
    g = (deg * Math.PI) / 180,
    len = airPath(deg),
    S: P = [PX0 + Math.cos(g) * 690, PY0 - Math.sin(g) * 640],
    E: P = [PX0 + Math.cos(g) * len, PY0 - Math.sin(g) * len];
  const v = fly(t, [[L(14) - 0.4, 960, 440, 1.1], [low, 960, 460, 1.06], [cross, 1040, 560, 1.12], [cross + 0.5, 1230, 640, 1.42], [ride + 0.2, 1240, 640, 1.48]]),
    w = fly(t, [[ride, 420, 660, 1.3], [blue - 0.2, 660, 640, 1.36], [early + 0.5, 860, 560, 1.12], [some + 0.4, 960, 540, 1.03], [who, 1240, 640, 1.12], [red - 0.1, 1290, 690, 1.46], [LE(14) + 0.6, 1300, 690, 1.58]]);
  const X = kf(t, [[ride - 0.3, 120], [blue, 700], [early + 0.4, 880], [who, 1160], [who + 0.75, 1290]], (x) => x);
  const leave: Record<number, number> = {2: blue, 1: early + 0.55, 0: early + 0.85, 3: some + 0.55, 4: some + 1.0, 5: who - 0.1};
  const p = pr(t, ride - 0.1, ride + 0.4, ei),
    stop = pr(t, who + 0.6, who + 0.9),
    lounge = pr(t, red - 0.12, red + 0.2, back);
  const out = kf(t, [[blue, 0], [who, 1]], (x) => x);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <Place id="longroad" v={v} d={1}>
          <rect x={-96} y={-54} width={2112} height={1188} fill="#fff" opacity=".16" />
          {/* air, all round, the same thickness everywhere */}
          <circle cx={PX0} cy={PY0 + PR} r={PR + PH} fill="#bfe8ff" opacity=".8" stroke="#fff" strokeWidth={6} />
          <circle cx={PX0} cy={PY0 + PR} r={PR + PH * 0.5} fill="#8fd4fb" opacity=".7" />
          <clipPath id="earth"><circle cx={PX0} cy={PY0 + PR} r={PR} /></clipPath>
          <circle cx={PX0} cy={PY0 + PR} r={PR} fill="#2ba7d8" />
          <g clipPath="url(#earth)">
            <path d="M560 900Q640 770 780 790Q860 720 1010 740Q1130 760 1160 830Q1080 900 960 880Q900 990 760 960Q640 1000 560 900Z" fill="#8edb8a" stroke="#4aa95c" strokeWidth={7} />
            <path d="M1330 960Q1420 880 1520 930Q1640 1000 1590 1100H1340Q1290 1030 1330 960Z" fill="#8edb8a" stroke="#4aa95c" strokeWidth={7} />
            <path d="M160 1040Q260 960 380 1010Q460 1080 400 1140H150Z" fill="#8edb8a" stroke="#4aa95c" strokeWidth={7} />
          </g>
          <circle cx={PX0} cy={PY0 + PR} r={PR} fill="none" stroke={NAVY} strokeWidth={8} />
          {/* noon stays drawn for comparison */}
          <g opacity={pr(t, L(14) - 0.2, L(14) + 0.2)}>
            <path d={`M${PX0} ${PY0 - 12}V${PY0 - PH}`} stroke="#ffc21f" strokeWidth={26} strokeLinecap="round" />
            <path d={`M${PX0} ${PY0 - 12}V${PY0 - PH}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
          </g>
          {t > low && (
            <g strokeLinecap="round">
              <path d={`M${S[0]} ${S[1]}L${E[0]} ${E[1]}`} stroke="#fff" strokeWidth={14} />
              <path d={`M${E[0]} ${E[1]}L${PX0 + Math.cos(g) * 12} ${PY0 - 14 - Math.sin(g) * 6}`} stroke="#ff7a2c" strokeWidth={30} />
              <path d={`M${E[0]} ${E[1]}L${PX0 + Math.cos(g) * 12} ${PY0 - 14 - Math.sin(g) * 6}`} stroke="#fff" strokeWidth={10} strokeDasharray="20 60" strokeDashoffset={-t * 200} />
            </g>
          )}
          {t < low + 0.05 && <path d={`M${PX0} ${PY0 - PH}V200`} stroke="#fff" strokeWidth={14} strokeLinecap="round" />}
          <Sun t={t} id="p14" x={S[0]} y={S[1]} r={70} hue={deg > 45 ? 'Noon' : deg > 12 ? 'Gold' : 'Orange'} mood={deg > 20 ? 'joy' : 'nap'} />
          <Act t={t} id="tarahuff" x={PX0 - 30} y={PY0 + 6} gh={118} mood="happy2" shade={false} />
          <Act t={t} id="nanipose" x={PX0 - 82} y={PY0 + 10} gh={118} mood="calm" shade={false} />
          <Note x={PX0 - 100} y={PY0 - PH - 48} s={30} o={pr(t, low + 0.6, low + 0.9)}>short way: noon</Note>
          <Note x={1240} y={PY0 - 76} s={32} o={pr(t, cross + 0.3, cross + 0.6)}>long way: evening</Note>
          <Note x={1190} y={PY0 + 96} s={26} o={pr(t, cross, cross + 0.3)}>not to scale</Note>
        </Place>
      )}
      <Iris id="i14" x={proj(v, 1300, PY0)[0]} y={proj(v, 1300, PY0)[1]} p={p}>
        <Place id="longroad" v={w} d={1}>
          <Sun t={t} id="l14" x={1730} y={652} r={62} hue={t > who ? 'Red' : 'Orange'} hz={700} flat={0.94} />
          {PEARLS.map(([x, y, r], i) => {
            const h = [0, 1, 2, 3, 4].map((j) => blue + 0.32 + j * 0.3).some((a, j) => [2, 9, 5, 3, 6][j] === i && t > a && t < a + 0.4) ? 0.7 : 0;
            return <Pearl key={i} t={t} x={x + sn(t, 5 + (i % 3), i * 0.3) * 9} y={y * 0.86 + sn(t, 4 + (i % 4), i * 0.2) * 10} r={r * 0.86} hit={h} />;
          })}
          <Taxi t={t} id="s14" x={X} y={950} s={0.94} roll={X * 1.4} go={1 - stop} door={pr(t, blue - 0.15, blue + 0.05) * (1 - pr(t, who - 0.2, who))} inside={(i) => (i === 6 ? 1 : 1 - pr(t, leave[i], leave[i] + 0.2))} lounge={lounge} feel={(i) => (i === 2 ? 'wow' : i === 6 ? 'cool' : i === 0 ? 'worry' : t > who ? 'wow' : 'joy')} look={t < blue ? 0.6 : t > who ? 0 : -0.5} glow={mixc('#ffffff', '#ff7a4a', out)} />
          {/* blue goes first, in the greatest number and in every direction */}
          {[...Array(12)].map((_, i) => {
            const a = blue + i * 0.17,
              g2 = i * 2.4 + 0.6,
              hit = at3([2, 9, 5, 3, 6][i % 5]),
              x0 = kf(a, [[ride - 0.3, 120], [blue, 700], [early + 0.4, 880], [who, 1160]], (x) => x) - 120;
            return <Ping key={i} t={t} a={a} step={0.34} path={[[x0, 880], [hit[0], hit[1] * 0.86], [hit[0] + Math.cos(g2) * 1400, hit[1] + Math.sin(g2) * 1400]]} s={1.25} seed={i} />;
          })}
          {/* the others follow, one by one */}
          {[1, 0, 3, 4, 5].map((i, n) => {
            const a = leave[i],
              q = (t - a) / 1.1;
            return q < 0 || q > 1 ? null : <Hue key={i} t={t} i={i} x={X - 120 - q * (380 + n * 60)} y={890 - Math.sin(q * Math.PI * 0.8) * (430 + (n % 2) * 90) + q * q * 380} a={-q * 420} s={1.3} feel="wow" />;
          })}
          {t > red && [0, 1, 2].map((i) => <Spark key={i} x={X + [-300, 0, 330][i]} y={560 + (i % 2) * 40} r={34 * Math.abs(sn(t, 0.9, i * 0.3))} c="#fff0c0" />)}
        </Place>
        {/* somebody else's afternoon */}
        {t > some - 0.1 && (
          <g transform={`translate(330 470) scale(${popIn(t, some, 0.4) * (1 - pr(t, who + 0.15, who + 0.45, ei))})`}>
            <clipPath id="town"><circle r={246} /></clipPath>
            <circle cx={8} cy={16} r={262} fill="#5a2a5a" opacity=".22" />
            <circle r={262} fill="#fff" stroke={NAVY} strokeWidth={7} />
            <g clipPath="url(#town)">
              <Town t={t} blue={pr(t, some + 0.25, some + 0.9)} />
              {[0, 1, 2, 3].map((i) => {
                const q = pr(t, some + 0.2 + i * 0.16, some + 0.6 + i * 0.16, eo);
                return q <= 0 ? null : <Hue key={i} t={t} i={2} x={-170 + i * 92} y={mix(-330, -96 - (i % 2) * 54, q)} s={0.72} feel="joy" a={sn(t, 1.2, i * 0.3) * 12} />;
              })}
            </g>
            <circle r={246} fill="none" stroke={NAVY} strokeWidth={5} />
          </g>
        )}
        <Pop t={t} a={some + 0.5} b={who + 0.1} x={300} y={792} s={52}>their afternoon</Pop>
        <Pop t={t} a={red} x={960} y={170} s={190} c="#ff6a5c" edge="#ffffff">RED</Pop>
      </Iris>
    </g>
  );
};

/* 15  One trick, two colours. The blue sky is the light that fell out. The red Sun is the light that stayed in. */
const S15: React.FC<T> = ({t}) => {
  const two = wd(15, 'two') - 0.15,
    blue = wd(15, 'blue') - 0.3,
    fell = wd(15, 'fell') - 0.15,
    red = wd(15, 'red') - 0.45,
    stay = wd(15, 'stayed') - 0.15;
  const v = fly(t, [[L(15) - 0.4, 960, 540, 1.0], [two, 960, 540, 1.02], [blue + 0.2, 600, 480, 1.4], [fell + 0.4, 620, 500, 1.44], [red, 700, 500, 1.4], [red + 0.6, 1320, 500, 1.42], [stay, 1330, 500, 1.42], [stay + 0.6, 960, 540, 1.02], [LE(15) + 0.6, 960, 540, 1.0]]),
    X = kf(t, [[L(15) - 0.4, -420], [two + 0.2, 60], [blue + 0.2, 420], [fell + 0.8, 640], [red + 0.1, 760], [red + 0.8, 1290], [stay, 1330]], (x) => x),
    split = pr(t, L(15) - 0.3, L(15) + 0.4, eo),
    sky = pr(t, fell - 0.5, fell + 0.6),
    Y = 402;
  const gone = (i: number) => (i === 6 ? 1 : 1 - pr(t, i === 2 ? blue + 0.1 : fell + 0.2 + [0.2, 0.1, 0, 0.35, 0.5, 0.7][i], (i === 2 ? blue + 0.1 : fell + 0.2 + [0.2, 0.1, 0, 0.35, 0.5, 0.7][i]) + 0.25));
  return (
    <g>
      <Paint />
      <Place id="terrace" v={v} d={1}>
        <clipPath id="lhs"><path d="M-96 -54H1010L910 1134H-96Z" /></clipPath>
        <clipPath id="rhs"><path d="M1010 -54H2016V1134H910Z" /></clipPath>
        <defs>
          <linearGradient id="road15" gradientUnits="userSpaceOnUse" x1={0} x2={1920} y1={0} y2={0}>
            {[[0, '#ffffff'], [0.3, '#fffbe0'], [0.52, '#ffe27a'], [0.68, '#ff9a4a'], [0.85, '#f5413c']].map(([o, c]) => <stop key={o} offset={o} stopColor={c as string} />)}
          </linearGradient>
        </defs>
        <g clipPath="url(#lhs)">
          <g transform="translate(-250 0)"><Pic id="terrace" x={-96} y={-54} w={2112} /></g>
          <rect x={-96} y={-54} width={1200} height={HZ + 54} fill="#fff" opacity={0.42 * (1 - sky)} />
          <rect x={-96} y={-54} width={1200} height={HZ + 54} fill="#2b9dff" opacity={0.2 * sky} />
          <Act t={t} id="tarahuff" x={420} y={1046} gh={620} mood="happy2" lx={-0.5} ly={-0.7} />
        </g>
        <g clipPath="url(#rhs)">
          <g transform="translate(470 0)">
            <Pic id="evening" x={-96} y={-54} w={2112} />
            <rect x={-96} y={-54} width={2112} height={1188} fill="#ff3d3a" opacity={0.42} style={{mixBlendMode: 'soft-light'}} />
            <rect x={-96} y={-54} width={2112} height={HZ + 54} fill="#ff4a38" opacity={0.2 + 0.12 * pr(t, stay - 0.3, stay + 0.4)} />
            <Sun t={t} id="r15" x={985} y={HZ - 40} r={mix(76, 92, pr(t, stay - 0.2, stay + 0.3, back))} hue="Red" hz={HZ} flat={0.94} glow={1.1} />
            <Shimmer t={t} y0={HZ + 4} y1={682} x0={870} x1={1100} n={34} c="#ffb08a" o={0.85} />
          </g>
          <g filter="url(#fRed)"><Act t={t} id="nanipose" x={1210} y={1046} gh={640} mood="calm" ear="red" long={0.4} /></g>
        </g>
        <path d="M1010 -54L910 1134" stroke="#fff" strokeWidth={16} opacity={split} />
        {/* one ray of light, from one side to the other */}
        <path d={`M-96 ${Y}H${mix(-96, 1960, pr(t, L(15) - 0.2, two + 0.3))}`} stroke="#fff" strokeWidth={42} opacity=".55" />
        <path d={`M-96 ${Y}H${mix(-96, 1960, pr(t, L(15) - 0.2, two + 0.3))}`} stroke="url(#road15)" strokeWidth={26} />
        {/* the light that fell out */}
        {[...Array(13)].map((_, i) => {
          const a = blue + 0.15 + i * 0.13,
            q = pr(t, a, a + 0.6, eo),
            tx = [70, 760, 250, 560, 900, 160, 660, 410, 60, 830, 320, 520, 200][i],
            ty = [120, 90, 60, 150, 250, 240, 30, 190, 330, 470, 300, 480, 470][i],
            x0 = 380;
          return q <= 0 ? null : (
            <g key={i}>
              <path d={`M${mix(x0, tx, Math.max(0, q - 0.4))} ${mix(Y, ty, Math.max(0, q - 0.4))}L${mix(x0, tx, q)} ${mix(Y, ty, q)}`} stroke="#bfe8ff" strokeWidth={9} strokeLinecap="round" opacity={1 - q * 0.9} />
              <Hue t={t} i={2} x={mix(x0, tx, q)} y={mix(Y, ty, q) + 40} s={0.85 * Math.min(1, q * 3)} feel="joy" a={sn(t, 1.6, i * 0.21) * 16} />
            </g>
          );
        })}
        <Taxi t={t} id="s15" x={X} y={Y - 6} s={0.56} roll={X * 2} go={t < stay ? 1 : 0.1} inside={gone} feel={(i) => (i === 6 ? 'cool' : 'joy')} glow={mixc('#ffffff', '#ff6a4a', pr(X, 700, 1200, (x) => x))} lounge={X > 900 ? 1 : 0} door={pr(t, blue - 0.05, blue + 0.1) * (1 - pr(t, red, red + 0.15))} />
      </Place>
      <Pop t={t} a={fell} b={red + 0.1} x={960} y={960} s={128} c="#8fd6ff">fell out</Pop>
      <Pop t={t} a={stay} b={stay + 0.45} x={960} y={960} s={128} c="#ff8a78">stayed in</Pop>
      {t > stay + 0.4 && (
        <g>
          <Pop t={t} a={stay + 0.4} x={480} y={970} s={96} c="#8fd6ff">fell out</Pop>
          <Pop t={t} a={stay + 0.4} x={1440} y={970} s={96} c="#ff8a78">stayed in</Pop>
        </g>
      )}
    </g>
  );
};

/* 16  The sky goes red. That is the sky ... Three. Two. Click. */
const S16: React.FC<T> = ({t}) => {
  const red = wd(16, 'red'),
    that = wd(16, 'That') - 0.1,
    ten = wd(16, 'Ten') - 0.35,
    run = wd(16, 'timer') - 0.2,
    backs = wd(16, 'Backs') + 0.2,
    stare = wd(16, 'never') - 0.1,
    ear = wd(16, 'last') - 0.45,
    three = wd(16, 'Three') - 0.08,
    tw = wd(16, 'Two') - 0.08,
    click = wd(16, 'Click');
  const dusk = 2 + pr(t, L(16) - 0.2, red + 0.2),
    sun = kf(t, [[L(16) - 0.4, 440], [backs, 498], [click, PY]]),
    n = Math.ceil(kf(t, [[wd(16, 'Ten'), 10], [three, 3], [tw, 2], [(tw + click) / 2, 1], [click, 0]], (x) => x) - 0.001);
  const a = knock(fly(t, [[L(16) - 0.4, 960, 420, 1.2], [red, 950, 440, 1.1], [that + 0.6, 960, 480, 1.03], [ten, 970, 480, 1.09]]), t, that + 0.25, 7),
    c = fly(t, [[ten, 960, 540, 1.0], [run + 0.2, 940, 520, 1.12]]),
    r = fly(t, [[run, 700, 620, 1.18], [backs, 1180, 620, 1.26]]),
    f = fly(t, [[backs, 985, 640, 1.34], [stare, 960, 560, 1.1], [ear, 960, 540, 1.04], [ear + 0.35, 740, 520, 1.52], [three - 0.1, 740, 520, 1.5], [three + 0.25, 960, 540, 1.02], [click, 960, 540, 1.0]], t > three + 0.3 ? 0.15 : 1);
  const shot = t < ten ? 0 : t < run ? 1 : t < backs ? 2 : 3,
    close = t > ear && t < three;
  const w = 1920 * mix(1, 0.8, pr(t, click + 0.1, click + 0.6, eo));
  const fr = popIn(t, that + 0.1, 0.45);
  return (
    <g>
      <Paint />
      {shot === 0 && (
        <Terrace t={t} v={a} dusk={dusk} sun={sun} sky={fr > 0 ? undefined : null}>
          {fr > 0 && (
            <g transform={`translate(955 ${mix(-200, 190, fr)}) scale(.94) rotate(${(1 - fr) * 12 + sn(t, 2.6) * 1.2})`}>
              <path d="M-290 -196H290V196H-290ZM-250 -160V160H250V-160Z" fill="url(#pGold)" fillRule="evenodd" stroke={NAVY} strokeWidth={7} strokeLinejoin="round" />
              {[...Array(4)].map((_, i) => <Spark key={i} x={[-280, 286, -270, 270][i]} y={[-180, -170, 176, 180][i]} r={30 * Math.abs(sn(t, 1.1, i * 0.25))} c="#fff6c0" />)}
            </g>
          )}
          <g filter={lightOf(dusk)}>
            <CamBack x={215} y={640} s={0.62} legs={480} left={1} />
            <Act t={t} id="nanipose" x={1390} y={1046} gh={840} mood={t > that ? 'happy' : 'calm'} lx={-0.4} ear="orange" long={0.45} />
            <Act t={t} id="tarahuff" x={540} y={1046} gh={770} mood={t > that + 0.3 ? 'happy2' : 'worry'} lx={0.8} long={0.45} />
          </g>
        </Terrace>
      )}
      {shot === 1 && (
        <g>
          <Terrace t={t} v={{cx: 900, cy: 480, z: 1.4}} dusk={3} soft={0} />
          <rect width={1920} height={1080} fill="#ffb08a" opacity=".28" />
          <Layer v={c}>
            <Glow x={960} y={520} r={900} c="#ffd9a0" o={0.85} />
            <g filter="url(#fRed)">
              <CamBack x={980} y={600} s={2.2} left={Math.min(10, n)} ring={cl((t - ten) / (run - ten + 0.3)) * 0.98} a={sn(t, 0.18) * 0.5} />
              <g transform={`translate(${mix(1700, 1330, pr(t, ten + 0.05, ten + 0.35, back))} ${mix(60, 226, pr(t, ten + 0.05, ten + 0.35, back))})`}>
                <path d="M-46 34Q-66 0 -40 -26Q-10 -60 90 -130Q250 -240 420 -260L520 -60Q330 -40 200 40Q90 100 20 84Q-26 70 -46 34Z" fill="#e2a273" stroke="#5a2e18" strokeWidth={9} strokeLinejoin="round" />
                <path d="M-34 24Q-44 0 -20 -14Q4 -18 8 8Q2 32 -34 24Z" fill="#ffd3b8" stroke="#5a2e18" strokeWidth={4} />
              </g>
            </g>
          </Layer>
        </g>
      )}
      {shot === 2 && (
        <Terrace t={t} v={r} dusk={3} sun={sun}>
          <g filter="url(#fRed)">
            <CamBack x={250} y={640} s={0.62} legs={480} left={n} ring={n / 10} />
            <Act t={t} id="nanipose" x={1560} y={1046} gh={820} mood="calm" lx={-0.5} ear="orange" long={0.45} />
            {[...Array(4)].map((_, i) => <Poof key={i} t={t} a={run + 0.1 + i * 0.28} x={480 + i * 230} y={1030} r={60} n={7} c="#ffe0c8" seed={i} />)}
            <Runner t={t} x={mix(380, 1330, pr(t, run - 0.1, backs + 0.1, (x) => x))} y={1040} gh={820} />
          </g>
          {[0, 1, 2].map((i) => <path key={i} d={`M${mix(380, 1330, pr(t, run - 0.1, backs + 0.1, (x) => x)) - 330 - i * 40} ${620 + i * 90}h-150`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".7" />)}
        </Terrace>
      )}
      {shot === 3 && (
        <g>
          {t > click && <Room t={t} v={{cx: 900, cy: 340, z: 1.5}} />}
          <g transform={`translate(960 540) rotate(${-3 * pr(t, click + 0.1, click + 0.6, eo)}) scale(${w / 1920}) translate(-960 -540)`}>
            {t > click && <rect x={-60} y={-60} width={2040} height={1200} rx={10} fill="#fffdf8" stroke="#b9b4c8" strokeWidth={5} />}
            <clipPath id="c16"><rect width={1920} height={1080} /></clipPath>
            <g clipPath="url(#c16)">
              <Terrace t={Math.min(t, click)} v={t > click ? {cx: 960, cy: 540, z: 1} : f} dusk={3} sun={sun} id="s16">
                <g filter="url(#fRed)">
                  {close ? (
                    <Act t={t} id="nanifix" x={690} y={1040} gh={760} mood="happy2" lx={0.4} ear={t > ear + 0.55 ? 'red' : 'orange'} long={0.45} />
                  ) : (
                    <Act t={t} id="nanipose" x={690} y={1040} gh={760} mood={t < ear ? 'happy2' : 'calm'} ear={t < ear ? 'orange' : 'red'} shut={t > click - 0.12 ? 1 : 0} long={0.4} />
                  )}
                  <Act t={t} id="tarahuff" x={1290} y={1046} gh={760} mood={close ? 'worry' : 'happy2'} lx={close ? -1 : 0} long={0.4} seed={0.2} />
                </g>
                {close && t > ear + 0.5 && [0, 1, 2, 3].map((i) => {
                  const [ex, ey] = spot('nanifix', 690, 1040, 760, 124, 200);
                  return <Spark key={i} x={ex + Math.cos(1.7 + i * 0.85) * 52} y={ey + 6 + Math.sin(1.7 + i * 0.85) * 52} r={24 * (1 - pr(t, ear + 0.6, ear + 1.2))} c="#fff6c0" />;
                })}
              </Terrace>
            </g>
          </g>
          {/* never look at the Sun */}
          {t > stare && t < ear + 0.1 && (
            <g transform={`translate(330 260) scale(${popIn(t, stare) * (1 - pr(t, ear - 0.1, ear + 0.1))}) rotate(${sn(t, 2) * 3})`} strokeLinejoin="round" strokeLinecap="round">
              <circle r={176} fill="#fff" stroke="#e5383b" strokeWidth={30} />
              <circle r={193} fill="none" stroke={NAVY} strokeWidth={5} />
              <path d="M-120 34Q-60 -26 0 34Q-60 84 -120 34Z" fill="#fff" stroke={NAVY} strokeWidth={8} /><circle cx={-56} cy={32} r={21} fill={NAVY} />
              <circle cx={74} cy={-40} r={32} fill="#ffd23a" stroke={NAVY} strokeWidth={7} />
              {[...Array(8)].map((_, i) => <path key={i} d="M0 -44V-58" stroke={NAVY} strokeWidth={8} transform={`translate(74 -40) rotate(${i * 45})`} />)}
              <path d="M-122 -122L122 122" stroke="#e5383b" strokeWidth={28} />
            </g>
          )}
          {t < click && (
            <g transform="translate(1690 200)">
              <circle r={104} fill="#fff" stroke={NAVY} strokeWidth={8} />
              <circle r={86} fill="none" stroke="#ff6a5c" strokeWidth={15} strokeDasharray={`${(n / 10) * 540} 540`} transform="rotate(-90)" strokeLinecap="round" />
              <Txt x={0} y={36} s={102} c={NAVY}>{Math.max(1, n)}</Txt>
            </g>
          )}
          {[['3', three, tw], ['2', tw, (tw + click) / 2], ['1', (tw + click) / 2, click]].map(([w1, a1, b1]) => t >= (a1 as number) && t < (b1 as number) && (
            <g key={w1 as string} transform={`translate(985 205) scale(${0.85 + 0.5 * (1 - pr(t, a1 as number, (a1 as number) + 0.3, eo))})`}>
              <text textAnchor="middle" y={120} fontFamily="Montserrat" fontWeight={800} fontSize={330} fill="#fff" stroke={NAVY} strokeWidth={34} strokeLinejoin="round" paintOrder="stroke">{w1 as string}</text>
            </g>
          ))}
          <Flash t={t} a={click} d={0.7} />
        </g>
      )}
    </g>
  );
};

/* 17  But where was the Sun? Air bends its light ... for about two minutes after it has set. */
const EX17 = 420, EY17 = 640, ER = 2600, SR = 62,
  SEEN: P = [1600, EY17 - SR / 3],
  REAL: P = [1600, EY17 - SR / 3 + 2 * SR * 1.06]; // about one Sun's width lower
const S17: React.FC<T> = ({t}) => {
  const side = wd(17, 'Air') - 0.35,
    bend17 = wd(17, 'bends') - 0.15,
    high = wd(17, 'higher') - 0.3,
    name = wd(17, 'atmospheric') - 0.15,
    two = wd(17, 'two') - 0.25,
    set = wd(17, 'set') - 0.25;
  const [px, py] = [SX, PY];
  const v = fly(t, [[L(17) - 0.4, 960, 540, 1.0], [wd(17, 'where'), px, 500, 1.3], [side, px, 548, 1.6]]),
    p = pr(t, side - 0.1, side + 0.45, ei);
  const w = fly(t, [[side, 1420, 690, 1.5], [bend17 + 0.2, 1180, 660, 1.26], [high - 0.1, 1000, 610, 1.08], [high + 0.5, 1330, 640, 1.42], [name - 0.1, 1330, 640, 1.42], [name + 0.5, 960, 560, 1.0], [LE(17) + 0.6, 970, 560, 1.04]]);
  // the ray: straight in space, then curving down through the air to the camera
  const cx: P = [1010, EY17 + ((SEEN[1] - EY17) * (1010 - EX17)) / (SEEN[0] - EX17)],
    curve = (q: number): P => [(1 - q) ** 2 * (REAL[0] - SR) + 2 * q * (1 - q) * cx[0] + q * q * EX17, (1 - q) ** 2 * (REAL[1] - 10) + 2 * q * (1 - q) * cx[1] + q * q * EY17],
    k = pr(t, bend17, bend17 + 1.1),
    path = 'M' + [...Array(41)].map((_, i) => curve((i / 40) * k).join(' ')).join('L');
  const s = pr(t, high, high + 0.7, eio),
    down = pr(t, set, LE(17) + 0.7, ei) * 90,
    ground = (x: number) => EY17 + ER - Math.sqrt(ER * ER - (x - EX17) ** 2);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
            <NewPhoto t={t} id="s17" />
          </g>
          <Pop t={t} a={wd(17, 'where') - 0.1} b={side} x={960} y={250} s={170} c={GOLD}>?</Pop>
        </g>
      )}
      <Iris id="i17" x={960} y={620} p={p}>
        <Place id="longroad" v={w} d={1}>
          <rect x={-96} y={-54} width={2112} height={1188} fill="#fff" opacity=".12" />
          {/* layers of air that follow the curve of the sea, thinner higher up */}
          {[150, 112, 74, 38].map((h, i) => <circle key={h} cx={EX17} cy={EY17 + ER} r={ER + h} fill="#aee2ff" opacity={0.3 + i * 0.05} stroke="#fff" strokeWidth={3} />)}
          <circle cx={EX17} cy={EY17 + ER} r={ER} fill="#2496cf" stroke={NAVY} strokeWidth={8} />
          <clipPath id="sea17"><circle cx={EX17} cy={EY17 + ER} r={ER - 4} /></clipPath>
          <g clipPath="url(#sea17)">
            {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={EX17} cy={EY17 + ER} r={ER - 40 - i * 62} fill="none" stroke="#7fd0f0" strokeWidth={9} strokeDasharray={`${90 + i * 20} ${130 + i * 34}`} strokeDashoffset={t * 24 * (i % 2 ? 1 : -1)} opacity=".6" />)}
            <path d="M-96 640H640Q610 700 560 720Q480 800 300 830Q100 860 -96 840Z" fill="#ffe3b8" stroke={NAVY} strokeWidth={7} />
          </g>
          {/* the horizon, as the camera sees it */}
          <path d={`M${EX17 - 120} ${EY17}H1850`} stroke={NAVY} strokeWidth={5} strokeDasharray="20 14" opacity={pr(t, side + 0.2, side + 0.6)} />
          <Note x={1130} y={EY17 - 116} s={30} o={pr(t, side + 0.5, side + 0.8) * (1 - pr(t, name, name + 0.3))}>air</Note>
          <Note x={1790} y={EY17 - 4} s={27} o={pr(t, side + 0.5, side + 0.8)}>horizon</Note>
          {/* the real Sun has gone to bed */}
          <g transform={`translate(0 ${down})`}>
            <Sun t={t} id="real" x={REAL[0]} y={REAL[1]} r={SR} hue="Orange" mood="nap" glow={0.8} />
            <g stroke={NAVY} strokeWidth={4.500} strokeLinejoin="round">
              <path d={`M${REAL[0] - 52} ${REAL[1] - 38}Q${REAL[0] - 10} ${REAL[1] - 134} ${REAL[0] + 84} ${REAL[1] - 74}Q${REAL[0] + 40} ${REAL[1] - 78} ${REAL[0] + 48} ${REAL[1] - 42}Q${REAL[0]} ${REAL[1] - 66} ${REAL[0] - 52} ${REAL[1] - 38}Z`} fill="#5257e0" />
              <circle cx={REAL[0] + 88} cy={REAL[1] - 66} r={11} fill="#fff" />
              {[-1, 1].map((d) => (
                <g key={d} transform={`translate(${REAL[0] + d * 27} ${REAL[1] + SR})`}>
                  <path d={`M0 -4V20`} strokeWidth={8} />
                  <path d="M-15 34Q-17 16 2 16Q24 18 24 34Z" fill="#ff8aa8" /><circle cx={13} cy={17} r={7} fill="#fff" strokeWidth={3} />
                </g>
              ))}
            </g>
          </g>
          {/* where it seems to be */}
          <g opacity={s * (1 - pr(t, LE(17) - 0.1, LE(17) + 0.4))}>
            <path d={`M${EX17 + 30} ${EY17 - 2}L${SEEN[0]} ${SEEN[1] + down}`} stroke="#fff" strokeWidth={13} strokeDasharray="4 24" strokeLinecap="round" />
            <path d={`M${EX17 + 30} ${EY17 - 2}L${SEEN[0]} ${SEEN[1] + down}`} stroke="#d8383a" strokeWidth={7} strokeDasharray="4 24" strokeLinecap="round" />
            <Sun t={t} id="seen17" x={SEEN[0]} y={mix(REAL[1], SEEN[1], s) + down} r={SR} hue="Red" ghost glow={0.7} />
          </g>
          {k > 0 && (
            <g fill="none" strokeLinecap="round">
              <path d={path} stroke="#fff" strokeWidth={26} opacity=".6" />
              <path d={path} stroke="#ff8a1c" strokeWidth={14} />
              <path d={path} stroke="#fff6c0" strokeWidth={6} strokeDasharray="22 120" strokeDashoffset={-t * 260} />
            </g>
          )}
          <g transform="translate(0 -6)">
            {[-1, 0.15, 1].map((d) => <path key={d} d={`M${EX17 - 26} ${EY17 + 8}l${d * 34} 96`} stroke={NAVY} strokeWidth={13} strokeLinecap="round" />)}
            {[-1, 0.15, 1].map((d) => <path key={d} d={`M${EX17 - 26} ${EY17 + 8}l${d * 34} 96`} stroke="#c98a52" strokeWidth={6} strokeLinecap="round" />)}
            <CamSide x={EX17 - 34} y={EY17 + 4} s={0.42} />
          </g>
          <g filter="url(#fOrange)">
            <Act t={t} id="nanipose" x={180} y={760} gh={250} mood="happy2" ear="red" />
            <Act t={t} id="tarahuff" x={285} y={764} gh={250} mood={t > high ? 'shock' : 'happy2'} lx={0} />
          </g>
          <Point t={t} a={high + 0.6} b={LE(17)} x={SEEN[0] - 30} y={SEEN[1] - 40 + down} dx={-150} dy={-160} s={40}>seen here</Point>
          <Point t={t} a={high + 0.9} b={LE(17)} x={REAL[0] - 44} y={REAL[1] + 24 + down} dx={-250} dy={64} s={40}>really here</Point>
          <Note x={1130} y={960} s={30} o={pr(t, bend17 + 0.3, bend17 + 0.6)}>not to scale</Note>
        </Place>
        <Pop t={t} a={name} b={two} x={960} y={170} s={116} c={GOLD}>ATMOSPHERIC REFRACTION</Pop>
        {t > two && (
          <g>
            <Clock x={470} y={210} r={120} s={popIn(t, two)} h={6 + (2 / 60) * pr(t, two + 0.2, set + 0.6)} arc={(2 / 60) * pr(t, two + 0.2, set + 0.6)} />
            <Pop t={t} a={two + 0.1} x={1110} y={210} s={130} c={GOLD}>+ 2 minutes</Pop>
          </g>
        )}
      </Iris>
    </g>
  );
};
const Tick: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 1}) =>
  t < a ? null : (
    <g transform={`translate(${x} ${y}) scale(${popIn(t, a) * s})`} strokeLinejoin="round" strokeLinecap="round">
      <circle r={52} fill="url(#pGold)" stroke={NAVY} strokeWidth={7} />
      <path d="M-24 2L-6 22L28 -20" stroke="#fff" strokeWidth={15} fill="none" />
      <path d="M-24 2L-6 22L28 -20" stroke={NAVY} strokeWidth={4} fill="none" opacity=".25" />
    </g>
  );

/* 18  A week later, the photograph comes back ... Nani has blinked. In the old one, she blinked too. */
const S18: React.FC<T> = ({t}) => {
  const back18 = wd(18, 'comes') - 0.2,
    sky = wd(18, 'sky') - 0.1,
    foc = wd(18, 'focus') - 0.1,
    bl = wd(18, 'blinked') - 0.25,
    old = wd(18, 'old') - 0.35,
    bl2 = wd(18, 'blinked', 2) - 0.25;
  const eN = spot('nanipose', 690, 1040, 760, 295, 150),
    eO = spot('nanyoung', 760, 1052, 800, 297, 184);
  const dash = mix(-420, 2500, pr(t, L(18) - 0.35, back18 + 0.35, lin)),
    held = dash + 230 < 1195,
    put = L(18) - 0.35 + ((1195 - 230 + 420) / 2920) * (back18 - L(18) + 0.7),
    drop = pr(t, put, put + 0.25, ei),
    v = knock(knock(fly(t, [[L(18) - 0.4, 1000, 560, 1.02], [put, 1040, 560, 1.06], [back18 + 0.1, 1160, 540, 1.3], [back18 + 0.6, ...inNew(960, 560), 2.7], [sky, ...inNew(1040, 480), 3.1], [foc, ...inNew(960, 600), 3.0], [bl - 0.3, ...inNew(900, 540), 3.1], [bl + 0.3, ...inNew(...eN), 9], [old, ...inNew(...eN), 9.6], [old + 0.45, ...inOld(900, 520), 3.4], [bl2 - 0.05, ...inOld(900, 500), 3.5], [bl2 + 0.35, ...inOld(...eO), 9], [LE(18) + 0.6, ...inOld(...eO), 9.6]]), t, put + 0.25, 7), t, bl + 0.3, 5),
    up = pr(t, back18, back18 + 0.55, back);
  const EVX = 1195, EVY = 640;
  return (
    <g>
      <Paint />
      <Room t={t} v={v}>
        <Framed id="s18o" x={OLD[0]} y={OLD[1]} w={PW} kind="wood"><OldPhoto t={t} id="s18o" /></Framed>
        {t < sky + 0.3 && (
          <g transform={`translate(${held ? dash + 230 : EVX} ${mix(565, EVY, drop) - hop(t, put + 0.25, 26, 0.3)}) rotate(${(1 - drop) * -14 + 2})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
            <rect x={-190} y={-62} width={390} height={140} fill="#4a3a5a" opacity=".2" stroke="none" />
            <path d="M-190 -72H190L0 60Z" fill="#ffe6c2" />
            {up > 0 && <path d="M-190 -72L0 -170L190 -72Z" fill="#fff3dc" />}
          </g>
        )}
        <g>
          {t > back18 && (
            <Framed id="s18n" x={NEW[0]} y={mix(EVY - 20, NEW[1], up)} w={mix(250, PW, up)} a={mix(8, 0, up)} kind="print" drop={up}>
              <NewPhoto t={t} id="s18n" />
            </Framed>
          )}
        </g>
        {t < sky + 0.3 && (
          <g transform={`translate(${held ? dash + 230 : EVX} ${mix(565, EVY, drop) - hop(t, put + 0.25, 26, 0.3)}) rotate(${(1 - drop) * -14 + 2})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
            <path d="M-190 -72L-10 34Q0 40 10 34L190 -72V66Q190 74 182 74H-182Q-190 74 -190 66Z" fill="#fff3dc" />
            <path d="M-184 72L-20 18M184 72L20 18" fill="none" strokeWidth={4} opacity=".5" />
            <rect x={110} y={14} width={56} height={44} fill="#ff8a78" strokeWidth={4} /><circle cx={138} cy={36} r={11} fill="#ffd84a" strokeWidth={3} />
          </g>
        )}
        {dash < 2400 && <Runner t={t} x={dash} y={1064} gh={840} />}
      </Room>
      {t < bl && <Tick t={t} a={sky} x={1560} y={150} s={1.3} />}
      {t > sky && <Pop t={t} a={sky + 0.05} b={bl} x={1310} y={150} s={100}>sky</Pop>}
      {t < bl && <Tick t={t} a={foc} x={1560} y={300} s={1.3} />}
      {t > foc && <Pop t={t} a={foc + 0.05} b={bl} x={1270} y={300} s={100}>focus</Pop>}
      <Pop t={t} a={bl + 0.3} b={old} x={960} y={930} s={150} c={GOLD}>blink</Pop>
      <Pop t={t} a={bl2 + 0.3} x={960} y={930} s={150}>blink too</Pop>
    </g>
  );
};

/* 19  They hang side by side now ... You had to be there, says Nani. The Sun wasn't. */
const S19: React.FC<T> = ({t}) => {
  const side = wd(19, 'side') - 0.2,
    apart = wd(19, 'fifty') - 0.1,
    what = wd(19, 'What') - 0.2,
    you = wd(19, 'You') - 0.25,
    sun = wd(19, 'Sun') - 0.3,
    was = wd(19, "wasn't") - 0.05,
    rec = LE(19) + 1.4;
  const v = knock(fly(t, [[L(19) - 0.4, 760, 330, 1.5], [side + 0.3, 910, 380, 1.32], [apart + 1, 960, 500, 1.02], [what, 960, 560, 1.04], [what + 0.5, 930, 700, 1.36], [you - 0.1, 940, 690, 1.36], [you + 0.4, 1470, 470, 1.55], [sun - 0.4, 1470, 470, 1.6], [sun + 0.25, 910, 380, 1.4], [was + 0.7, 950, 560, 1.5], [rec + 1, 960, 540, 1.2]]), t, was + 0.62, 8);
  const fall = (x: number, y: number, floor: number, i: number): [number, number, number] => {
    const d = Math.max(0, t - was - i * 0.08),
      T0 = Math.sqrt((2 * (floor - y)) / 1500);
    if (d < T0) return [x + d * 18, y + 750 * d * d, 360 * (1 - Math.exp(-d * 2.2))];
    const e = d - T0, b = 0.42;
    const h = e < b ? Math.sin((e / b) * Math.PI) * 60 : e < b + 0.26 ? Math.sin(((e - b) / 0.26) * Math.PI) * 20 : 0;
    return [x + T0 * 18 + e * 90 * Math.exp(-e * 0.5), floor - h, 360 * (1 - Math.exp(-d * 2.2))];
  };
  const oS = inOld(SX, 505),
    nS = inNew(SX, PY),
    r = 58 * K,
    R = r * 2.7;
  return (
    <g>
      <Paint />
      <Room t={t} v={v}>
        <Framed id="s19o" x={OLD[0]} y={OLD[1]} w={PW} kind="wood"><OldPhoto t={t} id="s19o" sun={t > was ? null : 505} /></Framed>
        <Framed id="s19n" x={NEW[0]} y={NEW[1]} w={PW}><NewPhoto t={t} id="s19n" sun={t > was ? null : PY} /></Framed>
        {t > was && [oS, nS].map(([x, y], i) => <path key={i} d={`M${x - r * 0.98} ${y + (i ? 5 : 9)}A${r} ${r} 0 1 1 ${x + r * 0.98} ${y + (i ? 5 : 9)}Z`} fill="#fffaf0" stroke="#8a3a4a" strokeWidth={1.3} strokeDasharray="4 3" />)}
        {t > was && [oS, nS].map(([x, y], i) => {
          const [fx, fy, a] = fall(x, y, 703 - R, i),
            g = Math.min(1, (t - was) * 4);
          return (
            <g key={i} transform={`translate(${fx} ${fy}) rotate(${a})`} filter={i ? undefined : 'url(#fGrey)'}>
              <Sun t={t} id={'f' + i} x={0} y={0} r={mix(r, R, g)} hue={i ? 'Red' : 'Gold'} mood={t > was + 0.9 ? 'joy' : 'wow'} glow={i ? 0.35 : 0} />
            </g>
          );
        })}
        {/* the visitors */}
        {HUES.map((_, i) => {
          const a = apart + i * 0.12,
            x = 610 + i * 104,
            q = pr(t, a, a + 0.8, eo),
            talk = t > what && t < you;
          return <Hue key={i} t={t} i={i} x={mix(-200, x, q)} y={1052 - (talk ? Math.abs(sn(t, 0.7, i * 0.17)) * 18 : 0)} s={1.62} go={q < 1 && q > 0 ? 1 : 0} pace={3.4} feel={t > was + 0.3 ? 'wow' : i === 6 ? 'cool' : talk ? 'joy' : 'calm'} look={t > you && t < sun ? 0.9 : talk ? 0.8 : i < 3 ? 0.3 : -0.2} ly={talk ? -0.5 : -1} hat={i === 6 ? pr(t, what + 0.5, what + 0.8, back) * (1 - pr(t, you, you + 0.3)) : 0} arms={talk && i % 3 === 0 ? 1 : 0} />;
        })}
        <Act t={t} id="tarahuff" x={300} y={1048} gh={840} mood={t > was + 0.2 ? 'shock' : 'happy2'} lx={0.8} ly={t > was ? 0.3 : -0.4} />
        <Act t={t} id="nanisip" x={1560} y={1048} gh={840} mood={t > you ? 'sly' : 'happy2'} lx={-0.8} ly={0.1} sip={pr(t, you + 1.3, you + 1.7) * (1 - pr(t, sun - 0.2, sun + 0.2))} ear="red" shrug={pr(t, you + 0.5, you + 0.8, back) * (1 - pr(t, you + 1.2, you + 1.6))} />
      </Room>
      <Pop t={t} a={apart} b={what} x={960} y={118} s={104} c={GOLD}>50 years apart</Pop>
      {t > what && t < you && <Pop t={t} a={what + 0.1} b={you} x={1040} y={400} s={92}>What was it like?</Pop>}
      <Recap t={t} a={rec} rows={['Eye lens: thin for far things, thick for near ones', 'Dispersion: a prism fans white light into seven', 'Air scatters blue most, so the sky is blue', 'A low Sun crosses more air, so mostly red is left', 'Refraction lifts the Sun: seen 2 min after sunset']} />
      {t > rec + 0.4 && <Taxi t={t} id="end" x={mix(-300, 2250, pr(t, rec + 0.6, 230, (x) => x))} y={1040} s={0.32} roll={(t - rec) * 500} go={1} feel={(i) => (i === 0 ? 'worry' : i === 6 ? 'cool' : 'joy')} />}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, from: ['#ffe0b0', 960, 760]},
  {C: S3, from: ['#58b6f2', 1560, 870]},
  {C: S4, k: 'cut'},
  {C: S5, k: 'zoom'},
  {C: S6, k: 'zoom'},
  {C: S7, from: ['#ffd84a', 960, 940]},
  {C: S8, k: 'cut'},
  {C: S9, k: 'zoom'},
  {C: S10, from: ['#ffffff', 960, 400]},
  {C: S11, from: ['#ffffff', 960, 760]},
  {C: S12, k: 'cut'},
  {C: S13, from: ['#ffd84a', 960, 300]},
  {C: S14, k: 'dis'},
  {C: S15, from: ['#ff6a5c', 960, 700]},
  {C: S16, k: 'zoom'},
  {C: S17, k: 'cut'},
  {C: S18, from: ['#ffc46b', 960, 620]},
  {C: S19, k: 'dis'},
];
