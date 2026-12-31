// The butterfly's own tree: for each place of the dial rho, how often a settled grain's successive tops of z reach each height. sigma 10, beta 8/3.
// The counts are worked out beforehand by the 64-bit model (tests/attractors/tools/pour-crown.mjs) and kept in crown.bin; tests/attractors/crown-check.mjs works some of them out again and compares cell by cell.
// Diagrams of this kind are well known for the Lorenz equations.
import { step } from './lorenz.js'; import { nextPeak } from './repeats.js'; import { seeded } from './dust.js';
/** 640 places of the dial from 28 to 330; 400 heights, as height over rho from 1 to 1.78. each: tops counted at a place, from `starts` starts far apart, each settled `settle` units first. */
export const CROWN = { cols: 640, rows: 400, from: 28, to: 330, low: 1, high: 1.78, starts: 24, each: 2000, settle: 120, rho: c => 28 + 302 * (c + .5) / 640, col: r => Math.min(639, Math.max(0, Math.floor((r - 28) / 302 * 640))) };
/** Steps short enough for the quicker motion under a high dial. */
export const stepFor = r => Math.min(.005, .14 / r);
export const startAt = (r, u) => Float64Array.of((u() - .5) * r, (u() - .5) * r * 1.5, r * (.4 + u()));
/** One place of the dial. n[2 * row + side]: side 1, higher than the top before it; side 0, lower, or the same. lost: tops outside the drawing. */
export function column(c, { starts = CROWN.starts, each = CROWN.each, settle = CROWN.settle, seed = 1000 + c } = {}) { const r = CROWN.rho(c), R = { s: 10, r, b: 8 / 3 }, h = stepFor(r), u = seeded(seed), n = new Uint32Array(2 * CROWN.rows); let lost = 0;
  for (let s = 0; s < starts; s++) { const p = startAt(r, u); for (let i = 0, m = settle / h; i < m; i++) step(p, R, h); let was = nextPeak(p, R, h)?.[2] ?? 0; for (let i = 0; i < each; i++) { const q = nextPeak(p, R, h); if (!q) { lost += each - i; break; } const k = Math.floor((q[2] / r - CROWN.low) / (CROWN.high - CROWN.low) * CROWN.rows); if (k < 0 || k >= CROWN.rows) lost++; else n[2 * k + (q[2] > was + 1e-6 * r ? 1 : 0)]++; was = q[2]; } } return { n, lost }; }
/** Counts as short runs of bytes: 0 and how many noughts follow, or the count itself, seven bits at a time. */
export function squeeze(all) { const o = [], put = v => { while (v > 127) { o.push(v & 127 | 128); v >>>= 7; } o.push(v); }; let run = 0; const end = () => { if (run) { o.push(0); put(run); run = 0; } }; for (const a of all) for (const v of a) if (v) { end(); put(v); } else run++; end(); return Uint8Array.from(o); }
export function unfold(b) { const o = new Uint32Array(CROWN.cols * CROWN.rows * 2); let i = 0, k = 0; const get = () => { let v = 0, s = 0, x; do { x = b[i++]; v |= (x & 127) << s; s += 7; } while (x & 128); return v; }; while (i < b.length) { const v = get(); if (v) o[k++] = v; else k += get(); } if (k !== o.length) throw Error('crown.bin is damaged'); return o; }
let held = null; export const loadCrown = () => held ??= fetch(new URL('./crown.bin', import.meta.url)).then(r => { if (!r.ok) throw Error('crown.bin'); return r.arrayBuffer(); }).then(b => unfold(new Uint8Array(b))).catch(e => { held = null; throw e; });
