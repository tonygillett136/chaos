// This world's one state, as the shared store needs it: plain data, how to start, how to check. Undo, stamps and links belong to worlds/shared/store.js.
import{obj,num,one,list,no}from'../../../engine/store.js';import{defaultRules}from'./lorenz.js';import{OPENING}from'./best.js';
/** Ranges the controls may offer and links may carry. Lorenz cannot run away anywhere in these (tests/visits.mjs). */
export const LIMITS={s:[1,30],r:[0,400],b:[.2,8],xy:[-150,150],z:[-20,460],grains:12,points:80,gap:[1e-12,5],dust:[0,4194304],size:[.01,30],seed:[0,1e9],pace:[0,8],dial:[0,4],unit:[0,1],zoom:1e-9,yaw:[-360,360],tilt:[0,85]};
export const initial=()=>({v:1,show:'lorenz',rules:defaultRules(),grains:[],dust:{on:true,...OPENING.pinch},turn:{yaw:0,tilt:22.5},nudge:{gap:1e-3,way:0},
 map:{curve:'logistic',r:3.9,beside:false,look:'sweep',view:{r0:2.8,r1:4,x0:0,x1:1},points:Array.from({length:24},(_,i)=>({id:i+1,x:+(.3+i*1e-4).toFixed(4)})),plane:{what:'henon',a:1.776}},held:null,strip:false,pace:OPENING.pace});
const whole=(v,name,r)=>Number.isInteger(num(v,name,r))?v+0:no(name+' is not a whole number');
const ids=(a,name)=>new Set(a.map(q=>q.id)).size===a.length?a:no(name+' share a number');
const ID=[1,Number.MAX_SAFE_INTEGER],L=LIMITS;
export const checkRules=(r,n='rules')=>{obj(r,n,['s','r','b']);return{s:num(r.s,n+'.s',L.s),r:num(r.r,n+'.r',L.r),b:num(r.b,n+'.b',L.b)}};
const checkMap=(m,n='map')=>{obj(m,n,['curve','r','beside','look','view','points','plane']);const pl=m.plane===undefined?{what:'henon',a:1.776}:obj(m.plane,n+'.plane',['what','a']);obj(m.view,n+'.view',['r0','r1','x0','x1']);const v={r0:num(m.view.r0,n+' view',L.dial),r1:num(m.view.r1,n+' view',L.dial),x0:num(m.view.x0,n+' view',L.unit),x1:num(m.view.x1,n+' view',L.unit)};if(!(v.r1-v.r0>=L.zoom/2&&v.x1-v.x0>=L.zoom/2))no(n+' view is too narrow');
 return{curve:one(m.curve,n+'.curve',['logistic','sine','flat']),r:num(m.r,n+'.r',L.dial),beside:one(m.beside,n+'.beside',[true,false]),look:one(m.look,n+'.look',['sweep','pulse','hump','crown','plane']),plane:{what:one(pl.what,n+'.plane.what',['henon','torus','klein','projective']),a:num(pl.a,n+'.plane.a',[0,4])},view:v,points:ids(Array.from(list(m.points,n+'.points',L.points),p=>{obj(p,'point',['id','x']);return{id:whole(p.id,'point id',ID),x:num(p.x,'point',L.unit)}}),'points')}};
/** A clean copy, or a TypeError saying what is wrong. Never a guess. */
export function check(s){obj(s,'state',['v','show','rules','grains','dust','turn','nudge','map','held','strip','pace']);if(s.v!==1)no('unknown version');obj(s.dust,'dust',['on','n','seed','x','y','z','size']);obj(s.turn,'turn',['yaw','tilt']);obj(s.nudge,'nudge',['gap','way']);if(s.held!==null)obj(s.held,'held',['rules','map']);
 return{v:1,show:one(s.show,'show',['lorenz','map']),rules:checkRules(s.rules),
  grains:ids(Array.from(list(s.grains,'grains',L.grains),g=>{obj(g,'grain',['id','x','y','z','twin']);const o={id:whole(g.id,'grain id',ID),x:num(g.x,'grain x',L.xy),y:num(g.y,'grain y',L.xy),z:num(g.z,'grain z',L.z)};if(g.twin!==undefined)o.twin=whole(g.twin,'twin',ID);return o}),'grains'),
  dust:{on:one(s.dust.on,'dust.on',[true,false]),n:whole(s.dust.n,'dust.n',L.dust),seed:whole(s.dust.seed,'dust.seed',L.seed),x:num(s.dust.x,'dust.x',L.xy),y:num(s.dust.y,'dust.y',L.xy),z:num(s.dust.z,'dust.z',L.z),size:num(s.dust.size,'dust.size',L.size)},
  turn:{yaw:num(s.turn.yaw,'turn.yaw',L.yaw),tilt:num(s.turn.tilt,'turn.tilt',L.tilt)},nudge:{gap:num(s.nudge.gap,'nudge.gap',L.gap),way:one(s.nudge.way,'nudge.way',[0,1,2,3,4,5])},
  map:checkMap(s.map),held:s.held===null?null:{rules:checkRules(s.held.rules,'held.rules'),map:checkMap(s.held.map,'held.map')},strip:one(s.strip,'strip',[true,false]),pace:num(s.pace,'pace',L.pace)}}
