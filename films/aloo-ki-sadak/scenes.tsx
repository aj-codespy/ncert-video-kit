// "Can a Road Be Made of Potatoes?" One kitchen counter is the whole world: everything on it has one life from the first second to the last (the functions of t below), and each line only brings its own camera.
import React from 'react';
import {L, LE, back, cl, eio, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Act, Animal, Petals, Puffs, Stage, Thing, Toon, Who, Word, wide} from '@class1';

const INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
  G = 885, // the counter top
  R = 66, // how high the road is
  JOY = 1095;
type P = [number, number];
/** the pea lands on the car and pushes it on a little */
const push = (t: number) => 42 * pr(t, LAZY + 1.25, LAZY + 1.7, back);
/** a journey in points: [time, x, y]; `arc` = how high it flies on the way */
const go = (t: number, k: [number, number, number, number?][]): P => {
  let r: P = [k[0][1], k[0][2]];
  k.slice(1).forEach(([b, x, y, arc = 0], i) => {
    const a = k[i][0];
    if (t >= a) {
      const q = cl((t - a) / (b - a)), e = arc ? q : eio(q);
      r = [mix(k[i][1], x, e), mix(k[i][2], y, e) - 4 * q * (1 - q) * arc];
    }
  });
  return r;
};

// ---- the moments the whole film hangs on
const BRING = wd(1, 'लाए'), BOIL = wd(1, 'उबाले'), BUILD = wd(1, 'बना'), ROAD = wd(1, 'सड़क'),
  TRAIN = wd(2, 'भिंडी'), SWING = wd(2, 'मूली'), MOON = wd(2, 'ऊपर'),
  BOARD = wd(3, 'जॉय'), SULK = wd(4, 'रूठ'), NAME = wd(4, 'हमारा'), ROLL = wd(4, 'लुढ़क'), FALL = wd(4, 'गिरी'), ASK = wd(4, 'बोर्ड'),
  TAIL = wd(5, 'पूँछ'), HANGS = wd(5, 'लटकी'), OO = wd(5, 'ऊ'), NOW = wd(5, 'अब'),
  GONE = wd(6, 'पूँछ'), WRITE = wd(6, 'ख़ुद'), DONE = wd(6, 'मात्रा'), BACK = wd(6, 'आलू'),
  GIVE = wd(7, 'दो'), MATOOR = wd(7, 'मटूर'),
  DHAM = [1, 2, 3].map((n) => wd(8, 'धम', n)), FAMILY = wd(8, 'यह'),
  PAPA = wd(9, 'रेल'), DADI = wd(9, 'झूला'), DADA = wd(9, 'चाँद'), EAT = wd(9, 'पूरी') + 0.1,
  CLEAN = wd(10, 'साफ़'), HOLIDAY = wd(10, 'छुट्टी'), LAZY = LE(10) + 0.6;
const jolt = (t: number, i = 0) => DHAM.reduce((y, d) => { const q = (t - d - i * 0.015) / 0.42; return q > 0 && q < 1 ? y - 4 * q * (1 - q) * 34 : y; }, 0);
const alive = (t: number) => t < FAMILY; // the game is over when the family is there: then food is food, without faces

// ---- the mouths the town ends in
const MOUTH = {papa: [567, 420] as P, dadi: [1204, 428] as P, dada: [1578, 436] as P, joy: [JOY, 745] as P};

// ---- potatoes: basket, pot, road, sulking corner, road, Joy
const N = 9, SPOT = (i: number): P => [360 + i * 115, G], SULKY = (i: number): P => [1350 + (i % 5) * 62 + (i > 4 ? 30 : 0), i > 4 ? G + 8 : G - 22];
const farmerX = (t: number) => go(t, [[L(1) - 0.3, -240, 0], [BRING - 0.1, 330, 0], [BUILD - 0.5, 330, 0], [ROAD, -300, 0]])[0];
const HEAP: P[] = [[-78, -62], [-26, -60], [28, -60], [78, -62], [-52, -96], [0, -98], [52, -96], [-24, -130], [26, -128]];
const potato = (t: number, i: number): {p: P; r: number; s: number} | null => {
  if (t < L(1) - 0.4) return null;
  const a = BRING + 0.15 + (8 - i) * 0.09, b = BUILD - 0.1 + i * 0.12, c = ROLL + (8 - i) * 0.05, e = BACK + i * 0.08, f = EAT + i * 0.16, [sx, sy] = SPOT(i), [hx, hy] = SULKY(i);
  if (t < a) return {p: [farmerX(t) + 232 + HEAP[i][0], 772 + HEAP[i][1] + 30], r: 0, s: 0.72};
  if (t < a + 0.6) return {p: go(t, [[a, farmerX(a) + 232 + HEAP[i][0], 740], [a + 0.6, 1235, 790, 190]]), r: (t - a) * 500, s: 0.72};
  if (t < b) return null;
  if (t < b + 0.5) return {p: go(t, [[b, 1235, 760], [b + 0.5, sx, sy, 200]]), r: (1 - (t - b) / 0.5) * -360, s: mix(0.72, 1, (t - b) / 0.5)};
  if (t < c) return {p: [sx, sy], r: 0, s: 1};
  if (t < e) {
    const half: P = [mix(hx, sx, 0.34), G], m = NOW + 0.9 + i * 0.05;
    const p = go(t, [[c, sx, sy], [c + 1, hx, hy], [m, hx, hy], [m + 1, half[0], half[1]]]);
    return {p, r: ((p[0] - sx) / 60) * 57 * (1 - pr(t, c + 0.9, c + 1.05)), s: 1};
  }
  const half = mix(hx, sx, 0.34);
  if (t < f) return {p: go(t, [[e, half, G], [e + 0.8, sx, sy]]), r: ((half - sx) / 60) * 57 * (1 - eio(cl((t - e) / 0.8))), s: 1};
  if (t < f + 0.36) return {p: go(t, [[f, sx, sy], [f + 0.36, MOUTH.joy[0], MOUTH.joy[1] + 20, 90]]), r: (t - f) * 400, s: 1 - 0.6 * cl((t - f) / 0.36)};
  return null;
};
const Potato: React.FC<{t: number; i: number}> = ({t, i}) => {
  const q = potato(t, i);
  if (!q) return null;
  const turned = (t > ROLL - 0.45 && t < NOW + i * 0.07) , flip = turned ? 1 : 0,
    land = BUILD - 0.1 + i * 0.12 + 0.5, hit = t > land && t < land + 0.5 ? Math.exp(-7 * (t - land)) * Math.cos((t - land) * 20) * 0.2 : 0,
    mood = ([[0, 'happy'], [BOARD + 0.6 + 1, 'think'], [SULK, 'sad'], [NAME - 0.1, 'cross'], [NOW, 'wow'], [GONE + 0.3, 'shock'], [BACK, 'laugh'], [L(7), 'happy'], [DHAM[0], 'shock']] as [number, any][]);
  return (
    <g transform={`translate(${q.p[0]} ${q.p[1] + (q.s === 1 ? jolt(t, i) : 0)}) scale(${q.s * (1 + hit)} ${q.s * (1 - hit + sn(t, 2.4, i * 0.17) * 0.012)})`}>
      <ellipse cx={4} cy={1} rx={60} ry={8} fill="#2b2352" opacity={0.18} />
      <g transform={`rotate(${q.r} 0 -35)`}>
        <path d="M-57 -32C-60 -62 -26 -72 6 -70C38 -70 60 -56 58 -30C56 -4 30 1 0 1C-32 1 -55 -6 -57 -32Z" fill={['#e9c179', '#e3b76c', '#eecb88'][i % 3]} {...K} />
        <path d="M-40 -50Q-22 -62 4 -61" stroke="#fff" strokeWidth={6} fill="none" opacity={0.55} strokeLinecap="round" />
        {[[-44, -24], [46, -40], [40, -14], [-20, -8], [16, -62]].map(([x, y], j) => <ellipse key={j} cx={x} cy={y} rx={3.6} ry={2.4} fill="#a8793a" />)}
        {flip ? <path d="M-14 -36q14 -12 28 0M-8 -20h16" stroke="#a8793a" strokeWidth={4} fill="none" strokeLinecap="round" /> : alive(t) && <Toon t={t} y={-42} w={70} mood={mood} talk={[NAME, ROLL - 0.5]} seed={i * 0.37 + 0.1} />}
      </g>
    </g>
  );
};

