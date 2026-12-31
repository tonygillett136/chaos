// The one state: plain, frozen, checked. Undo, stamps and links all carry exactly this and nothing else.
import{defaultRules,rulesKey,MAX_MAGNETS}from'./physics.js';
import*as E from'../../../engine/store.js';
const{no,obj,num,one,list,text,unique}=E;
/** The name this world's links carry. */
export const WORLD='pendulum';
export const VERSION=1,UNDO=100,STAMPS=24;
/** Ranges the controls may offer and links may carry. */
export const LIMITS={k:[0,5],g:[0,20],h2:[.04,1],step:[.0025,.04],q:[-5,5],magnet:[-5,5],start:[-100,100],speed:[0,16],nudge:[1e-16,1],width:[1e-15,100],starts:4096,ids:MAX_MAGNETS};
export const initialState=()=>({v:1,rules:defaultRules(),starts:[],view:{x:0,y:0,w:null},map:{show:'drops',by:'winner',merge:null},nudge:{size:.0055,turn:0},held:null,strip:false,speed:1});

// ---------- checking: builds a fresh copy from known fields only; anything unknown or out of range is an error, never a guess
const mid=(v,name)=>Number.isInteger(v)&&v>=0&&v<LIMITS.ids?v+0:no(name+' is not a magnet number');
export function checkRules(r,name='rules'){obj(r,name,['magnets','k','g','h2','step']);
 const magnets=Array.from(list(r.magnets,name+'.magnets',MAX_MAGNETS),m=>{obj(m,'magnet',['id','x','y','q']);return{id:mid(m.id,'magnet id'),x:num(m.x,'magnet x',LIMITS.magnet),y:num(m.y,'magnet y',LIMITS.magnet),q:num(m.q,'magnet strength',LIMITS.q)}});
 unique(magnets.map(m=>m.id),'magnet ids');return{magnets,k:num(r.k,'pull',LIMITS.k),g:num(r.g,'friction',LIMITS.g),h2:num(r.h2,'softening',LIMITS.h2),step:num(r.step,'step',LIMITS.step)}}
const checkMap=(m,name)=>{obj(m,name,['show','by','merge']);let g=null;if(m.merge!==null){if(!Array.isArray(m.merge)||m.merge.length!==2)no('merge is not a pair');g=[mid(m.merge[0],'merge'),mid(m.merge[1],'merge')];unique(g,'merged colours')}return{show:one(m.show,'map.show',['drops','all','none']),by:one(m.by,'map.by',['winner','time']),merge:g}};
const checkStart=s=>{obj(s,'start',['id','x','y','vx','vy','r','tag','mixed']);const o={id:Number.isSafeInteger(s.id)&&s.id>=0?s.id+0:text(s.id,'start id',/^[\w-]{1,24}$/),x:num(s.x,'start x',LIMITS.start),y:num(s.y,'start y',LIMITS.start),vx:num(s.vx??0,'start vx',LIMITS.start),vy:num(s.vy??0,'start vy',LIMITS.start),r:text(s.r,'start rules',/^[0-9a-f]{16}$/)};if(s.tag!==undefined)o.tag=text(s.tag,'tag',/^[^\u0000-\u001f\u007f<>]{0,40}$/);if(s.mixed!==undefined&&one(s.mixed,'mixed',[true,false]))o.mixed=true;return o}; // mixed: the rules changed while it swung, so its start alone does not replay it
export function checkState(s){obj(s,'state',['v','rules','starts','view','map','nudge','held','strip','speed']);one(s.v,'version',[VERSION]);
 const rules=checkRules(s.rules),starts=Array.from(list(s.starts,'starts',LIMITS.starts),checkStart);unique(starts.map(q=>q.id),'start ids');
 obj(s.view,'view',['x','y','w']);obj(s.nudge,'nudge',['size','turn']);if(s.held!==null)obj(s.held,'held',['rules','map']);
 return{v:1,rules,starts,view:{x:num(s.view.x,'view x',LIMITS.start),y:num(s.view.y,'view y',LIMITS.start),w:s.view.w===null?null:num(s.view.w,'view width',LIMITS.width)},map:checkMap(s.map,'map'),
  nudge:{size:num(s.nudge.size,'nudge size',LIMITS.nudge),turn:one(s.nudge.turn,'nudge turn',[0,1,2,3,4,5,6,7])+0},held:s.held===null?null:{rules:checkRules(s.held.rules,'held.rules'),map:checkMap(s.held.map,'held.map')},strip:one(s.strip,'strip',[true,false]),speed:num(s.speed,'speed',LIMITS.speed)}}

/** This world, as engine/store.js needs it. In a link the starts are rows, with the keys of their rules once each, before them. */
export const definition={name:WORLD,version:VERSION,initial:initialState,check:checkState,undo:UNDO,stamps:STAMPS,
 pack(s){const keys=[...new Set(s.starts.map(q=>q.r))];s.starts=[keys,...s.starts.map(q=>{const a=[q.id,keys.indexOf(q.r),q.x,q.y];if(q.vx||q.vy||q.tag!==undefined||q.mixed)a.push(q.vx,q.vy);if(q.tag!==undefined||q.mixed)a.push(q.tag??null);if(q.mixed)a.push(1);return a})];return s},
 unpack(s){const[keys,...rows]=s.starts;s.starts=rows.map(([id,k,x,y,vx=0,vy=0,tag,mixed])=>({id,x,y,vx,vy,r:keys[k],...(tag===undefined||(tag===null&&mixed===1)?{}:{tag}),...(mixed===undefined?{}:{mixed:mixed===1||no('mixed')})}));return s},
 // past LIMITS.starts the oldest starts go, as part of the change that brought the new ones, so undo brings them back; the change event says how many in `gone`
 trim(s){const gone=Array.isArray(s?.starts)?Math.max(0,s.starts.length-LIMITS.starts):0;return{state:gone?{...s,starts:s.starts.slice(gone)}:s,gone}},
 // starts that did not change are the same objects from state to state, so a hundred undo steps of thousands of starts stay small
 share(next,now){const old=new Map(now.starts.map(s=>[s.id,s]));next.starts=next.starts.map(s=>{const o=old.get(s.id);return o&&o.x===s.x&&o.y===s.y&&o.vx===s.vx&&o.vy===s.vy&&o.r===s.r&&o.tag===s.tag&&o.mixed===s.mixed?o:s});return next},
 worth:s=>s.starts.length>0};
export const encodeLink=state=>E.encodeLink(definition,state),decodeLink=link=>E.decodeLink(definition,link);
/** The store (engine/store.js says what it does), with this world's key of a set of rules. */
export const createStore=(first,was)=>Object.assign(E.createStore(definition,first,was),{rulesKey});
/** A start ready for the state: the next free number, at rest unless told otherwise, marked with the rules it was let go under. */
export function newStart(state,at,tag){let id=1;for(const s of state.starts)if(Number.isInteger(s.id)&&s.id>=id)id=s.id+1;return{id,x:at.x,y:at.y,vx:at.vx??0,vy:at.vy??0,r:rulesKey(state.rules),...(tag===undefined?{}:{tag})}}
