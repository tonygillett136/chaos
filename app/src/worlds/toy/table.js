// One bed: the model on the processor in 64 bits, which decides, and the same rule on the graphics chip, which carries the sand. Whatever is done is done to both.
import{act,advance,ruleNow,cloneBed,replay,heaps,eachCell,RIDGES}from'./model/bed.js';import{createField,at}from'./model/excitable.js';import{cell}from'./model/rules1991.js';import{isField,ringOf}from'./model/rules.js';import{dice}from'./model/dice.js';
const SETTLE=40,MENDS=600,INKS=[0,1,2];
/** How high the sand stands for each state of a whole-number rule: highest as a cell fires, thinning as it recovers, bare at rest. Same look, same grammar as the ripples. */
export function heights(rule){const h=new Float32Array(256),ring=ringOf(rule),n=ring.length;ring.forEach((s,i)=>h[s]=n===1?.7:Math.max(0,(rule.name==='hodge'?.7:.66)*(1-(rule.name==='eat'||rule.name==='tube'?1.75:1)*i/(n-(rule.name==='hodge'?0:.5)))));if(rule.name==='nluky'||rule.name==='hodge'||rule.name==='copier')h[0]=0;return h}
const patches=(W,H,seed)=>{const r=dice(seed+77),P=Array.from({length:30},(_,i)=>[r()*W,r()*H,INKS[i%3]]),o=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let b=1e9;const X=x+3*Math.sin(y*.31+seed)+2*Math.sin(y*.83),Y=y+3*Math.sin(x*.27)+2*Math.sin(x*.77+seed);for(const p of P){let a=Math.abs(p[0]-X)%W,c=Math.abs(p[1]-Y)%H;a=Math.min(a,W-a);c=Math.min(c,H-c);const d=a*a+c*c;if(d<b){b=d;o[y*W+x]=p[2]}}}return o};
export function createTable(bed,sim,device){let gen=0,sand=0,high=null,since=0,noted=null,noting=false,epoch=0;const W=bed.W,H=bed.H,n=W*H,G=new Float32Array(n*4),none={W,H,P:W+2,u:new Float32Array((W+2)*(H+2)),v:new Float32Array((W+2)*(H+2))},T={
  get bed(){return bed},get sim(){return sim},part:1,/** how far the picture has come from the bed set aside by hold() to this one, 0 to 1 */fade:1,
  /** Before the whole bed changes at once: the picture goes on from what it shows now, sand sinking here and growing there. */
  hold(){T.submit(e=>sim.hold(e,T.fade*T.fade*(3-2*T.fade)));T.fade=0},
  submit(f){const e=device.createCommandEncoder();f(e);device.queue.submit([e.finish()])},
  told(){const r=ruleNow(bed);if(!r)return;if(bed.f){sim.rule(r);high=null}else{sim.rule({},{lift:.075},1);high=heights(r);T.tell()}},
  /** the whole-number rules: what the sand should do now */
  tell(){if(bed.f||!high)return;for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k+=4)G[k]=high[bed.g.c[cell(bed.g,x,y)]];sim.give(G)},
  /** the chip's two numbers put right from the model; ink: (x, y) -> a pigment, or -1 */
  mend(ink=null){if(!bed.f)return T.tell();const f=bed.f;for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k+=4){const i=at(f,x,y);G[k]=f.u[i];G[k+1]=f.v[i];G[k+2]=ink?ink(x,y):-1}sim.give(G);T.submit(e=>sim.mend(e));since=0},
  /** The bed laid out afresh on the chip, with pigments and heights that suit how it began. */
  lay(e=null){T.hold();const f=bed.f,strewn=f&&(e?.how==='handful'||RIDGES[e?.how]),ink=strewn?new Uint8Array(n):e?.how==='swimmers'?Uint8Array.from({length:n},(_,k)=>INKS[Math.floor((k%W)*e.block/W)%3]):e?.how==='blank'?new Uint8Array(n).fill(INKS[(e.seed-1)%3]):patches(W,H,e?.seed??1),h=new Float32Array(n);
   if(strewn){const hs=heaps(e.seed,e.block,W,H,RIDGES[e.how]);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let b=1e9;for(const q of hs){const d=q.near(x+.5,y+.5)[1];if(d<b){b=d;ink[y*W+x]=INKS[(q.k+(RIDGES[e.how]?e.seed+1:0))%3]}}}for(const q of hs)eachCell(q,W,H,(x,y,on,d)=>{h[y*W+x]=.75*(1-d*d)})}
   else if(f)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=at(f,x,y);h[y*W+x]=e?0:Math.max(f.u[i]>.5?.5:0,f.u[i]>.5?0:f.v[i]*.8)}
   sim.put(f??none,ink,h);T.told()},
  press(pts,w,deep=1){const P=pts.length>1?pts:[pts[0],pts[0]],R=w*1.5+7;T.submit(e=>{for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=i*W,Y=j*H;for(let k=1;k<P.length;k++){const[a,b]=[P[k-1],P[k]];if(Math.max(a[0],b[0])+X<-R||Math.min(a[0],b[0])+X>W+R||Math.max(a[1],b[1])+Y<-R||Math.min(a[1],b[1])+Y>H+R)continue;sim.press(e,a[0]+X,a[1]+Y,b[0]+X,b[1]+Y,w,deep)}}})},
  act(ev){const was=bed.rule;act(bed,ev);if(ev.do==='start')T.lay(ev);else if(ev.do==='rule'){if(!was)return T;T.told();if(bed.f&&!isField(was))T.mend()}
   else if(ev.do==='cut'){T.press(ev.pts,ev.w,ev.w>20?.0:1);T.tell()}
   else{const c=ev.pts?.[0]??[ev.x,ev.y],near=(x,y)=>Math.abs(((x-c[0])%W+W*1.5)%W-W/2)<16&&Math.abs(((y-c[1])%H+H*1.5)%H-H/2)<16;T.mend(ev.do==='flip'?null:(x,y)=>near(x,y)?ev.ink??Math.floor(c[0]*7+c[1]*3)%3:-1)}return T},
  /** k generations, and for the whole-number rules `s` steps of the sand. */
  run(k,s=0){while(k>0){if(bed.from){advance(bed,1);sim.rule(ruleNow(bed)??bed.rule);T.submit(e=>sim.steps(e,1));k--;continue}
    if(bed.f){const m=Math.min(k,40);advance(bed,m);T.submit(e=>sim.steps(e,m));k-=m;since+=m;if(since>=MENDS)T.mend()}else{advance(bed,k);k=0;T.tell()}}
   if(!bed.f&&s>0)T.submit(e=>sim.steps(e,s))},
  /** Real time. pace: generations a second. Returns how many went by. */
  flow(dt,pace){gen+=dt*pace;let k=0;if(bed.f){k=Math.max(0,Math.ceil(gen));gen-=k;T.run(k);T.part=1+gen;return k}k=Math.floor(gen);gen-=k;sand+=dt*SETTLE;const s=Math.max(0,Math.ceil(sand));sand-=s;T.run(k,s);T.part=1+sand;return k},
  still(){gen=0;T.part=1},
  /** The sand and its pigments as they lie, read back now and then, so that a lost chip does not lose them. */
  async note(){if(noting)return;noting=true;try{const d=await sim.read();const ink=new Uint8Array(n),h=new Float32Array(n);for(let k=0;k<n;k++){ink[k]=d[k*4+2];h[k]=d[k*4+3]}noted={ink,h}}catch{/* the chip went away meanwhile: the last note stands */}finally{noting=false}},
  /** The bed set aside: the cells here, the sand on the chip. */
  keep(){return{bed:cloneBed(bed),chip:sim.keep(),epoch}},
  /** One that has been set aside for long gives its place on the chip back: pigments and heights are read off it, one byte and four a cell. */
  async cool(k){if(k.cold||k.epoch!==epoch)return;k.cold=true;try{const d=await sim.readKept(k.chip);const ink=new Uint8Array(n),h=new Float32Array(n);for(let i=0;i<n;i++){ink[i]=d[i*4+2];h[i]=d[i*4+3]}k.sand={ink,h}}catch{/* the chip went away: the cells are still here */}k.chip?.destroy();k.chip=null},
  /** Sand for a bed whose own is lost: as high as its cells say, in the pigments that lie there now. */
  sandOf(){const f=bed.f,h=new Float32Array(n);if(f)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=at(f,x,y);h[y*W+x]=f.u[i]>.5?.5:f.v[i]*.8}return{ink:noted?.ink??patches(W,H,1),h}},
  back(k){T.hold();bed=cloneBed(k.bed);if(k.chip&&k.epoch===epoch)sim.back(k.chip);else{const m=k.sand??T.sandOf();sim.put(bed.f??none,m.ink,m.h)}gen=0;T.told();return T},
  /** another moment altogether: the story of a state, run again */
  become(b,e=null){bed=b;gen=0;T.lay(e);return T},
  /** the same bed on a new chip, after the old one was lost */
  move(s,d){sim=s;device=d;epoch++;T.fade=1;const m=noted;if(!m)return T.lay();sim.put(bed.f??none,m.ink,m.h);T.told();if(bed.f)T.mend()}};return T}
export{replay};
