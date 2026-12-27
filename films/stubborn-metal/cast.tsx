// The cast, props and sets of "Why Did the Brightest Red Light Do Nothing?". People and places are painted (pictures.json); every lamp, beam, tube, coconut and ball is drawn here so it can act.
import React from 'react';
import {Glow as KGlow, Txt, back, blink, cl, fontFamily, makePeople, mix, mixc, pr, rnd, sn, type Mood, type P, type Person} from '@kit';

export const INK = '#3a1a08'; // the warm dark outline of the painted pictures
export const NAVY = '#1d2347';
export const VIO = '#8a3dff'; // the one cold, electric accent of the film
export const VIO2 = '#c9a2ff';
export const ROSE = '#ff4f7a';
export const MARI = '#ffb21e';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/* a glow that never picks up the outline of the group it sits in */
export const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = (p) => (
  <g stroke="none">
    <KGlow {...p} />
  </g>
);

/* ---------------- the people ---------------- */
const MS = {brow: '#34302e', lips: '#7a3328'},
  AN = {brow: '#231a1c', lips: '#a3384a'},
  RA = {brow: '#2a2024', lips: '#8a2f3c'};
const POSES = {
  malhotra_proud: {face: [545, 140, 28], skin: '#d39469', ...MS, size: 1, mouth: false},
  malhotra_point: {face: [391, 131, 15], skin: '#d4956b', ...MS, size: 0.88, mouth: false},
  malhotra_slump: {face: [136, 140, 21], skin: '#d49065', ...MS, size: 0.92, mouth: false},
  anya_torch: {face: [291, 152, 22], skin: '#d49065', ...AN, size: 0.95, mouth: false},
  anya_throw: {face: [461, 152, 22], skin: '#d58e62', ...AN, size: 0.95, mouth: false},
  rao_explain: {face: [276, 143, 30], skin: '#d9926b', ...RA, size: 0.95, mouth: false},
  rao_smile: {face: [203, 146, 40], skin: '#d7966a', ...RA, size: 1, mouth: false},
} satisfies Record<string, Person>;
export type PoseId = keyof typeof POSES;
export const {Kid, at} = makePeople(POSES as Record<PoseId, Person>, 'malhotra_proud');
/* where the drawn mouth goes on each painted face: x, y, width, angle (picture pixels) */
const MOUTH: Record<PoseId, [number, number, number, number]> = {
  malhotra_proud: [545, 220, 32, 0],
  malhotra_point: [404, 214, 20, -6],
  malhotra_slump: [140, 238, 20, 4],
  anya_torch: [298, 211, 22, 0],
  anya_throw: [468, 211, 22, 0],
  rao_explain: [283, 214, 24, 0],
  rao_smile: [207, 222, 26, 0],
};
/* the hands that hold things, in picture pixels */
export const HAND = {
  point: [868, 252] as P, // malhotra_point: the open palm
  tip: [955, 228] as P, // malhotra_point: the finger tips
  torch: [633, 256] as P, // anya_torch: the closed fist
  throw: [54, 110] as P, // anya_throw: the fist behind her head
  aim: [870, 210] as P, // anya_throw: the pointing hand
  proudL: [92, 636] as P,
  proudR: [998, 636] as P,
  palm: [575, 345] as P, // rao_explain: the open palm
};
/** a person in one of the seven poses. x, y = between the feet; gh = how tall Mr Malhotra would stand */
export const Who: React.FC<{t: number; id: PoseId; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; talk?: number; shadow?: number; seed?: number}> = ({
  t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip = false, o = 1, talk = 0, shadow = 0.3, seed = 0.3,
}) => {
  if (o <= 0) return null;
  const k = gh / 1373;
  const sway = sn(t, 3.3, seed) * 0.6;
  const [mx, my, mw, mr] = MOUTH[id],
    [sx, sy] = at(id, x, y, gh, mx, my, flip),
    open = talk > 0 ? Math.abs(sn(t, 0.27, seed)) * talk : 0;
  const smile = mood === 'happy2' || mood === 'laugh' || mood === 'happy' ? 1 : mood === 'worry' || mood === 'sour' ? -0.7 : mood === 'shock' ? 0 : mood === 'sly' ? 0.6 : 0.4;
  const glasses = id === 'rao_explain' || id === 'rao_smile';
  const f = POSES[id].face;
  return (
    <g opacity={cl(o)} transform={`rotate(${a + sway} ${x} ${y})`}>
      <ellipse cx={x} cy={y} rx={300 * k} ry={34 * k} fill="#4a2410" opacity={shadow} />
      <Kid t={t} id={id} x={x} y={y} gh={gh} mood={mood} lx={lx} ly={ly} flip={flip} seed={seed} />
      <g transform={`translate(${sx} ${sy}) scale(${flip ? -k : k} ${k}) rotate(${mr})`}>
        {mood === 'shock' || open > 0.15 ? (
          <ellipse cx={0} cy={3} rx={mw * (mood === 'shock' ? 0.24 : 0.3)} ry={mw * (mood === 'shock' ? 0.36 : 0.1 + open * 0.22)} fill="#6b2230" />
        ) : mood === 'laugh' ? (
          <path d={`M${-mw * 0.6} -2Q0 ${mw * 0.9} ${mw * 0.6} -2Z`} fill="#6b2230" stroke={POSES[id].lips} strokeWidth={3} strokeLinejoin="round" />
        ) : (
          <path d={`M${-mw / 2} ${-smile * 2}Q0 ${smile * mw * 0.42} ${mw / 2} ${-smile * 2}`} stroke={POSES[id].lips} strokeWidth={Math.max(4.5, mw * 0.16)} fill="none" strokeLinecap="round" />
        )}
      </g>
      {glasses &&
        (() => {
          const g = f[2];
          const pts = [-1, 1].map((d) => at(id, x, y, gh, f[0] + d * g, f[1] - 8, flip));
          return pts.map(([gx, gy], i) => <path key={i} d={`M${gx - 14 * k} ${gy - 6 * k}q8 -10 20 -10`} stroke="#fff" strokeWidth={5 * k} fill="none" strokeLinecap="round" opacity={0.7} />);
        })()}
    </g>
  );
};