// ---- the toy car (its picture looks to the left)
const roadHere = (t: number, x: number) => { const i = Math.round((x - 360) / 115), q = i < 0 || i >= N ? null : potato(t, i); return !!q && Math.abs(q.p[0] - SPOT(i)[0]) < 20 && q.p[1] === G; };
const CARGO = L(2) + 0.2, OUT = BACK + 0.95;
const car = (t: number): {p: P; flip: boolean; a: number} => {
  if (t < L(1) - 0.32) return {p: [905, 838], flip: true, a: -17 + (t > wd(0, 'गाड़ी') && t < wd(0, 'गई') ? sn(t, 0.16) * 3 : 0)};
  if (t < ROLL) return {p: go(t, [[ROAD + 0.1, 215, G], [ROAD + 0.7, 385, G - R, 60], [CARGO, 385, G - R], [CARGO + 1.7, 1215, G - R]]), flip: t < BOARD, a: sn(t, 0.35) * (t > CARGO && t < CARGO + 1.7 ? 1.6 : 0)};
  if (t < OUT) return {p: go(t, [[ROLL + 0.15, 1215, G - R], [FALL - 0.5, 400, G - 30], [FALL, 168, G - 48, 130]]), flip: false, a: t < FALL - 0.5 ? sn(t, 0.2) * 5 : mix(0, -24, cl((t - FALL + 0.5) / 0.5)) + sn(t, 2.6) * 1.5};
  const q = go(t, [[OUT, 168, G - 48], [OUT + 0.5, 375, G - R, 150], [OUT + 0.6, 375, G - R], [L(7) + 1.3, 985, G - R]]);
  const down = EAT + 6 * 0.16 - 0.1;
  return {p: [q[0] + push(t), q[1] + (t > down ? R * pr(t, down, down + 0.18, (x) => x * x) : 0) + jolt(t)], flip: true, a: 0};
};
const Car: React.FC<{t: number; rice?: boolean}> = ({t, rice}) => {
  const q = car(rice ? Math.min(t, L(1) - 0.33) : t), curd = t > FALL && t < wd(8, 'भूखे');
  return (
    <g>
      <Thing t={t} id="toy_car" w={200} x={q.p[0]} y={q.p[1]} flip={q.flip} a={q.a} shade={0.7} still />
      {curd && t > OUT && <path transform={`translate(${q.p[0] + 4} ${q.p[1] - 106})`} d="M-44 6Q-40 -22 0 -24Q42 -22 46 6Q40 24 30 8Q20 2 12 14Q2 30 -8 10Q-18 2 -26 14Q-38 20 -44 6Z" fill="#fffdf4" {...K} strokeWidth={4} />}
    </g>
  );
};

