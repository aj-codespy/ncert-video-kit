// One scene per line of script.txt. The drawings are in cast.tsx, the shared layout in stage.tsx.
import {type Scene} from '@kit';
import {S0, S1, S2, S3, S4} from './scenes-a';
import {S5, S6, S7, S8, S9} from './scenes-b';
import {S10, S11, S12, S13, S14} from './scenes-c';
import {S15, S16, S17, S18, S19} from './scenes-d';

export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#ff8fb4', 860, 640]},
  {C: S2, from: ['#8cba48', 960, 560]},
  {C: S3, from: ['#ffd23a', 700, 800]},
  {C: S4, from: ['#c98d50', 900, 760]},
  {C: S5, from: ['#ff9a2e', 960, 760]},
  {C: S6, from: ['#b9a7f0', 960, 700]},
  {C: S7, from: ['#d5d5ee', 960, 400]},
  {C: S8, from: ['#ff8fb4', 700, 400]},
  {C: S9, from: ['#ffd23a', 960, 560]},
  {C: S10, from: ['#ffffff', 960, 480]},
  {C: S11, from: ['#ffcf4a', 200, 640]},
  {C: S12, from: ['#e8890a', 700, 760]},
  {C: S13, from: ['#a86f45', 400, 760]},
  {C: S14, from: ['#ff9a2e', 900, 560]},
  {C: S15, from: ['#ffd98a', 960, 760]},
  {C: S16, from: ['#ff8fb4', 960, 560]},
  {C: S17, from: ['#ea3d78', 960, 500]},
  {C: S18, from: ['#ffd23a', 960, 300]},
  {C: S19, from: ['#ff9dbd', 960, 700]},
];
