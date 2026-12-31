// Look test 3: Magnets and Pendulum, after board round 3. Not the engine.
// ?shot=T holds at T seconds; ?q scale; ?perf=1 GPU ms; ?user=1 starts with a visitor already here.
import{GR,N,H,MAG,STEP,SPEED,rk,near,caught,centre,grainAt,run}from'./model.mjs';import SCENE_SRC from'./scene.wgsl.js';
const Q=new URLSearchParams(location.search),F=(k,d)=>+(Q.get(k)??d),errs=[],t00=performance.now();let dead=0;window.R={errs};
const ad=await navigator.gpu?.requestAdapter({powerPreference:'high-performance'});if(!ad){document.body.textContent=isSecureContext?'This needs a browser with WebGPU.':'This needs https: browsers only allow WebGPU on a secure page.';throw 0}
const HTS=ad.features.has('timestamp-query'),dev=await ad.requestDevice({requiredFeatures:HTS?['timestamp-query']:[]});
dev.addEventListener('uncapturederror',e=>{errs.push(e.error.message);console.error(e.error.message)});dev.lost.then(i=>{errs.push('lost '+i.message);dead=1;const k=+sessionStorage.lost||0;if(Date.now()-k>3e4){sessionStorage.lost=Date.now();setTimeout(()=>location.reload(),600)}}); // rebuild once; never pretend to run
const mod=async(l,code)=>{const m=dev.createShaderModule({label:l,code}),b=(await m.getCompilationInfo()).messages.filter(x=>x.type=='error');if(b.length){errs.push(...b.map(x=>l+':'+x.lineNum+' '+x.message));console.error(errs.join('\n'));throw Error(errs.join('\n'))}return m};
const lch=(L,C,h)=>{h*=Math.PI/180;const a=C*Math.cos(h),b=C*Math.sin(h),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(v=>Math.max(v,0))};
// ---------- uniforms, textures, shared shader parts
const U=new Float32Array(4*48),TB=GPUTextureUsage,BU=GPUBufferUsage,ub=dev.createBuffer({size:U.byteLength,usage:BU.UNIFORM|BU.COPY_DST});
[lch(.86,.075,86),lch(.56,.155,35),lch(.42,.10,258),lch(F('bl',.57),.02,60)].forEach((c,i)=>U.set(c,i*4));
const M3=`array<vec2f,3>(${MAG.map(m=>`vec2f(${m})`).join()})`;
const UN=`struct U{pig:array<vec4f,4>,view:vec4f,cam:vec4f,tgt:vec4f,lamp:vec4f,b0:vec4f,b1:vec4f,misc:vec4f,patches:array<vec4f,32>};@group(0)@binding(0)var<uniform>u:U;const H=${H};const N=${N}.;
fn h2(p:vec2u)->vec2f{var v=p*vec2u(1664525u,1013904223u)+vec2u(1013904223u,1664525u);v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=(v>>vec2u(16u));v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=(v>>vec2u(16u));return vec2f(v)/4294967295.;}
fn hs(p:vec2f)->vec2f{return h2(vec2u(vec2i(p)+vec2i(100000)));}`;
const VS='@vertex fn vs(@builtin(vertex_index)i:u32)->@builtin(position)vec4f{return vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,0,1);}';
// height of the bed: relief (long wanderings lie lower), furrows, and a different shape pressed round each hill
const GROUND=`@group(0)@binding(1)var t:texture_2d<f32>;@group(0)@binding(2)var s:sampler;@group(0)@binding(3)var gt:texture_2d<f32>;@group(0)@binding(4)var ft:texture_2d<f32>;
fn uv(p:vec2f)->vec2f{return p/(2.*H)+.5;}
// how far each place has filled; and the ground rises only where colour has landed, so bare sand keeps the secret
fn laid(p:vec2f)->f32{return min(max(u.misc.x*(1.-smoothstep(3.1,4.7,length(p))),textureSampleLevel(ft,s,uv(p),0.).r),.8);}
fn hill(p:vec2f)->f32{var m=${M3};var f=0.;for(var i=0;i<3;i++){f=max(f,1.-smoothstep(${F('h0',.02)},${F('h1',.42)},distance(p,m[i])));}return f;}
fn dome(p:vec2f)->f32{var m=${M3};var d=9.;for(var i=0;i<3;i++){d=min(d,distance(p,m[i]));}return ${F('cap',-.075)}+${F('dome',.05)}*exp(-d*d/${F('hw',.05)});}
fn relief(p:vec2f,l:f32)->f32{let g=smoothstep(0.,.7,max(u.misc.x*(1.-smoothstep(3.1,4.7,length(p))),hill(p)*.7));let q=.3*textureSampleLevel(ft,s,uv(p),0.).r;return (mix(dome(p),textureSampleLevel(t,s,uv(p),l).a,u.tgt.w)+.115)*u.misc.y*max(g,q*q*3.);}
fn mark(p:vec2f)->f32{var m=${M3};let a=abs(length(p-m[0])-.27);var q=p-m[1];let k=1.7320508;q.x=abs(q.x)-.30;q.y=q.y+.30/k;if(q.x+k*q.y>0.){q=vec2f(q.x-k*q.y,-k*q.x-q.y)/2.;}q.x-=clamp(q.x,-.60,0.);let b=length(q);let e=abs(p-m[2])-vec2f(.24);let c=abs(length(max(e,vec2f(0)))+min(max(e.x,e.y),0.));
 return -.020*(1.-smoothstep(.006,.022,min(a,min(b,c))));}
fn furrow(p:vec2f)->f32{let k=textureSampleLevel(gt,s,uv(p),0.).r;return min(-.036*smoothstep(.40,.95,k)+.017*smoothstep(.08,.40,k)*(1.-smoothstep(.40,.72,k)),mark(p));}
`.replace('return min(-.036','let f=-.036').replace(',mark(p));',';return f*(1.-.8*hill(p))+mark(p)*(1.-smoothstep(.1,.5,k));');
const tex=(w,h,f,g,m=1)=>dev.createTexture({size:[w,h],format:f,usage:g,mipLevelCount:m}),RT=TB.RENDER_ATTACHMENT|TB.TEXTURE_BINDING,ST=TB.STORAGE_BINDING|TB.TEXTURE_BINDING;
const MIPS=6,raw=tex(N,N,'rgba16float',ST),bed=tex(N,N,'rgba16float',ST|TB.COPY_SRC,MIPS),groove=tex(2048,2048,'r16float',RT),fillT=tex(256,256,'r8unorm',RT|TB.COPY_SRC),fillB=tex(256,256,'r8unorm',TB.TEXTURE_BINDING|TB.COPY_DST),kept=tex(N,N,'r8unorm',TB.TEXTURE_BINDING|TB.COPY_DST),hmT=tex(2048,2048,'r16float',RT),sm=dev.createSampler({magFilter:'linear',minFilter:'linear',mipmapFilter:'linear'});
// ---------- the map: one swing per grain, from that grain's own centre
const mMap=await mod('map',UN+`@group(0)@binding(1)var o:texture_storage_2d<rgba16float,write>;@group(0)@binding(2)var<uniform>Y0:vec4u;
fn ac(p:vec2f,v:vec2f)->vec2f{var a=-.5*p-.2*v;var m=${M3};for(var i=0;i<3;i++){let d=m[i]-p;let r=dot(d,d)+.0625;a+=d/(r*sqrt(r));}return a;}
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)q:vec3u){let g=q.xy+vec2u(0,Y0.x);let id=vec2f(g)-N*.5;let w=(id+.5+(hs(id)-.5)*.86)*${GR};var p=w;var v=vec2f(0);var L=0.;let h=${STEP};
for(var i=0;i<1400;i++){let k1=ac(p,v);let v2=v+.5*h*k1;let k2=ac(p+.5*h*v,v2);let v3=v+.5*h*k2;let k3=ac(p+.5*h*v2,v3);let v4=v+h*k3;let k4=ac(p+h*v3,v4);p+=h/6.*(v+2.*v2+2.*v3+v4);v+=h/6.*(k1+2.*k2+2.*k3+k4);L+=length(v)*h;}
var m=${M3};var b=0;var hd=9.;for(var i=0;i<3;i++){if(distance(p,m[i])<distance(p,m[b])){b=i;}hd=min(hd,distance(w,m[i]));}
let dl=L-length(w)*.9+.4;let e=log2(.5*(dl+sqrt(dl*dl+1.2))+.3);let c=u.pig[b].rgb*mix(1.12,.62,smoothstep(.2,3.6,e));
var y=-.16*tanh((e-1.3)*.55);let top=${F('cap',-.075)}+${F('dome',.05)}*exp(-hd*hd/${F('hw',.05)});let k=.02;let z=clamp(.5+.5*(top-y)/k,0.,1.);y=mix(top,y,z)-k*z*(1.-z); // hills are domes, not thorns
textureStore(o,g,vec4f(c,y));}`);
const mBl=await mod('blur',`@group(0)@binding(1)var o:texture_storage_2d<rgba16float,write>;@group(0)@binding(2)var a:texture_2d<f32>;
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){var s=0.;var w=0.;for(var y=-3;y<=3;y++){for(var x=-3;x<=3;x++){let k=exp(-f32(x*x+y*y)/3.5);s+=k*textureLoad(a,clamp(vec2i(g.xy)+vec2i(x,y),vec2i(0),vec2i(${N-1})),0).a;w+=k;}}textureStore(o,g.xy,vec4f(textureLoad(a,g.xy,0).rgb,s/w));}`);
const mMip=await mod('mip',`@group(0)@binding(1)var o:texture_storage_2d<rgba16float,write>;@group(0)@binding(2)var a:texture_2d<f32>;
@compute @workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){let q=g.xy*2u;textureStore(o,g.xy,.25*(textureLoad(a,q,0)+textureLoad(a,q+vec2u(1,0),0)+textureLoad(a,q+vec2u(0,1),0)+textureLoad(a,q+vec2u(1,1),0)));}`);
const cpipe=(m,l='auto')=>dev.createComputePipelineAsync({layout:l,compute:{module:m}});
const BAND=16,NB=N/BAND,yb=dev.createBuffer({size:256*NB,usage:BU.UNIFORM|BU.COPY_DST});{const y=new Uint32Array(64*NB);for(let i=0;i<NB;i++)y[64*i]=i*BAND;dev.queue.writeBuffer(yb,0,y)}
const lMap=dev.createBindGroupLayout({entries:[{binding:0,visibility:4,buffer:{}},{binding:1,visibility:4,storageTexture:{format:'rgba16float'}},{binding:2,visibility:4,buffer:{hasDynamicOffset:true}}]});
const gMap=dev.createBindGroup({layout:lMap,entries:[{binding:0,resource:{buffer:ub}},{binding:1,resource:raw.createView()},{binding:2,resource:{buffer:yb,size:16}}]});
let pMap,pBl,pMi,row=0,ready=0;const lvl=m=>bed.createView({baseMipLevel:m,mipLevelCount:1});
const mapPipes=Promise.all([cpipe(mMap,dev.createPipelineLayout({bindGroupLayouts:[lMap]})),cpipe(mBl),cpipe(mMip)]).then(a=>[pMap,pBl,pMi]=a);
const band=(e,i)=>{const p=e.beginComputePass();p.setPipeline(pMap);p.setBindGroup(0,gMap,[i*256]);p.dispatchWorkgroups(N/8,BAND/8);p.end()};
// one band a frame, then the smoothing and the smaller copies, one a frame
function mapStep(e){if(!pMap||row>=NB+MIPS)return;if(row<NB)band(e,row);else{const m=row-NB,q=m?pMi:pBl,p=e.beginComputePass(),z=Math.ceil((N>>m)/8);p.setPipeline(q);p.setBindGroup(0,dev.createBindGroup({layout:q.getBindGroupLayout(0),entries:[{binding:1,resource:lvl(m)},{binding:2,resource:m?lvl(m-1):raw.createView()}]}));p.dispatchWorkgroups(z,z);p.end()}row++}
// ---------- furrows
const MAXS=4096,sb=dev.createBuffer({size:MAXS*16,usage:BU.VERTEX|BU.COPY_DST});let segs=[];
const mSt=await mod('stamp',`struct V{@builtin(position)p:vec4f,@location(0)w:vec2f,@location(1)@interpolate(flat)s:vec4f};const W=.085;const H=${H};
@vertex fn vs(@builtin(vertex_index)i:u32,@location(0)s:vec4f)->V{let lo=min(s.xy,s.zw)-W;let hi=max(s.xy,s.zw)+W;let c=vec2f(f32(i&1u),f32(i>>1u));let w=mix(lo,hi,c);return V(vec4f(w.x/H,-w.y/H,0,1),w,s);}
@fragment fn fs(v:V)->@location(0)f32{let e=v.s.zw-v.s.xy;let t=clamp(dot(v.w-v.s.xy,e)/max(dot(e,e),1e-10),0.,1.);return max(1.-length(v.w-v.s.xy-e*t)/W,0.);}`);
const mDe=await mod('slump',VS+`@fragment fn fs()->@location(0)f32{return 0.;}`);
const mFi=await mod('fill',UN+VS+`@group(0)@binding(1)var base:texture_2d<f32>;@fragment fn fs(@builtin(position)q:vec4f)->@location(0)f32{let p=q.xy/256.*2.*H-H;var f=textureLoad(base,vec2i(q.xy),0).r;var m=${M3};for(var i=0;i<3;i++){f=max(f,1.05*(1.-smoothstep(.08,.34,distance(p,m[i]))));}
 for(var j=0;j<32;j++){let q=u.patches[j];if(q.z<=0.){continue;}let v=p-q.xy;let a=atan2(v.y,v.x);let w=1.+${F('rag',.22)}*(sin(a*3.+q.x*9.)*.6+sin(a*7.+q.y*13.)*.5+sin(a*13.+q.x*5.)*.35);let d=length(v)/(q.z*w);f=max(f,1.05*(.80*(1.-smoothstep(.25,.85,d))+.25*exp(-d*d*1.1)-.04)*q.w);}return f;}`);
