// The race: one long hill in its own world. X runs along it, 0 is the height of the hilltop, `lane` = how far towards us something stands.
import React from 'react';
import {L, LE, cl, fly, kf, mix, pr, rnd, sn, wd, type Scene, type View} from '@kit';
import {Animal, Change, Ground, Petals, Puffs, Stage, Thing, Toon, Who, cutAt, now} from '@class1';

const H = 560, // a grown-up
  GATE = 640,
  BUMP = 3560,
  BX = 4100, // where the box ends up
  INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
  line = (x: number) => x; // steady speed

// ---- the shape of the hill
const ss = (x: number, a: number, b: number) => pr(x, a, b, (q) => q * q * (3 - 2 * q));
const TABLE: number[] = [0];
for (let i = 1; i <= 620; i++) {
  const x = i * 10;
  TABLE.push(TABLE[i - 1] + 10 * (0.03 * ss(x, 600, 800) + 0.33 * ss(x, 950, 1300)) * (1 - ss(x, 2950, 3250)));
}
const plain = (x: number) => {
  const q = cl(x / 10, 0, 619.9), i = Math.floor(q);
  return mix(TABLE[i], TABLE[i + 1], q - i);
};
const gy = (x: number) => plain(x) - 62 * Math.exp(-(((x - BUMP) / 75) ** 2)); // with the small bump at the bottom
const ang = (x: number) => (Math.atan2(gy(x + 20) - gy(x - 20), 40) * 180) / Math.PI;
const B = gy(5000);

