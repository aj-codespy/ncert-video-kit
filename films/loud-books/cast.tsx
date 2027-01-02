// The cast, props and sets of "What Happened When Books Became Cheap?". People and places are painted (pictures.json);
// every book, sheet, press, crowd and sign is drawn here, once, and used everywhere.
import React from 'react';
import {Face, Glow, Motes, Place, Txt, back, blink, cl, fontFamily, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INKY = '#3a1a0c'; // the warm dark edge of the paintings
export const PLUM = '#6e2346',
  VERM = '#d9472b',
  SAFF = '#f2b431',
  ROYAL = '#2f5aa8',
  IVORY = '#fff4dc',
  LAMP = '#ffd58a';

/* ---- the people: one sheet, so Anselmo is always Anselmo ---- */
const anselmo = {skin: '#eab08a', brow: '#3b2416', size: 1.05, mouth: false};
const lucia = {skin: '#eeb48e', brow: '#4a2a18', lips: '#b4483f', size: 1.32};
const PEOPLE = {
  anselmo_read: {face: [366, 172, 26], ...anselmo, tilt: -6},
  anselmo_sing: {face: [664, 170, 29], ...anselmo},
  anselmo_shock: {face: [486, 168, 27], ...anselmo, tilt: 4},
  anselmo_quiet: {face: [478, 250, 25], ...anselmo, tilt: 8},
  lucia_follow: {face: [384, 230, 33], ...lucia, tilt: -8},
  lucia_point: {face: [556, 214, 37], ...lucia},
  lucia_read: {face: [300, 232, 39], ...lucia},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'anselmo_read');
/** where the props sit in each pose, in the picture's own pixels */
export const HOLD = {
  readPalm: [600, 588] as P, // the open left palm of anselmo_read: the big book rests here
  readUp: [858, 98] as P,
  quietLap: [612, 778] as P,
  followLap: [336, 722] as P,
  pointTip: [22, 414] as P,
  pointPalm: [884, 652] as P,
  readHands: [296, 586] as P,
};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** colours that shade the props; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pPlum" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#a8406e" />
      <stop offset=".55" stopColor="#6e2346" />
      <stop offset="1" stopColor="#3e1027" />
    </linearGradient>
    <linearGradient id="pGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2a8" />
      <stop offset=".45" stopColor="#f2b431" />
      <stop offset="1" stopColor="#9a5d0c" />
    </linearGradient>
    <linearGradient id="pPage" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#efdcb4" />
      <stop offset=".3" stopColor="#fff8e6" />
      <stop offset="1" stopColor="#fbefd2" />
    </linearGradient>
    <linearGradient id="pPageR" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fbefd2" />
      <stop offset=".7" stopColor="#fff8e6" />
      <stop offset="1" stopColor="#efdcb4" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#c88a4c" />
      <stop offset=".5" stopColor="#a5683a" />
      <stop offset="1" stopColor="#6e4220" />
    </linearGradient>
    <linearGradient id="pWoodV" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d79a5a" />
      <stop offset="1" stopColor="#7c4a24" />
    </linearGradient>
    <linearGradient id="pIron" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e6ecef" />
      <stop offset=".45" stopColor="#9aa6ad" />
      <stop offset="1" stopColor="#58646c" />
    </linearGradient>
    <linearGradient id="pVerm" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff8a62" />
      <stop offset=".5" stopColor="#d9472b" />
      <stop offset="1" stopColor="#8e2416" />
    </linearGradient>
    <linearGradient id="pRoyal" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#6c95e0" />
      <stop offset=".5" stopColor="#2f5aa8" />
      <stop offset="1" stopColor="#1a3470" />
    </linearGradient>
    <linearGradient id="pParch" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff6dc" />
      <stop offset=".6" stopColor="#f6e3b4" />
      <stop offset="1" stopColor="#e2c48a" />
    </linearGradient>
    <radialGradient id="pOlive" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#c5d77a" />
      <stop offset=".5" stopColor="#6f8a2c" />
      <stop offset="1" stopColor="#334414" />
    </radialGradient>
    <linearGradient id="pSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#9fd4ff" />
      <stop offset="1" stopColor="#e8f6ff" />
    </linearGradient>
  </defs>
);

