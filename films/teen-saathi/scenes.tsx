// One see-saw by a pond. Who sits where, and how the board stands, are functions of t for the whole film,
// so every scene shows the same see-saw from another side and nobody ever jumps between two lines.
import React from 'react';
import {L, LE, back, cl, eio, fontFamily, kf, mix, pr, rnd, sn, wd, type Scene} from '@kit';
import {Animal, Near, Petals, Puffs, Say, Stage, Toon, high} from '@class1';

const INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
  H = 820, // size of the world: the cat is 246 high
  G = 940, // the grass under the see-saw
  F = 1000, // the grass in front of it, where they run
  PX = 960, // the middle of the see-saw
  PY = G - 130,
  HALF = 420,
  SEAT = 335, // cat left, puppy right
  NEXT = 190, // the chick next to one of them
  AIR = 0.52;

// ---- the moments when somebody lands on the board
const cat1 = wd(2, 'बैठी'), cat2 = wd(2, 'इस') + 0.34, dogOn = wd(3, 'अब') + 0.45;
const chA = wd(6, 'बैठा') + 0.05, chA2 = L(7) + 0.05, chB = wd(7, 'बैठा') + 0.05, chB2 = wd(8, 'उतरने') + 0.1, chM = wd(9, 'बीच') + 0.52;

// ---- the board: [when, where it goes, how long]. Above 0 = the right end is down
const A = 15;
const up1 = wd(4, 'ऊपर') - 0.15, up2 = wd(4, 'ऊपर', 2) - 0.15, duo = wd(4, 'दो') + 0.1, goes = wd(9, 'झूला');
const nodL = wd(10, 'झूला') + 0.1, nodR = wd(10, 'हर'), still = wd(10, 'था', 2) + 0.05;
const BOARD: [number, number, number][] = [
  [cat1, A, 0.5], [cat2, -A, 0.5], [dogOn, 0, 0.8],
  [up1, A, 0.55], [up2, -A, 0.6], [duo, A, 0.5], [duo + 0.6, -A, 0.5], [duo + 1.2, A, 0.5], [duo + 1.8, 0, 0.9],
  [chA, -A, 0.5], [chA2, 0, 0.8], [chB, A, 0.5], [chB2, 0, 0.8],
  [goes, A, 0.6], [goes + 0.75, -A, 0.6], [L(10) - 0.05, 0, 0.8], [nodL, -A, 0.55], [nodR, A, 0.6], [still, 0, 0.9],
];
const tilt = (t: number) => {
  let v = -A;
  for (const [a, to, d] of BOARD) {
    if (t < a) break;
    const q = cl((t - a) / d);
    v = mix(v, to, to ? (q < 0.72 ? (q / 0.72) ** 2 : 1 - 0.13 * Math.sin(((q - 0.72) / 0.28) * Math.PI)) : 1 - Math.exp(-5 * q) * Math.cos(q * 9) * (1 - q));
  }
  return v + 3 * Math.exp(-4 * Math.max(0, t - chM)) * (t > chM ? Math.sin((t - chM) * 14) : 0);
};
/** a place on the board, in the world */
const seat = (r: number, t: number): [number, number] => {
  const a = (tilt(t) * Math.PI) / 180;
  return [PX + r * Math.cos(a) + 13 * Math.sin(a), PY + r * Math.sin(a) - 13 * Math.cos(a)];
};
type Stop = [number, number, number];
/** jump from the grass at x onto the board, landing at `a` */
const onto = (a: number, x: number, r: number): Stop[] => [[a - AIR, x, F], [a, ...seat(r, a - 0.01)]];
const off = (a: number, r: number, x: number): Stop[] => [[a, ...seat(r, a - 0.01)], [a + AIR, x, F]];