// ---- okra train
const trainX = (t: number) => (t < BOARD - 4.6 ? go(t, [[TRAIN - 0.2, -420, 0], [TRAIN + 1.3, 520, 0]])[0] : go(t, [[L(3) - 0.2, 520, 0], [L(3) + 1.5, 1110, 0], [L(9) - 0.4, 1110, 0], [PAPA, 640, 0]])[0]);
const Okra: React.FC<{engine?: boolean}> = ({engine}) => (
  <g {...K}>
    <path d={engine ? 'M-76 -22C-80 -62 -60 -74 -30 -74C26 -74 62 -58 104 -40C64 -20 20 -16 -40 -16Z' : 'M-62 -18C-68 -66 -56 -72 0 -72C56 -72 66 -62 62 -18Z'} fill="#6fb84e" />
    <path d={engine ? 'M-66 -56Q0 -66 84 -42M-70 -38Q0 -44 90 -38' : 'M-58 -56H58M-60 -38H60'} stroke="#4c9138" strokeWidth={4} fill="none" />
    {engine ? <path d="M-58 -72V-104H-34V-72M-64 -106H-28" fill="#4c9138" /> : <path d="M-34 -72Q-30 -92 -16 -92Q0 -92 2 -72" fill="#8fd06a" />}
  </g>
);
const Train: React.FC<{t: number}> = ({t}) => {
  if (t < TRAIN - 0.3 || t > PAPA + 0.5) return null;
  const x = trainX(t), u = cl((t - PAPA) / 0.5), [px, py] = u ? go(t, [[PAPA, 640, G - 62], [PAPA + 0.5, MOUTH.papa[0], MOUTH.papa[1], 60]]) : [x, G - 62 + jolt(t, 3)];
  return (
    <g transform={`translate(${px} ${py}) rotate(${u * 20}) scale(${1 - u * 0.8})`}>
      {[-1, 0, 1].map((k) => (
        <g key={k} transform={`translate(${k * 140} ${-Math.abs(sn(x, 90, k * 0.3)) * 4})`}>
          {k < 1 && <path d="M58 -30H84" stroke={INK} strokeWidth={8} />}
          <Okra engine={k === 1} />
          {[-34, 34].map((w) => (
            <g key={w} transform={`translate(${w} -14) rotate(${(x / 18) * 57})`}>
              <circle r={18} fill="#dff3b8" {...K} strokeWidth={4} />
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} transform={`rotate(${a})`} cy={-9} r={3.4} fill="#7aa64a" />)}
            </g>
          ))}
        </g>
      ))}
      {!u && [0, 1, 2].map((i) => { const q = (t * 0.9 + i / 3) % 1; return <circle key={i} cx={94 - q * 50} cy={-112 - q * 80} r={9 + 15 * q} fill="#fff" stroke="#cfd8dd" strokeWidth={3} opacity={(1 - q) * 0.95} />; })}
      {alive(t) && <Toon t={t} x={150} y={-52} w={62} mood="happy" seed={0.8} />}
    </g>
  );
};

