// "What If Nobody Took Money?"  One scene per line of script.txt.
import React from 'react';
import {Confetti, Cross, GOLD, Glow, L, LE, Layer, Lit, Motes, Place, Poof, Pop, Rays, Recap, Roll, Shimmer, Sparks, Txt, back, cl, ei, eio, eo, fly, kf, knock, mix, pr, proj, rnd, sn, sweat, wd, type P, type Scene, type View} from '@kit';
import {Anvil, Balance, Bubble, Code, Coin, Crab, Flower, Hammer, Half, Heart, Hung, Man, Moth, Note, Num2, Ox, OxHead, OxNeck, Paint, Phone, Pot, Purse, Rope, Sack, Stall, Thing, Trader, Wheel, handAt, hump, lin, manAt, panAt, popIn, type Good, type OxMood} from './cast';

type T = {t: number};
const G0 = 1000; // where everybody's feet are

/* a point carried round when its owner leans */
const lean = (q: P, x: number, y: number, a: number): P => {
  const c = Math.cos((a * Math.PI) / 180),
    s = Math.sin((a * Math.PI) / 180);
  return [x + (q[0] - x) * c - (q[1] - y) * s, y + (q[0] - x) * s + (q[1] - y) * c];
};
/* a round window that opens on another place */
const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff0c8'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />
    </g>
  );
/* grass that slides past in front of everything */
const Fore: React.FC<{t: number; x: number; c?: string}> = ({t, x, c = '#3f5a22'}) => (
  <g>
    {[...Array(9)].map((_, i) => {
      const X = ((((i * 330 + rnd(i) * 160 - x) % 2970) + 2970) % 2970) - 420;
      return (
        <g key={i} transform={`translate(${X} 1090) scale(${1 + rnd(i * 3) * 0.5})`} fill={c} opacity=".92">
          {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
            <path key={k} d={`M${k * 15 - 9} 0Q${k * 24 + sn(t, 2.2, i * 0.2) * 7} ${-60 - rnd(i + k) * 40} ${k * 36 + sn(t, 2.2, i * 0.2) * 12} ${-88 - rnd(i * 5 + k) * 50}Q${k * 24 + 12} -50 ${k * 15 + 9} 0Z`} />
          ))}
        </g>
      );
    })}
  </g>
);
/* a road to walk along: the houses pass slowly, the ground passes under the feet */
const Way: React.FC<{id: string; x: number; x0?: number; v: View; d?: number; cut?: number}> = ({id, x, x0 = 0, v, d = 0.7, cut = 905}) => {
  const y = 540 + (cut - 540) * (1 + (v.z - 1) * d) - (v.cy - 540) * d;
  return (
    <g>
      <Roll id={id} x={x0 + x * 0.24} v={v} d={d} />
      <defs>
        <linearGradient id="wayg" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={y - 26} y2={y + 26}>
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <mask id="waym" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}>
          <rect y={y - 26} width={1920} height={1200} fill="url(#wayg)" />
        </mask>
      </defs>
      <g mask="url(#waym)">
        <Roll id={id} x={x0 + x} v={v} d={d} />
      </g>
    </g>
  );
};
/* a thing thrown from one place to another */
const toss = (t: number, a: number, d: number, p: P, q: P, h = 260): [number, number, number] => {
  const k = pr(t, a, a + d, lin);
  return [mix(p[0], q[0], k), mix(p[1], q[1], k) - Math.sin(k * Math.PI) * h, k];
};
/* his walk: the painted step, bounced */
const stride = (d: number, per = 170) => ({dy: -Math.abs(Math.sin((d / per) * Math.PI)) * 16, a: Math.sin((d / per) * Math.PI) * 2.2});

/* 0  You have an ox. You want a pair of shoes ... How hard can it be? */
const S0: React.FC<T> = ({t}) => {
  const ox = wd(0, 'ox'),
    shoes = wd(0, 'shoes'),
    no = wd(0, 'no'),
    any = wd(0, 'anywhere'),
    how = wd(0, 'How'),
    end = wd(0, 'can');
  const OX = 590,
    MX = 1330,
    gh = 720;
  const v = knock(
    fly(t, [[0, 965, 520, 2.5], [ox - 0.25, 962, 530, 2.35], [ox + 0.55, 960, 590, 1.08], [shoes - 0.6, 980, 590, 1.1], [shoes - 0.05, MX, 900, 2.5], [no - 0.25, MX, 905, 2.6], [no + 0.35, 1190, 640, 1.55], [any, 1130, 620, 1.45], [any + 0.8, 960, 590, 1.12], [how + 0.4, 960, 580, 1.12], [end + 0.35, 966, 540, 2.4], [LE(0) + 0.6, 966, 540, 2.6]]),
    t, no + 0.45, 7);
  const low = t > shoes - 0.75 && t < no,
    pose = t < shoes - 0.75 ? 'offer' : low ? 'refuse' : 'offer',
    [hx, hy] = manAt('offer', MX, G0, gh, 640, 860, true),
    nose: P = [OX + 1.1 * 372, G0 - 1.1 * 372];
  const fl = pr(t, no + 0.55, any + 0.95, lin),
    mx = mix(hx, nose[0], fl) + Math.sin(fl * 14) * 46 * (1 - fl),
    my = mix(hy + 90, nose[1], fl) - Math.sin(fl * Math.PI) * 250 + Math.cos(fl * 11) * 26 * (1 - fl),
    sat = fl >= 1;
  const mood: OxMood = t < ox + 0.4 ? 'calm' : t < no ? (t > shoes ? 'calm' : 'proud') : sat ? (t > end ? 'flat' : 'cross') : 'calm';
  return (
    <g>
      <Paint />
      <Place id="road" v={v} d={0.5} />
      <Motes t={t} n={34} c="#fff0b8" o={0.6} r={3.6} />
      <Layer v={v}>
        <g transform={`translate(${MX} ${G0 - 4})`}>
          <path d="M-210 4C-190 -26 -110 -22 -60 -30C10 -38 60 -22 120 -26C190 -26 236 -4 206 16C150 40 40 30 -30 38C-120 42 -220 30 -210 4Z" fill="#6b4426" stroke="#3a2212" strokeWidth={6} />
          <path d="M-150 2Q-60 -16 30 -10M60 14Q120 4 160 6" stroke="#a5754a" strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
        <Rope a={[OX + 268, G0 - 470]} b={manAt(pose === 'offer' ? 'offer' : 'refuse', MX, G0, gh, pose === 'offer' ? 640 : 300, pose === 'offer' ? 850 : 640, true)} sag={90} w={8} />
        <Ox t={t} x={OX} y={G0} s={1.1} mood={mood} chew={t < ox ? 1 : t < no ? 0.6 : sat ? 0 : 0.5} grass={t < no + 0.6} yaw={kf(t, [[0, 0.05], [ox + 0.2, 0.05], [ox + 0.7, 0.8], [shoes, 0.8], [any + 0.6, 0.7], [any + 1, 0.2], [end, 0.15], [end + 0.3, 0]])} lx={t < ox ? sn(t, 2.2) * 0.4 : t < no ? 0.8 : t > end ? 0 : cl((mx - 900) / 300, -1, 1)} ly={t > no && !sat ? cl((my - 560) / 200, -1, 1) : t > shoes - 0.5 && t < no ? 0.9 : 0} ear={t > end ? 6 : 0} munch={sat ? <Moth t={t * 0.22} x={12} y={62} s={1.1} /> : null} />
        {/* where the shoes ought to be */}
        <Man t={t} id={pose} x={MX} y={G0} gh={gh} flip={pose === 'offer'} look={low ? 'worry' : t > how ? 'happy' : t > no && fl > 0 && !sat ? 'shock' : 'calm'} ly={low ? 1 : 0} lx={0.7} shod={low && t > shoes - 0.12 && t < shoes + 0.62 + 0.06 * Math.floor(sn(t, 0.14) + 1) ? 'ghost' : false} a={t > how ? sn(t, 0.7) * 1.6 : 0} />
        {low && [[-126, -30, 9], [-96, -46, 6], [118, -34, 8], [92, -52, 6], [140, -16, 6]].map(([x, y, r], i) => <circle key={i} cx={MX + x} cy={G0 + y} r={r} fill="#6b4426" stroke="#3a2212" strokeWidth={3} />)}
        {low && t > shoes - 0.1 && t < shoes + 0.7 && <Sparks t={t} n={12} x={MX - 220} y={G0 - 150} w={440} h={150} r={20} c="#fff3b8" />}
        {t > no - 0.1 && t < how + 0.1 && <Purse t={t} x={hx} y={hy + 8} s={0.9 * popIn(t, no - 0.1, 0.25)} shake={hump(t, no + 0.1, no + 1.1) * 1.5} />}
        {t > no + 0.5 && !sat && <Moth t={t} x={mx} y={my} s={1.25} a={sn(t, 0.7) * 30} />}
        {t > no + 0.5 && <Poof t={t} a={no + 0.5} x={hx} y={hy + 130} r={90} n={9} c="#e9dcc0" />}
        {t > end && [0, 1].map((i) => sweat(t, OX + 470 + i * 24, G0 - 560 + i * 30, 9, i))}
      </Layer>
      <Pop t={t} a={wd(0, 'money')} b={how - 0.05} x={330} y={110} s={106} c="#ffd9a0">
        no money!
      </Pop>
    </g>
  );
};

/* 1  This is barter: swapping one thing for another ... to the market, with the ox. */
const S1: React.FC<T> = ({t}) => {
  const bar = wd(1, 'barter'),
    sw = wd(1, 'one') - 0.1,
    dur = wd(1, 'another') - sw,
    easy = wd(1, 'easy'),
    go = wd(1, 'So') - 0.1,
    flower = wd(1, 'market') + 0.35,
    p = pr(t, go - 0.05, go + 0.5, ei);
  const v = knock(fly(t, [[L(1) - 0.4, 800, 560, 1.3], [bar, 860, 560, 1.22], [sw, 960, 520, 1.2], [sw + dur, 960, 540, 1.14], [easy, 960, 520, 1.3], [go + 0.5, 960, 520, 1.36]]), t, sw + dur, 8);
  const ha = handAt('fruit', 520, 1020, 780, [400, -1060]),
    hb = handAt('potter', 1400, 1020, 780, [-400, -1060]);
  const A = toss(t, sw, dur, [ha[0], ha[1] - 62], [hb[0], hb[1] - 62], 230),
    B = toss(t, sw, dur, [hb[0], hb[1] - 66], [ha[0], ha[1] - 66], 60),
    glad = t > sw + dur - 0.1;
  // the walk: 330 px a second, until the ox sees the flowers
  const V = 330,
    x = t < flower ? (t - go) * V : (flower - go) * V + (V * 0.3 * (1 - Math.exp(-(t - flower) / 0.3))),
    walk = 1 - pr(t, flower, flower + 0.35),
    eat = pr(t, flower + 0.1, flower + 0.6),
    st = stride(x),
    tug = t < flower + 0.12 ? 0 : Math.exp(-(t - flower - 0.12) * 1.6) * 13 + 4;
  const wv = knock(fly(t, [[go, 1000, 600, 1.02], [flower - 0.3, 1020, 600, 1.08], [flower + 0.6, 1120, 620, 1.18], [LE(1) + 0.6, 1090, 650, 1.26]]), t, flower + 0.12, 12);
  const oxX = 640,
    mxX = 1500 + pr(t, flower, flower + 0.18, eo) * 26,
    fx = oxX + 470;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Place id="road" v={v} d={0.55} />
          <Motes t={t} n={30} c="#fff0b8" o={0.6} r={3.6} />
          <Layer v={v}>
            <Ox t={t} x={650} y={960} s={0.98} mood={glad ? 'love' : 'calm'} yaw={cl((A[0] - 960) / 420, -1, 1) * 0.8} lx={cl((A[0] - 960) / 380, -1, 1)} ly={A[2] > 0 && A[2] < 1 ? -0.6 : 0.2} chew={0.6} hy={-30} hx={-14} />
            <Trader t={t} who="fruit" x={520} y={1020} gh={780} yaw={0.7} rh={[400, -1060 - hump(t, sw - 0.3, sw) * -50 - hump(t, sw + dur - 0.1, sw + dur + 0.25) * -40]} rg="flat" ra={-6} lh={[-250, -900]} say={glad ? 'laugh' : 'smile'} look={glad ? 'happy' : 'calm'} lx={0.8} nod={hump(t, easy - 0.2, easy + 0.5) * 7} />
            <Trader t={t} who="potter" x={1400} y={1020} gh={780} yaw={-0.7} seed={2} lh={[-400, -1060 - hump(t, sw - 0.3, sw) * -50 - hump(t, sw + dur - 0.1, sw + dur + 0.25) * -40]} lg="flat" la={186} rh={[240, -900]} say={glad ? 'laugh' : 'smile'} look={glad ? 'happy' : 'calm'} lx={-0.8} nod={hump(t, easy - 0.2, easy + 0.5) * -7} />
            {A[2] > 0 && A[2] < 1 && [1, 2, 3, 4].map((i) => {
              const a = toss(t - i * 0.05, sw, dur, [ha[0], ha[1] - 62], [hb[0], hb[1] - 62], 230);
              return <circle key={i} cx={a[0]} cy={a[1]} r={34 - i * 6} fill="#ffe9a0" opacity={0.5 - i * 0.1} />;
            })}
            <Thing id="pot" t={t} w={170} x={B[0]} y={B[1]} a={B[2] * -360} />
            <Thing id="mango" t={t} w={150} x={A[0]} y={A[1]} a={A[2] * 360} />
            {glad && <Sparks t={t} n={12} x={360} y={400} w={1200} h={300} r={22} />}
          </Layer>
          <Pop t={t} a={bar - 0.05} b={go} x={960} y={112} s={140} c={GOLD}>
            barter
          </Pop>
        </g>
      )}
      <Iris id="i1" x={960} y={620} p={p}>
        <Way id="road" x={x} v={wv} />
        <Motes t={t} n={24} c="#fff0b8" o={0.6} vx={-160} />
        <Layer v={wv}>
          {/* a signpost with a shoe on it goes by */}
          <g transform={`translate(${2420 - x} 930)`} stroke="#2c1a12" strokeWidth={8} strokeLinejoin="round">
            <rect x={-13} y={-520} width={26} height={520} rx={8} fill="url(#gWood)" />
            <path d="M-130 -500H120L190 -430L120 -360H-130Z" fill="#fff0d6" />
            <Thing id="shoes" w={150} x={0} y={-430} />
          </g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Flower key={i} t={t} x={fx + (flower - go) * V - Math.min(x, (flower - go) * V + V * 0.3) + V * 0.3 - 60 + i * 40} y={1008 + (i % 2) * 16} s={1.1} seed={i * 0.2} c={['#ff9576', '#ffd86a', '#ffffff'][i % 3]} cut={i < 4 && t > flower + 0.45 + i * 0.14 ? 1 : 0} />
          ))}
          <Rope a={[oxX + 246 + eat * 26, 1000 - 420 + eat * 150]} b={manAt('lead', mxX, 1010 + st.dy * walk, 720, 92, 960)} sag={mix(70, 2, pr(t, flower, flower + 0.16))} w={8} />
          <Ox t={t} x={oxX} y={1000} s={1} dist={x} go={walk} mood={eat > 0.5 ? 'happy' : t > flower - 0.35 ? 'love' : 'calm'} yaw={0.8} lx={0.7} ly={t > flower - 0.5 ? 0.9 : 0} hy={eat * 270} hx={eat * 90} nod={eat * 12} chew={eat} wag={1 + eat} />
          <Man t={t} id="lead" x={mxX} y={1010 + st.dy * walk} gh={720} a={st.a * walk - tug} look={t > flower + 0.12 ? 'shock' : 'happy'} lx={t > flower + 0.12 ? -0.9 : 0.6} />
          <Poof t={t} a={flower + 0.12} x={mxX + 110} y={1000} r={80} n={8} c="#e6cfa4" />
          {eat > 0.6 && [0, 1, 2].map((i) => {
            const q = (t * 0.8 + i * 0.33) % 1;
            return <Heart key={i} x={oxX + 380 + i * 34 + sn(t, 1, i * 0.3) * 12} y={640 - q * 170} r={22} o={Math.sin(q * Math.PI)} />;
          })}
          {[0, 1, 2].map((i) => {
            const q = (x / 170 + i * 0.33) % 1;
            return walk > 0.1 ? <circle key={i} cx={oxX - 190 - q * 110 + i * 120} cy={990 - q * 20} r={24 * (1 - q)} fill="#e6cfa4" opacity={0.6 * walk} /> : null;
          })}
        </Layer>
        <Fore t={t} x={x * 1.5} />
      </Iris>
    </g>
  );
};

