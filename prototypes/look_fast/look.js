// Look test for the Magnets and Pendulum world. Not the engine. Own code, starting from the board's still.
// ?shot=T jumps to T seconds of simulated time and holds. ?q=scale render scale. ?perf=1 reports GPU ms.
const Q=new URLSearchParams(location.search),F=(k,d)=>+(Q.get(k)??d);
const errs=[];window.R={errs};
const ad=await navigator.gpu?.requestAdapter({powerPreference:'high-performance'});
if(!ad){document.body.textContent='This look test needs WebGPU.';throw 0}
const HTS=ad.features.has('timestamp-query');
const dev=await ad.requestDevice({requiredFeatures:HTS?['timestamp-query']:[]});
dev.addEventListener('uncapturederror',e=>{errs.push(e.error.message);console.error(e.error.message)});
dev.lost.then(i=>errs.push('lost '+i.message));
const mod=async(l,code)=>{const m=dev.createShaderModule({label:l,code});const i=await m.getCompilationInfo();const b=i.messages.filter(x=>x.type=='error');if(b.length){errs.push(...b.map(x=>l+':'+x.lineNum+' '+x.message));console.error(errs.join('\n'));throw Error(errs.join('\n'))}return m};
const lch=(L,C,h)=>{h*=Math.PI/180;const a=C*Math.cos(h),b=C*Math.sin(h),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(v=>Math.max(v,0))};
// ---------- model: damped pendulum over three magnets (float64 on the CPU for the bobs)
const N=3072,H=5,GR=.0055,MAG=[[0,1],[-.8660254,-.5],[.8660254,-.5]];
const acc=(x,y,vx,vy)=>{let ax=-.5*x-.2*vx,ay=-.5*y-.2*vy;for(const[a,b]of MAG){const dx=a-x,dy=b-y,d=(dx*dx+dy*dy+.0625)**-1.5;ax+=dx*d;ay+=dy*d}return[ax,ay]};
const rk=(s,h)=>{const f=u=>[u[2],u[3],...acc(...u)],a=(k,c)=>s.map((v,j)=>v+c*k[j]),k1=f(s),k2=f(a(k1,h/2)),k3=f(a(k2,h/2)),k4=f(a(k3,h));return s.map((v,j)=>v+h/6*(k1[j]+2*k2[j]+2*k3[j]+k4[j]))};
const near=s=>MAG.reduce((b,m,i)=>{const d=Math.hypot(m[0]-s[0],m[1]-s[1]);return d<b[1]?[i,d]:b},[0,9])[0];
const V=(x,y)=>.25*(x*x+y*y)-MAG.reduce((a,[m,n])=>a+((x-m)**2+(y-n)**2+.0625)**-.5,0);
const PASS=(()=>{let lo=1e9;const best=(a,b)=>{let hi=-1e9;for(let i=0;i<=200;i++){const t=i/200,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,L=Math.hypot(b[0]-a[0],b[1]-a[1]);let m=1e9;for(let k=-60;k<=60;k++){const c=k/60;m=Math.min(m,V(x-(b[1]-a[1])/L*c,y+(b[0]-a[0])/L*c))}hi=Math.max(hi,m)}return hi};return best(MAG[0],MAG[1])})();
R.pass=PASS;const caught=s=>.5*(s[2]**2+s[3]**2)+V(s[0],s[1])<PASS-.01;
const fate=(x,y)=>{let s=[x,y,0,0];for(let i=0;i<1400;i++)s=rk(s,.02);return near(s)};
// ---------- uniforms
const U=new Float32Array(4*48),ub=dev.createBuffer({size:U.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});
// pigments: chalk-gold, vermilion earth, ultramarine, bare bed, brass, steel
const PIG=[lch(.83,.095,84),lch(.56,.165,34),lch(.38,.105,262),lch(.63,.02,72)];PIG.forEach((c,i)=>U.set(c,i*4));
const UN=/*wgsl*/`struct U{pig:array<vec4f,4>,view:vec4f,cam:vec4f,tgt:vec4f,lamp:vec4f,b0:vec4f,b1:vec4f,misc:vec4f,patches:array<vec4f,32>};@group(0)@binding(0)var<uniform>u:U;
fn h2(p:vec2u)->vec2f{var v=p*vec2u(1664525u,1013904223u)+vec2u(1013904223u,1664525u);v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=(v>>vec2u(16u));v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=(v>>vec2u(16u));return vec2f(v)/4294967295.;}
const H=${H}.;const N=${N}.;`;
const TB=GPUTextureUsage,tex=(w,h,f,u,m=1)=>dev.createTexture({size:[w,h],format:f,usage:u,mipLevelCount:m});
const MIPS=7,raw=tex(N,N,'rgba16float',TB.STORAGE_BINDING|TB.TEXTURE_BINDING),bed=tex(N,N,'rgba16float',TB.STORAGE_BINDING|TB.TEXTURE_BINDING,MIPS),groove=tex(2048,2048,'r16float',TB.RENDER_ATTACHMENT|TB.TEXTURE_BINDING);
const mMap=await mod('map',UN+`override Y0:u32=0u;@group(0)@binding(1)var o:texture_storage_2d<rgba16float,write>;
fn ac(p:vec2f,v:vec2f)->vec2f{var a=-.5*p-.2*v;var m=array<vec2f,3>(vec2f(0,1),vec2f(-.8660254,-.5),vec2f(.8660254,-.5));for(var i=0;i<3;i++){let d=m[i]-p;let r=dot(d,d)+.0625;a+=d/(r*sqrt(r));}return a;}
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)q:vec3u){let g=q.xy+vec2u(0,Y0);let w=(vec2f(g)+.5)/N*2.*H-H;var p=w;var v=vec2f(0);var L=0.;let h=.04;
for(var i=0;i<700;i++){let k1=ac(p,v);let v2=v+.5*h*k1;let k2=ac(p+.5*h*v,v2);let v3=v+.5*h*k2;let k3=ac(p+.5*h*v2,v3);let v4=v+h*k3;let k4=ac(p+h*v3,v4);p+=h/6.*(v+2.*v2+2.*v3+v4);v+=h/6.*(k1+2.*k2+2.*k3+k4);L+=length(v)*h;}
var c=u.pig[0].rgb;if(p.y<.2){c=select(u.pig[2].rgb,u.pig[1].rgb,p.x<0.);}
let dl=L-length(w)*.9+.4;let e=log2(.5*(dl+sqrt(dl*dl+1.2))+.3); // long wanderings: lower ground, deeper pigment
c*=mix(1.12,.62,smoothstep(.2,3.6,e));
textureStore(o,g,vec4f(c,-.16*tanh((e-1.3)*.55)));}`);
const mBl=await mod('blur',UN+`@group(0)@binding(1)var o:texture_storage_2d<rgba16float,write>;@group(0)@binding(2)var a:texture_2d<f32>;
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){var s=0.;var w=0.;for(var y=-4;y<=4;y++){for(var x=-4;x<=4;x++){let k=exp(-f32(x*x+y*y)/7.);s+=k*textureLoad(a,clamp(vec2i(g.xy)+vec2i(x,y),vec2i(0),vec2i(${N-1})),0).a;w+=k;}}textureStore(o,g.xy,vec4f(textureLoad(a,g.xy,0).rgb,s/w));}`);
const mMip=await mod('mip',`@group(0)@binding(1)var o:texture_storage_2d<rgba16float,write>;@group(0)@binding(2)var a:texture_2d<f32>;
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){let q=g.xy*2u;textureStore(o,g.xy,.25*(textureLoad(a,q,0)+textureLoad(a,q+vec2u(1,0),0)+textureLoad(a,q+vec2u(0,1),0)+textureLoad(a,q+vec2u(1,1),0)));}`);
const pMip=await dev.createComputePipelineAsync({layout:'auto',compute:{module:mMip}}),pBl=await dev.createComputePipelineAsync({layout:'auto',compute:{module:mBl}});
let mapRow=0;const BAND=48;
const lMap=dev.createBindGroupLayout({entries:[{binding:0,visibility:4,buffer:{}},{binding:1,visibility:4,storageTexture:{format:'rgba16float'}}]}),pl=dev.createPipelineLayout({bindGroupLayouts:[lMap]});
const maps=await Promise.all(Array.from({length:N/BAND},(_,i)=>dev.createComputePipelineAsync({layout:pl,compute:{module:mMap,constants:{Y0:i*BAND}}})));
const bMap=dev.createBindGroup({layout:lMap,entries:[{binding:0,resource:{buffer:ub}},{binding:1,resource:raw.createView()}]});
function mapStep(e){ if(mapRow>N/BAND)return; if(mapRow<N/BAND){const p=e.beginComputePass();p.setPipeline(maps[mapRow]);p.setBindGroup(0,bMap);p.dispatchWorkgroups(N/8,BAND/8);p.end()}
 else{let p=e.beginComputePass();p.setPipeline(pBl);p.setBindGroup(0,dev.createBindGroup({layout:pBl.getBindGroupLayout(0),entries:[{binding:1,resource:bed.createView({baseMipLevel:0,mipLevelCount:1})},{binding:2,resource:raw.createView()}]}));p.dispatchWorkgroups(N/8,N/8);
  for(let m=1;m<MIPS;m++){p.setPipeline(pMip);p.setBindGroup(0,dev.createBindGroup({layout:pMip.getBindGroupLayout(0),entries:[{binding:1,resource:bed.createView({baseMipLevel:m,mipLevelCount:1})},{binding:2,resource:bed.createView({baseMipLevel:m-1,mipLevelCount:1})}]}));const z=Math.ceil((N>>m)/8);p.dispatchWorkgroups(z,z)}p.end()} mapRow++}