/** colours that shade the drawn things; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="pBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".45" stopColor="#e8aa36" />
      <stop offset="1" stopColor="#9a5e12" />
    </linearGradient>
    <linearGradient id="pBrassH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#9a5e12" />
      <stop offset=".35" stopColor="#fff0b0" />
      <stop offset=".6" stopColor="#e8aa36" />
      <stop offset="1" stopColor="#8a5210" />
    </linearGradient>
    <linearGradient id="pSteel" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f6fafc" />
      <stop offset=".45" stopColor="#b6c3cc" />
      <stop offset=".62" stopColor="#8796a2" />
      <stop offset="1" stopColor="#d2dbe0" />
    </linearGradient>
    <linearGradient id="pLamp" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff8a8a" />
      <stop offset=".4" stopColor="#e0283e" />
      <stop offset="1" stopColor="#7d0c22" />
    </linearGradient>
    <linearGradient id="pIvory" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf4" />
      <stop offset=".6" stopColor="#f1e6cc" />
      <stop offset="1" stopColor="#cdb88e" />
    </linearGradient>
    <linearGradient id="pLacquer" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4a4560" />
      <stop offset=".3" stopColor="#24213a" />
      <stop offset="1" stopColor="#100e1e" />
    </linearGradient>
    <linearGradient id="pViolet" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e2c8ff" />
      <stop offset=".4" stopColor="#9b4dff" />
      <stop offset="1" stopColor="#4a14a8" />
    </linearGradient>
    <linearGradient id="pVelvet" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff6b9a" />
      <stop offset=".5" stopColor="#c8104e" />
      <stop offset="1" stopColor="#6e0628" />
    </linearGradient>
    <linearGradient id="pWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d99a5a" />
      <stop offset="1" stopColor="#8a5226" />
    </linearGradient>
    <radialGradient id="pNut" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#c98a52" />
      <stop offset=".55" stopColor="#8c5228" />
      <stop offset="1" stopColor="#4a2610" />
    </radialGradient>
    <radialGradient id="pPing" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#ffd6de" />
      <stop offset="1" stopColor="#ff7f9a" />
    </radialGradient>
    <radialGradient id="pCricket" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#e9d4ff" />
      <stop offset=".45" stopColor="#9446ff" />
      <stop offset="1" stopColor="#3c0c8e" />
    </radialGradient>
    <radialGradient id="pElec" cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#f2fbff" />
      <stop offset=".5" stopColor="#5fd0ff" />
      <stop offset="1" stopColor="#1d6fd0" />
    </radialGradient>
    <radialGradient id="pGlass" cx=".4" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" stopOpacity=".7" />
      <stop offset=".6" stopColor="#d8f0ff" stopOpacity=".25" />
      <stop offset="1" stopColor="#9fd0ea" stopOpacity=".5" />
    </radialGradient>
    <radialGradient id="pK" cx=".4" cy=".3" r=".9">
      <stop offset="0" stopColor="#fbfcff" />
      <stop offset=".6" stopColor="#c3cad6" />
      <stop offset="1" stopColor="#8d97a8" />
    </radialGradient>
    <radialGradient id="pPt" cx=".4" cy=".3" r=".9">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#e0e6ee" />
      <stop offset="1" stopColor="#a9b4c4" />
    </radialGradient>
  </defs>
);

/* ---------------- light ---------------- */
/** a cone of light from a (narrow) to b (wide) */
export const Beam: React.FC<{a: P; b: P; w0?: number; w1?: number; c: string; o?: number; id: string; t?: number}> = ({a, b, w0 = 30, w1 = 260, c, o = 1, id, t = 0}) => {
  if (o <= 0.01) return null;
  const dx = b[0] - a[0],
    dy = b[1] - a[1],
    l = Math.hypot(dx, dy) || 1,
    nx = -dy / l,
    ny = dx / l;
  const pts = [
    [a[0] + nx * w0, a[1] + ny * w0],
    [b[0] + nx * w1, b[1] + ny * w1],
    [b[0] - nx * w1, b[1] - ny * w1],
    [a[0] - nx * w0, a[1] - ny * w0],
  ];
  return (
    <g opacity={o} style={{mixBlendMode: 'screen'}}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}>
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".15" stopColor={c} stopOpacity=".75" />
          <stop offset="1" stopColor={c} stopOpacity=".12" />
        </linearGradient>
      </defs>
      <polygon points={pts.map((p) => p.join(',')).join(' ')} fill={`url(#${id})`} />
      {[...Array(9)].map((_, i) => {
        const q = (t * 0.25 + rnd(i * 3.3)) % 1,
          w = (rnd(i * 7) - 0.5) * mix(w0, w1, q) * 1.6;
        return <circle key={i} cx={a[0] + dx * q + nx * w} cy={a[1] + dy * q + ny * w} r={2 + 3 * rnd(i)} fill="#fff" opacity={0.6 * Math.sin(q * Math.PI)} />;
      })}
    </g>
  );
};
/** a soft coloured wash over the whole screen: the red stage light turns everything pink */
export const Wash: React.FC<{c: string; o: number}> = ({c, o}) =>
  o <= 0 ? null : (
    <g>
      <rect width={1920} height={1080} fill={c} opacity={o * 0.42} style={{mixBlendMode: 'multiply'}} />
      <rect width={1920} height={1080} fill={c} opacity={o * 0.16} style={{mixBlendMode: 'screen'}} />
    </g>
  );

