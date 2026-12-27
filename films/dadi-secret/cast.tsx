// The cast and the props of this film. People and places are painted (pictures.json); letters, books, switches and screens are drawn here so they can act.
import React from 'react';
import {GOLD, Pic, Poof, Spark, Star, Txt as KTxt, back, blink, cl, ei, eio, eo, fontFamily, hOf, mix, pr, rnd, sc, sn} from '@kit';
import {SHAPES} from './glyphs';

export const INK = '#33231a', // the dark brown outline of the paintings
  NAVY = '#1f3a5f',
  MUST = '#e3a21a',
  TEAL = '#2f9aa0',
  CORAL = '#ef6a55';
export const popIn = (t: number, a: number, d = 0.35) => (t < a ? 0 : pr(t, a, a + d, back));
/** in at a, out at b */
export const show = (t: number, a: number, b: number, d = 0.35) => popIn(t, a, d) * (1 - pr(t, b - 0.25, b, ei));
export const lin = (x: number) => x;
/** lettering that never inherits the outline of the thing it is written on */
export const Txt: typeof KTxt = (p) => (
  <g stroke="none">
    <KTxt {...p} />
  </g>
);

export const Paint: React.FC = () => (
  <defs>
    {(
      [
        ['qMust', '#ffdf85', '#eeb02c', '#c27f10'],
        ['qBlue', '#8fc4f2', '#3f86cf', '#22589c'],
        ['qTeal', '#9fe3d8', '#3fae9f', '#1e7468'],
        ['qGold', '#fff1b0', '#f3c13a', '#b97a10'],
        ['qGrey', '#c9d6e4', '#8ba0b8', '#5c7390'],
        ['qRed', '#f3a08c', '#c9473c', '#872a28'],
        ['qWhite', '#ffffff', '#f3f7fb', '#cfdcea'],
        ['qBrass', '#fff0b4', '#e2a935', '#94600f'],
        ['qPaper', '#fffdf5', '#fff5dc', '#efdcb2'],
        ['qKraft', '#f0cf9c', '#dcae70', '#b8854a'],
        ['qMint', '#d5f5ea', '#9fdcc7', '#62ac95'],
        ['qLap', '#eeeae0', '#cfc9ba', '#9c9584'],
        ['qGing', '#f3d6a4', '#d9a95f', '#a87634'],
        ['qPink', '#ffd7de', '#f59ab0', '#c65c7b'],
      ] as [string, string, string, string][]
    ).map(([id, a, b, c]) => (
      <linearGradient key={id} id={id} x1="0" x2=".25" y1="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset=".45" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </linearGradient>
    ))}
    <radialGradient id="qLampOn" cx=".5" cy=".42" r=".65">
      <stop offset="0" stopColor="#fffbe0" />
      <stop offset=".5" stopColor="#ffe066" />
      <stop offset="1" stopColor="#ffb02e" />
    </radialGradient>
    <radialGradient id="qLampOff" cx=".38" cy=".3" r=".8">
      <stop offset="0" stopColor="#f4f8fb" />
      <stop offset="1" stopColor="#9fb1c4" />
    </radialGradient>
    <radialGradient id="qLadd" cx=".38" cy=".28" r=".85">
      <stop offset="0" stopColor="#ffe39a" />
      <stop offset=".5" stopColor="#f0a93a" />
      <stop offset="1" stopColor="#b86a14" />
    </radialGradient>
    <radialGradient id="qHalo">
      <stop offset="0" stopColor="#fff" stopOpacity=".95" />
      <stop offset=".5" stopColor="#fff" stopOpacity=".6" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="qNiche" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0" stopColor="#b9c7dd" />
      <stop offset="1" stopColor="#e6edf7" />
    </linearGradient>
  </defs>
);
export const Halo: React.FC<{x: number; y: number; r: number; o?: number; ry?: number}> = ({x, y, r, o = 1, ry = r}) => <ellipse cx={x} cy={y} rx={r} ry={ry} fill="url(#qHalo)" opacity={o} />;
export const Shade: React.FC<{x: number; y: number; w: number; o?: number}> = ({x, y, w, o = 0.22}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill="#3b2c4a" opacity={o} />;

/* ---------- people: blank painted faces, the same drawn features for the same person everywhere ---------- */
export type Feel = 'calm' | 'happy' | 'laugh' | 'shock' | 'worry' | 'sly' | 'puff' | 'think' | 'stern' | 'bliss';
type Head = {who: 'boy' | 'dadi' | 'aunt' | 'uncle' | 'friend'; e: number[]; n?: number[]; m: number[]; d: number; tl: number; foot: number; mw?: number};
const HEADS: Record<string, Head> = {
  puzzled: {who: 'boy', e: [345, 178, 398, 178], n: [380, 206], m: [366, 240], d: 1, tl: 0, foot: 372},
  follow: {who: 'boy', e: [487, 170], m: [498, 236], d: 1, tl: 0, foot: 330, mw: 0.6},
  press: {who: 'boy', e: [450, 165, 505, 180], n: [487, 206], m: [462, 233], d: 1, tl: 15, foot: 260},
  ring: {who: 'boy', e: [262, 178, 312, 178], n: [296, 206], m: [282, 240], d: 1, tl: 0, foot: 270},
  serve: {who: 'boy', e: [318, 180, 375, 165], n: [337, 206], m: [364, 233], d: -1, tl: -15, foot: 520},
  type: {who: 'dadi', e: [232, 158, 287, 158], n: [250, 190], m: [257, 224], d: -1, tl: 0, foot: 257},
  explain: {who: 'dadi', e: [206, 158, 262, 158], n: [224, 190], m: [232, 224], d: -1, tl: 0, foot: 240},
  innocent: {who: 'dadi', e: [165, 158, 224, 158], n: [194, 190], m: [194, 224], d: 0, tl: 0, foot: 195},
  aunt: {who: 'aunt', e: [202, 148, 256, 148], n: [220, 180], m: [215, 214], d: -1, tl: 0, foot: 236, mw: 0.45},
  uncle: {who: 'uncle', e: [205, 148, 258, 148], n: [220, 181], m: [226, 231], d: -1, tl: 0, foot: 306, mw: 0.45},
  friend: {who: 'friend', e: [172, 155, 225, 155], n: [188, 186], m: [196, 219], d: -1, tl: 0, foot: 399},
};
const LOOKS = {
  boy: {skin: '#da9b6c', brow: '#3a2417', lip: '#8d3f32', iris: '#4a2a17', bw: 8},
  dadi: {skin: '#d6986f', brow: '#a9a4a6', lip: '#a8433f', iris: '#4a2f22', bw: 6},
  aunt: {skin: '#dda171', brow: '#33201b', lip: '#b93a4c', iris: '#3a2015', bw: 6},
  uncle: {skin: '#c98863', brow: '#8b8884', lip: '#7d3a30', iris: '#3a2418', bw: 8},
  friend: {skin: '#e7a975', brow: '#1d1a22', lip: '#c2453f', iris: '#2e1b16', bw: 6},
};
const PeopleEye: React.FC<{x: number; y: number; lx: number; ly: number; feel: Feel; shut: number; L: (typeof LOOKS)['boy']; side: number; lash: boolean; far: number}> = ({x, y, lx, ly, feel, shut, L, side, lash, far}) => {
  const big = feel === 'shock' ? 1.2 : feel === 'worry' ? 1.06 : 1,
    slit = feel === 'sly' || feel === 'stern' ? 0.56 : feel === 'think' ? 0.82 : 1,
    joy = feel === 'laugh' || feel === 'bliss',
    rx = 15 * big * far,
    ry = 18 * big * slit * (1 - shut * 0.9),
    lift = feel === 'shock' ? 40 : feel === 'worry' ? 34 : feel === 'think' ? (side > 0 ? 40 : 28) : feel === 'sly' ? (side > 0 ? 34 : 26) : feel === 'stern' ? 24 : 32,
    turn = feel === 'worry' ? side * 16 : feel === 'stern' ? side * -14 : feel === 'sly' ? side * -6 : side * 5;
  return (
    <g transform={`translate(${x} ${y})`} strokeLinecap="round">
      {shut > 0.8 || joy ? (
        <path d={joy ? `M${-rx} 5Q0 ${-ry * 1.1 - 6} ${rx} 5` : `M${-rx} 0Q0 11 ${rx} 0`} stroke={INK} strokeWidth={5} fill="none" />
      ) : (
        <>
          <ellipse rx={rx} ry={ry} fill="#fffdf8" />
          <ellipse cx={cl(lx, -1, 1) * 5.5} cy={cl(ly, -1, 1) * ry * 0.38} rx={8.6 * far} ry={Math.min(9.6, ry * 0.86)} fill={L.iris} />
          <circle cx={cl(lx, -1, 1) * 5.5 + 3} cy={cl(ly, -1, 1) * ry * 0.38 - ry * 0.22} r={2.8} fill="#fff" />
          <path d={`M${-rx} ${ry * 0.12}Q${-rx * 0.86} ${-ry * 1.06} 0 ${-ry * 1.04}Q${rx * 0.86} ${-ry * 1.06} ${rx} ${ry * 0.12}`} stroke={INK} strokeWidth={4.6} fill="none" />
          <path d={`M${-rx * 0.8} ${ry * 0.7}Q0 ${ry * 1.2} ${rx * 0.8} ${ry * 0.7}`} stroke={INK} strokeWidth={1.8} fill="none" opacity={0.6} />
          {lash && <path d={`M${side * rx} ${-ry * 0.1}l${side * 7} -7`} stroke={INK} strokeWidth={4} />}
        </>
      )}
      <path d="M-16 3Q0 -7 16 3" transform={`translate(0 ${-lift}) rotate(${turn}) scale(${far} 1)`} stroke={L.brow} strokeWidth={L.bw} fill="none" />
    </g>
  );
};
const PeopleMouth: React.FC<{feel: Feel; talk: number; c: string; w: number}> = ({feel, talk, c, w}) => {
  const s = {stroke: INK, strokeWidth: 4.6, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  if (talk > 0.12)
    return (
      <g transform={`scale(${w} 1)`}>
        <path d={`M-15 -3Q0 -7 15 -3Q${13} ${6 + talk * 17} 0 ${7 + talk * 17}Q-13 ${6 + talk * 17} -15 -3Z`} fill="#6b1f28" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-11 -2Q0 -5 11 -2L10 2H-10Z" fill="#fff" />
      </g>
    );
  if (feel === 'laugh') return (
    <g transform={`scale(${w} 1)`}>
      <path d="M-24 -7Q0 0 24 -7Q20 20 0 20Q-20 20 -24 -7Z" fill="#7a2130" stroke={INK} strokeWidth={4.4} strokeLinejoin="round" />
      <path d="M-20 -5Q0 2 20 -5L17 3Q0 8 -17 3Z" fill="#fff" />
      <ellipse cy={14} rx={9} ry={4.5} fill="#f2838a" />
    </g>
  );
  if (feel === 'shock') return <ellipse cy={3} rx={8 * w + 2} ry={12} fill="#6b1f28" stroke={INK} strokeWidth={4} />;
  if (feel === 'worry') return <path d={`M${-17 * w} 5Q${-9 * w} -5 0 3T${17 * w} 2`} {...s} />;
  if (feel === 'puff') return <path d="M-7 0Q0 -4 7 0M-5 5Q0 7 5 5" {...s} />;
  if (feel === 'sly') return <path d={`M${-16 * w} 2Q${2 * w} 8 ${20 * w} -7M${20 * w} -7l3 -3`} {...s} stroke={c} strokeWidth={5} />;
  if (feel === 'think') return <path d={`M${-11 * w} 3Q0 -2 ${13 * w} 3`} {...s} />;
  if (feel === 'stern') return <path d={`M${-15 * w} 4Q0 -5 ${15 * w} 4`} {...s} />;
  const b = feel === 'happy' || feel === 'bliss' ? 17 : 8;
  return <path d={`M${-19 * w} ${-b * 0.3}Q0 ${b} ${19 * w} ${-b * 0.3}`} {...s} stroke={c} strokeWidth={5} />;
};
/** how far the mouth is open while somebody speaks between a and b */
export const speak = (t: number, a: number, b: number) => (t < a || t > b ? 0 : cl(0.45 + 0.5 * sn(t, 0.27) + 0.25 * sn(t, 0.17, 0.3)));
const K = (id: string) => (HEADS[id].who === 'dadi' ? 0.93 : 1) / 1330;
/** where a point of the picture is: x, y = between the feet, gh = the grandson's height */
export const pt = (id: string, px: number, py: number, x: number, y: number, gh: number, flip = false): [number, number] => {
  const k = gh * K(id),
    H = hOf(id, 1) / sc(id, 1);
  return [x + (px - HEADS[id].foot) * k * (flip ? -1 : 1), y - (H - py) * k];
};
export const Who: React.FC<{
  t: number; id: string; x: number; y: number; gh: number; feel?: Feel; lx?: number; ly?: number; talk?: number; shut?: number; a?: number; flip?: boolean; o?: number; sq?: number; seed?: number; sun?: number; hat?: number; wink?: number; children?: any;
}> = ({t, id, x, y, gh, feel = 'calm', lx, ly = 0, talk = 0, shut = 0, a = 0, flip, o = 1, sq = 0, seed = 0.4, sun, hat, wink = 0, children}) => {
  if (o <= 0) return null;
  const h = HEADS[id],
    W = 1 / sc(id, 1),
    H = hOf(id, 1) * W,
    k = gh * K(id),
    L = LOOKS[h.who],
    gx = lx === undefined ? h.d * 0.55 : flip ? -lx : lx,
    sh = Math.max(shut, blink(t, seed)),
    eyes = h.e.length === 2 ? [h.e] : [h.e.slice(0, 2), h.e.slice(2)],
    cx = eyes.reduce((s, e) => s + e[0], 0) / eyes.length,
    cy = eyes.reduce((s, e) => s + e[1], 0) / eyes.length,
    cheek = h.who === 'uncle' ? 0 : feel === 'puff' ? 0.55 : feel === 'happy' || feel === 'laugh' || feel === 'bliss' ? 0.42 : 0.24;
  const breathe = 1 + sn(t, 3.1, seed) * 0.004;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${a + sn(t, 4.7, seed) * 0.35}) scale(${(flip ? -k : k) * (1 + sq * 0.5)} ${k * breathe * (1 - sq)}) translate(${-h.foot} ${-H})`}>
      <Pic id={id} x={0} y={0} w={W} />
      {(eyes.length === 2 ? eyes : [[eyes[0][0] - 26, eyes[0][1]]]).map((e, i) => (
        <ellipse key={i} cx={e[0] + (i ? (feel === 'puff' ? -7 : h.d > 0 ? -5 : 6) : -4)} cy={e[1] + 42 + (feel === 'puff' ? (i ? 0 : 4) : 0)} rx={feel === 'puff' ? (i ? 10 : 19) : i && h.d > 0 ? 9 : 13} ry={feel === 'puff' ? (i ? 13 : 17) : 8} fill="#f0604a" opacity={cheek} />
      ))}
      {eyes.map((e, i) => (
        <g key={i} transform={`rotate(${h.tl} ${e[0]} ${e[1]})`}>
          <PeopleEye x={e[0]} y={e[1]} lx={gx} ly={ly} feel={feel} shut={i ? Math.max(sh, wink) : sh} L={L} side={eyes.length === 1 ? 1 : i ? 1 : -1} lash={h.who === 'aunt' || h.who === 'friend' || h.who === 'dadi'} far={eyes.length === 1 ? 0.8 : (h.d > 0 && i) || (h.d < 0 && !i) ? 0.92 : 1} />
        </g>
      ))}
      {h.n && <path d={h.d >= 0 ? `M${h.n[0] - 4} ${h.n[1] - 14}q10 12 3 16q-6 2 -11 -1` : `M${h.n[0] + 4} ${h.n[1] - 14}q-10 12 -3 16q6 2 11 -1`} stroke="#8a4e33" strokeWidth={4} fill="none" strokeLinecap="round" transform={`rotate(${h.tl} ${h.n[0]} ${h.n[1]})`} />}
      <g transform={`translate(${h.m[0]} ${h.m[1]}) rotate(${h.tl})`}>
        <PeopleMouth feel={feel} talk={talk} c={L.lip} w={h.mw || 1} />
      </g>
      {h.who === 'dadi' && (
        <g stroke="#96691a" strokeWidth={3.4} fill="none" strokeLinecap="round">
          {sun !== undefined && sun > 0 ? (
            <g transform={`translate(0 ${-(1 - sun) * 90})`} opacity={cl(sun * 3)}>
              {eyes.map((e, i) => <path key={i} d={`M${e[0] - 30} ${e[1] - 19}H${e[0] + 30}Q${e[0] + 31} ${e[1] + 25} ${e[0]} ${e[1] + 25}Q${e[0] - 31} ${e[1] + 25} ${e[0] - 30} ${e[1] - 19}Z`} fill="#26283c" stroke="#14141f" />)}
              {eyes.map((e, i) => <path key={'g' + i} d={`M${e[0] - 18} ${e[1] - 10}l-6 17`} stroke="#aebfe0" strokeWidth={5} />)}
              <path d={`M${eyes[0][0] - 30} ${cy - 17}H${eyes[1][0] + 30}`} stroke="#14141f" strokeWidth={6} />
            </g>
          ) : (
            <g>
              {eyes.map((e, i) => <circle key={i} cx={e[0]} cy={e[1] + 2} r={25.5} fill="#fff" fillOpacity={0.12} />)}
              <path d={`M${eyes[0][0] + 25} ${cy}q${(eyes[1][0] - eyes[0][0]) / 2 - 25} -8 ${eyes[1][0] - eyes[0][0] - 50} 0`} />
              {h.d < 0 && <path d={`M${eyes[1][0] + 25} ${cy - 2}l34 -5`} />}
            </g>
          )}
        </g>
      )}
      {hat !== undefined && hat > 0 && (
        <g transform={`translate(${cx + 2} ${cy - 62 - (1 - hat) * 200}) rotate(${mix(-16, -3, cl(hat))})`} stroke={INK} strokeWidth={4.4} strokeLinejoin="round">
          <path d="M-74 -14Q-68 -92 -26 -88Q0 -74 26 -90Q68 -92 74 -14Z" fill="#7d6a5a" />
          <path d="M-75 -34H75L77 -10H-77Z" fill="#33231a" />
          <path d="M-128 -8Q0 -30 128 -8Q92 16 0 12Q-92 16 -128 -8Z" fill="#8f7b69" />
        </g>
      )}
      {children}
    </g>
  );
};

/* ---------- letters as signs ---------- */
/** one sign, centred on x, standing on y; s = letter size. Signs that the font lacks are outlines */
export const G: React.FC<{ch: string; x?: number; y?: number; s: number; c?: string; o?: number; feather?: number; edge?: string; t?: number}> = ({ch, x = 0, y = 0, s, c = NAVY, o = 1, feather = 0, edge, t = 0}) => {
  const S = SHAPES[ch],
    lone = /^\p{M}$/u.test(ch);
  const e: any = !edge ? {stroke: 'none'} : {stroke: edge, strokeWidth: S ? 20 : s * 0.2, strokeLinejoin: 'round' as const, paintOrder: 'stroke'};
  return (
    <g opacity={o}>
      {S ? (
        <path d={S[1]} transform={`translate(${x - (S[0] * s) / 200} ${y}) scale(${s / 100})`} fill={c} {...e} />
      ) : (
        <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} {...e}>
          {lone ? '\u00a0' + ch : ch}
        </text>
      )}
      {feather > 0 && <Feather x={x - s * 0.02} y={y - s * 0.56} s={(s / 100) * feather} a={-28 + sn(t, 1.7, rnd(x + y)) * 5} />}
    </g>
  );
};
export const Feather: React.FC<{x: number; y: number; s: number; a?: number; c?: string; o?: number}> = ({x, y, s, a = 0, c = '#ff7f66', o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={o}>
    <path d="M0 0Q-24 -22 -14 -54Q-8 -72 8 -84Q22 -58 17 -34Q13 -12 0 0Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M0 10Q2 -36 7 -74" stroke="#fff1e6" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M1 -20L-11 -30M3 -36L-10 -48M4 -28L13 -38M5 -46L14 -56" stroke="#c94b3a" strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);

/* ---------- the message: computed, never typed ---------- */
export const west = (s: string) => new TextDecoder('windows-1252').decode(new TextEncoder().encode(s));
export const bytes = (s: string) => [...new TextEncoder().encode(s)];
export const GINGER = '\u{1FADA}';
export const ROWS = ['असली राज़', 'बेटा, पहले', 'घी गरम करो।', 'घी', 'आटा', 'चीनी', GINGER];
export const CW = 56, // one symbol of the garbled message
  RH = 118;
type Slot = {cp: string; at: number; n: number; g: string[]; word: number};
export const SLOTS: Slot[][] = ROWS.map((r) => {
  let at = 0,
    word = 0;
  return [...r].map((cp) => {
    const g = [...west(cp)],
      s = {cp, at, n: g.length, g, word: cp === ' ' ? -1 : word};
    if (cp === ' ') word++;
    at += g.length;
    return s;
  });
});
const HS = 92; // size of the Hindi letters
const WIDE: Record<string, number> = {असली: 269, 'राज़': 155, 'बेटा,': 176, पहले: 196, घी: 97, गरम: 175, 'करो।': 201, आटा: 203, चीनी: 195};
/** x, y = the top left corner. conv = has this place of this row turned into Hindi (0..1); join = have the letters of this row taken hands; feat = how big is the feather on the n-th à */
export const Msg: React.FC<{
  t: number; conv?: (row: number, at: number) => number; join?: (row: number) => number; line?: (row: number) => number; feat?: (n: number) => number; big?: (ch: string, row: number, at: number) => number; hide?: (row: number) => boolean; c?: string;
}> = ({t, conv = () => 0, join = () => 0, line = () => 0, feat = () => 0, big = () => 0, hide, c = NAVY}) => {
  let nth = 0;
  return (
    <g>
      {SLOTS.map((slots, r) => {
        const y = r * RH + 86,
          col = r === 0 ? '#b3541e' : c,
          J = join(r),
          words = ROWS[r].split(' ');
        let wx = 0;
        const pos = words.map((w) => {
          const x = wx;
          wx += ((WIDE[w] || 100) + 29) * (HS / 100);
          return x;
        });
        const body = slots.map((s, i) => {
          if (s.cp === ' ') return null;
          const p = conv(r, s.at),
            mid = (s.at + s.n / 2) * CW;
          const hindi = r === 6 ? null : s.cp;
          const out: any[] = [];
          if (s.cp === ',') {
            // the comma is number 44 in both lists: it does not change
            if (J < 1) out.push(<G key="c" ch="," x={(s.at + 0.5) * CW} y={y} s={62} c={col} o={1 - J} />);
          } else {
            if (p < 0.5)
              s.g.forEach((ch, k) => {
                const n = ch === 'à' ? nth + 0 : -1,
                  b = big(ch, r, s.at + k),
                  q = 1 - cl(p * 2);
                out.push(
                  <g key={k} transform={`translate(${(s.at + k + 0.5) * CW} ${y - 22}) scale(${q * (1 + b * 0.55)}) translate(0 22)`}>
                    {b > 0 && <Halo x={0} y={-22} r={58 * b} />}
                    <G ch={ch} s={ch === '¾' || ch === '¼' ? 52 : 62} c={b > 0.3 ? '#d6452f' : col} feather={ch === 'à' ? feat(n) : 0} t={t} />
                  </g>,
                );
              });
            if (p > 0.5 && J < 1 && hindi) {
              const w = s.word,
                mates = slots.filter((q) => q.word === w),
                k = mates.indexOf(s),
                full = (WIDE[words[w]] || 100) * (HS / 100),
                tx = pos[w] + ((k + 0.5) / mates.length) * full,
                q = cl((J - 0.62) / 0.3);
              out.push(<G key="h" ch={hindi} x={mix(mid, tx, eio(cl(J / 0.7)))} y={y} s={HS * back(cl(p * 2 - 1))} c={col} o={1 - q} />);
            }
            if (r === 6 && p > 0.5) out.push(<EmptyBox key="b" x={6} y={y - 74} s={84 * back(cl(p * 2 - 1))} />);
          }
          if (s.g[0] === 'à') nth++;
          return <g key={i}>{out}</g>;
        });
        return hide?.(r) ? null : (
          <g key={r}>
            {body}
            {J > 0.6 &&
              r < 6 &&
              words.map((w, i) => (
                <text key={i} x={pos[i]} y={y} fontFamily={fontFamily} fontWeight={800} fontSize={HS} fill={col} opacity={cl((J - 0.62) / 0.3)}>
                  {w}
                </text>
              ))}
            {line(r) > 0 &&
              r < 6 &&
              words.map((w, i) => {
                const q = cl(line(r) * words.length - i),
                  full = (WIDE[w] - (w.endsWith(',') ? 28 : w.endsWith('।') ? 34 : 0)) * (HS / 100);
                return q <= 0 ? null : <path key={i} d={`M${pos[i] - 2} ${y - HS * 0.612}H${pos[i] + full * q}`} stroke="#ef5a43" strokeWidth={13} strokeLinecap="round" opacity={cl(line(r) > 1 ? 2 - line(r) : 1)} />;
              })}
          </g>
        );
      })}
    </g>
  );
};
export const MW = 29 * CW,
  MH = 7 * RH;
export const EmptyBox: React.FC<{x: number; y: number; s: number; c?: string; w?: number}> = ({x, y, s, c = NAVY, w}) => <rect x={x + 42 - s / 2} y={y + 42 - s / 2} width={s} height={s} fill="#fff" stroke={c} strokeWidth={w || s * 0.075} />;
/** the empty box, or any drawing, centred */
export const Box: React.FC<{x: number; y: number; s: number; c?: string; o?: number}> = ({x, y, s, c = NAVY, o = 1}) => <rect x={x - s / 2} y={y - s / 2} width={s} height={s} fill="#fff" stroke={c} strokeWidth={s * 0.075} opacity={o} />;

/* ---------- screens ---------- */
/** a ten-year-old laptop seen from the front. x = middle, y = front edge of the keyboard, w = width of the lid. The screen is 1000 x 625 inside */
export const Laptop: React.FC<{id: string; x: number; y: number; w: number; bg?: string; keys?: (n: number) => number; flip?: number; dust?: number; children?: any}> = ({id, x, y, w, bg = '#f6fbff', keys, flip = 0, dust = 0, children}) => {
  const s = w / 1100;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${flip * 180} 0 -430)`} strokeLinejoin="round">
      <ellipse cy={4} rx={640} ry={26} fill="#3b2c4a" opacity={0.2 * (1 - flip)} />
      {/* lid */}
      <rect x={-550} y={-905} width={1100} height={730} rx={34} fill="url(#qLap)" stroke={INK} strokeWidth={9} />
      <rect x={-518} y={-873} width={1036} height={661} rx={14} fill="#5d5a54" stroke={INK} strokeWidth={6} />
      <clipPath id={'scr' + id}>
        <rect x={0} y={0} width={1000} height={625} rx={8} />
      </clipPath>
      <g transform="translate(-500 -855)">
        <rect width={1000} height={625} rx={8} fill={bg} />
        <g clipPath={`url(#scr${id})`}>
          {children}
          <path d="M620 -20L1020 -20V360Z" fill="#fff" opacity={0.16} />
        </g>
      </g>
      <circle cx={0} cy={-889} r={6} fill="#33231a" />
      {/* stickers of a long life */}
      <g transform="translate(-488 -196) rotate(-6)" strokeWidth={4} stroke={INK}>
        <rect x={0} y={-10} width={70} height={26} rx={6} fill="#ffd76a" />
      </g>
      {/* base */}
      <rect x={-470} y={-186} width={940} height={26} fill="#8d8675" stroke={INK} strokeWidth={6} />
      <path d="M-540 -166H540L618 -30Q622 0 590 0H-590Q-622 0 -618 -30Z" fill="url(#qLap)" stroke={INK} strokeWidth={9} />
      {[0, 1, 2, 3].map((r) =>
        [...Array(12)].map((_, k) => {
          const n = r * 12 + k,
            q = keys ? keys(n) : 0,
            yy = -148 + r * 25,
            ww = 78 + r * 2.6,
            x0 = -ww * 6 + k * ww;
          return r === 3 && k > 3 && k < 8 ? k === 4 ? <rect key={n} x={x0} y={yy + 4 * q} width={ww * 4 - 8} height={19} rx={5} fill="#fbf8ef" stroke={INK} strokeWidth={3.4} /> : null : <rect key={n} x={x0} y={yy + 5 * q} width={ww - 8} height={19} rx={5} fill={q > 0.2 ? '#ffd76a' : '#fbf8ef'} stroke={INK} strokeWidth={3.4} />;
        }),
      )}
      <rect x={-110} y={-44} width={220} height={32} rx={7} fill="#bdb6a4" stroke={INK} strokeWidth={4} />
      {dust > 0 && (
        <g opacity={dust}>
          <path d="M-552 -896Q-500 -950 -430 -912Q-370 -956 -300 -914Q-220 -962 -150 -916Q-60 -950 0 -914Q80 -958 160 -914Q240 -950 310 -914Q390 -958 450 -910Q520 -944 552 -896Q300 -880 0 -884Q-300 -880 -552 -896Z" fill="#d8d0c3" stroke="#8f8678" strokeWidth={5} />
        </g>
      )}
    </g>
  );
};
/** what is on the laptop: a plain message window. k = scale of the message */
export const Mail: React.FC<{t: number; clock: string; msg?: any; children?: any}> = ({clock, msg, children}) => (
  <g>
    <rect width={1000} height={625} fill="#fdfefe" />
    <rect width={1000} height={74} fill="#cfe6f7" />
    <circle cx={46} cy={37} r={25} fill="url(#qMust)" stroke={INK} strokeWidth={3} />
    <circle cx={46} cy={31} r={10} fill="#f1f1f4" />
    <path d="M29 52Q46 34 63 52Q46 62 29 52Z" fill="#f1f1f4" />
    <Txt x={88} y={50} s={36} c={NAVY} anchor="start">
      Dadi
    </Txt>
    <Txt x={965} y={49} s={32} c="#4b6b8c" anchor="end">
      {clock}
    </Txt>
    <g transform="translate(40 100) scale(0.567 0.6)">{msg}</g>
    {children}
  </g>
);
/** a new, thin phone. The screen is 300 x 600 inside, x, y = its middle */
export const Phone: React.FC<{id: string; x: number; y: number; w: number; a?: number; bg?: string; shine?: number; t?: number; children?: any; skew?: number}> = ({id, x, y, w, a = 0, bg = '#fff8ec', shine = 0, t = 0, children, skew = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${w / 330}) skewX(${skew})`}>
    {shine > 0 && (
      <g opacity={shine}>
        <Halo x={0} y={0} r={620} />
        {[...Array(12)].map((_, i) => (
          <path key={i} d="M0 -330L-26 -720H26Z" fill="#fff" opacity={0.55 + 0.3 * sn(t, 1.3, i * 0.17)} transform={`rotate(${i * 30 + t * 9})`} />
        ))}
      </g>
    )}
    <rect x={-165} y={-320} width={330} height={640} rx={44} fill="url(#qGold)" stroke={INK} strokeWidth={9} />
    <clipPath id={'ph' + id}>
      <rect x={-150} y={-305} width={300} height={610} rx={32} />
    </clipPath>
    <rect x={-150} y={-305} width={300} height={610} rx={32} fill={bg} stroke={INK} strokeWidth={5} />
    <g clipPath={`url(#ph${id})`}>
      {children}
      <path d="M40 -320H170V60Z" fill="#fff" opacity={0.3} />
    </g>
    <rect x={-38} y={-292} width={76} height={17} rx={8} fill={INK} />
  </g>
);
/** the message as Dadi's own phone shows it: small, right, with the ginger */
export const PhoneMsg: React.FC<{t: number; ginger?: boolean}> = ({t, ginger = true}) => (
  <g>
    <rect x={-150} y={-305} width={300} height={70} fill="#ffe1a0" />
    {[
      ['असली राज़', '#b3541e'],
      ['बेटा, पहले', NAVY],
      ['घी गरम करो।', NAVY],
      ['घी', NAVY],
      ['आटा', NAVY],
      ['चीनी', NAVY],
    ].map(([s, c], i) => (
      <Txt key={i} x={-126} y={-180 + i * 66} s={42} c={c} anchor="start">
        {s}
      </Txt>
    ))}
    {ginger && <Ginger t={t} x={-84} y={250} s={0.42} />}
  </g>
);

/* ---------- switches ---------- */
/** one brass switch with its lamp. Up and lit = 1, down and dark = 0. x, y = the middle of the plate, 100 wide */
export const Sw: React.FC<{x: number; y: number; s?: number; on: number; digit?: boolean; pop?: number; c?: string}> = ({x, y, s = 1, on, digit, pop = 1, c = NAVY}) =>
  pop <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * pop})`} strokeLinejoin="round">
      {on > 0.5 && <circle cy={-104} r={92} fill="url(#qHalo)" opacity={0.95} />}
      {on > 0.5 && <circle cy={-104} r={66} fill="#ffe27a" opacity={0.4} />}
      <rect x={-17} y={-82} width={34} height={22} rx={4} fill="url(#qBrass)" stroke={INK} strokeWidth={4} />
      <circle cy={-108} r={33} fill={on > 0.5 ? 'url(#qLampOn)' : 'url(#qLampOff)'} stroke={INK} strokeWidth={4.5} />
      {on > 0.5 ? <path d="M-12 -104l6 -10l6 10l6 -10l6 10" stroke="#d9731a" strokeWidth={4} fill="none" strokeLinecap="round" /> : <path d="M-17 -122q7 -9 16 -9" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />}
      <rect x={-46} y={-58} width={92} height={122} rx={16} fill="url(#qBrass)" stroke={INK} strokeWidth={5} />
      <circle cx={-32} cy={-44} r={5} fill="#8a5a12" />
      <circle cx={32} cy={-44} r={5} fill="#8a5a12" />
      <circle cx={-32} cy={50} r={5} fill="#8a5a12" />
      <circle cx={32} cy={50} r={5} fill="#8a5a12" />
      <rect x={-15} y={-30} width={30} height={66} rx={14} fill="#5c3c12" stroke={INK} strokeWidth={4} />
      <g>
        <path d={`M0 3L0 ${mix(38, -40, on)}`} stroke={INK} strokeWidth={21} strokeLinecap="round" />
        <path d={`M0 3L0 ${mix(38, -40, on)}`} stroke="#fff3c9" strokeWidth={12} strokeLinecap="round" />
        <circle cy={mix(42, -44, on)} r={16} fill="url(#qRed)" stroke={INK} strokeWidth={4.5} />
      </g>
      {digit && (
        <Txt x={0} y={146} s={86} c={c}>
          {on > 0.5 ? '1' : '0'}
        </Txt>
      )}
    </g>
  );
export const bits = (n: number, k: number) => [...n.toString(2).padStart(k, '0')].map(Number);
/** a small row of lamps for a number, read from left to right */
export const Lamps: React.FC<{n: number; k: number; x: number; y: number; r?: number; digits?: boolean; c?: string}> = ({n, k, x, y, r = 14, digits, c = NAVY}) => (
  <g>
    {bits(n, k).map((b, i) => {
      const X = x + (i - (k - 1) / 2) * r * 2.5;
      return (
        <g key={i}>
          {b > 0 && <circle cx={X} cy={y} r={r * 1.7} fill="#ffd84a" opacity={0.4} />}
          <circle cx={X} cy={y} r={r} fill={b ? 'url(#qLampOn)' : 'url(#qLampOff)'} stroke={INK} strokeWidth={r * 0.18} />
          {digits && <Txt x={X} y={y + r * 3.1} s={r * 2.1} c={c}>{b ? '1' : '0'}</Txt>}
        </g>
      );
    })}
  </g>
);
/** a big niche of the switch hall, drawn like the painted ones. x, y = middle */
export const Niche: React.FC<{x: number; y: number; w?: number; h?: number; children?: any}> = ({x, y, w = 200, h = 320, children}) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#d9a93f" stroke="#6d4a16" strokeWidth={4} />
    <rect x={-w / 2 + 11} y={-h / 2 + 11} width={w - 22} height={h - 22} fill="url(#qNiche)" stroke="#6d4a16" strokeWidth={3} />
    <path d={`M${-w / 2 + 11} ${-h / 2 + 11}H${w / 2 - 11}L${w / 2 - 34} ${-h / 2 + 36}H${-w / 2 + 34}V${h / 2 - 36}L${-w / 2 + 11} ${h / 2 - 11}Z`} fill="#93a5c4" opacity={0.75} />
    {children}
  </g>
);
/** the wall of niches, close: covers the screen and more */
export const Wall: React.FC<{y: number; w?: number; h?: number; x0?: number; n?: number; rows?: number; row?: (i: number, r: number) => any}> = ({y, w = 200, h = 320, x0 = 60, n = 11, rows = 3, row}) => (
  <g>
    <rect x={-900} y={-700} width={4000} height={2600} fill="#eef3fb" />
    {[...Array(rows)].map((_, r) => {
      const yy = y + (r - (rows - 1) / 2) * (h + 62);
      return (
        <g key={r}>
          <rect x={-900} y={yy + h / 2 + 22} width={4000} height={16} fill="#c9d5e8" />
          <rect x={-900} y={yy + h / 2 + 22} width={4000} height={5} fill="#a9bad6" />
          {[...Array(n)].map((_, i) => (
            <Niche key={i} x={x0 + i * (w + 36)} y={yy} w={w} h={h}>
              {row?.(i, r)}
            </Niche>
          ))}
        </g>
      );
    })}
  </g>
);
/** the painted niches of the switch hall: [x, y, width, height] of the middle of each, near ones first */
const COLS: [number, number, number, number[], number[]][] = [
  [-3, 1938, 86, [31, 195, 367, 539, 711, 886], [150, 150, 150, 150, 150, 150]],
  [100, 1852, 69, [111, 265, 419, 573, 726, 880], [142, 139, 132, 128, 116, 113]],
  [185, 1763, 56, [184, 324, 462, 599, 738, 876], [130, 125, 120, 112, 103, 101]],
  [254, 1690, 45, [245, 371, 497, 622, 747, 873], [120, 113, 107, 100, 94, 90]],
  [314, 1630, 38, [180, 296, 411, 526, 641, 754, 870], [113, 108, 102, 96, 91, 85, 82]],
  [364, 1575, 31, [338, 445, 551, 656, 761, 867], [94, 91, 86, 82, 76, 76]],
];
export const NICHES = COLS.flatMap(([xl, xr, w, ys, hs], c) => ys.flatMap((y, i) => [[xl, y + hs[i] / 2, w, hs[i], c], [xr, y + hs[i] / 2, w, hs[i], c]] as [number, number, number, number, number][]));

/* ---------- limbs ---------- */
const Leg: React.FC<{d: number; q: number; go: number; y0: number; shoe: string}> = ({d, q, go, y0, shoe}) => {
  const fx = d * 17 + Math.sin(q) * 20 * go,
    fy = -Math.max(0, Math.cos(q)) * 15 * go;
  return (
    <g>
      <path d={`M${d * 15} ${y0}Q${(d * 15 + fx) / 2 + 7 * go} ${(y0 + fy) / 2} ${fx} ${fy - 7}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M${fx - 9} ${fy}Q${fx - 10} ${fy - 14} ${fx + 3} ${fy - 14}Q${fx + 20} ${fy - 11} ${fx + 20} ${fy}Z`} fill={shoe} stroke={INK} strokeWidth={3.6} strokeLinejoin="round" />
    </g>
  );
};
const Hand: React.FC<{x0: number; y0: number; x: number; y: number}> = ({x0, y0, x, y}) => (
  <g>
    <path d={`M${x0} ${y0}Q${x0 + (x - x0) * 0.2 + Math.sign(x0) * 14} ${(y0 + y) / 2 + 9} ${x} ${y}`} stroke={INK} strokeWidth={7.5} fill="none" strokeLinecap="round" />
    <circle cx={x} cy={y} r={8.5} fill="#fff" stroke={INK} strokeWidth={3.4} />
  </g>
);
/** a small face for things; r = half its width */
export type Mood2 = 'calm' | 'happy' | 'proud' | 'shock' | 'sad' | 'wink' | 'sleep' | 'sure';
export const Mug: React.FC<{t: number; x: number; y: number; r: number; mood?: Mood2; lx?: number; ly?: number; seed?: number; c?: string; monocle?: boolean}> = ({t, x, y, r, mood = 'calm', lx = 0, ly = 0, seed = 0, c = INK, monocle}) => {
  const b = mood === 'sleep' ? 1 : blink(t, seed),
    big = mood === 'shock' ? 1.2 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 40})`} strokeLinecap="round">
      {[-1, 1].map((d) => {
        const shut = b > 0.6 || (mood === 'wink' && d > 0);
        return shut ? (
          <path key={d} d={`M${d * 17 - 9} 0q9 ${mood === 'wink' ? -9 : 7} 18 0`} stroke={c} strokeWidth={4.6} fill="none" />
        ) : (
          <g key={d}>
            <ellipse cx={d * 17} cy={0} rx={11 * big} ry={13.5 * big * (mood === 'proud' || mood === 'sure' ? 0.72 : 1)} fill="#fff" stroke={c} strokeWidth={2.6} />
            <circle cx={d * 17 + lx * 5} cy={ly * 5 + 1} r={6.2} fill={c} />
            <circle cx={d * 17 + lx * 5 + 2.2} cy={ly * 5 - 1.4} r={2} fill="#fff" />
            {(mood === 'proud' || mood === 'sure') && <path d={`M${d * 17 - 12} -8H${d * 17 + 12}`} stroke={c} strokeWidth={4} />}
          </g>
        );
      })}
      {mood === 'sad' && <path d="M-28 -19l16 -6M28 -19l-16 -6" stroke={c} strokeWidth={4.4} />}
      {mood === 'shock' ? (
        <ellipse cy={25} rx={6} ry={8} fill="#7a2130" stroke={c} strokeWidth={3} />
      ) : mood === 'happy' || mood === 'wink' ? (
        <path d="M-13 19Q0 23 13 19Q9 34 0 34Q-9 34 -13 19Z" fill="#7a2130" stroke={c} strokeWidth={3.4} strokeLinejoin="round" />
      ) : (
        <path d={mood === 'sad' ? 'M-10 28Q0 19 10 28' : mood === 'proud' ? 'M-13 21Q2 32 15 18' : mood === 'sleep' ? 'M-5 24h10' : 'M-10 23Q0 29 10 23'} stroke={c} strokeWidth={4.4} fill="none" />
      )}
      {monocle && (
        <g fill="none" stroke="#b97a10">
          <circle cx={17} cy={0} r={18} strokeWidth={5} />
          <circle cx={17} cy={0} r={18} strokeWidth={1.6} stroke="#fff0b4" />
          <path d="M33 9Q46 34 36 62" strokeWidth={2.6} />
        </g>
      )}
      {monocle && <path d="M0 15Q-8 9 -20 17Q-10 23 0 18Q10 23 20 17Q8 9 0 15Z" fill="#fff" stroke={c} strokeWidth={2.6} strokeLinejoin="round" />}
    </g>
  );
};

