// What happens on the bed: the show, then the visitor. The show and the visitor use the same acts, written in the same log, so a link can carry either.
import{createStore,encodeLink}from'./store.js';import{world as WORLD,LIMITS}from'./model/state.js';import{replay,cloneBed,act as does,advance}from'./model/bed.js';import{isField,checkRule}from'./model/rules.js';import{OPENING,SWIMMERS,tips,at}from'./model/excitable.js';import{cell}from'./model/rules1991.js';import{pieces,differ}from'./model/measure.js';import{PACES}from'./model/places.js';
import{createTable}from'./table.js';import{ground}from'./picture.js';import{GRAIN}from'./borrowed.js';import{SHOWS,showAt,along}from'./scenes.js';
/** KEEP: beds for undo that keep their sand on the chip. COLD: older ones, kept here. Past those an undo runs the story again from the nearest one kept, a little in each frame.
 *  EVERY: besides those, a bed is set aside each so many steps while the visitor's story goes on; of these MARKS stay, close together lately and further apart long ago, so that no undo has far to run. */
export const CELL=GRAIN*6,SIZE=[304,171],KEEP=20,COLD=40,EVERY=600,MARKS=24;
const mix=(a,b,k)=>a+(b-a)*k,clamp=(v,a,b)=>v<a?a:v>b?b:v;
/** The camera: over [x, z], `far` 1 for a table's width and .3 for one creature. It comes round and lower as it comes near. low: lower still, 0 to 1. */
export function view({x,z,far,low=0}){const k=clamp(Math.log(far/.38)/Math.log(1/.38),0,1),f=far/mix(.38,1,k)/1,e=[mix(-.36,.16,k),mix(.76,2.04,k),mix(-.885,-1.78,k)].map(v=>v*Math.max(f,far<.38?far/.38:1));if(low){const L=Math.hypot(e[1],e[2]),a=Math.atan2(e[1],-e[2])-low*.17;e[1]=L*Math.sin(a);e[2]=-L*Math.cos(a)}return{eye:[x+e[0],e[1],z+e[2]],to:[x,0,z],lens:1.75,lamp:[mix(13,12,k),mix(150,165,k)],pool:[x-mix(.04,.2,k),z+mix(.095,.35,k),mix(.75,1.7,k)*Math.max(1,far),.1],ambient:mix(.34,.3,k),exposure:mix(.86,.8,k)}}
/** On a tall screen the lens takes in more and the camera looks more steeply down, or a phone would see one wave and nothing else. */
export function fit(o,w,h){const k=clamp((1-w/h)/.5,0,1),D=o.eye.map((v,i)=>v-o.to[i]),L=Math.hypot(...D),up=Math.atan2(D[1],Math.hypot(D[0],D[2])),to=up+k*.3,s=Math.cos(to)/Math.cos(up);return{...o,lens:o.lens*clamp(w/h*1.25,.62,1),eye:[o.to[0]+D[0]*s,o.to[1]+L*Math.sin(to),o.to[2]+D[2]*s]}}
export const toCell=([x,z])=>[x/CELL+SIZE[0]/2,SIZE[1]/2-z/CELL];
/** What a bed holds, in a word that a visitor would use. */
export function holds(b){if(!b.f)return{what:'cells',n:b.g.c.reduce((n,v,i)=>{const x=i%b.g.P,y=i/b.g.P|0;return n+(v&&x>0&&y>0&&x<=b.W&&y<=b.H?1:0)},0)};const r=b.rule;return r.g>0?{what:'creatures',n:pieces(b.f,12).length}:{what:'curls',n:tips(b.f,r).length}}
export function createStage({calm=()=>false,on=()=>{}}){
 let A=null,gear=null,mode='show',show=0,t=0,n=0,store=createStore(WORLD),speed=1,paused=false,busy=false,twin=null,rush=null,stroke=null,last=null,yours=null,cam={x:0,z:0,far:1},want=null,stirred=[],drawn=0;const kept=new Map(),later=[];let marks=[];
 const free=k=>k?.chip?.destroy(),forget=()=>{for(const k of kept.values())free(k);kept.clear();for(const[,k]of marks)free(k);marks=[]},remember=(s,k)=>{const old=kept.get(s);if(old)free(old);kept.delete(s);kept.set(s,k);while(kept.size>KEEP+COLD){const[a,b]=kept.entries().next().value;kept.delete(a);free(b)}let hot=kept.size-KEEP;for(const v of kept.values()){if(hot--<=0)break;if(!v.cold)A.cool(v)}};
 const act=(T,e,log)=>{T.act(e);log?.push(e);if(e.do==='cut')later.push({x:e.pts.at(-1)[0],y:e.pts.at(-1)[1],w:e.w})};
 const pace=T=>{const r=T.bed.rule;return(isField(r)?(r.g>0?80:40):PACES[r.name==='eat'&&r.every?'eat every':r.name])*speed};
 // ---- the show
 let S=null,log=null;
 function open(i){show=i%SHOWS.length;S=SHOWS[show];t=0;n=0;mode='show';twin=null;rush=null;last=null;stroke=null;log=S.log.map(e=>structuredClone(e));A.become(replay({size:[...SIZE],wrap:true,log:log.slice(0,2),t:0}),log[1]);rush=S.run?{log,i:log.length,t:S.run,show:true}:null;for(const e of log.slice(2))A.act(e);want=null;paused=false;seek=calm();on('show')} // with less motion asked for, it waits at a good moment
 const front=()=>A;
 /** Before the picture goes to another bed in another place, it goes dark on the old one: for .35 s nothing else is shown. */
 const part=()=>{if(drawn)bow={cam:bow?.cam??{...cam},left:bow?.left??.35}};

 function play(dt){const was=t;t+=dt;if(t>=S.long){open(show+1);return}
  for(const s of S.strokes){const a=along(s,was),z=along(s,t);if(z>a){const pts=[];for(let j=0,m=Math.max(1,Math.ceil((z-a)*8));j<=m;j++)pts.push(place(s.pts,a+(z-a)*j/m));const e={t:A.bed.t,do:'cut',pts,w:s.w};inside(e);act(A,e,log)}}
  A.flow(dt,S.pace);cam={...showAt(S,t)}}
 const dim=()=>mode==='show'?Math.min(seek?.04:1,.04+t/1.2,.04+Math.max(0,S.long-t)/1.2):1;
 const place=(p,k)=>{const m=p.length-1,i=Math.min(m-1,Math.floor(k*m)),f=k*m-i;return p[i].map((v,j)=>v+(p[i+1][j]-v)*f)};
 // ---- the visitor. The first touch stops the show where it is: that bed, as it lies, is theirs.
 function adopt(){if(mode==='yours')return;rush=null;seek=false;forget();mode='yours';store=createStore(WORLD,{...WORLD.initial(),log:log.slice(),t:A.bed.t});later.length=0;last=null;twin=null;paused=false;on('yours')}
 const commit=(label,evs,before)=>{const s0=store.state;if(!store.commit(label,s=>{s.log.push(...evs);s.t=A.bed.t}))return false;remember(s0,before);return true};
 /** Before anything else is done to the bed. Nothing is ever run through in one go: if the second cut is still being drawn again, the bed goes back to how it was before that; if a story is still being run again,
  *  it stops where it has got to, and that is the story now. Undo goes back to the whole of it. */
 const settle=()=>{if(twin?.queue.length){A.back(twin.now);endTwin()}if(rush?.show)rush=null;if(rush&&mode==='yours'){const r=rush,t=A.bed.t;rush=null;if(t<r.t)store.commit('stopped',s=>{s.log=r.log.slice(0,r.i).map(e=>structuredClone(e));s.t=t})}};
 const endTwin=()=>{if(!twin)return;free(twin.now);twin=null;on('one')};
 /** A bed set aside on the way, with the story as far as it goes. */
 function milestone(){if(mode!=='yours'||twin||stroke||rush?.show)return;const t=A.bed.t,z=rush?{log:rush.log.slice(0,rush.i)}:store.state,last=marks.reduce((m,[,k])=>k.bed.t<=t?Math.max(m,k.bed.t):m,-Infinity);if(t-last<EVERY)return;const k=A.keep();marks.push([z,k]);A.cool(k);marks.sort((a,b)=>a[1].bed.t-b[1].bed.t);
  if(marks.length>MARKS){let w=1,least=Infinity;for(let i=1;i<marks.length-1;i++){const gap=(marks[i+1][1].bed.t-marks[i-1][1].bed.t)/(Math.max(0,t-marks[i][1].bed.t)+EVERY);if(gap<least){least=gap;w=i}}free(marks.splice(w,1)[0][1])}}
 function hurry(ms){const until=performance.now()+ms;while(rush){const e=rush.log[rush.i],to=e?e.t:rush.t,k=Math.min(A.bed.f?(A.bed.rule.g>0?3:8):8,to-A.bed.t);if(k>0){A.run(k,k);milestone()}else if(e){A.act(e);rush.i++}else{const own=!rush.show;rush=null;if(own)on('caught')}if(performance.now()>until)break}}
 /** The story of a state run again: from the latest bed kept that lies on the way to it, or else from the beginning. */
 const again=s=>{const L=s.log,fits=([z,k])=>k.bed.t<=s.t&&z.log.length<=L.length&&(L[z.log.length]?.t??Infinity)>=k.bed.t&&z.log.every((e,i)=>e===L[i]||JSON.stringify(e)===JSON.stringify(L[i])),best=[...kept,...marks].sort((a,b)=>b[1].bed.t-a[1].bed.t).find(fits);
  if(best){A.back(best[1]);rush={log:L,i:best[0].log.length,t:s.t}}else{A.become(replay(s,{until:L[0].t}),L[1]);rush={log:L,i:2,t:s.t}}};
 function stepTwin(k){for(;k>0;k--){while(twin.queue.length&&twin.queue[0].t<=A.bed.t){const e=twin.queue.shift();A.act(e);does(twin.bed,shift(e))}A.run(1);advance(twin.bed,1);twin.age++;tally()}}
 const shift=e=>({...e,pts:e.pts.map(p=>[p[0]+twin.by[0],p[1]+twin.by[1]])});
 const both=e=>{A.act(e);if(twin)does(twin.bed,structuredClone(e))};
 const unTwin=()=>{if(!twin)return;if(twin.queue.length)settle();else endTwin()};
 function travel(kind){if(mode==='show'){if(kind==='undo'&&yours)return comeBack();return false}if(twin){unTwin()}const from=store.state,here=rush?null:A.keep();if(!store[kind]())return free(here),false;rush=null;last=null;still=false;if(here)remember(from,here);const k=kept.get(store.state);if(k)A.back(k);else again(store.state);on(kind);return true}
 function comeBack(){const y=yours;part();yours=null;rush=null;seek=false;store=y.store;mode='yours';if(y.kept){A.back(y.kept);free(y.kept)}else again(store.state);cam=y.cam;last=null;later.length=0;on('yours');return true}
 const leave=()=>{const y={store,kept:rush?null:A.keep(),cam:{...cam}};if(twin)endTwin();if(yours)free(yours.kept);yours=y;forget()};
 const api={
  get mode(){return mode},get t(){return t},get store(){return store},get show(){return S},get which(){return show},get bed(){return front()?.bed},get twin(){return twin},get paused(){return paused},get speed(){return speed},get last(){return last},get busy(){return!!rush},get held(){return!!stroke},get bow(){return!!bow},get cam(){return cam},get tables(){return[A]},get brass(){return brass},get canUndo(){return mode==='show'?!!yours:!!store.canUndo},get canRedo(){return mode==='yours'&&!!store.canRedo},get now(){return front()?.bed.rule},
  /** a new chip, or the same one after it was lost */
  furnish(g){gear=g;if(!A){A=createTable(null0(),g.sims[0],g.device);open(0)}else A.move(g.sims[0],g.device)},
  bare(){gear=null},
  frame(dt){if(!gear)return null;const go=dt>0&&!paused;stirred=[];if(rush)hurry(6);else if(bow);else if(mode==='show'){if(seek){const until=performance.now()+6;while(t<S.still&&performance.now()<until)play(1/20);if(t>=S.still){seek=false;paused=true;on('pause')}}else if(go)play(dt)}else if(go){const T=A;if(twin){twin.secs+=dt;const go=pace(T)*(T.bed.f&&T.bed.rule.g===0?2:1),k=Math.min(8,Math.round(twin.due+dt*go));twin.due+=dt*go-k;A.bed.f?stepTwin(k):flowTwin(dt);T.part=1}else T.flow(Math.min(dt,.05),pace(T))}
   pull=want?.slow?Math.min(.7,pull+dt*.5):0;if(want){const k=1-Math.exp(-dt*(want.slow?pull:5));if(cam.low)cam.low*=1-k;for(const q of['x','z','far'])cam[q]+=(want[q]-cam[q])*k;if(Math.abs(want.far-cam.far)+Math.abs(want.x-cam.x)+Math.abs(want.z-cam.z)<1e-3)want=null}
   if(go&&++drawn%45===0){tend();milestone()}if(go&&drawn%60===0)A.note();if(dt>0){mark(dt);if(bow){bow.left-=dt;A.fade=0;if(bow.left<=0){bow=null;A.fade=1;lit=0}}else if(!rush)A.fade=Math.min(1,A.fade+dt/.9);if(go&&mode==='yours'&&!rush)watch(dt)}if(!bow)lit=Math.min(1,lit+dt/.5);if(room){const g=ground(fit(view(cam),room.w,room.h),2*room.x-1,1-2*room.y,room.w,room.h,0);if(g){to[0]=(cam.x-g[0])/cam.far;to[1]=(cam.z-g[1])/cam.far}}else to[0]=to[1]=0;for(const i of[0,1])over[i]+=(to[i]-over[i])*(1-Math.exp(-dt*6));const look=moved(bow?.cam??cam);look.exposure*=bow?Math.max(.02,bow.left/.35):mode==='show'?dim():Math.max(.02,lit);const swims=A.bed.f&&A.bed.rule.g>0?1:0;sharp+=clamp(swims-sharp,-dt/.9,dt/.9);look.peak=1.1+1.3*sharp;look.diff=brass.on;look.fade=A.fade*A.fade*(3-2*A.fade);return{look,table:A,brass}},
  /** the finger, in the picture's own pixels */
  at(x,y,w,h){const o=fit(moved(cam),w,h),p=ground(o,2*x/w-1,1-2*y/h,w,h,.02);return p&&toCell(p)},
  down(c){if(!c)return false;adopt();settle();const o=A.bed.f&&A.bed.rule.g>0?4:6;stroke={from:c,p:c,moved:0,evs:[],touched:0,w:o,before:A.keep(),twin:!!twin};return true},
  move(c){if(!stroke||!c)return;const p=stroke.p,d=Math.hypot(c[0]-p[0],c[1]-p[1]);if(d<.4)return;stroke.moved+=d;if(!stroke.on&&stroke.moved<1.6)return;const m=Math.max(1,Math.min(40,Math.ceil(d/8))),pts=stroke.on?[p]:[stroke.from];for(let i=1;i<=m;i++)pts.push([p[0]+(c[0]-p[0])*i/m,p[1]+(c[1]-p[1])*i/m]);const e={t:A.bed.t,do:'cut',pts:pts.map(round),w:stroke.w};inside(e);const n0=awake(A.bed);both(e);stroke.touched+=n0-awake(A.bed);stroke.evs.push(e);if(!stroke.on)on('cutting');stroke.on=true;stroke.p=c;api.scrape=Math.min(1,d/6)},
  up(ok=true){if(!stroke)return;const s=stroke;stroke=null;api.scrape=0;if(!s.on){if(!ok){free(s.before);return}const c=round(s.from),W=SIZE[0],H=SIZE[1],q=[((c[0]%W)+W)%W,((c[1]%H)+H)%H],e=A.bed.f&&A.bed.rule.g>0?{t:A.bed.t,do:'swimmer',x:q[0],y:q[1],turn:Math.floor(c[0]*3+c[1]*5+store.state.log.length)&7}:{t:A.bed.t,do:'draw',pts:[q],w:A.bed.f?9:3};if(e.do==='draw'&&A.bed.f)ringed=around(A.bed.f,q[0],q[1]);both(e);if(!commit('pinch',[e],s.before))api.undoRaw(s);last=null;still=false;if(e.do==='draw'&&A.bed.f)ring={x:q[0],y:q[1],t:A.bed.t,tired:ringed};on(e.do==='swimmer'?'swimmer':'pinch');return}
   const before=store.state;if(!commit('cut',s.evs,s.before)){A.back(s.before);free(s.before);on('full');return}halves=s.touched>0&&A.bed.f&&A.bed.rule.g>0&&!twin?{t:A.bed.t,n:pieces(s.before.bed.f,12).length,log:store.state.log.length}:null;if(!s.twin)last=s.touched>0?{before,evs:s.evs}:null;on('cut',s.touched>0?(A.bed.f?(A.bed.rule.g>0?'creature':'wave'):'cells'):'bare')},
  undoRaw(s){A.back(s.before);free(s.before)},
  /** The same cut again, one cell along: both runs, from the moment before it. The second runs on the processor only; the picture shows the first, with brass wherever the second differs. */
  almost(){if(mode==='show')adopt();if(twin)return unTwin();if(!last)return false;const k=kept.get(last.before);if(!k)return false;const now=A.keep();A.back(k);twin={now,bed:cloneBed(k.bed),queue:last.evs.map(e=>structuredClone(e)),by:besides(last.evs),age:0,due:0,secs:0,from:A.bed.t,past:[],most:0,said:0};brass.level.fill(0);want={x:cam.x,z:cam.z,far:clamp(Math.max(cam.far,1.05),.3,2.2),slow:true};on('two');return true},
  /** How much differs, once there is something to say: null while it is too soon. Counted against the sand that is not at rest in one bed or the other. Healed: said as soon as no cell has differed for two counts
   *  running. Otherwise every 20 seconds, with what was said the time before. Whether it is spreading is left to the eye: the share beats with the waves, and a guess at 15 seconds was seen to be wrong. */
  verdict(){if(!twin||twin.queue.length||A.bed.t<twin.from+20)return null;const P=twin.past,n=P.length,healed=n>2&&P.at(-1)===0&&P.at(-2)===0;
   if(healed){if(twin.healed)return null;twin.healed=true}else{twin.healed=false;if(twin.secs<(twin.said||0)+20)return null}twin.said=twin.secs;const share=healed?0:apart(A.bed,twin.bed),was=twin.told;twin.told=share;const a=holds(A.bed),b=holds(twin.bed);return{kind:healed?'healed':'apart',secs:Math.round(twin.secs),share,was,what:a.what,a:a.n,b:b.n}},
  one:unTwin,undo:()=>travel('undo'),redo:()=>travel('redo'),
  pause(v=!paused){paused=v;on('pause')},setSpeed(v){speed=clamp(v,.25,4)},
  step(){adopt();settle();paused=true;if(twin){stepTwin(1)}else A.run(1,8);A.still()},
  /** a new rule on the running cells */
  rule(r,label='rule',over=0){adopt();unTwin();settle();let e;try{e={t:A.bed.t,do:'rule',rule:checkRule(r),over}}catch{return false}const k=A.keep();if(JSON.stringify(e.rule)===JSON.stringify(A.bed.to??A.bed.rule)){free(k);return true}A.act(e);if(!commit(label,[e],k)){A.back(k);free(k);return false}last=null;still=false;on('rule');return true},
  /** A named rule, always with a start on which it lives: one step to undo. run: steps to take before it is shown, so that what swims already has its shape. */
  place(rule,how,seed,block,run=0){adopt();unTwin();settle();const k=A.keep(),t=A.bed.t,evs=[{t,do:'rule',rule:checkRule(rule),over:0},{t,do:'start',how,seed,block}];for(const e of evs)A.act(e);if(!commit('place',evs,k)){A.back(k);free(k);return false}if(run)rush={log:store.state.log,i:store.state.log.length,t:t+run,show:true};last=null;still=false;hands=0;on('start');return true},
  get still(){return still},
  start(how,seed,block){adopt();unTwin();settle();const k=A.keep(),e={t:A.bed.t,do:'start',how,seed,block};A.act(e);if(!commit('start',[e],k)){A.back(k);free(k);return false}last=null;still=false;on('start');return true},
  /** the show again; what the visitor made can be brought back with Undo */
  again(){if(mode==='yours'){if(twin?.queue.length)settle();leave()}part();open(show+1)},
  openLink(text){const s=createStore(WORLD),r=s.fromLink(text);if(!r.ok)return r;if(mode==='yours'){if(twin?.queue.length)settle();leave()}else forget();part();rush=null;seek=false;mode='yours';store=createStore(WORLD,r.state);twin=null;last=null;stroke=null;S??=SHOWS[0];again(store.state);const v=r.state.view;cam={x:v.x*CELL,z:v.y*CELL,far:clamp((v.w??93)/93,.3,2.2)};on('link');return r},
  link(){if(mode==='show'){return encodeLink(WORLD,{...WORLD.initial(),log,t:A.bed.t,view:seen()})}return encodeLink(WORLD,{...store.state,t:rush?Math.max(rush.t,store.state.t):twin?.queue.length?twin.now.bed.t:Math.max(A.bed.t,store.state.t),view:seen()})},
  look(dx,dz,k=1){hands=drawn+600;const c=want&&!want.slow?want:{...cam};want={x:c.x+dx,z:c.z+dz,far:clamp(c.far*k,.3,2.2)};if(mode==='show')adopt()},
  /** Leave room for a panel: what the camera looks at then stands at x, y, from 0 to 1 across and down a window of w by h. Nothing: the middle again. */
  aside(x,y,w,h){room=x===undefined?null:{x,y,w,h}},
  jump(){if(want){Object.assign(cam,want);want=null}},
  /** fronts passing five places across the picture, for the ear */
  posts(){const T=front();if(!T)return[];const b=T.bed,o=[];for(let i=-2;i<=2;i++){const[x,y]=toCell([cam.x+i*.42*cam.far,cam.z+(i%2?.12:-.1)*cam.far]),X=Math.floor(((x%b.W)+b.W)%b.W),Y=Math.floor(((y%b.H)+b.H)%b.H);o.push(b.f?b.f.u[at(b.f,X,Y)]>.5:b.g.c[cell(b.g,X,Y)]===1)}return o},
  scrape:0,dispose(){forget();free(yours?.kept);free(stroke?.before);free(twin?.now);yours=stroke=twin=null;gear=null}};
 /** With creatures on the bed, the camera goes along with those nearby, unless the visitor has just moved it. */
 const over=[0,0],to=[0,0],moved=c=>view({...c,x:c.x+over[0]*c.far,z:c.z+over[1]*c.far});let room=null;let bow=null,lit=1,pull=0,seek=false,sharp=0,hands=0,still=false,halves=null,ring=null,ringed=false,since=0;const brass={level:new Uint8Array(SIZE[0]*SIZE[1]),on:0,turn:0};/** One cell to the side, whichever side lies most nearly across the stroke. */
 const besides=evs=>{const a=evs[0].pts[0],b=evs.at(-1).pts.at(-1);return Math.abs(b[1]-a[1])>=Math.abs(b[0]-a[0])?[1,0]:[0,1]};function tend(){const b=A.bed;if(mode!=='yours'||stroke||rush||bow||A.fade<1||drawn<hands||!b.f||!(b.rule.g>0))return;const c=toCell([cam.x,cam.z]),P=pieces(b.f,12).map(p=>[p.x-c[0]-SIZE[0]*Math.round((p.x-c[0])/SIZE[0]),p.y-c[1]-SIZE[1]*Math.round((p.y-c[1])/SIZE[1])]).sort((p,q)=>Math.hypot(...p)-Math.hypot(...q));if(!P.length)return;
  const N=P.filter((p,i)=>!i||Math.hypot(...p)<75).slice(0,3),m=[0,1].map(j=>N.reduce((s,p)=>s+p[j],0)/N.length),far=Math.max(...N.map(p=>Math.hypot(p[0]-m[0],p[1]-m[1])));want={x:cam.x+(m[0]+6)*CELL,z:cam.z-(m[1]+far*.35)*CELL,far:clamp(far/34,.55,1.2),slow:true}}
 function flowTwin(dt){while(twin.queue.length&&twin.queue[0].t<=A.bed.t){const e=twin.queue.shift();A.act(e);does(twin.bed,shift(e))}const k=A.flow(dt,pace(A));if(k)advance(twin.bed,k);twin.age+=k;tally(k)}
 /** Every 50 generations (5 for the whole-number rules), how much differs, as a share of what is not at rest in one bed or the other. */
 function tally(k=1){const every=A.bed.f?50:5;if((twin.age/every|0)===((twin.age-k)/every|0))return;const s=apart(A.bed,twin.bed);twin.past.push(s);twin.most=Math.max(twin.most,s)}
 /** Looking after the visitor's bed twice a second: has a ring run out from the last pinch; has everything stopped? Said only when it is so. */
 function watch(dt){since+=dt;if(since<.5)return;since=0;const b=A.bed;if(halves){const n=b.t-halves.t;if(!b.f||!(b.rule.g>0)||n<0||halves.log!==store.state.log.length||n>640)halves=null;else if(n>=320&&pieces(b.f,12).length>halves.n){halves=null;on('halves')}}if(ring){const n=b.t-ring.t;if(!b.f||b.rule.g>0||n<0||n>400)ring=null;else if(n>=60){const far=ringOut(b.f,ring.x,ring.y);if(far){ring=null;on('ring')}else if(n>=120&&ring.tired&&!near(b.f,ring.x,ring.y)){ring=null;on('spent')}else if(n>=200)ring=null}}
  const dead=b.f?!b.f.u.some(v=>v>.1):b.t>0&&b.g.gen>0&&same(b.g);if(dead&&!still){still=true;on('still')}else if(!dead)still=false}
 /** Brass comes at once where the two beds differ, and goes within half a second of their agreeing. on: how far the whole picture has turned to the comparison, 0 to 1. */
 function mark(dt){const to=twin?1:0;if(brass.on===to&&!to)return;brass.on+=clamp(to-brass.on,-dt*1.4,dt*1.4);if(!twin)return;const a=A.bed,b=twin.bed,L=brass.level,[W,H]=SIZE,P=W+2,up=Math.ceil(dt*900),down=Math.ceil(dt*500);for(let y=0,k=0;y<H;y++)for(let x=0,i=(y+1)*P+1;x<W;x++,i++,k++){const off=a.f&&b.f?Math.abs(a.f.u[i]-b.f.u[i])>.05||Math.abs(a.f.v[i]-b.f.v[i])>.05:a.g&&b.g?a.g.c[i]!==b.g.c[i]:false;L[k]=off?Math.min(255,L[k]+up):Math.max(0,L[k]-down)}brass.turn++}
 const seen=()=>({x:clamp(cam.x/CELL,-SIZE[0],2*SIZE[0]),y:clamp(cam.z/CELL,-SIZE[1],2*SIZE[1]),w:clamp(cam.far*93,8,SIZE[0])}),round=p=>p.map(v=>Math.round(v*100)/100);
 const inside=e=>{const[W,H]=SIZE,i=Math.floor(e.pts[0][0]/W)*W,j=Math.floor(e.pts[0][1]/H)*H;e.pts=e.pts.map(p=>[clamp(Math.round((p[0]-i)*100)/100,-W,2*W),clamp(Math.round((p[1]-j)*100)/100,-H,2*H)])};
 return api}
