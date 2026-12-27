// The cast and props of this film. The boy and the places are painted (pictures.json); everything that has to act, switch or pull is drawn here.
import React from 'react';
import {Clouds, Eye, Face, Glow, Pic, back, blink, cl, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INKY = '#2b2f4a'; // outline of everything drawn
export const FIELD = '#7a4ff0'; // the magnetic field is always violet
export const YEL = '#ffd23a';
const SH = '#3a3f7a'; // shade is blue-lilac, never black
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** 0 → 1 → 0: a hop that starts at a and lasts d */
export const hop = (t: number, a: number, d = 0.5) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));
/** a swing that dies away: starts at 1, ends at 0 */
export const ring = (t: number, a: number, per = 0.6, decay = 2.2) => (t < a ? 1 : Math.cos(((t - a) / per) * Math.PI * 2) * Math.exp(-(t - a) * decay));

export const Paint: React.FC = () => {
  const lg = (id: string, ...c: [number, string][]) => (
    <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
      {c.map(([o, k]) => (
        <stop key={o} offset={o} stopColor={k} />
      ))}
    </linearGradient>
  );
  const rg = (id: string, ...c: [number, string][]) => (
    <radialGradient id={id} cx=".36" cy=".28" r=".85">
      {c.map(([o, k]) => (
        <stop key={o} offset={o} stopColor={k} />
      ))}
    </radialGradient>
  );
  return (
    <defs>
      {lg('mSteel', [0, '#ffffff'], [0.4, '#d3dde8'], [0.62, '#a9b7ca'], [1, '#dfe8f1'])}
      <linearGradient id="mCore" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#97a6bd" />
        <stop offset=".3" stopColor="#ffffff" />
        <stop offset=".62" stopColor="#c6d2e0" />
        <stop offset="1" stopColor="#8594ad" />
      </linearGradient>
      {lg('mRed', [0, '#ff9c8a'], [0.4, '#f2604f'], [1, '#cf3f3c'])}
      {lg('mRust', [0, '#ff9f86'], [0.45, '#e96a55'], [1, '#c24b43'])}
      {lg('mBlue', [0, '#8fd6ff'], [0.42, '#3f9ff0'], [1, '#2b74cf'])}
      {lg('mYel', [0, '#fff0a0'], [0.45, '#ffd23a'], [1, '#f2a91e'])}
      {lg('mWhite', [0, '#ffffff'], [1, '#dfe6f5'])}
      {lg('mBrass', [0, '#ffeeb0'], [0.5, '#f0b63c'], [1, '#bd7d1c'])}
      {lg('mGlass', [0, '#f2fcff'], [1, '#b9e4f7'])}
      {lg('mLilac', [0, '#e9ddff'], [1, '#b69cf5'])}
      {rg('mBead', [0, '#e8faff'], [0.45, '#57bdf7'], [1, '#2378cf'])}
      {rg('mBaby', [0, '#eba877'], [1, '#cf8550'])}
      {rg('mRock', [0, '#fff7ff'], [0.5, '#dcd3f5'], [1, '#a99bd0'])}
    </defs>
  );
};
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.24}) => <ellipse cx={x} cy={y} rx={Math.max(0, w)} ry={Math.max(0, w * 0.11)} fill={SH} opacity={cl(o)} />;

/* ---- the boy ---- */
const look = {skin: '#d58e5b', brow: '#23222b', size: 1.22, lips: '#7c2f33'};
const PEOPLE = {
  walk: {face: [390, 190, 40], ...look},
  shake: {face: [346, 196, 39], ...look},
  plead: {face: [392, 198, 39], ...look},
  think: {face: [203, 180, 42], ...look},
  wind: {face: [330, 200, 39], ...look},
  press: {face: [386, 198, 39], ...look},
  shock: {face: [321, 205, 42], ...look},
  cheer: {face: [340, 226, 40], ...look, tilt: 5},
} satisfies Record<string, Person>;
export type Pose = keyof typeof PEOPLE;
const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'think');
export const hand = at;
const WalkFace: React.FC<{t: number; mood: Mood; lx: number}> = ({t, mood, lx}) => {
  const shut = blink(t, 0.5) > 0.6 || mood === 'laugh' || mood === 'happy';
  return (
    <g strokeLinecap="round">
      {shut ? (
        <path d="M374 192q15 -16 30 0" stroke="#1c1c33" strokeWidth={6} fill="none" />
      ) : (
        <g>
          <ellipse cx={390} cy={190} rx={15} ry={24} fill="#fff3d6" />
          <ellipse cx={394 + lx * 4} cy={191} rx={9} ry={14} fill="#17124a" />
          <circle cx={397 + lx * 4} cy={185} r={3.6} fill="#fff" />
        </g>
      )}
      <path d="M370 150q18 -12 38 -3" stroke="#23222b" strokeWidth={9} fill="none" />
      <path d="M384 246q20 16 38 -4" stroke="#7c2f33" strokeWidth={6} fill="none" />
      <ellipse cx={362} cy={236} rx={13} ry={9} fill="#f0584a" opacity=".32" />
    </g>
  );
};
/** x,y = between the feet; gh = his height. cut = the height of the table he stands behind (his pressing hand stays in front) */
export const Boy: React.FC<{t: number; id: Pose; x: number; y: number; gh?: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; cut?: number; pop?: number}> = ({
  t, id, x, y, gh = 700, mood = 'happy2', lx = 0.4, ly = 0, a = 0, flip, cut, pop,
}) => {
  const k = gh / 1291,
    q = pop === undefined || t < pop ? 1 : 1 + 0.09 * ring(t, pop, 0.32, 9); // a squash when he lands in a new pose
  const body =
    id === 'walk' ? (
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(${-667 / 2} -1280)`}>
        <Pic id="walk" x={0} y={0} w={667} />
        <WalkFace t={t} mood={mood} lx={lx} />
      </g>
    ) : (
      <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={flip ? -lx : lx} ly={ly} a={a} flip={flip} />
    );
  const sq = q === 1 ? body : <g transform={`translate(${x} ${y}) scale(${2 - q} ${q}) translate(${-x} ${-y})`}>{body}</g>;
  if (cut === undefined) return sq;
  const cid = `cut_${id}_${Math.round(x)}_${Math.round(y)}`,
    h1 = at('press', x, y, gh, 392, 540, flip),
    h2 = at('press', x, y, gh, 600, 720, flip);
  return (
    <g>
      <clipPath id={cid}>
        <rect x={x - 1200} y={-800} width={2400} height={800 + cut} />
        {id === 'press' && <rect x={Math.min(h1[0], h2[0])} y={h1[1]} width={Math.abs(h2[0] - h1[0])} height={h2[1] - h1[1]} />}
      </clipPath>
      <g clipPath={`url(#${cid})`}>{sq}</g>
    </g>
  );
};

/* ---- the magnet as a hand. 0,0 = where its fingertips meet; red = a magnet that is always a magnet, blue = one with a switch ---- */
export const Hand: React.FC<{t: number; x: number; y: number; s?: number; a?: number; open?: number; tug?: number; mood?: Mood; lx?: number; ly?: number; blue?: boolean; o?: number; cuff?: boolean}> = ({
  t, x, y, s = 1, a = 0, open = 0, tug = 0, mood = 'sly', lx = 0, ly = 0, blue, o = 1, cuff = true,
}) => {
  if (o <= 0 || s <= 0) return null;
  const skin = blue ? '#4aa6f2' : '#f2604f',
    fill = blue ? 'url(#mBlue)' : 'url(#mRed)',
    lite = blue ? '#c4ebff' : '#ffc0b2',
    rad = Math.PI / 180;
  const seg = (bx: number, by: number, a1: number, a2: number, l1: number, l2: number, w: number, k: any) => {
    const j: P = [bx + Math.sin(a1 * rad) * l1, by + Math.cos(a1 * rad) * l1],
      e: P = [j[0] + Math.sin(a2 * rad) * l2, j[1] + Math.cos(a2 * rad) * l2],
      m: P = [mix(j[0], e[0], 0.45), mix(j[1], e[1], 0.45)],
      d = `M${bx} ${by}Q${j[0]} ${j[1]} ${e[0]} ${e[1]}`,
      q: P = [mix(mix(bx, j[0], 0.72), mix(j[0], e[0], 0.72), 0.72), mix(mix(by, j[1], 0.72), mix(j[1], e[1], 0.72), 0.72)];
    return (
      <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke={INKY} strokeWidth={w + 10} />
        <path d={d} stroke={skin} strokeWidth={w} />
        <path d={`M${bx} ${by + 14}Q${mix(bx, j[0], 0.8)} ${mix(by, j[1], 0.8)} ${m}`} stroke={lite} strokeWidth={w * 0.2} transform={`translate(${-w * 0.2} 0)`} opacity=".7" />
        <path d={`M${q}Q${mix(j[0], e[0], 0.86)} ${mix(j[1], e[1], 0.86)} ${e}`} stroke="#e9eff6" strokeWidth={w - 1} />

      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={cl(o)}>
      {cuff && (
        <g stroke={INKY} strokeWidth={5} strokeLinejoin="round">
          <path d="M-46 -262H46L54 -224H-54Z" fill="url(#mYel)" />
          <circle cx={28} cy={-243} r={7} fill="#fff" strokeWidth={4} />
        </g>
      )}
      {seg(62, -148, mix(58, 92, open), mix(-24, 70, open), 58, 56, 36, 'th')}
      <path d="M-82 -168Q-84 -226 -30 -228H30Q86 -226 84 -166L80 -116Q74 -90 44 -90H-46Q-76 -90 -80 -116Z" fill={fill} stroke={INKY} strokeWidth={5.5} strokeLinejoin="round" />
      <path d="M-68 -182Q-62 -212 -34 -215" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity=".7" />
      {[-57, -19, 19, 57].map((bx, i) => {
        const d = Math.sign(bx),
          out = Math.abs(bx) > 30 ? 1 : 0,
          tg = i === 0 ? tug * 62 : 0,
          w = sn(t, 2.6, i * 0.17) * 1.5;
        return seg(bx, -108, d * (8 * out + open * (out ? 21 : 7) + tg) + w, d * (-14 * out + open * (out ? 34 : 9) + tg * 1.25) + w, [44, 56, 62, 54][i], [42, 54, 60, 52][i], 38, i);
      })}
      <g transform="translate(0 -156)">
        <Face t={t} r={98} mood={mood} lx={lx} ly={ly} skin={skin} ink={INKY} seed={2} gap={0.32} />
      </g>
    </g>
  );
};

/* ---- the photo on the fridge: in it, the same magnet holds the same photo. 0,0 = middle of its top edge ---- */
export const Photo: React.FC<{t: number; x: number; y: number; s?: number; a?: number; deep?: number; curl?: number}> = ({t, x, y, s = 1, a = 0, deep = 2, curl = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s}) skewX(${curl})`} strokeLinejoin="round">
    <rect x={-104} y={6} width={220} height={262} rx={6} fill={SH} opacity=".2" />
    <rect x={-110} y={0} width={220} height={262} rx={6} fill="#fffdf7" stroke={INKY} strokeWidth={4.5} />
    <rect x={-94} y={16} width={188} height={194} fill="#cfeefb" />
    <rect x={-94} y={172} width={188} height={38} fill="#f0dcc0" />
    <rect x={2} y={30} width={84} height={158} rx={16} fill="#ffe07a" stroke={INKY} strokeWidth={3} />
    <path d="M2 84H86" stroke={INKY} strokeWidth={2.5} />
    <rect x={12} y={94} width={26} height={6} rx={3} fill="#b9c4d2" />
    <g stroke={INKY} strokeWidth={3}>
      <path d="M-68 196Q-72 140 -46 138Q-20 140 -24 196Z" fill="#4f9fe8" />
      <ellipse cx={-60} cy={198} rx={14} ry={7} fill={YEL} />
      <ellipse cx={-32} cy={198} rx={14} ry={7} fill={YEL} />
      <path d={`M-26 152Q-8 ${140 + sn(t, 1.1) * 3} 2 124`} stroke={INKY} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M-26 152Q-8 ${140 + sn(t, 1.1) * 3} 2 124`} stroke="#d58e5b" strokeWidth={9} fill="none" strokeLinecap="round" />
      <circle cx={-46} cy={104} r={36} fill="url(#mBaby)" />
      <path d="M-80 96Q-80 62 -46 64Q-34 48 -18 58Q-6 72 -12 92Q-30 78 -46 84Q-66 80 -80 96Z" fill="#2a2a33" strokeWidth={2} />
    </g>
    {[-58, -34].map((q) => (
      <g key={q}>
        <ellipse cx={q} cy={106} rx={5.5} ry={7.5} fill="#17124a" />
        <circle cx={q + 2} cy={103} r={2} fill="#fff" />
      </g>
    ))}
    <path d="M-54 120q8 8 16 0" stroke="#7c2f33" strokeWidth={3.4} fill="none" strokeLinecap="round" />
    {deep > 0 && (
      <g>
        <Photo t={t} x={52} y={112} s={0.23} deep={deep - 1} />
        <Hand t={t} x={52} y={121} s={0.15} />
      </g>
    )}
  </g>
);

