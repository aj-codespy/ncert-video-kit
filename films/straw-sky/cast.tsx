// The cast, props and sets of this film. The girl and the places are painted (pictures.json); the sky, the air and everything that acts is drawn here.
import React from 'react';
import {Eye, Face, Glow, GOLD, Layer, Lit, Pic, Place, Shimmer, Txt, back, blink, cl, eio, hOf, makePeople, mix, pr, rnd, sn, type Mood, type P, type Person, type View} from '@kit';

export const INKY = '#12303f'; // the dark outline of the painted girl, used on everything
export const SKIN = '#d28f5c',
  SKIN2 = '#b36b4a';
const indian = {skin: SKIN, brow: '#14242e', size: 1.62};
const PEOPLE = {
  shock: {face: [272, 232, 47], ...indian},
  squash: {face: [522, 322, 46], ...indian, tilt: 5},
  point: {face: [446, 212, 46], ...indian, tilt: 2},
  wind: {face: [668, 292, 42], ...indian, size: 1.4, tilt: 4},
  cheer: {face: [340, 352, 46], ...indian, tilt: -4},
} satisfies Record<string, Person>;
const {Kid} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'shock');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
const TALL = 1779; // the height of the picture that sets the scale

/** where the camera really is over a painting: the painting never shows its edge, so labels must follow the same limits */
const fr = (v: View) => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y)};
};
/** a point pinned to a painting -> the screen */
export const pj = (v: View, x: number, y: number): P => {
  const f = fr(v);
  return [960 + (x - f.cx) * f.z, 540 + (y - f.cy) * f.z];
};

/** colours that shade the round things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['uAir', '#ffffff', '#d3f0fc', '#79c0e4'],
        ['uIn', '#fff0e6', '#ffa58c', '#e0604c'],
        ['uCloud', '#ffffff', '#fdf3dd', '#c3cbe6'],
        ['uLemon', '#fff9c0', '#ffd93a', '#eda510'],
        ['uCoral', '#ffb09a', '#f26d58', '#a83a30'],
        ['uGold', '#fff1a8', '#ffc92e', '#d98a0c'],
      ] as const
    ).map(([id, a, b, c]) => (
      <radialGradient key={id} id={id} cx=".36" cy=".28" r=".85">
        <stop offset="0" stopColor={a} />
        <stop offset=".45" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </radialGradient>
    ))}
    {(
      [
        ['uSteel', '#f3f8fa', '#a9b9c2', '#6f828d'],
        ['uWood', '#eab678', '#cc8d4c', '#8f5628'],
        ['uShaft', '#ff9c7a', '#f05a43', '#b7352b'],
        ['uShaftB', '#9fe0ff', '#3c9ed8', '#1d6496'],
        ['uShaftG', '#ffe98a', '#ffc524', '#d98a0c'],
        ['uDrink', '#ffef8c', '#ffd23a', '#f0a81c'],
      ] as const
    ).map(([id, a, b, c]) => (
      <linearGradient key={id} id={id} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset=".5" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
  </defs>
);

/* ------------------------------------------------ the girl ------------------------------------------------ */
export type Pose = keyof typeof PEOPLE | 'sip';
type GirlP = {t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; shut?: number; flip?: boolean; since?: number; helmet?: boolean; gulp?: number};
export const Girl: React.FC<GirlP> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, shut = 0, flip, since = -9, helmet, gulp = 0}) => {
  const k = gh / TALL,
    q = cl((t - since) / 0.4),
    jump = Math.sin(q * Math.PI * 2) * (1 - q) * 0.035;
  const W = id === 'sip' ? 705 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${1 + jump} ${1 - jump}) translate(${-x} ${-y})`}>
      {id !== 'sip' ? (
        <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} a={a} shut={shut} flip={flip} />
      ) : (
        <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8) * 0.003)}) translate(${-W / 2} -1731)`}>
          <Pic id="sip" x={0} y={0} w={705} />
          <ellipse cx={582} cy={292} rx={26} ry={16} fill="#f0584a" opacity={0.3} />
          <Eye
            x={622}
            y={222}
            r={mood === 'shock' ? 25 : 20}
            ry={mood === 'shock' ? 37 : 30}
            lx={0.5 + lx * 0.5}
            ly={ly}
            p={mood === 'shock' ? 0.4 : 0.62}
            skin={SKIN}
            closed={mood === 'happy' || mood === 'laugh' ? 1 : Math.max(shut, blink(t, 0.5))}
            happy={mood === 'happy' || mood === 'laugh'}
            brow={[mood === 'shock' ? 0.75 : 0.35, mood === 'worry' ? -16 : -4, 2]}
            bc="#14242e"
            line="#14242e"
          />
          {gulp > 0 && <ellipse cx={528} cy={398 + ((t * 2.2) % 1) * 40} rx={9} ry={14} fill={SKIN2} opacity={gulp * Math.sin(((t * 2.2) % 1) * Math.PI) * 0.8} />}
        </g>
      )}
      {helmet && (
        <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(${id === 'sip' ? -352 : -274} ${id === 'sip' ? -1731 : -1779})`} strokeLinejoin="round">
          <g transform={id === 'sip' ? 'translate(462 216)' : 'translate(272 214)'}>
            <path d="M-170 226Q0 300 170 226L190 276Q0 356 -190 276Z" fill="url(#uSteel)" stroke={INKY} strokeWidth={9} />
            <circle r={278} fill="#bfe9ff" fillOpacity=".16" stroke={INKY} strokeWidth={20} />
            <circle r={278} fill="none" stroke="#eef8fc" strokeWidth={9} />
            <path d="M-222 -70A232 232 0 0 1 -60 -224" stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" opacity=".85" />
            <path d="M-238 -8A238 238 0 0 1 -236 -26" stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" opacity=".85" />
            <path d="M120 206A240 240 0 0 0 222 90" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity=".5" />
            <path d={`M-90 -268L-128 ${-372 + sn(t, 1.1) * 4}`} stroke={INKY} strokeWidth={14} strokeLinecap="round" />
            <circle cx={-130} cy={-382} r={26} fill="url(#uCoral)" stroke={INKY} strokeWidth={9} />
          </g>
        </g>
      )}
    </g>
  );
};
/** the lips of the sipping girl: the straw ends here */
export const lips = (x: number, y: number, gh: number, flip = false): P => [x + (flip ? -1 : 1) * (692 - 352.5) * (gh / TALL), y - (1731 - 288) * (gh / TALL)];

/* ------------------------------------------------ air: one small pusher ------------------------------------------------ */
export type Feel = 'push' | 'calm' | 'joy' | 'shock' | 'sleep' | 'tired' | 'sly';
/** only a head: r 24, centre 0,0 */
const PuffHead: React.FC<{t: number; feel: Feel; seed: number; lx: number; ly: number; inner?: boolean; band?: boolean; kit?: boolean}> = ({t, feel, seed, lx, ly, inner, band, kit = true}) => {
  const shut = feel === 'sleep' ? 1 : blink(t, rnd(seed) * 2),
    e = feel === 'shock' ? 1.3 : 1,
    k = kit && !band ? Math.floor(rnd(seed * 5.13 + 2) * 8) : 0,
    line = inner ? '#6d1f1c' : '#174060';
  return (
    <g>
      <circle r={23} fill={inner ? 'url(#uIn)' : 'url(#uAir)'} stroke={line} strokeWidth={2.4} />
      {!inner && <path d="M-4 -23Q-9 -34 1 -36Q10 -35 7 -28Q4 -25 1 -29" fill="none" stroke={line} strokeWidth={2.6} strokeLinecap="round" />}
      <ellipse cx={-9} cy={-13} rx={7} ry={3.6} fill="#fff" opacity=".9" transform="rotate(-24 -9 -13)" />
      {[-12, 12].map((d) => (
        <ellipse key={d} cx={d + lx * 2} cy={5} rx={4} ry={2.6} fill="#ff7f7a" opacity=".55" />
      ))}
      <g transform={`translate(${lx * 3} ${ly * 3})`}>
        {[-7.5, 7.5].map((d) =>
          shut > 0.6 || feel === 'joy' ? (
            <path key={d} d={`M${d - 4} ${feel === 'joy' ? 0 : -2}q4 ${feel === 'joy' ? -6 : 4} 8 0`} stroke={line} strokeWidth={2.6} fill="none" strokeLinecap="round" />
          ) : (
            <g key={d}>
              <ellipse cx={d} cy={-3} rx={5.2 * e} ry={6.4 * e} fill="#fff" stroke={line} strokeWidth={1.3} />
              <circle cx={d + lx * 2.2} cy={-3 + ly * 2.8} r={3.1} fill={line} />
              {(feel === 'push' || feel === 'sly') && <path d={`M${d - 6} ${-10 + (d < 0 ? -1.5 : 2)}L${d + 6} ${-10 + (d < 0 ? 2 : -1.5)}`} stroke={line} strokeWidth={2.8} strokeLinecap="round" />}
            </g>
          ),
        )}
        {feel === 'shock' ? (
          <ellipse cy={10} rx={3} ry={4.2} fill={line} />
        ) : feel === 'joy' ? (
          <path d="M-7 5Q0 17 7 5Z" fill="#8a2a30" stroke={line} strokeWidth={1.4} strokeLinejoin="round" />
        ) : feel === 'push' ? (
          <g>
            <rect x={-6} y={6} width={12} height={5.6} rx={2.4} fill="#fff" stroke={line} strokeWidth={1.8} />
            <path d="M-2 6V11.6M2 6V11.6" stroke={line} strokeWidth={1} />
          </g>
        ) : (
          <path d={feel === 'tired' ? 'M-6 11Q0 5 6 11' : feel === 'sly' ? 'M-6 8Q2 13 7 6' : 'M-5 7Q0 12 5 7'} stroke={line} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        )}
      </g>
      {band && <path d="M-22.5 -9Q0 -19 22.5 -9L21.5 -14Q0 -25 -21.5 -14Z" fill="#f05a43" stroke={line} strokeWidth={1.6} strokeLinejoin="round" />}
      {k === 1 && <path d="M2 -21L-10 -30V-14ZM2 -21L14 -30V-14Z" fill="#f2668b" stroke={line} strokeWidth={1.6} strokeLinejoin="round" />}
      {k === 2 && (
        <g fill="none" stroke="#b03a48" strokeWidth={2.2} transform={`translate(${lx * 3} ${ly * 3})`}>
          <circle cx={-8} cy={-3} r={8.4} />
          <circle cx={8} cy={-3} r={8.4} />
        </g>
      )}
      {k === 3 && <path d="M-19 -11Q-16 -33 0 -33Q16 -33 19 -11Q0 -18 -19 -11Z" fill="#ffc92e" stroke={line} strokeWidth={1.8} />}
      {k === 4 && <path d={`M${lx * 3} ${4 + ly * 3}q-5 -4 -12 1q7 4 12 1q5 3 12 -1q-7 -5 -12 -1Z`} fill="#174060" />}
    </g>
  );
};
/**
 * a pusher. x, y = where its hands press (or its middle, with mid). a = which way it pushes, in degrees: 0 right, 90 down, 180 left, 270 up.
 */
export const Puff: React.FC<{t: number; x: number; y: number; r?: number; a?: number; feel?: Feel; seed?: number; o?: number; push?: number; inner?: boolean; band?: boolean; mid?: boolean; run?: number; kit?: boolean}> = ({
  t, x, y, r = 40, a = 90, feel = 'push', seed = 0, o = 1, push = 1, inner, band, mid, run = 0, kit,
}) => {
  if (o <= 0 || r <= 0.5) return null;
  const g = (a * Math.PI) / 180,
    ux = Math.cos(g),
    uy = Math.sin(g),
    nx = -uy,
    ny = ux,
    eff = push * (0.5 + 0.5 * sn(t, 0.85, rnd(seed))),
    reach = 38 - 7 * eff,
    line = inner ? '#6d1f1c' : '#174060',
    bx = mid ? 0 : -ux * reach,
    by = mid ? 0 : -uy * reach;
  const pt = (f: number, s: number) => `${(bx + ux * f + nx * s).toFixed(1)} ${(by + uy * f + ny * s).toFixed(1)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 24})`} opacity={o}>
      {[-1, 1].map((d) => {
        const q = run ? Math.sin(t * 15 + rnd(seed) * 6 + (d > 0 ? Math.PI : 0)) * run : 0,
          kick = 3 * sn(t, 0.7, rnd(seed) + d * 0.25);
        return (
          <g key={d} fill="none" stroke={line} strokeWidth={4.6} strokeLinecap="round" strokeLinejoin="round">
            <path d={`M${pt(-18, d * 8)}L${pt(-28 + q * 5, d * (12 + kick))}L${pt(-39 + Math.abs(q) * 8, d * 9 + q * 13)}`} />
            <circle cx={bx + ux * (-40 + Math.abs(q) * 8) + nx * (d * 9 + q * 13)} cy={by + uy * (-40 + Math.abs(q) * 8) + ny * (d * 9 + q * 13)} r={5} fill={inner ? '#fff' : ['#ffc92e', '#f2668b', '#f05a43', '#fff'][Math.floor(rnd(seed * 9.7) * 4)]} strokeWidth={1.8} />
          </g>
        );
      })}
      <g transform={`translate(${bx} ${by})`}>
        <PuffHead t={t} feel={feel} seed={seed} lx={ux} ly={uy} inner={inner} band={band} kit={kit} />
      </g>
      {[-1, 1].map((d) => (
        <g key={d} stroke={line} strokeLinecap="round">
          <path d={`M${pt(10, d * 20)}Q${pt(20, d * 24)} ${pt(reach - 3, d * 10)}`} fill="none" strokeWidth={4.6} />
          <ellipse cx={bx + ux * (reach - 3) + nx * d * 10} cy={by + uy * (reach - 3) + ny * d * 10} rx={4} ry={6.4} transform={`rotate(${a} ${bx + ux * (reach - 3) + nx * d * 10} ${by + uy * (reach - 3) + ny * d * 10})`} fill="#fff" strokeWidth={1.8} />
        </g>
      ))}
    </g>
  );
};
/** a pusher standing or walking on y. go = how briskly it walks; bag = it has packed */
export const Stand: React.FC<{t: number; x: number; y: number; r?: number; feel?: Feel; seed?: number; go?: number; pace?: number; look?: number; up?: number; arms?: number; bag?: boolean; band?: boolean; inner?: boolean; kit?: boolean; shadow?: boolean}> = ({
  t, x, y, r = 40, feel = 'calm', seed = 0, go = 0, pace = 2.2, look = 0.5, up = 0, arms = 0, bag, band, inner, kit, shadow = true,
}) => {
  if (r <= 1) return null;
  const ph = (t * pace + rnd(seed * 3.3)) * Math.PI * 2,
    line = inner ? '#6d1f1c' : '#174060',
    bob = Math.abs(Math.sin(ph)) * 5 * go + Math.abs(sn(t, 1.9, rnd(seed))) * 1.6 * (1 - go) + up;
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 24})`}>
      {shadow && <ellipse cy={1} rx={22 - up * 0.2} ry={4.5} fill="#0a1c28" opacity={0.3} />}
      {[-1, 1].map((d) => {
        const q = ph + (d > 0 ? Math.PI : 0),
          fx = d * 8 + Math.sin(q) * 11 * go,
          fy = -Math.max(0, Math.cos(q)) * 8 * go - up * 0.9,
          lift = Math.max(arms, feel === 'joy' && !bag ? 1 : 0),
          hx = d * mix(29, 30, lift) - Math.sin(q) * 7 * go,
          hy = mix(bag && d > 0 ? -22 : -30, -72, bag && d > 0 ? 0 : lift) - bob + (lift ? sn(t, 0.5, rnd(seed) + d) * 4 : 0);
        return (
          <g key={d}>
            <path d={`M${d * 8} ${-22 - bob}Q${(d * 8 + fx) / 2 + 4 * go} ${-12 + fy / 2} ${fx} ${fy - 4}`} stroke={line} strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d={`M${fx - 5} ${fy - 1}Q${fx - 5} ${fy - 8} ${fx + 2} ${fy - 8}Q${fx + 11} ${fy - 6} ${fx + 11} ${fy - 1}Z`} fill={['#ffc92e', '#f2668b', '#f05a43', '#fff'][Math.floor(rnd(seed * 9.7) * 4)]} stroke={line} strokeWidth={1.8} strokeLinejoin="round" />
            <path d={`M${d * 20} ${-40 - bob}Q${d * 30} ${(-40 - bob + hy) / 2} ${hx} ${hy}`} stroke={line} strokeWidth={4.4} fill="none" strokeLinecap="round" />
            {bag && d > 0 && (
              <g transform={`translate(${hx} ${hy}) rotate(${sn(t, 0.6, rnd(seed)) * 8})`} stroke={line} strokeWidth={2} strokeLinejoin="round">
                <path d="M-6 3V-2H6V3" fill="none" strokeWidth={2.6} />
                <rect x={-14} y={3} width={28} height={19} rx={3} fill="url(#uCoral)" />
                <path d="M-7 3V22M7 3V22" stroke="#ffd9a8" strokeWidth={2.4} />
              </g>
            )}
            <circle cx={hx} cy={hy} r={5} fill="#fff" stroke={line} strokeWidth={1.8} />
          </g>
        );
      })}
      <g transform={`translate(0 ${-40 - bob})`}>
        <PuffHead t={t} feel={feel} seed={seed} lx={look} ly={0.1} band={band} inner={inner} kit={kit} />
      </g>
      {feel === 'sleep' &&
        [0, 1].map((i) => {
          const q = (t * 0.5 + rnd(seed) + i * 0.5) % 1;
          return (
            <Txt key={i} x={16 + q * 16} y={-66 - q * 30} s={11 + q * 9} c="#174060" o={Math.sin(q * Math.PI) * 0.9}>
              z
            </Txt>
          );
        })}
    </g>
  );
};

