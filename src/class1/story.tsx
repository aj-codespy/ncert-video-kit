// Story parts: bubbles, changes of scene, petals, balloons, and a sun, a moon and clouds that act.
import React from 'react';
import {back, cl, ei, eio, eo, fontFamily, mix, pr, rnd, sn, L} from '@kit';
import {Act, type Moves, type Track} from './move';
import {Thing} from './things';
import {Face, type Look, type Mood, type Talk} from './who';
import {useLetters, wide} from './word';

const INK = '#5b2c17',
  K = {stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** a speech bubble (or a thought bubble with `think`): a few words, a picture, or your own drawing around 0,0. x, y = its middle; to = the mouth it belongs to */
export const Say: React.FC<{t: number; at: [number, number]; x: number; y: number; to?: [number, number]; text?: string; pic?: string; size?: number; w?: number; think?: boolean; c?: string; children?: React.ReactNode}> = ({t, at, x, y, to, text, pic, size = 60, w, think, c = '#4a2717', children}) => {
  useLetters();
  if (t < at[0] || t > at[1]) return null;
  // break long words over lines of about 12 letters
  const rows: string[] = [];
  for (const q of (text ?? '').split(' ')) {
    const last = rows[rows.length - 1];
    if (last !== undefined && wide(last + ' ' + q) < 7.5) rows[rows.length - 1] = last + ' ' + q;
    else rows.push(q);
  }
  const has = text !== undefined,
    tw = has ? Math.max(...rows.map(wide)) * size : 0,
    th = has ? rows.length * size * 1.2 : 0,
    pw = pic || children ? (w ?? 170) : 0,
    W = Math.max(150, Math.max(tw, pw) + size * 1.5),
    H = Math.max(110, th + (pw ? pw * 0.9 : 0) + size * 1.0),
    k = pr(t, at[0], at[0] + 0.35, back) * (1 - pr(t, at[1] - 0.18, at[1], ei)),
    [tx, ty] = to ? [to[0] - x, to[1] - y] : [0, H],
    d = Math.hypot(tx, ty) || 1,
    edge = Math.min(1, 1 / Math.max(Math.abs(tx) / (W / 2), Math.abs(ty) / (H / 2), 0.001)),
    nx = -ty / d,
    ny = tx / d,
    r = Math.min(H, W) * 0.34;
  return (
    <g transform={`translate(${x + tx * edge * (1 - k)} ${y + ty * edge * (1 - k) + sn(t, 2.6) * 4}) scale(${Math.max(0.001, k)})`}>
      {think ? (
        <g {...K} fill="#fff">
          {[0.94, 0.78, 0.62].map((q, i) => <circle key={i} cx={tx * mix(edge, 1, q * q)} cy={ty * mix(edge, 1, q * q) + sn(t, 1.9, i * 0.2) * 4} r={12 + i * 7} />)}
          {[...Array(12)].map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <circle key={i} cx={Math.cos(a) * W * 0.46} cy={Math.sin(a) * H * 0.42} r={Math.min(W, H) * 0.2 * (1 + 0.05 * sn(t, 2.2, i * 0.17))} />;
          })}
          <ellipse rx={W * 0.5} ry={H * 0.47} stroke="none" />
        </g>
      ) : (
        <g>
          <path d={`M${tx * edge * 0.6 + nx * 30} ${ty * edge * 0.6 + ny * 30}L${tx * 0.94} ${ty * 0.94}L${tx * edge * 0.6 - nx * 30} ${ty * edge * 0.6 - ny * 30}Z`} fill="#fff" {...K} strokeWidth={10} />
          <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={r} fill="#fff" {...K} />
          <path d={`M${tx * edge * 0.6 + nx * 27} ${ty * edge * 0.6 + ny * 27}L${tx * 0.94} ${ty * 0.94}L${tx * edge * 0.6 - nx * 27} ${ty * edge * 0.6 - ny * 27}Z`} fill="#fff" />
        </g>
      )}
      {rows.map((q, i) => <text key={i} y={-(th + (pw ? pw * 0.9 : 0)) / 2 + size * (0.92 + i * 1.2)} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={size} fill={c}>{q}</text>)}
      {pic && <Thing t={t} id={pic} x={0} y={H / 2 - size * 0.4} w={pw} shade={0} still />}
      {children}
    </g>
  );
};

/** the moment when scene i takes over from scene i - 1 (for Change, with k: 'cut' in SCENES) */
export const cutAt = (i: number) => (i ? L(i) - 0.32 : 0);
/** hides the change from one scene to the next. Put the SAME line into both scenes, at the very end (on top of everything).
 *  round = a round window closes on x, y and opens again; whip = the camera is thrown sideways; leaves / petals = a cloud of them sweeps past; paper = coloured sheets */