// ---- radish swing with a bean that has a suitcase
const Radish: React.FC<{a: number; x: number}> = ({a, x}) => (
  <g transform={`translate(${x} 0) rotate(${a})`} {...K}>
    <path d="M-4 -214Q-40 -262 -52 -256Q-46 -226 -4 -212Q-22 -272 0 -284Q22 -272 4 -212Q46 -226 52 -256Q40 -262 4 -214Z" fill="#6fb84e" />
    <path d="M-23 -196Q-26 -214 0 -216Q26 -214 23 -196Q20 -80 0 0Q-20 -80 -23 -196Z" fill="#fffdf6" />
    <path d="M-15 -160h12M-14 -116h10M4 -90h9" stroke="#d9cdb4" strokeWidth={4} />
  </g>
);
const Swing: React.FC<{t: number}> = ({t}) => {
  if (t > DADI + 0.55) return null;
  const u = cl((t - DADI - 0.05) / 0.5), [x, y] = go(t, [[DADI + 0.05, 1455, G - 32], [DADI + 0.55, MOUTH.dadi[0], MOUTH.dadi[1], 60]]), r = sn(t, 1.9) * 15;
  return (
    <Act t={t} x={x} y={y + (u ? 0 : jolt(t, 6))} w={260} h={240} drop={SWING} s={(1 - u * 0.85)} shade={u ? 0 : 0.8}>
      <Radish a={6} x={-112} /><Radish a={-6} x={112} />
      <path d="M-112 -196Q0 -214 112 -196" stroke="#f0a04a" strokeWidth={20} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${r} 0 -202)`}>
        <path d="M-34 -202V-62M34 -202V-62" stroke="#8a6a3c" strokeWidth={6} />
        <ellipse cy={-58} rx={50} ry={11} fill="#ff9a4d" {...K} />
        <path d="M-20 -64C-40 -90 -26 -128 4 -128C34 -126 38 -84 16 -64Z" fill="#a8d95c" {...K} />
        {alive(t) && <Toon t={t} x={4} y={-104} w={48} mood="laugh" seed={0.5} />}
        <g transform="translate(-36 -66)"><rect x={-14} y={-22} width={28} height={22} rx={4} fill="#c9802f" {...K} strokeWidth={4} /><path d="M-6 -22v-7h12v7" fill="none" {...K} strokeWidth={4} /></g>
      </g>
    </Act>
  );
};

// ---- roti moon, hung on the kitchen lamp
const Roti: React.FC<{t: number}> = ({t}) => {
  if (t < MOON || t > DADA + 0.75) return null;
  const [x, y] = go(t, [[MOON, 1365, 800], [wd(2, 'रोटी'), 1365, 392], [DADA - 0.45, 1365, 392], [DADA - 0.05, MOUTH.dada[0] - 96, MOUTH.dada[1] - 2]]), free = t > DADA - 0.45,
    bite = free ? pr(t, DADA, DADA + 0.12) : 0, end = 1 - pr(t, DADA + 0.55, DADA + 0.75);
  return (
    <g>
      {!free && <path d={`M1365 262V${y - 78}`} stroke="#8a6a3c" strokeWidth={5} />}
      <circle cx={x} cy={y} r={128} fill="#fff3b8" opacity={free ? 0 : 0.35 + 0.1 * sn(t, 2.2)} />
      <mask id="bite"><rect x={-200} y={-200} width={400} height={400} fill="#fff" />{bite > 0 && <circle cx={mix(170, 44, bite)} cy={-10} r={78} fill="#000" />}</mask>
      <g transform={`translate(${x} ${y}) rotate(${free ? 0 : sn(t, 3.3) * 5}) scale(${end})`} mask="url(#bite)">
        <circle r={82} fill="#f3d79b" {...K} />
        <path d="M-60 -30Q-44 -62 -8 -68" stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
        {[[-46, 26, 12], [40, 38, 10], [50, -32, 13], [-16, 58, 9], [-58, -14, 7], [10, -60, 8]].map(([a, b, r], i) => <ellipse key={i} cx={a} cy={b} rx={r} ry={r * 0.7} fill="#b9793a" opacity={0.75} />)}
        {alive(t) && <Toon t={t} y={-14} w={96} mood="happy" seed={0.9} />}
      </g>
    </g>
  );
};

// ---- the headman: one pea with a turban, a moustache and a sash
const pea = (t: number): P => {
  const top = G - R + 4;
  if (t < ROLL) return go(t, [[L(3) - 0.25, 960, top], [L(3) + 0.5, 655, top], [BOARD - 0.1, 655, top], [BOARD + 0.6, 945, top]]);
  if (t < L(7)) return go(t, [[ROLL + 0.25, 945, top], [ROLL + 0.7, 945, G + 2, 70], [BACK + 1, 945, G + 2], [BACK + 1.45, 945, top, 90]]);
  const down = EAT + 8 * 0.16;
  if (t < LAZY) return go(t, [[L(7) - 0.3, 945, top], [L(7) + 0.5, 1235, top], [down, 1235, top], [down + 0.25, 1235, G]]);
  return go(t, [[LAZY, 1235, G], [LAZY + 0.5, 1130, G, 90], [LAZY + 0.65, 1130, G], [LAZY + 1.3, 982, G - 112, 150]]);
};
const Pea: React.FC<{t: number}> = ({t}) => {
  if (t < L(3) - 0.3) return null;
  const [x, y] = pea(t), tail = t > GIVE + 0.9 && t < DHAM[0], proud = pr(t, wd(3, 'बड़ी'), wd(3, 'शान'), back) * (1 - pr(t, BOARD - 0.4, BOARD)), lie = pr(t, LAZY + 1.3, LAZY + 1.7), wag = sn(t, 0.42) * 9;
  const mood = [[0, 'proud'], [SULK, 'worry'], [ROLL, 'shock'], [ASK, 'think'], [OO, 'wow'], [GONE, 'worry'], [BACK, 'happy'], [L(7), 'sly'], [GIVE + 0.5, 'wow'], [MATOOR, 'proud'], [DHAM[0], 'shock'], [EAT, 'worry'], [CLEAN, 'calm'], [LAZY + 1.3, 'sleepy'], [LAZY + 2.6, 'proud']] as [number, any][];
  return (
    <Act t={t} x={x + push(t)} y={y + (t < LAZY ? jolt(t, 2) : 0)} w={90} h={130} a={-16 * lie + (tail ? wag * 0.5 : 0)} s={1 + proud * 0.22} shade={lie ? 0 : 0.8} hop={[wd(3, 'मटर'), wd(7, 'मुझे') - 0.1, MATOOR, wd(10, 'मटर')]} high={26}>
      {tail && <path transform={`rotate(${wag * 2} -38 -30)`} d="M-36 -26Q-84 -14 -86 -52Q-84 -84 -58 -76" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />}
      {tail && <path transform={`rotate(${wag * 2} -38 -30)`} d="M-36 -26Q-84 -14 -86 -52Q-84 -84 -58 -76" fill="none" stroke="#ff8a1f" strokeWidth={13} strokeLinecap="round" />}
      <circle cy={-45} r={45} fill="#7cc447" {...K} />
      <path d="M-30 -66Q-22 -80 -6 -82" stroke="#fff" strokeWidth={7} fill="none" opacity={0.7} strokeLinecap="round" />
      <path d="M-43 -32Q-8 -14 30 -12L22 -5Q-20 -4 -40 -20Z" fill="#ef4f5f" {...K} strokeWidth={4} />
      <circle cx={24} cy={-9} r={9} fill="#ffd23a" {...K} strokeWidth={3} />
      <Toon t={t} x={3} y={-57} w={66} mood={mood} talk={[[wd(7, 'मुझे'), GIVE + 0.3], [wd(10, 'आज'), LE(10)]]} seed={0.6} look={t > DADA + 0.4 && t < CLEAN ? 'up' : undefined} />
      <path d="M3 -38Q-8 -47 -19 -36Q-26 -30 -33 -40Q-26 -22 -12 -27Q-2 -30 3 -34Q8 -30 18 -27Q32 -22 39 -40Q32 -30 25 -36Q14 -47 3 -38Z" fill={INK} />
      <g transform={`translate(0 ${-4 - proud * 6})`} {...K} strokeWidth={4}>
        <path d="M34 -98Q66 -86 58 -56Q50 -60 44 -52Q44 -78 26 -88Z" fill="#ff9a4d" />
        <path d="M-52 -76Q-58 -122 -4 -130Q54 -126 52 -78Q0 -96 -52 -76Z" fill="#ff9a4d" />
        <path d="M-50 -86Q-6 -124 46 -112M-44 -106Q-4 -128 30 -126" fill="none" stroke="#ef4f5f" strokeWidth={6} />
        <path d="M2 -128Q-12 -160 6 -170Q20 -156 8 -128Z" fill="#ffd23a" />
      </g>
    </Act>
  );
};

// ---- the board: 'आल' until the sign comes
const BX = 640, BY = 732, S = 94, TXT = 'आल की सड़क', FULL = 'आलू की सड़क',
  base = BY - 0.46 * S;
/** where the stem of ल ends: the sign hangs there */
const stem = () => BX - (wide(FULL) * S) / 2 + wide('आलू') * S - 0.17 * S;
const Board: React.FC<{t: number}> = ({t}) => {
  if (t < BOARD) return null;
  const word = (text: any, more: any = {}) => <Word t={t} text={text} x={BX} y={BY} size={S} c="#4a2717" {...more} />,
    sx = stem(), left = BX - (wide(TXT) * S) / 2 - 10,
    pen = go(t, [[wd(3, 'लिखा') - 0.3, left, 0], [wd(3, 'आल') + 0.35, left + wide('आल') * S + 14, 0], [wd(3, 'की') + 0.1, left + wide('आल की') * S + 14, 0], [LE(3), left + wide(TXT) * S + 24, 0]])[0],
    dot = WRITE + 0.1, q = pr(t, dot, DONE + 0.2), tail = pr(t, TAIL - 0.1, HANGS) * (1 - pr(t, GONE, GONE + 0.45)), sway = sn(t, 1.3) * 5 * (1 - pr(t, HANGS, OO)),
    tailD = `M${sx + 46} 540C${sx + 52} 590 ${sx + 6} 610 ${sx} ${base - 20}V${base + 2}`;
  return (
    <g>
      <Animal t={t} id="cat_sit" x={stem() + 110} y={550} s={1.15} peek={[L(5) - 1.1, wd(6, 'गई') + 0.1]} shade={0} />
      <Act t={t} x={BX} y={820} w={600} h={280} drop={BOARD + 0.35} shade={0}>
        <path d="M-232 -70V0M232 -70V0" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M-232 -70V-2M232 -70V-2" stroke="#d99b4e" strokeWidth={20} strokeLinecap="round" />
        <rect x={-310} y={-282} width={620} height={220} rx={22} fill="#d99b4e" {...K} />
        <rect x={-292} y={-264} width={584} height={184} rx={12} fill="#fff6dc" stroke={INK} strokeWidth={3} />
      </Act>
      {tail > 0.01 && (
        <g transform={`rotate(${sway} ${sx + 46} 540)`} fill="none" strokeLinecap="round">
          <path d={tailD} stroke={INK} strokeWidth={31} pathLength={1} strokeDasharray={`${tail} 2`} />
          <path d={tailD} stroke="#f39a3e" strokeWidth={21} pathLength={1} strokeDasharray={`${tail} 2`} />
        </g>
      )}
      {t > BOARD + 0.35 && t < ASK && (
        <g><clipPath id="pen"><rect x={0} y={480} width={pen} height={400} /></clipPath><g clipPath="url(#pen)">{word(TXT, {jump: [[wd(4, 'आल'), 0], [wd(4, 'आल') + 0.1, 1]]})}</g></g>
      )}
      {t >= ASK && t < GONE && word(FULL, {gap: true, arrive: [[OO + 0.1, 'ू']], start: [BX - (wide(FULL) * S) / 2 + wide('आ') * S + 34, base - 90], hotC: '#ff8a1f', hot: 'ू', jump: [[wd(5, 'आलू'), 0], [wd(5, 'आलू') + 0.1, 1]]})}
      {t >= GONE && t < DONE + 0.3 && word(TXT)}
      {t >= dot && t < DONE + 0.3 && <g><clipPath id="oo"><rect x={sx - 75} y={base + 3} width={140 * q} height={90} /></clipPath><g clipPath="url(#oo)">{word(FULL, {hot: 'ू', hotC: '#ff8a1f'})}</g></g>}
      {t >= DONE + 0.3 && word([[0, FULL], [HOLIDAY, 'आज छुट्टी है!']], {hot: [[0, 'ू'], [L(7), -1]], hotC: '#ff8a1f', jump: [[DONE + 0.4, 1]]})}
      {t > BOARD + 0.9 && t < LE(3) + 0.3 && <Thing t={t} id="pencil" w={34} x={pen + 6} y={base + sn(t, 0.26) * 24} a={24} shade={0} still />}
      {t > dot - 0.3 && t < DONE + 0.5 && <Thing t={t} id="pencil" w={34} c="#ff8a1f" x={sx - 50 + 90 * q} y={base + 26 + Math.sin(q * Math.PI * 2) * 12} a={24} shade={0} still />}
    </g>
  );
};

const Bowl: React.FC<{t: number; front?: boolean}> = ({t, front}) => (
  <g transform={`translate(168 ${jolt(t, 5)})`} {...K}>
    {!front ? <g><ellipse cy={G - 92} rx={124} ry={26} fill="#3f86b5" /><ellipse cy={G - 84} rx={110} ry={19} fill="#fffdf4" strokeWidth={3} /></g> : <g>
      <path d={`M-124 ${G - 92}Q-110 ${G} -50 ${G + 4}H50Q110 ${G} 124 ${G - 92}Q0 ${G - 38} -124 ${G - 92}Z`} fill="#5fb0dc" />
      <path d={`M-96 ${G - 62}Q-84 ${G - 24} -60 ${G - 14}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} />
      {[...Array(14)].map((_, i) => { const q = (t - FALL) / 0.8, a = -Math.PI * (0.1 + 0.8 * rnd(i * 3.1)), v = 190 + rnd(i * 5) * 170; return q > 0 && q < 1 ? <circle key={i} cx={Math.cos(a) * v * q} cy={G - 90 + Math.sin(a) * v * q * 1.5 + 420 * q * q} r={(15 - 8 * rnd(i)) * (1.1 - q)} fill="#fffdf4" strokeWidth={3} /> : null; })}</g>}
  </g>
);
const Plates: React.FC<{t: number}> = ({t}) => (
  <g>{[[430, 1], [670, 2], [1480, 3]].map(([x, k]) => <g key={x}><Thing t={t} id="plate" x={x} y={G + 10} w={200} still />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x - 44 + i * 22} cy={G - 15 + rnd(i * k) * 8} r={3.5} fill="#c98a3a" />)}</g>)}</g>
);
/** a ball of coriander that rolls through the empty town, as in an old western */
const Weed: React.FC<{t: number}> = ({t}) => {
  const q = (t - wd(10, 'बस')) / 3.4, x = mix(1950, 250, q);
  return q < 0 || q > 1 ? null : (
    <g transform={`translate(${x} ${G - 44 - Math.abs(sn(t, 1.3)) * 34}) rotate(${-t * 260})`} fill="none" stroke="#6a9a3c" strokeWidth={5} strokeLinecap="round">
      {[0, 30, 60, 90, 120, 150].map((a) => <ellipse key={a} transform={`rotate(${a})`} rx={31} ry={13} />)}
      {[10, 80, 150, 220, 290].map((a) => <path key={a} transform={`rotate(${a})`} d="M28 0q12 -12 18 0q-6 12 -18 0" fill="#8fc656" strokeWidth={3} />)}
    </g>
  );
};
const Rice: React.FC<{t: number; front?: boolean}> = ({t, front}) => (
  <g transform="translate(900 0)">
    {!front && <g {...K}><ellipse cy={G - 8} rx={290} ry={30} fill="#dfe9f0" /><path d={`M-220 ${G - 14}Q-150 ${G - 130} -20 ${G - 190}Q120 ${G - 150} 226 ${G - 14}Z`} fill="#fdf7e6" /></g>}
    {front && <path d={`M-236 ${G - 12}Q-176 ${G - 84} -100 ${G - 74}Q-40 ${G - 62} 10 ${G - 88}Q90 ${G - 108} 150 ${G - 66}Q210 ${G - 50} 240 ${G - 12}Q0 ${G + 14} -236 ${G - 12}Z`} fill="#fffdf4" {...K} />}
    {[...Array(front ? 46 : 26)].map((_, i) => <path key={i} transform={`translate(${-190 + rnd(i * 2.3 + (front ? 9 : 1)) * 380} ${front ? G - 50 + rnd(i * 5.1) * 44 : G - 130 + rnd(i * 4) * 50 + 20}) rotate(${i * 67})`} d="M-9 0Q0 -5 9 0Q0 5 -9 0Z" fill="#fff" stroke="#d9c9a0" strokeWidth={2.5} />)}
    {front && t > wd(0, 'गाड़ी') && t < wd(0, 'गई') + 0.6 && [...Array(18)].map((_, i) => { const q = (t * 1.5 + rnd(i)) % 1; return <path key={i} transform={`translate(${-80 - q * (120 + 200 * rnd(i * 3))} ${G - 90 - Math.sin(q * 3.14) * (90 + 110 * rnd(i * 7))}) rotate(${q * 500 + i * 40})`} d="M-10 0Q0 -6 10 0Q0 6 -10 0Z" fill="#fff" stroke="#c9b88a" strokeWidth={3} />; })}
  </g>
);

