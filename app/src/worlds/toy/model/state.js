// This world's definition for the shared store. The state is the story of the bed: what was put on it, what was done to it and when. The cells themselves are never in it.
import{obj,num,one,list}from'../store.js';
import{checkRule}from'./rules.js';import{BED,STORY}from'./places.js';
export const LIMITS=Object.freeze({log:2000,t:[0,4e6],side:[16,512],seed:[1,4294967295],block:[1,90],width:[1,40],over:[0,20000],points:64,/* at 1 every cell would stick at the top value, where the rule has nothing to pull it down with */push:[.01,.9],speed:[0,16]});
export const HOWS=Object.freeze(['ridges','ridge','handful','static','blank','1991','swimmers','square','diamond','ring','one','long']);
const whole=(v,name,range)=>{const n=num(v,name,range);if(!Number.isInteger(n))throw new TypeError(name+' is not a whole number');return n};
/** Events: rule {rule, over}; start {how, seed, block}; cut and draw {pts, w}; flip {x, y}; swimmer {x, y, turn}; push {s}, the whole bed at once; wave {x}, one long wave from top to bottom. `almost` marks the one thing the untouched twin does not get. */
function checkEvent(e,[W,H]){const t=whole(e?.t,'time',LIMITS.t),k=one(e.do,'event',['rule','start','cut','draw','flip','swimmer','push','wave']),X=[-W,2*W],Y=[-H,2*H],keys={rule:['rule','over'],start:['how','seed','block'],cut:['pts','w'],draw:['pts','w'],flip:['x','y'],swimmer:['x','y','turn'],push:['s'],wave:['x']}[k];obj(e,'event',['t','do','almost',...keys]);const o={t,do:k};
 if(e.almost!==undefined&&one(e.almost,'almost',[true,false]))o.almost=true;
 if(k==='rule'){o.rule=checkRule(e.rule);o.over=whole(e.over??0,'over',LIMITS.over)}else if(k==='start'){o.how=one(e.how,'how it starts',HOWS);o.seed=whole(e.seed,'seed',LIMITS.seed);o.block=whole(e.block,'block',LIMITS.block)}
 else if(k==='cut'||k==='draw'){if(!e.pts?.length)throw new TypeError('a line needs a point');o.pts=Array.from(list(e.pts,'points',LIMITS.points),p=>{if(list(p,'point',2).length!==2)throw new TypeError('a point is not a pair');return[num(p[0],'x',X),num(p[1],'y',Y)]});o.w=num(e.w,'width',LIMITS.width)}
 else if(k==='push')o.s=num(e.s,'strength',LIMITS.push);else if(k==='wave')o.x=whole(e.x,'x',[0,W-1]);
 else{o.x=num(e.x,'x',[0,W]);o.y=num(e.y,'y',[0,H]);if(k==='swimmer')o.turn=one(e.turn,'turn',[0,1,2,3,4,5,6,7])}return o}
export function check(s){obj(s,'state',['v','size','wrap','log','t','partial','view','speed','strip']);one(s.v,'version',[1]);if(list(s.size,'size',2).length!==2)throw new TypeError('size is not a pair');
 const size=[whole(s.size[0],'across',LIMITS.side),whole(s.size[1],'down',LIMITS.side)],log=Array.from(list(s.log,'log',LIMITS.log),e=>checkEvent(e,size));
 if(log.length<2||log[0].do!=='rule'||log[1].do!=='start'||log[1].t!==log[0].t)throw new TypeError('a story begins with a rule and a start');log.forEach((e,i)=>{if(i&&e.t<log[i-1].t)throw new TypeError('the story runs backwards')});
 const t=whole(s.t,'now',LIMITS.t);if(t<log.at(-1).t)throw new TypeError('now is before the last event');obj(s.view,'view',['x','y','w']);
 return{v:1,size,wrap:one(s.wrap,'wrap',[true,false]),log,t,partial:one(s.partial,'partial',[true,false]),view:{x:num(s.view.x,'view x',[-size[0],2*size[0]]),y:num(s.view.y,'view y',[-size[1],2*size[1]]),w:s.view.w===null?null:num(s.view.w,'view width',[8,size[0]])},speed:num(s.speed,'speed',LIMITS.speed),strip:one(s.strip,'strip',[true,false])}}
