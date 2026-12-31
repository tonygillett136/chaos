// Building one's own: a rule more, a rule less, or a whole set by chance that is worth seeing.
import { table, layTable } from './model/address.js'; import { seat, checkRule, shares, forgets } from './model/rules.js';
export const MOST = 20;
/** The middle of what is there and its size: [x, y, width, height]. */
export function middle(rule) { const s = seat(rule); if (!s) return [0, 5, 6, 10]; const P = layTable(table(rule.maps, { size: 2048 }), 3000, s).xy, X = new Float64Array(3000), Y = new Float64Array(3000); for (let i = 0; i < 3000; i++) { X[i] = P[2 * i]; Y[i] = P[2 * i + 1]; } X.sort(); Y.sort(); const a = X[30], b = X[2969], c = Y[30], d = Y[2969]; return [(a + b) / 2, (c + d) / 2, Math.max(b - a, 1e-3), Math.max(d - c, 1e-3)]; }
/** One rule more: the whole, a third as large, upright and in the middle, with a fair share of the sand. */
export function addRule(rule) { if (rule.maps.length >= MOST) return null; const [x, y] = middle(rule), k = .34, w = rule.maps.reduce((s, m) => s + m.w, 0) / rule.maps.filter(m => m.w > 0).length; return checkRule({ maps: [...rule.maps, { a: k, b: 0, c: 0, d: k, e: x * (1 - k), f: y * (1 - k), w: Math.min(1, w) }], stem: rule.stem }); }
/** One rule less. Without its stalk, or the rule the stalk leans on, a plant is only a shape. */
export function dropRule(rule, i) { const maps = rule.maps.filter((_, j) => j !== i); if (!maps.length || !maps.some(m => m.w > 0)) return null; const t = rule.stem, stem = !t || t.map === i || t.to === i ? null : { ...t, map: t.map - (t.map > i), to: t.to - (t.to > i) }; try { const r = checkRule({ maps, stem }); return forgets(r).how === 'never' ? null : r; } catch { return null; } }
/** What is wrong with a shape, or null: dust (separate specks), a line, a blot (no shape in it), a runaway (most of it far from the rest), or a rule that does nothing. */
export function fault(rule) { return all(weigh(rule)); }
const all = g => { for (;;) { const s = g.next(); if (s.done) return s.value; } };
/** The same in small pieces: after each it lets the page draw. */
function* weigh(rule) {
  const s = seat(rule); if (!s) return 'runaway'; const N = 9000, PART = 750, L = { T: new Float64Array(6 * 4096), first: new Uint8Array(4096), size: 4096 }, P = { xy: new Float64Array(2 * N), who: new Uint8Array(N) }; yield; for (let k = 0; k < 4; k++) { const p = table(rule.maps, { size: 1024, pack: k }); L.T.set(p.T, 6144 * k); L.first.set(p.first, 1024 * k); yield; } for (let i = 0; i < N; i += PART) { const p = layTable(L, PART, s, { from: i }); P.xy.set(p.xy, 2 * i); P.who.set(p.who, i); yield; } const X = new Float64Array(N), Y = new Float64Array(N); for (let i = 0; i < N; i++) { X[i] = P.xy[2 * i]; Y[i] = P.xy[2 * i + 1]; if (!Number.isFinite(X[i] + Y[i])) return 'runaway'; }
  const sx = X.slice().sort(), sy = Y.slice().sort(), q = (a, f) => a[Math.floor(f * (N - 1))], W = q(sx, .995) - q(sx, .005), H = q(sy, .995) - q(sy, .005), size = Math.max(W, H); if (!(size > 1e-6) || sx[N - 1] - sx[0] > 2.2 * W || sy[N - 1] - sy[0] > 2.2 * H) return 'runaway';
  yield; let mx = 0, my = 0, xx = 0, yy = 0, xy = 0; for (let i = 0; i < N; i++) { mx += X[i] / N; my += Y[i] / N; } for (let i = 0; i < N; i++) { const a = X[i] - mx, b = Y[i] - my; xx += a * a; yy += b * b; xy += a * b; } const t = (xx + yy) / 2, h = Math.hypot((xx - yy) / 2, xy); if ((t - h) / (t + h) < .1) return 'line';
  yield; const n = 72, g = new Uint8Array(n * n), G = new Uint8Array(n * n / 4), x0 = q(sx, .005), y0 = q(sy, .005); let k = 0, K = 0; for (let i = 0; i < N; i++) { const c = Math.floor((X[i] - x0) / size * n), d = Math.floor((Y[i] - y0) / size * n); if (c < 0 || d < 0 || c >= n || d >= n) continue; if (!g[d * n + c]) { g[d * n + c] = 1; k++; } const o = (d >> 1) * n / 2 + (c >> 1); if (!G[o]) { G[o] = 1; K++; } }
  // The largest piece that hangs together, a gap of one square allowed.
  yield; const seen = new Uint8Array(n * n); let most = 0; for (let i = 0; i < n * n; i++) { if (!g[i] || seen[i]) continue; let c = 0; const S = [i]; seen[i] = 1; while (S.length) { const o = S.pop(), x = o % n, y = (o - x) / n; c++; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const u = x + a, v = y + b, j = v * n + u; if (u >= 0 && v >= 0 && u < n && v < n && g[j] && !seen[j]) { seen[j] = 1; S.push(j); } } } most = Math.max(most, c); }
  const fine = Math.log2(k / K); if (k < 260 || most < .8 * k || fine < 1) return 'dust'; if (k > .62 * n * n || fine > 1.9) return 'blot'; const who = new Float64Array(rule.maps.length); for (const w of P.who) who[w]++; if (who.some(v => v < .015 * N)) return 'idle'; return null;
}
const TAU = 2 * Math.PI;
/** Two families, thrown for first: one strong rule that turns the whole by the same angle again and again, with one to three small ones; or two to five of much the same size. A piece may be pressed narrower, up to half, and may be a mirror image. */
function throwRules(rnd) {
  const strong = rnd() < .62, n = strong ? 2 + Math.floor(3 * rnd()) : 2 + Math.floor(3.6 * rnd()), maps = [];
  for (let i = 0; i < n; i++) { const main = strong && i === 0, k = main ? .74 + .17 * rnd() : strong ? .2 + .3 * rnd() : (n === 2 ? .6 : .38) + .2 * rnd(), q = main ? .92 + .08 * rnd() : .5 + .5 * rnd() ** .7, t = main ? (rnd() < .5 ? -1 : 1) * (.12 + 1.1 * rnd() ** 1.5) : TAU * rnd(), l = TAU * rnd(), m = !main && rnd() < .35 ? -1 : 1, C = Math.cos(t), S = Math.sin(t), c = Math.cos(l), s = Math.sin(l), x = c * c + q * s * s, y = (1 - q) * c * s, z = s * s + q * c * c, a = k * (C * x - S * y) * m, b = k * (C * y - S * z), d0 = k * (S * x + C * y) * m, d = k * (S * y + C * z), R = main ? .4 + .8 * rnd() : 2.2 + 1.6 * rnd(), g = TAU * (strong ? rnd() : (i + .6 * rnd()) / n), u = R * Math.cos(g), v = 5 + R * Math.sin(g);
    maps.push({ a, b, c: d0, d, e: u - 5 * b, f: v - 5 * d, w: Math.min(1, Math.max(.05, Math.abs(a * d - b * d0))) }); }
  return maps;
}
/** A set by chance. -> {rule, thrown: {fault: how many were thrown away for it}}. rnd() gives 0 to 1. */
export const surprise = (rnd = Math.random, tries = 400) => all(search(rnd, tries));
/** The same in small pieces, for a page that must go on drawing meanwhile. */
export function* search(rnd = Math.random, tries = 400) {
  const thrown = {}; for (let i = 0; i < tries; i++) { const maps = throwRules(rnd); let r; try { r = checkRule({ maps, stem: null }); } catch { thrown.refused = (thrown.refused ?? 0) + 1; continue; } const why = yield* weigh(r); yield; if (!why) return { rule: r, thrown }; thrown[why] = (thrown[why] ?? 0) + 1; }
  return { rule: null, thrown };
}