/* ---------- letters as people ---------- */
export type Skin = [string, string, string];
export const SK: Record<string, Skin> = {blue: ['url(#qBlue)', '#fff', '#1c4a86'], must: ['url(#qMust)', '#5a2f06', '#a86d0c'], mint: ['url(#qMint)', '#17544a', '#4d9580'], pink: ['url(#qPink)', '#5e1730', '#b04a6a'], white: ['url(#qWhite)', NAVY, '#b9c9dc'], red: ['url(#qRed)', '#fff', '#7a2422'], teal: ['url(#qTeal)', '#fff', '#1a655a']};
/** a letter on legs. x, y = the ground between its feet; s = 1 is about 215 high. go = how briskly it walks, arms: 0 down, 1 up */
export const Tile: React.FC<{
  t: number; x: number; y: number; s?: number; ch: string; skin?: string; mood?: Mood2; lx?: number; ly?: number; go?: number; pace?: number; arms?: [number, number]; bag?: boolean; scarf?: number; seed?: number; bow?: number; a?: number; pass?: number; sit?: boolean; flip?: boolean; key?: any; legs?: boolean; o?: number; children?: any;
}> = ({t, x, y, s = 1, ch, skin = 'white', mood = 'calm', lx = 0, ly = 0, go = 0, pace = 1.7, arms = [0, 0], bag, scarf = 0, seed = 0, bow = 0, a = 0, pass = 0, sit, flip, legs = true, o = 1, children}) => {
  if (s <= 0.01 || o <= 0) return null;
  const [bg, fg, sd] = SK[skin],
    ph = (t * pace + rnd(seed)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 9 * go + Math.abs(sn(t, 2.1, rnd(seed))) * 2.4 * (1 - go),
    y0 = sit ? 0 : -34,
    B = y0 - bob; // the bottom of the tile
  const hand = (d: number, q: number): [number, number] => [d * mix(80, 78, q) + Math.sin(ph + (d > 0 ? 0 : Math.PI)) * 10 * go, B + mix(-26, -142, q) + (q > 0.5 ? sn(t, 0.6, d * 0.2) * 5 : 0)];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${a})`} opacity={o}>
      <ellipse cy={2} rx={62} ry={9} fill="#3b2c4a" opacity={0.24} />
      {legs && !sit && [-1, 1].map((d) => <Leg key={d} d={d} q={ph + (d > 0 ? Math.PI : 0)} go={go} y0={B - 8} shoe={skin === 'must' ? '#c0392b' : skin === 'blue' ? '#ffd23a' : '#4b6b8c'} />)}
      <g transform={`rotate(${bow * 24 + sn(t, 2.9, rnd(seed)) * 1.2} 0 ${B})`}>
        <Hand x0={-58} y0={B - 70} x={hand(-1, arms[0])[0]} y={hand(-1, arms[0])[1]} />
        <path d={`M62 ${B - 158}q12 5 12 18V${B - 16}q0 16 -14 16H50`} fill={sd} stroke={INK} strokeWidth={4} />
        <rect x={-62} y={B - 168} width={124} height={168} rx={22} fill={bg} stroke={INK} strokeWidth={5} />
        <path d={`M-50 ${B - 146}Q-50 ${B - 158} -36 ${B - 158}H10`} stroke="#fff" strokeWidth={6} opacity={0.6} fill="none" strokeLinecap="round" />
        <Mug t={t} x={0} y={B - 130} r={36} mood={mood} lx={flip ? -lx : lx} ly={ly} seed={seed} />
        <g transform={flip ? 'scale(-1 1)' : undefined}>
          <G ch={ch} x={0} y={B - 18} s={ch === 'Ш' || ch === 'அ' ? 76 : 88} c={fg} />
        </g>
        {scarf > 0 && (
          <g strokeLinejoin="round" stroke={INK} strokeWidth={4} opacity={cl(scarf * 3)}>
            <path d={`M-66 ${B - 92}Q0 ${B - 76} 66 ${B - 92}V${B - 72}Q0 ${B - 56} -66 ${B - 72}Z`} fill="#fff" />
            <path d={`M34 ${B - 80}l34 -2q14 42 ${6 + sn(t, 1.6) * 6} ${76 * scarf}l-38 4Z`} fill="#fff" />
            <g transform={`translate(54 ${B - 22}) rotate(-4) scale(${flip ? -1 : 1} 1)`}>
              <Txt x={0} y={8} s={29} c="#d6452f">
                65
              </Txt>
            </g>
          </g>
        )}
        {pass > 0 && (
          <g transform={`translate(74 ${B - 80}) scale(${pass}) rotate(8)`}>
            <rect x={-6} y={-32} width={78} height={56} rx={9} fill="url(#qGold)" stroke={INK} strokeWidth={4} />
            <g transform={flip ? 'translate(66 0) scale(-1 1)' : undefined}>
              <Txt x={33} y={11} s={38} c="#5a2f06">
                59
              </Txt>
            </g>
          </g>
        )}
        <Hand x0={60} y0={B - 70} x={hand(1, arms[1])[0]} y={hand(1, arms[1])[1]} />
        {bag && (
          <g transform={`translate(${hand(-1, arms[0])[0]} ${hand(-1, arms[0])[1] + 6}) rotate(${sn(t, 1.1) * 4 * (0.3 + go)})`} strokeLinejoin="round" stroke={INK} strokeWidth={3.6}>
            <path d="M-13 8Q-13 -4 0 -4Q13 -4 13 8" fill="none" />
            <rect x={-32} y={8} width={64} height={44} rx={7} fill="#b5563c" />
            <path d="M-14 8v44M14 8v44" stroke="#ffd98a" />
          </g>
        )}
        {children}
      </g>
    </g>
  );
};

/* ---------- lists as books ---------- */
export type Bk = 'ascii' | 'iscii' | 'west' | 'uni' | 'greek' | 'rus' | 'other';
const BOOK: Record<Bk, {c: string; side: string; name: string; w: number; h: number; d: number; ink: string}> = {
  ascii: {c: 'url(#qBlue)', side: '#1d4f91', name: 'ASCII', w: 150, h: 210, d: 20, ink: '#fff'},
  iscii: {c: 'url(#qTeal)', side: '#1a655a', name: 'ISCII', w: 160, h: 220, d: 48, ink: '#fff'},
  west: {c: 'url(#qGrey)', side: '#49607c', name: 'WESTERN', w: 172, h: 226, d: 36, ink: '#fff'},
  uni: {c: 'url(#qGold)', side: '#a96f12', name: 'UNICODE', w: 250, h: 320, d: 74, ink: '#5a2f06'},
  greek: {c: 'url(#qWhite)', side: '#5d93d0', name: 'GREEK', w: 156, h: 214, d: 34, ink: '#2a66ad'},
  rus: {c: 'url(#qRed)', side: '#6f1f22', name: 'RUSSIAN', w: 164, h: 220, d: 36, ink: '#fff'},
  other: {c: 'url(#qPink)', side: '#a84868', name: 'LIST', w: 150, h: 210, d: 24, ink: '#fff'},
};
/** a closed book on legs. x, y = the ground between its feet */
export const Book: React.FC<{t: number; x: number; y: number; s?: number; k: Bk; mood?: Mood2; lx?: number; ly?: number; go?: number; arms?: [number, number]; bow?: number; a?: number; seed?: number; bulb?: number; legs?: boolean; sq?: number; turn?: number}> = ({t, x, y, s = 1, k, mood = 'calm', lx = 0, ly = 0, go = 0, arms = [0, 0], bow = 0, a = 0, seed = 0, bulb = 0, legs = true, sq = 0, turn = 0}) => {
  if (s <= 0.01) return null;
  const b = BOOK[k],
    ph = (t * 1.6 + rnd(seed)) * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 9 * go + Math.abs(sn(t, 2.3, rnd(seed))) * 2.4 * (1 - go),
    B = (legs ? -36 : 0) - bob,
    w = b.w,
    h = b.h,
    X = -w / 2;
  const hand = (d: number, q: number): [number, number] => [d * (w / 2 + 24 + (d > 0 ? b.d * 0.6 : 0)), B - mix(h * 0.16, h * 0.86, q) + (q > 0.5 ? sn(t, 0.7, d * 0.2) * 5 : 0)];
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * (1 + sq * 0.5)} ${s * (1 - sq)})`} strokeLinejoin="round">
      <ellipse cx={b.d * 0.3} cy={2} rx={w * 0.62} ry={12} fill="#3b2c4a" opacity={0.24} />
      {legs && [-1, 1].map((d) => <Leg key={d} d={d * 1.6} q={ph + (d > 0 ? Math.PI : 0)} go={go} y0={B - 6} shoe={k === 'uni' ? '#8d3f1d' : '#3d3a55'} />)}
      <g transform={`rotate(${bow * 22} 0 ${B}) scale(${Math.cos(turn * Math.PI) >= 0 ? Math.max(0.05, Math.cos(turn * Math.PI)) : Math.min(-0.05, Math.cos(turn * Math.PI))} 1)`}>
        <Hand x0={X} y0={B - h * 0.42} x={hand(-1, arms[0])[0]} y={hand(-1, arms[0])[1]} />
        {/* the pages: the thickness is the length of the list */}
        <path d={`M${w / 2 - 8} ${B - h + 6}l${b.d} -13V${B - 15}l${-b.d} 13Z`} fill="#fff9e8" stroke={INK} strokeWidth={4.4} />
        {[0.25, 0.5, 0.75].map((q) => (
          <path key={q} d={`M${w / 2 - 8 + b.d * q} ${B - h + 6 - 13 * q}V${B - 2 - 13 * q}`} stroke="#d8c89c" strokeWidth={2.6} />
        ))}
        <path d={`M${X + 6} ${B - h}l${b.d} -13H${w / 2 - 8 + b.d}l${-b.d} 13Z`} fill="#fff4d6" stroke={INK} strokeWidth={4.4} />
        <rect x={X} y={B - h} width={w} height={h} rx={10} fill={b.c} stroke={INK} strokeWidth={5.4} />
        <rect x={X} y={B - h} width={20} height={h} rx={8} fill={b.side} stroke={INK} strokeWidth={4} />
        <path d={`M${X + 36} ${B - h + 16}H${w / 2 - 30}`} stroke="#fff" strokeWidth={6} opacity={0.55} strokeLinecap="round" />
        {k === 'uni' && [[X + 38, B - h + 30], [w / 2 - 20, B - h + 30], [X + 38, B - 22], [w / 2 - 20, B - 22]].map(([p, q], i) => <Star key={i} x={p} y={q} r={13} c="#fff7cf" />)}
        {turn < 0.5 && <Mug t={t} x={10} y={B - h * 0.63} r={w * 0.3} mood={mood} lx={lx} ly={ly} seed={seed} monocle={k === 'west'} />}
        <g transform={turn > 0.5 ? `translate(20 ${-h * 0.16}) scale(-1 1)` : undefined}>
          <text x={10} y={B - h * 0.13} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={w * (b.name.length > 6 ? 0.165 : k === 'greek' ? 0.2 : 0.23)} fill={b.ink}>
            {b.name}
          </text>
        </g>
        {k === 'greek' && (
          <g transform={`translate(4 ${B - h - 4}) rotate(-8)`} stroke={INK} strokeWidth={3}>
            <path d="M-60 0Q0 -26 62 -6" stroke="#6b7d2e" strokeWidth={6} fill="none" strokeLinecap="round" />
            {[-48, -28, -8, 12, 32, 50].map((q, i) => (
              <ellipse key={i} cx={q} cy={-14 - 7 * Math.cos(q / 40) + (i % 2 ? 14 : -6)} rx={14} ry={7} fill={i % 2 ? '#9cb84e' : '#7f9c39'} transform={`rotate(${i % 2 ? 30 : -34} ${q} ${-14})`} />
            ))}
          </g>
        )}
        {k === 'rus' && (
          <g transform={`translate(8 ${B - h + 4})`} stroke={INK} strokeWidth={4.4}>
            <path d="M-66 0Q-74 -62 0 -66Q74 -62 66 0Z" fill="#8a5a3a" />
            <path d="M-80 6Q-88 -20 -66 -24Q-50 -36 -30 -28Q-10 -40 12 -28Q34 -38 52 -26Q88 -24 80 6Q60 18 40 10Q20 20 0 11Q-22 20 -42 10Q-62 18 -80 6Z" fill="#b98357" />
          </g>
        )}
        <Hand x0={w / 2 + b.d * 0.5} y0={B - h * 0.42} x={hand(1, arms[1])[0]} y={hand(1, arms[1])[1]} />
        {bulb > 0 && <Bulb x={8} y={B - h - (k === 'rus' ? 128 : 84)} s={bulb} />}
      </g>
    </g>
  );
};
export const Bulb: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={4.4}>
    <circle r={78} fill="url(#qHalo)" stroke="none" />
    <circle r={56} fill="#ffe27a" opacity={0.45} stroke="none" />
    <path d="M-15 32Q-15 20 -24 10A32 32 0 1 1 24 10Q15 20 15 32Z" fill="url(#qLampOn)" />
    <rect x={-14} y={32} width={28} height={18} rx={5} fill="url(#qGrey)" />
    <path d="M-9 4l6 -10l6 10l6 -10" fill="none" stroke="#d9731a" />
  </g>
);
/** an open list: character on the left, number on the right. x, y = the middle of the bottom; rows on two pages */
export const Open: React.FC<{x: number; y: number; s?: number; k: Bk; rows: [string, string][]; hot?: number; hotP?: number; flick?: number; note?: string; t?: number; open?: number}> = ({x, y, s = 1, k, rows, hot = -1, hotP = 1, flick = 0, note, open = 1}) => {
  const b = BOOK[k],
    half = Math.ceil(rows.length / 2),
    rh = 330 / Math.max(half, 1);
  return s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * mix(0.5, 1, open)} ${s})`} strokeLinejoin="round">
      <ellipse cy={2} rx={420} ry={20} fill="#3b2c4a" opacity={0.2} />
      <path d="M-402 -14Q-200 14 0 -4Q200 14 402 -14V-402Q200 -376 0 -394Q-200 -376 -402 -402Z" fill={b.c} stroke={INK} strokeWidth={7} />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M0 -14Q${d * 190} 0 ${d * 384} -24V-410Q${d * 190} -386 0 -402Z`} fill="url(#qPaper)" stroke={INK} strokeWidth={5} />
          <path d={`M0 -14Q${d * 60} -10 ${d * 80} -11V-399Q${d * 40} -398 0 -402Z`} fill="#c9a86a" opacity={0.22} />
        </g>
      ))}
      {rows.map(([ch, n], i) => {
        const d = i < half ? -1 : 1,
          r = i < half ? i : i - half,
          yy = -386 + (r + 0.5) * rh + 6,
          cx = d < 0 ? -292 : 100,
          fs = Math.min(rh * 0.66, 76),
          on = i === hot;
        return (
          <g key={i}>
            {on && <rect x={d < 0 ? -368 : 18} y={yy - rh * 0.46} width={350} height={rh * 0.92} rx={14} fill="#ffd84a" opacity={0.85 * hotP} stroke="#d6452f" strokeWidth={6} />}
            <G ch={ch} x={cx} y={yy + fs * 0.35} s={fs} c={on ? '#a02c1b' : NAVY} />
            <path d={`M${cx + 58} ${yy}h52m-13 -11l13 11l-13 11`} stroke={MUST} strokeWidth={7} fill="none" strokeLinecap="round" />
            <text x={cx + 184} y={yy + fs * 0.33} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={fs * (n.length > 4 ? 0.62 : 0.82)} fill={on ? '#a02c1b' : '#4b6b8c'}>
              {n}
            </text>
          </g>
        );
      })}
      {flick > 0 && flick < 1 && <path d={`M0 -14Q${Math.cos(flick * Math.PI) * 190} ${-40 - Math.sin(flick * Math.PI) * 90} ${Math.cos(flick * Math.PI) * 384} ${-24 - Math.sin(flick * Math.PI) * 60}V${-410 - Math.sin(flick * Math.PI) * 60}Q${Math.cos(flick * Math.PI) * 190} ${-420 - Math.sin(flick * Math.PI) * 90} 0 -402Z`} fill="#fffaf0" stroke={INK} strokeWidth={5} />}
      {note && (
        <g transform="translate(0 -440)">
          <rect x={-note.length * 15 - 26} y={-32} width={note.length * 30 + 52} height={60} rx={14} fill={b.side} stroke={INK} strokeWidth={5} />
          <Txt x={0} y={15} s={42}>
            {note}
          </Txt>
        </g>
      )}
    </g>
  );
};

