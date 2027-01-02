// The cast, props and geometry of "How Can a Whisper Cross a Crowded Hall?". People and places are painted; everything that has to act is drawn here.
import React from 'react';
import {Glow, Pic, Txt, back, blink, cl, eo, fontFamily, hOf, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INK = '#3a1a10'; // the warm dark outline of the paintings
export const NAVY = '#1d2440';
export const ROSE = '#e0607e',
  PLUM = '#7a2a62',
  CORAL = '#ff7a5c',
  MARI = '#ffb22e',
  ROYAL = '#2f5fd0',
  MINT = '#5fe0c8';

/* ---- people ---- */
const skin = '#c98a5c';
const PEOPLE = {
  nani_sit: {face: [391, 205, 54], skin: '#c08158', brow: 'none', size: 1.6, lips: '#8a3a3c'},
  nani_wag: {face: [428, 212, 61], skin: '#c08158', brow: 'none', size: 1.7, lips: '#8a3a3c'},
  nani_whisper: {face: [304, 208, 52], skin: '#c08158', brow: 'none', size: 1.6, lips: '#8a3a3c'},
  tara_think: {face: [418, 186, 34], skin, brow: '#2a1a14', size: 1.45},
  tara_whisper: {face: [482, 196, 33], skin, brow: '#2a1a14', size: 1.45},
  tara_kneel: {face: [614, 212, 33], skin, brow: '#2a1a14', size: 1.45, tilt: 8},
  neel_listen: {face: [355, 236, 51], skin: '#c98a5c', brow: '#3a2418', size: 1.6, tilt: -12},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'tara_think');
/** a person standing on the floor with a soft shadow under them */
export const Actor: React.FC<{t: number; id: Who; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; shut?: number; flip?: boolean; o?: number; seed?: number; sh?: number}> = (p) => {
  const w = (p.id.startsWith('nani') ? 0.42 : p.id === 'tara_kneel' ? 0.38 : 0.22) * p.gh * (p.sh ?? 1);
  return (
    <g opacity={p.o ?? 1}>
      <ellipse cx={p.x} cy={p.y - 4} rx={w} ry={w * 0.16} fill="#6a3a2a" opacity={0.28} />
      <Kid {...p} o={1} />
    </g>
  );
};
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** a round portrait of one person: their head, cut from the painting */
// the painted size of every pose, in its own pixels (data/art.json)
const NAT: Record<Who, [number, number]> = {nani_sit: [906, 1368], nani_wag: [863, 1378], nani_whisper: [912, 1344], tara_think: [750, 1418], tara_whisper: [648, 1404], tara_kneel: [932, 1114], neel_listen: [778, 1348]};
export const GOLDR = '#f3c64a';
export const Cameo: React.FC<{t: number; id: Who; x: number; y: number; r: number; mood?: Mood; shut?: number; lx?: number; ly?: number; ring?: string; o?: number; flip?: boolean; zoom?: number}> = ({t, id, x, y, r, mood = 'calm', shut = 0, lx = 0, ly = 0, ring = GOLDR, o = 1, flip, zoom = 1}) => {
  if (o <= 0 || r <= 0) return null;
  const f = PEOPLE[id].face,
    [W, H] = NAT[id],
    k = (r / (f[2] * 4.4)) * zoom,
    gh = k * 1418;
  const cid = `cam${id}${Math.round(x)}${Math.round(y)}`;
  return (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <circle r={r + 12} fill={ring} stroke={INK} strokeWidth={4} />
      <clipPath id={cid}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill="#fff4dc" />
      <g clipPath={`url(#${cid})`}>
        <Glow x={0} y={0} r={r * 1.3} c="#ffe3a6" />
        <Kid t={t} id={id} x={(flip ? 1 : -1) * (f[0] - W / 2) * k} y={(H - f[1]) * k + r * 0.12} gh={gh} mood={mood} shut={shut} lx={lx} ly={ly} flip={flip} />
      </g>
      <circle r={r} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/* ---- shading: one <Paint/> in every scene ---- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".45" stopColor="#e8aa36" />
      <stop offset="1" stopColor="#8d5712" />
    </linearGradient>
    <radialGradient id="pBall" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff6c8" />
      <stop offset=".45" stopColor="#f0b63c" />
      <stop offset="1" stopColor="#8d5712" />
    </radialGradient>
    <radialGradient id="pLaddoo" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#ffe08a" />
      <stop offset=".5" stopColor="#f59a1c" />
      <stop offset="1" stopColor="#b2560a" />
    </radialGradient>
    <linearGradient id="pChina" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f6efe6" />
      <stop offset="1" stopColor="#d6c6b6" />
    </linearGradient>
    <linearGradient id="pRose" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff9fb4" />
      <stop offset="1" stopColor="#c2446a" />
    </linearGradient>
    <linearGradient id="pCake" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff9f0" />
      <stop offset=".7" stopColor="#ffe6ee" />
      <stop offset="1" stopColor="#f2b8c8" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffd27a" />
      <stop offset=".5" stopColor="#e0962e" />
      <stop offset="1" stopColor="#9a5a14" />
    </linearGradient>
    <radialGradient id="pSun" cx=".4" cy=".38" r=".7">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".5" stopColor="#ffd94a" />
      <stop offset="1" stopColor="#ff9a1a" />
    </radialGradient>
    <radialGradient id="pEarth" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#9fe4ff" />
      <stop offset=".55" stopColor="#3a8fe0" />
      <stop offset="1" stopColor="#1c4a9a" />
    </radialGradient>
    <radialGradient id="pWhisp" cx=".4" cy=".35" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#bff7ea" />
      <stop offset="1" stopColor="#3fc8b0" />
    </radialGradient>
    <linearGradient id="pFoil" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3b8" />
      <stop offset=".4" stopColor="#ffc93a" />
      <stop offset=".7" stopColor="#e89a10" />
      <stop offset="1" stopColor="#ffd86a" />
    </linearGradient>
  </defs>
);

/* ---- geometry: polylines ---- */
export const plen = (pts: P[]) => pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0);
/** the point a distance s along a polyline, and the direction there in degrees */
export const along = (pts: P[], s0: number): [number, number, number] => {
  let s = Math.max(0, s0);
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1],
      [bx, by] = pts[i],
      l = Math.hypot(bx - ax, by - ay);
    if (s <= l || i === pts.length - 1) {
      const q = l ? cl(s / l) : 0;
      return [mix(ax, bx, q), mix(ay, by, q), (Math.atan2(by - ay, bx - ax) * 180) / Math.PI];
    }
    s -= l;
  }
  return [pts[0][0], pts[0][1], 0];
};
/** a curve through three points as a polyline (a thrown arc) */
export const arc3 = (a: P, m: P, b: P, n = 24): P[] =>
  [...Array(n + 1)].map((_, i) => {
    const q = i / n;
    return [(1 - q) * (1 - q) * a[0] + 2 * q * (1 - q) * m[0] + q * q * b[0], (1 - q) * (1 - q) * a[1] + 2 * q * (1 - q) * m[1] + q * q * b[1]];
  });

