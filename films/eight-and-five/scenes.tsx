// "Can You Add 8 and 5 Without Starting From One?" One farm, two nests. Everything in the nests is worked out from t,
// so the eggs, their numbers and the chicks are the same in every scene.
import React from 'react';
import {L, LE, back, cl, fontFamily, mix, pr, sn, wd, type Scene} from '@kit';
import {Act, Animal, Near, Petals, Puffs, Say, Stage, Stones, Who, Word, ease, stones, tall} from '@class1';
import {Placed, move, type Track} from '../../src/class1/move';
import {Art} from '../../src/class1/pics';

const H = 620, // a grown-up; the children are two thirds of it
  TOP = 735, // the top of the straw bales
  BIG = 545,
  HEN = 880,
  SMALL = 1225,
  ARM = tall('tara', H) * 0.47, // from the feet to the pointing finger
  INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 4.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

// ---- the moments of the story
const one = wd(2, 'One'), two = wd(2, 'two'), three = wd(2, 'three'), seven = wd(2, 'seven'), wakes = wd(3, 'wakes'), again = wd(3, 'again'), wait = wd(4, 'Wait'), flag = wd(4, 'eight'),
  wrong = wd(5, 'Eight'), taken = wd(5, 'taken'), crack = L(8), come = wd(8, 'come'), twelve = wd(8, 'twelve'), eleven = wd(8, 'eleven'), third = wd(9, 'One'), goes = wd(9, 'back'), ten = wd(10, 'Ten'), off = wd(10, 'walking');
const PEEP = LE(10) + 0.5, // the hen opens one eye
  YAWN = PEEP + 1.5;

// ---- where the eggs lie: 8 in two rows of four, 5 in one row
const bigEgg = (i: number): [number, number] => (i < 4 ? [BIG - 129 + i * 74, TOP - 12] : [BIG - 93 + (i - 4) * 74, TOP - 60]);
const smallEgg = (i: number): [number, number] => [SMALL - 148 + i * 74, TOP - 12];
/** when the numbers 9 to 13 land on the small nest */
const said = [wd(6, 'nine'), wd(6, 'ten'), wd(6, 'eleven'), wd(6, 'twelve'), wd(6, 'thirteen')];
/** [it breaks, the chick looks out, the chick hops out] for the eggs that hatch: 13, 12, then 11 */
const HATCH: Record<number, [number, number, number]> = {4: [crack, come, twelve], 3: [crack + 0.35, come + 0.35, eleven], 2: [wd(9, 'Crack'), third, goes]};
/** Tara's two slow counts from one */
const COUNTS = [
  {at: [one, two, three, three + 0.27, three + 0.5, three + 0.7, seven], end: wakes},
  {at: [again - 0.1, again + 0.35, again + 0.75, again + 1.15, again + 1.55], end: wait},
];

const Num: React.FC<{t: number; a: number; x: number; y: number; text: string; s?: number; c?: string}> = ({t, a, x, y, text, s = 36, c = '#e8333f'}) =>
  t < a ? null : (
    <text transform={`translate(${x} ${y}) scale(${Math.max(0.01, pr(t, a, a + 0.3, back)) * (1 + 0.5 * (1 - pr(t, a + 0.2, a + 0.6)))})`} fontFamily={fontFamily} fontWeight={800} fontSize={s} textAnchor="middle" fill={c} stroke="#fff" strokeWidth={s * 0.2} strokeLinejoin="round" paintOrder="stroke">{text}</text>
  );
const EGG = 'M0 -80C28 -80 35 -38 33 -26C31 -8 16 0 0 0C-16 0 -31 -8 -33 -26C-35 -38 -28 -80 0 -80Z';
const ZIG = 'M-33 -28L-21 -20L-11 -32L1 -19L12 -31L22 -20L33 -28';
const Egg: React.FC<{t: number; x: number; y: number; hop?: number[]; rock?: number; broken?: number; c?: string}> = ({t, x, y, hop, rock = 0, broken = 0, c = '#fff3dc'}) => (
  <Act t={t} x={x} y={y} w={66} h={80} hop={hop} high={24} a={rock} shade={0}>
    <path d={EGG} fill={c} {...K} />
    <path d="M-18 -50Q-16 -64 -7 -69" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" />
    {broken > 0 && <path d={ZIG} fill="none" {...K} strokeWidth={3.5} pathLength={1} strokeDasharray={`${broken} 2`} />}
  </Act>
);
const Cup: React.FC = () => <path d="M-33 -28L-21 -20L-11 -32L1 -19L12 -31L22 -20L33 -28C31 -8 16 0 0 0C-16 0 -31 -8 -33 -28Z" fill="#fff3dc" {...K} />;
const Lid: React.FC = () => <path d="M-33 0L-21 8L-11 -4L1 9L12 -3L22 8L33 0C33 -24 24 -46 0 -46C-24 -46 -33 -24 -33 0Z" fill="#fff3dc" {...K} />;

