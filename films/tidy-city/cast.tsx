// The cast, props and sets of "Who Kept a City Clean". People and places are painted (pictures.json); everything else is drawn here so it can act.
import React from 'react';
import {ASIA, Glow, Pic, RIVERS, Txt, back, blink, cl, eio, eo, fontFamily, hOf, makePeople, mapXY, mix, pr, rnd, sc, sn, type Mood, type Person} from '@kit';

export const INK = '#3b1d0e'; // the warm dark outline of the paintings
export const NAVY = '#14213d';
export const BRICK = '#c8643a',
  BRASS = '#e2b048',
  LAPIS = '#2f6fd6',
  SAFFRON = '#f6a21a',
  PLUM = '#7a2a5c',
  IVORY = '#fff6e4',
  VELVET = '#9c2347';
export const lin = (x: number) => x;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** visible between a and b, with a soft pop in and a quick shrink out */
export const live = (t: number, a: number, b = 1e9, d = 0.35) => (t < a || t > b ? 0 : pr(t, a, a + d, back) * (1 - pr(t, b - 0.2, b)));

/* ---------------- people ---------------- */
const tara = {skin: '#c98a5e', brow: '#1d1820', lips: '#8e3b35'};
const painted = {skin: '#d8a27c', brow: '#d8a27c', size: 0.0001, mouth: false}; // Mr Sethi's poses came with painted faces
const PEOPLE = {
  tara_stand: {face: [268, 166, 31], ...tara, size: 1.02},
  tara_point: {face: [522, 150, 27], ...tara, size: 0.98},
  tara_think: {face: [248, 147, 25], ...tara, size: 0.94},
  tara_crouch: {face: [606, 180, 22], ...tara, size: 0.88, tilt: 16},
  sethi_proud: {face: [578, 200, 1], ...painted},
  sethi_worry: {face: [260, 200, 1], ...painted},
  sethi_faint: {face: [300, 200, 1], ...painted},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'tara_stand');

/** a soft lilac shadow on the ground */
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.15} fill="#5a2c58" opacity={o} />
);
/** a person with a shadow and a little life: x,y = between the feet */
export const Actor: React.FC<{t: number; id: Who; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; a?: number; o?: number; seed?: number; sw?: number}> = ({
  t,
  id,
  x,
  y,
  gh,
  mood = 'calm',
  lx = 0,
  ly = 0,
  flip,
  a = 0,
  o = 1,
  seed = 0.3,
  sw,
}) => {
  if (o <= 0) return null;
  const w = sw ?? (id.startsWith('sethi') ? gh * 0.3 : gh * 0.2);
  if (id.startsWith('sethi')) {
    // Mr Sethi's poses came with their faces painted on: draw the picture alone, never a second face over it
    const W = 1 / sc(id, 1),
      H = hOf(id, 1) * W,
      k = gh / (hOf('tara_stand', 1) / sc('tara_stand', 1));
    return (
      <g opacity={cl(o)}>
        <Shade x={x + gh * 0.04} y={y - 4} w={w} />
        <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3.3, seed) * 0.6}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
          <Pic id={id} x={0} y={0} w={W} />
        </g>
      </g>
    );
  }
  return (
    <g opacity={cl(o)}>
      <Shade x={x + gh * 0.04} y={y - 4} w={w} />
      <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} flip={flip} a={a + sn(t, 3.3, seed) * 0.6} seed={seed} />
    </g>
  );
};

/* ---------------- shaded colours, one <Paint/> per scene ---------------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="gBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff1b0" />
      <stop offset=".35" stopColor="#f0c55a" />
      <stop offset="1" stopColor="#b47a1e" />
    </linearGradient>
    <linearGradient id="gBrassH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#b47a1e" />
      <stop offset=".3" stopColor="#ffe9a0" />
      <stop offset=".55" stopColor="#e2b048" />
      <stop offset="1" stopColor="#9c6416" />
    </linearGradient>
    <linearGradient id="gBrickF" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e2814f" />
      <stop offset="1" stopColor="#b2502c" />
    </linearGradient>
    <linearGradient id="gBrickT" x1="0" x2="1" y1="1" y2="0">
      <stop offset="0" stopColor="#f3a06c" />
      <stop offset="1" stopColor="#ffc89a" />
    </linearGradient>
    <linearGradient id="gBrickS" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#a8462a" />
      <stop offset="1" stopColor="#8a3820" />
    </linearGradient>
    <linearGradient id="gParch" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff4d8" />
      <stop offset=".6" stopColor="#f6e2b4" />
      <stop offset="1" stopColor="#e8c88a" />
    </linearGradient>
    <linearGradient id="gStone" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fbf3e2" />
      <stop offset=".55" stopColor="#e3d3b4" />
      <stop offset="1" stopColor="#b9a17c" />
    </linearGradient>
    <linearGradient id="gChert" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#f2e6cf" />
      <stop offset=".5" stopColor="#d2bd98" />
      <stop offset="1" stopColor="#a08463" />
    </linearGradient>
    <linearGradient id="gChertS" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#a8906c" />
      <stop offset="1" stopColor="#7e6648" />
    </linearGradient>
    <radialGradient id="gVelvet" cx=".4" cy=".3" r=".9">
      <stop offset="0" stopColor="#e05478" />
      <stop offset=".5" stopColor="#b52a55" />
      <stop offset="1" stopColor="#6e1434" />
    </radialGradient>
    <radialGradient id="gGold" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#fff6b8" />
      <stop offset=".45" stopColor="#ffd23a" />
      <stop offset="1" stopColor="#d98a0c" />
    </radialGradient>
    <radialGradient id="gClay" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#f4a873" />
      <stop offset=".55" stopColor="#d06b3c" />
      <stop offset="1" stopColor="#8e3a1e" />
    </radialGradient>
    <radialGradient id="gLapis" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#9cc6ff" />
      <stop offset=".5" stopColor="#3d7fe0" />
      <stop offset="1" stopColor="#1b3f8f" />
    </radialGradient>
    <radialGradient id="gCarn" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffb08a" />
      <stop offset=".5" stopColor="#e2552e" />
      <stop offset="1" stopColor="#8e2410" />
    </radialGradient>
    <linearGradient id="gWater" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#bfe6ff" />
      <stop offset="1" stopColor="#4f9be8" />
    </linearGradient>
    <linearGradient id="gEarth" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e7b47c" />
      <stop offset="1" stopColor="#c98a52" />
    </linearGradient>
    <linearGradient id="gCard" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset="1" stopColor="#f3e6c8" />
    </linearGradient>
  </defs>
);

/* ---------------- light ---------------- */
/** a museum spotlight from above: top at (x, y0), pool on the target at (tx, ty) with half-width w */
export const Spot: React.FC<{t: number; x: number; y0: number; tx: number; ty: number; w: number; on: number; id?: string}> = ({t, x, y0, tx, ty, w, on, id = 'sp'}) => {
  if (on <= 0) return null;
  const top = 46;
  return (
    <g opacity={on} style={{mixBlendMode: 'screen'}}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x} y1={y0} x2={tx} y2={ty}>
          <stop offset="0" stopColor="#fff7d0" stopOpacity=".95" />
          <stop offset=".6" stopColor="#ffe59a" stopOpacity=".45" />
          <stop offset="1" stopColor="#ffd77a" stopOpacity=".22" />
        </linearGradient>
      </defs>
      <path d={`M${x - top} ${y0}L${x + top} ${y0}L${tx + w} ${ty}L${tx - w} ${ty}Z`} fill={`url(#${id})`} opacity={0.75 + 0.05 * sn(t, 0.9)} />
      <ellipse cx={tx} cy={ty} rx={w * 1.05} ry={w * 0.2} fill="#fff1b8" opacity={0.22} />
      <Glow x={x} y={y0 + 20} r={150} c="#fff4c8" />
      {[...Array(16)].map((_, i) => {
        const q = (rnd(i) + t * 0.03 * (0.5 + rnd(i * 3))) % 1,
          yy = mix(y0 + 40, ty - 20, q),
          half = mix(top, w, q) * 0.85;
        return <circle key={i} cx={mix(x, tx, q) + (rnd(i * 7) - 0.5) * 2 * half + sn(t, 3 + rnd(i) * 3, i) * 10} cy={yy} r={2 + rnd(i * 5) * 3} fill="#fff" opacity={0.35 + 0.5 * Math.abs(sn(t, 2.2, rnd(i * 9)))} />;
      })}
    </g>
  );
};