/* ---- a horseshoe magnet: never lets go. 0,0 = middle of its two feet ---- */
export const Shoe: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: Mood; lx?: number; ly?: number}> = ({t, x, y, s = 1, a = 0, mood = 'sly', lx = 0, ly = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INKY} strokeWidth={5}>
    <path d="M-68 0V-78A68 74 0 0 1 68 -78V0H28V-56A28 26 0 0 0 -28 -56V0Z" fill="url(#mRed)" />
    <rect x={-68} y={-26} width={40} height={26} fill="url(#mSteel)" />
    <rect x={28} y={-26} width={40} height={26} fill="url(#mSteel)" />
    <path d="M-55 -80A56 60 0 0 1 -26 -134" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity=".7" />
    <circle cy={-156} r={9} fill="url(#mBrass)" strokeWidth={4} />
    <g transform="translate(0 -110)" stroke="none">
      <Face t={t} r={74} mood={mood} lx={lx} ly={ly} skin="#f2604f" ink={INKY} seed={4} gap={0.36} />
    </g>
  </g>
);

/* ---- wire, coil, nail ---- */
export const Wire: React.FC<{t: number; d: string; w?: number; on?: number; o?: number; grow?: number}> = ({t, d, w = 11, on = 0, o = 1, grow = 1}) => {
  const g = grow < 1 ? {pathLength: 1, strokeDasharray: `${Math.max(0, grow)} 2`} : {};
  if (grow <= 0) return null;
  return (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
    {on > 0 && <path d={d} stroke="#ffe27a" strokeWidth={Math.min(w * 3.4, w + 40)} opacity={(w > 30 ? 0.4 : 0.55) * on} />}
    <path d={d} stroke={INKY} strokeWidth={w + 7} {...g} />
    <path d={d} stroke="#ff8b3d" strokeWidth={w} {...g} />
    <path d={d} stroke="#ffd0a0" strokeWidth={w * 0.28} {...g} transform={`translate(${-w * 0.12} ${-w * 0.22})`} />
    {on > 0 && <path d={d} stroke="#fffbd0" strokeWidth={w * 0.62} strokeDasharray={`0.1 ${w * 2.8}`} strokeDashoffset={-t * 150} opacity={on} />}
  </g>
  );
};
/** a helix seen from the side, axis straight down from 0,0. n turns, r wide, p between turns */
export const helix = (n: number, r: number, p: number, tilt = 0.3) => {
  const pt = (q: number): P => [r * Math.cos(q), (p * q) / (Math.PI * 2) + tilt * r * Math.sin(q)];
  const out = {f: '', b: ''},
    end = n * Math.PI * 2,
    half = Math.PI,
    N = Math.ceil(end / half - 1e-6);
  for (let h = 0; h < N; h++) {
    const a = h * half,
      b = Math.min(end, a + half),
      m = 10;
    out[h % 2 ? 'b' : 'f'] += 'M' + [...Array(m + 1)].map((_, i) => pt(a + ((b - a) * i) / m).map((v) => Math.round(v * 10) / 10).join(' ')).join('L');
  }
  return {...out, pt, end};
};
export const Coil: React.FC<{t: number; n: number; r: number; p: number; w?: number; on?: number; children?: any}> = ({t, n, r, p, w = 11, on = 0, children}) => {
  const h = helix(Math.max(0.01, n), r, p, r > 60 ? 0.1 : 0.3);
  return (
    <g>
      <Wire t={t} d={h.b || 'M0 0'} w={w * 0.9} o={0.9} />
      {children}
      <Wire t={t} d={h.f} w={w} on={on} />
    </g>
  );
};
/** an iron nail, point up, head down. 0,0 = the middle of its flat head */
export const Nail: React.FC<{l?: number; w?: number; hw?: number}> = ({l = 220, w = 28, hw = 74}) => (
  <g stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d={`M${-w / 2} -14V${-l + w * 1.4}L0 ${-l}L${w / 2} ${-l + w * 1.4}V-14Z`} fill="url(#mCore)" />
    <rect x={-hw / 2} y={-18} width={hw} height={18} rx={7} fill="url(#mSteel)" />
  </g>
);
/** nail + coil, hanging on a string. 0,0 = the flat head of the nail, where things stick */
export const EMag: React.FC<{t: number; x: number; y: number; s?: number; a?: number; on: number; leads?: boolean; n?: number}> = ({t, x, y, s = 1, a = 0, on, leads = true, n = 6}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    {on > 0 && <Glow x={0} y={-60} r={190} c="#c9a8ff" o={0.75 * on} />}
    {leads && <Wire t={t} d="M30 -50Q58 -70 50 -130Q42 -200 8 -240" w={9} on={on} />}
    <g transform="translate(0 -158)">
      <Coil t={t} n={n} r={30} p={110 / n} w={12} on={on}>
        <g transform="translate(0 158)">
          <Nail l={206} />
        </g>
      </Coil>
    </g>
    {leads && <Wire t={t} d="M30 -158Q34 -200 -6 -240" w={9} on={on} />}
  </g>
);
/** field round a coil whose axis is straight up and down through 0,0: down the outside, up the inside. h = half its height, k = strength */
export const Field: React.FC<{t: number; h: number; k: number; n?: number; o?: number; w?: number; r0?: number}> = ({t, h, k, n = 3, o = 1, w = 7, r0 = 16}) =>
  k <= 0.02 ? null : (
    <g fill="none" strokeLinecap="round" opacity={cl(o)}>
      {[...Array(n)].map((_, i) => {
        const R = (70 + i * 74) * (0.35 + 0.65 * k),
          q = cl(k * n - i * 0.6);
        return [-1, 1].map((d) => {
          const p = `M${d * (r0 - i * 4)} ${-h}C${d * R * 0.5} ${-h - R * 1.05} ${d * R * 1.75} ${-h - R * 0.5} ${d * R * 1.5} 0S${d * R * 0.5} ${h + R * 1.05} ${d * (r0 - i * 4)} ${h}`;
          return (
            <g key={d} opacity={q * (1 - i * 0.16)}>
              <path d={p} stroke="#fff" strokeWidth={w + 6} opacity=".85" />
              <path d={p} stroke={FIELD} strokeWidth={w} strokeDasharray="26 17" strokeDashoffset={-t * 120} />
            </g>
          );
        });
      })}
    </g>
  );

