// A fall as the picture needs it: the view, its two colour borders and the camera at any time; and the sheets along it, each half as wide as the last.
import { FALLS, at as along } from './model/falls.js'; import { copyNear } from './model/copies.js'; import { orbit } from './model/deep.js'; import { leaps, leap64 } from './model/leaps.js'; import * as D from './model/decimal.js'; import { stepsFor } from './model/field.js';
const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t), soft = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * t * (10 - 15 * t + 6 * t * t), mix = (a, b, t) => a + (b - a) * t, log2 = Math.log2;
/** The share of the way (in powers of ten) at a share t of the time: speed rises over a, holds, dies away over b. */
export function down(t, a = .12, b = .3) { const v = 1 / (1 - a / 2 - b / 2), S = q => q * q * q - q * q * q * q / 2; return t <= 0 ? 0 : t >= 1 ? 1 : t < a ? v * a * S(t / a) : t <= 1 - b ? v * (a / 2 + t - a) : 1 - v * b * S((1 - t) / b); }
/** How much of the land lies outside each border: at the start, on the way, on arrival. */
export const PARTS = { times: [0, .16, .8, 1], far: [.46, .5, .72, .93], near: [.8, .8, .9, .972] };
const LATE = .9;
export const CAMERA = { high: { eye: [0, 2.6, -2.6], tgt: [0, 0, -.02], lens: 2.5 }, end: { eye: [.05, 2.45, -2.5], tgt: [.02, 0, -.02], lens: 2.5 }, from: .7, to: 1 };
const SHARES = [.05, .2, .35, .5, .65, .8, .88, .94, .97, .985], share = (row, q) => { let i = 0; while (i < SHARES.length - 2 && q > SHARES[i + 1]) i++; return row[i] + (row[i + 1] - row[i]) * (q - SHARES[i]) / (SHARES[i + 1] - SHARES[i]); };
/** log2 of the step count below which each of SHARES of the land lies, near the middle of view v. A generator: it stops for breath. */
export function* shares(ref, v, n = 900, limit = 2e4) { const co = Math.cos(v.turn), si = Math.sin(v.turn), a = [], table = leaps(ref, Math.hypot(v.ox, v.oy) + v.w * .75); yield; for (let i = 0; i < n; i++) { if (i % 60 === 59) yield; const r = .33 * Math.sqrt((i + .5) / n), h = i * 2.399963, x = r * Math.cos(h) * v.w, y = r * Math.sin(h) * v.w, p = leap64(ref, table, v.ox + x * co - y * si, v.oy + x * si + y * co, Math.min(v.steps, limit), v.w); if (p.n) a.push(log2(Math.max(p.smooth, 1))); } if (a.length < 9) return null; a.sort((x, y) => x - y); return SHARES.map(q => a[Math.floor(q * (a.length - 1))]); }

