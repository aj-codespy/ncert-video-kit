// "Why Do Fish Not Freeze Under a Frozen Lake?"  One scene per line of script.txt.
import React from 'react';
import {Clouds, Confetti, GOLD, Glow, L, LE, Layer, Motes, Pic, Place, Point, Pop, Rays, Recap, Shimmer, Spark, Sparks, Tag, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, mixc, pr, proj, rnd, sn, wd, type Scene, type View} from '@kit';
import {Balance, Bhalla, Blob, Bottle, Bubbles, Calendar, Card, DEEP, Depth, Envelope, Flakes, Frost, Heater, ICE, INK, IceSlab, Jug, Mol, Paint, Reserved, Skaters, Small, Sultan, Tara, Thermo, Wheel, Word, popIn, taraAt, tCol} from './cast';

type T = {t: number};
const lin = (x: number) => x;

/* a window onto another picture that opens as a circle */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 8} />
    </g>
  );
/* the screen below a water line that rises: we dive through the surface */
const Dive: React.FC<{id: string; p: number; children: any}> = ({id, p, children}) => {
  if (p <= 0) return null;
  const y = mix(1120, -60, p);
  return (
    <g>
      <clipPath id={id}>
        <path d={`M-20 ${y}${[...Array(9)].map((_, i) => `Q${i * 240 + 120} ${y + (i % 2 ? 30 : -30)} ${i * 240 + 240} ${y}`).join('')}V1100H-20Z`} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d={`M-20 ${y}${[...Array(9)].map((_, i) => `Q${i * 240 + 120} ${y + (i % 2 ? 30 : -30)} ${i * 240 + 240} ${y}`).join('')}`} stroke="#ffffff" strokeWidth={16} fill="none" opacity={0.9} />
    </g>
  );
};
/* a soft white flash */
const Flash: React.FC<{t: number; a: number; d?: number}> = ({t, a, d = 0.5}) => (t < a || t > a + d ? null : <rect width={1920} height={1080} fill="#ffffff" opacity={1 - (t - a) / d} />);
/* the cool tint of a winter night that keeps the picture bright */
const Dusk: React.FC<{o: number}> = ({o}) => (o <= 0 ? null : <rect width={1920} height={1080} fill="#8fa6ff" opacity={o * 0.22} style={{mixBlendMode: 'multiply'}} />);
const Moon: React.FC<{t: number; x: number; y: number; r?: number; o?: number}> = ({t, x, y, r = 60, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <Glow x={x} y={y} r={r * 4} c="#eef4ff" o={0.7} />
      <path d={`M${x} ${y - r}A${r} ${r} 0 1 0 ${x + r * 0.2} ${y + r * 0.98}A${r * 0.78} ${r * 0.78} 0 1 1 ${x} ${y - r}Z`} fill="#fffbe8" stroke="#c9b26a" strokeWidth={3} />
      {[...Array(8)].map((_, i) => (
        <Spark key={i} x={x - 600 + rnd(i * 3) * 1200} y={y - 80 + rnd(i * 5) * 260} r={6 + 6 * Math.abs(sn(t, 2 + rnd(i), rnd(i)))} c="#ffffff" />
      ))}
    </g>
  );
/* the little fish that flexes a bicep, or fails to */
const Flex: React.FC<{t: number; x: number; y: number; s?: number; sag: number}> = ({t, x, y, s = 1, sag}) => (
  <g transform={`translate(${x} ${y + sn(t, 1.4) * 6}) scale(${s}) rotate(${sag * 12})`} stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <linearGradient id="flexK" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#ffc66e" />
        <stop offset=".55" stopColor="#ff8f2e" />
        <stop offset="1" stopColor="#e2621c" />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={96} rx={110} ry={14} fill="#0d2a4a" opacity={0.15} stroke="none" />
    {/* tail and fins */}
    <path d={`M-84 0Q-120 ${-50 + sn(t, 0.5) * 8} -160 -64Q-140 0 -160 64Q-120 ${50 + sn(t, 0.5) * 8} -84 0Z`} fill="#ffb862" />
    <path d="M-150 -50Q-130 0 -150 50" fill="none" strokeWidth={3} opacity={0.4} />
    <path d="M-40 -50Q-10 -96 40 -56Z" fill="#ffb862" />
    <path d="M-10 44Q10 80 34 46Z" fill="#ffb862" />
    {/* body with white koi patches and a few scales */}
    <path d="M-92 0Q-46 -66 36 -50Q92 -32 100 0Q92 30 36 46Q-46 62 -92 0Z" fill="url(#flexK)" />
    <path d="M-50 -38Q-20 -10 -46 30Q-70 10 -72 -8Q-64 -28 -50 -38Z" fill="#fff6ea" stroke="none" opacity={0.95} />
    <path d="M30 -50Q50 -30 40 -12Q20 -20 14 -48Z" fill="#fff6ea" stroke="none" opacity={0.95} />
    {[-20, 4, 28].map((sx) => (
      <path key={sx} d={`M${sx} -8q8 10 0 20`} fill="none" strokeWidth={2.5} opacity={0.35} />
    ))}
    <path d="M-60 -34Q-10 -54 40 -42" stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.55} />
    {/* eye, brow and mouth: proud, then worried */}
    <circle cx={58} cy={-12} r={17} fill="#ffffff" />
    <circle cx={62 - sag * 4} cy={-10 + sag * 4} r={9} fill={INK} stroke="none" />
    <circle cx={65 - sag * 4} cy={-14 + sag * 4} r={3} fill="#ffffff" stroke="none" />
    <path d={sag > 0.5 ? 'M42 -40Q56 -44 72 -32' : 'M42 -32Q56 -44 74 -38'} fill="none" strokeWidth={6} />
    <path d={sag > 0.5 ? 'M70 26Q80 18 90 26' : 'M68 18Q80 30 92 16'} fill="none" strokeWidth={5} />
    {sag > 0.3 && <path d="M96 -46q8 14 0 20q-8 -6 0 -20Z" fill="#9fdcff" strokeWidth={3} opacity={cl((sag - 0.3) * 3)} />}
    {/* the arm: a proud bicep that goes limp */}
    <g transform={`translate(4 -30) rotate(${mix(-20, -150, sag)})`}>
      <path d="M0 0L0 -62" strokeWidth={26} stroke={INK} />
      <path d="M0 0L0 -62" strokeWidth={16} stroke="#ff9a3a" />
      <g transform={`translate(0 -62) rotate(${mix(-75, 10, sag)})`}>
        <path d="M0 0L0 -60" strokeWidth={22} stroke={INK} />
        <path d="M0 0L0 -60" strokeWidth={13} stroke="#ff9a3a" />
        <ellipse cx={-10} cy={-30} rx={mix(30, 9, sag)} ry={mix(24, 10, sag)} fill="#ffa448" strokeWidth={4} />
        <path d={`M${-24 + sag * 10} -38q10 -8 20 0`} stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.6 * (1 - sag)} />
        <circle cy={-68} r={14} fill="#ffd08a" strokeWidth={4} />
      </g>
    </g>
  </g>
);

/* 0  On New Year's Eve, three hundred guests will skate on this lake. Under it lives a fish called Sultan, and nobody has told him. */
const S0: React.FC<T> = ({t}) => {
  const hun = wd(0, 'three'),
    under = wd(0, 'Under'),
    sul = wd(0, 'Sultan'),
    nob = wd(0, 'nobody');
  const v = fly(t, [[0, 900, 330, 1.38], [hun, 920, 470, 1.18], [wd(0, 'lake') + 0.1, 960, 700, 1.12], [under + 0.6, 980, 900, 1.45]]);
  const dv = fly(t, [[under, 900, 140, 1.25], [sul, 960, 420, 1.1], [LE(0) + 1, 1060, 450, 1.12]]);
  const p = pr(t, under + 0.05, under + 0.75, eio),
    sx = mix(-500, 1200, pr(t, under + 0.6, LE(0) + 1, lin)),
    ex = mix(1300, 2500, pr(t, nob - 0.2, LE(0) + 0.8, ei));
  // the invitation flies in at once, then bursts into three hundred envelopes, one for every guest
  const inv = popIn(t, 0.05, 0.5) * (1 - pr(t, hun - 0.2, hun + 0.1, ei)),
    fl = pr(t, hun - 0.2, hun + 1.6, lin);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Place id="lake" v={v} d={1}>
            <Clouds t={t} y={130} n={3} c="#ffffff" o={0.45} v={18} />
            <Shimmer t={t} y0={780} y1={1100} n={60} c="#ffffff" o={0.45} />
            {[...Array(9)].map((_, i) => (
              <Glow key={i} x={[880, 940, 1010, 1080, 1140, 1210, 1290, 1360, 1460][i]} y={[565, 560, 590, 598, 560, 590, 598, 600, 600][i]} r={30 + 6 * sn(t, 1.6, i * 0.2)} c="#ffd98a" o={0.7} />
            ))}
            <g opacity={pr(t, hun, hun + 0.4)}>
              <Skaters t={t} n={70} x0={60} x1={1860} y0={820} y1={1060} s={1.5} show={pr(t, hun, hun + 1.6, lin)} />
            </g>
          </Place>
          <Pop t={t} a={hun + 0.1} b={under} x={960} y={190} s={110} c={GOLD}>
            300 guests
          </Pop>
          <Point t={t} a={wd(0, 'lake') - 0.2} b={under} x={1500} y={860} dx={-40} dy={-170} s={44}>
            on THIS lake
          </Point>
          {fl > 0 &&
            fl < 1 &&
            [...Array(22)].map((_, i) => {
              const g = rnd(i * 3 + 1) * Math.PI * 2,
                d = eo(fl) * (500 + rnd(i * 5) * 900),
                q = pr(fl, 0.55, 1);
              return <Envelope key={i} x={960 + Math.cos(g) * d * 1.3} y={520 + Math.sin(g) * d * 0.7 - fl * 120} s={(0.55 + rnd(i * 7) * 0.4) * (1 - q * 0.6)} a={(rnd(i) - 0.5) * 80 + fl * 200 * (rnd(i * 2) - 0.5)} name="" />;
            })}
          <Confetti t={t} a={hun - 0.2} x={960} y={520} n={46} v={1100} life={2} />
          {inv > 0 && (
            <g transform={`translate(960 ${540 + sn(t, 2.2) * 8}) rotate(${-5 + sn(t, 3) * 1.5 - (1 - inv) * 25}) scale(${inv * (0.9 + 0.12 * pr(t, 0, hun, lin))})`}>
              <Glow x={0} y={0} r={640} c="#fff3c0" o={0.75} />
              <Card x={0} y={0} w={860} h={480}>
                <rect x={-400} y={-210} width={800} height={420} rx={10} fill="none" stroke="#c9a040" strokeWidth={6} />
                <rect x={-384} y={-194} width={768} height={388} rx={6} fill="none" stroke="#c9a040" strokeWidth={2} />
                <Word x={0} y={-104} s={38} c="#8e2a4a">
                  YOU ARE INVITED
                </Word>
                <Word x={0} y={20} s={100} c={INK}>
                  31 December
                </Word>
                <Word x={0} y={112} s={48} c="#2a74d0">
                  skating on the lake
                </Word>
                <circle cx={330} cy={150} r={50} fill="#c0392b" stroke={INK} strokeWidth={4} />
                <path d="M312 136l18 26l18 -26" stroke="#ffd9a0" strokeWidth={6} fill="none" strokeLinecap="round" />
              </Card>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Spark key={i} x={-460 + rnd(i * 4) * 920} y={-280 + rnd(i * 6) * 560} r={22 + 14 * Math.abs(sn(t, 1.1, rnd(i)))} c="#ffffff" />
              ))}
            </g>
          )}
        </g>
      )}
      <Dive id="d0" p={p}>
        <Layer v={dv}>
          <Depth t={t} />
          <Envelope x={ex} y={80 + sn(t, 2.1) * 8} s={1.35} a={sn(t, 2.6) * 8 + 6} />
          <path d={`M${ex - 140} 40q70 -14 140 0t140 0`} stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.6} />
          <Sultan t={t} x={sx} y={520 + sn(t, 3.6) * 20} w={760} a={-3} />
          <Bubbles t={t} n={14} x0={200} x1={1800} y0={100} y1={1000} />
        </Layer>
        <Motes t={t} n={20} c="#e6fbff" o={0.45} r={3} vy={-10} />
      </Dive>
      <Pop t={t} a={nob} x={1220} y={940} s={64} c="#ffffff" r={-3}>
        not invited
      </Pop>
    </g>
  );
};

