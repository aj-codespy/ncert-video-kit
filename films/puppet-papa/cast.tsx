// The cast and props of this film. The family and the places are painted (pictures.json). Faces, the king, the mouth and the letters are drawn here so they can act.
import React, {useId} from 'react';
import {Glow, Pic, Place, Spark, back, blink, cl, ei, eio, eo, fontFamily, hOf, kf, mix, pr, rnd, sc, sn, type View} from '@kit';

export const INK = '#2b1a2e';
const useUid = () => 'u' + useId().replace(/[^a-zA-Z0-9]/g, '');
export const popIn = (t: number, a: number, d = 0.38) => (t < a ? 0 : pr(t, a, a + d, back));
/** 1 for a moment around each of these times: a jaw, a hop, a touch */
export const beats = (t: number, at: number[], up = 0.07, down = 0.16) => at.reduce((m, a) => Math.max(m, t < a - up || t > a + down ? 0 : t < a ? eio((t - a + up) / up) : 1 - eio((t - a) / down)), 0);
/** chatter: a jaw that flaps between two moments */
export const chat = (t: number, a: number, b: number, per = 0.24) => (t < a || t > b ? 0 : Math.abs(Math.sin(((t - a) / per) * Math.PI)) * cl((b - t) * 8));

/* ---- the 25 letters and their six places. This is the only copy: everything on screen reads it ---- */
export type Row = {en: string; sa: string; c: string; pale: string; letters: string[]};
export const ROWS: Row[] = [
  {en: 'THROAT', sa: 'कण्ठः', c: '#1f8fe0', pale: '#cfe9ff', letters: ['क', 'ख', 'ग', 'घ', 'ङ']},
  {en: 'PALATE', sa: 'तालु', c: '#22a35c', pale: '#cdf3da', letters: ['च', 'छ', 'ज', 'झ', 'ञ']},
  {en: 'ROOF', sa: 'मूर्धा', c: '#ee7410', pale: '#ffe0c2', letters: ['ट', 'ठ', 'ड', 'ढ', 'ण']},
  {en: 'TEETH', sa: 'दन्तः', c: '#c79300', pale: '#fff0b8', letters: ['त', 'थ', 'द', 'ध', 'न']},
  {en: 'LIPS', sa: 'ओष्ठः', c: '#e5306f', pale: '#ffd3e2', letters: ['प', 'फ', 'ब', 'भ', 'म']},
];
export const NOSE = {en: 'NOSE', sa: 'नासिका', c: '#8350dd', pale: '#e6dafc'};

export const Paint: React.FC = () => (
  <defs>
    <radialGradient id="qWood" cx=".36" cy=".25" r=".9">
      <stop offset="0" stopColor="#ffe0b0" />
      <stop offset=".5" stopColor="#f0b878" />
      <stop offset="1" stopColor="#bf7a3c" />
    </radialGradient>
    <linearGradient id="qRobe" x1="0" x2="1">
      <stop offset="0" stopColor="#ff5a5a" />
      <stop offset=".45" stopColor="#dc2740" />
      <stop offset="1" stopColor="#961530" />
    </linearGradient>
    <linearGradient id="qGold" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff3a6" />
      <stop offset=".5" stopColor="#ffcb35" />
      <stop offset="1" stopColor="#d68a0c" />
    </linearGradient>
    <linearGradient id="qTurban" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ffb24a" />
      <stop offset="1" stopColor="#f2690f" />
    </linearGradient>
    <linearGradient id="qSkin" x1="0" x2="1">
      <stop offset="0" stopColor="#c47d48" />
      <stop offset=".45" stopColor="#dc985f" />
      <stop offset="1" stopColor="#e6a56b" />
    </linearGradient>
    <linearGradient id="qTongue" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff8f94" />
      <stop offset="1" stopColor="#e2475f" />
    </linearGradient>
    <linearGradient id="qLip" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#ff82a6" />
      <stop offset="1" stopColor="#d93468" />
    </linearGradient>
    <radialGradient id="qTom" cx=".35" cy=".28" r=".85">
      <stop offset="0" stopColor="#ff9a78" />
      <stop offset=".45" stopColor="#f2432f" />
      <stop offset="1" stopColor="#b01f1f" />
    </radialGradient>
    <linearGradient id="qBlue" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#5f95f2" />
      <stop offset="1" stopColor="#2557bd" />
    </linearGradient>
    <radialGradient id="qPearl" cx=".35" cy=".25" r=".95">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".6" stopColor="#f6efe6" />
      <stop offset="1" stopColor="#d3c2b6" />
    </radialGradient>
    <radialGradient id="qBead" cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset=".5" stopColor="#bfe8ff" />
      <stop offset="1" stopColor="#5db4ec" />
    </radialGradient>
  </defs>
);

