// The cast and props of "How Did She Know Your Number?". People and places are painted (pictures.json); every prop that has to act is drawn here.
import React from 'react';
import {Face, GOLD, Glow, Spark, Txt, back, cl, eo, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type Person} from '@kit';

export const NAVY = '#1b2350'; // outline and lettering, as dark as the painted outlines
export const RUBY = '#c8283f';
export const ROSE = '#f27aa0';
export const IVORY = '#fff8e8';
export const ROYAL = '#2a4fd0';

const bh = {skin: '#cd885b', brow: '#d7d6dc', mouth: false, size: 1.15};
const mi = {skin: '#d38e5e', brow: '#2a1d1d', lips: '#8a2f3a', size: 1.12};
const PEOPLE = {
  bhaskar_grand: {face: [700, 240, 40], ...bh},
  bhaskar_mind: {face: [494, 252, 31], ...bh, tilt: 10},
  bhaskar_nervous: {face: [270, 250, 38], ...bh},
  bhaskar_bow: {face: [270, 266, 27], ...bh, tilt: -14, size: 1.25},
  mira_sit: {face: [466, 206, 31], ...mi, tilt: 6},
  mira_stand: {face: [300, 194, 40], ...mi},
  mira_reveal: {face: [502, 188, 35], ...mi},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'bhaskar_grand');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** a person with a shadow under the feet and a little breath */
export const Actor: React.FC<{t: number; id: Who; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; shut?: number; o?: number; sh?: number}> = ({t, id, x, y, gh, mood, lx, ly, a = 0, flip, shut, o = 1, sh = 1}) => (
  <g opacity={o}>
    {sh > 0 && <ellipse cx={x} cy={y - gh * 0.005} rx={gh * (id === 'bhaskar_bow' ? 0.32 : id === 'mira_sit' ? 0.2 : 0.22)} ry={gh * 0.03} fill="#5a3318" opacity={0.28 * sh} />}
    <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} a={a + sn(t, 3.1, x * 0.001) * 0.6} flip={flip} shut={shut} seed={rnd(x) * 3} />
  </g>
);

/** gradients for every prop: put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pBox" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#4f79ff" />
      <stop offset=".45" stopColor="#2a4fd0" />
      <stop offset="1" stopColor="#152a86" />
    </linearGradient>
    <linearGradient id="pBoxTop" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2b0" />
      <stop offset=".5" stopColor="#ffcc3a" />
      <stop offset="1" stopColor="#c98a10" />
    </linearGradient>
    <linearGradient id="pGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0a8" />
      <stop offset=".45" stopColor="#f1b829" />
      <stop offset="1" stopColor="#a8700e" />
    </linearGradient>
    <linearGradient id="pGoldH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#a8700e" />
      <stop offset=".35" stopColor="#ffe48a" />
      <stop offset=".6" stopColor="#f1b829" />
      <stop offset="1" stopColor="#a8700e" />
    </linearGradient>
    <linearGradient id="pIvory" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#f4e6c8" />
    </linearGradient>
    <linearGradient id="pPastry" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd98a" />
      <stop offset=".6" stopColor="#e9a13c" />
      <stop offset="1" stopColor="#b86d1c" />
    </linearGradient>
    <linearGradient id="pSkin" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e7a774" />
      <stop offset="1" stopColor="#b97448" />
    </linearGradient>
    {MARBLES.map(([a, b, c], i) => (
      <radialGradient key={i} id={'pM' + i} cx=".35" cy=".3" r=".8">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset=".25" stopColor={a} />
        <stop offset=".7" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </radialGradient>
    ))}
    <filter id="fLift" colorInterpolationFilters="sRGB" x="0" y="0" width="1" height="1">
      <feComponentTransfer>
        <feFuncR type="gamma" amplitude="1" exponent="0.52" offset="0" />
        <feFuncG type="gamma" amplitude="1" exponent="0.52" offset="0" />
        <feFuncB type="gamma" amplitude="1" exponent="0.55" offset="0" />
      </feComponentTransfer>
      <feColorMatrix type="saturate" values="1.3" />
    </filter>
    <radialGradient id="pBeam" cx=".5" cy="0" r="1">
      <stop offset="0" stopColor="#fffbe6" stopOpacity=".85" />
      <stop offset=".7" stopColor="#fff2c0" stopOpacity=".35" />
      <stop offset="1" stopColor="#fff2c0" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="pPool">
      <stop offset="0" stopColor="#fffbe0" stopOpacity=".9" />
      <stop offset=".6" stopColor="#fff2c0" stopOpacity=".45" />
      <stop offset="1" stopColor="#fff2c0" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* ---- the box: royal blue with a gold lid; it stands on its bottom middle ---- */
