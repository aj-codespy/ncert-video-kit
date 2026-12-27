// The cast, props and sets of this film. People and places are painted (pictures.json); every face and every thing that is held is drawn here.
import React from 'react';
import {Glow, Pic, Place, Spark, Txt, back, blink, cl, ei, eio, eo, hOf, makePeople, mix, pr, rnd, sc, sn, type P, type Person, type View} from '@kit';

export const INKY = '#22252f'; // the dark outline of the painted pictures
export const BRICK = '#c4543c'; // the only brick red in the film
const PAPER = '#fffdf6',
  SKY = '#6db9e8',
  COBALT = '#2f78c8',
  SILVER = 'url(#pSilver)';
export const NUMBER = ['001', '122', '334', '455', '667']; // invented, see brief.md
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
const O = {stroke: INKY, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** colours that shade things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pSilver" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#c9d5e0" />
      <stop offset=".6" stopColor="#9fb0c0" />
      <stop offset="1" stopColor="#dfe8ef" />
    </linearGradient>
    <linearGradient id="pScreen" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#d8f3ff" />
      <stop offset=".5" stopColor="#8fd0f5" />
      <stop offset="1" stopColor="#8c9cf0" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f0d3a4" />
      <stop offset="1" stopColor="#d9b27c" />
    </linearGradient>
    <linearGradient id="pBox" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#dbe6f0" />
    </linearGradient>
    <linearGradient id="pLight" x1="0" x2="0" y1="1" y2="0">
      <stop offset="0" stopColor="#fff6c8" stopOpacity=".95" />
      <stop offset="1" stopColor="#fff6c8" stopOpacity="0" />
    </linearGradient>
  </defs>
);

/* ------------------------------------------------ places and shots */
/** a painted place with the action pinned to it, so that feet stay on its floor and hands on its tables */
export const Set: React.FC<{id: string; v: View; children?: any}> = ({id, v, children}) => (
  <Place id={id} v={v} d={1}>
    {children}
  </Place>
);
/** shows only what is above the line y: for somebody who stands behind a table */
export const Behind: React.FC<{id: string; y: number; children: any}> = ({id, y, children}) => (
  <g clipPath={`url(#bh${id})`}>
    <clipPath id={'bh' + id}>
      <rect x={-400} y={-600} width={2800} height={600 + y} />
    </clipPath>
    {children}
  </g>
);
type Shot = {a: number; k?: 'cut' | 'push' | 'up' | 'iris' | 'left'; x?: number; y?: number; el: () => any};
/** two or three shots in one scene; each arrives in its own way */
export const Shots: React.FC<{t: number; id: string; list: Shot[]}> = ({t, id, list}) => {
  let i = 0;
  list.forEach((s, k) => {
    if (k && t >= s.a) i = k;
  });
  const s = list[i],
    p = i && s.k !== 'cut' ? pr(t, s.a, s.a + (s.k === 'iris' ? 0.6 : 0.46), s.k === 'iris' ? eio : eo) : 1;
  if (p >= 1) return <g>{s.el()}</g>;
  if (s.k === 'iris')
    return (
      <g>
        {list[i - 1].el()}
        <clipPath id={id + 'i'}>
          <circle cx={s.x ?? 960} cy={s.y ?? 540} r={p * 2100} />
        </clipPath>
        <g clipPath={`url(#${id}i)`}>{s.el()}</g>
        <circle cx={s.x ?? 960} cy={s.y ?? 540} r={p * 2100} fill="none" stroke="#fff" strokeWidth={30 * (1 - p) + 6} />
      </g>
    );
  const dx = s.k === 'push' ? 1920 : s.k === 'left' ? -1920 : 0,
    dy = s.k === 'up' ? 1080 : 0;
  const side = (el: any, q: number, n: string) => (
    <g transform={`translate(${dx * q} ${dy * q})`}>
      <clipPath id={id + n}>
        <rect width={1920} height={1080} />
      </clipPath>
      <g clipPath={`url(#${id}${n})`}>{el}</g>
    </g>
  );
  return (
    <g>
      {side(list[i - 1].el(), -p, 'a')}
      {side(s.el(), 1 - p, 'b')}
    </g>
  );
};

/* ------------------------------------------------ people */
export type Feel = 'calm' | 'proud' | 'happy' | 'laugh' | 'shock' | 'worry' | 'flat' | 'sly' | 'think';
/** eyes: [x, y, half-width] for the left and right eye, m = mouth, n = nose; turn -1 = looks left */
type Mug = {l: [number, number, number]; r: [number, number, number]; m: P; mw?: number; tilt?: number; turn?: number; brow: string; tash?: boolean; specs?: number; nose?: boolean};
const MAN = '#1f1c22',
  GREY = '#4a4b52',
  WHITE = '#f4f4f4';
const MUGS = {
  manopen: {l: [205, 141, 12], r: [251, 141, 10], m: [232, 192], turn: 1, brow: MAN, nose: true},
  manphoto: {l: [237, 150, 12], r: [297, 150, 12], m: [267, 205], brow: MAN, nose: true},
  manrun: {l: [588, 148, 11.5], r: [632, 148, 9.5], m: [614, 197], turn: 1, brow: MAN, nose: true},
  manask: {l: [393, 146, 10], r: [441, 146, 12], m: [412, 198], turn: -1, brow: MAN, nose: true},
  mansink: {l: [271, 155, 12], r: [331, 142, 12], m: [312, 205], tilt: -12, brow: MAN, nose: true},
  granlook: {l: [165.5, 153, 11], r: [228, 145, 12], m: [198, 211], turn: -1, brow: '', specs: 24, tilt: -4},
  granhold: {l: [182, 139.5, 12], r: [255.5, 139.5, 12], m: [219, 203], brow: WHITE, specs: 25},
  shopsign: {l: [437, 160, 10], r: [488, 160, 12], m: [455, 238], turn: -1, brow: GREY, tash: true, nose: true},
  shopshock: {l: [217, 142, 12], r: [279, 142, 12], m: [248, 221], brow: GREY, tash: true, nose: true},
  shopgift: {l: [364, 153, 10], r: [413, 153, 12], m: [396, 229], turn: -1, brow: GREY, tash: true, nose: true},
  president: {l: [258, 152, 10], r: [306, 152, 12], m: [282, 203], turn: -1, brow: '#3a2a24', nose: true},
  member: {l: [246, 146, 12], r: [304, 146, 11.5], m: [277, 200], turn: 0.3, brow: WHITE, nose: true},
} satisfies Record<string, Mug>;
export type Pose = keyof typeof MUGS;
const PEOPLE = Object.fromEntries(Object.entries(MUGS).map(([k, m]) => [k, {face: [(m.l[0] + m.r[0]) / 2, m.l[1], 30], skin: '#dfa070', brow: m.brow}])) as unknown as Record<Pose, Person>;
export const {at, GShadow} = makePeople(PEOPLE, 'manopen');
const SKIN: Record<string, string> = {gr: '#cf9058', pr: '#cb925f', me: '#dfa277', ma: '#dfa46f', sh: '#d89a62'};