/** straw sticking out along a line, always the same straws */
const Straw: React.FC<{w: number; y: number; n: number; l?: number}> = ({w, y, n, l = 20}) => (
  <path d={[...Array(n)].map((_, i) => `M${-w / 2 + (w * i) / (n - 1)} ${y + ((i * 7) % 5) * 2}l${((i * 11) % 7) * 5 - 15} ${-l * 0.4 + ((i * 5) % 9) * 2.4}`).join('')} stroke="#b9781f" strokeWidth={4} strokeLinecap="round" fill="none" />
);
const Bale: React.FC<{x: number; w: number}> = ({x, w}) => (
  <g transform={`translate(${x} 940)`}>
    <ellipse cy={2} rx={w * 0.55} ry={20} fill="#2b2352" opacity={0.18} />
    <rect x={-w / 2} y={TOP - 940} width={w} height={940 - TOP} rx={18} fill="#efc14d" {...K} />
    <rect x={-w / 2 + 5} y={TOP - 937} width={w - 10} height={42} rx={14} fill="#ffdf85" />
    <Straw w={w - 50} y={-130} n={Math.round(w / 24)} /><Straw w={w - 60} y={-80} n={Math.round(w / 21)} /><Straw w={w - 40} y={-30} n={Math.round(w / 24)} />
    {[-0.27, 0.27].map((k) => <path key={k} d={`M${w * k} ${TOP - 938}V-3`} stroke="#c2553f" strokeWidth={9} />)}
  </g>
);
const Rim: React.FC<{x: number; w: number; behind?: boolean}> = ({x, w, behind}) =>
  behind ? (
    <ellipse cx={x} cy={TOP - 18} rx={w / 2} ry={30} fill="#a86a22" {...K} />
  ) : (
    <g transform={`translate(${x} ${TOP})`}>
      <path d={`M${-w / 2} -20Q0 14 ${w / 2} -20Q${w / 2 - 6} 20 ${w / 2 - 50} 24H${-w / 2 + 50}Q${-w / 2 + 6} 20 ${-w / 2} -20Z`} fill="#dd9d3a" {...K} />
      <Straw w={w - 70} y={12} n={Math.round(w / 15)} l={26} />
    </g>
  );

