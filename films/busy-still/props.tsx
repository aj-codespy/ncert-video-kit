// Bigger props for the second half: the bus, the bell, the soup trolley, the level gauge, the piston.
import React from 'react';
import {Txt, cl, mix, rnd, sn} from '@kit';
import {CREAM, GOLDY, Guest, LINE, NAVY, RUBY} from './cast';

const st = {stroke: LINE, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
/** the wedding bus, nose to the left. x, y = the ground under its nose; full = how many heads are still inside */
export const Bus: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; broken?: number; open?: number; full?: number}> = ({t, x, y, s = 1, roll = 0, broken = 0, open = 0, full = 1}) => {
  const shake = broken > 0 && broken < 1 ? Math.sin(t * 60) * 7 * (1 - broken) : sn(t, 0.18) * 1.5 * (broken ? 0 : 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={560} cy={4} rx={620} ry={26} fill="#4a5a66" opacity={0.3} />
      <g transform={`translate(0 ${shake}) rotate(${broken * -1.6} 560 -40)`}>
        <path d="M14 -70Q0 -200 40 -330Q56 -392 130 -396H1080Q1130 -396 1130 -346V-70Q1130 -50 1110 -50H40Q18 -50 14 -70Z" fill="url(#vRubyLit)" {...st} />
        <path d="M8 -150H1130V-90Q1130 -50 1100 -50H40Q14 -50 12 -80Z" fill="url(#vCream)" {...st} />
        <path d="M10 -152H1130" stroke={GOLDY} strokeWidth={12} />
        <path d="M46 -190Q54 -300 84 -344H190V-190Z" fill="url(#vGlass)" {...st} />
        <path d="M70 -214L122 -330H150L92 -214Z" fill="#fff" opacity={0.7} />
        {/* the door of the bus */}
        <rect x={214} y={-344} width={104} height={280} rx={8} fill="#5b4238" {...st} />
        <rect x={214} y={-344} width={mix(104, 22, open)} height={280} rx={8} fill="url(#vGlass)" {...st} />
        {/* windows with faces */}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <clipPath id={`bw${i}`}><rect x={346 + i * 152} y={-342} width={132} height={136} rx={16} /></clipPath>
            <rect x={346 + i * 152} y={-342} width={132} height={136} rx={16} fill="#dff4fa" />
            <g clipPath={`url(#bw${i})`}>{full > i / 5 && [0, 1].map((j) => <Guest key={j} t={t} x={380 + i * 152 + j * 62} y={-150 + (j % 2) * 8} h={165} id={120 + i * 2 + j} feel={broken ? 'shock' : 'joy'} look={-0.6} />)}</g>
            <rect x={346 + i * 152} y={-342} width={132} height={136} rx={16} fill="none" {...st} />
          </g>
        ))}
        {/* wedding flowers along the roof */}
        <path d="M60 -388Q180 -330 300 -392T540 -392T780 -392T1020 -392T1126 -380" stroke="#5f9a56" strokeWidth={13} fill="none" />
        {[...Array(24)].map((_, i) => {
          const u = i / 23,
            fx = 66 + u * 1052;
          return (
            <g key={i} transform={`translate(${fx} ${-374 + Math.abs(Math.sin(u * Math.PI * 4.4)) * -14 + 14}) scale(${0.9 + rnd(i) * 0.4})`}>
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 10} cy={Math.sin((a * Math.PI) / 180) * 10} r={9} fill={['#ffb3c4', '#ffd23a', '#fff'][i % 3]} stroke={LINE} strokeWidth={2} />)}
              <circle r={6} fill="#e2952c" />
            </g>
          );
        })}
        <path d="M-6 -118Q-10 -150 22 -150H52Q60 -118 40 -108H10Q-4 -108 -6 -118Z" fill="#fff3b0" {...st} strokeWidth={4} />
        <path transform="translate(-300 0)" d="M640 -122C610 -166 566 -118 640 -74C714 -118 670 -166 640 -122Z" fill={RUBY} {...st} strokeWidth={4} />
        <Txt x={560} y={-82} s={52} c={RUBY}>WEDDING</Txt>
      </g>
      {[180, 900].map((wx) => (
        <g key={wx} transform={`translate(${wx} -52)`}>
          <circle r={64} fill="#3b3338" {...st} />
          <circle r={34} fill="url(#vSteel)" {...st} strokeWidth={4} />
          {[0, 60, 120].map((a) => <path key={a} d="M0 -28V28" stroke={LINE} strokeWidth={5} transform={`rotate(${a + roll})`} />)}
        </g>
      ))}
      {/* it has had enough */}
      {broken > 0 && [...Array(9)].map((_, i) => {
        const q = (t * 0.55 + i / 9) % 1;
        return <circle key={i} cx={20 - q * 90 + rnd(i) * 70} cy={-210 - q * 330} r={(26 + q * 74) * cl(broken * 2)} fill="#fff" stroke="#c9d6de" strokeWidth={3} opacity={(1 - q) * 0.85} />;
      })}
    </g>
  );
};
/** a brass hand bell, held at 0, 0 */
export const Bell: React.FC<{t: number; x: number; y: number; s: number; ring: number}> = ({t, x, y, s, ring}) => {
  const a = Math.sin(t * 21) * 24 * ring;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`}>
      <rect x={-9} y={-16} width={18} height={62} rx={9} fill="#7a4e2c" {...st} strokeWidth={5} />
      <g transform="translate(0 -14) scale(1 -1)">
        <path d="M-16 0Q-24 60 -62 92H62Q24 60 16 0Z" fill="url(#hBrass)" {...st} strokeWidth={5} />
        <rect x={-70} y={88} width={140} height={16} rx={8} fill="url(#vBrass)" {...st} strokeWidth={5} />
        <circle cx={-a * 0.7} cy={114} r={14} fill="url(#vBrass)" {...st} strokeWidth={5} />
      </g>
      {ring > 0 && [-1, 1].map((d) => [0, 1].map((i) => <path key={d + '' + i} d={`M${d * (92 + i * 36)} -110q${d * 22} 34 0 70`} stroke={RUBY} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 24 + i)} />))}
    </g>
  );
};
/** soup, on wheels */
export const Soup: React.FC<{t: number; x: number; y: number; h: number}> = ({t, x, y, h}) => (
  <g transform={`translate(${x} ${y}) scale(${h / 260})`}>
    <ellipse cy={4} rx={170} ry={17} fill="#5a4030" opacity={0.24} />
    {[-120, 120].map((q) => <path key={q} d={`M${q} -20V-140`} stroke={LINE} strokeWidth={14} />)}
    {[-120, 120].map((q) => <path key={q} d={`M${q} -20V-140`} stroke="#f0c14e" strokeWidth={7} />)}
    <rect x={-150} y={-58} width={300} height={16} rx={8} fill="url(#hBrass)" {...st} strokeWidth={4} />
    <rect x={-160} y={-150} width={320} height={20} rx={9} fill="url(#vCream)" {...st} strokeWidth={4} />
    <path d="M-156 -132H156L142 -92Q70 -110 0 -92Q-70 -110 -142 -92Z" fill="#fff" {...st} strokeWidth={4} />
    {[-92, -34, 26, 86].map((q) => <path key={q} d={`M${q - 24} -86H${q + 24}Q${q + 20} -60 ${q} -60T${q - 24} -86Z`} fill="#cfeaf5" {...st} strokeWidth={3.5} />)}
    <path d="M-96 -226Q-104 -154 -56 -150H56Q104 -154 96 -226Z" fill="url(#vSteel)" {...st} strokeWidth={5} />
    <ellipse cy={-226} rx={97} ry={18} fill="#f08a3c" {...st} strokeWidth={5} />
    <path d="M-96 -206q-30 2 -24 26q4 14 26 8M96 -206q30 2 24 26q-4 14 -26 8" fill="none" {...st} />
    <path d="M40 -230L92 -330" stroke={LINE} strokeWidth={13} strokeLinecap="round" />
    <path d="M40 -230L92 -330" stroke="#dfe7ee" strokeWidth={7} strokeLinecap="round" />
    {[0, 1, 2].map((i) => {
      const q = (t / 1.9 + i / 3) % 1;
      return <path key={i} d={`M${-50 + i * 44} ${-250 - q * 90}q16 -18 0 -36t0 -36`} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.95} />;
    })}
    {[-120, 120].map((q) => <circle key={q} cx={q} cy={-14} r={17} fill="#4a3a34" {...st} strokeWidth={4} />)}
  </g>
);
/** a glass tube on the wall that shows how full a room is. mark = the old level */
export const Gauge: React.FC<{x: number; y: number; h: number; v: number; max: number; c: string; name: string; mark?: number; marks?: number[]; s?: number; children?: (Y: (n: number) => number) => any}> = ({x, y, h, v, max, c, name, mark, marks = [], s = 1, children}) => {
  const Y = (n: number) => -(n / max) * h;
  if (s <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-62} y={-h - 24} width={124} height={h + 44} rx={56} fill="url(#hBrass)" stroke={LINE} strokeWidth={5} />
      <rect x={-44} y={-h - 8} width={88} height={h + 12} rx={40} fill="#f3fbff" stroke={LINE} strokeWidth={3} />
      <clipPath id={'g' + name}><rect x={-44} y={-h - 8} width={88} height={h + 12} rx={40} /></clipPath>
      <g clipPath={`url(#g${name})`}>
        <rect x={-44} y={Y(v)} width={88} height={h + 60} fill={c} />
        <ellipse cy={Y(v)} rx={44} ry={8} fill="#fff" opacity={0.5} />
        <rect x={-30} y={-h} width={13} height={h} fill="#fff" opacity={0.4} />
      </g>
      {marks.map((n) => (
        <g key={n}>
          <path d={`M44 ${Y(n)}H66`} stroke={LINE} strokeWidth={6} />
          <Txt x={84} y={Y(n) + 14} s={42} c={LINE} anchor="start">{n}</Txt>
        </g>
      ))}
      {mark !== undefined && <path d={`M-128 ${Y(mark)}H40`} stroke={NAVY} strokeWidth={8} strokeDasharray="5 17" strokeLinecap="round" />}
      <g transform={`translate(0 ${-h - 62})`}>
        <rect x={-name.length * 15 - 22} y={-44} width={name.length * 30 + 44} height={62} rx={24} fill={CREAM} stroke={LINE} strokeWidth={4} />
        <Txt x={0} y={1} s={44} c={c}>{name}</Txt>
      </g>
      {children && children(Y)}
    </g>
  );
};
