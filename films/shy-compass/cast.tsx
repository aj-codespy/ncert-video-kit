// The cast and props of "What Made the Compass Look Away?". People and places are painted (pictures.json); the compass, the wires and everything electrical are drawn here so they can act.
import React from 'react';
import {Glow, Txt, back, blink, cl, eio, fontFamily, makePeople, mix, mixc, pr, rnd, sn, type Person} from '@kit';

export const INKY = '#3a1a08'; // the warm dark outline of the paintings
export const NAVY = '#14213d';
export const FIELD = '#3d7bff'; // the colour of a magnetic field, all film long
export const CURRENT = '#ffb627'; // the colour of a current

/* ---- the people ---- */
const oer = {skin: '#f5c197', brow: '#6b4a2e', size: 1.5, lips: '#9a4b3c'};
const PEOPLE = {
  oersted_teach: {face: [300, 210, 42], ...oer},
  oersted_peer: {face: [585, 214, 40], ...oer, tilt: 6},
  oersted_think: {face: [250, 200, 41], ...oer},
  oersted_joy: {face: [493, 205, 42], ...oer},
  henrik_yawn: {face: [482, 180, 40], skin: '#f8bc93', brow: '#7a5a2a', size: 1.45, mouth: false},
  anaya_thumb: {face: [292, 196, 34], skin: '#ce8658', brow: '#1d1820', size: 1.25, lips: '#8a3a3a'},
  anaya_turn: {face: [277, 182, 33], skin: '#d1865b', brow: '#1d1820', size: 1.22, lips: '#8a3a3a'},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'oersted_teach');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** a soft shadow on the floor under someone */
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#5a2a10" opacity={o} />;

/** shared gradients: put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff1b0" />
      <stop offset=".35" stopColor="#f0b840" />
      <stop offset=".7" stopColor="#c27a16" />
      <stop offset="1" stopColor="#7d4a0c" />
    </linearGradient>
    <radialGradient id="pBrassR" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff4c0" />
      <stop offset=".45" stopColor="#e9a935" />
      <stop offset="1" stopColor="#8a520e" />
    </radialGradient>
    <radialGradient id="pDial" cx=".42" cy=".36" r=".75">
      <stop offset="0" stopColor="#fffdf4" />
      <stop offset=".7" stopColor="#f6ecd2" />
      <stop offset="1" stopColor="#dccaa0" />
    </radialGradient>
    <linearGradient id="pRed" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ff6b5a" />
      <stop offset=".5" stopColor="#e0302a" />
      <stop offset=".51" stopColor="#a81d1d" />
      <stop offset="1" stopColor="#c62828" />
    </linearGradient>
    <linearGradient id="pSteelN" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#d9e6f2" />
      <stop offset=".5" stopColor="#9fb3c8" />
      <stop offset=".51" stopColor="#5c7590" />
      <stop offset="1" stopColor="#7d93ab" />
    </linearGradient>
    <linearGradient id="pCopper" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffd3a0" />
      <stop offset=".45" stopColor="#d77a36" />
      <stop offset="1" stopColor="#7a3412" />
    </linearGradient>
    <linearGradient id="pZinc" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f2f6f8" />
      <stop offset=".5" stopColor="#aab7bf" />
      <stop offset="1" stopColor="#6c7a83" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98a4e" />
      <stop offset="1" stopColor="#7a4520" />
    </linearGradient>
    <linearGradient id="pGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#e8fbff" stopOpacity=".75" />
      <stop offset=".25" stopColor="#bfe8f2" stopOpacity=".35" />
      <stop offset=".8" stopColor="#bfe8f2" stopOpacity=".25" />
      <stop offset="1" stopColor="#e8fbff" stopOpacity=".7" />
    </linearGradient>
    <linearGradient id="pIron" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d7dde2" />
      <stop offset=".5" stopColor="#8a959e" />
      <stop offset="1" stopColor="#4f5a63" />
    </linearGradient>
    <linearGradient id="pParch" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff6dc" />
      <stop offset="1" stopColor="#f0dcaa" />
    </linearGradient>
    <radialGradient id="pApple" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ff8a7a" />
      <stop offset=".5" stopColor="#e2262a" />
      <stop offset="1" stopColor="#8e0f16" />
    </radialGradient>
  </defs>
);

/* ---- the hero: one brass compass, the same in every scene ----
   a = needle angle in degrees, clockwise, 0 = pointing to N at the top of the dial.
   tilt = 1 seen from straight above; about 0.42 lying on a table seen from the front. */
