// Words, letters and numbers as toys. Hindi is cut into whole letters (क, की, च्चा, साँ), so it is always joined properly, and a sign can still come, go, hop or glow on its own.
import React, {useContext, useEffect, useId, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {back, cl, fontFamily, mix, pr, sn} from '@kit';
import {fontsReady} from '../kit/font';
import {Placed, changed, move, nextChange, now, type Moves, type Track} from './move';
import {World} from './pics';
import {Face, type Mood} from './who';

const SIGN = /^[\u093e-\u094c\u0901-\u0903\u093c]+$/,
  LETTER = /(?:[\u0915-\u0939]\u093c?\u094d)*[\u0915-\u0939]\u093c?[\u093e-\u094c]?[\u0901-\u0903]*\u094d?|[\u0905-\u0914][\u0901-\u0903]*|./gu,
  HINDI = /[\u0900-\u097f]/;
/** the letters of a word: letters('बच्चा') = ['ब', 'च्चा'] */
export const letters = (s: string): string[] => s.normalize('NFC').match(LETTER) ?? [];

// ---- measuring: needs the real letters, so a picture waits for them
let loaded = false,
  pen: CanvasRenderingContext2D | null = null;
fontsReady?.then(() => (loaded = true));
const known = new Map<string, number>();
/** how wide a text is at size 1 */
export const wide = (s: string): number => {
  if (!s) return 0;
  if (!loaded) return letters(s).length * 0.66;
  if (!known.has(s)) {
    pen = pen ?? document.createElement('canvas').getContext('2d')!;
    pen.font = `800 200px ${fontFamily}`;
    known.set(s, pen.measureText(s).width / 200);
  }
  return known.get(s)!;
};
export const useLetters = () => {
  const [ok, set] = useState(loaded || !fontsReady),
    [h] = useState(() => (loaded || !fontsReady ? null : delayRender('letters')));
  useEffect(() => {
    if (!ok) fontsReady!.then(() => set(true));
    else if (h !== null) continueRender(h);
  }, [ok, h]);
};

/** a letter: its number (0 = first), or the letter itself ('क'), or a sign ('ी' = everywhere, ['ी', 1] = only in letter 1) */
export type Part = number | string | [string, number];
type Spot = {i: number; sign: string | null};
const find = (p: Part, L: string[]): Spot[] => {
  if (typeof p === 'number') return p < 0 ? [] : [{i: p, sign: null}];
  const [s, only] = Array.isArray(p) ? p : [p, -1],
    q = s.normalize('NFC');
  if (!q) return [];
  return L.map((x, i) => ({x, i}))
    .filter(({x, i}) => (only < 0 || only === i) && (SIGN.test(q) ? x.includes(q) : x === q || (!L.includes(q) && x.startsWith(q))))
    .map(({i}) => ({i, sign: SIGN.test(q) ? q : null}));
};
const INK = '#5b2c17',
  TEXT = {fontFamily, fontWeight: 800} as const;

/** one letter without one of its signs, and that sign alone (the letter is cut out of the whole) */
const Cut: React.FC<{id: string; full: string; sign: string; s: number; c: string}> = ({id, full, sign, s, c}) => {
  const base = full.replace(sign, ''),
    dx = sign === 'ि' ? (wide(full) - wide(base)) * s : 0;
  return (
    <g>
      <mask id={id} maskUnits="userSpaceOnUse" x={-s} y={-s * 2} width={s * 5} height={s * 4}>
        <rect x={-s} y={-s * 2} width={s * 5} height={s * 4} fill="#fff" />
        <text x={dx} fontSize={s} {...TEXT} fill="#000" stroke="#000" strokeWidth={s * 0.022}>{base}</text>
      </mask>
      <text fontSize={s} {...TEXT} fill={c} mask={`url(#${id})`}>{full}</text>
    </g>
  );
};
/** a fat rounded edge and a little thickness, so that letters look like toys and can be read on any picture */
const Edge: React.FC<{id: string; s: number; edge: string; deep: string}> = ({id, s, edge, deep}) => (
  <filter id={id} x="-30%" y="-50%" width="160%" height="200%">
    <feGaussianBlur in="SourceAlpha" stdDeviation={s * 0.03} result="b" />
    <feComponentTransfer in="b" result="fat"><feFuncA type="linear" slope={14} intercept={-0.7} /></feComponentTransfer>
    <feFlood floodColor={edge} /><feComposite in2="fat" operator="in" result="rim" />
    <feOffset in="fat" dy={s * 0.05} result="low" />
    <feFlood floodColor={deep} /><feComposite in2="low" operator="in" result="thick" />
    <feMerge><feMergeNode in="thick" /><feMergeNode in="rim" /><feMergeNode in="SourceGraphic" /></feMerge>
  </filter>
);
const BLOCKS = ['#ff7d6b', '#4fb4ea', '#ffc23d', '#68c466', '#b68cf0', '#ff93bd'];

export type WordProps = Moves & {
  /** what is written; [[0, 'कि'], [4, 'की']] turns it over at 4 s */
  text: Track<string>;
  /** height of the letters */
  size?: number;
  /** colour of the letters */
  c?: string;
  /** 'card' = on one paper card, 'blocks' = every letter on its own toy block */
  tile?: 'card' | 'blocks';
  /** colour of the card or of the blocks */
  tileC?: string;
  /** glowing letters or signs (a track can move the glow) */
  hot?: Track<Part>;
  hotC?: string;
  /** letters or signs that fly in later: [[time, part], ...]. Until then the word stands there without them */
  arrive?: [number, Part][];
  /** the point of the world they fly in from (from above if left out) */
  start?: [number, number];
  /** letters or signs that fall off: [[time, part], ...] */
  leave?: [number, Part][];
  /** letters or signs that hop: [[time, part], ...] */
  jump?: [number, Part][];
  /** a dashed empty place for what has not arrived yet */
  gap?: boolean;
  /** eyes on top of every block */
  face?: Track<Mood>;
};
/** a word, a letter or a number as a toy. x = the middle, y = the bottom */
export const Word: React.FC<WordProps> = (p) => {
  useLetters();
  const key = 'w' + useId().replace(/\W/g, ''),
    world = useContext(World),
    {t, size: s = 180, tile} = p,
    text = now(p.text, t).normalize('NFC'),
    L = letters(text),
    hindi = HINDI.test(text),
    c = p.c ?? (tile ? '#4a2717' : '#ef4f5f'),
    hotC = p.hotC ?? (tile ? '#e8333f' : '#ffb000'),
    hot = p.hot === undefined ? [] : find(now(p.hot, t), L);
  const moves = (list: [number, Part][] | undefined) => (list ?? []).flatMap(([a, q]) => find(q, L).map((w) => ({...w, a})));
  const come = moves(p.arrive),
    gone = moves(p.leave),
    jumps = moves(p.jump),
    GO = 0.7;
  const pos: {x: number; w: number; adv: number}[] = [];
  let X = 0,
    before = '';
  L.forEach((q, i) => {
    const adv = wide(before + q) - wide(before);
    let k = adv;
    before += q;
    for (const m of [...come, ...gone].filter((m) => m.i === i)) {
      const coming = come.includes(m),
        there = coming ? pr(t, m.a - 0.25, m.a) : 1 - pr(t, m.a + 0.3, m.a + 0.6),
        less = m.sign ? wide(q.replace(m.sign, '')) : 0;
      if (!p.gap && tile !== 'blocks') k -= (adv - less) * (1 - there);
    }
    const w = (tile === 'blocks' && q !== ' ' ? Math.max(adv, 0.72) + 0.42 : k) * s;
    pos.push({x: X, w, adv: adv * s});
    X += w;
  });
  const pad = tile === 'card' ? s * 0.36 : 0,
    low = s * (hindi ? 0.46 : tile ? 0.34 : 0.08),
    W = X + pad * 2,
    H = s * (hindi ? 1.5 : tile ? 1.34 : 0.86),
    m = move({...p, y: p.y ?? world.floor}, H, W, 'slide'),
    c0 = changed(p.text, t),
    n0 = nextChange(p.text, t);
  if (c0) m.sy *= Math.max(0.05, pr(t, c0[0], c0[0] + 0.35, back));
  if (n0 && n0 - t < 0.12) m.sy *= Math.max(0.05, cl((n0 - t) / 0.12));
  const draw = L.map((q, i) => {
    if (q === ' ') return null;
    const {x, w, adv} = pos[i],
      bx = -W / 2 + pad + x + (w - (tile === 'blocks' ? adv : w)) / 2,
      born = Array.isArray(p.show) ? p.show[0] : p.show,
      grow = born === undefined ? 1 : Math.max(0.001, pr(t, born + i * 0.07, born + i * 0.07 + 0.35, back)),
      here = (l: typeof come, sign: boolean) => l.filter((m) => m.i === i && !!m.sign === sign);
    // where a flying thing is now: [dx, dy, size, turn, how solid]
    const fly = (a?: number, b?: number): [number, number, number, number, number] => {
      if (b !== undefined && t > b) {
        const e = (t - b) / 0.6;
        return [s * 0.5 * e, s * (2.4 * e * e - 0.9 * e), 1, 70 * e, cl(2.4 - 2.4 * e)];
      }
      if (a === undefined || t >= a) return [0, a === undefined ? 0 : -Math.abs(Math.sin(cl((t - a) / 0.35) * Math.PI)) * s * 0.07, 1, 0, 1];
      const e = cl((t - a + GO) / GO),
        k = e * e * (3 - 2 * e),
        from = p.start ? [p.start[0] - m.x - bx, p.start[1] - m.y + low] : [0, -s * 2.2];
      return [from[0] * (1 - k), from[1] * (1 - k) - Math.sin(e * Math.PI) * s * 0.5, mix(0.7, 1, k), (1 - k) * -24 + sn(t, 0.5) * 8 * (1 - k), cl(e * 6)];
    };
    const arc = (l: typeof jumps) => l.reduce((y, j) => y - Math.abs(Math.sin(cl((t - j.a) / 0.42) * Math.PI)) * s * 0.34 * (t > j.a ? 1 : 0), 0);
    const late = here(come, true),
      off = here(gone, true),
      glow = hot.filter((h) => h.i === i && h.sign),
      hops = here(jumps, true),
      free = [...new Set([...late, ...off, ...glow, ...hops].map((m) => m.sign!))];
    const away = free.filter((g) => late.some((m) => m.sign === g && t < m.a) || off.some((m) => m.sign === g && t > m.a) || hops.some((m) => m.sign === g && t > m.a && t < m.a + 0.42)),
      body = away.reduce((a, g) => a.replace(g, ''), q),
      shift = away.includes('ि') && (p.gap || tile === 'blocks' || !late.some((m) => m.sign === 'ि' && t < m.a - 0.25)) ? adv - wide(body) * s : 0,
      [dx, dy, k, r, o] = fly(here(come, false)[0]?.a, here(gone, false)[0]?.a),
      hit = [...late, ...here(come, false)].reduce((a, m) => a + (t > m.a && t < m.a + 0.5 ? Math.exp(-8 * (t - m.a)) * Math.cos((t - m.a) * 22) * 0.16 : 0), 0),
      isHot = hot.some((h) => h.i === i && !h.sign);
    const wait = p.gap && [...late, ...here(come, false)].some((m) => t < m.a);
    return {
      i,
      block: tile === 'blocks' && (
        <g key={i} transform={`translate(${-W / 2 + x + w / 2} 0) scale(${grow * (1 + hit)} ${grow * (1 - hit)}) translate(0 ${arc(here(jumps, false))})`}>
          <rect x={-w * 0.46} y={-H + s * 0.07} width={w * 0.92} height={H - s * 0.02} rx={s * 0.16} fill={INK} opacity={0.9} />
          <rect x={-w * 0.46} y={-H} width={w * 0.92} height={H - s * 0.02} rx={s * 0.16} fill={p.tileC ?? BLOCKS[(i + text.length) % 6]} stroke={INK} strokeWidth={s * 0.03} />
          <rect x={-w * 0.37} y={-H + s * 0.1} width={w * 0.74} height={H - s * 0.22} rx={s * 0.1} fill="#fffaf0" />
          {p.face && <Face t={t} x={0} y={-H - s * 0.02} w={s * 0.62} mood={p.face} seed={i * 0.41 + 0.2} />}
        </g>
      ),
      gap: wait && (() => {
        const sg = late.find((m) => t < m.a)?.sign,
          bw = sg ? wide(q.replace(sg, '')) * s : 0,
          flat = !!sg && /[ुूृ़ेैँं]/.test(sg),
          gw = flat ? s * 0.46 : Math.max(adv - bw, s * 0.3),
          gx = sg === 'ि' ? bx : flat ? bx + adv - gw - (adv - gw) * (/[ुूृ़]/.test(sg!) ? 0.4 : 0.1) : bx + Math.min(bw, adv - gw);
        return <rect key={i} x={gx} y={-low + (flat ? (/[ुूृ़]/.test(sg!) ? s * 0.06 : -s * 1.02) : -s * 0.92)} width={gw} height={flat ? s * 0.34 : s * 1.1} rx={s * 0.08} fill="#fff" fillOpacity={0.4} stroke={hotC} strokeWidth={s * 0.03} strokeDasharray={`${s * 0.08} ${s * 0.06}`} strokeDashoffset={-t * s * 0.1} />;
      })(),
      ink: (
        <g key={i} transform={`translate(${bx + adv / 2} ${-low + arc(here(jumps, false))}) scale(${grow * (1 + hit)} ${grow * (1 - hit)}) translate(${-adv / 2} 0)`}>
          <g transform={`translate(${dx} ${dy}) rotate(${r}) scale(${k})`} opacity={o}>
            <text x={shift} fontSize={s} {...TEXT} fill={isHot ? hotC : c}>{body}</text>
            {free.map((g) => {
              const [x1, y1, k1, r1, o1] = fly(late.find((m) => m.sign === g)?.a, off.find((m) => m.sign === g)?.a),
                mid = (wide(q) * s) / 2;
              return (
                <g key={g} opacity={o1} transform={`translate(${x1 + mid} ${y1 + arc(hops.filter((m) => m.sign === g)) * (/[ुूृ़]/.test(g) ? -1 : 1)}) rotate(${r1}) scale(${k1}) translate(${-mid} 0)`}>
                  <Cut id={`${key}${i}${g.charCodeAt(0)}`} full={q} sign={g} s={s} c={glow.some((h) => h.sign === g) || t < (late.find((m) => m.sign === g)?.a ?? 0) + 0.8 || off.some((m) => m.sign === g && t > m.a) ? hotC : c} />
                </g>
              );
            })}
          </g>
        </g>
      ),
    };
  }).filter(Boolean) as {i: number; block: any; gap: any; ink: any}[];
  return (
    <Placed m={m} H={H} W={W} shade={p.y === undefined || tile ? 0.8 : 0} id={key}>
      <Edge id={`${key}f`} s={s} edge="#fff" deep={INK} />
      {tile === 'card' && (
        <g>
          <rect x={-W / 2} y={-H + s * 0.05} width={W} height={H} rx={s * 0.14} fill={INK} opacity={0.85} />
          <rect x={-W / 2} y={-H} width={W} height={H} rx={s * 0.14} fill={p.tileC ?? '#fffaf0'} stroke={INK} strokeWidth={s * 0.03} />
        </g>
      )}
      {draw.map((d) => d.block)}
      {draw.map((d) => d.gap)}
      <g filter={tile ? undefined : `url(#${key}f)`}>{draw.map((d) => d.ink)}</g>
    </Placed>
  );
};

/** a Hindi sign on its own (ि ी ा ु ू े ै ो ौ ँ ं ़), without the dotted ring. It acts like anybody else and can have a face. x = the middle, y = the bottom */
export const Sign: React.FC<Moves & {sign: string; size?: number; c?: string; face?: Track<Mood>}> = (p) => {
  useLetters();
  const key = 'g' + useId().replace(/\W/g, ''),
    world = useContext(World),
    {size: s = 220, c = '#ef4f5f'} = p,
    sign = p.sign.normalize('NFC'),
    base = sign === '़' ? 'ड' : 'क',
    b = wide(base) * s,
    full = wide(base + sign) * s,
    under = /[ुूृ़]/.test(sign),
    over = /[ेैँं]/.test(sign),
    mid = sign === 'ि' ? (full - b) * 0.6 : under || over ? b * 0.52 : (full + b) / 2,
    low = under ? s * 0.42 : over ? -s * 0.62 : s * 0.02,
    H = s * (under || over ? 0.5 : 1.05),
    W = Math.max(Math.abs(full - b), s * 0.4),
    m = move({...p, y: p.y ?? world.floor}, H, W, 'waddle');
  return (
    <Placed m={{...m, face: 1}} H={H} W={W} shade={0.9} id={key}>
      <Edge id={`${key}f`} s={s} edge="#fff" deep={INK} />
      <g filter={`url(#${key}f)`}><g transform={`translate(${-mid} ${-low})`}><Cut id={`${key}m`} full={base + sign} sign={sign} s={s} c={c} /></g></g>
      {p.face && <Face t={p.t} x={/[ाीिोौ]/.test(sign) ? (sign === 'ि' ? -s * 0.02 : s * 0.02) : 0} y={-H * (under || over ? 0.6 : 0.5)} w={s * 0.36} mood={p.face} />}
    </Placed>
  );
};
