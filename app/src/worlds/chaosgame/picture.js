// The Chaos Game on the graphics chip. Nothing about a grain is stored: from its number and the rule come its place, its height, and what it hides.
import { createBlur } from '../../engine/blur.js';
import { toolkit, toLinear, FINISH } from './borrowed.js';
import * as S from './shaders.js';
import { rows } from './lift.js';
import { gates } from './model/address.js';
import { seat } from './model/rules.js';
export const PIGMENTS = { bed: [.375, .028, 52], leaf: [[.32, .055, 228], [.42, .066, 200], [.53, .074, 184], [.65, .07, 172], [.81, .07, 102]], stalk: [.37, .095, 30], pale: [.74, .075, 88], second: [[.30, .085, 26], [.39, .11, 32], [.49, .12, 42], [.60, .115, 55], [.77, .085, 82]] };
/** Seconds: the fading mean of engine/blur.js, in which a picture counts for 1/e after half of them. */
export const BLUR = .1;
export const LOOK = { wide: .02, cam: [0, 2.05, -1.55], lens: 1.9, tgt: [0, 0, .05], sit: [-.1, -1.0], scale: .2, turn: 0, lamp: [15 * Math.PI / 180, 2.5], pile: 1.15, broad: .5, exposure: .62, ambient: .46, fallOff: .6, back: .35, focus: 1.2, blur: 7, thrown: [0, 1, .01, .012], hand: [4, 3, 1.5], first: [1, 3], twice: 1, stops: .16, through: 1.5, up: 0, pool: [-.2, .1], twin: [0, 0, 0, 0, 0, 0, 0, 1], bounce: .9, pour: 18 };

/** The layouts, and one function for each pipeline. createPicture and the page's own preparing both use these, so they are the same text. */
function works(kit, format) {
  const L = { g: kit.layout(['uniform', 'write'], 'compute'), t: kit.layout(['uniform', 'read', 'read', 'write'], 'compute'), p: kit.layout(['uniform', 'read', 'write', 'write', 'read', 'read'], 'compute'), b: kit.layout(['uniform', 'read', 'write', 'read'], 'compute'), s: kit.layout(['uniform', 'read', 'read', 'write', 'write', 'write'], 'compute'), d: kit.layout(['uniform', 'read', 'write'], 'compute'), l: kit.layout(['uniform', 'read', 'write', 'read'], 'compute'), f: kit.layout(['uniform', 'read', 'read', 'read', 'read', 'read', 'read']), z: kit.layout(['uniform', 'flat', 'sampler']) };
  return { L, build: [() => kit.compute('table', S.TABLE, [L.t]), () => kit.compute('place', S.PLACE, [L.p]), () => kit.compute('pile', S.PILE, [L.b], { down: 0 }), () => kit.compute('pile', S.PILE, [L.b], { down: 1 }), () => kit.compute('stand', S.STAND, [L.s]), () => kit.compute('draw', S.DRAW, [L.d]), () => kit.render('scene', S.SCENE, [L.f], ['rgba16float']), () => kit.render('finish', S.UNIFORMS + FINISH, [L.z], [format]), () => kit.compute('early', S.EARLY, [L.d]), () => kit.compute('cover', S.COVER, [L.d]), () => kit.compute('late', S.LATE, [L.l]), () => kit.compute('deal', S.DEAL, [L.g])] };
}
export const prepare = ({ device, format = navigator.gpu.getPreferredCanvasFormat() }) => works(toolkit(device, []), format).build;

