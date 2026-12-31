// A printed number that is also a field. Enter commits, arrows step, Shift ten times, Alt a tenth, Escape puts it back.
// With a mouse its name can be dragged sideways. Real <input>, so typing, selecting and pasting all behave.
import { num } from './num.js';
export const parse = t => { const s = String(t).trim().replace(/\u2212/g, '-').replace(',', '.'); return s && Number.isFinite(+s) ? +s : null; };

export function field({ label, name, get, set, min = -Infinity, max = Infinity, step = .01, log = false, enter, plain = false, wide = false, mid = false, mode = 'decimal', bad, limit, signal }) {
  const box = document.createElement('div'), tag = document.createElement('label'), inp = document.createElement('input'), was = document.createElement('span');
  box.className = 'mp-num' + (wide ? ' wide' : '') + (mid ? ' mid' : ''); inp.type = 'text'; inp.inputMode = mode; inp.autocomplete = 'off'; inp.spellcheck = false; inp.enterKeyHint = 'done';
  inp.id = `mp-f${++field.n}`; tag.htmlFor = inp.id; tag.textContent = label; was.className = 'mp-was';
  if (name) inp.setAttribute('aria-label', name);
  box.append(tag, inp, was);
  let editing = false;                                                    // true only while the text differs from the state
  const clamp = v => Math.min(max, Math.max(min, v));
  const show = full => { const v = get(); inp.value = v == null ? '' : full ? String(v) : num(v, 4).replace(/-/g, '\u2212'); inp.placeholder = v == null ? 'several' : ''; inp.title = v == null ? '' : String(v); inp.removeAttribute('aria-invalid'); editing = false; };
  const take = how => {
    const v = parse(inp.value);
    if (v == null) { if (inp.value.trim()) { inp.setAttribute('aria-invalid', 'true'); bad?.(); if (how === 'blur') show(); return false; } show(); return false; }
    const c = clamp(v); if (c !== v) limit?.(min, max);
    set(c, 'commit'); show(document.activeElement === inp); return true;
  };
  const by = (n, big, small) => {
    const v = parse(inp.value) ?? get() ?? 1, f = big ? 10 : small ? .1 : 1;
    // Rounding to the step's own decimals stops 0.30000000000000004 from appearing, and leaves finer digits alone.
    let c; if (log) c = v * 10 ** (n * (big ? 1 : small ? .1 : 1)); else { const s = step * f; c = v + n * s; const t = +c.toFixed(12); c = t || (Math.abs(c) < 1e-12 ? 0 : c); }
    if (log) c = +c.toPrecision(3); set(clamp(c), 'step'); show(true);
  };
  const o = { signal };
  inp.addEventListener('focus', () => { show(true); inp.select(); box.scrollIntoView({ block: 'nearest', inline: 'center' }); }, o);
  inp.addEventListener('input', () => { editing = true; inp.removeAttribute('aria-invalid'); }, o);
  inp.addEventListener('blur', () => { if (editing && !plain) take('blur'); else if (!editing || !plain) show(); else { const v = parse(inp.value); if (v != null) set(clamp(v), 'commit'); show(); } }, o);
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); if (!editing || take('enter')) enter?.(); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); by(e.key === 'ArrowUp' ? 1 : -1, e.shiftKey, e.altKey); }
    else if (e.key === 'Escape' && editing) { e.stopPropagation(); show(true); inp.select(); }
  }, o);
  // Dragging the name: 4 px a step, live, one undo step for the whole drag.
  let d = null;
  tag.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; d = { x: e.clientX, n: 0, v: get() ?? 1 }; tag.setPointerCapture(e.pointerId); }, o);
  tag.addEventListener('pointermove', e => { if (!d) return; const n = Math.trunc((e.clientX - d.x) / 4); if (n === d.n) return; d.n = n; d.moved = true;
    const c = log ? +(d.v * 10 ** (n / 20)).toPrecision(3) : +(d.v + n * step * (e.shiftKey ? 10 : e.altKey ? .1 : 1)).toFixed(9); set(clamp(c), 'drag'); show(document.activeElement === inp); }, o);
  const end = () => { if (d?.moved) set(get(), 'commit'); d = null; };
  tag.addEventListener('pointerup', end, o); tag.addEventListener('pointercancel', end, o);
  tag.addEventListener('click', e => { if (d) e.preventDefault(); }, o);
  show();
  return { el: box, input: inp, sync(held) { if (!editing) show(document.activeElement === inp && !!inp.value); was.textContent = held == null ? '' : `held ${num(held, 3)}`; box.classList.toggle('differs', held != null); } };
}
field.n = 0;
