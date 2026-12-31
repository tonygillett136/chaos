// The rule of model/excitable.js on the graphics chip, in 32 bits, in the order of model/excitable32.js. app/tests/toy/chip.mjs compares the numbers.
// Each cell carries more that the rule never reads. In `cells`: z, the pigment that the last ripple brought, and w, the height of the sand.
// In `drift`: x and y, how far the sand here has been carried, in grains; z, the height that waking has called for; w, how deep a finger has pressed.
import{shader,layout,group}from'./gpu.js';
import{at}from'./model/excitable.js';
const HEAD=/* wgsl */`
struct R { w: i32, h: i32, wrap: i32, r: i32, b: f32, g: f32, ia: f32, q: f32, c6: f32, k: f32, dt: f32, slump: f32, lift: f32, carry: f32, steep: f32, mode: f32, from_: vec2f, to: vec2f, width: f32, deep: f32, pad2: vec2f };
@group(0) @binding(0) var<uniform> R0: R;
fn fold(i: i32, n: i32) -> i32 { if (R0.wrap == 1) { return ((i % n) + n) % n; } if (i < 0) { return -1 - i; } if (i >= n) { return 2 * n - 1 - i; } return i; }
`;
/** How the sand answers the rule. slump: how fast it settles, a step. lift: how fast it can be heaped, a step; a ripple goes a cell in about ten steps, so this
 *  sets the slope of its face. carry: how many grains forward a ripple takes the sand it lifts. steep: the most one cell can stand above the next. */
