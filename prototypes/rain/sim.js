// Rain on sand. Model (own code; ideas from the published literature, see PROVENANCE.md):
//  water  depth h, flux q across each cell edge: local-inertial shallow water with quadratic friction
//  sand   ground b = b0 + d, load s carried by the water. Load relaxes to a capacity ~ |q|^1.5 * slope (stream power); excess settles
//  slump  ground steeper than the angle of rest slides to its lower neighbour
// Conserved: every transfer is computed as one number per edge, taken from one cell and given to the other. Edge ring = drain, which only collects.
// cell = (d, h, s, ledger) where ledger is rain in minus water dried. So sum(d + s) = 0 and sum(h) = sum(ledger), ring included.
export const PAR = { g: 3, fric: .0016, rain: 2.5e-6, dry: 2e-5, cap: 500, rate: .004, rest: .75, slip: .12, crit: 2e-6, out: .004, creep: .3, base: 4 };
export const wgsl = N => `
struct S{ rain:vec4f, touch:vec4f, a:vec4f, b:vec4f, c:vec4f }; // rain: rate, dry, dx, seed ; touch: x,y (cells), radius, rate ; a: g,fric,cap,rate ; b: rest*dx, slip, crit, out
const N=${N}; const LAST=${N - 1};
@group(0)@binding(0)var<uniform>u:S; @group(0)@binding(1)var<storage,read>b0:array<f32>; @group(0)@binding(2)var<storage,read>A:array<vec4f>;
@group(0)@binding(3)var<storage,read_write>F:array<vec2f>; @group(0)@binding(4)var<storage,read_write>B:array<vec4f>;
fn ring(p:vec2i)->bool{return p.x==0||p.y==0||p.x==LAST||p.y==LAST;}
fn id(p:vec2i)->i32{return p.y*N+p.x;}
fn flux(q0:f32,i:i32,j:i32,ri:bool,rj:bool)->f32{ // volume moved i -> j this step
 if(ri&&rj){return 0.;} let a=A[i]; let c=A[j]; let bi=b0[i]+a.x; let bj=b0[j]+c.x; var dn=(b0[i]-b0[j])+(a.x-c.x)+(a.y-c.y); var hf=max(bi+a.y,bj+c.y)-max(bi,bj);
 if(rj){dn=u.b.w;hf=a.y;} if(ri){dn=-u.b.w;hf=c.y;}
 if(hf<1e-6){return 0.;} let q=(q0+u.a.x*hf*dn)/(1.+u.a.y*abs(q0)/(hf*hf)); let lim=.24*select(c.y,a.y,q>0.); let r=clamp(q,-lim,lim); if((ri&&r>0.)||(rj&&r<0.)){return 0.;} return r;}
@compute @workgroup_size(8,8) fn pflux(@builtin(global_invocation_id) g:vec3u){ let p=vec2i(g.xy); let i=id(p); let f=F[i]; var r=vec2f(0.); let e=ring(p);
 if(p.x<LAST){r.x=flux(f.x,i,i+1,e,ring(p+vec2i(1,0)));} if(p.y<LAST){r.y=flux(f.y,i,i+N,e,ring(p+vec2i(0,1)));} F[i]=r; }
fn eta(i:i32)->f32{return b0[i]+A[i].x+A[i].y;}
fn load(q:f32,i:i32,j:i32)->f32{ let c=select(j,i,q>0.); return q*(A[c].z/max(A[c].y,1e-9)); }
fn slide(i:i32,j:i32)->f32{ let d=(b0[i]-b0[j])+(A[i].x-A[j].x); return u.b.y*sign(d)*max(abs(d)-u.b.x,0.)+u.c.x*min(A[i].y+A[j].y,.02)*d; } // second part: wet sand creeps, more under deeper water
@compute @workgroup_size(8,8) fn pcell(@builtin(global_invocation_id) g:vec3u){ let p=vec2i(g.xy); let i=id(p); var a=A[i]; let e=ring(p);
 let qr=select(0.,F[i].x,p.x<LAST); let qd=select(0.,F[i].y,p.y<LAST); var ql=0.; var qu=0.; if(p.x>0){ql=F[i-1].x;} if(p.y>0){qu=F[i-N].y;}
 var h=a.y+((ql-qr)+(qu-qd)); var ds=0.; var dd=0.;
 if(p.x<LAST){ds-=load(qr,i,i+1);} if(p.x>0){ds+=load(ql,i-1,i);} if(p.y<LAST){ds-=load(qd,i,i+N);} if(p.y>0){ds+=load(qu,i-N,i);}
 var s=a.z+ds; var led=a.w;
 if(!e){ var lo=1e9; let sf=b0[i]+a.x;
  if(p.x<LAST-1){dd-=slide(i,i+1);} if(p.x>1){dd+=slide(i-1,i);} if(p.y<LAST-1){dd-=slide(i,i+N);} if(p.y>1){dd+=slide(i-N,i);}
  let bl=b0[i-1]+A[i-1].x; let br=b0[i+1]+A[i+1].x; let bu=b0[i-N]+A[i-N].x; let bd=b0[i+N]+A[i+N].x;
  let W=i32(u.c.y); let p1=clamp(p-W,vec2i(1),vec2i(LAST-1)); let p2=clamp(p+W,vec2i(1),vec2i(LAST-1)); // slope over a wide baseline, or the bed breaks into steps
  let gx=(eta(id(vec2i(p1.x,p.y)))-eta(id(vec2i(p2.x,p.y))))/(f32(p2.x-p1.x)*u.rain.z); let gy=(eta(id(vec2i(p.x,p1.y)))-eta(id(vec2i(p.x,p2.y))))/(f32(p2.y-p1.y)*u.rain.z);
  let q=vec2f(ql+qr,qu+qd)*.5; let Q=length(q); let S=clamp(dot(q,vec2f(gx,gy))/max(Q,1e-9),0.,1.2);
  let cap=u.a.z*max(sqrt(Q)*Q*S-u.b.z*1e-3,0.)/max(Q/max(a.y,1e-5),.004); var x=(cap-s)*u.a.w;
  x=min(x,max(sf-min(min(bl,br),min(bu,bd)),0.)*.2+2e-7); // cannot dig much below the lowest neighbour
  if(x<0.){x=max(x,-s*u.a.w);} dd-=x; s+=x;
  let o=vec2f(p)-u.touch.xy; let rain=u.rain.x+u.touch.w*max(1.-dot(o,o)/(u.touch.z*u.touch.z),0.); let dry=min(u.rain.y*.05,h*.5)*select(0.,1.,u.rain.y>0.); let w=rain-dry; h+=w; led+=w; }
 a=vec4f(a.x+dd,max(h,0.),max(s,0.),led); B[i]=a; }`;
