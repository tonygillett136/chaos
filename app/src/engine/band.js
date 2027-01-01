// While a hand moves the picture, patches of light and dark pass each place of the screen, and it flashes. So every dot's light comes into a narrow band around
// the picture's mean, its colour kept. The band is narrower than a tenth, which is the least change that counts as a flash; so nothing that passes can flash in light,
// however fast, slow or jerky the hand is. Small differences near the mean stay almost whole. Saturated red is counted apart, from a
// red share R / (R + G + B) of .8 on: no dot keeps more than .78 in the band, at the same light. A mean of such dots cannot have more either. Vermilion (.84) pales a little.
//
//   const band = createBand();
//   band.moved(px, now);              for each picture that a hand has moved: how far, in pixels of a page 1280 wide; now: any steady clock, in seconds
//   const { q, smear } = band.step(now);   once for every picture. q: how far the band is on, 0 to 1. smear: the same for a blur (blur.js: seconds = .2 * smear), if wanted
//   in the last pass, on the finished colour in linear light, AFTER the tone curve:   if (q > 0.) { c = inBand(c, mean, q); }
//
// THE MEAN is the mean luminance of the finished picture (after the tone curve, before the band). Take it while q is 0, a little smoothed from picture to picture, and
// do NOT take it again while q is above 0: it stands still from the start of a movement to its end. A mean that goes along with the picture wanders
// (from .10 to .15 and back in a pinch), takes the whole band with it, and the picture flashes again.
export const HALF = .048, RED = .78;
export const IN_BAND = /* wgsl */`
fn inBand(c: vec3f, mean: f32, q: f32) -> vec3f {
  let s = q * q * (3. - 2. * q); let see = vec3f(.2126, .7152, .0722); let y = dot(c, see);
  let to = mix(y, mean + ${HALF} * tanh((y - mean) / ${HALF}), s); var b = c * to / max(y, .004); b += vec3f(max(0., to - dot(b, see))); // black has no light to scale: what is missing comes as grey
  let top = max(b.r, max(b.g, b.b)); if (top > 1.) { b = mix(b, vec3f(to), (top - 1.) / (top - to)); } // brighter than the screen can: towards grey of the same light, just so far
  let all = b.r + b.g + b.b; let most = mix(1., ${RED}, s); let over = b.r - most * all; if (over <= 0.) { return b; }
  let g = dot(b, see); return mix(b, vec3f(g), clamp(over / max(b.r - g + most * (3. * g - all), 1e-5), 0., 1.)); // towards grey of the same light, just so far
}`;
const part = (v, [a, b]) => Math.max(0, Math.min(1, (v - a) / (b - a)));
/** calm: the speeds, in pixels a second, at which the band begins and is whole; quick: the same for the blur. Speed is the way gone in the last half second, to and fro counted in full.
 *  Both come within `come` seconds. The band stays `hold` seconds after the last quick moment, so that jerks do not make it come and go, then leaves within `go` seconds.
 *  Fine patterns need it sooner than wide ones: stripes 40 pixels apart flash three times a second at 120 pixels a second. band.calm may be set anew at any time. */
export function createBand({ calm = [150, 300], quick = [300, 600], come = .1, hold = .5, go = .5 } = {}) {
  let ways = [], q = 0, smear = 0, held = -1e9, last = null;
  const self = {
    calm, quick,
    moved(px, now) { if (px > 0) ways.push([now, px]); },
    step(now) {
      const dt = last === null ? 0 : Math.max(0, now - last); last = now; while (ways.length && now - ways[0][0] > .5) ways.shift();
      const rate = 2 * ways.reduce((a, w) => a + w[1], 0), b = part(rate, self.calm), s = part(rate, self.quick);
      if (b > 0 && b >= q - 1e-9) held = now; if (b > q) q = Math.min(b, q + dt / come); else if (now - held >= hold) q = Math.max(b, q - dt / go);
      smear = s > smear ? Math.min(s, smear + dt / come) : Math.max(s, smear - dt / go); return { q, smear, rate };
    },
    /** After a cut through darkness, or another picture: nothing is held. */
    forget() { ways = []; q = smear = 0; held = -1e9; },
  };
  return self;
}