export const BW = 170,
  BH = 130;
export const Box: React.FC<{t: number; x: number; y: number; s?: number; lift?: number; tilt?: number; sq?: number; mood?: Mood | null; lx?: number; glow?: number; o?: number; a?: number; win?: string; q?: boolean; shadow?: boolean}> = ({
  t, x, y, s = 1, lift = 0, tilt = 0, sq = 0, mood = null, lx = 0, glow = 0, o = 1, a = 0, win, q, shadow = true,
}) => {
  if (o <= 0 || s <= 0) return null;
  const w = BW,
    h = BH,
    ly = tilt ? Math.min(lift, 4) : lift;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.18)} ${s * (1 - sq * 0.22)})`} opacity={o} strokeLinejoin="round">
      {glow > 0 && <Glow x={0} y={-h * 0.6} r={w * 1.6} c="#ffe48a" o={glow} />}
      {shadow && <ellipse cy={2} rx={w * 0.62} ry={14} fill="#0a1240" opacity={0.3} />}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill="url(#pBox)" stroke={NAVY} strokeWidth={5} />
      <rect x={-w / 2 + 12} y={-h + 14} width={w - 24} height={h - 28} rx={6} fill="none" stroke={GOLD} strokeWidth={3} opacity={0.8} />
      {[-1, 1].map((d) => (
        <circle key={d} cx={d * (w / 2 - 14)} cy={-14} r={4} fill={GOLD} />
      ))}
      <rect x={-w / 2 + 8} y={-h + 10} width={14} height={h - 24} rx={6} fill="#fff" opacity={0.22} />
      {win && (
        <g>
          <rect x={-w * 0.32} y={-h * 0.8} width={w * 0.64} height={h * 0.5} rx={8} fill={IVORY} stroke={GOLD} strokeWidth={5} />
          <Txt x={0} y={-h * 0.41} s={52} c={NAVY}>
            {win}
          </Txt>
        </g>
      )}
      {mood && !win && (
        <g transform={`translate(0 ${-h * 0.5})`}>
          <Face t={t} r={h * 0.85} mood={mood} lx={lx} skin="#2a4fd0" ink="#ffffff" seed={x * 0.01} gap={0.27} />
        </g>
      )}
      {q && !mood && !win && (
        <Txt x={0} y={-h * 0.28} s={84} c={GOLD}>
          ?
        </Txt>
      )}
      <g transform={`translate(${-w / 2 - 8} ${-h - ly}) rotate(${tilt} 0 0)`}>
        <rect x={0} y={-30} width={w + 16} height={34} rx={8} fill="url(#pBoxTop)" stroke={NAVY} strokeWidth={5} />
        <rect x={10} y={-24} width={w - 4} height={7} rx={3.5} fill="#fff" opacity={0.6} />
        <path d={`M${w / 2 - 6} -30q14 -24 28 0`} fill="none" stroke={NAVY} strokeWidth={9} strokeLinecap="round" />
        <path d={`M${w / 2 - 6} -30q14 -24 28 0`} fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/* ---- glass marbles ---- */
const MARBLES: [string, string, string][] = [
  ['#ff9cb6', '#e8336b', '#8c1238'],
  ['#ffe48a', '#f1b829', '#a8700e'],
  ['#9fd8ff', '#2f8ce8', '#123f8c'],
  ['#c7f5d0', '#2fbf71', '#126a3a'],
  ['#ffc09a', '#ff6a2f', '#9c3010'],
];
export const Marble: React.FC<{x: number; y: number; r?: number; c?: number; o?: number; gleam?: number; spin?: number}> = ({x, y, r = 24, c = 0, o = 1, gleam = 0, spin = 0}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <ellipse cy={r * 0.95} rx={r * 0.9} ry={r * 0.22} fill="#0a1240" opacity=".3" />
      {gleam > 0 && <Glow x={0} y={0} r={r * 3.2} c="#fff2b0" o={gleam} />}
      <circle r={r} fill={`url(#pM${c % 5})`} stroke={NAVY} strokeWidth={r * 0.12} />
      <path d={`M${-r * 0.5} ${r * 0.1}Q0 ${-r * 0.6} ${r * 0.55} ${r * 0.2}`} transform={`rotate(${spin})`} stroke="#fff" strokeWidth={r * 0.14} fill="none" opacity=".55" strokeLinecap="round" />
      <ellipse cx={-r * 0.36} cy={-r * 0.4} rx={r * 0.24} ry={r * 0.15} fill="#fff" transform={`rotate(-35 ${-r * 0.36} ${-r * 0.4})`} />
      {gleam > 0 && <Spark x={r * 0.5} y={-r * 0.6} r={r * 0.7 * gleam} c="#fff" />}
    </g>
  );

