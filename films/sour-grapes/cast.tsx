// The cast and props of "Why Did the Grapes Suddenly Become Sour?". Meher and the fox are painted (pictures.json);
// everything they hold, wear on their feet or think is drawn here, in the same warm outline and light from the upper left.
import React from 'react';
import {Eye, Glow, Pic, Spark, Txt, back, blink, cl, eio, eo, fontFamily, hOf, mix, mixc, pr, rnd, sn} from '@kit';

export const INK = '#4a1f14'; // the warm dark outline of the paintings
export const NAVY = '#1d2350';
export const PINK = '#f0559a';
export const MARI = '#ffb21f';
export const ROSE = '#f7a6b8';
export const ROYAL = '#2d4fb8';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
export const fade = (t: number, a: number, b: number, d = 0.25) => pr(t, a, a + d) * (1 - pr(t, b - d, b));

/** shading used by the props: put one <Paint/> in every scene */
export const Paint: React.FC = () => (
  <defs>
    <linearGradient id="gGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff2a8" />
      <stop offset=".45" stopColor="#f5b928" />
      <stop offset="1" stopColor="#a8650e" />
    </linearGradient>
    <linearGradient id="gSilver" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#8d9aa6" />
      <stop offset=".3" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#c3ccd4" />
      <stop offset="1" stopColor="#7d8995" />
    </linearGradient>
    <linearGradient id="gMarble" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f6ede2" />
      <stop offset="1" stopColor="#ddcbb6" />
    </linearGradient>
    <linearGradient id="gWood" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#d38c4c" />
      <stop offset=".5" stopColor="#a65e2a" />
      <stop offset="1" stopColor="#6e3714" />
    </linearGradient>
    <linearGradient id="gNote" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#e9f5d8" />
      <stop offset=".6" stopColor="#bcdcae" />
      <stop offset="1" stopColor="#8fbf86" />
    </linearGradient>
    <linearGradient id="gBox" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff8cc0" />
      <stop offset="1" stopColor="#c8306f" />
    </linearGradient>
    <linearGradient id="gCard" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fffdf5" />
      <stop offset="1" stopColor="#f3e3c8" />
    </linearGradient>
    <radialGradient id="gGrape" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#d9a6ff" />
      <stop offset=".5" stopColor="#8a3fc4" />
      <stop offset="1" stopColor="#4a1670" />
    </radialGradient>
    <radialGradient id="gSour" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffc8" />
      <stop offset=".5" stopColor="#e8e23a" />
      <stop offset="1" stopColor="#9aa012" />
    </radialGradient>
    <radialGradient id="gGreen" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#e9ffc0" />
      <stop offset=".5" stopColor="#8fd14f" />
      <stop offset="1" stopColor="#4f8a1f" />
    </radialGradient>
    <radialGradient id="gThought" cx=".4" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".7" stopColor="#fff6ec" />
      <stop offset="1" stopColor="#f6dcef" />
    </radialGradient>
    <radialGradient id="gFire" cx=".5" cy=".7" r=".7">
      <stop offset="0" stopColor="#fff6a0" />
      <stop offset=".5" stopColor="#ff9d2a" />
      <stop offset="1" stopColor="#f0402a" />
    </radialGradient>
  </defs>
);

/* ---------------- Meher ---------------- */
export type MId = 'meher_proud' | 'meher_wince' | 'meher_argue' | 'meher_think' | 'meher_run';
export type MMood = 'calm' | 'grin' | 'wince' | 'shock' | 'sly' | 'happy' | 'talk' | 'think' | 'cross';
/** where the face goes in each painting: the point between the eyes (or the one eye, side-on), half the eye gap, lean */
const FACE: Record<MId, {x: number; y: number; g: number; side?: boolean; tilt?: number; far?: number}> = {
  meher_proud: {x: 312, y: 182, g: 37},
  meher_wince: {x: 350, y: 198, g: 31, tilt: -10, far: 0.85},
  meher_argue: {x: 652, y: 180, g: 30, side: true},
  meher_think: {x: 286, y: 190, g: 34, tilt: -6, far: 0.9},
  meher_run: {x: 858, y: 182, g: 30, side: true},
};
const RULER = 1420; // meher_proud's height in pixels: h on screen means this
const SKIN = '#d9915f';
const realW = (id: string) => ({meher_proud: 634, meher_wince: 1038, meher_argue: 1018, meher_think: 673, meher_run: 1097, fox_jump: 1374, fox_walk: 1082})[id] as number;
const realH = (id: string) => (realW(id) * hOf(id, 1000)) / 1000;

