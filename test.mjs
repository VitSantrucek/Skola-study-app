// Run: node test.mjs
import assert from 'node:assert/strict';
import { parseNumber, checkAnswer, plain } from './check.js';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import fyzika from './content/fyzika.js';
import chemie from './content/chemie.js';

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
const ids = [fyzika, chemie].flatMap(s => s.topics).flatMap(t => t.sections.flatMap(s => s.problems.map(p => {
  assert.ok(Number.isFinite(p.answer) && p.answer !== 0, p.id);
  return p.id;
})));
assert.equal(new Set(ids).size, ids.length, 'duplicate problem id');

// Answers copied from typeset notes or written with a mobile keyboard.
for (const [text, expected] of [
  ['  3,35 × 10²² ', 3.35e22], ['−1,5 ⋅ 10⁻²⁶', -1.5e-26],
  ['10^3', 1000], ['10⁻³', 0.001], ['-10^3', -1000], ['1 E − 5', 1e-5],
  ['1\u202f234\u00a0567,89', 1234567.89], ['+,5', 0.5],
  ['3,35.10^22', 3.35e22], ['3 . 10^22', 3e22], ['7,3·10^(-26)', 7.3e-26], ['– 891', -891], ['- 1,5', -1.5],
]) assert.equal(parseNumber(text), expected, text);
for (const text of ['4 2', '19 20', '2e', '1e309', '1,3 kg', '10^', '2*10', '3,10^22', 'Infinity']) {
  assert.equal(checkAnswer(text, 1), null, text);
}
assert.equal(checkAnswer('0,98', 1), true);
assert.equal(checkAnswer('1,02', 1), true);
assert.equal(checkAnswer('1,02001', 1), false);
assert.equal(checkAnswer('0', 5.65e-21), false);
assert.equal(checkAnswer('-102', -100), true);
// The shown unit may follow the number; a different unit is not judged at all.
for (const [text, unit, result] of [
  ['499 kPa', 'kPa', true], ['499kPa', 'kPa', true], ['4,99·10^2 kPa', 'kPa', true], ['300 kPa', 'kPa', false],
  ['499 Pa', 'kPa', null], ['499 kPa', 'Pa', null], ['499 mm', 'm', null], ['kPa', 'kPa', null], ['499', '', true],
]) assert.equal(checkAnswer(text, 499, undefined, unit), result, text + ' | ' + unit);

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
// Chemistry: recompute from the data given in each problem.
const che = [
  23-11, 20-2, 0.758*35 + 0.242*37,
  2*3**2, 15-10, 2+2+6+2+6+1,
  3.2-0.9, 3*2, 2*2,
  4*2-1, 5, (7*2-2)/2, 3*2-1,
  2*1+32+4*16, 0.25*58.5, 100*2*55.8/(2*55.8+3*16), 100*90/(63.5+32+64+90),
  100*20/200, 0.2*0.5*40, 1*250/12, 100*(200*0.1+300*0.2)/500,
  (3*2+4)/2, 4/2*18, 50/100*22.4, Math.min(10/2/2, 64/32)*2*18,
  -394 - 2*286 + 75, 32/16*891, -111-283,
  (0.8-0.5)/20, 0.4**2/(0.5*2**3), 2**3,
  -Math.log10(0.01), 14 + Math.log10(0.001), 10**-3.5, 0.1*25/20,
  3, 6/2, 63.5*2*3600/(2*96500),
];
const chemistry = chemie.topics.flatMap(t => t.sections.flatMap(s => s.problems));
assert.equal(chemistry.length, che.length);
che.forEach((answer, i) => {
  const problem = chemistry[i];
  assert.equal(problem.id, 'che-' + (i+1));
  assert.ok(problem.hint && problem.solution);
  assert.equal(checkAnswer(String(answer), problem.answer, 0.001), true, problem.id);
});
// The plain average of the isotopes must not pass.
assert.equal(checkAnswer('36', chemistry[2].answer, chemistry[2].tolerance), false);
assert.equal(checkAnswer('35,5', chemistry[2].answer, chemistry[2].tolerance), true);

