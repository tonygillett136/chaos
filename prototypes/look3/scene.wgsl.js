// Made by build.mjs from prototypes/look_fast; the constants TOP, LOW, MSTEP and NS come from look.js
export default `@group(0)@binding(5)var hm:texture_2d<f32>;@group(0)@binding(6)var kt:texture_2d<f32>;
fn ht(p:vec2f)->f32{return textureSampleLevel(hm,s,uv(p),0.).r;}
fn lamp()->vec3f{let e=u.lamp.x;let a=u.lamp.y;return vec3f(cos(e)*cos(a),sin(e),cos(e)*sin(a));}
const BR=.15;const PIV=7.;
fn bob(i:i32)->vec4f{return select(u.b1,u.b0,i==0);}
fn sph(o:vec3f,d:vec3f,c:vec3f,r:f32)->f32{let q=o-c;let b=dot(q,d);let k=b*b-dot(q,q)+r*r;if(k<0.){return 1e9;}let h=-b-sqrt(k);return select(1e9,h,h>0.);}
fn march(o:vec3f,d:vec3f,n:i32)->f32{if(d.y>=-.002){return 1e9;}let t0=max((TOP-o.y)/d.y,0.);let t1=min((LOW-o.y)/d.y,t0+9.);var a=t0;let st=(t1-t0)/f32(n);var ga=1e9;
 for(var i=0;i<n;i++){let b=a+st;let p=o+d*b;let gb=p.y-ht(p.xz);if(gb<0.){var lo=a;var hi=b;var gl=ga;if(i==0){let q=o+d*a;gl=q.y-ht(q.xz);}var gh=gb;
  for(var j=0;j<5;j++){let m=mix(lo,hi,clamp(gl/(gl-gh),.04,.96));let r=o+d*m;let g=r.y-ht(r.xz);if(abs(g)<1e-5){return m;}if(g<0.){hi=m;gh=g;gl*=.6;}else{lo=m;gl=g;gh*=.6;}}return mix(lo,hi,clamp(gl/(gl-gh),0.,1.));}a=b;ga=gb;}return -o.y/d.y;}
fn seg(p:vec3f,l:vec3f,a:vec3f,b:vec3f)->vec2f{ // closest approach of ray p+l*s to segment ab: distance, s
 let e=b-a;let w=p-a;let be=dot(l,e);let ee=dot(e,e);let q=ee-be*be;let tt=clamp((dot(w,e)-dot(w,l)*be)/max(q,1e-6),0.,1.);let c=a+e*tt;let sL=max(dot(c-p,l),0.);return vec2f(length(p+l*sL-c),sL);}
fn landed(id:vec2f,p:vec2f,r:f32,vis:f32)->f32{ // spacing 16, 8, 4, 2, 1: sparse grains first, as in 1991. Never quite full: bare sand always shows.
 let i=vec2i(id)+vec2i(100000);let m=i.x|i.y;var lv=4.;if(m%16==0){lv=0.;}else if(m%8==0){lv=1.;}else if(m%4==0){lv=2.;}else if(m%2==0){lv=3.;}
 let k=select((1.+3.*r)*pow(4.,lv-1.)/256.,r/256.,lv<.5);let f=laid(p);let own=textureLoad(kt,clamp(vec2i(id)+vec2i(i32(N)/2),vec2i(0),vec2i(i32(N)-1)),0).r;return max(mix(f,select(0.,1.,k<f),vis),own*vis);}
fn shade(p:vec3f,px:f32)->vec3f{let l=lamp();let lod=clamp(log2(px/(2.*H/N)),0.,5.);let e=max(.0045,px);
 let E=max(.022,px*2.);let hx=(relief(p.xz+vec2f(E,0),lod)-relief(p.xz-vec2f(E,0),lod))*e/E+furrow(p.xz+vec2f(e,0))-furrow(p.xz-vec2f(e,0));
 let hz=(relief(p.xz+vec2f(0,E),lod)-relief(p.xz-vec2f(0,E),lod))*e/E+furrow(p.xz+vec2f(0,e))-furrow(p.xz-vec2f(0,e));var n=normalize(vec3f(-hx/(2.*e),1.,-hz/(2.*e)));
 let G=.0055;let q=p.xz/G;let b=floor(q);var bd=9.;var b2=9.;var id=vec2f(0);for(var y=-1;y<=1;y++){for(var x=-1;x<=1;x++){let c=b+vec2f(f32(x),f32(y));let r=c+.5+(hs(c)-.5)*.86-q;let dd=dot(r,r);if(dd<bd){b2=bd;bd=dd;id=c;}else if(dd<b2){b2=dd;}}}
 let r=hs(id+vec2f(7000.,300.));let r2=hs(id+vec2f(91.,5000.));let vis=clamp(G/px*.95-1.05,0.,1.);
 let gc=(id+.5+(hs(id)-.5)*.86)*G;let off=p.xz-gc;n=normalize(n+(vec3f(r.x-.5,0.,r.y-.5)*.55+vec3f(off.x,0.,off.y)/G*.75)*vis);
 var alb=mix(textureSampleLevel(t,s,uv(p.xz),lod).rgb,textureLoad(t,clamp(vec2i(id)+vec2i(i32(N)/2),vec2i(0),vec2i(i32(N)-1)),0).rgb,vis);{var m=MG;var b=0;for(var i=1;i<3;i++){if(distance(p.xz,m[i])<distance(p.xz,m[b])){b=i;}}alb=mix(u.pig[b].rgb*1.1,alb,u.tgt.w);}
 let raise=landed(id,mix(p.xz,gc,vis),r2.x,vis);alb=mix(u.pig[3].rgb*.92,alb,raise);
 alb*=1.+(r2.y-.5)*.34*vis;alb*=mix(1.,smoothstep(0.,.34,sqrt(b2)-sqrt(bd))*.45+.62,vis);
 let sun=max(dot(n,l),0.);var vv=1.;if(sun>0.){let j=(r.y-.5)*1.;for(var i=1;i<=NS;i++){let k=(f32(i)+j)/f32(NS);let s1=1.1*k*k;let w=p+l*(s1+.012);let hh=ht(w.xz)-w.y;vv=min(vv,1.-smoothstep(-.03*s1-.002,.03*s1+.002,hh));if(vv<.01){break;}}}
 var ao=1.;for(var i=0;i<2;i++){let bb=bob(i);if(bb.w<=0.){continue;}let c=bb.xyz;let o=p-c;let k=dot(o,l);let dd=sqrt(max(dot(o,o)-k*k,0.));let pen=.012+.045*max(-k,0.);if(k<0.){vv*=mix(1.,smoothstep(BR-pen,BR+pen,dd),bb.w);}
  let tip=vec3f(c.x,ht(c.xz),c.z);let sg=seg(p,l,tip,c);let wd=.004+.016*clamp((sg.x*0.+length(p+l*sg.y-tip))/.3,0.,1.);let pn=.004+.03*sg.y;vv*=mix(1.,smoothstep(max(wd-pn,0.),wd+pn,sg.x),bb.w*wd/(wd+pn));
  ao*=1.-.55*bb.w*exp(-dot(o,o)/(BR*BR*3.2));}
 let cav=clamp(.92+(relief(p.xz,0.)-relief(p.xz,5.))*7.,.45,1.12);
 let hv=normalize(l+normalize(u.cam.xyz-p));let gl=pow(max(dot(n,hv),0.),70.)*step(.9,r.x)*vis;
 let fo=mix(1.,1.35*exp(-dot(p.xz-vec2f(-.2,.1),p.xz-vec2f(-.2,.1))/9.),u.lamp.z);
 return alb*(vec3f(1.,.87,.68)*4.9*fo*sun*vv+vec3f(.56,.68,.95)*u.lamp.w*ao*cav*(.55+.45*n.y)+vec3f(.9,.6,.38)*.10)+vec3f(1.,.9,.72)*gl*vv*1.6*fo;}
fn env(d:vec3f)->vec3f{let k=dot(d,lamp());var c=mix(vec3f(.34,.29,.24),vec3f(.07,.09,.14),clamp(d.y*1.3,0.,1.));c+=vec3f(1.,.84,.62)*(smoothstep(.95,.985,k)*9.+pow(max(k,0.),8.)*.35);let w=normalize(vec3f(-.7,.55,-.5));c+=vec3f(.6,.75,1.)*smoothstep(.86,.9,dot(d,w))*.9;return c;}
struct V{@builtin(position)p:vec4f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{return V(vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,0,1));}
struct O{@location(0)c:vec4f};
@fragment fn fs(v:V)->O{let R=u.view.xy;let xy=vec2f(v.p.x-.5*R.x+u.view.z,.5*R.y-v.p.y+u.view.w)/(.5*R.y);let o=u.cam.xyz;let f=normalize(u.tgt.xyz-o);let r=normalize(cross(vec3f(0,1,0),f));let up=cross(f,r);let d=normalize(f*u.cam.w+r*xy.x+up*xy.y);
 let pxa=1./(.5*R.y*u.cam.w);var best=1e9;var hit=-1;for(var i=0;i<2;i++){let b=bob(i);if(b.w<=.02){continue;}let h=sph(o,d,b.xyz,BR*b.w);if(h<best){best=h;hit=i;}}
 let g=march(o,d,MSTEP);var c:vec3f;var z=g;
 if(hit>=0&&best<g){let bb=bob(hit);let p=o+d*best;let n=normalize(p-bb.xyz);let rd=reflect(d,n);let fr=pow(1.-max(dot(-d,n),0.),5.);var tint=select(vec3f(1.,.76,.5),vec3f(.80,.83,.88),hit==0);
  var rc:vec3f;let oth=bob(1-hit);let so=select(1e9,sph(p,rd,oth.xyz,BR),oth.w>.5);
  if(so<1e8&&length(oth.xyz-bb.xyz)>BR){let n2=normalize(p+rd*so-oth.xyz);rc=env(reflect(rd,n2))*select(vec3f(.80,.83,.88),vec3f(1.,.76,.5),hit==0);}
  else if(rd.y<-.03){let m=march(p,rd,22);rc=shade(p+rd*m,max(m*.02,.004));}else{rc=env(rd);}
  c=rc*mix(tint,vec3f(1),fr)*(.82+.18*fr);z=best;}
 else{c=shade(o+d*g,g*pxa);}
 // thread and stylus, drawn analytically with coverage
 for(var i=0;i<2;i++){let b=bob(i);if(b.w<.5){continue;}let piv=vec3f(0,PIV,0);let up1=normalize(piv-b.xyz);let a=b.xyz+up1*BR;let q=seg(o,d,a,piv);if(q.y<z){let w=.0045;let cv=clamp((w-q.x)/(q.y*pxa)+.5,0.,1.);c=mix(c,vec3f(.05,.045,.04),cv);}
  let tip=vec3f(b.x,ht(b.xz)-.03,b.z);let s2=seg(o,d,tip,b.xyz-vec3f(0,BR*.96,0));if(s2.y<z+.02){let k=clamp((o+d*s2.y).y-tip.y,0.,.4)/.3;let w=.003+.016*k;let cv=clamp((w-s2.x)/(s2.y*pxa)+.5,0.,1.);let sd=select(vec3f(.5,.33,.13),vec3f(.34,.35,.38),i==0);c=mix(c,sd*(1.4-1.1*s2.x/w),cv);}}
 return O(vec4f(min(c,vec3f(30.)),z));}`;