const mHm=await mod('height',UN+VS+GROUND+`@fragment fn fs(@builtin(position)q:vec4f)->@location(0)f32{let p=q.xy/2048.*2.*H-H;return relief(p,.3)+furrow(p);}`);
const mSh=await mod('scene',UN+GROUND+`const TOP=.27;const LOW=-.36;const NS=14;const MG=${M3};const MSTEP=${F('steps',22)};`+SCENE_SRC);
const mPk=await mod('pick',UN+GROUND+`const TOP=.27;const LOW=-.36;const NS=14;const MG=${M3};const MSTEP=22;`+SCENE_SRC+`@group(0)@binding(7)var<uniform>at:vec4f;
@fragment fn pk(@builtin(position)v:vec4f)->@location(0)vec4f{let o=u.cam.xyz;let f=normalize(u.tgt.xyz-o);let r=normalize(cross(vec3f(0,1,0),f));let up=cross(f,r);let d=normalize(f*u.cam.w+r*at.x+up*at.y);let z=march(o,d,120);return vec4f(o+d*min(z,99.),z);}`);
const mPo=await mod('post',UN+VS+`@group(0)@binding(1)var a:texture_2d<f32>;@group(0)@binding(2)var s:sampler;
fn tm(x:vec3f)->vec3f{return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),vec3f(0),vec3f(1));}
fn coc(z:f32)->f32{return clamp(abs(z-u.misc.z)/z*u.misc.w-.25,0.,1.)*7.*u.view.y/1440.;}
@fragment fn fs(@builtin(position)v:vec4f)->@location(0)vec4f{let q=v.xy/u.view.xy;let m=textureSampleLevel(a,s,q,0.);let r=coc(m.a);var c=m.rgb;var w=1.;if(r>.02){let j=h2(vec2u(v.xy)).x*6.283;for(var i=0;i<12;i++){let k=sqrt((f32(i)+.5)/12.)*r;let th=f32(i)*2.39996+j;let e=textureSampleLevel(a,s,q+vec2f(cos(th),sin(th))*k/u.view.xy,0.);let ok=select(0.,1.,coc(e.a)>=k*.6);c+=min(e.rgb,vec3f(6.))*ok;w+=ok;}}c/=w;
 let vg=1.-.30*pow(length((q-vec2f(.42,.45))*vec2f(1.1,1.)),2.2);c=tm(c*${F('exp',.72)}*vg);let g=select(1.055*pow(c,vec3f(1./2.4))-.055,12.92*c,c<vec3f(.0031308));return vec4f(g+(h2(vec2u(v.xy)).x-.5)/255.,1);}`);
