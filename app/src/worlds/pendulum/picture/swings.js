// Setting swings going on the graphics chip: one for every grain of a view (or one for 4 by 4), a helping of rows at a time, from the middle outwards.
import { N, GRAIN, scaleOf } from '../../../engine/bed/bed.js';
import { slotOf } from './pigments.js';
import { wells, MAX_TIME } from '../model/physics.js';

const DEEP = .05, SETTLED = 28;                              // below this scale the deep method; model time every swing is followed for at least
/** The 64-bit swing from the middle of the view: the four places each step looks at, and where it ends up. */
export function leadSwing(rules, x, y, steps) {
  const { k, g, h2, step: h, magnets } = rules, out = new Float32Array(steps * 12); let v = 0, w = 0, ax = 0, ay = 0;
  const pull = (px, py, vx, vy) => { ax = -k * px - g * vx; ay = -k * py - g * vy; for (const m of magnets) { const dx = m.x - px, dy = m.y - py, r = dx * dx + dy * dy + h2, f = m.q / (r * Math.sqrt(r)); ax += dx * f; ay += dy * f; } };
  for (let i = 0; i < steps; i++) {
    pull(x, y, v, w); const a1 = ax, b1 = ay, v2 = v + h / 2 * a1, w2 = w + h / 2 * b1, x2 = x + h / 2 * v, y2 = y + h / 2 * w;
    pull(x2, y2, v2, w2); const a2 = ax, b2 = ay, v3 = v + h / 2 * a2, w3 = w + h / 2 * b2, x3 = x + h / 2 * v2, y3 = y + h / 2 * w2;
    pull(x3, y3, v3, w3); const a3 = ax, b3 = ay, v4 = v + h * a3, w4 = w + h * b3, x4 = x + h * v3, y4 = y + h * w3;
    pull(x4, y4, v4, w4); out.set([x, y, x2, y2, x3, y3, x4, y4], 12 * i);
    x += h / 6 * (v + 2 * v2 + 2 * v3 + v4); y += h / 6 * (w + 2 * w2 + 2 * w3 + w4); v += h / 6 * (a1 + 2 * a2 + 2 * a3 + ax); w += h / 6 * (b1 + 2 * b2 + 2 * b3 + ay);
    out.set([x, y, v, w], 12 * i + 8);
  }
  return out;
}
export const isDeep = view => scaleOf(view) < DEEP;
export const endCode = end => end === 'moving' ? 14 : end === 'none' || end === null || end === undefined ? 13 : slotOf(end) + 1;

export function createSwings(shared) {
  const { kit, device, layouts } = shared, UN = GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST, S = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST;
  const jobBuffer = kit.buffer(12 * 16 + 16 * 16 + 5 * 16, UN); let lead = kit.buffer(3000 * 48, S);
  const jobData = new ArrayBuffer(528), jf = new Float32Array(jobData), ju = new Uint32Array(jobData), ji = new Int32Array(jobData);
  let groups = new Map(), up = 0, down = 0, turn = 0, top = 0, stride = 1, pipe = null, mine = null; // groups are rebuilt when the lead buffer grows
  const self = {
    failed: null,                                            // why these swings cannot be worked out
    get missing() { return !!mine && !pipe && !self.failed; }, get done() { return up <= 0 && down >= top; },
    /** Get ready to work out a view under these rules; one swing for every `each` by `each` grains. */
    set(r, view, each = 1) {
      const s = scaleOf(view), deep = s < DEEP, steps = Math.round(MAX_TIME / r.step), me = mine = {}; stride = each; top = N / each; up = down = top / 2; turn = 0; pipe = null;
      self.failed = null; shared.swingPipe(r.magnets.length, deep).then(p => { if (mine === me) pipe = p; }, e => { if (mine === me) self.failed = e; });
      jf.fill(0); r.magnets.forEach((m, i) => jf.set([m.x, m.y, m.q, 0], 4 * i));
      const W = wells(r).wells.slice(0, 16), hold = r.g > 0; for (let i = 0; i < Math.max(1, W.length); i++) jf.set(W[i] ? [W[i].x, W[i].y, hold ? W[i].below : -1e9, endCode(W[i].end) + Math.min(.9, W[i].bowl)] : [0, 0, -1e9, 13], 48 + 4 * i);
      jf.set([r.k, r.g, r.h2, r.step, view.x, view.y, GRAIN * s, W.length && hold ? Math.max(...W.map(q => q.below)) : -1e9], 48 + 64); ju[125] = shared.follow ? 0 : 1; ju.set([Math.max(1, W.length), Math.min(steps, Math.round(SETTLED / r.step)), steps, each], 48 + 64 + 8);
      { const one = 2 ** 26, z = GRAIN * s * one, fix = v => Math.round(Math.max(-30, Math.min(30, v)) * one); ji.set([fix(view.x), fix(view.y), Math.floor(z), Math.round((z % 1) * 1024)], 128); }
      if (deep) { if (lead.size < steps * 48) { lead.destroy(); lead = kit.buffer(steps * 48, S); groups = new Map(); } device.queue.writeBuffer(lead, 0, leadSwing(r, view.x, view.y, steps)); }
    },
    /** One helping into `out`, at most `rows` rows of the full map. Returns how many were set going. */
    run(e, out, rows, stamps) {
      if (!pipe || self.done) return 0; let n = Math.max(8, Math.round(rows * stride / 8) * 8), y;
      if (up > 0 && (turn ^= 1)) { n = Math.min(n, up); up -= n; y = up; } else if (down < top) { n = Math.min(n, top - down); y = down; down += n; } else { n = Math.min(n, up); up -= n; y = up; }
      ju[12 * 4 + 64 + 12] = y; device.queue.writeBuffer(jobBuffer, 0, jobData, 0, jobBuffer.size);
      if (!groups.has(out)) groups.set(out, kit.group(layouts.swing, [jobBuffer, out, lead]));
      const p = e.beginComputePass(stamps ? { timestampWrites: stamps } : {}); p.setPipeline(pipe); p.setBindGroup(0, groups.get(out)); p.dispatchWorkgroups(top / 8, Math.ceil(n / 8)); p.end(); return n / stride;
    },
    destroy() { jobBuffer.destroy(); lead.destroy(); },
  };
  return self;
}