/* ---- battery, switch, compass: 0,0 = where they stand on the table ---- */
export const Cell: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; on?: number}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, on = 0}) => (
  <g transform={`translate(${x + on * Math.sin(t * 40) * 1.2} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={2} rx={128} ry={11} fill={SH} opacity=".25" stroke="none" />
    <rect x={106} y={-66} width={22} height={34} rx={5} fill="url(#mSteel)" />
    <rect x={-122} y={-80} width={14} height={62} rx={5} fill="url(#mSteel)" />
    <rect x={-112} y={-98} width={222} height={98} rx={18} fill="url(#mBlue)" />
    <path d="M52 -98H92Q110 -98 110 -80V-18Q110 0 92 0H52Z" fill="url(#mYel)" />
    <rect x={-94} y={-89} width={186} height={11} rx={5} fill="#fff" opacity=".6" stroke="none" />
    <path d="M81 -62V-36M68 -49H94M-98 -49H-78" strokeWidth={7} strokeLinecap="round" />
    <g transform="translate(-14 -50)" stroke="none">
      <Face t={t} r={82} mood={mood} lx={lx} skin="#4aa6f2" ink={INKY} seed={5} gap={0.36} />
    </g>
  </g>
);
export const CELL = {plus: [128, -49] as P, minus: [-122, -49] as P};
/** closed 0 = there is a gap, 1 = the loop is complete */
export const Switch: React.FC<{t: number; x: number; y: number; s?: number; closed: number}> = ({x, y, s = 1, closed}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={2} rx={116} ry={10} fill={SH} opacity=".25" stroke="none" />
    <rect x={-106} y={-26} width={212} height={26} rx={9} fill="url(#mWhite)" />
    <rect x={-82} y={-58} width={26} height={34} rx={5} fill="url(#mBrass)" />
    <path d="M52 -26V-60H60V-40H70V-60H78V-26Z" fill="url(#mBrass)" />
    <g transform={`translate(-69 -50) rotate(${-27 * (1 - closed)})`}>
      <rect x={-6} y={-7} width={146} height={14} rx={6} fill="url(#mBrass)" />
      <path d="M150 -26Q176 -26 176 0Q176 24 150 24Q132 24 132 0Q132 -26 150 -26Z" fill="url(#mRed)" />
      <ellipse cx={146} cy={-12} rx={8} ry={6} fill="#fff" stroke="none" opacity=".8" />
      <circle r={9} fill="#fff" strokeWidth={4} />
    </g>
  </g>
);
/** the top of the knob, for a finger */
export const knob = (x: number, y: number, s: number, closed: number): P => {
  const g = (-27 * (1 - closed) * Math.PI) / 180,
    q: P = [152, -26];
  return [x + s * (-69 + q[0] * Math.cos(g) - q[1] * Math.sin(g)), y + s * (-50 + q[0] * Math.sin(g) + q[1] * Math.cos(g))];
};
export const SWITCH = {left: [-69, -30] as P, right: [65, -30] as P};
/** a compass lying flat on the table; needle in degrees, 0 = to the right */
export const Compass: React.FC<{t: number; x: number; y: number; s?: number; needle: number; dizzy?: number; mood?: 'calm' | 'wow'; lx?: number}> = ({t, x, y, s = 1, needle, dizzy = 0, mood = 'calm', lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={6} cy={34} rx={126} ry={56} fill={SH} opacity=".22" stroke="none" />
    {[-36, 36].map((d) => (
      <g key={d} transform={`translate(${d} ${-62 + sn(t, 2.1, d) * 2}) rotate(${dizzy * sn(t, 0.7, d) * 10})`}>
        <path d="M0 0V26" strokeWidth={16} />
        <path d="M0 0V26" stroke="#f0b63c" strokeWidth={8} />
        <ellipse cy={-12} rx={25} ry={28} fill="#fff" />
        {dizzy > 0.3 ? (
          <path d="M0 -12m-2 0a4 4 0 1 1 6 3a9 9 0 1 1 5 -10a14 14 0 1 1 -22 -8" transform={`rotate(${t * 260} 0 -12)`} fill="none" strokeWidth={3.4} />
        ) : blink(t, 1.3) > 0.7 ? (
          <path d="M-14 -12h28" strokeWidth={5} />
        ) : (
          <g stroke="none">
            <circle cx={lx * 9} cy={-6} r={mood === 'wow' ? 8 : 12} fill={INKY} />
            <circle cx={lx * 9 + 4} cy={-11} r={4} fill="#fff" />
          </g>
        )}
      </g>
    ))}
    <g transform="scale(1 .46)">
      <circle cy={36} r={118} fill="url(#mBrass)" />
      <circle r={118} fill="url(#mBrass)" />
      <circle r={96} fill="#fffdf4" strokeWidth={6} />
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={i % 3 ? 78 : 68} y={-3} width={i % 3 ? 12 : 22} height={6} fill={i % 3 ? '#9fb0c6' : INKY} stroke="none" transform={`rotate(${i * 30})`} />
      ))}
      <g transform={`rotate(${needle})`}>
        <path d="M80 0L0 15L-4 0L0 -15Z" fill="#f0493c" strokeWidth={4} />
        <path d="M-80 0L0 15L4 0L0 -15Z" fill="#e9eff6" strokeWidth={4} />
      </g>
      <circle r={9} fill="url(#mBrass)" strokeWidth={4} />
      <path d="M-74 -30A80 80 0 0 1 -30 -74" fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity=".9" />
    </g>
  </g>
);

/* ---- a paper clip with opinions. 0,0 = its middle, about 100 high ---- */
export type ClipFeel = 'calm' | 'joy' | 'shock' | 'yawn' | 'strain' | 'sleep';
const CLIPC = [['#dfe7f0', '#fff'], ['#ff8d7c', '#ffd6cc'], ['#5cb8f5', '#d2efff'], ['#ffd23a', '#fff3b8'], ['#b196f5', '#e9deff']];
export const Clip: React.FC<{t: number; x: number; y: number; s?: number; a?: number; feel?: ClipFeel; c?: number; hat?: boolean; arms?: number; clap?: number; lx?: number; seed?: number; swim?: boolean}> = ({
  t, x, y, s = 1, a = 0, feel = 'calm', c = 0, hat, arms = 0, clap, lx = 0.2, seed = 0, swim,
}) => {
  if (s <= 0) return null;
  const d = 'M-8 -20V20A9 9 0 0 0 10 20V-28A14 14 0 0 0 -19 -28V28A19 19 0 0 0 20 28V-20',
    shut = feel === 'sleep' || feel === 'yawn' || feel === 'joy' || feel === 'strain' || blink(t, rnd(seed) * 2.2) > 0.6,
    [k, hi] = CLIPC[c % 5];
  const arm = (q: number) => {
    const p: P = clap !== undefined ? [q * mix(26, 4, clap), -30] : [q * mix(38, 34, arms), mix(26, -52, arms) + sn(t, 0.7, seed + q) * 3 * arms];
    return (
      <g key={q}>
        <path d={`M${q * 19} 2Q${q * 42} ${mix(12, -10, arms)} ${p}`} stroke={INKY} strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={p[0]} cy={p[1]} r={7.5} fill="#fff" stroke={INKY} strokeWidth={3} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <g fill="none" strokeLinecap="round">
        <path d={d} stroke={INKY} strokeWidth={14} />
        <path d={d} stroke={k} strokeWidth={8} />
        <path d={d} stroke={hi} strokeWidth={2.6} transform="translate(-1.6 -1)" />
      </g>
      {[-11, 11].map((q) =>
        shut ? (
          <g key={q}>
            <circle cx={q} cy={-10} r={10.5} fill="#fff" stroke={INKY} strokeWidth={3} />
            <path d={feel === 'strain' ? `M${q - 5} ${-13}l${q < 0 ? 10 : 0} 4l${q < 0 ? -10 : 10} ${q < 0 ? 4 : -4}m0 8l-10 -4` : `M${q - 6} -10q6 ${feel === 'joy' ? -8 : 6} 12 0`} stroke={INKY} strokeWidth={3.4} fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g key={q}>
            <circle cx={q} cy={-10} r={feel === 'shock' ? 12.5 : 10.5} fill="#fff" stroke={INKY} strokeWidth={3} />
            <circle cx={q + lx * 4} cy={-9} r={feel === 'shock' ? 4 : 5.4} fill={INKY} />
          </g>
        ),
      )}
      {feel === 'yawn' ? (
        <ellipse cy={13} rx={9 + 2 * sn(t, 1.6)} ry={11 + 3 * sn(t, 1.6)} fill="#8c2f4a" stroke={INKY} strokeWidth={3} />
      ) : feel === 'shock' ? (
        <ellipse cy={11} rx={5} ry={7} fill="#8c2f4a" stroke={INKY} strokeWidth={3} />
      ) : feel === 'joy' ? (
        <path d="M-9 5Q0 21 9 5Z" fill="#8c2f4a" stroke={INKY} strokeWidth={3} strokeLinejoin="round" />
      ) : feel === 'strain' ? (
        <path d="M-9 11q4.500 -6 9 0t9 0" fill="none" stroke={INKY} strokeWidth={3.4} strokeLinecap="round" />
      ) : (
        <path d="M-6 8q6 6 12 0" fill="none" stroke={INKY} strokeWidth={3.4} strokeLinecap="round" />
      )}
      {arm(-1)}
      {arm(1)}
      {hat && (
        <g stroke={INKY} strokeWidth={3.5} strokeLinejoin="round">
          <path d="M-25 -31Q-25 -62 0 -62Q25 -62 25 -31Z" fill="url(#mYel)" />
          <rect x={-32} y={-35} width={64} height={9} rx={4.500} fill="#ffb52e" />
          <path d="M-5 -61V-36M7 -61V-36" strokeWidth={2.6} opacity=".55" />
        </g>
      )}
      {swim && (
        <g>
          <ellipse cy={26} rx={37} ry={13} fill="none" stroke={INKY} strokeWidth={19} />
          <ellipse cy={26} rx={37} ry={13} fill="none" stroke="#fff" strokeWidth={13} />
          <ellipse cy={26} rx={37} ry={13} fill="none" stroke="#ff6f61" strokeWidth={13} strokeDasharray="19 21" />
        </g>
      )}
    </g>
  );
};

/* ---- a car: an old empty red one (no engine, a bird lives there), or a small blue toy one. 0,0 = between its wheels, on the ground ---- */
export type CarFeel = 'nap' | 'calm' | 'joy' | 'shock' | 'bored' | 'proud';
export const Car: React.FC<{t: number; x: number; y: number; s?: number; a?: number; feel?: CarFeel; lx?: number; ly?: number; toy?: boolean; watch?: number; shade?: number}> = ({t, x, y, s = 1, a = 0, feel = 'calm', lx = 0, ly = 0, toy, watch = 0, shade = 0}) => {
  const o = toy ? 13 : 6.5,
    skin = toy ? '#3f9ff0' : '#ef7560';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={o} strokeLinejoin="round" strokeLinecap="round">
      {shade > 0 && <ellipse cx={0} cy={2} rx={300} ry={22} fill={SH} opacity={0.26 * shade} stroke="none" />}
      {!toy && (
        <g>
          <path d="M150 -150H262V-90H150Z" fill="#b9addb" />
          <g transform={`translate(206 ${-158 + Math.abs(sn(t, 1.7)) * -7})`} strokeWidth={4}>
            <path d="M-40 24Q0 40 40 22L34 8H-34Z" fill="#d9a35c" />
            <path d="M-20 12Q-24 -20 4 -20Q28 -18 24 12Z" fill="url(#mYel)" />
            <path d="M25 -7l15 5l-15 5z" fill="#ff8b3d" />
            <circle cx={11} cy={-8} r={3.4} fill={INKY} stroke="none" />
          </g>
          <path d="M158 -160L250 -226L262 -214L170 -148Z" fill="url(#mRust)" />
          <path d="M238 -146V-212" stroke="#7d86a6" strokeWidth={5} />
        </g>
      )}
      <path
        d={
          toy
            ? 'M-268 -60L-274 -122Q-268 -156 -232 -160L-190 -166L-140 -238Q-128 -252 -102 -252H56Q84 -252 100 -236L160 -166L246 -148Q280 -138 282 -100L278 -62Q276 -48 260 -48H-254Q-268 -48 -268 -60Z'
            : 'M-268 -60L-274 -122Q-268 -152 -232 -157L-190 -162L-140 -236Q-130 -248 -102 -248H56Q84 -248 100 -234L160 -160L172 -130L268 -126Q282 -118 281 -98L278 -62Q276 -48 260 -48H-254Q-268 -48 -268 -60Z'
        }
        fill={toy ? 'url(#mBlue)' : 'url(#mRust)'}
      />
      <path d="M-128 -228H-40V-162H-174Z" fill="url(#mGlass)" strokeWidth={o * 0.75} />
      <path d="M-16 -228H52Q66 -228 76 -216L122 -162H-16Z" fill="url(#mGlass)" strokeWidth={o * 0.75} />
      {!toy && (
        <g>
          <path d="M-28 -160V-52M-22 -140H0" fill="none" strokeWidth={4} opacity=".7" />
          <path d="M-250 -120q26 -14 50 2q10 22 -14 26q-34 4 -36 -28z" fill="#d98a4c" strokeWidth={0} opacity=".85" />
          <path d="M66 -80q22 -10 40 4q2 18 -20 18q-22 -2 -20 -22z" fill="#d98a4c" strokeWidth={0} opacity=".85" />
          <path d="M-150 -118l40 6M-140 -104l46 8" stroke="#fff" strokeWidth={4} opacity=".6" />
          <rect x={40} y={-140} width={54} height={40} rx={4} fill="#ffc2a8" strokeWidth={4} transform="rotate(-5 60 -120)" />
        </g>
      )}
      <path d="M-120 -240H40" stroke="#fff" strokeWidth={o * 1.1} opacity=".6" transform="translate(0 6)" />
      <circle cx={256} cy={-104} r={17} fill="#fff6c8" strokeWidth={o * 0.7} />
      <rect x={236} y={-72} width={54} height={17} rx={8} fill="url(#mSteel)" strokeWidth={o * 0.7} />
      <rect x={-288} y={-72} width={46} height={17} rx={8} fill="url(#mSteel)" strokeWidth={o * 0.7} />
      <g stroke="none">
        {[-98, 38].map((q, i) => (
          <Eye
            key={q}
            x={q}
            y={-194}
            r={34}
            ry={31}
            lx={lx}
            ly={ly}
            p={feel === 'shock' ? 0.36 : 0.56}
            skin={skin}
            lid={feel === 'bored' ? 0.46 : 0}
            closed={feel === 'nap' || feel === 'joy' ? 1 : blink(t, 0.9)}
            happy={feel === 'joy'}
            line={INKY}
            brow={feel === 'shock' ? [0.35, 0, 0] : feel === 'proud' ? [0.3, i ? 10 : -10, 0] : null}
            bc={INKY}
          />
        ))}
      </g>
      {feel === 'shock' ? (
        <ellipse cx={-30} cy={-112} rx={17} ry={23} fill="#8c2f4a" />
      ) : feel === 'joy' ? (
        <path d="M-68 -128Q-30 -66 8 -128Z" fill="#8c2f4a" />
      ) : feel === 'nap' ? (
        <ellipse cx={-30} cy={-112} rx={9 + 3 * sn(t, 1.8)} ry={7 + 3 * sn(t, 1.8)} fill="#8c2f4a" />
      ) : (
        <path d={feel === 'bored' ? 'M-56 -110H-4' : 'M-60 -122Q-30 -96 0 -122'} fill="none" strokeWidth={o * 1.1} />
      )}
      {[-168, 172].map((q) => (
        <g key={q} transform={`translate(${q} -46)`}>
          <path d="M-61 -3A61 61 0 0 1 61 -3Z" fill={toy ? '#2a5fb0' : '#a4506a'} strokeWidth={o * 0.7} />
          {toy ? (
            <g>
              <circle r={48} fill="#4a5478" />
              <circle r={26} fill="url(#mYel)" strokeWidth={9} />
            </g>
          ) : (
            <g>
              <circle r={44} fill="url(#mSteel)" />
              <circle r={28} fill="#c3cddb" strokeWidth={4} />
              {[0, 72, 144, 216, 288].map((g) => (
                <circle key={g} cx={16 * Math.cos((g * Math.PI) / 180)} cy={16 * Math.sin((g * Math.PI) / 180)} r={3.6} fill={INKY} stroke="none" />
              ))}
            </g>
          )}
        </g>
      ))}
      {watch > 0 && (
        <g>
          <path d={`M-128 -96Q${-198} -80 ${mix(-138, -172, watch)} ${mix(-96, -196, watch)}`} strokeWidth={21} fill="none" />
          <path d={`M-128 -96Q${-198} -80 ${mix(-138, -172, watch)} ${mix(-96, -196, watch)}`} stroke="#fff" strokeWidth={10} fill="none" />
          <g transform={`translate(${mix(-138, -172, watch)} ${mix(-96, -196, watch)}) scale(${watch})`}>
            <circle cy={-24} r={23} fill="#fff" />
            <circle cx={-20} cy={-14} r={10} fill="#fff" />
            <circle cy={14} r={30} fill="url(#mYel)" />
            <circle cy={14} r={21} fill="#fff" strokeWidth={4} />
            <path d="M0 14V0" strokeWidth={5} transform={`rotate(${Math.floor(t * 4) * 24} 0 14)`} />
            <path d="M0 14H9" strokeWidth={5} />
          </g>
        </g>
      )}
    </g>
  );
};
export const ROOF = 250; // how high the roof is above the wheels, at s = 1

/* ---- the giant round magnet. 0,0 = the middle of its flat underside. cut = how far it is opened to show what is inside ---- */
export const Giant: React.FC<{t: number; x: number; y: number; top?: number; a?: number; s?: number; on?: number; cut?: number}> = ({t, x, y, top = -300, a = 0, s = 1, on = 0, cut = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a} 0 ${-420}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <g stroke="none">{on > 0 && <Glow x={0} y={10} r={420} c="#c9a8ff" o={0.7 * on} />}</g>
    <path d={`M-9 -360V${(top - y) / s}M9 -360V${(top - y) / s}`} strokeWidth={13} />
    <path d={`M-9 -360V${(top - y) / s}M9 -360V${(top - y) / s}`} stroke="#dfe7f0" strokeWidth={5} />
    <path d="M0 -300L-150 -120M0 -300L150 -120M0 -300V-130" strokeWidth={17} />
    <path d="M0 -300L-150 -120M0 -300L150 -120M0 -300V-130" stroke="#dfe7f0" strokeWidth={8} strokeDasharray="15 7" />
    <rect x={-42} y={-384} width={84} height={76} rx={16} fill="url(#mYel)" />
    <circle cy={-346} r={18} fill="url(#mSteel)" />
    <path d="M-20 -308Q0 -272 20 -308" fill="none" strokeWidth={10} />
    <path d="M-150 -122Q-140 -160 -90 -162H90Q140 -160 150 -122Z" fill="url(#mSteel)" />
    <path d="M-204 -122H204Q214 -122 214 -110V-14Q214 6 192 8Q0 26 -192 8Q-214 6 -214 -14V-110Q-214 -122 -204 -122Z" fill="url(#mYel)" />
    <clipPath id="gRim">
      <path d="M-211 -44H211V-14Q211 3 192 5Q0 23 -192 5Q-211 3 -211 -14Z" />
    </clipPath>
    <g clipPath="url(#gRim)" stroke="none">
      <rect x={-214} y={-44} width={428} height={70} fill="#fff" />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${-230 + i * 54} 30L${-196 + i * 54} -48H${-170 + i * 54}L${-204 + i * 54} 30Z`} fill="#4b5fc0" />
      ))}
    </g>
    <path d="M-212 -44H212" fill="none" strokeWidth={5} />
    <path d="M-196 -106H-60" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity=".8" />
    {cut > 0 && (
      <g>
        <clipPath id="gCut">
          <rect x={-176 * cut} y={-116} width={352 * cut} height={122} rx={14} />
        </clipPath>
        <g clipPath="url(#gCut)">
          <rect x={-180} y={-120} width={360} height={130} fill="#eaf6ff" stroke="none" />
          <g transform="translate(0 -88)">
            <Coil t={t} n={4} r={124} p={17} w={9} on={on}>
              <rect x={-84} y={-40} width={168} height={150} rx={6} fill="url(#mCore)" />
            </Coil>
          </g>
        </g>
        <rect x={-176 * cut} y={-116} width={352 * cut} height={122} rx={14} fill="none" stroke="#fff" strokeWidth={11} />
        <rect x={-176 * cut} y={-116} width={352 * cut} height={122} rx={14} fill="none" strokeWidth={4} />
      </g>
    )}
  </g>
);
/** the crane that carries it. x,y = middle of its tracks on the ground; its arm ends at tip */
export const BigCrane: React.FC<{t: number; x: number; y: number; tip: P; mood?: Mood; shake?: number; lx?: number; ly?: number}> = ({t, x, y, tip, mood = 'calm', shake = 0, lx = 0.8, ly = -0.4}) => {
  const j = shake * Math.sin(t * 55) * 9,
    bx = x + 70 + j,
    by = y - 190,
    dx = tip[0] - bx,
    dy = tip[1] - by,
    len = Math.hypot(dx, dy),
    g = (Math.atan2(dy, dx) * 180) / Math.PI,
    N = Math.floor(len / 66);
  return (
    <g stroke={INKY} strokeWidth={6} strokeLinejoin="round">
      <Shade x={x} y={y + 2} w={260} />
      <g transform={`translate(${bx} ${by}) rotate(${g})`}>
        <path d={`M0 -34L${len} -13M0 34L${len} 13`} strokeWidth={21} strokeLinecap="round" />
        <path d={[...Array(N)].map((_, i) => `M${i * 66} ${(i % 2 ? 1 : -1) * mix(32, 13, i / N)}L${(i + 1) * 66} ${(i % 2 ? -1 : 1) * mix(32, 13, (i + 1) / N)}`).join('')} strokeWidth={14} />
        <path d={[...Array(N)].map((_, i) => `M${i * 66} ${(i % 2 ? 1 : -1) * mix(32, 13, i / N)}L${(i + 1) * 66} ${(i % 2 ? -1 : 1) * mix(32, 13, (i + 1) / N)}`).join('')} stroke="#ffdf70" strokeWidth={6} />
        <path d={`M0 -34L${len} -13M0 34L${len} 13`} stroke={YEL} strokeWidth={11} strokeLinecap="round" />
      </g>
      <circle cx={tip[0]} cy={tip[1]} r={30} fill="url(#mSteel)" />
      <circle cx={tip[0]} cy={tip[1]} r={10} fill={INKY} />
      <rect x={x - 200} y={y - 78} width={400} height={78} rx={39} fill="#8d97b8" />
      {[-140, -70, 0, 70, 140].map((q) => (
        <circle key={q} cx={x + q} cy={y - 39} r={25} fill="url(#mSteel)" strokeWidth={5} />
      ))}
      <g transform={`translate(${x + j} ${y - 78})`}>
        <rect x={-190} y={-140} width={130} height={132} rx={18} fill="url(#mWhite)" />
        <path d="M-160 -112V-34M-130 -112V-34M-100 -112V-34" strokeWidth={5} opacity=".5" />
        <path d="M-90 -6V-150Q-90 -170 -70 -170H120Q142 -170 150 -150L186 -62V-6Z" fill="url(#mYel)" />
        <path d="M-10 -152H108Q122 -152 128 -138L158 -62H-10Z" fill="url(#mGlass)" />
        <g transform="translate(66 -112)" stroke="none">
          <Face t={t} r={116} mood={mood} lx={lx} ly={ly} skin="#cdeefa" ink={INKY} seed={7} gap={0.36} />
        </g>
        <rect x={-74} y={-44} width={52} height={14} rx={7} fill="#fff" stroke="none" opacity=".7" />
      </g>
    </g>
  );
};

