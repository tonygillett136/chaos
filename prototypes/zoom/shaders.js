export const iterate = `
struct P { W:u32,H:u32,cap:u32,ref_:u32, K:u32,rows:u32,h:f32,r0:f32, span:f32,pxHat:f32,cHat:f32,dLim:f32, px:f32,a:f32,b:f32,c:f32 };
struct S { d:vec2f, D:vec2f, i:u32, n:u32, m:u32, live:u32 };
@group(0) @binding(0) var<storage,read_write> outp: array<vec2u>;
@group(0) @binding(1) var<storage,read> Z: array<vec2f>;
@group(0) @binding(2) var<storage,read> L: array<vec4f>;
@group(0) @binding(3) var<uniform> p: P;
@group(0) @binding(4) var<storage,read_write> slots: array<S>;
@group(0) @binding(5) var<storage,read_write> ctr: array<atomic<u32>,4>; // next pixel, pixels finished, steps (units of 1024 per slot), pixels at the cap
fn cm(a:vec2f,b:vec2f)->vec2f{ return vec2f(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x); }
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g:vec3u){
  var s=slots[g.x]; let total=p.W*p.H; var fin=0u; var capd=0u; var used=0u; var f=vec2f(0.); let size=vec2f(f32(p.W),f32(p.H)); let R=p.ref_; let cap=p.cap; let px=vec2f(p.px,0.);
  // live: 0 empty, 1 iterating, 2 finished (needs writing), 3 at orbit index 0 (start or rebase)
  if(s.live!=0u){ f=(vec2f(f32(s.i%p.W),f32(s.i/p.W))+.5-size*.5)/size.y; } var dc=f*p.span;
  for(var o=0u;o<p.K;o++){
    // Events are handled once every 8 steps. A lane may wait a few steps, but the whole SIMD group stops paying for rare branches on every step.
    if(s.live!=1u){
      if(s.live==2u){ let z=Z[s.m]+s.d; let zz=dot(z,z); fin++; s.live=0u;
        if(zz>1e4){ let lz=.5*log(zz); let mu=f32(s.n)+1.-log2(lz/4.605170186); let mx=max(max(abs(s.D.x),abs(s.D.y)),1e-30); let Dn=s.D/mx; let de=log2(2.*sqrt(zz)*lz)-log2(mx)-log2(length(Dn)); let u=cm(z,vec2f(Dn.x,-Dn.y));
          outp[s.i]=vec2u(bitcast<u32>(mu),pack2x16float(vec2f(clamp(de,-40.,40.),atan2(u.y,u.x)))); }
        else { outp[s.i]=vec2u(bitcast<u32>(-1.),pack2x16float(vec2f(-40.,0.))); capd++; } }
      if(s.live==0u){ let i=atomicAdd(&ctr[0],1u); if(i>=total){break;} // refill: keeps every lane busy and every pass the same length
        s.i=i; s.n=0u; s.m=0u; s.d=vec2f(0.); s.D=vec2f(0.); f=(vec2f(f32(i%p.W),f32(i/p.W))+.5-size*.5)/size.y; dc=f*p.span; }
      if(p.b>0.&&s.n==0u){ // shallow views: the big cardioid and disc are known exactly, so do not iterate them to the cap
        let c=Z[1]+dc; let x4=c.x-.25; let y2=c.y*c.y; let qq=x4*x4+y2; let x1=c.x+1.; if(qq*(qq+x4)<.25*y2||x1*x1+y2<.0625){ outp[s.i]=vec2u(bitcast<u32>(-1.),pack2x16float(vec2f(-40.,0.))); fin++; s.live=0u; continue; } }
      used++; s.live=1u; var jumped=false;
      if(p.rows>0u){ // which rung? Tiny values are squared in units of 2^e, ordinary ones in plain f32: neither covers the whole range alone. Max-norm, because length() squares and itself leaves f32 range
        let ch=f*p.cHat; let tiny=max(abs(s.d.x),abs(s.d.y))<3e-16; let dh=s.d*p.h; var d1=cm(s.d,s.d)+dc; var la=log2(max(max(abs(d1.x),abs(d1.y)),1e-37))+.5; if(tiny){ d1=cm(dh,dh)+ch; la=log2(max(max(abs(d1.x),abs(d1.y)),1e-9))+.5+p.a; }
        let q=u32(clamp(ceil((la-p.r0)*.25),0.,63.));
        if(q<p.rows){ let r=L[2u*q]; let t=L[2u*q+1u]; let M=u32(t.z); jumped=true; let P=select(t.xy,r.xy,tiny);
          let lin=select(cm(t.xy,s.d),cm(r.xy,dh)*p.h,tiny); s.D=2.*cm(lin,s.D)+(select(vec2f(0.),r.xy,tiny)+r.zw)*p.pxHat; s.d=cm(P,d1)+cm(r.zw,ch); s.m=M; s.n+=M; } }
      if(!jumped){ s.D=cm(2.*s.d,s.D)+px; s.d=cm(s.d,s.d)+dc; s.m=1u; s.n++; }
      let z=Z[s.m]+s.d; let zz=dot(z,z); if(zz>1e4||s.n>=cap){s.live=2u;} else if(s.m==R||zz<dot(s.d,s.d)){ s.d=z; s.m=0u; s.live=3u; } }
    for(var j=0u;j<8u;j++){ if(s.live!=1u){break;}
      let z2=2.*Z[s.m]; s.D=cm(z2+2.*s.d,s.D)+px; s.d=cm(z2+s.d,s.d)+dc; s.m++; s.n++; used++;
      let z=Z[s.m]+s.d; let zz=dot(z,z); if(zz>1e4||s.n>=cap){s.live=2u;} else if(s.m==R||zz<dot(s.d,s.d)){ s.d=z; s.m=0u; s.live=3u; } } }
  slots[g.x]=s; if(fin>0u){atomicAdd(&ctr[1],fin);} if(capd>0u){atomicAdd(&ctr[3],capd);} atomicAdd(&ctr[2],used/16u); }`;