/* 2  The shoemaker has shoes. But he does not want an ox. He wants wheat. */
const S2: React.FC<T> = ({t}) => {
  const has = wd(2, 'has') - 0.1,
    shoes = wd(2, 'shoes'),
    per = wd(2, 'Perfect'),
    but = wd(2, 'But'),
    no = wd(2, 'not'),
    ox = wd(2, 'ox'),
    wheat = wd(2, 'wheat'),
    deal = wd(2, 'deal');
  const come = pr(t, L(2) - 0.4, L(2) + 0.9, eo),
    OX = mix(-460, 200, come),
    MX = mix(300, 950, come),
    SX = 1520,
    gh = 740;
  const v = knock(
    fly(t, [[L(2) - 0.4, 1330, 560, 1.35], [has, 1450, 480, 1.4], [shoes, 1480, 330, 1.52], [per - 0.15, 1470, 340, 1.5], [per + 0.3, 720, 540, 1.3], [but, 700, 550, 1.3], [no, 880, 545, 1.06], [ox, 960, 540, 1.04], [wheat + 0.05, 1000, 530, 1.08], [deal - 0.1, 720, 560, 1.3], [LE(2) + 0.5, 560, 590, 1.6]]),
    t, deal, 14);
  const up = pr(t, has, shoes, back) * (1 - pr(t, per + 0.5, but + 0.2)),
    lh: P = [mix(-250, -190, up), mix(-900, -1960, up)],
    rh: P = [mix(250, 190, up), mix(-900, -1960, up)],
    [px, py] = handAt('shoemaker', SX, G0 - 20, gh, [0, mix(-900, -1960, up)]),
    shake = t > no && t < wheat - 0.2 ? Math.sin((t - no) * 13) * 7 : 0,
    pity = pr(t, no, no + 0.3),
    flat = pr(t, ox + 0.15, ox + 0.9, eio),
    jump = hump(t, per, per + 0.62) * 120;
  return (
    <g>
      <Paint />
      <Place id="market" v={v} d={0.5} />
      <Motes t={t} n={30} c="#ffe9b0" o={0.5} r={3.4} />
      <Layer v={v}>
        <Ox t={t} x={OX} y={G0 + 6} s={1.02} go={1 - pr(t, L(2) + 0.5, L(2) + 0.9)} dist={OX + 400} mood={flat > 0.4 ? 'sad' : t > ox - 0.1 ? 'shock' : t > but - 0.4 ? 'proud' : t > per ? 'happy' : 'calm'} garland={t > but - 0.35 && flat < 0.4} yaw={kf(t, [[but - 0.3, 0.8], [but, 0.35], [ox - 0.2, 0.35], [ox, 0.8], [ox + 0.8, 0.3]])} sy={1 - flat * 0.13 + hump(t, but - 0.4, but + 0.1) * 0.05} sx={1 + flat * 0.05} hy={flat * 130 - hump(t, but - 0.35, ox) * 34} nod={flat * 8} lx={t > ox ? (flat > 0.6 ? 0 : 0.8) : 0.6} ly={flat * 0.8} wag={flat > 0.5 ? 0.1 : 1.6} />
        {flat > 0 && flat < 1 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={OX + 440 + flat * (120 + i * 40)} cy={G0 - 330 + (i - 2) * 26 * flat} r={16 * (1 - flat)} fill="#fff" opacity=".8" />)}
        {t > but - 0.35 && t < ox && <Sparks t={t} n={9} x={OX - 200} y={G0 - 620} w={760} h={420} r={24} />}
        {flat > 0.4 && [...Array(11)].map((_, i) => {
          // the garland comes apart and rolls away
          const u = i / 10,
            q = cl((t - ox - 0.42 - rnd(i) * 0.12) / 0.6),
            x0 = 174 + u * 92,
            y0 = -455 + Math.sin(u * Math.PI) * 250;
          return <circle key={i} cx={OX + x0 + (u - 0.5) * 420 * q + (rnd(i * 3) - 0.5) * 60 * q} cy={G0 + mix(y0, -12, ei(cl(q * 1.4))) - Math.sin(cl(q * 3.5 - 2.5) * Math.PI) * 46} r={19} fill={i % 3 === 1 ? '#fff3df' : i % 2 ? '#f6a52a' : '#ef7a2e'} stroke="#2c1a12" strokeWidth={5} />;
        })}
        {up > 0.02 && <Rays x={px} y={py - 60} c="#ffe48a" o={0.3 * up} a={t * 14} r={900} />}
        <Stall t={t} x={SX} y={G0 + 10} w={640} who={<Trader t={t} who="shoemaker" x={0} y={-30} gh={gh} lh={lh} rh={pity > 0 && up < 0.1 ? [mix(250, 330, pity), mix(-900, -1230, pity)] : rh} lg="hold" rg={pity > 0 ? 'open' : 'hold'} ra={pity > 0 ? -70 + shake * 2 : undefined} yaw={t > but ? -0.7 : 0} lx={t > but ? -0.8 : 0} ly={t > but && t < no ? 0.5 : 0} look={t > per && t < but ? 'happy' : pity > 0 ? 'worry' : t < shoes + 0.5 && up > 0.5 ? 'happy' : 'calm'} say={pity > 0 ? 'sad' : up > 0.5 ? 'laugh' : 'smile'} nod={shake} />} hang={<Hung t={t} xs={[-240, -170, 180, 250]} />} goods={<g><Thing id="shoes" x={-190} y={-292} w={130} /><Thing id="shoes" x={190} y={-292} w={130} /></g>} />
        {up > 0.02 && (
          <g>
            <Glow x={px} y={py - 60} r={300} c="#ffe9a0" o={up * 0.8} />
            <Thing id="shoes" w={270} x={px} y={py - 56} a={sn(t, 1.1) * 5} />
            {up > 0.8 && <Sparks t={t} n={12} x={px - 260} y={py - 220} w={520} h={300} r={28} />}
          </g>
        )}
        <Man t={t} id={t > per - 0.05 && t < but ? 'cheer' : t > ox + 0.2 ? 'think' : 'offer'} x={MX} y={G0 + 24 - jump} gh={gh} flip={t > ox + 0.2} look={t > per - 0.05 && t < but ? 'happy' : t > ox + 0.2 ? 'worry' : up > 0.5 ? 'shock' : 'calm'} lx={0.8} a={t > but && t < ox ? sn(t, 0.8) * 1.5 : 0} />
        <Bubble t={t} a={no - 0.1} b={wheat - 0.12} x={1130} y={215} w={300} tx={250} ty={70}>
          <Thing id="ox" t={t} w={150} y={12} />
        </Bubble>
        <Cross t={t} a={ox - 0.05} b={wheat - 0.14} x={1220} y={300} s={52} />
        <Bubble t={t} a={wheat - 0.1} x={1130} y={215} w={340} tx={250} ty={70}>
          <Thing id="wheat" t={t} w={190} />
        </Bubble>
      </Layer>
      <Pop t={t} a={deal - 0.12} x={500} y={130} s={150} c="#ffb39c" r={-4}>
        no deal
      </Pop>
    </g>
  );
};

