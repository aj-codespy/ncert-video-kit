// The cast, props and sets of "How Do You Fold the Biggest Box from One Sheet?".
// People and places are painted (pictures.json). The card, every box, the laddoos and the graph are drawn here,
// to scale with each other: a box is built in 3D from the side of the sheet and the size of the cut.
import React from 'react';
import {Glow, Spark, cl, eo, fontFamily, makePeople, mix, mixc, pr, rnd, sn, back, type Mood, type P, type Person} from '@kit';

export const INKY = '#4a2306'; // the warm dark outline of the paintings
export const NAVY = '#1d2a5c';
export const MAG = '#c2185b';
export const SAFF = '#ff8a1f';
export const GOLDC = '#f2b632';

/* ---- the family: faces read from work/check/heads.jpg (picture pixels) ---- */
const zoya = {skin: '#db8e5d', brow: '#2a1a12', lips: '#8a2f35', size: 1.15};
const vicky = {skin: '#dd9462', brow: '#2a1a12', mouth: false, size: 1.2};
const dadi = {skin: '#de9e72', brow: 'none', mouth: false};
const PEOPLE = {
  zoya_think: {face: [194, 164, 33], ...zoya, tilt: 3},
  zoya_write: {face: [492, 208, 27], ...zoya, size: 1.0, tilt: 24},
  zoya_cheer: {face: [306, 206, 35], ...zoya},
  vicky_proud: {face: [347, 150, 37], ...vicky},
  vicky_cut: {face: [438, 150, 30], ...vicky, size: 1.05, tilt: 4},
  dadi_hold: {face: [230, 163, 46], ...dadi, size: 1.45},
  dadi_pour: {face: [357, 184, 33], ...dadi, size: 1.1, tilt: 8},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
const P0 = makePeople(PEOPLE as Record<Who, Person>, 'zoya_think');
export const at = P0.at;
/** Dadi's mouth sits low under her painted glasses, so it is drawn here instead of by the kit */
const MOUTH: Partial<Record<Who, [number, number, number]>> = {dadi_hold: [230, 236, 1.5], dadi_pour: [352, 250, 1.1]};
export const Kid: React.FC<{t: number; id: Who; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; seed?: number; shut?: number}> = (p) => {
  const m = MOUTH[p.id];
  if (!m) return <P0.Kid {...p} />;
  const [ax, ay] = at(p.id, p.x, p.y, p.gh, m[0], m[1], p.flip),
    [bx] = at(p.id, p.x, p.y, p.gh, m[0] + 100, m[1], p.flip),
    k = (Math.abs(bx - ax) / 100) * m[2],
    happy = p.mood === 'happy' || p.mood === 'laugh' || p.mood === 'happy2';
  return (
    <g>
      <P0.Kid {...p} />
      {(p.o ?? 1) > 0 && (
        <g transform={`rotate(${p.a || 0} ${p.x} ${p.y}) translate(${ax} ${ay}) scale(${k})`} opacity={p.o ?? 1}>
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * 44} cy={-12} rx={11} ry={7} fill="#f0584a" opacity=".3" />
          ))}
          {p.mood === 'shock' ? (
            <ellipse rx={8} ry={11} fill="#6b2230" />
          ) : (
            <path d={happy ? 'M-17 -4Q0 16 17 -4' : 'M-14 0Q0 9 14 0'} stroke="#7c2f33" strokeWidth={5} fill={happy ? '#a8323a' : 'none'} strokeLinecap="round" strokeLinejoin="round" />
          )}
        </g>
      )}
    </g>
  );
};
/** a soft shadow on the floor under someone */
export const Foot: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#5a2a10" opacity={o} />;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** colours shared by every scene: put one <Paint/> in each */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="pLad" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffe08a" />
      <stop offset=".45" stopColor="#ffab2e" />
      <stop offset="1" stopColor="#d4600c" />
    </radialGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".45" stopColor="#c9d3dc" />
      <stop offset=".6" stopColor="#8f9caa" />
      <stop offset="1" stopColor="#dfe6ec" />
    </linearGradient>
    <linearGradient id="pSilver" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".35" stopColor="#d6dde4" />
      <stop offset=".7" stopColor="#9aa7b4" />
      <stop offset="1" stopColor="#e8edf1" />
    </linearGradient>
    <linearGradient id="pGoldBar" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff1a8" />
      <stop offset=".5" stopColor="#f2b632" />
      <stop offset="1" stopColor="#a86a0e" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffe2a8" />
      <stop offset=".6" stopColor="#e7b46a" />
      <stop offset="1" stopColor="#b47a35" />
    </linearGradient>
    <linearGradient id="pBlue" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5f86e8" />
      <stop offset=".5" stopColor="#2c4fb8" />
      <stop offset="1" stopColor="#1a2f7a" />
    </linearGradient>
    <linearGradient id="pMag" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff6fa8" />
      <stop offset=".5" stopColor="#d81b6a" />
      <stop offset="1" stopColor="#8a0e43" />
    </linearGradient>
    <linearGradient id="pCash" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff4d8" />
      <stop offset=".6" stopColor="#f2d29a" />
      <stop offset="1" stopColor="#c8975a" />
    </linearGradient>
    <linearGradient id="pCard" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff6cf" />
      <stop offset=".5" stopColor="#fbe7a6" />
      <stop offset="1" stopColor="#efd083" />
    </linearGradient>
  </defs>
);

