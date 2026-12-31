// An engine that keeps count, pixel by pixel as it draws, of how far its picture is from each real capture.
// Used where a search has to look at millions of steps (basins) or inside a step (captures taken while running).
import { Magnets91 } from '../../src/worlds/pendulum/x1991/magnets91.js';
export class Probe extends Magnets91 {
  watch(caps) { this.caps = caps.map(([name, p]) => ({ name, p, best: 1e9, at: 0 })); this.recount(); }
  recount() { for (const c of this.caps) { let d = 0; for (let y = 0; y < 480; y++) for (let x = 151; x < 640; x++) if (c.p[y * 640 + x] !== this.fb[y * 640 + x]) d++; c.d = d; } }
  put(x, y, c, xor) {
    if (!this.caps) return super.put(x, y, c, xor);
    if (x < 151 || x > 639 || y < 0 || y > 479) return super.put(x, y, c, xor);
    const i = y * 640 + x, a = this.fb[i], b = xor ? a ^ c : c; if (a === b) return;
    this.fb[i] = b; for (const k of this.caps) k.d += (k.p[i] === a) - (k.p[i] === b);
  }
  rect(...a) { super.rect(...a); if (this.caps && a[2] > 150) this.recount(); }
  note() { for (const c of this.caps || []) if (c.d < c.best) { c.best = c.d; c.at = this.steps; } }
  showball(...a) { super.showball(...a); if (this.fine) this.note(); }
  jxpixel(...a) { super.jxpixel(...a); if (this.fine) this.note(); }
  jxbresen(...a) { super.jxbresen(...a); if (this.fine) this.note(); }
}
