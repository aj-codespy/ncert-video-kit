// The sets (living room, verandah, desk) and the smaller props of this film
import React from 'react';
import {Pic, cl, eio, eo, fontFamily, mix, pr, rnd, sn, type P, type View} from '@kit';
import {
  ACC,
  Above,
  BigI,
  Cat,
  CatHead,
  CatLeap,
  CatNap,
  Clock,
  Curtain,
  Dots,
  EDGE,
  FL,
  FLOOR,
  GOLD,
  INK,
  Marks,
  N,
  NAVY,
  RED,
  RohanBat,
  Scrawl,
  TY,
  Table,
  Tx,
  VS,
  Vase,
  World,
  accident,
  useUid,
  type CatMood,
  type Feel,
  type VFace,
} from './cast';

/* ---- sets ---- */
/** everything in the living room that this film adds to the painting. u = where the accident is (see `accident`) */
export const Living: React.FC<{
  t: number;
  u?: number;
  m?: number;
  ring?: number;
  marks?: number;
  rohan?: Feel | false;
  rh?: {hop?: number; lx?: number; ly?: number; thread?: boolean};
  cat?: boolean;
  vase?: VFace | false;
  pile?: boolean;
  curtain?: boolean;
  behind?: any;
  lit?: (i: number) => number;
  hop?: (i: number) => number;
  catMood?: CatMood;
  clock?: boolean;
}> = ({t, u = -1, m = 0, ring = 0, marks = N, rohan = 'happy', rh, cat = true, vase = {}, pile = true, curtain = true, behind, lit, hop, catMood, clock = true}) => {
  const A = accident(u),
    c = A.cat;
  return (
    <g>
      {curtain && <Curtain t={t} wave={A.hit} swing={A.swing + (u < 0 ? sn(t, 4) * 2 : 0)} gone={A.gone} behind={behind} />}
      {clock && <Clock t={t} x={583} y={296} r={64} m={m} ring={ring} />}
      {vase && pile && A.vase.broken && <Vase t={t} x={236} y={FL - 6} s={VS * 0.92} lay={FLOOR} p={1} {...vase} />}
      <Table a={Math.sin(A.table * 0.6) * 0.8} dy={-Math.abs(A.table)}>
        <Marks n={marks} lit={lit} hop={hop} />
        {vase && u < ACC.tip && <Vase t={t} x={EDGE} y={TY} s={VS} {...vase} />}
      </Table>
      {vase && u >= ACC.tip && !A.vase.broken && <Vase t={t} x={A.vase.x} y={A.vase.y} a={A.vase.a} s={VS} {...vase} />}
      {cat &&
        (c.st === 0 ? (
          <CatNap t={t} x={948} y={FL + 4} s={0.82} up={A.wake} />
        ) : (
          <g>
            <Pillow x={948} y={FL + 4} s={0.82} />
            {c.st === 1 && <CatLeap t={t} x={c.x} y={c.y} a={mix(62, 30, pr(u, ACC.leap, ACC.bite))} s={0.78} />}
            {c.st === 2 && <CatLeap t={t} x={c.x} y={c.y - 30} a={mix(26, -12, cl((u - ACC.bite) / 0.35))} s={0.78} bite mood="wow" />}
            {c.st === 3 && <Cat t={t} x={c.x} y={c.y + 2} s={0.76} flip bite mood={catMood || 'wow'} lx={-0.3} />}
          </g>
        ))}
      {rohan && <RohanBat t={t} lift={A.lift} through={A.through} mood={rohan} {...rh} />}
    </g>
  );
};
export const Pillow: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#6fb7e8'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round">
    <ellipse cy={4} rx={150} ry={14} fill="#5a4580" opacity={0.2} stroke="none" />
    <path d="M-138 0Q-152 -40 -122 -44Q0 -36 122 -44Q152 -40 138 0Q0 14 -138 0Z" fill={c} />
    <path d="M-122 -30Q0 -22 122 -30" fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />
  </g>
);
export const VY = 893; // the far edge of the table on the verandah
/** the verandah: children stand behind the table, `on` lies on it */
export const Tea: React.FC<{t: number; v: View; on?: any; children?: any; blur?: boolean}> = ({v, on, children, blur}) => (
  <World id={blur ? 'verandah_blur' : 'verandah'} v={v}>
    <Above y={VY}>{children}</Above>
    {on}
  </World>
);
export const DY = 912;
/** the desk in the study */
export const Desk: React.FC<{t: number; v: View; on?: any; children?: any}> = ({v, on, children}) => (
  <World id="study" v={v}>
    <Above y={DY}>{children}</Above>
    {on}
  </World>
);

