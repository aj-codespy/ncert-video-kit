// The cast and props of this film. The girl, the seller and the places are painted (pictures.json); everything else is drawn here so it can act.
import React from 'react';
import {Eye, Laugh, Pic, back, blink, cl, fontFamily, hOf, mix, mixc, pr, rnd, sc, sn, type P} from '@kit';

export const INKY = '#1b1c36', // outline of the painted people, used on people and things
  RIND = '#7d3410'; // warm outline of everything mango
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const lin = (x: number) => x;

/** colours that shade the round things; put one <Paint/> in every scene */
const G: React.FC<{id: string; s: [number, string, number?][]; r?: boolean; h?: boolean}> = ({id, s, r, h}) => {
  const stops = s.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />);
  return r ? (
    <radialGradient id={id} cx=".36" cy=".28" r=".85">
      {stops}
    </radialGradient>
  ) : (
    <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>
      {stops}
    </linearGradient>
  );
};
const BODY = 'M-8 -104C46 -116 92 -72 95 -10C98 50 66 104 16 113C-40 120 -86 78 -92 14C-97 -50 -58 -96 -8 -104Z';
export const Paint: React.FC = () => (
  <defs>
    <G id="gMango" r s={[[0, '#fff3a6'], [0.32, '#ffd33d'], [0.68, '#fdae1c'], [1, '#f0801a']]} />
    <radialGradient id="gBlush" cx=".8" cy=".1" r=".75">
      <stop offset="0" stopColor="#f2473a" stopOpacity=".95" />
      <stop offset=".45" stopColor="#f7693a" stopOpacity=".55" />
      <stop offset="1" stopColor="#f7693a" stopOpacity="0" />
    </radialGradient>
    <G id="gGreen" r s={[[0, '#eaf7a0'], [0.45, '#a9d653'], [1, '#5f9f3a']]} />
    <G id="gLeaf" h s={[[0, '#8fd05a'], [1, '#3f8d3c']]} />
    <G id="gWood" s={[[0, '#f2cf97'], [1, '#d9a25d']]} />
    <G id="gWood2" s={[[0, '#e2b273'], [1, '#c28a48']]} />
    <G id="gCream" s={[[0, '#ffffff'], [1, '#ffeecb']]} />
    <G id="gWhite" s={[[0, '#ffffff'], [1, '#dfe8f4']]} />
    <G id="gGold" r s={[[0, '#fffbd0'], [0.45, '#ffd84a'], [1, '#e39a12']]} />
    <G id="gSun" r s={[[0, '#fffbd6'], [0.5, '#ffe05a'], [1, '#ffb52e']]} />
    <G id="gMelon" r s={[[0, '#d6f2a0'], [0.5, '#86c95c'], [1, '#3f9150']]} />
    <G id="gVelvet" s={[[0, '#ff8fb0'], [1, '#e2487c']]} />
    <G id="gCloud" r s={[[0, '#ffffff'], [0.6, '#f6fbff'], [1, '#cfe4f7']]} />
    <G id="gStraw" r s={[[0, '#fff3c4'], [0.6, '#f6d27f'], [1, '#dda94e']]} />
    <G id="gSteel" s={[[0, '#ffffff'], [0.5, '#c7d5e2'], [1, '#93a6ba']]} />
    <G id="gRoad" s={[[0, '#ffffff'], [1, '#ffffff', 0]]} />
    <g id="mini">
      <path d={BODY} fill="url(#gMango)" />
      <path d={BODY} fill="url(#gBlush)" />
      <path d={BODY} fill="none" stroke={RIND} strokeWidth={8} />
      <ellipse cx={-42} cy={-48} rx={15} ry={27} fill="#fff" opacity=".8" transform="rotate(28 -42 -48)" />
      <path d="M-8 -104l-3 -16" stroke={RIND} strokeWidth={11} strokeLinecap="round" />
    </g>
    <g id="miniF">
      <use href="#mini" />
      {[-26, 26].map((d) => (
        <g key={d}>
          <ellipse cx={d} cy={2} rx={12} ry={15} fill={INKY} />
          <circle cx={d + 4} cy={-4} r={5} fill="#fff" />
          <ellipse cx={d * 2} cy={28} rx={12} ry={7} fill="#f2473a" opacity=".45" />
        </g>
      ))}
      <path d="M-15 26Q0 46 15 26Z" fill="#7c1f22" stroke={RIND} strokeWidth={5} strokeLinejoin="round" />
    </g>
    <g id="chair" stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={4} cy={2} rx={84} ry={13} fill="#2c5a2a" opacity=".28" stroke="none" />
      <path d="M-46 -112L-52 -10M46 -112L52 -10" stroke={INKY} strokeWidth={15} />
      <path d="M-46 -112L-52 -10M46 -112L52 -10" stroke="#dbe5f1" strokeWidth={7} />
      <path d="M-56 -118C-74 -270 -44 -308 0 -308C44 -308 74 -270 56 -118Z" fill="#ffffff" fillOpacity=".55" strokeWidth={5} />
      <path d="M-56 -118C-74 -270 -44 -308 0 -308C44 -308 74 -270 56 -118" fill="none" stroke={INKY} strokeWidth={21} />
      <path d="M-56 -118C-74 -270 -44 -308 0 -308C44 -308 74 -270 56 -118" fill="none" stroke="#fff" strokeWidth={12} />
      <path d="M-24 -122V-296M24 -122V-296M0 -122V-302" stroke={INKY} strokeWidth={11} />
      <path d="M-24 -122V-296M24 -122V-296M0 -122V-302" stroke="#f4f8fd" strokeWidth={5} />
      <path d="M-70 -122Q-76 -140 -56 -142H56Q76 -140 70 -122Q66 -100 0 -98Q-66 -100 -70 -122Z" fill="url(#gWhite)" strokeWidth={6} />
      <path d="M-60 -100L-66 0M60 -100L66 0" stroke={INKY} strokeWidth={18} />
      <path d="M-60 -100L-66 -3M60 -100L66 -3" stroke="#fff" strokeWidth={9} />
    </g>
  </defs>
);