export const SAND=Object.freeze({slump:.0125,lift:.0155,carry:13,steep:.15});
const STEP=HEAD+/* wgsl */`

@group(0) @binding(1) var<storage, read> now: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> next: array<vec4f>;
@group(0) @binding(3) var<storage, read> crowd: array<f32>;
@group(0) @binding(4) var<storage, read> was: array<vec4f>;
@group(0) @binding(5) var<storage, read_write> will: array<vec4f>;
@group(0) @binding(6) var<storage, read> given: array<vec4f>; // mode 1: the rule is run elsewhere (the whole-number rules), and x is the height it asks for here
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  let x = i32(id.x); let y = i32(id.y); if (x >= R0.w || y >= R0.h) { return; }
  let l = fold(x - 1, R0.w); let m = fold(x + 1, R0.w); let U = fold(y - 1, R0.h) * R0.w; let D = fold(y + 1, R0.h) * R0.w; let o = y * R0.w;
  let c = now[o + x]; let p = c.x; let w = c.y;
  let W = now[o + l]; let E = now[o + m]; let N = now[U + x]; let S = now[D + x]; let a = now[U + l]; let b = now[U + m]; let d = now[D + l]; let e = now[D + m];
  let th = ((w + R0.b) + R0.g * crowd[o + x]) * R0.ia;
  let n4 = (W.x + E.x) + (N.x + S.x); let n8 = (a.x + b.x) + (d.x + e.x);
  let told = R0.mode > .5; let z = select(clamp((p + ((R0.q * p) * (1. - p)) * (p - th)) + R0.c6 * ((4. * n4 + n8) - 20. * p), 0., 1.), given[o + x].x, told);
  // a cell that wakes takes the pigment of whichever neighbour woke it
  var ink = c.z; if (p <= .5 && z > .5) { var best = -1.; for (var i = 0; i < 8; i++) { var q = W; switch i { case 1 { q = E; } case 2 { q = N; } case 3 { q = S; } case 4 { q = a; } case 5 { q = b; } case 6 { q = d; } case 7 { q = e; } default {} } if (q.x > best) { best = q.x; ink = q.z; } } }
  // waking calls for sand; the sand is heaped as fast as it can be, carries its grains toward where it is lower, and then settles. Too steep, it slides
  let t = was[o + x]; let keep = 1. - R0.slump; let call = select(t.z * keep + max(z - p, 0.) * (1.08 - t.z), z, told);
  let old = select(c.w * keep, c.w, told); var sand = old + clamp(call - old, select(0., -R0.lift, told), R0.lift); var fall = vec2f(0.);
  for (var i = 0; i < 8; i++) { var q = W; var way = vec2f(-1., 0.); switch i { case 1 { q = E; way = vec2f(1., 0.); } case 2 { q = N; way = vec2f(0., -1.); } case 3 { q = S; way = vec2f(0., 1.); } case 4 { q = a; way = vec2f(-.7071, -.7071); } case 5 { q = b; way = vec2f(.7071, -.7071); } case 6 { q = d; way = vec2f(-.7071, .7071); } case 7 { q = e; way = vec2f(.7071, .7071); } default {} }
    let far = select(1.41421, 1., i < 4); let up = q.w - c.w; fall -= way * up / far; sand += sign(up) * max(abs(up) - R0.steep * far, 0.) * .14 / far; }
  let gain = max(sand - old, 0.); let near = (was[o + l] + was[o + m] + was[U + x] + was[D + x]) * .25; let mark = mix(t.w, near.w, .06);
  will[o + x] = vec4f(mix(t.xy, near.xy, .05) * keep + R0.carry * gain * fall / (length(fall) + .04), call, mark * .9975 * (1. - min(1., gain * 3.)));
  next[o + x] = vec4f(z, select(w + R0.dt * (p - w), 0., told), ink, sand);
}`;
const BOX=(across,first)=>HEAD+/* wgsl */`
@group(0) @binding(1) var<storage, read> cells: array<vec4f>;
@group(0) @binding(2) var<storage, read> from_: array<f32>;
@group(0) @binding(3) var<storage, read_write> to: array<f32>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  let x = i32(id.x); let y = i32(id.y); if (x >= R0.w || y >= R0.h) { return; } var s = 0.;
  for (var j = -R0.r; j <= R0.r; j++) { let i = ${across?'y * R0.w + fold(x + j, R0.w)':'fold(y + j, R0.h) * R0.w + x'}; s += ${first?'cells[i].x':'from_[i]'}; }
  to[y * R0.w + x] = s * R0.k;
}`;
// A finger pressed along a line; the trough is rounded, as a finger leaves it. The rule sees what model/excitable.js does in cut(): cells under it are put to rest. The sand is pushed aside.
const PRESS=HEAD+/* wgsl */`
@group(0) @binding(1) var<storage, read_write> cells: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> drift: array<vec4f>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (i32(id.x) >= R0.w || i32(id.y) >= R0.h) { return; } let k = i32(id.y) * R0.w + i32(id.x); let p = vec2f(id.xy) - R0.from_; let v = R0.to - R0.from_; let l = dot(v, v);
  var t = 0.; if (l > 0.) { t = clamp(dot(p, v) / l, 0., 1.); } let q = p - t * v; let d = length(q); if (d > R0.width * 1.5 + 7.) { return; }
  var c = cells[k]; var s = drift[k]; if (dot(q, q) < R0.width * R0.width * .25) { c.x = 0.; c.y = 0.; }
  let left = smoothstep(R0.width * .1, R0.width * .5 + 6.5, d); c.w *= left; s.z *= left; let e = d / (R0.width * .62 + 2.4); s.w = max(s.w, R0.deep * exp(-e * e)); cells[k] = c; drift[k] = s;
}`;
// The whole bed pressed at once: the sand jumps by as much as the press gives, some of it higher than the rest, and falls back by itself.
const SHAKE=HEAD+/* wgsl */`
@group(0) @binding(1) var<storage, read_write> cells: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> drift: array<vec4f>;
fn die(k: u32) -> f32 { var h = k * 747796405u + 2891336453u; h = ((h >> ((h >> 28u) + 4u)) ^ h) * 277803737u; return f32((h >> 22u) ^ h) / 4294967295.; }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (i32(id.x) >= R0.w || i32(id.y) >= R0.h) { return; } let k = i32(id.y) * R0.w + i32(id.x); let r = die(id.x * 7919u + id.y * 104729u);
  var c = cells[k]; var s = drift[k]; let up = R0.deep * mix(.05, .55, r * r); c.w += up; s.z = max(s.z, c.w); let a = die(id.x * 31337u + id.y * 1299709u) * 6.2832; s.x += cos(a) * up * 9.; s.y += sin(a) * up * 9.; cells[k] = c; drift[k] = s;
}`;
// The rule's two numbers put right from the model, and here and there a pigment (z, or -1 to leave it). The sand stays as it lies.
const MEND=HEAD+/* wgsl */`
@group(0) @binding(1) var<storage, read_write> cells: array<vec4f>;
@group(0) @binding(2) var<storage, read> given: array<vec4f>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (i32(id.x) >= R0.w || i32(id.y) >= R0.h) { return; } let k = i32(id.y) * R0.w + i32(id.x); let g = given[k]; let c = cells[k]; cells[k] = vec4f(g.xy, select(c.z, g.z, g.z >= 0.), select(c.w, max(c.w, g.w), g.w >= 0.));
}`;
// The bed as it is being shown, set aside: what stands now, mixed with what was set aside before if that was still going. The picture then goes from it to whatever the bed becomes, sand sinking here and growing there.
const HOLD=HEAD+/* wgsl */`
@group(0) @binding(1) var<storage, read> cells: array<vec4f>; @group(0) @binding(2) var<storage, read> drift: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> old: array<vec4f>; @group(0) @binding(4) var<storage, read_write> way: array<vec4f>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (i32(id.x) >= R0.w || i32(id.y) >= R0.h) { return; } let k = i32(id.y) * R0.w + i32(id.x); let c = cells[k]; let o = old[k]; let m = R0.deep;
  old[k] = vec4f(c.xy, select(o.z, c.z, m > .5), mix(o.w, c.w, m)); way[k] = mix(way[k], drift[k], m);
}`;
/** The rule's layouts, and one function for each pipeline that builds it: as in picture.js. */
export function works(device){const C=GPUShaderStage.COMPUTE;
 const Ls=layout(device,C,['uniform','read','write','read','read','write','read']),Lm=layout(device,C,['uniform','write','read']),Lp=layout(device,C,['uniform','write','write']),Lb=layout(device,C,['uniform','read','read','write']),Lh=layout(device,C,['uniform','read','read','write','write']);
 const pipe=async(name,L,code)=>device.createComputePipelineAsync({layout:device.createPipelineLayout({bindGroupLayouts:[L]}),compute:{module:await shader(device,name,code),entryPoint:'main'}});
 return{Ls,Lm,Lp,Lb,Lh,build:[()=>pipe('step',Ls,STEP),()=>pipe('box 1',Lb,BOX(true,true)),()=>pipe('box across',Lb,BOX(true,false)),()=>pipe('box down',Lb,BOX(false,false)),()=>pipe('press',Lp,PRESS),()=>pipe('mend',Lm,MEND),()=>pipe('hold',Lh,HOLD),()=>pipe('shake',Lp,SHAKE)]}}
