// Arrangements used by more than one scene: the full wall, the sea of people in the courtyard, the two roads.
import React from 'react';
import {mix, rnd, sn} from '@kit';
import {HERO, MUSEUM, block, slot, type Painting} from './paintings';
import {FAKE, REAL, type Spot} from './cast';

/** the wall of the gallery, in the painting's own pixels */
export const WALL = {x: 141, y: 206, cw: 30.3, ch: 28.4};
export const GAP = {x: WALL.x + 26.5 * WALL.cw, y: WALL.y + 14 * WALL.ch - 5, h: 246};
export const onWall = (p: Painting): [number, number] => {
  if (p.i === HERO) return [GAP.x, GAP.y - GAP.h / 2];
  const [c, r] = slot.get(p.i)!;
  return [WALL.x + (c + 0.5) * WALL.cw, WALL.y + (r + 0.5) * WALL.ch];
};
export const others = MUSEUM.filter((p) => p.i !== HERO);

/** the twelve blocks of nine on the blue wall */
export const BLOCK = {w: 268, h: 276, x: 960, y: 488};
export const inBlock = (p: Painting): [number, number, number] => {
  const [b, k] = block.get(p.i)!,
    c = b % 6,
    r = Math.floor(b / 6);
  return [BLOCK.x + (c - 2.5) * BLOCK.w + ((k % 3) - 1) * 74, BLOCK.y + (r - 0.5) * BLOCK.h + (Math.floor(k / 3) - 1) * 84, b];
};
/** 108 in a mixed-up 18 by 6 */
export const inMix = (k: number): [number, number] => [960 + ((k % 18) - 8.5) * 88, 488 + (Math.floor(k / 18) - 2.5) * 92];

/** 0 to 999 in a shuffled order that never changes, so those who beep do not stand in rows */
export const shuffled = (() => {
  const out: number[] = [];
  [...Array(1000)].map((_, k) => k).sort((a, b) => rnd(a * 7.77 + 1) - rnd(b * 7.77 + 1)).forEach((k, at) => (out[k] = at));
  return out;
})();
/** a sea of people on the square: n of them, `cols` wide, nearest row last */
export const inSquare = (k: number, cols: number, rows: number, t = 0): Spot => {
  const c = k % cols,
    r = Math.floor(k / cols),
    d = r / (rows - 1),
    y = mix(806, 1052, d ** 1.15),
    half = mix(560, 960, d),
    j = (rnd(k * 1.9) - 0.5) * 16;
  return {x: 960 + ((c + 0.5 + (r % 2 ? 0.25 : -0.25)) / cols - 0.5) * 2 * half + j, y: y - Math.abs(sn(t, 1.1 + rnd(k) * 0.7, rnd(k * 3))) * 5, s: mix(1.35, 2.5, d)};
};

/** the two roads to the arch: side -1 comes from the left (fakes), 1 from the right (real ones). p = 0 to 1 */
export const road = (p: number, side: number): [number, number, number] => {
  const q = 1 - p,
    P = [
      [-130, 1000],
      [420, 1010],
      [905, 880],
      [958, 640],
    ],
    x = q * q * q * P[0][0] + 3 * q * q * p * P[1][0] + 3 * q * p * p * P[2][0] + p * p * p * P[3][0],
    y = q * q * q * P[0][1] + 3 * q * q * p * P[1][1] + 3 * q * p * p * P[2][1] + p * p * p * P[3][1];
  return [side < 0 ? x : 1920 - x, y, mix(0.3, 1, (y - 640) / 360)];
};
export const Carpet: React.FC<{side: number; p: number; t: number}> = ({side, p, t}) => {
  const n = 26,
    L: string[] = [],
    R: string[] = [],
    e: string[] = [];
  for (let i = 0; i <= n; i++) {
    const [x, y, s] = road((i / n) * p, side),
      [x2, y2] = road((i / n) * p + 0.01, side),
      l = Math.hypot(x2 - x, y2 - y) || 1,
      nx = (-(y2 - y) / l) * 1.0,
      ny = ((x2 - x) / l) * 0.42,
      w = 88 * s;
    L.push(`${x + nx * w},${y + ny * w}`);
    R.unshift(`${x - nx * w},${y - ny * w}`);
    e.push(`${x},${y}`);
  }
  const c = side < 0 ? FAKE : REAL;
  return p <= 0.01 ? null : (
    <g strokeLinejoin="round" strokeLinecap="round">
      <polygon points={[...L, ...R].join(' ')} fill="#5a4030" opacity=".22" transform="translate(0 8)" />
      <polygon points={[...L, ...R].join(' ')} fill={c} stroke="#fff" strokeWidth={6} />
      <polyline points={e.join(' ')} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="26 34" strokeDashoffset={-t * 60} opacity=".75" />
    </g>
  );
};