/* ---------------- museum props ---------------- */
/** brass posts with a velvet rope between them; posts at the given x, standing on y */
export const Ropes: React.FC<{t: number; xs: number[]; y: number; h?: number; p?: number}> = ({t, xs, y, h = 150, p = 1}) => (
  <g>
    {xs.slice(1).map((x, i) => {
      const a = xs[i],
        sag = 46 + sn(t, 2.6, i * 0.3) * 4;
      return <path key={i} d={`M${a} ${y - h + 18}Q${(a + x) / 2} ${y - h + 18 + sag * 2} ${x} ${y - h + 18}`} stroke={VELVET} strokeWidth={12} fill="none" strokeLinecap="round" opacity={cl(p * 2 - 1)} />;
    })}
    {xs.map((x, i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${pr(p, i * 0.1, i * 0.1 + 0.5, back)})`} stroke={INK} strokeWidth={3}>
        <ellipse cy={-6} rx={30} ry={9} fill="url(#gBrass)" />
        <rect x={-6} y={-h} width={12} height={h - 6} fill="url(#gBrassH)" />
        <circle cy={-h} r={13} fill="url(#gBrass)" />
      </g>
    ))}
  </g>
);
/** the brass sign on its stand; x,y = foot; rows of text; `plate` 0..1 slides out the small plate underneath */
export const BrassSign: React.FC<{t: number; x: number; y: number; s?: number; up?: number; plate?: number; lines?: string[]; shown?: number}> = ({
  t,
  x,
  y,
  s = 1,
  up = 1,
  plate = 0,
  lines = [],
  shown = 0,
}) => {
  if (up <= 0) return null;
  const W = 360,
    H = 170,
    pole = 260;
  const PH = 64 + 62 * lines.length;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>
      <ellipse cx={0} cy={0} rx={70} ry={16} fill="#5a2c58" opacity={0.3} stroke="none" />
      <g transform={`translate(0 ${(1 - up) * 300})`}>
        <ellipse cy={-6} rx={56} ry={14} fill="url(#gBrass)" />
        <rect x={-8} y={-pole} width={16} height={pole - 8} fill="url(#gBrassH)" />
        {/* the plate underneath, which slides down out of the sign */}
        {plate > 0 && (
          <g transform={`translate(0 ${-pole - 30 + plate * (PH + 26)})`}>
            <rect x={-W / 2 + 8} y={-PH} width={W - 16} height={PH} rx={10} fill="url(#gCard)" />
            <rect x={-W / 2 + 18} y={-PH + 10} width={W - 36} height={PH - 20} rx={6} fill="none" stroke={BRASS} strokeWidth={3} />
            {lines.map((l, i) => (
              <g key={i} opacity={cl(shown - i)} transform={`translate(0 ${(1 - cl(shown - i)) * 10})`}>
                <text x={0} y={-PH + 70 + i * 62} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={38} fill={PLUM} stroke="none">
                  {l}
                </text>
              </g>
            ))}
          </g>
        )}
        <g transform={`translate(0 ${-pole - H / 2}) rotate(${sn(t, 4.4) * 0.6})`}>
          <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={16} fill="url(#gBrass)" />
          <rect x={-W / 2 + 12} y={-H / 2 + 12} width={W - 24} height={H - 24} rx={10} fill="none" stroke="#a06a18" strokeWidth={3} />
          <path d={`M${-W / 2 + 30} ${-H / 2 + 22}L${-W / 2 + 120} ${-H / 2 + 22}`} stroke="#fffbe0" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
          <text x={0} y={-6} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={62} fill="#4a2a08" stroke="none">
            THE KING
          </text>
          <text x={0} y={52} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={36} fill="#5a3410" stroke="none">
            of Mohenjodaro
          </text>
          <Glint t={t} x={W / 2 - 40} y={-H / 2 + 26} r={18} seed={2} />
        </g>
      </g>
    </g>
  );
};
/** a four-pointed glint that flashes now and then */
export const Glint: React.FC<{t: number; x: number; y: number; r: number; seed?: number; per?: number}> = ({t, x, y, r, seed = 0, per = 2.4}) => {
  const q = ((t + seed * 0.77) % per) / per,
    k = Math.max(0, Math.sin(cl(q / 0.25) * Math.PI));
  if (k <= 0) return null;
  return <path transform={`translate(${x} ${y}) rotate(${q * 90}) scale(${r * k})`} d="M0-1Q.12-.12 1 0Q.12.12 0 1Q-.12.12-1 0Q-.12-.12 0-1Z" fill="#fffbe0" stroke="none" />;
};

/** a standard brick, length 4, width 2, height 1 (in units of u); x,y = centre of its bottom front edge */
export const Brick: React.FC<{x: number; y: number; u: number; a?: number; o?: number; units?: number; face?: boolean; t?: number}> = ({x, y, u, a = 0, o = 1, units = 0}) => {
  const L = 4 * u,
    H = u,
    dx = 2 * u * 0.5,
    dy = -2 * u * 0.36; // the depth (2 units) goes back and up
  const x0 = -L / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} stroke={INK} strokeWidth={Math.max(2, u * 0.06)} strokeLinejoin="round">
      <ellipse cx={dx / 2} cy={4} rx={L * 0.62} ry={u * 0.26} fill="#5a2c58" opacity={0.22} stroke="none" />
      <path d={`M${x0} ${-H}L${x0 + dx} ${-H + dy}L${x0 + L + dx} ${-H + dy}L${x0 + L} ${-H}Z`} fill="url(#gBrickT)" />
      <path d={`M${x0 + L} 0L${x0 + L + dx} ${dy}L${x0 + L + dx} ${-H + dy}L${x0 + L} ${-H}Z`} fill="url(#gBrickS)" />
      <rect x={x0} y={-H} width={L} height={H} fill="url(#gBrickF)" />
      {/* baked texture */}
      {[...Array(7)].map((_, i) => (
        <circle key={i} cx={x0 + L * (0.08 + rnd(i * 3) * 0.84)} cy={-H * (0.2 + rnd(i * 5) * 0.6)} r={u * 0.035} fill="#8e3a1e" stroke="none" opacity={0.6} />
      ))}
      <path d={`M${x0 + u * 0.2} ${-H + u * 0.14}L${x0 + L * 0.45} ${-H + u * 0.14}`} stroke="#ffd2a8" strokeWidth={u * 0.05} strokeLinecap="round" opacity={0.7} />
      {units > 0 && (
        <g stroke="#fff6e4" strokeWidth={Math.max(2, u * 0.035)} strokeDasharray={`${u * 0.1} ${u * 0.08}`} opacity={cl(units)} fill="none">
          {[1, 2, 3].map((i) => (
            <path key={i} d={`M${x0 + i * u} 0V${-H}L${x0 + i * u + dx} ${-H + dy}`} />
          ))}
          <path d={`M${x0 + dx / 2} ${-H + dy / 2}H${x0 + L + dx / 2}V${dy / 2}`} />
        </g>
      )}
    </g>
  );
};
/** a magnifying glass; x,y = centre of the lens */
export const Glass: React.FC<{x: number; y: number; r: number; a?: number; children?: any; id?: string}> = ({x, y, r, a = 0, children, id = 'gl'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-r * 0.12} y={r * 0.95} width={r * 0.24} height={r * 1.2} rx={r * 0.1} fill="#6b2a1a" stroke={INK} strokeWidth={4} />
    <rect x={-r * 0.16} y={r * 0.9} width={r * 0.32} height={r * 0.22} rx={r * 0.05} fill="url(#gBrass)" stroke={INK} strokeWidth={3} />
    <clipPath id={id}>
      <circle r={r} />
    </clipPath>
    <circle r={r} fill="#e8f6ff" opacity={0.35} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <circle r={r} fill="none" stroke="url(#gBrass)" strokeWidth={r * 0.16} />
    <circle r={r * 1.08} fill="none" stroke={INK} strokeWidth={3} />
    <path d={`M${-r * 0.6} ${-r * 0.3}A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.2} ${-r * 0.65}`} stroke="#fff" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/* ---------------- the town, seen from above ---------------- */
/** a plan of Mohenjodaro, simplified and not to scale. Box 0..1200 x 0..760.
 * c: citadel, s: streets drawn, d: drains, h: houses (0..1), lines: gold grid lines over the top */
const VS = [520, 760, 1000],
  HS = [250, 520];
export const Plan: React.FC<{t: number; c?: number; s?: number; d?: number; h?: number; lines?: number; ang?: number; paper?: boolean}> = ({t, c = 1, s = 1, d = 1, h = 1, lines = 0, ang = 0, paper = true}) => {
  const blocks: [number, number, number, number][] = [];
  const xs = [360, ...VS, 1160],
    ys = [60, ...HS, 720];
  for (let i = 0; i < xs.length - 1; i++)
    for (let j = 0; j < ys.length - 1; j++) blocks.push([xs[i] + 34, ys[j] + 34, xs[i + 1] - 34, ys[j + 1] - 34]);
  return (
    <g>
      {paper && (
        <g stroke={INK} strokeWidth={5}>
          <rect x={-30} y={-30} width={1260} height={820} rx={18} fill="url(#gParch)" />
          <rect x={-10} y={-10} width={1220} height={780} rx={10} fill="none" stroke="#d6b071" strokeWidth={3} />
        </g>
      )}
      {/* the citadel: a raised, walled platform on the west */}
      <g opacity={cl(c * 1.4)} transform={`translate(170 380) scale(${0.85 + 0.15 * c})`}>
        <rect x={-140} y={-280} width={280} height={560} rx={30} fill="#e2a46c" stroke={INK} strokeWidth={5} />
        <rect x={-118} y={-258} width={236} height={516} rx={20} fill="#f0bd86" stroke={BRICK} strokeWidth={10} strokeDasharray="22 10" />
        {[[-50, -150, 80, 70], [30, -40, 70, 120], [-70, 80, 120, 90]].map(([x, y, w, hh], i) => (
          <rect key={i} x={x} y={y} width={w} height={hh} fill="#d88a56" stroke={INK} strokeWidth={3} />
        ))}
      </g>
      {/* streets: wide pale bands at right angles */}
      <g stroke="#dcb27a" strokeLinecap="butt" fill="none">
        {VS.map((x, i) => (
          <path key={'v' + i} d={`M${x} 40V${mix(40, 740, cl(s * 1.5 - i * 0.2))}`} strokeWidth={46} />
        ))}
        {HS.map((y, i) => (
          <path key={'h' + i} d={`M350 ${y}H${mix(350, 1180, cl(s * 1.5 - i * 0.25))}`} strokeWidth={46} />
        ))}
      </g>
      <g stroke="#b9874a" strokeWidth={3} fill="none" opacity={cl(s * 2)}>
        {VS.map((x, i) => (
          <path key={i} d={`M${x - 23} 40V${mix(40, 740, cl(s * 1.5 - i * 0.2))}M${x + 23} 40V${mix(40, 740, cl(s * 1.5 - i * 0.2))}`} />
        ))}
        {HS.map((y, i) => (
          <path key={'h' + i} d={`M350 ${y - 23}H${mix(350, 1180, cl(s * 1.5 - i * 0.25))}M350 ${y + 23}H${mix(350, 1180, cl(s * 1.5 - i * 0.25))}`} />
        ))}
      </g>
      {/* drains along the streets */}
      <g stroke={LAPIS} strokeWidth={9} strokeDasharray="20 9" strokeLinecap="round" fill="none" strokeDashoffset={-t * 30}>
        {VS.map((x, i) => (
          <path key={'v' + i} d={`M${x + 12} 40V${mix(40, 740, cl(d * 1.4 - i * 0.15))}`} opacity={d > 0 ? 1 : 0} />
        ))}
        {HS.map((y, i) => (
          <path key={'h' + i} d={`M350 ${y + 12}H${mix(350, 1180, cl(d * 1.4 - i * 0.2))}`} opacity={d > 0 ? 1 : 0} />
        ))}
      </g>
      {/* houses fitted into the blocks */}
      {blocks.map(([x0, y0, x1, y1], i) => {
        const p = pr(h, (i / blocks.length) * 0.7, (i / blocks.length) * 0.7 + 0.3, back);
        if (p <= 0) return null;
        const w = x1 - x0,
          hh = y1 - y0,
          cx = (x0 + x1) / 2,
          cy = (y0 + y1) / 2;
        return (
          <g key={i} transform={`translate(${cx} ${cy}) scale(${p})`} stroke={INK} strokeWidth={3}>
            {[0, 1, 2, 3].map((k) => {
              const qx = k % 2,
                qy = Math.floor(k / 2);
              return (
                <g key={k}>
                  <rect x={-w / 2 + qx * (w / 2) + 4} y={-hh / 2 + qy * (hh / 2) + 4} width={w / 2 - 8} height={hh / 2 - 8} fill={k === 1 || k === 2 ? '#e08b5a' : '#eda070'} />
                  <rect x={-w / 2 + qx * (w / 2) + w / 8} y={-hh / 2 + qy * (hh / 2) + hh / 8} width={w / 4 - 8} height={hh / 4 - 8} fill="#f8d2a6" strokeWidth={2} />
                  {/* each house joins the street drain */}
                  {d > 0.95 && <path d={`M${-w / 2 + qx * (w / 2) + w / 4} ${-hh / 2 + qy * (hh / 2) + (qy ? hh / 2 - 6 : 6)}v${qy ? 30 : -30}`} stroke={LAPIS} strokeWidth={4} />}
                </g>
              );
            })}
          </g>
        );
      })}
      {lines > 0 &&
        [NAVY, '#ffb300'].map((col, k) => (
          <g key={k} stroke={col} strokeWidth={k ? 9 : 17} fill="none" strokeLinecap="round">
            {VS.map((x, i) => (
              <path key={'v' + i} d={`M${x} 40V${mix(40, 740, cl(lines * 1.6 - i * 0.2))}`} />
            ))}
            {HS.map((y, i) => (
              <path key={'h' + i} d={`M350 ${y}H${mix(350, 1180, cl(lines * 1.6 - i * 0.3))}`} />
            ))}
          </g>
        ))}
      {ang > 0 &&
        VS.flatMap((x, i) =>
          HS.map((y, j) => {
            const p = pr(ang, (i * 2 + j) * 0.1, (i * 2 + j) * 0.1 + 0.4, back);
            return (
              <path key={i + '-' + j} transform={`translate(${x + 26} ${y + 26}) scale(${p})`} d="M0 54V0H54" stroke={VELVET} strokeWidth={11} fill="none" strokeLinejoin="round" />
            );
          }),
        )}
    </g>
  );
};

/* ---------------- under the street ---------------- */
/** the street drain cut open: x0..x1 at the paving line y; `lift` raises one cover brick (index k); flow = water moving */
export const DrainCut: React.FC<{t: number; x0: number; x1: number; y: number; lift?: number; k?: number; mortar?: number; o?: number}> = ({t, x0, x1, y, lift = 0, k = 4, mortar = 0, o = 1}) => {
  const B = 118, // one cover brick
    n = Math.ceil((x1 - x0) / B),
    depth = 300;
  return (
    <g opacity={o}>
      {/* earth around the drain */}
      <rect x={x0} y={y} width={x1 - x0} height={depth + 220} fill="url(#gEarth)" />
      {[...Array(40)].map((_, i) => (
        <ellipse key={i} cx={x0 + rnd(i) * (x1 - x0)} cy={y + 30 + rnd(i * 3) * (depth + 160)} rx={6 + rnd(i * 5) * 10} ry={4 + rnd(i * 7) * 5} fill="#b67844" opacity={0.5} />
      ))}
      {/* the channel: brick walls and floor */}
      {[...Array(n * 2)].map((_, i) => {
        const row = Math.floor(i / n),
          j = i % n;
        return (
          <g key={i}>
            {[0, 1, 2].map((c) => (
              <rect key={c} x={x0 + j * B + ((row + c) % 2 ? B / 2 : 0)} y={y + 40 + c * 70 + row * 210} width={B - 4} height={66} fill="url(#gBrickF)" stroke={INK} strokeWidth={3} opacity={row === 0 ? 0.55 : 1} />
            ))}
          </g>
        );
      })}
      <rect x={x0} y={y + 40} width={x1 - x0} height={210} fill="#6a3a5a" opacity={0.28} />
      {/* bricks of the side walls, set in mortar */}
      {[...Array(n)].map((_, j) => (
        <g key={j}>
          <rect x={x0 + j * B} y={y + 250} width={B - 4} height={66} fill="url(#gBrickF)" stroke={INK} strokeWidth={3} />
          {mortar > 0 && <rect x={x0 + j * B - 4} y={y + 246} width={B + 4} height={74} fill="none" stroke="#fff3d6" strokeWidth={6 * mortar} opacity={0.9} />}
        </g>
      ))}
      {/* water flowing along the bottom */}
      <rect x={x0} y={y + 160} width={x1 - x0} height={90} fill="url(#gWater)" opacity={0.92} />
      <path
        d={`M${x0} ${y + 162}${[...Array(Math.ceil((x1 - x0) / 60) + 2)].map((_, i) => `Q${x0 + i * 60 + 15 - ((t * 90) % 60)} ${y + 152} ${x0 + i * 60 + 30 - ((t * 90) % 60)} ${y + 162}T${x0 + i * 60 + 60 - ((t * 90) % 60)} ${y + 162}`).join('')}`}
        stroke="#e8f7ff"
        strokeWidth={5}
        fill="none"
      />
      {[...Array(10)].map((_, i) => {
        const q = (rnd(i) + t * 0.12) % 1;
        return <path key={i} d={`M${x0 + q * (x1 - x0)} ${y + 190 + rnd(i * 3) * 40}h${30 + rnd(i * 5) * 40}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />;
      })}
      {/* loose cover bricks on top */}
      {[...Array(n)].map((_, j) => {
        const up = j === k ? lift : 0;
        return (
          <g key={j} transform={`translate(${x0 + j * B + B / 2} ${y + 40 - up * 150}) rotate(${up * (j === k ? -8 : 0) * sn(t, 0.5)})`}>
            <rect x={-B / 2 + 2} y={-40} width={B - 4} height={40} rx={4} fill="url(#gBrickF)" stroke={INK} strokeWidth={3} />
            <path d={`M${-B / 2 + 12} -32H${B / 4}`} stroke="#ffcfa6" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
          </g>
        );
      })}
    </g>
  );
};
/** a sump, cut open: dirty water comes in from the left pipe, grit settles, clear water leaves on the right. x,y = top centre */
export const Sump: React.FC<{t: number; x: number; y: number; flow: number; settle: number; on: number}> = ({t, x, y, flow, settle, on}) => {
  const W = 420,
    H = 380;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      {/* pipes */}
      <rect x={-W / 2 - 360} y={70} width={380} height={56} fill="#c0743f" />
      <rect x={W / 2 - 20} y={150} width={380} height={56} fill="#c0743f" />
      <rect x={-W / 2 - 360} y={80} width={380} height={36} fill="#8b5a3c" opacity={0.6} stroke="none" />
      <rect x={W / 2 - 20} y={160} width={380} height={36} fill="#5ea7ef" opacity={0.9} stroke="none" />
      {/* the box */}
      <rect x={-W / 2 - 26} y={0} width={W + 52} height={H + 26} rx={8} fill="url(#gBrickF)" />
      {[...Array(6)].map((_, i) => (
        <path key={i} d={`M${-W / 2 - 26} ${40 + i * 62}h${W + 52}`} stroke="#8e3a1e" strokeWidth={3} opacity={0.6} />
      ))}
      <rect x={-W / 2} y={0} width={W} height={H} fill="#f4dcc0" />
      {/* the water inside: brown at first, clearing as the grit settles */}
      <rect x={-W / 2} y={110} width={W} height={H - 110} fill="#8fc7f2" stroke="none" />
      <rect x={-W / 2} y={110} width={W} height={H - 110} fill="#9a6a40" stroke="none" opacity={0.75 * (1 - settle) * on} />
      <path d={`M${-W / 2} 112Q${-W / 4} ${104 + sn(t, 1.2) * 4} 0 112T${W / 2} 112`} stroke="#e8f7ff" strokeWidth={5} fill="none" />
      {/* grit, sinking */}
      {[...Array(36)].map((_, i) => {
        const x0 = (rnd(i) - 0.5) * (W - 40),
          y0 = 130 + rnd(i * 3) * 150,
          y1 = H - 14 - rnd(i * 5) * 34,
          q = pr(settle, rnd(i * 7) * 0.4, rnd(i * 7) * 0.4 + 0.6, eio);
        return <circle key={i} cx={x0 + sn(t, 2 + rnd(i), i) * 6 * (1 - q)} cy={mix(y0, y1, q)} r={6 + rnd(i * 9) * 6} fill="#6b4226" stroke="none" opacity={on} />;
      })}
      {/* drops coming in, drops going out */}
      {flow > 0 &&
        [...Array(6)].map((_, i) => {
          const q = (t * 0.9 + i / 6) % 1;
          return (
            <g key={i} stroke="none">
              <ellipse cx={-W / 2 - 340 + q * 360} cy={98} rx={14} ry={9} fill="#8b5a3c" opacity={flow} />
              {settle > 0.4 && <ellipse cx={W / 2 + q * 360} cy={178} rx={14} ry={9} fill="#eaf7ff" opacity={flow * cl(settle * 2 - 0.8)} />}
            </g>
          );
        })}
    </g>
  );
};

