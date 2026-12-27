// The people, the lamp, the lane and the camera of this film. People and places are painted (pictures.json); everything that has to act is drawn here.
import React from 'react';
import {Face as KFace, Glow as KGlow, Layer, Pic, Place, Txt as KTxt, back, blink, cl, ei, eio, eo, fly, fontFamily, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INK = '#43302a',
  NAVY = '#1d2b4f',
  VIO = '#7657c9',
  BLU = '#2e90e2',
  COR = '#f0604f',
  CREAM = '#fff6e4',
  SKIN = '#db9a68';
/** text without the outline of the group it stands in */
export const Txt: typeof KTxt = (p) => (
  <g stroke="none">
    <KTxt {...p} />
  </g>
);
export const Glow: typeof KGlow = (p) => (
  <g stroke="none">
    <KGlow {...p} />
  </g>
);
export const Face: typeof KFace = (p) => (
  <g stroke="none">
    <KFace {...p} />
  </g>
);
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.38) => (t < a ? 0 : pr(t, a, a + d, back));
/** in at a, out again at b */
export const inOut = (t: number, a: number, b: number, d = 0.35) => popIn(t, a, d) * (1 - pr(t, b - 0.22, b, ei));

const kid = {skin: '#dc9a68', brow: '#26211f', lips: '#8a3b30'};
const PEOPLE = {
  tarahit: {face: [404, 278, 27], ...kid, tilt: -6},
  taraargue: {face: [271, 128, 28], ...kid},
  taraidea: {face: [268, 240, 29], ...kid},
  tararead: {face: [276, 184, 28], ...kid, tilt: 7},
  kabirwin: {face: [388, 208, 31], ...kid},
  kabirmiss: {face: [412, 168, 29], ...kid, tilt: -4},
  gran: {face: [305, 244, 30], skin: '#cf916b', brow: '#a9a7a8', lips: '#94443c', size: 1.1},
  union: {face: [436, 142, 31], skin: '#c6875e', brow: '#4b4745', lips: '#7a3a2e', size: 1.08},
  state: {face: [419, 148, 28], ...kid, lips: '#b8433d'},
  councillor: {face: [268, 142, 27], ...kid, lips: '#b8433d'},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'taraargue');
/** the middle of the fist or palm, in the picture's own pixels */
const HAND: Partial<Record<Who, P>> = {tarahit: [624, 56], taraargue: [645, 268], taraidea: [66, 100], tararead: [456, 392], kabirwin: [718, 60], kabirmiss: [56, 192], union: [84, 376], state: [40, 545]};
export const hand = (id: Who, x: number, y: number, gh: number, flip = false): P => at(id, x, y, gh, ...(HAND[id] as P), flip);

