// "Which Lockers Stay Open?"  The cast, the props and the long corridor. People and places are painted; lockers, cake, students and sums are drawn here.
import React from 'react';
import {Glow, Pic, Spark, back, blink, cl, eo, fontFamily, hOf, mix, pr, rnd, sc, sn, type View} from '@kit';

export const INK = '#2a1408'; // the warm dark outline of the paintings
export const NAVY = '#13234a';
export const MAG = '#c2186b'; // Mrs Rao's saree
export const GOLDS = '#f2b630';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/* ---------- the rule of the game: computed, never typed by hand ---------- */
/** how many students up to number k have touched locker n (the factors of n that are at most k) */
export const touches = (n: number, k: number) => {
  let c = 0;
  for (let d = 1; d <= Math.min(n, Math.floor(k)); d++) if (n % d === 0) c++;
  return c;
};
export const isOpen = (n: number, k: number) => touches(n, k) % 2 === 1;
export const factors = (n: number) => [...Array(n)].map((_, i) => i + 1).filter((d) => n % d === 0);
/** a door that swings when student k (a real number, it grows with time) reaches it: 0 shut, 1 open */
export const doorAt = (n: number, k: number, swing = 0.35) => {
  const kk = Math.floor(k),
    now = isOpen(n, kk) ? 1 : 0;
  if (n % Math.max(1, kk) === 0 && kk >= 1 && kk <= n) {
    const before = isOpen(n, kk - 1) ? 1 : 0,
      f = cl((k - kk) / swing);
    return mix(before, now, back(f));
  }
  return now;
};

/* ---------- shared colours ---------- */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="oBody" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#1d3f8f" />
      <stop offset=".18" stopColor="#3566c8" />
      <stop offset=".55" stopColor="#2b58b6" />
      <stop offset="1" stopColor="#1a397f" />
    </linearGradient>
    <linearGradient id="oDoor" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#5d8fe6" />
      <stop offset=".35" stopColor="#3468cc" />
      <stop offset="1" stopColor="#21489c" />
    </linearGradient>
    <linearGradient id="oDoorIn" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#2a4f9c" />
      <stop offset="1" stopColor="#4a78cf" />
    </linearGradient>
    <linearGradient id="oInside" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f6dcab" />
      <stop offset=".6" stopColor="#e3b678" />
      <stop offset="1" stopColor="#c98f52" />
    </linearGradient>
    <linearGradient id="oBrass" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".45" stopColor="#f0b93a" />
      <stop offset="1" stopColor="#a86c12" />
    </linearGradient>
    <linearGradient id="oCream" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset="1" stopColor="#f3dfc0" />
    </linearGradient>
    <linearGradient id="oCakeTop" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset="1" stopColor="#f6e3c6" />
    </linearGradient>
    <linearGradient id="oCakeSide" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffe9c8" />
      <stop offset=".5" stopColor="#fff6e6" />
      <stop offset="1" stopColor="#efc996" />
    </linearGradient>
    <linearGradient id="oMag" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#f2559c" />
      <stop offset="1" stopColor="#a5105a" />
    </linearGradient>
    <linearGradient id="oTeak" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c27a3e" />
      <stop offset="1" stopColor="#7a4019" />
    </linearGradient>
    <radialGradient id="oBadge" cx=".35" cy=".3" r=".85">
      <stop offset="0" stopColor="#fffbe8" />
      <stop offset=".6" stopColor="#fbe7b4" />
      <stop offset="1" stopColor="#e0b766" />
    </radialGradient>
    <radialGradient id="oFlame" cx=".5" cy=".7" r=".6">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".5" stopColor="#ffd34a" />
      <stop offset="1" stopColor="#ff7a1a" />
    </radialGradient>
    <linearGradient id="oFloor" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#e8cfa6" />
      <stop offset="1" stopColor="#d6b27e" />
    </linearGradient>
    <linearGradient id="oCeil" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#4e2a12" />
      <stop offset="1" stopColor="#7a4622" />
    </linearGradient>
  </defs>
);

/* ---------- people: painted poses, faces drawn here ---------- */
export type Mood = 'calm' | 'happy' | 'shock' | 'worry' | 'sly' | 'laugh' | 'focus' | 'grin' | 'hold';
type Pose = {ax: number; front: boolean; fx: number; fy: number; gap: number; er: number; mx: number; my: number; dir?: number; brows: boolean; skin: string};
/** drawn eyes and mouths are scaled up from the measured sizes so a feeling reads on a phone */
const FACE = 1.28;
const TSKIN = '#d9925e',
  RSKIN = '#d39468';