/* ---- a face for things ---- */
export type Feel = 'happy' | 'calm' | 'proud' | 'shock' | 'worry' | 'sad' | 'joy' | 'love' | 'polite' | 'hum';
export const Mug: React.FC<{t: number; r: number; mood?: Feel; lx?: number; ly?: number; skin: string; ink?: string; seed?: number; cheek?: string; gap?: number; shut?: number}> = ({
  t, r, mood = 'happy', lx = 0, ly = 0, skin, ink = RIND, seed = 0, cheek = '#f2473a', gap = 0.36, shut = 0,
}) => {
  const big = mood === 'shock' ? 1.22 : 1,
    rx = r * 0.17 * big,
    ry = r * 0.22 * big,
    b = Math.max(shut, blink(t, seed)),
    closed = mood === 'joy' || mood === 'love' || mood === 'polite' || mood === 'hum',
    lid = mood === 'proud' ? 0.42 : mood === 'sad' ? 0.3 : 0,
    brow = {shock: [0.2, 0], worry: [0.12, 20], sad: [0.1, 18], proud: [0.08, -7]}[mood as string] as [number, number] | undefined;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * r * gap} ${-r * 0.06})`}>
          <ellipse cx={d * r * 0.17} cy={r * 0.3} rx={r * 0.13} ry={r * 0.075} fill={cheek} opacity=".42" />
          {closed || b > 0.7 ? (
            <path d={closed && mood !== 'hum' ? `M${-rx} ${ry * 0.2}Q0 ${-ry * 1.1} ${rx} ${ry * 0.2}` : `M${-rx} 0Q0 ${ry * 0.8} ${rx} 0`} fill="none" stroke={INKY} strokeWidth={r * 0.055} />
          ) : (
            <g transform={`scale(1 ${1 - b * 0.9})`}>
              <ellipse rx={rx} ry={ry} fill="#fff" stroke={ink} strokeWidth={r * 0.028} />
              <ellipse cx={lx * rx * 0.42} cy={ly * ry * 0.4} rx={rx * (mood === 'shock' ? 0.5 : 0.66)} ry={ry * (mood === 'shock' ? 0.5 : 0.68)} fill={INKY} />
              <circle cx={lx * rx * 0.42 + rx * 0.24} cy={ly * ry * 0.4 - ry * 0.28} r={rx * 0.24} fill="#fff" />
              <circle cx={lx * rx * 0.42 - rx * 0.22} cy={ly * ry * 0.4 + ry * 0.26} r={rx * 0.12} fill="#fff" opacity=".85" />
              {lid > 0 && (
                <path d={`M${-rx * 1.12} ${-ry * (1 - lid * 2) * 0.5}Q0 ${-ry * (1 - lid * 2) * 0.5 - ry * 0.12} ${rx * 1.12} ${-ry * (1 - lid * 2) * 0.5}Q${rx * 1.1} ${-ry * 1.2} 0 ${-ry * 1.22}Q${-rx * 1.1} ${-ry * 1.2} ${-rx * 1.12} ${-ry * (1 - lid * 2) * 0.5}Z`} fill={skin} stroke={ink} strokeWidth={r * 0.028} />
              )}
            </g>
          )}
          {brow && <path d={`M${-rx} 0H${rx}`} transform={`translate(0 ${-ry - r * brow[0]}) rotate(${brow[1] * d})`} stroke={ink} strokeWidth={r * 0.06} />}
        </g>
      ))}
      {mood === 'shock' ? (
        <ellipse cy={r * 0.36} rx={r * 0.1} ry={r * (0.14 + 0.012 * sn(t, 0.4))} fill="#7c1f22" stroke={ink} strokeWidth={r * 0.03} />
      ) : mood === 'joy' || mood === 'love' ? (
        <g>
          <path d={`M${-r * 0.23} ${r * 0.2}Q0 ${r * 0.27} ${r * 0.23} ${r * 0.2}Q${r * 0.2} ${r * 0.52} 0 ${r * 0.52}Q${-r * 0.2} ${r * 0.52} ${-r * 0.23} ${r * 0.2}Z`} fill="#7c1f22" stroke={ink} strokeWidth={r * 0.03} />
          <path d={`M${-r * 0.12} ${r * 0.45}Q0 ${r * 0.34} ${r * 0.12} ${r * 0.45}Q0 ${r * 0.54} ${-r * 0.12} ${r * 0.45}Z`} fill="#ff7a7a" />
          <path d={`M${-r * 0.19} ${r * 0.225}Q0 ${r * 0.28} ${r * 0.19} ${r * 0.225}L${r * 0.17} ${r * 0.29}Q0 ${r * 0.33} ${-r * 0.17} ${r * 0.29}Z`} fill="#fff" />
        </g>
      ) : mood === 'worry' ? (
        <path d={`M${-r * 0.17} ${r * 0.36}q${r * 0.055} ${-r * 0.09} ${r * 0.113} 0t${r * 0.113} 0t${r * 0.113} 0`} fill="none" stroke={ink} strokeWidth={r * 0.055} />
      ) : mood === 'sad' ? (
        <path d={`M${-r * 0.14} ${r * 0.39}Q0 ${r * 0.24} ${r * 0.14} ${r * 0.39}`} fill="none" stroke={ink} strokeWidth={r * 0.055} />
      ) : mood === 'hum' ? (
        <ellipse cy={r * 0.33} rx={r * 0.055} ry={r * 0.07} fill="#7c1f22" />
      ) : (
        <path d={mood === 'proud' ? `M${-r * 0.15} ${r * 0.27}Q${r * 0.04} ${r * 0.42} ${r * 0.2} ${r * 0.2}` : `M${-r * 0.16} ${r * 0.25}Q0 ${r * (mood === 'calm' || mood === 'polite' ? 0.36 : 0.42)} ${r * 0.16} ${r * 0.25}`} fill="none" stroke={ink} strokeWidth={r * 0.055} />
      )}
    </g>
  );
};

/* ---- money and words ---- */
const DW: Record<string, number> = {0: 0.65, 1: 0.36, 2: 0.56, 3: 0.55, 4: 0.64, 5: 0.55, 6: 0.59, 7: 0.57, 8: 0.62, 9: 0.59};
/** a rupee amount; the sign is drawn, because the font does not have it */
export const Rs: React.FC<{x: number; y: number; s: number; v: number | string; c?: string; edge?: string; o?: number}> = ({x, y, s, v, c = INKY, edge, o = 1}) => {
  const d = String(v),
    w = [...d].reduce((n, q) => n + (DW[q] ?? 0.6), 0) * s,
    all = w + s * 0.62,
    sign = `M0 ${-0.64 * s}H${0.5 * s}M0 ${-0.44 * s}H${0.5 * s}M${0.02 * s} ${-0.64 * s}H${0.13 * s}C${0.42 * s} ${-0.64 * s} ${0.42 * s} ${-0.25 * s} ${0.13 * s} ${-0.25 * s}H${0.04 * s}L${0.36 * s} ${-0.05 * s}`;
  return (
    <g transform={`translate(${x - all / 2} ${y + s * 0.35})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      {edge && <path d={sign} fill="none" stroke={edge} strokeWidth={s * 0.34} />}
      <path d={sign} fill="none" stroke={c} strokeWidth={s * 0.115} />
      <text x={s * 0.6} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={edge} strokeWidth={edge ? s * 0.23 : 0} paintOrder="stroke">
        {d}
      </text>
    </g>
  );
};
export const Words: React.FC<{x: number; y: number; s: number; c?: string; edge?: string; w?: number; children: string}> = ({x, y, s, c = INKY, edge, w, children}) => (
  <text x={x} y={y + s * 0.35} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={edge} strokeWidth={edge ? s * 0.24 : 0} strokeLinejoin="round" paintOrder="stroke" textLength={w} lengthAdjust="spacingAndGlyphs">
    {children}
  </text>
);
/** a painted name board on a stick or hanging: big, white, easy to read */
export const Board: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; children: string}> = ({t, a, b = 1e9, x, y, s = 64, c = '#e2487c', children}) => {
  if (t < a || t > b) return null;
  const p = popIn(t, a, 0.4) * (1 - pr(t, b - 0.2, b)),
    w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[iIl.,:!' 1]/.test(ch) ? 0.36 : /[A-Z0-9]/.test(ch) ? 0.75 : 0.62), 0) * s + s * 1.3;
  return (
    <g transform={`translate(${x} ${y + (1 - p) * 30}) scale(${p}) rotate(${sn(t, 3.4) * 1.2})`}>
      <rect x={-w / 2 + 5} y={-s * 0.82 + 9} width={w} height={s * 1.7} rx={s * 0.4} fill={INKY} opacity=".18" />
      <rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.7} rx={s * 0.4} fill="#fff" stroke={INKY} strokeWidth={6} />
      <rect x={-w / 2 + s * 0.13} y={-s * 0.72} width={w - s * 0.26} height={s * 1.44} rx={s * 0.3} fill="none" stroke={c} strokeWidth={6} />
      <Words x={0} y={0} s={s} c={c} w={w - s * 1.2}>
        {children}
      </Words>
    </g>
  );
};
export const Coin: React.FC<{x: number; y: number; r?: number; sx?: number; a?: number; o?: number}> = ({x, y, r = 30, sx = 1, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r / 30) * Math.max(Math.abs(sx), 0.12)} ${r / 30})`} opacity={o}>
    <circle r={30} fill="url(#gGold)" stroke="#a8650c" strokeWidth={4} />
    <circle r={21} fill="none" stroke="#c98412" strokeWidth={2.5} />
    <g transform="translate(-9 14)">
      <path d="M0 -26H20M0 -18H20M1 -26H5C17 -26 17 -10 5 -10H2L14 -1" fill="none" stroke="#a8650c" strokeWidth={4.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>
);
/** coins lying on each other, seen from the side; the top is at y - n * 0.42 * r */
export const CoinStack: React.FC<{x: number; y: number; n: number; r?: number}> = ({x, y, n, r = 46}) => (
  <g>
    {[...Array(Math.max(0, Math.ceil(n)))].map((_, i) => {
      const k = Math.min(1, n - i),
        Y = y - i * r * 0.42 - (1 - k) * 60,
        X = x + (rnd(i * 3.1) - 0.5) * r * 0.12;
      return (
        <g key={i} opacity={cl(k * 3)} stroke="#a8650c" strokeWidth={3.5}>
          <path d={`M${X - r} ${Y - r * 0.42}V${Y}A${r} ${r * 0.3} 0 0 0 ${X + r} ${Y}V${Y - r * 0.42}Z`} fill="#f0ae22" />
          <path d={`M${X - r * 0.5} ${Y - r * 0.12}v${r * 0.3}M${X} ${Y - r * 0.08}v${r * 0.32}M${X + r * 0.5} ${Y - r * 0.12}v${r * 0.3}`} strokeWidth={2.5} opacity=".5" />
          <ellipse cx={X} cy={Y - r * 0.42} rx={r} ry={r * 0.3} fill="url(#gGold)" />
        </g>
      );
    })}
  </g>
);
export const Note: React.FC<{x: number; y: number; v: number; s?: number; a?: number; t: number}> = ({x, y, v, s = 1, a = 0, t}) => {
  const c = v === 100 ? ['#cdb8f2', '#8a6fd0'] : ['#bfe9b0', '#5da35a'],
    w = sn(t, 1.6) * 7;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <path d={`M-105 -50Q-50 ${-50 - w} 0 -50T105 -50V50Q50 ${50 + w} 0 50T-105 50Z`} fill={c[0]} stroke={INKY} strokeWidth={5} />
      <path d={`M-92 -38Q-45 ${-38 - w} 0 -38T92 -38V38Q45 ${38 + w} 0 38T-92 38Z`} fill="none" stroke={c[1]} strokeWidth={4} />
      <circle cx={-72} r={16} fill="#fff" opacity=".7" stroke={c[1]} strokeWidth={3} />
      <path d="M-72 -10l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1z" fill={c[1]} />
      <Rs x={26} y={0} s={v === 100 ? 52 : 60} v={v} c={INKY} />
    </g>
  );
};

/* ---- the painted people: faces ---- */
const FACES = {
  walk: {e: [440, 168, 26], m: [462, 226], s: 1, side: 1},
  shock: {e: [226, 180, 37], m: [226, 240], s: 1.12, side: 0},
  wait: {e: [346, 194, 45], m: [346, 262], s: 1.28, side: 0},
  offer: {e: [424, 178, 32], m: [418, 232], s: 1.06, side: 0},
  cheer: {e: [392, 226, 33], m: [398, 284], s: 1.06, side: 0},
  sellopen: {e: [521, 128, 31], m: [520, 196], s: 0.98, side: 0},
  sellpanic: {e: [328, 155, 31], m: [328, 229], s: 0.98, side: 0},
  selloffer: {e: [472, 128, 28], m: [465, 196], s: 0.98, side: 0},
} as const;
export type Pose = keyof typeof FACES;
export type Mood = 'calm' | 'happy' | 'joy' | 'shock' | 'worry' | 'sly' | 'laugh';
const SK: Record<string, string> = {sell: '#d19265', girl: '#de9b68'};
export const PersonFace: React.FC<{t: number; id: Pose; mood: Mood; lx: number; ly: number}> = ({t, id, mood, lx, ly}) => {
  const f = FACES[id],
    man = id.startsWith('sell'),
    skin = man ? SK.sell : SK.girl,
    ink = '#1f1a2c',
    [ex, ey, gap] = f.e,
    [mx, my] = f.m,
    sh = mood === 'shock',
    shut = mood === 'joy' || mood === 'laugh',
    eyes = f.side ? [1] : [-1, 1];
  return (
    <g>
      {eyes.map((d) => (
        <g key={d} transform={`translate(${f.side ? ex + 12 : ex + d * gap} ${ey}) scale(${f.s * (f.side ? 0.86 : 1)} ${f.s})`}>
          {!man && <ellipse cx={f.side ? 2 : d * 14} cy={33} rx={13} ry={8} fill="#f0584a" opacity=".32" />}
          <Eye
            x={0}
            y={0}
            r={(sh ? 18 : 15) * (man ? 0.92 : 1)}
            ry={(sh ? 23 : 19) * (man ? 0.88 : 1)}
            lx={lx}
            ly={ly}
            p={sh ? 0.4 : 0.64}
            skin={skin}
            w="#ffffff"
            pc={ink}
            closed={shut ? 1 : blink(t, man ? 0.9 : 0.4)}
            happy={shut}
            lid={mood === 'sly' ? 0.34 : 0}
            brow={[sh ? 0.75 : 0.5, (mood === 'worry' ? 17 : mood === 'sly' ? -11 : 5) * d * (f.side ? -1 : 1), 0]}
            bc={ink}
            line={ink}
          />
        </g>
      ))}
      <g transform={`translate(${mx} ${my}) scale(${f.s})`}>
        {sh ? (
          <ellipse rx={man ? 8 : 10} ry={(man ? 9 : 14) + sn(t, 0.5)} fill="#7a2430" />
        ) : mood === 'laugh' ? (
          <Laugh x={0} y={-10} w={man ? 32 : 46} h={man ? 18 : 27} />
        ) : mood === 'worry' ? (
          <path d={`M${man ? -13 : -18} 3q6 -9 ${man ? 9 : 12} 0t${man ? 9 : 12} 0t${man ? 9 : 12} 0`} stroke="#7a2430" strokeWidth={5} fill="none" strokeLinecap="round" />
        ) : (
          <path d={mood === 'sly' ? 'M-16 0Q4 14 20 -7' : `M${man ? -14 : -19} -5Q0 ${mood === 'calm' ? 7 : 16} ${man ? 14 : 19} -5`} stroke="#7a2430" strokeWidth={5.4} fill="none" strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};
const dim = (id: Pose): P => {
  const W = 1 / sc(id, 1);
  return [W, hOf(id, 1) * W];
};
type Act = {t: number; id: Pose; x: number; y: number; k: number; mood?: Mood; lx?: number; ly?: number; a?: number; flip?: boolean; sq?: number; stride?: number; still?: boolean};
/** one painted person. x, y = the point between the feet; k = how big (1 = the picture's own pixels); stride = steps taken so far (walk only) */
export const Actor: React.FC<Act> = ({t, id, x, y, k, mood = 'calm', lx = 0, ly = 0, a = 0, flip, sq = 0, stride}) => {
  const [W, H] = dim(id),
    br = sn(t, 2.7, 0.2) * 0.004,
    q = stride === undefined ? 0 : (1 - Math.cos(stride * Math.PI * 2)) / 2,
    up = stride === undefined ? 0 : q * 26;
  return (
    <g transform={`translate(${x} ${y - up * k}) rotate(${a}) scale(${(flip ? -k : k) * (1 + sq * 0.6)} ${k * (1 + br - sq)}) translate(${-W / 2} ${-H})`}>
      {stride === undefined ? (
        <Pic id={id} x={0} y={0} w={W} />
      ) : (
        <g>
          <clipPath id="legL">
            <path d="M-60 850H330V1300H-60Z" />
          </clipPath>
          <clipPath id="legR">
            <path d="M340 850H800V1300H340Z" />
          </clipPath>
          <clipPath id="top">
            <path d="M-20 -20H760V800L528 852L500 880L400 890L330 903L240 890L118 822L-20 800Z" />
          </clipPath>
          <g transform={`rotate(${-q * 25} 262 830) translate(0 ${-q * 40})`}>
            <g clipPath="url(#legL)">
              <Pic id={id} x={0} y={0} w={W} />
            </g>
          </g>
          <g transform={`rotate(${q * 19} 420 840) translate(0 ${q * 8})`}>
            <g clipPath="url(#legR)">
              <Pic id={id} x={0} y={0} w={W} />
            </g>
          </g>
          <g clipPath="url(#top)">
            <Pic id={id} x={0} y={0} w={W} />
          </g>
        </g>
      )}
      <PersonFace t={t} id={id} mood={mood} lx={flip ? -lx : lx} ly={ly} />
    </g>
  );
};
/** where a pixel of a person's picture lands: to put something exactly in a hand */
export const hand = (id: Pose, x: number, y: number, k: number, px: number, py: number, flip = false): P => {
  const [W, H] = dim(id);
  return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
};
export const Shade: React.FC<{x: number; y: number; w: number; o?: number; c?: string}> = ({x, y, w, o = 0.24, c = '#4b4a78'}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill={c} opacity={o} />;

/* ---- limbs for things ---- */
const Limb: React.FC<{a: P; b: P; bend?: number; w?: number; c?: string; ink?: string; hand?: 0 | 1 | 2; hc?: string; r?: number}> = ({a, b, bend = 0, w = 8, c, ink = RIND, hand: h = 0, hc = '#fff', r = 13}) => {
  const mx = (a[0] + b[0]) / 2,
    my = (a[1] + b[1]) / 2,
    dx = b[0] - a[0],
    dy = b[1] - a[1],
    l = Math.hypot(dx, dy) || 1,
    d = `M${a[0]} ${a[1]}Q${mx - (dy / l) * bend} ${my + (dx / l) * bend} ${b[0]} ${b[1]}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={d} fill="none" stroke={ink} strokeWidth={w} />
      {c && <path d={d} fill="none" stroke={c} strokeWidth={w * 0.6} />}
      {h === 1 && <circle cx={b[0]} cy={b[1]} r={r} fill={hc} stroke={ink} strokeWidth={r * 0.28} />}
      {h === 2 && (
        <path d={`M${b[0] - r * 1.1} ${b[1] + r * 0.55}Q${b[0] - r * 1.1} ${b[1] - r * 0.75} ${b[0] + r * 0.1} ${b[1] - r * 0.75}Q${b[0] + r * 1.7} ${b[1] - r * 0.4} ${b[0] + r * 1.7} ${b[1] + r * 0.55}Z`} fill={hc} stroke={ink} strokeWidth={r * 0.26} />
      )}
    </g>
  );
};