type KP = React.ComponentProps<typeof Kid>;
/** a person with a soft shadow on the ground, squash and hop */
export const Man: React.FC<KP & {id: Who; hop?: number; sq?: number; sh?: number}> = ({hop = 0, sq = 0, sh = 0.22, ...k}) => (
  <g>
    <ellipse cx={k.x} cy={k.y - 2} rx={k.gh * 0.24 * (1 - hop / 500)} ry={k.gh * 0.028} fill="#5a4580" opacity={sh * (1 - cl(hop / 300)) * (k.o ?? 1)} />
    <g transform={`translate(${k.x} ${k.y - hop}) scale(${1 + sq * 0.1} ${1 - sq * 0.12}) translate(${-k.x} ${-k.y})`}>
      <Kid {...k} />
    </g>
  </g>
);
/** only what is above the line y: for people behind a desk or a chair */
export const Above: React.FC<{y: number; id: string; children: any}> = ({y, id, children}) => (
  <g>
    <clipPath id={id}>
      <rect x={-900} y={y - 2400} width={3800} height={2400} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

/* ---- camera and cuts ---- */
/** a camera path that stays inside the painting, so that things standing on it never slide */
export const cam = (t: number, stops: [number, number, number, number][], drift = 1): View => {
  const f = fly(t, stops, drift),
    z = Math.max(1.03, f.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(f.cx - 960, -X, X), cy: 540 + cl(f.cy - 540, -Y, Y), r: 0};
};
export const World: React.FC<{id: string; v: View; pin?: any; children?: any}> = ({id, v, pin, children}) => (
  <g>
    <Place id={id} v={v} d={1}>
      {pin}
    </Place>
    <Layer v={v}>{children}</Layer>
  </g>
);
export type Shot = {a: number; k?: 'cut' | 'iris' | 'slide' | 'up' | 'down'; x?: number; y?: number; c?: string; f: () => any};
/** the shots of one scene, each from its own moment on; iris opens a circle, slide and up push the old shot away */
export const Shots: React.FC<{t: number; id: string; list: Shot[]}> = ({t, id, list}) => (
  <g>
    {list.map((s, i) => {
      const n = list[i + 1],
        D = 0.42;
      if ((i && t < s.a) || (n && t >= n.a + (n.k && n.k !== 'cut' ? D : 0))) return null;
      const p = !i || !s.k || s.k === 'cut' ? 1 : pr(t, s.a, s.a + D, s.k === 'iris' ? ei : eio),
        q = !n || !n.k || n.k === 'cut' || n.k === 'iris' ? 0 : pr(t, n.a, n.a + D, eio),
        cid = `sh${id}_${i}`,
        dx = s.k === 'slide' ? (1 - p) * 1930 : 0,
        dy = s.k === 'up' ? (1 - p) * 1090 : s.k === 'down' ? (p - 1) * 1090 : 0,
        ox = n?.k === 'slide' ? -q * 1930 : 0,
        oy = n?.k === 'up' ? -q * 1090 : n?.k === 'down' ? q * 1090 : 0;
      if (s.k === 'iris' && p < 1)
        return (
          <g key={i}>
            <clipPath id={cid}>
              <circle cx={s.x ?? 960} cy={s.y ?? 540} r={p * 1900} />
            </clipPath>
            <g clipPath={`url(#${cid})`}>{s.f()}</g>
            <circle cx={s.x ?? 960} cy={s.y ?? 540} r={p * 1900} fill="none" stroke={s.c ?? '#fff'} strokeWidth={34 * (1 - p) + 6} />
          </g>
        );
      return (
        <g key={i} transform={dx || dy || ox || oy ? `translate(${dx + ox} ${dy + oy})` : undefined}>
          <clipPath id={cid}>
            <rect x={-4} y={-4} width={1928} height={1088} />
          </clipPath>
          <g clipPath={`url(#${cid})`}>{s.f()}</g>
        </g>
      );
    })}
  </g>
);

/* ---- words ---- */
const wide = (q: string) => [...q].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.92 : /[iIl.,:!'’]/.test(ch) ? 0.34 : ch === '1' ? 0.44 : ch === ' ' ? 0.34 : /[A-Z0-9?]/.test(ch) ? 0.71 : 0.58), 0);
/** a key word, big: strong colour, white edge, thin navy line outside, letters that arrive one word after another */
export const Key: React.FC<{t: number; a: number; b?: number; x?: number; y?: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x = 960, y = 130, s = 104, c = COR, r = 0, children}) => {
  if (t < a || t > b) return null;
  const W = children.split(' '),
    w = W.map((q) => wide(q) * s),
    sp = s * 0.5,
    all = w.reduce((p, q) => p + q, 0) + sp * (W.length - 1),
    out = pr(t, b - 0.2, b, ei);
  let X = -all / 2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r + sn(t, 4.7) * 0.4}) scale(${1 - out})`}>
      {W.map((q, i) => {
        const k = popIn(t, a + i * 0.1),
          cx = X + w[i] / 2;
        X += w[i] + sp;
        const f = {textAnchor: 'middle' as const, y: s * 0.36, fontFamily, fontWeight: 800, fontSize: s, strokeLinejoin: 'round' as const, textLength: w[i], lengthAdjust: 'spacingAndGlyphs' as const};
        return (
          <g key={i} transform={`translate(${cx} ${(1 - k) * 70}) scale(${k}) rotate(${(1 - k) * -12})`}>
            <text {...f} fill={NAVY} stroke={NAVY} strokeWidth={s * 0.33}>{q}</text>
            <text {...f} fill="#fff" stroke="#fff" strokeWidth={s * 0.21}>{q}</text>
            <text {...f} fill={c}>{q}</text>
          </g>
        );
      })}
    </g>
  );
};
/** a speech bubble; the tail points at tx, ty */
export const Say: React.FC<{t: number; a: number; b?: number; x: number; y: number; tx: number; ty: number; s?: number; c?: string; bg?: string; children: string}> = ({t, a, b = 1e9, x, y, tx, ty, s = 50, c = NAVY, bg = '#fff', children}) => {
  if (t < a || t > b) return null;
  const p = inOut(t, a, b),
    w = wide(children) * s + s * 1.5,
    h = s * 1.95,
    g = Math.atan2(ty - y, tx - x),
    nx = -Math.sin(g) * 20,
    ny = Math.cos(g) * 20;
  return (
    <g transform={`translate(${tx} ${ty}) scale(${p}) translate(${-tx} ${-ty})`}>
      <path d={`M${x + nx} ${y + ny}L${tx} ${ty}L${x - nx} ${y - ny}Z`} fill={bg} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h * 0.46} fill={bg} stroke={INK} strokeWidth={5} />
      <path d={`M${x + nx * 0.8} ${y + ny * 0.8}L${mix(x, tx, 0.7)} ${mix(y, ty, 0.7)}L${x - nx * 0.8} ${y - ny * 0.8}Z`} fill={bg} />
      <Txt x={x} y={y + s * 0.35} s={s} c={c}>
        {children}
      </Txt>
    </g>
  );
};
/** a rubber stamp that comes down hard */
export const Stamp: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 150, c = '#e2403a', r = -10, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.14, ei),
    w = wide(children) * s + s * 0.8;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${mix(2.6, 1, p) + (t > a + 0.14 ? 0.08 * Math.exp(-(t - a - 0.14) * 9) * Math.sin((t - a) * 40) : 0)})`} opacity={cl(p * 1.5)}>
      <rect x={-w / 2} y={-s * 0.72} width={w} height={s * 1.44} rx={s * 0.2} fill="#fff" stroke={c} strokeWidth={s * 0.1} />
      <rect x={-w / 2 + s * 0.13} y={-s * 0.59} width={w - s * 0.26} height={s * 1.18} rx={s * 0.12} fill="none" stroke={c} strokeWidth={s * 0.035} />
      <Txt x={0} y={s * 0.36} s={s} c={c}>
        {children}
      </Txt>
    </g>
  );
};

/** colours that shade the round things: one in every scene */
const G: React.FC<{id: string; c: [string, string, string]; round?: boolean}> = ({id, c, round}) =>
  round ? (
    <radialGradient id={id} cx=".36" cy=".28" r=".85">
      <stop offset="0" stopColor={c[0]} />
      <stop offset=".5" stopColor={c[1]} />
      <stop offset="1" stopColor={c[2]} />
    </radialGradient>
  ) : (
    <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor={c[0]} />
      <stop offset=".5" stopColor={c[1]} />
      <stop offset="1" stopColor={c[2]} />
    </linearGradient>
  );