/* ---- his little crane, the same one from line 2 to the end. x,y = middle of its base on the table ---- */
const BOOM: [P, P] = [[-70, -392], [330, -452]];
const JL = 128;
/** where the string starts, in the crane's own units. reach 0..1 = how far out the trolley is */
const jib = (reach: number): P => [mix(BOOM[0][0], BOOM[1][0], reach), mix(BOOM[0][1], BOOM[1][1], reach)];
/** where the end of the string is on screen */
export const hook = (x: number, y: number, s: number, reach: number, len: number, swing: number): P => {
  const [jx, jy] = jib(reach),
    g = (swing * Math.PI) / 180;
  return [x + s * (jx - Math.sin(g) * len), y + s * (jy + Math.cos(g) * len)];
};
export const ToyCrane: React.FC<{t: number; x: number; y: number; s?: number; reach?: number; len: number; swing?: number; mood?: Mood; lx?: number; ly?: number; on?: number; em?: boolean; roll?: number; bend?: number; a?: number}> = ({
  t, x, y, s = 1, reach = 1, len, swing = 0, mood = 'calm', lx = 0.7, ly = -0.2, on = 0, em, roll = 0, bend = 0, a = 0,
}) => {
  const [jx, jy] = jib(reach),
    bg = (bend * Math.PI) / 180,
    tip: P = [-70 + (BOOM[1][0] + 70) * Math.cos(bg) - (BOOM[1][1] + 392) * Math.sin(bg), -392 + (BOOM[1][0] + 70) * Math.sin(bg) + (BOOM[1][1] + 392) * Math.cos(bg)], // the end of the arm, also when it bends
    strip = (p: P, q: P, w: number, c: string, holes = true) => {
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]),
        g = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI;
      return (
        <g transform={`translate(${p[0]} ${p[1]}) rotate(${g})`}>
          <rect x={-w / 2} y={-w / 2} width={l + w} height={w} rx={w / 2} fill={c} />
          {holes && [...Array(Math.floor(l / 34) + 1)].map((_, i) => <circle key={i} cx={i * 34} r={w * 0.17} fill="#fff" strokeWidth={3} />)}
        </g>
      );
    };
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
      <ellipse cx={0} cy={3} rx={190} ry={15} fill={SH} opacity=".25" stroke="none" />
      {/* counterweight: a rubber on a ruler */}
      <path d={`M-70 -520L${tip}M-70 -520L-214 -386`} strokeWidth={5} fill="none" />
      {strip([-214, -372], [-70, -392], 26, 'url(#mYel)')}
      <g transform="rotate(-4 -214 -372)">
        <rect x={-252} y={-372} width={82} height={62} rx={9} fill="#fff" />
        <path d="M-252 -341H-170V-319Q-170 -310 -179 -310H-243Q-252 -310 -252 -319Z" fill="url(#mBlue)" />
      </g>
      <g transform={`rotate(${bend} -70 -392)`}>
        {strip(BOOM[0], BOOM[1], 30, 'url(#mYel)')}
        <g transform={`translate(${jx} ${jy})`}>
          <rect x={-26} y={-22} width={52} height={44} rx={10} fill="url(#mRed)" />
          <circle r={12} fill="url(#mSteel)" strokeWidth={4} />
        </g>
      </g>
      {strip([-104, -60], [-70, -520], 26, 'url(#mYel)')}
      {strip([-30, -60], [-70, -520], 26, 'url(#mYel)')}
      <path d="M-96 -170H-42M-88 -270H-52" strokeWidth={14} />
      <path d="M-96 -170H-42M-88 -270H-52" stroke="#ffb52e" strokeWidth={6} />
      <g transform={`translate(-70 -528) rotate(${sn(t, 1.3) * 4})`}>
        <path d="M0 0V-62" strokeWidth={6} />
        <path d={`M0 -62Q26 ${-72 + sn(t, 0.8) * 5} 56 -48Q28 ${-34 + sn(t, 0.8) * 4} 0 -30Z`} fill="url(#mRed)" />
      </g>
      {/* string and what hangs on it */}
      <g transform={`rotate(${bend} -70 -392)`}>
        <g transform={`translate(${jx} ${jy}) rotate(${swing}) `}>
          <path d={`M0 12V${len}`} strokeWidth={5} />
          {em && <Wire t={t} d={`M-7 14V${len}M9 14V${len}`} w={6} on={on} />}
        </g>
      </g>
      {em && <Wire t={t} d={`M${jx} ${jy - 26}Q${mix(jx, -70, 0.5)} ${mix(jy, -392, 0.5) - 14} -76 -414L-96 -90M${jx} ${jy - 14}Q${mix(jx, -70, 0.5)} ${mix(jy, -392, 0.5) - 2} -60 -402L-44 -90`} w={6} on={on} />}
      <rect x={-176} y={-66} width={352} height={42} rx={14} fill="url(#mBlue)" />
      <rect x={-160} y={-58} width={320} height={7} rx={3.500} fill="#fff" stroke="none" opacity=".6" />
      {[-118, 118].map((q) => (
        <g key={q} transform={`translate(${q} -24) rotate(${roll})`}>
          <circle r={25} fill="#fff" />
          <circle r={11} fill="url(#mRed)" strokeWidth={4} />
          <path d="M0 -19V-13M0 19V13M-19 0H-13M19 0H13" strokeWidth={4} />
        </g>
      ))}
      <g>
        <rect x={-128} y={-154} width={JL} height={92} rx={18} fill="url(#mWhite)" />
        <g transform="translate(-64 -112)" stroke="none">
          <Face t={t} r={92} mood={mood} lx={lx} ly={ly} skin="#f3f6fd" ink={INKY} seed={9} gap={0.34} />
        </g>
      </g>
    </g>
  );
};

