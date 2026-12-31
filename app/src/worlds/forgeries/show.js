// The first minute: what the water, the camera and the two beads do at each moment. Plain numbers in seconds; nothing here draws.
const mix = (a, b, k) => a + (b - a) * k, ease = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
/** Steps of water a second. Slow at first, so that single drops can be seen; then hollows fill; then rivers carve. */
export const PACE = [[0, 1.5], [1.5, 3], [4, 40], [7, 260], [9, 310], [25.4, 310], [26.4, 40], [40, 16]];
/** Eye, target, lens. Every move is one long arc. */
export const SHOTS = [[0, [.03, .315, -.47], [-.06, .100, .05], 2.15], [6, [.05, .300, -.43], [-.05, .100, .06], 2.15], [12, [.10, .265, -.34], [.01, .090, .08], 2.2], [18, [.11, .275, -.29], [.02, .100, .12], 2.2], [25.5, [.0, .345, -.33], [-.07, .110, .11], 2.15], [30, [-.150, .385, .075], [-.178, .238, .318], 3.0]];
export const LAST = [[-.02, .400, -.56], [-.08, .085, .03], 2.15];
/** From above, for the flat pictures. */
export const ABOVE = [[0, 1.12, -.36], [0, 0, -.01], 2.15];
/** Beside the ball. */
export const BESIDE = [[.06, .80, -.98], [.05, .20, .02], 2.15];
/** What each picture does to the land: painted over, height, edge, ball, and the lamp's height and turn. */
export const LOOKS = { sand: [0, 1, 1, 0, 14, 166], planet: [0, 0, 0, 1, 47, 174], clouds: [1, 0, 0, 0, 34, 160], mountain: [1, 1.25, 1, 0, 14, 166], map: [1, 0, 1, 0, 14, 166] };
export const RELEASE = 30.6, SECOND = 1.1, FALL = .45, DROP_FROM = .055;
export const along = (keys, t) => { let i = keys.length - 1; while (i > 0 && keys[i][0] > t) i--; const a = keys[i], b = keys[i + 1]; return b ? mix(a[1], b[1], (t - a[0]) / (b[0] - a[0])) : a[1]; };
// smooth through the keys, still at the first and the last
export const shotAt = (t, K = SHOTS) => { const m = K.length; if (t <= K[0][0]) return K[0].slice(1); if (t >= K[m - 1][0]) return K[m - 1].slice(1); let i = 0; while (K[i + 1][0] <= t) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], k = (t - a[0]) / h, f = pick => { const p = q => pick(K[q]), sl = q => q <= 0 || q >= m - 1 ? 0 : (p(q + 1) - p(q - 1)) / (K[q + 1][0] - K[q - 1][0]), k2 = k * k, k3 = k2 * k; return (2 * k3 - 3 * k2 + 1) * p(i) + (k3 - 2 * k2 + k) * h * sl(i) + (3 * k2 - 2 * k3) * p(i + 1) + (k3 - k2) * h * sl(i + 1); }; return [[0, 1, 2].map(j => f(q => q[1][j])), [0, 1, 2].map(j => f(q => q[2][j])), f(q => q[3])]; };
/** How far a bead has rolled, in map widths, so long after touching down. */
export const rolled = t => t <= 0 ? 0 : .016 * t + .0052 * t * t;
/** While they part the eye keeps both in view, and only then draws back. beads: scene places; since: seconds after the first is let go. */
export function follow(beads, since, last = SHOTS.at(-1)) { const start = last, mid = beads[0].map((v, i) => (v + beads[1][i]) / 2), gap = Math.hypot(beads[0][0] - beads[1][0], beads[0][2] - beads[1][2]), d = Math.max(.28, .20 + 1.25 * gap), u0 = start[1].map((v, i) => v - start[2][i]), l = Math.hypot(...u0), k = ease(since / 1.5), aim = start[2].map((v, i) => mix(v, mid[i], k)), eye = aim.map((v, i) => v + u0[i] / l * mix(l, d, k)), back = ease((since - 5.2) / 5); return [eye.map((v, i) => mix(v, LAST[0][i], back)), aim.map((v, i) => mix(v, LAST[1][i], back)), mix(start[3], LAST[2], back)]; }
/** The ridge is looked for when the rain ends; the show begins again, with other rain, at AGAIN if nobody has touched it. */
export const FOUND = 25.6, AGAIN = 66;
/** The eye beside a ridge, at a place in the scene. */
export const ridgeShot = p => [30, [p[0] + .028, p[1] + .147, p[2] - .243], p, 3.0];