export const Paint: React.FC = () => (
  <defs>
    <G id="gSteel" c={['#fdfbf6', '#cfc9d6', '#a29bb6']} />
    <linearGradient id="gPost" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#7f8fc4" />
      <stop offset=".35" stopColor="#5a6aa6" />
      <stop offset="1" stopColor="#36426f" />
    </linearGradient>
    <G id="gBrass" c={['#ffedae', '#efb94a', '#b9782a']} />
    <G id="gBrassR" c={['#fff3bf', '#f5c04a', '#c07f28']} round />
    <G id="gVio" c={['#b39bf0', '#8264d2', '#5b3fae']} />
    <G id="gBlu" c={['#93d0fb', '#469fe9', '#2270be']} />
    <G id="gCor" c={['#ffa595', '#f4705e', '#cf4637']} />
    <G id="gPaper" c={['#fffdf6', '#fff6e2', '#f1dfbf']} />
    <G id="gStone" c={['#efeaf2', '#cbc4d6', '#9c93b0']} />
    <G id="gWood" c={['#e6b683', '#c98f5b', '#9d6638']} />
    <G id="gLeaf" c={['#a8d67d', '#6fae58', '#3f7f48']} round />
    <G id="gRed" c={['#ff9a86', '#e8513f', '#b5302a']} round />
    <G id="gOff" c={['#f4f6ff', '#c9d0ee', '#8e98c9']} round />
    <G id="gOn" c={['#fffdea', '#ffe88e', '#ffc044']} round />
    <G id="gPump" c={['#ffc27a', '#f08a2c', '#c25f14']} round />
    <G id="gGold" c={['#fff6c2', '#ffd047', '#e29a1c']} />
    <G id="gGoldR" c={['#fffbe0', '#ffd95c', '#e59d1e']} round />
    <G id="gSea" c={['#a7e6ee', '#58bfd8', '#2f8fbd']} />
    <G id="gSand" c={['#fdebc0', '#f2cf90', '#dcae67']} />
    <G id="gRain" c={['#c8d9ea', '#a9c6de', '#8fb4cf']} />
    <linearGradient id="gBeam" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fffbe0" stopOpacity=".85" />
      <stop offset="1" stopColor="#fff3b8" stopOpacity="0" />
    </linearGradient>
    <G id="gDusk" c={['#a99be8', '#f3b6c4', '#ffd9b0']} />
    <G id="gDay" c={['#a9dcf5', '#dff3f5', '#fff6dc']} />
    <G id="gHot" c={['#ffe9b0', '#ffdf9a', '#ffd08a']} />
  </defs>
);

/* ---- the shuttlecock. x, y = its cork; a = 0 points the cork down ---- */
export const Shuttle: React.FC<{x: number; y: number; s?: number; a?: number; o?: number}> = ({x, y, s = 1, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round" opacity={o}>
    {[-2.2, 2.2, -1.2, 1.2, 0].map((d, i) => (
      <g key={d}>
        <path d={`M${d * 4 - 3} -14L${d * 17 - 14} -84Q${d * 18.5} -104 ${d * 17 + 14} -84L${d * 4 + 3} -14Z`} fill={i < 2 ? '#dfe3f2' : i < 4 ? '#f0f2fb' : '#ffffff'} />
        <path d={`M${d * 4} -16L${d * 17.6} -90`} strokeWidth={1.8} stroke="#8b8fae" fill="none" />
      </g>
    ))}
    <path d="M-25 -44Q0 -36 25 -44M-31 -58Q0 -48 31 -58" fill="none" stroke={COR} strokeWidth={5} />
    <path d="M-17 -16H17Q19 14 0 16Q-19 14 -17 -16Z" fill="url(#gPaper)" />
    <path d="M-18 -18H18V-8Q0 -3 -18 -8Z" fill={COR} />
    <ellipse cx={-7} cy={2} rx={4} ry={5} fill="#fff" stroke="none" />
  </g>
);
/** only its outline, for talking about it while nobody can find it */
export const Ghost: React.FC<{t: number; x: number; y: number; s?: number; a?: number; o?: number; c?: string}> = ({t, x, y, s = 1, a = 0, o = 1, c = NAVY}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} fill="#fff" fillOpacity={0.35} stroke={c} strokeWidth={5} strokeDasharray="11 9" strokeDashoffset={-t * 16} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-17 -14L-48 -84Q-37 -102 -26 -88Q-13 -108 0 -92Q13 -108 26 -88Q37 -102 48 -84L17 -14Q19 16 0 17Q-19 16 -17 -14Z" />
  </g>
);
export const Feather: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={2.4} strokeLinejoin="round">
    <path d="M0 34Q-14 4 0 -30Q15 2 0 34Z" fill="#fff" />
    <path d="M0 46V-22" fill="none" />
  </g>
);
/** x, y = where the fist holds it */
export const Racket: React.FC<{x: number; y: number; a?: number; s?: number; c?: string}> = ({x, y, a = 0, s = 1, c = COR}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 44V-14" stroke={INK} strokeWidth={19} />
    <path d="M0 44V-14" stroke={c} strokeWidth={12} />
    <path d="M-5 34l10 -7M-5 20l10 -7" stroke="#fff" strokeWidth={2.6} opacity=".7" />
    <path d="M0 -14V-104" stroke={INK} strokeWidth={9} />
    <path d="M0 -14V-104" stroke="#e6e9f5" strokeWidth={4} />
    <ellipse cy={-158} rx={44} ry={56} fill="#fff" fillOpacity={0.28} stroke={INK} strokeWidth={13} />
    <g stroke="#fff" strokeWidth={1.8}>
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
        const h = 50 * Math.sqrt(1 - (i / 4) ** 2),
          w = 40 * Math.sqrt(1 - (i / 4) ** 2);
        return <path key={i} d={`M${i * 10} ${-158 - h}V${-158 + h}M${-w} ${-158 + i * 13}H${w}`} />;
      })}
    </g>
    <ellipse cy={-158} rx={44} ry={56} fill="none" stroke={c} strokeWidth={7} />
  </g>
);