/* ===================================================================== */
/* the box: a square sheet of side a (cm), corners of side c cut and the flaps folded up by f (0 flat .. 1 upright) */
/* ===================================================================== */
type V3 = [number, number, number];
export type View3 = {yaw: number; pitch: number};
const LIGHT: V3 = (() => {
  const v: V3 = [-0.55, -0.45, 0.7],
    n = Math.hypot(...v);
  return v.map((q) => q / n) as V3;
})();
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const rotZ = (p: V3, k: number): V3 => {
  const c = Math.round(Math.cos((k * Math.PI) / 2)),
    s = Math.round(Math.sin((k * Math.PI) / 2));
  return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]];
};
/** world (cm) to screen offset (px per cm = s), plus depth (bigger is farther) */
export const p3 = (q: V3, v: View3, s: number) => {
  const c = Math.cos(v.yaw),
    n = Math.sin(v.yaw),
    X = q[0] * c - q[1] * n,
    Y = q[0] * n + q[1] * c,
    cp = Math.cos(v.pitch),
    sp = Math.sin(v.pitch);
  return {x: X * s, y: (-q[2] * cp - Y * sp) * s, d: Y * cp - q[2] * sp};
};
const viewDir = (v: View3): V3 => {
  // the direction the camera looks, in world coordinates
  const cp = Math.cos(v.pitch),
    sp = Math.sin(v.pitch);
  const f: V3 = [0, cp, -sp];
  const c = Math.cos(-v.yaw),
    n = Math.sin(-v.yaw);
  return [f[0] * c - f[1] * n, f[0] * n + f[1] * c, f[2]];
};
export const vol = (c: number, a = 30) => c * (a - 2 * c) ** 2;

