// When a panel opens, the picture moves aside. Opened and shut in quick turn,
// that makes large parts of the picture flash. This holds the picture still
// instead: a change is followed at once if nothing changed in the last second;
// otherwise only after the panel has stood still for a second. So the picture
// never sets off more than once a second, also when it jumps ("calm").
//
//   const hold = makeHold(0);            // the value at the start
//   const aim = hold(covered, seconds);  // every picture, with real seconds
//
// Feed it the AIM of the movement, before any easing, and a clock that goes on
// during Pause. SECONDS, not milliseconds. A number or a list of numbers; a list
// is copied, so changing yours later does no harm. ONE hold per world for all
// that moves: two holds can set off one after the other.
const copy = v => (typeof v === 'number' ? v : Array.from(v));
const near = (a, b) => (typeof a === 'number' ? Math.abs(a - b) < 1e-3
  : a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-3));
export function makeHold(first, { still = 1, same = near } = {}) {
  let shown = copy(first), want = copy(first), changed = -Infinity, moved = -Infinity;
  return (next, now) => {
    const quiet = now - changed >= still;
    if (!same(next, want)) { want = copy(next); changed = now; }
    if (quiet && now - moved >= still && !same(shown, want)) { shown = want; moved = now; }
    return shown;
  };
}

// The panel itself is light paper over a third of the window, so it must not
// flash either. Ask before every opening or shutting, by whatever key or button:
//   const may = makeGate();  ...  if (event.repeat || !may(seconds)) return;
// A press sooner than .3 s after the last one that counted does nothing, so no
// more than about three changes a second, one and a half flashes, are possible.
export function makeGate(least = .3) {
  let last = -Infinity;
  return now => { if (now - last < least) return false; last = now; return true; };
}