/* ---- the two brothers: exactly the same mango, only the bow tie and the suitcase tell them apart ---- */
export type MangoP = {
  t: number; x: number; y: number; r?: number; mood?: Feel; lx?: number; ly?: number; a?: number; sq?: number; legs?: boolean; go?: number; hands?: [P, P]; bow?: number; suit?: number; hang?: boolean; seed?: number; shut?: number; green?: number; arms?: boolean; shadow?: boolean;
};
export const Bow: React.FC<{s?: number; a?: number}> = ({s = 1, a = 0}) => (
  <g transform={`rotate(${a}) scale(${s})`} stroke="#8a4d06" strokeWidth={5} strokeLinejoin="round">
    <path d="M0 0L-50 -28Q-60 0 -50 28Z" fill="url(#gGold)" />
    <path d="M0 0L50 -28Q60 0 50 28Z" fill="url(#gGold)" />
    <path d="M-42 -10L-16 -2M42 -10L16 -2" strokeWidth={4} opacity=".6" />
    <rect x={-12} y={-14} width={24} height={28} rx={8} fill="#ffe98a" />
  </g>
);
export const Mango: React.FC<MangoP> = ({t, x, y, r = 100, mood = 'happy', lx = 0, ly = 0, a = 0, sq = 0, legs = true, go = 0, hands, bow = 0, suit = 0, hang, seed = 0, shut, green = 0, arms = true, shadow}) => {
  const ph = t * 2.6 * Math.PI * 2 + seed,
    bob = go ? Math.abs(Math.sin(ph)) * 10 : Math.abs(sn(t, 2.1, seed)) * 2.5,
    H: [P, P] = hands ?? [
      [-122 + sn(t, 2.3, seed) * 4, 52 + (go ? Math.sin(ph) * 22 : 0)],
      [122 - sn(t, 2.3, seed) * 4, 52 - (go ? Math.sin(ph) * 22 : 0)],
    ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(r / 100) * (1 + sq * 0.7)} ${(r / 100) * (1 - sq)})`}>
      {shadow && <Shade x={4} y={176} w={104} />}
      {legs &&
        [-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            f: P = [d * 34 + Math.sin(q) * 34 * go, 168 - Math.max(0, Math.cos(q)) * 22 * go];
          return <Limb key={d} a={[d * 32, 96]} b={f} bend={d * -5} w={11} hand={2} r={17} hc={d < 0 ? '#fff' : '#fff'} />;
        })}
      <g transform={`translate(0 ${-bob})`}>
        {hang && <path d="M-8 -104Q-4 -150 4 -190" stroke="#6b8f35" strokeWidth={9} fill="none" strokeLinecap="round" />}
        <path d="M-10 -104q-4 -16 2 -26" stroke="#7b5a26" strokeWidth={13} strokeLinecap="round" fill="none" />
        {!hang && (
          <g transform={`rotate(${sn(t, 2.6, seed) * 5} -8 -122)`}>
            <path d="M-6 -122Q30 -176 96 -158Q66 -112 -6 -122Z" fill="url(#gLeaf)" stroke="#2f5a28" strokeWidth={5} strokeLinejoin="round" />
            <path d="M0 -124Q44 -142 82 -152" stroke="#2f5a28" strokeWidth={3} fill="none" opacity=".55" />
          </g>
        )}
        <path d={BODY} fill="url(#gMango)" />
        <path d={BODY} fill="url(#gBlush)" />
        {green > 0 && <path d={BODY} fill="url(#gGreen)" opacity={green} />}
        <path d="M-70 62C-40 104 26 116 66 66C44 92 -20 100 -70 62Z" fill="#fff3a6" opacity=".5" />
        {[...Array(14)].map((_, i) => (
          <circle key={i} cx={-66 + rnd(i * 3.3) * 134} cy={-70 + rnd(i * 7.1) * 150} r={1.6 + rnd(i) * 1.6} fill="#fff6c0" opacity=".65" />
        ))}
        <ellipse cx={-46} cy={-58} rx={15} ry={31} fill="#fff" opacity=".85" transform="rotate(30 -46 -58)" />
        <circle cx={-70} cy={-16} r={6.5} fill="#fff" opacity=".8" />
        <path d={BODY} fill="none" stroke={RIND} strokeWidth={6.5} />
        <g transform="translate(2 4)">
          <Mug t={t} r={106} mood={mood} lx={lx} ly={ly} skin="#ffc736" seed={seed} shut={shut} />
        </g>
        {bow > 0 && (
          <g transform="translate(2 82)">
            <Bow s={bow} a={sn(t, 1.8) * 3} />
          </g>
        )}
        {arms && <Limb a={[-86, 26]} b={H[0]} bend={14} w={10} hand={1} r={15} />}
        {arms && suit > 0 && (
          <g transform={`translate(${H[1][0]} ${H[1][1] + 8}) rotate(${sn(t, 1.4, seed) * 6}) scale(${suit})`} stroke="#5a2b12" strokeWidth={5} strokeLinejoin="round">
            <path d="M-15 14V0Q-15 -6 -8 -6H8Q15 -6 15 0V14" fill="none" strokeWidth={7} />
            <rect x={-42} y={12} width={84} height={60} rx={10} fill="#57b7c9" />
            <path d="M-20 12V72M20 12V72" stroke="#fff" strokeWidth={8} />
            <rect x={-42} y={12} width={84} height={60} rx={10} fill="none" />
            <circle cx={0} cy={44} r={9} fill="#ffd84a" strokeWidth={3} />
          </g>
        )}
        {arms && <Limb a={[88, 26]} b={H[1]} bend={-14} w={10} hand={1} r={15} />}
      </g>
    </g>
  );
};
/** a small mango for heaps */
export const Mini: React.FC<{x: number; y: number; r?: number; a?: number; face?: boolean; o?: number}> = ({x, y, r = 40, a = 0, face, o = 1}) => (
  <use href={face ? '#miniF' : '#mini'} transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`} opacity={o} />
);