export const Change: React.FC<{t: number; at: number; kind?: 'round' | 'whip' | 'leaves' | 'petals' | 'paper'; x?: number; y?: number; c?: string}> = ({t, at, kind = 'round', x = 960, y = 540, c = '#ffb43d'}) => {
  const d = t - at;
  if (Math.abs(d) > 0.5) return null;
  const q = 1 - Math.abs(d) / 0.5; // 0 = open, 1 = covered
  if (kind === 'round') {
    const r = Math.max(0, 1 - eio(cl(q * 1.12))) * 1500;
    return (
      <g>
        <path d={`M-100 -100H2020V1180H-100Z${r > 1 ? `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z` : ''}`} fillRule="evenodd" fill={c} />
        {r > 1 && <circle cx={x} cy={y} r={r} fill="none" stroke="#fff" strokeWidth={16} />}
      </g>
    );
  }
  const go = (d + 0.5) / 1; // 0 to 1 through the whole change
  if (kind === 'whip')
    return (
      <g>
        <rect width={1920} height={1080} fill="#fff3d6" opacity={cl(q * 1.6 - 0.25)} />
        {[...Array(22)].map((_, i) => <rect key={i} x={mix(2000, -2600, eio(cl(go * 1.1 - rnd(i) * 0.1)))} y={i * 50 - 10} width={2600} height={54} fill={['#ffd98f', '#ffb98a', '#bfe3f5', '#fff3d6'][Math.floor(rnd(i * 7) * 4)]} opacity={cl(q * 1.8) * 0.96} />)}
      </g>
    );
  if (kind === 'paper') {
    return (
      <g>
        {['#ff7d6b', '#ffc23d', '#4fb4ea'].map((f, i) => <path key={f} transform={`translate(${d < 0 ? mix(2300, 0, eo(cl(go * 2.6 - i * 0.26))) : mix(0, -2300, ei(cl((go - 0.5) * 2.6 - (2 - i) * 0.26)))} 0)`} d="M-160 -20H1960V1100H-160L-60 980L-160 860L-60 740L-160 620L-60 500L-160 380L-60 260L-160 140L-60 40Z" fill={f} stroke="#fff" strokeWidth={10} />)}
      </g>
    );
  }
  const C = kind === 'leaves' ? ['#5cab4c', '#86c556', '#3f8f4a', '#c9d65a'] : ['#ff9fbd', '#ffc2d4', '#ff7fa6', '#ffd98a'];
  return (
    <g>
      {[...Array(96)].map((_, i) => {
        const X = (i % 12) * 190 - 80 + rnd(i) * 60,
          Y = Math.floor(i / 12) * 160 - 20 + rnd(i * 3) * 50,
          m = go * 1.6 - 0.3 - (i % 12) * 0.02,
          off = mix(-2500, 0, eo(cl(m * 2))) + mix(0, 2500, ei(cl(m * 2 - 1)));
        return <g key={i} transform={`translate(${X + off} ${Y + sn(t, 0.7, rnd(i)) * 20}) rotate(${i * 47 + go * 200}) scale(${1.5 + rnd(i * 5) * 0.5})`}><path d="M-110 0Q0 -110 115 0Q0 110 -110 0Z" fill={C[i % 4]} /><path d="M-90 0H90" stroke="#fff" opacity={0.35} strokeWidth={5} /></g>;
      })}
    </g>
  );
};

/** a burst of petals (or paper) that floats down: for a small feast */
export const Petals: React.FC<{t: number; a: number; x?: number; y?: number; n?: number; kind?: 'petal' | 'paper'}> = ({t, a, x = 960, y = 500, n = 46, kind = 'petal'}) => {
  const d = t - a;
  if (d < 0 || d > 5) return null;
  const C = kind === 'petal' ? ['#ff8fb3', '#ffb3c9', '#ffc23d', '#ff9a4d', '#fff0c9'] : ['#ef6a5a', '#ffd23a', '#4c9ed9', '#63b94f', '#b99be8'];
  return (
    <g opacity={cl((5 - d) / 0.8)}>
      {[...Array(n)].map((_, i) => {
        const g = -Math.PI * (0.08 + 0.84 * rnd(i * 3.3)),
          v = 420 + rnd(i * 7.1) * 620,
          e = 1 - Math.exp(-2.4 * d);
        return (
          <g key={i} transform={`translate(${x + Math.cos(g) * v * e + sn(t, 1.9, rnd(i)) * 24 * d} ${y + Math.sin(g) * v * e + 74 * d * d * 0.5 + 60 * d}) rotate(${i * 50 + sn(t, 1.4, rnd(i * 2)) * 80}) scale(${cl(d * 8)} ${cl(d * 8) * (0.4 + 0.6 * Math.abs(sn(t, 1.2, rnd(i * 4))))})`}>
            {kind === 'petal' ? <path d="M-17 0Q-2 -17 18 0Q-2 17 -17 0Z" fill={C[i % 5]} /> : <rect x={-11} y={-8} width={22} height={16} rx={3} fill={C[i % 5]} />}
          </g>
        );
      })}
    </g>
  );
};

