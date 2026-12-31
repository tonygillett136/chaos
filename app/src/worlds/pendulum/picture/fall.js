// Falling into the sand: what is shown while the view narrows or widens.
// The sand is not laid afresh every frame. Whole sheets of it are worked out, each for a view of its own half as wide as the last, and the camera sinks past
// them. A sheet's grains stay in their places and grow; at about 1.4 times their size they begin to give way, one at a time, to the smaller grains of the next
// sheet. Every grain on show, large or small, was let go from its own centre and wears its own ending. Sheets are worked out an octave ahead.
// Finished sheets are kept, packed small, so drawing back (or returning) needs no new swings and can be as fast as anyone likes.
// When the view rests, the exact sheet for that view is worked out and takes over grain by grain.
// (One keyframe an octave, worked out ahead: prototypes/zoom. Standard in deep fractal zooms.)
import { N, GRAIN, scaleOf } from '../../../engine/bed/bed.js';
import { createSwings } from './swings.js';
import { depthOf, lengthsIn, viewKey } from './sheet.js';

export const LAYERS = 3, MOST = 2;                           // layers of the bed; sheets shown at once, besides the exact one that takes over at the end
const AHEAD = 1.05, LOST = 2.4, LEAP = .6, DEEPEST = 1e-4;     // octaves: how early to start on the next sheet; how far behind is hopeless; the largest leap in one frame that is still a fall
const TAKE = .5, LET_IN = .3, REST = .12, STRIPS = 20, EDGE = 5, OPEN = .5;        // seconds: the exact sheet takes over; a new sheet is let in; how long without movement is rest. Rows read back to judge depth
const log2 = Math.log2;                                      // EDGE: a sheet is round, and this far from its middle, on the bed, it ends. OPEN: seconds in which the light follows when a new sheet reaches farther