const cv=document.getElementById('c'),cx=cv.getContext('webgpu'),fmt=navigator.gpu.getPreferredCanvasFormat();cx.configure({device:dev,format:fmt});
const rp=(m,format,x={})=>dev.createRenderPipelineAsync({layout:'auto',vertex:{module:m,buffers:x.buffers},primitive:{topology:x.top??'triangle-list'},fragment:{module:m,targets:[{format,blend:x.blend}]}});
const[pSt,pDe,pFi,pHm,pSh,pPo]=await Promise.all([rp(mSt,'r16float',{top:'triangle-strip',buffers:[{arrayStride:16,stepMode:'instance',attributes:[{shaderLocation:0,offset:0,format:'float32x4'}]}],blend:{color:{operation:'max',srcFactor:'one',dstFactor:'one'},alpha:{}}}),
 rp(mDe,'r16float',{blend:{color:{operation:'add',srcFactor:'zero',dstFactor:'constant'},alpha:{}}}),rp(mFi,'r8unorm'),rp(mHm,'r16float'),rp(mSh,'rgba16float'),rp(mPo,fmt)]);
const res=[{buffer:ub},bed.createView(),sm,groove.createView(),fillT.createView(),hmT.createView(),kept.createView()].map((resource,binding)=>({binding,resource})),bg=(p,n)=>dev.createBindGroup({layout:p.getBindGroupLayout(0),entries:res.slice(0,n)});
const bFi=dev.createBindGroup({layout:pFi.getBindGroupLayout(0),entries:[res[0],{binding:1,resource:fillB.createView()}]}),bHm=bg(pHm,5),bSh=bg(pSh,7);let shrink=1,hdr,bPo,W=0,Hh=0;
function size(){const dpr=devicePixelRatio||1,cw=innerWidth*dpr,ch=innerHeight*dpr,k=Math.min(1,Math.sqrt(F('px',3.7e6)/(cw*ch)))*F('q',1)*shrink,w=Math.round(cw*k),h=Math.round(ch*k);if(w==W&&h==Hh)return;W=cv.width=w;Hh=cv.height=h;hdr?.destroy();hdr=tex(W,Hh,'rgba16float',RT);bPo=dev.createBindGroup({layout:pPo.getBindGroupLayout(0),entries:[res[0],{binding:1,resource:hdr.createView()},res[2]]})}
// ---------- the telling
const atB=dev.createBuffer({size:16,usage:BU.UNIFORM|BU.COPY_DST}),pkT=tex(1,1,'rgba32float',TB.RENDER_ATTACHMENT|TB.COPY_SRC),pPk=await dev.createRenderPipelineAsync({layout:'auto',vertex:{module:mPk,entryPoint:'vs'},fragment:{module:mPk,entryPoint:'pk',targets:[{format:'rgba32float'}]}}),bPk=dev.createBindGroup({layout:pPk.getBindGroupLayout(0),entries:[res[0],res[2],res[5],{binding:7,resource:{buffer:atB}}]});
async function pickAt(cxp,cyp){dev.queue.writeBuffer(atB,0,new Float32Array([(cxp*2-innerWidth)/innerHeight,1-cyp/innerHeight*2,0,0]));const rb=dev.createBuffer({size:256,usage:BU.MAP_READ|BU.COPY_DST}),e=dev.createCommandEncoder();draw(e,pkT.createView(),pPk,bPk);e.copyTextureToBuffer({texture:pkT},{buffer:rb,bytesPerRow:256},[1,1]);dev.queue.submit([e.finish()]);await rb.mapAsync(1);const a=[...new Float32Array(rb.getMappedRange(0,16))];rb.destroy();return a[3]<90?[a[0],a[2]]:null}R.pickAt=pickAt;
const el=i=>document.getElementById(i),shot=Q.has('shot');let words='';
const say=(()=>{let tm;return s=>{if(s==words)return;words=s;clearTimeout(tm);el('w').style.opacity=0;if(s)tm=setTimeout(()=>{el('w').textContent=s;el('w').style.opacity=1},shot?0:700)}})();
const bobs=[null,null],patches=[];let T=0,total=0,fill=0,want=0,slump=1,dirty=1,user=0,pause=false,guess=-1,drops=0,uT=0;
const FULL=.75,PAIR=[[-300,136],[-299,136]],ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const hOf=(x,y)=>.33+(x*x+y*y)/14;
function step(b){b.p=b.s;b.s=rk(b.s);segs.push([b.p[0],b.p[1],b.s[0],b.s[1]]);if(!b.done&&caught(b.s)){b.done=true;b.m=near(b.s);{const g=grainAt(...b.o);dev.queue.writeTexture({texture:kept,origin:[g.i+N/2,g.j+N/2]},new Uint8Array([255]),{},[1,1])}patches.push({x:b.o[0],y:b.o[1],r:.8,t:T});total++;(R.log??=[]).push([+T.toFixed(1),b.i,b.m]);b.on?.(b.m)}}
// Nothing let go is ever thrown away: if its place is needed, its swing is finished at once, furrow, colour and all.
const finish=b=>{for(let k=0;b&&!b.done&&k<4000;k++)step(b)};
function drop(i,x,y,on){finish(bobs[i]);const s=[x,y,0,0];bobs[i]={i,s,p:s,o:[x,y],a:0,hold:.7,q:0,done:false,on};drops++}
const dropG=(i,g,on)=>drop(i,...centre(...g),on);
const ghost=(x,y)=>{const g=el('g'),p=proj([x,0,y]);g.style.left=p[0]+'px';g.style.top=p[1]+'px';g.classList.remove('go');void g.offsetWidth;g.classList.add('go')};
const cues=[[0,()=>{dropG(0,PAIR[0],()=>say(''));bobs[0].hold=0;bobs[0].a=1}],[1.6,()=>say('Where will it stop?')],[8,()=>{say('Again. Almost.');dropG(1,PAIR[1])}],[14.5,()=>{say('');want=FULL}],[25,()=>ghost(1.35,.9)],[26,()=>{const g=grainAt(1.35,.9);drop(0,g.x,g.y)}],[33,()=>say('Let go here, and this colour is where it stops.')],[43,()=>say('')],
 [49.5,()=>{say('Three colours meet here.');dropG(0,[0,0])}],[57,()=>{say('One grain to the side.');dropG(1,[1,0])}],[68,()=>{say('');want=0}]];