export const Compass: React.FC<{
  t: number; x: number; y: number; r?: number; a: number; tilt?: number; shy?: number; mood?: 'smug' | 'calm' | 'shock' | 'happy' | 'sleep'; look?: number; seed?: number; face?: boolean; glint?: number; turn?: number; heart?: number; ring?: boolean;
}> = ({t, x, y, r = 120, a, tilt = 1, shy = 0, mood = 'calm', look = 0, seed = 0, face = true, glint = 0.6, turn = 0, heart = 0, ring = true}) => {
  const k = r / 120,
    rim = tilt < 0.98 ? (1 - tilt) * 34 : 0;
  const shut = mood === 'sleep' ? 1 : Math.max(shy, blink(t, seed + 0.3) * (mood === 'happy' ? 0 : 1)),
    gl = (t * 0.37 + seed) % 4.2;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* shadow on whatever it lies on */}
      <ellipse cx={14 * k} cy={(tilt < 0.98 ? rim + 10 : 22) * k} rx={128 * k} ry={128 * k * tilt * (tilt < 0.98 ? 0.75 : 1)} fill="#3a1606" opacity={0.28} />
      <g transform={`scale(${k} ${k})`}>
        {tilt < 0.98 && (
          <g>
            <path d={`M-118 0V${rim}A118 ${118 * tilt} 0 0 0 118 ${rim}V0Z`} fill="url(#pBrass)" stroke={INKY} strokeWidth={4} />
            <path d={`M-104 ${rim * 0.5}A104 ${104 * tilt} 0 0 0 -30 ${rim * 0.5 + 100 * tilt}`} stroke="#fff6c8" strokeWidth={5} fill="none" opacity={0.6} />
          </g>
        )}
        <g transform={`scale(1 ${tilt}) rotate(${turn})`}>
          {/* the case */}
          {tilt >= 0.98 && ring && (
            <g>
              <rect x={-20} y={-150} width={40} height={34} rx={10} fill="url(#pBrass)" stroke={INKY} strokeWidth={4} />
              <circle cy={-160} r={20} fill="none" stroke={INKY} strokeWidth={13} />
              <circle cy={-160} r={20} fill="none" stroke="url(#pBrass)" strokeWidth={7} />
            </g>
          )}
          <circle r={124} fill="url(#pBrassR)" stroke={INKY} strokeWidth={4.5} />
          <circle r={106} fill="#9b5f14" />
          <circle r={101} fill="url(#pDial)" stroke={INKY} strokeWidth={2.5} />
          {/* rose */}
          {[...Array(32)].map((_, i) => (
            <path key={i} d={`M0 ${-97}V${i % 8 === 0 ? -80 : i % 4 === 0 ? -85 : -90}`} stroke="#6b4a2e" strokeWidth={i % 4 === 0 ? 3 : 1.6} transform={`rotate(${i * 11.25})`} />
          ))}
          <path d="M0 -70L9 -9L0 0L-9 -9ZM70 0L9 9L0 0L9 -9ZM0 70L-9 9L0 0L9 9ZM-70 0L-9 -9L0 0L-9 9Z" fill="#e9d9b0" stroke="#b89a60" strokeWidth={1.5} />
          {[['N', 0], ['E', 90], ['S', 180], ['W', 270]].map(([s, g]) => (
            <g key={s as string} transform={`rotate(${g}) translate(0 -66)`}>
              <text textAnchor="middle" y={9} fontFamily={fontFamily} fontWeight={800} fontSize={s === 'N' ? 28 : 22} fill={s === 'N' ? '#b3261e' : '#5a3e24'}>
                {s}
              </text>
            </g>
          ))}
          {/* the needle, with its little face on the north half */}
          <g transform={`rotate(${a})`}>
            <path d="M0 -92L13 0H-13Z" fill="url(#pRed)" stroke={INKY} strokeWidth={2.6} strokeLinejoin="round" />
            <path d="M0 92L13 0H-13Z" fill="url(#pSteelN)" stroke={INKY} strokeWidth={2.6} strokeLinejoin="round" />
            {face && (
              <g transform="translate(0 -40)">
                {heart > 0 && (
                  <path transform={`translate(0 -24) scale(${heart * (1 + 0.1 * sn(t, 0.5))})`} d="M0 6C-14 -4 -9 -16 0 -9C9 -16 14 -4 0 6Z" fill="#ff5c8a" stroke="#8a1a3a" strokeWidth={1.6} />
                )}
                {[-1, 1].map((d) => (
                  <g key={d} transform={`translate(${d * 6.2} 0)`}>
                    <ellipse rx={5.6} ry={mood === 'shock' ? 7.6 : 6.4} fill="#fff" stroke={INKY} strokeWidth={1.3} />
                    <circle cx={look * 2.2} cy={mood === 'shock' ? 0 : -0.6} r={mood === 'shock' ? 2.3 : 3} fill={NAVY} />
                    {/* the lid comes down when it is shy or blinks */}
                    {(shut > 0.02 || mood === 'smug') && (() => {
                      // a rounded lid: the part of the eye above the line y = ly
                      const ry = mood === 'shock' ? 7.6 : 6.4,
                        ly = Math.min(ry * 0.98, mix(mood === 'smug' ? -2.5 : -ry, ry, shut)),
                        w = 5.6 * Math.sqrt(Math.max(0, 1 - (ly / ry) ** 2));
                      return <path d={`M${-w} ${ly}A5.6 ${ry} 0 ${ly > 0 ? 1 : 0} 1 ${w} ${ly}Z`} fill="#d9433a" stroke={INKY} strokeWidth={1.2} strokeLinejoin="round" />;
                    })()}
                    {shut > 0.85 && <path d="M-5 3.5Q0 6.5 5 3.5" stroke={INKY} strokeWidth={1.4} fill="none" strokeLinecap="round" />}
                  </g>
                ))}
                {mood === 'happy' ? (
                  <path d="M-5 11Q0 17 5 11" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
                ) : mood === 'shock' ? (
                  <ellipse cy={13} rx={2.6} ry={3.6} fill={NAVY} />
                ) : (
                  <path d={mood === 'smug' ? 'M-5 11Q1 15 6 9' : 'M-3.5 12H3.5'} stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
                )}
                {shy > 0.3 && [-1, 1].map((d) => <ellipse key={d} cx={d * 9} cy={8} rx={3.2} ry={2} fill="#ff9fb0" opacity={shy} />)}
              </g>
            )}
          </g>
          <circle r={11} fill="url(#pBrassR)" stroke={INKY} strokeWidth={2.4} />
          <circle r={3.5} fill="#7d4a0c" />
          {/* the glass */}
          <path d="M-78 -52A94 94 0 0 1 -30 -90" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.65} />
          <path d="M-86 -24A94 94 0 0 1 -82 -40" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5} />
          <path d="M70 60A94 94 0 0 1 50 78" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.35} />
          <circle r={124} fill="none" stroke="#fff6c8" strokeWidth={3} strokeDasharray="60 340" strokeDashoffset={-40} opacity={0.8} />
        </g>
      </g>
      {/* the smug shine that runs over the glass every few seconds */}
      {glint > 0 && gl < 0.5 && (
        <g transform={`translate(${mix(-60, 60, gl / 0.5) * k} ${mix(-60, 30, gl / 0.5) * k * tilt})`} opacity={glint * Math.sin((gl / 0.5) * Math.PI)}>
          <path d={`M0 ${-26 * k}L${5 * k} ${-5 * k}L${26 * k} 0L${5 * k} ${5 * k}L0 ${26 * k}L${-5 * k} ${5 * k}L${-26 * k} 0L${-5 * k} ${-5 * k}Z`} fill="#fffbe6" />
        </g>
      )}
    </g>
  );
};

