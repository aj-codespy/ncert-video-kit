// The cast and props of this film. The cafe owner and the places are painted (pictures.json); the cupcake, its helpers and the credits are drawn here so that they can act.
import React, {useId} from 'react';
import {KFace, Pic, Spark, Txt, back, blink, cl, eo, fontFamily, kf, makePeople, mix, pr, rnd, sn, wd, type Mood, type P, type Person} from '@kit';

export const INK = '#2b2036', // the dark outline of the painted woman
  PINK = '#ff4f74',
  NAVY = '#1d2f55';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
const useKey = () => 'k' + useId().replace(/[^a-zA-Z0-9]/g, '');
/** the outline every drawn thing shares */
const line = (w = 5) => ({stroke: INK, strokeWidth: w, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const});

/** colours that shade the round things; put one <Paint/> in every scene */
const lg = (id: string, a: string, b: string, c: string, side = false) => (
  <linearGradient key={id} id={id} x1="0" x2={side ? '1' : '.25'} y1="0" y2={side ? '0' : '1'}>
    <stop offset="0" stopColor={a} />
    <stop offset=".5" stopColor={b} />
    <stop offset="1" stopColor={c} />
  </linearGradient>
);
const rg = (id: string, a: string, b: string, c: string) => (
  <radialGradient key={id} id={id} cx=".36" cy=".28" r=".85">
    <stop offset="0" stopColor={a} />
    <stop offset=".5" stopColor={b} />
    <stop offset="1" stopColor={c} />
  </radialGradient>
);
export const Paint: React.FC = () => (
  <defs>
    {lg('cPink', '#ffd0dc', '#ff9db6', '#f0708f')}
    {lg('cIce', '#ffc3d2', '#ff93ae', '#ee6a8c')}
    {lg('cCream', '#ffffff', '#fff4dc', '#f2dbb4')}
    {lg('cSponge', '#ffe0a0', '#f5bd62', '#d98f38')}
    {lg('cWrap', '#fff3f5', '#ffd9e1', '#f3a9bb', true)}
    {rg('cCherry', '#ff9a9a', '#ea2f4b', '#a3112f')}
    {rg('cGold', '#fff6b8', '#ffd23a', '#e9950f')}
    {rg('cSun', '#fffbd0', '#ffdc4e', '#ffae28')}
    {rg('cCloud', '#ffffff', '#f4faff', '#c3d8f2')}
    {rg('cEarth', '#c98f5c', '#a86a3a', '#7c4724')}
    {lg('cGrass', '#c0ec7c', '#7fce53', '#4aa03f')}
    {lg('cGlove', '#a5dcff', '#5db7f5', '#2f83d3')}
    {rg('cBulb', '#ffffff', '#fff2a6', '#ffd24a')}
    {lg('cSteel', '#ffffff', '#cfdbe6', '#93a7ba')}
    {lg('cMint', '#e3fff6', '#a5ecd8', '#5fc7b0')}
    {lg('cOven', '#fffdf6', '#fbeed3', '#e6cfa6')}
    {rg('cHot', '#fff6c0', '#ffc35a', '#f08a35')}
    {lg('cButter', '#fff3bd', '#ffdf7d', '#efb945')}
    {lg('cSack', '#fffaf0', '#f6e6c8', '#dfc398')}
    {lg('cSky', '#c9efff', '#86cdf6', '#4fa3e2')}
    {lg('cBrass', '#ffeeb0', '#e9b84c', '#b57a1c')}
    {lg('cWheat', '#ffeaa0', '#f7c74f', '#d9932a')}
    {lg('cPaper', '#ffffff', '#fffdf6', '#fff3e0')}
  </defs>
);

/* ---- the cafe owner: eight painted poses, faces drawn on top ---- */
const skin = '#c8875b',
  brow = '#241d2b',
  size = 0.9;
type Pose = 'dream' | 'walk' | 'present' | 'wait' | 'call' | 'carry' | 'nervous' | 'cheer';
const PEOPLE = {
  dream: {face: [190, 160, 27], skin, brow, size},
  walk: {face: [395, 150, 20], skin, brow},
  present: {face: [240, 165, 28], skin, brow, size},
  wait: {face: [187, 165, 29], skin, brow, size},
  call: {face: [205, 160, 27], skin, brow, size},
  carry: {face: [424, 160, 20], skin, brow},
  nervous: {face: [181, 162, 34], skin, brow, size, mouth: false},
  cheer: {face: [313, 252, 29], skin, brow, size, tilt: 6},
} satisfies Record<Pose, Person>;
const {Kid, at} = makePeople(PEOPLE as Record<Pose, Person>, 'present');
export {at};
const SIZE: Record<Pose, [number, number]> = {dream: [388, 1299], walk: [667, 1287], present: [664, 1301], wait: [385, 1302], call: [533, 1297], carry: [756, 1265], nervous: [367, 1282], cheer: [737, 1369]};
/** x,y = between the feet; gh = her height. A profile gets one eye, everything else the kit's face */
export const Owner: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; sq?: number}> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, sq = 0}) => {
  const body = <g transform={`translate(${x} ${y}) scale(${1 + sq} ${1 - sq}) translate(${-x} ${-y})`}>{
    id !== 'walk' && id !== 'carry' ? (
      <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} a={a} flip={flip} />
    ) : (
      (() => {
        const [W, H] = SIZE[id],
          k = gh / 1301,
          [ex, ey, my] = id === 'walk' ? [392, 156, 214] : [430, 172, 236],
          shut = mood === 'happy' || mood === 'laugh' ? 1 : blink(t, 0.4),
          big = mood === 'shock' ? 1.25 : 1;
        return (
          <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(${-W / 2} ${-H})`}>
            <Pic id={id} x={0} y={0} w={W} />
            <ellipse cx={ex - 26} cy={ey + 32} rx={13} ry={8} fill="#f0584a" opacity=".35" />
            {shut > 0.9 ? (
              <path d={`M${ex - 14} ${ey + 4}q13 -15 26 0`} fill="none" {...line(5)} />
            ) : (
              <g>
                <ellipse cx={ex} cy={ey} rx={11 * big} ry={18 * big * (1 - shut)} fill="#fff3d6" />
                <ellipse cx={ex + 3 + lx * 3} cy={ey + ly * 5} rx={7} ry={11 * (1 - shut)} fill="#17124a" />
                <circle cx={ex + 6 + lx * 3} cy={ey - 4 + ly * 5} r={2.6} fill="#fff" />
              </g>
            )}
            <path d={`M${ex - 16} ${ey - 30 - (big - 1) * 30}q14 -8 27 -1`} fill="none" stroke={brow} strokeWidth={6} strokeLinecap="round" />
            {mood === 'shock' ? <ellipse cx={ex + 8} cy={my} rx={6} ry={9} fill="#6b2230" /> : <path d={`M${ex - 8} ${my - 4}q12 ${mood === 'worry' ? -9 : 12} 24 ${mood === 'worry' ? 4 : -2}`} fill="none" stroke="#7c2f33" strokeWidth={5} strokeLinecap="round" />}
          </g>
        );
      })()
    )
  }</g>;
  return body;
};
/** the soft shadow under anything that stands */
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.22}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#4a3a78" opacity={o} />;

/* ---- one face for every thing that is not a person ---- */
export type Feel = 'calm' | 'happy' | 'joy' | 'shock' | 'worry' | 'sly' | 'strain' | 'sleepy' | 'flat' | 'cry' | 'proud';
export const Cute: React.FC<{t: number; r?: number; f?: Feel; lx?: number; ly?: number; seed?: number; mouth?: boolean; cheek?: string; ink?: string; gap?: number}> = ({t, r = 40, f = 'calm', lx = 0, ly = 0, seed = 0, mouth = true, cheek = '#ff7f96', ink = INK, gap = 0.46}) => {
  const shut = f === 'joy' || f === 'strain' || f === 'proud' ? 1 : f === 'sleepy' ? 0.62 : blink(t, rnd(seed) * 2.2),
    e = f === 'shock' ? 1.25 : 1,
    lid = f === 'sly' || f === 'flat' ? 0.36 : f === 'sleepy' ? 0.55 : 0,
    w = r * 0.085,
    ex = r * 0.21 * e,
    ey = r * 0.29 * e,
    st = {stroke: ink, strokeWidth: w, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
  return (
    <g>
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * r * (gap + 0.3)} cy={r * 0.24} rx={r * 0.17} ry={r * 0.1} fill={cheek} opacity=".6" />
      ))}
      {[-1, 1].map((d) => {
        const x = d * r * gap;
        if (f === 'strain') return <path key={d} d={`M${x - d * ex} ${-ey * 0.6}L${x + d * ex * 0.6} 0L${x - d * ex} ${ey * 0.6}`} {...st} strokeWidth={w * 1.3} />;
        if (shut > 0.8) return <path key={d} d={`M${x - ex} ${f === 'joy' || f === 'proud' ? ey * 0.3 : 0}Q${x} ${f === 'joy' || f === 'proud' ? -ey * 0.9 : ey * 0.6} ${x + ex} ${f === 'joy' || f === 'proud' ? ey * 0.3 : 0}`} {...st} strokeWidth={w * 1.3} />;
        const top = -ey + 2 * ey * Math.max(lid, shut);
        return (
          <g key={d}>
            <ellipse cx={x} rx={ex} ry={ey} fill="#fff" stroke={ink} strokeWidth={w * 0.8} />
            <ellipse cx={x + lx * ex * 0.42} cy={ly * ey * 0.4 + lid * ey * 0.5} rx={ex * 0.56} ry={ey * 0.6} fill={ink} />
            <circle cx={x + lx * ex * 0.42 + ex * 0.2} cy={ly * ey * 0.4 + lid * ey * 0.5 - ey * 0.22} r={ex * 0.2} fill="#fff" />
            {top > -ey * 0.9 && <path d={`M${x - ex * 1.12} ${top}H${x + ex * 1.12}`} {...st} strokeWidth={w * 1.5} />}
          </g>
        );
      })}
      {(f === 'worry' || f === 'cry') && [-1, 1].map((d) => <path key={d} d={`M${d * r * (gap - 0.2)} ${-ey * 1.55}L${d * r * (gap + 0.2)} ${-ey * 1.2}`} {...st} strokeWidth={w * 1.2} />)}
      {f === 'sly' && [-1, 1].map((d) => <path key={d} d={`M${d * r * (gap - 0.2)} ${-ey * 1.15}L${d * r * (gap + 0.22)} ${-ey * 1.6}`} {...st} strokeWidth={w * 1.2} />)}
      {!mouth ? null : f === 'shock' ? (
        <ellipse cy={r * 0.52} rx={r * 0.1} ry={r * 0.15} fill="#7c2340" stroke={ink} strokeWidth={w * 0.6} />
      ) : f === 'joy' || f === 'happy' ? (
        <path d={`M${-r * 0.24} ${r * 0.32}Q0 ${r * 0.42} ${r * 0.24} ${r * 0.32}Q${r * 0.2} ${r * 0.66} 0 ${r * 0.66}Q${-r * 0.2} ${r * 0.66} ${-r * 0.24} ${r * 0.32}Z`} fill="#8c2744" stroke={ink} strokeWidth={w * 0.8} strokeLinejoin="round" />
      ) : f === 'strain' ? (
        <path d={`M${-r * 0.24} ${r * 0.5}l${r * 0.12} ${-r * 0.1}l${r * 0.12} ${r * 0.1}l${r * 0.12} ${-r * 0.1}l${r * 0.12} ${r * 0.1}`} {...st} strokeWidth={w * 1.2} />
      ) : (
        <path d={f === 'flat' || f === 'sleepy' ? `M${-r * 0.15} ${r * 0.48}H${r * 0.15}` : f === 'worry' || f === 'cry' ? `M${-r * 0.17} ${r * 0.54}Q0 ${r * 0.36} ${r * 0.17} ${r * 0.54}` : `M${-r * 0.19} ${r * 0.4}Q0 ${r * 0.6} ${r * 0.19} ${r * 0.4}`} {...st} strokeWidth={w * 1.2} />
      )}
      {f === 'cry' && [-1, 1].map((d) => {
        const q = (t * 1.1 + (d > 0 ? 0.5 : 0)) % 1;
        return <path key={d} transform={`translate(${d * r * (gap + 0.12)} ${ey + q * r * 0.8}) scale(${r * 0.13 * Math.min(1, q * 6)})`} d="M0-1.4C.5-.5 .9 0 .9.5A.9.9 0 0 1-.9.5C-.9 0-.5-.5 0-1.4Z" fill="#6cc3ff" stroke="#2f83d3" strokeWidth=".25" opacity={q > 0.8 ? (1 - q) * 5 : 1} />;
      })}
    </g>
  );
};

/* ---- legs and arms for any body. The body is drawn with its bottom at 0,0 and grows upwards ---- */
type Hands = {l?: P; r?: P; inL?: any; inR?: any};
type BuddyProps = {t: number; x: number; y: number; s?: number; go?: number; pace?: number; seed?: number; up?: number; a?: number; sq?: number; f?: Feel; lx?: number; ly?: number; flip?: boolean} & Hands;
const Buddy: React.FC<BuddyProps & {bw: number; bh: number; leg?: number; sh?: number; c?: string; shoe?: string; children: any; arms?: boolean; behind?: any}> = ({t, x, y, s = 1, go = 0, pace = 2.2, seed = 0, up = 0, a = 0, sq = 0, flip, l, r, inL, inR, bw, bh, leg = 34, sh = 0.42, c = INK, shoe = '#ffffff', children, arms = true, behind}) => {
  if (s <= 0.01) return null;
  const ph = (t * pace + rnd(seed * 3.3 + 1)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 7 * go + (1 - go) * (1 + sn(t, 2.1, rnd(seed))) * 1.4,
    hipX = Math.min(bw * 0.24, 30);
  const foot = (d: number): P => {
    const q = ph + (d > 0 ? Math.PI : 0);
    return [d * hipX + Math.sin(q) * 18 * go, -Math.max(0, Math.cos(q)) * 12 * go];
  };
  const hand = (d: number): P => {
    const h = d < 0 ? l : r;
    return h ? [h[0], h[1] - bob] : [d * (bw * 0.5 + 20) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 10 * go, -leg - bh * sh * 0.45 - bob];
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <Shade x={0} y={2} w={bw * 0.55 * s * (1 - cl(up / 600) * 0.5)} />
      <g transform={`translate(0 ${-up}) rotate(${a}) scale(${flip ? -s : s} ${s})`}>
        {behind && <g transform={`translate(0 ${-leg - bob})`}>{behind}</g>}
        {[-1, 1].map((d) => {
          const [fx, fy] = foot(d);
          return (
            <g key={d}>
              <path d={`M${d * hipX} ${-leg - bob - 6}Q${(d * hipX + fx) / 2 + 5 * go} ${-leg * 0.5 + fy / 2} ${fx} ${fy - 6}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
              <path d={`M${fx - 9} ${fy}Q${fx - 10} ${fy - 14} ${fx + 2} ${fy - 14}Q${fx + 19} ${fy - 11} ${fx + 19} ${fy}Z`} fill={shoe} {...line(3.4)} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-leg - bob}) scale(${1 + sq} ${1 - sq})`}>{children}</g>
        {arms &&
          [-1, 1].map((d) => {
            const [hx, hy] = hand(d),
              sx = d * bw * 0.46,
              sy = -leg - bh * sh - bob,
              far = Math.hypot(hx - sx, hy - sy),
              bend = Math.max(8, 46 - far * 0.35);
            return (
              <g key={d}>
                <path d={`M${sx} ${sy}Q${(sx + hx) / 2 + d * bend * 0.6} ${(sy + hy) / 2 + bend * 0.6} ${hx} ${hy}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />
                <g transform={`translate(${hx} ${hy})`}>
                  {d < 0 ? inL : inR}
                  <circle r={11} fill="#fff" {...line(3.6)} />
                </g>
              </g>
            );
          })}
      </g>
    </g>
  );
};
type Bud = React.FC<BuddyProps>;

