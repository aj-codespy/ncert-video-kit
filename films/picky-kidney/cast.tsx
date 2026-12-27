// The cast, props and sets of this film. People and places are painted (pictures.json); everything that has to move is drawn here.
import React from 'react';
import {Glow, Layer, Pic, Spark, Txt, back, blink, cl, ei, eio, eo, fly, fontFamily, hOf, kf, mix, mixc, pr, rnd, sn, type View} from '@kit';

export const INKY = '#4a2418'; // the warm dark outline of the painted pictures
export const WATER = '#5cc3ee',
  PALE = '#fdf0a6',
  DEEP = '#eab023',
  RED = '#a52a38',
  LILAC = '#a994e6',
  BRASS = '#d9a441';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
type Q = {t: number; x: number; y: number; s?: number; a?: number};

/** colours that shade the round things; put one <Paint/> in every scene */
const Lg: React.FC<{id: string; c: string[]; flat?: boolean}> = ({id, c, flat}) => (
  <linearGradient id={id} x1="0" y1="0" x2={flat ? '1' : '0'} y2={flat ? '0' : '1'}>
    {c.map((q, i) => (
      <stop key={i} offset={i / (c.length - 1)} stopColor={q} />
    ))}
  </linearGradient>
);
const Rg: React.FC<{id: string; c: string[]}> = ({id, c}) => (
  <radialGradient id={id} cx=".36" cy=".28" r=".85">
    {c.map((q, i) => (
      <stop key={i} offset={i / (c.length - 1)} stopColor={q} />
    ))}
  </radialGradient>
);
export const Paint: React.FC = () => (
  <defs>
    <Rg id="gLaddu" c={['#ffe08a', '#f7b02c', '#cf7413']} />
    <Rg id="gSock" c={['#d5dae0', '#a3abb6', '#707987']} />
    <Rg id="gDrop" c={['#e4f8ff', '#7fd3f5', '#2f9ad6']} />
    <Rg id="gCell" c={['#ff9a8a', '#e24a4a', '#a81f2e']} />
    <Rg id="gLilac" c={['#efe6ff', '#b79cf0', '#7c5cc4']} />
    <Rg id="gUrea" c={['#fffde0', '#f8e87a', '#d9bb35']} />
    <Rg id="gAcid" c={['#ffe3a6', '#ff9a3c', '#e2561b']} />
    <Rg id="gSugar" c={['#fff3b8', '#ffcf4a', '#e09a18']} />
    <Rg id="gKid" c={['#e0686c', '#b23343', '#7c1a2b']} />
    <Rg id="gBean" c={['#d9535a', '#9c2233', '#5f0f1f']} />
    <Rg id="gBrain" c={['#ffdbe0', '#f7a9b6', '#dc7c90']} />
    <Lg id="gBrass" c={['#ffe9a8', '#e0a63c', '#92601a']} />
    <Lg id="gCoat" c={['#c43d4b', '#8e1f2f']} />
    <Lg id="gGlass" c={['#ffffff', '#dff4fb', '#bfe4f2']} flat />
    <Lg id="gWave" c={['#d8f6ff', '#6fcdf2', '#2f93d0']} />
    <Lg id="gWater" c={['#9fe0f8', '#4db6e6']} />
    <Lg id="gPee" c={['#fdf0a6', '#f3cf4e']} />
    <Lg id="gPaper" c={['#fffdf4', '#f3e8cf']} />
    <Lg id="gCan" c={['#cdeeff', '#8ed0f0', '#57a9d8']} flat />
    <Lg id="gSalt" c={['#ffffff', '#dfeaf4']} />
    <Lg id="gVes" c={['#ff9d8d', '#df4b4d', '#a9253a']} flat />
    <Lg id="gRobe" c={['#7fc7bd', '#3f8e8a']} />
  </defs>
);

/* ---- camera and shots ---- */
/** a camera pinned to one painting: it can never leave the picture */
export const cam = (t: number, stops: [number, number, number, number][], drift = 1): View => {
  const v = fly(t, stops, drift),
    z = Math.max(1.03, v.z),
    w = 960 / z + 16,
    h = 540 / z + 11;
  return {cx: cl(v.cx, -96 + w, 2016 - w), cy: cl(v.cy, -54 + h, 1134 - h), z, r: v.r};
};
export const World: React.FC<{id: string; v: View; children?: any}> = ({id, v, children}) => (
  <Layer v={v}>
    <Pic id={id} x={-96} y={-54} w={2112} />
    {children}
  </Layer>
);
export type Shot = {a: number; k?: 'cut' | 'iris' | 'push' | 'up' | 'zoom'; x?: number; y?: number; c?: string; C: () => any};
/** plays shots one after another; the old one stays below while the new one comes in */
export const Seq: React.FC<{t: number; id: string; shots: Shot[]}> = ({t, id, shots}) => {
  let i = 0;
  shots.forEach((s, k) => {
    if (t >= s.a) i = k;
  });
  const s = shots[i],
    k = i ? s.k || 'cut' : 'cut',
    d = k === 'iris' ? 0.6 : k === 'cut' ? 0 : 0.5,
    p = d ? cl((t - s.a) / d) : 1;
  if (p >= 1) return s.C();
  const old = shots[i - 1].C();
  if (k === 'iris') {
    const r = eio(p) * 2150;
    return (
      <g>
        {old}
        <clipPath id={id + i}>
          <circle cx={s.x ?? 960} cy={s.y ?? 540} r={r} />
        </clipPath>
        <g clipPath={`url(#${id + i})`}>{s.C()}</g>
        <circle cx={s.x ?? 960} cy={s.y ?? 540} r={r} fill="none" stroke={s.c || '#fff6dc'} strokeWidth={10 + 40 * (1 - p)} />
      </g>
    );
  }
  if (k === 'zoom')
    return (
      <g>
        <g transform={`translate(${s.x ?? 960} ${s.y ?? 540}) scale(${1 + eio(p) * 0.6}) translate(${-(s.x ?? 960)} ${-(s.y ?? 540)})`}>{old}</g>
        <g opacity={cl(p * 1.8 - 0.5)}>{s.C()}</g>
      </g>
    );
  const q = eio(p),
    dx = k === 'push' ? 1920 : 0,
    dy = k === 'up' ? 1080 : 0;
  return (
    <g>
      <g transform={`translate(${-dx * q} ${-dy * q})`}>
        <clipPath id={id + i + 'o'}>
          <rect width={1920} height={1080} />
        </clipPath>
        <g clipPath={`url(#${id + i + 'o'})`}>{old}</g>
      </g>
      <g transform={`translate(${dx * (1 - q)} ${dy * (1 - q)})`}>
        <clipPath id={id + i + 'n'}>
          <rect width={1920} height={1080} />
        </clipPath>
        <g clipPath={`url(#${id + i + 'n'})`}>{s.C()}</g>
      </g>
    </g>
  );
};

