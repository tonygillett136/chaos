// The page around a 1991 screen: the picture at whole device pixels, plain controls outside it, the list of keys and the list of
// faults. Used by the 1991 screens of Attractors, Toy Universes, Forgeries, the Chaos Game and the Mandelbrot sets. All new; the
// screens themselves follow the originals, as the top of each engine file says.
//
// createShell91({ root, onClose, spec }) -> { open(what), close(), dispose(), engine }. While open, the element carries data-mode91-open,
// so the main page leaves the keyboard alone. The spec, one per world:
//   title, label, size: [w, h], crop: columns left out on a narrow screen, palette(g): 16 colours,
//   start(what): a new engine with { fb, stopped, key(k, shift), turn() }, pace(g): seconds a turn took in 1991, state(g): one sentence,
//   lists: [{ label, aria: a longer label for screen readers, options: [[text, value]], value(g), choose(g, v) }], buttons: [[text, (g, press) => {}]], restart(g),
//   keyOf(event): [key, shift] or null, keys: [[names, what they do, on a touch screen: [[button, key, shift]] or a word for a touch]], faults: [{ id, name, text, near(g) }], about: [paragraphs],
//   an engine sets idle while its picture is finished and nothing is left to do,
//   still: true when there is nothing to stop or step; an engine may carry its own size: [w, h] and may change it, and tall: true asks
//   for pixels a fifth taller than wide, as 320 by 200 pictures had on their screens,
//   colours: { program: its name in colours91.js, every(g, delay): turns between two steps of the colour cycling, delay: where that delay starts, if comma and full stop
//     change it, still: true where the cycling is left out because the picture would flash, may(g): false while new colours have to wait for the picture, drawn(g): how often the picture was begun again },
//   spot(x, y): the key a place in the picture stands for, click(g, x, y, right): anything else a click does
import { click as tapOrClick } from '../../../engine/text.js';
import { Slower91, SLOWER } from './slower91.js';
import { Colours91, Shown91, BUTTONS, ROWS, MOVES, NOTE, LEFT, MOVE, isKey } from './colours91.js';

const PACES = [['A slow PC of 1991', 0.3], ['A fast PC of 1991', 1], ['Ten times faster', 10], ['As fast as possible', 0]];
const CSS = `
.x91{--paper:#e9e0cd;--ink:#1e1a15;--soft:#5d5344;--rule:#1e1a1540;--brass:#9a7430;position:fixed;inset:0;z-index:50;overflow:auto;background:#4a443d;color:var(--ink);
  font:500 17px/1.35 "Source Serif 4","Iowan Old Style",Charter,Georgia,serif;-webkit-tap-highlight-color:transparent}
.x91[hidden]{display:none}.x91 *{box-sizing:border-box}
.x91-in{display:flex;flex-wrap:wrap;gap:20px;justify-content:center;align-items:flex-start;padding:16px;min-height:100%}
.x91-main{flex:none;display:flex;flex-direction:column;gap:12px}
.x91 canvas{display:block;image-rendering:pixelated;background:#000;outline:none}
.x91 canvas:focus-visible{box-shadow:0 0 0 3px #4a443d,0 0 0 6px var(--paper)}
.x91-paper{background:var(--paper)}
.x91-row{display:flex;flex-wrap:wrap;align-items:center;gap:0 4px;padding:2px 6px}
.x91 button,.x91 select{font:inherit;color:inherit;margin:0}
.x91 button{min-height:44px;min-width:44px;padding:0 10px;background:none;border:0;cursor:pointer;white-space:nowrap}
.x91 button:hover{text-decoration:underline;text-underline-offset:4px}
.x91 label{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;padding:0 6px}
.x91 select{height:34px;max-width:15em;border:1px solid var(--ink);background:#f6f0e2;padding:0 6px;border-radius:0}
.x91 :is(button,select,summary,a):focus-visible{outline:2.5px solid var(--ink);outline-offset:-3px}
.x91-side{flex:1 1 320px;max-width:400px;min-width:min(320px,100%)}
.x91-head{padding:14px 16px 10px}.x91 h2{font-size:22px;line-height:1.2;margin:0 0 4px}.x91 p{margin:0 0 6px}.x91 .soft{color:var(--soft);font-size:15px}
.x91-note{padding:10px 14px;min-height:92px}.x91-note b{display:block}
.x91 details{border-top:1px solid var(--rule)}.x91 summary{min-height:44px;padding:10px 16px;cursor:pointer}
.x91-body{padding:0 16px 12px}.x91 dl{margin:0}.x91 dt{margin-top:10px;font-weight:700}.x91 dd{margin:0}
.x91 td button{border:1px solid var(--rule);margin:2px 4px 2px 0}.x91 a{color:inherit}.x91 table{border-collapse:collapse;width:100%}.x91 td{padding:3px 0;vertical-align:top;border-top:1px solid var(--rule)}.x91 td:first-child{padding-right:12px;white-space:nowrap;font-weight:700}
.x91 .x91-touch td{display:block;padding:6px 0 0;white-space:normal}.x91 .x91-touch td+td{padding:0 0 6px;border:0}
.x91-view{flex:none}
/* On a phone the picture stays at the top while everything below it scrolls. */
@media(max-width:700px){.x91-in{flex-flow:column nowrap;justify-content:flex-start;align-items:center;padding:0 8px 8px;gap:10px}.x91-main{display:contents}.x91-side{flex:none;width:100%;max-width:none}
  .x91-row,.x91-note{width:100%}.x91-view{position:sticky;top:0;z-index:1;align-self:stretch;margin:0 -8px;padding:8px 0;background:#4a443d}.x91-view canvas{margin:0 auto}}`;

