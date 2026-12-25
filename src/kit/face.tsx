import React from 'react';
export const Eye: React.FC<{
  x: number;
  y: number;
  r: number;
  ry?: number;
  lx?: number;
  ly?: number;
  lid?: number;
  la?: number;
  low?: number;
  skin: string;
  p?: number;
  brow?: [number, number, number?] | null;
  bc?: string;
  closed?: number;
  w?: string;
  pc?: string;
  line?: string;
  happy?: boolean;
}> = ({
  x,
  y,
  r,
  ry = r,
  lx = 0,
  ly = 0,
  lid = 0,
  la = 0,
  low = 0,
  skin,
  p = 0.5,
  brow,
  bc = '#1b1450',
  closed = 0,
  w = '#fff3d6',
  pc = '#17124a',
  line,
  happy,
}) => {
  const id = `e${Math.round(x)}_${Math.round(y)}_${Math.round(r)}`;
  const L = Math.max(lid, closed);
  return (
    <g transform={`translate(${x} ${y})`}>
      {closed > 0.92 ? (
        <path
          d={`M${-r * 0.8} ${happy ? r * 0.25 : 0}Q0 ${r * (happy ? -0.75 : 0.55)} ${r * 0.8} ${happy ? r * 0.25 : 0}`}
          stroke={line || pc}
          strokeWidth={r * 0.18}
          fill="none"
          strokeLinecap="round"
        />
      ) : (
        <>
          <clipPath id={id}>
            <ellipse rx={r} ry={ry} />
          </clipPath>
          <g clipPath={`url(#${id})`}>
            <rect x={-r} y={-ry} width={2 * r} height={2 * ry} fill={w} />
            <ellipse cx={lx * r * 0.5} cy={ly * ry * 0.5} rx={r * p} ry={r * p * 1.12} fill={pc} />
            <circle cx={lx * r * 0.5 + r * p * 0.35} cy={ly * ry * 0.5 - r * p * 0.45} r={r * p * 0.26} fill="#fff" />
            <g transform={`rotate(${la})`}>
              <rect x={-2 * r} y={-ry * 3} width={4 * r} height={ry * 2 + 2 * ry * L} fill={skin} />
            </g>
            <rect x={-2 * r} y={ry - 2 * ry * low} width={4 * r} height={ry * 3} fill={skin} />
          </g>
        </>
      )}
      {brow && (
        <rect
          x={-r * 0.95}
          y={-r * 0.17}
          width={r * 1.9}
          height={r * 0.36}
          rx={r * 0.17}
          fill={bc}
          transform={`translate(${brow[2] || 0} ${-ry - r * brow[0]}) rotate(${brow[1]})`}
        />
      )}
    </g>
  );
};
export const Grin: React.FC<{x: number; y: number; w: number; h: number; open?: number}> = ({x, y, w, h, open = 1}) => {
  const H = h * open;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={`gr${Math.round(x + y)}`}>
        <path
          d={`M${-w / 2} ${-h * 0.35}Q0 ${h * 0.12} ${w / 2} ${-h * 0.35}Q${w * 0.45} ${H * 0.75} 0 ${H * 0.75}Q${-w * 0.45} ${H * 0.75} ${-w / 2} ${-h * 0.35}Z`}
        />
      </clipPath>
      <g clipPath={`url(#gr${Math.round(x + y)})`}>
        <rect x={-w / 2} y={-h} width={w} height={h * 2} fill="#1c1147" />
        {[-0.36, -0.2, 0.06, 0.24, 0.4].map((q, i) => (
          <rect
            key={i}
            x={q * w - w * 0.045}
            y={-h * 0.5}
            width={w * 0.095}
            height={h * (0.52 + 0.12 * (i % 2))}
            rx={w * 0.02}
            fill={i == 3 ? '#e8c88d' : '#fff0cd'}
          />
        ))}
        <rect x={-w * 0.05} y={H * 0.42} width={w * 0.09} height={h * 0.5} rx={w * 0.02} fill="#fff0cd" />
        <rect x={w * 0.19} y={H * 0.4} width={w * 0.08} height={h * 0.5} rx={w * 0.02} fill="#fff0cd" />
      </g>
    </g>
  );
};
export const Worry: React.FC<{x: number; y: number; w: number; h: number; k?: number}> = ({x, y, w, h, k = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <clipPath id={`wo${Math.round(x + y)}`}>
      <path
        d={`M${-w / 2} ${h * 0.4}Q${-w * 0.3} ${-h * 0.6} 0 ${-h * 0.35 + k}Q${w * 0.3} ${-h * 0.7} ${w / 2} ${h * 0.4}Q${w * 0.2} ${h * 0.15 - k} 0 ${h * 0.45}Q${-w * 0.25} ${h * 0.15} ${-w / 2} ${h * 0.4}Z`}
      />
    </clipPath>
    <g clipPath={`url(#wo${Math.round(x + y)})`}>
      <rect x={-w / 2} y={-h} width={w} height={2 * h} fill="#1c1147" />
      {[-0.32, -0.16, 0.02, 0.2, 0.36].map((q, i) => (
        <rect key={i} x={q * w - w * 0.05} y={-h * 0.75 + (i % 2) * h * 0.1} width={w * 0.1} height={h * 0.6} rx={w * 0.02} fill="#fff0cd" />
      ))}
    </g>
  </g>
);
export const Arc: React.FC<{x: number; y: number; w: number; b: number; s: number; c?: string}> = ({x, y, w, b, s, c = '#8f2440'}) => (
  <path d={`M${x - w / 2} ${y}Q${x} ${y + b} ${x + w / 2} ${y}`} stroke={c} strokeWidth={s} fill="none" strokeLinecap="round" />
);
export const Laugh: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => {
  const id = `la${Math.round(x)}_${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}>
        <path d={`M${-w / 2} 0Q0 ${h * 0.16} ${w / 2} 0Q${w * 0.45} ${h} 0 ${h}Q${-w * 0.45} ${h} ${-w / 2} 0Z`} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-w / 2} y={-h} width={w} height={h * 2.2} fill="#6b1235" />
        <ellipse cy={h * 1.02} rx={w * 0.32} ry={h * 0.42} fill="#ff6a6a" />
        <rect x={-w / 2} y={-h * 0.2} width={w} height={h * 0.42} fill="#fff" />
      </g>
    </g>
  );
};
export const Gritted: React.FC<{x: number; y: number; w: number; h: number; c: string; k?: number}> = ({x, y, w, h, c, k = 0}) => {
  const id = `gt${Math.round(x)}`;
  const d = `M${-w * 0.42} ${-h * 0.35 + k}Q0 ${-h * 0.75} ${w * 0.42} ${-h * 0.35 - k}L${w * 0.5} ${h * 0.5}Q0 ${h * 0.1} ${-w * 0.5} ${h * 0.5}Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <path d={d} stroke={c} strokeWidth={h * 0.28} strokeLinejoin="round" fill={c} />
      <g clipPath={`url(#${id})`}>
        <rect x={-w / 2} y={-h} width={w} height={2 * h} fill="#fff0cd" />
        {[-0.3, -0.15, 0, 0.15, 0.3].map((q) => (
          <rect key={q} x={q * w - w * 0.008} y={-h} width={w * 0.016} height={2 * h} fill="#c9956f" />
        ))}
        <path d={`M${-w / 2} ${h * 0.12}Q0 ${-h * 0.35} ${w / 2} ${h * 0.12}`} stroke="#c9956f" strokeWidth={w * 0.016} fill="none" />
      </g>
    </g>
  );
};
export const Drop: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => (
  <path opacity={o} transform={`translate(${x} ${y}) scale(${r})`} d="M0-1.4C.5-.5 .8 0 .8.4A.8.8 0 0 1-.8.4C-.8 0-.5-.5 0-1.4Z" fill="#bfe6ff" />
);
export const sweat = (t: number, x: number, y: number, r: number, i: number) => {
  const p = (t * 0.8 + i * 0.37) % 1;
  return <Drop key={i} x={x} y={y + p * r * 5} r={r * Math.min(1, p * 5)} o={p > 0.75 ? (1 - p) * 4 : 1} />;
};
