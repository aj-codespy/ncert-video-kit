// Several shots inside one line of the script, and the sets that more than one scene uses.
import React from 'react';
import {Clouds, Motes, Place, Shimmer, cl, eio, fly, mix, pr, rnd, sn, type P, type View} from '@kit';
import {Act, INK, Letter, RED, Splash, juice} from './cast';

export type Shot = {a: number; C: () => any; how?: 'iris' | 'cut' | 'whip' | 'up'; x?: number; y?: number; c?: string};
/** shows the shot that is on at time t; the next one opens as a circle, slides in sideways, or cuts */
export const Shots: React.FC<{t: number; id: string; list: Shot[]}> = ({t, id, list}) => {
  let i = 0;
  list.forEach((s, k) => {
    if (t >= s.a) i = k;
  });
  const s = list[i],
    how = i === 0 ? 'cut' : s.how || 'iris',
    d = how === 'iris' ? 0.5 : how === 'cut' ? 0 : 0.42,
    p = d ? cl((t - s.a) / d) : 1;
  if (p >= 1) return <g>{s.C()}</g>;
  const q = eio(p);
  if (how === 'iris') {
    const x = s.x ?? 960,
      y = s.y ?? 540,
      r = q * 1700;
    return (
      <g>
        {list[i - 1].C()}
        <clipPath id={`sh${id}${i}`}>
          <circle cx={x} cy={y} r={r} />
        </clipPath>
        <g clipPath={`url(#sh${id}${i})`}>{s.C()}</g>
        <circle cx={x} cy={y} r={r + 14} fill="none" stroke={s.c || '#fff'} strokeWidth={30} />
      </g>
    );
  }
  const X = how === 'whip' ? 1960 : 0,
    Y = how === 'up' ? 1120 : 0;
  return (
    <g>
      <g transform={`translate(${-X * q} ${-Y * q})`}>{list[i - 1].C()}</g>
      <g transform={`translate(${X * (1 - q)} ${Y * (1 - q)})`}>{s.C()}</g>
      <g fill="#fff" opacity={0.7 * Math.sin(p * Math.PI)}>
        {[...Array(8)].map((_, k) =>
          how === 'whip' ? <rect key={k} x={rnd(k) * 1500} y={rnd(k * 3) * 1080} width={500} height={8} rx={4} /> : <rect key={k} x={rnd(k) * 1900} y={rnd(k * 3) * 700} width={8} height={400} rx={4} />,
        )}
      </g>
    </g>
  );
};
/** the painting with the action pinned to it: 1920 x 1080 positions as on work/check/place_*.jpg */
export const Set: React.FC<{id: string; v: View; children?: any; d?: number}> = ({id, v, children, d = 1}) => (
  <Place id={id} v={v} d={d}>
    {children}
  </Place>
);
/** people in the kitchen stand behind the island */
export const BehindIsland: React.FC<{children: any}> = ({children}) => (
  <g>
    <clipPath id="isl">
      <rect x={-200} y={-200} width={2400} height={1087} />
    </clipPath>
    <g clipPath="url(#isl)">{children}</g>
  </g>
);
/** the sea inside the jug; its colour is the colour of the drink */
export const Sea: React.FC<{t: number; v: View; hot?: number; children?: any}> = ({t, v, hot = 1, children}) => (
  <g>
    <Place id="jugsea" v={v} d={1}>
      {hot > 1.02 && (
        <g style={{mixBlendMode: 'multiply'}} opacity={cl((hot - 1) / 2)}>
          <path d="M-100 860Q60 850 200 850Q420 850 610 822Q700 790 960 792H1340Q1420 850 1600 850T2100 860V1300H-100Z" fill="#ff5a3c" />
          <rect x={-100} y={-100} width={2200} height={960} fill="#ffd3b0" opacity={0.6} />
        </g>
      )}
      <Clouds t={t} y={150} n={3} c="#ffffff" o={0.5} v={16} s={0.8} />
      <Shimmer t={t} y0={806} y1={880} x0={640} x1={1320} n={26} c="#fffbe0" o={0.75} seed={3} />
      <Shimmer t={t} y0={900} y1={1070} n={34} c="#fffbe0" o={0.6} seed={9} />
      {children}
    </Place>
  </g>
);
/** a wave of juice in front of things that float */
export const Wave: React.FC<{t: number; y: number; hot?: number; o?: number; ph?: number}> = ({t, y, hot = 1, o = 0.92, ph = 0}) => {
  const pts = [...Array(25)].map((_, i) => `${-60 + i * 85} ${y + Math.sin(i * 0.9 + t * 1.5 + ph) * 9 + Math.sin(i * 0.37 - t + ph) * 7}`);
  return (
    <g opacity={o}>
      <path d={`M-60 1300L${pts.join('L')}L2100 1300Z`} fill={juice(hot)} />
      <path d={`M${pts.join('L')}`} fill="none" stroke="#fff6c8" strokeWidth={6} strokeLinejoin="round" opacity=".85" />
    </g>
  );
};