/* ---------------- the big red stage light ---------------- */
/** foot of the stand at x, y; aim = degrees the lens points (0 = right); s = size (1 = about 640 px tall); droop tips it down in shame */
export const LAMP_H = 640;
export const lampHead = (x: number, y: number, s: number): P => [x, y - 470 * s];
export const lampLens = (x: number, y: number, s: number, aim: number): P => {
  const g = (aim * Math.PI) / 180,
    [hx, hy] = lampHead(x, y, s);
  return [hx + Math.cos(g) * 190 * s, hy + Math.sin(g) * 190 * s];
};
export const StageLamp: React.FC<{t: number; x: number; y: number; s?: number; aim?: number; on?: number; mood?: 'proud' | 'shame' | 'shock' | 'calm' | 'smug'; flip?: boolean; seed?: number}> = ({
  t, x, y, s = 1, aim = 0, on = 0, mood = 'calm', seed = 0,
}) => {
  const [hx, hy] = lampHead(0, 0, 1);
  const shut = mood === 'shame' ? 0.55 : blink(t, seed * 1.3 + 0.4),
    lookY = mood === 'shame' ? 0.9 : 0,
    flipped = Math.cos((aim * Math.PI) / 180) < 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={6} rx={200} ry={20} fill="#3a1408" opacity={0.3} />
      {/* tripod */}
      <g stroke={INK} strokeWidth={6}>
        {[-1, 1].map((d) => (
          <path key={d} d={`M0 -220L${d * 170} 0`} stroke={INK} strokeWidth={22} />
        ))}
        {[-1, 1].map((d) => (
          <path key={'i' + d} d={`M0 -220L${d * 170} 0`} stroke="#4c4a5a" strokeWidth={12} />
        ))}
        <path d="M0 -220L0 0" stroke={INK} strokeWidth={20} />
        <path d="M0 -220L0 0" stroke="#4c4a5a" strokeWidth={10} />
        {[-1, 0, 1].map((d) => (
          <ellipse key={'f' + d} cx={d * 170} cy={0} rx={22} ry={9} fill="#26242e" />
        ))}
        <rect x={-16} y={-410} width={32} height={200} rx={8} fill="url(#pSteel)" />
        <rect x={-26} y={-236} width={52} height={30} rx={8} fill="url(#pBrass)" />
      </g>
      {/* yoke and drum, turned to aim */}
      <g transform={`translate(${hx} ${hy}) rotate(${aim}) ${flipped ? 'scale(1 -1)' : ''}`}>
        <path d="M-20 60V110H20V60" fill="none" stroke={INK} strokeWidth={8} />
        <path d="M-150 -30Q-150 120 0 120Q150 120 150 -30" fill="none" stroke={INK} strokeWidth={28} />
        <path d="M-150 -30Q-150 120 0 120Q150 120 150 -30" fill="none" stroke="#3a3848" strokeWidth={16} />
        {/* cooling fins at the back */}
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={-190 + i * 12} y={-100 + i * 4} width={9} height={200 - i * 8} rx={4} fill="#8d1022" stroke={INK} strokeWidth={4} />
        ))}
        <path d="M-150 -118H120L160 -132V132L120 118H-150Q-176 118 -176 92V-92Q-176 -118 -150 -118Z" fill="url(#pLamp)" stroke={INK} strokeWidth={7} />
        <path d="M-150 -98H110" stroke="#ffc0c0" strokeWidth={10} opacity={0.55} />
        <rect x={-60} y={-130} width={14} height={260} fill="url(#pBrassH)" stroke={INK} strokeWidth={4} />
        {/* barn doors */}
        <path d="M165 -140L240 -200L250 -186L178 -128Z" fill="#3a3848" stroke={INK} strokeWidth={5} />
        <path d="M165 140L240 200L250 186L178 128Z" fill="#3a3848" stroke={INK} strokeWidth={5} />
        {/* the lens */}
        <ellipse cx={170} cy={0} rx={34} ry={132} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
        <ellipse cx={176} cy={0} rx={24} ry={114} fill={on > 0.05 ? mixc('#ffd0d6', '#fff4f4', on) : '#7fb2c8'} stroke={INK} strokeWidth={3} />
        {[-70, -35, 0, 35, 70].map((q) => (
          <path key={q} d={`M${176 - Math.sqrt(1 - (q / 114) ** 2) * 20} ${q}h${Math.sqrt(1 - (q / 114) ** 2) * 40}`} stroke={on > 0.05 ? '#ff8aa0' : '#4c8aa6'} strokeWidth={3} opacity={0.6} />
        ))}
        {/* the face on the side of the drum */}
        <g transform={`translate(-60 0) ${flipped ? 'scale(1 -1)' : ''}`}>
          {[-34, 34].map((d) => (
            <g key={d}>
              <ellipse cx={d} cy={-14} rx={24} ry={mood === 'shock' ? 34 : 28} fill="#fff" stroke={INK} strokeWidth={5} />
              <circle cx={d + 8} cy={-10 + lookY * 14} r={12} fill={INK} />
              <circle cx={d + 12} cy={-15 + lookY * 14} r={4} fill="#fff" />
              {shut > 0.05 && <rect x={d - 26} y={-44} width={52} height={60 * shut} rx={10} fill="#d42a40" stroke={INK} strokeWidth={4} />}
              <path
                d={mood === 'smug' || mood === 'proud' ? `M${d - 24} ${-52 + (d > 0 ? 4 : -4)}L${d + 24} ${-52 - (d > 0 ? 4 : -4)}` : mood === 'shame' ? `M${d - 22} ${-46 + (d > 0 ? -6 : 6)}L${d + 22} ${-46 + (d > 0 ? 6 : -6)}` : `M${d - 20} -54Q${d} -66 ${d + 20} -54`}
                stroke={INK}
                strokeWidth={8}
              />
            </g>
          ))}
          <path
            d={mood === 'proud' || mood === 'smug' ? 'M-30 40Q0 70 34 36' : mood === 'shame' ? 'M-24 58Q0 40 24 58' : mood === 'shock' ? 'M-12 46a12 16 0 1 0 24 0a12 16 0 1 0 -24 0' : 'M-20 48H20'}
            stroke={INK}
            strokeWidth={8}
            fill={mood === 'shock' ? '#5a0a1a' : 'none'}
          />
        </g>
      </g>
      {on > 0.02 && <Glow x={lampLens(0, 0, 1, aim)[0]} y={lampLens(0, 0, 1, aim)[1]} r={260 + 20 * sn(t, 0.5)} c="#ff7d9a" o={on} />}
    </g>
  );
};