/* 3  Barter works only when you each have exactly what the other one wants, at the same time. */
const ROW: {who: string; wants: Good; has: Good; c: string}[] = [
  {who: 'shoemaker', wants: 'wheat', has: 'shoes', c: '#2f8f93'},
  {who: 'farmer', wants: 'pot', has: 'wheat', c: '#e0a030'},
  {who: 'potter', wants: 'cloth', has: 'pot', c: '#6a4ba0'},
  {who: 'weaver', wants: 'fish', has: 'cloth', c: '#c4563a'},
  {who: 'granny', wants: 'ox', has: 'shoes', c: '#3a7f56'},
];
const CROWD = [...Array(54)].map((_, i) => {
  const row = Math.floor(i / 11),
    names = ['farmer', 'potter', 'weaver', 'fisher', 'fruit', 'spice', 'salt', 'granny', 'shoemaker'],
    things: Good[] = ['wheat', 'pot', 'cloth', 'fish', 'mango', 'salt', 'spice', 'lamp', 'honey'];
  return {i, row, x: 60 + (i % 11) * 184 + (row % 2) * 70 + (rnd(i) - 0.5) * 50, y: 700 + row * 84, gh: 210 + row * 46, who: names[Math.floor(rnd(i * 3.3) * 9)], g: things[Math.floor(rnd(i * 7.1) * 9)]};
});
const S3: React.FC<T> = ({t}) => {
  const stops = [wd(3, 'only') + 0.05, wd(3, 'each'), wd(3, 'what') + 0.04, wd(3, 'wants') + 0.05, wd(3, 'same') + 0.3],
    GAP = 1250,
    wide = wd(3, 'That') - 0.1,
    dbl = wd(3, 'double'),
    lock = wd(3, 'coincidence') + 0.05,
    rare = wd(3, 'It', 1) - 0.15,
    end = LE(3);
  // the street slides past; at every stop the two halves meet
  const W = kf(t, [[L(3) - 0.4, -520], ...stops.flatMap((s, i) => [[s, i * GAP], [s + 0.22, i * GAP - 40]] as [number, number][]), [wide + 0.5, 4 * GAP - 60]]),
    speed = Math.abs(W - kf(t - 0.05, [[L(3) - 0.4, -520], ...stops.flatMap((s, i) => [[s, i * GAP], [s + 0.22, i * GAP - 40]] as [number, number][]), [wide + 0.5, 4 * GAP - 60]])) / 0.05,
    go = cl(speed / 500),
    st = stride(W);
  let v = fly(t, [[L(3) - 0.4, 960, 560, 1.12], [stops[0], 980, 540, 1.06], [stops[3], 980, 540, 1.04], [stops[4] - 0.5, 1020, 530, 1.05], [wide, 1080, 520, 1.1]]);
  stops.forEach((s) => (v = knock(v, t, s, 12, 0.3)));
  const flip = pr(t, stops[4] - 0.3, stops[4] - 0.02),
    last = t > stops[3] + 0.3;
  const p1 = pr(t, wide, wide + 0.55, ei),
    p2 = pr(t, rare, rare + 0.5, ei);
  const cv = knock(fly(t, [[wide, 960, 620, 1.35], [wide + 1.1, 960, 560, 1.02], [dbl, 960, 560, 1.0], [lock + 0.1, 960, 520, 1.06], [rare + 0.5, 960, 500, 1.12]]), t, lock + 0.05, 18);
  const meet = pr(t, dbl - 0.15, lock + 0.05, ei),
    sea = pr(t, rare + 0.1, end + 0.3, eio),
    zz = mix(4.2, 1, sea);
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <g>
          <Roll id="market" x={W * 0.62 + 800} v={v} d={0.4} />
          <Motes t={t} n={24} c="#ffe9b0" o={0.5} r={3.4} />
          <Layer v={v}>
            {ROW.map((r, i) => {
              const x = 1430 + i * GAP - W;
              if (x < -500 || x > 2500) return null;
              const hit = t > stops[i] - 0.02 && t < stops[i] + 0.7,
                k = hump(t, stops[i], stops[i] + 0.4);
              const want: Good = i === 4 && t > stops[4] - 0.16 ? 'cat' : r.wants;
              return (
                <g key={i}>
                  <Stall t={t} x={x} y={G0 + 10} w={470} h={200} open cloth={r.c} who={<Trader t={t} who={r.who} x={0} y={-20} gh={600} yaw={-0.6} lx={-0.8} seed={i} look={hit ? 'worry' : i === 4 && last && t < stops[4] - 0.3 ? 'happy' : 'calm'} say={hit ? 'sad' : 'smile'} nod={hit ? Math.sin((t - stops[i]) * 16) * 7 : 0} rh={i === 4 && hit ? [260, -1000] : [250, -900]} />} goods={<g>{[-150, 0, 150].map((q) => <Thing key={q} id={r.has} t={t} w={104} x={q} y={-252} />)}</g>} />
                  <g transform={i === 4 ? `translate(${x} 0) scale(${Math.abs(1 - 2 * hump(t, stops[4] - 0.32, stops[4]) * 0.48)} 1) translate(${-x} 0)` : undefined} opacity={i < 4 ? 1 - pr(t, stops[i] + 0.4, stops[i] + 0.62) : 1}>
                    <Half t={t} x={x - 28 + k * 40} y={238} s={0.72} side={-1} topSay="WANTS" top={want} low={r.has} a={k * 9 * (i % 2 ? 1 : -1)} grey={hit ? 1 : 0} glow={i === 4 && last && t < stops[4] - 0.2 ? 1 : 0} />
                  </g>
                  {hit && t < stops[i] + 0.3 && <Sparks t={t} n={8} x={x - 230} y={110} w={150} h={230} r={34} c="#ffb39c" />}
                  <Cross t={t} a={stops[i] + 0.1} b={stops[i] + (i < 4 ? 0.5 : 1.2)} x={x - 160} y={G0 - 865} s={42} />
                </g>
              );
            })}
            <Rope a={[210 + 220, G0 - 385]} b={manAt('offer', 800, G0, 600, 300, 900)} sag={50} w={7} />
            <Ox t={t} x={210} y={G0 + 6} s={0.88} go={go} dist={W + 600} mood={last ? (t > stops[4] - 0.1 ? 'shock' : 'love') : stops.some((s) => t > s && t < s + 0.6) ? 'worry' : 'calm'} yaw={0.7} lx={0.8} ly={-0.4} />
            <Man t={t} id={last && t < stops[4] - 0.1 ? 'cheer' : t > stops[4] ? 'think' : go > 0.4 ? 'lead' : 'offer'} flip={t > stops[4]} x={800} y={G0 + 10 + st.dy * go - (last && t < stops[4] - 0.1 ? Math.abs(sn(t, 0.7)) * 60 : 0)} a={go > 0.4 ? st.a : 0} gh={600} look={t > stops[4] - 0.1 ? 'shock' : last ? 'happy' : 'calm'} lx={0.8} ly={-0.3} />
            <Half t={t} x={1106 - hump(t, stops.filter((s) => t > s).pop() ?? 0, (stops.filter((s) => t > s).pop() ?? 0) + 0.4) * 46} y={238 + st.dy * go} s={0.72} side={1} topSay="HAS" top="ox" low="shoes" a={sn(t, 1.9) * 1.6 - go * 3} glow={last && t < stops[4] - 0.2 ? 1 : 0} />
          </Layer>
        </g>
      )}
      {p1 > 0 && p2 < 1 && (
        <Iris id="i3" x={1100} y={420} p={p1}>
          <Place id="market" v={cv} d={0.35} />
          <rect width={1920} height={1080} fill="#1a1230" opacity={0.42 * pr(t, dbl - 0.5, dbl)} />
          <Layer v={cv}>
            {CROWD.map((c) => {
              const seek = (t * 5 + rnd(c.i) * 9) % 9 < 1.4,
                s = c.gh / 600,
                x = c.x + sn(t, 3, rnd(c.i)) * 12,
                y = c.y + 60,
                me = c.i === 34 || c.i === 42;
              return (
                <g key={c.i} opacity={!me && t > dbl - 0.2 ? 0.72 : 1}>
                  {c.i === 34 ? <Man t={t} id="cheer" x={x} y={y} gh={c.gh} look="happy" /> : <Trader t={t} who={c.i === 42 ? 'buyer' : c.who} x={x} y={y - Math.abs(sn(t, 1.1, rnd(c.i * 3))) * 5} gh={c.gh} yaw={sn(t, 2.4, rnd(c.i * 2))} seed={c.i} say={me ? 'laugh' : seek ? 'open' : 'smile'} lh={seek ? [-300, -1500] : [-250, -900]} />}
                  <g transform={`translate(${x} ${y - c.gh * 1.24 + sn(t, 1.7, rnd(c.i)) * 4}) scale(${s})`} opacity={me ? 1 - meet : 1}>
                    <circle r={92} fill={me ? '#ffe27a' : '#fffaf0'} stroke="#1b1a24" strokeWidth={11} />
                    <path d="M-20 86L0 124L24 84" fill={me ? '#ffe27a' : '#fffaf0'} stroke="#1b1a24" strokeWidth={9} />
                    <Thing id={c.i === 34 ? 'shoes' : c.i === 42 ? 'ox' : c.g} t={t} w={c.i === 42 ? 96 : 116} />
                  </g>
                </g>
              );
            })}
            {t > dbl - 0.15 && (
              <g>
                {t > lock && <Rays x={960} y={360} c="#ffe48a" o={0.34} a={t * 10} />}
                {t > lock && <Glow x={960} y={360} r={620} c="#ffe48a" o={0.7} />}
                <Half t={t} x={mix(CROWD[34].x, 960 - 129, meet)} y={mix(700, 350, meet)} s={mix(0.2, 0.86, meet)} side={1} topSay="HAS" top="ox" low="shoes" glow={1} a={(1 - meet) * -40} />
                <Half t={t} x={mix(CROWD[42].x, 960 + 129, meet)} y={mix(700, 350, meet)} s={mix(0.2, 0.86, meet)} side={-1} topSay="WANTS" top="ox" low="shoes" glow={1} a={(1 - meet) * 40} />
              </g>
            )}
          </Layer>
          <Confetti t={t} a={lock} x={960} y={400} n={70} v={1500} life={2.4} />
          <Pop t={t} a={dbl} b={rare + 0.1} x={960} y={800} s={104} c={GOLD}>
            double coincidence
          </Pop>
          <Pop t={t} a={wd(3, 'of') + 0.02} b={rare + 0.1} x={960} y={930} s={92}>
            of wants
          </Pop>
        </Iris>
      )}
      {p2 > 0 && (
        <Iris id="i3b" x={960} y={400} p={p2}>
          <Place id="scale" v={fly(t, [[rare, 960, 500, 1.5], [end + 0.5, 960, 540, 1.04]])} d={1} />
          <rect width={1920} height={1080} fill="#0b1030" opacity={0.5} />
          <g transform={`translate(960 ${mix(420, 470, sea)}) scale(${zz}) rotate(${mix(4, 0, sea)})`}>
            {[...Array(15 * 9)].map((_, i) => {
              const c = (i % 15) - 7,
                r = Math.floor(i / 15) - 4,
                me = c === 0 && r === 0,
                C = ['#6fc3cf', '#e85f49', '#7a55b5', '#cf6b3a', '#6db04a', '#f0a24c'],
                a = C[Math.floor(rnd(i * 3.7) * 6)],
                b = C[(Math.floor(rnd(i * 3.7) * 6) + 1 + Math.floor(rnd(i * 9.1) * 5)) % 6],
                w = sn(t, 2.3, rnd(i)) * 5;
              return (
                <g key={i} transform={`translate(${c * 122} ${r * 108 + sn(t, 2.9, rnd(i * 5)) * 5}) rotate(${me ? 0 : w}) scale(${me ? 1 : 0.9})`} stroke="#1b1a24" strokeWidth={4} strokeLinejoin="round">
                  {me && <Glow x={0} y={0} r={110} c="#ffe48a" o={0.9} />}
                  <path d="M-44 -32H0V-12C16 -20 16 12 0 6V32H-44Z" fill={me ? '#ffe27a' : a} transform={`translate(${me ? 0 : -5 - Math.abs(w)} 0)`} />
                  <path d="M44 -32H0V-12C16 -20 16 12 0 6V32H44Z" fill={me ? '#ffd23a' : b} transform={`translate(${me ? 0 : 5 + Math.abs(w)} 0)`} />
                </g>
              );
            })}
          </g>
          <Pop t={t} a={wd(3, 'rare')} x={960} y={140} s={110} c={GOLD}>
            very rare!
          </Pop>
          <g transform={`translate(${mix(-300, 300, pr(t, rare + 0.3, rare + 1.0, back))} 860) scale(1.5)`}>
            <OxHead t={t} mood={t > end - 0.35 ? 'flat' : 'shock'} yaw={kf(t, [[end - 0.5, 0.8], [end - 0.2, 0]])} lx={t > end - 0.35 ? 0 : 0.9} ly={t > end - 0.35 ? 0 : -0.8} />
          </g>
        </Iris>
      )}
    </g>
  );
};

/* 4  But suppose he says yes. How many shoes is one ox worth? */
const PAIRS = [9, 8, 7, 6, 5, 3, 2].flatMap((n, r) => [...Array(n)].map((_, i) => [(i - (n - 1) / 2) * 52 + (rnd(i + r * 9) - 0.5) * 8, -34 - r * 40] as P));
const S4: React.FC<T> = ({t}) => {
  const says = wd(4, 'says'),
    yes = wd(4, 'yes'),
    hall = wd(4, 'How') - 0.15,
    ox = wd(4, 'many') + 0.3,
    worth = wd(4, 'worth'),
    ten = wd(4, 'Ten'),
    forty = wd(4, 'Forty') + 0.05,
    noway = wd(4, 'no'),
    mea = wd(4, 'measure');
  const p = pr(t, hall - 0.05, hall + 0.5, ei);
  const v = fly(t, [[L(4) - 0.4, 1240, 500, 1.36], [says, 1260, 480, 1.5], [yes, 1000, 540, 1.12], [hall, 960, 540, 1.1]]),
    nod = t > says - 0.5 && t < yes + 0.7 ? Math.sin((t - says) * 13) * 8 : 0,
    joy = t > yes - 0.05,
    hop = joy ? Math.abs(Math.sin((t - yes) * 5.4)) * 90 : 0;
  // the balance
  const fall = pr(t, ox - 0.3, ox, ei),
    tip = kf(t, [[ox, 0], [ox + 0.22, -1], [ox + 0.5, -0.86], [ten + 0.1, -0.86], [ten + 0.65, -0.3], [forty + 0.1, -0.35], [forty + 0.55, 1], [forty + 0.85, 0.84], [noway, 0.84]], eio) * (1 - pr(t, noway, noway + 0.3)) + Math.sin((t - noway) * 3.4) * 0.8 * pr(t, noway, noway + 0.4),
    fling = t > forty + 0.3 ? Math.max(0, 420 * (t - forty - 0.3) * 1.6 - 900 * (t - forty - 0.3) ** 2) : 0,
    BX = 960,
    BY = 1010,
    [lx, ly] = panAt(BX, BY, tip, -1),
    n = t < ten - 0.2 ? 0 : t < forty - 0.1 ? 10 : 40;
  const hv = knock(knock(fly(t, [[hall, 960, 480, 1.35], [hall + 0.8, 960, 520, 1.04], [worth, 920, 530, 1.06], [ten, 1010, 540, 1.07], [forty, 1010, 505, 1.05], [forty + 0.5, 960, 520, 1.0], [LE(4) + 0.5, 960, 530, 1.06]]), t, ox, 26), t, forty + 0.45, 18);
  const say = (seed: number) => [7, 25, 3, 60, 12, 40, 18, 33][Math.floor((t - noway) * 3.2 + seed) % 8] ?? 7;
  return (
    <g>
      <Paint />
      {p < 1 && (
        <g>
          <Place id="market" v={v} d={0.5} />
          <Motes t={t} n={30} c="#ffe9b0" o={0.6} r={3.6} />
          <Layer v={v}>
            <Ox t={t} x={240} y={G0} s={1.02} mood={joy ? 'love' : 'worry'} yaw={0.7} lx={0.9} sy={1 + (joy ? Math.abs(Math.sin((t - yes) * 5.4)) * 0.05 : 0)} ear={joy ? sn(t, 0.4) * 14 : 0} wag={joy ? 2.4 : 0.5} />
            <Stall t={t} x={1520} y={G0 + 10} w={640} who={<Trader t={t} who="shoemaker" x={0} y={-30} gh={740} yaw={-0.6} lx={-0.7} nod={nod} look={t > says - 0.2 ? 'happy' : 'calm'} say={t > says - 0.2 ? 'laugh' : 'smile'} lh={[mix(-250, -330, pr(t, says - 0.3, says)), mix(-900, -1200, pr(t, says - 0.3, says))]} lg={t > says - 0.3 ? 'open' : 'hold'} la={-150} />} hang={<Hung t={t} xs={[-240, -170, 180, 250]} />} goods={<g><Thing id="shoes" x={-190} y={-292} w={130} /><Thing id="shoes" x={190} y={-292} w={130} /></g>} />
            <Man t={t} id={joy ? 'cheer' : 'offer'} x={980} y={G0 + 20 - hop} gh={740} look={joy ? 'happy' : 'worry'} lx={0.9} a={joy ? sn(t, 0.58) * 4 : 0} />
            {joy && [0, 1, 2, 3].map((i) => {
              const q = ((t - yes) * 0.9 + i * 0.25) % 1;
              return <Heart key={i} x={430 + i * 70} y={420 - q * 180} r={24} o={Math.sin(q * Math.PI)} />;
            })}
          </Layer>
          <Confetti t={t} a={yes} x={1000} y={420} n={40} v={1200} life={1.4} />
          <Pop t={t} a={yes - 0.05} b={hall + 0.2} x={960} y={112} s={130} c="#a9f0b8">
            yes!
          </Pop>
        </g>
      )}
      <Iris id="i4" x={960} y={300} p={p} c={GOLD}>
        <Place id="scale" v={hv} d={0.4} />
        <Motes t={t} n={40} c="#ffe9a8" o={0.7} r={3.6} />
        <Shimmer t={t} y0={930} y1={1060} n={26} c="#fff4d0" o={0.3} />
        <Layer v={hv}>
          <Balance
            t={t}
            x={BX}
            y={BY}
            tip={tip}
            dial={t > noway ? Math.sin((t - noway) * 9) * 60 : 0}
            left={null}
            right={
              <g>
                {PAIRS.slice(0, n).map(([x, y], i) => {
                  const a = (i < 10 ? ten - 0.12 + i * 0.045 : forty - 0.05 + (i - 10) * 0.016) + 0.02,
                    q = pr(t, a - 0.25, a + 0.06, ei),
                    sq = hump(t, a + 0.06, a + 0.22) * 5;
                  return q <= 0 ? null : <Thing key={i} id="shoes" w={92} x={x + (1 - q) * (rnd(i) - 0.5) * 300} y={mix(-900, y + sq, q)} a={(1 - q) * 300 * (rnd(i * 3) - 0.5) + (rnd(i * 5) - 0.5) * 12} />;
                })}
              </g>
            }
          />
          {t > ox - 0.32 && <Ox t={t} x={lx - 30} y={mix(-300, ly - 8, fall) - fling} s={0.74} shadow={false} mood={t < ox + 0.45 ? 'shock' : t < forty + 0.2 ? 'proud' : t < noway ? 'shock' : 'dizzy'} dangle={cl(1 - fall + fling / 60)} yaw={kf(t, [[ox, 0.2], [ten, 0.8], [forty + 0.3, 0.6], [noway, 0]])} lx={0.6} ly={t < ten ? 0 : 0.4} a={fling > 0 ? sn(t, 0.5) * 9 : tip * 5} sy={1 - hump(t, ox, ox + 0.3) * 0.16} ear={fling > 0 ? 20 : 0} />}
          {/* the front lip of the pan, over the hooves */}
          {t > ox && fling < 4 && <rect x={lx - 282} y={ly - 18} width={564} height={22} rx={11} fill="#ffdf7a" stroke="#2c1a12" strokeWidth={7} />}
          <Poof t={t} a={ox} x={lx} y={ly} r={110} n={10} c="#fff0c8" />
          {t > noway + 0.1 && (
            <g>
              <Man t={t} id="think" flip x={mix(-200, 190, pr(t, noway + 0.05, noway + 0.6, back))} y={1050} gh={470} look="worry" />
              <Trader t={t} who="shoemaker" x={mix(2120, 1730, pr(t, noway + 0.05, noway + 0.6, back))} y={1050} gh={470} yaw={-0.7} look="worry" say="o" lh={[-330, -1250]} lg="open" la={-120} />
              {([[215, 400, 0, -50], [1705, 400, 3, 50]] as const).map(([x, y, sd, tx], i) => (
                <Bubble key={i} t={t} a={noway + 0.45 + i * 0.15} x={x} y={y} w={210} tx={tx * 1.2} ty={170}>
                  <Txt x={0} y={52} s={150} c={i ? '#c4402c' : '#1f6d72'}>
                    {say(sd)}
                  </Txt>
                </Bubble>
              ))}
            </g>
          )}
        </Layer>
        <Pop t={t} a={worth - 0.1} b={ten - 0.1} x={1440} y={560} s={260} c={GOLD}>
          ?
        </Pop>
        <Pop t={t} a={ten} b={forty - 0.1} x={960} y={660} s={190} c="#ffffff">
          10?
        </Pop>
        <Pop t={t} a={forty} b={noway - 0.02} x={960} y={660} s={230} c="#ffb39c">
          40?
        </Pop>
        <Pop t={t} a={mea - 0.1} x={960} y={960} s={96} c={GOLD}>
          no common measure
        </Pop>
      </Iris>
    </g>
  );
};