/* ---------------- settlements on a map ---------------- */
export const SITES: [string, number, number][] = [
  ['Mohenjodaro', 68.14, 27.33],
  ['Harappa', 72.86, 30.63],
  ['Kalibangan', 74.13, 29.47],
  ['Lothal', 72.25, 22.52],
  ['Dholavira', 70.21, 23.89],
  ['Rakhigarhi', 76.11, 29.29],
  ['Chanhudaro', 68.32, 26.17],
  ['Banawali', 75.4, 29.6],
  ['Rupar', 76.52, 30.97],
  ['Surkotada', 70.84, 23.62],
  ['Ganweriwala', 71.8, 28.6],
  ['Nageshwar', 69.1, 22.7],
];
/** the north-west of the subcontinent: coast and the Indus, no borders. Simplified, not to scale. Shown through a window at x,y of size w,h */
export const SiteMap: React.FC<{t: number; x: number; y: number; w: number; h: number; p: number; dots: number; k?: number}> = ({t, x, y, w, h, p, dots, k = 2.6}) => {
  if (p <= 0) return null;
  const [cx, cy] = mapXY(72, 26.5);
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <clipPath id="sitemap">
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} />
      </clipPath>
      <rect x={-w / 2 - 10} y={-h / 2 - 10} width={w + 20} height={h + 20} rx={34} fill="#fff" stroke={INK} strokeWidth={5} />
      <g clipPath="url(#sitemap)">
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#a9dcf5" />
        <g transform={`scale(${k}) translate(${-cx} ${-cy})`}>
          <path d={ASIA} fill="#f6dfae" stroke="#b8925a" strokeWidth={1.2 / k * 2} />
          <path d={RIVERS.indus} fill="none" stroke="#4a9be0" strokeWidth={3 / k * 2} strokeLinecap="round" />
        </g>
        {SITES.map(([, lo, la], i) => {
          const [mx, my] = mapXY(lo, la),
            q = pr(dots, i / SITES.length * 0.8, i / SITES.length * 0.8 + 0.2, back);
          if (q <= 0) return null;
          return (
            <g key={i} transform={`translate(${(mx - cx) * k} ${(my - cy) * k}) scale(${q})`}>
              <circle r={14} fill={BRICK} stroke="#fff" strokeWidth={4} />
              <g transform={`translate(0 ${-30 + sn(t, 1.6, i * 0.13) * 3})`}>
                <Brick x={0} y={0} u={13} />
              </g>
              {i < 2 && (
                <text x={i ? -30 : 30} y={i ? 10 : 44} textAnchor={i ? 'end' : 'start'} fontFamily={fontFamily} fontWeight={800} fontSize={36} fill={NAVY} stroke="#fff" strokeWidth={8} paintOrder="stroke">
                  {SITES[i][0]}
                </text>
              )}
            </g>
          );
        })}
      </g>
      <text x={w / 2 - 24} y={h / 2 - 22} textAnchor="end" fontFamily={fontFamily} fontWeight={700} fontSize={32} fill="#24506a">
        simplified, not to scale
      </text>
    </g>
  );
};