const Look: React.FC<{id: string; e: [number, number, number]; feel: Feel; lx: number; ly: number; shut: number; skin: string; brow: string; d: number; specs?: number}> = ({id, e, feel, lx, ly, shut, skin, brow, d, specs}) => {
  const [x, y, rx] = e,
    big = feel === 'shock' ? 1.22 : 1,
    ry = 14.5 * big * (specs ? 0.92 : 1),
    w = rx * (feel === 'shock' ? 1.1 : 1),
    closed = feel === 'laugh' || shut > 0.8,
    down = ly > 0.4 ? (ly - 0.4) * 0.34 : 0,
    lid = down + (feel === 'flat' ? 0.4 : feel === 'sly' || feel === 'proud' ? 0.3 : feel === 'think' ? 0.2 : 0.06);
  const rise = feel === 'shock' ? 12 : feel === 'proud' ? 6 : feel === 'worry' ? 5 : feel === 'flat' ? 0 : 3,
    lean = feel === 'worry' ? -13 : feel === 'sly' ? 11 : feel === 'flat' ? 2 : feel === 'think' && d > 0 ? 9 : -5;
  return (
    <g transform={`translate(${x} ${y})`}>
      {specs && <circle r={specs - 1} fill="#f3e2cf" stroke="#4a4f59" strokeWidth={4.5} />}
      {closed ? (
        <path d={feel === 'laugh' ? `M${-w} 4Q0 ${-ry * 0.95} ${w} 4` : `M${-w} 0Q0 ${ry * 0.6} ${w} 0`} fill="none" {...O} strokeWidth={4} />
      ) : (
        <>
          <clipPath id={id}>
            <ellipse rx={w} ry={ry} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <rect x={-w} y={-ry} width={2 * w} height={2 * ry} fill="#fffaf2" />
            <ellipse cx={lx * w * 0.42} cy={ly * ry * 0.52} rx={7.6} ry={8.6} fill="#2a1a16" />
            <circle cx={lx * w * 0.42 + 2.8} cy={ly * ry * 0.52 - 3.4} r={2.5} fill="#fff" />
            <rect x={-w - 2} y={-ry * 3} width={2 * w + 4} height={ry * 2 + 2 * ry * Math.max(lid, shut)} fill={specs ? '#e6c9a6' : skin} />
          </g>
          <path d={`M${-w - 1} ${-ry * 0.25 + 2 * ry * Math.max(lid - 0.2, 0)}Q0 ${-ry * 1.55 + 2.4 * ry * Math.max(lid, shut)} ${w + 1} ${-ry * 0.25 + 2 * ry * Math.max(lid - 0.2, 0)}`} fill="none" {...O} strokeWidth={3.6} />
        </>
      )}
      {specs && <path d="M-13 -8l10 -9M-15 2l6 -6" stroke="#fff" strokeWidth={3} opacity={0.75} strokeLinecap="round" />}
      {brow && (
        <g transform={`translate(0 ${-ry - (specs ? 16 : 10) - rise}) rotate(${lean * d * -1})`}>
          {brow === WHITE && <path d={`M${-w * 1.15} 3Q0 -7 ${w * 1.15} 3`} fill="none" stroke="#8b6b4c" strokeWidth={9} strokeLinecap="round" />}
          <path d={`M${-w * 1.15} 3Q0 -7 ${w * 1.15} 3`} fill="none" stroke={brow} strokeWidth={6.4} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
const Lips: React.FC<{t: number; feel: Feel; talk: boolean; w: number}> = ({t, feel, talk, w}) => {
  const c = '#5c2f2a';
  if (talk) {
    const h = 4 + 8 * Math.abs(Math.sin(t * 11) * Math.sin(t * 4.7 + 1));
    return (
      <g>
        <path d={`M${-w * 0.62} 0Q0 ${-h * 0.5} ${w * 0.62} 0Q${w * 0.4} ${h * 1.6} 0 ${h * 1.6}Q${-w * 0.4} ${h * 1.6} ${-w * 0.62} 0Z`} fill="#4b1f28" {...O} strokeWidth={3} />
        <path d={`M${-w * 0.42} 0Q0 ${-h * 0.3} ${w * 0.42} 0L${w * 0.36} 3H${-w * 0.36}Z`} fill="#fff" />
      </g>
    );
  }
  if (feel === 'laugh')
    return (
      <g>
        <path d={`M${-w} -3Q0 5 ${w} -3Q${w * 0.8} 21 0 22Q${-w * 0.8} 21 ${-w} -3Z`} fill="#4b1f28" {...O} strokeWidth={3.4} />
        <path d={`M${-w * 0.86} -1Q0 6 ${w * 0.86} -1L${w * 0.7} 7Q0 11 ${-w * 0.7} 7Z`} fill="#fff" />
        <ellipse cx={0} cy={18} rx={w * 0.42} ry={5} fill="#c98a92" />
      </g>
    );
  if (feel === 'shock') return <ellipse cy={5} rx={w * 0.4} ry={w * 0.55} fill="#4b1f28" {...O} strokeWidth={3} />;
  if (feel === 'happy')
    return (
      <g>
        <path d={`M${-w} -3Q0 5 ${w} -3Q${w * 0.7} 13 0 14Q${-w * 0.7} 13 ${-w} -3Z`} fill="#fff" {...O} strokeWidth={3.2} />
      </g>
    );
  const d =
    feel === 'worry' ? `M${-w * 0.8} 6Q0 -8 ${w * 0.8} 6` : feel === 'flat' || feel === 'think' ? `M${-w * 0.7} 2Q0 0 ${w * 0.7} 1` : feel === 'proud' || feel === 'sly' ? `M${-w * 0.8} 1Q${w * 0.2} 10 ${w * 0.9} -5` : `M${-w * 0.85} -2Q0 9 ${w * 0.85} -2`;
  return <path d={d} fill="none" stroke={c} strokeWidth={4.6} strokeLinecap="round" />;
};
/** the fingers that lie in front of a thing that is held, in the pixels of the picture */
const FRONT: Partial<Record<Pose, string>> = {
  manopen: 'M140 486L278 545L298 551L325 538L376 529L384 546L348 556L344 562L385 584L428 594L430 610L400 634L350 636L316 622L286 602L150 572L100 548Z',
  manphoto: 'M130 352H243V420H130ZM290 352H400V420H290Z',
  manask: 'M0 594H230V640H0Z',
  granhold: 'M95 583H198V620H95ZM240 583H340V620H240Z',
  shopgift: 'M655 160H759V300H655Z',
};
/** one painted person with a living face. x, y = the point between the feet; gh = height of a person on screen */
export const Fig: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; feel?: Feel; lx?: number; ly?: number; a?: number; flip?: boolean; talk?: boolean; shut?: number; seed?: number; sh?: boolean; breathe?: number; under?: any; held?: any; top?: any}> = ({t, id, x, y, gh, feel = 'calm', lx = 0, ly = 0, a = 0, flip, talk = false, shut = 0, seed = 0.5, sh = true, breathe = 1, under, held, top}) => {
  const W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    k = gh / 1324,
    m = MUGS[id] as Mug,
    skin = SKIN[id.slice(0, 2)],
    sd = Math.max(shut, blink(t, seed)),
    tr = m.turn || 0,
    X = flip ? -lx : lx;
  return (
    <g>
      {sh && <ellipse cx={x} cy={y - 4 * k} rx={190 * k} ry={24 * k} fill="#26324a" opacity={0.2} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8, seed) * 0.0035 * breathe)}) translate(${-W / 2} ${-H})`}>
        {under}
        {/* the ink line again: white cloth and white hair lost theirs when the sheet was cut */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Pic key={i} id={id + '_sh'} x={3.4 * Math.cos((i * Math.PI) / 3)} y={3.4 * Math.sin((i * Math.PI) / 3)} w={W} />
        ))}
        <Pic id={id} x={0} y={0} w={W} />
        {(['l', 'r'] as const).map((q) => (
          <g key={q} transform={m.tilt ? `rotate(${m.tilt} ${m[q][0]} ${m[q][1]})` : undefined}>
            <Look id={`ey${id}${q}${feel === 'shock' ? 's' : ''}`} e={m[q]} feel={feel} lx={cl(X, -1, 1)} ly={cl(ly, -1, 1)} shut={sd} skin={skin} brow={m.brow} d={q === 'l' ? -1 : 1} specs={m.specs} />
          </g>
        ))}
        {m.nose && (
          <path
            transform={`translate(${(m.l[0] + m.r[0]) / 2 + tr * 9 + (m.tilt ? 4 : 0)} ${(m.l[1] + m.r[1]) / 2 + 24}) rotate(${m.tilt || 0})`}
            d={tr < 0 ? 'M2 -18Q-12 2 -9 6Q-5 11 7 8' : tr > 0.5 ? 'M-2 -18Q12 2 9 6Q5 11 -7 8' : 'M-9 4Q0 13 9 4'}
            fill="none"
            stroke="#8a5432"
            strokeWidth={3.6}
            strokeLinecap="round"
          />
        )}
        <g transform={`translate(${m.m[0]} ${m.m[1]}) rotate(${m.tilt || 0}) scale(${m.tash ? 0.82 : 1})`}>
          <Lips t={t + seed} feel={feel} talk={talk} w={m.tash ? 19 : 21 - Math.abs(tr) * 2} />
        </g>
        {held}
        {held && FRONT[id] && (
          <g clipPath={`url(#fr${id})`}>
            <clipPath id={'fr' + id}>
              <path d={FRONT[id]} />
            </clipPath>
            <Pic id={id} x={0} y={0} w={W} />
          </g>
        )}
        {top}
      </g>
    </g>
  );
};