/* ---- the hall seen from above: an ellipse a = 17 m, b = 8 m, c = 15 m, laid on the painted oval of `above` ---- */
export const M = 880 / 17; // pixels per metre
export const EL = {x: 960, y: 555, a: 17 * M, b: 8 * M, c: 15 * M};
export const F1: P = [EL.x - EL.c, EL.y],
  F2: P = [EL.x + EL.c, EL.y];
export const elPt = (g: number, e = EL): P => [e.x + e.a * Math.cos(g), e.y + e.b * Math.sin(g)];
/** where a ray from the left focus, at angle g, meets the wall */
export const fromF1 = (g: number, e = EL): P => {
  const ec = e.c / e.a,
    r = (e.b * e.b) / e.a / (1 - ec * Math.cos(g));
  return [e.x - e.c + r * Math.cos(g), e.y + r * Math.sin(g)];
};
/** a ray from s in direction g, bounced n times off the wall (true reflection) */
export const bounce = (s: P, g: number, n: number, e = EL): P[] => {
  const out: P[] = [s];
  let [x, y] = [s[0] - e.x, s[1] - e.y],
    dx = Math.cos(g),
    dy = Math.sin(g);
  for (let i = 0; i < n; i++) {
    const A = (dx * dx) / (e.a * e.a) + (dy * dy) / (e.b * e.b),
      B = 2 * ((x * dx) / (e.a * e.a) + (y * dy) / (e.b * e.b)),
      C = (x * x) / (e.a * e.a) + (y * y) / (e.b * e.b) - 1,
      k = (-B + Math.sqrt(Math.max(0, B * B - 4 * A * C))) / (2 * A);
    x += dx * k;
    y += dy * k;
    out.push([x + e.x, y + e.y]);
    let nx = x / (e.a * e.a),
      ny = y / (e.b * e.b);
    const l = Math.hypot(nx, ny);
    nx /= l;
    ny /= l;
    const d = dx * nx + dy * ny;
    dx -= 2 * d * nx;
    dy -= 2 * d * ny;
    x += dx * 0.01;
    y += dy * 0.01;
  }
  return out;
};
export const elPath = (e: {x: number; y: number; a: number; b: number}, p = 1, g0 = Math.PI) => {
  const n = Math.max(2, Math.ceil(96 * p));
  return 'M' + [...Array(n + 1)].map((_, i) => elPt(g0 + (i / n) * p * Math.PI * 2, e as typeof EL).map((v) => v.toFixed(1)).join(' ')).join('L');
};