/* ---- a thought bubble; (tx, ty) is where its trail of little puffs ends ---- */
export const Bubble: React.FC<{t: number; x: number; y: number; r?: number; p: number; tx?: number; ty?: number; children?: any; c?: string; seed?: number}> = ({t, x, y, r = 90, p, tx, ty, children, c = '#ffffff', seed = 0}) => {
  if (p <= 0) return null;
  const k = Math.max(0, p),
    bob = sn(t, 2.6, seed) * 5,
    puffs = [...Array(9)].map((_, i) => {
      const g = (i / 9) * Math.PI * 2 + seed;
      return [Math.cos(g) * r * 0.78, Math.sin(g) * r * 0.62, r * (0.42 + 0.08 * rnd(i + seed * 3))] as const;
    });
  return (
    <g>
      {tx !== undefined &&
        ty !== undefined &&
        [0.25, 0.55].map((q, i) => (
          <circle key={i} cx={mix(tx, x, q)} cy={mix(ty, y + r * 0.6, q) + bob * q} r={(8 + i * 9) * k} fill={c} stroke={NAVY} strokeWidth={4} />
        ))}
      <g transform={`translate(${x} ${y + bob}) scale(${k})`}>
        {puffs.map(([px, py, pr2], i) => (
          <circle key={'o' + i} cx={px} cy={py} r={pr2 + 5} fill={NAVY} />
        ))}
        {puffs.map(([px, py, pr2], i) => (
          <circle key={i} cx={px} cy={py} r={pr2} fill={c} />
        ))}
        <ellipse rx={r * 0.85} ry={r * 0.66} fill={c} />
        <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.3} ry={r * 0.12} fill="#fff" opacity=".9" />
        {children}
      </g>
    </g>
  );
};

/** a number written large, navy with a white edge, centred on x, y */
export const Big: React.FC<{x: number; y: number; s: number; c?: string; edge?: string; children: any; o?: number; a?: number; k?: number}> = ({x, y, s, c = NAVY, edge = '#ffffff', children, o = 1, a = 0, k = 1}) =>
  o <= 0 || k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} opacity={o}>
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={edge} strokeWidth={s * 0.14} strokeLinejoin="round" paintOrder="stroke">
        {children}
      </text>
    </g>
  );
