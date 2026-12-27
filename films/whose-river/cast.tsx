// The cast, props and sets of this film. People and places are painted (pictures.json); the river, the crab, the fish, the dam and all water are drawn here so they can act.
import React from 'react';
import {Pic, Place, Rain, Txt, back, blink, cl, ei, eio, eo, hOf, mix, pr, rnd, sc, sn, type P, type View} from '@kit';

export const INKY = '#3a2a22'; // the dark outline used in the painted pictures
export const DEEP = '#0c5a70'; // the outline of everything made of water
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** colours that shade the drawn things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['wWater', '#a5f3ee', '#3cc6d2', '#1a93b4'],
        ['wMud', '#e9d3a4', '#b9a274', '#8a7650'],
        ['wDeep', '#6fdce0', '#2ba9c0', '#1b7f9f'],
        ['wLake', '#8fe6ea', '#4cc3d3', '#2ba0bd'],
        ['wCoral', '#ffa389', '#f0705a', '#c8463a'],
        ['wGold', '#ffe9a0', '#f2b83a', '#b97a14'],
        ['wWall', '#fbf4e6', '#e4dccb', '#bfb6a4'],
        ['wOak', '#edcb97', '#dcb27a', '#c1935c'],
        ['wSilver', '#ffffff', '#c9dbe6', '#8fa9bb'],
        ['wGiraffe', '#ffe08a', '#f3bd4c', '#d89730'],
        ['wEarth', '#e9c48b', '#d3a463', '#b98648'],
        ['wLeather', '#b8743f', '#8d4f26', '#653313'],
        ['wLeaf', '#b9e07a', '#7fbf52', '#4f9440'],
        ['wGrey', '#ccd9e2', '#a9bccb', '#8398ab'],
      ] as const
    ).map(([id, a, b, c]) => (
      <linearGradient key={id} id={id} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset=".5" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
    <linearGradient id="wSkin" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#c9fbf4" />
      <stop offset=".45" stopColor="#7fe3e2" />
      <stop offset="1" stopColor="#3db9cb" />
    </linearGradient>
    <linearGradient id="wPearl" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f7fbfd" stopOpacity=".92" />
      <stop offset=".6" stopColor="#f1f8fb" stopOpacity=".7" />
      <stop offset="1" stopColor="#f1f8fb" stopOpacity="0" />
    </linearGradient>
  </defs>
);

/* ---- people: painted, with blank faces. Everything is in the picture's own pixels, read from the head crops ---- */
export type Mood = 'calm' | 'happy' | 'laugh' | 'shock' | 'worry' | 'cross' | 'sly' | 'sad' | 'proud';
type FaceAt = {e: [number, number, number][]; m: [number, number, number]; n: [number, number, number]; who: 'esha' | 'farmer' | 'mayor' | 'teacher'; tilt?: number; r?: number};
const FACES = {
  eshaform: {e: [[180, 136, 1], [223, 137, 0.82]], m: [203, 186, 30], n: [212, 160, 1], who: 'esha'},
  eshashow: {e: [[351, 150, 1], [404, 150, 1]], m: [377, 199, 34], n: [378, 174, 0.3], who: 'esha'},
  eshashock: {e: [[295, 130, 1], [337, 131, 0.82]], m: [317, 181, 28], n: [327, 154, 1], who: 'esha'},
  farmerme: {e: [[224, 182, 1], [273, 182, 1]], m: [248, 247, 30], n: [249, 209, 0.3], who: 'farmer'},
  farmerclap: {e: [[190, 121, 0.82], [234, 120, 1]], m: [205, 181, 28], n: [201, 146, -1], who: 'farmer'},
  farmerask: {e: [[361, 131, 1], [409, 125, 1]], m: [398, 187, 30], n: [388, 154, 0.3], who: 'farmer', tilt: -7},
  mayorme: {e: [[196, 132, 1], [249, 132, 1]], m: [222, 183, 32], n: [223, 157, 0.3], who: 'mayor'},
  mayorbuild: {e: [[283, 142, 0.82], [327, 144, 1]], m: [303, 190, 28], n: [292, 167, -1], who: 'mayor'},
  mayorargue: {e: [[283, 131, 1], [325, 131, 0.82]], m: [307, 183, 28], n: [316, 156, 1], who: 'mayor'},
  teacherhand: {e: [[277, 205, 1], [336, 205, 1]], m: [306, 272, 24], n: [307, 227, 0.3], who: 'teacher'},
  teachershoes: {e: [[297, 149, 1], [359, 149, 1]], m: [328, 212, 24], n: [328, 170, 0.3], who: 'teacher'},
  teacherglass: {e: [[322, 136, 0.9]], m: [322, 203, 20], n: [0, 0, 0], who: 'teacher'},
} satisfies Record<string, FaceAt>;
export type Who = keyof typeof FACES;
const HAIR = {esha: '#2b2522', farmer: '#2b2522', mayor: '#3a3230', teacher: '#5c564f'};

const FaceOf: React.FC<{t: number; id: Who; mood: Mood; lx: number; ly: number; say: number; shut: number}> = ({t, id, mood, lx, ly, say, shut}) => {
  const f: FaceAt = FACES[id],
    woman = f.who === 'esha' || f.who === 'mayor',
    old = f.who === 'teacher',
    big = mood === 'shock' ? 1.22 : 1,
    joy = mood === 'laugh' || mood === 'happy',
    cl1 = Math.max(shut, blink(t, id.length * 0.31 + f.m[0] * 0.01)),
    [mx, my, mw] = f.m,
    open = say > 0 ? say * (0.45 + 0.55 * Math.abs(Math.sin(t * 13))) : 0,
    lip = f.who === 'mayor' ? '#a8323f' : f.who === 'esha' ? '#b5414a' : '#8b3b2c';
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {f.e.map(([x, y, fx], i) => {
        const side = f.e.length === 1 ? -1 : i ? 1 : -1,
          rx = 11.5 * fx * big,
          ry = 13 * big,
          cid = `f${id}${i}`;
        const by = mood === 'shock' ? -33 : mood === 'cross' ? -21 : mood === 'worry' || mood === 'sad' ? -26 : -25,
          ba = (mood === 'cross' ? 17 : mood === 'worry' || mood === 'sad' ? -17 : mood === 'sly' ? (i ? -4 : 12) : -5) * side * -1;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${f.tilt || 0})`}>
            {cl1 > 0.85 || (joy && mood === 'laugh') ? (
              <path d={mood === 'laugh' || joy ? `M${-rx} 3Q0 -11 ${rx} 3` : `M${-rx} 0Q0 9 ${rx} 0`} stroke={INKY} strokeWidth={4.6} fill="none" />
            ) : (
              <>
                <clipPath id={cid}>
                  <ellipse rx={rx} ry={ry * (1 - cl1 * 0.9) * (mood === 'sly' || mood === 'proud' ? 0.72 : 1)} cy={mood === 'sly' || mood === 'proud' ? 3 : 0} />
                </clipPath>
                <g clipPath={`url(#${cid})`}>
                  <rect x={-20} y={-20} width={40} height={40} fill="#fffdf6" />
                  <circle cx={lx * rx * 0.42} cy={ly * 5 + 0.5} r={8.2 * (mood === 'shock' ? 0.72 : 1)} fill="#4a2a18" />
                  <circle cx={lx * rx * 0.42} cy={ly * 5 + 0.5} r={4.6 * (mood === 'shock' ? 0.72 : 1)} fill="#180d08" />
                  <circle cx={lx * rx * 0.42 + 2.8} cy={ly * 5 - 3} r={2.4} fill="#fff" />
                </g>
                <path d={`M${-rx - 1} ${mood === 'sly' || mood === 'proud' ? -3 : -3 + ry * cl1}Q0 ${mood === 'sly' || mood === 'proud' ? -9 : (-ry - 5) * (1 - cl1)} ${rx + 1} ${mood === 'sly' || mood === 'proud' ? -3 : -3 + ry * cl1}`} stroke={INKY} strokeWidth={woman ? 5 : 3.8} fill="none" />
                {woman && <path d={`M${side * (rx + 0.5)} -3l${side * 5.5} -5`} stroke={INKY} strokeWidth={3.4} />}
              </>
            )}
            {!old && <path d={`M${-rx - 1} ${by + 3}Q0 ${by - 6} ${rx + 2} ${by + 2}`} transform={`rotate(${ba} 0 ${by})`} stroke={HAIR[f.who]} strokeWidth={woman ? 4.6 : 6.6} fill="none" />}
            {joy && <ellipse cx={side * 6} cy={24} rx={11} ry={6} fill="#e8604c" opacity={0.28} />}
          </g>
        );
      })}
      {f.n[2] !== 0 && (
        <path d={Math.abs(f.n[2]) < 0.5 ? `M${f.n[0] - 7} ${f.n[1] + 4}Q${f.n[0]} ${f.n[1] + 10} ${f.n[0] + 7} ${f.n[1] + 4}` : `M${f.n[0] - f.n[2] * 1} ${f.n[1] - 13}Q${f.n[0] + f.n[2] * 12} ${f.n[1] + 4} ${f.n[0] - f.n[2] * 2} ${f.n[1] + 6}`} stroke="#8a4f2d" strokeWidth={3.4} fill="none" />
      )}
      <g transform={`translate(${mx} ${my}) rotate(${f.tilt || 0})`}>
        {open > 0.12 || mood === 'shock' || mood === 'laugh' ? (
          <g>
            <path
              d={
                mood === 'laugh' || (joy && open > 0)
                  ? `M${-mw * 0.5} -5Q0 0 ${mw * 0.5} -5Q${mw * 0.42} ${10 + open * 5} 0 ${11 + open * 5}Q${-mw * 0.42} ${10 + open * 5} ${-mw * 0.5} -5Z`
                  : `M${-mw * 0.34} 0Q${-mw * 0.34} ${-6 - open * 3} 0 ${-6 - open * 3}Q${mw * 0.34} ${-6 - open * 3} ${mw * 0.34} 0Q${mw * 0.34} ${6 + open * 7 + (mood === 'shock' ? 4 : 0)} 0 ${6 + open * 7 + (mood === 'shock' ? 4 : 0)}Q${-mw * 0.34} ${6 + open * 7} ${-mw * 0.34} 0Z`
              }
              fill="#6a1f26"
              stroke={INKY}
              strokeWidth={3}
            />
            {(mood === 'laugh' || joy) && <path d={`M${-mw * 0.4} -3Q0 1 ${mw * 0.4} -3L${mw * 0.34} 2Q0 5 ${-mw * 0.34} 2Z`} fill="#fff" />}
          </g>
        ) : (
          <path
            d={
              mood === 'worry' || mood === 'sad'
                ? `M${-mw * 0.42} 4Q0 -7 ${mw * 0.42} 4`
                : mood === 'cross'
                  ? `M${-mw * 0.4} 2Q0 -4 ${mw * 0.4} 2`
                  : mood === 'sly'
                    ? `M${-mw * 0.42} 1Q${mw * 0.1} 6 ${mw * 0.5} -5`
                    : `M${-mw * 0.5} -3Q0 ${joy || mood === 'proud' ? 11 : 6} ${mw * 0.5} -3`
            }
            stroke={lip}
            strokeWidth={4.4}
            fill="none"
          />
        )}
      </g>
    </g>
  );
};
/** x, y = between the feet; h = how tall Esha would stand on screen (everyone keeps the same scale). children are drawn in the picture's own pixels: things in a hand */
export const Actor: React.FC<{t: number; id: Who; x: number; y: number; h: number; mood?: Mood; lx?: number; ly?: number; say?: number; shut?: number; flip?: boolean; a?: number; sq?: number; o?: number; under?: any; children?: any}> = ({
  t, id, x, y, h, mood = 'calm', lx = 0, ly = 0, say = 0, shut = 0, flip, a = 0, sq = 0, o = 1, under, children,
}) => {
  if (o <= 0) return null;
  const W = 1 / sc(id, 1),
    H = hOf(id, W),
    k = h / 1185,
    br = 1 + sn(t, 3, id.length * 0.13) * 0.004;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.5)} ${k * br * (1 - sq)}) translate(${-W / 2} ${-H})`}>
      {under}
      <Pic id={id} x={0} y={0} w={W} />
      <FaceOf t={t} id={id} mood={mood} lx={flip ? -lx : lx} ly={ly} say={say} shut={shut} />
      {children}
    </g>
  );
};
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.2}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#4a3528" opacity={o} />;

/* ---- water ---- */
/** a smooth closed or open curve through points */
export const curve = (p: P[], shut = false) => {
  const n = p.length,
    g = (i: number) => (shut ? p[((i % n) + n) % n] : p[Math.min(n - 1, Math.max(0, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (shut ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return shut ? d + 'Z' : d;
};
/** a stream between two banks. banks = pairs of points facing each other, from the source on. w = how much of the bed is wet, p = how far it has come */
export const Banks: React.FC<{t: number; banks: [P, P][]; w?: number; p?: number; fill?: string; speed?: number; o?: number; line?: number}> = ({t, banks, w = 1, p = 1, fill = 'url(#wLake)', speed = 160, o = 1, line = 5}) => {
  if (p <= 0 || w <= 0) return null;
  const n = banks.length - 1,
    end = p * n,
    at = (u: number, side: number): P => {
      const i = Math.min(n - 1, Math.floor(u)),
        f = u - i,
        [a, b] = banks[i],
        [c, d] = banks[i + 1],
        l: P = [mix(a[0], c[0], f), mix(a[1], c[1], f)],
        r: P = [mix(b[0], d[0], f), mix(b[1], d[1], f)],
        q = 0.5 + side * 0.5 * w;
      return [mix(l[0], r[0], q), mix(l[1], r[1], q)];
    },
    m = Math.max(2, Math.ceil(end) + 1),
    us = [...Array(m)].map((_, i) => (i / (m - 1)) * end),
    L = us.map((u) => at(u, -1)),
    R = us.map((u) => at(u, 1)).reverse(),
    body = curve(L) + 'L' + curve(R).slice(1) + 'Z';
  return (
    <g opacity={o} strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d={body} fill={fill} stroke={DEEP} strokeWidth={line} />
      {[-0.62, -0.2, 0.25, 0.66].map((s, i) => (
        <path key={i} d={curve(us.map((u) => at(u, s)))} stroke="#fff" strokeWidth={line * (i % 2 ? 1.2 : 0.8)} strokeDasharray={`${30 + i * 14} ${110 + i * 40}`} strokeDashoffset={-t * speed - i * 60} opacity={0.75} />
      ))}
    </g>
  );
};
/** the same thing along a middle line: [x, y, half width] */
export const Stream: React.FC<{t: number; pts: [number, number, number][]; p?: number; w?: number; fill?: string; speed?: number; line?: number; o?: number}> = ({t, pts, p, w = 1, ...rest}) => {
  const b: [P, P][] = pts.map(([x, y, h], i) => {
    const a = pts[Math.max(0, i - 1)],
      c = pts[Math.min(pts.length - 1, i + 1)],
      l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1,
      nx = -(c[1] - a[1]) / l,
      ny = (c[0] - a[0]) / l;
    return [
      [x - nx * h, y - ny * h],
      [x + nx * h, y + ny * h],
    ];
  });
  return <Banks t={t} banks={b} p={p} w={w} {...rest} />;
};
export const Ripples: React.FC<{t: number; x: number; y: number; w: number; n?: number; o?: number}> = ({t, x, y, w, n = 3, o = 0.8}) => (
  <g fill="none" stroke="#fff" strokeWidth={4}>
    {[...Array(n)].map((_, i) => {
      const q = (t * 0.5 + i / n) % 1;
      return <ellipse key={i} cx={x} cy={y} rx={w * (0.3 + q * 0.9)} ry={w * (0.3 + q * 0.9) * 0.2} opacity={o * (1 - q)} />;
    })}
  </g>
);
export const Splash: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; r?: number; c?: string; seed?: number}> = ({t, a, x, y, n = 16, v = 420, r = 12, c = '#7fe3e8', seed = 0}) => {
  const d = t - a;
  if (d < 0 || d > 1.1) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = -Math.PI * (0.12 + 0.76 * rnd(i + seed)),
          s = v * (0.5 + 0.6 * rnd(i * 3 + seed)),
          X = x + Math.cos(g) * s * d,
          Y = y + Math.sin(g) * s * d * 1.2 + 900 * d * d;
        return <circle key={i} cx={X} cy={Y} r={r * (0.5 + rnd(i * 5 + seed)) * (1 - d / 1.2)} fill={c} stroke={DEEP} strokeWidth={2.4} />;
      })}
    </g>
  );
};
/** bright rain: white and pale blue on a pearl sky, never a storm */
export const Pearl: React.FC<{o: number; h?: number}> = ({o, h = 760}) => <rect x={-300} y={-200} width={2520} height={h + 200} fill="url(#wPearl)" opacity={o} />;
export const Shower: React.FC<{t: number; o?: number; n?: number; sky?: number; y1?: number}> = ({t, o = 1, n = 70, sky = 520, y1 = 1080}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      {sky > 0 && <rect x={-200} y={-200} width={2320} height={sky + 200} fill="url(#wPearl)" />}
      <g stroke="#6fb9d6" strokeWidth={4} strokeLinecap="round" opacity={0.75}>
        {[...Array(n)].map((_, i) => {
          const y = (rnd(i * 3) * (y1 + 60) + t * (850 + 450 * rnd(i))) % (y1 + 60);
          return <path key={i} d={`M${rnd(i * 7) * 1990 - 20} ${y - 40}l-7 30`} />;
        })}
      </g>
      <Rain t={t * 0.9 + 3} n={60} o={0.7} y1={y1} />
    </g>
  );
/** the sheet of water that carries us from one shot to the next: it covers the screen at moment `a` */
export const Wash: React.FC<{t: number; a: number; c?: string}> = ({t, a, c = 'url(#wWater)'}) => {
  const q = (t - a) / 0.3;
  if (q < -1 || q > 1) return null;
  const e = (d: number) => {
    const x = mix(-500, 2500, d);
    return `${[...Array(13)].map((_, i) => `L${x + Math.sin(i * 1.25 + t * 9) * 52 + (i % 2) * 34} ${-60 + i * 100}`).join('')}`;
  };
  const front = q < 0 ? q + 1 : 1,
    tail = q > 0 ? q : 0;
  const f = e(front * 0.86 + 0.02),
    b = [...Array(13)].map((_, i) => `L${mix(-500, 2500, tail * 0.98) + Math.sin(i * 1.1 + t * 8) * 50 - 160} ${1140 - i * 100}`).join('');
  return (
    <g strokeLinejoin="round">
      <path d={'M-700 -60' + f + b + 'Z'} fill={c} stroke="#fff" strokeWidth={34} />
      <path d={'M-700 -60' + f + b + 'Z'} fill={c} stroke={DEEP} strokeWidth={7} />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${mix(-900, 1700, (front + tail) / 2) + rnd(i) * 500} ${80 + i * 115}q90 -26 180 0t180 0`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.6} />
      ))}
    </g>
  );
};