/* ---- the price itself: a tag with a face, arms and legs ---- */
export const priceC = (v: number) => (v <= 80 ? mixc('#1f9e8f', '#3aa653', (v - 20) / 60) : v <= 200 ? mixc('#3aa653', '#f0683c', (v - 80) / 120) : mixc('#f0683c', '#d8315b', (v - 200) / 200));
export const PriceTag: React.FC<{t: number; x: number; y: number; s?: number; v: number | null; mood?: Feel; lx?: number; ly?: number; a?: number; hands?: [P, P]; legs?: 'stand' | 'hang' | 'cling' | 'sit' | 'none'; go?: number; sq?: number; seed?: number; string?: number; kilo?: boolean}> = ({
  t, x, y, s = 1, v, mood = 'happy', lx = 0, ly = 0, a = 0, hands, legs = 'stand', go = 0, sq = 0, seed = 2, string = 0, kilo = true,
}) => {
  const c = v === null ? '#7b5fd0' : priceC(v),
    H: [P, P] = hands ?? [
      [-146 + sn(t, 2, seed) * 5, 60],
      [146 - sn(t, 2, seed) * 5, 60],
    ],
    ph = t * 2.6 * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.7)} ${s * (1 - sq)})`} strokeLinejoin="round">
      {string > 0 && <path d={`M0 -150Q${sn(t, 1.9) * 12} ${-150 - string / 2} 0 ${-150 - string}`} stroke={INKY} strokeWidth={6} fill="none" />}
      {legs !== 'none' &&
        [-1, 1].map((d) => {
          const f: P =
            legs === 'stand' ? [d * 46 + Math.sin(ph + (d > 0 ? Math.PI : 0)) * 32 * go, 214 - Math.max(0, Math.cos(ph + (d > 0 ? Math.PI : 0))) * 22 * go] : legs === 'sit' ? [d * 52, 196 + sn(t, 1.3, d * 0.2) * 10] : legs === 'cling' ? [d * 18, 190] : [d * 40 + sn(t, 1.1, d * 0.1) * 16, 210];
          return <Limb key={d} a={[d * 46, 138]} b={f} bend={legs === 'cling' ? d * 42 : d * 6} w={12} ink={INKY} hand={2} r={17} hc={c} />;
        })}
      <path d="M-70 -150H70L118 -98V128Q118 146 100 146H-100Q-118 146 -118 128V-98Z" fill={INKY} opacity=".16" transform="translate(9 11)" />
      <path d="M-70 -150H70L118 -98V128Q118 146 100 146H-100Q-118 146 -118 128V-98Z" fill="url(#gCream)" stroke={INKY} strokeWidth={8} />
      <path d="M-64 -136H64L104 -92V122Q104 132 94 132H-94Q-104 132 -104 122V-92Z" fill="none" stroke={c} strokeWidth={9} />
      <circle cy={-116} r={13} fill="#d8ecf7" stroke={INKY} strokeWidth={6} />
      <g transform="translate(0 -46)">
        <Mug t={t} r={92} mood={mood} lx={lx} ly={ly} skin="#fff6e0" ink={INKY} seed={seed} cheek="#ff7f9c" />
      </g>
      {v === null ? (
        <Words x={0} y={66} s={62} c={c} w={176}>
          PRICE
        </Words>
      ) : (
        <g>
          <Rs x={0} y={kilo ? 52 : 70} s={kilo ? 72 : 84} v={Math.round(v)} c={c} />
          {kilo && (
            <Words x={0} y={106} s={31} c={INKY}>
              a kilo
            </Words>
          )}
        </g>
      )}
      {[-1, 1].map((d) => (
        <Limb key={d} a={[d * 116, 30]} b={H[d < 0 ? 0 : 1]} bend={d * -16} w={12} ink={INKY} hand={1} r={17} />
      ))}
    </g>
  );
};
/** the pole the price climbs. y = the ground (0 rupees), k = pixels for one rupee */
export const Pole: React.FC<{x: number; y: number; k: number; top?: number; marks?: number[]; side?: number}> = ({x, y, k, top = 430, marks = [0, 100, 200, 300, 400], side = 1}) => (
  <g strokeLinejoin="round">
    <Shade x={x} y={y + 4} w={70} />
    <rect x={x - 17} y={y - top * k} width={34} height={top * k} rx={10} fill="#fff" stroke={INKY} strokeWidth={6} />
    {[...Array(Math.floor(top / 50))].map((_, i) => (i % 2 ? null : <rect key={i} x={x - 14} y={y - (i + 1) * 50 * k} width={28} height={50 * k} fill="#ffd35c" />))}
    <rect x={x - 17} y={y - top * k} width={34} height={top * k} rx={10} fill="none" stroke={INKY} strokeWidth={6} />
    <circle cx={x} cy={y - top * k - 16} r={24} fill="url(#gVelvet)" stroke={INKY} strokeWidth={6} />
    {marks.map((m) => (
      <g key={m}>
        <path d={`M${x + side * 17} ${y - m * k}h${side * 24}`} stroke={INKY} strokeWidth={7} strokeLinecap="round" />
        <Rs x={x + side * 96} y={y - m * k} s={40} v={m} c={INKY} edge="#ffffff" />
      </g>
    ))}
  </g>
);

/* ---- the other shoppers: ten different people, always the same ten ---- */
type Look = {h: number; skin: string; hair: string; cut: 'long' | 'bob' | 'short' | 'bun' | 'braid' | 'grey'; hat: 'straw' | 'floppy' | 'boater' | 'fedora' | 'bucket' | 'cap' | 'cloche' | 'beret' | 'visor' | 'propeller'; hc: string; rib: string; top: string; low: string; kind: 'dress' | 'shirt' | 'kurta' | 'skirt'; shoe: string; add?: 'glasses' | 'moustache' | 'scarf' | 'beads' | 'dots' | 'stripes'; w?: number};
export const TEN: Look[] = [
  {h: 0.98, skin: '#d49a6a', hair: '#241b22', cut: 'long', hat: 'straw', hc: 'url(#gStraw)', rib: '#ef5f86', top: '#ff9fb4', low: '#ff9fb4', kind: 'dress', shoe: '#fff', add: 'dots'},
  {h: 1.06, skin: '#b97a4c', hair: '#1d181d', cut: 'short', hat: 'fedora', hc: '#f3ead8', rib: '#2c3a66', top: '#8cc6ee', low: '#efe3cb', kind: 'shirt', shoe: '#b06a34', add: 'glasses'},
  {h: 0.93, skin: '#e0ab7c', hair: '#dfe3ea', cut: 'bun', hat: 'floppy', hc: '#ffffff', rib: '#8a6fd0', top: '#c9b6f3', low: '#ffffff', kind: 'kurta', shoe: '#e6b45c', add: 'beads'},
  {h: 1.0, skin: '#a96c42', hair: '#1a1519', cut: 'bob', hat: 'bucket', hc: '#ffd35c', rib: '#f0a020', top: '#ffffff', low: '#48b3a6', kind: 'skirt', shoe: '#ff7f6a', add: 'stripes'},
  {h: 1.09, skin: '#cc9060', hair: '#c9ced8', cut: 'grey', hat: 'boater', hc: 'url(#gStraw)', rib: '#3d63b8', top: '#ffffff', low: '#8fa6d6', kind: 'shirt', shoe: '#7c4b2c', add: 'moustache', w: 1.18},
  {h: 0.74, skin: '#d49a6a', hair: '#241b22', cut: 'short', hat: 'propeller', hc: '#57b7e8', rib: '#ff6f61', top: '#ffd35c', low: '#5a7fd0', kind: 'shirt', shoe: '#fff', add: 'stripes'},
  {h: 0.97, skin: '#c1835a', hair: '#3a2430', cut: 'braid', hat: 'cloche', hc: '#ff8f7a', rib: '#fff', top: '#fff0d6', low: '#ff8f7a', kind: 'skirt', shoe: '#ffffff', add: 'scarf'},
  {h: 1.03, skin: '#dba274', hair: '#2b1f22', cut: 'short', hat: 'cap', hc: '#69c08f', rib: '#fff', top: '#69c08f', low: '#fff6e4', kind: 'kurta', shoe: '#a8683a'},
  {h: 0.95, skin: '#b97a4c', hair: '#1d181d', cut: 'long', hat: 'beret', hc: '#e2487c', rib: '#e2487c', top: '#7fd0de', low: '#7fd0de', kind: 'dress', shoe: '#ffd35c', add: 'beads'},
  {h: 1.01, skin: '#d08f5e', hair: '#1a1519', cut: 'bun', hat: 'visor', hc: '#ffffff', rib: '#f0a020', top: '#ffb765', low: '#ffffff', kind: 'shirt', shoe: '#57b7c9', add: 'glasses'},
];
export type FolkP = {t: number; i: number; x: number; y: number; h?: number; mood?: Feel; back?: boolean; go?: number; pace?: number; sit?: number; lx?: number; ly?: number; a?: number; hands?: [P, P]; basket?: boolean; apron?: boolean; flip?: boolean; up?: number; legs?: boolean; tilt?: number; shadow?: boolean; hold?: any};
/** a shopper. x, y = the ground between the feet, h = how tall a person of size 1 is on screen */
export const Folk: React.FC<FolkP> = ({t, i, x, y, h = 500, mood = 'happy', back: turned, go = 0, pace = 2.2, sit = 0, lx = 0, ly = 0, a = 0, hands, basket, apron, flip, up = 0, legs = true, tilt = 0, shadow = true, hold}) => {
  const f = TEN[i % 10],
    k = (h * f.h) / 1000,
    W = f.w ?? 1,
    ph = (t * pace + rnd(i * 3.3)) * Math.PI * 2,
    bob = go * Math.abs(Math.sin(ph)) * 16 + Math.abs(sn(t, 2.4 + rnd(i), rnd(i * 7))) * 4,
    D = 190 * sit, // how far the body comes down when sitting
    hipY = -430 + D - bob,
    dress = f.kind === 'dress' || f.kind === 'skirt',
    hem = f.kind === 'kurta' ? -300 : -250,
    legC = dress ? f.skin : f.low,
    skirtC = f.kind === 'skirt' ? f.low : f.top,
    H: [P, P] = hands ?? [
      [-142 * W + (go ? Math.sin(ph) * 34 : sn(t, 3, rnd(i)) * 6), -430 + (go ? Math.abs(Math.sin(ph)) * -14 : 0)],
      [142 * W - (go ? Math.sin(ph) * 34 : sn(t, 3, rnd(i)) * 6), -430 + (go ? Math.abs(Math.sin(ph)) * -14 : 0)],
    ],
    O = 7 / Math.max(0.45, Math.min(1, k * 1.6)), // outline: stays visible when small
    dy = D - bob;
  const sleeve = f.kind === 'dress' ? 0.32 : 0.5;
  const arm = (d: number) => {
    const s: P = [d * 92 * W, -676 + dy],
      q = H[d < 0 ? 0 : 1],
      e: P = [q[0], q[1] + dy],
      m: P = [(s[0] + e[0]) / 2 + d * 34, (s[1] + e[1]) / 2 + 22],
      path = `M${s[0]} ${s[1]}Q${m[0]} ${m[1]} ${e[0]} ${e[1]}`,
      sx = mix(mix(s[0], m[0], sleeve), mix(m[0], e[0], sleeve), sleeve),
      sy = mix(mix(s[1], m[1], sleeve), mix(m[1], e[1], sleeve), sleeve),
      cut = `M${s[0]} ${s[1]}Q${mix(s[0], m[0], sleeve)} ${mix(s[1], m[1], sleeve)} ${sx} ${sy}`;
    return (
      <g key={d} strokeLinecap="round" fill="none">
        <path d={path} stroke={INKY} strokeWidth={44 + O} />
        <path d={path} stroke={f.skin} strokeWidth={42 - O * 0.4} />
        <circle cx={e[0]} cy={e[1]} r={25} fill={f.skin} stroke={INKY} strokeWidth={O * 0.7} />
        <path d={cut} stroke={INKY} strokeWidth={60 + O} />
        <path d={cut} stroke={f.top} strokeWidth={58 - O * 0.4} />
      </g>
    );
  };
  const body = `M${-98 * W} ${-706 + dy}Q0 ${-744 + dy} ${98 * W} ${-706 + dy}Q${122 * W} ${-600 + dy} ${92 * W} ${-500 + dy}L${100 * W} ${-404 + dy}Q0 ${-388 + dy} ${-100 * W} ${-404 + dy}L${-92 * W} ${-500 + dy}Q${-122 * W} ${-600 + dy} ${-98 * W} ${-706 + dy}Z`,
    sw = go ? Math.sin(ph) * 14 : sn(t, 3.2, rnd(i)) * 5,
    hemY = hem + dy * (1 - sit * 0.35),
    skirt = `M${-90 * W} ${-506 + dy}Q0 ${-496 + dy} ${90 * W} ${-506 + dy}Q${f.kind === 'kurta' ? 112 * W : 150} ${-400 + dy} ${(f.kind === 'kurta' ? 120 * W : 172) + sw} ${hemY}Q0 ${hemY + 34} ${(f.kind === 'kurta' ? -120 * W : -172) + sw} ${hemY}Q${f.kind === 'kurta' ? -112 * W : -150} ${-400 + dy} ${-90 * W} ${-506 + dy}Z`;
  return (
    <g transform={`translate(${x} ${y - up}) rotate(${a}) scale(${flip ? -k : k} ${k})`} strokeLinejoin="round" strokeLinecap="round">
      {shadow && <ellipse cx={6} cy={up / k + 4} rx={150 * W} ry={24} fill="#3c4a66" opacity=".22" />}
      {legs &&
        [-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0),
            fx = d * (44 + sit * 18) * W + Math.sin(q) * 66 * go,
            fy = -14 - Math.max(0, Math.cos(q)) * 42 * go,
            hx = d * 44 * W,
            kx = (hx + fx) / 2 + d * sit * 44 + Math.max(0, Math.cos(q)) * 24 * go,
            ky = mix((hipY + fy) / 2, hipY + 14, sit),
            p = `M${hx} ${hipY}Q${kx} ${ky} ${fx} ${fy}`;
          return (
            <g key={d} fill="none">
              <path d={p} stroke={INKY} strokeWidth={(dress ? 44 : 66) + O} />
              <path d={p} stroke={f.skin} strokeWidth={(dress ? 42 : 64) - O * 0.4} />
              {!dress && <path d={p} stroke={legC} strokeWidth={64 - O * 0.4} />}
              <path d={`M${fx - 36} ${fy + 16}Q${fx - 38} ${fy - 24} ${fx} ${fy - 26}Q${fx + 38} ${fy - 24} ${fx + 40} ${fy + 16}Z`} fill={f.shoe} stroke={INKY} strokeWidth={O * 0.8} />
            </g>
          );
        })}
      {!turned && (f.cut === 'long' || f.cut === 'braid') && <path d={`M-88 ${-850 + dy}Q-112 ${-690 + dy} -84 ${-610 + dy}H84Q112 ${-690 + dy} 88 ${-850 + dy}Z`} fill={f.hair} stroke={INKY} strokeWidth={O * 0.7} />}
      {f.kind !== 'shirt' && <path d={skirt} fill={skirtC} stroke={INKY} strokeWidth={O} />}
      {f.kind !== 'shirt' && <path d={`M${40 * W} ${-500 + dy}Q${90 * W} ${-400 + dy} ${84 + sw} ${hemY + 22}L${(f.kind === 'kurta' ? 118 * W : 168) + sw} ${hemY + 2}Q${f.kind === 'kurta' ? 110 * W : 146} ${-400 + dy} ${88 * W} ${-504 + dy}Z`} fill="#3d3a78" opacity=".12" />}
      <path d={`M-30 ${-770 + dy}H30V${-700 + dy}Q0 ${-676 + dy} -30 ${-700 + dy}Z`} fill={f.skin} stroke={INKY} strokeWidth={O * 0.7} />
      {f.kind !== 'dress' && f.kind !== 'kurta' ? <path d={body} fill={f.top} stroke={INKY} strokeWidth={O} /> : <path d={`M${-98 * W} ${-706 + dy}Q0 ${-744 + dy} ${98 * W} ${-706 + dy}Q${120 * W} ${-600 + dy} ${90 * W} ${-498 + dy}Q0 ${-486 + dy} ${-90 * W} ${-498 + dy}Q${-120 * W} ${-600 + dy} ${-98 * W} ${-706 + dy}Z`} fill={f.top} stroke={INKY} strokeWidth={O} />}
      {f.add === 'stripes' && [0, 1, 2].map((q) => <path key={q} d={`M${-100 * W} ${-650 + q * 52 + dy}Q0 ${-640 + q * 52 + dy} ${100 * W} ${-650 + q * 52 + dy}`} stroke={i === 5 ? '#ff6f61' : '#48b3a6'} strokeWidth={13} fill="none" strokeLinecap="butt" />)}
      {f.add === 'dots' && [...Array(16)].map((_, q) => <circle key={q} cx={(rnd(q * 3 + 1) - 0.5) * (q < 7 ? 160 : 240)} cy={(q < 7 ? mix(-690, -520, rnd(q * 5)) : mix(-450, -290, rnd(q * 5))) + dy} r={9} fill="#fff" />)}
      <path d={`M${50 * W} ${-716 + dy}Q${96 * W} ${-600 + dy} ${58 * W} ${-500 + dy}L${90 * W} ${-500 + dy}Q${120 * W} ${-600 + dy} ${97 * W} ${-704 + dy}Z`} fill="#3d3a78" opacity=".12" />
      {!turned && f.kind === 'shirt' && f.add !== 'stripes' && (
        <g>
          <path d={`M-34 ${-716 + dy}L0 ${-668 + dy}L34 ${-716 + dy}`} fill={f.skin} stroke={INKY} strokeWidth={O * 0.7} />
          <path d={`M0 ${-660 + dy}V${-420 + dy}`} stroke={INKY} strokeWidth={3} opacity=".35" />
        </g>
      )}
      {!turned && f.add === 'beads' && <path d={`M-52 ${-716 + dy}Q0 ${-610 + dy} 52 ${-716 + dy}`} fill="none" stroke="#fff" strokeWidth={13} strokeDasharray="1 17" />}
      {f.add === 'scarf' && <path d={`M-62 ${-728 + dy}Q0 ${-690 + dy} 62 ${-728 + dy}L50 ${-690 + dy}Q0 ${-650 + dy} -50 ${-690 + dy}ZM10 ${-676 + dy}l30 90 -44 -6z`} fill="#57b7c9" stroke={INKY} strokeWidth={O * 0.7} />}
      {apron && (
        <g>
          <path d={`M-58 ${-690 + dy}H58L66 ${-560 + dy}Q104 ${-540 + dy} 116 ${-300 + dy}Q0 ${-270 + dy} -116 ${-300 + dy}Q-104 ${-540 + dy} -66 ${-560 + dy}Z`} fill="#fffaf0" stroke={INKY} strokeWidth={O * 0.8} />
          <use href="#mini" transform={`translate(0 ${-610 + dy}) scale(.34)`} />
        </g>
      )}
      {hold && <g transform={`translate(0 ${dy})`}>{hold}</g>}
      {arm(-1)}
      {arm(1)}
      {basket && (
        <g transform={`translate(${H[1][0]} ${H[1][1] + dy}) rotate(${sn(t, 1.7, rnd(i)) * 4 + (go ? Math.sin(ph) * 6 : 0)})`} stroke={INKY}>
          <path d="M-62 60Q-62 0 0 -4Q62 0 62 60" fill="none" stroke={INKY} strokeWidth={17} />
          <path d="M-62 60Q-62 0 0 -4Q62 0 62 60" fill="none" stroke="#e0ab62" strokeWidth={9} />
          <path d="M-82 56H82L64 138Q0 152 -64 138Z" fill="url(#gWood)" strokeWidth={O * 0.9} />
          <path d="M-76 84H76M-70 110H70M-40 58L-34 142M0 58V146M40 58L34 142" strokeWidth={3} opacity=".4" />
        </g>
      )}
      {/* the head */}
      <g transform={`translate(${lx * 8} ${-838 + dy}) rotate(${tilt + lx * 3 + sn(t, 3.7, rnd(i * 2)) * 1.6})`}>
        {(f.cut === 'bun' || f.cut === 'bob') && <path d={f.cut === 'bob' ? 'M-104 20Q-116 -96 0 -104Q116 -96 104 20Q104 72 76 84H-76Q-104 72 -104 20Z' : 'M-92 0Q-96 -100 0 -102Q96 -100 92 0Q92 60 60 70H-60Q-92 60 -92 0Z'} fill={f.hair} stroke={INKY} strokeWidth={O * 0.8} />}
        {!turned && [-1, 1].map((d) => <ellipse key={d} cx={d * 86} cy={10} rx={17} ry={23} fill={f.skin} stroke={INKY} strokeWidth={O * 0.7} />)}
        <path d="M-86 -10Q-88 -96 0 -98Q88 -96 86 -10Q84 84 0 92Q-84 84 -86 -10Z" fill={turned ? f.hair : f.skin} stroke={INKY} strokeWidth={O} />
        {turned ? (
          <g>
            <path d="M-34 -60Q-52 10 -30 74M10 -70Q0 10 8 84M46 -56Q60 10 38 70" stroke="#fff" strokeWidth={6} fill="none" opacity=".16" />
            {f.cut === 'long' && <path d="M-88 -20Q-108 130 -70 226Q0 246 70 226Q108 130 88 -20Z" fill={f.hair} stroke={INKY} strokeWidth={O * 0.8} />}
            {f.cut === 'braid' && <path d="M-22 60Q-34 110 0 130Q-30 160 0 186Q-26 214 0 250Q28 214 4 186Q32 160 4 130Q36 110 22 60Z" fill={f.hair} stroke={INKY} strokeWidth={O * 0.7} />}
            {f.cut === 'bun' && <circle cy={62} r={44} fill={f.hair} stroke={INKY} strokeWidth={O * 0.7} />}
          </g>
        ) : (
          <g>
            <g transform={`translate(${lx * 14} 14)`}>
              <Mug t={t} r={92} mood={mood} lx={lx} ly={ly} skin={f.skin} ink={INKY} seed={rnd(i * 5) * 3} cheek="#f0584a" gap={0.34} />
              {f.add === 'glasses' && (
                <g fill="#fff" fillOpacity=".25" stroke={INKY} strokeWidth={6}>
                  <circle cx={-31} cy={-5} r={27} />
                  <circle cx={31} cy={-5} r={27} />
                </g>
              )}
              {f.add === 'moustache' && <path d="M0 14Q-22 4 -46 28Q-18 38 0 27Q18 38 46 28Q22 4 0 14Z" fill="#eef1f6" stroke={INKY} strokeWidth={4} />}
            </g>
            {f.cut !== 'grey' && <path d="M-88 -8Q-88 -98 0 -100Q88 -98 88 -8Q70 -58 24 -62Q-50 -62 -88 -8Z" fill={f.hair} />}
            {f.cut === 'braid' && <path d="M84 10Q112 70 90 130Q112 160 88 200Q70 160 84 130Q66 80 70 40Z" fill={f.hair} stroke={INKY} strokeWidth={O * 0.6} />}
          </g>
        )}
        <Hat k={f.hat} c={f.hc} rib={f.rib} O={O} t={t} />
      </g>
    </g>
  );
};
const Hat: React.FC<{k: Look['hat']; c: string; rib: string; O: number; t: number}> = ({k, c, rib, O, t}) => {
  const S = {stroke: INKY, strokeWidth: O} as const;
  if (k === 'straw' || k === 'floppy' || k === 'boater' || k === 'fedora') {
    const b = {straw: 172, floppy: 190, boater: 140, fedora: 138}[k],
      top = {straw: 'M-84 -52Q-84 -152 0 -156Q84 -152 84 -52Z', floppy: 'M-86 -52Q-90 -146 0 -152Q90 -146 86 -52Z', boater: 'M-84 -52V-122Q0 -138 84 -122V-52Z', fedora: 'M-80 -52Q-88 -140 -44 -150Q0 -126 44 -150Q88 -140 80 -52Z'}[k];
    return (
      <g {...S}>
        <path d={k === 'floppy' ? `M${-b} -34Q-100 -74 0 -74Q100 -74 ${b} -34Q120 -14 60 -28Q0 -40 -60 -28Q-120 -14 ${-b} -34Z` : `M${-b} -46Q0 ${k === 'boater' ? -74 : -92} ${b} -46Q0 ${k === 'boater' ? -20 : -6} ${-b} -46Z`} fill={c} />
        <path d={top} fill={c} />
        <path d="M-85 -78Q0 -60 85 -78V-50Q0 -34 -85 -50Z" fill={rib} strokeWidth={O * 0.7} />
        {k === 'straw' && <path d="M62 -62l38 -22 2 44zM62 -62l34 34 -36 2z" fill={rib} strokeWidth={O * 0.6} />}
        <path d="M-60 -92Q-56 -128 -30 -138" stroke="#fff" strokeWidth={9} fill="none" opacity=".6" />
      </g>
    );
  }
  if (k === 'bucket')
    return (
      <g {...S}>
        <path d="M-80 -82L-64 -156Q0 -172 64 -156L80 -82Z" fill={c} />
        <path d="M-82 -86Q0 -70 82 -86L120 -40Q0 -20 -120 -40Z" fill={c} />
        <path d="M-92 -70Q0 -52 92 -70M-106 -54Q0 -34 106 -54" stroke={rib} strokeWidth={4} fill="none" />
      </g>
    );
  if (k === 'cap')
    return (
      <g {...S}>
        <path d="M-90 -36Q-92 -146 0 -148Q92 -146 90 -36Q0 -58 -90 -36Z" fill={c} />
        <path d="M-70 -42Q0 -66 70 -42Q84 -8 0 -12Q-84 -8 -70 -42Z" fill={c} />
        <path d="M0 -148V-62" stroke={INKY} strokeWidth={3} opacity=".3" />
        <circle cy={-148} r={9} fill={rib} strokeWidth={4} />
      </g>
    );
  if (k === 'propeller')
    return (
      <g {...S}>
        <path d="M-90 -36Q-92 -140 0 -142Q92 -140 90 -36Q0 -58 -90 -36Z" fill={c} />
        <path d="M-30 -48Q-40 -130 0 -142Q40 -130 30 -48Q0 -54 -30 -48Z" fill={rib} strokeWidth={4} />
        <path d="M-92 -38Q0 -62 92 -38" fill="none" strokeWidth={O * 1.4} />
        <path d="M0 -142V-168" strokeWidth={9} />
        <g transform={`translate(0 -170) scale(${Math.cos(t * 7)} 1)`}>
          <path d="M0 0Q30 -20 62 -6Q40 14 0 0Q-30 -20 -62 -6Q-40 14 0 0Z" fill="#ffd35c" strokeWidth={5} />
        </g>
      </g>
    );
  if (k === 'cloche')
    return (
      <g {...S}>
        <path d="M-104 -14Q-108 -148 0 -152Q108 -148 104 -14Q60 -44 0 -44Q-60 -44 -104 -14Z" fill={c} />
        <path d="M-100 -52Q0 -90 100 -52" stroke={rib} strokeWidth={15} fill="none" />
        <g transform="translate(66 -66)">
          {[0, 72, 144, 216, 288].map((q) => (
            <circle key={q} cx={Math.cos((q * Math.PI) / 180) * 17} cy={Math.sin((q * Math.PI) / 180) * 17} r={13} fill="#fff" strokeWidth={4} />
          ))}
          <circle r={9} fill="#ffd35c" strokeWidth={3} />
        </g>
      </g>
    );
  if (k === 'beret')
    return (
      <g {...S}>
        <path d="M-96 -48Q-140 -128 -20 -146Q124 -150 108 -72Q100 -44 60 -52Q-20 -68 -96 -48Z" fill={c} />
        <path d="M-8 -146l6 -18" strokeWidth={9} />
      </g>
    );
  return (
    <g {...S}>
      <path d="M-88 -46Q0 -76 88 -46V-68Q0 -98 -88 -68Z" fill={rib} />
      <path d="M-92 -52Q0 -84 92 -52Q110 -8 0 -14Q-110 -8 -92 -52Z" fill={c} />
    </g>
  );
};

/* ---- things to sell from ---- */
/** a wooden crate; heap = how many mangoes lie in it (front row first) */
export const Crate: React.FC<{x: number; y: number; w?: number; heap?: number; faces?: boolean; seed?: number; n?: number; pop?: number; t?: number}> = ({x, y, w = 300, heap = 11, faces, seed = 0, n, t = 0}) => {
  const R = w * 0.115,
    rows = [
      [5, 0],
      [4, 1],
      [3, 2],
    ],
    spots: P[] = [];
  rows.forEach(([c, r]) => {
    for (let i = 0; i < c; i++) spots.push([(i - (c - 1) / 2) * R * 1.62, -w * 0.4 - r * R * 1.05]);
  });
  const show = spots.slice(0, Math.round(heap)).map((q, i) => [q, i] as const);
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <Shade x={4} y={0} w={w * 0.56} />
      <path d={`M${-w * 0.46} ${-w * 0.42}H${w * 0.46}V${-w * 0.1}H${-w * 0.46}Z`} fill="#b98348" stroke={INKY} strokeWidth={5} />
      {[...show].reverse().map(([q, i]) => (
        <Mini key={i} x={q[0] + (rnd(i + seed) - 0.5) * R * 0.3} y={q[1] + (rnd(i * 2 + seed) - 0.5) * R * 0.2 + (faces ? sn(t, 1.6, rnd(i + seed)) * 2 : 0)} r={R} a={(rnd(i * 3 + seed) - 0.5) * 50} face={faces && i >= 5} />
      ))}
      {[0, 1].map((i) => (
        <rect key={i} x={-w / 2} y={-w * (0.36 - i * 0.18)} width={w} height={w * 0.15} rx={6} fill={i ? 'url(#gWood2)' : 'url(#gWood)'} stroke={INKY} strokeWidth={5} />
      ))}
      {[-1, 1].map((d) => (
        <rect key={d} x={d * w * 0.44 - w * 0.045} y={-w * 0.385} width={w * 0.09} height={w * 0.385} rx={5} fill="url(#gWood)" stroke={INKY} strokeWidth={5} />
      ))}
      <path d={`M${-w * 0.36} ${-w * 0.29}H${-w * 0.02}M${w * 0.06} ${-w * 0.1}H${w * 0.34}`} stroke="#fff" strokeWidth={4} opacity=".45" strokeLinecap="round" />
      {n !== undefined && (
        <g transform={`translate(0 ${-w * 0.19})`}>
          <circle r={w * 0.13} fill="#fff" stroke={INKY} strokeWidth={5} />
          <Words x={0} y={0} s={w * 0.17} c="#e2487c">
            {String(n)}
          </Words>
        </g>
      )}
    </g>
  );
};
/** a paper bag holding one kilo: four mangoes */
export const Kilo: React.FC<{x: number; y: number; s?: number; a?: number; p?: number}> = ({x, y, s = 1, a = 0, p = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    {[[-34, -150, -16], [34, -152, 14], [-2, -178, 4], [0, -146, 0]].map(([X, Y, r], i) => (i < p * 4 ? <Mini key={i} x={X} y={Y} r={38} a={r} /> : null))}
    <path d="M-76 -138L-62 0H62L76 -138L54 -122L34 -138L12 -122L-10 -138L-32 -122L-54 -138Z" fill="#fff3da" stroke={INKY} strokeWidth={6} />
    <path d="M30 -128L62 -136L52 -2H38Z" fill="#3d3a78" opacity=".1" />
    <Words x={0} y={-58} s={42} c="#e2487c">
      1 kg
    </Words>
  </g>
);
/** a white garden chair with a mango for a cushion */
export const Chair: React.FC<{x: number; y: number; h?: number; mango?: boolean; face?: boolean; a?: number; sq?: number; o?: number}> = ({x, y, h = 260, mango = true, face, a = 0, sq = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${(h / 300) * (1 + sq * 0.5)} ${(h / 300) * (1 - sq)})`} opacity={o}>
    <use href="#chair" />
    {mango && <Mini x={0} y={-186} r={58} a={-6} face={face} />}
  </g>
);

