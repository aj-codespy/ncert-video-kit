// The cast, props and camera of this film. The boy and the places are painted (pictures.json);
// the bean and everything that grows, bends or drives is drawn here from arithmetic, so every bend is exact.
import React from 'react';
import {Glow, Pic, Place, Txt, back, blink, cl, eio, fontFamily, kf, makePeople, mix, mixc, pr, rnd, sn, wd, type P, type Person, type View} from '@kit';

export const NAVY = '#14304a';
const BARK = '#46180f', // outline of the bean and warm things
  LEAFLINE = '#1f5230';
const boy = {skin: '#dc9660', brow: '#26201f', size: 1.22};
const PEOPLE = {
  water: {face: [434, 234, 36], ...boy},
  stare: {face: [452, 212, 38], ...boy},
  scream: {face: [376, 228, 45], ...boy, size: 1.35},
  walk: {face: [452, 214, 25], ...boy, size: 1.15},
  touch: {face: [462, 238, 27], ...boy, size: 1.15, tilt: 8},
  jump: {face: [388, 334, 38], ...boy, tilt: 9},
  lean: {face: [232, 214, 43], ...boy, tilt: -9},
} satisfies Record<string, Person>;
export const {Kid, at} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'water');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const smooth = (x: number) => {
  const q = cl(x);
  return q * q * (3 - 2 * q);
};
export const lin = (x: number) => x;
export const during = (t: number, a: number, b: number) => t >= a && t < b;
/** seconds spent inside the given spans so far */
export const onFor = (t: number, spans: [number, number][]) => spans.reduce((n, [a, b]) => n + cl(t - a, 0, b - a), 0);

/* ---- film time: when the button is down, and which day it is ---- */
const FAST: [number, number][] = [
  [wd(1, 'first'), 16.6],
  [wd(3, 'few') - 0.1, wd(3, 'crack')],
  [wd(3, 'light') - 0.7, 40.1],
  [wd(4, 'root') - 0.1, wd(4, 'upside') - 0.3],
  [wd(4, 'complain'), 48.4],
  [wd(5, 'Now'), wd(5, 'In') - 0.05],
  [wd(5, 'this'), 61.6],
  [wd(6, 'I'), wd(6, 'up', 2) + 0.4],
  [wd(7, 'so') - 0.1, 77.6],
  [wd(9, 'I') - 0.05, wd(9, 'I', 2) - 0.1],
  [wd(10, 'I') + 0.1, wd(10, 'pod') + 0.1],
  [110.35, 130],
];
export const fast = (t: number) => FAST.some(([a, b]) => t >= a && t < b);
export const ran = (t: number) => onFor(t, FAST);
export const day = (t: number) =>
  t < 61.7
    ? kf(t, [[wd(3, 'few') - 0.1, 1], [wd(3, 'crack'), 5], [wd(3, 'light') - 0.7, 5], [40.1, 6], [wd(4, 'root'), 6], [wd(4, 'upside') - 0.3, 8.4], [wd(4, 'complain'), 8.4], [48.4, 9.4], [wd(5, 'Now'), 9.4], [wd(5, 'grow'), 11.4], [wd(5, 'I', 3) - 0.1, 12], [wd(5, 'In') - 0.05, 12.8], [wd(5, 'this'), 12.8], [61.6, 13.4]], lin)
    : t < 67.8
      ? kf(t, [[wd(6, 'I'), 15.2], [wd(6, 'up', 2), 15.7]], lin)
      : t < 85.8
        ? kf(t, [[wd(7, 'so'), 21.2], [wd(7, 'stick'), 21.7], [77.6, 25]], lin)
        : t < 99.5
          ? kf(t, [[wd(9, 'I'), 25.3], [wd(9, 'I', 2) - 0.1, 36.4]], lin)
          : t < 110.35
            ? kf(t, [[wd(10, 'I') + 0.1, 45.4], [wd(10, 'pod') + 0.1, 90.5]], lin)
            : kf(t, [[110.35, 1.3], [118, 2.4]], lin);
/** 0 at noon, 1 at midnight, but only while days fly past */
const night = (t: number) => (fast(t) ? 0.5 - 0.5 * Math.cos(cl(day(t) % 1) * Math.PI * 2) : 0);

/* ---- colours ---- */
export const KIDNEY = 'M-66 -5C-67 -44 -34 -51 0 -47C36 -52 68 -42 66 -3C65 31 42 41 23 30C11 23 -9 23 -21 30C-41 43 -65 33 -66 -5Z';

const G: React.FC<{id: string; c: [number, string][]; r?: boolean; v?: boolean}> = ({id, c, r, v}) => {
  const s = c.map(([o, k]) => <stop key={o} offset={o} stopColor={k} />);
  return r ? (
    <radialGradient id={id} cx=".36" cy=".24" r=".9">
      {s}
    </radialGradient>
  ) : (
    <linearGradient id={id} x1="0" y1="0" x2={v ? '0' : '1'} y2={v ? '1' : '0'}>
      {s}
    </linearGradient>
  );
};
export const Paint: React.FC = () => (
  <defs>
    <clipPath id="kidney">
      <path d={KIDNEY} transform="scale(1.02)" />
    </clipPath>
    <G r id="gCoat" c={[[0, '#ff9f7d'], [0.38, '#e2513a'], [0.75, '#b52b26'], [1, '#7e1719']]} />
    <G r id="gBody" c={[[0, '#fffbe2'], [0.45, '#eef0b6'], [0.8, '#c3d680'], [1, '#93b257']]} />
    <G id="gPot" c={[[0, '#f3a478'], [0.3, '#e08455'], [0.75, '#c4643a'], [1, '#a04c2b']]} />
    <G id="gRim" c={[[0, '#ffbd94'], [0.35, '#ec9465'], [1, '#b3572f']]} />
    <G r id="gSoil" c={[[0, '#a8754b'], [1, '#744a2e']]} />
    <G v id="gLeaf" c={[[0, '#b9e66a'], [1, '#6fbf45']]} />
    <G v id="gLeaf2" c={[[0, '#86cf52'], [1, '#419b45']]} />
    <G v id="gCar" c={[[0, '#8fdcff'], [0.45, '#2fa6e6'], [1, '#1766a8']]} />
    <G v id="gGlass" c={[[0, '#ffffff'], [1, '#c7ecfa']]} />
    <G r id="gBtn" c={[[0, '#fff3b0'], [0.45, '#ffd02e'], [1, '#f09a10']]} />
    <G v id="gSteel" c={[[0, '#ffffff'], [0.5, '#d3dfe6'], [1, '#93a8b5']]} />
    <G r id="gCat" c={[[0, '#ffd39a'], [0.5, '#f8a950'], [1, '#dd7d2a']]} />
    <G r id="gWorm" c={[[0, '#ffd0c6'], [0.6, '#f59a92'], [1, '#d96d70']]} />
    <G r id="gEmbryo" c={[[0, '#ffffff'], [0.6, '#f6f7d2'], [1, '#c8dc8c']]} />
    <G r id="gDrop" c={[[0, '#ffffff'], [0.35, '#bfeaff'], [1, '#4fb4ea']]} />
    <G r id="gCrumb" c={[[0, '#f7d7a0'], [0.6, '#d29c5c'], [1, '#a56c37']]} />
    <G id="gCane" c={[[0, '#fff0b5'], [0.4, '#e9c86a'], [1, '#b98a35']]} />
    <G id="gLamp" c={[[0, '#fff9c9'], [1, '#fff9c900']]} />
    <G v id="gPod" c={[[0, '#c4ea78'], [1, '#6db546']]} />
    <G id="gCan" c={[[0, '#c9f3ee'], [0.4, '#6fd0c8'], [1, '#2f8f90']]} />
    <G r id="gPom" c={[[0, '#ffe3f4'], [0.6, '#f79fd0'], [1, '#db66ab']]} />
  </defs>
);

/* ---- camera: the painting stays under a zoom of 1.55 while drawn things may come much closer ---- */
const hold = (v: View, z: number): P => {
  const X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return [960 + cl(v.cx - 960, -X, X), 540 + cl(v.cy - 540, -Y, Y)];
};
/** where a point of the shot is on the screen */
export const seen = (v: View, x: number, y: number): P => {
  const [cx, cy] = hold(v, v.z);
  return [960 + (x - cx) * v.z, 540 + (y - cy) * v.z];
};
export const Shot: React.FC<{id: string; v: View; blur?: boolean; back?: any; children?: any}> = ({id, v, blur, back: far, children}) => {
  const bz = v.z < 1.3 ? v.z : 1.3 + 0.25 * (1 - Math.exp(-(v.z - 1.3) / 0.6)),
    [cx, cy] = hold(v, v.z),
    b = {cx, cy, z: bz},
    soft = blur ? smooth((v.z - 1.25) / 0.45) : 0;
  return (
    <g transform={`rotate(${v.r || 0} 960 540) scale(1.012) translate(-11 -6)`}>
      <Place id={id} v={b} d={1}>
        {far}
      </Place>
      {soft > 0 && <Place id={id + '_blur'} v={b} d={1} op={soft} />}
      <g transform={`translate(960 540) scale(${v.z}) translate(${-cx} ${-cy})`}>{children}</g>
    </g>
  );
};
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; c?: string; children: any}> = ({id, x, y, p, c = '#fff6d8', children}) =>
  p <= 0 ? null : p >= 1 ? (
    <g>{children}</g>
  ) : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2250} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2250} fill="none" stroke={c} strokeWidth={60 * (1 - p) + 10} />
    </g>
  );
