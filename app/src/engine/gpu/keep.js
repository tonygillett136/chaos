// Keeps a graphics device alive. When one is lost, a new one is built, a few times over; a long good spell wipes the slate, and nothing is rebuilt
// behind a hidden page, where a phone would only take it away again. Knows nothing of what is drawn.
/** build() -> {device, ...} or throws; it is handed over through set(). calm: milliseconds of good frames after which old losses are forgotten. */
export function createKeeper({ build, set, onLost, onError, most = 5, calm = 60000, seen = visible, wait = ms => new Promise(r => setTimeout(r, ms)) }) {
  let gone = false, now = null, losses = 0, good = 0;
  async function start() {
    const next = await build(); if (gone) { next.device.destroy(); return; } // put away while it was being built
    now = next; good = 0; set(next); next.device.lost.then(info => { if (!gone && now === next) lost(info); });
  }
  async function lost(info) {
    now = null; set(null); if (good >= calm) losses = 0; self.lost++; onLost?.(info); if (++losses > most) { self.stopped = true; return; }
    for (let t = 0; t < 5 && !gone; t++) {
      await wait(300 * (t + 1)); await seen(); if (gone) return;
      try { return await start(); } catch (e) { onError?.(e); if (t === 4) self.stopped = true; }
    }
  }
  const self = {
    lost: 0, stopped: false, start,
    /** A frame was drawn, this many milliseconds after the last. */
    frame(ms) { good += Math.min(100, ms); },
    dispose() { gone = true; const d = now; now = null; set(null); d?.device.destroy(); },
  };
  return self;
}
export const visible = () => globalThis.document?.visibilityState !== 'hidden' ? Promise.resolve() : new Promise(done => { const f = () => { if (document.visibilityState !== 'hidden') { document.removeEventListener('visibilitychange', f); done(); } }; document.addEventListener('visibilitychange', f); });
/** A list that keeps only its first few and its last few entries. */
export function shortList(most = 40) { const a = []; Object.defineProperty(a, 'push', { value(...x) { for (const v of x) { if (a.length >= most) a.splice(most >> 1, 1); a[a.length] = v; } return a.length; } }); return a; }
