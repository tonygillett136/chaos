// World 1's picture: a bed of coloured sand, one low lamp, and the bobs above it. See CONTRACT.md for how the other parts use it.
// Order of a frame: a helping of new map, the sand turning towards it, furrows and handfuls, the height of the ground, the scene, finish. Every frame is drawn afresh: nothing is kept from the last one, so nothing can smear.
import { N, GRAIN, HALF, LAID, scaleOf, toBed, centre } from '../../../engine/bed/bed.js';
import { PIGMENTS, BARE, NO_MAGNET, STILL_MOVING, TIME_RAMP, toLinear, slotOf, shapePoints } from './pigments.js';
import { MAX_BLEND, MIN_BLEND, FADE_BLEND } from '../../../engine/gpu/gpu.js';
import { createDevice } from '../../../engine/gpu/device.js';
import { COMMON, FULLSCREEN, TONE } from './wgsl/common.js';
import { GROUND, HEIGHT, still } from './wgsl/ground.js';
import { SCENE, TOUCH, GRAINS } from './wgsl/scene.js';
import { swingShader } from './wgsl/swing.js';
import * as SHEET from './wgsl/sheet.js';
import { createSheet, depthOf, lengthsIn } from './sheet.js';
import { createFall, LAYERS } from './fall.js';
import { createMarks } from './marks.js';
import { createTiers, sizeFor } from '../../../engine/gpu/tiers.js';
import { createTiming } from '../../../engine/gpu/timing.js';
import { createFinish } from '../../../engine/gpu/finish.js';
import { shortList } from '../../../engine/gpu/keep.js';
import { rulesKey } from '../model/physics.js';

export { PictureError } from '../../../engine/gpu/gpu.js';
const WHOLE = { x: 0, y: 0, w: null }, MIPS = 6, FIELD = 2048, LOW = 64, MOST_PIXELS = 3.7e6, UNTIMED = 2.3e6, BOBS = 8;
/** The approved look (look3), number for number; and the look in use, which only rounds the hills off and breaks up the curved bands in the far sand. */
export const LOOKS = {
  approved: { lamp: 14, turn: 132, fall: .6, ambient: .5, exposure: .72, focus: 2.2, blur: 7, relief: 1.9, cap: -.075, dome: .05, width: .05, shoulder: .02, hollow: 7, far: 1.05, bounce: 0, scatter: 0, clump: 0, level: 0, baked: 1, follow: true },
  current: { lamp: 14, turn: 132, fall: .6, ambient: .5, exposure: .72, focus: 2.2, blur: 8, relief: 1.9, cap: -.075, dome: .05, width: .07, shoulder: .035, hollow: 7, far: 1.05, bounce: 0, scatter: 1, clump: 1440, level: 1, baked: 0, follow: false },
};
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const bobHeight = (bx, by) => .33 + Math.min(bx * bx + by * by, 40) / 14;

/** gpu: the device to draw on, as engine/gpu/device.js gives it; without one the picture opens and keeps its own (for tests and stills). A lost device: furnish(null), then furnish(the new one).
 *  onFail(where, error): 'map', the swings of these rules cannot be worked out, and the sand is bare; 'draw', the graphics chip keeps refusing. Said once for each cause. */
