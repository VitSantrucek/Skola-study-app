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

// Answers copied from typeset notes or written with a mobile keyboard.
for (const [text, expected] of [
  ['  3,35 × 10²² ', 3.35e22], ['−1,5 ⋅ 10⁻²⁶', -1.5e-26],
  ['10^3', 1000], ['10⁻³', 0.001], ['-10^3', -1000], ['1 E − 5', 1e-5],
  ['1\u202f234\u00a0567,89', 1234567.89], ['+,5', 0.5],
]) assert.equal(parseNumber(text), expected, text);
for (const text of ['4 2', '19 20', '2e', '1e309', '1,3 kg', '10^', '2*10', 'Infinity']) {
  assert.equal(checkAnswer(text, 1), null, text);
}
assert.equal(checkAnswer('0,98', 1), true);
assert.equal(checkAnswer('1,02', 1), true);
assert.equal(checkAnswer('1,02001', 1), false);
assert.equal(checkAnswer('0', 5.65e-21), false);
assert.equal(checkAnswer('-102', -100), true);

// Recompute the expected results from the given physical constants in problem order.
const k = 1.38e-23, R = 8.31, NA = 6.022e23;
const expected = [
  NA/18, 500/32, 44*1.66e-27, 2.7*NA/27,
  273.15-73, Math.sqrt(3*R*300/0.028), 1.5*k*273.15, 2000**2*0.002/(3*R),
  2*R*273.15/101325*1000, 2*R*300.15/10, 1e5/(k*293.15), 200*310.15/280.15,
  100*6/2, 3*400.15/300.15, 293.15*16.5/15-273.15, 100*10*350.15/(5*300.15),
];
const problems = fyzika.topics[0].sections.flatMap(s => s.problems);
expected.forEach((answer, i) => {
  const problem = problems.find(p => p.id === 'mol-' + (i+1));
  assert.ok(problem?.hint && problem.solution);
  assert.equal(checkAnswer(String(answer), problem.answer, 0.001), true, problem.id);
});
// Liquids topic: recompute from the data given in each problem (g = 9,81).
const g = 9.81, kap = [
  2*0.04*0.04*1e3, 0.073*2*Math.PI*0.04*1e3, 0.04*2*0.1*0.06*1e3, 0.073*Math.PI*1e-3/g*1e6,
  2*0.073/1e-4, 4*0.04/0.02, 2*0.073/1e-5/1e3,
  2*0.073/(0.25e-3*1000*g)*1e3, 2*0.47/(0.5e-3*13600*g)*1e3, 2*2*0.022/(0.011*790*g)*1e3, 0.02*0.3e-3*800*g/2,
  200*(1+1e-3*20), 1e-3*50*25, 13600*(1-1.8e-4*100),
];
const liquids = fyzika.topics.find(t => t.id === 'kapaliny').sections.flatMap(s => s.problems);
assert.equal(liquids.length, kap.length);
kap.forEach((answer, i) => {
  const problem = liquids.find(p => p.id === 'kap-' + (i+1));
  assert.ok(problem?.hint && problem.solution);
  assert.equal(checkAnswer(String(answer), problem.answer, 0.001), true, problem.id);
});
console.log('OK – kontrola odpovědí a fyzikální výpočty pro ' + ids.length + ' příkladů');
