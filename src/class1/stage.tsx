// A painted place with a travelling camera, moving air and things in front. People stand on its floor and stay glued to it.
import React, {useId} from 'react';
import {Clouds, Layer, Motes, Place, Rain, Shimmer, Sparks, Glow, cl, fly, knock, pr, rnd, sn, type View} from '@kit';
import {PLACES} from './cast';
import {changed, list, now, type Track} from './move';
import {World, size} from './pics';

const wrap = (q: number, m: number) => ((q % m) + m) % m;
/** things that fall slowly and turn: leaves, petals, snow, paper */
export const Falling: React.FC<{t: number; kind?: 'leaf' | 'petal' | 'snow' | 'paper'; n?: number; o?: number; seed?: number}> = ({t, kind = 'leaf', n = 14, o = 0.9, seed = 0}) => {
  const C = {leaf: ['#8fc656', '#c8d65a', '#f2c14e'], petal: ['#ff9fbd', '#ffc2d4', '#ffd98a'], snow: ['#ffffff'], paper: ['#ef6a5a', '#ffd23a', '#4c9ed9', '#63b94f', '#b99be8']}[kind];
  return (
    <g opacity={o}>
      {[...Array(n)].map((_, i) => {
        const k = 0.6 + rnd(i * 3.1 + seed) * 0.8,
          y = wrap(rnd(i * 7.7 + seed) * 1200 + t * (kind === 'snow' ? 90 : 66) * k, 1200) - 60,
          x = wrap(rnd(i + seed) * 2000 + t * (kind === 'snow' ? 14 : 34) * k + sn(t, 3.4 + k, rnd(i)) * 46, 2000) - 40,
          c = C[i % C.length];
        return kind === 'snow' ? (
          <circle key={i} cx={x} cy={y} r={4 + 6 * k * rnd(i * 9)} fill={c} opacity={0.9} />
        ) : (
          <g key={i} transform={`translate(${x} ${y}) rotate(${sn(t, 2.6 + k, rnd(i * 5)) * 70 + i * 50}) scale(${k} ${k * (0.45 + 0.55 * Math.abs(sn(t, 2.1, rnd(i * 2))))})`}>
            {kind === 'paper' ? <rect x={-9} y={-7} width={18} height={14} rx={2} fill={c} /> : <path d="M-14 0Q0 -14 15 0Q0 14 -14 0Z" fill={c} />}
          </g>
        );
      })}
    </g>
  );
};
/** birds far away, crossing the sky */
const Birds: React.FC<{t: number; y?: number; n?: number}> = ({t, y = 170, n = 5}) => (
  <g stroke="#4b5b7c" strokeWidth={5} fill="none" strokeLinecap="round">
    {[...Array(n)].map((_, i) => {
      const x = wrap(t * 62 + i * 58 + (i % 2) * 20, 2600) - 300,
        f = sn(t, 0.55, i * 0.23) * 9;
      return <path key={i} d={`M${x - 17} ${y + i * 17 * (i % 2 ? 1 : -1) - f}q9 -7 17 ${f + 2}q8 ${-f - 9} 17 ${-f - 2}`} />;
    })}
  </g>
);
const Butterfly: React.FC<{t: number; i: number}> = ({t, i}) => {
  const x = 960 + Math.sin(t * 0.31 + i * 2.4) * 760 + Math.sin(t * 1.3 + i) * 40,
    y = 560 + Math.sin(t * 0.47 + i * 1.7) * 210 + Math.sin(t * 2.2 + i) * 26,
    f = 0.25 + 0.75 * Math.abs(Math.sin(t * 11 + i)),
    c = ['#ff8fb3', '#6fb7f2', '#ffc93a'][i % 3];
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.cos(t * 0.31 + i * 2.4) * 24}) scale(1.15)`} stroke="#5b2c17" strokeWidth={2.5}>
      {[-1, 1].map((d) => (
        <g key={d} transform={`scale(${d * f} 1)`}>
          <ellipse cx={13} cy={-8} rx={13} ry={11} fill={c} />
          <ellipse cx={10} cy={8} rx={9} ry={8} fill={c} />
        </g>
      ))}
      <path d="M0 -12V12" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
/** sunlight through a window: a soft slanting beam that breathes, with dust in it */
const Sunbeam: React.FC<{t: number}> = ({t}) => (
  <g style={{mixBlendMode: 'soft-light'}}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${1500 + i * 210} -80L${700 + i * 260 + sn(t, 9, i * 0.3) * 40} 1160H${900 + i * 260 + sn(t, 9, i * 0.3) * 40}L${1610 + i * 210} -80Z`} fill="#fff3c4" opacity={0.34 + 0.16 * sn(t, 5 + i, i * 0.4)} />
    ))}
  </g>
);
/** the shade of a cloud or a tree wandering over the ground */
const Shade: React.FC<{t: number; y: number}> = ({t, y}) => (
  <g fill="#2c5a7a" opacity={0.09}>
    {[0, 1].map((i) => <ellipse key={i} cx={wrap(t * 26 + i * 1400, 2900) - 480} cy={y + i * 40} rx={420} ry={60} />)}
  </g>
);
const Air: React.FC<{t: number; kind: string; floor: number}> = ({t, kind, floor}) => {
  if (kind === 'sun') return <g><Sunbeam t={t} /><Motes t={t} n={34} c="#fff6d8" o={0.8} r={4} /></g>;
  if (kind === 'leaves') return <g><Shade t={t} y={floor} /><Falling t={t} /><Butterfly t={t} i={0} /><Butterfly t={t} i={1} /></g>;
  if (kind === 'petals') return <g><Shade t={t} y={floor} /><Falling t={t} kind="petal" n={18} /><Butterfly t={t} i={2} /></g>;
  if (kind === 'birds') return <g><Clouds t={t} y={130} n={3} c="#ffffff" o={0.28} v={26} /><Birds t={t} /><Shade t={t} y={floor} /></g>;
  if (kind === 'party') return <g><Falling t={t} kind="paper" n={26} /></g>;
  if (kind === 'water') return <g><Shimmer t={t} y0={760} y1={1060} n={70} c="#ffffff" o={0.55} /><Butterfly t={t} i={1} /><Birds t={t} y={210} n={3} /></g>;
  if (kind === 'rain') return (
    <g>
      <Rain t={t} n={90} o={0.55} />
      {[...Array(16)].map((_, i) => {
        const q = wrap(t * 1.3 + rnd(i), 1);
        return <ellipse key={i} cx={520 + rnd(i * 3 + Math.floor(t * 1.3 + rnd(i))) * 900} cy={850 + rnd(i * 7 + Math.floor(t * 1.3 + rnd(i))) * 210} rx={8 + 44 * q} ry={2 + 12 * q} fill="none" stroke="#fff" strokeWidth={3} opacity={0.7 * (1 - q)} />;
      })}
    </g>
  );
  if (kind === 'snow') return <Falling t={t} kind="snow" n={70} />;
  if (kind === 'stars') return (
    <g>
      <Glow x={60} y={640} r={420 + 14 * sn(t, 3)} c="#ffd58a" o={0.4} />
      <Sparks t={t} n={7} x={1620} y={60} w={230} h={260} r={12} />
      <Motes t={t} n={22} c="#ffe7b0" o={0.55} r={3} />
    </g>
  );
  if (kind === 'glow') return <g><Birds t={t} y={240} /><Motes t={t} n={46} c="#fff0a8" o={0.9} r={5} /></g>;
  if (kind === 'dream') return <g><Clouds t={t} y={940} n={5} c="#ffffff" o={0.55} v={34} s={1.5} /><Clouds t={t} y={300} n={4} c="#ffffff" o={0.5} v={18} /><Sparks t={t} n={12} x={100} y={80} w={1700} h={620} r={20} c="#ffffff" /></g>;
  return null;
};
/** big soft leaves, flowers or grass close to the camera: they give a picture depth. Use it in `front` */
export const Near: React.FC<{t: number; kind?: 'leaves' | 'flowers' | 'grass'; side?: 'left' | 'right' | 'both'}> = ({t, kind = 'leaves', side = 'both'}) => (
  <g>
    {(side === 'both' ? [-1, 1] : side === 'left' ? [-1] : [1]).map((d) => (
      <g key={d} transform={`translate(${d < 0 ? -60 : 1980} 1120) scale(${-d} 1)`}>
        {[...Array(kind === 'grass' ? 9 : 5)].map((_, i) => {
          const a = (kind === 'grass' ? 2 + i * 7 : 8 + i * 17) + sn(t, 3.6 + i * 0.4, i * 0.2) * 3,
            l = (kind === 'grass' ? 230 : 330) * (0.75 + 0.5 * rnd(i * 3 + d));
          return (
            <g key={i} transform={`rotate(${a})`}>
              <path d={kind === 'grass' ? `M-16 0Q-8 ${-l * 0.6} 10 ${-l}Q16 ${-l * 0.5} 18 0Z` : `M0 0Q${-l * 0.26} ${-l * 0.5} 0 ${-l}Q${l * 0.26} ${-l * 0.5} 0 0Z`} fill={['#4f9a4a', '#67b457', '#3f8a52'][i % 3]} />
              {kind !== 'grass' && <path d={`M0 0V${-l * 0.9}`} stroke="#2f7040" strokeWidth={5} opacity={0.5} />}
              {kind === 'flowers' && i % 2 === 0 && (
                <g transform={`translate(0 ${-l})`}>
                  {[0, 72, 144, 216, 288].map((q) => <ellipse key={q} transform={`rotate(${q})`} cy={-26} rx={19} ry={26} fill={['#ff8fb3', '#ffb347', '#c79bf0'][i % 3]} />)}
                  <circle r={16} fill="#ffe27a" />
                </g>
              )}
            </g>
          );
        })}
      </g>
    ))}
  </g>
);