/* 5  And you only need one pair. You cannot pay with a slice of ox. */
const S5: React.FC<T> = ({t}) => {
  const one = wd(5, 'one') - 0.05,
    slice0 = wd(5, 'cannot') - 0.2,
    sl = wd(5, 'slice'),
    ox = wd(5, 'ox'),
    div = wd(5, 'divide'),
    carry = wd(5, 'hard', 2) - 0.12,
    last = wd(5, 'and', 2) - 0.05;
  const A = t < slice0,
    B = t >= slice0 && t < carry,
    C = t >= carry && t < last;
  /* A: forty pairs is thirty-nine too many */
  const va = fly(t, [[L(5) - 0.4, 960, 620, 1.3], [one, 960, 520, 1.1], [slice0, 960, 440, 1.22]]),
    rise = pr(t, L(5) - 0.1, L(5) + 0.5, back),
    out = pr(t, one, one + 0.5, back);
  /* B: the dotted line */
  const seen = sl + 0.12,
    run = ox + 0.12,
    slip = pr(t, run, run + 0.5, eio),
    hide = pr(t, wd(5, 'hard') - 0.05, wd(5, 'hard') + 0.75, eio),
    draw = pr(t, slice0 + 0.25, sl + 0.05, eio),
    bx = mix(mix(640, 830, slip), 1215, hide),
    lineX = 640 - 118,
    vb = knock(fly(t, [[slice0, 720, 560, 1.15], [sl, 720, 590, 1.36], [seen + 0.3, 800, 560, 1.26], [run + 0.4, 900, 560, 1.06], [div, 1200, 560, 1.12], [carry, 1240, 560, 1.22]]), t, seen + 0.02, 10);
  /* C: hard to carry */
  const cx = (t - carry) * 240,
    wob = sn(t, 0.9),
    vc = fly(t, [[carry, 960, 480, 1.0], [last, 960, 500, 1.08]]);
  /* D: it will not last for ever */
  const age = pr(t, wd(5, 'will'), wd(5, 'ever') + 0.1, lin),
    sky = (t - last) * 2.6,
    night = cl(0.5 - 0.5 * Math.cos(sky * Math.PI * 2 - 0.6)) * 0.55 * (1 - pr(t, wd(5, 'ever'), wd(5, 'ever') + 0.4)),
    vd = fly(t, [[last, 900, 560, 1.02], [wd(5, 'last'), 1000, 560, 1.12], [LE(5) + 0.6, 1120, 610, 1.4]]);
  return (
    <g>
      <Paint />
      {A && (
        <g>
          <Place id="market" v={va} d={0.5} />
          <Layer v={va}>
            {t > one - 0.1 && <Glow x={960} y={mix(800, 190, out)} r={420} c="#ffe48a" o={out} />}
            <g transform={`translate(0 ${(1 - rise) * 500})`}>
              <Man t={t} id={t > one ? 'cheer' : 'think'} x={960} y={G0 - 30 - out * 60} gh={680} look={t > one ? 'happy' : 'worry'} ly={t > one ? -0.6 : 0.8} lx={0} shadow={false} />
              <g transform="translate(420 700) rotate(-8) scale(.98)">
                <OxHead t={t} mood={t > one ? 'happy' : 'flat'} yaw={0.3} lx={0.6} ly={0} />
                <g transform="translate(-96 -226) rotate(12)"><Thing id="shoes" w={120} /></g>
                <g transform="translate(92 -230) rotate(-18)"><Thing id="shoes" w={120} /></g>
              </g>
              {[...Array(64)].map((_, i) => {
                const r = Math.floor(i / 13),
                  x = 110 + (i % 13) * 146 + (r % 2) * 60 + rnd(i) * 26,
                  top = Math.abs(x - 960) / 960,
                  y = 780 + r * 62 + top * 120 + rnd(i * 3) * 20,
                  tumble = Math.max(0, t - one - 0.1 - rnd(i * 5) * 0.2);
                return <Thing key={i} id="shoes" w={186} x={x + (x - 960) * tumble * 0.9} y={y + 900 * tumble ** 2} a={(rnd(i * 7) - 0.5) * 50 + tumble * 120 * (rnd(i) - 0.5)} />;
              })}
            </g>
            {t > one - 0.1 && (
              <g>
                <Thing id="shoes" w={mix(180, 250, out)} x={960} y={mix(800, 165, out)} a={sn(t, 1.2) * 6} />
                <Sparks t={t} n={12} x={720} y={90} w={480} h={300} r={28} />
              </g>
            )}
          </Layer>
          <Pop t={t} a={one} b={slice0 + 0.1} x={960} y={985} s={120} c={GOLD}>
            just one pair
          </Pop>
        </g>
      )}
      {B && (
        <g>
          <Place id="market" v={vb} d={0.5} />
          <Motes t={t} n={24} c="#ffe9b0" o={0.5} r={3.4} />
          <Layer v={vb}>
            <Ox t={t} x={bx} y={G0} s={1.12} dist={bx} go={cl(hump(t, run, run + 0.5) + hump(t, wd(5, 'hard') - 0.05, wd(5, 'hard') + 0.75)) } mood={t < seen - 0.35 ? 'calm' : t < seen ? 'flat' : t < wd(5, 'hard') ? 'shock' : 'worry'} yaw={kf(t, [[sl - 0.3, 0.5], [seen, -1], [run, -1], [run + 0.4, -0.9], [div - 0.2, -0.6], [div + 0.3, 0.1]])} hx={kf(t, [[sl - 0.3, 0], [seen, -34], [run + 0.4, 0]])} hy={kf(t, [[sl - 0.3, 0], [seen, 10], [seen + 0.12, -40], [run + 0.4, 0], [div, 40]])} lx={t < seen - 0.35 ? 0.3 : t < div ? -1 : 0} ly={t > seen && t < run + 0.6 ? 0.6 : 0} chew={t < sl ? 0.8 : 0} grass={t < seen} a={hide > 0.9 ? Math.sin(t * 40) * 0.35 : 0} wag={t > seen ? 0.2 : 1} ear={t > seen && t < run ? 16 : 0} />
            {/* only a line, and it stays behind when the ox leaves */}
            <g transform={`translate(${lineX} 0) rotate(${pr(t, div - 0.3, div + 0.3, ei) * 80} 0 ${G0})`} opacity={1 - pr(t, div + 0.1, div + 0.35)}>
              <path d={`M0 ${G0 - 640}C-60 ${G0 - 500} 40 ${G0 - 380} -10 ${G0 - 60}`} stroke="#2c1a12" strokeWidth={24} strokeDasharray="34 26" strokeDashoffset={-t * 60} strokeLinecap="round" fill="none" clipPath="url(#drawn)" />
              <path d={`M0 ${G0 - 640}C-60 ${G0 - 500} 40 ${G0 - 380} -10 ${G0 - 60}`} stroke="#fff6e0" strokeWidth={13} strokeDasharray="34 26" strokeDashoffset={-t * 60} strokeLinecap="round" fill="none" clipPath="url(#drawn)" />
              <clipPath id="drawn">
                <rect x={-200} y={0} width={400} height={G0 - 650 + draw * 600} />
              </clipPath>
              {draw > 0 && draw < 1 && <Sparks t={t} n={6} x={-60} y={G0 - 700 + draw * 600} w={120} h={90} r={26} c="#ffffff" />}
            </g>
            <Man t={t} id="refuse" x={1425} y={G0 + 36} gh={700} look={t > div ? 'flat' : 'worry'} lx={-0.8} a={t > div - 0.4 ? Math.sin(t * 9) * 1.4 : 0} />
            {t > div - 0.1 && [0, 1, 2].map((i) => sweat(t, bx + 520 + i * 22, 470, 10, i))}
          </Layer>
          <Pop t={t} a={sl - 0.05} b={div - 0.2} x={1590} y={110} s={96} c="#ffb39c" r={3}>
            a slice?!
          </Pop>
          <Pop t={t} a={div - 0.05} b={carry} x={960} y={120} s={110} c={GOLD}>
            hard to divide
          </Pop>
        </g>
      )}
      {C && (
        <g>
          <Way id="road" x={cx} v={vc} d={0.7} />
          <Layer v={vc}>
            <g transform={`rotate(${wob * 3.4} 960 ${G0})`}>
              <Ox t={t} x={960} y={150 + Math.abs(sn(t, 0.45)) * 16} s={0.86} a={180 + wob * 5} dangle={1} shadow={false} mood="happy" yaw={-0.5} ear={-150} hy={40} hx={-10} />
              <Man t={t} id="cheer" x={950} y={G0 + 10} gh={560} sy={0.96 + Math.abs(sn(t, 0.45)) * 0.03} look="worry" ly={-0.9} lx={0} a={wob * -2} />
            </g>
            {[0, 1, 2, 3].map((i) => sweat(t, 860 + i * 56, 610, 11, i))}
            <Poof t={t} a={carry + 0.25} x={960} y={G0} r={110} n={8} c="#e6cfa4" />
            <Poof t={t} a={carry + 0.7} x={960} y={G0} r={110} n={8} c="#e6cfa4" seed={4} />
          </Layer>
          <Fore t={t} x={cx * 1.6} />
          <Pop t={t} a={carry + 0.12} b={last} x={1440} y={840} s={96} c={GOLD}>
            hard to carry
          </Pop>
        </g>
      )}
      {!A && !B && !C && (
        <g>
          <Place id="dusk" v={vd} d={0.6} />
          <rect width={1920} height={1080} fill="#0a1238" opacity={night} />
          {/* sun and moon race across */}
          {[0, 1].map((i) => {
            const q = (((sky + i * 0.5) % 1) + 1) % 1,
              x = q * 2300 - 190,
              y = 480 - Math.sin(q * Math.PI) * 360;
            return i ? (
              <g key={i}>
                <Glow x={x} y={y} r={150} c="#dfe8ff" o={0.7} />
                <path transform={`translate(${x} ${y})`} d="M18 -52A54 54 0 1 0 18 52A44 44 0 1 1 18 -52Z" fill="#f4f1dc" />
              </g>
            ) : (
              <g key={i}>
                <Glow x={x} y={y} r={260} c="#ffd97a" o={0.9} />
                <circle cx={x} cy={y} r={54} fill="#fff0b0" />
              </g>
            );
          })}
          <Motes t={t} n={34} c="#e8893a" o={0.8} r={6} vx={-150} vy={110} />
          <Layer v={vd}>
            <Ox t={t} x={850} y={G0} s={1.1 - age * 0.04} old={age} glasses={age > 0.45} mood={age > 0.7 ? 'flat' : 'calm'} yaw={mix(0.7, 0.15, age)} hy={age * 60} nod={age * 5} lx={0} sy={1 - age * 0.05} wag={1 - age * 0.7} chew={1} shut={age > 0.75 ? 0.25 : 0} />
            <Man t={t} id="refuse" x={360} y={G0 + 20} gh={700} look="flat" lx={0.9} />
          </Layer>
          <Pop t={t} a={wd(5, 'last')} x={620} y={120} s={96} c={GOLD}>
            it grows old
          </Pop>
        </g>
      )}
    </g>
  );
};
/* 6  So people agreed on small things that everyone would accept. */
const SHORE = ['fisher', 'potter', 'fruit', 'spice', 'farmer'];
const STRIKE = [wd(6, 'stamped') + 0.12, wd(6, 'with') + 0.02, wd(6, 'mark') + 0.12];
const S6: React.FC<T> = ({t}) => {
  const agreed = wd(6, 'agreed'),
    small = wd(6, 'small'),
    cow = wd(6, 'Cowrie') - 0.12,
    salt = wd(6, 'Salt') - 0.16,
    mint = wd(6, 'Then') - 0.12,
    up = wd(6, 'ruler') - 0.02,
    coins = wd(6, 'coins');
  const A = t < salt,
    pS = pr(t, salt, salt + 0.4, ei),
    pM = pr(t, mint, mint + 0.45, ei);
  /* the shore */
  const v = fly(t, [[L(6) - 0.4, 640, 800, 1.55], [agreed, 1000, 660, 1.1], [small + 0.4, 1080, 640, 1.2], [cow - 0.3, 1200, 640, 1.22], [cow + 0.5, 1200, 620, 1.34]]);
  const wv = Math.sin(((t - L(6) + 0.6) / 4.2) * Math.PI * 2) * 0.5 + 0.5,
    w = wv * 120 - 10,
    X = (i: number) => 640 + i * 252,
    hop0 = small,
    hd = 0.42,
    leg = cl((t - hop0) / hd, 0, 3.999),
    li = Math.floor(leg),
    hA = handAt(SHORE[li], X(li), 1010, 540, [400, -1130]),
    hB = handAt(SHORE[li + 1], X(li + 1), 1010, 540, [-400, -1130]),
    done = t > hop0 + hd * 4,
    sh = done ? ([hB[0], hB[1] - 22, 1] as const) : toss(t, hop0 + li * hd, hd, [hA[0], hA[1] - 22], [hB[0], hB[1] - 22], 150),
    big = pr(t, cow, cow + 0.4, back);
  /* the mint */
  let mv = fly(t, [[mint, 900, 640, 1.5], [STRIKE[0] - 0.3, 960, 600, 1.16], [STRIKE[2], 990, 610, 1.24], [up + 0.4, 960, 540, 1.08], [LE(6) + 0.6, 960, 530, 1.0]]);
  STRIKE.forEach((s) => (mv = knock(mv, t, s, 20, 0.3)));
  const n = STRIKE.filter((s) => t >= s).length,
    nxt = STRIKE.find((s) => t < s),
    lastS = n ? STRIKE[n - 1] : 0,
    down = nxt === undefined ? (t < lastS + 0.1 ? 1 : 1 - pr(t, lastS + 0.1, lastS + 0.5)) : Math.max(pr(t, nxt - 0.13, nxt, ei), n ? 1 - pr(t, lastS + 0.05, lastS + 0.28) : 0),
    grip: P = [mix(1130, 1186, down), mix(330, 612, down)],
    spark = Math.max(0, 1 - (t - lastS) / 0.45) * (n ? 1 : 0),
    fly1 = pr(t, up, up + 0.62, eo),
    coinY = mix(738, 470, fly1) - Math.sin(fly1 * Math.PI) * 130;
  const SM = 820;
  return (
    <g>
      <Paint />
      {A && (
        <g>
          <Place id="beach" v={v} d={1}>
            <Shimmer t={t} y0={650} y1={900} x1={1250} n={70} c="#fff4d8" o={0.6} />
            {[...Array(16)].map((_, i) => {
              const x = 40 + rnd(i * 3) * 1500,
                y = 985 - x * 0.05 + rnd(i * 7) * 60;
              return <Thing key={i} id="shell" w={38 + rnd(i) * 26} x={x} y={y} a={rnd(i * 5) * 360} />;
            })}
            <path d={`M-200 940C100 ${960 + w} 420 ${930 + w} 700 ${884 + w}S1180 ${820 + w * 0.7} 1520 ${730 + w * 0.3}L1500 700C1300 780 1100 820 700 850C400 890 200 930 -200 900Z`} fill="#5fc9c6" opacity=".72" />
            <path d={`M-200 940C100 ${960 + w} 420 ${930 + w} 700 ${884 + w}S1180 ${820 + w * 0.7} 1520 ${730 + w * 0.3}`} fill="none" stroke="#ffffff" strokeWidth={20 + 6 * sn(t, 0.9)} strokeLinecap="round" opacity=".95" />
            <path d={`M-200 900C100 ${920 + w} 420 ${890 + w} 700 ${850 + w}S1180 ${790 + w * 0.7} 1500 ${710 + w * 0.3}`} fill="none" stroke="#ffffff" strokeWidth={8} strokeDasharray="60 34" strokeLinecap="round" opacity=".7" />
            <Crab t={t} x={mix(1960, 260, pr(t, agreed - 0.2, salt + 0.2, lin))} y={1050} s={0.72} shell />
            {SHORE.map((who, i) => {
              const got = t > hop0 + i * hd - 0.05,
                yes = hump(t, agreed + i * 0.05, agreed + 0.6 + i * 0.05) + hump(t, hop0 + i * hd, hop0 + i * hd + 0.4);
              return <Trader key={who} t={t} who={who} x={X(i)} y={1010} gh={540} yaw={i < 2 ? 0.6 : i > 2 ? -0.6 : 0} seed={i} lx={cl((sh[0] - X(i)) / 200, -1, 1)} ly={0.4} nod={yes * 9 * (i < 2 ? 1 : -1)} look={got ? 'happy' : 'calm'} say={got ? 'laugh' : 'smile'} lh={[-400, -1130]} rh={[400, -1130]} lg="flat" rg="flat" la={186} ra={-6} />;
            })}
            {t > small - 0.4 && <Glow x={sh[0]} y={sh[1]} r={90} c="#fff3b8" o={0.9} />}
            {t > small - 0.4 && <Thing id="shell" w={74 * popIn(t, small - 0.35)} x={sh[0]} y={sh[1]} a={sh[2] * 360} />}
          </Place>
          {big > 0 && (
            <g>
              <rect width={1920} height={1080} fill="#0e4a55" opacity={0.42 * cl(big)} />
              <Rays x={960} y={500} c="#fff0c0" o={0.3 * cl(big)} a={t * 16} />
              {[...Array(10)].map((_, i) => {
                const a = i * 0.628 + t * 0.5;
                return <Thing key={i} id="shell" w={120 * cl(big)} x={960 + Math.cos(a) * 640 * big} y={500 + Math.sin(a) * 330 * big} a={a * 57} />;
              })}
              <Thing id="shell" w={620 * big} x={mix(1500, 960, cl(big))} y={500 + sn(t, 1.6) * 12} a={mix(-120, -8, cl(big)) + sn(t, 1.9) * 4} />
              <Pop t={t} a={cow + 0.1} b={salt + 0.3} x={960} y={920} s={110} c={GOLD}>
                cowrie shells
              </Pop>
            </g>
          )}
        </g>
      )}
      {pS > 0 && pM < 1 && (
        <Iris id="i6s" x={960} y={620} p={pS}>
          <Place id="market" v={fly(t, [[salt, 700, 640, 1.9], [mint + 0.4, 760, 640, 2.1]])} d={1} />
          <g transform={`translate(0 ${sn(t, 2) * 4})`}>
            <rect x={-40} y={900} width={2000} height={260} fill="url(#gWood)" stroke="#2c1a12" strokeWidth={10} />
            <path d="M-40 946H1960" stroke="#2c1a12" strokeWidth={5} opacity=".5" />
            <g transform="translate(450 1390)">
              <Trader t={t} who="salt" x={0} y={0} gh={1250} yaw={0.7} lx={0.9} look={t > salt + 0.45 ? 'shock' : 'calm'} say={t > salt + 0.45 ? 'o' : 'smile'} rh={[230, -1480]} rg={t > salt + 0.45 ? 'open' : 'hold'} ra={-70} lh={[-220, -800]} shadow={false} />
            </g>
            <g transform={`translate(${mix(2300, 1500, pr(t, salt + 0.05, salt + 0.45, back)) - Math.abs(Math.sin((t - salt) * 8)) * 46} 480) rotate(-7) scale(1.75)`}>
              <OxNeck />
            </g>
            <rect x={-40} y={900} width={2000} height={260} fill="url(#gWood)" stroke="#2c1a12" strokeWidth={10} />
            <Thing id="salt" t={t} w={520} x={1010} y={704} />
            <g transform={`translate(${mix(2300, 1500, pr(t, salt + 0.05, salt + 0.45, back)) - Math.abs(Math.sin((t - salt) * 8)) * 46} 480) rotate(-7) scale(1.75)`}>
              <OxHead t={t} mood="love" yaw={-0.95} lx={-0.8} ly={0.6} ear={sn(t, 0.5) * 12} />
            </g>
            {/* an ox really does love salt */}
            {t > salt + 0.35 && (
              <g transform={`translate(${1262 - Math.abs(Math.sin((t - salt) * 8)) * 60} ${712 - Math.abs(Math.sin((t - salt) * 8)) * 40})`}>
                <path d="M110 -26C40 -20 -10 -44 -60 -66C-110 -70 -118 -24 -78 -6C-20 24 50 40 124 26Z" fill="#f0818a" stroke="#2c1a12" strokeWidth={9} strokeLinejoin="round" />
                <path d="M90 0Q10 0 -66 -34" stroke="#c65866" strokeWidth={7} fill="none" strokeLinecap="round" />
              </g>
            )}
            <Sparks t={t} n={9} x={820} y={470} w={400} h={160} r={26} c="#ffffff" />
          </g>
          <Pop t={t} a={salt + 0.1} b={mint + 0.4} x={960} y={120} s={150} c={GOLD}>
            salt
          </Pop>
        </Iris>
      )}
      {pM > 0 && (
        <Iris id="i6m" x={960} y={620} p={pM} c="#ffb45a">
          <Place id="mint" v={mv} d={0.6}>
            <Glow x={1320} y={600} r={330 + 20 * sn(t, 0.5)} c="#ff9a3a" o={0.5 + 0.12 * sn(t, 0.33)} />
            {/* the ruler's banner: the same mark that goes on the coin */}
            <g transform="translate(640 150)" stroke="#2c1a12" strokeWidth={8} strokeLinejoin="round">
              <rect x={-130} y={-18} width={260} height={18} rx={8} fill="url(#gWood)" />
              <path d={`M-108 0H108L${108 + sn(t, 2.4) * 8} 320L${sn(t, 2.4) * 10} 268L${-108 + sn(t, 2.4) * 8} 320Z`} fill="url(#gCoral)" />
              <path d="M-52 62L-58 18L-28 40L0 8L28 40L58 18L52 62Z" fill="url(#gGold)" strokeWidth={6} />
              <g transform="translate(0 158)">
                <circle r={82} fill="#fff0d6" strokeWidth={6} />
                <Wheel r={52} />
              </g>
            </g>
          </Place>
          <Lit id="mint" v={mv} d={0.6} x={960} y={620} r={1300} on={spark * 0.9 + (t > up ? 0.45 : 0.12)} />
          <Motes t={t} n={40} c="#ffb45a" o={0.9} r={3.6} vy={-60} />
          <Layer v={mv}>
            <Trader t={t} who="salt" x={1420} y={1040} gh={SM} yaw={-0.6} lx={-0.7} ly={0.6} look={t > up ? 'happy' : 'calm'} say={t > up ? 'laugh' : 'flat'} lh={[((grip[0] - 1420) * 1885) / SM, ((grip[1] - 1040) * 1885) / SM]} rh={[250, -900]} lean={mix(3, -3, down)} />
            <Anvil x={900} y={1010} />
            {t < up + 0.02 && (
              <g>
                <Glow x={905} y={738} r={230} c="#ff8a2a" o={0.8 - n * 0.2} />
                <g transform={`translate(${mix(200, 905, pr(t, mint + 0.1, mint + 0.7, eo))} ${738 + hump(t, lastS, lastS + 0.12) * 8}) scale(1 .42)`}>
                  <Coin r={128} mark={[0, 0.35, 0.7, 1][n]} />
                  <circle r={128} fill="#ff6a1a" opacity={0.5 - n * 0.16} />
                </g>
              </g>
            )}
            <Hammer x={grip[0]} y={grip[1]} a={mix(-20, -90, down)} />
            {n > 0 && [...Array(18)].map((_, i) => {
              const q = (t - lastS) / 0.5,
                a = Math.PI * (1.05 + rnd(i + n * 20) * 0.9);
              return q < 1 ? <path key={i} d={`M${905 + Math.cos(a) * 420 * q} ${730 + Math.sin(a) * 330 * q + 300 * q * q}l${Math.cos(a) * 34} ${Math.sin(a) * 30}`} stroke="#ffe27a" strokeWidth={9 * (1 - q)} strokeLinecap="round" /> : null;
            })}
            {t > up && (
              <g>
                <Rays x={960} y={coinY} c="#ffd98a" o={0.4 * fly1} a={t * 18} />
                <Glow x={960} y={coinY} r={560} c="#ffd97a" o={0.8 * fly1} />
                {[...Array(26)].map((_, i) => {
                  const q = t - coins - rnd(i) * 0.6,
                    side = i % 2 ? 1 : -1;
                  return q > -0.4 ? <Coin key={i} x={960 + side * (330 + rnd(i * 3) * 560)} y={Math.min(1010 - (i % 5) * 26, -200 + 1500 * (q + 0.4) ** 1.6)} r={52 + rnd(i * 7) * 22} turn={q < 0.5 ? t * 1.4 + rnd(i) : 0.06 * (i % 3)} a={rnd(i * 9) * 40} /> : null;
                })}
                <Coin x={mix(905, 960, fly1)} y={coinY} r={mix(120, 300, fly1)} turn={(1 - fly1) * 2 + sn(t, 3) * 0.015} />
                <Sparks t={t} n={12} x={620} y={200} w={680} h={560} r={34} />
              </g>
            )}
          </Layer>
          <Pop t={t} a={coins - 0.08} x={960} y={930} s={190} c={GOLD}>
            coins
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 7  And look what happens. One coin goes from hand to hand. */
const LINE = ['potter', 'weaver', 'fisher', 'spice', 'fruit', 'granny', 'salt'];
const OWN: Good[] = ['pot', 'cloth', 'fish', 'spice', 'mango', 'honey', 'salt'];
const S7: React.FC<T> = ({t}) => {
  const look = wd(7, 'look'),
    sell = wd(7, 'sell'),
    forr = wd(7, 'for'),
    buy = wd(7, 'You', 2),
    one = wd(7, 'one'),
    shoes = wd(7, 'shoes') - 0.05,
    smith = wd(7, 'The') - 0.1,
    buys = wd(7, 'buys'),
    wheat = wd(7, 'wheat'),
    nob = wd(7, 'Nobody') - 0.1,
    hd = 0.27;
  const gh = 700,
    BX = 1010,
    SX = 2900,
    FX = 3790,
    TX = (i: number) => 4470 + i * 430;
  // the ox walks round to its new friend
  const w = pr(t, look - 0.1, sell + 0.7, eio),
    oxX = mix(60, 1580, w),
    turned = w > 0.97,
    given = w > 0.55;
  const mx = mix(500, 2360, pr(t, buy - 0.35, one - 0.05, eio)),
    walking = t > buy - 0.35 && t < one - 0.05,
    st = stride(mx),
    shod = t > shoes + 0.1;
  const manId = walking ? 'coins' : t < forr + 0.15 ? 'offer' : t < buy - 0.35 ? 'coins' : shod ? 'cheer' : 'offer',
    joy = shod ? Math.abs(Math.sin((t - shoes) * 5)) * 80 * cl(1.6 - (t - shoes) * 0.7) : 0;
  // the coin
  const bh = handAt('buyer', BX, G0, gh, [-520, -1110]),
    palm = manAt('coins', 500, G0 + 20, gh, 190, 640, true),
    mOut = manAt('offer', 2360, G0 + 20, gh, 860, 780),
    sL = handAt('shoemaker', SX, G0 - 20, gh, [-520, -1110]),
    sR = handAt('shoemaker', SX, G0 - 20, gh, [520, -1110]),
    fL = handAt('farmer', FX, G0 - 20, gh, [-520, -1110]),
    fR = handAt('farmer', FX, G0 - 20, gh, [520, -1110]),
    tl = (i: number): P => handAt(LINE[i], TX(i), G0, 600, [-480, -1120]),
    tr = (i: number): P => handAt(LINE[i], TX(i), G0, 600, [480, -1120]),
    up = (q: P): P => [q[0], q[1] - 40];
  const k = cl((t - nob) / hd, 0, LINE.length - 0.001),
    ki = Math.floor(k);
  const c: readonly [number, number, number] =
    t < one ? [mOut[0], mOut[1] - 36, 0] : t < buys - 0.1 ? toss(t, one, 0.4, up(mOut), up(sL), 200) : t < nob ? toss(t, buys - 0.1, 0.5, up(sR), up(fL), 230) : t < nob + hd * LINE.length ? toss(t, nob + ki * hd, hd, up(ki ? tr(ki - 1) : fR), up(tl(ki)), 170) : [up(tl(6))[0], up(tl(6))[1], 1];
  const end = nob + hd * LINE.length;
  let v = fly(t, [[L(7) - 0.4, 960, 470, 1.7], [look, 960, 520, 1.25], [sell, 960, 560, 1.06], [forr + 0.5, 880, 540, 1.22], [buy - 0.3, 860, 560, 1.12], [one - 0.05, 2620, 550, 1.15], [shoes + 0.4, 2580, 570, 1.2], [smith + 0.25, 3300, 550, 1.12], [wheat + 0.3, 3340, 550, 1.12], [nob, 3780, 540, 1.2]]);
  if (t > nob) {
    const f = pr(t, end - 0.35, end + 0.35);
    v = {...v, cx: mix(kf(t, [[nob, 3780], [nob + 0.35, c[0] - 40], [end + 9, c[0] - 40]], (x) => x), 5680, f), cy: mix(550, 480, f), z: mix(1.25, 0.58, f)};
    if (f <= 0) v.cx = mix(3780, mix(4200, TX(6), cl((t - nob) / (end - nob))), pr(t, nob, nob + 0.4));
  }
  v = knock(v, t, shoes + 0.1, 10);
  const trail = [up(fR), ...LINE.flatMap((_, i) => [up(tl(i)), up(tr(i))])];
  return (
    <g>
      <Paint />
      <Roll id="market" x={(v.cx - 960) * 0.5} v={{...v, cx: 960}} d={0.45} />
      <Motes t={t} n={34} c="#ffe9b0" o={0.6} r={3.6} />
      <Layer v={v}>
        {/* you sell the ox */}
        {t < one + 0.4 && (
          <g>
            <Rope a={[oxX + (turned ? -260 : 260), G0 - 440]} b={given ? handAt('buyer', BX, G0, gh, [300, -960]) : manAt('offer', 500, G0 + 20, gh, 640, 850)} sag={40} w={7} />
            <Ox t={t} x={oxX} y={G0 - 26} s={1.02} flip={turned} go={w > 0 && w < 0.97 ? 1 : 0} dist={oxX} mood={turned ? 'love' : 'calm'} yaw={turned ? 0.85 : 0.6} lx={0.6} wag={turned ? 2.4 : 1} nod={turned ? sn(t, 0.9) * 4 : 0} />
            {turned && [0, 1, 2].map((i) => {
              const q = ((t - sell) * 0.9 + i * 0.33) % 1;
              return <Heart key={i} x={1210 + i * 40} y={420 - q * 170} r={24} o={Math.sin(q * Math.PI)} />;
            })}
            <Trader t={t} who="buyer" x={BX} y={G0} gh={gh} yaw={turned && t > forr + 0.9 ? 0.6 : -0.6} lx={turned && t > forr + 0.9 ? 0.7 : -0.7} look={turned ? 'happy' : 'calm'} say="laugh" lh={[-520, -1110]} lg="flat" la={186} rh={turned ? [330, -1180 + sn(t, 0.7) * 40] : [270, -920]} rg={turned ? 'open' : 'hold'} />
            {[...Array(14)].map((_, i) => {
              const a = forr - 0.1 + i * 0.045,
                q = toss(t, a, 0.36, [bh[0], bh[1] - 30], [palm[0] + (rnd(i) - 0.5) * 50, palm[1] - 10], 150 + rnd(i * 3) * 80);
              return q[2] > 0 && q[2] < 1 ? <Coin key={i} x={q[0]} y={q[1]} r={27} turn={t * 2 + rnd(i)} /> : null;
            })}
            {t < forr + 0.5 && <g>{[0, 1, 2, 3, 4].map((i) => <Coin key={i} x={bh[0] - 24 + (i % 3) * 24} y={bh[1] - 22 - Math.floor(i / 3) * 18} r={24} turn={0.08} />)}</g>}
          </g>
        )}
        {/* the coin that starts it all */}
        {t < look + 0.5 && <Coin x={mix(960, bh[0], pr(t, look, look + 0.45))} y={mix(420, bh[1] - 30, pr(t, look, look + 0.45, ei))} r={mix(170, 26, pr(t, look, look + 0.45))} turn={t * 1.1} />}
        {/* you buy one pair of shoes */}
        <Stall t={t} x={SX} y={G0 + 10} w={560} who={<Trader t={t} who="shoemaker" x={0} y={-30} gh={gh} yaw={t > smith ? 0.7 : -0.6} lx={t > smith ? 0.8 : -0.8} look={t > one + 0.3 ? 'happy' : 'calm'} say="laugh" lh={[-520, -1110]} lg="flat" la={186} rh={t > smith - 0.2 ? [520, -1110] : [260, -900]} rg={t > smith - 0.2 ? 'flat' : 'hold'} ra={t > smith - 0.2 ? -6 : undefined} />} hang={<Hung t={t} xs={[-210, -150, 160, 220]} />} goods={<Thing id="shoes" x={190} y={-288} w={120} />} />
        <Stall t={t} x={FX} y={G0 + 10} w={560} c={['#5aa05a', '#fff0d6']} cloth="#e0a030" who={<Trader t={t} who="farmer" x={0} y={-30} gh={gh} yaw={t > nob ? 0.7 : -0.6} lx={t > nob ? 0.8 : -0.8} look={t > buys + 0.4 ? 'happy' : 'calm'} say="laugh" lh={[-520, -1110]} lg="flat" la={186} rh={[520, -1110]} rg="flat" ra={-6} />} goods={<g>{[-40, 90, 210].map((q) => <Thing key={q} id="wheat" t={t} x={q} y={-300} w={120} />)}</g>} />
        <Man t={t} id={manId} flip={manId === 'coins'} x={mx} y={G0 + 24 + (walking ? st.dy * 2.4 : 0) - joy} gh={gh} a={walking ? st.a + 4 : 0} look={manId === 'cheer' ? 'happy' : t > forr && t < buy - 0.3 ? 'shock' : 'calm'} lx={0.8} shod={shod} />
        {(() => {
          const q = toss(t, one + 0.35, shoes - one - 0.25, [sL[0] + 40, sL[1] - 60], [2360, G0 - 20], 260);
          return q[2] > 0 && q[2] < 1 ? <Thing id="shoes" w={170} x={q[0]} y={q[1]} a={q[2] * -360} /> : null;
        })()}
        <Poof t={t} a={shoes + 0.08} x={2360} y={G0 - 10} r={150} n={11} c="#fff3d0" />
        {shod && t < smith + 0.3 && <Sparks t={t} n={12} x={2180} y={G0 - 190} w={360} h={200} r={26} />}
        {/* the shoemaker buys his wheat */}
        {t > buys + 0.2 && (() => {
          const q = toss(t, buys + 0.3, 0.42, [fL[0], fL[1] - 70], [sR[0] - 30, sR[1] - 74], 220);
          return <Thing id="wheat" t={t} w={170} x={q[0]} y={q[1]} a={q[2] * -360} />;
        })()}
        {/* and on, and on */}
        {t > nob - 0.3 && (
          <g>
            <Ox t={t} x={Math.min(c[0] - 560 - 440 * (1 - pr(t, nob, nob + 1.1)), TX(6) - 560)} y={G0 - 70} s={0.92} go={t < end ? 1 : 0} dist={c[0]} mood={t < end ? 'happy' : 'love'} yaw={0.8} />
            {LINE.map((who, i) => {
              const got = t > nob + (i + 1) * hd;
              return (
                <g key={who}>
                  <Trader t={t} who={who} x={TX(i)} y={G0} gh={600} yaw={got ? 0.4 : -0.6} seed={i} lx={cl((c[0] - TX(i)) / 200, -1, 1)} look={got ? 'happy' : 'calm'} say={got ? 'laugh' : 'smile'} lh={[-480, -1120]} rh={[480, -1120]} lg="flat" rg="flat" la={186} ra={-6} nod={hump(t, nob + (i + 1) * hd, nob + (i + 1) * hd + 0.4) * 8} />
                  {(() => {
                    // what each one sells goes back the other way
                    const a = nob + i * hd + 0.12,
                      to = i ? tl(i - 1) : fR,
                      q = toss(t, a, hd + 0.05, [tl(i)[0], tl(i)[1] - 46], [to[0], to[1] - 46], 90);
                    return <Thing id={OWN[i]} t={t} w={104} x={q[0]} y={q[1]} a={q[2] * -360} />;
                  })()}
                </g>
              );
            })}
            {t > end - 0.3 && <path d={'M' + trail.map((q, i) => (i ? `Q${(q[0] + trail[i - 1][0]) / 2} ${q[1] - 210} ${q[0]} ${q[1]}` : `${q[0]} ${q[1]}`)).join('')} fill="none" stroke={GOLD} strokeWidth={17} strokeDasharray="4 34" strokeDashoffset={-t * 190} strokeLinecap="round" opacity={pr(t, end - 0.3, end + 0.1)} />}
          </g>
        )}
        {t > one - 0.7 && !walking && (
          <g>
            <Glow x={c[0]} y={c[1]} r={130} c="#ffe48a" o={0.9} />
            <Coin x={c[0]} y={c[1]} r={t > nob ? 48 : 40} turn={t * 1.8} />
          </g>
        )}
      </Layer>
      <Pop t={t} a={end + 0.15} x={960} y={140} s={104} c={GOLD}>
        no perfect match needed
      </Pop>
    </g>
  );
};

/* 8  That is money: it changes hands, it measures, it waits. */
const SWAP: [Good, Good][] = [['cloth', 'fish'], ['pot', 'wheat'], ['mango', 'shoes'], ['spice', 'lamp'], ['cloth', 'honey']];
const S8: React.FC<T> = ({t}) => {
  const money = wd(8, 'money'),
    med = wd(8, 'medium'),
    mea = wd(8, 'measures') - 0.2,
    val = wd(8, 'value'),
    keep = wd(8, 'And') - 0.15,
    store = wd(8, 'store'),
    use = wd(8, 'use') - 0.1,
    later = wd(8, 'later');
  const p1 = pr(t, mea, mea + 0.45, ei),
    p2 = pr(t, keep, keep + 0.45, ei);
  const v = fly(t, [[L(8) - 0.4, 960, 460, 1.5], [money, 960, 500, 1.3], [med, 960, 530, 1.04], [mea + 0.4, 960, 520, 1.1]]),
    born = pr(t, L(8) - 0.25, L(8) + 0.2, back),
    CY = 470;
  const hv = knock(fly(t, [[mea, 700, 640, 1.5], [val, 940, 540, 1.05], [keep + 0.4, 960, 530, 1.08]]), t, val + 0.05, 8);
  const grow = (a: number) => pr(t, mea + 0.25 + a, mea + 0.75 + a, eo);
  const stack = (x: number, n: number, q: number, w: number) => (
    <g>
      {[...Array(Math.round(n * q))].map((_, i) => {
        const c = Math.floor(i / 20),
          r = i % 20;
        return <Coin key={i} x={x + (c - (Math.ceil(n / 20) - 1) / 2) * w * 2.2 + rnd(i) * 3} y={G0 - 20 - r * 24} r={w} turn={0} />;
      })}
    </g>
  );
  /* the pot by the house, one night long */
  const night = kf(t, [[keep, 0.2], [store + 0.2, 0.75], [use - 0.2, 0.75], [use + 0.35, 0]]),
    nv = fly(t, [[keep, 880, 640, 1.35], [store + 0.3, 940, 660, 1.5], [use, 940, 640, 1.42], [LE(8) + 0.5, 960, 560, 1.12]]),
    hopIn = toss(t, keep + 0.15, store - keep - 0.1, [300, 640], [660, 720], 300),
    lid = kf(t, [[keep, 1], [store - 0.12, 1], [store + 0.08, 0], [use + 0.05, 0], [use + 0.2, 1.25]], (x) => x),
    outK = pr(t, use + 0.1, use + 0.6, eo),
    skyQ = pr(t, store, use + 0.4, lin);
  return (
    <g>
      <Paint />
      {p1 < 1 && (
        <g>
          <Place id="market" v={v} d={0.5} />
          <rect width={1920} height={1080} fill="#2a1430" opacity={0.28} />
          <Rays x={960} y={proj(v, 960, CY)[1]} c="#ffe48a" o={0.34} a={t * 9} />
          <Layer v={v}>
            <Glow x={960} y={CY} r={620} c="#ffd97a" o={0.75} />
            <Trader t={t} who="weaver" x={mix(-200, 250, pr(t, money, med, eo))} y={G0 + 30} gh={760} yaw={0.7} lx={0.8} look="happy" say="laugh" rh={[540, -1120]} rg="flat" ra={-10} />
            <Trader t={t} who="fisher" x={mix(2120, 1670, pr(t, money, med, eo))} y={G0 + 30} gh={760} yaw={-0.7} lx={-0.8} look="happy" say="laugh" lh={[-540, -1120]} lg="flat" la={190} seed={2} />
            {SWAP.map(([a, b], i) => {
              // goods go in on the left and come out as other goods on the right
              const q = pr(t, med - 0.25 + i * 0.42, med + 0.85 + i * 0.42, lin);
              if (q <= 0 || q >= 1) return null;
              const x = mix(400, 1520, q),
                y = 540 - Math.sin(q * Math.PI * 2 * 0.5) * 120 * (1 - Math.abs(0.5 - q)),
                s = Math.min(1, Math.abs(q - 0.5) * 6);
              return <Thing key={i} id={q < 0.5 ? a : b} t={t} w={170 * s} x={x} y={y} a={q * 360} />;
            })}
            <Coin t={t} x={960} y={CY + sn(t, 1.5) * 10} r={250 * born * (1 + 0.04 * Math.abs(sn(t, 0.84)))} turn={(1 - born) * 1.5} face={t > med ? 'happy' : 'calm'} lx={sn(t, 1.7)} ly={0.1} a={sn(t, 2.1) * 4} />
            <Sparks t={t} n={14} x={620} y={160} w={680} h={600} r={32} />
          </Layer>
          <Pop t={t} a={money - 0.05} b={med - 0.15} x={960} y={930} s={190} c={GOLD}>
            money
          </Pop>
          <Pop t={t} a={med} b={mea + 0.4} x={960} y={950} s={106} c={GOLD}>
            medium of exchange
          </Pop>
        </g>
      )}
      {p1 > 0 && p2 < 1 && (
        <Iris id="i8a" x={960} y={500} p={p1} c={GOLD}>
          <Place id="scale" v={hv} d={0.4} />
          <Motes t={t} n={40} c="#ffe9a8" o={0.7} r={3.6} />
          <Layer v={hv}>
            {[[210, 1, 0], [580, 3, 0.1]].map(([x, n, a]) => (
              <g key={x}>
                <ellipse cx={x} cy={G0 + 10} rx={150} ry={20} fill="#0a0c18" opacity=".4" />
                {stack(x + 90, n, grow(a) > 0.5 || n < 2 ? 1 : 0.67, 30)}
                <Thing id={n === 1 ? 'wheat' : 'shoes'} t={t} w={190} x={x - 60} y={G0 - 92} />
              </g>
            ))}
            {stack(1705, 60, grow(0.15), 34)}
            <Ox t={t} x={1070} y={G0 + 10} s={1.05} mood={t > val - 0.1 ? 'proud' : 'shock'} yaw={0.85} lx={0.9} ly={t > val - 0.1 ? -0.2 : -0.8} hy={-20} garland={t > val - 0.1} />
            {[[300, 1], [670, 3], [1705, 60]].map(([x, n], i) => (
              <Pop key={x} t={t} a={mea + 0.5 + i * 0.16} x={x} y={n === 60 ? 420 : n === 1 ? 880 : 830} s={n === 60 ? 130 : 84} c="#fff">
                {String(n)}
              </Pop>
            ))}
          </Layer>
          <Pop t={t} a={val - 0.08} b={keep + 0.4} x={840} y={150} s={112} c={GOLD}>
            measures value
          </Pop>
          {t > val && (
            <Num2 x={840} y={250} s={50}>
              made-up prices
            </Num2>
          )}
        </Iris>
      )}
      {p2 > 0 && (
        <Iris id="i8b" x={960} y={640} p={p2}>
          <Place id="dusk" v={nv} d={0.6} />
          <rect width={1920} height={1080} fill="#081036" opacity={night} />
          {night > 0.3 && [...Array(26)].map((_, i) => <circle key={i} cx={rnd(i) * 1250} cy={rnd(i * 3) * 420} r={2 + rnd(i * 5) * 3} fill="#fff" opacity={(night - 0.3) * 2 * Math.abs(sn(t, 1.4, rnd(i * 7)))} />)}
          {skyQ > 0 && skyQ < 1 && (
            <g transform={`translate(${mix(260, 1500, skyQ)} ${360 - Math.sin(skyQ * Math.PI) * 230})`}>
              <Glow x={0} y={0} r={170} c="#dfe8ff" o={0.8} />
              <path d="M18 -52A54 54 0 1 0 18 52A44 44 0 1 1 18 -52Z" fill="#f8f4dc" />
            </g>
          )}
          <Layer v={nv}>
            <Ox t={t} x={1410} y={G0 - 40} s={0.92} flip lie={1} hy={120} hx={-20} mood={t > use + 0.2 ? 'happy' : t > store ? 'sleep' : 'calm'} yaw={0.6} lx={0.6} wag={0.4} />
            <Pot t={t} x={660} y={G0} s={1.15} lid={lid} shake={hump(t, use - 0.15, use + 0.12)} inside={null} />
            {hopIn[2] < 1 && <g><Coin t={t} x={hopIn[0]} y={hopIn[1]} r={86} face="calm" a={hopIn[2] * 360} /></g>}
            {t > store + 0.15 && t < use && [0, 1, 2].map((i) => {
              const q = (t * 0.9 + i * 0.33) % 1;
              return (
                <Txt key={i} x={1130 + q * 90 + i * 14} y={610 - q * 170} s={44 + q * 40} o={Math.sin(q * Math.PI)} c="#dfe8ff">
                  z
                </Txt>
              );
            })}
            {outK > 0 && (
              <g>
                <Glow x={660} y={mix(700, 380, outK)} r={300} c="#ffe48a" o={0.9} />
                <Coin t={t} x={660} y={mix(700, 380, outK) + sn(t, 1.2) * 8} r={mix(70, 128, outK)} face="happy" a={(1 - outK) * -360} />
                <Sparks t={t} n={12} x={420} y={220} w={480} h={340} r={28} />
              </g>
            )}
            {t > use + 0.15 && [...Array(3)].map((_, i) => {
              const g: Good = (['mango', 'shoes', 'cloth'] as Good[])[i],
                q = popIn(t, later - 0.1 + i * 0.08);
              return <Thing key={i} id={g} t={t} w={150 * q} x={[330, 960, 1250][i]} y={[400, 330, 440][i]} a={sn(t, 1.6, i * 0.3) * 8} />;
            })}
          </Layer>
          <Pop t={t} a={store - 0.05} b={use} x={960} y={130} s={120} c={GOLD}>
            store it
          </Pop>
          <Pop t={t} a={use + 0.05} x={1370} y={120} s={104} c={GOLD}>
            use it later
          </Pop>
        </Iris>
      )}
    </g>
  );
};
/* 9  Coins, then paper, then only numbers. */
const digit = (i: number, t: number) => String(Math.floor(rnd(i * 3.1 + Math.floor(t * 5 + rnd(i) * 5)) * 10));
const Digits: React.FC<{t: number; a: number; x: number; y: number; n?: number; c: string; seed: number}> = ({t, a, x, y, n = 34, c, seed}) => {
  const q = (t - a) / 0.95;
  if (q < 0 || q > 1) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const an = rnd(i + seed) * Math.PI * 2,
          d = (150 + rnd(i * 5 + seed) * 460) * eo(q);
        return (
          <Txt key={i} x={x + Math.cos(an) * d} y={y + Math.sin(an) * d * 0.75} s={46 + rnd(i * 7 + seed) * 50} c={c} o={1 - q * q}>
            {digit(i + seed, t)}
          </Txt>
        );
      })}
    </g>
  );
};
const S9: React.FC<T> = ({t}) => {
  const paper = wd(9, 'paper') - 0.05,
    today = wd(9, 'Today') - 0.2,
    square = wd(9, 'square') - 0.1,
    dots = wd(9, 'dots') - 0.1,
    beep = wd(9, 'beep'),
    no = wd(9, 'No') - 0.2,
    metal = wd(9, 'metal'),
    paper2 = wd(9, 'paper', 2),
    just = wd(9, 'Just') - 0.1,
    pB = pr(t, today, today + 0.45, ei),
    pC = pr(t, no, no + 0.42, ei);
  /* a sack of coins on the road */
  const lift = pr(t, paper + 0.1, paper + 0.75, back),
    cx = (t - L(9)) * 100 + Math.max(0, t - paper) * 260,
    heave = Math.max(0, Math.sin((t - L(9)) * 7.5)),
    va = knock(fly(t, [[L(9) - 0.4, 820, 640, 1.5], [wd(9, 'heavy'), 900, 580, 1.16], [paper, 960, 560, 1.04], [today, 1080, 500, 1.1]]), t, L(9) + 0.45, 14),
    fx = 1330 + sn(t, 1.9) * 26,
    fy = 1010 - lift * (190 + sn(t, 1.5) * 22),
    tilt = sn(t, 1.9, 0.2) * 5;
  const hl = manAt('cheer', fx, fy, 640, 75, 60),
    hr = manAt('cheer', fx, fy, 640, 880, 110);
  /* the street tonight */
  const vb = knock(fly(t, [[today, 960, 480, 1.3], [square, 1050, 500, 1.12], [dots, 1120, 520, 1.55], [beep - 0.2, 1000, 550, 1.3], [beep + 0.35, 880, 560, 1.03]]), t, beep, 8),
    hand = manAt('offer', 760, G0 + 16, 700, 860, 780),
    inn = pr(t, today, square, eo),
    turn = cl((t - square) / 0.42),
    big = pr(t, dots + 0.35, beep - 0.1),
    CX = mix(960, 1165, inn) + 0,
    CY = mix(-160, 470, inn) + mix(0, 60, big),
    paid = pr(t, beep + 0.05, beep + 0.5, eio),
    leap = Math.sin(cl((t - beep - 0.02) / 0.5) * Math.PI) * 130;
  /* inside the wires */
  const vc = fly(t, [[no, 960, 520, 1.25], [metal, 960, 540, 1.1], [just, 960, 540, 1.0], [LE(9) + 0.6, 960, 530, 1.07]]),
    move = pr(t, just + 0.15, LE(9) + 0.25, (x) => x),
    sent = Math.round(60 * move),
    snap = pr(t, just + 0.1, just + 0.55, back),
    bite = Math.abs(Math.sin((t - just) * 6));
  return (
    <g>
      <Paint />
      {pB < 1 && (
        <g>
          <Way id="road" x={cx} v={va} d={0.7} />
          <Layer v={va}>
            {t < paper + 0.12 && <Rope a={lean(manAt('lead', 1370, 1010, 680, 92, 960), 1370, 1010, 13 + heave * 3)} b={[1000, 640]} sag={-6 + heave * 10} w={10} />}
            <Ox t={t} x={330 + (t > paper ? Math.sin(cl((t - paper) / 0.4) * Math.PI) * 60 : heave * 16)} y={1000} s={0.94} go={0.8} dist={cx} mood={t > paper + 0.2 ? 'happy' : 'cross'} yaw={0.8} lx={0.8} ly={t > paper + 0.2 ? -0.6 : 0.2} nod={t < paper ? 10 + heave * 6 : 0} hy={t < paper ? 60 : -10} />
            <g transform={`translate(${heave * 14} 0)`}>
              <Sack t={t} x={920} y={1000} s={1.16} a={heave * 2.4} full={1 - pr(t, paper - 0.02, paper + 0.35)} />
            </g>
            {t < paper && [0, 1, 2].map((i) => <Poof key={i} t={t} a={L(9) + 0.35 + i * 0.42} x={760} y={1000} r={80} n={6} c="#e6cfa4" seed={i} />)}
            {[...Array(22)].map((_, i) => {
              const q = (t - paper - rnd(i) * 0.12) / 1.5;
              if (q <= 0) return null;
              const x = 920 + (rnd(i * 3) - 0.5) * 1700 * eo(cl(q)) - q * 60,
                y = 640 - 640 * eo(cl(q * 1.6)) * (0.35 + rnd(i * 7) * 0.65) + 240 * q * q,
                k = cl((q - 0.14 - rnd(i * 2) * 0.12) / 0.2);
              return k < 0.5 ? <Coin key={i} x={x} y={y} r={36} turn={k * 0.5} /> : <Note key={i} t={t} ph={rnd(i)} x={x} y={y} w={150} fold={Math.sin((k - 0.5) * Math.PI)} a={sn(t, 1.6, rnd(i)) * 22} bend={1.2} />;
            })}
            {t < paper + 0.1 ? (
              <g>
                <Man t={t} id="lead" x={1370 + heave * 12} y={1010 + stride(cx * 1.4).dy} gh={680} a={13 + heave * 3} look="worry" lx={0.6} shod />
                {[0, 1, 2].map((i) => sweat(t, 1400 + i * 40, 350, 10, i))}
              </g>
            ) : (
              <g transform={`rotate(${tilt} ${fx} ${fy - 640})`}>
                <Note t={t} x={(hl[0] + hr[0]) / 2} y={(hl[1] + hr[1]) / 2 - 56} w={420 * Math.min(1, lift + 0.2)} bend={1.1} />
                <Man t={t} id="cheer" x={fx} y={fy} gh={640} look="happy" shod shadow={false} />
              </g>
            )}
            <Poof t={t} a={paper + 0.02} x={920} y={820} r={190} n={14} c="#fff0c8" />
          </Layer>
          <Pop t={t} a={wd(9, 'heavy') - 0.04} b={paper - 0.05} x={960} y={140} s={150} c="#ffb39c">
            heavy!
          </Pop>
          <Pop t={t} a={paper + 0.05} b={today + 0.4} x={560} y={150} s={120} c={GOLD}>
            paper money
          </Pop>
        </g>
      )}
      {pB > 0 && pC < 1 && (
        <Iris id="i9b" x={1150} y={420} p={pB}>
          <Place id="modern" v={vb} d={0.55} />
          <Motes t={t} n={26} c="#ffd98a" o={0.6} r={4} />
          <Layer v={vb}>
            <Stall t={t} x={1560} y={G0 + 10} w={620} c={['#f0a030', '#fff0d6']} cloth="#e85f49" who={<Trader t={t} who="fruit" x={30} y={-30} gh={700} yaw={-0.6} lx={-0.8} ly={0.2} look={t > beep ? 'happy' : 'calm'} say={t > beep ? 'laugh' : 'smile'} lh={[-300, -900]} rh={[300, t > beep ? -1700 : -900]} rg="open" />} goods={<g>{[-200, -120, -40, 60, 140, 220].map((q, i) => <Thing key={q} id="mango" x={q} y={-282 - (i % 2) * 10} w={96} />)}</g>} />
            <Ox t={t} x={170} y={G0 - 10 - leap} s={0.98} mood={t > beep && t < beep + 0.75 ? 'shock' : 'calm'} yaw={0.8} lx={0.9} ly={-0.2} chew={t < beep ? 1 : 0} ear={t > beep ? 18 : 0} dangle={leap > 10 ? 0.7 : 0} />
            <Man t={t} id="offer" x={760} y={G0 + 16} gh={700} look={t > beep ? 'happy' : 'calm'} lx={0.8} shod />
            {/* the note folds shut and opens as a square */}
            {turn < 0.5 ? (
              <Note t={t} x={CX + sn(t, 1.1) * 40 * (1 - turn)} y={CY} w={430} a={sn(t, 1.3) * 8} fold={Math.cos(turn * Math.PI)} />
            ) : (
              <g>
                <path d={`M${CX} ${CY}V${G0}`} stroke="#2c1a12" strokeWidth={26} opacity={big} />
                <path d={`M${CX} ${CY}V${G0}`} stroke="#c9a26a" strokeWidth={14} opacity={big} />
                <Glow x={CX} y={CY} r={330} c="#8ff0e0" o={0.5} />
                <g transform={`translate(${CX} ${CY}) scale(${Math.sin((turn - 0.5) * Math.PI)} 1)`}>
                  <Code t={t} w={mix(400, 270, big)} show={pr(t, square + 0.2, dots + 0.55, (x) => x)} />
                </g>
              </g>
            )}
            <Phone x={hand[0] + 40} y={hand[1] - 70} w={104} a={14}>
              {t > beep ? (
                <path d="M-46 -4L-12 34L52 -44" stroke="#1f9d74" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <g fill="none" stroke="#2f8f93" strokeWidth={12} strokeLinecap="round">
                  <path d="M-56 -60V-90H-26M56 -60V-90H26M-56 60V90H-26M56 60V90H26" />
                  <path d={`M-56 ${sn(t, 0.8) * 60}H56`} stroke="#e85f49" />
                </g>
              )}
            </Phone>
            {t > dots + 0.4 && t < beep && <path d={`M${hand[0] + 80} ${hand[1] - 90}L${CX - 135} ${CY - 120}V${CY + 120}Z`} fill="#8ff0e0" opacity={0.3 + 0.12 * sn(t, 0.2)} />}
            {[0, 1, 2].map((i) => {
              const q = (t - beep - i * 0.13) / 0.8;
              return q > 0 && q < 1 ? <circle key={i} cx={hand[0] + 40} cy={hand[1] - 70} r={60 + q * 420} fill="none" stroke="#b8fff2" strokeWidth={20 * (1 - q)} opacity={1 - q} /> : null;
            })}
            {t > beep + 0.05 && <Thing id="mango" w={110} x={mix(1360, hand[0] - 60, paid)} y={mix(700, hand[1] - 20, paid) - Math.sin(paid * Math.PI) * 300} a={paid * -360} />}
          </Layer>
          <Pop t={t} a={beep - 0.04} x={hand[0] - 40} y={150} s={170} c={GOLD}>
            beep!
          </Pop>
        </Iris>
      )}
      {pC > 0 && (
        <Iris id="i9c" x={960} y={500} p={pC} c="#8ff0e0">
          <Place id="digital" v={vc} d={0.5} />
          <Layer v={vc}>
            {t < metal + 0.05 && <Coin t={t} x={960} y={480} r={210 * popIn(t, no)} turn={t * 0.7} />}
            {t > metal + 0.2 && t < paper2 + 0.05 && <Note t={t} x={960} y={480} w={560 * popIn(t, metal + 0.2)} a={sn(t, 1.4) * 5} />}
            <Digits t={t} a={metal} x={960} y={480} c={GOLD} seed={3} />
            <Digits t={t} a={paper2} x={960} y={480} c="#a8f0d0" seed={50} />
            {/* what leaves one phone arrives in the other */}
            {t > paper2 && (
              <g>
                {t > just - 0.1 && [...Array(30)].map((_, i) => {
                  const q = ((t * 0.75 + i / 30) % 1 + 1) % 1,
                    lane = (i % 3) - 1;
                  return (
                    <Txt key={i} x={mix(520, 1400, q)} y={450 - Math.sin(q * Math.PI) * 170 + lane * 58 * Math.sin(q * Math.PI)} s={58} c={['#8ff0e0', GOLD, '#ffffff'][i % 3]} o={Math.min(1, Math.sin(q * Math.PI) * 3) * pr(t, just - 0.1, just + 0.2)}>
                      {digit(i, t)}
                    </Txt>
                  );
                })}
                {[[380, 60 - sent, -7], [1540, sent, 7]].map(([x, n, a]) => (
                  <g key={x}>
                    <Glow x={x} y={500} r={380} c="#5fe0d0" o={0.6} />
                    <Phone x={x} y={mix(1500, 500, pr(t, paper2 + 0.1, paper2 + 0.6, back))} w={330} a={a}>
                      <Num2 x={0} y={-10} s={96} c="#17405a" edge="#dff7f2">
                        {n}
                      </Num2>
                      <path d={x < 960 ? 'M-34 86H34M12 64L36 86L12 108' : 'M34 86H-34M-12 64L-36 86L-12 108'} transform={x < 960 ? undefined : 'scale(-1 1)'} stroke={x < 960 ? '#e85f49' : '#1f9d74'} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </Phone>
                  </g>
                ))}
                {/* somebody thinks the numbers are flies */}
                <g transform={`translate(${960 + sn(t, 1.1) * 60} ${mix(1600, 900, snap) - bite * 130}) rotate(${sn(t, 0.8) * 7}) scale(1.6)`}>
                  <OxHead t={t} mood={bite > 0.55 ? 'shock' : 'happy'} yaw={sn(t, 1.1) * 0.5} lx={sn(t, 1.1, 0.1)} ly={-1} ear={14} />
                </g>
              </g>
            )}
          </Layer>
          <Pop t={t} a={wd(9, 'numbers') - 0.05} x={960} y={130} s={130} c={GOLD}>
            just numbers
          </Pop>
        </Iris>
      )}
    </g>
  );
};