// ---------- furrows: distance field stamped with max blending, slumping by multiplication
const MAXS=4096,sb=dev.createBuffer({size:MAXS*16,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});let segs=[];
const mSt=await mod('stamp',`struct V{@builtin(position)p:vec4f,@location(0)w:vec2f,@location(1)@interpolate(flat)s:vec4f};const W=.085;
@vertex fn vs(@builtin(vertex_index)i:u32,@location(0)s:vec4f)->V{let lo=min(s.xy,s.zw)-W;let hi=max(s.xy,s.zw)+W;let c=vec2f(f32(i&1u),f32(i>>1u));let w=mix(lo,hi,c);return V(vec4f(w.x/${H}.,-w.y/${H}.,0,1),w,s);}
@fragment fn fs(v:V)->@location(0)f32{let e=v.s.zw-v.s.xy;let t=clamp(dot(v.w-v.s.xy,e)/max(dot(e,e),1e-10),0.,1.);return max(1.-length(v.w-v.s.xy-e*t)/W,0.);}`);
const pSt=await dev.createRenderPipelineAsync({layout:'auto',vertex:{module:mSt,buffers:[{arrayStride:16,stepMode:'instance',attributes:[{shaderLocation:0,offset:0,format:'float32x4'}]}]},primitive:{topology:'triangle-strip'},fragment:{module:mSt,targets:[{format:'r16float',blend:{color:{operation:'max',srcFactor:'one',dstFactor:'one'},alpha:{}}}]}});
const mDe=await mod('slump',`@vertex fn vs(@builtin(vertex_index)i:u32)->@builtin(position)vec4f{return vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,0,1);}@fragment fn fs()->@location(0)f32{return 0.;}`);
const pDe=await dev.createRenderPipelineAsync({layout:'auto',vertex:{module:mDe},fragment:{module:mDe,targets:[{format:'r16float',blend:{color:{operation:'add',srcFactor:'zero',dstFactor:'constant'},alpha:{}}}]}});
// ---------- the picture
const SCENE=UN+/*wgsl*/`@group(0)@binding(1)var t:texture_2d<f32>;@group(0)@binding(2)var s:sampler;@group(0)@binding(3)var gt:texture_2d<f32>;
fn uv(p:vec2f)->vec2f{return p/(2.*H)+.5;}
fn furrow(p:vec2f)->f32{let k=textureSampleLevel(gt,s,uv(p),0.).r;return -.036*smoothstep(.40,.95,k)+.017*smoothstep(.08,.40,k)*(1.-smoothstep(.40,.72,k));}
fn relief(p:vec2f,l:f32)->f32{return textureSampleLevel(t,s,uv(p),l).a*u.misc.y;}
fn ht(p:vec2f)->f32{return relief(p,0.)+furrow(p);}
fn htl(p:vec2f,l:f32)->f32{return relief(p,l)+furrow(p);}
fn lamp()->vec3f{let e=u.lamp.x;let a=u.lamp.y;return vec3f(cos(e)*cos(a),sin(e),cos(e)*sin(a));}
const BR=.15;const PIV=7.;
fn bob(i:i32)->vec4f{return select(u.b1,u.b0,i==0);}
fn sph(o:vec3f,d:vec3f,c:vec3f,r:f32)->f32{let q=o-c;let b=dot(q,d);let k=b*b-dot(q,q)+r*r;if(k<0.){return 1e9;}let h=-b-sqrt(k);return select(1e9,h,h>0.);}
fn march(o:vec3f,d:vec3f,n:i32)->f32{if(d.y>=-.002){return 1e9;}let t0=max((.2-o.y)/d.y,0.);let t1=(-.26-o.y)/d.y;var a=t0;let st=(t1-t0)/f32(n);for(var i=0;i<n;i++){let b=a+st;let p=o+d*b;if(p.y<ht(p.xz)){var lo=a;var hi=b;for(var j=0;j<6;j++){let m=.5*(lo+hi);let r=o+d*m;if(r.y<ht(r.xz)){hi=m;}else{lo=m;}}return hi;}a=b;}return t1;}
fn hs(p:vec2f)->vec2f{return h2(vec2u(vec2i(p)+vec2i(100000)));}
fn seg(p:vec3f,l:vec3f,a:vec3f,b:vec3f)->vec2f{ // closest approach of ray p+l*s to segment ab: distance, s
 let e=b-a;let w=p-a;let be=dot(l,e);let ee=dot(e,e);let q=ee-be*be;let tt=clamp((dot(w,e)-dot(w,l)*be)/max(q,1e-6),0.,1.);let c=a+e*tt;let sL=max(dot(c-p,l),0.);return vec2f(length(p+l*sL-c),sL);}
fn landed(id:vec2f,p:vec2f,r:f32)->bool{ // spacing 16, 8, 4, 2, 1: sparse grains first, as in 1991
 let i=vec2i(id)+vec2i(100000);let m=i.x|i.y;var lv=0.;if(m%16==0){lv=0.;}else if(m%8==0){lv=1.;}else if(m%4==0){lv=2.;}else if(m%2==0){lv=3.;}else{lv=4.;}
 let k=select((1.+3.*r)*pow(4.,lv-1.)/256.,r/256.,lv<.5);var f=u.misc.x;for(var j=0;j<32;j++){let q=u.patches[j];if(q.z<=0.){continue;}let d=length(p-q.xy)/(q.z);f=max(f,1.05*(1.-smoothstep(.35,1.,d))*q.w);}return k<f;}
fn shade(p:vec3f,px:f32)->vec3f{let l=lamp();let lod=clamp(log2(px/(2.*H/N)),0.,5.);let e=max(.0045,px);
 let E=max(.022,px*2.);let hx=(relief(p.xz+vec2f(E,0),lod)-relief(p.xz-vec2f(E,0),lod))*e/E+furrow(p.xz+vec2f(e,0))-furrow(p.xz-vec2f(e,0));
 let hz=(relief(p.xz+vec2f(0,E),lod)-relief(p.xz-vec2f(0,E),lod))*e/E+furrow(p.xz+vec2f(0,e))-furrow(p.xz-vec2f(0,e));var n=normalize(vec3f(-hx/(2.*e),1.,-hz/(2.*e)));
 let G=${GR};let q=p.xz/G;let b=floor(q);var bd=9.;var b2=9.;var id=vec2f(0);for(var y=-1;y<=1;y++){for(var x=-1;x<=1;x++){let c=b+vec2f(f32(x),f32(y));let r=c+.5+(hs(c)-.5)*.86-q;let dd=dot(r,r);if(dd<bd){b2=bd;bd=dd;id=c;}else if(dd<b2){b2=dd;}}}
 let r=hs(id+vec2f(7000.,300.));let r2=hs(id+vec2f(91.,5000.));let vis=clamp(G/px*.95-1.05,0.,1.);
 let gc=(id+.5+(hs(id)-.5)*.86)*G;let off=p.xz-gc;n=normalize(n+(vec3f(r.x-.5,0.,r.y-.5)*.55+vec3f(off.x,0.,off.y)/G*.75)*vis);
 var alb=textureSampleLevel(t,s,uv(mix(p.xz,gc,vis)),lod*(1.-vis)).rgb;
 let raise=select(0.,1.,landed(id,gc,r2.x));alb=mix(u.pig[3].rgb*.92,alb,raise);
 alb*=1.+(r2.y-.5)*.34*vis;alb*=mix(1.,smoothstep(0.,.34,sqrt(b2)-sqrt(bd))*.45+.62,vis);
 let sun=max(dot(n,l),0.);var vv=1.;if(sun>0.){let j=(r.y-.5)*.6*vis;for(var i=1;i<=22;i++){let k=(f32(i)+j)/22.;let s1=1.1*k*k;let w=p+l*(s1+.012);let hh=htl(w.xz,min(lod+k*2.,5.))-w.y;vv=min(vv,1.-smoothstep(-.03*s1-.002,.03*s1+.002,hh));if(vv<.01){break;}}}
 var ao=1.;for(var i=0;i<2;i++){let bb=bob(i);if(bb.w<=0.){continue;}let c=bb.xyz;let o=p-c;let k=dot(o,l);let dd=sqrt(max(dot(o,o)-k*k,0.));let pen=.012+.045*max(-k,0.);if(k<0.){vv*=mix(1.,smoothstep(BR-pen,BR+pen,dd),bb.w);}
  let tip=vec3f(c.x,ht(c.xz),c.z);let sg=seg(p,l,tip,c);let wd=.004+.016*clamp((sg.x*0.+length(p+l*sg.y-tip))/.3,0.,1.);let pn=.004+.03*sg.y;vv*=mix(1.,smoothstep(max(wd-pn,0.),wd+pn,sg.x),bb.w*wd/(wd+pn));
  ao*=1.-.55*bb.w*exp(-dot(o,o)/(BR*BR*3.2));}
 let cav=clamp(.92+(relief(p.xz,0.)-relief(p.xz,5.))*7.,.45,1.12);
 let hv=normalize(l+normalize(u.cam.xyz-p));let gl=pow(max(dot(n,hv),0.),70.)*step(.9,r.x)*vis;
 return alb*(vec3f(1.,.87,.68)*4.9*sun*vv+vec3f(.56,.68,.95)*.62*ao*cav*(.55+.45*n.y)+vec3f(.9,.6,.38)*.10)+vec3f(1.,.9,.72)*gl*vv*1.6;}
fn env(d:vec3f)->vec3f{let k=dot(d,lamp());var c=mix(vec3f(.34,.29,.24),vec3f(.07,.09,.14),clamp(d.y*1.3,0.,1.));c+=vec3f(1.,.84,.62)*(smoothstep(.95,.985,k)*9.+pow(max(k,0.),8.)*.35);let w=normalize(vec3f(-.7,.55,-.5));c+=vec3f(.6,.75,1.)*smoothstep(.86,.9,dot(d,w))*.9;return c;}
struct V{@builtin(position)p:vec4f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{return V(vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,0,1));}
struct O{@location(0)c:vec4f};
@fragment fn fs(v:V)->O{let R=u.view.xy;let xy=vec2f(v.p.x-.5*R.x+u.view.z,.5*R.y-v.p.y+u.view.w)/(.5*R.y);let o=u.cam.xyz;let f=normalize(u.tgt.xyz-o);let r=normalize(cross(vec3f(0,1,0),f));let up=cross(f,r);let d=normalize(f*u.cam.w+r*xy.x+up*xy.y);
 let pxa=1./(.5*R.y*u.cam.w);var best=1e9;var hit=-1;for(var i=0;i<2;i++){let b=bob(i);if(b.w<=.02){continue;}let h=sph(o,d,b.xyz,BR*b.w);if(h<best){best=h;hit=i;}}
 let g=march(o,d,44);var c:vec3f;var z=g;
 if(hit>=0&&best<g){let bb=bob(hit);let p=o+d*best;let n=normalize(p-bb.xyz);let rd=reflect(d,n);let fr=pow(1.-max(dot(-d,n),0.),5.);var tint=select(vec3f(1.,.74,.36),vec3f(.80,.83,.88),hit==0);
  var rc:vec3f;let oth=bob(1-hit);let so=select(1e9,sph(p,rd,oth.xyz,BR),oth.w>.5);
  if(so<1e8&&length(oth.xyz-bb.xyz)>BR){let n2=normalize(p+rd*so-oth.xyz);rc=env(reflect(rd,n2))*select(vec3f(.80,.83,.88),vec3f(1.,.74,.36),hit==0);}
  else if(rd.y<-.03){let m=march(p,rd,22);rc=shade(p+rd*m,max(m*.02,.004));}else{rc=env(rd);}
  c=rc*mix(tint,vec3f(1),fr)*(.82+.18*fr);z=best;}
 else{c=shade(o+d*g,g*pxa);}
 // thread and stylus, drawn analytically with coverage
 for(var i=0;i<2;i++){let b=bob(i);if(b.w<.5){continue;}let piv=vec3f(0,PIV,0);let up1=normalize(piv-b.xyz);let a=b.xyz+up1*BR;let q=seg(o,d,a,piv);if(q.y<z){let w=.0045;let cv=clamp((w-q.x)/(q.y*pxa)+.5,0.,1.);c=mix(c,vec3f(.05,.045,.04),cv);}
  let tip=vec3f(b.x,ht(b.xz)-.03,b.z);let s2=seg(o,d,tip,b.xyz-vec3f(0,BR*.96,0));if(s2.y<z+.02){let k=clamp((o+d*s2.y).y-tip.y,0.,.4)/.3;let w=.003+.016*k;let cv=clamp((w-s2.x)/(s2.y*pxa)+.5,0.,1.);let sd=select(vec3f(.5,.33,.13),vec3f(.34,.35,.38),i==0);c=mix(c,sd*(1.4-1.1*s2.x/w),cv);}}
 return O(vec4f(min(c,vec3f(30.)),z));}`;
