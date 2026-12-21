// Accept Czech digit grouping and common scientific notation, including pasted exponents.
const superscripts = '⁰¹²³⁴⁵⁶⁷⁸⁹';

export function parseNumber(input) {
  let value = String(input).trim()
    .replace(/[−⁻]/g, '-').replace(/⁺/g, '+').replace(/,/g, '.')
    .replace(/10([+-]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/, (_, exponent) =>
      '10^' + exponent.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, digit => superscripts.indexOf(digit)))
    .replace(/^([+-]?)10\s*\^\s*/, (_, sign) => sign + '1e')
    .replace(/\s*[·⋅×*x]\s*10\s*\^\s*/i, 'e')
    .replace(/\s*e\s*([+-]?)\s*/i, 'e$1');
  if (/^[+-]?\d{1,3}(?:\s+\d{3})+(?:\.\d*)?(?:e[+-]?\d+)?$/.test(value)) {
    value = value.replace(/\s/g, '');
  }
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/.test(value)) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

// Invalid input never counts as an attempt. Include the exact tolerance boundary.
export function checkAnswer(input, answer, tolerance = 0.02) {
  const x = parseNumber(input);
  if (x === null) return null;
  return Math.abs(x - answer) <= (tolerance + Number.EPSILON) * Math.abs(answer);
}
