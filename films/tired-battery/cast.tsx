// The cast, props and sets of "What Runs Out When a Battery Dies?". People and places are painted; all the chemistry is drawn here so it can act.
import React from 'react';
import {Face, Glow, Spark, Star, Txt, blink, cl, fontFamily, makePeople, mix, mixc, pr, back, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INK = '#3b1d0c'; // the warm dark outline of the paintings
export const NAVY = '#14213d';
const ind = {skin: '#d69060', brow: '#2a1a16', lips: '#8a3a32', size: 1.9};
const PEOPLE = {
  tara_explain: {face: [515, 252, 56], ...ind},
  tara_torch: {face: [452, 230, 46], ...ind},
  tara_draw: {face: [478, 230, 46], ...ind},
  tara_build: {face: [372, 306, 50], ...ind, tilt: -20},
  kabir_shake: {face: [395, 292, 54], ...ind},
  kabir_weigh: {face: [462, 264, 44], ...ind},
  kabir_lie: {face: [272, 205, 50], ...ind, tilt: -80},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid, at} = makePeople(PEOPLE as Record<Who, Person>, 'tara_explain');
/** Kabir is eight: draw him a little smaller than the sheet does */
export const KB = 0.86;
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/** shading for everything round or metal; one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="gZn" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".4" stopColor="#c9d3dc" />
      <stop offset="1" stopColor="#6f7f8e" />
    </radialGradient>
    <radialGradient id="gCu" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#ffd9b0" />
      <stop offset=".45" stopColor="#e0803e" />
      <stop offset="1" stopColor="#8a3a12" />
    </radialGradient>
    <radialGradient id="gCuIon" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#e8fbff" />
      <stop offset=".45" stopColor="#4fb6ee" />
      <stop offset="1" stopColor="#1f5fa8" />
    </radialGradient>
    <radialGradient id="gE" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#e9f6ff" />
      <stop offset=".45" stopColor="#4d8dff" />
      <stop offset="1" stopColor="#2337b8" />
    </radialGradient>
    <radialGradient id="gPlus" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#fff0e8" />
      <stop offset=".45" stopColor="#ff7f6a" />
      <stop offset="1" stopColor="#c23a3a" />
    </radialGradient>
    <radialGradient id="gMinus" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#f3eaff" />
      <stop offset=".45" stopColor="#a77bff" />
      <stop offset="1" stopColor="#5b34c2" />
    </radialGradient>
    <linearGradient id="gSteel" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#7f8e99" />
      <stop offset=".3" stopColor="#f4f8fa" />
      <stop offset=".55" stopColor="#b5c3cc" />
      <stop offset="1" stopColor="#6b7a86" />
    </linearGradient>
    <linearGradient id="gCopperBar" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#9a4a1c" />
      <stop offset=".3" stopColor="#ffc896" />
      <stop offset=".55" stopColor="#e0803e" />
      <stop offset="1" stopColor="#8a3a12" />
    </linearGradient>
    <linearGradient id="gBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".5" stopColor="#e2a53a" />
      <stop offset="1" stopColor="#8d5712" />
    </linearGradient>
    <linearGradient id="gBrassH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#8d5712" />
      <stop offset=".35" stopColor="#fff0b0" />
      <stop offset=".6" stopColor="#e2a53a" />
      <stop offset="1" stopColor="#8d5712" />
    </linearGradient>
    <linearGradient id="gCoral" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#a8342c" />
      <stop offset=".35" stopColor="#ff9a7e" />
      <stop offset=".6" stopColor="#ef6a55" />
      <stop offset="1" stopColor="#9c2f28" />
    </linearGradient>
    <linearGradient id="gRoyal" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#13246b" />
      <stop offset=".35" stopColor="#5f7dff" />
      <stop offset=".6" stopColor="#2e48c9" />
      <stop offset="1" stopColor="#101e5c" />
    </linearGradient>
    <linearGradient id="gGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".55" />
      <stop offset=".18" stopColor="#ffffff" stopOpacity=".12" />
      <stop offset=".8" stopColor="#ffffff" stopOpacity=".08" />
      <stop offset="1" stopColor="#ffffff" stopOpacity=".5" />
    </linearGradient>
    <radialGradient id="gBulbOn" cx=".5" cy=".45" r=".6">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#fff0a0" />
      <stop offset="1" stopColor="#ffbf3a" />
    </radialGradient>
    <radialGradient id="gBulbOff" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
      <stop offset=".6" stopColor="#d6ecf2" stopOpacity=".8" />
      <stop offset="1" stopColor="#8fb6c4" stopOpacity=".9" />
    </radialGradient>
    <radialGradient id="gGold" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#fffbd0" />
      <stop offset=".45" stopColor="#ffcf3a" />
      <stop offset="1" stopColor="#b87708" />
    </radialGradient>
    <radialGradient id="gMango" cx=".35" cy=".3" r=".9">
      <stop offset="0" stopColor="#fff3a0" />
      <stop offset=".5" stopColor="#ffb52e" />
      <stop offset="1" stopColor="#e0562f" />
    </radialGradient>
    <radialGradient id="gVig" cx=".5" cy=".5" r=".75">
      <stop offset=".45" stopColor="#5a2a08" stopOpacity="0" />
      <stop offset="1" stopColor="#3a1604" stopOpacity="1" />
    </radialGradient>
    <linearGradient id="gGrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c6e86a" />
      <stop offset=".4" stopColor="#8cc63f" />
      <stop offset="1" stopColor="#5a9a2a" />
    </linearGradient>
  </defs>
);

/** a warm darkening at the edges: the cellar before the torch works again. Never black */
export const Vignette: React.FC<{o: number}> = ({o}) => (o <= 0 ? null : <rect x={-20} y={-20} width={1960} height={1120} fill="url(#gVig)" opacity={o} />);

/* ---- small faces for little round things ---- */
const Mini: React.FC<{t: number; r: number; feel: Feel; seed: number; look?: number; ink?: string}> = ({t, r, feel, seed, look = 0.3, ink = NAVY}) => {
  const shut = feel === 'sleep' ? 1 : blink(t, seed),
    e = feel === 'shock' ? 1.3 : 1,
    k = r / 24;
  return (
    <g transform={`scale(${k})`}>
      {[-7.5, 7.5].map((d) =>
        shut > 0.6 || feel === 'joy' || feel === 'content' ? (
          <path key={d} d={`M${d - 4.5} -3q4.5 ${feel === 'joy' || feel === 'content' ? -6 : 4} 9 0`} stroke={ink} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-3} rx={5.2 * e} ry={6.4 * e} fill="#fff" stroke={ink} strokeWidth={1.3} />
            <circle cx={d + look * 2.2} cy={-2.4} r={3} fill={ink} />
            {feel === 'tired' && <path d={`M${d - 6} -8h12`} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />}
          </g>
        ),
      )}
      {feel === 'shock' ? (
        <ellipse cy={9} rx={3} ry={4} fill={ink} />
      ) : feel === 'joy' ? (
        <path d="M-7 5Q0 15 7 5Z" fill="#7c2f1a" stroke={ink} strokeWidth={1.3} strokeLinejoin="round" />
      ) : (
        <path d={feel === 'go' || feel === 'content' ? 'M-6 6Q0 11 6 6' : feel === 'tired' || feel === 'sad' ? 'M-6 10Q0 4 6 10' : 'M-4 8H4'} stroke={ink} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
export type Feel = 'go' | 'wait' | 'shock' | 'sleep' | 'joy' | 'tired' | 'sad' | 'content';

/** an electron: small, blue, with a minus. Not to scale */
export const Electron: React.FC<{t: number; x: number; y: number; r?: number; feel?: Feel; seed?: number; o?: number; look?: number; legs?: number}> = ({
  t, x, y, r = 22, feel = 'go', seed = 0, o = 1, look, legs = 0,
}) => {
  if (o <= 0 || r <= 0.5) return null;
  const k = r / 24,
    ph = t * 9 + seed * 3;
  return (
    <g transform={`translate(${x} ${y})`} opacity={cl(o)}>
      {legs > 0 &&
        [-1, 1].map((d) => (
          <path key={d} d={`M${d * 8 * k} ${18 * k}l${(Math.sin(ph + d) * 7 + d * 2) * k} ${11 * k}`} stroke={NAVY} strokeWidth={4 * k} strokeLinecap="round" opacity={legs} />
        ))}
      <circle r={r} fill="url(#gE)" stroke={NAVY} strokeWidth={2.2 * k} />
      <ellipse cx={-8 * k} cy={-12 * k} rx={7 * k} ry={3.6 * k} fill="#fff" opacity=".85" transform={`rotate(-26 ${-8 * k} ${-12 * k})`} />
      <Mini t={t} r={r} feel={feel} seed={seed} look={look ?? 0.3} />
      <g transform={`translate(${r * 0.72} ${-r * 0.72})`}>
        <circle r={r * 0.36} fill="#fff" stroke={NAVY} strokeWidth={1.6 * k} />
        <rect x={-r * 0.2} y={-r * 0.055} width={r * 0.4} height={r * 0.11} rx={r * 0.05} fill={NAVY} />
      </g>
    </g>
  );
};

/** an ion or an atom: zn = zinc atom, zn2 = zinc ion, cu2 = copper ion, plus / minus = the ions of the salt bridge */
export type IonKind = 'zn' | 'zn2' | 'cu2' | 'plus' | 'minus';
export const Ion: React.FC<{t: number; x: number; y: number; r?: number; kind: IonKind; feel?: Feel; seed?: number; o?: number; look?: number; badge?: number}> = ({
  t, x, y, r = 30, kind, feel = 'wait', seed = 0, o = 1, look, badge = 1,
}) => {
  if (o <= 0 || r <= 0.5) return null;
  const k = r / 24,
    fill = kind === 'zn' || kind === 'zn2' ? 'url(#gZn)' : kind === 'cu2' ? 'url(#gCuIon)' : kind === 'plus' ? 'url(#gPlus)' : 'url(#gMinus)',
    sym = kind === 'zn' || kind === 'zn2' ? 'Zn' : kind === 'cu2' ? 'Cu' : '',
    ch = kind === 'zn2' || kind === 'cu2' ? '2+' : kind === 'plus' ? '+' : kind === 'minus' ? '–' : '';
  return (
    <g transform={`translate(${x} ${y})`} opacity={cl(o)}>
      <circle r={r} fill={fill} stroke={NAVY} strokeWidth={2.2 * k} />
      <ellipse cx={-8 * k} cy={-12 * k} rx={7 * k} ry={3.6 * k} fill="#fff" opacity=".85" transform={`rotate(-26 ${-8 * k} ${-12 * k})`} />
      <Mini t={t} r={r * 0.9} feel={feel} seed={seed + 3} look={look ?? 0.3} />
      {sym && (
        <text y={r * 0.68} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.42} fill={NAVY} opacity={0.75}>
          {sym}
        </text>
      )}
      {ch && badge > 0 && (
        <g transform={`translate(${r * 0.78} ${-r * 0.74}) scale(${badge})`}>
          <circle r={r * 0.42} fill="#fff" stroke={NAVY} strokeWidth={1.8 * k} />
          <text y={r * 0.15} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * (ch.length > 1 ? 0.4 : 0.6)} fill={kind === 'minus' ? '#5b34c2' : '#c23a3a'}>
            {ch}
          </text>
        </g>
      )}
    </g>
  );
};

/** a brick of solid copper */
export const Brick: React.FC<{x: number; y: number; w?: number; o?: number; shine?: number}> = ({x, y, w = 80, o = 1, shine = 0}) => (
  <g transform={`translate(${x} ${y})`} opacity={cl(o)} strokeLinejoin="round">
    <path d={`M${-w / 2} ${-w * 0.22}L${-w * 0.3} ${-w * 0.42}H${w * 0.7}L${w / 2} ${-w * 0.22}Z`} fill="#ffc28a" stroke={INK} strokeWidth={w * 0.03} />
    <path d={`M${w / 2} ${-w * 0.22}L${w * 0.7} ${-w * 0.42}V${w * 0.02}L${w / 2} ${w * 0.22}Z`} fill="#9a4a1c" stroke={INK} strokeWidth={w * 0.03} />
    <rect x={-w / 2} y={-w * 0.22} width={w} height={w * 0.44} fill="url(#gCopperBar)" stroke={INK} strokeWidth={w * 0.03} />
    <rect x={-w * 0.42} y={-w * 0.16} width={w * 0.5} height={w * 0.06} rx={w * 0.03} fill="#fff" opacity=".55" />
    {shine > 0 && <Spark x={w * 0.35} y={-w * 0.3} r={w * 0.3 * shine} c="#fff6d0" />}
  </g>
);

/** the people who live in the two houses: zinc gives, copper takes. arms: 'give' holds out, 'grab' reaches, 'rest' on the tummy, 'up' cheers */
export const Elem: React.FC<{t: number; x: number; y: number; r?: number; el: 'zn' | 'cu'; mood?: Mood; arms?: 'give' | 'grab' | 'rest' | 'up' | 'shrug'; lx?: number; flip?: boolean; thin?: number; seed?: number}> = ({
  t, x, y, r = 90, el, mood = 'happy2', arms = 'rest', lx = 0, flip, thin = 1, seed = 0,
}) => {
  const k = r / 90,
    bob = Math.abs(sn(t, 1.3, seed)) * 4 * k,
    body = el === 'zn' ? 'url(#gZn)' : 'url(#gCu)',
    sleeve = el === 'zn' ? '#8e9ca8' : '#b8602a';
  const arm = (d: number) => {
    const sh: P = [d * r * 0.78 * thin, -r * 0.95];
    const end: P =
      arms === 'give'
        ? [d * r * 1.55, -r * (1.25 + 0.06 * sn(t, 0.9, d))]
        : arms === 'grab'
          ? [d * r * (1.45 + 0.12 * sn(t, 0.35, d * 0.25)), -r * (1.5 + 0.1 * sn(t, 0.35))]
          : arms === 'up'
            ? [d * r * 1.15, -r * (2.1 + 0.08 * sn(t, 0.5, d))]
            : arms === 'shrug'
              ? [d * r * 1.35, -r * 1.25]
              : [d * r * 0.4, -r * 0.62];
    return (
      <g key={d}>
        <path d={`M${sh[0]} ${sh[1]}Q${mix(sh[0], end[0], 0.5)} ${mix(sh[1], end[1], 0.2) + r * 0.25} ${end[0]} ${end[1]}`} stroke={INK} strokeWidth={r * 0.2} fill="none" strokeLinecap="round" />
        <path d={`M${sh[0]} ${sh[1]}Q${mix(sh[0], end[0], 0.5)} ${mix(sh[1], end[1], 0.2) + r * 0.25} ${end[0]} ${end[1]}`} stroke={sleeve} strokeWidth={r * 0.13} fill="none" strokeLinecap="round" />
        <circle cx={end[0]} cy={end[1]} r={r * 0.15} fill="#fff6ea" stroke={INK} strokeWidth={r * 0.04} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cy={r * 0.04} rx={r * 0.85} ry={r * 0.14} fill="#3a1a08" opacity=".25" />
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * r * 0.32} ${-r * 0.3}v${r * 0.26}h${d * r * 0.2}`} stroke={INK} strokeWidth={r * 0.12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <g transform={`translate(0 ${-bob})`}>
        {arms !== 'rest' && [-1, 1].map(arm)}
        <ellipse cy={-r * 1.05} rx={r * thin} ry={r} fill={body} stroke={INK} strokeWidth={r * 0.05} />
        <ellipse cx={-r * 0.38 * thin} cy={-r * 1.55} rx={r * 0.22 * thin} ry={r * 0.11} fill="#fff" opacity=".7" transform={`rotate(-28 ${-r * 0.38 * thin} ${-r * 1.55})`} />
        {el === 'zn' ? (
          <path d={`M${-r * 0.5} ${-r * 1.86}Q${-r * 0.1} ${-r * 2.3} ${r * 0.1} ${-r * 1.98}Q${r * 0.3} ${-r * 2.32} ${r * 0.52} ${-r * 1.84}`} stroke={INK} strokeWidth={r * 0.06} fill="#b9c6cf" strokeLinejoin="round" />
        ) : (
          <path d={`M${-r * 0.55} ${-r * 1.8}Q0 ${-r * 2.25} ${r * 0.55} ${-r * 1.8}L${r * 0.42} ${-r * 1.98}Q0 ${-r * 2.12} ${-r * 0.42} ${-r * 1.98}Z`} fill="#7a3210" stroke={INK} strokeWidth={r * 0.05} />
        )}
        <g transform={`translate(0 ${-r * 1.22}) scale(${flip ? -1 : 1} 1)`}>
          <Face t={t} r={r * 0.95} mood={mood} lx={flip ? -lx : lx} skin={el === 'zn' ? '#c9d3dc' : '#e0803e'} ink={NAVY} seed={seed + 1} gap={0.3} />
        </g>
        <g transform={`scale(${flip ? -1 : 1} 1)`}>
          <text y={-r * 0.42} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.36} fill={el === 'zn' ? '#46525d' : '#fff1de'}>
            {el === 'zn' ? 'Zn' : 'Cu'}
          </text>
        </g>
        {arms === 'rest' && [-1, 1].map(arm)}
      </g>
    </g>
  );
};

/** a little storybook house drawn in code, for the hill and the diagrams; light = its porch lamp */
export const House: React.FC<{t: number; x: number; y: number; s?: number; el: 'zn' | 'cu'; light?: number}> = ({t, x, y, s = 1, el, light = 0}) => {
  const wall = el === 'zn' ? '#c3ccd4' : '#d98a5c',
    wall2 = el === 'zn' ? '#97a4af' : '#a85a34',
    roof = el === 'zn' ? '#7d8b97' : '#b4532a',
    roof2 = el === 'zn' ? '#5c6873' : '#7f3417';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <ellipse cy={4} rx={130} ry={14} fill="#2a3a10" opacity=".25" stroke="none" />
      <rect x={-100} y={-150} width={200} height={150} fill={wall} />
      <rect x={60} y={-150} width={40} height={150} fill={wall2} stroke="none" />
      <path d="M-122 -142L0 -236L122 -142Z" fill={roof} />
      <path d="M0 -236L122 -142H60Z" fill={roof2} stroke="none" />
      <rect x={40} y={-236} width={26} height={50} fill={roof2} />
      <rect x={-24} y={-84} width={48} height={84} rx={6} fill="#6b3a1e" />
      <circle cx={14} cy={-42} r={4} fill="#ffd23a" stroke="none" />
      {[-66, 66].map((wx) => (
        <g key={wx}>
          <rect x={wx - 22} y={-118} width={44} height={40} fill={mixc('#7fb0d0', '#fff0a8', light)} />
          <path d={`M${wx} -118v40M${wx - 22} -98h44`} strokeWidth={3} />
        </g>
      ))}
      <rect x={-50} y={-110} width={14} height={14} rx={3} fill={mixc('#8a7a5a', '#fff2a0', light)} />
    </g>
  );
};

/** a wire as a list of points; things move along it by pixels */
export const pathLen = (pts: P[]) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
export const along = (pts: P[], u: number): [number, number, number] => {
  let left = u;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1],
      [bx, by] = pts[i],
      l = Math.hypot(bx - ax, by - ay);
    if (left <= l || i === pts.length - 1) {
      const q = l ? cl(left / l) : 0;
      return [mix(ax, bx, q), mix(ay, by, q), (Math.atan2(by - ay, bx - ax) * 180) / Math.PI];
    }
    left -= l;
  }
  return [pts[0][0], pts[0][1], 0];
};
export const Wire: React.FC<{pts: P[]; w?: number; grow?: number; c?: string; o?: number}> = ({pts, w = 12, grow = 1, c = '#e0803e', o = 1}) => {
  if (grow <= 0) return null;
  const d = 'M' + pts.map((p) => p.join(' ')).join('L'),
    L = pathLen(pts);
  const dash = grow < 1 ? {strokeDasharray: `${L * grow} ${L + 10}`} : {};
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      <path d={d} stroke={INK} strokeWidth={w + 7} {...dash} />
      <path d={d} stroke={c} strokeWidth={w} {...dash} />
      <path d={d} stroke="#ffe2c4" strokeWidth={w * 0.28} transform={`translate(0 ${-w * 0.22})`} opacity=".8" {...dash} />
    </g>
  );
};
/** electrons running along a wire. shift = how far they have gone; n per wire */
export const Flow: React.FC<{t: number; pts: P[]; shift: number; n?: number; r?: number; feel?: Feel; o?: number; legs?: number; from?: number; to?: number}> = ({
  t, pts, shift, n = 10, r = 20, feel = 'go', o = 1, legs = 0, from = 0, to = 1,
}) => {
  const L = pathLen(pts);
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const u = ((((i * L) / n + shift) % L) + L) % L,
          q = u / L;
        if (q < from || q > to) return null;
        const [x, y] = along(pts, u),
          edge = cl(Math.min(q - from, to - q) * 14);
        return <Electron key={i} t={t} x={x} y={y - r * 0.1} r={r * edge} feel={feel} seed={i} o={o} legs={legs} look={1} />;
      })}
    </g>
  );
};
/** a hanging light bulb; its glass top is at x,y-r */
export const Bulb: React.FC<{t: number; x: number; y: number; r?: number; on: number; mood?: Mood}> = ({t, x, y, r = 60, on, mood}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 2.6) * 2})`} strokeLinejoin="round">
    {on > 0 && <Glow x={0} y={0} r={r * 4.5} c="#ffe48a" o={on * (0.85 + 0.1 * sn(t, 0.5))} />}
    {on > 0.05 &&
      [...Array(10)].map((_, i) => (
        <rect key={i} x={-r * 0.05} y={-r * (1.4 + 0.12 * sn(t, 0.7, i / 4))} width={r * 0.1} height={r * 0.32 * on} rx={r * 0.05} fill="#fff3b0" transform={`rotate(${i * 36 + 18})`} />
      ))}
    <rect x={-r * 0.36} y={-r * 1.55} width={r * 0.72} height={r * 0.5} rx={r * 0.08} fill="url(#gSteel)" stroke={INK} strokeWidth={r * 0.05} />
    <path d={`M${-r * 0.36} ${-r * 1.38}h${r * 0.72}M${-r * 0.36} ${-r * 1.22}h${r * 0.72}`} stroke={INK} strokeWidth={r * 0.04} />
    <path d={`M${-r * 0.36} ${-r * 1.05}Q${-r * 0.4} ${-r * 0.8} ${-r * 0.8} ${-r * 0.4}A${r * 0.86} ${r * 0.86} 0 1 0 ${r * 0.8} ${-r * 0.4}Q${r * 0.4} ${-r * 0.8} ${r * 0.36} ${-r * 1.05}Z`} fill={on > 0.3 ? 'url(#gBulbOn)' : 'url(#gBulbOff)'} stroke={on > 0.3 ? '#c07a10' : '#3c6474'} strokeWidth={r * 0.05} />
    <path d={`M${-r * 0.2} ${-r * 1.05}L${-r * 0.24} ${-r * 0.2}q${r * 0.12} ${-r * 0.2} ${r * 0.24} 0t${r * 0.24} 0L${r * 0.2} ${-r * 1.05}`} fill="none" stroke={mixc('#5a6f78', '#ff7a10', on)} strokeWidth={r * (0.05 + 0.04 * on)} />
    <ellipse cx={-r * 0.45} cy={-r * 0.25} rx={r * 0.11} ry={r * 0.26} fill="#fff" opacity=".8" transform={`rotate(24 ${-r * 0.45} ${-r * 0.25})`} />
    {mood && (
      <g transform={`translate(0 ${-r * 0.05})`}>
        <Face t={t} r={r * 0.8} mood={mood} skin={on > 0.3 ? '#fff0a0' : '#d6ecf2'} ink={NAVY} seed={4} gap={0.3} />
      </g>
    )}
  </g>
);

/** the torch: coral body, brass head. It points along +x; x,y is the middle of the grip */
export const Torch: React.FC<{t: number; x: number; y: number; s?: number; a?: number; on?: number; beam?: number; flick?: number; face?: Mood}> = ({t, x, y, s = 1, a = 0, on = 0, beam = 900, flick = 0, face}) => {
  const f = on * (flick ? (rnd(Math.floor(t * 16)) > flick ? 1 : 0.15) : 1);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      {f > 0 && (
        <g opacity={f}>
          <defs>
            <linearGradient id="gBeam" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#fffbe0" stopOpacity=".85" />
              <stop offset=".6" stopColor="#fff0b0" stopOpacity=".35" />
              <stop offset="1" stopColor="#fff0b0" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`M90 -26L${90 + beam} ${-beam * 0.3}L${90 + beam} ${beam * 0.3}L90 26Z`} fill="url(#gBeam)" />
          <path d={`M90 -18L${90 + beam * 0.8} ${-beam * 0.14}L${90 + beam * 0.8} ${beam * 0.14}L90 18Z`} fill="url(#gBeam)" />
          <Glow x={96} y={0} r={90} c="#fff6c0" />
        </g>
      )}
      <rect x={-70} y={-17} width={120} height={34} rx={10} fill="url(#gCoral)" stroke={INK} strokeWidth={4} />
      {[-46, -30, -14].map((q) => (
        <path key={q} d={`M${q} -16v32`} stroke="#9c2f28" strokeWidth={4} />
      ))}
      <rect x={4} y={-24} width={22} height={12} rx={4} fill="url(#gBrass)" stroke={INK} strokeWidth={3} />
      <path d="M48 -19L84 -30V30L48 19Z" fill="url(#gBrass)" stroke={INK} strokeWidth={4} />
      <rect x={82} y={-32} width={12} height={64} rx={5} fill={f > 0 ? '#fffbe0' : '#cfe3ea'} stroke={INK} strokeWidth={4} />
      <rect x={-62} y={-12} width={100} height={6} rx={3} fill="#fff" opacity=".4" />
      {face && (
        <g transform="translate(-10 2) scale(.9)">
          <Face t={t} r={30} mood={face} skin="#ef6a55" ink={NAVY} seed={9} gap={0.32} />
        </g>
      )}
    </g>
  );
};