/* ---- a wire. d = an SVG path. on = how much current (0..1); flow = how far the current has gone (pixels) ---- */
export const Wire: React.FC<{d: string; w?: number; on?: number; flow?: number; back?: boolean; o?: number}> = ({d, w = 9, on = 0, flow = 0, back: rev, o = 1}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
    {on > 0 && <path d={d} stroke="#ffd36a" strokeWidth={w * 5} opacity={0.22 * on} />}
    <path d={d} stroke={INKY} strokeWidth={w + 5} />
    <path d={d} stroke={mixc('#c8642a', '#ffb24a', on)} strokeWidth={w} />
    <path d={d} stroke="#ffe2b8" strokeWidth={w * 0.3} opacity={0.8} transform={`translate(${-w * 0.15} ${-w * 0.2})`} />
    {on > 0.05 && <path d={d} stroke="#fffbe0" strokeWidth={w * 0.55} strokeDasharray={`${w * 1.6} ${w * 5}`} strokeDashoffset={rev ? flow : -flow} opacity={on} />}
  </g>
);

/* ---- the battery of 1820: a voltaic pile of copper and zinc discs with wet card between ---- */
export const VoltaPile: React.FC<{x: number; y: number; s?: number; n?: number; on?: number; t: number}> = ({x, y, s = 1, n = 9, on = 0, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={8} cy={4} rx={92} ry={14} fill="#3a1606" opacity={0.3} />
    <rect x={-86} y={-30} width={172} height={30} rx={8} fill="url(#pWood)" stroke={INKY} strokeWidth={4} />
    {[...Array(n)].map((_, i) => {
      const yy = -40 - i * 21;
      return (
        <g key={i}>
          <rect x={-52} y={yy - 6} width={104} height={8} rx={4} fill="url(#pCopper)" stroke={INKY} strokeWidth={2} />
          <rect x={-50} y={yy - 13} width={100} height={7} rx={3} fill="#a07a58" stroke={INKY} strokeWidth={1.6} />
          <rect x={-52} y={yy - 21} width={104} height={8} rx={4} fill="url(#pZinc)" stroke={INKY} strokeWidth={2} />
        </g>
      );
    })}
    {[-70, 70].map((q) => (
      <rect key={q} x={q - 5} y={-60 - n * 21} width={10} height={n * 21 + 34} rx={4} fill="url(#pGlass)" stroke="#5b7f8c" strokeWidth={2} />
    ))}
    <rect x={-78} y={-62 - n * 21} width={156} height={12} rx={5} fill="url(#pWood)" stroke={INKY} strokeWidth={3} />
    <circle cx={0} cy={-68 - n * 21} r={9} fill="url(#pBrassR)" stroke={INKY} strokeWidth={2.5} />
    <circle cx={60} cy={-16} r={9} fill="url(#pBrassR)" stroke={INKY} strokeWidth={2.5} />
    {on > 0 && <Glow x={0} y={-68 - n * 21} r={40 + 6 * sn(t, 0.3)} c="#fff0a0" o={on} />}
  </g>
);
/** where the two ends of a pile are */
export const pileTop = (x: number, y: number, s = 1, n = 9): [number, number] => [x, y - (68 + n * 21) * s];
export const pileFoot = (x: number, y: number, s = 1): [number, number] => [x + 60 * s, y - 16 * s];

/* ---- one jar of the big battery: copper and zinc plates in acid ---- */
export const Jar: React.FC<{x: number; y: number; s?: number; on?: number; t: number; seed?: number}> = ({x, y, s = 1, on = 0, t, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={6} cy={2} rx={50} ry={9} fill="#3a1606" opacity={0.3} />
    <path d="M-42 -150H42V-8Q42 0 34 0H-34Q-42 0 -42 -8Z" fill="#cdeef4" fillOpacity={0.35} stroke="#3f6f7c" strokeWidth={3.5} />
    <path d="M-40 -100H40V-8Q40 -2 34 -2H-34Q-40 -2 -40 -8Z" fill="#8fd8c8" fillOpacity={0.55} />
    <ellipse cx={0} cy={-100} rx={40} ry={5} fill="#c8fff0" opacity={0.7} />
    <rect x={-28} y={-176} width={16} height={150} rx={3} fill="url(#pCopper)" stroke={INKY} strokeWidth={2.4} />
    <rect x={12} y={-176} width={16} height={150} rx={3} fill="url(#pZinc)" stroke={INKY} strokeWidth={2.4} />
    <path d="M-34 -146V-14" stroke="#fff" strokeWidth={6} opacity={0.55} strokeLinecap="round" />
    {on > 0 &&
      [0, 1, 2].map((i) => {
        const q = (t * 0.9 + rnd(seed * 3 + i)) % 1;
        return <circle key={i} cx={-16 + i * 14 + sn(t, 0.7, i * 0.3) * 3} cy={-10 - q * 86} r={3 + i} fill="#fff" opacity={on * 0.8 * (1 - q)} />;
      })}
  </g>
);

/* ---- the magnetic field: rings round a wire. tilt = 1 seen end-on, smaller = rings round an upright wire seen from the side.
   ccw = the way the field goes as seen on screen (from the front, for tilt < 1: which way the near half moves; true = to the right) ---- */
export const Rings: React.FC<{t: number; x: number; y: number; n?: number; r0?: number; gap?: number; tilt?: number; o?: number; grow?: number; arrows?: number; flow?: number; ccw?: boolean; w?: number; fade?: number; c?: string}> = ({
  t, x, y, n = 4, r0 = 70, gap = 70, tilt = 1, o = 1, grow = 1, arrows = 0, flow = 1, ccw = true, w = 7, fade = 0.18, c = FIELD,
}) => {
  if (o <= 0 || grow <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(1 ${tilt})`} fill="none" opacity={cl(o)}>
      {[...Array(n)].map((_, i) => {
        const r = (r0 + i * gap) * cl(grow * n - i, 0, 1),
          op = 1 - i * fade;
        if (r <= 2) return null;
        const C = 2 * Math.PI * r,
          off = (t * 60 * flow) % 1000;
        return (
          <g key={i} opacity={op}>
            <circle r={r} stroke="#fff" strokeWidth={w + 8} opacity={0.55} />
            <circle r={r} stroke={c} strokeWidth={w} />
            <circle r={r} stroke="#d8e6ff" strokeWidth={w * 0.4} strokeDasharray={`${C / 18} ${C / 9}`} strokeDashoffset={ccw ? off : -off} />
            {arrows > 0 &&
              [0, 1, 2].map((j) => {
                // arrowheads ride round the ring
                const g = ((j / 3) * 360 + (ccw ? -1 : 1) * (t * 24 * flow) + i * 40) * (Math.PI / 180),
                  px = Math.cos(g) * r,
                  py = Math.sin(g) * r,
                  ang = (g * 180) / Math.PI + (ccw ? -90 : 90);
                return (
                  <g key={j} transform={`translate(${px} ${py}) rotate(${ang}) scale(${arrows * (1 + w / 14)} ${arrows * (1 + w / 14) / (tilt < 1 ? 1 : 1)})`}>
                    <path d="M12 0L-8 -11L-4 0L-8 11Z" fill={c} stroke="#fff" strokeWidth={2.4} strokeLinejoin="round" />
                  </g>
                );
              })}
          </g>
        );
      })}
    </g>
  );
};

/* ---- a book with a character: kind 'el' (electricity: saffron, lightning) or 'mag' (magnetism: blue, horseshoe) ---- */
export const Book: React.FC<{t: number; x: number; y: number; s?: number; kind: 'el' | 'mag'; flip?: boolean; mood?: 'calm' | 'sour' | 'happy' | 'shock'; a?: number; hop?: number; seed?: number; look?: number}> = ({
  t, x, y, s = 1, kind, flip, mood = 'calm', a = 0, hop = 0, seed = 0, look = 0,
}) => {
  const c1 = kind === 'el' ? '#ffcc33' : '#3f6fd8',
    c2 = kind === 'el' ? '#e08a00' : '#1f3f8f',
    bob = Math.abs(sn(t, 1.6, seed)) * 4 + hop;
  const sh = blink(t, seed * 1.7);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={58} ry={9} fill="#3a1606" opacity={0.3} />
      <g transform={`translate(0 ${-bob}) rotate(${a + sn(t, 2.3, seed) * 2})`} strokeLinejoin="round">
        <rect x={-46} y={-150} width={92} height={150} rx={8} fill={c2} stroke={INKY} strokeWidth={4} />
        <rect x={-38} y={-146} width={84} height={142} rx={6} fill={c1} stroke={INKY} strokeWidth={3} />
        <rect x={-46} y={-150} width={16} height={150} rx={6} fill={c2} stroke={INKY} strokeWidth={3} />
        <path d="M-30 -138H40" stroke="#fff" strokeWidth={4} opacity={0.5} />
        <path d="M-26 -20H40M-26 -12H40" stroke={c2} strokeWidth={3} />
        {kind === 'el' ? (
          <path d="M14 -132L-12 -96H4L-8 -66L24 -106H8L20 -132Z" fill="#fff6c0" stroke={INKY} strokeWidth={3} />
        ) : (
          <g transform="translate(6 -100)">
            <path d="M-20 -26V0A20 20 0 0 0 20 0V-26H8V0A8 8 0 0 1 -8 0V-26Z" fill="#e5484d" stroke={INKY} strokeWidth={3} />
            <rect x={-20} y={-34} width={12} height={9} fill="#eef3f8" stroke={INKY} strokeWidth={2.4} />
            <rect x={8} y={-34} width={12} height={9} fill="#eef3f8" stroke={INKY} strokeWidth={2.4} />
          </g>
        )}
        {/* face */}
        <g transform="translate(6 -46)">
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d * 13} 0)`}>
              {mood === 'happy' ? (
                <path d="M-6 2Q0 -6 6 2" stroke={INKY} strokeWidth={3.4} fill="none" strokeLinecap="round" />
              ) : (
                <g>
                  <ellipse rx={7} ry={mood === 'shock' ? 10 : 8.5} fill="#fff" stroke={INKY} strokeWidth={2} />
                  <circle cx={look * 3} cy={0} r={3.6} fill={INKY} />
                  {sh > 0.1 && <rect x={-7.5} y={-9} width={15} height={18 * sh} fill={c1} />}
                  {mood === 'sour' && <path d={`M-8 ${-9}L8 ${-12 + d * 4}`} stroke={INKY} strokeWidth={3} strokeLinecap="round" transform={`scale(${d} 1)`} />}
                </g>
              )}
            </g>
          ))}
          <path d={mood === 'sour' ? 'M-8 20Q0 14 8 20' : mood === 'shock' ? 'M-4 18A4 5 0 1 0 4 18A4 5 0 1 0 -4 18' : 'M-9 15Q0 24 9 15'} stroke={INKY} strokeWidth={3} fill={mood === 'shock' ? INKY : 'none'} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};

