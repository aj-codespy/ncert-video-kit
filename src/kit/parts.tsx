import React from 'react';
import {Pic, Glow, pr, eo, ei, back, cl, rnd, sn, blink, fontFamily} from './core';
import {Eye, Arc, Laugh} from './face';
import conf from '@film/film.json';
export type P = [number, number];
export const GOLD = '#ffd23a',
  INK = '#0b2531';
export type Mood = 'happy2' | 'calm' | 'happy' | 'shock' | 'sly' | 'worry' | 'laugh' | 'sour';
export const Face: React.FC<{
  t: number;
  r: number;
  mood: Mood;
  lx?: number;
  ly?: number;
  skin: string;
  skin2?: string;
  ink: string;
  seed?: number;
  gap?: number;
  shut?: number;
}> = ({t, r, mood, lx = 0, ly = 0, skin, skin2 = skin, ink, seed = 0, gap = 0.34, shut = 0}) => {
  const sh = mood === 'shock',
    sl = mood === 'sly',
    wo = mood === 'worry',
    la = mood === 'laugh';
  const br: any = sl ? [0.35, -20, 0] : wo ? [0.35, 18, 0] : sh ? [0.55, 0, 0] : null;
  return (
    <g>
      {[-1, 1].map((d) => (
        <Eye
          key={d}
          x={d * r * gap}
          y={-r * 0.07}
          r={r * (sh ? 0.155 : 0.125)}
          ry={r * (sh ? 0.2 : 0.17)}
          lx={lx}
          ly={ly}
          lid={sl ? 0.42 : 0}
          la={sl ? d * -13 : 0}
          low={sl ? 0.12 : 0}
          p={sh ? 0.32 : 0.52}
          skin={d < 0 ? skin : skin2}
          closed={la ? 1 : Math.max(shut, blink(t, seed))}
          happy={la}
          brow={br ? [br[0], br[1] * d, 0] : null}
          bc={ink}
          line={ink}
        />
      ))}
      {la ? (
        <Laugh x={0} y={r * 0.2} w={r * 0.46} h={r * 0.28} />
      ) : sh ? (
        <ellipse cx={0} cy={r * 0.34} rx={r * 0.085} ry={r * (0.12 + 0.012 * sn(t, 0.4))} fill={ink} />
      ) : (
        <Arc x={0} y={r * (wo ? 0.36 : 0.26)} w={r * (sl ? 0.52 : 0.36)} b={r * (wo ? -0.13 : sl ? 0.2 : 0.15)} s={r * 0.05} c={ink} />
      )}
    </g>
  );
};
export const Wide: React.FC<{id: string; x?: number; y?: number; op?: number}> = ({id, x = 0, y = 0, op}) => (
  <Pic id={id} x={-96 + x} y={-54 + y} w={2112} op={op} />
);
export const Streaks: React.FC<{t: number; n?: number; v?: number; c?: string; o?: number; seed?: number; y0?: number; y1?: number; h?: number}> = ({
  t,
  n = 26,
  v = 3000,
  c = '#fff',
  o = 0.5,
  seed = 0,
  y0 = 0,
  y1 = 1080,
  h = 8,
}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const w = 160 + rnd(i + seed) * 420,
        q = v * (0.7 + 0.6 * rnd(i * 3 + seed));
      const X = 2300 - ((((rnd(i * 5 + seed) * 2700 + t * q) % 2700) + 2700) % 2700);
      return <rect key={i} x={X - w / 2} y={y0 + rnd(i * 7 + seed) * (y1 - y0)} width={w} height={h * (0.4 + rnd(i * 2 + seed))} rx={h} fill={c} />;
    })}
  </g>
);
export const Bg: React.FC<{a: string; b: string; id: string; cx?: number; cy?: number}> = ({a, b, id, cx = 0.5, cy = 0.5}) => (
  <>
    <defs>
      <radialGradient id={id} cx={cx} cy={cy} r=".8">
        <stop offset="0" stopColor={a} />
        <stop offset="1" stopColor={b} />
      </radialGradient>
    </defs>
    <rect x={-600} y={-600} width={3120} height={2280} fill={`url(#${id})`} />
  </>
);
export const Txt: React.FC<{x: number; y: number; s: number; c?: string; children: any; o?: number; anchor?: any}> = ({
  x,
  y,
  s,
  c = '#fff',
  children,
  o = 1,
  anchor = 'middle',
}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke="none" opacity={o}>
    {children}
  </text>
);
export const Arrow: React.FC<{t: number; a: number; x: number; y: number; l?: number; c?: string; s?: number}> = ({
  t,
  a,
  x,
  y,
  l = 190,
  c = '#33ecec',
  s = 26,
}) => {
  const p = pr(t, a, a + 0.45, back);
  if (t < a) return null;
  return (
    <g transform={`translate(${x + sn(t, 0.8) * 5} ${y})`}>
      <rect x={-l / 2} y={-s / 2} width={l * p} height={s} rx={s / 2} fill={c} />
      <path
        transform={`translate(${-l / 2 + l * p} 0) scale(${p})`}
        d={`M-14 ${-s * 1.25}L${s * 1.5} 0L-14 ${s * 1.25}Z`}
        fill={c}
        stroke={c}
        strokeWidth="10"
        strokeLinejoin="round"
      />
    </g>
  );
};
export const Poof: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number; c?: string; seed?: number}> = ({
  t,
  a,
  x,
  y,
  r = 130,
  n = 12,
  c = '#ffe9c8',
  seed = 0,
}) => {
  const p = (t - a) / 0.9;
  if (p < 0 || p > 1) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = (Math.PI * 2 * i) / n + rnd(i + seed),
          e = eo(p);
        return (
          <circle
            key={i}
            cx={x + Math.cos(g) * r * e * (0.6 + rnd(i * 3 + seed))}
            cy={y + Math.sin(g) * r * 0.6 * e * (0.6 + rnd(i * 4 + seed))}
            r={r * 0.3 * (1 - p) * (0.6 + rnd(i * 5 + seed))}
            fill={c}
          />
        );
      })}
    </g>
  );
};
export const Tag: React.FC<{t: number; a: number; b?: number; x: number; y: number; c?: string; s?: number; fg?: string; children: string}> = ({
  t,
  a,
  b = 1e9,
  x,
  y,
  c = '#0d2c3a',
  s = 40,
  fg = '#fff',
  children,
}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.3, back) * (1 - pr(t, b - 0.2, b, ei));
  const w = children.length * s * 0.6 + s * 1.1,
    h = s * 1.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={c} />
      <text textAnchor="middle" y={s * 0.34} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};
