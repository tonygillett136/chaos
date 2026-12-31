// A picture or a film of the last pair, or the last one let go, in three shapes. Made in this page, handed over as a Blob; nothing is sent anywhere.
// The canvas itself is given the shape for as long as it takes and the show composes its camera for it, so nothing is cropped. The controls, the words and the
// ghost hand are not on the canvas and never get in. `line` (none yet) is written small at the foot, in a strip the camera leaves free.
export const SIZES = { wide: [1920, 1080], square: [1080, 1080], tall: [1080, 1920] };
// Best first. mp4 plays anywhere it is sent on to; webm is what is left. The second half of each pair is for a film with sound.
export const TYPES = [['video/mp4;codecs=avc1.64002A', 'video/mp4;codecs=avc1.64002A,mp4a.40.2'], ['video/mp4;codecs=avc1.4D402A', 'video/mp4;codecs=avc1.4D402A,mp4a.40.2'], ['video/mp4', 'video/mp4'], ['video/webm;codecs=vp9', 'video/webm;codecs=vp9,opus'], ['video/webm', 'video/webm']];
export const typeFor = (can, sound) => TYPES.map(t => t[sound ? 1 : 0]).find(can) ?? null;
// Where a canvas of this shape fits in a window.
export const boxFor = ([w, h], W, H) => { const k = Math.min(W / w, H / h); return { width: w * k, height: h * k, left: (W - w * k) / 2, top: (H - h * k) / 2 }; };
const RATE = 60, BITS = 7e6, FONT = '"Iowan Old Style",Charter,Georgia,serif';
const stopped = () => new DOMException('Stopped.', 'AbortError');

export function createClip({ canvas, show, sound, line = '', recorder = globalThis.MediaRecorder }) {
  const doc = canvas.ownerDocument, studio = show.studio, offers = t => { try { return !!recorder?.isTypeSupported?.(t); } catch { return false; } };
  const film = !!typeFor(offers, false) && typeof canvas.captureStream === 'function'; let busy = false, over = false;
  const nextFrame = () => new Promise(r => requestAnimationFrame(r));   // asked for after the page's own loop has asked, so it runs just after a picture is drawn

  // The canvas in another shape, with a copy of what was there laid over it if `cover`. Returns the way back.
  function reshape(size, cover) {
    const was = canvas.getAttribute('style'), box = boxFor(size, innerWidth, innerHeight); let lid = null;
    if (cover) { lid = doc.createElement('canvas'); lid.width = canvas.width; lid.height = canvas.height; lid.getContext('2d').drawImage(canvas, 0, 0); lid.setAttribute('aria-hidden', 'true'); lid.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none'; canvas.after(lid); }
    for (const [k, v] of Object.entries(box)) canvas.style[k] = `${v}px`; canvas.style.right = canvas.style.bottom = 'auto';
    return () => { if (was === null) canvas.removeAttribute('style'); else canvas.setAttribute('style', was); return lid; };
  }
  function sheet([w, h]) {
    const c = doc.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { alpha: false }); g.imageSmoothingQuality = 'high';
    return { c, draw() { g.drawImage(canvas, 0, 0, w, h); if (line) { const s = Math.round(Math.min(w, h) * 0.022); g.font = `500 ${s}px ${FONT}`; g.textBaseline = 'alphabetic'; g.fillStyle = '#e9e0cd'; g.shadowColor = '#000a'; g.shadowBlur = s / 2; g.fillText(line, s * 1.6, h - s * 1.4); g.shadowBlur = 0; } } };
  }
  function begin(shape) { const size = SIZES[shape]; if (!size) throw new TypeError(`No such shape: ${shape}`); if (over) throw stopped(); if (busy) throw new Error('One is being made already.'); busy = true; return size; }

  // Draws again until a new shape has been taken up, then hands the picture over.
  async function still(shape) {
    const size = begin(shape); let back = null, opened = false;
    try {
      await nextFrame(); back = reshape(size, true); opened = studio.open(size[0] / size[1]); if (!opened) throw new Error('The show is busy.');
      await nextFrame(); await studio.settle(); await nextFrame(); if (over) throw stopped(); const s = sheet(size); s.draw();
      const blob = await new Promise(r => s.c.toBlob(r, 'image/png')); if (!blob) throw new Error('No picture.'); return blob;
    } finally { const lid = back?.(); if (opened) studio.close(); await nextFrame(); await nextFrame(); lid?.remove(); busy = false; }
  }

  async function filmOf(shape, { onProgress = () => {}, signal } = {}) {
    if (!film) throw new Error('This browser cannot make a film.'); if (signal?.aborted) throw stopped();
    const size = begin(shape); let back = null, opened = false, heard = null, rec = null, tracks = [], hidden = false; const gone = () => { if (doc.hidden) hidden = true; }, check = () => { if (over || signal?.aborted || hidden) throw stopped(); };
    doc.addEventListener('visibilitychange', gone);   // out of sight the page stops drawing, and a film would stand still
    try {
      back = reshape(size, false); opened = studio.open(size[0] / size[1]); if (!opened) throw new Error('The show is busy.');
      const s = sheet(size), long = studio.roll(); await studio.settle(); s.draw();                       // clean sand and a finished map before the first frame
      const v = s.c.captureStream(RATE); heard = sound?.on ? sound.stream?.() ?? null : null; tracks = [...v.getVideoTracks(), ...(heard?.stream.getAudioTracks() ?? [])];
      const type = typeFor(offers, !!heard) ?? typeFor(offers, false); rec = new recorder(new MediaStream(tracks), { mimeType: type, videoBitsPerSecond: BITS, audioBitsPerSecond: 192e3 });
      const parts = [], done = new Promise((ok, no) => { rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); }; rec.onstop = ok; rec.onerror = e => no(e.error ?? new Error('The film failed.')); });
      check(); rec.start(1000); const t0 = performance.now(); studio.go(); let now = 0;
      while (!studio.over) { let late; await Promise.race([nextFrame(), new Promise(r => { late = setTimeout(r, 500); })]); clearTimeout(late); check(); s.draw(); now = (performance.now() - t0) / 1000; onProgress(Math.min(0.99, now / long)); if (now > 90) break; }
      rec.stop(); await done; const plain = type.split(';')[0]; onProgress(1);
      return { blob: new Blob(parts, { type: plain }), type: plain, seconds: now };
    } catch (e) { if (rec && rec.state !== 'inactive') { rec.onerror = rec.ondataavailable = null; rec.stop(); } throw e; }
    finally { doc.removeEventListener('visibilitychange', gone); for (const t of tracks) t.stop(); heard?.release(); back?.(); if (opened) studio.close(); busy = false; }
  }
  return { shapes: Object.keys(SIZES), still, film: filmOf, can: { film }, get busy() { return busy; },
    // Stops whatever is being made; its own ending then stops the recorder, the tracks and the listener, and gives the canvas back.
    dispose() { over = true; } };
}