/* 1  Sultan is a koi ... Fish are very tough, says her father, Mr Bhalla, who has never been one. */
const JX = 975,
  JY = 842,
  WY = 905;
const S1: React.FC<T> = ({t}) => {
  const rise = wd(1, 'Sultan') - 0.3,
    old = wd(1, 'older'),
    feed = wd(1, 'feeds'),
    what = wd(1, 'So'),
    ice = wd(1, 'ice'),
    fish = wd(1, 'Fish'),
    never = wd(1, 'never');
  const v = knock(
    fly(t, [[L(1) - 0.4, 1140, 820, 1.5], [old, 1080, 760, 1.35], [feed + 0.6, 1040, 740, 1.3], [what, 1000, 660, 1.08], [ice + 0.6, 980, 640, 1.05], [fish, 960, 620, 1.06], [fish + 0.35, 560, 560, 1.22], [never - 0.2, 590, 560, 1.28], [never + 0.5, 560, 470, 1.48], [LE(1) + 0.6, 560, 460, 1.5]]),
    t, ice, 10,
  );
  const up = pr(t, rise, rise + 0.7, back) * (1 - pr(t, what + 0.6, what + 1.4, ei)),
    hand = taraAt('tara_feed', JX, JY, 700, 950, 850),
    frost = pr(t, wd(1, 'turns') - 0.2, ice + 0.5, eo),
    gulp = Math.max(0, sn(t, 0.7));
  const showB = t > fish + 0.15;
  return (
    <g>
      <Paint />
      <Place id="jetty" v={v} d={1}>
        <Clouds t={t} y={140} n={3} c="#ffffff" o={0.4} v={16} />
        <Glow x={135} y={160} r={60 + 6 * sn(t, 1.2)} c="#ffd98a" o={0.6} />
        <Glow x={518} y={250} r={40 + 5 * sn(t, 1.4)} c="#ffd98a" o={0.6} />
        <Shimmer t={t} y0={620} y1={1080} x0={980} x1={1920} n={44} c="#ffffff" o={0.4} />
        {/* Sultan comes up for breakfast, beside the end of the jetty */}
        <clipPath id="above1">
          <rect x={900} y={0} width={1100} height={WY + 8} />
        </clipPath>
        {up > 0.01 && (
          <g clipPath="url(#above1)">
            <Sultan t={t} x={1200} y={WY + 250 - up * 170} w={520} a={-62} beat={0.4} />
          </g>
        )}
        {up > 0.05 &&
          [0, 1, 2].map((i) => {
            const q = (t * 0.6 + i / 3) % 1;
            return <ellipse key={i} cx={1220} cy={WY + 4} rx={40 + q * 160} ry={8 + q * 26} fill="none" stroke="#ffffff" strokeWidth={4} opacity={(1 - q) * up * 0.8} />;
          })}
        <Frost t={t} x0={1012} x1={2040} y0={588} y1={1140} p={frost} lean={0} />
        {!showB && <Tara t={t} id="tara_feed" x={JX} y={JY} gh={700} mood={t > what + 0.4 ? 'worry' : 'happy2'} lx={0.6} ly={0.6} />}
        <Flakes t={t} a={feed - 0.2} b={what + 0.4} x={hand[0]} y={hand[1]} wy={WY} />
        {showB && <Bhalla t={t} id="bhalla_boast" x={470} y={1090} h={820} puff={pr(t, wd(1, 'tough') - 0.2, wd(1, 'tough') + 0.3, back) * (1 - pr(t, never, never + 0.5))} />}
      </Place>
      {/* birthday cakes: Sultan is older than Tara */}
      {t > old - 0.1 && t < what + 0.3 && (
        <g>
          {[
            [1560, 230, 'Sultan', '16', 0.15],
            [380, 230, 'Tara', '14', 0],
          ].map(([x, y, who, n, dl]: any, i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${popIn(t, old + dl) * (1 - pr(t, what, what + 0.3))}) rotate(${sn(t, 3, i * 0.3) * 3})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
              <path d="M-90 0H90V70Q0 90 -90 70Z" fill="#ffb3c7" />
              <path d="M-90 0Q-60 24 -30 0Q0 24 30 0Q60 24 90 0" fill="#ffffff" />
              {[-40, 0, 40].map((cx) => (
                <g key={cx}>
                  <rect x={cx - 6} y={-50} width={12} height={50} fill="#9ad6ff" />
                  <path d={`M${cx} -58q-10 -14 0 -30q10 16 0 30Z`} fill="#ffd23a" stroke="#e08a10" strokeWidth={2} transform={`rotate(${sn(t, 0.4, cx) * 8} ${cx} -58)`} />
                </g>
              ))}
              <Word x={0} y={60} s={46} c={INK}>
                {n}
              </Word>
              <Word x={0} y={140} s={40} c="#ffffff" w={800}>
                {''}
              </Word>
              <rect x={-80} y={100} width={160} height={54} rx={27} fill="#ffffff" />
              <Word x={0} y={139} s={36} c={INK}>
                {who}
              </Word>
            </g>
          ))}
        </g>
      )}
      <Pop t={t} a={wd(1, 'turns')} b={fish + 0.15} x={1400} y={210} s={96} c="#dff6ff">
        ICE?
      </Pop>
      {showB && t > wd(1, 'tough') - 0.3 && (
        <g transform={`translate(${mix(1060, 1360, pr(t, never - 0.2, never + 0.5, eio))} 330) scale(${popIn(t, wd(1, 'tough') - 0.3)})`}>
          <Flex t={t} x={0} y={0} s={1.5} sag={pr(t, never, never + 0.6, eo)} />
        </g>
      )}
      <Pop t={t} a={wd(1, 'tough') - 0.2} b={never - 0.1} x={1420} y={960} s={84} c={GOLD} r={-4}>
        very tough!
      </Pop>
    </g>
  );
};

/* 2  But Tara knows a rule ... Heavier water sinks. */
const S2: React.FC<T> = ({t}) => {
  const rule = wd(2, 'rule'),
    grows = wd(2, 'grows'),
    shr = wd(2, 'shrinks'),
    therm = wd(2, 'thermal'),
    so = wd(2, 'So'),
    buck = wd(2, 'bucketful'),
    heavy = wd(2, 'heavier'),
    sink = wd(2, 'sinks');
  const v = fly(t, [[L(2) - 0.4, 820, 560, 1.08], [rule, 860, 560, 1.12], [grows, 930, 560, 1.22], [so - 0.3, 940, 560, 1.24], [so + 0.6, 930, 590, 1.5], [heavy, 930, 600, 1.55], [sink - 0.4, 930, 600, 1.58]]);
  const warmL = 0.58 + 0.12 * pr(t, grows, grows + 0.8, eo) * (1 - pr(t, shr, shr + 0.6)),
    coldL = 0.58 - 0.1 * pr(t, shr, shr + 0.8, eo),
    jugs = 1 - pr(t, buck - 0.4, buck, ei),
    bal = popIn(t, buck - 0.1, 0.5),
    tip = pr(t, heavy - 0.1, heavy + 0.6, back);
  const close = pr(t, sink - 0.5, sink - 0.1, eio),
    q = cl((t - sink + 0.1) / 1.4);
  return (
    <g>
      <Paint />
      <Place id="kitchen" v={v} d={1}>
        <Motes t={t} n={24} c="#fff2c8" o={0.55} r={3.4} vx={6} vy={-6} />
        <polygon points="1560,80 1720,80 1200,1100 820,1100" fill="#fff5d8" opacity={0.18 + 0.04 * sn(t, 3)} style={{mixBlendMode: 'screen'}} />
        <Tara t={t} id="tara_explain" x={mix(330, 520, pr(t, so - 0.4, so + 0.5, eio))} y={1060} gh={780} mood={t > heavy ? 'shock' : t > therm ? 'happy2' : 'sly'} lx={0.7} ly={t > buck ? 0.5 : 0.2} />
        {jugs > 0 && (
          <g opacity={jugs}>
            <Jug t={t} x={800} y={650} s={0.62} level={warmL} warm={1} steam={1} />
            <Jug t={t} x={1060} y={650} s={0.62} level={coldL} warm={0} frost={1} />
            <Tag t={t} a={grows - 0.3} x={800} y={700} c="#e8543f" s={34}>
              warm
            </Tag>
            <Tag t={t} a={shr - 0.3} x={1060} y={700} c="#2a74d0" s={34}>
              cold
            </Tag>
          </g>
        )}
        {bal > 0 && (
          <Balance x={930} y={655} s={0.46 * bal} tip={-tip}>
            {[
              <g key="c">
                <Jug t={t} x={0} y={0} s={0.42} level={0.8} warm={0} />
              </g>,
              <g key="w">
                <Jug t={t} x={0} y={0} s={0.42} level={0.8} warm={1} steam={1} />
              </g>,
            ]}
          </Balance>
        )}
      </Place>
      <Pop t={t} a={grows} b={therm - 0.1} x={1240} y={180} s={70} c="#ffd9c2">
        warm: grows
      </Pop>
      <Pop t={t} a={shr} b={therm - 0.1} x={1240} y={290} s={70} c="#cfeaff">
        cold: shrinks
      </Pop>
      <Pop t={t} a={therm} b={so + 0.4} x={1180} y={230} s={96} c={GOLD}>
        thermal expansion
      </Pop>
      <Pop t={t} a={heavy} b={sink - 0.5} x={960} y={170} s={80} c="#cfeaff">
        same bucket, more water
      </Pop>
      {close > 0 && (
        <g opacity={close}>
          <rect width={1920} height={1080} fill="#fff8ec" opacity={0.55} />
          <g transform={`translate(960 ${mix(1300, 1010, close)})`}>
            <Jug t={t} x={0} y={0} s={2.6} level={0.78} warm={1} />
            {/* a drop of cold, blue water falls in and sinks to the floor of the glass */}
            {t > sink - 0.1 && (
              <g>
                <path
                  d={`M0 ${-860}C${-30 + sn(t, 1.5) * 20} ${mix(-860, -300, q)} ${40} ${mix(-860, -200, q)} ${sn(t, 1.2) * 30} ${mix(-860, -60, q)}`}
                  stroke="#2a74d0"
                  strokeWidth={mix(20, 70, q)}
                  fill="none"
                  strokeLinecap="round"
                  opacity={0.75}
                />
                <ellipse cx={0} cy={-40} rx={170 * q} ry={34 * q} fill="#2a74d0" opacity={0.75 * q} />
                <Blob t={t} x={sn(t, 1.2) * 30} y={mix(-1000, -110, pr(q, 0, 1, eo))} r={64} T={3} mood={q < 1 ? 'shock' : 'happy'} seed={4} />
              </g>
            )}
          </g>
          <Pop t={t} a={sink + 0.2} x={1560} y={200} s={92} c="#cfeaff">
            sinks!
          </Pop>
        </g>
      )}
    </g>
  );
};

/* the lake cut open: blobs of water going round. f = 0 still, 1 turning */
const loopPt = (cx: number, cy: number, rx: number, ry: number, g: number): [number, number] => [cx + Math.cos(g) * rx, cy + Math.sin(g) * ry];