export const uni = (p, dx, t = [0, 0, 1, 0]) => new Float32Array([p.rain, p.dry, dx, 0, ...t, p.g, p.fric, p.cap, p.rate, p.rest * dx, p.slip, p.crit, p.out, p.creep, p.base, 0, 0]);
// fractal hills: gradient noise, warped, tilted towards the viewer. rough = octave gain
export function hills(N, seed = 5, rough = .47, amp = 1) { const T = new Float32Array(65536 * 2); let r = seed * 7919 + 1; for (let i = 0; i < 65536; i++) { r = (Math.imul(r, 1664525) + 1013904223) >>> 0; const a = r / 4294967296 * 6.2831853; T[2 * i] = Math.cos(a); T[2 * i + 1] = Math.sin(a); }
  const n = (x, y, o) => { const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, g = (i, j) => { const k = ((((X + i) & 255) + ((Y + j) & 255) * 256 + o * 7717) & 65535) * 2; return T[k] * (u - i) + T[k + 1] * (v - j); }, f = u * u * u * (u * (u * 6 - 15) + 10), h = v * v * v * (v * (v * 6 - 15) + 10); return (g(0, 0) * (1 - f) + g(1, 0) * f) * (1 - h) + (g(0, 1) * (1 - f) + g(1, 1) * f) * h; };
  const b = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const X = x / N * 6.4, Y = y / N * 6.4; let s = 0, a = 1, f = .55; const wx = n(X * .5 + 9, Y * .5, 11) * .8, wy = n(X * .5, Y * .5 + 5, 12) * .8; for (let o = 0; o < 9; o++) { s += a * n((X + wx) * f + 3.1 * o, (Y + wy) * f + 1.7 * o, o); a *= rough; f *= 2.03; } b[y * N + x] = amp * (.62 * s + .085 * Y); } return b; }