/* ---- a small round charge ---- */
export const Bead: React.FC<{t: number; x: number; y: number; r?: number; go?: number; feel?: 'wait' | 'go' | 'stop' | 'joy'; seed?: number}> = ({t, x, y, r = 40, go = 0, feel = 'wait', seed = 0}) => {
  const ph = (t * 2.3 + rnd(seed * 3.3)) * Math.PI * 2,
    bob = go ? Math.abs(Math.sin(ph)) * 7 : Math.abs(sn(t, 1.8, rnd(seed))) * 2,
    shut = feel === 'joy' || blink(t, rnd(seed) * 2.5) > 0.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 30})`} stroke={INKY} strokeWidth={3} strokeLinejoin="round">
      <ellipse cy={1} rx={26} ry={5} fill="#a34a2a" opacity=".28" stroke="none" />
      {[-1, 1].map((d) => {
        const q = ph + (d > 0 ? Math.PI : 0),
          fx = d * 9 + Math.sin(q) * 13 * go,
          fy = -Math.max(0, Math.cos(q)) * 9 * go;
        return <path key={d} d={`M${fx - 8} ${fy}Q${fx - 8} ${fy - 10} ${fx + 3} ${fy - 10}Q${fx + 15} ${fy - 8} ${fx + 15} ${fy}Z`} fill={rnd(seed * 7) > 0.5 ? '#ffd23a' : '#ff6f61'} />;
      })}
      <g transform={`translate(0 ${-34 - bob}) rotate(${go * 7})`}>
        <circle r={29} fill="url(#mBead)" />
        <ellipse cx={-11} cy={-17} rx={8} ry={4.500} fill="#fff" opacity=".85" stroke="none" transform="rotate(-24 -11 -17)" />
        {[-9, 9].map((d) =>
          shut ? (
            <path key={d} d={`M${d - 5} 0q5 ${feel === 'joy' ? -8 : 5} 10 0`} fill="none" strokeLinecap="round" />
          ) : (
            <g key={d}>
              <ellipse cx={d} cy={-2} rx={feel === 'stop' ? 8.5 : 7} ry={feel === 'stop' ? 10 : 8} fill="#fff" strokeWidth={2} />
              <circle cx={d + (feel === 'stop' ? 0 : 2.4)} cy={-1} r={feel === 'stop' ? 3 : 4} fill={INKY} stroke="none" />
            </g>
          ),
        )}
        {feel === 'stop' ? <ellipse cy={14} rx={4} ry={5} fill={INKY} stroke="none" /> : feel === 'wait' ? <path d="M-5 13H5" strokeLinecap="round" /> : <path d="M-8 9Q0 21 8 9Z" fill="#8c2f4a" />}
      </g>
    </g>
  );
};
/** the crowd in the wire, three rows deep; x = how far every one of them has moved */
export const Crowd: React.FC<{t: number; x: number; go: number; feel: 'wait' | 'go' | 'stop' | 'joy'}> = ({t, x, go, feel}) => (
  <g>
    {[0, 1, 2].map((w) => {
      const gap = [150, 176, 236][w],
        y = [900, 962, 1046][w],
        off = x * [0.8, 0.9, 1][w] + [30, 100, 0][w],
        i0 = Math.floor((-200 - off) / gap);
      return [...Array(Math.ceil(2400 / gap) + 1)].map((_, k) => {
        const i = i0 + k;
        return <Bead key={w + '_' + i} t={t} x={i * gap + off} y={y} r={[40, 50, 66][w]} go={go} feel={feel} seed={i * 1.7 + w * 31} />;
      });
    })}
  </g>
);

/* ---- one tiny magnet inside the iron ---- */
export const Tiny: React.FC<{t: number; x: number; y: number; s: number; a: number; face?: 'calm' | 'joy' | 'shock' | 'late'; o?: number}> = ({t, x, y, s, a, face, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <g transform={`rotate(${a})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
      <path d="M-62 -17H8V-36L64 0L8 36V17H-62Q-70 17 -70 9V-9Q-70 -17 -62 -17Z" fill={face === 'late' ? 'url(#mYel)' : 'url(#mLilac)'} />
      <path d="M8 -36L64 0L8 36Z" fill={face === 'late' ? '#ff8b3d' : '#f2604f'} />
      <path d="M-58 -9H2" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity=".8" />
    </g>
    {face && (
      <g stroke={INKY} strokeWidth={3}>
        {[-11, 11].map((d) =>
          face === 'joy' ? (
            <path key={d} d={`M${d - 7} 0q7 -10 14 0`} fill="none" strokeWidth={5} strokeLinecap="round" />
          ) : (
            <g key={d}>
              <circle cx={d} cy={-1} r={face === 'calm' ? 9 : 12} fill="#fff" />
              <circle cx={d + sn(t, 2.3) * 2} cy={0} r={4.500} fill={INKY} stroke="none" />
            </g>
          ),
        )}
      </g>
    )}
  </g>
);

