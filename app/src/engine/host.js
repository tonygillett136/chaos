// The host. It opens one world at a time on the one graphics device, asks it for frames, and says so when something goes wrong. It knows nothing about any world: see HOST.md.
import { createDevice } from './gpu/device.js';
import { shortList } from './gpu/keep.js';
import { createStrip } from './worlds.js';
import { createPreparer } from './prepare.js';
import { createExplain } from './explain.js';
import { PAGE, BUTTON } from './text.js';

/** worlds: {name: {title, load: () => import(its world.js)}}, in the order of the keys 1, 2, 3...; first: the one to open when no link says otherwise. needs: what any of them may want of the graphics device, which is opened once for all. doors: ask the world that is left for its picture and its grains. The page has #bed, #controls, #starting and #sorry.
 *  A link starts with its world's name and a dot. With nothing after the dot it opens that world plainly. */
export async function createHost({ worlds, first, needs = {}, doors = false }) {
  const $ = id => document.getElementById(id), canvas = $('bed'), root = $('controls'), note = $('starting'), errors = shortList();
  let world = null, name = '', old = null, dev = null, away = false, raf = 0, stopped = false, moving = null, letGo = null, late = 0, slow = 0, ahead = null; const been = new Set(), kept = {};      // away: the 1991 screen is open, so the sand waits; moving: on the way to another world; letGo: destroys the grains the last world handed over; slow: frames that came late; ahead: builds the other worlds' shaders; been: worlds that have opened; kept: by name, the visitor's own table in a world they have left, as a link
  const named = link => { const n = /^([a-z][a-z0-9-]*)\./.exec(link)?.[1]; return n && Object.hasOwn(worlds, n) ? n : null; }, plain = link => /^[a-z][a-z0-9-]*\.$/.test(link) ? '' : link;
  const ears = new AbortController(), on = (t, e, f) => t.addEventListener(e, f, { signal: ears.signal });
  /** Only one page of paper is open at a time: whoever opens one says how to shut it, and the one that was open is shut. */
  let shutOther = null; const alone = f => { const was = shutOther; shutOther = f; was?.(); return () => { if (shutOther === f) shutOther = null; }; };
  const quiet = () => { strip.hide(away); explain.hide(away); world?.quiet(document.hidden || away); };
  const mode91 = { open(layout) { away = true; quiet(); old.open(layout); }, close() { old.close(); away = false; quiet(); } };
  const strip = createStrip({ worlds, go: n => { go(n); }, signal: ears.signal }), explain = createExplain({ alone, signal: ears.signal });

  function box(text) {
    note.hidden = true; const box = document.createElement('div'), p = document.createElement('p'); p.textContent = text; box.append(p);
    if (old) { const b = document.createElement('button'); b.type = 'button'; b.textContent = BUTTON.oldInstead; b.onclick = () => mode91.open(); box.append(b); }
    $('sorry').replaceChildren(box); $('sorry').hidden = false; box.querySelector('button')?.focus({ preventScroll: true });
  }
  /** No world can be shown: say so in words, put the controls out of reach, and offer the version that needs no graphics chip. */
  function sorry(text) { stopped = true; cancelAnimationFrame(raf); root.inert = true; root.style.visibility = 'hidden'; strip.hide(true); explain.hide(true); try { world?.quiet(true); } catch (e) { console.error(e); } box(text); }
  /** This world cannot be shown: say so, and leave the way to the others open. */
  function unwell(text) { console.warn(text); put(false); box(text); }
  /** The graphics chip keeps refusing what it is sent, or a world says that it cannot go on. Never silent. */
  function onFail(where, error) { console.error(where, error); if (world) unwell(PAGE.world(worlds[name].title)); }

  // index.html shows its own line after 1.5 s; here it gains a way out if the wait goes on.
  function wait() {
    note.hidden = false; clearTimeout(late); late = setTimeout(() => { if (world?.ready || stopped || !old || note.querySelector('button')) return; const b = document.createElement('button'); b.type = 'button'; b.textContent = BUTTON.oldMeanwhile; b.onclick = () => mode91.open(); note.firstElementChild.append(b); }, 12000);
  }

  let last = 0, bad = 0, held = null;                    // held: the last world's picture, kept on the page until the next has one
  function loop(now) {
    if (stopped) return; raf = requestAnimationFrame(loop);
    const gap = now - last, dt = Math.min(.05, Math.max(0, gap / 1000)); last = now; if (gap > 25) slow++; if (away) return;
    if (dev.stopped) return sorry(PAGE.lost); if (!world) return;
    try { world.frame(dt); if (dev.gpu) dev.frame(gap); bad = 0; } catch (e) { console.error(e); if (++bad > 5) { bad = 0; unwell(PAGE.world(worlds[name].title)); } }   // one bad frame is a stumble, six in a row are a fall
    if (!note.hidden || !canvas.classList.contains('up')) if (world?.ready) { note.hidden = true; note.querySelector('button')?.remove(); clearTimeout(late); canvas.classList.add('up'); held?.remove(); held = null; }
  }
  /** Put the world away and leave nothing running. */
  function close() { stopped = true; cancelAnimationFrame(raf); clearTimeout(late); ears.abort(); ahead?.dispose(); shut(); strip.dispose(); held?.remove(); held = null; dev?.dispose(); }
  function shut() { put(true); }
  /** all: its 1991 screen too. Whatever a world leaves on the page or in its head goes with it, even if it stumbles on the way out. */
  function put(all) {
    const w = world; world = null; explain.use(null); shutOther = null; try { w?.dispose(); } catch (e) { console.error(e); errors.push(String(e.message)); } if (all) { old?.dispose(); old = null; } away = false; letGo?.(); root.replaceChildren();
    for (const s of document.head.querySelectorAll('style,link[rel=stylesheet]')) if (!styles.has(s)) s.remove(); canvas.removeAttribute('style'); canvas.classList.remove('up');
  }
  const styles = new Set(document.head.querySelectorAll('style,link[rel=stylesheet]'));

  async function open(next, link, arriving, again = 0) {
    name = next; strip.at(next); const made = (await worlds[next].load()).world; if (stopped) return; old = made.old1991?.({ root: document.body, onClose: () => { away = false; quiet(); } }) ?? null; document.title = made.title;
    dev ??= createDevice({ canvas, errors, onFail, needs: { features: [...(needs.features ?? []), ...(made.needs?.features ?? [])], limits: { ...needs.limits, ...made.needs?.limits } }, furnish: g => world?.furnish(g) });
    const gpu = await dev.when(); if (stopped) return; if (!gpu) throw Object.assign(Error(PAGE.lost), { reason: 'lost' }); let opened = null; dev.canvas(); if (arriving && gpu !== arriving.gpu) arriving = { ...arriving, grains: null };
    try { opened = await made.open({ canvas, root, link, gpu, arriving, alone, get calm() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }, old: old && mode91, go, onFail(where, error) { if (!stopped && (!opened || opened === world)) onFail(where, error); } }); } catch (e) { if (dev.gpu === gpu || stopped || again > 2) throw e; errors.push(String(e.message)); root.replaceChildren(); old?.dispose(); return open(next, link, arriving, again + 1); }          // the device went while the world was being made: once more, on the next one
    if (stopped) return opened?.dispose(); if (!opened) throw Error(next + ' opened nothing'); world = opened; been.add(next); explain.use(made.explain && opened.explain ? { words: made.explain, ...opened.explain } : null);       // closed while it was being made
    if (dev.gpu !== gpu) await world.furnish(dev.gpu); quiet();          // lost while the world was being made
  }
  /** What the visitor leaves in a world, so that they find it again. A world without own() is asked for nothing: its address will do, if it keeps that up to date. */
  function keep(w, n) { let l = null; try { const now = location.hash.slice(1); l = w.own ? w.own() : named(now) === n ? now : null; } catch (e) { errors.push(String(e.message)); } if (!l || named(l) !== n || !plain(l)) return null; return kept[n] = l; }
  /** Through a door to another world. One at a time: asked again on the way, it only answers when the first is done. */
  function go(next, link = '', { mark = true } = {}) {
    if (moving || stopped || next === name && world || !Object.hasOwn(worlds, next)) return moving ?? Promise.resolve();
    return moving = (async () => {
      const from = name, leaving = world, gpu = dev?.gpu ?? null; let left = null; try { left = doors ? await leaving?.leave?.({ grains: 4e5 }) ?? null : null; } catch (e) { errors.push(String(e.message)); } if (stopped) { left?.grains?.buffer.destroy(); return; }
      if (left?.bitmap) { held?.remove(); held = document.createElement('canvas'); held.width = left.bitmap.width; held.height = left.bitmap.height; held.getContext('2d').drawImage(left.bitmap, 0, 0); held.id = 'held'; held.setAttribute('aria-hidden', 'true'); held.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; canvas.after(held); }
      if (!held && leaving && !matchMedia('(prefers-reduced-motion: reduce)').matches) { canvas.style.transition = 'opacity .22s'; canvas.classList.remove('up'); await new Promise(r => setTimeout(r, 230)); if (stopped) return; }          // no door: down, and up again
      const own = leaving && from !== next ? keep(leaving, from) : null; if (mark && own) history.replaceState(history.state, '', '#' + own); if (mark && !link) link = kept[next] ?? '';
      shut(); $('sorry').hidden = true; canvas.classList.remove('up'); wait(); const grains = left?.grains ?? null, done = () => { grains?.buffer.destroy(); if (letGo === done) letGo = null; }; letGo = done;
      if (mark) history.pushState(null, '', '#' + (link || next + '.'));      // so that Back leads back
      try { await open(next, link, { from, bitmap: left?.bitmap ?? null, grains: gpu ? grains : null, gpu, done }); } catch (e) { failed(e); }
    })().finally(() => { moving = null; const now = location.hash.slice(1), want = named(now); if (!stopped && want && want !== name) go(want, plain(now), { mark: false }); });      // Back was pressed on the way
  }

  /** It did not open. If there is a graphics device at all, the others may. */
  function failed(e) { (e.reason ? console.warn : console.error)(e); if (dev && !dev.gpu || Object.keys(worlds).length < 2) sorry(e.reason ? e.message : PAGE.start); else unwell(e.reason ? e.message : PAGE.missing(worlds[name].title)); }

  try {
    const link = location.hash.slice(1), next = named(link) ?? first; wait(); try { await open(next, plain(link), null); } catch (e) { failed(e); }
    // Another link pasted into the same tab, or Back. The controls keep the address current with replaceState, which does not come through here.
    on(window, 'hashchange', () => { const now = location.hash.slice(1); if (!now || stopped) return; const want = named(now); if (want && want !== name) go(want, plain(now), { mark: false }); else if (!moving && plain(now)) world?.openLink(now); });
    on(window, 'keydown', e => { if (stopped || away || e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey || document.querySelector('[data-mode91-open]') || e.target.matches?.('input:not([type=radio]):not([type=checkbox]),select,textarea,[contenteditable]')) return; const n = /^[1-9]$/.test(e.key) && Object.keys(worlds)[e.key - 1]; if (n) { e.preventDefault(); go(n); } }); on(document, 'visibilitychange', quiet);
    last = performance.now(); if (!stopped) { raf = requestAnimationFrame(loop); ahead = createPreparer({ worlds, skip: n => been.has(n), idle: () => !!world?.ready && !moving && !away && !document.hidden, gpu: () => dev?.gpu ?? null, late: () => slow, onError: e => errors.push(String(e.message)) }); }
  } catch (e) { failed(e); }
  return { get world() { return world; }, get name() { return name; }, get gpu() { return dev?.gpu ?? null; }, old: mode91, go, close, get ahead() { return ahead; } };
}
