// Every rule of this world as plain data: {name, ...numbers}. Three families, one interface.
//   ripples: two numbers a cell (excitable.js).   hodge, eat, nluky, tube: one byte a cell, as in 1991 (rules1991.js).   copier: one bit a cell (door.js).
import{obj,num,one}from'../../shared/store.js';
import{OPENING,SWIMMERS,NUMBERS,at}from'./excitable.js';
import{RULES91,PRESETS91,rule91}from'./rules1991.js';
export const NAMES=Object.freeze(['ripples','hodge','eat','nluky','tube','copier']);
/** [key, word, least, most, whole?] for each number of a rule: what the strip offers and what a link may carry. */
export const numbersOf=name=>name==='ripples'?NUMBERS.map(q=>[...q,q[0]==='r']):name==='copier'?[]:RULES91[name].numbers.map(q=>[q[0],q[1],q[2],q[3],true]);
export const defaultRule=name=>name==='ripples'?{...OPENING}:name==='copier'?{name}:rule91(name);
export function checkRule(r){obj(r,'rule',['name',...(NAMES.includes(r?.name)?numbersOf(r.name).map(q=>q[0]):[])]);const o={name:one(r.name,'rule name',NAMES)};
 for(const[k,word,lo,hi,whole]of numbersOf(r.name)){const v=num(r[k],word,[lo,hi]);if(whole&&!Number.isInteger(v))throw new TypeError(word+' is not a whole number');o[k]=v}return o}
export const isField=r=>r.name==='ripples';
/** The short row of ready-made rules, ours first, then 1991's defaults, files and manual settings by name. */
export const PRESETS=Object.freeze({Ripples:OPENING,Swimmers:SWIMMERS,Hodge:rule91('hodge'),Eat:rule91('eat'),NLUKY:rule91('nluky'),Tube:rule91('tube'),'Eat, crisp':rule91('eat',{every:1}),Copier:{name:'copier'},...PRESETS91});
/** The states of a whole-number rule in the order a cell passes through them, starting from firing; rest (0) is left out except where it is one of the ring. */
export function ringOf(r){const evens=(a,b)=>{const o=[];for(let s=a;s<=b;s+=2)o.push(s);return o};
 return r.name==='hodge'?Array.from({length:r.n},(_,i)=>i+1):r.name==='eat'?Array.from({length:r.m},(_,i)=>i):r.name==='nluky'?[1,...evens(2,2*r.n)]:r.name==='tube'?[...evens(1,2*r.o-1),...evens(0,2*r.e-2)]:[1]}
export const statesOf=r=>Math.max(2,...(r.name==='hodge'?[r.n+1]:ringOf(r).map(s=>s+1)));
/** Between families the cells cannot be kept as they are, so the pattern is: firing cells become the ring's early states, tired ones its later states. Within a family nothing is touched. */
export function toBytes(f,r,g){const ring=ringOf(r),n=ring.length,early=Math.max(1,Math.round(n*.3));for(let y=0;y<f.H;y++)for(let x=0;x<f.W;x++){const i=at(f,x,y),u=f.u[i],v=Math.min(.8,f.v[i])/.8;g.c[i]=u>.5?ring[Math.min(early-1,v*early|0)]:v>.12&&n>1?ring[Math.min(n-1,early+((1-v)*(n-early)|0))]:0}return g}
export function toField(g,r,f){const ring=ringOf(r),n=ring.length,early=Math.max(1,Math.round(n*.3)),where=new Map(ring.map((s,i)=>[s,i]));for(let y=0;y<g.H;y++)for(let x=0;x<g.W;x++){const i=at(f,x,y),s=g.c[i],k=s===0&&r.name!=='tube'?-1:where.has(s)?where.get(s):-1;f.u[i]=k>=0&&k<early?1:0;f.v[i]=k<0?0:k<early?.8*k/early:.8*(1-(k-early)/Math.max(1,n-early))}return f}
