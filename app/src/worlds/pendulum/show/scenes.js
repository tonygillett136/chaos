// The layouts of demo mode. Hand-made; their starts were found by tests/show/search.mjs and are kept in starts.js.
// `at` is the azimuth in degrees the camera leans to; `back` is how much farther the low view stands,
// so that every hill is whole in it.
import { STARTS } from './starts.js';

const S = Math.sqrt(3) / 2;
const ring = (n, r, turn = 0, cx = 0, cy = 0) => Array.from({ length: n }, (_, i) => {
  const a = Math.PI * (0.5 + 2 * i / n) + turn;
  return [+(cx + r * Math.cos(a)).toFixed(4), +(cy + r * Math.sin(a)).toFixed(4), 1];
});
const three = [[0, 1, 1], [-S, -0.5, 1], [S, -0.5, 1]];
const rules = (list, more = {}) => ({
  magnets: list.map(([x, y, q], id) => ({ id, x, y, q })), k: 0.5, g: 0.2, h2: 0.0625, step: 0.02, ...more,
});

export const LAYOUTS = [
  { name: 'four', at: 0, back: 1.2, rules: rules(ring(4, 1.1, Math.PI / 4)) },
  { name: 'unequal', at: -14, back: 1.2, rules: rules([[-0.55, 0.75, 1.9], [-0.95, -0.6, 0.8], [0.95, -0.15, 0.7]]) },
  { name: 'two', at: 10, back: 1, rules: rules([[-0.85, 0.1, 1], [0.85, 0.1, 1.02]]) },
  { name: 'pusher', at: -8, back: 1.1, rules: rules([...ring(3, 1.15), [0, 0, -0.9]]) },
  { name: 'slippery', at: 0, back: 1, rules: rules(three, { g: 0.09 }) },
  { name: 'six', at: 12, back: 1.6, rules: rules(ring(6, 1.25)) },
  { name: 'cluster', at: -10, back: 1, rules: rules(ring(3, 0.42, 0.3, 0.15, 0.1)) },
  { name: 'row', at: 0, back: 1, rules: rules([[-1.5, 0.35, 1], [-0.75, 0.35, 1], [0, 0.35, 1], [0.75, 0.35, 1], [1.5, 0.35, 1]]) },
  { name: 'pushpull', at: 14, back: 1.1, rules: rules([[-0.95, 0.1, 1.1], [0.95, 0.1, 1.1], [0, 0.95, -0.8], [0, -0.75, -0.8]]) },
  { name: 'thick', at: -6, back: 1.5, rules: rules(ring(5, 1.15, 0.25), { g: 0.7 }) },
];

// One scene falls the whole way in: a place on the slippery table that stays rich at every tenfold step (from experiments.dive).
const FALLS = { slippery: { x: -2.656751173316605, y: -1.9737266366639223, to: 1e-4 } };
export const SCENES = LAYOUTS.map(l => ({ ...l, ...STARTS[l.name], ...(FALLS[l.name] ? { fall: FALLS[l.name] } : {}) }));
