// Fits a view to the window. A view is [eye x, y, z, target x, z, lens], as approved for 16 to 9; `must` is what has to stay in the picture.
// It keeps the direction and size of the approved view, but stands farther back with a longer lens, because a ball far from the middle
// of a wide lens is drawn as an egg: 1 / cos(angle) times too long. Where the window is too narrow it widens; in a tall one it also looks down more.
// What is laid down flat here is 8 or so units across, its ground at height -0.02. Pure.
export const BALL = 0.15, ROUND = 1.1, LONG = 1.95, PICTURE_WIDENS = 1.25; // a picture widens the lens itself below this shape; undone here
const clamp = x => Math.min(1, Math.max(0, x)), GROUND = -0.02;
export const safeBox = shape => { const tall = clamp((1.2 - shape) / 0.5); return { side: 0.955, top: 0.94, foot: -0.95 + 0.29 * tall }; }; // words and controls take more of the foot of a tall window

// The camera's own axes, and where a sphere falls: left, right, bottom, top in half heights of the window, and how far from round.
export function axes(v) {
  const f = [v[3] - v[0], GROUND - v[1], v[4] - v[2]], l = Math.hypot(...f); f.forEach((q, i) => { f[i] = q / l; });
  const h = Math.hypot(f[0], f[2]), r = [f[2] / h, 0, -f[0] / h]; return { f, r, u: [f[1] * r[2], f[2] * r[0] - f[0] * r[2], -f[1] * r[0]], l };
}
export function ball(v, x, h, y, R = BALL, A = axes(v)) {
  const d = [x - v[0], h - v[1], y - v[2]], dot = a => a[0] * d[0] + a[1] * d[1] + a[2] * d[2], X = dot(A.r), Y = dot(A.u), Z = dot(A.f), L = v[5];
  if (Z < 2 * R) return [-9, 9, -9, 9, 9];
  const e = q => { const w = R * Math.sqrt(q * q + Z * Z - R * R), n = Z * Z - R * R; return [L * (q * Z - w) / n, L * (q * Z + w) / n]; };
  const c2 = Z * Z / (X * X + Y * Y + Z * Z), s2 = R * R / (X * X + Y * Y + Z * Z), th = Math.acos(Math.sqrt(c2)), al = Math.asin(Math.sqrt(s2));
  return [...e(X), ...e(Y), (Math.tan(th + al) - Math.tan(th - al)) / 2 / Math.sqrt(s2 / (c2 - s2))];
}

// Where a place [x, height, y] falls, in half heights of the window; and the same view slid over the sand until that place falls at `want`.
export function seenAt(v, p) { const { f, r, u } = axes(v), d = [p[0] - v[0], p[1] - v[1], p[2] - v[2]], dot = a => a[0] * d[0] + a[1] * d[1] + a[2] * d[2], Z = Math.max(0.05, dot(f)); return [v[5] * dot(r) / Z, v[5] * dot(u) / Z]; }
export function tied(v, p, want) {
  let x = 0, y = 0; const at = (a, b) => seenAt(v, [p[0] - a, p[1], p[2] - b]), e = 1e-3;
  for (let i = 0; i < 6; i++) {
    const q = at(x, y), a = at(x + e, y), b = at(x, y + e), dx = want[0] - q[0], dy = want[1] - q[1]; if (Math.hypot(dx, dy) < 1e-7) break;
    const j = [(a[0] - q[0]) / e, (b[0] - q[0]) / e, (a[1] - q[1]) / e, (b[1] - q[1]) / e], D = j[0] * j[3] - j[1] * j[2]; if (!(Math.abs(D) > 1e-9)) break;
    x += (dx * j[3] - j[1] * dy) / D; y += (j[0] * dy - dx * j[2]) / D;
  }
  return Math.hypot(x, y) < 6 ? [v[0] + x, v[1], v[2] + y, v[3] + x, v[4] + y, v[5]] : v;
}

// The hard limit on the camera. What a view must hold counts only if it is on the bed; and the camera itself looks at the bed, from above it and from no farther than any window needs.
const EDGE = 5.2, NEAR = [1, 40], AIM = 3.5, LOWEST = 0.3, LENS = [0.3, 60];
export const onBed = p => Math.abs(p[0]) <= EDGE && Math.abs(p[2]) <= EDGE && p[1] < 9;
export function inBounds(v) { const d = Math.hypot(v[0] - v[3], v[1], v[2] - v[4]); return v.every(Number.isFinite) && Math.abs(v[3]) <= AIM && Math.abs(v[4]) <= AIM && v[1] >= LOWEST && d >= NEAR[0] && d <= NEAR[1] && v[5] >= LENS[0] && v[5] <= LENS[1]; }
export function bounded(v) { // the nearest that is allowed, in the same direction
  const c = (x, a, b) => Math.min(b, Math.max(a, x)), tx = c(v[3], -AIM, AIM), tz = c(v[4], -AIM, AIM), d = [v[0] - v[3], v[1], v[2] - v[4]], l = Math.hypot(...d) || 1, k = c(l, NEAR[0] * 1.01, NEAR[1] * 0.99) / l;
  return [tx + d[0] * k, Math.max(LOWEST, d[1] * k), tz + d[2] * k, tx, tz, c(v[5], ...LENS)];
}