const tri = `@vertex fn vs(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{ return vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,0.,1.); }`;
// Colour depends only on the pixel's own mathematics, never on which keyframe drew it. The distance estimate goes in alpha
// because its size in SCREEN pixels changes as we zoom: shading it here would make every hand-over pop.
export const resolve = tri + `
@group(0) @binding(0) var<storage,read> o: array<vec2u>;
@group(0) @binding(1) var<uniform> W: vec4u;
fn pal(t:f32)->vec3f{ let a=vec3f(.34,.30,.30)+vec3f(.33,.27,.26)*cos(6.2832*(t*vec3f(1.,1.,1.)+vec3f(.02,.14,.30))); return a*a; }
@fragment fn fs(@builtin(position) q:vec4f)->@location(0) vec4f{ let v=o[u32(q.y)*W.x+u32(q.x)]; let mu=bitcast<f32>(v.x); let e=unpack2x16float(v.y);
  if(mu<0.){return vec4f(0.,0.,0.,-20.);} let l=.62+.55*cos(e.y-2.2); return vec4f(pal(mu*.006)*l*1.5,clamp(e.x,-20.,20.)); }`;
export const mip = tri + `
@group(0) @binding(0) var t: texture_2d<f32>; @group(0) @binding(1) var s: sampler;
@fragment fn fs(@builtin(position) q:vec4f)->@location(0) vec4f{ let d=vec2f(textureDimensions(t)); return textureSampleLevel(t,s,q.xy*2./d,0.); }`;
export const compose = tri + `
struct C { zoom:vec4f, w:vec4f, layer:vec4f, res:vec4f }; // zoom[i] = keyframe span / camera span for the coarse, fine, finer keyframes
@group(0) @binding(0) var t: texture_2d_array<f32>; @group(0) @binding(1) var s: sampler; @group(0) @binding(2) var<uniform> c: C;
fn key(i:u32,p:vec2f)->vec4f{ let uv=p/c.zoom[i]+.5; let lod=log2(c.res.z/(c.zoom[i]*c.res.y)); var v=textureSampleLevel(t,s,uv,i32(c.layer[i]),max(lod,0.)); v.a-=lod; return v; } // alpha becomes log2 distance in screen pixels
fn feather(i:u32,p:vec2f)->f32{ let e=.5-abs(p/c.zoom[i]); return smoothstep(0.,.06,min(e.x,e.y)); }
@fragment fn fs(@builtin(position) q:vec4f)->@location(0) vec4f{ let p=q.xy/c.res.xy-.5; var v=key(0u,p);
  for(var i=1u;i<3u;i++){ let w=c.w[i]*feather(i,p); if(w>0.){ v=mix(v,key(i,p),w); } }
  var col=v.rgb*smoothstep(-2.5,2.5,v.a); col=col/(col+.55)*1.35; col=pow(max(col,vec3f(0.)),vec3f(1./2.2));
  let n=fract(sin(dot(q.xy,vec2f(12.9898,78.233)))*43758.5453); return vec4f(col+(n-.5)/255.,1.); }`;