/* ---- the wire he already had, hanging on the wall: a ring of orange wire with eyes. 0,0 = its middle ---- */
export const WireGuy: React.FC<{t: number; x: number; y: number; s?: number; a?: number; look?: number; awake: number; wow?: number}> = ({t, x, y, s = 1, a = 0, look: lx = 0, awake, wow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <Wire t={t} d={`M-20 58Q-34 96 -26 ${124 + sn(t, 1.4) * 4}M18 60Q30 92 24 ${128 + sn(t, 1.4, 0.3) * 4}`} w={11} />
    <path d={`M-26 ${124 + sn(t, 1.4) * 4}v14M24 ${128 + sn(t, 1.4, 0.3) * 4}v14`} stroke={INKY} strokeWidth={11} strokeLinecap="round" />
    <path d={`M-26 ${126 + sn(t, 1.4) * 4}v12M24 ${130 + sn(t, 1.4, 0.3) * 4}v12`} stroke="#ffc58a" strokeWidth={6} strokeLinecap="round" />
    <Wire t={t} d="M0 -66A66 66 0 1 1 -0.1 -66M4 -52A52 52 0 1 1 3.900 -52M-3 -59A59 59 0 1 1 -3.100 -59" w={11} />
    <g stroke={INKY} strokeWidth={8}>
      <path d="M-14 -72L-9 -44M12 -72L8 -44" stroke="#4aa6f2" strokeWidth={10} strokeLinecap="round" />
    </g>
    {awake > 0 &&
      [-21, 21].map((d) => (
        <g key={d} transform={`translate(${d} -6) scale(1 ${blink(t, 0.4) > 0.6 ? 0.12 : awake})`} stroke={INKY} strokeWidth={4.500}>
          <ellipse rx={19 + wow * 3} ry={23 + wow * 4} fill="#fff" />
          <circle cx={lx * 8} cy={2} r={9 - wow * 2} fill={INKY} stroke="none" />
          <circle cx={lx * 8 + 3} cy={-2} r={3} fill="#fff" stroke="none" />
        </g>
      ))}
    {awake > 0.5 && (wow > 0.3 ? <ellipse cy={32} rx={6} ry={8} fill={INKY} /> : <path d="M-9 29q9 9 18 0" stroke={INKY} strokeWidth={5} fill="none" strokeLinecap="round" />)}
  </g>
);

/* ---- small life for the painted places; everything here is pinned to the painting ---- */
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; c?: string}> = ({t, x, y, s = 1, c = '#4b5fa8'}) => {
  const f = Math.sin(t * 11 + x * 0.01) * 15;
  return <path d={`M${x - 24 * s} ${y - f * s}Q${x - 9 * s} ${y - 11 * s} ${x} ${y}Q${x + 9 * s} ${y - 11 * s} ${x + 24 * s} ${y - f * s}`} stroke={c} strokeWidth={5 * s} fill="none" strokeLinecap="round" />;
};
/** the view from a window: clouds and a bird behind the glass */
export const Window: React.FC<{t: number; id: string; rects: [number, number, number, number][]}> = ({t, id, rects}) => (
  <g>
    <clipPath id={id}>
      {rects.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} />
      ))}
    </clipPath>
    <g clipPath={`url(#${id})`}>
      <Clouds t={t} y={rects[0][1] + 110} n={5} v={34} c="#ffffff" o={0.75} s={0.5} />
      <Bird t={t} x={rects[0][0] - 60 + ((t * 95) % 900)} y={rects[0][1] + 70 + sn(t, 2.4) * 22} s={0.7} />
    </g>
  </g>
);
/** slow slanting sunshine */
export const Sun: React.FC<{t: number; x: number; y?: number; w?: number; o?: number; lean?: number}> = ({t, x, y = -40, w = 150, o = 0.3, lean = -420}) => (
  <g style={{mixBlendMode: 'soft-light'}}>
    {[0, 1, 2].map((i) => {
      const X = x + i * w * 1.6 + sn(t, 8, i * 0.3) * 26;
      return <polygon key={i} points={`${X},${y} ${X + w},${y} ${X + w * 1.7 + lean},1140 ${X + lean},1140`} fill="#fff" opacity={o + 0.12 * sn(t, 4.1, i * 0.37)} />;
    })}
  </g>
);
/** pressed blocks of scrap travelling on the yard's belts */
export const Belt: React.FC<{t: number}> = ({t}) => (
  <g>
    <clipPath id="belt">
      <rect x={282} y={640} width={248} height={160} />
      <rect x={1555} y={640} width={104} height={148} />
    </clipPath>
    <g clipPath="url(#belt)" stroke={INKY} strokeWidth={3}>
      {[0, 1, 2].map((i) => {
        const x = 240 + ((t * 46 + i * 118) % 354);
        return (
          <g key={i} transform={`translate(${x} ${794 - Math.abs(sn(t, 0.5, i * 0.3)) * 2})`}>
            <rect x={-24} y={-46} width={48} height={46} rx={5} fill={['#ffd23a', '#5cb8f5', '#b196f5'][i]} />
            <path d="M-14 -34l14 12l12 -14M-10 -10l16 -8" fill="none" strokeWidth={2.500} opacity=".6" />
          </g>
        );
      })}
      {[0, 1].map((i) => (
        <rect key={i} x={1530 + ((t * 40 + i * 90) % 180)} y={740} width={44} height={42} rx={5} fill={['#ff8d7c', '#fff'][i]} />
      ))}
    </g>
    <circle cx={1710} cy={625} r={13} fill="#ff5a4a" opacity={0.35 + 0.6 * Math.abs(sn(t, 1.2))} />
  </g>
);
/** a thought: a white cloud with a trail of bubbles to the thinker. The trail ends at tx,ty relative to the cloud */
export const Thought: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; tx: number; ty: number; children: any}> = ({t, a, b = 1e9, x, y, s = 1, tx, ty, children}) => {
  const p = popIn(t, a, 0.45) * (1 - pr(t, b - 0.22, b));
  if (p <= 0) return null;
  return (
    <g>
      {[0.35, 0.6, 0.82].map((q, i) => (
        <circle key={q} cx={x + tx * (1 - q * 0.55)} cy={y + ty * (1 - q * 0.55) + sn(t, 1.7, i * 0.2) * 5} r={(12 + i * 10) * p} fill="#fff" stroke={INKY} strokeWidth={5} />
      ))}
      <g transform={`translate(${x} ${y + sn(t, 3.2) * 5}) scale(${s * p})`}>
        <path d="M-270 60A100 100 0 0 1 -240 -110A125 125 0 0 1 -60 -185A150 150 0 0 1 170 -160A120 120 0 0 1 285 -20A110 110 0 0 1 220 150A150 150 0 0 1 20 195A150 150 0 0 1 -180 170A105 105 0 0 1 -270 60Z" fill="#fff" stroke={INKY} strokeWidth={6} />
        {children}
      </g>
    </g>
  );
};
/** short lines that fly out from a hit */
export const Bang: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; n?: number}> = ({t, a, x, y, r = 120, c = '#ffd23a', n = 12}) => {
  const p = (t - a) / 0.38;
  if (p < 0 || p > 1) return null;
  const q = 1 - (1 - p) ** 3;
  return (
    <g strokeLinecap="round">
      {[INKY, c].map((k, j) => (
        <g key={k} stroke={k} strokeWidth={(j ? 9 : 17) * (1 - p)}>
          {[...Array(n)].map((_, i) => {
            const g = (i / n) * Math.PI * 2 + 0.2,
              l = i % 2 ? 1 : 0.72;
            return <path key={i} d={`M${x + Math.cos(g) * r * q * 0.75} ${y + Math.sin(g) * r * q * 0.75}L${x + Math.cos(g) * r * (0.35 + q) * l} ${y + Math.sin(g) * r * (0.35 + q) * l}`} />;
          })}
        </g>
      ))}
    </g>
  );
};