/* ---- the book. One drawing for every book in the film: the big one on Anselmo's palm, Lucia's little one, the swarm ---- */
export type BookLook = {cover?: string; edge?: string};
export const COVERS = ['url(#pPlum)', 'url(#pVerm)', 'url(#pRoyal)', '#2f7a5a', '#b5782a', '#8a3f9c', '#c23a5a', '#3d6f9e'];
/** lines of "writing": grey strokes only, never real words. mark = which line glows; pic = a woodcut picture on the left page */
const Lines: React.FC<{x: number; y: number; w: number; h: number; n: number; seed: number; mark?: number; mc?: string; show?: number; pic?: number}> = ({x, y, w, h, n, seed, mark = -1, mc = '#ff5a3a', show = 1, pic = -1}) => {
  const k = Math.ceil(n * show);
  return (
    <g>
      {pic >= 0 && <Woodcut x={x + w / 2} y={y + h * 0.3} w={w * 0.82} kind={pic} />}
      {[...Array(k)].map((_, i) => {
        if (pic >= 0 && i < n * 0.55) return null;
        const yy = y + ((i + 0.7) / n) * h,
          ww = w * (i === n - 1 ? 0.55 : 0.78 + 0.2 * rnd(seed + i * 3.1)),
          part = i === k - 1 ? cl(n * show - i) : 1;
        return (
          <g key={i}>
            {i === mark && <rect x={x - 6} y={yy - h / n / 2} width={w + 12} height={h / n} rx={h / n / 2} fill={mc} opacity={0.35} />}
            <rect x={x} y={yy - h / n / 7} width={ww * part} height={(h / n) * 0.26} rx={2} fill={i === mark ? mc : '#5a4636'} opacity={i === mark ? 1 : 0.55} />
          </g>
        );
      })}
    </g>
  );
};
/** a closed or open book, centred at its bottom middle. open 0..1; turn 0..1 turns the right page over; face gives the closed cover eyes */
export const Book: React.FC<{t: number; x: number; y: number; w: number; open?: number; a?: number; cover?: string; face?: Mood | null; lx?: number; turn?: number; seed?: number; mark?: number; pic?: number; write?: number; lines?: number; fy?: number}> = ({
  t, x, y, w, open = 1, a = 0, fy = 1, cover = 'url(#pPlum)', face = null, lx = 0, turn = 0, seed = 1, mark = -1, pic = -1, write = 1, lines = 9,
}) => {
  const h = w * 0.66,
    ow = w * 0.48; // a closed book is a bit less than half an open one
  if (open < 0.5) {
    const sx = cl(1 - open * 2 * 0.9, 0.08, 1);
    return (
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(1 ${fy})`} strokeLinejoin="round">
        <ellipse cy={4} rx={ow * 0.62} ry={w * 0.035} fill="#2a0f04" opacity=".3" />
        <g transform={`scale(${sx} 1)`}>
          <path d={`M${-ow / 2 + ow * 0.08} ${-h * 0.06}h${ow * 0.94}v${-h * 0.94}h${-ow * 0.94}Z`} fill="#fff3d6" stroke={INKY} strokeWidth={w * 0.008} />
          <rect x={-ow / 2} y={-h} width={ow * 0.94} height={h * 0.97} rx={w * 0.02} fill={cover} stroke={INKY} strokeWidth={w * 0.012} />
          <rect x={-ow / 2} y={-h} width={ow * 0.12} height={h * 0.97} rx={w * 0.02} fill="#000" opacity=".18" />
          <rect x={-ow / 2 + ow * 0.2} y={-h * 0.88} width={ow * 0.62} height={h * 0.73} rx={w * 0.012} fill="none" stroke="url(#pGold)" strokeWidth={w * 0.012} />
          {[[-0.5, -1], [0.44, -1], [-0.5, -0.03], [0.44, -0.03]].map(([px, py], i) => (
            <path key={i} d={`M${px * ow + (px < 0 ? 0 : -ow * 0.08)} ${py * h + (py < -0.5 ? 0 : -h * 0.11)}h${ow * 0.14}l${-ow * 0.14} ${h * 0.11}Z`} fill="url(#pGold)" stroke={INKY} strokeWidth={w * 0.005} transform={`translate(${px < 0 ? 0 : ow * 0.08} 0)`} />
          ))}
          <rect x={ow * 0.36} y={-h * 0.58} width={ow * 0.16} height={h * 0.14} rx={w * 0.01} fill="url(#pGold)" stroke={INKY} strokeWidth={w * 0.006} />
          <path d={`M${-ow * 0.32} ${-h * 0.93}Q${-ow * 0.1} ${-h * 0.97} ${ow * 0.3} ${-h * 0.93}`} stroke="#fff" strokeWidth={w * 0.012} opacity=".35" fill="none" strokeLinecap="round" />
          {face && (
            <g transform={`translate(${ow * 0.03} ${-h * 0.52})`}>
              <Face t={t} r={ow * 0.48} mood={face} lx={lx} skin="#8a3058" ink="#2a0a18" seed={seed} gap={0.3} />
            </g>
          )}
        </g>
      </g>
    );
  }
  const o = cl((open - 0.5) * 2),
    W = w * mix(0.55, 1, o),
    sag = h * 0.07,
    tq = turn;
  const leftD = `M0 ${-sag}Q${-W * 0.25} ${-sag - h * 0.05} ${-W / 2} ${-h * 0.03}V${-h}Q${-W * 0.25} ${-h - h * 0.06} 0 ${-h + sag * 0.4}Z`,
    rightD = `M0 ${-sag}Q${W * 0.25} ${-sag - h * 0.05} ${W / 2} ${-h * 0.03}V${-h}Q${W * 0.25} ${-h - h * 0.06} 0 ${-h + sag * 0.4}Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(1 ${fy})`} strokeLinejoin="round">
      <ellipse cy={4} rx={W * 0.55} ry={w * 0.04} fill="#2a0f04" opacity=".3" />
      <path d={`M${-W / 2 - w * 0.02} ${h * 0.02}L${-W / 2 - w * 0.02} ${-h - h * 0.02}Q0 ${-h - h * 0.08} ${W / 2 + w * 0.02} ${-h - h * 0.02}V${h * 0.02}Q0 ${-sag * 0.3} ${-W / 2 - w * 0.02} ${h * 0.02}Z`} fill={cover} stroke={INKY} strokeWidth={w * 0.011} />
      {[0.012, 0.024].map((d, i) => (
        <g key={i} transform={`translate(0 ${-d * w * 0.6})`}>
          <path d={leftD} fill="#efe0bf" stroke={INKY} strokeWidth={w * 0.004} opacity={0.9} />
          <path d={rightD} fill="#efe0bf" stroke={INKY} strokeWidth={w * 0.004} opacity={0.9} />
        </g>
      ))}
      <g transform={`translate(0 ${-w * 0.03})`}>
        <path d={leftD} fill="url(#pPage)" stroke={INKY} strokeWidth={w * 0.007} />
        <path d={rightD} fill="url(#pPageR)" stroke={INKY} strokeWidth={w * 0.007} />
        <g opacity={o}>
          <Lines x={-W / 2 + W * 0.07} y={-h * 0.92} w={W * 0.36} h={h * 0.8} n={lines} seed={seed} pic={pic} show={write} />
          <Lines x={W * 0.07} y={-h * 0.92} w={W * 0.36} h={h * 0.8} n={lines} seed={seed + 40} mark={mark} show={cl(write * 2 - 1)} />
        </g>
        <path d={`M0 ${-sag}V${-h + sag * 0.4}`} stroke="#b89c6c" strokeWidth={w * 0.008} />
        {tq > 0 && tq < 1 && (
          <g transform={`scale(${Math.cos(tq * Math.PI)} 1)`}>
            <path d={rightD} fill={tq < 0.5 ? 'url(#pPageR)' : 'url(#pPage)'} stroke={INKY} strokeWidth={w * 0.007} />
            <path d={rightD} fill="#c9a66a" opacity={0.25 * Math.sin(tq * Math.PI)} />
          </g>
        )}
        {/* a ribbon marker */}
        <path d={`M${W * 0.05} ${-sag}q${w * 0.02} ${h * 0.12} ${-w * 0.004} ${h * 0.22 + sn(t, 2.4, seed) * h * 0.01}l${w * 0.016} ${-h * 0.03}l${w * 0.012} ${h * 0.03}q${w * 0.01} ${-h * 0.1} ${-w * 0.004} ${-h * 0.2}`} fill="#d9472b" stroke={INKY} strokeWidth={w * 0.004} />
      </g>
    </g>
  );
};
/** a book flying like a bird: covers flap; it is about w wide with wings out */
export const FlyBook: React.FC<{t: number; x: number; y: number; w: number; seed?: number; a?: number; cover?: string; mood?: 'cross' | 'smug' | null}> = ({t, x, y, w, seed = 0, a = 0, cover, mood = null}) => {
  const f = Math.sin(t * (17 + rnd(seed) * 5) + seed * 3),
    c = cover || COVERS[Math.floor(rnd(seed * 1.7) * COVERS.length)],
    lift = f * 0.55 + 0.25,
    h = w * 0.36;
  const wing = (d: number) => (
    <g transform={`scale(${d} 1)`}>
      <g transform={`skewY(${-lift * 38})`}>
        <path d={`M0 ${-h / 2}H${w * 0.48}V${h / 2}H0Z`} fill={c} stroke={INKY} strokeWidth={w * 0.025} strokeLinejoin="round" />
        <path d={`M${w * 0.06} ${-h / 2 + w * 0.04}H${w * 0.44}`} stroke="url(#pGold)" strokeWidth={w * 0.03} />
      </g>
      <g transform={`skewY(${-lift * 24})`}>
        <path d={`M0 ${-h / 2 + w * 0.02}H${w * 0.4}V${h / 2 - w * 0.03}H0Z`} fill="#fff6e0" stroke={INKY} strokeWidth={w * 0.015} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={w * 0.07} y={-h / 4 + i * h * 0.2} width={w * 0.26} height={w * 0.022} rx={2} fill="#7a6450" opacity=".5" />
        ))}
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + f * w * 0.04}) rotate(${a})`}>
      {wing(-1)}
      {wing(1)}
      <rect x={-w * 0.03} y={-h / 2 - w * 0.02} width={w * 0.06} height={h + w * 0.04} rx={w * 0.02} fill={c} stroke={INKY} strokeWidth={w * 0.02} />
      {mood && (
        <g transform={`translate(0 ${-h * 0.05})`}>
          {[-1, 1].map((d) => (
            <g key={d}>
              <circle cx={d * w * 0.11} cy={0} r={w * 0.05} fill="#fff" stroke={INKY} strokeWidth={w * 0.012} />
              <circle cx={d * w * 0.11 + w * 0.012} cy={w * 0.005} r={w * 0.024} fill={INKY} />
              <path d={`M${d * w * 0.04} ${-w * 0.06}L${d * w * 0.18} ${mood === 'cross' ? -w * 0.1 : -w * 0.075}`} stroke={INKY} strokeWidth={w * 0.022} strokeLinecap="round" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/* ---- a woodcut picture for ballad sheets: chunky shapes, no letters ---- */
export const Woodcut: React.FC<{x: number; y: number; w: number; kind: number}> = ({x, y, w, kind}) => {
  const k = w / 200,
    s = {stroke: '#2a1a10', strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-100} y={-70} width={200} height={140} fill="#fff8e6" stroke="#2a1a10" strokeWidth={6} />
      {kind % 4 === 0 && (
        // a knight and a dragon
        <g {...s} fill="none">
          <path d="M-70 50Q-60 0 -40 -10M-40 -10l-8 -26h16zM-40 -10L-10 -40" />
          <path d="M20 40Q30 -10 70 -20Q80 -40 60 -45M70 -20l18 4M40 10l-12 -20l20 6l4 -20l12 18" />
          <path d="M-90 58H90" />
        </g>
      )}
      {kind % 4 === 1 && (
        // a ship on waves
        <g {...s} fill="none">
          <path d="M-60 20H60L40 40H-40ZM0 20V-50L45 10ZM-4 -40L-40 14" />
          <path d="M-90 52q15 -10 30 0t30 0t30 0t30 0t30 0t30 0" />
        </g>
      )}
      {kind % 4 === 2 && (
        // a sun over a castle
        <g {...s} fill="none">
          <circle cx={50} cy={-30} r={18} />
          <path d="M50 -58v-8M78 -30h8M70 -50l6 -6M30 -50l-6 -6" />
          <path d="M-70 55V0h12v-12h12V0h20v-12h12V0h12V55M-44 55V30a10 10 0 0 1 20 0V55" />
        </g>
      )}
      {kind % 4 === 3 && (
        // two dancers
        <g {...s} fill="none">
          <circle cx={-30} cy={-38} r={10} />
          <circle cx={30} cy={-38} r={10} />
          <path d="M-30 -28V10L-46 50M-30 10L-14 50M-30 -14L0 -24L30 -14M30 -28V10L14 50M30 10L46 50M-30 -14L-54 -34M30 -14L54 -34" />
        </g>
      )}
    </g>
  );
};
/** a loose printed sheet, centred. ticks = the ninety-five marks of the theses (marks only, no words) */
export const Sheet: React.FC<{x: number; y: number; w: number; a?: number; pic?: number; ticks?: number; lines?: number; ink?: number; seed?: number; curl?: number}> = ({x, y, w, a = 0, pic = -1, ticks = 0, lines = 8, ink = 1, seed = 0, curl = 0}) => {
  const h = w * 1.35;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <rect x={-w / 2 + w * 0.04} y={-h / 2 + w * 0.05} width={w} height={h} fill="#2a0f04" opacity=".18" />
      <path d={`M${-w / 2} ${-h / 2}H${w / 2}V${h / 2 - curl * w * 0.2}Q${w / 2 - curl * w * 0.1} ${h / 2} ${w / 2 - curl * w * 0.25} ${h / 2}H${-w / 2}Z`} fill="url(#pParch)" stroke={INKY} strokeWidth={Math.max(1.5, w * 0.012)} strokeLinejoin="round" />
      <g opacity={ink}>
        {pic >= 0 && <Woodcut x={0} y={-h * 0.18} w={w * 0.78} kind={pic} />}
        {ticks > 0 &&
          [...Array(Math.min(95, ticks))].map((_, i) => {
            const c = i % 5,
              r = Math.floor(i / 5);
            return <path key={i} d={`M${-w * 0.38 + c * w * 0.16} ${-h * 0.43 + r * h * 0.046}h${w * 0.11}`} stroke="#3a2a20" strokeWidth={Math.max(1, w * 0.018)} strokeLinecap="round" />;
          })}
        {ticks === 0 &&
          [...Array(lines)].map((_, i) => {
            const top = pic >= 0 ? h * 0.12 : -h * 0.4;
            return <rect key={i} x={-w * 0.38} y={top + i * h * 0.075} width={w * (0.6 + 0.16 * rnd(seed + i))} height={w * 0.028} rx={1} fill="#4a3a30" opacity=".6" />;
          })}
      </g>
    </g>
  );
};

/* ---- the crowd: townsfolk seen from behind, in their best clothes ---- */
const CLOTH = ['#6e2346', '#d9472b', '#2f5aa8', '#2f7a5a', '#b5782a', '#8a3f9c', '#c23a5a', '#3d6f9e', '#e08a2a'];
const HAIR = ['#3b2416', '#1f1410', '#6b3f1e', '#a0632c', '#2a1a12', '#d8c7a8'];
export type FolkOpts = {lean?: number; hop?: number; look?: number; book?: number; q?: number; bob?: number; sway?: number; o?: number; cover?: string};
/** one listener, from behind. x,y = middle of the bottom of the shoulders; s = scale (1 is about 230 px wide) */
export const Folk: React.FC<{t: number; x: number; y: number; s?: number; seed?: number} & FolkOpts> = ({t, x, y, s = 1, seed = 0, lean = 0, hop = 0, look = 0, book = 0, q = 0, bob = 1, sway = 1, o = 1, cover}) => {
  if (o <= 0 || s <= 0) return null;
  const c = CLOTH[Math.floor(rnd(seed * 1.31) * CLOTH.length)],
    hair = HAIR[Math.floor(rnd(seed * 2.7) * HAIR.length)],
    hat = Math.floor(rnd(seed * 4.1) * 7),
    w = 0.85 + rnd(seed * 5.3) * 0.3,
    hh = 1 + (rnd(seed * 6.1) - 0.5) * 0.14,
    br = sn(t, 3 + rnd(seed) * 1.5, rnd(seed * 2)) * 2 * bob,
    sw = sn(t, 4.4 + rnd(seed * 3), rnd(seed * 9)) * 2.5 * sway,
    down = book * 14,
    hx = look * 6;
  return (
    <g opacity={o} transform={`translate(${x} ${y - hop}) scale(${s}) rotate(${sw - lean * 16}) `}>
      {/* the shoulders */}
      <path d={`M${-115 * w} 0Q${-118 * w} -96 ${-62 * w} -118Q-30 -128 0 -128Q30 -128 ${62 * w} -118Q${118 * w} -96 ${115 * w} 0Z`} fill={c} stroke={INKY} strokeWidth={4} />
      <path d={`M${-100 * w} -10Q${-104 * w} -86 ${-58 * w} -106`} stroke="#fff" strokeWidth={10} opacity=".18" fill="none" strokeLinecap="round" />
      <path d={`M${60 * w} -110Q${108 * w} -90 ${110 * w} -8`} stroke="#000" strokeWidth={22} opacity=".14" fill="none" strokeLinecap="round" />
      {rnd(seed * 8.3) > 0.5 && <path d="M-40 -124Q0 -108 40 -124" stroke="#fff4dc" strokeWidth={9} fill="none" strokeLinecap="round" />}
      {book > 0 && (
        <g opacity={cl(book * 2)} transform={`translate(${(rnd(seed * 6.6) > 0.5 ? 1 : -1) * 62} ${-112 - book * 8})`}>
          {/* an open book held up in front, seen over the shoulder */}
          <Book t={t} x={0} y={0} w={150} open={1} fy={0.62} a={(rnd(seed * 6.6) > 0.5 ? 1 : -1) * 7} cover={cover || COVERS[Math.floor(rnd(seed * 3.9) * COVERS.length)]} seed={Math.floor(seed * 3) % 50} lines={6} />
        </g>
      )}
      {/* the head */}
      <g transform={`translate(${hx} ${-178 * hh + br + down}) rotate(${look * 8 + lean * -6})`}>
        {look !== 0 && <path d={`M${look * 52} -4q${look * 18} 6 ${look * 2} 18`} fill="#e8a882" stroke={INKY} strokeWidth={3.5} />}
        <ellipse rx={58} ry={64} fill={hair} stroke={INKY} strokeWidth={4} />
        <ellipse cx={-56} cy={4} rx={9} ry={14} fill="#e8a882" stroke={INKY} strokeWidth={3} opacity={Math.abs(look) > 0.4 && look > 0 ? 0 : 1} />
        <ellipse cx={56} cy={4} rx={9} ry={14} fill="#e8a882" stroke={INKY} strokeWidth={3} opacity={Math.abs(look) > 0.4 && look < 0 ? 0 : 1} />
        <path d="M-30 -40Q0 -56 30 -40" stroke="#fff" strokeWidth={8} opacity=".2" fill="none" strokeLinecap="round" />
        {hat === 0 && (
          <g stroke={INKY} strokeWidth={4} strokeLinejoin="round">
            <ellipse cy={-40} rx={78} ry={22} fill={mixc(c, '#000000', 0.15)} />
            <path d="M-56 -46Q-50 -96 4 -94Q58 -92 58 -46Z" fill={c} />
            <path d="M30 -84q40 -40 66 -30q-26 4 -50 40" fill="#fff4dc" />
          </g>
        )}
        {hat === 1 && <path d="M-62 30Q-70 -70 0 -74Q70 -70 62 30Q30 10 0 12Q-30 10 -62 30Z" fill={c} stroke={INKY} strokeWidth={4} />}
        {hat === 2 && (
          <g stroke={INKY} strokeWidth={4}>
            <path d="M-62 24Q-66 -66 0 -70Q66 -66 62 24Q54 70 34 80H-34Q-54 70 -62 24Z" fill={mixc(c, '#ffffff', 0.3)} />
            <path d="M0 -68V76M-40 40Q0 56 40 40" fill="none" stroke={mixc(c, '#000000', 0.25)} strokeWidth={4} />
          </g>
        )}
        {hat === 3 && (
          <g stroke={INKY} strokeWidth={4}>
            <path d="M-58 -16Q-60 -76 0 -78Q60 -76 58 -16Q30 -32 0 -30Q-30 -32 -58 -16Z" fill={mixc(c, '#ffffff', 0.15)} />
            <circle cy={-78} r={10} fill="url(#pGold)" />
          </g>
        )}
        {hat === 4 && <ellipse cy={-8} rx={30} ry={22} fill={hair} stroke={INKY} strokeWidth={4} transform="translate(0 -52)" />}
        {hat === 5 && <path d="M-40 40q-6 40 6 70q10 10 16 -6q-6 -30 -2 -60" fill={hair} stroke={INKY} strokeWidth={4} />}
      </g>
      {q > 0 && (
        <g transform={`translate(${hx + 30} ${-290 * hh - q * 20 + sn(t, 1.3, rnd(seed)) * 5}) scale(${back(cl(q))}) rotate(${sn(t, 2, rnd(seed)) * 10})`}>
          <text textAnchor="middle" y={40} fontSize={150} fontWeight={800} fontFamily={fontFamily} fill={SAFF} stroke={INKY} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">
            ?
          </text>
        </g>
      )}
    </g>
  );
};
/** rows of listeners filling the bottom of the screen. row 0 is the farthest. f(i, row) can change each one */
export const Audience: React.FC<{t: number; rows?: {y: number; s: number; n: number; x0: number; x1: number}[]; f?: (i: number, row: number, x: number) => FolkOpts; seed?: number}> = ({t, rows, f, seed = 0}) => (
  <g>
    {(rows || []).map((r, ri) => (
      <g key={ri}>
        {[...Array(r.n)].map((_, i) => {
          const x = mix(r.x0, r.x1, r.n === 1 ? 0.5 : i / (r.n - 1)) + (rnd(i * 3.3 + ri * 7 + seed) - 0.5) * 40 * r.s;
          return <Folk key={i} t={t} x={x} y={r.y + (rnd(i * 1.9 + ri) - 0.5) * 16 * r.s} s={r.s * (0.92 + rnd(i * 2.2 + ri * 5 + seed) * 0.16)} seed={i * 7.7 + ri * 31 + seed} {...(f ? f(i, ri, x) : {})} />;
        })}
      </g>
    ))}
  </g>
);

/* ---- speech and thought ---- */
export type Tale = 'knight' | 'dragon' | 'princess' | 'monster' | 'fish' | 'note' | 'dots';
/** a little drawing of what a voice is saying */
export const TaleIcon: React.FC<{t: number; kind: Tale; s?: number}> = ({t, kind, s = 1}) => {
  const st = {stroke: INKY, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  return (
    <g transform={`scale(${s})`} {...st}>
      {kind === 'knight' && (
        <g>
          <path d="M-46 50V-10Q-46 -60 0 -62Q46 -60 46 -10V50Z" fill="url(#pIron)" />
          <path d="M-46 4H46M-30 20H30M-30 34H30" strokeWidth={6} fill="none" />
          <path d="M0 -62Q30 -96 66 -80Q40 -74 20 -56" fill="#d9472b" />
          <path d="M58 60L80 -70M70 -50h22" stroke="#7a8a94" strokeWidth={10} fill="none" />
        </g>
      )}
      {kind === 'dragon' && (
        <g>
          <path d="M-70 40Q-70 -30 -10 -40L20 -64L24 -36Q70 -30 78 0Q60 14 30 10Q30 34 -10 46Z" fill="#4caf6a" />
          <path d="M-6 -40L-20 -72L4 -50M20 -64l10 -20" fill="#2f7a4a" />
          <circle cx={30} cy={-18} r={8} fill="#fff" />
          <circle cx={33} cy={-18} r={4} fill={INKY} stroke="none" />
          <path d="M44 4L56 -4L62 6" fill="#fff" strokeWidth={3} />
          <path d={`M80 0Q${120 + sn(t, 0.2) * 8} -20 ${150 + sn(t, 0.17) * 10} 6Q120 10 ${150 + sn(t, 0.23) * 8} 30Q110 24 80 8Z`} fill="#ff9a2a" />
          <path d="M84 4Q110 -4 126 8Q108 12 84 8" fill="#ffe46a" stroke="none" />
        </g>
      )}
      {kind === 'princess' && (
        <g transform="scale(1.05)">
          <path d="M-40 10L-46 -40L-20 -14L0 -50L20 -14L46 -40L40 10Z" fill="url(#pGold)" />
          <circle cy={-50} r={8} fill="#ff6a9a" />
          <circle cx={-46} cy={-40} r={6} fill="#6ad0ff" />
          <circle cx={46} cy={-40} r={6} fill="#6ad0ff" />
          <path d="M-30 40Q0 60 30 40" fill="none" stroke="#ff6a9a" strokeWidth={8} />
        </g>
      )}
      {kind === 'monster' && (
        <g>
          <path d={`M-90 40q20 -30 40 0t40 0t40 0t40 0`} stroke="#3a8fd0" strokeWidth={9} fill="none" />
          <path d={`M-60 30Q-64 -20 -30 -14Q-20 -60 20 -64Q60 -64 66 -30Q86 -20 70 -6Q50 -10 40 -26Q30 0 30 30`} fill="#7b5ad6" />
          <path d="M-20 30Q-30 0 -10 4Q0 30 -6 34" fill="#7b5ad6" />
          <circle cx={36} cy={-44} r={10} fill="#fff" />
          <circle cx={39} cy={-44} r={5} fill={INKY} stroke="none" />
          <path d="M50 -20l6 -10l6 12l6 -10" fill="#fff" strokeWidth={3} />
          <path d="M-4 -60l-10 -20l20 8l4 -20l10 18" fill="#ffd23a" />
        </g>
      )}
      {kind === 'fish' && (
        <g>
          <path d="M-46 0Q-10 -34 34 0Q-10 34 -46 0ZM34 0L60 -22V22Z" fill="#9ccbe0" />
          <circle cx={-24} cy={-4} r={5} fill={INKY} stroke="none" />
        </g>
      )}
      {kind === 'note' && (
        <g>
          <path d="M-10 30V-40L30 -50V20" fill="none" strokeWidth={8} />
          <ellipse cx={-22} cy={32} rx={16} ry={12} fill={INKY} />
          <ellipse cx={18} cy={22} rx={16} ry={12} fill={INKY} />
        </g>
      )}
      {kind === 'dots' && [-30, 0, 30].map((d, i) => <circle key={d} cx={d} r={9 + 3 * Math.abs(sn(t, 0.9, i * 0.2))} fill={INKY} stroke="none" />)}
    </g>
  );
};
/** a speech bubble whose tail points at tx,ty */
export const Bubble: React.FC<{t: number; x: number; y: number; r?: number; tx: number; ty: number; kind: Tale; p?: number; c?: string; jag?: boolean}> = ({t, x, y, r = 120, tx, ty, kind, p = 1, c = '#fffaf0', jag}) => {
  if (p <= 0) return null;
  const a = Math.atan2(ty - y, tx - x),
    b1: P = [x + Math.cos(a - 0.45) * r * 0.8, y + Math.sin(a - 0.45) * r * 0.66],
    b2: P = [x + Math.cos(a + 0.45) * r * 0.8, y + Math.sin(a + 0.45) * r * 0.66];
  const edge = jag
    ? 'M' + [...Array(18)].map((_, i) => {
        const g = (i / 18) * Math.PI * 2,
          k = i % 2 ? 0.82 : 1.08;
        return `${x + Math.cos(g) * r * 1.15 * k} ${y + Math.sin(g) * r * 0.85 * k}`;
      }).join('L') + 'Z'
    : '';
  return (
    <g transform={`translate(${x} ${y}) scale(${p}) translate(${-x} ${-y})`}>
      <path d={`M${b1}L${tx} ${ty}L${b2}Z`} fill={c} stroke={INKY} strokeWidth={6} strokeLinejoin="round" />
      {jag ? <path d={edge} fill={c} stroke={INKY} strokeWidth={6} strokeLinejoin="round" /> : <ellipse cx={x} cy={y} rx={r * 1.15} ry={r * 0.85} fill={c} stroke={INKY} strokeWidth={6} />}
      <path d={`M${b1}L${b2}`} stroke={c} strokeWidth={10} />
      <ellipse cx={x - r * 0.5} cy={y - r * 0.5} rx={r * 0.3} ry={r * 0.1} fill="#fff" opacity=".7" transform={`rotate(-20 ${x - r * 0.5} ${y - r * 0.5})`} />
      <g transform={`translate(${x} ${y + sn(t, 1.2) * 3})`}>
        <TaleIcon t={t} kind={kind} s={r / 105} />
      </g>
    </g>
  );
};
/** a thought cloud rising from a head: colour c, popping when pop reaches 1 */
export const Thought: React.FC<{t: number; x: number; y: number; r: number; c: string; rise: number; pop?: number; kind?: Tale}> = ({t, x, y, r, c, rise, pop = 0, kind}) => {
  if (rise <= 0 || pop >= 1) return null;
  const Y = y - rise * r * 2.2,
    k = 1 + pop * 0.5;
  return (
    <g opacity={1 - pop}>
      {[0.25, 0.5].map((q, i) => (
        <circle key={i} cx={x + q * 12} cy={mix(y, Y, q)} r={r * (0.12 + q * 0.16) * cl(rise * 2)} fill={c} stroke={INKY} strokeWidth={3} />
      ))}
      <g transform={`translate(${x + sn(t, 2.2, r) * 6} ${Y}) scale(${cl(rise * 1.5) * k})`}>
        {[[-0.5, 0.1, 0.5], [0, -0.25, 0.6], [0.5, 0.05, 0.5], [0, 0.25, 0.55]].map(([a, b, s], i) => (
          <circle key={i} cx={a * r} cy={b * r} r={s * r} fill={c} stroke={INKY} strokeWidth={4} />
        ))}
        {[[-0.5, 0.1, 0.5], [0, -0.25, 0.6], [0.5, 0.05, 0.5], [0, 0.25, 0.55]].map(([a, b, s], i) => (
          <circle key={i} cx={a * r} cy={b * r} r={s * r - 3} fill={c} />
        ))}
        <ellipse cx={-r * 0.3} cy={-r * 0.45} rx={r * 0.22} ry={r * 0.08} fill="#fff" opacity=".6" />
        {kind && <TaleIcon t={t} kind={kind} s={r / 150} />}
      </g>
    </g>
  );
};

/* ---- money ---- */
export const CoinIcon: React.FC<{x: number; y: number; r: number; a?: number}> = ({x, y, r, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <ellipse cy={r * 0.16} rx={r} ry={r * 0.92} fill="#8a5410" stroke={INKY} strokeWidth={r * 0.1} />
    <circle r={r} fill="url(#pGold)" stroke={INKY} strokeWidth={r * 0.1} />
    <circle r={r * 0.68} fill="none" stroke="#9a5d0c" strokeWidth={r * 0.08} />
    <path d={`M${-r * 0.2} ${-r * 0.35}V${r * 0.35}M${r * 0.2} ${-r * 0.35}V${r * 0.35}`} stroke="#9a5d0c" strokeWidth={r * 0.1} strokeLinecap="round" />
    <path d={`M${-r * 0.62} ${-r * 0.3}A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.1} ${-r * 0.7}`} stroke="#fff" strokeWidth={r * 0.12} fill="none" strokeLinecap="round" opacity=".7" />
  </g>
);
/** a gold price tag hanging from a string at x,y. coins = how many coins are drawn on it */
export const PriceTag: React.FC<{t: number; x: number; y: number; s?: number; coins?: number; sw?: number; o?: number; str?: number}> = ({t, x, y, s = 1, coins = 9, sw = 1, o = 1, str = 0}) => {
  const a = sn(t, 1.9) * 7 * sw;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d={`M0 ${-str}V60`} stroke="#7a3a1a" strokeWidth={5} />
      <g transform="translate(0 60)">
        <path d="M0 0L60 40V240H-60V40Z" fill="url(#pGold)" stroke={INKY} strokeWidth={6} strokeLinejoin="round" />
        <circle cy={30} r={12} fill="#7a3a1a" stroke={INKY} strokeWidth={4} />
        {[...Array(Math.min(coins, 9))].map((_, i) => (
          <CoinIcon key={i} x={(i % 3) * 34 - 34} y={90 + Math.floor(i / 3) * 46} r={15} />
        ))}
      </g>
    </g>
  );
};

/* ---- the printing press. Everything moves from two numbers: down (the platen) and spin (the bar) ---- */
export const Press: React.FC<{x: number; y: number; s?: number; down?: number; spin?: number; sheet?: number; olive?: boolean; oil?: number; t?: number; gold?: number}> = ({x, y, s = 1, down = 0, spin = 0, sheet = 0, olive = false, oil = 0, t = 0, gold = 0}) => {
  const W = 420,
    H = 760,
    py = -470 + down * 70,
    wood = gold > 0 ? 'url(#pGold)' : 'url(#pWood)',
    st = {stroke: INKY, strokeWidth: 6, strokeLinejoin: 'round' as const};
  const bar = Math.cos(spin * Math.PI * 2),
    bz = Math.sin(spin * Math.PI * 2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
      <ellipse cy={6} rx={W * 0.75} ry={22} fill="#2a0f04" opacity=".28" stroke="none" />
      {/* posts and beams */}
      <rect x={-W / 2} y={-H} width={56} height={H} fill={wood} />
      <rect x={W / 2 - 56} y={-H} width={56} height={H} fill={wood} />
      <rect x={-W / 2 - 30} y={-H - 50} width={W + 60} height={70} rx={8} fill={wood} />
      <rect x={-W / 2 - 10} y={-H + 120} width={W + 20} height={50} rx={6} fill={wood} />
      <rect x={-W / 2 - 40} y={-40} width={W + 80} height={40} rx={6} fill={wood} />
      <path d={`M${-W / 2 + 10} ${-H + 30}V-60`} stroke="#fff" strokeWidth={8} opacity=".22" />
      {/* the screw */}
      <rect x={-22} y={-H + 20} width={44} height={py - (-H + 20) - 30} fill="url(#pIron)" />
      {[...Array(8)].map((_, i) => (
        <path key={i} d={`M-22 ${-H + 180 + i * 26 + (spin * 26) % 26}l44 -12`} stroke="#58646c" strokeWidth={4} />
      ))}
      {/* the bar that turns the screw */}
      <g transform={`translate(0 ${py - 60})`}>
        <rect x={-36} y={-20} width={72} height={40} rx={8} fill="url(#pIron)" />
        <path d={`M0 0L${bar * 220} ${bz * 26}`} stroke={INKY} strokeWidth={22} strokeLinecap="round" />
        <path d={`M0 0L${bar * 220} ${bz * 26}`} stroke="#8a5a30" strokeWidth={13} strokeLinecap="round" />
        <circle cx={bar * 220} cy={bz * 26} r={16} fill="url(#pWoodV)" />
      </g>
      {/* the platen */}
      <rect x={-W / 2 + 60} y={py - 30} width={W - 120} height={40} rx={4} fill={olive ? 'url(#pWood)' : 'url(#pIron)'} />
      {olive ? (
        <g>
          {/* a basin of olives under a heavy board */}
          <path d={`M${-W / 2 + 40} -150H${W / 2 - 40}L${W / 2 - 70} -40H${-W / 2 + 70}Z`} fill="#c7b9a0" />
          {[...Array(14)].map((_, i) => (
            <ellipse key={i} cx={-130 + (i % 7) * 43} cy={-160 - Math.floor(i / 7) * 26 + down * 40 * (i < 7 ? 0.3 : 1)} rx={22} ry={16 * (1 - down * 0.4)} fill="url(#pOlive)" strokeWidth={4} />
          ))}
          {oil > 0 && (
            <g>
              <path d={`M${W / 2 - 60} -70q30 0 34 ${20 + oil * 40}`} stroke="#d8b430" strokeWidth={14} fill="none" strokeLinecap="round" />
              <ellipse cx={W / 2 - 22} cy={-4} rx={40 * oil} ry={10 * oil} fill="#e8c840" />
              {[0, 1].map((i) => {
                const q = (t * 2.4 + i * 0.5) % 1;
                return <ellipse key={i} cx={W / 2 - 26} cy={-50 + q * 44} rx={7} ry={10} fill="#ffe46a" opacity={1 - q} strokeWidth={3} />;
              })}
            </g>
          )}
        </g>
      ) : (
        <g>
          {/* the bed with the locked page of type */}
          <rect x={-W / 2 + 50} y={-150} width={W - 100} height={30} fill="url(#pIron)" />
          <rect x={-W / 2 + 64} y={-176} width={W - 128} height={26} fill="#4a5258" />
          {[...Array(9)].map((_, i) => (
            <rect key={i} x={-W / 2 + 72 + i * 30} y={-174} width={24} height={10} fill="#9aa6ad" stroke="none" />
          ))}
          {sheet > 0 && <rect x={-W / 2 + 58} y={-186} width={(W - 116) * sheet} height={12} fill={IVORY} strokeWidth={3} />}
          <rect x={-W / 2 + 40} y={-120} width={W - 80} height={80} fill="url(#pWoodV)" />
        </g>
      )}
    </g>
  );
};
/** one metal letter: a little bar of type with a raised mark (a shape, not a real letter) */
export const Sort: React.FC<{x: number; y: number; s?: number; k?: number; a?: number; hot?: number}> = ({x, y, s = 1, k = 0, a = 0, hot = 0}) => {
  const marks = ['M-8 -30v-14h16v14', 'M-10 -44h20M0 -44v14', 'M-10 -30l10 -14l10 14', 'M-8 -44h16v14h-16z', 'M-10 -44q10 14 20 0', 'M-8 -30v-14l16 14v-14'];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <rect x={-16} y={-30} width={32} height={60} rx={3} fill={hot > 0 ? mixc('#b8c2c8', '#ffb040', hot) : 'url(#pIron)'} stroke={INKY} strokeWidth={3} />
      <rect x={-16} y={8} width={32} height={6} fill="#58646c" opacity=".6" />
      <path d={marks[k % marks.length]} stroke={INKY} strokeWidth={6} fill="none" strokeLinecap="round" />
      <rect x={-12} y={-26} width={6} height={50} rx={3} fill="#fff" opacity=".4" />
    </g>
  );
};
/** the leather ink ball on its wooden handle */
export const InkBall: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <rect x={-12} y={-170} width={24} height={120} rx={10} fill="url(#pWood)" />
    <path d="M-70 0Q-74 -60 0 -62Q74 -60 70 0Q40 14 0 14Q-40 14 -70 0Z" fill="#7a4a2a" />
    <path d="M-66 0Q-30 16 0 14Q40 14 66 0Q40 22 0 22Q-40 22 -66 0Z" fill="#1a1410" />
    <path d="M-44 -40Q-20 -54 10 -52" stroke="#fff" strokeWidth={6} opacity=".3" fill="none" strokeLinecap="round" />
  </g>
);
/** a quill pen; mood gives it a grumpy little face (Erasmus is never drawn, only his quill) */
export const Quill: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: Mood | null}> = ({t, x, y, s = 1, a = 0, mood = null}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M0 0L-8 -40Q-60 -150 -30 -300Q20 -200 14 -40Z" fill="#fffaf0" stroke={INKY} strokeWidth={5} />
    <path d="M0 0L-4 -60Q-14 -160 -30 -296" stroke="#b8a890" strokeWidth={4} fill="none" />
    {[...Array(6)].map((_, i) => (
      <path key={i} d={`M${-6 - i * 3} ${-80 - i * 34}l-26 -20`} stroke="#d8ccb4" strokeWidth={3} />
    ))}
    <path d="M-4 0L0 18L4 0Z" fill="#2a1a12" />
    {mood && (
      <g transform="translate(-12 -170) rotate(14)">
        <Face t={t} r={44} mood={mood} skin="#fffaf0" ink="#2a1a12" seed={4} gap={0.34} />
        <path d="M-26 -22L-6 -14M26 -22L6 -14" stroke="#2a1a12" strokeWidth={5} strokeLinecap="round" />
      </g>
    )}
  </g>
);
/** an hourglass: q = how much sand has run */
export const Hourglass: React.FC<{x: number; y: number; s?: number; q?: number; a?: number}> = ({x, y, s = 1, q = 0.5, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-44 -100Q-44 -30 0 0Q-44 30 -44 100H44Q44 30 0 0Q44 -30 44 -100Z" fill="#e8f6ff" fillOpacity=".7" />
    <path d={`M${-36 * (1 - q)} ${-86 + q * 70}Q0 ${-40 + q * 30} ${36 * (1 - q)} ${-86 + q * 70}Q20 -16 0 0Q-20 -16 ${-36 * (1 - q)} ${-86 + q * 70}Z`} fill="#f2c26a" stroke="none" opacity={q < 1 ? 1 : 0} />
    <path d={`M-40 94Q0 ${94 - q * 70} 40 94Z`} fill="#f2c26a" stroke="none" />
    {q < 1 && <path d="M0 0V94" stroke="#f2c26a" strokeWidth={4} />}
    <rect x={-58} y={-114} width={116} height={18} rx={6} fill="url(#pWood)" />
    <rect x={-58} y={96} width={116} height={18} rx={6} fill="url(#pWood)" />
  </g>
);
/** a wooden plaque with a big number */
export const Counter: React.FC<{x: number; y: number; s?: number; text: string; c?: string; sub?: string}> = ({x, y, s = 1, text, c = '#fff4dc', sub}) => {
  const w = Math.max(220, text.length * 52 + 70);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2 + 8} y={-58 + 10} width={w} height={116} rx={20} fill="#2a0f04" opacity=".3" />
      <rect x={-w / 2} y={-58} width={w} height={116} rx={20} fill="url(#pWoodV)" stroke={INKY} strokeWidth={6} />
      <rect x={-w / 2 + 14} y={-44} width={w - 28} height={88} rx={12} fill="#3a1a0c" />
      <text textAnchor="middle" y={28} fontFamily={fontFamily} fontWeight={800} fontSize={78} fill={c}>
        {text}
      </text>
      {sub && (
        <g transform="translate(0 92)">
          <rect x={-sub.length * 14 - 24} y={-28} width={sub.length * 28 + 48} height={56} rx={28} fill={IVORY} stroke={INKY} strokeWidth={4} />
          <text textAnchor="middle" y={13} fontFamily={fontFamily} fontWeight={800} fontSize={38} fill="#3a1a0c">
            {sub}
          </text>
        </g>
      )}
    </g>
  );
};
/** a wall calendar whose top page tears off */
export const Calendar: React.FC<{t: number; x: number; y: number; s?: number; pages: string[]; p: number}> = ({x, y, s = 1, pages, p}) => {
  const n = pages.length - 1,
    k = cl(p) * n,
    i = Math.min(n, Math.floor(k)),
    f = k - i;
  const page = (txt: string, extra?: string) => (
    <g transform={extra}>
      <rect x={-110} y={-60} width={220} height={210} rx={10} fill="#fffaf0" stroke={INKY} strokeWidth={5} />
      <text textAnchor="middle" y={80} fontFamily={fontFamily} fontWeight={800} fontSize={txt.length > 6 ? 44 : txt.length > 4 ? 50 : 78} fill="#3a1a0c">
        {txt}
      </text>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-118} y={-50} width={236} height={210} rx={12} fill="#2a0f04" opacity=".25" transform="translate(10 12)" />
      {page(pages[Math.min(n, i + 1)])}
      {i < n && page(pages[i], `translate(${f * 120} ${f * f * 500}) rotate(${f * 50})`)}
      {i >= n && page(pages[n])}
      <rect x={-118} y={-90} width={236} height={50} rx={10} fill="url(#pVerm)" stroke={INKY} strokeWidth={5} />
      {[-60, 0, 60].map((d) => (
        <circle key={d} cx={d} cy={-66} r={9} fill="#3a1a0c" />
      ))}
    </g>
  );
};
/** a name card on a little stand */
export const NameCard: React.FC<{x: number; y: number; s?: number; text: string; a?: number}> = ({x, y, s = 1, text, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M-120 0L-100 -90H100L120 0Z" fill="url(#pParch)" stroke={INKY} strokeWidth={5} strokeLinejoin="round" />
    <text textAnchor="middle" y={-28} fontFamily={fontFamily} fontWeight={800} fontSize={58} fill="#6e2346">
      {text}
    </text>
  </g>
);
/** a mill wheel, turning */
export const MillWheel: React.FC<{x: number; y: number; r: number; a: number; o?: number}> = ({x, y, r, a, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o} stroke={INKY} strokeWidth={r * 0.04} strokeLinejoin="round">
    <g transform={`rotate(${a})`}>
      {[...Array(12)].map((_, i) => (
        <g key={i} transform={`rotate(${i * 30})`}>
          <path d={`M0 0V${-r}`} stroke="#6e4a2c" strokeWidth={r * 0.06} />
          <rect x={-r * 0.06} y={-r * 1.18} width={r * 0.26} height={r * 0.26} fill="url(#pWood)" />
        </g>
      ))}
      <circle r={r} fill="none" stroke="#8a5a30" strokeWidth={r * 0.08} />
      <circle r={r * 0.55} fill="none" stroke="#8a5a30" strokeWidth={r * 0.05} />
    </g>
    <circle r={r * 0.14} fill="url(#pIron)" />
  </g>
);
/** a crowned shadow: the powerful, peeking */
export const Crowned: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 0.5}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill="#4a3a6a">
    <path d="M-80 0Q-84 -120 -40 -140Q-60 -170 -50 -200Q-30 -240 0 -240Q30 -240 50 -200Q60 -170 40 -140Q84 -120 80 0Z" />
    <path d="M-44 -232L-50 -290L-24 -262L0 -300L24 -262L50 -290L44 -232Z" />
  </g>
);

/* ---- a cog for the engine of progress ---- */
export const Cog: React.FC<{x: number; y: number; r: number; a: number; n?: number; c?: string}> = ({x, y, r, a, n = 12, c = 'url(#pGold)'}) => {
  const d =
    'M' +
    [...Array(n * 4)]
      .map((_, i) => {
        const g = (i / (n * 4)) * Math.PI * 2,
          rr = i % 4 < 2 ? r : r * 0.82;
        return `${Math.cos(g) * rr} ${Math.sin(g) * rr}`;
      })
      .join('L') +
    'Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INKY} strokeWidth={Math.max(3, r * 0.05)} strokeLinejoin="round">
      <path d={d} fill={c} />
      <circle r={r * 0.55} fill="none" stroke="#9a5d0c" strokeWidth={r * 0.08} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M0 0L${Math.cos((i * Math.PI) / 2) * r * 0.55} ${Math.sin((i * Math.PI) / 2) * r * 0.55}`} stroke="#9a5d0c" strokeWidth={r * 0.1} />
      ))}
      <circle r={r * 0.16} fill="url(#pIron)" />
      <path d={`M${-r * 0.6} ${-r * 0.5}A${r * 0.8} ${r * 0.8} 0 0 1 0 ${-r * 0.78}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" opacity=".5" strokeLinecap="round" />
    </g>
  );
};

