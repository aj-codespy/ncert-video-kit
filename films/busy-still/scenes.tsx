// "Nothing Is Happening. So Why Is He So Tired?" Scene i belongs to line i of script.txt.
import type {Scene} from '@kit';
import {S0, S1, S2, S3, S4} from './part1';
import {S5, S6, S7, S8, S9} from './part2';
import {S10, S11, S12, S13, S14} from './part3';
import {S15, S16, S17, S18} from './part4';
export const SCENES: Scene[] = [
  {C: S0},
  {C: S1, from: ['#b3202e', 300, 600]},
  {C: S2, from: ['#e9b949', 960, 420]},
  {C: S3, from: ['#e8505c', 960, 700]},
  {C: S4, from: ['#7fb6d9', 1500, 700]},
  {C: S5, from: ['#e8505c', 960, 700]},
  {C: S6, from: ['#16314b', 960, 380]},
  {C: S7, from: ['#e9b949', 960, 700]},
  {C: S8, from: ['#7fcbe8', 1700, 700]},
  {C: S9, from: ['#f0b83e', 960, 400]},
  {C: S10, from: ['#7fb6d9', 960, 400]},
  {C: S11, from: ['#e9b949', 960, 540]},
  {C: S12, from: ['#7fcbe8', 1700, 800]},
  {C: S13, from: ['#b3202e', 600, 700]},
  {C: S14, from: ['#2f7fb8', 700, 500]},
  {C: S15, from: ['#e9b949', 500, 300]},
  {C: S16, from: ['#7fcbe8', 960, 500]},
  {C: S17, from: ['#16314b', 960, 380]},
  {C: S18, from: ['#e8505c', 700, 700]},
];
