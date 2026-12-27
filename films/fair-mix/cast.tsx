// The cast and props of this film. People and places are painted (pictures.json); everything that is counted, poured or turned is drawn here.
import React from 'react';
import {Face, KFace, Pic, Txt, back, blink, cl, ei, eio, eo, fontFamily, hOf, kf, mix, mixc, pr, rnd, sc, sn, type Mood, type P} from '@kit';

export const INK = '#33201c', // the outline of the painted people
  NAVY = '#17305a',
  RED = '#e5341f',
  MANGO = '#ffc21f',
  TURQ = '#12a9bf';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;
/** the colour of the drink depends on its ratio and on nothing else: 1 = two spoons to seven glasses, 3 = six to seven */
export const juice = (strength: number) => mixc(MANGO, RED, (strength - 1) / 2);

/** shading used by everything; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="qSide" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff" stopOpacity=".45" />
      <stop offset=".35" stopColor="#fff" stopOpacity="0" />
      <stop offset=".7" stopColor="#5a1a00" stopOpacity="0" />
      <stop offset="1" stopColor="#5a1a00" stopOpacity=".22" />
    </linearGradient>
    <linearGradient id="qSteel" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#f7fbfd" />
      <stop offset=".45" stopColor="#c3d0da" />
      <stop offset=".7" stopColor="#93a5b3" />
      <stop offset="1" stopColor="#dbe5ec" />
    </linearGradient>
    <radialGradient id="qChili" cx=".36" cy=".3" r=".85">
      <stop offset="0" stopColor="#ff8a5c" />
      <stop offset=".45" stopColor="#ee3d24" />
      <stop offset="1" stopColor="#b51d14" />
    </radialGradient>
    <linearGradient id="qBrass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#ffe9a6" />
      <stop offset=".3" stopColor="#f7c65a" />
      <stop offset=".72" stopColor="#dd9a35" />
      <stop offset="1" stopColor="#f3bd58" />
    </linearGradient>
    <linearGradient id="qGold" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2b0" />
      <stop offset=".5" stopColor="#f6bf3b" />
      <stop offset="1" stopColor="#c98314" />
    </linearGradient>
    <linearGradient id="qPlus" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#5fe0ea" />
      <stop offset=".5" stopColor="#16b1c6" />
      <stop offset="1" stopColor="#0b7f99" />
    </linearGradient>
    <linearGradient id="qPink" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff9aa6" />
      <stop offset="1" stopColor="#e9465f" />
    </linearGradient>
    <linearGradient id="qDrape" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#d9c5ea" />
      <stop offset=".5" stopColor="#b79bd0" />
      <stop offset="1" stopColor="#cfb8e2" />
    </linearGradient>
    <radialGradient id="qLight" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#fff" stopOpacity=".95" />
      <stop offset=".6" stopColor="#fff" stopOpacity=".5" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="qHot" cx=".5" cy=".5" r=".5">
      <stop offset="0" stopColor="#ff2a10" stopOpacity=".85" />
      <stop offset=".7" stopColor="#ff2a10" stopOpacity=".55" />
      <stop offset="1" stopColor="#ff2a10" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* ------------------------------------------------ the painted people ------------------------------------------------ */
type Who = 'girlpour' | 'girlproud' | 'girlpanic' | 'girlidea' | 'girlserve' | 'granhug' | 'gransip' | 'postrun' | 'postask' | 'unclesit';
const girl = {skin: '#dd9a65', brow: '#1f1c22'},
  gran = {skin: '#d99768', brow: '#8f9199'},
  post = {skin: '#dd9a65', brow: '#1f1c22'};
const FACE: Record<Who, {f: [number, number, number]; size: number; skin: string; brow: string; mouth?: boolean}> = {
  girlpour: {f: [300, 122, 27], size: 0.98, ...girl},
  girlproud: {f: [270, 124, 34], size: 1.08, ...girl},
  girlpanic: {f: [300, 128, 34], size: 1.08, ...girl},
  girlidea: {f: [334, 252, 27], size: 0.98, ...girl},
  girlserve: {f: [336, 124, 27], size: 0.98, ...girl},
  granhug: {f: [468, 118, 28], size: 0.98, ...gran},
  gransip: {f: [265, 120, 36], size: 1.06, ...gran},
  postrun: {f: [598, 236, 25], size: 0.9, ...post},
  postask: {f: [406, 162, 27], size: 0.95, ...post},
  unclesit: {f: [396, 132, 31], size: 1.02, skin: '#dd9a65', brow: '#4b4a52', mouth: false},
};
const RULER = 1214;
const dims = (id: Who): P => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, 1) * W];
};
/** where a pixel of a person's picture lands */
export const at = (id: Who, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const [W, H] = dims(id),
    k = gh / RULER;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
/** paints a hand again over the thing it holds */
export const Grip: React.FC<{id: Who; box: [number, number, number, number]}> = ({id, box: [x, y, w, h]}) => (
  <g>
    <clipPath id={`grip${id}${x}`}>
      <rect x={x} y={y} width={w} height={h} rx={14} />
    </clipPath>
    <g clipPath={`url(#grip${id}${x})`}>
      <Pic id={id} x={0} y={0} w={dims(id)[0]} />
    </g>
  </g>
);
/** one painted person. x, y = between the feet; gh = how tall the girl would be; children are drawn in the picture's own pixels, in front */
export const Act: React.FC<{
  t: number; id: Who; x: number; y: number; gh: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; shut?: number; o?: number;
  hot?: number; nod?: number; seed?: number; sx?: number; sy?: number; behind?: any; children?: any; shadow?: boolean;
}> = ({t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, shut = 0, o = 1, hot = 0, nod = 0, seed = 0.5, sx = 1, sy = 1, behind, children, shadow}) => {
  if (o <= 0) return null;
  const [W, H] = dims(id),
    k = gh / RULER,
    F = FACE[id],
    face = (
      <g transform={`translate(${F.f[0]} ${F.f[1]}) scale(${F.size})`}>
        <KFace t={t} cx={0} cy={0} g={F.f[2] / F.size} mood={mood} lx={lx} ly={ly} skin={hot > 0.4 ? mixc(F.skin, '#f0603c', hot) : F.skin} bc={F.brow} mouth={F.mouth ?? true} shut={shut} seed={seed} />
      </g>
    );
  return (
    <g opacity={cl(o)}>
      {shadow && <ellipse cx={x} cy={y - 4} rx={W * k * 0.42} ry={gh * 0.02} fill="#2c4a6a" opacity=".22" />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * sx} ${k * sy * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}>
        {behind}
        {id === 'gransip' ? (
          <g>
            <clipPath id="gBody">
              <path d={`M0 0H160V240H372V0H${W}V${H}H0Z`} />
            </clipPath>
            <clipPath id="gHead">
              <path d="M160 0H372V226L330 232Q265 262 205 232L160 226Z" />
            </clipPath>
            <g clipPath="url(#gBody)">
              <Pic id={id} x={0} y={0} w={W} />
            </g>
            <g transform={`translate(0 ${nod * 30}) rotate(${nod * 1.5} 265 230) translate(0 ${nod * 6}) scale(1 ${1 - nod * 0.035})`}>
              <g clipPath="url(#gHead)">
                <Pic id={id} x={0} y={0} w={W} />
              </g>
              {face}
            </g>
          </g>
        ) : (
          <g>
            <Pic id={id} x={0} y={0} w={W} />
            {hot > 0 && <ellipse cx={F.f[0]} cy={F.f[1] + 22} rx={74} ry={88} fill="url(#qHot)" opacity={hot * 0.8} />}
            {face}
          </g>
        )}
        {/* the painted cap badge becomes a plain red button; letters stick out of the bag, so he is clearly the postman */}
        {id === 'postrun' && <Button x={616} y={137} />}
        {id === 'postask' && <Button x={384} y={65} />}
        {id === 'unclesit' && <Tache t={t} k={hot} />}
        {children}
      </g>
    </g>
  );
};
const Button: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={21} fill="#d8372c" stroke={INK} strokeWidth={5} />
    <circle r={12} fill="none" stroke="#ff8f7a" strokeWidth={3} />
    <circle cx={-6} cy={-7} r={4} fill="#fff" opacity=".7" />
  </g>
);
const Tache: React.FC<{t: number; k: number}> = ({t, k}) => {
  const u = mix(-18, 16, k) + sn(t, 1.7) * 1.5;
  return (
    <g transform="translate(394 176)" stroke={INK} strokeWidth={3} strokeLinejoin="round" fill="#4b4a52">
      <path d={`M0 -6Q-16 -16 -34 -4Q-46 4 -56 ${u}Q-44 ${u + 16} -26 10Q-10 12 0 2Q10 12 26 10Q42 ${u + 16} 52 ${u}Q44 4 32 -4Q16 -16 0 -6Z`} />
      <path d={k > 0.5 ? 'M-12 24q12 -6 24 0' : 'M-12 18q12 8 24 0'} fill="none" strokeWidth={4.5} stroke="#7c2f33" strokeLinecap="round" />
    </g>
  );
};
/** steam from the ears */
export const Steam: React.FC<{t: number; x: number; y: number; d?: number; o?: number; s?: number; c?: string}> = ({t, x, y, d = 1, o = 1, s = 1, c = '#fff'}) => (
  <g opacity={o}>
    {[0, 1, 2, 3].map((i) => {
      const p = (t * 1.3 + i / 4) % 1;
      return <circle key={i} cx={x + d * p * 90 * s} cy={y - p * p * 70 * s} r={(8 + 22 * p) * s} fill={c} stroke="#c9d8e4" strokeWidth={2.5} opacity={(1 - p) * 0.95} />;
    })}
  </g>
);