/* ---------------- the palace that is not there ---------------- */
export const Ghost: React.FC<{kind: 'throne' | 'chest' | 'chair'; x: number; y: number; s: number; o: number}> = ({kind, x, y, s, o}) => {
  if (o <= 0) return null;
  const shape = (st: any) => (
    <g {...st} strokeLinejoin="round" strokeLinecap="round">
      {kind === 'throne' && (
        <g>
          <path d="M-120 0V-150H120V0M-150 -150H150V-200H-150ZM-110 -200V-420Q0 -500 110 -420V-200" />
          <circle cy={-380} r={26} />
          <path d="M-60 -470l20-40 20 30 20-30 20 30 20-30 20 40" />
        </g>
      )}
      {kind === 'chest' && (
        <g>
          <path d="M-150 0V-160H150V0ZM-150 -160Q0 -260 150 -160" />
          <path d="M-20 -120h40v40h-40z" />
          {[-90, 0, 90].map((dx) => (
            <circle key={dx} cx={dx} cy={-210} r={16} />
          ))}
        </g>
      )}
      {kind === 'chair' && <path d="M-70 0V-130H70V0M-70 -130V-300H70V-130M-90 -130H90" />}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <Glow x={0} y={-200} r={360} c="#fff1a8" o={0.85} />
      {shape({stroke: '#8a5a12', strokeWidth: 20, fill: 'none', opacity: 0.45, strokeDasharray: '34 12'})}
      {shape({stroke: '#ffc93a', strokeWidth: 12, fill: '#fff3b8', fillOpacity: 0.55, strokeDasharray: '34 12'})}
    </g>
  );
};

