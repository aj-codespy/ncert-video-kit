import React from 'react';
import {Pic, hOf, sc, cl, sn} from './core';
import {KFace, P, Mood} from './parts';
/**
 * People are blank-faced pictures from the people sheet; their faces are drawn here, so expressions can move.
 * face = [x, y, gap]: the point midway between the eyes and half the distance between them, in the picture's own pixels
 * (read them off work/check/heads.jpg, made by: npm run film -- grid <film>).
 */
/** size = how much bigger to draw the face when the sheet was made larger than usual; tilt = degrees the head leans */
export type Person = {face: [number, number, number]; skin: string; brow: string; lips?: string; mouth?: boolean; size?: number; tilt?: number};
/** `ruler` is the person whose height the `h` prop means; everyone else on the sheet scales with them, so sizes never drift. */
export function makePeople<K extends string>(people: Record<K, Person>, ruler: NoInfer<K>) {
  const dim = (id: string): [number, number] => {
    const W = 1 / sc(id, 1);
    return [W, hOf(id, 1) * W];
  };
  const RH = () => dim(ruler)[1];
  /** x,y = the point between the feet; gh = how tall the ruler person stands on screen */
  const Kid: React.FC<{
    t: number;
    id?: K;
    x: number;
    y: number;
    gh: number;
    mood?: Mood;
    lx?: number;
    ly?: number;
    a?: number;
    shut?: number;
    flip?: boolean;
    o?: number;
    seed?: number;
  }> = ({t, id = ruler, x, y, gh, mood = 'calm', lx = 0, ly = 0, a = 0, shut = 0, flip, o = 1, seed = 0.5}) => {
    if (o <= 0) return null;
    const [W, H] = dim(id),
      k = gh / RH(),
      f = people[id];
    return (
      <g
        opacity={cl(o)}
        transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -k : k} ${k * (1 + sn(t, 2.8, seed) * 0.003)}) translate(${-W / 2} ${-H})`}
      >
        <Pic id={id} x={0} y={0} w={W} />
        <g transform={`translate(${f.face[0]} ${f.face[1]}) rotate(${f.tilt || 0}) scale(${f.size || 1})`}>
        <KFace
          t={t}
          cx={0}
          cy={0}
          g={f.face[2] / (f.size || 1)}
          mood={mood}
          lx={lx}
          ly={ly}
          skin={f.skin}
          bc={f.brow}
          mouth={f.mouth ?? true}
          mc={f.lips || '#7c2f33'}
          shut={shut}
          seed={seed}
        />
        </g>
      </g>
    );
  };
  /** where a pixel of a person's picture lands on screen: use it to put something exactly in a hand */
  const at = (id: K, x: number, y: number, gh: number, px: number, py: number, flip = false): P => {
    const [W, H] = dim(id),
      k = gh / RH();
    return [x + (flip ? -1 : 1) * (px - W / 2) * k, y - (H - py) * k];
  };
  /** a shadow lying on the ground: a point h above the feet lands kx*h to the side and ky*h towards the viewer (needs "shadows": true on the sheet) */
  const GShadow: React.FC<{id: K; x: number; y: number; gh: number; kx?: number; ky?: number; o?: number}> = ({
    id,
    x,
    y,
    gh,
    kx = 0.9,
    ky = 0.2,
    o = 0.3,
  }) => {
    const [W, H] = dim(id),
      k = gh / RH();
    return (
      <g opacity={o} transform={`matrix(${k} 0 ${-kx * k} ${-ky * k} ${x - (k * W) / 2 + kx * k * H} ${y + ky * k * H})`}>
        <Pic id={id + '_sh'} x={0} y={0} w={W} />
      </g>
    );
  };
  /** a shadow thrown on a wall by a lamp at lx,ly: the person's outline made s times bigger about the lamp */
  const Sil: React.FC<{id: K; x: number; y: number; gh: number; lx: number; ly: number; s: number; o?: number}> = ({
    id,
    x,
    y,
    gh,
    lx,
    ly,
    s,
    o = 0.45,
  }) => {
    if (o <= 0) return null;
    const [W, H] = dim(id),
      k = (gh / RH()) * s;
    return (
      <g opacity={o} transform={`translate(${lx + s * (x - lx)} ${ly + s * (y - ly)}) scale(${k}) translate(${-W / 2} ${-H})`}>
        <Pic id={id + '_sh'} x={0} y={0} w={W} />
      </g>
    );
  };
  return {Kid, at, GShadow, Sil};
}