/* 3  Every night, the icy air cools the top of the lake ... That is convection. */
const SHORE = 'M-100 764L336 752L342 738L600 736L588 788L708 798L862 818L1110 824L1242 818L1416 822L1656 836L1770 856L2020 864';
const S3: React.FC<T> = ({t}) => {
  const icy = wd(3, 'icy'),
    top = wd(3, 'top'),
    sinks = wd(3, 'sinks'),
    rises = wd(3, 'rises'),
    chill = wd(3, 'chilled'),
    wheel = wd(3, 'wheel'),
    conv = wd(3, 'convection'),
    cut = wd(3, 'That') - 0.2;
  const v = fly(t, [[L(3) - 0.4, 960, 520, 1.1], [icy, 960, 700, 1.25], [cut, 960, 920, 1.5]]);
  const p = pr(t, cut, cut + 0.6, eio);
  const dv = fly(t, [[cut, 960, 300, 1.4], [rises, 960, 560, 1.12], [wheel, 960, 640, 1.04], [LE(3) + 0.6, 960, 660, 1.06]]);
  const spin = (Math.max(0, t - sinks + 0.3) ** 1.15) * 0.75,
    CX = 960,
    CY = 640,
    RX = 560,
    RY = 400;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Place id="lake" v={v} d={1}>
            <Shimmer t={t} y0={780} y1={1100} n={60} c="#ffffff" o={0.4} />
            {/* the icy air pours down onto the water */}
            {[...Array(12)].map((_, i) => {
              const q = (t * 0.5 + rnd(i)) % 1;
              return t > icy - 0.3 ? (
                <path key={i} d={`M${rnd(i * 3) * 2000 - 100 + q * 300} ${200 + q * 600}q60 -40 120 0t120 0t120 0`} stroke="#ffffff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.8 * pr(t, icy - 0.3, icy + 0.3)} />
              ) : null;
            })}
            <defs>
              <linearGradient id="coldTop" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#4d9ee0" stopOpacity=".7" />
                <stop offset="1" stopColor="#4d9ee0" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* only the water turns cold: the edge follows the painted shore */}
            <path d={`${SHORE}V980H-100Z`} fill="url(#coldTop)" opacity={pr(t, top - 0.2, top + 0.5)} />
            <Moon t={t} x={1010} y={185} r={34} />
          </Place>
          <Dusk o={1} />
          <Pop t={t} a={icy} b={cut} x={760} y={300} s={86} c="#dff6ff">
            icy air
          </Pop>
        </g>
      )}
      <Dive id="d3" p={p}>
        <Layer v={dv}>
          <Depth t={t} />
          <Wheel x={CX} y={CY} rx={RX + 110} ry={RY + 90} spin={t * 0.9} o={pr(t, wheel - 0.3, wheel + 0.4)} />
          {[...Array(10)].map((_, i) => {
            const g = spin + (i / 10) * Math.PI * 2 - Math.PI / 2,
              [x, y] = loopPt(CX, CY, RX, RY, g),
              T = 7 + 2.2 * Math.sin(g - 0.6),
              on = pr(t, sinks - 0.6 + i * 0.12, sinks - 0.2 + i * 0.12, back);
            return <Blob key={i} t={t} x={x} y={y} r={58 * on} T={T} mood={T < 6 ? 'shiver' : T > 8 ? 'happy' : 'calm'} seed={i} />;
          })}
        </Layer>
        <Small x={1820} y={1040} anchor="end">
          not to scale
        </Small>
        <Pop t={t} a={sinks} b={rises - 0.1} x={960} y={560} s={76} c="#cfeaff">
          cold sinks
        </Pop>
        <Pop t={t} a={rises} b={wheel - 0.3} x={960} y={660} s={76} c="#ffd9c2">
          warm rises
        </Pop>
        <Pop t={t} a={conv} x={960} y={640} s={110} c={GOLD}>
          convection
        </Pop>
      </Dive>
    </g>
  );
};

/* ice growing up from the lake floor: a sheet with a jagged, sparkling top that swallows what is on the floor */
const Crystals: React.FC<{t: number; p: number; y: number; x0: number; x1: number}> = ({t, p, y, x0, x1}) => {
  if (p <= 0) return null;
  const n = 18,
    top = (i: number) => y - 300 * pr(p, rnd(i * 5) * 0.25, 0.75 + rnd(i * 5) * 0.25, eo) - rnd(i * 3) * 60 * p,
    xs = [...Array(n + 1)].map((_, i) => mix(x0, x1, i / n)),
    edge = xs.map((x, i) => `L${x} ${top(i)}L${x + (x1 - x0) / n / 2} ${top(i) - 20 - rnd(i * 9) * 50 * p}`).join('');
  return (
    <g>
      <path d={`M${x0} ${y + 60}${edge}L${x1} ${y + 60}Z`} fill="url(#pIce)" stroke="#ffffff" strokeWidth={6} strokeLinejoin="round" opacity={0.55} />
      {[...Array(7)].map((_, i) => {
        const x = mix(x0 + 60, x1 - 60, i / 6);
        return <path key={i} d={`M${x} ${y + 20}L${x + 70} ${Math.max(top(i * 2) + 40, y - 300 * p)}`} stroke="#ffffff" strokeWidth={8} opacity={0.35} strokeLinecap="round" />;
      })}
      {xs.map((x, i) => (i % 2 ? <Spark key={i} x={x + 30} y={top(i) - 30} r={14 + 8 * sn(t, 1.1, i * 0.3)} c="#ffffff" /> : null))}
    </g>
  );
};

/* 4  So where does the coldest water end up? ... a very expensive ice lolly. */
const FLOOR = DEEP + 880;
const S4: React.FC<T> = ({t}) => {
  const where = wd(4, 'where'),
    bot = wd(4, 'bottom'),
    sleeps = wd(4, 'sleeps'),
    freeze = wd(4, 'freeze'),
    lolly = wd(4, 'ice') - 0.15;
  const v = knock(fly(t, [[L(4) - 0.4, 960, 660, 1.06], [where + 0.4, 960, 800, 1.06], [bot, 960, 1300, 1.12], [sleeps, 1000, 1360, 1.35], [freeze, 980, 1300, 1.2], [lolly, 980, 1320, 1.3]]), t, freeze + 0.2, 8);
  const drop = pr(t, where, bot + 0.4, eio);
  const lol = popIn(t, lolly, 0.45);
  return (
    <g>
      <Paint />
      <Layer v={v}>
        <Depth t={t} />
        <Sultan t={t} x={1000} y={FLOOR - 70} w={620} a={2} sleep={1} beat={0.25} />
        {t < lolly + 0.5 &&
          [...Array(9)].map((_, i) => {
            const x = 620 + (i % 5) * 190 + (i > 4 ? 95 : 0),
              y0 = 180 + rnd(i) * 300,
              y1 = FLOOR - 260 - (i > 4 ? 110 : 0) - rnd(i * 3) * 40,
              y = mix(y0, y1, pr(drop, i * 0.04, 0.6 + i * 0.04, eio));
            return <Blob key={i} t={t} x={x + sn(t, 2, i * 0.3) * 8} y={y} r={56} T={1} mood={t > freeze ? 'shock' : 'shiver'} scarf={i % 3 === 0} seed={i + 3} o={1 - pr(t, freeze + 0.4, freeze + 1.2)} />;
          })}
        <Crystals t={t} p={pr(t, freeze, lolly, lin)} y={FLOOR + 20} x0={-200} x1={2120} />
        {t > sleeps - 0.2 &&
          [0, 1, 2].map((i) => {
            const q = (t * 0.45 + i / 3) % 1;
            return (
              <Txt key={i} x={1330 + q * 60} y={FLOOR - 160 - q * 140} s={40 + q * 30} o={Math.sin(q * Math.PI) * (1 - pr(t, freeze, freeze + 0.5))} c="#ffffff">
                z
              </Txt>
            );
          })}
      </Layer>
      <Pop t={t} a={bot} b={freeze - 0.1} x={960} y={190} s={92} c="#cfeaff">
        coldest at the bottom?
      </Pop>
      <Pop t={t} a={freeze} b={lolly - 0.1} x={960} y={190} s={92} c="#ffffff">
        frozen from the floor up
      </Pop>
      <Flash t={t} a={lolly} />
      {lol > 0 && (
        <g transform={`translate(960 560) scale(${lol}) rotate(${-4 + sn(t, 3) * 1.2})`}>
          <rect x={-560} y={-420} width={1120} height={840} rx={30} fill="#fff8ec" stroke={INK} strokeWidth={8} />
          <rect x={-520} y={-380} width={1040} height={640} rx={16} fill="#bfe8ff" />
          <Rays x={0} y={-60} c="#ffffff" o={0.35} a={t * 8} />
          <rect x={-26} y={140} width={52} height={150} rx={20} fill="#e8c48a" stroke={INK} strokeWidth={6} />
          <rect x={-380} y={-300} width={760} height={460} rx={90} fill="url(#pIce)" stroke="#5aa6cc" strokeWidth={8} opacity={0.95} />
          <Sultan t={t} x={0} y={-70} w={560} a={-4} beat={0} />
          <rect x={-380} y={-300} width={760} height={460} rx={90} fill="#e9fbff" opacity={0.35} />
          <path d="M-320 -240Q-200 -290 -80 -270" stroke="#ffffff" strokeWidth={16} fill="none" strokeLinecap="round" />
          <g transform="translate(330 220) rotate(12)">
            <rect x={-150} y={-56} width={300} height={112} rx={20} fill="#ffd23a" stroke={INK} strokeWidth={6} />
            <circle cx={-118} cy={0} r={12} fill="#fff" stroke={INK} strokeWidth={4} />
            <Word x={20} y={20} s={56}>
              ₹99,999
            </Word>
          </g>
          <Word x={0} y={372} s={56} c="#8e2a4a">
            SULTAN BAR
          </Word>
        </g>
      )}
    </g>
  );
};


/* 5  Then we will buy him a heater ... One near the top. One near the bottom. */
const S5: React.FC<T> = ({t}) => {
  const heat = wd(5, 'heater'),
    lake = wd(5, 'lake'),
    tara = wd(5, 'Tara') - 0.25,
    low = wd(5, 'lowers'),
    dive = wd(5, 'One') - 0.5,
    top = wd(5, 'top'),
    bot = wd(5, 'bottom');
  const v1 = fly(t, [[L(5) - 0.4, 1000, 640, 1.15], [heat, 980, 640, 1.18], [wd(5, 'for') - 0.3, 900, 660, 1.1], [tara, 1100, 640, 1.06]]);
  const n = Math.round(3 + 9 * pr(t, wd(5, 'heater', 2) - 0.2, wd(5, 'heater', 2) + 0.3) + 40 * pr(t, wd(5, 'for'), tara, lin));
  const v2 = fly(t, [[tara, 1020, 560, 1.18], [low, 1000, 590, 1.24], [dive, 1040, 760, 1.45]]);
  const v3 = fly(t, [[dive, 960, 380, 1.3], [top, 960, 420, 1.12], [top + 0.3, 960, 420, 1.1], [bot, 960, 1310, 1.12], [LE(5) + 0.6, 960, 1330, 1.14]]);
  const fist = taraAt('tara_lower', 935, 845, 760, 480, 680);
  const d1 = Math.min(380, mix(-80, 1700, pr(t, dive, bot, lin))),
    d2 = mix(-80, 1460, pr(t, dive, bot, eio)),
    p2 = pr(t, tara - 0.2, tara + 0.3),
    p3 = pr(t, dive, dive + 0.6, eio);
  const reel = pr(t, low, dive + 0.3);
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <g>
          <Place id="lounge" v={v1} d={1}>
            <Glow x={700} y={600} r={260 + 20 * sn(t, 0.5)} c="#ffb347" o={0.55} />
            {[...Array(8)].map((_, i) => {
              const q = (t * 0.8 + rnd(i)) % 1;
              return <circle key={i} cx={640 + rnd(i * 3) * 140 + sn(t, 0.7, i) * 10} cy={640 - q * 160} r={4 * (1 - q)} fill="#ffd27a" opacity={1 - q} />;
            })}
            <Glow x={1030} y={110} r={150} c="#fff0c0" o={0.4} />
            <Bhalla t={t} id="bhalla_boast" x={1250} y={1040} h={800} puff={popIn(t, heat - 0.2) * 0.6} />
            {t > heat - 0.2 && <Heater t={t} x={240} y={1060} n={n} s={0.78 * popIn(t, heat - 0.2)} />}
          </Place>
          {t > heat && (
            <g transform={`translate(380 330) scale(${popIn(t, heat)}) rotate(-5)`}>
              <Card x={0} y={0} w={420} h={170}>
                <Word x={0} y={-22} s={36} c="#8e2a4a">
                  LAKE HEATER
                </Word>
                <Word x={0} y={44} s={50}>
                  {`${n * 2} kW`}
                </Word>
              </Card>
            </g>
          )}
          <Pop t={t} a={lake} b={tara - 0.1} x={600} y={150} s={96} c="#ffd9c2" r={3}>
            for a LAKE?
          </Pop>
        </g>
      )}
      <Iris id="i5" x={960} y={560} p={p2} c="#dff6ff">
        {p3 < 1 && (
          <Place id="jetty" v={v2} d={1}>
            <Clouds t={t} y={140} n={3} c="#ffffff" o={0.4} v={16} />
            <Shimmer t={t} y0={620} y1={1080} x0={980} x1={1920} n={44} c="#ffffff" o={0.4} />
            <path d={`M${fist[0]} ${fist[1]}V${mix(fist[1] + 40, WY, reel)}`} stroke="#fff6e0" strokeWidth={4} />
            {reel < 1 && <Thermo t={t} x={fist[0]} y={mix(fist[1] + 120, WY + 40, reel)} h={90} s={0.8} T={11} tag={false} />}
            {reel > 0.6 && <ellipse cx={fist[0]} cy={WY + 2} rx={40 + 30 * Math.abs(sn(t, 0.9))} ry={9} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.8} />}
            <Tara t={t} id="tara_lower" x={935} y={845} gh={760} mood="calm" lx={0.5} ly={0.9} />
          </Place>
        )}
        <Dive id="d5" p={p3}>
          <Layer v={v3}>
            <Depth t={t} />
            <path d={`M960 -100V${d2 - 250}`} stroke="#fff6e0" strokeWidth={5} />
            <Thermo t={t} x={960} y={d1} h={240} s={0.9} T={11} />
            <Thermo t={t} x={960} y={d2} h={240} s={0.9} T={11} />
            <Sultan t={t} x={mix(1500, 1300, pr(t, bot - 0.6, bot + 1))} y={1520} w={520} flip a={-2} beat={0.6} />
            <Bubbles t={t} n={12} x0={300} x1={1700} y0={0} y1={1600} />
          </Layer>
          <Tag t={t} a={top} b={bot - 0.8} x={1450} y={proj(v3, 960, 380)[1] - 140} c="#ff8a5c" s={46}>
            near the top
          </Tag>
          <Tag t={t} a={bot} x={1450} y={proj(v3, 960, 1460)[1] - 150} c="#2a74d0" s={46}>
            near the bottom
          </Tag>
        </Dive>
      </Iris>
      <Pop t={t} a={tara + 0.3} b={dive} x={1500} y={200} s={80} c="#cfeaff">
        cheaper plan
      </Pop>
    </g>
  );
};

