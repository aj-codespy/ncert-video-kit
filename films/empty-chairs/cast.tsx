// The cast, props and sets of "How Do You Describe a Guest Who Has Not Arrived?".
// People and places are painted (pictures.json); every card, chair, scale and letter is drawn here so that it can act.
import React from 'react';
import {Face, Glow, GOLD, Spark, back, blink, cl, eo, fontFamily, makePeople, mix, mixc, pr, rnd, sn, type Mood, type Person} from '@kit';

export const INK = '#2a1630'; // plum-black outline, as in the paintings
export const PLUM = '#7a2a55';
export const NAVY = '#1d2a4a';
export const ROSE = '#e0607e';
export const NEVA = '#3c7fb8';
const dmitri = {skin: '#f2b38c', brow: '#5b3216', mouth: false};
const lecoq = {skin: '#f2b38c', brow: '#2b201c', mouth: false};
const PEOPLE = {
  dmitri_host: {face: [544, 126, 24], ...dmitri, size: 1.12},
  dmitri_place: {face: [532, 146, 15], ...dmitri, size: 0.9},
  dmitri_point: {face: [390, 120, 16], ...dmitri, size: 0.92},
  dmitri_write: {face: [533, 148, 15], ...dmitri, size: 0.9},
  dmitri_doubt: {face: [232, 116, 21], ...dmitri, size: 1.02},
  lecoq_show: {face: [474, 124, 17], ...lecoq, size: 0.92},
  lecoq_huff: {face: [422, 124, 22], ...lecoq, size: 1.05},
} satisfies Record<string, Person>;
export type Who = keyof typeof PEOPLE;
export const {Kid: Man, at} = makePeople(PEOPLE as Record<Who, Person>, 'dmitri_host');
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));

/** gradients for everything drawn; put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="eGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2b0" />
      <stop offset=".45" stopColor="#f0c040" />
      <stop offset="1" stopColor="#a8701a" />
    </linearGradient>
    <linearGradient id="eGoldH" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#a8701a" />
      <stop offset=".35" stopColor="#ffe68a" />
      <stop offset=".6" stopColor="#f0c040" />
      <stop offset="1" stopColor="#9a6212" />
    </linearGradient>
    <linearGradient id="eIvory" x1="0" x2="0.3" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf6" />
      <stop offset=".7" stopColor="#fbf1dc" />
      <stop offset="1" stopColor="#efdcb8" />
    </linearGradient>
    <linearGradient id="ePlum" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c45a8a" />
      <stop offset=".5" stopColor="#9a3466" />
      <stop offset="1" stopColor="#5e1a3e" />
    </linearGradient>
    <radialGradient id="eSilver" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".35" stopColor="#dfe6ee" />
      <stop offset=".75" stopColor="#8e9bab" />
      <stop offset="1" stopColor="#5c6878" />
    </radialGradient>
    <linearGradient id="eWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#c98a52" />
      <stop offset=".5" stopColor="#9a5a2c" />
      <stop offset="1" stopColor="#6a3818" />
    </linearGradient>
    <linearGradient id="eCloth" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset=".8" stopColor="#f6ead2" />
      <stop offset="1" stopColor="#e6d2ae" />
    </linearGradient>
    <linearGradient id="eGlass" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#d8f0ff" stopOpacity=".55" />
      <stop offset=".3" stopColor="#ffffff" stopOpacity=".85" />
      <stop offset="1" stopColor="#a8d0e8" stopOpacity=".5" />
    </linearGradient>
    <radialGradient id="eAir" cx=".4" cy=".35" r=".7">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#d6c4ff" />
      <stop offset="1" stopColor="#9b7cf0" />
    </radialGradient>
    <radialGradient id="eSpot">
      <stop offset="0" stopColor="#fff8d8" stopOpacity=".95" />
      <stop offset=".6" stopColor="#fff0b0" stopOpacity=".45" />
      <stop offset="1" stopColor="#fff0b0" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/* ---------- the guests ---------- */
/** sym: [atomic weight as Mendeleev used it, rounded; atomic number; row; column] of the storybook table */
export const EL: Record<string, [string, number, number, number]> = {
  H: ['1', 1, 0, 0],
  Li: ['7', 3, 1, 0], Be: ['9', 4, 1, 1], B: ['11', 5, 1, 2], C: ['12', 6, 1, 3], N: ['14', 7, 1, 4], O: ['16', 8, 1, 5], F: ['19', 9, 1, 6],
  Na: ['23', 11, 2, 0], Mg: ['24', 12, 2, 1], Al: ['27', 13, 2, 2], Si: ['28', 14, 2, 3], P: ['31', 15, 2, 4], S: ['32', 16, 2, 5], Cl: ['35.5', 17, 2, 6],
  K: ['39', 19, 3, 0], Ca: ['40', 20, 3, 1], Sc: ['45', 21, 3, 2], Ti: ['48', 22, 3, 3], V: ['51', 23, 3, 4], Cr: ['52', 24, 3, 5], Mn: ['55', 25, 3, 6],
  Cu: ['63.5', 29, 4, 0], Zn: ['65', 30, 4, 1], Ga: ['70', 31, 4, 2], Ge: ['72.6', 32, 4, 3], As: ['75', 33, 4, 4], Se: ['79', 34, 4, 5], Br: ['80', 35, 4, 6],
  Ag: ['108', 47, 5, 0], Cd: ['112', 48, 5, 1], In: ['115', 49, 5, 2], Sn: ['119', 50, 5, 3], Sb: ['122', 51, 5, 4], Te: ['127.6', 52, 5, 5], I: ['126.9', 53, 5, 6],
};
/** the seats saved for strangers, and who finally sat in them */
export const GAPS = ['Sc', 'Ga', 'Ge'];
export const GX = (c: number) => 390 + c * 190,
  GY = (r: number) => 170 + r * 150;
export const gridXY = (s: string): [number, number] => [GX(EL[s][3]), GY(EL[s][2])];
/** the colour family of each kind of guest: a soft tint on its card */
export const tint = (s: string) => {
  const c = EL[s] ? EL[s][3] : -1;
  if (s === 'H') return '#e8f4ff';
  return ['#ffe3d8', '#fff0cc', '#e9f6e2', '#e6eefc', '#f3e6fb', '#fde6ef', '#e2f6f4'][c] || '#fffaf0';
};