/* ---- the whisper: a little glowing curl with a face, trailing a wavy ribbon ---- */
export const Whisp: React.FC<{t: number; pts: P[]; s: number; len?: number; r?: number; c?: string; o?: number; mood?: 'go' | 'sad' | 'joy'; icon?: React.ReactNode}> = ({t, pts, s, len = 260, r = 22, c = MINT, o = 1, mood = 'go', icon}) => {
  if (o <= 0) return null;
  const L = plen(pts),
    head = Math.min(s, L),
    n = 22,
    tail: P[] = [...Array(n + 1)].map((_, i): P => {
      const u = head - (len * i) / n;
      const [x, y, a] = along(pts, u),
        w = Math.sin(u * 0.05 - t * 14) * r * 0.5 * (i / n + 0.2),
        g = ((a + 90) * Math.PI) / 180;
      return [x + Math.cos(g) * w, y + Math.sin(g) * w];
    }).filter((_, i) => head - (len * i) / n >= 0);
  const [hx, hy, ha] = along(pts, head);
  const d = tail.length > 1 ? 'M' + tail.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') : '';
  const sh = mood === 'sad' ? 1 : blink(t, 0.3);
  return (
    <g opacity={o}>
      {d && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} stroke={c} strokeWidth={r * 0.9} opacity={0.35} />
          <path d={d} stroke="#ffffff" strokeWidth={r * 0.32} opacity={0.9} />
        </g>
      )}
      <Glow x={hx} y={hy} r={r * 3.2} c={c} o={0.7} />
      <g transform={`translate(${hx} ${hy}) rotate(${mood === 'sad' ? 0 : sn(t, 0.6) * 10})`}>
        <path d={`M0 ${-r}C${r * 0.9} ${-r} ${r * 1.1} ${r * 0.9} 0 ${r}C${-r * 1.2} ${r} ${-r * 1.1} ${-r * 0.2} ${-r * 0.4} ${-r * 0.5}`} fill="url(#pWhisp)" stroke="#1d7a6c" strokeWidth={r * 0.1} transform={`rotate(${ha * 0 + 0})`} />
        {[-1, 1].map((k) =>
          mood === 'joy' || sh > 0.6 ? (
            <path key={k} d={`M${k * r * 0.32 - r * 0.14} ${-r * 0.05}q${r * 0.14} ${mood === 'joy' ? -r * 0.2 : r * 0.16} ${r * 0.28} 0`} stroke={NAVY} strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
          ) : (
            <ellipse key={k} cx={k * r * 0.32} cy={-r * 0.05} rx={r * 0.12} ry={r * 0.16} fill={NAVY} />
          ),
        )}
        <path d={mood === 'sad' ? `M${-r * 0.18} ${r * 0.42}q${r * 0.18} ${-r * 0.14} ${r * 0.36} 0` : `M${-r * 0.2} ${r * 0.3}q${r * 0.2} ${r * 0.2} ${r * 0.4} 0`} stroke={NAVY} strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />
      </g>
      {icon && <g transform={`translate(${hx} ${hy - r * 2.4}) scale(${r / 22})`}>{icon}</g>}
    </g>
  );
};

/* ---- a speech bubble that points at a mouth ---- */
export const Bubble: React.FC<{t: number; a: number; b?: number; x: number; y: number; tx: number; ty: number; s?: number; c?: string; fg?: string; children: string; whisper?: boolean}> = ({t, a, b = 1e9, x, y, tx, ty, s = 64, c = '#fffaf0', fg = NAVY, children, whisper}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, (q) => q)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[iIl.,!' ]/.test(ch) ? 0.36 : /[A-Z0-9]/.test(ch) ? 0.74 : 0.6), 0) * s + s * 1.2,
    h = s * 1.7;
  const ang = Math.atan2(ty - y, tx - x),
    bx = Math.cos(ang) * Math.min(w * 0.3, 60),
    by = h * 0.3;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.3) * 4}) scale(${p})`}>
      <path d={`M${bx - 22} ${by}L${tx - x} ${ty - y}L${bx + 22} ${by}Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={c} stroke={INK} strokeWidth={5} strokeDasharray={whisper ? '16 10' : undefined} />
      <path d={`M${bx - 18} ${by - 6}L${bx + 18} ${by - 6}`} stroke={c} strokeWidth={14} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg} fontStyle={whisper ? 'italic' : undefined}>
        {children}
      </text>
    </g>
  );
};

