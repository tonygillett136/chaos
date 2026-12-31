// How many pixels to draw. Down only when two things are true together: our own picture costs more than the budget, and frames are really
// arriving late. Late frames alone may be another program's doing. High milliseconds alone mean nothing: with time to spare the graphics
// chip slows down to fill the frame, and a picture that needs 5 ms has been seen to report 13. Up again when the next size would fit with room to spare. After an up that did not
// last, it waits twice as long before trying again, so it cannot pump.
export const TIERS = [.5, .6, .72, .85, 1];
export function createTiers({ over = 13, tardy = .1, under = 11.5, samples = 45, settle = 2000, patience = 5000 } = {}) {
  let at = TIERS.length - 1, seen = [], changed = -1e9, wait = patience, wentUp = -1e9, fitSince = null;
  const middle = () => [...seen].sort((a, b) => a - b)[seen.length >> 1], move = (to, now) => { at = to; seen = []; changed = now; fitSince = null; };
  let blind = 30000, checked = -1e9, tried = -1e9;
  return {
    /** Without graphics timers: the share of the last ninety frames that came late, every so often. Down when a quarter are late; up only after half a minute (then twice as long each time it does not last) with hardly any. */
    late(share, now) {
      if (now - checked < settle) return false;
      if (share > .25 && at > 0) { if (now - tried < 20000) blind = Math.min(600000, blind * 2); move(at - 1, now); checked = now; return true; }
      if (share > .02 || at === TIERS.length - 1) { fitSince = null; return false; } fitSince ??= now; if (now - fitSince < blind) return false; tried = checked = now; move(at + 1, now); return true;
    },
    get scale() { return TIERS[at]; }, get cost() { return seen.length ? middle() : null; },
    /** One measured cost in milliseconds, at a time in milliseconds; late is the share of recent frames that came late. Returns true if the size changed. */
    feed(ms, now, late = 1) {
      seen.push(ms); if (seen.length > samples) seen.shift(); if (seen.length < samples || now - changed < settle) return false;
      const cost = middle();
      if (cost > over && late > tardy && at > 0) { if (now - wentUp < 20000) wait = Math.min(120000, wait * 2); move(at - 1, now); return true; }
      const next = at + 1 < TIERS.length ? cost * (TIERS[at + 1] / TIERS[at]) ** 2 : Infinity; if (next >= under) { fitSince = null; return false; }
      fitSince ??= now; if (now - fitSince < wait) return false; wentUp = now; move(at + 1, now); return true;
    },
  };
}

/** How large to draw on a canvas that takes up this box on the page. A small window on a plain screen is drawn at up to twice its size, where the pixels allow. lines: how fine the picture is once it is on the screen. */
export function sizeFor(box, { most, tier = 1, scale = null, dpr = globalThis.devicePixelRatio || 1 }) {
  const cw = Math.max(1, box.width * dpr), ch = Math.max(1, box.height * dpr), k = scale ?? Math.min(dpr < 1.5 ? 2 : 1, Math.sqrt(most / (cw * ch))) * tier;
  return { width: Math.max(1, Math.round(cw * k)), height: Math.max(1, Math.round(ch * k)), lines: Math.min(ch, ch * k) };
}