export const Laddoo: React.FC<{x: number; y: number; r: number; a?: number; face?: Mood | 'none'; t?: number; lx?: number; o?: number; squash?: number}> = ({x, y, r, a = 0, face = 'none', t = 0, lx = 0, o = 1, squash = 0}) => {
  if (r <= 0.5 || o <= 0) return null;
  const k = r / 50,
    detail = r > 13;
  return (
    <g transform={`translate(${x} ${y}) scale(${k * (1 + squash * 0.18)} ${k * (1 - squash * 0.18)})`} opacity={o}>
      <g transform={`rotate(${a})`}>
        <circle r={50} fill="url(#pLad)" stroke={INKY} strokeWidth={detail ? 3.2 : 5} />
        {detail &&
          [...Array(26)].map((_, i) => {
            const g = rnd(i * 3.1) * Math.PI * 2,
              d = Math.sqrt(rnd(i * 7.7)) * 41;
            return <circle key={i} cx={Math.cos(g) * d} cy={Math.sin(g) * d} r={3 + rnd(i) * 2.4} fill={i % 3 ? '#ffd36b' : '#c4580a'} opacity={0.85} />;
          })}
        {detail && <path d="M-6 -44q6 -8 13 -1q-6 5 -13 1Z" fill="#9bd36a" stroke={INKY} strokeWidth={1.6} />}
      </g>
      <ellipse cx={-17} cy={-21} rx={14} ry={8} fill="#fff" opacity={0.55} transform="rotate(-30 -17 -21)" />
      {face !== 'none' && (
        <g>
          {[-15, 15].map((d) =>
            face === 'happy' || face === 'laugh' ? (
              <path key={d} d={`M${d - 7} 0q7 -9 14 0`} stroke={INKY} strokeWidth={4} fill="none" strokeLinecap="round" />
            ) : (
              <g key={d}>
                <ellipse cx={d} cy={-2} rx={face === 'shock' ? 9 : 7.5} ry={face === 'shock' ? 12 : 10} fill="#fff" stroke={INKY} strokeWidth={2} />
                <circle cx={d + lx * 3} cy={-1} r={4.4} fill={INKY} />
              </g>
            ),
          )}
          {face === 'shock' ? (
            <ellipse cy={20} rx={6} ry={8} fill="#7c2f1a" />
          ) : face === 'worry' ? (
            <path d="M-10 21Q0 13 10 21" stroke={INKY} strokeWidth={4} fill="none" strokeLinecap="round" />
          ) : (
            <path d="M-11 14Q0 26 11 14Z" fill="#8a2f1a" stroke={INKY} strokeWidth={2.4} strokeLinejoin="round" />
          )}
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={d * 27} cy={12} rx={7} ry={4} fill="#ff6a5a" opacity={0.45} />
          ))}
        </g>
      )}
    </g>
  );
};
export const Cashew: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s / 40})`}>
    <path d="M-26 -6C-30 -26 -4 -34 14 -24C30 -14 30 10 18 22C12 28 4 24 8 16C16 4 10 -10 -2 -12C-12 -14 -14 -4 -18 2C-22 6 -25 2 -26 -6Z" fill="url(#pCash)" stroke={INKY} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-16 -18Q0 -26 14 -18" stroke="#fff" strokeWidth={3} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);

export type Corners = [number, number, number, number];
/**
 * The hero prop. x,y = screen point of the middle of the floor. s = px per cm.
 * snip = how far each cut corner has flown away (0 still there, dashed); n = how many laddoos are inside (radius lr cm);
 * cash = how many cashews stand in it; lift = height of the whole box above its floor (cm), for a lid or a flying box.
 */
export const Box: React.FC<{
  x: number;
  y: number;
  s: number;
  c: number;
  f?: number;
  a?: number;
  v?: View3;
  snip?: Corners;
  show?: boolean;
  n?: number;
  lr?: number;
  cash?: number;
  lift?: number;
  heap?: number;
  ghost?: number;
  glow?: number;
  o?: number;
  shadow?: number;
  spin?: number;
  t?: number;
  border?: boolean;
}> = ({x, y, s, c, f = 1, a = 30, v = {yaw: -0.5, pitch: 0.5}, snip, show = true, n = 0, lr = 2.4, cash = 0, lift = 0, heap = 0, ghost = 1, glow = 0, o = 1, shadow = 0.25, t = 0, border = true}) => {
  if (o <= 0) return null;
  const h = a / 2 - c,
    th = (f * Math.PI) / 2,
    look = viewDir(v),
    P = (q: V3) => p3([q[0], q[1], q[2] + lift], v, s),
    sw = cl(s * 0.12, 1.2, 4);
  type Q = {pts: V3[]; inner: boolean; d: number; kind: 'floor' | 'flap' | 'corner'; k: number; op?: number};
  const quads: Q[] = [];
  const face = (pts: V3[], kind: Q['kind'], k: number, op = 1) => {
    const nrm = cross(sub(pts[1], pts[0]), sub(pts[3], pts[0])),
      inner = dot(nrm, look) < 0,
      d = pts.reduce((m, q) => m + P(q).d, 0) / pts.length;
    quads.push({pts, inner, d, kind, k, op});
  };
  if (h > 0.05) face([[-h, -h, 0], [h, -h, 0], [h, h, 0], [-h, h, 0]], 'floor', 0);
  if (c > 0.01)
    for (let k = 0; k < 4; k++) {
      const base: V3[] = [[h, -h, 0], [h + c * Math.cos(th), -h, c * Math.sin(th)], [h + c * Math.cos(th), h, c * Math.sin(th)], [h, h, 0]];
      if (h > 0.05) face(base.map((q) => rotZ(q, k)), 'flap', k);
      if (show && f < 0.02) {
        const p = snip ? snip[k] : 0;
        if (p < 1) {
          const out = p * c * 1.6,
            up = Math.sin(p * Math.PI) * c * 1.2;
          const sq: V3[] = [[h, h, 0], [h + c, h, 0], [h + c, h + c, 0], [h, h + c, 0]].map((q) => [q[0] + out, q[1] + out, q[2] + up] as V3);
          face(sq.map((q) => rotZ(q, k)), 'corner', k, 1 - p);
        }
      }
    }
  const shade = (q: Q) => {
    const nrm = cross(sub(q.pts[1], q.pts[0]), sub(q.pts[3], q.pts[0])),
      L = Math.hypot(...nrm) || 1,
      nn = nrm.map((z) => (z / L) * (q.inner ? 1 : -1)) as V3,
      lit = cl(0.3 + 0.55 * dot(nn, LIGHT));
    return q.inner ? mixc('#b06a06', '#ffd84e', lit) : mixc('#8a4a02', '#ffbf30', lit);
  };
  const path = (pts: V3[]) => pts.map((q, i) => `${i ? 'L' : 'M'}${P(q).x.toFixed(1)} ${P(q).y.toFixed(1)}`).join('') + 'Z';
  const inset = (pts: V3[], m: number) => {
    const cx = pts.reduce((z, q) => z + q[0], 0) / 4,
      cy = pts.reduce((z, q) => z + q[1], 0) / 4,
      cz = pts.reduce((z, q) => z + q[2], 0) / 4;
    return pts.map((q) => [mix(q[0], cx, m), mix(q[1], cy, m), mix(q[2], cz, m)] as V3);
  };
  const drawQ = (q: Q, i: number) => (
    <g key={'q' + i} opacity={q.op}>
      <path d={path(q.pts)} fill={shade(q)} stroke={q.kind === 'corner' ? '#b07a1a' : '#7a4708'} strokeWidth={sw} strokeLinejoin="round" strokeDasharray={q.kind === 'corner' ? `${sw * 3} ${sw * 2.4}` : undefined} />
      {border && q.kind !== 'corner' && (q.kind === 'floor' || c > 2.5) && (
        <path d={path(inset(q.pts, q.kind === 'floor' ? 0.08 : 0.14))} fill="none" stroke={q.inner ? '#e0a030' : MAG} strokeWidth={sw * 0.8} opacity={q.inner ? 0.7 : 0.75} />
      )}
    </g>
  );
  const floor = quads.filter((q) => q.kind === 'floor'),
    corners = quads.filter((q) => q.kind === 'corner'),
    far = quads.filter((q) => q.kind === 'flap' && q.inner).sort((p, q) => q.d - p.d),
    near = quads.filter((q) => q.kind === 'flap' && !q.inner).sort((p, q) => q.d - p.d);
  /* laddoos packed in layers on the floor, in a fixed shuffled order */
  const lads: {x: number; y: number; d: number; r: number; a: number}[] = [];
  if (n > 0 && h > 0) {
    const per = Math.max(1, Math.floor((2 * h) / (2 * lr))),
      gap = (2 * h) / per,
      cells: {i: number; j: number; k: number; key: number}[] = [];
    for (let k = 0; k < 9; k++) for (let i = 0; i < per; i++) for (let j = 0; j < per; j++) cells.push({i, j, k, key: k + rnd(i * 13.1 + j * 7.3 + k * 3.7) * 0.99});
    const rr = Math.min(lr, gap / 2) * 0.96;
    cells.sort((p, q) => p.key - q.key);
    cells
      .filter((cc) => rr + cc.k * rr * 1.7 <= Math.max(c - rr * 0.2, rr) + heap * rr * 1.7)
      .slice(0, Math.floor(n)).forEach((cc, m) => {
      const r = Math.min(lr, gap / 2) * 0.96,
        q = P([-h + gap * (cc.i + 0.5) + (cc.k % 2) * gap * 0.25, -h + gap * (cc.j + 0.5) + (cc.k % 2) * gap * 0.25, r + cc.k * r * 1.7]);
      lads.push({x: q.x, y: q.y, d: q.d, r: r * s, a: rnd(m) * 360});
    });
    lads.sort((p, q) => q.d - p.d);
  }
  const fp = (k: number) => P([0, 0, 0.7 + k * 1.05]);
  const sh = p3([0, 0, 0], v, s);
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      {shadow > 0 && (
        <ellipse cx={sh.x + s * a * 0.08} cy={sh.y + s * 1.2} rx={s * (h + c * (1 - f) + 2) * 1.05} ry={s * (h + c * (1 - f) + 2) * 0.55 * Math.max(0.25, Math.sin(v.pitch))} fill="#4a1e05" opacity={shadow} />
      )}
      {glow > 0 && <Glow x={sh.x} y={sh.y - s * c * 0.5} r={s * a * 0.9} c="#fff0a0" o={glow} />}
      {floor.map(drawQ)}
      {corners.map((q, i) => drawQ(q, i + 10))}
      {far.map((q, i) => drawQ(q, i + 20))}
      {lads.map((l, i) => (
        <Laddoo key={'l' + i} x={l.x} y={l.y} r={l.r} a={l.a} />
      ))}
      {[...Array(Math.floor(cash))].map((_, i) => {
        const q = fp(i);
        return <Cashew key={'c' + i} x={q.x} y={q.y} s={s * 1.2} a={i % 2 ? 160 : -10} />;
      })}
      <g opacity={ghost}>{near.map((q, i) => drawQ(q, i + 40))}</g>
      {glow > 0 && <Spark x={sh.x + s * h * 0.6} y={sh.y - s * (c + 1)} r={s * 2.2 * (0.6 + 0.4 * Math.abs(sn(t, 1.3)))} c="#fffbe0" o={glow} />}
    </g>
  );
};

/* ---- scissors: pivot at x,y, blades pointing along angle a; open 0..1 ---- */
export const Scissors: React.FC<{x: number; y: number; L?: number; a?: number; open?: number; o?: number}> = ({x, y, L = 220, a = 0, open = 0.3, o = 1}) => {
  const k = L / 220,
    g = open * 17;
  const blade = (d: number) => (
    <g transform={`rotate(${d * g})`}>
      <path d={`M-8 ${-d * 4}L150 ${d * 2}Q160 ${d * 6} 150 ${d * 10}L-6 ${d * 16}Z`} fill="url(#pSteel)" stroke="#3b4652" strokeWidth={3} strokeLinejoin="round" />
      <path d={`M-2 ${d * 3}L140 ${d * 5}`} stroke="#fff" strokeWidth={2.4} opacity={0.8} />
      <path d={`M-6 ${d * 12}Q-40 ${d * 30} -62 ${d * 32}`} stroke="#3b4652" strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d={`M-6 ${d * 12}Q-40 ${d * 30} -62 ${d * 32}`} stroke="url(#pGoldBar)" strokeWidth={8} fill="none" strokeLinecap="round" />
      <ellipse cx={-86} cy={d * 40} rx={30} ry={20} fill="none" stroke="#5a0e2e" strokeWidth={17} />
      <ellipse cx={-86} cy={d * 40} rx={30} ry={20} fill="none" stroke="url(#pMag)" strokeWidth={11} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} opacity={o}>
      {blade(1)}
      {blade(-1)}
      <circle r={9} fill="url(#pGoldBar)" stroke="#5a3a08" strokeWidth={3} />
    </g>
  );
};
/* ---- the pencil: tip at x,y, pointing along angle a ---- */
export const Pencil: React.FC<{x: number; y: number; L?: number; a?: number; o?: number}> = ({x, y, L = 260, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${L / 260})`} opacity={o} strokeLinejoin="round">
    <path d="M0 0L44 -13V13Z" fill="#f6d3a0" stroke={INKY} strokeWidth={3} />
    <path d="M0 0L14 -4V4Z" fill="#2b2b33" />
    <rect x={44} y={-13} width={176} height={26} fill="url(#pBlue)" stroke={NAVY} strokeWidth={3} />
    <path d="M48 -4H216" stroke="#f2c24a" strokeWidth={3} />
    <path d="M48 5H216" stroke="#9fb4ff" strokeWidth={2} opacity={0.6} />
    <rect x={220} y={-14} width={20} height={28} fill="url(#pGoldBar)" stroke="#6a4408" strokeWidth={3} />
    <rect x={240} y={-13} width={22} height={26} rx={9} fill="#ff8fb0" stroke="#8a2347" strokeWidth={3} />
  </g>
);
/* ---- a wooden ruler: left end at x,y; u px per cm; marks = which numbers to print ---- */
export const Ruler: React.FC<{x: number; y: number; u: number; n?: number; w?: number; marks?: number[]; a?: number; o?: number; fs?: number}> = ({x, y, u, n = 15, w = 70, marks = [0, 5, 10, 15], a = 0, o = 1, fs = 40}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
    <rect x={-24} y={6} width={n * u + 48} height={w} rx={8} fill="#5a2a10" opacity={0.25} />
    <rect x={-24} y={0} width={n * u + 48} height={w} rx={8} fill="url(#pWood)" stroke={INKY} strokeWidth={3} />
    {[...Array(n * 2 + 1)].map((_, i) => (
      <path key={i} d={`M${(i * u) / 2} 0v${i % 2 ? w * 0.18 : i % 10 ? w * 0.3 : w * 0.42}`} stroke={INKY} strokeWidth={i % 2 ? 2 : 3} />
    ))}
    {marks.map((m) => (
      <text key={m} x={m * u} y={w * 0.86} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={fs} fill={INKY}>
        {m}
      </text>
    ))}
  </g>
);
/* ---- a rosette ribbon; droop 0 proud .. 1 sad ---- */
export const Ribbon: React.FC<{x: number; y: number; s?: number; c?: string; droop?: number; a?: number; t?: number}> = ({x, y, s = 1, c = 'url(#pMag)', droop = 0, a = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + droop * 35 + sn(t, 2.1) * 3}) scale(${s} ${s * (1 - droop * 0.15)})`} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <path key={d} d={`M0 10L${d * 22} ${90 + droop * 30}L${d * 10} ${78 + droop * 30}L${d * 2} ${96 + droop * 30}Z`} fill={c} stroke="#5a0e2e" strokeWidth={3} transform={`rotate(${d * (12 - droop * 10)})`} />
    ))}
    {[...Array(12)].map((_, i) => (
      <ellipse key={i} cx={0} cy={-30} rx={13} ry={22} fill={c} stroke="#5a0e2e" strokeWidth={2.4} transform={`rotate(${i * 30})`} />
    ))}
    <circle r={26} fill="url(#pGoldBar)" stroke="#6a4408" strokeWidth={3} />
    <Spark x={-8} y={-8} r={9} c="#fffbe0" />
  </g>
);
/* ---- the silver bowl: centre of its rim at x,y, tilted by a degrees ---- */
export const Bowl: React.FC<{x: number; y: number; w?: number; a?: number; full?: number; flip?: boolean}> = ({x, y, w = 260, a = 0, full = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
    <path d={`M${-w / 2} 0Q${-w / 2} ${w * 0.5} 0 ${w * 0.52}Q${w / 2} ${w * 0.5} ${w / 2} 0Z`} fill="url(#pSilver)" stroke="#4b5866" strokeWidth={4} />
    <path d={`M${-w * 0.36} ${w * 0.12}Q${-w * 0.3} ${w * 0.36} ${-w * 0.08} ${w * 0.43}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.75} strokeLinecap="round" />
    <path d={`M${-w * 0.12} ${w * 0.52}h${w * 0.24}l${w * 0.04} ${w * 0.07}h${-w * 0.32}Z`} fill="url(#pSteel)" stroke="#4b5866" strokeWidth={3} />
    {full > 0 &&
      [...Array(7)].map((_, i) => <Laddoo key={i} x={(i - 3) * w * 0.12} y={-w * 0.03 - (i % 2) * w * 0.07} r={w * 0.08} a={i * 50} />)}
    <ellipse cx={0} cy={0} rx={w / 2} ry={w * 0.08} fill="none" stroke="#e9eef2" strokeWidth={9} />
    <ellipse cx={0} cy={0} rx={w / 2} ry={w * 0.08} fill="none" stroke="#4b5866" strokeWidth={3} />
  </g>
);
/* ---- a ring box: lid 0 open .. 1 shut ---- */
export const RingBox: React.FC<{x: number; y: number; s?: number; shut?: number}> = ({x, y, s = 1, shut = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke="#3a0612" strokeWidth={3}>
    <rect x={-50} y={-38} width={100} height={42} rx={8} fill="url(#pMag)" />
    {shut < 0.7 && (
      <g>
        <ellipse cx={0} cy={-46} rx={18} ry={12} fill="none" stroke="url(#pGoldBar)" strokeWidth={7} />
        <path d="M-9 -60L0 -72L9 -60L0 -52Z" fill="#e8f7ff" stroke="#6a8fb0" strokeWidth={2} />
        <Spark x={6} y={-70} r={10} c="#fff" />
      </g>
    )}
    <g transform={`translate(0 -38) rotate(${-110 * (1 - shut)} -50 0)`}>
      <path d="M-52 0Q-52 -34 0 -36Q52 -34 52 0Z" fill="url(#pMag)" />
    </g>
  </g>
);
/* ---- a torn photo of two friends; p = how far the halves have parted ---- */
export const Photo: React.FC<{x: number; y: number; s?: number; p?: number; a?: number}> = ({x, y, s = 1, p = 0, a = 0}) => {
  const half = (d: number) => (
    <g transform={`translate(${d * p * 50} ${p * 30 * (d > 0 ? 1 : -0.4)}) rotate(${d * p * 14})`}>
      <clipPath id={'ph' + d}>
        <path d={d < 0 ? 'M-80 -90H6L-6 -50L8 -10L-6 30L6 90H-80Z' : 'M80 -90H6L-6 -50L8 -10L-6 30L6 90H80Z'} />
      </clipPath>
      <g clipPath={`url(#ph${d})`}>
        <rect x={-74} y={-86} width={148} height={172} rx={4} fill="#fffaf0" stroke="#8a6a50" strokeWidth={3} />
        <rect x={-62} y={-74} width={124} height={118} fill="#9fd0ff" />
        <rect x={-62} y={14} width={124} height={30} fill="#ffcf7a" />
        {[-30, 30].map((q, i) => (
          <g key={q}>
            <rect x={q - 18} y={-8} width={36} height={52} rx={14} fill={i ? MAG : SAFF} />
            <circle cx={q} cy={-24} r={17} fill="#d99a6c" />
            <path d={`M${q - 17} -28Q${q} -48 ${q + 17} -28Z`} fill="#2a1a12" />
          </g>
        ))}
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {half(-1)}
      {half(1)}
    </g>
  );
};
/* ---- a university prospectus ---- */
export const Book: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-90 -6L80 -6L96 6L-74 6Z" fill="#fffaf0" stroke={INKY} strokeWidth={3} />
    <path d="M-92 -12L78 -12L94 0L-76 0Z" fill="url(#pBlue)" stroke={NAVY} strokeWidth={3} />
    <ellipse cx={4} cy={-6} rx={18} ry={4} fill="url(#pGoldBar)" />
  </g>
);
/* ---- a paper lantern ---- */
export const Lantern: React.FC<{t: number; x: number; y: number; s?: number; text?: string; seed?: number}> = ({t, x, y, s = 1, text, seed = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3.1, seed) * 4}) scale(${s})`}>
    <path d="M0 -400V-70" stroke="#6a4408" strokeWidth={3} />
    <Glow x={0} y={0} r={190} c="#ffcf6a" o={0.75 + 0.1 * sn(t, 1.7, seed)} />
    <rect x={-26} y={-80} width={52} height={16} rx={4} fill="url(#pGoldBar)" stroke="#6a4408" strokeWidth={3} />
    <ellipse rx={78} ry={66} fill="#ff5a3a" stroke="#8a1e10" strokeWidth={4} />
    {[-48, -16, 16, 48].map((q) => (
      <path key={q} d={`M${q} -64Q${q * 1.5} 0 ${q} 64`} stroke="#c8301a" strokeWidth={3} fill="none" />
    ))}
    <ellipse rx={50} ry={40} fill="#ffd27a" opacity={0.55} />
    <rect x={-26} y={62} width={52} height={14} rx={4} fill="url(#pGoldBar)" stroke="#6a4408" strokeWidth={3} />
    {[-14, 0, 14].map((q) => (
      <path key={q} d={`M${q} 76v${34 + (q ? 0 : 10)}`} stroke="#ffcf3a" strokeWidth={4} />
    ))}
    {text && (
      <text y={12} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={32} fill="#7a1408">
        {text}
      </text>
    )}
  </g>
);
/* ---- a firework: bursts at moment a; shape = optional list of points for the sparks to land on ---- */
export const Firework: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; n?: number; seed?: number; shape?: P[]}> = ({t, a, x, y, r = 220, c = '#ffd85a', n = 28, seed = 0, shape}) => {
  const d = t - a;
  if (d < -0.8 || d > 2.6) return null;
  if (d < 0) {
    const q = pr(d, -0.8, 0, eo);
    return <circle cx={x} cy={y + (1 - q) * 500} r={5} fill="#fff6c0" opacity={0.9} />;
  }
  const e = 1 - Math.exp(-4 * d),
    fade = shape ? cl(1 - (d - 2.0) / 0.6) : cl(1 - (d - 1.3) / 1.3),
    m = shape ? shape.length : n;
  return (
    <g opacity={fade} style={{mixBlendMode: 'screen'}}>
      <Glow x={x} y={y} r={r * 1.2 * e} c={c} o={0.5 * cl(1 - d)} />
      {shape && (
        <path
          d={shape.map((q, i) => `${i ? 'L' : 'M'}${mix(x, q[0], e).toFixed(1)} ${(mix(y, q[1], e) + d * d * 24).toFixed(1)}`).join('')}
          stroke="#fff6c8"
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.85 * e}
        />
      )}
      {[...Array(m)].map((_, i) => {
        const g = (i / m) * Math.PI * 2 + rnd(i + seed) * 0.2,
          tx = shape ? shape[i][0] : x + Math.cos(g) * r * (0.75 + 0.25 * rnd(i * 3 + seed)),
          ty = shape ? shape[i][1] : y + Math.sin(g) * r * (0.75 + 0.25 * rnd(i * 3 + seed)),
          px = mix(x, tx, e),
          py = mix(y, ty, e) + d * d * 24,
          bx = mix(x, tx, e * 0.8),
          by = mix(y, ty, e * 0.8) + d * d * 20;
        return (
          <g key={i}>
            <path d={`M${bx} ${by}L${px} ${py}`} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
            <circle cx={px} cy={py} r={5 + 2 * sn(t, 0.2, i * 0.13)} fill="#fffbe6" />
          </g>
        );
      })}
    </g>
  );
};
/* ---- floating diya flames along a ledge ---- */
export const Flames: React.FC<{t: number; pts: P[]; s?: number}> = ({t, pts, s = 1}) => (
  <g>
    {pts.map(([x, y], i) => (
      <g key={i}>
        <Glow x={x} y={y} r={38 * s} c="#ffcf6a" o={0.65 + 0.2 * sn(t, 0.6 + rnd(i) * 0.4, rnd(i * 3))} />
        <path d={`M${x} ${y - 16 * s * (1 + 0.15 * sn(t, 0.35, rnd(i)))}Q${x + 7 * s} ${y - 2 * s} ${x} ${y + 3 * s}Q${x - 7 * s} ${y - 2 * s} ${x} ${y - 16 * s}Z`} fill="#fff1a0" />
      </g>
    ))}
  </g>
);

/* ===================================================================== */
/* the graph of V(x) = x(30 - 2x)^2, always plotted from the formula      */
/* ===================================================================== */
export const V = (x: number) => x * (30 - 2 * x) ** 2;
export const dV = (x: number) => (30 - 2 * x) * (30 - 6 * x);
export type G = {ox: number; oy: number; sx: number; sy: number}; // origin on screen, px per cm, px per 1000 cm3
export const gp = (g: G, x: number, y = V(x)): P => [g.ox + x * g.sx, g.oy - (y / 1000) * g.sy];
/** the curve from x0 to x1 (cm) as a path */
export const curve = (g: G, x0: number, x1: number, step = 0.1) => {
  let d = '';
  for (let x = x0, i = 0; x <= x1 + 1e-6; x += step, i++) {
    const [X, Y] = gp(g, Math.min(x, x1));
    d += `${i ? 'L' : 'M'}${X.toFixed(1)} ${Y.toFixed(1)}`;
  }
  return d;
};
/** axes with arrowheads drawn as paths (the fonts have no arrows) */
export const Axes: React.FC<{g: G; xmax: number; ymax: number; p?: number; ticks?: number[]; fs?: number; ylab?: string; xlab?: string; ink?: string}> = ({g, xmax, ymax, p = 1, ticks = [0, 5, 10, 15], fs = 44, ylab = 'V', xlab = 'x', ink = NAVY}) => {
  const [x1] = gp(g, xmax, 0),
    [, y1] = gp(g, 0, ymax),
    px = mix(g.ox, x1, p),
    py = mix(g.oy, y1, p);
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${g.ox - 10} ${g.oy}H${px}M${g.ox} ${g.oy + 10}V${py}`} stroke={ink} strokeWidth={7} fill="none" />
      {p > 0.98 && (
        <g fill={ink}>
          <path d={`M${px + 26} ${g.oy}l-34 -16v32Z`} />
          <path d={`M${g.ox} ${py - 26}l-16 34h32Z`} />
          <text x={px + 30} y={g.oy + 62} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={fs} fontStyle="italic">
            {xlab}
          </text>
          <text x={g.ox - 46} y={py + 10} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={fs} fontStyle="italic">
            {ylab}
          </text>
        </g>
      )}
      {ticks.map((k) => {
        const [X] = gp(g, k, 0);
        return X > px ? null : (
          <g key={k}>
            <path d={`M${X} ${g.oy - 10}v20`} stroke={ink} strokeWidth={5} />
            <text x={X} y={g.oy + 58} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={fs * 0.9} fill={ink}>
              {k}
            </text>
          </g>
        );
      })}
    </g>
  );
};
/** a tangent arrow on a point of a curve: slope m in screen units (dy/dx), length l */
export const Tangent: React.FC<{x: number; y: number; m: number; l?: number; c?: string; o?: number; dir?: number}> = ({x, y, m, l = 220, c = '#e0207a', o = 1, dir = 1}) => {
  if (o <= 0) return null;
  const g = Math.atan(m),
    dx = Math.cos(g) * (l / 2) * dir,
    dy = Math.sin(g) * (l / 2) * dir;
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <g opacity={o} strokeLinecap="round">
      <path d={`M${x - dx} ${y - dy}L${x + dx} ${y + dy}`} stroke="#fff" strokeWidth={20} />
      <path d={`M${x - dx} ${y - dy}L${x + dx} ${y + dy}`} stroke={c} strokeWidth={11} />
      <path transform={`translate(${x + dx} ${y + dy}) rotate(${ang})`} d="M18 0L-20 -22V22Z" fill={c} stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};