/* ---- trucks ---- */
export const Truck: React.FC<{t: number; x: number; y: number; s?: number; c?: string; load?: 'three' | 'full'; roll?: number; seed?: number; children?: any; driver?: Feel}> = ({t, x, y, s = 1, c = '#7fd0de', load = 'full', roll = 0, seed = 0, children, driver = 'happy'}) => {
  const j = Math.sin(t * 13 + seed * 2) * 3 + Math.sin(t * 7.3 + seed) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INKY} strokeWidth={7}>
      <ellipse cx={0} cy={2} rx={420} ry={26} fill="#4b4a78" opacity={0.24} stroke="none" />
      <g transform={`translate(0 ${j})`}>
        {/* the load */}
        <path d="M-420 -250H130V-150H-420Z" fill="#c8935a" />
        {load === 'full' ? (
          <g stroke="none">
            {[...Array(4)].map((_, r) =>
              [...Array(9 - r * 2)].map((_, i) => <Mini key={r + '_' + i} x={-145 + (i - (8 - r * 2) / 2) * 62 + (rnd(i + r * 9 + seed) - 0.5) * 12} y={-262 - r * 48 + (rnd(i * 3 + r + seed) - 0.5) * 10 + Math.sin(t * 13 + i * 2 + r) * 1.6} r={40} a={(rnd(i * 7 + r + seed) - 0.5) * 60} face={(i * 3 + r + seed) % 4 === 0} />),
            )}
          </g>
        ) : (
          <g strokeWidth={5}>
            {[0, 1, 2].map((i) => (
              <Crate key={i} t={t} x={-340 + i * 185} y={-190 + Math.sin(t * 13 + i) * 2} w={166} heap={9} n={i + 1} seed={i} />
            ))}
          </g>
        )}
        {children}
        <rect x={-430} y={-196} width={570} height={84} rx={12} fill="url(#gWood)" />
        <path d="M-418 -154H128M-300 -194V-114M-160 -194V-114M-20 -194V-114" strokeWidth={4} opacity=".45" />
        {/* the cab */}
        <path d="M140 -112V-330Q140 -372 184 -372H282Q316 -372 334 -338L374 -246Q432 -236 432 -196V-90H140Z" fill={c} />
        <path d="M140 -170H432V-90H140Z" fill="#fff" opacity=".85" strokeWidth={0} />
        <path d="M140 -112V-330Q140 -372 184 -372H282Q316 -372 334 -338L374 -246Q432 -236 432 -196V-90H140Z" fill="none" />
        <path d="M196 -246V-318Q196 -334 212 -334H272Q292 -334 300 -318L332 -246Z" fill="#eafaff" />
        <g strokeWidth={0} transform="translate(262 -286)">
          <circle r={34} fill={TEN[(seed * 3 + 1) % 10].skin} stroke={INKY} strokeWidth={4} />
          <Mug t={t} r={34} mood={driver} lx={0.7} skin={TEN[(seed * 3 + 1) % 10].skin} ink={INKY} seed={seed} />
          <path d="M-36 -8Q-38 -46 0 -46Q38 -46 36 -10L54 -8Q56 -2 36 0Q0 -22 -36 -8Z" fill="#e2487c" stroke={INKY} strokeWidth={4} />
        </g>
        <path d="M206 -252L228 -328" stroke="#fff" strokeWidth={9} opacity=".8" strokeLinecap="round" />
        <circle cx={414} cy={-184} r={19} fill="#fff3a6" strokeWidth={5} />
        <rect x={384} y={-122} width={66} height={26} rx={12} fill="url(#gSteel)" strokeWidth={5} />
        <rect x={186} y={-222} width={36} height={10} rx={5} fill={INKY} strokeWidth={0} />
      </g>
      {[-300, -190, 300].map((wx) => (
        <g key={wx} transform={`translate(${wx} -62) rotate(${roll})`}>
          <circle r={62} fill="#46506e" />
          <circle r={34} fill="url(#gSteel)" strokeWidth={5} />
          {[0, 72, 144, 216, 288].map((q) => (
            <circle key={q} cx={Math.cos((q * Math.PI) / 180) * 20} cy={Math.sin((q * Math.PI) / 180) * 20} r={5} fill={INKY} strokeWidth={0} />
          ))}
        </g>
      ))}
    </g>
  );
};