/** a quick pale swish that hides a cut */
export const Swish: React.FC<{t: number; a: number; c?: string}> = ({t, a, c = '#fffdf2'}) => {
  const q = (t - a + 0.16) / 0.32;
  if (q <= 0 || q >= 1) return null;
  const X = mix(2300, -1500, q);
  return (
    <g>
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${X - 200 - rnd(i) * 300} ${i * 125 - 20}h${1100 + rnd(i * 3) * 700}l-70 140h${-1100 - rnd(i * 3) * 700}z`} fill={i % 3 === 1 ? '#d7f0c0' : c} opacity={0.93} />
      ))}
    </g>
  );
};

/* ---- weather for fast-forward ---- */
const Puff: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M-150 30Q-190 30 -186 -4Q-180 -34 -140 -32Q-128 -78 -78 -74Q-50 -112 0 -100Q46 -108 66 -66Q112 -76 130 -38Q176 -36 176 0Q174 30 140 30Z" fill="#bcdcf1" />
    <path d="M-140 16Q-176 14 -170 -10Q-160 -32 -130 -28Q-118 -74 -72 -68Q-44 -104 2 -92Q42 -98 60 -58Q106 -66 122 -30Q158 -28 156 0Q150 14 124 14Z" fill="#fff" />
  </g>
);
/** clouds that amble at normal speed and tear past in fast-forward, kept inside a soft window x0..x1, y0..y1 */
export const Race: React.FC<{t: number; id: string; x0: number; x1: number; y0?: number; y1: number; n?: number; o?: number; k?: number; panes?: string}> = ({t, id, x0, x1, y0 = -60, y1, n = 5, o = 1, k = 0.8, panes}) => {
  const W = x1 - x0 + 700,
    x = t * 9 + ran(t) * 560;
  return (
    <g>
      <defs>
        <linearGradient id={id + 'g'} gradientUnits="userSpaceOnUse" x1={x0} x2={x1} y1={0} y2={0}>
          <stop offset="0" stopColor="#fff" stopOpacity={panes ? 1 : 0} />
          <stop offset=".14" stopColor="#fff" />
          <stop offset=".86" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity={panes ? 1 : 0} />
        </linearGradient>
        <mask id={id} maskUnits="userSpaceOnUse" x={x0} y={y0} width={x1 - x0} height={y1 - y0}>
          {panes ? <path d={panes} fill="#fff" /> : <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id}g)`} />}
        </mask>
      </defs>
      <g mask={`url(#${id})`} opacity={o}>
        {[...Array(n)].map((_, i) => (
          <Puff key={i} x={x0 - 350 + ((((i * W) / n + x * (0.8 + 0.4 * rnd(i))) % W) + W) % W} y={mix(y0 + 110, y1 - 60, rnd(i * 3.7 + 1))} k={k * (0.6 + 0.6 * rnd(i * 5))} />
        ))}
      </g>
    </g>
  );
};
export const DESKPANES = 'M1064 0H1322V136H1064ZM1350 0H1608V136H1350ZM1064 158H1322V280H1064ZM1350 158H1608V452H1350ZM1708 0H1930V136H1708ZM1708 158H1930V330H1708Z';
export const SILLPANES = 'M770 0H1148V98L770 164ZM1218 0H1722V60L1218 92ZM772 186L1146 152V225H772ZM1206 150L1722 104V330H1206ZM1788 112L1930 104V300H1788ZM1784 0H1930V50L1784 58Z';
/** a gentle breath of evening blue for every day that passes */
export const Dusk: React.FC<{t: number; o?: number}> = ({t, o = 0.26}) => <rect width={1920} height={1080} fill="#8ea6ff" opacity={o * night(t)} style={{mixBlendMode: 'multiply'}} />;

