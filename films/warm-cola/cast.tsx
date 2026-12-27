// The cast, props and sets of this film. The boy and the places are painted (pictures.json); everything that fizzes, floats or swims is drawn here so it can act.
import React from 'react';
import {Eye, Glow, Pic, Spark, back, blink, cl, eio, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INKY = '#4a2413', // the dark outline of warm things
  COLD = '#1d5468', // and of cool things
  NAVY = '#17364a',
  TANG = '#ff8a1f',
  CORAL = '#f2604c',
  AQUA = '#1fa9bd';

const boy = {skin: '#c98650', brow: '#2b1d18', size: 1.22};
const PEOPLE = {
  judge: {face: [551, 206, 41], ...boy},
  stir: {face: [226, 204, 37], ...boy},
  sip: {face: [452, 190, 23], ...boy, size: 1.05, mouth: false},
  tickle: {face: [217, 180, 40], ...boy, mouth: false},
  bored: {face: [194, 208, 40], ...boy, tilt: -11},
  peer: {face: [560, 218, 25], ...boy, size: 1.05, tilt: 20},
  walk: {face: [424, 190, 23], ...boy, size: 1.05},
  rest: {face: [690, 196, 38], ...boy, tilt: 3},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'judge');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** 1 for a moment around `a`, then gone: hops, flashes, knocks */
export const bump = (t: number, a: number, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));

const G: React.FC<{id: string; s: [number, string, number?][]; v?: boolean}> = ({id, s, v}) =>
  v ? (
    <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
      {s.map(([o, c, a = 1]) => <stop key={o} offset={o} stopColor={c} stopOpacity={a} />)}
    </linearGradient>
  ) : (
    <radialGradient id={id} cx=".36" cy=".28" r=".85">
      {s.map(([o, c, a = 1]) => <stop key={o} offset={o} stopColor={c} stopOpacity={a} />)}
    </radialGradient>
  );
const GLASS = 'M-105 -330L-80 -16Q-78 0 -62 0H62Q78 0 80 -16L105 -330Z',
  INNER = 'M-95 -330L-71 -30Q-70 -20 -60 -20H60Q70 -20 71 -30L95 -330Z';