const NOT_DEEP = new Array(196).fill(0);
const NO_TRAIL = new Array(20).fill(0);
export async function createPicture(canvas, device, { format = navigator.gpu.getPreferredCanvasFormat(), most = 1048576 } = {}) {
  const errors = [], kit = toolkit(device, errors), made = [], B = GPUBufferUsage, T = GPUTextureUsage, buf = (n, u) => { const b = kit.buffer(n, u); made.push(b); return b; };
  device.addEventListener('uncapturederror', e => errors.push(e.error.message));
  const ctx = canvas.getContext('webgpu'); ctx.configure({ device, format, alphaMode: 'opaque' });
  const uni = buf(88 * 16, B.UNIFORM | B.COPY_DST), maps = buf(S.ROWS * 64, B.STORAGE | B.COPY_DST), letters = buf(S.WORDS * 16, B.STORAGE | B.COPY_DST | B.COPY_SRC), table = buf(S.WORDS * 128, B.STORAGE), spot = buf(most * 16, B.STORAGE | B.COPY_SRC | B.COPY_DST), stand = buf(most * 16, B.STORAGE | B.COPY_SRC);
  const cells = S.PLAN * S.PLAN, plan = buf(cells * 4, B.STORAGE | B.COPY_DST), half = buf(cells * 8, B.STORAGE), pile = buf(cells * 8, B.STORAGE), none = buf(8, B.STORAGE), lit = buf(S.LAMPW * S.LAMPH * 4, B.STORAGE | B.COPY_DST), thick = buf(S.LAMPW * S.LAMPH * 4, B.STORAGE | B.COPY_DST);
  const { L, build } = works(kit, format), [pt, pp, across, down, ps, pd, pf, pz, pe, pc, pl, pg] = await Promise.all(build.map(f => f()));
  const cards = [0, 1].map(() => buf(96, B.UNIFORM | B.COPY_DST)), dealt = cards.map(c => kit.group(L.g, [c, letters])), smp = device.createSampler({ magFilter: 'linear', minFilter: 'linear' }), G = { t: kit.group(L.t, [uni, maps, letters, table]), p: kit.group(L.p, [uni, table, spot, plan, letters, maps]), a: kit.group(L.b, [uni, plan, half, none]), b: kit.group(L.b, [uni, plan, pile, half]), s: kit.group(L.s, [uni, spot, pile, stand, lit, thick]) };
  const blur = createBlur(kit, format, { kind: 'mean', seconds: BLUR }); await blur.ready; let was = '', soft = false; /* A camera's blur, by engine/blur.js: each picture is a fading mean of the last ones, so that single grains passing over dark ground do not flicker. */
  let seen, mid, cover, W = 0, H = 0, key = ['', ''], sent = 0, epoch = null;
  function resize() { if (canvas.width === W && canvas.height === H) return; W = canvas.width; H = canvas.height; seen?.destroy(); mid?.destroy(); cover?.destroy(); cover = kit.buffer(Math.ceil(W / 8) * Math.ceil(H / 8) * 4, B.STORAGE); seen = kit.buffer(W * H * 4, B.STORAGE | B.COPY_DST | B.COPY_SRC); blur.resize(W, H); mid = kit.texture(W, H, 'rgba16float', T.RENDER_ATTACHMENT | T.TEXTURE_BINDING); G.d = kit.group(L.d, [uni, stand, seen]); G.c = kit.group(L.d, [uni, seen, cover]); G.l = kit.group(L.l, [uni, stand, seen, cover]); G.f = kit.group(L.f, [uni, stand, pile, lit, seen, spot, thick]); G.z = kit.group(L.z, [uni, mid.createView(), smp]); }
  /** The choices each short word stands for: worked out again only when a weight changes. */
  let fresh = []; function deal(rule, pack) { const g = gates(rule.maps), k = g.join(); if (k === key[pack]) return; key[pack] = k; const a = new Uint32Array(24); a.set([g.length, 0x40000000 + pack * S.WORDS, pack * S.WORDS, g.reduce((b, v, i) => v > g[b] ? i : b, 0), ...g]); device.queue.writeBuffer(cards[pack], 0, a); fresh.push(pack); }
  const fill = (enc, b) => enc.clearBuffer(b);
  const lin = c => [...toLinear(c), 1];
  const ones = new Uint32Array(1 << 20).fill(0xffffffff);
  const far = buf(4096 * 2304 * 4, B.COPY_SRC | B.COPY_DST); for (let i = 0; i < 4096 * 2304; i += ones.length) device.queue.writeBuffer(far, i * 4, ones, 0, Math.min(ones.length, 4096 * 2304 - i));
  /** Grains that have fallen and lie on the bed: x, z, when each lands, colour. They follow the plant's own in the same list. */
  let spent = 0, after = -1; function lie(list, grains) { spent = Math.min(list.length / 4, most - grains); after = grains; device.queue.writeBuffer(spot, grains * 16, list, 0, spent * 4); }
  /** A slice of words for the next shape. Told every time, also when the picture itself is left out: a lost slice would spoil the shape. */
  function words({ turn }) { for (let w = turn?.words; w; w = w.more) { const { pack, at, bytes, key: k } = w; key[pack] = k; device.queue.writeBuffer(letters, pack * S.WORDS * 8 + at * 8, bytes); } }
  function frame({ rule, lift = { tip: 0, bow: 0 }, grains = 400000, t = 0, look = {}, times, game = null, turn = null, answer = null, now = null, calm = false, sharp = false }) {
    const o = { ...LOOK, ...look }; resize(); if (!turn?.on) { deal(rule, 0); if (o.twin[3] > 0) deal(rule, 1); } if (spent && after !== grains) throw Error('the spent grains were laid after another number'); const at = seat(rule) ?? [0, 0], d = Math.hypot(...o.cam.map((v, i) => v - o.tgt[i])), P = PIGMENTS;
    device.queue.writeBuffer(maps, 0, turn?.rows ?? rows(rule, lift));
    device.queue.writeBuffer(uni, 0, new Float32Array([W, H, grains, t, ...o.cam, o.lens, ...o.tgt, Math.exp(-3 * (Math.abs(lift.tip) + Math.abs(lift.bow)) * o.scale - 3 * o.up), ...o.sit, o.scale, o.turn, ...o.lamp, o.fallOff, o.ambient, o.pile, o.broad, o.exposure, o.back, o.focusAt ?? d, o.focus, o.blur * H / 1440, o.twice, ...at, ...o.first, ...o.thrown, ...o.hand, Math.floor(spent * (game?.about ?? 1)), .05, d + 3.4, -3.6, 3.6, o.wide, o.stops, o.through, o.up, rule.stem ? rule.stem.map : -1, rule.stem ? rule.stem.to : 0, ...o.pool, ...o.twin, ...(game ? [game.count, game.melt, game.size, game.big, game.lie, game.loose, o.bounce, o.pour] : [0, 0, 1, 1, 0, 0, o.bounce, o.pour]), ...(o.win ?? [-1e9, -1e9, 1e9, 1e9]), ...(turn?.on ? [turn.x, 1, turn.side] : [0, 0, 0]), turn?.falls ?? 0, ...(turn?.on ? turn.byRule : [0, 0]), turn?.share ?? 0, answer && !turn?.on ? answer[0] + 1 + .98 * answer[1] : 0, ...(game?.stain ?? [0, 0, 0, 0]), ...(o.deep ?? NOT_DEEP).slice(0, 58), o.lit == null ? 0 : o.lit + 1, o.high ?? 0, ...(o.deep ?? NOT_DEEP).slice(60), ...(game?.trail ?? NO_TRAIL),
      ...lin(P.bed), ...P.leaf.flatMap(lin), ...lin(P.stalk), ...lin(P.pale), ...P.second.flatMap(lin)]));
    // The one grain's landings, worked out on the processor, go straight into the list of places: only the new ones, unless other sand has lain there since.
    if (game) { if (game.epoch !== epoch) { epoch = game.epoch; sent = 1; } if (game.melt <= 0) device.queue.writeBuffer(spot, 0, game.marks, 0, 4); if (game.count > sent) { device.queue.writeBuffer(spot, sent * 16, game.marks, sent * 4, (game.count - sent) * 4); sent = game.count; } } else epoch = null;
    const enc = device.createCommandEncoder(); fill(enc, plan); fill(enc, thick); enc.copyBufferToBuffer(far, 0, lit, 0, S.LAMPW * S.LAMPH * 4); enc.copyBufferToBuffer(far, 0, seen, 0, W * H * 4);
    const run = (p, g, x, y = 1) => { const c = enc.beginComputePass(times ? { timestampWrites: times() } : {}); c.setPipeline(p); c.setBindGroup(0, g); c.dispatchWorkgroups(x, y); c.end(); }, groups = n => [Math.min(65535, Math.ceil(n / 64)), Math.ceil(n / 4194240)], all = groups(grains), both = groups(grains + spent);
    for (const p of fresh) run(pg, dealt[p], S.WORDS / 64); fresh = [];
    run(pt, G.t, S.WORDS / 64 * (o.twin[3] > 0 || turn?.on ? 2 : 1)); run(pp, G.p, ...all); run(across, G.a, S.PLAN / 64, S.PLAN); run(down, G.b, S.PLAN / 64, S.PLAN); run(ps, G.s, ...both); if (o.hide) { const n = both[0], some = Math.ceil(n / 4); run(pe, G.d, some); run(pc, G.c, Math.ceil(W / 64), Math.ceil(H / 64)); if (n > some) run(pl, G.l, n - some); } else run(pd, G.d, ...both);
    const draw = (p, g, view) => { const r = enc.beginRenderPass({ colorAttachments: [{ view, loadOp: 'clear', storeOp: 'store', clearValue: [0, 0, 0, 1] }], ...(times ? { timestampWrites: times() } : {}) }); r.setPipeline(p); r.setBindGroup(0, g); r.draw(3); r.end(); };
    draw(pf, G.f, mid.createView()); const out = ctx.getCurrentTexture().createView();
    // now: real seconds. Without it, with calm, or for a picture to be kept, nothing is blurred. What stands still (Pause) comes sharp within .3 s.
    if (now !== null && !sharp) { const is = [t, ...o.cam, ...o.tgt, o.lens, ...(o.deep ?? []).slice(0, 16), game?.count ?? 0, game?.melt ?? 0].map(v => +(+v).toFixed(5)).join(); blur.moved(!calm && is !== was ? true : null, now); was = is; soft = !blur.resting; }
    if (!soft || sharp || now === null) draw(pz, G.z, out); else { draw(pz, G.z, blur.view); blur.draw(enc, out, times?.()); } return enc;
  }
  const show = a => { device.queue.submit([frame(a).finish()]); };
  async function read(which, n) { if (which === 'letters') { const b = kit.buffer(S.WORDS * 16, B.COPY_DST | B.MAP_READ), e = device.createCommandEncoder(); e.copyBufferToBuffer(letters, 0, b, 0, S.WORDS * 16); device.queue.submit([e.finish()]); await b.mapAsync(1); const a = new Uint8Array(b.getMappedRange().slice(0)); b.destroy(); return a; } if (which === 'seen') { const b = kit.buffer(W * H * 4, B.COPY_DST | B.MAP_READ), e = device.createCommandEncoder(); e.copyBufferToBuffer(seen, 0, b, 0, W * H * 4); device.queue.submit([e.finish()]); await b.mapAsync(1); const a = new Uint32Array(b.getMappedRange().slice(0)); b.destroy(); return a; } const b = kit.buffer(n * 16, B.COPY_DST | B.MAP_READ), e = device.createCommandEncoder(); e.copyBufferToBuffer(which === 'spot' ? spot : stand, 0, b, 0, n * 16); device.queue.submit([e.finish()]); await b.mapAsync(1); const a = new Float32Array(b.getMappedRange().slice(0)); b.destroy(); return a; }
  return { show, words, done: () => device.queue.onSubmittedWorkDone(), frame, lie, read, errors, dispose() { for (const b of made) b.destroy(); seen?.destroy(); mid?.destroy(); cover?.destroy(); blur.rest(); ctx.unconfigure(); } };
}