[[-1.9,-.2],[.35,1.9],[2.1,-.5],[-1.2,1.7],[.1,-1.35]].forEach(([x,y],i)=>cues.push([75+i*9,()=>{if(!i)say('Your turn.');ghost(x,y)}],[76+i*9,()=>{const g=grainAt(x,y);drop(i&1,g.x,g.y)}]));
let ci=0;
let ebb=1e9;
function sim(dt){T+=dt;if(T>ebb){ebb=1e9;want=0}while(ci<cues.length&&T>=cues[ci][0]&&!user)cues[ci++][1]();
 if(want>fill)fill=Math.min(want,fill<.1?Math.max(fill,.004)*Math.exp(dt*.42):fill+dt*.055);else if(want<fill)fill=Math.max(want,fill-dt*.095);
 for(const b of bobs){if(!b)continue;b.a=Math.min(1,b.a+dt*2.5);if(b.hold>0){b.hold-=dt;continue}if(b.rest)continue;b.q+=dt*SPEED;while(b.q>=STEP){b.q-=STEP;step(b)}const m=b.done&&MAG[b.m];if(m&&Math.hypot(b.s[2],b.s[3])<.002&&Math.hypot(b.s[0]-m[0],b.s[1]-m[1])<.1){b.rest=1;b.p=b.s}}
 slump*=Math.exp(-dt/70)}
