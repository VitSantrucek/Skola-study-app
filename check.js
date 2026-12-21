// Parses a typed answer: accepts "12,5", "12.5", "101 325", "3,35e22", "3,35·10^22", "3,35*10^-26".
export function parseNumber(input) {
  const s = String(input).replace(/\s/g, '').replace(/,/g, '.').replace(/[·×*x]10\^/i, 'e');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null;
  return Number(s);
}

// true/false, or null when the input isn't a number (attempt is then not recorded).
export function checkAnswer(input, answer, tolerance = 0.02) {
  const x = parseNumber(input);
  if (x === null) return null;
  return Math.abs(x - answer) <= tolerance * Math.abs(answer);
}
