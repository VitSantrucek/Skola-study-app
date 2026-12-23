// Accept Czech digit grouping and common scientific notation, including pasted exponents.
const superscripts = '⁰¹²³⁴⁵⁶⁷⁸⁹';

export function parseNumber(input) {
  let value = String(input).trim()
    .replace(/[−⁻–]/g, '-').replace(/⁺/g, '+').replace(/^([+-])\s+/, '$1')
    .replace(/10([+-]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/, (_, exponent) =>
      '10^' + exponent.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, digit => superscripts.indexOf(digit)))
    .replace(/\^\s*\(([^()]*)\)$/, '^$1')
    .replace(/^([+-]?)10\s*\^\s*/, (_, sign) => sign + '1e')
    .replace(/\s*[.·⋅×*x]\s*10\s*\^\s*/i, 'e') // before the comma changes: 3,35.10^22 is common Czech notation
    .replace(/,/g, '.')
    .replace(/\s*e\s*([+-]?)\s*/i, 'e$1');
  if (/^[+-]?\d{1,3}(?:\s+\d{3})+(?:\.\d*)?(?:e[+-]?\d+)?$/.test(value)) {
    value = value.replace(/\s/g, '');
  }
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/.test(value)) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

// Invalid input never counts as an attempt. Include the exact tolerance boundary.
// The unit shown next to the field may be typed too; any other unit is invalid input.
export function checkAnswer(input, answer, tolerance = 0.02, unit = '') {
  const text = String(input).trim();
  const x = parseNumber(unit && text.endsWith(unit) ? text.slice(0, -unit.length) : text);
  if (x === null) return null;
  return Math.abs(x - answer) <= (tolerance + Number.EPSILON) * Math.abs(answer);
}

const symbols = { cdot: '·', Delta: 'Δ', sigma: 'σ', rho: 'ρ', beta: 'β', pi: 'π', vartheta: 'ϑ', kappa: 'κ', nu: 'ν', sum: '∑',
  log: 'log ', approx: ' ≈ ', to: ' → ', Rightarrow: ' ⇒ ', rightleftharpoons: ' ⇌ ', ll: ' ≪ ', gg: ' ≫ ', le: ' ≤ ', dots: '…' };
const group = String.raw`\{((?:[^{}]|\{[^{}]*\})*)\}`;
const fraction = new RegExp(String.raw`\\[dt]?frac(?:${group}${group}|(\d)(\d))`, 'g');
const root = new RegExp(String.raw`\\sqrt${group}`, 'g');
const single = /^(\\?[a-z]+|\d+)(_(\w|\{.*\}))?$/i;

// Readable text of notes with formulas: $\mathrm{H_2SO_4}$ becomes H2SO4 and $\frac{V}{V_m}\cdot10^{-3}$ becomes V/Vm ·10⁻³.
export const plain = s => s
  .replace(/\\(?:text|mathrm)\{([^{}]*)\}/g, '$1')
  .replace(fraction, (_, a, b, c, d) => c ? `${c}/${d} ` : `${a}/${single.test(b) ? b : `(${b})`} `)
  .replace(root, (_, x) => `√(${x.trim()})`)
  .replace(/\\[ ,]/g, ' ')
  .replace(/\\([a-z]+) ?/gi, (_, name) => symbols[name] ?? '')
  .replace(/\^(?:\{([+\-\d]+)\}|([+\-\d]))/g, (_, long, short) =>
    (long ?? short).replace(/./g, c => ({ '+': '⁺', '-': '⁻' })[c] ?? superscripts[c]))
  .replace(/[${}\\_]/g, '').replace(/\s+/g, ' ').trim();
