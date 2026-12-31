// A stand-in for picture.js, for the demo page and the tests only: flat 2D drawing, same calls, same projection as look3's high camera.
import { WHOLE } from '../../src/worlds/pendulum/ui/view.js';
import { kind } from '../../src/worlds/pendulum/ui/names.js';
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), nrm = a => a.map(v => v / Math.hypot(...a)), crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export function createStandIn(canvas, { image } = {}) {
  let rules = null, view = { x: 0, y: 0, w: null }, map = {}, held = null, wipe = 0; const calls = { setRules: 0, setView: 0, setMap: 0, setHeld: 0 }, trails = new Map();
  const cam = { o: [0, 3.35, -2.45], t: [0, -.02, .06], f: 2.25 }, g = canvas.getContext('2d'), img = image && Object.assign(new Image(), { src: image });
  const basis = () => { const f = nrm(sub(cam.t, cam.o)), r = nrm(crs([0, 1, 0], f)); return [f, r, crs(f, r)]; }, F = () => cam.f * Math.min(1, innerWidth / innerHeight / 1.25);
  const s = () => (view.w ?? WHOLE) / WHOLE, proj3 = p => { const [f, r, u] = basis(), d = sub(p, cam.o), z = dot(d, f); return z <= .05 ? null : [innerWidth / 2 + dot(d, r) / z * F() * innerHeight / 2, innerHeight / 2 - dot(d, u) / z * F() * innerHeight / 2]; };
  const project = (x, y) => proj3([(x - view.x) / s(), 0, (y - view.y) / s()]);
  function pickNow(cx, cy) { const [f, r, u] = basis(), a = (cx - innerWidth / 2) / (innerHeight / 2) / F(), b = (innerHeight / 2 - cy) / (innerHeight / 2) / F(), d = f.map((v, i) => v + r[i] * a + u[i] * b); if (d[1] >= -.01) return null; const t = -cam.o[1] / d[1], X = cam.o[0] + d[0] * t, Y = cam.o[2] + d[2] * t; if (Math.hypot(X, Y) > 4.4) return null; return { x: view.x + X * s(), y: view.y + Y * s(), magnet: null }; }
  return {
    calls, ready: true, stats: {}, project, get state() { return { rules, view, map, held, wipe }; },
    pick: (x, y) => new Promise(r => setTimeout(() => r(pickNow(x, y)), 12)),       // answers late, as a real read-back does
    setRules(r) { rules = r; calls.setRules++; }, setView(v) { view = v; calls.setView++; }, setMap(m) { map = m; calls.setMap++; }, setHeld(r, w) { held = r; wipe = w; calls.setHeld++; }, setCamera() {}, keepFurrows() {}, returnFurrows() {},
    frame({ runs = [] }) {
      const k = devicePixelRatio, W = innerWidth, H = innerHeight; if (canvas.width !== W * k) canvas.width = W * k; if (canvas.height !== H * k) canvas.height = H * k; g.setTransform(k, 0, 0, k, 0, 0);
      const plain = view.w == null && rules?.magnets.length === 3 && rules.magnets.every((m, i) => Math.abs(m.x - [0, -.8660254, .8660254][i]) < 1e-6);
      g.fillStyle = '#85766a'; g.fillRect(0, 0, W, H); if (img?.complete && img.naturalWidth) { const sc = F() / 2.25 * H / img.naturalHeight, w = img.naturalWidth * sc, h = img.naturalHeight * sc; g.drawImage(img, (W - w) / 2, (H - h) / 2, w, h); { const X = (W - w) / 2, Y = (H - h) / 2; g.drawImage(img, 1500, 1270, 330, 120, X + 60 * sc, Y + 1240 * sc, 330 * sc, 120 * sc); } if (!plain) { g.fillStyle = '#85766ae8'; g.fillRect(0, 0, W, H); } }
      if (!plain && rules) for (const m of rules.magnets) { const p = project(m.x, m.y), e = project(m.x + .22, m.y), n = kind(m.id); if (!p) continue; const r = Math.min(400, e[0] - p[0]); g.fillStyle = '#0006'; g.beginPath(); g.ellipse(p[0] + r * .7, p[1] + r * .6, r, r * .5, .6, 0, 7); g.fill(); g.beginPath(); g.ellipse(p[0], p[1], r, r * .8, 0, 0, 7); g.fillStyle = m.q < 0 ? '#85766a' : n.colour; g.fill(); g.lineWidth = 5; g.strokeStyle = n.colour; g.stroke(); }
      for (const r of runs) { const x = r.p[0] + (r.s[0] - r.p[0]) * r.frac, y = r.p[1] + (r.s[1] - r.p[1]) * r.frac, p = project(x, y); if (!p) continue; const t = trails.get(r.id) ?? []; trails.set(r.id, t); if (!r.done) t.push([x, y]); g.beginPath(); for (const q of t.slice(-500)) { const a = project(...q); a && g.lineTo(...a); } g.strokeStyle = '#3a2f2688'; g.lineWidth = 5; g.stroke(); const b = g.createRadialGradient(p[0] - 6, p[1] - 28, 2, p[0], p[1] - 22, 20); b.addColorStop(0, '#fff'); b.addColorStop(.4, '#9aa1ab'); b.addColorStop(1, '#2c2f35'); g.fillStyle = b; g.beginPath(); g.arc(p[0], p[1] - 22, 18, 0, 7); g.fill(); }
      if (held) { g.fillStyle = '#ffffff14'; g.fillRect(0, 0, W * wipe, H); }
    },
  };
}