const Cap = (t: number, a: number, b: number, x: number, y: number, text: string, hot: string) => <Word key={text} t={t} text={text} tile="card" size={62} x={x} y={y} show={[a, b]} hot={hot} />;
const EARS = <g {...K}><circle cx={-46} cy={-2} r={25} fill="#8a5a34" /><circle cx={46} cy={-2} r={25} fill="#8a5a34" /><circle cx={-46} cy={-2} r={12} fill="#e8b48a" /><circle cx={46} cy={-2} r={12} fill="#e8b48a" /><path d="M-58 24Q0 -30 58 24" fill="none" stroke="#8a5a34" strokeWidth={13} /></g>;
const STRAW = <g {...K}><ellipse cy={6} rx={92} ry={20} fill="#eec274" /><path d="M-50 4Q-50 -54 0 -56Q50 -54 50 4Q0 16 -50 4Z" fill="#f4d08a" /><path d="M-50 -6Q0 8 50 -6" stroke="#d2603a" strokeWidth={11} fill="none" /></g>;

const People: React.FC<{t: number; era: number}> = ({t, era}) => {
  const C = era === 0, lids = wd(0, 'रसोई'), light = t > FAMILY ? pr(t, FAMILY - 0.05, FAMILY + 0.15) : 0;
  const bites: [number, number][] = [[PAPA + 0.5, PAPA + 1.3]];
  return (
    <g>
      {C && <Who t={t} name="joy" walk={[[lids, 1190], [lids + 1, 640]]} pose={[[0, 'stand'], [wd(0, 'नहीं'), 'think']]} mood={[[0, 'happy'], [wd(0, 'फँस'), 'shock'], [lids, 'think'], [wd(0, 'नहीं'), 'sad']]} look={[[0, [905, 800]], [lids, 'left'], [wd(0, 'सड़क'), [420, 820]], [wd(0, 'नहीं'), 'me']]} />}
      {era === 1 && (
        <g>
          <Who t={t} name="gardener" x={farmerX(t)} flip={t > BUILD - 0.5} hat={STRAW} hold={<g><Thing t={t} id="basket" x={10} y={54} w={250} shade={0} still /></g>} />
          <Who t={t} name="mummy" pose={[[0, 'bend'], [BOIL + 0.5, 'point'], [BUILD, 'stand']]} walk={[[BRING - 0.2, 2050], [wd(1, 'मम्मी'), 1480]]} flip mood={[[0, 'happy'], [BUILD, 'proud']]} look={[[0, [1235, 760]], [BUILD, [JOY, 620]]]} />
        </g>
      )}
      {t > L(8) + 1.4 && era === 2 && (
        <g opacity={mix(0.42, 1, light)} style={{filter: light < 1 ? `brightness(${light})` : undefined}}>
          <Who t={t} name="mummy" walk={[[wd(8, 'जैसे') - 0.7, -420], [wd(8, 'भालू') + 0.3, 250]]} mood={[[0, 'happy'], [PAPA + 0.5, 'laugh']]} look="right" />
          <Who t={t} name="papa" walk={[[wd(8, 'जैसे') - 0.9, -200], [wd(8, 'भालू'), 560]]} pose={[[0, 'stand'], [FAMILY + 0.1, 'cheer'], [FAMILY + 1.5, 'stand']]} hat={EARS} mood={[[0, 'laugh'], [L(9), 'sly'], [PAPA, 'wow'], [PAPA + 0.5, 'happy']]} talk={bites} look={[[0, 'me'], [L(9), 'down'], [PAPA + 0.4, 'me']]} />
          <Who t={t} name="dadi" walk={[[wd(8, 'जैसे') - 0.8, 2150], [wd(8, 'भालू') + 0.2, 1200]]} flip={[[0, true], [FAMILY - 0.2, false]]} pose={[[0, 'stand'], [FAMILY + 0.3, 'laugh'], [L(9), 'stand'], [DADI + 1.5, 'laugh']]} mood={[[0, 'happy'], [DADI, 'wow'], [DADI + 0.55, 'happy']]} talk={[DADI + 0.55, DADI + 1.4]} look={[[0, 'me'], [DADI - 0.6, 'down'], [DADI + 0.5, 'me']]} />
          <Who t={t} name="dada" walk={[[wd(8, 'जैसे') - 0.6, 2400], [wd(8, 'भालू') + 0.3, 1560]]} flip={[[0, true], [FAMILY - 0.2, false]]} mood={[[0, 'happy'], [DADA - 0.4, 'sly'], [DADA, 'wow'], [DADA + 0.5, 'proud']]} talk={[DADA + 0.1, DADA + 1.5]} look={[[0, 'me'], [DADA - 1, [1365, 400]], [DADA + 0.6, 'me']]} />
        </g>
      )}
      {(era === 1 || era === 2) && (
        <Who t={t} name="joy" x={JOY} h={760}
          pose={[[0, 'stand'], [ROAD, 'cheer'], [LE(1) + 0.5, 'stand'], [wd(2, 'चमका'), 'cheer'], [LE(2), 'stand'], [ROLL + 0.3, 'think'], [OO, 'cheer'], [L(6), 'stand'], [BACK, 'cheer'], [L(7), 'stand']]}
          mood={[[0, 'wow'], [BUILD, 'happy'], [ROAD, 'laugh'], [L(3), 'calm'], [BOARD, 'proud'], [SULK, 'worry'], [ROLL, 'shock'], [ASK, 'think'], [OO, 'laugh'], [GONE, 'worry'], [WRITE, 'sly'], [BACK, 'laugh'], [L(7), 'happy'], [MATOOR, 'laugh'], [DHAM[0], 'shock'], [FAMILY + 0.3, 'happy'], [PAPA, 'wow'], [DADA + 0.3, 'sly'], [EAT - 0.1, 'happy'], [EAT + 1.75, 'laugh']]}
          look={[[0, 'left'], [BOIL, 'right'], [BUILD, 'down'], [TRAIN, 'left'], [SWING, 'right'], [MOON, [1365, 400]], [L(3), [655, 780]], [BOARD, 'left'], [SULK, 'down'], [ROLL, 'right'], [FALL - 0.8, 'left'], [ASK, [640, 660]], [NOW, 'right'], [L(6), 'left'], [BACK, 'down'], [L(7), [1235, 760]], [DHAM[0], 'up'], [PAPA - 0.6, 'left'], [DADI - 0.5, 'right'], [EAT, 'down'], [EAT + 1.75, 'me']]}
          talk={[EAT + 0.3, EAT + 1.8]} shake={DHAM} />
      )}
    </g>
  );
};