/* ---- the lamp, hero of the lane ---- */
export type LampMood = Mood | 'sleep' | 'yawn';
/** x, y = the middle of the glass. top = how far we look down into its hat (0 = from the street, 1 = from above) */
export const LampHead: React.FC<{t: number; x: number; y: number; r?: number; on?: number; mood?: LampMood; lx?: number; ly?: number; a?: number; top?: number; inside?: any; clue?: number; bump?: number}> = ({t, x, y, r = 62, on = 0, mood = 'calm', lx = 0, ly = 0, a = 0, top = 0, inside, clue = 0, bump = 0}) => {
  const R = r,
    face: Mood = mood === 'sleep' || mood === 'yawn' ? 'calm' : mood,
    ry = R * 0.62 * top,
    ty = -R * 1.62;
  return (
    <g>
      {on > 0.02 && <Glow x={x} y={y} r={R * 6.4} c="#ffdf80" o={on * (0.78 + 0.05 * sn(t, 1.1))} />}
      <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round" strokeLinecap="round">
        {/* the glass */}
        <path d={`M${-R * 0.62} ${-R * 0.82}Q${-R * 1.12} ${-R * 0.1} ${-R * 0.76} ${R * 0.52}Q${-R * 0.5} ${R * 0.98} 0 ${R}Q${R * 0.5} ${R * 0.98} ${R * 0.76} ${R * 0.52}Q${R * 1.12} ${-R * 0.1} ${R * 0.62} ${-R * 0.82}Z`} fill={on > 0.02 ? 'url(#gOn)' : 'url(#gOff)'} stroke={INK} strokeWidth={R * 0.07} />
        <path d={`M${-R * 0.72} ${-R * 0.34}Q${-R * 0.84} ${R * 0.1} ${-R * 0.62} ${R * 0.44}`} stroke="#fff" strokeWidth={R * 0.12} fill="none" opacity=".85" />
        <path d={`M${R * 0.55} ${R * 0.68}Q${R * 0.76} ${R * 0.44} ${R * 0.8} ${R * 0.12}`} stroke="#fff" strokeWidth={R * 0.06} fill="none" opacity=".5" />
        {mood === 'yawn' ? (
          <g stroke={NAVY} strokeWidth={R * 0.075} fill="none">
            <path d={`M${-R * 0.5} ${-R * 0.18}l${R * 0.28} ${R * 0.12}l${-R * 0.28} ${R * 0.08}M${R * 0.5} ${-R * 0.18}l${-R * 0.28} ${R * 0.12}l${R * 0.28} ${R * 0.08}`} />
            <ellipse cy={R * 0.4} rx={R * 0.2} ry={R * (0.2 + 0.05 * sn(t, 0.9))} fill="#8a3b52" />
          </g>
        ) : (
          <Face t={t} r={R * 1.12} mood={face} lx={lx} ly={ly} skin={on > 0.02 ? '#ffe88e' : '#ccd3ef'} ink={NAVY} seed={2} shut={mood === 'sleep' ? 1 : 0} gap={0.31} />
        )}
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * R * 0.56} cy={R * 0.2} rx={R * 0.13} ry={R * 0.08} fill={COR} opacity={on > 0.02 ? 0.5 : 0.28} />
        ))}
        {bump > 0 && (
          <g>
            <ellipse cx={R * 0.62} cy={-R * 0.5} rx={R * 0.26 * bump} ry={R * 0.2 * bump} fill="#ff9d8c" stroke={INK} strokeWidth={R * 0.05} />
            <path d={`M${R * 0.4} ${-R * 0.62}l${R * 0.42} ${R * 0.24}M${R * 0.42} ${-R * 0.36}l${R * 0.36} ${-R * 0.3}`} stroke="#fff3dc" strokeWidth={R * 0.13} opacity={bump} />
          </g>
        )}
        {/* the hat: a deep dish with a high rim, so nobody in the street can see what is in it */}
        <rect x={-R * 0.7} y={-R * 0.98} width={R * 1.4} height={R * 0.2} rx={R * 0.08} fill="url(#gBrass)" stroke={INK} strokeWidth={R * 0.06} />
        {clue > 0 && <Feather x={R * 0.94} y={ty - R * 0.12 * clue} a={38} s={R / 105} />}
        {top > 0 && (
          <g>
            <ellipse cy={ty} rx={R * 1.62} ry={ry} fill="#55659f" stroke={INK} strokeWidth={R * 0.06} />
            <ellipse cy={ty + ry * 0.24} rx={R * 1.36} ry={ry * 0.74} fill="#7686bf" />
            {inside}
          </g>
        )}
        <path d={`M${-R * 1.62} ${ty}Q${-R * 1.4} ${-R * 1.02} ${-R * 0.72} ${-R * 0.94}H${R * 0.72}Q${R * 1.4} ${-R * 1.02} ${R * 1.62} ${ty}Q0 ${ty + ry * 2.02} ${-R * 1.62} ${ty}Z`} fill="url(#gPost)" stroke={INK} strokeWidth={R * 0.07} />
        <path d={`M${-R * 1.5} ${ty + R * 0.1}Q0 ${ty + ry * 2 + R * 0.12} ${R * 1.5} ${ty + R * 0.1}`} stroke="url(#gBrass)" strokeWidth={R * 0.09} fill="none" />
        <path d={`M${-R * 1.24} ${-R * 1.32}Q${-R * 1.08} ${-R * 1.12} ${-R * 0.72} ${-R * 1.06}`} stroke="#c3cdf2" strokeWidth={R * 0.07} fill="none" opacity=".8" />
      </g>
    </g>
  );
};
export const LX = 1130,
  LY = 892,
  LH = 640; // where the lamp stands in the lane, and how high its glass is