/** a sealed torch cell standing up; cut = how far it is cut open (zinc case, manganese dioxide paste, carbon rod) */
export const DryCell: React.FC<{t: number; x: number; y: number; h?: number; a?: number; cut?: number; turn?: number; face?: Mood; stamp?: number}> = ({t, x, y, h = 300, a = 0, cut = 0, turn = 0, face, stamp = 0}) => {
  const w = h * 0.42,
    band = ((turn % 1) + 1) % 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round">
      <ellipse cy={h * 0.02} rx={w * 0.7} ry={w * 0.12} fill="#2a1206" opacity=".3" />
      <rect x={-w * 0.13} y={-h - h * 0.06} width={w * 0.26} height={h * 0.08} rx={w * 0.05} fill="url(#gSteel)" stroke={INK} strokeWidth={h * 0.012} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w * 0.12} fill="url(#gRoyal)" stroke={INK} strokeWidth={h * 0.014} />
      <rect x={-w / 2} y={-h} width={w} height={h * 0.16} rx={w * 0.1} fill="url(#gSteel)" stroke={INK} strokeWidth={h * 0.012} />
      <rect x={-w / 2} y={-h * 0.1} width={w} height={h * 0.1} rx={w * 0.08} fill="url(#gSteel)" stroke={INK} strokeWidth={h * 0.012} />
      <rect x={-w * 0.5 + band * w * 0.8} y={-h * 0.82} width={w * 0.12} height={h * 0.68} fill="#fff" opacity={0.35 * Math.sin(band * Math.PI)} />
      <rect x={-w * 0.5} y={-h * 0.55} width={w} height={h * 0.16} fill="#ffd23a" opacity=".95" />
      <text y={-h * 0.43} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={h * 0.11} fill={NAVY}>
        1.5V
      </text>
      {face && (
        <g transform={`translate(0 ${-h * 0.7})`}>
          <Face t={t} r={w * 0.75} mood={face} skin="#2e48c9" ink="#ffffff" seed={2} gap={0.32} />
        </g>
      )}
      {cut > 0 && (
        <g opacity={cl(cut * 2)}>
          <clipPath id="dcut">
            <rect x={-w * 0.13} y={-h * 1.1} width={w * 0.73 * cl(cut * 1.2)} height={h * 1.2} />
          </clipPath>
          <g clipPath="url(#dcut)">
            <rect x={-w / 2} y={-h * 0.92} width={w} height={h * 0.88} rx={w * 0.1} fill="url(#gZn)" stroke={INK} strokeWidth={h * 0.012} />
            <rect x={-w * 0.4} y={-h * 0.86} width={w * 0.8} height={h * 0.78} rx={w * 0.08} fill="#3a3330" stroke={INK} strokeWidth={h * 0.01} />
            {[...Array(14)].map((_, i) => (
              <circle key={i} cx={-w * 0.3 + rnd(i) * w * 0.6} cy={-h * 0.8 + rnd(i * 3) * h * 0.68} r={h * 0.008} fill="#6a5d52" />
            ))}
            <rect x={-w * 0.1} y={-h * 1.02} width={w * 0.2} height={h * 0.9} rx={w * 0.06} fill="#7d8690" stroke={INK} strokeWidth={h * 0.01} />
            <rect x={-w * 0.07} y={-h * 0.98} width={w * 0.04} height={h * 0.8} rx={w * 0.02} fill="#fff" opacity=".6" />
          </g>
        </g>
      )}
      {stamp > 0 && (
        <g transform={`translate(0 ${-h * 0.3}) rotate(-12) scale(${(1.9 - 0.9 * stamp) * h / 300 * 0.72})`} opacity={cl(stamp * 3)}>
          <rect x={-215} y={-40} width={430} height={80} rx={10} fill="#fff" fillOpacity=".9" stroke="#d6283a" strokeWidth={8} />
          <text y={16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill="#d6283a">
            PRIMARY CELL
          </text>
        </g>
      )}
    </g>
  );
};

