// The ghost hand: a ring that closes on the sand, once, where the show is about to let go. It is a picture of the gesture and takes no presses.
export function createHand(picture, root = globalThis.document?.body) {
  if (!root) return { tap() {}, away() {}, dispose() {} };
  const e = document.createElement('div'); let run = null;
  e.setAttribute('aria-hidden', 'true');
  e.style.cssText = 'position:fixed;left:0;top:0;width:64px;height:64px;margin:-32px;border-radius:50%;border:3px solid #f4ecd9;box-shadow:0 0 0 1px #0006,inset 0 0 0 1px #0004;opacity:0;pointer-events:none;box-sizing:border-box';
  root.append(e);
  return {
    tap(x, y, calm) {
      const p = picture.project(x, y); if (!p) return;
      e.style.left = p[0] + 'px'; e.style.top = p[1] + 'px'; run?.cancel();
      const k = (opacity, scale, offset) => ({ opacity, offset, transform: `scale(${calm ? 0.8 : scale})` });
      run = e.animate([k(0, 1.7, 0), k(1, 0.6, 0.45), k(1, 0.6, 0.65), k(0, 1.5, 1)], { duration: 1600, easing: 'ease-in-out' });
    },
    away() { run?.cancel(); },
    dispose() { run?.cancel(); e.remove(); },
  };
}