/* ---- the river, Rumjhum: a lady made of water. x, y = where she rises out of the wet; s = 1 is about 430 px tall ---- */
export type RMood = 'calm' | 'smile' | 'laugh' | 'shock' | 'tired' | 'sorry' | 'sly' | 'cross';
export const River: React.FC<{
  t: number; x: number; y: number; s?: number; mood?: RMood; lx?: number; ly?: number; flip?: boolean; fat?: number; mud?: boolean; lh?: P; rh?: P; a?: number; up?: number; base?: boolean; o?: number; children?: any;
}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, ly = 0, flip, fat = 1, mud, lh = [-128, -120], rh = [128, -120], a = 0, up = 1, base = true, o = 1, children}) => {
  if (up <= 0 || o <= 0) return null;
  const w = sn(t, 2.6) * 7,
    w2 = sn(t, 2.1, 0.3) * 6,
    body = mud ? 'url(#wMud)' : 'url(#wWater)',
    line = mud ? '#5f4c2c' : DEEP,
    skin = mud ? '#ead9b0' : 'url(#wSkin)',
    shut = mood === 'laugh' ? 1 : blink(t, 0.7),
    lid = mood === 'tired' || mood === 'sorry' ? 0.45 : mood === 'sly' ? 0.36 : 0;
  const arm = (d: number, [hx, hy]: P) => {
    const sx = d * 58 * fat,
      ex = (sx + hx) / 2 + d * 26,
      ey = (-205 + hy) / 2 + 26;
    return (
      <g key={d} strokeLinecap="round" fill="none">
        <path d={`M${sx} -205Q${ex} ${ey} ${hx} ${hy}`} stroke={line} strokeWidth={37} />
        <path d={`M${sx} -205Q${ex} ${ey} ${hx} ${hy}`} stroke={mud ? '#cdb686' : '#6bdadd'} strokeWidth={27} />
        <path d={`M${sx} -210Q${ex} ${ey - 7} ${hx} ${hy - 6}`} stroke="#fff" strokeWidth={5} opacity={0.6} strokeDasharray="26 40" strokeDashoffset={-t * 40} />
        <g transform={`translate(${hx} ${hy}) rotate(${(Math.atan2(hy - ey, hx - ex) * 180) / Math.PI})`}>
          <path d="M-6 -17Q16 -24 32 -17Q41 -13 32 -8Q44 -7 41 1Q38 7 30 5Q36 13 26 16Q8 21 -6 16Z" fill={skin} stroke={line} strokeWidth={4.6} strokeLinejoin="round" />
        </g>
      </g>
    );
  };
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`scale(${mix(0.6, 1, cl(up))} ${up})`}>
        {/* the hair is a wave that is always about to break */}
        <path
          d={`M-60 -330C-92 -424 6 -470 66 -436C118 -408 118 -350 150 -318C178 -290 214 -300 ${226 + w} ${-326 + w2}C${236 + w} -270 196 -226 150 -232C104 -238 92 -196 104 -150C70 -160 34 -200 30 -250Z`}
          fill={body} stroke={line} strokeWidth={6}
        />
        <path d={`M-40 -374C-10 -430 64 -424 88 -372C104 -334 122 -300 160 -286M52 -330C70 -290 84 -262 122 -254`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.7} strokeDasharray="70 26" strokeDashoffset={-t * 60} />
        {[[214, -322, 17], [192, -306, 14], [228, -344, 12], [150, -238, 13], [104, -160, 14], [118, -182, 11]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx + w * (i < 3 ? 1 : 0.4)} cy={cy + w2 * (i < 3 ? 1 : 0.4)} r={r + sn(t, 1.7, i * 0.2) * 1.6} fill="#fff" stroke={line} strokeWidth={3.4} />
        ))}
        {/* body */}
        <g transform={`scale(${fat} 1)`}>
          <path d={`M-18 -262C-62 -250 -82 -226 -74 -180C-66 -132 -${70 + w} -70 -150 4L150 4C${84 + w} -60 66 -130 74 -180C82 -226 62 -250 18 -262Z`} fill={body} stroke={line} strokeWidth={6} />
          {[-34, 2, 36].map((q, i) => (
            <path key={q} d={`M${q * 0.9} -214C${q * 1.1 + w} -150 ${q * 1.2 - w} -80 ${q * 2.2} -8`} stroke="#fff" strokeWidth={i === 1 ? 6 : 8} fill="none" opacity={0.62} strokeDasharray={`${40 + i * 12} 46`} strokeDashoffset={-t * 90 - i * 30} />
          ))}
          <path d="M-60 -226Q0 -188 60 -226" stroke="#fff" strokeWidth={9} fill="none" opacity={0.85} strokeDasharray="3 15" />
        </g>
        <path d="M-17 -276V-248Q0 -238 17 -248V-276Z" fill={skin} stroke={line} strokeWidth={5} />
        {/* face */}
        <path d="M-66 -338C-70 -398 -34 -416 2 -414C46 -412 68 -384 66 -336C64 -290 36 -262 0 -262C-36 -262 -62 -290 -66 -338Z" fill={skin} stroke={line} strokeWidth={6} />
        <path d={`M-68 -340C-66 -398 -26 -424 22 -414C58 -406 72 -372 68 -340C56 -372 34 -386 6 -386C-10 -372 -44 -372 -68 -340Z`} fill={body} stroke={line} strokeWidth={5} />
        <path d="M-44 -378Q-12 -406 30 -398" stroke="#fff" strokeWidth={6} fill="none" opacity={0.75} />
        {[-1, 1].map((d) => {
          const ex = d * 27 + lx * 5,
            e = mood === 'shock' ? 1.25 : 1;
          return (
            <g key={d} transform={`translate(${ex} ${-330 + ly * 3})`}>
              {shut > 0.8 ? (
                <path d={mood === 'laugh' ? 'M-13 4Q0 -13 13 4' : 'M-13 0Q0 10 13 0'} stroke="#0b3d52" strokeWidth={5.5} fill="none" />
              ) : (
                <>
                  <ellipse rx={13 * e} ry={16 * e * (1 - shut * 0.8)} fill="#fff" stroke="#0b3d52" strokeWidth={2.4} />
                  <circle cx={lx * 4.5} cy={ly * 5 + lid * 5} r={mood === 'shock' ? 7 : 9.4} fill="#0b3d52" />
                  <circle cx={lx * 4.5 + 3.4} cy={ly * 5 - 4 + lid * 5} r={3.2} fill="#fff" />
                  {lid > 0 && <path d={`M-16 -19H16V${-16 + 32 * lid}Q0 ${-8 + 32 * lid} -16 ${-16 + 32 * lid}Z`} fill={mud ? '#ead9b0' : '#93e9e6'} />}
                  <path d={`M${-14 * e} ${-5 + lid * 13}Q0 ${(-22 * e) * (1 - lid) + lid * 2} ${14 * e} ${-5 + lid * 13}M${d * 14 * e} ${-6 + lid * 13}l${d * 8} -6`} stroke="#0b3d52" strokeWidth={5} fill="none" />
                </>
              )}
              <path d="M-12 -27Q0 -34 12 -28" transform={`rotate(${(mood === 'sorry' || mood === 'tired' ? 16 : mood === 'cross' ? -18 : mood === 'sly' ? (d > 0 ? -10 : 4) : -3) * d} 0 -28) translate(0 ${mood === 'shock' ? -8 : 0})`} stroke="#17687f" strokeWidth={5.5} fill="none" />
              <ellipse cx={d * 12} cy={25} rx={11} ry={6} fill="#ff8fa3" opacity={0.5} />
            </g>
          );
        })}
        <g transform={`translate(${lx * 7} ${ly * 3})`} stroke="#0b3d52" fill="none">
          {mood === 'shock' ? (
            <ellipse cy={-289} rx={7} ry={9} fill="#0b5066" strokeWidth={4} />
          ) : mood === 'laugh' ? (
            <path d="M-20 -300Q0 -294 20 -300Q16 -276 0 -276Q-16 -276 -20 -300Z" fill="#0b5066" strokeWidth={4.4} />
          ) : (
            <path d={mood === 'sorry' || mood === 'tired' || mood === 'cross' ? 'M-13 -287Q0 -297 13 -287' : mood === 'smile' ? 'M-19 -298Q0 -277 19 -298' : mood === 'sly' ? 'M-13 -291Q6 -284 19 -299' : 'M-13 -294Q0 -284 13 -294'} strokeWidth={5} />
          )}
        </g>
        {/* the ear bells she is named after */}
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 66} -312) rotate(${sn(t, 1.4, d * 0.2) * 9})`} stroke="#7a4d08" strokeWidth={3}>
            <circle r={6} fill="url(#wGold)" />
            <path d="M-13 26Q-13 7 0 7Q13 7 13 26Z" fill="url(#wGold)" />
            {[-9, 0, 9].map((q) => (
              <circle key={q} cx={q} cy={29} r={3.6} fill="#fff3c4" strokeWidth={2} />
            ))}
          </g>
        ))}
        {arm(-1, lh)}
        {arm(1, rh)}
        {children}
      </g>
      {base && (
        <g>
          <ellipse cx={0} cy={2} rx={178 * fat} ry={25} fill={body} stroke={line} strokeWidth={5} />
          {[...Array(9)].map((_, i) => (
            <circle key={i} cx={(-136 + i * 34) * fat} cy={-1 + (i % 2) * 7 + sn(t, 1.5, i * 0.21) * 3} r={15 + (i % 3) * 5} fill="#fff" stroke={line} strokeWidth={3.2} />
          ))}
          <ellipse cx={0} cy={11} rx={150 * fat} ry={13} fill={body} opacity={0.9} />
        </g>
      )}
    </g>
  );
};

/* ---- the crab, sent by the sea. y = where his feet stand ---- */
export type CMood = 'proper' | 'proud' | 'sad' | 'shock' | 'joy' | 'suspicious';
export const Crab: React.FC<{t: number; x: number; y: number; s?: number; mood?: CMood; lx?: number; ly?: number; clap?: number; walk?: number; lc?: P; rc?: P; lift?: number; o?: number; legs?: boolean; children?: any}> = ({
  t, x, y, s = 1, mood = 'proper', lx = 0, ly = 0, clap = 0, walk = 0, lc, rc, lift = 0, o = 1, legs = true, children,
}) => {
  if (s <= 0 || o <= 0) return null;
  const c = clap ? Math.abs(Math.sin(t * 17)) : 0,
    L: P = lc || (clap ? [mix(-96, -30, c), -212 - c * 8] : [-112, -112 + sn(t, 2.3) * 4]),
    R: P = rc || (clap ? [mix(96, 30, c), -212 - c * 8] : [112, -112 + sn(t, 2.3, 0.4) * 4]),
    st = 'url(#wCoral)',
    line = '#7a2019';
  const claw = (d: number, [cx, cy]: P) => (
    <g key={d}>
      <path d={`M${d * 58} -58Q${(d * 74 + cx) / 2 + d * 18} ${(cy - 40) / 2} ${cx} ${cy + 26}`} stroke={line} strokeWidth={21} fill="none" strokeLinecap="round" />
      <path d={`M${d * 58} -58Q${(d * 74 + cx) / 2 + d * 18} ${(cy - 40) / 2} ${cx} ${cy + 26}`} stroke="#f0705a" strokeWidth={13} fill="none" strokeLinecap="round" />
      <g transform={`translate(${cx} ${cy}) scale(${d} 1) rotate(${clap ? -26 : -8})`}>
        <path d="M-4 30C-34 22 -36 -14 -14 -36C-10 -18 -4 -10 6 -8C8 -22 14 -34 30 -38C44 -12 34 24 -4 30Z" fill={st} stroke={line} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-20 -8Q-18 8 -6 16" stroke="#ffd2c2" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {legs && <ellipse cy={3} rx={92} ry={11} fill="#4a3528" opacity={0.22} />}
      {legs &&
        [-1, 1].map((d) =>
          [0, 1, 2].map((i) => {
            const st0 = walk ? Math.sin(t * 13 * walk + i * 2.1 + d) : 0,
              fx = d * (54 + i * 25) + st0 * 9,
              fy = -Math.max(0, st0) * 15 - lift * 10;
            return (
              <g key={d + '' + i}>
                <path d={`M${d * (34 + i * 9)} -40Q${d * (68 + i * 22)} ${-62 + i * 10} ${fx} ${fy}`} stroke={line} strokeWidth={14} fill="none" strokeLinecap="round" />
                <path d={`M${d * (34 + i * 9)} -40Q${d * (68 + i * 22)} ${-62 + i * 10} ${fx} ${fy - 2}`} stroke="#ee7a63" strokeWidth={7} fill="none" strokeLinecap="round" />
              </g>
            );
          }),
        )}
      {[-1, 1].map((d) => {
        const e = mood === 'shock' ? 1.28 : 1;
        return (
          <g key={d}>
            <path d={`M${d * 24} -92Q${d * 30} -118 ${d * 27 + sn(t, 2.9, d) * 2} -140`} stroke={line} strokeWidth={14} fill="none" strokeLinecap="round" />
            <path d={`M${d * 24} -92Q${d * 30} -118 ${d * 27 + sn(t, 2.9, d) * 2} -140`} stroke="#f0705a" strokeWidth={7} fill="none" strokeLinecap="round" />
            <g transform={`translate(${d * 27 + sn(t, 2.9, d) * 2} -148)`}>
              <circle r={20 * e} fill="#fff" stroke={line} strokeWidth={4.6} />
              {blink(t, 0.2) > 0.7 || mood === 'joy' ? (
                <path d={mood === 'joy' ? 'M-12 5Q0 -12 12 5' : 'M-12 0Q0 8 12 0'} stroke={line} strokeWidth={5} fill="none" strokeLinecap="round" />
              ) : (
                <>
                  <circle cx={lx * 8} cy={ly * 8} r={9.5} fill="#33120e" />
                  <circle cx={lx * 8 + 3} cy={ly * 8 - 4} r={3} fill="#fff" />
                </>
              )}
              {(mood === 'sad' || mood === 'suspicious' || mood === 'proud') && (
                <path d={mood === 'sad' ? `M${-22 * e} ${d < 0 ? 0 : -12}A22 22 0 0 1 ${22 * e} ${d < 0 ? -12 : 0}Z` : `M-21 -6A21 21 0 0 1 21 -6Z`} fill="#f0705a" stroke={line} strokeWidth={4} />
              )}
            </g>
          </g>
        );
      })}
      <path d="M-86 -62C-84 -106 -42 -116 0 -116C42 -116 84 -106 86 -62C84 -28 44 -14 0 -14C-44 -14 -84 -28 -86 -62Z" fill={st} stroke={line} strokeWidth={6} />
      <path d="M-62 -82Q-44 -102 -10 -104" stroke="#ffd9cc" strokeWidth={8} fill="none" strokeLinecap="round" />
      {[[-52, -46], [54, -50], [44, -84]].map(([a, b], i) => (
        <circle key={i} cx={a} cy={b} r={6} fill="#d6503f" />
      ))}
      <path
        d={mood === 'sad' ? 'M-18 -56Q0 -70 18 -56' : mood === 'shock' ? 'M-9 -60a9 10 0 1 0 18 0a9 10 0 1 0 -18 0' : mood === 'joy' || mood === 'proud' ? 'M-26 -70Q0 -40 26 -70' : 'M-16 -60Q0 -52 16 -60'}
        stroke={line} strokeWidth={5.4} fill={mood === 'shock' || mood === 'joy' ? '#7a2019' : 'none'} strokeLinecap="round"
      />
      <g transform="translate(0 -22)" stroke="#123047" strokeWidth={4}>
        <path d="M0 0L-30 -15V15ZM0 0L30 -15V15Z" fill="#2c6f9c" />
        <circle r={7} fill="#2c6f9c" />
      </g>
      {claw(-1, L)}
      {claw(1, R)}
      {children}
    </g>
  );
};

/* ---- the fish, on her way up the river. She faces left ---- */
export const Fish: React.FC<{t: number; x: number; y: number; s?: number; mood?: 'calm' | 'happy' | 'puzzled' | 'sad'; lx?: number; ly?: number; swim?: number; a?: number; fin?: P; flip?: boolean; bag?: boolean}> = ({
  t, x, y, s = 1, mood = 'calm', lx = -0.6, ly = 0, swim = 1, a = 0, fin, flip, bag = true,
}) => {
  const k = Math.sin(t * 9 * (0.4 + swim * 0.6)) * (4 + swim * 14),
    line = '#3d5a70',
    f: P = fin || [-52, 34 + Math.sin(t * 7) * 6];
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.2) * 6 * s}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`translate(108 0) rotate(${k})`}>
        <path d="M-14 0C20 -16 40 -58 78 -66C66 -32 66 -14 58 0C66 14 66 34 78 66C40 58 20 18 -14 0Z" fill="#ffc7a1" stroke={line} strokeWidth={5} />
        <path d="M10 -8L56 -44M12 0H48M10 8L56 44" stroke="#e79a70" strokeWidth={4} />
      </g>
      <path d="M-20 -70C10 -122 62 -110 78 -96C66 -78 60 -62 56 -46Z" fill="#ffc7a1" stroke={line} strokeWidth={5} />
      <path d="M-128 4C-104 -62 -34 -82 24 -74C78 -66 110 -28 118 0C110 30 74 66 22 74C-38 82 -106 58 -128 4Z" fill="url(#wSilver)" stroke={line} strokeWidth={6} />
      <path d="M-110 26C-70 66 -10 74 40 66C84 58 108 24 116 2C96 28 40 46 -10 44C-50 42 -84 38 -110 26Z" fill="#fff" opacity={0.7} />
      {[[-6, -34], [26, -38], [58, -30], [8, -10], [42, -12], [74, -8], [-4, 16], [28, 14], [60, 14]].map(([q, r], i) => (
        <path key={i} d={`M${q} ${r}q12 10 0 20`} stroke="#8fb0c4" strokeWidth={4} fill="none" />
      ))}
      <path d="M-46 -52Q-26 -4 -46 46" stroke="#8fb0c4" strokeWidth={5} fill="none" />
      <g transform="translate(-78 -18)">
        <circle r={21} fill="#fff" stroke={line} strokeWidth={4} />
        {blink(t, 1.9) > 0.7 || mood === 'happy' ? (
          <path d={mood === 'happy' ? 'M-13 5Q0 -13 13 5' : 'M-13 0Q0 8 13 0'} stroke={line} strokeWidth={5.4} fill="none" />
        ) : (
          <>
            <circle cx={lx * 8} cy={ly * 8} r={11} fill="#20313f" />
            <circle cx={lx * 8 + 4} cy={ly * 8 - 4} r={3.6} fill="#fff" />
          </>
        )}
        {(mood === 'puzzled' || mood === 'sad') && <path d={mood === 'sad' ? 'M-18 -22L10 -34' : 'M-16 -32Q0 -40 14 -30'} stroke={line} strokeWidth={5.6} />}
        <path d="M-22 -10l-9 -6M-20 -16l-7 -9" stroke={line} strokeWidth={4} />
      </g>
      <ellipse cx={-70} cy={22} rx={14} ry={8} fill="#ff9d8a" opacity={0.55} />
      <path d={mood === 'sad' ? 'M-118 26Q-106 14 -92 24' : mood === 'happy' ? 'M-120 16Q-104 38 -88 22' : 'M-119 20Q-106 28 -94 22'} stroke={line} strokeWidth={5} fill="none" />
      {bag && (
        <g transform={`translate(-2 62) rotate(${sn(t, 1.3) * 6})`} stroke="#6a2b1c" strokeWidth={4.6}>
          <path d="M-14 -6Q-14 -26 4 -26Q22 -26 22 -6" fill="none" />
          <rect x={-32} y={-6} width={72} height={48} rx={9} fill="#e8604c" />
          <path d="M-32 12H40" />
          <rect x={-3} y={6} width={14} height={13} rx={3} fill="url(#wGold)" />
        </g>
      )}
      <path d={`M-18 26Q${(f[0] - 18) / 2 - 6} ${(f[1] + 26) / 2 + 14} ${f[0]} ${f[1]}Q${f[0] + 16} ${f[1] + 24} -4 48Z`} fill="#ffd6b8" stroke={line} strokeWidth={5} />
    </g>
  );
};

/* ---- a grain of silt, asleep on the way ---- */
export const Grain: React.FC<{t: number; x: number; y: number; r: number; seed: number; awake?: boolean}> = ({t, x, y, r, seed, awake}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 3, rnd(seed)) * 10}) scale(${r / 20})`}>
    <path d="M-19 4C-21 -12 -8 -20 5 -18C18 -16 22 -4 18 8C14 19 -14 20 -19 4Z" fill={['#e3a94c', '#d8953c', '#efc06a'][Math.floor(rnd(seed * 3) * 3)]} stroke="#7a4d18" strokeWidth={3} />
    {[-6, 7].map((q) =>
      awake ? <circle key={q} cx={q} cy={-2} r={3} fill="#4b2c0c" /> : <path key={q} d={`M${q - 4} -2q4 4 8 0`} stroke="#4b2c0c" strokeWidth={2.6} fill="none" strokeLinecap="round" />,
    )}
    <path d="M-3 7Q0 9 4 7" stroke="#4b2c0c" strokeWidth={2.4} fill="none" strokeLinecap="round" />
  </g>
);

