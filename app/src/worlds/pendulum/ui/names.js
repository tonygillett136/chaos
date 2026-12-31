// What each magnet is called in words, and the sign printed beside its name. Colour and shape come from the picture's own list and follow the id.
import { PIGMENTS, slotOf, toHex, shapePath } from '../picture/pigments.js';
const WORDS = ['gold', 'red', 'blue', 'green', 'black', 'pale blue', 'ochre', 'brown', 'white', 'plum', 'pale green', 'pink'];
const HEX = PIGMENTS.map(p => toHex(p.lch));
export const kind = id => { const i = slotOf(id); return { name: WORDS[i], colour: HEX[i], slot: i, shape: PIGMENTS[i].shape }; };
// Filled when it pulls; hollow with outward ticks when it pushes.
export const sign = (id, q = 1, size = 22) => {
  const k = kind(id), ticks = q < 0 ? '<path d="M12-2v4M12 22v4M-2 12h4M22 12h4" stroke-width="1.6"/>' : '';
  return `<svg class="mp-sign" viewBox="-3 -3 30 30" width="${size}" height="${size}" aria-hidden="true"><g fill="${q < 0 ? 'none' : k.colour}" stroke="${q < 0 ? k.colour : '#1e1a15'}" stroke-width="${q < 0 ? 2.6 : 1.1}" stroke-linejoin="round"><path d="${shapePath(k.slot, 24)}"/>${ticks}</g></svg>`;
};
export const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