/** the whole world at the moment t; a line only adds its camera */
const Town: React.FC<{t: number; era?: number; shots: [number, number, number, number][]; children?: React.ReactNode}> = ({t, era = 2, shots, children}) => {
  const C = era === 0, sit = [...Array(N)].map((_, i) => i).sort((a, b) => (potato(t, a)?.p[1] ?? 0) - (potato(t, b)?.p[1] ?? 0)), cooking = era === 1, inBowl = t > FALL - 0.2 && t < OUT + 0.2;
  return (
    <Stage t={t} place="kitchen" shots={shots} knocks={[BOARD + 0.35, FALL, ...DHAM]} behind={<People t={t} era={era} />}>
      {C && <g><Thing t={t} id="pot" x={420} y={G - 20} w={210} hop={wd(0, 'सड़क')} high={50} /><Rice t={t} /><Car t={t} rice /><Rice t={t} front /></g>}
      {!C && (
        <g>
          <Animal t={t} id="cat_walk" walk={[[wd(6, 'गई') + 0.1, 800, 806], [WRITE + 0.6, 2150, 806]]} o={t > wd(6, 'गई') && t < WRITE + 0.6 ? 1 : 0} />
          <Board t={t} />
          <Roti t={t} />
          {t > SWING - 0.5 && <Swing t={t} />}
          <Train t={t} />
          {t > LAZY && <Animal t={t} id="cat_walk" walk={[[LAZY + 0.9, -200, G - 26], [LAZY + 2.9, 1044, G - 26]]} s={1.1} />}
          {era === 3 && <Plates t={t} />}
          {t > CLEAN && t < LE(10) && <Weed t={t} />}
          {!cooking && <Bowl t={t} />}
          {inBowl && <Car t={t} />}
          {!cooking && <Bowl t={t} front />}
          {t > wd(1, 'मम्मी') - 1.2 || cooking ? sit.map((i) => <Potato key={i} t={t} i={i} />) : null}
          {cooking && (
            <g>
              <Thing t={t} id="pot" x={1235} y={G - 20} w={230} shake={BOIL + 0.2} show={L(1) - 0.3} />
              {[0, 1, 2, 3].map((i) => { const q = (t * 0.8 + i / 4) % 1; return t > BOIL - 0.1 && t < ROAD && <circle key={i} cx={1200 + i * 24 + sn(t, 1.4, i * 0.3) * 12} cy={720 - q * 170} r={16 + 26 * q} fill="#fff" opacity={(1 - q) * 0.75} />; })}
            </g>
          )}
          {!inBowl && <Car t={t} />}
          <Pea t={t} />
        </g>
      )}
      {children}
    </Stage>
  );
};