/* ---------------- the truck ---------------- */
/** an ivory flatbed truck facing right; x, y = middle of the bed at road level; roll = metres the wheels have turned */
export const BED = 300; // height of the flat bed above the road, at s = 1
export const Truck: React.FC<{t: number; x: number; y: number; s?: number; roll?: number; go?: number}> = ({t, x, y, s = 1, roll = 0, go = 0}) => {
  const bump = go * Math.abs(sn(t, 0.23)) * 4;
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} -78)`}>
      <circle r={80} fill="#22202c" stroke={INK} strokeWidth={6} />
      <circle r={44} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
      <g transform={`rotate(${(roll / 80) * (180 / Math.PI)})`}>
        {[0, 72, 144, 216, 288].map((g) => (
          <circle key={g} cx={26} cy={0} r={6} fill="#5c6570" transform={`rotate(${g})`} />
        ))}
      </g>
      <circle r={10} fill="#e8aa36" stroke={INK} strokeWidth={3} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cx={60} cy={4} rx={600} ry={26} fill="#3a1408" opacity={0.28} />
      <g transform={`translate(0 ${-bump})`}>
        {/* chassis */}
        <rect x={-520} y={-190} width={1100} height={40} rx={10} fill="#3a3848" stroke={INK} strokeWidth={6} />
        {/* the flat bed with a marigold border */}
        <path d="M-540 -300H330V-190H-540Z" fill="url(#pIvory)" stroke={INK} strokeWidth={7} />
        <path d="M-540 -300H330" stroke="#c99a3a" strokeWidth={12} />
        {[...Array(18)].map((_, i) => (
          <circle key={i} cx={-520 + i * 48} cy={-262} r={14} fill={i % 2 ? MARI : '#ff7a1a'} stroke="#b05a08" strokeWidth={3} />
        ))}
        <path d="M-540 -230H330" stroke="#d8c39a" strokeWidth={4} />
        {/* the cab */}
        <path d="M340 -190V-470Q340 -500 370 -500H500Q540 -500 560 -460L620 -330Q640 -300 640 -260V-190Z" fill="url(#pIvory)" stroke={INK} strokeWidth={7} />
        <path d="M380 -470H500Q520 -470 534 -444L580 -350H380Z" fill="#9fd4ec" stroke={INK} strokeWidth={6} />
        <path d="M400 -455L440 -455L400 -380Z" fill="#fff" opacity={0.6} />
        <rect x={600} y={-280} width={46} height={24} rx={8} fill="#fff3a8" stroke={INK} strokeWidth={4} />
        <rect x={340} y={-230} width={300} height={18} fill="#c99a3a" stroke={INK} strokeWidth={4} />
        <path d="M360 -330H420" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        {/* a marigold garland across the front */}
        <path d="M560 -470Q600 -400 640 -300" fill="none" stroke="#ff8a1a" strokeWidth={16} strokeDasharray="2 14" strokeLinecap="round" />
        {wheel(-360)}
        {wheel(-170)}
        {wheel(480)}
      </g>
      {go > 0.1 &&
        [0, 1, 2].map((i) => {
          const q = (t * 1.6 + i / 3) % 1;
          return <circle key={i} cx={-560 - q * 220} cy={-110 - q * 50} r={20 + q * 40} fill="#fff" opacity={(1 - q) * 0.35 * go} />;
        })}
    </g>
  );
};

/* ---------------- the physics stall's apparatus ---------------- */
/** a black box with one round window, holding an airless glass tube with a metal plate; a meter and a brass bell beside it.
 * x, y = bottom middle of the box on the counter. needle 0..1; ring = how hard the bell is ringing; hit = light falling on the plate; flow = electrons leaving */
export const RIG = {win: [-120, -170] as P, meter: [150, -150] as P, bell: [330, -250] as P};
export const rigPt = (x: number, y: number, s: number, p: P): P => [x + p[0] * s, y + p[1] * s];
export const Rig: React.FC<{t: number; x: number; y: number; s?: number; needle?: number; ring?: number; hit?: number; hitC?: string; flow?: number; metal?: 'K' | 'Pt'; swap?: number; dial?: boolean}> = ({
  t, x, y, s = 1, needle = 0, ring = 0, hit = 0, hitC = '#ff6b8a', flow = 0, metal = 'K', swap = 0, dial = true,
}) => {
  const shake = ring > 0 ? Math.sin(t * 60) * 14 * ring : 0;
  const ang = mix(-62, 62, cl(needle)) + (needle > 0.02 ? Math.sin(t * 23) * 1.5 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={80} cy={4} rx={420} ry={20} fill="#2a0e04" opacity={0.3} />
      {/* wires */}
      <path d="M-20 -230Q60 -300 120 -220" fill="none" stroke={INK} strokeWidth={9} />
      <path d="M-20 -230Q60 -300 120 -220" fill="none" stroke="#d2462c" strokeWidth={5} />
      <path d="M190 -200Q260 -240 300 -280" fill="none" stroke={INK} strokeWidth={9} />
      <path d="M190 -200Q260 -240 300 -280" fill="none" stroke="#2c6ad2" strokeWidth={5} />
      {/* the black box */}
      <rect x={-250} y={-300} width={260} height={300} rx={18} fill="url(#pLacquer)" stroke={INK} strokeWidth={7} />
      <path d="M-236 -284H-6" stroke="#8d88b0" strokeWidth={6} opacity={0.6} />
      {[[-250, -300], [10, -300], [-250, 0], [10, 0]].map(([cx, cy], i) => (
        <path key={i} d={`M${cx + (cx < 0 ? 0 : -34)} ${cy + (cy < 0 ? 0 : -34)}h34v34h-34z`} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
      ))}
      {/* the window and the tube behind it */}
      <circle cx={-120} cy={-170} r={92} fill="#14122a" stroke="url(#pBrass)" strokeWidth={16} />
      <circle cx={-120} cy={-170} r={92} fill="none" stroke={INK} strokeWidth={4} />
      <g>
        <clipPath id="rigwin">
          <circle cx={-120} cy={-170} r={84} />
        </clipPath>
        <g clipPath="url(#rigwin)">
          <rect x={-210} y={-260} width={180} height={180} fill={mixc('#1c1838', hitC, hit * 0.35)} />
          <ellipse cx={-120} cy={-170} rx={66} ry={92} fill="url(#pGlass)" stroke="#cfe8f5" strokeWidth={4} />
          {/* the plate, and the collector wire */}
          <g transform={`translate(0 ${-swap * 200 + (swap > 0.5 ? 200 * 2 * (1 - swap) : 0) * 0})`}>
            <rect x={-150} y={-220} width={34} height={104} rx={6} fill={metal === 'K' ? 'url(#pK)' : 'url(#pPt)'} stroke={INK} strokeWidth={4} />
            <path d="M-142 -212v88" stroke="#fff" strokeWidth={5} opacity={0.7} />
          </g>
          <path d="M-80 -220V-118" stroke="#e8aa36" strokeWidth={8} />
          <path d="M-80 -220V-118" stroke={INK} strokeWidth={2} opacity={0.5} />
          {hit > 0 && <Glow x={-134} y={-168} r={70} c={hitC} o={hit} />}
          {flow > 0 &&
            [...Array(7)].map((_, i) => {
              const q = (t * (1.4 + rnd(i) * 0.8) + rnd(i * 5)) % 1;
              return <circle key={i} cx={mix(-112, -86, q)} cy={-200 + rnd(i * 9) * 64 + sn(t, 0.6, i / 7) * 4} r={6} fill="url(#pElec)" stroke="#0e3a6c" strokeWidth={2} opacity={flow * Math.sin(q * Math.PI)} />;
            })}
          <path d="M-170 -240Q-160 -258 -140 -252" stroke="#fff" strokeWidth={7} fill="none" opacity={0.7} />
        </g>
      </g>
      <Txt x={-120} y={-38} s={44} c="#ffe7a8">
        {metal}
      </Txt>
      {/* the meter */}
      {dial && (
        <g transform="translate(150 -150)">
          <rect x={-30} y={60} width={60} height={90} fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
          <circle r={92} fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
          <circle r={76} fill="#fffaf0" stroke={INK} strokeWidth={4} />
          {[...Array(9)].map((_, i) => {
            const g = ((-62 + i * 15.5 - 90) * Math.PI) / 180;
            return <path key={i} d={`M${Math.cos(g) * 62} ${Math.sin(g) * 62}L${Math.cos(g) * 72} ${Math.sin(g) * 72}`} stroke={INK} strokeWidth={i % 4 ? 3 : 6} />;
          })}
          <path d="M-56 -30A64 64 0 0 1 56 -30" fill="none" stroke="#ff4f7a" strokeWidth={6} opacity={0.5} strokeDasharray="1 0" />
          <g transform={`rotate(${ang})`}>
            <path d="M-5 6L0 -68L5 6Z" fill="#c4122e" stroke={INK} strokeWidth={2} />
          </g>
          <circle r={10} fill="url(#pBrass)" stroke={INK} strokeWidth={3} />
          <path d="M-60 -40Q-40 -66 -10 -72" stroke="#fff" strokeWidth={7} fill="none" opacity={0.8} />
        </g>
      )}
      {/* the bell on its bracket */}
      <path d="M300 0V-250H350" fill="none" stroke={INK} strokeWidth={16} />
      <path d="M300 0V-250H350" fill="none" stroke="#9a5e12" strokeWidth={8} />
      <rect x={260} y={-12} width={90} height={16} rx={6} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
      <g transform={`translate(380 -250) rotate(${shake})`}>
        <path d="M-6 -6V8" stroke={INK} strokeWidth={6} />
        <path d="M-62 92Q-60 10 -8 6Q48 10 50 92Q60 96 60 104H-72Q-72 96 -62 92Z" fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
        <path d="M-40 80Q-40 30 -14 22" stroke="#fff6c8" strokeWidth={9} fill="none" opacity={0.8} />
        <circle cx={-6 + Math.sin(t * 60) * 22 * ring} cy={112} r={13} fill="url(#pBrass)" stroke={INK} strokeWidth={4} />
      </g>
      {ring > 0.05 &&
        [0, 1, 2].map((i) => {
          const q = (t * 2.2 + i / 3) % 1;
          return (
            <g key={i} opacity={ring * (1 - q)}>
              <path d={`M${450 + q * 60} ${-260 - q * 40}q20 30 0 60`} stroke={MARI} strokeWidth={8} fill="none" />
              <path d={`M${310 - q * 60} ${-260 - q * 40}q-20 30 0 60`} stroke={MARI} strokeWidth={8} fill="none" />
            </g>
          );
        })}
    </g>
  );
};

/* ---------------- the violet keyring torch ---------------- */
/** x, y = middle of the torch; a = degrees it points; s = 1 is about 100 px long (a lipstick next to a stage light) */
export const torchLens = (x: number, y: number, s: number, a: number): P => [x + Math.cos((a * Math.PI) / 180) * 52 * s, y + Math.sin((a * Math.PI) / 180) * 52 * s];
export const Torch: React.FC<{t: number; x: number; y: number; s?: number; a?: number; on?: number; ring?: boolean}> = ({t, x, y, s = 1, a = 0, on = 0, ring = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {ring && (
      <g>
        <circle cx={-62} cy={0} r={16} fill="none" stroke={INK} strokeWidth={7} />
        <circle cx={-62} cy={0} r={16} fill="none" stroke="#d8dee6" strokeWidth={4} />
        <rect x={-78} y={12} width={28} height={10} rx={3} fill="#ffcc4a" stroke={INK} strokeWidth={2.5} transform={`rotate(${sn(t, 0.9) * 10} -62 0)`} />
      </g>
    )}
    <rect x={-50} y={-15} width={86} height={30} rx={13} fill="url(#pViolet)" stroke={INK} strokeWidth={4} />
    <rect x={30} y={-19} width={22} height={38} rx={6} fill="url(#pSteel)" stroke={INK} strokeWidth={4} />
    <rect x={-40} y={-10} width={60} height={6} rx={3} fill="#fff" opacity={0.55} />
    <rect x={-14} y={-21} width={16} height={7} rx={3} fill="#ffcc4a" stroke={INK} strokeWidth={2.5} />
    <ellipse cx={52} cy={0} rx={4} ry={15} fill={on > 0.05 ? '#f4eaff' : '#7d8ab0'} stroke={INK} strokeWidth={2} />
    {on > 0.05 && <Glow x={56} y={0} r={50 + 6 * sn(t, 0.4)} c="#b47aff" o={on} />}
  </g>
);
/** a lipstick, for scale */
export const Lipstick: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <rect x={-50} y={-16} width={58} height={32} rx={5} fill="url(#pBrass)" />
    <rect x={8} y={-12} width={20} height={24} rx={3} fill="#e8aa36" />
    <path d="M28 -10H48L58 4V10H28Z" fill="#d4164a" />
  </g>
);

/* ---------------- sweets ---------------- */
export const Katli: React.FC<{t: number; x: number; y: number; s?: number; open?: number}> = ({t, x, y, s = 1, open = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={4} rx={190} ry={14} fill="#2a0e04" opacity={0.3} />
    {/* the lid, hinged at the back: it stands up behind the sweets as it opens */}
    <g transform={`translate(0 ${-70 - open * 10})`}>
      <path d={`M-170 0V${-24 - open * 120}H170V0Z`} fill="url(#pVelvet)" stroke={INK} strokeWidth={6} />
      <path d={`M-150 ${-16 - open * 100}H150`} stroke="#ffd0e0" strokeWidth={6} opacity={0.6} />
      <path d={`M-20 ${-12 - open * 60}Q0 ${-40 - open * 60} 20 ${-12 - open * 60}`} fill="none" stroke={MARI} strokeWidth={7} />
    </g>
    <path d="M-170 0V-70H170V0Z" fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
    <path d="M-160 -60H160" stroke="#fff4c0" strokeWidth={6} opacity={0.7} />
    {[...Array(7)].map((_, i) =>
      [0, 1].map((r) => {
        const cx = -132 + i * 44 + r * 22,
          cy = -84 - r * 16;
        return (
          <g key={i + '-' + r} opacity={cl(open * 3)}>
            <path d={`M${cx} ${cy - 18}L${cx + 22} ${cy}L${cx} ${cy + 18}L${cx - 22} ${cy}Z`} fill="#f6e8cf" stroke="#a88a5a" strokeWidth={3} />
            <path d={`M${cx - 6} ${cy - 8}L${cx + 4} ${cy - 2}`} stroke="#fff" strokeWidth={4} />
            {rnd(i * 3 + r) > 0.5 && <circle cx={cx + 8} cy={cy + 4} r={2.5 + 1.5 * Math.abs(sn(t, 1.1, i * 0.3))} fill="#fff" />}
          </g>
        );
      }),
    )}
    <path d="M-60 -40H60" stroke="#c4122e" strokeWidth={14} />
    <Txt x={0} y={-24} s={28} c="#7a1020">
      KAJU KATLI
    </Txt>
  </g>
);

/* ---------------- small creatures ---------------- */
export const Moth: React.FC<{t: number; x: number; y: number; s?: number; a?: number; seed?: number; sleepy?: boolean; fan?: boolean}> = ({t, x, y, s = 1, a = 0, seed = 0, sleepy, fan}) => {
  const f = Math.abs(Math.sin(t * 22 + seed * 3));
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <path key={d} d={`M0 0Q${d * 46} ${-50 * (0.3 + 0.7 * f)} ${d * 60} ${-8}Q${d * 40} 22 0 6Z`} fill="#f4e2c4" />
      ))}
      {[-1, 1].map((d) => (
        <circle key={'s' + d} cx={d * 34} cy={-8 * f} r={6} fill="#d8a870" stroke="none" />
      ))}
      <ellipse cx={0} cy={4} rx={10} ry={20} fill="#b88a5a" />
      <circle cx={0} cy={-18} r={11} fill="#c89a6a" />
      <path d="M-4 -27Q-10 -44 -18 -46M4 -27Q10 -44 18 -46" fill="none" strokeWidth={2.5} />
      {sleepy ? (
        <path d="M-7 -19q3 3 6 0M2 -19q3 3 6 0" fill="none" strokeWidth={2.4} />
      ) : (
        [-4.5, 4.5].map((d) => <circle key={d} cx={d} cy={-19} r={3.2} fill={INK} stroke="none" />)
      )}
      {fan && (
        <g transform={`rotate(${sn(t, 0.25) * 25} 12 -10)`}>
          <path d="M12 -10L40 -36A36 36 0 0 1 46 -4Z" fill={ROSE} />
        </g>
      )}
    </g>
  );
};
export const Fly: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const f = Math.abs(Math.sin(t * 40));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={2.5}>
      <ellipse cx={-8} cy={-14} rx={12} ry={6 + 4 * f} fill="#e8f6ff" opacity={0.8} transform="rotate(-30 -8 -14)" />
      <ellipse cx={8} cy={-14} rx={12} ry={6 + 4 * f} fill="#e8f6ff" opacity={0.8} transform="rotate(30 8 -14)" />
      <ellipse cx={0} cy={0} rx={12} ry={10} fill="#2c3440" />
      <circle cx={10} cy={-3} r={7} fill="#c4122e" />
      <circle cx={12} cy={-4} r={2} fill="#fff" stroke="none" />
    </g>
  );
};

/* ---------------- the coconut shy ---------------- */
/** the seven posts of the painted shy, at the top of each post */
export const POSTS: P[] = [402, 585, 772, 957, 1143, 1327, 1515].map((x) => [x, 470] as P);
export type Nut = 'calm' | 'wobble' | 'dizzy' | 'fly' | 'shrug';
export const Coconut: React.FC<{t: number; x: number; y: number; r?: number; feel?: Nut; a?: number; seed?: number; tag?: number; grip?: number}> = ({t, x, y, r = 60, feel = 'calm', a = 0, seed = 0, tag = 1, grip = 0}) => {
  const shut = blink(t, seed * 1.7);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 60})`} strokeLinejoin="round" strokeLinecap="round">
      {/* the stand's little hands that grip it */}
      {grip > 0 &&
        [-1, 1].map((d) => (
          <g key={d} opacity={cl(grip)}>
            <path d={`M${d * 40} 62Q${d * 74} 50 ${d * 62} 22`} stroke={INK} strokeWidth={12} fill="none" />
            <path d={`M${d * 40} 62Q${d * 74} 50 ${d * 62} 22`} stroke="#e8aa36" strokeWidth={6} fill="none" />
            <circle cx={d * 60} cy={20} r={11} fill="#fff" stroke={INK} strokeWidth={4} />
          </g>
        ))}
      <ellipse cx={0} cy={0} rx={58} ry={56} fill="url(#pNut)" stroke={INK} strokeWidth={5} />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${-44 + i * 11} ${-38 + Math.abs(i - 4) * 6}q${4 + rnd(i + seed) * 4} 8 ${2} 16`} stroke="#c99060" strokeWidth={3} fill="none" opacity={0.7} />
      ))}
      <ellipse cx={-20} cy={-28} rx={16} ry={8} fill="#fff" opacity={0.25} transform="rotate(-30 -20 -28)" />
      {/* face */}
      {feel === 'dizzy' || feel === 'fly' ? (
        [-16, 16].map((d) => <path key={d} d={feel === 'fly' ? `M${d - 9} -6q9 -10 18 0` : `M${d - 8} -12l16 12M${d + 8} -12l-16 12`} stroke={INK} strokeWidth={5} fill="none" />)
      ) : (
        [-16, 16].map((d) => (
          <g key={d}>
            <ellipse cx={d} cy={-6} rx={10} ry={feel === 'wobble' ? 14 : 12} fill="#fff" stroke={INK} strokeWidth={3} />
            <circle cx={d + (feel === 'wobble' ? Math.sin(t * 20) * 3 : 2)} cy={-4} r={5} fill={INK} />
            {shut > 0.3 && <rect x={d - 11} y={-19} width={22} height={26 * shut} rx={5} fill="#8c5228" />}
          </g>
        ))
      )}
      <path
        d={feel === 'fly' ? 'M-14 16Q0 34 14 16Z' : feel === 'wobble' ? 'M-12 20q6 -6 12 0t12 0' : feel === 'shrug' ? 'M-12 20Q0 14 12 22' : feel === 'dizzy' ? 'M-10 22a10 6 0 1 0 20 0a10 6 0 1 0 -20 0' : 'M-12 18Q0 28 12 18'}
        stroke={INK}
        strokeWidth={4}
        fill={feel === 'fly' ? '#5a1a0a' : 'none'}
      />
      {tag > 0 && (
        <g transform={`translate(34 30) scale(${tag})`}>
          <circle r={19} fill="url(#pElec)" stroke={NAVY} strokeWidth={3.5} />
          <text textAnchor="middle" y={9} fontFamily={fontFamily} fontWeight={800} fontSize={28} fill={NAVY}>
            e
          </text>
          <path d="M8 -12h9" stroke={NAVY} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};
/** kind: ping (a red-light ping pong ball) or cricket (a violet cricket ball) */
export const Ball: React.FC<{x: number; y: number; r?: number; kind?: 'ping' | 'cricket'; spin?: number; o?: number}> = ({x, y, r = 20, kind = 'ping', spin = 0, o = 1}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${spin}) scale(${r / 20})`} opacity={o}>
      <circle r={20} fill={kind === 'ping' ? 'url(#pPing)' : 'url(#pCricket)'} stroke={INK} strokeWidth={kind === 'ping' ? 2.5 : 3} />
      {kind === 'cricket' && (
        <g fill="none" stroke="#fff" strokeWidth={2.4}>
          <path d="M-14 -14Q0 0 -14 14" />
          <path d="M-10 -16Q4 0 -10 16" strokeDasharray="2 3" />
        </g>
      )}
      <ellipse cx={-7} cy={-8} rx={6} ry={3.5} fill="#fff" opacity={0.75} transform="rotate(-30 -7 -8)" />
    </g>
  );