/* one half of the split screen: a window onto the lake at depth y, with its thermometer */
const Pane: React.FC<{t: number; x: number; id: string; y: number; T: number; lock?: number; name: string; c: string; children?: any}> = ({t, x, id, y, T, lock = 0, name, c, children}) => {
  const v: View = {cx: 960, cy: y, z: 1.15};
  return (
    <g transform={`translate(${x} 250)`}>
      <rect x={10} y={14} width={820} height={740} rx={36} fill="#0d2a4a" opacity={0.25} />
      <clipPath id={id}>
        <rect width={820} height={740} rx={36} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g transform="translate(-550 -170)">
          <Layer v={v}>
            <Depth t={t} />
          </Layer>
        </g>
        {children}
        <Thermo t={t} x={330} y={600} h={380} s={1.1} T={T} lock={lock} />
      </g>
      <rect width={820} height={740} rx={36} fill="none" stroke="#ffffff" strokeWidth={12} />
      <rect x={200} y={-34} width={420} height={68} rx={34} fill={c} stroke="#ffffff" strokeWidth={6} />
      <Word x={410} y={14} s={38} c="#ffffff">
        {name}
      </Word>
    </g>
  );
};

/* 6  Each night, the numbers fall together ... as if it changed its mind. */
const S6: React.FC<T> = ({t}) => {
  const ten = wd(6, 'Ten'),
    sev = wd(6, 'Seven'),
    fiv = wd(6, 'Five'),
    fou = wd(6, 'Four'),
    stop = wd(6, 'stops'),
    thr = wd(6, 'Three'),
    two = wd(6, 'Two'),
    one = wd(6, 'One'),
    and = wd(6, 'And') - 0.3,
    not = wd(6, 'not'),
    stay = wd(6, 'stays');
  const steps: [number, number][] = [[L(6), 11], [ten, 10], [sev, 7], [fiv, 5], [fou, 4]];
  const fall = (k: [number, number][]) => kf(t, k.flatMap(([a, T], i) => (i ? [[a - 0.25, k[i - 1][1]], [a + 0.1, T]] : [[a, T]])) as [number, number][]);
  const Tb = fall(steps),
    Tt = fall([...steps, [thr, 3], [two, 2], [one, 1]]);
  const nights = [ten, sev, fiv, fou, thr, two, one],
    night = nights.filter((a) => t > a - 0.3).length,
    lock = pr(t, stop - 0.1, stop + 0.3, back);
  const p = pr(t, and, and + 0.6, eio);
  const dv = fly(t, [[and, 960, 420, 1.2], [not, 960, 360, 1.35], [LE(6) + 0.6, 980, 350, 1.4]]);
  const bob = Math.abs(Math.sin((t - not) * 3)) * 40 * cl(1 - (t - not) * 0.2);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Place id="lake" v={{cx: 960, cy: 420 + sn(t, 9) * 10, z: 1.1}} d={1} />
          <rect width={1920} height={1080} fill="#e9f6ff" opacity={0.22} />
          <Dusk o={Math.max(0, ...nights.map((a) => Math.sin(cl((t - a + 0.6) / 1.1) * Math.PI))) * 0.9} />
          {/* a sun and a moon go round for every night */}
          {nights.map((a, i) => {
            const q = cl((t - a + 0.6) / 1.1);
            return q > 0 && q < 1 ? (
              <g key={i} transform={`rotate(${mix(-35, 35, q)} 960 1500)`}>
                <Glow x={960} y={150} r={150} c="#f2f6ff" o={0.8} />
                <path d="M960 90A60 60 0 1 0 972 208A47 47 0 1 1 960 90Z" fill="#fffbe8" stroke="#c9b26a" strokeWidth={3} />
              </g>
            ) : null;
          })}
          <g transform={`translate(960 560) scale(${1 + 0.05 * pr(t, L(6), and, lin)}) translate(-960 -560)`}>
          <Pane t={t} x={110} id="pTop" y={330} T={Tt} name="near the top" c="#ff8a5c" />
          <Pane t={t} x={990} id="pBot" y={1460} T={Tb} lock={lock} name="near the bottom" c="#2a74d0">
            <Sultan t={t} x={640} y={560} w={300} flip beat={0.4} sleep={0.3} />
          </Pane>
          </g>
          <g transform={`translate(1700 120) scale(${popIn(t, ten - 0.3)})`}>
            <rect x={-130} y={-40} width={260} height={80} rx={40} fill="#ffffff" stroke={INK} strokeWidth={5} />
            <Word x={0} y={16} s={42}>
              {`night ${Math.max(1, night)}`}
            </Word>
          </g>
          {t > stop && (
            <g transform={`translate(1400 1010) scale(${lock})`}>
              <rect x={-230} y={-44} width={460} height={88} rx={44} fill="#2a74d0" stroke="#ffffff" strokeWidth={6} />
              <Word x={0} y={18} s={48} c="#ffffff">
                stops at 4°C
              </Word>
            </g>
          )}
          {t > thr - 0.2 && (
            <g transform={`translate(520 1010) scale(${popIn(t, thr - 0.2)})`}>
              <rect x={-230} y={-44} width={460} height={88} rx={44} fill="#ff8a5c" stroke="#ffffff" strokeWidth={6} />
              <Word x={0} y={18} s={48} c="#ffffff">
                keeps falling
              </Word>
            </g>
          )}
        </g>
      )}
      <Iris id="i6" x={520} y={500} p={p} c="#dff6ff">
        <Layer v={dv}>
          <Depth t={t} />
          {/* the water is cold, but it stays up: it bobs like a cork */}
          <Blob t={t} x={960} y={150 + bob} r={90} T={1} mood={t > stay ? 'smug' : 'no'} arms={t > stay ? 'cross' : null} scarf seed={2} num />
          {[...Array(4)].map((_, i) => (
            <Blob key={i} t={t} x={430 + i * 360 + (i > 1 ? 360 : 0)} y={170 + sn(t, 1.8, i * 0.3) * 10} r={62} T={1 + (i % 2)} mood="calm" seed={i + 5} scarf={i % 2 === 0} />
          ))}
          <path d="M960 330V520" stroke={INK} strokeWidth={22} strokeLinecap="round" opacity={0.0} />
        </Layer>
        <g transform={`translate(960 640) scale(1.5)`}>
          <g opacity={pr(t, not - 0.2, not + 0.2)}>
            <path d="M0 -60V60" stroke="#ffffff" strokeWidth={26} strokeLinecap="round" />
            <path d="M-40 30L0 80L40 30" stroke="#ffffff" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M0 -60V60" stroke="#2a74d0" strokeWidth={13} strokeLinecap="round" />
            <path d="M-40 30L0 80L40 30" stroke="#2a74d0" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {t > not && (
            <g transform={`scale(${popIn(t, not)})`}>
              <circle r={70} fill="#e5484d" stroke="#ffffff" strokeWidth={8} />
              <path d="M-30 -30L30 30M30 -30L-30 30" stroke="#ffffff" strokeWidth={16} strokeLinecap="round" />
            </g>
          )}
        </g>
        <Pop t={t} a={stay} x={960} y={950} s={96} c={GOLD}>
          stays on top
        </Pop>
      </Iris>
    </g>
  );
};

