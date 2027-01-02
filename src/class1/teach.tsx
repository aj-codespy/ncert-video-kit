// Toys for numbers and measuring: ten-frame, bundles of ten, counting row, stepping stones, rupees, balance and height line.
import React, {useContext} from 'react';
import {back, eo, fontFamily, mix, pr, rnd, sn} from '@kit';
import {Act, changed, now, type Moves, type Track} from './move';
import {World} from './pics';
import {Thing} from './things';
import {Face, type Mood} from './who';

const INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
  T = {fontFamily, fontWeight: 800, textAnchor: 'middle' as const};
/** a number with a fat white edge: for a count over something */
const Big: React.FC<{x: number; y: number; s: number; c?: string; k?: number; children: any}> = ({x, y, s, c = '#ef4f5f', k = 1, children}) => (
  <text {...T} transform={`translate(${x} ${y}) scale(${Math.max(0.001, k)})`} fontSize={s} fill={c} stroke="#fff" strokeWidth={s * 0.16} strokeLinejoin="round" paintOrder="stroke">{children}</text>
);
/** a number that changes smoothly through a track of numbers */
export const ease = (v: Track<number>, t: number, d = 0.6): number => {
  const c = changed(v, t),
    b = now(v, t);
  return c ? mix(c[1], b, pr(t, c[0], c[0] + d)) : b;
};

type Item = {id?: string; draw?: (i: number) => React.ReactNode};
const One: React.FC<Item & {t: number; i: number; w: number}> = ({id, draw, t, i, w}) => (draw ? <>{draw(i)}</> : <Thing t={t} id={id ?? 'laddoo'} x={0} y={0} w={w} shade={0} still />);

/** a box with ten places (2 rows of 5). n counters sit in it; more than 10 open a second box by themselves. x = the middle, y = the bottom */
export const TenFrame: React.FC<Moves & Item & {n: Track<number>; w?: number; c?: string; number?: boolean}> = (p) => {
  const {t, w = 560, c = '#ffd98f'} = p,
    a = w / 5,
    most = Array.isArray(p.n) ? Math.max(...p.n.map((x) => x[1])) : p.n,
    boxes = Math.max(1, Math.ceil(most / 10)),
    n = now(p.n, t),
    was = changed(p.n, t),
    W = boxes * w + (boxes - 1) * 50;
  return (
    <Act {...p} w={W} h={a * 2 + 20} shade={0.9}>
      {[...Array(boxes)].map((_, b) => {
        const x0 = -W / 2 + b * (w + 50);
        return (
          <g key={b}>
            <rect x={x0 - 14} y={-a * 2 - 24} width={w + 28} height={a * 2 + 32} rx={22} fill={INK} />
            <rect x={x0 - 14} y={-a * 2 - 32} width={w + 28} height={a * 2 + 32} rx={22} fill={c} {...K} />
            {[...Array(10)].map((_, j) => {
              const i = b * 10 + j,
                x = x0 + (j % 5) * a,
                y = -a * 2 - 16 + Math.floor(j / 5) * a,
                from = was ? was[1] : 0,
                at = was ? was[0] : -9,
                born = i < n ? (i < from || !was ? 1 : pr(t, at + (i - from) * 0.16, at + (i - from) * 0.16 + 0.4, back)) : was && i < from ? 1 - pr(t, at + (from - 1 - i) * 0.1, at + (from - 1 - i) * 0.1 + 0.25) : 0,
                up = i < n ? (1 - Math.min(1, born)) * 120 : (1 - born) * 90;
              return (
                <g key={j}>
                  <rect x={x + 5} y={y + 5} width={a - 10} height={a - 10} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={3} />
                  {born > 0.01 && <g transform={`translate(${x + a / 2} ${y + a * 0.86 - up}) scale(${born})`}><One {...p} i={i} w={a * 0.72} /></g>}
                </g>
              );
            })}
          </g>
        );
      })}
      {p.number && n > 0 && <Big x={0} y={-a * 2 - 60} s={a * 0.95} k={was ? pr(t, was[0], was[0] + 0.35, back) : 1}>{n}</Big>}
    </Act>
  );
};