/* ---- the button, the clock and the day counter ---- */
const Chev: React.FC<{two: boolean; s: number; c?: string}> = ({two, s, c = '#5a3300'}) => (
  <g fill={c} stroke={c} strokeWidth={s * 0.14} strokeLinejoin="round">
    {(two ? [-0.5, 0.42] : [0]).map((q) => (
      <path key={q} d={`M${(q - 0.32) * s} ${-s * 0.52}L${(q + 0.44) * s} 0L${(q - 0.32) * s} ${s * 0.52}Z`} />
    ))}
  </g>
);
/** the big real button. x,y = middle of its foot */
export const Button: React.FC<{t: number; x: number; y: number; s?: number; down: number; two?: boolean}> = ({t, x, y, s = 1, down, two = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#6b3a05" strokeWidth={6} strokeLinejoin="round">
    <ellipse cy={4} rx={172} ry={26} fill="#5a4a7a" opacity=".22" stroke="none" />
    <path d="M-150 -46V-18Q-150 14 0 14Q150 14 150 -18V-46Z" fill="url(#gSteel)" stroke={NAVY} />
    <ellipse cy={-48} rx={150} ry={40} fill="#f7fbfd" stroke={NAVY} />
    <g transform={`translate(0 ${down * 34})`}>
      <path d="M-112 -96V-52Q-112 -22 0 -22Q112 -22 112 -52V-96Z" fill="#e08a08" />
      <ellipse cy={-98} rx={112} ry={36} fill="url(#gBtn)" />
      <g transform="translate(-4 -98) scale(1 .46)">
        <Chev two={two} s={62} />
      </g>
      <path d="M-84 -112Q-50 -128 0 -128" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity=".85" />
    </g>
    {down > 0.5 && <ellipse cy={-48} rx={150} ry={40} fill="none" stroke="#ffe27a" strokeWidth={8} opacity={0.5 + 0.4 * sn(t, 0.5)} />}
  </g>
);
export const Hud: React.FC<{t: number; a?: number; x?: number; y?: number}> = ({t, a = -9, x = 78, y = 66}) => {
  if (t < a) return null;
  const p = popIn(t, a, 0.45),
    f = fast(t),
    D = day(t),
    n = Math.floor(D + 1e-6),
    turn = D - day(t - 0.02) > 0.001 ? cl((D % 1) * 3) : 1,
    // how long since the button last changed
    last = FAST.flat().filter((q) => q <= t).pop() ?? -9,
    click = Math.max(0, 1 - (t - last) / 0.35);
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`} strokeLinejoin="round">
      <rect x={0} y={0} width={404} height={124} rx={34} fill="#14304a" opacity=".16" transform="translate(5 9)" />
      <rect x={0} y={0} width={404} height={124} rx={34} fill="#fffdf6" stroke={NAVY} strokeWidth={6} />
      <g transform={`translate(66 ${62 + (f ? 4 : 0)}) scale(${1 + 0.16 * click})`}>
        <circle cy={f ? 3 : 9} r={43} fill="#c87a08" stroke={NAVY} strokeWidth={5} />
        <circle r={43} fill={f ? 'url(#gBtn)' : '#e6eef2'} stroke={NAVY} strokeWidth={5} />
        <Chev two={f} s={34} c={NAVY} />
      </g>
      <g transform="translate(164 62)">
        <circle r={39} fill="#eaf7ff" stroke={NAVY} strokeWidth={5} />
        {[0, 90, 180, 270].map((g) => (
          <rect key={g} x={-2.5} y={-33} width={5} height={9} fill={NAVY} transform={`rotate(${g})`} />
        ))}
        {f && <path d={`M0 0L0 -27A27 27 0 0 0 -23.4 -13.5Z`} fill="#ffb52e" opacity=".55" transform={`rotate(${D * 720})`} />}
        <rect x={-3} y={-27} width={6} height={30} rx={3} fill="#e2513a" transform={`rotate(${D * 720})`} />
        <circle r={5.5} fill={NAVY} />
      </g>
      <g transform="translate(300 62)">
        <text textAnchor="middle" y={-22} fontFamily={fontFamily} fontWeight={800} fontSize={25} letterSpacing={3} fill="#e2513a">
          DAY
        </text>
        <g transform={`translate(0 ${26 - (1 - turn) * 12}) scale(1 ${0.35 + 0.65 * turn})`}>
          <text textAnchor="middle" y={18} fontFamily={fontFamily} fontWeight={800} fontSize={66} fill={NAVY}>
            {n}
          </text>
        </g>
      </g>
    </g>
  );
};

/* ---- stems: a line that knows its direction everywhere, so growing and bending are the same sum ---- */
export type Pt = [number, number, number]; // x, y, direction in degrees (0 = straight up, 90 = to the right)
export const spine = (x: number, y: number, len: number, ang: (u: number) => number, n = 40): Pt[] => {
  const out: Pt[] = [[x, y, ang(0)]],
    d = len / n;
  for (let i = 1; i <= n; i++) {
    const g = (ang((i - 0.5) / n) * Math.PI) / 180,
      q = out[i - 1];
    out.push([q[0] + Math.sin(g) * d, q[1] - Math.cos(g) * d, ang(i / n)]);
  }
  return out;
};
/** a smooth line through points, as a list of positions with directions */
export const through = (k: P[], n = 18): Pt[] => {
  const o: P[] = [];
  for (let i = 0; i < k.length - 1; i++) {
    const a = k[Math.max(0, i - 1)],
      b = k[i],
      c = k[i + 1],
      d = k[Math.min(k.length - 1, i + 2)];
    for (let j = 0; j < n; j++) {
      const u = j / n,
        f = (w: 0 | 1) => 0.5 * (2 * b[w] + (c[w] - a[w]) * u + (2 * a[w] - 5 * b[w] + 4 * c[w] - d[w]) * u * u + (3 * b[w] - a[w] - 3 * c[w] + d[w]) * u * u * u);
      o.push([f(0), f(1)]);
    }
  }
  o.push(k[k.length - 1]);
  return o.map((q, i) => {
    const a = o[Math.max(0, i - 1)],
      b = o[Math.min(o.length - 1, i + 1)];
    return [q[0], q[1], (Math.atan2(b[0] - a[0], a[1] - b[1]) * 180) / Math.PI];
  });
};
/** the first part of a line: what has grown so far (0..1 of its length). The old part never moves */
export const grown = (pts: Pt[], p: number): Pt[] => {
  if (p >= 1) return pts;
  const d = [0];
  for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const want = d[d.length - 1] * Math.max(p, 0.0001),
    i = Math.max(1, d.findIndex((q) => q >= want)),
    u = (want - d[i - 1]) / (d[i] - d[i - 1] || 1),
    a = pts[i - 1],
    b = pts[i];
  return [...pts.slice(0, i), [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], Math.abs(a[2] - b[2]) > 180 ? 0 : u)]];
};
export const on = (pts: Pt[], u: number): Pt => {
  const q = cl(u) * (pts.length - 1),
    i = Math.min(pts.length - 2, Math.floor(q)),
    k = q - i,
    a = pts[i],
    b = pts[i + 1];
  return [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], Math.abs(a[2] - b[2]) > 180 ? 0 : k)];
};
const F = (n: number) => n.toFixed(1);
const ribbon = (pts: Pt[], w: (u: number) => number, shift = 0) => {
  const n = pts.length - 1,
    L: string[] = [],
    R: string[] = [];
  pts.forEach(([x, y, a], i) => {
    const g = (a * Math.PI) / 180,
      h = w(i / n) / 2,
      nx = Math.cos(g),
      ny = Math.sin(g),
      s = shift * h * 2;
    L.push(`${F(x - nx * (h - s))} ${F(y - ny * (h - s))}`);
    R.push(`${F(x + nx * (h + s))} ${F(y + ny * (h + s))}`);
  });
  const h = Math.max(0.1, w(1) / 2);
  return `M${L.join('L')}A${F(h)} ${F(h)} 0 0 1 ${R.reverse().join('L')}Z`;
};
export type Tone = [string, string, string]; // outline, body, light
export const GREEN: Tone = [LEAFLINE, '#7cc64c', '#c9f08a'],
  PALE: Tone = ['#6f8436', '#dcebaa', '#fbffe6'],
  ROOT: Tone = ['#9a6b3c', '#fff3d8', '#ffffff'];
export const Tube: React.FC<{pts: Pt[]; w: (u: number) => number; c?: Tone; line?: number}> = ({pts, w, c = GREEN, line = 4}) =>
  pts.length < 2 ? null : (
    <g strokeLinejoin="round">
      <path d={ribbon(pts, w)} fill={c[1]} stroke={c[0]} strokeWidth={line * 2} />
      <path d={ribbon(pts, w)} fill={c[1]} />
      <path d={ribbon(pts, (u) => w(u) * 0.3, -0.62)} fill={c[2]} opacity=".9" />
    </g>
  );

/* ---- leaves: worked out along a bent middle rib; open 0 = folded shut, 1 = flat ---- */
const blade = (L: number, W: number, open: number, curl: number, side: number) => {
  const out: string[] = [],
    n = 16;
  for (let i = 0; i <= n; i++) {
    const s = i / n,
      along = s - 0.5 * Math.sin(Math.PI * s) * (1 - s) ** 2.6,
      wide = 1.66 * Math.pow(s, 0.46) * Math.pow(1 - s, 0.78) * (1 + 0.1 * s) * W * open,
      g = (curl * along * Math.PI) / 180,
      r = along * L;
    // the rib is an arc of a circle: at distance r it has turned by curl * r / L
    const c = Math.abs(g) < 1e-3 ? [0, -r] : [((1 - Math.cos(g)) / g) * r, (-Math.sin(g) / g) * r];
    out.push(`${F(c[0] + side * wide * Math.cos(g))} ${F(c[1] + side * wide * Math.sin(g))}`);
  }
  return out;
};
export const Leaf: React.FC<{x: number; y: number; a: number; L: number; W?: number; open?: number; curl?: number; line?: number; lit?: number}> = ({x, y, a, L, W = L * 0.46, open = 1, curl = 0, line = 4, lit = 0}) => {
  if (L < 2) return null;
  const l = blade(L, W, open * (curl < 0 ? 1 : 0.9) + 0.05, curl, -1),
    r = blade(L, W, open * (curl < 0 ? 0.9 : 1) + 0.05, curl, 1),
    rib = blade(L, 0, 0, curl, 1);
  const vein = (s: number, d: number) => {
    const i = Math.round(s * 16),
      j = Math.min(16, i + 3),
      [ax, ay] = rib[i].split(' ').map(Number),
      [bx, by] = (d < 0 ? l : r)[j].split(' ').map(Number);
    return `M${ax} ${ay}Q${F(mix(ax, bx, 0.6))} ${F(mix(ay, by, 0.35))} ${F(mix(ax, bx, 0.78))} ${F(mix(ay, by, 0.78))}`;
  };
  return (
    <g transform={`translate(${F(x)} ${F(y)}) rotate(${F(a)})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${l.join('L')}L${[...r].reverse().join('L')}Z`} fill={LEAFLINE} stroke={LEAFLINE} strokeWidth={line * 2} />
      <path d={`M${l.join('L')}L${[...rib].reverse().join('L')}Z`} fill="url(#gLeaf)" />
      <path d={`M${r.join('L')}L${[...rib].reverse().join('L')}Z`} fill="url(#gLeaf2)" />
      {lit > 0 && <path d={`M${l.join('L')}L${[...r].reverse().join('L')}Z`} fill="#fff6a8" opacity={lit * 0.55} />}
      <path d={`M${rib.join('L')}`} stroke="#e4f8b4" strokeWidth={Math.max(1.4, L * 0.024)} fill="none" opacity=".95" />
      {open > 0.35 && <path d={[0.16, 0.34, 0.52].map((s) => vein(s, -1) + vein(s, 1)).join('')} stroke="#e4f8b4" strokeWidth={Math.max(1, L * 0.013)} fill="none" opacity={0.75 * cl(open * 1.4 - 0.4)} />}
    </g>
  );
};
export type LeafSpec = {u: number; side: number; L: number; open: number; kind?: 'heart' | 'tri'; stalk?: number; spread?: number; droop?: number};
/** a leaf on its stalk, growing out of a stem */
export const Frond: React.FC<{t: number; p: Pt; f: LeafSpec; wind?: number; line?: number; lit?: number}> = ({t, p, f, wind = 1, line = 4, lit}) => {
  const {side, L, open, kind = 'heart', stalk = kind === 'tri' ? 0.62 : 0.26, spread = 66, droop = 26} = f;
  if (L < 3) return null;
  const sway = sn(t, 2.7, f.u * 1.7 + side * 0.2) * 3.5 * wind,
    out = p[2] + side * mix(12, spread, open) + sway,
    len = L * stalk * (0.4 + 0.6 * open),
    st = spine(p[0], p[1], len, (u) => out + side * droop * 0.5 * u * open, 8),
    e = st[8],
    curl = side * mix(6, droop + sway * 2, open);
  return (
    <g>
      <Tube pts={st} w={(u) => mix(L * 0.07 + 2, L * 0.05 + 1.5, u)} line={line * 0.8} />
      {kind === 'tri' ? (
        <g>
          <Leaf x={e[0]} y={e[1]} a={e[2] - 78 * open - 6} L={L * 0.8} W={L * 0.33} open={open} curl={-16 * open} line={line} lit={lit} />
          <Leaf x={e[0]} y={e[1]} a={e[2] + 78 * open + 6} L={L * 0.8} W={L * 0.33} open={open} curl={16 * open} line={line} lit={lit} />
          <Leaf x={e[0]} y={e[1]} a={e[2]} L={L} W={L * 0.4} open={open} curl={curl} line={line} lit={lit} />
        </g>
      ) : (
        <Leaf x={e[0]} y={e[1]} a={e[2] + side * 12 * open} L={L} open={open} curl={curl} line={line} lit={lit} />
      )}
    </g>
  );
};

/* ---- the star. Its stem leaves through the dent underneath (0, 26), so one drawing serves seed, sprout and climber ---- */
export type Look = 'flat' | 'wide' | 'side' | 'shut' | 'peek' | 'proud';
export const Bean: React.FC<{t: number; x: number; y: number; s?: number; a?: number; look?: Look; lx?: number; ly?: number; open?: number; wrinkle?: number; brow?: number; seed?: number; face?: boolean; shadow?: number; sticker?: number}> = ({
  t, x, y, s = 1, a = 0, look = 'flat', lx = 0, ly = 0, open = 0, wrinkle = 0, brow = 0, seed = 0, face = true, shadow = 0, sticker = 0,
}) => {
  const id = `bn${Math.round(seed * 10)}_${Math.round(open * 50)}`,
    edge = mix(48, -21, smooth(open)),
    zig = [...Array(12)].map((_, i) => `L${66 - i * 13} ${edge + (i % 2 ? 7 : -6) + (Math.abs(i - 5.5) > 4 ? 4 : 0)}`).join(''),
    lid = look === 'wide' ? 0.02 : look === 'shut' ? 1 : look === 'side' ? 0.5 : look === 'proud' ? 0.56 : 0.4,
    b = look === 'shut' ? 1 : Math.max(lid, blink(t, seed + 0.4)),
    up = brow + (look === 'wide' ? 9 : 0),
    bodyTone = open > 0.6 ? '#dfe7a0' : '#c23a2e';
  const eye = (d: number) => {
    const rx = 12.5,
      ry = look === 'wide' ? 16 : 14,
      cx = d * 20,
      cy = -8,
      L = look === 'peek' ? (d > 0 ? 0.3 : 1) : b,
      yl = -ry + 2 * ry * Math.min(L, 0.985),
      hx = rx * Math.sqrt(Math.max(0, 1 - (yl / ry) ** 2));
    return (
      <g key={d} transform={`translate(${cx} ${cy})`}>
        {L > 0.96 ? (
          <path d={`M-10 1Q0 7 10 1`} stroke="#3a0f0c" strokeWidth={3.6} fill="none" strokeLinecap="round" />
        ) : (
          <g>
            <ellipse rx={rx} ry={ry} fill="#fff" stroke="#3a0f0c" strokeWidth={3} />
            <ellipse cx={lx * 4.6} cy={2.4 + ly * 4} rx={6.3} ry={7.2} fill="#26110f" />
            <circle cx={lx * 4.6 + 2.3} cy={-0.4 + ly * 4} r={2.1} fill="#fff" />
            {L > 0.05 && <path d={`M${-hx} ${yl}A${rx} ${ry} 0 ${L > 0.5 ? 1 : 0} 1 ${hx} ${yl}Z`} fill={bodyTone} stroke="#3a0f0c" strokeWidth={3} strokeLinejoin="round" />}
          </g>
        )}
        <rect x={-8.5} y={-3} width={17} height={5.4} rx={2.7} fill="#2e0d0a" transform={`translate(0 ${-ry - 9 - up - (look === 'peek' && d > 0 ? 7 : 0)}) rotate(${(look === 'side' ? 8 : look === 'proud' ? -7 : 0) * d})`} />
      </g>
    );
  };
  return (
    <g>
      {shadow > 0 && <ellipse cx={x + 5 * s} cy={y + 35 * s} rx={64 * s} ry={9 * s} fill="#4a3a7a" opacity={0.26 * shadow} />}
      <g transform={`translate(${F(x)} ${F(y)}) rotate(${F(a)}) scale(${s})`} strokeLinejoin="round">
        {open > 0 && (
          <g>
            <path d={KIDNEY} fill="url(#gBody)" stroke="#5d6f2b" strokeWidth={6} />
            <path d="M0 24C-2 12 2 34 0 24" stroke="#93b257" strokeWidth={3} />
          </g>
        )}
        {open < 1.01 && (
          <g>
            <clipPath id={id}>
              <path d={`M90 -90V${edge}${zig}L-90 ${edge}V-90Z`} />
            </clipPath>
            <g clipPath={open > 0 ? `url(#${id})` : undefined}>
              <path d={KIDNEY} fill="url(#gCoat)" stroke={BARK} strokeWidth={6} transform={open > 0 ? 'scale(1.02)' : undefined} />
              <path d="M-52 10Q-46 26 -30 28M56 -14Q58 8 46 24" stroke="#ff8d6c" strokeWidth={4} fill="none" strokeLinecap="round" opacity=".55" />
            </g>
            {open > 0 && open < 1.01 && (
              <g clipPath="url(#kidney)">
                <path d={`M66 ${edge}${zig}`} stroke={BARK} strokeWidth={6} fill="none" />
              </g>
            )}
          </g>
        )}
        <ellipse cx={-33} cy={-33} rx={17} ry={6.5} fill="#fff" opacity=".88" transform="rotate(-18 -33 -33)" />
        <circle cx={-52} cy={-21} r={3.6} fill="#fff" opacity=".85" />
        {wrinkle > 0 && (
          <g stroke="#6e1716" strokeWidth={3} fill="none" strokeLinecap="round" opacity={cl(wrinkle)}>
            <path d="M-58 4q8 5 4 13M-46 14q8 4 5 12M56 0q-9 4 -5 13M44 15q-8 3 -5 11M6 -42q5 6 12 3M-14 -43q3 5 10 4M36 -39q0 7 8 8" />
            <path d="M-54 2q8 5 4 13M60 -2q-9 4 -5 13" stroke="#ffb296" strokeWidth={2} />
          </g>
        )}
        {!open && <path d="M-9 29Q0 20 10 29" stroke="#ffe0c8" strokeWidth={5} fill="none" strokeLinecap="round" />}
        {face && (
          <g>
            {[-1, 1].map(eye)}
            <path d={look === 'proud' ? 'M-9 17Q2 20 10 14' : look === 'wide' ? 'M-5 18Q0 13 5 18Q0 23 -5 18Z' : 'M-9 17H9'} stroke="#3a0f0c" strokeWidth={4} fill={look === 'wide' ? '#3a0f0c' : 'none'} strokeLinecap="round" />
          </g>
        )}
        {sticker > 0 && (
          <g transform={`translate(0 -76) scale(${sticker})`}>
            <rect x={-92} y={-19} width={184} height={38} rx={6} fill="#fffdf6" stroke={NAVY} strokeWidth={3.4} />
            <text textAnchor="middle" x={11} y={7} fontFamily={fontFamily} fontWeight={800} fontSize={19} fill={NAVY}>
              THIS SIDE UP
            </text>
            <path d="M-79 9V-9M-84.5 -3L-79 -10L-73.5 -3" stroke="#e2513a" strokeWidth={3.6} fill="none" />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---- the whole plant: neck, bean, shoot, leaves ---- */
export type PlantSpec = {x: number; y: number; neck: number; an: (u: number) => number; shoot: number; as: (u: number) => number; leaves?: LeafSpec[]; w?: number; bs?: number; pts?: (top: P) => Pt[]};
export const shape = (q: PlantSpec) => {
  const neck = spine(q.x, q.y, q.neck, q.an),
    e = neck[neck.length - 1],
    g = (e[2] * Math.PI) / 180,
    bs = q.bs ?? 0.8,
    // the bean sits on the end of the neck; the shoot goes on from the top of it
    mid: P = [e[0] + Math.sin(g) * 25 * bs, e[1] - Math.cos(g) * 25 * bs],
    top: P = [e[0] + Math.sin(g) * 40 * bs, e[1] - Math.cos(g) * 40 * bs],
    shoot = q.pts ? q.pts(top) : spine(top[0], top[1], q.shoot, q.as);
  return {neck, mid, turn: e[2], shoot, tip: shoot[shoot.length - 1]};
};
export const Plant: React.FC<{t: number; q: PlantSpec; look?: Look; lx?: number; ly?: number; brow?: number; wind?: number; lit?: number; line?: number; tone?: Tone}> = ({t, q, look, lx, ly, brow, wind = 1, lit, line = 4, tone}) => {
  const {neck, mid, turn, shoot} = shape(q),
    w = q.w ?? 20,
    bs = q.bs ?? 0.8;
  return (
    <g>
      <Tube pts={neck} w={(u) => w * mix(1.12, 0.96, u)} line={line} c={tone} />
      {q.shoot > 3 && <Tube pts={shoot} w={(u) => w * mix(0.8, 0.42, u)} line={line} />}
      {(q.leaves || []).filter((f) => f.side < 0).map((f, i) => <Frond key={i} t={t} p={on(shoot, f.u)} f={f} wind={wind} line={line} lit={lit} />)}
      {(q.leaves || []).filter((f) => f.side >= 0).map((f, i) => <Frond key={i} t={t} p={on(shoot, f.u)} f={f} wind={wind} line={line} lit={lit} />)}
      <Bean t={t} x={mid[0]} y={mid[1]} s={bs} a={turn} open={1} look={look} lx={lx} ly={ly} brow={brow} />
    </g>
  );
};

/* ---- the pot. x,y = middle of its base; it can be tipped over its right-hand foot ---- */
export const POT = {h: 0.92, foot: 0.36}; // of the width at the rim
export const REST = 90 - (Math.atan((0.5 - POT.foot) / POT.h) * 180) / Math.PI; // lying on its side
export const potPoint = (x: number, y: number, w: number, a: number, px: number, py: number): P => {
  const g = (a * Math.PI) / 180,
    ox = x + POT.foot * w,
    dx = px * w - POT.foot * w,
    dy = -py * w;
  return [ox + dx * Math.cos(g) - dy * Math.sin(g), y + dx * Math.sin(g) + dy * Math.cos(g)];
};
export const Pot: React.FC<{x: number; y: number; w: number; a?: number; soil?: boolean; damp?: number; children?: any}> = ({x, y, w, a = 0, damp = 0, children}) => {
  const k = w / 200;
  return (
    <g>
      <ellipse cx={x + (a / 90) * w * 0.62 + 8 * k} cy={y + 2 * k} rx={w * mix(0.44, 0.62, a / 90)} ry={13 * k} fill="#4a3a7a" opacity=".24" />
      <g transform={`rotate(${a} ${x + POT.foot * w} ${y}) translate(${x} ${y}) scale(${k})`} stroke="#5b2410" strokeWidth={5} strokeLinejoin="round">
        <path d="M-90 -140L-72 -4Q-70 4 0 4Q70 4 72 -4L90 -140Z" fill="url(#gPot)" />
        <path d="M-84 -104Q0 -88 84 -104L80 -76Q0 -60 -80 -76Z" fill="#fff4de" stroke="none" opacity=".92" />
        {[-54, -27, 0, 27, 54].map((q) => (
          <path key={q} d={`M${q - 8} ${-83 + Math.abs(q) * -0.1}l8 -9l8 9l-8 9z`} fill="#6db546" stroke="none" />
        ))}
        <path d="M-104 -182V-142Q-102 -128 0 -124Q102 -128 104 -142V-182Z" fill="url(#gRim)" />
        <ellipse cy={-182} rx={104} ry={20} fill="#c26a3f" />
        <ellipse cy={-179} rx={92} ry={15} fill="url(#gSoil)" strokeWidth={3} />
        {damp > 0 && <ellipse cy={-179} rx={90} ry={14} fill="#4a2a1a" opacity={0.45 * damp} stroke="none" />}
        {[...Array(11)].map((_, i) => (
          <ellipse key={i} cx={-76 + i * 15} cy={-180 + (rnd(i) - 0.5) * 16} rx={5 + 3 * rnd(i * 3)} ry={3.4} fill={i % 2 ? '#c08c5e' : '#8a5a38'} stroke="none" />
        ))}
        <path d="M-88 -168V-148" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity=".55" />
        {children}
      </g>
    </g>
  );
};
export const soilAt = (x: number, y: number, w: number, a = 0): P => potPoint(x, y, w, a, 0, 0.9);

/* ---- the toy car ---- */
export const Car: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; dir?: number; tilt?: number; look?: 'cool' | 'wow' | 'glum'; lx?: number; rev?: number; squash?: number}> = ({t, x, y, s = 1, roll = 0, dir = 1, tilt = 0, look = 'cool', lx = 0.4, rev = 0, squash = 0}) => {
  const j = rev * Math.sin(t * 70) * 2.6;
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} -30) rotate(${roll})`} stroke={NAVY}>
      <circle r={31} fill="#33475a" strokeWidth={6} />
      <circle r={17} fill="url(#gSteel)" strokeWidth={4} />
      {[0, 60, 120].map((g) => (
        <path key={g} d="M-15 0H15" strokeWidth={4} transform={`rotate(${g})`} />
      ))}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (Math.abs(dir) < 0.15 ? 0.15 : dir)} ${s})`} strokeLinejoin="round">
      <ellipse cy={1} rx={136} ry={11} fill="#4a3a7a" opacity=".24" />
      <g transform={`rotate(${tilt} -80 -10) translate(0 ${j}) scale(${1 + squash * 0.12} ${1 - squash * 0.16})`} stroke={NAVY} strokeWidth={6}>
        <path d="M-70 -92Q-58 -146 -8 -146H26Q62 -146 84 -92Z" fill="url(#gGlass)" />
        <path d="M-132 -34Q-138 -88 -100 -94H88Q140 -88 138 -34Q138 -26 126 -26H-122Q-132 -26 -132 -34Z" fill="url(#gCar)" />
        <path d="M-130 -58H138" stroke="#fff" strokeWidth={13} />
        <path d="M-108 -84H70" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity=".7" />
        <path d="M-44 -140Q-28 -152 -6 -152H26Q46 -152 60 -138Q8 -146 -44 -140Z" fill="#1766a8" />
        <circle cx={124} cy={-62} r={12} fill="#fff3a8" strokeWidth={4} />
        <rect x={-140} y={-74} width={14} height={24} rx={6} fill="#ff7d62" strokeWidth={4} />
        <path d="M-140 -34h-16" stroke="#93a8b5" strokeWidth={9} strokeLinecap="round" />
        {/* eyes in the window, like all toy cars that think too much of themselves */}
        {[-14, 34].map((d) => (
          <g key={d} transform={`translate(${d} -112)`}>
            <ellipse rx={17} ry={look === 'wow' ? 22 : 18} fill="#fff" strokeWidth={4} />
            <circle cx={lx * 7} cy={look === 'glum' ? 6 : 2} r={look === 'wow' ? 6 : 8} fill={NAVY} stroke="none" />
            {look === 'cool' && <path d="M-18 -4A17 18 0 0 1 18 -4Z" fill="#8fdcff" strokeWidth={4} transform="rotate(7)" />}
            {look === 'glum' && <path d="M-18 -3A17 18 0 0 1 18 -3Z" fill="#8fdcff" strokeWidth={4} transform={`rotate(${d < 0 ? -16 : 16})`} />}
          </g>
        ))}
      </g>
      {wheel(-78)}
      {wheel(80)}
      {rev > 0 &&
        [0, 1, 2].map((i) => {
          const q = (t * 2.4 + i / 3) % 1;
          return <circle key={i} cx={-164 - q * 80} cy={-38 - q * 30} r={8 + q * 22} fill="#ffffff" stroke="#b9c9d6" strokeWidth={3} opacity={(1 - q) * rev} />;
        })}
    </g>
  );
};