/* ------------------------------------------------ a push, drawn as an arrow ------------------------------------------------ */
/** the tip is at x, y and it points along a (degrees). Length means how big the force is. */
export const Shove: React.FC<{t: number; x: number; y: number; a?: number; l?: number; w?: number; c?: 'coral' | 'blue' | 'gold'; p?: number; o?: number; beat?: number}> = ({t, x, y, a = 90, l = 170, w = 30, c = 'coral', p = 1, o = 1, beat = 1}) => {
  if (p <= 0.02 || o <= 0) return null;
  const L = l * p,
    hd = Math.min(w * 1.15, L * 0.7),
    d = `M${-L} ${-w / 2}H${-hd}V${-w * 1.05}L0 0L${-hd} ${w * 1.05}V${w / 2}H${-L}Q${-L - w * 0.3} 0 ${-L} ${-w / 2}Z`;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) translate(${-beat * w * 0.16 * (0.5 + 0.5 * sn(t, 0.85))} 0)`}>
      <path d={d} fill={{coral: 'url(#uShaft)', blue: 'url(#uShaftB)', gold: 'url(#uShaftG)'}[c]} stroke="#0b1f33" strokeWidth={Math.max(4, w * 0.2)} strokeLinejoin="round" paintOrder="stroke" />
      <rect x={-L + w * 0.3} y={-w * 0.32} width={Math.max(0, L - hd - w * 0.4)} height={w * 0.2} rx={w * 0.1} fill="#fff" opacity=".6" />
    </g>
  );
};

/* ------------------------------------------------ the sky: a gentle giant ------------------------------------------------ */
const CL = '#5d73a3'; // the outline of clouds: softer than everything else
const LOBES: [number, number, number][] = [
  [-2.75, 0.82, 0.42], [2.7, 0.8, 0.44], [-2.05, 0.6, 0.64], [2.05, 0.55, 0.64], [-1.5, -0.2, 0.6], [1.55, -0.24, 0.6], [-0.75, -0.72, 0.68], [0.7, -0.76, 0.7], [0, -0.98, 0.58],
  [-1.15, 0.72, 0.82], [1.15, 0.72, 0.82], [0, 1.0, 0.95], [-1.0, 0.12, 0.85], [1.0, 0.1, 0.85], [0, 0, 1.08],
];
const Wisp: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.6}) => <path d={`M${x - w / 2} ${y}q${w * 0.18} ${-w * 0.2} ${w * 0.4} ${-w * 0.06}q${w * 0.2} ${-w * 0.2} ${w * 0.6} ${w * 0.03}`} stroke={CL} strokeWidth={5} fill="none" strokeLinecap="round" opacity={o} />;
export const Giant: React.FC<{t: number; x: number; y: number; r?: number; mood?: 'calm' | 'happy' | 'sly' | 'push' | 'wow'; lx?: number; ly?: number; o?: number; wink?: number; ghost?: number; a?: number; shut?: number}> = ({
  t, x, y, r = 170, mood = 'calm', lx = 0, ly = 0.3, o = 1, wink = 0, ghost = 0, a = 0, shut = 0,
}) => {
  if (o <= 0) return null;
  const puff = (i: number) => 1 + sn(t, 4.4, i * 0.17) * 0.02;
  const ink = '#2c3f66',
    e = mood === 'wow' ? 1.2 : 1;
  return (
    <g opacity={o} transform={`translate(${x} ${y + sn(t, 5.2) * r * 0.03}) rotate(${a + sn(t, 6.1) * 1.2}) scale(${r / 100})`}>
      {ghost > 0 && (
        <mask id="ghostm" maskUnits="userSpaceOnUse" x={-420} y={-300} width={840} height={560}>
          <rect x={-420} y={-300} width={840} height={560} fill="#fff" />
          {LOBES.map(([cx, cy, q], i) => (
            <circle key={i} cx={cx * 100} cy={cy * 100} r={q * 100 * puff(i)} fill="#000" />
          ))}
        </mask>
      )}
      <g stroke={ghost > 0.5 ? '#fff' : CL} strokeWidth={13} opacity={1 - ghost * 0.1} strokeDasharray={ghost > 0.5 ? '22 16' : undefined} strokeDashoffset={-t * 20} fill="none" mask={ghost > 0 ? 'url(#ghostm)' : undefined}>
        {LOBES.map(([cx, cy, q], i) => (
          <circle key={i} cx={cx * 100} cy={cy * 100} r={q * 100 * puff(i)} />
        ))}
      </g>
      <g opacity={1 - ghost}>
        {LOBES.map(([cx, cy, q], i) => (
          <circle key={i} cx={cx * 100} cy={cy * 100} r={q * 100 * puff(i) + 0.5} fill="url(#uCloud)" />
        ))}
        {/* a soft middle, so that the face sits on one smooth surface */}
        <ellipse cy={6} rx={104} ry={88} fill="#fff9ea" />
        <ellipse cy={22} rx={150} ry={64} fill="#fff9ea" opacity=".75" />
        <Wisp x={-190} y={44} w={90} />
        <Wisp x={196} y={36} w={84} />
        <Wisp x={-118} y={-66} w={70} o={0.45} />
        <Wisp x={112} y={-84} w={64} o={0.45} />
        <Wisp x={-110} y={118} w={96} o={0.45} />
        <Wisp x={130} y={112} w={90} o={0.45} />
      </g>
      <g transform={`translate(${lx * 9} ${ly * 7})`} opacity={1 - ghost * 0.35}>
        {[-1, 1].map((d) => (
          <g key={d}>
            <ellipse cx={d * 62} cy={26} rx={19} ry={11} fill="#ff9d8f" opacity={0.55 * (1 - ghost)} />
            <Eye x={d * 36} y={-6} r={16 * e} ry={21 * e} lx={lx} ly={ly} p={0.6} skin="#fff9ea" w="#ffffff" pc={ink} line={ink} closed={mood === 'happy' ? 1 : Math.max(shut, d > 0 ? wink : 0, blink(t, 2.3) * (1 - ghost))} happy={mood === 'happy' || (wink > 0.5 && d > 0)} />
            {/* cloud eyebrows */}
            <g transform={`translate(${d * 38} ${-42 - (mood === 'wow' ? 9 : 0) - (mood === 'push' ? -7 : 0)}) rotate(${d * (mood === 'push' ? 17 : mood === 'sly' ? 9 : -9)})`} fill="#fff" stroke={CL} strokeWidth={4}>
              <path d="M-23 7Q-26 -6 -12 -7Q-4 -15 6 -8Q20 -11 23 3Q23 9 14 8H-16Q-21 9 -23 7Z" />
            </g>
          </g>
        ))}
        {/* mouth, under a cloud moustache */}
        {mood === 'happy' ? (
          <path d="M-26 40Q0 78 26 40Z" fill="#8a2f45" stroke={ink} strokeWidth={4} strokeLinejoin="round" />
        ) : mood === 'wow' ? (
          <ellipse cy={54} rx={10} ry={12} fill={ink} />
        ) : (
          <path d={mood === 'push' ? 'M-15 54H15' : mood === 'sly' ? 'M-16 50Q6 64 20 46' : 'M-18 49Q0 63 18 49'} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
        <path d="M0 26Q-12 16 -26 24Q-46 20 -58 38Q-44 48 -28 42Q-12 48 0 38Q12 48 28 42Q44 48 58 38Q46 20 26 24Q12 16 0 26Z" fill="#fff" stroke={CL} strokeWidth={4.5} strokeLinejoin="round" />
      </g>
    </g>
  );
};
/** fingers: how far each of the four is stretched (0 curled, 1 straight). x, y = the wrist; a = where the fingers point (0 is up) */
const HAND = {
  open: [1, 1.12, 1.08, 0.9],
  press: [0.62, 0.7, 0.68, 0.58],
  shh: [1.25, 0.2, 0.18, 0.16],
  fist: [0.22, 0.24, 0.24, 0.2],
} as const;
export type Hand = {x: number; y: number; a: number; pose: keyof typeof HAND; h?: number; flip?: boolean};
/** one arm of the giant, from the shoulder to the hand */
export const Arm: React.FC<{t: number; from: P; bow?: P; hand: Hand; w?: number; o?: number; hideArm?: boolean}> = ({t, from, bow = [0, 0], hand, w = 80, o = 1, hideArm}) => {
  if (o <= 0) return null;
  const {x, y, a, pose, h = 80, flip} = hand,
    cx = (from[0] + x) / 2 + bow[0],
    cy = (from[1] + y) / 2 + bow[1],
    N = 11;
  const pts = [...Array(N)].map((_, i) => {
    const q = i / (N - 1);
    return [(1 - q) ** 2 * from[0] + 2 * q * (1 - q) * cx + q * q * x, (1 - q) ** 2 * from[1] + 2 * q * (1 - q) * cy + q * q * y, w * (0.62 - 0.14 * q + (i % 2 ? 0.05 : 0)) * (1 + sn(t, 3.7, i * 0.21) * 0.03)];
  });
  const F = HAND[pose].map((f, i) => {
    const g = (-90 + (i - 1.5) * 17) * (Math.PI / 180),
      bx = (i - 1.5) * h * 0.36,
      by = -h * 1.12;
    return `M${bx} ${by}L${bx + Math.cos(g) * h * f} ${by + Math.sin(g) * h * f}`;
  });
  const thumb = pose === 'shh' || pose === 'fist' ? `M${h * 0.5} ${-h * 0.7}L${h * 0.2} ${-h * 1.0}` : `M${h * 0.5} ${-h * 0.65}L${h * 1.12} ${-h * 1.02}`;
  const shape = (out: boolean) => (
    <g>
      {!hideArm && pts.map(([px, py, pr0], i) => <circle key={i} cx={px} cy={py} r={pr0} fill={out ? CL : '#fdf6e6'} stroke={out ? CL : 'none'} strokeWidth={out ? w * 0.13 : 0} />)}
      {!hideArm && !out && <path d={'M' + pts.map(([px, py, q]) => `${(px - q * 0.25).toFixed(1)} ${(py - q * 0.3).toFixed(1)}`).join('L')} stroke="#ffffff" strokeWidth={w * 0.42} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity=".85" />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -1 : 1} 1)`} strokeLinecap="round" fill="none">
        <circle cy={-h * 0.75} r={h * 0.78} fill={out ? CL : 'url(#uCloud)'} stroke={out ? CL : 'none'} strokeWidth={out ? h * 0.13 : 0} />
        <path d={thumb} stroke={out ? CL : '#fdf6e6'} strokeWidth={h * (out ? 0.55 : 0.42)} />
        {F.map((d, i) => (
          <g key={i}>
            <path d={d} stroke={CL} strokeWidth={h * 0.52} />
            {!out && <path d={d} stroke={i % 2 ? '#fffaf0' : '#fbf1de'} strokeWidth={h * 0.4} />}
          </g>
        ))}
        {!out && (
          <g>
            <ellipse cx={0} cy={-h * 0.82} rx={h * 0.6} ry={h * 0.5} fill="#fffaf0" opacity=".9" />
            <path d={`M${-h * 0.35} ${-h * 0.5}q${h * 0.2} ${h * 0.16} ${h * 0.5} ${h * 0.04}`} stroke={CL} strokeWidth={h * 0.05} opacity=".6" />
          </g>
        )}
      </g>
    </g>
  );
  return (
    <g opacity={o}>
      {shape(true)}
      {shape(false)}
    </g>
  );
};