/** the face drawn on Meher's blank painted face */
const MFace: React.FC<{t: number; id: MId; mood: MMood; lx: number; ly: number; seed: number}> = ({t, id, mood, lx, ly, seed}) => {
  const f = FACE[id],
    g = f.g,
    r = g * 0.54,
    shut = mood === 'happy' ? 1 : blink(t, seed),
    browY = mood === 'shock' ? -r * 2.5 : mood === 'cross' || mood === 'wince' ? -r * 1.6 : -r * 2.05;
  const brow = (x: number, d: number) => {
    const tilt = mood === 'cross' ? d * 16 : mood === 'wince' ? d * -18 : mood === 'sly' ? d * -10 : mood === 'think' ? d * -8 : d * 4;
    return <rect key={'b' + d} x={x - r * 1.05} y={browY - r * 0.2} width={r * 2.1} height={r * 0.42} rx={r * 0.21} fill="#1e1416" transform={`rotate(${tilt} ${x} ${browY})`} />;
  };
  const eye = (x: number, d: number, k = 1) =>
    mood === 'wince' ? (
      <path key={'e' + d} d={`M${x - r * 0.9 * d} ${-r * 0.5}L${x + r * 0.6 * d} 0L${x - r * 0.9 * d} ${r * 0.5}`} stroke="#1e1416" strokeWidth={r * 0.34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <Eye key={'e' + d} x={x} y={0} r={r * k * (mood === 'shock' ? 1.15 : 1)} ry={r * 1.25 * (mood === 'shock' ? 1.2 : 1)} lx={lx} ly={ly} p={mood === 'shock' ? 0.42 : 0.62} skin={SKIN} closed={shut} happy={mood === 'happy'} lid={mood === 'sly' ? 0.45 : mood === 'think' ? 0.15 : 0} pc="#24140e" w="#fffaf0" line="#1e1416" />
    );
  const mx = f.side ? g * 0.62 : 0,
    my = g * 1.55,
    mw = f.side ? g * 0.8 : g * 1.2;
  const mouth = (() => {
    const c = '#8a2a35';
    if (mood === 'grin')
      return (
        <g>
          <path d={`M${mx - mw * 0.75} ${my - 4}Q${mx} ${my + mw * 0.75} ${mx + mw * 0.75} ${my - 4}Z`} fill="#fff" stroke={c} strokeWidth={r * 0.28} strokeLinejoin="round" />
          <path d={`M${mx - mw * 0.6} ${my + 4}H${mx + mw * 0.6}`} stroke="#e8c8c0" strokeWidth={2} />
        </g>
      );
    if (mood === 'wince') return <path d={`M${mx - mw * 0.5} ${my + 4}q${mw * 0.17} ${-g * 0.25} ${mw * 0.33} 0t${mw * 0.33} 0t${mw * 0.33} 0`} stroke={c} strokeWidth={r * 0.3} fill="none" strokeLinecap="round" />;
    if (mood === 'shock') return <ellipse cx={mx} cy={my + 4} rx={mw * 0.2} ry={mw * 0.26} fill="#6b2230" />;
    if (mood === 'talk') {
      const o = Math.abs(Math.sin(t * 11)) * 0.7 + 0.15;
      return <ellipse cx={mx} cy={my} rx={mw * 0.3} ry={mw * 0.22 * o + 1} fill="#7a2232" stroke={c} strokeWidth={2} />;
    }
    if (mood === 'happy') return <path d={`M${mx - mw * 0.45} ${my - 3}Q${mx} ${my + mw * 0.55} ${mx + mw * 0.45} ${my - 3}Z`} fill="#7a2232" stroke={c} strokeWidth={r * 0.2} strokeLinejoin="round" />;
    if (mood === 'cross') return <path d={`M${mx - mw * 0.35} ${my + 5}Q${mx} ${my - g * 0.3} ${mx + mw * 0.35} ${my + 5}`} stroke={c} strokeWidth={r * 0.3} fill="none" strokeLinecap="round" />;
    if (mood === 'sly' || mood === 'think') return <path d={`M${mx - mw * 0.3} ${my}Q${mx + mw * 0.1} ${my + g * 0.35} ${mx + mw * 0.4} ${my - g * 0.22}`} stroke={c} strokeWidth={r * 0.3} fill="none" strokeLinecap="round" />;
    return <path d={`M${mx - mw * 0.35} ${my}Q${mx} ${my + g * 0.4} ${mx + mw * 0.35} ${my}`} stroke={c} strokeWidth={r * 0.3} fill="none" strokeLinecap="round" />;
  })();
  if (f.side)
    return (
      <g transform={`translate(${f.x} ${f.y})`}>
        <ellipse cx={g * 0.1} cy={g * 0.85} rx={r * 0.9} ry={r * 0.55} fill="#f0584a" opacity=".3" />
        {eye(0, 1, 0.85)}
        {brow(0, 1)}
        {mouth}
      </g>
    );
  const far = f.far || 1;
  return (
    <g transform={`translate(${f.x} ${f.y}) rotate(${f.tilt || 0})`}>
      {[-1, 1].map((d) => (
        <ellipse key={d} cx={d * g * 1.45} cy={g * 0.9} rx={r * 0.95} ry={r * 0.55} fill="#f0584a" opacity=".3" />
      ))}
      {eye(-g, -1, far)}
      {eye(g, 1)}
      {brow(-g, -1)}
      {brow(g, 1)}
      {mouth}
    </g>
  );
};

/** Meher. x, y = the point between her feet; h = how tall she stands (all poses share one scale) */
export const Meher: React.FC<{t: number; id?: MId; x: number; y: number; h: number; mood?: MMood; lx?: number; ly?: number; flip?: boolean; a?: number; o?: number; seed?: number; sq?: number}> = ({
  t, id = 'meher_proud', x, y, h, mood = 'calm', lx = 0, ly = 0, flip, a = 0, o = 1, seed = 0.3, sq = 0,
}) => {
  if (o <= 0) return null;
  const k = h / RULER,
    W = realW(id),
    H = realH(id),
    br = 1 + sn(t, 2.9, seed) * 0.004 + sq;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * br}) translate(${-W / 2} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      <MFace t={t} id={id} mood={mood} lx={lx} ly={ly} seed={seed} />
    </g>
  );
};
/** where a pixel of one of Meher's pictures lands on screen */
export const mAt = (id: MId | 'fox_walk' | 'fox_jump', x: number, y: number, h: number, px: number, py: number, flip = false): [number, number] => {
  const k = id.startsWith('fox') ? h / 945 : h / RULER;
  return [x + (flip ? -1 : 1) * (px - realW(id) / 2) * k, y - (realH(id) - py) * k];
};
/** a soft shadow on the floor */
export const Shadow: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.28}) => <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.07} fill="#6a2a3a" opacity={o} />;

