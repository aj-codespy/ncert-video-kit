// One small simulation runs the whole hotel. The board, the crowd, the door and the graph all read it, so they can never disagree.
// Each minute, one lobby guest in ten goes in and one dancer in five comes out (twice as many of each once there are two doors).
import {rnd} from '@kit';

/** the minutes at which something happens */
export const HATS = 24,
  DOOR2 = 44,
  BUS = 64,
  LUNCH = 84,
  END = 116;
export const SLOTS_L = 132,
  SLOTS_B = 60;

/** one stay of one guest in one room; `a` and `b` are the minutes the guest passes the door */
export type Visit = {room: 'L' | 'B'; a: number; b: number; slot: number; inDoor: number; outDoor: number; bus?: boolean; lunch?: boolean};
export type Guest = {id: number; visits: Visit[]; hat: boolean};
type Pass = {m: number; dir: 1 | -1; g: number; door: number};

function run(seed: number) {
  let n = seed;
  const rand = () => rnd(++n * 0.731 + seed * 3.7);
  const guests: Guest[] = [...Array(150)].map((_, id) => ({id, visits: [], hat: false}));
  const L = new Set<number>(),
    B = new Set<number>(),
    freeL = new Set([...Array(SLOTS_L).keys()]),
    freeB = new Set([...Array(SLOTS_B).keys()]);
  const pick = (s: Set<number>) => {
    const a = [...s],
      x = a[Math.floor(rand() * a.length)];
    s.delete(x);
    return x;
  };
  const passes: Pass[] = [],
    turns: number[] = [0], // how many quarter turns each door has made by minute m
    rates: [number, number][] = [],
    counts: [number, number][] = [];
  const enter = (g: number, room: 'L' | 'B', a: number, door: number, bus = false) => {
    guests[g].visits.push({room, a, b: 1e9, slot: pick(room === 'L' ? freeL : freeB), inDoor: door, outDoor: 0, bus});
    (room === 'L' ? L : B).add(g);
  };
  const last = (g: number) => guests[g].visits[guests[g].visits.length - 1];
  const leave = (g: number, b: number, door: number) => {
    const v = last(g);
    v.b = b;
    v.outDoor = door;
    (v.room === 'L' ? L : B).delete(g);
    (v.room === 'L' ? freeL : freeB).add(v.slot);
  };
  for (let g = 0; g < 120; g++) enter(g, 'L', -9, 0);
  let ci = 0,
    co = 0;
  for (let m = 0; m < END; m++) {
    const doors = m >= DOOR2 ? 2 : 1;
    counts.push([L.size, B.size]);
    if (m === HATS) B.forEach((g) => (guests[g].hat = true));
    const wantIn = L.size * 0.1 * doors + ci,
      wantOut = B.size * 0.2 * doors + co,
      nIn = Math.floor(wantIn + 1e-9),
      nOut = Math.floor(wantOut + 1e-9);
    ci = wantIn - nIn;
    co = wantOut - nOut;
    rates.push([L.size * 0.1 * doors, B.size * 0.2 * doors]);
    const N = Math.max(nIn, nOut);
    // who goes: anyone who has had a moment to look round
    const some = (s: Set<number>, k: number, stay: number) => {
      let a = [...s].filter((g) => m - last(g).a >= stay);
      if (a.length < k) a = [...s].sort((p, q) => last(p).a - last(q).a).slice(0, k); // the first few minutes: those who came first
      a.sort((p, q) => p - q);
      const out: number[] = [];
      while (out.length < k && a.length) out.push(a.splice(Math.floor(rand() * a.length), 1)[0]);
      return out;
    };
    const stay = doors === 2 ? 0.6 : 1.1,
      goIn = some(L, nIn, stay),
      goOut = some(B, nOut, stay);
    if (goIn.length < nIn || goOut.length < nOut) throw new Error('not enough guests at minute ' + m);
    const when = (i: number, k: number) => Math.floor(((i + 0.5) * N) / k); // spread the smaller crowd evenly over the turns
    const todo = [...goIn.map((g, i) => ({s: when(i, nIn), dir: 1 as const, g})), ...goOut.map((g, i) => ({s: when(i, nOut), dir: -1 as const, g}))].sort((p, q) => p.s - q.s);
    for (const {s, dir, g} of todo) {
      const at = m + (s + 0.5) / N,
        door = doors === 2 ? s % 2 : 0;
      leave(g, at, door);
      passes.push({m: at, dir, g, door});
      enter(g, dir > 0 ? 'B' : 'L', at, door);
    }
    turns.push(turns[m] + N / doors);
    if (m === BUS) for (let i = 0; i < 30; i++) enter(120 + i, 'L', m + (i + 0.5) / 30, -1, true);
    if (m === LUNCH) {
      some(B, 30, 0).forEach((g, i) => {
        const at = Math.max(m + (i + 0.5) / 30, last(g).a + 0.05);
        leave(g, at, -1);
        last(g).lunch = true;
      });
    }
  }
  counts.push([L.size, B.size]);
  const hats = (m: number) => {
    let l = 0;
    guests.forEach((g) => g.hat && g.visits.some((v) => v.room === 'L' && v.a <= m && m < v.b) && l++);
    return [l, 40 - l];
  };
  return {guests, passes, turns, rates, counts, hats};
}
export const SIM = run(SEED());
function SEED() {
  return 4; // the run in which exactly 26 of the 40 hats are in the lobby after ten minutes, which is also the average
}
export {run};
// every change of the two numbers, in order
const STEPS: [number, number, number][] = [];
{
  const ev: [number, number, number][] = [];
  SIM.guests.forEach((g) => g.visits.forEach((v, i) => {
    const d = v.room === 'L' ? [1, 0] : [0, 1];
    if (v.a > -5) ev.push([v.a, d[0], d[1]]);
    if (v.b < 1e8) ev.push([v.b, -d[0], -d[1]]);
  }));
  ev.sort((a, b) => a[0] - b[0]);
  let l = 120, b = 0;
  STEPS.push([-10, l, b]);
  for (let i = 0; i < ev.length; ) {
    const at = ev[i][0];
    while (i < ev.length && Math.abs(ev[i][0] - at) < 1e-9) {
      l += ev[i][1];
      b += ev[i][2];
      i++;
    }
    STEPS.push([at, l, b]);
  }
}
/** how many guests are in the lobby and in the ballroom at minute m */
export const count = (m: number): [number, number] => {
  let lo = 0, hi = STEPS.length - 1;
  while (lo < hi) {
    const k = (lo + hi + 1) >> 1;
    if (STEPS[k][0] <= m) lo = k; else hi = k - 1;
  }
  return [STEPS[lo][1], STEPS[lo][2]];
};
/** guests per minute, in and out, as two smooth numbers for the graph */
export const rate = (m: number): [number, number] => {
  const i = Math.min(SIM.rates.length - 2, Math.max(0, Math.floor(m))), p = Math.min(1, Math.max(0, m - i)), a = SIM.rates[i], b = SIM.rates[i + 1];
  return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
};
/** quarter turns made by each door */
export const turned = (m: number) => {
  const i = Math.min(SIM.turns.length - 2, Math.max(0, Math.floor(m)));
  return SIM.turns[i] + (SIM.turns[i + 1] - SIM.turns[i]) * (m - i);
};

/** a clock ties the film's seconds to the hotel's minutes: [second, minute] stops */
export type Clock = {m: (t: number) => number; t: (m: number) => number};
export const clock = (stops: [number, number][]): Clock => {
  const line = (x: number, a: 0 | 1, b: 0 | 1) => {
    let i = 1;
    while (i < stops.length - 1 && x > stops[i][a]) i++;
    const p = stops[i - 1], q = stops[i], d = q[a] - p[a];
    return p[b] + (d ? (x - p[a]) / d : 0) * (q[b] - p[b]);
  };
  return {m: (t) => line(t, 0, 1), t: (m) => line(m, 1, 0)};
};
