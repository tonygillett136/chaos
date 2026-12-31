// Stand-ins that follow CONTRACT.md, so the show can be tested before the other parts exist. Not for the app.
// The pendulum is look3/model.mjs made general: any magnets, and 1/(r*sqrt r) in place of a power.
export function world(rules) {
  const { k, g, h2, step: h } = rules, M = rules.magnets;
  const ax = [0, 0];
  const acc = (x, y, v, w) => {
    let a = -k * x - g * v, b = -k * y - g * w;
    for (const m of M) { const dx = m.x - x, dy = m.y - y, r = dx * dx + dy * dy + h2, d = m.q / (r * Math.sqrt(r)); a += dx * d; b += dy * d; }
    ax[0] = a; ax[1] = b;
  };
  const step = ([x, y, v, w], h_ = h) => {
    acc(x, y, v, w); const a1 = ax[0], b1 = ax[1], v2 = v + h_ / 2 * a1, w2 = w + h_ / 2 * b1;
    acc(x + h_ / 2 * v, y + h_ / 2 * w, v2, w2); const a2 = ax[0], b2 = ax[1], v3 = v + h_ / 2 * a2, w3 = w + h_ / 2 * b2;
    acc(x + h_ / 2 * v2, y + h_ / 2 * w2, v3, w3); const a3 = ax[0], b3 = ax[1], v4 = v + h_ * a3, w4 = w + h_ * b3;
    acc(x + h_ * v3, y + h_ * w3, v4, w4); const a4 = ax[0], b4 = ax[1];
    return [x + h_ / 6 * (v + 2 * v2 + 2 * v3 + v4), y + h_ / 6 * (w + 2 * w2 + 2 * w3 + w4), v + h_ / 6 * (a1 + 2 * a2 + 2 * a3 + a4), w + h_ / 6 * (b1 + 2 * b2 + 2 * b3 + b4)];
  };
  const V = (x, y) => { let e = k / 2 * (x * x + y * y); for (const m of M) e -= m.q / Math.sqrt((x - m.x) ** 2 + (y - m.y) ** 2 + h2); return e; };
  // Resting places and the pass out of each: flood the landscape from the bottom and note where pools first join.
  const n = 401, R = 3, D = 2 * R / (n - 1), at = i => i * D - R, vals = new Float64Array(n * n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) vals[j * n + i] = V(at(i), at(j));
  const order = Uint32Array.from(vals.keys()).sort((a, b) => vals[a] - vals[b]), lab = new Int32Array(n * n).fill(-1), wells = [], up = [];
  const root = a => { while (up[a] != a) a = up[a]; return a; };
  const real = a => { while (wells[a].into >= 0) a = wells[a].into; return a; };
  for (const c of order) {
    const i = c % n, j = (c - i) / n, near = [];
    for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const a = i + p, b = j + q; if (a >= 0 && b >= 0 && a < n && b < n && lab[b * n + a] >= 0) near.push(lab[b * n + a]); }
    if (!near.length) { lab[c] = wells.length; up.push(wells.length); wells.push({ x: at(i), y: at(j), v: vals[c], pass: Infinity, into: -1 }); continue; }
    lab[c] = near[0];
    for (const o of near) { const A = root(near[0]), B = root(o); if (A == B) continue;
      const [lo, hi] = wells[A].v < wells[B].v ? [A, B] : [B, A];
      if (vals[c] - wells[hi].v < 0.004) wells[hi].into = lo; else for (const w of [lo, hi]) wells[w].pass = Math.min(wells[w].pass, vals[c]);
      up[hi] = lo; }
  }
  for (const w of wells) { let d = 0.3; w.id = 'none'; for (const m of M) { const q = Math.hypot(m.x - w.x, m.y - w.y); if (m.q > 0 && q < d) { d = q; w.id = m.id; } } }
  const caught = s => {
    const i = Math.round((s[0] + R) / D), j = Math.round((s[1] + R) / D);
    if (i < 0 || j < 0 || i >= n || j >= n) return null;
    const w = wells[real(lab[j * n + i])];
    return 0.5 * (s[2] * s[2] + s[3] * s[3]) + V(s[0], s[1]) < w.pass - 0.006 ? w.id : null;
  };
  const run = (x, y, max = 60, h_ = h) => { let s = [x, y, 0, 0]; for (let i = 1; i * h_ <= max; i++) { s = step(s, h_); const m = caught(s); if (m !== null) return { end: m, t: i * h_ }; } return { end: 'moving', t: max }; };
  return { step, V, caught, run, wells: wells.filter(w => w.into < 0) };
}