/* ---- the cat ---- */
const CL = '#5a2a10';
const CatHead: React.FC<{t: number; a?: number; look?: 'calm' | 'wow' | 'smug'; lx?: number}> = ({t, a = 0, look = 'calm', lx = 0}) => {
  const b = blink(t, 2.2);
  return (
    <g transform={`rotate(${a})`} stroke={CL} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-58 -26Q-68 -84 -56 -96Q-34 -88 -20 -62H20Q34 -88 56 -96Q68 -84 58 -26Q66 30 30 44Q0 54 -30 44Q-66 30 -58 -26Z" fill="url(#gCat)" />
      <path d="M-50 -76Q-40 -66 -34 -54L-51 -46ZM50 -76Q40 -66 34 -54L51 -46Z" fill="#ffc9b8" stroke="none" />
      <path d="M0 -58V-36M-15 -56L-11 -38M15 -56L11 -38M-58 0L-42 3M-55 15L-41 14M58 0L42 3M55 15L41 14" stroke="#c96a1e" strokeWidth={7} fill="none" />
      <path d="M-30 22Q-26 2 0 8Q26 2 30 22Q24 44 0 44Q-24 44 -30 22Z" fill="#fff4e0" stroke="none" />
      {[-1, 1].map((d) =>
        look === 'smug' || b > 0.6 ? (
          <path key={d} d={`M${d * 27 - 12} -8Q${d * 27} ${look === 'smug' ? -20 : 2} ${d * 27 + 12} -8`} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d * 27} cy={-8} rx={14} ry={look === 'wow' ? 18 : 14} fill="#d8f07a" strokeWidth={4} />
            <ellipse cx={d * 27 + lx * 5} cy={-7} rx={look === 'wow' ? 8 : 4.6} ry={look === 'wow' ? 11 : 10} fill="#27180f" stroke="none" />
            <circle cx={d * 27 + lx * 5 + 3} cy={-12} r={3} fill="#fff" stroke="none" />
          </g>
        ),
      )}
      <path d="M-7 12H7L0 20Z" fill="#f2807a" strokeWidth={3} />
      <path d={look === 'wow' ? 'M-5 31a5 6 0 1 0 10 0a5 6 0 1 0 -10 0' : 'M0 20Q-3 31 -13 28M0 20Q3 31 13 28'} fill="none" strokeWidth={3.6} />
      <path d="M-34 22H-70M-34 29L-68 38M34 22H70M34 29L68 38" strokeWidth={2.4} opacity=".7" />
    </g>
  );
};
const catTail = (pts: Pt[]) => (
  <g>
    <Tube pts={pts} w={(u) => mix(34, 26, u)} c={[CL, '#f39d45', '#ffcf93']} line={5} />
    {[0.3, 0.48, 0.66, 0.84].map((u) => {
      const [x, y, a] = on(pts, u);
      return <rect key={u} x={-15} y={-5} width={30} height={11} rx={5} fill="#c96a1e" transform={`translate(${x} ${y}) rotate(${a})`} />;
    })}
  </g>
);
/** sitting, seen from the front. x,y = ground. tail = angles that wave */
export const CatSit: React.FC<{t: number; x: number; y: number; s?: number; tilt?: number; look?: 'calm' | 'wow' | 'smug'; lx?: number; flip?: boolean; tail?: number}> = ({t, x, y, s = 1, tilt = 0, look, lx, flip, tail = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={CL} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={6} cy={0} rx={112} ry={14} fill="#4a3a7a" opacity=".24" stroke="none" />
    {catTail(spine(54, -22, mix(190, 250, tail), (u) => mix(95 - u * 130 + sn(t, 2.2, -u * 0.4) * 24 * u, 60 - 72 * smooth(u * 1.6) + sn(t, 1.5, -u * 0.3) * 10 * u, tail), 26))}
    <path d="M-74 0Q-96 -70 -46 -148Q0 -178 46 -148Q96 -70 74 0Z" fill="url(#gCat)" />
    <path d="M-26 -140Q0 -156 26 -140Q38 -92 20 -58Q0 -46 -20 -58Q-38 -92 -26 -140Z" fill="#fff4e0" stroke="none" />
    <path d="M-72 -84L-52 -78M-78 -60L-56 -56M-78 -36L-58 -34M72 -84L52 -78M78 -60L56 -56M78 -36L58 -34" stroke="#c96a1e" strokeWidth={8} strokeLinecap="round" />
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 34 - 20} 0Q${d * 34 - 26} -60 ${d * 26 - 8} -86M${d * 34 - 22} -4Q${d * 34} -24 ${d * 34 + 22} -4Q${d * 34 + 20} 3 ${d * 34} 3Q${d * 34 - 20} 3 ${d * 34 - 22} -4Z`} fill="#fff4e0" />
    ))}
    <g transform="translate(0 -196)">
      <CatHead t={t} a={tilt} look={look} lx={lx} />
    </g>
  </g>
);
/** strolling to the right */
export const CatWalk: React.FC<{t: number; x: number; y: number; s?: number; look?: 'calm' | 'wow' | 'smug'; go?: number}> = ({t, x, y, s = 1, look = 'smug', go = 1}) => {
  const ph = t * 8.5;
  const leg = (hx: number, q: number, far: boolean) => {
    const f = Math.sin(ph + q) * 34 * go,
      up = Math.max(0, Math.cos(ph + q)) * 18 * go,
      pts = through([[hx, -92], [hx + f * 0.35 + 7, -50], [hx + f, -12 - up]], 8);
    return (
      <g key={hx + q}>
        <Tube pts={pts} w={(u) => mix(40, 25, u)} c={far ? [CL, '#dc8432', '#e89a4c'] : [CL, '#f39d45', '#ffc987']} line={5} />
        <ellipse cx={hx + f + 6} cy={-10 - up} rx={19} ry={11} fill="#fff4e0" stroke={CL} strokeWidth={4.5} />
      </g>
    );
  };
  const bob = Math.abs(Math.sin(ph)) * 5 * go;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={2} rx={168} ry={13} fill="#4a3a7a" opacity=".24" />
      {leg(-92, 2.4, true)}
      {leg(86, 5.5, true)}
      <g transform={`translate(0 ${-bob})`} stroke={CL} strokeWidth={5} strokeLinejoin="round">
        {catTail(spine(-118, -128, 200, (u) => -52 + 70 * u + sn(t, 0.9, -u * 0.4) * 26 * u, 26))}
        <path d="M-134 -112Q-138 -166 -76 -170Q10 -182 92 -170Q136 -158 130 -110Q120 -72 70 -76Q0 -62 -76 -72Q-126 -70 -134 -112Z" fill="url(#gCat)" />
        <path d="M-80 -168Q-70 -146 -78 -126M-42 -172Q-32 -150 -40 -128M-2 -174Q8 -152 0 -130M38 -173Q46 -152 40 -132" stroke="#c96a1e" strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
      {leg(-70, 5.5, false)}
      {leg(66, 2.4, false)}
      <g transform={`translate(142 ${-186 - bob})`}>
        <CatHead t={t} a={sn(t, 1.5) * 3} look={look} lx={0.6} />
      </g>
    </g>
  );
};

/* ---- small parts ---- */
export const Fly: React.FC<{t: number; x: number; y: number; s?: number; a?: number; rest?: boolean}> = ({t, x, y, s = 1, a = 0, rest}) => {
  const f = rest ? 0.35 : Math.abs(Math.sin(t * 60));
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`} stroke={NAVY} strokeWidth={2.4}>
      <ellipse cx={-8} cy={-11} rx={8} ry={5 + 10 * f} fill="#e2f6ff" opacity=".9" transform="rotate(-28 -8 -6)" />
      <ellipse cx={4} cy={-11} rx={8} ry={5 + 10 * f} fill="#e2f6ff" opacity=".9" transform="rotate(20 4 -6)" />
      <ellipse rx={16} ry={11} fill="#4f6d86" />
      <path d="M-6 -10V10M2 -11V11" stroke="#24405a" strokeWidth={3} />
      <circle cx={14} cy={-3} r={8} fill="#ff7d62" />
      <circle cx={16.500} cy={-5} r={2.4} fill="#fff" stroke="none" />
      <path d="M-6 10l-4 7M2 10l0 8M8 9l5 7" />
    </g>
  );
};
export const Water: React.FC<{x: number; y: number; r: number; a?: number; face?: boolean; t?: number; lx?: number}> = ({x, y, r, a = 0, face, t = 0, lx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 20})`} strokeLinejoin="round">
    <path d="M0 -30C9 -12 20 -3 20 8A20 20 0 0 1 -20 8C-20 -3 -9 -12 0 -30Z" fill="url(#gDrop)" stroke="#1f6fa5" strokeWidth={face ? 1.8 : 2.6} />
    <ellipse cx={-8} cy={2} rx={3.4} ry={6.5} fill="#fff" opacity=".9" transform="rotate(16 -8 2)" />
    {face && (
      <g>
        {[-5, 6].map((d) => (blink(t, 1) > 0.6 ? <path key={d} d={`M${d - 2.6} 7h5.200`} stroke={NAVY} strokeWidth={1.4} /> : <ellipse key={d} cx={d + lx * 1.2} cy={7} rx={2.1} ry={2.9} fill={NAVY} />))}
        <path d="M-3 14Q0.500 18 4 14" stroke={NAVY} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      </g>
    )}
  </g>
);
/** a crumb of soil with an opinion */
export const Crumb: React.FC<{t: number; x: number; y: number; r?: number; a?: number; seed?: number; lx?: number; ly?: number; wow?: boolean}> = ({t, x, y, r = 40, a = 0, seed = 0, lx = 0, ly = 0, wow}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy={r * 0.86} rx={r * 0.9} ry={r * 0.16} fill="#7a4a1c" opacity=".3" />
    <g transform={`rotate(${a}) scale(${r / 40})`} stroke="#7a4a1c" strokeWidth={4} strokeLinejoin="round">
      <path d={seed % 2 ? 'M-38 6Q-42 -24 -16 -36Q14 -42 34 -20Q44 10 26 30Q0 42 -26 32Q-36 22 -38 6Z' : 'M-36 -8Q-26 -40 6 -38Q38 -32 38 2Q36 34 4 36Q-34 36 -36 -8Z'} fill="url(#gCrumb)" />
      <circle cx={-20} cy={18} r={3} fill="#a56c37" stroke="none" />
      <circle cx={22} cy={-20} r={4} fill="#a56c37" stroke="none" />
      {[-11, 11].map((d) =>
        blink(t, seed) > 0.6 ? (
          <path key={d} d={`M${d - 6} -4h12`} />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-4} rx={8} ry={wow ? 11 : 9} fill="#fff" strokeWidth={2.6} />
            <circle cx={d + lx * 3} cy={-3 + ly * 3} r={4} fill="#4a2a10" stroke="none" />
          </g>
        ),
      )}
      <path d={wow ? 'M-3 14a4 5 0 1 0 8 0a4 5 0 1 0 -8 0' : 'M-6 14H8'} fill="none" strokeWidth={3} strokeLinecap="round" />
    </g>
  </g>
);
/** the worm with the miner's lamp. on = lamp */
export const Worm: React.FC<{t: number; x: number; y: number; s?: number; on?: number; flip?: boolean; go?: number; rise?: number; look?: 'calm' | 'wow'}> = ({t, x, y, s = 1, on: lamp = 1, flip, go = 0, rise = 1, look = 'calm'}) => {
  const pts = spine(-150, -16, 280, (u) => mix(90, 90 - 82 * smooth((u - 0.45) / 0.4), rise) + Math.sin(u * 9 - t * 7) * mix(4, 16, go) * (1 - u * 0.4), 34),
    h = pts[pts.length - 1];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={-70} cy={6} rx={110} ry={10} fill="#7a4a1c" opacity=".28" />
      {lamp > 0 && <path d={`M${h[0] + 26} ${h[1] - 34}L${h[0] + 640} ${h[1] - 330}V${h[1] + 90}Z`} fill="url(#gLamp)" opacity={lamp * 0.9} />}
      <Tube pts={pts} w={(u) => mix(20, 46, Math.min(1, u * 3))} c={['#8f3b45', '#f7a59b', '#ffd9d0']} line={4.500} />
      {[0.2, 0.3, 0.4, 0.5, 0.6, 0.7].map((u) => {
        const [a, b, g] = on(pts, u);
        return <path key={u} d="M-20 0Q0 6 20 0" stroke="#d97a78" strokeWidth={4} fill="none" transform={`translate(${a} ${b}) rotate(${g})`} />;
      })}
      <g transform={`translate(${h[0]} ${h[1]})`} stroke="#8f3b45" strokeWidth={4} strokeLinejoin="round">
        <circle r={33} fill="url(#gWorm)" />
        {[-4, 17].map((d) => (blink(t, 1.6) > 0.6 ? <path key={d} d={`M${d - 7} 0h14`} /> : <g key={d}><ellipse cx={d} cy={0} rx={9} ry={look === 'wow' ? 13 : 10} fill="#fff" strokeWidth={3} /><circle cx={d + 3} cy={1} r={4.600} fill="#3a1a20" stroke="none" /></g>))}
        <path d={look === 'wow' ? 'M5 19a4 5 0 1 0 8 0a4 5 0 1 0 -8 0' : 'M2 18Q10 24 18 17'} fill="none" strokeLinecap="round" />
        <path d="M-35 -10Q-34 -46 2 -46Q36 -44 37 -12Q0 -24 -35 -10Z" fill="#ffd02e" stroke="#7a4a05" />
        <circle cx={26} cy={-32} r={12} fill={lamp > 0.3 ? '#fffbe0' : '#9fb3bf'} stroke="#7a4a05" />
      </g>
    </g>
  );
};
/** the tiny plant asleep inside the seed. wake 0..1 uncurls it; roll 0..1 turns it over in bed */
export const Embryo: React.FC<{t: number; x: number; y: number; s?: number; wake?: number; roll?: number; look?: 'shut' | 'open'}> = ({t, x, y, s = 1, wake = 0, roll = 0, look = 'shut'}) => {
  const br = sn(t, 2.6) * 2,
    q = smooth(roll),
    hop = Math.sin(roll * Math.PI) * 52,
    all = through([[-262, -122 - br - 60 * wake], [-286, -70], [-240, -30], [-130, -32], [0, -40], [74, -78 - br - 20 * wake], [128, -150 - br * 1.5 - 70 * wake]], 12),
    e = all[all.length - 1],
    f = on(all, 0.84),
    sway = mix(-1, 1, q) * 16;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={18} rx={330} ry={34} fill="#b98f4a" opacity=".25" />
      <path d="M-310 -10Q-330 -66 -250 -62Q0 -30 250 -62Q330 -66 312 -8Q300 30 0 30Q-300 30 -310 -10Z" fill="#fffaf0" stroke="#a97a3c" strokeWidth={6} />
      <path d="M40 -52Q30 -104 110 -104Q236 -110 244 -66Q240 -36 140 -38Q50 -36 40 -52Z" fill="#ffffff" stroke="#a97a3c" strokeWidth={5} />
      <g transform={`translate(0 ${-hop}) rotate(${Math.sin(roll * Math.PI * 2) * 5})`}>
        <Leaf x={e[0]} y={e[1] + 10} a={e[2] - 24 + sway - 26 * wake} L={140} W={52} open={0.5 + 0.5 * wake} curl={-20 - 20 * wake + sway} line={5} />
        <Leaf x={e[0]} y={e[1] + 10} a={e[2] + 14 + sway + 26 * wake} L={128} W={52} open={0.46 + 0.54 * wake} curl={16 + 24 * wake + sway} line={5} />
        <Tube pts={all} w={(u) => (u < 0.35 ? mix(18, 60, u / 0.35) : 66)} c={['#7f8f3f', '#f3f5cd', '#ffffff']} line={5} />
        <g transform={`translate(${f[0] + mix(9, -8, q)} ${f[1] + 2}) rotate(${mix(26, -6, q)}) scale(${mix(1, -1, q) >= 0 ? 1 : -1} 1)`} stroke="#4c5a20" strokeWidth={5} fill="none" strokeLinecap="round">
          {look === 'shut' || blink(t, 0.9) > 0.6 ? (
            <path d="M-26 -4Q-19 4 -11 -3M7 -5Q14 3 22 -4M-5 14Q0 18 6 13" />
          ) : (
            <g>
              {[-18, 14].map((d) => (
                <g key={d}>
                  <ellipse cx={d} cy={-5} rx={10} ry={12} fill="#fff" strokeWidth={3.5} />
                  <circle cx={d + 3} cy={-4} r={5.5} fill="#2c3612" stroke="none" />
                </g>
              ))}
              <path d="M-6 16Q0 21 7 15" />
            </g>
          )}
          <path d="M-31 8h.1M27 7h.1" stroke="#ffb3a0" strokeWidth={11} opacity=".8" />
        </g>
      </g>
      <g transform={`translate(0 ${-hop * 0.55})`} opacity={cl(1.4 - wake * 2)} stroke="#5f8a35" strokeWidth={6}>
        <path d={`M-246 -4Q-250 ${-90 + br} -170 ${-90 + br}Q-80 ${-100 + br * 1.5} -14 ${-72 + br}Q14 -30 0 22Q-236 34 -246 -4Z`} fill="#bfe58c" />
        {[-190, -130, -70].map((d) => (
          <path key={d} d={`M${d} ${-70 + br}l10 -9l10 9l-10 9zM${d + 24} ${-28 + br}l10 -9l10 9l-10 9z`} fill="#fffdf2" stroke="none" />
        ))}
        <path d={`M-14 ${-72 + br}Q14 -30 0 22Q22 20 32 18Q44 -34 14 ${-78 + br}Z`} fill="#fffdf2" strokeWidth={5} />
      </g>
      {wake < 0.1 &&
        [0, 1, 2].map((i) => {
          const k = (t * 0.42 + i / 3) % 1;
          return (
            <Txt key={i} x={236 + k * 70 + sn(t, 1.7, i * 0.3) * 8} y={-230 - k * 130} s={34 + k * 38} c="#8a9a4a" o={Math.sin(k * Math.PI)}>
              z
            </Txt>
          );
        })}
    </g>
  );
};
export const Can: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  // x,y = the top of the handle, which is where the hand is
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#1d5f66" strokeWidth={6} strokeLinejoin="round">
    <path d="M-46 60Q-50 -6 4 -4Q54 -4 50 60" fill="none" strokeWidth={19} />
    <path d="M-46 60Q-50 -6 4 -4Q54 -4 50 60" fill="none" stroke="#a5e6df" strokeWidth={9} />
    <path d="M66 126L156 54L170 66L70 164Z" fill="url(#gCan)" />
    <path d="M146 38L186 72L170 88L136 54Z" fill="#a5e6df" />
    <path d="M-72 58H72L64 170Q0 182 -64 170Z" fill="url(#gCan)" />
    <ellipse cy={58} rx={72} ry={13} fill="#e2faf7" />
    <path d="M-52 82L-48 146" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity=".7" />
  </g>
);
export const Cane: React.FC<{x: number; y0: number; y1: number; r?: number}> = ({x, y0, y1, r = 15}) => (
  <g stroke="#7a5516" strokeWidth={4.500} strokeLinejoin="round">
    <rect x={x - r} y={y1} width={2 * r} height={y0 - y1} fill="url(#gCane)" />
    {[...Array(Math.max(0, Math.ceil((y0 - y1) / 170)))].map((_, i) => (
      <rect key={i} x={x - r - 3} y={y0 - 120 - i * 170} width={2 * r + 6} height={9} rx={4} fill="#c99b3e" strokeWidth={3} />
    ))}
  </g>
);
/** a stem wound round a cane. Beans wind like a common screw: in front of the cane they rise from lower left to upper right */
export const helix = (x: number, y: number, r: number, pitch: number, turns: number): {pts: Pt[]; front: boolean[]} => {
  const n = Math.ceil(turns * 28),
    q = [...Array(n + 1)].map((_, i) => {
      const g = Math.PI + (i / 28) * Math.PI * 2;
      return [x + r * Math.cos(g), y - (pitch * i) / 28, Math.sin(g) <= 0.001] as const;
    });
  return {
    front: q.map((k) => k[2]),
    pts: q.map((k, i) => {
      const a = q[Math.max(0, i - 1)],
        b = q[Math.min(n, i + 1)];
      return [k[0], k[1], (Math.atan2(b[0] - a[0], a[1] - b[1]) * 180) / Math.PI];
    }),
  };
};
/** draw the part of a wound stem that is behind (or in front of) the cane, up to a length of 0..1 */
export const Wound: React.FC<{h: {pts: Pt[]; front: boolean[]}; p: number; near: boolean; w: number; line?: number}> = ({h, p, near, w, line = 4}) => {
  const end = Math.floor(p * (h.pts.length - 1)),
    runs: Pt[][] = [];
  let run: Pt[] | null = null;
  for (let i = 0; i <= end; i++) {
    if (h.front[i] === near) {
      if (!run) {
        run = i ? [h.pts[i - 1]] : [];
        runs.push(run);
      }
      run.push(h.pts[i]);
    } else if (run) {
      run.push(h.pts[i]);
      run = null;
    }
  }
  return (
    <g>
      {runs.filter((r) => r.length > 1).map((r, i) => (
        <Tube key={i} pts={r} w={() => w} line={line} />
      ))}
    </g>
  );
};

/* ---- the touch-me-not. fold 0..1 for each finger; the leaflets shut in pairs from the tip inwards ---- */
export const fingerAt = (x: number, y: number, a: number, L: number, bow: number) => spine(x, y, L, (u) => a + bow * u, 22);
export const Finger: React.FC<{t: number; pts: Pt[]; fold: number; seed?: number; k?: number}> = ({t, pts, fold, seed = 0, k = 1}) => (
  <g>
    {[...Array(19)].map((_, i) => {
      const u = 0.1 + (i / 18) * 0.89,
        [x, y, a] = on(pts, u),
        shut = smooth(fold * 2.1 - (1 - u) * 1.1),
        L = (46 + 26 * Math.sin(u * 2.9)) * k;
      return (
        <g key={i} transform={`translate(${F(x)} ${F(y)}) rotate(${F(a)})`} stroke={LEAFLINE} strokeWidth={3} strokeLinejoin="round">
          {[-1, 1].map((d) => (
            <g key={d} transform={`rotate(${F(d * mix(80 + sn(t, 2.3, i * 0.08 + seed) * 3, 13, shut))})`}>
              <path d={`M0 0Q${-11 * k} ${-L * 0.5} 0 ${-L}Q${11 * k} ${-L * 0.5} 0 0Z`} fill={d < 0 ? 'url(#gLeaf)' : 'url(#gLeaf2)'} />
              <path d={`M0 ${-L * 0.1}V${-L * 0.8}`} stroke="#e4f8b4" strokeWidth={1.500} />
            </g>
          ))}
        </g>
      );
    })}
    <Tube pts={pts} w={(u) => mix(8, 4, u) * k} line={2.4} c={['#7a3a4a', '#d98a90', '#ffc4c0']} />
  </g>
);
export const Pom: React.FC<{t: number; x: number; y: number; r: number}> = ({t, x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3) * 5})`}>
    {[...Array(26)].map((_, i) => (
      <path key={i} d={`M0 0L0 ${-r * (0.86 + 0.18 * rnd(i))}`} stroke={i % 2 ? '#ef86c0' : '#ffc6e4'} strokeWidth={r * 0.09} strokeLinecap="round" transform={`rotate(${i * 13.85})`} />
    ))}
    <circle r={r * 0.62} fill="url(#gPom)" />
    {[...Array(16)].map((_, i) => (
      <circle key={i} cx={Math.sin(i * 2.4) * r * 0.24 * Math.sqrt(i + 1) * 1.02} cy={Math.cos(i * 2.4) * r * 0.24 * Math.sqrt(i + 1) * 1.02} r={r * 0.055} fill="#fffbd0" />
    ))}
  </g>
);

