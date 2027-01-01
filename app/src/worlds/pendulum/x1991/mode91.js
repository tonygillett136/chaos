// 1991 mode: the original Magnets and Pendulum screen, playable, with plain controls outside the picture.
//
// The picture and its behaviour follow "James Gleick's CHAOS: The Software" (Autodesk, 1991) by Josh Gordon, Rudy Rucker and
// John Walker, released by them under the GNU GPL version 3 (github.com/rudyrucker/chaos); this is used under the same licence.
// Source files followed: Pendulum_Magnets/MAIN.C and KEYBOARD.C (what each key and button does). The page around it is new.
//
// On the rights: SourceReadMe.txt in that repository, by Rudy Rucker (1998 and 2017), says that Autodesk transferred its rights in the product to
// James Gleick when it went out of print, in about 1992, that Gleick agreed to a free release under a GNU licence, and that the code is released under
// the GNU General Public License, version 3. Some of the old files still begin with Autodesk's notice of 1990; the release came after it.
//
// createMode91({ root, onClose }) -> { open(layout), close(), dispose(), engine }.  layout: 1 to 7, or a file name.
// While open, the element carries data-mode91-open, so the main page knows to leave the keyboard alone.
import { click } from '../../../engine/text.js';
import { Magnets91, W, H, MINX } from './magnets91.js';
import { PALETTE, FILES } from './data91.js';
import { hotspotAt } from './panel91.js';
import { FAULTS } from './faults91.js';
import { Slower91, SLOWER } from '../../attractors/x1991/slower91.js';
import { Colours91, Shown91, BUTTONS, ROWS, LEFT, isKey } from '../../attractors/x1991/colours91.js';

// Steps a second, measured from the real program at 20,000 DOSBox cycles (thought to be about a 33 MHz 486): each step cost
// 0.65 ms and each magnet 0.052 ms more. A 1991 machine ran at its own speed; there was no right one.
export const pace = magnets => 1000 / (0.65 + 0.052 * magnets);
// Layout 4 puts sixteen magnets where the start number says. Of 200 start numbers drawn by chance, some flashed even at half the speed, so its picture is always slowed: see slower91.js.
export const scattered = g => g.confignumber === 3 && !g.fileName;
const PACES = [['A slow PC of 1991', 0.3], ['A fast PC of 1991', 1], ['Ten times faster', 10], ['As fast as possible', 0]];