/** colours that shade everything; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <G id="cFizz" v s={[[0, '#ffd44a'], [0.35, '#ffa726'], [1, '#f26a10']]} />
    <G id="cFlat" v s={[[0, '#f7bf62'], [0.35, '#ee9c43'], [1, '#d9742c']]} />
    <G id="cWater" v s={[[0, '#d9f7ff', 0.75], [1, '#8fdcf0', 0.85]]} />
    <G id="cTea" v s={[[0, '#ffc15e'], [1, '#c9661e']]} />
    <G id="cHot" v s={[[0, '#ffffff', 0.95], [1, '#ffffff', 0.2]]} />
    <G id="cGas" s={[[0, '#e5d8ff'], [0.4, '#a487ff'], [1, '#6a43da']]} />
    <G id="cOxy" s={[[0, '#d6efff'], [0.4, '#4aa5ff'], [1, '#1c62d8']]} />
    <G id="cCoral" v s={[[0, '#ff9d86'], [0.4, '#f2604c'], [1, '#c93d33']]} />
    <G id="cAqua" v s={[[0, '#7fe6ee'], [0.4, '#2cb6c8'], [1, '#13839a']]} />
    <G id="cGold" v s={[[0, '#fff0a0'], [0.45, '#ffcb35'], [1, '#e8920c']]} />
    <G id="cSteel" v s={[[0, '#ffffff'], [0.5, '#c9d9e2'], [1, '#8fa8b6']]} />
    <G id="cWhite" v s={[[0, '#ffffff'], [1, '#dbe9f2']]} />
    <G id="cHost" v s={[[0, '#e6fbff', 0.96], [0.45, '#84dcf2', 0.94], [1, '#3aaed4', 0.92]]} />
    <G id="cFish" v s={[[0, '#ff7a1c'], [0.45, '#ff9f2e'], [0.75, '#ffc65a'], [1, '#fff0c4']]} />
    <G id="cFin" v s={[[0, '#ff8a3c'], [1, '#ffc27a']]} />
    <G id="cTank" v s={[[0, '#d8f7fb', 0.8], [0.6, '#8fe0e8', 0.82], [1, '#6accda', 0.88]]} />
    <G id="cSand" v s={[[0, '#fffaf0'], [1, '#f0dcc0']]} />
    <G id="cSun" s={[[0, '#fffbe0'], [0.5, '#ffe15a'], [1, '#ffb01f']]} />
    <G id="cTable" v s={[[0, '#f4efe9'], [0.25, '#fffdf9'], [1, '#e8eef4']]} />
    <G id="cIce" v s={[[0, '#ffffff', 0.98], [1, '#b7e8f7', 0.92]]} />
    <linearGradient id="cPole" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff" />
      <stop offset="1" stopColor="#c3d0da" />
    </linearGradient>
    <clipPath id="kGlass">
      <path d={INNER} />
    </clipPath>
    <clipPath id="kMug">
      <path d="M-132 -250L-122 -30Q-120 -16 -106 -16H106Q120 -16 122 -30L132 -250Z" />
    </clipPath>
    <clipPath id="kTank">
      <rect x={-330} y={-410} width={660} height={398} rx={14} />
    </clipPath>
  </defs>
);

/* ---- faces for drawn things: ringed eyes, half lids, brows, a mouth ---- */
export const Mien: React.FC<{t: number; r: number; gap?: number; mood?: Mood; lx?: number; ly?: number; skin: string; ink: string; seed?: number; shut?: number}> = ({t, r, gap = 0.2, mood = 'calm', lx = 0, ly = 0, skin, ink, seed = 0, shut = 0}) => {
  const sh = mood === 'shock',
    sl = mood === 'sly',
    wo = mood === 'worry',
    so = mood === 'sour',
    la = mood === 'laugh',
    e = r * (sh ? 0.15 : 0.128),
    lid = sl ? 0.36 : so ? 0.5 : 0,
    closed = la ? 1 : Math.max(shut, blink(t, seed)),
    top = -r * 0.07 - e * (sh ? 2 : 1.7),
    inn = sl ? e * 0.2 : wo ? -e * 0.42 : 0; // how far the inner end of a brow drops
  return (
    <g stroke="none">
      {[-1, 1].map((d) => (
        <g key={d}>
          {closed < 0.9 && <ellipse cx={d * r * gap} cy={-r * 0.07} rx={e * 1.17} ry={e * 1.32} fill={ink} />}
          <Eye x={d * r * gap} y={-r * 0.07} r={e} ry={e * 1.15} lx={lx} ly={ly} lid={lid} p={sh ? 0.34 : 0.55} skin={skin} w="#fff" pc={ink} line={ink} closed={closed} happy={la} />
          {lid > 0 && closed < 0.9 && <path d={`M${d * r * gap - e} ${-r * 0.07 - e * 1.15 + 2.3 * e * lid}h${2 * e}`} stroke={ink} strokeWidth={r * 0.032} />}
          {(sh || sl || wo) && <path d={`M${d * r * gap - e} ${top + d * inn}L${d * r * gap + e} ${top - d * inn}`} stroke={ink} strokeWidth={r * 0.045} strokeLinecap="round" />}
        </g>
      ))}
      {la || mood === 'happy2' ? (
        <g>
          <path d={`M${-r * 0.17} ${r * 0.17}Q0 ${r * 0.23} ${r * 0.17} ${r * 0.17}Q${r * 0.15} ${r * 0.4} 0 ${r * 0.4}Q${-r * 0.15} ${r * 0.4} ${-r * 0.17} ${r * 0.17}Z`} fill="#7a1f2b" stroke={ink} strokeWidth={r * 0.03} strokeLinejoin="round" />
          <path d={`M${-r * 0.08} ${r * 0.36}Q0 ${r * 0.27} ${r * 0.08} ${r * 0.36}Q0 ${r * 0.4} ${-r * 0.08} ${r * 0.36}Z`} fill="#ff8a7a" />
        </g>
      ) : sh ? (
        <ellipse cy={r * 0.3} rx={r * 0.07} ry={r * 0.1} fill={ink} />
      ) : (
        <path d={`M${-r * 0.13} ${r * (wo ? 0.32 : so ? 0.26 : 0.22)}Q0 ${r * (wo ? 0.2 : so ? 0.26 : 0.34)} ${r * 0.13} ${r * (wo ? 0.32 : so ? 0.26 : sl ? 0.17 : 0.22)}`} stroke={ink} strokeWidth={r * 0.042} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

/* ---- arms with gloves, for anything that needs to act ---- */
export const Arm: React.FC<{a: P; b: P; bend?: number; w?: number; c?: string; ink?: string; open?: boolean}> = ({a, b, bend = 30, w = 13, c = '#fff', ink = INKY, open}) => {
  const mx = (a[0] + b[0]) / 2,
    my = (a[1] + b[1]) / 2,
    L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
    cx = mx - ((b[1] - a[1]) / L) * bend,
    cy = my + ((b[0] - a[0]) / L) * bend,
    g = (Math.atan2(b[1] - cy, b[0] - cx) * 180) / Math.PI,
    r = w * 1.25;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${a[0]} ${a[1]}Q${cx} ${cy} ${b[0]} ${b[1]}`} stroke={ink} strokeWidth={w} fill="none" />
      <path d={`M${a[0]} ${a[1]}Q${cx} ${cy} ${b[0]} ${b[1]}`} stroke={c} strokeWidth={w * 0.5} fill="none" />
      <g transform={`translate(${b[0]} ${b[1]}) rotate(${g})`} fill="#fff" stroke={ink} strokeWidth={w * 0.28}>
        {open ? (
          [-34, -4, 26].map((q) => <rect key={q} x={r * 0.4} y={-r * 0.3} width={r * 1.15} height={r * 0.6} rx={r * 0.3} transform={`rotate(${q})`} />)
        ) : null}
        <ellipse cx={r * 0.25} rx={r} ry={r * 0.92} />
        <rect x={-r * 0.1} y={-r * 1.45} width={r * 0.6} height={r} rx={r * 0.3} transform="rotate(14)" />
        <rect x={-r * 0.95} y={-r * 0.75} width={r * 0.42} height={r * 1.5} rx={r * 0.2} />
      </g>
    </g>
  );
};

/* ---- the two rivals, and a plain glass of water ---- */
const width = (y: number) => mix(80, 105, cl(-y / 330)); // half width of the glass at height y
export type Drink = {
  t: number; x: number; y: number; s?: number; a?: number; sq?: number;
  who: 'warm' | 'cold' | 'water';
  /** 0 empty, 1 full */ level?: number;
  /** how hard it bubbles, 0 to 1 */ fizz?: number;
  mood?: Mood; lx?: number; ly?: number; shut?: number; face?: boolean;
  /** where the hands are, in the glass's own coordinates */ hl?: P | null; hr?: P | null; bl?: number; br?: number; open?: boolean;
  straw?: boolean; band?: boolean; slice?: boolean; wet?: number; swirl?: number; children?: any;
};
export const Glass: React.FC<Drink> = ({t, x, y, s = 1, a = 0, sq = 0, who, level = 1, fizz = 0, mood = 'calm', lx = 0, ly = 0, shut, face = true, hl, hr, bl = 26, br = -26, open, straw = true, band = true, slice = true, wet = who === 'cold' ? 1 : 0, swirl = 0, children}) => {
  const water = who === 'water',
    top = mix(-24, -292, level),
    W = width(top) - 9,
    ink = water ? COLD : INKY,
    seed = who === 'warm' ? 5 : 40,
    n = Math.round(6 + fizz * 54),
    team = who === 'warm' ? 'url(#cCoral)' : 'url(#cAqua)',
    dull = who === 'warm' && fizz < 0.06 && level > 0.5,
    wob = sn(t, 1.3, seed) * (1.5 + fizz * 5 + swirl * 6);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.14)} ${s * (1 - sq * 0.16)})`} strokeLinejoin="round">
      {/* the light it throws on the table */}
      <ellipse cx={26} cy={4} rx={128} ry={17} fill="#5b6f9a" opacity={0.26} />
      {!water && level > 0.05 && <ellipse cx={44} cy={6} rx={96 * level} ry={11} fill="#ffb347" opacity={0.75} />}
      {straw && !water && (
        <g transform="rotate(13 0 -40)">
          <rect x={16} y={-468} width={20} height={300} rx={8} fill="#fff" stroke={ink} strokeWidth={4} />
          {[...Array(9)].map((_, i) => (
            <path key={i} d={`M18 ${-456 + i * 32}l16 -10v14l-16 10z`} fill={who === 'warm' ? CORAL : AQUA} />
          ))}
        </g>
      )}
      <path d={GLASS} fill="#fff" opacity={0.32} />
      <g clipPath="url(#kGlass)">
        {level > 0.01 && (
          <g>
            <path d={`M-120 ${top + wob}Q-50 ${top - 8 - wob} 0 ${top}T120 ${top - wob}V10H-120Z`} fill={water ? 'url(#cWater)' : dull ? 'url(#cFlat)' : 'url(#cFizz)'} />
            {!water && !dull && (
              <>
                <Glow x={-10} y={-110} r={150} c="#ffe27a" o={0.75} />
                <path d="M54 -24L74 -300H96V-20Z" fill="#d94f0a" opacity={0.3} />
              </>
            )}
            {children}
            {[...Array(n)].map((_, i) => {
              if (i >= 6 && i > n) return null;
              const sp = 0.16 + rnd(i * 3.1 + seed) * 0.3 + fizz * 0.34,
                q = (t * sp + rnd(i * 7.7 + seed)) % 1,
                yy = mix(-26, top + 4, q),
                w = width(yy) - 16,
                r = (2.4 + rnd(i * 5.3) * 5.4) * (0.5 + q * 0.7);
              if (water ? i > 3 : fizz < 0.02) return null;
              return (
                <g key={i} opacity={water ? 0.6 : 1}>
                  <circle cx={(rnd(i * 2.9 + seed) * 2 - 1) * w + sn(t, 1.1 + rnd(i), rnd(i * 9)) * 5} cy={yy} r={r} fill="#fff6d0" fillOpacity={0.55} stroke="#fff" strokeWidth={1.8} />
                </g>
              );
            })}
          </g>
        )}
      </g>
      {level > 0.01 && <ellipse cy={top} rx={W} ry={13} fill={water ? '#eafcff' : dull ? '#f9d391' : '#ffe58a'} stroke={water ? '#8ed4e6' : '#ffb63a'} strokeWidth={2.5} opacity={0.95} />}
      {/* froth */}
      {fizz > 0.05 &&
        !water &&
        [...Array(Math.round(7 + fizz * 9))].map((_, i, all) => {
          const q = i / (all.length - 1),
            r = (9 + rnd(i + seed) * 9) * (0.6 + fizz * 0.8);
          return <circle key={i} cx={mix(-W + 8, W - 8, q)} cy={top - 2 - Math.sin(q * Math.PI) * (4 + fizz * 16) + sn(t, 0.7, rnd(i)) * 2.5} r={r} fill="#fffbe8" stroke="#ffd98a" strokeWidth={2} />;
        })}
      <path d={GLASS} fill="none" stroke={ink} strokeWidth={6} />
      <ellipse cy={-330} rx={105} ry={15} fill="#fff" fillOpacity={0.35} stroke={ink} strokeWidth={5} />
      <path d="M-70 -14Q0 -28 70 -14" stroke="#fff" strokeWidth={6} fill="none" opacity={0.85} strokeLinecap="round" />
      {slice && !water && (
        <g transform="translate(-98 -338) rotate(-16)">
          <circle r={48} fill="#ff9a2a" stroke={ink} strokeWidth={5} />
          <circle r={38} fill="#fff1cf" />
          {[...Array(8)].map((_, i) => <path key={i} d="M0 -5L-11 -33Q0 -38 11 -33Z" fill="#ffb13c" transform={`rotate(${i * 45 + 22})`} />)}
          <ellipse cx={-14} cy={-18} rx={10} ry={5} fill="#fff" opacity={0.7} transform="rotate(-34 -14 -18)" />
        </g>
      )}
      {band && !water && (
        <g stroke={ink} strokeWidth={4.5}>
          <g transform={`translate(104 -262) rotate(${sn(t, 1.1, seed) * 9 - a * 0.6})`} fill={team}>
            <path d="M0 0L46 -14L40 10Z" />
            <path d="M0 0L38 26L18 34Z" />
          </g>
          <path d="M-102 -276Q0 -252 102 -276L99.500 -246Q0 -222 -99.500 -246Z" fill={team} />
          <path d="M-90 -264Q0 -242 90 -264" stroke="#fff" strokeWidth={4} fill="none" opacity={0.75} />
        </g>
      )}
      {/* highlights last, so that it shines */}
      <path d="M-84 -304L-62 -44" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.75} />
      <path d="M-62 -300L-55 -216" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      <path d="M86 -230L72 -60" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
      {wet > 0 &&
        [...Array(17)].map((_, i) => {
          const run = i % 4 === 0,
            q = run ? (t * 0.13 + rnd(i * 3)) % 1 : rnd(i * 7.1),
            yy = mix(-222, -26, q),
            xx = (rnd(i * 4.7 + 2) * 2 - 1) * (width(yy) - 12),
            r = (3.5 + rnd(i * 9) * 5) * cl(wet);
          return Math.abs(xx) < 52 && yy < -90 ? null : (
            <g key={i}>
              {run && <path d={`M${xx} ${yy - 26}V${yy}`} stroke="#fff" strokeWidth={r} opacity={0.4} strokeLinecap="round" />}
              <ellipse cx={xx} cy={yy} rx={r} ry={r * 1.25} fill="#e9fbff" stroke="#5cb8cf" strokeWidth={1.6} />
              <circle cx={xx - r * 0.3} cy={yy - r * 0.4} r={r * 0.3} fill="#fff" />
            </g>
          );
        })}
      {face && (
        <g transform={`translate(${lx * 5} ${-160 + ly * 5})`}>
          <ellipse cx={-56} cy={28} rx={14} ry={9} fill="#ff5a3c" opacity={water ? 0.35 : 0.5} />
          <ellipse cx={56} cy={28} rx={14} ry={9} fill="#ff5a3c" opacity={water ? 0.35 : 0.5} />
          <Mien t={t} r={172} gap={0.2} mood={mood} lx={lx} ly={ly} skin={water ? '#b6e9f6' : dull ? '#f0a54c' : '#ffb238'} ink={water ? '#17465a' : '#3d1a0a'} seed={seed} shut={shut} />
        </g>
      )}
      {hl && <Arm a={[-width(-140) + 2, -140]} b={hl} bend={bl} c={who === 'warm' ? '#ff9d86' : '#7fe6ee'} ink={ink} open={open} />}
      {hr && <Arm a={[width(-140) - 2, -140]} b={hr} bend={br} c={who === 'warm' ? '#ff9d86' : '#7fe6ee'} ink={ink} open={open} />}
    </g>
  );
};
/** a glass bowl of ice; back = the part behind the glass, front = the part before it */
export const Ice: React.FC<{t: number; x: number; y: number; s?: number; part: 'back' | 'front'}> = ({t, x, y, s = 1, part}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#4d9db8" strokeWidth={4} strokeLinejoin="round">
    {part === 'back' ? (
      <>
        <ellipse cx={20} cy={6} rx={214} ry={20} fill="#5b6f9a" opacity={0.24} stroke="none" />
        <ellipse cy={-104} rx={196} ry={30} fill="#d9f6ff" fillOpacity={0.9} />
        {[-138, -84, 74, 132].map((q, i) => (
          <rect key={q} x={-32} y={-32} width={64} height={60} rx={12} fill="url(#cIce)" transform={`translate(${q} ${-122 - (i % 2) * 14}) rotate(${i * 23 - 20})`} />
        ))}
      </>
    ) : (
      <>
        <path d="M-196 -104Q-186 0 -104 2H104Q186 0 196 -104Q100 -70 0 -70T-196 -104Z" fill="#bfeefa" fillOpacity={0.82} />
        {[-150, -92, -32, 30, 90, 146].map((q, i) => (
          <g key={q} transform={`translate(${q} ${-76 - Math.abs(q) * 0.14 + (i % 2) * 16}) rotate(${i * 31 - 40})`}>
            <rect x={-31} y={-30} width={62} height={58} rx={12} fill="url(#cIce)" />
            <path d="M-20 -18H8M-20 -18V2" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" />
          </g>
        ))}
        <path d="M-196 -104Q-186 0 -104 2H104Q186 0 196 -104" fill="#e8fbff" fillOpacity={0.35} stroke={COLD} strokeWidth={6} />
        <path d="M-168 -78Q-156 -26 -112 -14" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.9} />
        {[0, 1, 2].map((i) => (
          <g key={i} stroke="none">
            <Spark x={-130 + i * 128} y={-60 + (i % 2) * 24} r={24 * Math.abs(sn(t, 2.4, i * 0.3))} c="#fff" />
          </g>
        ))}
      </>
    )}
  </g>
);
/** the plain bottle. Its mouth is at 0, 0 when a = 0, the body hangs below */
export const Bottle: React.FC<{t: number; x: number; y: number; s?: number; a?: number; level?: number; cap?: boolean}> = ({t, x, y, s = 1, a = 0, level = 1, cap}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INKY} strokeWidth={6}>
    <defs>
      <clipPath id="kBottle">
        <path d="M-22 10V110Q-22 160 -58 196Q-80 220 -80 260V516Q-80 540 -56 540H56Q80 540 80 516V260Q80 220 58 196Q22 160 22 110V10Z" />
      </clipPath>
    </defs>
    <path d="M-28 0V110Q-28 152 -64 190Q-88 216 -88 260V520Q-88 548 -58 548H58Q88 548 88 520V260Q88 216 64 190Q28 152 28 110V0Z" fill="#f2fdff" fillOpacity={0.6} />
    <g clipPath="url(#kBottle)" stroke="none">
      <rect x={-90} y={a > 90 || a < -90 ? 0 : mix(520, 90, level)} width={180} height={a > 90 || a < -90 ? mix(60, 470, level) : 600} fill="url(#cFizz)" />
      <Glow x={0} y={360} r={130} c="#ffe27a" o={0.7 * level} />
      {[...Array(16)].map((_, i) => {
        const q = (t * 0.4 + rnd(i * 3)) % 1,
          up = a > 90 || a < -90 ? q : 1 - q;
        return <circle key={i} cx={(rnd(i * 7) - 0.5) * 120} cy={mix(110, 520, up)} r={3 + rnd(i) * 5} fill="#fff6d0" opacity={0.7 * cl(level * 2)} />;
      })}
    </g>
    <path d="M-28 0V110Q-28 152 -64 190Q-88 216 -88 260V520Q-88 548 -58 548H58Q88 548 88 520V260Q88 216 64 190Q28 152 28 110V0Z" fill="none" />
    <path d="M-64 270V480M-14 24V120" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} />
    <rect x={-34} y={-4} width={68} height={18} rx={8} fill="url(#cSteel)" strokeWidth={5} />
    {cap && <Cap x={0} y={-6} />}
  </g>
);
export const Cap: React.FC<{x: number; y: number; a?: number; s?: number; sw?: number}> = ({x, y, a = 0, s = 1, sw = 5}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={sw} strokeLinejoin="round">
    <path d="M-38 8Q-38 -22 -24 -24H24Q38 -22 38 8L30 14L22 8L12 14L0 8L-12 14L-22 8L-30 14Z" fill="url(#cCoral)" />
    {sw < 3 && [-30, -22, -12, 0, 12, 22, 30].map((q) => <path key={q} d={`M${q * 0.94} -10L${q} ${q % 4 ? 8 : 11}`} stroke="#b52f27" strokeWidth={sw} />)}
    <path d="M-20 -16H10" stroke="#fff" strokeWidth={sw} strokeLinecap="round" />
  </g>
);