/** a voltmeter: v volts on a dial from 0 to max, with a digital window */
export const Meter: React.FC<{t: number; x: number; y: number; s?: number; v: number; max?: number; ticks?: number[]; digits?: boolean}> = ({t, x, y, s = 1, v, max = 1.5, ticks = [0, 0.5, 1, 1.5], digits = true}) => {
  const g = (q: number) => (-150 + (q / max) * 120) * (Math.PI / 180),
    jit = v > 0.02 ? sn(t, 0.23) * 0.006 * max : 0,
    na = g(cl(v + jit, 0, max));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cy={120} rx={170} ry={18} fill="#2a1206" opacity=".25" />
      <rect x={-160} y={-130} width={320} height={250} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={6} />
      <rect x={-160} y={60} width={320} height={60} rx={0} fill="#ffd23a" stroke={INK} strokeWidth={6} />
      <path d="M-160 60V86A34 34 0 0 0 -126 120H126A34 34 0 0 0 160 86V60Z" fill="#ffd23a" stroke={INK} strokeWidth={6} />
      <path d={`M${Math.cos(g(0)) * 120} ${40 + Math.sin(g(0)) * 120}A120 120 0 0 1 ${Math.cos(g(max)) * 120} ${40 + Math.sin(g(max)) * 120}`} fill="none" stroke={NAVY} strokeWidth={5} />
      {ticks.map((q) => (
        <g key={q}>
          <path d={`M${Math.cos(g(q)) * 108} ${40 + Math.sin(g(q)) * 108}L${Math.cos(g(q)) * 128} ${40 + Math.sin(g(q)) * 128}`} stroke={NAVY} strokeWidth={5} />
          <text x={Math.cos(g(q)) * 88} y={52 + Math.sin(g(q)) * 88} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={28} fill={NAVY}>
            {q}
          </text>
        </g>
      ))}
      <path d={`M0 40L${Math.cos(na) * 118} ${40 + Math.sin(na) * 118}`} stroke="#d6283a" strokeWidth={7} strokeLinecap="round" />
      <circle cy={40} r={12} fill={NAVY} />
      {!digits && (
        <text y={106} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY}>
          V
        </text>
      )}
      {digits && (
        <text y={106} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={44} fill={NAVY}>
          {(Math.round(Math.max(0, v) * 10) / 10).toFixed(1) + ' V'}
        </text>
      )}
    </g>
  );
};

