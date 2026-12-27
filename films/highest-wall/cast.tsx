// The cast, props and sets of this film. People and places are painted (pictures.json); walls, puffs, townspeople and everything held in a hand is drawn here.
import React from 'react';
import ART from '@film/data/art.json';
import {Clouds, Glow, Layer, Motes, Pic, Place, Shimmer, Txt, back, blink, cl, eio, eo, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const WOOD = '#5b3a1e', // the dark outline used on everything warm, as in the paintings
  NAVY = '#22324d',
  YELLOW = '#f5b324',
  CORAL = '#ef6a55',
  LILAC = '#a78bd8',
  SKY = '#3f9fd0';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** up and down again: 0 at a, 1 half way, 0 at a + d */
export const bump = (t: number, a: number, d = 0.4) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));

/* ---------------- the painted people ---------------- */
const king = {skin: '#c8885c', brow: '#2b2a30'},
  tara = {skin: '#d18f62', brow: '#17162a'};
const PEOPLE = {
  awake: {face: [232, 188, 28], ...king},
  command: {face: [315, 186, 26], ...king, tilt: -3},
  think: {face: [250, 176, 26], ...king, tilt: -12},
  call: {face: [530, 168, 22], ...king, tilt: -6, mouth: false},
  book: {face: [332, 148, 31], ...tara},
  point: {face: [283, 138, 27], ...tara, tilt: 3},
  knock: {face: [386, 146, 27], ...tara, tilt: 2},
  folded: {face: [208, 184, 27], skin: '#cd8d61', brow: '#3a3940'},
  shout: {face: [168, 170, 26], skin: '#cd8d61', brow: '#3a3940', mouth: false},
  trumpet: {face: [192, 168, 24], skin: '#cc8b5f', brow: '#1f1e2c', mouth: false},
  salute: {face: [322, 176, 29], skin: '#cc8b5f', brow: '#1f1e2c'},
  doctor: {face: [205, 142, 27], skin: '#ce8a5f', brow: '#1b1a28'},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
const KING = ART.awake[1] as number;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'awake');
const TURN: Record<Who, number> = {awake: 0, command: 0.6, think: 0.6, call: 0.7, book: 0, point: 0.6, knock: 0.6, folded: -0.6, shout: -0.7, trumpet: 0.7, salute: 0, doctor: 0.6};
/* what stands in front of a drawn mouth, so it has to be painted again on top of it */
const HANDS: Partial<Record<Who, string>> = {
  call: 'M526 246L545 250L556 226L578 204L604 202L614 190L634 190L654 215L668 330L540 336Z',
  shout: 'M56 184H112L117 250L142 262L112 332H56ZM164 262L168 222L180 203L193 194L206 210L217 236L232 252L228 286L212 342L170 332Z',
  trumpet: 'M298 130H476V262H298Z',
};
const PENCIL: Partial<Record<Who, P>> = {book: [250, 150], knock: [298, 148]};
export const TRUMPET: P = [556, 129]; // the mouth of the trumpet, in the picture's own pixels
/** a painted person. Everything they wear or hold that is drawn in code is added here, so it is the same in every scene. `front` is drawn in the picture's own pixels. */
export const Fig: React.FC<{
  t: number; id: Who; x: number; y: number; gh?: number; mood?: Mood; lx?: number; ly?: number; a?: number; shut?: number; flip?: boolean; o?: number; seed?: number; blow?: number; horn?: boolean; ground?: boolean; front?: any; book?: boolean; hands?: string;
}> = ({t, id, x, y, gh = 620, mood = 'calm', lx, ly = 0, a = 0, shut = 0, flip, o = 1, seed = 0.5, blow = 0, horn = true, ground = true, front, book, hands}) => {
  if (o <= 0) return null;
  const k = gh / KING,
    [W, H] = ART[id] as [number, number, string],
    pen = PENCIL[id],
    clip = `hands-${id}-${Math.round(x)}-${Math.round(y)}`,
    over = hands || HANDS[id];
  return (
    <g opacity={cl(o)}>
      {ground && <ellipse cx={x + gh * 0.02} cy={y - gh * 0.008} rx={gh * 0.19} ry={gh * 0.022} fill="#5f5480" opacity={0.26} />}
      <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx ?? TURN[id]} ly={ly} a={a} shut={shut} flip={flip} seed={seed} />
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
        {pen && (
          <g transform={`translate(${pen[0] - 14} ${pen[1] - 25}) rotate(-37)`} stroke="#6b3d12" strokeWidth={3} strokeLinejoin="round">
            <rect x={-54} y={-7} width={14} height={14} rx={6} fill="#ef7d6a" />
            <rect x={-42} y={-7} width={10} height={14} fill="#dfe3e8" />
            <rect x={-32} y={-7} width={68} height={14} fill="#f5b324" />
            <path d="M-32 -2H36" stroke="#ffd97a" strokeWidth={4} />
            <path d="M36 -7L56 0L36 7Z" fill="#f7dcb8" />
          </g>
        )}
        {id === 'call' && <ellipse cx={549} cy={222} rx={13} ry={17 + 3 * sn(t, 0.35)} fill="#6b2230" stroke="#7c2f33" strokeWidth={3} />}
        {id === 'shout' && <ellipse cx={148} cy={232} rx={14} ry={18 + 3 * sn(t, 0.35)} fill="#6b2230" stroke="#7c2f33" strokeWidth={3} />}
        {id === 'trumpet' && (
          <g>
            <ellipse cx={206} cy={208} rx={10 + blow * 9} ry={8 + blow * 9} fill="#e2795a" opacity={0.3 + blow * 0.35} />
            {horn ? (
              <g transform="translate(228 212) rotate(-14.6)" stroke={WOOD} strokeWidth={4} strokeLinejoin="round">
                <ellipse cx={2} rx={6} ry={8} fill="#7c2f33" stroke="none" />
                <path d="M96 0C96 44 212 44 212 0" fill="none" strokeWidth={17} />
                <path d="M96 0C96 44 212 44 212 0" fill="none" stroke="#e9ae33" strokeWidth={9} />
                <path d="M4 -7L18 -5H236Q300 -12 336 -66V66Q300 12 236 5H18L4 7Z" fill="url(#pGold)" />
                <path d="M20 -1H236Q296 -6 326 -42" stroke="#fff3c2" strokeWidth={4} fill="none" />
                <ellipse cx={336} rx={14} ry={66} fill="#c9861f" />
              </g>
            ) : (
              <path d="M210 214q9 6 18 0" stroke="#7c2f33" strokeWidth={5} fill="none" strokeLinecap="round" />
            )}
          </g>
        )}
        {id === 'book' && book && <Ledger x={332} y={400} w={500} />}
        {front}
        {over && (
          <>
            <clipPath id={clip}>
              <path d={over} />
            </clipPath>
            <g clipPath={`url(#${clip})`}>
              <Pic id={id} x={0} y={0} w={W} />
            </g>
          </>
        )}
      </g>
    </g>
  );
};
/** Tara's book: coral cover and a red ribbon, as on the painted pages. x,y = the middle of its lower edge */
export const Ledger: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 500}) => (
  <g transform={`translate(${x} ${y}) scale(${w / 500})`} stroke={WOOD} strokeWidth={5} strokeLinejoin="round">
    <path d="M-250 -104Q-120 -132 0 -96Q120 -132 250 -104V8Q120 -22 0 14Q-120 -22 -250 8Z" fill="#c94f45" />
    <path d="M-236 -112Q-116 -144 0 -106V-2Q-116 -36 -236 -8Z" fill="#fdf5e2" />
    <path d="M236 -112Q116 -144 0 -106V-2Q116 -36 236 -8Z" fill="#fbf0d8" />
    <path d="M-206 -96Q-116 -118 -30 -92M-206 -70Q-116 -92 -30 -66M-206 -44Q-116 -66 -30 -40" fill="none" stroke="#b9a88a" strokeWidth={5} />
    <path d="M22 -104V28L34 16L46 34V-112Z" fill={CORAL} strokeWidth={3} />
  </g>
);
/** a tray held in both fists of `awake` (its own pixels) */
export const Tray: React.FC<{t: number}> = ({t}) => (
  <g stroke={WOOD} strokeWidth={6} strokeLinejoin="round">
    {[0, 1, 2].map((i) => <path key={i} d={`M${176 + i * 58} ${330 - ((t * 20 + i * 9) % 22)}q9 -12 0 -24t0 -24`} fill="none" stroke="#ffffff" strokeWidth={9} opacity={0.75} strokeLinecap="round" />)}
    <path d="M150 350H320Q316 432 270 436H200Q154 432 150 350Z" fill="#7cc0e0" />
    <ellipse cx={235} cy={350} rx={85} ry={17} fill="#f4a24c" />
    <rect x={34} y={432} width={400} height={26} rx={13} fill="#c98b53" />
  </g>
);
export const FISTS = 'M140 385H214V505H140ZM252 385H330V505H252Z';