/* ------------------------------------------------ spoons and glasses ------------------------------------------------ */
export type Feel = 'calm' | 'joy' | 'grin' | 'angry' | 'scared' | 'puff' | 'sleep';
const Mini: React.FC<{t: number; y: number; feel: Feel; seed: number; look: number; k?: number}> = ({t, y, feel, seed, look, k = 1}) => {
  const e = feel === 'scared' ? 1.3 : 1,
    shut = feel === 'joy' || feel === 'sleep' || feel === 'puff' || blink(t, rnd(seed) * 3) > 0.6;
  return (
    <g transform={`translate(0 ${y}) scale(${k})`} strokeLinecap="round">
      {[-9, 9].map((d) =>
        shut ? (
          <path key={d} d={`M${d - 5} 1q5 ${feel === 'joy' ? -7 : 5} 10 0`} stroke={INK} strokeWidth={2.8} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d} rx={5.8 * e} ry={7 * e} fill="#fff" stroke={INK} strokeWidth={1.5} />
            <circle cx={d + look * 2.2} cy={0.6} r={feel === 'scared' ? 2.4 : 3.4} fill={INK} />
          </g>
        ),
      )}
      {(feel === 'angry' || feel === 'grin') && <path d="M-17 -11L-5 -6M17 -11L5 -6" stroke={INK} strokeWidth={3.4} />}
      {feel === 'scared' && <path d="M-16 -8L-7 -12M16 -8L7 -12" stroke={INK} strokeWidth={2.6} />}
      {feel === 'joy' ? (
        <path d="M-8 9Q0 21 8 9Z" fill="#7c2f1a" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      ) : feel === 'grin' ? (
        <path d="M-11 9Q0 23 11 9Q0 13 -11 9Z" fill="#fff" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      ) : feel === 'angry' ? (
        <path d="M-8 16Q0 7 8 16Z" fill="#5c0f0a" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      ) : feel === 'scared' ? (
        <path d="M-7 14q3.5 -5 7 0t7 0" stroke={INK} strokeWidth={2.6} fill="none" />
      ) : (
        <path d={feel === 'puff' ? 'M-3 12h6' : 'M-6 10Q0 16 6 10'} stroke={INK} strokeWidth={2.6} fill="none" />
      )}
    </g>
  );
};
/** a spoon of chilli masala. It stands on (x, y) and is 120 tall when s = 1 */
export const Spoon: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; seed?: number; look?: number; a?: number; goggles?: boolean; hop?: number; limbs?: boolean; scarf?: boolean; o?: number}> = ({
  t, x, y, s = 1, feel = 'calm', seed = 0, look = 0, a = 0, goggles, hop = 0, limbs, scarf, o = 1,
}) => {
  if (s <= 0.01 || o <= 0) return null;
  const mad = feel === 'angry' || feel === 'grin',
    f = mad ? sn(t, 0.45, rnd(seed)) * 5 + 6 : sn(t, 2, rnd(seed)) * 1.5,
    w = sn(t, mad ? 0.7 : 2.4, rnd(seed)) * (mad ? 5 : 2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <ellipse rx={17} ry={4} fill="#3a2a50" opacity=".2" stroke="none" />
      <g transform={`translate(0 ${-hop}) rotate(${a + w})`}>
        {limbs && (
          <g fill="none" strokeLinecap="round" strokeWidth={4.5}>
            <path d={`M-4 -44Q-24 -44 -28 ${mad ? -66 : -30}`} />
            <path d={`M4 -44Q24 -44 28 ${mad ? -66 : -30}`} />
            <circle cx={-28} cy={mad ? -68 : -28} r={5.5} fill="#fff" strokeWidth={2.4} />
            <circle cx={28} cy={mad ? -68 : -28} r={5.5} fill="#fff" strokeWidth={2.4} />
          </g>
        )}
        <path d="M-5 -48L-6.5 -4Q0 3 6.5 -4L5 -48Z" fill="url(#qSteel)" />
        <ellipse cy={-76} rx={29} ry={33} fill="url(#qSteel)" />
        <path d={`M-24 -72Q-29 ${-100 - f * 0.3} -12 ${-106 - f * 0.5}Q-9 ${-120 - f} ${2 + w * 0.5} ${-126 - f}Q3 -112 13 ${-109 - f * 0.4}Q29 -98 24 -72Q19 -49 0 -49Q-19 -49 -24 -72Z`} fill="url(#qChili)" />
        <ellipse cx={-12} cy={-94} rx={6} ry={3.4} fill="#ffd2b8" opacity=".8" stroke="none" transform="rotate(-35 -12 -94)" />
        {scarf && <path d="M-22 -58Q0 -44 22 -58L20 -49Q0 -36 -20 -49Z" fill="#ffd23a" strokeWidth={2.4} />}
        <Mini t={t} y={-78} feel={feel} seed={seed} look={look} />
        {goggles && (
          <g fill="#8fe6ff" fillOpacity=".45" stroke="#1a7f96" strokeWidth={3.6}>
            <path d="M-25 -80H25" />
            <circle cx={-10} cy={-79} r={10.5} />
            <circle cx={10} cy={-79} r={10.5} />
          </g>
        )}
      </g>
    </g>
  );
};
/** a glass of mango juice. It stands on (x, y) and is 104 tall when s = 1. `inside` puts a spoon of masala in it */
export const Glass: React.FC<{t: number; x: number; y: number; s?: number; feel?: Feel; hot?: number; seed?: number; look?: number; a?: number; hop?: number; limbs?: boolean; pat?: number; inside?: number; level?: number; o?: number; plain?: boolean}> = ({
  t, x, y, s = 1, feel = 'calm', hot = 1, seed = 0, look = 0, a = 0, hop = 0, limbs, pat = 0, inside = 0, level = 1, o = 1, plain,
}) => {
  if (s <= 0.01 || o <= 0) return null;
  const c = juice(hot),
    shake = feel === 'scared' ? sn(t, 0.13, rnd(seed)) * 1.6 : 0,
    w = sn(t, 2.7, rnd(seed)) * 1.6,
    top = mix(-6, -80, level),
    q = 27 + (9 * -top) / 96;
  return (
    <g transform={`translate(${x + shake * s} ${y}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={3} strokeLinejoin="round">
      <ellipse rx={33} ry={5} fill="#3a2a50" opacity=".2" stroke="none" />
      <g transform={`translate(0 ${-hop}) rotate(${a + w})`}>
        {limbs && (
          <g fill="none" strokeLinecap="round" strokeWidth={4.5}>
            <path d={`M-30 -44Q-50 -40 ${-54 - pat * 6} ${feel === 'scared' ? -78 : -26}`} />
            <path d={`M30 -44Q50 -40 ${54 + pat * 6} ${feel === 'scared' ? -78 : -26 - pat * 34}`} />
            <circle cx={-54 - pat * 6} cy={feel === 'scared' ? -80 : -24} r={6} fill="#fff" strokeWidth={2.4} />
            <circle cx={54 + pat * 6} cy={feel === 'scared' ? -80 : -24 - pat * 34} r={6} fill="#fff" strokeWidth={2.4} />
          </g>
        )}
        <path d="M-36 -98L-27 -5Q-26 0 -20 0H20Q26 0 27 -5L36 -98Z" fill="#eaf8ff" fillOpacity=".82" />
        {inside > 0 && (
          <g transform={`translate(${9} ${mix(-260, -34, inside)}) rotate(16)`}>
            <path d="M-4.5 -44L-6 0H6L4.5 -44Z" fill="url(#qSteel)" strokeWidth={2.6} />
            <path d="M-19 -62Q-22 -84 -7 -90Q-5 -100 3 -106Q4 -94 12 -91Q22 -82 19 -62Q15 -43 0 -43Q-15 -43 -19 -62Z" fill="url(#qChili)" strokeWidth={2.6} />
          </g>
        )}
        <path d={`M${-q} ${top}L-25 -6Q-24 -2.5 -19 -2.5H19Q24 -2.5 25 -6L${q} ${top}Z`} fill={c} stroke="none" />
        <path d={`M${-q} ${top}L-25 -6Q-24 -2.5 -19 -2.5H19Q24 -2.5 25 -6L${q} ${top}Z`} fill="url(#qSide)" stroke="none" />
        <ellipse cy={top} rx={q} ry={5.5} fill={mixc(c, '#ffffff', 0.45)} strokeWidth={1.6} />
        <path d="M-36 -98L-27 -5Q-26 0 -20 0H20Q26 0 27 -5L36 -98" fill="none" />
        <ellipse cy={-98} rx={36} ry={6.5} fill="#fff" fillOpacity=".35" />
        <path d="M-26 -84L-21 -30" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity=".75" />
        {!plain && <Mini t={t} y={-42} feel={feel} seed={seed} look={look} />}
      </g>
    </g>
  );
};
/** two spoons and seven glasses, always exactly that: one copy of the recipe on a tray. Width about 440 when s = 1 */
export const Two7: React.FC<{t: number; x: number; y: number; s?: number; seed?: number; feel?: Feel; tray?: boolean; a?: number}> = ({t, x, y, s = 1, seed = 0, feel = 'joy', tray = true, a = 0}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {tray && (
        <g stroke={INK} strokeWidth={3.5}>
          <path d="M-250 -14Q-246 34 -200 36H200Q246 34 250 -14Z" fill="#dff1f8" />
          <ellipse cy={-14} rx={250} ry={34} fill="#fff" />
        </g>
      )}
      {[-66, 22, 110, 198].map((q, i) => (
        <Glass key={i} t={t} x={q} y={-54} s={1} feel={feel} seed={seed + i} />
      ))}
      <path d="M-104 -56H236V-14H-104Z" fill="#cfe6f0" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {[-22, 66, 154].map((q, i) => (
        <Glass key={i + 4} t={t} x={q} y={8} s={1.04} feel={feel} seed={seed + i + 4} />
      ))}
      {[-200, -142].map((q, i) => (
        <Spoon key={i} t={t} x={q} y={4} s={1.12} feel="calm" seed={seed + i + 9} />
      ))}
    </g>
  );

/* ------------------------------------------------ the jug and the pot ------------------------------------------------ */
export const JUG = 'M-84 -300Q-72 -214 -100 -146Q-128 -66 -94 0H94Q128 -66 100 -146Q72 -214 84 -300Z';
/** the jug stands on (x, y), 310 tall when s = 1 */
export const Jug: React.FC<{t: number; x: number; y: number; s?: number; sx?: number; sy?: number; hot?: number; level?: number; mood?: Mood; lx?: number; ly?: number; a?: number; shut?: number; seed?: number}> = ({
  t, x, y, s = 1, sx = 1, sy = 1, hot = 1, level = 1, mood = 'happy2', lx = 0, ly = 0, a = 0, shut = 0, seed = 1,
}) => {
  if (s <= 0.01) return null;
  const c = juice(hot),
    top = mix(4, -236, level) + sn(t, 1.9, rnd(seed)) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * sx} ${s * sy})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <ellipse cy={2} rx={112} ry={13} fill="#3a2a50" opacity=".22" stroke="none" />
      <path d="M82 -262Q176 -270 170 -170Q166 -92 104 -84" fill="none" strokeWidth={29} strokeLinecap="round" />
      <path d="M82 -262Q176 -270 170 -170Q166 -92 104 -84" fill="none" stroke="#cfeaf5" strokeWidth={19} strokeLinecap="round" />
      <path d={JUG} fill="#eaf8ff" fillOpacity=".85" />
      <clipPath id="jugIn">
        <path d={JUG} />
      </clipPath>
      <g clipPath="url(#jugIn)" stroke="none">
        <rect x={-140} y={top} width={280} height={320} fill={c} />
        <rect x={-140} y={top} width={280} height={320} fill="url(#qSide)" />
        <ellipse cy={top} rx={92} ry={12} fill={mixc(c, '#ffffff', 0.5)} />
        {level > 0.5 && [0, 1, 2, 3, 4].map((i) => {
          const q = (t * 0.18 + rnd(i + seed)) % 1;
          return <circle key={i} cx={(rnd(i * 3 + seed) - 0.5) * 150} cy={mix(-10, top + 16, q)} r={3 + 4 * rnd(i)} fill="#fff" opacity={0.5 * Math.sin(q * Math.PI)} />;
        })}
      </g>
      <path d={JUG} fill="none" />
      <path d="M-84 -300Q-116 -316 -122 -296Q-104 -290 -80 -272" fill="#eaf8ff" />
      <ellipse cy={-300} rx={84} ry={13} fill="#fff" fillOpacity=".5" />
      <path d="M-72 -196Q-104 -110 -86 -46" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity=".8" />
      {level > 0.6 && (
        <g transform="translate(6 -118)" stroke="none">
          <Face t={t} r={92} mood={mood} lx={lx} ly={ly} skin={c} ink={INK} seed={seed} shut={shut} gap={0.36} />
          {[-1, 1].map((d) => <ellipse key={d} cx={d * 56} cy={18} rx={12} ry={7} fill="#ff6a4a" opacity=".45" />)}
        </g>
      )}
    </g>
  );
};
/** the big party pot, standing on (x, y): 640 wide and 350 tall when s = 1. boil = 0 to 1 */
export const Pot: React.FC<{t: number; x: number; y: number; s?: number; hot?: number; boil?: number; mood?: Mood; lx?: number; ly?: number; level?: number; a?: number; children?: any}> = ({
  t, x, y, s = 1, hot = 1, boil = 0, mood = 'happy2', lx = 0, ly = 0, level = 1, a = 0, children,
}) => {
  const c = juice(hot),
    j = boil * sn(t, 0.11) * 2.4,
    sy = mix(-262, -312, level);
  return (
    <g transform={`translate(${x + j * s} ${y}) rotate(${a + boil * sn(t, 0.29) * 0.7}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <ellipse cy={2} rx={270} ry={20} fill="#3a2a50" opacity=".25" stroke="none" />
      {[-1, 1].map((d) => (
        <g key={d} fill="none" transform={`rotate(${sn(t, boil > 0.3 ? 0.4 : 3) * (2 + boil * 7)} ${d * 300} -210)`}>
          <ellipse cx={d * 330} cy={-190} rx={34} ry={48} strokeWidth={26} />
          <ellipse cx={d * 330} cy={-190} rx={34} ry={48} stroke="#eeb44c" strokeWidth={15} />
        </g>
      ))}
      <path d="M-286 -318Q-350 -160 -270 -34Q-250 0 -200 0H200Q250 0 270 -34Q350 -160 286 -318Z" fill="url(#qBrass)" />
      <path d="M-262 -250Q-306 -140 -244 -40" stroke="#fff8d8" strokeWidth={20} fill="none" strokeLinecap="round" opacity=".85" />
      <path d="M-316 -92Q0 -30 316 -92M-309 -72Q0 -10 309 -72" stroke="#b8741f" strokeWidth={5} fill="none" opacity=".8" />
      <ellipse cy={-318} rx={306} ry={52} fill="url(#qBrass)" />
      <clipPath id="potIn">
        <ellipse cy={-318} rx={278} ry={40} />
      </clipPath>
      <ellipse cy={-318} rx={278} ry={40} fill="#a8651a" />
      <g clipPath="url(#potIn)" stroke="none">
        <ellipse cy={sy} rx={278} ry={42} fill={c} />
        <ellipse cx={-80} cy={sy - 8} rx={120} ry={12} fill="#fff" opacity=".35" />
        {boil > 0 && [...Array(12)].map((_, i) => {
          const q = (t * 1.1 + rnd(i * 2)) % 1;
          return <circle key={i} cx={(rnd(i * 5) - 0.5) * 460} cy={sy + (rnd(i * 7) - 0.5) * 40} r={Math.sin(q * Math.PI) * 20 * boil} fill={mixc(c, '#ffffff', 0.35)} stroke={mixc(c, '#5a0f00', 0.4)} strokeWidth={2.5} />;
        })}
      </g>
      <ellipse cy={-318} rx={278} ry={40} fill="none" strokeWidth={4} />
      <g transform="translate(0 -168)" stroke="none">
        <Face t={t} r={132} mood={mood} lx={lx} ly={ly} skin="#f5c257" ink={INK} seed={4} gap={0.4} />
        {boil > 0.4 && <path d="M-86 -62L-34 -40M86 -62L34 -40" stroke={INK} strokeWidth={13} strokeLinecap="round" />}
        {[-1, 1].map((d) => <ellipse key={d} cx={d * 96} cy={24} rx={22} ry={12} fill="#ff6a3a" opacity={0.35 + boil * 0.4} />)}
      </g>
      {boil > 0 && [-1, 1].map((d) => <Steam key={d} t={t} x={d * 300} y={-330} d={d} s={2.2} o={boil} />)}
      {children}
    </g>
  );
};
/** a ribbon of juice falling from a to b */
export const Pour: React.FC<{t: number; from: P; to: P; w?: number; c: string; o?: number}> = ({t, from, to, w = 26, c, o = 1}) =>
  o <= 0 ? null : (
    <g strokeLinecap="round" fill="none">
      {([[INK, w + 8], [c, w], ['#ffffff', w * 0.2]] as [string, number][]).map(([q, k], i) => (
        <path key={i} d={`M${from[0]} ${from[1]}Q${mix(from[0], to[0], 0.8)} ${from[1] + 6} ${to[0]} ${mix(from[1], to[1], 0.42)}L${to[0] + sn(t, 0.3) * 2} ${mix(from[1], to[1], o)}`} stroke={q} strokeWidth={k * cl(o * 3)} opacity={i === 2 ? 0.7 : 1} />
      ))}
    </g>
  );

/* ------------------------------------------------ the plus sign ------------------------------------------------ */
/** turn = 0 is a plus, 1 is a times sign: exactly 45 degrees. It stands on (x, y), 230 tall when s = 1 */
export const Sign: React.FC<{t: number; x: number; y: number; s?: number; turn?: number; mood?: Mood; lx?: number; ly?: number; go?: number; hop?: number; shrug?: number; sx?: number; sy?: number; file?: boolean}> = ({
  t, x, y, s = 1, turn = 0, mood = 'sly', lx = 0, ly = 0, go = 0, hop = 0, shrug = 0, sx = 1, sy = 1, file,
}) => {
  if (s <= 0.01) return null;
  const T = 'M-31 -96Q-31 -100 -27 -100H27Q31 -100 31 -96V-31H96Q100 -31 100 -27V27Q100 31 96 31H31V96Q31 100 27 100H-27Q-31 100 -31 96V31H-96Q-100 31 -100 27V-27Q-100 -31 -96 -31H-31Z',
    ph = t * 3.2 * Math.PI * 2,
    k = Math.abs(Math.sin((turn * Math.PI) / 2)), // as a times sign it stands on its two lower arms, so the legs move apart
    q = (turn * Math.PI) / 4,
    hx = kf(k, [[0, 15], [0.35, 22], [1, 72]], lin), // where the right leg joins the body: down in the plus, out along the arm in the times sign
    hy = kf(k, [[0, 92], [0.35, 24], [1, 18]], lin);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy})`} stroke={INK} strokeLinejoin="round" strokeLinecap="round">
      <ellipse rx={70} ry={9} fill="#3a2a50" opacity=".24" stroke="none" />
      <g transform={`translate(0 ${-hop - Math.abs(Math.sin(ph / 2)) * 8 * go})`}>
        {[-1, 1].map((d) => {
          const f = Math.sin(ph / 2 + (d > 0 ? Math.PI : 0)) * 22 * go + d * 44 * k;
          return (
            <g key={d}>
              <path d={d > 0 ? `M${hx * Math.cos(q) - hy * Math.sin(q)} ${-132 + hx * Math.sin(q) + hy * Math.cos(q)}L${22 + f} -8` : `M${-15 - 46 * k} ${-34 - 22 * k}Q${-20 - 46 * k} -18 ${-22 + f} -8`} strokeWidth={9} fill="none" />
              <path d={`M${d * 22 + f - 15} 0Q${d * 22 + f - 15} -14 ${d * 22 + f} -14Q${d * 22 + f + 19} -12 ${d * 22 + f + 19} 0Z`} fill="#ff7b6a" strokeWidth={4} />
            </g>
          );
        })}
        <g transform={`translate(0 -132) rotate(${turn * 45 + sn(t, 2.6) * 2 * (1 - go)})`}>
          <path d={T} fill="url(#qPlus)" strokeWidth={9} />
          <path d="M-18 -86H8M-86 -18H-40" stroke="#d9fbff" strokeWidth={9} fill="none" opacity=".9" />
        </g>
        <g transform="translate(0 -134)">
          <Face t={t} r={62} mood={mood} lx={lx} ly={ly} skin="#2fc3d5" ink={INK} seed={2} gap={0.42} />
        </g>
        {shrug > 0 && [-1, 1].map((d) => (
          <g key={d}>
            <path d={`M${d * 88} -126Q${d * 124} -110 ${d * 132} ${-150 - shrug * 20}`} strokeWidth={9} fill="none" />
            <circle cx={d * 133} cy={-160 - shrug * 20} r={14} fill="#fff" strokeWidth={4} />
          </g>
        ))}
        {file && (
          <g>
            {/* one hand held up to be admired, the other waving a nail file */}
            <path d={`M88 -126Q142 -112 132 -176M-88 -126Q-140 -112 ${-126 + sn(t, 0.45) * 6} -170`} strokeWidth={9} fill="none" />
            <g transform={`translate(${-126 + sn(t, 0.45) * 6} -196) rotate(${-24 + sn(t, 0.45) * 12})`}>
              <rect x={-8} y={-46} width={16} height={92} rx={8} fill="#ffb3bd" strokeWidth={3.5} />
            </g>
            <circle cx={-126 + sn(t, 0.45) * 6} cy={-180} r={14} fill="#fff" strokeWidth={4} />
            <circle cx={133} cy={-186} r={15} fill="#fff" strokeWidth={4} />
          </g>
        )}
      </g>
    </g>
  );
};

/* ------------------------------------------------ cards with numbers ------------------------------------------------ */
type Part = [string, ('s' | 'g' | 'n' | 'p')?]; // spoons are red, glasses are mango, everything else is navy
const HUE = {s: '#e02a18', g: '#ef9600', n: NAVY, p: TURQ};
const wide = (s: string) => [...s].reduce((n, c) => n + (c === ' ' ? 0.27 : c === ':' || c === '.' ? 0.34 : c === '1' ? 0.46 : /[0-9]/.test(c) ? 0.69 : /[MW]/.test(c) ? 1 : /[I]/.test(c) ? 0.36 : /[A-Z]/.test(c) ? 0.76 : /[il]/.test(c) ? 0.32 : 0.64), 0);
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; r?: number; parts: Part[]; icons?: [number, number]; bad?: boolean; good?: boolean; k?: number}> = ({
  t, a, b = 1e9, x, y, s = 110, r = 0, parts, icons, bad, good, k = 1,
}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b, ei)) * k,
    w = parts.reduce((n, q) => n + wide(q[0]), 0) * s + s * 0.9,
    h = s * (icons ? 2.15 : 1.42);
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.4) * 3}) rotate(${r + sn(t, 4.1) * 0.6}) scale(${Math.max(p, 0)})`}>
      <rect x={-w / 2 + 7} y={-h / 2 + 11} width={w} height={h} rx={s * 0.26} fill={NAVY} opacity=".22" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={s * 0.26} fill={bad ? '#ffe3dc' : good ? '#fff6cf' : '#fffdf6'} stroke={bad ? RED : good ? '#f0a31c' : NAVY} strokeWidth={s * 0.06} />
      <text textAnchor="middle" xmlSpace="preserve" y={s * 0.355 - (icons ? s * 0.36 : 0)} fontFamily={fontFamily} fontWeight={800} fontSize={s} stroke="#fff" strokeWidth={s * 0.05} paintOrder="stroke">
        {parts.map((q, i) => (
          <tspan key={i} fill={HUE[q[1] || 'n']}>
            {q[0]}
          </tspan>
        ))}
      </text>
      {icons && (
        <g>
          <Spoon t={t} x={icons[0]} y={h / 2 - s * 0.13} s={s * 0.0068} feel={bad ? 'angry' : 'calm'} seed={5} />
          <Glass t={t} x={icons[1]} y={h / 2 - s * 0.13} s={s * 0.0076} feel={bad ? 'scared' : 'calm'} hot={bad ? 3 : 1} seed={6} />
        </g>
      )}
    </g>
  );
};
/** a ratio of spoons to glasses, with a spoon under the first number and a glass under the second */
export const Ratio: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; r?: number; l: number; g: number; bad?: boolean; good?: boolean; bare?: boolean; k?: number}> = ({l, g, s = 110, bare, ...q}) => {
  const L = wide(String(l)) * s,
    G = wide(String(g)) * s,
    m = wide(' : ') * s,
    all = L + G + m;
  return <Card {...q} s={s} parts={[[String(l), 's'], [' : '], [String(g), 'g']]} icons={bare ? undefined : [-all / 2 + L / 2, all / 2 - G / 2]} />;
};
/** the countdown: how many hugs are left before Grandmother reaches the pot */
export const Hugs: React.FC<{t: number; a: number; b?: number; x: number; y: number; n: number; s?: number; beat?: number}> = ({t, a, b = 1e9, x, y, n, s = 1, beat = -9}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a) * (1 - pr(t, b - 0.2, b, ei)) * (1 + 0.28 * Math.max(0, 1 - Math.abs(t - beat - 0.12) / 0.16)) * s;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.max(p, 0)}) rotate(${sn(t, 2.2) * 2.5})`} strokeLinejoin="round">
      <path d="M0 112C-190 0 -150 -128 -62 -122C-26 -120 -6 -96 0 -78C6 -96 26 -120 62 -122C150 -128 190 0 0 112Z" fill="url(#qPink)" stroke="#fff" strokeWidth={22} />
      <path d="M0 112C-190 0 -150 -128 -62 -122C-26 -120 -6 -96 0 -78C6 -96 26 -120 62 -122C150 -128 190 0 0 112Z" fill="url(#qPink)" stroke={INK} strokeWidth={7} />
      <path d="M-104 -56Q-92 -92 -62 -94" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity=".8" />
      <Txt x={0} y={36} s={116}>
        {n}
      </Txt>
      <g transform="translate(0 142)">
        <rect x={-122} y={-31} width={244} height={62} rx={31} fill="#fff" stroke={INK} strokeWidth={5} />
        <Txt x={0} y={14} s={38} c={INK}>
          {n === 1 ? 'hug to go' : 'hugs to go'}
        </Txt>
      </g>
    </g>
  );
};

/* ------------------------------------------------ guests, all different ------------------------------------------------ */
const SKIN = ['#efb889', '#dc9a68', '#c98755', '#a86d43'],
  CLOTH = ['#ff8c6b', '#3fb3c8', '#f6c23c', '#9a7bd0', '#ef6f8f', '#5fa8e8', '#ffffff', '#6cc3a0', '#e8564c', '#4f6fc0'],
  HAIR = ['#241b1e', '#3a2622', '#241b1e', '#8d8f98'];
export type Kind = 'guest' | 'cric' | 'band';
/** a guest standing on (x, y), 215 tall when s = 1 */
export const Guest: React.FC<{t: number; x: number; y: number; s?: number; n: number; kind?: Kind; go?: number; joy?: number; flip?: boolean; team?: number; wow?: boolean; hop?: number; tool?: number; holds?: boolean; hot?: number}> = ({
  t, x, y, s = 1, n, kind = 'guest', go = 0, joy = 0, flip, team = 0, wow, hop = 0, tool = -1, holds,
}) => {
  if (s <= 0.01) return null;
  const skin = SKIN[Math.floor(rnd(n * 3.7) * 4)],
    lady = rnd(n * 5.9 + 1) > 0.5 && kind === 'guest',
    top = kind === 'cric' ? (team ? '#fdf3d6' : '#eef6ff') : kind === 'band' ? '#e23b3f' : CLOTH[Math.floor(rnd(n * 7.3 + 2) * 10)],
    trim = kind === 'cric' ? (team ? '#ef8a1f' : '#2f74c9') : kind === 'band' ? '#ffd23a' : CLOTH[Math.floor(rnd(n * 9.1 + 4) * 10)],
    pants = kind === 'guest' ? ['#fbf6ea', '#33496e', '#e9dcc6'][Math.floor(rnd(n * 2.3) * 3)] : kind === 'band' ? '#fff' : top,
    hair = HAIR[Math.floor(rnd(n * 4.4) * 4)],
    style = Math.floor(rnd(n * 6.6 + 3) * 4),
    ph = (t * 1.9 + rnd(n)) * Math.PI * 2,
    sw = Math.sin(ph) * go,
    bob = Math.abs(Math.cos(ph)) * 6 * go + hop + joy * Math.abs(sn(t, 0.9, rnd(n * 2))) * 16,
    up = joy,
    arm = (d: number): P =>
      tool >= 0 ? [d * (d > 0 ? 34 : 20), -128] : holds && d > 0 ? [46, -122] : [d * mix(48, 58, up) - sw * d * 12, mix(-84, -214, up) + (up ? sn(t, 0.6, rnd(n) + d) * 8 : 0)];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s * (0.94 + rnd(n * 8.8) * 0.12)})`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round" strokeLinecap="round">
      <ellipse rx={40} ry={6} fill="#2c4a6a" opacity=".2" stroke="none" />
      <g transform={`translate(0 ${-bob})`}>
        {lady ? (
          <g>
            <path d={`M-14 -8q-12 0 -12 8h22v-8M14 -8q-2 8 -2 8h22q0 -8 -12 -8`} fill={trim} strokeWidth={2.6} />
            <path d={`M-28 -88Q-46 -40 ${-44 + sw * 5} -8H${44 + sw * 5}Q46 -40 28 -88Z`} fill={rnd(n) > 0.5 ? top : trim} />
            <path d={`M${-43 + sw * 5} -18H${43 + sw * 5}`} stroke={rnd(n) > 0.5 ? trim : '#ffd23a'} strokeWidth={7} strokeLinecap="butt" />
          </g>
        ) : (
          [-1, 1].map((d) => (
            <g key={d} transform={`rotate(${d * sw * 20} ${d * 12} -80)`}>
              <path d={`M${d * 13 - 11} -86L${d * 14 - 9} -8H${d * 14 + 9}L${d * 13 + 11} -86Z`} fill={pants} />
              <path d={`M${d * 14 - 11} 0V-10H${d * 14 + 8}Q${d * 14 + 21} -8 ${d * 14 + 21} 0Z`} fill={kind === 'cric' ? '#fff' : '#5a3a2c'} strokeWidth={2.6} />
            </g>
          ))
        )}
        {hair !== '#8d8f98' && lady && style < 2 && <path d="M-26 -196Q-40 -140 -26 -118Q0 -108 26 -118Q40 -140 26 -196Z" fill={hair} />}
        {[-1, 1].filter((d) => d < 0 || tool < 0).map((d) => {
          const [hx, hy] = arm(d);
          return (
            <g key={d}>
              <path d={`M${d * 30} -140Q${d * 50} ${(-140 + hy) / 2 + 10} ${hx} ${hy}`} fill="none" strokeWidth={21} />
              <path d={`M${d * 30} -140Q${d * 50} ${(-140 + hy) / 2 + 10} ${hx} ${hy}`} fill="none" stroke={top} strokeWidth={14.5} />
              <circle cx={hx} cy={hy} r={9} fill={skin} strokeWidth={2.8} />
            </g>
          );
        })}
        <path d={`M-35 -146Q-37 -96 -33 ${lady ? -84 : -66}H33Q37 -96 35 -146Q18 -160 0 -160Q-18 -160 -35 -146Z`} fill={top} />
        <path d={`M-35 -146Q-37 -96 -33 ${lady ? -84 : -66}H33Q37 -96 35 -146Q18 -160 0 -160Q-18 -160 -35 -146Z`} fill="url(#qSide)" stroke="none" />
        {lady ? (
          <path d="M-34 -138Q-4 -120 22 -84H34Q34 -92 36 -100Q10 -132 -14 -156Q-28 -152 -34 -146Z" fill={trim} strokeWidth={2.4} />
        ) : kind === 'band' ? (
          <g stroke="#ffd23a" strokeWidth={4} fill="none">
            <path d="M-20 -134H20M-20 -118H20M-20 -102H20M-33 -72H33" />
            <path d="M-38 -144H-22M22 -144H38" strokeWidth={9} />
          </g>
        ) : (
          <path d="M-11 -159L0 -138L11 -159M0 -138V-76" stroke={trim} strokeWidth={4.5} fill="none" />
        )}
        <path d="M-9 -172V-156Q0 -148 9 -156V-172Z" fill={skin} strokeWidth={2.6} />
        <ellipse cy={-190} rx={26} ry={29} fill={skin} />
        {kind === 'band' ? (
          <g>
            <path d="M-28 -200L-25 -236H25L28 -200Q0 -190 -28 -200Z" fill="#e23b3f" />
            <path d="M-28 -200Q0 -190 28 -200L31 -193Q0 -181 -31 -193Z" fill="#ffd23a" strokeWidth={2.6} />
            <path d={`M0 -236Q${-14 + sn(t, 0.8, rnd(n)) * 5} -262 2 -272Q16 -258 0 -236Z`} fill="#fff" strokeWidth={2.6} />
          </g>
        ) : kind === 'cric' ? (
          <path d="M-28 -198Q-26 -226 0 -226Q26 -226 28 -198Q42 -198 46 -190Q24 -194 -28 -198Z" fill={trim} />
        ) : style === 3 && !lady ? (
          <g>
            <path d="M-31 -196Q-36 -234 0 -236Q36 -234 31 -196Q14 -214 0 -216Q-14 -214 -31 -196Z" fill={trim} />
            <path d="M-29 -204Q-6 -228 26 -224M-22 -218Q0 -234 20 -230" fill="none" strokeWidth={2} />
          </g>
        ) : (
          <path d={lady ? 'M-28 -184Q-32 -224 0 -224Q32 -224 28 -184Q24 -206 4 -210Q-20 -206 -28 -184Z' : `M-28 -190Q-32 -224 ${style * 4} -224Q32 -222 28 -190Q22 -204 ${8 - style * 6} -205Q-18 -206 -28 -190Z`} fill={hair} />
        )}
        <g strokeWidth={2.6} fill="none">
          {wow ? (
            <g fill={INK}>
              <circle cx={-9} cy={-188} r={3.4} stroke="none" />
              <circle cx={9} cy={-188} r={3.4} stroke="none" />
              <ellipse cy={-173} rx={3.4} ry={4.6} stroke="none" />
            </g>
          ) : joy > 0.3 || style === 1 ? (
            <g>
              <path d="M-14 -188q5 -6 10 0M4 -188q5 -6 10 0" />
              <path d="M-9 -178Q0 -166 9 -178Z" fill="#7c2f1a" />
            </g>
          ) : (
            <g>
              <circle cx={-9} cy={-189} r={3.2} fill={INK} stroke="none" />
              <circle cx={9} cy={-189} r={3.2} fill={INK} stroke="none" />
              <path d="M-7 -176Q0 -170 7 -176" />
            </g>
          )}
          {!lady && style === 0 && kind !== 'cric' && <path d="M-11 -180Q-5 -185 0 -181Q5 -185 11 -180" strokeWidth={4.4} />}
          {style === 2 && kind === 'guest' && <path d="M-16 -189a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M2 -189a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M-2 -189h4" strokeWidth={2.2} />}
          {lady && <circle cx={0} cy={-200} r={2.4} fill="#d8372c" stroke="none" />}
        </g>
        {holds && (
          <g transform="translate(46 -112)">
            <Glass t={t} x={0} y={0} s={0.42} plain />
          </g>
        )}
        {tool >= 0 && <Tool n={tool} t={t} trim={trim} skin={skin} top={top} />}
      </g>
    </g>
  );
};
const Tool: React.FC<{n: number; t: number; trim: string; skin: string; top: string}> = ({n, t, skin, top}) => {
  const hand = (x: number, y: number) => (
    <g>
      <path d={`M30 -140Q46 -118 ${x} ${y}`} fill="none" strokeWidth={21} />
      <path d={`M30 -140Q46 -118 ${x} ${y}`} fill="none" stroke={top} strokeWidth={14.5} />
      <circle cx={x} cy={y} r={9} fill={skin} strokeWidth={2.8} />
    </g>
  );
  if (n === 0) // bat on the shoulder
    return (
      <g>
        <g transform="translate(34 -120) rotate(24)">
          <rect x={-5} y={-40} width={10} height={52} rx={5} fill="#d8372c" />
          <path d="M-12 -38L-13 -122Q0 -132 13 -122L12 -38Z" fill="#f2d49a" />
          <path d="M0 -116V-46" stroke="#c99a55" strokeWidth={3} />
        </g>
        {hand(34, -118)}
      </g>
    );
  if (n === 1) // trumpet
    return (
      <g>
        <path d="M14 -176H86L118 -200V-146L86 -170H14Z" fill="url(#qGold)" />
        <path d="M44 -170V-152H70V-170" fill="none" strokeWidth={6} />
        {hand(56, -158)}
      </g>
    );
  if (n === 2) // drum
    return (
      <g>
        <ellipse cy={-58} rx={44} ry={13} fill="#d8372c" />
        <path d="M-44 -100V-58Q0 -36 44 -58V-100Z" fill="#fff" />
        <path d="M-40 -96L-24 -50L-8 -92L8 -46L24 -92L40 -54" fill="none" stroke="#d8372c" strokeWidth={4} />
        <ellipse cy={-100} rx={44} ry={13} fill="#fff8e6" />
        {hand(30, -122)}
        <path d={`M30 -124L${4 + sn(t, 0.32) * 5} ${-106 + sn(t, 0.32) * 8}`} strokeWidth={6} stroke="#8a5a30" />
      </g>
    );
  if (n === 3) // trombone
    return (
      <g>
        <path d={`M14 -174H${120 + sn(t, 0.8) * 16}V-160H40`} fill="none" strokeWidth={11} />
        <path d={`M14 -174H${120 + sn(t, 0.8) * 16}V-160H40`} fill="none" stroke="#f6c94a" strokeWidth={5} />
        <path d="M-14 -190L-60 -216V-156L-14 -180H30V-190Z" fill="url(#qGold)" />
        {hand(60, -164)}
      </g>
    );
  return ( // the band leader, holding a street map (upside down)
    <g>
      <g transform="translate(50 -140) rotate(-6)">
        <path d="M-40 -34L-14 -28L14 -34L42 -28V32L14 26L-14 32L-40 26Z" fill="#fffbe9" />
        <path d="M-14 -28V32M14 -34V26" strokeWidth={2} />
        <path d="M-34 14Q-10 -10 4 8T38 -10" stroke="#e5484d" strokeWidth={5} fill="none" />
        <path d="M-32 -14H-6M8 18H36M22 -26V-6" stroke="#6bb7d6" strokeWidth={5} fill="none" />
        <path d="M26 -22l-9 12h18z" fill="#e5484d" strokeWidth={2} transform="rotate(180 26 -14)" />
      </g>
      {hand(44, -112)}
    </g>
  );
};
/** exactly thirty-five guests in three rows on the lawn. x0..x1 = how wide they stand */
export const Party35: React.FC<{t: number; x0?: number; x1?: number; y?: number; s?: number; joy?: number; show?: (i: number) => number; wow?: boolean; holds?: boolean}> = ({t, x0 = 130, x1 = 1790, y = 1000, s = 1, joy = 0, show, wow, holds}) => (
  <g>
    {[[12, -130, 0.8], [12, -66, 0.92], [11, 0, 1.06]].map(([n, dy, k], r) =>
      [...Array(n)].map((_, i) => {
        const id = [0, 12, 24][r] + i,
          q = show ? show(id) : 1;
        return <Guest key={id} t={t} n={id + 1} x={mix(x0, x1, (i + (r === 1 ? 0.9 : 0.4) * (r === 2 ? 1.25 : 0.6)) / n)} y={y + dy * s + (1 - q) * 60} s={k * s * q} joy={joy} wow={wow} holds={holds} flip={rnd(id * 3) > 0.5 && !holds} />;
      }),
    )}
  </g>
);