/* ---- the people: blank painted faces, features drawn here in the pixels of each picture ---- */
export type Look = 'calm' | 'happy' | 'joy' | 'shock' | 'sly' | 'worry' | 'stern' | 'proud' | 'sleep';
type Who = 'naina' | 'rajma' | 'lata' | 'uncle';
type Head = {w: number; h: number; who: Who; near: [number, number]; far: [number, number]; fw: number; mouth: [number, number]; tilt: number; side: number; nose?: string};
const HEADS: Record<string, Head> = {
  tidy: {w: 836, h: 1217, who: 'naina', near: [566, 150], far: [614, 160], fw: 0.72, mouth: [583, 207], tilt: 12, side: 1, nose: 'M598 158Q616 180 600 185'},
  doubt: {w: 723, h: 1234, who: 'naina', near: [382, 148], far: [430, 158], fw: 0.72, mouth: [399, 205], tilt: 12, side: 1, nose: 'M414 156Q432 178 416 183'},
  shock: {w: 619, h: 1238, who: 'naina', near: [277, 148], far: [339, 148], fw: 1, mouth: [308, 204], tilt: 0, side: 0, nose: 'M301 178Q308 184 315 178'},
  note: {w: 903, h: 1199, who: 'naina', near: [585, 140], far: [630, 140], fw: 0.58, mouth: [606, 193], tilt: 0, side: 1, nose: 'M616 142Q638 166 620 170'},
  proud: {w: 462, h: 1334, who: 'rajma', near: [199, 112], far: [261, 112], fw: 1, mouth: [230, 201], tilt: 0, side: 0},
  present: {w: 773, h: 1244, who: 'rajma', near: [412, 145], far: [464, 150], fw: 0.6, mouth: [405, 223], tilt: 8, side: 1},
  list: {w: 607, h: 1334, who: 'rajma', near: [258, 116], far: [308, 114], fw: 0.62, mouth: [281, 198], tilt: 0, side: 1},
  lever: {w: 746, h: 1263, who: 'rajma', near: [160, 108], far: [205, 100], fw: 0.55, mouth: [197, 184], tilt: -8, side: 1},
  inspect: {w: 646, h: 1265, who: 'lata', near: [232, 146], far: [183, 152], fw: 0.75, mouth: [206, 208], tilt: -7, side: -1, nose: 'M200 156Q182 180 196 184'},
  tea: {w: 635, h: 1209, who: 'lata', near: [279, 155], far: [341, 155], fw: 1, mouth: [310, 211], tilt: 0, side: 0, nose: 'M303 184Q310 190 317 184'},
  uncle: {w: 936, h: 1139, who: 'uncle', near: [682, 160], far: [619, 164], fw: 0.8, mouth: [650, 226], tilt: -6, side: -1},
};
const SKIN: Record<Who, string> = {naina: '#d9935f', rajma: '#e9ab8a', lata: '#dd9d75', uncle: '#c98f6a'};
const BROW: Record<Who, string> = {naina: '#1d1a22', rajma: '#a9a9b2', lata: '#26222a', uncle: '#a9a9b2'};
const EyeP: React.FC<{who: Who; look: Look; f: number; lx: number; ly: number; shut: number; d: number; id: string}> = ({who, look, f, lx, ly, shut, d, id}) => {
  const woman = who === 'naina' || who === 'lata',
    ink = '#3a1a12',
    closed = look === 'sleep' || look === 'joy' || look === 'proud' || shut > 0.55,
    up = look === 'joy' || look === 'proud',
    H = look === 'shock' ? 17 : look === 'stern' || look === 'sly' ? 11 : 13,
    W = (look === 'shock' ? 14 : 12.5) * f,
    raise = look === 'shock' ? 13 : look === 'stern' ? -3 : look === 'sly' ? (d > 0 ? 7 : -2) : look === 'worry' ? 4 : 1,
    slant = look === 'worry' ? -d * 15 : look === 'stern' ? d * 14 : look === 'sly' ? d * 5 : -d * 1 + d * 5;
  return (
    <g>
      {closed ? (
        <path d={up ? `M${-W} 4Q0 ${-H * 0.85} ${W} 4` : `M${-W} -1Q0 ${H * 0.62} ${W} -1`} stroke={ink} strokeWidth={4.6} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <clipPath id={id}>
            <ellipse rx={W} ry={H * (1 - shut)} />
          </clipPath>
          <ellipse rx={W} ry={H * (1 - shut)} fill="#fffdf8" />
          <g clipPath={`url(#${id})`}>
            <ellipse cx={lx * 5 * f} cy={ly * 5} rx={(look === 'shock' ? 6.4 : 8.6) * Math.sqrt(f)} ry={look === 'shock' ? 7 : 9.4} fill="#4a2a1a" />
            <ellipse cx={lx * 5 * f} cy={ly * 5} rx={4.6 * f} ry={5.4} fill="#160b08" />
            <circle cx={lx * 5 * f + 2.6} cy={ly * 5 - 3.6} r={2.6} fill="#fff" />
            {(look === 'stern' || look === 'sly') && <rect x={-W - 2} y={-H - 4} width={W * 2 + 4} height={H * 0.9 + 1} fill={SKIN[who]} />}
          </g>
          <path
            d={look === 'stern' || look === 'sly' ? `M${-W} -3H${W}` : `M${-W - 1} ${-H * 0.2}Q${-W * 0.7} ${-H * 1.08} 0 ${-H * 1.05}Q${W * 0.7} ${-H * 1.08} ${W + 1} ${-H * 0.2}`}
            stroke={ink}
            strokeWidth={woman ? 5 : 3.8}
            fill="none"
            strokeLinecap="round"
          />
          <path d={`M${-W * 0.6} ${H * 0.86}Q0 ${H * 1.12} ${W * 0.6} ${H * 0.86}`} stroke={ink} strokeWidth={1.8} fill="none" opacity={0.6} />
          {woman && <path d={`M${d * W} ${-H * 0.35}l${d * 6} -5M${d * W * 0.8} ${-H * 0.75}l${d * 5} -6`} stroke={ink} strokeWidth={3} strokeLinecap="round" />}
        </g>
      )}
      <path
        transform={`translate(0 ${-26 - raise}) rotate(${slant}) scale(${f} 1)`}
        d={woman ? 'M-17 3Q-2 -8 17 1Q0 -2 -17 3Z' : 'M-18 5Q-4 -10 18 1Q2 3 -18 5Z'}
        fill={BROW[who]}
        stroke={BROW[who]}
        strokeWidth={woman ? 3.4 : 5}
        strokeLinejoin="round"
      />
    </g>
  );
};
/** a person. x, y = the middle of the bottom edge of the picture; k = size (1 = the pixels of the cut-out). Children are drawn on top, in picture pixels */
export const Folk: React.FC<{
  t: number; id: string; x: number; y: number; k: number; look?: Look; lx?: number; ly?: number; flip?: boolean; a?: number; say?: boolean; seed?: number; shade?: boolean; behind?: any; children?: any; glasses?: boolean; op?: number;
}> = ({t, id, x, y, k, look = 'calm', lx, ly = 0, flip, a = 0, say, seed = 0, shade = true, behind, children, glasses, op = 1}) => {
  const h = HEADS[id],
    man = h.who === 'rajma',
    gx = lx ?? h.side * 0.5,
    shut = blink(t, seed + h.w * 0.01),
    ink = '#5b2417',
    br = 1 + 0.0035 * sn(t, 3.4, seed),
    key = `${id}${Math.round(x)}${flip ? 'f' : ''}${seed}`,
    [mx, my] = h.mouth,
    open = say ? 0.35 + 0.65 * Math.abs(sn(t, 0.31, seed)) : 0,
    mw = h.side ? 0.85 : 1;
  return (
    <g opacity={op}>
      {shade && <ellipse cx={x} cy={y - 4} rx={h.w * k * 0.34} ry={h.w * k * 0.045} fill="#3a2040" opacity={0.2} />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * br}) translate(${-h.w / 2} ${-h.h})`}>
        {behind}
        <Pic id={id} x={0} y={0} w={h.w} />
        {id === 'proud' && <path d="M88 505h9v20h-9zM363 505h9v20h-9z" fill="#5c1420" />}
        {id === 'list' && <circle cx={110} cy={478} r={6} fill="#7c1c29" />}
        {!man && h.who !== 'uncle' && look !== 'stern' && [h.near, h.far].map(([ex, ey], i) => <ellipse key={i} cx={ex + (i ? 6 : -8) * (h.side || 1)} cy={ey + 32} rx={13 * (i ? h.fw : 1)} ry={8} fill="#e8604e" opacity={0.28} />)}
        {([[h.near, 1], [h.far, h.fw]] as [[number, number], number][]).map(([[ex, ey], f], i) => {
          const d = h.side ? (i ? h.side : -h.side) : i ? 1 : -1;
          return (
            <g key={i} transform={`translate(${ex} ${ey}) rotate(${h.tilt})`}>
              <EyeP who={h.who} look={look} f={f} lx={gx} ly={ly} shut={shut} d={d} id={`e${key}${i}`} />
              {glasses && (
                <g fill="none" stroke="#c9942c" strokeWidth={5}>
                  <ellipse rx={24 * f + 2} ry={25} fill="#dff4ff" fillOpacity={0.22} />
                  <path d="M-10 -14l8 -6" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}
        {glasses && <path d={`M${h.near[0] - (h.side || 1) * -22} ${h.near[1] - 2}L${h.far[0] - (h.side || 1) * 16} ${h.far[1] - 2}`} stroke="#c9942c" strokeWidth={5} />}
        {h.nose && <path d={h.nose} stroke="#9a5233" strokeWidth={4.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        <g transform={`translate(${mx} ${my}) rotate(${h.tilt}) scale(${mw} 1)`}>
          {look === 'sleep' ? (
            <ellipse rx={6 + 2 * sn(t, 3.4)} ry={5 + 3 * sn(t, 3.4)} fill="#7a2b26" />
          ) : look === 'shock' ? (
            <ellipse cy={3} rx={man ? 9 : 11} ry={(man ? 9 : 14) + 1.5 * sn(t, 0.5)} fill="#7a2b26" stroke={ink} strokeWidth={3} />
          ) : look === 'joy' ? (
            <g>
              <path d="M-20 -5Q0 1 20 -5Q16 20 0 20Q-16 20 -20 -5Z" fill="#8c2f2b" stroke={ink} strokeWidth={3.4} strokeLinejoin="round" />
              <path d="M-16 -2Q0 3 16 -2L14 4Q0 8 -14 4Z" fill="#fff" />
            </g>
          ) : say ? (
            <ellipse cy={2} rx={11} ry={3 + 8 * open} fill="#8c2f2b" stroke={ink} strokeWidth={3} />
          ) : (
            <path
              d={look === 'happy' || look === 'proud' ? 'M-18 -4Q0 13 18 -4' : look === 'worry' ? 'M-15 4Q-8 -5 0 1T15 0' : look === 'stern' ? 'M-13 2Q0 -4 13 2' : look === 'sly' ? 'M-14 3Q4 7 17 -6' : 'M-12 -1Q0 6 12 -1'}
              stroke={ink}
              strokeWidth={4.8}
              fill="none"
              strokeLinecap="round"
            />
          )}
        </g>
        {children}
      </g>
    </g>
  );
};
export const FW = (id: string) => HEADS[id].w;
export const FH = (id: string) => HEADS[id].h;

/* ---- faces for small things, drawn for a body about 24 in radius ---- */
export type Feel = 'go' | 'wait' | 'shock' | 'sleep' | 'joy' | 'stern' | 'smug' | 'sad';
export const Mug: React.FC<{t: number; feel?: Feel; seed?: number; look?: number; ly?: number; y?: number; k?: number}> = ({t, feel = 'wait', seed = 0, look = 0.4, ly = 0, y = 0, k = 1}) => {
  const shut = feel === 'sleep' ? 1 : blink(t, rnd(seed) * 2),
    e = feel === 'shock' ? 1.35 : 1;
  return (
    <g transform={`translate(0 ${y}) scale(${k})`}>
      {[-7.5, 7.5].map((d) =>
        shut > 0.6 || feel === 'joy' ? (
          <path key={d} d={`M${d - 4.4} ${feel === 'joy' ? 0 : -2}q4.4 ${feel === 'joy' ? -6 : 4} 8.8 0`} stroke={INKY} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-2} rx={5.4 * e} ry={6.4 * e} fill="#fff" stroke={INKY} strokeWidth={1.2} />
            <circle cx={d + look * 2.2} cy={-1.4 + ly * 2.6} r={3.1} fill="#2b130c" />
            {(feel === 'smug' || feel === 'stern') && <path d={`M${d - 7} -4.6H${d + 7}`} stroke={INKY} strokeWidth={3} strokeLinecap="round" />}
          </g>
        ),
      )}
      {feel === 'shock' ? (
        <ellipse cy={11} rx={3} ry={4} fill={INKY} />
      ) : feel === 'joy' ? (
        <path d="M-7 6Q0 17 7 6Z" fill="#8c2f2b" stroke={INKY} strokeWidth={1.4} strokeLinejoin="round" />
      ) : (
        <path d={feel === 'go' ? 'M-6 7Q0 13 6 7' : feel === 'sad' ? 'M-6 11Q0 5 6 11' : feel === 'smug' ? 'M-5 9Q2 12 7 6' : 'M-4 9.5H4'} stroke={INKY} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
const Legs: React.FC<{t: number; y: number; go: number; seed?: number; w?: number; l?: number; c?: string}> = ({t, y, go, seed = 0, w = 8, l = 20, c = INKY}) => (
  <g stroke={c} strokeWidth={4.4} strokeLinecap="round" fill="none">
    {[-1, 1].map((d) => {
      const s = Math.sin((t * 2.4 + rnd(seed)) * Math.PI * 2 + (d > 0 ? Math.PI : 0)) * go;
      return <path key={d} d={`M${d * w} ${y}L${d * w + s * 11} ${y + l - Math.max(0, -s) * 6}h7`} />;
    })}
  </g>
);

/* ---- things that float out of the house ---- */
export const Laddu: React.FC<Q & {feel?: Feel; damp?: number; goggles?: boolean; look?: number; legs?: number; sq?: number}> = ({t, x, y, s = 1, a = 0, feel = 'smug', damp = 0, goggles, look = 0.2, legs = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 - sq * 0.18)} ${s * (1 + sq * 0.14)})`}>
    {legs > 0 && <Legs t={t} y={40} go={legs} w={14} l={24} />}
    <circle r={48} fill="url(#gLaddu)" stroke={INKY} strokeWidth={4} />
    {[...Array(46)].map((_, i) => {
      const r = 43 * Math.sqrt(rnd(i * 3.1)),
        g = rnd(i * 7.7) * 6.283;
      return <circle key={i} cx={Math.cos(g) * r} cy={Math.sin(g) * r} r={5 + 2 * rnd(i)} fill={i % 3 ? '#ffcf5c' : '#e2901f'} stroke="#b9660f" strokeWidth={1} opacity={0.62} />;
    })}
    <path d="M-9 -47Q2 -62 13 -46Q2 -40 -9 -47Z" fill="#fff2cf" stroke={INKY} strokeWidth={2.6} />
    <path d="M14 -42q8 -8 13 -1q-5 7 -13 1z" fill="#8fbf5a" stroke={INKY} strokeWidth={2.2} />
    {damp > 0 && <circle r={47} fill="#a85c0c" opacity={0.2 * damp} />}
    <Mug t={t} feel={feel} seed={3} look={look} k={1.7} y={2} />
    {goggles && (
      <g>
        <path d="M-47 -10H47" stroke="#2c6fae" strokeWidth={8} />
        {[-14, 14].map((d) => (
          <g key={d}>
            <circle cx={d} cy={-3} r={15} fill="#bfeaff" fillOpacity={0.45} stroke="#2c6fae" strokeWidth={6} />
            <path d={`M${d - 8} -8l7 -6`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
          </g>
        ))}
      </g>
    )}
    {damp > 0 &&
      [-30, 4, 33].map((d, i) => {
        const p = (t * 0.8 + i * 0.37) % 1;
        return <path key={i} transform={`translate(${d} ${34 + p * p * 60}) scale(${damp * (1 - p * 0.4)})`} d="M0 -11Q9 2 0 8Q-9 2 0 -11Z" fill={WATER} opacity={1 - p} />;
      })}
  </g>
);
export const Sock: React.FC<Q & {feel?: Feel; wave?: boolean; salute?: boolean; look?: number}> = ({t, x, y, s = 1, a = 0, feel = 'go', wave, salute, look = 0.4}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {(wave || salute) && (
      <path
        d={salute ? 'M-34 -12Q-62 -46 -30 -58' : `M-36 -6Q-66 -26 ${-70 + sn(t, 0.55) * 16} -62`}
        stroke={INKY}
        strokeWidth={13}
        fill="none"
      />
    )}
    {(wave || salute) && <path d={salute ? 'M-34 -12Q-62 -46 -30 -58' : `M-36 -6Q-66 -26 ${-70 + sn(t, 0.55) * 16} -62`} stroke="#a3abb6" strokeWidth={7} fill="none" />}
    <path d="M-34 -66H30Q32 -20 40 -2Q52 14 82 18Q98 26 92 46Q86 62 54 62H-6Q-36 60 -38 24Q-40 -20 -34 -66Z" fill="url(#gSock)" stroke={INKY} strokeWidth={4.4} />
    <path d="M-37 -70H33V-46H-37Z" fill="#c4474f" stroke={INKY} strokeWidth={4} />
    <path d="M-25 -69V-47M-13 -69V-47M0 -69V-47M13 -69V-47M24 -69V-47" stroke="#8c2a35" strokeWidth={2.4} />
    <path d="M72 20Q62 36 74 58" stroke="#c4474f" strokeWidth={6} fill="none" />
    <path d="M-28 40l10 9M-14 46l9 8M34 26l9 8" stroke="#6b7482" strokeWidth={3} />
    <g transform="translate(2 -8)">
      <Mug t={t} feel={feel} seed={8} look={look} k={1.6} />
    </g>
  </g>
);
export const KINDS = ['cushion', 'key', 'paper', 'banana', 'book', 'lamp', 'shoe', 'umbrella', 'tin', 'vase', 'letter', 'teacup', 'hat', 'ball'] as const;
export type Kind = (typeof KINDS)[number];
const TINT = ['#e58b6a', '#6fb6a8', '#8aa6dc', '#e9b949', '#b98ad0', '#d9667a'];
/** one of the many things of the house, about 110 wide */
export const Stuff: React.FC<{k: Kind; x: number; y: number; s?: number; a?: number; n?: number}> = ({k, x, y, s = 1, a = 0, n = 0}) => {
  const c = TINT[Math.floor(rnd(n * 3.7 + 1) * 6)];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
      {k === 'cushion' && (
        <>
          <path d="M-52 -46Q0 -34 52 -46Q42 0 52 46Q0 36 -52 46Q-42 0 -52 -46Z" fill={c} />
          <path d="M-40 -34Q0 -24 40 -34M-40 34Q0 26 40 34" stroke="#fff" strokeWidth={4} opacity={0.6} fill="none" />
          <circle r={7} fill="#fff4d8" strokeWidth={3} />
          <path d="M-52 -46l-9 -9M52 -46l9 -9M-52 46l-9 9M52 46l9 9" strokeWidth={7} stroke="#fff4d8" />
        </>
      )}
      {k === 'key' && (
        <>
          <circle cx={-34} r={22} fill="url(#gBrass)" />
          <circle cx={-34} r={9} fill="#fff8e6" />
          <path d="M-12 -6H52V6H46V20H36V6H26V16H16V6H-12Z" fill="url(#gBrass)" />
        </>
      )}
      {k === 'paper' && (
        <>
          <path d="M-38 -10L-24 -34L4 -40L30 -28L40 2L26 30L-4 38L-32 24Z" fill="#fbf7ee" />
          <path d="M-24 -34L-6 -10L4 -40M-6 -10L30 -28M-6 -10L-32 24M-6 -10L14 14L40 2M14 14L-4 38" strokeWidth={2.4} stroke="#b8ab98" fill="none" />
        </>
      )}
      {k === 'banana' && (
        <>
          <path d="M-6 -44L8 -44L10 -14Q44 -8 54 26Q24 26 6 4Q2 34 -14 44Q-26 20 -12 0Q-36 10 -54 4Q-40 -18 -8 -16Z" fill="#ffd84f" />
          <path d="M2 -40V-10M10 -8Q30 0 44 18" stroke="#c99a1d" strokeWidth={3} fill="none" />
        </>
      )}
      {k === 'book' && (
        <>
          <rect x={-46} y={-32} width={92} height={64} rx={6} fill={c} />
          <path d="M-36 22H46V32H-36Q-46 32 -46 26Q-46 22 -36 22Z" fill="#fff8e6" strokeWidth={3} />
          <path d="M-20 -14H22M-20 0H10" stroke="#fff" strokeWidth={5} />
        </>
      )}
      {k === 'lamp' && (
        <>
          <path d="M0 0V44M-22 46H22" strokeWidth={8} stroke="#92601a" />
          <path d="M-22 -46H22L42 4H-42Z" fill="#ffe7a6" />
          <path d="M-30 -14H30" stroke="#e0a63c" strokeWidth={4} />
        </>
      )}
      {k === 'shoe' && (
        <>
          <path d="M-48 -26H-14Q-8 -4 24 0Q52 6 50 26H-48Z" fill={c} />
          <path d="M-50 26H52V34H-50Z" fill="#fff8e6" strokeWidth={3} />
          <path d="M-10 -14l12 -6M-2 -5l12 -6" stroke="#fff" strokeWidth={4} />
        </>
      )}
      {k === 'umbrella' && (
        <>
          <path d="M0 -40V42Q0 54 12 52Q20 50 20 42" fill="none" strokeWidth={6} />
          <path d="M-56 4Q-52 -44 0 -48Q52 -44 56 4Q42 -8 28 4Q14 -8 0 4Q-14 -8 -28 4Q-42 -8 -56 4Z" fill={c} />
        </>
      )}
      {k === 'tin' && (
        <>
          <path d="M-26 -32V32Q0 44 26 32V-32Z" fill="#c8d4dc" />
          <path d="M-26 -14V16Q0 28 26 16V-14Q0 -2 -26 -14Z" fill={c} strokeWidth={3} />
          <ellipse cy={-32} rx={26} ry={9} fill="#eef4f7" />
          <path d="M-20 -36Q-18 -60 14 -52Q26 -46 24 -34" fill="#dfe8ed" strokeWidth={3} />
        </>
      )}
      {k === 'vase' && (
        <>
          <path d="M-8 -16Q-30 -50 -44 -46M2 -16Q4 -54 0 -60M8 -16Q28 -46 42 -44" stroke="#5c9a4e" strokeWidth={5} fill="none" />
          <circle cx={-44} cy={-46} r={10} fill="#f28aa0" />
          <circle cy={-60} r={11} fill="#ffd84f" />
          <circle cx={42} cy={-44} r={10} fill="#f28aa0" />
          <path d="M-18 -20H18L14 -8Q34 10 24 34Q18 46 0 46Q-18 46 -24 34Q-34 10 -14 -8Z" fill={c} />
        </>
      )}
      {k === 'letter' && (
        <>
          <rect x={-44} y={-28} width={88} height={58} rx={4} fill="#fffaf0" />
          <path d="M-44 -26L0 8L44 -26" fill="none" />
          <circle cy={8} r={8} fill="#c4474f" strokeWidth={3} />
        </>
      )}
      {k === 'teacup' && (
        <>
          <path d="M24 -14Q48 -18 42 4Q38 16 20 14" fill="none" strokeWidth={7} />
          <path d="M-32 -20H30Q30 26 0 28Q-32 26 -32 -20Z" fill="#fff" />
          <path d="M-31 -8Q0 0 30 -8" stroke="#6fa8dc" strokeWidth={5} fill="none" />
        </>
      )}
      {k === 'hat' && (
        <>
          <ellipse cy={16} rx={56} ry={13} fill={c} />
          <path d="M-30 14Q-32 -36 0 -34Q32 -36 30 14Q0 24 -30 14Z" fill={c} />
          <path d="M-31 2Q0 12 31 2V12Q0 24 -31 12Z" fill="#fff4d8" strokeWidth={3} />
        </>
      )}
      {k === 'ball' && (
        <>
          <circle r={36} fill="#fff4d8" />
          <path d="M0 -36Q-26 0 0 36Q-46 30 -36 0Q-32 -32 0 -36Z" fill={c} />
          <path d="M0 -36Q26 0 0 36Q46 30 36 0Q32 -32 0 -36Z" fill="#6fb6a8" />
        </>
      )}
    </g>
  );
};
/** the wall clock: h, m as numbers */
export const Clock: React.FC<{x: number; y: number; r: number; m: number}> = ({x, y, r, m}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`} strokeLinecap="round">
    <circle r={112} fill="url(#gBrass)" stroke={INKY} strokeWidth={6} />
    <circle r={92} fill="#fffaf0" stroke={INKY} strokeWidth={4} />
    {[...Array(12)].map((_, i) => (
      <path key={i} d={i % 3 ? 'M0 -82V-74' : 'M0 -82V-66'} transform={`rotate(${i * 30})`} stroke={INKY} strokeWidth={i % 3 ? 5 : 9} />
    ))}
    <path d="M0 10V-46" transform={`rotate(${(m / 720) * 360})`} stroke={INKY} strokeWidth={13} />
    <path d="M0 14V-70" transform={`rotate(${(m / 60) * 360})`} stroke={RED} strokeWidth={8} />
    <circle r={9} fill={INKY} />
  </g>
);

/* ---- the measuring things ---- */
export const Can: React.FC<{x: number; y: number; s?: number; a?: number; full?: number; c?: string; t?: number; legs?: number; feel?: Feel}> = ({x, y, s = 1, a = 0, full = 1, c = '#5cc3ee', t = 0, legs = 0, feel}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {/* bottom edge at y */}
    {legs > 0 && <Legs t={t} y={-6} go={legs} w={26} l={20} seed={x} />}
    <g transform={`translate(0 ${legs > 0 ? -10 : 0})`}>
      <path d="M-28 -150Q-30 -176 0 -176Q32 -176 30 -150" fill="none" stroke={INKY} strokeWidth={20} />
      <path d="M-28 -150Q-30 -176 0 -176Q32 -176 30 -150" fill="none" stroke="#e9f7ff" strokeWidth={11} />
      <path d="M-62 -140Q-62 -154 -48 -154H44Q62 -154 62 -138V-14Q62 0 48 0H-48Q-62 0 -62 -14Z" fill="#eefaff" stroke={INKY} strokeWidth={5} />
      {full > 0 && <path d={`M-57 ${-8 - full * 126}Q-28 ${-14 - full * 126} 0 ${-8 - full * 126}T57 ${-8 - full * 126}V-14Q57 -5 48 -5H-48Q-57 -5 -57 -14Z`} fill={c} opacity={0.9} />}
      <path d="M-46 -132V-24" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.75} />
      <rect x={34} y={-172} width={24} height={20} rx={4} fill={RED} stroke={INKY} strokeWidth={4} />
      <rect x={-34} y={-56} width={74} height={36} rx={8} fill="#fffaf0" stroke={INKY} strokeWidth={3} />
      <Txt x={3} y={-29} s={26} c="#17364a">
        20 L
      </Txt>
      {feel && (
        <g transform="translate(3 -92)">
          <Mug t={t} feel={feel} seed={x} k={1.3} look={0.6} />
        </g>
      )}
    </g>
  </g>
);
export const Jug: React.FC<{x: number; y: number; s?: number; full?: number; t?: number; feel?: Feel}> = ({x, y, s = 1, full = 1, t = 0, feel}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M44 -120Q86 -120 80 -70Q76 -36 46 -34" fill="none" stroke={INKY} strokeWidth={18} />
    <path d="M44 -120Q86 -120 80 -70Q76 -36 46 -34" fill="none" stroke="#e9f7ff" strokeWidth={10} />
    <path d="M-52 -146L-40 0H40L50 -146Z" fill="#f4fcff" fillOpacity={0.85} stroke={INKY} strokeWidth={5} />
    {full > 0 && <path d={`M${-40 - full * 9} ${-5 - full * 108}Q0 ${-13 - full * 108 + 3 * sn(t, 1.4)} ${40 + full * 7} ${-5 - full * 108}L37 -4H-37Z`} fill="#f5d678" />}
    <path d="M-52 -146H50" stroke={INKY} strokeWidth={5} />
    <path d="M-34 -120L-28 -24" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
    <rect x={-26} y={-46} width={56} height={34} rx={8} fill="#fffaf0" stroke={INKY} strokeWidth={3} />
    <Txt x={2} y={-20} s={25} c="#17364a">
      1 L
    </Txt>
    {feel && (
      <g transform="translate(2 -82)">
        <Mug t={t} feel={feel} seed={x} k={1.1} look={0.2} />
      </g>
    )}
  </g>
);
/** the good teacup, its foot at x, y */
export const Cup: React.FC<{t: number; x: number; y: number; s?: number; a?: number; full?: number; c?: string; feel?: Feel; steam?: boolean; saucer?: boolean}> = ({t, x, y, s = 1, a = 0, full = 0, c = '#c98a4a', feel, steam, saucer = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {saucer && <ellipse cy={-4} rx={82} ry={14} fill="#fff" stroke={INKY} strokeWidth={4} />}
    <path d="M52 -74Q98 -82 90 -44Q84 -20 44 -26" fill="none" stroke={INKY} strokeWidth={16} />
    <path d="M52 -74Q98 -82 90 -44Q84 -20 44 -26" fill="none" stroke="#fff" strokeWidth={8} />
    <path d="M-62 -92Q-60 -8 -20 -8H20Q60 -8 62 -92Z" fill="#fffdf8" stroke={INKY} strokeWidth={4.6} />
    <path d="M-58 -62Q0 -46 58 -62" stroke="#5f9fd6" strokeWidth={7} fill="none" />
    <ellipse cy={-92} rx={62} ry={15} fill="#eaf4f8" stroke={INKY} strokeWidth={4.6} />
    {full > 0 && <ellipse cy={-88 + (1 - full) * 8} rx={55 * (0.55 + 0.45 * full)} ry={11 * (0.55 + 0.45 * full)} fill={c} />}
    {feel && (
      <g transform="translate(-4 -36)">
        <Mug t={t} feel={feel} seed={x} k={1.25} />
      </g>
    )}
    {steam &&
      [-22, 4, 28].map((d, i) => (
        <path key={i} d={`M${d} -112q${10 * sn(t, 1.7, i * 0.3)} -18 0 -34t0 -30`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.45 + 0.3 * sn(t, 1.9, i * 0.4)} />
      ))}
  </g>
);
export const Bottle: React.FC<{x: number; y: number; s?: number; a?: number; full: number; c?: string; tag?: string; t?: number; mark?: boolean}> = ({x, y, s = 1, a = 0, full, c = '#f4cf4a', tag, t = 0, mark}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-16 -190V-160Q-44 -146 -44 -116V-10Q-44 0 -34 0H34Q44 0 44 -10V-116Q44 -146 16 -160V-190Z" fill="#f4fcff" fillOpacity={0.8} stroke={INKY} strokeWidth={5} />
    {full > 0 && <path d={`M-39 ${-6 - full * 122}Q-18 ${-12 - full * 122 + 2 * sn(t, 1.5)} 0 ${-6 - full * 122}T39 ${-6 - full * 122}V-10Q39 -5 34 -5H-34Q-39 -5 -39 -10Z`} fill={c} />}
    <path d="M-29 -112V-20" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
    <rect x={-19} y={-204} width={38} height={24} rx={5} fill="#f0d9a8" stroke={INKY} strokeWidth={4} />
    {mark && <path d="M14 -128H40" stroke={RED} strokeWidth={6} strokeLinecap="round" />}
    {tag && (
      <>
        <rect x={-38} y={-76} width={76} height={36} rx={6} fill="#fffaf0" stroke={INKY} strokeWidth={3} />
        <Txt x={0} y={-49} s={tag.length > 3 ? 23 : 26} c="#17364a">
          {tag}
        </Txt>
      </>
    )}
  </g>
);
export const Tumbler: React.FC<{t: number; x: number; y: number; s?: number; dots: number; label?: string; c?: string}> = ({t, x, y, s = 1, dots, label, c = '#bfeaf9'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-74 -190L-58 0H58L74 -190Z" fill="#f4fcff" fillOpacity={0.88} stroke={INKY} strokeWidth={5.5} />
    <path d="M-69 -160Q-34 -170 0 -160T69 -160L55 -5H-55Z" fill={c} />
    {[...Array(dots)].map((_, r) =>
      [-1.5, -0.5, 0.5, 1.5].map((q) => (
        <rect key={r + '-' + q} x={q * 26 - 8} y={-32 - r * 32 + 2.5 * sn(t, 2.4, r * 0.2 + q)} width={16} height={16} rx={3} fill="#fff" stroke="#8296a8" strokeWidth={3} />
      )),
    )}
    <path d="M-56 -150L-46 -26" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />
    {label && (
      <g>
    <rect x={-92} y={18} width={184} height={92} rx={16} fill="#fffaf0" stroke={INKY} strokeWidth={5} />
    <Txt x={0} y={70} s={54} c="#17364a">
      {label}
    </Txt>
    <Txt x={0} y={99} s={23} c="#5a7080">
      mOsm/L
    </Txt>
      </g>
    )}
  </g>
);
/** the glass tank on the roof: its foot at x, y; lv 0..1; the TEA line sits at 0.76 */
export const TEA = 0.76;
export const Tank: React.FC<{t: number; x: number; y: number; s?: number; lv: number; ring?: number; face?: Feel}> = ({t, x, y, s = 1, lv, ring = 0}) => {
  const H = 300,
    yy = (q: number) => -16 - q * H,
    r = ring * 3 * Math.sin(t * 60);
  return (
    <g transform={`translate(${x + r} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-196} y={-14} width={392} height={22} rx={8} fill="url(#gBrass)" stroke={INKY} strokeWidth={5} />
      <rect x={-178} y={-14 - H - 26} width={356} height={H + 26} rx={14} fill="#eefbff" fillOpacity={0.62} stroke={INKY} strokeWidth={5} />
      {lv > 0.003 && (
        <>
          <path d={`M-172 ${yy(lv)}${[...Array(6)].map((_, i) => `q28.7 ${(i % 2 ? 9 : -9) * sn(t, 1.9)} 57.3 0`).join('')}V-26Q172 -17 162 -17H-162Q-172 -17 -172 -26Z`} fill="url(#gWater)" opacity={0.93} />
          {[...Array(7)].map((_, i) => {
            const p = (t * 0.28 + rnd(i * 3)) % 1;
            return <circle key={i} cx={-150 + rnd(i * 5) * 300} cy={mix(-24, yy(lv) + 8, p)} r={4 + 4 * rnd(i)} fill="#fff" opacity={0.55 * (1 - p)} />;
          })}
        </>
      )}
      <path d={`M-156 ${yy(0.94)}V${yy(0.12)}`} stroke="#fff" strokeWidth={12} opacity={0.7} />
      {/* the brass hoops and the gauge */}
      <path d={`M-184 ${yy(1.09)}H184`} stroke={INKY} strokeWidth={18} />
      <path d={`M-184 ${yy(1.09)}H184`} stroke="url(#gBrass)" strokeWidth={10} />
      <path d={`M-184 ${yy(1.09)}H184`} stroke="#e0a63c" strokeWidth={9} />
      <path d={`M70 ${yy(TEA)}H176`} stroke={RED} strokeWidth={7} strokeDasharray="15 12" />
      <g transform={`translate(226 ${yy(TEA)})`}>
        <rect x={-42} y={-24} width={96} height={48} rx={10} fill={RED} stroke={INKY} strokeWidth={4} />
        <Txt x={6} y={12} s={34}>
          TEA
        </Txt>
      </g>
      <path d={`M178 ${yy(lv)}l26 -13v26z`} fill="#fff" stroke={INKY} strokeWidth={4} />
    </g>
  );
};
export const Kettle: React.FC<Q & {boil?: number}> = ({t, x, y, s = 1, boil = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${boil * 3 * Math.sin(t * 38)}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-34 -84Q0 -132 36 -84" fill="none" stroke={INKY} strokeWidth={16} />
    <path d="M-34 -84Q0 -132 36 -84" fill="none" stroke="#5a3a2a" strokeWidth={8} />
    <path d="M44 -46Q72 -50 78 -84L98 -78Q92 -26 48 -14Z" fill="#dce6ec" stroke={INKY} strokeWidth={4.6} />
    <path d="M-58 -6Q-66 -78 0 -80Q66 -78 58 -6Q0 6 -58 -6Z" fill="#e9f0f4" stroke={INKY} strokeWidth={4.6} />
    <path d="M-40 -54Q-44 -34 -40 -20" stroke="#fff" strokeWidth={10} />
    <circle cy={-86} r={9} fill={RED} stroke={INKY} strokeWidth={4} />
    <g transform="translate(0 -38)">
      <Mug t={t} feel={boil > 0.3 ? 'joy' : 'wait'} seed={x} k={1.2} />
    </g>
    {boil > 0.1 && [0, 1, 2].map((i) => {
      const p = (t * 0.9 + i / 3) % 1;
      return <circle key={i} cx={96 + p * 40} cy={-90 - p * 60} r={10 + p * 16} fill="#fff" opacity={0.8 * (1 - p) * boil} />;
    })}
  </g>
);
export const Spoon: React.FC<Q & {full?: boolean}> = ({t, x, y, s = 1, a = 0, full}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M60 -8Q170 -14 280 -20Q300 -16 300 -4Q300 8 280 10Q170 8 60 8Z" fill="#dfe8ee" stroke={INKY} strokeWidth={5} />
    <ellipse rx={78} ry={36} fill="#dfe8ee" stroke={INKY} strokeWidth={5} />
    <ellipse cy={3} rx={64} ry={26} fill={full ? '#f4cf4a' : '#b9c8d2'} />
    {full && <path d={`M-40 ${-4 + 2 * sn(t, 1.6)}Q-10 -14 20 -10`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />}
    <path d="M100 -4Q190 -8 274 -9" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/* ---- papers ---- */
export const LIST = ['laddu', 'salt', 'water'] as const;
/** the short list, its top middle at x, y. p = how far it has unrolled, ticks = how many lines are ticked, uncle = the line in brackets */
export const Sheet: React.FC<{t: number; x: number; y: number; s?: number; a?: number; p?: number; ticks?: number; title?: string; uncle?: boolean; rows?: string[]; w?: number}> = ({t, x, y, s = 1, a = 0, p = 1, ticks = 0, title = 'KEEP', uncle, rows, w = 250}) => {
  const n = rows ? rows.length : 3,
    H = (100 + n * 86 + (uncle ? 50 : 10)) * p,
    cid = `sh${Math.round(x)}${Math.round(y)}${Math.round(s * 100)}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <clipPath id={cid}>
        <rect x={-w / 2 - 8} y={-8} width={w + 16} height={H + 8} />
      </clipPath>
      <path d={`M${-w / 2} 0H${w / 2}V${H}Q${w / 4} ${H - 8} 0 ${H}T${-w / 2} ${H}Z`} fill="url(#gPaper)" stroke={INKY} strokeWidth={4.6} />
      <g clipPath={`url(#${cid})`}>
        {p > 0.2 && (
          <Txt x={0} y={62} s={48} c={RED}>
            {title}
          </Txt>
        )}
        <path d={`M${-w / 2 + 24} 80H${w / 2 - 24}`} stroke={RED} strokeWidth={4} />
        {[...Array(n)].map((_, i) => (
          <g key={i} transform={`translate(${-w / 2 + 62} ${134 + i * 86})`}>
            {rows ? (
              <Txt x={-24} y={12} s={34} c="#4a2418" anchor="start">
                {rows[i]}
              </Txt>
            ) : i === 0 ? (
              <Laddu t={t} x={0} y={0} s={0.62} />
            ) : i === 1 ? (
              <Salt t={t} x={0} y={0} s={1.1} feel="stern" />
            ) : (
              <Dew t={t} x={0} y={4} s={1.15} feel="go" />
            )}
            {!rows && <path d="M52 2H88" stroke="#c9b893" strokeWidth={6} strokeLinecap="round" />}
            {ticks > i && <Tick x={w - 104} y={0} s={cl(ticks - i)} />}
          </g>
        ))}
        {uncle && (
          <Txt x={0} y={110 + n * 86 + 14} s={24} c="#8a6b52">
            (the uncle)
          </Txt>
        )}
      </g>
      {p < 0.99 && <rect x={-w / 2 - 6} y={H - 12} width={w + 12} height={26} rx={13} fill="#f3e8cf" stroke={INKY} strokeWidth={4.6} />}
    </g>
  );
};
export const Tick: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={25} fill="#46a35c" stroke={INKY} strokeWidth={4} />
      <path d="M-11 0L-3 9L12 -9" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
/** the note: a teacup drawn on it */
export const Note: React.FC<Q & {tag?: boolean}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-80 -56H60L80 -36V56H-80Z" fill="url(#gPaper)" stroke={INKY} strokeWidth={5} />
    <path d="M60 -56V-36H80" fill="#e6d6b4" stroke={INKY} strokeWidth={4} />
    <g fill="none" stroke="#2f6fb0" strokeWidth={6}>
      <path d="M-34 -14H22Q20 32 -6 32Q-32 32 -34 -14Z" fill="#dcefff" />
      <path d="M22 -6Q42 -8 38 8Q34 18 18 16M-20 -26q6 -8 0 -16M-2 -26q6 -8 0 -16" />
    </g>
  </g>
);
export const Envelope: React.FC<Q & {feel?: Feel}> = ({t, x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-54} y={-35} width={108} height={70} rx={8} fill="#fff6dd" stroke={INKY} strokeWidth={5} />
    <path d="M-52 -32L0 2L52 -32" fill="#ffe9b0" stroke={INKY} strokeWidth={4} />
    <rect x={-36} y={-6} width={72} height={34} rx={8} fill="#3f8e8a" />
    <Txt x={0} y={20} s={27}>
      ADH
    </Txt>
    <path d={`M54 -10q14 ${-10 + 8 * sn(t, 0.5)} 26 0M54 6q12 ${-6 + 8 * sn(t, 0.5, 0.2)} 20 0`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/* ---- the crowd in the water ---- */
export const Dew: React.FC<Q & {feel?: Feel; seed?: number; legs?: number; look?: number; o?: number; c?: string}> = ({t, x, y, s = 1, a = 0, feel = 'go', seed = 0, legs = 0, look = 0.5, o = 1, c}) => (
  <g transform={`translate(${x} ${y - legs * 5 * Math.abs(Math.sin((t * 2.4 + rnd(seed)) * 6.283))}) rotate(${a}) scale(${s})`} opacity={o}>
    {legs > 0 && <Legs t={t} y={20} go={legs} seed={seed} l={16} />}
    <path d="M0 -36Q8 -18 19 -6A25 25 0 1 1 -19 -6Q-8 -18 0 -36Z" fill={c || 'url(#gDrop)'} stroke="#1f5f8c" strokeWidth={2.8} strokeLinejoin="round" />
    <ellipse cx={-11} cy={1} rx={4} ry={8} fill="#fff" opacity={0.7} transform="rotate(18 -11 1)" />
    <Mug t={t} feel={feel} seed={seed} look={look} y={8} />
  </g>
);
export const Salt: React.FC<Q & {feel?: Feel; seed?: number; legs?: number; look?: number; o?: number}> = ({t, x, y, s = 1, a = 0, feel = 'stern', seed = 0, legs = 0, look = 0.4, o = 1}) => (
  <g transform={`translate(${x} ${y - legs * 5 * Math.abs(Math.sin((t * 2.4 + rnd(seed)) * 6.283))}) rotate(${a}) scale(${s})`} opacity={o} strokeLinejoin="round">
    {legs > 0 && <Legs t={t} y={20} go={legs} seed={seed} l={16} />}
    <path d="M-22 -14L-12 -26H30V14L20 24Z" fill="#c3d5e4" stroke="#5a6f86" strokeWidth={2.8} />
    <rect x={-22} y={-15} width={42} height={39} rx={4} fill="url(#gSalt)" stroke="#5a6f86" strokeWidth={2.8} />
    <path d="M-20 -15L-11 -25H29L20 -15Z" fill="#fff" stroke="#5a6f86" strokeWidth={2.2} />
    <g transform="translate(-1 5)">
      <Mug t={t} feel={feel} seed={seed} look={look} k={0.92} />
    </g>
  </g>
);
export const Sugar: React.FC<Q & {feel?: Feel; seed?: number; ticket?: boolean; o?: number; look?: number}> = ({t, x, y, s = 1, a = 0, feel = 'joy', seed = 0, ticket, o = 1, look = 0.4}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} strokeLinejoin="round">
    <path d="M-14 -26H14L29 0L14 26H-14L-29 0Z" fill="url(#gSugar)" stroke={INKY} strokeWidth={2.8} />
    <path d="M-10 -19H4L-6 -8H-19Z" fill="#fff" opacity={0.65} />
    <Mug t={t} feel={feel} seed={seed} look={look} y={2} />
    {ticket && (
      <g transform="translate(34 -14) rotate(12)">
        <rect x={-6} y={-13} width={32} height={22} rx={3} fill="#fff6dd" stroke={INKY} strokeWidth={2.6} />
        <path d="M3 -13V9" stroke={INKY} strokeWidth={2} strokeDasharray="3 3" />
      </g>
    )}
  </g>
);
export const Urea: React.FC<Q & {feel?: Feel; seed?: number; o?: number}> = ({t, x, y, s = 1, a = 0, feel = 'sleep', seed = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <path d="M-26 6Q-34 -8 -20 -14Q-18 -30 -2 -26Q12 -34 20 -18Q34 -14 28 2Q34 16 18 20Q6 30 -6 22Q-24 26 -26 6Z" fill="url(#gUrea)" stroke="#8a6f14" strokeWidth={2.8} strokeLinejoin="round" />
    <Mug t={t} feel={feel} seed={seed} />
  </g>
);
export const Acid: React.FC<Q & {seed?: number}> = ({t, x, y, s = 1, a = 0, seed = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + 12 * sn(t, 0.7, seed)}) scale(${s})`} strokeLinejoin="round">
    <path d="M0 -36L9 -20L28 -26L22 -8L38 4L20 12L20 30L4 21L-10 34L-15 17L-34 16L-24 1L-34 -15L-15 -17Z" fill="url(#gAcid)" stroke={INKY} strokeWidth={2.8} />
    <Mug t={t} feel="shock" seed={seed} k={0.9} />
  </g>
);
export const Cell: React.FC<Q & {feel?: Feel; seed?: number; sq?: number; look?: number}> = ({t, x, y, s = 1, a = 0, feel = 'go', seed = 0, sq = 0, look = 0.4}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.18)} ${s * (1 - sq * 0.2)})`}>
    <ellipse rx={40} ry={36} fill="url(#gCell)" stroke="#7c1a26" strokeWidth={3.4} />
    <ellipse cy={3} rx={24} ry={20} fill="#c5303d" opacity={0.55} />
    <ellipse cx={-18} cy={-20} rx={10} ry={5} fill="#fff" opacity={0.55} transform="rotate(-28 -18 -20)" />
    <Mug t={t} feel={feel} seed={seed} look={look} k={1.25} y={2} />
  </g>
);
export const Protein: React.FC<Q & {feel?: Feel; paper?: boolean; arm?: number; leg?: number}> = ({t, x, y, s = 1, a = 0, feel = 'wait', paper, arm = 0, leg = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[['M-60 20Q-96 30 ' + (-112 - arm * 60) + ' ' + (20 - arm * 4), arm], ['M-34 70Q-40 100 ' + (-52 - leg * 70) + ' ' + (106 - leg * 14), leg], ['M34 70Q40 96 44 108', 0], ['M62 20Q90 34 100 ' + (paper ? -6 : 44), 0]].map(([d], i) => (
      <g key={i} fill="none">
        <path d={d as string} stroke="#4b3488" strokeWidth={19} />
        <path d={d as string} stroke="#b79cf0" strokeWidth={11} />
      </g>
    ))}
    <path d="M-74 -10Q-84 -62 -34 -66Q-6 -100 34 -72Q84 -70 76 -18Q98 20 62 48Q36 88 -8 72Q-60 80 -68 38Q-90 16 -74 -10Z" fill="url(#gLilac)" stroke="#4b3488" strokeWidth={5} />
    <path d="M-52 -26Q-20 -60 10 -30T56 -30M-56 26Q-26 56 4 36T58 22" stroke="#7c5cc4" strokeWidth={7} fill="none" opacity={0.6} />
    <Mug t={t} feel={feel} seed={5} k={2.1} y={-2} />
    {paper && (
      <g transform="translate(62 30) rotate(-6)">
        <path d="M-56 -36H56V40H-56Z" fill="#fffaf0" stroke={INKY} strokeWidth={4} />
        <path d="M0 -36V40M-46 -22H-10M-46 -8H-10M-46 6H-10M-46 20H-10M12 -22H46M12 14H46M12 26H40" stroke="#9a8b78" strokeWidth={4} />
        <rect x={12} y={-12} width={34} height={18} fill="#cbb9ee" />
      </g>
    )}
  </g>
);

/* ---- the staff ---- */
/** a porter: small, round, red coat, white gloves. Feet at x, y; hands in his own units (0,0 = feet) */
export const Porter: React.FC<Q & {hands?: [[number, number], [number, number]]; feel?: Feel; seed?: number; go?: number; flip?: boolean; look?: number; ly?: number; half?: boolean; children?: any}> = ({t, x, y, s = 1, a = 0, hands = [[-42, -46], [42, -46]], feel = 'wait', seed = 0, go = 0, flip, look = 0.4, ly = 0, half, children}) => {
  const skin = ['#d9935f', '#c98350', '#e2a578', '#b9743f'][Math.floor(rnd(seed * 3.3) * 4)],
    bob = go * 5 * Math.abs(Math.sin((t * 2.4 + rnd(seed)) * 6.283)) + 1.5 * sn(t, 2.1, rnd(seed));
  return (
    <g transform={`translate(${x} ${y - bob * s}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      {!half && <Legs t={t} y={-26} go={go} seed={seed} w={11} l={24} c="#2b2330" />}
      <path d="M-32 -26Q-36 -84 0 -86Q36 -84 32 -26Q0 -16 -32 -26Z" fill="url(#gCoat)" stroke={INKY} strokeWidth={4} />
      <path d="M0 -78V-24" stroke="#5f0f1f" strokeWidth={3} />
      {[-66, -50, -34].map((q) => (
        <circle key={q} cx={7} cy={q} r={3.4} fill="#ffd98a" />
      ))}
      <circle cy={-108} r={30} fill={skin} stroke={INKY} strokeWidth={4} />
      <g transform="translate(3 -104)">
        <Mug t={t} feel={feel} seed={seed} look={look} ly={ly} k={1.15} />
        {rnd(seed * 7.1) > 0.45 && <path d="M0 6Q-6 1 -14 7Q-6 11 0 8Q6 11 14 7Q6 1 0 6Z" fill="#3a2418" />}
      </g>
      <path d="M-22 -130Q-22 -150 0 -150Q22 -150 22 -130Q0 -122 -22 -130Z" fill="url(#gCoat)" stroke={INKY} strokeWidth={4} />
      <path d="M-22 -131Q0 -123 22 -131" stroke="#ffd98a" strokeWidth={5} fill="none" />
      {hands.map(([hx, hy], i) => {
        const sx = i ? 27 : -27;
        return (
          <g key={i}>
            <path d={`M${sx} -70Q${(sx + hx) / 2 + (i ? 12 : -12)} ${(hy - 70) / 2 + 12} ${hx} ${hy}`} stroke={INKY} strokeWidth={19} fill="none" />
            <path d={`M${sx} -70Q${(sx + hx) / 2 + (i ? 12 : -12)} ${(hy - 70) / 2 + 12} ${hx} ${hy}`} stroke="#ab2e3d" strokeWidth={12} fill="none" />
            <circle cx={hx} cy={hy} r={12.5} fill="#fff" stroke={INKY} strokeWidth={3.6} />
          </g>
        );
      })}
      {children}
    </g>
  );
};
/** a round hatch in the wall; its lid swings up. Children are clipped to the hole */
export const Hatch: React.FC<{t: number; x: number; y: number; s?: number; open?: number; id: string; children?: any}> = ({x, y, s = 1, open = 1, id, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <clipPath id={'h' + id}>
      <path d="M-140 -260H140V22Q100 62 0 62Q-100 62 -140 22Z" />
    </clipPath>
    <circle r={72} fill="url(#gBrass)" stroke={INKY} strokeWidth={5} />
    <circle r={58} fill="#7a2f38" stroke={INKY} strokeWidth={4} />
    {open > 0.05 && <g clipPath={`url(#h${id})`}>{children}</g>}
    {open < 0.98 && (
      <g transform={`translate(0 -58) scale(1 ${1 - open}) translate(0 58)`}>
        <circle r={58} fill="#f3b79c" stroke={INKY} strokeWidth={4} />
        <circle r={7} fill="url(#gBrass)" stroke={INKY} strokeWidth={3} />
      </g>
    )}
  </g>
);

/* ---- the machinery ---- */
export const Wheel: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g>
    <path d={`M${x - r * 0.18} ${y}L${x - r * 0.3} ${y + r * 5.4}H${x + r * 0.3}L${x + r * 0.18} ${y}Z`} fill="url(#gBrass)" stroke={INKY} strokeWidth={r * 0.05} />
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`}>
      <circle r={90} fill="none" stroke={INKY} strokeWidth={32} />
      <circle r={90} fill="none" stroke="#d9a441" strokeWidth={22} />
      <path d="M-90 0H90M0 -90V90" stroke={INKY} strokeWidth={24} />
      <path d="M-90 0H90M0 -90V90" stroke="#d9a441" strokeWidth={14} />
      <path d="M-66 -61A90 90 0 0 1 20 -88" stroke="#ffedb8" strokeWidth={7} fill="none" strokeLinecap="round" />
      <circle r={22} fill="#a52a38" stroke={INKY} strokeWidth={6} />
    </g>
  </g>
);

/* ---- the body ---- */
export const KID = 'M20 -76C-40 -82 -63 -32 -60 10C-57 56 -28 84 12 77C42 72 46 46 29 29C14 14 14 -8 29 -21C50 -40 54 -72 20 -76Z';
/** a kidney, 150 high; flip for the right one. tie = its bow tie and moustache */
export const Kidney: React.FC<Q & {flip?: boolean; feel?: Feel; tie?: number; tweezers?: number; seed?: number; look?: number; bare?: boolean}> = ({t, x, y, s = 1, a = 0, flip, feel = 'wait', tie = 0, tweezers = 0, seed = 0, look = 0.4, bare}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M24 2Q50 6 62 26V60" stroke="#6b1220" strokeWidth={15} fill="none" />
    <path d="M24 2Q50 6 62 26V60" stroke="#f0d27a" strokeWidth={8} fill="none" />
    <path d={KID} fill="url(#gKid)" stroke={INKY} strokeWidth={5} />
    <path d="M-42 -30Q-34 -58 -4 -62" stroke="#ffc3bd" strokeWidth={9} fill="none" opacity={0.8} />
    {!bare && (
      <g transform={`translate(-18 -4) scale(${flip ? -1 : 1} 1)`}>
        <Mug t={t} feel={feel} seed={seed} look={look} k={1.35} />
        {tie > 0 && (
          <g transform={`scale(${tie})`}>
            <path d="M0 9Q-9 1 -21 11Q-9 17 0 12Q9 17 21 11Q9 1 0 9Z" fill="#c9c9d2" stroke={INKY} strokeWidth={2.4} />
            <path d="M0 40L-17 30V50ZM0 40L17 30V50Z" fill="#f5e3bd" stroke={INKY} strokeWidth={3} />
            <circle cy={40} r={5} fill="#f5e3bd" stroke={INKY} strokeWidth={2.6} />
          </g>
        )}
      </g>
    )}
    {tweezers > 0 && (
      <g transform={`translate(-66 34) rotate(${-14 + 5 * sn(t, 0.7)}) scale(${tweezers})`}>
        <path d="M6 0Q-14 -4 -22 -22" stroke="#7c1a2b" strokeWidth={9} fill="none" />
        <path d="M-22 -22L-62 -44M-22 -22L-66 -34" stroke={INKY} strokeWidth={8} fill="none" />
        <path d="M-22 -22L-62 -44M-22 -22L-66 -34" stroke="#dfe8ee" strokeWidth={4} fill="none" />
        <circle cx={-22} cy={-22} r={8} fill="#fff" stroke={INKY} strokeWidth={3} />
      </g>
    )}
  </g>
);
/** a sitting person seen from behind, as a lilac glass figure; the waist is at y = 0, the head at about -560 */
export const BackView: React.FC<{t: number; x: number; y: number; s?: number; children?: any}> = ({t, x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path
      d="M-46 -452Q-50 -410 -60 -396Q-150 -372 -190 -330Q-236 -260 -246 -120Q-252 -40 -238 34Q-214 48 -192 30Q-190 -80 -164 -190Q-150 -90 -138 0Q-160 60 -168 128Q0 152 168 128Q160 60 138 0Q150 -90 164 -190Q190 -80 192 30Q214 48 238 34Q252 -40 246 -120Q236 -260 190 -330Q150 -372 60 -396Q50 -410 46 -452Z"
      fill="#d9cdfa"
      stroke="#6a52b0"
      strokeWidth={7}
    />
    <path d="M-152 -326Q-196 -270 -206 -150" stroke="#fff" strokeWidth={13} fill="none" opacity={0.75} />
    <path d="M-84 -470Q-100 -600 0 -606Q100 -600 84 -470Q70 -420 0 -418Q-70 -420 -84 -470Z" fill="#c9baf4" stroke="#6a52b0" strokeWidth={7} />
    <path d="M-52 -560Q-30 -584 6 -584" stroke="#fff" strokeWidth={12} fill="none" opacity={0.75} />
    {/* the spine, the lowest ribs */}
    {[...Array(14)].map((_, i) => (
      <rect key={i} x={-9 - i * 0.35} y={-382 + i * 34} width={18 + i * 0.7} height={22} rx={8} fill="#fbf7ff" stroke="#8f7bd0" strokeWidth={3} />
    ))}
    {[0, 1, 2].map((i) => (
      <g key={i} stroke="#8f7bd0" strokeWidth={7} fill="none" opacity={0.42}>
        <path d={`M-18 ${-286 + i * 44}Q-92 ${-296 + i * 44} -${122 - i * 6} ${-246 + i * 44}`} />
        <path d={`M18 ${-286 + i * 44}Q92 ${-296 + i * 44} ${122 - i * 6} ${-246 + i * 44}`} />
      </g>
    ))}
    {children}
  </g>
);
/** where the kidneys sit in BackView: under the lowest ribs, above the waist, one on each side of the spine */
export const KP: [number, number][] = [[-72, -118], [72, -106]];
export const Brain: React.FC<Q & {feel?: Feel; ly?: number; look?: number; arm?: number}> = ({t, x, y, s = 1, feel = 'wait', look = 0.5, arm = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {/* the dressing gown */}
    <path d="M-52 0Q-64 -70 -34 -92H34Q64 -70 52 0Z" fill="url(#gRobe)" stroke={INKY} strokeWidth={5} />
    <path d="M-16 -92L0 -48L16 -92" fill="#fff6e4" stroke={INKY} strokeWidth={4} />
    <path d="M-50 -36H50" stroke="#ffd98a" strokeWidth={9} />
    <path d="M10 -36l8 26M10 -36l-4 24" stroke="#ffd98a" strokeWidth={6} />
    <path d={`M42 -72Q74 -66 ${84 + arm * 16} ${-58 - arm * 46}`} stroke={INKY} strokeWidth={20} fill="none" />
    <path d={`M42 -72Q74 -66 ${84 + arm * 16} ${-58 - arm * 46}`} stroke="#5aa9a3" strokeWidth={12} fill="none" />
    <circle cx={86 + arm * 16} cy={-60 - arm * 48} r={10} fill="#f7a9b6" stroke={INKY} strokeWidth={4} />
    <path d="M-70 -128Q-92 -160 -66 -184Q-62 -222 -24 -218Q0 -240 26 -218Q64 -220 68 -184Q92 -160 70 -128Q58 -96 0 -96Q-58 -96 -70 -128Z" fill="url(#gBrain)" stroke={INKY} strokeWidth={5} />
    <path d="M0 -226Q-10 -206 2 -192M-46 -200Q-30 -196 -30 -180M46 -202Q30 -198 32 -182M-72 -166Q-56 -170 -50 -158M72 -166Q56 -170 50 -158M-22 -214Q-10 -204 -18 -196M22 -212Q12 -202 20 -194" stroke="#c9667c" strokeWidth={5} fill="none" />
    <g transform="translate(4 -144)">
      <Mug t={t} feel={feel} seed={2} look={look} k={1.7} />
    </g>
  </g>
);
/** the red bean */
export const Bean: React.FC<Q> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d={KID} fill="url(#gBean)" stroke="#3f0a14" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-42 -30Q-34 -58 -4 -62" stroke="#ffb9b4" strokeWidth={10} fill="none" opacity={0.85} strokeLinecap="round" />
    <ellipse cx={20} cy={4} rx={6} ry={17} fill="#fff1e2" stroke="#3f0a14" strokeWidth={3} />
  </g>
);
export const Boat: React.FC<Q & {children?: any}> = ({t, x, y, s = 1, a = 0, children}) => (
  <g transform={`translate(${x} ${y + 4 * sn(t, 1.9)}) rotate(${a + 2 * sn(t, 2.3)}) scale(${s})`} strokeLinejoin="round">
    {children}
    <path d="M-170 -34H170Q150 34 104 40H-104Q-150 34 -170 -34Z" fill="#fffaf0" stroke={INKY} strokeWidth={5} />
    <path d="M-164 -16H164" stroke={RED} strokeWidth={10} />
    <path d="M-190 46q24 -14 48 0t48 0t48 0t48 0t48 0t48 0t48 0t48 0" stroke="#fff" strokeWidth={8} fill="none" opacity={0.85} strokeLinecap="round" />
  </g>
);
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; p: number; tx: number; ty: number; children?: any; id: string}> = ({x, y, w, h, p, tx, ty, children, id}) =>
  p <= 0 ? null : (
    <g>
      {[0.3, 0.55, 0.78].map((q, i) => (
        <circle key={i} cx={mix(tx, x, q * 0.75)} cy={mix(ty, y + h * 0.3, q * 0.8)} r={(10 + i * 9) * p} fill="#fff" stroke={INKY} strokeWidth={5} />
      ))}
      <g transform={`translate(${x} ${y}) scale(${p})`}>
        <path d={`M${-w * 0.42} ${h * 0.3}Q${-w * 0.6} ${h * 0.05} ${-w * 0.45} ${-h * 0.2}Q${-w * 0.42} ${-h * 0.5} ${-w * 0.14} ${-h * 0.46}Q${w * 0.08} ${-h * 0.62} ${w * 0.26} ${-h * 0.44}Q${w * 0.54} ${-h * 0.42} ${w * 0.47} ${-h * 0.08}Q${w * 0.6} ${h * 0.22} ${w * 0.38} ${h * 0.36}Q${w * 0.2} ${h * 0.56} ${-w * 0.02} ${h * 0.45}Q${-w * 0.28} ${h * 0.56} ${-w * 0.42} ${h * 0.3}Z`} fill="#fffdf6" stroke={INKY} strokeWidth={6} />
        <clipPath id={id}>
          <ellipse rx={w * 0.45} ry={h * 0.44} />
        </clipPath>
        <g clipPath={`url(#${id})`}>{children}</g>
      </g>
    </g>
  );

/* ---- water ---- */
/** a wall of water with a foam crest: it fills everything left (or right, dir -1) of x, above floor y */
export const Flood: React.FC<{t: number; x: number; y: number; h: number; dir?: number; back?: number; o?: number}> = ({t, x, y, h, dir = 1, back: bk = 2600, o = 1}) => {
  const top = y - h,
    b = 14 * sn(t, 1.1),
    foam = [...Array(46)].map((_, i) => {
      const crest = i < 24,
        q = crest ? i / 23 : (i - 24) / 21,
        px = crest ? mix(-330, 172, q) : mix(120, 60, q),
        py = crest ? top + 74 - 78 * Math.sin(q * 2.5) + b + 30 * q : mix(y - 12, y + 10, q);
      return [px + (crest ? 0 : (rnd(i) - 0.5) * 190) + 12 * sn(t, 0.7, rnd(i)), py + 9 * sn(t, 0.6, rnd(i * 3)), (crest ? 14 + 26 * q * rnd(i * 7 + 1) + 12 * q : 20 + 26 * rnd(i * 7))];
    });
  return (
    <g transform={`translate(${x} 0) scale(${dir} 1)`} opacity={o}>
      <path
        d={`M${-bk} ${top + 96}${[...Array(12)].map((_, i) => `q${(bk - 340) / 24} ${(i % 2 ? 22 : -22) * sn(t, 1.3)} ${(bk - 340) / 12} 0`).join('')}C-220 ${top + 90 + b} -120 ${top - 6 + b} 30 ${top + b}C130 ${top + 6 + b} 190 ${top + 60 + b} 176 ${top + 132 + b}C140 ${top + 84 + b} 60 ${top + 96 + b} 34 ${top + 170 + b}C-10 ${mix(top, y, 0.6)} 30 ${y - 60} 130 ${y}H${-bk}Z`}
        fill="url(#gWave)"
        stroke="#2a7fb6"
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <g stroke="#fff" fill="none" strokeLinecap="round" opacity={0.5}>
        <path d={`M-60 ${top + 90 + b}Q-60 ${mix(top, y, 0.6)} 40 ${y - 40}M-150 ${top + 120 + b}Q-150 ${mix(top, y, 0.65)} -70 ${y - 40}M-270 ${top + 150 + b}Q-270 ${mix(top, y, 0.7)} -190 ${y - 40}`} strokeWidth={11} />
        <path d={`M-1500 ${top + 190}q200 -30 420 0t420 0M-1200 ${mix(top, y, 0.62)}q200 -30 420 0`} strokeWidth={9} />
      </g>
      {foam.map(([a, c, r], i) => (
        <circle key={i} cx={a} cy={c} r={r + 5} fill="#8fd2f0" />
      ))}
      {foam.map(([a, c, r], i) => (
        <circle key={i} cx={a} cy={c} r={r} fill="#fff" />
      ))}
      {[...Array(14)].map((_, i) => {
        const p = (t * 1.2 + rnd(i * 5)) % 1;
        return <circle key={i} cx={40 + p * (120 + 200 * rnd(i))} cy={top + 20 - 340 * p * (1 - p) * (0.4 + rnd(i * 2 + 1)) + p * p * 160} r={11 * (1 - p) + 3} fill="#e6f8ff" stroke="#6fbfe6" strokeWidth={2.5} />;
      })}
    </g>
  );
};
/** smooth points through a list of stops, each [x, y, size] */
export const track = (p: [number, number, number][]) => {
  const o: [number, number, number][] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)],
      b = p[i],
      c = p[i + 1],
      d = p[Math.min(p.length - 1, i + 2)];
    for (let k = 0; k < 14; k++) {
      const u = k / 14,
        f = (j: number) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u);
      o.push([f(0), f(1), f(2)]);
    }
  }
  o.push(p[p.length - 1]);
  const len = [0];
  for (let i = 1; i < o.length; i++) len.push(len[i - 1] + Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1]));
  const all = len[len.length - 1];
  /** at part q (0..1) of the way: x, y, size, direction in radians */
  const at = (q: number): [number, number, number, number] => {
    const L = cl(q) * all;
    let i = 1;
    while (i < len.length - 1 && len[i] < L) i++;
    const u = (L - len[i - 1]) / (len[i] - len[i - 1] || 1),
      A = o[i - 1],
      B = o[i];
    return [mix(A[0], B[0], u), mix(A[1], B[1], u), mix(A[2], B[2], u), Math.atan2(B[1] - A[1], B[0] - A[0])];
  };
  return {at, all};
};
/** a band along a track, w(q) wide */
export const ribbon = (k: ReturnType<typeof track>, w: (q: number) => number, a = 0, b = 1, n = 260) => {
  const l: string[] = [],
    r: string[] = [];
  for (let i = 0; i <= n; i++) {
    const q = mix(a, b, i / n),
      [x, y, , g] = k.at(q),
      h = w(q) / 2,
      dx = -Math.sin(g) * h,
      dy = Math.cos(g) * h;
    l.push(`${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`);
    r.unshift(`${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)}`);
  }
  return `M${l.join('L')}L${r.join('L')}Z`;
};
/** the stream of the garden, from the villa to the front right corner */
export const RIVER = track([[330, 352, 0.22], [430, 372, 0.25], [600, 402, 0.3], [800, 412, 0.34], [960, 440, 0.4], [1030, 495, 0.46], [930, 575, 0.55], [765, 640, 0.62], [690, 700, 0.7], [745, 765, 0.8], [900, 815, 0.88], [1150, 855, 0.96], [1400, 890, 1.05], [1650, 960, 1.15], [2050, 1100, 1.3]]);
/** the stream of the bend, from the far light to the front */
export const CREEK = track([[1500, 742, 0.2], [1400, 768, 0.3], [1240, 815, 0.48], [1110, 868, 0.66], [1050, 950, 0.86], [960, 1060, 1.1], [860, 1240, 1.4]]);

