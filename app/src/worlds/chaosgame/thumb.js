// A set of rules as a small picture in sand: some thousand grains from the 64-bit model, lit from the left like the great ones.
import { table, layTable } from './model/address.js'; import { seat } from './model/rules.js'; import { PIGMENTS } from './picture.js'; import { toLinear } from './borrowed.js'; import { fitIn } from './stage.js';
/** The order in which shaders.js gives its pigments to the rules, and one of them as a colour of the page. */
const PIGS = [PIGMENTS.bed, ...PIGMENTS.leaf, PIGMENTS.stalk, PIGMENTS.pale, ...PIGMENTS.second], ORDER = [1, 3, 8, 10, 2, 11, 4, 9, 0], pig = i => PIGS[1 + ORDER[i % 9]];
export const paint = i => { const [L, C, h] = pig(i); return `oklch(${Math.min(.86, L + .1)} ${C} ${h})`; };
const show = v => Math.round(255 * Math.min(1, Math.max(0, v)) ** (1 / 2.2));
export function drawThumb(canvas, rule, window, W = 168, H = 120, N = 11000) {
  canvas.width = W; canvas.height = H; const x = canvas.getContext('2d'), im = x.createImageData(W, H), n = new Uint16Array(W * H), who = new Uint8Array(W * H), { rule: r, win } = fitIn(rule, window), s = seat(r); if (!s) return;
  const T = table(r.maps, { size: 2048 }), few = layTable(T, 2000, s).xy, part = win ? few.reduce((k, v, i) => k + (i % 2 === 0 && v >= win[0] && v <= win[2] && few[i + 1] >= win[1] && few[i + 1] <= win[3]), 0) / 2000 : 1, M = Math.round(N / Math.max(.12, part)), lay = layTable(T, M, s), P = lay.xy; /* a close-up takes more, for most fall outside */ let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const inn = i => !win || P[2 * i] >= win[0] && P[2 * i] <= win[2] && P[2 * i + 1] >= win[1] && P[2 * i + 1] <= win[3], X = [], Y = []; for (let i = 0; i < M; i++) if (inn(i)) { X.push(P[2 * i]); Y.push(P[2 * i + 1]); }
  if (!X.length) return; const sx = Float64Array.from(X).sort(), sy = Float64Array.from(Y).sort(), at = (a, f) => a[Math.floor(f * (a.length - 1))]; x0 = at(sx, .002); x1 = at(sx, .998); y0 = at(sy, .002); y1 = at(sy, .998); const k = Math.min((W - 16) / Math.max(1e-6, x1 - x0), (H - 14) / Math.max(1e-6, y1 - y0)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, G = r.maps.map((_, i) => toLinear(pig(i)));
  // which rule a grain came by last: the one whose own piece it lies in, as its table word says
  for (let i = 0; i < M; i++) { const c = Math.round(W / 2 + (P[2 * i] - cx) * k), d = Math.round(H / 2 - (P[2 * i + 1] - cy) * k); if (c < 0 || d < 0 || c >= W || d >= H) continue; n[d * W + c]++; who[d * W + c] = lay.who[i]; }
  const up = (c, d) => c < 0 || d < 0 || c >= W || d >= H ? 0 : Math.min(3, n[d * W + c]), bed = toLinear([.36, .05, 58]);
  for (let d = 0; d < H; d++) for (let c = 0; c < W; c++) { const o = 4 * (d * W + c), q = up(c, d); let v; if (q) { const l = .75 + .32 * (q - up(c - 1, d - 1)); v = G[who[d * W + c]].map(g => g * Math.max(.35, l) * 1.5); } else { const dark = Math.min(1, .5 * up(c - 2, d - 1) + .4 * up(c - 3, d - 2) + .3 * up(c - 1, d - 1)), l = 1.25 - .5 * Math.hypot(c / W - .35, d / H - .3); v = bed.map(g => g * l * (1 - .72 * dark) * (.94 + .12 * Math.random())); } im.data[o] = show(v[0]); im.data[o + 1] = show(v[1]); im.data[o + 2] = show(v[2]); im.data[o + 3] = 255; }
  x.putImageData(im, 0, 0);
}