/* ---- lettering that takes any script ---- */
export const Big: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; edge?: string; r?: number; anchor?: any; children: string}> = ({t, a, b = 1e9, x, y, s = 110, c = '#fff', edge = INK, r = 0, anchor = 'middle', children}) => {
  if (t < a || t > b) return null;
  const k = popIn(t, a, 0.42) * (1 - pr(t, b - 0.2, b, ei));
  return (
    <g transform={`translate(${x} ${y + sn(t, 3.1) * 4}) rotate(${r + sn(t, 4.3) * 0.6}) scale(${Math.max(k, 0)})`}>
      <text textAnchor={anchor} y={s * 0.36} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={c} stroke={edge} strokeWidth={s * 0.2} strokeLinejoin="round" paintOrder="stroke">
        {children}
      </text>
    </g>
  );
};
/** a card with a place name in English and Sanskrit, and a line that points at the place */
export const Sign: React.FC<{t: number; a: number; b?: number; x: number; y: number; row: {en: string; sa: string; c: string}; s?: number; to?: [number, number]; note?: string}> = ({t, a, b = 1e9, x, y, row, s = 62, to, note}) => {
  if (t < a || t > b) return null;
  const k = Math.max(0, popIn(t, a) * (1 - pr(t, b - 0.2, b, ei))),
    w = s * (row.en === 'NOSE' ? 7.6 : 6.7),
    h = s * (note ? 2.6 : 1.75),
    q = pr(t, a, a + 0.35);
  return (
    <g>
      {to && (
        <g strokeLinecap="round" opacity={cl(k)}>
          <path d={`M${x} ${y}L${mix(x, to[0], q)} ${mix(y, to[1], q)}`} stroke="#fff" strokeWidth={16} />
          <path d={`M${x} ${y}L${mix(x, to[0], q)} ${mix(y, to[1], q)}`} stroke={row.c} strokeWidth={8} />
        </g>
      )}
      <g transform={`translate(${x} ${y}) scale(${k}) rotate(${sn(t, 3.7) * 0.8})`}>
        <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={s * 0.42} fill="#1a2350" opacity=".18" />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={s * 0.42} fill={row.c} stroke="#fff" strokeWidth={8} />
        <text textAnchor="middle" x={-w * 0.17} y={(note ? -s * 0.42 : 0) + s * 0.35} fontFamily={fontFamily} fontWeight={800} fontSize={s * 0.92} fill="#fff">
          {row.en}
        </text>
        <text textAnchor="middle" x={w * (row.en === 'NOSE' ? 0.24 : 0.32)} y={(note ? -s * 0.42 : 0) + s * 0.33} fontFamily={fontFamily} fontWeight={800} fontSize={s * 0.86} fill="#fff">
          {row.sa}
        </text>
        {note && (
          <text textAnchor="middle" y={s * 0.88} fontFamily={fontFamily} fontWeight={800} fontSize={s * 0.56} fill="#fff">
            {note}
          </text>
        )}
      </g>
    </g>
  );
};
/** a small paper card, for names and for the king's opinions */
export const Card: React.FC<{t: number; a: number; b?: number; x: number; y: number; s?: number; c?: string; fg?: string; r?: number; pin?: boolean; children: string}> = ({t, a, b = 1e9, x, y, s = 40, c = '#fffaf0', fg = INK, r = 0, pin, children}) => {
  if (t < a || t > b) return null;
  const k = Math.max(0, popIn(t, a) * (1 - pr(t, b - 0.2, b, ei))),
    w = [...children].reduce((n, ch) => n + (/[MWmw]/.test(ch) ? 0.92 : /[iIl.,:!' ]/.test(ch) ? 0.36 : /[A-Z]/.test(ch) ? 0.72 : 0.6), 0) * s + s * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(${r + sn(t, 3.3) * 1.2})`}>
      <rect x={-w / 2 + 4} y={-s * 0.8 + 8} width={w} height={s * 1.7} rx={s * 0.24} fill="#1a2350" opacity=".2" />
      <rect x={-w / 2} y={-s * 0.8} width={w} height={s * 1.7} rx={s * 0.24} fill={c} stroke={INK} strokeWidth={s * 0.09} />
      {pin && <circle cy={-s * 0.8} r={s * 0.2} fill="#e8364a" stroke={INK} strokeWidth={s * 0.07} />}
      <text textAnchor="middle" y={s * 0.41} fontFamily={fontFamily} fontWeight={800} fontSize={s} fill={fg}>
        {children}
      </text>
    </g>
  );
};
export const Note: React.FC<{x?: number; y?: number; children?: string}> = ({x = 70, y = 1018, children = 'a drawing, not to scale'}) => (
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={800} fontSize={27} fill="#3a4468" stroke="#fff" strokeWidth={7} strokeLinejoin="round" paintOrder="stroke">
    {children}
  </text>
);
/** one letter tile. lit 0..1 fills it with the colour of its row */
export const Tile: React.FC<{x: number; y: number; s: number; ch: string; c: string; lit?: number; pale?: string; r?: number; o?: number}> = ({x, y, s, ch, c, lit = 1, pale = '#fff', r = 0, o = 1}) =>
  s <= 0 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${(s / 100) * (1 + 0.1 * lit * (1 - lit) * 4)})`} opacity={o}>
      <rect x={-46} y={-40} width={92} height={92} rx={20} fill="#1a2350" opacity=".22" />
      <rect x={-46} y={-46} width={92} height={92} rx={20} fill={pale} stroke={c} strokeWidth={6} />
      <rect x={-46} y={-46} width={92} height={92} rx={20} fill={c} opacity={lit} />
      <text textAnchor="middle" y={24} fontFamily={fontFamily} fontWeight={800} fontSize={64} fill={lit > 0.5 ? '#fff' : c}>
        {ch}
      </text>
    </g>
  );

/* ---- faces, drawn on the blank ones. Units are the picture's own pixels, 0,0 is the point between the eyes ---- */
export type Feel = 'still' | 'calm' | 'happy' | 'laugh' | 'shock' | 'worry' | 'grand' | 'think';
type FaceP = {t: number; feel?: Feel; lx?: number; ly?: number; snap?: number; open?: number; shut?: number};
type Look = {brow: string; lip: string; girl?: boolean; lash?: boolean; glasses?: boolean; seed: number};
const LOOKS: Record<string, Look> = {
  girl: {brow: '#231c22', lip: '#d2476a', girl: true, lash: true, seed: 0.2},
  papa: {brow: '#1f1b20', lip: '#8f4238', seed: 0.9},
  mother: {brow: '#241a1e', lip: '#cf2f45', lash: true, seed: 1.7},
  dada: {brow: '#f4f1ec', lip: '#8f4238', glasses: true, seed: 2.6},
  kaka: {brow: '#55525a', lip: '#8f4238', seed: 3.4},
  chacha: {brow: '#1f1b20', lip: '#97443a', seed: 4.3},
};
/** lips with a real seam. open 0 = shut tight, 1 = wide; press = squeezed together */
export const Lips: React.FC<{w: number; open: number; c?: string; press?: number; smile?: number}> = ({w, open, c = '#d2476a', press = 0, smile = 0.5}) => {
  const id = useUid(),
    W = (w / 2) * (1 - press * 0.12),
    o = open * w * 0.42,
    u = w * (0.13 + press * 0.05),
    k = w * 0.12 * smile * (1 - press);
  const inTop = `Q0 ${-o * 0.35 + k * 0.6} ${W * 0.86} ${-k * 0.3}`,
    inBot = `Q0 ${o * 1.25 + k * 1.1} ${-W * 0.86} ${-k * 0.3}`;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <clipPath id={id}>
        <path d={`M${-W * 0.86} ${-k * 0.3}${inTop}${inBot}Z`} />
      </clipPath>
      {open > 0.03 && (
        <g clipPath={`url(#${id})`}>
          <rect x={-w} y={-w} width={2 * w} height={2 * w} fill="#6b1734" />
          <rect x={-W} y={-w * 0.3} width={2 * W} height={w * 0.3 + o * 0.12 + k * 0.5 + w * 0.035} fill="#fff" />
          <ellipse cy={o * 0.8 + k + w * 0.1} rx={W * 0.6} ry={o * 0.32} fill="#ff7c86" />
        </g>
      )}
      <path d={`M${-W} ${-k * 0.4}Q${-W * 0.45} ${-u * 1.25 - o * 0.45 + k * 0.4} ${-W * 0.14} ${-u - o * 0.4 + k * 0.5}Q0 ${-u * 0.6 - o * 0.4 + k * 0.5} ${W * 0.14} ${-u - o * 0.4 + k * 0.5}Q${W * 0.45} ${-u * 1.25 - o * 0.45 + k * 0.4} ${W} ${-k * 0.4}L${W * 0.86} ${-k * 0.3}Q0 ${-o * 0.35 + k * 0.6} ${-W * 0.86} ${-k * 0.3}Z`} fill={c} stroke="#7a2338" strokeWidth={w * 0.028} />
      <path d={`M${-W} ${-k * 0.4}Q0 ${u * 2.5 + o * 1.35 + k * 1.3} ${W} ${-k * 0.4}L${W * 0.86} ${-k * 0.3}${inBot}Z`} fill={c} stroke="#7a2338" strokeWidth={w * 0.028} />
      {press > 0.3 && (
        <g stroke="#7a2338" strokeWidth={w * 0.03} fill="none" opacity={press}>
          <path d={`M${-W * 0.5} ${-u * 0.7}v${u * 0.5}M${-W * 0.2} ${-u * 0.8}v${u * 0.5}M${W * 0.2} ${-u * 0.8}v${u * 0.5}M${W * 0.5} ${-u * 0.7}v${u * 0.5}`} />
          <path d={`M${-W * 1.12} ${-u * 0.6}q${-w * 0.07} ${u * 0.6} 0 ${u * 1.3}M${W * 1.12} ${-u * 0.6}q${w * 0.07} ${u * 0.6} 0 ${u * 1.3}`} />
        </g>
      )}
      {open <= 0.03 && <path d={`M${-W * 0.95} ${-k * 0.4}Q0 ${k * 1.1} ${W * 0.95} ${-k * 0.4}`} stroke="#5e1229" strokeWidth={w * 0.045} fill="none" />}
      <path d={`M${-W * 0.3} ${u * 0.75 + o * 0.98 + k * 0.7}q${W * 0.3} ${u * 0.25} ${W * 0.6} 0`} stroke="#fff" strokeWidth={w * 0.03} fill="none" opacity=".45" />
    </g>
  );
};
const Mug: React.FC<FaceP & {who: Look; gap: number; turn: number; tilt?: number}> = ({t, who, gap, turn, tilt = 0, feel = 'calm', lx = 0, ly = 0, snap = 0, open = 0, shut = 0}) => {
  const id = useUid(),
    big = feel === 'shock' ? 1.22 : 1,
    closed = feel === 'laugh' ? 1 : Math.max(shut, blink(t, who.seed)),
    lift = {still: 0, calm: 0, happy: -3, laugh: -5, shock: -13, worry: -4, grand: -2, think: -2}[feel],
    slant = {still: 0, calm: 0, happy: -3, laugh: -4, shock: -4, worry: -17, grand: 9, think: 4}[feel],
    lidY = (feel === 'shock' ? 21 : feel === 'grand' || feel === 'think' ? 9 : 13.5) * (1 - closed * 0.8),
    mx = turn * 9,
    my = 63;
  return (
    <g transform={`rotate(${tilt})`} strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((d) => {
        const far = Math.sign(turn) === d ? 1 - Math.abs(turn) * 0.42 : 1,
          x = d * gap * (Math.sign(turn) === d ? 1 - Math.abs(turn) * 0.14 : 1);
        return (
          <g key={d} transform={`translate(${x} 0)`}>
            <ellipse cx={d * 10 + turn * 4} cy={37} rx={13 * far} ry={8} fill="#ef5a4e" opacity=".28" />
            <g transform={`scale(${far} 1)`}>
              {closed > 0.85 ? (
                <path d={feel === 'laugh' ? 'M-14 5Q0 -13 14 5' : 'M-13 1Q0 10 13 1'} stroke={INK} strokeWidth={5} fill="none" />
              ) : (
                <g>
                  <clipPath id={id + (d + 1)}>
                    <ellipse rx={13 * big} ry={Math.max(1, 17 * big * (1 - closed * 0.9))} />
                  </clipPath>
                  <ellipse rx={13 * big} ry={Math.max(1, 17 * big * (1 - closed * 0.9))} fill="#fff" stroke="#6b3f2a" strokeWidth={1.6} />
                  <g clipPath={`url(#${id + (d + 1)})`}>
                    <circle cx={lx * 5.4} cy={ly * 6.5} r={feel === 'shock' ? 7.5 : 11.5} fill="#54301c" />
                    <circle cx={lx * 5.4} cy={ly * 6.5} r={feel === 'shock' ? 4.6 : 6.4} fill="#1b0f14" />
                    <circle cx={lx * 5.4 + 3.4} cy={ly * 6.5 - 4} r={3} fill="#fff" />
                    {feel !== 'shock' && <rect x={-15} y={-20} width={30} height={feel === 'grand' || feel === 'think' ? 13 : 8.5} fill="#c98550" />}
                  </g>
                  <path d={`M${-13 * big} ${-5}Q${-9 * big} ${-lidY} 0 ${-lidY}Q${9 * big} ${-lidY} ${13 * big} -5`} stroke={INK} strokeWidth={4.4} fill="none" />
                  {who.lash && <path d={`M${d * 13 * big} -6l${d * 7} -6M${d * 10 * big} -12l${d * 6} -7`} stroke={INK} strokeWidth={3.2} />}
                </g>
              )}
              <path d={`M-15 ${-28}Q0 -37 15 -28`} transform={`translate(0 ${lift}) rotate(${d * -slant} 0 -30)`} stroke={who.brow} strokeWidth={who.lash ? 5.5 : 8.5} fill="none" />
              {who.brow === '#f4f1ec' && <path d={`M-15 ${-31}Q0 -40 15 -31`} transform={`translate(0 ${lift}) rotate(${d * -slant} 0 -30)`} stroke="#8d8078" strokeWidth={2} fill="none" />}
              {who.glasses && <circle r={24} fill="#cfeaff" fillOpacity=".22" stroke="#8a5a1e" strokeWidth={4} />}
            </g>
          </g>
        );
      })}
      {who.glasses && <path d={`M${-gap + 24} -3Q0 -9 ${gap - 24} -3`} stroke="#8a5a1e" strokeWidth={4} fill="none" />}
      <path d={turn ? `M${mx + turn * 6 - Math.sign(turn) * 3} 12q${Math.sign(turn) * 11} 18 ${Math.sign(turn) * -2} 20` : 'M-7 30Q0 36 7 30'} stroke="#8f4c26" strokeWidth={4} fill="none" />
      <g transform={`translate(${mx} ${my}) scale(${1 - Math.abs(turn) * 0.22} 1)`}>
        {who.girl ? (
          <Lips w={feel === 'laugh' ? 60 : 48} open={(feel === 'laugh' ? 0.75 : feel === 'shock' ? 0.6 : feel === 'happy' ? 0.42 : feel === 'worry' ? 0.12 : open || 0.16) * (1 - cl(snap * 1.2))} press={snap} smile={feel === 'worry' ? -0.7 : feel === 'shock' ? -0.2 : 0.75} />
        ) : feel === 'laugh' || feel === 'happy' || open > 0.1 ? (
          <g>
            <path d={`M-26 -8Q0 ${-2} 26 -8Q${24} ${feel === 'laugh' ? 26 + sn(t, 0.36) * 3 : 12 + open * 12} 0 ${feel === 'laugh' ? 27 + sn(t, 0.36) * 3 : 13 + open * 12}Q-24 ${feel === 'laugh' ? 26 + sn(t, 0.36) * 3 : 12 + open * 12} -26 -8Z`} fill="#6b1734" stroke={who.lash ? who.lip : '#5a2320'} strokeWidth={who.lash ? 6 : 4} />
            <path d="M-21 -5Q0 1 21 -5Q19 3 0 5Q-19 3 -21 -5Z" fill="#fff" />
          </g>
        ) : feel === 'shock' ? (
          <ellipse rx={9} ry={13} fill="#6b1734" stroke={who.lip} strokeWidth={4} />
        ) : (
          <path d={feel === 'worry' ? 'M-17 6Q-8 -5 0 2T17 -1' : feel === 'grand' ? 'M-17 1Q0 6 17 -3' : 'M-19 -4Q0 13 19 -4'} stroke={who.lip} strokeWidth={who.lash ? 8 : 6} fill="none" />
        )}
      </g>
    </g>
  );
};
/** a face seen from the side, for the walking pose */
const SideFace: React.FC<FaceP> = ({t, feel = 'happy'}) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx={-14} cy={48} rx={13} ry={9} fill="#ef5a4e" opacity=".3" />
    {blink(t, 0.7) > 0.7 ? (
      <path d="M-10 4Q0 10 9 3" stroke={INK} strokeWidth={5} fill="none" />
    ) : (
      <g>
        <path d="M-11 0Q-8 -17 6 -17Q12 -6 9 12Q-6 16 -11 0Z" fill="#fff" />
        <ellipse cx={4} cy={-2} rx={6.5} ry={9.5} fill="#54301c" />
        <ellipse cx={5} cy={-2} rx={3.6} ry={6} fill="#1b0f14" />
        <circle cx={7} cy={-6} r={2.6} fill="#fff" />
        <path d="M-12 -2Q-8 -18 8 -18M-12 -2l-8 -4M-10 -9l-7 -6" stroke={INK} strokeWidth={4.4} fill="none" />
      </g>
    )}
    <path d={`M-14 ${feel === 'shock' ? -40 : -34}Q-2 ${feel === 'shock' ? -50 : -44} 11 ${feel === 'shock' ? -39 : -33}`} stroke="#231c22" strokeWidth={6} fill="none" />
    <path d={feel === 'happy' ? 'M34 53Q24 71 8 58Q22 55 34 53Z' : 'M34 58Q24 64 12 58'} fill={feel === 'happy' ? '#6b1734' : 'none'} stroke="#d2476a" strokeWidth={5.5} />
  </g>
);