/* ---- a straight wire in the air with its field. turn 0 = seen from the side, 1 = its end points at us ---- */
export const LineField: React.FC<{t: number; cx: number; cy: number; turn: number; on: number; open: (i: number) => number; n?: number; R?: number; w?: number}> = ({t, cx, cy, turn, on, open, n = 5, R = 190, w = 34}) => {
  const f = mix(10, 80, turn) * (Math.PI / 180),
    L = 1150,
    ux = Math.cos(f),
    uy = 0.34 * Math.sin(f),
    al = (Math.atan2(uy, ux) * 180) / Math.PI,
    l = Math.hypot(ux, uy),
    pt = (s: number): P => [cx + s * L * ux, cy - s * L * uy],
    a = pt(1),
    b = turn > 0.05 ? pt(-0.0) : pt(-1),
    fr = mix(-1, 0, cl(turn * 20)),
    e: P = turn > 0.05 ? pt(fr) : b;
  const rings = [...Array(n)].flatMap((_, i) => {
    const s = turn > 0.05 ? mix((i - (n - 1) / 2) * 0.34, i === 0 ? 0 : i * 0.16, cl(turn * 1.3)) : (i - (n - 1) / 2) * 0.34;
    return [0, 1, 2].map((j) => ({s, i, j, r: R * (0.72 + j * 0.62), k: open(i) * cl(1 - (turn > 0.3 ? i * 0.45 * turn : 0))}));
  });
  const half = (q: (typeof rings)[0], front: boolean) => {
    const r = q.r * Math.min(1, q.k),
      rx = r * Math.sin(f),
      c = pt(q.s);
    if (r < 4) return null;
    const d = front ? `M0 ${r}A${rx} ${r} 0 0 0 0 ${-r}` : `M0 ${-r}A${rx} ${r} 0 0 0 0 ${r}`;
    return (
      <g key={`${q.i}_${q.j}_${front}`} transform={`translate(${c[0]} ${c[1]}) rotate(${-al})`} fill="none" strokeLinecap="round" opacity={(1 - q.j * 0.2) * cl(q.k * 1.4)}>
        <path d={d} stroke="#fff" strokeWidth={14} opacity=".9" />
        <path d={d} stroke={FIELD} strokeWidth={8} strokeDasharray="30 18" strokeDashoffset={-t * 110} />
      </g>
    );
  };
  return (
    <g>
      {rings.map((q) => half(q, false))}
      <g fill="none" strokeLinecap="butt">
        <path d={`M${a}L${e}`} stroke={INKY} strokeWidth={w * 2 + 10} />
        <path d={`M${a}L${e}`} stroke="#ff8b3d" strokeWidth={w * 2} />
        <path d={`M${a}L${e}`} stroke="#ffd6ac" strokeWidth={w * 0.4} transform={`translate(0 ${-w * 0.5})`} />
        {on > 0 && <path d={`M${a}L${e}`} stroke="#fff7c2" strokeWidth={w * 0.62} strokeLinecap="round" strokeDasharray={`0.1 ${74 * Math.max(0.25, l)}`} strokeDashoffset={-t * 190 * l} opacity={on} />}
      </g>
      {turn > 0.05 && (
        <g transform={`translate(${e[0]} ${e[1]})`} stroke={INKY} strokeWidth={5}>
          <ellipse rx={w + 2} ry={w + 2} fill="#ff8b3d" />
          <circle r={w * 0.62} fill="url(#mBrass)" />
          {on > 0 && <circle r={w * 0.3 + 3 * sn(t, 0.4)} fill="#fff7c2" stroke="none" opacity={on} />}
        </g>
      )}
      {rings.map((q) => half(q, true))}
    </g>
  );
};
/** a tiny compass seen from the front */
export const MiniCompass: React.FC<{t: number; x: number; y: number; s: number; needle: number}> = ({x, y, s, needle}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={5}>
      <circle r={44} fill="url(#mBrass)" />
      <circle r={34} fill="#fffdf4" strokeWidth={4} />
      <g transform={`rotate(${needle})`} strokeWidth={3} strokeLinejoin="round">
        <path d="M29 0L0 8V-8Z" fill="#f0493c" />
        <path d="M-29 0L0 8V-8Z" fill="#dfe7f0" />
      </g>
      <circle r={4} fill={INKY} stroke="none" />
    </g>
  );