/* ---- small props ---- */
export const Glass: React.FC<{t: number; x: number; y: number; s?: number; level?: number; a?: number}> = ({t, x, y, s = 1, level = 0, a = 0}) => {
  const id = `gl${Math.round(x)}${Math.round(y)}`,
    h = 84 * cl(level);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <clipPath id={id}>
        <path d="M-33 -96L-25 -4Q0 3 25 -4L33 -96Z" />
      </clipPath>
      <path d="M-36 -100L-27 0Q0 8 27 0L36 -100Z" fill="#fff" opacity={0.55} />
      {level > 0 && (
        <g clipPath={`url(#${id})`}>
          <rect x={-40} y={-4 - h} width={80} height={h + 12} fill="url(#wWater)" />
          <path d={`M-40 ${-4 - h}q10 ${sn(t, 1) * 5} 20 0t20 0t20 0t20 0`} stroke="#fff" strokeWidth={5} fill="none" />
        </g>
      )}
      <path d="M-36 -100L-27 0Q0 8 27 0L36 -100" fill="none" stroke="#41606f" strokeWidth={5} strokeLinejoin="round" />
      <ellipse cy={-100} rx={36} ry={7} fill="none" stroke="#41606f" strokeWidth={4} />
      <path d="M-22 -84L-17 -24" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.9} />
    </g>
  );
};
export const Bucket: React.FC<{x: number; y: number; s?: number; full?: number; a?: number; face?: boolean}> = ({x, y, s = 1, full = 0, a = 0, face}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-36 -62Q0 -112 36 -62" fill="none" strokeWidth={4} />
    <path d="M-40 -62L-28 0Q0 8 28 0L40 -62Z" fill="url(#wSilver)" />
    <ellipse cy={-62} rx={40} ry={9} fill={full ? '#45c5d4' : '#7f98a8'} />
    <path d="M-34 -36Q0 -28 34 -36" fill="none" strokeWidth={3.4} opacity={0.5} />
    {face && (
      <g fill="none" strokeWidth={4} strokeLinecap="round">
        <path d="M-19 -24h12M7 -24h12M-7 -12Q0 -7 7 -12" />
      </g>
    )}
  </g>
);
export const Shoe: React.FC<{x: number; y: number; s?: number; a?: number; flip?: boolean}> = ({x, y, s = 1, a = 0, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round">
    <path d="M-52 -46Q-34 -54 -12 -48Q0 -30 26 -24Q58 -18 60 0L58 8H-52Q-58 -20 -52 -46Z" fill="url(#wLeather)" />
    <path d="M-56 8H60V17H-20V22H-56Z" fill="#4c2a15" />
    <path d="M-6 -38l16 -8M4 -30l15 -9M-44 -42Q-30 -38 -18 -42" fill="none" stroke="#f1d9b4" strokeWidth={3.6} strokeLinecap="round" />
  </g>
);
export const Chair: React.FC<{x: number; y: number; s?: number; card?: any}> = ({x, y, s = 1, card}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-66 -140L-82 0M66 -140L82 0M-44 -140L-50 -14M44 -140L50 -14" stroke="#b98a5a" strokeWidth={13} />
    <path d="M-66 -140L-82 0M66 -140L82 0" stroke={INKY} strokeWidth={3} opacity={0.5} />
    <path d="M-76 -300Q-74 -326 0 -326Q74 -326 76 -300L68 -170H-68Z" fill="#d9ccb9" />
    <path d="M-88 -166Q0 -190 88 -166L82 -132Q0 -116 -82 -132Z" fill="#efe5d5" />
    {card}
  </g>
);
export const Clock: React.FC<{x: number; y: number; r?: number; m: number; s?: number}> = ({x, y, r = 62, m}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
    <circle r={106} fill="#3f5563" />
    <circle r={92} fill="#fffaf0" />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={i % 3 ? -3 : -5} y={-84} width={i % 3 ? 6 : 10} height={i % 3 ? 13 : 21} rx={3} fill="#3f5563" transform={`rotate(${i * 30})`} />
    ))}
    {/* one o'clock is where lunch lives */}
    <circle cx={Math.sin(Math.PI / 6) * 56} cy={-Math.cos(Math.PI / 6) * 56} r={11} fill="#f0705a" />
    <rect x={-7} y={-52} width={14} height={60} rx={7} fill="#3f5563" transform={`rotate(${m / 2})`} />
    <rect x={-4.5} y={-80} width={9} height={90} rx={4.5} fill="#e0562f" transform={`rotate(${m * 6})`} />
    <circle r={9} fill="#3f5563" />
  </g>
);
export const FileBox: React.FC<{x: number; y: number; w: number; h: number; n: number; a?: number; face?: boolean}> = ({x, y, w, h, n, a = 0, face}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INKY} strokeWidth={4.5} strokeLinejoin="round">
    <path d={`M${-w / 2} ${-h}L${-w / 2 + 16} ${-h - 14}H${w / 2 + 16}L${w / 2} ${-h}Z`} fill="#fbf3e2" />
    <path d={`M${w / 2} ${-h}L${w / 2 + 16} ${-h - 14}V${-14}L${w / 2} 0Z`} fill="#c9b99b" />
    <rect x={-w / 2} y={-h} width={w} height={h} fill={['#e9dcc3', '#d7e2e6', '#f0cdb9', '#dcd3ea'][n % 4]} />
    <rect x={-w * 0.36} y={-h * 0.78} width={w * 0.42} height={h * 0.56} rx={3} fill="#fffdf6" strokeWidth={3} />
    <circle cx={w * 0.3} cy={-h / 2} r={h * 0.2} fill="#fff" strokeWidth={3.4} />
    {face ? (
      <g fill="none" strokeWidth={3.4} strokeLinecap="round">
        <path d={`M${-w * 0.27} ${-h * 0.55}h${w * 0.07}M${-w * 0.09} ${-h * 0.55}h${w * 0.07}M${-w * 0.18} ${-h * 0.36}q${w * 0.03} 4 ${w * 0.06} 0`} />
      </g>
    ) : (
      <path d={`M${-w * 0.3} ${-h * 0.6}H${-w * 0.02}M${-w * 0.3} ${-h * 0.42}H${-w * 0.1}`} fill="none" stroke="#a89a86" strokeWidth={3.4} strokeLinecap="round" />
    )}
  </g>
);
export const Leaf: React.FC<{x: number; y: number; r: number; a?: number; c?: string}> = ({x, y, r, a = 0, c = '#a8843c'}) => (
  <path transform={`translate(${x} ${y}) rotate(${a}) scale(${r})`} d="M-1 0Q0 -.8 1 0Q0 .8 -1 0ZM-1.4 0H.6" fill={c} stroke={INKY} strokeWidth={0.12} />
);
export const Wheat: React.FC<{t: number; x: number; y: number; h: number; seed?: number; c?: number}> = ({t, x, y, h, seed = 0, c = 1}) => {
  if (h <= 1) return null;
  const b = sn(t, 2.8, rnd(seed)) * h * 0.06,
    gold = c > 0.5;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round">
      <path d={`M0 0Q${b * 0.3} ${-h * 0.5} ${b} ${-h}`} stroke={gold ? '#c79332' : '#6fa545'} strokeWidth={h * 0.045 + 1.4} fill="none" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${b * (1 - i * 0.07)} ${-h * (1 - i * 0.075)})`} fill={gold ? '#f2c14e' : '#a5cf6a'} stroke={gold ? '#a6761e' : '#5a8c38'} strokeWidth={h * 0.014 + 0.4}>
          <ellipse cx={-h * 0.045} rx={h * 0.028} ry={h * 0.056} transform="rotate(-26)" />
          <ellipse cx={h * 0.045} rx={h * 0.028} ry={h * 0.056} transform="rotate(26)" />
        </g>
      ))}
    </g>
  );
};
export const House: React.FC<{x: number; y: number; s?: number; c?: string; lit?: number; bell?: boolean}> = ({x, y, s = 1, c = '#fdf8ee', lit = 0, bell}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={3.4} strokeLinejoin="round">
    {bell && (
      <g>
        <rect x={8} y={-92} width={24} height={44} fill="#fdf8ee" />
        <path d="M2 -92L20 -114L38 -92Z" fill="#d9683f" />
        <path d="M13 -66Q13 -82 20 -82Q27 -82 27 -66Z" fill="url(#wGold)" strokeWidth={2.6} />
      </g>
    )}
    <rect x={-36} y={-46} width={72} height={46} fill={c} />
    <path d="M-44 -44L-26 -72H26L44 -44Z" fill="#d9683f" />
    <rect x={-8} y={-26} width={16} height={26} fill="#a86b3c" />
    <rect x={-28} y={-34} width={13} height={14} fill={lit > 0.5 ? '#ffd76a' : '#9cc4d4'} strokeWidth={2.4} />
    <rect x={15} y={-34} width={13} height={14} fill={lit > 0.5 ? '#ffd76a' : '#9cc4d4'} strokeWidth={2.4} />
  </g>
);
export const Tree: React.FC<{x: number; y: number; s?: number; mango?: boolean}> = ({x, y, s = 1, mango}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={3.4} strokeLinejoin="round">
    <path d="M-5 0L-4 -28H4L5 0Z" fill="#8a5a38" />
    <path d="M-34 -34C-38 -52 -22 -72 0 -72C24 -72 38 -52 34 -34C24 -20 -24 -20 -34 -34Z" fill="url(#wLeaf)" />
    {mango && [[-16, -36], [6, -30], [18, -44], [-4, -52]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={4.6} ry={6} fill="#ffb52e" strokeWidth={2} />)}
  </g>
);
/** a paper sign on two posts, or held by nobody at all */
export const Note: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 34, c = '#fffaf0', fg = '#24404f', children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b, ei)),
    w = [...children].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.92 : /[iIl.,:!' ]/.test(ch) ? 0.34 : /[A-Z0-9]/.test(ch) ? 0.74 : 0.6), 0) * s + s * 1.5;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 3}) scale(${p})`}>
      <rect x={-w / 2} y={-s * 0.92} width={w} height={s * 1.84} rx={s * 0.42} fill={c} stroke={INKY} strokeWidth={4.5} />
      <Txt x={0} y={s * 0.35} s={s} c={fg}>
        {children}
      </Txt>
    </g>
  );
};
/** an angry scribble in a speech bubble: nobody is listening anyway */
export const Bubble: React.FC<{t: number; x: number; y: number; s: number; c: string; seed?: number; tail?: number}> = ({t, x, y, s, c, seed = 0, tail = 1}) => {
  if (s <= 0) return null;
  const j = Math.floor(t * 9);
  return (
    <g transform={`translate(${x} ${y}) rotate(${(rnd(j + seed) - 0.5) * 7}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-150 -84Q-150 -110 -120 -110H120Q150 -110 150 -84V40Q150 66 120 66H${tail * 60}L${tail * 86} 116L${tail * 14} 66H-120Q-150 66 -150 40Z`} fill="#fff" stroke={INKY} strokeWidth={7} />
      {[0, 1, 2].map((r) => (
        <path key={r} d={`M-110 ${-72 + r * 46}${[...Array(7)].map((_, i) => `l${15 + rnd(i + r * 7 + seed + j) * 9} ${(i % 2 ? 1 : -1) * (14 + rnd(i * 3 + r + seed) * 16)}`).join('')}`} stroke={c} strokeWidth={9} fill="none" />
      ))}
    </g>
  );
};

