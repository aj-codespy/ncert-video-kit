import type {Scene} from '@kit';
import * as A from './scenes-a';
import * as B from './scenes-b';

// One scene per line of script.txt, in order. `from` = the colour and the point the circle wipe opens from.
export const SCENES: Scene[] = [
  {C: A.S0},
  {C: A.S1, from: ['#ffd23a', 960, 600]},
  {C: A.S2, from: ['#1f6a78', 1330, 480]},
  {C: A.S3, from: ['#0c4a66', 960, 640]},
  {C: A.S4, from: ['#ffe89a', 330, 520]},
  {C: A.S5, from: ['#a8672f', 930, 560]},
  {C: A.S6, from: ['#1f6a78', 700, 560]},
  {C: A.S7, from: ['#ffd23a', 860, 520]},
  {C: A.S8, from: ['#e5484d', 860, 520]},
  {C: A.S9, from: ['#3f8cff', 1300, 520]},
  {C: B.S10, from: ['#cdeeff', 1200, 520]},
  {C: B.S11, from: ['#f4f0e1', 1380, 250]},
  {C: B.S12, from: ['#b98a4e', 960, 470]},
  {C: B.S13, from: ['#cdeeff', 960, 600]},
  {C: B.S14, from: ['#e0562f', 960, 600]},
  {C: B.S15, from: ['#46b877', 420, 560]},
  {C: B.S16, from: ['#1787a6', 940, 700]},
  {C: B.S17, from: ['#ffd23a', 940, 300]},
  {C: B.S18, from: ['#14506a', 960, 540]},
  {C: B.S19, from: ['#ffcf8a', 300, 200]},
];
