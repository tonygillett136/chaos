// What may be said of one place on the dial: the steady round there, if it has at most 64 steps, and how fast an error dies away in it (model/humps.js, `steady`).
import { W } from '../words.js'; import { steady } from './humps.js';
/** n: steps in the round, 0 for none up to 64. left: what one time round leaves of a small error. unsure: this is a split itself, to a part in ten million. */
export function reading(r, curve = 'logistic') { const { n, left } = steady(curve, r); return { n, left, unsure: n > 0 && left > 1 - 1e-7, slow: left > .9 }; }
export const words = r => { const k = Number.isInteger(r * 1000) || +r.toFixed(3) === r ? r.toFixed(3) : String(+r.toFixed(12)), { n, unsure, slow } = reading(r); const V = W.value; return unsure ? V.unsure(k) : !n ? V.none(k) : n === 1 ? (slow ? V.slowOne : V.one)(k) : slow ? V.slow(k, n) : V.every(k, n); };
