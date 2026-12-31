// This world's definition for app/src/engine/store.js: createStore(world). Plain data, checked, packed for a link. No undo, stamps or links here.
export{createStore}from'../borrowed.js';
import{no,obj,num,one,list,text,unique}from'../borrowed.js';
import{checkRule,ruleKey,thin}from'./rules.js';import{FERN}from'./presets.js';import{WINDS}from'./winds.js';
export const name='chaosgame',version=1;
export const LIMITS={throws:512,place:[-1e4,1e4],width:[1e-10,1e4],size:[0,100],nudge:[1e-12,100],speed:[0,16],grain:4294967295};
const whole=(v,n,top)=>Number.isSafeInteger(v)&&v>=0&&v<=top?v+0:no(n+' is not a whole number in range');
/** rule: the plant. wind: {name, at} a wind held at a moment (seconds), or null. seed: which choices the grains are given. throws: handfuls and single grains let go, oldest first; key is the rule they were thrown under;
 *  twin: this one was the nudge of that id. colour: by the last map, by the one before it, by how many maps deep the grain's stalk lies, or plain. held: another plant to compare with. */
export const initial=()=>({v:1,rule:checkRule(FERN),wind:null,seed:1,throws:[],view:{x:0,y:4.8,w:null},colour:'depth',nudge:{size:1,turn:0},held:null,strip:false,speed:1,window:null,into:[]});
const checkThrow=t=>{obj(t,'throw',['id','x','y','size','grain','key','twin']);const o={id:whole(t.id,'throw id',2**31),x:num(t.x,'throw x',LIMITS.place),y:num(t.y,'throw y',LIMITS.place),size:num(t.size,'throw size',LIMITS.size),grain:whole(t.grain,'grain',LIMITS.grain),key:text(t.key,'throw key',/^[0-9a-f]{16}$/)};if(t.twin!==undefined)o.twin=whole(t.twin,'twin',2**31);return o};
/** The window a set came with: left, bottom, right, top; or null for all of it. A link from before there were any has none. */
const checkWindow=w=>{if(w===null||w===undefined)return null;list(w,'window',4);const o=w.map(v=>num(v,'window',LIMITS.place));if(o.length!==4||!(o[2]>o[0]&&o[3]>o[1]))no('that is no window');return o};
/** The leaves one has gone into, one inside the other, each as the word of rules that makes it. A link from before there were any has none. */
const checkInto=(a,rule)=>a===undefined?[]:Array.from(list(a,'into',60),w=>{const o=Array.from(list(w,'leaf',16),l=>whole(l,'letter',rule.maps.length-1));return o.length?o:no('that is no leaf')});
export function check(s){obj(s,'state',['v','rule','wind','seed','throws','view','colour','nudge','held','strip','speed','window','into']);one(s.v,'version',[1]);const rule=checkRule(s.rule);let wind=null;if(s.wind!==null){obj(s.wind,'wind',['name','at']);const w=WINDS.find(q=>q.name===s.wind.name)??no('there is no such wind');wind={name:w.name,at:num(s.wind.at,'wind at',[0,w.seconds])}}
 const throws=Array.from(list(s.throws,'throws',LIMITS.throws),checkThrow);unique(throws.map(t=>t.id),'throw ids');
 obj(s.view,'view',['x','y','w']);obj(s.nudge,'nudge',['size','turn']);
 return{v:1,rule,wind,seed:whole(s.seed,'seed',LIMITS.grain),throws,view:{x:num(s.view.x,'view x',LIMITS.place),y:num(s.view.y,'view y',LIMITS.place),w:s.view.w===null?null:num(s.view.w,'view width',LIMITS.width)},colour:one(s.colour,'colour',['map','before','depth','plain']),nudge:{size:num(s.nudge.size,'nudge size',LIMITS.nudge),turn:one(s.nudge.turn,'nudge turn',[0,1,2,3,4,5,6,7])+0},held:s.held===null?null:checkRule(s.held),strip:one(s.strip,'strip',[true,false]),speed:num(s.speed,'speed',LIMITS.speed),window:checkWindow(s.window),into:(a=>a.some(w=>thin(rule.maps,w))?[]:a)(checkInto(s.into,rule))}}
const row=r=>[r.maps.map(m=>[m.a,m.b,m.c,m.d,m.e,m.f,m.w]),r.stem?[r.stem.map,r.stem.to]:0],unrow=([m,s])=>({maps:m.map(([a,b,c,d,e,f,w,...x])=>x.length?no('row'):({a,b,c,d,e,f,w})),stem:s?{map:s[0],to:s[1]}:null});
/** Short plain data for a link, and back. Numbers in JSON come back as the same 64 bits. unpack may throw; its answer still goes through check. */
export const pack=state=>{const s=check(state),keys=[...new Set(s.throws.map(t=>t.key))];return{...s,rule:row(s.rule),held:s.held&&row(s.held),throws:[keys,...s.throws.map(t=>[t.id,t.x,t.y,t.size,t.grain,keys.indexOf(t.key),...(t.twin===undefined?[]:[t.twin])])]}};
export const unpack=p=>{const[keys,...rows]=p.throws;return check({...p,rule:unrow(p.rule),held:p.held&&unrow(p.held),throws:rows.map(([id,x,y,size,grain,k,twin])=>({id,x,y,size,grain,key:keys[k],...(twin===undefined?{}:{twin})}))})};
/** Past the limit the oldest throws go. {state, gone}. */
export const trim=s=>{const gone=Array.isArray(s?.throws)?Math.max(0,s.throws.length-LIMITS.throws):0;return{state:gone?{...s,throws:s.throws.slice(gone)}:s,gone}};
/** Keep the old objects wherever nothing changed, so many undo steps stay small. */
export const share=(next,old)=>{const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),T=new Map(old.throws.map(t=>[t.id,t]));next.throws=next.throws.map(t=>{const o=T.get(t.id);return o&&same(o,t)?o:t});for(const k of['rule','held','wind','view','nudge','into'])if(same(old[k],next[k]))next[k]=old[k];return next};
/** A throw ready for the state, marked with the rule it was thrown under. size 0 is one grain. */
export const newThrow=(state,at,{size=0,twin}={})=>{let id=1;for(const t of state.throws)if(t.id>=id)id=t.id+1;return{id,x:at.x,y:at.y,size,grain:id*4096,key:ruleKey(state.rule),...(twin===undefined?{}:{twin})}};
/** Is there work here to keep when a link or a stamp replaces it? */
export const worth=s=>s.throws.length>0||s.into?.length>0||ruleKey(s.rule)!==ruleKey(initial().rule);
export const world={name,version,check,initial,pack,unpack,trim,share,worth};