const sub=(a,b)=>a.map((v,i)=>v-b[i]),nrm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const basis=()=>{const f=nrm(sub(cam.t,cam.o)),r=nrm(crs([0,1,0],f));return[f,r,crs(f,r)]};
const proj=p=>{const[f,r,up]=basis(),d=sub(p,cam.o),z=dot(d,f);return[innerWidth/2+dot(d,r)/z*cam.f*innerHeight/2,innerHeight/2-dot(d,up)/z*cam.f*innerHeight/2]};
cv.addEventListener('pointerdown',async e=>{const p=await pickAt(e.clientX,e.clientY);if(!p||Math.hypot(...p)>4)return;
 if(!user){user=1;uT=1e9;uC=[...camNow];want=fill>.05?FULL:0;say('');el('m').style.display='block'} // the first touch ends the show for good
 const h=MAG.findIndex(m=>Math.hypot(m[0]-p[0],m[1]-p[1])<.22),sw=bobs.find(b=>b&&!b.done);
 if(h>=0&&sw){say('This one?');const was=sw.on;sw.on=m=>{was?.(m);say(m==h?'Yes.':'Not this time.');guess=-1};return}
 const g=grainAt(...p),i=!bobs[0]||bobs[0].done||(bobs[1]&&!bobs[1].done&&drops%2==0)?0:1;drop(i,g.x,g.y,()=>{R.mine=(R.mine??0)+1;if(uT>1e8){uT=T+.6;ebb=T+3}if(R.mine==1){say('Now almost the same place.');setTimeout(()=>words.startsWith('Now')&&say(''),9000)}if(R.mine==2)say('')});if(e.shiftKey)drop(1-i,...centre(g.i+1,g.j))});