/* ---- people. k = how many screen pixels one picture pixel becomes: the same k keeps everybody in proportion ---- */
type Pose = {who: string; face: [number, number]; gap: number; turn: number; tilt?: number; foot: [number, number]; side?: boolean; neck?: [number, number]; fist?: [number, number, number]};
const POSES: Record<string, Pose> = {
  show: {who: 'girl', face: [257, 145], gap: 35, turn: 0, foot: [257, 1212], fist: [512, 262, 5]},
  practise: {who: 'girl', face: [392, 138], gap: 31, turn: 0.6, tilt: 3, foot: [235, 1168], fist: [545, 262, 7]},
  oops: {who: 'girl', face: [352, 148], gap: 35, turn: 0, foot: [352, 1182], fist: [612, 235, 14]},
  study: {who: 'girl', face: [297, 156], gap: 35, turn: 0, foot: [297, 740]},
  explore: {who: 'girl', face: [349, 122], gap: 30, turn: 1, foot: [310, 1178], side: true},
  triumph: {who: 'girl', face: [396, 243], gap: 35, turn: 0, tilt: -4, foot: [430, 1300], fist: [655, 66, 8]},
  papa: {who: 'papa', face: [283, 148], gap: 34, turn: 0, foot: [283, 1296]},
  laugh: {who: 'papa', face: [262, 138], gap: 32, turn: 0.55, tilt: -9, foot: [390, 1290]},
  mother: {who: 'mother', face: [277, 152], gap: 32, turn: -0.3, tilt: -6, foot: [420, 1212]},
  grandfather: {who: 'dada', face: [273, 146], gap: 35, turn: 0, foot: [275, 1236]},
  uncle: {who: 'kaka', face: [440, 146], gap: 35, turn: 0, foot: [425, 1248]},
  young: {who: 'chacha', face: [272, 160], gap: 32, turn: -0.5, tilt: 5, foot: [250, 1190]},
};
export type PoseId = keyof typeof POSES & string;
export const Man: React.FC<FaceP & {id: string; x: number; y: number; k: number; flip?: boolean; a?: number; sq?: number; o?: number; king?: Partial<KingP> | null; front?: any; behind?: any; shadow?: boolean}> = ({id, x, y, k, flip, a = 0, sq = 1, o = 1, king, front, behind, shadow = true, ...f}) => {
  if (o <= 0) return null;
  const p = POSES[id],
    W = 1 / sc(id, 1);
  return (
    <g opacity={o}>
      {shadow && <ellipse cx={x} cy={y} rx={215 * k} ry={24 * k} fill="#2a1840" opacity=".2" />}
      <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * sq * (1 + sn(f.t, 2.9, LOOKS[p.who].seed) * 0.0035)}) translate(${-p.foot[0]} ${-p.foot[1]})`}>
        {behind}
        <Pic id={id} x={0} y={0} w={W} />
        <g transform={`translate(${p.face[0]} ${p.face[1]})`}>{p.side ? <SideFace {...f} /> : <Mug {...f} who={LOOKS[p.who]} gap={p.gap} turn={p.turn} tilt={p.tilt} />}</g>
        {king !== undefined && king !== null && p.fist && <King t={f.t} x={p.fist[0]} y={p.fist[1]} a={p.fist[2]} s={1} {...king} />}
        {front}
      </g>
    </g>
  );
};
/** a round photograph of somebody's face */
export const Photo: React.FC<FaceP & {id: string; x: number; y: number; r: number; c?: string; bg?: string; s?: number; a?: number}> = ({id, x, y, r, c = '#fff', bg = '#d9ecff', s = 1, a = 0, ...f}) => {
  const uid = useUid(),
    p = POSES[id],
    k = r / 165;
  if (s <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`}>
      <circle cy={6} r={r + 12} fill="#1a2350" opacity=".2" />
      <circle r={r + 10} fill={c} stroke={INK} strokeWidth={3} />
      <clipPath id={uid}>
        <circle r={r} />
      </clipPath>
      <circle r={r} fill={bg} />
      <g clipPath={`url(#${uid})`}>
        <g transform={`scale(${k}) translate(${-p.face[0]} ${-p.face[1] - 8})`}>
          <Pic id={id} x={0} y={0} w={1 / sc(id, 1)} />
          <g transform={`translate(${p.face[0]} ${p.face[1]})`}>
            <Mug {...f} who={LOOKS[p.who]} gap={p.gap} turn={p.turn} tilt={p.tilt} />
          </g>
        </g>
      </g>
    </g>
  );
};

