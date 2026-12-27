// The painted places with this film's people and props standing in them, and the cuts between shots.
import React from 'react';
import {Glow, Motes, Place, cl, mix, pr, rnd, sn, type View} from '@kit';
import {Clock, INK, Laptop, Mail, Msg, lin, type Mood2} from './cast';

export type T = {t: number};
/** two or more shots in one scene. style: a circle that opens at x, y; a push to the side; or a plain cut */
export type Shot = {a: number; C: () => any; by?: 'iris' | 'push' | 'cut'; x?: number; y?: number; d?: number; c?: string};
export const Shots: React.FC<{t: number; id: string; list: Shot[]}> = ({t, id, list}) => {
  let i = 0;
  list.forEach((s, k) => {
    if (t >= s.a) i = k;
  });
  const s = list[i],
    d = s.d || 0.5,
    p = i === 0 || s.by === 'cut' || !s.by ? 1 : cl((t - s.a) / d);
  if (p >= 1) return <g>{s.C()}</g>;
  if (s.by === 'push') {
    const q = pr(p, 0, 1) * 1920;
    return (
      <g>
        <g transform={`translate(${-q} 0)`}>{list[i - 1].C()}</g>
        <clipPath id={`sh${id}${i}`}>
          <rect width={1920} height={1080} />
        </clipPath>
        <g transform={`translate(${1920 - q} 0)`}>
          <g clipPath={`url(#sh${id}${i})`}>{s.C()}</g>
          <rect x={-10} y={0} width={20} height={1080} fill="#fff" />
        </g>
      </g>
    );
  }
  const r = pr(p, 0, 1) * 2150,
    x = s.x ?? 960,
    y = s.y ?? 540;
  return (
    <g>
      {list[i - 1].C()}
      <clipPath id={`sh${id}${i}`}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
      <g clipPath={`url(#sh${id}${i})`}>{s.C()}</g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={s.c || '#ffffff'} strokeWidth={30 * (1 - p) + 6} />
    </g>
  );
};