export type Feel = Mood | 'none' | 'blush' | 'sleep';
/** tiny eyes and a mouth for a card */
const CardFace: React.FC<{t: number; feel: Feel; x: number; y: number; r: number; look?: number; seed?: number}> = ({t, feel, x, y, r, look = 0, seed = 0}) => {
  if (feel === 'none') return null;
  const shut = feel === 'sleep' ? 1 : blink(t, seed);
  return (
    <g transform={`translate(${x} ${y})`}>
      {feel === 'blush' &&
        [-1, 1].map((d) => <ellipse key={d} cx={d * r * 1.25} cy={r * 0.5} rx={r * 0.45} ry={r * 0.25} fill="#ff6f8f" opacity={0.6} />)}
      {[-1, 1].map((d) =>
        shut > 0.5 || feel === 'laugh' || feel === 'happy' ? (
          <path key={d} d={`M${d * r * 0.8 - r * 0.3} 0q${r * 0.3} ${feel === 'sleep' ? r * 0.25 : -r * 0.3} ${r * 0.6} 0`} stroke={INK} strokeWidth={r * 0.16} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d * r * 0.8} cy={0} rx={r * (feel === 'shock' ? 0.36 : 0.28)} ry={r * (feel === 'shock' ? 0.42 : 0.34)} fill="#fff" stroke={INK} strokeWidth={r * 0.08} />
            <circle cx={d * r * 0.8 + look * r * 0.12} cy={r * 0.04} r={r * 0.15} fill={INK} />
            {feel === 'sly' && <path d={`M${d * r * 0.8 - r * 0.32} ${-r * 0.12}h${r * 0.64}`} stroke={INK} strokeWidth={r * 0.14} strokeLinecap="round" />}
            {feel === 'worry' && <path d={`M${d * r * 0.8 - r * 0.3} ${-r * 0.5 + d * r * 0.1}l${r * 0.6} ${-d * r * 0.2}`} stroke={INK} strokeWidth={r * 0.1} strokeLinecap="round" />}
          </g>
        ),
      )}
      {feel === 'shock' ? (
        <ellipse cy={r * 0.62} rx={r * 0.15} ry={r * 0.2} fill={INK} />
      ) : feel === 'sleep' ? (
        <path d={`M${-r * 0.15} ${r * 0.62}h${r * 0.3}`} stroke={INK} strokeWidth={r * 0.12} strokeLinecap="round" />
      ) : (
        <path
          d={`M${-r * 0.3} ${r * 0.5}q${r * 0.3} ${feel === 'worry' || feel === 'sour' ? -r * 0.2 : feel === 'blush' ? r * 0.12 : r * 0.3} ${r * 0.6} 0`}
          stroke={INK}
          strokeWidth={r * 0.12}
          fill={feel === 'laugh' ? '#8a2a3a' : 'none'}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

/** a subscript formula, such as E2O3: digits are drawn small and low (the fonts have no subscript digits) */
export const Formula: React.FC<{x: number; y: number; s: number; f: string; c?: string; anchor?: 'start' | 'middle' | 'end'; o?: number}> = ({x, y, s, f, c = NAVY, anchor = 'middle', o = 1}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} opacity={o}>
    {f.split(/(\d)/).filter(Boolean).map((p, i) =>
      /\d/.test(p) ? (
        <tspan key={i} fontSize={s * 0.62} dy={s * 0.22}>
          {p}
        </tspan>
      ) : (
        <tspan key={i} dy={i > 0 && /\d/.test(f.split(/(\d)/).filter(Boolean)[i - 1]) ? -s * 0.22 : 0}>
          {p}
        </tspan>
      ),
    )}
  </text>
);

/** a place card seen from above, lying on the cloth. w = how wide on screen at s = 1 */
export const TopCard: React.FC<{
  t: number; x: number; y: number; sym: string; s?: number; o?: number; feel?: Feel; look?: number; rot?: number; lift?: number;
  weight?: boolean; num?: number; glow?: number; label?: string; seed?: number; top?: string;
}> = ({t, x, y, sym, s = 1, o = 1, feel = 'none', look = 0, rot = 0, lift = 0, weight = true, num = 0, glow = 0, label, seed = 0, top}) => {
  if (o <= 0 || s <= 0) return null;
  const W = 160,
    H = 124,
    w = EL[sym] ? EL[sym][0] : '';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={cl(o)}>
      {glow > 0 && <rect x={-W / 2 - 16} y={-H / 2 - 16} width={W + 32} height={H + 32} rx={26} fill="#ffe680" opacity={glow * 0.8} />}
      <rect x={-W / 2 + 6 + lift * 10} y={-H / 2 + 10 + lift * 16} width={W} height={H} rx={14} fill="#5a3a20" opacity={0.22 - lift * 0.08} />
      <g transform={`translate(0 ${-lift * 14}) scale(${1 + lift * 0.06})`}>
        <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={14} fill={tint(sym)} stroke="#b07a26" strokeWidth={4} />
        <rect x={-W / 2 + 9} y={-H / 2 + 9} width={W - 18} height={H - 18} rx={8} fill="none" stroke="#d9a93c" strokeWidth={2.5} />
        <path d={`M${-W / 2 + 16} ${-H / 2 + 14}h${W * 0.5}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        {top && (
          <text x={0} y={-H / 2 + 34} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={22} fill={PLUM}>
            {top}
          </text>
        )}
        <text x={feel !== 'none' ? -26 : 0} y={top ? 40 : feel !== 'none' ? 20 : weight ? 16 : 26} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={sym.length > 2 ? 46 : top ? 58 : feel !== 'none' ? 60 : 70} fill={NAVY}>
          {sym}
        </text>
        {weight && w && (
          <text x={W / 2 - 14} y={H / 2 - 14} textAnchor="end" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#8a5a1a">
            {w}
          </text>
        )}
        {num > 0 && EL[sym] && (
          <g opacity={cl(num)} transform={`translate(${-W / 2 + 4} ${-H / 2 + 4}) scale(${pr(num, 0, 1, back)})`}>
            <circle r={30} fill={ROSE} stroke="#fff" strokeWidth={4} />
            <text y={11} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={EL[sym][1] > 9 ? 28 : 32} fill="#fff">
              {EL[sym][1]}
            </text>
          </g>
        )}
        {label && (
          <text x={0} y={H / 2 - 16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={22} fill={PLUM}>
            {label}
          </text>
        )}
        <CardFace t={t} feel={feel} x={48} y={0} r={21} look={look} seed={seed} />
      </g>
    </g>
  );
};
/** a seat that is kept free: a dotted gold frame with a little card in it */
export const Saved: React.FC<{t: number; x: number; y: number; s?: number; o?: number; name: string; pulse?: number; glow?: number}> = ({t, x, y, s = 1, o = 1, name, pulse = 0, glow = 0}) => {
  if (o <= 0) return null;
  const k = 1 + pulse * 0.05 * sn(t, 0.9);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`} opacity={cl(o)}>
      {glow > 0 && <rect x={-100} y={-82} width={200} height={164} rx={30} fill="#fff3a0" opacity={glow * 0.85} />}
      <rect x={-80} y={-62} width={160} height={124} rx={14} fill="#fff8e4" fillOpacity={0.55} stroke="#c8902a" strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-t * 18} />
      <text y={16} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={60} fill="#c8902a" opacity={0.75}>
        ?
      </text>
      <text y={52} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={22} fill={PLUM}>
        {name}
      </text>
    </g>
  );
};