/* ---- one nephron, drawn large in the painted layers of deep ---- */
export const NEP = track([[574, 112, 1], [612, 104, 1], [648, 66, 1], [696, 78, 1], [700, 128, 1], [664, 164, 1], [688, 208, 1], [746, 200, 1], [784, 240, 1], [790, 400, 1], [790, 620, 1], [790, 860, 1], [806, 930, 1], [860, 962, 1], [914, 930, 1], [930, 860, 1], [930, 620, 1], [930, 400, 1], [930, 210, 1], [958, 150, 1], [1002, 168, 1], [1012, 218, 1], [1056, 236, 1], [1092, 190, 1], [1120, 140, 1], [1176, 150, 1]]);
const near = (x: number, y: number) => {
  let b = 0,
    d = 1e9;
  for (let i = 0; i <= 400; i++) {
    const [a, c] = NEP.at(i / 400),
      e = Math.hypot(a - x, c - y);
    if (e < d) [d, b] = [e, i / 400];
  }
  return b;
};
/** parts of the way along the nephron where things happen */
export const NQ = {down: near(790, 300), turn: near(860, 962), up: near(930, 860), top: near(930, 260), end: 1};
export const DUCTX = 1200;
/** white crystals between the layers: always more and larger at the bottom. g = how far they have grown */
export const Garden: React.FC<{t: number; g: number; smile?: number; urea?: boolean; skip?: (x: number) => boolean}> = ({t, g, smile = 0, urea, skip}) => (
  <g>
    {[...Array(96)].map((_, i) => {
      const d = Math.pow(rnd(i * 3.7 + 2), 0.62),
        y = 470 + d * 590,
        x = 330 + rnd(i * 9.1 + 5) * 1290;
      if (Math.abs(x - 790) < 62 || Math.abs(x - 930) < 62 || Math.abs(x - DUCTX) < 70 || (Math.abs(x - 860) < 70 && y > 890) || skip?.(x)) return null;
      const k = popIn(g, 0.1 + 0.7 * rnd(i * 5.3), 0.3) * (0.32 + 0.95 * d * d);
      if (k <= 0.02) return null;
      const by = y + 3 * sn(t, 3, rnd(i));
      return urea && i % 7 === 3 ? (
        <Urea key={i} t={t} x={x} y={by} s={k * 0.95} seed={i} feel={smile ? 'joy' : 'sleep'} />
      ) : (
        <Salt key={i} t={t} x={x} y={by} s={k} a={(rnd(i * 2.2) - 0.5) * 26} seed={i} feel={smile ? 'joy' : 'stern'} look={x < 1000 ? 0.7 : -0.7} />
      );
    })}
  </g>
);
const inside = (q: number) => (q < NQ.down ? 0.18 : q < NQ.turn ? mix(0.18, 1, (q - NQ.down) / (NQ.turn - NQ.down)) : q < NQ.top ? mix(1, 0.06, (q - NQ.turn) / (NQ.top - NQ.turn)) : 0.05);
/** how much water is left along the way: it leaves on the way down, never on the way up */
const width = (q: number, thin: number) => mix(38, q < NQ.down ? 38 : q < NQ.turn ? mix(38, 20, (q - NQ.down) / (NQ.turn - NQ.down)) : 20, thin);
export const Nephron: React.FC<{t: number; draw?: number; thin?: number; duct?: number; grains?: number; flow?: number; end?: [number, string]}> = ({t, draw = 1, thin = 0, duct = 0, grains = 1, flow = 1, end = [40, WATER]}) => {
  const dl = 180 + duct * 1020,
    dx = (k: number, c: string) => (duct > 0 ? <rect x={DUCTX - k / 2} y={70 - k / 2} width={k} height={dl - 70 + k} rx={k / 2} fill={c} /> : null);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="gDuct" gradientUnits="userSpaceOnUse" x1={0} y1={420} x2={0} y2={1000}>
          <stop offset="0" stopColor={WATER} />
          <stop offset=".55" stopColor={end[1] === WATER ? WATER : '#dceecb'} />
          <stop offset="1" stopColor={end[1]} />
        </linearGradient>
      </defs>
      {dx(80, '#1f6a99')}
      {draw > 0.005 && (
        <>
          <path d={ribbon(NEP, () => 62, 0, draw)} fill="#1f6a99" stroke="#1f6a99" strokeWidth={3} />
          <path d="M604 82Q566 20 508 46Q458 74 470 136Q486 190 548 182Q598 172 604 142Q616 112 604 82Z" fill="#eaf8ff" stroke="#1f6a99" strokeWidth={7} />
        </>
      )}
      {dx(68, '#eaf8ff')}
      {draw > 0.005 && <path d={ribbon(NEP, () => 52, 0, draw)} fill="#eaf8ff" stroke="#eaf8ff" strokeWidth={2} />}
      {duct > 0 && (
        <>
          <path d={`M${DUCTX - 20} 70Q${DUCTX} 50 ${DUCTX + 20} 70V440L${DUCTX + mix(20, end[0] / 2, duct)} ${dl}H${DUCTX - mix(20, end[0] / 2, duct)}L${DUCTX - 20} 440Z`} fill="url(#gDuct)" />
          {[...Array(12)].map((_, i) => {
            const p = (t * 0.16 * flow + i / 12) % 1;
            return 70 + p * 1040 < dl - 20 ? <path key={i} d={`M${DUCTX - 6 + 10 * (i % 2)} ${80 + p * 1040}v30`} stroke="#fff" strokeWidth={5} opacity={0.72} /> : null;
          })}
        </>
      )}
      {draw > 0.005 && (
        <g>
          <path d={ribbon(NEP, (q) => width(q, thin), 0, draw)} fill={WATER} stroke={WATER} strokeWidth={2} />
          {[...Array(44)].map((_, i) => {
            const q = (t * 0.022 * flow + i / 44) % 1;
            if (q > draw - 0.02) return null;
            const [x, y, , g] = NEP.at(q),
              w = width(q, thin) * 0.25 * (i % 2 ? 1 : -1);
            return <path key={i} d="M-10 0H10" transform={`translate(${x - Math.sin(g) * w} ${y + Math.cos(g) * w}) rotate(${(g * 180) / Math.PI})`} stroke="#fff" strokeWidth={5} opacity={0.72} />;
          })}
          {grains > 0 &&
            [...Array(170)].map((_, i) => {
              const q = (t * 0.016 * flow + rnd(i * 4.4)) % 1;
              if (q > draw || rnd(i * 2.9 + 1) > inside(q) * grains) return null;
              const [x, y, , g] = NEP.at(q),
                w = (rnd(i * 8.8) - 0.5) * width(q, thin) * 0.75;
              return <rect key={i} x={-4.5} y={-4.5} width={9} height={9} rx={2} transform={`translate(${x - Math.sin(g) * w} ${y + Math.cos(g) * w}) rotate(${i * 37})`} fill="#fff" stroke="#51708a" strokeWidth={2} />;
            })}
          {/* the knot of red vessels in the cup */}
          {[['#7c1a26', 21], ['#e2555a', 14], ['#ffb3a6', 4]].map(([c, w]) => (
            <path key={c} d="M430 62Q500 52 512 86Q520 112 548 92Q564 74 540 66Q506 64 506 104Q508 140 540 142Q562 138 552 114Q534 100 518 128Q506 156 428 156" stroke={c as string} strokeWidth={w as number} fill="none" />
          ))}
        </g>
      )}
    </g>
  );
};
/** a red vessel that carries things home; flow -1 = upwards */
export const Vessel: React.FC<{t: number; x: number; y0: number; y1: number; w?: number; p?: number; flow?: number; drops?: number}> = ({t, x, y0, y1, w = 54, p = 1, flow = -1, drops = 0}) => {
  const h = (y1 - y0) * p;
  return p <= 0 ? null : (
    <g>
      <rect x={x - w / 2 - 5} y={y1 - h} width={w + 10} height={h} rx={12} fill="#7c1a26" />
      <rect x={x - w / 2} y={y1 - h} width={w} height={h} rx={9} fill="url(#gVes)" />
      <clipPath id={`ves${x}`}>
        <rect x={x - w / 2} y={y1 - h} width={w} height={h} rx={9} />
      </clipPath>
      <g clipPath={`url(#ves${x})`}>
        {[...Array(9)].map((_, i) => {
          const q = (((flow * t * 0.13 + i / 9) % 1) + 1) % 1;
          return i % 3 < 2 - (drops > 0.5 ? 1 : 0) ? <ellipse key={i} cx={x + (i % 2 ? 9 : -9)} cy={mix(y0, y1, q)} rx={11} ry={9} fill="#a81f2e" opacity={0.8} /> : drops > 0 ? <Dew key={i} t={t} x={x + (i % 2 ? 8 : -8)} y={mix(y0, y1, q)} s={0.5} seed={i} /> : null;
        })}
      </g>
    </g>
  );
};