/* ---------- numbers that travel ---------- */
/** a parcel with a number. x, y = middle of its bottom, 130 wide */
export const Parcel: React.FC<{x: number; y: number; s?: number; n: string; a?: number; tick?: number; list?: string}> = ({x, y, s = 1, n, a = 0, tick = 0, list = 'UTF-8'}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
      <ellipse cy={2} rx={76} ry={9} fill="#3b2c4a" opacity={0.2} stroke="none" />
      <path d="M65 -108l22 -16V-18L65 0Z" fill="#a87440" />
      <path d="M-65 -108l22 -16H87l-22 16Z" fill="#f6dcae" />
      <rect x={-65} y={-108} width={130} height={108} rx={5} fill="url(#qKraft)" />
      <rect x={-52} y={-88} width={104} height={62} rx={8} fill="#fffdf5" strokeWidth={4} />
      <Txt x={0} y={list ? -49 : -40} s={list ? 43 : 48} c="#a02c1b">
        {n}
      </Txt>
      {list && (
        <Txt x={0} y={-31} s={17} c="#7a4a08">
          {list}
        </Txt>
      )}
      <path d="M-65 -14H65" stroke="#d6452f" strokeWidth={6} />
      {tick > 0 && (
        <g transform={`translate(62 -114) scale(${tick})`}>
          <circle r={30} fill="#43b581" />
          <path d="M-14 1l10 11l19 -23" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
/** a small ticket with a number and, under it, the name of its list */
export const Ticket: React.FC<{x: number; y: number; s?: number; n: string; list?: string; a?: number; c?: string}> = ({x, y, s = 1, n, list, a = 0, c = '#a02c1b'}) => {
  if (s <= 0.01) return null;
  const w = Math.max(n.length * 46 + 50, (list?.length || 0) * 19 + 44);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round">
      <path d={`M${-w / 2} -48H${w / 2}V-14A14 14 0 0 0 ${w / 2} 14V${list ? 74 : 48}H${-w / 2}V14A14 14 0 0 0 ${-w / 2} -14Z`} fill="url(#qPaper)" stroke={INK} strokeWidth={5} />
      <Txt x={0} y={26} s={70} c={c}>
        {n}
      </Txt>
      {list && (
        <Txt x={0} y={61} s={29} c="#4b6b8c">
          {list}
        </Txt>
      )}
    </g>
  );
};

/* ---------- the secret ---------- */
/** a root of ginger with dark glasses. x, y = its middle, about 200 wide */
export const Ginger: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood2; lift?: number; legs?: boolean; go?: number; a?: number; lx?: number; arms?: number}> = ({t, x, y, s = 1, mood = 'proud', lift = 0, legs, go = 0, a = 0, lx = 0, arms = 0}) => {
  if (s <= 0.01) return null;
  const ph = t * 1.6 * Math.PI * 2,
    bob = Math.abs(Math.sin(ph)) * 8 * go;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {legs && <ellipse cy={114} rx={80} ry={10} fill="#3b2c4a" opacity={0.24} />}
      {legs && <g transform="translate(0 112)">{[-1, 1].map((d) => <Leg key={d} d={d * 1.4} q={ph + (d > 0 ? Math.PI : 0)} go={go} y0={-52 - bob} shoe="#ef6a55" />)}</g>}
      <g transform={`translate(0 ${-bob})`}>
        {legs && <Hand x0={-84} y0={10} x={-112} y={mix(48, -60, arms)} />}
        <path d="M-30 -52Q-62 -60 -58 -92Q-52 -118 -28 -112Q-8 -106 -6 -78Q10 -84 22 -78Q28 -108 54 -108Q82 -104 78 -76Q74 -54 62 -44Q104 -46 112 -16Q114 16 80 18Q70 18 62 14Q58 60 14 62Q-18 62 -34 42Q-52 62 -78 52Q-104 38 -92 12Q-84 -4 -66 -6Q-66 -40 -30 -52Z" fill="url(#qGing)" stroke={INK} strokeWidth={6} />
        <path d="M-48 -86Q-34 -78 -22 -88M44 -82Q56 -74 68 -82M-80 24Q-68 32 -60 24M84 -30Q82 -14 92 -8M-8 46Q6 52 20 44M-26 -40Q-40 -34 -46 -22" stroke="#9a6a2c" strokeWidth={5} fill="none" />
        <path d="M-46 -104q6 -4 12 -2M50 -98q8 -2 12 2" stroke="#fff3d6" strokeWidth={6} fill="none" />
        <Mug t={t} x={0} y={-14} r={44} mood={mood} lx={lx} />
        <g transform={`translate(0 ${-lift * 58}) rotate(${-lift * 10})`} stroke="#14141f" strokeWidth={5}>
          <path d="M-46 -34H-3Q-2 8 -24 8Q-46 6 -46 -34Z" fill="#26283c" />
          <path d="M3 -34H46Q46 6 24 8Q2 8 3 -34Z" fill="#26283c" />
          <path d="M-52 -34H52" strokeWidth={8} />
          <path d="M-36 -24l-4 14M14 -24l-4 14" stroke="#aebfe0" strokeWidth={6} />
        </g>
        {legs && <Hand x0={78} y0={14} x={114} y={mix(48, -60, arms)} />}
      </g>
    </g>
  );
};
export const Laddoo: React.FC<{x: number; y: number; r: number; seed?: number}> = ({x, y, r, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 50})`}>
    <circle r={50} fill="url(#qLadd)" stroke={INK} strokeWidth={4.6} />
    {[...Array(9)].map((_, i) => {
      const g = i * 2.4 + seed,
        q = 12 + rnd(i + seed) * 26;
      return <circle key={i} cx={Math.cos(g) * q} cy={Math.sin(g) * q} r={3.6} fill={i % 3 ? '#fff0bf' : '#7fae4a'} opacity={0.95} />;
    })}
    <ellipse cx={-17} cy={-24} rx={14} ry={7} fill="#fff6d2" opacity={0.75} transform="rotate(-30 -17 -24)" />
  </g>
);
export const Pyramid: React.FC<{x: number; y: number; r?: number; n?: number; miss?: number}> = ({x, y, r = 36, n = 4, miss = 0}) => {
  const L: [number, number][] = [];
  for (let k = n; k > 0; k--) for (let i = 0; i < k; i++) L.push([x + (i - (k - 1) / 2) * r * 1.9, y - r - (n - k) * r * 1.62]);
  return (
    <g>
      <path d={`M${x - n * r - 26} ${y - 8}H${x + n * r + 26}Q${x + n * r} ${y + 20} ${x} ${y + 20}Q${x - n * r} ${y + 20} ${x - n * r - 26} ${y - 8}Z`} fill="url(#qGold)" stroke={INK} strokeWidth={5} />
      <path d={`M${x - 20} ${y + 18}h40l14 34h-68Z`} fill="url(#qGold)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {L.slice(0, L.length - miss).map(([a, b], i) => (
        <Laddoo key={i} x={a} y={b} r={r} seed={i * 1.3} />
      ))}
    </g>
  );
};
/** the gold recipe box. open 0..1, x, y = middle of its bottom, 150 wide */
export const RecipeBox: React.FC<{x: number; y: number; s?: number; open?: number; lock?: number}> = ({x, y, s = 1, open = 0, lock = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
    <ellipse cy={2} rx={90} ry={10} fill="#3b2c4a" opacity={0.22} stroke="none" />
    {open > 0.05 && <path d={`M-60 -78h120l-6 ${-40 * open}h-108Z`} fill="#fffaf0" strokeWidth={4} />}
    <g transform={`translate(-76 -78) rotate(${-open * 62})`}>
      <path d="M0 0V-22Q0 -46 26 -46H126Q152 -46 152 -22V0Z" fill="url(#qGold)" />
      <path d="M20 -28H120" stroke="#fff7cf" strokeWidth={7} strokeLinecap="round" />
    </g>
    <rect x={-76} y={-80} width={152} height={80} rx={8} fill="url(#qGold)" />
    <path d="M-52 -58H52M-52 -20H52" stroke="#b97a10" strokeWidth={4} />
    <g opacity={open > 0.3 ? 0 : 1} transform={`translate(0 ${-62 - (1 - lock) * 46})`}>
      <path d="M-15 2V-12A15 15 0 0 1 15 -12V2" fill="none" strokeWidth={13} />
      <path d="M-15 2V-12A15 15 0 0 1 15 -12V2" fill="none" stroke="#dfe8f2" strokeWidth={6} />
    </g>
    <rect x={-25} y={-64} width={50} height={40} rx={8} fill="url(#qGrey)" />
    <circle cy={-47} r={5.5} fill={INK} stroke="none" />
    <path d="M0 -46V-35" strokeWidth={5} strokeLinecap="round" />
  </g>
);
export const KeyI: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M0 0H58M42 0V16M56 0V20" stroke={INK} strokeWidth={17} />
    <circle cx={-20} r={18} stroke={INK} strokeWidth={17} />
    <path d="M0 0H58M42 0V16M56 0V20" stroke="#f3c13a" strokeWidth={8} />
    <circle cx={-20} r={18} stroke="#f3c13a" strokeWidth={8} />
  </g>
);
export const Envelope: React.FC<{x: number; y: number; s?: number; a?: number}> = ({x, y, s = 1, a = 0}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
      <rect x={-70} y={-46} width={140} height={92} rx={9} fill="url(#qPaper)" />
      <path d="M-68 -42L0 14L68 -42" fill="#ffe9bd" />
      <circle cy={12} r={18} fill="#d6452f" strokeWidth={4} />
      <path d="M-7 12l5 6l10 -12" stroke="#fff" fill="none" strokeWidth={4.6} strokeLinecap="round" />
    </g>
  );
/** a wall clock with honest hands */
export const Clock: React.FC<{x: number; y: number; r?: number; h: number; ring?: number; t?: number}> = ({x, y, r = 60, h, ring = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${ring * sn(t, 0.1) * 4}) scale(${r / 60})`}>
    <circle cx={4} cy={6} r={61} fill="#3b2c4a" opacity={0.18} />
    <circle r={60} fill="url(#qBrass)" stroke={INK} strokeWidth={4.4} />
    <circle r={50} fill="#fffdf6" stroke={INK} strokeWidth={3} />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-2.2} y={-46} width={4.4} height={i % 3 ? 7 : 12} rx={2} fill={NAVY} transform={`rotate(${i * 30})`} />
    ))}
    <path d="M0 6V-24" stroke={NAVY} strokeWidth={7.5} strokeLinecap="round" transform={`rotate(${(h % 12) * 30})`} />
    <path d="M0 8V-37" stroke="#d6452f" strokeWidth={5} strokeLinecap="round" transform={`rotate(${(h % 1) * 360})`} />
    <circle r={5} fill={INK} />
  </g>
);
/** a sign on a card: navy on white, with an outline */
export const Card: React.FC<{x: number; y: number; w: number; s?: number; children: string; o?: number; k?: number; c?: string; bg?: string; a?: number}> = ({x, y, w, s = 40, children, o = 1, k = 1, c = NAVY, bg = '#fffdf6', a = 0}) =>
  k <= 0.01 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`} opacity={o}>
      <rect x={-w / 2} y={-s * 0.86} width={w} height={s * 1.72} rx={s * 0.42} fill={bg} stroke={INK} strokeWidth={5} />
      <Txt x={0} y={s * 0.35} s={s} c={c}>
        {children}
      </Txt>
    </g>
  );
export const Tick: React.FC<{x: number; y: number; s?: number; c?: string; w?: number}> = ({x, y, s = 1, c = '#2f9e6a', w = 9}) => <path d={`M${x - 13 * s} ${y}l${10 * s} ${11 * s}l${19 * s} ${-24 * s}`} stroke={c} strokeWidth={w * s} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
export const Arr: React.FC<{x0: number; y0: number; x1: number; y1: number; p?: number; c?: string; w?: number; bend?: number}> = ({x0, y0, x1, y1, p = 1, c = '#d6452f', w = 13, bend = 0}) => {
  if (p <= 0.02) return null;
  const mx = (x0 + x1) / 2,
    my = (y0 + y1) / 2 - bend,
    q = (u: number): [number, number] => [(1 - u) ** 2 * x0 + 2 * u * (1 - u) * mx + u * u * x1, (1 - u) ** 2 * y0 + 2 * u * (1 - u) * my + u * u * y1],
    [ex, ey] = q(p),
    [fx, fy] = q(Math.max(0, p - 0.06)),
    an = (Math.atan2(ey - fy, ex - fx) * 180) / Math.PI,
    d = [...Array(17)].map((_, i) => q((i / 16) * p).join(' ')).join('L');
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d={'M' + d} stroke="#fff" strokeWidth={w + 12} fill="none" />
      <path d="M-20 -20L10 0L-20 20" transform={`translate(${ex} ${ey}) rotate(${an}) scale(${w / 13})`} stroke="#fff" strokeWidth={26} fill="none" />
      <path d={'M' + d} stroke={c} strokeWidth={w} fill="none" />
      <path d="M-20 -20L10 0L-20 20" transform={`translate(${ex} ${ey}) rotate(${an}) scale(${w / 13})`} stroke={c} strokeWidth={13} fill="none" />
    </g>
  );
};
/** a steel mixing bowl with a face */
export const Bowl: React.FC<{t: number; x: number; y: number; s?: number; mood?: Mood2; lx?: number; seed?: number; face?: number; fill?: string}> = ({t, x, y, s = 1, mood = 'calm', lx = 0, seed = 0, face = 1, fill}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={5}>
    <ellipse cy={1} rx={70} ry={9} fill="#3b2c4a" opacity={0.2} stroke="none" />
    <path d="M-92 -84Q-84 0 -30 0H30Q84 0 92 -84Z" fill="url(#qGrey)" />
    <path d="M-72 -70Q-66 -22 -40 -10" stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
    <ellipse cy={-84} rx={92} ry={17} fill={fill || '#dfe8f2'} />
    {face > 0 && (
      <g stroke="none" opacity={face}>
        <Mug t={t} x={0} y={-46} r={34} mood={mood} lx={lx} seed={seed} />
      </g>
    )}
  </g>
);
export const Paw: React.FC<{x: number; y: number; s: number; a?: number; o?: number}> = ({x, y, s, a = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} fill="#8a4f2a" opacity={o}>
    <path d="M0 -6Q20 -6 24 14Q26 30 0 26Q-26 30 -24 14Q-20 -6 0 -6Z" />
    <ellipse cx={-26} cy={-10} rx={8} ry={11} transform="rotate(-24 -26 -10)" />
    <ellipse cx={-10} cy={-24} rx={8} ry={12} transform="rotate(-8 -10 -24)" />
    <ellipse cx={10} cy={-24} rx={8} ry={12} transform="rotate(8 10 -24)" />
    <ellipse cx={26} cy={-10} rx={8} ry={11} transform="rotate(24 26 -10)" />
  </g>
);
/** a door with a number plate. open 0..1 shows who lives there */
export const Door: React.FC<{x: number; y: number; s?: number; n: string; open: number; c: string; children?: any; name: string; id: string}> = ({x, y, s = 1, n, open, c, children, name, id}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" stroke={INK} strokeWidth={6}>
    <path d="M-150 0V-370Q-150 -500 0 -500Q150 -500 150 -370V0Z" fill="#fffaf0" />
    <clipPath id={'dr' + id}>
      <path d="M-122 0V-360Q-122 -470 0 -470Q122 -470 122 -360V0Z" />
    </clipPath>
    <path d="M-122 0V-360Q-122 -470 0 -470Q122 -470 122 -360V0Z" fill="#fff3c4" />
    <g clipPath={`url(#dr${id})`}>
      <g stroke="none">{children}</g>
      <g transform={`translate(-122 0) skewY(${-open * 9}) scale(${mix(1, 0.16, open)} 1)`}>
        <path d="M0 40V-500H244V40Z" fill={c} />
        <rect x={32} y={-250} width={180} height={210} rx={8} fill="none" stroke={INK} strokeWidth={5} opacity={0.4} />
        <rect x={56} y={-396} width={132} height={76} rx={12} fill="url(#qGold)" />
        <Txt x={122} y={-338} s={58} c="#5a2f06">
          {n}
        </Txt>
        <circle cx={212} cy={-190} r={13} fill="url(#qGold)" />
      </g>
    </g>
    <path d="M-122 0V-360Q-122 -470 0 -470Q122 -470 122 -360V0" fill="none" />
    <rect x={-132} y={-590} width={264} height={66} rx={14} fill="#fffdf6" />
    <Txt x={0} y={-543} s={42} c={NAVY}>
      {name}
    </Txt>
  </g>
);
export const Flower: React.FC<{x: number; y: number; s: number; c?: string; a?: number}> = ({x, y, s, c = '#ff8fb0', a = 0}) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke={INK} strokeWidth={3.6}>
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cy={-22} rx={14} ry={19} fill={c} transform={`rotate(${i * 72})`} />
      ))}
      <circle r={12} fill="#ffd84a" />
    </g>
  );
