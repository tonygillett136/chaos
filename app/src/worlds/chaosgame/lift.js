// How the plant rises off the bed. The flat plant is the mathematics and is never touched; this gives each map two more rows, so that every
// grain also learns how far along its own stem it lies (p, 0 at the root to 1 at the tip) and how high it stands (z). Leaves are joined to the
// stem in height too, so nothing comes apart. Height along a stem: f(p) = tip*p + 4*bow*p*(1-p). Because a parabola shrunk is a parabola,
// one map can carry it exactly: f(1-s(1-p)) = s*s*f(p) + linear(p).
const S = .885;
export const arch = (p, L) => L.tip * p + 4 * L.bow * p * (1 - p);
/** Sixteen numbers a map: a b c d | e f zr zk | zs px py pr | ps zx zy 0, where z' = zx x + zy y + zr z + zk p + zs and p' = px x + py y + pr p + ps. */
export function rows(rule, L) {
  const o = new Float32Array(rule.maps.length * 16), stem = rule.stem;
  rule.maps.forEach((m, i) => {
    let zr = .3, zk = 0, zs = 0, px = 0, py = 0, pr = 0, ps = 0, zx = 0, zy = 0;
    if (stem) {
      const T = rule.maps[stem.to], n = T.e * T.e + T.f * T.f || 1, along = Math.min(1, Math.max(0, (m.e * T.e + m.f * T.f) / n)), at = (1 - S) * along;
      if (i === stem.map) { // the stalk itself: straight from the root to the next joint
        const k = (1 - S) / n, h = arch(1 - S, L) / (1 - S); px = k * (m.a * T.e + m.c * T.f); py = k * (m.b * T.e + m.d * T.f); ps = k * (m.e * T.e + m.f * T.f); zx = h * px; zy = h * py; zs = h * ps; zr = 0;
      } else if (i === stem.to) { // f(1-S+S p) = S S f(p) + linear
        zr = S * S; pr = S; ps = 1 - S; zs = arch(1 - S, L); zk = arch(1, L) - zs - zr * arch(1, L);
      } else { zr = L.leaf ?? .4; ps = at; pr = .16 * (1 - at); zs = arch(at, L); const k = (L.splay ?? 0) * (i & 1 ? 1 : -.7) / Math.sqrt(n); zx = k * T.e; zy = k * T.f; }
    }
    o.set([m.a, m.b, m.c, m.d, m.e, m.f, zr, zk, zs, px, py, pr, ps, zx, zy, 0], i * 16);
  });
  return o;
}
/** One grain, by the 64-bit road: its word sent home. [x, y, z, p] */
export function place3(rule, L, word, start) {
  const R = rows(rule, L); let [x, y] = start, z = 0, p = 0;
  for (let i = word.length - 1; i >= 0; i--) { const m = rule.maps[word[i]], q = R.subarray(word[i] * 16, word[i] * 16 + 16), X = m.a * x + m.b * y + m.e, Y = m.c * x + m.d * y + m.f; z = q[13] * x + q[14] * y + q[6] * z + q[7] * p + q[8]; p = q[9] * x + q[10] * y + q[11] * p + q[12]; x = X; y = Y; }
  return [x, y, z, p];
}