/** ice-cream sticks: loose ones, and bundles of ten with a red band. `tie` = the moment when every ten loose sticks jump together into a bundle */
export const Sticks: React.FC<Moves & {n: number; tie?: number; h?: number}> = (p) => {
  const {t, n, tie, h = 230} = p,
    C = ['#ffb84d', '#ff8f6b', '#7ccf7a', '#63b9ee', '#c79bf0'],
    tens = Math.floor(n / 10),
    g = h * 0.17,
    B = h * 0.72,
    after = tens * B + (n % 10) * g,
    before = n * g,
    q = tie === undefined ? 1 : pr(t, tie, tie + 0.7),
    W = mix(before, after, q);
  const at = (i: number) => {
    const b = Math.floor(i / 10),
      loose = -before / 2 + (i + 0.5) * g,
      j = i % 10,
      tied = b < tens ? -after / 2 + (b + 0.5) * B + (j - 4.5) * h * 0.05 : -after / 2 + tens * B + (j + 0.5) * g;
    return {x: mix(loose, tied, q), up: Math.sin(q * Math.PI) * h * (0.25 + 0.3 * rnd(i)), a: mix((rnd(i * 3) - 0.5) * 8, b < tens ? (j - 4.5) * 1.3 : (rnd(i * 3) - 0.5) * 8, q)};
  };
  const snap = tie === undefined ? 1 : pr(t, tie + 0.6, tie + 0.95, back);
  return (
    <Act {...p} w={W} h={h}>
      {[...Array(n)].map((_, i) => {
        const s = at(i);
        return <rect key={i} transform={`translate(${s.x} ${-s.up}) rotate(${s.a})`} x={-h * 0.045} y={-h} width={h * 0.09} height={h} rx={h * 0.045} fill={C[Math.floor(i / 2) % 5]} stroke={INK} strokeWidth={4} />;
      })}
      {snap > 0.01 && [...Array(tens)].map((_, b) => (
        <g key={b} transform={`translate(${-after / 2 + (b + 0.5) * B} ${-h * 0.45}) scale(${snap})`}>
          <rect x={-h * 0.31} y={-h * 0.065} width={h * 0.62} height={h * 0.13} rx={h * 0.06} fill="#ef4f5f" {...K} />
          <circle cx={h * 0.2} r={h * 0.05} fill="#ffd23a" stroke={INK} strokeWidth={4} />
        </g>
      ))}
    </Act>
  );
};

/** a row of things that are counted: each one hops at its moment and its number pops up over it. x = the middle of the row, y = the bottom */
export const CountRow: React.FC<Item & {t: number; n: number; x?: number; y?: number; w?: number; gap?: Track<number>; count?: number[]; first?: number; say?: boolean; show?: number; skip?: number[]; seat?: (i: number) => [number, number]}> = ({t, n, x = 960, y, w = 120, gap, count = [], first = 1, say = true, show, skip = [], seat, ...it}) => {
  const world = useContext(World),
    g = ease(gap ?? w * 1.25, t, 0.8),
    Y = y ?? world.floor,
    last = count.filter((c) => t >= c).length - 1;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        if (skip.includes(i)) return null;
        const at = count[i],
          [X, Z] = seat ? seat(i) : [x + (i - (n - 1) / 2) * g, Y],
          on = at !== undefined && t >= at;
        return (
          <g key={i}>
            <Act t={t} x={X} y={Z} w={w * 0.8} h={w} hop={at} high={w * 0.55} show={show === undefined ? undefined : show + i * 0.1}><One {...it} t={t} i={i} w={w} /></Act>
            {say && on && <Big x={X} y={Z - w * 1.15 - 8 * (i === last ? 1 : 0)} s={w * (i === last ? 0.72 : 0.44)} c={i === last ? '#ef4f5f' : '#8a5a3c'} k={pr(t, at, at + 0.3, back)}>{first + i}</Big>}
          </g>
        );
      })}
    </g>
  );
};

export type Line = {from: number; to: number; x: number; y: number; w: number};
/** a number line of stepping stones: const line = stones({from: 8, to: 13}). line.x(9) = where stone 9 is; {...line.jump([[2, 8], [3, 9]])} makes anybody hop along it */
export const stones = (q: Partial<Line> & {from: number; to: number}) => {
  const line: Line = {x: 200, w: 1520, y: 900, ...q},
    x = (n: number) => line.x + ((n - line.from) / Math.max(1, line.to - line.from)) * line.w;
  return {
    line,
    x,
    jump: (stops: [number, number][]): Pick<Moves, 'walk' | 'hop' | 'high' | 'y'> => ({
      y: line.y - 16,
      walk: stops.flatMap(([a, n], i) => (i ? [[a - 0.5, x(stops[i - 1][1])], [a, x(n)]] : [[a, x(n)]]) as [number, number][]),
      hop: stops.slice(1).map(([a]) => a - 0.52),
      high: 130,
    }),
  };
};
/** draws the stones. lit = the stone that glows now; trail = all stones up to it stay bright */
export const Stones: React.FC<{t: number; line: Line; lit?: Track<number>; show?: number; trail?: boolean}> = ({t, line, lit, show, trail}) => {
  const n = line.to - line.from + 1,
    gap = line.w / Math.max(1, n - 1),
    r = Math.min(74, gap * 0.44),
    on = lit === undefined ? NaN : now(lit, t),
    at = lit === undefined ? null : changed(lit, t);
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const v = line.from + i,
          hot = v === on,
          q = show === undefined ? 1 : pr(t, show + i * 0.07, show + i * 0.07 + 0.4, back),
          dip = hot && at ? Math.max(0, 1 - (t - at[0]) / 0.3) * 12 : 0;
        if (q <= 0.01) return null;
        return (
          <g key={i} transform={`translate(${line.x + i * gap} ${line.y + sn(t, 2.6, i * 0.13) * 3 + dip}) scale(${q})`}>
            <ellipse cy={r * 0.62} rx={r * 1.1} ry={r * 0.3} fill="#2b2352" opacity={0.2} />
            <path d={`M${-r} 0V${r * 0.5}Q0 ${r * 1.1} ${r} ${r * 0.5}V0Z`} fill={hot ? '#e0912a' : '#8f8aa6'} {...K} />
            <ellipse rx={r} ry={r * 0.52} fill={hot ? '#ffd23a' : trail && v < on ? '#ffe9a3' : '#dcd8ea'} {...K} />
            <text {...T} y={r * 1.0} fontSize={r * 0.82} fill="#fff" stroke={INK} strokeWidth={r * 0.14} paintOrder="stroke" strokeLinejoin="round">{v}</text>
          </g>
        );
      })}
    </g>
  );
};