/* ---- a cloud bubble of thought; p = how open it is ---- */
export const Bubble: React.FC<{x: number; y: number; r: number; p: number; tx: number; ty: number; children?: any; c?: string}> = ({x, y, r, p, tx, ty, children, c = '#fffdf4'}) => {
  if (p <= 0) return null;
  return (
    <g>
      {[0.25, 0.5].map((q, i) => (
        <circle key={i} cx={mix(tx, x, q + 0.15)} cy={mix(ty, y, q + 0.15)} r={(10 + i * 9) * cl(p * 2)} fill={c} stroke={NAVY} strokeWidth={4} />
      ))}
      <g transform={`translate(${x} ${y}) scale(${p})`}>
        {[...Array(9)].map((_, i) => {
          const g = (i / 9) * Math.PI * 2;
          return <circle key={i} cx={Math.cos(g) * r * 0.78} cy={Math.sin(g) * r * 0.62} r={r * 0.34} fill={c} stroke={NAVY} strokeWidth={5} />;
        })}
        <ellipse rx={r * 0.95} ry={r * 0.78} fill={c} />
        {children}
      </g>
    </g>
  );
};

/* ---- small things ---- */
export const Note: React.FC<{x: number; y: number; s?: number; a?: number; o?: number; c?: string}> = ({x, y, s = 1, a = 0, o = 1, c = '#ff6fa3'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} strokeLinejoin="round">
    <path d="M10 -60V0M10 -60Q34 -50 36 -30Q28 -44 10 -44" stroke={NAVY} strokeWidth={7} fill="none" strokeLinecap="round" />
    <ellipse cx={-2} cy={2} rx={15} ry={11} transform="rotate(-24 -2 2)" fill={c} stroke={NAVY} strokeWidth={5} />
  </g>
);
export const Apple: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M0 -24C-14 -36 -40 -30 -40 -2C-40 26 -18 42 0 34C18 42 40 26 40 -2C40 -30 14 -36 0 -24Z" fill="url(#pApple)" stroke="#5a0a0e" strokeWidth={3.5} />
    <path d="M0 -24Q2 -40 10 -48" stroke="#5a3a1a" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M6 -40Q22 -54 34 -44Q22 -32 6 -40Z" fill="#5fb84a" stroke="#2a5a1a" strokeWidth={2.5} />
    <ellipse cx={-18} cy={-12} rx={8} ry={12} fill="#fff" opacity={0.5} transform="rotate(30 -18 -12)" />
  </g>
);
/** a bar magnet, N half red, along x, centred */
export const Bar: React.FC<{x: number; y: number; w?: number; a?: number; flip?: boolean}> = ({x, y, w = 220, a = 0, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <ellipse cx={6} cy={w * 0.17} rx={w * 0.52} ry={w * 0.05} fill="#3a1606" opacity={0.25} />
    <rect x={-w / 2} y={-w * 0.12} width={w / 2} height={w * 0.24} rx={8} fill={flip ? '#e5484d' : '#3f6fd8'} stroke={INKY} strokeWidth={4} />
    <rect x={0} y={-w * 0.12} width={w / 2} height={w * 0.24} rx={8} fill={flip ? '#3f6fd8' : '#e5484d'} stroke={INKY} strokeWidth={4} />
    <rect x={-w / 2 + 8} y={-w * 0.1} width={w - 16} height={w * 0.05} rx={3} fill="#fff" opacity={0.45} />
    <text x={w * 0.25} y={w * 0.07} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.16} fill="#fff">
      {flip ? 'S' : 'N'}
    </text>
    <text x={-w * 0.25} y={w * 0.07} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * 0.16} fill="#fff">
      {flip ? 'N' : 'S'}
    </text>
  </g>
);
export const Nail: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-70 -6H50L70 0L50 6H-70Z" fill="url(#pIron)" stroke={INKY} strokeWidth={3} />
    <rect x={-80} y={-16} width={12} height={32} rx={3} fill="url(#pIron)" stroke={INKY} strokeWidth={3} />
  </g>
);
export const Clip: React.FC<{x: number; y: number; s?: number; a?: number; c?: string}> = ({x, y, s = 1, a = 0, c = '#c8d2da'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill="none" strokeLinecap="round">
    <path d="M-20 8V-18A8 8 0 0 1 -4 -18V12A6 6 0 0 1 -16 12V-12" stroke={INKY} strokeWidth={6} transform="rotate(90)" />
    <path d="M-20 8V-18A8 8 0 0 1 -4 -18V12A6 6 0 0 1 -16 12V-12" stroke={c} strokeWidth={3} transform="rotate(90)" />
  </g>
);
/** a big rubber stamp mark */
export const Stamp: React.FC<{t: number; a: number; x: number; y: number; s?: number; r?: number; c?: string; children: string}> = ({t, a, x, y, s = 60, r = -8, c = '#d62f45', children}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.22, eio),
    k = mix(2.2, 1, p),
    w = children.length * s * 0.74 + s * 0.9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} opacity={p}>
      <rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.7} rx={s * 0.25} fill="#fff" fillOpacity={0.85} stroke={c} strokeWidth={s * 0.14} />
      <rect x={-w / 2 + s * 0.16} y={-s * 0.69} width={w - s * 0.32} height={s * 1.38} rx={s * 0.16} fill="none" stroke={c} strokeWidth={s * 0.05} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {children}
      </text>
    </g>
  );
};
/** a small card that sits on things: dark words on cream, no outline round the letters */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; r?: number; c?: string; fg?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 44, r = 0, c = '#fff8e6', fg = NAVY, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, eio)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.92 : /[A-Z0-9]/.test(ch) ? 0.72 : /[il.,' -]/.test(ch) ? 0.34 : 0.6), 0) * s + s * 1.1;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 3}) rotate(${r}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-s * 0.8 + 8} width={w} height={s * 1.6} rx={s * 0.45} fill="#3a1606" opacity={0.25} />
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.45} fill={c} stroke={NAVY} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};