/** a folded place card standing on a table, seen from the front. flip: 0 shows the gold back, 1 the guest's name */
export const TentCard: React.FC<{t: number; x: number; y: number; s?: number; sym?: string; flip?: number; feel?: Feel; look?: number; text?: string; sub?: string; o?: number; seed?: number; wob?: number}> = ({
  t, x, y, s = 1, sym = '', flip = 1, feel = 'none', look = 0, text, sub, o = 1, seed = 0, wob = 0,
}) => {
  if (o <= 0 || s <= 0) return null;
  const k = Math.cos(flip * Math.PI),
    front = k < 0,
    W = 170,
    H = 150,
    faced = front && feel !== 'none' && !sub; // a card with a number on it has no room for a face
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${wob})`} opacity={cl(o)}>
      <ellipse cx={8} cy={2} rx={W * 0.56} ry={12} fill="#4a2a10" opacity={0.25} />
      <g transform={`scale(${Math.max(0.04, Math.abs(k))} 1)`}>
        <path d={`M${-W / 2} 0L${-W / 2 + 8} ${-H}H${W / 2 - 8}L${W / 2} 0Z`} fill={front ? 'url(#eIvory)' : 'url(#ePlum)'} stroke={front ? '#b07a26' : '#4a1230'} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M${-W / 2 + 14} -10L${-W / 2 + 20} ${-H + 10}H${W / 2 - 20}L${W / 2 - 14} -10Z`} fill="none" stroke={front ? '#d9a93c' : GOLD} strokeWidth={2.5} />
        {!front && (
          <g>
            <circle cy={-H / 2} r={30} fill="none" stroke={GOLD} strokeWidth={4} />
            <text y={-H / 2 + 14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={40} fill={GOLD}>
              M
            </text>
          </g>
        )}
        {front && (
          <g>
            <text y={text ? -H / 2 + 4 : faced ? -76 : -H / 2 + 22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={text ? (text.length <= 3 ? 58 : 36) : sym.length > 2 ? 44 : 62} fill={NAVY}>
              {text ?? sym}
            </text>
            {sub && (
              <text y={-22} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={PLUM}>
                {sub}
              </text>
            )}
          </g>
        )}
      </g>
      {faced && <CardFace t={t} feel={feel} x={0} y={-42} r={24} look={look} seed={seed} />}
    </g>
  );
};

