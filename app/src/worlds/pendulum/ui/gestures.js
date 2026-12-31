// What a press means. One small state machine for mouse, pen and touch; it knows nothing about pictures.
// Rules (review_board/design_r1/explorer.md section d, 4):
//  - The meaning is settled when the finger goes DOWN. Something stopping under a finger cannot change it.
//  - Down on a magnet takes the magnet, anywhere else takes the bob. Moved less than the slop is a tap.
//  - Tapping a magnet is a guess while something swings, its own row when all is still, and nothing in the moment between.
//  - A second finger turns any press into a zoom, and drops nothing. Nothing else starts until every finger is up.
//  - Leaving, losing the pointer, or Escape drops nothing and puts a dragged magnet back.
//  - Where a double press has a meaning (strip open), a tap waits 280 ms for its partner. Nowhere else.
export const SLOP = { mouse: 5, pen: 7, touch: 10 }, LONG = 400, DOUBLE = 280, NEAR = 24, LIFT = 60;

export function createGestures(el, on, { signal, setTimer = (f, t) => setTimeout(f, t), clearTimer = t => clearTimeout(t) } = {}) {
  const P = new Map(); let g = null, dead = false, wait = null;
  const mid = () => { const [a, b] = [...P.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)) }; };
  // On touch the bob rises above the finger as it is dragged, so the finger does not hide it; an unmoved tap lands under the finger.
  const lift = () => g.touch ? Math.min(LIFT, Math.max(0, g.far - SLOP.touch) * 1.5) : 0;
  const stopLong = () => { if (g?.long) { clearTimer(g.long); g.long = 0; } };
  const cancel = () => { if (!g) return; stopLong(); const k = g; g = null; on.cancel?.(k.mode); };
  const flush = () => { if (!wait) return; clearTimer(wait.timer); const w = wait; wait = null; on.drop(w.x, w.y); };

  function down(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.pointerType === 'touch') e.preventDefault();
    const swallow = on.any?.(e.pointerType);                               // the press that ends the demonstration does only that
    P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (swallow) dead = true;
    try { el.setPointerCapture(e.pointerId); } catch { /* a synthetic pointer */ }
    if (P.size === 2 && !dead && g?.mode !== 'pan') { flush(); cancel(); dead = true; const m = mid(); g = { mode: 'pinch', m }; on.pinchStart?.(m); return; }
    if (P.size > 1 || dead) return;
    const x = e.clientX, y = e.clientY, touch = e.pointerType === 'touch';
    g = { id: e.pointerId, x0: x, y0: y, x, y, far: 0, touch, slop: SLOP[e.pointerType] ?? 7, moved: false };
    if (on.panning?.()) { g.mode = 'pan'; flush(); on.panStart?.(x, y); return; }
    if (e.shiftKey || on.throwing?.()) { g.mode = 'throw'; flush(); on.aim(x, y, 0); return; }
    const m = on.hit(x, y);
    if (m != null) {
      flush(); g.mode = 'magnet'; g.magnet = m; g.means = on.meaning(m); on.magnetDown?.(m, g.means);
      if (touch) { const k = g; g.long = setTimer(() => { if (g === k && !k.moved) { k.long = 0; k.done = true; on.options(m); } }, LONG); }
      return;
    }
    g.mode = 'bob'; g.second = !!wait && Math.hypot(wait.x - x, wait.y - y) <= NEAR; if (wait && !g.second) flush();
    if (wait) clearTimer(wait.timer);
    on.aim(x, y, 0);
  }
  function move(e) {
    const p = P.get(e.pointerId); if (!p) return; p.x = e.clientX; p.y = e.clientY;
    if (g?.mode === 'pinch') { if (P.size >= 2) on.pinch?.(mid(), g.m); return; }
    if (!g || g.id !== e.pointerId) return;
    g.x = e.clientX; g.y = e.clientY; g.far = Math.max(g.far, Math.hypot(g.x - g.x0, g.y - g.y0));
    if (!g.moved && g.far > g.slop) { g.moved = true; stopLong(); if (g.mode === 'magnet' && !g.done) on.magnetStart?.(g.magnet, g.x0, g.y0); }
    if (g.mode === 'pan') on.pan?.(g.x, g.y);
    else if (g.mode === 'throw') on.throwAim?.(g.x0, g.y0, g.x, g.y);
    else if (g.mode === 'magnet') { if (g.moved && !g.done) on.magnetMove?.(g.magnet, g.x, g.y); }
    else if (g.mode === 'bob' && g.moved) on.aim(g.x, g.y, lift());
  }
  function up(e) {
    if (!P.delete(e.pointerId)) return;
    if (dead) { if (g?.mode === 'pinch') { g = null; on.pinchEnd?.(); } if (!P.size) dead = false; return; }
    if (!g || g.id !== e.pointerId) return;
    g.x = e.clientX; g.y = e.clientY; stopLong(); const k = g, up = lift(); g = null;
    if (k.mode === 'pan') return on.panEnd?.();
    if (k.mode === 'throw') return k.moved ? on.throw(k.x0, k.y0, k.x, k.y) : on.drop(k.x0, k.y0);
    if (k.mode === 'magnet') { if (k.done) return; return k.moved ? on.magnetEnd?.(k.magnet) : on.magnetTap(k.magnet, k.means); }
    if (k.moved) { flush(); return on.drop(k.x, k.y - up); }
    if (k.second && wait) { wait = null; return on.double(k.x0, k.y0); }
    if (on.doubles?.()) { wait = { x: k.x0, y: k.y0 }; wait.timer = setTimer(flush, DOUBLE); return; }
    on.drop(k.x0, k.y0);
  }
  function lost(e) { if (!P.delete(e.pointerId)) return; if (dead) { if (g?.mode === 'pinch') { g = null; on.pinchEnd?.(); } if (!P.size) dead = false; } else if (g?.id === e.pointerId) { flush(); cancel(); } }
  const o = { signal };
  el.addEventListener('pointerdown', down, o); el.addEventListener('pointermove', move, o); el.addEventListener('pointerup', up, o);
  el.addEventListener('pointercancel', lost, o); el.addEventListener('lostpointercapture', lost, o);
  el.addEventListener('contextmenu', e => e.preventDefault(), o);
  return { cancel: () => { const was = !!g; if (g) { cancel(); if (P.size) dead = true; } return was; }, get mode() { return g?.mode ?? null; }, dispose() { flush(); cancel(); } };
}