/* ---- the dam as a grown-up wall with a face. x0..x1 = from bank to bank, top = the crest ---- */
export const Wall: React.FC<{t: number; x0?: number; x1?: number; top: number; bottom?: number; face?: 'calm' | 'proud' | 'shut' | null; tie?: boolean; out?: number; fx?: number; fs?: number; lx?: number}> = ({
  t, x0 = -120, x1 = 2040, top, bottom = 1240, face = 'calm', tie, out = 1, fx, fs = 1, lx = 0,
}) => {
  const m = (x0 + x1) / 2,
    bow = 34,
    y = (x: number) => top + bow * (1 - ((x - m) / ((x1 - x0) / 2)) ** 2),
    n = 14,
    X = [...Array(n + 1)].map((_, i) => mix(x0, x1, i / n)),
    cx = fx ?? m,
    line = '#6d6353';
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${x0} ${top}Q${m} ${top + bow * 2} ${x1} ${top}V${bottom}H${x0}Z`} fill="url(#wWall)" stroke={line} strokeWidth={6} />
      {X.map((q, i) => (
        <path key={i} d={`M${q} ${y(q) + 44}L${m + (q - m) * 0.93} ${bottom}`} stroke="#a79c88" strokeWidth={4} opacity={0.55} />
      ))}
      {[0.35, 0.7].map((q) => (
        <path key={q} d={`M${x0} ${mix(top, bottom, q)}Q${m} ${mix(top, bottom, q) + bow * 1.6} ${x1} ${mix(top, bottom, q)}`} stroke="#a79c88" strokeWidth={3} fill="none" opacity={0.4} />
      ))}
      {/* a little water is always let out */}
      {out > 0 &&
        [-1, 1].map((d) => {
          const gx = cx + d * 330 * fs,
            gy = y(gx) + 66;
          return (
            <g key={d}>
              <path d={`M${gx - 34} ${gy - 12}h68v26h-68Z`} fill="#6d6353" stroke={line} strokeWidth={4} />
              <path d={`M${gx - 28} ${gy + 8}C${gx - 30} ${gy + 70} ${gx - 38} ${gy + 120} ${gx - 46} ${bottom}H${gx + 46}C${gx + 38} ${gy + 120} ${gx + 30} ${gy + 70} ${gx + 28} ${gy + 8}Z`} fill="url(#wLake)" stroke={DEEP} strokeWidth={4} opacity={out} />
              {[-14, 6, 20].map((q, i) => (
                <path key={q} d={`M${gx + q} ${gy + 16}L${gx + q * 1.4} ${bottom}`} stroke="#fff" strokeWidth={6} strokeDasharray="34 44" strokeDashoffset={-t * 300 - i * 25} opacity={0.8 * out} />
              ))}
            </g>
          );
        })}
      <path d={`M${x0} ${top - 6}Q${m} ${top + bow * 2 - 6} ${x1} ${top - 6}V${top + 34}Q${m} ${top + bow * 2 + 34} ${x0} ${top + 34}Z`} fill="#fdf8ee" stroke={line} strokeWidth={6} />
      {[...Array(29)].map((_, i) => {
        const q = mix(x0, x1, (i + 0.5) / 29);
        return <path key={i} d={`M${q} ${y(q) - 6}v-26`} stroke="#8d97a0" strokeWidth={5} />;
      })}
      <path d={`M${x0} ${top - 32}Q${m} ${top + bow * 2 - 32} ${x1} ${top - 32}`} stroke="#8d97a0" strokeWidth={6} fill="none" />
      {face && (
        <g transform={`translate(${cx} ${y(cx) + 120 * fs}) scale(${fs})`}>
          {[-1, 1].map((d) => (
            <g key={d} transform={`translate(${d * 62} 0)`}>
              {face === 'shut' || blink(t, 2.6) > 0.7 ? (
                <path d="M-20 0Q0 12 20 0" stroke={INKY} strokeWidth={8} fill="none" />
              ) : (
                <>
                  <ellipse rx={21} ry={25} fill="#fff" stroke={INKY} strokeWidth={5} />
                  <circle cx={lx * 8} cy={2} r={12} fill={INKY} />
                  <circle cx={lx * 8 + 4} cy={-3} r={4} fill="#fff" />
                </>
              )}
              <path d="M-22 -40Q0 -52 22 -40" transform={`rotate(${face === 'proud' ? -d * 6 : d * 3} 0 -42)`} stroke={INKY} strokeWidth={9} fill="none" />
            </g>
          ))}
          <path d={face === 'proud' ? 'M-44 44Q0 84 44 44' : 'M-28 52Q0 64 28 52'} stroke={INKY} strokeWidth={8} fill="none" />
          {tie && (
            <g transform="translate(0 122)" stroke={INKY} strokeWidth={6}>
              <path d="M0 0L-62 -30V30ZM0 0L62 -30V30Z" fill="#33475a" />
              <circle r={13} fill="#33475a" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/* ---- the small valley on the table ---- */
export const TABLE = 'M151 684H1771L1960 884V966H-40V884Z';
/** the middle of the river on the table, from the hills to the sea */
export const tableY = (x: number) => 818 + Math.sin(x / 190) * 20;
export const MiniHills: React.FC<{p: number}> = ({p}) => (
  <g transform={`translate(150 790) scale(${p})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
    <path d="M-150 10C-110 -90 -80 -120 -40 -122C0 -120 24 -70 50 -20C62 0 80 8 90 10Z" fill="#8fb4c9" />
    <path d="M-60 -106C-46 -124 -30 -124 -18 -104C-28 -98 -34 -110 -42 -100C-48 -94 -54 -104 -60 -106Z" fill="#fff" strokeWidth={3} />
    <path d="M-140 14C-120 -50 -90 -64 -60 -58C-26 -50 -10 -10 10 14Z" fill="url(#wLeaf)" />
    <path d="M-10 14C10 -40 40 -50 64 -36C90 -20 100 4 112 14Z" fill="url(#wLeaf)" />
  </g>
);
export const MiniSea: React.FC<{t: number; p: number}> = ({t, p}) =>
  p <= 0 ? null : (
    <g transform={`translate(1790 815) scale(${p}) translate(-1790 -815)`}>
      <path d="M1655 700Q1622 760 1650 826Q1640 890 1690 955H1980V880L1786 700Z" fill="#f3dfb0" stroke={INKY} strokeWidth={4} />
      <path d={`M1716 700Q${1690 + sn(t, 3) * 7} 760 ${1716 + sn(t, 3, 0.2) * 7} 826Q${1704 + sn(t, 3, 0.4) * 7} 890 1756 955H1980V880L1786 700Z`} fill="url(#wDeep)" stroke="#fff" strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${1758 + i * 24 + sn(t, 4, i * 0.3) * 8} ${744 + i * 46}q14 -9 28 0t28 0`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      ))}
    </g>
  );
export const MiniVillage: React.FC<{p: number; wet?: number}> = ({p, wet = 0}) =>
  p <= 0 ? null : (
    <g transform={`translate(400 780) scale(${p})`}>
      <Tree x={-92} y={0} s={0.95} mango />
      <House x={-34} y={-22} s={0.72} />
      <House x={46} y={-12} s={1} bell />
      <House x={-16} y={14} s={0.86} />
      <Tree x={104} y={8} s={0.86} mango />
      {wet > 0 && <path d={`M-140 ${30 - wet * 50}Q0 ${16 - wet * 50} 150 ${30 - wet * 50}V40H-140Z`} fill="url(#wLake)" opacity={0.9} stroke="#fff" strokeWidth={4} />}
    </g>
  );
export const MiniFields: React.FC<{t: number; p: number; gold?: number}> = ({t, p, gold = 1}) =>
  p <= 0 ? null : (
    <g transform={`translate(1010 772) scale(${p})`} strokeLinejoin="round">
      <path d="M-128 14L-104 -50H112L140 14Z" fill="#e6c98f" stroke={INKY} strokeWidth={4} />
      <path d="M-46 14L-34 -50M50 14L44 -50" stroke={INKY} strokeWidth={3} opacity={0.5} />
      {[0, 1, 2].map((r) => [...Array(9)].map((_, i) => <path key={r + '_' + i} transform={`translate(${-102 + i * 26 + r * 2} ${-30 + r * 20}) scale(${0.85 + r * 0.12} ${(0.85 + r * 0.12) * mix(0.55, 1, gold)}) rotate(${sn(t, 2.8, i * 0.1 + r * 0.2) * 5})`} d="M-3 0C-9 -10 -13 -16 -12 -27C-7 -24 -5 -19 -3 -14C-4 -24 -3 -31 1 -37C5 -30 5 -24 3 -14C6 -20 9 -24 13 -26C13 -15 8 -9 3 0Z" fill={gold > 0.5 ? '#f5bd3f' : '#9ccc5f'} stroke={gold > 0.5 ? '#8f5f12' : '#4d7d30'} strokeWidth={2.4} />))}
    </g>
  );
/** the city fills up like a bath: fill 0..1 */
export const MiniCity: React.FC<{t: number; p: number; fill?: number; lit?: number}> = ({t, p, fill = 0, lit = 0}) => {
  if (p <= 0) return null;
  const B: [number, number, number, string][] = [
    [-112, 48, 96, '#f6c7bd'],
    [-62, 44, 150, '#fdf3df'],
    [-14, 50, 112, '#c9e1ea'],
    [40, 42, 172, '#fbe1a7'],
    [86, 48, 124, '#e2d2ee'],
  ];
  return (
    <g transform={`translate(1385 786) scale(${p})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round">
      <clipPath id="mCity">
        {B.map(([x, w, h], i) => (
          <rect key={i} x={x} y={-h} width={w} height={h} />
        ))}
      </clipPath>
      {B.map(([x, w, h, c], i) => (
        <g key={i}>
          <rect x={x} y={-h} width={w} height={h} fill={c} />
          <path d={`M${x - 5} ${-h}h${w + 10}`} strokeWidth={8} />
        </g>
      ))}
      {fill > 0 && (
        <g clipPath="url(#mCity)" stroke="none">
          <path d={`M-130 ${-176 * fill}q16 ${8 * sn(t, 1.1)} 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0V4H-130Z`} fill="url(#wWater)" opacity={0.82} stroke="#fff" strokeWidth={5} />
        </g>
      )}
      {B.map(([x, w, h], i) =>
        [...Array(Math.floor(h / 34))].map((_, r) =>
          [0, 1].map((c) => <rect key={i + '_' + r + c} x={x + 9 + c * (w - 29)} y={-h + 13 + r * 32} width={11} height={15} fill={lit > rnd(i * 7 + r * 3 + c) ? '#ffd23a' : '#fff'} strokeWidth={2.4} />),
        ),
      )}
    </g>
  );
};
/** the painted table laid over whoever stands behind it */
export const TableFront: React.FC = () => (
  <g>
    <clipPath id="tableclip">
      <path d="M151 684H1771L1960 884V1140H-40V884Z" />
    </clipPath>
    <g clipPath="url(#tableclip)">
      <Pic id="tabletop" x={-96} y={-54} w={2112} />
    </g>
  </g>
);
/** the eleven years of files, across the table. n = how many lie there (a fraction is one on its way down) */
export const FilesDam: React.FC<{t: number; n: number; x?: number; y?: number; s?: number; face?: boolean}> = ({t, n, x = 706, y = 900, s = 1, face}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[...Array(Math.ceil(n))].map((_, i) => {
      const f = cl(n - i),
        fall = f < 1 ? (1 - f * f) * 420 : 0,
        row = Math.floor(i / 2),
        odd = i % 2;
      return <FileBox key={i} x={odd ? 26 : -8} y={(odd ? 0 : -66) - row * 36 - fall + (odd ? 26 : 0)} w={odd ? 132 : 116} h={35} n={i} a={(rnd(i * 3) - 0.5) * 3 + (f < 1 ? (1 - f) * 9 : 0)} face={face && i === 1} />;
    })}
  </g>
);