/** a gilded chair with a plum velvet seat, seen from the front; x,y = the middle of the floor under it */
export const Chair: React.FC<{x: number; y: number; s?: number; back?: boolean; glow?: number; o?: number}> = ({x, y, s = 1, back: fromBack, glow = 0, o = 1}) => {
  if (o <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" opacity={cl(o)}>
      <ellipse cx={14} cy={0} rx={130} ry={18} fill="#4a2a10" opacity={0.25} />
      {glow > 0 && <ellipse cy={-200} rx={180} ry={240} fill="url(#eSpot)" opacity={glow} />}
      {/* back legs */}
      <path d="M-78 -150L-84 0M78 -150L84 0" stroke="#8a5a14" strokeWidth={14} strokeLinecap="round" />
      {/* back */}
      <path d="M-74 -150Q-92 -330 0 -360Q92 -330 74 -150Z" fill="url(#eGold)" stroke={INK} strokeWidth={5} />
      <path d="M-56 -168Q-70 -312 0 -334Q70 -312 56 -168Z" fill={fromBack ? 'url(#eGold)' : 'url(#ePlum)'} stroke="#8a5a14" strokeWidth={3} />
      {!fromBack && <path d="M-34 -300Q0 -320 30 -296" stroke="#e890b8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />}
      <circle cy={-364} r={12} fill="url(#eGold)" stroke={INK} strokeWidth={3} />
      {/* seat */}
      <path d="M-104 -150Q-110 -122 -96 -104H96Q110 -122 104 -150Q0 -170 -104 -150Z" fill="url(#ePlum)" stroke={INK} strokeWidth={5} />
      <path d="M-100 -104H100L96 -88H-96Z" fill="url(#eGoldH)" stroke={INK} strokeWidth={4} />
      {/* front legs */}
      <path d="M-90 -90Q-104 -40 -82 0M90 -90Q104 -40 82 0" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />
      <path d="M-90 -90Q-104 -40 -82 0M90 -90Q104 -40 82 0" stroke="url(#eGold)" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M-70 -146Q0 -160 70 -146" stroke="#e890b8" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
    </g>
  );
};

/** a long table covered by the ivory cloth, seen from the front: the top edge is at y, it runs from x0 to x1 */
export const ClothFront: React.FC<{x0: number; x1: number; y: number; h?: number}> = ({x0, x1, y, h = 420}) => (
  <g strokeLinejoin="round">
    <path d={`M${x0} ${y}H${x1}V${y + h}H${x0}Z`} fill="url(#eCloth)" stroke="#c9a46a" strokeWidth={4} />
    {[...Array(Math.ceil((x1 - x0) / 120))].map((_, i) => (
      <path key={i} d={`M${x0 + 60 + i * 120} ${y + 30}Q${x0 + 70 + i * 120} ${y + h * 0.5} ${x0 + 54 + i * 120} ${y + h}`} stroke="#e8d6b4" strokeWidth={10} fill="none" opacity={0.7} />
    ))}
    <rect x={x0} y={y + 26} width={x1 - x0} height={16} fill="url(#eGoldH)" />
    <path d={`M${x0} ${y + 46}H${x1}`} stroke="#c8902a" strokeWidth={3} strokeDasharray="3 9" />
    <rect x={x0} y={y - 6} width={x1 - x0} height={12} rx={6} fill="#fffdf5" />
    {/* velvet swags with gold tassels along the front */}
    {[...Array(Math.ceil((x1 - x0) / 300))].map((_, i) => {
      const a = x0 + i * 300;
      return (
        <g key={'s' + i}>
          <path d={`M${a} ${y + 40}Q${a + 150} ${y + 190} ${a + 300} ${y + 40}Q${a + 150} ${y + 130} ${a} ${y + 40}Z`} fill="url(#ePlum)" stroke={INK} strokeWidth={4} />
          <path d={`M${a + 40} ${y + 70}Q${a + 150} ${y + 150} ${a + 260} ${y + 70}`} stroke="#e890b8" strokeWidth={5} fill="none" opacity={0.6} />
          <path d={`M${a} ${y + 40}v70`} stroke="#a8701a" strokeWidth={5} />
          <path d={`M${a - 16} ${y + 150}L${a} ${y + 104}L${a + 16} ${y + 150}Z`} fill="url(#eGold)" stroke={INK} strokeWidth={3} />
          <circle cx={a} cy={y + 46} r={14} fill="url(#eGold)" stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
  </g>
);

/** a brass balance; tilt > 0 lowers the left pan. children: [left, right] drawn on the pans */
export const Balance: React.FC<{t: number; x: number; y: number; s?: number; tilt: number; mood?: Mood; left?: any; right?: any; lx?: number}> = ({t, x, y, s = 1, tilt, mood = 'calm', left, right, lx = 0}) => {
  const a = tilt * 12,
    g = (a * Math.PI) / 180,
    L = 230,
    pl: [number, number] = [-Math.cos(g) * L, Math.sin(g) * L],
    pr2: [number, number] = [Math.cos(g) * L, -Math.sin(g) * L];
  const pan = (p: [number, number], kid: any) => (
    <g transform={`translate(${p[0]} ${p[1] - 330})`}>
      <path d="M0 0L-80 150M0 0L80 150" stroke="#8a5a14" strokeWidth={4} />
      <path d="M-104 150Q0 200 104 150Z" fill="url(#eGold)" stroke={INK} strokeWidth={5} />
      <g transform="translate(0 150)">{kid}</g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cx={10} cy={4} rx={170} ry={20} fill="#4a2a10" opacity={0.25} />
      <path d="M-120 0Q-110 -40 -40 -46H40Q110 -40 120 0Z" fill="url(#eGold)" stroke={INK} strokeWidth={5} />
      <rect x={-16} y={-330} width={32} height={290} fill="url(#eGoldH)" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 -330) rotate(${-a})`}>
        <rect x={-L - 10} y={-12} width={2 * L + 20} height={24} rx={12} fill="url(#eGold)" stroke={INK} strokeWidth={5} />
      </g>
      <circle cy={-330} r={44} fill="url(#eGold)" stroke={INK} strokeWidth={5} />
      <g transform="translate(0 -332)">
        <Face t={t} r={70} mood={mood} skin="#f4cf62" ink={INK} lx={lx} seed={4} />
      </g>
      {pan(pl, left)}
      {pan(pr2, right)}
    </g>
  );
};

/** a brass density scale: the needle shows val (0 to 10 g/cm³). mark = the golden notch for a prediction */
export const Gauge: React.FC<{t: number; x: number; y: number; s?: number; val: number; mark?: number; hit?: number; shake?: number}> = ({t, x, y, s = 1, val, mark, hit = 0, shake = 0}) => {
  const ang = (v: number) => -120 + (v / 10) * 240,
    R = 150;
  const tick = (v: number, l: number, w: number, c = INK) => {
    const g = ((ang(v) - 90) * Math.PI) / 180;
    return <path key={v} d={`M${Math.cos(g) * (R - l)} ${Math.sin(g) * (R - l)}L${Math.cos(g) * (R - 8)} ${Math.sin(g) * (R - 8)}`} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  };
  const jit = shake * Math.sin(t * 40) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <ellipse cx={14} cy={R + 70} rx={150} ry={18} fill="#4a2a10" opacity={0.25} />
      <path d={`M-70 ${R - 10}L-110 ${R + 70}H110L70 ${R - 10}Z`} fill="url(#eWood)" stroke={INK} strokeWidth={5} />
      <circle r={R + 22} fill="url(#eGold)" stroke={INK} strokeWidth={6} />
      <circle r={R} fill="#fffaf0" stroke="#a8701a" strokeWidth={4} />
      {hit > 0 && <circle r={R} fill="#ffe680" opacity={hit * 0.6} />}
      {[...Array(21)].map((_, i) => tick(i / 2, i % 2 ? 14 : 26, i % 2 ? 3 : 5))}
      {[0, 2, 4, 6, 8, 10].map((v) => {
        const g = ((ang(v) - 90) * Math.PI) / 180;
        return (
          <text key={v} x={Math.cos(g) * (R - 50)} y={Math.sin(g) * (R - 50) + 12} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={32} fill={NAVY}>
            {v}
          </text>
        );
      })}
      {mark !== undefined && (
        <g transform={`rotate(${ang(mark)})`}>
          <path d={`M0 ${-R - 4}l-14 -30h28Z`} fill={GOLD} stroke={INK} strokeWidth={4} />
        </g>
      )}
      <g transform={`rotate(${ang(val) + jit})`}>
        <path d={`M-8 20L0 ${-R + 18}L8 20Z`} fill={ROSE} stroke={INK} strokeWidth={4} />
      </g>
      <circle r={16} fill="url(#eGold)" stroke={INK} strokeWidth={4} />
      <text y={R * 0.62} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={24} fill="#8a5a1a">
        g/cm³
      </text>
    </g>
  );
};

/** a letter: 0 = sealed envelope, 1 = open page */
export const Letter: React.FC<{x: number; y: number; s?: number; open: number; rot?: number; children?: any}> = ({x, y, s = 1, open, rot = 0, children}) => {
  const q = cl(open);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round">
      {q < 0.5 ? (
        <g transform={`scale(1 ${1 - q * 1.6})`}>
          <rect x={-160} y={-100} width={320} height={200} rx={10} fill="url(#eIvory)" stroke="#a8701a" strokeWidth={5} />
          <path d="M-160 -100L0 20L160 -100" fill="none" stroke="#a8701a" strokeWidth={4} />
          <circle cy={20} r={30} fill="#b8243a" stroke="#6a1020" strokeWidth={4} />
          <text y={32} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={30} fill="#ffd0d0">
            M
          </text>
        </g>
      ) : (
        <g transform={`scale(${mix(0.6, 1, (q - 0.5) * 2)})`}>
          <rect x={-200} y={-250} width={400} height={500} rx={10} fill="#4a2a10" opacity={0.2} transform="translate(12 16)" />
          <rect x={-200} y={-250} width={400} height={500} rx={10} fill="url(#eIvory)" stroke="#a8701a" strokeWidth={5} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} d={`M-150 ${-150 + i * 46}H${110 - (i % 3) * 40}`} stroke="#c9b28a" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
          ))}
          {children}
        </g>
      )}
    </g>
  );
};

/** a bead of gallium: melt 0 = a round bead, 1 = a puddle */
export const Bead: React.FC<{t: number; x: number; y: number; r: number; melt: number}> = ({t, x, y, r, melt}) => {
  const m = cl(melt),
    w = r * (1 + m * 1.5),
    h = r * (1 - m * 0.7);
  return (
    <g transform={`translate(${x} ${y})`}>
      <Glow x={0} y={-h * 0.6} r={r * 3} c="#e8f4ff" o={0.6} />
      <ellipse cx={0} cy={0} rx={w * 1.05} ry={r * 0.18} fill="#3a4a5a" opacity={0.3} />
      <path d={`M${-w} 0Q${-w} ${-h * 1.3} 0 ${-h * 1.9}Q${w} ${-h * 1.3} ${w} 0Q0 ${r * 0.12} ${-w} 0Z`} fill="url(#eSilver)" stroke="#4a5868" strokeWidth={r * 0.05} />
      <ellipse cx={-w * 0.35} cy={-h * 1.2} rx={w * 0.22} ry={h * 0.28} fill="#fff" opacity={0.9} transform={`rotate(-30 ${-w * 0.35} ${-h * 1.2})`} />
      <path d={`M${w * 0.5} ${-h * 0.35}Q${w * 0.7} ${-h * 0.7} ${w * 0.45} ${-h * 1.05}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" opacity={0.6} strokeLinecap="round" />
      {m > 0.05 &&
        [0, 1].map((i) => {
          const q = (t * 0.6 + i * 0.5) % 1;
          return <ellipse key={i} cx={(i ? 1 : -1) * w * (0.7 + 0.25 * q)} cy={r * 0.05} rx={r * 0.12 * (1 - q)} ry={r * 0.06} fill="#c8d4e0" opacity={m * (1 - q)} />;
        })}
    </g>
  );
};

/** a little flame (for the guest who bursts into flames) */
export const Flame: React.FC<{t: number; x: number; y: number; s?: number; o?: number}> = ({t, x, y, s = 1, o = 1}) => {
  if (o <= 0 || s <= 0) return null;
  const f = 1 + 0.12 * Math.sin(t * 23) + 0.06 * Math.sin(t * 37);
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * f})`} opacity={cl(o)}>
      <Glow x={0} y={-40} r={110} c="#ffb040" o={0.7} />
      <path d={`M0 0Q-46 -10 -40 -60Q-34 -96 ${-6 + sn(t, 0.3) * 8} -140Q8 -96 30 -86Q48 -50 40 -24Q30 0 0 0Z`} fill="#ff7a1a" stroke="#c0400a" strokeWidth={4} strokeLinejoin="round" />
      <path d={`M0 -6Q-24 -14 -20 -46Q-14 -70 ${2 + sn(t, 0.25) * 6} -96Q14 -64 22 -50Q28 -26 0 -6Z`} fill="#ffd23a" />
      <path d="M0 -12Q-10 -20 -8 -36Q-4 -48 4 -58Q8 -40 10 -30Q12 -16 0 -12Z" fill="#fff6c0" />
    </g>
  );
};
/** a curl of yellow-green gas */
export const Wisp: React.FC<{t: number; x: number; y: number; s?: number; o?: number; a: number}> = ({t, x, y, s = 1, o = 1, a}) => {
  const d = t - a;
  if (d < 0 || o <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={cl(o)}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const q = cl(d * 0.9 - i * 0.12),
          yy = -q * 220 - i * 10,
          xx = Math.sin(q * 5 + i) * 40 + q * 60;
        return <circle key={i} cx={xx} cy={yy} r={18 + q * 34} fill={i % 2 ? '#c8e86a' : '#a8d850'} opacity={0.55 * (1 - q * 0.6) * (q > 0 ? 1 : 0)} />;
      })}
      <path d={`M0 0Q${-30 + sn(t, 1.2) * 10} -60 10 -110T${20 + sn(t, 1.5) * 20} -230`} stroke="#9ccc40" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7 * cl(d * 2)} strokeDasharray="400" strokeDashoffset={400 * (1 - cl(d * 1.5))} />
    </g>
  );
};
/** a glass of water that can tremble */
export const Glass: React.FC<{t: number; x: number; y: number; s?: number; shake?: number}> = ({t, x, y, s = 1, shake = 0}) => (
  <g transform={`translate(${x + Math.sin(t * 50) * shake * 4} ${y}) rotate(${Math.sin(t * 43) * shake * 4}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={2} rx={38} ry={7} fill="#4a2a10" opacity={0.2} />
    <path d="M-34 -150L-26 0H26L34 -150Z" fill="url(#eGlass)" stroke="#7aa8c8" strokeWidth={4} />
    <path d={`M-31 ${-100 + Math.sin(t * 30) * shake * 6}L-27 -4H27L31 ${-100 - Math.sin(t * 30) * shake * 6}Z`} fill="#8fd0f0" opacity={0.55} />
    <path d="M-22 -136L-18 -20" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
  </g>
);
/** a candle on a gold stick, which can lean away */
export const Candle: React.FC<{t: number; x: number; y: number; s?: number; lean?: number}> = ({t, x, y, s = 1, lean = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean * 22})`} strokeLinejoin="round">
    <path d="M-40 0Q-30 -22 0 -26Q30 -22 40 0Z" fill="url(#eGold)" stroke={INK} strokeWidth={4} />
    <rect x={-8} y={-90} width={16} height={68} fill="url(#eGoldH)" stroke={INK} strokeWidth={3} />
    <rect x={-14} y={-260} width={28} height={172} rx={6} fill="#fffaf0" stroke="#c9b28a" strokeWidth={3} />
    <g transform={`translate(0 -262) rotate(${lean * 18 + sn(t, 0.7) * 4})`}>
      <Glow x={0} y={-22} r={70} c="#ffd070" o={0.8} />
      <path d="M0 0Q-12 -16 0 -46Q12 -16 0 0Z" fill="#ffb030" />
      <path d="M0 -4Q-5 -14 0 -28Q5 -14 0 -4Z" fill="#fff6c0" />
    </g>
  </g>
);

/** a top hat; tip lifts it as if in greeting, bow tips it forward */
export const TopHat: React.FC<{x: number; y: number; s?: number; tip?: number; c?: string}> = ({x, y, s = 1, tip = 0, c = '#2a2438'}) => (
  <g transform={`translate(${x} ${y - tip * 60}) rotate(${-tip * 18}) scale(${s})`} strokeLinejoin="round">
    <path d="M-60 -4Q-56 -120 -50 -170H50Q56 -120 60 -4Z" fill={c} stroke="#100c18" strokeWidth={5} />
    <rect x={-58} y={-46} width={116} height={20} fill={PLUM} />
    <path d="M-104 0Q-96 -22 -58 -16H58Q96 -22 104 0Q60 14 0 14Q-60 14 -104 0Z" fill={c} stroke="#100c18" strokeWidth={5} />
    <path d="M-36 -160Q-40 -110 -40 -60" stroke="#6a6080" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** a polite gentleman of science with nobody inside: a top hat, spectacles, a moustache and a smile, floating where a man would be.
 *  x,y = the brim of the hat. grin 0 = a polite little smile, 1 = a big open laugh */
export const Gent: React.FC<{t: number; x: number; y: number; s?: number; tip?: number; c?: string; grin?: number; hat?: boolean; seed?: number; look?: number}> = ({
  t, x, y, s = 1, tip = 0, c = '#2a2438', grin = 0, hat = true, seed = 0, look = 0,
}) => {
  const shut = grin > 0.5 ? 1 : blink(t, seed);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={250} rx={80} ry={12} fill="#3a4a6a" opacity={0.18} />
      {/* spectacles */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <circle cx={d * 32} cy={58} r={24} fill="#ffffff" fillOpacity={0.55} stroke="#8a5a14" strokeWidth={6} />
          {shut > 0.5 ? (
            <path d={`M${d * 32 - 12} 60q12 -12 24 0`} stroke={INK} strokeWidth={6} fill="none" />
          ) : (
            <circle cx={d * 32 + look * 6} cy={60} r={8} fill={INK} />
          )}
          <path d={`M${d * 56} 52l${d * 22} -8`} stroke="#8a5a14" strokeWidth={5} />
        </g>
      ))}
      <path d="M-8 56q8 -8 16 0" stroke="#8a5a14" strokeWidth={5} fill="none" />
      {/* moustache */}
      <path d="M0 104Q-22 88 -46 100Q-66 110 -78 96Q-70 124 -40 120Q-16 118 0 110Q16 118 40 120Q70 124 78 96Q66 110 46 100Q22 88 0 104Z" fill="#3a2418" stroke={INK} strokeWidth={4} />
      {/* the mouth: polite, or laughing */}
      {grin > 0.5 ? (
        <path d="M-34 128Q0 128 34 128Q30 176 0 178Q-30 176 -34 128Z" fill="#8a2a3a" stroke={INK} strokeWidth={5} />
      ) : (
        <path d="M-18 132q18 12 36 0" stroke={INK} strokeWidth={6} fill="none" />
      )}
      {/* a bow tie, so that he has a neck */}
      <path d="M0 214L-40 196V232ZM0 214L40 196V232Z" fill={PLUM} stroke={INK} strokeWidth={4} />
      <circle cy={214} r={9} fill={PLUM} stroke={INK} strokeWidth={4} />
      {hat && <TopHat x={0} y={0} s={1} tip={tip} c={c} />}
    </g>
  );
};

/** a little thermometer; level 0..1 */
export const Thermo: React.FC<{x: number; y: number; s?: number; level: number}> = ({x, y, s = 1, level}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-18} y={-200} width={36} height={200} rx={18} fill="#fffaf0" stroke={INK} strokeWidth={5} />
    <circle cy={10} r={32} fill="#e8384a" stroke={INK} strokeWidth={5} />
    <rect x={-8} y={-190 * level - 4} width={16} height={190 * level + 10} rx={8} fill="#e8384a" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M18 ${-30 - i * 36}h14`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
    ))}
    <ellipse cx={-6} cy={-120} rx={5} ry={50} fill="#fff" opacity={0.7} />
  </g>
);