// ---- who is where: [from, to, place on the board]; in between they walk
const catRides = [[-9, L(2) + 0.02, -SEAT], [cat1, cat1 + 0.35, SEAT], [cat2, 999, -SEAT]];
const ROAD_CAT = [...off(L(2) + 0.02, -SEAT, 700), ...onto(cat1, 1230, SEAT), ...off(cat1 + 0.35, SEAT, 1210), ...onto(cat2, 800, -SEAT)];
const ROAD_DOG: Stop[] = [[L(3) - 0.15, -60, F], [wd(3, 'आया') + 0.2, 1400, F + 8], [dogOn - AIR, 1400, F + 8], [dogOn, ...seat(SEAT, dogOn - 0.01)]];
const chRides = [[chA, chA2, -NEXT], [chB, chB2, NEXT], [chM, 999, 0]];
const ROAD_CHICK: Stop[] = [
  [L(5) - 0.1, 250, F + 20], [wd(5, 'चूज़ा') + 0.2, 930, F + 20], [L(6), 930, F + 20], ...onto(chA, 760, -NEXT),
  ...off(chA2, -NEXT, 800), ...onto(chB, 1130, NEXT), ...off(chB2, NEXT, 1120),
  [wd(8, 'रुको'), 1000, F + 20], [wd(8, 'साथ') - 0.1, 1000, F + 20], [wd(8, 'झूलेंगे') + 0.2, 955, F + 20], [chM - AIR, 955, F + 20], [chM, ...seat(0, chM)],
];
const riding = (rides: number[][], t: number) => rides.find(([a, b]) => t >= a && t < b);
const shift = (t: number) => -62 * pr(t, LE(10) + 3.1, LE(10) + 4.3); // the last thing that happens
const LEAN: [number, number][] = [[L(10), 0], [nodL - 0.25, 0], [nodL, -17], [nodR - 0.25, -17], [nodR, 17], [still, 17], [still + 0.4, 0]];
/** the point above the head of somebody, for the number tags */
const head = (who: string, t: number): [number, number] => {
  const r = who === 'cat' ? -SEAT : who === 'dog' ? SEAT : riding(chRides, t)?.[2],
    h = who === 'chick' ? 160 : who === 'dog' ? 275 : 246;
  if (r === undefined) return [930, F + 20 - h];
  const [x, y] = seat(r, t),
    a = (tilt(t) * Math.PI) / 180;
  return [x + h * Math.sin(a), y - h * Math.cos(a)];
};