/* ------------------------------------------------ the slice of lemon that lives on the glass ------------------------------------------------ */
export const Lemon: React.FC<{t: number; x: number; y: number; r?: number; mood?: Mood; lx?: number; ly?: number; a?: number; arms?: [number, number]; ref_?: boolean; shades?: boolean; legs?: boolean}> = ({t, x, y, r = 60, mood = 'calm', lx = 0, ly = 0, a = 0, arms, ref_, shades, legs}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 2.9) * 2}) scale(${r / 100})`} strokeLinejoin="round" strokeLinecap="round">
    {legs && [-1, 1].map((d) => <path key={d} d={`M${d * 34} 88Q${d * 40} 112 ${d * 36} 140h${d * 22}`} stroke={INKY} strokeWidth={13} fill="none" />)}
    {arms &&
      [-1, 1].map((d) => {
        const g = ((d < 0 ? arms[0] : arms[1]) * Math.PI) / 180,
          hx = d * 92 + d * Math.cos(g) * 88,
          hy = 10 - Math.sin(g) * 88;
        return (
          <g key={d}>
            <path d={`M${d * 88} 14Q${d * 118} ${20 - Math.sin(g) * 20} ${hx} ${hy}`} stroke={INKY} strokeWidth={13} fill="none" />
            <circle cx={hx} cy={hy} r={17} fill="#fff" stroke={INKY} strokeWidth={6} />
          </g>
        );
      })}
    <circle r={98} fill="url(#uLemon)" stroke={INKY} strokeWidth={8} />
    <circle r={82} fill="#fffbd9" />
    {[...Array(9)].map((_, i) => (
      <path key={i} d="M-3 -14L-21 -66Q0 -84 21 -66L3 -14Z" fill={i % 2 ? '#ffd23a' : '#ffdc55'} stroke="#ffe98a" strokeWidth={3} transform={`rotate(${i * 40})`} />
    ))}
    <circle r={56} fill="#ffe36a" opacity=".82" />
    <ellipse cx={-50} cy={-58} rx={22} ry={10} fill="#fff" opacity=".75" transform="rotate(-42 -50 -58)" />
    {shades ? (
      <g>
        <path d="M-58 -20H58L52 8Q32 26 12 6L4 -8H-4L-12 6Q-32 26 -52 8Z" fill="#14242e" stroke={INKY} strokeWidth={5} />
        <path d="M-44 -12l14 0M18 -12l14 0" stroke="#fff" strokeWidth={6} opacity=".8" />
        <path d="M-20 36Q6 56 28 32" stroke={INKY} strokeWidth={8} fill="none" />
      </g>
    ) : (
      <Face t={t} r={92} mood={mood} lx={lx} ly={ly} skin="#ffe36a" ink={INKY} seed={4} gap={0.3} />
    )}
    {ref_ && (
      <g>
        <path d="M-66 -66Q-10 -122 62 -72L108 -66Q112 -52 92 -52Q10 -78 -66 -48Z" fill="#f05a43" stroke={INKY} strokeWidth={7} />
        <g transform="translate(0 52)">
          <path d="M-14 -14H34V0H12A16 16 0 1 1 -14 -14Z" fill="url(#uSteel)" stroke={INKY} strokeWidth={5} />
          <path d="M-14 6Q-50 50 -70 20" stroke="#f05a43" strokeWidth={5} fill="none" />
        </g>
      </g>
    )}
  </g>
);

/* ------------------------------------------------ the drink on the cafe table ------------------------------------------------ */
/**
 * x, y = the middle of the bottom. level = how full the glass is (0..1). mouth = where the top of the straw ends.
 * rise = 0: the drink in the straw stands exactly as high as in the glass; 1: it has reached the mouth.
 */
export const Drink: React.FC<{t: number; x: number; y: number; w?: number; h?: number; level: number; rise?: number; mouth: P; lemon?: Mood | null; lemonLook?: number; lemonHop?: number; lift?: number}> = ({t, x, y, w = 170, h = 280, level, rise = 0, mouth, lemon = 'happy2', lemonLook = -0.4, lemonHop = 0, lift = 0}) => {
  const top = y - h,
    x0 = (yy: number) => (w / 2) * (0.74 + 0.26 * ((y - yy) / h)),
    ly = y - 14 - (h - 50) * level,
    sx = x - w * 0.06,
    by = y - 24,
    ey = Math.min(top - 46, y - h - 46),
    [mx, my] = mouth;
  const d = `M${sx} ${by}V${ey}Q${sx} ${my + 6} ${sx - 52 * Math.sign(sx - mx)} ${mix(my + 3, my, 0.5)}L${mx} ${my}`;
  // length of the path, near enough: the straight part, a quarter bend, and the rest
  const V = by - ey,
    B = 0.86 * (Math.abs(ey - my) + 52),
    tot = V + B + Math.max(0, Math.abs(sx - mx) - 52),
    fill = mix(by - ly, tot, cl(rise));
  const id = `dk${Math.round(x)}`;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={x + 26} cy={y + 2} rx={w * 0.72} ry={15} fill="#5a2f10" opacity=".32" />
      <ellipse cx={x + 60} cy={y + 6} rx={w * 0.5} ry={9} fill="#ffe07a" opacity=".45" />
      {/* back of the glass */}
      <path d={`M${x - x0(top)} ${top}L${x - x0(y)} ${y - 8}Q${x} ${y + 12} ${x + x0(y)} ${y - 8}L${x + x0(top)} ${top}`} fill="#e9fbff" fillOpacity=".3" />
      <ellipse cx={x} cy={top} rx={x0(top)} ry={13} fill="none" stroke={INKY} strokeWidth={4} />
      <clipPath id={id}>
        <path d={`M${x - x0(ly) + 5} ${ly}L${x - x0(y) + 5} ${y - 14}Q${x} ${y + 2} ${x + x0(y) - 5} ${y - 14}L${x + x0(ly) - 5} ${ly}Z`} />
      </clipPath>
      {level > 0.02 && (
        <g clipPath={`url(#${id})`}>
          <rect x={x - w} y={ly - 10} width={w * 2} height={h + 20} fill="url(#uDrink)" />
          <ellipse cx={x + w * 0.2} cy={y - 36} rx={w * 0.4} ry={h * 0.3} fill="#fff3a8" opacity=".5" />
          {[...Array(12)].map((_, i) => {
            const q = (t * (0.25 + 0.2 * rnd(i)) + rnd(i * 3)) % 1;
            return <circle key={i} cx={x + (rnd(i * 7) - 0.5) * w * 0.8 + sn(t, 1.3, rnd(i)) * 3} cy={mix(y - 16, ly, q)} r={3 + 3 * rnd(i * 5)} fill="#fff" opacity={0.65 * Math.sin(q * Math.PI)} />;
          })}
        </g>
      )}
      {level > 0.3 &&
        [-1, 1].map((d2, i) => (
          <g key={i} transform={`translate(${x + d2 * w * 0.24} ${ly + 16 + sn(t, 2.2, i * 0.4) * 3}) rotate(${d2 * 14 + sn(t, 3, i * 0.3) * 5})`}>
            <rect x={-24} y={-24} width={48} height={46} rx={9} fill="#f4feff" fillOpacity=".72" stroke="#8fc7d8" strokeWidth={3.5} />
            <path d="M-14 -12L4 -14" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
          </g>
        ))}
      {level > 0.02 && <ellipse cx={x} cy={ly} rx={x0(ly) - 5} ry={10} fill="#fff3a8" stroke="#e8a516" strokeWidth={3} />}
      {/* the straw: clear, with coral rings; the drink shows inside it */}
      <g fill="none" strokeLinecap="butt">
        <path d={d} stroke={INKY} strokeWidth={31} />
        <path d={d} stroke="#f7fdff" strokeWidth={23} />
        <path d={d} stroke="#ffc21a" strokeWidth={18} strokeDasharray={`${Math.max(0, fill)} 9999`} />
        <path d={d} stroke="#f2705c" strokeWidth={23} strokeDasharray="9 34" strokeDashoffset={-6} opacity=".78" />
        <path d={d} stroke="#fff" strokeWidth={5} transform="translate(-6 0)" opacity=".7" />
      </g>
      {/* the part of the straw that is under water looks yellower */}
      {level > 0.02 && <rect x={sx - 15} y={ly + 2} width={30} height={Math.max(0, by - ly)} fill="#ffc21a" opacity=".45" />}
      {/* front of the glass */}
      <path d={`M${x - x0(top)} ${top}L${x - x0(y)} ${y - 8}Q${x} ${y + 12} ${x + x0(y)} ${y - 8}L${x + x0(top)} ${top}`} fill="none" stroke={INKY} strokeWidth={7} />
      <path d={`M${x - x0(top)} ${top}Q${x} ${top + 26} ${x + x0(top)} ${top}`} fill="none" stroke={INKY} strokeWidth={5} />
      <path d={`M${x - x0(top) + 16} ${top + 36}L${x - x0(y) + 14} ${y - 50}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".8" />
      <path d={`M${x + x0(top) - 16} ${top + 60}L${x + x0(y) - 13} ${y - 100}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity=".55" />
      {lemon && <Lemon t={t} x={x + x0(top) + 8} y={top - 6 - lemonHop + lift} r={48} mood={lemon} lx={lemonLook} ly={-0.2} />}
    </g>
  );
};