/** a bunch of balloons. x, y = the hand that holds the strings; go = the moment they fly away. Also fits into `hold` of a person (then x = y = 0) */
export const Balloons: React.FC<{t: number; x?: number; y?: number; n?: number; s?: number; go?: number; face?: Track<Mood>}> = ({t, x = 0, y = 0, n = 5, s = 1, go, face}) => {
  const C = ['#ef4f5f', '#ffc23d', '#4fb4ea', '#68c466', '#b68cf0', '#ff93bd', '#ff9a4d'],
    up = go !== undefined && t > go ? (t - go) * 120 + (t - go) ** 2 * 190 : 0;
  return (
    <g transform={`translate(${x + (up ? sn(t, 2) * 30 : 0)} ${y - up}) scale(${s})`}>
      {[...Array(n)].map((_, i) => {
        const a = (i - (n - 1) / 2) * (n > 5 ? 15 : 20) + sn(t, 2.7, i * 0.23) * 3.5,
          l = 270 + (i % 2) * 76,
          bx = Math.sin((a * Math.PI) / 180) * l,
          by = -Math.cos((a * Math.PI) / 180) * l;
        return (
          <g key={i}>
            <path d={`M0 0Q${bx * 0.3} ${by * 0.5} ${bx} ${by + 62}`} fill="none" stroke="#8a6a58" strokeWidth={3.5} />
            <g transform={`translate(${bx} ${by}) rotate(${a * 0.6})`}>
              <path d="M-9 66L0 52L9 66Z" fill={C[i % 7]} {...K} strokeWidth={4} />
              <path d="M0 -62C44 -62 54 -24 48 6C42 36 18 56 0 56C-18 56 -42 36 -48 6C-54 -24 -44 -62 0 -62Z" fill={C[i % 7]} {...K} />
              <path d="M-28 -22Q-26 -42 -10 -48" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />
              {face && <Face t={t} y={-8} w={62} mood={face} seed={i * 0.37} />}
            </g>
          </g>
        );
      })}
    </g>
  );
};