/** a tea glass of solution with a metal strip in it. x,y = middle of the bottom */
export const Glass: React.FC<{t: number; x: number; y: number; h?: number; blue?: number; strip?: 'zn' | 'cu' | null; signs?: number; sign?: '+' | '–'; seed?: number; stripW?: number}> = ({
  t, x, y, h = 260, blue = 0, strip = null, signs = 0, sign = '+', seed = 0, stripW = 1,
}) => {
  const wb = h * 0.62,
    wt = h * 0.78,
    lv = h * 0.7,
    col = mixc('#e8f6fb', '#3aa0e0', blue),
    k = h / 260;
  const sideAt = (yy: number) => mix(wb, wt, yy / h) / 2;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={4} rx={wb * 0.62} ry={h * 0.04} fill="#2a1206" opacity=".25" />
      <path d={`M${-wb / 2} 0L${-sideAt(lv)} ${-lv}H${sideAt(lv)}L${wb / 2} 0Z`} fill={col} opacity={0.88} />
      <ellipse cy={-lv} rx={sideAt(lv)} ry={h * 0.035} fill={mixc('#ffffff', '#7fc8f2', blue)} opacity=".9" />
      {strip && (
        <g>
          <rect x={-h * 0.06 * stripW} y={-h * 1.05} width={h * 0.12 * stripW} height={h * 0.98} rx={4 * k} fill={strip === 'zn' ? 'url(#gSteel)' : 'url(#gCopperBar)'} stroke={INK} strokeWidth={3 * k} />
          <text y={-h * 0.84} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={h * 0.075} fill={strip === 'zn' ? '#3d4852' : '#fff1de'}>
            {strip === 'zn' ? 'Zn' : 'Cu'}
          </text>
        </g>
      )}
      {signs > 0 &&
        [...Array(Math.round(signs * 9))].map((_, i) => (
          <text key={i} x={(rnd(i + seed) - 0.5) * wb * 0.8} y={-lv * (0.15 + 0.7 * rnd(i * 3 + seed)) + sn(t, 1.4, rnd(i)) * 4} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={h * 0.14} fill={sign === '+' ? '#d6283a' : '#5b34c2'} stroke="#fff" strokeWidth={h * 0.02} paintOrder="stroke">
            {sign}
          </text>
        ))}
      <path d={`M${-wb / 2} 0L${-wt / 2} ${-h}H${wt / 2}L${wb / 2} 0Z`} fill="url(#gGlass)" stroke="#5f8796" strokeWidth={4 * k} />
      {[0.25, 0.5, 0.75].map((q) => (
        <path key={q} d={`M${-sideAt(h * q) + 6 * k} ${-h * q}H${sideAt(h * q) - 6 * k}`} stroke="#fff" strokeWidth={2 * k} opacity=".35" />
      ))}
      <path d={`M${-wt / 2 + 10 * k} ${-h * 0.9}L${-wb / 2 + 12 * k} ${-h * 0.15}`} stroke="#fff" strokeWidth={7 * k} strokeLinecap="round" opacity=".7" />
      <ellipse cy={-h} rx={wt / 2} ry={h * 0.04} fill="none" stroke="#5f8796" strokeWidth={4 * k} />
    </g>
  );
};