const Flower: React.FC<{i: number; x: number; y: number; t: number}> = ({i, x, y, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3, rnd(i)) * 6}) scale(${0.8 + rnd(i * 3) * 0.5})`}>
    <path d="M0 0V-34" stroke="#4f8f3c" strokeWidth={5} strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`translate(0 -38) rotate(${a})`} cy={-9} rx={7} ry={9} fill={['#fff', '#ffb3cd', '#ffd75e', '#c9a8f5'][i % 4]} />)}
    <circle cy={-38} r={6} fill="#ffb52e" />
  </g>
);

/** the painting far away, the hill in front of it, and everything that stands on it */
const Hill: React.FC<{t: number; v: View; place?: any; trail?: number; children?: React.ReactNode}> = ({t, v, place = 'hills', trail, children}) => {
  const half = 960 / v.z + 160, x0 = Math.floor((v.cx - half) / 40) * 40, n = Math.ceil((half * 2) / 40) + 2;
  const edge = [...Array(n)].map((_, i) => `${x0 + i * 40} ${gy(x0 + i * 40).toFixed(1)}`).join('L');
  const band = (top: (x: number) => number) => `M${x0} ${top(x0) + 1700}L${[...Array(n)].map((_, i) => `${x0 + i * 40} ${top(x0 + i * 40).toFixed(1)}`).join('L')}L${x0 + (n - 1) * 40} ${top(x0 + (n - 1) * 40) + 1700}Z`;
  const grass = [...Array(Math.ceil((half * 2) / 46) + 1)].map((_, k) => Math.floor((v.cx - half) / 46) + k);
  return (
    <g>
      <Stage t={t} place={place} shots={[[0, 900 + cl((v.cx - 400) * 0.03, -90, 130), 560 + cl(v.cy * 0.05, -40, 50), 1.2]]} />
      <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
        {grass.map((i) => <path key={i} d={`M${i * 46 - 9} ${gy(i * 46) + 8}q3 -18 ${-4 + sn(t, 3, rnd(i)) * 4} ${-20 - rnd(i) * 16}q10 10 10 28q2 -16 12 -22q-2 14 -4 26Z`} fill="#8cc44e" />)}
        <path d={band(gy)} fill="#a5d65c" />
        <path transform="translate(0 26)" d={`M${edge}`} fill="none" stroke="#c3e57e" strokeWidth={20} opacity={0.8} />
        <path transform="translate(0 42)" d={band(gy)} fill="#bfe07c" />
        <path transform="translate(0 172)" d={band(plain)} fill="#8fca50" />
        <path transform="translate(0 290)" d={band(plain)} fill="#7fbd49" />
        <path transform="translate(0 430)" d={band(plain)} fill="#70ae43" />
        {grass.map((i) => {
          const x = i * 46 + rnd(i * 5) * 40, d = 190 + rnd(i * 7) * 330, y = plain(x) + d;
          return rnd(i * 11) > 0.5 ? <Flower key={i} i={Math.abs(i)} x={x} y={y} t={t} /> : <path key={i} d={`M${x - 12} ${y}q2 -18 -6 -28q12 8 13 26q1 -20 9 -30q0 16 -4 32Z`} fill="#62a13c" opacity={0.75} />;
        })}
        {trail !== undefined && trail > 210 && <path d={`M${[...Array(60)].map((_, i) => mix(210, trail, i / 59)).map((x) => `${x} ${gy(x) + lane(x) - 6}`).join('L')}`} fill="none" stroke="#9cc85c" strokeWidth={22} opacity={0.9} />}
        {children}
      </g>
    </g>
  );
};
/** the box starts in front of the others and ends on the track */
const lane = (x: number) => mix(112, 66, ss(x, 1500, 3400));

// ---- the racers
type F = {t: number; x: number; y: number; roll?: number; a?: number; mood?: any; talk?: any; look?: any; s?: number; shade?: number};
const P: React.FC<{x: number; y: number; w: number; shade?: number; children: React.ReactNode}> = ({x, y, w, shade = 1, children}) => (
  <g>
    {shade > 0 && <Ground x={x} y={y} w={w} />}
    <g transform={`translate(${x} ${y})`}>{children}</g>
  </g>
);
const Ball: React.FC<F> = ({t, x, y, roll = 0, mood = 'happy', talk, look, shade = 1}) => (
  <P x={x} y={y} w={104} shade={shade}>
    <g transform={`translate(0 -55) rotate(${roll})`}>
      <Thing t={t} id="ball" x={0} y={55} w={112} shade={0} still />
      <circle r={40} fill="#fff" opacity={0.55} />
      <Toon t={t} x={0} y={-8} w={84} mood={mood} talk={talk} look={look} seed={0.2} />
    </g>
  </P>
);
const Orange: React.FC<F> = ({t, x, y, roll = 0, mood = 'happy', look, shade = 1}) => (
  <P x={x} y={y} w={70} shade={shade}>
    <g transform={`translate(0 -38) rotate(${roll})`}>
      <circle r={37} fill="#ff9c33" {...K} />
      {[[-22, 12], [-8, 26], [12, 24], [25, 8], [-26, -8], [20, -20]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={2.4} fill="#d8721a" />)}
      <path d="M2 -36Q16 -60 36 -50Q24 -32 2 -36Z" fill="#5fb04b" {...K} strokeWidth={4} />
      <Toon t={t} x={0} y={-6} w={58} mood={mood} look={look} seed={0.5} />
    </g>
    <path d="M-24 -56q6 -10 16 -12" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />
  </P>
);
const Car: React.FC<F> = ({t, x, y, roll = 0, a = 0, mood = 'happy', look, shade = 1}) => (
  <P x={x} y={y} w={150} shade={shade}>
    <g transform={`rotate(${a})`}>
      <g transform="scale(-1 1)"><Thing t={t} id="toy_car" x={0} y={0} w={160} shade={0} still /></g>
      {[-39, 42].map((c) => (
        <g key={c} transform={`translate(${c} -17) rotate(${roll})`}>
          <circle r={18} fill="#33456b" stroke={INK} strokeWidth={4} />
          <circle r={10} fill="#ffd23a" />
          <path d="M-10 0H10M0 -10V10" stroke={INK} strokeWidth={3.5} />
        </g>
      ))}
      <Toon t={t} x={2} y={-64} w={88} mood={mood} look={look} seed={0.8} />
    </g>
  </P>
);
/** a long tin: down = 0 it stands on its flat end, down = 1 it lies on its round side (the axis then points away from us) */
const Tin: React.FC<F & {down?: number; bow?: number}> = ({t, x, y, roll = 0, down = 0, bow = 0, mood = 'happy', look, shade = 1}) => {
  const r = 43, l = mix(178, 132, down), near = mix(-0.24, 0.9, down), a = down * 57 + bow;
  const top = near < 0, ry = Math.abs(near) * r, rad = (roll * Math.PI) / 180;
  const end = (yy: number, face: boolean) => (
    <g transform={`translate(0 ${yy})`}>
      <ellipse rx={r} ry={ry} fill={face ? '#ffe08a' : '#2f8f84'} {...K} />
      {face && ry > 6 && <g transform={`scale(1 ${ry / r})`}><circle r={r * 0.74} fill="#fff3c9" stroke="#e9a93a" strokeWidth={4} />{!top && <g transform={`rotate(${roll - a})`}><path d={`M0 ${-r}V${-r * 0.66}M0 ${r}V${r * 0.66}M${-r} 0H${-r * 0.66}M${r} 0H${r * 0.66}`} stroke="#d9572f" strokeWidth={7} /><Toon t={t} x={0} y={-6} w={58} mood={mood} look={look} seed={0.9} /></g>}</g>}
    </g>
  );
  return (
    <P x={x} y={y} w={mix(92, 130, down)} shade={shade}>
      <g transform={`translate(0 ${-r * down}) rotate(${a})`}>
        {top ? end(0, false) : end(-l, false)}
        <path d={`M${-r} 0V${-l}H${r}V0Z`} fill="#38b2a4" {...K} />
        {[0, 1, 2, 3, 4].map((i) => {
          const q = rad + (i * Math.PI * 2) / 5;
          return Math.cos(q) > 0.1 ? <path key={i} d={`M${Math.sin(q) * r * 0.95} -6V${-l + 6}`} stroke="#ffe08a" strokeWidth={7 * Math.cos(q)} opacity={down} /> : null;
        })}
        {top && <g><path d={`M${-r} -22Q0 ${-22 + ry * 2} ${r} -22V-44Q0 ${-44 + ry * 2} ${-r} -44Z`} fill="#ffe08a" stroke={INK} strokeWidth={3} /><path d={`M${-r + 9} -60V${-l + 18}`} stroke="#fff" opacity={0.5} strokeWidth={7} strokeLinecap="round" /></g>}
        {top ? end(-l, true) : end(0, true)}
        {top && <Toon t={t} x={0} y={-116} w={74} mood={mood} look={look} seed={0.9} />}
      </g>
    </P>
  );
};
const Snail: React.FC<{t: number; lean?: number; proud?: boolean; look?: number}> = ({t, lean = 0, proud, look = 1}) => (
  <g transform={`scale(1.15) skewX(${-lean})`} {...K} strokeWidth={4}>
    <path d="M-36 0Q-30 -14 0 -13Q20 -12 22 -34Q34 -42 40 -28Q42 -2 24 0Z" fill="#f6cf9a" />
    {[24, 35].map((x, i) => <g key={x} transform={`translate(${x} -36) rotate(${sn(t, 1.9, i * 0.3) * 7 + i * 10})`}><path d="M0 2V-20" /><circle cy={-24} r={7} fill="#fff" />{proud ? <path d="M-5 -24q5 -5 10 0" fill="none" strokeWidth={3} /> : <circle cx={look * 2.5} cy={-24} r={3} fill={INK} stroke="none" />}</g>)}
    <circle cx={-8} cy={-30} r={25} fill="#ff8fa9" />
    <path d="M-8 -30q7 -5 9 3q0 10 -12 9q-13 -3 -11 -17q4 -14 20 -11" fill="none" strokeWidth={4} />
    <path d="M30 -18q5 3 8 -1" fill="none" strokeWidth={3} />
  </g>
);
const Medal: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} {...K} strokeWidth={4}>
    <path d="M-20 -52L-4 -14H10L-4 -52ZM20 -52L4 -14H-10L4 -52Z" fill="#ef4f5f" />
    <circle r={25} fill="#ffd23a" />
    <circle r={17} fill="#ffe98f" strokeWidth={2.5} />
    <path d="M0 -12L4 -4L12 -3L6 3L8 11L0 7L-8 11L-6 3L-12 -3L-4 -4Z" fill="#ffb52e" strokeWidth={2} />
  </g>
);
const BW = 250, BH = 190;
/** open: 0 to 1. inside = what peeps out of it. lit = how brightly its flat sides shine */
const Box: React.FC<F & {open?: number; squash?: number; lean?: number; lit?: [number, number]; blush?: number; inside?: React.ReactNode; medal?: React.ReactNode; snail?: React.ReactNode}> = ({t, x, y, a, open = 0, squash = 0, lean = 0, mood = 'calm', talk, look, lit = [0, 0], blush = 0, inside, medal, snail}) => {
  const w = BW / 2, q = ((180 - open * 106) * Math.PI) / 180;
  const sx = mix(-70, w + 4 + Math.cos(q) * 222, open), sy = mix(-BH - 46, -BH - 26 - Math.sin(q) * 222 - 12, open);
  return (
    <P x={x} y={y} w={BW * 0.96}>
      <g transform={`rotate(${a ?? ang(x)}) scale(${1 + squash * 0.5} ${1 - squash})`}>
        <path d={`M${-w} ${-BH}L${-w + 22} ${-BH - 34}H${w - 22}L${w} ${-BH}Z`} fill="#1f4f86" {...K} />
        <g transform={`translate(${w - 8} ${-BH - 20}) rotate(${open * 106})`}>
          <rect x={-BW - 4} y={-20} width={BW + 12} height={34} rx={7} fill="#6bbcf2" {...K} />
          <path d={`M${-BW + 40} -20v34M-44 -20v34`} stroke="#ffd23a" strokeWidth={24} />
        </g>
        {inside}
        <rect x={-w} y={-BH} width={BW} height={BH} rx={7} fill="#4aa3e6" {...K} />
        <path d={`M${-w + 46} ${-BH + 3}V-3M${w - 46} ${-BH + 3}V-3`} stroke="#ffd23a" strokeWidth={24} />
        <path d={`M${-w + 14} ${-BH + 16}V-20`} stroke="#fff" opacity={0.45} strokeWidth={8} strokeLinecap="round" />
        {blush > 0 && [-1, 1].map((d) => <ellipse key={d} cx={d * 54} cy={-78} rx={17} ry={10} fill="#ff6b7d" opacity={0.75 * blush} />)}
        <Toon t={t} x={0} y={-112} w={128} mood={mood} talk={talk} look={look} seed={0.66} />
        {lit[0] > 0 && <path d={`M${-w - 2} 2H${w + 2}`} stroke="#fff7b0" strokeWidth={15} strokeLinecap="round" opacity={lit[0]} />}
        {lit[1] > 0 && <path d={`M${-w - 2} 2V${-BH}M${w + 2} 2V${-BH}`} stroke="#fff7b0" strokeWidth={15} strokeLinecap="round" opacity={lit[1]} />}
        {medal}
        <g transform={`translate(${sx} ${sy + (1 - open) * 8})`}>{snail ?? <Snail t={t} lean={lean} />}</g>
      </g>
    </P>
  );
};
/** the start: white pebbles across the track, and the gate that Kabir puts there */
const Pebbles = () => <g>{[...Array(7)].map((_, i) => <ellipse key={i} cx={GATE + 14 - i * 5} cy={gy(GATE) + 40 + i * 21} rx={13 + rnd(i) * 4} ry={9} fill="#fff" stroke="#b9b4a4" strokeWidth={3} />)}</g>;
const Gate: React.FC<{t: number; down: number; up?: number}> = ({t, down, up = 1e9}) => {
  const k = (1 - pr(t, down - 0.25, down, (q) => q * q)) + pr(t, up, up + 0.35);
  return k >= 1 ? null : (
    <g transform={`translate(${GATE + 12} ${gy(GATE) + 84}) translate(0 ${-500 * (t < down ? k : 0)}) scale(1 ${1 - pr(t, up, up + 0.35)})`} {...K}>
      <path d="M-9 0V-86H9V0Z" fill="#fff" />
      <path d="M-9 -66L9 -84V-62L-9 -44ZM-9 -22L9 -40V-18L-9 0Z" fill="#ef4f5f" strokeWidth={3} />
      <circle cy={-92} r={11} fill="#ffd23a" />
    </g>
  );
};
const Bunting: React.FC<{t: number}> = ({t}) => (
  <g {...K} strokeWidth={4}>
    {[330, 1010].map((x) => <path key={x} d={`M${x} ${gy(x) + 26}V-470`} stroke="#c9802f" strokeWidth={12} />)}
    <path d="M330 -462Q670 -350 1010 -462" fill="none" strokeWidth={5} />
    {[...Array(9)].map((_, i) => {
      const q = (i + 0.5) / 9, x = mix(330, 1010, q), y = -462 + 224 * q * (1 - q);
      return <path key={i} transform={`translate(${x} ${y}) rotate(${sn(t, 1.8, i * 0.13) * 11})`} d="M-26 0H26L0 52Z" fill={['#ef4f5f', '#ffd23a', '#4fb4ea', '#68c466'][i % 4]} />;
    })}
  </g>
);
const Flag: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${sn(t, 0.7) * 12})`} {...K} strokeWidth={4}>
    <path d="M0 20V-120" strokeWidth={8} />
    <path d="M2 -120H84V-66H2Z" fill="#fff" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={3 + (i % 3) * 27 } y={-119 + Math.floor(i / 3) * 27} width={27} height={26} fill={i % 2 ? '#fff' : '#2b2b3a'} stroke="none" />)}
  </g>
);
const Ring: React.FC<{t: number; a: number; x: number; y: number; r: number}> = ({t, a, x, y, r}) => {
  const k = pr(t, a, a + 0.5) * (1 - pr(t, a + 1.1, a + 1.4));
  return k > 0 ? <circle cx={x} cy={y} r={r} fill="none" stroke="#fff7b0" strokeWidth={11} strokeDasharray={`${2 * Math.PI * r * pr(t, a, a + 0.5)} 9999`} strokeLinecap="round" transform={`rotate(-90 ${x} ${y})`} opacity={cl(k * 2)} /> : null;
};
const Streaks: React.FC<{t: number; x: number; y: number; n?: number; a?: number; o?: number}> = ({t, x, y, n = 4, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8 * o}>
    {[...Array(n)].map((_, i) => { const q = (t * 2.4 + rnd(i)) % 1; return <path key={i} d={`M${-q * 90} ${-i * 26}h${-50 - 50 * rnd(i * 3)}`} opacity={1 - q} />; })}
  </g>
);
const deg = (d: number, r: number) => ((d / r) * 180) / Math.PI; // what rolls turns as far as it travels