/** an eyelid over a painted eye: q = how far it is shut */
const Shut: React.FC<{x: number; y: number; rx: number; ry: number; q: number; c: string}> = ({x, y, rx, ry, q, c}) => {
  if (q < 0.03) return null;
  const end = Math.acos(1 - 2 * Math.min(0.999, q)),
    px = Math.sin(end) * rx,
    py = -Math.cos(end) * ry,
    sag = 12 * q;
  return (
    <g transform={`translate(${x} ${y})`}>
      {q > 0.97 ? <ellipse rx={rx} ry={ry} fill={c} /> : <path d={`M${-px} ${py}A${rx} ${ry} 0 ${q > 0.5 ? 1 : 0} 1 ${px} ${py}Q0 ${py + sag} ${-px} ${py}Z`} fill={c} />}
      <path d={q > 0.97 ? `M${-rx * 0.95} 0Q0 ${ry * 0.85} ${rx * 0.95} 0` : `M${-px} ${py}Q0 ${py + sag} ${px} ${py}`} stroke="#4a1a16" strokeWidth={5.5} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** the hen: she looks right with her sleepy eye and left with the one that is awake, until both are shut */
const LID: [number, number][] = [
  [0, 1], [wd(0, 'But'), 0], [wd(1, 'five') - 0.1, 1], [wd(1, 'Be') - 0.1, 0.12], [one, 0.3], [two, 0.45], [three, 0.62], [three + 0.4, 0.82], [seven, 1], [wakes, 0], [again + 0.4, 0.4], [again + 1, 1],
  [wait, 0.35], [wd(4, 'Start'), 0.15], [L(5), 0.5], [L(5) + 1.9, 1], [wd(5, 'opens') + 0.1, 0], [L(6), 0.25], [said[2], 0.5], [wd(7, 'still'), 0.3], [wd(7, 'both'), 1], [PEEP, 0], [YAWN, 0.6], [YAWN + 0.9, 1],
];
const TURN: [number, boolean][] = [[0, false], [wd(0, 'But') - 0.1, true], [wd(1, 'five') - 0.1, false], [wd(1, 'Be') - 0.1, true], [L(5) + 1, false], [wd(7, 'eyes') + 0.05, true]];
const TALK: [number, number][] = [[wd(0, 'how'), LE(0)], [wd(1, 'Be'), wd(1, 'quick') + 0.5], [wd(1, 'I'), wd(1, 'one')], [wd(3, 'Well'), wd(3, 'many') + 0.4], [wd(5, 'Eight', 2), LE(5)]];
const beak = (t: number) => {
  const y1 = wd(1, 'yawn'), y2 = wd(7, 'yawn'), up = (a: number, b: number) => pr(t, a, a + 0.25) * (1 - pr(t, b - 0.25, b));
  return Math.max(...TALK.map(([a, b]) => (t > a && t < b ? 0.18 + 0.3 * Math.abs(Math.sin(t * 13)) : 0)), up(y1 - 0.1, y1 + 0.75), 0.8 * up(y2 - 0.1, y2 + 0.45), 1.1 * up(YAWN, YAWN + 1.2));
};
const Hen: React.FC<{t: number}> = ({t}) => {
  const h = 236, w = (h * 780) / 830, k = w / 780, o = beak(t),
    nap = ease(LID, t, 0.35),
    a = (38 + 30 * Math.min(1, o)) * (Math.PI / 180) * Math.min(1, o + 0.1);
  const m = move({t, x: HEN, y: TOP + 34 + nap * 8, flip: TURN, hop: [wd(0, 'must'), wakes, wd(7, 'thirteen')], high: 34, a: 0}, h, w, 'waddle');
  m.rot += (m.face < 0 ? -1 : 1) * (nap * 5 + sn(t, 3.2) * nap * 1.6 - Math.min(1, o) * (o > 0.6 ? 9 : 0));
  m.sy *= 1 + (o > 0.6 ? 0.07 * o : 0);
  return (
    <Placed m={m} H={h} W={w} shade={0} id="hen">
      <g transform={`scale(${k}) translate(-390 -818)`}>
        <Art id="hen" w={780} />
        <Shut x={489} y={160} rx={24} ry={29} q={nap} c="#e2675d" />
        {o > 0.06 && (
          <g {...K} strokeWidth={6}>
            <path d={`M515 196L588 206L${515 + Math.cos(a) * 62} ${200 + Math.sin(a) * 68}Z`} fill="#8e2430" />
            <path d={`M513 196L${515 + Math.cos(a) * 66} ${200 + Math.sin(a) * 72}Q${500 + Math.cos(a + 0.5) * 50} ${200 + Math.sin(a + 0.5) * 66} 513 196Z`} fill="#f0b02f" />
          </g>
        )}
      </g>
    </Placed>
  );
};
/** the goat at the front, who would like to help but is tired */
const Goat: React.FC<{t: number}> = ({t}) => {
  const q = ease([[0, 0.1], [again + 0.6, 0.5], [wd(3, 'asleep') - 0.1, 1], [wd(5, 'taken'), 0.5], [L(6) + 0.6, 1], [crack, 0], [wd(8, 'whisper'), 0.3], [third - 0.7, 0], [off + 1, 0.4], [YAWN + 0.6, 1]], t, 0.5),
    h = 320, w = (h * 787) / 841, k = w / 787;
  const m = move({t, x: 1650, y: 1052, flip: true, hop: [crack + 0.05, third - 0.65], high: 26}, h, w, 'waddle');
  m.rot -= q * 5 + q * sn(t, 3.6) * 1.5;
  m.sy *= 1 - q * 0.05;
  const chew = (1 - q) * Math.abs(sn(t, 0.5)) * 6;
  return (
    <Placed m={m} H={h} W={w} id="goat">
      <g transform={`scale(${k}) translate(-393 -828)`}>
        <Art id="goat" w={787} />
        <Shut x={549} y={233} rx={39} ry={34} q={q} c="#f1e8da" /><Shut x={692} y={227} rx={11} ry={26} q={q} c="#eadfce" />
        <g stroke="#c98a24" strokeWidth={8} strokeLinecap="round" fill="none" transform={`translate(0 ${chew})`}><path d="M676 340l62 26M672 346l44 44M682 336l70 2" /></g>
      </g>
    </Placed>
  );
};

/** the three chicks: out of the egg, down to the grass, and away */
const SPOT: Record<number, number> = {4: 1190, 3: 1300, 2: 1410}; // the first one out leads
const lead = (t: number) => (t < PEEP + 0.15 ? mix(0, -560, pr(t, off - 0.9, PEEP + 0.15, (q) => q)) : mix(-560, -800, pr(t, YAWN + 1.3, YAWN + 3.6, (q) => q)));
const Chick: React.FC<{t: number; i: number}> = ({t, i}) => {
  const [, out, hop] = HATCH[i],
    [x0, y0] = smallEgg(i), q = pr(t, hop, hop + 0.6, (v) => v), walking = (t > off - 0.9 && t < PEEP + 0.15) || t > YAWN + 1.3,
    x = mix(x0, SPOT[i], q) + lead(t), d = (SPOT[i] + lead(t)) / 26, slip = i === 2 ? pr(t, PEEP + 0.15, PEEP + 0.5, back) * (1 - pr(t, YAWN + 1.1, YAWN + 1.4)) : 0;
  if (t < out) return null;
  const up = pr(t, out, out + 0.35, back),
    y = (q > 0 ? mix(y0 - 2, 1024, q) - 190 * 4 * q * (1 - q) * 0.6 : y0 + 30 - 48 * up) - (walking ? Math.abs(Math.sin(d)) * 9 : 0), s = 0.84 + 0.16 * q;
  return (
    <g>
      <Animal t={t} id="chick" x={x} y={y} s={s} a={walking ? Math.sin(d) * 7 : q > 0 && q < 1 ? -14 : sn(t, 2.2, i * 0.3) * 3} shade={q > 0.9 ? 0.9 : 0} shake={i === 2 ? [PEEP + 0.15] : undefined} />
      <g transform={`translate(${x + (walking ? Math.sin(d) * 12 : 0)} ${y - 90 * s + slip * 38}) rotate(${sn(t, 1.9, i * 0.4) * 5 + (i - 3) * 9 * (1 - slip)}) scale(0.82)`}><Lid /></g>
      {t < PEEP && [0, 1].map((k) => <Num key={k} t={t} a={wd(10, 'six') + ((4 - i) * 2 + k) * 0.17} x={x - 15 + k * 30} y={1056} text={`${(4 - i) * 2 + k + 1}`} s={25} />)}
    </g>
  );
};

/** both nests with everything that lies in them at this moment */
const Nests: React.FC<{t: number}> = ({t}) => {
  const mine = wd(1, 'Eight'), five = wd(1, 'five'), zip = (i: number) => pr(t, flag - 0.5 + i * 0.05, flag + 0.15 + i * 0.05);
  const restless = (i: number) => (i === 4 ? Math.max(0, Math.sin(t * 0.9 + 0.6)) ** 6 : i === 3 && t > L(7) ? Math.max(0, Math.sin(t * 1.1)) ** 6 : 0) * Math.sin(t * 24) * 7;
  const label = t < flag ? COUNTS.find((c) => t >= c.at[0] - 0.1 && t < c.end + 0.5) : undefined;
  return (
    <g>
      <Rim x={BIG} w={350} behind />
      {t > flag && <path d={`M${BIG} 690V560`} stroke="#9a6a3c" strokeWidth={9} strokeLinecap="round" opacity={pr(t, flag, flag + 0.2)} />}
      {[4, 5, 6, 7, 0, 1, 2, 3].map((i) => {
        const [x, y] = bigEgg(i), hops = [mine + i * 0.05, ten + i * 0.05, ...COUNTS.flatMap((c) => (c.at[i] ? [c.at[i] - 0.1] : []))];
        return <Egg key={i} t={t} x={x} y={y} hop={hops} />;
      })}
      {label && label.at.map((a, i) => {
        const gone = pr(t, label.end, label.end + 0.5), [x, y] = bigEgg(i);
        return <g key={i} opacity={1 - gone} transform={`translate(${-gone * 160} ${-gone * (60 + i * 14)})`}><Num t={t} a={a} x={x} y={y - 34 - (i > 3 ? 12 : 0)} text={`${i + 1}`} /></g>;
      })}
      <Rim x={BIG} w={350} />
      {/* the whole nest becomes one number, and that number stays */}
      {t > flag - 0.5 && [...Array(8)].map((_, i) => zip(i) < 1 && <circle key={i} cx={mix(bigEgg(i)[0], BIG, zip(i))} cy={mix(bigEgg(i)[1] - 40, 530, zip(i))} r={13} fill="#ffd23a" stroke="#fff" strokeWidth={5} />)}
      <Word t={t} text="8" tile="card" tileC="#ffd23a" x={BIG} y={588} size={92} show={flag + 0.05} hop={[wd(4, 'eight', 2), taken, wd(7, 'Eight')]} high={30} shake={taken} />
      <Rim x={SMALL} w={420} behind />
      {[0, 1, 2, 3, 4].map((i) => {
        const [x, y] = smallEgg(i), h = HATCH[i], dead = h && t > h[1];
        if (dead) return null;
        const broken = i === 4 ? cl(ease([[0, 0.12], [L(2), 0.2], [L(4), 0.3], [L(6), 0.42], [L(7), 0.6], [crack, 1]], t, 0.3)) : i === 3 ? ease([[0, 0], [L(7) + 1, 0.4], [crack + 0.35, 1]], t, 0.3) : i === 2 ? ease([[0, 0], [twelve, 0.3], [h![0], 1]], t, 0.3) : 0;
        const hop = [five + i * 0.07, ten + 0.42 + i * 0.07, said[i] - 0.1, ...(i === 0 ? [wrong - 0.1, wd(6, 'nine', 2) - 0.1] : [])];
        return <Egg key={i} t={t} x={x} y={y} hop={hop} rock={restless(i) + (h && t > h[0] ? Math.sin(t * 40) * 6 : 0)} broken={broken} />;
      })}
      {[2, 3, 4].map((i) => t < HATCH[i][2] && <Chick key={i} t={t} i={i} />)}
      {[2, 3, 4].map((i) => t > HATCH[i][1] && t < HATCH[i][2] + 0.25 && <g key={i} transform={`translate(${smallEgg(i).join(' ')}) scale(${1 - pr(t, HATCH[i][2], HATCH[i][2] + 0.25)})`}><Cup /></g>)}
      <Rim x={SMALL} w={420} />
      {said.map((a, i) => t < (HATCH[i]?.[2] ?? 999) && <Num key={i} t={t} a={i === 0 && t > wd(6, 'nine', 2) ? wd(6, 'nine', 2) : a} x={smallEgg(i)[0]} y={t > (HATCH[i]?.[1] ?? 999) ? TOP + 14 : TOP - 50} text={`${9 + i}`} s={40} />)}
      {t > wrong && t < taken + 0.9 && (
        <g transform={`translate(0 ${pr(t, taken + 0.1, taken + 0.8, (q) => q * q) * 330}) rotate(${pr(t, taken + 0.1, taken + 0.8) * 50} ${smallEgg(0)[0]} 680)`} opacity={1 - pr(t, taken + 0.5, taken + 0.9)}>
          <Num t={t} a={wrong} x={smallEgg(0)[0]} y={TOP - 48} text="8" s={46} c="#6d7488" />
        </g>
      )}
    </g>
  );
};

// ---- the children. Both stand behind the bales; x follows the egg they are counting
const tap = (c: {at: number[]}, t: number) => Math.min(ease([[0, bigEgg(0)[0]], ...c.at.slice(1).map((a, i) => [a - 0.18, bigEgg(i + 1)[0]] as [number, number])], t, 0.18) - ARM, 300);
const Tara: React.FC<{t: number}> = ({t}) => {
  const q = wd(8, 'Count'), SIDE = 1090, c = t < wakes ? COUNTS[0] : COUNTS[1], counting = (t > L(2) + 1 && t < seven + 0.9) || (t > again - 0.5 && t < wait),
    path: [number, number][] = t < L(2) ? [[wd(0, 'she') - 0.2, 60], [wd(0, 'how') + 0.2, 300]] : t < L(2) + 1.05 ? [[L(2), 300], [L(2) + 0.9, bigEgg(0)[0] - ARM]] : [[q - 0.1, 320], [wd(8, 'Tara') - 0.05, SIDE]];
  const x = t < wait ? tap(c, t) : ease([[0, 300], [wait, 320]], t, 0.4);
  return (
    <Who t={t} name="tara" {...(t < L(2) + 1.05 || t > q - 0.1 ? {walk: path} : {x})} y={930} shade={0}
      pose={[[0, 'stand'], [L(2) + 1, 'point'], [seven + 0.9, 'stand'], [wakes, 'shock'], [wd(3, 'many') + 0.3, 'point'], [wait, 'reach'], [wd(4, 'This'), 'point'], [wd(4, 'Start'), 'stand'], [wd(4, 'count'), 'point'], [L(5), 'stand'], [L(6), 'point'], [wd(7, 'thirteen'), 'cheer'], [wd(7, 'still'), 'stand'], [crack, 'shock'], [wd(8, 'Out') + 0.3, 'stand'], [wd(9, 'How'), 'think'], [ten, 'cheer'], [wd(10, 'And'), 'stand'], [PEEP, 'shock'], [YAWN + 0.8, 'stand']]}
      mood={[[0, 'calm'], [wd(0, 'eggs'), 'happy'], [wd(1, 'one'), 'worry'], [L(2), 'calm'], [seven + 0.5, 'worry'], [wakes, 'shock'], [again, 'worry'], [wait, 'wow'], [wd(4, 'This'), 'happy'], [wd(4, 'Start'), 'proud'], [wd(4, 'count'), 'happy'], [wrong, 'wow'], [taken, 'laugh'], [L(6), 'happy'], [wd(7, 'thirteen'), 'laugh'], [wd(7, 'still'), 'happy'], [crack, 'shock'], [wd(8, 'two'), 'wow'], [wd(8, 'No'), 'sly'], [twelve, 'happy'], [L(9), 'shock'], [third, 'wow'], [wd(9, 'How'), 'think'], [ten, 'laugh'], [wd(10, 'And'), 'happy'], [PEEP, 'shock'], [YAWN + 0.8, 'sly']]}
      look={[[0, [HEN, 600]], [L(2), 'right'], [seven + 0.3, [HEN, 600]], [again - 0.4, 'right'], [wait, 'me'], [wd(4, 'This'), [BIG, 560]], [wd(4, 'count'), 'right'], [L(7), 'right'], [wd(7, 'The'), [HEN, 600]], [crack, [1370, 660]], [wd(8, 'counts'), 'me'], [wd(8, 'twelve') - 0.1, [1370, 800]], [L(9), [1230, 660]], [wd(9, 'How'), 'me'], [wd(10, 'And'), 'down'], [off, [700, 1000]], [PEEP, [HEN, 600]], [YAWN + 0.8, 'left']]}
      talk={[[one, three + 0.4], [wait, wait + 0.5], [wd(4, 'This'), LE(4)], [wd(8, 'Thirteen'), LE(8)]]}
      hop={counting ? undefined : [wd(4, 'on')]} flip={t > wd(8, 'Tara') ? [[0, false], [off + 0.6, true]] : false} />
  );
};
const Kabir: React.FC<{t: number}> = ({t}) => {
  const IN = wd(5, 'He') - 0.1, at = (i: number) => smallEgg(i)[0] + ARM;
  if (t < IN) return null;
  return (
    <Who t={t} name="kabir" {...(t < IN + 1.3 ? {walk: [[IN, 1800], [IN + 1.2, at(0)]] as [number, number][]} : {x: ease([[0, at(0)], ...said.slice(1).map((a, i) => [a - 0.42, at(i + 1)] as [number, number]), [L(7), at(4) - 40]], t, 0.4)})} y={930} shade={0} flip={t > IN + 1.2}
      pose={[[0, 'point'], [taken, 'think'], [L(6) + 0.3, 'point'], [wd(7, 'thirteen'), 'cheer'], [wd(7, 'still'), 'stand'], [crack + 0.4, 'think'], [twelve, 'point'], [L(9) + 0.3, 'stand'], [wd(9, 'How'), 'think'], [ten, 'cheer'], [wd(10, 'And'), 'point'], [PEEP, 'stand']]}
      mood={[[0, 'laugh'], [wd(5, 'taps'), 'happy'], [wrong, 'proud'], [wd(5, 'opens') + 0.3, 'wow'], [taken, 'worry'], [L(6), 'think'], [said[0], 'happy'], [said[4], 'laugh'], [wd(7, 'still'), 'happy'], [crack, 'shock'], [wd(8, 'two'), 'laugh'], [wd(8, 'whisper'), 'sly'], [L(9), 'shock'], [third, 'laugh'], [wd(9, 'How'), 'think'], [ten, 'laugh'], [wd(10, 'And'), 'happy'], [PEEP, 'shock'], [YAWN + 0.8, 'laugh']]}
      look={[[0, 'right'], [wd(5, 'opens') + 0.3, [HEN, 600]], [L(6), [1080, 680]], [L(7), 'me'], [wd(7, 'The'), [HEN, 600]], [crack, [1370, 660]], [wd(9, 'How'), 'me'], [wd(10, 'And'), [900, 1000]], [PEEP, [HEN, 600]]]}
      talk={[[wrong, wrong + 0.5], [wd(6, 'nine', 2), LE(6)]]} hop={[wrong - 0.4, ...said.slice(1).map((a) => a - 0.46)]} high={46} />
  );
};

type Shots = [number, number, number, number][];
const Farm: React.FC<{t: number; shots: Shots; knocks?: number[]; children?: React.ReactNode}> = ({t, shots, knocks, children}) => (
  <Stage t={t} place="farm_field" h={H} shots={shots} knocks={knocks} front={<Near t={t} kind="flowers" side="left" />}>
    <Tara t={t} />
    <Kabir t={t} />
    <Bale x={BIG} w={392} /><Bale x={SMALL} w={440} />
    <Rim x={HEN} w={232} behind />
    <Hen t={t} />
    <Bale x={HEN} w={220} />
    <Rim x={HEN} w={232} />
    <Nests t={t} />
    {[2, 3, 4].map((i) => t >= HATCH[i][2] && <Chick key={i} t={t} i={i} />)}
    <Goat t={t} />
    {children}
  </Stage>
);
/** Z Z Z over the hen */
const Zzz: React.FC<{t: number; at: [number, number]; right?: boolean}> = ({t, at, right}) => <Puffs t={t} at={at} x={right ? 960 : 790} y={530} size={50} />;

const S0: React.FC<{t: number}> = ({t}) => {
  const but = wd(0, 'But'), eggs = wd(0, 'eggs');
  return (
    <Farm t={t} shots={[[0, 950, 620, 2.1], [but - 0.3, 930, 600, 2.3], [but + 1, 780, 640, 1.75], [eggs - 0.3, 850, 680, 1.3], [L(1), 860, 680, 1.28]]}>
      <Zzz t={t} at={[0.1, but - 1.6]} right />
      <Say t={t} at={[wd(0, 'how'), LE(0) + 0.4]} x={1040} y={440} to={[880, 540]} text="How many?" size={60} />
    </Farm>
  );
};
const S1: React.FC<{t: number}> = ({t}) => {
  const five = wd(1, 'five'), be = wd(1, 'Be'), yawn = wd(1, 'yawn');
  return <Farm t={t} shots={[[L(1) - 1, 860, 680, 1.28], [L(1) + 0.3, 620, 670, 1.75], [five - 0.2, 680, 670, 1.7], [five + 0.5, 1190, 680, 1.7], [be - 0.2, 1120, 680, 1.65], [be + 0.5, 850, 630, 1.8], [yawn, 840, 600, 2.2], [L(2), 700, 640, 1.7]]} />;
};
const S2: React.FC<{t: number}> = ({t}) => {
  return (
    <Farm t={t} shots={[[L(2) - 1, 700, 640, 1.7], [one, 560, 650, 1.75], [three, 620, 650, 1.65], [seven, 740, 640, 1.6], [LE(2), 840, 590, 2.1], [L(3), 820, 600, 1.9]]}>
      <Zzz t={t} at={[seven + 0.2, L(3) - 0.9]} />
    </Farm>
  );
};
const S3: React.FC<{t: number}> = ({t}) => {
  const goat = wd(3, 'Now');
  return (
    <Farm t={t} knocks={[wakes + 0.5]} shots={[[L(3) - 1, 820, 600, 1.9], [wakes + 0.2, 760, 620, 1.5], [again, 660, 650, 1.6], [goat - 0.2, 760, 680, 1.5], [goat + 0.5, 1560, 820, 1.8], [L(4), 1570, 830, 2]]}>
      <Say t={t} at={[wd(3, 'Well'), wd(3, 'many') + 0.6]} x={1050} y={440} to={[890, 540]} text="How many?" size={60} />
      <Puffs t={t} at={[wd(3, 'asleep'), L(4) - 0.5]} x={1500} y={740} size={56} />
    </Farm>
  );
};
const S4: React.FC<{t: number}> = ({t}) => {
  const start = wd(4, 'Start'), on = wd(4, 'count');
  return <Farm t={t} shots={[[L(4) - 0.3, 480, 660, 1.8], [wd(4, 'This'), 500, 650, 1.75], [start, 540, 630, 1.9], [on - 0.3, 560, 630, 1.9], [on + 0.5, 1160, 670, 1.55], [L(5), 1180, 670, 1.6]]} />;
};
const road = stones({from: 1, to: 6, x: 420, w: 1080, y: 900});
const S5: React.FC<{t: number}> = ({t}) => {
  const cut = wd(5, 'He') - 0.15, a = L(5), eye = wd(5, 'opens');
  if (t < cut)
    return (
      <Stage t={t} place="hills" h={H} shots={[[a - 1, 760, 700, 1.3], [cut, 1050, 690, 1.45]]} front={<Near t={t} kind="grass" />}>
        <Stones t={t} line={road.line} lit={[[0, 2], [a + 0.5, 3], [a + 1.1, 4], [a + 1.7, 5]]} trail />
        <Who t={t} name="kabir" {...road.jump([[a - 0.5, 2], [a + 0.5, 3], [a + 1.1, 4], [a + 1.7, 5], [a + 2.6, 6]])} mood="laugh" talk={[a, cut]} shade={0} />
      </Stage>
    );
  return (
    <Farm t={t} shots={[[cut, 1180, 660, 1.4], [wrong - 0.2, 1130, 660, 1.8], [eye - 0.3, 1060, 650, 1.8], [eye + 0.4, 930, 600, 2.3], [wd(5, 'Eight', 2), 900, 610, 1.9], [taken, 860, 640, 1.5], [L(6), 960, 660, 1.5]]}>
      <Zzz t={t} at={[cut, eye - 1]} right />
    </Farm>
  );
};
const S6: React.FC<{t: number}> = ({t}) => <Farm t={t} shots={[[L(6) - 1, 960, 660, 1.5], [said[0], 1130, 660, 1.9], [wd(6, 'nine', 2), 1180, 650, 1.75], [said[4], 1260, 650, 1.7], [L(7), 1140, 640, 1.45]]} />;
const S7: React.FC<{t: number}> = ({t}) => {
  const both = wd(7, 'both'), sum: [string, string, number][] = [['8', 'Eight', 560], ['+', 'and', 700], ['5', 'five', 840], ['=', 'make', 980], ['13', 'thirteen', 1170]];
  return (
    <Farm t={t} knocks={[wd(7, 'thirteen') + 0.1]} shots={[[L(7) - 1, 1140, 640, 1.45], [L(7) + 0.3, 930, 560, 1.22], [wd(7, 'The'), 900, 560, 1.25], [wd(7, 'yawn'), 890, 590, 1.9], [both, 900, 590, 2.1], [L(8), 980, 620, 1.9]]}>
      {sum.map(([s, w, x]) => <Word key={s} t={t} text={s} tile={s === '+' || s === '=' ? undefined : 'card'} tileC={s === '8' ? '#ffd23a' : undefined} x={x} y={395} size={s === '13' ? 170 : 125} show={[wd(7, w), wd(7, 'The') + 0.2]} />)}
      <Petals t={t} a={wd(7, 'thirteen')} x={1170} y={380} n={22} />
      <Zzz t={t} at={[LE(7) + 0.1, L(8)]} />
    </Farm>
  );
};
/** the number above the nest goes back step by step */
const Score: React.FC<{t: number; text: Track<string>; show: number | [number, number]; hop?: number[]}> = ({t, text, show, hop}) => <Word t={t} text={text} tile="card" x={1225} y={500} size={104} show={show} hop={hop} high={26} />;
const S8: React.FC<{t: number}> = ({t}) => {
  const th = wd(8, 'Thirteen');
  return (
    <Farm t={t} knocks={[crack, crack + 0.35]} shots={[[L(8) - 0.3, 1330, 690, 2.1], [come, 1320, 680, 2], [wd(8, 'Count'), 1230, 660, 1.6], [wd(8, 'whisper'), 1190, 660, 1.6], [twelve, 1240, 710, 1.42], [L(9), 1240, 705, 1.44]]}>
      <Score t={t} text={[[0, '13'], [twelve, '12'], [eleven, '11']]} show={th} />
      <Puffs t={t} at={[crack + 0.1, crack + 0.5]} x={1370} y={650} text="!" c="#ef4f5f" size={60} />
    </Farm>
  );
};
const S9: React.FC<{t: number}> = ({t}) => {
  const ask = wd(9, 'How');
  return (
    <Farm t={t} knocks={[wd(9, 'Crack')]} shots={[[L(9) - 1, 1240, 705, 1.44], [third, 1225, 655, 1.75], [wd(9, 'From'), 1230, 660, 1.65], [goes, 1230, 710, 1.42], [ask, 1000, 690, 1.3], [L(10), 960, 680, 1.25]]}>
      <Score t={t} text={[[0, '11'], [ask, '?']]} show={0} hop={[wd(9, 'eleven'), LE(9) + 0.3, LE(9) + 1.1]} />
    </Farm>
  );
};
const S10: React.FC<{t: number}> = ({t}) => {
  const and = wd(10, 'And'), six = wd(10, 'six');
  return (
    <Farm t={t} shots={[[L(10) - 1, 960, 680, 1.25], [and - 0.3, 950, 690, 1.3], [off, 1180, 860, 1.55], [six, 980, 930, 2], [LE(10), 860, 930, 2], [PEEP, 800, 740, 1.55], [PEEP + 1, 810, 740, 1.55], [YAWN + 0.5, 830, 710, 1.6], [YAWN + 3, 760, 730, 1.45]]}>
      <Score t={t} text={[[0, '?'], [ten, '10']]} show={[0, off - 0.5]} hop={[ten]} />
      <Petals t={t} a={ten} x={1225} y={440} n={22} />
      <Zzz t={t} at={[and, off + 0.8]} />
      <Zzz t={t} at={[YAWN + 1.4, 99]} />
    </Farm>
  );
};

export const SCENES: Scene[] = [
  {C: S0}, {C: S1, k: 'cut'}, {C: S2, k: 'cut'}, {C: S3, k: 'cut'}, {C: S4, from: ['#ffc23d', 480, 560]}, {C: S5, from: ['#4fb4ea', 1160, 640]}, {C: S6, k: 'cut'}, {C: S7, k: 'cut'}, {C: S8, k: 'zoom'}, {C: S9, k: 'cut'}, {C: S10, k: 'cut'},
];