// ---------- look_fast: each change is a text patch on the original scene shader, so the two are always comparable
const rep=(c,a,b)=>{if(!c.includes(a))throw Error('patch missed: '+a.slice(0,60));return c.replace(a,b)};
const PATCH={
 // 1. shadow ray stops once it is above the highest sand. Exact.
 s:c=>rep(c,'let hh=htl(w.xz','if(w.y>TOP){break;}let hh=htl(w.xz'),
 // 2. view march: tight slab, fewer and coarser steps, then interpolation between the two bracketing heights
 m:c=>{const a=c.indexOf('fn march('),b=c.indexOf('fn hs(');return rep(c.slice(0,a)+`fn march(o:vec3f,d:vec3f,n:i32)->f32{if(d.y>=-.002){return 1e9;}let t0=max((TOP-o.y)/d.y,0.);let t1=(-.2-o.y)/d.y;var a=t0;let st=(t1-t0)/f32(n);var ga=1e9;
 for(var i=0;i<n;i++){let b=a+st;let p=o+d*b;let gb=p.y-ht(p.xz);if(gb<0.){var lo=a;var hi=b;var gl=ga;if(i==0){let q=o+d*a;gl=q.y-ht(q.xz);}var gh=gb;
  for(var j=0;j<5;j++){let m=mix(lo,hi,clamp(gl/(gl-gh),.04,.96));let r=o+d*m;let g=r.y-ht(r.xz);if(abs(g)<1e-5){return m;}if(g<0.){hi=m;gh=g;gl*=.6;}else{lo=m;gl=g;gh*=.6;}}return mix(lo,hi,clamp(gl/(gl-gh),0.,1.));}a=b;ga=gb;}return t1;}
`+c.slice(b),'march(o,d,44)','march(o,d,MSTEP)')},
 // 3. how far each place has filled: read from a small texture instead of testing 32 patches at every pixel
 p:c=>rep(rep(c,'var f=u.misc.x;for(var j=0;j<32;j++){let q=u.patches[j];if(q.z<=0.){continue;}let d=length(p-q.xy)/(q.z);f=max(f,1.05*(1.-smoothstep(.35,1.,d))*q.w);}return k<f;','let f=max(u.misc.x,textureSampleLevel(ft,s,uv(p),0.).r);return k<f;'),'@group(0)@binding(3)var gt:texture_2d<f32>;','@group(0)@binding(3)var gt:texture_2d<f32>;@group(0)@binding(4)var ft:texture_2d<f32>;'),
 // 4. fewer shadow samples
 n:c=>rep(rep(c,'i<=22;i++){let k=(f32(i)+j)/22.','i<=NS;i++){let k=(f32(i)+j)/f32(NS)'),'fn lamp()','const NS=14;fn lamp()'),
 // 6. random numbers for grains read from a table instead of hashed 13 times a pixel (table repeats every 512 grains)
 g:c=>rep(rep(c,'fn hs(p:vec2f)->vec2f{return h2(vec2u(vec2i(p)+vec2i(100000)));}','fn hs(p:vec2f)->vec2f{return textureLoad(rt,vec2i(p)&vec2i(511),0).rg;}'),'@group(0)@binding(3)var gt:texture_2d<f32>;','@group(0)@binding(3)var gt:texture_2d<f32>;@group(0)@binding(6)var rt:texture_2d<f32>;'),
 // ablations, for finding where the time goes; never for use
 X:c=>rep(c,'for(var i=1;i<=22;i++)','for(var i=1;i<=0;i++)'),
 Y:c=>rep(c,'let g=march(o,d,44)','let g=-o.y/d.y'),
 Z:c=>rep(rep(c,'for(var y=-1;y<=1;y++)','for(var y=0;y<=0;y++)'),'for(var x=-1;x<=1;x++)','for(var x=0;x<=0;x++)'),
 W:c=>rep(c,'var ao=1.;for(var i=0;i<2;i++)','var ao=1.;for(var i=0;i<0;i++)'),
 // 5. relief and furrow in one baked half-float height map
 h:c=>rep(rep(rep(c,'fn ht(p:vec2f)->f32{return relief(p,0.)+furrow(p);}','fn ht(p:vec2f)->f32{return textureSampleLevel(hm,s,uv(p),0.).r;}'),'fn htl(p:vec2f,l:f32)->f32{return relief(p,l)+furrow(p);}','fn htl(p:vec2f,l:f32)->f32{return textureSampleLevel(hm,s,uv(p),0.).r;}'),'@group(0)@binding(3)var gt:texture_2d<f32>;','@group(0)@binding(3)var gt:texture_2d<f32>;@group(0)@binding(5)var hm:texture_2d<f32>;')};