export type StageProps = {
  t: number;
  /** the painting; [[0, 'night'], [5, 'bedroom']] melts from one into the other */
  place: Track<string>;
  /** the camera: [time, x, y, zoom] stops (zoom 1 to 1.7). Two stops at the same time = a hard cut */
  shots?: [number, number, number, number][];
  /** moments when something heavy lands and the picture shakes */
  knocks?: number | number[];
  /** what moves in the air; every place has its own. 'none', or: sun leaves petals birds party water rain snow stars glow dream */
  air?: string;
  /** people behind the counter or table (kitchen, dining, sweetshop, classroom): the painting covers their legs */
  behind?: React.ReactNode;
  /** things close to the camera, in front of everybody, e.g. <Near t={t} /> */
  front?: React.ReactNode;
  /** 0 = day, 1 = evening: cools and darkens an outdoor picture */
  dusk?: number;
  /** how tall a grown-up is in this picture (children are two thirds of it); 760 if you leave it out, 540 at the pond */
  h?: number;
  /** another floor height than the usual one of this place */
  floor?: number;
  children?: React.ReactNode;
};
/** a view that never leaves the painting */
const inside = (v: View): View => {
  const z = Math.max(1.02, v.z),
    X = 1050 - 960 / z,
    Y = 588 - 540 / z;
  return {z, cx: 960 + cl(v.cx - 960, -X, X), cy: 540 + cl(v.cy - 540, -Y, Y), r: 0};
};
/** everything inside uses one world of 1920 x 1080, the same as the painting: put things where you see them in it */
export const Stage: React.FC<StageProps> = ({t, place, shots, knocks, air, behind, front, dusk = 0, h: tallness, floor, children}) => {
  const key = 'c' + useId().replace(/\W/g, ''),
    id = now(place, t),
    was = changed(place, t),
    p = PLACES[id];
  if (!p) throw new Error(`There is no place called "${id}". The places are: ${Object.keys(PLACES).join(', ')}`);
  size(id);
  let v = fly(t, shots ?? [[0, 960, 540, 1.04], [40, 980, 540, 1.2]]);
  for (const k of list(knocks)) v = knock(v, t, k, 15);
  v = inside(v);
  const melt = was && t - was[0] < 0.9 ? pr(t, was[0], was[0] + 0.9) : 1,
    y = floor ?? p.floor,
    h = tallness ?? p.h ?? 760;
  return (
    <World.Provider value={{h, floor: y}}>
      {melt < 1 && <Place id={was![1]} v={v} d={1} />}
      <Place id={id} v={v} d={1} op={melt} />
      {behind && (
        <g>
          <Layer v={v}>{behind}</Layer>
          {p.counter && (
            <g>
              <clipPath id={key}>
                <path d={p.counter} transform={`translate(960 540) scale(${v.z}) translate(${-v.cx} ${-v.cy})`} />
              </clipPath>
              <g clipPath={`url(#${key})`}>
                <Place id={id} v={v} d={1} />
              </g>
            </g>
          )}
        </g>
      )}
      {dusk > 0 && <rect width={1920} height={1080} fill="#6b74c9" opacity={0.5 * cl(dusk)} style={{mixBlendMode: 'multiply'}} />}
      <Layer v={v}>
        <Air t={t} kind={air ?? p.air} floor={y} />
        {children}
      </Layer>
      {front && <Layer v={v} d={1.3}>{front}</Layer>}
    </World.Provider>
  );
};
