// Who Is Telling You This, and What Did They Miss? One scene per line of script.txt. The cast is in cast.tsx, sets and props in props.tsx
import {type Scene} from '@kit';
import {S0, S1, S2, S3, S4, S5, S6} from './a';
import {S10, S11, S12, S13, S7, S8, S9} from './b';
import {S14, S15, S16, S17, S18, S19, S20} from './c';

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#fffaf0', 960, 700]},
  {C: S2, from: ['#fff3b0', 960, 780]},
  {C: S3, from: ['#4aa3e0', 1500, 420]},
  {C: S4, k: 'cut'},
  {C: S5, from: ['#4aa3e0', 960, 540]},
  {C: S6, from: ['#ff9d84', 760, 700]},
  {C: S7, k: 'cut'},
  {C: S8, from: ['#ff9d84', 1440, 640]},
  {C: S9, from: ['#6a5be2', 1500, 860]},
  {C: S10, k: 'zoom'},
  {C: S11, k: 'cut'},
  {C: S12, from: ['#cfc0ec', 1560, 420]},
  {C: S13, from: ['#fff3b0', 700, 860]},
  {C: S14, k: 'cut'},
  {C: S15, from: ['#ffe08a', 1100, 640]},
  {C: S16, from: ['#ffe08a', 560, 560]},
  {C: S17, from: ['#b98ad8', 960, 480]},
  {C: S18, k: 'cut'},
  {C: S19, from: ['#6a5be2', 960, 640]},
  {C: S20, from: ['#ffe08a', 1500, 600]},
];
