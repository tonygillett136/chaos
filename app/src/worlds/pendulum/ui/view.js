// This world's bed, for engine/ui/view.js.
import { viewOn } from '../../../engine/ui/view.js';
export { dir } from '../../../engine/ui/view.js';
export const WHOLE = 1824 * .0055, MINW = 1e-4;   // width of the whole bed in look3 units; the closest the 32-bit map is honest
export const { width, unproject, zoomed, unit } = viewOn({ WHOLE, MINW });
