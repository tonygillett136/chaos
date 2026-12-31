// More: one row of paper that unrolls from the quiet controls at the foot. Pages share the row; nothing opens over the picture.
// ui, everywhere here, is what the world's controls lend the row: {signal, tell, openPage(name), ...}; commonPages says what else it asks for.
import { field } from './field.js';
import { SAY, BUTTON } from '../text.js';
/** An element: properties, listeners as onclick, then what goes in it. */
export const h = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const k in props) k === 'class' ? e.className = props[k] : k.startsWith('on') ? e.addEventListener(k.slice(2), props[k]) : props[k] === true ? e.setAttribute(k, '') : props[k] != null && props[k] !== false && e.setAttribute(k, props[k]); e.append(...kids.filter(k => k != null)); return e; };
const SPEEDS = [[.125, '\u215b'], [.25, '\u00bc'], [.5, '\u00bd'], [1, '1'], [2, '2'], [4, '4']];

/** The things a page is made of. F: a number that is also a field; btn; press(button, on); radios: choices side by side. */
export function createParts(ui) {
  const F = o => field({ signal: ui.signal, bad: () => ui.tell(SAY.notNumber), limit: (a, b) => ui.tell(SAY.limit(a, b)), ...o });
  const btn = (text, fn, o = {}) => h('button', { type: 'button', class: 'mp-b' + (o.class ? ' ' + o.class : ''), 'aria-label': o.name, 'aria-keyshortcuts': o.keys, onclick: fn }, text);
  const press = (b, on) => b.setAttribute('aria-pressed', on ? 'true' : 'false');
  const radios = (name, list, get, set, cls = '') => {
    const id = `mp-r${++radios.n}`, box = h('fieldset', { class: 'mp-pick ' + cls }, h('legend', {}, name)), items = list.map(([v, t, say]) => {
      const i = h('input', { type: 'radio', name: id, 'aria-label': say }); i.addEventListener('change', () => i.checked && set(v)); box.append(h('label', {}, i, h('span', {}, t))); return [v, i];
    });
    return { el: box, sync() { const v = get(); for (const [k, i] of items) i.checked = k === v; } };
  };
  radios.n = 0;
  return { F, btn, press, radios };
}

/** Pages any world may have: time, keep, clip (picture or film), notes, keys. ui: paused setPaused step state edit undo redo hold swap canClip stamp copyLink reset clip clipShape makeClip copyMoment cancelClip cards note announce describe letters setLetters. keys: [key, what it does]. */
export function commonPages(ui, { btn, press, radios }, keys) {
  const st = () => ui.state();
  return {
    time() {
      const go = btn(BUTTON.pause, () => ui.setPaused(!ui.paused()), { keys: 'Space' }), sp = radios('Speed', SPEEDS.map(([v, t]) => [v, t, SAY.speed(v)]), () => st().speed, v => ui.edit('speed', s => { s.speed = v; }, 'commit'), 'scale');
      return { el: [go, btn(BUTTON.step, () => ui.step(1), { keys: '.' }), btn(BUTTON.steps, () => ui.step(10), { keys: 'Shift+.' }), h('i', { class: 'mp-gap' }), sp.el], sync() { go.textContent = ui.paused() ? BUTTON.play : BUTTON.pause; sp.sync(); } };
    },
    keep() {
      const un = btn(BUTTON.undo, () => ui.undo(), { keys: 'Control+Z Meta+Z' }), re = btn(BUTTON.redo, () => ui.redo(), { keys: 'Control+Shift+Z Meta+Shift+Z' }), hold = btn(BUTTON.hold, () => ui.hold(), { keys: 'H' }), swap = btn(BUTTON.swap, () => ui.swap(), { keys: '\\' });
      return { el: [un, re, h('i', { class: 'mp-gap' }), hold, swap, h('i', { class: 'mp-gap' }), ui.canClip() ? btn(BUTTON.clip, () => ui.openPage('clip')) : null, btn(BUTTON.save, () => ui.stamp(), { keys: 'S' }), btn(BUTTON.copyLink, () => ui.copyLink()), btn(BUTTON.restart, () => ui.reset(), { keys: '0' })], sync() { press(hold, !!st().held); swap.hidden = !st().held; } };
    },
    // The moment, to take away: a picture, a short film, or the link that lets both go again.
    clip() {
      const shape = radios('Shape', [['wide', 'wide'], ['square', 'square'], ['tall', 'tall']], () => ui.clip().shape, v => ui.clipShape(v)), pic = btn(BUTTON.makePicture, () => ui.makeClip('still')), film = btn(BUTTON.makeFilm, () => ui.makeClip('film')), link = btn(BUTTON.copyLink, () => ui.copyMoment()), stop = btn(BUTTON.cancel, () => ui.cancelClip(), { keys: 'Escape' });
      const bar = h('div', { class: 'mp-bar', role: 'progressbar', 'aria-label': 'Progress', 'aria-valuemin': 0, 'aria-valuemax': 100 }, h('i')), save = h('a', { class: 'mp-b mp-save' });
      const gaps = [h('i', { class: 'mp-gap' }), h('i', { class: 'mp-gap' })];
      return { el: [shape.el, gaps[0], pic, film, link, gaps[1], bar, stop, save], sync() { const c = ui.clip(), busy = !!c.busy; shape.sync(); shape.el.hidden = pic.hidden = film.hidden = link.hidden = busy; for (const g of gaps) g.hidden = busy;   // so that Cancel is in view on a phone
        if (!c.can.film) film.hidden = true; bar.hidden = stop.hidden = !busy; bar.setAttribute('aria-valuenow', Math.round(100 * c.at)); bar.firstChild.style.width = `${100 * c.at}%`; save.hidden = !c.made; if (c.made) { save.href = c.made.url; save.download = c.made.name; save.textContent = c.made.kind === 'film' ? SAY.filmFile(c.made.seconds && Math.round(c.made.seconds)) : BUTTON.savePicture; } } };
    },
    notes() {
      const p = h('p', { class: 'mp-note' }), at = h('span', { class: 'mp-at', 'aria-hidden': 'true' }), go = d => { const all = ui.cards().length; ui.note = (ui.note + d + all) % all; draw(); ui.announce(p.textContent); };
      const draw = () => { const all = ui.cards(); p.textContent = all[ui.note = Math.min(ui.note, all.length - 1)]; at.textContent = `${ui.note + 1} of ${all.length}`; };
      return { el: [btn('\u2039', () => go(-1), { name: BUTTON.noteBefore, class: 'sq' }), at, btn('\u203a', () => go(1), { name: BUTTON.noteNext, class: 'sq' }), p, btn(BUTTON.describe, () => ui.describe()), btn(BUTTON.keys, () => ui.openPage('keys'), { keys: '?' })], sync: draw };
    },
    keys() {
      const box = h('input', { type: 'checkbox' }); box.addEventListener('change', () => ui.setLetters(box.checked));
      return { el: [h('label', { class: 'mp-check' }, box, h('span', {}, BUTTON.letters)), h('dl', { class: 'mp-keys' }, ...keys.map(([k, t]) => h('div', {}, h('dt', {}, k), h('dd', {}, t))))], sync() { box.checked = ui.letters(); } };
    },
  };
}