const patched=v=>[...v].reduce((c,k)=>PATCH[k](c),SCENE.replace('const BR=','const TOP=.14;const MSTEP='+F('ms',16)+';const BR='));
const mPo=await mod('post',UN+/*wgsl*/`@group(0)@binding(1)var a:texture_2d<f32>;@group(0)@binding(2)var s:sampler;@group(0)@binding(3)var hist:texture_2d<f32>;
struct V{@builtin(position)p:vec4f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{return V(vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,0,1));}
fn tm(x:vec3f)->vec3f{return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),vec3f(0),vec3f(1));}
fn coc(z:f32)->f32{return clamp(abs(z-u.misc.z)/z*u.misc.w-.25,0.,1.)*7.*u.view.y/1440.;}
@fragment fn fs(v:V)->@location(0)vec4f{let q=v.p.xy/u.view.xy;let m=textureSampleLevel(a,s,q,0.);let r=coc(m.a);var c=m.rgb;var w=1.;if(r>.02){let j=h2(vec2u(v.p.xy)).x*6.283;for(var i=0;i<18;i++){let k=sqrt((f32(i)+.5)/18.)*r;let th=f32(i)*2.39996+j;let e=textureSampleLevel(a,s,q+vec2f(cos(th),sin(th))*k/u.view.xy,0.);let ok=select(0.,1.,coc(e.a)>=k*.6);c+=min(e.rgb,vec3f(6.))*ok;w+=ok;}}c/=w;
 let vg=1.-.30*pow(length((q-vec2f(.42,.45))*vec2f(1.1,1.)),2.2);c=tm(c*.60*vg);let g=select(1.055*pow(c,vec3f(1./2.4))-.055,12.92*c,c<vec3f(.0031308));return vec4f(g+(h2(vec2u(v.p.xy)).x-.5)/255.,1);}`.replace('@group(0)@binding(3)var hist:texture_2d<f32>;',''));