/** gold lettering with a navy edge: a sum that lives on the velvet or the page */
export const Gold: React.FC<{x: number; y: number; s: number; children: any; o?: number; k?: number; anchor?: 'middle' | 'start' | 'end'}> = ({x, y, s, children, o = 1, k = 1, anchor = 'middle'}) =>
  o <= 0 || k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
      <text textAnchor={anchor} y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="url(#pGold)" stroke={NAVY} strokeWidth={s * 0.1} strokeLinejoin="round" paintOrder="stroke">
        {children}
      </text>
    </g>
  );
/** writing on paper that appears from left to right as p goes from 0 to 1 */
export const Ink: React.FC<{x: number; y: number; s: number; p: number; w: number; c?: string; children: any; id: string; anchor?: 'middle' | 'start' | 'end'}> = ({x, y, s, p, w, c = '#27305e', children, id, anchor = 'start'}) => {
  if (p <= 0) return null;
  const x0 = anchor === 'middle' ? x - w / 2 : x;
  return (
    <g>
      <clipPath id={id}>
        <rect x={x0 - 20} y={y - s * 1.2} width={(w + 40) * cl(p)} height={s * 1.8} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={700} fontSize={s} fill={c} transform={`skewX(-8)`} style={{transformOrigin: `${x}px ${y}px`}}>
          {children}
        </text>
      </g>
    </g>
  );
};

/* ---- the pencil: tip at 0,0, lying along angle a (degrees, 0 = pointing right from the tip back) ---- */
export const Pencil: React.FC<{x: number; y: number; a?: number; s?: number; o?: number}> = ({x, y, a = -60, s = 1, o = 1}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} strokeLinejoin="round">
      <ellipse cx={150} cy={34} rx={170} ry={10} fill="#3a2410" opacity=".18" />
      <path d="M0 0L52 -15V15Z" fill="#f6d9b0" stroke={NAVY} strokeWidth={4} />
      <path d="M0 0L16 -4.6V4.6Z" fill="#3a3a48" />
      <rect x={52} y={-15} width={230} height={30} fill="#6d7486" stroke={NAVY} strokeWidth={4} />
      <rect x={52} y={-11} width={230} height={8} fill="#a5adbf" />
      <rect x={282} y={-17} width={34} height={34} fill="url(#pGold)" stroke={NAVY} strokeWidth={4} />
      <rect x={316} y={-15} width={34} height={30} rx={10} fill={ROSE} stroke={NAVY} strokeWidth={4} />
    </g>
  );

/* ---- a white glove coming down from above; grip point at 0,0 ---- */
export const Glove: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
      <path d="M-50 -420H50V-150H-50Z" fill="url(#pBox)" />
      <rect x={-62} y={-180} width={124} height={40} rx={12} fill="url(#pGold)" />
      <path d="M-56 -140Q-70 -60 -60 -20Q-58 6 -40 6Q-26 4 -26 -18V-40Q-12 -30 0 -40V-10Q4 10 20 8Q34 4 32 -16V-50Q44 -36 52 -50Q66 -80 58 -140Z" fill="url(#pIvory)" />
      <path d="M-16 -110V-60M10 -110V-62" stroke="#c9bfa8" strokeWidth={4} fill="none" />
    </g>
  );