/* ---- things on the desk ---- */
export const Stuff: React.FC<{id: 'spoon' | 'scissors' | 'lamp' | 'pencils' | 'duck' | 'books' | 'cup' | 'rocket'; x: number; y: number; s?: number; a?: number}> = ({id, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    {id === 'spoon' && (
      <g>
        <rect x={-9} y={-150} width={18} height={150} rx={9} fill="url(#mSteel)" />
        <ellipse cy={-176} rx={28} ry={38} fill="url(#mSteel)" />
        <ellipse cx={3} cy={-172} rx={17} ry={26} fill="#b9c6d8" stroke="none" />
      </g>
    )}
    {id === 'scissors' && (
      <g>
        <path d="M-6 -84L22 -190L6 -80Z" fill="url(#mSteel)" />
        <path d="M6 -84L-22 -190L-6 -80Z" fill="url(#mSteel)" />
        <circle cy={-90} r={6} fill="#fff" strokeWidth={4} />
        <ellipse cx={-22} cy={-34} rx={18} ry={30} fill="none" strokeWidth={21} transform="rotate(18 -22 -34)" />
        <ellipse cx={-22} cy={-34} rx={18} ry={30} fill="none" stroke="#ff6f61" strokeWidth={11} transform="rotate(18 -22 -34)" />
        <ellipse cx={22} cy={-34} rx={18} ry={30} fill="none" strokeWidth={21} transform="rotate(-18 22 -34)" />
        <ellipse cx={22} cy={-34} rx={18} ry={30} fill="none" stroke="#ff6f61" strokeWidth={11} transform="rotate(-18 22 -34)" />
      </g>
    )}
    {id === 'lamp' && (
      <g>
        <ellipse cy={-8} rx={56} ry={14} fill="url(#mSteel)" />
        <path d="M0 -14L-34 -120L30 -206" strokeWidth={19} fill="none" />
        <path d="M0 -14L-34 -120L30 -206" stroke="#dfe7f0" strokeWidth={9} fill="none" />
        <circle cx={-34} cy={-120} r={10} fill="url(#mYel)" />
        <g transform="translate(34 -208) rotate(28)">
          <ellipse cy={40} rx={44} ry={11} fill="#fff6c8" />
          <path d="M-22 -22Q0 -38 22 -22L48 40Q0 54 -48 40Z" fill="url(#mYel)" />
        </g>
      </g>
    )}
    {id === 'pencils' && (
      <g>
        {[-20, 0, 21].map((q, i) => (
          <g key={q} transform={`translate(${q} -70) rotate(${q * 0.7})`}>
            <rect x={-8} y={-64} width={16} height={90} fill={['#ff6f61', '#ffd23a', '#5cb8f5'][i]} strokeWidth={4} />
            <path d="M-8 -64L0 -86L8 -64Z" fill="#ffe3c0" strokeWidth={4} />
          </g>
        ))}
        <path d="M-38 -84H38L32 0H-32Z" fill="url(#mLilac)" />
        <path d="M-26 -72L-23 -12" stroke="#fff" strokeWidth={6} opacity=".7" />
      </g>
    )}
    {id === 'duck' && (
      <g>
        <path d="M-52 -34Q-60 0 -20 0H22Q58 0 56 -34Q30 -26 18 -44H-16Q-34 -26 -52 -34Z" fill="url(#mYel)" />
        <circle cx={-18} cy={-62} r={32} fill="url(#mYel)" />
        <path d="M-46 -62Q-68 -58 -66 -50Q-54 -44 -42 -50Z" fill="#ff8b3d" />
        <circle cx={-28} cy={-70} r={5} fill={INKY} stroke="none" />
      </g>
    )}
    {id === 'books' && (
      <g>
        <rect x={-90} y={-34} width={180} height={34} rx={6} fill="url(#mRed)" />
        <rect x={-76} y={-66} width={160} height={32} rx={6} fill="url(#mBlue)" />
        <rect x={-84} y={-94} width={150} height={28} rx={6} fill="url(#mLilac)" />
        <path d="M-60 -34V0M-50 -66V-34M-60 -94V-66" stroke="#fff" strokeWidth={6} />
      </g>
    )}
    {id === 'cup' && (
      <g>
        <path d="M34 -66Q70 -66 64 -40Q58 -20 30 -22" fill="none" strokeWidth={17} />
        <path d="M34 -66Q70 -66 64 -40Q58 -20 30 -22" fill="none" stroke="#fff" strokeWidth={8} />
        <path d="M-38 -80H38L32 -8Q30 0 20 0H-20Q-30 0 -32 -8Z" fill="url(#mWhite)" />
        <path d="M-36 -52H36" stroke="#5cb8f5" strokeWidth={12} strokeLinecap="butt" />
      </g>
    )}
    {id === 'rocket' && (
      <g>
        <path d="M-26 -20L-50 6V-34L-26 -70ZM26 -20L50 6V-34L26 -70Z" fill="url(#mRed)" />
        <path d="M-28 -10Q-40 -120 0 -176Q40 -120 28 -10Z" fill="url(#mWhite)" />
        <path d="M-24 -130Q-14 -160 0 -176Q14 -160 24 -130Z" fill="url(#mRed)" />
        <circle cy={-92} r={15} fill="url(#mBlue)" />
      </g>
    )}
  </g>
);
/** a striped cushion to land on. squash 0..1 */
export const Cushion: React.FC<{x: number; y: number; w: number; h: number; squash?: number; wheels?: boolean; roll?: number}> = ({x, y, w, h, squash = 0, wheels, roll = 0}) => {
  const H = h * (1 - 0.35 * squash),
    W = w * (1 + 0.06 * squash),
    up = wheels ? 34 : 0,
    id = `cu${Math.round(w)}_${wheels ? 1 : 0}`;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
      <Shade x={0} y={2} w={w * 0.56} />
      {wheels && (
        <g>
          <rect x={-w / 2} y={-up - 6} width={w} height={18} rx={8} fill="url(#mSteel)" />
          {[-0.36, 0.36].map((q) => (
            <g key={q} transform={`translate(${q * w} -18) rotate(${roll})`}>
              <circle r={18} fill="#fff" />
              <path d="M0 -10V10M-10 0H10" strokeWidth={4} />
            </g>
          ))}
        </g>
      )}
      <clipPath id={id}>
        <path d={`M${-W / 2} ${-up - H * 0.5}Q${-W / 2} ${-up - H} ${-W / 2 + H * 0.5} ${-up - H * (1 - 0.12 * squash)}H${W / 2 - H * 0.5}Q${W / 2} ${-up - H} ${W / 2} ${-up - H * 0.5}Q${W / 2} ${-up} ${W / 2 - H * 0.5} ${-up}H${-W / 2 + H * 0.5}Q${-W / 2} ${-up} ${-W / 2} ${-up - H * 0.5}Z`} />
      </clipPath>
      <g clipPath={`url(#${id})`} stroke="none">
        <rect x={-W / 2} y={-up - H * 1.1} width={W} height={H * 1.2} fill="#fff" />
        {[...Array(9)].map((_, i) => (
          <rect key={i} x={-W / 2 + (i * W) / 4.5} y={-up - H * 1.1} width={W / 9} height={H * 1.2} fill="#ff8d7c" />
        ))}
        <rect x={-W / 2} y={-up - H * 0.3} width={W} height={H * 0.4} fill={SH} opacity=".16" />
      </g>
      <path d={`M${-W / 2} ${-up - H * 0.5}Q${-W / 2} ${-up - H} ${-W / 2 + H * 0.5} ${-up - H * (1 - 0.12 * squash)}H${W / 2 - H * 0.5}Q${W / 2} ${-up - H} ${W / 2} ${-up - H * 0.5}Q${W / 2} ${-up} ${W / 2 - H * 0.5} ${-up}H${-W / 2 + H * 0.5}Q${-W / 2} ${-up} ${-W / 2} ${-up - H * 0.5}Z`} fill="none" />
    </g>
  );
};
/** a red-and-white board on two legs: people wait behind it */
export const Barrier: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 330}) => (
  <g transform={`translate(${x} ${y})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <Shade x={0} y={2} w={w * 0.55} />
    {[-0.36, 0.36].map((q) => (
      <path key={q} d={`M${q * w} -92L${q * w - 26} 0M${q * w} -92L${q * w + 26} 0`} strokeWidth={13} strokeLinecap="round" />
    ))}
    <clipPath id="barr">
      <rect x={-w / 2} y={-112} width={w} height={50} rx={10} />
    </clipPath>
    <rect x={-w / 2} y={-112} width={w} height={50} rx={10} fill="#fff" />
    <g clipPath="url(#barr)" stroke="none">
      {[...Array(8)].map((_, i) => (
        <path key={i} d={`M${-w / 2 + i * 56 - 20} -60l26 -54h28l-26 54z`} fill={YEL} />
      ))}
    </g>
    <rect x={-w / 2} y={-112} width={w} height={50} rx={10} fill="none" />
  </g>
);