/* ---- the coil: a wire wound round and round, seen from the side, along x. wound = 0..1 how much is wound ---- */
export const Coil: React.FC<{t: number; x: number; y: number; len?: number; turns?: number; r?: number; wound?: number; on?: number; flow?: number}> = ({t, x, y, len = 520, turns = 10, r = 90, wound = 1, on = 0, flow = 0}) => {
  const n = Math.max(0, turns * wound),
    step = len / turns,
    back: string[] = [],
    front: string[] = [];
  for (let i = 0; i < Math.ceil(n); i++) {
    const x0 = -len / 2 + i * step,
      f = cl(n - i);
    // back half: from bottom up behind, front half: from top down in front
    back.push(`M${x0} ${r}Q${x0 + step * 0.25} 0 ${x0 + step * 0.5 * Math.min(1, f * 2)} ${r - 2 * r * Math.min(1, f * 2)}`);
    if (f > 0.5) front.push(`M${x0 + step * 0.5} ${-r}C${x0 + step * 0.9} ${-r * 0.4} ${x0 + step * 0.9} ${r * 0.4} ${x0 + step * mix(0.5, 1, (f - 0.5) * 2)} ${mix(-r, r, (f - 0.5) * 2)}`);
  }
  const W = 12;
  return (
    <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round">
      {on > 0 && <ellipse rx={len * 0.62} ry={r * 1.6} fill="#ffe9a0" opacity={0.25 * on} />}
      {back.map((d, i) => (
        <g key={i}>
          <path d={d} stroke={INKY} strokeWidth={W + 4} />
          <path d={d} stroke="#9a4a1c" strokeWidth={W} />
        </g>
      ))}
      {front.map((d, i) => (
        <g key={i}>
          <path d={d} stroke={INKY} strokeWidth={W + 5} />
          <path d={d} stroke={mixc('#d77a36', '#ffb24a', on)} strokeWidth={W} />
          <path d={d} stroke="#ffe2b8" strokeWidth={4} opacity={0.8} transform="translate(-2 -3)" />
          {on > 0.05 && <path d={d} stroke="#fffbe0" strokeWidth={5} strokeDasharray="14 40" strokeDashoffset={-flow} opacity={on} />}
        </g>
      ))}
    </g>
  );
};