/** the girl's head and shoulders drawn in code, traced from the painted one, so that a close-up of her lips stays sharp. x, y = between the eyes */
export const Bust: React.FC<FaceP & {x: number; y: number; k: number; a?: number; flip?: boolean}> = ({x, y, k, a = 0, flip, ...f}) => {
  const j = (f.snap ?? 0) * 3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k}) translate(-257 -145)`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M100 345Q140 300 205 285L230 255H290L315 285Q370 292 402 335Q440 420 470 760H40Q60 430 100 345Z" fill="#2255ea" stroke="#0d1c55" strokeWidth={5} />
      <path d="M52 560Q70 410 122 326L138 318Q92 420 82 700H42Z" fill="#6ea0ff" opacity=".7" />
      <path d="M392 330Q425 420 455 760H400Q400 480 372 330Z" fill="#1737b0" opacity=".7" />
      <path d="M232 316H290L300 760H215Z" fill="#fff" stroke="#0d1c55" strokeWidth={5} />
      <path d="M218 262L236 340L214 345Q195 320 205 285Z" fill="#2f66f2" stroke="#0d1c55" strokeWidth={5} />
      <path d="M296 262L280 340L304 348Q328 312 316 280Z" fill="#2f66f2" stroke="#0d1c55" strokeWidth={5} />
      {[355, 414, 473, 533, 592].map((v, i) => (
        <circle key={v} cx={294 + i * 6} cy={v} r={7} fill="url(#qGold)" stroke="#5a3a0c" strokeWidth={3} />
      ))}
      <path d="M227 235H292V285Q262 320 228 288Z" fill="#c07a46" stroke="#5a2f1c" strokeWidth={4} />
      <path d="M185 60Q155 90 157 145Q168 185 178 210Q160 260 166 300Q158 335 165 375L205 372Q214 330 208 290Q222 250 200 205L335 190Q356 160 355 110Q350 40 300 22Q220 -5 185 60Z" fill="#2c2527" stroke="#0f0b0d" strokeWidth={5} />
      {[168, 340].map((q, i) => (
        <g key={q} transform={`translate(${q + (i ? 5 : 0)} 170) scale(${i ? -1 : 1} 1)`}>
          <path d="M12 -20Q-10 -34 -10 -6Q-8 20 12 28Z" fill="#dc985f" stroke="#5a2f1c" strokeWidth={4} />
          <path d="M6 -10Q-4 -14 -3 0Q0 10 5 12" fill="none" stroke="#9a5b30" strokeWidth={3.4} />
        </g>
      ))}
      <path d={`M182 150Q178 ${205} 212 ${234 + j}Q236 ${255 + j * 1.5} 257 ${255 + j * 1.5}Q282 ${254 + j} 304 ${234 + j}Q336 204 333 130Q318 88 286 50Q250 90 196 112Q184 128 182 150Z`} fill="url(#qSkin)" stroke="#5a2f1c" strokeWidth={4.5} />
      <path d="M286 44Q262 86 194 112Q176 132 178 168Q160 150 158 110Q168 40 236 20Q300 10 334 52Q358 90 354 150Q346 160 338 150Q334 100 286 44Z" fill="#2c2527" stroke="#0f0b0d" strokeWidth={5} />
      <path d="M190 78Q204 48 244 40L222 58L250 56Q216 72 190 78ZM302 48L330 86L316 82Z" fill="#6d5f58" opacity=".8" />
      <g fill="#2c2527" stroke="#0f0b0d" strokeWidth={4}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${166 - i} ${222 + i * 42}Q${187} ${206 + i * 42} ${206} ${222 + i * 42}Q${212} ${250 + i * 42} ${186} ${268 + i * 42}Q${160} ${250 + i * 42} ${166 - i} ${222 + i * 42}Z`} />
        ))}
        <path d="M174 396Q150 440 180 482Q212 450 202 396Z" />
        <rect x={172} y={382} width={32} height={15} rx={5} fill="url(#qGold)" stroke="#5a3a0c" />
      </g>
      <g transform="translate(257 145)">
        <Mug {...f} who={LOOKS.girl} gap={35} turn={0} />
      </g>
    </g>
  );
};
/** the shock when lips meet */
export const SnapRing: React.FC<{t: number; a: number; x: number; y: number; r?: number}> = ({t, a, x, y, r = 260}) => {
  const p = (t - a) / 0.5;
  if (p < 0 || p > 1) return null;
  return (
    <g transform={`translate(${x} ${y})`} opacity={1 - p} strokeLinecap="round">
      {[...Array(14)].map((_, i) => {
        const g = (i / 14) * Math.PI * 2 + 0.2,
          q = eo(p);
        // none across her eyes
        if (Math.sin(g) < -0.3) return null;
        return <path key={i} d={`M${Math.cos(g) * r * (0.35 + q * 0.5)} ${Math.sin(g) * r * 0.75 * (0.35 + q * 0.5)}L${Math.cos(g) * r * (0.55 + q * 0.6)} ${Math.sin(g) * r * 0.75 * (0.55 + q * 0.6)}`} stroke={i % 2 ? '#fff' : '#e5306f'} strokeWidth={r * 0.06} />;
      })}
    </g>
  );
};

/* ---- the king: a rude glove puppet. x, y = the fist inside him ---- */
export type KFeel = 'grand' | 'bored' | 'disgust' | 'shock' | 'joy' | 'sly';
export type KingP = {t: number; x: number; y: number; s?: number; a?: number; jaw?: number; feel?: KFeel; lx?: number; ly?: number; slip?: number; armL?: number; armR?: number; flip?: boolean; hop?: number; robe?: boolean};
export const King: React.FC<KingP> = ({t, x, y, s = 1, a = 0, jaw = 0, feel = 'grand', lx = 0, ly = 0, slip = 0, armL, armR, flip, hop = 0, robe = true}) => {
  const id = useUid(),
    J = jaw * 25,
    br = {grand: [-6, 14, 2], bored: [4, -4, 4], disgust: [6, 24, -4], shock: [-24, -10, -24], joy: [-12, -12, -12], sly: [-16, 20, 6]}[feel],
    lid = {grand: 0.34, bored: 0.58, disgust: 0.46, shock: 0, joy: 0, sly: 0.42}[feel],
    wob = sn(t, 2.3) * 2 + jaw * -3,
    L = armL ?? 34 + sn(t, 1.9) * 7,
    R = armR ?? 34 + sn(t, 2.1, 0.3) * 7,
    bl = blink(t, 1.3) > 0.6;
  return (
    <g transform={`translate(${x} ${y - hop}) rotate(${a}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeLinejoin="round" strokeLinecap="round" strokeWidth={5}>
      {/* sleeves and wooden hands */}
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * 36} -52) scale(${d} 1) rotate(${d < 0 ? L : R})`}>
          <path d="M-8 -17Q34 -26 62 -22L66 22Q30 20 -8 18Z" fill={d < 0 ? 'url(#qRobe)' : '#a81a34'} />
          <rect x={56} y={-25} width={15} height={50} rx={7} fill="#fff" strokeWidth={4} />
          <path d="M70 -14Q94 -24 102 -4Q104 16 84 17L70 14Z" fill="url(#qWood)" />
          <path d="M78 -16Q78 -34 90 -30Q96 -24 90 -12" fill="url(#qWood)" />
        </g>
      ))}
      {robe && (
        <g>
          <path d="M-40 -74Q-58 0 -74 92Q-38 106 0 104Q38 106 74 92Q58 0 40 -74Z" fill="url(#qRobe)" />
          <path d="M-22 -40Q-32 30 -36 98M22 -40Q32 30 36 98" stroke="#7d1029" strokeWidth={4} fill="none" opacity=".55" />
          <path d="M-74 92Q-38 106 0 104Q38 106 74 92L70 70Q36 84 0 83Q-36 84 -70 70Z" fill="url(#qGold)" strokeWidth={4} />
          {[-30, 2, 34].map((v) => (
            <circle key={v} cy={v} r={7} fill="url(#qGold)" strokeWidth={3} />
          ))}
        </g>
      )}
      <path d="M-58 -78Q-64 -50 -40 -44Q-18 -32 0 -36Q18 -32 40 -44Q64 -50 58 -78Z" fill="#fffdf6" strokeWidth={4} />
      {[-40, -16, 14, 40].map((q, i) => (
        <path key={q} d={`M${q} ${-62 + (i % 2) * 10}l3 9`} strokeWidth={5} />
      ))}
      {/* the head */}
      <g transform={`translate(0 -84) rotate(${wob})`}>
        <path d="M-62 -70Q-86 -84 -84 -58Q-80 -36 -60 -40ZM62 -70Q86 -84 84 -58Q80 -36 60 -40Z" fill="#dd9c5c" strokeWidth={4} />
        <path d={`M-30 0V${8 + J}Q0 ${22 + J} 30 ${8 + J}V-20H-30Z`} fill="#5c1026" />
        <ellipse cy={4 + J * 0.6} rx={18} ry={9} fill="#ff6e7c" stroke="none" />
        <path d="M-68 -60Q-70 -132 0 -132Q70 -132 68 -60Q66 -12 32 0L32 -20Q0 -8 -32 -20L-32 0Q-66 -12 -68 -60Z" fill="url(#qWood)" />
        <path d="M-60 -92Q-44 -122 -8 -126" stroke="#fff" strokeWidth={7} fill="none" opacity=".55" />
        {/* the hinged chin */}
        <g transform={`translate(0 ${J})`}>
          <path d="M-30 -8Q0 4 30 -8L29 12Q14 28 0 28Q-14 28 -29 12Z" fill="url(#qWood)" />
          <path d="M-22 -5L22 -5L20 4Q0 10 -20 4Z" fill="#fff" strokeWidth={3} />
          <path d="M-7 -4V6M7 -4V6" strokeWidth={2.4} />
        </g>
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 26} -64)`}>
            <clipPath id={id + (d + 1)}>
              <ellipse rx={17} ry={feel === 'shock' ? 23 : 19} />
            </clipPath>
            <ellipse rx={17} ry={feel === 'shock' ? 23 : 19} fill="#fff" />
            <g clipPath={`url(#${id + (d + 1)})`} stroke="none">
              <circle cx={lx * 7} cy={ly * 8 + 2} r={feel === 'shock' ? 6 : 8.5} fill="#1b0f14" />
              <circle cx={lx * 7 + 3} cy={ly * 8 - 2} r={2.8} fill="#fff" />
              <rect x={-20} y={-26} width={40} height={bl ? 60 : 8 + 40 * lid} fill="#e2a666" stroke={INK} strokeWidth={4} />
            </g>
            <ellipse rx={17} ry={feel === 'shock' ? 23 : 19} fill="none" strokeWidth={4} />
          </g>
        ))}
        {/* eyebrows do half the acting */}
        <path d="M-23 7Q-26 -13 2 -13Q24 -10 25 4Q6 -3 -23 7Z" transform={`translate(-28 ${-90 + br[0]}) rotate(${br[1]})`} fill="#1d1418" strokeWidth={3} />
        <path d="M23 7Q26 -13 -2 -13Q-24 -10 -25 4Q-6 -3 23 7Z" transform={`translate(28 ${-90 + br[2]}) rotate(${-br[1]})`} fill="#1d1418" strokeWidth={3} />
        <path d="M-17 -40Q-18 -62 0 -64Q18 -62 17 -40Q12 -28 0 -28Q-12 -28 -17 -40Z" fill="#e58a52" />
        <ellipse cx={-6} cy={-50} rx={5} ry={6} fill="#ffd9b0" stroke="none" />
        {/* the moustache */}
        <g transform={`translate(0 ${-24 - jaw * 5}) rotate(${sn(t, 1.7) * 1.5})`}>
          <path d={`M0 -8Q-26 -22 -48 -2Q-68 12 -84 ${-8 - jaw * 7}Q-102 ${-30 - jaw * 8} -84 ${-36 - jaw * 6}Q-94 -14 -72 -18Q-52 -32 -26 -30Q-8 -28 0 -16Q8 -28 26 -30Q52 -32 72 -18Q94 -14 84 ${-36 - jaw * 6}Q102 ${-30 - jaw * 8} 84 ${-8 - jaw * 7}Q68 12 48 -2Q26 -22 0 -8Z`} transform="translate(0 14)" fill="#1d1418" strokeWidth={3} />
          <path d="M-60 -2Q-40 -14 -22 -10M60 -2Q40 -14 22 -10" stroke="#6a5560" strokeWidth={3} fill="none" />
        </g>
        {/* turban, then a crown that never fits */}
        <path d="M-74 -98Q-84 -160 -34 -178Q0 -190 36 -178Q84 -160 74 -98Q38 -122 0 -121Q-38 -122 -74 -98Z" fill="url(#qTurban)" />
        <path d="M-70 -120Q-20 -168 56 -166M-76 -104Q-10 -150 72 -138M-42 -172Q6 -160 72 -112" stroke="#c84c08" strokeWidth={4} fill="none" opacity=".8" />
        <g transform={`translate(${mix(4, 34, slip)} ${mix(-172, -98, slip)}) rotate(${mix(-7 + sn(t, 1.5) * 3 + jaw * 6, 27, slip)})`}>
          <path d="M-36 8L-43 -36L-21 -14L0 -48L21 -14L43 -36L36 8Q0 19 -36 8Z" fill="url(#qGold)" />
          <path d="M-36 8Q0 19 36 8L38 -4Q0 8 -38 -4Z" fill="#ffe685" strokeWidth={3} />
          {[-43, 0, 43].map((q) => (
            <circle key={q} cx={q} cy={q ? -39 : -52} r={7} fill={q ? '#3fa9f5' : '#e5306f'} strokeWidth={3.4} />
          ))}
        </g>
      </g>
    </g>
  );
};