/** argon: a shy little bubble of gas that ignores everyone */
export const Argon: React.FC<{t: number; x: number; y: number; r?: number; look?: number; mood?: Mood; o?: number; label?: boolean}> = ({t, x, y, r = 60, look = 0, mood = 'calm', o = 1, label = true}) => {
  if (o <= 0) return null;
  return (
    <g transform={`translate(${x} ${y})`} opacity={cl(o)}>
      <Glow x={0} y={0} r={r * 2.6} c="#e6d8ff" o={0.85} />
      <circle r={r} fill="url(#eAir)" stroke="#6a4cc0" strokeWidth={r * 0.06} />
      <ellipse cx={-r * 0.35} cy={-r * 0.45} rx={r * 0.25} ry={r * 0.14} fill="#fff" opacity={0.85} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.45})`} />
      <g transform={`translate(0 ${r * 0.12})`}>
        <Face t={t} r={r * 1.3} mood={mood} skin="#d8c8ff" ink="#3a2470" lx={look} seed={7} />
      </g>
      {label && (
        <text y={-r * 1.25} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={r * 0.7} fill="#5a3cb0">
          Ar
        </text>
      )}
    </g>
  );
};

/** a high writing desk with a slanted top; the writing surface is at x,y */
export const Lectern: React.FC<{x: number; y: number; s?: number; children?: any}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cx={20} cy={520} rx={190} ry={22} fill="#4a2a10" opacity={0.3} />
    <path d="M-40 40L-60 500H60L40 40Z" fill="url(#eWood)" stroke={INK} strokeWidth={5} />
    <path d="M-150 520Q-140 490 -60 486H60Q140 490 150 520Z" fill="url(#eWood)" stroke={INK} strokeWidth={5} />
    <path d="M-34 120H34M-40 200H40" stroke="#e8b070" strokeWidth={4} opacity={0.6} />
    <path d="M-210 -30L200 -70L214 30L-196 60Z" fill="url(#eWood)" stroke={INK} strokeWidth={5} />
    <path d="M-196 60L214 30L214 46L-196 76Z" fill="#5a2e10" stroke={INK} strokeWidth={4} />
    <path d="M-180 -16L180 -52" stroke="#f0c080" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
    {children}
  </g>
);
/** a book, open or shut, with a word on its cover */
export const Book: React.FC<{x: number; y: number; s?: number; c: string; word: string; sub?: string; rot?: number}> = ({x, y, s = 1, c, word, sub, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round">
    <rect x={-104} y={-68} width={220} height={150} rx={8} fill="#4a2a10" opacity={0.25} />
    <rect x={-110} y={-76} width={220} height={150} rx={8} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={-110} y={-76} width={24} height={150} rx={4} fill="#000" opacity={0.2} />
    <rect x={-74} y={-60} width={170} height={118} rx={6} fill="none" stroke={GOLD} strokeWidth={3} />
    <text x={12} y={sub ? -6 : 14} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={word.length > 7 ? 26 : 34} fill="#fff2c0">
      {word}
    </text>
    {sub && (
      <text x={12} y={34} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={24} fill="#fff2c0">
        {sub}
      </text>
    )}
  </g>
);

/** a ribbon in the colours of the French flag */
export const Tricolour: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sn(t, 2.2) * 4})`} strokeLinejoin="round">
    <path d="M0 0V-200" stroke="#8a5a14" strokeWidth={8} strokeLinecap="round" />
    {['#2a4aa8', '#ffffff', '#d8283a'].map((c, i) => (
      <path key={i} d={`M${i * 44} -196Q${i * 44 + 22} ${-186 + sn(t, 0.8, i * 0.15) * 10} ${(i + 1) * 44} -196V-110Q${i * 44 + 22} ${-100 + sn(t, 0.8, i * 0.15 + 0.1) * 10} ${i * 44} -110Z`} fill={c} stroke={INK} strokeWidth={3} />
    ))}
  </g>
);

