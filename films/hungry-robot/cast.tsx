// The cast of this film. The robot, the girl and the places are painted (pictures.json);
// the robot's eyes and walking legs, all the food and the five helpers of the house are drawn here so that they can act.
import React from 'react';
import {Glow, Pic, Spark, back, blink, cl, ei, eo, fontFamily, makePeople, mix, pr, rnd, sn, type P, type Person} from '@kit';

export const NAVY = '#17344a', // the robot's own outline
  BARK = '#4b2a16', // the outline of food and wood
  CREAM = '#fdf8e3';
/** one colour for each helper, from the first scene to the last */
export const HUE = {light: '#f5a800', brick: '#dd5a3c', screw: '#1f9e93', broom: '#4f9a2c', water: '#2b86cf'};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** falls from h above and settles with two small bounces; lands at a + 0.3 */
export const drop = (t: number, a: number, h = 500) => {
  const q = t - a;
  if (q <= 0) return -h;
  if (q < 0.3) return -h * (1 - (q / 0.3) ** 2);
  if (q < 0.52) return -h * 0.09 * Math.sin(((q - 0.3) / 0.22) * Math.PI);
  if (q < 0.64) return -h * 0.03 * Math.sin(((q - 0.52) / 0.12) * Math.PI);
  return 0;
};
/** the squash that goes with it: 1 = normal height */
export const splat = (t: number, land: number, k = 0.22) => (t < land ? 1 : 1 - k * Math.exp(-(t - land) * 9) * Math.cos((t - land) * 24));
/** a throw from one point to another */
export const toss = (p: number, a: P, b: P, up: number): P => [mix(a[0], b[0], p), mix(a[1], b[1], p) - 4 * up * p * (1 - p)];

/* ---------- materials: put one <Paint/> in every scene ---------- */
const R: React.FC<{id: string; s: string[]; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.36, cy = 0.26, r = 0.9}) => (
  <radialGradient id={id} cx={cx} cy={cy} r={r}>
    {s.map((c, i) => (
      <stop key={i} offset={i / (s.length - 1)} stopColor={c} />
    ))}
  </radialGradient>
);
const G: React.FC<{id: string; s: string[]; h?: boolean}> = ({id, s, h}) => (
  <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>
    {s.map((c, i) => (
      <stop key={i} offset={i / (s.length - 1)} stopColor={c} />
    ))}
  </linearGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <R id="cPotato" s={['#f9dc9c', '#e3b264', '#b47a35']} />
    <R id="cOrange" s={['#ffd07a', '#ff9d2e', '#e26a0c']} />
    <R id="cBean" s={['#f08a72', '#b83a34', '#7c1d24']} />
    <R id="cEgg" s={['#ffffff', '#fff3de', '#e6c9a2']} />
    <R id="cAlmond" s={['#e8a565', '#b86f34', '#7d431b']} />
    <R id="cCashew" s={['#fffaea', '#f6e0b2', '#d9b272']} />
    <R id="cClay" s={['#f3a878', '#d2723f', '#98451f']} />
    <R id="cRoti" s={['#fbe3b0', '#eec283', '#cf9450']} r={0.75} />
    <R id="cTomato" s={['#ff9d84', '#ea4c38', '#a92820']} />
    <R id="cBulbOn" s={['#ffffff', '#fff2a2', '#ffc531']} cx={0.5} cy={0.42} r={0.68} />
    <R id="cBulbOff" s={['#ffffff', '#dcecf2', '#9dbccb']} />
    <R id="cDrop" s={['#e2f7ff', '#74c8f6', '#2b86cf']} />
    <R id="cDal" s={['#ffe98a', '#ffc928', '#eda20c']} cx={0.42} cy={0.35} r={0.8} />
    <R id="cCurd" s={['#ffffff', '#fffdf6', '#e3e6ea']} />
    <R id="cPlate" s={['#ffffff', '#fbfcfd', '#dfe8ee']} cx={0.45} cy={0.35} r={0.8} />
    <R id="cGerm" s={['#d9b8f2', '#a779d6', '#6d42a0']} />
    <R id="cSkin" s={['#dfa57a', '#cd8e62', '#b87a52']} cx={0.35} cy={0.35} r={0.95} />
    <G id="cBowl" s={['#7fc4ea', '#3f97cf', '#2a6fa5']} />
    <G id="cSteel" s={['#ffffff', '#d5e1e8', '#94aab8', '#dbe6ec']} />
    <G id="cBrass" s={['#fff0b0', '#e9b64a', '#a86f1c']} />
    <G id="cGhee" s={['#ffe88f', '#ffcf3d', '#f0a816']} />
    <G id="cLeaf" s={['#8fd257', '#4fa234', '#2f7a28']} />
    <G id="cLeaf2" s={['#a9dd68', '#66b43c', '#3c8a2c']} />
    <G id="cBrick" s={['#f58a66', '#e2623f', '#c14a2c']} />
    <G id="cScrew" h s={['#a9ece0', '#38b8aa', '#167b73']} />
    <G id="cFish" s={['#8ed3f0', '#4aa3d6', '#f4fafc']} />
    <G id="cWheat" s={['#ffe28a', '#eeb63c', '#c98a1c']} />
    <G id="cWood" h s={['#d49c62', '#b67a42', '#8f5a2c']} />
    <G id="cCarrot" h s={['#ffb45c', '#f5822a', '#cf5f14']} />
    <G id="cBanana" s={['#fff08a', '#ffd83a', '#e8ae18']} />
    <G id="cMetal" h s={['#eef5f8', '#c0d3dc', '#8fa9b7']} />
    <G id="cBlue" h s={['#6fbdea', '#4ca6da', '#3785b6']} />
    <G id="cRed" s={['#ff9a84', '#ee5f4c', '#c73f33']} />
    <G id="cStream" s={['#b8ebff', '#6cc6f4', '#3d9fe0']} />
  </defs>
);

/* ---------- lettering ---------- */
export const tw = (q: string, s: number) => [...q].reduce((n, c) => n + (/[MWmw]/.test(c) ? 0.9 : /[iIl.,:!' ]/.test(c) ? 0.33 : /[A-Z0-9]/.test(c) ? 0.7 : 0.59), 0) * s;
/** a white card with a coloured edge; `ic` is a small drawing on its left */
export const Sign: React.FC<{t: number; a: number; b?: number; x: number; y: number; c: string; s?: number; ic?: React.ReactNode; r?: number; children: string}> = ({t, a, b = 1e9, x, y, c, s = 64, ic, r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.42) * (1 - pr(t, b - 0.2, b, ei)),
    w = tw(children, s) + s * (ic ? 2.6 : 1.4),
    h = s * 1.8;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 4}) rotate(${r + sn(t, 3.7) * 0.8 + (1 - p) * -9}) scale(${Math.max(0, p)})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={h * 0.32} fill={NAVY} opacity={0.18} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.32} fill="#fff" stroke={c} strokeWidth={s * 0.14} />
      {ic && <g transform={`translate(${-w / 2 + s * 0.98} ${s * 0.62})`}>{ic}</g>}
      <text x={ic ? s * 0.58 : 0} y={s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={NAVY} textLength={tw(children, s)} lengthAdjust="spacingAndGlyphs">
        {children}
      </text>
    </g>
  );
};