export function createFall(shared) {
  const { kit, device, pipes, layouts } = shared, S = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST;
  let work = null, swings = null, shows = [], over = null, job = null, on = false, was = null, before = null, still = 0, way = 0, serial = 1, rkey = '', tired = '', rules = null, even = { shift: 0, gain: 1 };
  let kept = [], most = 18; const spare = [];                // packed sheets: {rkey, view, shift, gain, buffer}
  const rel = (view, k) => { const s = scaleOf(k); return [(view.x - k.x) / s, (view.y - k.y) / s, scaleOf(view) / s]; }; // a place p on the bed is at p * [2] + [0,1] on the sheet of view k
  const above = (view, k) => log2(scaleOf(k) / scaleOf(view)); // how many octaves larger than usual that sheet's grains are now
  const covers = (view, k) => { const r = rel(view, k); return (EDGE - Math.hypot(r[0], r[1])) / r[2]; }; // how far that sheet reaches about the middle of the view, all round; EDGE fills the picture
  const freeLayer = () => { for (let i = 0; i < LAYERS; i++) if (!shows.some(q => q.layer === i) && over?.layer !== i) return i; return -1; };
  const pass = (e, pipe, group) => { const p = e.beginComputePass(); p.setPipeline(pipe); p.setBindGroup(0, group); p.dispatchWorkgroups(N / 8, N / 8); p.end(); };
  const same = (a, b) => viewKey(a) === viewKey(b);

  /** How deep to press a sheet, and how deep the next one, half as wide, is likely to be pressed: from a few rows of its swings, once this frame has gone in. */
  function judge(e, map, view, then) {
    const strip = N * 4, share = i => .12 + .76 * i / (STRIPS - 1), rb = kit.buffer(STRIPS * strip, GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST); for (let i = 0; i < STRIPS; i++) e.copyBufferToBuffer(map, Math.round(N * share(i)) * strip, rb, i * strip, strip);
    shared.later.push(() => rb.mapAsync(GPUMapMode.READ).then(() => {
      const a = new Uint32Array(rb.getMappedRange()), inner = []; for (let i = 0; i < STRIPS; i++) if (Math.abs(share(i) - .5) < .25) inner.push(...lengthsIn(a.subarray(i * N + N / 4, i * N + N * .75), 7));
      then({ ...depthOf(lengthsIn(a, 7), view), next: depthOf(inner, { w: scaleOf(view) * N * GRAIN / 2 }) }); rb.destroy(); }, () => { }));
  }
  function keep(e, map, view, depth) {
    if (kept.some(q => q.rkey === rkey && same(q.view, view))) return;
    let buffer = spare.pop(); if (!buffer) { if (kept.length < most) buffer = kit.buffer(N * N * 2, S); else { const old = kept.findIndex(q => q.rkey !== rkey); buffer = kept.splice(old >= 0 ? old : Math.max(0, kept.findIndex(q => q.view.w != null)), 1)[0].buffer; } }
    pass(e, pipes.pack, kit.group(layouts.pack, [map, buffer])); kept.push({ rkey, view: { ...view }, ...depth, buffer });
  }
  const unpack = (e, q) => { pass(e, pipes.unpack, kit.group(layouts.pack, [q.buffer, work])); };
  /** A kept sheet between lo and hi octaves coarser than this view, near enough to its middle; the finest or the coarsest of them. */
  const find = (view, lo, hi, finest) => { let best = null; for (const q of kept) { if (q.rkey !== rkey || shows.some(o => same(o.view, q.view))) continue; const a = above(view, q.view); if (a < lo || a > hi) continue; if (finest ? covers(view, q.view) < EDGE - .3 : Math.hypot(...rel(view, q.view).slice(0, 2)) > 1.2) continue; if (!best || (finest ? a < best.a : a > best.a)) best = { a, q }; } return best?.q; };

  function start(e, sheet, view0) {
    const whole = sheet.exact; work = sheet.lend(); if (!swings) { swings = createSwings(shared); if (Math.min(globalThis.screen?.width ?? 999, globalThis.screen?.height ?? 999) < 500) most = 6; }
    on = true; even = { shift: sheet.shift, gain: sheet.gain }; over = null; job = null; still = 0; way = 0; before = { ...view0 }; was = { ...view0 }; shows = [{ view: { ...view0 }, layer: shared.layer, ramp: 1, open: 1, key: 0, shift: sheet.shift, gain: sheet.gain, own: true }]; const first = shows[0]; judge(e, sheet.shownBuffer, view0, d => { first.next = d.next; });
    if (whole) keep(e, sheet.shownBuffer, view0, { shift: sheet.shift, gain: sheet.gain });
  }
  const main = view => shows.reduce((a, b) => Math.abs(above(view, b.view)) < Math.abs(above(view, a.view)) ? b : a);

  /** Where the middle of the view will be once it is this wide, if it goes on as it is going. */
  function ahead(view, w) {
    const wide = v => scaleOf(v), d = wide(view) - wide(before), k = Math.abs(d) < 1e-3 * wide(view) ? 0 : (w - wide(view)) / d, r = EDGE * wide(view), x = (view.x - before.x) * k, y = (view.y - before.y) * k, l = Math.hypot(x, y), m = l > r ? r / l : 1;
    return { x: view.x + x * m, y: view.y + y * m };
  }
  function work_(kind, view) { job = { kind, view, stage: 'swing' }; swings.set(rules, view); }
  /** Lay the sheet in `work` into a free layer; returns what is to be painted. */
  function lay(view, depth) { const layer = freeLayer(); if (layer >= 0) shared.layerFor(layer); return layer < 0 ? null : { view: { ...view }, layer, ramp: 0, open: 0, key: serial++, ...depth }; }

  /** Free the kept sheets: all of them on the whole bed, and close in those finer than this view, so that the way out stays quick. */
  const clear = view => { kept = kept.filter(q => { if (view.w != null && q.rkey === rkey && above(view, q.view) > .5) return true; q.buffer.destroy(); return false; }); for (const b of spare.splice(0)) b.destroy(); };
  const self = {
    clear, swung: 0,                                                // rows of swings worked out, for tests
    get active() { return on; }, get busy() { return on; }, kept: () => kept, even: () => even, shows: () => shows, state: () => ({ job: job && { kind: job.kind, stage: job.stage, w: job.view.w }, over: over?.ramp, way, still }),
    /** May the view be followed this way from here? Only on finished sand, with one sheet, in steps small enough to be a movement. */
    ready: (sheet, from, to, key, alone) => alone && tired !== key && !shared.sudden && sheet.settledOn(from, key) && Math.abs(log2(scaleOf(to) / scaleOf(from))) < LEAP && scaleOf(to) !== scaleOf(from) && Math.hypot(to.x - from.x, to.y - from.y) < 1.5 * scaleOf(from),
    start(e, sheet, view0, r, key) { rules = structuredClone(r); rkey = key; start(e, sheet, view0); },
    /** Give up: hand the best sheet there is back to the ordinary way of working. */
    stop(e, sheet) {
      if (!on) return; on = false; const best = main(was), q = kept.find(k => k.rkey === rkey && same(k.view, best.view)); shared.layer = best.layer; if (!best.own && q) { unpack(e, q); sheet.adopt(e, work, rules, best.view, q); }
      shows = []; over = null; job = null;
    },
    /** One frame of falling. Returns {paint: a sheet to paint from `work`, or null; done: true once at rest; lost: true if it cannot keep up}. */
    step(e, view, sheet, dt, rows, clump, stamps) {
      const goes = !same(view, was), ds = log2(scaleOf(view) / scaleOf(was)); if (goes) { still = 0; if (Math.abs(ds) > 1e-9) way = ds < 0 ? -1 : 1; } else still += dt;
      const slid = goes && Math.abs(ds) < 1e-9; if (goes) { if (Math.abs(log2(scaleOf(view) / scaleOf(before))) > .1) before = { ...was }; }
      const leap = Math.abs(ds) > LEAP; was = { ...view }; for (const q of shows) { q.ramp = Math.min(1, q.ramp + dt / LET_IN); q.open = Math.min(1, Math.max(0, q.open + (q.shut ? -dt : dt) / OPEN)); q.shut = false; }
      if (leap || slid && Math.hypot(...rel(view, main(view).view).slice(0, 2)) > 1.2) return { lost: true };
      let paint = null;
      if (over) { over.ramp = Math.min(1, over.ramp + dt / TAKE); if (over.ramp < 1) return {}; // the exact sheet has taken over
        if (same(over.view, view)) { sheet.adopt(e, work, rules, view, over); shared.layer = over.layer; shows = []; over = null; on = false; return { done: true }; }
        shows = [{ ...over, own: false, open: 1 }]; over = null; }
      // When a sheet leaves and the ones left would not fill the picture, the light draws in first.
      const spared = () => { if (covers(view, shows[1].view) < EDGE - .1 && shows[0].open > 0) { shows[0].shut = true; return false; } shows.shift(); return true; };
      const first = shows[0], last = shows.at(-1), a0 = above(view, first.view), a1 = above(view, last.view), room = () => { // is there room for one more, and which goes?
        if (way > 0) return shows.length < LAYERS; // going up, the coarser one is let in early: it is what fills the corners
        while (shows.length >= MOST) if (above(view, shows[1].view) < Math.min(1, log2(clump)) - .02 || !spared()) return false; return true; };
      if (a1 > LOST || a0 < -.3) return { lost: true };
      if (way > 0) while (shows.length > 1 && above(view, shows.at(-2).view) <= 0) shows.pop();
      if (still > REST) {
        if (job?.kind !== 'rest') {
          const here = shows.find(q => same(q.view, view)), q = here && !here.own && kept.find(k => k.rkey === rkey && same(k.view, view));
          if (here?.own) { if (shows.length === 1) { on = false; shared.layer = here.layer; shows = []; return { done: true }; } work_('rest', { ...view }); }
          else if (q) { unpack(e, q); over = { ...here, ramp: 0 }; job = null; return {}; }
          else work_('rest', { ...view });
        }
      } else if (goes && job?.kind === 'rest') job = null;
      else if (goes && way < 0) {
        if (job?.kind === 'out') job = null;
        if (!job && a1 > -AHEAD) { const s = scaleOf(last.view) / 2, w = s * N * GRAIN; if (w > DEEPEST * .7) { const c = find(view, a1 - 3, a1 - .5, false); if (c) { if (room()) { unpack(e, c); paint = lay(c.view, c); if (paint) shows.push(paint); return { paint }; } } else work_('in', { ...ahead(view, s), w }); } }
      } else if (goes && a0 < 1.3) {
        const c = find(view, a0 + .4, a0 + 4, true); if (c) { if (job) job = null; if (room()) { unpack(e, c); paint = lay(c.view, c); if (paint) { paint.ramp = 1; first.ramp = 1; shows.unshift(paint); } return { paint }; } }
        else if (job?.kind !== 'out' && first.view.w != null) { const fast = Math.min(2, Math.max(0, Math.round(ds / Math.max(dt, 1e-3) * .4 - .7))), w = scaleOf(first.view) * 2 ** (1 + fast) * N * GRAIN; work_('out', w > 7 ? { x: 0, y: 0, w: null } : { ...ahead(view, w / N / GRAIN), w }); }
      }
      // The path has turned: a sheet begun for where the view was going would lie to one side of it.
      if (job?.kind === 'in' && job.stage === 'swing' && goes && a1 < .6) { const s = scaleOf(job.view), c = ahead(view, s); if (Math.hypot(c.x - job.view.x, c.y - job.view.y) > 1.2 * s) work_('in', { ...c, w: job.view.w }); }
      if (!job) return {};
      if (job.stage === 'swing') {
        if (swings.failed) { tired = rkey; return { lost: true, failed: swings.failed }; }
        const n = swings.run(e, work, rows, stamps), swung = n > 0; self.swung += n; if (!swings.done || swings.missing) return { swung };
        const mine = job; job.stage = 'judge'; judge(e, work, job.view, d => { mine.depth = d; mine.stage = 'ready'; });
        return {};
      }
      if (job.stage !== 'ready') return {};
      if (job.kind === 'rest') { paint = lay(job.view, job.depth); if (!paint) { spared(); return {}; } keep(e, work, job.view, job.depth); over = paint; job = null; return { paint }; }
      if (!room()) return {}; paint = lay(job.view, job.depth); if (!paint) return {}; keep(e, work, job.view, job.depth); job.kind === 'in' ? shows.push(paint) : (paint.ramp = 1, shows.unshift(paint)); job = null; return { paint };
    },
    /** How many octaves larger than usual the finest grains are: at 0 or below the fall is keeping up. */
    behind: view => on && !over ? above(view, shows.at(-1).view) : 0, get work() { return work; },
    /** For the shaders: each sheet's place, how much it is let in, its layer, its grains' size in octaves, and its own number. */
    write(U, at, view, dt) {
      // the depth all sheets are read from: between those of the two nearest their natural size
      let i = shows.findIndex(q => above(view, q.view) <= 0); if (i < 0) i = shows.length; const a = shows[Math.max(0, i - 1)], b = shows[i] ?? { view: { w: scaleOf(a.view) * N * GRAIN / 2 }, ramp: 1, ...(a.next ?? a) }, x = above(view, a.view), y = above(view, b.view), f = a === b ? 1 : Math.min(1.6, Math.max(0, x / (x - y))), to = { shift: a.shift + (b.shift - a.shift) * f, gain: a.gain + (b.gain - a.gain) * f };
      if (over) { to.shift += (over.shift - to.shift) * over.ramp; to.gain += (over.gain - to.gain) * over.ramp; } const k = 1 - Math.exp(-dt / (over ? .06 : .08)); even.shift += (to.shift - even.shift) * k; even.gain += (to.gain - even.gain) * k;
      const level = (q, j) => U.set([even.gain / q.gain, (q.shift - even.shift) * even.gain, 0, 0], at.late + 4 * j); shows.forEach(level); if (over) level(over, 3);
      shows.forEach((q, i) => { U.set([...rel(view, q.view), q.ramp], at.lat + 4 * i); U.set([q.layer, above(view, q.view), q.key, q.open], at.latk + 4 * i); });
      if (over) { U.set([...rel(view, over.view), over.ramp], at.lat + 12); U.set([over.layer, above(view, over.view), over.key, over.ramp], at.latk + 12); } else { U.set([0, 0, 1, 0], at.lat + 12); U.set([0, 0, 0, 0], at.latk + 12); }
      return shows.indexOf(main(view));
    },
    /** The views whose grains are on show, by the numbers the shaders use. */
    views: () => { const v = shows.map(q => q.view); if (over) v[3] = over.view; return v; }, main: view => main(view).view,
    destroy() { swings?.destroy(); for (const q of kept) q.buffer.destroy(); },
  };
  return self;
}