addEventListener('keydown',e=>{if(e.key==' '){pause=!pause;e.preventDefault()}if(e.key=='m')toggle()});const toggle=()=>{want=want?0:FULL;ebb=1e9};el('m').addEventListener('click',toggle);
// ---------- camera: low and close, up to see it all, then down to where three colours meet
const cam={o:[0,1.25,-1.47],t:[0,-.02,.15],f:1.75},LOWC=[0,1.25,-1.47,0,.15,1.75],MID=[0,2.1,-1.96,0,.1,2],HIGH=[0,3.35,-2.45,0,.06,2.25],MEET=(Q.get('meet')??'.12,1,-1.34,.12,.04,1.9').split(',').map(Number),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const path=[[0,LOWC],[17,LOWC],[26,MID],[36,HIGH],[41,HIGH],[50,MEET],[66,MEET],[75,HIGH]];let camNow=LOWC,uC=LOWC;
function camera(){let c;if(user)c=mix(uC,HIGH,calm?1:ease((T-uT)/6));else{let i=path.findLastIndex(k=>k[0]<=T);const a=path[i],b=path[i+1];c=b?mix(a[1],b[1],calm?0:ease((T-a[0])/(b[0]-a[0]))):a[1]}
 if(Q.has('cam'))c=Q.get('cam').split(',').map(Number);camNow=c;const a=.02*Math.sin(T*6.283/47),s=Math.sin(a),k=Math.cos(a);cam.o=[c[0]*k-c[2]*s,c[1],c[0]*s+c[2]*k];cam.t=[c[3],-.02,c[4]];cam.f=c[5]*Math.min(1,innerWidth/innerHeight/1.25)}