/* ---- field lines of a bar magnet (or a solenoid): N on the right. o = opacity, p = how far drawn ---- */
export const BarField: React.FC<{t: number; x: number; y: number; len: number; h?: number; p?: number; o?: number; filings?: boolean}> = ({t, x, y, len, h = 60, p = 1, o = 1, filings}) => {
  if (o <= 0 || p <= 0) return null;
  const loops = [1, 2, 3].map((i) => {
    const s = 60 + i * 90,
      f = (i / 3) * h * 0.5,
      u = f + s * 0.62,
      e = len / 2 + s * 1.35;
    return [`M${len / 2} ${-f}C${e} ${-u} ${-e} ${-u} ${-len / 2} ${-f}`, `M${len / 2} ${f}C${e} ${u} ${-e} ${u} ${-len / 2} ${f}`];
  }).flat();
  return (
    <g transform={`translate(${x} ${y})`} fill="none" opacity={o}>
      {loops.map((d, i) =>
        filings ? (
          <path key={i} d={d} stroke="#4a4f57" strokeWidth={5} strokeDasharray="5 9" pathLength={1000} strokeDashoffset={0} opacity={cl(p * 8 - i * 0.6)} strokeLinecap="round" />
        ) : (
          <g key={i}>
            <path d={d} stroke="#fff" strokeWidth={10} pathLength={1000} strokeDasharray={`${p * 1000} 1000`} opacity={0.6} />
            <path d={d} stroke={FIELD} strokeWidth={5} pathLength={1000} strokeDasharray={`${p * 1000} 1000`} />
            <path d={d} stroke="#d8e6ff" strokeWidth={3} pathLength={1000} strokeDasharray="20 60" strokeDashoffset={(t * 40) % 80} opacity={p >= 1 ? 1 : 0} />
          </g>
        ),
      )}
      {/* through the middle, S to N */}
      {!filings && <path d={`M${-len / 2 - 40} 0H${len / 2 + 60}`} stroke={FIELD} strokeWidth={5} strokeDasharray={`${p * 900} 2000`} />}
    </g>
  );
};

/* ---- a fist with the thumb up, for the exam hall wave ---- */
export const Fist: React.FC<{x: number; y: number; s?: number; up?: number; skin?: string; sleeve?: string}> = ({x, y, s = 1, up = 1, skin = '#c98656', sleeve = '#ffffff'}) => {
  if (up <= 0) return null;
  return (
    <g transform={`translate(${x} ${y + (1 - up) * 80 * s}) scale(${s})`} strokeLinejoin="round" opacity={cl(up * 3)}>
      <rect x={-22} y={-10} width={44} height={60} rx={8} fill={sleeve} stroke={INKY} strokeWidth={3} />
      <rect x={-26} y={-58} width={52} height={52} rx={16} fill={skin} stroke={INKY} strokeWidth={3} />
      <path d="M-26 -44H18M-26 -30H18M-26 -16H18" stroke={INKY} strokeWidth={2} opacity={0.5} />
      <rect x={10} y={-96} width={16} height={46} rx={8} fill={skin} stroke={INKY} strokeWidth={3} />
    </g>
  );
};