/* ---- flower and pod ---- */
/** a bean flower, side on. open 0..1; wilt 0..1 drops the petals */
export const Flower: React.FC<{t: number; x: number; y: number; s?: number; a?: number; open: number; wilt?: number}> = ({t, x, y, s = 1, a = 0, open, wilt = 0}) => {
  const petal = (d: string, r: number, f: string, i: number) => {
    const w = smooth(wilt * 1.6 - i * 0.2);
    return (
      <g key={i} transform={`translate(${w * (i - 1) * 70 + sn(t, 0.9, i * 0.3) * 20 * w} ${w * w * 420}) rotate(${r * open + w * (120 + i * 50)}) scale(${mix(0.42, 1, open)} ${mix(0.55, 1, open)})`} opacity={cl(3 - w * 3)}>
        <path d={d} fill={f} stroke="#8a62b8" strokeWidth={4} strokeLinejoin="round" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {open > 0.02 && petal('M0 0Q-54 -26 -50 -74Q-34 -108 0 -92Q34 -108 50 -74Q54 -26 0 0Z', -34, '#f3e6ff', 0)}
      {petal('M0 0Q-8 -50 26 -74Q58 -70 56 -38Q44 -8 0 0Z', 34, '#d9bdf7', 1)}
      {petal('M0 0Q0 -40 28 -46Q46 -36 38 -16Q22 0 0 0Z', 60, '#ffffff', 2)}
      <path d="M-15 12Q-20 -12 0 -16Q20 -12 15 12Q0 20 -15 12Z" fill="#7cc64c" stroke={LEAFLINE} strokeWidth={4} />
    </g>
  );
};
/** a pod hanging down along a bent line. fill = how fat; gape 0..1 = open like a case, with the new beans inside */
export const Pod: React.FC<{t: number; pts: Pt[]; w: number; gape?: number; n?: number; ripe?: number; wake?: number}> = ({t, pts, w, gape = 0, n = 5, ripe = 0}) => {
  const wide = (u: number) => w * Math.pow(Math.sin(Math.PI * cl(0.04 + u * 0.93)), 0.42) * (1 + 0.1 * Math.cos(u * Math.PI * 2 * n)),
    len = pts.reduce((q, p, i) => (i ? q + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0),
    e = pts[pts.length - 1],
    skin = mixc('#8fd052', '#efd98a', ripe),
    lite = mixc('#d6f59a', '#fff6cf', ripe),
    dark = mixc(LEAFLINE, '#8a6420', ripe);
  return (
    <g strokeLinejoin="round">
      <path d={`M${e[0]} ${e[1]}q${w * 0.1} ${w * 0.5} ${w * 0.42} ${w * 0.56}`} stroke={dark} strokeWidth={w * 0.13} fill="none" strokeLinecap="round" />
      {gape > 0 && (
        <g>
          <path d={ribbon(pts, (u) => wide(u) * (1 + 0.62 * gape))} fill={skin} stroke={dark} strokeWidth={8} />
          <path d={ribbon(pts, (u) => wide(u) * (0.2 + 0.98 * gape))} fill="#fffbe6" stroke={mixc(dark, skin, 0.5)} strokeWidth={4} />
          {[...Array(n)].map((_, i) => {
            const [x, y, a] = on(pts, (i + 0.72) / (n + 0.44));
            return <Bean key={i} t={t} x={x} y={y} a={a - 90} s={(len / n / 145) * cl(gape * 1.4)} look="shut" seed={20 + i} />;
          })}
        </g>
      )}
      {gape < 0.98 &&
        [-1, 1].map((d) =>
          gape === 0 && d > 0 ? null : (
            <g key={d} opacity={cl(2 - gape * 2)}>
              <path d={ribbon(pts, (u) => wide(u) * (gape ? 0.5 - gape * 0.3 : 1), gape ? d * (0.52 + gape * 1.9) : 0)} fill={skin} stroke={dark} strokeWidth={7} />
              <path d={ribbon(pts, (u) => wide(u) * 0.16, gape ? d * 1.6 : -1.6)} fill={lite} opacity=".9" />
              {gape === 0 &&
                [...Array(n)].map((_, i) => {
                  const [x, y, a] = on(pts, (i + 0.72) / (n + 0.44));
                  return <ellipse key={i} rx={w * 0.33} ry={w * 0.46} fill={lite} opacity=".5" transform={`translate(${x} ${y}) rotate(${a})`} />;
                })}
            </g>
          ),
        )}
    </g>
  );
};

/* ---- the scoreboard ---- */
export type Row = {name: string; at: number; car: string; bean: string; carAt?: number; beanAt?: number};
const Sign: React.FC<{k: string; p: number}> = ({k, p}) => (
  <g transform={`scale(${p})`}>
    {k === 'yes' ? (
      <g>
        <circle r={33} fill="#4fb04a" stroke="#1f5230" strokeWidth={4} />
        <path d="M-15 1L-4 13L16 -11" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ) : k === 'no' ? (
      <g>
        <circle r={33} fill="#ff8a6b" stroke="#8a2d18" strokeWidth={4} />
        <path d="M-12 -12L12 12M12 -12L-12 12" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
      </g>
    ) : (
      <text textAnchor="middle" y={24} fontFamily={fontFamily} fontWeight={800} fontSize={68} fill={NAVY}>
        {k}
      </text>
    )}
  </g>
);
export const Board: React.FC<{t: number; x: number; y: number; s?: number; rows: Row[]; a?: number; legs?: boolean; you?: boolean}> = ({t, x, y, s = 1, rows, a = 0, legs, you}) => {
  const H = 142 + rows.length * 88;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      {legs && (
        <g stroke={NAVY} strokeWidth={6}>
          <path d={`M-210 ${H - 20}L-240 ${H + 92}M210 ${H - 20}L240 ${H + 92}`} stroke={NAVY} strokeWidth={26} strokeLinecap="round" />
          <path d={`M-210 ${H - 20}L-240 ${H + 92}M210 ${H - 20}L240 ${H + 92}`} stroke="#e9c88f" strokeWidth={14} strokeLinecap="round" />
        </g>
      )}
      <rect x={-316} y={6} width={640} height={H} rx={30} fill="#4a3a7a" opacity=".18" />
      <rect x={-322} y={-6} width={644} height={H} rx={30} fill="#fffdf6" stroke={NAVY} strokeWidth={7} />
      <path d="M-318 96V24Q-318 -2 -292 -2H292Q318 -2 318 24V96Z" fill="#ffd955" />
      <path d="M-322 96H322" stroke={NAVY} strokeWidth={5} />
      {you ? (
        <text x={66} y={63} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={46} fill={NAVY}>
          YOU
        </text>
      ) : (
        <g transform="translate(66 88) scale(.46)">
          <Car t={t} x={0} y={0} lx={0.8} />
        </g>
      )}
      <Bean t={t} x={228} y={48} s={0.66} seed={3} look="side" lx={-1} />
      {rows.map((r, i) => {
        const p = popIn(t, r.at, 0.4);
        return (
          <g key={r.name} transform={`translate(0 ${142 + i * 88})`} opacity={cl(p * 1.5)}>
            {i % 2 === 0 && <rect x={-306} y={-41} width={612} height={82} rx={16} fill="#eaf6e2" />}
            <text x={-284} y={16} fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY}>
              {r.name}
            </text>
            <g transform="translate(66 0)">
              <Sign k={r.car} p={popIn(t, r.carAt ?? r.at + 0.2)} />
            </g>
            <g transform="translate(228 0)">
              <Sign k={r.bean} p={popIn(t, r.beanAt ?? r.at + 0.35)} />
            </g>
          </g>
        );
      })}
    </g>
  );
};
/** big lettering for a bright film: strong colour, white edge, thin navy rim */
export const Word: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 96, c = NAVY, r = 0, children}) => {
  if (t < a || t > b) return null;
  const out = 1 - pr(t, b - 0.2, b);
  const ch = [...children];
  const wide = ch.map((q) => (/[MWmw]/.test(q) ? 0.96 : /[iIl.,:!' ]/.test(q) ? 0.36 : /[A-Z0-9]/.test(q) ? 0.76 : 0.63) * s),
    all = wide.reduce((p, q) => p + q, 0);
  let X = -all / 2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 3}) rotate(${r + sn(t, 4.3) * 0.5}) scale(${out})`} fontFamily={fontFamily} fontWeight={800} fontSize={s}>
      {[0, 1].map((pass) => {
        X = -all / 2;
        return ch.map((q, i) => {
          const k = pr(t, a + i * 0.025, a + i * 0.025 + 0.36, back),
            cx = X + wide[i] / 2;
          X += wide[i];
          return (
            <g key={pass + '_' + i} transform={`translate(${cx} ${(1 - k) * 50}) scale(${t < a + i * 0.025 ? 0 : k})`}>
              {pass === 0 ? (
                <g strokeLinejoin="round" textAnchor="middle">
                  <text y={s * 0.36} stroke={NAVY} strokeWidth={s * 0.32} fill="none" opacity=".9">{q}</text>
                </g>
              ) : (
                <text y={s * 0.36} textAnchor="middle" fill={c} stroke="#fffdf6" strokeWidth={s * 0.22} strokeLinejoin="round" paintOrder="stroke">{q}</text>
              )}
            </g>
          );
        });
      })}
    </g>
  );
};
/** a white card with a pointer: STIMULUS, RESPONSE, root, shoot */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; tx?: number; ty?: number; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, tx, ty, s = 46, c = '#fffdf6', children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b)),
    w = [...children].length * s * 0.66 + s * 1.5,
    q = pr(t, a, a + 0.3, eio) * (1 - pr(t, b - 0.2, b));
  return (
    <g strokeLinejoin="round">
      {tx !== undefined && ty !== undefined && (
        <g opacity={1 - pr(t, b - 0.2, b - 0.08)}>
          <path d={`M${x} ${y}L${mix(x, tx, q)} ${mix(y, ty, q)}`} stroke={NAVY} strokeWidth={14} strokeLinecap="round" />
          <path d={`M${x} ${y}L${mix(x, tx, q)} ${mix(y, ty, q)}`} stroke={c} strokeWidth={6} strokeLinecap="round" />
          <circle cx={mix(x, tx, q)} cy={mix(y, ty, q)} r={12} fill={c} stroke={NAVY} strokeWidth={5} />
        </g>
      )}
      <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 3.7) * 1})`}>
        <rect x={-w / 2 + 4} y={-s * 0.9 + 8} width={w} height={s * 1.8} rx={s * 0.5} fill={NAVY} opacity=".18" />
        <rect x={-w / 2} y={-s * 0.9} width={w} height={s * 1.8} rx={s * 0.5} fill={c} stroke={NAVY} strokeWidth={6} />
        <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={NAVY}>
          {children}
        </text>
      </g>
    </g>
  );
};
/** dust thrown up by speed or a landing: kind = 1 goes both ways, or -1 left only */
export const Dust: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string; way?: number; d?: number}> = ({t, a, x, y, r = 120, n = 10, c = '#fff8ea', way = 0, d = 0.8}) => {
  const p = (t - a) / d;
  if (p <= 0 || p >= 1) return null;
  const e = 1 - (1 - p) ** 3;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const side = way || (i % 2 ? 1 : -1);
        return <circle key={i} cx={x + side * r * e * (0.35 + rnd(i) * 1.1)} cy={y - r * 0.5 * e * rnd(i * 3)} r={r * 0.2 * (0.5 + rnd(i * 5)) * (1 - p) * (0.5 + p)} fill={c} stroke="#cdbfa8" strokeWidth={2.500} />;
      })}
    </g>
  );
};
export const Halo: React.FC<{x: number; y: number; r: number; o?: number; c?: string}> = ({x, y, r, o = 1, c = '#fffbe0'}) => <Glow x={x} y={y} r={r} c={c} o={o} />;
/** light streaming from the upper right down to a point */
export const Beam: React.FC<{t: number; x: number; y: number; fx?: number; fy?: number; w?: number; o: number; id: string}> = ({t, x, y, fx = 1980, fy = -120, w = 260, o, id}) => {
  if (o <= 0) return null;
  const g = Math.atan2(y - fy, x - fx),
    nx = -Math.sin(g),
    ny = Math.cos(g);
  return (
    <g opacity={o}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={fx} y1={fy} x2={x} y2={y}>
          <stop offset="0" stopColor="#fff2a0" stopOpacity=".95" />
          <stop offset=".7" stopColor="#fff2a0" stopOpacity=".6" />
          <stop offset="1" stopColor="#fff6c0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`M${fx + nx * w * 0.5} ${fy + ny * w * 0.5}L${x + nx * w} ${y + ny * w}L${x - nx * w} ${y - ny * w}L${fx - nx * w * 0.5} ${fy - ny * w * 0.5}Z`} fill={`url(#${id})`} />
      {[...Array(16)].map((_, i) => {
        const q = (rnd(i) + t * (0.12 + 0.1 * rnd(i * 3)) + ran(t) * 0.3) % 1,
          k = (rnd(i * 7) - 0.5) * w * 1.3;
        return <circle key={i} cx={mix(fx, x, q) + nx * k} cy={mix(fy, y, q) + ny * k} r={3 + 4 * rnd(i * 5)} fill="#fffef0" opacity={Math.sin(q * Math.PI)} />;
      })}
    </g>
  );
};