/* ---- wheat ---- */
export const Ear: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...line(2.6)} stroke="#8a5a1c">
    {[-1, 0, 1].map((d) => <path key={d} d={`M${d * 4} -56L${d * 13} -92`} fill="none" strokeWidth={2.2} />)}
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <ellipse cx={-9} cy={-8 - i * 14} rx={7} ry={11} fill="url(#cWheat)" transform={`rotate(-28 -9 ${-8 - i * 14})`} />
        <ellipse cx={9} cy={-8 - i * 14} rx={7} ry={11} fill="url(#cWheat)" transform={`rotate(28 9 ${-8 - i * 14})`} />
      </g>
    ))}
    <ellipse cy={-62} rx={7} ry={12} fill="url(#cWheat)" />
  </g>
);
/** a stalk that grows: h = height in px */
export const Stalk: React.FC<{t: number; x: number; y: number; h: number; s?: number; seed?: number}> = ({t, x, y, h, s = 1, seed = 0}) => {
  if (h < 4) return null;
  const w = sn(t, 2.7, rnd(seed)) * Math.min(26, h * 0.06),
    k = cl(h / 160);
  return (
    <g>
      <path d={`M${x} ${y}Q${x} ${y - h * 0.5} ${x + w} ${y - h}`} stroke="#7d8d2c" strokeWidth={13 * s} fill="none" strokeLinecap="round" />
      <path d={`M${x} ${y}Q${x} ${y - h * 0.5} ${x + w} ${y - h}`} stroke="#c9d25a" strokeWidth={7 * s} fill="none" strokeLinecap="round" />
      {[0.3, 0.55].map((q, i) => {
        const L = 90 * s * cl(h / 300);
        return <path key={q} d={`M${x} ${y - h * q}q${(i ? -1 : 1) * L * 0.5} ${-L * 0.7} ${(i ? -1 : 1) * L} ${-L * 0.35 + sn(t, 2.2, i * 0.4) * 5}q${(i ? 1 : -1) * L * 0.6} ${L * 0.1} ${(i ? 1 : -1) * L} ${L * 0.35}Z`} fill="#a9c94c" {...line(3)} stroke="#6b7a22" />;
      })}
      <Ear x={x + w} y={y - h + 6} s={s * 1.5 * k} a={w * 0.6} />
    </g>
  );
};

/* ---- LAND and its two friends from the sky ---- */
export const Sunny: React.FC<{t: number; x: number; y: number; r?: number; f?: Feel; lx?: number; ly?: number; hands?: Hands}> = ({t, x, y, r = 90, f = 'happy', lx, ly, hands}) =>
  r < 1 ? null : (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.9} fill="#fff3a0" opacity={0.3 + 0.06 * sn(t, 1.7)} />
      <g transform={`rotate(${t * 9})`}>
        {[...Array(12)].map((_, i) => (
          <path key={i} transform={`rotate(${i * 30}) scale(${1 + 0.05 * sn(t, 1.3, i * 0.3)})`} d={`M${-r * 0.17} ${-r * 1.1}L0 ${-r * (i % 2 ? 1.48 : 1.36)}L${r * 0.17} ${-r * 1.1}Z`} fill={i % 2 ? '#ffc93a' : '#ffab35'} stroke="#c9720f" strokeWidth={r * 0.04} strokeLinejoin="round" />
        ))}
      </g>
      {hands &&
        [-1, 1].map((d) => {
          const h = d < 0 ? hands.l : hands.r;
          if (!h) return null;
          return (
            <g key={d}>
              <path d={`M${d * r * 0.9} ${r * 0.3}Q${(d * r * 0.9 + h[0]) / 2} ${(r * 0.3 + h[1]) / 2 + r * 0.4} ${h[0]} ${h[1]}`} stroke="#a85a10" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
              <g transform={`translate(${h[0]} ${h[1]})`}>
                {d < 0 ? hands.inL : hands.inR}
                <circle r={r * 0.15} fill="#fff" stroke="#a85a10" strokeWidth={r * 0.045} />
              </g>
            </g>
          );
        })}
      <circle r={r} fill="url(#cSun)" stroke="#c9720f" strokeWidth={r * 0.055} />
      <ellipse cx={-r * 0.45} cy={-r * 0.52} rx={r * 0.24} ry={r * 0.13} fill="#fff" opacity=".7" transform={`rotate(-34 ${-r * 0.45} ${-r * 0.52})`} />
      <Cute t={t} r={r * 0.85} f={f} lx={lx} ly={ly} seed={4} ink="#7a3a10" cheek="#ff8a4a" />
    </g>
  );
/** the little rain cloud. rain 0..1 lets drops fall down to `fall` px below it */
export const Rainy: React.FC<{t: number; x: number; y: number; s?: number; f?: Feel; lx?: number; ly?: number; rain?: number; fall?: number; bow?: number; arms?: number; hat?: boolean}> = ({t, x, y, s = 1, f = 'calm', lx, ly, rain = 0, fall = 300, bow = 0, arms = 0, hat}) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {rain > 0 &&
        [...Array(16)].map((_, i) => {
          const q = (t * (1.3 + rnd(i) * 0.5) + rnd(i * 7)) % 1;
          return <path key={i} transform={`translate(${-100 + rnd(i * 3) * 200} ${50 + q * (fall / s)}) scale(9)`} d="M0-1.6C.4-.6 .8 0 .8.5A.8.8 0 0 1-.8.5C-.8 0-.4-.6 0-1.6Z" fill="#59b8f7" stroke="#2f83d3" strokeWidth=".22" opacity={rain * Math.min(1, (1 - q) * 6)} />;
        })}
      <g transform={`rotate(${bow * 32 + sn(t, 3.1) * 2})`}>
        {[-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${d * 108} 12Q${d * 150} ${mix(40, 0, arms)} ${d * mix(132, 150, arms)} ${mix(54, -54, arms) + sn(t, 0.7, d * 0.2) * 6 * arms}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
            <circle cx={d * mix(132, 150, arms)} cy={mix(54, -54, arms) + sn(t, 0.7, d * 0.2) * 6 * arms} r={12} fill="#fff" {...line(4)} />
          </g>
        ))}
        <path d="M-88 48Q-134 46 -132 6Q-128 -30 -88 -30Q-82 -78 -30 -80Q14 -102 48 -66Q94 -70 100 -28Q138 -22 134 14Q130 48 90 48Q44 62 0 52Q-46 62 -88 48Z" fill="url(#cCloud)" {...line(6)} />
        <path d="M-70 -34Q-60 -62 -28 -62M52 -50Q78 -50 84 -28" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M-112 26Q-60 48 0 36Q60 48 116 22" stroke="#a9c3e8" strokeWidth={8} fill="none" strokeLinecap="round" opacity=".7" />
        <g transform="translate(0 -14)">
          <Cute t={t} r={56} f={f} lx={lx} ly={ly} seed={2} />
        </g>
        {hat && (
          <g transform="translate(46 -78) rotate(16)" {...line(4)}>
            <ellipse rx={40} ry={8} fill={NAVY} />
            <path d="M-24 0V-42H24V0Z" fill={NAVY} />
            <rect x={-24} y={-14} width={48} height={10} fill={PINK} stroke="none" />
          </g>
        )}
      </g>
    </g>
  );
