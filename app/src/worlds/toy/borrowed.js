// Pieces copied from elsewhere, with where each came from. Copied, not imported, so that no world can break another.
//   store.js (beside this file)  worlds/shared/store.js, whole and unchanged
//   GRAIN, JITTER                app/src/picture/bed.js
//   HASH, TONE, FULLSCREEN       app/src/picture/wgsl/common.js
//   VIEW                         viewOf in app/src/picture/wgsl/scene.js
//   toLinear, the pigments       app/src/picture/pigments.js
export const GRAIN=.0055,JITTER='.86';
export const HASH=/* wgsl */`
fn h2(p: vec2u) -> vec2f {
  var v = p * vec2u(1664525u, 1013904223u) + vec2u(1013904223u, 1664525u);
  v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u));
  v.x += v.y * 1664525u; v.y += v.x * 1664525u; v ^= (v >> vec2u(16u));
  return vec2f(v) / 4294967295.;
}
fn hs(p: vec2f) -> vec2f { return h2(vec2u(vec2i(p) + vec2i(100000))); }
`;
export const TONE=/* wgsl */`
fn tone(x: vec3f) -> vec3f { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), vec3f(0), vec3f(1)); }
fn lightAt(q: vec2f) -> f32 { return u.tune.x * (1. - .30 * pow(length((q - vec2f(.42, .45)) * vec2f(1.1, 1.)), 2.2)); }
`;
export const FULLSCREEN=/* wgsl */`
@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f { return vec4f(f32(i & 1u) * 4. - 1., f32(i >> 1u) * 4. - 1., 0, 1); }
`;
export const VIEW=/* wgsl */`
struct View { o: vec3f, f: vec3f, r: vec3f, up: vec3f, lens: f32 };
fn viewOf(cam: vec4f, tgt: vec4f) -> View { let f = normalize(tgt.xyz - cam.xyz); let r = normalize(cross(vec3f(0, 1, 0), f)); return View(cam.xyz, f, r, cross(f, r), cam.w); }
`;
export const PIGMENT={chalkgold:[.86,.075,86],vermilion:[.56,.155,35],ultramarine:[.42,.10,258],verdigris:[.659,.085,196],boneblack:[.22,.02,89.5],smalt:[.795,.083,259],ochre:[.734,.10,82.5],oxblood:[.371,.09,25.2],chalk:[.95,.011,109],plum:[.312,.116,311],malachite:[.602,.077,155.8],madder:[.488,.073,356.3],bare:[.57,.02,60]};
/** OKLCH to linear light. */
export function toLinear([L,C,h]){h*=Math.PI/180;const a=C*Math.cos(h),b=C*Math.sin(h);
 const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;
 return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(v=>Math.max(v,0))}