/** a brass market scale; tilt > 0 drops the right pan. children get pan(d): where the top of a pan is, d = -1 left, 1 right */
export const Scale: React.FC<{x: number; y: number; s?: number; tilt?: number; children?: (pan: (d: number) => P) => any}> = ({x, y, s = 1, tilt = 0, children}) => {
  const g = (tilt * Math.PI) / 180,
    end = (d: number): P => [d * 170 * Math.cos(g), -300 - d * 170 * Math.sin(g)];
  const pan = (d: number): P => {
    const [ex, ey] = end(d);
    return [x + ex * s, y + (ey + 150) * s];
  };
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
        <ellipse cy={6} rx={130} ry={16} fill="#2a1206" opacity=".25" stroke="none" />
        <path d="M-90 0Q-80 -36 0 -36Q80 -36 90 0Z" fill="url(#gBrass)" />
        <rect x={-12} y={-310} width={24} height={280} fill="url(#gBrassH)" />
        <path d="M0 -340l14 26h-28z" fill="url(#gBrass)" />
        <g transform={`translate(0 -300) rotate(${-tilt})`}>
          <rect x={-180} y={-9} width={360} height={18} rx={9} fill="url(#gBrass)" />
          <circle r={16} fill="url(#gBrass)" />
        </g>
        {[-1, 1].map((d) => {
          const [ex, ey] = end(d);
          return (
            <g key={d}>
              <path d={`M${ex} ${ey}L${ex - 70} ${ey + 150}M${ex} ${ey}L${ex + 70} ${ey + 150}`} strokeWidth={3} fill="none" />
              <path d={`M${ex - 90} ${ey + 150}Q${ex} ${ey + 200} ${ex + 90} ${ey + 150}Z`} fill="url(#gBrass)" />
            </g>
          );
        })}
      </g>
      {children && children(pan)}
    </g>
  );
};
export const Mango: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M-48 -10Q-50 -62 0 -64Q52 -62 56 -20Q58 22 10 30Q-44 34 -48 -10Z" fill="url(#gMango)" />
    <path d="M4 -62q4 -14 0 -22" fill="none" strokeWidth={5} />
    <path d="M4 -78Q30 -98 52 -80Q28 -66 4 -78Z" fill="#6fb33a" />
    <ellipse cx={-20} cy={-36} rx={12} ry={7} fill="#fff" opacity=".6" stroke="none" transform="rotate(-30 -20 -36)" />
  </g>
);