export const Puff: React.FC<{t: number; a: number; x: number; y: number; r?: number}> = (p) => <Poof {...p} c="#ffffff" n={14} />;
export {Pic, Spark, GOLD, eo};
/** short lines flying off the place where two things meet */
export const Bonk: React.FC<{t: number; a: number; x: number; y: number; r?: number; c?: string; n?: number; d?: number}> = ({t, a, x, y, r = 70, c = '#ef6a55', n = 9, d = 0.45}) => {
  const p = (t - a) / d;
  if (p < 0 || p > 1) return null;
  const e = eo(p);
  return (
    <g transform={`translate(${x} ${y})`} stroke={c} strokeWidth={r * 0.13 * (1 - p) + 1} strokeLinecap="round">
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * Math.PI * 2 + 0.3;
        return <path key={i} d={`M${Math.cos(g) * r * (0.35 + e * 0.75)} ${Math.sin(g) * r * (0.35 + e * 0.75)}L${Math.cos(g) * r * (0.6 + e * (0.75 + 0.3 * rnd(i)))} ${Math.sin(g) * r * (0.6 + e * (0.75 + 0.3 * rnd(i)))}`} />;
      })}
    </g>
  );
};

/* ---------- the seats of a list: every number has one ---------- */
// ISCII, second half: number of the first seat of each run, and who sits there (IS 13194:1991, as in the mapping file for Devanagari on unicode.org)
const RUNS: [number, string][] = [
  [0xa1, '\u0901\u0902\u0903अआइईउऊऋऎएऐऍऒओऔऑकखगघङचछजझञटठडढणतथदध\u0928\u0929पफबभमय\u095fर\u0931लळ\u0934वशषसह'],
  [0xda, '\u093e\u093f\u0940\u0941\u0942\u0943\u0946\u0947\u0948\u0945\u094a\u094b\u094c\u0949\u094d\u093c।'],
  [0xf1, '०१२३४५६७८९'],
];
export const seat = (n: number): string => {
  if (n < 128) return n > 32 && n < 127 ? String.fromCharCode(n) : '\0'; // \0: a seat for a command, such as new line
  for (const [a, s] of RUNS) if (n >= a && n < a + [...s].length) return [...s][n - a];
  return '';
};
/** 128 seats, 16 in a row, from `first`. x, y = top left; c = size of a seat; pop(n) = how far the one on seat n has arrived */
export const Seats: React.FC<{x: number; y: number; c?: number; first?: number; pop?: (n: number) => number; tone?: 'blue' | 'must'; hot?: number; from?: (n: number) => [number, number]}> = ({x, y, c = 52, first = 0, pop = () => 1, tone = 'blue', hot = -1, from}) => (
  <g>
    <rect x={x - 16} y={y - 16} width={c * 16 + 32} height={c * 8 + 32} rx={18} fill="url(#qWhite)" stroke={INK} strokeWidth={6} />
    {[...Array(128)].map((_, i) => <rect key={'s' + i} x={x + (i % 16) * c + 3} y={y + Math.floor(i / 16) * c + 3} width={c - 6} height={c - 6} rx={9} fill={first + i === hot ? '#ffd84a' : '#dbe5f2'} stroke="#9db0c8" strokeWidth={2} />)}
    {[...Array(128)].map((_, i) => {
      const n = first + i,
        X = x + (i % 16) * c,
        Y = y + Math.floor(i / 16) * c,
        ch = seat(n),
        p = cl(pop(n), 0, 1.3),
        [dx, dy] = from && p < 1 ? from(n) : [0, 0],
        q = 1 - cl(p);
      return (
        <g key={i}>
          {ch && p > 0 && (
            <g transform={`translate(${X + c / 2 + dx * q} ${Y + c / 2 + dy * q}) scale(${from ? 1 : p})`}>
              <rect x={-c / 2 + 5} y={-c / 2 + 5} width={c - 10} height={c - 10} rx={8} fill={ch === '\0' ? 'url(#qGrey)' : tone === 'blue' ? 'url(#qBlue)' : 'url(#qMust)'} stroke={INK} strokeWidth={2.4} />
              {ch === '\0' ? <circle r={c * 0.09} fill="#fff" /> : <G ch={ch} s={c * 0.56} y={c * 0.19} c={tone === 'blue' ? '#fff' : '#5a2f06'} />}
            </g>
          )}
        </g>
      );
    })}
  </g>
);
/** a white block to stand on, with a gold number plate */
export const Stand: React.FC<{x: number; y: number; h?: number; w?: number; n: string; lit?: number; list?: string}> = ({x, y, h = 120, w = 190, n, lit = 0, list}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <ellipse cy={2} rx={w * 0.62} ry={12} fill="#3b2c4a" opacity={0.2} stroke="none" />
    <path d={`M${-w / 2} 0V${-h}H${w / 2}V0Z`} fill="url(#qWhite)" />
    <path d={`M${-w / 2 - 10} ${-h}l18 -22H${w / 2 - 8}l18 22Z`} fill="#fff" />
    <rect x={-w * 0.43} y={-h * 0.82} width={w * 0.86} height={h * 0.66} rx={10} fill="url(#qGold)" />
    {lit > 0 && <rect x={-w * 0.43} y={-h * 0.82} width={w * 0.86} height={h * 0.66} rx={10} fill="#fff3b0" opacity={lit} stroke="#d6452f" strokeWidth={6} />}
    <Txt x={0} y={list ? -h * 0.46 : -h * 0.36} s={Math.min(h * 0.4, (w * 1.24) / n.length)} c="#5a2f06">
      {n}
    </Txt>
    {list && <Txt x={0} y={-h * 0.24} s={h * 0.17} c="#7a4a08">{list}</Txt>}
  </g>
);

