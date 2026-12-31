// Rough still, not an engine. Lorenz (10, 28, 8/3) drawn as opaque lit grains in the air, over the pendulum world's bed.
// Same lamp colour, same grain size and same pigments as ../look. Nothing emits light.
// ?t= Lorenz time since the pinch  n= grains (thousands)  el= az= lamp degrees  yaw= turn of the object  lay=0..1 dust settled below  spin=1 turns it
const Q=new URLSearchParams(location.search),F=(k,d)=>+(Q.get(k)??d);const errs=[];window.R={errs};
const ad=await navigator.gpu?.requestAdapter({powerPreference:'high-performance'});if(!ad){document.body.textContent='This look test needs WebGPU.';throw 0}
const TS=ad.features.has('timestamp-query'),dev=await ad.requestDevice({requiredFeatures:TS?['timestamp-query']:[]});
dev.addEventListener('uncapturederror',e=>errs.push(e.error.message));
const mod=async(l,code)=>{const m=dev.createShaderModule({label:l,code}),i=await m.getCompilationInfo();for(const x of i.messages)if(x.type=='error')errs.push(l+':'+x.lineNum+' '+x.message);if(errs.length)throw Error(errs.join('\n'));return m};
const lch=(L,C,h)=>{h*=Math.PI/180;const a=C*Math.cos(h),b=C*Math.sin(h),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(v=>Math.max(v,0))};
const NP=Math.round(F('n',700)*1000/64)*64,GN=128,GD=64,SN=1024;
const U=new Float32Array(48),ub=dev.createBuffer({size:192,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});
[lch(.83,.095,84),lch(.56,.165,34),lch(.38,.105,262),lch(F('bl',.63),.02,72)].forEach((c,i)=>U.set(c,i*4));
const C={view:16,cam:20,tgt:24,lamp:28,misc:32,m2:36};
const UN=/*wgsl*/`struct U{pig:array<vec4f,4>,view:vec4f,cam:vec4f,tgt:vec4f,lamp:vec4f,misc:vec4f,m2:vec4f};@group(0)@binding(0)var<uniform>u:U;
const GN=${GN}u;const GD=${GD}u;const SN=${SN}u;const EXT=1.75;const S=.041;
fn h2(p:vec2u)->vec2f{var v=p*vec2u(1664525u,1013904223u)+vec2u(1013904223u,1664525u);v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=(v>>vec2u(16u));v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=(v>>vec2u(16u));return vec2f(v)/4294967295.;}
fn lamp()->vec3f{let e=u.lamp.x;let a=u.lamp.y;return vec3f(cos(e)*cos(a),sin(e),cos(e)*sin(a));}
fn place(q:vec3f)->vec3f{let c=cos(u.misc.x);let s=sin(u.misc.x);let p=vec3f(q.x,q.z,q.y)*S;return vec3f(c*p.x-s*p.z,p.y+u.misc.y,s*p.x+c*p.z);}
fn mid()->vec3f{return vec3f(0.,25.*S+u.misc.y,0.);}
fn lsp(p:vec3f)->vec3f{let l=lamp();let a=normalize(cross(vec3f(0,1,0),l));let b=cross(l,a);let q=p-mid();return vec3f(dot(q,a),dot(q,b),dot(q,l))/EXT*.5+.5;}`;
const buf=(s,us=0)=>dev.createBuffer({size:s,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|us});
const pos=buf(NP*16),grid=buf(GN*GN*GD*4),opt=buf(GN*GN*GD*4),sh=buf(SN*SN*4),fl=buf(SN*SN*4);
// pinch of dust near one point of the attractor, then RK4 at h=0.005
{const a=new Float32Array(NP*4);let s=9;const r=()=>(s=(s*48271)%2147483647)/2147483647,g=()=>Math.sqrt(-2*Math.log(r()+1e-12))*Math.cos(6.283*r());let q=[1,1,20];const f=([x,y,z])=>[10*(y-x),x*(28-z)-y,x*y-8/3*z];for(let i=0;i<20000;i++){const d=f(q);q=q.map((v,j)=>v+.002*d[j])}const e=F('eps',1.5);for(let i=0;i<NP;i++)a.set([q[0]+e*g(),q[1]+e*g(),q[2]+e*g(),0],i*4);dev.queue.writeBuffer(pos,0,a)}
const mI=await mod('step',`@group(0)@binding(0)var<storage,read_write>p:array<vec4f>;fn f(q:vec3f)->vec3f{return vec3f(10.*(q.y-q.x),q.x*(28.-q.z)-q.y,q.x*q.y-8./3.*q.z);}
@compute @workgroup_size(64)fn main(@builtin(global_invocation_id)g:vec3u){let i=g.x+g.y*64u*1024u;if(i>=${NP}u){return;}var q=p[i].xyz;let h=.005;for(var k=0;k<50;k++){let a=f(q);let b=f(q+.5*h*a);let c=f(q+.5*h*b);let d=f(q+h*c);q+=h/6.*(a+2.*b+2.*c+d);}p[i]=vec4f(q,length(f(q)));}`);
const cp=m=>dev.createComputePipelineAsync({layout:'auto',compute:{module:m}});const bg=(p,o)=>dev.createBindGroup({layout:p.getBindGroupLayout(0),entries:Object.entries(o).map(([k,v])=>({binding:+k,resource:v.size!==undefined&&v.usage!==undefined?{buffer:v}:v}))});
const wx=Math.min(1024,Math.ceil(NP/64)),wy=Math.ceil(NP/65536);
const pI=await cp(mI),bI=bg(pI,{0:pos});const step=async k=>{for(let i=0;i<k;i++){const e=dev.createCommandEncoder(),p=e.beginComputePass();p.setPipeline(pI);p.setBindGroup(0,bI);p.dispatchWorkgroups(wx,wy);p.end();dev.queue.submit([e.finish()]);if(i%4==3)await dev.queue.onSubmittedWorkDone()}};
// density: lamp-space grid for shade inside the cloud, one flat map for its shadow, one straight down for settled dust
const mD=await mod('density',UN+`@group(0)@binding(1)var<storage,read>p:array<vec4f>;@group(0)@binding(2)var<storage,read_write>g:array<atomic<u32>>;@group(0)@binding(3)var<storage,read_write>s:array<atomic<u32>>;@group(0)@binding(4)var<storage,read_write>f:array<atomic<u32>>;
@compute @workgroup_size(64)fn main(@builtin(global_invocation_id)q:vec3u){let i=q.x+q.y*65536u;if(i>=${NP}u){return;}let w=place(p[i].xyz);let l=lsp(w);if(all(l>vec3f(0.))&&all(l<vec3f(1.))){let c=vec3u(l*vec3f(f32(GN),f32(GN),f32(GD)));atomicAdd(&g[c.x+GN*(c.y+GN*c.z)],1u);let d=vec2u(l.xy*f32(SN));atomicAdd(&s[d.x+SN*d.y],1u);}
let v=vec2u(clamp(w.xz/(2.*EXT)+.5,vec2f(0),vec2f(.999))*f32(SN));atomicAdd(&f[v.x+SN*v.y],1u);}`);
const mA=await mod('sum',UN+`@group(0)@binding(1)var<storage,read>g:array<u32>;@group(0)@binding(2)var<storage,read_write>o:array<f32>;
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)q:vec3u){var a=0.*u.view.x;for(var z=i32(GD)-1;z>=0;z--){let i=q.x+GN*(q.y+GN*u32(z));o[i]=a;a+=f32(g[i]);}}`);
const TB=GPUTextureUsage,tx=()=>dev.createTexture({size:[SN,SN],format:'rgba16float',usage:TB.STORAGE_BINDING|TB.TEXTURE_BINDING}),t1=tx();
const mB=await mod('soft',UN+`@group(0)@binding(1)var<storage,read>s:array<u32>;@group(0)@binding(2)var<storage,read>f:array<u32>;@group(0)@binding(3)var o:texture_storage_2d<rgba16float,write>;
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)q:vec3u){var a=vec3f(0);var w=vec3f(0);for(var y=-7;y<=7;y++){for(var x=-7;x<=7;x++){let c=clamp(vec2i(q.xy)+vec2i(x,y),vec2i(0),vec2i(i32(SN)-1));let i=u32(c.x)+SN*u32(c.y);let r=f32(x*x+y*y);let k=vec3f(exp(-r/5.),exp(-r/26.),exp(-r/4.));a+=k*vec3f(f32(s[i]),f32(s[i]),f32(f[i]));w+=k;}}let k=${(1.2e6/NP).toFixed(5)};textureStore(o,q.xy,vec4f(a/w*k,1.*u.view.x/u.view.x));}`);
const [pD,pA,pB]=await Promise.all([mD,mA,mB].map(cp));const bD=bg(pD,{0:ub,1:pos,2:grid,3:sh,4:fl}),bA=bg(pA,{0:ub,1:grid,2:opt}),bB=bg(pB,{0:ub,1:sh,2:fl,3:t1.createView()});
const SH=UN+/*wgsl*/`const G=.0055;fn cam3()->mat3x3f{let f=normalize(u.tgt.xyz-u.cam.xyz);let r=normalize(cross(vec3f(0,1,0),f));return mat3x3f(r,cross(f,r),f);}
const SUN=vec3f(1.,.87,.68)*4.9;const SKY=vec3f(.56,.68,.95)*.62;const BNC=vec3f(.9,.6,.38)*.10;
fn tm(x:vec3f)->vec3f{let c=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),vec3f(0),vec3f(1));return select(1.055*pow(c,vec3f(1./2.4))-.055,12.92*c,c<vec3f(.0031308));}`;
const mG=await mod('bed',SH+`@group(0)@binding(1)var t:texture_2d<f32>;@group(0)@binding(2)var s:sampler;
struct V{@builtin(position)p:vec4f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{return V(vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,.99999,1));}
fn hs(p:vec2f)->vec2f{return h2(vec2u(vec2i(p)+vec2i(100000)));}
fn lay(p:vec2f)->f32{return textureSampleLevel(t,s,p/(2.*EXT)+.5,0.).b*u.misc.z;}
fn hgt(p:vec2f)->f32{return .05*(1.-exp(-lay(p)*.35))+.006*sin(p.x*3.1+1.3*sin(p.y*2.3))*sin(p.y*2.7+p.x);}
@fragment fn fs(v:V)->@location(0)vec4f{let R=u.view.xy;let m=cam3();let xy=vec2f(v.p.x-.5*R.x,.5*R.y-v.p.y)/(.5*R.y);let d=normalize(m*vec3f(xy,u.cam.w));let z=u.cam.y/max(-d.y,.02);let p=u.cam.xyz+d*z;let px=z/(.5*R.y*u.cam.w);let l=lamp();
 let e=max(.006,px);var n=normalize(vec3f(hgt(p.xz-vec2f(e,0))-hgt(p.xz+vec2f(e,0)),2.*e,hgt(p.xz-vec2f(0,e))-hgt(p.xz+vec2f(0,e))));
 let q=p.xz/G;let b=floor(q);var bd=9.;var b2=9.;var id=vec2f(0);for(var y=-1;y<=1;y++){for(var x=-1;x<=1;x++){let c=b+vec2f(f32(x),f32(y));let r=c+.5+(hs(c)-.5)*.86-q;let dd=dot(r,r);if(dd<bd){b2=bd;bd=dd;id=c;}else if(dd<b2){b2=dd;}}}
 let r=hs(id+vec2f(7000.,300.));let r2=hs(id+vec2f(91.,5000.));let vis=clamp(G/px*.95-1.05,0.,1.);let gc=(id+.5+(hs(id)-.5)*.86)*G;let off=p.xz-gc;n=normalize(n+(vec3f(r.x-.5,0.,r.y-.5)*.55+vec3f(off.x,0.,off.y)/G*.75)*vis);
 var alb=u.pig[3].rgb*.92;let cov=1.-exp(-lay(gc)*.55);let on=select(0.,1.,r2.x<cov);alb=mix(alb,select(u.pig[1].rgb,u.pig[2].rgb,gc.x*cos(u.misc.x)+gc.y*sin(u.misc.x)>0.),on);
 alb*=1.+(r2.y-.5)*.34*vis;alb*=mix(1.,smoothstep(0.,.34,sqrt(b2)-sqrt(bd))*.45+.62,vis);
 let c=lsp(p);var den=0.;if(all(c.xy>vec2f(0))&&all(c.xy<vec2f(1.))){let k=textureSampleLevel(t,s,c.xy,0.).rg;den=mix(k.r,k.g,clamp((.5-c.z)*1.1,0.,1.));}let vv=exp(-den*u.misc.w);
 let cd=alb*(SUN*max(dot(n,l),0.)*vv+SKY*(.55+.45*n.y)+BNC);let hv=normalize(l-d);let gl=pow(max(dot(n,hv),0.),70.)*step(.9,r.x)*vis;
 let q2=v.p.xy/R;let vg=1.-.34*pow(length((q2-vec2f(.42,.5))*vec2f(1.1,1.)),2.2);return vec4f(tm((cd+vec3f(1.,.9,.72)*gl*vv*1.6)*.6*vg),1);}`);