const S0: React.FC<{t: number}> = ({t}) => <Town t={t} era={0} shots={[[0, 930, 740, 1.75], [1.6, 940, 720, 1.6], [wd(0, 'गई'), 960, 730, 1.7], [wd(0, 'रसोई') + 0.2, 880, 680, 1.25], [wd(0, 'सड़क') + 0.3, 660, 690, 1.35], [L(1), 600, 690, 1.45]]}>
  <Puffs t={t} at={[wd(0, 'नहीं'), L(1) - 0.9]} x={760} y={560} text="?" />
</Town>;
const S1: React.FC<{t: number}> = ({t}) => <Town t={t} era={1} shots={[[L(1) - 0.3, 560, 640, 1.3], [BRING, 680, 640, 1.35], [BOIL - 0.2, 1180, 660, 1.45], [BUILD - 0.2, 1080, 690, 1.3], [ROAD + 0.2, 800, 700, 1.3], [L(2), 740, 720, 1.4]]}>
  {Cap(t, wd(1, 'आलू', 2), L(2) + 9, 640, 720, 'आलू की सड़क', 'की')}
</Town>;
const S2: React.FC<{t: number}> = ({t}) => <Town t={t} shots={[[L(2) - 0.3, 740, 720, 1.4], [TRAIN, 560, 690, 1.5], [SWING - 0.3, 660, 690, 1.45], [SWING + 0.3, 1340, 680, 1.5], [MOON, 1350, 640, 1.5], [wd(2, 'रोटी'), 1290, 480, 1.45], [L(3), 1230, 540, 1.3]]}>
  {Cap(t, TRAIN, SWING - 0.1, 520, 650, 'भिंडी की रेल', 'की')}
  {Cap(t, SWING + 0.15, MOON + 0.1, 1455, 545, 'मूली का झूला', 'का')}
  {Cap(t, wd(2, 'रोटी'), L(3) + 9, 1075, 400, 'रोटी का चाँद', 'का')}
