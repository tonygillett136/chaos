// A small pen-and-ink graph that fits a single row. One series, so one ink. Every point is in the text beneath it for a screen reader, and under the pointer for everyone else.
const NS = 'http://www.w3.org/2000/svg';
export const W = 270, H = 60, X0 = 54, X1 = 262, Y0 = 6, Y1 = 43;
export const mk = (n, a, t) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; return e; };
export const sup = e => `10${String(e).replace(/[-0-9]/g, c => c === '-' ? '\u207b' : '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'[+c])}`;
export function frame(title, table) {
  const box = document.createElement('figure'); box.className = 'mp-plot';
  const svg = mk('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, 'aria-hidden': 'true' }), t = document.createElement('figcaption'), read = document.createElement('span'); read.className = 'mp-plotread'; read.setAttribute('aria-hidden', 'true');
  t.className = 'mp-sr'; t.textContent = `${title}. ${table}`; box.append(svg, read, t); return { box, svg, read };
}
export const line = (svg, a, b, c, d, k = 'rule') => svg.append(mk('line', { x1: a, y1: b, x2: c, y2: d, class: k }));
export function hover(svg, read, pts, text) {
  const dot = mk('circle', { r: 4, class: 'mark', visibility: 'hidden' }), hair = mk('line', { y1: Y0, y2: Y1, class: 'hair', visibility: 'hidden' }); svg.append(hair, dot);
  svg.addEventListener('pointermove', e => { if (!pts.length) return; const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W; const p = pts.reduce((a, b) => Math.abs(b.px - x) < Math.abs(a.px - x) ? b : a);
    dot.setAttribute('cx', p.px); dot.setAttribute('cy', p.py); hair.setAttribute('x1', p.px); hair.setAttribute('x2', p.px); dot.removeAttribute('visibility'); hair.removeAttribute('visibility'); read.textContent = text(p); });
  svg.addEventListener('pointerleave', () => { dot.setAttribute('visibility', 'hidden'); hair.setAttribute('visibility', 'hidden'); read.textContent = ''; });
}