/* ---- the inside of a mouth, cut down the middle, facing right as in the book. Box 1000 x 1000 ---- */
type Pt = [number, number];
const REST: Pt[] = [[440, 716], [450, 600], [536, 524], [640, 530], [728, 566]];
const TONGUE: Pt[][] = [
  [[440, 716], [424, 566], [464, 416], [590, 498], [722, 574]],
  [[440, 716], [470, 588], [552, 474], [630, 392], [734, 566]],
  [[440, 716], [456, 598], [540, 546], [646, 520], [709, 408]],
  [[440, 716], [450, 600], [540, 534], [662, 512], [783, 480]],
  [[440, 716], [450, 602], [540, 544], [640, 552], [728, 580]],
];
/** where each row is made, in the mouth's own box; the last one is the nose */
export const SPOT: Pt[] = [[464, 412], [630, 388], [709, 404], [784, 478], [866, 521], [640, 322]];
/** a smooth line through the points: one piece of it, or all of it */
const piece = (p: Pt[], i: number) => {
  const a = p[i - 1] || p[i],
    b = p[i],
    c = p[i + 1],
    e = p[i + 2] || c;
  return `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
};
const curve = (p: Pt[]) => p.slice(1).map((_, i) => piece(p, i)).join('');
const seg = (p: Pt[], i: number) => `M${p[i][0]} ${p[i][1]}${piece(p, i)}`;
export type Say = {row: number; press: number; nose: number; puff: number};
/** the mouth says these letters: [moment, row, nasal]. The part meets its place just before the moment and lets go on it */
export const say = (t: number, at: [number, number, number?][], hold = 0): Say => {
  let s: Say = {row: at.length ? at[0][1] : 0, press: 0, nose: 0, puff: -1};
  for (const [a, row, nasal] of at) {
    if (t < a - 0.26) break;
    s = {row, press: t < a ? pr(t, a - 0.24, a - 0.09, eio) : 1 - pr(t, a + 0.03 + hold, a + 0.2 + hold, eio), nose: nasal ? pr(t, a - 0.24, a - 0.1) * (1 - pr(t, a + 0.35, a + 0.6)) : 0, puff: !nasal && t > a + hold + 0.02 ? t - a - hold - 0.02 : -1};
  }
  return s;
};
export type MouthP = Partial<Say> & {t: number; x: number; y: number; s: number; lamps?: number[]; glow?: number; hum?: number; edge?: number; ghost?: number; peg?: number; eye?: 'shut' | 'open' | 'wide'; flipHead?: boolean; tongueFace?: 'proud' | 'wink' | null; children?: any};
/** x, y = where the middle of the mouth (box point 640, 500) lands on the screen */
export const Mouth: React.FC<MouthP> = ({t, x, y, s, row = 0, press = 0, nose = 0, lamps, glow = press, hum = 0, edge = 0, ghost, peg = 0, eye = 'open', tongueFace, children}) => {
  const id = useUid(),
    T = REST.map((p, i) => [mix(p[0], TONGUE[row][i][0], press) + (i > 1 ? sn(t, 2.4, i * 0.2) * 2 * (1 - press) : 0), mix(p[1], TONGUE[row][i][1], press)] as Pt),
    tip = T[4],
    g = row === 4 ? 30 * (1 - press) : 30,
    jaw = g * 0.4,
    c = ROWS[row].c,
    under: Pt = row === 2 ? [mix(738, 742, press), mix(610, 470, press)] : [tip[0] + 8, tip[1] + 34],
    top = curve(T);
  const lip = (d: string, k: string) => <path key={k} d={d} fill="url(#qLip)" stroke="#8c1c43" strokeWidth={5} />;
  // the parts of the tongue that touch, for the white edge
  const part = seg(T, [1, 2, 3, 3, 0][row]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-640 -500)`} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <clipPath id={id}>
          <path d="M392 372Q376 520 372 880H452L452 728L720 728Q790 700 812 640L846 560V480L790 468L742 416C680 384 590 380 520 402L470 380Z" />
        </clipPath>
      </defs>
      {/* plait, neck, head */}
      <path d="M214 520Q150 640 176 760Q196 830 160 900" stroke="#0f0b0d" strokeWidth={76} fill="none" />
      <path d="M214 520Q150 640 176 760Q196 830 160 900" stroke="#2c2527" strokeWidth={64} fill="none" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${[176, 156, 146, 158, 164][i]} ${590 + i * 56}q30 24 60 -4`} stroke="#5c4f4c" strokeWidth={6} fill="none" />
      ))}
      <path d="M268 1300Q318 900 262 700Q196 600 192 470C176 220 340 92 540 92C720 92 802 172 812 272Q822 312 868 366Q914 416 910 432Q904 450 868 454L872 610Q868 672 838 716Q800 748 742 752Q664 758 622 800Q600 860 616 960L640 1300Z" fill="url(#qSkin)" stroke="#5a2f1c" strokeWidth={7} />
      <path d="M192 470C176 220 340 92 540 92C700 92 786 156 806 250Q700 176 598 214Q500 260 480 352Q440 400 380 392Q352 480 300 540Q236 560 214 640Q194 560 192 470Z" fill="#2c2527" stroke="#0f0b0d" strokeWidth={7} />
      <path d="M300 220Q380 140 520 130L440 172L560 160Q420 200 330 270Z" fill="#6d5f58" opacity=".75" />
      {eye === 'shut' ? (
        <path d="M730 262q24 16 50 2" stroke={INK} strokeWidth={9} fill="none" />
      ) : (
        <g>
          <path d="M744 268Q744 222 784 222Q798 246 790 288Q752 296 744 268Z" fill="#fff" stroke={INK} strokeWidth={5} />
          <ellipse cx={eye === 'wide' ? 778 : 776} cy={258} rx={eye === 'wide' ? 9 : 12} ry={eye === 'wide' ? 13 : 18} fill="#3b2116" />
          <circle cx={781} cy={250} r={4.5} fill="#fff" />
        </g>
      )}
      <path d={`M728 ${eye === 'wide' ? 186 : 198}Q758 ${eye === 'wide' ? 166 : 180} 792 ${eye === 'wide' ? 184 : 196}`} stroke="#231c22" strokeWidth={13} fill="none" />
      {/* the nose room */}
      <path d="M404 366Q404 300 470 282C560 250 700 254 782 306Q842 346 884 412L846 424C790 396 750 378 690 364C600 350 556 366 516 386L470 374Q430 372 404 366Z" fill={NOSE.pale} stroke="#6b3fae" strokeWidth={5} />
      <path d="M520 316Q640 280 768 330M548 344Q660 316 800 366" stroke="#b79bea" strokeWidth={9} fill="none" />
      {nose > 0 && <path d="M404 366Q404 300 470 282C560 250 700 254 782 306Q842 346 884 412L846 424C790 396 750 378 690 364C600 350 556 366 516 386L470 374Q430 372 404 366Z" fill={NOSE.c} opacity={0.35 * nose} />}
      {/* the hollow of the mouth and the throat */}
      <path d="M392 372Q376 520 372 880L364 1300H460L452 728L720 728Q790 700 812 640L846 560V480L790 468L742 416C680 384 590 380 520 402L470 380Z" fill="#ffeee9" stroke="#b0506a" strokeWidth={5} />
      <path d="M452 740H716Q780 720 806 660L800 720Q770 742 700 742L470 760Z" fill="#f3b48c" opacity=".7" />
      {/* two folds in the voice box */}
      <g transform={`translate(412 ${862})`} stroke="#b0506a" strokeWidth={5}>
        <path d={`M-42 -22Q${-12 + Math.sin(t * 60) * 5 * hum} 0 -42 22Z`} fill="#ffb3b8" />
        <path d={`M42 -22Q${12 - Math.sin(t * 60) * 5 * hum} 0 42 22Z`} fill="#ffb3b8" />
        {hum > 0 && [1, 2].map((i) => <path key={i} d={`M${54 + i * 18} ${-16 - i * 6}q12 ${16 + i * 6} 0 ${32 + i * 12}M${-54 - i * 18} ${-16 - i * 6}q-12 ${16 + i * 6} 0 ${32 + i * 12}`} stroke="#1f8fe0" fill="none" strokeWidth={6} opacity={hum * (0.5 + 0.5 * Math.sin(t * 20 + i))} />)}
      </g>
      {/* lower teeth and lower jaw */}
      <path d={`M786 ${600 + jaw}Q784 ${560 + jaw} 794 ${552 + jaw}Q810 ${552 + jaw} 814 ${600 + jaw}L812 ${640 + jaw * 0.5}H786Z`} fill="url(#qPearl)" stroke="#6c5a66" strokeWidth={4} />
      {/* the tongue */}
      <g clipPath={`url(#${id})`}>
        <path d={`M${T[0][0]} ${T[0][1]}${top}C${tip[0] + 16} ${tip[1] + 6} ${under[0] + 6} ${under[1]} ${mix(under[0], 720, 0.5)} ${mix(under[1], 660, 0.6)}Q712 690 690 716L440 736Z`} fill="url(#qTongue)" stroke="#9c2440" strokeWidth={7} />
      </g>
      <path d={`M${T[1][0] + 34} ${T[1][1] + 40}Q${T[2][0] + 10} ${T[2][1] + 44} ${T[3][0]} ${T[3][1] + 44}`} stroke="#ffc2c2" strokeWidth={10} fill="none" opacity=".7" />
      {edge > 0 && row !== 4 && (
        <g opacity={edge} fill="none">
          <path d={part} stroke="#fff" strokeWidth={19} />
          <path d={part} stroke={c} strokeWidth={9} />
        </g>
      )}
      {tongueFace && (
        <g transform={`translate(${mix(T[2][0], T[3][0], 0.4)} ${mix(T[2][1], T[3][1], 0.4) + 88})`} stroke={INK} strokeWidth={6}>
          {[-26, 26].map((d) => (tongueFace === 'wink' && d > 0 ? <path key={d} d={`M${d - 11} 0q11 9 22 0`} fill="none" /> : <ellipse key={d} cx={d} rx={11} ry={14} fill="#fff" strokeWidth={4} />))}
          <circle cx={-23} cy={2} r={6} fill={INK} stroke="none" />
          {tongueFace === 'proud' && <circle cx={29} cy={2} r={6} fill={INK} stroke="none" />}
          <path d="M-20 26Q0 44 20 26" fill="none" />
        </g>
      )}
      {/* hard palate, then the soft flap that opens the way to the nose */}
      <path d="M520 398C590 374 684 380 744 418Q770 438 786 462" stroke="#8f2f4f" strokeWidth={27} fill="none" />
      <path d="M520 398C590 374 684 380 744 418Q770 438 786 462" stroke="#f08aa0" strokeWidth={17} fill="none" />
      <path d={`M520 398C${mix(482, 486, nose)} ${mix(390, 416, nose)} ${mix(440, 456, nose)} ${mix(392, 464, nose)} ${mix(400, 440, nose)} ${mix(372, 512, nose)}`} stroke="#8f2f4f" strokeWidth={29} fill="none" />
      <path d={`M520 398C${mix(482, 486, nose)} ${mix(390, 416, nose)} ${mix(440, 456, nose)} ${mix(392, 464, nose)} ${mix(400, 440, nose)} ${mix(372, 512, nose)}`} stroke="#ffa9b8" strokeWidth={19} fill="none" />
      <path d="M786 438H816Q818 480 806 514Q792 520 788 496Z" fill="url(#qPearl)" stroke="#6c5a66" strokeWidth={4} />
      {/* lips: the upper one hardly moves, the lower one does the work */}
      {lip(`M838 440Q900 446 904 478Q902 ${512 - g * 0.12} 872 ${520 - g * 0.12}Q842 ${520 - g * 0.12} 836 490Z`, 'u')}
      {lip(`M838 ${606 + jaw}Q898 ${606 + g} 902 ${560 + g * 0.95}Q900 ${530 + g * 0.9} 870 ${522 + g * 0.88}Q842 ${526 + g * 0.88} 836 ${556 + g * 0.8}Z`, 'l')}
      {edge > 0 && row === 4 && <path d={`M842 ${560 + g * 0.8}Q844 ${526 + g * 0.88} 870 ${522 + g * 0.88}Q900 ${530 + g * 0.9} 902 ${560 + g * 0.95}`} stroke="#fff" strokeWidth={12} fill="none" opacity={edge} />}
      {/* a dotted mark on the place of an earlier row */}
      {ghost !== undefined && <circle cx={SPOT[ghost][0]} cy={SPOT[ghost][1]} r={27} fill="none" stroke={ROWS[ghost].c} strokeWidth={8} strokeDasharray="5 14" />}
      {glow > 0.02 && !lamps && (
        <g opacity={cl(glow)}>
          <circle cx={SPOT[row][0]} cy={SPOT[row][1]} r={44 + 6 * sn(t, 0.7)} fill={c} opacity=".3" />
          <circle cx={SPOT[row][0]} cy={SPOT[row][1]} r={31} fill="none" stroke="#fff" strokeWidth={15} />
          <circle cx={SPOT[row][0]} cy={SPOT[row][1]} r={31} fill="none" stroke={c} strokeWidth={9} />
        </g>
      )}
      {lamps?.map((on, i) => {
        const col = i < 5 ? ROWS[i].c : NOSE.c;
        return (
          <g key={i} transform={`translate(${SPOT[i][0]} ${SPOT[i][1]})`}>
            {on > 0 && <circle r={56 + 7 * sn(t, 0.9, i * 0.2)} fill={col} opacity={0.32 * on} />}
            <circle r={23} fill={on > 0.5 ? col : '#ece6ee'} stroke="#fff" strokeWidth={9} />
            <circle r={28} fill="none" stroke={INK} strokeWidth={3.5} />
            <circle cx={-7} cy={-8} r={6} fill="#fff" opacity=".8" />
          </g>
        );
      })}
      {peg > 0 && (
        <g transform={`translate(${886} ${418 - (1 - peg) * 300}) rotate(-24)`} stroke={INK} strokeWidth={6}>
          <path d="M-14 -30L-28 -120H-2L4 -24Z" fill="#ffd36a" />
          <path d="M14 -30L34 -118H8L-2 -24Z" fill="#f2b23c" />
          <path d="M-14 -30L-20 28H-3L0 -20L3 28H22L14 -30Z" fill="#ffd36a" />
          <circle cy={-36} r={12} fill="none" stroke="#7d8aa0" strokeWidth={7} />
        </g>
      )}
      {children}
    </g>
  );
};
export const mouthAt = (x: number, y: number, s: number, p: Pt): Pt => [x + (p[0] - 640) * s, y + (p[1] - 500) * s];
/** a string of breath beads along a path of points; q = how far each has got (0..1), stop = nothing gets past this */
export const Breath: React.FC<{t: number; path: Pt[]; n?: number; v?: number; r?: number; from?: number; stop?: number; o?: number; end?: number}> = ({t, path, n = 14, v = 0.42, r = 13, from = -1e9, stop = 1, o = 1, end = 1}) => {
  const L = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1])),
    all = L.reduce((p, q) => p + q, 0);
  const at = (q: number): Pt => {
    let d = q * all;
    for (let i = 0; i < L.length; i++) {
      if (d <= L[i]) return [mix(path[i][0], path[i + 1][0], d / L[i]), mix(path[i][1], path[i + 1][1], d / L[i])];
      d -= L[i];
    }
    return path[path.length - 1];
  };
  return (
    <g opacity={o}>
      {[...Array(n)].map((_, i) => {
        const raw = t * v - i / n,
          q0 = raw - Math.floor(raw);
        if (raw < from * v || (from > 0 && (t - from) * v < q0)) return null;
        // beads that meet a wall queue up behind it
        const q = q0 > stop ? stop - (0.02 + rnd(i) * 0.12) : q0;
        if (q < 0 || q > end) return null;
        const [bx, by] = at(q);
        const k = Math.min(1, q * 12, (1.02 - q) * 12);
        return (
          <g key={i} transform={`translate(${bx + sn(t, 1.1, rnd(i)) * 7} ${by + sn(t, 0.9, rnd(i * 3)) * 6}) scale(${Math.max(0, k)})`}>
            <circle r={r} fill="url(#qBead)" stroke="#2b78b8" strokeWidth={r * 0.2} />
            {i % 3 === 0 && (
              <g fill="#17395c">
                <circle cx={-r * 0.32} cy={-r * 0.1} r={r * 0.15} />
                <circle cx={r * 0.32} cy={-r * 0.1} r={r * 0.15} />
                <path d={q0 > stop ? `M${-r * 0.25} ${r * 0.42}h${r * 0.5}` : `M${-r * 0.3} ${r * 0.28}q${r * 0.3} ${r * 0.4} ${r * 0.6} 0`} stroke="#17395c" strokeWidth={r * 0.14} fill="none" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
export const UP: Pt[] = [[412, 1240], [412, 860], [412, 640], [424, 470], [560, 450], [700, 470], [800, 528], [900, 530], [1090, 520]];
export const NOSEWAY: Pt[] = [[412, 1240], [412, 860], [412, 560], [408, 440], [420, 330], [560, 300], [730, 320], [850, 390], [905, 452], [985, 560]];
/** the little cloud that jumps out when the way opens */
export const Puff: React.FC<{q: number; x: number; y: number; s?: number; c?: string}> = ({q, x, y, s = 1, c = '#bfe8ff'}) => {
  if (q < 0 || q > 0.55) return null;
  const p = eo(q / 0.55);
  return (
    <g transform={`translate(${x + p * 110 * s} ${y}) scale(${s * (0.4 + p * 0.9)})`} opacity={1 - ei(q / 0.55)} stroke="#2b78b8" strokeWidth={5}>
      {[[0, 0, 40], [38, -22, 30], [42, 18, 32], [76, -2, 24]].map(([a, b, r], i) => (
        <circle key={i} cx={a} cy={b} r={r} fill={c} />
      ))}
      <path d="M-70 -20h-46M-74 6h-70M-66 30h-40" fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ---- the front row: painted seats, real sitters ---- */
export const SEAT = [196, 440, 695, 963, 1230, 1492, 1762];
const SIT = 0.44,
  FLOOR = 1052;
export type Mind = {feel?: Feel; lx?: number; ly?: number; up?: number; a?: number; open?: number};
export const FrontRow: React.FC<{t: number; v: View; all?: Mind; kaka?: Mind; chacha?: Mind; tomato?: Mind & {turban?: boolean}; dada?: Mind; papa?: Mind; mama?: Mind; laughing?: boolean; lights?: (i: number) => number; tint?: (i: number) => string; children?: any; front?: any; hide?: string[]}> = ({t, v, all = {}, kaka, chacha, tomato, dada, papa, mama, laughing, lights, tint, children, front, hide = []}) => {
  const seat = (i: number, id: string, m: Mind | undefined, dx = 0, flip = false) => {
    const q = {...all, ...m},
      {up = 0, ...f} = q;
    return hide.includes(id) ? null : <Man key={id} t={t} id={id} x={SEAT[i] + dx} y={FLOOR - up} k={SIT} flip={flip} {...f} sq={1 + Math.min(0.03, up * 0.001)} />;
  };
  const beam = (k: number) =>
    lights &&
    SEAT.slice(0, 6).map((x, i) => {
          const o = lights(i);
          return o <= 0 ? null : (
            <g key={i} opacity={o}>
              <path d={`M${x - 40} -60L${x - 165} 1070H${x + 165}L${x + 40} -60Z`} fill={tint ? tint(i) : '#fff6c8'} opacity={k} style={{mixBlendMode: 'screen'}} />
              <ellipse cx={x} cy={1066} rx={165} ry={18} fill={tint ? tint(i) : '#fff6c8'} opacity=".55" />
            </g>
          );
        });
  const tm = {...all, ...tomato};
  return (
    <Place id="frontrow" v={v} d={1}>
      {children}
      {beam(0.5)}
      {seat(0, 'uncle', kaka)}
      {seat(1, 'young', chacha, -28)}
      {/* seat three: a tomato, on a cushion, enjoying the show */}
      <g transform={`translate(${SEAT[2]} 0)`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
        <path d="M-92 858Q-104 822 -80 818Q0 806 80 818Q104 822 92 858Q0 876 -92 858Z" fill="#fff4d4" />
        <path d="M-92 858l-16 12M92 858l16 12M-80 818l-14 -10M80 818l14 -10" stroke="#d68a0c" strokeWidth={8} />
        <Tomato t={t} x={0} y={820 - (tm.up ?? 0)} r={62} feel={tm.feel ?? 'calm'} lx={tm.lx} ly={tm.ly} turban={tomato?.turban} />
      </g>
      {seat(3, 'grandfather', dada)}
      {laughing ? seat(4, 'laugh', {feel: 'laugh', ...papa}, 14) : seat(4, 'papa', papa)}
      {seat(5, 'mother', mama, 0)}
      {beam(0.1)}
      {front}
    </Place>
  );
};
export const Tomato: React.FC<{t: number; x: number; y: number; r: number; feel?: Feel; lx?: number; ly?: number; turban?: boolean; seed?: number}> = ({t, x, y, r, feel = 'calm', lx = 0, ly = 0, turban, seed = 0}) => {
  const bob = feel === 'laugh' ? Math.abs(sn(t, 0.42, seed)) * 0.1 : sn(t, 2.2, seed) * 0.012,
    cz = feel === 'laugh' ? 1 : blink(t, seed * 1.7);
  if (r <= 0) return null;
  return (
    <g transform={`translate(${x} ${y - bob * r}) scale(${(r / 60) * (1 - bob * 0.4)} ${(r / 60) * (1 + bob)})`} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cy={0} rx={52} ry={7} fill="#2a1840" opacity=".2" stroke="none" />
      <path d="M-64 -50Q-66 -98 -22 -100Q0 -92 22 -100Q66 -98 64 -50Q60 0 0 0Q-60 0 -64 -50Z" fill="url(#qTom)" />
      <path d="M-46 -72Q-40 -88 -24 -88" stroke="#fff" strokeWidth={7} fill="none" opacity=".7" />
      {turban ? (
        <g>
          <path d="M-44 -88Q-48 -124 0 -128Q48 -124 44 -88Q0 -104 -44 -88Z" fill="url(#qTurban)" />
          <path d="M-40 -100Q0 -122 40 -112" stroke="#c84c08" fill="none" />
          <path d="M-14 -126L-18 -146L-6 -137L0 -152L6 -137L18 -146L14 -126Z" fill="url(#qGold)" strokeWidth={3} />
        </g>
      ) : (
        <path d="M0 -93Q-16 -112 -36 -100Q-24 -92 -26 -80Q-10 -88 0 -84Q10 -88 26 -80Q24 -92 36 -100Q16 -112 0 -93ZM0 -94Q-2 -112 8 -118" fill="#3fae4e" />
      )}
      {[-18, 18].map((d) =>
        cz > 0.7 ? (
          <path key={d} d={`M${d - 9} -50q9 ${feel === 'laugh' ? -10 : 7} 18 0`} fill="none" />
        ) : (
          <g key={d} transform={`translate(${d} -52)`}>
            <ellipse rx={feel === 'shock' ? 12 : 10} ry={feel === 'shock' ? 16 : 13} fill="#fff" strokeWidth={3} />
            <circle cx={lx * 4} cy={ly * 5} r={5.6} fill="#1b0f14" stroke="none" />
            <circle cx={lx * 4 + 2} cy={ly * 5 - 2} r={1.8} fill="#fff" stroke="none" />
          </g>
        ),
      )}
      {feel === 'laugh' || feel === 'happy' ? <path d="M-14 -30Q0 -10 14 -30Z" fill="#6b1734" /> : feel === 'shock' ? <ellipse cy={-24} rx={5} ry={7} fill="#6b1734" /> : <path d="M-10 -28Q0 -20 10 -28" fill="none" />}
    </g>
  );
};
/** the auditorium seat, drawn, for when a relative arrives in one */
export const Chair: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#4a2c14" strokeWidth={8} strokeLinejoin="round">
    <path d="M-262 -760Q-250 -1010 0 -1016Q250 -1010 262 -760L276 -380H-276Z" fill="url(#qGold)" />
    <path d="M-226 -750Q-214 -974 0 -978Q214 -974 226 -750L236 -400H-236Z" fill="url(#qBlue)" />
    <path d="M-150 -900Q-60 -950 60 -940" stroke="#9cc4ff" strokeWidth={16} fill="none" strokeLinecap="round" opacity=".7" />
    <path d="M-280 -470H280Q300 -380 280 -330H-280Q-300 -380 -280 -470Z" fill="url(#qBlue)" />
    <rect x={-284} y={-338} width={568} height={34} rx={12} fill="url(#qGold)" />
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M${d * 278} -600V-30H${d * 330}V-600Z`} fill="#c98a4a" />
        <rect x={d > 0 ? 250 : -360} y={-630} width={110} height={50} rx={18} fill="#e0a55e" />
        <circle cx={d * 304} cy={-12} r={30} fill="#5b6478" />
        <circle cx={d * 304} cy={-12} r={10} fill="#d7dde8" strokeWidth={4} />
      </g>
    ))}
  </g>
);

/* ---- the front door of the mouth: two soft door leaves shaped like lips, fitted to the painted oval ---- */
export const LipDoor: React.FC<{shut: number; t: number}> = ({shut, t}) => {
  const id = useUid(),
    q = mix(-30, 306, shut),
    sq = shut > 0.96 ? 1 + sn(t, 0.2) * 0.006 : 1;
  return (
    <g>
      <clipPath id={id}>
        <path d="M676 866Q488 760 488 556Q500 246 960 244Q1424 246 1434 556Q1434 760 1244 866Z" />
      </clipPath>
      <g clipPath={`url(#${id})`} stroke="#8c1c43" strokeWidth={9} strokeLinejoin="round">
        <g transform={`translate(0 ${sq * q - 306})`}>
          <path d="M440 180H1480V548Q1330 520 1200 596Q1090 646 960 590Q830 646 720 596Q590 520 440 548Z" fill="url(#qLip)" />
          <path d="M620 440Q760 470 830 520M1300 440Q1160 470 1090 520M960 420V540" stroke="#b32a5c" strokeWidth={8} fill="none" opacity=".6" strokeLinecap="round" />
          <path d="M600 380Q900 320 1300 384" stroke="#ffd0de" strokeWidth={20} fill="none" opacity=".7" strokeLinecap="round" />
        </g>
        <g transform={`translate(0 ${336 - q * 1.1})`}>
          <path d="M440 900H1480V538Q1330 510 1200 586Q1090 636 960 580Q830 636 720 586Q590 510 440 538Z" fill="url(#qLip)" />
          <path d="M700 680Q960 740 1220 680" stroke="#ffd0de" strokeWidth={22} fill="none" opacity=".75" strokeLinecap="round" />
          <path d="M760 790l-16 50M960 800v54M1160 790l16 50" stroke="#b32a5c" strokeWidth={8} opacity=".6" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
};
/** a tooth as tall as a person */
export const BigTooth: React.FC<{x: number; y: number; s?: number; a?: number; tag?: boolean; t: number}> = ({x, y, s = 1, a = 0, tag, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} stroke="#7a675e" strokeWidth={6} strokeLinejoin="round">
    <path d="M-62 -300Q-84 -120 -58 -14Q-20 10 0 8Q20 10 58 -14Q84 -120 62 -300Q58 -372 0 -370Q-58 -372 -62 -300Z" fill="url(#qPearl)" />
    <path d="M-38 -310Q-56 -180 -42 -70" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" />
    {tag && (
      <g transform={`translate(66 -230) rotate(${sn(t, 1.6) * 9})`} strokeWidth={4} stroke={INK}>
        <path d="M0 0Q14 14 10 34" fill="none" />
        <path d="M-22 48L10 32L42 48V116H-22Z" fill="#fff6d6" />
        <circle cx={10} cy={50} r={5} fill={INK} />
        <text x={10} y={96} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={36} fill="#e5306f" stroke="none">
          ₹99
        </text>
      </g>
    )}
  </g>
);
/** the tongue, off duty */
export const Lounger: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cy={6} rx={330} ry={22} fill="#2a1840" opacity=".2" stroke="none" />
    <path d="M-250 0L-150 -150M-40 0L-150 -150M90 0L200 -84M270 0L160 -84" stroke="#c98a4a" strokeWidth={18} />
    <path d="M-330 -300L-120 -96H300" stroke="#4a2c14" strokeWidth={44} fill="none" />
    <path d="M-330 -300L-120 -96H300" stroke="#ffd36a" strokeWidth={32} fill="none" />
    <path d="M-330 -300L-120 -96H300" stroke="#2557bd" strokeWidth={32} strokeDasharray="30 34" strokeLinecap="butt" fill="none" />
    <g transform={`translate(0 ${sn(t, 2.6) * 4})`}>
      <path d="M-318 -352Q-280 -412 -206 -352Q-140 -270 -66 -206Q60 -196 240 -176Q316 -158 296 -118Q250 -98 60 -108Q-90 -108 -160 -150Q-270 -250 -318 -352Z" fill="url(#qTongue)" stroke="#9c2440" />
      <path d="M-270 -346Q-180 -230 -80 -166Q60 -150 220 -144" stroke="#ffc2c2" strokeWidth={13} fill="none" opacity=".8" />
      <g transform="translate(-206 -302) rotate(38)">
        <path d="M-52 -14H52Q52 24 26 24Q6 24 0 -2Q-6 24 -26 24Q-52 24 -52 -14Z" fill="#1d2440" />
        <path d="M-40 -6l14 16M16 -6l14 16" stroke="#fff" strokeWidth={5} opacity=".8" />
        <path d="M-20 42Q0 60 24 40" fill="none" />
      </g>
    </g>
    <g transform="translate(340 -120)">
      <path d="M0 0V120M-30 120H30" strokeWidth={8} stroke="#8a5a2a" />
      <path d="M-38 -56H38L28 0H-28Z" fill="#ffb24a" />
      <path d="M8 -40L30 -104" strokeWidth={8} stroke="#e5306f" />
    </g>
  </g>
);
export const Clock: React.FC<{x: number; y: number; r: number; h: number; t: number}> = ({x, y, r, h, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${sn(t, 1.3) * 1.5})`} stroke={INK} strokeWidth={r * 0.06}>
    <circle r={r * 1.12} fill="url(#qGold)" />
    <circle r={r * 0.94} fill="#fffaf0" />
    {[...Array(12)].map((_, i) => (
      <rect key={i} x={-r * 0.03} y={-r * 0.85} width={r * 0.06} height={r * (i % 3 ? 0.1 : 0.18)} fill={INK} stroke="none" transform={`rotate(${i * 30})`} />
    ))}
    <rect x={-r * 0.055} y={-r * 0.5} width={r * 0.11} height={r * 0.56} rx={r * 0.05} fill="#2557bd" stroke="none" transform={`rotate(${h * 30})`} />
    <rect x={-r * 0.04} y={-r * 0.76} width={r * 0.08} height={r * 0.84} rx={r * 0.04} fill="#e5306f" stroke="none" transform={`rotate(${h * 360})`} />
    <circle r={r * 0.09} fill={INK} stroke="none" />
  </g>
);
export const Spot: React.FC<{x: number; y: number; w?: number; o?: number; from?: number; c?: string}> = ({x, y, w = 230, o = 1, from = x, c = '#fff8d6'}) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <path d={`M${from - 30} -80L${x - w} ${y}H${x + w}L${from + 30} -80Z`} fill={c} opacity=".45" />
      <ellipse cx={x} cy={y} rx={w} ry={w * 0.13} fill={c} opacity=".65" />
    </g>
  );
/** a soft white wash over a painted place, so that something drawn in front of it can be read */
export const Wash: React.FC<{o?: number; c?: string}> = ({o = 0.5, c = '#fffdf8'}) => <rect width={1920} height={1080} fill={c} opacity={o} />;
/** a round window that opens on the next shot */
export const Iris: React.FC<{t: number; a: number; x?: number; y?: number; c?: string; d?: number; children: any}> = ({t, a, x = 960, y = 540, c = '#ffd36a', d = 0.5, children}) => {
  const id = useUid(),
    p = pr(t, a, a + d, eio);
  if (p <= 0) return null;
  if (p >= 1) return <g>{children}</g>;
  return (
    <g>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={p * 2150} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={p * 2150} fill="none" stroke={c} strokeWidth={46 * (1 - p) + 6} />
    </g>
  );
};
/** the next shot pushes the last one off the screen. dir 1: it comes from the right */
export const Push: React.FC<{t: number; a: number; dir?: number; d?: number; old?: any; children: any}> = ({t, a, dir = 1, d = 0.45, old, children}) => {
  const p = pr(t, a, a + d, eio);
  if (p <= 0) return <g>{old}</g>;
  if (p >= 1) return <g>{children}</g>;
  return (
    <g>
      <g transform={`translate(${-dir * 1920 * p} 0)`}>
        <Clip>{old}</Clip>
      </g>
      <g transform={`translate(${dir * 1920 * (1 - p)} 0)`}>
        <Clip>{children}</Clip>
      </g>
    </g>
  );
};
export const Clip: React.FC<{children: any}> = ({children}) => {
  const id = useUid();
  return (
    <g>
      <clipPath id={id}>
        <rect width={1920} height={1080} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};
export {kf, hOf, Glow, Spark};
/** little stars that fly out once */
export const Burst: React.FC<{t: number; a: number; x: number; y: number; n?: number; r?: number; c?: string}> = ({t, a, x, y, n = 14, r = 260, c = '#ffd12b'}) => {
  const p = (t - a) / 0.6;
  if (p < 0 || p > 1) return null;
  return (
    <g transform={`translate(${x} ${y})`} fill={c} stroke={INK} strokeWidth={3}>
      {[...Array(n)].map((_, i) => {
        const g = (i / n) * Math.PI * 2 + rnd(i) * 0.4,
          d = r * eo(p) * (0.6 + 0.5 * rnd(i * 3));
        return <path key={i} d="M0 -20L6 -6L20 0L6 6L0 20L-6 6L-20 0L-6 -6Z" transform={`translate(${Math.cos(g) * d} ${Math.sin(g) * d * 0.7}) scale(${(1 - p) * 1.3})`} />;
      })}
    </g>
  );
};
