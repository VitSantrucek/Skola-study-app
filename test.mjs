// Run: node test.mjs
import assert from 'node:assert/strict';
import { parseNumber, checkAnswer } from './check.js';
import fyzika from './content/fyzika.js';

assert.equal(parseNumber('12,5'), 12.5);
assert.equal(parseNumber('12.5'), 12.5);
assert.equal(parseNumber('101 325'), 101325);
assert.equal(parseNumber('3,35e22'), 3.35e22);
assert.equal(parseNumber('3,35·10^22'), 3.35e22);
assert.equal(parseNumber('7,3*10^-26'), 7.3e-26);
assert.equal(parseNumber('-73'), -73);
assert.equal(parseNumber(''), null);
assert.equal(parseNumber('abc'), null);
assert.equal(parseNumber('1,2,3'), null);

assert.equal(checkAnswer('517', 516.8), true);
assert.equal(checkAnswer('530', 516.8), false);
assert.equal(checkAnswer('3,35·10^22', 3.346e22), true);
assert.equal(checkAnswer('3,35·10^21', 3.346e22), false);
assert.equal(checkAnswer('x', 1), null);

// Content sanity: unique ids, numeric answers.
const ids = fyzika.topics.flatMap(t => t.sections.flatMap(s => s.problems.map(p => {
  assert.ok(Number.isFinite(p.answer) && p.answer !== 0, p.id);
  return p.id;
})));
assert.equal(new Set(ids).size, ids.length, 'duplicate problem id');
console.log(`ok (${ids.length} problems)`);