/* ---- the sheet of paper everything is about ---- */
export const Form: React.FC<{t: number; x: number; y: number; s?: number; a?: number; name?: number; owner?: number; cross?: number; trust?: number; yawn?: number; blot?: number; sign?: number; box?: number}> = ({
  t, x, y, s = 1, a = 0, name = 0, owner = 0, cross = 0, trust = 0, yawn = 0, blot = 0, sign = 0, box = 1,
}) => {
  const ink = '#1c6fb0',
    typed = (q: string, p: number) => q.slice(0, Math.round(q.length * cl(p)));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-446} y={-396} width={920} height={830} rx={16} fill="#4a3528" opacity={0.18} />
      <rect x={-470} y={-430} width={940} height={850} rx={34} fill="#b98a5a" stroke={INKY} strokeWidth={8} />
      <path d="M-424 -372H424V376H-424Z" fill="#fffdf6" stroke={INKY} strokeWidth={5} />
      <rect x={-130} y={-462} width={260} height={74} rx={20} fill="url(#wGrey)" stroke={INKY} strokeWidth={7} />
      <Txt x={-370} y={-292} s={46} c="#24404f" anchor="start">
        RIVERS OFFICE
      </Txt>
      <Txt x={370} y={-292} s={30} c="#8b98a0" anchor="end">
        Form 1
      </Txt>
      <path d="M-370 -256H370" stroke="#24404f" strokeWidth={6} />
      <Txt x={-370} y={-160} s={44} c="#24404f" anchor="start">
        Name of river
      </Txt>
      <path d="M-370 -52H370" stroke="#b9c6cd" strokeWidth={4} />
      <text x={-352} y={-70} fontSize={84} fontStyle="italic" fontWeight={800} fontFamily="Montserrat, sans-serif" fill={ink}>
        {typed('Rumjhum', name)}
      </text>
      {owner > 0 && (
        <g opacity={cl(owner * 2)}>
          <Txt x={-370} y={44} s={44} c="#24404f" anchor="start">
            Owner
          </Txt>
          {cross > 0 && <path d={`M-388 34Q-300 20 ${mix(-388, -196, cross)} ${mix(34, 26, cross)}`} stroke="#e0562f" strokeWidth={15} fill="none" />}
        </g>
      )}
      {box > 0 && (
        <g transform={`translate(0 208) scale(${popIn(box, 0, 1)})`}>
          <rect x={-370} y={-124} width={740} height={248} rx={12} fill="#fff" stroke="#24404f" strokeWidth={8} />
          {trust <= 0 && (
            <g opacity={0.9}>
              {[-70, 70].map((d) => (yawn > 0.25 ? <path key={d} d={`M${d - 24} -34Q${d} -50 ${d + 24} -34`} stroke="#24404f" strokeWidth={8} fill="none" /> : blink(t, 1.1) > 0.7 ? <path key={d} d={`M${d - 20} -34h40`} stroke="#24404f" strokeWidth={8} /> : <circle key={d} cx={d + sn(t, 3) * 6} cy={-34} r={13} fill="#24404f" />))}
              <ellipse cx={0} cy={34} rx={22 + yawn * 26} ry={5 + yawn * 48} fill="#24404f" />
              {yawn > 0.4 && <ellipse cx={0} cy={56} rx={22} ry={16 * yawn} fill="#ff9d8a" />}
            </g>
          )}
          {trust > 0 && (
            <g fontFamily="Montserrat, sans-serif" fontWeight={800} fontStyle="italic" fill={ink} fontSize={86} textAnchor="middle">
              <text y={-14}>{typed('In trust,', trust * 2)}</text>
              <text y={86}>{typed('for everybody', trust * 2 - 1)}</text>
            </g>
          )}
        </g>
      )}
      {sign > 0 && blot < 1 && <path d="M-190 150Q-130 50 -70 140T60 130T180 120T300 80" stroke="#0d4f86" strokeWidth={19} fill="none" strokeDasharray="760" strokeDashoffset={760 * (1 - sign)} opacity={1 - blot * 0.7} />}
      {blot > 0 && (
        <g>
          <path
            d={curve([...Array(16)].map((_, i) => {
              const g = (i / 16) * Math.PI * 2,
                r = 150 + 170 * blot * (0.7 + 0.5 * rnd(i * 3)) + sn(t, 3, i * 0.2) * 5;
              return [20 + Math.cos(g) * r * 1.32 * Math.min(1, blot * 1.5), 90 + Math.sin(g) * r * 0.95 * Math.min(1, blot * 1.5)] as P;
            }), true)}
            fill="#4fb4dd" opacity={0.86} stroke="#1c6fb0" strokeWidth={7}
          />
          {[0, 1, 2, 3].map((i) => {
            const q = (t * 0.6 + i * 0.27) % 1;
            return <path key={i} d={`M${-220 + i * 150} ${250 + q * 110}q-11 20 0 26q11 -6 0 -26`} fill="#4fb4dd" stroke="#1c6fb0" strokeWidth={3} opacity={(1 - q) * cl(blot * 2)} />;
          })}
        </g>
      )}
    </g>
  );
};
/** the wet place on the carpet. It never dries; at the end it has the shape of a river */
export const Stain: React.FC<{p: number; river?: number}> = ({p, river = 0}) =>
  p <= 0 ? null : (
    <g opacity={0.5}>
      <path
        d={curve([...Array(14)].map((_, i) => {
          const g = (i / 14) * Math.PI * 2,
            r = 1 + 0.22 * Math.sin(i * 2.3),
            X = 960 + Math.cos(g) * 330 * r * p,
            Y = 985 + Math.sin(g) * 62 * r * p,
            u = i / 7;
          const side = i < 7 ? 0 : 1,
            v = side ? 2 - u : u,
            RX = 500 + v * 920,
            RY = 985 + Math.sin(v * 7) * 40 + (side ? 26 : -26) * (0.5 + v);
          return [mix(X, RX, river), mix(Y, RY, river)] as P;
        }), true)}
        fill="#a99a82" stroke="#8f806a" strokeWidth={5}
      />
    </g>
  );

