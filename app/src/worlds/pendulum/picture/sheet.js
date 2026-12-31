// One sheet of sand and the work of keeping its map true: which ending belongs to each grain.
// While rules or view move, a coarse map (one swing for 4 by 4 grains) is redone every few frames; once they rest, every grain gets its own swing.
// The sand that is shown turns towards the newest map grain by grain, so nothing flickers and no colours mix.
import { N, GRAIN, scaleOf } from '../../../engine/bed/bed.js';
import { rulesKey } from '../model/physics.js';
import { COARSE } from './wgsl/swing.js';
import { createSwings, isDeep } from './swings.js';

export const TURN_TIME = .2;                                // seconds for about two thirds of the grains to turn; 10 to 90% takes 0.44 s
const Q = N / COARSE;
export const viewKey = v => `${v.x},${v.y},${v.w}`;

/** How deep to press the ground for a stretch of sand whose swings have these lengths (as logs): so that it keeps its depth however close we look. */
export function depthOf(v, view) {
  if (!view.w || view.w > 9.8 || v.length < 50) return { shift: 0, gain: 1 };
  v.sort((a, b) => a - b); const q = f => v[Math.floor(f * (v.length - 1))], k = Math.min(1, Math.max(0, Math.log(9.8 / view.w) / Math.log(4))), wide = q(.9) - q(.1), gain = 1 + (Math.min(1.3, Math.max(1, 2.2 / Math.max(wide, .05))) - 1) * k;
  return { gain, shift: (q(.5) - 1.3 - .4 / gain) * k };
}
export const lengthsIn = (words, every) => { const v = []; for (let i = 0; i < words.length; i += every) if (words[i] & 15) v.push(((words[i] >>> 4) & 65535) / 6553.5 - 2); return v; };

