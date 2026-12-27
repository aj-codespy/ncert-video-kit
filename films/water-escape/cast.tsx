// The cast, props and sets of this film. People and places are painted (pictures.json); water and everything it touches is drawn here so it can act.
import React from 'react';
import {Eye, Face, Pic, Place, Spark, back, blink, cl, eo, fly, hOf, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const NAVY = '#143a5c'; // outlines and lettering
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 0 → 1 → 0 around a moment */
export const bump = (t: number, a: number, d: number) => Math.sin(cl((t - a) / d) * Math.PI);

/* ---- the girl ---- */
const skin = {skin: '#d9945d', brow: '#17130f', lips: '#8c3a2c', size: 1.55};
const PEOPLE = {
  crouch: {face: [462, 262, 50], ...skin, tilt: 9},
  lost: {face: [377, 268, 52], ...skin},
  inspect: {face: [556, 262, 52], ...skin, tilt: 9},
  walk: {face: [500, 236, 40], ...skin},
  point: {face: [408, 236, 47], ...skin, tilt: -3},
  shiver: {face: [217, 262, 52], ...skin},
  offer: {face: [440, 236, 47], ...skin, tilt: 2},
  cheer: {face: [386, 214, 48], ...skin, tilt: -7},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
const made = makePeople(PEOPLE as Record<Pose, Person>, 'lost');
export const at = made.at;
type GirlP = {t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number};
export const Girl: React.FC<GirlP> = (p) => {
  if (p.id !== 'walk') return <made.Kid {...p} />;
  const {t, x, y, gh, a = 0, flip, mood = 'calm', lx = 0.7, ly = 0} = p,
    W = 751,
    H = hOf('walk', W),
    k = gh / 1255;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(${-W / 2} ${-H})`}>
      <Pic id="walk" x={0} y={0} w={W} />
      <Eye x={502} y={236} r={19} ry={29} lx={lx} ly={ly} p={0.62} skin="#d9945d" closed={mood === 'happy' ? 1 : blink(t, 0.5)} happy={mood === 'happy'} brow={[mood === 'shock' ? 0.75 : 0.45, mood === 'worry' ? 14 : -6, 4]} bc="#17130f" line="#1c1c33" />
      <ellipse cx={478} cy={292} rx={17} ry={11} fill="#f0584a" opacity=".3" />
      <path d={mood === 'shock' ? 'M518 312q16 -4 12 8q-10 8 -12 -8Z' : 'M500 308Q514 326 534 311'} stroke="#8c3a2c" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
};
export const GShade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.24}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.1} fill="#3d4a86" opacity={o} />;

/* ---- the camera: like fly, but always inside the painting, so what is pinned to it stays put ---- */
export const shot = (t: number, stops: [number, number, number, number][], drift = 1): View => {
  const v = fly(t, stops, drift),
    z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y), r: 0};
};
/** a painted place that the action is pinned to */
export const Set: React.FC<{id: string; v: View; children?: any}> = ({id, v, children}) => (
  <Place id={id} v={v} d={1}>
    {children}
  </Place>
);
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x?: number; y?: number; p: number; c?: string; children: any}> = ({id, x = 960, y = 540, p, c = '#ffffff', children}) =>
  p <= 0 ? null : (
    <g>
      {p < 1 && (
        <clipPath id={id}>
          <circle cx={x} cy={y} r={p * 2150} />
        </clipPath>
      )}
      <g clipPath={p < 1 ? `url(#${id})` : undefined}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={40 * (1 - p) + 10} />}
    </g>
  );
/** a bank of cloud that sweeps past: we are flying up (dir 1) or falling (dir -1). It hides everything at p = 0.5 */
export const CloudSweep: React.FC<{p: number; dir?: number}> = ({p, dir = 1}) =>
  p <= 0 || p >= 1 ? null : (
    <g transform={`translate(0 ${dir * mix(-2100, 2100, p)})`}>
      <rect x={-60} y={-250} width={2040} height={1640} fill="#ffffff" />
      {[...Array(9)].map((_, k) => (
        <g key={k}>
          {[...Array(11)].map((_, i) => (
            <circle key={i} cx={-40 + i * 205 + (k % 2) * 100 + (rnd(i + k * 13) - 0.5) * 70} cy={-250 + k * 200 + (rnd(i * 3 + k * 7) - 0.5) * 70} r={150 + rnd(i * 5 + k) * 50} fill="url(#wCloud)" />
          ))}
        </g>
      ))}
    </g>
  );

/** the colours of round and shiny things; one <Paint/> in every scene */
const stops = (a: string[], at: number[]) => a.map((c, i) => <stop key={i} offset={at[i]} stopColor={c} />);
export const Paint: React.FC = () => (
  <defs>
    {[
      ['#eafdff', '#6fdcf5', '#2a9fe0', '#1673b8'],
      ['#f0fffb', '#7eeadf', '#24b3c4', '#0f7f9a'],
      ['#f3f8ff', '#92cbff', '#4a8df0', '#2a5fc0'],
    ].map((c, i) => (
      <radialGradient key={i} id={'wDew' + i} cx=".36" cy=".34" r=".8">
        {stops(c, [0, 0.38, 0.8, 1])}
      </radialGradient>
    ))}
    <linearGradient id="wCase" x1="0" x2="0" y1="0" y2="1">{stops(['#ffcf6b', '#ff9a33', '#ec6416'], [0, 0.45, 1])}</linearGradient>
    <radialGradient id="wHeat">
      <stop offset="0" stopColor="#ffb52e" stopOpacity=".85" />
      <stop offset=".5" stopColor="#ff9a33" stopOpacity=".34" />
      <stop offset="1" stopColor="#ff9a33" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="wPool" x1="0" x2="0" y1="0" y2="1">{stops(['#bff1ff', '#6fd3f3', '#36a9df'], [0, 0.45, 1])}</linearGradient>
    <linearGradient id="wSteel" x1="0" x2="1" y1="0" y2="0">{stops(['#8fa6b5', '#f6fbfd', '#c3d2db', '#ffffff', '#8ea4b2'], [0, 0.22, 0.5, 0.74, 1])}</linearGradient>
    <linearGradient id="wPlate" x1="0" x2="0.6" y1="0" y2="1">{stops(['#ffffff', '#cddbe3', '#a9bdca'], [0, 0.55, 1])}</linearGradient>
    <linearGradient id="wLemon" x1="0" x2="0" y1="0" y2="1">{stops(['#fff7a8', '#ffe45c', '#ffcf3a'], [0, 0.4, 1])}</linearGradient>
    <linearGradient id="wGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".75" />
      <stop offset=".18" stopColor="#dff5ff" stopOpacity=".18" />
      <stop offset=".8" stopColor="#bfe8f8" stopOpacity=".18" />
      <stop offset="1" stopColor="#8fcfe8" stopOpacity=".6" />
    </linearGradient>
    <linearGradient id="wCold" x1="0" x2="1" y1="0" y2="0">{stops(['#ffffff', '#d8f4ff', '#a6e0f8', '#8fd3f2'], [0, 0.12, 0.5, 1])}</linearGradient>
    <radialGradient id="wClay" cx=".34" cy=".26" r=".9">{stops(['#ffd2a4', '#ee9a5e', '#d26c38', '#a84c26'], [0, 0.38, 0.78, 1])}</radialGradient>
    <linearGradient id="wSoil" x1="0" x2="0" y1="0" y2="1">{stops(['#d39a68', '#b87646', '#9a5b34'], [0, 0.5, 1])}</linearGradient>
    <linearGradient id="wKettle" x1="0" x2="1" y1="0" y2="1">{stops(['#fff2a6', '#ffd23f', '#f0a51d'], [0, 0.45, 1])}</linearGradient>
    <radialGradient id="wSun" cx=".4" cy=".35" r=".75">{stops(['#fffbd0', '#ffe25a', '#ffbf2b'], [0, 0.5, 1])}</radialGradient>
    <linearGradient id="wScarf" x1="0" x2="0" y1="0" y2="1">{stops(['#ff9d8a', '#ef5a4c'], [0, 1])}</linearGradient>
    <linearGradient id="wCloud" x1="0" x2="0" y1="0" y2="1">{stops(['#ffffff', '#ffffff', '#dcebf8'], [0, 0.3, 1])}</linearGradient>
    <linearGradient id="wShell" x1="0" x2="1" y1="0" y2="1">{stops(['#f3d9ff', '#c79af0', '#8f62c8'], [0, 0.5, 1])}</linearGradient>
    <linearGradient id="wFridge" x1="0" x2="0" y1="0" y2="1">{stops(['#ffffff', '#dff7ff', '#aee6fb'], [0, 0.5, 1])}</linearGradient>
  </defs>
);

/* ---- a small orange suitcase of heat. x, y = its handle ---- */
export const Case: React.FC<{t: number; x: number; y: number; s?: number; a?: number; glow?: number; open?: number; seed?: number}> = ({t, x, y, s = 1, a = 0, glow = 1, open = 0, seed = 0}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <circle cy={26} r={62 + 6 * sn(t, 1.1, rnd(seed))} fill="url(#wHeat)" opacity={glow} />
      <g stroke="#8a3208" strokeWidth={3}>
        {open > 0 && (
          <g transform={`translate(0 10) scale(1 ${-open})`}>
            <rect x={-31} y={0} width={62} height={34} rx={8} fill="#ffb65a" />
            <rect x={-24} y={5} width={48} height={23} rx={5} fill="#ffe9b8" strokeWidth={2} />
          </g>
        )}
        <path d={`M-12 8V0Q-12 -8 0 -8Q12 -8 12 0V8`} fill="none" strokeWidth={6} opacity={1 - open} />
        <rect x={-31} y={8} width={62} height={42} rx={9} fill="url(#wCase)" />
        <path d="M-17 8V50M17 8V50" strokeWidth={6} stroke="#b84a10" />
        <path d="M-17 8V50M17 8V50" strokeWidth={2.4} stroke="#ffe08a" />
        {[-7, 0, 7].map((q) => (
          <path key={q} d={`M${q} 38q-4 -5 0 -9t0 -9`} fill="none" stroke="#fff6cf" strokeWidth={3} />
        ))}
        <path d="M-25 14H25" stroke="#fff3c2" strokeWidth={3.4} opacity=".8" />
      </g>
    </g>
  );

/* ---- a drop of water. Solid when it is liquid; ghost = 1 is the same drop as a thin dotted outline, for vapour that nobody can see ---- */
export type Feel = 'calm' | 'joy' | 'shock' | 'sly' | 'guilty' | 'cold' | 'strain' | 'whistle' | 'shh';
const INK = '#10395c';
export const DewFace: React.FC<{t: number; feel: Feel; lx: number; ly: number; seed: number; lid?: string}> = ({t, feel, lx, ly, seed, lid = '#5cc6ec'}) => {
  const shut = blink(t, rnd(seed * 3.1) * 2.6) > 0.5,
    sh = feel === 'shock',
    ex = sh ? 11.5 : 9.5,
    ey = sh ? 14.5 : feel === 'cold' ? 8.5 : 12;
  return (
    <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
      {[-1, 1].map((d) =>
        feel === 'joy' || (shut && !sh) ? (
          <path key={d} d={feel === 'joy' ? `M${d * 15 - 8} 0q8 -12 16 0` : `M${d * 15 - 8} -1q8 6 16 0`} strokeWidth={4} />
        ) : feel === 'strain' ? (
          <path key={d} d={`M${d * 21} -9L${d * 9} -2L${d * 21} 5`} strokeWidth={4} />
        ) : (
          <g key={d}>
            <ellipse cx={d * 15} cy={-2} rx={ex} ry={ey} fill="#fff" strokeWidth={2.2} />
            <circle cx={d * 15 + lx * 4} cy={-2 + ly * 5} r={sh ? 4.2 : 5.8} fill={INK} stroke="none" />
            <circle cx={d * 15 + lx * 4 + 2} cy={-4.4 + ly * 5} r={1.9} fill="#fff" stroke="none" />
            {feel === 'sly' && <path d={`M${d * 15 - 10.5} ${-5 - d}H${d * 15 + 10.5}Q${d * 15 + 9} -15.5 ${d * 15} -15.5Q${d * 15 - 9} -15.5 ${d * 15 - 10.5} ${-5 - d}Z`} fill={lid} strokeWidth={2.6} />}
          </g>
        ),
      )}
      {(feel === 'guilty' || feel === 'cold') && [-1, 1].map((d) => <path key={d} d={`M${d * 24} -17L${d * 8} -22`} strokeWidth={3.6} />)}
      {sh && [-1, 1].map((d) => <path key={d} d={`M${d * 22} -23Q${d * 14} -28 ${d * 7} -23`} strokeWidth={3.6} />)}
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * 28} cy={13} rx={7} ry={4.4} fill={feel === 'strain' ? '#ff4d5e' : '#ff8aa0'} opacity={feel === 'strain' ? 0.75 : 0.5} stroke="none" />
      ))}
      {feel === 'joy' ? (
        <path d="M-11 11Q0 32 11 11Z" fill="#8c1f3a" strokeWidth={2.6} />
      ) : sh ? (
        <ellipse cy={21} rx={5.5} ry={7.5} fill="#8c1f3a" strokeWidth={2.4} />
      ) : feel === 'whistle' || feel === 'shh' ? (
        <circle cx={feel === 'shh' ? 0 : 3} cy={18} r={4} fill="#8c1f3a" strokeWidth={2.4} />
      ) : feel === 'cold' || feel === 'strain' ? (
        <g>
          <rect x={-13} y={13} width={26} height={11} rx={4} fill="#fff" strokeWidth={2.6} />
          <path d="M-7 13V24M0 13V24M7 13V24" strokeWidth={1.8} />
        </g>
      ) : (
        <path d={feel === 'guilty' ? 'M-10 19q5 -6 10 0t10 -1' : feel === 'sly' ? 'M-10 14Q4 24 13 11' : 'M-9 14Q0 23 9 14'} strokeWidth={3.8} />
      )}
    </g>
  );
};
const KITS = [0, 2, 3, 4, 5, 6, 7, 0];
/** kit 1 = the round glasses, worn only by the clumsy one */
const Extra: React.FC<{k: number}> = ({k}) => (
  <g stroke={INK} strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" fill="none">
    {k === 1 && (
      <g stroke="#d0342c" strokeWidth={3.8}>
        <circle cx={-15} cy={-2} r={14.5} fill="#fff" fillOpacity=".18" />
        <circle cx={15} cy={-2} r={14.5} fill="#fff" fillOpacity=".18" />
        <path d="M-2 -4Q0 -7 2 -4M-29 -4L-41 -9M29 -4L41 -9" />
      </g>
    )}
    {k === 2 && <path d="M8 -46L-12 -58V-34ZM8 -46L28 -58V-34Z" fill="#ff6f91" />}
    {k === 3 && <path d="M0 9Q-7 3 -19 11Q-9 17 0 12Q9 17 19 11Q7 3 0 9Z" fill="#7a4a2a" strokeWidth={2} />}
    {k === 4 && <path d="M2 -70Q-2 -92 -20 -90Q-18 -74 2 -70Q6 -90 24 -86Q20 -72 2 -70Z" fill="#7fd06a" />}
    {k === 5 && <path d="M-33 -26Q-28 -62 0 -62Q28 -62 33 -26Q0 -40 -33 -26Z" fill="#ffc93c" />}
    {k === 6 && [-1, 1].map((d) => <path key={d} d={`M${d * 20} -13l${d * 7} -6M${d * 24} -8l${d * 8} -3`} strokeWidth={3} />)}
    {k === 7 && <path d="M-30 -30Q0 -46 30 -30L31 -21Q0 -37 -31 -21Z" fill="#ff8a3d" />}
  </g>
);
type DewP = {
  t: number; x: number; y: number; r?: number; feel?: Feel; seed?: number; kit?: number; lx?: number; ly?: number; ghost?: number; o?: number;
  /** stand: y is the floor. go: how briskly it walks */ stand?: boolean; go?: number; pace?: number; limbs?: boolean;
  /** where the hands are, in a body 100 wide */ hl?: P; hr?: P;
  a?: number; sq?: number; bag?: number; scarf?: number; umb?: number; flip?: boolean;
};
export const Dew: React.FC<DewP> = ({t, x, y, r = 50, feel = 'calm', seed = 1, kit, lx = 0.4, ly = 0, ghost = 0, o = 1, stand, go = 0, pace = 2, limbs = true, hl, hr, a = 0, sq = 1, bag = 0, scarf = 0, umb = 0, flip}) => {
  if (r <= 0.6 || o <= 0) return null;
  const k = r / 50,
    ph = (t * pace + rnd(seed * 3.3)) * Math.PI * 2,
    bob = go ? Math.abs(Math.sin(ph)) * 6 * go : 0,
    tip = sn(t, 1.7, rnd(seed)) * 5 - go * 7,
    br = 1 + sn(t, 2.1, rnd(seed * 2)) * 0.012,
    body = `M${tip} -80C${tip * 0.3 + 9} -54 47 -30 47 8A47 46 0 0 1 -47 8C-47 -30 ${tip * 0.3 - 9} -54 ${tip} -80Z`,
    K = kit ?? KITS[Math.floor(rnd(seed * 5.13 + 2) * 8)],
    cold = feel === 'cold' ? Math.sin(t * 46 + seed) * 1.6 : 0,
    L: P = hl || [-57 - Math.sin(ph) * 9 * go, 32 + Math.cos(ph) * 5 * go],
    R: P = hr || [57 + Math.sin(ph) * 9 * go, 32 - Math.cos(ph) * 5 * go];
  const limb = (d: string, g: boolean, w = 7) =>
    g ? (
      <path d={d} stroke="#3579b8" strokeWidth={3.6} strokeDasharray="0.5 8" />
    ) : (
      <g>
        <path d={d} stroke={INK} strokeWidth={w + 4.5} />
        <path d={d} stroke="#58c4ec" strokeWidth={w} />
      </g>
    );
  const layer = (g: boolean) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {limbs &&
        [-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * 16 + Math.sin(q) * 15 * go,
            fy = 74 - Math.max(0, Math.cos(q)) * 12 * go;
          return (
            <g key={d}>
              {limb(`M${d * 16} ${46 - bob}Q${(d * 16 + fx) / 2 + 3 * go} ${60 - bob / 2} ${fx} ${fy - 4}`, g)}
              <path d={`M${fx - 9} ${fy + 3}Q${fx - 9} ${fy - 9} ${fx + 3} ${fy - 9}Q${fx + 16} ${fy - 7} ${fx + 16} ${fy + 3}Z`} fill={g ? '#ffffff55' : '#ffffff'} stroke={g ? '#3579b8' : INK} strokeWidth={g ? 2.8 : 3} strokeDasharray={g ? '0.5 7' : undefined} />
            </g>
          );
        })}
      <g transform={`translate(${cold} ${-bob}) scale(${br} ${2 - br})`}>
        {g ? (
          <g>
            <path d={body} fill="#ffffff" fillOpacity=".4" stroke="#ffffff" strokeOpacity=".75" strokeWidth={11} />
            <path d={body} stroke="#2468a8" strokeWidth={5} strokeDasharray="0.5 10" />
          </g>
        ) : (
          <g>
            <path d={body} fill={`url(#wDew${Math.floor(rnd(seed * 8.7) * 3)})`} stroke={INK} strokeWidth={3.8} />
            <path d="M-34 24Q-14 50 20 42Q36 36 40 16Q26 34 0 34Q-20 34 -34 24Z" fill="#d6fbff" opacity=".55" />
            <path d="M-31 -14Q-26 -34 -10 -46" stroke="#ffffff" strokeWidth={8} opacity=".9" />
            <circle cx={-35} cy={2} r={3.8} fill="#ffffff" opacity=".9" />
          </g>
        )}
        <g opacity={g ? 0.66 : 1}>
          <DewFace t={t} feel={feel} lx={lx} ly={ly} seed={seed} />
          <Extra k={K} />
        </g>
        {scarf > 0 && !g && (
          <g stroke="#9c2a22" strokeWidth={2.8} opacity={cl(scarf * 3)} transform={`translate(0 ${(1 - scarf) * -60})`}>
            <path d={`M30 36L${46 + sn(t, 0.9) * 4} 66L${28 + sn(t, 0.9) * 4} 72L18 40Z`} fill="url(#wScarf)" />
            <path d="M-45 22Q0 46 45 22L41 38Q0 60 -41 38Z" fill="url(#wScarf)" />
            <path d="M-22 34l-3 13M0 39v13M22 34l3 13" stroke="#ffe2b8" strokeWidth={4} />
          </g>
        )}
      </g>
      {limbs && (
        <g transform={`translate(${cold} ${-bob})`}>
          {bag > 0 && <Case t={t} x={R[0]} y={R[1] + 4} s={bag} a={sn(t, 1.3, rnd(seed)) * 7} seed={seed} />}
          {umb > 0 && (
            <g transform={`translate(${R[0]} ${R[1]}) scale(${umb}) rotate(${sn(t, 1.9, rnd(seed)) * 6})`} stroke={INK} strokeWidth={3.4}>
              <path d="M0 14V-104" strokeWidth={5} stroke="#8a5a2c" />
              <path d="M-66 -92Q-58 -150 0 -152Q58 -150 66 -92Q50 -104 33 -92Q17 -104 0 -92Q-17 -104 -33 -92Q-50 -104 -66 -92Z" fill={['#ff6f61', '#ffc93c', '#ff9fc0', '#7fd6c2'][Math.floor(rnd(seed * 4.4) * 4)]} />
              <path d="M0 -152Q-26 -130 -33 -92M0 -152Q26 -130 33 -92" stroke="#ffffff" strokeWidth={3} opacity=".7" />
            </g>
          )}
          {([[-1, L], [1, R]] as [number, P][]).map(([d, h]) => (
            <g key={d}>
              {limb(`M${d * 42} 14Q${d * 58} ${(14 + h[1]) / 2 + 4} ${h[0]} ${h[1]}`, g, 6)}
              <circle cx={h[0]} cy={h[1]} r={8.4} fill={g ? '#ffffff88' : '#ffffff'} stroke={g ? '#3579b8' : INK} strokeWidth={g ? 2.8 : 3} strokeDasharray={g ? '0.5 6' : undefined} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y - (stand ? 77 * k * sq : 0)}) rotate(${a}) scale(${(flip ? -k : k) * (2 - sq)} ${k * sq})`} opacity={o}>
      {stand && ghost < 0.5 && <ellipse cy={78} rx={42} ry={7} fill="#2b5a8c" opacity=".22" />}
      {ghost < 0.99 && <g opacity={1 - ghost}>{layer(false)}</g>}
      {ghost > 0.01 && <g opacity={ghost * 0.95}>{layer(true)}</g>}
    </g>
  );
};
/** rings that spread where something breaks the surface */
export const Rings: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; f?: number; c?: string}> = ({t, a, x, y, r = 170, n = 3, f = 0.24, c = '#ffffff'}) => (
  <g fill="none" stroke={c}>
    {[...Array(n)].map((_, i) => {
      const p = cl((t - a - i * 0.16) / 1.1);
      return p <= 0 || p >= 1 ? null : <ellipse key={i} cx={x} cy={y} rx={r * eo(p)} ry={r * f * eo(p)} strokeWidth={9 * (1 - p)} opacity={1 - p} />;
    })}
  </g>
);
/** water thrown up by a hit */
export const Splash: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; r?: number; seed?: number}> = ({t, a, x, y, n = 14, v = 520, r = 11, seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > 0.9) return null;
  return (
    <g fill="#8fe2fa" stroke="#2f86bd" strokeWidth={2.4}>
      {[...Array(n)].map((_, i) => {
        const g = -Math.PI * (0.1 + 0.8 * ((i * 0.618 + seed * 0.37) % 1)),
          s = v * (0.5 + 0.6 * rnd(i * 7 + seed));
        return <circle key={i} cx={x + Math.cos(g) * s * d} cy={y + Math.sin(g) * s * d + 1100 * d * d} r={r * (0.5 + rnd(i)) * (1 - d * 0.8)} />;
      })}
    </g>
  );
};

/* ---- the paper boat. x, y = the middle of its waterline ---- */
export const Boat: React.FC<{t: number; x: number; y: number; s?: number; a?: number; feel?: Feel; lx?: number; ly?: number; wet?: number; flip?: boolean}> = ({t, x, y, s = 1, a = 0, feel = 'calm', lx = 0, ly = 0, wet = 0, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke="#8c1a1c" strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 -168L-72 -44H72Z" fill="#ff8b75" />
    <path d="M0 -168L72 -44H8Z" fill="#e8473f" stroke="none" />
    <path d="M0 -168L4 -44" strokeWidth={3} fill="none" />
    <path d="M-158 -92L-52 -56H52L158 -92L92 34H-92Z" fill="#f4574b" />
    <path d="M-158 -92L-52 -56L-92 34Z" fill="#ff9682" stroke="none" />
    <path d="M158 -92L52 -56L92 34Z" fill="#cf352f" stroke="none" />
    <path d="M-158 -92L-52 -56H52L158 -92L92 34H-92Z" fill="none" />
    <path d="M-52 -56L-92 34M52 -56L92 34" strokeWidth={2.6} fill="none" opacity=".5" />
    <path d="M-150 -84L-60 -53" stroke="#ffd6cc" strokeWidth={5} opacity=".9" />
    <g transform="translate(0 -14) scale(1.22)">
      <DewFace t={t} feel={feel} lx={lx} ly={ly} seed={4} />
    </g>
    {wet > 0 && <path d="M-88 22Q-60 6 -30 20T30 20T88 22L92 34H-92Z" fill="#a8201f" opacity={0.4 * wet} stroke="none" />}
  </g>
);
export const Anchor: React.FC<{x: number; y: number; bx: number; by: number; s?: number; a?: number}> = ({x, y, bx, by, s = 1, a = 0}) => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d={`M${bx} ${by}Q${(bx + x) / 2} ${Math.max(by, y) + 26} ${x} ${y - 40 * s}`} stroke="#a77b45" strokeWidth={6} />
    <path d={`M${bx} ${by}Q${(bx + x) / 2} ${Math.max(by, y) + 26} ${x} ${y - 40 * s}`} stroke="#f0d2a0" strokeWidth={2.4} strokeDasharray="6 7" />
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {[14, 7].map((w, i) => (
        <g key={w} stroke={i ? '#8fa9bd' : NAVY} strokeWidth={w}>
          <circle cy={-34} r={8} />
          <path d="M0 -26V26M-16 -14H16M-30 4Q-26 28 0 28Q26 28 30 4" />
        </g>
      ))}
    </g>
  </g>
);

/* ---- the puddle. k = how much of it is left; face = it looks back at you ---- */
export const Puddle: React.FC<{t: number; x: number; y: number; w?: number; k: number; face?: Feel | null; lx?: number; seed?: number; shades?: number; fx?: number}> = ({t, x, y, w = 290, k, face, lx = 0, seed = 0, shades = 0, fx = 0}) => {
  if (k <= 0.004) return null;
  const pts = [...Array(12)].map((_, i) => {
      const g = (i / 12) * Math.PI * 2,
        q = 1 + (rnd(i + seed) - 0.5) * 0.16 + sn(t, 3, rnd(i * 3)) * 0.012;
      return [Math.cos(g) * w * q, Math.sin(g) * w * 0.2 * q];
    }),
    mid = (i: number) => [(pts[i % 12][0] + pts[(i + 1) % 12][0]) / 2, (pts[i % 12][1] + pts[(i + 1) % 12][1]) / 2],
    d = `M${mid(11)}` + pts.map((p, i) => `Q${p} ${mid(i)}`).join('') + 'Z',
    id = 'pud' + Math.round(w) + seed;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d={d} transform="translate(0 5)" fill="#7a86b0" opacity=".35" />
      <path d={d} fill="url(#wPool)" stroke="#2a86bd" strokeWidth={5} />
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <ellipse cx={-w * 0.3} cy={-w * 0.1} rx={w * 0.34} ry={w * 0.05} fill="#fff" opacity=".55" />
        <ellipse cx={w * 0.42} cy={-w * 0.06} rx={w * 0.22} ry={w * 0.032} fill="#fff" opacity=".5" />
        {[...Array(9)].map((_, i) => (
          <rect key={i} x={(rnd(i * 3) - 0.5) * w * 1.7 + sn(t, 4, rnd(i)) * 18} y={(rnd(i * 7) - 0.4) * w * 0.3} width={w * 0.26 * Math.abs(sn(t, 3, rnd(i * 5)))} height={4} rx={2} fill="#fff" opacity=".7" />
        ))}
      </g>
      {face && (
        <g transform={`translate(${fx} ${w * 0.02}) scale(${w / 170} ${w / 200})`}>
          <DewFace t={t} feel={face} lx={lx} ly={0} seed={6} />
          {shades > 0 && (
            <g transform={`translate(0 ${(1 - shades) * -90})`} opacity={cl(shades * 3)}>
              <path d="M-31 -13H-2Q-2 8 -16 9Q-29 9 -31 -13ZM2 -13H31Q29 9 16 9Q2 8 2 -13Z" fill={NAVY} stroke={NAVY} strokeWidth={3} strokeLinejoin="round" />
              <path d="M-26 -9L-18 2M8 -9L16 2" stroke="#8fd8f5" strokeWidth={3.4} strokeLinecap="round" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* ---- the sun ---- */
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; lx?: number; ly?: number; hot?: number}> = ({t, x, y, r = 90, mood = 'happy2', lx = 0, ly = 0, hot = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 2.6} fill="url(#wHeat)" opacity={0.5 + hot * 0.4} />
    <g transform={`rotate(${t * 14}) scale(${1 + hot * 0.12 + sn(t, 1.2) * 0.02})`}>
      {[...Array(12)].map((_, i) => (
        <path key={i} d={`M${-r * 0.17} ${-r * 1.16}Q0 ${-r * (1.7 + (i % 2) * 0.16)} ${r * 0.17} ${-r * 1.16}Z`} fill="#ffd23f" stroke="#e08a10" strokeWidth={r * 0.035} strokeLinejoin="round" transform={`rotate(${i * 30})`} />
      ))}
    </g>
    <circle r={r} fill="url(#wSun)" stroke="#e08a10" strokeWidth={r * 0.05} />
    <ellipse cx={-r * 0.4} cy={-r * 0.5} rx={r * 0.24} ry={r * 0.12} fill="#fff" opacity=".8" transform={`rotate(-32 ${-r * 0.4} ${-r * 0.5})`} />
    {[-1, 1].map((d) => (
      <ellipse key={d} cx={d * r * 0.55} cy={r * 0.22} rx={r * 0.15} ry={r * 0.09} fill="#ff7a5c" opacity=".5" />
    ))}
    <Face t={t} r={r * 1.05} mood={mood} lx={lx} ly={ly} skin="#ffe25a" ink="#7a3c08" seed={2} />
  </g>
);

/* ---- three suspects ---- */
const Eyes: React.FC<{x: number; y: number; g: number; r: number; lx: number; ly?: number; t: number; seed?: number; ink?: string}> = ({x, y, g, r, lx, ly = 0, t, seed = 0, ink = '#2a1a10'}) => (
  <g>
    {[-1, 1].map((d) =>
      blink(t, seed) > 0.5 ? (
        <path key={d} d={`M${x + d * g - r} ${y}h${2 * r}`} stroke={ink} strokeWidth={r * 0.36} strokeLinecap="round" />
      ) : (
        <g key={d}>
          <ellipse cx={x + d * g} cy={y} rx={r} ry={r * 1.2} fill="#fff" stroke={ink} strokeWidth={r * 0.26} />
          <circle cx={x + d * g + lx * r * 0.45} cy={y + ly * r * 0.5} r={r * 0.52} fill={ink} />
        </g>
      ),
    )}
  </g>
);
export const Note: React.FC<{t: number; x: number; y: number; on: number; seed?: number; c?: string}> = ({t, x, y, on, seed = 0, c = '#e0562f'}) => (
  <g opacity={on}>
    {[0, 1].map((i) => {
      const q = (t * 0.8 + rnd(seed) + i * 0.5) % 1;
      return (
        <g key={i} transform={`translate(${x + q * 50 + Math.sin(q * 9) * 12} ${y - q * 80}) scale(${0.6 + q * 0.7})`} opacity={Math.sin(q * Math.PI)}>
          <ellipse cx={-6} cy={12} rx={10} ry={7} fill={c} transform="rotate(-20 -6 12)" />
          <path d="M3 10V-22Q16 -18 16 -4" stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);
export const Gnome: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; acc?: number}> = ({t, x, y, s = 1, lx = 0, acc = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.6) * 1.2})`} stroke="#23415c" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={82} ry={10} fill="#3d4a86" opacity=".25" stroke="none" />
    <path d="M-46 0Q-48 -26 -22 -26H-4V0ZM46 0Q48 -26 22 -26H4V0Z" fill="#7a4a2a" />
    <path d="M-58 -22Q-70 -120 0 -126Q70 -120 58 -22Q0 -6 -58 -22Z" fill="#4a90d9" />
    <path d={`M54 -88Q${mix(76, 96, acc)} ${mix(-56, -96, acc)} ${mix(62, 142, acc)} ${mix(-36, -112, acc)}`} stroke="#23415c" strokeWidth={28} fill="none" />
    <path d={`M54 -88Q${mix(76, 96, acc)} ${mix(-56, -96, acc)} ${mix(62, 142, acc)} ${mix(-36, -112, acc)}`} stroke="#5ba0e6" strokeWidth={19} fill="none" />
    <circle cx={mix(62, 150, acc)} cy={mix(-32, -114, acc)} r={14} fill="#ffcfa3" />
    {acc > 0.4 && <path d="M160 -115h22" strokeWidth={13} stroke="#23415c" />}
    {acc > 0.4 && <path d="M160 -115h22" strokeWidth={7} stroke="#ffcfa3" />}
    <path d="M-58 -132Q-60 -52 0 -26Q60 -52 58 -132Z" fill="#ffffff" />
    <path d="M-30 -84Q-20 -60 -8 -44M30 -84Q20 -60 8 -44M0 -80V-44" stroke="#c4d2de" strokeWidth={4} fill="none" />
    <ellipse cy={-140} rx={50} ry={36} fill="#ffcfa3" />
    <path d="M-66 -156Q-20 -262 18 -292Q38 -240 66 -156Q0 -188 -66 -156Z" fill="#ff6f61" />
    <path d="M-34 -182Q-8 -238 8 -258" stroke="#ffc3b8" strokeWidth={7} fill="none" />
    <Eyes x={0} y={-146} g={20} r={10} lx={lx} t={t} seed={1} />
    <ellipse cy={-126} rx={13} ry={10} fill="#ff9d86" strokeWidth={4} />
    <path d="M-34 -106Q-12 -120 0 -108Q12 -120 34 -106Q14 -94 0 -104Q-14 -94 -34 -106Z" fill="#ffffff" strokeWidth={4} />
  </g>
);
export const Sparrow: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; acc?: number; flip?: boolean}> = ({t, x, y, s = 1, lx = 0, acc = 0, flip}) => (
  <g transform={`translate(${x} ${y - Math.abs(sn(t, 1.3)) * 5 * s}) scale(${flip ? -s : s} ${s}) rotate(${sn(t, 1.9) * 2})`} stroke="#3a2417" strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-10 -8V4M12 -8V4M-18 4H-4M4 4H20" stroke="#c4742c" strokeWidth={5} />
    <path d="M-52 -46L-104 -70L-94 -44L-48 -26Z" fill="#8a5a38" />
    <path d="M-62 -52Q-56 -128 6 -128Q62 -126 60 -62Q56 -6 0 -6Q-52 -6 -62 -52Z" fill="#c98f5e" />
    <path d="M-28 -18Q-14 -52 20 -54Q50 -52 56 -40Q44 -6 0 -6Q-18 -6 -28 -18Z" fill="#fff1dd" stroke="none" />
    <path d="M-40 -104Q-20 -136 18 -128Q44 -124 54 -100Q10 -116 -40 -104Z" fill="#7a4a2c" />
    <path d={`M-22 -66Q${mix(-60, -20, acc)} ${mix(-52, -48, acc)} ${mix(-72, 104, acc)} ${mix(-22, -36, acc)}Q${mix(-26, 40, acc)} ${mix(-16, -12, acc)} -2 -40Z`} fill="#9a6540" />
    <Eyes x={24} y={-88} g={17} r={9.5} lx={lx} t={t} seed={2} />
    <path d="M28 -72L58 -64L28 -56Z" fill="#ffb52e" />
    <ellipse cx={4} cy={-68} rx={9} ry={6} fill="#ff8f7a" opacity=".6" stroke="none" />
  </g>
);
export const Snail: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; acc?: number; flip?: boolean}> = ({t, x, y, s = 1, lx = 0, acc = 0, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke="#4a3570" strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={104} ry={8} fill="#3d4a86" opacity=".25" stroke="none" />
    <path d="M-104 0Q-92 -20 -50 -22H34Q48 -24 52 -58Q56 -88 84 -86Q112 -82 106 -50Q100 -12 66 0Z" fill="#ffd9a0" />
    {[68, 98].map((q, i) => (
      <g key={q} transform={`translate(${q} -80) rotate(${(i ? 14 : -10) + sn(t, 1.7, i * 0.3) * 6 + (i ? acc * 46 : 0)})`}>
        <path d="M0 4V-34" strokeWidth={12} />
        <path d="M0 4V-34" strokeWidth={6} stroke="#ffd9a0" />
        <circle cy={-42} r={13} fill="#fff" />
        <circle cx={lx * 6} cy={-41} r={6} fill="#2a1a40" stroke="none" />
      </g>
    ))}
    <path d="M80 -46Q90 -38 100 -48" fill="none" />
    <ellipse cx={74} cy={-52} rx={8} ry={5} fill="#ff8f7a" opacity=".7" stroke="none" />
    <g transform="translate(-20 -62)">
      <circle r={58} fill="url(#wShell)" />
      <path d="M34 6A34 34 0 1 1 4 -30A25 25 0 1 1 -18 2A15 15 0 0 1 8 8" stroke="#fff3ff" strokeWidth={8} fill="none" />
    </g>
  </g>
);

/* ---- things that do and do not drink ---- */
export const Soil: React.FC<{t: number; x: number; y: number; s?: number; sip: number; full?: number; lx?: number; ly?: number; pool: number}> = ({t, x, y, s = 1, sip, full = 0, lx = 0, ly = 0, pool}) => {
  const cheek = 1 + sip * (0.06 + 0.04 * Math.sin(t * 16));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={10} rx={400} ry={54} fill="#6f9a3a" opacity=".45" />
      <Puddle t={t} x={300} y={26} w={210} k={pool} seed={3} />
      <g transform={`translate(-80 20) scale(${cheek * (1 + full * 0.05)} ${1 + full * 0.09})`}>
        <path d="M-270 0Q-250 -70 -190 -84Q-150 -150 -60 -150Q40 -160 100 -104Q180 -90 212 0Q100 34 -30 30Q-190 34 -270 0Z" fill="url(#wSoil)" stroke="#6b3c1e" strokeWidth={6} />
        {[...Array(16)].map((_, i) => (
          <ellipse key={i} cx={-220 + rnd(i) * 400} cy={-8 - rnd(i * 3) * 70} rx={7 + rnd(i * 5) * 9} ry={5} fill={i % 2 ? '#e8b88a' : '#8a5230'} opacity=".7" />
        ))}
        {[-170, -110, -40, 40, 110].map((q, i) => (
          <path key={q} d={`M${q} ${-104 - (i % 3) * 18}q-10 -34 -26 -42M${q} ${-104 - (i % 3) * 18}q2 -34 ${10 + sn(t, 2, i * 0.2) * 5} -52M${q} ${-104 - (i % 3) * 18}q12 -26 28 -32`} stroke="#4f8a2a" strokeWidth={8} fill="none" />
        ))}
        {[-1, 1].map((d) => (
          <g key={d}>
            {full > 0.5 ? (
              <path d={`M${d * 52 - 24} -52q24 -28 48 0`} stroke="#3a1d0c" strokeWidth={8} fill="none" />
            ) : (
              <g>
                <ellipse cx={d * 52} cy={-54} rx={25} ry={30} fill="#fff" stroke="#3a1d0c" strokeWidth={5} />
                <circle cx={d * 52 + lx * 11} cy={-54 + ly * 13} r={14} fill="#3a1d0c" />
                <circle cx={d * 52 + lx * 11 + 5} cy={-60 + ly * 13} r={4.6} fill="#fff" />
              </g>
            )}
            <ellipse cx={d * 100} cy={-18} rx={22 + sip * 6} ry={14 + sip * 4} fill="#ff8a6a" opacity=".6" />
          </g>
        ))}
        {full > 0.5 ? <path d="M-34 -14Q0 30 34 -14Z" fill="#7a2230" stroke="#3a1d0c" strokeWidth={6} /> : <circle cx={4} cy={-6} r={11} fill="#7a2230" stroke="#3a1d0c" strokeWidth={5} />}
      </g>
      {full < 0.5 && (
        <g fill="none">
          <path d="M-72 14Q0 4 40 -60L74 -124Q86 -140 106 -124L262 22" stroke="#b8342c" strokeWidth={24} />
          <path d="M-72 14Q0 4 40 -60L74 -124Q86 -140 106 -124L262 22" stroke="#ffffff" strokeWidth={17} />
          <path d="M-72 14Q0 4 40 -60L74 -124Q86 -140 106 -124L262 22" stroke="#ff6f61" strokeWidth={17} strokeDasharray="20 20" strokeLinecap="butt" />
          {sip > 0.05 && <path d="M-72 14Q0 4 40 -60L74 -124Q86 -140 106 -124L262 22" stroke="#4fc3f0" strokeWidth={10} strokeDasharray="36 26" strokeDashoffset={t * 420} opacity={sip} />}
        </g>
      )}
    </g>
  );
};
/** a steel plate with a rim, and a mouth it keeps shut. x, y = the middle of its base */
export const Thali: React.FC<{t: number; x: number; y: number; s?: number; feel: 'shut' | 'no' | 'wow' | 'calm'; water: number; a?: number; lx?: number; ly?: number; faces?: boolean}> = ({t, x, y, s = 1, feel, water, a = 0, lx = 0, ly = 0, faces = true}) => {
  const sh = feel === 'no' ? Math.sin(t * 15) * 12 : 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy={4} rx={300 * s} ry={30 * s} fill="#5a6d92" opacity=".28" />
      <g transform={`translate(${-250 * s} 0) rotate(${a}) translate(${250 * s + sh * 0.5} 0) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
        <path d="M-300 -96Q-292 -16 -230 0Q0 34 230 0Q292 -16 300 -96Z" fill="url(#wSteel)" stroke="#4c6374" strokeWidth={5} />
        <ellipse cy={-96} rx={300} ry={62} fill="url(#wPlate)" stroke="#4c6374" strokeWidth={5} />
        <ellipse cy={-90} rx={262} ry={47} fill="#dce7ed" stroke="#8ba0ae" strokeWidth={4} />
        <path d="M-200 -104Q-60 -136 90 -128" stroke="#fff" strokeWidth={8} fill="none" opacity=".9" />
        {water > 0.005 && (
          <g transform={`translate(0 -92) scale(${water})`}>
            <path d="M-150 0Q-156 -30 -70 -40Q20 -52 100 -36Q160 -26 150 4Q120 30 0 30Q-130 30 -150 0Z" fill="url(#wPool)" stroke="#2a86bd" strokeWidth={4 / Math.max(water, 0.3)} />
            <path d="M-110 -12Q-60 -30 10 -31" stroke="#fff" strokeWidth={9} fill="none" />
            <circle cx={70} cy={-18} r={6} fill="#fff" />
          </g>
        )}
        {faces && (
          <g transform={`translate(${sh} 4) scale(1 .92)`}>
            {[-1, 1].map((d) => (
              <g key={d}>
                <ellipse cx={d * 62} cy={-36} rx={feel === 'wow' ? 22 : 19} ry={feel === 'wow' ? 26 : 20} fill="#fff" stroke="#24394a" strokeWidth={4.5} />
                <circle cx={d * 62 + lx * 8} cy={-36 + ly * 10} r={feel === 'wow' ? 8 : 10.5} fill="#24394a" />
                <circle cx={d * 62 + lx * 8 + 4} cy={-40 + ly * 10} r={3.6} fill="#fff" />
                {(feel === 'shut' || feel === 'no') && <path d={`M${d * 90} -62L${d * 40} -50`} stroke="#24394a" strokeWidth={8} />}
                {(feel === 'shut' || feel === 'no') && <ellipse cx={d * 116} cy={-22} rx={20} ry={13} fill="#ff8a7a" opacity=".6" />}
              </g>
            ))}
            {feel === 'wow' ? (
              <ellipse cy={-6} rx={10} ry={12} fill="#7a2230" stroke="#24394a" strokeWidth={4} />
            ) : feel === 'calm' ? (
              <path d="M-18 -12Q0 2 18 -12" stroke="#24394a" strokeWidth={6} fill="none" />
            ) : (
              <g>
                <path d="M-34 -10H34" stroke="#24394a" strokeWidth={8} />
                {[-24, -12, 0, 12, 24].map((q) => (
                  <path key={q} d={`M${q} -17V-3`} stroke="#24394a" strokeWidth={4.4} />
                ))}
              </g>
            )}
          </g>
        )}
      </g>
    </g>
  );
};
export const Spoon: React.FC<{x: number; y: number; a: number; s?: number; full: number}> = ({x, y, a, s = 1, full}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#4c6374" strokeWidth={4.5} strokeLinejoin="round">
    <path d="M56 -8Q180 -26 330 -70Q352 -72 350 -52Q180 6 56 14Z" fill="url(#wPlate)" />
    <path d="M-74 -10Q-70 34 0 36Q66 34 72 -4Q0 18 -74 -10Z" fill="url(#wSteel)" />
    {full > 0.02 && <path d={`M-70 -8Q-40 ${-8 - 26 * full} 0 ${-8 - 28 * full}Q44 ${-8 - 24 * full} 68 -4Q0 16 -70 -8Z`} fill="url(#wPool)" stroke="#2a86bd" />}
    <ellipse rx={74} ry={15} fill="none" />
  </g>
);
export const Clock: React.FC<{x: number; y: number; r?: number; m: number}> = ({x, y, r = 80, m}) => (
  <g transform={`translate(${x} ${y})`} stroke={NAVY} strokeWidth={r * 0.06} strokeLinecap="round" strokeLinejoin="round">
    <path d={`M${-r * 0.6} ${r * 0.9}L${-r * 0.8} ${r * 1.2}M${r * 0.6} ${r * 0.9}L${r * 0.8} ${r * 1.2}`} strokeWidth={r * 0.14} />
    <circle cx={-r * 0.62} cy={-r * 0.92} r={r * 0.3} fill="#ff8a7a" />
    <circle cx={r * 0.62} cy={-r * 0.92} r={r * 0.3} fill="#ff8a7a" />
    <circle r={r} fill="#ff8a7a" />
    <circle r={r * 0.8} fill="#ffffff" />
    {[...Array(12)].map((_, i) => (
      <path key={i} d={`M0 ${-r * 0.7}V${-r * (i % 3 ? 0.63 : 0.54)}`} transform={`rotate(${i * 30})`} />
    ))}
    <path d={`M0 0V${-r * 0.38}`} strokeWidth={r * 0.11} transform={`rotate(${m / 2})`} />
    <path d={`M0 0V${-r * 0.58}`} strokeWidth={r * 0.08} stroke="#e0562f" transform={`rotate(${m * 6})`} />
    <circle r={r * 0.07} fill={NAVY} />
  </g>
);
export const Magnifier: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinecap="round">
    <rect x={-9} y={-70} width={18} height={96} rx={9} fill="#ffc93c" />
    <circle cy={-116} r={50} fill="#dff6ff" fillOpacity=".42" strokeWidth={17} />
    <circle cy={-116} r={50} fill="none" stroke="#eaf4f8" strokeWidth={8} />
    <path d="M-28 -132Q-20 -148 -2 -150" stroke="#fff" strokeWidth={8} fill="none" />
  </g>
);

/* ---- the kettle, who thought it was about boiling ---- */
export const Kettle: React.FC<{t: number; x: number; y: number; s?: number; no: number; sad?: number}> = ({t, x, y, s = 1, no, sad = 0}) => {
  const q = Math.sin(t * 13) * 7 * no,
    j = (1 - sad) * Math.sin(t * 40) * 1.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={6} rx={210} ry={20} fill="#5a6d92" opacity=".28" />
      {[...Array(9)].map((_, i) => {
        const p = (t * 0.8 + i / 9) % 1;
        return <circle key={i} cx={262 + p * 150 + sn(t, 1.4, i * 0.3) * 14} cy={-250 - p * 210} r={(20 + 52 * p) * (1 - sad)} fill="#ffffff" stroke="#c7e2ef" strokeWidth={3} opacity={(1 - p) * 0.95} />;
      })}
      <g transform={`translate(${j} 0) rotate(${q})`} stroke="#9a5a08" strokeWidth={6}>
        <path d="M-110 -232Q-120 -340 0 -344Q120 -340 110 -232" stroke="#6a4326" strokeWidth={30} fill="none" />
        <path d="M-110 -232Q-120 -340 0 -344Q120 -340 110 -232" stroke="#a87146" strokeWidth={18} fill="none" />
        <path d="M130 -130Q206 -140 226 -236L272 -232Q262 -86 140 -56Z" fill="url(#wKettle)" />
        <path d="M-166 -14Q-196 -232 0 -240Q196 -232 166 -14Q0 18 -166 -14Z" fill="url(#wKettle)" />
        <path d="M-92 -226Q0 -262 92 -226Q0 -204 -92 -226Z" fill="#fff0a0" />
        <circle cy={-258} r={18} fill="#ff8a7a" stroke="#a83a2a" />
        <path d="M-132 -160Q-118 -196 -84 -208" stroke="#fffbe0" strokeWidth={16} fill="none" />
        <g transform="translate(0 -112) scale(2.1)">
          <DewFace t={t} feel={sad > 0.4 ? 'guilty' : no > 0.1 ? 'strain' : 'joy'} lx={0} ly={0.4} seed={8} />
        </g>
      </g>
    </g>
  );
};

/* ---- washing. x, y = the middle of the line it hangs from; w = wind, wet 1 → 0 ---- */
export const Shirt: React.FC<{t: number; x: number; y: number; s?: number; c: string; c2: string; w: number; wet: number; seed?: number}> = ({t, x, y, s = 1, c, c2, w, wet, seed = 0}) => {
  const g = -w * 26 + sn(t, 1.1 - w * 0.4, rnd(seed)) * (2 + w * 9),
    f = sn(t, 0.6, rnd(seed)) * 14 * w;
  return (
    <g transform={`translate(${x} ${y}) rotate(${g}) skewX(${-w * 8 + f * 0.4}) scale(${s})`} stroke={c2} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-44 4Q0 26 44 4L124 40L${104 + f} 108L70 90L${72 + f} 236Q${20 + f} ${250 + f} ${-30 + f} 238T${-74 + f} 236L-70 90L${-104 + f} 108L-124 40Z`} fill={c} />
      <path d="M-44 4Q0 26 44 4Q30 44 0 46Q-30 44 -44 4Z" fill="#ffffff" opacity=".75" />
      <path d={`M0 46L${f * 0.8} 238`} strokeWidth={3} opacity=".6" />
      {[80, 126, 172].map((q) => (
        <circle key={q} cx={f * (q / 300)} cy={q} r={5} fill="#fff" strokeWidth={2.4} />
      ))}
      <path d={`M-50 110Q-40 160 ${-52 + f} 214M46 120Q36 170 ${46 + f} 220`} strokeWidth={4} opacity=".35" fill="none" />
      <path d={`M-72 ${236 - 110 * wet}Q-30 ${222 - 116 * wet} 0 ${238 - 112 * wet}T72 ${236 - 110 * wet}L${72 + f} 236Q${20 + f} ${250 + f} ${-30 + f} 238T${-74 + f} 236Z`} fill={c2} opacity={0.34 * cl(wet * 2)} stroke="none" />
      {[-44, 44].map((q) => (
        <rect key={q} x={q - 7} y={-18} width={14} height={36} rx={4} fill="#ffd98a" stroke="#a8722a" strokeWidth={3} />
      ))}
    </g>
  );
};
export const Sock: React.FC<{t: number; x: number; y: number; s?: number; w: number; c?: string}> = ({t, x, y, s = 1, w, c = '#ff9fc0'}) => (
  <g transform={`translate(${x} ${y}) rotate(${-w * 14 + sn(t, 1.3) * (2 + 4 * w)}) scale(${s})`} stroke="#a8305e" strokeWidth={4.5} strokeLinejoin="round">
    <path d="M-24 0H26V74Q28 100 56 108Q80 118 66 136Q40 148 4 128Q-24 112 -24 78Z" fill={c} />
    <path d="M-24 14H26M-24 30H26" stroke="#fff" strokeWidth={8} />
    <path d="M-24 0H26V74Q28 100 56 108Q80 118 66 136Q40 148 4 128Q-24 112 -24 78Z" fill="none" />
    <rect x={-6} y={-20} width={14} height={36} rx={4} fill="#ffd98a" stroke="#a8722a" strokeWidth={3} />
  </g>
);
export const lineY = (x: number) => 360 - 68 * ((x - 960) / 840) ** 2;

