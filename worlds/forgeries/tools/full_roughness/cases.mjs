// The storms to compare. SRC=folder: the world's code (default: the installed one). OUT=folder: where the numbers go (about 120 MB a storm at 768 cells); keep it outside the repository.
//   node ref.mjs 768 64 d25_4 smooth4                                     the 64-bit model on the processor, about 10 minutes a storm
//   python3 tools/slot.py --max 390 -- node .../chip.mjs                  the same storms on the chip, about 8 s each
//   node compare.mjs 768 chip d25_4 smooth4                               middle, 99th in 100, largest, and share of itself, for sand, water and flow
export const SRC = new URL(process.env.SRC ? 'file://' + process.env.SRC + '/' : '../../../../app/src/worlds/forgeries/', import.meta.url).href;
export const OUT = process.env.OUT ?? '/tmp/full_roughness'; const { roughGround } = await import(SRC + 'model/state.js'), { waterRules } = await import(SRC + 'model/water.js');
export const rules = { ...waterRules(), creep: .8 };                                   // the page's own
const old = seed => ({ seed, H: .5, relief: .03, tilt: .25, grit: 0, dune: .00875, wind: 0 }); // slider's last place as installed on 31 December
const at = (D, seed) => ({ ...roughGround(1, seed), H: Math.round((3 - D) * 100) / 100 });
export const LANDS = { smooth4: roughGround(0, 4), smooth5: roughGround(0, 5), d25_4: at(2.5, 4), d25_5: at(2.5, 5), old25_5: old(5), d26_4: at(2.6, 4), d27_4: at(2.7, 4), d28_4: at(2.8, 4), d29_4: at(2.9, 4), d30_4: at(3, 4), d30_5: at(3, 5),
  k28_4: { ...at(2.8, 4), relief: .0155 }, k30_4: { ...at(3, 4), relief: .01 }, k30_5: { ...at(3, 5), relief: .01 } }; // k: made land lowered so that its spread stays what it is at 2.5
export const EARLY = [9, 20, 50, 100, 150]; export const marks = n => process.env.EARLY && n === 768 ? EARLY : late(n); export const late = n => [200, 1500, 3000, 4500, 5300, 6750].map(m => Math.round(m * n / 768));
