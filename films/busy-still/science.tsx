// The graphs, the bottle and the ammonia vessel of the film.
import React from 'react';
import {Spark, Txt, back, cl, eio, eo, fontFamily, mix, rnd, sn} from '@kit';
import {Atom, BLUE, Bond, Both, CREAM, LINE, Mini, NAVY, RUBY, Water} from './cast';

/** a graph on a cream card. lines: value at x (0..xmax); upTo = how far it is drawn */
export type Curve = {f: (x: number) => number; c: string; upTo: number; name?: string; nameAt?: [number, number]; dash?: boolean};
export const Graph: React.FC<{x: number; y: number; w: number; h: number; xmax: number; ymax: number; yname: string; xname: string; ticks?: number[]; xticks?: number[]; lines: Curve[]; s?: number; children?: (X: (v: number) => number, Y: (v: number) => number) => any}> = ({x, y, w, h, xmax, ymax, yname, xname, ticks = [], xticks = [], lines, s = 1, children}) => {
  const X = (v: number) => 110 + (v / xmax) * (w - 180),
    Y = (v: number) => h - 122 - (v / ymax) * (h - 222);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${-w / 2} ${-h / 2})`}>
      <rect x={8} y={14} width={w} height={h} rx={34} fill="#5a4030" opacity={0.22} />
      <rect width={w} height={h} rx={34} fill="url(#hBrass)" stroke={LINE} strokeWidth={5} />
      <rect x={14} y={14} width={w - 28} height={h - 28} rx={24} fill={CREAM} stroke="#9a6a1c" strokeWidth={2.5} />
      {ticks.map((v) => (
        <g key={v}>
          <path d={`M${X(0)} ${Y(v)}H${X(xmax)}`} stroke="#e2d3b4" strokeWidth={3} />
          <Txt x={X(0) - 16} y={Y(v) + 12} s={34} c={LINE} anchor="end">{v}</Txt>
        </g>
      ))}
      {xticks.map((v) => (
        <Txt key={'x' + v} x={X(v)} y={Y(0) + 42} s={32} c={LINE}>{v}</Txt>
      ))}
      <path d={`M${X(0)} ${Y(ymax) - 6}V${Y(0)}H${X(xmax) + 14}`} stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Txt x={X(0) - 60} y={62} s={38} c={LINE} anchor="start">{yname}</Txt>
      <Txt x={X(xmax)} y={h - 30} s={34} c={LINE} anchor="end">{xname}</Txt>
      {lines.map((l, i) => {
        if (l.upTo <= 0) return null;
        const n = 90,
          pts = [...Array(n + 1)].map((_, k) => (k / n) * Math.min(l.upTo, xmax)).map((v) => `${X(v).toFixed(1)} ${Y(l.f(v)).toFixed(1)}`),
          e = Math.min(l.upTo, xmax);
        return (
          <g key={i}>
            <path d={'M' + pts.join('L')} stroke={l.c} strokeWidth={l.dash ? 7 : 12} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={l.dash ? '4 18' : undefined} />
            {!l.dash && <circle cx={X(e)} cy={Y(l.f(e))} r={15} fill={l.c} stroke="#fff" strokeWidth={5} />}
            {l.name && l.nameAt && <Txt x={X(l.nameAt[0])} y={Y(l.nameAt[1])} s={44} c={l.c} anchor="middle" o={cl((l.upTo - l.nameAt[0]) * 2)}>{l.name}</Txt>}
          </g>
        );
      })}
      {children && children(X, Y)}
    </g>
  );
};

/** a formula with its small numbers: ['N', 2] ... */
export const F: React.FC<{x: number; y: number; s: number; f: (string | number)[]; n?: number; c?: string; edge?: string}> = ({x, y, s, f, n, c = NAVY, edge}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={edge} strokeWidth={edge ? s * 0.22 : 0} paintOrder="stroke" strokeLinejoin="round">
    {n ? <tspan>{n}</tspan> : null}
    {f.map((q, i) =>
      typeof q === 'number' ? (
        <tspan key={i} fontSize={s * 0.6} dy={s * 0.18}>{q}</tspan>
      ) : (
        <tspan key={i} dy={i && typeof f[i - 1] === 'number' ? -s * 0.18 : 0}>{q}</tspan>
      ),
    )}
  </text>
);
/** the balanced equation, part by part: each number 0..1 is how far that part has popped in */
export const Eq: React.FC<{x: number; y: number; s?: number; n: number; h: number; go: number; back: number; nh: number; plate?: number}> = ({x, y, s = 1, n, h, go, back: bk, nh, plate = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {plate > 0 && (
      <g transform={`scale(${plate})`}>
        <rect x={-540} y={-84} width={1088} height={176} rx={44} fill="#5a4030" opacity={0.2} />
        <rect x={-548} y={-94} width={1096} height={176} rx={44} fill={CREAM} stroke="url(#hBrass)" strokeWidth={10} />
      </g>
    )}
    <g transform={`translate(-430 30) scale(${n})`}><F x={0} y={0} s={104} f={['N', 2]} c="#1f4aa0" /></g>
    <g transform={`translate(-308 26) scale(${h})`}><Txt x={0} y={0} s={84} c={LINE}>+</Txt></g>
    <g transform={`translate(-160 30) scale(${h})`}><F x={0} y={0} s={104} f={['H', 2]} n={3} c="#4e6377" /></g>
    <Both x={62} y={-6} l={186} p={go} q={bk} w={15} />
    <g transform={`translate(356 30) scale(${nh})`}><F x={0} y={0} s={104} f={['NH', 3]} n={2} c={RUBY} /></g>
  </g>
);

type XY = [number, number];
const REACT: XY[] = [[-25, 0], [25, 0], [-17, -112], [17, -112], [-131, 66], [-103, 88], [131, 66], [103, 88]];
const PRODUCT: XY[] = (() => {
  const three = (cx: number, r: number): XY[] => [0, 1, 2].map((i) => [cx + Math.cos(r + (i * 2 * Math.PI) / 3) * 41, Math.sin(r + (i * 2 * Math.PI) / 3) * 41]);
  const a = three(-84, -0.5),
    b = three(84, -2.6);
  return [[-84, 0], [84, 0], a[0], b[2], a[1], a[2], b[0], b[1]] as XY[];
})();
/** one nitrogen molecule and three hydrogen molecules (p = 0) turning into two ammonia molecules (p = 1). The same eight atoms all the way. */
export const Unit: React.FC<{t: number; x: number; y: number; s?: number; p: number; a?: number; seed?: number; gold?: boolean[]; names?: boolean; spread?: number; mood?: any; hOn?: number; nOn?: number}> = ({t, x, y, s = 1, p, a = 0, seed = 0, gold = [], names, spread = 1, mood, hOn = 1, nOn = 1}) => {
  const e = eio(cl(p)),
    mid = Math.sin(cl(p) * Math.PI),
    w = (i: number, k: number) => sn(t, 3 + rnd(i + seed) * 1.5, rnd(i * 3 + seed + k)) * 3.4;
  const P = REACT.map((r, i) => {
    const grp = i < 2 ? 0 : 1 + ((i - 2) >> 1), // atoms of one molecule tremble together
      q = PRODUCT[i];
    const j: XY = [w(grp, 0) * 2 * (1 - e) + w(i % 2 === 0 ? 20 : 21, 0) * e, w(grp, 5) * 2 * (1 - e) + w(i % 2 === 0 ? 20 : 21, 5) * e];
    return [mix(r[0] * spread, q[0], e) * (1 - 0.22 * mid) + j[0], mix(r[1] * spread, q[1], e) * (1 - 0.22 * mid) + j[1]] as XY;
  });
  const react = cl(1 - p * 3.2),
    prod = cl(p * 3.2 - 2.2);
  const bond = (i: number, j: number, n: number, o: number) => (o > 0 ? <g opacity={o}><Bond a={P[i]} b={P[j]} n={n} w={n > 1 ? 5 : 9} /></g> : null);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {mid > 0.05 && [0, 1, 2, 3, 4, 5].map((i) => <Spark key={i} x={Math.cos(i * 1.05 + 0.4) * (60 + 110 * p)} y={Math.sin(i * 1.05 + 0.4) * (50 + 90 * p)} r={30 * mid} c="#ffd23a" />)}
      {bond(0, 1, 3, react * nOn)}
      {hOn > 0 && [[2, 3], [4, 5], [6, 7]].map(([i, j]) => <g key={i}>{bond(i, j, 1, react * hOn)}</g>)}
      {[[0, 2], [0, 4], [0, 5], [1, 3], [1, 6], [1, 7]].map(([i, j]) => <g key={i + '' + j}>{bond(i, j, 1, prod)}</g>)}
      {[2, 3, 4, 5, 6, 7].map((i) => <g key={i} opacity={hOn}><Atom x={P[i][0]} y={P[i][1]} r={17} k={gold[i - 2] ? 'D' : 'H'} name={names} /></g>)}
      {[0, 1].map((i) => (
        <g key={i} opacity={nOn} transform={`rotate(${-a} ${P[i][0]} ${P[i][1]})`}>
          <Atom x={P[i][0]} y={P[i][1]} r={28} k="N" />
          <Mini t={t} x={P[i][0]} y={P[i][1] + 1} r={22} mood={mood || (mid > 0.3 ? 'shock' : p >= 1 ? 'joy' : 'calm')} seed={seed + i} c="#0e1e44" />
        </g>
      ))}
    </g>
  );
};
/** seven sets of atoms at balance: at every beat one set goes forward while another goes back, so the amounts hold still. */
export const SPOTS: XY[] = [[430, 300], [760, 480], [430, 660], [1100, 260], [1110, 690], [1450, 470], [790, 790]];
export const swapping = (t: number, i: number, beat = 1.05, n = 7) => {
  const k = Math.floor(t / beat),
    q = cl((t / beat - k) * 1.7),
    has = (s: number) => [((s % n) + n) % n, (((s + 1) % n) + n) % n].includes(i);
  const now = has(k),
    next = has(k + 1);
  return now === next ? (now ? 1 : 0) : now ? 1 - q : q;
};

/** water molecules above the water of the bottle: p = how much of the traffic has started. As many leave as come back at every moment. */
export const Vapour: React.FC<{t: number; a: number; n?: number; mood?: any; top?: number; fast?: number; level?: number; lo?: number; hi?: number}> = ({t, a, n = 16, mood, top = 300, fast = 1, level = 905, lo = 300, hi = 1620}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const T = 4.6 / fast,
        u = (t - a) / T + i / n,
        k = Math.floor(u),
        q = u - k,
        x0 = lo + ((i * 0.618 + k * 0.377 + rnd(i) * 0.05) % 1) * (hi - lo),
        x1 = cl(x0 + (rnd(i * 2.7 + k) - 0.5) * 340, lo, hi),
        H = top + rnd(i * 3.9 + k * 7) * 330;
      const y = q < 0.26 ? mix(level + 70, H, eo(q / 0.26)) : q > 0.76 ? mix(H + 30, level + 70, Math.pow((q - 0.76) / 0.24, 1.8)) : H + ((q - 0.26) / 0.5) * 30 + sn(t, 2.4, rnd(i)) * 8,
        x = mix(x0, x1, q);
      const up = q < 0.26,
        down = q > 0.76;
      return (
        <g key={i}>
          {(up || down) && <path d={`M${x} ${y + (up ? 40 : -60)}V${y + (up ? 130 : -150)}`} stroke={up ? RUBY : BLUE} strokeWidth={9} strokeLinecap="round" opacity={0.55} strokeDasharray="22 16" />}
          <Water t={t} x={x} y={y} r={30} a={sn(t, 3, rnd(i * 9)) * 24} mood={mood || (up ? 'joy' : down ? 'shock' : 'calm')} seed={i} />
          {[0.03, 0.97].map((c) => {
            const z = Math.abs(q - c) < 0.09 ? 1 - Math.abs(q - c) / 0.09 : 0;
            return z > 0 ? <ellipse key={c} cx={c < 0.5 ? x0 : x1} cy={level + 8} rx={30 + 60 * (1 - z)} ry={8 + 10 * (1 - z)} fill="none" stroke="#fff" strokeWidth={6} opacity={z} /> : null;
          })}
        </g>
      );
    })}
  </g>
);
