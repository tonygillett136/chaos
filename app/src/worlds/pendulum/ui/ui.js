// Everything a person touches in world 1. Real HTML controls laid over the picture; the picture itself knows nothing of them.
// createUI({root, store, sim, picture, show, sound, experiments}) -> {say, announce, dispose} plus, as small extensions to the contract:
//   time(dt)      seconds the simulation should advance this frame: 0 while paused, else dt * speed
//   paused, bob   bob is null, or the weight in the visitor's hand shaped like a run, to add to picture.frame's runs
//   setShow(show), setMode91(mode91)   the show needs the UI and the UI needs the show, so one of them arrives late
import { createGestures, NEAR } from './gestures.js';
import { createStrip } from './strip.js';
import { createWords } from '../../../engine/ui/words.js';
import { createDraft } from '../../../engine/ui/draft.js';
import { createFilms } from '../../../engine/ui/films.js';
import { BUTTON } from '../../../engine/text.js';
import { L, LOW, SLIP, NOTES, cards, num, placeText, turnWords } from './lines.js';
import { run as swingOut } from '../model/physics.js';
import { kind, sign, cap } from './names.js';
import { initialState, encodeLink } from '../model/store.js';
import { ACROSS } from '../../../engine/bed/grains.js';
import { WHOLE, MINW, width, unproject, zoomed, unit, dir } from './view.js';