/* ---------------- the dig ---------------- */
export const Pot: React.FC<{x: number; y: number; s: number; a?: number; kind?: number}> = ({x, y, s, a = 0, kind = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cy={4} rx={60} ry={12} fill="#5a2c58" opacity={0.25} stroke="none" />
    {kind === 0 ? (
      <path d="M-30 0Q-80 -60 -50 -120Q-30 -150 -34 -170H34Q30 -150 50 -120Q80 -60 30 0Z" fill="url(#gClay)" />
    ) : (
      <path d="M-50 0Q-70 -40 -60 -70Q-50 -96 -40 -100H40Q50 -96 60 -70Q70 -40 50 0Z" fill="url(#gClay)" />
    )}
    <path d={kind === 0 ? 'M-56 -100Q0 -84 56 -100M-62 -70Q0 -54 62 -70' : 'M-62 -60Q0 -46 62 -60'} stroke="#2a140a" strokeWidth={6} fill="none" />
    <path d={kind === 0 ? 'M-38 -168H38' : 'M-40 -100H40'} stroke="#2a140a" strokeWidth={8} />
    <path d="M-40 -110Q-52 -70 -34 -30" stroke="#ffd2a8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);
/** a string of beads that sways: carnelian, lapis and gold */
export const Beads: React.FC<{t: number; x: number; y: number; w: number; n?: number; sag?: number}> = ({t, x, y, w, n = 13, sag = 0.45}) => (
  <g>
    <path d={`M${x - w / 2} ${y}Q${x} ${y + w * sag + sn(t, 2) * 6 * sag} ${x + w / 2} ${y}`} stroke="#6b4226" strokeWidth={3} fill="none" />
    {[...Array(n)].map((_, i) => {
      const q = i / (n - 1),
        bx = x - w / 2 + q * w,
        by = y + 4 * q * (1 - q) * (w * sag + sn(t, 2) * 6 * sag) * 0.5;
      const c = ['url(#gCarn)', 'url(#gLapis)', 'url(#gCarn)', 'url(#gGold)'][i % 4];
      return <ellipse key={i} cx={bx} cy={by} rx={i % 4 === 3 ? 9 : 14} ry={i % 4 === 3 ? 9 : 11} fill={c} stroke={INK} strokeWidth={2.5} />;
    })}
  </g>
);
/** a heap of gold, as Mr Sethi imagines it: sag 0..1 deflates it */
export const GoldHeap: React.FC<{t: number; x: number; y: number; s: number; sag: number}> = ({t, x, y, s, sag}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 - 0.92 * sag)})`}>
    {[...Array(34)].map((_, i) => {
      const row = Math.floor(Math.sqrt(i * 1.4)),
        rx = (rnd(i) - 0.5) * (320 - row * 44),
        ry = -row * 26 - rnd(i * 3) * 8;
      return (
        <g key={i} transform={`translate(${rx} ${ry}) rotate(${(rnd(i * 5) - 0.5) * 40})`}>
          <ellipse cy={5} rx={30} ry={13} fill="#c97c0a" stroke={INK} strokeWidth={2} />
          <ellipse rx={30} ry={13} fill="url(#gGold)" stroke={INK} strokeWidth={2} />
        </g>
      );
    })}
    <Glint t={t} x={-30} y={-180} r={22} seed={1} per={1.6} />
    <Glint t={t} x={50} y={-110} r={16} seed={3} per={1.9} />
  </g>
);
/** a thought bubble: tail points to (tx, ty) */
export const Bubble: React.FC<{t: number; x: number; y: number; w: number; h: number; tx: number; ty: number; p: number; children?: any}> = ({t, x, y, w, h, tx, ty, p, children}) => {
  if (p <= 0) return null;
  const pts = [0.25, 0.5, 0.72].map((q, i) => [mix(tx, x, q), mix(ty, y + h / 2, q), 10 + i * 10]);
  const n = 14;
  const d =
    [...Array(n)]
      .map((_, i) => {
        const a = (i / n) * Math.PI * 2,
          b = ((i + 1) / n) * Math.PI * 2;
        return `${i ? '' : `M${x + Math.cos(a) * w / 2} ${y + Math.sin(a) * h / 2}`}A${w / 5} ${h / 5} 0 0 1 ${x + Math.cos(b) * w / 2} ${y + Math.sin(b) * h / 2}`;
      })
      .join('') + 'Z';
  return (
    <g opacity={cl(p * 2)} transform={`translate(${x} ${y}) scale(${p}) translate(${-x} ${-y})`}>
      {pts.map(([px, py, r], i) => (
        <circle key={i} cx={px} cy={py + sn(t, 1.6, i * 0.2) * 4} r={r} fill="#fffaf0" stroke={INK} strokeWidth={5} />
      ))}
      <path d={d} fill="#fffaf0" stroke={INK} strokeWidth={6} />
      {children}
    </g>
  );
};

/* ---------------- the archive ---------------- */
/** the stone figure they called the priest-king, drawn simply (not a copy of any photograph); x,y = base */
export const Statue: React.FC<{t: number; x: number; y: number; s: number; up?: number}> = ({t, x, y, s, up = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <ellipse cy={6} rx={150} ry={22} fill="#5a2c58" opacity={0.3} stroke="none" />
    <g transform={`translate(0 ${(1 - up) * 40}) scale(1 ${0.6 + 0.4 * up})`}>
      {/* plinth */}
      <path d="M-130 0V-40H130V0Z" fill="#7a4428" />
      <path d="M-130 -40H130" stroke="#c07a48" strokeWidth={6} />
      {/* shoulders: one bare, one under the robe */}
      <path d="M-158 -40Q-166 -128 -116 -164Q-64 -192 0 -196Q64 -192 116 -164Q166 -128 158 -40Z" fill="#d8bf94" />
      <path d="M-150 -60Q-150 -126 -112 -156" stroke="#f3e2bf" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d="M-158 -40Q-150 -100 -104 -126L-10 -162Q44 -194 116 -164Q166 -128 158 -40Z" fill="#f7eedb" />
      <path d="M-104 -126L-10 -162Q44 -194 116 -164" stroke="#a88a5c" strokeWidth={10} fill="none" />
      {/* the robe's pattern of trefoils */}
      {[[66, -150], [110, -150], [-11, -112], [33, -112], [77, -112], [121, -112], [-110, -74], [-66, -74], [-22, -74], [22, -74], [66, -74], [110, -74]].map(([px, py], i) => (
        <g key={i} transform={`translate(${px} ${py})`} strokeWidth={2.5} stroke="#7e2414">
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={Math.cos((k * 2 * Math.PI) / 3 - Math.PI / 2) * 9} cy={Math.sin((k * 2 * Math.PI) / 3 - Math.PI / 2) * 9} r={9} fill="#d4573a" />
          ))}
          <circle r={3.5} fill="#f3e7cc" />
        </g>
      ))}
      <path d="M-120 -60Q-110 -110 -86 -130" stroke="#fffaf0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
      {/* neck and head */}
      <path d="M-30 -196V-232H30V-196Z" fill="#e3d3b4" />
      <ellipse cx={-58} cy={-282} rx={10} ry={17} fill="#e3d3b4" />
      <ellipse cx={58} cy={-282} rx={10} ry={17} fill="#d2bd98" />
      <ellipse cx={0} cy={-288} rx={57} ry={70} fill="url(#gStone)" />
      {/* hair combed back, held by a band with a round ornament */}
      <path d="M-57 -300Q-60 -364 0 -364Q60 -364 57 -300Q30 -318 0 -318Q-30 -318 -57 -300Z" fill="#cdb894" />
      {[-36, -18, 0, 18, 36].map((hx) => (
        <path key={hx} d={`M${hx} -322Q${hx * 1.15} -344 ${hx * 0.6} -360`} stroke="#a88a5c" strokeWidth={3} fill="none" />
      ))}
      <path d="M-58 -304Q0 -326 58 -304" stroke="#a88a5c" strokeWidth={9} fill="none" />
      <circle cx={0} cy={-315} r={11} fill="#c9ad7e" strokeWidth={3} />
      {/* calm, half-shut eyes */}
      <path d="M-38 -297Q-24 -303 -10 -297M10 -297Q24 -303 38 -297" stroke="#8e7656" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M-37 -283Q-24 -292 -10 -283Q-24 -278 -37 -283ZM10 -283Q24 -292 37 -283Q24 -278 10 -283Z" fill="#fff6e0" stroke="#4a3a28" strokeWidth={3} />
      <path d="M-37 -284Q-24 -293 -10 -284M10 -284Q24 -293 37 -284" stroke="#3a2a18" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M0 -282L-7 -258Q0 -253 7 -258" stroke="#8e7656" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* a short, combed beard; the upper lip shaved */}
      <path d="M-55 -270Q-58 -206 0 -196Q58 -206 55 -270Q46 -246 26 -240Q0 -236 -26 -240Q-46 -246 -55 -270Z" fill="#bba57e" />
      {[-40, -28, -16, -4, 8, 20, 32, 44].map((bx) => (
        <path key={bx} d={`M${bx} ${-244 + Math.abs(bx) * 0.3}q-3 12 0 22t0 20`} stroke="#8e7656" strokeWidth={2.5} fill="none" />
      ))}
      <path d="M-15 -246Q0 -241 15 -246" stroke="#6e5a40" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-40 -336Q-22 -354 8 -352" stroke="#fffaf0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />
      <Glint t={t} x={40} y={-334} r={16} seed={4} per={2.8} />
    </g>
  </g>
);
/** an invented sign: these are made-up shapes, never real Indus signs */
export const Glyph: React.FC<{i: number; x: number; y: number; s: number; c?: string; w?: number}> = ({i, x, y, s, c = INK, w = 0.12}) => {
  const k = i % 10;
  const d = [
    'M0 -0.5L0.4 0L0 0.5L-0.4 0Z',
    'M-0.45 -0.3L-0.15 0.3L0.15 -0.3L0.45 0.3',
    'M-0.4 0.4L0 -0.45L0.4 0.4ZM0 0.4V0.6',
    'M-0.45 0.4Q-0.45 -0.2 -0.1 -0.2Q0 0 0.1 -0.2Q0.45 -0.2 0.45 0.4',
    'M-0.3 -0.45Q0.45 -0.45 0.3 0Q0.15 0.4 -0.3 0.1',
    'M-0.4 -0.4L0.4 0.4M-0.4 0.4L0.4 -0.4M0 -0.5V-0.3',
    'M-0.4 -0.1H0.4M-0.25 -0.45V0.45M0.25 -0.45V0.2Q0.25 0.45 0.45 0.45',
    'M0 -0.45A0.42 0.42 0 1 1 -0.01 -0.45M0 -0.15V0.15',
    'M-0.4 0.45V-0.45H0.1M-0.4 0H0.35L0.1 0.35',
    'M-0.42 -0.2Q0 -0.6 0.42 -0.2M-0.42 0.2Q0 0.6 0.42 0.2',
  ][k];
  return <path transform={`translate(${x} ${y}) scale(${s})`} d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
};
/** a square seal with an animal and a row of invented signs; x,y = centre, S = side */
export const Seal: React.FC<{t: number; x: number; y: number; S: number; a?: number; signs?: number; q?: number; light?: number}> = ({t, x, y, S, a = 0, signs = 6, q = 0, light = -1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-S / 2 + 10} y={-S / 2 + 16} width={S} height={S} rx={S * 0.06} fill="#5a2c58" opacity={0.25} />
    <rect x={-S / 2} y={-S / 2} width={S} height={S} rx={S * 0.06} fill="url(#gStone)" stroke={INK} strokeWidth={5} />
    <rect x={-S / 2 + S * 0.05} y={-S / 2 + S * 0.05} width={S * 0.9} height={S * 0.9} rx={S * 0.04} fill="none" stroke="#b9a17c" strokeWidth={4} />
    {/* signs along the top, written right to left */}
    {[...Array(signs)].map((_, i) => (
      <g key={i}>
        <Glyph i={[3, 0, 7, 1, 9, 4, 2, 6][i % 8]} x={S * 0.34 - i * ((S * 0.68) / Math.max(1, signs - 1))} y={-S * 0.3} s={S * 0.12} c="#6e5a40" w={0.14} />
        {q > 0 && (
          <text x={S * 0.34 - i * ((S * 0.68) / Math.max(1, signs - 1))} y={-S * 0.42} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={S * 0.1 * pr(q, i * 0.08, i * 0.08 + 0.3, back)} fill={VELVET}>
            ?
          </text>
        )}
      </g>
    ))}
    {/* a humped bull, carved: invented, simple shapes */}
    <g transform={`translate(${-S * 0.03} ${S * 0.1}) scale(${S / 640})`} fill="#b99a6e" stroke="#4e3c28" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-170 -50Q-205 -5 -192 90" fill="none" strokeWidth={8} />
      <path d="M-204 80Q-192 104 -180 82" fill="#8e7656" strokeWidth={6} />
      {/* far legs, a little darker */}
      <path d="M-104 30L-96 150H-72L-70 30ZM96 30L104 150H128L122 30Z" fill="#9c8058" />
      <path d="M-168 -40Q-176 -104 -110 -106L56 -106Q140 -106 160 -60L162 20Q150 56 106 58L-120 58Q-168 50 -168 -40Z" />
      <path d="M30 -104Q66 -168 128 -112Z" />
      <path d="M150 -88Q196 -104 220 -72L250 -22Q256 2 234 8L206 6Q182 -6 166 14Z" />
      <path d="M154 10Q176 44 152 70Q138 50 142 18Z" fill="#a88a62" />
      {/* near legs */}
      <path d="M-140 30L-132 156H-106L-104 30ZM60 30L68 156H94L92 30Z" />
      <path d="M-136 150H-102V164H-136ZM64 150H98V164H64Z" fill="#4e3c28" stroke="none" />
      <path d="M206 -80Q214 -138 262 -150" fill="none" strokeWidth={14} />
      <path d="M206 -80Q214 -138 262 -150" fill="none" stroke="#e8d8b4" strokeWidth={5} />
      <path d="M184 -82Q170 -104 188 -100Z" />
      <circle cx={222} cy={-50} r={7} fill="#2a1e12" stroke="none" />
      <path d="M-110 -80Q-20 -94 40 -86" fill="none" stroke="#dcc9a2" strokeWidth={6} />
    </g>
    {light >= 0 && (
      <g style={{mixBlendMode: 'screen'}}>
        <rect x={S / 2 - light * S - S * 0.12} y={-S / 2} width={S * 0.24} height={S} fill="#fff6c8" opacity={0.6 * Math.sin(cl(light) * Math.PI)} />
      </g>
    )}
  </g>
);
/** a fingerprint made of drawn whorls; x,y = centre */
export const Print: React.FC<{x: number; y: number; r: number; c?: string; o?: number; a?: number}> = ({x, y, r, c = PLUM, o = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} fill="none" stroke={c} strokeWidth={r * 0.07} strokeLinecap="round">
    {[0.2, 0.36, 0.52, 0.68, 0.84, 1].map((k, i) => (
      <path key={i} d={`M${-r * k * 0.7} ${r * k * 0.5}Q${-r * k} ${-r * k * 0.9} 0 ${-r * k}Q${r * k} ${-r * k * 0.9} ${r * k * 0.7} ${r * k * (0.3 + 0.1 * i)}`} />
    ))}
  </g>
);

/* ---------------- the market ---------------- */
/** a chert weight: a little stone cube; x,y = bottom centre; side = s */
export const Cube: React.FC<{x: number; y: number; s: number; n?: number; o?: number}> = ({x, y, s, n, o = 1}) => {
  const d = s * 0.42;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={3} strokeLinejoin="round" opacity={o}>
      <ellipse cx={d * 0.3} cy={2} rx={s * 0.75} ry={s * 0.12} fill="#5a2c58" opacity={0.25} stroke="none" />
      <path d={`M${-s / 2} ${-s}L${-s / 2 + d} ${-s - d * 0.6}L${s / 2 + d} ${-s - d * 0.6}L${s / 2} ${-s}Z`} fill="#f6ecd8" />
      <path d={`M${s / 2} 0L${s / 2 + d} ${-d * 0.6}L${s / 2 + d} ${-s - d * 0.6}L${s / 2} ${-s}Z`} fill="url(#gChertS)" />
      <rect x={-s / 2} y={-s} width={s} height={s} fill="url(#gChert)" />
      <path d={`M${-s / 2} ${-s * 0.62}Q0 ${-s * 0.7} ${s / 2} ${-s * 0.58}M${-s / 2} ${-s * 0.3}Q0 ${-s * 0.36} ${s / 2} ${-s * 0.28}`} stroke="#b89c78" strokeWidth={2} fill="none" />
      {n !== undefined && (
        <text x={0} y={-s * 0.5 + 16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={Math.max(44, s * 0.5)} fill={NAVY} stroke="none">
          {n}
        </text>
      )}
    </g>
  );
};
/** a balance: x,y = top of the post; tilt in degrees (positive = right pan down) */
export const Balance: React.FC<{x: number; y: number; w: number; tilt: number; left?: any; right?: any}> = ({x, y, w, tilt, left, right}) => {
  const g = (tilt * Math.PI) / 180,
    lx = -Math.cos(g) * w / 2,
    ly = -Math.sin(g) * w / 2,
    rx = Math.cos(g) * w / 2,
    ry = Math.sin(g) * w / 2,
    hang = 150;
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <rect x={-12} y={0} width={24} height={300} fill="url(#gBrassH)" />
      <ellipse cy={300} rx={90} ry={20} fill="url(#gBrass)" />
      <path d={`M${lx} ${ly}L${rx} ${ry}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
      <path d={`M${lx} ${ly}L${rx} ${ry}`} stroke={BRASS} strokeWidth={10} strokeLinecap="round" />
      <circle r={16} fill="url(#gBrass)" />
      <path d="M0 -16L-10 -60H10Z" fill="url(#gBrass)" />
      {[
        [lx, ly, left],
        [rx, ry, right],
      ].map(([px, py, kids]: any, i) => (
        <g key={i} transform={`translate(${px} ${py})`}>
          <path d={`M0 0L-80 ${hang}M0 0L80 ${hang}`} stroke="#8a6a3a" strokeWidth={3} />
          <path d={`M-100 ${hang}Q0 ${hang + 50} 100 ${hang}Z`} fill="url(#gBrass)" />
          <g transform={`translate(0 ${hang + 4})`}>{kids}</g>
        </g>
      ))}
    </g>
  );
};