/* ------------------------------------------------ the brick */
/** the same brick in every scene: 200 x 100 units about its middle, chipped at the top left, two sleepy eyes, a straight mouth */
export const Brick: React.FC<{t: number; x: number; y: number; w: number; a?: number; fa?: number; lx?: number; ly?: number; wide?: number; shut?: number; ribbon?: boolean; cover?: number; hat?: boolean; cable?: boolean; sweat?: number; thin?: number; face?: boolean; paper?: number; seed?: number; badge?: string}> = ({t, x, y, w, a = 0, fa = 0, lx = 0, ly = 0, wide = 0, shut = 0, ribbon, cover = 0, hat, cable, sweat = 0, thin = 1, face = true, paper = 0, seed = 0.2, badge}) => {
  const k = w / 200,
    bl = Math.max(shut, blink(t * 0.8, seed)),
    lid = mix(0.44, 0.02, wide);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k} ${k * thin})`}>
      {paper > 0 && (
        <g transform={`translate(24 ${-34 - 52 * paper}) rotate(7) scale(1.35)`}>
          <path d="M-22 -26L24 -26L24 40H-22Z" fill={PAPER} {...O} strokeWidth={3} />
          <path d="M-14 -16h24M-14 -7h18" stroke="#8fa0b5" strokeWidth={3} />
          <path d="M4 -4q10 -6 14 3q2 9 -8 9q-9 -2 -6 -12z" fill="#c9a064" opacity={0.8} />
        </g>
      )}
      {/* top and side */}
      <path d="M-76 -50L-52 -72H122L100 -50Z" fill="#dd7a5e" {...O} strokeWidth={4.5} />
      <path d="M100 -50L122 -72V28L100 50Z" fill="#9c3f2c" {...O} strokeWidth={4.5} />
      {/* front with the chip */}
      <path d="M-76 -50H100V50H-100V-24L-88 -30L-84 -44Z" fill={BRICK} {...O} strokeWidth={4.5} />
      <path d="M-100 -24L-88 -30L-84 -44L-76 -50L-70 -36L-84 -20Z" fill="#eba78c" {...O} strokeWidth={3} />
      <g fill="#a4412d">
        {[[-78, 32, 4], [-60, 14, 3], [-30, 38, 3], [82, 34, 4], [72, -34, 3], [-46, -36, 3], [88, 4, 3], [30, 38, 2.6], [8, -40, 3]].map(([p, q, r], i) => (
          <ellipse key={i} cx={p} cy={q} rx={r * 1.3} ry={r} />
        ))}
      </g>
      <path d="M-62 -42H60M70 -42h14" stroke="#e08a6e" strokeWidth={4} strokeLinecap="round" />
      {cover > 0 && (
        <g>
          <path d={`M-108 ${mix(150, -34, cover)}V44Q-108 60 -92 60H94Q110 60 110 44V${mix(150, -54, cover)}`} fill="none" stroke={INKY} strokeWidth={21} strokeLinejoin="round" strokeLinecap="round" />
          <path d={`M-108 ${mix(150, -34, cover)}V44Q-108 60 -92 60H94Q110 60 110 44V${mix(150, -54, cover)}`} fill="none" stroke={SKY} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" />
          <path d="M-60 60H40" stroke="#c9ecff" strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
      {cable && (
        <g>
          <path d="M118 6Q190 20 170 80T220 150" fill="none" {...O} strokeWidth={11} />
          <path d="M118 6Q190 20 170 80T220 150" fill="none" stroke="#fff" strokeWidth={6} />
          <rect x={84} y={-8} width={40} height={26} rx={6} fill="#fff" {...O} strokeWidth={4} />
          <rect x={64} y={-14} width={30} height={38} fill="#f2e7a8" opacity={0.92} transform="rotate(-8 80 4)" />
        </g>
      )}
      {ribbon && (
        <g {...O} strokeWidth={4}>
          <path d="M52 -50H70V50H52Z" fill="#b79bea" />
          <path d="M52 -50L74 -72H92L70 -50Z" fill="#cdb6f5" />
          <path d="M66 -62Q26 -104 34 -66Q40 -54 66 -60Q108 -56 108 -72Q104 -100 66 -62Z" fill="#b79bea" />
          <circle cx={67} cy={-62} r={8} fill="#cdb6f5" />
        </g>
      )}
      {hat && (
        <g transform="translate(20 -62) rotate(8)" {...O} strokeWidth={4}>
          <path d="M-30 4L2 -78L32 4Q0 14 -30 4Z" fill="#ffd95a" />
          <path d="M-20 -22L22 -24M-11 -46L13 -47" stroke="#8fc9f2" strokeWidth={9} />
          <circle cx={2} cy={-80} r={11} fill="#fff" />
        </g>
      )}
      {face && (
        <g transform={`rotate(${fa})`}>
          {[-27, 27].map((d) => (
            <g key={d} transform={`translate(${d} -8)`}>
              <clipPath id={'bk' + (d > 0 ? 'r' : 'l')}>
                <ellipse rx={14} ry={15} />
              </clipPath>
              {bl > 0.85 ? (
                <path d="M-13 3Q0 9 13 3" fill="none" {...O} strokeWidth={4.5} />
              ) : (
                <>
                  <ellipse rx={15.5} ry={16.5} fill={INKY} />
                  <g clipPath={`url(#bk${d > 0 ? 'r' : 'l'})`}>
                    <rect x={-15} y={-16} width={30} height={32} fill="#fffaf2" />
                    <circle cx={lx * 6.5} cy={2 + ly * 6} r={7.4} fill="#1e1a22" />
                    <circle cx={lx * 6.5 + 2.6} cy={-1 + ly * 6} r={2.3} fill="#fff" />
                    <rect x={-16} y={-34} width={32} height={18 + 31 * Math.max(lid, bl)} fill="#b04a34" {...O} strokeWidth={4} />
                  </g>
                </>
              )}
            </g>
          ))}
          <path d="M-15 26H15" {...O} strokeWidth={5} />
        </g>
      )}
      {sweat > 0 && <path transform={`translate(66 ${-34 + 46 * sweat}) scale(9)`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#c9ecff" stroke={INKY} strokeWidth={0.3} opacity={cl((1 - sweat) * 5)} />}
      {badge && (
        <g transform="translate(66 22) rotate(-5)">
          <path d="M0 -40V-18" stroke="#8fa0b5" strokeWidth={5} />
          <rect x={-31} y={-20} width={62} height={34} rx={5} fill="#fff" {...O} strokeWidth={3} />
          <rect x={-31} y={-20} width={62} height={10} fill={COBALT} />
          <Txt x={0} y={7} s={12} c={INKY}>
            {badge}
          </Txt>
        </g>
      )}
    </g>
  );
};
/** the same shape as a stain, for the cake on the bill */
const STAIN = 'M-76 -50H100V50H-100V-24L-88 -30L-84 -44Z';

