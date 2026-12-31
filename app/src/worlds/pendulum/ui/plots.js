// Two small pen-and-ink graphs that fit the single row: how a pair parts, and how often a small nudge changes the ending.
// One series each, so one ink. Every point is in the text beneath them for a screen reader, and under the pointer for everyone else.
import { num, secs } from './lines.js';
import { mk, sup, frame, line, hover, H, X0, X1, Y0, Y1 } from '../../../engine/ui/plot.js';
import { SPEED } from '../model/physics.js';
import { TIME_RAMP, toLinear } from '../picture/pigments.js';
// pts: [[time, distance]...]; parted: time or null
export function partingPlot(pts, parted) {
  pts = pts.filter(p => p[1] > 0 && Number.isFinite(p[1]));
  const { box, svg, read } = frame('Distance between the two weights over time. Each line up means a hundred times further apart.', pts.filter((_, i) => i % Math.ceil(pts.length / 8) === 0).map(p => `${num(p[1])} at ${secs(p[0])}`).join(', '));
  if (!pts.length) return box; pts = pts.map(p => [p[0] / SPEED, p[1]]); if (parted != null) parted /= SPEED;
  const T = Math.max(1, pts.at(-1)[0]), l = pts.map(p => Math.log10(p[1])), lo = Math.floor(Math.min(...l)), hi = Math.max(1, Math.ceil(Math.max(...l))), x = t => X0 + (X1 - X0) * t / T, y = v => Y1 - (Y1 - Y0) * (v - lo) / (hi - lo);
  for (const e of new Set([lo, 0])) { line(svg, X0, y(e), X1, y(e)); svg.append(mk('text', { x: X0 - 5, y: y(e) + 4.5, 'text-anchor': 'end' }, e ? sup(e) : '1')); }
  if (parted != null) { line(svg, x(parted), Y0, x(parted), Y1, 'hair'); }
  const tick = T > 12 ? 5 : 2; for (let t = 0; t <= T; t += tick) svg.append(mk('text', { x: x(t), y: H - 2, 'text-anchor': 'middle' }, t));
  svg.append(mk('text', { x: X0 + 4, y: 11, class: 'say' }, 'apart'), mk('text', { x: X1, y: Y1 - 3, 'text-anchor': 'end', class: 'say' }, 'seconds'));
  const step = Math.max(1, Math.floor(pts.length / 260)), at = pts.map((p, i) => ({ t: p[0], d: p[1], px: x(p[0]), py: y(l[i]) })).filter((_, i) => i % step === 0);
  svg.append(mk('path', { class: 'pen', d: 'M' + at.map(p => `${p.px.toFixed(1)} ${p.py.toFixed(1)}`).join('L') })); hover(svg, read, at, p => `${num(p.d)} apart at ${num(p.t)} s`); return box;
}
// The colours of 'how long', with figures. shade() is the picture's own rule (picture/wgsl/sheet.js, main); tests/ui/units.mjs checks that the two still agree.
export const shade = t => .8 * (1 - Math.exp(-((t / 11) ** 1.3))) + .2 * Math.log2(1 + t) / 6;
export function timeScale() {
  const box = document.createElement('div'), lin = TIME_RAMP.map(toLinear), css = x => { const k = x * 4, i = Math.min(3, Math.floor(k)); return `rgb(${lin[i].map((c, j) => { const v = c + (lin[i + 1][j] - c) * (k - i); return Math.round(255 * Math.min(1, Math.max(0, v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055))); })})`; };
  box.className = 'mp-scale'; box.setAttribute('role', 'img'); box.setAttribute('aria-label', 'How long the weight takes to stop, from pale (soon) to dark (late), with marks at 2, 4, 8 and 30 seconds.');
  const bar = document.createElement('i'); bar.style.background = `linear-gradient(90deg,${Array.from({ length: 17 }, (_, i) => css(i / 16))})`; box.append(bar);
  for (const s of [2, 4, 8, 30]) { const b = document.createElement('b'); b.textContent = s === 30 ? '30 s' : s; b.style.left = `${(100 * shade(s * SPEED)).toFixed(1)}%`; box.append(b); } return box;
}
// pts: [{size, share, n, flips, lo, hi}]
export function aimPlot(pts) {
  pts = pts.filter(p => p.n > 0).sort((a, b) => a.size - b.size);
  const { box, svg, read } = frame('How often the ending changed, by the size of the change', pts.map(p => `change ${num(p.size)}: ${num(100 * p.share)} per cent of ${p.n}, ${p.flips} changed`).join('; '));
  if (!pts.length) return box;
  const s = pts.map(p => Math.log10(p.size)), a = Math.min(...s) - .3, b = Math.max(...s) + .3, lo = Math.min(-3, ...pts.filter(p => p.share > 0).map(p => Math.floor(Math.log10(Math.max(p.lo || p.share, 1e-6))))), x = v => X0 + (X1 - X0) * (v - a) / (b - a || 1), y = v => Y1 - (Y1 - Y0) * (Math.max(lo, Math.log10(Math.max(v, 1e-9))) - lo) / -lo;
  for (const e of [0, Math.round(lo / 2), lo]) { line(svg, X0, y(10 ** e), X1, y(10 ** e)); svg.append(mk('text', { x: X0 - 5, y: y(10 ** e) + 4.5, 'text-anchor': 'end' }, `${num(100 * 10 ** e)}%`)); }
  svg.append(mk('text', { x: X0 + 4, y: 11, class: 'say' }, 'changed'), mk('text', { x: X1, y: Y1 - 3, 'text-anchor': 'end', class: 'say' }, 'change'));
  const at = pts.map((p, i) => ({ ...p, px: x(s[i]), py: y(p.share) })); at.forEach((p, i) => { svg.append(mk('text', { x: p.px, y: H - 2, 'text-anchor': 'middle' }, num(p.size))); if (p.hi != null) line(svg, p.px, y(p.lo), p.px, y(p.hi), 'bar'); svg.append(mk('circle', { cx: p.px, cy: p.py, r: 3.2, class: p.share ? 'mark' : 'none' })); });
  hover(svg, read, at, p => `${num(100 * p.share)}%: ${p.flips} of ${p.n}`); return box;
}
