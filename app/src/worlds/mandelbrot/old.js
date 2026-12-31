// The 1991 screen: 640 by 480 in sixteen colours, its own rules, its own ten colours, and the picture arriving in four passes. No graphics chip needed.
import { OLD } from './words.js';
import { PALETTE, SCREEN, count91, band, spot91, passes } from './model/rules91.js';
/** A line of words cut into rows that fit beside the picture. */
export const rows = (g, text, wide) => text.split(' ').reduce((a, w) => { const last = a.at(-1), t = last ? last + ' ' + w : w; if (g.measureText(t).width <= wide || !last) a[a.length - 1] = t; else a.push(w); return a; }, ['']);
export const FONT = '14px Menlo,monospace', MARGIN = SCREEN.left - 10;
export const old1991 = ({ root, onClose }) => {
  const box = document.createElement('div'); box.style.cssText = 'position:fixed;inset:0;background:#000;display:grid;place-items:center;z-index:5'; const c = document.createElement('canvas'); c.width = 640; c.height = 480; c.tabIndex = 0; c.style.cssText = 'height:min(100vh,75vw);aspect-ratio:4/3;image-rendering:pixelated;outline:0;cursor:pointer'; box.append(c); const g = c.getContext('2d'); let going = 0, shown = false;
  const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } }, close = () => { if (!shown) return; shown = false; going++; box.remove(); removeEventListener('keydown', key, true); onClose?.(); }; box.addEventListener('click', () => close());
  return {
    get shown() { return shown; }, close, dispose() { close(); },
    open(p) {
      if (!shown) { root.append(box); addEventListener('keydown', key, true); shown = true; } c.focus(); const me = ++going; g.fillStyle = PALETTE[1]; g.fillRect(0, 0, 640, 480); g.fillStyle = '#000'; g.fillRect(SCREEN.left, 0, SCREEN.wide, SCREEN.high); g.fillStyle = PALETTE[14]; g.font = FONT; g.fillText(p.name, SCREEN.left, 475); rows(g, OLD.back, MARGIN).forEach((t, i) => g.fillText(t, 4, 16 + 18 * i));
      const all = passes(); (function some() { if (me !== going) return; const until = performance.now() + 12; let r; while (performance.now() < until) { r = all.next(); if (r.done) return; const [i, j, , tile] = r.value; g.fillStyle = PALETTE[band(count91(p, ...spot91(p, i, j)))]; g.fillRect(SCREEN.left + i, j, Math.min(tile, SCREEN.wide - i), Math.min(tile, SCREEN.high - j)); } setTimeout(some, 0); })();
    },
  };
};