/* ------------------------------------------------ the same glass, cut open and as big as a house ------------------------------------------------ */
export const BIG = {x: 960, w: 1240, bottom: 1030, rim: 250, rest: 660, sw: 250, sTop: -1500, sBot: 930};
/** the drink outside sinks a little while the drink inside climbs a lot: the same amount of drink */
export const levels = (rise: number): [number, number] => [Math.min(BIG.bottom - 130, BIG.rest + (rise * BIG.sw) / (BIG.w - BIG.sw)), BIG.rest - rise];
const wave = (t: number, x0: number, x1: number, y: number, amp: number, ph: number) =>
  [...Array(13)].map((_, i) => {
    const x = mix(x0, x1, i / 12);
    return `${x.toFixed(1)} ${(y + Math.sin(i * 1.1 + t * 2.4 + ph) * amp).toFixed(1)}`;
  });
export const BigGlass: React.FC<{t: number; rise: number; id: string; calm?: number; children?: any; air?: any}> = ({t, rise, id, calm = 1, children, air}) => {
  const {x, w, bottom, rim, sw, sTop, sBot} = BIG,
    [out, inn] = levels(rise),
    L0 = x - w / 2,
    R0 = x + w / 2,
    s0 = x - sw / 2,
    s1 = x + sw / 2,
    amp = 4 + 7 * (1 - calm);
  const lq = `M${wave(t, L0, s0, out, amp, 0).join('L')}L${s0} ${sBot}H${s0}L${wave(t, s0, s1, Math.min(inn, sBot), amp * 0.5, 2).join('L')}L${s1} ${sBot}L${wave(t, s1, R0, out, amp, 4).join('L')}L${R0} ${bottom - 40}Q${R0} ${bottom} ${R0 - 50} ${bottom}H${L0 + 50}Q${L0} ${bottom} ${L0} ${bottom - 40}Z`;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={x + 30} cy={bottom + 14} rx={w * 0.56} ry={24} fill="#3a1c08" opacity=".35" />
      <path d={`M${L0} ${rim}V${bottom - 40}Q${L0} ${bottom} ${L0 + 50} ${bottom}H${R0 - 50}Q${R0} ${bottom} ${R0} ${bottom - 40}V${rim}Z`} fill="#dff6ff" fillOpacity=".34" />
      <rect x={s0} y={sTop} width={sw} height={sBot - sTop} fill="#ffffff" fillOpacity=".3" />
      {air}
      <clipPath id={id}>
        <path d={lq} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={L0} y={Math.min(inn, out) - 20} width={w} height={Math.max(10, bottom + 20 - Math.min(inn, out))} fill="url(#uDrink)" />
        <Pic id="lemonade" x={L0 - 60} y={bottom - 760} w={1360} op={0.5} />
        <rect x={s0} y={inn - 20} width={sw} height={Math.max(0, bottom - 760 - inn + 40)} fill="#f3bd2c" />
        <rect x={L0} y={sTop} width={w} height={bottom - sTop} fill="#ffd62e" opacity=".3" />
        <rect x={s0} y={inn - 20} width={sw} height={Math.max(0, sBot - inn + 20)} fill="#ffdf4a" opacity=".5" />
        {[...Array(26)].map((_, i) => {
          const q = (t * (0.12 + 0.12 * rnd(i)) + rnd(i * 3)) % 1,
            bx = L0 + 30 + rnd(i * 7) * (w - 60);
          return <circle key={i} cx={bx + sn(t, 1.9, rnd(i)) * 8} cy={mix(bottom - 20, out, q)} r={5 + 9 * rnd(i * 5)} fill="#fff" fillOpacity=".25" stroke="#fff" strokeWidth={2.5} opacity={0.8 * Math.sin(q * Math.PI)} />;
        })}
      </g>
      <path d={lq} fill="none" stroke="#fff6b8" strokeWidth={8} opacity=".9" />
      {/* the straw */}
      {[s0, s1].map((q, i) => (
        <g key={q}>
          <rect x={q - 13} y={sTop} width={26} height={sBot - sTop} rx={12} fill="#f3fbff" stroke={INKY} strokeWidth={6} />
          {[...Array(24)].map((_, k) => (
            <path key={k} d={`M${q - 10} ${sTop + 60 + k * 100}v44l20 -14v-44z`} fill="#f2705c" />
          ))}
          <rect x={q - 7 + i * 2} y={sTop + 10} width={5} height={sBot - sTop - 20} rx={2.5} fill="#fff" opacity=".8" />
        </g>
      ))}
      {children}
      {/* the glass itself */}
      <path d={`M${L0 - 10} ${rim}V${bottom - 36}Q${L0 - 10} ${bottom + 14} ${L0 + 50} ${bottom + 14}H${R0 - 50}Q${R0 + 10} ${bottom + 14} ${R0 + 10} ${bottom - 36}V${rim}`} fill="none" stroke={INKY} strokeWidth={30} strokeLinecap="round" />
      <path d={`M${L0 - 10} ${rim}V${bottom - 36}Q${L0 - 10} ${bottom + 14} ${L0 + 50} ${bottom + 14}H${R0 - 50}Q${R0 + 10} ${bottom + 14} ${R0 + 10} ${bottom - 36}V${rim}`} fill="none" stroke="#dcf5fd" strokeWidth={18} strokeLinecap="round" />
      <path d={`M${L0 + 34} ${rim + 60}V${bottom - 160}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity=".5" />
      <path d={`M${R0 - 34} ${rim + 90}V${bottom - 300}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".4" />
    </g>
  );
};