/* ---- the inside of the collecting duct: doors along the painted glass wall ---- */
const VX = 1565,
  VY = 632;
const DS = [1, 0.62, 0.4, 0.27, 0.185];
/** place of door i (0 = nearest): x, y, size. side -1 = left wall, 1 = right wall */
export const doorAt = (i: number, side = -1): [number, number, number] => (side < 0 ? [VX + (330 - VX) * DS[i], VY + (560 - VY) * DS[i], DS[i] * 1.62] : [VX + (2060 - VX) * DS[i], VY + (560 - VY) * DS[i], DS[i] * 1.5]);
export const Door: React.FC<{t: number; x: number; y: number; s: number; open: number; id: string; side?: number; face?: Feel; children?: any}> = ({t, x, y, s, open, id, side = -1, face}) => (
  <g transform={`translate(${x} ${y}) scale(${-side * s} ${s})`} strokeLinejoin="round">
    <clipPath id={'dr' + id}>
      <ellipse rx={66} ry={126} />
    </clipPath>
    <ellipse rx={84} ry={146} fill="url(#gBrass)" stroke={INKY} strokeWidth={6} />
    <ellipse rx={66} ry={126} fill="#f7c9b8" stroke={INKY} strokeWidth={5} />
    <g clipPath={`url(#dr${id})`}>
      <path d="M-80 60Q-30 20 20 56T90 50V140H-80Z" fill="#fff" />
      {[[-30, 74, 1], [22, 88, 1.25], [-6, 40, 0.8]].map(([a, b, k], i) => (
        <Salt key={i} t={t} x={a} y={b} s={k} seed={i + x} feel="joy" />
      ))}
    </g>
    {/* the round lid turns on its left edge */}
    <g transform={`translate(-66 0) scale(${mix(1, -0.42, open)} 1) translate(66 0)`}>
      <ellipse rx={66} ry={126} fill={open > 0.7 ? '#4b9fbb' : '#79c7dd'} stroke={INKY} strokeWidth={5} />
      <ellipse rx={48} ry={102} fill="none" stroke="#e9f8ff" strokeWidth={6} opacity={0.8} />
      <circle cx={42} cy={10} r={11} fill="url(#gBrass)" stroke={INKY} strokeWidth={4} />
      {face && open < 0.4 && (
        <g transform="translate(-6 -30) scale(.85 1.3)">
          <Mug t={t} feel={face} seed={x} k={1.9} />
        </g>
      )}
    </g>
    {open < 0.5 && <path d="M62 -60Q78 0 62 60" stroke="#fff7cf" strokeWidth={7} fill="none" opacity={0.6 + 0.3 * sn(t, 1.4, s)} strokeLinecap="round" />}
  </g>
);
/** the stream on the floor of the duct: w = how full (0..1), c = its colour */
export const Stream: React.FC<{t: number; w: number; c: string}> = ({t, w, c}) => {
  const C = 764,
    H = 292,
    edge = (d: number, k: number) => {
      const pts = [...Array(15)].map((_, i) => {
        const p = (i / 14) ** 1.7;
        return `${(mix(1533, C + d * H * k, p) + d * 9 * p * sn(t, 1.7, i * 0.21)).toFixed(1)} ${mix(702, 1160, p).toFixed(1)}`;
      });
      return pts;
    },
    band = (k: number) => `M${edge(-1, k).join('L')}L${edge(1, k).reverse().join('L')}Z`;
  return (
    <g strokeLinejoin="round">
      <path d={`M1514 702L${C - H} 1160H${C + H}L1552 702Z`} fill="#f4e9d2" />
      <path d={band(Math.max(0.05, w * 0.97))} fill={mixc(c, '#8a5a10', 0.22)} opacity={0.45} transform="translate(0 7)" />
      <path d={band(Math.max(0.04, w * 0.94))} fill={c} />
      <path d={band(Math.max(0.02, w * 0.5))} fill="#fff" opacity={0.2} />
      {[...Array(20)].map((_, i) => {
        const p = ((t * 0.42 + i / 20) % 1) ** 2,
          u = (rnd(i * 3) - 0.5) * 1.5,
          x = mix(1533, C + u * H * w, p),
          y = mix(702, 1160, p),
          k = p * (0.5 + 0.5 * w);
        return <path key={i} d={`M${x} ${y}q${-70 * k} ${20 * k} ${-90 * k} ${64 * k}`} stroke="#fff" strokeWidth={1 + 6 * k} fill="none" opacity={0.62} strokeLinecap="round" />;
      })}
    </g>
  );
};
/** the whole tunnel: open(i) for each of the five pairs of doors */
export const Tunnel: React.FC<{t: number; v: View; open: (i: number, side: number) => number; w: number; c: string; face?: (i: number, side: number) => Feel | undefined; children?: any}> = ({t, v, open, w, c, face, children}) => (
  <World id="duct" v={v}>
    <Stream t={t} w={w} c={c} />
    {[4, 3, 2, 1, 0].map((i) =>
      [-1, 1].map((side) => {
        const [x, y, s] = doorAt(i, side);
        return <Door key={i + '_' + side} t={t} x={x} y={y} s={s * (side > 0 ? 0.92 : 1)} open={open(i, side)} id={`${i}${side}`} side={side} face={face?.(i, side)} />;
      }),
    )}
    {children}
  </World>
);