/* ------------------------------------------------ things */
/** an ordinary phone, no real one */
export const Phone: React.FC<{t: number; x: number; y: number; w: number; a?: number; c?: string; on?: number; children?: any}> = ({t, x, y, w, a = 0, c = '#dfe8f2', on = 1, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 100})`}>
    <rect x={-50} y={-100} width={100} height={200} rx={15} fill={c} {...O} strokeWidth={4.5} />
    <rect x={-41} y={-87} width={82} height={174} rx={8} fill={on > 0.5 ? 'url(#pScreen)' : '#e9eef4'} {...O} strokeWidth={2.5} />
    {on > 0.5 && <path d={`M-34 -80L${2 + sn(t, 4) * 5} -80L-34 -10Z`} fill="#fff" opacity={0.5} />}
    {children}
  </g>
);
/** a white box in three-quarter view, w wide. open: 0 = paper closed, 1 = the paper has unfolded like petals. Children lie inside */
export const Carton: React.FC<{t: number; x: number; y: number; w: number; open: number; glow?: number; label?: string; children?: any; c?: string}> = ({t, x, y, w, open, glow = 0, label, children, c = '#fff'}) => {
  const k = w / 400;
  const petal = (px: number, py: number, dx: number, dy: number, wd: number, i: number) => {
    const q = cl(open * 1.5 - i * 0.12),
      X = mix(0, px + dx, q),
      Y = mix(-72, py + dy, q) - Math.sin(q * Math.PI) * 60 + sn(t, 3, i * 0.2) * 3 * q,
      n = dx === 0 ? [wd, 0] : [0, wd * 0.36];
    return <path key={i} d={`M${px - n[0]} ${py - n[1]}Q${(px - n[0] + X) / 2 - 14} ${(py - n[1] + Y) / 2 - 10} ${X} ${Y}Q${(px + n[0] + X) / 2 + 14} ${(py + n[1] + Y) / 2} ${px + n[0]} ${py + n[1]}Z`} fill={i % 2 ? '#f4f8fd' : '#ffffff'} {...O} strokeWidth={3} />;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <ellipse cx={0} cy={70} rx={235} ry={22} fill="#26324a" opacity={0.18} />
      <path d="M-200 -30L-160 -112H160L200 -30Z" fill="#dce6f0" {...O} strokeWidth={5} />
      <path d="M-182 -34L-150 -102H150L182 -34Z" fill="#eef4fa" stroke="#b9c8d8" strokeWidth={3} />
      {petal(-90, -104, 0, -52, 80, 0)}
      {petal(90, -104, 0, -46, 80, 1)}
      {glow > 0 && (
        <g opacity={glow} style={{mixBlendMode: 'screen'}}>
          <path d="M-150 -60L-330 -620H330L150 -60Z" fill="url(#pLight)" />
        </g>
      )}
      {open > 0.15 && <g opacity={cl(open * 4 - 0.6)}>{children}</g>}
      {petal(-176, -66, -72, -10, 70, 2)}
      {petal(176, -66, 72, -14, 70, 3)}
      <path d="M-200 -30H200V66H-200Z" fill={c === '#fff' ? 'url(#pBox)' : c} {...O} strokeWidth={5} />
      {petal(-100, -30, 0, 44, 84, 4)}
      {petal(100, -30, 0, 38, 84, 5)}
      {label && (
        <Txt x={0} y={46} s={24} c="#7b8ea3">
          {label}
        </Txt>
      )}
    </g>
  );
};
export const Lid: React.FC<{x: number; y: number; w: number; a?: number}> = ({x, y, w, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 400})`} {...O} strokeWidth={5}>
    <path d="M-206 -20L-164 -78H164L206 -20Z" fill="#fff" />
    <path d="M-206 -20H206V26H-206Z" fill="url(#pBox)" />
    <rect x={-60} y={-60} width={120} height={22} rx={8} fill="#d9ecfa" strokeWidth={0} />
  </g>
);
/** the bill, 300 x 440 units about its middle. tick = how many of the four lines are ticked, num = how far the number has filled in */
export const Bill: React.FC<{t?: number; x: number; y: number; w: number; a?: number; copy?: boolean; tick?: number[]; num?: number; glow?: number; hot?: number; watch?: boolean}> = ({t = 0, x, y, w, a = 0, copy, tick = [0, 0, 0, 0], num = 1, glow = 0, hot = 0, watch}) => {
  // the shopkeeper's own bill at the end is for a watch: another shop, another day, no cake on it
  const rows = watch ? [
    ['SOLD BY', 'The watch shop'],
    ['WHAT', '1 new watch'],
    ['WHEN', 'Friday, 18 Sept'],
    ['HOW MUCH', 'Rs 9,000, paid'],
  ] : [
    ['SOLD BY', 'The phone shop'],
    ['WHAT', '1 new phone'],
    ['WHEN', 'Saturday, 14 March'],
    ['HOW MUCH', 'Rs 14,000, paid'],
  ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 300})`}>
      {glow > 0 && <Glow x={0} y={0} r={420} c="#fff2a8" o={glow} />}
      <path d={`M-150 -216H150V208${[...Array(12)].map((_, i) => `L${150 - (i + 0.5) * 25} ${222}L${150 - (i + 1) * 25} ${208}`).join('')}Z`} fill={copy ? '#f3f5f8' : PAPER} {...O} strokeWidth={4.5} />
      {!watch && <g transform="translate(76 -152) rotate(-16) scale(.44)">
        <path d={STAIN} fill={copy ? '#aeb4bd' : '#d2a868'} opacity={0.62} />
        <path d={STAIN} fill="none" stroke={copy ? '#8d949e' : '#b88a48'} strokeWidth={5} opacity={0.6} />
      </g>}
      <Txt x={-124} y={-158} s={44} c={INKY} anchor="start">
        BILL
      </Txt>
      <path d="M-126 -134H126" stroke={INKY} strokeWidth={4} />
      {rows.map(([p, q], i) => (
        <g key={p} transform={`translate(0 ${-104 + i * 60})`}>
          {tick[i] > 0 && <rect x={-134} y={-20} width={268 * cl(tick[i])} height={52} rx={8} fill="#dff2c9" />}
          <Txt x={-124} y={-2} s={15} c="#6b7b90" anchor="start">
            {p}
          </Txt>
          <Txt x={-124} y={24} s={24} c={INKY} anchor="start">
            {q}
          </Txt>
          {tick[i] > 0 && <Tick x={118} y={-7} s={12 * tick[i]} />}
        </g>
      ))}
      <path d="M-126 142H126" stroke="#a9b6c6" strokeWidth={2.5} strokeDasharray="7 6" />
      {!watch && (
        <g>
          <Txt x={-124} y={161} s={15} c="#6b7b90" anchor="start">
            PHONE NUMBER, 15 DIGITS
          </Txt>
          <Digits x={0} y={187} s={24} p={num} t={t} hot={hot} />
        </g>
      )}
      <Txt x={130} y={204} s={10.5} c="#7b8a9c" anchor="end">
        INVENTED EXAMPLE
      </Txt>
    </g>
  );
};
/** the fifteen digits in five groups of three; p = how many are there yet, 0 to 1 */
export const Digits: React.FC<{x: number; y: number; s: number; p?: number; t?: number; c?: string; hot?: number}> = ({x, y, s, p = 1, c = INKY, hot = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    {NUMBER.join('')
      .split('')
      .map((d, i) => {
        const g = Math.floor(i / 3),
          X = (g - 2) * s * 2.16 + ((i % 3) - 1) * s * 0.63,
          q = cl(p * 15 - i);
        return (
          <g key={i} transform={`translate(${X} ${(1 - q) * -s * 0.6})`} opacity={q}>
            {hot > 0 && <rect x={-s * 0.32} y={-s * 0.86} width={s * 0.64} height={s * 1.12} rx={s * 0.1} fill="#ffe27a" opacity={hot} />}
            <Txt x={0} y={0} s={s} c={c}>
              {d}
            </Txt>
          </g>
        );
      })}
  </g>
);
export const Tick: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c = '#3f9d5a'}) => (
  <g transform={`translate(${x} ${y}) scale(${Math.max(s, 0.001) / 40})`}>
    <circle r={40} fill={c} stroke={INKY} strokeWidth={5} />
    <path d="M-19 2L-5 16L20 -13" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
/** the shop's sign on two chains; drop = 0 to 1: the letters slide off one after another */
export const Sign: React.FC<{t: number; x: number; y: number; w: number; a?: number; drop?: number; floor?: number; stamp?: number; chain?: number}> = ({t, x, y, w, a = 0, drop = 0, floor = 420, stamp = 0, chain = 260}) => {
  const rows = ['GOODS ONCE SOLD', 'WILL NOT BE', 'TAKEN BACK'];
  let n = 0;
  // the letters that fall line up on the counter in alphabetical order
  const abc = [...rows.join('').replace(/ /g, '')].map((c, k) => [c, k] as const).sort((p, q) => (p[0] === q[0] ? p[1] - q[1] : p[0] < q[0] ? -1 : 1));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 760})`}>
      <path d={`M-300 -140V${-140 - chain}M300 -140V${-140 - chain}`} stroke={INKY} strokeWidth={11} strokeDasharray="16 7" />
      <path d={`M-300 -140V${-140 - chain}M300 -140V${-140 - chain}`} stroke="#c9d5e0" strokeWidth={5} />
      <rect x={-380} y={-150} width={760} height={320} rx={22} fill="#2b5f9e" {...O} strokeWidth={8} />
      <rect x={-358} y={-128} width={716} height={276} rx={12} fill="#fffaf0" stroke="#9cc4ea" strokeWidth={5} />
      {rows.map((r, j) => {
        const s = j ? 78 : 62,
          em = (c: string) => (({I: 0.36, ' ': 0.36, L: 0.63, E: 0.68, W: 1.16, B: 0.76, S: 0.69, T: 0.67, C: 0.74, K: 0.77, A: 0.81, O: 0.88, G: 0.81, N: 0.85, D: 0.83}) as Record<string, number>)[c] * s,
          full = [...r].reduce((p, c) => p + em(c), 0);
        let run = -full / 2;
        return [...r].map((c, i) => {
          const mid = run + em(c) / 2;
          run += em(c);
          if (c === ' ') return null;
          const k = n++,
            q = cl(drop * 2.1 - (k * 7919 % 33) / 30),
            f = q * q,
            rank = abc.findIndex((e) => e[1] === k),
            X = mid,
            Y = -42 + j * 88;
          return (
            <g key={j + '-' + i} transform={`translate(${mix(X, -262 + (rank % 11) * 35, f)} ${mix(Y, floor - (2 - Math.floor(rank / 11)) * 32, f)}) rotate(${Math.sin(q * Math.PI) * ((k % 5) - 2) * 30}) scale(${mix(1, 0.44, f)})`}>
              <Txt x={0} y={0} s={s} c={INKY}>
                {c}
              </Txt>
            </g>
          );
        });
      })}
      {stamp > 0 && (
        <g transform={`rotate(-6) scale(${mix(2.2, 1, cl(stamp))})`} opacity={cl(stamp * 2)}>
          <rect x={-330} y={-92} width={660} height={200} rx={16} fill="#fff" stroke="#6a3fb5" strokeWidth={12} />
          <Txt x={0} y={-6} s={74} c="#6a3fb5">
            UNFAIR
          </Txt>
          <Txt x={0} y={76} s={66} c="#6a3fb5">
            TRADE PRACTICE
          </Txt>
        </g>
      )}
    </g>
  );
};
/** the great silver scales. tilt > 0: the left pan is lower. Children stand on the pans: their 0,0 is the middle of the pan */
export const Scales: React.FC<{t: number; x: number; y: number; s: number; tilt: number; left?: any; right?: any}> = ({t, x, y, s, tilt, left, right}) => {
  const A = (tilt * 15 + sn(t, 3.7) * 0.5) * (Math.PI / 180),
    R = 470,
    top = -640;
  const end = (d: number): P => [d * R * Math.cos(A), top - d * R * Math.sin(A)];
  const pan = (d: number, kids: any) => {
    const [px, py] = end(d);
    return (
      <g transform={`translate(${px} ${py}) rotate(${sn(t, 3.1, d * 0.2) * 0.7})`}>
        <path d="M0 0L-190 330M0 0L190 330M0 0V318" stroke={INKY} strokeWidth={8} />
        <path d="M0 0L-190 330M0 0L190 330M0 0V318" stroke="#dfe8ef" strokeWidth={3.5} />
        <g transform="translate(0 332)">
          <ellipse rx={214} ry={34} fill="#b9c8d6" {...O} strokeWidth={6} />
          {kids}
          <path d="M-214 0Q-190 70 0 72Q190 70 214 0Q150 34 0 34Q-150 34 -214 0Z" fill={SILVER} {...O} strokeWidth={6} />
          <path d="M-150 38Q-60 56 60 54" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        </g>
      </g>
    );
  };
  const [ax, ay] = end(-1),
    [bx, by] = end(1);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={6} rx={270} ry={30} fill="#26324a" opacity={0.16} />
      <path d="M-200 0Q-190 -44 -60 -50V-70H60V-50Q190 -44 200 0Z" fill={SILVER} {...O} strokeWidth={7} />
      <path d={`M-20 -70L-14 ${top}H14L20 -70Z`} fill={SILVER} {...O} strokeWidth={6} />
      <circle cy={-330} r={30} fill={SILVER} {...O} strokeWidth={6} />
      <path d={`M${ax} ${ay}Q0 ${top - 46} ${bx} ${by}`} stroke={INKY} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={`M${ax} ${ay}Q0 ${top - 46} ${bx} ${by}`} stroke="#cfdbe6" strokeWidth={18} fill="none" strokeLinecap="round" />
      <circle cy={top - 22} r={36} fill={SILVER} {...O} strokeWidth={6} />
      <circle cy={top - 22} r={12} fill="#8fc9f2" {...O} strokeWidth={4} />
      {pan(-1, left)}
      {pan(1, right)}
    </g>
  );
};
/** the fan in the shop: x, y = the middle of its foot; turn = how far it looks to the side */
export const Fan: React.FC<{t: number; x: number; y: number; s: number; on?: number}> = ({t, x, y, s, on = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0Q-50 -24 -14 -26V-110H14V-26Q50 -24 60 0Z" fill="#cfdbe6" {...O} strokeWidth={5} />
    <g transform={`translate(0 -170) scale(${0.9 + 0.1 * sn(t, 4)} 1)`}>
      <circle r={88} fill="#eef6fc" fillOpacity={0.75} {...O} strokeWidth={6} />
      <g transform={`rotate(${t * 620 * on})`}>
        {[0, 120, 240].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0 -6Q40 -76 66 -40Q74 -10 0 8Z" fill={COBALT} opacity={0.85} {...O} strokeWidth={3} />
        ))}
      </g>
      <circle r={62} fill="none" stroke="#8ea2b6" strokeWidth={2.5} />
      <circle r={36} fill="none" stroke="#8ea2b6" strokeWidth={2.5} />
      <circle r={16} fill="#fff" {...O} strokeWidth={5} />
    </g>
  </g>
);
/** air from the fan */
export const Wind: React.FC<{t: number; x: number; y: number; l: number; n?: number; h?: number}> = ({t, x, y, l, n = 5, h = 150}) => (
  <g fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const p = (t * 1.3 + rnd(i)) % 1,
        X = x + l * p,
        Y = y + (i / (n - 1) - 0.5) * h;
      return <path key={i} d={`M${X} ${Y}q30 -14 60 0t60 0`} opacity={Math.sin(p * Math.PI) * 0.9} />;
    })}
  </g>
);
/** a thick white book: the law */
export const Law: React.FC<{x: number; y: number; w: number; a?: number}> = ({x, y, w, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 320})`} {...O} strokeWidth={5}>
    <path d="M-150 -96L-120 -128H170L150 -96Z" fill="#eef3f8" />
    <path d="M150 -96L170 -128V-32L150 0Z" fill="#d8e2ec" />
    <path d="M150 -80L170 -110M150 -60L170 -92M150 -40L170 -72M150 -22L170 -54" strokeWidth={2} stroke="#9fb0c0" />
    <rect x={-160} y={-96} width={310} height={96} rx={8} fill="#fff" />
    <rect x={-160} y={-96} width={24} height={96} rx={6} fill={COBALT} />
    <g strokeWidth={0}>
      <Txt x={6} y={-60} s={27} c={INKY}>
        CONSUMER
      </Txt>
      <Txt x={6} y={-31} s={25} c={INKY}>
        PROTECTION ACT
      </Txt>
      <Txt x={6} y={-8} s={21} c={COBALT}>
        2019
      </Txt>
    </g>
  </g>
);
/** a sealed letter */
export const Letter: React.FC<{x: number; y: number; w: number; a?: number}> = ({x, y, w, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 200})`} {...O} strokeWidth={5}>
    <rect x={-100} y={-64} width={200} height={128} rx={8} fill="#fff" />
    <path d="M-98 -60L0 20L98 -60" fill="#eaf2fa" />
    <circle cx={0} cy={18} r={15} fill="#8fc9f2" />
  </g>
);
export const Badge: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M-20 34L-32 78L-8 66L0 34ZM20 34L32 78L8 66L0 34Z" fill="#8c74d8" {...O} strokeWidth={4} />
    <circle r={48} fill="#ffd95a" {...O} strokeWidth={5} />
    <circle r={39} fill="none" stroke="#fff" strokeWidth={4} />
    <path d="M-15 -10H19L12 9H-9L-19 -20H-27M-6 19a4 4 0 1 0 .1 0M10 19a4 4 0 1 0 .1 0" fill="none" stroke={INKY} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
