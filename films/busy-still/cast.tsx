// The people, the guests, the door, the board and the chair of "Nothing Is Happening. So Why Is He So Tired?"
import React from 'react';
import {Eye, Glow, KFace, Pic, Spark, Txt, Arc, Laugh, back, blink, cl, eio, eo, hOf, mix, mixc, pr, rnd, sc, sn, type Mood, type P} from '@kit';
import {SIM, count, turned, type Clock, type Guest as SimGuest} from './sim';

export const LINE = '#4a3222',
  NAVY = '#16314b',
  RUBY = '#b3202e',
  GOLDY = '#e9b949',
  BLUE = '#2f7fb8',
  CREAM = '#fffaf0';

/** shared gradients: put one <Paint/> into every scene */
export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['vBrass', '#fff0b8', '#e2ac3e', '#9a6a1c'],
        ['vRuby', '#e8505c', '#b3202e', '#741020'],
        ['vRubyLit', '#f77f86', '#cc2f3e', '#8a1626'],
        ['vCream', '#ffffff', '#fbf3df', '#e6d5b4'],
        ['vNavy', '#33587a', '#1b3a58', '#102840'],
        ['vSteel', '#f4f8fb', '#c3d0da', '#8496a6'],
        ['vWater', '#c9eefb', '#7fcbe8', '#3f97c4'],
        ['vGlass', '#ffffff', '#d9f1f8', '#b4dcea'],
      ] as const
    ).map(([id, a, b, c]) => (
      <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset=".5" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
    <linearGradient id="hBrass" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#8f6018" />
      <stop offset=".28" stopColor="#ffe9a0" />
      <stop offset=".6" stopColor="#dba536" />
      <stop offset="1" stopColor="#8a5a14" />
    </linearGradient>
    {(
      [
        ['aN', '#bcd8ff', '#4a86e0', '#1f4aa0'],
        ['aH', '#ffffff', '#eef2f6', '#a9b8c6'],
        ['aD', '#fff6c0', '#f5bf33', '#b0750c'],
        ['aO', '#ffc2b4', '#ea5a48', '#9c2320'],
      ] as const
    ).map(([id, a, b, c]) => (
      <radialGradient key={id} id={id} cx=".36" cy=".3" r=".8">
        <stop offset="0" stopColor={a} />
        <stop offset=".5" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </radialGradient>
    ))}
  </defs>
);

/* ------------------------------------------------ the painted people ------------------------------------------------ */
export type Pose = 'push' | 'tired' | 'almost' | 'offer' | 'bell' | 'shock' | 'sit' | 'auntphone' | 'auntcome' | 'auntpush' | 'pearls' | 'dancer';
type Look = {f: [number, number, number]; size: number; tilt?: number; skin: string; brow?: string; lips?: string; side?: [number, number]; mouthAt?: [number, number]};
const BOY = '#d99b65',
  AUNT = '#d29462';
/* f = [between the eyes x, y, half the distance]; side = where the mouth is on a face seen from the side */
const FACES: Record<Pose, Look> = {
  push: {f: [569, 130, 0], size: 0.72, skin: BOY, side: [571, 185]},
  tired: {f: [148, 138, 28], size: 0.72, tilt: -17, skin: '#d99a64'},
  almost: {f: [303, 138, 26], size: 0.74, skin: '#da9763', tilt: 3},
  offer: {f: [349, 138, 26], size: 0.74, skin: '#da9a65', tilt: 9},
  bell: {f: [285, 247, 27], size: 0.74, skin: BOY},
  shock: {f: [397, 143, 27], size: 0.74, skin: '#dc9967'},
  sit: {f: [343, 138, 26], size: 0.74, skin: BOY},
  auntphone: {f: [201, 126, 24], size: 0.68, skin: AUNT, lips: '#a52a3a'},
  auntcome: {f: [350, 126, 24], size: 0.68, skin: AUNT, lips: '#a52a3a'},
  auntpush: {f: [548, 124, 0], size: 0.68, skin: '#d39666', side: [549, 181], lips: '#a52a3a'},
  pearls: {f: [230, 132, 24], size: 0.68, skin: '#e4a883', brow: '#8d8d90', lips: '#b04a5a'},
  dancer: {f: [304, 218, 27], size: 0.74, skin: '#cc8e5c', mouthAt: [299, 285]},
};
const RULER = 1257; // the boy standing straight, in picture pixels: every pose is drawn at the same scale
const dim = (id: Pose): [number, number] => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, 1) * W];
};
export type Feel = Mood | 'tired' | 'bliss';
/** a painted person. x, y = the middle of the bottom of the picture; gh = how tall the boy stands on screen at this distance */
export const Kid: React.FC<{t: number; id: Pose; x: number; y: number; gh: number; mood?: Feel; lx?: number; ly?: number; a?: number; flip?: boolean; o?: number; shut?: number; sx?: number; sy?: number; pant?: number; children?: any}> = ({
  t, id, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, flip, o = 1, shut = 0, sx = 1, sy = 1, pant = 0, children,
}) => {
  if (o <= 0) return null;
  const [W, H] = dim(id),
    k = gh / RULER,
    f = FACES[id],
    tired = mood === 'tired',
    bliss = mood === 'bliss',
    m: Mood = tired ? 'worry' : bliss ? 'happy' : (mood as Mood),
    lid = tired ? 0.45 + 0.12 * sn(t, 2.6) : shut,
    breath = 1 + sn(t, pant ? 0.62 : 2.8) * (pant ? 0.012 * pant : 0.003);
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${(flip ? -k : k) * sx} ${k * breath * sy}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {id === 'tired' && (
        <g fill="#d99b65">
          <defs>
            <radialGradient id="skinpatch">
              <stop offset="0" stopColor="#d99b65" />
              <stop offset=".8" stopColor="#d99b65" />
              <stop offset="1" stopColor="#d99b65" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx={121} cy={145} rx={25} ry={23} transform="rotate(-32 121 145)" fill="url(#skinpatch)" />
          <ellipse cx={175} cy={130} rx={25} ry={22} fill="url(#skinpatch)" />
          <path d="M104 143L133 124L138 136L106 154Z" />
          <rect x={152} y={115} width={44} height={13} rx={5} />
        </g>
      )}
      {f.side ? (
        <Side t={t} f={f} mood={mood} />
      ) : (
        <g transform={`translate(${f.f[0]} ${f.f[1]}) rotate(${f.tilt || 0}) scale(${f.size})`}>
          <KFace t={t} cx={0} cy={0} g={f.f[2] / f.size} mood={m} lx={lx} ly={ly} skin={f.skin} bc={f.brow || '#1a1c2a'} mouth={!f.mouthAt} mc={f.lips || '#7c2f33'} shut={lid} seed={0.5} />
        </g>
      )}
      {f.mouthAt &&
        (m === 'laugh' || m === 'happy2' || m === 'happy' ? (
          <Laugh x={f.mouthAt[0]} y={f.mouthAt[1] - 8} w={36} h={17} />
        ) : (
          <Arc x={f.mouthAt[0]} y={f.mouthAt[1]} w={30} b={m === 'worry' ? -7 : 5} s={4.5} c="#7c2f33" />
        ))}
      {children}
    </g>
  );
};
/* a face seen from the side: one eye */
const Side: React.FC<{t: number; f: Look; mood: Feel}> = ({t, f, mood}) => {
  const [x, y] = f.f,
    [mx, my] = f.side!,
    k = f.size,
    hard = mood === 'worry' || mood === 'tired',
    joy = mood === 'happy' || mood === 'laugh' || mood === 'bliss',
    sh = mood === 'shock',
    shut = joy || (hard && sn(t, 2.2) > 0.35) ? 1 : mood === 'tired' ? 0.45 : blink(t, 0.5);
  return (
    <g>
      <ellipse cx={mx - 14} cy={my - 16} rx={9} ry={6} fill="#f0584a" opacity=".32" />
      <Eye x={x} y={y} r={11 * k * 1.15} ry={(sh ? 24 : 19) * k} lx={0.7} ly={0} p={0.62} skin={f.skin} closed={shut} happy={joy} line="#1c1c33" brow={[sh ? 0.75 : 0.45, hard ? 16 : mood === 'sly' ? -10 : 0, 0]} bc="#1a1c2a" />
      {sh ? (
        <ellipse cx={mx} cy={my} rx={5} ry={7} fill="#6b2230" />
      ) : hard ? (
        <g>
          <path d={`M${mx - 17} ${my - 5}H${mx + 6}V${my + 5}H${mx - 15}Z`} fill="#fff" stroke="#6b2230" strokeWidth={3} strokeLinejoin="round" />
          <path d={`M${mx - 9} ${my - 5}V${my + 5}M${mx - 1} ${my - 5}V${my + 5}`} stroke="#6b2230" strokeWidth={2} />
        </g>
      ) : (
        <path d={`M${mx - 18} ${my - (joy ? 6 : 2)}Q${mx - 7} ${my + (joy ? 11 : 6)} ${mx + 7} ${my - 3}`} stroke={f.lips || '#7c2f33'} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
};
/** where a pixel of a pose lands on the screen */
export const at = (id: Pose, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
  const [W, H] = dim(id),
    k = gh / RULER;
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.22}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#5a4030" opacity={o} />;
/** drops of sweat flying off, or simply running down */
export const Sweat: React.FC<{t: number; x: number; y: number; s?: number; n?: number}> = ({t, x, y, s = 1, n = 4}) => (
  <g>
    {[...Array(n)].map((_, i) => {
      const q = (t * 1.25 + i / n) % 1,
        g = -2.5 + (i / Math.max(1, n - 1)) * 1.8;
      return <path key={i} transform={`translate(${x + Math.cos(g) * (20 + 70 * q) * s} ${y + (Math.sin(g) * (20 + 60 * q) + 60 * q * q) * s}) scale(${s * 1.1 * Math.sin(q * Math.PI)})`} d="M0 -11Q9 1 0 7Q-9 1 0 -11Z" fill="#8fdcf5" stroke="#3a8fb5" strokeWidth={2} />;
    })}
  </g>
);

/* ------------------------------------------------ the guests: 150 small, well-dressed particles ------------------------------------------------ */
const SKIN = ['#d99a62', '#c98653', '#e8b184', '#b87444', '#dfa572'],
  HAIR = ['#191c2a', '#2a1c18', '#191c2a', '#3a2620', '#9a9ca4'],
  CLOTH = ['#d8404c', '#7fb6d9', '#b79bd6', '#f0a7b0', '#f0b83e', '#3f9c96', '#f7efdc', '#ef7f5a', '#5a78c0', '#8fc08a'];
const DARK: Record<string, string> = {};
const dk = (c: string) => (DARK[c] ??= mixc(c, '#3a1a20', 0.32));
type Style = {skin: string; hair: string; cut: number; suit: number; c: string; c2: string; extra: number; tall: number; lady: boolean};
const STYLES: Style[] = [...Array(150)].map((_, i) => {
  const lady = rnd(i * 2.17 + 3) > 0.5,
    c = CLOTH[(i * 7 + Math.floor(i / 10) * 3) % 10]; // neighbours never match
  let c2 = CLOTH[Math.floor(rnd(i * 5.13 + 8) * 10)];
  if (c2 === c) c2 = c === '#f7efdc' ? '#5a78c0' : '#f7efdc';
  const old = rnd(i * 9.1 + 2) > 0.82;
  return {
    lady, c, c2,
    skin: SKIN[Math.floor(rnd(i * 1.31 + 5) * 5)],
    hair: old ? HAIR[4] : HAIR[Math.floor(rnd(i * 4.3) * 4)],
    cut: Math.floor(rnd(i * 7.7 + 4) * 4),
    suit: Math.floor(rnd(i * 6.3 + 6) * 3),
    extra: Math.floor(rnd(i * 8.9 + 7) * 7),
    tall: rnd(i * 11.3) > 0.88 ? 0.76 : 0.94 + rnd(i * 2.9) * 0.14,
  };
});
export type GFeel = 'calm' | 'joy' | 'bored' | 'shock' | 'wet';
export type GProps = {t: number; x: number; y: number; h: number; id: number; feel?: GFeel; walk?: number; dance?: number; look?: number; hat?: number; wet?: boolean; ring?: number; o?: number; dir?: number; arms?: number; pace?: number};
export const Guest: React.FC<GProps> = ({t, x, y, h, id, feel = 'calm', walk = 0, dance = 0, look = 0, hat = 0, wet, ring = 0, o = 1, dir = 0, arms = 0, pace = 2.3}) => {
  if (o <= 0 || h <= 1) return null;
  const s = STYLES[id % 150],
    k = (h / 100) * s.tall,
    ph = (t * pace + rnd(id * 3.3)) * Math.PI * 2,
    beat = sn(t, 0.98, rnd(id * 1.9) * 0.12),
    bob = Math.abs(Math.sin(ph)) * 3.4 * walk + (dance ? Math.abs(beat) * 5 * dance : 0) + sn(t, 2.4, rnd(id)) * 0.5,
    lean = dir * walk * 5 + (dance ? beat * 7 * dance : 0),
    st = {stroke: LINE, strokeWidth: 1.9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const foot = (d: number): [number, number] => {
    const q = ph + (d > 0 ? Math.PI : 0);
    return [d * 6 + Math.sin(q) * 9 * walk + dir * walk * 2, -3 - Math.max(0, Math.cos(q)) * 6 * walk - (dance && d * beat > 0.3 ? 6 * dance : 0)];
  };
  const lift = Math.max(arms, dance * (0.55 + 0.45 * Math.abs(beat)));
  const hand = (d: number): [number, number] => [d * mix(18, 25, lift) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 7 * walk, mix(-39, -84, lift * (dance && d * beat < 0 ? 0.55 : 1)) + (lift ? sn(t, 0.5, id + d) * 2 : 0)];
  const trouser = s.lady ? s.c2 : s.suit === 1 ? '#f7efdc' : mixc(s.c, '#22324a', s.suit ? 0.45 : 0.72);
  const shut = feel === 'joy' ? 0 : blink(t, rnd(id) * 2.2),
    e = feel === 'shock' ? 1.3 : 1;
  const skirt = s.lady && s.suit < 2,
    toe = dir < 0 ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
      <ellipse cy={0} rx={19} ry={4} fill="#5a4030" opacity={0.24} />
      {ring > 0 && <ellipse cy={0} rx={24} ry={6.5} fill="none" stroke="#ffd23a" strokeWidth={4} opacity={ring} />}
      <g transform={`rotate(${lean})`}>
        {[-1, 1].map((d) => {
          const [fx, fy] = foot(d);
          return (
            <g key={d}>
              {!skirt && <path d={`M${d * 5} ${-36 - bob}Q${(d * 5 + fx) / 2 + 2 * walk} ${-20 + fy / 2} ${fx} ${fy - 2}`} stroke={LINE} strokeWidth={10} fill="none" strokeLinecap="round" />}
              {!skirt && <path d={`M${d * 5} ${-36 - bob}Q${(d * 5 + fx) / 2 + 2 * walk} ${-20 + fy / 2} ${fx} ${fy - 2}`} stroke={trouser} strokeWidth={6.8} fill="none" strokeLinecap="round" />}
              {skirt && <path d={`M${d * 5} ${-22 - bob}L${fx} ${fy - 2}`} stroke={LINE} strokeWidth={8.4} strokeLinecap="round" />}
              {skirt && <path d={`M${d * 5} ${-22 - bob}L${fx} ${fy - 2}`} stroke={s.skin} strokeWidth={5.2} strokeLinecap="round" />}
              <path d={`M${fx - 4.5 * toe} ${fy + 3}Q${fx - 5 * toe} ${fy - 3} ${fx} ${fy - 3}Q${fx + 8 * toe} ${fy - 1} ${fx + 8 * toe} ${fy + 3}Z`} fill={s.lady ? '#c9862c' : '#3a2620'} {...st} strokeWidth={1.4} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-bob})`}>
          {/* hair behind the head */}
          {s.lady && s.cut === 2 && <path d="M-16 -82Q-19 -58 -13 -56H13Q19 -58 16 -82Z" fill={s.hair} {...st} />}
          {s.lady && s.cut === 1 && <path d={`M10 -70Q22 -58 17 -42Q14 -36 12 -42Q14 -56 6 -64Z`} fill={s.hair} {...st} />}
          {s.lady && s.cut === 0 && <circle cx={dir < 0 ? 13 : -13} cy={-88} r={8} fill={s.hair} {...st} />}
          {/* body */}
          {skirt ? (
            <g>
              <path d={`M-10 -62Q0 -66 10 -62L12 -42Q${17 + 2 * walk * Math.sin(ph)} -20 ${18 + 3 * walk * Math.sin(ph)} ${s.suit ? -14 : -4 + bob}H${-18 + 3 * walk * Math.sin(ph)}Q-17 -20 -12 -42Z`} fill={s.c} {...st} />
              {s.suit === 0 ? (
                <g>
                  <path d="M-11 -58Q2 -52 13 -38L16 -24Q0 -44 -12 -46Z" fill={s.c2} {...st} strokeWidth={1.4} />
                  <path d={`M-17 ${-9 + bob}Q0 ${-5 + bob} 17 ${-9 + bob}`} stroke={GOLDY} strokeWidth={3.2} fill="none" />
                  <path d="M-10 -62L-12 -44" stroke={GOLDY} strokeWidth={2.4} />
                </g>
              ) : (
                <path d="M-12 -43Q0 -39 12 -43" stroke={s.c2} strokeWidth={4.4} fill="none" />
              )}
            </g>
          ) : s.suit === 1 || s.lady ? (
            <g>
              <path d="M-11 -61Q0 -66 11 -61L14 -26Q0 -22 -14 -26Z" fill={s.c} {...st} />
              <path d="M0 -63V-42" stroke={dk(s.c)} strokeWidth={1.6} />
              {[-58, -52, -46].map((q) => (
                <circle key={q} cy={q} r={1.3} fill="#ffe9a0" />
              ))}
              <path d="M-13.6 -29Q0 -25 13.6 -29" stroke={s.c2} strokeWidth={2.6} fill="none" />
            </g>
          ) : (
            <g>
              <path d="M-12 -61Q0 -66 12 -61L13 -34Q0 -30 -13 -34Z" fill={s.c} {...st} />
              <path d="M-5 -63L0 -50L5 -63Z" fill="#fff" {...st} strokeWidth={1.2} />
              {s.suit === 0 ? <path d="M-6 -62L0 -58L6 -62L6 -55L0 -58L-6 -55Z" fill={s.c2} {...st} strokeWidth={1.2} /> : <path d="M-1.6 -60H1.6L2.6 -48L0 -44L-2.6 -48Z" fill={s.c2} {...st} strokeWidth={1} />}
              <path d="M0 -44V-33" stroke={dk(s.c)} strokeWidth={1.5} />
            </g>
          )}
          {[-1, 1].map((d) => {
            const [hx, hy] = hand(d),
              path = `M${d * 11} -58Q${d * (17 + 5 * lift)} ${(-58 + hy) / 2 + 4 * (1 - lift)} ${hx} ${hy}`;
            return (
              <g key={d}>
                <path d={path} stroke={LINE} strokeWidth={8.4} fill="none" strokeLinecap="round" />
                <path d={path} stroke={dk(s.c)} strokeWidth={5.2} fill="none" strokeLinecap="round" />
                <circle cx={hx} cy={hy} r={3.7} fill={s.skin} {...st} strokeWidth={1.4} />
              </g>
            );
          })}
          {/* head */}
          <g transform={`rotate(${feel === 'bored' ? sn(t, 3.4, rnd(id)) * 5 + 4 : dance ? -beat * 6 : 0} 0 -66)`}>
            <circle cx={-14.6} cy={-78} r={3.2} fill={s.skin} {...st} strokeWidth={1.4} />
            <circle cx={14.6} cy={-78} r={3.2} fill={s.skin} {...st} strokeWidth={1.4} />
            <path d="M-15 -82Q-15 -64 0 -63Q15 -64 15 -82Q15 -97 0 -97Q-15 -97 -15 -82Z" fill={s.skin} {...st} />
            {/* hair in front */}
            {s.lady ? (
              <path d="M-15.6 -76Q-17 -98 0 -99Q17 -98 15.6 -76Q13 -90 2 -92Q-10 -90 -15.6 -76Z" fill={s.hair} {...st} strokeWidth={1.4} />
            ) : s.cut === 3 ? (
              <g>
                <path d="M-17 -85Q-19 -104 0 -105Q19 -104 17 -85Q0 -94 -17 -85Z" fill={s.c2} {...st} />
                <path d="M-14 -90Q-2 -101 12 -100M-15 -94Q2 -94 15 -89" stroke={dk(s.c2)} strokeWidth={1.7} fill="none" />
                <circle cy={-95} r={2.4} fill={GOLDY} />
              </g>
            ) : s.cut === 2 ? (
              <path d="M-15 -80Q-20 -96 -8 -100Q4 -106 13 -98Q18 -92 15 -80Q12 -90 4 -91Q-8 -92 -15 -80Z" fill={s.hair} {...st} strokeWidth={1.4} />
            ) : (
              <path d="M-15.4 -79Q-18 -99 1 -99Q18 -98 15.4 -79Q14 -88 9 -91Q-4 -87 -12 -91Q-14 -88 -15.4 -79Z" fill={s.hair} {...st} strokeWidth={1.4} />
            )}
            {/* face */}
            {[-5.4, 5.4].map((d) =>
              shut > 0.6 || feel === 'joy' ? (
                <path key={d} d={`M${d - 3} ${feel === 'joy' ? -78 : -79}q3 ${feel === 'joy' ? -4.4 : 2.6} 6 0`} stroke="#231a22" strokeWidth={1.9} fill="none" strokeLinecap="round" />
              ) : (
                <g key={d}>
                  <ellipse cx={d} cy={-79.5} rx={3.5 * e} ry={4.2 * e} fill="#fff" stroke="#4a3222" strokeWidth={0.8} />
                  <circle cx={d + look * 1.5} cy={feel === 'bored' ? -78 : -79.2} r={2.1} fill="#231a22" />
                  {feel === 'bored' && <path d={`M${d - 4} -80.4Q${d} -84.6 ${d + 4} -80.4Z`} fill={s.skin} stroke="#4a3222" strokeWidth={0.9} />}
                </g>
              ),
            )}
            <ellipse cx={-9.4} cy={-73} rx={2.7} ry={1.7} fill="#f0584a" opacity=".4" />
            <ellipse cx={9.4} cy={-73} rx={2.7} ry={1.7} fill="#f0584a" opacity=".4" />
            {feel === 'shock' ? (
              <ellipse cy={-69.6} rx={2} ry={2.8} fill="#6b2230" />
            ) : feel === 'joy' ? (
              <path d="M-4.4 -72.4Q0 -65.4 4.4 -72.4Z" fill="#8b2a35" stroke="#5a1a22" strokeWidth={0.8} strokeLinejoin="round" />
            ) : feel === 'bored' ? (
              <path d="M-3.4 -69.4H3.4" stroke="#7c2f33" strokeWidth={1.7} strokeLinecap="round" />
            ) : feel === 'wet' ? (
              <path d="M-4 -68.6Q0 -72 4 -68.6" stroke="#7c2f33" strokeWidth={1.7} fill="none" strokeLinecap="round" />
            ) : (
              <path d="M-3.6 -71Q0 -67.6 3.6 -71" stroke="#7c2f33" strokeWidth={1.7} fill="none" strokeLinecap="round" />
            )}
            {!s.lady && s.extra < 2 && <path d="M0 -72.6Q-4 -75.6 -8 -71.4Q-3.6 -70 0 -71.6Q3.6 -70 8 -71.4Q4 -75.6 0 -72.6Z" fill={s.hair} />}
            {s.extra === 3 && (
              <g fill="none" stroke="#7a3b2e" strokeWidth={1.4}>
                <circle cx={-5.6} cy={-79} r={5.2} />
                <circle cx={5.6} cy={-79} r={5.2} />
              </g>
            )}
            {s.lady && s.extra < 3 && <circle cy={-87.4} r={1.5} fill={RUBY} />}
            {s.lady && s.extra === 4 && <path d="M10 -96q4 -5 6 0q5 1 1 5q0 5 -5 2q-5 1 -3 -4q-3 -3 1 -3Z" fill="#ffd0dc" {...st} strokeWidth={1.1} />}
            {s.lady && s.extra === 5 && <path d="M-9 -61Q0 -54 9 -61" stroke="#fff" strokeWidth={2.6} strokeDasharray="0.1 3.2" strokeLinecap="round" fill="none" />}
            {hat > 0 && (
              <g transform={`translate(0 ${-96 - (1 - hat) * 60}) rotate(${sn(t, 1.7, rnd(id)) * 4 - 4}) scale(${0.6 + 0.4 * hat})`}>
                <path d="M-13 3Q0 7 13 3L1 -27Z" fill="#ffc928" stroke="#8a5a14" strokeWidth={1.8} strokeLinejoin="round" />
                <path d="M-8 -7Q0 -4 6 -9M-5 -15Q0 -13 3 -17" stroke="#fff3b0" strokeWidth={2.2} fill="none" />
                <circle cx={1} cy={-28} r={3.6} fill="#e8505c" stroke="#7a1a26" strokeWidth={1.2} />
              </g>
            )}
          </g>
          {wet &&
            [0, 1, 2, 3].map((i) => {
              const q = (t * 1.3 + rnd(id * 2 + i)) % 1;
              return <path key={i} transform={`translate(${-15 + i * 10} ${-50 + q * 48}) scale(${0.5 + 0.4 * Math.sin(q * 3.1)})`} d="M0 -8Q6 1 0 5Q-6 1 0 -8Z" fill="#8fdcf5" stroke="#3a8fb5" strokeWidth={1.4} />;
            })}
        </g>
      </g>
    </g>
  );
};

/* ------------------------------------------------ where every guest is at time t ------------------------------------------------ */
export type Spot = {x: number; y: number; s: number};
export type Where = {id: number; hat: boolean; phase: 'L' | 'B' | 'door' | 'away'; x: number; y: number; walk: number; dir: number; phi: number; door: number; flow: number; bus: boolean; leaving: boolean};
export type Map2 = {L: (slot: number) => P; B?: (slot: number) => P; door: (k: number) => Spot; side: boolean; street?: P; soup?: P};
/** seconds a guest needs for half of the way through the door: one quarter turn */
const half = (C: Clock, m: number) => {
  const i = Math.max(0, Math.min(SIM.turns.length - 2, Math.floor(m))),
    slots = SIM.turns[i + 1] - SIM.turns[i],
    sec = (C.t(m + 0.02) - C.t(m - 0.02)) / 0.04;
  return cl(Math.abs(sec) / slots, 0.05, 1.3);
};
export const where = (g: SimGuest, t: number, C: Clock, M: Map2, pace = 0.95): Where | null => {
  for (let i = 0; i < g.visits.length; i++) {
    const v = g.visits[i],
      first = v.a < -5,
      A = first ? -1e9 : C.t(v.a),
      B = v.b > 1e8 ? 1e9 : C.t(v.b);
    if (t < A || t >= B) continue;
    const base = {id: g.id, hat: g.hat, bus: g.id >= 120, phi: 0, door: 0, flow: 0, walk: 0, dir: 0, leaving: false};
    const byDoor = !first && !v.bus,
      hA = byDoor ? half(C, v.a) : 0,
      hB = v.b > 1e8 || v.lunch ? 0 : half(C, v.b),
      room = B - A - hA - hB,
      w = Math.max(0.02, Math.min(pace, room * 0.45));
    const inside = (p: number, dir: number, k: number): Where => {
      const D = M.door(k);
      // everybody goes round the same way: in by one side of the door, out by the other
      const phi = M.side ? (dir > 0 ? 180 - 180 * p : -180 * p) : dir > 0 ? 108 - 198 * p : -90 - 198 * p,
        q = (phi * Math.PI) / 180;
      return {...base, phase: 'door', phi, door: k, flow: dir, walk: 1, dir: M.side ? dir : Math.sin(q) > 0 ? 1 : -1, x: D.x + Math.cos(q) * 62 * D.s, y: D.y + Math.sin(q) * 14 * D.s};
    };
    if (byDoor && t < A + hA) return inside(0.5 + (t - A) / (2 * hA), v.room === 'B' ? 1 : -1, v.inDoor);
    if (hB && t > B - hB) return inside(0.5 - (B - t) / (2 * hB), v.room === 'L' ? 1 : -1, v.outDoor);
    if (v.room === 'B' && !M.B) return null;
    const S = v.room === 'L' ? M.L(v.slot) : M.B!(v.slot);
    const mouth = (k: number, out: boolean): P => {
      const D = M.door(k);
      return M.side ? [D.x + (v.room === 'L' ? -1 : 1) * 80 * D.s, D.y + 4] : [D.x + (out ? -34 : 34) * D.s, D.y + 22 * D.s];
    };
    const go = (from: P, to: P, p: number): Where => {
      const far = Math.hypot(to[0] - from[0], to[1] - from[1]);
      return {...base, phase: v.room, x: mix(from[0], to[0], p), y: mix(from[1], to[1], p), walk: cl(far / 60) * cl(Math.min(p, 1 - p) * 8), dir: Math.sign(to[0] - from[0]) || 1, leaving: false};
    };
    if (v.bus && t < A + 1.5 * w) return go(M.street || S, S, eo(cl((t - A) / (1.5 * w))));
    if (byDoor && t < A + hA + w) return go(mouth(v.inDoor, false), S, eo((t - A - hA) / w));
    if (v.b < 1e8 && t > B - hB - w) return {...go(S, v.lunch ? M.soup || S : mouth(v.outDoor, true), eio(cl((t - (B - hB - w)) / w))), leaving: true};
    return {...base, phase: v.room, x: S[0], y: S[1], dir: 0};
  }
  return null;
};
export const everyone = (t: number, C: Clock, M: Map2, pace?: number) => SIM.guests.map((g) => where(g, t, C, M, pace)).filter(Boolean) as Where[];

/* ------------------------------------------------ the revolving door ------------------------------------------------ */
const R = 100,
  DH = 300;
/** ang = how far the wings have turned, in degrees; riders are the guests inside. Origin = the middle of its floor plate */
export const Door: React.FC<{t: number; at: Spot; m: number; riders?: Where[]; side: boolean; gh: number; guest?: (w: Where) => Partial<GProps>; words?: string[]; k?: number; still?: number}> = ({t, at: D, m, riders = [], side, gh, guest, words, still}) => {
  const ang = still ?? 90 - turned(m) * 90,
    ry = 20;
  const parts: {z: number; el: any}[] = [];
  for (let i = 0; i < 4; i++) {
    const a = ((ang + i * 90) * Math.PI) / 180,
      cx = Math.cos(a) * (R - 6),
      z = Math.sin(a),
      y0 = z * ry,
      y1 = -DH + 26 + z * 7;
    const w = (p: number, q: number): P => [cx * p, mix(mix(0, y0, p), mix(-DH + 26, y1, p), q)],
      quad = (p0: number, q0: number, p1: number, q1: number) => `M${w(p0, q0)}L${w(p1, q0)}L${w(p1, q1)}L${w(p0, q1)}Z`;
    const shine = 0.5 + 0.5 * Math.cos(a - 0.7);
    parts.push({
      z: z * 0.5,
      el: (
        <g key={'w' + i} strokeLinejoin="round">
          <path d={quad(0, 0.02, 1, 1)} fill={`url(#${z > 0 ? 'vBrass' : 'hBrass'})`} stroke={LINE} strokeWidth={2.2} />
          <path d={quad(0.14, 0.3, 0.86, 0.94)} fill="#dff4fa" fillOpacity={0.62 + 0.25 * shine} stroke={LINE} strokeWidth={1.4} />
          <path d={quad(0.14, 0.07, 0.86, 0.23)} fill="#b3202e" stroke={LINE} strokeWidth={1.4} />
          <path d={`M${w(0.2, 0.62)}L${w(0.62, 0.92)}L${w(0.74, 0.92)}L${w(0.2, 0.52)}Z`} fill="#fff" opacity={0.7 * shine} />
          <path d={`M${w(0.12, 0.42)}L${w(0.88, 0.42)}`} stroke={LINE} strokeWidth={8} strokeLinecap="round" />
          <path d={`M${w(0.12, 0.42)}L${w(0.88, 0.42)}`} stroke="#ffe08a" strokeWidth={4.6} strokeLinecap="round" />
          {words && z > 0.35 && Math.abs(cx) > 40 && (
            <g transform={`matrix(${cx / (R - 6)} ${(y0 / (R - 6)) * 0.4} 0 1 0 0)`}>
              <Txt x={(R - 6) / 2} y={-150} s={24} c={RUBY}>
                {words[i % words.length]}
              </Txt>
            </g>
          )}
        </g>
      ),
    });
  }
  riders.forEach((r) => {
    const q = (r.phi * Math.PI) / 180;
    parts.push({z: Math.sin(q) * 0.62, el: <Guest key={'g' + r.id} t={t} x={Math.cos(q) * 62} y={Math.sin(q) * 14} h={gh / D.s} id={r.id} walk={1} dir={r.dir} pace={3} {...(guest ? guest(r) : {})} />});
  });
  parts.sort((a, b) => a.z - b.z);
  return (
    <g transform={`translate(${D.x} ${D.y}) scale(${D.s})`}>
      <ellipse cy={6} rx={R + 26} ry={ry + 12} fill="#5a4030" opacity={0.2} />
      <ellipse cy={3} rx={R + 12} ry={ry + 7} fill="url(#hBrass)" stroke={LINE} strokeWidth={2.4} />
      <ellipse rx={R + 2} ry={ry + 2} fill="#c9a98a" stroke={LINE} strokeWidth={1.6} />
      <ellipse rx={R * 0.62} ry={ry * 0.62} fill="none" stroke="#a98463" strokeWidth={1.6} />
      {/* the round glass wall behind */}
      <path d={`M${-R} 0V${-DH + 20}H${R}V0A${R} ${ry} 0 0 0 ${-R} 0Z`} fill="#e9f7fb" opacity={0.42} />
      {[-0.5, 0, 0.5].map((p) => (
        <rect key={p} x={p * R * 1.4 - 1.5} y={-DH + 20} width={3} height={DH - 34} fill="#c79a3a" opacity={0.6} />
      ))}
      {parts.map((p) => p.el)}
      <rect x={-5} y={-DH + 20} width={10} height={DH - 18} fill="url(#hBrass)" stroke={LINE} strokeWidth={1.8} opacity={0.001} />
      {/* the glass wall in front, and its posts */}
      {(side ? [-1, 1] : [-1, 1]).map((d) => (
        <g key={d}>
          <rect x={d * R - 6} y={-DH + 18} width={12} height={DH - 16} rx={5} fill="url(#hBrass)" stroke={LINE} strokeWidth={2} />
          <circle cx={d * R} cy={4} r={9} fill="url(#vBrass)" stroke={LINE} strokeWidth={2} />
        </g>
      ))}
      <path d={`M${-R + 14} ${-DH + 40}L${-R + 34} ${-DH + 40}L${-R + 20} -40H${-R + 12}Z`} fill="#fff" opacity={0.4} />
      <path d={`M${R - 26} ${-DH + 40}L${R - 16} ${-DH + 40}L${R - 14} -60H${R - 22}Z`} fill="#fff" opacity={0.35} />
      {/* the crown */}
      <path d={`M${-R - 12} ${-DH + 22}Q0 ${-DH + 40} ${R + 12} ${-DH + 22}V${-DH - 6}Q0 ${-DH + 10} ${-R - 12} ${-DH - 6}Z`} fill="url(#hBrass)" stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" />
      <path d={`M${-R - 4} ${-DH - 5}Q${-R + 10} ${-DH - 34} 0 ${-DH - 40}Q${R - 10} ${-DH - 34} ${R + 4} ${-DH - 5}Q0 ${-DH + 9} ${-R - 4} ${-DH - 5}Z`} fill="url(#vRuby)" stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" />
      {[-0.66, -0.33, 0, 0.33, 0.66].map((p) => (
        <path key={p} d={`M${p * R} ${-DH + (1 - p * p) * 2}Q${p * R * 0.7} ${-DH - 26} 0 ${-DH - 39}`} stroke="#ffe08a" strokeWidth={2} fill="none" opacity={0.75} />
      ))}
      <circle cy={-DH - 46} r={9} fill="url(#vBrass)" stroke={LINE} strokeWidth={2.2} />
    </g>
  );
};

/* ------------------------------------------------ the board that looks as if nothing happens ------------------------------------------------ */
const Cell: React.FC<{now: string; old: string; p: number; x: number}> = ({now, old, p, x}) => {
  const digit = (d: string, o = 1) => (
    <Txt x={0} y={33} s={94} c="#fff6df" o={o}>
      {d}
    </Txt>
  );
  const id = `cf${Math.round(x)}`;
  return (
    <g transform={`translate(${x} 0)`}>
      <clipPath id={id + 'a'}>
        <rect x={-40} y={-60} width={80} height={60} />
      </clipPath>
      <clipPath id={id + 'b'}>
        <rect x={-40} y={0} width={80} height={60} />
      </clipPath>
      <rect x={-35} y={-54} width={70} height={108} rx={9} fill="url(#vNavy)" stroke="#0c2034" strokeWidth={3} />
      <g clipPath={`url(#${id}a)`}>{digit(now)}</g>
      <g clipPath={`url(#${id}b)`}>{digit(p < 1 ? old : now)}</g>
      {p < 0.5 && (
        <g transform={`scale(1 ${Math.max(0.02, 1 - p * 2)})`} clipPath={`url(#${id}a)`}>
          <rect x={-34} y={-53} width={68} height={53} rx={8} fill="#2a4d6e" />
          {digit(old)}
        </g>
      )}
      {p >= 0.5 && p < 1 && (
        <g transform={`scale(1 ${Math.max(0.02, p * 2 - 1)})`} clipPath={`url(#${id}b)`}>
          <rect x={-34} y={0} width={68} height={53} rx={8} fill="#1b3a58" />
          {digit(now)}
        </g>
      )}
      <rect x={-35} y={-1.6} width={70} height={3.2} fill="#0a1a2a" />
      <rect x={-39} y={-9} width={6} height={18} rx={2} fill="url(#vBrass)" />
      <rect x={33} y={-9} width={6} height={18} rx={2} fill="url(#vBrass)" />
    </g>
  );
};
const three = (n: number) => String(n).padStart(3, ' ').split('');
/** value(t) gives the two numbers; the flaps turn by themselves whenever they change */
export const Board: React.FC<{t: number; x: number; y: number; s?: number; value: (t: number) => [number, number]; glint?: [number, number]; chains?: number; rates?: [number, number] | null; ratesO?: number; a?: number}> = ({t, x, y, s = 1, value, glint = [0, 0], chains = 0, rates, ratesO = 1, a = 0}) => {
  const now = value(t);
  const side = (i: 0 | 1) => {
    let k = 0;
    const D = 0.2;
    for (; k < 10; k++) if (value(t - (k / 10) * D)[i] !== now[i]) break;
    const p = k >= 10 ? 1 : k / 10,
      old = three(value(t - D)[i]),
      cur = three(now[i]);
    return cur.map((c, j) => <Cell key={j} now={c} old={old[j]} p={old[j] === c ? 1 : p} x={(i ? 162 : -162) + (j - 1) * 78} />);
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      {chains > 0 &&
        [-230, 230].map((q) => (
          <g key={q}>
            <path d={`M${q} -100V${-100 - chains}`} stroke={LINE} strokeWidth={9} />
            <path d={`M${q} -100V${-100 - chains}`} stroke="#e9b949" strokeWidth={5} strokeDasharray="10 6" />
          </g>
        ))}
      {rates && ratesO > 0 && (
        <g transform={`translate(0 ${mix(70, 141, ratesO)})`} opacity={cl(ratesO * 2)}>
          <rect x={-292} y={-46} width={584} height={82} rx={24} fill={CREAM} stroke={LINE} strokeWidth={4} />
          <HalfArrow x={-238} y={0} l={78} c={RUBY} w={12} />
          <Txt x={-156} y={18} s={52} c={RUBY}>{rates[0]}</Txt>
          <Txt x={-92} y={14} s={36} c={RUBY}>in</Txt>
          <Txt x={-4} y={-3} s={25} c={LINE}>each</Txt>
          <Txt x={-4} y={22} s={25} c={LINE}>minute</Txt>
          <Txt x={98} y={18} s={52} c={BLUE}>{rates[1]}</Txt>
          <Txt x={166} y={14} s={36} c={BLUE}>out</Txt>
          <HalfArrow x={242} y={0} l={78} c={BLUE} w={12} left />
        </g>
      )}
      <rect x={-304} y={-104} width={608} height={208} rx={26} fill="url(#hBrass)" stroke={LINE} strokeWidth={5} />
      <rect x={-290} y={-91} width={580} height={182} rx={18} fill={CREAM} stroke="#9a6a1c" strokeWidth={2.6} />
      <path d="M0 -80V80" stroke="#d8bf8a" strokeWidth={3} />
      <Txt x={-162} y={-51} s={31} c={NAVY}>LOBBY</Txt>
      <Txt x={162} y={-51} s={31} c={NAVY}>BALLROOM</Txt>
      <g transform="translate(0 25)">
        {side(0)}
        {side(1)}
      </g>
      {[[-290, -90], [290, -90], [-290, 90], [290, 90]].map(([p, q], i) => (
        <circle key={i} cx={p} cy={q} r={7} fill="url(#vBrass)" stroke={LINE} strokeWidth={2} />
      ))}
      {glint.map((g, i) =>
        g > 0 && g < 1 ? (
          <g key={i} opacity={Math.sin(g * Math.PI)}>
            <rect x={i ? 40 : -284} y={-34} width={244} height={118} rx={14} fill="none" stroke="#ffd23a" strokeWidth={9} />
            <Spark x={(i ? 40 : -284) + 244 * g} y={-34} r={34} />
          </g>
        ) : null,
      )}
    </g>
  );
};
/** one arrow with a full head, for "in" and "out" */
export const HalfArrow: React.FC<{x: number; y: number; l: number; c: string; w?: number; left?: boolean; o?: number}> = ({x, y, l, c, w = 12, left, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${left ? -1 : 1} 1)`} opacity={o}>
    <path d={`M${-l / 2} ${-w / 2}H${l / 2 - w * 1.7}V${-w * 1.5}L${l / 2} 0L${l / 2 - w * 1.7} ${w * 1.5}V${w / 2}H${-l / 2}Z`} fill={c} stroke={c} strokeWidth={w * 0.25} strokeLinejoin="round" />
  </g>
);
/** the sign for "runs both ways": two half arrows. p, q = how far each has grown */
export const Both: React.FC<{x: number; y: number; l: number; p?: number; q?: number; w?: number; c1?: string; c2?: string; edge?: string}> = ({x, y, l, p = 1, q = 1, w = 12, c1 = RUBY, c2 = BLUE, edge}) => {
  const one = (g: number) => `M0 0H${l * g}L${l * g - w * 2.6} ${-w * 2.3}`;
  const line = (d: string, tr: string, c: string, on: number) =>
    on > 0.02 ? (
      <g transform={tr}>
        {edge && <path d={d} stroke={edge} strokeWidth={w * 2.1} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ) : null;
  return (
    <g transform={`translate(${x} ${y})`}>
      {line(one(p), `translate(${-l / 2} ${-w * 0.95})`, c1, p)}
      {line(one(q), `translate(${l / 2} ${w * 0.95}) rotate(180)`, c2, q)}
    </g>
  );
};

/* ------------------------------------------------ the velvet chair ------------------------------------------------ */
/** x, y = its back left corner on the floor; k = the scale of a painted person (gh / 1257). soft 0..1: every scene a little plumper */
export const chairOf = (gh: number) => gh / RULER;
export const Chair: React.FC<{t: number; x: number; y: number; gh: number; soft?: number; card?: boolean; pillow?: number; towel?: number; stool?: number; sat?: number; hop?: number; lean?: number; glow?: number; flip?: boolean; layer?: 'back' | 'front' | 'all'}> = ({
  t, x, y, gh, soft = 0.3, card, pillow = 0, towel = 0, stool = 0, sat = 0, hop = 0, lean = 0, glow = 0, flip,
}) => {
  const k = gh / RULER,
    st = {stroke: '#5a2418', strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const},
    puff = 26 * soft + sn(t, 3) * 5 * soft,
    down = sat * 34;
  const leg = (lx: number, c = 'url(#hBrass)') => <path key={lx} d={`M${lx - 26} -235Q${lx + 34} -160 ${lx + 4} -70Q${lx - 6} -30 ${lx + 26} -8Q${lx + 10} 6 ${lx - 18} 0Q${lx - 36} -50 ${lx - 14} -110Q${lx - 8} -170 ${lx - 46} -230Z`} fill={c} {...st} />;
  return (
    <g transform={`translate(${x} ${y - hop}) rotate(${lean}) scale(${flip ? -k : k} ${k})`}>
      {glow > 0 && <Glow x={210} y={-520} r={900} c="#fff0b0" o={0.75 * glow} />}
      <ellipse cx={240} cy={hop / k} rx={390} ry={40} fill="#5a4030" opacity={0.24} />
      {[70, 470].map((q) => leg(q, 'url(#vBrass)'))}
      {/* the far arm */}
      <path d={`M250 -430Q260 -590 400 -590Q${500 + puff * 0.4} -590 500 -500Q500 -420 470 -390H250Z`} fill="#8a1626" {...st} />
      {/* the back */}
      <path d={`M-60 -330Q-130 -640 ${-86 - puff * 0.6} -900Q-70 -985 120 ${-985 - puff * 0.5}Q300 -985 ${318 + puff * 0.5} -880Q330 -620 300 -330Z`} fill="url(#hBrass)" {...st} />
      <path d={`M-30 -340Q-96 -640 ${-54 - puff * 0.5} -880Q-40 -950 120 ${-950 - puff * 0.4}Q276 -950 ${286 + puff * 0.4} -866Q296 -620 270 -340Z`} fill="url(#vRubyLit)" stroke="#6a1020" strokeWidth={5} />
      <path d="M-34 -850Q30 -925 170 -925" stroke="#ff9ba0" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.65} />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => {
          const bx = 20 + c * 98 + (r % 2) * 48 - r * 2,
            by = -850 + r * 118;
          return bx > 262 ? null : (
            <g key={r + '' + c}>
              <path d={`M${bx} ${by}Q${bx - 34} ${by + 40} ${bx - 49} ${by + 112}M${bx} ${by}Q${bx + 30} ${by + 40} ${bx + 47} ${by + 112}`} stroke="#7d1424" strokeWidth={6} fill="none" opacity={r === 3 ? 0 : 0.6} />
              <circle cx={bx} cy={by} r={11} fill="url(#vBrass)" stroke="#6a1020" strokeWidth={4} />
              <path d={`M${bx - 26} ${by + 22}q10 26 4 48`} stroke="#ff9ba0" strokeWidth={7} fill="none" opacity={0.35} strokeLinecap="round" />
            </g>
          );
        }),
      )}
      {/* the seat */}
      <path d="M-70 -300Q-80 -210 -20 -205H500Q560 -210 548 -300Z" fill="url(#hBrass)" {...st} />
      <path d="M40 -232Q240 -205 450 -232" stroke="#8a5a14" strokeWidth={5} fill="none" />
      <path
        d={`M-62 -290Q-100 -330 ${-74 - puff * 0.5} -${375 - down}Q${-40} ${-410 - puff + down * 1.5} 220 ${-412 - puff + down * 2}Q510 ${-410 - puff + down * 1.5} ${552 + puff * 0.5} -${372 - down}Q580 -320 540 -286Q240 -262 -62 -290Z`}
        fill="url(#vRubyLit)" stroke="#6a1020" strokeWidth={6} strokeLinejoin="round"
      />
      <path d={`M-30 ${-372 - puff * 0.6 + down}Q210 ${-398 - puff + down * 1.8} 480 ${-372 - puff * 0.6 + down}`} stroke="#ffa6aa" strokeWidth={15} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M-66 -306Q240 -276 548 -304" stroke="#e9b949" strokeWidth={9} fill="none" strokeLinecap="round" />
      {[...Array(18)].map((_, i) => (
        <path key={i} d={`M${-40 + i * 33} -290v${22 + sn(t, 1.9, i * 0.07) * 3}`} stroke="#e9b949" strokeWidth={6} strokeLinecap="round" />
      ))}
      {pillow > 0 && (
        <g transform={`translate(70 ${-500 - (1 - pillow) * 260}) rotate(${-14 + (1 - pillow) * 40}) scale(${pillow})`}>
          <path d="M-104 -92Q0 -118 104 -92Q124 0 104 92Q0 118 -104 92Q-124 0 -104 -92Z" fill="#f6b9c2" stroke="#7a3a44" strokeWidth={6} />
          <path d="M-60 -60Q0 -76 60 -60M0 -40V40M-40 0H40" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} fill="none" />
          {[[-104, -92], [104, -92], [104, 92], [-104, 92]].map(([p, q], i) => (
            <circle key={i} cx={p} cy={q} r={15} fill="#e9b949" stroke="#7a3a44" strokeWidth={5} />
          ))}
        </g>
      )}
      {towel > 0 && (
        <g transform={`translate(0 ${-(1 - towel) * 300})`} opacity={cl(towel * 2)}>
          <path d="M-70 -900Q120 -1050 300 -900L318 -690Q250 -720 210 -690Q150 -720 96 -690Q30 -720 -88 -690Z" fill="#cfeaf5" stroke="#4a7f98" strokeWidth={6} strokeLinejoin="round" />
          <path d="M-78 -760Q120 -800 312 -760M-78 -735Q120 -775 314 -735" stroke="#7fb6d9" strokeWidth={9} fill="none" />
        </g>
      )}
      {stool > 0 && (
        <g transform={`translate(${760 + (1 - stool) * 400} 0)`} opacity={cl(stool * 2)}>
          <ellipse rx={150} ry={20} fill="#5a4030" opacity={0.22} />
          {[-90, 90].map((q) => (
            <path key={q} d={`M${q - 16} -110L${q - 8} 0H${q + 12}L${q + 18} -110Z`} fill="url(#hBrass)" {...st} />
          ))}
          <path d="M-140 -110Q-164 -190 -100 -200Q0 -226 100 -200Q164 -190 140 -110Q0 -92 -140 -110Z" fill="url(#vRubyLit)" stroke="#6a1020" strokeWidth={6} />
          <path d="M-90 -182Q0 -204 90 -182" stroke="#ffa6aa" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
      )}
      {card && (
        <g transform={`translate(250 -470) rotate(${-7 + sn(t, 2.7) * 1.5}) scale(${flip ? -1 : 1} 1)`}>
          <path d="M-128 -50H128L140 56H-140Z" fill={CREAM} stroke={LINE} strokeWidth={6} strokeLinejoin="round" />
          <Txt x={0} y={20} s={50} c={RUBY}>RESERVED</Txt>
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------ atoms ------------------------------------------------ */
export const Atom: React.FC<{x: number; y: number; r: number; k: 'N' | 'H' | 'D' | 'O'; name?: boolean}> = ({x, y, r, k, name}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={`url(#a${k})`} stroke="#22324a" strokeWidth={r * 0.09 + 1} />
    <ellipse cx={-r * 0.36} cy={-r * 0.48} rx={r * 0.26} ry={r * 0.15} fill="#fff" opacity=".85" transform={`rotate(-28 ${-r * 0.36} ${-r * 0.48})`} />
    {name && <Txt x={0} y={r * 0.37} s={r * 1.05} c={k === 'N' || k === 'O' ? '#fff' : '#22324a'}>{k}</Txt>}
  </g>
);
export const Bond: React.FC<{a: P; b: P; n?: number; w?: number}> = ({a, b, n = 1, w = 9}) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, ux = -dy / d, uy = dx / d;
  return (
    <g strokeLinecap="round">
      {[...Array(n)].map((_, i) => {
        const o = (i - (n - 1) / 2) * w * 1.5;
        return <path key={i} d={`M${a[0] + ux * o} ${a[1] + uy * o}L${b[0] + ux * o} ${b[1] + uy * o}`} stroke="#5b7186" strokeWidth={w} />;
      })}
    </g>
  );
};
/** a small face for a molecule */
export const Mini: React.FC<{t: number; x: number; y: number; r: number; mood?: 'joy' | 'calm' | 'shock' | 'sleep'; look?: number; seed?: number; c?: string}> = ({t, x, y, r, mood = 'calm', look = 0, seed = 0, c = '#2a1020'}) => {
  const shut = mood === 'sleep' || blink(t, rnd(seed) * 2) > 0.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 24})`}>
      {[-8, 8].map((d) =>
        shut || mood === 'joy' ? (
          <path key={d} d={`M${d - 4.6} -3q4.6 ${mood === 'joy' && !(mood as string).startsWith('s') ? -7 : 4.6} 9.2 0`} stroke={c} strokeWidth={3} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-4} rx={5.6} ry={6.8} fill="#fff" stroke={c} strokeWidth={1.2} />
            <circle cx={d + look * 2} cy={-3.6} r={3.2} fill={c} />
          </g>
        ),
      )}
      {mood === 'joy' ? <path d="M-7 6Q0 17 7 6Z" fill="#7a1a26" stroke={c} strokeWidth={1.2} /> : mood === 'shock' ? <ellipse cy={10} rx={3.4} ry={4.6} fill={c} /> : <path d="M-5 8Q0 12 5 8" stroke={c} strokeWidth={2.6} fill="none" strokeLinecap="round" />}
    </g>
  );
};
export const Water: React.FC<{t: number; x: number; y: number; r: number; a?: number; mood?: 'joy' | 'calm' | 'shock' | 'sleep'; seed?: number; o?: number}> = ({t, x, y, r, a = 0, mood, seed = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
    {[-1, 1].map((d) => (
      <Atom key={d} x={d * r * 0.86} y={-r * 0.66} r={r * 0.56} k="H" />
    ))}
    <Atom x={0} y={0} r={r} k="O" />
    <Mini t={t} x={0} y={2} r={r * 0.82} mood={mood} seed={seed} />
  </g>
);

/* ------------------------------------------------ small things ------------------------------------------------ */
export const popIn = (t: number, a: number, d = 0.38) => (t < a ? 0 : pr(t, a, a + d, back));
/** a card on the wall or the table with something written on it */
export const Card: React.FC<{x: number; y: number; w: number; h: number; a?: number; s?: number; c?: string; children: any}> = ({x, y, w, h, a = 0, s = 1, c = CREAM, children}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={26} fill="#5a4030" opacity={0.2} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={c} stroke={LINE} strokeWidth={5} />
      {children}
    </g>
  );
export const Bubble: React.FC<{x: number; y: number; s: number; tail?: [number, number]; w: number; h: number; think?: boolean; children: any}> = ({x, y, s, tail = [-60, 120], w, h, think, children}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {think ? (
        <g fill="#ffeef2" stroke={LINE} strokeWidth={6}>
          {[[0.78, 24], [1, 14]].map(([q, r], i) => <circle key={i} cx={tail[0] * q} cy={tail[1] * q} r={r} />)}
          {[...Array(18)].map((_, i) => {
            const q = (i / 18) * Math.PI * 2;
            return <circle key={'b' + i} cx={Math.sign(Math.cos(q)) * Math.min(w / 2 - 40, Math.abs(Math.cos(q)) * w * 0.66)} cy={Math.sign(Math.sin(q)) * Math.min(h / 2 - 30, Math.abs(Math.sin(q)) * h * 0.7)} r={66 + (i % 3) * 9} />;
          })}
        </g>
      ) : (
        <path d={`M${tail[0] * 0.3 - 24} ${h / 2 - 12}L${tail[0]} ${tail[1]}L${tail[0] * 0.3 + 26} ${h / 2 - 12}Z`} fill="#fff" stroke={LINE} strokeWidth={5} strokeLinejoin="round" />
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(h / 2, 60)} fill={think ? '#ffeef2' : '#fff'} stroke={think ? 'none' : LINE} strokeWidth={5} />
      {!think && <path d={`M${tail[0] * 0.3 - 18} ${h / 2 - 3}H${tail[0] * 0.3 + 20}`} stroke="#fff" strokeWidth={10} />}
      {children}
    </g>
  );
export const WallClock: React.FC<{x: number; y: number; r: number; min: number}> = ({x, y, r, min}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
    <circle r={112} fill="url(#vBrass)" stroke={LINE} strokeWidth={5} />
    <circle r={96} fill={CREAM} stroke="#9a6a1c" strokeWidth={3} />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-3.5} y={-88} width={7} height={i % 3 ? 11 : 20} rx={3} fill={NAVY} transform={`rotate(${i * 30})`} />
    ))}
    <rect x={-6} y={-54} width={12} height={62} rx={6} fill={NAVY} transform={`rotate(${min / 2})`} />
    <rect x={-4} y={-78} width={8} height={88} rx={4} fill={RUBY} transform={`rotate(${min * 6})`} />
    <circle r={9} fill="url(#vBrass)" stroke={LINE} strokeWidth={3} />
  </g>
);
export const Note: React.FC<{x: number; y: number; s: number; c: string; a?: number; o?: number}> = ({x, y, s, c, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <path d="M10 -44V6M10 -44Q30 -34 26 -14" stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={8} rx={13} ry={10} fill={c} transform="rotate(-18 0 8)" />
  </g>
);
export const Tick: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (s <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s})`} d="M-22 0L-6 18L26 -22" stroke="#2f9a58" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />);
/** not equal / equal, drawn so that every computer shows the same sign */
export const Equal: React.FC<{x: number; y: number; s: number; not?: number; c?: string}> = ({x, y, s, not = 0, c = NAVY}) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round">
      <circle r={92} fill={CREAM} stroke={LINE} strokeWidth={6} />
      <path d="M-44 -20H44M-44 20H44" stroke={c} strokeWidth={18} />
      {not > 0 && <path d={`M${mix(34, -30, not)} ${mix(-58, 58, not)}L34 -58`} stroke={RUBY} strokeWidth={16} />}
    </g>
  );
export const counted = count;