/* ---- a samosa with a bite out of it; it is sad ---- */
export const Samosa: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood}> = ({t, x, y, s = 1, mood = 'worry'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={4} rx={200} ry={40} fill="#3a2410" opacity=".18" />
    <ellipse cy={-6} rx={190} ry={44} fill="url(#pIvory)" stroke="#c9b48a" strokeWidth={4} />
    <ellipse cy={-10} rx={150} ry={30} fill="none" stroke={GOLD} strokeWidth={4} />
    <path d="M-120 -16L0 -190L120 -16Z M70 -88a26 26 0 1 0 22 30a22 22 0 1 0 8 -34Z" fillRule="evenodd" fill="url(#pPastry)" stroke="#7a3e0c" strokeWidth={6} />
    <path d="M72 -84q8 18 26 22" stroke="#e8d14a" strokeWidth={8} fill="none" />
    {[[-60, -40], [-20, -60], [-40, -100], [20, -30]].map(([a, b], i) => (
      <circle key={i} cx={a} cy={b} r={4} fill="#a5601c" />
    ))}
    <g transform="translate(-6 -70)">
      <Face t={t} r={80} mood={mood} skin="#efb253" ink="#5a2a08" seed={2} gap={0.3} />
    </g>
  </g>
);

/* ---- a golden four-leaf clover ---- */
export const Clover: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <path d="M0 0Q10 80 40 140" stroke="#a8700e" strokeWidth={14} fill="none" strokeLinecap="round" />
    {[0, 90, 180, 270].map((g) => (
      <path key={g} transform={`rotate(${g + 45})`} d="M0 0C-50 -20 -60 -90 -18 -100Q0 -100 0 -80Q0 -100 18 -100C60 -90 50 -20 0 0Z" fill="url(#pGold)" />
    ))}
    <circle r={10} fill="#fff4c0" />
  </g>
);

/* ---- a spotlight from (x1,y1) onto a pool at (x2,y2) ---- */
export const Beam: React.FC<{x1: number; y1: number; x2: number; y2: number; w?: number; o?: number}> = ({x1, y1, x2, y2, w = 220, o = 1}) =>
  o <= 0 ? null : (
    <g opacity={o} style={{mixBlendMode: 'screen'}}>
      <path d={`M${x1 - 18} ${y1}L${x2 - w} ${y2}A${w} ${w * 0.22} 0 0 0 ${x2 + w} ${y2}L${x1 + 18} ${y1}Z`} fill="#fff4c8" opacity=".38" />
      <path d={`M${x1 - 8} ${y1}L${x2 - w * 0.55} ${y2}L${x2 + w * 0.55} ${y2}L${x1 + 8} ${y1}Z`} fill="#fffbe6" opacity=".3" />
      <ellipse cx={x2} cy={y2} rx={w * 1.15} ry={w * 0.26} fill="url(#pPool)" />
    </g>
  );