/* ---- more small parts ---- */
export const Gauge: React.FC<{t: number; x: number; y: number; s: number}> = ({t, x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.9)})`} stroke={NAVY} strokeWidth={8} strokeLinejoin="round">
    <circle r={196} cy={10} fill={NAVY} opacity=".14" stroke="none" />
    <circle r={190} fill="url(#gSteel)" />
    <circle r={162} fill="#fffdf6" strokeWidth={5} />
    {[...Array(11)].map((_, i) => (
      <rect key={i} x={-4} y={-148} width={8} height={i % 5 ? 20 : 34} rx={4} fill={i > 7 ? '#ff7d62' : NAVY} stroke="none" transform={`rotate(${-125 + i * 25})`} />
    ))}
    <text x={-88} y={92} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={NAVY} stroke="none">
      0
    </text>
    <text y={138} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#5c7890" stroke="none">
      speed
    </text>
    <g transform={`rotate(${-125 + Math.max(0, sn(t, 0.23)) * 3.4 + Math.abs(sn(t, 0.7)) * 1.6})`}>
      <path d="M-9 14L-3 -120H3L9 14Z" fill="#e2513a" strokeWidth={4} />
    </g>
    <circle r={17} fill="url(#gBtn)" strokeWidth={5} />
    <path d="M-124 -72A146 146 0 0 1 -30 -142" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity=".8" />
  </g>
);
/** a breath of air: curls that run along themselves. dir = 1 to the right */
export const Breeze: React.FC<{t: number; x: number; y: number; s?: number; dir?: number; o?: number; face?: boolean}> = ({t, x, y, s = 1, dir = 1, o = 1, face}) => (
  <g transform={`translate(${x} ${y + sn(t, 1.9) * 8}) scale(${s * dir} ${s})`} fill="none" strokeLinecap="round" opacity={o}>
    {[['M-190 -34H40A36 36 0 1 0 6 -72', 0], ['M-150 0H110A44 44 0 1 1 66 46', 0.3], ['M-200 34H-20A28 28 0 1 1 -48 64', 0.6]].map(([d, k], i) => (
      <g key={i} transform={`translate(${sn(t, 1.4, k as number) * 12} 0)`}>
        <path d={d as string} stroke="#4aa6d8" strokeWidth={23} />
        <path d={d as string} stroke="#e9f9ff" strokeWidth={13} />
        <path d={d as string} stroke="#9edcf7" strokeWidth={13} strokeDasharray="40 190" strokeDashoffset={-t * 330 + i * 70} />
      </g>
    ))}
    {face && (
      <g stroke={NAVY} strokeWidth={5} transform="translate(56 -2)">
        <path d="M-12 0v.1M18 0v.1" strokeWidth={13} />
        <path d="M-2 15q5 6 11 0" />
      </g>
    )}
  </g>
);
/** the green workers inside a leaf. shades = dark glasses on */
export const Green: React.FC<{t: number; x: number; y: number; r?: number; seed?: number; joy?: number; shades?: number}> = ({t, x, y, r = 50, seed = 0, joy = 0, shades = 0}) => {
  const hop = Math.abs(sn(t, 0.84, rnd(seed))) * 24 * joy;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy={r * 0.62} rx={r * 1.1 - hop * 0.4} ry={r * 0.16} fill="#2f6b3a" opacity=".28" />
      <g transform={`translate(0 ${-hop}) scale(${r / 50}) rotate(${sn(t, 2.3, rnd(seed)) * 4})`} stroke={LEAFLINE} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
        <path d={`M-52 4Q-76 ${8 - joy * 40} -84 ${-6 - joy * 44}M52 4Q76 ${8 - joy * 40} 84 ${-6 - joy * 44}`} strokeWidth={9} fill="none" />
        <ellipse rx={62} ry={38} fill="url(#gLeaf2)" />
        <ellipse cx={-28} cy={-20} rx={14} ry={6} fill="#fff" opacity=".7" stroke="none" transform="rotate(-20 -28 -20)" />
        {[-17, 17].map((d) => (blink(t, seed) > 0.6 ? <path key={d} d={`M${d - 7} -4h14`} strokeWidth={4} /> : <g key={d}><ellipse cx={d} cy={-4} rx={10} ry={12} fill="#fff" strokeWidth={3} /><circle cx={d + 3} cy={-5} r={5} fill={NAVY} stroke="none" /></g>))}
        <path d="M-9 16Q0 24 10 15" fill="none" strokeWidth={4} />
        {shades > 0 && (
          <g transform={`translate(0 ${-4 - (1 - shades) * 130})`} stroke={NAVY} strokeWidth={5}>
            <path d="M-58 -10H58" />
            <path d="M-34 -10H-4Q-4 14 -19 14Q-34 14 -34 -10ZM4 -10H34Q34 14 19 14Q4 14 4 -10Z" fill={NAVY} />
            <path d="M-27 -3l7 9M11 -3l7 9" stroke="#8fdcff" strokeWidth={3} />
          </g>
        )}
      </g>
    </g>
  );
};
/** a grain of food, made in the leaf */
export const Grain: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 24, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 24})`} stroke="#9a5f08" strokeWidth={4} strokeLinejoin="round">
    <path d="M0 -24L21 -12V12L0 24L-21 12V-12Z" fill="url(#gBtn)" />
    <path d="M-12 -9L0 -16L8 -11" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity=".9" />
  </g>
);
export const UpArrow: React.FC<{t: number; a: number; x: number; y: number; h: number; s?: number}> = ({t, a, x, y, h, s = 1}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.4, back) * h,
    q = Math.abs(sn(t, 1.1)) * 12;
  return (
    <path d={`M${x - 26 * s} ${y}V${y - p + 70 * s - q}H${x - 70 * s}L${x} ${y - p - q}L${x + 70 * s} ${y - p + 70 * s - q}H${x + 26 * s}V${y}Z`} fill="#fffdf6" stroke={NAVY} strokeWidth={8} strokeLinejoin="round" />
  );
};
/** the grown climber: a pot with a cane, the bean at the foot, and a stem wound up it */
export type ClimbSpec = {x: number; y: number; w: number; turns: number; top?: number; max?: number; tipA?: number; tipL?: number; cheer?: number; lean?: number};
export const climb = ({x, y, w, turns, max = 8, tipA = 10, tipL = 0.45}: ClimbSpec) => {
  const [sx, sy] = soilAt(x, y, w),
    cx = sx + 0.2 * w,
    r = 0.078 * w,
    y0 = sy - 0.86 * w,
    pitch = 0.62 * w,
    h = helix(cx, y0, r, pitch, max),
    p = cl(turns / max),
    e = on(h.pts, p),
    tip = spine(e[0], e[1], tipL * w, (u) => mix(e[2] * 0.5, tipA, smooth(u * 1.5)), 14);
  return {sx, sy, cx, r, y0, pitch, h, p, e, tip};
};
export const Climber: React.FC<{t: number; q: ClimbSpec; look?: Look; lx?: number; ly?: number; brow?: number; wind?: number}> = ({t, q, look, lx, ly, brow, wind = 1}) => {
  const {x, y, w, max = 8, cheer = 0} = q,
    c = climb(q),
    k = w / 230,
    nx = c.sx - 0.2 * w,
    n = max * 2;
  const foot = (top: P) => through([top, [top[0] + 0.01 * w, top[1] - 0.16 * w], [c.cx - 0.2 * w, c.y0 + 0.16 * w], [c.cx - c.r, c.y0]], 8);
  const bud = c.tip[c.tip.length - 1];
  return (
    <g>
      <Pot x={x} y={y} w={w} />
      <Wound h={c.h} p={c.p} near={false} w={13 * k} line={3.4 * k} />
      <Cane x={c.cx} y0={c.sy + 4} y1={q.top ?? c.y0 - max * c.pitch} r={9 * k} />
      <Wound h={c.h} p={c.p} near w={13 * k} line={3.4 * k} />
      <Plant t={t} q={{x: nx, y: c.sy + 2, neck: 0.22 * w, an: () => 0, shoot: 10, as: () => 0, pts: foot, w: 18 * k, bs: 0.82 * k, leaves: [{u: 0.5, side: -1, L: 0.42 * w, open: 1, droop: mix(26, -10, cheer), spread: mix(66, 40, cheer)}]}} look={look} lx={lx} ly={ly} brow={brow} line={3.4 * k} wind={wind} />
      {[...Array(n)].map((_, i) => {
        const u = (i + 0.5) / n,
          age = c.p - u;
        if (age < 0) return null;
        const side = i % 2 ? 1 : -1,
          a = on(c.h.pts, u);
        return <Frond key={i} t={t} p={[a[0], a[1], 0]} f={{u: i * 0.37, side, L: 0.4 * w * smooth(age * n * 0.5 + 0.12), open: smooth(age * n * 0.45), kind: 'tri', spread: mix(74, 38, cheer), droop: mix(22, -12, cheer)}} wind={wind} line={3 * k} />;
      })}
      <Tube pts={c.tip} w={(u) => mix(12, 6, u) * k} line={3.2 * k} />
      <Leaf x={bud[0]} y={bud[1]} a={bud[2] - 24} L={0.17 * w} open={0.5} curl={-14} line={3 * k} />
      <Leaf x={bud[0]} y={bud[1]} a={bud[2] + 22} L={0.15 * w} open={0.5} curl={14} line={3 * k} />
    </g>
  );
};