/* ---- the plan: a dream bubble that grows legs ---- */
export const Plan: React.FC<{t: number; x: number; y: number; s?: number; mood?: Feel; go?: number; sag?: number; lx?: number; ly?: number; legs?: number; cup?: number}> = ({t, x, y, s = 1, mood = 'happy', go = 0, sag = 0, lx = 0, ly = 0, legs = 1, cup = 0}) => {
  const ph = t * 2.4 * Math.PI * 2,
    bob = go * Math.abs(Math.sin(ph)) * 16,
    up = mix(-96 * legs, -34, sag);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {legs > 0 &&
        [-1, 1].map((d) => {
          const q = ph + (d > 0 ? Math.PI : 0);
          return <Limb key={d} a={[d * 50, up - bob - 20]} b={sag > 0.5 ? [d * 96, 96 + sn(t, 1.2, d * 0.2) * 5] : [d * 50 + Math.sin(q) * 34 * go, -14 - Math.max(0, Math.cos(q)) * 24 * go]} bend={sag > 0.5 ? d * -44 : 0} w={11} ink={INKY} hand={2} r={17} hc="#ffd35c" />;
        })}
      <g transform={`translate(0 ${up - bob}) scale(${1 + sag * 0.12} ${1 - sag * 0.2}) rotate(${sn(t, 2.2) * 2})`}>
        <path d="M-150 -40A74 74 0 0 1 -150 -176A88 88 0 0 1 -50 -262A98 98 0 0 1 110 -240A84 84 0 0 1 168 -110A76 76 0 0 1 96 -6A120 60 0 0 1 -90 -4A70 70 0 0 1 -150 -40Z" fill="url(#gCloud)" stroke={INKY} strokeWidth={7} />
        {[[-52, -214, -14], [0, -224, 0], [52, -212, 12], [104, -196, 20]].map(([X, Y, r], i) => (
          <Mini key={i} x={X - 26} y={Y + 6} r={36} a={r} o={1 - sag * 0.35} />
        ))}
        <g transform="translate(-2 -100)">
          <Mug t={t} r={104} mood={mood} lx={lx} ly={ly} skin="#f6fbff" ink={INKY} seed={4} cheek="#ff8fb0" />
        </g>
        <Words x={-2} y={-24} s={34} c="#e2487c">
          1 kilo
        </Words>
        <Limb a={[-150, -96]} b={sag > 0.5 ? [-150, -20] : [-196, -70 + sn(t, 1.4) * 16]} bend={16} w={11} ink={INKY} hand={1} r={16} />
        <Limb a={[158, -90]} b={cup > 0 ? [206, -120] : sag > 0.5 ? [160, -20] : [206, -70 - sn(t, 1.4) * 16]} bend={-16} w={11} ink={INKY} hand={1} r={16} />
        {cup > 0 && (
          <g transform={`translate(212 -138) scale(${cup})`}>
            <path d="M-24 -56L-18 10H18L24 -56Z" fill="#eafaff" stroke={INKY} strokeWidth={5} />
            <path d="M-21 -30L-17 7H17L21 -30Z" fill="#6ec5f0" />
            <path d="M4 0L20 -92l18 -8" fill="none" stroke="#e2487c" strokeWidth={7} />
          </g>
        )}
      </g>
    </g>
  );
};