/** a speech bubble; the tail points to tx, ty (relative) */
export const Say: React.FC<{t: number; a: number; b?: number; x: number; y: number; w: number; h: number; tx: number; ty: number; children?: any; c?: string}> = ({t, a, b = 1e9, x, y, w, h, tx, ty, children, c = '#fff'}) => {
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b, ei));
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3, a) * 4}) scale(${p})`}>
      <path d={`M${cl(tx * 0.3, -w * 0.3, w * 0.3) - 26} 0L${tx} ${ty}L${cl(tx * 0.3, -w * 0.3, w * 0.3) + 26} 0Z`} fill={c} {...O} strokeWidth={6} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(h / 2, 46)} fill={c} {...O} strokeWidth={6} />
      <path d={`M${cl(tx * 0.3, -w * 0.3, w * 0.3) - 22} ${(ty > 0 ? 1 : -1) * (h / 2 - 12)}L${cl(tx * 0.3, -w * 0.3, w * 0.3) + 22} ${(ty > 0 ? 1 : -1) * (h / 2 - 12)}L${tx * 0.62} ${ty * 0.62}Z`} fill={c} />
      {children}
    </g>
  );
};
/** a drawn hand. kind point: the fingertip is at 0,0 and the arm comes from below right; hold: the fist is at 0,0, the arm comes from below */
export const Hand: React.FC<{x: number; y: number; s: number; a?: number; kind?: 'point' | 'hold'; skin?: string; sleeve?: string; flip?: boolean}> = ({x, y, s, a = 0, kind = 'point', skin = '#dfa46f', sleeve = COBALT, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} {...O} strokeWidth={5}>
    {kind === 'point' ? (
      <g>
        <path d="M112 130L190 330L300 290L196 96Z" fill={skin} />
        <path d="M168 262L420 1010L640 930L286 214Z" fill={sleeve} />
        <path d="M-4 4Q-12 -10 4 -14Q14 -16 22 -4L82 62Q110 46 140 56Q186 70 200 104Q206 146 160 158Q112 164 84 128L58 92Z" fill={skin} />
        <path d="M82 62Q96 76 92 96M118 78Q136 84 134 104M146 82Q164 90 162 110" fill="none" strokeWidth={4} />
        <path d="M0 -6Q8 -8 13 0" fill="none" stroke="#f6d9bd" strokeWidth={5} />
      </g>
    ) : (
      <g>
        <path d="M-34 20L-40 230H44L36 20Z" fill={skin} />
        <path d="M-52 150H56L110 1100H-106Z" fill={sleeve} />
        <path d="M-44 -34Q-50 40 -20 50H26Q50 40 46 -20Q44 -40 30 -36Q26 -48 12 -42Q4 -52 -8 -42Q-22 -50 -28 -36Q-42 -44 -44 -34Z" fill={skin} />
        <path d="M-26 -34V-6M-8 -40V-6M12 -40V-6M30 -34V-8" fill="none" strokeWidth={4} />
        <path d="M-50 10Q-30 -8 6 0Q18 6 6 16Q-14 18 -24 28" fill={skin} strokeWidth={4.5} />
      </g>
    )}
  </g>
);
/** a silver balloon that shows a digit; half = a half-size one */
export const Balloon: React.FC<{t: number; x: number; y: number; s: number; children: string; seed?: number}> = ({t, x, y, s, children, seed = 0}) => (
  <g transform={`translate(${x + sn(t, 4.4, seed) * 9} ${y + sn(t, 3.3, seed) * 10}) scale(${s}) rotate(${sn(t, 5, seed) * 3})`}>
    <path d={`M0 96Q${sn(t, 3, seed) * 26} 190 ${sn(t, 4, seed) * 14} 300`} fill="none" stroke="#8ea2b6" strokeWidth={4} />
    <text textAnchor="middle" y={86} fontSize={250} fontWeight={800} fontFamily="Baloo 2, sans-serif" fill="#dbe6f1" stroke={INKY} strokeWidth={30} strokeLinejoin="round" paintOrder="stroke">
      {children}
    </text>
    <text textAnchor="middle" y={86} fontSize={250} fontWeight={800} fontFamily="Baloo 2, sans-serif" fill="#cfdceb" stroke="#eef5fc" strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">
      {children}
    </text>
    <path d="M-44 -66Q-52 -40 -44 -18" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" />
  </g>
);
/** a potato, with a watch strap if it wants to be a watch */
export const Potato: React.FC<{x: number; y: number; w: number; a?: number; strap?: boolean}> = ({x, y, w, a = 0, strap}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 200})`} {...O} strokeWidth={5}>
    {strap && <path d="M-34 -96H34V96H-34Z" fill="#3a4a66" />}
    <path d="M-96 8Q-104 -48 -46 -62Q10 -80 62 -54Q108 -30 98 18Q86 66 20 66Q-84 72 -96 8Z" fill="#d8b47a" />
    <path d="M-78 -8Q-74 -40 -36 -48" stroke="#f3dcae" strokeWidth={9} fill="none" />
    <g stroke="#a27d47" strokeWidth={4} fill="none">
      <path d="M-40 14q8 6 14 0M34 -28q8 6 13 -1M52 24q7 5 12 0M-8 42q6 5 12 0M-6 -34q6 4 10 0" />
    </g>
    {strap && (
      <g>
        <path d="M-34 -66Q0 -74 34 -66L36 -50Q0 -58 -36 -50ZM-34 58Q0 72 34 58L36 74Q0 84 -36 74Z" fill="#3a4a66" />
        <circle cx={0} cy={0} r={24} fill="#fff" />
        <path d="M0 0V-14M0 0H10" strokeWidth={4} />
      </g>
    )}
  </g>
);
/** a small wall clock */
export const Clock: React.FC<{x: number; y: number; r: number; h: number}> = ({x, y, r, h}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`} {...O}>
    <circle r={100} fill="#fff" strokeWidth={12} />
    <circle r={90} fill="#f4faff" stroke="#8fc9f2" strokeWidth={6} />
    {[...Array(12)].map((_, i) => (
      <path key={i} transform={`rotate(${i * 30})`} d="M0 -78V-66" strokeWidth={i % 3 ? 4 : 9} />
    ))}
    <path transform={`rotate(${h * 30})`} d="M0 8V-42" strokeWidth={13} />
    <path transform={`rotate(${(h % 1) * 360})`} d="M0 10V-66" strokeWidth={8} />
    <circle r={8} fill={INKY} />
  </g>
);

/* ------------------------------------------------ twenty relatives */
const SK = ['#dfa46f', '#c68a55', '#e6b182', '#b67a48'],
  CLO = ['#7fc4ea', '#b79bea', '#ffe08a', '#9ed8c0', '#4f8fd0', '#f3efe4', '#cfb8f0', '#5a74a8'],
  HAIR = ['#25222a', '#2e2726', '#8b8f98', '#eceef2', '#3a2d28'];
const Rel: React.FC<{t: number; i: number; x: number; y: number; s: number; laugh?: boolean; shut?: boolean; lx?: number}> = ({t, i, x, y, s, laugh, shut, lx = 0}) => {
  const sk = SK[(i * 7) % 4],
    c = CLO[(i * 5 + 1) % 8],
    h = HAIR[i % 5],
    f = i % 2 === 0,
    kid = i === 4 || i === 11 || i === 17,
    bl = shut || blink(t, i * 0.31) > 0.7;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.6 + (i % 4) * 0.3, i * 0.17) * 3}) scale(${s * (kid ? 0.86 : 1)}) rotate(${sn(t, 4.6, i * 0.23) * 1.6})`} {...O} strokeWidth={4.5}>
      {f && !kid && <path d="M-52 -10Q-62 -72 0 -78Q62 -72 52 -10Q62 50 44 62H-44Q-62 50 -52 -10Z" fill={h} />}
      <path d="M-116 640L-104 130Q-100 84 -34 74H34Q100 84 104 130L116 640Z" fill={c} />
      {f ? <path d="M-34 74L108 260V400L-62 82Z" fill="#fff" fillOpacity={0.45} /> : <path d="M-24 72L0 104L24 72" fill="#fff" />}
      <path d="M-17 40H17V76Q0 92 -17 76Z" fill={sk} />
      <ellipse cx={-48} cy={2} rx={9} ry={13} fill={sk} />
      <ellipse cx={48} cy={2} rx={9} ry={13} fill={sk} />
      <path d="M-46 -20Q-46 -62 0 -62Q46 -62 46 -20V8Q42 52 0 54Q-42 52 -46 8Z" fill={sk} />
      {f ? (
        <path d="M-48 2Q-54 -76 4 -74Q56 -72 48 2Q42 -36 6 -46Q-34 -40 -48 2Z" fill={h} />
      ) : i % 7 === 3 ? (
        <path d="M-48 0Q-56 -20 -46 -34M48 0Q56 -20 46 -34" fill="none" stroke={h} strokeWidth={11} />
      ) : (
        <path d="M-48 -4Q-58 -74 6 -76Q58 -72 48 -4L40 -30Q8 -28 -22 -44L-40 -28Z" fill={h} />
      )}
      {kid && f && <path d="M-46 -40q-34 6 -30 40q22 -4 34 -26zM46 -40q34 6 30 40q-22 -4 -34 -26z" fill={h} />}
      {[-18, 18].map((d) =>
        bl || laugh ? (
          <path key={d} d={laugh && !shut ? `M${d - 9} 0Q${d} -13 ${d + 9} 0` : `M${d - 9} -4Q${d} 5 ${d + 9} -4`} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d + lx * 3} cy={-3} rx={5.4} ry={7} fill="#1e1a22" strokeWidth={0} />
            <circle cx={d + lx * 3 + 1.8} cy={-6} r={1.9} fill="#fff" strokeWidth={0} />
            <path d={`M${d - 9} -20Q${d} -26 ${d + 9} -20`} fill="none" strokeWidth={4} />
          </g>
        ),
      )}
      {i % 6 === 2 && <path d="M-32 -3a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M4 -3a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M-4 -5H4" fill="none" strokeWidth={3.5} />}
      {!f && i % 3 === 0 && <path d="M-20 20Q-8 8 0 16Q8 8 20 20Q8 24 0 20Q-8 24 -20 20Z" fill={h} strokeWidth={3} />}
      <path d="M-18 26Q0 34 18 26Q14 44 0 44Q-14 44 -18 26Z" fill="#fff" strokeWidth={3.4} />
    </g>
  );
};
/** where relative i stands: eight, six and six, with room for the grandmother in the middle */
const relAt = (i: number): [number, number, number] => {
  const side = (k: number, n: number, first: number, step: number) => (k < n / 2 ? -1 : 1) * (first + (k < n / 2 ? n / 2 - 1 - k : k - n / 2) * step);
  if (i < 8) return [960 + side(i, 8, 92, 178), 356 + Math.abs(i - 3.5) * 10, 0.84];
  if (i < 14) return [960 + side(i - 8, 6, 190, 192), 486, 0.96];
  return [960 + side(i - 14, 6, 205, 205), 630, 1.08];
};
export const Relatives: React.FC<{t: number; rise?: (i: number) => number; laugh?: boolean; shut?: boolean; lx?: number}> = ({t, rise = () => 1, laugh, shut, lx = 0}) => (
  <g>
    {[...Array(20)].map((_, i) => {
      const [x, y, s] = relAt(i),
        q = rise(i);
      return q <= 0 ? null : <Rel key={i} t={t} i={i} x={x} y={mix(1000, y, q)} s={s} laugh={laugh} shut={shut} lx={lx} />;
    })}
  </g>
);
/** bits of paper that fall at a party, without any red */
export const Bits: React.FC<{t: number; a: number; n?: number; seed?: number}> = ({t, a, n = 60, seed = 0}) =>
  t < a ? null : (
    <g>
      {[...Array(n)].map((_, i) => {
        const y = ((t - a) * (170 + 130 * rnd(i + seed)) + rnd(i * 3 + seed) * 900) % 1240,
          first = (t - a) * (170 + 130 * rnd(i + seed)) + rnd(i * 3 + seed) * 900 - 900;
        return first < -200 && y > 1000 ? null : <rect key={i} x={-9} y={-6} width={18} height={12 * Math.abs(Math.cos(t * 4 + i)) + 2} rx={2} fill={['#8fc9f2', '#ffe08a', '#c3a9f2', '#fff', '#9ed8c0'][i % 5]} transform={`translate(${rnd(i * 7 + seed) * 1920 + sn(t, 3, rnd(i)) * 34} ${y - 80}) rotate(${t * 90 * (rnd(i * 5) - 0.5) + i * 40})`} opacity={cl((t - a) * 2)} />;
      })}
    </g>
  );
