// "Who Decides?" The scenes of lines 0-6 are in a.tsx, 7-13 in b.tsx, 14-19 in c.tsx.
import type {Scene} from '@kit';
import {A} from './a';
import {B} from './b';
import {C} from './c';
export const SCENES: Scene[] = [...A, ...B, ...C];
