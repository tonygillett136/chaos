// This world's one state, as worlds/shared/store.js needs it: plain data, how to start, how to check. A land is never in the state or a link:
// it is replayed from the seeds and the list of what was done, step by step (play.js), or put back from the saved land the store keeps beside the step.
import{obj,num,one,list,no}from'../../shared/store.js';import{waterRules}from'./water.js';import{OPENING}from'./best.js';
/** Ranges the controls may offer and links may carry. The rain cannot run away anywhere in these (tests/visits.mjs). */
export const LIMITS={cells:[32,48,64,128,256,512,768,912,1024,1824,2048],seed:[0,4294967295],H:[.05,1],relief:[0,.1],tilt:[0,.5],grit:[0,.01],dune:[0,.08],wind:[0,.001],sea:[-.5,.5],unit:[0,1],pour:[0,2e-5],step:[0,60000],nudge:[1e-4,.2],pace:[0,16],hour:[-24,24],angle:[-360,360],high:[0,90],out:16,done:300,drops:80,ruler:[.002,.5],
 rain:{rain:[0,.05],drops:[100,2e6],steps:[1,20000],after:[0,20000],g:[.5,3],fric:[0,.05],blend:[.6,1],cap:[0,2000],rate:[0,.05],rest:[.2,4],slip:[0,.12],creep:[0,3],dry:[0,1e-3],dryAfter:[0,1e-3],base:[1,8],out:[0,.05]}};
/** What may be turned while it rains. The rest starts a new storm. */
export const LIVE=['cap','rate','rest','creep','fric','dry','dryAfter'];
export const initial=()=>({v:1,cells:OPENING.cells,ground:{...OPENING.ground},storm:{seed:OPENING.storm,...waterRules(),...OPENING.rules},leftOut:[],done:[],step:0,drops:[],nudge:{size:1/1024,turn:0},sea:.02,ruler:.05,view:{show:'sand',hour:3,season:19,azimuth:30,elevation:60},held:null,strip:false,pace:1});
const L=LIMITS,whole=(v,name,r)=>Number.isInteger(num(v,name,r))?v+0:no(name+' is not a whole number');
const WHOLE=['drops','steps','after','base'];
const checkGround=(g,n='ground')=>{obj(g,n,['seed','H','relief','tilt','grit','dune','wind']);return{seed:whole(g.seed,n+'.seed',L.seed),H:num(g.H,n+'.H',L.H),relief:num(g.relief,n+'.relief',L.relief),tilt:num(g.tilt,n+'.tilt',L.tilt),grit:num(g.grit,n+'.grit',L.grit),dune:num(g.dune,n+'.dune',L.dune),wind:num(g.wind,n+'.wind',L.wind)}};
const checkStorm=(r,n='storm')=>{const keys=Object.keys(L.rain);obj(r,n,['seed',...keys]);const o={seed:whole(r.seed,n+'.seed',L.seed)};for(const k of keys)o[k]=(WHOLE.includes(k)?whole:num)(r[k],n+'.'+k,L.rain[k]);return o};
const checkOut=a=>{const o=Array.from(list(a,'leftOut',L.out),k=>whole(k,'left out drop',[0,2e6]));if(new Set(o).size!==o.length)no('a drop is left out twice');return o};
/** A thing done to the land at a step: {at,x,y,v} pours water, {at,set:{...}} turns a rule. */
const checkDone=a=>{let last=0;return Array.from(list(a,'done',L.done),q=>{const at=whole(q?.at,'step',L.step);if(at<last)no('done is out of order');last=at;if(q.set!==undefined){obj(q,'done',['at','set']);obj(q.set,'set',LIVE);const set={};for(const k of Object.keys(q.set))set[k]=num(q.set[k],k,L.rain[k]);return{at,set}}obj(q,'done',['at','x','y','v']);return{at,x:num(q.x,'x',L.unit),y:num(q.y,'y',L.unit),v:num(q.v,'pour',L.pour)}})};
/** A clean copy, or a TypeError saying what is wrong. Never a guess. */
export function check(s){obj(s,'state',['v','cells','ground','storm','leftOut','done','step','drops','nudge','sea','ruler','view','held','strip','pace']);one(s.v,'version',[1]);obj(s.nudge,'nudge',['size','turn']);obj(s.view,'view',['show','hour','season','azimuth','elevation']);if(s.held!==null)obj(s.held,'held',['ground','storm','leftOut','done','step']);
 const drops=Array.from(list(s.drops,'drops',L.drops),d=>{obj(d,'drop',['id','x','y','twin']);const o={id:whole(d.id,'drop id',[1,1e9]),x:num(d.x,'drop x',L.unit),y:num(d.y,'drop y',L.unit)};if(d.twin!==undefined)o.twin=whole(d.twin,'twin',[1,1e9]);return o});if(new Set(drops.map(d=>d.id)).size!==drops.length)no('drops share a number');
 const land=(q,n)=>{const r={ground:checkGround(q.ground,n+'ground'),storm:checkStorm(q.storm,n+'storm'),leftOut:checkOut(q.leftOut),done:checkDone(q.done),step:whole(q.step,'step',L.step)};if(r.done.length&&r.done.at(-1).at>r.step)no('something is done after now');return r};
 return{v:1,cells:one(s.cells,'cells',L.cells),...land(s,''),drops,nudge:{size:num(s.nudge.size,'nudge.size',L.nudge),turn:one(s.nudge.turn,'nudge.turn',[0,1,2,3,4,5,6,7])+0},sea:num(s.sea,'sea',L.sea),ruler:num(s.ruler,'ruler',L.ruler),
  view:{show:one(s.view.show,'view.show',['sand','planet','clouds','mountain','contour','basins']),hour:num(s.view.hour,'hour',L.hour),season:num(s.view.season,'season',L.angle),azimuth:num(s.view.azimuth,'azimuth',L.angle),elevation:num(s.view.elevation,'elevation',L.high)},held:s.held===null?null:land(s.held,'held.'),strip:one(s.strip,'strip',[true,false]),pace:num(s.pace,'pace',L.pace)}}