/** where a thrown ball is: from a to b in a low arc */
export const arc = (a: P, b: P, q: number, h = 120): P => [mix(a[0], b[0], q), mix(a[1], b[1], q) - Math.sin(q * Math.PI) * h];

/* ---------------- the idea's own pieces ---------------- */
/** an electron: a little blue bead with a face */
export const Elec: React.FC<{t: number; x: number; y: number; r?: number; joy?: boolean; o?: number; seed?: number}> = ({t, x, y, r = 16, joy, o = 1, seed = 0}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${r / 16})`} opacity={o}>
      <circle r={16} fill="url(#pElec)" stroke={NAVY} strokeWidth={2.5} />
      {joy
        ? [-5, 5].map((d) => <path key={d} d={`M${d - 3} -1q3 -4 6 0`} stroke={NAVY} strokeWidth={2.2} fill="none" />)
        : [-5, 5].map((d) => <circle key={d} cx={d} cy={-2} r={2.4 * (1 - blink(0, seed) * 0)} fill={NAVY} />)}
      <path d={joy ? 'M-5 5Q0 10 5 5' : 'M-3 6H3'} stroke={NAVY} strokeWidth={2} fill="none" strokeLinecap="round" />
      <ellipse cx={-6} cy={-8} rx={4} ry={2.4} fill="#fff" opacity={0.8} />
    </g>
  );
/** a photon: a glowing bead of light with a tiny face */
export const Photon: React.FC<{t: number; x: number; y: number; r?: number; c: string; o?: number; seed?: number}> = ({t, x, y, r = 22, c, o = 1, seed = 0}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <Glow x={x} y={y} r={r * 3} c={c} o={0.7 + 0.2 * sn(t, 0.5, seed)} />
      <circle cx={x} cy={y} r={r} fill={mixc(c, '#ffffff', 0.45)} stroke={mixc(c, '#000000', 0.45)} strokeWidth={r * 0.12} />
      <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.25} fill="#fff" opacity={0.85} />
      {[-1, 1].map((d) => (
        <circle key={d} cx={x + d * r * 0.3} cy={y - r * 0.05} r={r * 0.11} fill={mixc(c, '#000000', 0.6)} />
      ))}
      <path d={`M${x - r * 0.25} ${y + r * 0.3}Q${x} ${y + r * 0.5} ${x + r * 0.25} ${y + r * 0.3}`} stroke={mixc(c, '#000000', 0.6)} strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
    </g>
  );
/** a sine wave path from x0 to x1 around y */
export const wavePath = (x0: number, x1: number, y: number, amp: number, len: number, ph: number, n = 80) =>
  'M' +
  [...Array(n + 1)]
    .map((_, i) => {
      const x = mix(x0, x1, i / n);
      return `${x.toFixed(1)} ${(y + Math.sin(((x - ph) / len) * Math.PI * 2) * amp).toFixed(1)}`;
    })
    .join('L');
/** a sine wave whose wavelength shrinks from len0 at x0 to len1 at x1 (the spectrum, red to violet) */
export const chirpPath = (x0: number, x1: number, y: number, amp: number, len0: number, len1: number, ph: number, n = 220) => {
  let phase = ph,
    d = '';
  for (let i = 0; i <= n; i++) {
    const x = mix(x0, x1, i / n),
      len = mix(len0, len1, i / n);
    if (i) phase += ((x1 - x0) / n / len) * Math.PI * 2;
    d += (i ? 'L' : 'M') + `${x.toFixed(1)} ${(y + Math.sin(phase) * amp).toFixed(1)}`;
  }
  return d;
};
/** an energy bar standing on y: h in px, with its colour and a number on top */
export const EBar: React.FC<{x: number; y: number; w?: number; h: number; c: string; label?: string; o?: number; face?: 'joy' | 'sad' | 'calm'; t?: number}> = ({x, y, w = 150, h, c, label, o = 1, face, t = 0}) =>
  o <= 0 || h <= 0 ? null : (
    <g opacity={o} strokeLinejoin="round">
      <rect x={x - w / 2 + 12} y={y - h + 12} width={w} height={h} rx={18} fill="#3a1408" opacity={0.18} />
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={18} fill={c} stroke={INK} strokeWidth={6} />
      <rect x={x - w / 2 + 14} y={y - h + 14} width={w * 0.18} height={Math.max(0, h - 28)} rx={8} fill="#fff" opacity={0.4} />
      {face && h > 70 && (
        <g transform={`translate(${x} ${y - h + 50})`}>
          {[-22, 22].map((d) =>
            face === 'joy' ? (
              <path key={d} d={`M${d - 9} 0q9 -12 18 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
            ) : (
              <g key={d}>
                <ellipse cx={d} cy={-2} rx={10} ry={12} fill="#fff" stroke={INK} strokeWidth={3} />
                <circle cx={d + 2} cy={face === 'sad' ? 3 : 0} r={5} fill={INK} />
              </g>
            ),
          )}
          <path d={face === 'joy' ? 'M-14 16Q0 30 14 16' : face === 'sad' ? 'M-12 24Q0 14 12 24' : 'M-10 20H10'} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      )}
      {label && (
        <g>
          <rect x={x - 118} y={y - h - 100} width={236} height={78} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <Txt x={x} y={y - h - 44} s={50} c={INK}>
            {label}
          </Txt>
        </g>
      )}
    </g>
  );

