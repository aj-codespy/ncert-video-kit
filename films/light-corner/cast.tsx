// The cast and props of this one film. Anything another film could use lives in src/kit.
import React from 'react';
import {Face, GOLD, Glow, cl, makePeople, mix, mixc, rnd, sn, type Mood, type P, type Person} from '@kit';
const R2D = 180 / Math.PI;

/* The people: all five figures come from ONE sheet, so everyone keeps one size and one look. Faces are drawn by the kit. */
const indian = {skin: '#ce8b5d', brow: '#1c1c33'};
const PEOPLE = {
  girl: {face: [232, 178, 31], ...indian},
  wave: {face: [294, 268, 31], ...indian},
  peek: {face: [283, 150, 27], ...indian},
  dad: {face: [210, 116, 26], ...indian, mouth: false},
  friend: {face: [283, 158, 28], skin: '#fccdad', brow: '#7a4a2a', lips: '#b5524a'},
} satisfies Record<string, Person>;
export const {Kid, at, GShadow, Sil} = makePeople(PEOPLE as Record<keyof typeof PEOPLE, Person>, 'girl');

export const Sun: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood; lx?: number; ly?: number; face?: number; shut?: number}> = ({
  t,
  x,
  y,
  r,
  mood = 'calm',
  lx = 0,
  ly = 0,
  face = 1,
  shut = 0,
}) => (
  <g>
    <Glow x={x} y={y} r={r * 3.1} c="#ffb52e" o={0.75} />
    <g transform={`translate(${x} ${y})`}>
      <g transform={`rotate(${t * 7})`}>
        {[...Array(14)].map((_, i) => (
          <path
            key={i}
            transform={`rotate(${(i * 360) / 14}) scale(${1 + 0.05 * sn(t, 1.6, i * 0.3)})`}
            d={`M${-r * 0.15} ${-r * 1.08}Q0 ${-r * (i % 2 ? 1.5 : 1.36)} ${r * 0.15} ${-r * 1.08}Z`}
            fill={i % 2 ? '#ffc93a' : '#ff9a2e'}
          />
        ))}
      </g>
      <circle r={r} fill="#ffcf3f" />
      <path d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * 1.35} ${r * 1.35} 0 0 0 0 ${-r}Z`} fill="#ffb12c" />
      <g transform={`scale(${face})`}>
        {[-1, 1].map((d) => (
          <ellipse key={d} cx={d * r * 0.55} cy={r * 0.2} rx={r * 0.13} ry={r * 0.09} fill="#ff8a4a" opacity=".7" />
        ))}
        <Face t={t} r={r} mood={mood} lx={lx} ly={ly} skin="#ffcf3f" ink="#7a2a10" seed={2} shut={shut} />
      </g>
    </g>
  </g>
);

/* light itself: a small stubborn traveller. dir = heading in degrees (0 = right), trail 0..1 */
export const Lumo: React.FC<{
  t: number;
  x: number;
  y: number;
  r?: number;
  mood?: Mood;
  lx?: number;
  ly?: number;
  dir?: number;
  trail?: number;
  o?: number;
  seed?: number;
  shut?: number;
}> = ({t, x, y, r = 40, mood = 'sly', lx = 0, ly = 0, dir = 0, trail = 0, o = 1, seed = 0, shut = 0}) => {
  if (o <= 0 || r <= 0) return null;
  return (
    <g transform={`translate(${x} ${y})`} opacity={cl(o)}>
      <Glow x={0} y={0} r={r * 2.8} c="#ffe27a" o={0.75} />
      {trail > 0 && (
        <g transform={`rotate(${dir})`}>
          <path d={`M${-r * 0.2} ${-r * 0.82}L${-r * (1.2 + 4.2 * trail)} 0L${-r * 0.2} ${r * 0.82}Z`} fill="#fff3b0" opacity=".55" />
          <path d={`M${-r * 0.2} ${-r * 0.45}L${-r * (1 + 2.4 * trail)} 0L${-r * 0.2} ${r * 0.45}Z`} fill="#fff" opacity=".6" />
        </g>
      )}
      <circle r={r} fill={GOLD} />
      <path
        d={`M${r * 0.38} ${-r * 0.92}A${r} ${r} 0 0 1 ${r * 0.38} ${r * 0.92}A${r * 1.35} ${r * 1.35} 0 0 0 ${r * 0.38} ${-r * 0.92}Z`}
        fill="#f0a614"
        opacity=".55"
      />
      <path
        d={`M${-r * 0.62} ${-r * 0.34}A${r * 0.72} ${r * 0.72} 0 0 1 ${-r * 0.16} ${-r * 0.7}`}
        stroke="#fff"
        strokeWidth={r * 0.09}
        fill="none"
        strokeLinecap="round"
        opacity=".7"
      />
      <Face t={t} r={r} mood={mood} lx={lx} ly={ly} skin={GOLD} ink="#5a3200" seed={seed} shut={shut} />
    </g>
  );
};
/* a straight line of light from 1 to 2, drawn as far as p; little dashes run along it to show which way it goes */
export const Ray: React.FC<{
  t: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  p?: number;
  w?: number;
  c?: string;
  o?: number;
  dash?: boolean;
}> = ({t, x1, y1, x2, y2, p = 1, w = 10, c = '#ffe27a', o = 1, dash = false}) => {
  const q = cl(p);
  if (q <= 0 || o <= 0) return null;
  const X = mix(x1, x2, q),
    Y = mix(y1, y2, q);
  return (
    <g opacity={cl(o)}>
      {!dash && <line x1={x1} y1={y1} x2={X} y2={Y} stroke={c} strokeWidth={w * 3.2} strokeLinecap="round" opacity=".22" />}
      <line
        x1={x1}
        y1={y1}
        x2={X}
        y2={Y}
        stroke={c}
        strokeWidth={dash ? w * 0.6 : w}
        strokeLinecap="round"
        strokeDasharray={dash ? `${w * 0.3} ${w * 2.2}` : undefined}
        opacity=".95"
      />
      {!dash && (
        <line
          x1={x1}
          y1={y1}
          x2={X}
          y2={Y}
          stroke="#fff"
          strokeWidth={w * 0.5}
          strokeLinecap="round"
          strokeDasharray={`${w * 0.4} ${w * 5.6}`}
          strokeDashoffset={-t * w * 26}
          opacity=".9"
        />
      )}
    </g>
  );
};
export const pathLen = (pts: P[]) => pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0);
/* a point p of the way along a path of straight pieces: x, y and heading */
export const along = (pts: P[], p: number): [number, number, number] => {
  let d = cl(p) * pathLen(pts);
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i],
      b = pts[i + 1],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (d <= l || i === pts.length - 2) {
      const k = l ? cl(d / l) : 0;
      return [mix(a[0], b[0], k), mix(a[1], b[1], k), Math.atan2(b[1] - a[1], b[0] - a[0]) * R2D];
    }
    d -= l;
  }
  return [pts[0][0], pts[0][1], 0];
};
export const PolyRay: React.FC<{t: number; pts: P[]; p?: number; w?: number; c?: string; o?: number; dash?: boolean}> = ({
  t,
  pts,
  p = 1,
  w = 10,
  c,
  o = 1,
  dash,
}) => {
  let d = cl(p) * pathLen(pts);
  const el: any[] = [];
  for (let i = 0; i < pts.length - 1 && d > 0; i++) {
    const a = pts[i],
      b = pts[i + 1],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    el.push(<Ray key={i} t={t} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} p={l ? d / l : 1} w={w} c={c} o={o} dash={dash} />);
    d -= l;
  }
  return <g>{el}</g>;
};
/* a ray going along d bounces off a mirror tilted by a degrees (its glass faces sin a, -cos a) */
export const refl = (d: P, a: number): P => {
  const n: P = [Math.sin(a / R2D), -Math.cos(a / R2D)],
    k = 2 * (d[0] * n[0] + d[1] * n[1]);
  return [d[0] - k * n[0], d[1] - k * n[1]];
};
/* a torch: x,y is the middle of its lens */
export const Torch: React.FC<{x: number; y: number; a?: number; s?: number; on?: number}> = ({x, y, a = 0, s = 1, on = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    {on > 0 && <Glow x={8} y={0} r={120} c="#fff3b0" o={0.7 * on} />}
    <rect x={-250} y={-27} width={176} height={54} rx={14} fill="#c7d2da" />
    <rect x={-250} y={3} width={176} height={24} rx={10} fill="#8e9daa" />
    <rect x={-196} y={-36} width={54} height={16} rx={8} fill="#e4574c" />
    <path d="M-80-27L-14-50V50L-80 27Z" fill="#aebcc7" />
    <path d="M-80 2L-14 4V50L-80 27Z" fill="#7d8c99" />
    <rect x={-18} y={-52} width={18} height={104} rx={6} fill="#5d6c79" />
    <ellipse cx={1} cy={0} rx={8} ry={44} fill={mixc('#8fa2ad', '#fff6c8', on)} />
  </g>
);
/* a rod and foot that holds something up over the desk */
export const Stand: React.FC<{x: number; y0: number; y1?: number; w?: number}> = ({x, y0, y1 = 905, w = 12}) => (
  <g>
    <ellipse cx={x} cy={y1 + 6} rx={66} ry={13} fill="#04121c" opacity=".3" />
    <rect x={x - w / 2} y={y0} width={w} height={y1 - y0} rx={w / 2} fill="#6f7f8c" />
    <ellipse cx={x} cy={y1} rx={58} ry={11} fill="#8e9daa" />
    <ellipse cx={x} cy={y1 - 4} rx={58} ry={11} fill="#b8c5cf" />
  </g>
);
/* an upright sheet seen a little from the side: cx,cy its middle, hh half its height */
export const sheet = (cx: number, cy: number, hh: number, hw = 85, k = 25) =>
  `M${cx - hw} ${cy - hh - k}L${cx + hw} ${cy - hh + k}V${cy + hh - k}L${cx - hw} ${cy + hh + k}Z`;
/* the screen: lit = how bright the patch of light on it is, R = radius of the round shadow on it */
export const Card: React.FC<{x: number; y: number; hh?: number; lit?: number; spot?: number; R?: number; id?: string; children?: any}> = ({
  x,
  y,
  hh = 270,
  lit = 1,
  spot = 255,
  R = 0,
  id = 'card',
  children,
}) => {
  const m = `matrix(${85 / hh} ${25 / hh} 0 1 ${x} ${y})`;
  return (
    <g>
      <clipPath id={id}>
        <path d={sheet(x, y, hh)} />
      </clipPath>
      <path d={sheet(x + 12, y + 10, hh)} fill="#04121c" opacity=".35" />
      <path d={sheet(x, y, hh)} fill="#6d8792" />
      <g clipPath={`url(#${id})`}>
        {lit > 0 && <circle r={spot} transform={m} fill="#fff4c4" opacity={cl(lit)} />}
        {R > 0 && <circle r={R} transform={m} fill="#30454f" />}
        {children}
      </g>
      <path d={sheet(x, y, hh)} fill="none" stroke="#dfe9ee" strokeWidth={6} opacity=".85" />
    </g>
  );
};
/* a cone of light from the point xs,ys, hh tall (half) where it meets xe; drawn between x1 and x2 */
export const Beam: React.FC<{xs: number; ys: number; xe: number; hh: number; x1?: number; x2?: number; o?: number}> = ({
  xs,
  ys,
  xe,
  hh,
  x1 = xs,
  x2 = xe,
  o = 1,
}) => {
  if (o <= 0 || x2 <= x1) return null;
  const h = (x: number) => 4 + ((hh - 4) * (x - xs)) / (xe - xs);
  return (
    <g opacity={cl(o)}>
      {[1, 0.5].map((q) => (
        <polygon
          key={q}
          points={`${x1},${ys - h(x1) * q} ${x2},${ys - h(x2) * q} ${x2},${ys + h(x2) * q} ${x1},${ys + h(x1) * q}`}
          fill="#ffe89a"
          opacity=".27"
        />
      ))}
    </g>
  );
};
/* the round shadow a ball of radius r at xo throws on a screen at xw, lit from the point xs */
export const shadowR = (xs: number, xo: number, r: number, xw: number) => (xw - xs) * Math.tan(Math.asin(Math.min(0.99, r / (xo - xs))));
export const tang = (xs: number, ys: number, xo: number, r: number): [P, P] => {
  const s = r / (xo - xs),
    c = Math.sqrt(1 - s * s);
  return [
    [xo - r * s, ys - r * c],
    [xo - r * s, ys + r * c],
  ];
};
/* the dark wedge behind the ball, where its light is missing */
export const Umbra: React.FC<{xs: number; ys: number; xo: number; r: number; xw: number; o?: number}> = ({xs, ys, xo, r, xw, o = 1}) => {
  const [a, b] = tang(xs, ys, xo, r),
    R = shadowR(xs, xo, r, xw);
  return <polygon points={`${a[0]},${a[1]} ${xw},${ys - R} ${xw},${ys + R} ${b[0]},${b[1]}`} fill="#0a2230" opacity={0.8 * o} />;
};
/* something put in the way of the light: glass, tracing paper or wood */
export const Panel: React.FC<{x: number; y: number; kind: 'glass' | 'paper' | 'wood'; hh?: number}> = ({x, y, kind, hh = 230}) => {
  const d = sheet(x, y, hh, 70, 20);
  return kind === 'glass' ? (
    <g>
      <path d={d} fill="#bfe9ff" opacity=".26" />
      <path d={d} fill="none" stroke="#e6f6ff" strokeWidth={7} opacity=".9" />
      <path d={`M${x - 40} ${y - hh + 30}L${x + 10} ${y - hh + 50}V${y - hh + 150}L${x - 40} ${y - hh + 140}Z`} fill="#fff" opacity=".28" />
    </g>
  ) : kind === 'paper' ? (
    <g>
      <path d={d} fill="#f3efe2" opacity=".85" />
      <path d={d} fill="none" stroke="#fffaf0" strokeWidth={5} opacity=".9" />
    </g>
  ) : (
    <g>
      <path d={d} fill="#a8672f" />
      <path d={`M${x + 34} ${y - hh + 12}L${x + 70} ${y - hh + 20}V${y + hh - 20}L${x + 34} ${y + hh - 10}Z`} fill="#7c4a1e" opacity=".7" />
      {[-0.6, -0.2, 0.25, 0.62].map((q, i) => (
        <path
          key={i}
          d={`M${x - 56} ${y + q * hh}q40 ${14 - i * 8} 108 4`}
          stroke="#7c4a1e"
          strokeWidth={5}
          fill="none"
          opacity=".6"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
};
/* a flat mirror: x,y the middle of its shiny face, a = its tilt; the face looks towards (sin a, -cos a) */
export const Mirror: React.FC<{x: number; y: number; a: number; len?: number; k?: number}> = ({x, y, a, len = 230, k = 1}) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}>
      <rect x={-len / 2} y={9} width={len} height={15} rx={5} fill="#8a6a3d" />
      <rect x={-len / 2} y={0} width={len} height={11} rx={3} fill="#cdeeff" />
      <rect x={-len / 2 + 10} y={2} width={len * 0.3} height={4} rx={2} fill="#fff" opacity=".85" />
    </g>
  );
export const Earth: React.FC<{t: number; x: number; y: number; r: number}> = ({t, x, y, r}) => (
  <g transform={`translate(${x} ${y})`}>
    <Glow x={0} y={0} r={r * 2.2} c="#7fc8ff" o={0.5} />
    <clipPath id={'earth' + Math.round(r)}>
      <circle r={r} />
    </clipPath>
    <circle r={r} fill="#2f8fe0" />
    <g clipPath={`url(#earth${Math.round(r)})`}>
      <path
        d={`M${-r * 0.7} ${-r * 0.5}q${r * 0.3} ${-r * 0.3} ${r * 0.6} ${-r * 0.1}q${r * 0.1} ${r * 0.3} ${-r * 0.1} ${r * 0.5}q${-r * 0.3} ${r * 0.2} ${-r * 0.5} ${-r * 0.4}Z`}
        fill="#4fc26b"
      />
      <path d={`M${r * 0.1} ${r * 0.2}q${r * 0.3} ${-r * 0.1} ${r * 0.4} ${r * 0.2}q${-r * 0.1} ${r * 0.4} ${-r * 0.4} ${r * 0.3}Z`} fill="#4fc26b" />
      <path d={`M${r * 0.3} ${-r}A${r} ${r} 0 0 1 ${r * 0.3} ${r}A${r * 1.5} ${r * 1.5} 0 0 0 ${r * 0.3} ${-r}Z`} fill="#04121c" opacity=".35" />
    </g>
  </g>
);
export const Moon: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={cl(o)}>
      <Glow x={0} y={0} r={r * 2.6} c="#cfe4ff" o={0.55} />
      <circle r={r} fill="#f4f0e1" />
      {[
        [-0.35, -0.3, 0.2],
        [0.2, 0.1, 0.26],
        [-0.15, 0.45, 0.15],
        [0.4, -0.45, 0.12],
      ].map(([a, b, c], i) => (
        <circle key={i} cx={a * r} cy={b * r} r={c * r} fill="#d9d3be" />
      ))}
      <path
        d={`M${r * 0.3} ${-r * 0.954}A${r} ${r} 0 0 1 ${r * 0.3} ${r * 0.954}A${r * 1.5} ${r * 1.5} 0 0 0 ${r * 0.3} ${-r * 0.954}Z`}
        fill="#0b2140"
        opacity=".3"
      />
    </g>
  );
/* a pine: its foot at 0,0 and its tip h above */
export const Tree: React.FC<{h?: number}> = ({h = 680}) => (
  <g>
    <path d={`M-20 0L-12 ${-h * 0.55}h24L20 0Z`} fill="#8a5a33" />
    <path d={`M4 0L8 ${-h * 0.55}h4L20 0Z`} fill="#6b4426" />
    <ellipse cx={0} cy={-h * 0.5} rx={h * 0.24} ry={h * 0.14} fill="#2f8f5b" />
    <ellipse cx={0} cy={-h * 0.68} rx={h * 0.2} ry={h * 0.14} fill="#39a468" />
    <ellipse cx={0} cy={-h * 0.85} rx={h * 0.14} ry={h * 0.15} fill="#46b877" />
    <ellipse cx={-h * 0.05} cy={-h * 0.87} rx={h * 0.06} ry={h * 0.07} fill="#6fd596" opacity=".6" />
  </g>
);
/* the sea scene: water line, boat, submarine and its periscope. The light's path: friend's face, top mirror, bottom mirror, eye */
export const WY = 640;
export const SUBP: P[] = [
  [1500, 300],
  [940, 300],
  [940, 860],
  [812, 860],
];
export const Water: React.FC<{t: number}> = ({t}) => {
  const pts = [...Array(33)].map((_, i) => `${i * 60},${WY + Math.sin(i * 0.9 + t * 1.6) * 5 + Math.sin(i * 0.37 - t * 0.9) * 4}`).join(' ');
  return (
    <g>
      <defs>
        <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1787a6" />
          <stop offset="1" stopColor="#06304a" />
        </linearGradient>
      </defs>
      <polygon points={`${pts} 1920,1080 0,1080`} fill="url(#wat)" />
      <polyline points={pts} fill="none" stroke="#bfeeff" strokeWidth={5} opacity=".7" />
      {[...Array(14)].map((_, i) => {
        const p = (t * 0.12 + rnd(i)) % 1;
        return (
          <circle
            key={i}
            cx={rnd(i * 3) * 1920}
            cy={1080 - p * 420}
            r={4 + rnd(i * 7) * 7}
            fill="none"
            stroke="#bfeeff"
            strokeWidth={2.5}
            opacity={0.35 * (1 - p)}
          />
        );
      })}
    </g>
  );
};
export const Boat: React.FC = () => (
  <g>
    <rect x={1656} y={190} width={10} height={412} fill="#8a6a45" />
    <path d="M1670 205L1790 560H1670Z" fill="#fff8ea" />
    <path d="M1670 205L1790 560H1740Z" fill="#e9dcc0" />
    <path d="M1330 602H1770L1722 668H1392Z" fill="#f4f1e8" />
    <path d="M1330 602H1770L1760 618H1340Z" fill="#d8493f" />
    <path d="M1392 668H1722L1730 654H1384Z" fill="#b9c4cc" />
  </g>
);
export const Sub: React.FC<{t: number; cut?: number; children?: any}> = ({t, cut = 0, children}) => (
  <g>
    <ellipse cx={288} cy={905} rx={12} ry={70 * Math.abs(Math.cos(t * 9)) + 8} fill="#c9a24a" />
    <path d="M330 830L270 770V1040L330 980Z" fill="#3f6373" />
    <rect x={880} y={700} width={120} height={90} rx={22} fill="#557f90" />
    <rect x={300} y={770} width={1040} height={270} rx={135} fill="#6a97a8" />
    <path d="M300 905a135 135 0 0 0 135 135h770a135 135 0 0 0 135 -135Z" fill="#557f90" />
    <rect x={318} y={872} width={1004} height={12} fill="#f2b233" />
    {[430, 540, 1290].map((x) => (
      <g key={x}>
        <circle cx={x} cy={835} r={26} fill="#2a4755" />
        <circle cx={x} cy={835} r={18} fill="#ffe9a8" opacity={0.75 + 0.2 * sn(t, 2.3, x)} />
      </g>
    ))}
    {cut > 0 && (
      <g opacity={cl(cut)}>
        <clipPath id="subin">
          <rect x={620} y={795} width={640} height={218} rx={40} />
        </clipPath>
        <rect x={620} y={795} width={640} height={218} rx={40} fill="#1b3a49" />
        <g clipPath="url(#subin)">
          <rect x={620} y={985} width={640} height={30} fill="#2c5263" />
          <Glow x={1100} y={815} r={210} c="#ffd98a" o={0.35} />
          <rect x={1050} y={905} width={170} height={82} rx={10} fill="#34586a" />
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={1090 + i * 45}
              cy={940}
              r={12}
              fill={['#ff6b5e', '#ffd23a', '#5fe0a0'][i]}
              opacity={0.6 + 0.4 * sn(t, 1.3, i * 0.3)}
            />
          ))}
          {children}
        </g>
        <rect x={620} y={795} width={640} height={218} rx={40} fill="none" stroke="#9fc3cf" strokeWidth={8} />
      </g>
    )}
  </g>
);
export const Peri: React.FC<{up?: number; m1?: number; m2?: number}> = ({up = 1, m1 = 1, m2 = 1}) => (
  <g>
    {up > 0 && (
      <g>
        <clipPath id="peri">
          <rect x={820} y={920 - 690 * cl(up)} width={230} height={690 * cl(up)} />
        </clipPath>
        <g clipPath="url(#peri)">
          <path d="M1020 260H900V820H850V900H980V340H1020Z" fill="#0d2733" />
          <path
            d="M1020 260H900V820H850M850 900H980V340H1020"
            fill="none"
            stroke="#c7d2da"
            strokeWidth={10}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
      </g>
    )}
    <Mirror x={940} y={300} a={135} len={104} k={m1} />
    <Mirror x={940} y={860} a={-45} len={104} k={m2} />
  </g>
);
