// node seed.mjs layout picture.png    Which 16-bit clock number placed the magnets in this picture of Layout 4 or 7?
// before: random numbers drawn earlier in the same session (Layout 4 draws 32, so Layout 7 reached with F3 has before = 32).
import { readPng } from './replay.mjs';
export function findSeed(png, layout, before = 0, last = null) {
  const n = layout === 4 ? 16 : 7, spanY = layout === 4 ? 359 : 159, offY = layout === 4 ? 59 : 47, hits = [], hole = [[0, -5], [0, 5], [-5, 0], [5, 0]];
  for (let seed = 0; seed < 65536; seed++) {
    let r = seed; const rnd = k => { r = (Math.imul(r, 0x015A4E35) + 1) | 0; return (((r >>> 16) & 0x7fff) * k) >> 15; };
    for (let i = 0; i < before; i++) rnd(1);
    let ok = 0;
    for (let i = 0; i < n; i++) { const x = 59 + rnd(359) + 160, y = offY + rnd(spanY); if (hole.every(([a, b]) => png[(y + b) * 640 + x + a] !== 0) && png[y * 640 + x - 1] === png[y * 640 + x + 1]) ok++; }
    if (ok >= n - (last ?? 2)) hits.push([seed, ok]);
  }
  return hits;
}
if (process.argv[1] === import.meta.filename) console.log(findSeed(readPng(process.argv[3]), +process.argv[2], +process.argv[4] || 0));
