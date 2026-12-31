// Run once to derive look.js's scene shader from the faster version (prototypes/look_fast), with its winning patches folded in. Output: scene.wgsl.js
import fs from 'fs';const src=fs.readFileSync('../look_fast/look.js','utf8');
const rep=(c,a,b)=>{if(c.split(a).length!=2)throw Error('patch: '+a.slice(0,70)+' '+c.split(a).length);return c.replace(a,()=>b)};
let c=src.match(/const SCENE=UN\+\/\*wgsl\*\/`([\s\S]*?)`;\n/)[1];
// from look_fast: m view march, p fill table, n 14 shadow samples, h baked height
const cut=(a,b,n)=>{const i=c.indexOf(a),j=c.indexOf(b,i);if(i<0||j<0)throw Error('cut '+a);c=c.slice(0,i)+n+c.slice(j)};
cut('@group(0)@binding(1)','fn lamp()',`@group(0)@binding(5)var hm:texture_2d<f32>;@group(0)@binding(6)var kt:texture_2d<f32>;
fn ht(p:vec2f)->f32{return textureSampleLevel(hm,s,uv(p),0.).r;}
`);
cut('fn march(','fn hs(',`fn march(o:vec3f,d:vec3f,n:i32)->f32{if(d.y>=-.002){return 1e9;}let t0=max((TOP-o.y)/d.y,0.);let t1=min((LOW-o.y)/d.y,t0+9.);var a=t0;let st=(t1-t0)/f32(n);var ga=1e9;
 for(var i=0;i<n;i++){let b=a+st;let p=o+d*b;let gb=p.y-ht(p.xz);if(gb<0.){var lo=a;var hi=b;var gl=ga;if(i==0){let q=o+d*a;gl=q.y-ht(q.xz);}var gh=gb;
  for(var j=0;j<5;j++){let m=mix(lo,hi,clamp(gl/(gl-gh),.04,.96));let r=o+d*m;let g=r.y-ht(r.xz);if(abs(g)<1e-5){return m;}if(g<0.){hi=m;gh=g;gl*=.6;}else{lo=m;gl=g;gh*=.6;}}return mix(lo,hi,clamp(gl/(gl-gh),0.,1.));}a=b;ga=gb;}return -o.y/d.y;}
`);
cut('fn hs(','fn seg(','');
cut('fn landed(','fn shade(',`fn landed(id:vec2f,p:vec2f,r:f32,vis:f32)->f32{ // spacing 16, 8, 4, 2, 1: sparse grains first, as in 1991. Never quite full: bare sand always shows.
 let i=vec2i(id)+vec2i(100000);let m=i.x|i.y;var lv=4.;if(m%16==0){lv=0.;}else if(m%8==0){lv=1.;}else if(m%4==0){lv=2.;}else if(m%2==0){lv=3.;}
 let k=select((1.+3.*r)*pow(4.,lv-1.)/256.,r/256.,lv<.5);let f=laid(p);let own=textureLoad(kt,clamp(vec2i(id)+vec2i(i32(N)/2),vec2i(0),vec2i(i32(N)-1)),0).r;return max(mix(f,select(0.,1.,k<f),vis),own*vis);}
`);
c=rep(c,'march(o,d,44)','march(o,d,MSTEP)');
c=rep(c,'i<=22;i++){let k=(f32(i)+j)/22.','i<=NS;i++){let k=(f32(i)+j)/f32(NS)');c=rep(c,'htl(w.xz,min(lod+k*2.,5.))','ht(w.xz)');
c=rep(c,'let j=(r.y-.5)*.6*vis;','let j=(r.y-.5)*1.;'); // steps staggered grain by grain, near or far: no beads at the shadow tips
// round 2: one ending per grain, never blended; lamp falls away from the centre; ambient from a uniform
c=rep(c,'var alb=textureSampleLevel(t,s,uv(mix(p.xz,gc,vis)),lod*(1.-vis)).rgb;','var alb=mix(textureSampleLevel(t,s,uv(p.xz),lod).rgb,textureLoad(t,clamp(vec2i(id)+vec2i(i32(N)/2),vec2i(0),vec2i(i32(N)-1)),0).rgb,vis);{var m=MG;var b=0;for(var i=1;i<3;i++){if(distance(p.xz,m[i])<distance(p.xz,m[b])){b=i;}}alb=mix(u.pig[b].rgb*1.1,alb,u.tgt.w);}');
c=c.replaceAll('vec3f(1.,.74,.36)','vec3f(1.,.76,.5)');
c=rep(c,'let raise=select(0.,1.,landed(id,gc,r2.x));','let raise=landed(id,mix(p.xz,gc,vis),r2.x,vis);');
c=rep(c,'return alb*(vec3f(1.,.87,.68)*4.9*sun*vv+vec3f(.56,.68,.95)*.62*','let fo=mix(1.,1.35*exp(-dot(p.xz-vec2f(-.2,.1),p.xz-vec2f(-.2,.1))/9.),u.lamp.z);\n return alb*(vec3f(1.,.87,.68)*4.9*fo*sun*vv+vec3f(.56,.68,.95)*u.lamp.w*');
c=rep(c,'*gl*vv*1.6;','*gl*vv*1.6*fo;');
c=c.replace('${GR}','.0055');if(c.includes('${'))throw Error('unfilled '+c.match(/\$\{[^}]*/));
fs.writeFileSync('scene.wgsl.js','// Made by build.mjs from prototypes/look_fast; the constants TOP, LOW, MSTEP and NS come from look.js\nexport default `'+c+'`;\n');console.log(c.length);
