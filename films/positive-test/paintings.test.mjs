// node --test films/positive-test/paintings.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {MUSEUM, STALL, M, S, DUKE, HERO, slot, slots, block, FAKEBLOCK, mixed, stallBlock} from './paintings.ts';

test('the museum: 10 fakes, 990 real, 9 and 99 beeps, 1 in 12', () => {
  assert.equal(MUSEUM.length, 1000);
  assert.deepEqual([M.fakes.length, M.reals.length], [10, 990]);
  assert.deepEqual([M.caught.length, M.missed.length, M.alarms.length, M.quiet.length], [9, 1, 99, 891]);
  assert.equal(M.beeps.length, 108);
  assert.equal(M.beeps.length, 12 * M.caught.length);
  // Bayes' theorem in whole numbers: (1/100 x 9/10) / (1/100 x 9/10 + 99/100 x 1/10) = 9/108
  assert.equal(M.caught.length * (1 * 9 + 99 * 1), 108 * 9);
});
test('the stall: half are fakes, 450 and 50 beeps, 9 in 10', () => {
  assert.deepEqual([STALL.length, S.fakes.length, S.reals.length], [1000, 500, 500]);
  assert.deepEqual([S.caught.length, S.alarms.length, S.beeps.length], [450, 50, 500]);
  assert.equal(10 * S.caught.length, 9 * S.beeps.length);
});
test('the machine is the same in both places: nine in ten fakes, one in ten real ones', () => {
  for (const g of [M, S]) {
    assert.equal(g.caught.length * 10, g.fakes.length * 9);
    assert.equal(g.alarms.length * 10, g.reals.length);
  }
});
test('the two stars are who the film says they are', () => {
  assert.deepEqual(MUSEUM[HERO], {i: HERO, fake: false, beep: true});
  assert.deepEqual(M.missed.map((p) => p.i), [DUKE]);
});
test('everybody has a place of their own', () => {
  assert.equal(slots, 999);
  assert.equal(new Set([...slot.values()].map(String)).size, 999);
  assert.equal(new Set([...block.values()].map(String)).size, 108);
  assert.ok(M.beeps.every((p) => (block.get(p.i)[0] === FAKEBLOCK) === p.fake && block.get(p.i)[0] < 12 && block.get(p.i)[1] < 9));
  assert.equal(new Set(mixed.map((p) => p.i)).size, 108);
  assert.ok(S.beeps.every((p) => stallBlock.get(p.i)[0] < 9 === p.fake));
});