const h = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const k in props) { const v = props[k]; if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k in e) e[k] = v; else e.setAttribute(k, v); }
  e.append(...kids.flat(3).filter(x => x != null)); return e;
};

export function createShell91({ root, onClose = null, spec }) {
  let [W, H] = spec.size; const el = h('section', { className: 'x91', hidden: true, 'aria-label': spec.title });
  const canvas = h('canvas', { width: W, height: H, tabIndex: 0, role: 'application', 'aria-label': spec.label });
  const view = h('div', { className: 'x91-view' }, canvas), ctx = canvas.getContext('2d', { alpha: false }); let small = false,  img, px; const pal = new Uint32Array(256);
  const cut = () => { img = ctx.createImageData(W, H); px = new Uint32Array(img.data.buffer); }; cut();
  let g = null, raf = 0, last = 0, budget = 0, speed = 1, crop = 0, opener = null, said = '', named = null, colours = null, dead = false, turns = 0, delay = 0, drawn = 0;
  const shown = new Shown91(spec.colours && !spec.colours.may ? 1000 : 0); let paints = null, base = null; const slower = new Slower91(spec.counted), calm = matchMedia('(prefers-reduced-motion: reduce)');

  const press = (key, shift = false) => { if (!g || !paints && spec.colours && (/^Alt\+/.test(key) && key !== 'Alt+C' || spec.colours.drawn && /^l$/i.test(key))) return; if (paints && (key === 'Alt+Y' && (calm.matches || spec.colours.still) || paints.key(key))) { slower.soon(performance.now()); return; }
    if (spec.colours?.delay !== undefined && (key === ',' || key === '.')) { delay = key === '.' ? delay >> 1 : delay < 16384 ? delay * 2 || 1 : delay; return; }
    slower.key(key, performance.now()); g.key(key, shift); if (g.stopped) g.turn(); };
  const btn = (text, fn) => h('button', { type: 'button', onclick: fn }, text);
  const pick = (label, options, fn, aria = label) => { const s = h('select', { 'aria-label': aria, onchange: () => fn(s.value) }, options.map(([t, v]) => h('option', { value: v }, t))); return { s, row: h('label', {}, label, s) }; };
  const lists = spec.lists.map(l => ({ ...l, ...pick(l.label, l.options, v => { if (g) { slower.soon(performance.now()); if (!l.counted) slower.set(); l.choose(g, v, press); if (g.stopped) g.turn(); } }, l.aria) }));
  const stop = btn('Pause', () => press(' ', g.stopped)), pace = pick('Speed', PACES.map(([t], i) => [t, i]), v => { speed = PACES[v][1]; budget = 0; }); pace.s.value = 1;
  const row = h('div', { className: 'x91-paper x91-row' }, [lists.map(l => l.row), spec.still ? null : [stop, btn('One step', () => { if (!g.stopped) press(' '); press(' '); })],
    spec.buttons.map(([t, fn]) => btn(t, () => { fn(g, press); })), btn('Restart', () => begin(opened)), pace.row, btn('Close', () => shut())].flat(2).filter(Boolean));
  const fold = (title, ...body) => h('details', {}, h('summary', {}, title), h('div', { className: 'x91-body' }, ...body));
  // A touch screen has no keys, so there each row carries buttons that do what the keys did. A row without them is about something the page already has a button for.
  const touch = tapOrClick() === 'tap', rows = [...spec.keys, ...(spec.colours ? [...ROWS, ...(spec.colours.still ? [] : [MOVES]), ...(spec.colours.delay === undefined ? [] : [['Comma, full stop', 'Make the colours move slower or faster']])] : []), ['Esc, Alt X', 'Close this screen']].filter(k => !touch || k[2]), cell = ([names, , press2]) => !touch ? names : typeof press2 === 'string' ? press2 : press2.map(([t, k, shift]) => btn(t, () => press(k, shift)));
  const keys = fold(touch ? 'The keys of 1991, as buttons' : 'Keys', h('p', { className: 'soft' }, touch ? 'These buttons do what the keys did.' : 'Click the picture first, and then these keys work.'),
    h('table', { className: touch ? 'x91-touch' : '' }, h('tbody', {}, rows.map(k => h('tr', {}, h('td', {}, cell(k)), h('td', {}, k[1]))))));
  const moving = btn('', () => press('Alt+Y')), tint = !spec.colours ? null : fold('Colours', h('p', { className: 'soft' }, spec.colours.still ? LEFT : NOTE),
    [...BUTTONS, ...(spec.colours.delay === undefined ? [] : [['Slower', ','], ['Faster', '.']])].map(([t, k]) => btn(t, () => press(k))), moving);
  const faults = fold(`Faults of the 1991 program that we kept (${spec.faults.length})`, h('dl', {}, spec.faults.map(f => [h('dt', {}, f.name), h('dd', {}, f.text)])));
  const about = fold('How close is this to the original?', spec.about.map(t => h('p', {}, t)));
  const status = h('span', { role: 'status' }), note = h('div', { className: 'x91-paper x91-note' });
  const side = h('div', { className: 'x91-side x91-paper' }, h('div', { className: 'x91-head' }, h('h2', {}, spec.title),
    h('p', { className: 'soft' }, 'By Josh Gordon, Rudy Rucker and John Walker, for Autodesk. From James Gleick\u2019s CHAOS: The Software. ',
      h('a', { href: 'https://github.com/rudyrucker/chaos', target: '_blank', rel: 'noopener' }, 'Their source code'), ', GPL version 3.')), keys, ...(tint ? [tint] : []), faults, about);
  el.append(h('style', {}, CSS), h('div', { className: 'x91-in' }, h('div', { className: 'x91-main' }, view, row, note), side)); root.append(el);

  let opened;
  function begin(what) { slower.begin(performance.now()); if (what && !spec.smooth?.(what)) slower.set(); opened = what; g = spec.start(what); paints = null; turns = 0; delay = spec.colours?.delay ?? 0; W = 0; budget = 0; named = null; said = ''; }

  canvas.addEventListener('keydown', e => {
    if (!g || e.metaKey || e.ctrlKey) return;
    if (e.altKey && e.code === 'KeyX') { e.preventDefault(); return shut(); }
    const k = e.code === 'Space' ? [' ', e.shiftKey] : spec.colours?.delay !== undefined && !e.altKey && (e.key === ',' || e.key === '.') ? [e.key] : spec.colours && isKey(e) ? [isKey(e)] : spec.keyOf(e);
    if (k) { e.preventDefault(); press(...k); }
  });
  el.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); shut(); } e.stopPropagation(); });
  canvas.addEventListener('mousedown', e => { e.preventDefault(); canvas.focus({ preventScroll: true }); });
  canvas.addEventListener('contextmenu', e => { if (spec.click) e.preventDefault(); });
  const where = e => { const r = canvas.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) * canvas.width / r.width) + crop, Math.floor((e.clientY - r.top) * H / r.height)]; };
  canvas.addEventListener('pointerdown', e => {
    if (!g) return; const p = where(e), k = spec.spot?.(...p);
    if (k === 'F1') { keys.open = true; keys.scrollIntoView({ block: 'nearest' }); } else if (k === 'F2' || k === 'F3') lists[k === 'F2' ? 1 : 0]?.s.focus(); else if (k === 'Alt+X') shut(); else if (k) press(k); else spec.click?.(g, ...p, e.button === 2, press);
  });
  canvas.addEventListener('pointermove', e => { canvas.style.cursor = g && spec.spot?.(...where(e)) ? 'pointer' : 'default'; });

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000), until = performance.now() + 9; last = now;
    if (g.stopped || g.idle) budget = 0;
    else if (speed) { const each = spec.pace(g) / speed; budget += dt / each; for (let n = 0; budget >= 1 && !g.stopped; n++) { budget--; g.turn(); if (!(n & 15) && performance.now() > until) { budget = 0; break; } } }
    else while (performance.now() < until) for (let i = 0; i < 16 && !g.stopped; i++) g.turn();
    if (spec.colours && !spec.colours.still && !g.stopped) turns += dt * (speed || 30) / spec.pace(g);                       // the colours go on moving when the picture is finished
    paint(now); sync();
  }
  // New colours wait here until they may be shown: see the limit on flashing in colours91.js.
  function tints(now) {
    const own = spec.palette(g); if (!spec.colours) return own;
    if (!paints) { paints = new Colours91(spec.colours.program, own); base = own; } else if (own !== base) { base = own; paints.begin(own); }
    if (calm.matches) paints.spin = 0;
    const begun = spec.colours.drawn?.(g); if (begun !== drawn) { drawn = begun; if (paints.anew) paints.chance(); }
    if (!paints.spin) turns = 0; if (shown.at(paints, !spec.colours.still && turns >= spec.colours.every(g, delay), now, spec.colours.may && (() => spec.colours.may(g)))) turns = 0;
    return shown.now;
  }
  function paint(now) {
    slower.mixed = !!paints && !paints.counted; if (paints?.spin) slower.both(now); if (slower.holds(speed, now)) return;
    const [w, q] = g.size || spec.size; if (w !== W || q !== H) { W = w; H = q; cut(); fit(); }
    const p = tints(now);
    if (p !== colours) { colours = p; p.forEach((c, i) => { pal[i] = 0xff000000 | parseInt(c.slice(5, 7), 16) << 16 | parseInt(c.slice(3, 5), 16) << 8 | parseInt(c.slice(1, 3), 16); }); }
    for (let i = 0; i < px.length; i++) px[i] = pal[g.fb[i]];
    ctx.putImageData(img, -crop, 0);
  }
  function sync() {
    const t = g.stopped ? 'Pause' : ''; if (stop.dataset.at !== t) { stop.dataset.at = t; stop.textContent = g.stopped ? 'Play' : 'Pause'; }
    if (tint && paints) { const m = MOVE[paints.spin]; if (moving.textContent !== m) moving.textContent = m; moving.hidden = calm.matches || !!spec.colours.still; }
    for (const l of lists) { const v = String(l.value(g)); if (l.s.value !== v && document.activeElement !== l.s || l.s.dataset.v !== v) { l.s.value = v; l.s.dataset.v = v; } }
    const f = spec.faults.find(q => q.near?.(g)) || null, s = spec.state(g) + (slower.slow(speed) ? ' ' + SLOWER : ''), id = f ? f.id : '';
    if (s === said && id === named) return;
    if (s !== said) status.textContent = said = s;
    if (id !== named) { named = id; note.replaceChildren(h('p', { className: 'soft' }, status), ...(f ? [h('p', {}, h('b', {}, f.name), f.text)] : [])); }
  }
  // Whole device pixels wherever there is room, so every 1991 pixel is the same size.
  function fit() {
    if (el.hidden) return;
    const narrow = innerWidth <= 700, d = devicePixelRatio || 1; crop = narrow ? spec.crop || 0 : 0;
    const w = W - crop, side = !narrow && innerWidth >= 1040 ? 352 : 0, aw = (el.clientWidth - (narrow ? 16 : 32) - side) * d, ah = (innerHeight - (narrow ? 0 : 200)) * d, up = g?.tall ? 1.2 : 1;
    const f = Math.min(aw / w, Math.max(1, ah / H / up)), k = f < 1 ? f : Math.floor(f + 1e-6), v = k < 1 ? k * up : Math.round(k * up);
    if (canvas.width !== w || canvas.height !== H) { canvas.width = w; canvas.height = H; }
    // On a phone, as soon as the page is scrolled, the picture takes at most 45% of the height. The margin makes up for it, so nothing below jumps.
    small = narrow && el.scrollTop > 8; const tall = H * v / d, high = small ? Math.min(tall, innerHeight * 0.45 - 16) : tall;
    canvas.style.width = w * k / d * high / tall + 'px'; canvas.style.height = high + 'px'; canvas.style.imageRendering = high < tall ? 'auto' : ''; view.style.marginBottom = tall - high + 'px'; el.style.scrollPaddingTop = narrow ? high + 24 + 'px' : '';
    row.style.maxWidth = note.style.maxWidth = Math.max(w * k / d, Math.min(640, innerWidth - 16)) + 'px';
  }
  addEventListener('resize', fit); el.addEventListener('scroll', () => { if (small !== (innerWidth <= 700 && el.scrollTop > 8)) fit(); }, { passive: true });

  function shut() { if (el.hidden) return; api.close(); onClose?.(); }
  const api = {
    open(what) {
      if (dead || !el.hidden) return;
      opener = document.activeElement; el.hidden = false; el.scrollTop = 0; el.setAttribute('data-mode91-open', ''); begin(what);
      fit(); last = performance.now(); raf = requestAnimationFrame(frame); canvas.focus({ preventScroll: true });
    },
    close() { if (el.hidden) return; cancelAnimationFrame(raf); el.hidden = true; el.removeAttribute('data-mode91-open'); g = null; opener?.focus?.({ preventScroll: true }); },
    dispose() { api.close(); dead = true; removeEventListener('resize', fit); el.remove(); },
    get engine() { return g; },
  };
  return api;
}