/* ---- a paper bird folded from a page: f = how far folded (0 = flat page), flap phase from t ---- */
export const PaperBird: React.FC<{t: number; x: number; y: number; s?: number; f: number; a?: number; seed?: number}> = ({t, x, y, s = 1, f, a = 0, seed = 0}) => {
  const fl = Math.sin(t * 9 + seed * 3) * f;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      {f < 0.5 ? (
        <g opacity={1 - f * 2}>
          <rect x={-50} y={-66} width={100} height={132} fill="#fffaf0" stroke={INKY} strokeWidth={3} transform={`scale(${1 - f} 1)`} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} d={`M-36 ${-46 + i * 15}H${i === 6 ? 0 : 36}`} stroke="#8a7a60" strokeWidth={3} transform={`scale(${1 - f} 1)`} />
          ))}
        </g>
      ) : null}
      {f > 0.3 && (
        <g opacity={cl((f - 0.3) * 3)}>
          <path d={`M-56 0L40 -6L60 0L40 8Z`} fill="#f4ecd8" stroke={INKY} strokeWidth={3} />
          <path d={`M-30 0L30 0L-10 ${-60 * fl - 10}Z`} fill="#fffaf0" stroke={INKY} strokeWidth={3} />
          <path d={`M-30 0L30 0L-6 ${40 * fl + 8}Z`} fill="#e8dcc0" stroke={INKY} strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

/* ---- a tree stump with rings, seen from above at an angle ---- */
export const Stump: React.FC<{x: number; y: number; r?: number; tilt?: number; blue?: number}> = ({x, y, r = 260, tilt = 0.5, blue = 0}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <ellipse cx={20} cy={r * tilt + 80} rx={r * 1.25} ry={r * tilt * 0.7} fill="#2a4a10" opacity={0.3} />
    <path d={`M${-r} 0V90Q${-r * 0.6} ${r * tilt + 110} 0 ${r * tilt + 100}Q${r * 0.6} ${r * tilt + 110} ${r} 90V0Z`} fill="#8a5a2e" stroke={INKY} strokeWidth={5} />
    {[-0.7, -0.35, 0.1, 0.5, 0.8].map((q, i) => (
      <path key={i} d={`M${q * r} ${Math.sqrt(1 - q * q) * r * tilt}V${Math.sqrt(1 - q * q) * r * tilt + 80 - i * 6}`} stroke="#5a3414" strokeWidth={5} />
    ))}
    <ellipse rx={r} ry={r * tilt} fill="#f2cf94" stroke={INKY} strokeWidth={5} />
    {[...Array(7)].map((_, i) => (
      <ellipse key={i} rx={r * (0.88 - i * 0.12)} ry={r * tilt * (0.88 - i * 0.12)} fill="none" stroke={mixc('#b77a40', FIELD, blue)} strokeWidth={i % 2 ? 3 : 5} opacity={0.85} />
    ))}
    <ellipse rx={r * 0.06} ry={r * tilt * 0.06} fill="#9a5f2a" />
  </g>
);

/* ---- a doorbell, a speaker and a table fan, each hiding a coil ---- */
export const Speaker: React.FC<{t: number; x: number; y: number; s?: number; on: number; xray?: number}> = ({t, x, y, s = 1, on, xray = 0}) => {
  const pump = on * Math.max(0, Math.sin(t * 22)) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cx={8} cy={4} rx={110} ry={14} fill="#3a1606" opacity={0.3} />
      <rect x={-90} y={-330} width={180} height={330} rx={26} fill="#2f2f3a" stroke={NAVY} strokeWidth={5} />
      <rect x={-80} y={-320} width={160} height={310} rx={20} fill="#3c3c4a" />
      <circle cy={-250} r={34} fill="#22222c" stroke="#b89a60" strokeWidth={4} />
      <circle cy={-115} r={66 + pump * 0.4} fill="#22222c" stroke="#b89a60" strokeWidth={5} />
      <circle cy={-115} r={40 + pump} fill="#4a4a5a" />
      <circle cy={-115} r={14} fill="#b89a60" />
      {xray > 0 && (
        <g opacity={xray}>
          <circle cy={-115} r={56} fill="#cfe6ff" opacity={0.85} />
          {[...Array(6)].map((_, i) => (
            <ellipse key={i} cx={-25 + i * 10} cy={-115} rx={5} ry={22} fill="none" stroke="#ff9a3a" strokeWidth={4} />
          ))}
          <Glow x={0} y={-115} r={80} c="#ffd36a" o={0.6} />
        </g>
      )}
      {on > 0 &&
        [0, 1, 2].map((i) => {
          const q = (t * 1.3 + i / 3) % 1;
          return <path key={i} d={`M${100 + q * 140} ${-170}A${60 + q * 140} ${60 + q * 140} 0 0 1 ${100 + q * 140} ${-60}`} stroke="#fff" strokeWidth={6} fill="none" opacity={on * (1 - q)} strokeLinecap="round" transform={`translate(${-q * 60} 0)`} />;
        })}
    </g>
  );
};
export const Fan: React.FC<{t: number; x: number; y: number; s?: number; spin: number; xray?: number}> = ({t, x, y, s = 1, spin, xray = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={8} cy={4} rx={100} ry={14} fill="#3a1606" opacity={0.3} />
    <path d="M-80 0Q-80 -30 0 -34Q80 -30 80 0Z" fill="url(#pBrass)" stroke={INKY} strokeWidth={4} />
    <rect x={-12} y={-250} width={24} height={220} fill="url(#pBrass)" stroke={INKY} strokeWidth={4} />
    <g transform="translate(0 -320)">
      <ellipse cx={0} cy={0} rx={56} ry={44} fill="url(#pBrassR)" stroke={INKY} strokeWidth={4} transform="translate(0 40)" />
      {xray > 0 && (
        <g opacity={xray} transform="translate(0 40)">
          <ellipse rx={44} ry={32} fill="#cfe6ff" />
          {[...Array(5)].map((_, i) => (
            <ellipse key={i} cx={-20 + i * 10} rx={5} ry={22} fill="none" stroke="#ff9a3a" strokeWidth={4} />
          ))}
        </g>
      )}
      <circle r={150} fill="#fff" fillOpacity={0.12} stroke="url(#pBrass)" strokeWidth={6} />
      {[...Array(8)].map((_, i) => (
        <path key={i} d="M0 0V-146" stroke="#c9a04a" strokeWidth={2.5} transform={`rotate(${i * 22.5})`} opacity={0.8} />
      ))}
      <g transform={`rotate(${spin})`}>
        {[0, 120, 240].map((g) => (
          <path key={g} d="M0 -14C30 -60 50 -120 10 -134C-30 -120 -24 -50 0 -14Z" fill="#fff4dc" stroke={INKY} strokeWidth={3.5} transform={`rotate(${g})`} opacity={0.95} />
        ))}
      </g>
      {spin !== 0 && <circle r={128} fill="none" stroke="#fff" strokeWidth={30} opacity={0.18} />}
      <circle r={20} fill="url(#pBrassR)" stroke={INKY} strokeWidth={3.5} />
    </g>
  </g>
);
export const DoorBell: React.FC<{t: number; x: number; y: number; s?: number; ring: number; xray?: number}> = ({t, x, y, s = 1, ring, xray = 0}) => {
  const hit = ring > 0 ? Math.sin(t * 60) * 10 * ring : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-60} y={-80} width={120} height={160} rx={20} fill="#fffaf0" stroke={INKY} strokeWidth={4} />
      <circle cy={-8} r={44} fill="url(#pBrassR)" stroke={INKY} strokeWidth={4} transform={`rotate(${hit * 0.3})`} />
      <path d="M-18 -20A18 18 0 0 1 18 -20" stroke="#fff" strokeWidth={5} fill="none" opacity={0.6} />
      <g transform={`rotate(${hit})`}>
        <path d="M0 50V22" stroke={INKY} strokeWidth={5} />
        <circle cy={24} r={8} fill={NAVY} />
      </g>
      {xray > 0 && (
        <g opacity={xray}>
          <rect x={-40} y={48} width={80} height={26} rx={6} fill="#cfe6ff" />
          {[...Array(6)].map((_, i) => (
            <ellipse key={i} cx={-25 + i * 10} cy={61} rx={4} ry={11} fill="none" stroke="#ff9a3a" strokeWidth={3.5} />
          ))}
        </g>
      )}
      {ring > 0 &&
        [-1, 1].map((d) => [0, 1].map((i) => <path key={d * 10 + i} d={`M${d * (70 + i * 26)} -40Q${d * (84 + i * 26)} -8 ${d * (70 + i * 26)} 24`} stroke="#ffcf4a" strokeWidth={7} fill="none" strokeLinecap="round" opacity={ring * (0.6 + 0.4 * Math.sin(t * 20 + i))} />))}
    </g>
  );
};