export const POSES: Record<string, Pose> = {
  tara_panic: {ax: 278, front: true, fx: 248, fy: 218, gap: 34, er: 13, mx: 248, my: 288, brows: true, skin: TSKIN},
  tara_count: {ax: 330, front: true, fx: 298, fy: 198, gap: 36, er: 13, mx: 292, my: 260, brows: true, skin: TSKIN},
  tara_run: {ax: 560, front: false, fx: 830, fy: 196, gap: 0, er: 12, mx: 846, my: 262, dir: 1, brows: true, skin: TSKIN},
  tara_watch: {ax: 300, front: false, fx: 62, fy: 182, gap: 0, er: 12, mx: 50, my: 256, dir: -1, brows: true, skin: TSKIN},
  dev_bang: {ax: 625, front: true, fx: 577, fy: 214, gap: 32, er: 12.5, mx: 584, my: 280, brows: true, skin: '#c98552'},
  rao_walk: {ax: 410, front: false, fx: 456, fy: 166, gap: 0, er: 8.5, mx: 466, my: 236, dir: 1, brows: false, skin: RSKIN},
  rao_smile: {ax: 290, front: true, fx: 249, fy: 172, gap: 44, er: 10, mx: 250, my: 246, brows: false, skin: RSKIN},
};
const EyeD: React.FC<{x: number; y: number; r: number; lx: number; ly: number; shut: number; mood: Mood; side?: number; skin: string; d: number}> = ({x, y, r, lx, ly, shut, mood, side = 0, skin, d}) => {
  const big = mood === 'shock' ? 1.25 : 1,
    rx = r * big * (side ? 0.78 : 1),
    ry = r * 1.22 * big;
  if (mood === 'laugh' || mood === 'happy' || shut > 0.85)
    return (
      <path
        d={mood === 'laugh' || mood === 'happy' ? `M${x - rx} ${y + ry * 0.2}Q${x} ${y - ry * 0.9} ${x + rx} ${y + ry * 0.2}` : `M${x - rx} ${y}Q${x} ${y + ry * 0.55} ${x + rx} ${y}`}
        stroke="#2a1a1a"
        strokeWidth={r * 0.28}
        fill="none"
        strokeLinecap="round"
      />
    );
  const id = `ey${Math.round(x * 10)}_${Math.round(y * 10)}_${d}`;
  const lid = mood === 'sly' ? 0.45 : mood === 'focus' ? 0.25 : 0;
  return (
    <g>
      <clipPath id={id}>
        <ellipse cx={x} cy={y} rx={rx} ry={ry} />
      </clipPath>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fffaf2" />
      <g clipPath={`url(#${id})`}>
        <ellipse cx={x + lx * rx * 0.45 + side * rx * 0.25} cy={y + ly * ry * 0.35 + ry * 0.08} rx={rx * 0.62} ry={ry * 0.62} fill="#3a2214" />
        <ellipse cx={x + lx * rx * 0.45 + side * rx * 0.25} cy={y + ly * ry * 0.35 + ry * 0.1} rx={rx * 0.36} ry={ry * 0.38} fill="#120806" />
        <circle cx={x + lx * rx * 0.45 + side * rx * 0.25 + rx * 0.2} cy={y + ly * ry * 0.35 - ry * 0.18} r={rx * 0.2} fill="#fff" />
        <rect x={x - rx * 2} y={y - ry * 3} width={rx * 4} height={ry * 2 + 2 * ry * Math.max(lid, shut)} fill={skin} />
      </g>
      <path d={`M${x - rx * 1.05} ${y - ry * (0.55 - 0.9 * Math.max(lid, shut))}Q${x} ${y - ry * (1.15 - 1.4 * Math.max(lid, shut))} ${x + rx * 1.05} ${y - ry * (0.55 - 0.9 * Math.max(lid, shut))}`} stroke="#2a1a1a" strokeWidth={r * 0.22} fill="none" strokeLinecap="round" />
    </g>
  );
};
const FaceD: React.FC<{t: number; p: Pose; mood: Mood; lx: number; ly: number; seed: number; flipped: boolean}> = ({t, p, mood, lx, ly, seed, flipped}) => {
  const shut = blink(t, seed),
    r = p.er * FACE,
    dirL = flipped ? -lx : lx;
  const browY = mood === 'shock' ? -2.4 : mood === 'worry' ? -1.9 : -1.75,
    tilt = mood === 'worry' ? 16 : mood === 'sly' || mood === 'focus' ? -12 : mood === 'shock' ? 4 : 0;
  const Mouth = () => {
    const x = p.mx,
      y = p.my,
      w = r * 1.7;
    if (mood === 'shock' || mood === 'hold') return <ellipse cx={x} cy={y + 2} rx={r * (mood === 'hold' ? 0.4 : 0.62)} ry={r * (mood === 'hold' ? 0.3 : 0.85)} fill="#5a1e22" />;
    if (mood === 'laugh' || mood === 'grin')
      return (
        <g>
          <path d={`M${x - w} ${y - r * 0.25}Q${x} ${y - r * 0.05} ${x + w} ${y - r * 0.25}Q${x + w * 0.5} ${y + r * 1.5} ${x} ${y + r * 1.4}Q${x - w * 0.5} ${y + r * 1.5} ${x - w} ${y - r * 0.25}Z`} fill="#6b1f2a" stroke="#4a1418" strokeWidth={r * 0.12} strokeLinejoin="round" />
          <path d={`M${x - w * 0.8} ${y - r * 0.12}Q${x} ${y + r * 0.2} ${x + w * 0.8} ${y - r * 0.12}L${x + w * 0.7} ${y + r * 0.25}Q${x} ${y + r * 0.45} ${x - w * 0.7} ${y + r * 0.25}Z`} fill="#fff" />
          <ellipse cx={x} cy={y + r * 1.05} rx={w * 0.45} ry={r * 0.3} fill="#e0606a" />
        </g>
      );
    if (mood === 'worry') return <path d={`M${x - w * 0.6} ${y + r * 0.3}q${w * 0.2} ${-r * 0.5} ${w * 0.4} 0t${w * 0.4} 0t${w * 0.4} 0`} stroke="#6b1f2a" strokeWidth={r * 0.3} fill="none" strokeLinecap="round" />;
    const b = mood === 'happy' ? r * 0.9 : mood === 'sly' ? r * 0.55 : mood === 'focus' ? r * 0.05 : r * 0.55,
      ww = mood === 'sly' ? w * 0.85 : mood === 'focus' ? w * 0.4 : w * 0.7,
      off = mood === 'sly' ? r * 0.35 : 0;
    return <path d={`M${x - ww} ${y - off}Q${x} ${y + b * 1.6} ${x + ww} ${y + off}`} stroke="#6b1f2a" strokeWidth={r * 0.3} fill="none" strokeLinecap="round" />;
  };
  if (p.front) {
    return (
      <g>
        {[-1, 1].map((d) => (
          <ellipse key={'c' + d} cx={p.fx + d * (p.gap + r * 0.7)} cy={p.fy + r * 2.4} rx={r * 1.1} ry={r * 0.6} fill="#f06a5a" opacity={0.28} />
        ))}
        {[-1, 1].map((d) => (
          <g key={d}>
            <EyeD x={p.fx + d * p.gap} y={p.fy} r={r} lx={dirL} ly={ly} shut={shut} mood={mood} skin={p.skin} d={d + 2} />
            {p.brows && <rect x={p.fx + d * p.gap - r * 1.15} y={p.fy + r * browY - r * 0.22} width={r * 2.3} height={r * 0.44} rx={r * 0.22} fill="#2a1a16" transform={`rotate(${d * tilt} ${p.fx + d * p.gap} ${p.fy + r * browY})`} />}
          </g>
        ))}
        <Mouth />
      </g>
    );
  }
  const s = p.dir || 1;
  return (
    <g>
      <ellipse cx={p.fx - s * r * 0.9} cy={p.fy + r * 2.5} rx={r * 1.1} ry={r * 0.6} fill="#f06a5a" opacity={0.28} />
      <EyeD x={p.fx} y={p.fy} r={r} lx={s * 0.5 + dirL * 0.3} ly={ly} shut={shut} mood={mood} side={s} skin={p.skin} d={9} />
      {p.brows && <rect x={p.fx - r} y={p.fy + r * browY - r * 0.22} width={r * 2} height={r * 0.44} rx={r * 0.22} fill="#2a1a16" transform={`rotate(${s * tilt} ${p.fx} ${p.fy + r * browY})`} />}
      <Mouth />
    </g>
  );
};
/** a person standing with feet at x, y. h = how tall a standing person is on screen (all poses share the scale) */
export const Who: React.FC<{t: number; id: string; x: number; y: number; h: number; mood?: Mood; lx?: number; ly?: number; flip?: boolean; a?: number; o?: number; seed?: number; sq?: number; badge?: string; children?: any}> = ({
  t, id, x, y, h, mood = 'calm', lx = 0, ly = 0, flip, a = 0, o = 1, seed = 0.3, sq = 0, badge, children,
}) => {
  if (o <= 0) return null;
  const p = POSES[id],
    k = h / 1400,
    W = poseW(id),
    H = hOf(id, W),
    br = sn(t, 2.9, seed) * 0.006;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.5)} ${k * (1 + br - sq)}) translate(${-p.ax} ${-H})`}>
      <ellipse cx={p.ax} cy={H - 8} rx={W * 0.32} ry={26} fill="#5a3010" opacity={0.22} />
      <Pic id={id} x={0} y={0} w={W} />
      <FaceD t={t} p={p} mood={mood} lx={lx} ly={ly} seed={seed} flipped={!!flip} />
      {badge && <PinBadge id={id} text={badge} flip={!!flip} />}
      {children}
    </g>
  );
};
/** a pose's picture width in its own pixels */
export const poseW = (id: string) => 1 / sc(id, 1);
/** where a pixel of a pose lands on screen */
export const handAt = (id: string, x: number, y: number, h: number, px: number, py: number, flip = false): [number, number] => {
  const p = POSES[id],
    k = h / 1400,
    H = hOf(id, poseW(id));
  return [x + (flip ? -1 : 1) * (px - p.ax) * k, y - (H - py) * k];
};
const PIN: Record<string, [number, number, number]> = {dev_bang: [655, 470, 34], rao_walk: [452, 440, 40], rao_smile: [372, 410, 40]};
const PinBadge: React.FC<{id: string; text: string; flip: boolean}> = ({id, text, flip}) => {
  const q = PIN[id];
  if (!q) return null;
  const [x, y, r] = q;
  const rao = id.startsWith('rao');
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      {rao &&
        [...Array(12)].map((_, i) => (
          <ellipse key={i} rx={r * 0.5} ry={r * 0.22} cx={r * 1.05} fill={i % 2 ? '#ffb02e' : '#ffd04a'} stroke={INK} strokeWidth={2} transform={`rotate(${i * 30})`} />
        ))}
      {rao && <path d={`M${-r * 0.5} ${r * 0.6}L${-r * 0.8} ${r * 2.2}L${-r * 0.2} ${r * 1.8}L0 ${r * 0.7}ZM${r * 0.5} ${r * 0.6}L${r * 0.8} ${r * 2.2}L${r * 0.2} ${r * 1.8}L0 ${r * 0.7}Z`} fill="#ffd04a" stroke={INK} strokeWidth={2} />}
      <circle r={r} fill="url(#oBadge)" stroke={INK} strokeWidth={3.5} />
      <text y={r * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * (text.length > 2 ? 0.85 : 1.1)} fill={rao ? MAG : NAVY}>
        {text}
      </text>
    </g>
  );
};

/* ---------- one locker: origin at the middle of its foot. o = how open the door is (0..1) ---------- */
export const LW = 112,
  LH = 300;
export const Locker: React.FC<{t: number; n: number; o: number; glow?: number; face?: Mood | null; ribbon?: boolean; inside?: any; seed?: number; dim?: number; tiny?: boolean}> = ({
  t, n, o, glow = 0, face = null, ribbon, inside, seed = 0, dim = 0, tiny,
}) => {
  const th = cl(o, -0.2, 1.15) * 1.95,
    c = Math.cos(th),
    hx = -LW / 2 + 4,
    dw = LW - 8;
  const door = (
    <g transform={`matrix(${c} 0 0 1 ${hx} 0)`}>
      {c > 0 ? (
        <g>
          <rect x={0} y={-LH + 6} width={dw} height={LH - 10} rx={4} fill="url(#oDoor)" stroke={INK} strokeWidth={3 / Math.max(0.3, c)} />
          {!tiny && (
            <g>
              <rect x={8} y={-LH + 14} width={dw - 16} height={LH - 26} rx={3} fill="none" stroke="#8fb3f2" strokeWidth={2} opacity={0.7} />
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x={dw / 2 - 26} y={-LH + 30 + i * 11} width={52} height={5} rx={2.5} fill="#16306c" opacity={0.8} />
              ))}
              {[0, 1, 2, 3].map((i) => (
                <rect key={'b' + i} x={dw / 2 - 26} y={-56 + i * 11} width={52} height={5} rx={2.5} fill="#16306c" opacity={0.8} />
              ))}
              <rect x={dw - 18} y={-156} width={9} height={44} rx={4.5} fill="url(#oBrass)" stroke={INK} strokeWidth={2} />
            </g>
          )}
          <rect x={dw / 2 - 34} y={-232} width={68} height={42} rx={12} fill="url(#oBrass)" stroke={INK} strokeWidth={2.5} />
          <rect x={dw / 2 - 28} y={-227} width={56} height={32} rx={9} fill="#fff7e2" />
          <text x={dw / 2} y={-201} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={n > 99 ? 22 : 27} fill={NAVY}>
            {n}
          </text>
          {face && <DoorFace t={t} x={dw / 2} y={-140} mood={face} seed={seed} />}
          <rect x={0} y={-LH + 6} width={dw * 0.3} height={LH - 10} fill="#fff" opacity={0.08} />
        </g>
      ) : (
        <rect x={0} y={-LH + 6} width={dw} height={LH - 10} rx={4} fill="url(#oDoorIn)" stroke={INK} strokeWidth={3 / Math.max(0.3, -c)} />
      )}
      <rect x={0} y={-LH + 6} width={dw} height={LH - 10} fill="#0a1840" opacity={cl((1 - Math.abs(c)) * 0.35 + dim)} />
    </g>
  );
  return (
    <g>
      <rect x={-LW / 2} y={-LH} width={LW} height={LH} rx={5} fill="url(#oBody)" stroke={INK} strokeWidth={3} />
      <rect x={-LW / 2 - 2} y={-LH - 8} width={LW + 4} height={12} rx={4} fill="url(#oBrass)" stroke={INK} strokeWidth={2} />
      {o > 0.02 && (
        <g>
          <rect x={hx} y={-LH + 6} width={dw} height={LH - 10} fill="url(#oInside)" />
          <rect x={hx} y={-LH + 6} width={dw} height={14} fill="#7a4a24" opacity={0.35} />
          <rect x={hx + 2} y={-196} width={dw - 4} height={7} fill="url(#oTeak)" />
          <rect x={hx} y={-LH + 6} width={10} height={LH - 10} fill="#6a3a18" opacity={0.25} />
          {glow > 0 && <rect x={hx} y={-LH + 6} width={dw} height={LH - 10} fill="#fff3b0" opacity={glow * 0.6} />}
          {inside}
        </g>
      )}
      {ribbon && <Ribbon t={t} x={hx + dw * Math.max(c, 0.05)} y={-120} />}
      {door}
      {dim > 0 && <rect x={-LW / 2} y={-LH} width={LW} height={LH} fill="#0a1840" opacity={dim * 0.6} />}
    </g>
  );
};
/** the end of the cake's ribbon, caught in the door */
export const Ribbon: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M0 -6Q${14 + sn(t, 1.3) * 3} ${6} ${10 + sn(t, 1.1) * 5} 34L${20 + sn(t, 1.1) * 5} 30Q${24 + sn(t, 1.3) * 3} 6 2 -10Z`} fill="url(#oMag)" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
  </g>
);
const DoorFace: React.FC<{t: number; x: number; y: number; mood: Mood; seed: number}> = ({t, x, y, mood, seed}) => {
  const sh = blink(t, seed);
  const lid = mood === 'calm' ? 0.55 : mood === 'sly' ? 0.4 : 0; // 'calm' on a door means bored
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-1, 1].map((d) =>
        mood === 'happy' || sh > 0.8 ? (
          <path key={d} d={`M${d * 18 - 9} 0q9 ${mood === 'happy' ? -9 : 5} 18 0`} stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d * 18} cy={0} rx={10} ry={mood === 'shock' ? 14 : 12} fill="#fffaf0" stroke={NAVY} strokeWidth={2.5} />
            <circle cx={d * 18 + 2} cy={2} r={4.5} fill={NAVY} />
            <rect x={d * 18 - 12} y={-14} width={24} height={14 * lid + 1} fill="#3468cc" />
            <path d={`M${d * 18 - 11} ${-13 + 14 * lid}h22`} stroke={NAVY} strokeWidth={2.5} strokeLinecap="round" />
          </g>
        ),
      )}
      {mood === 'shock' ? (
        <ellipse cy={30} rx={7} ry={9} fill={NAVY} />
      ) : mood === 'happy' ? (
        <path d="M-14 24Q0 40 14 24Z" fill="#7a1f2a" stroke={NAVY} strokeWidth={2.5} strokeLinejoin="round" />
      ) : mood === 'calm' ? (
        <path d="M-10 30H10" stroke={NAVY} strokeWidth={3.5} strokeLinecap="round" />
      ) : (
        <path d="M-12 28Q0 20 12 28" stroke={NAVY} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

/* ---------- the cake: square, 36 candles in six rows of six. Origin at the middle of its foot ---------- */
export const Cake: React.FC<{t: number; s?: number; n?: number; lit?: number; bow?: boolean}> = ({t, s = 1, n = 36, lit = 0, bow = true}) => {
  const W = 120,
    H = 52,
    D = 46, // depth of the top, drawn going up and to the right
    cand: React.ReactNode[] = [];
  for (let r = 5; r >= 0; r--)
    for (let c = 0; c < 6; c++) {
      const i = r * 6 + c;
      if (i >= n) continue;
      const u = (c + 0.5) / 6,
        v = (r + 0.5) / 6,
        x = -W / 2 + u * W + v * D * 0.5,
        y = -H - 4 - v * D * 0.62 - 2,
        on = cl(lit - i);
      cand.push(
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect x={-2.2} y={-20} width={4.4} height={20} rx={1.5} fill={i % 3 === 0 ? '#ff8fbf' : i % 3 === 1 ? '#ffd34a' : '#8fd0ff'} stroke={INK} strokeWidth={0.9} />
          <path d="M-2.2 -15l4.4 -3M-2.2 -8l4.4 -3" stroke="#fff" strokeWidth={1.2} />
          <path d="M0 -20v-3" stroke={INK} strokeWidth={1} />
          {on > 0 && (
            <g transform={`translate(0 -25) scale(${on * (1 + sn(t, 0.23, i * 0.37) * 0.12)})`}>
              <circle r={9} fill="#ffe27a" opacity={0.35} />
              <path d={`M0 -10Q5 -3 3.5 1Q0 4 -3.5 1Q-5 -3 0 -10Z`} fill="url(#oFlame)" transform={`rotate(${sn(t, 0.41, i * 0.2) * 8})`} />
            </g>
          )}
        </g>,
      );
    }
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={D * 0.2} cy={2} rx={W * 0.62} ry={7} fill="#5a3010" opacity={0.25} />
      {/* stand */}
      <path d={`M${-W / 2 - 6} -2H${W / 2 + 6 + D * 0.3}L${W / 2 + D * 0.55} -10H${-W / 2 + D * 0.25}Z`} fill="url(#oBrass)" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {/* side, front, top */}
      <path d={`M${W / 2} -6L${W / 2 + D * 0.5} ${-6 - D * 0.62}V${-6 - D * 0.62 - H}L${W / 2} ${-6 - H}Z`} fill="#efc996" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <rect x={-W / 2} y={-6 - H} width={W} height={H} fill="url(#oCakeSide)" stroke={INK} strokeWidth={2.2} />
      <path d={`M${-W / 2} ${-6 - H}L${-W / 2 + D * 0.5} ${-6 - H - D * 0.62}H${W / 2 + D * 0.5}L${W / 2} ${-6 - H}Z`} fill="url(#oCakeTop)" stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      {/* piping */}
      {[...Array(12)].map((_, i) => (
        <circle key={i} cx={-W / 2 + 5 + i * ((W - 10) / 11)} cy={-6 - H} r={4.2} fill="#ffb02e" stroke={INK} strokeWidth={1} />
      ))}
      {[...Array(12)].map((_, i) => (
        <circle key={'b' + i} cx={-W / 2 + 5 + i * ((W - 10) / 11)} cy={-9} r={3.6} fill="#ffd04a" stroke={INK} strokeWidth={0.9} />
      ))}
      {bow && (
        <g>
          <rect x={-W / 2} y={-6 - H * 0.55} width={W} height={11} fill="url(#oMag)" stroke={INK} strokeWidth={1.6} />
          <path d={`M${W / 2} ${-6 - H * 0.55}l${D * 0.5} ${-D * 0.62}v11l${-D * 0.5} ${D * 0.62}Z`} fill="#a5105a" stroke={INK} strokeWidth={1.4} />
          <g transform={`translate(${-W * 0.18} ${-6 - H * 0.5})`}>
            <path d="M0 0C-18 -18 -30 -4 -22 6C-14 14 -4 6 0 0ZM0 0C18 -18 30 -4 22 6C14 14 4 6 0 0Z" fill="url(#oMag)" stroke={INK} strokeWidth={1.8} />
            <path d="M-3 2L-12 22L-5 19L0 4ZM3 2L12 22L5 19L0 4Z" fill="#a5105a" stroke={INK} strokeWidth={1.4} />
            <circle r={5} fill="#f2559c" stroke={INK} strokeWidth={1.6} />
          </g>
        </g>
      )}
      {cand}
    </g>
  );
};
/** a cake box hanging by its ribbon loop from a fist at 0,0 */
export const CakeBox: React.FC<{t: number; s?: number; swing?: number}> = ({t, s = 1, swing = 0}) => (
  <g transform={`scale(${s}) rotate(${swing})`}>
    <path d="M-16 4Q0 -14 16 4L22 46H-22Z" fill="none" stroke="#a5105a" strokeWidth={5} strokeLinejoin="round" />
    <rect x={-56} y={44} width={112} height={78} rx={6} fill="#fff6ea" stroke={INK} strokeWidth={3} />
    <path d="M-56 44L-44 32H44L56 44Z" fill="#f3dfc0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-8} y={32} width={16} height={90} fill="url(#oMag)" stroke={INK} strokeWidth={2} />
    <rect x={-56} y={74} width={112} height={12} fill="url(#oMag)" stroke={INK} strokeWidth={2} />
    <text y={112} x={-30} fontFamily={fontFamily} fontWeight={800} fontSize={16} fill="#a5105a" textAnchor="middle">
      36
    </text>
  </g>
);

/* ---------- a student of the game: a round enamel badge with arms and legs and a number ---------- */
export type Feel = 'calm' | 'happy' | 'shock' | 'wink' | 'proud' | 'sad' | 'bored';
export const HUES = ['#e94e77', '#2f9a8f', '#f2a23a', '#5b6fd6', '#c2186b', '#1f9ed1', '#e0682d', '#7a4dd8', '#3aa655'];
export const hue = (n: number) => HUES[n % HUES.length];
export const Stu: React.FC<{
  t: number; n: number | string; x: number; y: number; r?: number; feel?: Feel; go?: number; pace?: number; arms?: 'down' | 'up' | 'shrug' | 'tap' | 'out' | 'hold' | 'bow'; seed?: number; o?: number; c?: string; look?: number; up?: number; gray?: number; flip?: boolean; lean?: number;
}> = ({t, n, x, y, r = 40, feel = 'calm', go = 0, pace = 2.2, arms = 'down', seed = 0, o = 1, c, look = 0, up = 0, gray = 0, flip, lean = 0}) => {
  if (o <= 0 || r <= 0.5) return null;
  const col = gray > 0.5 ? '#9aa3ad' : c || hue(typeof n === 'number' ? n : 4),
    ph = (t * pace + rnd(seed * 3.3 + 1)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 5 * go + Math.abs(sn(t, 1.9, rnd(seed))) * 1.5 + up,
    k = r / 40,
    label = String(n),
    hy = -78 - bob;
  const leg = (d: number) => {
    const q = ph + (d > 0 ? Math.PI : 0);
    return [d * 11 + Math.sin(q) * 14 * go, -Math.max(0, Math.cos(q)) * 10 * go - up * 0.9] as const;
  };
  const hand = (d: number): [number, number] => {
    const sway = Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 9 * go;
    if (arms === 'up') return [d * 46, hy - 60 + sn(t, 0.6, d * 0.25) * 5];
    if (arms === 'shrug') return [d * 58, hy - 14];
    if (arms === 'out') return [d * 66, hy + 30];
    if (arms === 'tap') return d > 0 ? [70, hy + 4 + sn(t, 0.3) * 6] : [-30, -38 - bob];
    if (arms === 'hold') return d > 0 ? [64, hy + 18] : [-34, -40 - bob];
    if (arms === 'bow') return d > 0 ? [30, hy + 56] : [-40, -36 - bob];
    return [d * 34 + sway, -36 - bob];
  };
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k}) rotate(${lean})`}>
      <ellipse cy={2} rx={34} ry={6} fill="#4a2a10" opacity={0.25} />
      {[-1, 1].map((d) => {
        const [fx, fy] = leg(d),
          [hx2, hy2] = hand(d);
        return (
          <g key={d}>
            <path d={`M${d * 10} ${-36 - bob}Q${(d * 10 + fx) / 2} ${-18 + fy / 2} ${fx} ${fy - 5}`} stroke={NAVY} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d={`M${fx - 7} ${fy - 1}Q${fx - 7} ${fy - 11} ${fx + 3} ${fy - 11}Q${fx + 15} ${fy - 9} ${fx + 15} ${fy - 1}Z`} fill="#7a2a20" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
            <path d={`M${d * 24} ${hy + 36}Q${d * 40} ${(hy + 36 + hy2) / 2 + 6} ${hx2} ${hy2}`} stroke={NAVY} strokeWidth={7} fill="none" strokeLinecap="round" />
            <circle cx={hx2} cy={hy2} r={7.5} fill="#fff" stroke={INK} strokeWidth={2} />
          </g>
        );
      })}
      {/* body: a little blazer */}
      <path d={`M-26 ${-34 - bob}Q-30 ${hy + 30} -14 ${hy + 26}H14Q30 ${hy + 30} 26 ${-34 - bob}Z`} fill={col} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d={`M-7 ${hy + 27}L0 ${hy + 44}L7 ${hy + 27}Z`} fill="#fff" />
      {/* head: the badge */}
      <g transform={`translate(0 ${hy}) rotate(${sn(t, 3.1, rnd(seed)) * 3}) scale(${flip ? -1 : 1} 1)`}>
        <circle r={40} fill={col} stroke={INK} strokeWidth={3} />
        <circle r={33} fill={gray > 0.5 ? '#e3e6ea' : 'url(#oBadge)'} />
        <text y={label.length > 2 ? -6 : -4} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={label.length > 2 ? 21 : label.length > 1 ? 26 : 29} fill={NAVY}>
          {label}
        </text>
        <BadgeFace t={t} feel={feel} seed={seed} look={look} />
      </g>
    </g>
  );
};
const BadgeFace: React.FC<{t: number; feel: Feel; seed: number; look: number}> = ({t, feel, seed, look}) => {
  const shut = blink(t, seed * 1.7 + 0.4) > 0.6 || feel === 'proud';
  const lx = look * 1.6;
  return (
    <g transform="translate(0 10)">
      {[-1, 1].map((d) =>
        (feel === 'wink' && d > 0) || feel === 'happy' || shut ? (
          <path key={d} d={`M${d * 11 - 6} 1q6 ${feel === 'happy' || (feel === 'wink' && d > 0) ? -7 : 4} 12 0`} stroke={NAVY} strokeWidth={3} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d * 11} cy={0} rx={feel === 'shock' ? 5.6 : 4.8} ry={feel === 'shock' ? 7 : 6} fill={NAVY} />
            <circle cx={d * 11 + 1.6 + lx} cy={-2.2} r={1.7} fill="#fff" />
            {feel === 'bored' && <path d={`M${d * 11 - 6} -2h12`} stroke={NAVY} strokeWidth={3} />}
            {feel === 'sad' && <path d={`M${d * 11 - 6} ${-8 - d * 2}L${d * 11 + 6} ${-8 + d * 2}`} stroke={NAVY} strokeWidth={2.4} strokeLinecap="round" />}
          </g>
        ),
      )}
      {feel === 'shock' ? (
        <ellipse cy={13} rx={4.5} ry={5.5} fill="#7a1f2a" stroke={NAVY} strokeWidth={1.6} />
      ) : feel === 'sad' ? (
        <path d="M-8 16Q0 9 8 16" stroke={NAVY} strokeWidth={2.8} fill="none" strokeLinecap="round" />
      ) : feel === 'bored' ? (
        <path d="M-6 13H6" stroke={NAVY} strokeWidth={2.8} strokeLinecap="round" />
      ) : feel === 'happy' || feel === 'proud' || feel === 'wink' ? (
        <path d="M-9 9Q0 10 9 9Q7 19 0 19Q-7 19 -9 9Z" fill="#7a1f2a" stroke={NAVY} strokeWidth={2} strokeLinejoin="round" />
      ) : (
        <path d="M-8 10Q0 17 8 10" stroke={NAVY} strokeWidth={2.8} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};

/* ---------- the corridor: a long cream wall with a hundred lockers. World x of locker n = LX(n); its foot is at y = FLOOR ---------- */
export const PITCH = 128,
  FLOOR = 948;
export const LX = (n: number) => (n - 1) * PITCH;
const TILE0 = 362,
  TILEW = 1190;
/** the painted wall, repeated; it is drawn in world coordinates, so put it inside a Layer */
const Wall: React.FC<{x0: number; x1: number}> = ({x0, x1}) => {
  const k0 = Math.floor((x0 + 300) / TILEW) - 1,
    k1 = Math.ceil((x1 + 300) / TILEW) + 1;
  return (
    <g>
      <defs>
        <clipPath id="wallTile">
          <rect x={TILE0 - 0.5} y={-60} width={TILEW + 1} height={1400} />
        </clipPath>
        <clipPath id="wallLow">
          <rect x={-200} y={1128} width={2400} height={200} />
        </clipPath>
        <clipPath id="wallHigh">
          <rect x={-200} y={-300} width={2400} height={250} />
        </clipPath>
      </defs>
      <rect x={x0 - 200} y={-1200} width={x1 - x0 + 400} height={1150} fill="url(#oCeil)" />
      <rect x={x0 - 200} y={1120} width={x1 - x0 + 400} height={1400} fill="url(#oFloor)" />
      {[...Array(Math.max(0, k1 - k0))].map((_, i) => {
        const k = k0 + i,
          X = k * TILEW - 300 - TILE0;
        const tr = k % 2 ? `translate(${(k + 1) * TILEW - 300 + TILE0} 0) scale(-1 1)` : `translate(${X} 0)`;
        return (
          <g key={k} transform={tr} clipPath="url(#wallTile)">
            <Pic id="corridor" x={-96} y={-54} w={2112} />
            <g clipPath="url(#wallLow)">
              <g transform="translate(0 2264) scale(1 -1)">
                <Pic id="corridor" x={-96} y={-54} w={2112} />
              </g>
            </g>
            <g clipPath="url(#wallHigh)">
              <g transform="translate(0 -104) scale(1 -1)">
                <Pic id="corridor" x={-96} y={-54} w={2112} />
              </g>
            </g>
          </g>
        );
      })}
    </g>
  );
};
/** which world x range the screen shows for a view */
export const span = (v: View): [number, number] => [v.cx - 960 / v.z, v.cx + 960 / v.z];
/** the corridor with its hundred lockers. open(n) gives each door; front = things standing in front of the lockers */
export const Hall: React.FC<{t: number; v: View; open: (n: number) => number; glow?: (n: number) => number; face?: (n: number) => Mood | null; inside?: (n: number) => any; ribbon?: number; dim?: (n: number) => number; children?: any; back?: any}> = ({
  t, v, open, glow, face, inside, ribbon = 36, dim, children, back: behind,
}) => {
  const [x0, x1] = span(v),
    n0 = Math.max(1, Math.floor(x0 / PITCH)),
    n1 = Math.min(100, Math.ceil(x1 / PITCH) + 2),
    tiny = v.z < 0.45,
    zp = v.z <= 1.45 ? v.z : 1.45 + (v.z - 1.45) * 0.12, // the painting is never blown up past its pixels
    cyw = FLOOR - ((FLOOR - v.cy) * v.z) / zp;
  return (
    <g>
    <g transform={`translate(960 540) rotate(${v.r || 0}) scale(${zp}) translate(${-v.cx} ${-cyw})`}>
      <Wall x0={v.cx - 960 / zp} x1={v.cx + 960 / zp} />
    </g>
    <g transform={`translate(960 540) rotate(${v.r || 0}) scale(${v.z}) translate(${-v.cx} ${-v.cy})`}>
      {behind}
      {[...Array(Math.max(0, n1 - n0 + 1))].map((_, i) => {
        const n = n0 + i;
        return (
          <g key={n} transform={`translate(${LX(n)} ${FLOOR})`}>
            <Locker t={t} n={n} o={open(n)} glow={glow ? glow(n) : 0} face={face ? face(n) : null} ribbon={n === ribbon && open(n) < 0.05} inside={inside ? inside(n) : null} seed={n * 0.37} dim={dim ? dim(n) : 0} tiny={tiny} />
          </g>
        );
      })}
      <rect x={x0 - 200} y={FLOOR - 2} width={x1 - x0 + 400} height={10} fill="#5a3010" opacity={0.12} />
      {children}
    </g>
    </g>
  );
};

/* ---------- small things ---------- */
/** a brass gear that turns */
export const Gear: React.FC<{x: number; y: number; r: number; a: number; teeth?: number; o?: number}> = ({x, y, r, a, teeth = 14, o = 1}) => {
  const pts: string[] = [];
  for (let i = 0; i < teeth * 4; i++) {
    const g = (i / (teeth * 4)) * Math.PI * 2,
      R = i % 4 < 2 ? r : r * 0.86;
    pts.push(`${Math.cos(g) * R},${Math.sin(g) * R}`);
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <polygon points={pts.join(' ')} fill="url(#oBrass)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <circle r={r * 0.68} fill="none" stroke="#a86c12" strokeWidth={r * 0.08} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={-r * 0.05} y={-r * 0.66} width={r * 0.1} height={r * 0.66} fill="#c88a22" transform={`rotate(${i * 60})`} />
      ))}
      <circle r={r * 0.16} fill="url(#oBrass)" stroke={INK} strokeWidth={3} />
    </g>
  );
};
/** a round sign on a brass frame */
export const Plaque: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 56, c = '#fffaf0', fg = NAVY, children}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.35, back) * (1 - pr(t, b - 0.2, b)),
    w = [...children].reduce((q, ch) => q + (/[MW]/.test(ch) ? 0.95 : /[ 1I.,]/.test(ch) ? 0.4 : /[A-Z0-9×=]/.test(ch) ? 0.76 : 0.6), 0) * s + s * 1.2;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3) * 3}) scale(${p}) rotate(${sn(t, 4.1) * 1})`}>
      <rect x={-w / 2 - 6} y={-s * 0.95 - 6} width={w + 12} height={s * 1.9 + 12} rx={s * 0.5} fill="url(#oBrass)" stroke={INK} strokeWidth={3} />
      <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.9} rx={s * 0.42} fill={c} />
      <text y={s * 0.36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};