/** The oldest placed drops go when there are too many. What was done to the land is never dropped: that would change the land. When `done` is full, a new touch is refused. */
const trim=s=>{const a=Array.isArray(s?.drops)?s.drops:[],gone=Math.max(0,a.length-L.drops);return gone?{state:{...s,drops:a.slice(gone)},gone}:{state:s,gone:0}};
// links: the storm carries only what differs from the usual rules
const pack=s=>{const u=waterRules(),thin=r=>Object.fromEntries(Object.entries(r).filter(([k,v])=>k==='seed'||u[k]!==v));return{...s,storm:thin(s.storm),held:s.held&&{...s.held,storm:thin(s.held.storm)}}};
const unpack=s=>({...s,storm:{...waterRules(),...s.storm},held:s.held&&{...s.held,storm:{...waterRules(),...s.held.storm}}});
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const share=(next,old)=>{for(const k of['ground','storm','done','drops','leftOut','held'])if(same(next[k],old[k]))next[k]=old[k];return next};
export const world={name:'forgeries',version:1,check,initial,pack,unpack,trim,share,worth:s=>s.step>0||s.drops.length>0,budget:192e6};
// ---------- what a visitor does, as changes to the draft
const id=s=>s.drops.reduce((m,d)=>Math.max(m,d.id),0)+1;
export const newLand=(s,ground)=>{Object.assign(s.ground,ground);s.done=[];s.step=0;s.drops=[]};
export const newStorm=(s,seed)=>{s.storm.seed=seed;s.leftOut=[];s.done=[];s.step=0;s.drops=[]};
/** The same storm on the same land, without drop k. */
export const without=(s,k)=>{s.leftOut=[...new Set([...s.leftOut,k])].slice(-L.out);s.step=0;s.done=[];s.drops=[]};
export const pourAt=(s,x,y,v=2e-6)=>s.done.length<L.done&&s.done.push({at:s.step,x,y,v})>0;
export const turnRule=(s,set)=>s.done.length<L.done&&s.done.push({at:s.step,set})>0;
export const letGo=(s,x,y)=>s.drops.push({id:id(s),x,y});
/** Almost the same: a twin beside the last drop, one grain over. */
export const letTwin=s=>{const d=s.drops.at(-1);if(!d)return false;const r=Math.SQRT1_2,[a,b]=[[1,0],[r,r],[0,1],[-r,r],[-1,0],[-r,-r],[0,-1],[r,-r]][s.nudge.turn],c=v=>Math.max(0,Math.min(1,v)),w=k=>[c(d.x+k*a*s.nudge.size),c(d.y+k*b*s.nudge.size)];let p=w(1);if(p[0]===d.x&&p[1]===d.y)p=w(-1);s.drops.push({id:id(s),x:p[0],y:p[1],twin:d.id});return true};