/** a small cousin, seen only as a shadow; h = height on screen */
export const Cousin: React.FC<{t: number; x: number; y: number; h?: number; seed?: number; o?: number; bob?: number; lean?: number}> = ({t, x, y, h = 160, seed = 0, o = 0.55, bob = 1, lean = 0}) => {
  const k = h / 160,
    j = Math.abs(sn(t, 0.55, rnd(seed))) * 10 * bob,
    pig = rnd(seed * 3.1) > 0.5;
  return (
    <g transform={`translate(${x} ${y - j * k}) rotate(${lean}) scale(${k})`} opacity={o * 0.85} fill="#8466a6">
      <circle cy={-128} r={28} />
      {pig && <circle cx={-26} cy={-140} r={11} />}
      {pig && <circle cx={26} cy={-140} r={11} />}
      <path d="M-26 -98Q-34 -40 -40 0H40Q34 -40 26 -98Q0 -106 -26 -98Z" />
      <path d={`M-24 -90L-48 ${-60 - j * 2}M24 -90L48 ${-60 - j * 2}`} stroke="#8466a6" strokeWidth={12} strokeLinecap="round" />
    </g>
  );
};

/** a phone that charges */
export const Phone: React.FC<{t: number; x: number; y: number; s?: number; fill: number; a?: number}> = ({t, x, y, s = 1, fill, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-80} y={-150} width={160} height={300} rx={26} fill="#1c2340" stroke={INK} strokeWidth={5} />
    <rect x={-68} y={-130} width={136} height={256} rx={14} fill="#bfe6ff" />
    <rect x={-34} y={-70} width={68} height={130} rx={10} fill="#fff" stroke={NAVY} strokeWidth={5} />
    <rect x={-14} y={-82} width={28} height={14} rx={4} fill={NAVY} />
    <rect x={-26} y={52 - 116 * fill} width={52} height={116 * fill} rx={6} fill={fill > 0.95 ? '#3fcf6a' : '#7ad35a'} />
    <path d="M6 -48L-14 2H2L-6 40L18 -14H2Z" fill="#ffd23a" stroke={NAVY} strokeWidth={3} opacity={0.6 + 0.4 * Math.abs(sn(t, 0.8))} />
  </g>
);