const worlds = new Map();
export const worldOf = r => { const k = JSON.stringify(r); if (!worlds.has(k)) worlds.set(k, world(r)); return worlds.get(k); };

export function createSim(rules0) {
  let rules = rules0, w = worldOf(rules), id = 0; const on = {}, emit = (n, r) => (on[n] ?? []).forEach(f => f(r));
  const go = r => { r.p = r.s; r.s = w.step(r.s); r.t += rules.step; r.path.push(r.s[0], r.s[1]);
    if (!r.done) { const m = w.caught(r.s); if (m !== null || r.t > 60) { r.done = true; r.end = m ?? 'moving'; r.caughtAt = r.t; emit(m === null ? 'moving' : m === 'none' ? 'none' : 'caught', r); } } };
  const sim = {
    runs: [], get rules() { return rules; },
    drop(start) { const live = sim.runs.filter(r => !r.done); if (live.length >= 8) sim.finish(live[0]);
      const s = [start.x, start.y, start.vx ?? 0, start.vy ?? 0], r = { id: start.id ?? 'r' + id++, start, p: s, s, frac: 0, done: false, end: null, t: 0, path: [s[0], s[1]] };
      sim.runs.push(r); emit('drop', r); return r; },
    finish(r) { while (!r.done) go(r); },
    clear() { sim.runs.length = 0; }, remove(id) { const i = sim.runs.findIndex(r => r.id === id); if (i >= 0) sim.runs.splice(i, 1); return i >= 0; },
    advance(sec) { for (const r of sim.runs) { if (r.rest) continue; r.frac += sec / rules.step; while (r.frac >= 1) { r.frac--; go(r); }
      if (r.done && Math.hypot(r.s[2], r.s[3]) < 0.002 && r.t > r.caughtAt + 4) { r.rest = true; r.p = r.s; } } },
    setRules(r) { rules = r; w = worldOf(r); }, on(n, f) { (on[n] ??= []).push(f); return () => { on[n] = on[n].filter(g => g !== f); }; },
  };
  return sim;
}

export const DEFAULT = () => ({ v: 1, rules: { magnets: [[0, 1], [-Math.sqrt(3) / 2, -0.5], [Math.sqrt(3) / 2, -0.5]].map(([x, y], id) => ({ id, x, y, q: 1 })), k: 0.5, g: 0.2, h2: 0.0625, step: 0.02 },
  starts: [], view: { x: 0, y: 0, w: null }, map: { show: 'drops', by: 'winner', merge: null }, nudge: { size: 0.0055, turn: 0 }, held: null, strip: false, speed: 1 });

export function createStore(state = DEFAULT()) {
  const on = {}, past = [], ahead = [], emit = () => (on.change ?? []).forEach(f => f(store.state));
  const store = { state, commits: 0,
    commit(label, fn) { past.push(structuredClone(store.state)); ahead.length = 0; const d = structuredClone(store.state); store.state = fn(d) ?? d; store.commits++; emit(); },
    undo() { if (past.length) { ahead.push(store.state); store.state = past.pop(); emit(); } }, redo() { if (ahead.length) { past.push(store.state); store.state = ahead.pop(); emit(); } },
    on(n, f) { (on[n] ??= []).push(f); } };
  return store;
}

// Where a point at height h lands on a 16 to 9 screen: -1 to 1 each way. As look3's own.
export const project = (cam, x, y, h) => { const o = cam.eye, t = [cam.tx, -0.02, cam.tz], sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
  const f = unit(sub(t, o)), r = unit(crs([0, 1, 0], f)), u = crs(f, r), d = sub([x, h, y], o), z = dot(d, f); return [dot(d, r) / z * cam.lens / (16 / 9), dot(d, u) / z * cam.lens, z]; };
