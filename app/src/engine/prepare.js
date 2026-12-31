// Builds the other worlds' shaders quietly while one plays, because a browser that has never met them needs up to a second and a half for a world's worth. What is built is thrown away: the browser remembers it, and gives it back at once when the world opens.
const nap = ms => new Promise(r => setTimeout(r, ms));
/** worlds: as in host.js. skip(name): no need for that one. idle(): nothing else is going on. gpu(): the device now, or null. late(): how many frames have come late so far. A world takes part by having `prepare(gpu)`, which gives a list of functions that each build one pipeline. They are called one at a time, `pause` ms apart; frames that come late meanwhile end it for good, since the first world matters more, and so does the loss of the device: without this a world only opens half a second later. */
export function createPreparer({ worlds, skip, idle, gpu, late, onError = () => {}, start = 2500, pause = 60, most = 2 }) {
  let shut = false, built = 0, state = 'waiting', on = null;          // on: the device all of it is for
  /** Wait until nothing else is going on. False if it is time to stop: the device may go at any moment, so ask this last before using it. */
  const clear = async () => { do await nap(pause); while (!shut && gpu() === on && !idle()); if (!shut && gpu() !== on) state = 'stopped'; return !shut && gpu() === on; };
  (async () => {
    await nap(start); while (!shut && !gpu()) await nap(pause); on = gpu(); if (!await clear()) return; const from = late(); state = 'building';
    for (const name in worlds) {
      if (skip(name)) continue;
      try { const { world } = await worlds[name].load(); if (!await clear()) return; const list = await world.prepare?.(on) ?? []; for (const make of list) { if (!await clear()) return; if (skip(name)) break; if (late() - from > most) { state = 'gave up'; return; } await make(); built++; } } catch (e) { if (!await clear()) return; onError(e); }          // it will say so itself if it is opened
    }
    state = 'done';
  })();
  return { get built() { return built; }, get state() { return state; }, dispose() { shut = true; } };
}