/** The bed as it opens: one swimmer on bare sand. */
export const initial=()=>({v:1,size:[...BED],wrap:true,log:STORY.events.slice(0,3).map(e=>structuredClone(e)),t:STORY.from,partial:false,view:{x:0,y:0,w:null},speed:1,strip:false});
/** A new story with this rule and start, everything else as it was. */
export const fresh=(s,rule,how,seed=1,block=20)=>({...s,t:0,partial:false,log:[{t:0,do:'rule',rule,over:0},{t:0,do:'start',how,seed,block}]});
/** Nothing before the last start matters except the rule then in force, so it goes, and nothing is lost. Only if that is still too long do the oldest acts go, and `partial` then says that a link shows a later part of the story. */
export function trim(s){if(!Array.isArray(s?.log)||s.log.length<=2)return{state:s,gone:0};const n=s.log.length;let i=n-1;while(i>1&&s.log[i]?.do!=='start')i--;let log=s.log,partial=s.partial;
 if(i>1){let r=null;for(let k=0;k<i;k++)if(log[k]?.do==='rule')r=log[k];log=[{t:log[i].t,do:'rule',rule:r?.rule,over:0},...log.slice(i)]}
 if(log.length>LIMITS.log){const cut=log.length-LIMITS.log;let r=log[0];for(let k=2;k<2+cut;k++)if(log[k]?.do==='rule')r={...log[k],t:log[0].t,over:0};log=[r,log[1],...log.slice(2+cut)];partial=true}
 return{state:{...s,log,partial},gone:n-log.length}}
/** Events that did not change are the same objects from state to state. */
export function share(next,old){const m=old?.log??[];let i=0;next.log=next.log.map((e,k)=>{const o=m[k];return o&&o.t===e.t&&o.do===e.do&&JSON.stringify(o)===JSON.stringify(e)?o:e});return next}
/** Links: each event as a short row. Rules are listed once. */
const COLS={rule:e=>[e.over],start:e=>[e.how,e.seed,e.block],cut:e=>[e.w,...e.pts.flat()],draw:e=>[e.w,...e.pts.flat()],flip:e=>[e.x,e.y],swimmer:e=>[e.x,e.y,e.turn],push:e=>[e.s],wave:e=>[e.x]},KIND=Object.keys(COLS);
export function pack(s){const rules=[],row=e=>{const o=[e.t,KIND.indexOf(e.do)+(e.almost?10:0)];if(e.do==='rule'){const k=JSON.stringify(e.rule);let i=rules.findIndex(r=>JSON.stringify(r)===k);if(i<0)i=rules.push(e.rule)-1;o.push(i)}return[...o,...COLS[e.do](e)]};const log=s.log.map(row);return{...s,rules,log}}
export function unpack(p){const{rules,log,...s}=p;return{...s,log:log.map(([t,k,...a])=>{const d=KIND[k%10],e={t,do:d};if(k>=10)e.almost=true;if(d==='rule'){e.rule=rules[a[0]];e.over=a[1]}else if(d==='start')[e.how,e.seed,e.block]=a;else if(d==='cut'||d==='draw'){e.w=a[0];e.pts=[];for(let i=1;i<a.length;i+=2)e.pts.push([a[i],a[i+1]])}else if(d==='push')e.s=a[0];else if(d==='wave')e.x=a[0];else{e.x=a[0];e.y=a[1];if(d==='swimmer')e.turn=a[2]}return e})}}
/** budget: a saved field is 0.42 MB, a saved whole-number bed 0.05 MB, so a hundred steps fit. */
export const world={name:'toy',version:1,check,initial,pack,unpack,trim,share,worth:s=>s.log.length>3,budget:64e6};