/* ---- props ---- */
/** a gilded side table with Nani's tea on it; cup = how high the cup still is above its saucer (0 = down) */
export const TeaTable: React.FC<{t: number; x: number; y: number; s?: number; cup?: number; steam?: number; bare?: boolean}> = ({t, x, y, s = 1, cup = 0, steam = 1, bare}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cy={2} rx={90} ry={14} fill="#6a3a2a" opacity=".25" stroke="none" />
    <path d="M-12 -6L-10 -150H10L12 -6Z" fill="url(#pBrass)" />
    <path d="M-60 0Q-40 -30 -10 -40M60 0Q40 -30 10 -40M0 0V-40" fill="none" strokeWidth={9} stroke="#c58a24" />
    <ellipse cy={-152} rx={96} ry={20} fill="#fff6e6" />
    <path d="M-96 -152V-140A96 20 0 0 0 96 -140V-152" fill="url(#pBrass)" />
    {!bare && <ellipse cx={0} cy={-160} rx={58} ry={11} fill="url(#pChina)" />}
    {!bare && <g transform={`translate(0 ${-cup * 90})`}>
      <path d="M-34 -196H34Q32 -160 0 -160Q-32 -160 -34 -196Z" fill="url(#pChina)" />
      <path d="M33 -188Q56 -188 50 -174Q46 -166 30 -168" fill="none" strokeWidth={6} />
      <path d="M-30 -182H30" stroke="#e8607e" strokeWidth={5} />
      <ellipse cy={-196} rx={34} ry={7} fill="#c87a3a" />
      {[0, 1, 2].map((i) => {
        const q = (t * 0.6 + i / 3) % 1;
        return <path key={i} d={`M${-14 + i * 14} ${-206 - q * 70}q12 -14 0 -28q-12 -14 0 -28`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={steam * Math.sin(q * Math.PI) * 0.8} />;
      })}
    </g>}
  </g>
);
/** a laddoo: a round orange sweet */
export const Laddoo: React.FC<{x: number; y: number; r?: number; bite?: number}> = ({x, y, r = 26, bite = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="url(#pLaddoo)" stroke={INK} strokeWidth={r * 0.1} />
    {[...Array(9)].map((_, i) => (
      <circle key={i} cx={(rnd(i) - 0.5) * r * 1.3} cy={(rnd(i * 3) - 0.5) * r * 1.3} r={r * 0.07} fill="#fff3c0" opacity=".8" />
    ))}
    <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.25} ry={r * 0.14} fill="#fff" opacity=".6" transform={`rotate(-30 ${-r * 0.35} ${-r * 0.4})`} />
    {bite > 0 && <circle cx={r * 0.85} cy={-r * 0.5} r={r * 0.45 * bite} fill="#ffe7b0" />}
  </g>
);
/** a brass pin seen from the side: the point is at 0,0 */
export const PinSide: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3}>
    <path d="M-3 -70L0 0L3 -70Z" fill="#cfd8dc" />
    <circle cy={-84} r={18} fill="url(#pBall)" />
    <ellipse cx={-6} cy={-90} rx={6} ry={4} fill="#fff" stroke="none" opacity=".8" />
  </g>
);
/** a brass pin pressed into paper, seen from above */
export const PinTop: React.FC<{x: number; y: number; r?: number; drop?: number}> = ({x, y, r = 22, drop = 0}) => (
  <g>
    <ellipse cx={x + r * 0.5 + drop * 40} cy={y + r * 0.5 + drop * 40} rx={r * (1 + drop * 0.4)} ry={r * (1 + drop * 0.4)} fill="#5a3a20" opacity={0.3 * (1 - drop * 0.6)} />
    <g transform={`translate(${x} ${y - drop * 160}) scale(${1 + drop * 0.6})`}>
      <circle r={r} fill="url(#pBall)" stroke={INK} strokeWidth={4} />
      <ellipse cx={-r * 0.35} cy={-r * 0.38} rx={r * 0.3} ry={r * 0.2} fill="#fff" opacity=".8" />
    </g>
  </g>
);
/** a pencil with a face, its point at 0,0, leaning back by `a` degrees */
export const Pencil: React.FC<{t: number; x: number; y: number; s?: number; a?: number; mood?: 'calm' | 'joy' | 'dizzy'}> = ({t, x, y, s = 1, a = 20, mood = 'calm'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 0L-16 -46H16Z" fill="#ffe0b0" />
    <path d="M0 0L-5 -15H5Z" fill={NAVY} />
    <rect x={-20} y={-250} width={40} height={204} fill={MARI} />
    <rect x={-20} y={-250} width={13} height={204} fill="#ffd56a" stroke="none" />
    <rect x={-20} y={-280} width={40} height={30} fill="#d8d8e0" />
    <rect x={-20} y={-314} width={40} height={36} rx={10} fill={ROSE} />
    <g transform="translate(0 -150)">
      {[-9, 9].map((d) => (mood === 'joy' ? <path key={d} d={`M${d - 5} 0q5 -7 10 0`} fill="none" strokeWidth={3} /> : mood === 'dizzy' ? <path key={d} d={`M${d - 5} -5l10 10m0 -10l-10 10`} strokeWidth={3} /> : <circle key={d} cx={d} r={5 - 4 * blink(t, 2)} fill={NAVY} stroke="none" />))}
      <path d="M-7 13q7 8 14 0" fill="none" strokeWidth={3} />
    </g>
  </g>
);
/** a yellow measuring tape running from a case at x0 to a hook at x1, on a floor at y */
export const Tape: React.FC<{x0: number; x1: number; y: number; s?: number; marks?: number}> = ({x0, x1, y, s = 1, marks = 60}) => {
  const L = x1 - x0,
    step = Math.max(10, marks * s);
  return (
    <g>
      <rect x={Math.min(x0, x1)} y={y - 12 * s} width={Math.abs(L)} height={18 * s} fill="#ffd23a" stroke={INK} strokeWidth={3} />
      {[...Array(Math.max(0, Math.floor(Math.abs(L) / step)))].map((_, i) => (
        <rect key={i} x={x0 + Math.sign(L) * (i + 1) * step - 1.5} y={y - 12 * s} width={3} height={(i % 5 === 4 ? 14 : 8) * s} fill={INK} />
      ))}
      <rect x={x1 - 4 * s} y={y - 22 * s} width={8 * s} height={30 * s} rx={2} fill="url(#pBrass)" stroke={INK} strokeWidth={3} />
      <g transform={`translate(${x0} ${y - 30 * s}) scale(${s})`} stroke={INK} strokeWidth={4}>
        <rect x={-44} y={-30} width={88} height={78} rx={20} fill={CORAL} />
        <circle cy={8} r={22} fill="#fff1e0" />
        <circle cy={8} r={8} fill={INK} />
      </g>
    </g>
  );
};
/** a stopwatch */
export const Clock: React.FC<{x: number; y: number; r?: number; f: number; label?: string}> = ({x, y, r = 80, f, label}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={r * 0.06}>
    <rect x={-r * 0.15} y={-r * 1.3} width={r * 0.3} height={r * 0.3} rx={r * 0.06} fill="url(#pBrass)" />
    <circle r={r * 1.08} fill="url(#pBrass)" />
    <circle r={r * 0.9} fill="#fffaf0" />
    <path d={`M0 0L0 ${-r * 0.82}A${r * 0.82} ${r * 0.82} 0 ${f > 0.5 ? 1 : 0} 1 ${Math.sin(f * Math.PI * 2) * r * 0.82} ${-Math.cos(f * Math.PI * 2) * r * 0.82}Z`} fill={MINT} opacity=".55" stroke="none" />
    <path d={`M0 0L${Math.sin(f * Math.PI * 2) * r * 0.75} ${-Math.cos(f * Math.PI * 2) * r * 0.75}`} strokeWidth={r * 0.08} strokeLinecap="round" stroke={CORAL} />
    <circle r={r * 0.1} fill={INK} />
    {label && (
      <Txt x={0} y={r * 1.75} s={r * 0.6} c={NAVY}>
        {label}
      </Txt>
    )}
  </g>
);
/** a bhangra dancer in kurta and pagri, shaded like the paintings; up = how high the leap, flat = deflated (0..1) */
const PAGRI: Record<string, string> = {[CORAL]: MARI, [ROYAL]: CORAL, [ROSE]: ROYAL, [MARI]: PLUM, [PLUM]: MARI};
export const Dancer: React.FC<{t: number; x: number; y: number; s?: number; c?: string; up?: number; flat?: number; seed?: number}> = ({t, x, y, s = 1, c = CORAL, up = 0, flat = 0, seed = 0}) => {
  const k = Math.sin(t * 7 + seed * 2),
    sq = 1 - flat * 0.85,
    pg = PAGRI[c] || MARI,
    sk = ['#c98a5c', '#b87a4e', '#d69a6a'][seed % 3];
  if (s <= 0.001) return null;
  const leg = `M-8 -72L${-22 - k * 6} -10M8 -72L${20 + k * 8} ${-14 - Math.max(0, k) * 20}`,
    arm = `M-20 -140L${-46 - k * 6} ${-190 + k * 8}M20 -140L${46 + k * 6} ${-196 - k * 8}`;
  return (
    <g transform={`translate(${x} ${y - up}) scale(${s * (1 + flat * 0.5)} ${s * sq})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={up / s} rx={36} ry={7} fill="#5a2a2a" opacity={0.25} />
      <path d={leg} fill="none" stroke={INK} strokeWidth={17} />
      <path d={leg} fill="none" stroke="#fff4e0" strokeWidth={11} />
      <ellipse cx={-23 - k * 6} cy={-8} rx={10} ry={6} fill={MARI} stroke={INK} strokeWidth={3} />
      <ellipse cx={21 + k * 8} cy={-12 - Math.max(0, k) * 20} rx={10} ry={6} fill={MARI} stroke={INK} strokeWidth={3} />
      <path d={arm} fill="none" stroke={INK} strokeWidth={16} />
      <path d={arm} fill="none" stroke={c} strokeWidth={10} />
      <circle cx={-46 - k * 6} cy={-196 + k * 8} r={8} fill={sk} stroke={INK} strokeWidth={3} />
      <circle cx={46 + k * 6} cy={-202 - k * 8} r={8} fill={sk} stroke={INK} strokeWidth={3} />
      <path d="M-26 -150Q-34 -80 -30 -62H30Q34 -80 26 -150Q0 -160 -26 -150Z" fill={c} stroke={INK} strokeWidth={4} />
      <path d="M-26 -150Q-34 -80 -30 -62H-6Q-14 -100 -8 -152Q-18 -154 -26 -150Z" fill="#fff" opacity={0.28} />
      <path d="M26 -150Q34 -80 30 -62H16Q22 -100 18 -152Z" fill={INK} opacity={0.16} />
      <path d="M-30 -66H30" stroke={MARI} strokeWidth={6} />
      <path d="M-22 -146L22 -96" stroke={MARI} strokeWidth={7} opacity={0.9} />
      <rect x={-7} y={-166} width={14} height={14} fill={sk} stroke={INK} strokeWidth={3} />
      <circle cy={-178} r={20} fill={sk} stroke={INK} strokeWidth={3} />
      <ellipse cx={-7} cy={-178} rx={2.6} ry={3.6 * (1 - blink(t, 1.7 + seed * 0.3))} fill={NAVY} />
      <ellipse cx={7} cy={-178} rx={2.6} ry={3.6 * (1 - blink(t, 1.7 + seed * 0.3))} fill={NAVY} />
      <path d="M-7 -169Q0 -162 7 -169" fill="#fff" stroke={NAVY} strokeWidth={2.4} />
      <path d="M-22 -184Q-20 -212 0 -214Q22 -212 23 -186Q8 -196 -22 -184Z" fill={pg} stroke={INK} strokeWidth={3.5} />
      <path d="M-18 -196Q0 -206 20 -194" fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} />
      <path d={`M12 -208q14 -16 ${10 + k * 3} -34q-14 10 -18 30Z`} fill={pg} stroke={INK} strokeWidth={3} />
    </g>
  );
};
/** a dessert trolley carrying the birthday cake */
export const Trolley: React.FC<{x: number; y: number; s?: number; roll?: number}> = ({x, y, s = 1, roll = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cy={4} rx={130} ry={14} fill="#3a2a1a" opacity={0.22} stroke="none" />
    {[-90, 90].map((d) => (
      <g key={d} transform={`translate(${d} -18) rotate(${roll * 57})`}>
        <circle r={18} fill="url(#pBrass)" />
        <path d="M-12 0H12M0 -12V12" strokeWidth={3} />
      </g>
    ))}
    <path d="M-110 -40V-150M110 -40V-150" stroke="#c58a24" strokeWidth={10} strokeLinecap="round" />
    <rect x={-124} y={-52} width={248} height={18} rx={8} fill="url(#pBrass)" />
    <rect x={-124} y={-162} width={248} height={18} rx={8} fill="url(#pBrass)" />
    <path d="M-124 -144Q-60 -120 0 -144Q60 -120 124 -144V-110Q60 -90 0 -112Q-60 -90 -124 -110Z" fill="#fff8ef" />
    <path d="M110 -150Q160 -160 150 -200" fill="none" stroke="#c58a24" strokeWidth={9} strokeLinecap="round" />
    <Cake x={0} y={-162} s={0.9} />
  </g>
);
/** a five-tier birthday cake; crack splits it (0..1) */
export const Cake: React.FC<{x: number; y: number; s?: number; crack?: number}> = ({x, y, s = 1, crack = 0}) => {
  const half = (d: number) => (
    <g transform={`translate(${d * crack * 46} ${crack * crack * 30}) rotate(${d * crack * 16} 0 0)`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const w = 120 - i * 20,
          h = 30,
          x0 = d < 0 ? -w / 2 : 0;
        return (
          <g key={i}>
            <path d={d < 0 ? `M0 ${-h * i}H${x0 + 6}Q${x0} ${-h * i} ${x0} ${-h * i - 6}V${-h * (i + 1) + 6}Q${x0} ${-h * (i + 1)} ${x0 + 6} ${-h * (i + 1)}H0` : `M0 ${-h * i}H${w / 2 - 6}Q${w / 2} ${-h * i} ${w / 2} ${-h * i - 6}V${-h * (i + 1) + 6}Q${w / 2} ${-h * (i + 1)} ${w / 2 - 6} ${-h * (i + 1)}H0`} fill="url(#pCake)" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
            <path d={`M${x0} ${-h * (i + 1) + 6}${[...Array(3)].map(() => `q${w / 12} 12 ${w / 6} 0`).join('')}`} fill="none" stroke={ROSE} strokeWidth={4} />
            {crack > 0.02 && <path d={`M0 ${-h * i}l${d * 5} ${-h * 0.3}l${-d * 6} ${-h * 0.4}L0 ${-h * (i + 1)}`} fill="none" stroke={INK} strokeWidth={3} />}
          </g>
        );
      })}
      {d > 0 && (
        <g>
          <rect x={-3} y={-186} width={6} height={36} fill="#fff" stroke={INK} strokeWidth={2} />
          <path d="M0 -206q8 10 0 16q-8 -6 0 -16Z" fill={MARI} />
        </g>
      )}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={2} rx={80} ry={10} fill="#5a2a2a" opacity=".25" />
      {half(-1)}
      {half(1)}
    </g>
  );
};
export const Note: React.FC<{x: number; y: number; s?: number; c?: string; a?: number; o?: number}> = ({x, y, s = 1, c = PLUM, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={3}>
    <path d="M10 -60V0M10 -60Q34 -50 36 -30" fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" />
    <ellipse cx={-2} cy={2} rx={15} ry={11} fill={c} transform="rotate(-24 -2 2)" />
  </g>
);
/** an old brass bell push, ringing */
export const Bell: React.FC<{t: number; x: number; y: number; s?: number; ring: number}> = ({t, x, y, s = 1, ring}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${ring * Math.sin(t * 40) * 14})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-50 20Q-50 -60 0 -64Q50 -60 50 20L62 34H-62Z" fill="url(#pBrass)" />
    <circle cy={44} r={14} fill="url(#pBall)" />
    <circle cy={-72} r={10} fill="url(#pBall)" />
    <path d="M-30 -30Q-26 -48 -10 -52" stroke="#fff" strokeWidth={7} fill="none" opacity=".7" strokeLinecap="round" />
    {ring > 0 &&
      [1, 2, 3].map((i) => {
        const q = (t * 2 + i / 3) % 1;
        return <path key={i} d={`M${70 + q * 50} -40q${20} 30 0 60M${-70 - q * 50} -40q-20 30 0 60`} fill="none" stroke={MARI} strokeWidth={6} opacity={ring * (1 - q)} strokeLinecap="round" />;
      })}
  </g>
);
/** a rose telephone that hops when it rings */
export const Phone: React.FC<{t: number; x: number; y: number; s?: number; ring: number}> = ({t, x, y, s = 1, ring}) => {
  const hop = ring * Math.abs(Math.sin(t * 22)) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <ellipse cy={4} rx={70} ry={10} fill="#5a2a2a" opacity=".25" stroke="none" />
      <g transform={`translate(0 ${-hop}) rotate(${ring * Math.sin(t * 30) * 5})`}>
        <path d="M-62 0L-46 -60H46L62 0Z" fill="url(#pRose)" />
        <circle cy={-30} r={24} fill="#fff4e6" />
        {[...Array(8)].map((_, i) => (
          <circle key={i} cx={Math.cos(i * 0.75) * 15} cy={-30 + Math.sin(i * 0.75) * 15} r={3.5} fill={INK} stroke="none" />
        ))}
        <g transform={`translate(0 ${-70 - hop * 1.4}) rotate(${ring * Math.sin(t * 26) * 9})`}>
          <path d="M-70 4Q-74 -22 -50 -22H50Q74 -22 70 4L50 8Q46 -6 30 -6H-30Q-46 -6 -50 8Z" fill="url(#pRose)" />
        </g>
      </g>
      {ring > 0 &&
        [1, 2].map((i) => {
          const q = (t * 2.4 + i / 2) % 1;
          return <path key={i} d={`M${80 + q * 40} -110q22 30 0 60M${-80 - q * 40} -110q-22 30 0 60`} fill="none" stroke={ROSE} strokeWidth={6} opacity={ring * (1 - q)} strokeLinecap="round" />;
        })}
    </g>
  );
};
/** a small engraved brass plate */
export const Plate: React.FC<{x: number; y: number; s?: number; text: string; shine?: number}> = ({x, y, s = 1, text, shine = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-38} width={180} height={76} rx={14} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
    <rect x={-78} y={-27} width={156} height={54} rx={9} fill="none" stroke="#8d5712" strokeWidth={3} />
    <Txt x={0} y={16} s={44} c="#5a3008">
      {text}
    </Txt>
    <rect x={-90 + shine * 220} y={-38} width={26} height={76} fill="#fff" opacity={0.5 * Math.sin(cl(shine) * Math.PI)} transform={`skewX(-20)`} />
  </g>
);
/** an X marked on the floor, glowing; k squashes it for a floor seen at a low angle */
export const Xmark: React.FC<{t: number; x: number; y: number; r?: number; k?: number; on: number; c?: string}> = ({t, x, y, r = 60, k = 0.3, on, c = MARI}) =>
  on <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${on} ${on * k})`}>
      <circle r={r * 1.8} fill={c} opacity={0.25 + 0.1 * sn(t, 0.8)} />
      <path d={`M${-r} ${-r}L${r} ${r}M${r} ${-r}L${-r} ${r}`} stroke={INK} strokeWidth={r * 0.42} strokeLinecap="round" />
      <path d={`M${-r} ${-r}L${r} ${r}M${r} ${-r}L${-r} ${r}`} stroke={c} strokeWidth={r * 0.28} strokeLinecap="round" />
    </g>
  );
/** the Sun, with a face */
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; mood?: 'calm' | 'sly'}> = ({t, x, y, r = 60, mood = 'calm'}) => (
  <g>
    <Glow x={x} y={y} r={r * 3.2} c="#ffd76a" o={0.8} />
    <g transform={`translate(${x} ${y}) rotate(${t * 8})`}>
      {[...Array(12)].map((_, i) => (
        <path key={i} d={`M${-r * 0.16} ${-r * 1.05}L0 ${-r * (1.45 + 0.08 * sn(t, 0.9, i / 4))}L${r * 0.16} ${-r * 1.05}Z`} fill="#ffc23a" stroke="#c76a10" strokeWidth={3} transform={`rotate(${i * 30})`} />
      ))}
    </g>
    <circle cx={x} cy={y} r={r} fill="url(#pSun)" stroke="#c76a10" strokeWidth={4} />
    {[-1, 1].map((k) => (mood === 'sly' ? <path key={k} d={`M${x + k * r * 0.34 - r * 0.14} ${y - r * 0.1}h${r * 0.28}`} stroke="#7a3a08" strokeWidth={r * 0.09} strokeLinecap="round" /> : <ellipse key={k} cx={x + k * r * 0.34} cy={y - r * 0.1} rx={r * 0.09} ry={r * 0.13 * (1 - blink(t, 1.3))} fill="#7a3a08" />))}
    <path d={`M${x - r * 0.3} ${y + r * 0.3}q${r * 0.3} ${r * 0.25} ${r * 0.6} 0`} stroke="#7a3a08" strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />
  </g>
);
export const Earth: React.FC<{t: number; x: number; y: number; r?: number}> = ({t, x, y, r = 26}) => (
  <g transform={`translate(${x} ${y})`}>
    <Glow x={0} y={0} r={r * 2.2} c="#bfe8ff" o={0.6} />
    <circle r={r} fill="url(#pEarth)" stroke="#123a7a" strokeWidth={3} />
    <path d={`M${-r * 0.6} ${-r * 0.3}q${r * 0.3} ${-r * 0.4} ${r * 0.6} ${-r * 0.1}q${r * 0.1} ${r * 0.4} ${-r * 0.3} ${r * 0.5}z M${r * 0.1} ${r * 0.2}q${r * 0.4} ${-r * 0.1} ${r * 0.5} ${r * 0.3}q${-r * 0.2} ${r * 0.3} ${-r * 0.5} 0z`} fill="#5fcf7a" stroke="#2a7a3a" strokeWidth={2} />
    {[-1, 1].map((k) => (
      <ellipse key={k} cx={k * r * 0.3} cy={-r * 0.05} rx={r * 0.09} ry={r * 0.13 * (1 - blink(t, 0.7))} fill={NAVY} />
    ))}
    <path d={`M${-r * 0.2} ${r * 0.28}q${r * 0.2} ${r * 0.15} ${r * 0.4} 0`} stroke={NAVY} strokeWidth={r * 0.08} fill="none" strokeLinecap="round" />
  </g>
);
/** Nani's chair, drawn small, empty */
export const MiniChair: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-34 0V-40M34 0V-40" stroke="#c58a24" strokeWidth={8} strokeLinecap="round" />
    <path d="M-32 -120Q-36 -170 0 -176Q36 -170 32 -120L30 -60H-30Z" fill="url(#pRose)" />
    <path d="M-32 -120Q-36 -170 0 -176Q36 -170 32 -120" fill="none" stroke="#e8aa36" strokeWidth={9} />
    <rect x={-44} y={-64} width={88} height={26} rx={10} fill="url(#pRose)" />
    <path d="M-44 -64Q-56 -90 -40 -96M44 -64Q56 -90 40 -96" fill="none" stroke="#e8aa36" strokeWidth={8} strokeLinecap="round" />
  </g>
);
/** a rugby ball */
export const Rugby: React.FC<{x: number; y: number; rx: number; ry: number; o?: number}> = ({x, y, rx, ry, o = 1}) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d={`M${-rx} 0Q${-rx * 0.6} ${-ry * 1.35} 0 ${-ry * 1.35}Q${rx * 0.6} ${-ry * 1.35} ${rx} 0Q${rx * 0.6} ${ry * 1.35} 0 ${ry * 1.35}Q${-rx * 0.6} ${ry * 1.35} ${-rx} 0Z`} fill="#c8743a" stroke={INK} strokeWidth={6} />
    <path d={`M${-rx * 0.7} ${-ry * 0.5}Q0 ${-ry * 1.05} ${rx * 0.7} ${-ry * 0.5}`} stroke="#fff" strokeWidth={8} fill="none" opacity=".5" strokeLinecap="round" />
    <path d={`M${-rx * 0.3} 0H${rx * 0.3}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    {[-2, -1, 0, 1, 2].map((i) => (
      <path key={i} d={`M${i * rx * 0.1} -14V14`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
    ))}
  </g>
);
/** gold foil birthday balloons shaped as letters */
export const Balloon: React.FC<{t: number; x: number; y: number; s?: number; ch: string; seed?: number; p?: number}> = ({t, x, y, s = 1, ch, seed = 0, p = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x + sn(t, 3.3, seed) * 8} ${y + sn(t, 2.7, seed) * 10 + (1 - p) * 300}) rotate(${sn(t, 4.1, seed) * 4}) scale(${s})`}>
      <path d={`M0 110Q${10 + sn(t, 2, seed) * 8} 200 -4 300`} stroke="#fff4d0" strokeWidth={3} fill="none" />
      <text textAnchor="middle" y={100} fontFamily={fontFamily} fontWeight={800} fontSize={240} fill="url(#pFoil)" stroke="#a8660a" strokeWidth={6} strokeLinejoin="round">
        {ch}
      </text>
      <ellipse cx={-30} cy={-40} rx={14} ry={40} fill="#fff" opacity=".55" transform="rotate(18 -30 -40)" />
    </g>
  );
/** a soft light shaft falling from a chandelier */
export const Shaft: React.FC<{t: number; x: number; y: number; w?: number; h?: number; o?: number; seed?: number}> = ({t, x, y, w = 260, h = 900, o = 0.18, seed = 0}) => (
  <polygon points={`${x - w * 0.15},${y} ${x + w * 0.15},${y} ${x + w * 0.6 + sn(t, 6, seed) * 20},${y + h} ${x - w * 0.6 + sn(t, 6, seed) * 20},${y + h}`} fill="#fff1c0" opacity={o * (0.8 + 0.2 * sn(t, 3.3, seed))} style={{mixBlendMode: 'screen'}} />
);
/** an ear, drawn simply, that can glow */
export const mixGold = (p: number) => mixc('#ffffff', '#ffd23a', p);
export {eo};