/* ---- the poster in the lobby, on a gold easel; it stands on its feet at 0,0 ---- */
export const Poster: React.FC<{t: number; x: number; y: number; s?: number; n: number; flip?: number; duo?: boolean; twirl?: number; stamp?: number}> = ({t, x, y, s = 1, n, flip = 1, duo, twirl = 0, stamp = 1}) => {
  const tw = sn(t, 1.3) * 6 + Math.sin(t * 11) * 16 * twirl;
  // marquee bulbs round the board, chasing
  const bulbs: [number, number][] = [];
  for (let i = 0; i < 10; i++) bulbs.push([-240 + i * 53.3, -860], [240 - i * 53.3, -280]);
  for (let i = 1; i < 11; i++) bulbs.push([240, -860 + i * 52.7], [-240, -280 - i * 52.7]);
  const chase = Math.floor(t * 7);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={6} rx={300} ry={26} fill="#5a3318" opacity=".25" />
      <g stroke={NAVY} strokeWidth={6}>
        <path d="M-200 0L-120 -760M200 0L120 -760M0 -40L0 -760" stroke="#8d5a12" strokeWidth={22} strokeLinecap="round" />
        <path d="M-200 0L-120 -760M200 0L120 -760" stroke="url(#pGoldH)" strokeWidth={14} strokeLinecap="round" />
        <rect x={-250} y={-290} width={500} height={30} rx={8} fill="url(#pGold)" />
        <rect x={-240} y={-860} width={480} height={580} rx={18} fill="url(#pIvory)" />
        <rect x={-222} y={-842} width={444} height={544} rx={10} fill="none" stroke={ROYAL} strokeWidth={12} />
        <rect x={-206} y={-826} width={412} height={512} rx={6} fill="none" stroke={GOLD} strokeWidth={4} />
      </g>
      {bulbs.map(([bx, by], i) => {
        const on = (i + chase) % 3 === 0;
        return (
          <g key={i}>
            {on && <circle cx={bx} cy={by} r={22} fill="#fff4c0" opacity={0.55} />}
            <circle cx={bx} cy={by} r={10} fill={on ? '#fffbe6' : '#e8b84a'} stroke="#8d5a12" strokeWidth={3} />
          </g>
        );
      })}
      <Txt x={0} y={-770} s={36} c={RUBY}>
        THE GREAT
      </Txt>
      <Txt x={0} y={-712} s={66} c={ROYAL}>
        BHASKAR
      </Txt>
      {duo && (
        <Txt x={0} y={-664} s={40} c={RUBY}>
          {'& MIRA'}
        </Txt>
      )}
      {/* the famous moustache */}
      <g transform={`translate(0 ${duo ? -585 : -605}) rotate(${tw * 0.3}) scale(${1 + twirl * 0.12})`}>
        <path d={`M0 -14C-40 -40 -90 -40 -120 -6C-140 18 -168 8 -172 ${-16 + tw}C-160 24 -110 40 -70 26C-40 16 -16 6 0 6C16 6 40 16 70 26C110 40 160 24 172 ${-16 - tw}C168 8 140 18 120 -6C90 -40 40 -40 0 -14Z`} fill="#e8e8ee" stroke={NAVY} strokeWidth={6} />
        <path d="M-30 -18C-60 -30 -96 -26 -116 -4M30 -18C60 -30 96 -26 116 -4" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      {/* the counter: flip cards */}
      <g transform="translate(0 -478)">
        {String(n)
          .padStart(3, '0')
          .split('')
          .map((d, i) => {
            const last = i === 2,
              f = last ? flip : 1;
            return (
              <g key={i} transform={`translate(${(i - 1) * 84} 0)`}>
                <rect x={-36} y={-56} width={72} height={104} rx={10} fill={NAVY} />
                <g transform={`scale(1 ${Math.abs(mix(-1, 1, f))})`}>
                  <rect x={-32} y={-52} width={64} height={96} rx={8} fill="#2b3a7a" />
                  <Txt x={0} y={24} s={72} c={GOLD}>
                    {d}
                  </Txt>
                </g>
                <rect x={-36} y={-6} width={72} height={4} fill={NAVY} />
              </g>
            );
          })}
        <Txt x={0} y={104} s={38} c={NAVY}>
          PARTIES
        </Txt>
      </g>
      <g transform={`translate(0 -318) rotate(${-4 + (1 - stamp) * 30}) scale(${mix(3, 1, stamp)})`} opacity={cl(stamp * 3)}>
        <rect x={-150} y={-26} width={300} height={52} rx={8} fill="none" stroke={RUBY} strokeWidth={6} />
        <Txt x={0} y={11} s={30} c={RUBY}>
          {duo ? 'NOW TWO!' : 'NEVER CAUGHT'}
        </Txt>
      </g>
    </g>
  );
};

/* ---- a gold chiavari chair seen from behind; turn = -1..1 swivels it ---- */
export const ChairBack: React.FC<{x: number; y: number; s?: number; turn?: number}> = ({x, y, s = 1, turn = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.12, Math.abs(Math.cos(turn * Math.PI * 0.5)))} ${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <path d="M-90 0V-330M90 0V-330M-90 -330Q0 -360 90 -330" fill="none" stroke="#8d5a12" strokeWidth={26} strokeLinecap="round" />
    <path d="M-90 0V-330M90 0V-330M-90 -330Q0 -360 90 -330" fill="none" stroke="url(#pGoldH)" strokeWidth={16} strokeLinecap="round" />
    {[-45, 0, 45].map((q) => (
      <path key={q} d={`M${q} -330V-90`} stroke="#c99118" strokeWidth={12} />
    ))}
    <path d="M-96 -96H96M-96 -210H96" stroke="#c99118" strokeWidth={14} />
    <rect x={-110} y={-96} width={220} height={40} rx={16} fill="url(#pIvory)" />
  </g>
);