/* ---- light and fuss ---- */
export const Beams: React.FC<{t: number; x: number; y: number; r?: number; o?: number; c?: string; n?: number}> = ({t, x, y, r = 1300, o = 0.4, c = '#fff3b0', n = 14}) => {
  const id = useUid('bm');
  return o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${t * 7})`} opacity={o}>
      <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={r}>
        <stop offset="0" stopColor={c} />
        <stop offset=".55" stopColor={c} stopOpacity=".7" />
        <stop offset="1" stopColor={c} stopOpacity="0" />
      </radialGradient>
      {[...Array(n)].map((_, i) => {
        const a = (i / n) * Math.PI * 2,
          w = (Math.PI / n) * (0.6 + 0.3 * rnd(i));
        return <path key={i} d={`M0 0L${Math.cos(a - w / 2) * r} ${Math.sin(a - w / 2) * r}L${Math.cos(a + w / 2) * r} ${Math.sin(a + w / 2) * r}Z`} fill={`url(#${id})`} />;
      })}
      <circle r={r * 0.4} fill={`url(#${id})`} opacity={0.8} />
    </g>
  );
};
/** lines that burst from a point */
export const Burst: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; n?: number}> = ({t, a, x, y, r = 170, c = '#fff', n = 12}) => {
  const p = (t - a) / 0.55;
  if (p < 0 || p > 1) return null;
  const q = eo(p);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round">
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * Math.PI * 2 + 0.2,
          k = 0.75 + rnd(i * 3) * 0.5,
          r0 = r * mix(0.45, 1, q) * k,
          r1 = r0 + r * 0.45 * (1 - p) * k;
        return [INK, c].map((col, j) => <path key={i + '-' + j} d={`M${Math.cos(g) * r0} ${Math.sin(g) * r0}L${Math.cos(g) * r1} ${Math.sin(g) * r1}`} stroke={col} strokeWidth={(j ? 9 : 17) * (1 - p * 0.6)} />);
      })}
    </g>
  );
};
export const Flash: React.FC<{t: number; a: number; d?: number; o?: number}> = ({t, a, d = 0.3, o = 1}) => (t < a || t > a + d ? null : <rect width={1920} height={1080} fill="#fff" opacity={o * (1 - (t - a) / d)} />);
export const Sweat: React.FC<{t: number; x: number; y: number; s?: number; n?: number}> = ({t, x, y, s = 1, n = 2}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const p = (t * 0.8 + i / n) % 1;
      return <path key={i} transform={`translate(${x + (i % 2 ? 1 : -1) * 46 * s} ${y + p * 70 * s}) scale(${s * Math.sin(p * Math.PI)})`} d="M0 -20Q16 4 0 12Q-16 4 0 -20Z" fill="#8fd6ff" stroke={INK} strokeWidth={3} />;
    })}
  </g>
);
export const Notes: React.FC<{t: number; x: number; y: number; s?: number; c?: string; n?: number; dx?: number}> = ({t, x, y, s = 1, c = NAVY, n = 3, dx = 60}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const p = (t * 0.7 + i / n) % 1;
      return (
        <g key={i} transform={`translate(${x + dx * p + sn(p, 0.5) * 12} ${y - p * 110 * s}) scale(${s}) rotate(${sn(t, 1.4, i / n) * 14})`} opacity={Math.sin(p * Math.PI)}>
          <ellipse cx={-6} cy={12} rx={10} ry={8} fill={c} />
          <path d="M3 12V-24L20 -16" stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);
/** petals and roses thrown at somebody */
export const Petals: React.FC<{t: number; a: number; n?: number; c?: string[]; o?: number}> = ({t, a, n = 46, c = ['#ff5a7a', '#ff9db0', '#e8463f', '#ffd1da'], o = 1}) =>
  t < a ? null : (
    <g opacity={o}>
      {[...Array(n)].map((_, i) => {
        const q = t - a - rnd(i * 7) * 0.9;
        if (q < 0) return null;
        const y = -60 + ((q * (260 + rnd(i) * 220)) % 1240),
          x = rnd(i * 3) * 1920 + sn(q, 2 + rnd(i), rnd(i * 5)) * 60;
        return <path key={i} transform={`translate(${x} ${y}) rotate(${q * 160 * (rnd(i * 9) - 0.5) + i * 40}) scale(${0.8 + rnd(i * 11) * 0.8})`} d="M0 -14Q18 -10 12 8Q0 18 -12 8Q-18 -10 0 -14Z" fill={c[i % c.length]} stroke={INK} strokeWidth={2.4} />;
      })}
    </g>
  );

/* ---- small props ---- */
export const Mic: React.FC<{x: number; y: number; h?: number; s?: number}> = ({x, y, h = 470, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <ellipse rx={78} ry={15} fill="#4b5468" />
    <path d={`M0 -4V${-h}`} stroke={INK} strokeWidth={18} />
    <path d={`M0 -4V${-h}`} stroke="#b9c4d6" strokeWidth={8} />
    <g transform={`translate(0 ${-h}) rotate(-16)`}>
      <path d="M-17 6L-13 -62H13L17 6Z" fill="#4b5468" />
      <rect x={-32} y={-130} width={64} height={76} rx={32} fill="#dfe6ef" />
      <path d="M-30 -104H30M-30 -84H30M-12 -128V-58M12 -128V-58" strokeWidth={3} />
      <rect x={-31} y={-66} width={62} height={12} rx={5} fill={RED} />
    </g>
  </g>
);
export const Books: React.FC<{x: number; y: number; n?: number; s?: number; t?: number; wob?: number}> = ({x, y, n = 7, s = 1, t = 0, wob = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round">
    {[...Array(n)].map((_, i) => {
      const w = 250 - rnd(i * 5) * 60,
        dx = (rnd(i * 3) - 0.5) * 46 + sn(t, 0.4, 0) * wob * i * 1.6,
        c = ['#e8635a', '#3f7fe0', '#4bb58a', '#f2b632', '#8a63c8'][i % 5];
      return (
        <g key={i} transform={`translate(${dx} ${-i * 47}) rotate(${sn(t, 0.4) * wob * 0.6})`}>
          <rect x={-w / 2} y={-46} width={w} height={46} rx={7} fill={c} />
          <path d={`M${w / 2 - 6} -38H${-w / 2 + 34}V-8H${w / 2 - 6}Z`} fill="#fffaf0" strokeWidth={3} />
          <path d={`M${w / 2 - 12} -28H${-w / 2 + 44}M${w / 2 - 12} -18H${-w / 2 + 44}`} stroke="#d9cdb4" strokeWidth={3} />
        </g>
      );
    })}
  </g>
);
export const Poster: React.FC<{t: number; x: number; y: number; a?: number; s?: number}> = ({t, x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-196 -262L-120 -268L0 -258L130 -268L198 -260L192 -80L200 90L190 262L60 256L-70 266L-198 258L-190 60Z" fill="#f7e2ae" stroke={INK} strokeWidth={7} />
    <Tx x={0} y={-184} s={76} c="#7a2a1c">
      WANTED
    </Tx>
    <rect x={-136} y={-156} width={272} height={262} fill="#fff6da" stroke={INK} strokeWidth={5} />
    <g transform="translate(0 -14) scale(1.62)">
      <CatHead t={t} mood="smug" lx={-0.4} />
    </g>
    <g transform="translate(-96 192)">
      <Paw s={0.8} />
    </g>
    <g transform="translate(-30 162)">
      <Scrawl w={180} n={3} seed={3} gap={27} />
    </g>
    <circle cy={-246} r={13} fill={RED} stroke={INK} strokeWidth={4} />
  </g>
);
export const Paw: React.FC<{s?: number; c?: string}> = ({s = 1, c = '#7a4a2a'}) => (
  <g transform={`scale(${s})`} fill={c}>
    <path d="M0 -8Q30 -4 26 22Q12 34 0 26Q-12 34 -26 22Q-30 -4 0 -8Z" />
    {[[-34, -14], [-13, -32], [13, -32], [34, -14]].map(([x, y]) => (
      <ellipse key={x} cx={x} cy={y} rx={10} ry={13} transform={`rotate(${x * 0.6} ${x} ${y})`} />
    ))}
  </g>
);
export const Rose: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <path d="M0 10V80" stroke={INK} strokeWidth={10} />
    <path d="M0 10V80" stroke="#4aa35a" strokeWidth={5} />
    <path d="M0 50Q24 30 34 44Q20 62 0 56Z" fill="#62bb46" />
    <circle r={24} fill={RED} />
    <path d="M-14 -4Q0 -22 14 -4Q6 14 -8 6Q-6 -6 4 -4" fill="none" stroke="#8f1f24" strokeWidth={4} />
  </g>
);
export const Shoe: React.FC<{t: number; x: number; y: number; s?: number; awake?: number; talk?: number; a?: number; lx?: number}> = ({t, x, y, s = 1, awake = 0, talk = 0, a = 0, lx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={120} ry={11} fill="#5a4580" opacity={0.2} stroke="none" />
    <path d="M-104 -10V-104Q-60 -120 -24 -102Q-6 -62 60 -56Q116 -50 116 -10Z" fill="#2f4f9a" />
    <path d="M-116 -22H122Q126 0 104 0H-100Q-120 0 -116 -22Z" fill="#fff" />
    <path d="M-10 -86L14 -102M10 -72L34 -88M32 -62L52 -78" stroke="#fff" strokeWidth={8} />
    {awake > 0 && <Dots t={t} x={-50} y={-72} s={awake} talk={talk} lx={lx} />}
  </g>
);
export const RainCloud: React.FC<{t: number; x: number; y: number; s?: number; awake?: number; talk?: number; lx?: number}> = ({t, x, y, s = 1, awake = 0, talk = 0, lx = 0}) => (
  <g transform={`translate(${x} ${y + sn(t, 2.6) * 6}) scale(${s})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
    {[-70, -30, 12, 52].map((q, i) => {
      const p = (t * 1.3 + i * 0.27) % 1;
      return <path key={q} d={`M${q} ${50 + p * 70}l-6 22`} stroke="#3f9fe0" strokeWidth={8} opacity={1 - p} />;
    })}
    <path d="M-100 44A44 44 0 0 1 -92 -40A58 58 0 0 1 10 -70A54 54 0 0 1 100 -28A38 38 0 0 1 92 44Z" fill="#a9c4e2" />
    <path d="M-84 -26A44 44 0 0 1 0 -56" stroke="#fff" strokeWidth={9} fill="none" opacity={0.7} />
    {awake > 0 && <Dots t={t} x={0} y={-12} s={awake * 1.15} talk={talk} lx={lx} sad />}
  </g>
);
/** a glass jar with a little world in it: 0,0 = its bottom */
export const Jar: React.FC<{x: number; y: number; w?: number; h?: number; lift?: number; children?: any}> = ({x, y, w = 860, h = 600, lift = 0, children}) => {
  const id = useUid('jr'),
    d = `M${-w / 2 + 40} ${-h}H${w / 2 - 40}Q${w / 2} ${-h + 20} ${w / 2} ${-h + 90}V-60Q${w / 2} 0 ${w / 2 - 70} 0H${-w / 2 + 70}Q${-w / 2} 0 ${-w / 2} -60V${-h + 90}Q${-w / 2} ${-h + 20} ${-w / 2 + 40} ${-h}Z`;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <ellipse cy={4} rx={w * 0.52} ry={26} fill="#5a4580" opacity={0.22} />
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d={d} fill="#d8f4ff" fillOpacity={0.16} stroke={INK} strokeWidth={9} />
      <path d={`M${-w / 2 + 34} ${-h + 110}V-120M${-w / 2 + 62} ${-h + 110}V${-h + 220}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.85} />
      <path d={`M${w / 2 - 34} ${-h + 130}V-160`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
      <g transform={`translate(0 ${-lift}) rotate(${lift * 0.05})`}>
        <rect x={-w / 2 + 22} y={-h - 56} width={w - 44} height={64} rx={16} fill={GOLD} stroke={INK} strokeWidth={9} />
        <path d={`M${-w / 2 + 50} ${-h - 34}H${w / 2 - 50}`} stroke="#fff0a0" strokeWidth={8} strokeLinecap="round" />
      </g>
    </g>
  );
};
/** the crayon cat that Rohan draws, badly. p = how much of it is drawn */
export const CrayonCat: React.FC<{x: number; y: number; s?: number; p?: number}> = ({x, y, s = 1, p = 1}) => {
  const L = ['M-60 0Q-84 -76 -30 -84Q40 -92 64 -40Q74 2 20 6Q-30 10 -60 0', 'M-34 -86Q-70 -150 -30 -168Q10 -182 38 -156Q56 -120 26 -88', 'M-44 -150L-52 -196L-18 -172M16 -172L44 -200L40 -150', 'M66 -20Q130 -30 112 -92', 'M-22 -138l14 14m0 -14l-14 14M10 -138l14 14m0 -14l-14 14', 'M-26 -104l10 8l8 -10l9 10l9 -10l10 8', 'M-44 4V34M-14 8V36M14 8V36M42 2V32'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {L.map((d, i) => {
        const q = cl(p * L.length - i);
        return q <= 0 ? null : <path key={i} d={d} pathLength={1} strokeDasharray={`${q} 2`} stroke={i === 4 || i === 5 ? RED : '#e8782a'} strokeWidth={9} />;
      })}
    </g>
  );
};
/** the outline of a falling vase that nobody saw */
export const Ghost: React.FC<{t: number; x: number; y: number; a?: number; s?: number; o?: number; c?: string}> = ({t, x, y, a = 0, s = 1, o = 1, c = NAVY}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o} fill="#fff" fillOpacity={0.55} stroke={c} strokeWidth={8} strokeDasharray="20 15" strokeDashoffset={-t * 30} strokeLinecap="round">
    <path d="M-76 -226C-110 -290 -160 -270 -150 -230C-144 -200 -124 -178 -112 -170M76 -226C110 -290 160 -270 150 -230C144 -200 124 -178 112 -170" fill="none" />
    <path d="M-58 -10C-98 -46 -124 -96 -117 -146C-110 -200 -76 -222 -46 -240C-34 -250 -34 -276 -40 -290L40 -290C34 -276 34 -250 46 -240C76 -222 110 -200 117 -146C124 -96 98 -46 58 -10Z" />
    <path d="M-40 -290Q-74 -296 -70 -314Q-62 -330 -46 -320Q-40 -338 -22 -326Q-12 -342 4 -328Q18 -342 28 -326Q44 -336 50 -320Q68 -328 70 -312Q72 -296 40 -290Z" />
  </g>
);
export const Quest: React.FC<{x: number; y: number; s?: number; c?: string; a?: number; o?: number}> = ({x, y, s = 200, c = RED, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
    <text textAnchor="middle" y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.09} paintOrder="stroke" strokeLinejoin="round">
      ?
    </text>
  </g>
);
/** a face of the same boy, far away in a crowd */
export const Fan: React.FC<{x: number; y: number; s?: number; k?: 'boy' | 'cat'; up?: number; i?: number}> = ({x, y, s = 1, k = 'boy', up = 0, i = 0}) => (
  <g transform={`translate(${x} ${y - up}) scale(${s})`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" strokeLinecap="round">
    {k === 'boy' ? (
      <g>
        <path d={up > 4 ? 'M-20 30L-38 -8M20 30L38 -8' : 'M-22 34L-34 54M22 34L34 54'} stroke={INK} strokeWidth={13} />
        <path d={up > 4 ? 'M-20 30L-38 -8M20 30L38 -8' : 'M-22 34L-34 54M22 34L34 54'} stroke="#d9966a" strokeWidth={7} />
        <path d="M-27 66V34Q-24 20 0 20Q24 20 27 34V66Z" fill="#4aa3e0" />
        <circle r={21} fill="#e0a070" />
        <path d="M-22 -2Q-28 -28 -4 -28Q26 -30 22 -2Q12 -14 -4 -12Q-14 -14 -22 -2Z" fill="#231d1f" />
      </g>
    ) : (
      <g>
        <path d="M-24 66V34Q-20 18 0 18Q20 18 24 34V66Z" fill="#fffaf2" />
        <path d="M-20 -12L-22 -32L-8 -21H8L22 -32L20 -12Q28 6 14 16Q0 24 -14 16Q-28 6 -20 -12Z" fill={i % 3 ? '#f09a45' : i % 2 ? '#fffaf2' : '#b9b2bd'} />
        {up > 4 && [[INK, 13], ['#fffaf2', 7]].map(([c, w]) => <path key={c} d="M-20 42L-36 12M20 42L36 12" stroke={c as string} strokeWidth={w as number} />)}
      </g>
    )}
    <path d={k === 'cat' ? 'M-11 -3q4 -6 8 0M3 -3q4 -6 8 0' : 'M-11 1q4 -6 8 0M3 1q4 -6 8 0'} fill="none" />
    <path d={k === 'cat' ? 'M-5 6Q0 14 5 6Z' : 'M-7 8Q0 17 7 8Z'} fill="#6b1235" strokeWidth={2.4} />
  </g>
);
export const Crowd: React.FC<{t: number; k: 'boy' | 'cat'; go?: number; y0?: number}> = ({t, k, go = 1, y0 = 470}) => (
  <g>
    {[0, 1, 2].map((r) =>
      [...Array(17)].map((_, i) => (
        <Fan key={r + '-' + i} k={k} i={i + r * 5} x={(i + 0.5 + (r % 2) * 0.5) * 118 - 40 + rnd(i + r * 20) * 20} y={y0 + r * 82} s={0.86 + r * 0.14} up={go * Math.max(0, Math.sin(t * 9 + rnd(i * 3 + r) * 6)) * 24} />
      )),
    )}
  </g>
);
export const CricketBall: React.FC<{x: number; y: number; r?: number; a?: number}> = ({x, y, r = 24, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={4}>
    <circle r={r} fill="#d2342f" />
    <path d={`M${-r * 0.3} ${-r * 0.95}Q${r * 0.3} 0 ${-r * 0.3} ${r * 0.95}`} stroke="#fff" strokeWidth={4} strokeDasharray="5 4" fill="none" />
    <circle cx={-r * 0.4} cy={-r * 0.4} r={r * 0.2} fill="#ff9a90" stroke="none" />
  </g>
);
export const Lock: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <g transform={`rotate(${-open * 34} 30 -20)`}>
      <path d="M-30 -16V-46Q-30 -78 0 -78Q30 -78 30 -46V-16" fill="none" stroke={INK} strokeWidth={24} />
      <path d="M-30 -16V-46Q-30 -78 0 -78Q30 -78 30 -46V-16" fill="none" stroke="#cbd5e2" strokeWidth={12} />
    </g>
    <rect x={-50} y={-24} width={100} height={78} rx={14} fill={GOLD} />
    <circle cy={8} r={11} fill={INK} stroke="none" />
    <path d="M0 10V32" strokeWidth={10} strokeLinecap="round" />
  </g>
);
export const Key: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M30 -9H126V9H118V32H102V9H90V24H74V9H30Z" fill="#dfe6ef" />
    <path d="M0 -40A40 40 0 1 1 -.1 -40ZM0 -18A18 18 0 1 0 .1 -18Z" fill="#dfe6ef" fillRule="evenodd" />
  </g>
);
/** a door in a frame; open 0 to 1; children stand behind it */
export const Door: React.FC<{x: number; y: number; w?: number; h?: number; open?: number; c?: string; inside?: string; children?: any}> = ({x, y, w = 330, h = 560, open = 0, c = '#6fb7e8', inside = '#fff3cf', children}) => {
  const id = useUid('dr');
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
      <ellipse cy={4} rx={w * 0.72} ry={20} fill="#5a4580" opacity={0.2} stroke="none" />
      <rect x={-w / 2 - 24} y={-h - 24} width={w + 48} height={h + 24} rx={8} fill="#fffaf0" />
      <rect x={-w / 2} y={-h} width={w} height={h} fill={inside} />
      <clipPath id={id}>
        <rect x={-w / 2} y={-h} width={w} height={h} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <g transform={`translate(${-w / 2} 0) scale(${mix(1, 0.14, open)} 1) skewY(${open * 24})`}>
        <rect y={-h} width={w} height={h} fill={c} />
        <rect x={34} y={-h + 40} width={w - 68} height={h * 0.36} fill="none" stroke="#fff" opacity={0.7} />
        <rect x={34} y={-h * 0.48} width={w - 68} height={h * 0.4} fill="none" stroke="#fff" opacity={0.7} />
        <circle cx={w - 30} cy={-h * 0.5} r={13} fill={GOLD} />
      </g>
    </g>
  );
};
export const Tripod: React.FC<{t: number; x: number; y: number; s?: number; flash?: number}> = ({x, y, s = 1, flash = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 -250L-90 0M0 -250L90 0M0 -250V-10" stroke={INK} strokeWidth={17} />
    <path d="M0 -250L-90 0M0 -250L90 0M0 -250V-10" stroke="#c98d4b" strokeWidth={8} />
    <rect x={-70} y={-368} width={140} height={112} rx={14} fill="#4b5468" />
    <path d="M-70 -352L-120 -372V-252L-70 -274Z" fill="#8a93a8" />
    <circle cx={-118} cy={-312} r={34} fill="#cfeaff" />
    <rect x={-10} y={-404} width={62} height={38} rx={8} fill={GOLD} />
    {flash > 0 && <circle cx={20} cy={-390} r={240 * flash} fill="#fff" opacity={0.8 * (1 - flash)} stroke="none" />}
  </g>
);
export const Glue: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round">
    <path d="M-12 -118L0 -150L12 -118Z" fill={RED} />
    <path d="M-36 0V-84Q-34 -112 -14 -118H14Q34 -112 36 -84V0Z" fill="#fff" />
    <rect x={-36} y={-72} width={72} height={46} fill="#8fd0f2" />
    <Tx x={0} y={-41} s={20} c={NAVY}>
      GLUE
    </Tx>
  </g>
);
/** a mask on a stick. 0,0 = the middle of the face */
export const Mask: React.FC<{t: number; x: number; y: number; a?: number; s?: number; k: 'cat' | 'boy'}> = ({t, x, y, a = 0, s = 1, k}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 90V340" stroke={INK} strokeWidth={24} />
    <path d="M0 90V340" stroke="#e0aa66" strokeWidth={12} />
    {k === 'cat' ? (
      <g transform="scale(1.9)">
        <CatHead t={t} mood="smug" />
      </g>
    ) : (
      <g>
        <path d="M-92 -20Q-104 112 0 116Q104 112 92 -20Q80 -96 0 -98Q-80 -96 -92 -20Z" fill="#e0a070" />
        <path d="M-96 -6Q-120 -110 -30 -120Q0 -146 40 -122Q124 -112 96 -6Q84 -54 40 -58Q-20 -48 -60 -62Q-84 -46 -96 -6Z" fill="#231d1f" />
        <ellipse cx={-34} cy={10} rx={15} ry={19} fill="#fff" />
        <ellipse cx={34} cy={10} rx={15} ry={19} fill="#fff" />
        <circle cx={-32} cy={12} r={9} fill={INK} stroke="none" />
        <circle cx={36} cy={12} r={9} fill={INK} stroke="none" />
        <path d="M-30 62Q0 88 30 62" fill="none" stroke="#8a3b30" strokeWidth={8} />
      </g>
    )}
  </g>
);
/** the plain closed book: a white card, nothing else */
export const Book: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <ellipse cx={14} cy={306} rx={250} ry={18} fill="#5a4580" opacity={0.2} stroke="none" />
    <path d="M-210 -290H226L244 -270V304H-192L-210 286Z" fill="#fffaf0" />
    <path d="M230 -262V296M238 -262V296" stroke="#d9cdb4" strokeWidth={3} />
    <rect x={-222} y={-300} width={440} height={590} rx={12} fill="#2f9c95" />
    <path d="M-176 -300V290" stroke="#1f7a75" strokeWidth={9} />
    <rect x={-138} y={-214} width={316} height={320} rx={10} fill="#fff" />
    {['How I Taught', 'My Grandmother', 'to Read'].map((l, i) => (
      <Tx key={l} x={20} y={-146 + i * 50} s={32} c={NAVY}>
        {l}
      </Tx>
    ))}
    <path d="M-60 6H100" stroke={GOLD} strokeWidth={7} strokeLinecap="round" />
    <Tx x={20} y={66} s={36} c="#8a3b30">
      SUDHA MURTY
    </Tx>
  </g>
);
/** the shadow of somebody important */
export const Shade: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 0.55}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#5b2f86" opacity={o}>
    <path d="M-34 -420Q-60 -470 -26 -494Q0 -540 40 -500Q66 -466 36 -424Q92 -404 100 -330L150 -240L96 -262Q104 -120 128 0H-116Q-92 -150 -100 -300Q-100 -400 -34 -420Z" />
    <circle cx={-52} cy={-470} r={26} />
    <path d="M118 -250Q170 -262 178 -190H214V-90H96V-190H130Q128 -224 118 -236Z" />
  </g>
);
/** a small picture frame with something in it, w by h world pixels shown at scale k */
export const Snap: React.FC<{x: number; y: number; k?: number; a?: number; o?: number; c?: string; children: any}> = ({x, y, k = 0.4, a = 0, c = '#fffaf0', o = 1, children}) => {
  const id = useUid('sn');
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k}) translate(-960 -540)`} opacity={o}>
      <rect x={-52} y={-38} width={2060} height={1220} rx={30} fill={INK} opacity={0.18} />
      <rect x={-64} y={-64} width={2048} height={1208} rx={30} fill={c} stroke={INK} strokeWidth={16} />
      <clipPath id={id}>
        <rect width={1920} height={1080} rx={14} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <rect width={1920} height={1080} rx={14} fill="none" stroke={INK} strokeWidth={12} />
    </g>
  );
};
/** letters that fly from one point to another, a few at a time. They never spell anything */
export const Letters: React.FC<{t: number; a: number; b: number; from: P; to: P; n?: number; up?: number}> = ({t, a, b, from, to, n = 30, up = 260}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const s = mix(a, b, i / n),
        p = (t - s) / 0.75;
      if (p < 0 || p > 1) return null;
      const q = eio(p),
        x = mix(from[0], to[0], q) + (rnd(i) - 0.5) * 90 * Math.sin(p * Math.PI),
        y = mix(from[1], to[1], q) - Math.sin(p * Math.PI) * (up + rnd(i * 3) * 90) + (rnd(i * 5) - 0.5) * 70;
      return (
        <text key={i} x={x} y={y} fontFamily={fontFamily} fontWeight={800} fontSize={44 + rnd(i * 7) * 26} textAnchor="middle" fill={['#6a5be2', RED, NAVY, '#12a3a0'][i % 4]} stroke="#fff" strokeWidth={6} paintOrder="stroke" transform={`rotate(${(rnd(i * 11) - 0.5) * 160 * p} ${x} ${y})`}>
          {'KREWSDNPLTHAB'[i % 13]}
        </text>
      );
    })}
  </g>
);
/** the front of the dolls' house, two halves that swing open */
export const Front: React.FC<{open: number}> = ({open}) =>
  open >= 1 ? null : (
    <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
      {[0, 1].map((k) => (
        <g key={k} transform={k ? `translate(1770 0) scale(${-(1 - open * 0.97)} 1)` : `translate(150 0) scale(${1 - open * 0.97} 1)`}>
          <path d="M0 300L0 1060H810V60Z" fill="#fbe6e2" />
          <path d="M-30 330L810 60V-10L-60 270Z" fill="#d8674f" />
          {[[150, 420], [470, 420], [150, 740], [470, 740]].map(([x, y]) => (
            <g key={x + '-' + y}>
              <rect x={x} y={y} width={190} height={220} rx={10} fill="#bfe6f5" />
              <path d={`M${x + 95} ${y}V${y + 220}M${x} ${y + 110}H${x + 190}`} stroke="#fff" strokeWidth={14} />
              <rect x={x} y={y} width={190} height={220} rx={10} fill="none" />
              <rect x={x - 14} y={y + 214} width={218} height={26} rx={8} fill="#8cc873" />
            </g>
          ))}
          <path d="M690 1060V800Q690 730 760 730H810V1060Z" fill="#2f9c95" />
          <circle cx={724} cy={900} r={10} fill="#ffd84a" strokeWidth={5} />
        </g>
      ))}
    </g>
  );
/** the big letter I that hops from place to place: stops = [time of landing, x, y, scale] */
export const HopI: React.FC<{t: number; stops: [number, number, number, number][]; d?: number; up?: number; spin?: number}> = ({t, stops, d = 0.42, up = 190, spin = 0}) => {
  let k = 0;
  while (k < stops.length - 1 && t > stops[k + 1][0] - d) k++;
  const [, x1, y1, s1] = stops[k],
    [, x0, y0, s0] = stops[Math.max(0, k - 1)],
    p = k ? cl((t - stops[k][0] + d) / d) : 1,
    land = t - stops[k][0],
    sq = land > 0 && land < 0.3 ? Math.sin((land / 0.3) * Math.PI) : 0;
  return <BigI x={mix(x0, x1, p)} y={mix(y0, y1, p) - Math.sin(p * Math.PI) * up} s={mix(s0, s1, p)} a={p < 1 ? (spin || 14) * Math.sin(p * Math.PI) : sn(t, 3) * 1.5} sq={sq} />;
};
export const Fly: React.FC<{t: number; x: number; y: number; s?: number; still?: boolean}> = ({t, x, y, s = 1, still}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3}>
    <ellipse cx={-10} cy={-12} rx={8} ry={16} fill="#dff3ff" transform={`rotate(${-30 + (still ? 0 : sn(t, 0.05) * 24)} 0 0)`} />
    <ellipse cx={10} cy={-12} rx={8} ry={16} fill="#dff3ff" transform={`rotate(${30 - (still ? 0 : sn(t, 0.05) * 24)} 0 0)`} />
    <ellipse rx={10} ry={13} fill="#3a3444" />
    <circle cx={-5} cy={-11} r={5} fill={RED} />
    <circle cx={5} cy={-11} r={5} fill={RED} />
  </g>
);
export const Pops: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {[...Array(9)].map((_, i) => (
      <circle key={i} cx={-44 + (i % 5) * 22 + (i > 4 ? 11 : 0)} cy={-92 - (i > 4 ? 16 : 0)} r={14} fill="#fff6d0" strokeWidth={3} />
    ))}
    {[0, 1].map((i) => {
      const p = (t * 0.9 + i * 0.5) % 1;
      return <circle key={i} cx={-20 + i * 40 + p * (i ? 30 : -30)} cy={-110 - Math.sin(p * Math.PI) * 70} r={12} fill="#fff6d0" strokeWidth={3} />;
    })}
    <path d="M-58 -90H58L44 0H-44Z" fill="#fff" />
    <path d="M-34 -90L-26 0M-2 -90V0M30 -90L24 0" stroke={RED} strokeWidth={15} />
    <path d="M-58 -90H58L44 0H-44Z" fill="none" />
  </g>
);
/** Papa's little secret, as a shadow behind a door */
export const Secret: React.FC<{o?: number}> = ({o = 1}) => {
  const id = useUid('se');
  return (
    <g opacity={o}>
      <filter id={id}>
        <feColorMatrix type="matrix" values="0 0 0 0 .32  0 0 0 0 .22  0 0 0 0 .5  0 0 0 1 0" />
      </filter>
      <g filter={`url(#${id})`}>
        <Pic id="push" x={0} y={0} w={842} />
        <path transform="translate(-126 700) scale(1.7)" d="M-58 -24C-98 -46 -124 -96 -117 -146C-110 -200 -76 -222 -46 -240L-66 -318H66L46 -240C76 -222 110 -200 117 -146C124 -96 98 -46 58 -24L70 0H-70Z" />
        <rect x={-700} y={700} width={900} height={40} />
      </g>
    </g>
  );
};
/** a small round table for the tea things; its top is at y - 195 */
export const Side: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={2} rx={150} ry={15} fill="#5a4580" opacity={0.2} stroke="none" />
    <path d="M0 -186V-50M0 -50L-78 0M0 -50L78 0M0 -50V-4" stroke={INK} strokeWidth={21} fill="none" />
    <path d="M0 -186V-50M0 -50L-78 0M0 -50L78 0M0 -50V-4" stroke={GOLD} strokeWidth={10} fill="none" />
    <path d="M-190 -196V-180Q0 -146 190 -180V-196Z" fill="#a5683a" />
    <ellipse cy={-196} rx={190} ry={24} fill="#d9a06b" />
  </g>
);
export const Cushion: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#ff9db0'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5.5} strokeLinejoin="round">
    <ellipse cy={2} rx={116} ry={12} fill="#5a4580" opacity={0.2} stroke="none" />
    <path d="M-110 -4Q-92 -84 -108 -168Q0 -146 108 -168Q92 -84 110 -4Q0 -20 -110 -4Z" fill={c} />
    <path d="M-84 -26Q-72 -84 -82 -142Q0 -126 82 -142Q72 -84 84 -26Q0 -38 -84 -26Z" fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} />
    <path d="M0 -112Q26 -86 0 -58Q-26 -86 0 -112Z" fill="#fff6d0" strokeWidth={4} />
  </g>
);
