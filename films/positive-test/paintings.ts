// The one list behind every count in the film. Each painting has a fixed truth (fake or real) and a fixed answer
// from the machine (beep or quiet). Scenes only choose where to hang them; they never invent a number.
// The counts are what happens on an average day: 9 in 10 fakes beep, and 1 in 10 real ones does too.
export type Painting = {i: number; fake: boolean; beep: boolean};

const FAKES = [37, 142, 218, 333, 409, 517, 604, 688, 791, 926];
/** the one fake the machine lets through: the duke with the wristwatch */
export const DUKE = 688;

const hang = (isFake: (i: number) => boolean, quietFake: (k: number, i: number) => boolean, loudReal: (k: number) => boolean): Painting[] => {
  let f = 0,
    r = 0;
  return Array.from({length: 1000}, (_, i) => {
    const fake = isFake(i);
    return {i, fake, beep: fake ? !quietFake(f++, i) : loudReal(r++)};
  });
};
export const MUSEUM = hang(
  (i) => FAKES.includes(i),
  (_, i) => i === DUKE,
  (k) => k % 10 === 4,
);
export const STALL = hang(
  (i) => (i + Math.floor(i / 50)) % 2 === 0,
  (k) => k % 10 === 7,
  (k) => k % 10 === 3,
);
export const groups = (all: Painting[]) => ({
  fakes: all.filter((p) => p.fake),
  reals: all.filter((p) => !p.fake),
  caught: all.filter((p) => p.fake && p.beep),
  missed: all.filter((p) => p.fake && !p.beep),
  alarms: all.filter((p) => !p.fake && p.beep),
  quiet: all.filter((p) => !p.fake && !p.beep),
  beeps: all.filter((p) => p.beep),
});
export const M = groups(MUSEUM);
export const S = groups(STALL);
/** Great-Grandfather: real, and beeped at for nothing */
export const HERO = M.alarms[49].i;

/** the museum wall: 54 across, 20 down, with a 9 by 9 gap in the middle for one large portrait. 1080 - 81 = 999 */
export const COLS = 54,
  ROWS = 20;
const inGap = (c: number, r: number) => c >= 22 && c < 31 && r >= 5 && r < 14;
const SLOTS: [number, number][] = [];
for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) if (!inGap(c, r)) SLOTS.push([c, r]);
/** where a painting hangs on that wall; Great-Grandfather has the gap */
export const slot = (() => {
  const at = new Map<number, [number, number]>();
  let k = 0;
  for (const p of MUSEUM) if (p.i !== HERO) at.set(p.i, SLOTS[k++]);
  return at;
})();
export const slots = SLOTS.length;

/** the 108 beeps as twelve blocks of nine. The nine fakes fill exactly one block: number FAKEBLOCK */
export const FAKEBLOCK = 8;
export const block = (() => {
  const at = new Map<number, [number, number]>();
  M.caught.forEach((p, k) => at.set(p.i, [FAKEBLOCK, k]));
  M.alarms.forEach((p, k) => {
    const b = Math.floor(k / 9);
    at.set(p.i, [b < FAKEBLOCK ? b : b + 1, k % 9]);
  });
  return at;
})();
/** the same 108, still mixed up: an order that has nothing to do with the truth */
export const mixed = [...M.beeps].sort((a, b) => ((a.i * 389) % 1009) - ((b.i * 389) % 1009));
/** the 500 beeps at the stall as ten blocks of fifty: nine are fakes, the last is real */
export const stallBlock = (() => {
  const at = new Map<number, [number, number]>();
  [...S.caught, ...S.alarms].forEach((p, k) => at.set(p.i, [Math.floor(k / 50), k % 50]));
  return at;
})();