/** tally marks in chalk-white with a navy edge */
export const Tally: React.FC<{t: number; x: number; y: number; n: number; s?: number; c?: string}> = ({x, y, n, s = 1, c = '#fff'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round">
    {[...Array(Math.floor(n))].map((_, i) => {
      const grp = Math.floor(i / 5),
        j = i % 5,
        X = grp * 120 + j * 20;
      return j === 4 ? (
        <g key={i}>
          <path d={`M${X - 88} 6L${X + 6} -66`} stroke={NAVY} strokeWidth={14} />
          <path d={`M${X - 88} 6L${X + 6} -66`} stroke={c} strokeWidth={7} />
        </g>
      ) : (
        <g key={i}>
          <path d={`M${X} 0V-70`} stroke={NAVY} strokeWidth={14} />
          <path d={`M${X} 0V-70`} stroke={c} strokeWidth={7} />
        </g>
      );
    })}
  </g>
);
/** a square of dots, built row by row: p = how many dots are in place */
export const Dots: React.FC<{t: number; x: number; y: number; rows: number; cols: number; gap: number; p: number; r?: number; hi?: (i: number, j: number) => number; c?: string}> = ({t, x, y, rows, cols, gap, p, r = 14, hi, c = '#f2b630'}) => (
  <g>
    {[...Array(rows * cols)].map((_, q) => {
      const i = Math.floor(q / cols),
        j = q % cols,
        s = cl(p - q) > 0 ? back(cl(p - q)) : 0;
      if (s <= 0) return null;
      const h = hi ? hi(i, j) : 0;
      return (
        <g key={q} transform={`translate(${x + (j - (cols - 1) / 2) * gap} ${y + (i - (rows - 1) / 2) * gap + sn(t, 2.4, q * 0.13) * 2}) scale(${s})`}>
          {h > 0 && <circle r={r * 2.2} fill="#fff3a0" opacity={0.5 * h} />}
          <circle r={r} fill={h > 0.5 ? MAG : c} stroke={INK} strokeWidth={2.5} />
          <circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.32} fill="#fff" opacity={0.75} />
        </g>
      );
    })}
  </g>
);
/** sun-coloured specks and a beam for any room */
export const Beam: React.FC<{t: number; x: number; y: number; w: number; l: number; a: number; o?: number}> = ({t, x, y, w, l, a, o = 0.35}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} style={{mixBlendMode: 'screen'}} opacity={o * (0.85 + 0.15 * sn(t, 3.7))}>
    <defs>
      <linearGradient id={`bm${Math.round(x)}`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#fff6cf" stopOpacity="1" />
        <stop offset="1" stopColor="#fff6cf" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d={`M${-w / 2} 0L${w / 2} 0L${w} ${l}L${-w} ${l}Z`} fill={`url(#bm${Math.round(x)})`} />
  </g>
);
export const Star4: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => <Spark x={x} y={y} r={r} o={o} c="#fffbe0" />;
/** a speech/thought bubble */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; p: number; tx: number; ty: number; children?: any; id: string}> = ({x, y, w, h, p, tx, ty, children, id}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={(tx - x) * (0.25 + i * 0.22) / p} cy={(ty - y) * (0.25 + i * 0.22) / p} r={10 + (2 - i) * 7} fill="#fffaf0" stroke={INK} strokeWidth={3} />
      ))}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.22} fill="#fffaf0" stroke={INK} strokeWidth={4} />
      <clipPath id={id}>
        <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w - 16} height={h - 16} rx={h * 0.2} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
/** rays of light from a point, drawn plainly (no blending) */
export const Shine: React.FC<{x: number; y: number; n?: number; r?: number; o: number; a?: number; c?: string}> = ({x, y, n = 12, r = 1600, o, a = 0, c = '#fff8d0'}) =>
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
      <defs>
        <radialGradient id="shineG" gradientUnits="userSpaceOnUse" cx={0} cy={0} r={r}>
          <stop offset="0" stopColor={c} stopOpacity="0.9" />
          <stop offset=".5" stopColor={c} stopOpacity="0.35" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </radialGradient>
      </defs>
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * Math.PI * 2,
          d = (Math.PI / n) * 0.42 * (0.7 + 0.6 * rnd(i + 3));
        return <polygon key={i} points={`0,0 ${Math.cos(g - d) * r},${Math.sin(g - d) * r} ${Math.cos(g + d) * r},${Math.sin(g + d) * r}`} fill="url(#shineG)" />;
      })}
    </g>
  );
export {eo, Glow, mix};