/* 10  Paper, trust, and a very relieved ox. */
const CIRCLE = ['granny', 'shoemaker', 'farmer', 'weaver', 'fisher', 'buyer'];
const S10: React.FC<T> = ({t}) => {
  const piece = wd(10, 'piece'),
    paper = wd(10, 'paper'),
    it = wd(10, 'It') - 0.12,
    shoes = wd(10, 'shoes'),
    every = wd(10, 'everyone') - 0.1,
    trust = wd(10, 'trusts'),
    take = wd(10, 'take'),
    the = wd(10, 'The') - 0.18,
    way = wd(10, 'way'),
    rel = wd(10, 'relieved'),
    card = LE(10) + 1.9,
    pB = pr(t, it, it + 0.42, ei),
    pC = pr(t, the, the + 0.42, ei);
  /* tug of paper */
  const va = knock(fly(t, [[L(10) - 0.4, 1000, 470, 1.35], [piece - 0.2, 960, 540, 1.05], [paper + 0.4, 880, 550, 1.18]]), t, paper + 0.32, 10),
    got = t > piece - 0.05,
    free = pr(t, paper + 0.3, paper + 0.65, back),
    tug = got && free <= 0 ? Math.sin((t - piece) * 17) * 26 : 0,
    mx = 470 + tug - free * 60,
    grip = lean(manAt('offer', mx, G0 + 60, 860, 860, 780), mx, G0 + 60, got && free <= 0 ? -7 : 0),
    hx = mix(1780, 1200, pr(t, piece - 0.3, piece, back)) + tug * 0.8 + free * 110,
    fall = pr(t, L(10) - 0.3, piece - 0.05, (x) => x),
    mouth: P = [hx - 130, 690],
    nx = got ? mix((grip[0] + mouth[0]) / 2, grip[0] + 150, free) : mix(700, 1010, fall) + sn(t, 1.1) * 90 * (1 - fall),
    ny = got ? mix((grip[1] + mouth[1]) / 2, grip[1] - 60, free) : mix(-160, 600, fall),
    na = got ? mix((Math.atan2(mouth[1] - grip[1], mouth[0] - grip[0]) * 180) / Math.PI, -8, free) : sn(t, 1.1, 0.25) * 18;
  /* everyone, because everyone */
  const X = (i: number) => 330 + i * 330,
    FY = 930,
    ph = (i: number, d: number) => handAt(CIRCLE[i], X(i), FY, 560, [d * 480, -1120]),
    hd = (take + 0.35 - trust) / 4,
    vb = fly(t, [[it, 500, 640, 1.75], [shoes + 0.2, 500, 620, 1.6], [every, 1155, 560, 1.0], [the + 0.4, 1155, 560, 0.97]]),
    k = cl((t - trust) / hd, 0, 3.999),
    ki = Math.floor(k),
    up = (q: P): P => [q[0], q[1] - 34],
    n = t < trust ? toss(t, wd(10, 'buys') - 0.05, 0.36, up(ph(0, 1)), up(ph(1, -1)), 130) : toss(t, trust + ki * hd, hd, up(ph(ki + 1, 1)), up(ph(ki + 2, -1)), 170),
    sh = toss(t, shoes - 0.1, 0.42, up(ph(1, -1)), [X(0), FY - 12], 230),
    thread = pr(t, every, take + 0.2, (x) => x);
  /* the end of the day */
  const vc = fly(t, [[the, 1150, 560, 1.3], [way, 1130, 580, 1.14], [rel, 1010, 570, 1.24], [LE(10) + 1.2, 960, 560, 1.05]]),
    OX = 1190,
    seen = way + 0.32,
    flick = wd(10, 'very') - 0.12,
    lx = mix(2350, OX + 210, pr(t, wd(10, 'by') - 0.15, seen, eio)),
    off = pr(t, flick + 0.1, flick + 0.75, (x) => x),
    sigh = hump(t, rel - 0.25, rel + 0.95),
    down = pr(t, rel + 0.75, rel + 1.35, eio);
  return (
    <g>
      <Paint />
      {pB < 1 && (
        <g>
          <Place id="market" v={va} d={0.5} />
          <Motes t={t} n={26} c="#ffe9b0" o={0.5} r={3.6} />
          <Layer v={va}>
            <Man t={t} id="offer" x={mx} y={G0 + 60} gh={860} look={free > 0 ? 'happy' : got ? 'shock' : 'calm'} lx={0.7} ly={got ? 0 : -0.7} a={got && free <= 0 ? -7 + tug * 0.1 : 0} shod />
            <Note t={t} x={nx} y={ny} w={got ? mix(Math.hypot(mouth[0] - grip[0], mouth[1] - grip[1]) + 50, 420, free) : 430} a={na} bend={got && free <= 0 ? 0.25 : 1.1} />
            <g transform={`translate(${hx} 480) rotate(${tug * 0.16}) scale(1.75)`}>
              <OxNeck />
              <OxHead t={t} mood={free > 0 ? 'sad' : got ? 'happy' : 'love'} yaw={-0.7} lx={-0.9} ly={got ? 0.4 : -0.5} chew={free > 0 ? 0 : 1} ear={got ? 10 : 0} />
            </g>
            {free > 0 && [...Array(7)].map((_, i) => {
              const q = (t - paper - 0.3) / 0.7;
              return q < 1 ? <path key={i} transform={`translate(${mouth[0] - 40 - q * (60 + rnd(i) * 220)} ${mouth[1] + (rnd(i * 3) - 0.7) * 260 * q + 260 * q * q}) scale(${1 - q * 0.5})`} d="M0 -16C12 0 14 14 0 16C-14 14 -12 0 0 -16Z" fill="#bfe8f4" stroke="#2c6a80" strokeWidth={4} /> : null;
            })}
          </Layer>
          <Pop t={t} a={paper - 0.05} b={it + 0.35} x={700} y={120} s={130} c={GOLD}>
            just paper
          </Pop>
        </g>
      )}
      {pB > 0 && pC < 1 && (
        <Iris id="i10b" x={960} y={560} p={pB}>
          <Place id="market" v={vb} d={0.6} />
          <Motes t={t} n={30} c="#ffe48a" o={0.7} r={4} />
          <Layer v={vb}>
            {thread > 0 && [0, 1].map((w) => (
              <path key={w} d={`M${X(0)} ${FY - 330}` + [1, 2, 3, 4, 5].map((i) => `Q${(X(i) + X(i - 1)) / 2} ${FY - 330 + 110 + sn(t, 2, i * 0.2) * 16} ${X(i)} ${FY - 330}`).join('')} pathLength={1} fill="none" stroke={w ? '#fff3b8' : GOLD} strokeWidth={w ? 7 : 20} strokeDasharray={`${thread} 2`} strokeLinecap="round" opacity={w ? 1 : 0.65} />
            ))}
            {CIRCLE.map((who, i) => {
              const a = every + 0.2 + i * 0.27,
                on = t > a,
                has = t < trust ? (t > wd(10, 'buys') + 0.2 ? 1 : 0) : ki + (t > trust + ki * hd + hd * 0.6 ? 2 : 1);
              return (
                <g key={who}>
                  <Trader t={t} who={who} x={X(i)} y={FY - (t > every ? Math.abs(Math.sin((t - a) * 5)) * 16 * cl(1.4 - (t - a)) * (on ? 1 : 0) : 0)} gh={560} seed={i} yaw={has > i ? 0.45 : -0.45} lx={cl((n[0] - X(i)) / 200, -1, 1)} look={on || (i < 2 && t > shoes) ? 'happy' : 'calm'} say={on || (i < 2 && t > shoes) ? 'laugh' : 'smile'} lh={[-480, -1120]} rh={[480, -1120]} lg="flat" rg="flat" la={186} ra={-6} />
                  {on && <Glow x={X(i)} y={FY - 330} r={70} c="#ffe48a" o={0.9} />}
                  {on && <Heart x={X(i)} y={FY - 330} r={19 + 3 * Math.abs(sn(t, 0.8, i * 0.1))} />}
                  <Bubble t={t} a={a} x={X(i)} y={200} w={236} tx={6} ty={156}>
                    <Note t={t} w={190} ph={i * 0.2} y={0} />
                  </Bubble>
                </g>
              );
            })}
            <Thing id="shoes" w={mix(110, 96, sh[2])} x={sh[0]} y={sh[1]} a={sh[2] * -360} />
            <Glow x={n[0]} y={n[1]} r={120} c="#d8ffc8" o={0.8} />
            <Note t={t} x={n[0]} y={n[1]} w={138} a={n[2] < 1 ? Math.sin(n[2] * Math.PI) * -20 : 0} bend={1} />
          </Layer>
          <Pop t={t} a={trust - 0.05} x={960} y={985} s={170} c={GOLD}>
            trust
          </Pop>
        </Iris>
      )}
      {pC > 0 && (
        <Iris id="i10c" x={1100} y={560} p={pC} c="#ffd9a0">
          <Place id="dusk" v={vc} d={0.6} />
          <Motes t={t} n={34} c="#fff0a8" o={0.9} r={4.4} vy={-30} />
          <Layer v={vc}>
            <Man t={t} id="offer" x={270} y={G0 + 14} gh={680} look="happy" lx={0.9} shod />
            <Ox t={t} x={OX} y={G0} s={1.06} flip lie={down} shoes mood={t < seen ? 'happy' : t < flick ? 'flat' : t < rel - 0.1 ? 'cross' : sigh > 0.2 && t < rel + 0.6 ? 'happy' : 'sleep'} yaw={kf(t, [[seen - 0.2, 0.5], [seen + 0.1, -0.95], [flick + 0.4, -0.95], [rel, 0.3]])} hx={kf(t, [[seen - 0.2, 0], [seen + 0.1, -30], [flick + 0.5, 0]])} hy={-sigh * 34 + down * 118} lx={t > seen - 0.1 && t < rel - 0.2 ? -1 : 0.4} wag={t > flick - 0.1 && t < flick + 0.4 ? 3.4 : 1} sy={1 + (t < rel + 0.2 ? sigh * 0.05 : -sigh * 0.05)} garland under={null} />
            <path d={`M0 ${-560}C-60 -420 40 -300 -10 0`} transform={`translate(${lx + off * 1500} ${G0 - 40 - Math.sin(off * Math.PI) * 420}) rotate(${off * 900})`} stroke="#2c1a12" strokeWidth={24} strokeDasharray="34 26" strokeDashoffset={-t * 60} strokeLinecap="round" fill="none" opacity={t > wd(10, 'by') - 0.2 ? 1 - pr(off, 0.8, 1) : 0} />
            {t > wd(10, 'by') - 0.2 && off < 1 && <path d={`M0 ${-560}C-60 -420 40 -300 -10 0`} transform={`translate(${lx + off * 1500} ${G0 - 40 - Math.sin(off * Math.PI) * 420}) rotate(${off * 900})`} stroke="#fff6e0" strokeWidth={14} strokeDasharray="34 26" strokeDashoffset={-t * 60} strokeLinecap="round" fill="none" />}
            <Poof t={t} a={flick + 0.08} x={OX + 300} y={G0 - 330} r={120} n={8} c="#fff3d8" />
            {/* the longest sigh in the village */}
            {t > rel && [...Array(9)].map((_, i) => {
              const q = (t - rel - i * 0.07) / 1.1;
              return q > 0 && q < 1 ? <circle key={i} cx={OX - 400 - q * 330 - (i % 3) * 26} cy={G0 - 330 + (i % 3) * 44 - q * 60 * ((i % 2) - 0.2)} r={18 + q * 52} fill="#fffaf0" opacity={0.75 * (1 - q)} /> : null;
            })}
            <Trader t={t} who="buyer" x={610} y={G0 + 10} gh={670} yaw={0.6} lx={0.8} ly={0.2} look="happy" say="laugh" rh={[430, -1240 + sn(t, 0.8) * 50]} rg="open" lh={[-230, -900]} lean={-2} />
            {t > rel + 0.3 && [0, 1, 2, 3].map((i) => {
              const q = ((t - rel) * 0.55 + i * 0.25) % 1;
              return <Heart key={i} x={OX - 330 + i * 60 + sn(t, 1.4, i * 0.3) * 20} y={500 - q * 260} r={26} o={Math.sin(q * Math.PI)} />;
            })}
          </Layer>
        </Iris>
      )}
      <Recap t={t} a={card} rows={['Barter needs a double coincidence of wants.', 'Money is a medium of exchange.', 'It measures value, and it can be stored.', 'Shells, salt, coins, notes, then just numbers.', 'It works because everyone trusts it.']} />
      {t > card + 0.6 && (
        <g transform={`translate(1600 ${mix(1400, 880, pr(t, card + 0.7, card + 1.4, back)) + sn(t, 2.6) * 8}) rotate(${-8 + sn(t, 3.2) * 3}) scale(1.15)`}>
          <OxHead t={t} mood={t > card + 5.4 ? 'sleep' : 'happy'} yaw={-0.6} lx={-0.9} ly={-0.5} ear={sn(t, 1.5) * 12} chew={1} />
        </g>
      )}
    </g>
  );
};
export const SCENES: Scene[] = [{C: S0}, {C: S1, k: 'dis'}, {C: S2, from: ['#ffd23a', 700, 600]}, {C: S3, from: ['#e6d7c6', 960, 560]}, {C: S4, from: ['#ffd23a', 1200, 500]}, {C: S5, from: ['#e85f49', 1100, 700]}, {C: S6, k: 'dis'}, {C: S7, k: 'zoom'}, {C: S8, from: ['#ffd23a', 960, 540]}, {C: S9, from: ['#7fd6c4', 960, 700]}, {C: S10, k: 'dis'}];