/* ------------------------------------------------ props ------------------------------------------------ */
export const Letter: React.FC<{x: number; y: number; s?: number; a?: number; n?: number; wet?: boolean}> = ({x, y, s = 1, a = 0, n = 0, wet}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <rect x={-52} y={-34} width={104} height={68} rx={5} fill={['#fffdf4', '#fdeed2', '#e9f5ff'][n % 3]} />
    <path d="M-52 -32L0 8L52 -32" fill="none" />
    <path d="M-46 28l10 -8M-28 28l10 -8M-10 28l10 -8M8 28l10 -8M26 28l10 -8" stroke={n % 2 ? '#e5484d' : '#3f8fd0'} strokeWidth={5} />
    <rect x={26} y={-28} width={20} height={22} fill="#ff8f7a" strokeWidth={2} />
    <circle cx={36} cy={-17} r={5} fill="#fff" stroke="none" />
    {wet && <path d="M-30 36q-6 12 0 16q6 -4 0 -16M22 36q-6 14 0 18q6 -4 0 -18" fill="#8fdcf5" strokeWidth={2} />}
  </g>
);
export const Clock: React.FC<{t: number; x: number; y: number; r: number; h: number}> = ({x, y, r, h}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={r * 0.045}>
    <circle r={r * 1.13} fill="url(#qGold)" />
    <circle r={r} fill="#fffdf6" />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-r * 0.03} y={-r * 0.92} width={r * 0.06} height={r * (i % 3 ? 0.12 : 0.22)} rx={3} fill={NAVY} stroke="none" transform={`rotate(${i * 30})`} />
    ))}
    <rect x={-r * 0.055} y={-r * 0.52} width={r * 0.11} height={r * 0.6} rx={r * 0.05} fill={NAVY} stroke="none" transform={`rotate(${h * 30})`} />
    <rect x={-r * 0.04} y={-r * 0.8} width={r * 0.08} height={r * 0.9} rx={r * 0.04} fill={RED} stroke="none" transform={`rotate(${h * 360})`} />
    <circle r={r * 0.09} fill={NAVY} stroke="none" />
  </g>
);
/** the pickle that once got the Nod */
export const Pickle: React.FC<{t: number; x: number; y: number; s?: number; bow?: number}> = ({t, x, y, s = 1, bow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={0} rx={210} ry={18} fill="#3a2a50" opacity=".2" stroke="none" />
    <path d="M-170 0L-150 -46H150L170 0Z" fill="#fff" />
    <path d="M-128 -46L-112 -190H112L128 -46Z" fill="#fdfaf2" />
    <path d="M-104 -176H104L108 -146H-107Z" fill="url(#qGold)" strokeWidth={3} />
    <path d="M-140 -190H140V-216H-140Z" fill="#fff" />
    <path d="M-96 -216Q-110 -250 -86 -254H86Q110 -250 96 -216Z" fill="#c2456d" />
    <g transform={`translate(0 -250) rotate(${bow * 24}) scale(1 ${1 - bow * 0.08})`}>
      <path d="M-74 -180Q-92 -166 -92 -130V-24Q-90 0 -66 0H66Q90 0 92 -24V-130Q92 -166 74 -180Z" fill="#eaf8ff" />
      <path d="M-86 -136V-26Q-84 -6 -64 -6H64Q84 -6 86 -26V-136Q0 -120 -86 -136Z" fill="#e88a2a" stroke="none" />
      {[[-50, -34, 20], [-6, -26, -14], [44, -38, 30], [-58, -88, -24], [54, -92, -10], [2, -112, 12]].map(([px, py, a], i) => (
        <g key={i} transform={`translate(${px} ${py}) rotate(${a})`}>
          <path d="M-22 6Q-20 -14 2 -14Q24 -12 22 8Q0 18 -22 6Z" fill={i % 2 ? '#8fae3a' : '#c9d455'} strokeWidth={3} />
        </g>
      ))}
      <path d="M-74 -180Q-92 -166 -92 -130V-24Q-90 0 -66 0H66Q90 0 92 -24V-130Q92 -166 74 -180Z" fill="none" />
      <path d="M-74 -130V-40" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity=".8" />
      <rect x={-82} y={-206} width={164} height={34} rx={9} fill="url(#qGold)" />
      <circle cy={-66} r={48} fill="#fffaf0" strokeWidth={4} />
      <g transform="translate(0 -66)" stroke="none">
        <Face t={t} r={48} mood={bow > 0.2 ? 'laugh' : 'happy2'} skin="#fffaf0" ink={INK} seed={8} gap={0.4} />
      </g>
    </g>
  </g>
);
export const Fly: React.FC<{t: number; x: number; y: number; s?: number; watch?: number; flap?: boolean; flip?: boolean; clap?: boolean}> = ({t, x, y, s = 1, watch = 0, flap = true, flip, clap}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((d) => (
      <ellipse key={d} cx={d * 26} cy={-104} rx={20} ry={44} fill="#d8f4ff" fillOpacity=".85" strokeWidth={3} transform={`rotate(${d * (flap ? 42 + Math.sin(t * 70) * 26 : 24)} ${d * 8} -76)`} />
    ))}
    <path d="M-12 -28V-6M12 -28V-6" strokeWidth={5} />
    <path d="M-20 -2h14M6 -2h14" strokeWidth={8} />
    <ellipse cy={-54} rx={27} ry={33} fill="#5b6b8c" />
    <path d="M-8 -74L0 -66L8 -74L4 -40L0 -34L-4 -40Z" fill="#ef4f5f" strokeWidth={2.6} />
    <ellipse cy={-100} rx={33} ry={27} fill="#6d7ea2" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <circle cx={d * 17} cy={-106} r={17} fill="#fff" />
        <circle cx={d * 17 + (watch > 0.3 ? 5 : 2)} cy={-106 + watch * 6} r={7} fill={INK} stroke="none" />
        <path d={`M${d * 10} -126q${d * 6} -18 ${d * 16} -20`} fill="none" strokeWidth={3} />
      </g>
    ))}
    <path d="M-7 -84q7 -4 14 0" fill="none" />
    {clap ? (
      <path d={`M-24 -56Q-34 -30 ${-4 - Math.abs(sn(t, 0.4)) * 12} -40M24 -56Q34 -30 ${4 + Math.abs(sn(t, 0.4)) * 12} -40`} fill="none" strokeWidth={6} />
    ) : (
      <g>
        <path d={`M24 -58Q50 ${mix(-40, -50, watch)} ${mix(40, 32, watch)} ${mix(-22, -76, watch)}`} fill="none" strokeWidth={6} />
        {watch > 0.2 && <circle cx={33} cy={-72} r={8} fill="#ffd23a" strokeWidth={3} />}
        <path d="M-24 -58Q-48 -46 -46 -28" fill="none" strokeWidth={6} />
        <g transform="translate(-48 -6)">
          <path d="M-9 -20V-28H9V-20" fill="none" strokeWidth={4} />
          <rect x={-27} y={-20} width={54} height={36} rx={5} fill="#a8622e" />
          <path d="M-27 -4H27" strokeWidth={3} />
          <rect x={-5} y={-8} width={10} height={9} fill="#ffd23a" strokeWidth={2} />
        </g>
      </g>
    )}
  </g>
);
export const Feather: React.FC<{t: number; x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0Q-50 -40 -46 -110L-32 -104L-44 -150L-28 -146Q-26 -210 20 -250Q52 -190 40 -140L50 -140L34 -96L46 -96Q36 -36 0 0Z" fill="#ff8fa0" />
    <path d="M0 36Q2 -100 18 -226" fill="none" />
    <path d="M4 -40L-26 -70M8 -86L-26 -120M12 -130L36 -160M8 -70L34 -98M14 -160L-14 -186" fill="none" strokeWidth={2.6} opacity=".6" />
  </g>
);
/** a mango with a leaf */
export const Mango: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <path d="M-6 -34Q30 -36 32 -2Q32 34 0 40Q-30 40 -34 10Q-34 -26 -6 -34Z" fill={MANGO} />
    <path d="M-6 -34Q30 -36 32 -2Q32 34 0 40Q14 20 12 0Q8 -26 -6 -34Z" fill="#f58a2a" opacity=".55" stroke="none" />
    <ellipse cx={-16} cy={-10} rx={6} ry={11} fill="#fff" opacity=".6" stroke="none" transform="rotate(20 -16 -10)" />
    <path d="M-6 -34Q-2 -50 18 -52Q14 -36 -6 -34Z" fill="#6db24a" strokeWidth={2.4} />
  </g>
);
export const Tweezers: React.FC<{x: number; y: number; s?: number; a?: number; shut?: number}> = ({x, y, s = 1, a = 0, shut = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 3} -330Q${d * 40} -260 ${d * mix(34, 22, shut)} -120L${d * mix(16, 3, shut)} 0L${d * mix(26, 13, shut)} -4Q${d * mix(60, 46, shut)} -120 ${d * 22} -336Z`} fill="url(#qSteel)" />
    ))}
    <rect x={-24} y={-366} width={48} height={44} rx={14} fill="#ef6f8f" />
  </g>
);
/** a ruler that is exactly n units long, standing up from (x, y); u = the size of one unit */
export const Ruler: React.FC<{x: number; y: number; n: number; u: number; w?: number; a?: number; s?: number}> = ({x, y, n, u, w = 74, a = 0, s = 1}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <rect x={-w / 2} y={-n * u} width={w} height={n * u} rx={5} fill="#c9f2da" />
      {[...Array(n + 1)].map((_, i) => (
        <path key={i} d={`M${-w / 2} ${-i * u}h${w * 0.34}`} strokeWidth={3} />
      ))}
      <Txt x={w * 0.17} y={(-n * u) / 2 + w * 0.22} s={w * 0.62} c={NAVY}>
        {n}
      </Txt>
    </g>
  );
export const Lock: React.FC<{t: number; x: number; y: number; s?: number; shut?: number}> = ({t, x, y, s = 1, shut = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 1.6) * 3})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d={`M-34 ${-40 - (1 - shut) * 26}V-74A34 34 0 0 1 34 ${-74 - (1 - shut) * 26}V-40`} fill="none" strokeWidth={24} />
    <path d={`M-34 ${-40 - (1 - shut) * 26}V-74A34 34 0 0 1 34 ${-74 - (1 - shut) * 26}V-40`} fill="none" stroke="#d5e0e8" strokeWidth={13} />
    <rect x={-60} y={-46} width={120} height={98} rx={18} fill="url(#qGold)" />
    <g transform="translate(0 2)" stroke="none">
      <Face t={t} r={52} mood="sour" skin="#f6bf3b" ink={INK} seed={11} gap={0.4} />
    </g>
  </g>
);
/** water thrown up at moment a */
export const Splash: React.FC<{d: number; x: number; y: number; s?: number}> = ({d, x, y, s = 1}) => {
  if (d < 0 || d > 1.7) return null;
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const p = cl((d - i * 0.14) / 1.2);
        return <ellipse key={i} cx={x} cy={y} rx={(90 + 460 * eo(p)) * s} ry={(18 + 66 * eo(p)) * s} fill="none" stroke="#fff" strokeWidth={9 * (1 - p)} opacity={1 - p} />;
      })}
      {d < 0.95 && (() => {
        const jets = [...Array(11)].map((_, i) => {
          const q = (i - 5) / 5,
            late = cl((d - 0.05 * rnd(i * 4)) / 0.9),
            h = Math.sin(late * Math.PI) ** 0.75 * (540 - 300 * q * q + 130 * (rnd(i * 9) - 0.5)) * s,
            bx = x + q * 170 * s,
            tx = bx + q * (120 + 160 * d) * s,
            w = (46 - 10 * Math.abs(q)) * s * cl(h / (90 * s));
          return {
            d: `M${bx - w} ${y + 8 * s}Q${bx - w * 0.5 + q * 10 * s} ${y - h * 0.6} ${tx - w * 0.3} ${y - h}A${w * 0.32} ${w * 0.32} 0 0 1 ${tx + w * 0.3} ${y - h}Q${bx + w * 0.7 + q * 10 * s} ${y - h * 0.55} ${bx + w} ${y + 8 * s}Z`,
            hi: `M${bx - w * 0.35} ${y - h * 0.1}Q${bx - w * 0.1 + q * 12 * s} ${y - h * 0.55} ${tx} ${y - h * 0.86}`,
          };
        });
        return (
          <g strokeLinejoin="round" strokeLinecap="round">
            <g stroke="#2fa6c4" strokeWidth={13 * s} fill="#2fa6c4">
              <ellipse cx={x} cy={y} rx={250 * s} ry={34 * s} />
              {jets.map((j, i) => <path key={i} d={j.d} />)}
            </g>
            <ellipse cx={x} cy={y} rx={250 * s} ry={34 * s} fill="#c9f3fb" />
            {jets.map((j, i) => <path key={i} d={j.d} fill={i % 2 ? '#a9e6f5' : '#d6f7fd'} />)}
            {jets.map((j, i) => <path key={i} d={j.hi} fill="none" stroke="#fff" strokeWidth={9 * s} opacity=".85" />)}
          </g>
        );
      })()}
      {[...Array(34)].map((_, i) => {
        const g = -Math.PI * (0.12 + 0.76 * rnd(i * 3)),
          v = (520 + 720 * rnd(i * 7)) * s,
          X = x + Math.cos(g) * v * d * 0.75,
          Y = y + Math.sin(g) * v * d + 980 * s * d * d;
        return Y > y + 30 ? null : <circle key={i} cx={X} cy={Y} r={(6 + 15 * rnd(i * 5)) * s * (1 - d * 0.35)} fill={i % 3 ? '#bdeefa' : '#fff'} stroke="#3bb3cf" strokeWidth={2.5} />;
      })}
    </g>
  );
};
/** big words on a coloured ribbon, for the terms of the chapter */
export const Term: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; r?: number; children: string}> = ({t, a, b = 1e9, x, y, s = 96, c = '#e9465f', r = -2, children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.4) * (1 - pr(t, b - 0.2, b, ei)),
    w = wide(children) * s + s * 1.1,
    h = s * 1.45,
    e = s * 0.5;
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.2) * 3}) rotate(${r}) scale(${Math.max(p, 0)})`} strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <path key={d} d={`M${d * (w / 2 - e * 0.6)} ${-h * 0.34}H${d * (w / 2 + e * 1.4)}L${d * (w / 2 + e * 0.8)} ${h * 0.16}L${d * (w / 2 + e * 1.4)} ${h * 0.66}H${d * (w / 2 - e * 0.6)}Z`} fill={mixc(c, '#3a0a30', 0.28)} stroke="#fff" strokeWidth={6} />
      ))}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={s * 0.12} fill={c} stroke="#fff" strokeWidth={s * 0.08} />
      <Txt x={0} y={s * 0.355} s={s}>
        {children}
      </Txt>
    </g>
  );
};
/** a digit that can wear party clothes. dress = 1 dressed up, 0 plain */
export const Digit: React.FC<{t: number; x: number; y: number; s?: number; v: string; c: string; dress?: number; mood?: Mood; lx?: number; look?: 0 | 1; hop?: number; bow?: number}> = ({t, x, y, s = 1, v, c, dress = 0, mood = 'happy2', lx = 0, look = 0, hop = 0, bow = 0}) => {
  const w = wide(v) * 300;
  return (
    <g transform={`translate(${x} ${y - hop}) rotate(${sn(t, 2.4, rnd(w)) * 1.6 + bow * 16}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={hop} rx={w * 0.5} ry={14} fill="#3a2a50" opacity=".2" />
      {[-1, 1].map((d) => (
        <g key={d} stroke={INK}>
          <path d={`M${d * w * 0.2} -50V-14`} strokeWidth={13} />
          <path d={`M${d * w * 0.2 - 22} 0Q${d * w * 0.2 - 22} -20 ${d * w * 0.2} -20Q${d * w * 0.2 + 28} -17 ${d * w * 0.2 + 28} 0Z`} fill={dress > 0.5 ? (look ? '#ef6f8f' : '#3a2f6e') : '#fff'} strokeWidth={5} />
        </g>
      ))}
      <text textAnchor="middle" y={-46} fontFamily={fontFamily} fontWeight={800} fontSize={300} fill={c} stroke={INK} strokeWidth={22} paintOrder="stroke">
        {v}
      </text>
      <g transform={`translate(${v.length > 1 ? (v === '10' ? 62 : 0) : v === '7' ? 14 : 0} ${v === '7' ? -196 : v === '2' ? -112 : v === '6' ? -122 : -160}) scale(${v.length > 1 ? 0.66 : 0.72})`}>
        <rect x={-62} y={-42} width={124} height={92} rx={44} fill={mixc(c, '#ffffff', 0.72)} stroke={INK} strokeWidth={5} />
        <Face t={t} r={74} mood={mood} lx={lx} skin={mixc(c, '#ffffff', 0.72)} ink={INK} seed={w % 7} gap={0.38} />
      </g>
      {dress > 0.02 && (
        <g stroke={INK} strokeWidth={5} opacity={cl(dress * 3)}>
          {look === 0 ? (
            <g>
              <g transform={`translate(0 ${-262 - (1 - dress) * 260}) rotate(${-8 - (1 - dress) * 60})`}>
                <path d="M-58 0L-64 -110Q0 -126 64 -110L58 0Z" fill="#3a2f6e" />
                <path d="M-59 -10L-61 -38H61L59 -10Z" fill="#ffd23a" />
                <ellipse rx={98} ry={18} fill="#4a3d8a" />
              </g>
              <g transform={`translate(0 ${-92 + (1 - dress) * 260})`}>
                <path d="M0 0L-52 -28V28ZM0 0L52 -28V28Z" fill="#e9465f" />
                <circle r={13} fill="#ffd23a" />
              </g>
            </g>
          ) : (
            <g>
              <g transform={`translate(0 ${-262 - (1 - dress) * 260}) rotate(${8 + (1 - dress) * 60})`}>
                <path d="M-70 0Q-60 -70 0 -74Q60 -70 70 0Z" fill="#19b3c6" />
                <path d="M20 -60Q30 -150 90 -160Q92 -100 34 -54Z" fill="#ff8fc0" />
                <ellipse rx={104} ry={17} fill="#35cadb" />
              </g>
              <g transform={`translate(0 ${(1 - dress) * 260})`} strokeWidth={3}>
                {[...Array(13)].map((_, i) => {
                  const q = i / 12,
                    X = (q - 0.5) * w * 0.98,
                    Y = -62 + Math.sin(q * Math.PI) * 24;
                  return <circle key={i} cx={X} cy={Y + sn(t, 1.4, i * 0.1) * 3} r={i % 2 ? 24 : 19} fill={i % 2 ? '#ff9ccb' : '#ff7ab6'} stroke="#d9508f" />;
                })}
              </g>
            </g>
          )}
        </g>
      )}
    </g>
  );
};
/** the curtain of the fitting cabin in `wardrobe`; shut = 0 open, 1 closed (pin it to the painting) */
export const Drape: React.FC<{t: number; shut: number}> = ({t, shut}) => {
  if (shut <= 0.06) return null;
  return (
    <g stroke="#6e4f86" strokeWidth={4 * shut} strokeLinejoin="round">
      <clipPath id="cabin">
        <path d="M572 96Q910 24 1254 96V1010H572Z" />
      </clipPath>
      <g clipPath="url(#cabin)">
        {[-1, 1].map((d) => {
          const edge = 913,
            out = d < 0 ? 572 : 1254,
            x1 = mix(out, edge, shut);
          return (
            <g key={d}>
              {[...Array(6)].map((_, i) => {
                const a = mix(out, x1, i / 6),
                  b = mix(out, x1, (i + 1) / 6),
                  w = sn(t, 1.6, i * 0.17) * 5;
                return <path key={i} d={`M${a} 60V990Q${(a + b) / 2 + w} 1014 ${b + w} 990L${b} 60Z`} fill="url(#qDrape)" />;
              })}
            </g>
          );
        })}
      </g>
    </g>
  );
};
export {ei, eio};