// ---- the box and the puppy through the whole film
const push = wd(3, 'push'), stop3 = wd(3, 'stopped'), go5 = L(5) + 0.35, [s1, s2, s3] = [1, 2, 3].map((n) => wd(5, 'slide', n)), sat = wd(5, 'sat'), yawn = wd(5, 'mouth');
const boxX = (t: number) => kf(t, [[push, 210], [stop3, 900], [go5, 900], [wd(5, 'down'), 1330], [s1, 2050], [s1 + 0.16, 2290], [s2, 2480], [s2 + 0.16, 2740], [s3, 2900], [s3 + 0.2, 3240], [sat - 0.1, BX]], line);
const openBox = (t: number) => pr(t, yawn, yawn + 0.5);
const Puppy: React.FC<{t: number; x: number; id: any; y?: number; a?: number; flip?: any; hop?: any; shake?: any; walk?: any; high?: number; s?: number}> = ({x, y, s = 0.9, ...p}) => <Animal {...p} h={H} s={s} x={x} y={y ?? gy(x) + 124} />;
/** the puppy with its nose against something at x: it runs on the spot where the thing is */
const Pusher: React.FC<{t: number; x: number; on: boolean; y?: number}> = ({t, x, on, y}) => (
  <g transform={`translate(${x} ${(y ?? gy(x) + 124) - (on ? Math.abs(sn(t, 0.34)) * 13 : 0)}) rotate(${ang(x) + (on ? sn(t, 0.34) * 4 : 0)})`}><Animal t={t} h={H} s={0.9} id={on ? 'dog_run' : 'dog_tilt'} x={0} y={0} shade={on ? 0.7 : 0.9} /></g>
);

const view = (t: number, stops: [number, number, number, number][]) => ({...fly(t, stops, 0.7), r: 0});