/** a round dial with a face: v = 0..1 */
export const Dial: React.FC<{t: number; x: number; y: number; r?: number; v: number; title: string; mood?: Mood; p?: number}> = ({t, x, y, r = 110, v, title, mood = 'calm', p = 1}) => {
  if (p <= 0) return null;
  const g = -120 + 240 * cl(v) + sn(t, 0.33) * 1.6,
    arc = (a: number, b: number, c: string) => {
      const q = (k: number) => [Math.sin((k * Math.PI) / 180) * 80, -Math.cos((k * Math.PI) / 180) * 80].join(' ');
      return <path d={`M${q(a)}A80 80 0 0 1 ${q(b)}`} stroke={c} strokeWidth={17} fill="none" />;
    };
  return (
    <g transform={`translate(${x} ${y}) scale(${(r / 100) * p})`} strokeLinejoin="round">
      <circle r={106} cy={5} fill="#0b1f33" opacity=".4" />
      <circle r={102} fill="url(#uSteel)" stroke={INKY} strokeWidth={8} />
      <circle r={90} fill="#fff8e6" stroke={INKY} strokeWidth={4} />
      {arc(-120, -42, '#7cc6ea')}
      {arc(-38, 38, '#ffc92e')}
      {arc(42, 120, '#f05a43')}
      <g transform="translate(0 24)">
        <Face t={t} r={70} mood={mood} skin="#fff8e6" ink={INKY} seed={x} gap={0.36} />
      </g>
      <g transform={`rotate(${g})`}>
        <path d="M-7 10L0 -74L7 10Z" fill="#c4372c" stroke={INKY} strokeWidth={4} />
      </g>
      <circle r={12} fill={INKY} />
      <g transform="translate(0 128)">
        <rect x={-title.length * 11.5 - 18} y={-26} width={title.length * 23 + 36} height={52} rx={16} fill="#fff7e2" stroke="#0b1f33" strokeWidth={6} />
        <Txt x={0} y={13} s={36} c="#0b1f33">
          {title}
        </Txt>
      </g>
    </g>
  );
};

/* ------------------------------------------------ the sets ------------------------------------------------ */
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string}> = ({id, x, y, p, children, c = '#fff3b8'}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2200} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * 2200} fill="none" stroke={c} strokeWidth={34 * (1 - p) + 8} />}
    </g>
  );