// ---- our own things
const Blade: React.FC<{t: number; x: number; y: number; s?: number; i: number}> = ({t, x, y, s = 1, i}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 3.3, i * 0.13) * 5})`}>
    {[-1, 0, 1].map((d) => <path key={d} d={`M-6 4Q${d * 10} -26 ${d * 24} -${44 - Math.abs(d) * 10}Q${d * 12 + 8} -18 8 4Z`} fill={['#5fae45', '#74c153', '#4f9c40'][(i + d + 3) % 3]} />)}
    {i % 4 === 0 && <g><circle cx={2} cy={-46} r={9} fill="#fff" /><circle cx={2} cy={-46} r={4} fill="#ffc23d" /></g>}
  </g>
);
const edge = (x: number) => 872 + 16 * Math.sin(x / 210) + 300 * cl((x - 1420) / 190) ** 2.2;
const Bank: React.FC<{t: number}> = ({t}) => {
  const top = [...Array(58)].map((_, i) => `${-80 + i * 30} ${edge(-80 + i * 30)}`).join('L');
  return (
    <g>
      <defs>
        <linearGradient id="bank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b4dd6a" /><stop offset=".4" stopColor="#8fcb55" /><stop offset="1" stopColor="#66ae48" /></linearGradient>
      </defs>
      <path d={`M${top}V1200H-80Z`} fill="#a9794a" transform="translate(9 15)" />
      <path d={`M${top}V1200H-80Z`} fill="url(#bank)" />
      {[...Array(15)].map((_, i) => <ellipse key={i} cx={40 + rnd(i) * 1380} cy={915 + rnd(i * 3) * 170} rx={60 + rnd(i * 5) * 90} ry={9} fill="#dff29a" opacity={0.35} />)}
      {[...Array(30)].map((_, i) => <Blade key={i} t={t} i={i} x={-40 + i * 50 + rnd(i) * 22} y={edge(-40 + i * 50) + 10} s={0.7 + rnd(i * 7) * 0.4} />)}
    </g>
  );
};
/** the puppy's house and the cat's milk, on the far bank all through the film */
const Far: React.FC<{t: number}> = ({t}) => (
  <g>
    <g transform="translate(1610 650)" {...K} strokeWidth={4}>
      <ellipse cx={0} cy={2} rx={80} ry={9} fill="#2b2352" stroke="none" opacity={0.18} />
      <path d="M-52 0V-62H52V0Z" fill="#ffd58a" />
      <path d="M-22 0V-26A22 22 0 0 1 22 -26V0Z" fill="#6b3f2a" />
      <path d="M-70 -56L0 -116L70 -56Z" fill="#ef5b50" />
      <path d="M-12 -74H12" stroke="#fff" strokeWidth={9} />
      {[[-13, -78], [-13, -70], [13, -78], [13, -70]].map(([x, y]) => <circle key={x + '' + y} cx={x} cy={y} r={5} fill="#fff" stroke="none" />)}
      <path d="M0 -116V-150" />
      <path d={`M0 -150Q20 ${-156 + sn(t, 0.9) * 5} 40 -142Q20 ${-136 + sn(t, 0.9) * 5} 0 -128Z`} fill="#4fb4ea" />
    </g>
    <g transform="translate(372 648)" {...K} strokeWidth={4}>
      <ellipse cx={0} cy={2} rx={72} ry={9} fill="#2b2352" stroke="none" opacity={0.18} />
      <path d="M-46 0L-40 -42H40L46 0Z" fill="#b07a48" />
      <ellipse cx={0} cy={-42} rx={42} ry={10} fill="#e9c48f" />
      <path d="M-44 -80H44Q38 -42 0 -42Q-38 -42 -44 -80Z" fill="#4fb4ea" />
      <ellipse cx={0} cy={-80} rx={44} ry={11} fill="#fff" />
      <path d={`M-12 -98q-8 -12 0 -22t0 -22M12 -98q-8 -12 0 -22t0 -22`} fill="none" stroke="#fff" opacity={0.55 + 0.3 * sn(t, 2)} />
    </g>
  </g>
);
const Flower: React.FC<{s?: number; c?: string}> = ({s = 1, c = '#ffd23a'}) => (
  <g transform={`scale(${s})`} {...K} strokeWidth={4}>
    {[-72, -36, 0, 36, 72].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-30} rx={13} ry={24} fill={c} />)}
    <ellipse cy={-5} rx={34} ry={10} fill="#ff9a4d" />
  </g>
);
/** the board, its stand and everybody who sits on it */
const Seesaw: React.FC<{t: number; children: React.ReactNode}> = ({t, children}) => (
  <g>
    <ellipse cx={PX} cy={G + 4} rx={430} ry={20} fill="#24503a" opacity={0.2} />
    <g {...K}>
      <path d={`M${PX - 78} ${G + 4}L${PX - 14} ${PY}H${PX + 14}L${PX + 78} ${G + 4}H${PX + 46}L${PX + 24} ${G - 42}H${PX - 24}L${PX - 46} ${G + 4}Z`} fill="#4fb4ea" />
    </g>
    {BOARD.filter(([a, to, d]) => to && t > a + d * 0.7 && t < a + d * 0.7 + 0.6).map(([a, to, d]) => (
      <g key={a} fill="#fff8dc" opacity={0.8 * (1 - (t - a - d * 0.7) / 0.6)}>
        {[...Array(7)].map((_, i) => <circle key={i} cx={PX + Math.sign(to) * (HALF - 20) + (i - 3) * 26 * (1 + (t - a - d * 0.7) * 3)} cy={G - 4 - rnd(i) * 46 * (t - a - d * 0.7)} r={9 + rnd(i * 3) * 10} />)}
      </g>
    ))}
    <g transform={`translate(${PX} ${PY}) rotate(${tilt(t)})`}>
      <g {...K}>
        <rect x={-HALF} y={-13} width={2 * HALF} height={26} rx={12} fill="#ef5b50" />
        {[-1, 1].map((d) => <rect key={d} x={d * (HALF - 27) - 27} y={-13} width={54} height={26} rx={12} fill="#ffd23a" />)}
      </g>
      <path d={`M${-HALF + 66} -5H${HALF - 66}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
      <circle r={19} fill="#ffd23a" {...K} />
      {children}
    </g>
  </g>
);