/* ---------------- colours ---------------- */
type Tone = 'honey' | 'lilac' | 'clinic';
const TONES: Record<Tone, [string, string, string, string]> = {
  honey: ['#e8c792', '#f0d3a2', '#deb97f', '#c59a63'],
  lilac: ['#d6c6e2', '#e2d5ec', '#cab7da', '#a992c0'],
  clinic: ['#fae6b9', '#fff1cf', '#f4d9a2', '#d4ae74'],
};
/** gradients and brick patterns; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {(Object.keys(TONES) as Tone[]).map((k) => {
      const [a, b, c, m] = TONES[k];
      return (
        <pattern key={k} id={'br-' + k} width={138} height={44} patternUnits="userSpaceOnUse">
          <rect width={138} height={44} fill={a} />
          <rect x={46} width={46} height={22} fill={b} />
          <rect x={23} y={22} width={46} height={22} fill={c} />
          <rect x={115} y={22} width={23} height={22} fill={b} />
          <path d="M0 0H138M0 22H138M0 0V22M46 0V22M92 0V22M23 22V44M69 22V44M115 22V44" stroke={m} strokeWidth={3} fill="none" />
        </pattern>
      );
    })}
    <linearGradient id="pGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".5" stopColor="#f3bb3c" />
      <stop offset="1" stopColor="#c07d1c" />
    </linearGradient>
    <linearGradient id="pFade" gradientUnits="userSpaceOnUse" x1="430" x2="606" y1="0" y2="0">
      <stop offset="0" stopColor="#fff" />
      <stop offset="1" stopColor="#000" />
    </linearGradient>
    <mask id="mDuvet" maskUnits="userSpaceOnUse" x={0} y={600} width={900} height={500}>
      <rect x={0} y={600} width={900} height={500} fill="url(#pFade)" />
    </mask>
    <linearGradient id="pDuvet" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="800" y2="945">
      <stop offset="0" stopColor="#fdf9f6" />
      <stop offset=".62" stopColor="#f8f1ef" />
      <stop offset="1" stopColor="#f8f1ef" stopOpacity="0" />
    </linearGradient>
    <linearGradient id="pWarm" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="800" y2="945">
      <stop offset="0" stopColor="#fffec5" />
      <stop offset="1" stopColor="#ffffc3" stopOpacity="0" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#dba36b" />
      <stop offset="1" stopColor="#b57843" />
    </linearGradient>
    <linearGradient id="pSky" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4aa5e6" />
      <stop offset="1" stopColor="#a9def5" />
    </linearGradient>
    <linearGradient id="pSide" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#6a4a86" stopOpacity=".05" />
      <stop offset="1" stopColor="#6a4a86" stopOpacity=".28" />
    </linearGradient>
    <radialGradient id="pPuff" cx=".4" cy=".25" r=".9">
      <stop offset="0" stopColor="#fbf7ff" />
      <stop offset=".5" stopColor="#dccbf6" />
      <stop offset="1" stopColor="#b49ce0" />
    </radialGradient>
  </defs>
);

/* ---------------- walls ---------------- */
/** a piece of wall standing on y, x = its left edge. s = how big the bricks are */
export const Wall: React.FC<{x: number; y: number; w: number; h: number; tone?: Tone; s?: number; crown?: boolean; line?: number}> = ({x, y, w, h, tone = 'honey', s = 1, crown = true, line = 4}) => {
  if (h <= 0) return null;
  const m = TONES[tone][3],
    edge = tone === 'lilac' ? '#7b659a' : '#8a6236',
    n = Math.max(1, Math.round(w / s / 70)),
    g = w / s / n;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {crown &&
        [...Array(n)].map((_, i) => <rect key={i} x={i * g + g * 0.16} y={-h / s - 24} width={g * 0.68} height={26} fill={TONES[tone][1]} stroke={edge} strokeWidth={line / s} />)}
      <rect x={0} y={-h / s} width={w / s} height={h / s} fill={`url(#br-${tone})`} />
      <path d={`M0 0V${-h / s}H${w / s}V0`} fill="none" stroke={edge} strokeWidth={line / s} />
      <rect x={0} y={-h / s} width={w / s} height={9} fill={m} opacity={0.35} />
    </g>
  );
};
/** one brick, its middle at x, y */
export const Brick: React.FC<{x: number; y: number; w?: number; tone?: Tone; a?: number; ribbon?: boolean; o?: number}> = ({x, y, w = 60, tone = 'honey', a = 0, ribbon, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 60})`} stroke={tone === 'lilac' ? '#7b659a' : '#8a6236'} strokeWidth={3} strokeLinejoin="round" opacity={o}>
    <path d="M-30 -10L-22 -20H36L30 -10ZM30 -10L36 -20V6L30 16Z" fill={TONES[tone][2]} />
    <rect x={-30} y={-10} width={60} height={26} rx={3} fill={TONES[tone][1]} />
    {ribbon && (
      <g fill="#ffcf3f" stroke="#9a6410">
        <rect x={-6} y={-10} width={12} height={26} />
        <path d="M0 -14Q-24 -40 -28 -20Q-28 -8 0 -14Q24 -40 28 -20Q28 -8 0 -14Z" />
      </g>
    )}
  </g>
);

/* ---------------- the cough ---------------- */
const BLOBS: [number, number, number][] = [[-36, 8, 23], [-14, -14, 30], [18, -11, 28], [39, 9, 21], [2, 14, 30]];
export type Nap = 'sleepy' | 'wow' | 'sleep' | 'side';
/** the cough: a small soft puff with two sleepy eyes. It is not wicked, it just comes along. About 110 px wide at s = 1 */
export const Puff: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; o?: number; look?: number; up?: number; mood?: Nap}> = ({t, x, y, s = 1, seed = 0, o = 1, look = 0, up = 0, mood = 'sleepy'}) => {
  if (o <= 0.01 || s <= 0.01) return null;
  const b = blink(t, rnd(seed) * 2);
  return (
    <g transform={`translate(${x + sn(t, 3.7, rnd(seed)) * 5 * s} ${y + sn(t, 2.6, rnd(seed * 3)) * 7 * s}) rotate(${sn(t, 4.1, rnd(seed)) * 5}) scale(${s * (1 + 0.03 * sn(t, 1.9, rnd(seed)))} ${s * (1 - 0.03 * sn(t, 1.9, rnd(seed)))})`} opacity={cl(o)}>
      {BLOBS.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#8d76bd" stroke="#8d76bd" strokeWidth={8} />)}
      {BLOBS.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="url(#pPuff)" />)}
      {[-13, 13].map((d) =>
        mood === 'sleep' ? (
          <path key={d} d={`M${d - 8} 0q8 8 16 0`} stroke="#4b3a75" strokeWidth={4} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-1} rx={8.5} ry={mood === 'wow' ? 11 : 9} fill="#fff" stroke="#6a55a0" strokeWidth={2} />
            <circle cx={d + look * 3.6} cy={mood === 'wow' ? -1 + up * 5 : 1.5 + up * 3} r={4.6} fill="#3a2c60" />
            {mood !== 'wow' && <path d={`M${d - 9} ${mix(-0.5, 5, b)}A9 10 0 0 1 ${d + 9} ${mix(-0.5, 5, b)}Q${d} ${mix(3, 11, b)} ${d - 9} ${mix(-0.5, 5, b)}Z`} fill="#cdb8ee" stroke="#6a55a0" strokeWidth={2} strokeLinejoin="round" />}
          </g>
        ),
      )}
      {mood === 'wow' ? <ellipse cy={18} rx={4.5} ry={6} fill="#6a4f9c" /> : <path d="M-5 16q5 4 10 0" stroke="#6a4f9c" strokeWidth={3.4} fill="none" strokeLinecap="round" />}
    </g>
  );
};
/** one cough: three short strokes, then a puff that drifts off to one side and fades. a = the moment */
export const Hack: React.FC<{t: number; a: number; x: number; y: number; dir?: number; s?: number; rise?: number; far?: number; life?: number; seed?: number}> = ({t, a, x, y, dir = 1, s = 0.6, rise = 90, far = 120, life = 2.4, seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > life) return null;
  const p = 1 - Math.exp(-d * 2.6),
    q = d / 0.35;
  return (
    <g>
      {q < 1 &&
        [-28, 0, 28].map((g) => {
          const r = ((g - 8) * Math.PI) / 180,
            c = Math.cos(r) * dir,
            z = Math.sin(r);
          return <path key={g} d={`M${x + c * 46 * s * (0.6 + q)} ${y + z * 46 * s * (0.6 + q)}L${x + c * 92 * s * (0.5 + q)} ${y + z * 92 * s * (0.5 + q)}`} stroke="#7a62b5" strokeWidth={9 * s * (1 - q) + 2} strokeLinecap="round" />;
        })}
      <Puff t={t} x={x + dir * (20 + far * p)} y={y - rise * p - d * 14} s={s * pr(d, 0, 0.35, back)} seed={seed} look={dir * 0.8} o={1 - pr(d, life * 0.6, life)} />
    </g>
  );
};
/** the jerk of a body that coughs, in degrees */
export const jerk = (t: number, ...a: number[]) => a.reduce((s, k) => s + bump(t, k - 0.08, 0.34) * 7 + bump(t, k + 0.22, 0.3) * 4, 0);

/* ---------------- townspeople, drawn ---------------- */
const CLOTH = ['#ef7d6a', '#5aa7d6', '#f2b53c', '#57b39a', '#e58fb1', '#7f8fd8', '#fbf2df', '#9ccf6a', '#c98bd0', '#f29a5b'],
  SKIN = ['#d29468', '#c4845a', '#dca77c', '#b87a51'],
  LEGS = ['#3b5272', '#f1e3c6', '#6a7f9e', '#7a5a48', '#456b7d'];
export type Arm = 'down' | 'wave' | 'elbow' | 'hold' | 'up' | 'link' | 'give';
type Look = {kind?: 'guard' | 'baker' | 'soldier'; old?: boolean; child?: boolean; cloth?: number; hair?: number};
/** a townsperson about 205 px tall at s = 1, standing on y */
export const Townie: React.FC<
  {t: number; x: number; y: number; s?: number; seed?: number; walk?: number; arm?: Arm; mood?: 'calm' | 'joy' | 'sick' | 'oh' | 'sleep'; look?: number; o?: number; flip?: boolean; a?: number; hat?: boolean; front?: any; legs?: boolean} & Look
> = ({t, x, y, s = 1, seed = 0, walk = 0, arm = 'down', mood = 'calm', look = 0, o = 1, flip, a = 0, kind, old, child, cloth, hair, hat = true, front, legs = true}) => {
  if (o <= 0 || s <= 0) return null;
  const guard = kind === 'guard',
    sold = kind === 'soldier',
    c = guard ? '#33496e' : sold ? '#8ea2b8' : kind === 'baker' ? '#fdfaf2' : CLOTH[cloth ?? Math.floor(rnd(seed * 7.31 + 1) * CLOTH.length)],
    skin = SKIN[Math.floor(rnd(seed * 3.7 + 2) * 4)],
    leg = guard ? '#f1e3c6' : sold ? '#5f7389' : LEGS[Math.floor(rnd(seed * 5.9 + 3) * LEGS.length)],
    h = hair ?? (guard || sold || kind === 'baker' ? 0 : Math.floor(rnd(seed * 9.1 + 4) * 5)),
    hc = old ? '#c3c6d0' : '#3a2f3d',
    long = !guard && !sold && rnd(seed * 4.3 + 5) > 0.45,
    ph = (t * 2.1 + rnd(seed)) * Math.PI * 2,
    sw = Math.sin(ph) * 24 * walk,
    bob = walk ? Math.abs(Math.cos(ph)) * 5 * walk : Math.abs(sn(t, 2.3, rnd(seed))) * 1.5,
    K = s * (child ? 0.68 : 1) * (0.95 + rnd(seed * 2.2) * 0.1),
    line = {stroke: '#3b3040', strokeWidth: 3.4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    shut = mood === 'sleep' ? 1 : blink(t, rnd(seed) * 2.7),
    cuff = guard ? CORAL : c;
  const limb = (d: string, col = c) => (
    <>
      <path d={d} fill="none" stroke="#3b3040" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={col} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
  const hand = (hx: number, hy: number) => <circle cx={hx} cy={hy} r={9.5} fill={guard ? '#fff' : skin} {...line} strokeWidth={3.4} />;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -K : K} ${K})`} opacity={cl(o)}>
      {legs && <ellipse cx={4} cy={1} rx={44} ry={8} fill="#5f5480" opacity={0.25} />}
      {legs &&
        [-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 13} -90) rotate(${d * sw * 0.8})`} {...line}>
            <rect x={-10} y={0} width={20} height={82} rx={8} fill={leg} />
            <path d="M-11 90Q-12 76 0 76Q18 78 19 90Z" fill={sold || guard ? '#2d3a52' : '#8a5a3c'} />
          </g>
        ))}
      <g transform={`translate(0 ${-bob - 24})`}>
        {h === 1 && <path d="M-27 -176Q-33 -134 -22 -128H22Q33 -134 27 -176Z" fill={hc} {...line} />}
        {h === 4 && <path d={`M22 -150Q${40 + sn(t, 3, rnd(seed)) * 3} -130 ${34 + sn(t, 3, rnd(seed)) * 4} -92`} fill="none" stroke={hc} strokeWidth={15} strokeLinecap="round" />}
        {h === 2 && <circle cx={0} cy={-203} r={13} fill={hc} {...line} />}
        {arm !== 'link' && arm !== 'up' && (arm === 'down' ? limb(`M-28 -122L${-38 - sw * 0.3} -94L${-34 + sw * 0.6} -70`) : null)}
        {arm === 'down' && hand(-34 + sw * 0.6, -68)}
        <path d={`M-24 -138Q-36 -136 -37 -118L${long ? -40 : -34} ${long ? -36 : -58}Q0 ${long ? -28 : -50} ${long ? 40 : 34} ${long ? -36 : -58}L37 -118Q36 -136 24 -138Z`} fill={c} {...line} />
        <path d={`M16 -136Q30 -132 32 -116L${long ? 36 : 30} ${long ? -36 : -58}L14 -52Q22 -90 16 -136Z`} fill={NAVY} opacity={0.1} />
        {guard ? (
          <g fill={YELLOW}>
            <path d="M-13 -140H13L8 -126H-8Z" fill={CORAL} {...line} strokeWidth={3} />
            {[-112, -96, -80].map((q) => <circle key={q} cy={q} r={3.4} />)}
          </g>
        ) : sold ? (
          <path d="M-32 -124L30 -66M-13 -140H13" stroke="#e8edf2" strokeWidth={8} strokeLinecap="round" />
        ) : long ? (
          <path d="M-9 -138L0 -118L9 -138M0 -118V-90" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.85} />
        ) : (
          <path d="M-13 -139L0 -104L13 -139Z" fill="#fffdf6" {...line} strokeWidth={3} />
        )}
        {kind === 'baker' && <path d="M-20 -112H20V-62H-20Z" fill="#f2b53c" opacity={0.55} />}
        <rect x={-9} y={-150} width={18} height={16} fill={skin} />
        <g transform="translate(0 -142) scale(.86) translate(0 142)">
        <ellipse cy={-172} rx={28} ry={32} fill={skin} {...line} />
        {[-29, 29].map((d) => <circle key={d} cx={d} cy={-168} r={6} fill={skin} {...line} strokeWidth={3} />)}
        <path d={h === 3 ? 'M-30 -174Q-35 -209 0 -208Q35 -209 30 -174Q27 -194 6 -197Q-22 -199 -30 -174Z' : 'M-30 -172Q-35 -209 0 -208Q35 -209 30 -172Q26 -190 12 -194Q-12 -190 -30 -172Z'} fill={hc} {...line} />
        {[-10, 10].map((d) =>
          shut > 0.5 || mood === 'joy' ? (
            <path key={d} d={`M${d - 5} ${mood === 'joy' ? -167 : -170}q5 ${mood === 'joy' ? -7 : 5} 10 0`} stroke={NAVY} strokeWidth={3.4} fill="none" strokeLinecap="round" />
          ) : (
            <ellipse key={d} cx={d + look * 5} cy={-169} rx={3.8} ry={mood === 'oh' ? 6 : 4.8} fill={NAVY} />
          ),
        )}
        {mood === 'sick' && <path d="M-17 -178l11 -5M17 -178l-11 -5" stroke={NAVY} strokeWidth={3} strokeLinecap="round" />}
        {mood === 'oh' ? (
          <ellipse cx={look * 4} cy={-153} rx={4.4} ry={5.4} fill="#7c2f33" />
        ) : (
          <path d={mood === 'joy' ? 'M-8 -157Q0 -145 8 -157Z' : mood === 'sick' ? 'M-7 -152q7 -6 14 0' : 'M-6 -155q6 4 12 0'} fill={mood === 'joy' ? '#7c2f33' : 'none'} stroke="#7c2f33" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
        )}
        {mood === 'sick' && <ellipse cy={-160} rx={5} ry={4} fill="#e2795a" opacity={0.7} />}
        {guard && hat && (
          <g {...line}>
            <path d="M-34 -190Q-40 -222 0 -222Q40 -222 34 -190Z" fill="#33496e" />
            <rect x={-32} y={-196} width={64} height={12} rx={4} fill={CORAL} />
            <path d="M-26 -184Q0 -172 26 -184Z" fill="#22324d" />
          </g>
        )}
        {kind === 'baker' && <path d="M-28 -190Q-46 -214 -22 -222Q0 -242 22 -222Q46 -214 28 -190Z" fill="#fff" {...line} />}
        </g>
        {arm === 'down' && (
          <>
            {limb(`M28 -122L${38 + sw * 0.3} -94L${34 + sw * 0.6} -70`)}
            {hand(34 + sw * 0.6, -68)}
          </>
        )}
        {arm === 'wave' && (
          <>
            {limb('M-28 -122L-40 -94L-35 -70')}
            {hand(-35, -68)}
            {limb(`M28 -122L52 -140L${58 + sn(t, 0.7, rnd(seed)) * 12} -178`)}
            {hand(58 + sn(t, 0.7, rnd(seed)) * 13, -182)}
          </>
        )}
        {arm === 'up' && (
          <>
            {limb('M-28 -122L-46 -160L-34 -206')}
            {limb('M28 -122L46 -160L34 -206')}
            {hand(-33, -210)}
            {hand(33, -210)}
          </>
        )}
        {arm === 'link' && (
          <>
            {limb('M-28 -122L-52 -96')}
            {limb('M28 -122L52 -96')}
          </>
        )}
        {(arm === 'hold' || arm === 'give') && (
          <>
            {front && <g transform={arm === 'give' ? 'translate(52 -104)' : 'translate(0 -92)'}>{front}</g>}
            {limb(arm === 'give' ? 'M-28 -122L-16 -92L34 -94' : 'M-30 -122L-44 -92L-22 -78')}
            {limb(arm === 'give' ? 'M28 -122L46 -92' : 'M30 -122L44 -92L22 -78')}
            {hand(arm === 'give' ? 38 : -20, arm === 'give' ? -94 : -78)}
            {hand(arm === 'give' ? 50 : 20, arm === 'give' ? -90 : -78)}
          </>
        )}
        {arm === 'elbow' && (
          <>
            {limb('M-28 -122L-40 -94L-35 -70')}
            {hand(-35, -68)}
            {limb('M29 -124L-10 -150L-44 -180')}
            {hand(-48, -184)}
          </>
        )}
      </g>
      {sold && hat && <TallHat x={0} y={-207 - bob} s={0.9} />}
    </g>
  );
};
export const TallHat: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={NAVY} strokeWidth={4} strokeLinejoin="round">
    <path d="M-28 0L-25 -92Q0 -104 25 -92L28 0Z" fill="#7890ab" />
    <path d="M8 -99Q18 -98 25 -92L28 0H12Z" fill={NAVY} opacity={0.14} stroke="none" />
    <path d="M-28 -14H28V0H-28Z" fill="#dfe7ee" />
    <ellipse cy={1} rx={38} ry={8} fill="#5f7793" />
  </g>
);

/* ---------------- the places ---------------- */
/** a part of a painting again, on top of whatever stands behind it */
export const Over: React.FC<{id: string; d: string; name: string}> = ({id, d, name}) => (
  <g>
    <clipPath id={name}>
      <path d={d} />
    </clipPath>
    <g clipPath={`url(#${name})`}>
      <Pic id={id} x={-96} y={-54} w={2112} />
    </g>
  </g>
);
export const TABLE = 'M383 964H1503L1712 1140H190Z';
export const ARCH = 'M718 962V470A242 242 0 0 1 1202 470V962Z';
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; c?: string; sit?: boolean; flip?: boolean}> = ({t, x, y, s = 1, seed = 0, c = '#ffffff', sit, flip}) => {
  const f = sit ? 0 : Math.sin(t * 11 + seed * 5);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={NAVY} strokeWidth={3.4} strokeLinejoin="round" strokeLinecap="round">
      {sit && <path d="M-4 16v14M8 16v14" stroke="#e0862f" />}
      <path d="M-46 -4L-22 -8Q-8 -20 14 -16Q26 -30 38 -18L52 -13L38 -9Q32 14 4 18Q-18 18 -22 2Z" fill={c} />
      <circle cx={33} cy={-17} r={2.6} fill={NAVY} stroke="none" />
      <path d="M40 -17L54 -13L39 -10Z" fill="#f29a3c" strokeWidth={2.4} />
      {sit ? <path d="M-16 -4Q0 -12 14 0Q2 14 -16 6Z" fill="#d8e6f1" /> : <path d={`M-10 -6Q${-22} ${-24 - f * 24} ${-34} ${-22 - f * 40}Q${2} ${-30 - f * 26} 12 -6Z`} fill="#d8e6f1" />}
    </g>
  );
};
const Flock: React.FC<{t: number; y: number; n?: number; seed?: number; v?: number}> = ({t, y, n = 3, seed = 0, v = 60}) => (
  <g>
    {[...Array(n)].map((_, i) => <Bird key={i} t={t} x={((t * v + rnd(seed + i) * 2300) % 2300) - 180} y={y + rnd(i * 3 + seed) * 90 + sn(t, 3, rnd(i)) * 12} s={0.42 + rnd(i * 5) * 0.2} seed={i} />)}
  </g>
);

