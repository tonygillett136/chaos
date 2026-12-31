// What gives way on a slower machine: the size the sand is drawn at. Judged by the gaps between frames, never by the machine's name.
// Copied from app/tests/attractors/snaps/dev (the Attractors' gauge) on 31 December 2026; ours differs in SHARES and in a wait of 20 s: with 12 it changes size five times when the eye is brought near for a minute, with 20 three times. A smaller size is only given up on when the smallest has been tried; nothing is settled for good, for it may only have been a busy moment. A try that fails doubles the wait for the next, up to a minute; half a minute held at full size forgives the past.
export const SHARES = [1, .8, .64, .5];
export function createGauge({ slow = 18.4, quick = 17.4, many = 40, wait = 20e3, most = 60e3, forgive = 30e3 } = {}) {
  let tier = 0, gaps = [], last = 0, bad = 0, first = 0, start = 0, steps = 0, locked = false, since = 0, tried = 0, grown = -1e9, held = 0, stuck = 0, eager = false;
  return {
    get tier() { return tier; }, get share() { return SHARES[tier]; }, get locked() { return locked; },
    /** The picture has become easier, for the eye has drawn off: try the larger sizes at once, and stop at the first that is too much. */
    lighter() { eager = true; tried = 0; },
    /** now: milliseconds; busy: true while something out of the ordinary goes on, which is not to be judged. */
    tick(now, busy = false) {
      const gap = now - last; last = now; if (busy || gap > 250 || gap <= 0) { gaps = []; return tier; } if (locked && now > held) { locked = false; bad = steps = 0; gaps = []; } gaps.push(gap); if (gaps.length < many || locked) { if (gaps.length > many) gaps.shift(); return tier; } const m = gaps.sort((a, b) => a - b).slice(0, many - 2).reduce((s, v) => s + v, 0) / (many - 2); gaps = []; // the mean without the two longest: when the chip is a little too slow, most gaps are right and every fourth picture is missing, which the middle one of them does not show (the engineer, round 3)
      if (m > slow) { if (++bad < 2) return tier; bad = 0; eager = false; if (now - grown < 8e3 && !steps && tier < SHARES.length - 1) { tier++; tried++; since = now; return tier; }                       // let grow, and that was too much: back
        if (tier === SHARES.length - 1 && steps && m > first * .93) { tier = start; locked = true; steps = 0; held = now + 5 * wait * 2 ** Math.min(stuck++, 4); return tier; }            // as small as it goes and no quicker: the drawing is not what holds it up. Put it back
        if (tier < SHARES.length - 1) { if (!steps) { first = m; start = tier; } tier++; steps++; since = now; } }
      else { bad = 0; steps = 0; if (tier && m < quick && now - since > (eager ? 1500 : Math.min(wait * 2 ** tried, most))) { tier--; since = grown = now; } if (!tier) { eager = false; if (now - grown > forgive) tried = 0; } } return tier;
    },
  };
}
