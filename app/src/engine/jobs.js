// Questions that take a while, asked of a worker, so that the picture never waits. The worker starts on the first question; without one (node, or a refused worker) the same work is done here.
// What passes: to the worker {id, ask: name, args} and {id, stop: true}; back {id, point} as often as it likes, then {id, answer} or {id, error}.
/** worker: its address. here(name, args, job) -> a promise of the answer; job.stop turns true when nobody wants it any more, and job.onPoint(point) tells of progress.
 *  ask(name, args, {onPoint, signal}) -> a promise with .cancel(); a cancelled one resolves to {cancelled: true}. */
export function createJobs({ worker: address, here: work }) {
  let worker = null, broken = false, count = 0; const waiting = new Map();
  const here = (name, args, job) => work(name, args, job).then(job.done, job.fail);
  const hand = () => { if (worker || broken || typeof Worker === 'undefined') return worker; try { worker = new Worker(address, { type: 'module' });
    worker.onmessage = ({ data: m }) => { const j = waiting.get(m.id); if (!j) return; if (m.point) { if (!j.stop) j.onPoint(m.point); return; } waiting.delete(m.id); if (m.error) j.fail(new Error(m.error)); else j.done(m.answer); };
    worker.onerror = () => { broken = true; worker?.terminate(); worker = null; for (const [id, j] of waiting) { waiting.delete(id); here(j.name, j.args, j); } }; } catch { broken = true; } return worker; };
  function ask(name, args, { onPoint = () => { }, signal } = {}) {
    const id = ++count, job = { name, args, onPoint, stop: false }, p = new Promise((a, b) => { job.done = v => a(job.stop ? { cancelled: true } : v); job.fail = b; });
    p.cancel = () => { if (job.stop) return; job.stop = true; if (waiting.delete(id)) worker?.postMessage({ id, stop: true }); job.done(); };
    if (signal?.aborted) p.cancel(); else { signal?.addEventListener('abort', p.cancel, { once: true }); const w = hand(); if (w) { waiting.set(id, job); w.postMessage({ id, ask: name, args }); } else here(name, args, job); }
    return p;
  }
  /** Stop the worker for good. Every question still open is answered {cancelled: true}. */
  const stopAll = () => { for (const j of [...waiting.values()]) { j.stop = true; j.done(); } waiting.clear(); worker?.terminate(); worker = null; };
  return { ask, stopAll };
}
