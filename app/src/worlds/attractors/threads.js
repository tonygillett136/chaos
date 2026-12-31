// Single grains, each followed by the 64-bit model and drawing its line as it goes. The chip only draws them.
import { step, STEP, defaultRules } from './model/lorenz.js'; import { LOOSE } from './picture.js';
const BEADS = 80, GAP = .085, WOUND = .40;                                                 // places for the beads; the space between two points of a thread, model units
export function createThreads({ most = 12 } = {}) {
  const A = new Float32Array(LOOSE * 4), B = new Float32Array(LOOSE * 4), R = defaultRules(); let cap = Math.floor((LOOSE - BEADS) / most), list = [], picture = null, used = 0, pulling = 0, dirty = [];
  const mark = (a, b) => { if (b > a) dirty.push([a, b]); }, bead = t => { const i = t.slot * 4; A.set([t.q[0] + t.by[0], t.q[1] + t.by[1], t.q[2] + t.by[2], t.metal], i); B.set([0, 0, 1, 3], i); mark(t.slot, t.slot + 1); };
  const point = (t, x, y, z, dx, dy, dz) => { const s = t.base + t.n % cap; A.set([x, y, z, t.metal], 4 * s); { const k = t.side ? 1 : 1.4; B.set([dx * k, dy * k, dz * k, 2], 4 * s); } t.n++; used = Math.max(used, s + 1); return s; };
  // A thread left to fly for ever keeps only its newest `tail` points: beyond them nothing, and the last FADE before that grow thin.
  const FADE = 900, span = (t, a, b) => { for (; a < b;) { const i = a % cap, n = Math.min(b - a, cap - i); mark(t.base + i, t.base + i + n); a += n; } }, wane = (t, dt) => { t.tail = Math.max(t.keep, t.tail - 1500 * dt); const cut = Math.max(t.gone, t.n - cap, Math.floor(t.n - t.tail)); for (let i = Math.max(t.gone, t.n - cap); i < cut; i++) B[4 * (t.base + i % cap) + 3] = 0; const to = Math.min(t.n, cut + FADE); for (let i = cut; i < to; i++) { const j = 4 * (t.base + i % cap), k = Math.max(.02, (i - cut) / FADE) / (Math.hypot(B[j], B[j + 1], B[j + 2]) || 1); B[j] *= k; B[j + 1] *= k; B[j + 2] *= k; } if (cut > 0) span(t, Math.max(t.gone, t.n - cap), to); t.gone = cut; };
  const wind = (t, dx, dy, dz, m) => { if (!t.side) return; const w = t.way, d = w[0] * dx + w[1] * dy + w[2] * dz, a = [w[0] - d * dx, w[1] - d * dy, w[2] - d * dz], n = Math.hypot(...a) || 1; for (let i = 0; i < 3; i++) w[i] = a[i] / n; t.turn += m * .16; const c = Math.cos(t.turn) * WOUND * t.side, s = Math.sin(t.turn) * WOUND * t.side; t.by = [c * w[0] + s * (dy * w[2] - dz * w[1]), c * w[1] + s * (dz * w[0] - dx * w[2]), c * w[2] + s * (dx * w[1] - dy * w[0])]; };
  const api = {
    rules: R, /** How many threads there is room for: the fewer, the longer each may grow. Only while there are none. */ room(n) { if (!list.length) { most = n; cap = Math.floor((LOOSE - BEADS) / n); } }, get list() { return list; }, get used() { return used; },
    /** Let a grain go. metal 2 is steel, 3 brass. side 1 or -1: its line is drawn a little to one side, wound round its twin's, so that two lines in one place are still seen as two; q itself is never moved. Null when there is no room. */
    add(at, metal = 2, speed = .3, side = 0) { const slot = Array.from({ length: most }, (_, i) => i).find(i => !list.some(t => t.slot === i)); if (slot === undefined || pulling) return null; const t = { slot, base: BEADS + slot * cap, q: Float64Array.from(at), metal, speed, n: 0, t: 0, late: 0, left: 0, going: true, side, way: [1, 0, 0], turn: 0, off: null, by: [0, 0, 0] }; list.push(t); used = Math.max(used, BEADS); bead(t); return t; },
    tick(dt) {
      if (pulling) { pulling -= dt; const k = Math.max(0, pulling / 1.6); for (const t of list) { const n = Math.min(t.n, cap), to = Math.floor(n * (1 - k)); for (let i = t.off ?? 0; i < to; i++) B[4 * (t.base + (t.n > cap ? (t.n + i) % cap : i)) + 3] = 0; if (to > (t.off ?? 0)) mark(t.base, t.base + n); t.off = to; if (k === 0) { B[4 * t.slot + 3] = 0; mark(t.slot, t.slot + 1); } } if (k === 0) { list = []; pulling = 0; used = 0; } }
      else for (const t of list) if (t.going) { t.late += Math.min(dt, .05) * t.speed; let lo = 1e9, hi = -1; const fine = Math.ceil(STEP * Math.max(28, R.r) / .14 - 1e-9) || 1; while (t.late >= STEP) { t.late -= STEP; const x = t.q[0], y = t.q[1], z = t.q[2]; for (let j = fine; j; j--) step(t.q, R, STEP / fine); t.t += STEP; const dx = t.q[0] - x, dy = t.q[1] - y, dz = t.q[2] - z, m = Math.hypot(dx, dy, dz) || 1; wind(t, dx / m, dy / m, dz / m, m); let s = t.left; for (; s < m; s += GAP) { const at = point(t, x + dx * s / m + t.by[0], y + dy * s / m + t.by[1], z + dz * s / m + t.by[2], dx / m, dy / m, dz / m); lo = Math.min(lo, at); hi = Math.max(hi, at + 1); } t.left = s - m; } mark(lo, hi); bead(t); if (t.keep) wane(t, dt); }
      if (picture) { for (const [a, b] of dirty) picture.put(a, A.subarray(4 * a, 4 * b), B.subarray(4 * a, 4 * b)); dirty = []; picture.life.threads = used; }
    },
    /** From now on this thread is only so many points long, and flies on. */ endless(t, points = 9000) { t.keep = points; t.tail = Math.min(t.n, cap - 200); t.gone = Math.max(0, t.n - cap); },
    /** Draw every thread out of the air, oldest end first. */
    pull() { if (list.length && !pulling) pulling = 1.6; }, get pulling() { return pulling > 0; },
    use(p) { picture = p; dirty = []; if (p && used) mark(0, used); },
  };
  return api;
}
