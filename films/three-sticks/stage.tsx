// Shared by the scenes: cutting between shots, and the sticks as they lie on the meadow.
import React from 'react';
import {GOLD, Pop, cl, eio, mix, pr, type P, type View} from '@kit';
import {Bank, BX, COB, GW, GY, INK, Loop, Meadow, PY, RASP, Stick, U} from './cast';

type Shot = {a: number; x?: number; y?: number; c?: string; el: () => any};
/** several shots in one scene. With x and y the new shot opens from that point, without them it is a straight cut */
export const Cuts: React.FC<{t: number; id: string; list: Shot[]}> = ({t, id, list}) => {
  let k = 0;
  list.forEach((s, i) => {
    if (t >= s.a) k = i;
  });
  const s = list[k],
    q = (t - s.a) / 0.42;
  if (!k || s.x === undefined || q >= 1) return <g>{s.el()}</g>;
  const r = pr(q, 0, 1, eio) * 2250;
  return (
    <g>
      {list[k - 1].el()}
      <circle cx={s.x} cy={s.y} r={r + 50 * cl(q * 6)} fill={s.c ?? GOLD} />
      <clipPath id={'cut' + id}>
        <circle cx={s.x} cy={s.y} r={r} />
      </clipPath>
      <g clipPath={`url(#cut${id})`}>{s.el()}</g>
    </g>
  );
};
/** strong words with a white edge */
export const Word: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = (p) => <Pop {...p} c={p.c ?? RASP} edge="#ffffff" />;

type Feel = 'keen' | 'sleep' | 'one' | 'joy' | 'worry' | 'calm' | 'wow';
export type RigProps = {t: number; s?: number; n?: number; aL?: number; aR?: number; big?: Feel; small?: Feel; loops?: number; loopR?: number; ink?: boolean; lift?: number; short?: number; o?: number; giantO?: number};
/** the left end of the long stick: s = how many dogs of it are inside the hill */
export const left = (s = 0, n = 8) => BX - (n - s) * U;
/** the long stick with a short one tied to each end; everything between the bank and the left loop is n - s dogs */
export const Rig: React.FC<RigProps> = ({t, s = 0, n = 8, aL = 0, aR = 0, big = 'sleep', small = 'keen', loops = 1, ink, lift = 0, short = 1}) => {
  const x = left(s, n);
  return (
    <g>
      <Stick t={t} x={x} y={GY - GW / 2 - lift} n={n} u={U} ang={0} kind="giant" feel={big} line={ink ? RASP : null} />
      {short > 0 && (
        <g opacity={short}>
          <Stick t={t} x={BX} y={PY} n={4} u={U} ang={180 - aR} feel={small} line={ink ? COB : null} />
          <Stick t={t} x={x} y={PY} n={3} u={U} ang={aL} feel={small} line={ink ? COB : null} />
          <Loop x={x + 6} y={PY} u={U} p={loops} ends={[[x - 26, GY + 14]]} />
        </g>
      )}
    </g>
  );
};
export type FieldProps = RigProps & {v: View; behind?: any; front?: any; dug?: number; cut?: number; poles?: boolean; rig?: boolean; blur?: boolean};
/** the meadow with the sticks, the bank, and people behind and in front of them */
export const Field: React.FC<FieldProps> = ({t, v, behind, front, dug = 0, cut = 0, poles, rig = true, blur, ...r}) => (
  <Meadow
    t={t}
    v={v}
    blur={blur}
    bank={
      <>
        <Bank t={t} dug={dug} giant={r.s ?? 0} cut={cut} poles={poles} />
        {rig && (r.short ?? 1) > 0 && <Loop x={BX - 6} y={PY} u={U} p={r.loopR ?? r.loops ?? 1} ends={[[BX - 34, GY + 14]]} />}
        {front}
      </>
    }
  >
    {behind}
    {rig && <Rig t={t} {...r} />}
  </Meadow>
);
/** the two circles, the paper, the pencil: shared numbers for the desk shots */
export const D = 170;
export const A: P = [470, 830];
export const along = (a: P, b: P, p: number): P => [mix(a[0], b[0], p), mix(a[1], b[1], p)];
export const Ink: React.FC<{a: P; b: P; p?: number; c?: string; w?: number; flat?: boolean}> = ({a, b, p = 1, c = INK, w = 12, flat}) => {
  if (p <= 0) return null;
  const e = along(a, b, cl(p));
  return <path d={`M${a[0]} ${a[1]}L${e[0]} ${e[1]}`} stroke={c} strokeWidth={w} strokeLinecap={flat ? 'butt' : 'round'} />;
};