/* ---- small things that sit on chairs and say who sat there ---- */
export const PartyHat: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
    <path d="M-34 0L0 -90L34 0Z" fill={ROSE} />
    <path d="M-22 -30L22 -40M-12 -60L14 -66" stroke={GOLD} strokeWidth={7} />
    <circle cy={-94} r={12} fill={GOLD} />
    <ellipse rx={36} ry={8} fill="#e8336b" />
  </g>
);
export const Stick: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(8)`} stroke={NAVY} strokeWidth={4}>
    <path d="M0 0V-150Q0 -176 26 -176Q46 -176 46 -156" fill="none" stroke="#6b3a14" strokeWidth={14} strokeLinecap="round" />
    <path d="M0 0V-150Q0 -176 26 -176Q46 -176 46 -156" fill="none" stroke="#b3712f" strokeWidth={6} strokeLinecap="round" />
  </g>
);
export const Crown: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
    <path d="M-36 10L-40 -26L-18 -6L0 -34L18 -6L40 -26L36 10Z" fill="url(#pGold)" />
    <circle cy={-2} r={6} fill={RUBY} />
  </g>
);

/* ---- a paper napkin lying on the page, folded at one corner ---- */
export const Napkin: React.FC<{x: number; y: number; w: number; h: number; a?: number; p?: number}> = ({x, y, w, h, a = 0, p = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${p})`} strokeLinejoin="round">
    <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={6} fill="#3a2410" opacity=".18" />
    <path d={`M${-w / 2} ${-h / 2}H${w / 2}V${h / 2 - 110}L${w / 2 - 110} ${h / 2}H${-w / 2}Z`} fill="#ffffff" stroke="#d7cbb4" strokeWidth={4} />
    <path d={`M${w / 2} ${h / 2 - 110}L${w / 2 - 110} ${h / 2 - 110}L${w / 2 - 110} ${h / 2}Z`} fill="#efe6d4" stroke="#d7cbb4" strokeWidth={4} />
    <rect x={-w / 2 + 24} y={-h / 2 + 24} width={w - 48} height={h - 48} fill="none" stroke="#f0d9a0" strokeWidth={4} strokeDasharray="4 10" />
    <circle cx={-w / 2 + 60} cy={-h / 2 + 60} r={26} fill="none" stroke={GOLD} strokeWidth={4} />
    <Txt x={-w / 2 + 60} y={-h / 2 + 70} s={26} c="#c99118">
      H
    </Txt>
  </g>
);

/* ---- a box drawn in pencil on paper (for the page and the napkin): the body first, then the lid ---- */
const BODY: [number, number][] = [[-60, 0], [60, 0], [60, -90], [-60, -90], [-60, 0]],
  LID: [number, number][] = [[-66, -90], [66, -90], [66, -112], [-66, -112], [-66, -90]];
const along = (pts: [number, number][], q: number): [number, number] => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])),
    tot = segs.reduce((a, b) => a + b, 0);
  let d = cl(q) * tot;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const k = segs[i] ? Math.min(1, d / segs[i]) : 0;
      return [mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)];
    }
    d -= segs[i];
  }
  return pts[pts.length - 1];
};
/** where the pencil tip is while the sketch is p drawn (in the sketch's own units, before x, y, s) */
export const sketchTip = (p: number): [number, number] => (p < 0.6 ? along(BODY, p / 0.6) : along(LID, (p - 0.6) / 0.4));
export const Sketch: React.FC<{x: number; y: number; s?: number; p: number; c?: string}> = ({x, y, s = 1, p, c = '#2b3366'}) => {
  if (p <= 0) return null;
  const b = cl(p / 0.6),
    l = cl((p - 0.6) / 0.4);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M-60 0H60V-90H-60Z" strokeDasharray={`${420 * b} 600`} />
      {l > 0 && <path d="M-66 -90H66V-112H-66Z" strokeDasharray={`${308 * l} 600`} />}
    </g>
  );
};