/* ---------------- the fox (his face is painted: nothing is drawn on it) ---------------- */
/** h = how tall the walking fox stands; x, y = between his feet (walk) or his middle (jump) */
export const Fox: React.FC<{t: number; id?: 'fox_walk' | 'fox_jump'; x: number; y: number; h: number; flip?: boolean; a?: number; o?: number; nose?: number}> = ({t, id = 'fox_walk', x, y, h, flip, a = 0, o = 1, nose = 0}) => {
  if (o <= 0) return null;
  const k = h / 945,
    W = realW(id),
    H = realH(id);
  const oy = id === 'fox_jump' ? H / 2 : H;
  return (
    <g opacity={cl(o)} transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.4) * 0.005)}) translate(${-W / 2} ${-oy})`}>
      {id === 'fox_walk' ? (
        <g>
          {/* the head can lift or lower its nose: the picture is split at the neck */}
          <defs>
            <clipPath id="foxBody">
              <path d="M0 470L120 470L250 360L330 300L460 250L600 0H1082V945H0Z" />
            </clipPath>
            <clipPath id="foxHead">
              <path d="M0 0H600L460 250L330 300L250 360L120 470H0Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#foxBody)">
            <Pic id={id} x={0} y={0} w={W} />
          </g>
          <g transform={`rotate(${nose} 250 380)`} clipPath="url(#foxHead)">
            <Pic id={id} x={0} y={0} w={W} />
          </g>
        </g>
      ) : (
        <Pic id={id} x={0} y={0} w={W} />
      )}
    </g>
  );
};

/* ---------------- props ---------------- */
/** the gold sandals, side-on, toe to the right. hurt = red throb */
export const Sandal: React.FC<{t: number; x: number; y: number; s?: number; hurt?: number; shine?: number; flip?: boolean}> = ({t, x, y, s = 1, hurt = 0, shine = 0, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={6} rx={92} ry={10} fill="#5a2030" opacity=".25" />
    {/* heel and sole */}
    <path d="M-80 -2L-78 -46L-56 -46L-50 -8Z" fill="url(#gGold)" stroke={INK} strokeWidth={4} />
    <path d="M-86 -6Q-90 -16 -76 -16Q-20 -12 60 -8Q92 -6 92 0Q88 6 60 6L-70 4Q-86 4 -86 -6Z" fill="#c98a2a" stroke={INK} strokeWidth={4} />
    <path d="M-80 -14Q0 -12 70 -6" stroke="#fff2b0" strokeWidth={3} fill="none" opacity=".8" />
    {/* straps */}
    <path d="M-62 -16Q-58 -62 -26 -62Q-6 -60 -12 -14" stroke={INK} strokeWidth={14} fill="none" />
    <path d="M-62 -16Q-58 -62 -26 -62Q-6 -60 -12 -14" stroke="url(#gGold)" strokeWidth={9} fill="none" />
    <path d="M18 -10Q34 -46 64 -10" stroke={INK} strokeWidth={14} fill="none" />
    <path d="M18 -10Q34 -46 64 -10" stroke="url(#gGold)" strokeWidth={9} fill="none" />
    <path d="M-26 -14Q4 -40 36 -12" stroke={INK} strokeWidth={12} fill="none" />
    <path d="M-26 -14Q4 -40 36 -12" stroke="#ffd94a" strokeWidth={7} fill="none" />
    {[[-26, -62], [6, -28], [40, -30]].map(([a, b], i) => (
      <circle key={i} cx={a} cy={b} r={7} fill="#ff4f8a" stroke={INK} strokeWidth={2.5} />
    ))}
    {shine > 0 && <Spark x={30 + sn(t, 1.3) * 6} y={-44} r={22 * shine * (0.7 + 0.3 * Math.abs(sn(t, 0.8)))} c="#fffbe0" />}
    {hurt > 0 &&
      [0, 1].map((i) => {
        const q = (t * 1.6 + i * 0.5) % 1;
        return <ellipse key={i} cx={-10} cy={-20} rx={60 + q * 90} ry={(60 + q * 90) * 0.5} fill="none" stroke="#ff3b3b" strokeWidth={8 * (1 - q)} opacity={hurt * (1 - q)} />;
      })}
  </g>
);
/** flat embroidered slippers (juttis), side-on */
export const Jutti: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round">
    <ellipse cy={5} rx={80} ry={8} fill="#5a2030" opacity=".22" />
    <path d="M-70 0Q-76 -30 -50 -34Q0 -44 50 -24Q74 -18 86 -30Q84 -6 70 0Z" fill="#e0306f" stroke={INK} strokeWidth={4} />
    <path d="M-40 -32Q10 -38 50 -22" stroke="#ffd34a" strokeWidth={6} fill="none" strokeDasharray="2 9" strokeLinecap="round" />
    {[-20, 10, 38].map((q) => (
      <circle key={q} cx={q} cy={-14} r={5} fill="#ffe27a" />
    ))}
    <path d="M-72 0H72" stroke={INK} strokeWidth={6} />
  </g>
);
/** the pink shoebox; lid 0 = shut, 1 = open */
export const ShoeBox: React.FC<{t: number; x: number; y: number; s?: number; lid?: number; full?: boolean; a?: number}> = ({t, x, y, s = 1, lid = 0, full, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={8} rx={130} ry={14} fill="#5a2030" opacity=".22" />
    {full && (
      <g transform="translate(0 -70) scale(.7)">
        <Sandal t={t} x={-20} y={0} />
      </g>
    )}
    <path d="M-120 -80H120V0H-120Z" fill="url(#gBox)" stroke={INK} strokeWidth={5} />
    <path d="M-30 -80V0M30 -80V0" stroke="#ffd94a" strokeWidth={10} />
    <g transform={`rotate(${-lid * 70} -128 -86)`}>
      <path d="M-128 -100H128V-76H-128Z" fill="#ff7ab0" stroke={INK} strokeWidth={5} />
      <path d="M-30 -100V-76M30 -100V-76" stroke="#ffd94a" strokeWidth={10} />
    </g>
  </g>
);
/** the judge's gavel, with a face */
export const Gavel: React.FC<{t: number; x: number; y: number; a: number; s?: number; mood?: 'calm' | 'shock' | 'sly'}> = ({t, x, y, a, s = 1, mood = 'calm'}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a} 190 0)`} strokeLinejoin="round">
    <rect x={-10} y={-10} width={200} height={22} rx={10} fill="url(#gWood)" stroke={INK} strokeWidth={5} transform="rotate(0)" />
    <rect x={-75} y={-85} width={90} height={170} rx={22} fill="url(#gWood)" stroke={INK} strokeWidth={6} />
    {[-70, 58].map((q) => (
      <rect key={q} x={-79} y={q} width={98} height={14} rx={5} fill="#f2c25a" stroke={INK} strokeWidth={4} />
    ))}
    <rect x={-62} y={-70} width={14} height={120} rx={7} fill="#fff" opacity=".3" />
    <g transform="translate(-30 0)">
      {[-22, 22].map((d) =>
        mood === 'sly' ? (
          <path key={d} d={`M${d - 9} -6q9 -6 18 0`} stroke="#2a120a" strokeWidth={5} fill="none" strokeLinecap="round" />
        ) : (
          <g key={d}>
            <ellipse cx={d} cy={-6} rx={mood === 'shock' ? 11 : 9} ry={mood === 'shock' ? 13 : 11} fill="#fffaf0" stroke="#2a120a" strokeWidth={3} />
            <circle cx={d + 2} cy={-5} r={5} fill="#2a120a" />
          </g>
        ),
      )}
      {mood === 'shock' ? <ellipse cy={22} rx={7} ry={9} fill="#5a1a1a" /> : <path d="M-12 18q12 9 24 0" stroke="#2a120a" strokeWidth={4} fill="none" strokeLinecap="round" />}
      <path d="M-34 -24q8 -8 16 0M18 -24q8 -8 16 0" stroke="#2a120a" strokeWidth={4} fill="none" strokeLinecap="round" opacity={blink(t, 2) > 0.5 ? 0 : 1} />
    </g>
  </g>
);
/** a halo over a head that blinks on */
export const Halo: React.FC<{t: number; x: number; y: number; on: number; s?: number}> = ({t, x, y, on, s = 1}) =>
  on <= 0 ? null : (
    <g transform={`translate(${x} ${y + sn(t, 1.6) * 6}) scale(${s * on})`} opacity={cl(on)}>
      <Glow x={0} y={0} r={130} c="#fff2a0" o={0.6} />
      <ellipse rx={78} ry={20} fill="none" stroke="#a87010" strokeWidth={22} />
      <ellipse rx={78} ry={20} fill="none" stroke="#ffe066" strokeWidth={13} />
      <ellipse cx={-30} cy={-14} rx={18} ry={4} fill="#fff" opacity=".8" />
    </g>
  );