/** How many cells are not at rest. */
export function awake(b){let n=0;const{W,H}=b,P=W+2;for(let y=1;y<=H;y++)for(let i=y*P+1,e=i+W;i<e;i++)n+=b.f?b.f.u[i]>.1||b.f.v[i]>.1:b.g.c[i]!==0;return n}
/** The share of cells that differ, out of those that are not at rest in one bed or the other. */
export function apart(a,b){let n=0,d=0;const{W,H}=a,P=W+2;for(let y=1;y<=H;y++)for(let i=y*P+1,e=i+W;i<e;i++){if(a.f){const{u,v}=a.f,p=b.f.u[i],q=b.f.v[i];if(u[i]>.1||v[i]>.1||p>.1||q>.1)n++;if(Math.abs(u[i]-p)>.05||Math.abs(v[i]-q)>.05)d++}else{const p=a.g.c[i],q=b.g.c[i];if(p||q)n++;if(p!==q)d++}}return d?d/Math.max(n,d):0}
const same=g=>{for(let y=1;y<=g.H;y++)for(let i=y*g.P+1,e=i+g.W;i<e;i++)if(g.c[i]!==g.d[i])return false;return true},fires=(f,x,y)=>f.u[at(f,((Math.floor(x)%f.W)+f.W)%f.W,((Math.floor(y)%f.H)+f.H)%f.H)]>.5,WAYS=Array.from({length:12},(_,i)=>[Math.cos(i*Math.PI/6),Math.sin(i*Math.PI/6)]);
/** Is there a ring about x, y: firing sand at much the same distance in at least ten of twelve directions, and none in the middle? */
export function ringOut(f,x,y){const d=[];for(const[c,s]of WAYS)for(let r=5;r<45;r++)if(fires(f,x+c*r,y+s*r)){d.push(r);break}if(d.length<10||fires(f,x,y))return false;d.sort((a,b)=>a-b);return d.at(-2)-d[1]<9&&d[d.length>>1]>6}
const near=(f,x,y)=>WAYS.some(([c,s])=>[0,3,6,9].some(r=>fires(f,x+c*r,y+s*r))),around=(f,x,y)=>WAYS.filter(([c,s])=>f.v[at(f,((Math.floor(x+c*7)%f.W)+f.W)%f.W,((Math.floor(y+s*7)%f.H)+f.H)%f.H)]>.2).length>5;
const null0=()=>replay({size:[...SIZE],wrap:true,t:0,log:[{t:0,do:'rule',rule:{...OPENING},over:0},{t:0,do:'start',how:'blank',seed:1,block:1}]});