const mP=await mod('dust',SH+`@group(0)@binding(1)var<storage,read>p:array<vec4f>;@group(0)@binding(2)var<storage,read>o:array<f32>;
fn od(c:vec3i)->f32{let g=vec3u(clamp(c,vec3i(0),vec3i(i32(GN)-1,i32(GN)-1,i32(GD)-1)));return o[g.x+GN*(g.y+GN*g.z)];}
fn deep(l:vec3f)->f32{let g=l*vec3f(f32(GN),f32(GN),f32(GD))-.5;let b=vec3i(floor(g));let f=fract(g);var a=0.;for(var i=0;i<8;i++){let c=vec3i(i&1,(i>>1)&1,i>>2);let w=mix(1.-f,f,vec3f(c));a+=od(b+c)*w.x*w.y*w.z;}return a;}
struct V{@builtin(position)p:vec4f,@location(0)c:vec2f,@location(1)@interpolate(flat)a:vec3f,@location(2)@interpolate(flat)s:f32,@location(3)@interpolate(flat)r:vec2f};
@vertex fn vs(@builtin(vertex_index)i:u32,@builtin(instance_index)k:u32)->V{let q=p[k];let w=place(q.xyz);let m=cam3();let c=vec2f(f32(i&1u),f32(i>>1u))*2.-1.;let r=h2(vec2u(k,17u));let v=transpose(m)*(w-u.cam.xyz);let e=v.xy+c*G*(.45+.25*r.x);let R=u.view.xy;var O:V;O.p=vec4f(e.x*u.cam.w*R.y/R.x,e.y*u.cam.w,(v.z-.5)*1.02,v.z);O.c=c;
 let l=lsp(w)+vec3f((r-.5)/f32(GN)*1.5,0.);O.s=exp(-deep(l+vec3f(0.,0.,2.5/f32(GD)))*${(1.2e6/NP).toFixed(5)}*u.m2.x);
 let lob=q.x+3.*(r.y-.5);var a=select(u.pig[1].rgb,u.pig[2].rgb*1.35,lob>0.);if(r.x>.86){a=u.pig[0].rgb;}if(u.m2.y>.5){a=select(u.pig[0].rgb,u.pig[1].rgb,r.x>.7);}O.a=a*(.85+.3*r.y);O.r=r;return O;}
@fragment fn fs(v:V)->@location(0)vec4f{let d=dot(v.c,v.c);if(d>1.){discard;}let m=cam3();let n=normalize(m*vec3f(v.c,-sqrt(1.-d)));let l=lamp();let t=max(dot(n,l),0.)*.75+.18;let cd=v.a*(SUN*t*v.s+SKY*(.6+.4*n.y)*(.35+.65*v.s)+BNC);let q2=v.p.xy/u.view.xy;let vg=1.-.34*pow(length((q2-vec2f(.42,.5))*vec2f(1.1,1.)),2.2);return vec4f(tm(cd*.6*vg),1);}`);
const cv=document.getElementById('c'),cx=cv.getContext('webgpu'),fmt=navigator.gpu.getPreferredCanvasFormat();cx.configure({device:dev,format:fmt});const W=cv.width=Math.round(innerWidth*devicePixelRatio),Hh=cv.height=Math.round(innerHeight*devicePixelRatio);
const ms=dev.createTexture({size:[W,Hh],format:fmt,sampleCount:4,usage:16}),dp=dev.createTexture({size:[W,Hh],format:'depth32float',sampleCount:4,usage:16});
const rp=(m,w,c,topology)=>dev.createRenderPipelineAsync({layout:'auto',vertex:{module:m},fragment:{module:m,targets:[{format:fmt}]},primitive:{topology},multisample:{count:4},depthStencil:{format:'depth32float',depthWriteEnabled:w,depthCompare:c}});
const pG=await rp(mG,false,'always','triangle-list'),pP=await rp(mP,true,'less','triangle-strip');const sm=dev.createSampler({magFilter:'linear',minFilter:'linear'});
const bG=bg(pG,{0:ub,1:t1.createView(),2:sm}),bP=bg(pP,{0:ub,1:pos,2:opt});
const qs=TS&&dev.createQuerySet({type:'timestamp',count:2}),qb=TS&&dev.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),rb=TS&&dev.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});
const times=[];async function frame(yaw){U.set([W,Hh],16);U.set([F('cx',.15),F('cy',2.0),F('cz',-3.5),F('foc',2.0)],20);U.set([F('tx',.42),F('ty',.55),F('tz',0),0],24);U.set([F('el',38)*Math.PI/180,F('az',132)*Math.PI/180],28);U.set([yaw,F('lift',.12),F('lay',0),F('k',.13)],32);U.set([F('self',.03),F('mono',0)],36);dev.queue.writeBuffer(ub,0,U);
 const e=dev.createCommandEncoder();for(const b of[grid,sh,fl])e.clearBuffer(b);const c=e.beginComputePass(TS?{timestampWrites:{querySet:qs,beginningOfPassWriteIndex:0}}:{});c.setPipeline(pD);c.setBindGroup(0,bD);c.dispatchWorkgroups(wx,wy);c.setPipeline(pA);c.setBindGroup(0,bA);c.dispatchWorkgroups(GN/8,GN/8);c.setPipeline(pB);c.setBindGroup(0,bB);c.dispatchWorkgroups(SN/8,SN/8);c.end();
 const p=e.beginRenderPass({colorAttachments:[{view:ms.createView(),resolveTarget:cx.getCurrentTexture().createView(),loadOp:'clear',storeOp:'discard'}],depthStencilAttachment:{view:dp.createView(),depthLoadOp:'clear',depthClearValue:1,depthStoreOp:'discard'},...(TS?{timestampWrites:{querySet:qs,endOfPassWriteIndex:1}}:{})});p.setPipeline(pG);p.setBindGroup(0,bG);p.draw(3);p.setPipeline(pP);p.setBindGroup(0,bP);p.draw(4,NP);p.end();
 if(TS){e.resolveQuerySet(qs,0,2,qb,0);e.copyBufferToBuffer(qb,0,rb,0,16)}dev.queue.submit([e.finish()]);if(TS){await rb.mapAsync(1);const a=new BigUint64Array(rb.getMappedRange());times.push(Number(a[1]-a[0])/1e6);rb.unmap()}}
await step(Math.round(F('t',6)/.25));for(let i=0;i<12;i++){await frame(F('yaw',2.2));await new Promise(requestAnimationFrame)}
times.sort((a,b)=>a-b);R.ms=[times[6],times[11]];R.n=NP;R.ready=true;
if(Q.has('spin')){const t0=performance.now();const L=async()=>{await frame(F('yaw',2.2)+(performance.now()-t0)/1000*.07);requestAnimationFrame(L)};L()}