/* ---- the guests of the party ---- */
export type Feel = 'ok' | 'joy' | 'shock' | 'sad' | 'sleep' | 'squash';
const Dots: React.FC<{t: number; seed: number; feel: Feel; look?: number; ink?: string; g?: number}> = ({t, seed, feel, look = 0.3, ink = '#2d1530', g = 9}) => {
  const shut = feel === 'sleep' ? 1 : blink(t, rnd(seed) * 3),
    e = feel === 'shock' ? 1.3 : 1;
  return (
    <g strokeLinecap="round">
      {[-g, g].map((d) =>
        feel === 'squash' ? (
          <path key={d} d={`M${d - 5} -6L${d + (d < 0 ? 4 : -4)} -2L${d - 5 + (d < 0 ? 0 : 10)} 2`} stroke={ink} strokeWidth={3} fill="none" strokeLinejoin="round" />
        ) : shut > 0.6 || feel === 'joy' ? (
          <path key={d} d={`M${d - 5} ${feel === 'joy' ? 0 : -2}q5 ${feel === 'joy' ? -8 : 5} 10 0`} stroke={ink} strokeWidth={3} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-2} rx={6.4 * e} ry={7.6 * e} fill="#fff" stroke={ink} strokeWidth={1.4} />
            <circle cx={d + look * 2.6} cy={-1.4} r={3.7} fill={ink} />
            <circle cx={d + look * 2.6 + 1.3} cy={-3} r={1.2} fill="#fff" />
          </g>
        ),
      )}
      {feel === 'shock' ? <ellipse cy={13} rx={3.6} ry={5} fill={ink} /> : feel === 'joy' ? <path d="M-8 7Q0 21 8 7Z" fill="#8a2447" stroke={ink} strokeWidth={1.6} /> : <path d={feel === 'sad' ? 'M-6 14Q0 7 6 14' : feel === 'squash' ? 'M-6 12q3 -4 6 0t6 0' : 'M-6 9Q0 15 6 9'} stroke={ink} strokeWidth={2.8} fill="none" />}
    </g>
  );
};
const HATS = [CORAL, '#ffcb35', '#1fa9bd', '#ff7fb0', '#5ec26a'];
export const Hat: React.FC<{seed: number; y?: number; s?: number; k?: number}> = ({seed, y = -24, s = 1, k = Math.floor(rnd(seed * 5.13 + 2) * 6)}) => {
  const c = HATS[Math.floor(rnd(seed * 3.7) * 5)];
  return (
    <g transform={`translate(0 ${y}) scale(${s})`} stroke={INKY} strokeWidth={2} strokeLinejoin="round">
      {k < 3 && (
        <g transform="rotate(-10)">
          <path d="M-13 4L0 -30L13 4Q0 9 -13 4Z" fill={c} />
          <path d="M-8 -9L7 -4M-4 -19L4 -16" stroke="#fff" strokeWidth={3.4} />
          <circle cy={-31} r={5} fill="#fff" />
        </g>
      )}
      {k === 3 && <path d="M2 2L-13 -8V11ZM2 2L16 -8V11Z" fill={c} />}
      {k === 4 && (
        <g>
          <rect x={-12} y={-24} width={24} height={25} rx={3} fill="#33506e" />
          <rect x={-12} y={-9} width={24} height={6} fill={c} stroke="none" />
          <rect x={-20} y={-2} width={40} height={6} rx={3} fill="#33506e" />
        </g>
      )}
      {k === 5 && (
        <g fill="none" stroke={c} strokeWidth={3}>
          <circle cx={-9} cy={-y - 2} r={10} />
          <circle cx={9} cy={-y - 2} r={10} />
        </g>
      )}
    </g>
  );
};
/** a dissolved gas: a round, balloon-like guest. gas = carbon dioxide (violet), oxy = oxygen (blue) */
export const Gas: React.FC<{t: number; x: number; y: number; r?: number; kind?: 'gas' | 'oxy'; feel?: Feel; seed?: number; look?: number; hat?: boolean; arms?: number; sq?: number; a?: number; o?: number}> = ({t, x, y, r = 34, kind = 'gas', feel = 'ok', seed = 0, look = 0.3, hat = true, arms, sq = 0, a, o = 1}) => {
  if (r <= 1 || o <= 0) return null;
  const ink = kind === 'gas' ? '#3a1d78' : '#123f86',
    lift = arms ?? (feel === 'joy' ? 1 : feel === 'shock' ? 0.8 : 0.15),
    w = sn(t, 0.7, rnd(seed)) * 5;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a ?? sn(t, 2.2, rnd(seed)) * 7}) scale(${(r / 26) * (1 + sq * 0.25)} ${(r / 26) * (1 - sq * 0.28)})`}>
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 23} 4Q${d * 32} ${mix(16, -4, lift)} ${d * 34} ${mix(20, -22, lift) + w * d}`} stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={d * 34} cy={mix(20, -22, lift) + w * d} r={4.8} fill="#fff" stroke={ink} strokeWidth={1.8} />
        </g>
      ))}
      <path d="M-5 25L0 31L-6 35H6L0 31L5 25Z" fill={kind === 'gas' ? '#6a43da' : '#1c62d8'} stroke={ink} strokeWidth={1.8} strokeLinejoin="round" />
      <circle r={26} fill={kind === 'gas' ? 'url(#cGas)' : 'url(#cOxy)'} stroke={ink} strokeWidth={2.6} />
      <ellipse cx={-10} cy={-15} rx={8} ry={4.4} fill="#fff" opacity={0.85} transform="rotate(-28 -10 -15)" />
      <path d="M12 19A22 22 0 0 0 21 6" stroke="#fff" strokeWidth={3} fill="none" opacity={0.5} strokeLinecap="round" />
      <Dots t={t} seed={seed} feel={feel} look={look} ink={ink} />
      {hat && <Hat seed={seed} y={-24} />}
    </g>
  );
};
/** a grain of salt (white) or sugar (pink-cream): a little cube */
export const Cube: React.FC<{t: number; x: number; y: number; r?: number; kind?: 'salt' | 'sugar'; feel?: Feel; seed?: number; look?: number; a?: number; hat?: boolean; coat?: boolean; arms?: number; o?: number; legs?: boolean; go?: number}> = ({t, x, y, r = 34, kind = 'salt', feel = 'ok', seed = 0, look = 0.3, a, hat = true, coat, arms, o = 1, legs, go = 0}) => {
  if (r <= 0.8 || o <= 0) return null;
  const ink = kind === 'salt' ? '#2f5a78' : '#8a4150',
    lift = arms ?? (feel === 'joy' || feel === 'shock' ? 1 : 0.1),
    w = sn(t, 0.7, rnd(seed)) * 5,
    f = kind === 'salt' ? ['#ffffff', '#e3f3fb', '#bcdcec'] : ['#fff5ea', '#ffdccb', '#f7b6a8'];
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a ?? sn(t, 2.4, rnd(seed)) * 6}) scale(${r / 26})`} strokeLinejoin="round">
      {legs &&
        [-1, 1].map((d) => {
          const q = Math.sin(t * 13 + (d > 0 ? Math.PI : 0)) * go;
          return <path key={d} d={`M${d * 10} 20V${34 - Math.abs(q) * 5}l${7 + q * 5} 0`} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />;
        })}
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 24} 4Q${d * 32} ${mix(16, -4, lift)} ${d * 35} ${mix(20, -22, lift) + w * d}`} stroke={ink} strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={d * 35} cy={mix(20, -22, lift) + w * d} r={4.8} fill="#fff" stroke={ink} strokeWidth={1.8} />
        </g>
      ))}
      <path d="M-24 -18L-15 -28H31L24 -18Z" fill={f[0]} stroke={ink} strokeWidth={2.6} />
      <path d="M24 -18L31 -28V16L24 24Z" fill={f[2]} stroke={ink} strokeWidth={2.6} />
      <rect x={-24} y={-18} width={48} height={42} rx={4} fill={f[1]} stroke={ink} strokeWidth={2.6} />
      <path d="M-18 -11V8" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" />
      {coat && <path d="M-25 8H25V26H6L0 14L-6 26H-25Z" fill="#c98a4a" stroke={ink} strokeWidth={2.4} />}
      <g transform="translate(0 1)">
        <Dots t={t} seed={seed} feel={feel} look={look} ink={ink} />
      </g>
      {hat && <Hat seed={seed} y={-26} />}
    </g>
  );
};
/** the water itself: the host */
export const Host: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; a?: number; hl?: P; hr?: P; bl?: number; br?: number; warm?: boolean; bow?: number; coats?: number; flip?: boolean}> = ({t, x, y, s = 1, mood = 'happy2', lx = 0, ly = 0, a = 0, hl = [-180, -150], hr = [180, -150], bl = 30, br = -30, warm, bow = 0, coats = 0, flip}) => {
  const w = sn(t, 1.7) * 8,
    q = sn(t, 2.3, 0.3) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${a})`} strokeLinejoin="round">
      <ellipse cy={4} rx={170} ry={17} fill="#2a5f86" opacity={0.22} />
      <path
        d={`M-150 0Q${-168 + w} -26 -128 -40Q-112 -90 -118 -190Q-126 -330 -34 -372Q${20 + q} -400 ${58 + q} -452Q${96 + q} -424 ${78 + q} -384Q${70 + q} -366 52 -360Q124 -318 118 -190Q114 -90 130 -40Q${170 + w} -26 150 0Q110 ${-22 + w} 70 0Q30 ${-24 - w} -8 0Q-50 ${-22 + w} -84 0Q-116 ${-20 - w} -150 0Z`}
        fill="url(#cHost)" stroke={COLD} strokeWidth={7}
      />
      <path d="M-92 -210Q-94 -306 -34 -338" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.9} />
      <path d="M-84 -170V-120" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} />
      {[...Array(7)].map((_, i) => (
        <circle key={i} cx={-70 + rnd(i * 4) * 150} cy={-24 - ((t * 22 + rnd(i) * 130) % 100)} r={4 + rnd(i * 3) * 6} fill="#fff" opacity={0.5} />
      ))}
      <g transform={`rotate(${bow * 14} 0 -120)`}>
        <ellipse cx={-62} cy={-222} rx={18} ry={11} fill={warm ? '#ff6a4c' : '#ff8f7a'} opacity={0.6} />
        <ellipse cx={62} cy={-222} rx={18} ry={11} fill={warm ? '#ff6a4c' : '#ff8f7a'} opacity={0.6} />
        <g transform="translate(0 -254)">
          <Mien t={t} r={205} gap={0.2} mood={mood} lx={flip ? -lx : lx} ly={ly} skin="#a9e6f5" ink="#17465a" seed={2} />
        </g>
      </g>
      <g transform={`translate(0 -132) rotate(${sn(t, 1.9) * 3})`} stroke={INKY} strokeWidth={5}>
        <path d="M0 0L-50 -28Q-58 0 -50 28ZM0 0L50 -28Q58 0 50 28Z" fill="url(#cCoral)" />
        <rect x={-12} y={-13} width={24} height={26} rx={7} fill="#ff9d86" />
      </g>
      {[...Array(coats)].map((_, i) => (
        <path key={i} d="M-46 -20Q0 -40 46 -20L56 34H20L0 -4L-20 34H-56Z" fill={['#c98a4a', '#5b8fd6', '#ff9d86', '#7cc48a'][i % 4]} stroke={INKY} strokeWidth={5} transform={`translate(${hr[0] - 24 + (i % 2) * 14} ${hr[1] - i * 24}) rotate(${(i % 2 ? 7 : -6) + sn(t, 0.9, i * 0.2) * 4})`} />
      ))}
      <Arm a={[-112, -150]} b={hl} bend={bl} w={19} c="#a9e6f5" ink={COLD} open />
      <Arm a={[112, -150]} b={hr} bend={br} w={19} c="#a9e6f5" ink={COLD} open />
    </g>
  );
};
/** a name badge on a ribbon; it swings when it lands */
export const Badge: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; children: string; hi?: string}> = ({t, a, b = 1e9, x, y, s = 1, c = CORAL, children, hi}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.3, back) * (1 - pr(t, b - 0.18, b)),
    q = t - a,
    w = Math.max(children.length * 35 + 60, (hi || 'HELLO, I AM THE').length * 21 + 50);
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.exp(-q * 2.4) * Math.sin(q * 9) * 20 + sn(t, 3) * 1.2}) scale(${s * p})`} strokeLinejoin="round">
      <path d={`M-26 -120L0 -66L26 -120`} stroke={c} strokeWidth={13} fill="none" />
      <rect x={-w / 2} y={-66} width={w} height={136} rx={22} fill="#fff" stroke={NAVY} strokeWidth={6} />
      <path d={`M${-w / 2 + 3} -20V-44Q${-w / 2 + 3} -63 ${-w / 2 + 22} -63H${w / 2 - 22}Q${w / 2 - 3} -63 ${w / 2 - 3} -44V-20Z`} fill={c} />
      <text textAnchor="middle" y={-29} fontFamily={fontFamily} fontWeight={800} fontSize={27} fill="#fff" letterSpacing={2}>
        {hi || 'HELLO, I AM THE'}
      </text>
      <text textAnchor="middle" y={42} fontFamily={fontFamily} fontWeight={800} fontSize={56} fill={NAVY}>
        {children}
      </text>
    </g>
  );
};

