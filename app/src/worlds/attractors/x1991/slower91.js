// The limit on flashing where the picture itself draws over the same places again and again. There the page shows a new picture at most every 220 ms: five pictures in a second
// cannot give any place three flashes from light to dark and back. The program behind the picture goes on at its own speed.
// Only what we have counted place by place stays smooth: the speeds of a 1991 computer, with the displays, shapes and layouts as they come (tests/x1991/places91.test.mjs).
// Another setting, random or shifted colours, a loaded file, a faster speed, or a third key within a second, colour keys too: all of these are slowed.
export const APART = 220, SLOWER = 'The picture changes less often here, to avoid rapid flashing.'; const SOON = 1000, FRAME = 15.5, MOVES = new Set([' ', 'Stop', 'Run', 'Step', 'Shift+Space', 'Up', 'Down', 'Left', 'Right', 'Home', 'End', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);
export class Slower91 {
  // counted: the keys after which the picture was still counted; 'all' for a program that was counted in every setting; nothing for one that was never counted
  constructor(counted = null) { this.counted = counted; this.other = this.mixed = false; this.before = this.pressed = this.hurry = this.shown = -1e9; }
  begin(now) { this.other = false; this.soon(now); }
  soon(now) { if (now - this.before < SOON) this.hurry = now + SOON; this.before = this.pressed; this.pressed = now; }      // one press can clear a picture and draw it again, which is a whole flash
  key(k, now) { if (MOVES.has(k)) return; this.soon(now); if (!this.counted?.includes(k)) this.set(); }
  set() { this.other = true; }
  // While the colours move by themselves, and for a second after: each place kept to the limit, but the mean colour of neighbouring places did not.
  both(now) { this.hurry = Math.max(this.hurry, now + SOON); }
  twin() { return Object.assign(new Slower91(), this); }
  slow(speed) { return this.counted !== 'all' && (!this.counted || this.other || this.mixed || !speed || speed > 1); }
  // True while the picture on the screen has to stay. Faster screens get 60 pictures a second at most (FRAME, in ms): at 120, some places flashed that do not at 60. Otherwise the page shows the new one.
  holds(speed, now) { if ((this.slow(speed) || now < this.hurry) && now - this.shown < APART || now - this.shown < FRAME) return true; this.shown = now; return false; }
}