/** a bunch of grapes. tone: 0 purple, 1 sour yellow */
export const Grapes: React.FC<{t: number; x: number; y: number; s?: number; tone?: number; face?: 'sour' | 'happy' | null; n?: number; a?: number}> = ({t, x, y, s = 1, tone = 0, face = null, n = 4, a = 0}) => {
  const rows: number[] = [];
  for (let i = n; i >= 1; i--) rows.push(i);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + sn(t, 3.1) * 2}) scale(${s})`} strokeLinejoin="round">
      <path d="M0 -40Q4 -70 -10 -88" stroke="#6b4420" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M0 -60Q30 -96 66 -70Q40 -50 0 -60Z" fill="#7fbf3a" stroke={INK} strokeWidth={4} />
      {rows.map((c, ri) =>
        [...Array(c)].map((_, j) => {
          const gx = (j - (c - 1) / 2) * 34,
            gy = -30 + ri * 30;
          return (
            <g key={ri + '_' + j}>
              <circle cx={gx} cy={gy} r={19} fill={tone > 0.5 ? 'url(#gSour)' : 'url(#gGrape)'} stroke={INK} strokeWidth={3} />
              <circle cx={gx - 6} cy={gy - 7} r={5} fill="#fff" opacity=".65" />
            </g>
          );
        }),
      )}
      {face && (
        <g transform="translate(0 20)">
          {face === 'sour' ? (
            <g stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round">
              <path d="M-26 -10l14 6M26 -10l-14 6" />
              <path d="M-16 16q8 -8 16 0t16 0" />
            </g>
          ) : (
            <g stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round">
              <path d="M-24 -6q6 -8 12 0M12 -6q6 -8 12 0" />
              <path d="M-14 10q14 14 28 0" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};
/** a thought cloud with a word or a picture inside; tail points to (tx, ty) relative */
export const Thought: React.FC<{t: number; x: number; y: number; w: number; h: number; s?: number; tail?: [number, number] | null; seed?: number; c?: string; edge?: string; children?: any}> = ({
  t, x, y, w, h, s = 1, tail = null, seed = 0, c = 'url(#gThought)', edge = INK, children,
}) => {
  if (s <= 0) return null;
  const n = 11,
    pts = [...Array(n)].map((_, i) => {
      const g = (i / n) * Math.PI * 2;
      return [Math.cos(g) * w * 0.5, Math.sin(g) * h * 0.5, 0.26 + 0.08 * rnd(i + seed)];
    });
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.3, seed) * 5}) scale(${s})`}>
      {tail &&
        [0.35, 0.6, 0.82].map((q, i) => (
          <circle key={i} cx={tail[0] * q} cy={tail[1] * q + h * 0.4 * (1 - q)} r={(1 - q) * 30 + 8} fill={c} stroke={edge} strokeWidth={5} />
        ))}
      <g>
        {pts.map(([px, py, k], i) => (
          <circle key={i} cx={px * 0.82} cy={py * 0.78} r={Math.min(w, h) * k} fill={c} stroke={edge} strokeWidth={6} />
        ))}
        <ellipse rx={w * 0.47} ry={h * 0.42} fill={c} />
        {pts.map(([px, py, k], i) => (
          <circle key={'f' + i} cx={px * 0.82} cy={py * 0.78} r={Math.min(w, h) * k - 3} fill={c} />
        ))}
      </g>
      {children}
    </g>
  );
};
/** words on a small card with a dark edge, for the few words on screen */
export const Card: React.FC<{x: number; y: number; s?: number; c?: string; fg?: string; a?: number; k?: number; children: string}> = ({x, y, s = 46, c = '#fffaf0', fg = NAVY, a = 0, k = 1, children}) => {
  if (k <= 0) return null;
  const w = [...children].reduce((n, ch) => n + (/[MW]/.test(ch) ? 0.95 : /[iIl.,:!' ]/.test(ch) ? 0.34 : /[A-Z0-9$]/.test(ch) ? 0.74 : 0.6), 0) * s + s * 1.1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}>
      <rect x={-w / 2 + 6} y={-s * 0.85 + 8} width={w} height={s * 1.7} rx={s * 0.45} fill="#5a2030" opacity=".25" />
      <rect x={-w / 2} y={-s * 0.85} width={w} height={s * 1.7} rx={s * 0.45} fill={c} stroke={NAVY} strokeWidth={5} />
      <text textAnchor="middle" y={s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};
/** a dollar note of 1959 (simplified, not a copy of a real one) */
export const Note: React.FC<{x: number; y: number; s?: number; a?: number; curl?: number; v?: string; face?: 'proud' | 'sad' | null}> = ({x, y, s = 1, a = 0, curl = 0, v = '1', face = null}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d={`M-110 -48H110V${48 - curl * 30}Q${110 - curl * 40} ${48 + curl * 10} ${80 - curl * 30} 48H-110Z`} fill="url(#gNote)" stroke="#2f5a32" strokeWidth={5} />
    <rect x={-96} y={-36} width={192} height={72} rx={8} fill="none" stroke="#4f8a4f" strokeWidth={3} />
    <ellipse rx={30} ry={30} fill="#d6ecc4" stroke="#4f8a4f" strokeWidth={3} />
    <text x={-70} y={-8} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={26} fill="#2f5a32">
      {v}
    </text>
    <text x={70} y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={26} fill="#2f5a32">
      {v}
    </text>
    {face ? (
      <g stroke="#1f3a22" strokeWidth={4} fill="none" strokeLinecap="round">
        <circle cx={-10} cy={-6} r={3} fill="#1f3a22" />
        <circle cx={10} cy={-6} r={3} fill="#1f3a22" />
        <path d={face === 'proud' ? 'M-10 8q10 9 20 0' : 'M-10 13q10 -8 20 0'} />
      </g>
    ) : (
      <text y={11} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={32} fill="#2f5a32">
        $
      </text>
    )}
  </g>
);
/** a fat stack of notes; n notes tall */
export const Stack: React.FC<{x: number; y: number; n?: number; s?: number}> = ({x, y, n = 20, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={8} rx={130} ry={14} fill="#3a2a10" opacity=".25" />
    {[...Array(n)].map((_, i) => (
      <g key={i} transform={`translate(${(rnd(i) - 0.5) * 10} ${-i * 7}) scale(1 .45)`}>
        <rect x={-110} y={-48} width={220} height={96} fill={i % 2 ? '#bfdcae' : '#cfe7bf'} stroke="#2f5a32" strokeWidth={6} />
      </g>
    ))}
    <g transform={`translate(0 ${-n * 7 - 4})`}>
      <Note x={0} y={0} s={1} />
      <rect x={-20} y={-50} width={40} height={100} fill="#ffcf4a" stroke={INK} strokeWidth={3} />
    </g>
  </g>
);
/** a wall clock face drawn over a painted one; mins = minutes past seven (or any hour) */
export const ClockFace: React.FC<{x: number; y: number; r: number; h: number; m: number; ring?: string}> = ({x, y, r, h, m, ring = 'url(#gGold)'}) => {
  const ha = ((h % 12) + m / 60) * 30,
    ma = m * 6;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round">
      <circle r={r * 1.12} fill={ring} stroke={INK} strokeWidth={r * 0.04} />
      <circle r={r} fill="#fffaf0" stroke={INK} strokeWidth={r * 0.03} />
      {[...Array(12)].map((_, i) => (
        <rect key={i} x={-r * 0.025} y={-r * 0.92} width={r * 0.05} height={i % 3 ? r * 0.1 : r * 0.18} fill="#3a2a20" transform={`rotate(${i * 30})`} />
      ))}
      <rect x={-r * 0.045} y={-r * 0.5} width={r * 0.09} height={r * 0.58} rx={r * 0.04} fill="#2a1a14" transform={`rotate(${ha})`} />
      <rect x={-r * 0.03} y={-r * 0.82} width={r * 0.06} height={r * 0.9} rx={r * 0.03} fill="#c2203a" transform={`rotate(${ma})`} />
      <circle r={r * 0.07} fill="#2a1a14" />
      <path d={`M${-r * 0.6} ${-r * 0.55}A${r * 0.85} ${r * 0.85} 0 0 1 ${-r * 0.1} ${-r * 0.82}`} stroke="#fff" strokeWidth={r * 0.05} fill="none" opacity=".7" />
    </g>
  );
};
/** a spool of thread, as in the 1959 task */
export const Spool: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#e24b6a'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <rect x={-20} y={-56} width={40} height={52} fill={c} stroke={INK} strokeWidth={3} />
    {[-44, -30, -16].map((q) => (
      <path key={q} d={`M-20 ${q}H20`} stroke="#fff" strokeWidth={2} opacity=".4" />
    ))}
    <ellipse cy={-58} rx={28} ry={8} fill="#e8c08a" stroke={INK} strokeWidth={3} />
    <ellipse cy={-2} rx={28} ry={8} fill="#c8955a" stroke={INK} strokeWidth={3} />
    <ellipse cy={-58} rx={6} ry={2.4} fill={INK} />
  </g>
);
/** a square peg seen from the side, turned by `a` quarter turns */
export const Peg: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => {
  // a square peg turning about its own axis: its two visible faces slide round
  const g = (a * Math.PI) / 2,
    c = Math.cos(g),
    si = Math.sin(g),
    w = 24,
    f1 = Math.abs(c) * w,
    f2 = Math.abs(si) * w;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-(f1 + f2) / 2} y={-70} width={f1} height={70} fill="#e8475f" stroke={INK} strokeWidth={3} />
      <rect x={-(f1 + f2) / 2 + f1} y={-70} width={f2} height={70} fill="#a8263c" stroke={INK} strokeWidth={3} />
      <rect x={-(f1 + f2) / 2 + 3} y={-66} width={4} height={60} fill="#fff" opacity=".4" />
      <path d={`M${-(f1 + f2) / 2} -70L${-(f1 + f2) / 2 + 8} -80H${(f1 + f2) / 2 + 8}L${(f1 + f2) / 2} -70Z`} fill="#ff8a9c" stroke={INK} strokeWidth={3} />
    </g>
  );
};
/** a warm wash of light over a darker painting, to keep the film bright */
export const Lift: React.FC<{o?: number}> = ({o = 0.14}) => (
  <g style={{mixBlendMode: 'screen'}}>
    <rect x={-100} y={-100} width={2120} height={1280} fill="#fff1d6" opacity={o} />
  </g>
);
/** a pointing arrow drawn as a thick curved stroke */
export const Curve: React.FC<{d: string; p: number; c?: string; w?: number}> = ({d, p, c = MARI, w = 16}) =>
  p <= 0 ? null : (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={w + 10} pathLength={1} strokeDasharray={`${p} 2`} />
      <path d={d} stroke={c} strokeWidth={w} pathLength={1} strokeDasharray={`${p} 2`} />
    </g>
  );
/** a curved arrow from a to b, bending towards c; p = how much is drawn */
export const Bow: React.FC<{a: [number, number]; c: [number, number]; b: [number, number]; p: number; col?: string; w?: number}> = ({a, c, b, p, col = MARI, w = 16}) => {
  if (p <= 0) return null;
  const q = Math.min(p, 1),
    pt = (u: number): [number, number] => [(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1]],
    e = pt(q),
    e0 = pt(Math.max(0, q - 0.04)),
    g = (Math.atan2(e[1] - e0[1], e[0] - e0[0]) * 180) / Math.PI,
    d = `M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={w + 10} pathLength={1} strokeDasharray={`${q * 0.97} 2`} />
      <path d={d} stroke={col} strokeWidth={w} pathLength={1} strokeDasharray={`${q * 0.97} 2`} />
      <path d={`M${-w * 1.6} ${-w * 1.7}L${w * 0.9} 0L${-w * 1.6} ${w * 1.7}Z`} transform={`translate(${e[0]} ${e[1]}) rotate(${g})`} fill={col} stroke={INK} strokeWidth={5} />
    </g>
  );
};
/** a framed photo of Mum: a silhouette, as on a dressing table */
export const MumFrame: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d="M-30 90L-50 130M30 90L10 130" stroke={INK} strokeWidth={8} />
    <rect x={-80} y={-100} width={160} height={200} rx={18} fill="url(#gGold)" stroke={INK} strokeWidth={6} />
    <rect x={-60} y={-80} width={120} height={160} rx={10} fill="#ffe3ec" />
    <circle cx={0} cy={-22} r={26} fill="#c45a78" />
    <path d="M-44 80Q-44 18 0 14Q44 18 44 80Z" fill="#c45a78" />
    <path d="M-26 -40Q0 -66 26 -40Q36 -10 24 6Q0 -20 -24 6Q-36 -10 -26 -40Z" fill="#8a2a4a" />
    <path d="M-50 -70L-30 -70" stroke="#fff" strokeWidth={5} opacity=".7" strokeLinecap="round" />
  </g>
);
/** the silver tower of grapes on the dessert table: tiers from the top */
export const GrapeTower: React.FC<{t: number; x: number; y: number; s?: number; pick?: number}> = ({t, x, y, s = 1, pick = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <ellipse cy={6} rx={150} ry={16} fill="#3a2a30" opacity=".25" />
    <rect x={-12} y={-640} width={24} height={640} fill="url(#gSilver)" stroke="#4a5560" strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => {
      const yy = -90 - i * 140,
        w = 150 - i * 30;
      return (
        <g key={i}>
          <path d={`M${-w} ${yy}Q0 ${yy + 34} ${w} ${yy}L${w - 12} ${yy + 12}Q0 ${yy + 44} ${-w + 12} ${yy + 12}Z`} fill="url(#gSilver)" stroke="#4a5560" strokeWidth={4} />
          {[...Array(7 - i)].map((_, j) => {
            const gx = (j - (6 - i) / 2) * ((w * 1.7) / (7 - i));
            return <Grapes key={j} t={t + j} x={gx} y={yy - 18} s={0.38 + 0.02 * i} n={3} />;
          })}
        </g>
      );
    })}
    <g transform={`translate(0 ${-650 - pick * 0})`}>
      <Grapes t={t} x={0} y={0} s={0.55} n={3} />
      <Spark x={34} y={-30} r={16 + 8 * Math.abs(sn(t, 1.1))} c="#ffffff" />
    </g>
  </g>
);
/** the balance in the mind; tilt in degrees (positive: right pan down) */
export const Scale: React.FC<{t: number; x: number; y: number; tilt: number; s?: number; left?: any; right?: any}> = ({t, x, y, tilt, s = 1, left, right}) => {
  const g = (tilt * Math.PI) / 180,
    L = 360,
    lx = -Math.cos(g) * L,
    ly = -Math.sin(g) * L,
    rx = Math.cos(g) * L,
    ry = Math.sin(g) * L;
  const pan = (px: number, py: number, kids: any) => (
    <g transform={`translate(${px} ${py})`}>
      <path d="M0 0L-130 210M0 0L130 210" stroke="#8a6a20" strokeWidth={5} />
      <circle r={12} fill="url(#gGold)" stroke={INK} strokeWidth={4} />
      <path d="M-170 210H170Q150 262 0 262Q-150 262 -170 210Z" fill="url(#gGold)" stroke={INK} strokeWidth={6} />
      <g transform="translate(0 210)">{kids}</g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-140 620H140L90 580H-90Z" fill="url(#gGold)" stroke={INK} strokeWidth={6} />
      <rect x={-18} y={0} width={36} height={590} fill="url(#gGold)" stroke={INK} strokeWidth={6} />
      <path d={`M${lx} ${ly}L${rx} ${ry}`} stroke={INK} strokeWidth={32} strokeLinecap="round" />
      <path d={`M${lx} ${ly}L${rx} ${ry}`} stroke="#ffd24a" strokeWidth={20} strokeLinecap="round" />
      <circle r={30} fill="url(#gGold)" stroke={INK} strokeWidth={6} />
      <path d="M-10 -26L0 -60L10 -26Z" fill={PINK} stroke={INK} strokeWidth={4} transform={`rotate(${tilt})`} />
      {pan(lx, ly, left)}
      {pan(rx, ry, right)}
      <Spark x={-8} y={-12} r={10 + 4 * Math.abs(sn(t, 1.4))} c="#fff" />
    </g>
  );
};
/** a weight block with a word on it */
export const Weight: React.FC<{x?: number; y?: number; w?: number; c?: string; children: string; s?: number; a?: number}> = ({x = 0, y = 0, w = 220, c = '#6a6f8a', children, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
    <path d={`M${-w / 2} 0L${-w / 2 + 20} -110H${w / 2 - 20}L${w / 2} 0Z`} fill={c} stroke={INK} strokeWidth={6} />
    <path d={`M-30 -110Q-30 -150 0 -150Q30 -150 30 -110`} stroke={INK} strokeWidth={10} fill="none" />
    <path d={`M${-w / 2 + 30} -96H${w / 2 - 40}`} stroke="#fff" strokeWidth={6} opacity=".35" strokeLinecap="round" />
    <text y={-36} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={children.length > 6 ? 40 : 52} fill="#fff">
      {children}
    </text>
  </g>
);
/** jitter lines around something itchy */
export const Itch: React.FC<{t: number; x: number; y: number; r: number; on: number}> = ({t, x, y, r, on}) =>
  on <= 0 ? null : (
    <g opacity={on} stroke={PINK} strokeWidth={8} strokeLinecap="round" fill="none">
      {[...Array(8)].map((_, i) => {
        const g = (i / 8) * Math.PI * 2 + 0.3,
          j = Math.sin(t * 40 + i * 2) * 8,
          r0 = r + j;
        return <path key={i} d={`M${x + Math.cos(g) * r0} ${y + Math.sin(g) * r0}l${Math.cos(g) * 18 + Math.sin(g) * 8} ${Math.sin(g) * 18 - Math.cos(g) * 8}l${Math.cos(g) * 18 - Math.sin(g) * 8} ${Math.sin(g) * 18 + Math.cos(g) * 8}`} />;
      })}
    </g>
  );
/** a soft white glint that slides across */
export const Glint: React.FC<{t: number; a: number; x: number; y: number; r?: number}> = ({t, a, x, y, r = 40}) => {
  const p = (t - a) / 0.5;
  if (p < 0 || p > 1) return null;
  return <Spark x={x} y={y} r={r * Math.sin(p * Math.PI)} c="#ffffff" />;
};
/** marigold petals drifting through the air */
export const Petals: React.FC<{t: number; n?: number; seed?: number; o?: number}> = ({t, n = 16, seed = 0, o = 1}) => (
  <g opacity={o}>
    {[...Array(n)].map((_, i) => {
      const W = 2200,
        X = ((((rnd(i + seed) * W + t * (30 + 30 * rnd(i * 3))) % W) + W) % W) - 140,
        Y = ((((rnd(i * 5 + seed) * 1200 + t * (40 + 40 * rnd(i * 7))) % 1200) + 1200) % 1200) - 60;
      return <ellipse key={i} rx={12} ry={7} fill={i % 3 ? '#ffb21f' : '#ff6f91'} stroke="#b0571a" strokeWidth={1.5} transform={`translate(${X + sn(t, 3, rnd(i)) * 30} ${Y}) rotate(${t * 120 * (rnd(i * 4) - 0.5) + i * 40})`} />;
    })}
  </g>
);
export {eio, eo, mix, mixc};