export const Land: React.FC<BuddyProps & {orbit?: number}> = ({orbit = 1, ...p}) => {
  const {t, f = 'happy', lx, ly, seed = 1} = p,
    ob = (k: number): [number, number, number] => {
      const g = t * 1.5 + k * Math.PI;
      return [Math.cos(g) * 86, -118 + Math.sin(g) * 22, Math.sin(g)];
    },
    sky = [0, 1].map((k) => {
      const [x, y, z] = ob(k);
      return {z, el: k ? <g key="c" transform={`translate(${x} ${y})`}><Rainy t={t} x={0} y={0} s={0.27} f="happy" rain={0.8} fall={16} /></g> : <Sunny key="s" t={t} x={x} y={y} r={20} />};
    });
  return (
    <Buddy bw={132} bh={96} shoe="#8a5a34" l={[-98, -74]} r={[98, -74]} {...p} seed={seed}>
      {orbit > 0 && sky.filter((q) => q.z < 0).map((q) => q.el)}
      <Ear x={-14} y={-92} s={0.62} a={-16 + sn(t, 2.3) * 5} />
      <Ear x={16} y={-92} s={0.74} a={12 + sn(t, 2.3, 0.2) * 5} />
      <path d="M-64 0Q-76 -58 -44 -82Q0 -106 44 -82Q76 -58 64 0Q0 12 -64 0Z" fill="url(#cEarth)" {...line(5)} />
      <path d="M-68 -44Q-72 -70 -42 -88Q0 -110 42 -88Q72 -70 68 -44Q58 -34 50 -50Q42 -58 34 -48Q24 -38 14 -54Q4 -66 -6 -54Q-16 -40 -28 -52Q-38 -62 -46 -48Q-58 -34 -68 -44Z" fill="url(#cGrass)" {...line(4.4)} />
      <path d="M-46 -78Q-24 -92 0 -92" stroke="#e5ffb4" strokeWidth={6} fill="none" strokeLinecap="round" opacity=".8" />
      {[[-46, -10, 6], [48, -14, 5], [36, -3, 4], [-28, -2, 3.6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#d9a877" stroke="#7c4724" strokeWidth={2} />)}
      <g transform="translate(0 -30)">
        <Cute t={t} r={44} f={f} lx={lx} ly={ly} seed={seed} />
      </g>
      {orbit > 0 && sky.filter((q) => q.z >= 0).map((q) => q.el)}
    </Buddy>
  );
};

/* ---- LABOUR: a hand that wears its thinking glasses ---- */
const GLOVE = (
  <g>
    {[[-40, 98], [-19.5, 114], [1, 112], [21.5, 96]].map(([x, h]) => <rect key={x} x={x} y={-h} width={20} height={h - 20} rx={10} />)}
    <rect x={30} y={-66} width={21} height={52} rx={10.5} transform="rotate(38 40 -30)" />
    <path d="M-40 -66H41.5V-20Q40 2 0 2Q-40 2 -40 -20Z" />
  </g>
);
export const Labour: Bud = (p) => {
  const {t, f = 'happy', lx, ly, seed = 2} = p;
  return (
    <Buddy bw={92} bh={114} sh={0.26} shoe="#ff9d3a" {...p} seed={seed}>
      <g {...line(10)} fill={INK}>{GLOVE}</g>
      <g fill="url(#cGlove)">{GLOVE}</g>
      <path d="M-32 -88V-70M-11 -102V-72" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity=".65" />
      <rect x={-38} y={-12} width={77} height={18} rx={7} fill="#fff" {...line(4)} />
      {[-24, -4, 16].map((x) => <rect key={x} x={x} y={-10} width={9} height={14} fill={PINK} />)}
      <g transform="translate(0 -44)">
        <Cute t={t} r={38} f={f} lx={lx} ly={ly} seed={seed} />
        {[-1, 1].map((d) => <circle key={d} cx={d * 17.5} r={14.5} fill="#fff" fillOpacity=".12" stroke={NAVY} strokeWidth={4} />)}
        <path d="M-3 -2q3 -3 6 0M-32 -2l-7 -3M32 -2l7 -3" stroke={NAVY} strokeWidth={4} fill="none" />
      </g>
    </Buddy>
  );
};

/* ---- CAPITAL: a coin under its own shop roof, with a whisk ---- */
export const Whisk: React.FC<{s?: number; a?: number}> = ({s = 1, a = 0}) => (
  <g transform={`rotate(${a}) scale(${s})`} {...line(3)}>
    <rect x={-5} y={-22} width={10} height={40} rx={5} fill={PINK} />
    <g fill="none" stroke="#62788e" strokeWidth={4.6}>
      <path d="M0 -22C-26 -44 -20 -76 0 -76C20 -76 26 -44 0 -22M0 -22C-10 -46 -8 -74 0 -76C8 -74 10 -46 0 -22" />
    </g>
  </g>
);
const Canopy: React.FC<{w: number; h: number; n?: number}> = ({w, h, n = 5}) => (
  <g {...line(4)}>
    {[...Array(n)].map((_, i) => {
      const x = -w / 2 + (i * w) / n,
        d = w / n,
        T = 0.78;
      return <path key={i} d={`M${x * T} ${-h}H${(x + d) * T}L${x + d} -4Q${x + d} 10 ${x + d / 2} 10Q${x} 10 ${x} -4Z`} fill={i % 2 ? '#fff' : PINK} />;
    })}
  </g>
);
export const Capital: Bud = (p) => {
  const {t, f = 'proud', lx, ly, seed = 3} = p;
  return (
    <Buddy bw={112} bh={112} shoe="#a85a10" {...p} seed={seed} inR={p.inR ?? <Whisk a={14 + sn(t, 1.1) * 8} s={0.95} />}>
      <circle cy={-55} r={56} fill="url(#cGold)" {...line(5)} />
      <circle cy={-55} r={45} fill="none" stroke="#d98a10" strokeWidth={4} opacity=".75" />
      <path d="M-40 -70A44 44 0 0 1 -18 -94" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity=".8" />
      <g transform="translate(0 -52)">
        <Cute t={t} r={44} f={f} lx={lx} ly={ly} seed={seed} />
      </g>
      <g transform="translate(0 -92)">
        <Canopy w={112} h={36} />
      </g>
    </Buddy>
  );
};

/* ---- ENTREPRENEURSHIP: a lamp with an idea, in the owner's pink ---- */
export const Boss: React.FC<BuddyProps & {on?: number}> = ({on = 1, ...p}) => {
  const {t, f = 'happy', lx, ly, seed = 5} = p;
  return (
    <Buddy bw={76} bh={130} sh={0.24} shoe={PINK} {...p} seed={seed} inR={p.inR ?? <path d="M0 6L10 -52" stroke={INK} strokeWidth={7} strokeLinecap="round" />} behind={on > 0.02 && (
        <g opacity={on}>
          <circle cy={-84} r={104} fill="#fff6b0" opacity={0.42 + 0.08 * sn(t, 0.9)} />
          {[...Array(9)].map((_, i) => <rect key={i} x={-4} y={-82 - 6 * sn(t, 0.9, i / 4)} width={8} height={22} rx={4} fill="#ffc22e" stroke="#c9820f" strokeWidth={2} transform={`translate(0 -84) rotate(${-120 + i * 30})`} />)}
        </g>
      )}>
      <path d="M-28 -34Q-32 -48 -44 -62A52 52 0 1 1 44 -62Q32 -48 28 -34Z" fill={on > 0.4 ? 'url(#cBulb)' : '#e8f1f6'} {...line(5)} />
      <ellipse cx={-28} cy={-106} rx={8} ry={17} fill="#fff" transform="rotate(34 -28 -106)" />
      <path d="M-34 -38H34L42 -2Q0 10 -42 -2Z" fill="url(#cIce)" {...line(4.6)} />
      <path d="M-22 -38Q0 -20 22 -38Z" fill="#fff" {...line(3.6)} />
      <path d="M-13 -13H13V-2Q0 2 -13 -2Z" fill="#ff7f9d" {...line(3)} />
      <g transform="translate(0 -84)">
        <Cute t={t} r={42} f={f} lx={lx} ly={ly} seed={seed} />
      </g>
    </Buddy>
  );
};

/* ---- technology: the quiet helper ---- */
export const Tech: React.FC<BuddyProps & {wave?: number}> = ({wave = 0.5, ...p}) => {
  const {t, f = 'calm', lx, ly, seed = 6} = p;
  return (
    <Buddy bw={68} bh={96} shoe="#7f6bd0" {...p} seed={seed}>
      <path d="M20 -96V-116" {...line(6)} />
      <circle cx={20} cy={-120} r={7} fill="#ffcf4a" {...line(3)} />
      {[0, 1].map((i) => {
        const q = (t * 0.8 + i * 0.5) % 1;
        return <path key={i} d={`M${20 + 14 + q * 14} ${-132 - q * 8}q9 12 0 ${24 + q * 16}`} stroke="#8a78dd" strokeWidth={5} fill="none" strokeLinecap="round" opacity={wave * Math.sin(q * Math.PI)} />;
      })}
      <rect x={-34} y={-98} width={68} height={100} rx={16} fill="url(#cMint)" {...line(5)} />
      <rect x={-26} y={-88} width={52} height={68} rx={9} fill="#fbfffe" stroke="#3f9d8b" strokeWidth={3} />
      <circle cy={-10} r={4.6} fill="#fff" stroke="#3f9d8b" strokeWidth={2.4} />
      <g transform="translate(0 -56)">
        <Cute t={t} r={31} f={f} lx={lx} ly={ly} seed={seed} gap={0.42} />
      </g>
    </Buddy>
  );
};

/* ---- things people made ---- */
/** the oven: its brass handle is its mouth. open 0..1 lets the door down; inside = what stands on the shelf */
export const Oven: React.FC<BuddyProps & {open?: number; inside?: any; heat?: number; old?: boolean}> = ({open = 0, inside, heat = 0.6, old, ...p}) => {
  const {t, f = 'calm', lx, ly, seed = 7} = p,
    m = f === 'worry' ? -16 : f === 'happy' || f === 'joy' || f === 'proud' ? 18 : f === 'strain' ? -8 : 2,
    body = old ? '#e7d9c4' : 'url(#cOven)';
  return (
    <Buddy bw={200} bh={210} sh={0.5} leg={26} shoe="#c98f2a" {...p} seed={seed}>
      <rect x={-100} y={-212} width={200} height={214} rx={18} fill={body} {...line(6)} />
      <rect x={-106} y={-226} width={212} height={24} rx={10} fill={old ? '#c9b79a' : 'url(#cBrass)'} {...line(5)} />
      <path d="M-86 -190V-20" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity=".8" />
      <rect x={-78} y={-114} width={156} height={98} rx={12} fill={INK} />
      <rect x={-70} y={-106} width={140} height={82} rx={8} fill="url(#cHot)" opacity={0.55 + 0.45 * heat} />
      {[0, 1].map((i) => <path key={i} d={`M-66 ${-78 + i * 30}H66`} stroke="#8a4a20" strokeWidth={3.4} opacity=".5" />)}
      {inside && <g transform="translate(0 -26)">{inside}</g>}
      {open < 0.98 && (
        <g transform={`translate(0 -20) scale(1 ${1 - open})`}>
          <rect x={-78} y={-94} width={156} height={98} rx={12} fill="#ffd694" fillOpacity={inside ? 0.35 : 0.5} {...line(5)} />
          <path d="M-54 -8L-10 -84M-26 -8L10 -72" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".55" />
        </g>
      )}
      {open > 0.02 && <path d={`M-78 -20H78L${78 + open * 10} ${-20 + open * 30}H${-78 - open * 10}Z`} fill="url(#cOven)" {...line(5)} />}
      <g transform="translate(0 -164)">
        <Cute t={t} r={58} f={f} lx={lx} ly={ly} seed={seed} mouth={false} gap={0.5} />
      </g>
      <path d={`M-58 ${-126 - m * 0.35}Q0 ${-126 + m} 58 ${-126 - m * 0.35}`} stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" />
      <path d={`M-58 ${-126 - m * 0.35}Q0 ${-126 + m} 58 ${-126 - m * 0.35}`} stroke="#e9b84c" strokeWidth={8} fill="none" strokeLinecap="round" />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 82} -164) rotate(${t * 40 * heat * d})`}>
          <circle r={11} fill="url(#cBrass)" {...line(3)} />
          <path d="M0 -8V-2" {...line(3)} />
        </g>
      ))}
    </Buddy>
  );
};
export const Mixer: Bud = (p) => {
  const {t, f = 'happy', lx, ly, seed = 8} = p,
    sp = t * 9;
  return (
    <Buddy bw={150} bh={170} sh={0.2} leg={24} shoe="#d79a28" {...p} seed={seed} arms={false}>
      <rect x={-74} y={-20} width={150} height={24} rx={10} fill="url(#cButter)" {...line(5)} />
      <path d="M-70 -16V-130H-26L-34 -16Z" fill="url(#cButter)" {...line(5)} />
      <g fill="none" stroke="#8398ab" strokeWidth={4}>
        {[0, 1, 2].map((i) => <ellipse key={i} cx={34} cy={-72} rx={Math.abs(Math.cos(sp + i * 1.05)) * 20 + 1} ry={24} />)}
      </g>
      <path d="M-14 -72H84Q82 -18 58 -18H12Q-12 -18 -14 -72Z" fill="url(#cSteel)" {...line(5)} />
      <path d="M-2 -62Q0 -34 14 -28" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M-78 -116Q-84 -176 -20 -176H58Q92 -176 92 -142Q92 -108 58 -108H-60Q-78 -108 -78 -116Z" fill="url(#cButter)" {...line(5)} />
      <path d="M-56 -160Q-40 -168 -10 -168" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity=".85" />
      <rect x={22} y={-108} width={24} height={14} rx={4} fill="url(#cSteel)" {...line(4)} />
      <g transform="translate(14 -146)">
        <Cute t={t} r={42} f={f} lx={lx} ly={ly} seed={seed} />
      </g>
    </Buddy>
  );
};
/** the shop as a pop-up book page: up 0 (flat) .. 1 (standing) */
export const Shop: React.FC<BuddyProps & {pop?: number}> = ({pop = 1, ...p}) => {
  const {t, f = 'happy', lx, ly, seed = 9} = p;
  return (
    <Buddy bw={230} bh={230} sh={0.42} leg={22} shoe="#fff" {...p} seed={seed} arms={pop > 0.9}>
      <g transform={`skewX(${(1 - pop) * -38}) scale(1 ${Math.max(0.03, pop)})`}>
        <rect x={-104} y={-226} width={208} height={228} rx={6} fill="url(#cPink)" {...line(6)} />
        <rect x={-114} y={-240} width={228} height={24} rx={6} fill="#fff" {...line(5)} />
        <g transform="translate(0 -236)">
          <circle r={27} fill="#fff" {...line(5)} />
          <path d="M-12 2H12L8 16H-8ZM-14 2Q-14 -14 0 -16Q14 -14 14 2Z" fill={PINK} {...line(3)} />
        </g>
        {[-1, 1].map((d) => <rect key={d} x={d * 62 - 30} y={-112} width={60} height={70} rx={6} fill="url(#cSky)" {...line(5)} />)}
        <path d="M-25 2V-66Q0 -92 25 -66V2Z" fill="#fff" {...line(5)} />
        <circle cx={15} cy={-34} r={4} fill="#e9b84c" {...line(2)} />
        <g transform="translate(0 -78)">
          <Cute t={t} r={62} f={f} lx={lx} ly={ly} seed={seed} mouth={false} gap={1.0} cheek="#ff4f74" />
        </g>
        <path d={f === 'worry' ? 'M-13 -36Q0 -48 13 -36' : 'M-13 -46Q0 -30 13 -46'} fill="none" {...line(5)} />
        <g transform="translate(0 -140)">
          <Canopy w={236} h={56} n={7} />
        </g>
      </g>
    </Buddy>
  );
};
export const Flour: Bud = (p) => {
  const {t, f = 'calm', lx, ly, seed = 10} = p;
  return (
    <Buddy bw={128} bh={160} sh={0.4} leg={22} shoe="#c9a26a" {...p} seed={seed}>
      <path d="M-40 -136Q-62 -168 -44 -172Q-22 -162 0 -166Q22 -162 44 -172Q62 -168 40 -136Z" fill="url(#cSack)" {...line(5)} />
      <path d="M-46 -138Q-78 -100 -68 -10Q-66 4 0 4Q66 4 68 -10Q78 -100 46 -138Q0 -128 -46 -138Z" fill="url(#cSack)" {...line(5)} />
      <path d="M-50 -120Q-62 -80 -56 -30" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity=".9" />
      <path d="M-46 -138Q0 -126 46 -138" stroke={PINK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <g transform="translate(0 -90)">
        <Cute t={t} r={50} f={f} lx={lx} ly={ly} seed={seed} />
      </g>
      <Txt x={0} y={-16} s={27} c="#a86a3a">FLOUR</Txt>
      {[0, 1, 2].map((i) => {
        const q = (t * 0.35 + i / 3) % 1;
        return <circle key={i} cx={-26 + i * 26 + sn(t, 2, i * 0.3) * 6} cy={-170 - q * 40} r={4 + q * 9} fill="#fff" opacity={(1 - q) * 0.8} />;
      })}
    </Buddy>
  );
};
export const Coin: React.FC<BuddyProps & {k?: string}> = (p) => {
  const {t, f = 'happy', lx, ly, seed = 11} = p;
  return (
    <Buddy bw={58} bh={58} sh={0.5} leg={20} shoe="#a85a10" {...p} seed={seed}>
      <circle cy={-28} r={30} fill="url(#cGold)" {...line(4.4)} />
      <circle cy={-28} r={23} fill="none" stroke="#d98a10" strokeWidth={2.6} opacity=".7" />
      <path d="M-20 -38A24 24 0 0 1 -8 -49" stroke="#fff" strokeWidth={4.4} fill="none" strokeLinecap="round" />
      <g transform="translate(0 -28)">
        <Cute t={t} r={25} f={f} lx={lx} ly={ly} seed={seed} />
      </g>
    </Buddy>
  );
};
/** coins in a row that hold hands so that nobody gets lost. x = the first one, marching to the right (gap > 0 puts the others behind it) */
export const CoinLine: React.FC<{t: number; x: number; y: number; n?: number; s?: number; go?: number; f?: Feel; gap?: number; hop?: (i: number) => number; lx?: number; show?: (i: number) => number}> = ({t, x, y, n = 5, s = 1.3, go = 1, f = 'happy', gap = 104, hop, lx = 0.7, show}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const u = hop ? hop(i) : 0,
        v = hop && i < n - 1 ? hop(i + 1) : 0,
        w = hop && i ? hop(i - 1) : 0,
        k = show ? show(i) : 1,
        h = gap / 2 / s;
      return <Coin key={i} t={t} x={x - i * gap * s * 0.8} y={y} s={s * k} go={go} f={f} lx={lx} seed={20 + i} up={u} l={i < n - 1 ? [-h * 0.8, -44 - (v - u) / 2 / s] : [-44, -30]} r={i ? [h * 0.8, -44 - (w - u) / 2 / s] : [44, -56]} />;
    })}
  </g>
);

/* ---- people at work: simple figures in good work clothes. dir: 1 looks right ---- */
export type Job = 'farmer' | 'driver' | 'baker' | 'electrician';
const JOBS: Record<Job, {skin: string; hair: string; top: string; low: string; shoe: string; brow: string}> = {
  farmer: {skin: '#b87646', hair: '#2a1d28', top: '#ffd45e', low: '#3f8f62', shoe: '#8a5a34', brow: '#2a1d28'},
  driver: {skin: '#d29a6c', hair: '#33232c', top: '#59b8f7', low: '#33456f', shoe: '#ffffff', brow: '#33232c'},
  baker: {skin: '#a96b3f', hair: '#231a24', top: '#ffffff', low: '#8fa6bd', shoe: '#ffffff', brow: '#231a24'},
  electrician: {skin: '#c98a5c', hair: '#2a1d28', top: '#ff9d3a', low: '#3b57a0', shoe: '#ffcf4a', brow: '#2a1d28'},
};
export const Tiny: React.FC<{t: number; on?: number; s?: number; f?: Feel}> = ({t, on = 1, s = 1, f}) => (
  <g transform={`scale(${s})`}>
    {on > 0 && <circle cy={-20} r={34 + 3 * sn(t, 0.8)} fill="#fff3a0" opacity={0.6 * on} />}
    <path d="M-7 -4Q-7 -11 -12 -15A15 15 0 1 1 12 -15Q7 -11 7 -4Z" fill={on > 0.3 ? 'url(#cBulb)' : '#e8f1f6'} {...line(3)} />
    <rect x={-6} y={-5} width={12} height={10} rx={3} fill="url(#cSteel)" {...line(2.6)} />
    {f && <g transform="translate(0 -23)"><Cute t={t} r={12} f={f} /></g>}
  </g>
);
export const Worker: React.FC<{t: number; job: Job; x: number; y: number; s?: number; go?: number; pace?: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; up?: number; a?: number; seed?: number; l?: P; r?: P; inL?: any; inR?: any; over?: any}> = ({t, job, x, y, s = 2, go = 0, pace = 1.9, mood = 'happy2', lx = 0.4, ly = 0, flip, up = 0, a = 0, seed = 0, l, r, inL, inR, over}) => {
  if (s <= 0.01) return null;
  const J = JOBS[job],
    ph = (t * pace + rnd(seed * 3.7)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 6 * go + (1 - go) * (1 + sn(t, 2.4, rnd(seed))) * 1.2;
  const leg = (d: number) => {
    const q = ph + (d > 0 ? Math.PI : 0),
      fx = d * 15 + Math.sin(q) * 26 * go,
      fy = -Math.max(0, Math.cos(q)) * 14 * go;
    return {fx, fy, kx: (d * 15 + fx) / 2 + 9 * go * Math.max(0, Math.cos(q)) + 1, ky: -44 + fy * 0.6};
  };
  const hand = (d: number): P => {
    const h = d < 0 ? l : r;
    return h ? [h[0], h[1] - bob] : [d * 46 + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 22 * go, -98 - bob];
  };
  const limb = (d: string, w: number, c: string) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={w + 7} />
      <path d={d} stroke={c} strokeWidth={w} />
    </g>
  );
  const arm = (d: number) => {
    const [hx, hy] = hand(d),
      sx = d * 33,
      sy = -156 - bob,
      far = Math.hypot(hx - sx, hy - sy),
      b = Math.max(0, 74 - far) * 0.55 + 6,
      mx = (sx + hx) / 2 + d * b,
      my = (sy + hy) / 2 + b * 0.5,
      cuff: P = [mix(mx, hx, 0.35), mix(my, hy, 0.35)];
    return (
      <g key={d}>
        {limb(`M${sx} ${sy}L${mx} ${my}L${hx} ${hy}`, 13, J.skin)}
        {limb(`M${sx} ${sy}L${mx} ${my}${job === 'baker' ? `L${cuff[0]} ${cuff[1]}` : ''}`, 19, J.top)}
        <g transform={`translate(${hx} ${hy})`}>
          {d < 0 ? inL : inR}
          <circle r={11} fill={J.skin} {...line(3.6)} />
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      <Shade x={0} y={3} w={52 * s} />
      <g transform={`translate(0 ${-up}) rotate(${a}) scale(${flip ? -s : s} ${s})`}>
        {job === 'farmer' && <path d={`M-20 ${-214 - bob}Q-52 ${-196 - bob} -46 ${-150 - bob + sn(t, 0.9) * 5 * go}`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />}
        {job === 'electrician' && <path d={`M-28 ${-218 - bob}Q-64 ${-216 - bob} ${-60 + sn(t, 0.9) * 6 * go} ${-172 - bob}`} stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />}
        {[-1, 1].map((d) => {
          const {fx, fy, kx, ky} = leg(d);
          return (
            <g key={d}>
              {limb(`M${d * 14} ${-88 - bob}L${kx} ${ky}L${fx} ${fy - 14}`, 21, J.low)}
              <path d={`M${fx - 13} ${fy}Q${fx - 15} ${fy - 19} ${fx + 1} ${fy - 19}Q${fx + 26} ${fy - 15} ${fx + 26} ${fy}Z`} fill={J.shoe} {...line(3.8)} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-bob})`}>
          <path d="M-36 -160Q-36 -176 -18 -178H18Q36 -176 36 -160L34 -84Q0 -74 -34 -84Z" fill={J.top} {...line(4.6)} />
          {job === 'farmer' && <path d="M-22 -140H22L35 -108V-84Q0 -74 -35 -84V-108ZM-22 -140L-26 -176M22 -140L26 -176" fill={J.low} {...line(4)} />}
          {job === 'driver' && <g><path d="M-14 -178L0 -160L14 -178Z" fill="#fff" {...line(3.4)} /><rect x={10} y={-146} width={16} height={14} rx={3} fill="#fff" {...line(2.6)} /></g>}
          {job === 'baker' && <g><path d="M0 -176V-80" {...line(3)} opacity=".5" />{[0, 1, 2].map((i) => <g key={i}><circle cx={-13} cy={-152 + i * 22} r={3.4} fill={NAVY} /><circle cx={13} cy={-152 + i * 22} r={3.4} fill={NAVY} /></g>)}<path d="M-18 -178Q0 -160 18 -178L12 -164H-12Z" fill={PINK} {...line(3.4)} /></g>}
          {job === 'electrician' && <g><path d="M-22 -176L-18 -82H18L22 -176Z" fill={J.low} {...line(3.4)} /><path d="M-35 -124H35M-35 -110H35" stroke="#fff6b0" strokeWidth={6} /><rect x={-36} y={-94} width={72} height={12} rx={5} fill="#8a5a34" {...line(3.4)} /></g>}
        </g>
        {over}
        {arm(-1)}
        {arm(1)}
        <g transform={`translate(0 ${-222 - bob}) rotate(${sn(t, 2.9, rnd(seed)) * 2})`}>
          <rect x={-11} y={34} width={22} height={18} fill={J.skin} {...line(4)} />
          {(job === 'farmer' || job === 'electrician') && <circle cx={-6} cy={-6} r={50} fill={J.hair} {...line(4)} />}
          <circle cx={-46} cy={6} r={10} fill={J.skin} {...line(4)} />
          <circle r={46} fill={J.skin} {...line(4.6)} />
          <path d="M-44 8Q-52 -44 -4 -47Q46 -46 45 -4Q30 -24 4 -24Q-30 -22 -44 8Z" fill={J.hair} />
          {job === 'driver' && <path d="M-44 6Q-40 48 4 47Q44 44 45 6Q38 26 10 22Q-28 24 -44 6Z" fill={J.hair} />}
          <g transform="translate(8 5) scale(.74)">
            <KFace t={t} cx={0} cy={-2} g={21} mood={mood} lx={lx} ly={ly} skin={J.skin} bc={J.brow} seed={seed + 0.3} mc={job === 'driver' ? '#ffd2c0' : '#7c2f33'} />
          </g>
          {job === 'baker' && <path d="M8 24Q-2 15 -13 25Q0 32 8 28Q16 32 29 25Q18 15 8 24Z" fill={J.hair} />}
          {job === 'farmer' && <g {...line(4.4)}><ellipse cy={-24} rx={78} ry={15} fill="url(#cWheat)" /><path d="M-40 -28Q-36 -72 0 -72Q36 -72 40 -28Q0 -18 -40 -28Z" fill="url(#cWheat)" /><path d="M-41 -34Q0 -22 41 -34V-26Q0 -14 -41 -26Z" fill={PINK} /></g>}
          {job === 'driver' && <g {...line(4.4)}><path d="M-46 -18Q-46 -62 0 -62Q46 -62 46 -20Q0 -34 -46 -18Z" fill={PINK} /><path d="M10 -32Q56 -36 74 -18Q40 -14 10 -22Z" fill="#d93458" /></g>}
          {job === 'baker' && <g {...line(4.4)}><path d="M-38 -30Q-70 -60 -40 -82Q-28 -108 0 -98Q28 -108 40 -82Q70 -60 38 -30Z" fill="url(#cPaper)" /><path d="M-41 -26Q0 -40 41 -26V-46Q0 -58 -41 -46Z" fill="#fff" /></g>}
          {job === 'electrician' && <g {...line(4.4)}><path d="M-48 -20Q-46 -64 0 -66Q46 -64 48 -20Z" fill="#ffd23a" /><path d="M-8 -66V-24H8V-66Z" fill="#ffe98a" strokeWidth={3} /><path d="M-54 -14Q0 -30 66 -14L62 -26Q0 -40 -52 -26Z" fill="#f2b51f" /></g>}
        </g>
      </g>
    </g>
  );
};