/** the tower clock. droop bends its tired hands down */
export const Clock: React.FC<{x: number; y: number; r: number; h: number; m: number; droop?: number}> = ({x, y, r, h, m, droop = 0}) => {
  const arm = (g: number, l: number, w: number) => {
    const c = Math.cos(((g - 90) * Math.PI) / 180) * l * r,
      s = Math.sin(((g - 90) * Math.PI) / 180) * l * r;
    return <path d={`M0 0Q${mix(c / 2, c * 0.75, droop)} ${mix(s / 2, s * 0.75 - r * 0.1 * droop, droop)} ${mix(c, c * 0.8 + r * 0.14, droop)} ${mix(s, r * 0.72, droop)}`} stroke={NAVY} strokeWidth={w * r} fill="none" strokeLinecap="round" />;
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.06} fill="#fffaf0" stroke="#a8812f" strokeWidth={r * 0.17} />
      <circle r={r * 1.13} fill="none" stroke={WOOD} strokeWidth={r * 0.05} />
      {[...Array(12)].map((_, i) => <rect key={i} x={-r * 0.03} y={-r * 0.92} width={r * 0.06} height={r * (i % 3 ? 0.12 : 0.2)} fill={NAVY} transform={`rotate(${i * 30})`} />)}
      {arm(((h % 12) + m / 60) * 30, 0.5, 0.12)}
      {arm(m * 6, 0.78, 0.08)}
      <circle r={r * 0.09} fill={CORAL} />
    </g>
  );
};
export const ROW = 22; // one row of bricks on the wall in the square
const HOLES = 'M-120 -400H2100V356H1627L1662 211L1888 226V140L1900 128L1920 356H-120Z M213 202L326 -20H346L441 202L428 214V360H228V214Z M-120 128H28L124 336V360H-120Z';
/** the town square. rows = how many rows have been put on top of the painted wall, new = how many of those are the clinic's lighter bricks */
export const Square: React.FC<{t: number; v: View; rows?: number; clinic?: number; h?: number; m?: number; droop?: number; behind?: any; children?: any; birds?: boolean; name?: string}> = ({t, v, rows = 0, clinic = 0, h = 5, m = 50, droop = 0, behind, children, birds = true, name = 'sq'}) => {
  const own = Math.max(0, rows - clinic);
  return (
    <g>
      <Place id="square" v={v} d={1}>
        {birds && <Flock t={t} y={36} n={3} seed={2} />}
        <clipPath id={name}>
          <path d={HOLES} clipRule="evenodd" />
        </clipPath>
        <g clipPath={`url(#${name})`}>
          {behind}
          {rows > 0 && (
            <g>
              <Wall x={-60} y={330} w={2040} h={own * ROW + 30} crown={clinic <= 0} />
              {clinic > 0 && <Wall x={-60} y={300 - own * ROW} w={2040} h={Math.min(rows, clinic) * ROW} tone="clinic" />}
            </g>
          )}
        </g>
        <Clock x={300} y={240} r={41} h={h} m={m} droop={droop} />
        {children}
      </Place>
      <Motes t={t} n={16} c="#fff6d8" o={0.6} r={3} />
    </g>
  );
};
/** the top of the king's wall, the queen's wall across the clouds. extra = rows on top of hers; far = whoever stands behind her wall */
const TEETH = `M-100 484H2020V786H-100Z ${[...Array(30)].map((_, i) => `M${-98 + i * 66.7} 464h46v24h-46Z`).join('')}`;
export const Top: React.FC<{t: number; v: View; extra?: number; far?: any; sky?: any; mist?: any; children?: any; name?: string}> = ({t, v, extra = 0, far, sky, mist, children, name = 'tp'}) => (
  <g>
    <Place id="walltop" v={v} d={1}>
      <Clouds t={t} y={150} n={3} c="#ffffff" o={0.55} v={22} s={0.7} seed={3} />
      <Flock t={t} y={170} n={2} seed={7} v={48} />
      {sky}
      {far}
      {far && extra <= 0 && <Over id="walltop" d={TEETH} name={name} />}
      {extra > 0 && <Wall x={-100} y={510} w={1892} h={extra} tone="lilac" />}
      {mist}
      <g opacity={0.8}>
        <Clouds t={t} y={742} n={5} c="#ffffff" o={0.8} v={-16} s={0.9} seed={11} />
      </g>
      <Over id="walltop" d="M-100 786H2020V1140H-100Z" name={name + 'p'} />
      {children}
    </Place>
  </g>
);
/** the gate seen from inside the kingdom. open 1 = wide open. out = what stands outside */
export const Gate: React.FC<{t: number; v: View; open?: number; out?: any; children?: any; name?: string; bolt?: number}> = ({t, v, open = 1, out, children, name = 'gt', bolt = 1}) => {
  const leaf = (d: number) => {
    const hx = d < 0 ? 718 : 1202,
      k = mix(1, 0.1, open);
    return (
      <g key={d} transform={`translate(${hx} 0) scale(${k} 1) translate(${-hx} 0)`}>
        <clipPath id={name + 'l' + d}>
          <rect x={d < 0 ? 700 : 960} y={200} width={d < 0 ? 260 : 262} height={800} />
        </clipPath>
        <g clipPath={`url(#${name}l${d})`}>
          <path d={ARCH} fill="url(#pWood)" stroke={WOOD} strokeWidth={9} />
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${718 + i * 81 + 40} 230V962`} stroke="#8a5930" strokeWidth={4} opacity={0.7} />)}
          {[420, 690, 890].map((y) => (
            <g key={y}>
              <rect x={718} y={y} width={484} height={26} fill="#8fa0b3" stroke={NAVY} strokeWidth={4} />
              {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={756 + i * 81} cy={y + 13} r={5} fill="#dfe7ee" stroke={NAVY} strokeWidth={2} />)}
            </g>
          ))}
          <path d="M960 200V962" stroke={WOOD} strokeWidth={6} />
        </g>
      </g>
    );
  };
  return (
    <g>
      <Place id="gate" v={v} d={1}>
        <clipPath id={name + 'o'}>
          <path d={ARCH} />
        </clipPath>
        <g clipPath={`url(#${name}o)`}>
          <Clouds t={t} y={330} n={4} c="#ffffff" o={0.6} v={20} s={0.4} seed={1} />
          {out}
          {leaf(-1)}
          {leaf(1)}
        </g>
        {open < 0.05 && (
          <g transform={`translate(${mix(-150, 0, bolt)} 0)`} stroke={NAVY} strokeWidth={5}>
            <rect x={830} y={574} width={260} height={30} rx={14} fill="#a9b8c8" />
            <rect x={858} y={562} width={26} height={54} rx={6} fill="#7e90a5" />
            <rect x={1036} y={562} width={26} height={54} rx={6} fill="#7e90a5" />
          </g>
        )}
        {children}
      </Place>
      <Motes t={t} n={14} c="#fff6d8" o={0.6} r={3} />
    </g>
  );
};
/** both towns from high up, with the two walls between them: his on the left, hers on the right */
export const Twin: React.FC<{t: number; v: View; his?: number; hers?: number; back?: any; children?: any; walls?: number; flood?: number; clinic?: number}> = ({t, v, his = 170, hers = 160, back: behind, children, walls = 1, flood = 0, clinic = 0}) => {
  const one = (d: number, H: number, tone: Tone) => {
    const nx = d < 0 ? 772 : 1142,
      fx = d < 0 ? 893 : 1018,
      ny = 842,
      fy = 500,
      F = H * 0.36,
      edge = tone === 'lilac' ? '#7b659a' : '#8a6236',
      x0 = d < 0 ? nx - 92 : nx;
    const side = [...Array(9)].map((_, i) => {
      const q = 1 - Math.pow(1 - i / 8, 1.7);
      return [mix(nx, fx, q), mix(ny, fy, q), mix(H, F, q)];
    });
    return (
      <g>
        <path d={`M${nx} ${ny}L${fx} ${fy}V${fy - F}L${nx} ${ny - H}Z`} fill={TONES[tone][2]} stroke={edge} strokeWidth={3} strokeLinejoin="round" />
        {[...Array(Math.max(1, Math.round(H / 26)))].map((_, i, A) => {
          const q = i / A.length;
          return <path key={i} d={`M${nx} ${ny - H * q}L${fx} ${fy - F * q}`} stroke={TONES[tone][3]} strokeWidth={2} opacity={0.7} />;
        })}
        {side.slice(0, 8).map(([x, y, h], i) => (
          <path key={i} d={`M${x} ${y - h}v${-14 * (1 - i * 0.08)}L${mix(x, side[i + 1][0], 0.55)} ${mix(y - h, side[i + 1][1] - side[i + 1][2], 0.55) - 14 * (1 - i * 0.08)}V${mix(y - h, side[i + 1][1] - side[i + 1][2], 0.55)}Z`} fill={TONES[tone][1]} stroke={edge} strokeWidth={2.4} strokeLinejoin="round" />
        ))}
        <path d={`M${nx} ${ny}L${fx} ${fy}V${fy - F}L${nx} ${ny - H}Z`} fill="#6a4a86" opacity={0.1} />
        <Wall x={x0} y={ny + 4} w={92} h={H + 4} tone={tone} s={0.6} line={3} />
        {d < 0 && clinic > 0 && <Wall x={x0} y={ny - H + clinic} w={92} h={clinic} tone="clinic" s={0.6} line={3} />}
      </g>
    );
  };
  return (
    <g>
      <Place id="twin" v={v} d={1}>
        {/* plain town halls: nothing on the tip of the tower, square windows */}
        <rect x={1467} y={254} width={13} height={24} fill="#b5dfef" />
        {[[350, 478, 15, 26, 0], [404, 476, 9, 19, 1], [430, 472, 9, 19, 1], [455, 468, 9, 19, 1], [1508, 496, 9, 21, 2], [1532, 496, 9, 21, 2], [1557, 498, 9, 21, 2], [1607, 491, 15, 27, 3]].map(([x, y, w, h, k], i) => (
          <g key={i}>
            <rect x={x - w} y={y - h} width={w * 2} height={h * 2} fill={['#b6a68c', '#f4d9a2', '#b2a9bb', '#e8d6e2'][k]} />
            <rect x={x - w * 0.55} y={y - h * 0.5} width={w * 1.1} height={h} fill="#7f93b8" stroke="#5a4a55" strokeWidth={2} />
          </g>
        ))}
        <Clouds t={t} y={120} n={4} c="#ffffff" o={0.6} v={20} s={0.7} seed={5} />
        {behind}
        {flood > 0 && <path d={`M150 748Q230 ${760 - 18 * flood} 300 870Q400 ${915 - 26 * flood} 620 ${905 - 22 * flood}T1180 ${896 - 22 * flood}Q1400 ${880 - 24 * flood} 1620 ${935 - 26 * flood}Q1790 990 1850 1090H1650Q1600 ${1000 + 26 * flood} 1400 ${940 + 24 * flood}Q1200 ${945 + 26 * flood} 900 ${955 + 22 * flood}Q560 ${965 + 26 * flood} 400 ${925 + 24 * flood}Q230 ${880 + 26 * flood} 150 748Z`} fill="#6cb7e2" opacity={0.92 * cl(flood * 2)} />}
        <Shimmer t={t} x0={380} x1={1180} y0={900} y1={945} n={16} c="#ffffff" o={0.7} />
        <Shimmer t={t} x0={1380} x1={1620} y0={895} y1={935} n={6} c="#ffffff" o={0.7} seed={4} />
        <Flock t={t} y={210} n={3} seed={4} v={44} />
        {walls > 0 && (
          <g opacity={walls}>
            {one(-1, his, 'honey')}
            {one(1, hers, 'lilac')}
          </g>
        )}
        {children}
      </Place>
    </g>
  );
};
/** the open pages of Tara's book */
export const Pages: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="pages" v={v} d={1}>
      <Clouds t={t} y={60} n={4} c="#ffffff" o={0.7} v={26} s={0.55} seed={9} />
      {children}
    </Place>
    <Motes t={t} n={14} c="#ffe9b0" o={0.6} r={3.4} />
  </g>
);
export const Street: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="street" v={v} d={1}>
      <Clouds t={t} y={110} n={3} c="#ffffff" o={0.6} v={24} s={0.7} seed={6} />
      <Flock t={t} y={90} n={2} seed={12} />
      {children}
    </Place>
    <Motes t={t} n={16} c="#ffffff" o={0.6} r={3.4} />
  </g>
);
/** the sitting room; behind = people on the far side of the table, children = things on the table */
export const Home: React.FC<{t: number; v: View; behind?: any; children?: any; air?: any; soft?: boolean; name?: string}> = ({t, v, behind, children, air, soft, name = 'hm'}) => (
  <g>
    <Place id={soft ? 'home_blur' : 'home'} v={v} d={1}>
      {air}
      {[0, 1].map((i) => <path key={i} d={`M${345 + i * 505} 40L${200 + i * 505 + sn(t, 9) * 20} 1000H${560 + i * 505 + sn(t, 9) * 20}L${665 + i * 505} 40Z`} fill="#fffbe0" opacity={0.13} />)}
      {behind}
      {!soft && <Over id="home" d={TABLE} name={name} />}
      {children}
    </Place>
    <Motes t={t} n={22} c="#fff3c4" o={0.7} r={3.4} />
  </g>
);