// The 2% tolerance must not let through a result that ignores the effect, a slip in a plain conversion, or wrong rounding.
const all = [fyzika, chemie].flatMap(s => s.topics).flatMap(t => t.sections.flatMap(s => s.problems));
const judge = (id, text) => {
  const { answer, tolerance, unit } = all.find(p => p.id === id);
  return checkAnswer(text, answer, tolerance, unit);
};
for (const [id, right, wrong] of [
  ['mol-5', ['200', '200,15', '200,2'], ['199', '201', '204', '346,15']],
  ['kap-12', ['204'], ['200', '196', '203', '206']],
  ['kap-14', ['13 355', '13 360', '13 400'], ['13 600', '13 845', '13 500']],
  ['che-3', ['35,5', '35,48'], ['35,4', '35,6', '36']],
]) {
  for (const text of right) assert.equal(judge(id, text), true, id + ' ' + text);
  for (const text of wrong) assert.equal(judge(id, text), false, id + ' ' + text);
}
// Copying a number from the text is never the right answer (coefficients in a printed equation do not count).
for (const p of all) for (const [given] of p.text.replace(/\$[^$]*\\to[^$]*\$/g, '').replace(/\\,/g, '').replace(/\{,\}/g, ',').matchAll(/\d+(?:,\d+)?/g)) {
  assert.notEqual(checkAnswer(given, p.answer, p.tolerance), true, p.id + ' accepts the given ' + given);
}

// Search results show formulas as text. They must not lose a function, a root, an exponent or a thousands space.
for (const [tex, text] of [
  ['$F = 96\\,500\\ \\mathrm{C/mol}$', 'F = 96 500 C/mol'], ['$\\mathrm{pH} = -\\log c(\\mathrm{H_3O^+})$', 'pH = -log c(H3O⁺)'],
  ['$k = 1{,}38\\cdot10^{-23}\\ \\mathrm{J/K}$', 'k = 1,38·10⁻²³ J/K'], ['$$v_k = \\sqrt{\\frac{3RT}{M_m}}$$', 'vk = √(3RT/Mm)'],
  ['$h = \\dfrac{2\\sigma}{R\\rho g}$', 'h = 2σ/(Rρg)'], ['$\\bar E_k = \\frac32 kT$', 'Ek = 3/2 kT'], ['$\\mathrm{H_2SO_4}$', 'H2SO4'],
]) assert.equal(plain(tex), text);

// Every formula compiles, every featured formula exists.
const katex = createRequire(import.meta.url)('./assets/katex/katex.min.js');
for (const topic of [fyzika, chemie].flatMap(s => s.topics)) {
  const bodies = topic.sections.map(s => s.body).join('\n');
  assert.ok(bodies.includes(`$$${topic.featuredFormula}$$`), topic.id);
  const texts = [bodies, ...topic.sections.flatMap(s => s.problems.flatMap(p => [p.text, p.hint, p.solution]))];
  for (const text of texts) for (const [, block, inline] of text.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$]*)\$/g)) {
    katex.renderToString(block ?? inline, { strict: 'ignore' });
  }
}

// The offline list names every file the app ships, and nothing that does not exist.
const FILES = new Function('self', readFileSync('sw.js', 'utf8') + '\nreturn FILES;')({ addEventListener() {} });
const shipped = ['', 'content', 'assets', 'assets/fonts', 'assets/katex', 'assets/katex/fonts'].flatMap(dir =>
  readdirSync('./' + dir).map(name => (dir && dir + '/') + name))
  .filter(name => /\.(js|css|svg|png|webp|woff2|webmanifest)$/.test(name) && name !== 'sw.js');
for (const file of FILES) assert.ok(existsSync(file), 'sw.js lists a missing file: ' + file);
for (const file of shipped) assert.ok(FILES.includes(file), 'sw.js does not list ' + file);

console.log('OK – kontrola odpovědí, výpočtů, vzorců a offline souborů pro ' + ids.length + ' příkladů');