/* ---- the first customer: seven years old, a hat, two eyes ---- */
export const Small: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood; lx?: number; ly?: number; mous?: number; l?: P; r?: P; inR?: any; up?: number}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, mous = 0, l, r, inR, up = 0}) => (
  <g transform={`translate(${x} ${y - up}) scale(${s})`}>
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 18} -66V-10`} stroke={INK} strokeWidth={27} strokeLinecap="round" />
        <path d={`M${d * 18} -66V-10`} stroke="#4f7fd0" strokeWidth={20} strokeLinecap="round" />
        <path d={`M${d * 18 - 14} 2Q${d * 18 - 16} -16 ${d * 18} -16Q${d * 18 + 22} -14 ${d * 18 + 20} 2Z`} fill="#ffd23a" {...line(4)} />
      </g>
    ))}
    <path d="M-38 -52L-32 -132Q0 -144 32 -132L38 -52Q0 -42 -38 -52Z" fill="#fff" {...line(5)} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-35 + i * 1.6} ${-68 - i * 22}Q0 ${-60 - i * 22} ${35 - i * 1.6} ${-68 - i * 22}`} stroke="#59b8f7" strokeWidth={9} fill="none" />)}
    <circle cx={-52} cy={-186} r={13} fill="#d29a6c" {...line(4.6)} />
    <circle cx={52} cy={-186} r={13} fill="#d29a6c" {...line(4.6)} />
    <path d="M-58 -196Q-66 -160 -48 -150M58 -196Q66 -160 48 -150" stroke="#2a1d28" strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M-54 -198Q-56 -134 0 -132Q56 -134 54 -198Q50 -244 0 -244Q-50 -244 -54 -198Z" fill="#d29a6c" {...line(5)} />
    <path d="M-53 -200Q-30 -210 -20 -226Q0 -206 53 -204Q50 -250 0 -250Q-50 -250 -53 -200Z" fill="#2a1d28" />
    <g transform="translate(0 -184) scale(.98)">
      <KFace t={t} cx={0} cy={0} g={23} mood={mood} lx={lx} ly={ly} skin="#d29a6c" bc="#2a1d28" seed={0.9} />
      {mous > 0 && <g transform={`scale(${mous})`}>
        <path d="M0 22Q-10 10 -24 20Q-34 28 -44 18Q-42 34 -26 34Q-8 34 0 27Q8 34 26 34Q42 34 44 18Q34 28 24 20Q10 10 0 22Z" fill="#ffb3c6" stroke="#c94a6c" strokeWidth={3} strokeLinejoin="round" />
        <path d="M-28 26Q-14 18 -4 24M28 26Q14 18 4 24" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>}
    </g>
    <g {...line(5)}>
      <path d="M-50 -224Q-50 -286 0 -286Q50 -286 50 -224Z" fill="url(#cSky)" />
      <path d="M-52 -232Q0 -246 52 -232L74 -208Q0 -232 -74 -208Z" fill="url(#cSky)" />
      <g transform="translate(26 -252)" strokeWidth={3}>
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} rx={7} ry={11} cy={-10} fill="#fff" transform={`rotate(${i * 72})`} />)}
        <circle r={7} fill="#ffd23a" />
      </g>
    </g>
    {[-1, 1].map((d) => {
      const h = (d < 0 ? l : r) || [d * 52, -74];
      return (
        <g key={d}>
          <path d={`M${d * 30} -120Q${(d * 30 + h[0]) / 2 + d * 14} ${(-120 + h[1]) / 2 + 10} ${h[0]} ${h[1]}`} stroke={INK} strokeWidth={21} fill="none" strokeLinecap="round" />
          <path d={`M${d * 30} -120Q${(d * 30 + h[0]) / 2 + d * 14} ${(-120 + h[1]) / 2 + 10} ${h[0]} ${h[1]}`} stroke="#d29a6c" strokeWidth={14} fill="none" strokeLinecap="round" />
          <g transform={`translate(${h[0]} ${h[1]})`}>
            {d > 0 && inR}
            <circle r={12} fill="#d29a6c" {...line(4)} />
          </g>
        </g>
      );
    })}
  </g>
);