/** the kit box from under the bed */
export const KitBox: React.FC<{x: number; y: number; s?: number; lid?: number}> = ({x, y, s = 1, lid = 0}) => {
  const lh = mix(0, 130, cl(lid));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
      <defs>
        <linearGradient id="gKit" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#6f8cff" />
          <stop offset=".45" stopColor="#3550d6" />
          <stop offset="1" stopColor="#22359a" />
        </linearGradient>
      </defs>
      <ellipse cy={6} rx={235} ry={20} fill="#2a1206" opacity=".25" stroke="none" />
      {/* the open lid stands up behind the box, its lining showing */}
      {lh > 2 && (
        <g>
          <path d={`M-206 -120L-196 ${-120 - lh}H196L206 -120Z`} fill="url(#gKit)" />
          <path d={`M-186 -126L-178 ${-114 - lh}H178L186 -126Z`} fill="#ffe7a8" strokeWidth={3} />
          <path d={`M-150 ${-120 - lh * 0.55}H150`} stroke="#e7c06a" strokeWidth={4} />
        </g>
      )}
      <rect x={-210} y={-120} width={420} height={120} rx={16} fill="url(#gKit)" />
      {lh > 2 && <rect x={-196} y={-120} width={392} height={18} rx={6} fill="#1a2a78" strokeWidth={3} />}
      {lh <= 2 && <rect x={-214} y={-132} width={428} height={30} rx={12} fill="#6f8cff" />}
      <rect x={-196} y={-90} width={392} height={10} rx={5} fill="#fff" opacity=".35" stroke="none" />
      {/* brass corners and latches */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 210} -40V-6Q${d * 210} 0 ${d * 204} 0H${d * 172}`} fill="none" stroke="url(#gBrass)" strokeWidth={10} strokeLinecap="round" />
          <rect x={d * 120 - 16} y={-108} width={32} height={30} rx={6} fill="url(#gBrass)" strokeWidth={4} />
        </g>
      ))}
      {/* the label: a flask, not a word */}
      <rect x={-58} y={-82} width={116} height={64} rx={10} fill="#fff6d8" strokeWidth={4} />
      <path d="M-10 -74H10V-60L26 -30Q28 -24 22 -24H-22Q-28 -24 -26 -30L-10 -60Z" fill="#7fd3f0" strokeWidth={4} />
      <path d="M-18 -36H18" stroke="#3aa0e0" strokeWidth={6} />
    </g>
  );
};

/** the handkerchief strip: from a to b, sagging between */
export const Strip: React.FC<{a: P; b: P; sag?: number; grow?: number; wet?: number}> = ({a, b, sag = 120, grow = 1, wet = 0}) => {
  if (grow <= 0) return null;
  const m: P = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag];
  const d = `M${a[0]} ${a[1]}Q${m[0]} ${m[1]} ${b[0]} ${b[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={34} pathLength={1} strokeDasharray={`${grow} 2`} />
      <path d={d} stroke={mixc('#ffffff', '#dff1fa', wet)} strokeWidth={26} pathLength={1} strokeDasharray={`${grow} 2`} />
      <path d={d} stroke="#ef6a55" strokeWidth={4} pathLength={1} strokeDasharray={`0.02 0.05`} opacity={grow} />
    </g>
  );
};
/** the point at q (0 to 1) along a strip */
export const stripPt = (a: P, b: P, q: number, sag = 120): P => {
  const m: P = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag];
  return [(1 - q) ** 2 * a[0] + 2 * (1 - q) * q * m[0] + q * q * b[0], (1 - q) ** 2 * a[1] + 2 * (1 - q) * q * m[1] + q * q * b[1]];
};