/* ---- the sets ---- */
const HX: [number, number] = [690, 1230];
/** the hall with a window that can be shut. open: 1 = wide open, 0 = shut */
export const Hall: React.FC<{t: number; v: View; open?: number; rain?: number; m?: number; stain?: number; river?: number; children?: any; outside?: any}> = ({t, v, open, rain = 0, m = 0, stain = 1, river = 0, children, outside}) => {
  const wing = (d: number) => {
    const g = (open ?? 1) * 1.75,
      hx = d < 0 ? HX[0] : HX[1],
      fx = hx - d * 268 * Math.cos(g),
      z = Math.sin(g) * 40;
    return (
      <g key={d} strokeLinejoin="round">
        <path d={`M${hx} 292L${fx} ${292 - z}V${832 + z}L${hx} 832Z`} fill="#dff2f8" opacity={0.42} />
        <path d={`M${mix(hx, fx, 0.25)} ${mix(292, 292 - z, 0.25) + 200}L${mix(hx, fx, 0.62)} ${mix(292, 292 - z, 0.62) + 40}M${mix(hx, fx, 0.4)} ${mix(292, 292 - z, 0.4) + 260}L${mix(hx, fx, 0.86)} ${mix(292, 292 - z, 0.86) + 70}`} stroke="#fff" strokeWidth={12} opacity={0.7} />
        <path d={`M${hx} 292L${fx} ${292 - z}V${832 + z}L${hx} 832Z`} fill="none" stroke="#3c4650" strokeWidth={24} />
        <path d={`M${hx} 292L${fx} ${292 - z}V${832 + z}L${hx} 832Z`} fill="none" stroke="#87949f" strokeWidth={15} />
        <circle cx={mix(hx, fx, 0.93)} cy={575} r={9} fill="url(#wGold)" stroke={INKY} strokeWidth={3} />
      </g>
    );
  };
  return (
    <Place id="council" v={v} d={1}>
      {open !== undefined && open < 0.97 && (
        <g>
          {/* what is behind the painted wings: the same view, mirrored at the edge of the opening */}
          {[0, 1].map((i) => (
            <g key={i}>
              <clipPath id={'pw' + i}>
                <rect x={i ? 1128 : 689} y={258} width={103} height={622} />
              </clipPath>
              <g clipPath={`url(#pw${i})`}>
                <g transform={`translate(${i ? 2256 : 1584} 0) scale(-1 1)`}>
                  <Pic id="council" x={-96} y={-54} w={2112} />
                </g>
              </g>
              <clipPath id={'pv' + i}>
                <rect x={i ? 1230 : 642} y={258} width={48} height={622} />
              </clipPath>
              <g clipPath={`url(#pv${i})`}>
                <Pic id="council" x={-96 + (i ? -48 : 46)} y={-54} w={2112} />
              </g>
            </g>
          ))}
        </g>
      )}
      <clipPath id="outw">
        <path d="M582 0H1338V292H582ZM690 292H1230V828H690Z" />
      </clipPath>
      {(rain > 0 || outside) && (
        <g clipPath="url(#outw)">
          {outside}
          {rain > 0 && (
            <g opacity={rain}>
              <rect x={580} y={0} width={760} height={600} fill="url(#wPearl)" />
              <g stroke="#69b5d4" strokeWidth={3.6} strokeLinecap="round">
                {[...Array(70)].map((_, i) => {
                  const y = (rnd(i * 3) * 860 + t * (700 + 400 * rnd(i))) % 860;
                  return <path key={i} d={`M${580 + rnd(i * 7) * 770} ${y - 30}l-6 26`} opacity={0.8} />;
                })}
              </g>
              {/* the eaves pour */}
              {[...Array(9)].map((_, i) => (
                <g key={i}>
                  <path d={`M${598 + i * 16} ${40 + i * 25}V830`} stroke="#8fd8e6" strokeWidth={7} strokeDasharray={`${46 + (i % 3) * 20} 26`} strokeDashoffset={-t * 700 - i * 33} opacity={0.85} />
                  <path d={`M${1322 - i * 16} ${40 + i * 25}V830`} stroke="#8fd8e6" strokeWidth={7} strokeDasharray={`${46 + (i % 3) * 20} 26`} strokeDashoffset={-t * 700 - i * 41} opacity={0.85} />
                </g>
              ))}
            </g>
          )}
        </g>
      )}
      {open !== undefined && open < 0.97 && [-1, 1].map(wing)}
      <Clock x={1424} y={210} r={56} m={m} />
      <Stain p={stain} river={river} />
      {children}
    </Place>
  );
};
/** the hall seen from the front of the table: the same oak as in the painting */
export const FrontTable: React.FC<{y?: number; x0?: number; x1?: number; children?: any}> = ({y = 900, x0 = 180, x1 = 1740, children}) => (
  <g strokeLinejoin="round">
    <ellipse cx={(x0 + x1) / 2} cy={1092} rx={(x1 - x0) / 2} ry={22} fill="#4a3528" opacity={0.16} />
    {[x0 + 60, x1 - 60].map((q) => (
      <path key={q} d={`M${q - 24} ${y + 40}h48l-8 210h-32Z`} fill="url(#wOak)" stroke={INKY} strokeWidth={5} />
    ))}
    <path d={`M${x0 + 46} ${y - 44}H${x1 - 46}L${x1} ${y}H${x0}Z`} fill="#eccb98" stroke={INKY} strokeWidth={5} />
    <path d={`M${x0 + 160} ${y - 26}h260M${x0 + 700} ${y - 18}h340M${x1 - 420} ${y - 30}h200`} stroke="#d3a56c" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    <rect x={x0} y={y} width={x1 - x0} height={52} rx={8} fill="url(#wOak)" stroke={INKY} strokeWidth={5} />
    {children}
  </g>
);