/** a postmark stamp */
export const Stamp: React.FC<{x: number; y: number; s?: number; c?: string; top: string; mid: string; rot?: number; o?: number}> = ({x, y, s = 1, c = '#2a5aa8', top, mid, rot = -8, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={cl(o)}>
    <circle r={110} fill="#fffaf0" fillOpacity={0.94} stroke={c} strokeWidth={8} />
    <circle r={86} fill="none" stroke={c} strokeWidth={4} />
    <text y={-34} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={top.length > 8 ? 22 : 32} fill={c}>
      {top}
    </text>
    <text y={38} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={58} fill={c}>
      {mid}
    </text>
    {[-1, 1].map((d) => (
      <path key={d} d={`M${d * 130} -20Q${d * 180} -6 ${d * 230} -20M${d * 130} 6Q${d * 180} 20 ${d * 230} 6M${d * 130} 32Q${d * 180} 46 ${d * 230} 32`} stroke={c} strokeWidth={6} fill="none" />
    ))}
  </g>
);

/* ---------- the modern table, all 118 chairs ---------- */
const SYMS =
  'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
/** column (0-17) and row (0-6, then 8 and 9 for the two separate rows) of element z in the modern table */
export const seat = (z: number): [number, number] => {
  if (z === 1) return [0, 0];
  if (z === 2) return [17, 0];
  const per = [[3, 10], [11, 18], [19, 36], [37, 54], [55, 86], [87, 118]];
  for (let p = 0; p < per.length; p++) {
    const [a, b] = per[p];
    if (z < a || z > b) continue;
    const i = z - a,
      row = p + 1;
    if (b - a + 1 === 8) return [i < 2 ? i : i + 10, row];
    if (b - a + 1 === 18) return [i, row];
    // 32-wide rows: 57-71 and 89-103 sit in the separate rows below
    if (i < 2) return [i, row];
    if (i <= 16) return [i + 1, row === 5 ? 8 : 9];
    return [i - 14, row];
  }
  return [0, 0];
};
export const symOf = (z: number) => SYMS[z - 1];
/** the wall of chairs: cell = size of one seat; taken(z) 0..1 how far each guest has sat down; hi = the guest to light up */
export const WallTable: React.FC<{t: number; x: number; y: number; cell: number; taken: (z: number) => number; hi?: number; hiGlow?: number}> = ({t, x, y, cell, taken, hi = 0, hiGlow = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    {[...Array(118)].map((_, k) => {
      const z = k + 1,
        [c, r] = seat(z),
        cx = c * cell,
        cy = (r > 7 ? r - 0.6 : r) * cell * 1.18,
        q = cl(taken(z)),
        h = z === hi;
      const block = z === 1 || z === 2 ? 0 : [3, 4, 11, 12, 19, 20, 37, 38, 55, 56, 87, 88].includes(z) ? 1 : r > 7 ? 4 : c >= 12 ? 3 : c >= 2 ? 2 : 1;
      const col = ['#cfe6ff', '#ffc9b8', '#ffe6a0', '#c8ecd8', '#e6d0ff'][block];
      return (
        <g key={z} transform={`translate(${cx} ${cy})`}>
          <path d={`M${cell * 0.12} ${cell * 0.5}Q${cell * 0.1} ${cell * 0.05} ${cell * 0.5} ${cell * 0.02}Q${cell * 0.9} ${cell * 0.05} ${cell * 0.88} ${cell * 0.5}Z`} fill="url(#eGold)" stroke="#7a4a10" strokeWidth={cell * 0.03} />
          <rect x={cell * 0.06} y={cell * 0.48} width={cell * 0.88} height={cell * 0.2} rx={cell * 0.06} fill="url(#ePlum)" stroke="#5a1a3a" strokeWidth={cell * 0.025} />
          <path d={`M${cell * 0.14} ${cell * 0.66}V${cell * 0.92}M${cell * 0.86} ${cell * 0.66}V${cell * 0.92}`} stroke="#a8701a" strokeWidth={cell * 0.06} strokeLinecap="round" />
          {q > 0 && (
            <g transform={`translate(${cell * 0.5} ${cell * 0.4}) scale(${pr(q, 0, 1, back)})`}>
              <rect x={-cell * 0.4} y={-cell * 0.3} width={cell * 0.8} height={cell * 0.5} rx={cell * 0.08} fill={h ? GOLD : col} stroke={h ? '#8a5a10' : '#6a5a7a'} strokeWidth={cell * 0.03} />
              <text y={cell * 0.1} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={cell * (symOf(z).length > 1 ? 0.3 : 0.36)} fill={NAVY}>
                {symOf(z)}
              </text>
            </g>
          )}
          {h && hiGlow > 0 && <rect x={-cell * 0.1} y={-cell * 0.1} width={cell * 1.2} height={cell * 1.2} rx={cell * 0.2} fill="none" stroke={GOLD} strokeWidth={cell * 0.08} opacity={hiGlow * (0.7 + 0.3 * sn(t, 0.8))} />}
        </g>
      );
    })}
  </g>
);

/** sunbeams through a window, slowly breathing */
export const Beams: React.FC<{t: number; x: number; y: number; n?: number; a?: number; o?: number; len?: number; w?: number}> = ({t, x, y, n = 4, a = 30, o = 0.25, len = 1400, w = 90}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {[...Array(n)].map((_, i) => {
      const g = ((a + i * 7) * Math.PI) / 180,
        dx = Math.cos(g) * len,
        dy = Math.sin(g) * len,
        x0 = x + i * 170,
        ww = w * (0.7 + 0.6 * rnd(i));
      return <polygon key={i} points={`${x0},${y} ${x0 + ww},${y} ${x0 + ww * 2.2 + dx},${y + dy} ${x0 + dx},${y + dy}`} fill="#fff2c0" opacity={o * (0.6 + 0.4 * sn(t, 4 + i, rnd(i * 3)))} />;
    })}
  </g>
);

/** gold dust that twinkles where something good just happened */
export const Glints: React.FC<{t: number; a: number; x: number; y: number; r?: number; n?: number}> = ({t, a, x, y, r = 120, n = 8}) => {
  const d = t - a;
  if (d < 0 || d > 1.6) return null;
  return (
    <g>
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * Math.PI * 2 + rnd(i),
          q = eo(cl(d / 1.2));
        return <Spark key={i} x={x + Math.cos(g) * r * q} y={y + Math.sin(g) * r * q * 0.8} r={(16 + 14 * rnd(i * 3)) * Math.sin(cl(d / 1.6) * Math.PI)} c={i % 2 ? '#fff6c0' : GOLD} />;
      })}
    </g>
  );
};