const CSS = `
.x91{--paper:#e9e0cd;--ink:#1e1a15;--soft:#5d5344;--rule:#1e1a1540;--brass:#9a7430;position:fixed;inset:0;z-index:50;overflow:auto;background:#4a443d;color:var(--ink);
  font:500 17px/1.35 "Source Serif 4","Iowan Old Style",Charter,Georgia,serif;-webkit-tap-highlight-color:transparent}
.x91[hidden]{display:none}.x91 *{box-sizing:border-box}
.x91-in{display:flex;flex-wrap:wrap;gap:20px;justify-content:center;align-items:flex-start;padding:16px;min-height:100%}
.x91-main{flex:none;display:flex;flex-direction:column;gap:12px}
.x91 canvas{display:block;image-rendering:pixelated;touch-action:none;background:#000;outline:none}
.x91 canvas:focus-visible{box-shadow:0 0 0 3px #4a443d,0 0 0 6px var(--paper)}
.x91-paper{background:var(--paper)}
.x91-row{display:flex;flex-wrap:wrap;align-items:center;gap:0 4px;padding:2px 6px}
.x91 button,.x91 select,.x91 input{font:inherit;color:inherit;margin:0}
.x91 button{min-height:44px;min-width:44px;padding:0 10px;background:none;border:0;cursor:pointer;white-space:nowrap}
.x91 button:hover{text-decoration:underline;text-underline-offset:4px}
.x91 button[aria-pressed=true]{box-shadow:inset 0 -4px 0 -1px var(--brass)}
.x91 label{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px}.x91-row label{padding:0 6px}
.x91 select,.x91 input[type=text]{height:34px;border:1px solid var(--ink);background:#f6f0e2;padding:0 6px;border-radius:0}
.x91 input[type=text]{width:7em;text-align:right;font-variant-numeric:tabular-nums}.x91 input[type=checkbox]{width:22px;height:22px;accent-color:var(--brass)}
.x91 :is(button,select,input,summary,a):focus-visible{outline:2.5px solid var(--ink);outline-offset:-3px}
.x91-side{flex:1 1 320px;max-width:400px;min-width:min(320px,100%)}
.x91-head{padding:14px 16px 10px}.x91 h2{font-size:22px;line-height:1.2;margin:0 0 4px}.x91 p{margin:0 0 6px}.x91 .soft{color:var(--soft);font-size:15px}
.x91-note{padding:10px 14px;min-height:92px}.x91-note b{display:block}
.x91 details{border-top:1px solid var(--rule)}.x91 summary{min-height:44px;padding:10px 16px;cursor:pointer}
.x91-body{padding:0 16px 12px}.x91 dl{margin:0}.x91 dt{margin-top:10px;font-weight:700}.x91 dd{margin:0}
.x91 a{color:inherit}.x91 table{border-collapse:collapse;width:100%}.x91 td{padding:3px 0;vertical-align:top;border-top:1px solid var(--rule)}.x91 td:first-child{padding-right:12px;white-space:nowrap;font-weight:700}
.x91 td button{border:1px solid var(--rule);margin:2px 4px 2px 0}.x91 .x91-touch td{display:block;padding:6px 0 0;white-space:normal}.x91 .x91-touch td+td{padding:0 0 6px;border:0}
.x91-view{flex:none}
/* On a phone the picture stays at the top while everything below it scrolls. */
@media(max-width:700px){.x91-in{flex-flow:column nowrap;justify-content:flex-start;align-items:center;padding:0 8px 8px;gap:10px}.x91-main{display:contents}.x91-side{flex:none;width:100%;max-width:none}
  .x91-row,.x91-note{width:100%}.x91-view{position:sticky;top:0;z-index:1;align-self:stretch;margin:0 -8px;padding:8px 0;background:#4a443d}.x91-view canvas{margin:0 auto}}`;

const h = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const k in props) { const v = props[k]; if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v); }
  e.append(...kids.flat(3).filter(x => x != null)); return e;
};

// [the keys, what they do, and for a touch screen the buttons that press them]. A row without buttons is about something the page already has a button for.
const pair = k => [[k, k.toLowerCase()], ['Shift ' + k, k]];
const KEYLIST = [
  ['Enter', 'Let go of the bob or a magnet, or push the bob with the club'], ['Arrows, Home, End, Page Up, Page Down', 'Move the club, straight or slanting. O changes the size of the move'],
  ['Space', 'Stop, then one step at a time. Shift Space runs again'], ['V', 'Reverse the bob'], ['R', 'Restart'], ['S', 'Hold the bob in place', [['S', 's']]],
  ['F3', 'Next layout', [['F3', 'F3']]], ['0 to 9', 'A ring of that many magnets', [...'0123456789'].map(k => [k, k])], ['C, X, K', 'Less charge, capture size or magnet size, or more with Shift', ['C', 'X', 'K'].flatMap(pair)], ['B, G, F', 'Less Pull, Freq or friction, or more with Shift', ['B', 'G', 'F'].flatMap(pair)],
  ['D', 'Smaller ring, or larger with Shift', pair('D')], ['+ and \u2212', 'Make magnets attract or repel', [['+', '+'], ['\u2212', '-']]], ['H, I', 'Random places, random charges', [['H', 'h'], ['I', 'i']]], ['Insert, Delete', 'Add a magnet at the club, remove the magnet you are holding'],
  ['J', 'Basins on or off'], ['T, L', 'Change the kind and the length of the trace', [...pair('T'), ...pair('L')]], ['A, E, Y, U', 'Force, method, friction law, reversible'], ['N', 'Keep this layout until you close the page', [['N', 'n']]],
  ['Comma, full stop', 'Slower, faster', [['Slower', ','], ['Faster', '.']]], ['Alt R', 'Clear the screen', [['Alt R', 'Alt+R']]], ['Alt V', 'Sound'], ['Z, Ctrl Z', 'Basins: how long to wait, and colour by time', [...pair('Z'), ['Ctrl Z', 'Ctrl+Z']]],
  ...ROWS, ['Esc, Alt X', 'Close this screen']];