const copy = o => structuredClone(o), same = (a, b) => JSON.stringify(a) === JSON.stringify(b), clampR = (x, y, r) => { const d = Math.hypot(x, y); return d > r ? [x * r / d, y * r / d] : [x, y]; };
const el = (tag, cls, attrs = {}) => { const e = document.createElement(tag); if (cls) e.className = cls; for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
const REACH = 4.4, MAGR = 3, QUIET = 4000, IDLE = 60000, RINGS = 56;

export function createUI({ root, store, sim, picture, show = null, sound = null, experiments = null, mode91 = null, clip = null, links = true, idle = IDLE, alone = () => () => {} }) {
  const ac = new AbortController(), signal = ac.signal, on = (t, n, f, o = {}) => t.addEventListener(n, f, { signal, ...o });
  const phone = matchMedia('(max-width: 720px)'), box = el('main', 'mp'), title = el('h1', 'mp-sr'); title.textContent = 'Magnets and Pendulum';
  let css = document.querySelector('link[data-mp]'); if (!css) { css = el('link', '', { rel: 'stylesheet', href: new URL('./ui.css', import.meta.url).href, 'data-mp': '' }); document.head.append(css); } css.media = 'all';          // off again when the world closes: other worlds use some of the same names
  if (!css.sheet) { box.style.display = 'none'; for (const n of ['load', 'error']) on(css, n, () => { box.style.display = ''; sync(); }); }   // never a flash of unstyled controls
  const in1991 = () => !!document.querySelector('[data-mode91-open]');
  const clipOf = () => typeof clip === 'function' ? clip() : clip;
  const showOf = () => typeof show === 'function' ? show() : show;

  // ---------- the pieces on the page, in tab order
  const ground = el('div', 'mp-ground', { tabindex: '0', role: 'application', 'aria-label': 'Sand with magnets under it. Press on it to let a weight go.', 'aria-describedby': 'mp-h1' });
  const over = el('div', 'mp-over'), ink = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); ink.setAttribute('class', 'mp-ink'); ink.setAttribute('aria-hidden', 'true');
  const hand = el('div', 'mp-hand', { 'aria-hidden': 'true' }), app = el('div', '', { role: 'application', 'aria-label': 'Weight and magnets' });
  const bob = el('button', 'mp-spot mp-bob', { type: 'button', 'aria-describedby': 'mp-h2' }); bob.innerHTML = '<i></i>'; app.append(bob);
  const tags = el('div', 'mp-tags', { role: 'group', 'aria-label': 'Try the last start again' }), tSame = el('button', 'mp-tag', { type: 'button', 'aria-keyshortcuts': 'P' }), tOver = el('button', 'mp-tag', { type: 'button', 'aria-keyshortcuts': 'N' }); tSame.textContent = BUTTON.tiny; tags.append(tSame, tOver);   // first the one that shows two weights part
  const loupe = el('div', 'mp-loupe', { role: 'slider', tabindex: '0', 'aria-label': 'Direction of the tiny change', 'aria-valuemin': '0', 'aria-valuemax': '7' }), lsvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), lcap = el('span', 'mp-lcap', { 'aria-hidden': 'true' }); lsvg.setAttribute('viewBox', '-60 -60 120 120'); lsvg.setAttribute('aria-hidden', 'true'); loupe.append(lsvg, lcap);
  const wire = el('div', 'mp-wire', { role: 'slider', tabindex: '0', 'aria-label': 'Move the line between the held layout and the current one', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-orientation': 'horizontal' }); wire.innerHTML = '<b class="l">held</b><b class="r">now</b><i></i>';
  const stamps = el('div', 'mp-stamps', { role: 'group', 'aria-label': 'Saved layouts' });
  const line = el('button', 'mp-line', { type: 'button', 'aria-describedby': 'mp-h3' }), foot = el('div', 'mp-foot'), quiet = el('div', 'mp-quiet mp-paper', { role: 'group', 'aria-label': 'Controls' }), bMap = el('button', 'mp-tag mp-map', { type: 'button', 'aria-keyshortcuts': 'M' }), bFall = el('button', 'mp-tag mp-fall', { type: 'button' }), bKeep = el('button', 'mp-tag mp-keep', { type: 'button' }); bKeep.textContent = 'Save this moment'; bKeep.hidden = bFall.hidden = true;
  const q = t => { const b = el('button', 'mp-b', { type: 'button' }); b.textContent = t; quiet.append(b); return b; }, bPause = q(BUTTON.pause), bSound = q(BUTTON.sound), bLook = q(BUTTON.more); bPause.setAttribute('aria-keyshortcuts', 'Space'); bLook.setAttribute('aria-keyshortcuts', 'L'); bLook.setAttribute('aria-expanded', 'false'); bLook.setAttribute('aria-controls', 'mp-strip');
  const roll = el('div', 'mp-strip mp-paper', { id: 'mp-strip', role: 'region', 'aria-label': BUTTON.more }); roll.hidden = true;
  const live = el('div', 'mp-sr', { 'aria-live': 'polite', role: 'status' }), help = el('div', '', { hidden: '' });
  help.innerHTML = '<p id="mp-h1">Use the arrow keys to move the view when you are zoomed in, and plus and minus to zoom.</p><p id="mp-h2">Use the arrow keys to move the weight, with Shift for larger steps and Alt for smaller ones. Press Enter to let it go.</p><p id="mp-h3">Opens the row of controls.</p><p id="mp-h4">Use the arrow keys to move the magnet. Press Enter to guess while a weight is swinging, or to open the settings of the magnet. Press Delete to remove it.</p>';
  foot.append(bFall, bMap, quiet, roll); over.append(app, tags, loupe, wire); box.append(title, ground, ink, hand, over, bKeep, foot, stamps, line, live, help); root.append(box);
  const rows = new ResizeObserver(() => box.style.setProperty('--foot', `${foot.offsetHeight || 48}px`)); rows.observe(foot); signal.addEventListener('abort', () => rows.disconnect());

  // ---------- state, and changes that are still in the hand
  let dead = false, paused = false, open = false, page = 'numbers', magnet = null, magnetOnly = false, throwOn = false, letters = true, drops = 0;
  let aim = null, grip = null, held = null, sound1 = false, guess = null, job = null, result = null, ring64 = null, wipe = .5, lastStop = -1e9, lastTouch = performance.now(), spaceDown = false, spaceUsed = false, thrown = { speed: 1, angle: 0 };
  const times = new Map(), ends = new Map(), mine = new Set(), guessed = new Map();
  try { letters = localStorage.getItem('mp-letters') !== 'off'; } catch { /* private window */ }
  const state = () => D.state, moving = () => sim.runs.filter(r => r.lies === null);   // still on the way: newly let go, or woken by a change of rules
  let pushed = {};
  function push() { const s = state(), k = (n, v, f) => { const j = JSON.stringify(v); if (pushed[n] !== j) { pushed[n] = j; f(v); } };
    k('rules', s.rules, v => { sim.setRules(v); picture.setRules?.(v); }); k('view', s.view, v => picture.setView?.(v)); k('map', s.map, v => picture.setMap?.(v));
    const w = !s.held ? 0 : phone.matches ? Math.round(wipe) : wipe; k('held', [s.held, w], () => picture.setHeld?.(s.held ? s.held.rules : null, w, s.held?.map)); }
  // A start whose bob was swinging when the rules changed no longer says what happened. The mark goes in with the same commit, so undo and links agree.
  // One still waiting to begin simply belongs to the new rules.
  const runOf = s => sim.runs.findLast(r => !r.held && r.id === s.id), bent = s => !!s && (!!s.mixed || crossed.has(s.id) || !!runOf(s)?.mixed);
  function save(label, fn) {
    return store.commit(label, d => { const out = fn(d), s = out ?? d, key = store.rulesKey(s.rules), turns = key !== store.rulesKey(sim.rules);
      for (const t of s.starts) { const r = runOf(t); if (r && !r.done && r.steps === 0) t.r = key; else if (!t.mixed && (bent(t) || turns && r && !r.done)) t.mixed = true; } return out; });
  }
  const D = createDraft({ store, touched: () => touch(), shown: push, synced: () => sync(), keep(d, label) {
    const ruled = !same(d.rules, store.state.rules); if (ruled) { autoStamp(); ring64 = null; result = null; stopJob(); }
    save(label, s => { for (const k in d) s[k] = d[k]; }); if (ruled && d.rules.g === 0) tell(L.frictionless);
  } }), { edit, settle, drop: drop1 } = D;
  let stampedAt = 0;
  function autoStamp() { const n = store.state.starts.length; if (n && n !== stampedAt) { store.stamp(); stampedAt = n; } }

  // ---------- words. `say` is the show's; `tell` is ours and goes away by itself.
  const W = createWords(line, live), { say, tell, announce } = W;
  // ---------- where things are
  const project = (x, y) => picture.project(x, y), flat = (x, y) => picture.project(x, y, 0), un = (x, y) => unproject(flat, x, y, state().view);   // the ground is uneven; aiming by hand works on the level beneath it
  const magnets = () => state().rules.magnets, find = id => magnets().find(m => m.id === id), tagged = s => typeof s?.tag === 'string' && /^(nudge|edge|pair)/.test(s.tag);
  const base = () => store.state.starts.findLast(s => !tagged(s)) ?? null, partner = () => { const s = store.state.starts.at(-1); return tagged(s) ? s : null; };
  const aimNow = () => aim ?? (base() ? { x: base().x, y: base().y } : { x: 1.2, y: .8 });
  const scale = () => Math.min(1, width(state().view) / WHOLE);
  function hit(sx, sy) { if (inDemo()) return null; let best = null, d = 1e9; for (const m of magnets()) { const p = project(m.x, m.y), e = m.r ?? .2, a = project(m.x + e, m.y), b = project(m.x, m.y + e); if (!p) continue;
    // The hill is an ellipse on the screen; never less than 24 px, never more than 60, so bare sand between close magnets stays pressable.
    const rx = a ? Math.min(60, Math.max(NEAR, Math.abs(a[0] - p[0]))) : NEAR, ry = b ? Math.min(60, Math.max(NEAR, Math.abs(b[1] - p[1]))) : NEAR, k = Math.hypot((sx - p[0]) / rx, (sy - p[1]) / ry); if (k <= 1 && k < d) { d = k; best = m.id; } } return best; }
  let picking = false, pickNext = null;
  function preview(x, y) { pickNext = [x, y]; if (picking) return; picking = true; (async () => { while (pickNext) { const p = pickNext; pickNext = null; const r = await picture.pick(...p).catch(() => null); if (hand.classList.contains('on')) held = r ? { x: r.x, y: r.y } : null; } picking = false; })(); }
  function handAt(x, y, up = 0) { hand.classList.add('on'); hand.style.transform = `translate(${x}px,${y - up}px)`; hand.classList.toggle('up', up > 4); preview(x, y - up); if (W.text) { const r = line.getBoundingClientRect(); if (x > r.left - 40 && x < r.right + 40 && y - up > r.top - 40 && y - up < r.bottom + 40) W.say(''); } }
  const handOff = () => { hand.classList.remove('on', 'up'); held = null; pickNext = null; arrow(null); };

  // ---------- letting go
  let kept = null;   // the show's note about a chosen pair, for as long as that pair is what lies on the sand
  const touch = () => { lastTouch = performance.now(); const note = showOf()?.note, r = showOf()?.touched?.() ?? null; if (note && (r === 'opening' || r === 'yours')) kept = { note, drops }; return r; }, noteNow = () => showOf()?.note ?? (kept?.drops === drops ? kept.note : null), inDemo = () => showOf()?.playing === 'demo';
  const rulesKey = store.rulesKey;
  function letGo(p, { vx = 0, vy = 0, tag, also } = {}) {
    settle(); touch();
    const id = store.state.starts.reduce((a, s) => Math.max(a, Number(s.id) || 0), 0) + 1, start = { id, x: p.x, y: p.y, vx, vy, r: rulesKey(store.state.rules), ...(tag ? { tag } : {}) };
    mine.add(id); unlearn(id); drops++; twin = tag ? id : null; if (!tag) { aim = { x: p.x, y: p.y }; ring64 = null; if (result && !result.aim) result = null; }
    save(tag ? (tag.startsWith('edge') ? 'the edge' : 'almost the same') : vx || vy ? 'the throw' : 'let go', s => { s.starts.push(start); also?.(s); });
    sim.drop(start); hush = performance.now(); if (paused) tell(L.pausedDrop, 'time'); else if (!tag && W.text && !guess) say('');
    // While something is held, the same start also swings under the held rules.
    if (store.state.held) sim.drop({ ...start, id: `held${id}` }, { rules: store.state.held.rules }); sync(); return start;
  }
  async function dropAt(x, y) { handOffSoon(); const p = await picture.pick(x, y).catch(() => null); if (dead) return; if (!p || Math.hypot(p.x, p.y) > REACH) return tell(L.far); letGo(p, throwOn ? velocity() : {}); }
  const handOffSoon = () => { hand.classList.add('go'); setTimeout(() => { hand.classList.remove('go'); }, 180); handOff(); };
  const velocity = () => { const a = thrown.angle * Math.PI / 180; return { vx: thrown.speed * Math.cos(a), vy: thrown.speed * Math.sin(a) }; };
  const letGoAim = () => letGo(aimNow(), throwOn ? velocity() : {});
  function nudge() { const b = base(); if (!b) return tell(L.needDrop); settle(); const n = store.state.nudge, d = dir(n.turn); return letGo({ x: b.x + d[0] * n.size, y: b.y + d[1] * n.size }, { vx: b.vx, vy: b.vy, tag: `nudge:${n.size}:${n.turn}`, also: s => { s.nudge.turn = (n.turn + 1) % 8; } }); }
  const heldEnds = new Map(), sent = new Map();   // sent: for each start that was sent elsewhere, how far it moved and where its twin ends

  // ---------- what happened. Only events are spoken, and only about what the visitor let go.
  // A resting bob that new rules have moved comes to rest again. Its first ending still colours its start; only a guess, or a listener, needs the second.
  function rested(run) { if (run.held) return; lastStop = performance.now(); if (guess?.start === run.start) { const g = guess; guess = null; mark(null); return tell(L.guess(g.said, run.lies)); } if (mine.has(run.start.id)) announce(L.lies(run.lies)); sync(); }
  const crossed = new Set();                                                // ended under rules that changed on the way, so never compared
  function ended(run) {
    const s = run.start, got = run.end; if (run.held) { const id = +String(s.id).slice(4); heldEnds.set(id, got); if (ends.has(id)) tell(L.both(ends.get(id), got), 'keep', 8000); return; }
    const before = times.get(store.state.starts.slice(0, Math.max(0, store.state.starts.findIndex(t => t.id === s.id))).findLast(t => !tagged(t) && times.has(t.id))?.id), took = got === 'moving' ? null : run.t; if (took != null) times.set(s.id, took); const look = open && !magnetOnly && took != null;
    lastStop = performance.now(); if (guess && guess.start === s) { const g = guess; guess = null; ends.set(s.id, got); run.mixed ? crossed.add(s.id) : crossed.delete(s.id); mark(null); return tell(L.guess(g.said, got) + (look ? L.twinTook(took) : '')); }
    run.mixed ? crossed.add(s.id) : crossed.delete(s.id); if (!mine.has(s.id) && !store.state.starts.some(t => t.id === s.id)) return; ends.set(s.id, got);
    const t = store.state.starts.find(t => t.id === s.id), extra = (look && tagged(t) ? L.twinTook(took) : '') + (heldEnds.has(s.id) ? L.heldAlso(heldEnds.get(s.id)) : ''); if (!t) return;
    if (duo && (s.id === duo.a || s.id === duo.t)) {
      const [a, w] = [duo.a, duo.t].map(id => store.state.starts.find(z => z.id === id)); if (!a || !w || bent(a) || bent(w)) duo = null;
      else { if (ends.has(a.id) && ends.has(w.id)) { const d = duo; duo = null; tell(`${L.twinsEnd(d.grains, ends.get(a.id), ends.get(w.id))}${open && !magnetOnly && times.has(a.id) && times.has(w.id) ? L.bothTook(times.get(a.id), times.get(w.id)) : ''}`, 'compare', 12000); } return sync(); }
    }
    if (sent.has(t.id)) { const q = sent.get(t.id), w = `${q.moved} ${L.instead(got, bent(t) ? null : q.from)}${extra}`; tell(w, 'compare', 10000); }
    else if (tagged(t)) { const b = store.state.starts.slice(0, store.state.starts.indexOf(t)).findLast(x => !tagged(x)), [, size, turn] = t.tag.split(':'), was = b?.r === t.r && !bent(t) && !bent(b) ? ends.get(b.id) : null;   // an ending under other rules is not a fair comparison
      say(L.again(was, got) + extra, 'compare', 8000); announce(`${size ? `The start was moved by ${num(+size)}${turn == null ? '' : ` ${turnWords(+turn)}`}. ` : ''}${L.again(was, got)}${extra}`); }
    else if (look) tell(L.took(got, took, before) + extra, 'notes', 12000);
    else if (got === 'none' || got === 'moving' || extra) tell(L.ended(got) + extra); else announce(L.ended(got));
    sync();
  }
  const offs = [sim.on('caught', ended), sim.on('none', ended), sim.on('moving', ended), sim.on('rested', rested), sim.on('woken', () => sync()), store.on('change', changed), store.on('stamps', () => sync())];
  let friction = null; const low = () => state().rules.g < LOW;
  // Said when friction itself comes down that far or moves while it is there, and not again for every other change.
  function doubt() { const g = store.state.rules.g; if (g !== friction && g < LOW && g > 0) tell(L.lowMap, 'notes', 9000); friction = g; }
  // What the notes have to say first, before the notes that are always there.
  const standing = () => [...cards(noteNow() ?? ''), ...(low() ? [state().rules.g > 0 ? `${L.lowMap} ${L.anyGrey}` : L.anyGrey] : [])].filter(Boolean), notes = () => [...standing(), ...NOTES.map(t => typeof t === 'function' ? t(state().rules) : t)];
  function stale() { const a = store.state.starts, k = rulesKey(store.state.rules); if (a.length && a.every(s => s.mixed || s.r !== k)) tell(L.stale, 'notes', 12000); }   // a link whose marks cannot swing again
  // What is remembered about a weight, how it ended and how long it took, is filed under its number, and a number is used again after an undo or 'start again'.
  // So whenever the table changes, whatever was remembered about, or is still swinging for, another weight of the same number goes.
  const whose = new Map(), unlearn = id => { for (const m of [ends, times, crossed, sent, heldEnds]) m.delete(id); }, alike = (a, b) => a.x === b.x && a.y === b.y && (a.vx ?? 0) === (b.vx ?? 0) && (a.vy ?? 0) === (b.vy ?? 0) && (a.r ?? b.r) === (b.r ?? a.r);
  function recall() {
    for (const s of store.state.starts) { const was = whose.get(s.id); if (was === s) continue; whose.set(s.id, s); if (!was || alike(was, s)) continue; unlearn(s.id); for (const r of sim.runs.filter(r => (r.held ? +String(r.id).slice(4) : r.id) === s.id && !alike(r.start, s))) sim.remove(r.id); }
    if (duo && ![duo.a, duo.t].every(id => store.state.starts.some(s => s.id === id))) duo = null;
  }
  function changed(e) { recall(); if (!ours) next = null; doubt(); if (e?.label === 'link' && e.kind === 'commit') stale(); if (e?.label === 'link' && e.kind === 'commit') { open = store.state.strip; magnet = null; page = 'numbers'; } push(); if (!links) return sync(); clearTimeout(changed.t); changed.t = setTimeout(() => { try { if (!dead) history.replaceState(history.state, '', '#' + linkNow()); } catch { /* a link that cannot be made is not worth an interruption */ } }, 250); sync(); }

  let next = null, ours = false;          // what 'Show me' still has to do once the map is complete; anything else the visitor does ends it
  const linkNow = (only = s => s) => encodeLink(only({ ...store.state, starts: store.state.starts.map(s => bent(s) && !s.mixed ? { ...s, mixed: true } : s), strip: open && !magnetOnly }));   // opening a drawer is not an undo step, but a link remembers it

  // ---------- magnets
  const meaning = () => moving().length ? 'guess' : performance.now() - lastStop < 700 ? 'late' : 'options';
  function takeGuess(id) { const on1 = moving(), r = on1.findLast(r => !r.done) ?? on1.at(-1); if (!r) return tell(L.tooLate); guess = { said: id, start: r.start }; tell(L.guessAsked(id), 'notes', 0); mark(id); }
  function tapMagnet(id, means = meaning()) { touch(); if (means === 'guess') takeGuess(id); else if (means === 'late') tell(L.tooLate); else openMagnet(id); }
  function openMagnet(id, focus) { touch(); magnet = id; if (!open) { magnetOnly = true; setOpen(true); } page = 'magnet'; sync(); if (focus) strip.first(); }
  function closeMagnet(back) { const id = magnet; if (id == null) return; magnet = null; page = 'numbers'; if (magnetOnly) setOpen(false); magnetOnly = false; sync(); if (back) spots.get(id)?.focus({ preventScroll: true }); }
  const freeId = () => { const u = new Set(magnets().map(m => Number(m.id))); for (let i = 0; i < 12; i++) if (!u.has(i)) return i; };
  function addMagnet(p) {
    settle(); if (magnets().length >= 12) return tell(L.full); const id = freeId();
    if (!p) { const v = state().view, w = Math.min(2.6, width(v) * .5); let best = -1; for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const x = v.x + i / 12 * w, y = v.y + j / 12 * w, q = project(x, y); if (!q || q[0] < 30 || q[0] > innerWidth - 30 || q[1] < 30 || q[1] > foot.offsetTop - 40) continue; const d = Math.min(1.2, ...magnets().map(m => Math.hypot(m.x - x, m.y - y))) - .15 * Math.hypot(x - v.x, y - v.y) / w; if (d > best) { best = d; p = { x: +x.toPrecision(3), y: +y.toPrecision(3) }; } } p ??= { x: +v.x.toPrecision(3), y: +v.y.toPrecision(3) }; }
    const [x, y] = clampR(p.x, p.y, MAGR); edit(`added ${kind(id).name}`, s => { s.rules.magnets.push({ id, x, y, q: 1 }); }); tell(L.added(id), 'numbers'); magnet = id; if (open) { page = 'magnet'; } sync(); mark(id, 1600); return id;
  }
  // A layout changes the rules and nothing else; the starts stay as marks, and one undo brings the old rules back.
  function layout(name, rules) { settle(); edit(`the layout ${name}`, s => { s.rules = copy(rules); const ids = rules.magnets.map(m => m.id); if (s.map.merge && !s.map.merge.every(i => ids.includes(i))) s.map.merge = null; }); if (magnet != null) closeMagnet(false); tell(L.layout(name), 'layouts'); }
  function removeMagnet(id) { if (magnets().length < 2) return tell(L.last); const inRow = roll.contains(document.activeElement) || spots.get(id) === document.activeElement; edit(`removed ${kind(id).name}`, s => { s.rules.magnets = s.rules.magnets.filter(m => m.id !== id); if (s.map.merge?.includes(id)) s.map.merge = null; }); closeMagnet(false); tell(L.removed(id)); if (inRow) (spots.values().next().value ?? bob).focus({ preventScroll: true }); }
  const spots = new Map(); let marked = null, markTimer = 0;
  function mark(id, ms) { marked = id; clearTimeout(markTimer); if (ms) markTimer = setTimeout(() => { if (marked === id) marked = null; sync(); }, ms); sync(); }
  const STEP = e => (e.shiftKey ? .1 : e.altKey ? 1e-4 : .01) * scale(), ARROW = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, tidy = v => +v.toPrecision(12);
  function spot(id) {
    const b = el('button', 'mp-spot', { type: 'button', 'aria-describedby': 'mp-h4' }); b.innerHTML = '<i></i>'; app.append(b); spots.set(id, b);
    on(b, 'click', () => { const m = meaning(); if (m === 'options') openMagnet(id, true); else tapMagnet(id, m); });
    on(b, 'keydown', e => { const a = ARROW[e.key], m = find(id); if (a && m) { e.preventDefault(); const s = STEP(e), [x, y] = clampR(tidy(m.x + a[0] * s), tidy(m.y + a[1] * s), MAGR); edit(`moved ${kind(id).name}`, d => { const q = d.rules.magnets.find(z => z.id === id); q.x = x; q.y = y; }, 'step'); } else if (e.key === 'F2') { e.preventDefault(); openMagnet(id, true); } else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); removeMagnet(id); } });
    return b;
  }
  on(bob, 'click', () => letGoAim()); on(bob, 'focus', () => sync()); on(bob, 'blur', () => sync());
  on(bob, 'keydown', e => { const a = ARROW[e.key]; if (!a) return; e.preventDefault(); const s = STEP(e), p = aimNow(), [x, y] = clampR(tidy(p.x + a[0] * s), tidy(p.y + a[1] * s), REACH); aim = { x, y }; sync(); clearTimeout(bob.t); bob.t = setTimeout(() => announce(`${num(x)}, ${num(y)}`), 700); });

  // ---------- close in and across
  function setView(v, how, label = 'zoom') { if (label === 'zoom' && v.w != null && v.w <= MINW * 1.001) tell(L.deep, 'map'); else if (v.w != null && v.w < .001 && (state().view.w ?? WHOLE) >= .001) tell(L.grainy, 'map'); edit(label, s => { s.view = v; }, how); }
  // Once an edge has been found, going closer heads for it, until the visitor slides away from it or starts somewhere new.
  let strayed = null; const found = () => { const a = store.state.starts, b = base(), e = b && a.slice(a.indexOf(b) + 1).findLast(s => /^(edge|pair):/.test(s.tag ?? '')); return e && e.r === rulesKey(state().rules) ? e : null; }, target = () => { const e = found(); return e && e.id !== strayed ? e : null; }, stray = () => { strayed = found()?.id ?? null; };
  function standOnEdge() { const e = found(); if (!e) return tell(L.needDrop); letGo({ x: e.x, y: e.y }, { vx: e.vx, vy: e.vy }); }
  const focusPoint = () => document.activeElement === ground || !base() || (state().view.w != null && Math.abs(unit(state().view, base()).x) > .5) ? { x: state().view.x, y: state().view.y } : base();
  const zoomBy = (f, how = 'step', e = f < 1 && target(), a = e || focusPoint()) => { const v = state().view, u = v.w == null || e ? { x: 0, y: 0 } : unit(v, a); setView(zoomed(v, a, u, width(v) * f), how); };
  const zoomTo = (w, how) => { const v = state().view, e = w < width(v) && target(), a = e || focusPoint(); setView(zoomed(v, a, v.w == null || e ? { x: 0, y: 0 } : unit(v, a), w), how === 'commit' ? 'commit' : how); };
  // Keys and buttons: the picture jumps at most once a second: each jump shows bare sand, coarse sand and fine sand in turn, and a faster run of them flashes. Presses that come sooner are added together, so none is lost.
  const paced = go => { let sum = null, next = 0, timer = 0; const now = () => { timer = 0; next = performance.now() + 1000; const s = sum; sum = null; if (!dead) go(s); }; return add => { sum = add(sum); if (timer) return; const left = next - performance.now(); if (left > 0) timer = setTimeout(now, left); else now(); }; };
  const zoomPace = paced(f => zoomBy(f)), panPace = paced(p => panBy(...p, 'step')), zoomStep = f => zoomPace(s => (s ?? 1) * f), panStep = (x, y) => panPace(s => [(s?.[0] ?? 0) + x, (s?.[1] ?? 0) + y]);
  const panBy = (ux, uy, how) => { const v = state().view; if (v.w == null) return; stray(); setView(zoomed(v, v, { x: ux, y: uy }, v.w), how, 'pan'); };
  let panAt = null, pinch = null;
  // The size of a pinch and the place under it, worked from where it began, so nothing drifts.
  function pinchStart(m) { settle(); const v = state().view, p = un(m.x, m.y); pinch = p && { v, p, d: m.d }; }
  function pinchMove(m) { if (!pinch) return; const now = un(m.x, m.y); if (!now) return; const u = unit(state().view, now), w = width(pinch.v) * pinch.d / m.d; if (pinch.v.w == null && w > WHOLE * .98 && state().view.w == null) return; setView(zoomed(pinch.v, pinch.p, u, w), 'drag'); }
  let wheelKind = null, wheelLast = 0, wheelSum = 1;   // wheelSum: the first two per cent snap back to the whole bed, so small steps are saved up
  function wheel(e) {
    e.preventDefault(); wake(); const t = performance.now(); if (t - wheelLast > 250) wheelKind = e.ctrlKey || Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? 'zoom' : 'pan'; wheelLast = t;   // up and down goes closer and farther, as maps do; sideways slides
    const dy = e.deltaY * (e.deltaMode ? 30 : 1), dx = e.deltaX * (e.deltaMode ? 30 : 1), v = state().view;
    if (wheelKind === 'zoom') { if (v.w == null && dy > 0) { wheelSum = 1; return; } const p = e.currentTarget === ground && un(e.clientX, e.clientY), f = Math.exp(Math.max(-60, Math.min(60, dy)) * (e.ctrlKey ? .012 : .005) + (v.w == null ? Math.log(wheelSum) : 0)); if (v.w == null && f > .97) { wheelSum = f; return; } wheelSum = 1; if (!p) return zoomBy(f); setView(zoomed(v, p, unit(v, p), width(v) * f), 'step'); }
    else if (v.w != null) { const c = flat(v.x, v.y), a = c && un(c[0] + dx, c[1] + dy); if (a) panBy(-unit(v, a).x, -unit(v, a).y, 'step'); }
  }

  // ---------- the measuring tools. One at a time; pressing again stops it.
  function stopJob() { if (!job) return; const j = job; job = null; try { j.cancel?.(); } catch { /* already over */ } }
  async function run(name, start) {
    if (job?.name === name) { stopJob(); return sync(); } if (!experiments) return tell(L.failed); stopJob(); settle(); touch(); const j = job = { name }; sync();
    try { const h = start(j); j.cancel = () => h?.cancel?.(); const r = await (h?.promise ?? h?.result ?? h); if (job !== j || dead) return; job = null; return r; } catch (e) { if (job === j) { job = null; if (e?.name !== 'AbortError') tell(L.failed); } } finally { if (!dead) sync(); }
  }
  // Answers in words go on the card above the row, where they push nothing aside; graphs go in the row.
  const report = t => tell(t, 'compare', open && page === 'compare' ? 0 : 12000);
  const setResult = r => { result = { ...r, fresh: true }; sync(); };
  async function findEdge() {
    const b = base(); if (!b) return tell(L.needDrop); const slow = setTimeout(() => { if (job?.name === 'edge') { job.slow = true; tell(L.edgeLook, 'compare', 0); sync(); } }, 250);
    const r = await run('edge', () => experiments.findEdge(b, store.state.rules)); clearTimeout(slow); if (r === undefined || r.cancelled || base() !== b) return;
    if (!r.found) { const odd = r.why === 'moving'; setResult({}); return tell(odd ? L.edgeMoving : open ? L.edgeNone : L.noElsewhere, 'compare', 8000); }
    const size = +r.size.toPrecision(3), turn = eighth(r.dir), moved = L.moved(r.size / (width(store.state.view) / ACROSS)), s = letGo({ x: r.to.x, y: r.to.y }, { vx: b.vx, vy: b.vy, tag: `edge:${size}:${turn}` });
    // Two starts only a few steps of a 64-bit number apart: the search can go no nearer.
    const last = r.size <= 5 * 2 ** (Math.floor(Math.log2(Math.max(Math.abs(b.x), Math.abs(b.y), 1e-300))) - 52), place = last ? L.lastDigit : L.edgeRead(size, turn, placeText(r.to, size, (x, y) => swingOut({ ...r.to, x, y }, state().rules).end === r.end)), look = open && page === 'compare';
    sent.set(s.id, { moved: look || last ? place : moved, from: b.r === s.r && !bent(b) ? r.from : null }); setResult({ go: true }); if (paused && !look) return; tell(look || last ? place : open ? L.sending(moved) : moved, 'compare', 0);
  }
  // 'Almost the same': the visitor's own start and a twin that ends elsewhere are let go again, together. One undo step; asked for again, it is only shown again.
  let duo = null, twin = null; const grains = size => size / (width(store.state.view) / ACROSS);
  async function pairUp() {
    const b = base(); if (!b) return tell(L.needDrop); const slow = setTimeout(() => { if (job?.name === 'pair') { job.slow = true; tell(L.twinLook, 'compare', 0); sync(); } }, 250);
    const r = await run('pair', () => (experiments.pair ?? experiments.findEdge)(b, store.state.rules)); clearTimeout(slow); if (r === undefined || r.cancelled || base() !== b) return;
    if (!r.found) return tell(r.why === 'moving' ? L.edgeMoving : experiments.pair ? L.twinNone : L.noElsewhere, 'compare', 8000);
    settle(); touch(); const key = rulesKey(store.state.rules), own = b.r === key && !bent(b), next = store.state.starts.reduce((a, s) => Math.max(a, Number(s.id) || 0), 0) + 1, a = own ? b : { id: next, x: b.x, y: b.y, vx: b.vx, vy: b.vy, r: key }, after = store.state.starts.slice(store.state.starts.indexOf(b) + 1);
    const was = own && after.find(s => s.tag?.startsWith('pair:') && s.x === r.to.x && s.y === r.to.y && s.r === key && !bent(s)), t = was || { id: own ? next : next + 1, x: r.to.x, y: r.to.y, vx: b.vx, vy: b.vy, r: key, tag: `pair:${+r.size.toPrecision(3)}:${eighth(r.dir)}` };
    if (!was) save('almost the same', s => { if (!own) s.starts.push(a); s.starts.push(t); });
    for (const s of [a, t]) { unlearn(s.id); mine.add(s.id); sim.remove(s.id); sim.remove(`held${s.id}`); } drops++; guess = null; mark(null); result = null;
    twin = t.id; duo = { a: a.id, t: t.id, grains: grains(r.size) }; for (const s of [a, t]) { sim.drop({ ...s }); if (store.state.held) sim.drop({ ...s, id: `held${s.id}` }, { rules: store.state.held.rules }); }
    hush = performance.now(); showOf()?.pair?.(a, t); tell(paused ? L.pausedDrop : L.twin(duo.grains), 'compare', 0); sync();
  }
  // The last two that were let go side by side and ended apart: what 'Keep this' keeps. Gone as soon as something else is let go or the rules change.
  const isPair = (a, t) => a && t && a.r === t.r && t.r === rulesKey(state().rules) && !bent(a) && !bent(t) && [a, t].every(s => ends.has(s.id) && ends.get(s.id) !== 'moving') && ends.get(a.id) !== ends.get(t.id);
  const split = () => { const a = base(), t = store.state.starts.find(s => s.id === twin && tagged(s)) ?? partner(); return isPair(a, t) && !moving().some(r => !r.held) ? [a, t] : null; };
  // ---------- falling into the edge
  const falling = () => !!showOf()?.falling, canFall = () => !!(experiments?.dive && showOf()?.fall); let fallEnd = -1e9, fell = false, ran = null;
  // ran: where a fall runs out of pattern, {r: the rules, w: how wide it is there}. The offer holds only while both are still so; undo, a zoom or another table ends it.
  const diving = () => fell || falling() || job?.name === 'dive', outAt = () => !!ran && !falling() && ran.r === rulesKey(state().rules) && Math.abs(width(state().view) / ran.w - 1) < .01, slips = () => outAt() && state().rules.g > SLIP;
  const fallWord = () => diving() ? 'Stop' : slips() ? L.slip : L.dive;
  async function fallIn() {
    if (falling()) { touch(); return sync(); } if (performance.now() - fallEnd < 500) return; if (job?.name !== 'dive' && slips()) edit('friction', s => { s.rules.g = SLIP; }); if (job?.name !== 'dive') ran = null; if (W.text.startsWith(L.plainer)) say(''); if (state().map.show !== 'all') askMap('all');
    const near = target() ?? base(), slow = setTimeout(() => { if (job?.name === 'dive') tell(L.diving, 'map', 0); }, 250), r = await run('dive', () => experiments.dive(store.state.rules, { near: near ? { x: near.x, y: near.y } : null, from: 10, to: MINW }));
    clearTimeout(slow); if (W.text === L.diving) say(''); if (r === undefined || r.cancelled) return; if (!r.found) { if (r.why === 'plain') ran = { r: rulesKey(state().rules), w: width(state().view) }; tell(L.noDive(r.why), 'map', 9000); return sync(); } if (paused) setPaused(false); showOf().fall({ x: r.x, y: r.y, to: Math.max(MINW, r.to ?? MINW) }); if (r.to > MINW * 1.01) ran = { r: rulesKey(state().rules), w: r.to };   // no deeper than the place stays worth looking at
    sync();
  }
  // ---------- keeping the moment. Made here, saved by the visitor's own press, never sent.
  const films = createFilms({ clip: clipOf, name: 'magnets-and-pendulum', say, tell, synced: () => { if (!dead) sync(); } });
  const filmed = () => { const t = store.state.starts.at(-1), a = base(), k = rulesKey(state().rules); return !t ? [] : tagged(t) && a && a.r === t.r && t.r === k ? [a, t] : [t]; };   // the starts a film shows: the same choice as lastMoment in show.js
  async function makeClip(kind) {
    if (!clipOf() || films.busy) return; if (!store.state.starts.length) return tell(L.needDrop);
    if (kind === 'film' && filmed().some(s => bent(s) || s.r && s.r !== rulesKey(state().rules))) return tell(L.clipOld, 'keep', 8000);   // a film swings it again under today's rules, so it would show what never happened
    stopJob(); settle(); if (paused) setPaused(false); return films.make(kind, { silent: !sound1 });
  }
  function eighth([x, y]) { let t = 0, m = -2; for (let i = 0; i < 8; i++) { const d = dir(i), k = d[0] * x + d[1] * y; if (k > m) { m = k; t = i; } } return t; }
  async function ring() { const b = base(); if (!b) return tell(L.needDrop); const size = store.state.nudge.size, r = await run('ring', () => experiments.ring(b, size, 64, store.state.rules)); if (!r) return; const pts = r.points, c = new Map(); for (const p of pts) c.set(p.end, (c.get(p.end) ?? 0) + 1); const counts = [...c].sort((a, b) => b[1] - a[1]); ring64 = { size, b, pts }; result = null; const t = L.ring(pts.length, size, counts); report(t); }
  async function parting() { const p = partner(), b = base(); if (!p || !b) return tell(L.needPair); if (bent(p) || bent(b)) return tell(L.mixedPair, 'compare'); const r = await run('parting', () => experiments.separation(b, p, store.state.rules)); if (!r) return; setResult({ parting: r.t.map((t, i) => [t, r.d[i]]), parted: r.parted }); report(L.parted(r)); }
  async function precision() { const got = new Map(), took = q => { got.set(q.size, q); result = { aim: [...got.values()], fresh: got.size === 1 && !result }; sync(); };
    result = null; const r = await run('precision', j => experiments.precision(store.state.view, store.state.rules, p => { if (job === j) took(p); })); if (!r) return; const lost = r.points.reduce((a, p) => a + p.skipped, 0), tries = r.points.reduce((a, p) => a + p.tries, 0), t = [r.average == null ? L.noSlope : L.finer(r), L.dropped(lost, tries)].filter(Boolean).join(' '); result = { aim: r.points, fresh: true }; sync(); report(t); }

  // ---------- keeping, holding, undoing
  function undo() { settle(); const r = store.canUndo; if (!store.undo()) return tell(L.nothingBack, 'keep'); forget(); tell(L.undone(r), 'keep', 3000); sync(); }
  function redo() { settle(); const r = store.canRedo; if (!store.redo()) return tell(L.nothingFwd, 'keep'); tell(L.redone(r), 'keep', 3000); sync(); }
  function forget() { const s = new Set(store.state.starts.map(t => t.id)); for (const r of [...sim.runs]) { const id = r.held ? +String(r.id).slice(4) : r.id; if (Number.isInteger(id) && !s.has(id)) sim.remove(r.id); } if (magnet != null && !find(magnet)) closeMagnet(false); stopJob(); }
  function stamp() { settle(); store.stamp(); listed = true; stampedAt = store.state.starts.length; tell(L.stamped, 'keep', 2500); sync(); }
  function hold() { settle(); if (store.state.held) { save('let go of the held one', s => { s.held = null; }); return tell(L.heldEnd, 'keep', 3000); } wipe = phone.matches ? 0 : .5; save('hold', s => { s.held = { rules: copy(s.rules), map: copy(s.map) }; }); tell(phone.matches ? L.heldPhone : L.held, 'keep'); }
  function swap() { if (!store.state.held) return; if (phone.matches) { wipe = wipe > .5 ? 0 : 1; push(); announce(wipe ? 'Held.' : 'Now.'); return sync(); } settle(); save('swap', s => { const h = s.held; s.held = { rules: s.rules, map: s.map }; s.rules = h.rules; s.map = h.map; }); }
  function reset() { settle(); touch(); store.commit('start again', () => initialState()); tell(L.reset, 'keep'); kept = null; forget(); sync(); }
  // The link to one moment: everything as it is, but only this pair beside its start, so that opening it lets the two go together.
  function copyMoment() { const p = split(); return copyLink(p && (s => ({ ...s, strip: false, starts: s.starts.filter((q, i) => i <= s.starts.findIndex(z => z.id === p[0].id) || q.id === p[1].id) }))); }
  async function copyLink(only) { settle(); try { const url = location.href.replace(/#.*$/, '') + '#' + linkNow(typeof only === 'function' ? only : undefined); try { await navigator.clipboard.writeText(url); tell(L.linkCopied, 'keep'); } catch { history.replaceState(history.state, '', url); tell(L.linkFail, 'keep', 12000); } } catch { tell(L.failed); } }
  function describe() {
    const b = base(), run = b && sim.runs.findLast(r => r.id === b.id);
    tell(L.scene({ magnets: state().rules.magnets, swinging: moving().length, paused, last: b ? ends.get(b.id) : null, woken: !!run?.woken, lies: run?.lies }), 'notes', 12000);
  }

  // ---------- time
  function setPaused(p) { if (p === paused) return; paused = p; if (p) tell(L.paused, 'time', 0); else { announce(L.going); if (W.text === L.paused || W.text === L.pausedDrop) say(''); } sync(); }
  const step = n => { if (!paused) setPaused(true); sim.tick(n); };

  // ---------- the row at the foot
  let noteSeen = null, atNote = false;   // the row opens at a note about a chosen pair the first time, and after that where it was left
  let shutMore = null; function setOpen(o) { if (o === open) return; open = o; if (o) shutMore = alone(() => setOpen(false)); else shutMore?.(); if (!o) { films.cancel(true); films.forget(); } if (o && !magnetOnly && noteNow() && noteNow() !== noteSeen) { noteSeen = noteNow(); page = 'notes'; atNote = true; api.note = 0; } else if (!o && atNote) { atNote = false; if (page === 'notes') page = 'numbers'; } if (!o) { magnet = null; magnetOnly = false; if (page === 'magnet' || page === 'keys' || page === 'clip') page = 'numbers'; throwOn = false; } sync(); }
  const openPage = p => { magnet = p === 'magnet' ? magnet : null; magnetOnly = false; setOpen(true); page = p; if (p === 'map' && low()) tell(L.anyGrey, 'notes', 9000); sync(); };
  const allSaid = () => state().map.by === 'time' ? L.time : L.map.all;
  const setMap = m => edit(m.show ? 'the map' : m.by ? 'the colours' : 'two alike', s => { Object.assign(s.map, m); }) ?? tell(m.show === 'all' && state().rules.g < .045 ? L.grey : m.show === 'all' && low() ? `${allSaid()} ${L.anyGrey}` : m.show === 'all' ? allSaid() : m.show ? L.map[m.show] : m.by ? L[m.by] : '', 'map', 4000);
  // The map takes a few seconds to fill or clear. Until then a second press is taken as impatience, not as a change of mind.
  // The wait runs on the show's clock, which stands still while paused.
  const MAPWAIT = 4.5, SEEN = 1.8; let mapWait = 0, mapTo = null; const mapBusy = () => mapWait > 0 && state().map.show === mapTo;
  function askMap(show) { if (mapBusy()) { if (paused) return tell(L.mapPaused, 'map', 2500); const left = mapTo === 'all' ? mapWait - (MAPWAIT - SEEN) : mapWait; return left > .3 ? tell(mapTo === 'all' ? L.mapComing : L.mapGoing, 'map', Math.min(2500, left * 1000)) : undefined; } mapTo = show; mapWait = MAPWAIT; setMap({ show }); if (paused) tell(L.mapPaused, 'map', 4000); }
  const toggleMap = () => askMap(state().map.show === 'all' ? 'drops' : 'all');
  const cycleMap = () => { if (mapBusy() || state().map.show === 'drops') return askMap('all'); const o = ['drops', 'all', 'none']; setMap({ show: o[(o.indexOf(state().map.show) + 1) % 3] }); };
  async function toggleSound() { if (!sound) return; const want = !sound1; try { await (want ? sound.enable() : sound.disable()); sound1 = want; tell(want ? L.soundOn : L.soundOff, 'time', 2000); } catch { tell(L.failed); } sync(); }
  const api = { signal, note: 0, cards: notes, state, edit, tell, announce, aim: aimNow, setAim: p => { aim = p; sync(); }, letGoAim, throwOn: () => throwOn, setThrow: v => { throwOn = v; sync(); }, thrown: () => thrown, setThrown: t => { Object.assign(thrown, t); sync(); }, addMagnet: () => addMagnet(), removeMagnet, selected: () => magnet, closeMagnet,
    setMap, zoomBy: zoomStep, zoomTo, nudge, findEdge, ring, parting, precision, standOnEdge, layout, fallIn, fallWord, falling, canFall, canClip: () => !!clipOf(), clip: () => films, clipShape: s => { films.shape = s; films.forget(); sync(); }, makeClip, cancelClip: () => films.cancel(), copyMoment, job: () => job?.name ?? null, result: () => result, paused: () => paused, setPaused, step, undo, redo, hold, swap, stamp, copyLink, reset, get has1991() { return !!mode91; }, open1991: () => mode91?.open(), describe, openPage, letters: () => letters,
    setLetters: v => { letters = v; try { localStorage.setItem('mp-letters', v ? 'on' : 'off'); } catch { /* private window */ } announce(v ? L.lettersOn : L.lettersOff); } };
  const strip = createStrip(roll, api);

  // ---------- drawing the overlay. `sync` after a change; `place` every frame, because the camera moves.
  let stampKey = '', listed = false, hush = performance.now(), side = null, sideFor = null, stoppedAt = 0;
  function sync() {
    if (dead) return; const s = state();
    for (const [id, b] of spots) if (!find(id)) { b.remove(); spots.delete(id); }
    for (const m of s.rules.magnets) { const b = spots.get(m.id) ?? spot(m.id), t = `${cap(kind(m.id).name)} magnet${m.q < 0 ? ', pushes' : ''}`; if (b.getAttribute('aria-label') !== t) b.setAttribute('aria-label', t); b.classList.toggle('chosen', marked === m.id || magnet === m.id); }
    const a = aimNow(); bob.setAttribute('aria-label', `The weight is ready at ${num(a.x)}, ${num(a.y)}`);
    bPause.textContent = paused ? BUTTON.play : BUTTON.pause; bSound.setAttribute('aria-pressed', sound1); bSound.hidden = !sound; bLook.setAttribute('aria-expanded', open && !magnetOnly); box.classList.toggle('open', open); box.classList.toggle('is-paused', paused); roll.hidden = !open; if (open) strip.sync(page);
    bMap.hidden = !drops || open; const asked = mapBusy(), all = (s.map.show === 'all') !== asked; asked ? bMap.setAttribute('aria-pressed', 'true') : bMap.removeAttribute('aria-pressed'); bMap.textContent = all ? L.onlyMine : phone.matches ? L.wholeMapShort : L.wholeMap;
    const b = base(); tags.hidden = !b || open && (page === 'compare' || page === 'clip'); bFall.hidden = open || s.map.show !== 'all' || mapBusy() || !canFall(); bFall.textContent = fallWord(); box.classList.toggle('slips', slips()); bKeep.hidden = open || !clipOf() || !split(); box.classList.toggle('keeping', !bKeep.hidden); tSame.textContent = job?.name === 'pair' && job.slow ? L.stopLook : BUTTON.tiny; tOver.textContent = L.over(grains(state().nudge.size)); loupe.hidden = !b || !open || (page !== 'numbers' && page !== 'compare'); if (!loupe.hidden) drawLoupe(b);
    wire.hidden = !s.held; box.classList.toggle('swap', !!s.held && phone.matches); wire.setAttribute('aria-valuenow', Math.round(wipe * 100)); wire.setAttribute('aria-valuetext', phone.matches ? (wipe > .5 ? 'held' : 'now') : `${Math.round(wipe * 100)} per cent held`);
    drawStamps(); place();
  }
  function drawLoupe(b) {
    const n = state().nudge, d = dir(n.turn), dots = store.state.starts.slice(store.state.starts.indexOf(b) + 1).filter(s => s.tag?.startsWith('nudge')), sm = (x, y, id, r = 4.5) => `<circle cx="${x.toFixed(1)}" cy="${(-y).toFixed(1)}" r="${r}" fill="${id === undefined ? 'none' : id === 'none' || id === 'moving' ? '#8f8d88' : kind(id).colour}" stroke="#1e1a15" stroke-width="1"/>`; let g = '';
    if (ring64 && ring64.b.id === b.id) for (const p of ring64.pts) { const x = (p.x - b.x) / ring64.size * 42, y = (b.y - p.y) / ring64.size * 42; g += `<circle cx="${(x + .9).toFixed(1)}" cy="${(y + 1.3).toFixed(1)}" r="2.3" fill="#1e1a1599"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.3" fill="${typeof p.end === 'string' ? '#8f8d88' : kind(p.end).colour}"/>`; }
    else { for (let i = 0; i < 8; i++) { const e = dir(i); g += `<path d="M${e[0] * 52} ${-e[1] * 52}L${e[0] * 56} ${-e[1] * 56}" class="tick"/>`; } for (const s of dots) { const [, z, t] = s.tag.split(':'); if (+z === n.size) { const e = dir(+t); g += sm(e[0] * 40, e[1] * 40, ends.get(s.id)); } } }
    lsvg.innerHTML = `<circle r="58" class="rim"/><circle r="55" class="glass"/>${g}<path class="reach" d="M0 0L${d[0] * 34} ${-d[1] * 34}"/><path class="head" d="M40 0 31-4.5V4.5Z" transform="rotate(${-n.turn * 45})"/>${sm(0, 0, ends.get(b.id), 4)}`; lcap.textContent = num(n.size); loupe.setAttribute('aria-valuenow', n.turn); loupe.setAttribute('aria-valuetext', `${num(n.size)} ${turnWords(n.turn)}`);
  }
  function drawStamps() {
    const all = store.stamps.slice(-6), k = JSON.stringify(all.map(s => s.id)); stamps.hidden = all.length < (listed ? 1 : 2); if (k === stampKey) return; stampKey = k; const off = store.stamps.length - all.length;
    stamps.replaceChildren(...all.map((s, i) => { const t = s.state, b = el('button', 'mp-stamp', { type: 'button', 'aria-label': `Saved layout ${off + i + 1}: ${t.rules.magnets.length} magnet${t.rules.magnets.length === 1 ? '' : 's'}, friction ${num(t.rules.g)}, ${t.starts.length} weight${t.starts.length === 1 ? '' : 's'} let go` }), c = el('canvas', '', { width: 124, height: 96 }); paintStamp(c, t); b.append(c); on(b, 'click', () => { settle(); touch(); store.restore(s.id); forget(); tell(L.restored, 'keep'); sync(); }); return b; }));
  }
  function paintStamp(c, s) {
    const g = c.getContext('2d'), X = x => 62 + x * 25, Y = y => 48 - y * 21; g.fillStyle = '#8d8072'; g.fillRect(0, 0, 124, 96);
    let r = 7; for (let i = 0; i < 420; i++) { r = r * 48271 % 2147483647; const x = r % 124; r = r * 48271 % 2147483647; g.fillStyle = i & 1 ? '#0002' : '#fff2'; g.fillRect(x, r % 96, 2, 2); }
    for (const t of s.starts.slice(-40)) { const e = ends.get(t.id); g.fillStyle = e == null || e === 'none' || e === 'moving' ? '#cfc6b4' : kind(e).colour; g.beginPath(); g.arc(X(t.x), Y(t.y), 5, 0, 7); g.fill(); }
    for (const m of s.rules.magnets) { const k = kind(m.id); g.fillStyle = '#0005'; g.beginPath(); g.ellipse(X(m.x) + 6, Y(m.y) + 6, 11, 6, .6, 0, 7); g.fill(); g.beginPath(); g.arc(X(m.x), Y(m.y), 8, 0, 7); g.lineWidth = 3; if (m.q < 0) { g.strokeStyle = k.colour; g.stroke(); } else { g.fillStyle = k.colour; g.fill(); } }
  }
  const at = (e, p, show = true) => { const v = show && p && Number.isFinite(p[0]) && Number.isFinite(p[1]); if (v) e.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; e.classList.toggle('off', !v); };
  function arrow(a, b) { box.classList.toggle('throwing', !!a); throwLine = a && [a, b]; } let throwLine = null;
  // The two tags stand clear of the words and of the hills, so a guess is never caught by one, and of the start itself, so a second press near the same place is never caught by a button.
  const ROOF = 68; let under = { right: 0, bottom: 0 };          // so much of the window lies under the page of explanation
  function placeTags(p, W, H) {
    W -= under.right;
    const w = tags.offsetWidth || 150, h = tags.offsetHeight || 96, gap = loupe.hidden ? 34 : 74, floor = Math.min(foot.offsetTop, H - under.bottom) - 8, hills = magnets().map(m => project(m.x, m.y)).filter(Boolean), papers = [line.classList.contains('on') && line, !bKeep.hidden && bKeep].filter(Boolean).map(e => [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]);
    const spotsAt = { r: [p[0] + gap, p[1] - h / 2], l: [p[0] - gap - w, p[1] - h / 2], a: [p[0] - w / 2, p[1] - gap - h], b: [p[0] - w / 2, p[1] + gap], bb: [p[0] - w / 2, p[1] + gap + 56], aa: [p[0] - w / 2, p[1] - gap - h - 56], rb: [p[0] + gap, p[1] + gap], lb: [p[0] - gap - w, p[1] + gap], ra: [p[0] + gap, p[1] - gap - h], la: [p[0] - gap - w, p[1] - gap - h] }, cost = ([x, y]) => (Math.max(0, 8 - x) + Math.max(0, x + w - W + 8) + Math.max(0, ROOF - y) + Math.max(0, y + h - floor)) * 50 + hills.filter(k => k[0] > x - 22 && k[0] < x + w + 22 && k[1] > y - 22 && k[1] < y + h + 22).length * 300 + papers.filter(r => r[0] < x + w + 6 && r[2] > x - 6 && r[1] < y + h + 6 && r[3] > y - 6).length * 400;
    if (!side || sideFor !== base()?.id || cost(spotsAt[side]) >= 300 && Object.values(spotsAt).some(s => cost(s) < 300)) { side = Object.keys(spotsAt).reduce((a, b) => cost(spotsAt[b]) < cost(spotsAt[a]) ? b : a); sideFor = base()?.id; }
    const [x, y] = spotsAt[side]; return [Math.min(W - w - 8, Math.max(8, x)), Math.min(floor - h, Math.max(ROOF, y))];
  }
  let wasDemo = false;
  function place() {
    const W = innerWidth, H = innerHeight, on1 = p => p && p[0] > -40 && p[0] < W + 40 && p[1] > -40 && p[1] < H + 40;
    const demo = inDemo(); if (demo !== wasDemo) { wasDemo = demo; box.classList.toggle('demo', demo); over.inert = stamps.inert = demo; } if (demo) return;
    for (const m of magnets()) { const b = spots.get(m.id); if (!b) continue; let p = project(m.x, m.y); const lit = b === document.activeElement; if (lit && p && !on1(p)) p = [Math.min(W - 30, Math.max(30, p[0])), Math.min(H - 30, Math.max(30, p[1]))]; const e = project(m.x + .25, m.y); at(b, p, on1(p)); if (p && e) b.style.setProperty('--r', `${Math.min(70, Math.max(26, Math.abs(e[0] - p[0]))).toFixed(1)}px`); }
    const a = aimNow(); at(bob, project(a.x, a.y)); const b = base();
    if (b) { const p = project(b.x, b.y), now = performance.now(), fresh = now - hush; at(tags, p && on1(p) && placeTags(p, W, H), !showOf()?.landing); if (!loupe.hidden) at(loupe, p, on1(p)); if (moving().length) stoppedAt = now;
      const awake = open && !magnetOnly || tags.contains(document.activeElement) || job || now - Math.max(stoppedAt, lastTouch, lastMove) < 9000; tags.classList.toggle('gone', fresh < 700 || !awake || hand.classList.contains('on') || grip != null || guess != null); }
    drawInk(b); if (!wire.hidden) wire.style.transform = `translateX(${phone.matches ? W / 2 : wipe * W}px)`;
  }
  let inkWas = '';
  function drawInk(b) {
    let g = ''; const p2 = (x, y) => { const p = project(x, y); return p && Number.isFinite(p[0]) && Number.isFinite(p[1]) ? p : null; };
    // The start keeps a small ring that lies on the sand.
    if (b) { const p = p2(b.x, b.y), e = width(state().view) * .012, a = p2(b.x + e, b.y), c = p2(b.x, b.y + e); if (p && a && c) g += `<g class="start"><ellipse cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" rx="${Math.max(9, Math.abs(a[0] - p[0])).toFixed(1)}" ry="${Math.max(6, Math.abs(c[1] - p[1])).toFixed(1)}"/></g>`; }
    // The open row also shows every earlier start: filled if it belongs to today's rules, hollow if the rules have changed since.
    if (open && !magnetOnly) { const key = rulesKey(state().rules); for (const s of store.state.starts.slice(-RINGS)) { const p = p2(s.x, s.y); if (!p || s === b) continue; const e = ends.get(s.id), now = s.r === key && !bent(s), col = e == null || e === 'none' || e === 'moving' ? '#cfc6b4' : kind(e).colour; g += `<circle class="${now ? 'dot' : 'dot old'}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" ${now ? `fill="${col}"` : `stroke="${col}"`}/>`; if (s.vx || s.vy) { const q = p2(s.x + s.vx * .3, s.y + s.vy * .3); if (q) g += `<path class="fly" d="M${p}L${q}"/>`; } } }
    if (throwLine) { const [a, c] = throwLine, l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, u = [(c[0] - a[0]) / l, (c[1] - a[1]) / l]; g += `<path class="throw" d="M${a}L${c}M${[c[0] - u[0] * 13 - u[1] * 7, c[1] - u[1] * 13 + u[0] * 7]}L${c}L${[c[0] - u[0] * 13 + u[1] * 7, c[1] - u[1] * 13 - u[0] * 7]}"/>`; }
    if (g !== inkWas) { inkWas = g; ink.innerHTML = g; }
  }

  // ---------- presses on the sand
  const throwFrom = (x0, y0, x, y) => { const a = un(x0, y0), b = un(x, y); if (!a || !b) return null; const k = 1 / scale() / .6; let vx = (b.x - a.x) * k, vy = (b.y - a.y) * k; const s = Math.hypot(vx, vy); if (s > 6) { vx *= 6 / s; vy *= 6 / s; } return { vx, vy }; };
  const G = createGestures(ground, {
    any: () => { wake(); return touch() === 'back' || performance.now() - fallEnd < 60; }, hit, meaning, panning: () => spaceDown, throwing: () => false, doubles: () => open && !magnetOnly,
    aim: (x, y, up) => { handAt(x, y, up); }, drop: (x, y) => { if (magnetOnly) closeMagnet(false); handOff(); dropAt(x, y); }, cancel: () => { handOff(); grip = null; drop1(); mark(null); },
    double: (x, y) => { handOff(); picture.pick(x, y).catch(() => null).then(p => p && !dead && addMagnet(p)); },
    throwAim: (x0, y0, x, y) => { hand.style.transform = `translate(${x0}px,${y0}px)`; arrow([x0, y0], [x, y]); const v = throwFrom(x0, y0, x, y); if (v) say(`Speed ${num(Math.hypot(v.vx, v.vy), 2)}.`, 'numbers'); },
    throw: async (x0, y0, x, y) => { const v = throwFrom(x0, y0, x, y); handOff(); say(''); const p = await picture.pick(x0, y0).catch(() => null); if (!p || Math.hypot(p.x, p.y) > REACH) return tell(L.far); letGo(p, v ?? {}); },
    magnetDown: id => mark(id), magnetTap: (id, m) => { mark(null); tapMagnet(id, m); }, options: id => { mark(null); openMagnet(id); },
    // The magnet keeps its distance from the finger, so taking hold of a hill by its edge does not make it jump.
    magnetStart: (id, x, y) => { settle(); const m = find(id), p = m && flat(m.x, m.y); grip = p ? [p[0] - x, p[1] - y] : [0, 0]; box.classList.add('dragging'); },
    magnetMove: (id, x, y) => { if (!grip) return; const p = un(x + grip[0], y + grip[1]); if (!p) return; const [a, b] = clampR(p.x, p.y, MAGR); edit(`moved ${kind(id).name}`, s => { const m = s.rules.magnets.find(m => m.id === id); m.x = +a.toPrecision(6); m.y = +b.toPrecision(6); }, 'drag'); },
    magnetEnd: id => { grip = null; box.classList.remove('dragging'); mark(null); settle(); announce(`${cap(kind(id).name)} moved.`); },
    panStart: (x, y) => { panAt = { x, y, v: state().view, p: un(x, y) }; }, pan: (x, y) => { if (!panAt?.p || Math.hypot(x - panAt.x, y - panAt.y) < 3 && !spaceUsed) return; spaceUsed = true; if (panAt.v.w == null) return; const n = un(x, y); if (n) stray(); if (n) setView(zoomed(panAt.v, panAt.p, unit(state().view, n), panAt.v.w), 'drag', 'pan'); }, panEnd: () => { panAt = null; settle(); },
    pinchStart, pinch: pinchMove, pinchEnd: () => { pinch = null; settle(); },
  }, { signal });
  on(ground, 'wheel', wheel, { passive: false }); on(over, 'wheel', wheel, { passive: false }); on(ground, 'pointermove', e => { if (e.pointerType === 'mouse' && !e.buttons) ground.style.cursor = spaceDown ? 'grab' : hit(e.clientX, e.clientY) != null ? 'pointer' : 'crosshair'; });
  // Safari on a Mac tells of a trackpad pinch in events of its own, and would zoom the page. On a touch screen the fingers are already followed one by one.
  let spread = 1; const fingers = 'ontouchstart' in window;
  on(window, 'gesturestart', e => { e.preventDefault(); if (fingers || in1991()) return; wake(); if (stopFall() || touch() === 'back') { spread = 0; return; } spread = 1; pinch = null; if (e.target === ground) pinchStart({ x: e.clientX, y: e.clientY, d: 1 }); }, { passive: false });
  on(window, 'gesturechange', e => { e.preventDefault(); if (fingers || in1991() || !spread || !(e.scale > 0)) return; wake(); if (pinch) pinchMove({ x: e.clientX, y: e.clientY, d: e.scale }); else zoomBy(spread / e.scale); spread = e.scale; }, { passive: false });
  on(window, 'gestureend', e => { e.preventDefault(); if (pinch && !fingers) { pinch = null; settle(); } }, { passive: false });
  on(ground, 'keydown', e => { const a = ARROW[e.key]; if (a) { e.preventDefault(); const k = e.shiftKey ? .5 : e.altKey ? .01 : .1; panStep(-a[0] * k, -a[1] * k); } });
  on(tSame, 'click', () => pairUp()); on(tOver, 'click', () => nudge()); on(bKeep, 'click', () => { openPage('clip'); strip.first(); }); on(bFall, 'click', () => fallIn()); on(bMap, 'click', toggleMap); on(line, 'click', () => { if (W.text) openPage(W.about); });
  on(bPause, 'click', () => setPaused(!paused)); on(bSound, 'click', toggleSound); on(bLook, 'click', () => { if (magnetOnly) { openPage('numbers'); } else setOpen(!open); });
  // The loupe is a dial: drag or press to turn it, arrows to step it round.
  const turnTo = (t, how) => edit('nudge direction', s => { s.nudge.turn = ((t % 8) + 8) % 8; }, how);
  const dial = e => { const r = loupe.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = r.top + r.height / 2 - e.clientY; if (Math.hypot(x, y) > 8) turnTo(Math.round(Math.atan2(y, x) / (Math.PI / 4)), 'drag'); };
  on(loupe, 'pointerdown', e => { if (e.button) return; loupe.setPointerCapture(e.pointerId); dial(e); }); on(loupe, 'pointermove', e => { if (loupe.hasPointerCapture(e.pointerId)) dial(e); }); on(loupe, 'pointerup', () => settle()); on(loupe, 'pointercancel', () => drop1());
  on(loupe, 'keydown', e => { const d = { ArrowLeft: 1, ArrowUp: 1, ArrowRight: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); turnTo(state().nudge.turn + d, 'step'); } });
  const wipeTo = w => { wipe = Math.min(.96, Math.max(.04, w)); push(); sync(); };
  on(wire, 'pointerdown', e => { wire.setPointerCapture(e.pointerId); if (phone.matches) swap(); }); on(wire, 'pointermove', e => { if (wire.hasPointerCapture(e.pointerId) && !phone.matches) wipeTo(e.clientX / innerWidth); });
  on(wire, 'keydown', e => { const d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key]; if (d) { e.preventDefault(); phone.matches ? swap() : wipeTo(wipe + d * (e.shiftKey ? .1 : .02)); } });

  // ---------- keys. Letters and signs can be turned off; Space, Escape, arrows, Enter and undo always work.
  const typing = t => t?.matches?.('input:not([type=radio]):not([type=checkbox]),select,textarea,[contenteditable]'); let byMouse = null;
  on(document, 'pointerdown', e => { wake(); byMouse = e.target.closest?.('button') ?? null; }, { capture: true }); on(document, 'pointermove', e => wake(e), { passive: true }); on(document, 'focusin', () => wake());
  function sizeNudge(k) {
    const was = state().nudge.size, now = Math.min(.1, Math.max(1e-12, +(was * k).toPrecision(6))); edit('nudge size', s => { s.nudge.size = now; }, 'step');
    tell(open ? L.sizeNow(now) : L.sized(now, was, grains(now)), 'numbers', 2500);
  }
  const LETTERS = { p: () => pairUp(), n: () => nudge(), e: () => findEdge(), a: () => { const id = addMagnet(document.activeElement === bob ? aimNow() : undefined); if (id != null) spots.get(id)?.focus({ preventScroll: true }); }, h: hold, '\\': swap, s: stamp, m: cycleMap, t: () => setMap({ by: state().map.by === 'time' ? 'winner' : 'time' }), l: () => { setOpen(!open || magnetOnly); if (open && magnet != null) openPage('numbers'); }, 0: reset, '?': () => { openPage('keys'); strip.first(); },
    '[': () => sizeNudge(.1), ']': () => sizeNudge(10) };
  on(window, 'keydown', e => {
    if (dead || e.defaultPrevented || in1991()) return; wake(); const mod = e.metaKey || e.ctrlKey, k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (mod && !e.altKey && k === 'z') { if (typing(e.target) && e.target.type === 'text' && String(e.target.value) !== e.target.defaultValue && e.target.dataset.editing) return; e.preventDefault(); return e.shiftKey ? redo() : undo(); }
    if (mod) return;
    if (e.key === 'Escape') { if (G.cancel()) return e.preventDefault(); if (films.cancel()) return; if (job) { stopJob(); say(''); return sync(); } if (magnet != null && page === 'magnet') return closeMagnet(true); if (open) { const inside = roll.contains(document.activeElement); setOpen(false); if (inside) bLook.focus({ preventScroll: true }); return; } if (showOf()?.playing) showOf()?.leave?.(); return; }
    if (typing(e.target)) return;
    if (e.key === ' ') { const t = e.target.closest?.('button,[role=slider],input'); if (t && t !== byMouse) return; e.preventDefault(); if (!e.repeat && !spaceDown) { spaceDown = true; spaceUsed = false; } return; }
    if ((k === '+' || k === '=' || k === '-') && (letters || document.activeElement === ground || document.activeElement === bob)) { e.preventDefault(); if (k === '-' && state().view.w == null) return; return zoomStep(k === '-' ? 1.5 : 1 / 1.5); }
    if (!letters || e.altKey) return;
    if (e.code === 'Period' || k === '.') { e.preventDefault(); return step(e.shiftKey ? 10 : 1); }
    if (e.repeat && !/[[\]]/.test(k)) return; const f = LETTERS[k]; if (f) { e.preventDefault(); f(); }
  });
  on(window, 'keyup', e => { if (e.key !== ' ' || !spaceDown) return; e.preventDefault(); spaceDown = false; if (!spaceUsed && G.mode !== 'pan') setPaused(!paused); });
  on(window, 'blur', () => { spaceDown = false; }); on(window, 'resize', () => { push(); sync(); }); on(phone, 'change', () => { push(); sync(); });

  // While the demonstration plays, the sand on screen is not the visitor's. The first key or control brings theirs back, or keeps the demonstration's if they had nothing; it does no more than that.
  const ACTS = /^([a-z0-9[\]\\.?+=-]|Arrow\w+|Enter|Delete|Backspace|F2)$/i;
  // Any touch stops a fall where it is, and does nothing else unless it was on another control.
  const stopFall = () => { if (!falling()) return false; fallEnd = performance.now(); touch(); wake(); sync(); return true; };
  on(window, 'pointerdown', stopFall, { capture: true }); on(window, 'wheel', stopFall, { capture: true, passive: true });
  on(window, 'keydown', e => { if (!in1991() && !['Tab', 'Shift', 'Control', 'Meta', 'Alt'].includes(e.key) && stopFall()) { e.preventDefault(); e.stopImmediatePropagation(); } }, { capture: true });
  on(window, 'keydown', e => { if (inDemo() && !e.metaKey && !e.ctrlKey && ACTS.test(e.key) && !e.target.closest?.('.mp-quiet')) { if (touch() === 'back') { e.preventDefault(); e.stopImmediatePropagation(); } sync(); } }, { capture: true });
  on(foot, 'click', e => { if (inDemo() && !e.target.closest('.mp-quiet button:not([aria-controls])')) { touch(); sync(); } }, { capture: true });

  // ---------- fading, and handing over to the show
  let lastMove = performance.now(), moveAt = [0, 0], idled = false;
  function wake(e) { if (e?.type === 'pointermove') { if (Math.hypot(e.clientX - moveAt[0], e.clientY - moveAt[1]) < 3) return; moveAt = [e.clientX, e.clientY]; } lastMove = performance.now(); idled = false; box.classList.remove('dim'); }
  // Time away does not count as stillness: a hidden page, or a computer asleep, starts the wait afresh.
  on(document, 'visibilitychange', () => { if (!document.hidden) wake(); });
  let raf = 0, stood = '', drawn = performance.now(); const loop = () => { if (dead) return; if (performance.now() - drawn > 5000) wake(); drawn = performance.now(); const now = drawn, focus = box.contains(document.activeElement) && document.activeElement !== ground && document.activeElement.matches(':focus-visible'), busy = open || paused || focus || job || grip || held || in1991();
    if (!busy && now - lastMove > QUIET) box.classList.add('dim');
    if (!idled && !busy && !D.busy && now - lastMove > idle && !moving().some(r => mine.has(r.start.id)) && !store.state.held && !showOf()?.playing) { idled = true; showOf()?.idle?.(); }
    if (falling() !== fell) { fell = !fell; if (!fell) fallEnd = Math.max(fallEnd, now - 400); if (!fell && outAt()) tell(`${L.plainer}${slips() ? ` ${L.slipperier}` : ''}`, 'map'); box.classList.toggle('falling', fell); sync(); }
    if (open && page === 'notes') { const k = standing().join(); if (k !== stood) { stood = k; api.note = 0; sync(); } }
    then();
    place(); raf = requestAnimationFrame(loop); };
  open = !!store.state.strip; line.tabIndex = -1; push(); doubt(); if (links) stale(); sync(); raf = requestAnimationFrame(loop);
  // ---------- what the page of explanation can show. Each starts from the arrival's rules, whole view, and is one step to undo; the visitor's own state is under it.
  const PAIR = [[-1.4130757709479542, 0.9832085226501718], [-1.4064880354065712, 0.9795433047617409]], PATCH = [[-1.2, -1], [-1.1945, -1]], EDGE = { x: -1.2580019391461361, y: 2.04388298398664, to: .01, g: .13 };          // the first is OPEN.split of show/show.js, the last SLICK of model/questions.js; worlds/pendulum/EXPLAIN.md says how each ends
  function pairOf(s, two) { const id = s.starts.reduce((a, t) => Math.max(a, Number(t.id) || 0), 0) + 1, r = rulesKey(s.rules), [a, t] = two, d = [t[0] - a[0], t[1] - a[1]]; s.starts.push({ id, x: a[0], y: a[1], vx: 0, vy: 0, r }, { id: id + 1, x: t[0], y: t[1], vx: 0, vy: 0, r, tag: `pair:${+Math.hypot(...d).toPrecision(3)}:${eighth(d)}` }); }
  function dropLast() { const [a, t] = store.state.starts.slice(-2); for (const s of [a, t]) { unlearn(s.id); mine.add(s.id); sim.drop({ ...s }); } drops++; guess = null; mark(null); result = null; twin = t.id; duo = { a: a.id, t: t.id, grains: grains(Math.hypot(t.x - a.x, t.y - a.y)) }; hush = performance.now(); showOf()?.pair?.(a, t); tell(L.twin(duo.grains), 'compare', 0); sync(); }
  /** two: a pair to let go, at once or, with after, when the map is complete. */
  function lay({ g = .2, show = 'all', by = 'winner', two = null, after = null }) {
    touch(); settle(); stopJob(); next = null; if (paused) setPaused(false); const rules = { ...initialState().rules, g }, fresh = show === 'all' && (state().map.show !== 'all' || !same(rules, state().rules)); if (!same(rules, state().rules)) autoStamp();
    ours = true; try { save('shown', s => { s.rules = rules; s.view = { x: 0, y: 0, w: null }; s.map = { show, by, merge: null }; s.held = null; if (two && !after) pairOf(s, two); }); } finally { ours = false; }
    if (fresh) { mapTo = 'all'; mapWait = MAPWAIT; } if (two && !after) dropLast(); else if (show === 'all') tell(allSaid(), 'map', 6000); if (after) next = { after, from: performance.now(), wait: fresh ? 4500 : 600 }; sync();
  }
  function then() { if (!next || paused || dead) return; const t = performance.now() - next.from; if (t < next.wait || picture.exact === false && t < 15000) return; const { after } = next; next = null; ours = true; try { after(); } finally { ours = false; } }
  const acts = {
    pair: () => lay({ show: 'drops', two: PAIR }), patch: () => lay({ two: PATCH }), time: () => lay({ by: 'time' }),
    friction: () => lay({ g: .7, two: PAIR, after: () => { store.amend(s => pairOf(s, PAIR)); dropLast(); } }),
    edge: () => lay({ g: EDGE.g, after: () => showOf()?.fall?.({ x: EDGE.x, y: EDGE.y, to: EDGE.to, join: true }) }),
  };
  return { acts, undo, own: () => linkNow(), inset(c) { under = c; box.classList.toggle('sheet', c.bottom > 0); box.style.setProperty('--under', `${c.bottom}px`); }, setPaused, say, announce, dispose() { dead = true; stopJob(); films.dispose(); ac.abort(); G.dispose(); cancelAnimationFrame(raf); for (const t of [markTimer, changed.t]) clearTimeout(t); D.dispose(); W.dispose(); offs.forEach(f => typeof f === 'function' && f()); box.remove(); css.media = 'not all'; },
    time: dt => { if (paused) return 0; if (mapWait > 0 && (mapWait -= dt) <= 0) sync(); return dt * (store.state.speed ?? 1); }, get paused() { return paused; }, get bob() { if (!held) return null; const s = [held.x, held.y, 0, 0]; return { id: 'hand', start: held, p: s, s, frac: 0, done: false, end: null, t: 0, path: [], a: 1 }; }, get wipe() { return wipe; }, setShow: s => { show = s; }, setMode91: m => { mode91 = m; sync(); }, setClip: c => { clip = c; sync(); } };
}