/* ---------------- ideas ---------------- */
export const Crown: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={4 / s} strokeLinejoin="round">
    <path d="M-40 10L-46 -30L-22 -10L0 -40L22 -10L46 -30L40 10Z" fill="url(#gGold)" />
    {[-46, 0, 46].map((cx, i) => (
      <circle key={i} cx={cx} cy={i === 1 ? -44 : -34} r={6} fill={VELVET} />
    ))}
  </g>
);
/** a little town of houses on a card, for the debate */
export const MiniTown: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <rect x={-46} y={-30} width={40} height={30} fill="#eda070" />
    <rect x={2} y={-44} width={44} height={44} fill="#e08b5a" />
    <rect x={-20} y={-60} width={30} height={28} fill="#f3b07c" />
    <rect x={14} y={-30} width={10} height={14} fill="#7a4a30" />
  </g>
);
/** a person drawn as a simple figure for a diagram */
export const Figure: React.FC<{x: number; y: number; s: number; c?: string; arm?: number}> = ({x, y, s, c = LAPIS, arm = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <path d={`M-14 0V-36Q-14 -52 0 -52Q14 -52 14 -36V0Z`} fill={c} />
    <circle cy={-66} r={12} fill="#d8a27c" />
    <path d={`M14 -40L${26} ${-56 - arm * 20}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** a sun that crosses the sky n times between a and b */
export const Days: React.FC<{t: number; a: number; b: number; n: number; x0: number; x1: number; y: number; h: number}> = ({t, a, b, n, x0, x1, y, h}) => {
  if (t < a || t > b) return null;
  const q = ((t - a) / (b - a)) * n,
    f = q % 1;
  return (
    <g>
      <Glow x={mix(x0, x1, f)} y={y - Math.sin(f * Math.PI) * h} r={120} c="#fff1a8" />
      <circle cx={mix(x0, x1, f)} cy={y - Math.sin(f * Math.PI) * h} r={40} fill="#ffe27a" stroke="#f6a21a" strokeWidth={6} />
    </g>
  );
};

/** a card with a big word on it, pinned somewhere; x,y = centre */
export const Card: React.FC<{x: number; y: number; w: number; h: number; a?: number; c?: string; children?: any}> = ({x, y, w, h, a = 0, c = 'url(#gCard)', children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={18} fill="#5a2c58" opacity={0.22} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={c} stroke={INK} strokeWidth={5} />
    {children}
  </g>
);
export const Word: React.FC<{x: number; y: number; s: number; c?: string; o?: number; children: any; w?: number}> = ({x, y, s, c = NAVY, o = 1, children, w = 800}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={w} fontSize={s} fill={c} opacity={o}>
    {children}
  </text>
);
export {Txt, eo, blink};