/* the postman and the pool. u = seconds since he left the ground; it can run backwards */
export const HIT = 0.95;
export const Dive: React.FC<{t: number; u: number; v: View; x?: number}> = ({t, u, v, x = 1060}) => {
  const q = u / HIT,
    px = mix(20, x - 130, q),
    py = 850 - Math.sin(cl(q) * Math.PI * 0.86) * 190 + (q > 0.6 ? (q - 0.6) ** 2 * 1500 : 0),
    d = u - HIT,
    up = pr(t - (t - u), HIT + 0.75, HIT + 1.35),
    W = 930;
  return (
    <Set id="pool" v={v}>
      <Clouds t={t} y={120} n={3} c="#ffffff" o={0.55} v={14} s={0.8} />
      <Shimmer t={t} y0={880} y1={1070} n={46} c="#eafcff" o={0.65} />
      {u < HIT + 0.12 && (
        <g>
          <clipPath id="abovewater">
            <rect x={-900} y={-700} width={3700} height={W + 700} />
          </clipPath>
          <g clipPath="url(#abovewater)">
            <Act t={t} id="postrun" x={px} y={py} gh={620} mood="shock" lx={0.6} a={mix(-6, 34, cl(q) ** 2)} />
            {[0, 1, 2].map((i) => (
              <Letter key={i} x={px - 120 - i * 70 - 30 * q} y={py - 420 + i * 60 - Math.sin(q * 3 + i) * 40} s={0.62} a={-20 + i * 34 + t * 60} n={i} />
            ))}
          </g>
        </g>
      )}
      {up > 0 && (
        <g>
          <clipPath id="water2">
            <rect x={-200} y={-300} width={2400} height={W + 300 + 6} />
          </clipPath>
          <g clipPath="url(#water2)">
            <Act t={t} id="postask" x={x} y={mix(2000, 1420, up) + sn(t, 2.1) * 8} gh={760} mood={u > HIT + 2.4 ? 'worry' : 'calm'} shut={u < HIT + 1.7 ? 1 : 0} lx={-0.4} ly={0.5} a={sn(t, 3) * 1.5} />
            {[0, 1, 2, 3, 4].map((i) => {
              const g = (t * 0.8 + i * 0.21) % 1;
              return <path key={i} transform={`translate(${x - 70 + i * 36} ${mix(540, 880, g * g)}) scale(9)`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#8fdcf5" stroke="#2fa6c4" strokeWidth={0.25} opacity={1 - g} />;
            })}
          </g>
          {[0, 1].map((i) => (
            <ellipse key={i} cx={x} cy={W + 4} rx={210 + i * 90 + sn(t, 2, i * 0.4) * 16} ry={24 + i * 13} fill="none" stroke="#fff" strokeWidth={7 - i * 3} opacity={0.8 * up} />
          ))}
        </g>
      )}
      {d > 0.25 && [...Array(9)].map((_, i) => {
        const p = pr(u, HIT + 0.25 + i * 0.07, HIT + 0.85 + i * 0.07),
          lx = x + [-560, -390, -250, 290, 430, 610, -470, 520, 330][i],
          ly = [905, 1000, 930, 925, 1010, 940, 960, 1000, 880][i];
        return (
          <g key={i}>
            {p >= 1 && <ellipse cx={lx} cy={ly + 16 + sn(t, 2.4, i * 0.13) * 5} rx={66} ry={11} fill="none" stroke="#fff" strokeWidth={4} opacity=".7" />}
            <Letter x={mix(x, lx, p)} y={mix(900, ly, p) - Math.sin(p * Math.PI) * 420 + (p >= 1 ? sn(t, 2.4, i * 0.13) * 5 : 0)} s={0.78} a={(1 - p) * 300 + sn(t, 3.1, i * 0.2) * 9} n={i} />
          </g>
        );
      })}
      <Splash d={d} x={x} y={W} s={1.25} />
    </Set>
  );
};
/** a round magnifying glass */
export const Lens: React.FC<{x: number; y: number; r: number; children?: any; id: string}> = ({x, y, r, children, id}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK}>
    <path d={`M${r * 0.74} ${r * 0.74}L${r * 1.5} ${r * 1.5}`} strokeWidth={r * 0.27} strokeLinecap="round" />
    <path d={`M${r * 0.82} ${r * 0.82}L${r * 1.48} ${r * 1.48}`} stroke="#e9465f" strokeWidth={r * 0.17} strokeLinecap="round" />
    <clipPath id={id}>
      <circle r={r} />
    </clipPath>
    <circle r={r} fill="#fffdf2" fillOpacity=".9" />
    <g clipPath={`url(#${id})`} stroke="none">
      {children}
    </g>
    <circle r={r} fill="none" strokeWidth={r * 0.16} />
    <circle r={r} fill="none" stroke="#f6c94a" strokeWidth={r * 0.09} />
    <path d={`M${-r * 0.68} ${-r * 0.3}A${r * 0.74} ${r * 0.74} 0 0 1 ${-r * 0.1} ${-r * 0.73}`} stroke="#fff" strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
  </g>
);
export const Air: React.FC<{t: number; n?: number; c?: string}> = ({t, n = 22, c = '#fff6cf'}) => <Motes t={t} n={n} c={c} o={0.75} r={3.6} />;
export const still: View = {cx: 960, cy: 540, z: 1.03};
export {RED, fly};
export type {P};