// ---------- what a visitor does, as changes to the draft. When the bed is full the oldest grain goes, as part of the same change, so undo brings it back.
const next=a=>a.reduce((m,q)=>Math.max(m,q.id),0)+1,clip=(v,[a,b])=>Math.min(b,Math.max(a,v)),room=(a,k,max)=>{while(a.length+k>max)a.shift()};
export const WAYS=[[1,0,0],[0,1,0],[0,0,1],[-1,0,0],[0,-1,0],[0,0,-1]];
/** Place one grain. Returns its number. */
export function placeGrain(s,[x,y,z]){room(s.grains,1,LIMITS.grains);const id=next(s.grains);s.grains.push({id,x:clip(x,LIMITS.xy),y:clip(y,LIMITS.xy),z:clip(z,LIMITS.z)});return id}
/** Almost the same: let a grain go again beside a twin, a gap away in one of six directions. The gap is the true distance left after rounding. */
export function placeTwin(s,id=s.grains.at(-1)?.id){const g=s.grains.find(q=>q.id===id);if(!g)return null;const w=WAYS[s.nudge.way],k=s.nudge.gap,at=q=>[clip(g.x+q*w[0]*k,LIMITS.xy),clip(g.y+q*w[1]*k,LIMITS.xy),clip(g.z+q*w[2]*k,LIMITS.z)];let p=at(1);if(p[0]===g.x&&p[1]===g.y&&p[2]===g.z)p=at(-1);
 room(s.grains,2,LIMITS.grains);const a=next(s.grains);s.grains.push({id:a,x:g.x,y:g.y,z:g.z},{id:a+1,x:p[0],y:p[1],z:p[2],twin:a});return[a,a+1]}
/** Choose how many, 1 to 80, as in 1991: extra grains start in a small block beside the newest, a thousandth of the view apart. */
export function setCount(s,n){n=Math.round(clip(n,[1,LIMITS.grains]));while(s.grains.length>n)s.grains.pop();if(!s.grains.length)placeGrain(s,[.49765,-4.5011,33.497695]);const g={...s.grains.at(-1)};for(let i=1;s.grains.length<n;i++)placeGrain(s,[g.x+.05*(i%5),g.y+.05*(Math.floor(i/5)%5),g.z+.05*Math.floor(i/25)]);return n}
/** Click on the map or the pulse to add a starting value. */
export function placePoint(s,x){room(s.map.points,1,LIMITS.points);const id=next(s.map.points);s.map.points.push({id,x:clip(x,LIMITS.unit)});return id}
/** Choose how many values go, 1 to 80: the extra ones start beside the newest, a ten thousandth apart. */
export function setPoints(s,n){n=Math.round(clip(n,[1,LIMITS.points]));const a=s.map.points;while(a.length>n)a.pop();const x=a.at(-1).x,d=x>.9?-1e-4:1e-4;for(let i=1;a.length<n;i++)a.push({id:next(a),x:x+i*d});return n}
/** Look closer at the map: a window of these widths about a place, always legal however hard the visitor zooms. */
export function lookAt(s,r,x,wide,tall=wide/1.2){const fit=(c,w,[a,b])=>{w=clip(w,[LIMITS.zoom,b-a]);const lo=clip(c-w/2,[a,b-w]);return[lo,Math.min(b,lo+w)]},[r0,r1]=fit(r,wide,LIMITS.dial),[x0,x1]=fit(x,tall,LIMITS.unit);s.map.view={r0,r1,x0,x1}}
/** Grains that did not change are shared between undo steps. */
const share=(next,old)=>{const m=new Map(old.grains.map(g=>[g.id,g]));next.grains=next.grains.map(g=>{const o=m.get(g.id);return o&&o.x===g.x&&o.y===g.y&&o.z===g.z&&o.twin===g.twin?o:g});return next};
/** The definition for createStore() in worlds/shared/store.js. The state is small, so a link carries it whole; the lists are trimmed by the actions above, so undo brings back what they pushed out. */
export const world={name:'attractors',version:1,check,initial,share,worth:s=>s.grains.length>0||s.map.points.length!==24};