/* ---- the lemonade. x, y = the middle of its base; everything in it is drawn for a glass 300 high ---- */
export const Lemonade: React.FC<{t: number; x: number; y: number; s?: number; a?: number; beads?: (i: number) => number; tape?: number; feel?: Feel | null; lx?: number; ly?: number; shadow?: boolean}> = ({t, x, y, s = 1, a = 0, beads, tape = 0, feel, lx = 0, ly = 0, shadow = true}) => {
  const side = (h: number) => 68 + (h / 300) * 24; // half the width at height h
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {shadow && <ellipse cx={16} cy={0} rx={104} ry={14} fill="#8a6a3a" opacity=".3" />}
      <g transform="translate(58 -286) rotate(16)" stroke="#c4303a" strokeWidth={3.4}>
        <rect x={-9} y={-104} width={18} height={250} rx={6} fill="#fff" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M-9 ${-84 + i * 38}L9 ${-96 + i * 38}V${-80 + i * 38}L-9 ${-68 + i * 38}Z`} fill="#ff6f61" stroke="none" />
        ))}
      </g>
      <path d={`M${-side(0)} -10Q0 10 ${side(0)} -10L${side(248)} -248Q0 -232 ${-side(248)} -248Z`} fill="url(#wLemon)" opacity=".94" />
      {[[-32, -212, -14], [26, -222, 12], [-2, -176, 34], [44, -168, -20], [-44, -150, 8]].map(([ix, iy, r], i) => (
        <g key={i} transform={`translate(${ix} ${iy + sn(t, 2.4, i * 0.2) * 3}) rotate(${r + sn(t, 3.1, i * 0.27) * 4})`} stroke="#8fcde4" strokeWidth={3}>
          <rect x={-24} y={-24} width={48} height={48} rx={10} fill="#f4fdff" opacity=".88" />
          <path d="M-14 8V-12H6" stroke="#fff" strokeWidth={6} fill="none" />
        </g>
      ))}
      <ellipse cy={-248} rx={side(248)} ry={15} fill="#fff3a0" stroke="#e8b820" strokeWidth={3} />
      <path d={`M${-side(0)} -8Q0 14 ${side(0)} -8L${side(300)} -300H${-side(300)}Z`} fill="url(#wGlass)" stroke="#3f7f9c" strokeWidth={5} />
      <ellipse cy={-300} rx={side(300)} ry={17} fill="#ffffff" fillOpacity=".35" stroke="#3f7f9c" strokeWidth={5} />
      <path d={`M${-side(0) + 16} -34L${-side(270) + 18} -262`} stroke="#fff" strokeWidth={10} opacity=".85" />
      <g transform="translate(-86 -300)" stroke="#d99a10" strokeWidth={3.4}>
        <circle r={42} fill="#ffe14a" />
        <circle r={33} fill="#fff8c8" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d="M0 -5L-11 -27Q0 -33 11 -27Z" fill="#ffe14a" strokeWidth={2} transform={`rotate(${i * 60})`} />
        ))}
      </g>
      {tape > 0 && (
        <g transform={`translate(${side(248) - 30} -248)`} opacity={cl(tape * 3)}>
          <rect x={-46 * tape} y={-10} width={92 * tape} height={20} fill="#ff6f61" stroke="#a8322a" strokeWidth={3} />
          <path d="M-32 -10l8 20M-8 -10l8 20M16 -10l8 20" stroke="#ffd6cc" strokeWidth={4} />
        </g>
      )}
      {beads &&
        [...Array(22)].map((_, i) => {
          const h = 26 + ((i * 0.618) % 1) * 210,
            k = beads(i),
            hx = (rnd(i * 9.1 + 4) - 0.5) * 2 * (side(h) - 9);
          return k <= 0 || (Math.abs(hx) < 54 && Math.abs(h - 90) < 48) ? null : (
            <g key={i} transform={`translate(${hx} ${-h}) scale(${k * (0.8 + rnd(i * 2) * 0.7)})`}>
              <path d="M0 -13C2 -7 9 -3 9 4A9 9 0 0 1 -9 4C-9 -3 -2 -7 0 -13Z" fill="url(#wDew0)" stroke="#1f6ea6" strokeWidth={2} />
              <circle cx={-3} cy={1} r={2.4} fill="#fff" />
            </g>
          );
        })}
      {feel && (
        <g transform="translate(0 -92) scale(1.35)">
          <DewFace t={t} feel={feel} lx={lx} ly={ly} seed={9} />
        </g>
      )}
    </g>
  );
};
export const Tumbler: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#4c6374" strokeWidth={5} strokeLinejoin="round">
    <path d="M-44 0Q0 14 44 0L56 -128H-56Z" fill="url(#wSteel)" />
    <ellipse cy={-128} rx={56} ry={13} fill="url(#wPool)" />
    <ellipse cx={-14} cy={-131} rx={18} ry={4} fill="#fff" stroke="none" opacity=".8" />
    {[[-24, -84], [16, -60], [-8, -34], [30, -100]].map(([q, h], i) => (
      <circle key={i} cx={q} cy={h + ((t * 5 + i * 4) % 14)} r={5} fill="#8fe2fa" strokeWidth={2} stroke="#2a86bd" />
    ))}
  </g>
);

/* ---- the clay pot on its ring. x, y = the foot of the ring; door opens the joke ---- */
export const Pot: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; lx?: number; ly?: number; wet?: number; door?: number; shh?: number}> = ({t, x, y, s = 1, feel = 'sly', lx = 0, ly = 0, wet = 0, door = 0, shh = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={0} rx={210} ry={22} fill="#8a5a3a" opacity=".3" />
    <path d="M-104 -34L-128 0M104 -34L128 0M0 -30V4" stroke="#5a3a22" strokeWidth={17} />
    <path d="M-104 -34L-128 0M104 -34L128 0M0 -30V4" stroke="#b88452" strokeWidth={9} />
    <path d="M-78 -330Q-86 -300 -128 -276Q-206 -226 -196 -146Q-180 -34 0 -30Q180 -34 196 -146Q206 -226 128 -276Q86 -300 78 -330Z" fill="url(#wClay)" stroke="#7a3216" strokeWidth={6} />
    <path d="M-150 -240Q-172 -200 -168 -150" stroke="#ffe6c8" strokeWidth={13} fill="none" opacity=".85" />
    <path d="M-166 -238Q0 -190 166 -238L176 -220Q0 -170 -176 -220Z" fill="#fff1dc" stroke="none" opacity=".92" />
    {[...Array(9)].map((_, i) => (
      <circle key={i} cx={-140 + i * 35} cy={-213 + Math.cos(((i - 4) / 4) * 1.35) * 20 - 4} r={6} fill="#c4532a" />
    ))}
    {[...Array(20)].map((_, i) => {
      const g = rnd(i * 3.3) * Math.PI * 2,
        q = 0.35 + rnd(i * 7) * 0.58,
        k = cl(wet * 1.6 - rnd(i) * 0.6);
      const bx = Math.cos(g) * 180 * q,
        by = -146 + Math.sin(g) * 100 * q + (rnd(i * 4) > 0.6 ? ((t * 9 + i * 7) % 26) : 0);
      return k <= 0 || (Math.abs(bx) < 66 && Math.abs(by + 128) < 52) ? null : (
        <g key={i} transform={`translate(${bx} ${by}) scale(${k})`}>
          <path d="M0 -13C2 -7 9 -3 9 4A9 9 0 0 1 -9 4C-9 -3 -2 -7 0 -13Z" fill="url(#wDew0)" stroke="#1f6ea6" strokeWidth={2} />
        </g>
      );
    })}
    <ellipse cy={-332} rx={92} ry={17} fill="url(#wClay)" stroke="#7a3216" strokeWidth={6} />
    <ellipse cy={-334} rx={72} ry={10} fill="#7fd6f0" stroke="#7a3216" strokeWidth={3} />
    {/* the lid */}
    <g transform={`translate(0 ${-338 - bump(t % 4, 0.4, 0.3) * 6})`} stroke="#7a3216" strokeWidth={5}>
      <path d="M-84 0Q-70 -34 0 -38Q70 -34 84 0Q0 16 -84 0Z" fill="#f2a468" />
      <circle cy={-46} r={14} fill="#ffc79a" />
    </g>
    {door < 0.15 && (
      <g transform="translate(0 -128) scale(1.7)">
        <DewFace t={t} feel={feel} lx={lx} ly={ly} seed={11} lid="#e89a62" />
      </g>
    )}
    {shh > 0.02 && (
      <g transform={`translate(${mix(170, 6, shh)} ${mix(-60, -92, shh)})`}>
        <path d={`M${mix(20, 160, shh)} ${mix(-20, 0, shh)}Q70 40 0 14`} stroke="#7a3216" strokeWidth={24} fill="none" />
        <path d={`M${mix(20, 160, shh)} ${mix(-20, 0, shh)}Q70 40 0 14`} stroke="#ee9a5e" strokeWidth={14} fill="none" />
        <circle cy={16} r={17} fill="#fff" stroke="#7a3216" strokeWidth={5} />
        <path d="M0 10V-22" stroke="#7a3216" strokeWidth={17} />
        <path d="M0 10V-22" stroke="#fff" strokeWidth={8} />
      </g>
    )}
    {door > 0.01 && (
      <g>
        <clipPath id="potdoor">
          <rect x={-108} y={-250} width={216} height={190} rx={26} />
        </clipPath>
        <rect x={-108} y={-250} width={216} height={190} rx={26} fill="url(#wFridge)" stroke="#7a3216" strokeWidth={7} opacity={cl(door * 5)} />
        <g clipPath="url(#potdoor)" opacity={cl(door * 5)}>
          <circle cy={-236} r={120} fill="#fffbe0" opacity={0.75 + 0.1 * sn(t, 0.9)} />
          <path d="M-13 -250h26v12q0 16 -13 16t-13 -16Z" fill="#fff3a0" stroke="#d99a10" strokeWidth={3} />
          <path d="M-108 -156H108M-108 -92H108" stroke="#7fb8d0" strokeWidth={6} />
          <g stroke="#1f6ea6" strokeWidth={3}>
            <path d="M-84 -158V-196Q-84 -204 -76 -206V-218H-60V-206Q-52 -204 -52 -196V-158Z" fill="#8fe2fa" />
            <path d="M-32 -158V-192Q-32 -200 -24 -202V-214H-8V-202Q0 -200 0 -192V-158Z" fill="#8fe2fa" />
          </g>
          <ellipse cx={46} cy={-178} rx={25} ry={19} fill="#ffe14a" stroke="#d99a10" strokeWidth={3} />
          <ellipse cx={76} cy={-174} rx={22} ry={17} fill="#ffd23f" stroke="#d99a10" strokeWidth={3} />
          <path d="M-80 -94A40 34 0 0 1 0 -94Z" fill="#ff7a6a" stroke="#3f8a4a" strokeWidth={6} />
          <rect x={26} y={-132} width={52} height={38} rx={7} fill="#f4fdff" stroke="#8fcde4" strokeWidth={3} />
        </g>
        {/* the door itself, swinging on its left side */}
        <g transform={`translate(-108 0) skewY(${-door * 13}) scale(${mix(1, -0.62, door)} 1)`} stroke="#7a3216" strokeWidth={6}>
          <rect x={0} y={-250} width={216} height={190} rx={26} fill={door > 0.55 ? '#ffe9d2' : '#ee9a5e'} />
          {door > 0.6 && <path d="M30 -180H186M30 -120H186" stroke="#d9a070" strokeWidth={7} />}
          {door < 0.5 && <rect x={176} y={-186} width={14} height={62} rx={7} fill="#fff1dc" />}
        </g>
      </g>
    )}
  </g>
);

/* ---- small things ---- */
/** v = 0 cold … 1 warm; x, y = the middle of its bulb */
export const Thermo: React.FC<{t: number; x: number; y: number; s?: number; v: number; a?: number}> = ({t, x, y, s = 1, v, a = 0}) => {
  const c = v > 0.5 ? '#ff6a3d' : '#2f9be0';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-24 -26V-246A24 24 0 0 1 24 -246V-26A40 40 0 1 1 -24 -26Z" fill="#ffffff" />
      <circle r={28} fill={c} stroke="none" />
      <path d={`M0 0V${-46 - 184 * v}`} stroke={c} strokeWidth={22} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M32 ${-60 - i * 44}h16`} strokeWidth={5} />
      ))}
      <path d="M-14 -238V-120" stroke="#dff3fb" strokeWidth={5} opacity=".9" />
      <g transform="scale(.62)">
        <DewFace t={t} feel={v > 0.5 ? 'joy' : 'cold'} lx={0} ly={0} seed={12} />
      </g>
    </g>
  );
};
export const Flake: React.FC<{x: number; y: number; r: number; a?: number; o?: number}> = ({x, y, r, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 20})`} opacity={o} stroke="#4fb0e4" strokeWidth={3.6} strokeLinecap="round" fill="none">
    {[0, 60, 120, 180, 240, 300].map((q) => (
      <path key={q} d="M0 0V-20M0 -12l6 -5M0 -12l-6 -5" transform={`rotate(${q})`} />
    ))}
  </g>
);
export const Butterfly: React.FC<{t: number; x: number; y: number; s?: number; c?: string; seed?: number}> = ({t, x, y, s = 1, c = '#ff9f43', seed = 0}) => {
  const f = Math.abs(Math.sin(t * 9 + seed * 3)),
    X = x + sn(t, 7, seed) * 150,
    Y = y + sn(t, 3.7, seed * 0.7) * 50;
  return (
    <g transform={`translate(${X} ${Y}) scale(${s}) rotate(${sn(t, 3, seed) * 16})`} stroke={NAVY} strokeWidth={2.6}>
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d * (0.25 + 0.75 * f)} 1)`} fill={c}>
          <path d="M2 0Q10 -30 34 -26Q38 -4 4 4Z" />
          <path d="M2 2Q26 4 24 22Q10 26 2 6Z" fill="#ffd98a" />
        </g>
      ))}
      <rect x={-3} y={-12} width={6} height={26} rx={3} fill={NAVY} stroke="none" />
    </g>
  );
};
/** big soft leaves close to the camera */
export const Leaves: React.FC<{t: number; x: number; y: number; s?: number; a?: number; c?: string; w?: number}> = ({t, x, y, s = 1, a = 0, c = '#6fbf73', w = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity=".92">
    {[-54, -26, 0, 26, 52].map((q, i) => (
      <g key={q} transform={`rotate(${q + sn(t, 3.1 - w, i * 0.17) * (3 + w * 6) + w * 10})`}>
        <path d="M0 20Q-58 -120 0 -300Q58 -120 0 20Z" fill={i % 2 ? c : '#8fd48a'} />
        <path d="M0 10Q4 -140 0 -280" stroke="#d6f5cc" strokeWidth={5} fill="none" opacity=".7" />
      </g>
    ))}
  </g>
);
/** a thick arrow along a curve, drawn as p goes 0 → 1; dir points where the tip looks */
export const Curve: React.FC<{d: string; len: number; p: number; c: string; tip: [number, number, number]; w?: number}> = ({d, len, p, c, tip, w = 34}) =>
  p <= 0 ? null : (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[[w + 18, '#ffffff'], [w, c]].map(([q, k]) => (
        <path key={k as string} d={d} stroke={k as string} strokeWidth={q as number} strokeDasharray={`${len * p} ${len * 2}`} />
      ))}
      {p > 0.92 && (
        <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${tip[2]}) scale(${w / 34})`}>
          <path d="M-20 -46L52 0L-20 46Z" fill={c} stroke="#fff" strokeWidth={26} />
          <path d="M-20 -46L52 0L-20 46Z" fill={c} stroke={c} strokeWidth={12} />
        </g>
      )}
    </g>
  );
/** golden dust that tiny drops hold on to */
export const Dust: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 10})`}>
    <path d="M-9 -3L-2 -10L8 -6L10 4L2 10L-8 6Z" fill="#ffc93c" stroke="#b87a10" strokeWidth={2.4} strokeLinejoin="round" />
    <path d="M-4 -4L2 -6" stroke="#fff6cf" strokeWidth={2.6} strokeLinecap="round" />
  </g>
);
/** the ceiling fan of the veranda, turning in front of the painted one */
export const Fan: React.FC<{t: number; v?: number}> = ({t, v = 1}) => (
  <g>
    <ellipse cx={985} cy={62} rx={300} ry={86} fill="#ece9e0" opacity=".9" />
    <ellipse cx={985} cy={62} rx={296} ry={62} fill="#ffffff" opacity=".45" />
    {[0, 1, 2, 3, 4].map((i) => {
      const g = t * 7.4 * v + (i * Math.PI * 2) / 5,
        c = Math.cos(g),
        s = Math.sin(g),
        q = (rr: number, w: number): P => [985 + c * rr - s * w, 58 + (s * rr + c * w) * 0.22];
      return [0.22, 0.12, 0].map((lag, j) => {
        const cc = Math.cos(g - lag * 1.6), ss = Math.sin(g - lag * 1.6);
        const f = (rr: number, w: number): P => [985 + cc * rr - ss * w, 58 + (ss * rr + cc * w) * 0.22];
        return <path key={i + '_' + j} d={`M${f(44, -20)}L${f(290, -46)}L${f(296, 40)}L${f(44, 20)}Z`} fill="#ffffff" stroke="#7a7468" strokeWidth={j === 2 ? 3 : 0} opacity={j === 2 ? 0.95 : 0.35} strokeLinejoin="round" />;
      }).concat(<path key={'l' + i} d={`M${q(60, 0)}L${q(270, 0)}`} stroke="#d8d2c4" strokeWidth={3} />);
    })}
    <path d="M957 30H1013L1006 88Q985 100 964 88Z" fill="#f6f3ea" stroke="#7a7468" strokeWidth={4} />
    <path d="M985 92V150" stroke="#7a7468" strokeWidth={3} />
    <circle cx={985} cy={154} r={6} fill="#c9a45a" />
  </g>
);
/** the part of the veranda and of the kitchen that is behind the table */
export const Behind: React.FC<{table: 'veranda' | 'kitchen'; children: any}> = ({table, children}) => (
  <g>
    <clipPath id={'bh' + table}>
      <path d={table === 'veranda' ? 'M-300 -300H2300V1300H1830L1606 921H344L95 1080L60 1300H-300Z' : 'M-300 -300H2300V944H-300Z'} />
    </clipPath>
    <g clipPath={`url(#bh${table})`}>{children}</g>
  </g>
);
export const Twinkle: React.FC<{t: number; a: number; x: number; y: number; r?: number}> = ({t, a, x, y, r = 40}) => {
  const p = (t - a) / 0.6;
  return p < 0 || p > 1 ? null : <Spark x={x} y={y} r={r * Math.sin(p * Math.PI)} c="#ffffff" />;
};