const cv=document.getElementById('c'),cx=cv.getContext('webgpu'),fmt=navigator.gpu.getPreferredCanvasFormat();cx.configure({device:dev,format:fmt});
const fillT=tex(256,256,'r8unorm',TB.RENDER_ATTACHMENT|TB.TEXTURE_BINDING),hmT=tex(2048,2048,'r16float',TB.RENDER_ATTACHMENT|TB.TEXTURE_BINDING);
const VS='@vertex fn vs(@builtin(vertex_index)i:u32)->@builtin(position)vec4f{return vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,0,1);}';
const rtT=tex(512,512,'rg16float',TB.COPY_DST|TB.TEXTURE_BINDING);{const f=new Float32Array(524288).map(Math.random);const h=new Uint16Array(524288);const dv=new DataView(new ArrayBuffer(4));for(let i=0;i<h.length;i++){dv.setFloat32(0,Math.max(f[i],6.2e-5));const b=dv.getUint32(0);h[i]=((b>>>13)&0x3ff)|((((b>>>23)&255)-112)<<10)}dev.queue.writeTexture({texture:rtT},h,{bytesPerRow:2048},[512,512])}
const mFi=await mod('fill',UN+VS+`@fragment fn fs(@builtin(position)q:vec4f)->@location(0)f32{let p=q.xy/256.*2.*H-H;var f=0.;for(var j=0;j<32;j++){let q=u.patches[j];if(q.z<=0.){continue;}f=max(f,1.05*(1.-smoothstep(.35,1.,length(p-q.xy)/q.z))*q.w);}return f;}`);
const mHm=await mod('height',UN+VS+`@group(0)@binding(1)var t:texture_2d<f32>;@group(0)@binding(2)var s:sampler;@group(0)@binding(3)var gt:texture_2d<f32>;@fragment fn fs(@builtin(position)q:vec4f)->@location(0)f32{let k=textureLoad(gt,vec2i(q.xy),0).r;return textureSampleLevel(t,s,q.xy/2048.,.6).a*u.misc.y-.036*smoothstep(.40,.95,k)+.017*smoothstep(.08,.40,k)*(1.-smoothstep(.40,.72,k));}`);
const rpipe=(m,f)=>dev.createRenderPipelineAsync({layout:'auto',vertex:{module:m},fragment:{module:m,targets:[{format:f}]}});
const pFi=await rpipe(mFi,'r8unorm'),pHm=await rpipe(mHm,'r16float'),pPo=await rpipe(mPo,fmt);
const sm=dev.createSampler({magFilter:'linear',minFilter:'linear',mipmapFilter:'linear'});
const res0=[{binding:0,resource:{buffer:ub}},{binding:1,resource:bed.createView()},{binding:2,resource:sm},{binding:3,resource:groove.createView()},{binding:4,resource:fillT.createView()},{binding:5,resource:hmT.createView()},{binding:6,resource:rtT.createView()}];
const VAR={};for(const v of (Q.get('v')??'-,s,sm,smp,smpn,smph').split(',')){const k=v=='-'?'':v;const m=await mod('scene '+v,k?patched(k):SCENE);const p=await rpipe(m,'rgba16float');VAR[v]={k,p,b:dev.createBindGroup({layout:p.getBindGroupLayout(0),entries:res0.filter(r=>r.binding<4||(r.binding==4&&k.includes('p'))||(r.binding==5&&k.includes('h'))||(r.binding==6&&k.includes('g')))}),scene:[],post:[],pre:[]};}
const bFi=dev.createBindGroup({layout:pFi.getBindGroupLayout(0),entries:res0.slice(0,1)}),bHm=dev.createBindGroup({layout:pHm.getBindGroupLayout(0),entries:res0.slice(0,4)});
let hdr,bPo,W=0,Hh=0;
function size(){const dpr=devicePixelRatio||1,cw=innerWidth*dpr,ch=innerHeight*dpr,k=Math.min(1,Math.sqrt(F('px',3.7e6)/(cw*ch)))*F('q',1);const w=Math.round(cw*k),h=Math.round(ch*k);if(w==W&&h==Hh)return;W=cv.width=w;Hh=cv.height=h;hdr?.destroy();hdr=tex(W,Hh,'rgba16float',TB.RENDER_ATTACHMENT|TB.TEXTURE_BINDING);bPo=dev.createBindGroup({layout:pPo.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:ub}},{binding:1,resource:hdr.createView()},{binding:2,resource:sm}]})}
// ---------- the telling
const say=(()=>{const w=document.getElementById('w');let tm;return s=>{clearTimeout(tm);w.style.opacity=0;if(s)tm=setTimeout(()=>{w.textContent=s;w.style.opacity=1},Q.has('shot')?0:900)}})();
const bobs=[null,null],patches=[];let T=0,fill=0,laying=0,slump=1,queue=[],user=0,pause=false;
const hOf=(x,y)=>.33+(x*x+y*y)/(2*7);
function drop(i,x,y){bobs[i]={s:[x,y,0,0],o:[x,y],a:0,still:0,hold:.9,done:false};}
function settle(b){const m=near(b.s);b.done=true;patches.push({x:b.o[0],y:b.o[1],r:.8,t:T});if(patches.length>32)patches.shift();return m}
// a start that shares a long path with its neighbour one grain away, then parts
let seed=7;const rnd=()=>(seed=(seed*48271)%2147483647)/2147483647;
function twin(){let best=null;for(let k=0;k<4000;k++){const a=rnd()*6.283,r=1.5+rnd()*.9,x=r*Math.cos(a),y=r*Math.sin(a);if(x>1.9||y>1.7||y<-1.5)continue;let p=[x,y,0,0],q=[x+GR,y,0,0],tp=0;for(let i=0;i<1000;i++){p=rk(p,.03);q=rk(q,.03);if(!tp&&Math.hypot(p[0]-q[0],p[1]-q[1])>.3)tp=i*.03}if(near(p)!=near(q)&&tp>4.5&&tp<9)return{x,y,tp};}return best}
const tw=twin();R.twin=tw;
const SPEED=1.55; // pendulum time units a second
const cues=[[.2,()=>drop(0,-1.75,1.15)],[15,()=>{say('Again, from almost the same place.');drop(0,tw.x,tw.y);drop(1,tw.x+GR,tw.y)}],[2.5,()=>say('Where will it stop?')],[24,()=>say('')],[31,()=>{say('Each grain is a place to let go.');laying=1}],[38,()=>say('Its colour is where the swing ends.')],[45,()=>say('')],[37,()=>{bobs[1]=null;drop(0,1.6,1.3)}],[51,()=>drop(0,-2.1,-.4)],[66,()=>{drop(0,tw.x,tw.y);drop(1,tw.x+GR,tw.y)}],[80,()=>say('Touch anywhere to let go.')]].sort((a,b)=>a[0]-b[0]);
let ci=0;
function sim(dt){T+=dt;while(ci<cues.length&&T>=cues[ci][0]){if(!user||cues[ci][0]>30)cues[ci][1]();ci++}
 if(laying&&fill<1)fill=Math.min(1,fill<.25?Math.max(fill,.004)*Math.exp(dt*.26):fill<.3?fill+dt*.012:fill+dt*.05);
 for(let i=0;i<2;i++){const b=bobs[i];if(!b)continue;b.a=Math.min(1,b.a+dt*2.2);if(b.hold>0){b.hold-=dt;continue}let n=4;for(let k=0;k<n;k++){const p=b.s;b.s=rk(b.s,dt*SPEED/n);if(segs.length<MAXS)segs.push([p[0],p[1],b.s[0],b.s[1]])}
  if(!b.done&&caught(b.s)){const m=settle(b);(R.log??=[]).push([+T.toFixed(1),m,fate(...b.o)])}}
 slump*=Math.exp(-dt/26);}