/* ---- rooms ---- */
/** everything that stood in the salon this morning, always in the same place; keep(i) hides what has gone */
const HOME: [Kind, number, number, number, number][] = [
  ['vase', 52, 762, 0.75, 0], ['book', 610, 372, 0.6, 0], ['tin', 660, 372, 0.6, 0], ['book', 590, 458, 0.62, 88], ['book', 628, 458, 0.62, 92], ['ball', 668, 462, 0.55, 0], ['hat', 616, 544, 0.62, 0], ['vase', 668, 532, 0.62, 0], ['teacup', 600, 622, 0.62, 0], ['letter', 664, 624, 0.6, -6],
  ['lamp', 1270, 368, 0.62, 0], ['tin', 1326, 372, 0.6, 0], ['book', 1262, 458, 0.62, 90], ['book', 1296, 458, 0.62, 86], ['teacup', 1334, 460, 0.6, 0], ['ball', 1270, 540, 0.6, 0], ['book', 1326, 546, 0.62, 0], ['shoe', 1270, 624, 0.62, 0], ['paper', 1330, 624, 0.6, 0],
  ['lamp', 1822, 730, 1.15, 0], ['letter', 1750, 760, 0.5, 0], ['cushion', 1160, 742, 0.72, -10], ['cushion', 1650, 742, 0.72, 12], ['cushion', 760, 930, 0.95, 8], ['umbrella', 540, 900, 0.95, 72], ['shoe', 640, 930, 0.8, -4], ['shoe', 700, 960, 0.8, 6], ['ball', 880, 980, 0.9, 0], ['banana', 1010, 1010, 0.7, 20], ['paper', 1120, 990, 0.7, 0], ['hat', 940, 890, 0.8, -12], ['book', 1480, 985, 0.9, -8], ['key', 1600, 1010, 0.7, 30], ['tin', 1240, 1010, 0.75, 80], ['letter', 1370, 940, 0.7, 10], ['teacup', 1760, 990, 0.8, 0],
];
export const Clutter: React.FC<{t: number; gone?: (x: number, i: number) => number; only?: (y: number) => boolean}> = ({t, gone, only}) => (
  <g>
    {HOME.map(([k, x, y, s, a], i) => {
      if (only && !only(y)) return null;
      const g = gone ? cl(gone(x, i)) : 0;
      if (g >= 1) return null;
      return (
        <g key={i}>
          {y > 850 && <ellipse cx={x} cy={y + 42 * s} rx={56 * s} ry={9 * s} fill="#3a2040" opacity={0.2 * (1 - g)} />}
          <Stuff k={k} x={x + g * 700} y={y - Math.sin(g * Math.PI) * 160 + 20 * g * sn(t, 0.7, rnd(i))} s={s} a={a + g * 500 * (rnd(i) - 0.5)} n={i} />
        </g>
      );
    })}
  </g>
);
/** the salon with its wall clock and the portrait of Aunt Lata; children go in front */
export const Salon: React.FC<{t: number; v: View; m: number; blur?: boolean; eyes?: [number, number]; uncle?: boolean; roll?: number; behind?: any; children?: any}> = ({t, v, m, blur, eyes, uncle, roll, behind, children}) => (
  <World id={blur ? 'salon_blur' : 'salon'} v={v}>
    <g opacity={blur ? 0.75 : 1}>
      <Clock x={1297} y={190} r={62} m={m} />
      <Portrait t={t} x={620} y={190} eyes={eyes} />
    </g>
    {behind}
    {uncle && <Uncle t={t} roll={roll} />}
    {children}
  </World>
);
export const Uncle: React.FC<{t: number; roll?: number}> = ({t, roll = 0}) => (
  <g>
    <Folk t={t} id="uncle" x={1240} y={921 - roll * 6} k={0.42} look="sleep" shade={false} a={roll * -3} />
    {[0, 1, 2].map((i) => {
      const p = (t * 0.3 + i / 3) % 1;
      return (
        <Txt key={i} x={1360 + p * 70 + 12 * sn(t, 1.4, i)} y={450 - p * 110} s={22 + p * 26} c="#5b6fa8" o={Math.sin(p * Math.PI)}>
          z
        </Txt>
      );
    })}
  </g>
);
const Portrait: React.FC<{t: number; x: number; y: number; eyes?: [number, number]}> = ({t, x, y, eyes}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-66} y={-82} width={132} height={164} rx={8} fill="url(#gBrass)" stroke={INKY} strokeWidth={5} />
    <rect x={-52} y={-68} width={104} height={136} fill="#bfe0ea" stroke={INKY} strokeWidth={3} />
    <clipPath id="port">
      <rect x={-52} y={-68} width={104} height={136} />
    </clipPath>
    <g clipPath="url(#port)">
      <Folk t={t} id="inspect" x={26} y={394} k={0.36} look="stern" lx={eyes ? eyes[0] : -0.4} ly={eyes ? eyes[1] : 0.2} glasses shade={false} />
    </g>
  </g>
);
/** the villa from the front, with the grille in the gateway: shut 0..1 */
export const Facade: React.FC<{t: number; v: View; shut?: number; children?: any; inGate?: any}> = ({t, v, shut = 0, children, inGate}) => (
  <World id="facade" v={v}>
    <clipPath id="arch">
      <path d="M828 775V500Q832 366 960 362Q1088 366 1092 500V775Z" />
    </clipPath>
    <g clipPath="url(#arch)">
      {inGate}
      {shut > 0 && (
        <g transform={`translate(0 ${-430 * (1 - shut)})`} stroke={INKY} strokeLinecap="round">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path key={i} d={`M${846 + i * 33} 350V772`} strokeWidth={13} stroke="#8a5a1c" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path key={i} d={`M${846 + i * 33} 350V772`} strokeWidth={7} stroke="#f0c35c" />
          ))}
          {[430, 530, 630, 730].map((q) => (
            <g key={q}>
              <path d={`M826 ${q}H1094`} strokeWidth={13} stroke="#8a5a1c" />
              <path d={`M826 ${q}H1094`} strokeWidth={7} stroke="#f0c35c" />
            </g>
          ))}
        </g>
      )}
    </g>
    {children}
  </World>
);
/** a floating crowd on a track: things ride from part a to part b of the way */
export const Ride: React.FC<{t: number; k: ReturnType<typeof track>; n: number; v: number; s?: number; a?: number; b?: number; spread?: number; seed?: number; draw: (i: number, x: number, y: number, s: number, rot: number) => any}> = ({t, k, n, v, s = 1, a = 0, b = 1, spread = 30, seed = 0, draw}) => {
  const all = [...Array(n)].map((_, i) => {
    const q = mix(a, b, (((i / n + t * v) % 1) + 1) % 1),
      [x, y, z, g] = k.at(q),
      w = (rnd(i * 3.3 + seed) - 0.5) * 2 * spread * z;
    return {i, q, x: x - Math.sin(g) * w, y: y + Math.cos(g) * w * 0.7 + 5 * z * sn(t, 1.6, rnd(i)), z: z * s};
  });
  all.sort((p, q) => p.y - q.y);
  return (
    <g>
      {all.map(({i, x, y, z, q}) => {
        const e = cl(Math.min(q - a, b - q) * 30);
        return <g key={i}>{draw(i, x, y, z * e, 14 * sn(t, 2.1, rnd(i * 5)))}</g>;
      })}
    </g>
  );
};
/** a white line of foam round something that stands or floats in the water */
export const Foam: React.FC<{t: number; x: number; y: number; w: number}> = ({t, x, y, w}) => (
  <g>
    {[...Array(12)].map((_, i) => (
      <circle key={i} cx={x + (i / 11 - 0.5) * w} cy={y + 5 * sn(t, 0.9, i * 0.3)} r={w * (0.035 + 0.025 * rnd(i))} fill="#fff" opacity={0.9} />
    ))}
  </g>
);
export const kfl = (t: number, k: [number, number][]) => kf(t, k, lin);
export {eo, ei, eio, back};