export async function createSim(device,{W,H,wrap=true}){
 const U=GPUBufferUsage,n=W*H,buf=(size,usage=U.STORAGE|U.COPY_DST|U.COPY_SRC)=>device.createBuffer({size,usage}),cells=[buf(n*16),buf(n*16)],sum=[buf(n*4),buf(n*4)],drift=[buf(n*16),buf(n*16)],given=buf(n*16),old=[buf(n*16),buf(n*16)],num=buf(96,U.UNIFORM|U.COPY_DST),each=[];
 const{Ls,Lm,Lp,Lb,Lh,build}=works(device),[step,first,across,down,press,mender,holder,shaker]=await Promise.all(build.map(f=>f()));
 const gs=[0,1].map(i=>group(device,Ls,[num,cells[i],cells[1-i],sum[0],drift[i],drift[1-i],given])),gm=cells.map(c=>group(device,Lm,[num,c,given])),gp=(i,b)=>group(device,Lp,[b,cells[i],drift[i]]),gb=[0,1].map(i=>[0,1].map(j=>group(device,Lb,[num,cells[i],sum[1-j],sum[j]])));let at0=0,minds=false,held=new ArrayBuffer(96);new Int32Array(held).set([W,H,wrap?1:0,1]);
 return{W,H,wrap,cells,drift,old,get now(){return cells[at0]},get turn(){return at0},
  /** a field of the model, with a pigment and a height for each cell (or none) */
  put(f,ink=null,sand=null){const d=new Float32Array(n*4);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=at(f,x,y),k=y*W+x;d[k*4]=f.u[i];d[k*4+1]=f.v[i];d[k*4+2]=ink?ink[k]:0;d[k*4+3]=sand?sand[k]:f.u[i]}const e=new Float32Array(n*4);for(let k=0;k<n;k++)e[k*4+2]=d[k*4+3];device.queue.writeBuffer(cells[at0],0,d);device.queue.writeBuffer(drift[at0],0,e)},
  rule({a=.75,b=.06,e=.02,g=0,r=1},sand={},mode=0){minds=g!==0&&!mode;const S={...SAND,...(mode?{carry:4}:minds?{slump:.0035}:{}),...sand},d=held=new ArrayBuffer(96),i=new Int32Array(d),f=new Float32Array(d),F=Math.fround,dt=F(.02);i.set([W,H,wrap?1:0,r]);f.set([b,g,F(1/F(a)),F(dt/F(e)),F(F(dt*4)/6),F(1/(2*r+1)),dt,S.slump,S.lift,S.carry,S.steep,mode],4);device.queue.writeBuffer(num,0,d);if(!minds)device.queue.writeBuffer(sum[0],0,new Float32Array(n))},
  steps(enc,k){const p=enc.beginComputePass(),go=(pl,g)=>{p.setPipeline(pl);p.setBindGroup(0,g);p.dispatchWorkgroups(Math.ceil(W/8),Math.ceil(H/8))};
   for(let t=0;t<k;t++){if(minds){go(first,gb[at0][1]);go(across,gb[at0][0]);go(across,gb[at0][1]);go(down,gb[at0][0]);go(down,gb[at0][1]);go(down,gb[at0][0])}go(step,gs[at0]);at0=1-at0}p.end()},
  /** four numbers for each cell for `mend`, or for mode 1 to follow */
  give(d){device.queue.writeBuffer(given,0,d)},
  mend(enc){const p=enc.beginComputePass();p.setPipeline(mender);p.setBindGroup(0,gm[at0]);p.dispatchWorkgroups(Math.ceil(W/8),Math.ceil(H/8));p.end()},
  /** the whole bed set aside on the chip, sand and all; and back */
  keep(){const b=buf(n*32,U.COPY_DST|U.COPY_SRC),e=device.createCommandEncoder();e.copyBufferToBuffer(cells[at0],0,b,0,n*16);e.copyBufferToBuffer(drift[at0],0,b,n*16,n*16);device.queue.submit([e.finish()]);return b},
  back(b){const e=device.createCommandEncoder();e.copyBufferToBuffer(b,0,cells[at0],0,n*16);e.copyBufferToBuffer(b,n*16,drift[at0],0,n*16);device.queue.submit([e.finish()])},
  /** what is shown now, set aside; k: how far the last such change has come, 1 if it is over */
  hold(enc,k){const d=held.slice(0);new Float32Array(d)[21]=k;const b=buf(96,U.UNIFORM|U.COPY_DST);each.push(b);if(each.length>64)each.shift().destroy();device.queue.writeBuffer(b,0,d);const p=enc.beginComputePass();p.setPipeline(holder);p.setBindGroup(0,group(device,Lh,[b,cells[at0],drift[at0],...old]));p.dispatchWorkgroups(Math.ceil(W/8),Math.ceil(H/8));p.end()},
  /** a kept bed read back: four numbers for each cell */
  async readKept(b){const r=buf(n*16,U.MAP_READ|U.COPY_DST),e=device.createCommandEncoder();e.copyBufferToBuffer(b,0,r,0,n*16);device.queue.submit([e.finish()]);try{await r.mapAsync(1);return new Float32Array(r.getMappedRange().slice(0))}finally{r.destroy()}},
  /** a finger from [x0,y0] to [x1,y1], in cells. Each press has its own small block of numbers, so that several can go into one encoder. */
  press(enc,x0,y0,x1,y1,width,deep=1){const d=held.slice(0);new Float32Array(d).set([x0,y0,x1,y1,width,deep],16);const b=buf(96,U.UNIFORM|U.COPY_DST);each.push(b);if(each.length>64)each.shift().destroy();device.queue.writeBuffer(b,0,d);const p=enc.beginComputePass();p.setPipeline(press);p.setBindGroup(0,gp(at0,b));p.dispatchWorkgroups(Math.ceil(W/8),Math.ceil(H/8));p.end()},
  /** the whole bed at once, by strength s */
  shake(enc,s){const d=held.slice(0);new Float32Array(d)[21]=s;const b=buf(96,U.UNIFORM|U.COPY_DST);each.push(b);if(each.length>64)each.shift().destroy();device.queue.writeBuffer(b,0,d);const p=enc.beginComputePass();p.setPipeline(shaker);p.setBindGroup(0,gp(at0,b));p.dispatchWorkgroups(Math.ceil(W/8),Math.ceil(H/8));p.end()},
  /** four numbers for each cell, row by row */
  async read(which=cells){const r=buf(n*16,U.MAP_READ|U.COPY_DST),e=device.createCommandEncoder();e.copyBufferToBuffer(which[at0],0,r,0,n*16);device.queue.submit([e.finish()]);try{await r.mapAsync(1);return new Float32Array(r.getMappedRange().slice(0))}finally{r.destroy()}},
  free(){for(const b of[given,...old,...cells,...drift,...sum,...each,num])b.destroy()}};
}
