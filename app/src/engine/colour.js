// The colours every world is made of, and the way from a colour to light and to the page.
// Twelve pigments, each with the name of a shape (drawn by world 1 round its hills). The first three are the approved ones.
// The other nine were chosen by search (tests/picture/palette.mjs checks the result): far apart in lightness, so a
// grey copy still tells them apart, and in OKLab after simulating the three colour-vision deficiencies.
export const PIGMENTS = [
  { name: 'chalk-gold',  lch: [.86, .075, 86],    shape: 'ring' },
  { name: 'vermilion',   lch: [.56, .155, 35],    shape: 'triangle' },
  { name: 'ultramarine', lch: [.42, .10, 258],    shape: 'square' },
  { name: 'verdigris',   lch: [.659, .085, 196], shape: 'cross' },
  { name: 'bone black',  lch: [.22, .02, 89.5],   shape: 'star' },
  { name: 'smalt',       lch: [.795, .083, 259],  shape: 'crescent' },
  { name: 'ochre',       lch: [.734, .10, 82.5],  shape: 'two rings' },
  { name: 'oxblood',     lch: [.371, .09, 25.2],  shape: 'drop' },
  { name: 'chalk',       lch: [.95, .011, 109],   shape: 'diamond' },
  { name: 'plum',        lch: [.312, .116, 311],  shape: 'half-moon' },
  { name: 'malachite',   lch: [.602, .077, 155.8], shape: 'clover' },
  { name: 'madder',      lch: [.488, .073, 356.3], shape: 'arrow' },
];
export const BARE = [.57, .02, 60];                       // the bed itself

/** OKLCH to linear light. */
export function toLinear([L, C, h]) {
  h *= Math.PI / 180;
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
    -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(v => Math.max(v, 0));
}
export const toHex = lch => '#' + toLinear(lch).map(c => Math.round(255 * Math.min(1, c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055)).toString(16).padStart(2, '0')).join('');