const MONEY: Record<number, {r: number; a: string; b: string}> = {1: {r: 0.74, a: '#d7dde5', b: '#aab4c0'}, 2: {r: 0.83, a: '#d7dde5', b: '#aab4c0'}, 5: {r: 0.8, a: '#ffd76a', b: '#d99a2b'}, 10: {r: 0.94, a: '#dfe5ec', b: '#e5b13c'}, 20: {r: 1, a: '#ffdf86', b: '#c9ced6'}},
  NOTE: Record<number, string> = {10: '#c98f5f', 20: '#b9d46a', 50: '#6fc6dc'};
/** a toy rupee coin (1 2 5 10 20), or a note (10 20 50) with `note`. Our own simple design. spin = moments when it turns over */
export const Rupee: React.FC<Moves & {v: number; note?: boolean; w?: number; spin?: number | number[]; face?: Track<Mood>; talk?: [number, number] | [number, number][]}> = (p) => {
  const {t, v, note} = p,
    spins = p.spin === undefined ? [] : Array.isArray(p.spin) ? p.spin : [p.spin],
    turn = spins.reduce((a, s) => (t > s && t < s + 0.6 ? Math.cos(((t - s) / 0.6) * Math.PI * 2) : a), 1),
    k = Math.abs(turn) < 0.08 ? 0.08 : Math.abs(turn);
  if (note) {
    const w = p.w ?? 320,
      h = w * 0.48,
      c = NOTE[v] ?? '#b99be8';
    return (
      <Act {...p} w={w} h={h}>
        <g transform={`translate(0 ${-h / 2}) scale(${k} 1)`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.03} fill={c} {...K} />
          <rect x={-w * 0.46} y={-h * 0.42} width={w * 0.92} height={h * 0.84} rx={w * 0.02} fill="#fffaf0" opacity={0.45} />
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={w * 0.27} r={h * (0.06 + i * 0.055)} fill="none" stroke={c} strokeWidth={4} />)}
          <text {...T} x={-w * 0.17} y={h * 0.17} fontSize={h * 0.5} fill={INK}>₹{v}</text>
          {p.face && <Face t={t} x={w * 0.27} y={-h * 0.06} w={h * 0.6} mood={p.face} talk={p.talk} />}
        </g>
      </Act>
    );
  }
  const m = MONEY[v] ?? MONEY[5],
    R = ((p.w ?? 150) * m.r) / 2;
  return (
    <Act {...p} w={R * 2} h={R * 2}>
      <g transform={`translate(0 ${-R}) scale(${k} 1)`}>
        <circle cy={R * 0.07} r={R} fill={INK} />
        <circle r={R} fill={m.b} {...K} />
        <circle r={R * 0.76} fill={m.a} stroke={INK} strokeWidth={2.5} />
        {[...Array(24)].map((_, i) => <path key={i} transform={`rotate(${i * 15})`} d={`M0 ${-R * 0.95}V${-R * 0.85}`} stroke={INK} strokeWidth={3} opacity={0.35} />)}
        {p.face ? (
          <g><Face t={t} y={-R * 0.3} w={R * 0.95} mood={p.face} talk={p.talk} /><text {...T} y={R * 0.64} fontSize={R * 0.44} fill={INK}>₹{v}</text></g>
        ) : (
          <g><text {...T} y={R * 0.3} fontSize={R * (v > 9 ? 0.8 : 0.95)} fill={INK}>{v}</text><text {...T} y={-R * 0.42} fontSize={R * 0.3} fill={INK}>₹</text></g>
        )}
        <path d={`M${-R * 0.58} ${-R * 0.3}A${R * 0.66} ${R * 0.66} 0 0 1 ${-R * 0.2} ${-R * 0.62}`} stroke="#fff" strokeWidth={R * 0.09} fill="none" strokeLinecap="round" opacity={0.85} />
      </g>
    </Act>
  );
};