export async function createPicture(canvas, { gpu: given = null, onLost, onFail, look = 'current', scale = null, mostPixels = MOST_PIXELS } = {}) {
  const errors = given?.errors ?? shortList(), said = new Set(), fail = (where, error, once = where) => { if (gone || said.has(once)) return; said.add(once); errors.push(`${where}: ${error?.message ?? error}`); onFail?.(where, error); }, L = { ...LOOKS[look] };
  // what we have been told; kept outside the device so that a lost device can be rebuilt from it
  const told = { rules: null, held: null, wipe: 0, view: { ...WHOLE }, map: { show: 'drops', by: 'winner', merge: null }, cam: { eye: [0, 1.25, -1.47], tx: 0, tz: .15, lens: 1.75 }, paths: null };
  let gpu = null, scope = null, gone = false, losses = 0, frozen = false; const tiers = createTiers();
  const lateShare = () => { const g = stats.gaps.slice(-90); return g.length ? g.filter(q => q > 21 && q < 250).length / g.length : 0; };
  const stats = { gpu: null, map: null, sand: null, gaps: [], size: [0, 0], shrink: 1, frames: 0, get lost() { return losses; }, errors, rows: 16 };

  async function furnish(next) {
    if (!next) { if (gone) return; gpu = scope = null; losses++; return; }
    const kit = scope = next.scope(); try { const made = await build(next, kit); if (scope === kit && kit.open) gpu = made; else kit.free(); } catch (e) { kit.free(); throw e; }
  }
  async function build({ device, timed, format, context }, kit) {
    const TB = GPUTextureUsage, BU = GPUBufferUsage;
    const layouts = {
      swing: kit.layout(['uniform', 'write', 'read'], 'compute'), turn: kit.layout(['uniform', 'read', 'read', 'read', 'write'], 'compute'),
      paint: kit.layout(['uniform', 'read', 'store:rgba16float', 'moving'], 'compute'), smoothX: kit.layout(['store:r32float', 'exact'], 'compute'), smoothY: kit.layout(['store:rgba16float', 'exact', 'exact'], 'compute'), shrink: kit.layout(['store:rgba16float', 'exact'], 'compute'),
      pack: kit.layout(['read', 'write'], 'compute'), form: kit.layout(['uniform', 'moving']), base: kit.layout(['uniform', 'moving', 'read']), mark: kit.layout(['uniform', 'moving', 'read']), none: kit.layout([]),
      height: kit.layout(['uniform', 'sampler', ...Array(11).fill('flat'), 'moving']), ground: kit.layout(['uniform', 'sampler', ...Array(11).fill('flat')], 'all'), grains: kit.layout(['uniform', 'write'], 'compute'),
      scene: kit.layout(['flat', 'flat', 'uint'], 'all'), press: kit.layout(['uniform']),
    };
    const quad = (bytes, ...attributes) => ({ strip: true, buffers: [{ arrayStride: bytes, stepMode: 'instance', attributes: attributes.map(([format, offset], shaderLocation) => ({ shaderLocation, offset, format })) }] });
    const four = quad(16, ['float32x4', 0]), sceneCode = COMMON + FULLSCREEN + TONE + GROUND + SCENE, groundLayouts = [layouts.ground, layouts.scene], pipes = {}, swings = new Map();
    const swingPipe = (magnets, deep) => { const k = magnets + '|' + deep; if (!swings.has(k)) { const go = () => kit.compute('swing ' + k, swingShader({ magnets, deep }), [layouts.swing]), p = go().catch(() => new Promise(r => setTimeout(r, 300)).then(go)); swings.set(k, p); p.catch(e => { swings.delete(k); fail('map', e, 'map ' + k); }); } return swings.get(k); }; // tried twice; forgotten if it fails, so that the same rules may be tried again later
    const finish = createFinish(kit, format), make = { // compiled side by side
      turn: kit.compute('turn', SHEET.TURN, [layouts.turn]), paint: kit.compute('paint', SHEET.PAINT, [layouts.paint]), smoothX: kit.compute('smooth x', SHEET.SMOOTH_X, [layouts.smoothX]), smoothY: kit.compute('smooth y', SHEET.SMOOTH_Y, [layouts.smoothY]), shrink: kit.compute('shrink', SHEET.SHRINK, [layouts.shrink]), pack: kit.compute('pack', SHEET.PACK, [layouts.pack]), unpack: kit.compute('unpack', SHEET.UNPACK, [layouts.pack]),
      form: kit.render('form', SHEET.FORM, [layouts.form], ['rgba16float']), mark: kit.render('mark', SHEET.MARK, [layouts.mark], [{ format: 'r16float', blend: MIN_BLEND }], { strip: true }),
      fillBase: kit.render('fill base', SHEET.FILL_BASE, [layouts.base], ['rgba8unorm']), fillPatch: kit.render('fill patch', SHEET.FILL_PATCH, [], [{ format: 'rgba8unorm', blend: MAX_BLEND }], four), kept: kit.render('kept', SHEET.KEPT, [], ['r8uint'], four),
      furrow: kit.render('furrow', SHEET.FURROW, [], [{ format: 'r16float', blend: MAX_BLEND }], quad(20, ['float32x4', 0], ['float32', 16])), fade: kit.render('fade', SHEET.FADE, [], [{ format: 'r16float', blend: FADE_BLEND }]),
      height: kit.render('height', COMMON + FULLSCREEN + GROUND + HEIGHT, [layouts.height], ['r16float']), low: kit.render('low height', COMMON + FULLSCREEN + GROUND + HEIGHT, [layouts.height], ['r32float']),
      scene: kit.render('scene', sceneCode, groundLayouts, ['rgba16float']), sceneStill: kit.render('scene, still', still(sceneCode), groundLayouts, ['rgba16float']), touch: kit.render('touch', sceneCode + TOUCH, [...groundLayouts, layouts.press], ['rgba32float'], { entry: 'touch' }),
    };
    swingPipe(told.rules?.magnets.length ?? 3, false); swingPipe(told.rules?.magnets.length ?? 3, true);
    await Promise.all(Object.entries(make).map(async ([k, p]) => { pipes[k] = await p; })); await finish.ready;

    // ---------- things that last as long as the device
    const U = new Float32Array(4 * (16 + 5 + 9 + 16 + 28 + 1 + 14)), at = { pig: 0, ramp: 64, view: 84, cam: 88, tgt: 92, lamp: 96, misc: 100, hill: 104, tune: 108, ring: 112, wipe: 116, bob: 120, kind: 152, sheet: 184, eyes: 296, lat: 300, latk: 316, lats: 332, late: 336, rest: 352 };
    const uniform = kit.buffer(U.byteLength, BU.UNIFORM | BU.COPY_DST), smooth = device.createSampler({ magFilter: 'linear', minFilter: 'linear', mipmapFilter: 'linear' });
    PIGMENTS.forEach((p, i) => U.set(toLinear(p.lch), at.pig + 4 * i)); [NO_MAGNET, ...STILL_MOVING, BARE].forEach((c, i) => U.set(toLinear(c), at.pig + 48 + 4 * i)); TIME_RAMP.forEach((c, i) => U.set(toLinear(c), at.ramp + 4 * i));
    const which = kit.buffer(256 * 4, BU.UNIFORM | BU.COPY_DST); { const w = new Uint32Array(64 * 4); [[0, FIELD], [1, FIELD], [0, LOW], [1, LOW]].forEach((v, i) => w.set(v, 64 * i)); device.queue.writeBuffer(which, 0, w); }
    const whichPart = { buffer: which, size: 16 }, pointBuffer = kit.buffer(12 * 32 * 8, BU.STORAGE | BU.COPY_DST); device.queue.writeBuffer(pointBuffer, 0, new Float32Array(PIGMENTS.flatMap((_, i) => shapePoints(i).flat())));
    const RT = TB.RENDER_ATTACHMENT | TB.TEXTURE_BINDING, ST = TB.STORAGE_BINDING | TB.TEXTURE_BINDING, CP = TB.COPY_SRC | TB.COPY_DST;
    const raw = kit.texture(N, N, 'rgba16float', ST), mid = kit.texture(N, N, 'r32float', ST), kept = kit.texture(N, N, 'r8uint', RT);
    const shared = { kit, device, pipes, layouts, swingPipe, sudden: false, later: [], layer: 0, measure, truths: told.truths ?? new Map() }, marks = createMarks(shared), fall = createFall(shared), sheets = [createSheet(shared, 0)]; shared.layerFor = i => { if (!beds[i]) { beds[i] = bedLayer(); regroup(); } }; if (told.paths) marks.adopt(told.paths); told.paths = marks.paths(); told.truths = shared.truths;
    let G = null;                                            // the groups
    // The bed: a layer for the sheet at rest; one more while a sheet is held; up to three while the view moves. What else a sheet has, it has for itself. Absent layers are one blank pixel.
    const beds = Array(LAYERS).fill(null), each = [null, null], blank = kit.texture(1, 1, 'rgba8unorm', ST), one = (w, f, u, mips = 1) => kit.texture(w, w, f, u | CP, { mips });
    const bedLayer = () => { const texture = one(N, 'rgba16float', ST, MIPS), v = m => texture.createView({ baseMipLevel: m, mipLevelCount: 1 }); return { texture, smoothY: kit.group(layouts.smoothY, [v(0), raw.createView(), mid.createView()]), shrink: Array.from({ length: MIPS - 1 }, (_, m) => kit.group(layouts.shrink, [v(m + 1), v(m)])) }; };
    const layerOf = i => i ? (shared.layer === 1 ? 0 : 1) : shared.layer, KINDS = ['groove', 'fill', 'form', 'mark'];
    const things = () => { const t = { groove: one(FIELD, 'r16float', RT), mark: one(FIELD, 'r16float', RT), form: one(512, 'rgba16float', RT), fill: one(256, 'rgba8unorm', RT), height: one(FIELD, 'r16float', RT) }; return { textures: Object.values(t), ...Object.fromEntries(Object.entries(t).map(([k, x]) => [k, x.createView()])) }; };
    function regroup() {
      const none = blank.createView(), ground = [uniform, smooth, ...beds.map(b => b?.texture.createView() ?? none), ...KINDS.flatMap(k => each.map(t => t?.[k] ?? none))];
      G = { ...G, still: beds.map(b => b && kit.group(layouts.ground, [uniform, smooth, b.texture.createView(), none, none, ...ground.slice(5)])), ground: kit.group(layouts.ground, ground), height: kit.group(layouts.height, [...ground, whichPart]), scene: kit.group(layouts.scene, [...each.map(t => t?.height ?? none), kept.createView()]), each };
    }
    /** A second sheet comes (it starts as a copy of the first) or goes. */
    function second(come, e) {
      if (come) { each[1] = things(); shared.layerFor(layerOf(1)); for (let m = 0; m < MIPS; m++) e.copyTextureToTexture({ texture: beds[layerOf(0)].texture, mipLevel: m }, { texture: beds[layerOf(1)].texture, mipLevel: m }, [N >> m, N >> m]); regroup(); }
      else { const old = each[1]; each[1] = null; regroup(); trim(); old.textures.forEach(t => t.destroy()); }
    }
    /** Let go of the layers that only a moving view needs. */
    function trim() { const keep = [layerOf(0), each[1] ? layerOf(1) : -1]; let any = false; beds.forEach((b, i) => { if (b && !keep.includes(i)) { b.texture.destroy(); beds[i] = null; any = true; } }); if (any) regroup(); }
    G = { form: kit.group(layouts.form, [uniform, whichPart]), mark: kit.group(layouts.mark, [uniform, whichPart, pointBuffer]) }; each[0] = things(); beds[0] = bedLayer(); regroup();
    const smoothX = kit.group(layouts.smoothX, [mid.createView(), raw.createView()]), how = kit.buffer(3 * 256, BU.UNIFORM | BU.COPY_DST), paintGroup = b => kit.group(layouts.paint, [uniform, b, raw.createView(), { buffer: how, size: 16 }]), paints = s => s.buffers.shown.map(paintGroup); let fallPaint = null; const bases = s => s.buffers.shown.map(b => kit.group(layouts.base, [uniform, whichPart, b])); sheets[0].paints = paints(sheets[0]); sheets[0].bases = bases(sheets[0]);

    const timing = createTiming(kit, timed, ['picture', 'map', 'sand']);

    // ---------- the length of swings within a zoomed view, so that relief and shade keep their depth however close we look
    async function measure(sheet, buffer, view) {
      if (!view.w || view.w > 9.8) { sheet.toShift = 0; sheet.toGain = 1; return; }
      if (sheet.measuring) return; sheet.measuring = true;
      const rb = kit.buffer(buffer.size, BU.MAP_READ | BU.COPY_DST), e = device.createCommandEncoder(); e.copyBufferToBuffer(buffer, 0, rb, 0, buffer.size); await Promise.resolve(); if (!kit.open) return; // after this frame has gone in
      device.queue.submit([e.finish()]);
      try { await rb.mapAsync(GPUMapMode.READ); } catch { return; } const v = lengthsIn(new Uint32Array(rb.getMappedRange()), 53); rb.destroy(); sheet.measuring = false; if (v.length < 50) return;
      const d = depthOf(v, view); sheet.toGain = d.gain; sheet.toShift = d.shift; sheet.stir();
    }

    // ---------- the low copy of the ground's height, for placing buttons and rings on it
    const lowT = kit.texture(LOW, LOW, 'r32float', RT | TB.COPY_SRC); let lowHeights = null, lowBusy = false, lowDue = true, lowAt = 0;
    function lowCopy(e) {
      const now = performance.now(); if (lowBusy || !lowDue || now - lowAt < 200) return null; lowDue = false; lowBusy = true; lowAt = now;
      const p = e.beginRenderPass({ colorAttachments: [{ view: lowT.createView(), loadOp: 'clear', storeOp: 'store' }] }); p.setPipeline(pipes.low); p.setBindGroup(0, G.height, [512]); p.draw(3); p.end();
      const rb = kit.buffer(LOW * LOW * 4, BU.MAP_READ | BU.COPY_DST); e.copyTextureToBuffer({ texture: lowT }, { buffer: rb, bytesPerRow: LOW * 4 }, [LOW, LOW]);
      return () => rb.mapAsync(GPUMapMode.READ).then(() => { lowHeights = new Float32Array(rb.getMappedRange()).slice(); rb.destroy(); lowBusy = false; }, () => { });
    }
    const groundAt = (x, y) => { // smooth, so that anything following it glides
      if (!lowHeights) return 0; const at = v => Math.min(LOW - 1.001, Math.max(0, (v / (2 * HALF) + .5) * LOW - .5)), u = at(x), v = at(y), i = Math.floor(u), j = Math.floor(v), e = t => t * t * (3 - 2 * t), a = e(u - i), b = e(v - j), h = (p, q) => lowHeights[(j + q) * LOW + i + p];
      return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b;
    };

    // ---------- pressing
    const pressB = kit.buffer(16, BU.UNIFORM | BU.COPY_DST), pressG = kit.group(layouts.press, [pressB]), pressT = kit.texture(1, 1, 'rgba32float', TB.RENDER_ATTACHMENT | TB.COPY_SRC);
    async function touch(across, down) {            // shares of the picture's width and height
      const rb = kit.buffer(256, BU.MAP_READ | BU.COPY_DST), e = device.createCommandEncoder(); device.queue.writeBuffer(pressB, 0, new Float32Array([Math.min(W - 1, across * W), Math.min(Hh - 1, down * Hh), 0, 0]));
      const p = e.beginRenderPass({ colorAttachments: [{ view: pressT.createView(), loadOp: 'clear', storeOp: 'store' }] }); p.setPipeline(pipes.touch); p.setBindGroup(0, G.ground); p.setBindGroup(1, G.scene); p.setBindGroup(2, pressG); p.draw(3); p.end();
      e.copyTextureToBuffer({ texture: pressT }, { buffer: rb, bytesPerRow: 256 }, [1, 1]); device.queue.submit([e.finish()]);
      try { await rb.mapAsync(GPUMapMode.READ); } catch { return null; } const a = [...new Float32Array(rb.getMappedRange(0, 16))]; rb.destroy(); return a[0] < 1e8 ? a : null;
    }

    // ---------- the size of the picture
    let W = 0, Hh = 0, lines = 1440;                       // lines: how fine the picture is once it is on the screen
    function size() {
      const s = sizeFor(canvas.getBoundingClientRect(), { most: timed ? mostPixels : Math.min(mostPixels, UNTIMED), tier: tiers.scale, scale }), w = s.width, h = s.height; lines = s.lines;
      if (w === W && h === Hh) return false; W = canvas.width = w; Hh = canvas.height = h; stats.size = [w, h]; finish.resize(w, h);
      return true;
    }

    // ---------- bobs: who is shown, in what metal, and where they were a frame ago
    let known = new Map(), count = 0, first = true;
    function bobs(runs, view, dt) {
      const next = new Map(), s = scaleOf(view), list = [...runs].sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0)).slice(0, BOBS).map(r => {
        const id = r.path?.length ? r.path : r, f = r.still || r.rest ? 1 : Math.min(1, r.frac ?? 1), x = r.p[0] + (r.s[0] - r.p[0]) * f, y = r.p[1] + (r.s[1] - r.p[1]) * f, bx = (x - view.x) / s, by = (y - view.y) / s, tag = r.start?.tag;
        let k = known.get(id); if (!k) { let near = null; for (const o of known.values()) if (Math.hypot(o.at[0] - bx, o.at[2] - by) < .02 && !next.has(o.id)) near = o; k = { metal: tag === 'brass' ? 1 : tag === 'steel' ? 0 : near ? near.metal : count++ & 1, seen: r.a !== undefined ? 1 : near ? near.seen : first ? 1 : 0, at: near?.at ?? [bx, bobHeight(bx, by), by] }; }
        k.seen = Math.min(1, k.seen + dt * 2.5); const a = r.a ?? k.seen * k.seen * (3 - 2 * k.seen), out = Math.min(1, Math.max(0, 6 - Math.hypot(bx, by))); next.set(id, { ...k, id, at: [bx, bobHeight(bx, by), by] }); return { at: [bx, bobHeight(bx, by), by], a: a * out, metal: k.metal + (r.held && told.held ? 2 : 0) };
      }).filter(b => b.a > 0);
      known = next; first = false; return list;
    }

    // ---------- one frame
    let viewWas = null, idle = 0, fallKey = '', fallLooks = ''; const coats = [];
    let heldMarks = null, clock = performance.now(), age = told.age ?? 0, beat = 0, fillNow = 0, dirty = true, statics = ['', ''], fillsDue = true, heldKey = null, layerKey = '';
    const settings = i => { const m = (i && told.heldMap) || told.map, merged = m.merge?.length === 2 ? [slotOf(m.merge[0]), slotOf(m.merge[1])] : [-1, -1]; const rules = i ? told.held : told.rules, s = sheets[i], v = told.view, n = rules.magnets.length;
      for (let j = 0; j < 12; j++) { const g = rules.magnets[j]; U.set(g ? [...toBed(g.x, g.y, v), Math.sign(g.q) * Math.min(2.2, Math.max(.35, Math.abs(g.q))), slotOf(g.id)] : [0, 0, 0, 0], at.sheet + 56 * i + 4 * j); }
      U.set([n, s.failed ? -1 : s.ready, m.by === 'time' ? 1 : 0, n <= 3 ? 1 : Math.max(.35, 1 - (n - 3) * .1), ...merged, s.shift, s.gain], at.sheet + 56 * i + 48); };
    function coat(e, group, sheet, slot, { shift, gain }, layer, last) { // colour and height of every grain, into a layer of the bed
      const d = new ArrayBuffer(16); new Uint32Array(d)[0] = sheet; new Float32Array(d).set([shift, gain], 1); device.queue.writeBuffer(how, 256 * slot, d);
      const pass = (p, g, n, o = [], st) => { const q = e.beginComputePass(st ? { timestampWrites: st } : {}); q.setPipeline(p); q.setBindGroup(0, g, o); q.dispatchWorkgroups(Math.ceil(n / 8), Math.ceil(n / 8)); q.end(); }, Y = beds[layer];
      pass(pipes.paint, group, N, [256 * slot]); pass(pipes.smoothX, smoothX, N); pass(pipes.smoothY, Y.smoothY, N); for (let m = 1; m < MIPS; m++) pass(pipes.shrink, Y.shrink[m - 1], N >> m, undefined, m === MIPS - 1 ? last : undefined);
    }
    const paint = (e, i, last) => coat(e, sheets[i].paints[sheets[i].face], i, i, sheets[i], layerOf(i), last);
    const draw = (e, views, pipe, groups, st, offsets = []) => { const p = e.beginRenderPass({ colorAttachments: views.map(view => ({ view, loadOp: 'clear', storeOp: 'store' })), ...(st ? { timestampWrites: st } : {}) }); p.setPipeline(pipe); groups.forEach((g, i) => p.setBindGroup(i, g, offsets)); p.draw(3); p.end(); };

    // as high as any hill stands, and a little over
    const summit = () => .03 + L.relief * Math.max(...[told.rules, told.held].map(r => r ? L.cap + .115 + L.dome * Math.min(2.2, Math.max(0, ...r.magnets.map(m => m.q))) : 0));
    const seen = () => { const c = told.cam, narrow = Math.min(1, W / Hh / 1.25), tgt = [c.tx, -.02, c.tz]; return { narrow, lens: c.lens * narrow, eye: c.eye, tgt, far: Math.hypot(...sub(tgt, c.eye)) }; };
    // How many grains one may stand for: as many as it takes to be seen, whatever the window's shape and wherever the camera stands
    const clump = () => { const { narrow, lens, far } = seen(), wide = GRAIN * lens * lines / 2 / far, least = 2.1 * Math.sqrt(Math.max(1, (globalThis.devicePixelRatio || 1) / 2)); return L.clump ? Math.max(1, L.clump / (lines * narrow), least / wide) : 1; };

    function frame({ runs = [], patches = [], fill = 0, slump = 1, ring = null, dt = 1 / 60 } = {}) {
      if (!told.rules) return;
      shared.follow = L.follow; const now = performance.now(), gap = now - clock; clock = now; const real = shared.sudden ? 1 / 60 : Math.min(.05, gap / 1000); stats.frames++; if (stats.gaps.length > 6000) stats.gaps.splice(0, 3000); stats.gaps.push(gap);
      size(); const view = told.view, e = device.createCommandEncoder(); timing.begin(); beat++;
      // the held sheet comes and goes
      const wanted = told.held ? 1 : 0; if (wanted && sheets.length < 2) { sheets.push(createSheet(shared, 1)); sheets[1].paints = paints(sheets[1]); sheets[1].bases = bases(sheets[1]); second(true, e); heldMarks ??= createMarks(shared); heldMarks.adopt(marks.copy()); sheets[1].request(told.held, view); sheets[1].copyFrom(sheets[0], e); statics[1] = ''; dirty = true; }
      if (!wanted && sheets.length > 1) { const s = sheets.pop(); device.queue.onSubmittedWorkDone().then(() => s.destroy()); second(false); dirty = true; }
      // the view on the move: followed by fall.js while it can, and in the ordinary way when it cannot
      const key = rulesKey(told.rules), looks = JSON.stringify([told.map.by, told.map.merge]), from = viewWas; viewWas = view;
      if (fall.active && (key !== fallKey || looks !== fallLooks || wanted || shared.sudden)) fall.stop(e, sheets[0]);
      if (!fall.active && from && !L.baked && fall.ready(sheets[0], from, view, key, sheets.length === 1 && !wanted)) { fallKey = key; fallLooks = looks; fall.start(e, sheets[0], from, told.rules, key); }
      let coated = false; if (fall.active) {
        const did = fall.step(e, view, sheets[0], real, stats.rows, clump(), timing.stamp('map', true, true)); if (!did.swung) timing.drop('map');
        if (did.failed) fail('map', did.failed); if (did.lost) fall.stop(e, sheets[0]); else if (did.paint) { coated = true; fallPaint ??= paintGroup(fall.work); idle = 0; }
        if (coated) coats.push(did.paint);
      }
      const falling = fall.active; idle = falling ? 0 : idle + real; if (idle > 10 && beat % 64 === 0) { trim(); fall.clear(view); } if (!falling) sheets[0].request(told.rules, view); if (wanted) sheets[1].request(told.held, view);
      for (const s of sheets) if (s.begun && s.ready < 1) { s.ready = Math.min(1, s.ready + (shared.sudden ? 1 : 1.2 * real)); dirty = true; }
      // background: one kind of work a frame. The sand turns every frame while the view moves, every other frame while rules change, every third while it refines (and then not in the same frame as the map).
      const painted = []; if (!falling) sheets.forEach((s, i) => {
        const moved = s.viewWas !== view.x + '|' + view.y + '|' + view.w; s.viewWas = view.x + '|' + view.y + '|' + view.w; const every = moved || shared.sudden ? 1 : s.stage === 'fine' ? 3 : 2, mine = (beat + i) % every === 0;
        let did = false; if (mine || !s.busy) did = s.turn(e, view, real, i === 0 ? timing.stamp('sand', true, false) : undefined); else s.wait(real); if (!did && i === 0) timing.drop('sand');
        const m = (i && told.heldMap) || told.map, key = JSON.stringify([m.by, m.merge, (i ? told.held : told.rules).magnets, L.cap, L.dome, L.width, L.shoulder]); if (s.begun && (did || s.painted !== key)) { s.painted = key; painted.push(i); }
        if (s.cleared) { s.cleared = false; painted.push(i); dirty = fillsDue = true; }
        if (s.busy && (!did || moved || shared.sudden || s.stage === 'coarse')) { const n = s.swing(e, stats.rows / sheets.length / (moved && did ? 2 : 1), i === 0 ? timing.stamp('map', true, true) : undefined); if (!n) timing.drop('map'); }
      });
      // uniforms, written before anything is submitted
      const c = told.cam, { narrow, lens, eye, tgt, far } = seen();
      U.set([W, Hh, L.scatter, Math.max(1, Hh / lines)], at.view); U.set([...eye, lens, ...tgt, clump()], at.cam); U.set([L.blur * Hh * (L.clump ? narrow : 1) / 1440, L.level, L.baked, L.baked || view.w == null ? 0 : Math.min(1, Math.max(0, Math.log2(10.032 / view.w) / 1.5))], at.eyes);
      U.set([L.lamp * Math.PI / 180, (L.turn + 2.5 * Math.sin((told.age = age += dt) / 21)) * Math.PI / 180, L.fall, L.ambient], at.lamp);
      const show = told.map.show; fillNow = show === 'none' ? 0 : fill;
      U.set([fillNow, L.relief, far, L.focus, L.cap, L.dome, L.width, L.shoulder, L.exposure, L.hollow, L.far, L.bounce], at.misc);
      if (ring) { const b = toBed(ring.x, ring.y, view); U.set([...b, ring.r / scaleOf(view), ring.a ?? .8], at.ring); } else U.set([0, 0, 0, 0], at.ring);
      const list = bobs(runs, view, real); for (let i = 0; i < BOBS; i++) { const b = list[i]; U.set(b ? [...b.at, b.a] : [0, 9, 0, 0], at.bob + 4 * i); U[at.kind + 4 * i + 3] = b ? b.metal : 0; }
      U.set([told.held ? told.wipe : 0, list.length, beat % 65536, summit()], at.wipe);
      sheets.forEach((_, i) => settings(i));
      U.set([falling ? fall.shows().length : 0, falling ? fall.write(U, at, view, real) : 0, layerOf(0), layerOf(1)], at.lats);
      { const k = sheets[0].inside().faceView ?? view, s = scaleOf(k); U.set([(view.x - k.x) / s, (view.y - k.y) / s, scaleOf(view) / s, falling ? 0 : 1], at.rest); if (!falling) U.set([0, 0, 1, 1], at.rest); }
      device.queue.writeBuffer(uniform, 0, U); finish.set({ focus: U[at.misc + 2], depth: U[at.misc + 3], blur: U[at.eyes], level: L.level, exposure: L.exposure, wipe: U[at.wipe] });
      for (const c of coats.splice(0)) coat(e, fallPaint, 0, 2, c, c.layer);
      painted.forEach((i, k) => paint(e, i, k === painted.length - 1 && timing.has('sand') ? timing.stamp('sand', false, true) : undefined));
      // the ground: what stands still, what bobs cut, what has landed
      const layerNow = [U[at.misc], U[at.misc + 1], ...sheets.map(s => s.ready)].join(); if (layerNow !== layerKey) { layerKey = layerNow; dirty = true; }
      const ours = runs.filter(r => !r.held), landed = marks.patches(show === 'none' ? [] : patches, ours, view, key, falling ? fall.main(view) : view); if (landed.fill) fillsDue = true;
      sheets.forEach((_, i) => { const key = JSON.stringify([(i ? told.held : told.rules).magnets, view, L.cap, L.dome, L.width]); if (statics[i] === key) return; statics[i] = key; dirty = fillsDue = true; draw(e, [G.each[i].form], pipes.form, [G.form], undefined, [256 * i]);
        const p = e.beginRenderPass({ colorAttachments: [{ view: G.each[i].mark, loadOp: 'clear', storeOp: 'store' }] }); p.setPipeline(pipes.mark); p.setBindGroup(0, G.mark, [256 * i]); p.draw(4, (i ? told.held : told.rules).magnets.length); p.end(); });
      if (painted.length || falling) fillsDue = true;                   // hills wear only their own endings, so they follow the sand
      if (fillsDue) { fillsDue = false; dirty = true; sheets.forEach((_, i) => { const p = e.beginRenderPass({ colorAttachments: [{ view: G.each[i].fill, loadOp: 'clear', storeOp: 'store' }] }); p.setPipeline(pipes.fillBase); p.setBindGroup(0, sheets[i].bases[sheets[i].face], [256 * i]); p.draw(3); p.setPipeline(pipes.fillPatch); marks.drawPatches(p); p.end(); }); }
      if (landed.kept || !shared.keptOnce) { shared.keptOnce = true; const p = e.beginRenderPass({ colorAttachments: [{ view: kept.createView(), loadOp: 'clear', storeOp: 'store' }] }); p.setPipeline(pipes.kept); marks.drawKept(p); p.end(); }
      if (marks.furrows(e, G.each[0].groove, pipes, ours, view, slump)) dirty = true;
      if (sheets[1] && heldMarks.furrows(e, G.each[1].groove, pipes, runs.filter(r => r.held), view, slump)) dirty = true;
      let after = null; if (dirty || painted.length || falling) { dirty = false; lowDue = true; sheets.forEach((_, i) => draw(e, [G.each[i].height], pipes.height, [G.height], undefined, [256 * i])); } after = lowCopy(e);
      // the picture
      const calm = sheets.length === 1 && !falling; draw(e, [finish.view], calm ? pipes.sceneStill : pipes.scene, [calm ? G.still[shared.layer] : G.ground, G.scene], timing.stamp('picture', true, false)); finish.draw(e, context.getCurrentTexture().createView(), timing.stamp('picture', false, true));
      const read = timing.resolve(e, took); device.queue.submit([e.finish()]); read?.(); after?.(); for (const f of shared.later.splice(0)) f(); timing.end();
    }
    function took(n, ms) {
      stats[n === 'picture' ? 'gpu' : n] = ms; (stats.log ??= { picture: [], map: [], sand: [] })[n].push(ms); if (stats.log[n].length > 4000) stats.log[n].splice(0, 2000);
      if (n === 'map') pace(ms); if (n === 'picture' && !scale && !shared.sudden && tiers.feed(ms, performance.now(), lateShare())) stats.shrink = tiers.scale;
    }
    // Map helpings aim at 4.5 ms, so that even a costly stretch stays under 8: larger while they come in under it, cut at once when they do not. Without timers they stay small.
    if (!timed) stats.rows = 8;
    function pace(ms) { if (!stats.fixed) stats.rows = Math.max(4, Math.min(64, ms > 6 ? stats.rows * .7 : stats.rows * Math.min(1.08, Math.max(.85, 4.5 / Math.max(ms, .1))))); }

    /** The grains as they lie, one for every so many: eight numbers each, place on the bed (x, height, y) and width, then colour (linear light, before the lamp) and 1. Width 0: no grain there. */
    async function grains(most, buffer) {
      const step = Math.max(1, Math.ceil(N * .89 / Math.sqrt(most))), side = Math.ceil(N / step), size = side * side * 32, out = kit.buffer(size, BU.STORAGE | BU.COPY_SRC), want = kit.buffer(16, BU.UNIFORM | BU.COPY_DST); device.queue.writeBuffer(want, 0, new Uint32Array([step, side, 0, 0]));
      const pipe = await kit.compute('grains', sceneCode.replace(/@fragment fn fs[^]*$/, '') + GRAINS, [...groundLayouts, layouts.grains]), e = device.createCommandEncoder(), p = e.beginComputePass(); p.setPipeline(pipe); p.setBindGroup(0, G.ground); p.setBindGroup(1, G.scene); p.setBindGroup(2, kit.group(layouts.grains, [want, out])); p.dispatchWorkgroups(Math.ceil(side / 8), Math.ceil(side / 8)); p.end();
      const about = { side, count: side * side, camera: told.cam, lamp: { height: L.lamp, turn: L.turn } }; if (buffer) { device.queue.submit([e.finish()]); want.destroy(); return { ...about, buffer: kit.give(out), device }; }
      const rb = kit.buffer(size, BU.MAP_READ | BU.COPY_DST); e.copyBufferToBuffer(out, 0, rb, 0, size); device.queue.submit([e.finish()]); await rb.mapAsync(GPUMapMode.READ); const a = new Float32Array(rb.getMappedRange()), full = []; for (let i = 0; i < a.length; i += 8) if (a[i + 3] > 0) full.push(i);
      const place = new Float32Array(full.length * 4), colour = new Float32Array(full.length * 4); full.forEach((i, k) => { place.set(a.subarray(i, i + 4), 4 * k); colour.set(a.subarray(i + 4, i + 8), 4 * k); }); for (const b of [rb, out, want]) b.destroy(); return { ...about, count: full.length, place, colour };
    }

    return { grains, timed, device, kit, context, shared, sheets, marks, frame, touch, groundAt, size, get textures() { return { beds, each }; }, get size2() { return [W, Hh]; }, redo() { statics = ['', '']; dirty = true; sheets.forEach(s => { s.painted = ''; }); }, fall, views: () => fall.active ? fall.views() : null, busy: () => fall.active || sheets.some(s => s.busy || s.unsettled), known: () => known };
  }

  const own = given ? null : createDevice({ canvas, errors, furnish, onFail: fail, onLost }); await (own ? own.start() : furnish(given));

  const screenOf = (x, y, h) => { // bed place and height to the page
    const c = told.cam, r = canvas.getBoundingClientRect(), eye = c.eye, f = unit(sub([c.tx, -.02, c.tz], eye)), rt = unit(cross([0, 1, 0], f)), up = cross(f, rt), lens = c.lens * Math.min(1, r.width / r.height / 1.25), d = sub([x, h, y], eye), z = dot(d, f);
    if (z < .05) return null; return [r.left + r.width / 2 + dot(d, rt) / z * lens * r.height / 2, r.top + r.height / 2 - dot(d, up) / z * lens * r.height / 2];
  };
  const picture = {
    setRules(rules) { told.rules = rules; }, setHeld(rules, wipe = .5, map = null) { told.heldMap = map; told.held = rules ?? null; told.wipe = Math.min(1, Math.max(0, wipe)); },
    setView(view) { told.view = view?.w != null ? { x: view.x, y: view.y, w: view.w } : { ...WHOLE }; }, setMap(map) { told.map = { ...told.map, ...map }; }, setCamera(cam) { told.cam = cam; },
    /** runs: bobs to draw. patches: {x, y, r, a, end}. fill 0 to 0.75. slump: multiply every furrow by this, once. ring: {x, y, r, a} or null. */
    frame(what) { if (!gpu || frozen) return; gpu.frame(what); own?.frame(stats.gaps.at(-1) ?? 0); if (!gpu?.timed && !scale && stats.frames % 30 === 0 && tiers.late(lateShare(), performance.now())) stats.shrink = tiers.scale; },
    /** The grain drawn under a place on the page (on a coarse screen one stands for its neighbours too): its exact centre, and the magnet whose hill or bowl it is on. */
    async pick(clientX, clientY) {
      if (!gpu || !told.rules) return null; const r = canvas.getBoundingClientRect(), x = clientX - r.left, y = clientY - r.top, view = { ...told.view }, share = x / r.width, held = told.held && share < told.wipe, rules = held ? told.held : told.rules;
      const views = gpu.views(), p = await gpu.touch(share, y / r.height); if (!p || Math.hypot(p[0], p[1]) > LAID) return null;
      const lat = Math.floor((p[2] + 4096) / 8192), i = p[2] - 8192 * lat, c = centre(i, p[3], views?.[lat] ?? view), g = { i, j: p[3], x: c[0], y: c[1] }; let magnet = null, near = Infinity; for (const m of rules.magnets) { const b = toBed(m.x, m.y, view), d = Math.hypot(b[0] - p[0], b[1] - p[1]), q = Math.sqrt(Math.min(2.2, Math.max(.35, Math.abs(m.q)))); if (d < .22 * q && d < near) { near = d; magnet = m.id; } }
      return { x: g.x, y: g.y, magnet, grain: [g.i, g.j], held: !!held };
    },
    /** A place in the world to the page, on the raised sand; or at a height of its own. */
    project(x, y, height) { const b = toBed(x, y, told.view); return screenOf(b[0], b[1], height ?? gpu?.groundAt(...b) ?? 0); },
    projectBob(x, y) { const b = toBed(x, y, told.view); return screenOf(b[0], b[1], bobHeight(...b)); },
    /** While the view narrows: 0 when the sand is keeping up; above that, how many times over its grains have doubled in size waiting for finer ones. Slow down past .7. */
    get behind() { return gpu ? Math.max(0, gpu.fall.behind(told.view)) : 0; },
    /** True once a map has been worked out for the first time. */
    get ready() { return !!gpu?.sheets[0].begun; }, get exact() { return !!gpu && !gpu.fall.active && gpu.sheets.every(s => s.exact); }, get lost() { return !gpu; }, get stopped() { return !!own?.stopped; }, stats,
    /** The picture as it stands, as a PNG. */
    async grab() { if (!gpu) return null; gpu.frame({ ...picture.last, slump: 1 }); return new Promise(r => canvas.toBlob(r, 'image/png')); },
    /** Hold the last picture and stop drawing, so that this world can be put away. Hands over a bitmap; or, asked for grains, {bitmap, grains}: at most so many of them (see grains() above), as arrays {place, colour} or, with buffer: true, as a buffer on this device, which must then outlive the crossing. */
    async freeze({ grains = 0, buffer = false } = {}) { if (!gpu) return null; gpu.frame({ ...picture.last, slump: 1 }); const bitmap = await createImageBitmap(canvas); frozen = true; return grains ? { bitmap, grains: await gpu.grains(grains === true ? 4e5 : grains, buffer) } : bitmap; }, thaw() { frozen = false; },
    /** Clear every furrow; those of the bobs still given to frame() are laid again. Use after undo. */
    forgetFurrows() { gpu?.marks.forget(); },
    furnish,
    /** Put it away: everything it made on the graphics chip is given back. */
    dispose() { gone = true; gpu = null; scope?.free(); own?.dispose(); },
    look: L, debug: () => gpu, told,
  };
  const inner = picture.frame; picture.last = {}; picture.frame = what => { picture.last = what; inner(what); };
  /** For tests and stills: finish the whole map now, outside the frame budget. */
  picture.settle = async (what = picture.last) => {
    for (let k = 0; k < 4000 && gpu; k++) { gpu.shared.sudden = true; const rows = stats.rows; stats.rows = 48; gpu.frame({ ...what, slump: k ? 1 : what.slump ?? 1 }); stats.rows = rows; if (k % 4 === 3) await gpu.device.queue.onSubmittedWorkDone(); await Promise.resolve(); if (gpu.sheets.some(s => s.measuring)) await new Promise(r => setTimeout(r, 5)); else if (!gpu.busy() && gpu.sheets.every(s => s.ready >= 1 || s.failed)) break; if (gpu.sheets.some(s => s.missing)) await new Promise(r => setTimeout(r, 5)); }
    if (gpu) { gpu.shared.sudden = false; await gpu.device.queue.onSubmittedWorkDone(); }
  };
  return picture;
}