/* ---- a hand of a small boy reaching in from the left, holding a pencil ---- */
export const BoyHand: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={5} strokeLinejoin="round">
    <Pencil x={40} y={-110} a={70} s={0.55} />
    <path d="M-600 -60H-80V60H-600Z" fill="url(#pBox)" />
    <path d="M-560 -44H-100" stroke="#8fb0ff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
    <path d="M-300 -60Q-290 0 -300 60M-420 -60Q-410 0 -420 60" stroke="#152a86" strokeWidth={4} fill="none" />
    <rect x={-110} y={-70} width={50} height={140} rx={14} fill="#ffffff" />
    <path d="M-62 -50Q-10 -70 40 -56Q72 -44 70 -14Q68 8 40 10Q60 24 50 44Q36 64 0 58Q-40 60 -62 48Z" fill="url(#pSkin)" />
    <path d="M-4 -60Q14 -96 34 -96Q48 -92 42 -70Q36 -54 22 -48" fill="url(#pSkin)" />
    <path d="M10 -8Q30 -4 44 -12M6 26Q24 30 40 26" fill="none" strokeWidth={3} />
  </g>
);

/* ---- a flip tile on a brass board: shows a digit, or the box ---- */
export const Tile: React.FC<{t: number; x: number; y: number; s?: number; d: string; f?: number; hi?: number}> = ({t, x, y, s = 1, d, f = 1, hi = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-88} y={-128} width={176} height={256} rx={18} fill={NAVY} />
    <g transform={`scale(1 ${Math.max(0.02, Math.abs(Math.cos((1 - f) * Math.PI * 0.5)))})`}>
      <rect x={-80} y={-120} width={160} height={240} rx={14} fill={hi > 0 ? '#3b4fa8' : '#2b3a7a'} />
      {d === 'box' ? (
        <g transform="translate(0 62) scale(.72)">
          <Box t={t} x={0} y={0} shadow={false} />
        </g>
      ) : (
        <Txt x={0} y={64} s={186} c={GOLD}>
          {d}
        </Txt>
      )}
    </g>
    <rect x={-88} y={-4} width={176} height={8} fill={NAVY} />
    {hi > 0 && <rect x={-88} y={-128} width={176} height={256} rx={18} fill="none" stroke="#fff2b0" strokeWidth={8} opacity={hi} />}
  </g>
);

/** gold dust that rises and twinkles */
export const Dust: React.FC<{t: number; n?: number; x?: number; y?: number; w?: number; h?: number; seed?: number; c?: string; r?: number}> = ({t, n = 26, x = 0, y = 0, w = 1920, h = 1080, seed = 0, c = '#fff2b0', r = 10}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * (0.12 + 0.1 * rnd(i + seed)) + rnd(i * 3 + seed)) % 1;
      return <Spark key={i} x={x + rnd(i * 7 + seed) * w + sn(t, 3 + rnd(i) * 3, rnd(i)) * 20} y={y + h - q * h} r={r * (0.4 + rnd(i * 2)) * Math.sin(q * Math.PI)} c={c} />;
    })}
  </g>
);

/** an explosion of gold rays behind something important */
export const Burst: React.FC<{t: number; x: number; y: number; p: number; r?: number; n?: number}> = ({t, x, y, p, r = 420, n = 16}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${t * 12}) scale(${eo(cl(p))})`} opacity={0.75} style={{mixBlendMode: 'screen'}}>
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * Math.PI * 2,
          d = 0.09;
        return <polygon key={i} points={`0,0 ${Math.cos(g - d) * r},${Math.sin(g - d) * r} ${Math.cos(g + d) * r},${Math.sin(g + d) * r}`} fill={i % 2 ? '#ffe48a' : '#fff8d8'} />;
      })}
    </g>
  );