/** the fish in the background: n = how many friends it has counted, one bubble for each */
const Fish: React.FC<{t: number; a: number; b: number; x: number; y: number; s: number; n: number; at: number[]; flower?: boolean; talk?: [number, number]; look?: any}> = ({t, a, b, x, y, s, n, at, flower, talk, look = 'left'}) => {
  if (t < a || t > b) return null;
  const up = pr(t, a, a + 0.5, back) * (1 - pr(t, b - 0.35, b)),
    key = `fish${n}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1].map((i) => <ellipse key={i} cy={4} rx={80 + (((t * 0.6 + i * 0.5) % 1) * 90)} ry={14 + ((t * 0.6 + i * 0.5) % 1) * 16} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8 * (1 - ((t * 0.6 + i * 0.5) % 1))} />)}
      <clipPath id={key}><rect x={-200} y={-400} width={500} height={402} /></clipPath>
      <g clipPath={`url(#${key})`}>
        <g transform={`translate(158 ${mix(130, 14, up)}) rotate(${14 + sn(t, 1.3) * 13})`} {...K}>
          <path d="M-15 20Q-10 -24 -8 -44Q-58 -66 -56 -116Q-22 -108 2 -78Q20 -112 56 -122Q62 -70 14 -44Q12 -20 17 20Z" fill="#ffc23d" />
          <path d="M-36 -94Q-16 -74 -4 -52M38 -98Q16 -76 6 -52" fill="none" strokeWidth={3.5} opacity={0.6} />
        </g>
        <g transform={`translate(0 ${mix(210, 24, up) + sn(t, 2.3) * 5}) rotate(${sn(t, 3.1) * 4})`}>
          <g {...K}>
            {[-1, 1].map((d) => <g key={d} transform={`scale(${d} 1) rotate(${sn(t, 0.8) * 9} 60 -60)`}>
                <path d="M58 -74Q96 -116 128 -98Q118 -84 128 -66Q114 -56 116 -36Q84 -28 58 -44Z" fill="#ffc23d" />
                <path d="M74 -66L112 -84M74 -58L112 -62M74 -52L104 -44" fill="none" strokeWidth={3.5} opacity={0.6} />
              </g>)}
            <path d="M-34 -164Q-26 -226 -2 -208Q12 -236 24 -204Q42 -206 36 -162Z" fill="#ffc23d" />
            <path d="M0 -186C40 -184 82 -124 80 -74C78 -34 58 0 44 30H-44C-58 0 -78 -34 -80 -74C-82 -124 -40 -184 0 -186Z" fill="#f58bbd" />
          </g>
          {[...Array(9)].map((_, i) => <path key={i} d={`M${-54 + (i % 5) * 24 + (i > 4 ? 12 : 0)} ${i > 4 ? -18 : -36}q12 16 24 0`} fill="none" stroke="#d9619c" strokeWidth={4} strokeLinecap="round" />)}
          <Toon t={t} y={-116} w={112} mood={talk && t > talk[0] ? 'happy' : 'wow'} look={look} talk={talk} seed={0.8} />
          {flower && <g transform="translate(-14 -176) rotate(-10)"><Flower s={0.9} /></g>}
        </g>
      </g>
      {at.slice(0, n).map((q, i) => {
        if (t < q) return null;
        const e = pr(t, q, q + 0.7);
        return (
          <g key={i} transform={`translate(${mix(0, (i - (n - 1) / 2) * 76, e)} ${mix(-110, -262 + sn(t, 1.9, i * 0.2) * 7, e)}) scale(${mix(0.2, 1, e)})`} opacity={1 - pr(t, b - 0.3, b)}>
            <circle r={31} fill="#dff5ff" fillOpacity={0.75} stroke="#3d8fc4" strokeWidth={5} />
            <path d="M-17 -6Q-14 -18 -3 -20" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};
/** a number on a small flag over somebody's head */
const WORDS = ['', 'एक', 'दो', 'तीन'];
const Tag: React.FC<{t: number; at: [number, number]; n: number; p: [number, number]; pair?: boolean}> = ({t, at, n, p, pair}) => {
  if (t < at[0] || t > at[1]) return null;
  const k = pr(t, at[0], at[0] + 0.3, back) * (1 - pr(t, at[1] - 0.2, at[1])),
    w = n === 3 ? 218 : 186;
  return (
    <g transform={`translate(${p[0]} ${p[1] - 26 + sn(t, 1.8, n * 0.2) * 4}) scale(${Math.max(0.001, k)})`}>
      {pair ? <path d="M-112 30Q-112 4 -84 4H84Q112 4 112 30" fill="none" stroke="#2f9fe0" strokeWidth={10} strokeLinecap="round" /> : <path d="M-16 -14L0 14L16 -14Z" fill="#fff" {...K} />}
      <rect x={-w / 2} y={-98} width={w} height={86} rx={43} fill="#fff" {...K} />
      <circle cx={-w / 2 + 43} cy={-55} r={33} fill={['', '#ef5b50', '#2f9fe0', '#58b24a'][n]} />
      <text x={-w / 2 + 43} y={-37} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={50} fill="#fff">{n}</text>
      <text x={34} y={-35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill={INK}>{WORDS[n]}</text>
    </g>
  );
};

// ---- the three friends
const ghost = wd(2, 'अपनी');
const stuckDog = wd(6, 'ऊपर'), dogHome = wd(6, 'यहाँ'), stuckCat = wd(7, 'अटक') - 0.2, catMilk = wd(7, 'यहाँ'), ask = wd(8, 'पर'), king = wd(10, 'राजा'), fish = wd(10, 'तभी');
const Cat: React.FC<{t: number}> = ({t}) => {
  const r = riding(catRides, t);
  if (!r) return null;
  const right = r[2] > 0;
  return (
    <g>
      <Animal t={t} id={[[0, 'cat_sit'], [stuckCat, 'cat_shock'], [stuckCat + 0.9, 'cat_sit']]} x={r[2]} y={-13} shade={0} flip={[[0, right], [stuckCat, true], [stuckCat + 0.9, false], [catMilk, true], [chB2, false]]}
        hop={[wd(0, 'ऊपर') - 0.1, wd(0, 'चलो') - 0.1, wd(0, 'बैठा'), cat1 - AIR, cat2 - AIR, wd(2, 'साथी'), up1 - 0.1, duo + 0.5, duo + 1.7, wd(8, 'रुको') - 0.1, wd(9, 'इधर'), fish + 1.5]} high={34} shake={stuckCat} />
      {t > ghost && t < L(3) - 0.1 && (
        <g opacity={0.55 * Math.min(1, (t - ghost) * 5, (L(3) - 0.1 - t) * 5)} style={{filter: 'saturate(.35) brightness(1.35)'}}>
          <Animal t={t} id="cat_sit" x={SEAT} y={-13} shade={0} flip hop={wd(2, 'साथी') + 0.35} high={34} />
        </g>
      )}
    </g>
  );
};
const Dog: React.FC<{t: number}> = ({t}) =>
  t < dogOn ? null : (
    <Animal t={t} id={[[0, 'dog_sit'], [stuckDog, 'dog_tilt'], [dogHome - 0.1, 'dog_sit'], [wd(8, 'लगा'), 'dog_tilt'], [wd(8, 'हम'), 'dog_sit'], [ask + 0.3, 'dog_tilt'], [chM, 'dog_sit'], [fish + 1.2, 'dog_tilt'], [LE(10), 'dog_sit']]} x={SEAT} y={-13} shade={0} s={0.97}
      flip={[[0, true], [stuckDog, false], [chA2, true], [wd(8, 'लगा'), false], [wd(8, 'हम'), true], [ask + 0.3, false], [chM, true], [fish + 1.2, true], [LE(10), false]]}
      hop={[dogOn - AIR, up2 - 0.1, duo + 1.1, wd(8, 'रुको') + 0.05, wd(9, 'उधर'), fish + 1.6]} high={34} shake={stuckDog} />
  );
const Chick: React.FC<{t: number}> = ({t}) => {
  const r = riding(chRides, t);
  if (!r) return null;
  const lean = kf(t, LEAN);
  return (
    <g transform={`translate(${r[2] + shift(t)} -13) rotate(${lean})`}>
      <Animal t={t} id="chick" x={0} y={0} s={1.15} shade={0} hop={[r[0] - AIR, wd(6, 'इधर'), wd(9, 'एक', 4) - 0.1, wd(9, 'तीन') - 0.1, fish + 1.7]} high={26} />
      {t > king - 0.55 && (
        <g transform={`translate(0 ${-150 - (1 - pr(t, king - 0.55, king, (x) => x * x)) * 560}) rotate(${(1 - pr(t, king - 0.55, king)) * 300})`}><Flower s={1.05} /></g>
      )}
    </g>
  );
};
/** those who are on the grass now */
const Runners: React.FC<{t: number}> = ({t}) => (
  <g>
    {t > L(2) && !riding(catRides, t) && <Animal t={t} id="cat_sit" walk={ROAD_CAT} hop={[L(2) + 0.02, cat1 - AIR, cat1 + 0.35, cat2 - AIR]} high={120} />}
    {t > L(3) - 0.2 && t < dogOn && <Animal t={t} id={[[0, 'dog_sit'], [wd(3, 'दोस्त'), 'dog_tilt'], [wd(3, 'चाहिए'), 'dog_sit']]} s={0.97} walk={ROAD_DOG} flip={[[0, false], [wd(3, 'आया') + 0.3, true]]} hop={[wd(3, 'साथी'), dogOn - AIR]} high={110} />}
    {t > L(5) - 0.2 && !riding(chRides, t) && (
      <Animal t={t} id="chick" s={1.15} walk={ROAD_CHICK} a={t > chB2 + 0.5 && t < wd(8, 'रुको') ? 9 : 0} hop={[wd(5, 'तीन') - 0.1, chA - AIR, chA2, chB - AIR, chB2, wd(8, 'रुको') + 0.1, chM - AIR]} high={t > ask ? 190 : 110} />
    )}
  </g>
);

const FISH1 = wd(1, 'तरफ़'), FISH2 = wd(3, 'दो') + 0.1, FISH3 = wd(5, 'तीन') + 0.3, END = LE(10) + 0.7;
type Shots = [number, number, number, number][];
/** everything there is; a scene only says where the camera is and adds its own extras */
const Pond: React.FC<{t: number; shots: Shots; knocks?: number[]; children?: React.ReactNode}> = ({t, shots, knocks, children}) => (
  <Stage t={t} place="pond" h={H} floor={F} shots={shots} knocks={knocks} front={<Near t={t} kind="grass" side="left" />}>
    <Far t={t} />
    <Fish t={t} a={FISH1} b={L(2) + 0.1} x={1480} y={790} s={0.5} n={1} at={[FISH1 + 0.6]} />
    <Fish t={t} a={FISH2 - 0.3} b={L(4) - 0.2} x={1560} y={830} s={0.62} n={2} at={[FISH2, FISH2 + 0.25]} />
    <Bank t={t} />
    <Fish t={t} a={FISH3 - 0.4} b={L(6) + 0.3} x={1610} y={890} s={0.74} n={3} at={[FISH3, FISH3 + 0.25, FISH3 + 0.5]} />
    <Fish t={t} a={wd(10, 'तालाब')} b={999} x={1660} y={960} s={1.15} n={4} at={[END, END + 0.55, END + 1.1, END + 1.65]} flower talk={[wd(10, 'मैं'), LE(10)]} />
    <Seesaw t={t}>
      <Dog t={t} />
      <Cat t={t} />
      <Chick t={t} />
    </Seesaw>
    <Runners t={t} />
    {children}
  </Stage>
);

// ---- the scenes
const S0: React.FC<{t: number}> = ({t}) => {
  const sit = wd(0, 'नीचे'), leaf = pr(t, 2.9, sit, (x) => x),
    [lx, ly] = seat(SEAT, t);
  return (
    <Pond t={t} shots={[[0, 760, 680, 1.55], [1.9, 780, 680, 1.5], [3, 1000, 660, 1.25], [sit, 1000, 660, 1.25], [sit + 0.25, 660, 720, 1.7], [L(1), 650, 720, 1.85]]}>
      <Say t={t} at={[wd(0, 'ऊपर') - 0.1, 2.9]} x={880} y={470} to={[730, 640]} w={110}>
        <path d="M0 -38L36 4H15V40H-15V4H-36Z" fill="#58b24a" {...K} />
      </Say>
      <g transform={`translate(${lx + (1 - leaf) * 160 + sn(t, 0.9) * 50 * (1 - leaf)} ${ly - 8 - (1 - leaf) * 520}) rotate(${-15 + (1 - leaf) * sn(t, 0.8) * 70})`}>
        <path d="M-34 0Q0 -30 38 0Q0 18 -34 0Z" fill="#7cc04e" {...K} strokeWidth={4} /><path d="M-30 0H34" stroke="#4c8f35" strokeWidth={4} />
      </g>
      {t > sit && <Puffs t={t} at={[sit + 0.3, L(1) - 0.6]} x={760} y={600} text="?" />}
    </Pond>
  );
};
const S1: React.FC<{t: number}> = ({t}) => (
  <Pond t={t} shots={[[L(1) - 1, 690, 640, 1.6], [wd(1, 'थी'), 720, 640, 1.55], [wd(1, 'दूसरी') + 0.5, 1270, 650, 1.55], [L(2), 1310, 660, 1.7]]}>
    <Tag t={t} at={[wd(1, 'एक'), wd(1, 'तरफ़')]} n={1} p={head('cat', t)} />
  </Pond>
);
const S2: React.FC<{t: number}> = ({t}) => (
  <Pond t={t} knocks={[cat1 + 0.36, cat2 + 0.36]} shots={[[L(2) - 1, 900, 690, 1.3], [cat1, 1060, 690, 1.35], [cat2, 860, 690, 1.35], [ghost - 0.35, 700, 690, 1.6], [ghost + 0.1, 760, 680, 1.5], [ghost + 0.7, 980, 650, 1.3], [L(3), 980, 650, 1.3]]}>
    <Puffs t={t} at={[cat2 + 0.5, ghost]} x={780} y={650} text="!" size={60} />
  </Pond>
);
const S3: React.FC<{t: number}> = ({t}) => (
  <Pond t={t} knocks={[dogOn + 0.1]} shots={[[L(3) - 1, 900, 680, 1.25], [wd(3, 'आया') + 0.2, 1120, 690, 1.35], [wd(3, 'साथी'), 1180, 690, 1.45], [dogOn - 0.5, 1120, 670, 1.3], [wd(3, 'दो') + 0.2, 1040, 610, 1.22], [L(4), 1050, 610, 1.24]]}>
    <Say t={t} at={[wd(3, 'साथी') - 0.15, dogOn - 0.6]} x={1190} y={530} to={[1292, 690]} text="साथी?" size={74} />
    <Tag t={t} at={[wd(3, 'एक', 3) - 0.05, L(4) - 0.2]} n={1} p={head('cat', t)} />
    <Tag t={t} at={[wd(3, 'दो') - 0.05, L(4) - 0.2]} n={2} p={head('dog', t)} />
  </Pond>
);
const S4: React.FC<{t: number}> = ({t}) => {
  const b = wd(4, 'पिल्ला', 2) - 0.12, c = duo - 0.25,
    k = pr(t, c, c + 0.05) * tilt(t) * 0.28;
  return (
    <g transform={`translate(960 540) rotate(${k}) scale(${t > c ? 1.1 : 1}) translate(-960 -540)`}>
      <Pond t={t} shots={[[L(4) - 1, 760, 660, 1.5], [up1, 740, 660, 1.5], [up1 + 0.6, 720, 540, 1.6], [b, 740, 560, 1.6], [b, 1190, 640, 1.5], [up2, 1190, 640, 1.5], [up2 + 0.6, 1210, 540, 1.6], [c, 1200, 560, 1.55], [c, 960, 640, 1.2], [L(5), 960, 640, 1.28]]}>
        {t > duo && <Puffs t={t} at={[duo, duo + 1.2]} x={960} y={600} text="heart" c="#ef5b8a" size={64} />}
      </Pond>
    </g>
  );
};
const S5: React.FC<{t: number}> = ({t}) => {
  const to = L(6) - 0.1;
  return (
    <Pond t={t} shots={[[L(5) - 1, 640, 800, 1.75], [wd(5, 'छोटा-सा'), 760, 800, 1.7], [wd(5, 'एक', 2) - 0.1, 940, 690, 1.3], [FISH3, 1000, 640, 1.22], [L(6), 1040, 640, 1.22]]}>
      <Tag t={t} at={[wd(5, 'एक', 2) - 0.05, to]} n={1} p={head('cat', t)} />
      <Tag t={t} at={[wd(5, 'दो') - 0.05, to]} n={2} p={head('dog', t)} />
      <Tag t={t} at={[wd(5, 'तीन') - 0.05, to]} n={3} p={head('chick', t)} />
    </Pond>
  );
};
const S6: React.FC<{t: number}> = ({t}) => {
  const [x, y] = head('cat', t), home = wd(6, 'घर');
  return (
    <Pond t={t} knocks={[chA + 0.36]} shots={[[L(6) - 1, 900, 680, 1.3], [chA, 840, 680, 1.35], [wd(6, 'दो') - 0.1, 940, 600, 1.2], [stuckDog - 0.3, 960, 600, 1.2], [stuckDog + 0.3, 1240, 540, 1.7], [dogHome, 1260, 540, 1.7], [home, 1450, 560, 1.9], [LE(6), 1480, 560, 2], [L(7), 1470, 560, 1.95]]}>
      <Tag t={t} at={[wd(6, 'दो') - 0.05, stuckDog + 0.3]} n={2} p={[x + 104, y - 14]} pair />
      <Tag t={t} at={[wd(6, 'एक') - 0.05, stuckDog + 0.3]} n={1} p={head('dog', t)} />
      {t > home && <Puffs t={t} at={[home, LE(6) - 0.5]} x={1610} y={480} text="heart" c="#ef5b8a" size={44} />}
    </Pond>
  );
};
const S7: React.FC<{t: number}> = ({t}) => {
  const milk = wd(7, 'दूध');
  return (
    <Pond t={t} knocks={[chB + 0.36]} shots={[[L(7) - 1, 960, 690, 1.3], [chB, 1040, 680, 1.3], [chB + 0.5, 960, 600, 1.22], [stuckCat - 0.1, 900, 600, 1.25], [stuckCat + 0.5, 690, 540, 1.7], [catMilk, 680, 540, 1.7], [milk, 500, 560, 1.9], [L(8), 500, 560, 2]]}>
      {t > milk && <Puffs t={t} at={[milk, LE(7) - 0.5]} x={372} y={500} text="heart" c="#ef5b8a" size={44} />}
    </Pond>
  );
};
const S8: React.FC<{t: number}> = ({t}) => {
  const where = wd(8, 'तीसरा'),
    ring = (r: number, a: number, b: number) => {
      if (t < a || t > b) return null;
      const [x, y] = seat(r, t), k = pr(t, a, a + 0.25, back) * (1 - pr(t, b - 0.15, b));
      return <g key={a} transform={`translate(${x} ${y - 78}) scale(${Math.max(0.001, k)})`}><ellipse rx={62} ry={84} fill="#fff6b8" fillOpacity={0.55} stroke="#ff9a2e" strokeWidth={8} strokeDasharray="24 15" strokeDashoffset={-t * 40} /></g>;
    };
  return (
    <Pond t={t} shots={[[L(8) - 1, 1080, 700, 1.45], [wd(8, 'रुको') - 0.2, 1040, 740, 1.6], [wd(8, 'रुको') + 0.3, 970, 650, 1.25], [ask, 960, 660, 1.3], [LE(8), 960, 670, 1.4], [L(9), 960, 680, 1.5]]}>
      {ring(-NEXT, where, where + 0.7)}
      {ring(NEXT, where + 0.75, where + 1.5)}
      {ring(-NEXT, LE(8) + 0.35, LE(8) + 0.85)}
      {ring(NEXT, LE(8) + 0.9, LE(8) + 1.4)}
      <Say t={t} at={[wd(8, 'कहाँ'), L(9) - 0.1]} x={960} y={575} to={[957, 840]} think text="?" size={100} />
    </Pond>
  );
};
const S9: React.FC<{t: number}> = ({t}) => {
  const a = wd(9, 'बोला') + 0.35, to = goes + 1.1, one = (n: number) => wd(9, 'एक', n) - 0.05;
  return (
    <Pond t={t} knocks={[chM]} shots={[[L(9) - 1, 960, 700, 1.5], [chM, 960, 650, 1.6], [one(1), 940, 600, 1.25], [one(3), 960, 600, 1.25], [one(3) + 0.5, 960, 620, 1.45], [wd(9, 'बोला'), 960, 620, 1.5], [a, 960, 600, 1.25], [L(10), 960, 600, 1.2]]}>
      {t > chM && t < chM + 0.7 && [...Array(10)].map((_, i) => <path key={i} transform={`translate(${PX} ${PY - 90}) rotate(${i * 36})`} d={`M0 ${-110 - (t - chM) * 130}v-34`} stroke="#ffb000" strokeWidth={11} strokeLinecap="round" opacity={1 - (t - chM) / 0.7} />)}
      <Tag t={t} at={[one(1), a]} n={1} p={head('cat', t)} />
      <Tag t={t} at={[one(2), a]} n={1} p={head('dog', t)} />
      <Tag t={t} at={[one(3), a]} n={1} p={head('chick', t)} />
      <Tag t={t} at={[one(4), to]} n={1} p={head('cat', t)} />
      <Tag t={t} at={[wd(9, 'दो') - 0.05, to]} n={2} p={head('dog', t)} />
      <Tag t={t} at={[wd(9, 'तीन') - 0.05, to]} n={3} p={head('chick', t)} />
    </Pond>
  );
};
const S10: React.FC<{t: number}> = ({t}) => (
  <Pond t={t} shots={[[L(10) - 1, 960, 640, 1.7], [king, 960, 620, 1.75], [nodL - 0.3, 960, 610, 1.25], [still, 980, 610, 1.25], [fish + 0.3, 1200, 690, 1.35], [wd(10, 'मछली'), 1420, 760, 1.6], [wd(10, 'मैं'), 1440, 760, 1.65], [LE(10), 1380, 720, 1.45], [END, 1215, 650, 1.22], [END + 5, 1222, 655, 1.26]]}>
    <Petals t={t} a={king} x={960} y={560} n={26} />
    <Say t={t} at={[wd(10, 'चार') - 0.05, END - 0.1]} x={1800} y={600} to={[1722, 772]} text="चार?" size={84} />
  </Pond>
);

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, k: 'cut'},
  {C: S2, k: 'cut'},
  {C: S3, from: ['#ffc23d', 400, 760]},
  {C: S4, k: 'cut'},
  {C: S5, from: ['#4fb4ea', 500, 800]},
  {C: S6, k: 'cut'},
  {C: S7, k: 'cut'},
  {C: S8, k: 'cut'},
  {C: S9, k: 'zoom', from: ['#ffc23d', 960, 700]},
  {C: S10, from: ['#f58bbd', 960, 600]},
];