/* ---- THE CUPCAKE. x,y = the middle of its base; s = 1 is about 300 wide and 430 tall. bites 0..4 ---- */
const tier = (w: number, h: number, y: number) => `M${-w} ${y}C${-w - 34} ${y - h * 0.42} ${-w * 0.92} ${y - h} ${-w * 0.5} ${y - h * 0.98}C${-w * 0.1} ${y - h * 1.12} ${w * 0.45} ${y - h * 1.1} ${w * 0.68} ${y - h * 0.86}C${w * 1.02} ${y - h * 0.82} ${w + 34} ${y - h * 0.3} ${w} ${y}Q${w * 0.5} ${y + h * 0.3} 0 ${y + h * 0.16}Q${-w * 0.5} ${y + h * 0.3} ${-w} ${y}Z`;
const TIERS: [number, number, number][] = [
  [138, 92, -168],
  [104, 84, -236],
  [66, 74, -302],
];
const TIP = 'M-34 -356C-40 -392 -4 -404 4 -438C28 -418 44 -386 34 -356Q0 -340 -34 -356Z';
const SPONGE = 'M-128 -146Q-146 -178 -120 -186H120Q146 -178 128 -146Z';
export const ICING = [...TIERS.map((q) => tier(...q)), TIP].join('');
/** each bite is a cluster of tooth marks */
const BITES: [number, number, number][][] = [
  [[88, -384, 62], [44, -420, 58], [104, -322, 44], [0, -424, 52], [48, -366, 42]],
  [[-112, -300, 60], [-92, -362, 60], [-128, -240, 44], [-40, -400, 50], [-52, -330, 40]],
  [[132, -206, 62], [98, -262, 54], [150, -150, 44], [62, -300, 44], [64, -222, 40]],
  [[-120, -190, 70], [-50, -240, 70], [10, -196, 66], [20, -290, 60], [60, -170, 50], [-90, -140, 40], [-10, -330, 50], [110, -160, 40], [-20, -160, 34], [40, -150, 30], [-150, -170, 40]],
];
const PEARLS: [number, number, string][] = [[-92, -210, '#7fd4f5'], [-40, -186, '#ffe07a'], [28, -200, '#fff'], [96, -214, '#c3a8f2'], [-58, -270, '#fff'], [6, -262, '#7fd4f5'], [64, -280, '#ffe07a'], [-20, -330, '#c3a8f2'], [32, -344, '#fff'], [-118, -188, '#c3a8f2'], [118, -186, '#7fd4f5']];
export const Cupcake: React.FC<{t: number; x: number; y: number; s?: number; f?: Feel; lx?: number; ly?: number; bites?: number; marks?: number[]; glow?: number; a?: number; sq?: number; icing?: number; face?: boolean; shadow?: boolean}> = ({t, x, y, s = 1, f = 'calm', lx, ly, bites = 0, marks, glow = 0, a = 0, sq = 0, icing = 1, face = true, shadow = true}) => {
  const id = useKey();
  if (s <= 0.01) return null;
  const cut = BITES.slice(0, Math.floor(bites));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq)} ${s * (1 - sq)})`}>
      {glow > 0 && (
        <g opacity={glow}>
          <circle cy={-220} r={330} fill="#fff3b0" opacity=".45" />
          {[...Array(12)].map((_, i) => <path key={i} transform={`translate(0 -220) rotate(${i * 30 + t * 8})`} d="M-16 -270L0 -390L16 -270Z" fill="#ffe27a" opacity=".8" />)}
        </g>
      )}
      {shadow && <Shade x={0} y={0} w={120} />}
      <defs>
        <mask id={id + 'm'} maskUnits="userSpaceOnUse" x={-260} y={-560} width={520} height={600}>
          <rect x={-260} y={-560} width={520} height={600} fill="#fff" />
          {cut.map((b, i) => b.map(([cx, cy, r], k) => <circle key={i + '_' + k} cx={cx} cy={cy} r={r} fill="#000" />))}
          {bites >= 4 && <rect x={-260} y={-560} width={520} height={414} fill="#000" />}
        </mask>
        <clipPath id={id + 'c'}>
          <path d={ICING + SPONGE} />
        </clipPath>
        <clipPath id={id + 'w'}>
          <path d="M-132 -152L-92 -4Q0 12 92 -4L132 -152Z" />
        </clipPath>
        {TIERS.map((q, i) => (
          <clipPath key={i} id={id + 't' + i}>
            <path d={tier(...q)} />
          </clipPath>
        ))}
      </defs>
      <g mask={bites > 0 ? `url(#${id}m)` : undefined}>
        <path d={SPONGE} fill="url(#cSponge)" {...line(6)} stroke="#a8603a" />
        <g opacity={icing}>
          {TIERS.map(([w, h, yy], i) => (
            <g key={i}>
              <path d={tier(w, h, yy)} fill="url(#cIce)" />
              <g clipPath={`url(#${id}t${i})`}>
                {[-1.05, -0.45, 0.15, 0.75].map((q, k) => (
                  <path key={k} d={`M${w * q} ${yy + 30}C${w * (q + 0.1)} ${yy - h * 0.5} ${w * (q + 0.5)} ${yy - h * 0.6} ${w * (q + 0.62)} ${yy - h * 1.3}L${w * (q + 0.92)} ${yy - h * 1.3}C${w * (q + 0.8)} ${yy - h * 0.5} ${w * (q + 0.42)} ${yy - h * 0.4} ${w * (q + 0.3)} ${yy + 30}Z`} fill="url(#cCream)" opacity=".92" />
                ))}
                <path d={`M${-w} ${yy + 8}Q0 ${yy + h * 0.42} ${w} ${yy + 8}`} stroke="#d94a72" strokeWidth={22} fill="none" opacity=".28" />
              </g>
              <path d={`M${-w * 0.92} ${yy - h * 0.34}Q${-w * 0.9} ${yy - h * 0.78} ${-w * 0.5} ${yy - h * 0.82}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity=".9" />
              <path d={tier(w, h, yy)} fill="none" {...line(6)} stroke="#8c2f55" />
            </g>
          ))}
          <path d={TIP} fill="url(#cIce)" {...line(6)} stroke="#8c2f55" />
          {PEARLS.map(([px, py, c], i) => (
            <g key={i}>
              {i % 3 ? <circle cx={px} cy={py} r={7.5} fill={c} stroke="#8c2f55" strokeWidth={2.6} /> : <rect x={px - 11} y={py - 4.5} width={22} height={9} rx={4.5} fill={c} stroke="#8c2f55" strokeWidth={2.6} transform={`rotate(${i * 47} ${px} ${py})`} />}
              <circle cx={px - 2.4} cy={py - 2.6} r={2} fill="#fff" />
            </g>
          ))}
          <path d="M-18 -350C-26 -380 2 -396 8 -420L26 -396C34 -380 22 -362 14 -346Z" fill="url(#cCream)" opacity=".9" />
          {bites < 1 && (
            <g transform="translate(0 14)">
              <path d="M6 -444Q2 -486 34 -500" stroke="#6d8a2f" strokeWidth={6} fill="none" strokeLinecap="round" />
              <circle cx={2} cy={-428} r={33} fill="url(#cCherry)" {...line(5.4)} stroke="#6e0f28" />
              <ellipse cx={-10} cy={-441} rx={9} ry={6} fill="#fff" opacity=".9" transform="rotate(-30 -10 -441)" />
            </g>
          )}
        </g>
      </g>
      {cut.length > 0 && bites < 4 && (
        <g clipPath={`url(#${id}c)`}>
          {cut.map((b, i) =>
            b.map(([cx, cy, r], k) => {
              const others = cut.flat();
              return [...Array(18)].map((_, j) => {
                const g = (j / 18) * Math.PI * 2,
                  px = cx + Math.cos(g) * (r + 4),
                  py = cy + Math.sin(g) * (r + 4);
                return others.some(([ox, oy, or]) => Math.hypot(px - ox, py - oy) < or - 1) ? null : <circle key={i + '_' + k + '_' + j} cx={px} cy={py} r={12} fill={j % 2 ? '#ffe3a6' : '#f7cd80'} />;
              });
            }),
          )}
        </g>
      )}
      {bites >= 4 && [...Array(9)].map((_, i) => <circle key={i} cx={-96 + i * 24} cy={-150 - rnd(i) * 10} r={5 + rnd(i * 3) * 6} fill={i % 3 ? '#f5bd62' : '#ff93ae'} stroke="#8c4a2f" strokeWidth={2.4} />)}
      <path d="M-132 -152L-92 -4Q0 12 92 -4L132 -152Q0 -128 -132 -152Z" fill="url(#cWrap)" {...line(6)} />
      <g clipPath={`url(#${id}w)`}>
        {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 25.5} -156L${i * 17.6} 10`} stroke={PINK} strokeWidth={5} opacity=".5" />)}
        <ellipse cy={-72} rx={76} ry={50} fill="#fff1f4" opacity=".93" />
      </g>
      <path d="M-134 -152l13 12l13 -10l13 14l14 -11l13 13l14 -11l13 12l14 -11l13 12l14 -11l13 12l14 -12l13 12l14 -13l13 11l14 -13l13 11l13 -13l13 3" fill="none" {...line(5)} stroke="#8c2f55" />
      {face && (
        <g transform="translate(0 -84)">
          <Cute t={t} r={66} f={f} lx={lx} ly={ly} seed={1} />
        </g>
      )}
      {marks &&
        marks.map((m, i) => {
          const [cx, cy] = [[86, -384], [-94, -330], [112, -206], [-92, -196]][i];
          return m <= 0 ? null : (
            <g key={i} transform={`translate(${cx} ${cy}) scale(${m})`}>
              <circle r={54} fill="#fff" fillOpacity=".82" stroke={PINK} strokeWidth={8} strokeDasharray="17 11" transform={`rotate(${t * 40})`} />
              <Txt x={0} y={22} s={62} c={NAVY}>{i + 1}</Txt>
            </g>
          );
        })}
    </g>
  );
};
/** the cake stand; the plate top is at y */
export const Stand: React.FC<{x: number; y: number; s?: number; crumbs?: boolean}> = ({x, y, s = 1, crumbs}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line(5)}>
    <ellipse cy={104} rx={92} ry={12} fill="#4a3a78" opacity=".18" stroke="none" />
    <path d="M-22 18Q-12 64 -62 96Q0 112 62 96Q12 64 22 18Z" fill="url(#cSteel)" />
    <path d="M-172 -2Q-160 30 0 32Q160 30 172 -2Z" fill="url(#cSteel)" />
    <ellipse rx={174} ry={20} fill="#fff" />
    <ellipse rx={138} ry={12} fill="#eef4fa" stroke="none" />
    {crumbs && [...Array(11)].map((_, i) => <circle key={i} cx={-90 + rnd(i * 3) * 190} cy={-4 + rnd(i * 7) * 10} r={3 + rnd(i) * 6} fill={['#f5bd62', '#ff93ae', '#ffe3a6'][i % 3]} strokeWidth={2} stroke="#a8603a" />)}
  </g>
);

/* ---- the van ---- */
export const Van: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; ghost?: boolean; empty?: boolean; mood?: Mood; up?: number; a?: number}> = ({t, x, y, s = 1, roll = 0, ghost, empty, mood = 'happy2', up = 0, a = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={ghost ? 0.72 : 1}>
    <ellipse cy={2} rx={225} ry={16} fill="#4a3a78" opacity=".22" />
    <g transform={`translate(0 ${-up + sn(t, 0.35) * 2}) rotate(${a})`} {...line(6)}>
      <path d="M-212 -36V-196Q-212 -222 -186 -222H64Q120 -222 150 -160L164 -130Q214 -124 214 -84V-36Z" fill={ghost ? '#dfe6ef' : 'url(#cPaper)'} />
      <path d="M-212 -36V-104H212Q214 -96 214 -84V-36Z" fill={ghost ? '#b9c6d6' : 'url(#cIce)'} />
      <path d="M44 -200H66Q104 -198 128 -150L136 -124H44Z" fill="url(#cSky)" />
      <clipPath id="vanwin">
        <path d="M44 -200H66Q104 -198 128 -150L136 -124H44Z" />
      </clipPath>
      <g clipPath="url(#vanwin)">
        <g transform="translate(82 -150) scale(.72)" opacity={empty ? 0 : 1}>
          <circle r={46} fill="#d29a6c" {...line(5)} />
          <path d="M-44 6Q-40 48 4 47Q44 44 45 6Q38 26 10 22Q-28 24 -44 6Z" fill="#33232c" stroke="none" />
          <g transform="translate(12 -4) scale(.88)">
            <KFace t={t} cx={0} cy={0} g={18} mood={mood} lx={0.7} ly={0} skin="#d29a6c" bc="#33232c" mc="#ffd2c0" />
          </g>
          <path d="M-46 -18Q-46 -62 0 -62Q46 -62 46 -20Q0 -34 -46 -18Z" fill={PINK} />
        </g>
      </g>
      <path d="M44 -200H66Q104 -198 128 -150L136 -124H44Z" fill="none" />
      <path d="M28 -210V-44" strokeWidth={4} opacity=".5" />
      <g transform="translate(-96 -150)">
        <circle r={42} fill="#fff" strokeWidth={5} />
        <path d="M-18 4H18L12 26H-12ZM-21 4Q-22 -20 0 -24Q22 -20 21 4Z" fill={ghost ? '#9fb0c4' : PINK} strokeWidth={4} />
      </g>
      <rect x={192} y={-92} width={20} height={24} rx={8} fill="#fff3a0" strokeWidth={4} />
      <rect x={-222} y={-46} width={446} height={18} rx={9} fill="url(#cSteel)" strokeWidth={5} />
      {[-122, 122].map((q) => (
        <g key={q} transform={`translate(${q} -34) rotate(${(roll / 36) * 57.3})`}>
          <circle r={38} fill="#3a3350" />
          <circle r={20} fill="url(#cSteel)" strokeWidth={4} />
          {[0, 72, 144, 216, 288].map((g) => <path key={g} d="M0 -6V-17" transform={`rotate(${g})`} strokeWidth={4} />)}
        </g>
      ))}
    </g>
  </g>
);

/* ---- the credits: one strip of film that runs through the whole story ---- */
type Credit = {t: number; role: string; name: string; c?: string; big?: boolean};
export const CREDITS: Credit[] = [
  {t: wd(1, 'Who'), role: 'made by', name: '? ? ?'},
  {t: wd(2, 'soil'), role: 'being mud', name: 'SOIL'},
  {t: wd(2, 'rain'), role: 'falling', name: 'RAIN'},
  {t: wd(2, 'sunshine') + 0.1, role: 'shining', name: 'SUNSHINE'},
  {t: wd(2, 'land'), role: 'all together', name: 'LAND', c: '#4aa03f', big: true},
  {t: wd(2, 'rain', 2), role: 'yes, really', name: 'RAIN, AGAIN'},
  {t: wd(3, 'farmer'), role: 'growing', name: 'FARMER'},
  {t: wd(3, 'driver'), role: 'driving', name: 'DRIVER'},
  {t: wd(3, 'baker'), role: 'baking', name: 'BAKER'},
  {t: wd(3, 'electrician'), role: 'the lights', name: 'ELECTRICIAN'},
  {t: wd(3, 'labour'), role: 'all together', name: 'LABOUR', c: '#2f83d3', big: true},
  {t: wd(4, 'oven'), role: 'being hot', name: 'OVEN'},
  {t: wd(4, 'mixer'), role: 'going round', name: 'MIXER'},
  {t: wd(4, 'itself'), role: 'standing still', name: 'SHOP'},
  {t: wd(4, 'saved'), role: 'saved', name: 'COINS'},
  {t: wd(4, 'bank'), role: 'lent by', name: 'BANK'},
  {t: wd(4, 'capital'), role: 'all together', name: 'CAPITAL', c: '#d9820f', big: true},
  {t: wd(5, 'technology'), role: 'with help from', name: 'technology'},
  {t: wd(5, 'phone'), role: 'finding the way', name: 'PHONE'},
  {t: wd(5, 'oven'), role: 'twelve at once', name: 'BETTER OVEN'},
  {t: wd(6, 'Flour'), role: 'being flour', name: 'FLOUR'},
  {t: wd(8, 'entrepreneurship'), role: 'brought together by', name: 'ENTREPRENEURSHIP', c: PINK, big: true},
  {t: wd(8, 'factors'), role: 'and starring', name: 'THE CUPCAKE'},
];
const STOP = wd(6, 'wait') + 0.12,
  GO = wd(8, 'entrepreneurship') - 0.35,
  TORN = wd(8, 'one');
const ROW = 172;
/** how far the credits have run, in lines: always moving, except when somebody is missing */
const ran = (t: number) => {
  const N = 20;
  if (t < STOP) return kf(t, [...CREDITS.slice(0, N + 1).map((c, i) => [c.t, i] as [number, number]), [STOP, N + 0.62]], lin);
  if (t < GO) return N + 0.62 - 0.1 * Math.exp(-(t - STOP) * 7) * Math.cos((t - STOP) * 26) * cl((t - STOP) * 20);
  return kf(t, [[GO, N + 0.62], [CREDITS[21].t + 0.15, 21], [wd(8, 'So'), 22], [TORN, 22.3]], lin);
};
export const Strip: React.FC<{t: number; a: number; b: number; x?: number; s?: number}> = ({t, a, b, x = 1700, s = 0.92}) => {
  if (t < a || t > b + 0.5) return null;
  const inn = pr(t, a, a + 0.55, back),
    out = pr(t, b, b + 0.45, (q) => q * q),
    k = ran(t),
    stuck = t > STOP && t < GO,
    jerk = stuck ? Math.exp(-(t - STOP) * 6) * Math.sin((t - STOP) * 44) * 12 : 0,
    W = 370,
    id = 'strip' + Math.round(a * 10);
  const holes = ((k * ROW) % 46 + 46) % 46;
  return (
    <g transform={`translate(${x + (1 - inn) * 520 + out * 560 + jerk} 540) rotate(${1.6 + sn(t, 5.3) * 0.5 * (stuck ? 0.2 : 1) + (1 - inn) * 14}) scale(${s})`}>
      <clipPath id={id}>
        <rect x={-W / 2} y={-720} width={W} height={1440} />
      </clipPath>
      <rect x={-W / 2 + 14} y={-716} width={W} height={1440} fill="#4a3a78" opacity=".2" />
      <g clipPath={`url(#${id})`}>
        <rect x={-W / 2} y={-720} width={W} height={1440} fill="url(#cIce)" />
        <rect x={-W / 2 + 40} y={-720} width={W - 80} height={1440} fill="url(#cPaper)" stroke="#c94a6c" strokeWidth={3} />
        {[...Array(33)].map((_, i) =>
          [-1, 1].map((d) => <rect key={i + '' + d} x={d * (W / 2 - 20) - 9} y={-740 + i * 46 - holes} width={18} height={26} rx={6} fill="#fff" stroke="#c94a6c" strokeWidth={2.4} />),
        )}
        {CREDITS.map((c, i) => {
          const y = 60 + (i - k) * ROW;
          if (Math.abs(y) > 800) return null;
          const hot = Math.max(0, 1 - Math.abs(t - c.t - 0.35) / 0.75),
            known = t > c.t - 0.12,
            fs = Math.min(c.name === 'technology' ? 34 : c.big ? 54 : 44, (c.name.length > 14 ? 205 : 268) / (c.name.length * 0.66));
          return (
            <g key={i} transform={`translate(0 ${y}) scale(${1 + 0.08 * hot})`}>
              {c.big && known && <rect x={-W / 2 + 44} y={-62} width={W - 88} height={104} fill={c.c} opacity={0.16 + 0.16 * hot} />}
              <Txt x={0} y={-26} s={Math.min(26, 420 / c.role.length)} c="#a04a68">{c.role}</Txt>
              {known ? (
                <Txt x={0} y={24} s={fs} c={c.c || NAVY}>{c.name}</Txt>
              ) : (
                <path d="M-112 24H112" stroke={NAVY} strokeWidth={6} strokeDasharray="6 15" strokeLinecap="round" opacity={0.5 + 0.4 * sn(t, 0.9)} />
              )}
            </g>
          );
        })}
      </g>
      <rect x={-W / 2} y={-720} width={W} height={1440} fill="none" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/* ---- screen lettering: strong colour with a white edge, for bright pictures ---- */
export const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 120, c = PINK, r = 0, children}) => {
  if (t < a || t > b) return null;
  const adv = (ch: string) => (/[MWmw]/.test(ch) ? 0.96 : /[iIl.,:!' ]/.test(ch) ? 0.36 : /[A-Z0-9]/.test(ch) ? 0.75 : 0.62) * s,
    w = [...children].map(adv),
    all = w.reduce((p, q) => p + q, 0),
    out = pr(t, b - 0.2, b, (q) => q * q);
  let X = -all / 2;
  const at2 = w.map((q) => ((X += q), X - q / 2));
  const L = (edge: boolean) =>
    [...children].map((ch, i) => {
      const q = pr(t, a + i * 0.03, a + i * 0.03 + 0.36, back);
      return ch === ' ' || t < a + i * 0.03 ? null : (
        <text key={i} transform={`translate(${at2[i]} ${(1 - q) * 70 + sn(t, 2.6, i * 0.07) * s * 0.012}) scale(${Math.max(0, q)})`} textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={edge ? '#fff' : c} stroke={edge ? NAVY : '#fff'} strokeWidth={edge ? s * 0.3 : s * 0.19} strokeLinejoin="round" paintOrder="stroke">
          {ch}
        </text>
      );
    });
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + sn(t, 4.3) * 0.4}) scale(${1 - out})`}>
      <g>{L(true)}</g>
      <g>{L(false)}</g>
    </g>
  );
};
/** a small white card with a few words */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 44, c = NAVY, r = 0, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.32, back) * (1 - pr(t, b - 0.18, b, eo)),
    w = [...children].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.92 : /[iIl.,:!' ]/.test(ch) ? 0.34 : /[A-Z0-9]/.test(ch) ? 0.74 : 0.61), 0) * s + s * 1.3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + sn(t, 3.7) * 0.6}) scale(${Math.max(0, p)})`}>
      <rect x={-w / 2 + 6} y={-s * 0.85 + 8} width={w} height={s * 1.7} rx={s * 0.42} fill="#4a3a78" opacity=".2" />
      <rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.7} rx={s * 0.42} fill="#fff" stroke={NAVY} strokeWidth={5} />
      <Txt x={0} y={s * 0.35} s={s} c={c}>{children}</Txt>
    </g>
  );
};