const BULBS: P[] = [[665, 478], [735, 492], [813, 503], [893, 506], [973, 502], [1055, 487], [1135, 466], [1210, 440]];
/** the rooftop: `behind` is drawn in the sky, behind the wooden beams and the city; children stand at the table */
export const Cafe: React.FC<{t: number; v: View; behind?: any; lit?: number; children?: any; id?: string}> = ({t, v, behind, lit = 0, children, id = 'cf'}) => (
  <g>
    <Place id="cafe" v={v} d={1} />
    <Lit id="cafe" v={v} d={1} x={960} y={300} r={1900} on={lit} />
    <Place id="cafe" v={v} d={1} op={0}>
      <defs>
        <clipPath id={id + 'sky'}>
          <path d="M128 -100V282H505L560 330L592 372L632 402L668 432L664 446L626 452V620H1262V396L1205 384V354H1240V330H1262V288H1302V240H1350V176L1384 166L1372 122L1440 62L1560 42L1700 30V-100Z" />
        </clipPath>
        <linearGradient id={id + 'fade'} x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".82" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={id + 'mask'} maskUnits="userSpaceOnUse" x={-200} y={-200} width={2400} height={790}>
          <rect x={-200} y={-200} width={2400} height={790} fill={`url(#${id}fade)`} />
        </mask>
      </defs>
      <g clipPath={`url(#${id}sky)`}>
        {[0, 1, 2].map((i) => {
          const x = ((i * 760 + t * (9 + i * 3)) % 2300) - 200;
          return (
            <g key={i} transform={`translate(${x} ${70 + i * 130}) scale(${0.5 + i * 0.12})`} fill="#fff" opacity=".55">
              <ellipse rx={150} ry={22} />
              <ellipse cx={-40} cy={-22} rx={60} ry={30} />
              <ellipse cx={36} cy={-30} rx={74} ry={40} />
            </g>
          );
        })}
        {behind && <g mask={`url(#${id}mask)`}>{behind}</g>}
        {[0, 1, 2, 3].map((i) => {
          const bx = ((t * (60 + i * 7) + i * 330) % 1900) - 60,
            y = 150 + i * 46 + sn(t, 3, i * 0.2) * 12,
            f = Math.sin(t * 9 + i * 2) * 10;
          return <path key={i} d={`M${bx - 17} ${y - f}Q${bx - 6} ${y - 8} ${bx} ${y}Q${bx + 6} ${y - 8} ${bx + 17} ${y - f}`} stroke="#3a5568" strokeWidth={4} fill="none" strokeLinecap="round" opacity=".7" />;
        })}
      </g>
      {behind && (
        <g>
          <path d="M655 441Q780 492 893 488Q1080 488 1290 374" stroke="#3b2a20" strokeWidth={4.5} fill="none" />
          {BULBS.map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 5} y={y - 22} width={10} height={14} rx={3} fill="#3b2a20" />
              <circle cx={x} cy={y} r={11} fill="#fff3c0" stroke="#c98a2a" strokeWidth={2.5} />
            </g>
          ))}
        </g>
      )}
      {BULBS.map(([x, y], i) => (
        <Glow key={i} x={x} y={y} r={30 + 6 * sn(t, 1.6, i * 0.21)} c="#ffe39a" o={0.55} />
      ))}
      {children}
    </Place>
  </g>
);
/** people behind the table: what is below its back edge is hidden */
export const BehindTable: React.FC<{id?: string; children: any}> = ({id = 'bt', children}) => (
  <g>
    <clipPath id={id}>
      <rect x={-300} y={-400} width={2700} height={1358} />
    </clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

/* ------------------------------------------------ three grown men ------------------------------------------------ */
/** x, y = between the feet; h = how tall. Each stands so that the head of the man below fits between his legs */
export const Man: React.FC<{t: number; x: number; y: number; h: number; kind: 0 | 1 | 2; stance?: number; mood?: Mood; a?: number; lx?: number; wob?: number}> = ({t, x, y, h, kind, stance = 48, mood = 'calm', a = 0, lx = 0, wob = 1}) => {
  const c = [
      {shirt: '#f26d58', shirt2: '#b8433a', pants: '#2f4a63', pants2: '#1f3448', skin: '#b97a48', shoe: '#f4f4f0'},
      {shirt: '#fbf7ea', shirt2: '#d6d3c4', pants: '#8a6a48', pants2: '#6a4e33', skin: '#cf935f', shoe: '#4a2f20'},
      {shirt: '#3aa6a0', shirt2: '#25736f', pants: '#f0dfb8', pants2: '#cdb98c', skin: '#a96d40', shoe: '#7a4326'},
    ][kind],
    S = {stroke: INKY, strokeWidth: 5.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    w = sn(t, 0.9, kind * 0.3) * 6 * wob;
  const limb = (d: string, col: string, wd0: number) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INKY} strokeWidth={wd0 + 11} />
      <path d={d} stroke={col} strokeWidth={wd0} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${h / 300})`}>
      {[-1, 1].map((d) => (
        <g key={d}>
          {limb(`M${d * 24} -124Q${d * (stance + 12)} -70 ${d * stance} -16`, d < 0 ? c.pants : c.pants2, 31)}
          <path d={`M${d * stance - 17} -2V-15Q${d * stance - 12} -26 ${d * stance + 4} -24Q${d * stance + 28} -18 ${d * stance + 29} -2Z`} fill={c.shoe} {...S} />
        </g>
      ))}
      {/* arms behind */}
      {kind === 0 && limb(`M52 -196Q98 -190 82 -148L52 -132`, c.skin, 19)}
      {kind === 1 && limb(`M50 -200Q96 -196 ${128} ${-214 + w}`, c.shirt2, 20)}
      <path d="M-46 -132L-58 -196Q-56 -222 -26 -224H26Q56 -222 58 -196L46 -132Q0 -112 -46 -132Z" fill={c.shirt} {...S} />
      <path d="M58 -196L46 -132Q24 -120 8 -120Q34 -160 30 -223Q56 -222 58 -196Z" fill={c.shirt2} opacity=".65" />
      {kind === 0 && <path d="M-38 -176H-14M-26 -188V-164M-36 -186h20" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity="0" />}
      {kind === 0 && (
        <g>
          <path d="M-30 -224Q0 -188 30 -224" fill={c.skin} {...S} />
          <rect x={-46} y={-142} width={92} height={15} rx={5} fill="#ffc92e" {...S} strokeWidth={4} />
        </g>
      )}
      {kind === 1 && (
        <g>
          <path d="M-14 -224L0 -206L14 -224" fill={c.shirt2} {...S} strokeWidth={4} />
          <path d="M-6 -208H6L12 -152L0 -138L-12 -152Z" fill="#f05a43" {...S} strokeWidth={4} />
        </g>
      )}
      {kind === 2 && <path d="M0 -222V-126M0 -196h.1M0 -174h.1M0 -152h.1" stroke={INKY} strokeWidth={4} strokeLinecap="round" opacity=".6" />}
      {/* head */}
      <g transform={`translate(0 -258) rotate(${w * 0.5})`}>
        <circle cx={-35} cy={4} r={8} fill={c.skin} {...S} strokeWidth={4} />
        <circle cx={35} cy={4} r={8} fill={c.skin} {...S} strokeWidth={4} />
        <path d="M-34 -8Q-34 -38 0 -38Q34 -38 34 -8V10Q32 38 0 38Q-32 38 -34 10Z" fill={c.skin} {...S} />
        <Face t={t} r={58} mood={mood} lx={lx} skin={c.skin} ink="#14242e" seed={kind + 7} gap={0.24} />
        {kind === 0 && <path d="M-37 -8Q-42 -46 0 -46Q42 -46 37 -8L30 -22Q0 -30 -30 -22Z" fill="#14242e" {...S} strokeWidth={3} />}
        {kind === 0 && <path d="M0 11Q-10 6 -25 15Q-13 23 0 17Q13 23 25 15Q10 6 0 11Z" fill="#14242e" />}
        {kind === 1 && (
          <g>
            <path d="M-37 -4Q-44 -40 -6 -48Q36 -50 37 -4L28 -20Q10 -14 -10 -26Q-20 -16 -30 -16Z" fill="#2a1c16" {...S} strokeWidth={3} />
            <g fill="#fff" fillOpacity=".25" stroke="#14242e" strokeWidth={4}>
              <rect x={-27} y={-14} width={24} height={21} rx={7} />
              <rect x={3} y={-14} width={24} height={21} rx={7} />
              <path d="M-3 -5H3" />
            </g>
          </g>
        )}
        {kind === 2 && (
          <g>
            <path d="M-37 2Q-40 -20 -28 -26M37 2Q40 -20 28 -26" stroke="#e8e8ea" strokeWidth={11} fill="none" strokeLinecap="round" />
            <path d="M0 11Q-12 4 -28 17Q-13 26 0 18Q13 26 28 17Q12 4 0 11Z" fill="#f4f4f6" stroke={INKY} strokeWidth={2.5} />
            <path d="M-14 -31Q0 -36 12 -32" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity=".6" />
          </g>
        )}
      </g>
      {/* what they are busy with */}
      {kind === 0 && limb(`M-52 -196Q-98 -190 -82 -148L-52 -132`, c.skin, 19)}
      {kind === 1 && (
        <g>
          {limb(`M-50 -200Q-88 -186 -96 -152`, c.shirt, 20)}
          <g transform={`translate(-98 -142) rotate(${w * 1.6})`}>
            <path d="M-12 4V-6H12V4" fill="none" stroke={INKY} strokeWidth={6} />
            <rect x={-36} y={4} width={72} height={50} rx={7} fill="url(#uWood)" {...S} />
            <rect x={-7} y={20} width={14} height={13} rx={3} fill="#ffc92e" {...S} strokeWidth={3.5} />
          </g>
          <circle cx={130} cy={-214 + w} r={11} fill={c.skin} {...S} strokeWidth={4.5} />
        </g>
      )}
      {kind === 2 && (
        <g>
          {limb(`M-52 -198Q-92 -170 -66 -${176 + w}`, c.shirt, 20)}
          {limb(`M52 -198Q100 -176 ${76} ${-222 + w}`, c.shirt2, 20)}
          <g transform={`translate(-70 ${-196 - w * 0.5}) rotate(-6)`}>
            <path d="M-44 -34L0 -28L44 -34V26L0 32L-44 26Z" fill="#f7f3e4" {...S} strokeWidth={4} />
            <path d="M0 -28V32M-36 -20L-8 -16M-36 -8L-8 -4M-36 4L-8 8M8 -16L36 -20M8 -4L36 -8M8 8L36 4" stroke="#8d98a5" strokeWidth={4} />
          </g>
          <g transform={`translate(80 ${-236 + w})`}>
            <path d="M-13 -14H13L10 12H-10Z" fill="#fff" {...S} strokeWidth={4} />
            <path d="M13 -9q13 2 -1 14" fill="none" stroke={INKY} strokeWidth={4} />
            {[0, 1].map((i) => {
              const q = (t * 0.6 + i * 0.5) % 1;
              return <path key={i} d={`M${-5 + i * 9} ${-20 - q * 22}q6 -7 0 -14`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.9} />;
            })}
          </g>
        </g>
      )}
    </g>
  );
};
/** three men, one on top of the other. n = how many have landed (fractions: one is on its way down) */
export const MEN = 270,
  STEP = 196;
export const Stack: React.FC<{t: number; x: number; y: number; land: number[]; sway?: number; mood?: Mood}> = ({t, x, y, land, sway = 1, mood}) => {
  let px = x,
    py = y,
    ang = 0;
  return (
    <g>
      {land.map((a, i) => {
        const q = pr(t, a - 0.42, a, (k) => k * k),
          squash = t > a ? Math.sin(cl((t - a) / 0.35) * Math.PI) * 0.09 : 0;
        ang += sn(t, 2.1, i * 0.12) * 1.7 * sway;
        const el = (
          <g key={i} transform={`translate(${px} ${py - (1 - q) * 900}) scale(${1 + squash} ${1 - squash})`}>
            <Man t={t} x={0} y={0} h={MEN} kind={i as 0 | 1 | 2} stance={i ? 50 : 24} a={ang} mood={mood || (i === 0 ? (land[1] < t ? 'worry' : 'calm') : i === 1 ? 'worry' : 'calm')} lx={sn(t, 3, i * 0.3) * 0.6} wob={sway} />
          </g>
        );
        const g = (ang * Math.PI) / 180;
        px += Math.sin(g) * STEP;
        py -= Math.cos(g) * STEP;
        return t < a - 0.42 ? null : el;
      }).reverse()}
    </g>
  );
};

/* ------------------------------------------------ a pancake that looks familiar ------------------------------------------------ */
export const Pancake: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; plate?: boolean; a?: number; lx?: number; jig?: number; cakes?: number}> = ({t, x, y, s = 1, mood = 'worry', plate = true, a = 0, lx = 0, jig = 0, cakes = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + jig * 0.05)} ${s * (1 - jig * 0.08)})`} strokeLinejoin="round" stroke="#5a2f10" strokeWidth={6}>
    {plate && (
      <g>
        <ellipse cx={14} cy={34} rx={260} ry={34} fill="#3a1c08" opacity=".3" stroke="none" />
        <path d="M-250 0Q-230 40 -110 44H110Q230 40 250 0Z" fill="#e8f6fb" stroke={INKY} />
        <ellipse rx={250} ry={40} fill="#ffffff" stroke={INKY} />
      </g>
    )}
    {cakes > 0 && <g>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${[6, -8, 0][i]} ${-i * 38})`}>
        <path d="M-188 -14Q-196 26 0 30Q196 26 188 -14Z" fill="#c9803a" />
        <ellipse cy={-16} rx={188} ry={34} fill={i === 2 ? '#e9a651' : '#d9913f'} />
      </g>
    ))}
    {/* hair, hairband and a worried face, all much too flat */}
    <g transform="translate(0 -102)">
      <path d="M-120 4Q-150 -24 -90 -34Q0 -52 92 -34Q150 -24 120 4Q100 26 60 26H-60Q-100 26 -120 4Z" fill="#142a3b" stroke={INKY} strokeWidth={5} />
      <path d="M-92 -6Q-70 -26 0 -28Q70 -26 92 -6Q80 24 0 26Q-80 24 -92 -6Z" fill={SKIN} stroke={INKY} strokeWidth={4} />
      <path d="M-110 -20Q0 -54 110 -20L106 -10Q0 -40 -106 -10Z" fill="#fb6f5b" stroke={INKY} strokeWidth={4} />
      <g transform="scale(1.7 .72) translate(0 4)">
        <Face t={t} r={62} mood={mood} lx={lx} skin={SKIN} ink="#14242e" seed={9} gap={0.34} />
      </g>
    </g>
    <path d={`M-150 -86Q-130 ${-60 + sn(t, 1.7) * 3} -132 -30Q-128 -14 -118 -30Q-116 -60 -100 -76`} fill="#a85a18" strokeWidth={4} />
    <path d={`M146 -88Q136 -40 128 ${-18 + sn(t, 2.1) * 4}Q118 -10 114 -30Q114 -60 104 -76`} fill="#a85a18" strokeWidth={4} />
    </g>}
  </g>
);

/* ------------------------------------------------ thumb, pin and a board that is hard to impress ------------------------------------------------ */
/** a thumb pressing down. x, y = the tip */
export const Thumb: React.FC<{t: number; x: number; y: number; s?: number; a?: number; press?: number; flip?: boolean}> = ({t, x, y, s = 1, a = 0, press = 0, flip}) => {
  const S = {stroke: INKY, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    sq = press * 0.05 * (1 + 0.2 * Math.sin(t * 40));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -s : s) * (1 + sq)} ${s * (1 - sq)})`}>
      {/* forearm and sleeve */}
      <path d="M150 -372L560 -470L600 -330L170 -212Z" fill={SKIN} {...S} />
      <path d="M160 -240L594 -352L600 -330L170 -212Z" fill={SKIN2} opacity=".7" />
      <path d="M470 -486L980 -620V-280L520 -276Q470 -370 470 -486Z" fill="#ffd23a" {...S} />
      <path d="M512 -300L980 -350V-280L520 -276Z" fill="#e0a11c" opacity=".7" />
      {/* palm */}
      <path d="M-20 -352Q60 -420 176 -388Q220 -330 204 -232Q150 -178 40 -178Q-30 -190 -20 -352Z" fill={SKIN} {...S} />
      {/* thumb */}
      <path d="M-46 -40Q-48 -2 0 0Q48 -2 46 -40Q44 -110 78 -196L-14 -230Q-52 -130 -46 -40Z" fill={SKIN} {...S} />
      <path d="M22 -10Q46 -14 44 -44Q42 -110 74 -192L46 -200Q22 -110 22 -10Z" fill={SKIN2} opacity=".55" />
      <path d="M-30 -16Q-32 -62 -10 -70Q14 -62 14 -18Q-8 -6 -30 -16Z" fill="#f6cfae" stroke={INKY} strokeWidth={5} />
      <path d="M-34 -112Q-14 -104 4 -112M-32 -128Q-12 -120 6 -128" stroke={SKIN2} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* curled fingers */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={-46 + [0, -8, -4, 14][i]} y={-228 - i * 47 - 22} width={150 - i * 10} height={48} rx={24} fill={SKIN} {...S} strokeWidth={8} />
          <path d={`M${76 - i * 8} ${-222 - i * 47 + 12}h-90`} stroke={SKIN2} strokeWidth={7} strokeLinecap="round" opacity=".6" />
        </g>
      ))}
    </g>
  );
};
/** x, y = the tip of the pin. Its head is 214 above */
export const PINH = 214;
export const Pin: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <path d="M-8 -150H8L7 -26L0 0L-7 -26Z" fill="url(#uSteel)" strokeWidth={5} />
    <path d="M-28 -196H28L18 -158Q0 -146 -18 -158Z" fill="url(#uCoral)" />
    <rect x={-56} y={-PINH} width={112} height={24} rx={12} fill="url(#uCoral)" />
    <path d="M-40 -206H10" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity=".7" />
  </g>
);
/** a wooden board with opinions, cut through so that we can see inside. y = its top */
export const Board: React.FC<{t: number; x: number; y: number; w: number; h?: number; mood?: Mood; bend?: number; hole?: number; lx?: number; ly?: number; holeX?: number; faceX?: number}> = ({t, x, y, w, h = 200, mood = 'sly', bend = 0, hole = 0, lx = 0, ly = -0.6, holeX = 0, faceX = 0}) => {
  const id = `bd${Math.round(x)}`,
    hx = x + holeX;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={x + 20} cy={y + h + 10} rx={w * 0.52} ry={20} fill="#3a1c08" opacity=".35" />
      <clipPath id={id}>
        <path d={`M${x - w / 2} ${y + 8}Q${x} ${y + 8 + bend * 2} ${x + w / 2} ${y + 8}V${y + h}H${x - w / 2}Z`} />
      </clipPath>
      <path d={`M${x - w / 2} ${y}Q${x} ${y + bend * 2} ${x + w / 2} ${y}V${y + h}H${x - w / 2}Z`} fill="url(#uWood)" stroke={INKY} strokeWidth={10} />
      <g clipPath={`url(#${id})`} fill="none" stroke="#8f5628" strokeWidth={5} opacity=".5">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${x - w / 2} ${y + 34 + i * 38}q${w * 0.12} ${14 - i * 5} ${w * 0.25} 0t${w * 0.25} 0t${w * 0.25} 0t${w * 0.25} 0`} />
        ))}
        <ellipse cx={x - w * 0.36} cy={y + h * 0.55} rx={38} ry={20} />
        <ellipse cx={x - w * 0.36} cy={y + h * 0.55} rx={18} ry={9} />
      </g>
      <path d={`M${x - w / 2 + 12} ${y + 14}Q${x} ${y + 14 + bend * 2} ${x + w / 2 - 12} ${y + 14}`} stroke="#ffe0ae" strokeWidth={9} fill="none" opacity=".8" />
      {hole > 0 && <path d={`M${hx - 26} ${y - 9}Q${hx - 10} ${y - 2} ${hx - 7} ${y + 14}L${hx} ${y + hole + 8}L${hx + 7} ${y + 14}Q${hx + 10} ${y - 2} ${hx + 26} ${y - 9}L${hx + 30} ${y + 4}H${hx - 30}Z`} fill="#6b3a16" stroke={INKY} strokeWidth={4} />}
      <g transform={`translate(${x + faceX} ${y + h * 0.56})`}>
        <Face t={t} r={h * 0.62} mood={mood} lx={lx} ly={ly} skin="#cc8d4c" ink="#3a1c08" seed={11} gap={0.5} />
      </g>
    </g>
  );
};

/* ------------------------------------------------ the rubber sucker ------------------------------------------------ */
/** from the side. x = the wall, y = its middle; deep = how far the cup stands off the wall (1 = full of air, 0 = flat) */
export const Sucker: React.FC<{t: number; x: number; y: number; s?: number; deep: number; mood?: Mood; hat?: number; a?: number; lx?: number; ly?: number; hook?: boolean; whole?: boolean}> = ({t, x, y, s = 1, deep, mood = 'calm', hat = 0, a = 0, lx = 0, ly = 0, hook = true, whole}) => {
  const D = mix(40, 190, deep),
    H = mix(232, 200, deep),
    I = mix(5, 140, deep);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INKY} strokeWidth={8}>
      {hook && <path d={`M${-D - 96} 20h-26q-34 0 -34 34v26q0 26 26 26q22 0 22 -20`} fill="none" strokeWidth={26} strokeLinecap="round" />}
      {hook && <path d={`M${-D - 96} 20h-26q-34 0 -34 34v26q0 26 26 26q22 0 22 -20`} fill="none" stroke="#c3d0d7" strokeWidth={13} strokeLinecap="round" />}
      <rect x={-D - 104} y={-56} width={122} height={112} rx={32} fill="url(#uCoral)" />
      {whole && <path d={`M0 ${-H}Q${-D * 0.5} ${-H * 0.94} ${-D * 0.86} ${-H * 0.5}Q${-D * 1.08} 0 ${-D * 0.86} ${H * 0.5}Q${-D * 0.5} ${H * 0.94} 0 ${H}Q14 0 0 ${-H}Z`} fill="#d9503f" />}
      <path d={`M0 ${-H}Q${-D * 0.5} ${-H * 0.94} ${-D * 0.86} ${-H * 0.5}Q${-D * 1.08} 0 ${-D * 0.86} ${H * 0.5}Q${-D * 0.5} ${H * 0.94} 0 ${H}V${H - 24}Q${-I * 0.6} ${H * 0.72} ${-I * 0.86} ${H * 0.4}Q${-I * 1.06} 0 ${-I * 0.86} ${-H * 0.4}Q${-I * 0.6} ${-H * 0.72} 0 ${-H + 24}Z`} fill="url(#uCoral)" />
      <path d={`M${-D * 0.24} ${-H * 0.84}Q${-D * 0.74} ${-H * 0.62} ${-D * 0.86} ${-H * 0.2}`} stroke="#ffe0d6" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".85" />
      <g transform={`translate(${-D - 50} 0)`}>
        <g transform={`rotate(${-a})`}>
          <Face t={t} r={96} mood={mood} lx={lx} ly={ly} skin="#f26d58" ink="#3a1210" seed={6} gap={0.24} />
        </g>
      </g>
      {hat > 0 && (
        <g transform={`translate(${-D - 50} 0) rotate(${-a}) translate(0 -54) scale(${hat}) rotate(${-8 + sn(t, 1.6) * 4})`}>
          <ellipse rx={62} ry={12} fill="#1c2b4a" strokeWidth={6} />
          <path d="M-40 -2L-46 -82H46L40 -2Q0 10 -40 -2Z" fill="#1c2b4a" strokeWidth={6} />
          <path d="M-41 -22Q0 -12 41 -22L40 -4Q0 8 -40 -4Z" fill="#ffc92e" strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------ small things ------------------------------------------------ */
export const Calendar: React.FC<{t: number; x: number; y: number; s?: number; day: string; turn: number}> = ({t, x, y, s = 1, day, turn}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3) * 2}) scale(${s})`} strokeLinejoin="round" stroke={INKY} strokeWidth={8}>
    <rect x={-150} y={-120} width={300} height={270} rx={22} fill="#e6eef2" />
    <rect x={-150} y={-130} width={300} height={264} rx={22} fill="#fffaf0" />
    <path d="M-150 -62V-108Q-150 -130 -128 -130H128Q150 -130 150 -108V-62Z" fill="url(#uCoral)" />
    {[-80, 0, 80].map((q) => (
      <rect key={q} x={q - 9} y={-156} width={18} height={48} rx={9} fill="url(#uSteel)" strokeWidth={5} />
    ))}
    <Txt x={0} y={70} s={96} c={INKY}>
      {day}
    </Txt>
    {turn > 0 && turn < 1 && <path d={`M-146 -58H146L${146 + turn * 40} ${130 - turn * 330}Q0 ${150 - turn * 420} ${-146 + turn * 40} ${130 - turn * 330}Z`} fill="#fff" opacity={1 - turn * 0.5} />}
  </g>
);
/** a small folding table for the Moon */
export const Camp: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 420, h = 300}) => (
  <g stroke={INKY} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={x + 40} cy={y + 4} rx={w * 0.6} ry={16} fill="#05070f" opacity=".5" stroke="none" />
    <path d={`M${x - w * 0.36} ${y - h}L${x + w * 0.3} ${y}M${x + w * 0.36} ${y - h}L${x - w * 0.3} ${y}`} stroke={INKY} strokeWidth={26} />
    <path d={`M${x - w * 0.36} ${y - h}L${x + w * 0.3} ${y}M${x + w * 0.36} ${y - h}L${x - w * 0.3} ${y}`} stroke="#c3d0d7" strokeWidth={13} />
    <rect x={x - w / 2} y={y - h - 14} width={w} height={34} rx={12} fill="url(#uCoral)" />
    <rect x={x - w / 2 + 14} y={y - h - 8} width={w - 28} height={7} rx={3} fill="#fff" opacity=".5" stroke="none" />
  </g>
);
/** a sheet of the sky far above: used while the camera climbs */
export const Bank: React.FC<{t: number; y: number; o?: number; seed?: number}> = ({t, y, o = 1, seed = 0}) => (
  <g opacity={o}>
    {[...Array(15)].map((_, i) => (
      <circle key={i} cx={i * 150 - 80 + sn(t, 6, rnd(i + seed)) * 14} cy={y + (rnd(i * 3 + seed) - 0.5) * 90} r={120 + rnd(i * 7 + seed) * 70} fill="url(#uCloud)" />
    ))}
  </g>
);
export {Glow, GOLD, Layer, Shimmer, eio};