export function createSheet(shared, index) {
  const { kit, device, pipes, layouts } = shared, S = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST, UN = GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST;
  const fine = kit.buffer(N * N * 4, S), shown = [kit.buffer(N * N * 4, S), kit.buffer(N * N * 4, S)], coarse = [kit.buffer(Q * Q * 4, S), kit.buffer(Q * Q * 4, S)];
  const turnBuffer = kit.buffer(48, UN), turnData = new Float32Array(12), swings = createSwings(shared);
  const turnGroups = shown.map((_, a) => coarse.map(c => kit.group(layouts.turn, [turnBuffer, shown[a], fine, c, shown[1 - a]])));

  let want = null, job = null;                               // job: {rules, view, key, stage:'coarse'|'fine', into}
  let goal = null;                                           // the newest finished map: {key, view, coarse:index, fine: some grains have their own swing, full: all have}
  let face = 0, faceView = null, quiet = 0, since = 0, unsettled = false, seed = 1, spare = 0;
  const kindOf = w => w && w.rkey + '|' + isDeep(w.view);     // what may fail: these rules, near or deep
  const self = {
    ready: 0, shift: 0, gain: 1, toShift: 0, toGain: 1, index, rowsDone: 0, restarts: 0,
    failed: '',                                              // the rules whose map could not be made
    get exact() { return !!goal?.full && !unsettled && job === null && goal.key === want?.key; },
    get shownBuffer() { return shown[face]; }, buffers: { fine, coarse, shown }, get face() { return face; },
    request(rules, view) { const key = rulesKey(rules) + '|' + viewKey(view); if (want?.key !== key) { want = { rules: structuredClone(rules), view: { ...view }, key, rkey: rulesKey(rules) }; if (job?.stage === 'fine') job = null; } },
    /** Take over another sheet's map as it stands. */
    copyFrom(other, e) {
      const o = other.inside(); e.copyBufferToBuffer(other.shownBuffer, 0, shown[face], 0, N * N * 4); faceView = o.faceView && { ...o.faceView }; self.ready = other.ready; self.shift = other.shift; self.gain = other.gain; self.toShift = other.toShift; self.toGain = other.toGain;
      if (o.goal?.full && o.want.key === want?.key && !o.job) { e.copyBufferToBuffer(other.buffers.fine, 0, fine, 0, N * N * 4); e.copyBufferToBuffer(other.buffers.coarse[o.goal.coarse], 0, coarse[0], 0, Q * Q * 4); goal = { ...o.goal, coarse: 0 }; }
    },
    /** Is the sand shown laid for just this view, and has it had time to turn to these rules? It may still be coarse. */
    settledOn: (view, key) => !!goal && !!faceView && goal.rkey === key && viewKey(faceView) === viewKey(view) && (self.exact || since > .8),
    /** The place for a finished map, lent out while the view moves; the map in it is worked out again if it is wanted. */
    lend() { if (goal) goal.fine = goal.full = false; job = null; return fine; },
    inside: () => ({ goal, want, job, faceView }),

    /** One helping of swings, at most `rows` rows of the full map. Returns how many rows were set going. */
    swing(e, rows, stamps) {
      if (job && swings.failed) { self.failed = kindOf(want); job = null; if (goal?.rkey !== want.rkey) { goal = faceView = null; self.ready = 0; unsettled = false; for (const b of shown) e.clearBuffer(b); self.cleared = true; } return 0; } // the old map would be false now, so it goes
      if (self.failed) { if (self.failed === kindOf(want)) return 0; self.failed = ''; }
      if (!job && want && goal?.key !== want.key) begin('coarse'); else if (!job && goal && !goal.full) begin('fine', e);
      if (!job) return 0; const n = swings.run(e, job.stage === 'fine' ? fine : coarse[job.into], rows, stamps); if (!n) return 0;
      self.rowsDone += n; if (swings.done) finish(); else if (job.stage === 'fine') goal.fine = true; return n;
    },
    /** Take over a finished map of another view, as the sand that is shown. */
    adopt(e, map, rules, view, { shift, gain }) {
      for (const b of [shown[face], fine]) if (b !== map) e.copyBufferToBuffer(map, 0, b, 0, N * N * 4); job = null; faceView = { ...view }; goal = { key: rulesKey(rules) + '|' + viewKey(view), rkey: rulesKey(rules), view: { ...view }, coarse: goal?.coarse ?? 0, fine: true, full: true };
      want = { rules: structuredClone(rules), view: { ...view }, key: goal.key, rkey: rulesKey(rules) }; unsettled = false; quiet = spare = 0; self.shift = self.toShift = shift; self.gain = self.toGain = gain;
    },
    /** Move the shown sand towards the newest map. Returns true if the sheet must be painted again. */
    turn(e, view, dt, stamps) {
      if (!goal) return false; quiet += dt; since += dt;
      const moved = !faceView || viewKey(faceView) !== viewKey(view); if (!moved && !unsettled) { spare = 0; return false; }
      const last = (quiet > 1.2 || shared.sudden) && goal.full && !job && goal.key === want.key, map = v => { if (!v) return [1, 0, 0, 0]; const s = scaleOf(v), r = scaleOf(view) / s; return [r, (view.x - v.x) / (s * GRAIN), (view.y - v.y) / (s * GRAIN), 1]; };
      const k = last || shared.sudden ? 1 : 1 - Math.exp(-(dt + spare) / TURN_TIME); spare = 0;
      turnData.set([...map(faceView), ...map(goal.view), k, k, seed++ % 60000, goal.fine ? 1 : 0]); device.queue.writeBuffer(turnBuffer, 0, turnData);
      const p = e.beginComputePass(stamps ? { timestampWrites: stamps } : {}); p.setPipeline(pipes.turn); p.setBindGroup(0, turnGroups[face][goal.coarse]); p.dispatchWorkgroups(N / 8, N / 8); p.end();
      face = 1 - face; faceView = { ...view }; if (last) unsettled = false;
      const z = last ? 1 : k; self.shift += (self.toShift - self.shift) * z; self.gain += (self.toGain - self.gain) * z; return true;
    },
    stir() { unsettled = true; spare = 0; },
    wait(dt) { spare += dt; quiet += dt; since += dt; },
    get begun() { return !!goal; }, get unsettled() { return unsettled; }, get busy() { return !!want && self.failed !== kindOf(want) && (!!job || !goal || goal.key !== want.key || !goal.full); }, get stage() { return job?.stage ?? null; }, get missing() { return !!job && swings.missing; },
    destroy() { swings.destroy(); for (const b of [fine, ...shown, ...coarse, turnBuffer]) b.destroy(); },
  };

  function begin(stage, e) {
    job = { ...want, stage, into: goal ? 1 - goal.coarse : 0 }; self.restarts++; swings.set(job.rules, job.view, stage === 'fine' ? 1 : COARSE);
    if (stage === 'fine') { e.clearBuffer(fine); goal.fine = goal.full = false; }
  }
  function finish() {
    if (job.stage === 'coarse') { if (goal?.rkey !== job.rkey) since = 0; goal = { key: job.key, rkey: job.rkey, view: job.view, coarse: job.into, fine: false, full: false }; shared.measure?.(self, coarse[job.into], job.view); } else goal.fine = goal.full = true;
    job = null; quiet = 0; unsettled = true;
  }
  return self;
}