const S0: React.FC<{t: number}> = ({t}) => {
  const put = wd(0, 'line') - 0.1, away = wd(0, 'rolled'), back = wd(0, 'back'), again = wd(0, 'rolled', 2), X = GATE - 20;
  const roll1 = 74 * (t - away) ** 2 * 3.2, home = back + 0.1, grab = away + 0.95, far = X + 74 * 0.95 ** 2 * 3.2;
  const kx = kf(t, [[0, 250], [put - 0.9, 530], [away + 0.15, 530], [grab, far - 40], [grab + 0.15, far - 40], [back - 0.15, 530]], line);
  const onHand = t < grab ? pr(t, put - 1, put - 0.8) : pr(t, back - 0.2, back - 0.1);
  const inHand = t < put || (t > grab && t < home);
  const d = t - put, down = t < grab ? pr(t, put - 0.35, put) : pr(t, home - 0.3, home);
  const bx = inHand ? mix(kx + (t > grab + 0.15 && t < back - 0.1 ? -66 : mix(72, 112, onHand)), X, down) : t < away ? X : t < grab ? X + roll1 : X + (t > again ? 150 * (t - again) ** 2 + 120 * (t - again) : 0);
  const by = inHand ? mix(mix(-120, -222, onHand), gy(X) + 66, down) : gy(bx) + 66;
  return (
    <Hill t={t} v={view(t, [[0, 420, -150, 1.6], [put, 560, -130, 1.85], [away, 620, -130, 1.7], [grab, 700, -140, 1.55], [home, 600, -140, 1.75], [again, 660, -130, 1.6], [L(1), 740, -130, 1.5]])}>
      <Pebbles />
      <Who t={t} name="kabir" h={H} y={10} walk={[[0, 250, 10], [put - 0.9, 530, 10], [away + 0.15, 530, 10], [grab, far - 40, gy(far) + 8], [grab + 0.15, far - 40, gy(far) + 8], [back - 0.15, 530, 10]]} flip={[[0, false], [grab + 0.1, true], [back - 0.1, false]]}
        pose={[[0, 'stand'], [put - 0.9, 'point'], [away, 'stand'], [back - 0.15, 'point'], [again + 0.1, 'think']]} mood={[[0, 'happy'], [put, 'proud'], [away - 0.1, 'wow'], [grab, 'laugh'], [home, 'sly'], [again, 'shock'], [again + 0.55, 'think']]} look={[[0, 'right'], [again + 0.75, 'me']]} />
      <Ball t={t} x={bx} y={by} roll={inHand ? 0 : deg(bx - X, 55)} shade={inHand ? 0 : 1} mood={[[0, 'happy'], [put, 'proud'], [away - 0.15, 'sly'], [grab, 'happy'], [home, 'calm'], [again - 0.1, 'laugh']]} look="right" />
      {t > away + 0.25 && t < grab && <Streaks t={t} x={bx - 70} y={by - 20} n={3} />}
      {t > again + 0.3 && <Streaks t={t} x={bx - 70} y={by - 20} n={3} />}
      {d > 0 && t < away && <Puffs t={t} at={[put, away]} x={X + 30} y={-110} text="note" size={44} />}
    </Hill>
  );
};

const at = {ball: 570, orange: 470, car: 346, tin: 232}; // the places behind the gate
const S1: React.FC<{t: number}> = ({t}) => {
  const day = wd(1, 'day'), or = wd(1, 'orange'), round = wd(1, 'round'), rolled = wd(1, 'rolled'), car = wd(1, 'car'), r2 = wd(1, 'round', 2), wheels = wd(1, 'wheels');
  const ox = kf(t, [[rolled - 0.1, 250], [rolled + 0.65, at.orange]]), cx = kf(t, [[car - 0.35, -420], [car + 0.5, at.car]]), bump = Math.max(0, 1 - Math.abs(t - day - 0.15) / 0.15);
  const hop = Math.max(0, Math.sin(cl((t - or) / 0.4) * Math.PI)) * 46;
  return (
    <Hill t={t} v={view(t, [[L(1) - 1, 640, -210, 1.25], [day + 0.3, 620, -190, 1.35], [or, 420, -130, 1.75], [rolled, 430, -130, 1.75], [rolled + 0.7, 480, -130, 1.7], [wheels, 440, -100, 1.9], [L(2), 420, -95, 2]])}>
      <Bunting t={t} />
      <Pebbles />
      <Who t={t} name="kabir" h={H} x={760} y={gy(760) + 12} flip pose={[[0, 'cheer'], [or, 'stand']]} mood={[[0, 'laugh'], [or, 'proud'], [rolled, 'wow']]} look={[[0, 'me'], [or, 'left']]} />
      <Car t={t} x={cx} y={66} roll={deg(cx - at.car, 18)} mood={[[0, 'proud'], [r2, 'laugh']]} look="right" />
      <Orange t={t} x={ox} y={66 - hop} roll={deg(ox - at.orange, 37) + (t < rolled ? 24 * sn(t - or, 1.1) * cl(t - or) * (1 - pr(t, round, round + 0.3)) : 0)} mood={[[0, 'happy'], [or, 'proud'], [rolled, 'laugh']]} />
      <Ball t={t} x={at.ball - bump * 12} y={66} roll={-bump * 14 + sn(t, 2.4) * 2} mood={[[0, 'laugh'], [day, 'cross'], [or, 'calm']]} look={[[0, 'right'], [or, 'left']]} />
      <Gate t={t} down={day} />
      <Ring t={t} a={round - 0.15} x={250} y={28} r={50} />
      {[-39, 42].map((c, i) => <Ring key={c} t={t} a={r2 + i * 0.16} x={at.car + c} y={49} r={27} />)}
      <Petals t={t} a={day} x={670} y={-300} kind="paper" n={34} />
    </Hill>
  );
};

/** ball, orange and car behind the gate */
const Row: React.FC<{t: number; mood: any; look?: any; talk?: any}> = ({t, mood, look, talk}) => (
  <g>
    <Pebbles />
    <Car t={t} x={at.car} y={66} mood={mood} look={look} />
    <Orange t={t} x={at.orange} y={66} roll={sn(t, 2.1) * 5} mood={mood} look={look} />
    <Ball t={t} x={at.ball} y={66} roll={sn(t, 2.4) * 4} mood={mood} look={look} talk={talk} />
    <Gate t={t} down={0} />
  </g>
);
const KA: React.FC<{t: number; mood: any; pose?: any; look?: any; flip?: any}> = ({t, mood, pose = 'stand', look = 'left', flip = true}) => <Who t={t} name="kabir" h={H} x={1090} y={gy(1090) - 4} flip={flip} pose={pose} mood={mood} look={look} />;