/** the kitchen, with its clock. `back` is behind the island, `top` stands on it. Island: back edge 822, front edge about 930 */
export const Kitchen: React.FC<{t: number; v: View; h: number; back?: any; top?: any; ring?: number; still?: number}> = ({t, v, h, back, top, ring, still = 0}) => (
  <g>
    <Place id="kitchen" v={v} d={1}>
      <g opacity={0.5}>
        {[...Array(5)].map((_, i) => (
          <path key={i} d={`M${560 + i * 165} 130L${330 + i * 165} 700h90L${640 + i * 165} 130Z`} fill="#fff" opacity={0.16 + 0.07 * sn(t, 5, i * 0.2)} />
        ))}
      </g>
      <g strokeLinecap="round" stroke={INK} strokeWidth={9}><path d="M372 428l-10 22M432 428l10 22" /></g>
      <Clock x={402} y={398} r={48} h={h} ring={ring} t={t} />
      {/* steam from the kettle, unless everybody holds their breath */}
      <g fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.75}>
        {[0, 1, 2].map((i) => {
          const q = still ? 0.3 + i * 0.2 : (t * 0.4 + i / 3) % 1;
          return <path key={i} d={`M${1868 + i * 10} ${590 - q * 150}q${18 * (still ? 1 : sn(t, 1.7, i * 0.3))} -22 0 -44`} opacity={Math.sin(q * Math.PI)} />;
        })}
      </g>
      <clipPath id="isl">
        <path d="M-200 -300H2200V822H535L350 925H-200Z" />
      </clipPath>
      <g clipPath="url(#isl)">{back}</g>
      {top}
    </Place>
    <Motes t={t} n={22} c="#fff6d8" o={0.6} r={3} vy={still ? 0 : -14} vx={still ? 0 : 12} />
  </g>
);
/** the big laptop, close, in front of the kitchen out of focus */
export const Close: React.FC<{t: number; v: View; children: any; bv?: View}> = ({t, v, bv, children}) => (
  <g>
    <Place id="kitchen_blur" v={bv || {cx: mix(960, v.cx, 0.3), cy: 560, z: 1.12}} d={1} />
    <Motes t={t} n={26} c="#fff3cf" o={0.6} r={4} />
    <g transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>{children}</g>
  </g>
);
export const Sitting: React.FC<{t: number; v: View; children?: any; day?: number}> = ({t, v, children}) => (
  <g>
    <Place id="sitting" v={v} d={1}>
      {[0, 1].map((i) => (
        <path key={i} d={`M${[230, 1470][i]} 760L${[430, 1240][i]} 1078h${[330, -330][i]}L${[450, 1690][i]} 760Z`} fill="#fff" opacity={0.26 + 0.08 * sn(t, 6, i * 0.3)} />
      ))}
      {/* blossom on the wind */}
      {[...Array(14)].map((_, i) => {
        const q = (t * 0.09 + rnd(i)) % 1,
          w = i % 2;
        return <ellipse key={i} cx={[236, 1470][w] + q * 200 + sn(t, 3, rnd(i * 3)) * 12} cy={150 + ((rnd(i * 5) * 500 + q * 420) % 560)} rx={6} ry={4} fill="#ffc4d2" opacity={Math.sin(q * Math.PI)} transform={`rotate(${q * 300} ${[236, 1470][w] + q * 200} 300)`} />;
      })}
      {children}
    </Place>
    <Motes t={t} n={20} c="#fff6d8" o={0.55} r={3} />
  </g>
);
export const Hall: React.FC<{t: number; v: View; children?: any; tick?: number}> = ({t, v, children}) => (
  <g>
    <Place id="switchhall" v={v} d={1}>
      {/* light running along the gold lines of the floor */}
      {[0, 1, 2].map((i) => {
        const q = (t * 0.35 + i / 3) % 1;
        return <ellipse key={i} cx={mix(960, [300, 960, 1600][i], q * q)} cy={mix(860, 1060, q * q)} rx={8 + 80 * q} ry={2 + 9 * q} fill="#ffe28a" opacity={0.65 * Math.sin(q * Math.PI)} />;
      })}
      {children}
    </Place>
    <Motes t={t} n={26} c="#ffffff" o={0.8} r={3.4} />
  </g>
);
export const Library: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="library" v={v} d={1}>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${640 + i * 270} 0L${420 + i * 330} 900h230L${740 + i * 270} 0Z`} fill="#fff" opacity={0.13 + 0.06 * sn(t, 6, i * 0.3)} />
      ))}
      {children}
    </Place>
    <Motes t={t} n={34} c="#fff3c4" o={0.75} r={3.4} />
  </g>
);
/** the gold track inside the wire: q = 0 near us, 1 far away. gives x, y and the size of things there */
const TR: [number, number, number][] = [[945, 1110, 1.12], [1040, 905, 0.6], [1100, 805, 0.34], [1190, 742, 0.17], [1290, 722, 0.08]];
export const track = (q: number): [number, number, number] => {
  const u = cl(q, 0, 0.9999) * 4,
    i = Math.floor(u),
    f = u - i;
  return [0, 1, 2].map((k) => mix(TR[i][k], TR[i + 1][k], f)) as [number, number, number];
};
export const Wire: React.FC<{t: number; v: View; children?: any; still?: boolean}> = ({t, v, children, still}) => (
  <g>
    <Place id="wire" v={v} d={1}>
      {!still &&
        [...Array(7)].map((_, i) => {
          const q = (t * 0.7 + i / 7) % 1,
            k = q * q * q;
          return <ellipse key={i} cx={mix(1310, 950, k)} cy={mix(690, 560, k)} rx={mix(20, 1250, k)} ry={mix(22, 1050, k)} fill="none" stroke="#fff" strokeWidth={2 + 16 * k} opacity={0.4 * Math.sin(q * Math.PI)} />;
        })}
      {children}
    </Place>
    <Motes t={t} n={30} c="#e9fff0" o={0.85} r={4} vx={still ? 6 : 60} vy={still ? -8 : -30} />
  </g>
);
export const Lab: React.FC<{t: number; v: View; spin?: number; faces?: (i: number) => Mood2; children?: any; front?: any; nod?: number}> = ({t, v, spin = 1, children, front}) => (
  <g>
    <Place id="lab" v={v} d={1}>
      {/* the reels turn */}
      {[[108, 428, 27], [170, 428, 27], [252, 444, 20], [297, 444, 20], [1766, 487, 25], [1822, 487, 25]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${t * 80 * spin * (i % 2 ? 1 : 1.2)})`}>
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M0 ${-r * 0.35}L${r * 0.22} ${-r * 0.86}A${r * 0.9} ${r * 0.9} 0 0 0 ${-r * 0.22} ${-r * 0.86}Z`} fill="#33414a" transform={`rotate(${k * 120})`} />
          ))}
        </g>
      ))}
      {[...Array(9)].map((_, i) => (
        <circle key={i} cx={[122, 150, 262, 300, 372, 388, 1786, 1806, 1610][i]} cy={[325, 325, 352, 352, 540, 580, 610, 610, 520][i]} r={5} fill={i % 2 ? '#7ef0a0' : '#ffd84a'} opacity={sn(t, 0.9 + rnd(i), rnd(i * 3)) > 0 ? 0.95 : 0.15} />
      ))}
      {children}
    </Place>
    <Motes t={t} n={20} c="#fff" o={0.6} r={3} />
    {front}
  </g>
);
export const Cities: React.FC<{t: number; v: View; children?: any}> = ({t, v, children}) => (
  <g>
    <Place id="cities" v={v} d={1}>
      {[...Array(16)].map((_, i) => (
        <ellipse key={i} cx={150 + rnd(i) * 350} cy={470 + rnd(i * 3) * 130} rx={16} ry={2} fill="#fff" opacity={0.7 * Math.abs(sn(t, 2 + rnd(i), rnd(i * 7)))} />
      ))}
      {/* snow over the cold city only, birds over the warm ones */}
      {[...Array(30)].map((_, i) => {
        const q = (t * 0.07 * (1 + rnd(i)) + rnd(i * 5)) % 1;
        return <circle key={i} cx={1440 + rnd(i * 3) * 520 + sn(t, 4, rnd(i)) * 12} cy={-40 + q * 1000} r={3 + rnd(i * 7) * 4} fill="#fff" opacity={0.9} />;
      })}
      {[0, 1, 2].map((i) => {
        const x = ((t * 46 + i * 70) % 2300) - 200,
          w = sn(t, 0.5, i * 0.3) * 9;
        return <path key={i} d={`M${x - 18} ${250 + i * 26 - w}Q${x - 6} ${246 + i * 26} ${x} ${256 + i * 26}Q${x + 6} ${246 + i * 26} ${x + 18} ${250 + i * 26 - w}`} stroke={NAVYB} strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
      {children}
    </Place>
  </g>
);
const NAVYB = '#3b5b80';
/** the dining room. `back` stands behind the table; the flowers and candles of the painting stay in front of it */
export const Dining: React.FC<{t: number; v: View; back?: any; top?: any; children?: any}> = ({t, v, back, top, children}) => (
  <g>
    <Place id="dining" v={v} d={1}>
      {children}
      <clipPath id="din">
        <path d="M-200 -200H2200V1300H1980L1788 1066L1606 949H322L128 1066L-60 1300H-200Z" />
      </clipPath>
      <g clipPath="url(#din)">{back}</g>
      {[[783, 1000], [1143, 1000]].map(([x, y], i) => (
        <g key={i}>
          <Glow x={x} y={y - 6} r={70 + 8 * sn(t, 0.7, i * 0.4)} c="#ffcf6a" o={0.8} />
        </g>
      ))}
      {[[960, 190], [765, 183], [1155, 183], [880, 123], [1042, 123], [833, 230], [1090, 230], [903, 272], [1018, 272]].map(([x, y], i) => i > 0 && <Glow key={i} x={x} y={y} r={56 + 5 * sn(t, 1.9, i * 0.2)} c="#ffe39a" o={0.6} />)}
      {top}
    </Place>
    <Motes t={t} n={26} c="#ffe2a0" o={0.8} r={3.6} />
  </g>
);
/** the laptop on the island with the message on it */
export const DeskTop: React.FC<{t: number; id: string; x?: number; y?: number; w?: number; clock: string; msg?: any; flip?: number; dust?: number; over?: any}> = ({t, id, x = 1240, y = 912, w = 400, clock, msg, flip, dust, over}) => (
  <Laptop id={id} x={x} y={y} w={w} flip={flip} dust={dust}>
    <Mail t={t} clock={clock} msg={msg === undefined ? <Msg t={t} /> : msg}>
      {over}
    </Mail>
  </Laptop>
);