/* ---- small props ---- */
export const Weed: React.FC<{t: number; x: number; y: number; r?: number}> = ({t, x, y, r = 34}) => (
  <g>
    <Shade x={x} y={y + r} w={r * 0.9} />
    <g transform={`translate(${x} ${y - Math.abs(Math.sin(x / 90)) * r * 1.1}) rotate(${x * 1.5})`} fill="none" stroke="#a87b3a" strokeWidth={r * 0.09} strokeLinecap="round">
      {[...Array(9)].map((_, i) => <ellipse key={i} rx={r * (0.95 - rnd(i) * 0.25)} ry={r * (0.35 + rnd(i * 3) * 0.5)} transform={`rotate(${i * 40})`} stroke={i % 2 ? '#d9ab5e' : '#a87b3a'} />)}
    </g>
  </g>
);
export const Cricket: React.FC<{t: number; x: number; y: number; s?: number; sing?: number; flip?: boolean}> = ({t, x, y, s = 1, sing = 0, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...line(4)}>
    <ellipse cy={3} rx={54} ry={7} fill="#4a3a78" opacity=".2" stroke="none" />
    <path d="M-10 -16L-44 -56L-58 0M4 -14L-2 0M20 -14L28 0" fill="none" strokeWidth={5} />
    <path d="M-54 -20Q-20 -46 26 -32Q42 -20 22 -12Q-20 -4 -54 -20Z" fill="url(#cGrass)" />
    <path d="M-52 -22Q-20 -50 14 -34" fill="#dff7b8" transform={`rotate(${-8 * sing * Math.abs(Math.sin(t * 34))} 14 -34)`} />
    <circle cx={34} cy={-32} r={17} fill="url(#cGrass)" />
    <ellipse cx={39} cy={-35} rx={6.5} ry={8} fill="#fff" strokeWidth={2.6} />
    <circle cx={41} cy={-34} r={3.4} fill={INK} stroke="none" />
    <path d={`M38 -48Q${56 + sn(t, 1.4) * 6} -84 ${84 + sn(t, 1.4) * 8} -78M32 -49Q36 -88 ${62 + sn(t, 1.7) * 8} -100`} fill="none" strokeWidth={3} />
    {sing > 0 && [0, 1].map((i) => {
      const q = (t * 1.3 + i * 0.5) % 1;
      return <path key={i} d={`M${-70 - q * 24} ${-44 - q * 10}q-10 14 0 28`} fill="none" stroke="#4aa03f" opacity={sing * Math.sin(q * Math.PI)} />;
    })}
  </g>
);
export const Clock: React.FC<{x: number; y: number; r: number; h: number}> = ({x, y, r, h}) => (
  <g transform={`translate(${x} ${y})`} {...line(r * 0.06)}>
    <circle r={r * 1.12} fill="url(#cBrass)" />
    <circle r={r} fill="#fffdf6" />
    {[...Array(12)].map((_, i) => <rect key={i} x={-r * 0.03} y={-r * 0.92} width={r * 0.06} height={r * (i % 3 ? 0.12 : 0.22)} fill={i ? NAVY : PINK} stroke="none" transform={`rotate(${i * 30})`} />)}
    <path d={`M0 0V${-r * 0.5}`} stroke={NAVY} strokeWidth={r * 0.12} transform={`rotate(${h * 30})`} />
    <path d={`M0 0V${-r * 0.78}`} stroke={PINK} strokeWidth={r * 0.08} transform={`rotate(${h * 360})`} />
    <circle r={r * 0.09} fill={NAVY} stroke="none" />
  </g>
);
/** a power meter: the needle stays where it is put (0..1) */
export const Meter: React.FC<{t: number; x: number; y: number; s?: number; v: number}> = ({t, x, y, s = 1, v}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line(5)}>
    <rect x={-84} y={-66} width={168} height={112} rx={18} fill="#fff" />
    <path d="M-58 14A58 58 0 0 1 58 14" fill="none" stroke="#bfe6a8" strokeWidth={15} strokeLinecap="butt" />
    <path d="M29 -36A58 58 0 0 1 58 14" fill="none" stroke="#ff9d8a" strokeWidth={15} strokeLinecap="butt" />
    <path d="M0 14V-32" strokeWidth={7} transform={`rotate(${mix(-80, 80, v) + sn(t, 0.5) * 1.6} 0 14)`} />
    <circle cy={14} r={8} fill={PINK} />
    <path d="M4 20L-7 34H3L-3 45L10 30H1Z" fill="#ffd23a" strokeWidth={2.6} />
  </g>
);
export const Phone: React.FC<{children?: any; x: number; y: number; s?: number; a?: number}> = ({children, x, y, s = 1, a = 0}) => {
  const id = useKey();
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <rect x={-172} y={-296} width={360} height={620} rx={44} fill="#4a3a78" opacity=".22" />
      <rect x={-180} y={-310} width={360} height={620} rx={44} fill={NAVY} {...line(6)} />
      <clipPath id={id}>
        <rect x={-162} y={-292} width={324} height={584} rx={28} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d="M-150 -230V-120" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".6" />
    </g>
  );
};
/** the stage hook that pulls bad acts off */
export const Hook: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g fill="none" strokeLinecap="round">
    {[[34, INK], [24, '#e9b84c'], [8, '#fff3c0']].map(([w, c]) => <path key={c} d={`M${x + 1700} ${y - 90}H${x + 40}Q${x - 74} ${y - 90} ${x - 74} ${y}Q${x - 74} ${y + 74} ${x} ${y + 74}`} stroke={c as string} strokeWidth={w as number} />)}
  </g>
);
/** a cinema seat seen from behind, for the one viewer we sit behind */
export const Seat: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 420}) => (
  <g transform={`translate(${x} ${y})`} {...line(7)} stroke="#7a4a1c">
    <path d={`M${-w / 2} 260V0Q${-w / 2} ${-86} ${-w * 0.3} ${-96}Q0 -124 ${w * 0.3} -96Q${w / 2} -86 ${w / 2} 0V260Z`} fill="url(#cButter)" />
    <path d={`M${-w * 0.43} 260V8Q${-w * 0.43} -62 ${-w * 0.27} -72Q0 -94 ${w * 0.27} -72Q${w * 0.43} -62 ${w * 0.43} 8V260`} fill="none" strokeWidth={4} opacity=".5" />
    <path d={`M${-w * 0.36} -64Q0 -92 ${w * 0.2} -78`} stroke="#fffbe0" strokeWidth={12} fill="none" />
  </g>
);
export const Popcorn: React.FC<{x: number; y: number; s?: number; full: number}> = ({x, y, s = 1, full}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line(4.4)}>
    {[...Array(12)].map((_, i) => {
      const row = i < 6 ? 0 : i < 10 ? 1 : 2;
      if (i / 12 >= full) return null;
      return <circle key={i} cx={-50 + (i < 6 ? i * 20 : i < 10 ? 20 + (i - 6) * 20 : 40 + (i - 10) * 20)} cy={-124 - row * 17} r={14} fill={i % 2 ? '#fff' : '#fff0b8'} strokeWidth={3} />;
    })}
    <path d="M-64 -120L-46 0H46L64 -120Z" fill="#fff" />
    {[-1, 0, 1].map((d) => <path key={d} d={`M${d * 42 - 11} -120L${d * 30 - 8} 0H${d * 30 + 8}L${d * 42 + 11} -120Z`} fill={PINK} strokeWidth={3} />)}
  </g>
);
export const Head: React.FC<{x: number; y: number; r?: number; c?: string; k?: number}> = ({x, y, r = 36, c = '#3a2a38', k = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-r * 0.36} y={r * 0.5} width={r * 0.72} height={r} fill="#c98a5c" {...line(3.6)} />
    <circle cx={-r} cy={r * 0.1} r={r * 0.22} fill="#c98a5c" {...line(3.6)} />
    <circle cx={r} cy={r * 0.1} r={r * 0.22} fill="#c98a5c" {...line(3.6)} />
    <circle r={r} fill={c} {...line(4)} />
    {k === 1 && <circle cy={-r} r={r * 0.42} fill={c} {...line(4)} />}
    {k === 2 && [-1, 1].map((d) => <circle key={d} cx={d * r * 0.95} cy={-r * 0.3} r={r * 0.4} fill={c} {...line(4)} />)}
    <path d={`M${-r * 0.6} ${-r * 0.4}Q${-r * 0.3} ${-r * 0.8} ${r * 0.1} ${-r * 0.78}`} stroke="#fff" strokeWidth={r * 0.12} fill="none" strokeLinecap="round" opacity=".35" />
  </g>
);
export const Bubble: React.FC<{x: number; y: number; s?: number; children: any; flip?: boolean}> = ({x, y, s = 1, children, flip}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[34, 84, 13], [18, 60, 19]].map(([cx, cy, r], i) => <circle key={i} cx={flip ? cx : -cx} cy={cy} r={r} fill="#fff" {...line(5)} />)}
      <path d="M-70 40Q-112 34 -104 -8Q-114 -52 -66 -58Q-44 -94 0 -80Q46 -96 66 -58Q114 -50 104 -6Q112 36 66 42Q30 62 0 48Q-34 62 -70 40Z" fill="#fff" {...line(5)} />
      {children}
    </g>
  );
export const Twinkle: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; r?: number; seed?: number; c?: string}> = ({t, x, y, w, h, n = 10, r = 22, seed = 0, c = '#fff'}) => (
  <g>
    {[...Array(n)].map((_, i) => <Spark key={i} x={x + rnd(i * 2 + seed) * w} y={y + rnd(i * 5 + seed) * h} r={r * Math.abs(sn(t, 1.6 + rnd(i), rnd(i * 3)))} c={c} />)}
  </g>
);
