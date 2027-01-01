// Sine and cosine worked out the same way in every browser. Math.sin may differ in its last digit from one browser to the next, and
// the 1991 pictures turn the last digit into a different picture after some thousands of steps.
//
// The method and constants are those of fdlibm: "Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved. Developed at SunPro,
// a Sun Microsystems, Inc. business. Permission to use, copy, modify, and distribute this software is freely granted, provided that
// this notice is preserved." Good for angles up to about a million, far more than is needed here.
const S1 = -1.66666666666666324348e-01, S2 = 8.33333333332248946124e-03, S3 = -1.98412698298579493134e-04, S4 = 2.75573137070700676789e-06,
  S5 = -2.50507602534068634195e-08, S6 = 1.58969099521155010221e-10;
const C1 = 4.16666666666666019037e-02, C2 = -1.38888888888741095749e-03, C3 = 2.48015872894767294178e-05, C4 = -2.75573143513906633035e-07,
  C5 = 2.08757232129817482790e-09, C6 = -1.13596475577881948265e-11;
const TWO_OVER_PI = 6.36619772367581382433e-01, P1 = 1.57079632673412561417, P1T = 6.07710050650619224932e-11, P2 = 6.07710050630396597660e-11, P2T = 2.02226624879595063154e-21;
const f = new Float64Array(1), u = new Uint32Array(f.buffer), exponent = x => { f[0] = x; return (u[1] >>> 20) & 0x7ff; };
const ksin = (x, y) => { const z = x * x, w = z * z, r = S2 + z * (S3 + z * S4) + z * w * (S5 + z * S6), v = z * x; return y === null ? x + v * (S1 + z * r) : x - ((z * (0.5 * y - v * r) - y) - v * S1); };
const kcos = (x, y) => { const z = x * x, w0 = z * z, r = z * (C1 + z * (C2 + z * C3)) + w0 * w0 * (C4 + z * (C5 + z * C6)), hz = 0.5 * z, w = 1 - hz; return w + (((1 - w) - hz) + (z * r - x * (y || 0))); };
function turn(x, q) {                                          // take off whole quarter turns, then use the short series
  let a = x, b = null, n = 0;
  if (Math.abs(x) > 0.785398163397448279) {
    const t = x * TWO_OVER_PI + 6755399441055744; n = t - 6755399441055744;
    let r = x - n * P1, w = n * P1T; a = r - w;
    if (exponent(x) - exponent(a) > 16) { const t0 = r; w = n * P2; r = t0 - w; w = n * P2T - ((t0 - r) - w); a = r - w; }
    b = (r - a) - w;
  }
  switch ((n + q) & 3) { case 0: return ksin(a, b); case 1: return kcos(a, b); case 2: return -ksin(a, b); default: return -kcos(a, b); }
}
export const sin = x => turn(x, 0), cos = x => turn(x, 1);
