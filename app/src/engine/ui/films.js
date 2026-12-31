import { SAY } from '../text.js';
/** A picture or a film of the moment: made here, saved by the visitor's own press, never sent.
 *  clip(): engine/show/clip.js's, or null; name: what the file is called; say, tell: the words; synced(): the controls should follow. */
export function createFilms({ clip, name, say, tell, synced }) {
  const film = {
    shape: 'wide', busy: null, at: 0, made: null, get can() { return clip()?.can ?? { film: false }; },
    forget() { if (film.made) URL.revokeObjectURL(film.made.url); film.made = null; },
    cancel(quietly) { const c = film.busy; if (!c) return false; film.busy = null; c.abort(); if (!quietly) tell(SAY.clipStopped, 'keep', 4000); synced(); return true; },
    /** kind: 'film' or 'still'. silent: say that a film has no sound. */
    async make(kind, { silent = false } = {}) {
      const c = clip(); film.forget(); const me = film.busy = new AbortController(), shape = film.shape; film.at = 0; tell(kind === 'film' ? SAY.clipFilm(0) : SAY.clipStill, 'keep', 0); synced();
      try { const r = kind === 'film' ? await c.film(shape, { signal: me.signal, onProgress: p => { if (film.busy !== me) return; film.at = Math.min(1, Math.max(0, p)); say(SAY.clipFilm(film.at), 'keep'); synced(); } }) : { blob: await c.still(shape) };
        if (film.busy !== me) return; film.busy = null; const ext = /mp4/.test(r.type ?? r.blob.type) ? 'mp4' : /webm/.test(r.type ?? r.blob.type) ? 'webm' : /jpe?g/.test(r.blob.type) ? 'jpg' : 'png'; film.made = { kind, url: URL.createObjectURL(r.blob), name: `${name}-${shape}.${ext}`, seconds: r.seconds }; tell(silent && kind === 'film' ? `${SAY.clipReady} ${SAY.clipSilent}` : SAY.clipReady, 'keep', 12000);
      } catch (e) { if (film.busy === me) { film.busy = null; tell(e?.name === 'AbortError' ? SAY.clipStopped : SAY.failed, 'keep', 6000); } } synced();
    },
    dispose() { film.busy?.abort(); film.busy = null; film.forget(); },
  };
  return film;
}
