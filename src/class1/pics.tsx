import React, {createContext} from 'react';
import {Pic} from '@kit';
import mine from '@film/data/art.json';
import packed from '../../packs/class1/art.json';

const MINE = mine as any,
  ALL = packed as any;
/** the size of a ready-made picture; stops with a clear message when the film does not have it yet */
export const size = (id: string): [number, number] => {
  if (!ALL[id] && !MINE[id]) {
    const near = Object.keys(ALL).filter((k) => !/_sh$/.test(k) && (k.startsWith(id.slice(0, 3)) || k.includes(id)));
    throw new Error(`There is no Class 1 picture "${id}".${near.length ? ' Did you mean: ' + near.slice(0, 8).join(', ') + '?' : ''} See: npm run film -- pack --list`);
  }
  if (!MINE[id]) throw new Error(`The picture "${id}" is not in this film yet. Run: npm run film -- pack <film> ${id.split('_')[0] in {birthday: 1, toy: 1, farm: 1} ? id : id.split('_')[0]}`);
  return [MINE[id][0], MINE[id][1]];
};
export const has = (id: string) => !!ALL[id] || !!MINE[id];
export const Art: React.FC<{id: string; x?: number; y?: number; w: number; o?: number}> = ({id, x = 0, y = 0, w, o}) => (size(id), (<Pic id={id} x={x} y={y} w={w} op={o} />));

/** what a Stage tells everybody who stands on it */
export const World = createContext<{h: number; floor: number}>({h: 760, floor: 960});