/* ---- the places, alive ---- */
/** light that moves in every painted room: shafts from the windows, dust, flickering lamps */
export const Shafts: React.FC<{t: number; x: number; y?: number; w?: number; a?: number; n?: number; c?: string; o?: number}> = ({t, x, y = -40, w = 260, a = 28, n = 3, c = '#fff1c4', o = 0.22}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {[...Array(n)].map((_, i) => {
      const X = x + i * w * 0.8 + sn(t, 9, i * 0.3) * 20;
      return <polygon key={i} points={`${X},${y} ${X + w * 0.5},${y} ${X + w * 0.5 + Math.tan((a * Math.PI) / 180) * 1200},${y + 1200} ${X + Math.tan((a * Math.PI) / 180) * 1200 - w * 0.3},${y + 1200}`} fill={c} opacity={o * (0.75 + 0.25 * sn(t, 4.5, i * 0.4))} />;
    })}
  </g>
);
/** the lamps of the inn, in the painting's own pixels */
export const INN_LAMPS: [number, number, number][] = [
  [668, 266, 60], [1520, 175, 70], [1610, 382, 52], [1050, 420, 44], [1298, 350, 40], [1050, 110, 90], [920, 60, 40], [1180, 60, 40], [415, 520, 34], [740, 525, 34],
];
/** the inn: a painting, its lamps glowing (flick = how much they flicker; up = how bright) */
export const Inn: React.FC<{t: number; v: View; up?: number; flick?: number; d?: number; children?: any}> = ({t, v, up = 1, flick = 0.3, d = 0.6, children}) => (
  <g>
    <Place id="inn" v={v} d={d}>
      <g style={{mixBlendMode: 'screen'}}>
        {INN_LAMPS.map(([x, y, r], i) => (
          <Glow key={i} x={x} y={y} r={r * 2.6 * (0.9 + up * 0.4)} c={LAMP} o={up * (0.75 + flick * 0.25 * Math.sin(t * (13 + i * 2.3) + i) + flick * 0.12 * Math.sin(t * 31 + i * 5))} />
        ))}
      </g>
      <Shafts t={t} x={-60} y={60} w={240} a={24} n={3} o={0.16 * up} />
      {children}
    </Place>
    <Motes t={t} n={34} c="#ffe8b0" o={0.55} r={3.4} vx={8} vy={-6} />
  </g>
);
/** a parchment board with real places of Europe as pins (positions from longitude and latitude; no coastlines are drawn) */
export const CITIES: [string, number, number][] = [
  ['Mainz', 8.27, 50.0], ['Strasbourg', 7.75, 48.58], ['Cologne', 6.96, 50.94], ['Basel', 7.59, 47.56], ['Venice', 12.34, 45.44], ['Rome', 12.5, 41.9], ['Paris', 2.35, 48.86], ['Nuremberg', 11.08, 49.45], ['Florence', 11.25, 43.77], ['Lyon', 4.84, 45.76], ['Seville', -5.98, 37.39],
  ['London', -0.13, 51.5], ['Antwerp', 4.4, 51.22], ['Krakow', 19.94, 50.06], ['Lisbon', -9.14, 38.72], ['Valencia', -0.38, 39.47], ['Naples', 14.27, 40.85], ['Vienna', 16.37, 48.21], ['Leipzig', 12.37, 51.34], ['Copenhagen', 12.57, 55.68], ['Stockholm', 18.07, 59.33], ['Buda', 19.04, 47.5], ['Milan', 9.19, 45.46], ['Barcelona', 2.17, 41.39], ['Prague', 14.42, 50.08],
];
/** where a city sits on the board: an equirectangular grid, x from 12 W to 26 E, y from 62 N to 35 N */
export const cityXY = (lon: number, lat: number, w: number, h: number): P => [((lon + 12) / 38) * w - w / 2, ((62 - lat) / 27) * h - h / 2];
/** warm daylight laid over a painted room (screen blend): keeps interiors sunny. x,y = where the window is */
export const Sunny: React.FC<{x?: number; y?: number; o?: number; c?: string; id?: string}> = ({x = 0.15, y = 0.2, o = 0.3, c = '#fff1d6', id = 'sun'}) => (
  <g style={{mixBlendMode: 'screen'}} pointerEvents="none">
    <defs>
      <radialGradient id={'sn' + id} cx={x} cy={y} r="1.1">
        <stop offset="0" stopColor={c} stopOpacity={o} />
        <stop offset=".55" stopColor={c} stopOpacity={o * 0.62} />
        <stop offset="1" stopColor={c} stopOpacity={o * 0.4} />
      </radialGradient>
    </defs>
    <rect x={-50} y={-50} width={2020} height={1180} fill={`url(#sn${id})`} />
  </g>
);