/* ---- tea ---- */
export const Mug: React.FC<{t: number; x: number; y: number; s?: number; hot?: boolean; mood?: Mood; lx?: number; ly?: number; children?: any; tint?: number}> = ({t, x, y, s = 1, hot, mood = 'calm', lx = 0, ly = 0, children, tint = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={16} cy={6} rx={176} ry={20} fill="#5b6f9a" opacity={0.26} />
    <path d="M136 -206Q226 -210 214 -124Q204 -58 124 -70" stroke={INKY} strokeWidth={34} fill="none" />
    <path d="M136 -206Q226 -210 214 -124Q204 -58 124 -70" stroke={hot ? '#ffb09c' : '#9beaf0'} strokeWidth={22} fill="none" />
    <path d="M-142 -262L-130 -20Q-128 0 -108 0H108Q128 0 130 -20L142 -262Z" fill="#fff" fillOpacity={0.4} />
    <g clipPath="url(#kMug)">
      <path d={`M-150 ${-222 + sn(t, 1.4) * 3}Q0 ${-230 - sn(t, 1.4) * 5} 150 ${-222 - sn(t, 1.4) * 3}V0H-150Z`} fill="url(#cTea)" />
      <Glow x={0} y={-110} r={150} c="#ffdf90" o={0.6 + tint * 0.3} />
      {children}
    </g>
    <path d="M-142 -262L-130 -20Q-128 0 -108 0H108Q128 0 130 -20L142 -262Z" fill="none" stroke={INKY} strokeWidth={6} />
    <ellipse cy={-262} rx={142} ry={18} fill="#fff" fillOpacity={0.4} stroke={INKY} strokeWidth={5} />
    <path d="M-116 -232L-106 -50" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.75} />
    <g transform="translate(0 -160)">
      <Mien t={t} r={170} gap={0.24} mood={mood} lx={lx} ly={ly} skin="#f2a850" ink="#3d1a0a" seed={hot ? 8 : 15} />
    </g>
    {hot && <Steam t={t} x={0} y={-284} />}
    {!hot && [...Array(9)].map((_, i) => <ellipse key={i} cx={(rnd(i * 3 + 1) < 0.5 ? -1 : 1) * (92 + rnd(i * 5) * 28)} cy={-30 - rnd(i * 8) * 180} rx={5 + rnd(i) * 4} ry={7 + rnd(i) * 5} fill="#e9fbff" stroke="#5cb8cf" strokeWidth={1.8} />)}
  </g>
);
export const Steam: React.FC<{t: number; x: number; y: number; s?: number; n?: number}> = ({t, x, y, s = 1, n = 3}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.42 + i / n) % 1,
        X = (i - (n - 1) / 2) * 66,
        Y = -q * 90,
        w = sn(t, 1.6, i * 0.3) * 14;
      const d = `M${X} ${Y}q${-24 + w} -26 0 -52t0 -52t0 -46`;
      return (
        <g key={i} opacity={Math.sin(q * Math.PI)}>
          <path d={d} stroke="#a7c3d6" strokeWidth={20} opacity={0.5} />
          <path d={d} stroke="#fff" strokeWidth={13} />
        </g>
      );
    })}
  </g>
);
export const Spoon: React.FC<{x: number; y: number; a?: number; s?: number; load?: number; c?: string}> = ({x, y, a = 0, s = 1, load = 0, c = '#fff'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
    <path d="M-7 0L-4 -190Q0 -200 4 -190L7 0Z" fill="url(#cSteel)" />
    <ellipse cy={34} rx={27} ry={40} fill="url(#cSteel)" />
    {load > 0 && <path d={`M-22 30Q-10 ${30 - 34 * load} 0 ${26 - 40 * load}Q10 ${30 - 34 * load} 22 30Q0 46 -22 30Z`} fill={c} />}
    <path d="M-12 20Q-14 40 -4 56" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/* ---- small props ---- */
export const Clock: React.FC<{t: number; x: number; y: number; s?: number; turn: number; mood?: Mood; ring?: number}> = ({t, x, y, s = 1, turn, ring = 0}) => (
  <g transform={`translate(${x + Math.sin(t * 60) * 4 * ring} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={10} cy={132} rx={110} ry={13} fill="#5b6f9a" opacity={0.26} stroke="none" />
    <path d="M-66 96L-86 130M66 96L86 130" strokeWidth={16} strokeLinecap="round" />
    <circle cx={-64} cy={-98} r={32} fill="url(#cGold)" />
    <circle cx={64} cy={-98} r={32} fill="url(#cGold)" />
    <circle r={112} fill="url(#cCoral)" />
    <circle r={88} fill="#fffdf6" />
    <path d={`M0 0L0 -76A76 76 0 ${turn > 0.5 ? 1 : 0} 1 ${Math.sin(turn * 6.283) * 76} ${-Math.cos(turn * 6.283) * 76}Z`} fill="#ffd98a" stroke="none" />
    {[...Array(12)].map((_, i) => <rect key={i} x={-3.500} y={-80} width={7} height={i % 3 ? 9 : 17} rx={3} fill={NAVY} stroke="none" transform={`rotate(${i * 30})`} />)}
    <rect x={-5} y={-64} width={10} height={70} rx={5} fill={NAVY} stroke="none" transform={`rotate(${turn * 360})`} />
    <rect x={-4} y={-46} width={8} height={52} rx={4} fill={CORAL} stroke="none" transform={`rotate(${turn * 30 + 180})`} />
    <circle r={9} fill={NAVY} stroke="none" />
    <path d="M-62 -44A76 76 0 0 1 -30 -70" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);
export const Rosette: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-14 20L-44 98L-20 88L-6 108L6 24ZM14 20L44 98L20 88L6 108L-6 24Z" fill="url(#cCoral)" />
    {[...Array(12)].map((_, i) => <ellipse key={i} cy={-44} rx={15} ry={20} fill={i % 2 ? '#ffcb35' : '#ffe07a'} transform={`rotate(${i * 30})`} />)}
    <circle r={39} fill="#fffaf0" />
    <text textAnchor="middle" y={20} fontFamily={fontFamily} fontWeight={800} fontSize={56} fill={CORAL} stroke="none">
      1
    </text>
    <g stroke="none">
      <Spark x={28} y={-34} r={18 * Math.abs(sn(t, 1.6))} c="#fff" />
    </g>
  </g>
);
export const Violin: React.FC<{t: number; x: number; y: number; s?: number; a?: number; go?: number}> = ({t, x, y, s = 1, a = 0, go = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <rect x={-5} y={-124} width={10} height={70} fill="#6b3a1e" />
    <circle cy={-126} r={9} fill="#6b3a1e" />
    <path d="M0 -62Q-34 -62 -32 -32Q-30 -12 -20 -4Q-38 6 -40 32Q-38 64 0 64Q38 64 40 32Q38 6 20 -4Q30 -12 32 -32Q34 -62 0 -62Z" fill="url(#cCoral)" />
    <path d="M-3 -112V44M3 -112V44" stroke="#fff3d8" strokeWidth={2} />
    <path d="M-16 0q-5 12 0 24M16 0q5 12 0 24" strokeWidth={3.6} fill="none" />
    <g transform={`translate(${sn(t, 0.9) * 34 * go} ${-2 + sn(t, 0.9, 0.2) * 5}) rotate(68)`}>
      <path d="M0 -92V92" stroke="#8a5a30" strokeWidth={8} strokeLinecap="round" />
      <path d="M7 -86V86" stroke="#fff" strokeWidth={3} />
    </g>
  </g>
);
export const Thermo: React.FC<{t: number; x: number; y: number; s?: number; v: number}> = ({t, x, y, s = 1, v}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={NAVY} strokeWidth={6} strokeLinejoin="round">
    <path d="M-30 90V-190A30 30 0 0 1 30 -190V90A56 56 0 1 1 -30 90Z" fill="#fffdf9" />
    <circle cy={138} r={38} fill={v > 0.5 ? CORAL : '#ff8a5c'} stroke="none" />
    <rect x={-13} y={mix(96, -186, cl(v))} width={26} height={mix(44, 326, cl(v))} rx={13} fill={v > 0.5 ? CORAL : '#ff8a5c'} stroke="none" />
    {[...Array(8)].map((_, i) => <path key={i} d={`M30 ${70 - i * 36}h${i % 2 ? -11 : -17}`} strokeWidth={5} />)}
    <path d="M-18 -178V60" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
    <ellipse cx={-14} cy={126} rx={9} ry={12} fill="#fff" stroke="none" opacity={0.7} />
    <g transform="translate(0 -262)" stroke={INKY} strokeWidth={5}>
      {[...Array(8)].map((_, i) => <path key={i} d="M0 -34V-46" stroke="#ffab1f" strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 45 + t * 30})`} />)}
      <circle r={25} fill="url(#cSun)" />
    </g>
  </g>
);
/** the Sun in the sky, far too pleased with itself */
export const Sunny: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; lx?: number; ly?: number}> = ({t, x, y, r = 78, mood = 'sly', lx = 0, ly = 0.6}) => (
  <g>
    <Glow x={x} y={y} r={r * 5.5} c="#fff3b0" o={0.9} />
    <g transform={`translate(${x} ${y})`}>
      {[...Array(12)].map((_, i) => <path key={i} d={`M-13 ${-r * 1.16}L0 ${-r * (1.42 + 0.1 * (i % 2) + 0.05 * sn(t, 1.1, i * 0.21))}L13 ${-r * 1.16}Z`} fill="#ffcf3f" stroke="#e8920c" strokeWidth={3} strokeLinejoin="round" transform={`rotate(${i * 30 + t * 7})`} />)}
      <circle r={r} fill="url(#cSun)" stroke="#e8920c" strokeWidth={5} />
      <Mien t={t} r={r * 1.35} gap={0.26} mood={mood} lx={lx} ly={ly} skin="#ffe15a" ink="#7a3a08" seed={6} />
    </g>
  </g>
);