/* ---- the seller's (imagined) wheel ---- */
const SLOTS = ['50', '400', '9', 'melon', '300', '20', '150', '77', '999', '200'];
export const MELON = 3;
export const Wheel: React.FC<{t: number; x: number; y: number; r?: number; a: number}> = ({t, x, y, r = 300, a}) => {
  const C = ['#ffd35c', '#ff9fb4', '#8cd3ee', '#c9f0a8', '#c9b6f3'];
  const w = (2 * Math.PI) / 10;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <path d={`M-150 ${r * 1.36}L-34 0H34L150 ${r * 1.36}Z`} fill="url(#gWood2)" stroke={INKY} strokeWidth={8} />
      <circle r={r + 24} fill="url(#gCream)" stroke={INKY} strokeWidth={8} />
      <g transform={`rotate(${a})`}>
        {SLOTS.map((q, i) => {
          const g = i * w - Math.PI / 2;
          return (
            <g key={i}>
              <path d={`M0 0L${Math.cos(g - w / 2) * r} ${Math.sin(g - w / 2) * r}A${r} ${r} 0 0 1 ${Math.cos(g + w / 2) * r} ${Math.sin(g + w / 2) * r}Z`} fill={C[i % 5]} stroke={INKY} strokeWidth={5} />
              <g transform={`rotate(${i * 36}) translate(0 ${-r * 0.72})`}>{q === 'melon' ? <Melon t={t} x={0} y={0} r={r * 0.17} mood="happy" /> : <Rs x={0} y={0} s={r * 0.15} v={q} />}</g>
            </g>
          );
        })}
      </g>
      {[...Array(20)].map((_, i) => (
        <circle key={i} cx={Math.cos((i * Math.PI) / 10) * (r + 12)} cy={Math.sin((i * Math.PI) / 10) * (r + 12)} r={8} fill={(i + Math.floor(t * 6)) % 2 ? '#ffd84a' : '#ff7f9c'} stroke={INKY} strokeWidth={3} />
      ))}
      <circle r={42} fill="url(#gGold)" stroke={INKY} strokeWidth={7} />
      <path d={`M-32 ${-r - 62}H32L0 ${-r + 16}Z`} fill="#e2487c" stroke={INKY} strokeWidth={7} />
    </g>
  );
};
export const Melon: React.FC<{t: number; x: number; y: number; r?: number; mood?: Feel; lx?: number; ly?: number; a?: number; face?: boolean}> = ({t, x, y, r = 120, mood = 'happy', lx = 0, ly = 0, a = 0, face = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`} strokeLinecap="round" strokeLinejoin="round">
    <ellipse rx={108} ry={98} fill="url(#gMelon)" />
    <path d="M-8 -98Q-40 -50 -24 0T-10 98M-54 -84Q-96 -40 -80 10T-46 88M40 -92Q88 -40 74 10T36 94M84 -60Q112 0 88 56" fill="none" stroke="#2f7d45" strokeWidth={13} opacity=".55" />
    <ellipse rx={108} ry={98} fill="none" stroke={INKY} strokeWidth={7} />
    <path d="M0 -98Q-6 -118 14 -126" stroke="#4a7a35" strokeWidth={11} fill="none" />
    <ellipse cx={-52} cy={-54} rx={22} ry={13} fill="#fff" opacity=".7" transform="rotate(-36 -52 -54)" />
    {face && (
      <g transform="translate(0 6)">
        <ellipse rx={64} ry={52} cy={6} fill="#a8dd78" opacity=".85" />
        <Mug t={t} r={104} mood={mood} lx={lx} ly={ly} skin="#a8dd78" ink={INKY} seed={5} />
      </g>
    )}
  </g>
);

/* ---- the Sun, who works hard ---- */
export const Sun: React.FC<{t: number; x: number; y: number; r?: number; mood?: Feel; lx?: number; ly?: number; brush?: boolean; a?: number}> = ({t, x, y, r = 130, mood = 'happy', lx = 0, ly = 0, brush, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${r / 100})`} strokeLinejoin="round" strokeLinecap="round">
    <circle r={210} fill="#fff6b0" opacity=".28" />
    <circle r={165} fill="#fff6b0" opacity=".4" />
    <g transform={`rotate(${t * 14})`}>
      {[...Array(12)].map((_, i) => (
        <path key={i} d={`M-15 -112L0 ${-156 - 12 * sn(t, 1.2, i % 2 ? 0.5 : 0)}L15 -112Z`} fill="#ffc53a" stroke="#c9780c" strokeWidth={5} transform={`rotate(${i * 30})`} />
      ))}
    </g>
    <circle r={100} fill="url(#gSun)" stroke="#c9780c" strokeWidth={6} />
    <ellipse cx={-42} cy={-56} rx={24} ry={13} fill="#fff" opacity=".8" transform="rotate(-34 -42 -56)" />
    <Mug t={t} r={110} mood={mood} lx={lx} ly={ly} skin="#ffe05a" ink="#8a4d06" seed={6} />
    <path d="M-92 -40Q0 -78 92 -40L88 -58Q0 -98 -88 -58Z" fill="#fff" stroke="#c9780c" strokeWidth={5} />
    <path d="M86 -52l34 -10 -8 26z" fill="#fff" stroke="#c9780c" strokeWidth={5} />
    <Limb a={[-96, 20]} b={[-146, 70 + sn(t, 0.7) * 12]} bend={12} w={12} ink="#8a4d06" hand={1} r={18} />
    {brush && (
      <g transform={`translate(150 74) rotate(${40 + sn(t, 0.45) * 26})`} stroke="#8a4d06" strokeWidth={5}>
        <rect x={-9} y={-10} width={18} height={92} rx={9} fill="#e2487c" />
        <rect x={-22} y={80} width={44} height={22} rx={5} fill="url(#gSteel)" />
        <path d="M-24 102H24Q28 150 0 172Q-28 150 -24 102Z" fill="#ffb52e" />
      </g>
    )}
    <Limb a={[96, 20]} b={[150, 74]} bend={-12} w={12} ink="#8a4d06" hand={1} r={18} />
  </g>
);