/** a gold-foil chocolate coin; open = how far it is unwrapped */
export const ChocCoin: React.FC<{x: number; y: number; r?: number; a?: number; f?: number}> = ({x, y, r = 30, a = 0, f = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(1 ${f})`}>
    <circle r={r} fill="#b87708" stroke={INK} strokeWidth={r * 0.08} />
    <circle r={r * 0.92} fill="url(#gGold)" />
    <circle r={r * 0.68} fill="none" stroke="#c98a10" strokeWidth={r * 0.08} />
    <Star x={0} y={0} r={r * 0.42} c="#d0920e" />
    <path d={`M${-r * 0.6} ${-r * 0.3}A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.1} ${-r * 0.68}`} stroke="#fff" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" opacity=".8" />
  </g>
);
export const Wrapper: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 30, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M${-r} ${-r * 0.3}L${-r * 0.4} ${-r * 0.8}L${r * 0.6} ${-r * 0.5}L${r} ${r * 0.2}L${r * 0.2} ${r * 0.7}L${-r * 0.8} ${r * 0.4}Z`} fill="url(#gGold)" stroke={INK} strokeWidth={r * 0.07} strokeLinejoin="round" />
    <path d={`M${-r * 0.4} ${-r * 0.3}L${r * 0.3} ${r * 0.2}`} stroke="#b87708" strokeWidth={r * 0.08} />
  </g>
);

/** a small wooden sign on a post, swinging in on a word */
export const Sign: React.FC<{t: number; a: number; x: number; y: number; s?: number; c?: string; children: string}> = ({t, a, x, y, s = 1, c = '#fff6e0', children}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.5, back),
    sw = Math.exp(-(t - a) * 2.2) * Math.sin((t - a) * 9) * 22,
    w = children.length * 38 + 70;
  return (
    <g transform={`translate(${x} ${y - (1 - p) * 260}) scale(${s})`} strokeLinejoin="round">
      <rect x={-w / 2 - 14} y={-14} width={w + 28} height={14} rx={6} fill="#7a4a24" stroke={INK} strokeWidth={4} />
      <g transform={`rotate(${sw})`}>
        <path d={`M${-w / 2 + 30} 0V40M${w / 2 - 30} 0V40`} stroke={INK} strokeWidth={4} />
        <rect x={-w / 2} y={40} width={w} height={86} rx={14} fill={c} stroke={INK} strokeWidth={6} />
        <text y={102} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={56} fill={NAVY}>
          {children}
        </text>
      </g>
    </g>
  );
};

/** a magnifying glass */
export const Lens: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <rect x={-14} y={70} width={28} height={110} rx={12} fill="#7a3a1c" stroke={INK} strokeWidth={5} />
    <circle r={78} fill="#dff3ff" fillOpacity=".35" stroke="url(#gBrass)" strokeWidth={18} />
    <circle r={78} fill="none" stroke={INK} strokeWidth={4} />
    <circle r={88} fill="none" stroke={INK} strokeWidth={4} />
    <path d="M-44 -30A54 54 0 0 1 -10 -54" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" />
  </g>
);

/** a white chalk line that draws itself: grow from 0 to 1 */
export const Chalk: React.FC<{d: string; grow: number; w?: number; c?: string}> = ({d, grow, w = 9, c = '#fffdf2'}) =>
  grow <= 0 ? null : (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#8a6a4a" strokeWidth={w + 4} opacity=".25" pathLength={1} strokeDasharray={`${grow} 2`} />
      <path d={d} stroke={c} strokeWidth={w} pathLength={1} strokeDasharray={`${grow} 2`} />
    </g>
  );

/** a big hand-drawn question mark */
export const Quest: React.FC<{t: number; x: number; y: number; s?: number; p: number; c?: string}> = ({t, x, y, s = 1, p, c = '#ffd23a'}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 1.6) * 6}) rotate(${sn(t, 2.2) * 6}) scale(${s * p})`}>
      <text textAnchor="middle" y={60} fontFamily={fontFamily} fontWeight={800} fontSize={180} fill={c} stroke={NAVY} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">
        ?
      </text>
    </g>
  );

/** small note in the corner: not to scale, simplified */
export const Note: React.FC<{x?: number; y?: number; o?: number; children: string}> = ({x = 1840, y = 1010, o = 1, children}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <text x={x} y={y} textAnchor="end" fontFamily={fontFamily} fontWeight={700} fontSize={30} fill="#fffaf0" stroke={NAVY} strokeWidth={6} paintOrder="stroke" strokeLinejoin="round">
        {children}
      </text>
    </g>
  );

/** a short title on a navy card, never on a face */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 56, c = '#fffaf0', fg = NAVY, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[A-Z0-9]/.test(ch) ? 0.74 : /[ .,]/.test(ch) ? 0.32 : 0.6), 0) * s + s * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(${sn(t, 3.3) * 0.8})`}>
      <rect x={-w / 2 + 8} y={-s * 0.82 + 10} width={w} height={s * 1.64} rx={s * 0.4} fill={NAVY} opacity=".25" />
      <rect x={-w / 2} y={-s * 0.82} width={w} height={s * 1.64} rx={s * 0.4} fill={c} stroke={NAVY} strokeWidth={6} />
      <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};
