// fair-mix: one plus sign spoils Grandmother's party, and one small turn saves it.
// cast.tsx = who and what is drawn, shots.tsx = shots inside a line and shared sets, scenes-a/b/c.tsx = the lines in order.
import type {Scene} from '@kit';
import {S0, S1, S2, S3, S4, S5, S6} from './scenes-a';
import {S10, S11, S12, S7, S8, S9} from './scenes-b';
import {S13, S14, S15, S16, S17, S18} from './scenes-c';

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#8fdcf5', 1060, 760]},
  {C: S2, from: ['#ff9c3a', 1140, 560]},
  {C: S3, from: ['#ff9d95', 1000, 760]},
  {C: S4, from: ['#ffc21f', 760, 620]},
  {C: S5, k: 'zoom'},
  {C: S6, from: ['#e5341f', 960, 640]},
  {C: S7, from: ['#8fdcf5', 820, 760]},
  {C: S8, from: ['#ffc21f', 600, 700]},
  {C: S9, from: ['#e5341f', 1500, 760]},
  {C: S10, from: ['#ff8f7a', 960, 700]},
  {C: S11, from: ['#ffd23a', 1270, 560]},
  {C: S12, from: ['#cfb8e2', 960, 560]},
  {C: S13, from: ['#e5341f', 960, 760]},
  {C: S14, from: ['#ff9aa6', 250, 230]},
  {C: S15, from: ['#ffc21f', 1400, 850]},
  {C: S16, from: ['#ff9aa6', 250, 230]},
  {C: S17, from: ['#ffd23a', 1340, 420]},
  {C: S18, from: ['#ffd23a', 960, 420]},
];