/** a frying pan on a hook: x, y = the top of its handle */
export const Pan: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: Mood}> = ({t, x, y, s = 1, a = 0, mood = 'worry'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round">
    <path d="M-15 0Q-15 -20 0 -20Q15 -20 15 0L18 150H-18Z" fill="url(#uWood)" />
    <circle cy={2} r={7} fill="#fff" strokeWidth={5} />
    <circle cy={246} r={112} fill="#2c4152" />
    <circle cy={246} r={94} fill="#3f5a6e" strokeWidth={4} />
    <g transform="translate(0 248)">
      <circle r={80} fill="#e0a04c" />
      <path d="M-62 8Q-70 -56 0 -62Q70 -56 62 8Q56 60 0 62Q-56 60 -62 8Z" fill="#142a3b" strokeWidth={4} />
      <path d="M-46 -6Q-44 -36 0 -36Q44 -36 46 -6Q46 50 0 52Q-46 50 -46 -6Z" fill={SKIN} strokeWidth={4} />
      <path d="M-58 -28Q0 -78 58 -28L52 -20Q0 -62 -52 -20Z" fill="#fb6f5b" strokeWidth={4} />
      <Face t={t} r={92} mood={mood} skin={SKIN} ink="#14242e" seed={9} gap={0.22} />
    </g>
  </g>
);
/** the kitchen wall, cut through: tiles, then bricks */
export const Slab: React.FC<{x: number}> = ({x}) => (
  <g stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <rect x={x + 44} y={-80} width={900} height={1300} fill="#e9d8c0" />
    <clipPath id="slabc">
      <rect x={x + 72} y={-90} width={900} height={1320} />
    </clipPath>
    <g clipPath="url(#slabc)">
    {[...Array(14)].map((_, i) =>
      [...Array(5)].map((__, j) => (
        <rect key={i + '_' + j} x={x + 74 + j * 190 - (i % 2) * 90} y={-70 + i * 92} width={178} height={80} rx={7} fill={['#d98461', '#cf7454', '#e09a78'][(i * 2 + j) % 3]} strokeWidth={4} opacity=".95" />
      )),
    )}
    </g>
    <rect x={x + 30} y={-80} width={42} height={1300} fill="#efe6d6" />
    {[...Array(9)].map((_, i) => (
      <g key={i}>
        <rect x={x} y={-64 + i * 134} width={36} height={126} rx={7} fill={['#fbeed2', '#9fd0c4', '#fbeed2', '#f3c86a'][i % 4]} />
        <rect x={x + 6} y={-52 + i * 134} width={7} height={100} rx={3} fill="#fff" stroke="none" opacity=".8" />
      </g>
    ))}
  </g>
);

/** how big is the difference? two piles of air, side by side: little on the left, much on the right */
export const Gauge: React.FC<{t: number; x: number; y: number; low: number; high: number; p?: number}> = ({t, x, y, low, high, p = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 3.3) * 0.8})`} strokeLinejoin="round">
      <rect x={-190} y={-250} width={380} height={420} rx={34} fill="#fff7e2" stroke="#0b1f33" strokeWidth={9} />
      {[
        [-92, low, 'low', '#3c9ed8'],
        [92, high, 'high', '#e0503c'],
      ].map(([cx, n, w, c]) => (
        <g key={w as string}>
          <rect x={(cx as number) - 72} y={78} width={144} height={14} rx={7} fill="#0b1f33" />
          {[...Array(Math.ceil(n as number))].map((_, i) => {
            const k = cl((n as number) - i);
            return (
              <g key={i} transform={`translate(${(cx as number) + (i % 2 ? 33 : -33)} ${48 - Math.floor(i / 2) * 60}) scale(${1.2 * k})`}>
                <circle r={23} fill="url(#uAir)" stroke="#174060" strokeWidth={2.6} />
                {[-7, 7].map((d) => (
                  <circle key={d} cx={d} cy={-2} r={3.6} fill="#174060" />
                ))}
                <path d="M-5 8Q0 12 5 8" stroke="#174060" strokeWidth={2.4} fill="none" strokeLinecap="round" />
              </g>
            );
          })}
          <Txt x={cx as number} y={142} s={50} c={c as string}>
            {w}
          </Txt>
        </g>
      ))}
    </g>
  );
export const Kite: React.FC<{t: number; x: number; y: number; hand: P; a?: number}> = ({t, x, y, hand, a = -30}) => (
  <g>
    <path d={`M${hand[0]} ${hand[1]}Q${(hand[0] + x) / 2 + 40} ${(hand[1] + y) / 2 + 70 + sn(t, 1.7) * 14} ${x} ${y}`} stroke="#fff" strokeWidth={4} fill="none" />
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 1.3) * 9})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
      <path d={`M0 96Q${30 + sn(t, 0.7) * 20} 140 0 180T${sn(t, 0.7, 0.2) * 26} 260`} fill="none" stroke="#f05a43" strokeWidth={7} strokeLinecap="round" />
      {[130, 180, 230].map((q, i) => (
        <path key={q} d={`M${sn(t, 0.7, i * 0.1) * 14} ${q}l-20 -11v22zl20 -11v22z`} fill="#ffc92e" strokeWidth={4} />
      ))}
      <path d="M0 -96L66 -12L0 96L-66 -12Z" fill="#f26d58" />
      <path d="M0 -96L66 -12H0Z" fill="#ffc92e" />
      <path d="M0 96L-66 -12H0Z" fill="#3aa6a0" />
      <Face t={t} r={70} mood="laugh" skin="#f26d58" ink={INKY} seed={2} gap={0.3} />
    </g>
  </g>
);