cv.addEventListener('pointerdown',e=>{const x=((e.clientX/innerWidth)*2-1)*innerWidth/innerHeight,y=1-(e.clientY/innerHeight)*2,o=cam.o,f=nrm(sub(cam.t,o)),r=nrm(crs([0,1,0],f)),up=crs(f,r),d=nrm([0,1,2].map(i=>f[i]*cam.f+r[i]*x+up[i]*y)),k=-o[1]/d[1];const px=o[0]+d[0]*k,pz=o[2]+d[2]*k;if(k>0&&Math.hypot(px,pz)<4){user=1;say('');drop(0,px,pz);bobs[1]=null;if(e.shiftKey)drop(1,px+GR,pz)}});
addEventListener('keydown',e=>{if(e.key==' '){pause=!pause;e.preventDefault()}if(e.key=='f')fill=1;});
const sub=(a,b)=>a.map((v,i)=>v-b[i]),nrm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const cam={o:[0,3.4,-2.75],t:[0,0,0],f:2.3};
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
function camera(){const a=.03*Math.sin(T*6.283/47)+F('caz',0),z=F('zoom',1);let k=1;
 const R0=2.45*z,Y=3.35*z;cam.o=[Math.sin(a)*-R0,Y,Math.cos(a)*-R0];cam.t=[.0,-.02,F('tz',.06)];cam.f=F('foc',2.25);}
