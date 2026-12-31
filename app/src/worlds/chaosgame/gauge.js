// What gives way on a slower machine: the size the sand is drawn at. Judged by the gaps between frames, never by the machine's name.
// Copied from app/src/worlds/attractors/gauge.js on 31 December 2026; only SHARES may differ. A smaller size is only given up on when the smallest has been tried; nothing is settled for good, for it may only have been a busy moment: each new try comes after twice as long.
export const SHARES = [1, .8, .64, .5];
export function createGauge({ slow = 19.5, quick = 17.4, many = 40, wait = 12e3 } = {}) {
  let tier = 0, gaps = [], last = 0, bad = 0, first = 0, start = 0, steps = 0, locked = false, since = 0, tried = 0, grown = -1e9, held = 0;
  return {
    get tier() { return tier; }, get share() { return SHARES[tier]; }, get locked() { return locked; },
    /** now: milliseconds; busy: true while something out of the ordinary goes on, which is not to be judged. */
    tick(now, busy = false) {
      const gap = now - last; last = now; if (busy || gap > 250 || gap <= 0) { gaps = []; return tier; } if (locked && now > held) { locked = false; bad = steps = 0; gaps = []; } gaps.push(gap); if (gaps.length < many || locked) { if (gaps.length > many) gaps.shift(); return tier; } const m = gaps.sort((a, b) => a - b)[many >> 1]; gaps = [];
      if (m > slow) { if (++bad < 2) return tier; bad = 0; if (now - grown < 8e3 && !steps && tier < SHARES.length - 1) { tier++; since = now; return tier; }                       // let grow, and that was too much: back
        if (tier === SHARES.length - 1 && steps && m > first * .93) { tier = start; locked = true; steps = 0; held = now + 5 * wait * 2 ** Math.min(tried++, 4); return tier; }            // as small as it goes and no quicker: the drawing is not what holds it up. Put it back
        if (tier < SHARES.length - 1) { if (!steps) { first = m; start = tier; } tier++; steps++; since = now; } }
      else { bad = 0; steps = 0; if (tier && m < quick && now - since > wait * 2 ** Math.min(tried, 5)) { tier--; tried++; since = grown = now; } } return tier;
    },
  };
}