/* ---------------- the king's bedroom ---------------- */
/** the beads on the wall over the bed: little bricks he counts, little windows at the end */
export const Beads: React.FC<{t: number; done?: number; n?: number; lit?: number; hit?: number}> = ({t, done = 0, n = 13, lit = 0, hit = -9}) => {
  const pt = (q: number): P => [mix(70, 590, q), 372 + Math.sin(q * Math.PI) * 74 + sn(t, 3.3, q) * 1.6];
  return (
    <g>
      <path d={'M' + [...Array(21)].map((_, i) => pt(i / 20).join(' ')).join('L')} fill="none" stroke="#a8793f" strokeWidth={5} />
      {[0, 1].map((q) => <circle key={q} cx={pt(q)[0]} cy={pt(q)[1]} r={10} fill="url(#pGold)" stroke={WOOD} strokeWidth={4} />)}
      {[...Array(n)].map((_, i) => {
        const p = pr(done, i, i + 0.7),
          q = mix(0.3 + i * 0.052, 0.05 + i * 0.05, p),
          [x, y] = pt(q),
          [x2, y2] = pt(q + 0.01),
          g = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI,
          on = cl(lit * n - i),
          shake = i === n - 1 ? bump(t, hit, 0.4) * 10 : 0;
        return (
          <g key={i} transform={`translate(${x + shake} ${y}) rotate(${g})`} stroke="#8a6236" strokeWidth={3}>
            <rect x={-12} y={-19} width={24} height={38} rx={4} fill={mixc('#f0cf9a', '#ffe56b', on)} />
            {on > 0 ? (
              <g opacity={on}>
                <rect x={-7} y={-13} width={14} height={26} fill="#fff8cf" strokeWidth={2} />
                <path d="M0 -13V13M-7 0H7" strokeWidth={2} />
              </g>
            ) : (
              <path d="M-12 -6H12M-12 7H12M0 -19V-6M0 7V19" stroke="#c59a63" strokeWidth={2} />
            )}
          </g>
        );
      })}
    </g>
  );
};
/** the king in bed. up: 0 = only his eyes over the blanket, 1 = sitting up */
export const InBed: React.FC<{t: number; up?: number; mood?: Mood; lx?: number; ly?: number; shut?: number; front?: any; a?: number; warm?: number}> = ({t, up = 1, mood = 'calm', lx = 0, ly = 0, shut = 0, front, a = 0, warm = 0}) => (
  <g>
    <clipPath id="inbed">
      <rect x={-100} y={-100} width={1200} height={968} />
    </clipPath>
    <g clipPath="url(#inbed)">
      <Fig t={t} id="awake" x={330} y={mix(1392, 1178, up)} gh={640} mood={mood} lx={lx} ly={ly} shut={shut} ground={false} a={a} front={front} />
    </g>
    <path d={`M188 890Q196 ${838 + up * 10} 246 ${822 + up * 16}Q330 ${782 + up * 40 + sn(t, 3.2) * 3} 430 ${818 + up * 16}Q520 836 610 850L640 960H180Z`} fill="url(#pDuvet)" mask="url(#mDuvet)" />
    {warm > 0 && <path d={`M188 890Q196 ${838 + up * 10} 246 ${822 + up * 16}Q330 ${782 + up * 40 + sn(t, 3.2) * 3} 430 ${818 + up * 16}Q520 836 610 850L640 960H180Z`} fill="url(#pWarm)" mask="url(#mDuvet)" opacity={warm} />}
    <path d={`M188 890Q196 ${838 + up * 10} 246 ${822 + up * 16}Q330 ${782 + up * 40 + sn(t, 3.2) * 3} 430 ${818 + up * 16}Q520 836 610 850`} fill="none" stroke="#6b4a35" strokeWidth={3.6} strokeLinecap="round" />
    <path d="M262 900Q270 868 256 852M420 896Q408 868 424 848" fill="none" stroke="#b7a5c4" strokeWidth={3.4} strokeLinecap="round" />
  </g>
);
export const Bed: React.FC<{t: number; v: View; lamp?: number; dusk?: number; behind?: any; children?: any; window?: any}> = ({t, v, lamp = 0, dusk = 0, behind, children, window: win}) => (
  <g>
    <Place id="bedroom" v={v} d={1}>
      {win && (
        <g>
          <clipPath id="panes">
            <path d="M700 800V400Q700 130 960 130Q1218 130 1218 400V800Z" />
          </clipPath>
          <g clipPath="url(#panes)">{win}</g>
          <Over id="bedroom" d="M536 60H752V240L700 420L664 600L630 800H540ZM1166 60H1370V960H1240L1256 610L1210 420Z M940 120H972V806H940ZM690 358H1220V372H690ZM690 510H1220V522H690ZM690 656H1220V670H690ZM808 370H822V806H808ZM1098 370H1110V806H1098Z" name="frame" />
        </g>
      )}
    </Place>
    {lamp > 0 && (
      <g opacity={lamp}>
        <Place id="bedroom_lit" v={v} d={1} />
      </g>
    )}
    <Place id="bedroom" v={v} d={1} op={0}>
      {behind}
      {children}
    </Place>
    {dusk > 0 && <rect width={1920} height={1080} fill="#a99bec" opacity={dusk * 0.24} />}
    <Motes t={t} n={16} c={dusk ? '#e6dcff' : '#fff3c4'} o={0.6} r={3} />
  </g>
);