/** The orbit everything is counted from: a copy's own centre, whose orbit is closed; or, with no period, the orbit of any place, as long as is wanted. */
export const refOf = f => { const P = Math.max(192, Math.ceil(-log2(f.size)) * 3 + 96); if (!f.period) return orbit(D.parse(f.x), D.parse(f.y), f.steps ?? stepsFor(f.close * f.size), P); const c = copyNear(D.parse(f.x), D.parse(f.y), f.size * .1); return orbit(c.c[0], c.c[1], 0, c.F.P, c.period); };
/** fall: one of FALLS, its id, or the like of it. With `start` (a place) the way there is straight, bent towards each of `marks` ({x, y, w}: a place and how wide the view is when it goes by). */
export function createPath(fall, known = null) {   // rest: seconds spent all but still at the start
  const f = typeof fall === 'string' ? FALLS.find(q => q.id === fall) : fall, T = f.seconds, ref = known?.ref ?? refOf(f), X = +f.x, Y = +f.y;
  const creep = s => .7 * (Math.log1p(Math.exp((s - f.rest) / .7)) - Math.log1p(Math.exp(-f.rest / .7)));
  // near the copy its own shore is wanted: 250 rounds of its period, however long that is
  const most = w => f.within ? Math.max(f.floor ?? 0, stepsFor(w), Math.min(4e5, Math.round(f.within[0] * stepsFor(w / f.within[1])))) : f.steps ?? Math.max(f.floor ?? 0, w < 60 * f.size ? Math.max(stepsFor(w), Math.min(4e5, 250 * f.period), f.near ?? 0) : stepsFor(w));
  const at = !f.start && !f.off ? s => along(f, s) : s => {
    const t = Math.max(0, Math.min(1, f.rest ? creep(s) / creep(T) : s / T)), end = f.close * f.size, w = f.wide * (end / f.wide) ** down(t, f.edge ? .09 : .12, .3) * 2 ** (-(f.push ?? 0) * s * Math.exp(-s / .6)), full = f.turn + (f.spin ?? 0), turn = (f.first ?? 0) + (full - (f.first ?? 0)) * soft((t - .12) / .82), k = f.exact ? ((w / f.wide) ** f.law - (end / f.wide) ** f.law) / (1 - (end / f.wide) ** f.law || 1) : f.law ? Math.min(1, w / f.wide) ** f.law : (1 + (f.gap / f.wide) ** 2) / (1 + (f.gap / w) ** 2), co = Math.cos(f.turn) * f.size, si = Math.sin(f.turn) * f.size, [a, b] = f.beside; const [sx, sy] = f.off ?? [f.start[0] - X, f.start[1] - Y]; let ox = sx * k + (a * co - b * si) * (1 - k), oy = sy * k + (a * si + b * co) * (1 - k);
    for (const m of f.marks ?? []) { const g = Math.exp(-((log2(w / m.w) / (m.wide ?? 1.8)) ** 2)); ox += (m.x - X) * g * (m.pull ?? .8); oy += (m.y - Y) * g * (m.pull ?? .8); } return { w, turn, ox, oy, steps: most(w) }; };
  const rows = known?.rows ?? []; let row = null; const fill = () => { if (rows.length > T) return true; row ??= shares(ref, at(rows.length), 900, Math.max(2e4, 60 * f.period)); const r = row.next(); if (r.done) { rows.push(r.value ?? rows.at(-1) ?? SHARES.map(() => 3)); row = null; } return rows.length > T; }; if (!known) while (!fill());
  const step = (list, t) => { const x = PARTS.times; let i = 0; while (i < x.length - 2 && t > x[i + 1]) i++; return mix(list[i], list[i + 1], smooth((t - x[i]) / (x[i + 1] - x[i]))); };
  // the borders move evenly: the sampled rows are averaged over a few seconds
  const border = (list, t) => { const q = step(list, t); let sum = 0, all = 0; for (let j = 0; j < rows.length; j++) { const g = Math.exp(-(((j - t * T) / 1.3) ** 2)); sum += g * share(rows[j], q); all += g; } return sum / all; };
  // After the landing and a rest the view may sink into the pool, to the frame `dive` (in the copy's own size): the same frame of the big set is where the next fall begins.
  const sink = s => { const d = f.dive; if (!d || s <= T + d.rest) return null; const q = soft((s - T - d.rest) / d.seconds), co = Math.cos(f.turn) * f.size, si = Math.sin(f.turn) * f.size, w = f.close * f.size * (d.w / f.close) ** q, h = (w / f.size - f.close) / (d.w - f.close), a = mix(f.beside[0], d.x, h), b = mix(f.beside[1], d.y, h); return { w, turn: f.turn, ox: a * co - b * si, oy: a * si + b * co, steps: most(w) }; };
  const view = s => { const t = Math.max(0, Math.min(1, s / T)), v = sink(s) ?? at(s), far = border(PARTS.far, t); return { ...v, seconds: s, bands: [far, Math.max(far + .04, border(PARTS.near, t))] }; };
  const w0 = f.base ?? f.wide, octave = v => log2(w0 / v.w), end = octave(at(T));
  const when = k => { let a = 0, b = T; if (k <= octave(at(0))) return 0; if (k >= end) return T; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; octave(at(m)) < k ? a = m : b = m; } return (a + b) / 2; };
  return { fall: f, seconds: T, rows, fill, ref, whole: T + (f.dive ? f.dive.rest + f.dive.seconds : 0), orbit: ref, base: w0, view, octave, last: Math.floor(end + 1.6), when,
    /** The k-th sheet lies where the view is when it is that wide (late: how much farther on, in octaves, its middle is taken: about the middle of its use). */
    sheet(k) { const v = view(when(k + LATE)), w = w0 * 2 ** -k; return { ox: v.ox, oy: v.oy, turn: v.turn, w, steps: most(w), base: Math.round(v.bands[0]), heart: f.period && (f.start || f.off) ? [f.size, f.turn] : null, all: !!f.exact, heavy: !!f.heavy }; },
    camera(s) { const { high: a, end: b, from, to } = CAMERA, k = smooth((s / T - from) / (to - from)), m = (x, y) => Array.isArray(x) ? x.map((q, i) => mix(q, y[i], k)) : mix(x, y, k); const cam = { eye: m(a.eye, b.eye), tgt: m(a.tgt, b.tgt), lens: m(a.lens, b.lens) };
      // Stepping off an edge: for a moment the eye drops and leans over, and sees wider.
      if (f.edge) { const e = Math.sin(Math.PI * Math.min(1, s / 2.4)) ** 2; cam.eye = [cam.eye[0], cam.eye[1] - .55 * e, cam.eye[2] + .75 * e]; cam.tgt = [cam.tgt[0], 0, cam.tgt[2] + .12 * e]; cam.lens -= .75 * e; } return cam; } };
}