function put(){U.set([W,Hh,0,0],16);U.set([...cam.o,cam.f],20);U.set([...cam.t,0],24);U.set([F('el',17)*Math.PI/180,(F('az',132)+2.5*Math.sin(T/21))*Math.PI/180,0,0],28);
 for(let i=0;i<2;i++){const b=bobs[i];U.set(b?[b.s[0],hOf(b.s[0],b.s[1]),b.s[1],ease(b.a)]:[0,9,0,0],32+i*4)}
 const fo=Math.hypot(...sub(cam.t,cam.o));U.set([Math.max(fill,F('fill',0)),F('rel',1),fo,F('dof',2.2)],40);
 for(let i=0;i<32;i++){const p=patches[i];U.set(p?[p.x,p.y,p.r*(.4+.6*ease((T-p.t)/3)),ease((T-p.t)/3.5)]:[0,0,0,0],44+i*4)}
 dev.queue.writeBuffer(ub,0,U)}
const qs=dev.createQuerySet({type:'timestamp',count:6}),qb=dev.createBuffer({size:256,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC});
function stampPass(e){const n=Math.min(segs.length,MAXS);if(slump<.999||n){const p=e.beginRenderPass({colorAttachments:[{view:groove.createView(),loadOp:'load',storeOp:'store'}]});if(slump<.999){p.setPipeline(pDe);p.setBlendConstant([slump,slump,slump,slump]);p.draw(3);slump=1}if(n){dev.queue.writeBuffer(sb,0,new Float32Array(segs.slice(0,n).flat()));segs=segs.slice(n);p.setPipeline(pSt);p.setVertexBuffer(0,sb);p.draw(4,n)}p.end()}}
let busy=0;const tsw=i=>({querySet:qs,beginningOfPassWriteIndex:i,endOfPassWriteIndex:i+1});
function frame(v,out,rec=true){const e=dev.createCommandEncoder();let p;const pre=[];if(v.k.includes('p'))pre.push([fillT,pFi,bFi]);if(v.k.includes('h'))pre.push([hmT,pHm,bHm]);const tq=rec&&!busy;
 pre.forEach(([t,pp,bb],i)=>{const w=!tq?{}:{timestampWrites:{querySet:qs,...(i==0?{beginningOfPassWriteIndex:0}:{}),...(i==pre.length-1?{endOfPassWriteIndex:1}:{})}};p=e.beginRenderPass({colorAttachments:[{view:t.createView(),loadOp:'clear',storeOp:'store'}],...w});p.setPipeline(pp);p.setBindGroup(0,bb);p.draw(3);p.end()});
 p=e.beginRenderPass({colorAttachments:[{view:hdr.createView(),loadOp:'clear',storeOp:'store'}],...(tq?{timestampWrites:tsw(2)}:{})});p.setPipeline(v.p);p.setBindGroup(0,v.b);p.draw(3);p.end();
 p=e.beginRenderPass({colorAttachments:[{view:out??cx.getCurrentTexture().createView(),loadOp:'clear',storeOp:'store'}],...(tq?{timestampWrites:tsw(4)}:{})});p.setPipeline(pPo);p.setBindGroup(0,bPo);p.draw(3);p.end();
 let rb;if(tq){busy=1;rb=dev.createBuffer({size:48,usage:9});e.resolveQuerySet(qs,0,6,qb,0);e.copyBufferToBuffer(qb,0,rb,0,48)}
 dev.queue.submit([e.finish()]);if(rb)rb.mapAsync(1).then(()=>{const a=new BigUint64Array(rb.getMappedRange()),d=i=>Number(a[i+1]-a[i])/1e6;v.pre.push(pre.length?d(0):0);v.scene.push(d(2));v.post.push(Number(a[5]-a[2])/1e6);rb.destroy();busy=0})}