/* ---- the big sun umbrella on wheels: x, y is where it stands ---- */
export const Umbrella: React.FC<{t: number; x: number; y: number; s?: number; a?: number; roll?: number}> = ({t, x, y, s = 1, a = 0, roll = 0}) => {
  const W = 430,
    n = 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INKY} strokeWidth={6}>
      <ellipse cy={6} rx={130} ry={14} fill="#5b6f9a" opacity={0.28} stroke="none" />
      <g transform={`rotate(${a + sn(t, 3.7) * 0.7} 0 -30)`}>
        <rect x={-11} y={-770} width={22} height={740} rx={8} fill="url(#cPole)" />
        <path d="M-96 -44Q-90 -72 0 -76Q90 -72 96 -44Z" fill="url(#cWhite)" />
        <g transform="translate(0 -640)">
          <path d={`M${-W} 0Q${-W * 0.72} -210 0 -236Q${W * 0.72} -210 ${W} 0Z`} fill="#fffdf8" />
          {[...Array(n)].map((_, i) => {
            if (i % 2) return null;
            const x0 = mix(-W, W, i / n),
              x1 = mix(-W, W, (i + 1) / n);
            return <path key={i} d={`M${x0} 0Q${x0 * 0.72} -205 0 -236Q${x1 * 0.72} -205 ${x1} 0Z`} fill="#ff8f33" strokeWidth={3} />;
          })}
          {[...Array(n)].map((_, i) => {
            const x0 = mix(-W, W, i / n),
              w = (2 * W) / n;
            return <path key={i} d={`M${x0} -4V22Q${x0 + w / 2} ${58 + sn(t, 1.4, i * 0.13) * 7} ${x0 + w} 22V-4Z`} fill={i % 2 ? '#eef3f8' : '#ec7415'} strokeWidth={5} />;
          })}
          <path d={`M${-W} 0Q${-W * 0.72} -210 0 -236Q${W * 0.72} -210 ${W} 0Z`} fill="none" />
          <path d={`M${-W * 0.82} -52Q${-W * 0.55} -170 -70 -206`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.65} />
          <circle cy={-244} r={15} fill="url(#cGold)" />
        </g>
      </g>
      {[-70, 70].map((d) => (
        <g key={d} transform={`translate(${d} -18) rotate(${roll})`}>
          <circle r={25} fill="#4a6070" />
          <circle r={10} fill="#fff" strokeWidth={4} />
          <path d="M0 -20V-12M0 12V20" stroke="#fff" strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

/* ---- the fish ---- */
/** seen from the side, facing right. open = mouth, 0 to 1 */
export const Fish: React.FC<{t: number; x: number; y: number; s?: number; a?: number; flip?: boolean; open?: number; lid?: number; lx?: number; ly?: number; swim?: number; gill?: number; shut?: number; happy?: boolean}> = ({t, x, y, s = 1, a = 0, flip, open = 0, lid = 0.46, lx = 0.3, ly = 0, swim = 1, gill = 0, shut = 0, happy}) => {
  const k = sn(t, 0.95) * (5 + 9 * swim),
    f = sn(t, 0.7, 0.2) * 14,
    c = happy ? 1 : Math.max(shut, blink(t, 1.1));
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${a})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`translate(-128 4) skewY(${k}) scale(${1 - Math.abs(k) * 0.008} 1)`}>
        <path d="M6 -14Q-70 -118 -150 -106Q-122 -52 -92 -8Q-130 50 -146 108Q-60 104 6 18Z" fill="url(#cFin)" />
        <path d="M-24 -20Q-80 -66 -118 -76M-26 2H-76M-24 26Q-74 60 -112 78" stroke="#e56a18" strokeWidth={5} fill="none" />
      </g>
      <path d={`M-62 -86Q-30 ${-168 + f * 0.6} 66 ${-140 + f * 0.4}Q48 -110 62 -84Z`} fill="url(#cFin)" />
      <path d={`M-30 88Q${-50} ${130 + f * 0.4} -4 ${134 + f * 0.4}Q4 112 22 88Z`} fill="url(#cFin)" />
      <path d={`M-140 4Q-96 -104 24 -104Q118 -100 ${142 + open * 8} ${-14 - open * 10}L${142 + open * 8} ${16 + open * 12}Q112 100 14 102Q-94 100 -140 4Z`} fill="url(#cFish)" />
      {[[-62, -30], [-62, 14], [-30, -48], [-30, -8], [-30, 34], [-94, -8]].map(([X, Y], i) => <path key={i} d={`M${X} ${Y - 15}Q${X - 17} ${Y} ${X} ${Y + 15}`} stroke="#ee7a1a" strokeWidth={5} fill="none" opacity={0.75} />)}
      <path d="M-70 -70Q-10 -100 60 -84" stroke="#fff" strokeWidth={11} fill="none" opacity={0.6} />
      <path d={`M36 -56Q${10 - gill * 14} 4 40 56`} stroke="#d85d12" strokeWidth={8 + gill * 4} fill="none" />
      <g transform={`rotate(${f} -4 34)`}>
        <path d="M2 24Q-66 34 -72 84Q-20 88 16 48Z" fill="url(#cFin)" />
        <path d="M-10 40Q-40 52 -52 70" stroke="#e56a18" strokeWidth={4} fill="none" />
      </g>
      <g stroke="none">
        <circle cx={86} cy={-32} r={33} fill={c > 0.6 ? '#ff9f3c' : INKY} />
        <Eye x={86} y={-32} r={28} lx={lx} ly={ly} lid={lid} skin="#ff9330" p={0.5} w="#fff" pc="#2b1408" closed={c} happy={happy} line={INKY} />
        {c <= 0.6 && lid > 0.05 && <path d={`M58 ${-60 + 56 * lid}H114`} stroke={INKY} strokeWidth={6} strokeLinecap="round" />}
      </g>
      {open > 0.05 ? <ellipse cx={142 + open * 4} cy={2} rx={7 + open * 9} ry={7 + open * 20} fill="#8a2b1c" strokeWidth={6} /> : <path d={happy ? 'M104 30Q122 44 138 22' : 'M110 32L138 26'} strokeWidth={6} fill="none" />}
      <ellipse cx={92} cy={22} rx={14} ry={9} fill="#ff5a3c" opacity={0.45} stroke="none" />
    </g>
  );
};
/** the same fish, looking straight at us */
export const FishFront: React.FC<{t: number; x: number; y: number; s?: number; a?: number; lid?: number; lx?: number; ly?: number; open?: number; shut?: number; shades?: number}> = ({t, x, y, s = 1, a = 0, lid = 0.44, lx = 0, ly = 0, open = 0, shut = 0, shades = 0}) => {
  const f = sn(t, 0.8) * 16,
    c = Math.max(shut, blink(t, 0.4));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`translate(0 -26) rotate(${sn(t, 1.1) * 13})`}>
        <path d="M0 0Q-54 -110 -92 -152Q-30 -156 0 -116Q30 -156 92 -152Q54 -110 0 0Z" fill="url(#cFin)" />
      </g>
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 104} 24) scale(${d} 1) rotate(${f})`}>
          <path d="M-8 -20Q58 -34 74 10Q50 44 -8 22Z" fill="url(#cFin)" />
          <path d="M8 -6Q40 -10 56 8" stroke="#e56a18" strokeWidth={4} fill="none" />
        </g>
      ))}
      <path d="M-30 -84Q-10 -136 0 -138Q10 -136 30 -84Z" fill="url(#cFin)" />
      <path d="M0 -108Q124 -104 126 2Q122 108 0 110Q-122 108 -126 2Q-124 -104 0 -108Z" fill="url(#cFish)" />
      <path d="M-86 -52Q-60 -86 -10 -90" stroke="#fff" strokeWidth={12} fill="none" opacity={0.65} />
      {[-52, 52].map((d) => (
        <g key={d} stroke="none">
          <circle cx={d} cy={-22} r={39} fill={c > 0.6 ? '#ff9f3c' : INKY} />
          <Eye x={d} y={-22} r={33} lx={lx} ly={ly} lid={lid} skin="#ff9330" p={0.48} w="#fff" pc="#2b1408" closed={c} line={INKY} />
          {lid > 0.05 && c <= 0.6 && <path d={`M${d - 33} ${-55 + 66 * lid}H${d + 33}`} stroke={INKY} strokeWidth={7} />}
        </g>
      ))}
      {open > 0.05 ? <ellipse cy={48} rx={10 + open * 10} ry={6 + open * 19} fill="#8a2b1c" /> : <path d="M-24 48H24" strokeWidth={8} fill="none" />}
      <ellipse cx={-82} cy={34} rx={15} ry={9} fill="#ff5a3c" opacity={0.45} stroke="none" />
      <ellipse cx={82} cy={34} rx={15} ry={9} fill="#ff5a3c" opacity={0.45} stroke="none" />
      {shades > 0 && (
        <g transform={`translate(0 ${-22 - (1 - shades) * 300})`}>
          <path d="M-98 -26H98L92 14Q84 38 52 38Q18 38 12 4Q0 -6 -12 4Q-18 38 -52 38Q-84 38 -92 14Z" fill="#23405a" />
          <path d="M-78 -12L-58 12M28 -12L48 12" stroke="#8fd4ea" strokeWidth={9} />
        </g>
      )}
    </g>
  );
};
/** the fish's glass tank: x, y = the middle of its base. Children swim inside it, in its own coordinates (water from y -372 to -40, x -320 to 320) */
export const Tank: React.FC<{t: number; x: number; y: number; s?: number; children?: any; behind?: any; hot?: number; o2?: number}> = ({t, x, y, s = 1, children, behind, hot = 0, o2 = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={24} cy={6} rx={390} ry={22} fill="#5b6f9a" opacity={0.28} />
    <rect x={-330} y={-420} width={660} height={410} rx={16} fill="#fff" fillOpacity={0.28} />
    <g clipPath="url(#kTank)">
      <path d={`M-340 ${-370 + sn(t, 1.9) * 3}Q-170 ${-380 - sn(t, 1.9) * 5} 0 -370T340 ${-370 - sn(t, 1.9) * 3}V0H-340Z`} fill="url(#cTank)" />
      <rect x={-340} y={-370} width={680} height={370} fill="#ffd27a" opacity={hot * 0.22} />
      {[-200, -40, 150].map((q, i) => <path key={q} d={`M${q} -370L${q - 60 + sn(t, 5, i * 0.3) * 16} -10H${q + 30}L${q + 70} -370Z`} fill="#fff" opacity={0.17} />)}
      {behind}
      <path d="M-340 -52Q-160 -76 0 -54T340 -60V0H-340Z" fill="url(#cSand)" stroke="#c9a877" strokeWidth={4} />
      {[-262, -226, 236, 272].map((q, i) => (
        <path key={q} d={`M${q} -46Q${q - 20} -110 ${q + sn(t, 2.6, i * 0.2) * 14} -150T${q + sn(t, 2.6, i * 0.2) * 26} ${-226 - (i % 2) * 50}`} stroke="#2f9a72" strokeWidth={21} fill="none" strokeLinecap="round" />
      ))}
      {[-262, -226, 236, 272].map((q, i) => (
        <path key={q} d={`M${q} -46Q${q - 20} -110 ${q + sn(t, 2.6, i * 0.2) * 14} -150T${q + sn(t, 2.6, i * 0.2) * 26} ${-226 - (i % 2) * 50}`} stroke="#66cf94" strokeWidth={12} fill="none" strokeLinecap="round" />
      ))}
      <ellipse cx={168} cy={-46} rx={48} ry={28} fill="url(#cWhite)" stroke="#8a9db0" strokeWidth={4} />
      <ellipse cx={-150} cy={-42} rx={34} ry={20} fill="#f7c9b8" stroke="#b58474" strokeWidth={4} />
      {o2 > 0 && <Bubbles t={t} x={-176} y={-52} h={320} n={22} w={34} o={o2} />}
      {children}
      <path d={`M-340 ${-370 + sn(t, 1.9) * 3}Q-170 ${-380 - sn(t, 1.9) * 5} 0 -370T340 ${-370 - sn(t, 1.9) * 3}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.95} />
    </g>
    <rect x={-330} y={-420} width={660} height={410} rx={16} fill="none" stroke={COLD} strokeWidth={8} />
    <rect x={-342} y={-432} width={684} height={26} rx={12} fill="url(#cWhite)" stroke={COLD} strokeWidth={6} />
    <rect x={-346} y={-18} width={692} height={26} rx={12} fill="url(#cWhite)" stroke={COLD} strokeWidth={6} />
    <path d="M-298 -376V-80" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.7} />
    <path d="M200 -396L96 -60H142L246 -396Z" fill="#fff" opacity={0.16} />
  </g>
);
/** real bubbles of air, rising. They are not the dissolved gas */
export const Bubbles: React.FC<{t: number; x: number; y: number; h: number; n?: number; w?: number; r?: number; v?: number; o?: number; seed?: number}> = ({t, x, y, h, n = 20, w = 40, r = 9, v = 0.55, o = 1, seed = 0}) => (
  <g opacity={cl(o)}>
    {[...Array(n)].map((_, i) => {
      const q = (t * v * (0.7 + rnd(i * 3 + seed) * 0.6) + rnd(i * 7 + seed)) % 1,
        k = r * (0.4 + rnd(i * 5 + seed) * 0.8) * (0.6 + q * 0.6);
      return (
        <g key={i}>
          <circle cx={x + (rnd(i * 11 + seed) - 0.5) * w * (0.6 + q) + sn(t, 0.9 + rnd(i), rnd(i * 2)) * w * 0.12} cy={y - q * h} r={k} fill="#fff" fillOpacity={0.5} stroke="#fff" strokeWidth={Math.max(1.5, k * 0.2)} />
        </g>
      );
    })}
  </g>
);
/** the little air pump, very keen */
export const Pump: React.FC<{t: number; x: number; y: number; s?: number; on?: number; mood?: Mood; lx?: number}> = ({t, x, y, s = 1, on = 0, mood = 'happy2', lx = 0}) => (
  <g transform={`translate(${x + Math.sin(t * 52) * 2 * on} ${y}) scale(${s * (1 + Math.sin(t * 26) * 0.012 * on)} ${s * (1 - Math.sin(t * 26) * 0.02 * on)})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <ellipse cx={8} cy={4} rx={100} ry={12} fill="#5b6f9a" opacity={0.28} stroke="none" />
    <rect x={-66} y={-14} width={34} height={18} rx={7} fill="#4a6070" />
    <rect x={32} y={-14} width={34} height={18} rx={7} fill="#4a6070" />
    <path d="M-88 -26Q-88 -124 0 -126Q88 -124 88 -26Q88 -10 70 -10H-70Q-88 -10 -88 -26Z" fill="url(#cAqua)" />
    <path d="M-66 -52Q-60 -100 -14 -108" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.8} />
    <g transform="translate(0 -58)">
      <Mien t={t} r={125} gap={0.24} mood={mood} lx={lx} skin="#2cb6c8" ink="#0d3b48" seed={9} />
    </g>
    {[0, 1, 2].map((i) => <path key={i} d={`M${104 + i * 17} ${-86 + i * -4}q10 22 0 44`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={on * Math.abs(sn(t, 0.5, i * 0.2))} />)}
  </g>
);

/* ---- a close-up table top for shots nearer than the painting allows ---- */
export const TableTop: React.FC<{y: number; t: number}> = ({y}) => (
  <g>
    <rect x={-1400} y={y} width={4800} height={900} fill="url(#cTable)" />
    <rect x={-1400} y={y - 5} width={4800} height={9} fill="#a99a90" />
    <rect x={-1400} y={y + 4} width={4800} height={8} fill="#fff" />
    {[...Array(9)].map((_, i) => <path key={i} d={`M${-900 + i * 420} ${y + 30 + rnd(i) * 60}q120 ${20 + rnd(i * 3) * 40} 220 10t240 40`} stroke="#d5dbe4" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />)}
  </g>
);
/** the part of a painting that stands in front of people: draw it again over them (inside <Place>) */
export const Over: React.FC<{id: string; d: string}> = ({id, d}) => (
  <g>
    <clipPath id={'ov' + id}>
      <path d={d} />
    </clipPath>
    <g clipPath={`url(#ov${id})`}>
      <Pic id={id} x={-96} y={-54} w={2112} />
    </g>
  </g>
);
export const TERRACE_TABLE = 'M192 941H1742L2010 1062V1200H-100V1086Z';
export const AQUA_SHELF = 'M166 985H1748L1960 1092V1200H-100V1092Z';
/** the tiny tank at the far end of the terrace. Nobody mentions it */
export const FarTank: React.FC<{t: number; x: number; y: number; s?: number; lx?: number}> = ({t, x, y, s = 1, lx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-84} y={-34} width={168} height={36} rx={8} fill="#fffaf2" stroke={INKY} strokeWidth={4} />
    <ellipse cx={10} cy={4} rx={104} ry={8} fill="#5b6f9a" opacity={0.25} />
    <Tank t={t} x={0} y={-36} s={0.25}>
      <FishFront t={t} x={sn(t, 6) * 26} y={-200} s={1.15} lx={lx} />
    </Tank>
    <Spark x={66} y={-128} r={22 * Math.max(0, sn(t, 3.4)) ** 3} c="#fff" />
  </g>
);

/* ---- big words: strong colour, white edge, thin dark rim ---- */
export const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 100, c = '#ef5a1a', r = 0, children}) => {
  if (t < a || t > b) return null;
  const W = children.split(' '),
    w = W.map((q) => [...q].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.95 : /[iIl.,:!'j]/.test(ch) ? 0.36 : /[ftr]/.test(ch) ? 0.48 : /[A-Z0-9]/.test(ch) ? 0.76 : 0.63), 0) * s),
    sp = s * 0.32,
    all = w.reduce((p, q) => p + q, 0) + sp * (W.length - 1),
    out = pr(t, b - 0.2, b, eio);
  let X = -all / 2;
  const items = W.map((q, i) => {
    const k = t < a + i * 0.08 ? 0 : pr(t, a + i * 0.08, a + i * 0.08 + 0.36, back),
      cx = X + w[i] / 2;
    X += w[i] + sp;
    return {q, k, cx, w: w[i]};
  });
  const layer = (stroke: string, sw: number, fill: string) =>
    items.map(({q, k, cx, w}, i) => (
      <g key={i} transform={`translate(${cx} ${(1 - k) * 60}) scale(${k}) rotate(${(1 - k) * -14})`}>
        <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" paintOrder="stroke" textLength={w} lengthAdjust="spacingAndGlyphs">
          {q}
        </text>
      </g>
    ));
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 4}) rotate(${r + sn(t, 4.3) * 0.5}) scale(${1 - out})`}>
      {layer(NAVY, s * 0.36, NAVY)}
      {layer('#fff', s * 0.25, c)}
    </g>
  );
};
/** heat, wobbling off something */
export const Heat: React.FC<{t: number; x: number; y: number; w?: number; o?: number}> = ({t, x, y, w = 200, o = 1}) => (
  <g opacity={cl(o)} fill="none" strokeLinecap="round" stroke="#ff9a3c" strokeWidth={8}>
    {[0, 1, 2, 3].map((i) => {
      const q = (t * 0.6 + i * 0.27) % 1;
      return <path key={i} d={`M${x + (i - 1.5) * (w / 3)} ${y - q * 80}q16 -18 0 -36t0 -36`} opacity={Math.sin(q * Math.PI) * 0.85} />;
    })}
  </g>
);
/** a sun lounger that fits the boy's "rest" pose standing at the same x, y with the same gh */
export const Lounger: React.FC<{x: number; y: number; gh: number}> = ({x, y, gh}) => {
  const k = gh / 1316;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) translate(${-1011 / 2} ${-1159})`} stroke={INKY} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={560} cy={1160} rx={470} ry={34} fill="#5b6f9a" opacity={0.28} stroke="none" />
      <path d="M330 940L260 1150M760 900L880 1150M330 1150L700 930" stroke={INKY} strokeWidth={34} />
      <path d="M330 940L260 1150M760 900L880 1150M330 1150L700 930" stroke="#e6b27a" strokeWidth={18} />
      <path d="M170 905Q160 860 210 860L640 850Q720 840 760 740L900 300Q920 250 965 268Q1005 285 992 335L870 800Q830 930 700 940L210 946Q176 944 170 905Z" fill="url(#cAqua)" />
      <path d="M700 905Q790 890 820 800L950 330" stroke="#fff" strokeWidth={14} fill="none" opacity={0.6} />
    </g>
  );
};
/** a wall of bubbles that rises over the screen; the shot changes behind it at moment a */
export const Froth: React.FC<{t: number; a: number; c?: string; c2?: string}> = ({t, a, c = '#ffb02e', c2 = '#ffd76a'}) => {
  const q = (t - a) / 0.3;
  if (q <= -1 || q >= 1) return null;
  const y = mix(540, -1980, (q + 1) / 2) + 620; // top edge of the wall
  return (
    <g>
      <rect y={y} width={1920} height={1400} fill={c} />
      {[...Array(22)].map((_, i) => {
        const r = 60 + rnd(i * 3) * 90,
          X = (i % 11) * 192 + rnd(i) * 60;
        return <circle key={i} cx={X} cy={i < 11 ? y + 10 : y + 1390} r={r} fill={i % 3 ? c : c2} />;
      })}
      {[...Array(26)].map((_, i) => <circle key={i} cx={rnd(i * 7) * 1920} cy={y + rnd(i * 3) * 1400} r={14 + rnd(i * 5) * 46} fill="#fff" fillOpacity={0.35} stroke="#fff" strokeWidth={5} />)}
    </g>
  );
};
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff3c8'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );
/** petals on the wind */
export const Petals: React.FC<{t: number; n?: number; seed?: number}> = ({t, n = 14, seed = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const v = 40 + rnd(i + seed) * 60,
        X = ((rnd(i * 7 + seed) * 2100 + t * v * 1.5) % 2100) - 80,
        Y = ((rnd(i * 3 + seed) * 1200 + t * v) % 1200) - 60;
      return <path key={i} d="M0 -11Q11 -4 0 13Q-11 -4 0 -11Z" fill={i % 3 ? '#ff9db0' : '#ffffff'} stroke="#e0708a" strokeWidth={1.4} transform={`translate(${X + sn(t, 2.4, rnd(i)) * 26} ${Y}) rotate(${t * 90 * (rnd(i) - 0.5) + i * 50}) scale(${0.8 + rnd(i * 9) * 0.7} ${0.4 + Math.abs(sn(t, 1.7, rnd(i * 5))) * 0.8})`} />;
    })}
  </g>
);
/** n places spread evenly through a room, a little untidy */
export const spots = (n: number, x0: number, x1: number, y0: number, y1: number, seed = 0): P[] => {
  const c = Math.max(1, Math.round(Math.sqrt((n * (x1 - x0)) / (y1 - y0)))),
    R = Math.ceil(n / c);
  return [...Array(n)].map((_, i) => {
    const r = Math.floor(i / c),
      q = i % c;
    return [mix(x0, x1, (q + 0.5 + (r % 2 ? 0.22 : -0.22) + (rnd(i * 3.3 + seed) - 0.5) * 0.4) / c), mix(y0, y1, (r + 0.5 + (rnd(i * 5.7 + seed) - 0.5) * 0.45) / R)] as P;
  });
};
/** gas guests spread through a room. gone(i) = how far guest i is on its way to the door at `to`; came(i) = how far it is on its way in from `from` */
export const GasCrowd: React.FC<{t: number; n: number; r?: number; kind?: 'gas' | 'oxy'; box: [number, number, number, number]; seed?: number; gone?: (i: number) => number; to?: P; came?: (i: number) => number; from?: P; feel?: (i: number) => Feel; dance?: number; clear?: [number, number, number]}> = ({t, n, r = 38, kind = 'gas', box, seed = 0, gone, to = [960, -80], came, from = [960, -80], feel, dance = 0, clear}) => (
  <g>
    {spots(n, ...box, seed).map(([X, Y], i) => {
      const g = gone ? cl(gone(i)) : 0,
        c = came ? cl(came(i)) : 1;
      if (g >= 1 || c <= 0 || (clear && Math.hypot(X - clear[0], Y - clear[1]) < clear[2])) return null;
      const q = g * g,
        k = 1 - (1 - c) ** 3,
        x = mix(mix(from[0], X, k), to[0], q) + sn(t, 3.4 + rnd(i) * 2, rnd(i * 3)) * 18 * (1 - g),
        y = mix(mix(from[1], Y, k), to[1], g ** 1.4) + sn(t, 2.6 + rnd(i * 2), rnd(i * 5)) * 14 - Math.abs(sn(t, 1.04, (i % 2) * 0.25)) * 26 * dance;
      return <Gas key={i} t={t} x={x} y={y} r={r * (0.82 + rnd(i * 7 + seed) * 0.36) * mix(1, 0.6, q)} kind={kind} seed={i * 1.7 + seed} feel={feel ? feel(i) : g > 0 ? 'joy' : 'ok'} sq={c < 1 ? -0.7 * (1 - c) : 0} look={sn(t, 5, rnd(i))} a={dance ? sn(t, 1.04, (i % 2) * 0.5) * 13 : undefined} />;
    })}
  </g>
);
/** grains mixed evenly through the water: pieces so small that nobody can be picked out. m = 0 whole cubes on the floor, 1 fully mixed */
export const Grains: React.FC<{t: number; m: number; n?: number; r?: number; from: P[]; box?: [number, number, number, number]; kind?: 'salt' | 'sugar'}> = ({t, m, n = 78, r = 12, from, box = [40, 1880, 60, 960], kind = 'salt'}) => (
  <g>
    {spots(n, ...box, 3).map(([X, Y], i) => {
      const [fx, fy] = from[i % from.length],
        d = rnd(i * 2.9) * 0.35,
        q = eio(cl((m - d) / (1 - d))),
        sw = Math.sin(q * Math.PI) * 130;
      if (m <= 0) return null;
      return <Cube key={i} t={t} x={mix(fx, X, q) + sn(t, 4 + rnd(i) * 3, rnd(i * 3)) * 26 + sw * Math.cos(i)} y={mix(fy, Y, q) + sn(t, 3.4 + rnd(i * 2) * 2, rnd(i * 5)) * 20 + sw * Math.sin(i * 2)} r={mix(24, r, q)} kind={kind} seed={i} hat={false} feel={i % 4 ? 'ok' : 'joy'} />;
    })}
  </g>
);
/** froth boiling over the rim of a glass; x, y = the middle of its rim, k = how wild */
export const Foam: React.FC<{t: number; x: number; y: number; s?: number; k: number; run: number}> = ({t, x, y, s = 1, k, run}) => {
  if (k <= 0) return null;
  const B: [number, number, number][] = [];
  for (let i = 0; i < 44; i++) {
    const q = cl(run - rnd(i) * 0.55);
    B.push([(i % 2 ? 1 : -1) * (mix(112, 86, q) + rnd(i * 3) * 16 + sn(t, 0.5, rnd(i)) * 3), q * 300, (15 + rnd(i * 7) * 19) * cl(q * 7)]);
  }
  for (let i = 0; i < 30; i++) {
    const a = Math.PI * (i / 29),
      l = 0.45 + rnd(i * 5) * 0.6;
    B.push([-Math.cos(a) * 118 * (0.5 + l * 0.5), -Math.sin(a) * 104 * l * k + sn(t, 0.36, rnd(i)) * 8, (26 + rnd(i * 3) * 24) * k]);
  }
  for (let i = 0; i < 9; i++) B.push([-92 + i * 23, -26 * k + sn(t, 0.4, rnd(i)) * 5, (30 + rnd(i * 5) * 12) * k]);
  // outline, body, then a light side on each: one soft mass, not a pile of rings
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {B.map(([X, Y, r], i) => r > 1 && <circle key={'o' + i} cx={X} cy={Y} r={r + 5} fill="#f0a83c" />)}
      {B.map(([X, Y, r], i) => r > 1 && <circle key={'b' + i} cx={X} cy={Y} r={r} fill="#ffeab8" />)}
      {B.map(([X, Y, r], i) => r > 1 && <circle key={'l' + i} cx={X - r * 0.12} cy={Y - r * 0.16} r={r * 0.78} fill="#fffaea" />)}
    </g>
  );
};
