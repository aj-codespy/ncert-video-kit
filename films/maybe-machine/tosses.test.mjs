// node --test films/maybe-machine/tosses.test.mjs
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const T = JSON.parse(fs.readFileSync(new URL('./tosses.json', import.meta.url), 'utf8')).tosses.join('');
const heads = (n) => [...T.slice(0, n)].filter((c) => c === 'H').length;

test('one thousand tosses, only heads and tails', () => assert.match(T, /^[HT]{1000}$/));
test('7 heads in 10, 55 in 100, 510 in 1,000', () => assert.deepEqual([10, 100, 1000].map(heads), [7, 55, 510]));
test('heads is 4 ahead after 10 tosses and 20 ahead after 1,000', () => assert.deepEqual([10, 1000].map((n) => 2 * heads(n) - n), [4, 20]));
test('after five heads in a row: 31 tosses, 16 heads and 15 tails', () => {
  const next = [...T].filter((_, i) => i >= 5 && T.slice(i - 5, i) === 'HHHHH');
  assert.deepEqual([next.length, next.filter((c) => c === 'H').length, next.filter((c) => c === 'T').length], [31, 16, 15]);
});
test('nothing in the film is random when it is drawn', () => {
  for (const f of ['cast.tsx', 'scenes.tsx']) {
    const code = fs.readFileSync(new URL('./' + f, import.meta.url), 'utf8');
    assert.doesNotMatch(code, /Math\.random|Date\.now|new Date/, f);
  }
});