/* ---- a brass binnacle: the ship's stand that the compass sits on ---- */
export const Binnacle: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={10} cy={4} rx={120} ry={16} fill="#3a1606" opacity={0.3} />
    <path d="M-90 0L-60 -40H60L90 0Z" fill="url(#pWood)" stroke={INKY} strokeWidth={4} />
    <path d="M-40 -40L-52 -260H52L40 -40Z" fill="url(#pWood)" stroke={INKY} strokeWidth={4} />
    <path d="M-28 -60L-36 -250" stroke="#e8b070" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
    <path d="M-80 -260H80L70 -290H-70Z" fill="url(#pBrass)" stroke={INKY} strokeWidth={4} />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 70} -270L${d * 112} -250`} stroke={INKY} strokeWidth={6} />
        <circle cx={d * 118} cy={-248} r={20} fill="#2a5aa8" stroke={INKY} strokeWidth={4} />
        <circle cx={d * 118 - 6} cy={-255} r={6} fill="#fff" opacity={0.5} />
      </g>
    ))}
  </g>
);

/* ---- a big friendly question mark ---- */
export const Ask: React.FC<{t: number; a: number; x: number; y: number; s?: number}> = ({t, a, x, y, s = 1}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.5, back);
  return (
    <g transform={`translate(${x} ${y - p * 40 + sn(t, 1.4) * 8}) rotate(${sn(t, 2.2) * 6}) scale(${p * s})`}>
      <text textAnchor="middle" y={60} fontFamily={fontFamily} fontWeight={800} fontSize={200} fill={GOLDISH} stroke={NAVY} strokeWidth={22} strokeLinejoin="round" paintOrder="stroke">
        ?
      </text>
    </g>
  );
};
export const GOLDISH = '#ffd23a';

/* ---- a ring of dust that puffs from a spot ---- */
export const Puff: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string}> = ({t, a, x, y, r = 80, c = '#fff4dc'}) => {
  if (t < a || t > a + 0.8) return null;
  const q = (t - a) / 0.8;
  return (
    <g opacity={1 - q}>
      {[...Array(8)].map((_, i) => {
        const g = (i / 8) * Math.PI * 2;
        return <circle key={i} cx={x + Math.cos(g) * r * q * 1.6} cy={y + Math.sin(g) * r * q * 0.5} r={r * 0.3 * (1 - q * 0.5)} fill={c} />;
      })}
    </g>
  );
};

/* ---- the parchment with the cities Oersted wrote to (real positions, no coastlines) ---- */
export const CITY: Record<string, [number, number]> = {
  Copenhagen: [12.57, 55.68],
  Paris: [2.35, 48.86],
  London: [-0.13, 51.51],
  Berlin: [13.4, 52.52],
  Geneva: [6.14, 46.2],
  Stockholm: [18.07, 59.33],
  Edinburgh: [-3.19, 55.95],
};
/** a point on the parchment: 34 px to a degree of longitude, 60 to a degree of latitude, Copenhagen at 0,0 */
export const cxy = (n: string): [number, number] => [(CITY[n][0] - 12.57) * 34, (55.68 - CITY[n][1]) * 60];

/* a little sail of light that moves along a path, for "flow" */
export const along = (pts: [number, number][], q: number): [number, number] => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])),
    tot = seg.reduce((a, b) => a + b, 0);
  let d = cl(q) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) return [mix(pts[i][0], pts[i + 1][0], d / seg[i]), mix(pts[i][1], pts[i + 1][1], d / seg[i])];
    d -= seg[i];
  }
  return pts[pts.length - 1];
};
export {Txt};