/* ---------------- the clinic and other props ---------------- */
const Geranium: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y})`} stroke={WOOD} strokeWidth={3} strokeLinejoin="round">
    <path d="M-50 0Q-56 -26 -30 -24Q-20 -40 0 -28Q20 -42 32 -24Q56 -26 50 0Z" fill="#6fb35a" />
    {[-34, -12, 12, 34].map((d, i) => <circle key={d} cx={d + sn(t, 2.6, i * 0.2) * 1.5} cy={-24 - (i % 2) * 8} r={10} fill={i % 2 ? '#ff8f7d' : CORAL} />)}
    <rect x={-54} y={-3} width={108} height={22} rx={4} fill="#c9764a" />
  </g>
);
export const ClinicDoor: React.FC<{open?: number; frame?: boolean}> = ({open = 0, frame = true}) => (
  <g stroke={WOOD} strokeWidth={5} strokeLinejoin="round">
    {frame && <rect x={-62} y={-186} width={124} height={186} fill="#fff8e8" />}
    <rect x={-50} y={-174} width={100} height={174} fill={open > 0.05 ? '#ffe9b0' : '#5fb0d8'} />
    <g transform={`translate(-50 0) skewY(${-open * 16}) scale(${1 - open * 0.72} 1) translate(50 0)`}>
      <rect x={-50} y={-174} width={100} height={174} fill="#5fb0d8" />
      <rect x={-34} y={-156} width={68} height={62} rx={6} fill="#d9f1fb" />
      <rect x={-34} y={-78} width={68} height={58} rx={6} fill="#4d9cc6" />
      <circle cx={34} cy={-84} r={7} fill={YELLOW} />
    </g>
    {frame && <rect x={-76} y={-2} width={152} height={14} fill="#e8d6b4" />}
  </g>
);
/** the clinic, 520 px wide at s = 1, standing on y. gone 0..1: its bricks have been taken away from the top down */
export const Clinic: React.FC<{t: number; x: number; y: number; s?: number; gone?: number; open?: number}> = ({t, x, y, s = 1, gone = 0, open = 0}) => {
  const H = 270 * (1 - gone),
    roof = 1 - pr(gone, 0, 0.1),
    win = (d: number) => H > 190 && (
      <g key={d} opacity={cl((H - 190) / 30)}>
        <rect x={d * 160 - 48} y={-186} width={96} height={100} fill="#d9f1fb" stroke={WOOD} strokeWidth={5} />
        <path d={`M${d * 160} -186V-86M${d * 160 - 48} -138H${d * 160 + 48}`} stroke="#fffdf6" strokeWidth={8} />
        <Geranium t={t} x={d * 160} y={-78} />
      </g>
    );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={8} cy={6} rx={300} ry={20} fill="#4c6b3a" opacity={0.28} />
      {H > 2 && <Wall x={-260} y={0} w={520} h={H} tone="clinic" crown={false} />}
      {win(-1)}
      {win(1)}
      <ClinicDoor open={open} />
      {roof > 0 && (
        <g transform={`translate(0 ${-(1 - roof) * 60})`} opacity={roof} stroke={WOOD} strokeWidth={5} strokeLinejoin="round">
          <path d="M-296 -262L-226 -372H226L296 -262Z" fill="#e98a63" />
          <path d="M-276 -292H276M-256 -322H256M-238 -350H238" stroke="#c96a46" strokeWidth={4} />
          <rect x={-104} y={-262} width={208} height={54} rx={12} fill="#fffdf6" />
          <path d="M-70 -224C-96 -246 -76 -262 -70 -246C-64 -262 -44 -246 -70 -224Z" fill={CORAL} strokeWidth={3} />
          <g stroke="none">
            <Txt x={22} y={-224} s={34} c={NAVY}>
              CLINIC
            </Txt>
          </g>
        </g>
      )}
    </g>
  );
};
export const Cart: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; flip?: boolean}> = ({x, y, s = 1, roll = 0, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={WOOD} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={2} rx={150} ry={12} fill="#5f5480" opacity={0.25} stroke="none" />
    {[-66, 0, 62].map((d, i) => (
      <g key={d} transform={`translate(${d} ${-112 - (i === 1 ? 44 : 0)})`}>
        <path d="M-36 0Q-46 -50 -20 -62L-24 -76H24L20 -62Q46 -50 36 0Z" fill="#fff6e2" />
        <path d="M0 -44V-14M0 -36q-12 -4 -12 -12M0 -36q12 -4 12 -12M0 -24q-12 -4 -12 -12M0 -24q12 -4 12 -12" stroke="#d99a2e" fill="none" strokeWidth={4} />
      </g>
    ))}
    <path d="M-124 -112H124L112 -52H-112Z" fill="url(#pWood)" />
    <path d="M124 -100L190 -84" strokeWidth={14} />
    {[-70, 66].map((d) => (
      <g key={d} transform={`translate(${d} -38) rotate(${roll})`}>
        <circle r={38} fill="#f3e2bf" strokeWidth={9} />
        <path d="M-34 0H34M0 -34V34" strokeWidth={6} />
        <circle r={9} fill={YELLOW} />
      </g>
    ))}
  </g>
);
export const Net: React.FC<{x: number; y: number; a?: number; s?: number; flip?: boolean}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M0 40V-150" stroke={WOOD} strokeWidth={13} strokeLinecap="round" />
    <path d="M0 40V-150" stroke="#d8a566" strokeWidth={6} strokeLinecap="round" />
    <path d="M-44 -190Q-40 -96 6 -92Q44 -96 44 -190Z" fill="#fff" opacity={0.6} stroke="#8fa0b3" strokeWidth={3} />
    <path d="M-30 -190Q-24 -120 4 -92M0 -190V-92M30 -190Q26 -120 4 -92M-42 -160H42M-34 -130H36" stroke="#8fa0b3" strokeWidth={2.4} fill="none" />
    <ellipse cy={-190} rx={46} ry={13} fill="#ffffff" fillOpacity={0.5} stroke={CORAL} strokeWidth={7} />
  </g>
);
/** a painted guard with a butterfly net in her lowered hand */
export const NetGuard: React.FC<{t: number; x: number; y: number; gh: number; flip?: boolean; march?: number; mood?: Mood; seed?: number; puff?: number; lx?: number; a?: number}> = ({t, x, y, gh, flip, march = 0, mood = 'calm', seed = 0, puff = 0, lx = 0, a = 0}) => {
  const st = Math.sin(t * Math.PI * 2 * 1.7) * march,
    k = gh / KING;
  return (
    <g>
      <Fig t={t} id="salute" x={x} y={y - Math.abs(st) * gh * 0.03} gh={gh} flip={flip} mood={mood} seed={seed} lx={lx} a={st * 2.4 + a} front={<Net x={466} y={706} s={2.1} a={8} />} />
      {puff > 0 && <Puff t={t} x={x + (flip ? 1 : -1) * 52 * k} y={y - 1075 * k} s={gh / 760 * puff} seed={seed} />}
    </g>
  );
};
/** soft dust along a line, thrown up by something heavy */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; w: number; n?: number; r?: number}> = ({t, a, x, y, w, n = 16, r = 34}) => {
  const d = (t - a) / 0.9;
  if (d < 0 || d > 1) return null;
  return (
    <g>
      <radialGradient id="dustg">
        <stop offset="0" stopColor="#fffaf0" />
        <stop offset="1" stopColor="#fffaf0" stopOpacity={0} />
      </radialGradient>
      {[...Array(n)].map((_, i) => {
        const q = i / (n - 1) - 0.5;
        return <circle key={i} cx={x + (q + (rnd(i * 7) - 0.5) * 0.12) * w * (1 + 0.25 * eo(d))} cy={y - (rnd(i * 5) * 0.8 + Math.sin(d * 2.2)) * r * (0.2 + rnd(i) * 1.5)} r={r * (0.7 + rnd(i * 3) * 1.1) * pr(d, 0, 0.2) * (1 + d * 0.5)} fill="url(#dustg)" opacity={0.7 * (1 - d)} />;
      })}
    </g>
  );
};
export const Drum: React.FC<{t: number; x: number; y: number; s?: number; hit?: number}> = ({x, y, s = 1, hit = 0}) => (
  <g transform={`translate(${x} ${y - hit * 26}) scale(${s})`} stroke={WOOD} strokeWidth={5} strokeLinejoin="round">
    <path d="M-62 -60V22Q0 52 62 22V-60Z" fill={CORAL} />
    <path d="M-62 -52L-30 34L0 -40L30 34L62 -52" fill="none" stroke="#ffe08a" strokeWidth={6} />
    <ellipse cy={-60} rx={64} ry={22} fill="#fffaf0" />
  </g>
);
/** a dog that sits and listens; tilt turns its head */
export const Dog: React.FC<{t: number; x: number; y: number; s?: number; tilt?: number; flip?: boolean; c?: string}> = ({t, x, y, s = 1, tilt = 0, flip, c = '#e2a866'}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke="#3b3040" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={0} rx={66} ry={9} fill="#5f5480" opacity={0.25} stroke="none" />
    <path d={`M-42 -14Q${-86} ${-30} ${-82 + sn(t, 0.5) * 8} ${-64}`} fill="none" strokeWidth={20} />
    <path d={`M-42 -14Q${-86} ${-30} ${-82 + sn(t, 0.5) * 8} ${-64}`} fill="none" stroke={c} strokeWidth={12} />
    <path d="M-46 0Q-60 -60 -14 -100L30 -96Q42 -50 36 0Z" fill={c} />
    <path d="M4 -60Q22 -40 18 0H40Q46 -50 32 -80Z" fill="#fff3dc" />
    <path d="M-40 0Q-44 -34 -14 -34Q6 -30 2 0Z" fill={c} />
    <g transform={`translate(14 -112) rotate(${tilt})`}>
      <path d="M-34 -10Q-36 -52 6 -52Q40 -50 42 -22L66 -10Q70 8 50 12Q20 28 -10 20Q-32 12 -34 -10Z" fill={c} />
      <path d="M34 -14Q60 -14 66 -8Q68 8 50 12Q32 14 28 2Z" fill="#fff3dc" strokeWidth={3} />
      <circle cx={64} cy={-10} r={6} fill="#3b3040" />
      <ellipse cx={20} cy={-20} rx={4.6} ry={6} fill="#3b3040" stroke="none" />
      <path d="M-24 -44Q-56 -40 -50 8Q-30 14 -16 -16Z" fill="#a86f3a" />
    </g>
  </g>
);
export const Heart: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = CORAL}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 18C-34 -8 -20 -34 0 -14C20 -34 34 -8 0 18Z" fill={c} />;
export const TickMark: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string}> = ({t, a, x, y, s = 1, c = '#2fa36b'}) =>
  t < a ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * popIn(t, a)})`}>
      <circle r={42} fill="#fff" stroke={c} strokeWidth={8} />
      <path d="M-20 0L-5 17L22 -17" stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
export const Speech: React.FC<{x: number; y: number; w: number; h: number; tip?: P; p?: number; children?: any}> = ({x, y, w, h, tip = [0, 60], p = 1, children}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x + tip[0]} ${y + h / 2 + tip[1]}) scale(${p}) translate(${-tip[0]} ${-h / 2 - tip[1]})`}>
      <path d={`M${-w / 2 + 34} ${-h / 2}H${w / 2 - 34}Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 34}V${h / 2 - 34}Q${w / 2} ${h / 2} ${w / 2 - 34} ${h / 2}H${tip[0] * 0.4 + 26}L${tip[0]} ${h / 2 + tip[1]}L${tip[0] * 0.4 - 26} ${h / 2}H${-w / 2 + 34}Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 34}V${-h / 2 + 34}Q${-w / 2} ${-h / 2} ${-w / 2 + 34} ${-h / 2}Z`} fill="#fffdf6" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
      {children}
    </g>
  );
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#ffffff'}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2100} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2100} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 6} />
    </g>
  );
export {eio, Glow, Layer};