/* the glass panel that carries a graph */
const Panel: React.FC<{x: number; y: number; w: number; h: number; s?: number; children: any}> = ({x, y, w, h, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={34} fill="#0d2a4a" opacity={0.2} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="url(#pPanel)" stroke="#ffffff" strokeWidth={8} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="none" stroke={INK} strokeWidth={3} opacity={0.35} />
    {children}
  </g>
);
/* volume of a kilogram of water against temperature, with the dip at four drawn far deeper than it is */
const vol = (T: number) => 0.18 * ((T - 4) / 6) ** 2 * (T < 4 ? 1.1 : 1);
const GX = (T: number) => -400 + (T / 10) * 800,
  GY = (V: number) => 170 - V * 1200;

/* 7  Here, water breaks the rule ... the anomalous behaviour of water. */
const S7: React.FC<T> = ({t}) => {
  const brk = wd(7, 'breaks'),
    bet = wd(7, 'Between'),
    zero = wd(7, 'zero'),
    sw = wd(7, 'swells'),
    light = wd(7, 'lighter'),
    flo = wd(7, 'floats'),
    anom = wd(7, 'anomalous');
  const v = fly(t, [[L(7) - 0.4, 1060, 600, 1.12], [brk, 1080, 580, 1.2], [bet - 0.3, 1090, 560, 1.22], [bet + 0.4, 1000, 540, 1.06], [LE(7) + 0.6, 980, 540, 1.1]]);
  const Tn = kf(t, [[bet, 10], [zero - 0.2, 4], [sw - 0.3, 4], [sw + 0.9, 0]]),
    V = vol(Tn),
    g = pr(t, bet - 0.2, bet + 0.5, eio),
    draw = pr(t, bet, bet + 1.6, lin),
    rip = pr(t, brk, brk + 0.5, eo);
  const pts = [...Array(51)].map((_, i) => 10 - i * 0.2).filter((T) => T >= 10 - draw * 10.01),
    path = 'M' + pts.map((T) => `${GX(T)} ${GY(vol(T))}`).join('L'),
    rise = pr(t, flo - 0.3, flo + 1, eo) * 70;
  return (
    <g>
      <Paint />
      <Place id="library" v={v} d={1}>
        <Glow x={290} y={360} r={120 + 10 * sn(t, 1.2)} c="#ffd98a" o={0.6} />
        <Glow x={1250} y={480} r={110} c="#ffd98a" o={0.5} />
        <Motes t={t} n={26} c="#fff2c8" o={0.55} r={3.4} vx={6} vy={-5} />
        <Tara t={t} id="tara_explain" x={mix(1180, 1640, pr(t, bet - 0.4, bet + 0.4))} y={1050} gh={800} mood={t > sw ? 'shock' : 'sly'} lx={-0.6} ly={0.1} />
      </Place>
      {/* the rule from the kitchen, torn in two */}
      {t < bet + 0.4 && (
        <g transform={`translate(560 330) scale(${popIn(t, L(7) - 0.2) * (1 - pr(t, bet, bet + 0.4))})`}>
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d * rip * 60} ${rip * 40}) rotate(${d * rip * 14})`}>
              <clipPath id={`rip${d}`}>
                <path d={d < 0 ? 'M-400 -200H10L-20 -60L20 40L-10 200H-400Z' : 'M400 -200H10L-20 -60L20 40L-10 200H400Z'} />
              </clipPath>
              <g clipPath={`url(#rip${d})`}>
                <Card x={0} y={0} w={560} h={220}>
                  <Word x={0} y={-36} s={38} c="#8e2a4a">
                    THE RULE
                  </Word>
                  <Word x={0} y={40} s={48}>
                    cools, so shrinks
                  </Word>
                </Card>
              </g>
            </g>
          ))}
        </g>
      )}
      {g > 0 && (
        <g opacity={g} transform={`translate(0 ${(1 - g) * 60})`}>
          <g transform={`translate(420 700) scale(${1 + 0.12 * pr(t, anom - 0.3, anom + 0.9, eio)}) translate(-420 -700)`}>
          <Panel x={620} y={560} w={1100} h={760}>
            <Word x={-440} y={-300} s={44} anchor="start">
              volume
            </Word>
            <path d="M-440 200H450M-440 200V-260" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
            {[0, 2, 4, 6, 8, 10].map((T) => (
              <g key={T}>
                <path d={`M${GX(T)} 200v16`} stroke={INK} strokeWidth={5} />
                <Word x={GX(T)} y={262} s={40} c={T === 4 ? '#2a74d0' : INK}>
                  {`${T}°`}
                </Word>
              </g>
            ))}
            <rect x={GX(0)} y={-260} width={GX(4) - GX(0)} height={460} rx={20} fill="#ffe27a" opacity={0.45 * pr(t, anom - 0.2, anom + 0.4) * (0.8 + 0.2 * sn(t, 0.8))} />
            <path d={path} stroke="#ffffff" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={path} stroke="#2a74d0" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M${GX(4)} ${GY(0)}V200`} stroke="#2a74d0" strokeWidth={4} strokeDasharray="10 12" />
            {t > bet && <Blob t={t} x={GX(Tn)} y={GY(V) - 40} r={36} T={Tn} mood={Tn < 4 ? 'happy' : 'shiver'} seed={7} />}
            <Small x={440} y={-300} anchor="end" c="#2a74d0">
              dip exaggerated
            </Small>
          </Panel>
          </g>
          {/* a cube of the same water: it shrinks to four degrees, then swells and floats */}
          <g transform={`translate(1330 ${700 - rise + sn(t, 2) * 6 * pr(t, flo, flo + 1)})`}>
            <ellipse cy={10 + rise} rx={150} ry={18} fill="#0d2a4a" opacity={0.15} />
            <rect x={-(100 + V * 700)} y={-(200 + V * 1400)} width={200 + V * 1400} height={200 + V * 1400} rx={26} fill={mixc(tCol(Tn), '#9fd2f5', 0.35)} stroke={INK} strokeWidth={6} opacity={0.95} />
            <rect x={-(80 + V * 680)} y={-(180 + V * 1360)} width={34} height={120} rx={17} fill="#fff" opacity={0.6} />
            <Word x={0} y={-(100 + V * 700) + 16} s={48} c={INK}>
              {`${Math.round(Tn)}°C`}
            </Word>
          </g>
        </g>
      )}
      <Pop t={t} a={zero - 0.2} b={sw - 0.1} x={1340} y={190} s={72} c="#ffffff">
        smallest at 4°
      </Pop>
      <Pop t={t} a={sw} b={anom - 0.1} x={1340} y={190} s={90} c={GOLD}>
        it swells!
      </Pop>
      <Pop t={t} a={anom} x={960} y={1010} s={84} c={GOLD}>
        anomalous behaviour
      </Pop>
    </g>
  );
};

/* density of water from 0 to 8 °C, as bars; the differences are drawn far bigger than they are */
const dens = (T: number) => 1 - 0.09 * Math.abs(T - 4) ** 1.3 * (T < 4 ? 1.03 : 1);
const barH = (T: number) => 80 + 420 * dens(T);

/* 8  So water is densest at four degrees Celsius ... piles up on the roof. */
const S8: React.FC<T> = ({t}) => {
  const den = wd(8, 'densest'),
    four = wd(8, 'four'),
    not = wd(8, 'Not'),
    that = wd(8, 'That') - 0.3,
    sink = wd(8, 'sinks'),
    stay = wd(8, 'stays'),
    pile = wd(8, 'piles'),
    roof = wd(8, 'roof');
  const v = fly(t, [[L(8) - 0.4, 700, 560, 1.15], [den, 720, 540, 1.22], [that, 760, 540, 1.3]]);
  const p = pr(t, that, that + 0.6, eio);
  const dv = fly(t, [[that, 960, 500, 1.04], [sink, 960, 700, 1.04], [stay, 960, 1180, 1.05], [pile - 0.2, 960, 1150, 1.04], [roof, 960, 520, 1.04], [LE(8) + 0.6, 960, 500, 1.05]]);
  const crown = pr(t, four - 0.1, four + 0.5, back);
  const fall = pr(t, sink - 0.2, stay, eio);
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Place id="library" v={v} d={1}>
            <Glow x={290} y={360} r={120 + 10 * sn(t, 1.2)} c="#ffd98a" o={0.6} />
            <Motes t={t} n={22} c="#fff2c8" o={0.5} r={3.4} vx={6} vy={-5} />
          </Place>
          <Panel x={960} y={560} w={1500} h={820}>
            <Word x={-680} y={-330} s={44} anchor="start">
              which water is heaviest?
            </Word>
            <Small x={680} y={385} anchor="end" c="#2a74d0">
              exaggerated
            </Small>
            {[...Array(9)].map((_, T) => {
              const x = -600 + T * 150,
                h = barH(T) * pr(t, L(8) + T * 0.06, L(8) + 0.6 + T * 0.06, eo),
                hi = T === 4 ? pr(t, den - 0.1, den + 0.4) : 0;
              return (
                <g key={T}>
                  <rect x={x - 52} y={250 - h} width={104} height={h} rx={18} fill={mixc('#e4f7ff', '#2a74d0', (dens(T) - 0.3) / 0.7)} stroke={hi > 0.5 ? GOLD : INK} strokeWidth={hi > 0.5 ? 10 : 5} />
                  <rect x={x - 36} y={260 - h} width={18} height={Math.max(0, h - 30)} rx={9} fill="#fff" opacity={0.5} />
                  <Word x={x} y={316} s={42} c={T === 4 ? '#2a74d0' : INK}>
                    {`${T}°`}
                  </Word>
                </g>
              );
            })}
            {t > four - 0.3 && <Blob t={t} x={0} y={250 - barH(4) - 64} r={62} T={4} mood="smug" crown={crown} seed={3} />}
            {t > not && (
              <g transform={`translate(-600 ${250 - barH(0) - 70}) scale(${popIn(t, not)})`}>
                <circle r={50} fill="#e5484d" stroke="#ffffff" strokeWidth={6} />
                <path d="M-20 -20L20 20M20 -20L-20 20" stroke="#ffffff" strokeWidth={12} strokeLinecap="round" />
              </g>
            )}
          </Panel>
          <Pop t={t} a={den} b={that} x={1460} y={250} s={84} c={GOLD}>
            densest: 4°C
          </Pop>
        </g>
      )}
      <Iris id="i8" x={960} y={360} p={p} c="#dff6ff">
        <Layer v={dv}>
          <Depth t={t} />
          {/* the bands settle: 4 at the bottom, colder and colder up to the surface */}
          {[4, 3, 2, 1, 0].map((T, k) => {
            const top = DEEP + 860 - (k + 1) * 330,
              on = k === 0 ? fall : pr(t, pile - 0.4 + (k - 1) * 0.25, pile + 0.1 + (k - 1) * 0.25, eo);
            return (
              <g key={T} opacity={on * 0.42}>
                <rect x={-120} y={top} width={2160} height={330} fill={tCol(T)} />
              </g>
            );
          })}
          <Blob t={t} x={960} y={mix(200, DEEP + 760, fall)} r={90} T={4} mood={fall >= 1 ? 'smug' : 'happy'} crown={1} seed={3} num />
          {[3, 2, 1, 0].map((T, k) => {
            const on = pr(t, pile - 0.4 + k * 0.25, pile + 0.1 + k * 0.25, back);
            return <Blob key={T} t={t} x={560 + k * 270} y={DEEP + 860 - (k + 2) * 330 + 160 + (1 - on) * -300} r={70 * on} T={T} mood="shiver" scarf={T < 2} seed={k + 10} num />;
          })}
        </Layer>
        <Small x={1820} y={1040} anchor="end">
          not to scale
        </Small>
        <Pop t={t} a={roof - 0.2} x={960} y={130} s={84} c="#ffffff">
          colder on top
        </Pop>
      </Iris>
    </g>
  );
};

/* a honeycomb of molecules (the A sites of a hexagonal net, edge HA); each A bonds down, up-left and up-right to its neighbours */
const HA = 140;
const HEX = (() => {
  const out: [number, number, number][] = [],
    w = Math.sqrt(3) * HA;
  for (let r = -4; r <= 4; r++)
    for (let c = -9; c <= 9; c++) {
      const x = c * w + r * (w / 2) - (r * w) / 2 + (r % 2 ? w / 2 : 0),
        y = r * 1.5 * HA;
      if (Math.abs(x) > 1150) continue;
      out.push([x, y, 0], [x, y + HA, 1]);
    }
  return out;
})();

/* 9  Why? Near freezing ... keeps bursting in the freezer. */
const S9: React.FC<T> = ({t}) => {
  const near = wd(9, 'Near'),
    link = wd(9, 'link'),
    gaps = wd(9, 'gaps'),
    fin = wd(9, 'finished'),
    nine = wd(9, 'nine'),
    that = wd(9, 'That', 2) - 0.3,
    mango = wd(9, 'mango'),
    burst = wd(9, 'bursting');
  const zoom = pr(t, L(9) - 0.2, near + 0.2, ei),
    iris = pr(t, near - 0.2, near + 0.4, eio);
  const dv = fly(t, [[L(9) - 0.4, 960, 300, 1.2], [near, 960, 300, 2.4]]);
  const k = pr(t, link - 0.2, link + 1.4, eio),
    ice = pr(t, fin - 0.2, fin + 0.4, eo);
  const kit = pr(t, nine - 0.5, nine - 0.1, eio);
  const kv = fly(t, [[nine - 0.5, 930, 600, 1.5], [that, 900, 610, 1.55], [that + 0.6, 560, 580, 1.4], [LE(9) + 0.6, 560, 580, 1.44]]);
  const door = pr(t, mango - 0.4, mango + 0.2, back);
  return (
    <g>
      <Paint />
      {iris < 1 && (
        <Layer v={dv}>
          <Depth t={t} />
          <Blob t={t} x={960} y={300} r={70} T={0.5} mood="shiver" scarf seed={2} />
        </Layer>
      )}
      <Iris id="i9" x={960} y={330} p={iris} c="#ffffff">
        {kit < 1 && (
          <g>
            <defs>
              <radialGradient id="molBg" cx=".5" cy=".45" r=".75">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset=".6" stopColor={mixc('#cdeeff', '#e8f8ff', ice)} />
                <stop offset="1" stopColor={mixc('#8fd0f2', '#bfe6fa', ice)} />
              </radialGradient>
            </defs>
            <rect width={1920} height={1080} fill="url(#molBg)" />
            {[...Array(14)].map((_, i) => (
              <circle key={i} cx={(rnd(i) * 2100 + t * 10 * (rnd(i * 2) - 0.5)) % 2000} cy={rnd(i * 3) * 1080} r={30 + rnd(i * 5) * 70} fill="#ffffff" opacity={0.25 + 0.15 * sn(t, 3 + i * 0.2)} />
            ))}
            <g transform={`translate(960 560) scale(${mix(1.05, 0.92, k)}) rotate(${sn(t, 12) * 2})`}>
              {/* the glowing gaps */}
              {k > 0.5 &&
                HEX.filter((_, i) => i % 2 === 0).map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y - HA} r={HA * 0.62} fill="#fff6c8" opacity={(k - 0.5) * 1.2 * pr(t, gaps - 0.3, gaps + 0.3) * (0.6 + 0.4 * sn(t, 1.4, i * 0.1))} />
                ))}
              {HEX.map(([x, y, s], i) => {
                // liquid: crowded together near the middle and jostling; pattern: spread out on the honeycomb
                const lx = x * 0.68 + Math.sin(t * 2.1 + i * 1.7) * 40 * (1 - k),
                  ly = y * 0.68 + Math.cos(t * 1.8 + i * 2.3) * 40 * (1 - k),
                  X = mix(lx, x, k),
                  Y = mix(ly, y, k),
                  a = mix(rnd(i) * 360 + t * 40 * (rnd(i * 3) - 0.5), s ? 180 : 0, k);
                return <Mol key={i} x={X} y={Y} r={30} a={a} />;
              })}
              {k > 0.2 &&
                HEX.map(([x, y, s], i) =>
                  s === 0 ? (
                    <g key={i} opacity={(k - 0.2) * 1.25}>
                      <path d={`M${x} ${y}V${y + HA}M${x} ${y}l${(Math.sqrt(3) * HA) / 2} ${-HA / 2}M${x} ${y}l${(-Math.sqrt(3) * HA) / 2} ${-HA / 2}`} stroke={mixc('#2a74d0', '#7fd0ff', ice)} strokeWidth={9} strokeDasharray="14 10" fill="none" strokeLinecap="round" />
                    </g>
                  ) : null,
                )}
            </g>
            {ice > 0 && <rect width={1920} height={1080} fill="#e9fbff" opacity={ice * 0.25} />}
            {ice > 0 && <Sparks t={t} n={18} x={100} y={100} w={1720} h={880} r={22} c="#ffffff" />}
            <Pop t={t} a={link} b={fin - 0.1} x={960} y={130} s={84} c={GOLD}>
              an open pattern
            </Pop>
            <Pop t={t} a={fin} b={nine - 0.5} x={960} y={130} s={110} c="#ffffff">
              ICE
            </Pop>
            <Small x={1820} y={1040} anchor="end">
              molecules hugely enlarged
            </Small>
          </g>
        )}
        {kit > 0 && (
          <g opacity={kit}>
            <Place id="kitchen" v={kv} d={1}>
              <Motes t={t} n={20} c="#fff2c8" o={0.5} r={3.4} vx={6} vy={-6} />
              {/* the same water, liquid and frozen: the ice needs about 9 % more room */}
              <g transform="translate(920 655)">
                {[0, 1].map((i) => {
                  const h = i ? 200 * 1.09 : 200,
                    x = i ? 120 : -120;
                  return (
                    <g key={i} transform={`translate(${x} 0)`}>
                      <ellipse cy={4} rx={90} ry={10} fill="#1d3550" opacity={0.2} />
                      <rect x={-70} y={-h} width={140} height={h} rx={10} fill={i ? 'url(#pIce)' : '#5fb0e8'} stroke={INK} strokeWidth={5} />
                      <rect x={-56} y={-h + 12} width={14} height={h - 24} rx={7} fill="#fff" opacity={0.6} />
                      <Word x={6} y={-h / 2 + 12} s={34} c={i ? '#2a74d0' : '#ffffff'}>
                        {i ? 'ice' : 'water'}
                      </Word>
                      {i === 1 && <Spark x={40} y={-h + 20} r={18 * Math.abs(sn(t, 1.2))} c="#ffffff" />}
                    </g>
                  );
                })}
                <path d="M200 -200H226V-218H200" stroke="#e8543f" strokeWidth={6} fill="none" opacity={pr(t, nine, nine + 0.4) * (1 - pr(t, that - 0.3, that))} />
              </g>
              {/* the freezer door swings open on a row of burst bottles */}
              {t > that && (
                <g>
                  <rect x={8} y={110} width={226} height={760} fill="#eef9ff" stroke={INK} strokeWidth={5} opacity={door} />
                  <Glow x={120} y={400} r={260} c="#ffffff" o={0.6 * door} />
                  {[470, 760].map((y) => (
                    <rect key={y} x={12} y={y} width={218} height={12} fill="#b9d6e6" stroke={INK} strokeWidth={2} opacity={door} />
                  ))}
                  {[0, 1, 2].map((i) => (
                    <g key={i} opacity={door}>
                      <Bottle t={t} x={[60, 175, 120][i]} y={[470, 470, 760][i]} s={0.5} burst={pr(t, burst - 0.3 + i * 0.25, burst + 0.1 + i * 0.25, back)} ice={1} />
                    </g>
                  ))}
                  <g transform={`translate(234 110) scale(${mix(1, -0.5, door)} 1)`}>
                    <rect x={-226} y={0} width={226} height={760} fill="url(#pSteel)" stroke={INK} strokeWidth={5} />
                    <rect x={-200} y={260} width={16} height={240} rx={8} fill="#7b8d98" />
                  </g>
                  <Bhalla t={t} id="bhalla_quiet" x={520} y={1060} h={700} />
                </g>
              )}
            </Place>

            <Pop t={t} a={nine} b={that} x={1350} y={230} s={110} c={GOLD}>
              +9% room
            </Pop>
            <Pop t={t} a={burst} x={1390} y={220} s={84} c="#ffd25a">
              pop! pop! pop!
            </Pop>
          </g>
        )}
      </Iris>
    </g>
  );
};


/* the frozen lake seen from the shore: white ice over the water of the painting, from x0 to x1 */
const LakeIce: React.FC<{t: number; x0?: number; x1?: number; o?: number}> = ({t, x0 = -120, x1 = 2040, o = 1}) =>
  x1 - x0 < 2 ? null : (
    <g opacity={o}>
      <defs>
        <linearGradient id="lakeIce" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#eef8ff" stopOpacity=".92" />
          <stop offset=".5" stopColor="#d6eefa" stopOpacity=".88" />
          <stop offset="1" stopColor="#bfe2f4" stopOpacity=".9" />
        </linearGradient>
      </defs>
      <path d={`M${x0} 770L${x1} 770${[...Array(9)].map((_, i) => `L${x1 + (x1 < 2000 ? (i % 2 ? 30 : -20) * rnd(i + 3) : 0)} ${770 + i * 46}`).join('')}L${x1} 1140L${x0} 1140${[...Array(9)].map((_, i) => `L${x0 - (x0 > -100 ? (i % 2 ? 30 : -20) * rnd(i + 7) : 0)} ${1140 - i * 46}`).join('')}Z`} fill="url(#lakeIce)" stroke="#ffffff" strokeWidth={3} />
      {[...Array(7)].map((_, i) => {
        const x = mix(x0, x1, (i + 0.5) / 7);
        return <path key={i} d={`M${x - 160} ${820 + i * 40}q100 -20 200 6t180 -4`} stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.8} />;
      })}
      {[...Array(10)].map((_, i) => {
        const x = mix(x0, x1, rnd(i * 3));
        return <Spark key={i} x={x} y={800 + rnd(i * 5) * 300} r={8 + 10 * Math.abs(sn(t, 1.6, rnd(i)))} c="#ffffff" />;
      })}
      <path d={`M${x0} 772H${x1}`} stroke="#ffffff" strokeWidth={6} />
    </g>
  );

/* soft bands of water, 0 °C under the ice down to 4 °C at the floor; quilt = how much they look like a blanket */
const BANDS = [0, 1, 2, 3, 4],
  BTOP = 60,
  BH = (DEEP + 900 - BTOP) / 5;
const Layers: React.FC<{t: number; o?: number; quilt?: number; show?: (T: number) => number}> = ({t, o = 1, quilt = 0, show}) => (
  <g opacity={o}>
    {BANDS.map((T, i) => {
      const y = BTOP + i * BH,
        on = show ? show(T) : 1;
      return on <= 0 ? null : (
        <g key={T} opacity={on}>
          <rect x={-120} y={y} width={2160} height={BH} fill={tCol(T)} opacity={0.38} />
          <path d={`M-120 ${y + BH}${[...Array(12)].map((_, k) => `q90 ${k % 2 ? 14 : -14} 180 0`).join('')}`} stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.6} />
          {quilt > 0 && (
            <g opacity={quilt * 0.4} stroke="#ffffff" strokeWidth={4} strokeDasharray="14 12" fill="none">
              {[...Array(14)].map((_, k) => (
                <path key={k} d={`M${-120 + k * 170} ${y + 12}L${-120 + k * 170 + 160} ${y + BH - 12}M${-120 + k * 170 + 160} ${y + 12}L${-120 + k * 170} ${y + BH - 12}`} />
              ))}
              {[...Array(14)].map((_, k) => (
                <circle key={'b' + k} cx={-40 + k * 170} cy={y + BH / 2} r={8} fill={mixc(tCol(T), '#ffffff', 0.5)} strokeDasharray="0" />
              ))}
            </g>
          )}
        </g>
      );
    })}
  </g>
);

/* 10  So the lake freezes from the top ... The thicker the lid, the slower it creeps. */
const S10: React.FC<T> = ({t}) => {
  const frz = wd(10, 'freezes'),
    lid = wd(10, 'lid'),
    lies = wd(10, 'lies') - 0.8,
    calm = wd(10, 'calm'),
    stops = wd(10, 'stops'),
    heat = wd(10, 'Heat') - 0.3,
    cond = wd(10, 'conduction'),
    thick = wd(10, 'thicker'),
    slow = wd(10, 'slower');
  const v1 = knock(fly(t, [[L(10) - 0.4, 960, 760, 1.25], [frz, 960, 800, 1.3], [lid, 960, 820, 1.34]]), t, lid, 14);
  const close = pr(t, lid - 0.1, lid + 0.15, eio),
    slide = pr(t, frz - 0.2, lid, (x) => x * x * 0.6 + x * 0.4);
  const p2 = pr(t, lies, lies + 0.5, eio),
    dv = fly(t, [[lies, 960, 500, 1.15], [stops, 960, 640, 1.06], [heat, 960, 640, 1.06]]);
  const p3 = pr(t, heat, heat + 0.5, eio);
  // the wheel slows and stops
  const sp = (x: number) => (x < lies ? x : x < stops ? lies + (stops - lies) / 2 - (stops - x) ** 2 / (2 * (stops - lies)) : lies + (stops - lies) / 2);
  const th = mix(90, 230, pr(t, thick - 0.2, thick + 0.8, eo)),
    speed = 140 / th,
    v3 = fly(t, [[heat, 960, 120, 1.3], [cond, 960, 140, 1.28], [thick, 960, 170, 1.24], [LE(10) + 0.6, 960, 180, 1.22]]);
  return (
    <g>
      <Paint />
      {p2 < 1 && (
        <g>
          <Place id="lake" v={v1} d={1}>
            <Shimmer t={t} y0={780} y1={1100} n={60} c="#ffffff" o={0.4 * (1 - slide)} />
            <LakeIce t={t} x0={-120} x1={mix(-120, 960, slide) + close * 10} />
            <LakeIce t={t} x0={mix(2040, 960, slide) - close * 10} x1={2040} />
            {t > lid - 0.05 && t < lid + 0.9 && (
              <g opacity={1 - pr(t, lid + 0.4, lid + 0.9)}>
                <Glow x={960} y={880} r={360 * pr(t, lid - 0.05, lid + 0.3, eo)} c="#ffffff" o={0.8} />
                {[...Array(14)].map((_, i) => {
                  const g = (i / 14) * Math.PI * 2 + rnd(i),
                    d = 60 + 360 * pr(t, lid - 0.05, lid + 0.7, eo) * (0.6 + 0.4 * rnd(i * 3));
                  return <Spark key={i} x={960 + Math.cos(g) * d * 1.6} y={880 + Math.sin(g) * d * 0.5} r={34 * (1 - pr(t, lid + 0.2, lid + 0.9))} c="#ffffff" />;
                })}
                <path d="M960 790L948 830L972 860L950 900L966 960" stroke="#ffffff" strokeWidth={6} fill="none" strokeLinejoin="round" />
              </g>
            )}
          </Place>
          <Pop t={t} a={lid} b={lies + 0.3} x={960} y={300} s={110} c="#ffffff">
            a lid
          </Pop>
          <Pop t={t} a={frz} b={lid - 0.1} x={960} y={300} s={86} c="#dff6ff">
            from the top
          </Pop>
        </g>
      )}
      <Iris id="i10" x={960} y={300} p={p2} c="#dff6ff">
        {p3 < 1 && (
          <g>
            <Layer v={dv}>
              <Depth t={t} />
              <Layers t={t} o={pr(t, calm - 0.4, calm + 0.4)} />
              <Wheel x={960} y={700} rx={650} ry={460} spin={sp(t) * 0.9} o={1 - pr(t, stops, stops + 0.6)} />
              <IceSlab t={t} x0={-120} x1={2040} y={-60} th={110} />
              {BANDS.map((T, i) => (
                <Blob key={T} t={t} x={420 + i * 270} y={BTOP + i * BH + BH / 2} r={56} T={T} mood={t > stops ? 'sleep' : 'calm'} scarf={T < 2} seed={i + 20} />
              ))}
            </Layer>
            <Pop t={t} a={calm} b={stops - 0.1} x={960} y={640} s={80} c="#ffffff">
              calm layers
            </Pop>
            <Pop t={t} a={stops} x={960} y={640} s={80} c="#ffffff">
              no more turning
            </Pop>
            <Small x={1820} y={1040} anchor="end">
              not to scale
            </Small>
          </g>
        )}
        <Dive id="d10" p={p3}>
          {/* a section: the air above, the ice, the water below. Heat creeps up through the ice */}
          <Layer v={v3}>
            <Depth t={t} />
            <g>
              <clipPath id="air10">
                <rect x={-200} y={-900} width={2400} height={900} />
              </clipPath>
              <g clipPath="url(#air10)">
                <g transform={`translate(0 ${-th - 800})`}>
                  <Pic id="lake" x={-96} y={-54} w={2112} />
                </g>
                <rect x={-200} y={-900} width={2400} height={900} fill="#f4fbff" opacity={0.3} />
              </g>
            </g>
            <IceSlab t={t} x0={-120} x1={2040} y={-th} th={th + 10} />
            {[...Array(26)].map((_, i) => {
              const q = (((t - heat) * speed * (0.18 + rnd(i) * 0.1) + rnd(i * 3)) % 1),
                y = mix(140, -th - 80, q),
                x = 100 + rnd(i * 7) * 1720 + sn(t, 2, rnd(i)) * 16;
              return (
                <g key={i} opacity={Math.sin(q * Math.PI) * 0.95}>
                  <circle cx={x} cy={y} r={30} fill="#ffb25a" opacity={0.3} />
                  <circle cx={x} cy={y} r={15} fill="#ff8a3a" stroke="#ffffff" strokeWidth={4} />
                </g>
              );
            })}
          </Layer>
          <Pop t={t} a={cond} x={960} y={150} s={110} c={GOLD}>
            conduction
          </Pop>
          <Point t={t} a={thick} x={1500} y={proj(v3, 1500, -th / 2)[1]} dx={-100} dy={300} s={46}>
            thicker ice
          </Point>
          <Pop t={t} a={slow} x={500} y={1000} s={76} c="#ffd9c2">
            slower
          </Pop>
        </Dive>
      </Iris>
    </g>
  );
};

/* 11  But the lake has made itself a blanket ... Cold, but never frozen. */
const S11: React.FC<T> = ({t}) => {
  const blank = wd(11, 'blanket'),
    zero = wd(11, 'Zero'),
    one = wd(11, 'one'),
    two = wd(11, 'two'),
    thr = wd(11, 'three'),
    four = wd(11, 'four'),
    slows = wd(11, 'slows'),
    wait = wd(11, 'waits'),
    cold = wd(11, 'Cold');
  const at = [zero, one, two, thr, four];
  const v = fly(t, [[L(11) - 0.4, 960, 470, 1.12], [blank, 960, 520, 1.04], [zero - 0.2, 960, 420, 1.2], [one, 960, 600, 1.2], [two, 960, 800, 1.2], [thr, 960, 1000, 1.2], [four, 960, 1250, 1.2], [slows, 1000, 1360, 1.3], [LE(11) + 0.6, 1000, 1370, 1.34]]);
  return (
    <g>
      <Paint />
      <Layer v={v}>
        <Depth t={t} />
        <Layers t={t} quilt={pr(t, blank - 0.2, blank + 0.6)} />
        <IceSlab t={t} x0={-120} x1={2040} y={-60} th={120} />
        {BANDS.slice(0, 4).map((T, i) => (
          <g key={T}>
            <Blob t={t} x={1450 - i * 110} y={BTOP + i * BH + BH / 2 + 10} r={60} T={T} mood="sleep" scarf={T < 2} seed={i + 30} />
            {(() => {
              const bx = 1450 - i * 110,
                by = BTOP + i * BH + BH / 2 + 10,
                o = pr(t, blank - 0.1, blank + 0.5),
                d = (1 - o) * -60;
              return (
                <g opacity={o} transform={`translate(0 ${d})`} strokeLinejoin="round">
                  <path d={`M${bx - 64} ${by + 22}Q${bx} ${by + 8} ${bx + 64} ${by + 22}L${bx + 84} ${by + 84}Q${bx + 54} ${by + 76} ${bx + 28} ${by + 88}Q${bx} ${by + 78} ${bx - 28} ${by + 88}Q${bx - 54} ${by + 76} ${bx - 84} ${by + 84}Z`} fill={mixc(['#ffb3c7', '#ffd98a', '#b9f0d6', '#c9b8ff'][i], '#ffffff', 0.2)} stroke={INK} strokeWidth={4} />
                  <path d={`M${bx - 64} ${by + 23}Q${bx} ${by + 9} ${bx + 64} ${by + 23}`} stroke="#ffffff" strokeWidth={10} fill="none" opacity={0.75} strokeLinecap="round" />
                  <path d={`M${bx - 72} ${by + 44}Q${bx} ${by + 32} ${bx + 72} ${by + 44}M${bx - 28} ${by + 34}L${bx - 32} ${by + 80}M${bx + 28} ${by + 34}L${bx + 32} ${by + 80}`} stroke="#ffffff" strokeWidth={4} strokeDasharray="8 8" fill="none" />
                </g>
              );
            })()}
          </g>
        ))}
        <Glow x={1000} y={FLOOR - 80} r={420} c="#9fdcff" o={0.6 * pr(t, four, four + 0.6)} />
        <Sultan t={t} x={1000} y={FLOOR - 90} w={600} a={-3} beat={mix(0.8, 0.18, pr(t, slows, slows + 1))} sleep={t > wait && t < wait + 0.35 ? 1 : 0} />
        {BANDS.map((T, i) => {
          const a = at[i],
            q = popIn(t, a - 0.1);
          return q > 0 ? (
            <g key={T} transform={`translate(${380 + (i % 2) * 60} ${BTOP + i * BH + BH / 2}) scale(${q})`}>
              <circle r={78} fill={tCol(T)} stroke="#ffffff" strokeWidth={10} />
              <Word x={0} y={22} s={62} c={T < 2 ? INK : '#ffffff'}>
                {`${T}°`}
              </Word>
            </g>
          ) : null;
        })}
      </Layer>
      <Pop t={t} a={blank} b={zero - 0.2} x={960} y={880} s={110} c={GOLD}>
        a water blanket
      </Pop>
      <Pop t={t} a={cold} x={960} y={990} s={84} c="#ffffff">
        never frozen
      </Pop>
    </g>
  );
};

/* a glass tank of water on a stand: ice from the top (water) or from the bottom (most liquids) */
const KoiIcon: React.FC<{t: number; x: number; y: number; s?: number; dead?: number; seed?: number}> = ({t, x, y, s = 1, dead = 0, seed = 0}) => (
  <g transform={`translate(${x + sn(t, 2.2, rnd(seed)) * 20 * (1 - dead)} ${y + sn(t, 1.7, rnd(seed * 2)) * 6 * (1 - dead)}) scale(${s * (seed % 2 ? -1 : 1)} ${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round" opacity={1 - dead * 0.45}>
    <path d="M-40 0Q-10 -26 26 -10Q40 0 26 10Q-10 26 -40 0Z" fill={mixc('#ff9a3a', '#c9d6de', dead)} />
    <path d={`M-40 0L-62 ${-16 + sn(t, 0.6, seed) * 6 * (1 - dead)}V${16 + sn(t, 0.6, seed) * 6 * (1 - dead)}Z`} fill={mixc('#ffd08a', '#dfe7ec', dead)} />
    <path d="M-10 -18Q0 0 -10 18" stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.7} />
    {dead > 0.5 ? <path d="M14 -6l8 8M22 -6l-8 8" strokeWidth={3} /> : <circle cx={18} cy={-2} r={4} fill={INK} stroke="none" />}
  </g>
);
const Tank: React.FC<{t: number; x: number; y: number; w: number; h: number; ice: number; up?: boolean; fish?: number; dead?: number; solid?: number}> = ({t, x, y, w, h, ice, up, fish = 3, dead = 0}) => {
  const ih = h * ice;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy={10} rx={w * 0.6} ry={22} fill="#1d3550" opacity={0.2} />
      <rect x={-w / 2} y={-h} width={w} height={h} fill="#5fb0e8" opacity={0.75} />
      {[...Array(fish)].map((_, i) => (
        <KoiIcon key={i} t={t} x={-w / 4 + (i % 2) * (w / 2)} y={-h * (0.2 + 0.22 * i)} s={1.3} dead={dead} seed={i + Math.round(x)} />
      ))}
      {ih > 0 && (
        <g>
          <rect x={-w / 2} y={up ? -ih : -h} width={w} height={ih} fill="url(#pIce)" opacity={0.93} />
          <path d={up ? `M${-w / 2} ${-ih}H${w / 2}` : `M${-w / 2} ${-h + ih}H${w / 2}`} stroke="#ffffff" strokeWidth={6} />
          {[0, 1, 2].map((i) => (
            <Spark key={i} x={-w / 3 + i * (w / 3)} y={up ? -ih + 20 : -h + ih - 20} r={14 * Math.abs(sn(t, 1.3, i * 0.3))} c="#ffffff" />
          ))}
        </g>
      )}
      <rect x={-w / 2} y={-h} width={w} height={h} fill="url(#pGlass)" stroke={INK} strokeWidth={6} />
      <rect x={-w / 2 - 20} y={-4} width={w + 40} height={30} rx={8} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/* 12  So without this trick ... A deep lake keeps a floor of water all winter. */
const S12: React.FC<T> = ({t}) => {
  const bot = wd(12, 'bottom'),
    die = wd(12, 'die'),
    shal = wd(12, 'shallow'),
    sol = wd(12, 'solid'),
    deep = wd(12, 'deep'),
    win = wd(12, 'all');
  const v = fly(t, [[L(12) - 0.4, 920, 560, 1.08], [bot, 900, 570, 1.12], [die + 0.2, 910, 570, 1.1], [shal - 0.2, 1060, 560, 1.06], [deep, 1040, 560, 1.04], [LE(12) + 0.6, 1020, 540, 1.03]]);
  const left = pr(t, wd(12, 'freeze') - 0.3, die - 0.4, eio);
  const months = ['Dec', 'Jan', 'Feb', 'Mar'],
    mi = Math.min(3, Math.floor(cl((t - win) / 0.5) * 4));
  return (
    <g>
      <Paint />
      <Place id="lake" v={{...v, cy: v.cy + 140}} d={0.5}>
        <Shimmer t={t} y0={780} y1={1100} n={40} c="#ffffff" o={0.3} />
      </Place>
      <rect width={1920} height={1080} fill="#f2f9ff" opacity={0.12} />
      <Layer v={v}>
        <rect x={-200} y={900} width={2600} height={300} fill="#f6fbff" opacity={0.6} />
        <Tank t={t} x={420} y={930} w={420} h={560} ice={left} up fish={3} dead={pr(t, die - 0.5, die + 0.2)} />
        <Tank t={t} x={1000} y={930} w={420} h={560} ice={0.14 * pr(t, L(12), L(12) + 0.8)} fish={3} />
        <Tank t={t} x={1500} y={930} w={360} h={130} ice={pr(t, sol - 0.7, sol, eio)} up fish={0} />
        <Tag t={t} a={L(12) + 0.2} x={420} y={300} c="#8e5a3a" s={42}>
          most liquids
        </Tag>
        <Tag t={t} a={L(12) + 0.5} x={1000} y={300} c="#2a74d0" s={42}>
          water
        </Tag>
        <Tag t={t} a={shal - 0.1} x={1500} y={720} c="#5aa6cc" s={40}>
          shallow pond
        </Tag>
        {t > win - 0.2 && (
          <g transform={`translate(1300 330) scale(${popIn(t, win - 0.2)})`}>
            <Calendar t={t} x={0} y={0} flip={mi < 3 ? cl((((t - win) / 0.5) % 1) / 0.3) : 0} top="winter" big={months[mi]} c="#2a74d0" />
          </g>
        )}
        {t > deep - 0.2 && <Glow x={1000} y={800} r={230} c="#9fe0ff" o={0.5 * pr(t, deep, deep + 0.5)} />}
      </Layer>
      <Pop t={t} a={bot} b={shal - 0.3} x={560} y={1010} s={80} c="#ffffff">
        frozen from below
      </Pop>
      <Pop t={t} a={sol} b={deep - 0.1} x={1240} y={1010} s={80} c="#ffffff">
        frozen solid
      </Pop>
      <Pop t={t} a={deep} x={1240} y={1010} s={80} c={GOLD}>
        water all winter
      </Pop>
    </g>
  );
};

/* 13  Mr Bhalla goes quiet ... It has said four for a month. */
const S13: React.FC<T> = ({t}) => {
  const back_ = wd(13, 'back'),
    meas = wd(13, 'measured'),
    every = wd(13, 'everybody'),
    then = wd(13, 'Then') - 0.3,
    four = wd(13, 'Four'),
    month = wd(13, 'month'),
    said = wd(13, 'said');
  const v1 = fly(t, [[L(13) - 0.4, 1300, 740, 1.22], [back_, 1160, 740, 1.16], [meas, 900, 800, 1.18], [every, 960, 760, 1.08], [then, 960, 740, 1.08]]);
  const p = pr(t, then, then + 0.6, eio);
  const v2 = fly(t, [[then, 1000, 650, 1.16], [four, 980, 640, 1.2], [LE(13) + 0.6, 990, 640, 1.22]]);
  const hx = mix(900, -1400, pr(t, wd(13, 'sends') - 0.2, meas, ei)),
    tape = pr(t, meas - 0.2, meas + 0.9, eo);
  const fing = taraAt('tara_explain', 640, 1060, 720, 52, 222);
  const days = Math.min(30, 1 + Math.floor(cl((t - said + 0.3) / 1.6) * 30));
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Place id="lake" v={v1} d={1}>
            <LakeIce t={t} />
            <Skaters t={t} n={90} x0={60} x1={1860} y0={830} y1={1060} s={1.4} show={pr(t, meas + 0.6, every + 0.3, lin)} />
            {/* the heater goes back, on a trolley */}
            <g transform={`translate(${hx} 1000) rotate(${sn(t, 0.25) * 1.5})`}>
              <rect x={-30} y={-6} width={900} height={22} rx={8} fill="#7a5a3a" stroke={INK} strokeWidth={4} />
              <Heater t={t} x={0} y={-6} n={12} s={0.6} glow={0} />
              <Card x={420} y={-230} w={330} h={90} a={-4}>
                <Word x={0} y={14} s={40} c="#8e2a4a">
                  RETURN
                </Word>
              </Card>
            </g>
            {/* a hole in the ice and a measuring tape that runs down into it */}
            {t > meas - 0.3 && (
              <g transform={`translate(760 960) scale(${popIn(t, meas - 0.3)})`}>
                <ellipse rx={110} ry={30} fill="#1f5f8a" stroke="#ffffff" strokeWidth={6} />
                <ellipse rx={80} ry={18} fill="#174a6e" />
                <path d={`M150 -40Q60 -90 0 -6`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="butt" />
                <path d={`M150 -40Q60 -90 0 -6`} stroke="#ffd23a" strokeWidth={22} fill="none" strokeLinecap="butt" />
                <path d={`M150 -40Q60 -90 0 -6`} stroke={INK} strokeWidth={10} fill="none" strokeDasharray="3 19" strokeDashoffset={-t * 120 * (1 - pr(t, every - 0.3, every))} transform="translate(0 -5)" />
                <g transform="translate(196 -44)" stroke={INK} strokeWidth={5}>
                  <ellipse cx={4} cy={58} rx={70} ry={12} fill="#0d2a4a" opacity={0.2} stroke="none" />
                  <circle r={62} fill="#e8543f" />
                  <circle r={44} fill="#c8402f" strokeWidth={3} />
                  <circle r={16} fill="url(#pSteel)" />
                  <g transform={`rotate(${-t * 220 * (1 - pr(t, every - 0.3, every))})`}>
                    <path d="M0 0L34 -26" strokeWidth={9} />
                    <path d="M0 0L34 -26" stroke="#d8dee4" strokeWidth={5} />
                    <circle cx={36} cy={-28} r={8} fill="#ffd23a" strokeWidth={3} />
                  </g>
                  <path d="M-40 -40Q-50 -10 -42 20" stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.5} />
                </g>
                {t > every - 0.2 && (
                  <g transform={`translate(190 -170) scale(${popIn(t, every - 0.2)})`}>
                    <circle r={50} fill="#2fb36a" stroke="#ffffff" strokeWidth={7} />
                    <path d="M-22 0L-6 18L24 -18" stroke="#ffffff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                )}
              </g>
            )}
            <Bhalla t={t} id="bhalla_quiet" x={1500} y={1040} h={640} a={-1} />
          </Place>
          <Pop t={t} a={every} b={then} x={960} y={220} s={92} c={GOLD}>
            thick enough
          </Pop>
        </g>
      )}
      <Iris id="i13" x={1400} y={500} p={p} c="#dff6ff">
        <Place id="lake" v={v2} d={1}>
          <LakeIce t={t} />
          <Skaters t={t} n={40} x0={60} x1={1860} y0={820} y1={900} s={1.1} />
          <Tara t={t} id="tara_explain" x={640} y={1060} gh={720} mood={t > four ? 'happy2' : 'calm'} lx={0.7} ly={0} />
          <Bhalla t={t} id="bhalla_quiet" x={1240} y={1060} h={800} flip />
          {t > four - 0.15 && (
            <g transform={`translate(${fing[0] + 330} ${fing[1] + 10}) scale(${popIn(t, four - 0.15) * 0.85})`}>
              <Glow x={0} y={0} r={160} c="#bfe6ff" o={0.8} />
              <circle r={92} fill="#2a74d0" stroke="#ffffff" strokeWidth={10} />
              <Word x={0} y={30} s={84} c="#ffffff">
                4°C
              </Word>
            </g>
          )}
        </Place>
        {t > said - 0.4 && (
          <g transform={`translate(1640 330) scale(${popIn(t, said - 0.4) * 0.95})`}>
            <Calendar t={t} x={0} y={0} flip={days < 30 ? cl(((((t - said + 0.3) / (1.6 / 30)) % 1) - 0.5) * 2) : 0} top={`day ${days}`} big="4°C" c="#2a74d0" />
          </g>
        )}
        <Pop t={t} a={month} x={1640} y={620} s={70} c={GOLD}>
          every day
        </Pop>
      </Iris>
    </g>
  );
};

/* fireworks in the dusk sky */
const Fireworks: React.FC<{t: number}> = ({t}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {[0, 1, 2, 3].map((i) => {
      const per = 2.6,
        q = ((t + i * 0.7) % per) / per,
        k = Math.floor((t + i * 0.7) / per),
        x = 300 + rnd(i * 7 + k) * 1300,
        y = 120 + rnd(i * 3 + k) * 220,
        c = ['#ffd23a', '#ff8fb0', '#9fe0ff', '#ffffff'][(i + k) % 4];
      return q < 0.75 ? (
        <g key={i} opacity={1 - q / 0.75}>
          {[...Array(14)].map((_, j) => {
            const g = (j / 14) * Math.PI * 2,
              r = 30 + 150 * eo(q / 0.75);
            return <circle key={j} cx={x + Math.cos(g) * r} cy={y + Math.sin(g) * r + q * 40} r={5} fill={c} />;
          })}
          <Glow x={x} y={y} r={120 * (1 - q)} c={c} o={0.5} />
        </g>
      ) : null;
    })}
  </g>
);

/* 14  At midnight, three hundred guests skated across the roof ... And water had kept it for Sultan. */
const S14: React.FC<T> = ({t}) => {
  const below = wd(14, 'Below') - 0.3,
    warm = wd(14, 'warmest'),
    kept = wd(14, 'kept'),
    end = LE(14) + 0.3;
  const v1 = fly(t, [[L(14) - 0.4, 1100, 560, 1.12], [below - 1, 960, 620, 1.06], [below + 0.3, 960, 900, 1.4]]);
  const p = pr(t, below, below + 0.7, eio),
    up = pr(t, end, end + 0.8, eio);
  const dv = fly(t, [[below, 960, 330, 1.2], [warm, 980, 1300, 1.15], [kept, 1060, 1380, 1.32], [end, 1060, 1390, 1.34]]);
  const v3 = fly(t, [[end, 960, 700, 1.3], [end + 2, 960, 660, 1.22], [end + 6, 960, 640, 1.18]]);
  const Dusk2 = (v: View, tara: boolean) => (
    <Place id="party" v={v} d={1}>
      <Fireworks t={t} />
      {[...Array(22)].map((_, i) => (
        <Glow key={i} x={[60, 140, 190, 240, 300, 360, 420, 470, 600, 640, 700, 760, 820, 880, 940, 1210, 1300, 1400, 1500, 1600, 1700, 1820][i]} y={[400, 420, 430, 420, 400, 390, 445, 460, 500, 520, 510, 500, 505, 505, 500, 460, 480, 470, 480, 470, 470, 480][i]} r={26 + 6 * sn(t, 1.3, i * 0.17)} c="#ffd98a" o={0.75} />
      ))}
      <Shimmer t={t} y0={800} y1={1100} n={40} c="#ffe8c8" o={0.35} />
      <Skaters t={t} n={tara ? 26 : 70} x0={40} x1={1880} y0={tara ? 790 : 780} y1={tara ? 880 : 1070} s={tara ? 1.2 : 1.6} seed={3} />
      {tara && (
        <g>
          <Glow x={960} y={1040} r={340} c="#ffb04a" o={0.45 + 0.1 * sn(t, 2)} />
          <g opacity={0.5}>
            <Sultan t={t} x={960 + sn(t, 6) * 30} y={1060} w={420} beat={0.3} />
          </g>
          <rect x={-200} y={1000} width={2400} height={200} fill="#f4f8ff" opacity={0.35} />
          <Tara t={t} id="tara_sit" x={960} y={1040} gh={820} mood="happy2" lx={0} ly={1} />
        </g>
      )}
    </Place>
  );
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          {Dusk2(v1, false)}
          <Pop t={t} a={wd(14, 'three')} b={below} x={960} y={200} s={100} c={GOLD}>
            300 skaters
          </Pop>
        </g>
      )}
      {up < 1 && (
        <Dive id="d14" p={p}>
          <Layer v={dv}>
            <Depth t={t} />
            <defs>
              <linearGradient id="dusk14" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#f3c6c8" />
                <stop offset="1" stopColor="#ffe2c0" />
              </linearGradient>
            </defs>
            <rect x={-200} y={-500} width={2400} height={440} fill="url(#dusk14)" />
            <IceSlab t={t} x0={-120} x1={2040} y={-70} th={140} />
            <Skaters t={t} n={30} x0={0} x1={1920} y0={-74} y1={-72} s={2} seed={5} />
            <Layers t={t} o={0.6} />
            <Glow x={1000} y={FLOOR - 80} r={640} c="#ffcf6a" o={0.95 + 0.05 * sn(t, 2)} />
            <Sultan t={t} x={1000} y={FLOOR - 90} w={600} a={-3} beat={0.2} />
            {t > warm && (
              <g transform={`translate(700 ${FLOOR - 330}) scale(${popIn(t, warm)})`}>
                <Glow x={0} y={0} r={140} c="#ffe3a0" o={0.8} />
                <circle r={74} fill="#2a74d0" stroke="#ffffff" strokeWidth={9} />
                <Word x={0} y={24} s={60} c="#ffffff">
                  4°C
                </Word>
              </g>
            )}
            {t > kept - 0.2 && <Reserved x={1500} y={FLOOR - 10} s={popIn(t, kept - 0.2) * 1.1} a={-3} />}
            <Bubbles t={t} n={10} x0={700} x1={1300} y0={800} y1={FLOOR} />
            <Bubbles t={t} n={40} x0={100} x1={1800} y0={0} y1={FLOOR} seed={9} />
            <Layers t={t} o={0.0} />
          </Layer>
          <Pop t={t} a={warm} b={end} x={960} y={160} s={92} c="#ffd98a">
            the warmest seat
          </Pop>
        </Dive>
      )}
      {up > 0 && (
        <g opacity={up}>
          {Dusk2(v3, true)}
          <Recap
            t={t}
            a={end + 2.4}
            rows={['Most liquids shrink and sink as they cool.', 'Water is densest at 4°C.', 'Below 4°C it swells, so cold water and ice float.', 'Lakes freeze from the top; the floor stays near 4°C.']}
          />
        </g>
      )}
    </g>
  );
};

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#dff6ff', 1200, 700]},
  {C: S2, from: ['#ffd23a', 900, 600]},
  {C: S3, k: 'dis'},
  {C: S4, k: 'zoom'},
  {C: S5, k: 'zoom'},
  {C: S6, from: ['#dff6ff', 960, 600]},
  {C: S7, k: 'zoom'},
  {C: S8, k: 'zoom'},
  {C: S9, k: 'dis'},
  {C: S10, k: 'dis'},
  {C: S11, k: 'dis'},
  {C: S12, from: ['#dff6ff', 960, 540]},
  {C: S13, k: 'dis'},
  {C: S14, from: ['#ffd98a', 960, 500]},
];