const S2: React.FC<{t: number}> = ({t}) => {
  const box = wd(2, 'box'), flat = wd(2, 'flat'), sides = wd(2, 'sides'), just = wd(2, 'Just'), am = wd(2, 'I'), end = wd(2, 'rolling'), said = wd(2, 'said', 2);
  const try1 = pr(t, am, am + 0.3) * (1 - pr(t, said + 0.5, said + 0.8)), glow = (a: number) => pr(t, a - 0.1, a + 0.2) * (1 - pr(t, sides + 0.7, sides + 1));
  return (
    <Hill t={t} v={view(t, [[L(2) - 1, 560, -120, 1.9], [box, 250, -90, 2], [just - 0.3, 240, -90, 2], [just + 0.3, 400, -90, 1.7], [am, 300, -90, 1.9], [said + 0.4, 215, -130, 2.3], [L(3), 215, -150, 2.35]])}>
      <Row t={t} mood={[[0, 'happy'], [end, 'think']]} look={[[0, 'right'], [box, 'left']]} talk={[just, just + 0.9]} />
      <Box t={t} x={210 + sn(t, 0.07) * 3 * try1} y={lane(0)} squash={0.05 * try1 + 0.03 * sn(t, 0.3) * try1} lit={[glow(flat), glow(sides)]} mood={[[0, 'calm'], [flat, 'proud'], [just - 0.3, 'think'], [am, 'cross'], [said, 'proud']]} look={[[0, 'right'], [am, 'up']]} talk={[am, end + 0.4]} snail={<Snail t={t} look={t > said + 0.3 ? 0 : 1} />} />
      {try1 > 0 && [-1, 1].map((d) => <path key={d} d={`M${210 + d * 160} -100l${d * 30} -16M${210 + d * 166} -56l${d * 32} 0M${210 + d * 160} -14l${d * 30} 14`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={try1 * (0.5 + 0.5 * sn(t, 0.3))} />)}
    </Hill>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const slide = wd(3, 'slide'), scr = wd(3, 'scratch'), box2 = wd(3, 'box', 2), too = wd(3, 'too');
  const x = boxX(t), nose = x - 200, on = t > push && t < stop3, scratching = t > stop3 + 0.45 && t < too - 0.1;
  return (
    <Hill t={t} trail={x} v={view(t, [[L(3) - 1, 160, -110, 1.7], [push, 180, -100, 1.8], [slide, 480, -100, 1.6], [stop3, 800, -100, 1.7], [scr, 740, -70, 2], [box2, 850, -110, 1.9], [L(4), 860, -120, 2]])}>
      <Row t={t} mood={[[0, 'calm'], [push, 'wow'], [slide, 'laugh'], [stop3, 'think']]} look={[[0, 'left'], [slide, 'right']]} />
      <KA t={t} mood={[[0, 'think'], [push, 'wow'], [slide, 'laugh'], [stop3, 'calm']]} pose={[[0, 'stand'], [slide, 'cheer'], [stop3, 'stand']]} />
      {on && <Streaks t={t} x={x - 140} y={60} n={3} />}
      <Box t={t} x={x} y={gy(x) + lane(x)} lean={(on ? 16 * pr(t, push, push + 0.2) : 0) - 22 * Math.max(0, 1 - (t - stop3) / 0.4) * (t > stop3 ? 1 : 0)} mood={[[0, 'sad'], [push, 'shock'], [slide - 0.2, 'laugh'], [stop3, 'wow'], [box2 - 0.3, 'think']]} look={[[0, 'left'], [slide, 'right'], [stop3, 'left'], [too, 'me']]} squash={-0.04 * Math.max(0, 1 - Math.abs(t - push - 0.1) / 0.15)} />
      {t < push ? <Puppy t={t} x={-200} id="dog_sit" walk={[[L(3) - 0.3, -520, 124], [push, 10, 124]]} /> : on ? <Pusher t={t} x={nose} on y={gy(nose) + 124} /> : (
        <g transform={`rotate(${scratching ? sn(t, 0.16) * 3.4 - 6 : 0} ${nose} ${gy(nose) + 124})`}><Puppy t={t} x={nose} id={[[0, 'dog_tilt'], [stop3 + 0.35, 'dog_sit']]} /></g>
      )}
      {scratching && [0, 1, 2].map((i) => <path key={i} d={`M${nose - 62 - i * 15} ${-64 + i * 5}q${-9 - sn(t, 0.16, i * 0.2) * 7} -16 2 -30`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    </Hill>
  );
};

const S4: React.FC<{t: number}> = ({t}) => {
  const long = wd(4, 'long'), up = wd(4, 'Standing'), slide = wd(4, 'slide'), lying = wd(4, 'Lying'), rollW = wd(4, 'roll'), what = wd(4, 'What'), s0 = wd(4, 'it') + 0.05, s9 = slide + 0.6;
  const down = pr(t, lying, lying + 0.45) * (1 - pr(t, what - 0.1, what + 0.25));
  const x = kf(t, [[L(4) - 0.3, -480], [L(4) + 0.5, -270], [s0, -270], [s9, -50]], line) + (t > rollW - 0.35 ? kf(t, [[rollW - 0.35, 0], [what - 0.45, 215], [what - 0.1, 195]]) : 0);
  const hop = t < L(4) + 0.5 ? Math.abs(sn(t, 0.5)) * 26 : 0, bow = 24 * Math.sin(cl((t - what - 0.35) / 0.7) * Math.PI), px = x - 128, pushing = t > s0 && t < s9;
  return (
    <Hill t={t} v={view(t, [[L(4) - 1, 60, -120, 1.5], [long, -110, -100, 1.75], [s0, -60, -100, 1.75], [lying, 80, -90, 1.75], [rollW + 0.2, 220, -90, 1.7], [what + 0.4, 270, -110, 1.8], [L(5), 290, -120, 1.8]])}>
      <Row t={t} mood={[[0, 'calm'], [long, 'wow'], [lying, 'think'], [rollW, 'wow'], [what + 0.3, 'cross']]} look={[[0, 'left'], [what, 'me']]} />
      <Puppy t={t} x={-400} id={[[0, 'dog_sit'], [s9, 'dog_sit']]} y={124} {...(pushing ? {walk: [[0, 9000], [1, 9000]]} : t < s0 ? {walk: [[up - 0.5, -760], [s0, -398]]} : {x: -178})} />
      {pushing && <g><path d={`M-280 126H${x}`} stroke="#9cc85c" strokeWidth={16} /><Pusher t={t} x={px} on y={126} /></g>}
      <Tin t={t} x={x} y={130 - hop} down={down} roll={deg(x + 50, 43)} bow={bow} mood={[[0, 'happy'], [long, 'proud'], [s0, 'laugh'], [lying, 'sly'], [rollW, 'laugh'], [what, 'proud']]} look={[[0, 'right'], [lying, 'me']]} />
      {t > what + 0.3 && <Puffs t={t} at={[what + 0.3, L(5)]} x={x + 60} y={-130} text="note" size={50} />}
    </Hill>
  );
};

const S5: React.FC<{t: number}> = ({t}) => {
  const x = boxX(t), there = wd(5, 'There'), on = t > go5 && t < sat - 0.1, a = ang(x), nose = x - 198, jolt = [s1, s2, s3].reduce((q, s) => q + Math.max(0, 1 - Math.abs(t - s - 0.12) / 0.14), 0);
  const f = fly(t, [[L(5) - 1, 0, -130, 1.75], [go5 + 0.4, 60, -130, 1.45], [s3, 120, -140, 1.3], [there + 0.4, 60, -150, 1.45], [yawn, 50, -150, 1.5], [L(6), 60, -160, 1.55]], 0.6);
  const out = sat + 0.1;
  return (
    <Hill t={t} trail={x} place={[[0, 'hills'], [s1 - 0.3, 'farm_field']]} v={{z: f.z, cx: x + f.cx, cy: gy(x + 120) + f.cy, r: 0}}>
      {on && t > go5 + 0.5 && <Streaks t={t} x={x - 190} y={gy(x - 190) + 50} n={6} a={a} />}
      <Box t={t} x={x} y={gy(x) + lane(x)} open={openBox(t)} lean={on ? 24 + jolt * 10 : t < go5 ? 0 : -24 * Math.max(0, 1 - (t - sat) / 0.5)} squash={-0.05 * jolt} mood={[[0, 'think'], [go5, 'wow'], [s1, 'laugh'], [sat, 'sleepy'], [yawn - 0.15, 'shock'], [LE(5) + 0.1, 'happy']]} look={[[0, 'right'], [yawn, 'up']]} />
      {t < out ? <Pusher t={t} x={nose} on={on} /> : <Puppy t={t} x={BX + 262} y={B + 150} id="dog_sit" walk={[[out, nose, B + 150], [out + 0.75, BX + 262, B + 150]]} />}
    </Hill>
  );
};

const S6: React.FC<{t: number}> = ({t}) => {
  const go = wd(6, 'Go'), names = [wd(6, 'Ball'), wd(6, 'orange'), wd(6, 'car'), wd(6, 'tin')], fast = wd(6, 'faster');
  const run = (i: number, x0: number, k = 112) => { const d = Math.max(0, t - names[i] + 0.1); return x0 + 90 * d * cl(d * 3) + 0.5 * k * d * d; };
  const [b, o, c, n] = [run(0, at.ball), run(1, at.orange), run(2, at.car), run(3, at.tin, 150)], mid = (b + n) / 2 + 40, lie = pr(t, go + 0.9, go + 1.4), w = pr(t, fast - 0.2, fast + 0.5);
  const f = fly(t, [[L(6) - 1, 120, -170, 1.35], [go + 0.9, 0, -130, 1.55], [names[3], 0, -130, 1.5], [fast, 20, -130, 1.3], [L(7), 60, -130, 1.25]]);
  const mood: any = [[0, 'sly'], [go, 'wow'], [names[3], 'laugh'], [fast + 0.5, 'wow']], up = (i: number) => Math.max(0, Math.sin(cl((t - names[i] + 0.1) / 0.34) * Math.PI)) * 26;
  return (
    <Hill t={t} v={{z: f.z, cx: mid + f.cx, cy: gy(mid) + f.cy, r: 0}}>
      <Bunting t={t} />
      <Pebbles />
      <Who t={t} name="kabir" h={H} x={790} y={gy(790) + 10} flip={[[0, true], [names[1], false]]} pose={[[0, 'stand'], [go - 0.15, 'cheer'], [names[0], 'stand'], [fast - 0.3, 'run']]} mood={[[0, 'proud'], [go - 0.1, 'laugh'], [fast - 0.2, 'wow']]} look={[[0, 'left'], [names[1], 'right']]} talk={[go, go + 0.5]} hold={t < names[1] ? <Flag t={t} /> : ''} />
      <Gate t={t} down={0} up={go + 0.1} />
      <Tin t={t} x={n} y={gy(n) + 90} down={lie} roll={deg(n - at.tin, 43)} mood={mood} look="right" />
      <Car t={t} x={c} y={gy(c) + 66 - up(2)} a={ang(c)} roll={deg(c, 18)} mood={mood} look="right" />
      <Orange t={t} x={o} y={gy(o) + 66 - up(1)} roll={deg(o - at.orange, 37)} mood={mood} />
      <Ball t={t} x={b} y={gy(b) + 66 - up(0)} roll={deg(b - at.ball, 55)} mood={mood} />
      {w > 0 && [b, o, c, n].map((x, i) => <Streaks key={i} t={t + i} x={x - 70} y={gy(x - 70) + 50} n={3} a={18} o={w} />)}
    </Hill>
  );
};

// ---- the bottom of the hill
const Cake: React.FC<{t: number; x: number; y: number; eaten?: boolean}> = ({t, x, y, eaten}) => (
  <g transform={`translate(${x} ${y})`} {...K}>
    <ellipse cy={-6} rx={82} ry={13} fill="#fff" />
    <path d="M-66 -12V-72H66V-12Q0 6 -66 -12Z" fill="#ff9dbf" />
    <path d="M-66 -44Q0 -26 66 -44" fill="none" stroke="#fff3f7" strokeWidth={9} />
    <path d="M-70 -76Q-70 -50 -52 -54Q-40 -36 -26 -52Q-12 -32 4 -50Q20 -34 32 -52Q50 -40 56 -56Q72 -52 70 -76Z" fill="#ffd3e2" />
    <ellipse cy={-76} rx={70} ry={17} fill="#ffe3ed" />
    {[-44, -16, 14, 43].map((d, i) => (i === 0 && eaten ? <ellipse key={d} cx={d} cy={-78} rx={11} ry={4} fill="#ff9dbf" strokeWidth={2} /> : <g key={d} transform={`translate(${d} ${-80 + (i % 2) * 5})`}><path d="M-12 -12Q0 -24 12 -12Q12 4 0 8Q-12 4 -12 -12Z" fill="#ef4058" strokeWidth={4} /><path d="M-9 -15L0 -22L9 -15" fill="#5fb04b" strokeWidth={3} /></g>))}
  </g>
);
const Table: React.FC = () => (
  <g {...K}>
    <path d={`M4418 ${B + 62}V${B - 46}M4572 ${B + 62}V${B - 46}`} stroke="#b06c25" strokeWidth={14} />
    <rect x={4388} y={B - 62} width={214} height={22} rx={10} fill="#f4b63f" />
    <path d={`M4406 ${B - 60}H4584V${B - 26}q-15 14 -30 0q-15 14 -30 0q-15 14 -30 0q-15 14 -30 0q-15 14 -29 0q-15 14 -29 0Z`} fill="#fff" strokeWidth={4} />
  </g>
);
const Spoon = <g {...K} strokeWidth={4}><path d="M0 14V-50" strokeWidth={9} stroke="#9aa7b4" /><ellipse cy={-62} rx={13} ry={18} fill="#dfe7ee" /></g>;
/** Dada at his table: he notices nothing at all */
const Dada: React.FC<{t: number; mood?: any; talk?: any; eaten?: boolean; flip?: any}> = ({t, mood = 'proud', eaten}) => (
  <g>
    <Thing t={t} id="chair" x={4740} y={B + 62} w={170} c="#5fb6e6" still />
    <Who t={t} name="dada" h={H} x={4700} y={B + 66} pose="sit" mood={mood} look="left" hold={Spoon} />
    <Table />
    <Cake t={t} x={4494} y={B - 58} eaten={eaten} />
  </g>
);

const S7: React.FC<{t: number}> = ({t}) => {
  const how = wd(7, 'How'), stop = wd(7, 'stop'), nobody = wd(7, 'Nobody'), and = wd(7, 'And') - 0.1, dada = wd(7, 'Dada'), pink = wd(7, 'pink');
  if (t < and) {
    const b = 1420 + 400 * (t - L(7) + 0.4), x = [b + 190, b + 20, b - 170, b - 370], y = (q: number, d = 66) => gy(q) + d;
    const f = fly(t, [[L(7) - 1, 0, -120, 1.5], [how + 0.2, 180, 0, 2.5], [nobody - 0.3, 180, 0, 2.5], [nobody + 0.3, -150, -140, 1.35], [and + 0.5, -150, -140, 1.3]]);
    const m: any = [[0, 'worry'], [nobody, 'shock']];
    return (
      <Hill t={t} v={{z: f.z, cx: b + f.cx, cy: gy(b + f.cx) + f.cy, r: 0}}>
        <g>{x.map((q, i) => <Streaks key={i} t={t + i} x={q - 80} y={y(q - 80, 50)} n={3} a={19} />)}</g>
        <Who t={t} name="kabir" h={H} a={10} y={0} walk={[[L(7) - 1, 1420 - 560 - 240, gy(620) + 6], [L(7) + 0.1, 1420 - 560 + 200, gy(1060)], [and + 0.5, b - 620 + 400 * (and + 0.5 - t), gy(b - 620 + 400 * (and + 0.5 - t)) + 4]]} mood="shock" />
        <Tin t={t} x={x[3]} y={y(x[3], 90)} down={1} roll={deg(x[3], 43)} mood={m} />
        <Car t={t} x={x[2]} y={y(x[2]) - Math.abs(sn(t, 0.5)) * 12} a={ang(x[2]) + sn(t, 0.25) * 2} roll={deg(x[2], 18)} mood={m} look={t > nobody ? 'left' : 'right'} />
        <Orange t={t} x={x[1]} y={y(x[1]) - Math.abs(sn(t, 0.66)) * 26} roll={deg(x[1], 37)} mood={m} />
        <Ball t={t} x={x[0]} y={y(x[0])} roll={deg(x[0] - 1700, 55) * 0.72} mood={m} talk={[how, stop + 0.45]} />
      </Hill>
    );
  }
  return (
    <Hill t={t} place="farm_field" v={view(t, [[and - 1, 4420, B - 170, 1.5], [dada, 4540, B - 130, 1.6], [pink, 4580, B - 180, 1.95], [pink + 0.7, 4580, B - 180, 2], [L(8), 4200, B - 190, 1.3]])}>
      <Box t={t} x={BX} y={B + 66} open={1} mood="sleepy" look="right" />
      <Dada t={t} mood={[[0, 'happy'], [pink, 'proud']]} />
      <Puppy t={t} x={BX + 262} y={B + 150} id="dog_sit" hop={pink} />
      <Puffs t={t} at={[pink, L(8)]} x={4540} y={B - 180} text="heart" size={44} />
    </Hill>
  );
};

// ---- the long jump into the box: [takes off, lands, slow from, slow to, height, where in the box: across, up]
const box9 = wd(9, 'box'), FLY = [
  {a: L(8) + 0.0, z: box9 + 0.4, u: [0.62, 0.76], h: 330, dx: -66, pop: wd(9, 'caught')},
  {a: L(8) + 0.14, z: box9 + 0.95, u: [0.47, 0.6], h: 430, dx: 6, pop: wd(9, 'them') - 0.05},
  {a: L(8) + 0.28, z: box9 + 1.5, u: [0.3, 0.41], h: 330, dx: 60, pop: wd(9, 'them') + 0.15},
  {a: L(8) + 0.42, z: box9 + 2.0, u: [0.07, 0.16], h: 210, dx: -6, pop: wd(9, 'all')},
];
const jump = (i: number, t: number) => {
  const q = FLY[i], base = gy(BUMP) + 66;
  if (t < q.a) { const x = BUMP - 950 * (q.a - t); return {x, y: gy(x) + 66, in: false, turn: x}; }
  const u = kf(t, [[q.a, 0], [q.a + 0.45, q.u[0]], [q.z - 0.4, q.u[1]], [q.z, 1]], line), x = mix(BUMP, BX + 14 + q.dx, u);
  return {x, y: mix(base, B + 66 - 130, u) - 4 * q.h * u * (1 - u), in: t >= q.z, turn: BUMP + 500 * u};
};
const hit = (t: number) => FLY.reduce((s, q) => s + (t > q.z && t < q.z + 0.5 ? 0.13 * Math.exp(-7 * (t - q.z)) * Math.cos((t - q.z) * 19) : 0), 0);
const shift = (t: number) => 14 * pr(t, FLY[0].z, FLY[0].z + 0.15);
/** the four in the box, seen from the box. peep = how far the orange comes out at the very end */
const Inside: React.FC<{t: number; mood?: any; peep?: number}> = ({t, mood, peep = 1}) => {
  const up = (i: number, h: number) => (t < FLY[i].z ? null : mix(40, 0, pr(t, FLY[i].pop, FLY[i].pop + 0.3)) + sn(t, 2.2, i * 0.27) * 2 - h);
  const y = [up(0, 160), up(1, 188), up(2, 206), up(3, 186)], m = mood ?? [[0, 'shock'], [FLY[0].pop, 'laugh']];
  return (
    <g>
      {y[3] !== null && <Tin t={t} x={-4} y={y[3]} shade={0} mood={m} />}
      {y[2] !== null && <Car t={t} x={70} y={y[2] + 6} a={-28} shade={0} mood={m} />}
      {y[0] !== null && <Ball t={t} x={-68} y={y[0]} shade={0} roll={-8} mood={m} />}
      {y[1] !== null && <Orange t={t} x={10} y={y[1] + 12 + (1 - peep) * 70} shade={0} mood={m} />}
    </g>
  );
};
const Racers: React.FC<{t: number}> = ({t}) => {
  const j = [0, 1, 2, 3].map((i) => jump(i, t)), m: any = [[0, 'worry'], [L(8), 'shock']];
  return (
    <g>
      {!j[3].in && <Tin t={t} x={j[3].x} y={j[3].y} down={1 - pr(t, FLY[3].z - 0.35, FLY[3].z)} roll={deg(j[3].turn - BUMP, 43) * 0.5} mood={m} shade={t < FLY[3].a ? 1 : 0} />}
      {!j[2].in && <Car t={t} x={j[2].x} y={j[2].y} a={t < FLY[2].a ? ang(j[2].x) : -14 + 6 * sn(t, 1.3)} roll={j[2].turn * 3} mood={m} shade={t < FLY[2].a ? 1 : 0} />}
      {!j[1].in && <Orange t={t} x={j[1].x} y={j[1].y} roll={deg(j[1].turn - BUMP, 37) * 0.5} mood={m} shade={t < FLY[1].a ? 1 : 0} />}
      {!j[0].in && <Ball t={t} x={j[0].x} y={j[0].y} roll={deg(j[0].turn - BUMP, 55) * 0.6} mood={m} shade={t < FLY[0].a ? 1 : 0} />}
    </g>
  );
};

const S8: React.FC<{t: number}> = ({t}) => {
  const who = wd(8, 'Who'), still = wd(8, 'still');
  return (
    <Hill t={t} place="farm_field" v={view(t, [[L(8) - 1, 4080, B - 210, 1.2], [L(8) + 0.4, 4080, B - 250, 1.2], [who + 0.3, 4130, B - 240, 1.25], [still, 4160, B - 230, 1.28], [L(9), 4140, B - 240, 1.33]])}>
      <Dada t={t} />
      <Racers t={t} />
      <Box t={t} x={BX} y={B + 66} open={1} mood={[[0, 'sleepy'], [still, 'calm']]} look={[[0, 'right'], [still, 'me']]} />
      <Puppy t={t} x={BX + 262} y={B + 150} id={[[0, 'dog_sit'], [who, 'dog_tilt']]} flip />
    </Hill>
  );
};

const S9: React.FC<{t: number}> = ({t}) => {
  const just = wd(9, 'just'), all = wd(9, 'all');
  return (
    <Hill t={t} place="farm_field" v={view(t, [[L(9) - 0.5, 4140, B - 240, 1.35], [box9 + 0.1, 4070, B - 220, 1.6], [just + 0.3, 4090, B - 230, 1.6], [FLY[3].z, 4100, B - 230, 1.65], [all, 4110, B - 200, 1.95], [all + 0.35, 4110, B - 200, 1.95], [LE(9) + 0.75, 3720, B - 230, 1.2], [L(10), 3980, B - 190, 1.35]])}>
      <Dada t={t} mood={[[0, 'proud'], [all, 'happy']]} eaten={t > all + 0.9} />
      <Racers t={t} />
      <Box t={t} x={BX + shift(t)} y={B + 66} open={1} squash={hit(t)} mood={[[0, 'wow'], [just, 'calm'], [FLY[3].z + 0.3, 'happy']]} look="me" inside={<Inside t={t} />} />
      <Puppy t={t} x={BX + 262} y={B + 150} id={[[0, 'dog_tilt'], [FLY[0].z, 'dog_sit']]} flip={[[0, true], [all + 0.5, false]]} hop={FLY.map((q) => q.z + 0.05)} high={34} />
      <Kid t={t} />
    </Hill>
  );
};

/** Kabir has a flat part too: he sits on it and slides down after them */
const k0 = LE(9) + 0.05, k1 = L(10) - 0.15, KX = 3870;
const Kid: React.FC<{t: number}> = ({t}) => {
  const wins = wd(10, 'wins'), here = wd(10, 'here'), but = wd(10, 'But');
  if (t < k0) return null;
  const x = kf(t, [[k0, 2850], [k1, KX]], (q) => 1 - (1 - q) ** 1.6), fast = t < k1;
  return (
    <g>
      {fast && <Streaks t={t} x={x - 110} y={gy(x - 110) + 10} n={5} a={ang(x - 110)} />}
      <Who t={t} name="kabir" h={H} x={x} y={gy(x) + 20} a={fast ? ang(x) * 0.8 : 0} pose={[[0, 'sit'], [k1 + 0.15, 'stand'], [wins - 0.25, 'reach'], [wins + 0.5, 'stand'], [here - 0.2, 'point'], [but, 'stand']]} mood={[[0, 'laugh'], [k1, 'wow'], [wins - 0.1, 'happy'], [but, 'calm'], [wd(10, 'down'), 'laugh']]} look={[[0, 'right']]} talk={[[L(10), wins + 0.4], [wd(10, 'It'), here + 0.7]]} />
    </g>
  );
};
const S10: React.FC<{t: number}> = ({t}) => {
  const wins = wd(10, 'wins'), but = wd(10, 'But'), down = wd(10, 'down'), end = LE(10) + 0.5, toss = end + 0.75, got = toss + 0.75;
  const medal = pr(t, toss, got, line), give = pr(t, wins, wins + 0.4), mx = mix(mix(KX + 92 - BX - 14, 0, give), 190, medal), my = mix(mix(-330, -36, give), -BH - 262, medal) - 4 * 120 * medal * (1 - medal), peep = mix(pr(t, end, end + 0.3) * -0.9 + 1, 1.35, pr(t, got + 0.7, got + 1.1)) - pr(t, got + 2, got + 2.9) * 1.25;
  return (
    <Hill t={t} place="farm_field" v={view(t, [[L(10) - 0.6, 3980, B - 190, 1.35], [wins, 4010, B - 190, 1.6], [but - 0.3, 4020, B - 190, 1.6], [but + 0.3, 4100, B - 200, 1.75], [end, 4110, B - 210, 1.75], [got, 4160, B - 270, 1.8], [got + 0.7, 4170, B - 285, 1.95], [got + 5, 4170, B - 295, 2.1]])}>
      <Dada t={t} mood={[[0, 'happy'], [but, 'proud']]} eaten />
      <Puppy t={t} x={BX + 262} y={B + 150} id="dog_sit" flip={false} hop={[wins]} high={40} />
      <ellipse cx={BX + 283} cy={B + 40} rx={10} ry={7} fill="#ff9dbf" stroke={INK} strokeWidth={2.5} />
      <Box t={t} x={BX + 14} y={B + 66} open={1} squash={0.1 * Math.max(0, 1 - Math.abs(t - toss) / 0.15)} mood={[[0, 'happy'], [wins, 'wow'], [but, 'worry'], [down, 'happy'], [end, 'calm'], [got, 'happy']]} look={[[0, 'me'], [wins, 'down'], [but, 'left'], [down, 'down'], [end, 'up']]} blush={pr(t, wins, wins + 0.4) * (1 - pr(t, end, end + 0.5))} talk={[but, down + 0.5]}
        inside={<Inside t={t} mood={[[0, 'laugh'], [but, 'calm'], [got + 0.9, 'wow']]} peep={cl(peep, 0, 1.4)} />}
        snail={<g><Snail t={t} proud={t > got + 0.15} look={t > end ? -1 : 1} /></g>}
        medal={null} />
      {t > wins - 0.25 && <g transform={`translate(${BX + 14 + mx} ${B + 66 + my}) rotate(${medal * 360})`}><Medal s={mix(1, 0.78, medal) * pr(t, wins - 0.25, wins - 0.05)} /></g>}
      <Petals t={t} a={wins} x={4100} y={B - 260} kind="paper" n={30} />
      <Kid t={t} />
    </Hill>
  );
};

const sweep = (i: number, C: React.FC<{t: number}>): React.FC<{t: number}> => ({t}) => <g><C t={t} /><Change t={t} at={cutAt(i)} kind="leaves" /></g>;
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ffc23d', 1100, 640]},
  {C: S2, k: 'cut'},
  {C: S3, k: 'cut'},
  {C: S4, from: ['#4fb4ea', 700, 640]},
  {C: sweep(6, S5), from: ['#68c466', 960, 640]},
  {C: sweep(6, S6), k: 'cut'},
  {C: S7, k: 'cut'},
  {C: S8, k: 'cut'},
  {C: S9, k: 'cut'},
  {C: S10, k: 'cut'},
];