/** a pan balance. tip: -1 = left side down, 0 = level, 1 = right side down (a track swings it). left / right = what lies in the pans, drawn around 0,0 = the bottom middle of the pan */
export const Balance: React.FC<Moves & {tip: Track<number>; left?: React.ReactNode; right?: React.ReactNode; w?: number}> = (p) => {
  const {t, w = 760} = p,
    c = changed(p.tip, t),
    to = now(p.tip, t),
    d = c ? t - c[0] : 9,
    q = c ? to + (c[1] - to) * Math.exp(-2.6 * d) * Math.cos(d * 6.5) : to,
    a = (q + sn(t, 2.7) * 0.02) * 12,
    rad = (a * Math.PI) / 180,
    L = w * 0.38,
    H = w * 0.62;
  const pan = (s: number, kids: any) => (
    <g transform={`translate(${s * L * Math.cos(rad)} ${-H + s * L * Math.sin(rad)})`}>
      <path d={`M0 0L${-w * 0.14} ${w * 0.3}M0 0L${w * 0.14} ${w * 0.3}`} {...K} fill="none" />
      <g transform={`translate(0 ${w * 0.3})`}>{kids}</g>
      <path d={`M${-w * 0.17} ${w * 0.295}H${w * 0.17}Q${w * 0.12} ${w * 0.38} 0 ${w * 0.38}Q${-w * 0.12} ${w * 0.38} ${-w * 0.17} ${w * 0.295}Z`} fill="#ffc23d" {...K} />
    </g>
  );
  return (
    <Act {...p} w={w * 0.5} h={H}>
      <path d={`M${-w * 0.16} 0Q${-w * 0.14} ${-w * 0.07} 0 ${-w * 0.07}Q${w * 0.14} ${-w * 0.07} ${w * 0.16} 0Z`} fill="#4fb4ea" {...K} />
      <rect x={-w * 0.018} y={-H} width={w * 0.036} height={H - w * 0.05} fill="#4fb4ea" {...K} />
      {pan(-1, p.left)}
      {pan(1, p.right)}
      <g transform={`translate(0 ${-H}) rotate(${a})`}><rect x={-L - 14} y={-w * 0.02} width={L * 2 + 28} height={w * 0.04} rx={w * 0.02} fill="#ff7d6b" {...K} /></g>
      <circle cy={-H} r={w * 0.035} fill="#ffd23a" {...K} />
    </Act>
  );
};

/** a dashed line at a height over the ground: who is taller? It slides when h changes. ruler = a standing measure at its left end. x = the middle, y = the ground */
export const HeightLine: React.FC<{t: number; h: Track<number>; x?: number; y?: number; w?: number; c?: string; show?: number | [number, number]; ruler?: boolean}> = ({t, h, x = 960, y, w = 700, c = '#ef4f5f', show, ruler}) => {
  const world = useContext(World),
    Y = y ?? world.floor,
    H = ease(h, t, 0.7),
    [a, b] = show === undefined ? [-9, 1e9] : Array.isArray(show) ? show : [show, 1e9],
    q = pr(t, a, a + 0.45, eo) * (1 - pr(t, b - 0.3, b)),
    X = x - w / 2,
    top = Array.isArray(h) ? Math.max(...h.map((v) => v[1])) : h;
  if (q <= 0) return null;
  return (
    <g>
      {ruler && (
        <g transform={`translate(${X} ${Y}) scale(1 ${Math.max(0.001, pr(t, a, a + 0.5, back) * (1 - pr(t, b - 0.3, b)))})`}>
          <rect x={-30} y={-top - 70} width={60} height={top + 70} rx={10} fill="#ffd98f" {...K} />
          {[...Array(Math.floor((top + 40) / 38))].map((_, i) => <path key={i} d={`M30 ${-(i + 1) * 38}h${i % 5 === 4 ? -34 : -18}`} stroke={INK} strokeWidth={4} />)}
        </g>
      )}
      <path d={`M${X} ${Y - H}H${X + w * q}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.9} />
      <path d={`M${X} ${Y - H}H${X + w * q}`} stroke={c} strokeWidth={8} strokeLinecap="round" strokeDasharray="26 18" strokeDashoffset={-t * 26} />
      <path transform={`translate(${X + w * q} ${Y - H}) scale(${q})`} d="M0 0l34 -20v40Z" fill={c} stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};