/** The row itself. pages: {name: () => ({el: [...], sync()})}; names: [name, what it is called], in order; under: {a page not among the names: the one it belongs to}; title(name): what it is called when names does not say; turned(name): when this changes the page is made afresh. */
export function createRow(el, { ui, btn, pages, names, under = {}, title = () => null, turned = () => null }) {
  const tabs = h('div', { class: 'mp-tabs', role: 'group', 'aria-label': 'Sections' }), pick = h('select', { class: 'mp-pagepick', 'aria-label': 'Section', onchange: () => ui.openPage(pick.value) }), page = h('div', { class: 'mp-page', role: 'group' }), tb = {};
  for (const [k, t] of names) { tabs.append(tb[k] = btn(t, () => ui.openPage(k))); pick.append(h('option', { value: k }, t)); }
  el.append(tabs, h('span', { class: 'mp-pickwrap' }, pick), page);
  let now = null, cur = null, was = null;
  // A mouse wheel over the row slides it sideways; it must not zoom the picture behind.
  page.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { page.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false, signal: ui.signal });
  const edges = () => { page.classList.toggle('more-r', page.scrollLeft + page.clientWidth < page.scrollWidth - 2); page.classList.toggle('more-l', page.scrollLeft > 2); if (el.offsetHeight) el.parentNode.parentNode.style.setProperty('--row', `${el.offsetHeight}px`); };   // the line of words stands on the row, however tall
  page.addEventListener('scroll', edges, { passive: true, signal: ui.signal }); const ro = new ResizeObserver(edges); ro.observe(page); ui.signal.addEventListener('abort', () => ro.disconnect());
  return {
    sync(name) {
      const t = turned(name);
      if (name !== now || was !== t) {
        const keep = name === now && page.contains(document.activeElement) ? [...page.querySelectorAll('button')].find(b => b === document.activeElement)?.textContent : null;
        now = name; was = t; cur = pages[name](); page.replaceChildren(...cur.el.filter(Boolean)); page.scrollLeft = 0; el.classList.toggle('mp-take', name === 'clip'); el.dataset.page = name; page.setAttribute('aria-label', title(name) ?? { keys: BUTTON.keys, clip: BUTTON.clip }[name] ?? names.find(p => p[0] === name)[1]);
        if (keep) [...page.querySelectorAll('button')].find(b => b.textContent === keep)?.focus();
        const top = under[name] ?? name; for (const k in tb) k === top ? tb[k].setAttribute('aria-current', 'page') : tb[k].removeAttribute('aria-current'); pick.value = top;
      }
      cur.sync(); edges();
    },
    first() { page.querySelector('input,button,select')?.focus(); }, get page() { return now; },
  };
}