export function fit(view, must, shape, foot = 0) { // foot: room kept free at the bottom, for a line of words in a film
  must = must.filter(onBed); const S = safeBox(shape), tall = clamp((1.2 - shape) / 0.75); let [ex, ey, ez, tx, tz, lens] = view;
  let dx = ex - tx, dy = ey - GROUND, dz = ez - tz, D = Math.hypot(dx, dy, dz); const flat = Math.hypot(dx, dz), up = Math.atan2(dy, flat), e = up + (Math.max(up, 1.0) - up) * tall;
  S.foot += foot; const n = [dx / flat * Math.cos(e), Math.sin(e), dz / flat * Math.cos(e)]; let k = 1.6;
  const make = () => [tx + n[0] * D * k, GROUND + n[1] * D * k, tz + n[2] * D * k, tx, tz, lens * k];
  for (let turn = 0; turn < 60; turn++) {
    const v = make(), A = axes(v); let a = 9, b = -9, c = 9, d = -9, egg = 1;
    for (const p of must) { const q = ball(v, p[0], p[1], p[2], p[3], A); a = Math.min(a, q[0] / shape); b = Math.max(b, q[1] / shape); c = Math.min(c, q[2]); d = Math.max(d, q[3]); if (p[3] === BALL) egg = Math.max(egg, q[4]); }
    const big = Math.max((b - a) / (2 * S.side), (d - c) / (S.top - S.foot)); let still = true;
    if (big > 1) { lens /= Math.min(big, 1.5) * 1.002; still = false; }
    else {
      const sx = b > S.side ? b - S.side : a < -S.side ? a + S.side : 0, sy = d > S.top ? d - S.top : c < S.foot ? c - S.foot : 0; // moved only as far as it must
      if (Math.abs(sx) + Math.abs(sy) > 1e-4) { const w = D / lens, X = sx * shape * w, Y = sy * w / n[1], h = Math.hypot(n[0], n[2]); tx += A.r[0] * X - n[0] / h * Y; tz += A.r[2] * X - n[2] / h * Y; still = false; }
    }
    if (egg > ROUND) { k *= Math.min(1.2, 1 + (egg - ROUND)); still = false; }
    if (lens * k < LONG) { k = LONG / lens * 1.001; still = false; } // a tall window sees far up and down as well
    if (still) break;
  }
  return make();
}

/** Paper covers part of the window, `right` and `bottom` pixels of it: how to change a fitted view so that all of `must` is seen in the rest. Gives [times the lens, x, z to move eye and target]. */
export function beside(v, must, W, V, { right = 0, bottom = 0 }) {
  if (!right && !bottom) return [1, 0, 0]; must = must.filter(onBed); const wide = W / V, u = [...v], pad = .05, l = -wide + pad, r = wide - 2 * right / V - pad, low = -1 + 2 * bottom / V + pad, top = 1 - pad;
  const move = (X, Y) => { const A = axes(u), w = A.l / u[5], h = Math.hypot(A.f[0], A.f[2]), y = Y * w / -A.f[1]; const x = A.r[0] * X * w + A.f[0] / h * y, z = A.r[2] * X * w + A.f[2] / h * y; u[0] += x; u[3] += x; u[2] += z; u[4] += z; };
  move(right / V, -bottom / V);          // what was in the middle of the window is in the middle of the rest; then only as far as it must
  for (let turn = 0; turn < 80; turn++) {
    const A = axes(u); let a = 99, b = -99, c = 99, d = -99; for (const p of must) { const q = ball(u, p[0], p[1], p[2], p[3], A); a = Math.min(a, q[0]); b = Math.max(b, q[1]); c = Math.min(c, q[2]); d = Math.max(d, q[3]); }
    const big = Math.max((b - a) / (r - l), (d - c) / (top - low)); if (big > 1) { u[5] /= Math.min(big, 1.5) * 1.002; continue; }
    const x = b > r ? b - r : a < l ? a - l : 0, y = d > top ? d - top : c < low ? c - low : 0; if (Math.abs(x) + Math.abs(y) < 1e-4) break; move(x, y);
  }
  return [u[5] / v[5], u[3] - v[3], u[4] - v[4]];
}
