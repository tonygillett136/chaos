// The first minute: what the water, the camera and the two beads do at each moment. Plain numbers in seconds; nothing here draws.
const mix = (a, b, k) => a + (b - a) * k, ease = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
/** When the first drop lands: until then the sand lies dry and smooth. */
export const FIRST = 2.5;
/** The opening's pair is chosen this many steps after the last drop of rain: a step and not a time, so that a slow machine sees the same ending. Early, while the rivers are full: from 0 to 40 steps after the rain both ways of the opening's own ridge reach the edge and lie in water but for their first tenth; from about 50 on one of them ends in a hollow. */
export const CHOSEN = 24;
/** Steps of water a second. None before FIRST; slow then, so that single drops can be seen; then hollows fill; then rivers carve. */
export const PACE = [[0, 0], [2.5, 0], [2.55, 2], [3.6, 12], [5, 90], [7, 262], [9, 310], [25.4, 310], [26.4, 40], [40, 16]];
/** Eye, target, lens. Every move is one long arc. */
export const SHOTS = [[0, [.03, .315, -.47], [-.06, .100, .05], 2.15], [6, [.05, .300, -.43], [-.05, .100, .06], 2.15], [12, [.10, .265, -.34], [.01, .090, .08], 2.2], [18, [.11, .275, -.29], [.02, .100, .12], 2.2], [25.5, [.0, .345, -.33], [-.07, .110, .11], 2.15], [30, [-.150, .385, .075], [-.178, .238, .318], 3.0]];
export const LAST = [[-.02, .400, -.56], [-.08, .085, .03], 2.15];
/** From above, for the flat pictures. */
export const ABOVE = [[0, 1.12, -.36], [0, 0, -.01], 2.15];
/** The land bends into a ball from CURL on, in BENDS seconds, turns slowly to and fro, and lies down again from FLAT on. */
export const CURL = 46, BENDS = 6.5, FLAT = 60.5;
/** Beside the ball: it fills some four fifths of the height. */
export const BALL = [[0, -.3183 + .95 * Math.sin(.61), -.95 * Math.cos(.61)], [0, -.3183, 0], 2.15];
/** How far the land is bent, so far along: gently away, gently home. */
export const bendOf = q => { const k = 1 - (1 - q) ** 1.5; return k * k * k * (k * (6 * k - 15) + 10); }; // quick to begin, slow to end
/** How far the ball is turned so that a place this far across the land (0 to 1) looks at the eye, and its sway. */
export const facing = x => Math.max(-.8, Math.min(.8, .09 - Math.PI * (x - .5))), SWAY = .36, SWAYS = 15;
/** What each picture does to the land: painted over, height, edge, ball, and the lamp's height and turn. */
export const LOOKS = { sand: [0, 1, 1, 0, 14, 166], planet: [0, 1, 1, 0, 14, 166], clouds: [1, 0, 0, 0, 34, 160], mountain: [1, 1.25, 1, 0, 14, 166], map: [1, 0, 1, 0, 14, 166] };
export const RELEASE = 30.6, SECOND = 1.1, FEWER = 67, TELL = 5, FALL = .45, DROP_FROM = .055;
export const along = (keys, t) => { let i = keys.length - 1; while (i > 0 && keys[i][0] > t) i--; const a = keys[i], b = keys[i + 1]; return b ? mix(a[1], b[1], (t - a[0]) / (b[0] - a[0])) : a[1]; };
// smooth through the keys, still at the first and the last
/** Until the two drops have been looked at closely no flight is flown: lit and shaded ribs passing by would flash. At RIDGE the picture goes through the dark to the ridge, PART seconds after the drops are let go through the dark to the whole land. CLEAN: the fastest the picture may move by itself or by a hand, in half picture heights a second (60 pixels on a page 1280 wide). FAR: a way longer than this goes through the dark. DARK: seconds to get dark, stay dark, get light. */
export const RIDGE_AT = 26, PART = 3.6, CLEAN = .16, FAR = .3, DARK = [.3, .1, .45];
const SPOTS = [-.4, -.2, 0, .2, .4].flatMap(x => [-.4, -.2, 0, .2, .4].map(z => [x, .1, z])), GLOBE = [[0, 0, 0], [0, -.32, -.32], [.32, -.32, 0], [-.32, -.32, 0], [.2, -.1, -.1], [-.2, -.1, -.1]];
/** How far the picture shifts from one shot to another, at the place where it shifts most. */
export const shift = (p, q, ball, wide = 1.78) => { let m = 0; for (const s of ball ? GLOBE : SPOTS) { const a = onScreen(p, s), b = onScreen(q, s); if (Math.abs(a[0]) < wide && Math.abs(a[1]) < 1 || Math.abs(b[0]) < wide && Math.abs(b[1]) < 1) m = Math.max(m, Math.hypot(a[0] - b[0], a[1] - b[1])); } return m; };
export const shotAt = (t, K = SHOTS) => { const m = K.length; if (t <= K[0][0]) return K[0].slice(1); if (t >= K[m - 1][0]) return K[m - 1].slice(1); let i = 0; while (K[i + 1][0] <= t) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], k = (t - a[0]) / h, f = pick => { const p = q => pick(K[q]), sl = q => q <= 0 || q >= m - 1 ? 0 : (p(q + 1) - p(q - 1)) / (K[q + 1][0] - K[q - 1][0]), k2 = k * k, k3 = k2 * k; return (2 * k3 - 3 * k2 + 1) * p(i) + (k3 - 2 * k2 + k) * h * sl(i) + (3 * k2 - 2 * k3) * p(i + 1) + (k3 - k2) * h * sl(i + 1); }; return [[0, 1, 2].map(j => f(q => q[1][j])), [0, 1, 2].map(j => f(q => q[2][j])), f(q => q[3])]; };
/** The same shot, moved so that the lower edge of the picture still falls on sand: seen from outside, the land would end in one straight cut with black floor before it. */
export function inside([eye, aim, lens]) { const e = [...eye], a = [...aim], x = Math.max(-.27, Math.min(.27, a[0])) - a[0], down = Math.atan2(e[1] - a[1], Math.hypot(e[0] - a[0], e[2] - a[2])) + Math.atan(1 / lens), front = e[2] + (e[1] - .06) / Math.tan(Math.min(1.5, down)), z = Math.max(0, -.47 - front); return [[e[0] + x, e[1], e[2] + z], [a[0] + x, a[1], a[2] + z], lens]; }
/** No view the visitor can reach may look at the land from outside, where it would end in one straight cut across the picture: the lower corners of the picture's middle four fifths must fall on sand. First the eye comes nearer if the picture is too wide for the land, then it is moved in, sideways, as far as it must. */
export const WITHIN = .485, GROUNDS = .06, MIDDLE = .8;
/** Where a place in the scene stands in the picture: right and up, in half heights. */
export const onScreen = ([e, a, lens], p) => { const f = a.map((v, i) => v - e[i]), l = Math.hypot(...f), [x, y, z] = f.map(v => v / l), h = Math.hypot(x, z) || 1e-9, d = p.map((v, i) => v - e[i]), far = Math.max(d[0] * x + d[1] * y + d[2] * z, 1e-3); return [(d[0] * z - d[2] * x) / h * lens / far, (-d[0] * x * y + d[1] * h * h - d[2] * z * y) / h * lens / far]; };
/** The nearest shot in which all these places can be seen: shot(k) from further and further back, ok(shot, place) judges one of them. If there is none, the one that shows most. */
export function showing(shot, places, ok) { let best = shot(0), most = -1; for (let k = 0; k <= 16; k++) { const q = shot(k), n = places.reduce((v, p) => v + ok(q, p), 0); if (n > most) { most = n; best = q; } if (n >= 1.0099 * places.length) break; } return best; }
/** The whole land seen from further round: q from 0 to 1, by ROUND at most. For the third rain, or it would look like the second once more. */
export const ROUND = -.75, roundShot = q => { const a = ROUND * ease(q), [e, t, l] = LAST, x = e[0] - t[0], z = e[2] - t[2]; return [[t[0] + x * Math.cos(a) - z * Math.sin(a), e[1], t[2] + x * Math.sin(a) + z * Math.cos(a)], t, l]; };
export const corners = ([e, a, lens], wide) => { const f = a.map((v, i) => v - e[i]), l = Math.hypot(...f), [x, y, z] = f.map(v => v / l), h = Math.hypot(x, z) || 1e-9, r = [z / h, 0, -x / h], u = [-y * x / h, h, -y * z / h]; return [-1, 0, 1].map(q => { const d = [0, 1, 2].map(i => [x, y, z][i] * lens + r[i] * q * MIDDLE * wide - u[i] * MIDDLE), t = d[1] < -1e-3 ? (GROUNDS - e[1]) / d[1] : 9; return [e[0] + d[0] * t, e[2] + d[2] * t]; }); };
export function keep(shot, wide) { let [e, a, lens] = [[...shot[0]], [...shot[1]], shot[2]]; for (let i = 0; i < 40; i++) { const c = corners([e, a, lens], wide), over = [0, 1].map(k => { const v = c.map(q => q[k]), lo = Math.min(...v), hi = Math.max(...v); return [lo, hi]; }); if (over.every(([lo, hi]) => hi - lo <= 2 * WITHIN)) { const [x, z] = over.map(([lo, hi]) => lo < -WITHIN ? -WITHIN - lo : hi > WITHIN ? WITHIN - hi : 0); return [[e[0] + x, e[1], e[2] + z], [a[0] + x, a[1], a[2] + z], lens]; } e = e.map((v, j) => a[j] + (v - a[j]) * .94); } return [e, a, lens]; }
/** How far a bead has rolled, in map widths, so long after touching down. */
export const rolled = t => t <= 0 ? 0 : .016 * t + .0052 * t * t;
/** While they part the eye keeps both in view, and only then draws back. beads: scene places; since: seconds after the first is let go. */
export function follow(beads, since, last = SHOTS.at(-1)) { if (since > PART) return LAST; const start = last, mid = beads[0].map((v, i) => (v + beads[1][i]) / 2), gap = Math.hypot(beads[0][0] - beads[1][0], beads[0][2] - beads[1][2]), d = Math.max(.28, .20 + 1.25 * gap), u0 = start[1].map((v, i) => v - start[2][i]), l = Math.hypot(...u0), k = ease(since / 1.5), aim = start[2].map((v, i) => mix(v, mid[i], k)), eye = aim.map((v, i) => v + u0[i] / l * mix(l, d, k)), back = ease((since - 5.2) / 5); return [eye.map((v, i) => mix(v, LAST[0][i], back)), aim.map((v, i) => mix(v, LAST[1][i], back)), mix(start[3], LAST[2], back)]; }
/** The ridge is looked for when the rain ends; the show begins again, with other rain, AGAIN if nobody has touched it. At FEWER the same rain falls once more without one drop, and then as many drops elsewhere; TELL: how long each finding stands; REST: how long the visitor is offered the third answer, two drops on a ridge. */
/** Before the rain falls again the valleys fill, in SMOOTH seconds, until the hills are as smooth as at the start. Then the whole storm falls, in SEEN seconds where the chip can do it. */
export const SMOOTH = 1.75, SEEN = 14;
export const FOUND = 25.6, AGAIN = 114, REST = 12;
/** The eye beside a ridge, at a place in the scene. */
export const ridgeShot = p => [30, [p[0] + .028, p[1] + .147, p[2] - .243], p, 3.0];