async function grab(v){const o=dev.createTexture({size:[W,Hh],format:fmt,usage:17});frame(v,o.createView(),false);const r=dev.createBuffer({size:W*Hh*4,usage:9}),e=dev.createCommandEncoder();e.copyTextureToBuffer({texture:o},{buffer:r,bytesPerRow:W*4},[W,Hh]);dev.queue.submit([e.finish()]);await r.mapAsync(1);const a=new Uint8Array(r.getMappedRange().slice(0));r.destroy();if(fmt=='bgra8unorm')for(let i=0;i<a.length;i+=4){const t=a[i];a[i]=a[i+2];a[i+2]=t}return a}
size();camera();put();
for(const v of Object.values(VAR))v.flat=[];
const med=(a,q=.5)=>{const b=[...a].sort((x,y)=>x-y);return +b[Math.min(b.length-1,Math.floor(q*b.length))]?.toFixed(2)};
// also time the map's own passes, one per frame, as the original does during its first second
R.map=[];while(mapRow<=N/BAND){const e=dev.createCommandEncoder();const row=mapRow;const bp=e.beginComputePass.bind(e);e.beginComputePass=()=>bp({timestampWrites:tsw(0)});mapStep(e);const rb=dev.createBuffer({size:16,usage:9});e.resolveQuerySet(qs,0,2,qb,0);e.copyBufferToBuffer(qb,0,rb,0,16);await new Promise(requestAnimationFrame);dev.queue.submit([e.finish()]);await rb.mapAsync(1);const a=new BigUint64Array(rb.getMappedRange());R.map.push(+(Number(a[1]-a[0])/1e6).toFixed(1));rb.destroy()}
let k=0;while(T<F('shot',58)){sim(1/60);if(++k%30==0){const e=dev.createCommandEncoder();stampPass(e);dev.queue.submit([e.finish()])}}
camera();put();R.size=[W,Hh];const names=Object.keys(VAR);const base=await grab(VAR[names[0]]);R.diff={};
for(const n of names){const a=await grab(VAR[n]);let s=0,big=0;for(let i=0;i<a.length;i+=4){const d=Math.abs(a[i]-base[i])+Math.abs(a[i+1]-base[i+1])+Math.abs(a[i+2]-base[i+2]);s+=d/3;if(d>48)big++}R.diff[n]=[+(s/(a.length/4)).toFixed(3),+(100*big/(a.length/4)).toFixed(3)];if(window.save){let t='';for(let i=0;i<a.length;i+=32768)t+=String.fromCharCode(...a.subarray(i,i+32768));await save(n,W,Hh,btoa(t))}}
const seqv=[];for(let r=0;r<F('reps',4);r++)seqv.push(...(r%2?[...names].reverse():names));let last=0;R.gaps={};for(const n of seqv){for(let i=0;i<F('n',75);i++){const t=await new Promise(requestAnimationFrame);if(i>15)(R.gaps[n]??=[]).push(t-last);last=t;frame(VAR[n],null,i>15)}}
await dev.queue.onSubmittedWorkDone();await new Promise(r=>setTimeout(r,100));
for(const v of Object.values(VAR))v.paced=v.post.slice();
for(let r=0;r<2;r++)for(const n of names){const v=VAR[n],t0=v.post.length;const o=dev.createTexture({size:[W,Hh],format:fmt,usage:16}).createView();for(let i=0;i<30;i++){frame(v,o);await dev.queue.onSubmittedWorkDone();while(busy)await new Promise(r=>setTimeout(r))}v.flat.push(...v.post.slice(t0+5));}
R.out=Object.fromEntries(names.map(n=>[n,{pre:med(VAR[n].pre),scene:med(VAR[n].scene),p95:med(VAR[n].scene,.95),post:med(VAR[n].paced),flat:med(VAR[n].flat),n:VAR[n].scene.length,gap99:med(R.gaps[n],.99),dropped:R.gaps[n].filter(g=>g>25).length}]));
// headroom: the same picture plus k small background passes (16 map rows each) after it, every frame. Count late frames.
if(Q.has('load')){R.load=[];const mL=await Promise.all([0,1].map(i=>dev.createComputePipelineAsync({layout:pl,compute:{module:mMap,constants:{Y0:1500+i*12}}})));
 for(const k of Q.get('load').split(',').map(Number))for(const n of names){const v=VAR[n],g=[],fin=[];let l=0;for(let i=0;i<150;i++){const t=await new Promise(requestAnimationFrame);if(i>30)g.push(t-l);l=t;frame(v,null,false);if(k){const e=dev.createCommandEncoder();for(let j=0;j<k;j++){const p=e.beginComputePass();p.setPipeline(mL[j&1]);p.setBindGroup(0,bMap);p.dispatchWorkgroups(N/8,2);p.end()}dev.queue.submit([e.finish()])}const ix=i;dev.queue.onSubmittedWorkDone().then(()=>fin[ix]=performance.now())}
  await dev.queue.onSubmittedWorkDone();await new Promise(r=>setTimeout(r,60));const fg=fin.slice(31).map((x,i)=>x-fin[i+30]);R.load.push({v:n,background:k,dropped:g.filter(x=>x>25).length,of:g.length,fps:+(1000*g.length/g.reduce((a,b)=>a+b)).toFixed(1),finish99:med(fg,.99)})}}
R.ready=true;