/* ---- small company ---- */
export const Snail: React.FC<{t: number; x: number; y: number; s?: number; go?: number; flip?: boolean; mood?: Feel}> = ({t, x, y, s = 1, go = 1, flip, mood = 'calm'}) => {
  const st = 1 + sn(t, 0.7) * 0.08 * go;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={INKY} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <Shade x={0} y={2} w={106} />
      <path d="M-108 0Q-92 -20 -50 -22H34Q48 -24 52 -58Q56 -90 84 -88Q112 -82 106 -50Q100 -12 66 0Z" fill="#bfeecb" transform={`scale(${st} ${2 - st})`} />
      {[66, 96].map((q, i) => (
        <g key={q} transform={`translate(${q} -84) rotate(${(i ? 14 : -8) + sn(t, 1.7, i * 0.3) * 6})`}>
          <path d="M0 0V-34" strokeWidth={12} />
          <path d="M0 0V-34" stroke="#bfeecb" strokeWidth={5} />
          <circle cy={-42} r={15} fill="#fff" strokeWidth={4} />
          {mood === 'hum' ? <path d="M-9 -42q9 7 18 0" fill="none" strokeWidth={4} /> : <circle cx={4} cy={-41} r={7} fill={INKY} strokeWidth={0} />}
        </g>
      ))}
      <path d="M80 -48Q92 -36 101 -50" fill="none" strokeWidth={4.5} />
      <g transform="translate(-22 -62)">
        <circle r={58} fill="url(#gVelvet)" />
        <path d="M34 6A34 34 0 1 1 4 -30A25 25 0 1 1 -18 2A15 15 0 0 1 8 8" stroke="#ffe3ec" strokeWidth={10} fill="none" />
      </g>
    </g>
  );
};
export const Calendar: React.FC<{t: number; x: number; y: number; s?: number; n: number; o?: number}> = ({t, x, y, s = 1, n, o = 1}) => {
  const i = Math.floor(n),
    p = n - i;
  const page = (k: number) => (
    <g>
      <rect x={-120} y={-86} width={240} height={226} rx={14} fill="#fff" stroke={INKY} strokeWidth={7} />
      <Words x={0} y={-40} s={42} c={INKY}>
        WEEK
      </Words>
      <Words x={0} y={56} s={130} c="#e2487c">
        {String(k)}
      </Words>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${sn(t, 3) * 2}) scale(${s})`} opacity={o}>
      <rect x={-120} y={-76} width={246} height={226} rx={14} fill={INKY} opacity=".18" />
      {page(i + 2)}
      {p < 0.98 && <g transform={`translate(${p * p * 420} ${-86 + p * p * 460}) rotate(${p * p * 120}) scale(1 ${1 - 0.3 * p}) translate(0 86)`}>{page(i + 1)}</g>}
      <rect x={-132} y={-134} width={264} height={58} rx={16} fill="#57b7e8" stroke={INKY} strokeWidth={7} />
      {[-70, 0, 70].map((q) => (
        <path key={q} d={`M${q} -152V-108`} stroke={INKY} strokeWidth={12} strokeLinecap="round" />
      ))}
    </g>
  );
};
export const Tick: React.FC<{t: number; x: number; y: number; s?: number; on: number; name: string; c?: string}> = ({t, x, y, s = 1, on, name, c = '#2f9e5b'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-140} y={66} width={280} height={66} rx={20} fill="#fff" stroke={INKY} strokeWidth={6} />
    <Words x={0} y={99} s={42}>
      {name}
    </Words>
    <circle r={76} fill="#fff" stroke={INKY} strokeWidth={7} />
    <circle r={60} fill={on > 0 ? '#4fc97a' : '#e9eef6'} />
    {on > 0 && <circle r={76 + 30 * on * Math.abs(sn(t, 1.6))} fill="none" stroke="#4fc97a" strokeWidth={6} opacity=".45" />}
    <g transform={`scale(${Math.max(0, on)}) rotate(${(1 - on) * -40})`}>
      <path d="M-28 2L-8 24L32 -24" fill="none" stroke="#fff" strokeWidth={18} />
    </g>
    {on <= 0 && <path d="M-16 0H16" stroke="#b7c2d4" strokeWidth={13} />}
  </g>
);
/** his purse: empty, except for one polite moth */
export const Purse: React.FC<{t: number; x: number; y: number; s?: number; open: number; moth: number}> = ({t, x, y, s = 1, open, moth}) => {
  const f = Math.abs(Math.sin(t * 19));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKY} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-96 -40Q0 ${-70 - open * 40} 96 -40L84 ${-20}H-84Z`} fill="#8a3f5c" />
      <path d="M-96 -40Q-140 90 -60 110H60Q140 90 96 -40Q0 -8 -96 -40Z" fill="url(#gVelvet)" />
      <path d="M-96 -40Q0 -8 96 -40" fill="none" stroke={INKY} strokeWidth={22} />
      <path d="M-96 -40Q0 -8 96 -40" fill="none" stroke="#ffd84a" strokeWidth={11} />
      <g transform={`rotate(${-open * 28} -96 -40)`}>
        <path d="M-96 -40Q0 -78 96 -40" fill="none" stroke={INKY} strokeWidth={22} />
        <path d="M-96 -40Q0 -78 96 -40" fill="none" stroke="#ffd84a" strokeWidth={11} />
        <circle cx={0} cy={-72} r={15} fill="url(#gGold)" strokeWidth={5} />
      </g>
      {moth > 0 && (
        <g transform={`translate(${26 + sn(t, 1.3) * 10} ${-70 - moth * 150 + sn(t, 0.8) * 8}) scale(${0.6 + moth * 0.5}) rotate(${sn(t, 1.1) * 7})`} strokeWidth={5}>
          {[-1, 1].map((d) => (
            <g key={d} transform={`scale(${d * (0.4 + 0.6 * f)} 1)`}>
              <path d="M6 -10Q60 -70 84 -26Q86 10 8 12Z" fill="#fff0cf" />
              <path d="M6 10Q56 14 52 48Q26 60 6 24Z" fill="#ffd9a0" />
              <circle cx={56} cy={-24} r={9} fill="#ff9fb4" strokeWidth={3} />
            </g>
          ))}
          <ellipse cy={8} rx={14} ry={32} fill="#c9a06a" />
          <circle cy={-32} r={24} fill="#f0d6a4" />
          <circle cx={-8} cy={-34} r={5} fill={INKY} strokeWidth={0} />
          <circle cx={9} cy={-34} r={5} fill={INKY} strokeWidth={0} />
          <path d="M-6 -22Q0 -17 6 -22" fill="none" strokeWidth={4} />
          <path d="M-8 -54Q-16 -74 -28 -76M8 -54Q16 -74 28 -76" fill="none" strokeWidth={4} />
          {/* a salute */}
          <path d="M10 -2Q46 -8 20 -44" fill="none" strokeWidth={6} />
        </g>
      )}
    </g>
  );
};
/** a stopwatch; m = minutes gone, out of 60 on the face */
export const Watch: React.FC<{x: number; y: number; s?: number; m: number; p?: number}> = ({x, y, s = 1, m, p = 1}) => {
  const g = (m / 60) * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * p})`} stroke={INKY} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-18} y={-168} width={36} height={34} rx={8} fill="#ff7f6a" />
      <path d="M96 -104L114 -122" strokeWidth={20} />
      <circle r={136} fill="#fff" />
      <path d={`M0 0V-112A112 112 0 0 1 ${Math.sin(g) * 112} ${-Math.cos(g) * 112}Z`} fill="#ffd35c" strokeWidth={0} />
      {[...Array(12)].map((_, i) => (
        <path key={i} d={`M0 -112V${i % 3 ? -100 : -90}`} transform={`rotate(${i * 30})`} strokeWidth={6} />
      ))}
      <path d={`M0 12L${Math.sin(g) * 100} ${-Math.cos(g) * 100}`} stroke="#e2487c" strokeWidth={11} />
      <circle r={12} fill={INKY} />
    </g>
  );
};
export const Paddle: React.FC<{x: number; y: number; a?: number; s?: number; c?: string}> = ({x, y, a = 0, s = 1, c = '#ff6f61'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INKY} strokeWidth={6} strokeLinejoin="round">
    <rect x={-11} y={-46} width={22} height={70} rx={8} fill="url(#gWood)" />
    <ellipse cy={-98} rx={54} ry={62} fill={c} />
    <path d="M-38 -58Q0 -40 38 -58L22 -36H-22Z" fill="url(#gWood)" strokeWidth={5} />
    <ellipse cx={-18} cy={-120} rx={14} ry={9} fill="#fff" opacity=".5" strokeWidth={0} transform="rotate(-30 -18 -120)" />
  </g>
);
/** a cloth-covered market table; the top front edge is at y */
export const Table: React.FC<{x: number; y: number; w: number; h: number; c?: string}> = ({x, y, w, h, c = '#ffd35c'}) => {
  const n = Math.round(w / 90);
  return (
    <g strokeLinejoin="round" stroke={INKY} strokeWidth={6}>
      <Shade x={x} y={y + h} w={w * 0.56} />
      <path d={`M${x - w / 2} ${y}H${x + w / 2}L${x + w / 2 + 14} ${y + h}H${x - w / 2 - 14}Z`} fill="url(#gWhite)" />
      {[...Array(n)].map((_, i) => (
        <path key={i} d={`M${x - w / 2 + ((i + 0.5) * w) / n} ${y + 66}L${x - (w / 2 + 12) + ((i + 0.5) * (w + 24)) / n} ${y + h}`} strokeWidth={4} opacity=".14" />
      ))}
      <path d={`M${x - w / 2 - 14} ${y - 26}H${x + w / 2 + 14}V${y + 34}${[...Array(n)].map((_, i) => `q${-(w + 28) / n / 2} 42 ${-(w + 28) / n} 0`).join('')}Z`} fill={c} />
      <path d={`M${x - w / 2 - 14} ${y - 26}L${x - w / 2 + 26} ${y - 62}H${x + w / 2 - 26}L${x + w / 2 + 14} ${y - 26}Z`} fill="#fff6de" />
    </g>
  );
};
/** a round window that opens on another place */
export const Iris: React.FC<{id: string; x: number; y: number; p: number; children: any; c?: string; r?: number}> = ({id, x, y, p, children, c = '#ffd35c', r = 2100}) =>
  p <= 0 ? null : (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * r} />
      </clipPath>
      <g clipPath={p < 1 ? `url(#${id})` : undefined}>{children}</g>
      {p < 1 && <circle cx={x} cy={y} r={p * r} fill="none" stroke={c} strokeWidth={30 * (1 - p) + 10} />}
    </g>
  );
export const Leaf: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => (
  <path transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} d="M0 0Q34 -46 100 -34Q70 18 0 0ZM6 -2Q50 -24 84 -28" fill="url(#gLeaf)" stroke="#2f5a28" strokeWidth={4} strokeLinejoin="round" />
);
