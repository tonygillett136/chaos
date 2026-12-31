const copy = o => structuredClone(o), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/** A change that is still in the hand: shown at once, and kept as one undo step when it settles.
 *  touched(): something is about to change. shown(): the picture should follow `state`; synced(): so should the controls. keep(draft, label): put it in the store. */
export function createDraft({ store, touched, shown, synced, keep }) {
  let draft = null, name = '', timer = 0;
  const self = {
    get state() { return draft ?? store.state; }, get busy() { return !!draft; },
    /** how: 'drag' shows only; 'step' shows and settles after a pause; 'commit' settles now. */
    edit(label, fn, how = 'commit') { touched(); if (draft && name !== label) self.settle(); draft ??= copy(store.state); name = label; fn(draft); clearTimeout(timer); shown(); if (how === 'commit') self.settle(); else { if (how === 'step') timer = setTimeout(self.settle, 600); synced(); } },
    settle() { clearTimeout(timer); if (!draft) return; const d = draft, label = name; draft = null; if (same(d, store.state)) { shown(); return synced(); } keep(d, label); },
    /** Forget it: back to what is in the store. */
    drop() { clearTimeout(timer); draft = null; shown(); synced(); }, dispose() { clearTimeout(timer); },
  };
  return self;
}
