// This world's pages of the row (engine/ui/row.js), and the order of all of them.
import { h, createParts, createRow, commonPages } from '../../../engine/ui/row.js';
import { partingPlot, aimPlot, timeScale } from './plots.js';
import { L, KEYS, num, turnWords } from './lines.js';
import { kind, sign, cap } from './names.js';
import { WHOLE, MINW, width } from './view.js';

export const PAGES = [['numbers', 'Numbers'], ['layouts', 'Layouts'], ['map', 'Map'], ['compare', 'Compare'], ['time', 'Time'], ['keep', 'Keep'], ['notes', 'Notes']];



import { LAYOUTS } from '../show/scenes.js';
import { defaultRules, rulesKey } from '../model/physics.js';
const named = n => LAYOUTS.find(l => l.name === n).rules;
// Each teaches one thing: the opening, the fewest, a strong one, one that pushes, little friction, much friction.
export const PRESETS = [['Three equal', defaultRules()], ['Two', named('two')], ['One strong', named('unequal')], ['One pushes', named('pusher')], ['Slippery', named('slippery')], ['Thick', named('thick')]];

export function createStrip(el, ui) {
  const { F, btn, press, radios } = createParts(ui);
  const st = () => ui.state(), rules = () => st().rules;
  const heldRule = k => { const r = st().held?.rules; return r && r[k] !== rules()[k] ? r[k] : null; };
  const rf = (label, key, name, min, max, step) => { const f = F({ label, name, get: () => rules()[key], set: (v, how) => ui.edit(label, s => { s.rules[key] = v; }, how), min, max, step }); const sync = f.sync; f.sync = () => sync(heldRule(key)); return f; };
  const place = (axis, name, enter) => F({ label: `start ${axis}`, name, plain: true, mode: 'text', get: () => ui.aim()[axis], set: v => ui.setAim({ ...ui.aim(), [axis]: v }), min: -4.4, max: 4.4, step: .01, enter });

  const pages = {
    numbers() {
      const parts = [place('x', 'Start, across', () => parts[1].input.focus()), place('y', 'Start, up', () => ui.letGoAim())], el = [parts[0].el, parts[1].el, btn('Let go', () => ui.letGoAim(), { name: 'Let go from this start' })];
      if (ui.throwOn()) {
        const a = F({ label: 'speed', name: 'Speed of the throw', plain: true, get: () => ui.thrown().speed, set: v => ui.setThrown({ speed: v }), min: 0, max: 6, step: .1, enter: () => ui.letGoAim() });
        const b = F({ label: 'angle', name: 'Angle of the throw, in degrees, anticlockwise from the right', plain: true, mode: 'text', get: () => ui.thrown().angle, set: v => ui.setThrown({ angle: v }), min: -360, max: 360, step: 5, enter: () => ui.letGoAim() });
        parts.push(a, b); el.push(a.el, b.el);
      } else {
        const n = F({ label: 'nudge', name: 'Size of the nudge', mode: 'text', log: true, get: () => st().nudge.size, set: (v, how) => ui.edit('nudge size', s => { s.nudge.size = v; }, how), min: 1e-12, max: .1, step: 1 });
        const q = F({ label: 'strength', name: 'Strength of every magnet', get: () => { const a = rules().magnets.map(m => Math.abs(m.q)); return a.every(v => v === a[0]) ? a[0] : null; }, set: (v, how) => ui.edit('strength', s => { for (const m of s.rules.magnets) m.q = m.q < 0 ? -v : v; }, how), min: .05, max: 5, step: .05 });
        const more = [n, rf('friction', 'g', 'Friction', 0, 5, .01), rf('pull', 'k', 'Pull to the middle', 0, 3, .01), q];
        parts.push(...more); el.push(...more.map(f => f.el));
      }
      const thr = btn('Throw', () => { ui.setThrow(!ui.throwOn()); });
      el.push(h('i', { class: 'mp-gap' }), btn('Add a magnet', () => ui.addMagnet(), { keys: 'A' }), thr);
      return { el, sync() { parts.forEach(p => p.sync()); press(thr, ui.throwOn()); } };
    },
    layouts() {
      const bs = PRESETS.map(([t, r]) => [btn(t, () => ui.layout(t, r)), rulesKey(r)]);
      return { el: [...bs.map(b => b[0]), ui.has1991 ? h('i', { class: 'mp-gap' }) : null, ui.has1991 ? btn('Play the 1991 version', () => ui.open1991()) : null], sync() { const k = rulesKey(rules()); for (const [b, r] of bs) press(b, r === k); } };
    },
    magnet() {
      const id = ui.selected(), get = () => rules().magnets.find(m => m.id === id), nm = kind(id).name;
      const f = (label, key, name, min, max, step) => F({ label, name, mode: key === 'q' ? 'decimal' : 'text', get: () => { const m = get(); return m && (key === 'q' ? Math.abs(m.q) : m[key]); }, min, max, step,
        set: (v, how) => ui.edit(key === 'q' ? `${nm}, strength` : `moved ${nm}`, s => { const m = s.rules.magnets.find(m => m.id === id); if (m) m[key] = key === 'q' ? (m.q < 0 ? -v : v) : v; }, how) });
      const parts = [f('strength', 'q', `Strength of ${nm}`, .05, 5, .05), f('x', 'x', `${cap(nm)}, across`, -3, 3, .01), f('y', 'y', `${cap(nm)}, up`, -3, 3, .01)], glyph = h('span', { class: 'mp-who' });
      const way = radios('It', [['pull', 'pulls'], ['push', 'pushes']], () => (get()?.q ?? 1) < 0 ? 'push' : 'pull', v => ui.edit(v === 'push' ? `${nm} pushes` : `${nm} pulls`, s => { const m = s.rules.magnets.find(m => m.id === id); if (m) m.q = v === 'push' ? -Math.abs(m.q) : Math.abs(m.q); }, 'commit'), 'bare');
      return { el: [glyph, way.el, ...parts.map(p => p.el), btn('Remove', () => ui.removeMagnet(id), { name: `Remove ${nm}`, keys: 'Delete' }), btn('Done', () => ui.closeMagnet(true))], sync() { const m = get(); if (!m) return; glyph.innerHTML = `${sign(id, m.q, 26)}<b>${cap(nm)}</b>`; way.sync(); parts.forEach(p => p.sync()); } };
    },
    map() {
      const show = radios('Show', [['drops', 'mine', 'Only the places I let go'], ['all', 'all', 'The whole map'], ['none', 'none', 'Bare sand']], () => st().map.show, v => ui.setMap({ show: v }), 'bare');
      const by = radios('Colour', [['winner', 'where', 'Where it stops'], ['time', 'how long', 'How long it takes']], () => st().map.by, v => ui.setMap({ by: v }));
      const sel = h('select', { 'aria-label': 'Paint two hills alike', onchange: () => ui.setMap({ merge: sel.value ? JSON.parse(sel.value) : null }) }); let had = ''; const alike = h('div', { class: 'mp-sel' }, h('span', { 'aria-hidden': 'true' }, 'alike'), sel), scale = timeScale(), fall = btn('Fall in', () => ui.fallIn(), { name: 'Fall into the edge' });
      const w = F({ label: 'width', name: 'Width of sand shown', mid: true, mode: 'text', log: true, get: () => width(st().view), set: (v, how) => ui.zoomTo(v, how), min: MINW, max: WHOLE, step: 1 }), half = btn('Halve the step', () => ui.edit('half the step', s => { s.rules.step /= 2; }, 'commit'));
      return { el: [show.el, by.el, alike, scale, h('i', { class: 'mp-gap' }), fall, btn('\u2212', () => ui.zoomBy(2), { name: 'Farther', class: 'sq' }), w.el, btn('+', () => ui.zoomBy(.5), { name: 'Closer', class: 'sq' }), btn('Whole', () => ui.zoomTo(WHOLE, 'commit')), half],
        sync() { show.sync(); by.sync(); w.sync(); fall.hidden = !ui.canFall(); fall.textContent = ui.fallWord(); scale.hidden = !(alike.hidden = st().map.by === 'time'); half.hidden = width(st().view) >= .001 || rules().step <= .0025; const m = rules().magnets, key = m.map(a => a.id).join(); if (key !== had) { had = key; sel.replaceChildren(h('option', { value: '' }, 'no two')); m.forEach((a, i) => m.slice(i + 1).forEach(b => sel.append(h('option', { value: JSON.stringify([a.id, b.id]) }, `${kind(a.id).name} + ${kind(b.id).name}`)))); } sel.value = st().map.merge ? JSON.stringify(st().map.merge) : ''; } };
    },
    compare() {
      const out = h('div', { class: 'mp-out' }), nudge = btn('Nudge', () => ui.nudge(), { keys: 'N', name: 'Nudge: let go beside the start, by the size and way set' }), edge = btn('Find the edge', () => ui.findEdge(), { keys: 'E' }), ring = btn('Ring of 64', () => ui.ring()), part = btn('Time apart', () => ui.parting()), aim = btn('Test my aim', () => ui.precision()); let shown = 0;
      return { el: [nudge, edge, ring, part, aim, out],
        sync() { const j = ui.job(); for (const [b, k, t] of [[edge, 'edge', 'Find the edge'], [ring, 'ring', 'Ring of 64'], [part, 'parting', 'Time apart'], [aim, 'precision', 'Test my aim']]) { const on = j === k; b.textContent = on ? 'Stop' : t; b.setAttribute('aria-label', on ? `Stop: ${t}` : t); }
          const r = ui.result(); if (r === shown) return; shown = r; out.replaceChildren(); if (!r) { return; } if (r.parting) out.append(partingPlot(r.parting, r.parted)); if (r.aim) out.append(aimPlot(r.aim)); if (r.go) out.append(btn('Go on from there', () => ui.standOnEdge())); if (r.fresh) { r.fresh = false; requestAnimationFrame(() => { const a = out.closest('.mp-page'); if (a) a.scrollLeft = out.offsetLeft - a.offsetLeft - 30; }); } } };
    },
    ...commonPages(ui, { btn, press, radios }, KEYS),
  };

  return createRow(el, { ui, btn, pages, names: PAGES, under: { keys: 'notes', magnet: 'numbers', clip: 'keep' }, title: p => p === 'magnet' ? `${cap(kind(ui.selected()).name)} magnet` : null, turned: p => p === 'magnet' ? ui.selected() : p === 'numbers' ? ui.throwOn() : null });
}