/** the whole lamp post. x, y = its foot */
export const Lamp: React.FC<{t: number; x?: number; y?: number; h?: number; r?: number; on?: number; mood?: LampMood; lx?: number; ly?: number; lean?: number; top?: number; inside?: any; clue?: number; bump?: number; head?: number}> = ({t, x = LX, y = LY, h = LH, r = 62, on = 0, lean = 0, head = 0, ...p}) => (
  <g transform={`rotate(${lean} ${x} ${y})`}>
    <ellipse cx={x + 8} cy={y + 2} rx={r * 1.1} ry={r * 0.17} fill="#5a4580" opacity=".28" />
    <g stroke={INK} strokeWidth={r * 0.065} strokeLinejoin="round">
      <rect x={x - r * 0.15} y={y - h + r * 0.9} width={r * 0.3} height={h - r * 0.9} fill="url(#gPost)" />
      <path d={`M${x - r * 0.56} ${y}Q${x - r * 0.5} ${y - r * 0.5} ${x - r * 0.24} ${y - r * 0.72}V${y - r * 1.5}H${x + r * 0.24}V${y - r * 0.72}Q${x + r * 0.5} ${y - r * 0.5} ${x + r * 0.56} ${y}Z`} fill="url(#gPost)" />
      <rect x={x - r * 0.3} y={y - r * 1.68} width={r * 0.6} height={r * 0.22} rx={r * 0.1} fill="url(#gBrass)" />
      <rect x={x - r * 0.26} y={y - h * 0.62} width={r * 0.52} height={r * 0.18} rx={r * 0.08} fill="url(#gBrass)" />
      <path d={`M${x - r * 0.34} ${y - h + r * 1.22}Q${x} ${y - h + r * 1.62} ${x + r * 0.34} ${y - h + r * 1.22}V${y - h + r * 0.92}H${x - r * 0.34}Z`} fill="url(#gBrass)" />
    </g>
    <LampHead t={t} x={x} y={y - h} r={r} on={on} a={head} {...p} />
  </g>
);
/** the lamp as we imagine it when somebody talks about it: short, with arms and legs. x, y = the ground between its feet */
export const LampPal: React.FC<{t: number; x: number; y: number; s?: number; on?: number; mood?: LampMood; lx?: number; ly?: number; hop?: number; go?: number; arms?: [number, number]; hat?: any; front?: any; a?: number}> = ({t, x, y, s = 1, on = 0, mood = 'calm', lx = 0, ly = 0, hop = 0, go = 0, arms = [0, 0], hat, front, a = 0}) => {
  const ph = t * 11,
    bob = Math.abs(Math.sin(ph)) * 9 * go + sn(t, 1.8) * 2;
  return (
    <g transform={`translate(${x} ${y - hop}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={2 + hop / Math.max(0.1, s)} rx={78} ry={11} fill="#5a4580" opacity=".25" />
      {[-1, 1].map((d) => {
        const q = ph + (d > 0 ? Math.PI : 0),
          fx = d * 24 + Math.sin(q) * 20 * go,
          fy = -Math.max(0, Math.cos(q)) * 13 * go;
        return (
          <g key={d} stroke={INK}>
            <path d={`M${d * 13} ${-70 - bob}Q${d * 26} -36 ${fx} ${fy - 10}`} strokeWidth={13} fill="none" />
            <path d={`M${d * 13} ${-70 - bob}Q${d * 26} -36 ${fx} ${fy - 10}`} strokeWidth={6} stroke="#5a6aa6" fill="none" />
            <path d={`M${fx - 17} ${fy}V${fy - 13}Q${fx} ${fy - 27} ${fx + 23} ${fy - 10}V${fy}Z`} fill={COR} strokeWidth={4} />
          </g>
        );
      })}
      <g transform={`translate(0 ${-bob})`}>
        <LampHead t={t} x={0} y={-224} r={66} on={on} mood={mood} lx={lx} ly={ly} />
        <path d="M-25 -64H25L18 -162H-18Z" fill="url(#gPost)" stroke={INK} strokeWidth={5} />
        <rect x={-23} y={-126} width={46} height={13} rx={5} fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
        {[-1, 1].map((d, i) => {
          const up = arms[i],
            hx = d * mix(62, 92, Math.sin(up * Math.PI) * 0.5 + 0.3),
            hy = mix(-84, -232, up) + sn(t, 1.3, i * 0.4) * 4;
          return (
            <g key={d}>
              <path d={`M${d * 18} -146Q${d * 60} ${mix(-138, -150, up)} ${hx} ${hy}`} stroke={INK} strokeWidth={13} fill="none" />
              <path d={`M${d * 18} -146Q${d * 60} ${mix(-138, -150, up)} ${hx} ${hy}`} stroke="#5a6aa6" strokeWidth={6} fill="none" />
              <circle cx={hx} cy={hy} r={14} fill="#fff" stroke={INK} strokeWidth={4} />
            </g>
          );
        })}
        <g transform="translate(0 -330)">{hat}</g>
      </g>
      {front}
    </g>
  );
};

/* ---- the sparrow. It has seen everything, and nobody asks it ---- */
export const Bird: React.FC<{t: number; x: number; y: number; s?: number; look?: number; hop?: number; flip?: boolean}> = ({t, x, y, s = 1, look = 0, hop = 0, flip}) => (
  <g transform={`translate(${x} ${y - hop}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-4 0v-12M6 0v-12" strokeWidth={3.4} />
    <path d="M-20 -22L-52 -12L-46 -26Z" fill="#8a5b3d" />
    <path d="M-26 -30Q-22 -8 4 -8Q28 -10 26 -36Q10 -48 -26 -30Z" fill="#f4dfc4" />
    <path d="M-28 -28Q-8 -46 8 -34Q2 -14 -20 -18Z" fill="#b27a50" />
    <g transform={`translate(16 -44) rotate(${look})`}>
      <circle r={17} fill="#c98c5d" />
      <path d="M-4 5Q8 16 15 6Q8 0 -4 5Z" fill="#f4dfc4" stroke="none" />
      <path d="M14 -5L31 0L14 6Z" fill="#f2b03e" />
      <circle cx={5} cy={-4} r={5} fill="#fff" strokeWidth={2} />
      <circle cx={6.6} cy={-4} r={2.7} fill={INK} stroke="none" opacity={blink(t, 0.7) > 0.5 ? 0 : 1} />
    </g>
  </g>
);

/* ---- the lane ---- */
const WIN: [number, number, number, number][] = [[440, 390, 136, 52], [434, 636, 130, 92], [836, 403, 122, 88], [838, 636, 120, 52], [1276, 392, 188, 78], [1276, 632, 188, 50], [1629, 416, 48, 70], [1618, 642, 68, 60], [650, 388, 74, 74]];
const wash = (k: number) => (k > 0 ? <rect x={-100} y={-60} width={2120} height={1200} fill="#7f7bd8" opacity={k} style={{mixBlendMode: 'multiply'}} /> : null);
/** the evening: a violet wash, stars and lit windows; never night */
export const Lane: React.FC<{t: number; v: View; dark?: number; on?: number; blur?: boolean; behind?: any; children?: any; front?: any}> = ({t, v, dark = 0, on = 0, blur, behind, children, front}) => {
  const k = 0.16 + 0.5 * dark;
  return (
    <g>
      <Place id={blur ? 'lane_blur' : 'lane'} v={v} d={1}>
        {wash(k)}
        {[...Array(26)].map((_, i) => {
          const x = rnd(i * 3.3) * 1900,
            y = rnd(i * 7.1) * 140 + 6;
          return <path key={i} transform={`translate(${x} ${y}) scale(${(3 + 6 * rnd(i)) * (0.7 + 0.3 * sn(t, 2 + rnd(i) * 2, rnd(i * 5)))})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fffbe6" opacity={0.25 + 0.7 * dark} />;
        })}
        {!blur &&
          WIN.map(([x, y, w, h], i) => (
            <g key={i} opacity={(0.3 + 0.6 * dark) * (i === 4 || i === 1 ? 0.5 : 1)}>
              <rect x={x} y={y} width={w} height={h} fill="#ffd97a" opacity=".72" />
              <Glow x={x + w / 2} y={y + h / 2} r={w * 0.9} c="#ffdf8a" o={0.45} />
            </g>
          ))}
      </Place>
      <Layer v={v}>
        {on > 0.02 && (
          <g opacity={on} style={{mixBlendMode: 'soft-light'}}>
            <ellipse cx={LX} cy={LY - 200} rx={980} ry={760} fill="#fff0b8" opacity=".55" />
          </g>
        )}
        {behind}
        {on > 0.02 && (
          <g opacity={on * 0.55}>
            <path d={`M${LX - 60} ${LY - LH + 50}L${LX - 560} 1010Q${LX} 1075 ${LX + 560} 1010L${LX + 60} ${LY - LH + 50}Z`} fill="#ffe9a0" opacity=".34" />
            <ellipse cx={LX} cy={985} rx={610} ry={74} fill="#fff0b0" opacity=".6" />
          </g>
        )}
        {children}
      </Layer>
      {front}
    </g>
  );
};
/** the net across the road, and the lines of the court */
export const Net: React.FC<{t: number}> = ({t}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <g stroke="#fff" strokeWidth={6} opacity=".85" fill="none">
      <path d="M330 1016L352 916H1568L1590 1016Z" />
      <path d="M718 1016L726 916M1202 1016L1194 916" strokeWidth={4.5} />
      <path d="M341 966H1579" strokeWidth={4} opacity=".6" />
    </g>
    <g stroke={INK} strokeWidth={4}>
      <rect x={964} y={700} width={11} height={208} fill="url(#gPost)" />
      <path d={`M968 716Q${958 + sn(t, 3) * 3} 744 936 758V${858}Q${954 + sn(t, 3) * 4} 832 968 806Z`} fill="#fff" fillOpacity=".55" />
      <g strokeWidth={1.8} stroke="#7b7597" fill="none">
        {[0.2, 0.4, 0.6, 0.8].map((q) => (
          <path key={q} d={`M${mix(968, 936, q)} ${mix(716, 758, q)}V${mix(806, 858, q)}M968 ${mix(716, 806, q)}L936 ${mix(758, 858, q)}`} />
        ))}
      </g>
      <path d="M970 712L936 754V766L970 724Z" fill="#fff" />
      <rect x={930} y={748} width={12} height={270} fill="url(#gPost)" />
      <path d="M914 1020H958" strokeWidth={9} />
    </g>
  </g>
);
/** the umpire's chair; the umpire stands behind its board. x, y = the foot */
export const Chair: React.FC<{t: number; id: string; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; a?: number; whistle?: number; empty?: boolean}> = ({t, id, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, a = 0, whistle = 0, empty}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse rx={104} ry={13} fill="#5a4580" opacity=".25" />
    <g stroke={INK} strokeWidth={15}>
      <path d="M-46 -330L-66 -6M46 -330L66 -6" stroke={INK} strokeWidth={19} />
      <path d="M-46 -330L-66 -6M46 -330L66 -6" stroke="#fdf3e3" strokeWidth={10} />
      <path d="M-50 -262H50M-55 -190H55M-60 -118H60M-64 -50H64" strokeWidth={13} />
      <path d="M-50 -262H50M-55 -190H55M-60 -118H60M-64 -50H64" stroke={COR} strokeWidth={6} />
    </g>
    <rect x={-66} y={-520} width={132} height={206} rx={16} fill="url(#gWood)" stroke={INK} strokeWidth={5} />
    {!empty && (
      <Above y={-352} id={'ch' + id}>
        <Kid t={t} id="gran" x={-4} y={-130} gh={392} mood={mood} lx={lx} ly={ly} a={a} />
      </Above>
    )}
    <g stroke={INK} strokeWidth={5}>
      <rect x={-84} y={-374} width={168} height={82} rx={12} fill={CREAM} />
      <path d="M-81 -344H81V-322H-81Z" fill={COR} strokeWidth={3} />
      <rect x={-92} y={-386} width={184} height={17} rx={8} fill="url(#gWood)" />
    </g>
    {whistle > 0 && (
      <g transform={`translate(${at('gran', -4, -130, 392, 305, 290)[0] + 4} ${at('gran', -4, -130, 392, 305, 290)[1]}) scale(.82)`}>
        <path d="M-6 -7H20V6A15 15 0 1 1 6 3H-6Z" fill="url(#gGold)" stroke={INK} strokeWidth={3.4} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${30 + i * 13} ${-22 - i * 9}Q${46 + i * 16} -4 ${30 + i * 13} ${18 + i * 9}`} stroke="#fff" strokeWidth={6} fill="none" opacity={whistle * cl(sn(t, 0.32, i * -0.2) + 0.6)} />
        ))}
      </g>
    )}
  </g>
);
/** the score, on two flip cards */
export const Score: React.FC<{t: number; x: number; y: number; s?: number; a: number; b: number; flip?: number; a0?: number; b0?: number}> = ({t, x, y, s = 1, a, b, flip = -1, a0 = a, b0 = b}) => {
  const card = (cx: number, n: number, n0: number, c: string) => {
    const p = flip < 0 || n === n0 ? 1 : pr(t, flip, flip + 0.3, lin),
      sy = Math.abs(Math.cos(p * Math.PI));
    return (
      <g transform={`translate(${cx} 0)`}>
        <rect x={-62} y={-66} width={124} height={132} rx={14} fill="#fff" stroke={INK} strokeWidth={5} />
        <g transform={`scale(1 ${Math.max(0.03, sy)})`}>
          <rect x={-54} y={-58} width={108} height={116} rx={10} fill={c} />
          <Txt x={0} y={33} s={92}>
            {String(p < 0.5 ? n0 : n)}
          </Txt>
        </g>
        <path d="M-60 0H60" stroke={INK} strokeWidth={3} opacity=".5" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-196} y={-140} width={392} height={226} rx={24} fill="url(#gWood)" stroke={INK} strokeWidth={6} />
      <Txt x={-88} y={-86} s={40}>TARA</Txt>
      <Txt x={90} y={-86} s={40}>KABIR</Txt>
      {card(-88, a, a0, COR)}
      {card(90, b, b0, '#e79a1f')}
      <circle cy={-20} r={8} fill="#fff" />
      <circle cy={20} r={8} fill="#fff" />
    </g>
  );
};
export const Bush: React.FC<{t: number; x: number; y: number; s?: number; shake?: number; eyes?: boolean}> = ({t, x, y, s = 1, shake = 0, eyes}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 40) * shake * 3}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cy={3} rx={112} ry={13} fill="#5a4580" opacity=".25" stroke="none" />
    <path d="M-58 -34H58L46 4H-46Z" fill="url(#gCor)" />
    <path d="M-92 -58Q-124 -96 -92 -126Q-96 -176 -46 -178Q-20 -214 24 -192Q74 -194 78 -150Q118 -126 98 -86Q108 -40 58 -32H-56Q-96 -30 -92 -58Z" fill="url(#gLeaf)" />
    <g fill="none" stroke="#3f7f48" strokeWidth={4} strokeLinecap="round" opacity=".7">
      <path d="M-60 -76q10 12 22 2M-24 -118q12 12 24 0M34 -78q12 12 26 0M-50 -142q10 10 20 0M44 -138q10 10 20 0M-6 -62q10 10 20 0" />
    </g>
    {eyes &&
      [-18, 18].map((d) => (
        <g key={d}>
          <circle cx={d} cy={-104} r={13} fill="#fff" />
          <circle cx={d + 3} cy={-104} r={6} fill={INK} stroke="none" />
        </g>
      ))}
  </g>
);
/** a stone gentleman with a moustache who has been holding out his hand for years */
export const Statue: React.FC<{t: number; x: number; y: number; s?: number; lx?: number; ly?: number; wide?: boolean; hold?: any}> = ({t, x, y, s = 1, lx = 0, ly = 0, wide: w, hold}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#5d5470" strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={3} rx={104} ry={14} fill="#5a4580" opacity=".28" stroke="none" />
    <path d="M-92 0V-24H-76V-112H-88V-132H88V-112H76V-24H92V0Z" fill="url(#gStone)" />
    <rect x={-54} y={-94} width={108} height={50} rx={6} fill="#ded8e6" />
    <path d="M-40 -284Q-86 -244 -76 -186Q-70 -160 -40 -168Z" fill="url(#gStone)" />
    <path d="M-46 -132Q-60 -232 -46 -286Q0 -318 46 -286Q60 -232 46 -132Z" fill="url(#gStone)" />
    <path d="M0 -296V-140M-18 -292L0 -262L18 -292" fill="none" />
    <path d="M40 -280Q74 -252 84 -232L132 -238Q142 -218 126 -212L72 -206Q48 -220 40 -240Z" fill="url(#gStone)" />
    <path d="M116 -238Q150 -246 158 -230Q150 -214 122 -214Z" fill="#e3ddea" />
    {hold && <g transform="translate(138 -240)">{hold}</g>}
    <path d="M-40 -330Q-42 -398 0 -400Q42 -398 40 -330Q34 -290 0 -288Q-34 -290 -40 -330Z" fill="url(#gStone)" />
    <path d="M-40 -344Q-52 -350 -49 -336Q-47 -324 -39 -325M40 -344Q52 -350 49 -336Q47 -324 39 -325" fill="#d6d0e0" />
    <path d="M-41 -346Q-54 -372 -40 -392Q-24 -414 6 -412Q24 -424 40 -404Q56 -384 41 -346Q38 -366 28 -376Q4 -370 -14 -384Q-32 -374 -41 -346Z" fill="#a69db9" />
    <path d="M-12 -384Q-6 -398 12 -402M4 -379Q16 -388 30 -388" fill="none" strokeWidth={3} />
    {[-15, 15].map((d) =>
      blink(t, 1.1) > 0.5 && w ? (
        <path key={d} d={`M${d - 8} -340h16`} />
      ) : (
        <g key={d}>
          <ellipse cx={d} cy={-342} rx={w ? 11 : 8} ry={w ? 13 : 9} fill="#fff" strokeWidth={2.6} />
          <circle cx={d + lx * 5} cy={-342 + ly * 6} r={4.4} fill="#4a4160" stroke="none" />
        </g>
      ),
    )}
    <path d="M0 -318Q-10 -328 -20 -320Q-32 -312 -40 -322Q-34 -300 -16 -304Q-4 -306 0 -314Q4 -306 16 -304Q34 -300 40 -322Q32 -312 20 -320Q10 -328 0 -318Z" fill="#a69db9" strokeWidth={3.4} />
  </g>
);
/** somebody's arm coming in from outside the picture. x, y = the hand; a = the direction it comes from */
export const Arm: React.FC<{x: number; y: number; a: number; s?: number; c?: string; glove?: string; l?: number; grip?: boolean; children?: any}> = ({x, y, a, s = 1, c = BLU, glove = SKIN, l = 900, grip, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <g transform={`rotate(${-a})`}>{children}</g>
    <path d={`M84 -34L${l} -64V70L84 38Z`} fill={c} />
    <path d={`M100 -14L${l} -30`} stroke="#fff" strokeWidth={8} opacity=".35" />
    <rect x={62} y={-32} width={34} height={66} rx={11} fill="#fff" />
    {grip ? (
      <path d="M66 -26Q14 -36 -8 -20Q-24 -6 -14 14Q6 32 66 28Z" fill={glove} />
    ) : (
      <g fill={glove}>
        <path d="M66 -26Q30 -36 8 -26L-36 -22Q-48 -14 -36 -7L2 -8Q-4 26 66 28Z" />
        <path d="M4 -8Q14 2 30 -2M-2 6L-28 8Q-36 14 -26 20L8 20" />
      </g>
    )}
  </g>
);
export const Torch: React.FC<{x: number; y: number; a: number; on?: number}> = ({x, y, a, on = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d="M10 -14L820 -200Q860 0 820 200L10 -6Z" fill="url(#gBeam)" opacity={0.8 * on} />
    <rect x={-22} y={-26} width={34} height={56} rx={8} fill="#2f3b66" stroke={INK} strokeWidth={4} />
    <circle cx={8} cy={-12} r={6} fill="#fff8d2" />
  </g>
);
export const eo2 = eo;
export const bonk = (t: number, a: number) => (t < a ? 0 : Math.exp(-(t - a) * 4) * Math.sin((t - a) * 26));
export {Pic};

/** a soft little cloud, for things that land, pop or vanish */
export const Poof: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string}> = ({t, a, x, y, r = 100, n = 9, c = '#fff'}) => {
  const p = (t - a) / 0.75;
  if (p < 0 || p > 1) return null;
  const e = eo(p);
  return (
    <g opacity={cl(1.7 * (1 - p))}>
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * Math.PI * 2 + rnd(i + a) * 0.6,
          d = r * (0.6 + 0.6 * e) * (0.8 + 0.4 * rnd(i * 3 + a)),
          q = r * 0.3 * (0.35 + 0.85 * rnd(i * 7 + a)) * Math.sin(cl(0.25 + p * 0.9) * Math.PI);
        return (
          <g key={i} transform={`translate(${x + Math.cos(g) * d} ${y + Math.sin(g) * d * 0.8}) scale(${Math.max(0.01, q / 20)})`}>
            <path d="M-22 10Q-34 -4 -18 -12Q-12 -28 4 -20Q22 -24 22 -6Q34 6 18 14Q0 22 -22 10Z" fill={c} stroke="#a78fc0" strokeWidth={2.4} />
          </g>
        );
      })}
    </g>
  );
};

/** the flash of two things that hit each other */
export const Bang: React.FC<{t: number; a: number; x: number; y: number; r?: number}> = ({t, a, x, y, r = 90}) => {
  const p = (t - a) / 0.36;
  if (p < 0 || p > 1) return null;
  const R = r * eo(cl(p * 2)),
    d = [...Array(20)].map((_, i) => {
      const q = i % 2 ? 0.52 : 0.8 + 0.3 * rnd(i + 3),
        g = (i / 20) * Math.PI * 2;
      return `${i ? 'L' : 'M'}${(Math.cos(g) * R * q).toFixed(1)} ${(Math.sin(g) * R * q).toFixed(1)}`;
    }).join('') + 'Z';
  return (
    <g transform={`translate(${x} ${y}) rotate(${p * 10})`} opacity={cl(3 * (1 - p))}>
      <path d={d} fill="#ffd047" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={d} fill="#fff" transform="scale(.6)" />
    </g>
  );
};