/** a speech bubble with a few words */
export const Bubble: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; tail?: [number, number]; children: string; c?: string}> = ({t, a, b = 1e9, x, y, s = 44, tail = [-60, 90], children, c = '#fffdf6'}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.3, back) * (1 - pr(t, b - 0.2, b));
  const w = children.length * s * 0.62 + s * 1.4,
    h = s * 1.9;
  return (
    <g transform={`translate(${x} ${y + sn(t, 2.4) * 3}) scale(${p})`} strokeLinejoin="round">
      <path d={`M${-20} ${h / 2 - 4}L${tail[0]} ${tail[1]}L${24} ${h / 2 - 4}Z`} fill={c} stroke={INK} strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={c} stroke={INK} strokeWidth={5} />
      <rect x={-22} y={h / 2 - 12} width={44} height={12} fill={c} />
      <text y={s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={NAVY}>
        {children}
      </text>
    </g>
  );
};

/** the name of a person, small, on a gold ribbon */
export const Ribbon: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; children: string; sub?: string}> = ({t, a, b = 1e9, x, y, s = 40, children, sub}) => {
  if (t < a || t > b) return null;
  const p = pr(t, a, a + 0.4, back) * (1 - pr(t, b - 0.2, b)),
    w = children.length * s * 0.6 + s * 1.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`} strokeLinejoin="round">
      <path d={`M${-w / 2 - 40} ${-s * 0.6}L${-w / 2} ${-s * 0.9}V${s * 0.9}L${-w / 2 - 40} ${s * 0.6}L${-w / 2 - 22} 0Z`} fill="#a8701a" />
      <path d={`M${w / 2 + 40} ${-s * 0.6}L${w / 2} ${-s * 0.9}V${s * 0.9}L${w / 2 + 40} ${s * 0.6}L${w / 2 + 22} 0Z`} fill="#a8701a" />
      <rect x={-w / 2} y={-s * 0.9} width={w} height={s * 1.8} rx={6} fill="url(#eGold)" stroke={INK} strokeWidth={4} />
      <text y={s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill="#3a2008">
        {children}
      </text>
      {sub && (
        <text y={s * 2.05} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s * 0.85} fill="#fffaf0" stroke={INK} strokeWidth={s * 0.14} paintOrder="stroke">
          {sub}
        </text>
      )}
    </g>
  );
};
export {mixc};