export function createMode91({ root, onClose = null, seed = null } = {}) {
  const el = h('section', { className: 'x91', hidden: true, 'aria-label': 'Magnets and Pendulum, 1991 version' });
  const canvas = h('canvas', { width: W, height: H, tabIndex: 0, role: 'application', 'aria-label': 'The 1991 screen. Press Enter to let the bob go, the arrow keys to move the club, Space to stop, and Tab to leave.' });
  const ctx = canvas.getContext('2d', { alpha: false }), img = ctx.createImageData(W, H), px = new Uint32Array(img.data.buffer);
  const pal = new Uint32Array(16), paints = new Colours91('magnets', PALETTE), shown = new Shown91(1000), slower = new Slower91(['Enter', ' ', 'Shift+Space', 'Stop', 'Run', 'Step', 'r', 'F3', 'Alt+V']); let painted = null;
  let g = null, raf = 0, last = 0, budget = 0, speed = 1, clock = 0, crop = 0, opener = null, audio = null, lastState = '', pushedAt = -1e9, lastNote = null, dead = false;

  // ----- controls -----
  const press = (key, big) => { if (g && key !== 'Alt+Y') { if (paints.key(key)) return slower.soon(performance.now()); slower.key(key, performance.now()); g.key(key, big); if (key === 'Enter' && g.clubflag === 1) pushedAt = g.steps; } };
  const btn = (text, fn, props = {}) => h('button', { type: 'button', onclick: fn, ...props }, text);
  const pick = (label, list, fn) => { const s = h('select', { 'aria-label': label, onchange: () => fn(s.value) }, list.map(([t, v]) => h('option', { value: v }, t))); return { s, row: h('label', {}, label, s) }; };
  const layout = pick('Layout', [...[1, 2, 3, 4, 5, 6, 7].map(n => [String(n), n]), ...Object.keys(FILES).map(n => [n, n])], v => load(v));
  const go = btn('Let go', () => press('Enter')), stop = btn('Stop', () => press(g.stopped ? 'Run' : 'Stop'));
  const pacePick = pick('Speed', PACES.map(([t], i) => [t, i]), v => { speed = PACES[v][1]; budget = 0; }); pacePick.s.value = 1;
  const row = h('div', { className: 'x91-paper x91-row' }, layout.row, go, stop, btn('One step', () => press('Step')), btn('Reverse', () => press('v')),
    btn('Restart', () => press('r')), pacePick.row, btn('Close', () => shut()));

  const nums = [['Charge', 'charge', () => g.samecharges === false ? '' : g.chargeunit], ['Cap', 'cap', () => g.xsection], ['Rad', 'rad', () => g.magnetradius],
    ['Pull', 'pull', () => g.centerpull], ['Freq', 'freq', () => g.freq], ['Friction', 'fric', () => +g.friction.toFixed(4)]].map(([t, what, get]) => {
    const i = h('input', { type: 'text', inputMode: 'decimal', onchange: () => { slower.set(); if (!i.value.trim() || !g.setNumber(what, +i.value.replace('\u2212', '-'))) i.value = get(); } });
    return { what, i, get, row: h('label', {}, t, i) };
  });
  const flip = (field, key) => v => { if (g[field] !== +v) press(key); };
  const force = pick('Force', [['Inverse square', 0], ['Inverse linear', 1]], flip('forcetype', 'a'));
  const calc = pick('Method', [['Lively', 0], ['Physical', 1]], flip('rkflag', 'e'));
  const law = pick('Friction law', [['None', 0], ['Linear', 1], ['Square', 2]], v => { slower.set(); v = +v; if (!v) g.setNumber('fric', 0); else if (!g.frictiontype) { press('F'); if (v === 2) press('y'); } else if (g.frictiontype !== v) press('y'); });
  const trace = pick('Trace', [['None', 0], ['Lines', 1], ['Lines and bobs', 2], ['Fading lines', 3], ['Fading lines and bobs', 4]], v => { for (let i = (+v - g.tracetype + 5) % 5; i > 0; i--) press('T'); });
  const tick = (label, field, key) => { const c = h('input', { type: 'checkbox', onchange: () => { if (key === 'Alt+V') wake(); press(key); } }); return { c, field, row: h('label', {}, label, c) }; };
  const ticks = [tick('Reversible', 'reversibleflag', 'u'), tick('Basins', 'basinflag', 'j'), tick('Sound', 'soundflag', 'Alt+V')];
  const clockBox = h('input', { type: 'text', inputMode: 'numeric', onchange: () => { const v = +clockBox.value; if (Number.isInteger(v) && v >= 0 && v < 65536) { clock = v; load(layout.s.value); } else clockBox.value = clock; } });
  const switches = h('details', {}, h('summary', {}, 'Settings'), h('div', { className: 'x91-body' }, nums.map(n => n.row), force.row, calc.row, law.row, trace.row, ticks.map(t => t.row),
    h('label', {}, 'Starting number', clockBox),
    h('p', { className: 'soft' }, 'In 1991 the clock of the PC decided where the magnets of layouts 4 and 7 went. The same starting number always gives the same places.'),
    btn('Add a magnet at the club', () => press('Insert')), btn('Remove the magnet you are holding', () => press('Delete'))));
  const touch = click() === 'tap', rows = KEYLIST.filter(k => !touch || k[2]), cell = ([names, , buttons]) => touch ? buttons.map(([t, k]) => btn(t, () => press(k))) : names;
  const keys = h('details', {}, h('summary', {}, touch ? 'The keys of 1991, as buttons' : 'Keys'), h('div', { className: 'x91-body' }, h('p', { className: 'soft' }, touch ? 'These buttons do what the keys did.' : 'Click the picture first, and then these keys work.'),
    h('table', { className: touch ? 'x91-touch' : '' }, h('tbody', {}, rows.map(k => h('tr', {}, h('td', {}, cell(k)), h('td', {}, k[1])))))));
  const tint = h('details', {}, h('summary', {}, 'Colours'), h('div', { className: 'x91-body' }, h('p', { className: 'soft' }, LEFT), BUTTONS.map(([t, k]) => btn(t, () => press(k)))));
  const faults = h('details', {}, h('summary', {}, `Faults of the 1991 program that we kept (${FAULTS.length})`), h('div', { className: 'x91-body' }, h('dl', {}, FAULTS.map(f => [h('dt', {}, f.name), h('dd', {}, f.text)]))));
  const about = h('details', {}, h('summary', {}, 'How close is this to the original?'), h('div', { className: 'x91-body' },
    h('p', {}, 'In every run that we stopped and compared, the picture was the same as in the 1991 program. One of them was a finished basin map, which takes almost four million steps.'),
    h('p', {}, 'The speed cannot be the same, because the original ran as fast as each PC allowed.'),
    h('p', {}, 'We left out the help pages, menus, the colour editor and picture files. Their buttons open the lists on this page instead.')));
  const note = h('div', { className: 'x91-paper x91-note' }), said = h('span', { role: 'status' }), steps = h('span', { className: 'soft' });
  const side = h('div', { className: 'x91-side x91-paper' }, h('div', { className: 'x91-head' }, h('h2', {}, 'Magnets and Pendulum, 1991'),
    h('p', { className: 'soft' }, 'By Josh Gordon, Rudy Rucker and John Walker, for Autodesk. From James Gleick\u2019s CHAOS: The Software. ',
      h('a', { href: 'https://github.com/rudyrucker/chaos', target: '_blank', rel: 'noopener' }, 'Their source code'), ', GPL version 3.')), switches, faults, keys, tint, about);
  const view = h('div', { className: 'x91-view' }, canvas), mainCol = h('div', { className: 'x91-main' }, view, row, note); let small = false;
  el.append(h('style', {}, CSS), h('div', { className: 'x91-in' }, mainCol, side)); root.append(el);
  const show = d => { d.open = true; d.scrollIntoView({ block: 'nearest' }); d.querySelector('input,select,summary').focus(); };

  function load(what) {
    slower.begin(performance.now()); const file = Object.hasOwn(FILES, what); if (file) slower.set();
    const keep = g ? g.soundflag : 0;
    if (!file || !g) {                               // a layout starts as the program would, F3 by F3, so the clock number means what it meant
      g = new Magnets91({ seed: clock }); g.soundflag = keep;
      for (let i = 1; !file && i < +what; i++) { g.key('F3'); g.loop(); }
    }
    if (file) g.loadFile(what);
    g.steps = 0; pushedAt = -1e9; budget = 0; lastState = ''; layout.s.value = String(what); clockBox.value = clock;
  }

  // ----- pointer: the club is the cursor. The page cannot move the mouse, as 1991 did, so the gap closes as you move. -----
  let off = [0, 0], at = null, down = null;
  const where = e => { const r = canvas.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) * (W - crop) / r.width) + crop, Math.floor((e.clientY - r.top) * H / r.height)]; };
  const inPicture = p => p[0] >= MINX && p[0] < W && p[1] >= 0 && p[1] < H;
  function track(e, jump) {
    const p = where(e);
    if (!inPicture(p)) { at = null; return p; }
    if (!at) off = [g.cursor.x - p[0], g.cursor.y - p[1]];
    if (jump) off = [0, 0];
    else if (at) {
      off = [g.cursor.x - at[0], g.cursor.y - at[1]];                          // the program may have moved its cursor since
      const gap = Math.hypot(...off), k = gap ? Math.max(0, 1 - Math.hypot(p[0] - at[0], p[1] - at[1]) / gap) : 0;
      off = [Math.round(off[0] * k), Math.round(off[1] * k)];
    }
    if (jump || at && (p[0] !== at[0] || p[1] !== at[1])) g.mouse(Math.max(MINX, Math.min(W - 1, p[0] + off[0])), Math.max(0, Math.min(H - 1, p[1] + off[1])));
    at = p; return p;
  }
  canvas.addEventListener('pointermove', e => {
    if (!g || (e.pointerType !== 'mouse' && !down)) return;
    const p = track(e, e.pointerType !== 'mouse');
    if (down) down.moved ||= Math.hypot(p[0] - down.p[0], p[1] - down.p[1]) > 6;
    canvas.style.cursor = inPicture(p) ? 'none' : hotspotAt(...p) ? 'pointer' : 'default';
  });
  canvas.addEventListener('pointerleave', () => { at = null; });
  canvas.addEventListener('pointerdown', e => {
    if (!g) return; canvas.focus({ preventScroll: true }); wake();
    const p = where(e), touch = e.pointerType !== 'mouse';
    if (!inPicture(p)) return menu(hotspotAt(...p), e.button === 2);
    if (touch) { down = { p, moved: false }; canvas.setPointerCapture(e.pointerId); track(e, true); return; }
    track(e, false); if (g.clubflag === 1) pushedAt = g.steps; g.click(e.button === 2);
  });
  canvas.addEventListener('pointerup', () => { if (down && !down.moved) { if (g.clubflag === 1) pushedAt = g.steps; g.click(); } down = null; at = null; });
  canvas.addEventListener('pointercancel', () => { down = null; at = null; });
  canvas.addEventListener('mousedown', e => e.preventDefault());       // focus is moved by hand, above
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  function menu(spot, right) {
    if (!spot) return;
    const k = spot.key;
    if (spot.what) { show(switches); nums.find(n => n.what === spot.what).i.focus(); }
    else if (k === 'F1') show(keys); else if (k === 'F2') layout.s.focus(); else if (k === 'F4') show(switches); else if (k === 'Alt+X') shut();
    else if (k === 'F3') press(k); else press(k, right && spot.tool !== undefined);
  }
  const NAMED = { ArrowUp: 'Up', ArrowDown: 'Down', ArrowLeft: 'Left', ArrowRight: 'Right', Home: 'Home', End: 'End', PageUp: 'PageUp', PageDown: 'PageDown', Enter: 'Enter', Insert: 'Insert', Help: 'Insert', Delete: 'Delete', Backspace: 'Delete' };
  canvas.addEventListener('keydown', e => {
    if (!g) return; let k = isKey(e); const c = e.code;
    if (k) ; else if (e.altKey && !e.metaKey && !e.ctrlKey) { if (c === 'KeyX') { e.preventDefault(); return shut(); } if (['KeyR', 'KeyN', 'KeyV'].includes(c)) k = 'Alt+' + c[3]; else if (c === 'KeyL') { e.preventDefault(); return layout.s.focus(); } }
    else if (e.ctrlKey && c === 'KeyZ') k = 'Ctrl+Z';
    else if (e.metaKey || e.ctrlKey) return;
    else if (c === 'Space') k = e.shiftKey ? 'Shift+Space' : ' ';
    else if (NAMED[e.key]) k = NAMED[e.key];
    else if (e.key === 'F3') k = 'F3';
    else if (e.key === 'F1' || e.key === 'F2' || e.key === 'F4') { e.preventDefault(); return menu({ key: e.key }); }
    else if (/^[a-zA-Z0-9,.+\-]$/.test(e.key)) k = e.key === e.key.toUpperCase() && !e.shiftKey ? e.key.toLowerCase() : e.key;   // caps lock is not Shift
    if (k === null || (e.repeat && k === 'Enter')) return;
    e.preventDefault(); if (k === 'Alt+V') wake(); press(k);
  });
  el.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); shut(); } e.stopPropagation(); });

  // ----- sound: the PC speaker, one note a step, off until asked -----
  function wake() { if (!audio && window.AudioContext) { audio = {}; } if (audio && !audio.ctx) { audio.ctx = new AudioContext(); audio.osc = audio.ctx.createOscillator(); audio.osc.type = 'square'; audio.gain = audio.ctx.createGain(); audio.gain.gain.value = 0; audio.osc.connect(audio.gain).connect(audio.ctx.destination); audio.osc.start(); } audio?.ctx.resume(); }
  function sound(moving) {
    const tones = g.tones.splice(0);
    if (!audio?.ctx) return;
    const t = audio.ctx.currentTime, on = !!g.soundflag, f = on && moving ? g.pitch() : 0;
    if (on && tones.length) { let at = t; audio.gain.gain.cancelScheduledValues(t); for (const [hz, ms] of tones) { audio.osc.frequency.setValueAtTime(Math.max(20, hz), at); audio.gain.gain.setValueAtTime(hz ? 0.03 : 0, at); at += ms / 1000; } audio.gain.gain.setValueAtTime(0, at); audio.busy = at; }
    else if (!on || !(audio.busy > t)) { audio.gain.gain.setTargetAtTime(f >= 20 && f < 12000 ? 0.03 : 0, t, 0.004); if (f >= 20 && f < 12000) audio.osc.frequency.setValueAtTime(f, t); }
  }

  // ----- the loop -----
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    let moving = false;
    for (let i = g.queue.length + 1; i > 0; i--) moving = g.loop();           // every key is heard, even when stopped
    if (moving) {
      const each = speed ? 1 / (pace(g.n) * speed) + g.delayfactor / 1000 : 0, until = performance.now() + 9;
      if (each) { budget += dt / each - 1; while (budget >= 1) { budget--; if (!(moving = g.loop())) break; if (performance.now() > until) { budget = 0; break; } } }
      else while (performance.now() < until) { for (let i = 0; i < 50 && moving; i++) moving = g.loop(); if (!moving) break; }
    } else budget = 0;
    paint(now); sound(moving); sync();
  }
  function paint(now) {
    if (g.clubflag === 2) slower.set();       // a magnet was taken up, so the layout is no longer one that was counted
    slower.mixed = !paints.counted || scattered(g); if (slower.holds(speed, now)) return;
    shown.at(paints, false, now);       // in 1991 the colours could also move by themselves; with the bob running, some places would flash too often
    if (shown.now !== painted) { painted = shown.now; painted.forEach((c, i) => { pal[i] = 0xff000000 | parseInt(c.slice(5, 7), 16) << 16 | parseInt(c.slice(3, 5), 16) << 8 | parseInt(c.slice(1, 3), 16); }); }
    const fb = g.fb; for (let i = 0; i < px.length; i++) px[i] = pal[fb[i]]; ctx.putImageData(img, -crop, 0); }
  function stateText() {
    if (g.basinsDone) return 'The basins are finished.';
    if (g.stopped) return 'Stopped. Press Run to go on.';
    if (g.clubflag === 0) return 'The bob is ready. Press Let go.';
    if (g.basinflag) return `Drawing basins, pass ${4 - Math.log2(g.basinstep)} of 4.`;
    if (g.clubflag === 2) return 'You are holding a magnet.';
    if (g.rollflag) return 'The bob is moving.';
    const i = g.magnet.slice(0, g.n).findIndex(m => m.x === g.ballx && m.y === g.bally);
    return i >= 0 ? `The bob is caught by magnet ${i + 1}. You can knock it loose with the club.` : 'Waiting.';
  }
  function sync() {
    const s = stateText() + (slower.slow(speed) ? ' ' + SLOWER : ''); if (s !== lastState) { said.textContent = s; lastState = s; }
    steps.textContent = ` Step ${g.steps.toLocaleString('en-GB')}`;
    const set = (e, k, v) => { if (e[k] !== v) e[k] = v; };
    set(go, 'textContent', g.clubflag === 1 ? 'Push' : g.clubflag === 2 ? 'Drop' : 'Let go'); set(stop, 'textContent', g.stopped ? 'Run' : 'Stop');
    set(layout.s, 'value', g.fileName || String(Math.min(7, g.confignumber + 1)));
    for (const n of nums) if (document.activeElement !== n.i) set(n.i, 'value', String(n.get()));
    set(force.s, 'value', String(g.forcetype)); set(calc.s, 'value', String(g.rkflag)); set(law.s, 'value', String(g.frictiontype)); set(trace.s, 'value', String(g.tracetype));
    for (const t of ticks) set(t.c, 'checked', !!g[t.field]);
    g.pushed = g.steps - pushedAt < 3000;
    const f = FAULTS.find(q => q.near?.(g)) || null, id = f ? f.id : '';
    if (id !== lastNote) {                            // the fault at work now, named where you are looking
      lastNote = id; note.replaceChildren(h('p', { className: 'soft' }, said, steps), ...(f ? [h('p', {}, h('b', {}, f.name), f.text)] : []));
    }
  }
  // Whole device pixels wherever there is room, so every 1991 pixel is the same size. On a narrow screen the grey column is left off.
  function fit() {
    if (el.hidden) return;
    const narrow = innerWidth <= 700, d = devicePixelRatio || 1; crop = narrow ? MINX : 0;
    const w = W - crop, side = !narrow && innerWidth >= 1040 ? 352 : 0, aw = (el.clientWidth - (narrow ? 16 : 32) - side) * d, ah = (innerHeight - (narrow ? 0 : 200)) * d;
    const f = Math.min(aw / w, Math.max(1, ah / H)), k = f < 1 ? f : Math.floor(f + 1e-6);
    if (canvas.width !== w) { canvas.width = w; canvas.height = H; }
    // On a phone, as soon as the page is scrolled, the picture takes at most 45% of the height. The margin makes up for it, so nothing below jumps.
    small = narrow && el.scrollTop > 8; const tall = H * k / d, high = small ? Math.min(tall, innerHeight * 0.45 - 16) : tall;
    canvas.style.width = w * k / d * high / tall + 'px'; canvas.style.height = high + 'px'; canvas.style.imageRendering = high < tall ? 'auto' : ''; view.style.marginBottom = tall - high + 'px'; el.style.scrollPaddingTop = narrow ? high + 24 + 'px' : '';
    row.style.maxWidth = note.style.maxWidth = Math.max(w * k / d, Math.min(640, innerWidth - 16)) + 'px';
  }
  addEventListener('resize', fit); el.addEventListener('scroll', () => { if (small !== (innerWidth <= 700 && el.scrollTop > 8)) fit(); }, { passive: true });

  function shut() { if (el.hidden) return; api.close(); onClose?.(); }
  const api = {
    open(what = 1) {
      if (dead || !el.hidden) return;
      opener = document.activeElement; clock = (seed ?? Math.floor(Date.now() / 1000)) & 0xffff;    // randomize() read the clock, in seconds
      el.hidden = false; el.scrollTop = 0; el.setAttribute('data-mode91-open', ''); g = null; paints.spin = 0; paints.grey = false; paints.number = 0; paints.reset(); load(FILES[what] || (what >= 1 && what <= 7) ? what : 1);
      fit(); lastNote = null; last = performance.now(); raf = requestAnimationFrame(frame); canvas.focus({ preventScroll: true });
    },
    close() {
      if (el.hidden) return;
      cancelAnimationFrame(raf); el.hidden = true; el.removeAttribute('data-mode91-open'); g = null;
      audio?.ctx?.close(); audio = null; opener?.focus?.({ preventScroll: true });
    },
    dispose() { api.close(); dead = true; removeEventListener('resize', fit); el.remove(); },
    get engine() { return g; },
  };
  return api;
}