export const Twinkle: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number}> = ({t, a, x, y, r = 130, n = 7}) => {
  const p = (t - a) / 0.8;
  return p < 0 || p > 1 ? null : (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * Math.PI * 2 + 0.4;
        return <Spark key={i} x={x + Math.cos(g) * r * eo(p)} y={y + Math.sin(g) * r * eo(p)} r={26 * Math.sin(p * Math.PI)} c="#fff3b0" />;
      })}
    </g>
  );
};

/* ------------------------------------------------ smaller props */
export const Cushion: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g transform={`translate(${x} ${y}) scale(${w / 300})`} {...O} strokeWidth={5}>
    <path d="M-150 0Q-168 -34 -140 -40Q0 -22 140 -40Q168 -34 150 0Q168 34 140 38Q0 26 -140 38Q-168 34 -150 0Z" fill="#a98be0" />
    <path d="M-120 -14Q0 2 120 -14" fill="none" stroke="#cdb9f3" strokeWidth={7} />
    <circle cx={-148} cy={34} r={9} fill="#ffe08a" />
    <circle cx={148} cy={34} r={9} fill="#ffe08a" />
  </g>
);
export const Battery: React.FC<{t: number; a: number; x: number; y: number; s: number}> = ({t, a, x, y, s}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.6) * 6}) scale(${s * popIn(t, a)})`} {...O}>
    <rect x={-120} y={-56} width={230} height={112} rx={20} fill="#fff" strokeWidth={9} />
    <rect x={112} y={-24} width={20} height={48} rx={7} fill="#cfdbe6" strokeWidth={7} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-104 + i * 51} y={-39} width={42} height={78} rx={8} fill="#69c48a" strokeWidth={3} opacity={t > a + 0.15 + i * 0.13 ? 1 : 0.15} />
    ))}
  </g>
);
export const Cake: React.FC<{t: number; x: number; y: number; s: number; lit?: boolean}> = ({t, x, y, s, lit = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={5}>
    <ellipse rx={150} ry={20} fill="#dfe8ef" />
    <path d="M-120 -84V-8Q0 22 120 -8V-84Z" fill="#fff" />
    <ellipse cy={-84} rx={120} ry={22} fill="#e9dcfb" />
    <path d="M-120 -80q14 40 30 8q16 44 34 6q18 40 36 4q20 42 40 0q18 38 36 -4q18 30 34 -8q14 26 30 -6" fill="none" stroke="#b79bea" strokeWidth={11} />
    <path d="M-72 -148V-84Q0 -66 72 -84V-148Z" fill="#fff" />
    <ellipse cy={-148} rx={72} ry={15} fill="#fff3b8" />
    {[-30, 0, 30].map((d, i) => (
      <g key={d}>
        <path d={`M${d} -150V-192`} strokeWidth={13} />
        <path d={`M${d} -152V-190`} stroke="#8fc9f2" strokeWidth={7} />
        {lit && <path transform={`translate(${d} -196) scale(${1 + 0.14 * sn(t, 0.5, i * 0.3)})`} d="M0 0Q-11 -14 0 -34Q11 -14 0 0Z" fill="#ffe27a" strokeWidth={3} />}
      </g>
    ))}
  </g>
);
/** the shop's paper bag, hanging from 0,0; long = how far the weight has pulled it down */
export const Bag: React.FC<{x: number; y: number; w: number; long: number}> = ({x, y, w, long}) => {
  const h = mix(150, 430, long);
  return (
    <g transform={`translate(${x} ${y}) scale(${w / 180})`} {...O} strokeWidth={5}>
      <path d={`M-34 ${50 + long * 40}Q-30 0 0 0Q30 0 34 ${50 + long * 40}`} fill="none" stroke="#8ea2b6" strokeWidth={8} />
      <path d={`M-80 ${50 + long * 40}H80L${72 - long * 14} ${h + 40}Q0 ${h + 40 + long * 54} ${-72 + long * 14} ${h + 40}Z`} fill="#d9ecfa" />
      <path d={`M-80 ${50 + long * 40}H80L78 ${82 + long * 40}H-78Z`} fill="#8fc9f2" />
      {long > 0.4 && <path d={`M-34 ${h * 0.55}L-30 ${h * 0.9}M30 ${h * 0.5}L26 ${h * 0.86}M0 ${h * 0.6}V${h * 0.8}`} stroke="#8ea2b6" strokeWidth={4} />}
    </g>
  );
};
export const Heart: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 9C-16 -4 -9 -15 0 -7C9 -15 16 -4 0 9Z" fill="#a98be0" {...O} strokeWidth={2.4} />;
/** grandmother's biscuit tin; the bills stand in it in perfect order */
export const Tin: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g transform={`translate(${x} ${y}) scale(${w / 300})`} {...O} strokeWidth={5}>
    <ellipse cy={-40} rx={150} ry={34} fill="#9fb0c0" />
    {[...Array(9)].map((_, i) => (
      <g key={i} transform={`translate(${-104 + i * 26} ${-46 - (i % 3) * 5})`}>
        <path d="M-22 40V-58H24V40Z" fill={i % 2 ? '#fffdf6' : '#eef5fb'} strokeWidth={3} />
        <path d="M-12 -44H12M-12 -32H8" stroke="#9fb0c0" strokeWidth={4} />
      </g>
    ))}
    <path d="M-150 -40Q-150 -6 0 -4Q150 -6 150 -40V64Q150 98 0 98Q-150 98 -150 64Z" fill="#8fc9f2" />
    <path d="M-150 0Q-100 34 0 34Q100 34 150 0" fill="none" stroke="#fff" strokeWidth={9} />
    <circle cy={62} r={20} fill="#ffe9a8" />
    <path d="M-8 56h.1M7 58h.1M-2 70h.1" strokeWidth={6} />
  </g>
);
export const Telephone: React.FC<{t: number; x: number; y: number; s: number; ring?: number; off?: boolean}> = ({t, x, y, s, ring = 0, off}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${ring * Math.sin(t * 60) * 2})`} {...O} strokeWidth={6}>
    <path d="M-120 0Q-116 -70 -70 -92H70Q116 -70 120 0Q0 14 -120 0Z" fill={SILVER} />
    <circle cy={-46} r={36} fill="#fff" />
    <circle cy={-46} r={12} fill="#8fc9f2" />
    <path d="M-56 -92V-112M56 -92V-112" strokeWidth={10} />
    {!off && <path d={`M-128 -104Q-134 -150 -84 -146Q0 -168 84 -146Q134 -150 128 -104H72Q70 -122 0 -124Q-70 -122 -72 -104Z`} fill={SILVER} />}
  </g>
);
/** the hand piece of the telephone, lying on its side */
export const Receiver: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} {...O} strokeWidth={6}>
    <path d="M-128 34Q-134 -12 -84 -8Q0 -30 84 -8Q134 -12 128 34H72Q70 16 0 14Q-70 16 -72 34Z" fill={SILVER} />
  </g>
);
export const Notes: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.6 + i / 3) % 1;
      return (
        <g key={i} transform={`translate(${x + p * 130 * s + sn(t, 1.4, i / 3) * 14} ${y - p * 120 * s}) scale(${s}) rotate(${sn(t, 1.8, i / 3) * 14})`} opacity={Math.sin(p * Math.PI)}>
          <path d="M0 0V-38L22 -44V-8" fill="none" {...O} strokeWidth={6} />
          <ellipse cx={-7} cy={2} rx={9} ry={7} fill="#7a5cc4" {...O} strokeWidth={3} />
          <ellipse cx={15} cy={-6} rx={9} ry={7} fill="#7a5cc4" {...O} strokeWidth={3} />
        </g>
      );
    })}
  </g>
);
export const Plane: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={5}>
    <path d="M90 0L-70 -56L-40 0Z" fill="#fff" />
    <path d="M90 0L-40 0L-52 44Z" fill="#cfe4f5" />
    <path d="M90 0L-70 -56L-52 -14Z" fill="#eaf4fc" />
  </g>
);
/** unopened letters in a tidy tower, its foot at x, y */
export const Tower: React.FC<{x: number; y: number; n: number; w: number}> = ({x, y, n, w}) => (
  <g transform={`translate(${x} ${y}) scale(${w / 200})`} {...O} strokeWidth={4}>
    {[...Array(n)].map((_, i) => (
      <g key={i} transform={`translate(${(rnd(i) - 0.5) * 8} ${-i * 17})`}>
        <path d="M-100 -4L-84 -26H92L104 -4Z" fill="#fff" />
        <path d="M-100 -4H104V8H-100Z" fill={i % 3 ? '#eaf2fa' : '#d5e8f7'} />
        <path d="M-84 -26L6 -8L92 -26" fill="none" strokeWidth={3} />
      </g>
    ))}
  </g>
);
export const House: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={6}>
    <path d="M-90 0V-110H90V0Z" fill="#fffaf0" />
    <path d="M-116 -104L0 -196L116 -104Z" fill="#6d9fd6" />
    <path d="M-22 0V-64H24V0Z" fill="#b79bea" />
    <path d="M-70 -80H-38V-46H-70ZM44 -80H74V-46H44Z" fill="#cfeaff" />
  </g>
);
export const Laptop: React.FC<{x: number; y: number; s: number; children?: any}> = ({x, y, s, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={6}>
    <rect x={-130} y={-190} width={260} height={176} rx={14} fill="#dfe8f2" />
    <rect x={-116} y={-176} width={232} height={148} rx={6} fill="url(#pScreen)" strokeWidth={4} />
    {children}
    <path d="M-160 -14H160L176 14H-176Z" fill="#cfdbe6" />
  </g>
);
/** a form to fill in */
export const Form: React.FC<{x: number; y: number; w: number; a?: number}> = ({x, y, w, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 140})`} {...O} strokeWidth={5}>
    <rect x={-70} y={-90} width={140} height={180} rx={8} fill="#fff" />
    <rect x={-54} y={-74} width={108} height={22} rx={5} fill="#8fc9f2" strokeWidth={0} />
    <path d="M-52 -30H52M-52 -8H52M-52 14H30" stroke="#a9b6c6" strokeWidth={6} />
    <path d="M-46 56q14 -26 22 0q8 14 20 -8q10 -12 26 6" fill="none" stroke="#2f78c8" strokeWidth={5} />
  </g>
);
export const Gown: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={5}>
    <path d="M0 -26Q-2 -54 18 -50Q30 -40 12 -28L0 -16L-70 12M0 -16L70 12" fill="none" stroke="#8ea2b6" strokeWidth={8} />
    <path d="M-24 0L-80 20L-120 170L-74 184L-66 130L-76 300H76L66 130L74 184L120 170L80 20L24 0L0 70Z" fill="#33384a" />
    <path d="M-24 0L0 70L24 0" fill="#fff" />
    <path d="M-10 26L-16 84H0L-2 40L0 84H16L10 26Z" fill="#fff" strokeWidth={4} />
  </g>
);
export const Leaf: React.FC<{x: number; y: number; s: number; a?: number; n: string}> = ({x, y, s, a = 0, n}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...O} strokeWidth={5}>
    <rect x={-60} y={-62} width={120} height={124} rx={10} fill="#fff" />
    <path d="M-60 -52Q-60 -62 -50 -62H50Q60 -62 60 -52V-26H-60Z" fill="#6db9e8" />
    <g strokeWidth={0}>
      <Txt x={0} y={42} s={56} c={INKY}>
        {n}
      </Txt>
    </g>
  </g>
);
export const Lamp: React.FC<{x: number; y: number; s: number; on: number}> = ({x, y, s, on}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <Glow x={0} y={-150} r={260} c="#fff0a0" o={on * 0.95} />}
    <g {...O} strokeWidth={5}>
      <path d="M-44 0Q-40 -18 -8 -20V-110H8V-20Q40 -18 44 0Z" fill={SILVER} />
      <path d="M-62 -110L-38 -178H38L62 -110Z" fill={on > 0.5 ? '#fff4b4' : '#dfe8ef'} />
    </g>
  </g>
);
/** six small pictures for the six rights */
export const Right6: React.FC<{t: number; i: number; a: number}> = ({t, i, a}) => {
  const p = (k = 0) => popIn(t, a + k);
  if (i === 0) {
    const f = pr(t, a + 0.1, a + 0.45, ei),
      b = Math.sin(pr(t, a + 0.45, a + 1, lin) * Math.PI) * 50;
    return (
      <g>
        <g transform={`translate(0 ${mix(-20, 10, p())})`} {...O} strokeWidth={6}>
          <path d="M-74 12Q-72 -64 0 -66Q72 -64 74 12Z" fill="#ffd95a" />
          <path d="M-96 12H96Q96 30 80 30H-80Q-96 30 -96 12Z" fill="#ffe895" />
          <path d="M-14 -65V12M14 -65V12" fill="none" strokeWidth={5} />
        </g>
        <Brick t={t} x={mix(0, 60, pr(t, a + 0.45, a + 1, lin))} y={mix(-340, -92, f) - b} w={90} a={b * 0.4} seed={0.7} />
      </g>
    );
  }
  if (i === 1)
    return (
      <g transform={`scale(${p()})`} {...O} strokeWidth={5}>
        <rect x={-78} y={-84} width={120} height={110} rx={10} fill="#fff" />
        <path d="M-60 -60H20M-60 -38H22M-60 -16H4" stroke="#8ea2b6" strokeWidth={8} />
        <g transform={`translate(${44 + sn(t, 2) * 16} -20)`}>
          <path d="M22 22L56 58" strokeWidth={20} />
          <path d="M24 24L54 56" stroke="#a98be0" strokeWidth={10} />
          <circle r={36} fill="#d8f3ff" fillOpacity={0.75} strokeWidth={8} />
        </g>
      </g>
    );
  if (i === 2)
    return (
      <g>
        <Brick t={t} x={92} y={mix(120, -14, p(0.45))} w={100} lx={-1} a={8} />
        {['#8fc9f2', '#ffe08a', '#c3a9f2'].map((c, k) => (
          <Phone key={c} t={t} x={-74 + k * 62} y={mix(110, -34 - (k === 1 ? 12 : 0), p(k * 0.1))} w={54} a={(k - 1) * 7} c={c} />
        ))}
      </g>
    );
  if (i === 3)
    return (
      <g transform={`scale(${p()})`} {...O} strokeWidth={6}>
        <path d="M-60 26Q-96 -10 -84 -48Q-66 -96 -18 -80Q22 -62 4 -22Q-8 0 -16 14Q-30 40 -60 26Z" fill="#dfa46f" />
        <path d="M-66 -30Q-54 -70 -22 -54Q-4 -40 -24 -20Q-40 -14 -38 6" fill="none" strokeWidth={5} />
        <g transform={`translate(8 -26) scale(${1 + 0.05 * sn(t, 0.5)})`}>
          <path d="M0 -10L70 -44Q92 -4 70 36L0 8Z" fill="#ffe08a" />
          <ellipse cx={72} cy={-4} rx={13} ry={41} fill="#fff3c4" />
        </g>
      </g>
    );
  if (i === 4) {
    const q = pr(t, a + 1.75, a + 2.2, back);
    return (
      <g transform={`scale(${p()}) rotate(${mix(-17, 0, q)})`} {...O} strokeWidth={6}>
        <rect x={-88} y={-86} width={176} height={118} rx={6} fill="#e8c892" />
        <rect x={-72} y={-70} width={144} height={86} fill="#cfeaff" strokeWidth={4} />
        <path d="M-72 16L-30 -34L4 4L30 -22L72 16Z" fill="#9ed8c0" strokeWidth={4} />
        <circle cx={38} cy={-46} r={12} fill="#ffe27a" strokeWidth={4} />
      </g>
    );
  }
  const n = Math.min(5, Math.floor(Math.max(0, t - a - 0.9) / 0.26) + 1);
  return (
    <g transform={`scale(${p()})`} {...O} strokeWidth={6}>
      <path d="M0 24Q-50 -4 -104 14V-74Q-50 -92 0 -64Q50 -92 104 -74V14Q50 -4 0 24Z" fill="#fff" />
      <path d="M0 -64V24" strokeWidth={5} />
      {[...Array(n)].map((_, k) => (
        <circle key={k} cx={[-74, -30, -52, 36, 74][k]} cy={[-48, -48, -14, -40, -28][k]} r={14} fill={['#ffd95a', '#8fc9f2', '#c3a9f2', '#ffe895', '#9ed8c0'][k]} strokeWidth={4} />
      ))}
    </g>
  );
};
export const RIGHTS = ['safety', 'information', 'choice', 'being heard', 'redressal', 'awareness'];
/** writing on the white sheet that the president holds, in the pixels of that picture; it is the copy, so the stain is grey */
export const Sheet: React.FC = () => (
  <g transform="matrix(1.28 .07 .72 1.98 12 270)">
    <path d="M14 14H58" stroke={INKY} strokeWidth={5} />
    <path d="M14 28H86M14 40H70M14 52H84M14 64H64M14 82H88" stroke="#7d8da0" strokeWidth={2.6} />
    <path d="M70 6L88 8L86 18L68 16Z" fill="#aeb4bd" />
  </g>
);

/** soft dust when something heavy lands */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; r?: number; seed?: number}> = ({t, a, x, y, r = 130, seed = 0}) => {
  const p = (t - a) / 0.8;
  return p <= 0 || p >= 1 ? null : (
    <g opacity={0.62 * (1 - p)} fill="#d5dfe9">
      {[...Array(12)].map((_, i) => {
        const d = i % 2 ? 1 : -1,
          q = eo(p) * (0.45 + 0.75 * rnd(i + seed));
        return <ellipse key={i} cx={x + d * r * q} cy={y - r * 0.3 * p * rnd(i * 3 + seed)} rx={r * 0.2 * (0.6 + rnd(i * 5))} ry={r * 0.13 * (0.6 + rnd(i * 5))} />;
      })}
    </g>
  );
};
