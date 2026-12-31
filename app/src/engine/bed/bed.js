// The bed: a square of sand, N grains a side, each grain at its own jittered place.
// A view lays the same sand over a different stretch of the world: bed = (world - view centre) / scale.
import { GRAIN, ACROSS, bedOf, centre, grainAt } from './grains.js';
export { GRAIN };
export const N = ACROSS, HALF = N * GRAIN / 2, WIDTH = 2 * HALF;
export const JITTER = .86;                                 // how far a grain may stand from the middle of its square (as in grains.js)
export const REACH = 920;                                  // grains from the middle beyond which no colour is ever laid, so none is worked out
export const LAID = 4.4;                                    // presses beyond this radius fall off the laid sand

// The lattice itself belongs to the model: a grain here is the same grain, to the last bit, as one there.
export const scaleOf = view => bedOf(view).size / GRAIN;
export const toBed = (x, y, view) => { const b = bedOf(view), s = b.size / GRAIN; return [(x - b.x) / s, (y - b.y) / s]; };
export const toWorld = (x, y, view) => { const b = bedOf(view), s = b.size / GRAIN; return [b.x + x * s, b.y + y * s]; };
export { grainAt, centre, bedOf };