/** the river bed as it is painted: pairs of points on the two banks, from the hills to us */
const BED: [P, P][] = [
  [[1036, 446], [1150, 456]],
  [[1086, 482], [1146, 488]],
  [[950, 506], [1010, 524]],
  [[800, 540], [905, 556]],
  [[752, 566], [900, 572]],
  [[800, 604], [925, 582]],
  [[930, 652], [1080, 612]],
  [[1110, 700], [1310, 642]],
  [[1225, 750], [1490, 716]],
  [[1272, 796], [1636, 772]],
  [[1240, 842], [1668, 836]],
  [[1120, 896], [1600, 898]],
  [[950, 950], [1470, 976]],
  [[880, 1012], [1330, 1046]],
  [[640, 1082], [1230, 1092]],
  [[500, 1140], [1160, 1140]],
];
/** the edge of the lake when the reservoir is full: a level sheet that covers the floor of the valley */
const SHORE: P[] = [[-120, 712], [120, 704], [330, 690], [560, 676], [690, 648], [780, 606], [860, 566], [960, 520], [1090, 494], [1160, 500], [1240, 560], [1350, 612], [1500, 652], [1660, 690], [1800, 716], [2040, 742]];
/** the valley: wet = the river in its bed, lake 0..1 = how full the reservoir is, top = the crest of the wall (undefined: no wall) */
export const Valley: React.FC<{t: number; v: View; wet?: number; lake?: number; top?: number; face?: any; tie?: boolean; lit?: number; children?: any; front?: any; fx?: number; mud?: boolean; sign?: boolean}> = ({
  t, v, wet = 1, lake = 0, top, face, tie, lit = 0, children, front, fx = 1180, sign = true,
}) => {
  const y0 = (top ?? 860) + 40,
    L: P[] = SHORE.map(([x, y]) => [mix(1250 + (x - 960) * 0.32, x, eo(cl(lake * 1.2))), mix(y0 + 60, y, cl(lake))]);
  return (
    <Place id="valley" v={v} d={1}>
      {/* the bell tower belongs to the school: a weathercock on top, a board over the door */}
      <g stroke={INKY} strokeWidth={3} strokeLinejoin="round">
        <circle cx={547} cy={486} r={13} fill="#dbeaf0" stroke="none" />
        <path d="M547 500V478M536 484h22" strokeWidth={4} />
        <path d="M534 474q4 -13 13 -7q9 5 13 -5q3 12 -7 16h-14Z" fill="#e0562f" />
      </g>
      <Banks t={t} banks={BED} w={0.82 * wet} speed={120} line={4.5} />
      {lit > 0 &&
        [[84, 938], [254, 910], [622, 684], [656, 686], [600, 684], [244, 880], [52, 912]].map(([x, y], i) => <rect key={i} x={x - 7} y={y - 10} width={14} height={20} fill="#ffd76a" opacity={lit > i / 7 ? 0.95 : 0} />)}
      {children}
      {lake > 0 && (
        <g>
          <path d={curve(L) + `L2040 1200L-120 1200Z`} fill="url(#wLake)" stroke="#fff" strokeWidth={9} opacity={0.97} />
          <path d={curve(L) + `L2040 1200L-120 1200Z`} fill="none" stroke={DEEP} strokeWidth={3} opacity={0.6} />
          {[...Array(34)].map((_, i) => {
            const y = 540 + rnd(i * 3) * 420,
              e = L.reduce((q, p) => (Math.abs(p[0] - (200 + rnd(i * 7) * 1600)) < Math.abs(q[0] - (200 + rnd(i * 7) * 1600)) ? p : q));
            if (y < e[1] + 24) return null;
            return <path key={i} d={`M${200 + rnd(i * 7) * 1600 + sn(t, 5, rnd(i)) * 22 - 60} ${y}q30 -9 60 0t60 0`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.35 + 0.4 * Math.abs(sn(t, 3, rnd(i * 5)))} />;
          })}
        </g>
      )}
      {/* what still looks out of the water */}
      {lake > 0.55 && (
        <g>
          <clipPath id="roofs">
            <path d="M508 762L548 702H748L800 758L792 772H520ZM330 700V600L400 560H520V500L547 480L575 500V560L588 610V694Q470 690 330 700Z" />
          </clipPath>
          <g clipPath="url(#roofs)" opacity={cl((lake - 0.55) * 5)}>
            <Pic id="valley" x={-96} y={-54} w={2112} />
          </g>
          {/* the crowns of the mango trees */}
          <clipPath id="crowns">
            <path d="M376 822C360 770 392 728 456 728C524 728 556 772 540 822Z" />
          </clipPath>
          <g clipPath="url(#crowns)" opacity={cl((lake - 0.62) * 6)}>
            <Pic id="valley" x={-96} y={-54} w={2112} />
          </g>
          <path d={`M366 ${822 + sn(t, 3.3) * 2}q23 -9 46 0t46 0t46 0t46 0M322 ${698 + sn(t, 3) * 2}q22 -8 44 0t44 0t44 0t44 0t44 0t44 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={cl((lake - 0.62) * 6)} />
          <path d={`M506 772Q650 ${762 + sn(t, 3) * 3} 802 772`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={cl((lake - 0.55) * 5)} />
          <path d="M547 500V478M536 484h22" stroke={INKY} strokeWidth={4} />
          <path d="M534 474q4 -13 13 -7q9 5 13 -5q3 12 -7 16h-14Z" fill="#e0562f" stroke={INKY} strokeWidth={3} strokeLinejoin="round" />
        </g>
      )}
      {sign && (
        <g transform={`translate(664 ${730})`}>
          <rect x={-74} y={-21} width={148} height={40} rx={7} fill="#fffaf0" stroke={INKY} strokeWidth={4} />
          <Txt x={0} y={10} s={28} c="#24404f">
            SCHOOL
          </Txt>
        </g>
      )}
      {top !== undefined && <Wall t={t} top={top} face={face} tie={tie} fx={fx} />}
      {front}
    </Place>
  );
};
/** the farmland: wet = how far the water has run up the canal, dry = how thirsty it looks */
export const Farm: React.FC<{t: number; v: View; wet?: number; dry?: number; children?: any}> = ({t, v, wet = 1, dry = 0, children}) => {
  const y = mix(1140, 496, wet),
    x = (q: number, d: number) => 961 + d * mix(3, 128, cl((q - 490) / 590));
  return (
    <Place id="fields" v={v} d={1}>
      {dry > 0 && <path d="M-100 460Q400 420 960 480Q1500 420 2030 440V1140H-100Z" fill="#ecd9b4" opacity={dry * 0.62} />}
      {wet > 0 && (
        <g>
          <clipPath id="canal">
            <path d={`M${x(1140, -1)} 1140L${x(674, -1)} 674H${x(674, 1)}L${x(1140, 1)} 1140ZM${x(626, -1)} 626L${x(496, -1)} 496H${x(496, 1)}L${x(626, 1)} 626Z`} />
          </clipPath>
          <g clipPath="url(#canal)">
            <path d={`M700 1140V${y}Q960 ${y - 20} 1220 ${y}V1140Z`} fill="url(#wLake)" />
            {[...Array(22)].map((_, i) => {
              const q = 1 - ((t * 0.5 + rnd(i * 3)) % 1),
                Y = 490 + 600 * q * q;
              return Y < y ? null : <path key={i} d={`M${x(Y, (rnd(i) - 0.5) * 1.5) - 26 * q} ${Y}q${13 * q} ${-7 * q} ${26 * q} 0t${26 * q} 0`} stroke="#fff" strokeWidth={6 * q + 1} fill="none" opacity={0.85} strokeLinecap="round" />;
            })}
          </g>
        </g>
      )}
      {children}
    </Place>
  );
};
/** the city and the mouth of the river. low = how little water is left (1: a thread) */
export const City: React.FC<{t: number; v: View; low?: number; children?: any; front?: any}> = ({t, v, low = 0, children, front}) => (
  <Place id="city" v={v} d={1}>
    {low > 0 && (
      <g opacity={cl(low * 1.5)}>
        <path d="M1500 1140L1545 1080Q1530 1010 1400 950Q1270 905 1205 850Q1176 806 1232 772Q1300 734 1420 716Q1520 700 1580 690L1700 676Q1770 664 1780 690Q1700 706 1640 732Q1540 780 1524 806Q1560 850 1660 880Q1790 900 1880 950L2030 985V1140Z" fill="#f0d7a5" />
        <path d="M1240 800Q1330 760 1450 742M1290 860Q1380 880 1470 930M1560 1010Q1690 1010 1820 1050M1620 940Q1700 930 1760 950" stroke="#dcbb80" strokeWidth={7} fill="none" strokeLinecap="round" />
        <Stream t={t} pts={[[1700, 1140, 12], [1640, 1040, 11], [1510, 950, 9], [1372, 892, 8], [1300, 846, 7], [1296, 806, 6.5], [1358, 770, 6], [1500, 738, 5], [1640, 706, 4], [1752, 682, 1]]} speed={60} line={3} />
      </g>
    )}
    {children}
    {front}
  </Place>
);
/** under water. The light keeps moving */
export const Under: React.FC<{t: number; v: View; children?: any; flow?: number}> = ({t, v, children, flow = 1}) => (
  <Place id="riverbed" v={v} d={1}>
    <g style={{mixBlendMode: 'screen'}}>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${260 + i * 340 + sn(t, 8, i * 0.2) * 40} -60h90l${120 + sn(t, 6, i * 0.3) * 50} 1000h-300Z`} fill="#e9fff9" opacity={0.13 + 0.06 * sn(t, 4, i * 0.3)} />
      ))}
    </g>
    {[...Array(26)].map((_, i) => {
      const w = 60 + rnd(i * 3) * 160,
        x = ((rnd(i) * 2300 + t * (120 + 90 * rnd(i * 5)) * flow) % 2400) - 240;
      return <path key={i} d={`M${x} ${120 + rnd(i * 7) * 720}q${w / 4} -10 ${w / 2} 0t${w / 2} 0`} stroke="#eafffb" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.4} />;
    })}
    {children}
  </Place>
);
/** camera for places that go on below the picture (no edge at the bottom) */
export const Free: React.FC<{v: View; children: any}> = ({v, children}) => <g transform={`translate(960 540) scale(${v.z}) translate(${-cl(v.cx, -90 + 960 / v.z, 2010 - 960 / v.z)} ${-Math.max(v.cy, -48 + 540 / v.z)})`}>{children}</g>;
/** words inside a drawn thing: they do not take over its outline */
export const Word: React.FC<{x: number; y: number; s: number; c?: string; o?: number; children: any}> = (p) => (
  <g stroke="none">
    <Txt {...p} />
  </g>
);

export const Place0: React.FC = () => <Pic id="tabletop" x={-96} y={-54} w={2112} />;