/** a gold picture frame, w x h inside; x, y = its middle */
export const Frame: React.FC<{x: number; y: number; w?: number; h?: number; a?: number; n?: string; lit?: number; children?: any}> = ({x, y, w = 200, h = 230, a = 0, n, lit = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${a} 0 ${-h * 0.7})`} strokeLinejoin="round">
    <path d={`M${-w * 0.3} ${-h / 2 - 16}L0 ${-h / 2 - 58}L${w * 0.3} ${-h / 2 - 16}`} stroke="#8a6a34" strokeWidth={5} fill="none" />
    <circle cx={0} cy={-h / 2 - 60} r={8} fill="#d6452f" stroke={INK} strokeWidth={4} />
    <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={10} fill="url(#qGold)" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fffdf6" stroke={INK} strokeWidth={5} />
    {children}
    {n && (
      <g transform={`translate(0 ${h / 2 + 62})`}>
        <rect x={-w * 0.46} y={-34} width={w * 0.92} height={64} rx={12} fill={lit > 0 ? '#ffe27a' : '#fffdf6'} stroke={lit > 0 ? '#d6452f' : INK} strokeWidth={lit > 0 ? 7 : 5} />
        <Txt x={0} y={13} s={40} c="#5a2f06">{n}</Txt>
      </g>
    )}
  </g>
);
export const Cake: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M-150 0H150L132 16H-132Z" fill="url(#qGold)" />
    <rect x={-124} y={-84} width={248} height={84} rx={12} fill="url(#qPink)" />
    <path d="M-124 -56V-72Q-124 -90 -104 -90H104Q124 -90 124 -72V-56Q108 -34 92 -56Q76 -34 60 -56Q44 -34 28 -56Q12 -34 -4 -56Q-20 -34 -36 -56Q-52 -34 -68 -56Q-84 -34 -100 -56Q-112 -40 -124 -56Z" fill="#fffaf0" />
    {[...Array(10)].map((_, i) => (
      <g key={i} transform={`translate(${-104 + i * 23.1} -88)`}>
        <rect x={-5} y={-42} width={10} height={42} fill={i % 2 ? '#8fc4f2' : '#ffd23a'} strokeWidth={3} />
        <path d={`M0 -46Q${-10 + 2 * sn(t, 0.5, i * 0.17)} -56 ${sn(t, 0.7, i * 0.21) * 4} -74Q${10 + 2 * sn(t, 0.6, i * 0.3)} -56 0 -46Z`} fill="#ffb52e" strokeWidth={3} />
      </g>
    ))}
    <Txt x={0} y={-10} s={40} c="#5e1730">10</Txt>
  </g>
);