/** a big word with a white edge (strong colour, readable on any painting) */
export const Word: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string; edge?: string; italic?: boolean}> = ({t, a, b = 1e9, x, y, s = 80, c = NAVY, r = 0, children, edge = '#fff', italic}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.25, b));
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) rotate(${r}) scale(${p})`}>
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={edge} strokeWidth={s * 0.2} strokeLinejoin="round" paintOrder="stroke" fontStyle={italic ? 'italic' : undefined}>
        {children}
      </text>
    </g>
  );
};
/** a counter that ticks up to n while p goes 0..1, with a unit */
export const Count: React.FC<{t: number; a: number; x: number; y: number; n: number; p: number; s?: number; unit?: string; c?: string; b?: number}> = ({t, a, x, y, n, p, s = 90, unit = 'cm³', c = NAVY, b = 1e9}) => {
  if (t < a || t > b) return null;
  const q = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.25, b)),
    val = Math.round(n * cl(p)),
    w = (String(val).length * 0.66 + unit.length * 0.5 + 1.2) * s;
  return (
    <g transform={`translate(${x} ${y}) scale(${q})`}>
      <rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.5} rx={s * 0.4} fill="#fffaf0" stroke={c} strokeWidth={6} />
      <text textAnchor="middle" y={s * 0.3} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c}>
        {val}
        <tspan fontSize={s * 0.6} dx={s * 0.15}>
          {unit}
        </tspan>
      </text>
    </g>
  );
};
