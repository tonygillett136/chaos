// This world's one state, as worlds/shar../../../engine/store.js needs it. Places are exact decimals, kept as text; the check writes each number in its one proper way.
import{obj as known,num,one,no}from'../../../engine/store.js';
import*as D from'./decimal.js';
import{twin}from'./nudge.js';
export const LIMITS={place:4,width:['1e-60',8],zwidth:[1e-4,8],steps:[10,200000],nudge:['1e-60',2],places:120,speed:[0,16]};
/** rules: what is drawn. set 'mandelbrot', 'julia' (then of marker `of`) or 'pair' (the Julia sets of both markers, side by side). steps null means chosen from the width. */
export const initial=()=>({v:1,rules:{set:'mandelbrot',of:'a',steps:null},view:{x:'-0.6',y:'0',w:'3.4',turn:0},markers:{a:{x:'-0.12',y:'0.74'},b:null},julia:{x:0,y:0,w:4},nudge:{size:'0.01',turn:0},held:null,strip:false,speed:1});
const obj=(o,name,keys)=>{known(o,name,keys);for(const k of keys)if(!(k in o))no(name+' lacks '+k);return o};
const dec=(v,name)=>{const d=typeof v==='string'?D.parse(v):null;return d&&d.k<=LIMITS.places?d:no(name+' is not a number of at most '+LIMITS.places+' places')};
const size=d=>d.n<0n?{n:-d.n,k:d.k}:d;
const spot=(v,name)=>{const d=dec(v,name);if(D.cmp(size(d),D.parse(LIMITS.place))>0)no(name+' is out of range');return D.text(d)};
const wide=(v,name,[a,b])=>{const d=dec(v,name);if(D.cmp(d,D.parse(a))<0||D.cmp(d,D.parse(b))>0)no(name+' is out of range');return D.short(d)};
const point=(p,name)=>{obj(p,name,['x','y']);return{x:spot(p.x,name+' x'),y:spot(p.y,name+' y')}};
const checkRules=(r,n)=>{obj(r,n,['set','of','steps']);if(r.steps!==null&&!Number.isInteger(r.steps))no(n+' steps is not whole');return{set:one(r.set,n+' set',['mandelbrot','julia','pair']),of:one(r.of,n+' of',['a','b']),steps:r.steps===null?null:num(r.steps,n+' steps',LIMITS.steps)}};
const checkView=(v,n)=>{obj(v,n,['x','y','w','turn']);return{x:spot(v.x,n+' x'),y:spot(v.y,n+' y'),w:wide(v.w,n+' width',LIMITS.width),turn:num(v.turn,n+' turn',[-7,7])}};
/** A clean copy, or a TypeError saying what is wrong. */
export function check(s){obj(s,'state',['v','rules','view','markers','julia','nudge','held','strip','speed']);one(s.v,'version',[1]);obj(s.markers,'markers',['a','b']);obj(s.julia,'julia',['x','y','w']);obj(s.nudge,'nudge',['size','turn']);if(s.held!==null)obj(s.held,'held',['rules','view','a']);
 const rules=checkRules(s.rules,'rules'),markers={a:point(s.markers.a,'marker a'),b:s.markers.b===null?null:point(s.markers.b,'marker b')};if((rules.of==='b'||rules.set==='pair')&&!markers.b)no('there is no marker b');
 return{v:1,rules,view:checkView(s.view,'view'),markers,julia:{x:num(s.julia.x,'julia x',[-4,4]),y:num(s.julia.y,'julia y',[-4,4]),w:num(s.julia.w,'julia width',LIMITS.zwidth)},nudge:{size:wide(s.nudge.size,'nudge size',LIMITS.nudge),turn:one(s.nudge.turn,'nudge turn',[0,1,2,3,4,5,6,7])+0},
  held:s.held===null?null:{rules:checkRules(s.held.rules,'held rules'),view:checkView(s.held.view,'held view'),a:point(s.held.a,'held marker')},strip:one(s.strip,'strip',[true,false]),speed:num(s.speed,'speed',LIMITS.speed)}}
// ---------- changes a hand can make: each takes a draft and leaves it fit to be kept
const clampW=d=>{const lo=D.parse(LIMITS.width[0]),hi=D.parse(LIMITS.width[1]);return D.cmp(d,lo)<0?lo:D.cmp(d,hi)>0?hi:d};
const fit=d=>{const m=D.parse(LIMITS.place);return D.cmp(size(d),m)>0?{n:d.n<0n?-m.n:m.n,k:0}:d};
/** The exact place under a point of the view: u across and v up, in view widths from the middle. Rounded to a ten-thousandth of a pixel or better. */
export function under(view,u,v){const w=D.parse(view.w),c=Math.cos(view.turn),s=Math.sin(view.turn),k=D.placesFor(D.num(w)),f=(a,z)=>D.text(fit(D.round(D.add(D.parse(z),D.mul(w,D.parse(a.toFixed(12)))),k)));return{x:f(u*c-v*s,view.x),y:f(u*s+v*c,view.y)}}
/** Zoom by a factor about a point of the view, which stays where it is on the screen. */
export function zoom(draft,factor,u=0,v=0){const w=D.parse(draft.view.w),n=clampW(D.round(D.mul(w,D.parse(factor.toPrecision(6))),D.placesFor(D.num(w)*factor)+4)),q=D.num(n)/D.num(w),p=under(draft.view,u*(1-q),v*(1-q));draft.view={...draft.view,...p,w:D.short(n)}}
export const pan=(draft,u,v)=>{Object.assign(draft.view,under(draft.view,u,v))};
export const place=(draft,id,u,v)=>{draft.markers[id]=under(draft.view,u,v)};
/** Almost the same: marker b goes a nudge away from marker a. */
export const almostTheSame=draft=>{const t=twin(draft.markers.a,draft.nudge);draft.markers.b={x:D.text(fit(D.parse(t.x))),y:D.text(fit(D.parse(t.y)))}};
/** What was typed, or null if it is not a number this field can hold. kind: 'place' or 'width'. The text that comes back names exactly the number typed. */
export function typed(textIn,kind){const d=typeof textIn==='string'?D.parse(textIn):null;try{return d&&(kind==='width'?wide(D.short(d),'width',LIMITS.width):spot(D.text(d),'place'))}catch{return null}}
/** Keep the parts that did not change, so a hundred steps of undo stay small. */
const share=(next,old)=>{for(const k of['rules','view','markers','julia','nudge','held'])if(JSON.stringify(next[k])===JSON.stringify(old[k]))next[k]=old[k];return next};
export const world={name:'mandelbrot',version:1,check,initial,share,longest:2e4,worth:s=>JSON.stringify(s)!==JSON.stringify(initial())};
