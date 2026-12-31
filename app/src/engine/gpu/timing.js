// How long passes take on the graphics chip, where the browser allows it. One frame is timed at a time, and none while the last answer is still coming back.
/** names: what may be timed. A frame: begin(); give stamp(name, is it the first pass, is it the last) to its passes; drop(name) if it came to nothing; after = resolve(encoder, got) before finishing the encoder; after?.() once submitted; end(). got(name, milliseconds) is told later. */
export function createTiming(kit, timed, names) {
  const n = names.length, qs = timed && kit.queries('timestamp', 2 * n), qb = timed && kit.buffer(16 * n, GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC); let now = false, reading = false;
  return {
    begin() { now = timed && !now && !reading ? new Set() : false; }, end() { now = false; }, has: name => !!now && now.has(name), drop(name) { if (now) now.delete(name); },
    stamp(name, first, last) { if (!now) return undefined; const i = 2 * names.indexOf(name); now.add(name); return { querySet: qs, ...(first ? { beginningOfPassWriteIndex: i } : {}), ...(last ? { endOfPassWriteIndex: i + 1 } : {}) }; },
    resolve(e, got) {
      if (!now || !now.size) return null; const asked = [...now], rb = kit.buffer(16 * n, GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST); for (const name of asked) { const i = 2 * names.indexOf(name); e.resolveQuerySet(qs, i, 2, qb, 0); e.copyBufferToBuffer(qb, 0, rb, 8 * i, 16); } reading = true;
      return () => rb.mapAsync(GPUMapMode.READ).then(() => { const a = new BigUint64Array(rb.getMappedRange()); for (const name of asked) { const i = 2 * names.indexOf(name), ms = Number(a[i + 1] - a[i]) / 1e6; if (ms >= 0 && ms < 1000) got(name, ms); } rb.destroy(); reading = false; }, () => { });
    },
  };
}
