// How many pictures a page really draws, second by second, beside the frames the browser gave it. "No late frame" does not say so: a page may leave a picture out by itself when the chip is behind.
// For any world and any copy, without a word from the page: a frame counts as drawn if the page asked its canvas for something to draw on (getCurrentTexture) in it.
//   import { counter, begin, end, tell } from '.../drawn.mjs'
//   const p = await b.newPage(BIG); await p.addInitScript(counter); await p.goto(...);      before the page loads
//   await begin(p); ... let it run ...; const r = await end(p); console.log(tell(r));
// r: { frames, drawn, left: frames without a picture, late: gaps over 21 ms between frames, hold: the longest a picture stood (ms), chip: how long after its hand-over the chip finished, middle and dearest (ms), seconds: [[second, frames, drawn, longest hold, chip middle]] }
// A page at rest may leave pictures out on purpose (stopped, nothing moves). So look only at seconds in which something moves.
export const counter = () => {
  const C = window.DRAWN = { on: false, rows: [], pic: false, own: [] }, get = GPUCanvasContext.prototype.getCurrentTexture, submit = GPUQueue.prototype.submit; let last = 0, tick = 0;
  GPUCanvasContext.prototype.getCurrentTexture = function () { C.pic = true; return get.call(this); };
  // Asked once a picture, after the hand-over: how long until the chip has done it.
  GPUQueue.prototype.submit = function (l) { const r = submit.call(this, l); if (C.on && C.pic && C.asked !== tick) { C.asked = tick; const t = performance.now(), row = C.now; this.onSubmittedWorkDone().then(() => { if (row) row[3] = performance.now() - t; }, () => {}); } return r; };
  // The page's frame runs somewhere among the callbacks of one beat; what it drew is read at the start of the next beat.
  const beat = t => { requestAnimationFrame(beat); if (C.on && C.now) { C.now[2] = C.pic; C.rows.push(C.now); } C.pic = false; tick++; C.now = C.on ? [t, last ? t - last : 0, false, null] : null; last = t; }; requestAnimationFrame(beat);
};
export const begin = p => p.evaluate(() => { DRAWN.rows = []; DRAWN.on = true; });
export const end = p => p.evaluate(() => { const C = DRAWN; C.on = false; const R = C.rows.slice(1), mid = a => { a = a.filter(v => v !== null).sort((x, y) => x - y); return a.length ? +a[a.length >> 1].toFixed(1) : null; }, t0 = R[0]?.[0] ?? 0, by = new Map(); let seen = null, hold = 0;
  for (const [t, gap, drew, chip] of R) { const k = Math.floor((t - t0) / 1000), s = by.get(k) ?? by.set(k, { n: 0, d: 0, h: 0, c: [], late: 0 }).get(k); s.n++; if (gap > 21) s.late++; if (drew) { s.d++; if (seen !== null) { s.h = Math.max(s.h, t - seen); hold = Math.max(hold, t - seen); } seen = t; s.c.push(chip); } }
  const drawn = R.filter(r => r[2]).length, chips = R.map(r => r[3]).filter(v => v !== null); return { frames: R.length, drawn, left: R.length - drawn, late: R.filter(r => r[1] > 21).length, hold: Math.round(hold), chip: [mid(chips), +Math.max(0, ...chips).toFixed(1)], seconds: [...by].map(([k, s]) => [k, s.n, s.d, Math.round(s.h), mid(s.c)]) }; });
/** In a line, with the seconds in which more than `share` of the pictures were left out. */
export const tell = (r, share = .02) => { const bad = r.seconds.filter(([, n, d]) => n > 20 && (n - d) / n > share); return `${r.drawn} pictures in ${r.frames} frames (${(100 * r.left / Math.max(1, r.frames)).toFixed(1)}% left out), ${r.late} late, longest picture ${r.hold} ms, chip ${r.chip.join(' / ')} ms${bad.length ? `; seconds that lack more than ${100 * share}%: ` + bad.map(([k, n, d, h, c]) => `${k}: ${d}/${n}, ${h} ms, chip ${c}`).join(' | ') : ''}`; };
