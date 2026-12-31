// Reference orbit, path target and "start-skip ladder". Runs in a worker (page) or in node (tests).
import { fx, newton, findPeriod, orbit, sizeOf } from '../../bench/bigmandel.js';
// A target is built, not quoted: Misiurewicz point, step off, find nucleus, step off again, find nucleus ... Each stage adds a new kind of structure.
export function target(stages, bits) { const F = fx(bits); const trace = [];
  let c = newton(F, [F.from(-0.77568377), F.from(0.13646737)], 23, 2), p = 0;
  for (const [off, ang] of stages) { c = [c[0] + F.from(off * Math.cos(ang)), c[1] + F.from(off * Math.sin(ang))];
    p = findPeriod(F, c, off * .4, 60000); if (p <= 0) throw new Error('no nucleus at stage ' + off + ' got ' + p); c = newton(F, c, 0, p); trace.push(p); }
  const t0 = performance.now(), Z = orbit(F, c, p), ms = performance.now() - t0; return { F, c, period: p, Z, size: sizeOf(Z, p), trace, orbitMs: ms, closes: Math.hypot(Z[2*p], Z[2*p+1]) }; }
// Ladder of linear jumps, all starting at orbit index 1 (where every pixel starts and where every rebase lands).
// d_M = P d_1 + Q dc, good while |d_1| <= r and |dc| <= cmax. The neglected term is d/(2Z) per step; its sum is held under tol.
// Everything is in units of 2^e (e even), so 1e-41 never has to exist as an f32. This is one-row bilinear approximation; no inner-loop floatexp is needed.
export function ladder(Z, period, cmax, tol = 1e-5) { const e = 2 * Math.floor(Math.log2(cmax) / 2), U = 2 ** e, rows = [];
  for (let r = cmax * 1.001; r < 1e-3; r *= 16) { let px = 1, py = 0, qx = 0, qy = 0, sum = 0, m = 1, best = null;
    while (m < period) { const zx = Z[2*m], zy = Z[2*m+1], dm = Math.hypot(px, py) * r + Math.hypot(qx, qy) * cmax; sum += dm / (2 * Math.hypot(zx, zy)); if (!(sum < tol)) break;
      let t = 2 * (zx * px - zy * py); py = 2 * (zx * py + zy * px); px = t; t = 2 * (zx * qx - zy * qy) + 1; qy = 2 * (zx * qy + zy * qx); qx = t; m++; best = [px, py, qx, qy, m]; }
    if (!best || best[4] < 3) { if (r < 1e-30) throw new Error('ladder gap: f32 cannot carry this keyframe'); break; } rows.push({ r: r / U, P: [best[0]*U, best[1]*U], Q: [best[2]*U, best[3]*U], M: best[4], raw: [best[0], best[1]], log: Math.log2(r) }); }
  return { e, rows }; }
// CPU float64 copy of the shader's algorithm
export function cpuPixel(T, lad, cx, cy, max, R2 = 1e4) { const { Z, period: p } = T; const h = 2 ** (-lad.e / 2), chx = cx * 2 ** -lad.e, chy = cy * 2 ** -lad.e; let dx = 0, dy = 0, m = 0, n = 0, steps = 0;
  while (n < max) { steps++; if (m === 0) { const ax = dx*h, ay = dy*h, hx = ax*ax - ay*ay + chx, hy = 2*ax*ay + chy, a = Math.hypot(hx, hy); let row = null; for (const r of lad.rows) { if (a <= r.r) { row = r; break; } }
      if (row) { dx = row.P[0]*hx - row.P[1]*hy + row.Q[0]*chx - row.Q[1]*chy; dy = row.P[0]*hy + row.P[1]*hx + row.Q[0]*chy + row.Q[1]*chx; m = row.M; n += row.M; } else { const t = dx*dx - dy*dy + cx; dy = 2*dx*dy + cy; dx = t; m = 1; n++; } }
    else { const fx_ = 2*Z[2*m] + dx, fy = 2*Z[2*m+1] + dy, t = fx_*dx - fy*dy + cx; dy = fx_*dy + fy*dx + cy; dx = t; m++; n++; }
    const x = Z[2*m] + dx, y = Z[2*m+1] + dy, zz = x*x + y*y; if (zz > R2) return { n, steps, zz }; if (m === p || zz < dx*dx + dy*dy) { dx = x; dy = y; m = 0; } }
  return { n: max, steps, zz: 0 }; }