type SkyProps = Moves & {w?: number; mood?: Track<Mood>; look?: Track<Exclude<Look, [number, number]>>; talk?: Talk};
/** the sun with a face. x = the middle, y = its lower edge; peek, hop, show ... work as for people */
export const Sun: React.FC<SkyProps> = ({mood = 'happy', look, talk, w = 230, ...p}) => (
  <Act {...p} w={w} h={w} shade={0}>
    <g transform={`translate(0 ${-w / 2})`}>
      <circle r={w * 0.8} fill="#ffe9a0" opacity={0.3 + 0.08 * sn(p.t, 2.4)} />
      {[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30 + p.t * 9})`} d={`M${-w * 0.07} ${-w * 0.54}L0 ${-w * (0.68 + (i % 2) * 0.07 + 0.015 * sn(p.t, 1.1, i * 0.2))}L${w * 0.07} ${-w * 0.54}Z`} fill="#ffab2e" {...K} />)}
      <circle r={w * 0.48} fill="#ffd23a" {...K} />
      <Face t={p.t} y={-w * 0.06} w={w * 0.6} mood={mood} look={look} talk={talk} seed={0.7} />
    </g>
  </Act>
);
/** a round moon with a face */
export const Moon: React.FC<SkyProps> = ({mood = 'calm', look, talk, w = 210, ...p}) => (
  <Act {...p} w={w} h={w} shade={0}>
    <g transform={`translate(0 ${-w / 2})`}>
      <circle r={w * 0.72} fill="#fff6cf" opacity={0.22 + 0.06 * sn(p.t, 3)} />
      <circle r={w * 0.5} fill="#fff1c2" {...K} />
      {[[-0.3, -0.26, 0.07], [0.32, 0.1, 0.09], [-0.24, 0.3, 0.06], [0.2, -0.34, 0.05]].map(([x, y, r], i) => <circle key={i} cx={x * w} cy={y * w} r={r * w} fill="#ecd68f" opacity={0.7} />)}
      <Face t={p.t} y={-w * 0.05} w={w * 0.58} mood={mood} look={look} talk={talk} seed={0.9} />
    </g>
  </Act>
);
/** a cloud with a face; rain = [from, to] it rains out of it */
export const Cloud: React.FC<SkyProps & {c?: string; rain?: [number, number]}> = ({mood = 'happy', look, talk, w = 340, c = '#ffffff', rain, ...p}) => {
  const k = w / 340,
    wet = rain ? cl(Math.min((p.t - rain[0]) / 0.4, (rain[1] - p.t) / 0.4)) : 0;
  return (
    <Act {...p} w={w} h={w * 0.58} shade={0}>
      <g transform={`scale(${k})`}>
        {wet > 0 && [...Array(18)].map((_, i) => {
          const q = (((p.t * 1.4 + rnd(i)) % 1) + 1) % 1;
          return <path key={i} d={`M${-130 + i * 15.5} ${q * 380}l-6 30`} stroke="#6db7ea" strokeWidth={8} strokeLinecap="round" opacity={wet * (1 - q * 0.6)} />;
        })}
        <path d="M-120 0Q-172 -6 -166 -58Q-158 -102 -110 -100Q-98 -168 -34 -172Q20 -200 62 -156Q128 -160 134 -100Q176 -88 168 -40Q160 0 116 0Z" fill={c} {...K} />
        <path d="M-130 -14Q-20 4 120 -14" stroke="#9fc3dc" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />
        <Face t={p.t} y={-94} w={140} mood={mood} look={look} talk={talk} seed={1.3} />
      </g>
    </Act>
  );
};
/** a rainbow that is painted from left to right, starting at a. x, y = the middle of its foot line */
export const Rainbow: React.FC<{t: number; a: number; b?: number; x?: number; y?: number; r?: number; o?: number}> = ({t, a, b = 1e9, x = 960, y = 760, r = 680, o = 0.85}) => {
  const q = pr(t, a, a + 1.4);
  if (q <= 0) return null;
  return (
    <g opacity={o * (1 - pr(t, b - 0.5, b))}>
      {['#ef4f5f', '#ff9a4d', '#ffd23a', '#68c466', '#4fb4ea', '#5a6fd6', '#a679e0'].map((c, i) => {
        const R = r - i * r * 0.055;
        return <path key={c} d={`M${x - R} ${y}A${R} ${R} 0 0 1 ${x + R} ${y}`} fill="none" stroke={c} strokeWidth={r * 0.058} pathLength={1} strokeDasharray={`${q} 2`} />;
      })}
    </g>
  );
};
/** little signs that rise and fade: Z z z over a sleeper, hearts, notes, ? and ! */
export const Puffs: React.FC<{t: number; at: [number, number]; x: number; y: number; text?: string; size?: number; c?: string}> = ({t, at, x, y, text = 'Z', size = 54, c = '#5a6fd6'}) => {
  if (t < at[0] || t > at[1] + 1.4) return null;
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const u = t - at[0] - i * 0.55,
          n = Math.floor(u / 1.65),
          q = (u - n * 1.65) / 1.4;
        if (u < 0 || q > 1 || at[0] + i * 0.55 + n * 1.65 > at[1]) return null;
        const X = x + 70 * q + sn(t, 1.5, i * 0.3) * 14,
          Y = y - 170 * q,
          s = size * (0.5 + 0.7 * q),
          o = Math.sin(Math.min(1, q * 1.02) * Math.PI);
        return text === 'heart' || text === 'note' ? (
          <path key={i} transform={`translate(${X} ${Y}) scale(${s / 54})`} opacity={cl(o)} d={text === 'heart' ? 'M0 22C-40 -4 -30 -34 -10 -30Q-2 -28 0 -18Q2 -28 10 -30C30 -34 40 -4 0 22Z' : 'M-8 18A11 9 0 1 1 -8 17V-28L22 -34V10A11 9 0 1 1 22 9V-22L-8 -16Z'} fill={text === 'heart' ? '#ef4f5f' : c} stroke="#fff" strokeWidth={5} paintOrder="stroke" />
        ) : (
          <text key={i} x={X} y={Y} fontFamily={fontFamily} fontWeight={800} fontSize={s} textAnchor="middle" fill={c} stroke="#fff" strokeWidth={s * 0.14} paintOrder="stroke" opacity={cl(o)}>{text}</text>
        );
      })}
    </g>
  );
};