/* ---------------- history ---------------- */
export const Calendar: React.FC<{x: number; y: number; s?: number; year: number; flip?: number}> = ({x, y, s = 1, year, flip = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-130} y={-10} width={260} height={290} rx={14} fill="#3a1408" opacity={0.2} transform="translate(10 10)" />
    <rect x={-130} y={-10} width={260} height={290} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={6} />
    <rect x={-130} y={-10} width={260} height={74} rx={14} fill="#c4122e" stroke={INK} strokeWidth={6} />
    {[-70, 0, 70].map((d) => (
      <rect key={d} x={d - 8} y={-30} width={16} height={40} rx={8} fill="url(#pSteel)" stroke={INK} strokeWidth={3} />
    ))}
    <Txt x={0} y={190} s={96} c={INK}>
      {String(year)}
    </Txt>
    {flip > 0 && flip < 1 && (
      <path d={`M-130 64H130V${64 + 216 * (1 - flip)}Q0 ${64 + 216 * (1 - flip) + 40} -130 ${64 + 216 * (1 - flip)}Z`} fill="#fff4dc" stroke={INK} strokeWidth={4} />
    )}
  </g>
);
export const Medal: React.FC<{t: number; x: number; y: number; s?: number; turn?: number}> = ({t, x, y, s = 1, turn = 0}) => {
  const k = Math.cos(turn * Math.PI * 2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-60 -260L-20 -90H20L60 -260H24L0 -150L-24 -260Z" fill="url(#pVelvet)" stroke={INK} strokeWidth={5} />
      <Glow x={0} y={0} r={260} c="#ffe08a" o={0.6 + 0.2 * sn(t, 0.8)} />
      <g transform={`scale(${Math.max(0.06, Math.abs(k))} 1)`}>
        <circle r={120} fill="url(#pBrass)" stroke={INK} strokeWidth={7} />
        <circle r={96} fill="none" stroke="#9a5e12" strokeWidth={5} />
        <circle r={86} fill="none" stroke="#fff4c0" strokeWidth={3} strokeDasharray="4 10" />
        {/* a laurel and a star: no name, no portrait */}
        {[-1, 1].map((d) => (
          <g key={d}>
            {[0, 1, 2, 3, 4].map((i) => (
              <ellipse key={i} cx={d * (46 + i * 2)} cy={40 - i * 22} rx={9} ry={18} fill="#c8862a" transform={`rotate(${d * (30 - i * 12)} ${d * (46 + i * 2)} ${40 - i * 22})`} />
            ))}
          </g>
        ))}
        <path d="M0 -40L11 -12L40 -12L17 6L26 34L0 17L-26 34L-17 6L-40 -12L-11 -12Z" fill="#fff4c0" stroke="#9a5e12" strokeWidth={3} />
        <path d="M-80 -60Q-50 -100 0 -104" stroke="#fff" strokeWidth={9} fill="none" opacity={0.7} strokeLinecap="round" />
      </g>
    </g>
  );
};
/** a pair of white gloves (one of the four men, carrying) */
export const Glove: React.FC<{x: number; y: number; s?: number; a?: number; flip?: boolean}> = ({x, y, s = 1, a = 0, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`} fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <rect x={-70} y={-16} width={44} height={36} rx={8} fill="#1d3f8a" />
    <path d="M-30 -18H8Q22 -18 24 -6Q36 -8 36 2Q36 12 24 12Q22 22 8 22H-30Z" />
    <path d="M-4 -18V-28Q-4 -34 4 -34Q10 -34 10 -26V-16" />
  </g>
);
/** the trophies a rich man has bought */
export const Trophy: React.FC<{x: number; y: number; s?: number; tag?: string; o?: number}> = ({x, y, s = 1, tag, o = 1}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={cl(o)} strokeLinejoin="round">
      <ellipse cx={0} cy={4} rx={80} ry={10} fill="#3a1408" opacity={0.3} />
      <rect x={-60} y={-40} width={120} height={40} rx={6} fill="#5a2a14" stroke={INK} strokeWidth={5} />
      <path d="M-14 -40V-80H14V-40Z" fill="url(#pBrass)" stroke={INK} strokeWidth={5} />
      <path d="M-70 -200H70Q70 -100 0 -80Q-70 -100 -70 -200Z" fill="url(#pBrass)" stroke={INK} strokeWidth={6} />
      <path d="M-70 -180Q-110 -180 -100 -140Q-92 -116 -56 -112M70 -180Q110 -180 100 -140Q92 -116 56 -112" fill="none" stroke={INK} strokeWidth={14} />
      <path d="M-70 -180Q-110 -180 -100 -140Q-92 -116 -56 -112M70 -180Q110 -180 100 -140Q92 -116 56 -112" fill="none" stroke="#e8aa36" strokeWidth={7} />
      <path d="M-44 -186Q-44 -120 -10 -100" stroke="#fff6c8" strokeWidth={9} fill="none" opacity={0.8} strokeLinecap="round" />
      {tag && (
        <g transform="rotate(12 60 -60)">
          <path d="M40 -76L64 -100H150V-52H64Z" fill="#fffaf0" stroke={INK} strokeWidth={4} />
          <circle cx={62} cy={-76} r={6} fill={INK} />
          <Txt x={106} y={-64} s={30} c="#c4122e">
            {tag}
          </Txt>
        </g>
      )}
    </g>
  );
/** a stamp that slams down: WRONG */
export const Stamp: React.FC<{t: number; a: number; x: number; y: number; s?: number; r?: number; children: string}> = ({t, a, x, y, s = 1, r = -12, children}) => {
  if (t < a) return null;
  const p = pr(t, a, a + 0.18, (q) => q),
    k = mix(2.2, 1, p);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k * s})`} opacity={p}>
      <rect x={-170} y={-56} width={340} height={112} rx={16} fill="none" stroke="#d4162e" strokeWidth={12} />
      <text textAnchor="middle" y={26} fontFamily={fontFamily} fontWeight={900} fontSize={80} fill="#d4162e" letterSpacing={6}>
        {children}
      </text>
    </g>
  );
};
