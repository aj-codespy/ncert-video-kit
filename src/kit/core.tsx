import React, {useLayoutEffect, useRef} from 'react';
import {Easing, continueRender, delayRender, staticFile} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import art from '@film/data/art.json';
import timing from '@film/data/timing.json';
export const {fontFamily} = loadFont('normal', {weights: ['800'], subsets: ['latin']});
export const eo = Easing.bezier(0.16, 1, 0.3, 1),
  ei = Easing.bezier(0.6, 0, 0.9, 0.35),
  eio = Easing.bezier(0.65, 0, 0.35, 1),
  back = Easing.bezier(0.34, 1.5, 0.5, 1);
export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const pr = (t: number, a: number, b: number, e: (x: number) => number = eio) => e(cl((t - a) / (b - a)));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
export const kf = (t: number, k: [number, number][], e = eio) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t < k[i][0]) return mix(k[i - 1][1], k[i][1], e((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])));
  return k[k.length - 1][1];
};
export const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const sn = (t: number, per: number, ph = 0) => Math.sin((t / per + ph) * Math.PI * 2);
export const blink = (t: number, seed = 0) => {
  const c = (t + seed * 1.37) % 3.1;
  return c < 0.16 ? Math.sin((c / 0.16) * Math.PI) : 0;
};
const M = art as any;
export const Pic: React.FC<{id: string; x: number; y: number; w: number; style?: any; op?: number}> = ({id, x, y, w, style, op = 1}) => {
  const r = useRef<SVGImageElement>(null);
  if (!M[id]) throw new Error(`No picture called "${id}". Run: npm run film -- cut <film>`);
  useLayoutEffect(() => {
    const h = delayRender('img ' + id, {timeoutInMilliseconds: 60000});
    let on = true;
    const done = () => {
      if (on) {
        on = false;
        continueRender(h);
      }
    };
    const el: any = r.current;
    (el?.decode ? el.decode() : Promise.resolve()).then(done).catch(done);
    return done;
  }, [id]);
  return (
    <image
      ref={r}
      href={staticFile(`art/${id}.${M[id][2] || 'webp'}`)}
      x={x}
      y={y}
      width={w}
      height={(w * M[id][1]) / M[id][0]}
      opacity={op}
      style={style}
      preserveAspectRatio="none"
    />
  );
};
export const hOf = (id: string, w: number) => (w * M[id][1]) / M[id][0];
export const sc = (id: string, w: number) => w / M[id][0];
export const Cam: React.FC<{s?: number; x?: number; y?: number; r?: number; cx?: number; cy?: number; children: any}> = ({
  s = 1,
  x = 0,
  y = 0,
  r = 0,
  cx = 960,
  cy = 540,
  children,
}) => <g transform={`translate(${cx + x} ${cy + y}) rotate(${r}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
export const Coin: React.FC<{x: number; y: number; r: number; a?: number; f?: number; k?: number}> = ({x, y, r, a = 0, f = 0.62, k = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <ellipse cy={r * 0.16} rx={r} ry={r * f} fill={k ? '#d9820f' : '#8a2a5a'} />
    <ellipse rx={r} ry={r * f} fill={k ? '#fbc62c' : '#c2562f'} />
    <ellipse rx={r * 0.72} ry={r * f * 0.7} fill={k ? '#f3a91b' : '#a53c45'} />
    <path
      d={`M${-r * 0.6} ${-r * f * 0.45}A${r * 0.8} ${r * f * 0.8} 0 0 1 ${r * 0.2} ${-r * f * 0.78}`}
      stroke="#fff0a0"
      strokeWidth={r * 0.1}
      fill="none"
      strokeLinecap="round"
      opacity={k ? 0.9 : 0.3}
    />
  </g>
);
export const Pile: React.FC<{y: number; h?: number; seed?: number; n?: number; r?: number}> = ({y, h = 90, seed = 1, n = 150, r = 46}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const x = rnd(i + seed) * 2080 - 80;
      const row = i / n;
      const edge = Math.pow(Math.abs(x - 960) / 960, 1.6);
      return (
        <Coin
          key={i}
          x={x}
          y={y + row * 170 - edge * h + rnd(i * 3 + seed) * 20}
          r={r * (0.8 + 0.4 * rnd(i * 7 + seed))}
          a={(rnd(i * 5 + seed) - 0.5) * 50}
        />
      );
    })}
  </g>
);
export const Stars: React.FC<{t: number; n?: number; c?: string; seed?: number}> = ({t, n = 60, c = '#6d86ff', seed = 0}) => (
  <g>
    {[...Array(n)].map((_, i) => (
      <circle
        key={i}
        cx={rnd(i + seed) * 1920 + t * 4 * (rnd(i * 2) - 0.5)}
        cy={rnd(i * 3.3 + seed) * 1080}
        r={1.5 + rnd(i * 9) * 5}
        fill={c}
        opacity={0.25 + 0.45 * Math.abs(sn(t, 3 + rnd(i) * 3, rnd(i * 4)))}
      />
    ))}
  </g>
);
export const Spark: React.FC<{x: number; y: number; r: number; c?: string; o?: number}> = ({x, y, r, c = '#fff6d0', o = 1}) => (
  <path opacity={o} transform={`translate(${x} ${y}) scale(${r})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill={c} />
);
export const Sparks: React.FC<{t: number; n: number; x: number; y: number; w: number; h: number; seed?: number; c?: string; r?: number}> = ({
  t,
  n,
  x,
  y,
  w,
  h,
  seed = 0,
  c,
  r = 16,
}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const p = (t * 0.7 + rnd(i + seed)) % 1;
      const k = Math.floor(t * 0.7 + rnd(i + seed));
      return <Spark key={i} x={x + rnd(i * 2 + k * 13 + seed) * w} y={y + rnd(i * 5 + k * 7 + seed) * h} r={r * Math.sin(p * Math.PI)} c={c} />;
    })}
  </g>
);
export const Star: React.FC<{x: number; y: number; r: number; a?: number; c?: string}> = ({x, y, r, a = 0, c = '#ffd84a'}) => {
  const p = [...Array(10)]
    .map((_, i) => {
      const q = i % 2 ? 0.5 : 1,
        g = (i * Math.PI) / 5 - Math.PI / 2;
      return `${Math.cos(g) * q},${Math.sin(g) * q}`;
    })
    .join(' ');
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r})`}>
      <polygon points={p} fill={c} stroke={c} strokeWidth=".18" strokeLinejoin="round" />
      <polygon points={p} fill="#fff3b0" transform="scale(.55)" opacity=".8" />
    </g>
  );
};
export const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 1}) => {
  const id = 'g' + c.slice(1);
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={c} stopOpacity=".95" />
          <stop offset=".35" stopColor={c} stopOpacity=".4" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} opacity={cl(o)} />
    </>
  );
};
export const Rays: React.FC<{x: number; y: number; n?: number; r?: number; c: string; o: number; a?: number; w?: number}> = ({
  x,
  y,
  n = 14,
  r = 1900,
  c,
  o,
  a = 0,
  w = 0.45,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} style={{mixBlendMode: 'screen'}}>
    {[...Array(n)].map((_, i) => {
      const g = (i / n) * Math.PI * 2,
        d = (Math.PI / n) * w * (1 + 0.6 * rnd(i));
      return <polygon key={i} points={`0,0 ${Math.cos(g - d) * r},${Math.sin(g - d) * r} ${Math.cos(g + d) * r},${Math.sin(g + d) * r}`} fill={c} />;
    })}
  </g>
);
export const Label: React.FC<{t: number; a: number; b: number; x: number; y: number; c: string; s?: number; children: string}> = ({
  t,
  a,
  b,
  x,
  y,
  c,
  s = 62,
  children,
}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, ei));
  const w = children.length * s * (children === children.toUpperCase() ? 0.77 : 0.62) + s * 1.1,
    h = s * 1.75;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={c} />
      <text textAnchor="middle" y={s * 0.34} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#fff">
        {children}
      </text>
    </g>
  );
};
export const Confetti: React.FC<{t: number; a: number; x: number; y: number; n?: number; v?: number; g?: number; seed?: number; life?: number}> = ({
  t,
  a,
  x,
  y,
  n = 50,
  v = 900,
  g = 700,
  seed = 0,
  life = 3,
}) => {
  const d = t - a;
  if (d < 0 || d > life) return null;
  const C = ['#3df0c3', '#f7c71c', '#df0c79', '#7b4dff', '#f24a4a', '#fff'];
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const an = rnd(i + seed) * Math.PI * 2,
          sp = v * (0.3 + 0.7 * rnd(i * 3 + seed)),
          dr = (1 - Math.exp(-3 * d)) / 3;
        const X = x + Math.cos(an) * sp * dr * 1.3,
          Y = y + Math.sin(an) * sp * dr + g * d * d * 0.18;
        return (
          <rect
            key={i}
            x={-9}
            y={-7}
            width={18}
            height={14 * Math.abs(Math.cos(d * 7 + i)) + 2}
            rx={i % 3 ? 0 : 8}
            fill={C[i % 6]}
            transform={`translate(${X} ${Y}) rotate(${d * 260 * (rnd(i * 5) - 0.5) + i * 40})`}
            opacity={cl((life - d) * 2)}
          />
        );
      })}
    </g>
  );
};
export const CoinBurst: React.FC<{
  t: number;
  a: number;
  x: number;
  y: number;
  n?: number;
  v?: number;
  g?: number;
  seed?: number;
  up?: number;
  r?: number;
}> = ({t, a, x, y, n = 40, v = 900, g = 1500, seed = 0, up = 0.6, r = 34}) => {
  const d = t - a;
  if (d < 0 || d > 4) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const an = rnd(i + seed) * Math.PI * 2,
          sp = v * (0.35 + 0.65 * rnd(i * 3 + seed));
        const X = x + Math.cos(an) * sp * d,
          Y = y + (Math.sin(an) - up) * sp * d + (g * d * d) / 2;
        return Y > 1200 ? null : (
          <Coin
            key={i}
            x={X}
            y={Y}
            r={r * (0.7 + 0.8 * rnd(i * 8))}
            a={d * 300 * (rnd(i * 2) - 0.5)}
            f={0.2 + 0.75 * Math.abs(Math.cos(d * 6 + i))}
          />
        );
      })}
    </g>
  );
};

/* Word and line times come from the recorded narration, so pictures stay on the spoken word even if a line is re-timed. */
export const norm = (x: string) =>
  x
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}\p{M}]/gu, '');
const LINES = (timing as any).lines as {a: number; b: number; text: string}[],
  WORDS = ((timing as any).words as [number, string, number][]).map(([l, w, t]) => [l, norm(w), t] as [number, string, number]);
/** when line i starts / ends, in seconds */
export const L = (i: number) => LINES[i].a;
export const LE = (i: number) => LINES[i].b;
/** when a word of line i is spoken (n = which one, if the line says it more than once) */
export const wd = (line: number, word: string, n = 1) => {
  const W = norm(word);
  let k = 0;
  for (const [l, w, t] of WORDS) if (l === line && w === W && ++k === n) return t;
  throw new Error(`Line ${line} does not say "${word}"${n > 1 ? ' ' + n + ' times' : ''}. Line: ${LINES[line]?.text}`);
};
export const mixc = (a: string, b: string, p: number) => {
  const h = (x: string) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
  const A = h(a),
    B = h(b),
    q = cl(p);
  return (
    '#' +
    A.map((v, i) =>
      Math.round(v + (B[i] - v) * q)
        .toString(16)
        .padStart(2, '0'),
    ).join('')
  );
};