</Town>;
const S3: React.FC<{t: number}> = ({t}) => <Town t={t} shots={[[L(3) - 0.3, 700, 720, 1.5], [wd(3, 'मटर'), 660, 740, 1.9], [wd(3, 'दाना'), 658, 760, 2.5], [wd(3, 'शान'), 662, 745, 2.2], [BOARD + 0.3, 800, 680, 1.35], [wd(3, 'आल'), 700, 660, 1.6], [L(4), 680, 690, 1.65]]} />;
const S4: React.FC<{t: number}> = ({t}) => <Town t={t} shots={[[L(4) - 0.3, 680, 720, 1.6], [NAME, 800, 760, 1.7], [ROLL, 900, 740, 1.3], [FALL - 0.8, 760, 740, 1.25], [FALL, 430, 740, 1.5], [wd(4, 'बताओ'), 420, 740, 1.55], [ASK + 0.3, 640, 650, 1.85], [L(5), 620, 655, 2]]}>
  <Puffs t={t} at={[LE(4) + 0.1, L(5) - 0.9]} x={980} y={525} text="?" />
</Town>;
const S5: React.FC<{t: number}> = ({t}) => <Town t={t} shots={[[L(5) - 0.3, 620, 655, 2], [wd(5, 'बिल्ली') + 0.2, 640, 590, 1.75], [HANGS, 610, 620, 1.95], [OO + 0.9, 600, 650, 2.1], [NOW + 0.3, 1050, 700, 1.3], [L(6), 980, 700, 1.25]]}>
  <Petals t={t} a={OO + 0.1} x={stem()} y={650} n={22} />
</Town>;
const S6: React.FC<{t: number}> = ({t}) => <Town t={t} shots={[[L(6) - 0.3, 940, 690, 1.25], [GONE + 0.6, 960, 690, 1.3], [WRITE - 0.3, 660, 650, 1.7], [DONE + 0.2, 610, 655, 2.05], [BACK + 0.3, 800, 690, 1.25], [LE(6), 720, 710, 1.3], [L(7), 800, 710, 1.3]]} />;
const S7: React.FC<{t: number}> = ({t}) => <Town t={t} shots={[[L(7) - 0.3, 1100, 700, 1.45], [wd(7, 'मुझे'), 1210, 690, 1.75], [GIVE, 1240, 650, 1.75], [MATOOR, 1240, 660, 1.95], [L(8), 1240, 670, 1.9]]}>
  <Word t={t} text="मटूर" tile="card" size={110} x={1328} y={640} show={wd(7, 'बोले')} arrive={[[GIVE + 0.95, 'ू']]} gap start={[1328, 300]} hot="ू" hotC="#ff8a1f" jump={[[MATOOR, 1]]} />
</Town>;
const S8: React.FC<{t: number}> = ({t}) => <Town t={t} shots={[[L(8) - 0.3, 1060, 700, 1.3], [DHAM[1], 960, 660, 1.15], [wd(8, 'जैसे'), 940, 600, 1.06], [FAMILY, 920, 560, 1.06], [L(9), 760, 540, 1.25]]} />;
const S9: React.FC<{t: number}> = ({t}) => <Town t={t} shots={[[L(9) - 0.3, 720, 600, 1.35], [PAPA + 0.3, 590, 540, 1.6], [DADI - 0.8, 620, 530, 1.6], [DADI - 0.1, 1330, 580, 1.5], [DADI + 0.5, 1330, 500, 1.6], [DADA, 1440, 480, 1.65], [EAT - 0.2, 1400, 520, 1.5], [EAT + 0.4, 850, 700, 1.3], [LE(9), 1020, 700, 1.7], [L(10), 1040, 700, 1.75]]} />;
const S10: React.FC<{t: number}> = ({t}) => <Town t={t} era={3} shots={[[L(10) - 0.3, 900, 620, 1.1], [CLEAN, 760, 680, 1.3], [wd(10, 'मटर'), 1180, 790, 1.8], [wd(10, 'बोले'), 1230, 790, 2.2], [wd(10, 'आज') + 0.3, 1160, 770, 1.9], [HOLIDAY - 0.1, 860, 680, 1.35], [LAZY + 0.5, 880, 690, 1.4], [LAZY + 2, 930, 720, 1.75], [81, 930, 715, 1.9]]}>
  <Petals t={t} a={HOLIDAY} x={640} y={640} n={26} kind="paper" />
  <Puffs t={t} at={[LAZY + 1.7, 79.6]} x={940} y={650} text="note" size={40} />
</Town>;

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffc23d', 640, 640]},
  {C: S2, from: ['#4fb4ea', 740, 640]},
  ...[S3, S4, S5, S6, S7, S8, S9].map((C) => ({C, k: 'cut' as const})),
  {C: S10, from: ['#68c466', 1040, 640]},
];
