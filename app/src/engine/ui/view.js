// Turning screen places into places on a flat bed and back, and the arithmetic of zooming. Pure: `project` is passed in.
const ok = p => p && Number.isFinite(p[0]) && Number.isFinite(p[1]);
/** WHOLE: the width of the whole bed; MINW: the closest a view may come. */
export const viewOn = ({ WHOLE, MINW }) => {
  const width = v => v?.w ?? WHOLE;

  // Which place on the bed is drawn at this screen point? Newton's method on the picture's own projection.
  function unproject(project, sx, sy, view) {
    const w = width(view), e = w * 1e-3; let x = view?.x ?? 0, y = view?.y ?? 0;
    for (let i = 0; i < 24; i++) {
      const p = project(x, y), a = project(x + e, y), b = project(x, y + e);
      if (!ok(p) || !ok(a) || !ok(b)) return null;
      const dx = sx - p[0], dy = sy - p[1];
      if (Math.hypot(dx, dy) < .02) return { x, y };
      const ax = (a[0] - p[0]) / e, ay = (a[1] - p[1]) / e, bx = (b[0] - p[0]) / e, by = (b[1] - p[1]) / e, d = ax * by - bx * ay;
      if (!d || !Number.isFinite(d)) return null;
      let mx = (dx * by - bx * dy) / d, my = (ax * dy - dx * ay) / d;
      const m = Math.hypot(mx, my), top = w * .4; if (m > top) { mx *= top / m; my *= top / m; }   // short strides, so it cannot jump over the horizon
      x += mx; y += my;
      if (Math.hypot(x - (view?.x ?? 0), y - (view?.y ?? 0)) > w * 3) return null;
    }
    return null;
  }
  // Keep `anchor` (a bed point) under the unit place u after changing the width. Unit place: (point - centre) / width.
  function zoomed(view, anchor, u, w) {
    if (w >= WHOLE * .98) return { x: 0, y: 0, w: null };
    w = Math.max(MINW, w);
    const lim = (WHOLE - w) / 2, c = v => Math.min(lim, Math.max(-lim, v));
    return { x: c(anchor.x - u.x * w), y: c(anchor.y - u.y * w), w };
  }
  const unit = (view, p) => ({ x: (p.x - (view?.x ?? 0)) / width(view), y: (p.y - (view?.y ?? 0)) / width(view) });
  return { width, unproject, zoomed, unit };
};
// Eighths of a circle without sine or cosine, so a link replays the same on any machine.
const H = Math.SQRT1_2, D = [[1, 0], [H, H], [0, 1], [-H, H], [-1, 0], [-H, -H], [0, -1], [H, -H]];
export const dir = t => D[((Math.round(t) % 8) + 8) % 8];