let was='';
function put(){const now=ready+'|'+fill+'|'+total+'|'+(patches.length&&T-patches.at(-1).t<4.1?T:0);if(now!=was){was=now;dirty=1}
 U.set([W,Hh,0,0],16);U.set([...cam.o,cam.f],20);U.set([...cam.t,ready],24);U.set([F('el',14)*Math.PI/180,(F('az',132)+2.5*Math.sin(T/21))*Math.PI/180,F('fall',.6),F('amb',.5)],28);
 bobs.forEach((b,i)=>{const s=b&&mix(b.p,b.s,b.rest?1:b.q/STEP);U.set(b?[s[0],hOf(s[0],s[1]),s[1],ease(b.a)]:[0,9,0,0],32+i*4)});
 U.set([Math.max(fill,F('fill',0)),F('rel',1.9),Math.hypot(...sub(cam.t,cam.o)),F('dof',2.2)],40);
 for(let i=0;i<32;i++){const p=patches[i],k=p?ease((T-p.t)/4):0;U.set(p?[p.x,p.y,.04+p.r*k,Math.min(1,(T-p.t)*3)]:[0,0,0,0],44+i*4)}dev.queue.writeBuffer(ub,0,U)}
// ---------- frames
const qs=HTS&&dev.createQuerySet({type:'timestamp',count:2}),qb=HTS&&dev.createBuffer({size:16,usage:BU.QUERY_RESOLVE|BU.COPY_SRC}),ms=[];let busy=0;
const draw=(e,view,p,b,x={})=>{const q=e.beginRenderPass({colorAttachments:[{view,loadOp:'clear',storeOp:'store'}],...x});q.setPipeline(p);q.setBindGroup(0,b);q.draw(3);q.end()};
function stamp(e){while(segs.length||slump<.985){const n=Math.min(segs.length,MAXS),p=e.beginRenderPass({colorAttachments:[{view:groove.createView(),loadOp:'load',storeOp:'store'}]});if(slump<.985){p.setPipeline(pDe);p.setBlendConstant([slump,slump,slump,slump]);p.draw(3);slump=1}if(n){dev.queue.writeBuffer(sb,0,new Float32Array(segs.slice(0,n).flat()));segs=segs.slice(n);p.setPipeline(pSt);p.setVertexBuffer(0,sb);p.draw(4,n)}p.end();dirty=1;if(segs.length)break}}
let extra=F('load',0);
function frame(){if(dead)return;size();ready=row>=NB+MIPS?Math.min(1,ready+.02):0;camera();put();const e=dev.createCommandEncoder(),tq=HTS&&Q.has('perf')&&!busy;mapStep(e);stamp(e);if(patches.length>28){e.copyTextureToTexture({texture:fillT},{texture:fillB},[256,256]);while(patches.length>8&&T-patches[0].t>4.5)patches.shift()}draw(e,fillT.createView(),pFi,bFi,tq?{timestampWrites:{querySet:qs,beginningOfPassWriteIndex:0}}:{});if(dirty){draw(e,hmT.createView(),pHm,bHm);dirty=0}
 draw(e,hdr.createView(),pSh,bSh);draw(e,cx.getCurrentTexture().createView(),pPo,bPo,tq?{timestampWrites:{querySet:qs,endOfPassWriteIndex:1}}:{});
 if(row>=NB+MIPS)for(let i=0;i<extra;i++)band(e,40+i);
 let rb;if(tq){busy=1;rb=dev.createBuffer({size:16,usage:BU.MAP_READ|BU.COPY_DST});e.resolveQuerySet(qs,0,2,qb,0);e.copyBufferToBuffer(qb,0,rb,0,16)}
 dev.queue.submit([e.finish()]);if(rb)rb.mapAsync(1).then(()=>{const a=new BigUint64Array(rb.getMappedRange());ms.push(Number(a[1]-a[0])/1e6);rb.destroy();busy=0})}
