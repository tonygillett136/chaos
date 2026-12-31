// A storm that falls out of sight: on lands of its own beside the one that is shown, drop for drop the same rules. When it has come as far as it should, the shown land takes it over and goes on from there.
import { createChip } from './chip.js';
export function createAside(kit, land, n, rules) {
  const lots = []; let gone = false;
  return { lots,
    /** The storm as far as step `to`; done: the hand's rain, in order. The same one asked for twice is made once. ready: a promise, false if it was given up. */
    want(place, { seed, skip, done, to, quick = false }) { const name = JSON.stringify([seed, skip, done.length, to]); if (lots[place]?.name === name) { lots[place].quick ||= quick; return lots[place]; } lots[place]?.end(false); let end; const ready = new Promise(ok => { end = ok; }), L = lots[place] = { name, seed, skip, done: [...done], to, quick, fed: 0, chip: lots[place]?.chip ?? null, ready, end, set: false, over: false };
      (async () => { L.chip ??= await createChip(kit, land(), n, rules, { seed, skip }); if (gone || lots[place] !== L) return; L.chip.ground(land()); L.chip.reset(seed, skip); L.set = true; if (!to) { L.over = true; end(true); } })().catch(() => end(false)); return L; },
    /** Up to k steps for one of them, the first that is not ready; quickly: k may be more. Returns how many. */
    go(device, k) { const L = lots.find(l => l && l.set && !l.over); if (!L) return 0; let did = 0; while (did < k && L.chip.step < L.to) { while (L.fed < L.done.length && L.done[L.fed].at <= L.chip.step) { const q = L.done[L.fed++]; L.chip.pour(q.x, q.y, q.v); } const m = Math.min(k - did, L.to - L.chip.step, Math.max(1, (L.done[L.fed]?.at ?? L.to) - L.chip.step)), e = device.createCommandEncoder(); L.chip.go(e, m); device.queue.submit([e.finish()]); did += m; } if (L.chip.step >= L.to) { L.over = true; L.end(true); } return did; },
    get busy() { return lots.some(l => l && !l.over && l.name); }, get quick() { return lots.some(l => l && !l.over && l.quick); },
    /** Nobody wants them any more; the room they take is kept for the next. */
    forget() { for (const l of lots) if (l) { l.end(false); l.over = true; l.name = ''; } }, dispose() { gone = true; for (const l of lots) l?.end(false); lots.length = 0; } };
}
