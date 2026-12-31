// World 1, Magnets and a Pendulum, put together. What passes between it and the host is written in engine/HOST.md.
// The order in a frame: show, simulation, sound, picture. Nothing here decides how anything looks or behaves; that belongs to the parts.
import { SPEED, rulesKey } from './model/physics.js';
import { createStore, decodeLink, initialState } from './model/store.js';
import { createSim } from './model/sim.js';
import * as experiments from './model/experiments.js';
import { createUI } from './ui/ui.js';
import { createShow } from './show/show.js';
import { createSound } from './show/sound.js';
import { createClip } from '../../engine/show/clip.js';
import { createPicture } from './picture/picture.js';
import { createMode91 } from './x1991/mode91.js';

export const world = { name: 'pendulum', title: 'Magnets and a pendulum', old1991: createMode91, open: openPendulum, explain: () => import('./explain.js') };
const NO_MAP = 'The map could not be drawn for these magnets. The swinging weights are still correct.';

let left = null;          // the table as the visitor left it, for this visit: its link, and the steps that Undo and Redo still know

async function openPendulum({ canvas, root, link = '', gpu = null, old: mode91 = null, alone = () => () => {}, onFail = () => {} }) {
  const again = link && link === left?.link ? decodeLink(link) : null, store = again?.ok ? createStore(again.state, left.memory) : createStore(), asked = again?.ok ? again : link ? store.fromLink(link) : null, sim = createSim(store.state.rules), sound = createSound();
  let show = null, ui = null, dead = false, muted = false, recut = false;
  const picture = await createPicture(canvas, { gpu, onFail(where, error) { if (where !== 'map') return onFail(where, error); console.error(where, error); ui?.say(NO_MAP); } });
  ui = createUI({ root, store, sim, picture, show: () => show, sound, experiments, mode91, alone });
  show = createShow({ store, sim, picture, ui, sound, root });
  const clip = createClip({ canvas, show, sim, store, sound }); ui.setClip?.(clip);

  // A link carries where things were let go, not where they stopped. The last one let go, with its near twins, swings again from the
  // beginning; everything before it is finished at once. A start made under other rules, or whose rules changed on the way, cannot be
  // replayed and stays a mark.
  const replay = () => {
    const now = rulesKey(store.state.rules), all = store.state.starts.filter(s => s.r === now && !s.mixed);
    let first = all.findLastIndex(s => !s.tag); if (first < 0) first = 0; first = Math.max(first, all.length - 8);
    sim.clear(); all.forEach((s, i) => { const run = sim.drop({ ...s }); if (i < first) sim.finish(run); });
  };
  // Undoing smooths the sand and cuts again only the furrows of bobs that remain (drawn once at no opacity, so they are not seen).
  const off = store.on('change', e => { if (e.kind !== 'commit' || ['link', 'restore', 'start again'].includes(e.label)) recut = true; });

  let theirs = !!asked?.ok; const heed = store.on('change', () => { theirs = true; });          // the visitor has a table of their own here
  show.start({ own: theirs });
  if (asked?.ok) replay(); else if (asked) ui.say(asked.say);

  return {
    get ready() { return picture.ready; }, furnish: g => picture.furnish(g),
    frame(dt) {
      const swing = ui.time(dt);                               // 0 while paused, and slowed or quickened by the visitor
      if (!ui.paused) show.tick(dt);
      sim.advance(swing * SPEED);
      const f = show.frame();                                  // once only: reading it uses up the slump
      if (recut && show.playing !== 'demo') { recut = false; picture.forgetFurrows(); f.runs = [...f.runs, ...sim.runs.filter(r => !f.runs.includes(r)).map(r => ({ ...r, a: 0 }))]; }
      sound.tick(ui.paused ? [] : f.runs, show.cam);
      picture.frame({ ...f, runs: ui.bob ? [...f.runs, ui.bob] : f.runs, dt: swing });
    },
    /** Hidden, or behind something: no sound until it is back. */
    quiet(q) { if (q && sound.on) { sound.disable(); muted = true; } else if (!q && muted) { muted = false; sound.enable(); } },
    openLink(l) { show.touched(); const r = store.fromLink(l); if (r.ok) replay(); else ui.say(r.say); return r; },
    say: t => ui.say(t), own() { if (!theirs) return null; const link = ui.own(); left = { link, memory: store.memory() }; return link; },
    explain: { story: () => 'magnets', show: ui.acts, inset: c => { show.inset(c); ui.inset(c); }, undo: { can: () => store.trail.includes('shown'), do: ui.undo, kept: () => store.canUndo !== 'shown' && JSON.stringify([store.state.rules, store.state.starts]) !== JSON.stringify([initialState().rules, []]) }, pause: { on: () => ui.paused, set: ui.setPaused } },
    /** Stop, and hand over the grains as they lie. */
    async leave({ grains = 4e5 } = {}) { sound.disable(); const left = await picture.freeze({ grains, buffer: true }); if (!left) return null; const { side, count, buffer, camera, lamp } = left.grains; return { bitmap: left.bitmap, grains: { side, count, buffer, camera, lamp } }; },
    dispose() { if (dead) return; dead = true; off?.(); heed?.(); clip.dispose(); sound.disable(); sound.dispose?.(); show.dispose(); ui.dispose(); experiments.stopAll(); picture.dispose(); },
    parts: { store, sim, picture, ui, show, sound, clip },
  };
}
