// A length as a person would write it: 0.01, 0.0055, 1e-9.
export const num = (v, digits = 3) => {
  if (v == null || !Number.isFinite(v)) return '';
  if (v === 0) return '0';
  const a = Math.abs(v);
  if (a < 1e-4 || a >= 1e6) return v.toExponential(Math.max(0, digits - 1)).replace(/\.?0+e/, 'e').replace('e+', 'e');
  return String(+v.toPrecision(digits));
};