/* ---------- small faces and limbs ---------- */
export type Feel = 'smile' | 'joy' | 'wow' | 'worry' | 'sleep' | 'cross' | 'proud';
export const Mug: React.FC<{t: number; x?: number; y?: number; s?: number; feel?: Feel; lx?: number; ly?: number; seed?: number; ink?: string}> = ({t, x = 0, y = 0, s = 1, feel = 'smile', lx = 0, ly = 0, seed = 0, ink = '#2b1a12'}) => {
  const shut = feel === 'sleep' ? 1 : blink(t, rnd(seed) * 3),
    k = feel === 'wow' ? 1.3 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 22} cy={9} rx={6} ry={4} fill="#ff6f61" opacity={0.45} />
      ))}
      {[-13, 13].map((d) =>
        feel === 'joy' || feel === 'proud' ? (
          <path key={d} d={`M${d - 6} 1q6 -9 12 0`} stroke={ink} strokeWidth={3.6} fill="none" strokeLinecap="round" />
        ) : shut > 0.6 ? (
          <path key={d} d={`M${d - 5} 0q5 4 10 0`} stroke={ink} strokeWidth={3.2} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d} transform={`translate(${d + lx * 3} ${ly * 3}) scale(${k})`}>
            <ellipse rx={5.4} ry={7} fill={ink} />
            <circle cx={1.8} cy={-2.6} r={2.1} fill="#fff" />
          </g>
        ),
      )}
      {(feel === 'cross' || feel === 'worry') &&
        [-1, 1].map((d) => <path key={d} d={`M${d * 7} ${feel === 'cross' ? -9 : -14}L${d * 20} ${feel === 'cross' ? -14 : -9}`} stroke={ink} strokeWidth={3.4} strokeLinecap="round" />)}
      {feel === 'joy' ? (
        <path d="M-9 9Q0 25 9 9Z" fill="#8c2a2a" stroke={ink} strokeWidth={2.4} strokeLinejoin="round" />
      ) : feel === 'wow' ? (
        <ellipse cy={15} rx={4.2} ry={5.6} fill={ink} />
      ) : (
        <path d={feel === 'worry' || feel === 'cross' ? 'M-7 16Q0 9 7 16' : feel === 'sleep' ? 'M-3 12h6' : 'M-8 10Q0 18 8 10'} stroke={ink} strokeWidth={3.2} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
export type ArmPose = 'down' | 'up' | 'wave' | 'hip' | 'push' | 'cheer' | 'none' | 'salute';
/** a body on two legs. (0,0) is the ground; children are drawn from y = 0 upwards and lifted onto the legs */
export const Guy: React.FC<{t: number; x: number; y: number; s?: number; go?: number; pace?: number; seed?: number; h?: number; w?: number; arms?: ArmPose; up?: number; lean?: number; sq?: number; flip?: boolean; shoe?: string; ink?: string; children: any; top?: any}> = ({t, x, y, s = 1, go = 0, pace = 2.4, seed = 0, h = 90, w = 44, arms = 'down', up = 0, lean = 0, sq = 1, flip, shoe = '#fff', ink = BARK, children, top}) => {
  const ph = (t * pace + rnd(seed * 3.3)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 7 * go + Math.abs(sn(t, 1.7, rnd(seed))) * 2.4 * (1 - go),
    H = 24 + bob + up;
  const leg = (d: number) => {
    const q = ph + (d > 0 ? Math.PI : 0);
    return [d * 14 + Math.sin(q) * 17 * go, -Math.max(0, Math.cos(q)) * 13 * go - up * 0.86];
  };
  const hand = (d: number): P => {
    const swing = Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 13 * go,
      j = Math.sin(t * 11 + d) * 4;
    if (arms === 'up') return [d * w * 0.86, -h - 16];
    if (arms === 'cheer') return [d * (w + 26), -h * 0.98 - 8 + j * 2];
    if (arms === 'wave') return d > 0 ? [w + 26 + j * 1.6, -h * 0.95] : [d * (w + 20), -h * 0.2 + swing];
    if (arms === 'salute') return d > 0 ? [w * 0.62, -h * 0.86] : [d * (w + 14), -h * 0.12];
    if (arms === 'hip') return [d * (w + 2), -h * 0.2];
    if (arms === 'push') return [w + 26, -h * (d > 0 ? 0.62 : 0.4)];
    return [d * (w + 17) + swing * 0.8, -h * 0.16 - Math.abs(swing) * 0.5];
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinecap="round">
      <ellipse cy={2} rx={cl(w * 1.05 - up * 0.12, 8, 400)} ry={8} fill={ink} opacity={0.22} />
      {[-1, 1].map((d) => {
        const [fx, fy] = leg(d);
        return (
          <g key={d}>
            <path d={`M${d * 14} ${-H - 6}Q${(d * 14 + fx) / 2 + 6 * go} ${(-H + fy) / 2} ${fx} ${fy - 6}`} stroke={ink} strokeWidth={7} fill="none" />
            <path d={`M${fx - 8} ${fy}Q${fx - 9} ${fy - 13} ${fx + 3} ${fy - 13}Q${fx + 17} ${fy - 10} ${fx + 17} ${fy}Z`} fill={shoe} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
          </g>
        );
      })}
      <g transform={`translate(0 ${-H}) rotate(${lean + Math.sin(ph) * 4 * go}) scale(${2 - sq} ${sq})`}>
        {arms !== 'none' &&
          [-1, 1].map((d) => {
            const [hx, hy] = hand(d),
              ax = d * w * 0.9,
              ay = -h * 0.42;
            return (
              <g key={d}>
                <path d={`M${ax} ${ay}Q${d * (w + (arms === 'up' ? 30 : 22))} ${(ay + hy) / 2 + (arms === 'hip' ? -14 : 0)} ${hx} ${hy}`} stroke={ink} strokeWidth={6.5} fill="none" />
              </g>
            );
          })}
        {children}
        {arms !== 'none' &&
          [-1, 1].map((d) => {
            const [hx, hy] = hand(d);
            return <circle key={d} cx={hx} cy={hy} r={7.5} fill="#fff" stroke={ink} strokeWidth={3} />;
          })}
        {top && <g transform={`translate(0 ${-h - 22})`}>{top}</g>}
      </g>
    </g>
  );
};

/* ---------- food: every drawing stands on (0,0), about 100 high ---------- */
const O = {stroke: BARK, strokeWidth: 4.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const Shine: React.FC<{x: number; y: number; rx?: number; ry?: number; a?: number; o?: number}> = ({x, y, rx = 12, ry = 6, a = -28, o = 0.65}) => <ellipse rx={rx} ry={ry} fill="#fff" opacity={o} transform={`translate(${x} ${y}) rotate(${a})`} />;
/** a heap of cooked rice: w wide, h high, standing on y = 0 */
export const RiceHill: React.FC<{w: number; h: number; n?: number; g?: number; seed?: number; dome?: number}> = ({w, h, n = 120, g = 1, seed = 0, dome = 0.62}) => {
  const top = (u: number) => h * Math.pow(Math.cos((u * Math.PI) / 2), dome) * (1 + 0.014 * Math.sin(u * 11 + seed)); // u from -1 to 1
  const edge = [...Array(33)].map((_, i) => {
    const u = -1 + i / 16;
    return `${(u * w) / 2} ${-top(u)}`;
  });
  return (
    <g>
      <path d={`M${-w / 2} 0L${edge.join('L')}L${w / 2} 0Q0 ${h * 0.12} ${-w / 2} 0Z`} fill="#fffdf5" {...O} strokeWidth={4.5 * g} />
      <path d={`M${w * 0.08} ${-top(0.16) * 0.94}Q${w * 0.3} ${-h * 0.5} ${w * 0.43} ${-h * 0.05}Q${w * 0.2} ${h * 0.05} ${w * 0.02} ${h * 0.04}Q${w * 0.2} ${-h * 0.4} ${w * 0.08} ${-top(0.16) * 0.94}Z`} fill="#cfdcec" opacity={0.55} />
      {[...Array(n)].map((_, i) => {
        const u = (rnd(i * 1.3 + seed) * 2 - 1) * 0.95,
          q = Math.sqrt(rnd(i * 2.9 + seed)) * 0.97;
        return <ellipse key={i} cx={(u * w) / 2} cy={-top(u) * q} rx={7.5 * g} ry={2.7 * g} fill={i % 4 ? '#ffffff' : '#fff3d2'} stroke="#cdb98f" strokeWidth={1.1 * g} transform={`rotate(${rnd(i * 7 + seed) * 180 - 90} ${(u * w) / 2} ${-top(u) * q})`} />;
      })}
    </g>
  );
};
export const Leaf: React.FC<{l?: number; w?: number; a?: number; x?: number; y?: number; f?: string}> = ({l = 84, w = 28, a = 0, x = 0, y = 0, f = 'cLeaf'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M0 0C${-w * 0.5} ${-l * 0.12} ${-w * 1.3} ${-l * 0.36} ${-w} ${-l * 0.62}C${-w * 0.7} ${-l * 0.88} ${-w * 0.2} ${-l * 0.94} 0 ${-l}C${w * 0.2} ${-l * 0.94} ${w * 0.7} ${-l * 0.88} ${w} ${-l * 0.62}C${w * 1.3} ${-l * 0.36} ${w * 0.5} ${-l * 0.12} 0 0Z`} fill={`url(#${f})`} stroke="#1f5220" strokeWidth={3.6} strokeLinejoin="round" />
    <path d={`M0 0V${-l * 0.86}M0 ${-l * 0.3}L${-w * 0.7} ${-l * 0.5}M0 ${-l * 0.3}L${w * 0.7} ${-l * 0.5}M0 ${-l * 0.52}L${-w * 0.55} ${-l * 0.72}M0 ${-l * 0.52}L${w * 0.55} ${-l * 0.72}`} stroke="#d4f2a6" strokeWidth={2.4} fill="none" opacity={0.85} strokeLinecap="round" />
  </g>
);
export const WheatEar: React.FC<{x?: number; y?: number; a?: number; s?: number; stalk?: number}> = ({x = 0, y = 0, a = 0, s = 1, stalk = 60}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d={`M0 0V${-stalk - 40}`} stroke={BARK} strokeWidth={7} strokeLinecap="round" />
    <path d={`M0 0V${-stalk - 40}`} stroke="#e3ac3a" strokeWidth={3.4} strokeLinecap="round" />
    {[0, 1, 2, 3].map((i) =>
      [-1, 1].map((d) => (
        <g key={i + '' + d} transform={`translate(${d * 6} ${-stalk - i * 14}) rotate(${d * 32})`}>
          <path d="M0 0V-34" stroke="#d99a28" strokeWidth={1.8} />
          <ellipse cy={-9} rx={6.4} ry={11} fill="url(#cWheat)" stroke={BARK} strokeWidth={2.6} />
        </g>
      )),
    )}
    <ellipse cy={-stalk - 60} rx={6.4} ry={12} fill="url(#cWheat)" stroke={BARK} strokeWidth={2.6} />
  </g>
);
const BOWL = 'M-58 -54Q-55 0 -20 0H20Q55 0 58 -54Z';
/** a filled bowl seen a little from above */
export const Bowl: React.FC<{c?: string; fill: string; children?: any}> = ({c = 'cBowl', fill, children}) => (
  <g>
    <path d={BOWL} fill={`url(#${c})`} {...O} />
    <path d="M-46 -34Q-40 -8 -18 -7" stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
    <ellipse cy={-54} rx={59} ry={17} fill={`url(#${c})`} {...O} />
    <ellipse cy={-53} rx={50} ry={12.5} fill={fill} stroke={BARK} strokeWidth={2.4} />
    {children}
  </g>
);
export const DalTop: React.FC = () => (
  <g>
    <ellipse cx={-14} cy={-56} rx={24} ry={4.6} fill="#fff3a6" opacity={0.75} />
    <path d="M-30 -50Q-6 -42 14 -52Q28 -58 34 -50" stroke="#c9421e" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.85} />
    {[-22, -8, 8, 22, 30].map((x, i) => (
      <ellipse key={i} cx={x} cy={-51 - (i % 2) * 6} rx={3.4} ry={1.6} fill="#5a3010" transform={`rotate(${i * 40} ${x} ${-51 - (i % 2) * 6})`} />
    ))}
    <path d="M-2 -58q-9 -9 -15 -1q7 5 15 1q2 -11 12 -7q-1 9 -12 7" fill="#58b13a" stroke="#1f5220" strokeWidth={2} strokeLinejoin="round" />
  </g>
);
/** the ghee jar with its lid off, for pouring */
export const OpenGhee: React.FC = () => (
  <g>
    <path d="M-34 -88Q-42 -78 -42 -66V-12Q-42 0 -30 0H30Q42 0 42 -12V-66Q42 -78 34 -88Z" fill="#fffbe6" {...O} />
    <path d="M-30 -86Q-37 -76 -37 -66V-12Q-37 -5 -28 -5H28Q37 -5 37 -12V-66Q37 -76 30 -86Z" fill="url(#cGhee)" />
    <path d="M-29 -58V-18" stroke="#fff" strokeWidth={7} opacity={0.7} strokeLinecap="round" />
    <ellipse cy={-88} rx={35} ry={7} fill="#ffe88f" {...O} />
  </g>
);
export type FoodId = 'rice' | 'wheat' | 'potato' | 'ghee' | 'almond' | 'cashew' | 'dal' | 'bean' | 'milk' | 'egg' | 'fish' | 'spinach' | 'curd' | 'orange' | 'roti' | 'banana' | 'carrot' | 'tomato' | 'water';
/** half the width and the height of each, so that arms and hats land in the right place; m = where its face goes */
export const SIZE: Record<FoodId, {w: number; h: number; m: [number, number, number]}> = {
  rice: {w: 54, h: 100, m: [0, -30, 0.95]},
  wheat: {w: 34, h: 130, m: [0, -36, 0.85]},
  potato: {w: 50, h: 92, m: [2, -50, 1.1]},
  ghee: {w: 40, h: 102, m: [0, -36, 1]},
  almond: {w: 32, h: 84, m: [0, -32, 0.85]},
  cashew: {w: 34, h: 78, m: [-12, -36, 0.75]},
  dal: {w: 56, h: 72, m: [0, -26, 0.95]},
  bean: {w: 40, h: 96, m: [0, -64, 0.95]},
  milk: {w: 32, h: 94, m: [0, -36, 0.95]},
  egg: {w: 38, h: 96, m: [0, -40, 1]},
  fish: {w: 60, h: 72, m: [28, -40, 0.75]},
  spinach: {w: 44, h: 112, m: [0, -40, 0.95]},
  curd: {w: 52, h: 88, m: [0, -30, 1]},
  orange: {w: 46, h: 92, m: [0, -42, 1.05]},
  roti: {w: 52, h: 100, m: [0, -46, 1.05]},
  banana: {w: 34, h: 120, m: [6, -58, 0.8]},
  carrot: {w: 30, h: 130, m: [0, -66, 0.85]},
  tomato: {w: 46, h: 84, m: [0, -38, 1.05]},
  water: {w: 32, h: 94, m: [0, -36, 0.95]},
};
/** the drawing alone, without a face */
export const Dish: React.FC<{id: FoodId}> = ({id}) => {
  switch (id) {
    case 'rice':
      return (
        <g>
          <path d={BOWL} fill="url(#cBowl)" {...O} />
          <path d="M-46 -34Q-40 -8 -18 -7" stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
          <g transform="translate(0 -52)">
            <RiceHill w={108} h={48} n={34} g={0.9} />
          </g>
          <path d="M-61 -53Q0 -39 61 -53" stroke={BARK} strokeWidth={12} fill="none" strokeLinecap="round" />
          <path d="M-61 -53Q0 -39 61 -53" stroke="#9ad4f2" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'wheat':
      return (
        <g>
          {[-34, -20, -7, 7, 20, 34].map((a, i) => (
            <WheatEar key={i} a={a} y={-28} s={0.92} stalk={34 + (i % 2) * 14} />
          ))}
          <path d="M-30 0Q-34 -34 -18 -54Q-30 -66 -26 -76H26Q30 -66 18 -54Q34 -34 30 0Q0 7 -30 0Z" fill="url(#cWheat)" {...O} />
          <path d="M-16 -2Q-20 -30 -8 -52M2 0V-52M18 -2Q20 -30 10 -52" stroke="#b67a18" strokeWidth={2.6} fill="none" opacity={0.6} />
          <path d="M-21 -56Q0 -48 21 -56" stroke={BARK} strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d="M-21 -56Q0 -48 21 -56" stroke="#ee5f4c" strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'potato':
      return (
        <g>
          <path d="M-49 -40C-54 -78 -24 -96 8 -92C44 -90 58 -62 52 -34C47 -8 22 0 -6 0C-33 0 -46 -12 -49 -40Z" fill="url(#cPotato)" {...O} />
          {[[-32, -30], [36, -66], [30, -16], [-22, -78], [-8, -12]].map(([x, y], i) => (
            <path key={i} d={`M${x - 4} ${y}q4 4 8 0`} stroke="#8f5a22" strokeWidth={2.8} fill="none" strokeLinecap="round" />
          ))}
          <Shine x={-22} y={-72} rx={15} ry={7} />
        </g>
      );
    case 'ghee':
      return (
        <g>
          <path d="M-34 -84Q-42 -78 -42 -66V-12Q-42 0 -30 0H30Q42 0 42 -12V-66Q42 -78 34 -84Z" fill="#fffbe6" {...O} />
          <path d="M-37 -68Q-18 -62 0 -67T37 -68V-12Q37 -5 28 -5H-28Q-37 -5 -37 -12Z" fill="url(#cGhee)" />
          <path d="M-29 -58V-18" stroke="#fff" strokeWidth={7} opacity={0.7} strokeLinecap="round" />
          <rect x={-38} y={-102} width={76} height={21} rx={8} fill="url(#cRed)" {...O} />
          <path d="M-20 -100V-84M0 -100V-84M20 -100V-84" stroke="#fff" strokeWidth={4} opacity={0.5} />
        </g>
      );
    case 'almond':
      return (
        <g>
          <path d="M0 -84C28 -66 38 -36 28 -14C18 4 -18 4 -28 -14C-38 -36 -28 -66 0 -84Z" fill="url(#cAlmond)" {...O} />
          <path d="M0 -74Q-4 -62 -2 -54M10 -64Q14 -56 12 -50M-14 -62Q-18 -54 -16 -48M-14 -8Q-12 -4 -8 -4M18 -14Q14 -6 8 -4" stroke="#6b3814" strokeWidth={2.4} fill="none" opacity={0.7} strokeLinecap="round" />
          <Shine x={-13} y={-58} rx={9} ry={4} a={-55} o={0.5} />
        </g>
      );
    case 'cashew':
      return (
        <g>
          <path d="M22 -74C2 -86 -36 -68 -38 -36C-40 -8 -14 2 14 0C36 -2 40 -26 22 -28C6 -30 2 -40 12 -48C26 -56 38 -64 22 -74Z" fill="url(#cCashew)" {...O} />
          <Shine x={-17} y={-60} rx={11} ry={5} a={-44} />
        </g>
      );
    case 'dal':
      return (
        <Bowl c="cBrass" fill="url(#cDal)">
          <DalTop />
        </Bowl>
      );
    case 'bean':
      return (
        <g>
          <path d="M-42 -62C-46 -94 -6 -106 18 -90C46 -72 46 -32 28 -12C14 6 -22 4 -24 -16C-24 -34 -39 -38 -42 -62Z" fill="url(#cBean)" {...O} />
          <Shine x={-18} y={-84} rx={14} ry={6} />
        </g>
      );
    case 'milk':
    case 'water': {
      const w = id === 'water';
      return (
        <g>
          <path d="M-34 -94L-27 -4Q-27 0 -22 0H22Q27 0 27 -4L34 -94Z" fill="#f1fbff" fillOpacity={0.92} {...O} stroke={w ? '#2a6fa5' : BARK} />
          <path d={`M-30.5 ${-74}Q-15 ${-79} 0 -74T30.5 -74L25 -8Q24 -4 20 -4H-20Q-24 -4 -25 -8Z`} fill={w ? 'url(#cDrop)' : '#ffffff'} stroke={w ? '#4aa3d6' : '#d6dfe6'} strokeWidth={2} />
          {!w && <path d="M14 -72L10 -6H20Q24 -6 25 -12L30 -72Z" fill="#dbe5ee" opacity={0.8} />}
          <path d="M-21 -64L-17 -20" stroke={w ? '#fff' : '#cfe6f2'} strokeWidth={6} strokeLinecap="round" opacity={0.9} />
          <ellipse cy={-94} rx={34} ry={6} fill="#ffffff" fillOpacity={0.85} {...O} strokeWidth={3.4} stroke={w ? '#2a6fa5' : BARK} />
        </g>
      );
    }
    case 'egg':
      return (
        <g>
          <path d="M0 -96C26 -96 40 -60 38 -36C36 -10 20 0 0 0C-20 0 -36 -10 -38 -36C-40 -60 -26 -96 0 -96Z" fill="url(#cEgg)" {...O} />
          <Shine x={-15} y={-72} rx={13} ry={7} a={-52} o={0.9} />
        </g>
      );
    case 'fish':
      return (
        <g>
          <path d="M-26 -36L-66 -66Q-54 -36 -66 -6Z" fill="#f59a7a" {...O} />
          <path d="M-14 -58Q4 -84 24 -64Z" fill="#f59a7a" {...O} />
          <path d="M-34 -36Q-8 -74 34 -64Q62 -54 64 -36Q60 -12 34 -8Q-8 0 -34 -36Z" fill="url(#cFish)" {...O} />
          <path d="M8 -56Q-2 -36 8 -14" stroke="#2a6fa5" strokeWidth={3} fill="none" />
          {[-10, -20].map((x) => (
            <path key={x} d={`M${x} -46q-7 9 0 18`} stroke="#2a6fa5" strokeWidth={2.6} fill="none" opacity={0.7} strokeLinecap="round" />
          ))}
          <Shine x={24} y={-58} rx={14} ry={4} a={6} />
        </g>
      );
    case 'spinach':
      return (
        <g>
          <path d="M-8 0Q-12 -24 -26 -40M0 0V-40M8 0Q12 -24 26 -40" stroke="#1f5220" strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d="M-8 0Q-12 -24 -26 -40M0 0V-40M8 0Q12 -24 26 -40" stroke="#a9dd68" strokeWidth={6.5} fill="none" strokeLinecap="round" />
          <Leaf a={-46} y={-20} l={86} w={24} />
          <Leaf a={46} y={-20} l={86} w={24} />
          <Leaf a={-22} y={-18} l={96} w={27} f="cLeaf2" />
          <Leaf a={22} y={-18} l={96} w={27} f="cLeaf2" />
          <Leaf y={-10} l={88} w={34} />
        </g>
      );
    case 'curd':
      return (
        <g>
          <path d="M-40 -66Q-62 -44 -54 -22Q-46 0 -22 0H22Q46 0 54 -22Q62 -44 40 -66Z" fill="url(#cClay)" {...O} />
          <path d="M-44 -46Q-46 -24 -32 -12" stroke="#ffd9bd" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
          <ellipse cy={-67} rx={50} ry={12} fill="#e58a55" {...O} />
          <path d="M-42 -67Q-44 -84 -24 -86Q-10 -102 8 -92Q32 -96 36 -82Q46 -78 42 -66Q0 -54 -42 -67Z" fill="url(#cCurd)" stroke="#a9b4be" strokeWidth={3} strokeLinejoin="round" />
          <path d="M-18 -78Q-4 -70 12 -79" stroke="#c3ced8" strokeWidth={3.4} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'orange':
      return (
        <g>
          <circle cy={-44} r={45} fill="url(#cOrange)" {...O} />
          {[[-26, -22], [-8, -12], [14, -14], [30, -28], [33, -52], [-34, -46], [22, -76]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2.2} fill="#c95d08" opacity={0.65} />
          ))}
          <Shine x={-17} y={-68} rx={14} ry={7} />
          <path d="M0 -87Q2 -96 6 -100" stroke={BARK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <Leaf x={4} y={-94} a={64} l={40} w={12} />
        </g>
      );
    case 'roti':
      return (
        <g>
          <path d="M-50 -52C-52 -84 -24 -101 4 -100C36 -99 54 -76 52 -46C50 -14 26 1 -4 0C-32 -1 -48 -20 -50 -52Z" fill="url(#cRoti)" {...O} />
          {[[-26, -76, 9], [20, -84, 7], [34, -58, 6], [-36, -44, 6], [28, -20, 9], [-18, -14, 7], [4, -74, 5]].map(([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill="#a35f28" opacity={0.75} />
          ))}
        </g>
      );
    case 'banana':
      return (
        <g>
          <path d="M-14 -118L0 -122L4 -106C24 -84 40 -48 26 -18C16 2 -10 4 -18 -6C-20 -10 -16 -14 -10 -16C6 -26 2 -76 -10 -100Z" fill="url(#cBanana)" {...O} />
          <path d="M-14 -119L0 -123L3 -108L-9 -103Z" fill="#8d6a2a" {...O} strokeWidth={3.4} />
          <path d="M8 -86Q24 -54 16 -28" stroke="#fff8b8" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'carrot':
      return (
        <g>
          <Leaf y={-92} a={-24} l={46} w={12} />
          <Leaf y={-92} a={24} l={46} w={12} />
          <Leaf y={-90} l={54} w={12} f="cLeaf2" />
          <path d="M-26 -88Q0 -104 26 -88Q24 -40 6 -4Q0 4 -6 -4Q-24 -40 -26 -88Z" fill="url(#cCarrot)" {...O} />
          <path d="M-22 -40H-8M18 -52H6M-12 -18H-2" stroke="#b34d0c" strokeWidth={3} strokeLinecap="round" />
          <Shine x={-13} y={-80} rx={4} ry={11} a={0} />
        </g>
      );
    case 'tomato':
      return (
        <g>
          <path d="M-48 -42C-50 -76 -22 -84 0 -76C22 -84 50 -76 48 -42C46 -10 22 0 0 0C-22 0 -46 -10 -48 -42Z" fill="url(#cTomato)" {...O} />
          <path d="M0 -76L-20 -84L-8 -72L-14 -58L0 -68L14 -58L8 -72L20 -84Z" fill="#58b13a" stroke="#1f5220" strokeWidth={3} strokeLinejoin="round" />
          <Shine x={-26} y={-58} rx={11} ry={6} />
        </g>
      );
  }
};
/** a food with a face, standing still (no legs) */
export const Bare: React.FC<{t: number; id: FoodId; x: number; y: number; s?: number; a?: number; feel?: Feel; lx?: number; ly?: number; seed?: number; sq?: number; sh?: boolean; face?: boolean}> = ({t, id, x, y, s = 1, a = 0, feel, lx, ly, seed = 0, sq = 1, sh = true, face = true}) => {
  const z = SIZE[id];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (2 - sq)} ${s * sq}) rotate(${a})`}>
      {sh && <ellipse cx={6} cy={1} rx={z.w * 1.12} ry={8} fill={BARK} opacity={0.2} />}
      <Dish id={id} />
      {face && <Mug t={t} x={z.m[0]} y={z.m[1]} s={z.m[2]} feel={feel} lx={lx} ly={ly} seed={seed} />}
    </g>
  );
};
/** a food that walks */
export const Food: React.FC<Omit<React.ComponentProps<typeof Guy>, 'children' | 'h' | 'w'> & {id: FoodId; feel?: Feel; lx?: number; ly?: number}> = ({id, feel, lx, ly, ...g}) => {
  const z = SIZE[id];
  return (
    <Guy {...g} h={z.h} w={z.w}>
      <Dish id={id} />
      <Mug t={g.t} x={z.m[0]} y={z.m[1]} s={z.m[2]} feel={feel} lx={lx} ly={ly} seed={g.seed} />
    </Guy>
  );
};

/* ---------- the five helpers of the house ---------- */
export const BulbArt: React.FC<{on?: number}> = ({on = 1}) => (
  <g>
    <Glow x={0} y={-68} r={150} c="#ffd34d" o={on * 0.75} />
    <path d="M-17 -26Q-18 -40 -32 -52A44 44 0 1 1 32 -52Q18 -40 17 -26Z" fill={on > 0.5 ? 'url(#cBulbOn)' : 'url(#cBulbOff)'} stroke={on > 0.5 ? '#a8650a' : NAVY} strokeWidth={4.5} strokeLinejoin="round" />
    <Shine x={-22} y={-104} rx={12} ry={6} a={-40} o={0.95} />
    <rect x={-19} y={-28} width={38} height={24} rx={5} fill="url(#cSteel)" stroke={NAVY} strokeWidth={4} />
    <path d="M-20 -19Q0 -13 20 -21M-20 -11Q0 -5 20 -13" stroke={NAVY} strokeWidth={3} fill="none" />
    <path d="M-9 -4H9L5 3H-5Z" fill={NAVY} />
  </g>
);
export const BrickArt: React.FC<{w?: number; h?: number}> = ({w = 122, h = 66}) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={11} fill="url(#cBrick)" stroke="#7c2a16" strokeWidth={4.5} />
    <rect x={-w / 2 + 9} y={-h + 7} width={w - 18} height={8} rx={4} fill="#fff" opacity={0.42} />
    {[[-0.38, -0.3], [0.36, -0.62], [0.3, -0.2], [-0.3, -0.7]].map(([x, y], i) => (
      <circle key={i} cx={x * w} cy={y * h} r={2.6} fill="#a53c20" opacity={0.7} />
    ))}
  </g>
);
export const ScrewArt: React.FC<{turn?: number}> = ({turn = 0}) => (
  <g stroke="#0f5a55" strokeWidth={4} strokeLinejoin="round">
    <path d="M-17 -72H17V-16L0 4L-17 -16Z" fill="url(#cScrew)" />
    {[-22, -10].map((y, i) => (
      <path key={i} d={`M${-20 + i * 5} ${y - 3}L${20 - i * 5} ${y + 5}`} strokeWidth={5} strokeLinecap="round" />
    ))}
    <path d="M-36 -72Q-36 -98 0 -98Q36 -98 36 -72Q0 -64 -36 -72Z" fill="url(#cScrew)" />
    <path d={`M${-18 * Math.cos(turn)} ${-86}H${18 * Math.cos(turn)}`} strokeWidth={7} strokeLinecap="round" />
    <Shine x={-20} y={-83} rx={8} ry={4} />
  </g>
);
/** a broom made of the tough parts of plants: leaf stalks, whole grain and peel. p = how much of it has come together */
export const BroomArt: React.FC<{p?: number}> = ({p = 1}) => {
  const q = (i: number) => cl(p * 8 - i),
    off = (i: number, X: number, Y: number) => `translate(${X * (1 - eo(q(i)))} ${Y * (1 - eo(q(i)))}) scale(${q(i) > 0 ? 0.3 + 0.7 * eo(q(i)) : 0}) rotate(${(1 - eo(q(i))) * 200})`;
  return (
    <g>
      <g transform={off(0, 0, -420)}>
        <path d="M0 -84V-262" stroke="#1f5220" strokeWidth={23} strokeLinecap="round" />
        <path d="M0 -84V-262" stroke="#9ed65f" strokeWidth={14} strokeLinecap="round" />
        <path d="M-3 -96V-254" stroke="#e2f8b8" strokeWidth={4} strokeLinecap="round" />
        <Leaf x={3} y={-256} a={42} l={52} w={14} />
        <Leaf x={-3} y={-256} a={-42} l={52} w={14} />
      </g>
      <g transform={off(1, -400, -160)}>
        <Leaf a={196} x={-22} y={-94} l={98} w={24} />
      </g>
      <g transform={off(2, 400, -160)}>
        <Leaf a={164} x={22} y={-94} l={98} w={24} />
      </g>
      <g transform={off(3, -360, -300)}>
        <WheatEar a={204} x={-30} y={-92} s={0.8} stalk={48} />
      </g>
      <g transform={off(4, 360, -300)}>
        <WheatEar a={156} x={30} y={-92} s={0.8} stalk={48} />
      </g>
      <g transform={off(5, 0, 300)}>
        <Leaf a={180} y={-94} l={98} w={27} f="cLeaf2" />
        <path d="M-34 -6Q-46 -30 -40 -56" stroke="#e26a0c" strokeWidth={11} fill="none" strokeLinecap="round" />
        <path d="M34 -6Q46 -30 40 -56" stroke="#e26a0c" strokeWidth={11} fill="none" strokeLinecap="round" />
      </g>
      <g transform={off(6, 0, -300)}>
        <path d="M-34 -98Q-30 -126 0 -126Q30 -126 34 -98L42 -62Q0 -50 -42 -62Z" fill="url(#cLeaf2)" stroke="#1f5220" strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M-35 -98Q0 -90 35 -98" stroke="#ee8a2c" strokeWidth={8} fill="none" />
      </g>
    </g>
  );
};
export const DropArt: React.FC = () => (
  <g>
    <path d="M0 -112C14 -84 44 -64 44 -38C44 -12 24 0 0 0C-24 0 -44 -12 -44 -38C-44 -64 -14 -84 0 -112Z" fill="url(#cDrop)" stroke="#1d5f9a" strokeWidth={4.5} strokeLinejoin="round" />
    <Shine x={-20} y={-58} rx={7} ry={14} a={20} o={0.85} />
  </g>
);
export type HelperId = keyof typeof HUE;
type GuyProps = Omit<React.ComponentProps<typeof Guy>, 'children' | 'h' | 'w'>;
export const Helper: React.FC<GuyProps & {id: HelperId; feel?: Feel; lx?: number; ly?: number; on?: number; p?: number; turn?: number}> = ({id, feel, lx, ly, on = 1, p, turn, ...g}) => {
  const z = {light: [40, 118], brick: [61, 66], screw: [30, 98], broom: [44, 130], water: [44, 100]}[id],
    m = {light: [0, -74, 1.15], brick: [0, -34, 1.05], screw: [0, -48, 0.62], broom: [0, -86, 0.95], water: [0, -38, 1.1]}[id];
  return (
    <Guy {...g} w={z[0]} h={z[1]} ink={g.ink || (id === 'broom' ? '#1f5220' : id === 'brick' ? '#5f2312' : NAVY)}>
      {id === 'light' ? <BulbArt on={on} /> : id === 'brick' ? <BrickArt /> : id === 'screw' ? <ScrewArt turn={turn} /> : id === 'broom' ? <BroomArt p={p} /> : <DropArt />}
      <Mug t={g.t} x={m[0]} y={m[1]} s={m[2]} feel={feel} lx={lx} ly={ly} seed={g.seed} ink={id === 'water' ? '#123a5e' : '#2b1a12'} />
    </Guy>
  );
};
/** the small sign for each helper, used on cards */
export const Icon: React.FC<{id: HelperId; s?: number}> = ({id, s = 0.6}) => (
  <g transform={`scale(${s})`}>
    {id === 'light' ? (
      <g transform="translate(0 6)">
        <BulbArt />
      </g>
    ) : id === 'brick' ? (
      <g transform="translate(0 -18)">
        <BrickArt w={104} h={60} />
      </g>
    ) : id === 'screw' ? (
      <ScrewArt />
    ) : id === 'broom' ? (
      <g transform="translate(0 6) scale(.42)">
        <BroomArt />
      </g>
    ) : (
      <DropArt />
    )}
  </g>
);

/* ---------- the plate that fills up, scene by scene ---------- */
const OrangeSlice: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M${-r} 0A${r} ${r} 0 0 1 ${r} 0Z`} fill="#ff9d2e" stroke="#a84e08" strokeWidth={3} strokeLinejoin="round" />
    <path d={`M${-r * 0.86} ${-r * 0.06}A${r * 0.86} ${r * 0.86} 0 0 1 ${r * 0.86} ${-r * 0.06}Z`} fill="#fff1cf" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M0 ${-r * 0.1}L${-r * 0.2} ${-r * 0.7}Q0 ${-r * 0.88} ${r * 0.2} ${-r * 0.7}Z`} fill="#ffb347" stroke="#ff8f1c" strokeWidth={1.5} strokeLinejoin="round" transform={`rotate(${-66 + i * 44} 0 ${-r * 0.06})`} />
    ))}
  </g>
);
export type Fill = {rice?: number; dal?: number; spinach?: number; curd?: number; orange?: number; roti?: number; ghee?: number};
/** where each part lies on the plate, measured from the plate's middle */
export const SPOT: Record<'rice' | 'dal' | 'spinach' | 'curd' | 'orange' | 'roti', P> = {rice: [-20, -44], dal: [-218, 8], spinach: [172, -58], curd: [178, 80], orange: [-22, 98], roti: [-168, -92]};
/** (x, y) = middle of the plate. rice: 1 = an ordinary helping, more = still a hill. `hot` lights up one part */
export const Plate: React.FC<{t: number; x: number; y: number; s?: number; f?: Fill; hot?: string; steam?: number; cast?: boolean}> = ({t, x, y, s = 1, f = {}, hot, steam = 0, cast = true}) => {
  const it = (k: keyof typeof SPOT, v: number | undefined, el: React.ReactNode) =>
    v ? (
      <g key={k} transform={`translate(${SPOT[k][0]} ${SPOT[k][1]}) scale(${(k === 'orange' || k === 'curd' ? 1.18 : 1) * Math.min(v, 1.15) * (hot === k ? 1.1 + 0.03 * sn(t, 0.5) : 1)})`}>
        {hot === k && <Glow x={0} y={-26} r={190} c="#fff2a2" o={0.95} />}
        {el}
      </g>
    ) : null;
  const r = f.rice || 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {cast && <ellipse cx={10} cy={30} rx={372} ry={186} fill={BARK} opacity={0.2} />}
      <ellipse cy={16} rx={360} ry={178} fill="#b9cad6" stroke={NAVY} strokeWidth={6} />
      <ellipse rx={360} ry={178} fill="url(#cPlate)" stroke={NAVY} strokeWidth={6} />
      <ellipse rx={336} ry={163} fill="none" stroke="#4ca6da" strokeWidth={9} />
      <ellipse cy={6} rx={282} ry={132} fill="#eef3f6" stroke="#cdd9e1" strokeWidth={4} />
      <path d="M-300 -52Q-240 -122 -120 -146" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" />
      {it(
        'roti',
        f.roti,
        <g>
          <ellipse cx={5} cy={14} rx={112} ry={50} fill={BARK} opacity={0.18} />
          <ellipse cy={8} rx={110} ry={50} fill="#d9a05a" {...O} />
          <ellipse rx={110} ry={50} fill="url(#cRoti)" {...O} />
          {[[-60, -8, 12], [-20, -24, 9], [30, -20, 13], [-34, 16, 10], [-78, 10, 7], [8, 6, 8], [62, 0, 9]].map(([a, b, q], i) => (
            <ellipse key={i} cx={a} cy={b} rx={q} ry={q * 0.5} fill="#a35f28" opacity={0.72} />
          ))}
          <ellipse cx={-38} cy={-20} rx={34} ry={8} fill="#fff" opacity={0.4} />
          <g transform="translate(-44 2) rotate(-60) scale(.36)">
            <Dish id="almond" />
          </g>
          <g transform="translate(-14 14) rotate(30) scale(.36)">
            <Dish id="cashew" />
          </g>
          <g transform="translate(-78 22) rotate(-20) scale(.33)">
            <Dish id="cashew" />
          </g>
        </g>,
      )}
      {it(
        'spinach',
        f.spinach,
        <g>
          <ellipse cx={6} cy={20} rx={98} ry={34} fill={BARK} opacity={0.18} />
          {[[-52, 16, -72], [54, 18, 74], [-34, 20, -40], [38, 20, 42], [-10, 22, -14], [16, 24, 16], [-24, 26, -96], [28, 26, 100], [2, 28, 2]].map(([a, b, q], i) => (
            <Leaf key={i} x={a} y={b} a={q} l={66} w={23} f={i % 2 ? 'cLeaf2' : 'cLeaf'} />
          ))}
        </g>,
      )}
      {r > 0 && (
        <g transform={`translate(${SPOT.rice[0]} ${SPOT.rice[1] + 44})`}>
          {hot === 'rice' && <Glow x={0} y={-50} r={220} c="#fff2a2" o={0.95} />}
          <g transform={`scale(${hot === 'rice' ? 1.08 : 1})`}>
            <RiceHill w={mix(236, 520, cl((r - 1) / 3))} h={mix(112, 380, cl((r - 1) / 3))} dome={mix(0.5, 0.8, cl((r - 1) / 3))} n={Math.round(mix(170, 330, cl((r - 1) / 3)))} g={mix(1, 1.5, cl((r - 1) / 3))} />
            {(f.ghee || 0) > 0 && (
              <g transform={`translate(0 ${-mix(112, 380, cl((r - 1) / 3))}) scale(${f.ghee})`}>
                <path d="M-46 14Q-40 -6 0 -7Q42 -6 48 14Q50 40 36 40Q26 40 27 24Q22 12 13 24Q14 54 0 54Q-12 54 -12 24Q-20 14 -27 24Q-28 42 -38 38Q-48 34 -46 14Z" fill="url(#cGhee)" stroke="#a86f1c" strokeWidth={3.6} strokeLinejoin="round" />
                <ellipse cx={-10} cy={3} rx={20} ry={4} fill="#fff" opacity={0.75} />
              </g>
            )}
          </g>
        </g>
      )}
      {it('dal', f.dal, <g transform="scale(1.36) translate(0 28)"><Dish id="dal" /></g>)}
      {it(
        'orange',
        f.orange,
        <g>
          <OrangeSlice x={-40} y={6} r={38} a={-14} />
          <OrangeSlice x={34} y={2} r={38} a={12} />
          <OrangeSlice x={-2} y={20} r={40} a={0} />
        </g>,
      )}
      {it(
        'curd',
        f.curd,
        <g transform="translate(0 32) scale(1.08)">
          <Bowl c="cClay" fill="url(#cCurd)">
            <path d="M-22 -56Q-6 -70 6 -58Q18 -66 24 -54" stroke="#cfd8e0" strokeWidth={4} fill="#fff" strokeLinecap="round" />
          </Bowl>
        </g>,
      )}
      {steam > 0 &&
        [-210, -30, 60].map((sx, i) => {
          const q = (t * 0.4 + i * 0.37) % 1;
          return <path key={i} d={`M${sx} ${-96 - q * 100}q${22 * Math.sin(t * 2 + i)} -30 0 -60q${-22 * Math.sin(t * 2 + i)} -30 0 -60`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={steam * 0.8 * Math.sin(q * Math.PI)} />;
        })}
    </g>
  );
};

/* ---------- the robot's own dinner ---------- */
export const Plug: React.FC<{t: number; x: number; y: number; s?: number; a?: number; zap?: number}> = ({t, x, y, s = 1, a = 0, zap = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-58 -22C-120 -18 -128 26 -84 30C-44 34 -52 -2 -92 6C-150 18 -170 44 -214 30" stroke={NAVY} strokeWidth={19} fill="none" />
    <path d="M-58 -22C-120 -18 -128 26 -84 30C-44 34 -52 -2 -92 6C-150 18 -170 44 -214 30" stroke="#8fa9b7" strokeWidth={10} fill="none" />
    <path d="M58 -40H98M58 -8H98" stroke={NAVY} strokeWidth={17} />
    <path d="M58 -40H98M58 -8H98" stroke="#f0c65a" strokeWidth={9} />
    <path d="M-60 -36Q-60 -52 -40 -54L30 -64Q60 -66 60 -48V0Q60 18 30 16L-40 6Q-60 4 -60 -12Z" fill="url(#cMetal)" stroke={NAVY} strokeWidth={5} />
    <path d="M-40 -42L28 -52" stroke="#fff" strokeWidth={8} opacity={0.9} />
    <path d="M10 -58V12" stroke={NAVY} strokeWidth={3} opacity={0.35} />
    {zap > 0 &&
      [0, 1, 2].map((i) => {
        const g = -40 + i * 40 + Math.sin(t * 40 + i) * 6;
        return <path key={i} d="M0 0L16 -9L12 3L30 -5" transform={`translate(${106} ${-24}) rotate(${g}) scale(${1.5 * zap})`} stroke="#ffb400" strokeWidth={6} fill="none" />;
      })}
  </g>
);
/** a silver dish with a lid. lift 0 = shut, 1 = wide open */
export const Cloche: React.FC<{t: number; x: number; y: number; s?: number; lift: number; children?: any}> = ({t, x, y, s = 1, lift, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={12} rx={172} ry={30} fill={NAVY} opacity={0.18} stroke="none" />
    <ellipse cy={0} rx={164} ry={30} fill="url(#cSteel)" />
    <ellipse cy={-5} rx={136} ry={21} fill="#eef5f8" stroke="#94aab8" strokeWidth={3} />
    {lift > 0.02 && children}
    <g transform={`translate(${lift * 60} ${-lift * 190}) rotate(${lift * 24})`}>
      <path d="M-134 -8Q-132 -152 0 -154Q132 -152 134 -8Q0 14 -134 -8Z" fill="url(#cSteel)" />
      <path d="M-100 -30Q-92 -112 -30 -130" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.95} />
      <path d="M96 -26Q98 -70 76 -100" stroke="#6fbdea" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />
      <circle cy={-166} r={15} fill="url(#cBrass)" />
    </g>
  </g>
);
export const Napkin: React.FC<{w?: number}> = ({w = 230}) => (
  <g>
    <path d={`M${-w / 2} 0L${-w * 0.12} ${-w * 0.13}L${w / 2} ${-w * 0.02}L${w * 0.14} ${w * 0.12}Z`} fill="#fff" stroke="#ee5f4c" strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${-w * 0.36} 0L${-w * 0.1} ${-w * 0.09}L${w * 0.36} ${-w * 0.015}L${w * 0.12} ${w * 0.08}Z`} fill="none" stroke="#ffc1b5" strokeWidth={3} strokeLinejoin="round" />
  </g>
);

/* ---------- the robot ---------- */
export type Pose = 'walk' | 'ask' | 'serve' | 'shocked' | 'bend' | 'longing';
export type Look = 'calm' | 'happy' | 'wide' | 'sad' | 'sly' | 'think' | 'bulb' | 'heart' | 'shut' | 'plate';
type Eyes = {l: [number, number, number, number]; r: [number, number, number, number]; tilt: number};
const FACE: Record<Pose, {W: number; H: number; glass: string; light: string; shine: string; eyes: Eyes; mark: [number, number, number]; tip: P; neck?: P; head?: string; body?: string}> = {
  walk: {
    W: 979, H: 1261,
    glass: 'M708 334L714 354L718 391L717 428L712 455L695 490L678 506L651 520L611 532L556 540L497 541L456 537L423 529L400 518L380 499L367 476L358 447L352 408L352 366L356 338L364 312L374 295L391 279L417 265L452 254L509 245L577 243L620 247L660 262L690 292Z',
    light: 'M370 331Q430 392 510 426Q600 456 707 436Q712 380 700 332Q684 282 640 260Q560 246 470 260Q390 278 370 331Z',
    shine: 'M620 281Q656 286 674 326',
    eyes: {l: [478, 394, 35, 54], r: [645, 384, 30, 51], tilt: -2}, mark: [592, 716, -58], tip: [418, 43], neck: [470, 600],
    head: 'M0 0H800V480L650 600L566 598L560 604H355L351 598H0Z', body: 'M0 604H345L352 598V578H566V598L574 604H979V1261H0ZM800 460H979V700H800Z',
  },
  ask: {
    W: 794, H: 1281,
    glass: 'M564 274L576 300L588 341L593 400L589 424L580 446L563 467L545 480L503 500L456 515L405 526L351 532L301 531L272 524L250 511L231 489L218 464L205 424L199 388L198 350L202 324L210 304L228 282L246 269L291 247L337 233L402 220L449 216L500 222L540 244Z',
    light: 'M211 342Q290 392 370 414Q480 432 580 392Q580 330 560 280Q536 236 490 226Q410 222 310 250Q222 282 211 342Z',
    shine: 'M448 246Q496 244 526 275',
    eyes: {l: [326, 375, 43, 61], r: [503, 340, 38, 56], tilt: -9}, mark: [500, 706, -58], tip: [248, 43], neck: [376, 600],
    head: 'M0 0H640V390H606V470L560 540L500 570L468 580L456 580L450 604H0Z', body: 'M0 608H232L240 600V578H456L466 584L506 600H794V1281H0ZM606 380H794V640H556V560L606 480Z',
  },
  serve: {
    W: 938, H: 1290,
    glass: 'M541 295L558 350L560 414L549 450L531 471L515 482L478 499L410 518L343 527L294 527L265 522L243 513L223 496L212 481L199 454L188 417L182 377L182 344L187 316L196 296L213 277L231 265L273 245L314 234L366 224L426 220L470 224L510 244Z',
    light: 'M194 336Q270 392 350 416Q460 430 551 392Q552 340 536 290Q512 244 466 230Q400 224 300 250Q206 280 194 336Z',
    shine: 'M444 254Q488 256 506 296',
    eyes: {l: [306, 382, 42, 58], r: [483, 350, 37, 53], tilt: -9}, mark: [470, 716, -58], tip: [218, 43], neck: [340, 594],
    head: 'M0 0H640V470L500 555L432 579L420 580L414 602H0Z', body: 'M0 604H206L214 598V574H419V580L430 586L462 598H938V1290H0Z',
  },
  shocked: {
    W: 852, H: 1282,
    glass: 'M617 301L631 335L637 365L638 419L635 441L626 473L614 496L597 514L576 526L536 539L473 548L413 550L350 545L305 536L265 521L241 501L225 473L216 442L212 404L214 365L219 336L235 303L262 276L300 258L353 247L396 243L454 243L539 254L569 263L591 274Z',
    light: 'M224 386Q270 400 310 434H484Q560 418 628 392Q632 336 606 300Q560 260 440 254H400Q290 260 250 296Q226 330 224 386Z',
    shine: 'M249 342Q256 286 338 280M543 510Q584 502 602 466',
    eyes: {l: [323, 396, 52, 70], r: [528, 396, 52, 70], tilt: 0}, mark: [509, 728, -52], tip: [425, 43],
  },
  bend: {
    W: 823, H: 1167,
    glass: 'M530 309Q556 288 592 287Q650 290 700 316Q760 342 780 372Q790 392 774 440Q754 500 714 544Q690 566 640 568Q600 566 537 540Q490 512 470 485Q456 462 462 432Q474 378 530 309Z',
    light: 'M502 364Q560 446 640 484Q700 504 734 496Q766 440 772 396Q764 364 700 328Q640 300 590 298Q556 300 536 320Z',
    shine: 'M553 334Q584 304 634 320M761 376Q770 408 758 438',
    eyes: {l: [589, 424, 37, 48], r: [710, 473, 30, 42], tilt: 23}, mark: [449, 690, -36], tip: [699, 43],
  },
  longing: {
    W: 807, H: 1121,
    glass: 'M206 320Q232 298 293 277L376 259L455 253L493 253L523 260L561 286L576 312L589 353L594 384L595 423L591 447L582 469L565 489L551 499L510 518L445 537L390 547L338 552L284 551L243 543L220 531L201 511L180 462L172 408L176 358Z',
    light: 'M190 454Q340 482 440 456Q530 430 586 388Q584 340 556 296Q520 264 456 262Q376 266 294 288Q216 314 200 340Q178 390 190 454Z',
    shine: 'M207 400Q222 334 292 312M522 488Q560 474 570 432',
    eyes: {l: [290, 432, 43, 56], r: [485, 402, 42, 54], tilt: -8}, mark: [500, 706, -58], tip: [324, 43], neck: [402, 600],
    head: 'M0 0H807V500L620 530L505 576L478 584L470 604H254L200 588L0 540Z', body: 'M0 604H250L257 597V578H504L512 582L556 602H807V1121H0Z',
  },
};
const OneEye: React.FC<{t: number; e: [number, number, number, number]; tilt: number; mood: Look; lx: number; ly: number; side: number; seed: number}> = ({t, e, tilt, mood, lx, ly, side, seed}) => {
  const [x, y, rx, ry] = e,
    b = mood === 'shut' ? 1 : blink(t, seed),
    F = {fill: CREAM};
  let el: React.ReactNode;
  if (mood === 'happy') el = <path d={`M${-rx * 1.12} ${ry * 0.34}Q${-rx * 0.7} ${-ry * 0.62} 0 ${-ry * 0.62}Q${rx * 0.7} ${-ry * 0.62} ${rx * 1.12} ${ry * 0.34}Q${rx * 0.98} ${ry * 0.5} ${rx * 0.76} ${ry * 0.24}Q0 ${-ry * 0.34} ${-rx * 0.76} ${ry * 0.24}Q${-rx * 0.98} ${ry * 0.5} ${-rx * 1.12} ${ry * 0.34}Z`} {...F} />;
  else if (mood === 'think')
    el = (
      <g>
        {[...Array(7)].map((_, i) => {
          const g = t * 5 + (i / 7) * Math.PI * 2;
          return <circle key={i} cx={Math.cos(g) * rx * 0.86} cy={Math.sin(g) * rx * 0.86} r={rx * (0.09 + i * 0.03)} {...F} />;
        })}
      </g>
    );
  else if (mood === 'bulb')
    el = (
      <g transform={`scale(${rx / 34})`}>
        <path d="M-13 26V14Q-32 0 -30 -20A30 30 0 0 1 30 -20Q32 0 13 14V26Z" fill="#ffd34d" />
        <path d="M-12 33H12M-8 42H8" stroke={CREAM} strokeWidth={6} strokeLinecap="round" />
      </g>
    );
  else if (mood === 'heart') el = <path transform={`scale(${(rx / 30) * (1 + 0.08 * sn(t, 0.6))})`} d="M0 34C-46 2 -36 -34 -14 -34Q-3 -34 0 -20Q3 -34 14 -34C36 -34 46 2 0 34Z" fill="#ff9c8a" />;
  else if (mood === 'plate')
    el = (
      <g transform={`scale(${rx / 27})`}>
        <circle r={38} {...F} />
        <circle r={27} fill="none" stroke="#8fc6e6" strokeWidth={4} />
        <path d="M0 0L0 -22A22 22 0 0 1 21 -7Z" fill="#66b43c" />
        <path d="M0 0L21 -7A22 22 0 0 1 13 18Z" fill="#ffb02e" />
        <path d="M0 0L13 18A22 22 0 0 1 -21 -7Z" fill="#fff" stroke="#d8cba8" strokeWidth={2} />
        <path d="M0 0L-21 -7A22 22 0 0 1 0 -22Z" fill="#ffd83a" />
      </g>
    );
  else {
    const k = mood === 'wide' ? 1.16 : 1,
      open = 1 - b * 0.92;
    const id = `ey${Math.round(x)}${Math.round(y)}${mood}`;
    el = (
      <g>
        <clipPath id={id}>
          {mood === 'sad' ? (
            <path d={`M${-rx * 2} ${ry * 2}V${side < 0 ? 0 : -ry * 0.72}L${rx * 2} ${side < 0 ? -ry * 0.72 : 0}V${ry * 2}Z`} />
          ) : mood === 'sly' ? (
            <rect x={-rx * 2} y={-ry * 0.2} width={rx * 4} height={ry * 2} />
          ) : (
            <rect x={-rx * 2} y={-ry * 2} width={rx * 4} height={ry * 4} />
          )}
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <ellipse rx={rx * k} ry={Math.max(4, ry * k * open)} {...F} />
          {/* the shine on the eye tells us where it is looking */}
          {open > 0.5 && <ellipse cx={lx * rx * 0.3 + rx * 0.24} cy={ly * ry * 0.3 - ry * 0.42} rx={rx * 0.2} ry={ry * 0.16} fill="#9ee4ee" opacity={0.95} />}
        </g>
      </g>
    );
  }
  return (
    <g transform={`translate(${x + lx * rx * 0.62} ${y + ly * ry * 0.4}) rotate(${tilt})`}>
      <ellipse rx={rx * 1.75} ry={ry * 1.5} fill="url(#eyeGlow)" />
      {el}
    </g>
  );
};
export const Plaster: React.FC<{x: number; y: number; a: number; s?: number; peel?: number}> = ({x, y, a, s = 1, peel = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 - peel * 0.35)} ${s})`}>
    <rect x={-66} y={-24} width={132} height={50} rx={25} fill={NAVY} opacity={0.2} transform="translate(4 7)" />
    <rect x={-66} y={-25} width={132} height={50} rx={25} fill="#ffc48c" stroke="#a8622c" strokeWidth={6} />
    <rect x={-24} y={-22} width={48} height={44} rx={6} fill="#ffe3c4" />
    {[-50, -38, 38, 50].map((q) => [-8, 8].map((r) => <circle key={q + '' + r} cx={q} cy={r} r={2.8} fill="#c9854a" />))}
    <path d="M0 13C-17 2 -12 -12 -5 -12Q-1 -12 0 -7Q1 -12 5 -12C12 -12 17 2 0 13Z" fill="#ee5f4c" />
  </g>
);
/** a leg of the walking robot, drawn like the painted ones. c = position in the step, from 0 to 1 */
const LEG = {thigh: 104, shin: 188};
const legAt = (c: number, go: number) => {
  const q = c * Math.PI * 2,
    hip = Math.sin(q) * 30 * go,
    knee = (Math.max(0, Math.sin(q + 2.0)) ** 1.3 * 62 + 4) * go,
    h = (hip * Math.PI) / 180,
    s = ((hip - knee) * Math.PI) / 180;
  const kx = Math.sin(h) * LEG.thigh,
    ky = Math.cos(h) * LEG.thigh;
  return {hip, knee, fy: ky + Math.cos(s) * LEG.shin + 14 * Math.abs(Math.sin(s)), kx, ky};
};
const Leg: React.FC<{x: number; y: number; c: number; go: number; far?: boolean}> = ({x, y, c, go, far}) => {
  const l = legAt(c, go);
  return (
    <g transform={`translate(${x} ${y}) rotate(${-l.hip})`} stroke={NAVY} strokeWidth={10} strokeLinejoin="round">
      <rect x={-37} y={-20} width={74} height={LEG.thigh + 30} rx={14} fill="url(#cMetal)" />
      <path d="M-36 34Q0 48 36 34" fill="none" strokeWidth={5} opacity={0.7} />
      <g transform={`translate(0 ${LEG.thigh}) rotate(${l.knee})`}>
        <path d="M-56 0Q-66 -8 -40 -10H42Q60 -8 60 4L66 132H-82Q-84 80 -56 0Z" fill="url(#cBlue)" />
        <path d="M44 14L50 110" stroke="#a5dbf5" strokeWidth={11} strokeLinecap="round" opacity={0.75} />
        <g transform={`translate(0 ${LEG.shin - 4}) rotate(${-l.knee * 0.45 + l.hip * 0.5})`}>
          <path d="M-94 0Q-98 -84 -8 -90Q84 -84 102 -22Q106 0 84 4H-78Q-92 4 -94 0Z" fill={CREAM} />
          <path d="M-88 -8Q-88 -56 -56 -74Q-72 -30 -20 -10Q-52 2 -88 -8Z" fill="#b8cdda" stroke="none" />
          <ellipse cx={36} cy={-62} rx={18} ry={9} fill="#fff" stroke="none" transform="rotate(24 36 -62)" />
        </g>
        <ellipse cy={-2} rx={35} ry={39} fill="url(#cBlue)" />
        <ellipse cx={12} cy={-14} rx={9} ry={14} fill="#a5dbf5" stroke="none" opacity={0.8} transform="rotate(-24 12 -14)" />
      </g>
      {!far && <path d="M-50 24Q-66 -48 6 -52Q62 -50 60 14Q50 -18 6 -20Q-34 -20 -50 24Z" fill="#3785b6" />}
      {far && <rect x={-42} y={-26} width={84} height={150} rx={14} fill="#5d7f94" stroke="none" opacity={0.28} />}
    </g>
  );
};
export type RobotProps = {t: number; pose?: Pose; x: number; y: number; h: number; mood?: Look; lx?: number; ly?: number; flip?: boolean; a?: number; nod?: number; plaster?: boolean; step?: number; go?: number; ping?: number; sq?: number; glass?: React.ReactNode; shade?: boolean; seed?: number; top?: React.ReactNode};
/** x, y = between its feet; h = how tall the robot is on screen. step = where it is in its walk (in steps); needs pose "walk" */
export const Robot: React.FC<RobotProps> = ({t, pose = 'ask', x, y, h, mood = 'calm', lx = 0, ly = 0, flip, a = 0, nod = 0, plaster, step, go = 1, ping = 0, sq = 1, glass, shade = true, seed = 0.4, top}) => {
  const F = FACE[pose],
    k = h / 1281,
    [ax, ay] = F.neck || [F.W / 2, F.H],
    walking = pose === 'walk' && step !== undefined;
  const bob = walking ? 1262 - 962 - Math.max(legAt(step / 2, go).fy, legAt(step / 2 + 0.5, go).fy) : 0;
  const tilt = nod + sn(t, 3.3, seed) * 1.1 + (walking ? Math.sin(step * Math.PI * 2) * 1.6 * go : 0);
  const pic = <Pic id={pose} x={0} y={0} w={F.W} />;
  const face = (
    <g>
      <clipPath id={'gl' + pose}>
        <path d={F.glass} />
      </clipPath>
      <path d={F.glass} fill="#17364c" stroke="#14334a" strokeWidth={3} />
      <g clipPath={`url(#gl${pose})`}>
        <path d={F.light} fill="#294e67" />
        {glass}
        <OneEye t={t} e={F.eyes.l} tilt={F.eyes.tilt} mood={mood} lx={lx} ly={ly} side={-1} seed={seed} />
        <OneEye t={t} e={F.eyes.r} tilt={F.eyes.tilt} mood={mood} lx={lx} ly={ly} side={1} seed={seed} />
      </g>
      <path d={F.shine} stroke="#9db4c2" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.75} />
      {ping > 0 && (
        <g>
          <Glow x={F.tip[0]} y={F.tip[1]} r={150} c="#ffe48a" o={ping} />
          {[0, 1].map((i) => {
            const q = (t * 1.3 + i * 0.5) % 1;
            return <circle key={i} cx={F.tip[0]} cy={F.tip[1]} r={36 + q * 90} fill="none" stroke="#ffb400" strokeWidth={9 * (1 - q)} opacity={ping * (1 - q)} />;
          })}
        </g>
      )}
    </g>
  );
  const [mx, my, ma] = F.mark;
  const mark = plaster ? (
    <Plaster x={mx} y={my} a={ma} s={0.95} />
  ) : pose === 'serve' || pose === 'longing' ? (
    <path transform={`translate(${mx} ${my})`} d="M30 -40Q18 6 -32 40Q-4 2 30 -40Z" fill="#d7e3ea" stroke="#2f6b92" strokeWidth={4} strokeLinejoin="round" />
  ) : null;
  return (
    <g transform={`translate(${x} ${y})`}>
      {shade && <ellipse rx={270 * k} ry={34 * k} fill={NAVY} opacity={0.2} />}
      <g transform={`rotate(${a}) scale(${(flip ? -k : k) * (2 - sq)} ${k * sq * (1 + sn(t, 2.7, seed) * 0.004)}) translate(${-(walking ? 465 : F.W / 2)} ${-F.H})`}>
        <defs>
          <radialGradient id="eyeGlow">
            <stop offset=".35" stopColor="#7fe0ea" stopOpacity=".55" />
            <stop offset="1" stopColor="#7fe0ea" stopOpacity="0" />
          </radialGradient>
        </defs>
        {walking ? (
          <g>
            <g transform={`translate(0 ${bob})`}>
              <clipPath id="wkFront">
                <path d="M646 650H770L800 530H979V800H646Z" />
              </clipPath>
              <clipPath id="wkBody">
                <path d="M243 578H672V907H243Z" />
              </clipPath>
              <clipPath id="wkRear">
                <path d="M0 800L140 684L258 649L290 656L306 700L299 744L262 755L206 774L182 860V990H0Z" />
              </clipPath>
              <Leg x={505} y={962} c={step / 2 + 0.5} go={go} far />
              <g transform={`rotate(${Math.sin(step * Math.PI) * 5 * go} 640 690)`} clipPath="url(#wkFront)">
                {pic}
              </g>
              <path d="M276 855C292 950 372 1008 465 1008C556 1008 622 950 650 855Z" fill={CREAM} stroke={NAVY} strokeWidth={10} />
              <path d="M282 860C300 948 380 1002 465 1002C540 1002 604 966 632 890Q560 984 440 962Q356 940 346 860Z" fill="#b8cdda" />
              <g clipPath="url(#wkBody)">{pic}</g>
              <path d="M247 700A66 66 0 0 0 300 754L306 660H262Q246 680 247 700Z" fill="#4ca6da" />
              <path d="M262 646A68 68 0 0 0 300 758" fill="none" stroke={NAVY} strokeWidth={9} />
              {mark}
              <Leg x={420} y={962} c={step / 2} go={go} />
              <g transform={`rotate(${-Math.sin(step * Math.PI) * 12 * go} 312 692)`} clipPath="url(#wkRear)">
                {pic}
              </g>
            </g>
            <clipPath id="wkHead">
              <path d={F.head} />
            </clipPath>
            <g transform={`translate(0 ${bob}) rotate(${tilt} ${ax} ${ay})`}>
              <g clipPath="url(#wkHead)">{pic}</g>
              {face}
              {top && <g transform={`translate(${F.tip[0]} ${F.tip[1] - 26})`}>{top}</g>}
            </g>
          </g>
        ) : F.head ? (
          <g>
            <clipPath id={'hd' + pose}>
              <path d={F.head} />
            </clipPath>
            <clipPath id={'bd' + pose}>
              <path d={F.body} />
            </clipPath>
            <g clipPath={`url(#bd${pose})`}>{pic}</g>
            {mark}
            <g transform={`rotate(${tilt * (pose === 'ask' ? 0.7 : 1)} ${ax} ${ay})`}>
              <g clipPath={`url(#hd${pose})`}>{pic}</g>
              {face}
              {top && <g transform={`translate(${F.tip[0]} ${F.tip[1] - 26})`}>{top}</g>}
            </g>
            {pose === 'ask' && (
              <g>
                <clipPath id="askHand">
                  <path d="M606 386H794V640H606Z" />
                </clipPath>
                <g clipPath="url(#askHand)">{pic}</g>
              </g>
            )}
          </g>
        ) : (
          <g>
            {pic}
            {mark}
            {face}
            {top && <g transform={`translate(${F.tip[0]} ${F.tip[1] - 26})`}>{top}</g>}
          </g>
        )}
      </g>
    </g>
  );
};
/** where a pixel of a robot picture is on screen */
export const spot = (pose: Pose, x: number, y: number, h: number, px: number, py: number, flip = false): P => {
  const k = h / 1281;
  return [x + (flip ? -1 : 1) * (px - FACE[pose].W / 2) * k, y - (FACE[pose].H - py) * k];
};
/** the robot's hand for close-ups: a bendy arm from (x0,y0) to the finger tip at (x,y) */
export const Hand: React.FC<{x: number; y: number; x0: number; y0: number; s?: number; bend?: number; hold?: boolean}> = ({x, y, x0, y0, s = 1, bend = 0.2, hold}) => {
  const g = (Math.atan2(y - y0, x - x0) * 180) / Math.PI,
    L = Math.hypot(x - x0, y - y0),
    ux = (x - x0) / L,
    uy = (y - y0) / L,
    bx = x - ux * 176 * s,
    by = y - uy * 176 * s,
    mx = (x0 + bx) / 2 - uy * L * bend,
    my = (y0 + by) / 2 + ux * L * bend;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${x0} ${y0}Q${mx} ${my} ${bx} ${by}`} stroke={NAVY} strokeWidth={104 * s} fill="none" />
      <path d={`M${x0} ${y0}Q${mx} ${my} ${bx} ${by}`} stroke="#4ca6da" strokeWidth={90 * s} fill="none" />
      <path d={`M${x0} ${y0 - 22 * s}Q${mx} ${my - 22 * s} ${bx} ${by - 22 * s}`} stroke="#a5dbf5" strokeWidth={14 * s} fill="none" opacity={0.7} />
      <g transform={`translate(${x} ${y}) rotate(${g}) scale(${s})`} stroke={NAVY} strokeWidth={7}>
        {hold ? (
          <g>
            <path d="M-190 -62Q-90 -82 -56 -44L-6 -40Q20 -32 6 -10L-40 -4L4 6Q20 22 -2 34L-60 40Q-100 78 -190 58Z" fill={CREAM} />
            <path d="M-96 -58Q-100 -98 -66 -100Q-44 -98 -48 -56" fill={CREAM} />
          </g>
        ) : (
          <g>
            <path d="M-190 -60Q-120 -84 -78 -38L-14 -30Q8 -24 6 -6Q4 14 -16 14L-78 16Q-60 26 -66 44Q-74 62 -104 62Q-150 74 -190 56Z" fill={CREAM} />
            <path d="M-118 -58Q-122 -98 -90 -98Q-70 -94 -80 -40" fill={CREAM} />
            <path d="M-78 16H-120M-70 40H-116" fill="none" strokeWidth={5} />
          </g>
        )}
        <rect x={-208} y={-68} width={34} height={134} rx={14} fill="#3785b6" />
      </g>
    </g>
  );
};

/* ---------- the girl ---------- */
const girl = {skin: '#cc8d62', brow: '#2a1d18'};
const PEOPLE = {
  girllaugh: {face: [372, 282, 54], ...girl, size: 1.75, tilt: -3},
  girlsit: {face: [393, 392, 76], ...girl, size: 2.35},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'girllaugh');

/* ---------- odds and ends ---------- */
export const Lens: React.FC<{id: string; x: number; y: number; r: number; a?: number; children: any}> = ({id, x, y, r, a = 35, children}) => (
  <g>
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <rect x={r - 6} y={-21} width={r * 1.05} height={42} rx={20} fill="url(#cRed)" stroke={NAVY} strokeWidth={6} />
      <rect x={r - 8} y={-15} width={40} height={30} fill="url(#cBrass)" stroke={NAVY} strokeWidth={5} />
    </g>
    <clipPath id={id}>
      <circle cx={x} cy={y} r={r} />
    </clipPath>
    <circle cx={x} cy={y} r={r} fill="#fff" />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle cx={x} cy={y} r={r + 6} fill="none" stroke={NAVY} strokeWidth={26} />
    <circle cx={x} cy={y} r={r + 6} fill="none" stroke="#f0c65a" strokeWidth={14} />
    <path d={`M${x - r * 0.72} ${y - r * 0.38}A${r * 0.82} ${r * 0.82} 0 0 1 ${x - r * 0.2} ${y - r * 0.79}`} stroke="#fff" strokeWidth={r * 0.07} strokeLinecap="round" fill="none" opacity={0.8} />
  </g>
);
/** a wall of real bricks, w bricks wide. n = how many have been laid (fractions are still falling) */
export const Wall: React.FC<{x: number; y: number; w: number; rows: number; n: number; bw?: number; bh?: number; miss?: number; fallH?: number}> = ({x, y, w, rows, n, bw = 128, bh = 58, miss = -1, fallH = 420}) => (
  <g>
    {[...Array(w * rows)].map((_, i) => {
      const row = Math.floor(i / w),
        c = i % w,
        q = cl(n - i),
        off = row % 2 ? 0.5 : 0;
      if (q <= 0 || i === miss) return null;
      const X = x + (c + off + 0.5) * bw,
        Y = y - row * bh - (1 - q * q) * fallH;
      return (
        <g key={i} transform={`translate(${X} ${Y}) rotate(${(1 - q) * (rnd(i) - 0.5) * 60})`}>
          <BrickArt w={bw - 2} h={bh - 1} />
        </g>
      );
    })}
  </g>
);
export const Twinkle: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string}> = ({t, a, x, y, r = 120, n = 8, c = '#fff'}) => {
  const p = (t - a) / 0.8;
  if (p <= 0 || p >= 1) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * Math.PI * 2 + 0.3;
        return <Spark key={i} x={x + Math.cos(g) * r * eo(p)} y={y + Math.sin(g) * r * eo(p)} r={26 * Math.sin(p * Math.PI)} c={c} />;
      })}
    </g>
  );
};
/** a crumb of leftovers: grey-brown fluff with a grumpy face */
export const Dust: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; feel?: Feel; a?: number}> = ({t, x, y, s = 1, seed = 0, feel = 'sleep', a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`}>
    <g fill={['#cbb59c', '#b9ab9d', '#d6c2a0'][Math.floor(rnd(seed) * 3)]} stroke="#7a6552" strokeWidth={8}>
      {[0, 1].map((k) => [...Array(9)].map((_, i) => <circle key={k + '' + i} cx={Math.cos(i * 0.698) * 30} cy={-38 + Math.sin(i * 0.698) * 27} r={13 + rnd(i + seed) * 5} stroke={k ? 'none' : undefined} />))}
      <circle cy={-38} r={32} stroke="none" />
    </g>
    <Mug t={t} y={-42} s={0.9} feel={feel} seed={seed} ink="#4e3d30" />
  </g>
);

/* ---------- sets ---------- */
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; t: number; a: number; x?: number; y?: number; d?: number; c?: string; children: any}> = ({id, t, a, x = 960, y = 540, d = 0.5, c = '#fff', children}) => {
  if (t < a) return null;
  const p = pr(t, a, a + d, ei);
  if (p >= 1) return <g>{children}</g>;
  return (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 1950} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 1950} fill="none" stroke={c} strokeWidth={46} />
    </g>
  );
};
/** hides what stands behind a counter or a table: only the part above y is seen */
export const Behind: React.FC<{id: string; y?: number; d?: string; children: any}> = ({id, y = 0, d, children}) => (
  <g>
    <clipPath id={id}>
      <path d={d || `M-600 -1200H2600V${y}H-600Z`} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
/** the edge of the kitchen's stone counter, for <Behind d={COUNTER}> */
export const COUNTER = 'M-600 -1200H2600V1400H2000L1722 967H262L60 1110V1400H-600Z';
/** the edge of the dining table */
export const TABLETOP = 'M-600 -1200H2600V1400H1662V965L1482 842H440L268 965V1400H-600Z';
/** the breakfast table for close shots: a checked cloth running away from us */
export const Cloth: React.FC<{y?: number}> = ({y = 640}) => {
  const vy = y - 900,
    at0 = (u: number, yy: number) => 960 + (u * (yy - vy)) / 900;
  const rows = [0, 40, 92, 158, 242, 348, 480, 640];
  return (
    <g>
      <rect x={-300} y={y} width={2520} height={900} fill="#fffdf6" />
      {[...Array(15)].map((_, i) => {
        const u = -1400 + i * 200;
        return <polygon key={i} points={`${at0(u, y)},${y} ${at0(u + 100, y)},${y} ${at0(u + 100, y + 640)},${y + 640} ${at0(u, y + 640)},${y + 640}`} fill="#8fcbea" opacity={0.42} />;
      })}
      {rows.map((q, i) => (i % 2 || i > 6 ? null : <rect key={i} x={-300} y={y + q} width={2520} height={rows[i + 1] - q} fill="#8fcbea" opacity={0.42} />))}
      <rect x={-300} y={y - 5} width={2520} height={10} fill="#5b93b3" />
    </g>
  );
};
export const Hang: React.FC<{t: number; x: number; y: number; s?: number; on: number; l?: number}> = ({t, x, y, s = 0.5, on, l = 26}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.6, x / 700) * 4})`}>
    <path d={`M0 0V${l}`} stroke={NAVY} strokeWidth={4} />
    <g transform={`translate(0 ${l}) scale(${s} ${-s})`}>
      <BulbArt on={on} />
    </g>
  </g>
);
export const Bone: React.FC<{l: number; w?: number}> = ({l, w = 62}) => (
  <g>
    <path d={`M${-w * 0.32} ${-w * 0.5}V${-l + w * 0.5}C${-w * 1.05} ${-l + w * 0.62} ${-w * 0.95} ${-l - w * 0.42} ${-w * 0.36} ${-l - w * 0.2}Q0 ${-l + w * 0.1} ${w * 0.36} ${-l - w * 0.2}C${w * 0.95} ${-l - w * 0.42} ${w * 1.05} ${-l + w * 0.62} ${w * 0.32} ${-l + w * 0.5}V${-w * 0.5}C${w * 1.05} ${-w * 0.62} ${w * 0.95} ${w * 0.42} ${w * 0.36} ${w * 0.2}Q0 ${-w * 0.1} ${-w * 0.36} ${w * 0.2}C${-w * 0.95} ${w * 0.42} ${-w * 1.05} ${-w * 0.62} ${-w * 0.32} ${-w * 0.5}Z`} fill="url(#cCurd)" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${-w * 0.12} ${-w * 0.8}V${-l + w * 0.9}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
  </g>
);
export const Germ: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; feel?: Feel; a?: number}> = ({t, x, y, s = 1, seed = 0, feel = 'cross', a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a + sn(t, 0.5, rnd(seed)) * 8})`}>
    {[...Array(10)].map((_, i) => (
      <g key={i} transform={`translate(0 -42) rotate(${i * 36 + sn(t, 0.8, i * 0.3) * 6})`}>
        <path d="M0 -34V-52" stroke="#4e2d78" strokeWidth={6} />
        <circle cy={-55} r={7} fill="#d9b8f2" stroke="#4e2d78" strokeWidth={3.5} />
      </g>
    ))}
    <circle cy={-42} r={38} fill="url(#cGerm)" stroke="#4e2d78" strokeWidth={4.5} />
    <Mug t={t} y={-46} s={1} feel={feel} seed={seed} ink="#2f1650" />
  </g>
);
/** wind-up teeth. open: 0 shut to 1 wide */
export const Teeth: React.FC<{t: number; x: number; y: number; s?: number; open: number}> = ({t, x, y, s = 1, open}) => {
  const jaw = (d: number) => (
    <g transform={`translate(60 -60) rotate(${d * open * 26}) translate(-60 60)`}>
      <path d={d < 0 ? 'M-78 -58Q-82 -118 -6 -122Q64 -120 66 -58Z' : 'M-78 -58Q-82 -6 -6 -4Q64 -6 66 -58Z'} fill="url(#cRed)" stroke="#7a1f1a" strokeWidth={5} strokeLinejoin="round" />
      {[-68, -42, -16, 10, 36].map((q) => (
        <rect key={q} x={q} y={d < 0 ? -84 : -58} width={25} height={26} rx={6} fill="#fff" stroke="#7a1f1a" strokeWidth={3.4} />
      ))}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={2} rx={84} ry={9} fill={BARK} opacity={0.2} />
      <g transform={`translate(74 -62) scale(1 ${Math.cos(t * 9)})`}>
        <path d="M0 0H22" stroke={NAVY} strokeWidth={9} />
        <path d="M22 0Q30 -26 46 -16Q54 0 46 16Q30 26 22 0Z" fill="url(#cBrass)" stroke={NAVY} strokeWidth={5} />
      </g>
      {[-34, 26].map((q) => (
        <path key={q} d={`M${q - 20} 0Q${q - 22} -16 ${q} -16Q${q + 22} -14 ${q + 22} 0Z`} fill="#4ca6da" stroke={NAVY} strokeWidth={4.5} strokeLinejoin="round" />
      ))}
      <g transform="translate(0 -8)">
        {jaw(1)}
        {jaw(-1)}
      </g>
    </g>
  );
};
export const Hat: React.FC<{c?: string}> = ({c = 'cBanana'}) => (
  <g stroke={BARK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-34 6Q-34 -30 0 -32Q34 -30 34 6Z" fill={`url(#${c})`} />
    <path d="M-46 6H46" strokeWidth={13} strokeLinecap="round" />
    <path d="M-45 6H45" stroke="#ffe88f" strokeWidth={6} strokeLinecap="round" />
    <path d="M-8 -30V2M8 -30V2" strokeWidth={3} opacity={0.5} />
  </g>
);