export const KFace: React.FC<{
  t: number;
  cx: number;
  cy: number;
  g: number;
  mood: Mood;
  lx: number;
  ly: number;
  skin: string;
  bc: string;
  seed?: number;
  shut?: number;
  mouth?: boolean;
  mc?: string;
}> = ({t, cx, cy, g, mood, lx, ly, skin, bc, seed = 0.5, shut = 0, mouth = true, mc = '#7c2f33'}) => {
  const sh = mood === 'shock',
    ha = mood === 'happy' || mood === 'laugh',
    wo = mood === 'worry',
    big = mood === 'happy2';
  return (
    <g>
      {mouth && [-1, 1].map((d) => <ellipse key={d} cx={cx + d * (g + 18)} cy={cy + 27} rx={11} ry={7} fill="#f0584a" opacity=".35" />)}
      {[-1, 1].map((d) => (
        <Eye
          key={d}
          x={cx + d * g}
          y={cy}
          r={sh ? 18 : 15.5}
          ry={sh ? 23 : 19}
          lx={lx}
          ly={ly}
          p={sh ? 0.38 : 0.6}
          skin={skin}
          closed={ha ? 1 : Math.max(shut, blink(t, seed))}
          happy={ha}
          brow={[sh ? 0.7 : 0.45, wo ? d * 18 : mood === 'sly' ? d * -12 : d * 5, 0]}
          bc={bc}
          line="#1c1c33"
        />
      ))}
      {!mouth ? null : sh ? (
        <ellipse cx={cx} cy={cy + 46} rx={9} ry={12} fill="#6b2230" />
      ) : mood === 'laugh' ? (
        <Laugh x={cx} y={cy + 33} w={46} h={24} />
      ) : wo ? (
        <path d={`M${cx - 20} ${cy + 46}q7 -9 14 0t14 0t14 0`} stroke={mc} strokeWidth={5} fill="none" strokeLinecap="round" />
      ) : (
        <Arc x={cx} y={cy + 38} w={big ? 42 : 36} b={ha || big ? 17 : 12} s={5} c={mc} />
      )}
    </g>
  );
};
export const Ball: React.FC<{x: number; y: number; r: number; c: string}> = ({x, y, r, c}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={c} />
    <path
      d={`M${r * 0.25} ${-r * 0.97}A${r} ${r} 0 0 1 ${r * 0.25} ${r * 0.97}A${r * 1.4} ${r * 1.4} 0 0 0 ${r * 0.25} ${-r * 0.97}Z`}
      fill="#04121c"
      opacity=".3"
    />
    <ellipse cx={-r * 0.42} cy={-r * 0.38} rx={r * 0.22} ry={r * 0.3} fill="#fff" opacity=".45" transform="rotate(-30)" />
  </g>
);
/* a round badge with a number, and a note beside it */
export const Num: React.FC<{t: number; a: number; b?: number; n: number; x: number; y: number; text?: string; c?: string; s?: number}> = ({
  t,
  a,
  b = 1e9,
  n,
  x,
  y,
  text,
  c = '#0d2c3a',
  s = 38,
}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.3, back) * (1 - pr(t, b - 0.2, b, ei));
  const w = text ? text.length * s * 0.6 + s * 2.6 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      {text && (
        <>
          <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.6} rx={s * 0.8} fill={c} />
          <text x={s * 0.75} y={s * 0.34} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#fff">
            {text}
          </text>
        </>
      )}
      <circle cx={text ? -w / 2 + s * 0.8 : 0} r={s * 0.92} fill={GOLD} />
      <text
        x={text ? -w / 2 + s * 0.8 : 0}
        y={s * 0.4}
        textAnchor="middle"
        fontFamily={fontFamily}
        fontWeight={800}
        fontSize={s * 1.15}
        fill="#3a2400"
      >
        {n}
      </text>
    </g>
  );
};
export const Cross: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number}> = ({t, a, b = 1e9, x, y, s = 40}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.25, back);
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <circle r={s} fill="#e5484d" />
      <path
        d={`M${-s * 0.42} ${-s * 0.42}L${s * 0.42} ${s * 0.42}M${s * 0.42} ${-s * 0.42}L${-s * 0.42} ${s * 0.42}`}
        stroke="#fff"
        strokeWidth={s * 0.24}
        strokeLinecap="round"
      />
    </g>
  );
};
/* a round window showing what someone sees */
export const Inset: React.FC<{
  t: number;
  a: number;
  b?: number;
  x: number;
  y: number;
  r: number;
  id: string;
  bg?: string;
  title?: string;
  children?: any;
}> = ({t, a, b = 1e9, x, y, r, id, bg = '#0b2531', title, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b, ei));
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <clipPath id={id}>
        <circle r={r} />
      </clipPath>
      <circle r={r + 10} fill="#fff" />
      <circle r={r} fill={bg} />
      <g clipPath={`url(#${id})`}>{children}</g>
      {title && (
        <Tag t={t} a={a} x={0} y={-r - 46} s={28}>
          {title}
        </Tag>
      )}
    </g>
  );
};
/* the last card: what to remember */
export const Recap: React.FC<{t: number; a: number; rows: string[]}> = ({t, a, rows}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.5, eo),
    day = (conf as {look?: string}).look === 'bright';
  return (
    <g opacity={p}>
      <rect width={1920} height={1080} fill={day ? '#bfe6f5' : '#07202b'} opacity={day ? 0.72 : 0.9} />
      <g transform={`translate(0 ${(1 - p) * 40})`}>
        <rect x={250} y={130} width={1420} height={820} rx={36} fill={day ? '#fffaf0' : '#0f3442'} />
        <rect x={250} y={130} width={1420} height={130} rx={36} fill={GOLD} />
        <rect x={250} y={220} width={1420} height={40} fill={GOLD} />
        <text x={960} y={222} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={72} fill="#3a2400">
          REMEMBER
        </text>
        {rows.map((r, i) => {
          const q = pr(t, a + 0.5 + i * 0.4, a + 0.9 + i * 0.4, eo);
          return (
            <g key={i} opacity={q} transform={`translate(${(1 - q) * 30} 0)`}>
              <circle cx={330} cy={352 + i * 118} r={30} fill={GOLD} />
              <text x={330} y={366 + i * 118} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={38} fill="#3a2400">
                {i + 1}
              </text>
              <text x={390} y={366 + i * 118} fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={day ? '#17364a' : '#fff'}>
                {r}
              </text>
            </g>
          );
        })}
      </g>
    </g>
  );
};