size();camera();put();
// for the checks: the colour index of a list of grains, read back from the drawn texture itself
R.colours=async list=>{const b=dev.createBuffer({size:N*N*8+0,usage:BU.COPY_DST|BU.MAP_READ}),e=dev.createCommandEncoder();e.copyTextureToBuffer({texture:bed},{buffer:b,bytesPerRow:N*8},[N,N]);dev.queue.submit([e.finish()]);await b.mapAsync(1);const a=new Uint16Array(b.getMappedRange()),hf=h=>((h>>15)?-1:1)*((h>>10)&31?2**(((h>>10)&31)-15)*(1+(h&1023)/1024):(h&1023)/2**24),pig=[0,1,2].map(i=>nrm([...U.slice(i*4,i*4+3)]));
 return list.map(([i,j])=>{const k=((j+N/2)*N+i+N/2)*4,c=nrm([hf(a[k]),hf(a[k+1]),hf(a[k+2])]);return pig.map((p,q)=>[dot(p,c),q]).sort((x,y)=>y[0]-x[0])[0]})};
if(shot||Q.has('sync')){await mapPipes;while(row<NB+MIPS){const e=dev.createCommandEncoder();mapStep(e);dev.queue.submit([e.finish()]);await dev.queue.onSubmittedWorkDone()}ready=1}
if(shot){const end=F('shot',20);let k=0;while(T<end){sim(1/60);if(++k%30==0){const e=dev.createCommandEncoder();stamp(e);dev.queue.submit([e.finish()])}}const n=Q.has('perf')?60:3;for(let i=0;i<n;i++){frame();await new Promise(requestAnimationFrame);await dev.queue.onSubmittedWorkDone()}}
else{let last=performance.now();const gaps=R.gaps=[];// late frames: draw fewer pixels, then leave it alone for a while
 let slow=0,since=0;const easeOff=t=>{const g=gaps.at(-1);slow=slow*.95+(g>21?.05:0);if(slow>.45&&t-since>1500&&shrink>.45){shrink*=.85;since=t;slow=0}};
 const loop=t=>{if(dead)return;const dt=Math.min(.05,Math.max(0,(t-last)/1000));if(gaps.length<8000)gaps.push(t-last);last=t;if(!pause)sim(dt);frame();if(!R.start&&T>.05)R.start=Math.round(performance.now()-t00);if(!Q.has('q')&&!extra)easeOff(t);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
Object.defineProperty(R,'ms',{get:()=>{const a=[...ms].sort((a,b)=>a-b);return a.length?[a[a.length>>1],a[Math.floor(a.length*.95)],a.at(-1)]:null}});R.size=()=>[W,Hh];R.state=()=>({T,fill,user,words,mine:R.mine,patches:total,shrink,ready,row,b:bobs.map(b=>b&&[...b.s.map(v=>+v.toFixed(2)),b.done,b.m])});R.ready=true;
