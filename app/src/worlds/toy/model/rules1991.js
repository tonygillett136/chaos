// The four rules of 1991, by name, with their numbers, their illegal states and their fixed first screen.
// Written from the behaviour recorded in research/02 section 4 and the shipped tables; checked cell for cell against captures of the running program (tests/captures.mjs).
import{ring30}from'./dice.js';
/** Every rule's numbers: name, plain word, least, most, 1991's default. A rule is {name, ...numbers}; plain data, nothing else. */
export const RULES91=Object.freeze({
 hodge:{title:'Hodge',by:'Gerhardt and Schuster',numbers:[['n','Number',1,255,31],['i','Increment',0,255,5]]},
 eat:{title:'Eat',by:'Griffeath and Fisch',numbers:[['m','MaxEat',1,255,9],['every','Deterministic',0,1,0]]},
 nluky:{title:'NLUKY',by:'Rucker',numbers:[['n','N',0,127,7],['l','L',0,9,2],['u','U',0,9,3],['k','K',0,9,2],['y','Y',0,9,2]]},
 tube:{title:'Tube',by:'Margolus and Toffoli',numbers:[['e','Hiding',1,127,4],['o','Eating',2,127,3],['a','Alarm',0,9,3],['jazz','Jazz',0,1,0]]}});
export const rule91=(name,more={})=>({name,...Object.fromEntries(RULES91[name].numbers.map(q=>[q[0],q[4]])),...more});
/** The files shipped on the disk, and settings the manual names. */
export const PRESETS91=Object.freeze({CORRECT:rule91('hodge',{n:29,i:5}),DETAILS:rule91('hodge',{n:120,i:20}),RUG:rule91('hodge',{n:255,i:1}),WOVEN:rule91('hodge',{n:95,i:13}),
 LIFE:rule91('nluky',{n:0,l:3,u:3,k:2,y:3}),BRAIN:rule91('nluky',{n:1,l:2,u:2,k:9,y:9}),STICKS:rule91('nluky',{n:4,l:2,u:2,k:3,y:6}),
 RAINZHA:rule91('nluky'),FADERS:rule91('nluky',{n:7,l:2,u:2,k:2,y:2}),SQUARES:rule91('tube',{a:2}),OCTAGONS:rule91('tube'),JAZZ:rule91('tube',{jazz:1})});
export const GRID91=Object.freeze({high:[240,172],veryHigh:[480,344]});

/** One byte a cell, with a border one cell wide. wrap false: the border keeps whatever it last held, as in 1991. */
export function createCells(W,H,{wrap=true}={}){const P=W+2;return{W,H,P,wrap,c:new Uint8Array(P*(H+2)),d:new Uint8Array(P*(H+2)),gen:0,ring:ring30()}}
export const cloneCells=g=>({...g,c:g.c.slice(),d:g.d.slice(),ring:ring30(...g.ring.state)});
export const cell=(g,x,y)=>(y+1)*g.P+x+1;
/** 1991's F5: bytes from the Rule 30 ring, each row drawn two rows long so that the next row covers the spill. */
export function randomise91(g){const{P,H,c,ring}=g;for(let y=0;y<H;y++)for(let i=0;i<P;i++){const s=ring.next(),o=y*P+2*i;c[o]=s&255;c[o+1]=s>>8}return g}

/** table[state + 256*k]: k is the average of the eight for Hodge, the count of odd ones for NLUKY and Tube. */
export function table91(r){const t=new Uint8Array(65536),{name}=r;for(let k=0;k<256;k++)for(let C=0;C<256;C++){let s=0;
 if(name==='hodge'){const N=r.n,I=r.i;if(C===0)s=k===0?0:k>=I&&k<=(2*I&255)?I:(I>>1)+1;else if(C<N){s=k+I&255;if(s>=N)s=N}}
 else if(name==='nluky'){const within=(lo,hi)=>lo<=hi?k>=lo&&k<=hi:k>=lo||k<=hi,top=2*r.n;s=C===0?(within(r.l,r.u)?1:0):C===1?(within(r.k,r.y)?1:r.n?2:0):C&1||C>top?(C>240?1:0):C<top?C+2:0}
 else{const top=2*r.e-2,odd=2*r.o-1,safe=k<r.a||r.jazz===1&&k===r.a+1,m=top>odd?top:odd+1;s=C%m;if(C&1){if(C<=odd)s=C===odd?0:C===1?(safe?1:3):C+2}else if(C<=top)s=C<top?C+2:safe?1:3}
 t[C+256*k]=s}return t}
let last=null,lastKey='';const tableOf=r=>{const k=JSON.stringify(r);if(k!==lastKey){last=table91(r);lastKey=k}return last};
export function border(g){const{W,H,P,wrap,c}=g;if(!wrap)return;c.copyWithin(0,H*P,(H+1)*P);c.copyWithin((H+1)*P,P,2*P);for(let y=0;y<H+2;y++){const o=y*P;c[o]=c[o+W];c[o+W+1]=c[o+1]}}
/** n generations, all cells at once. The 1991 order of the eight neighbours is kept, because random Eat picks one by number. */
export function step91(g,r,n=1){const{W,H,P}=g;for(let q=0;q<n;q++){border(g);const c=g.c,d=g.d;
 if(r.name==='eat'){const M=r.m,o=[-P-1,-P,-P+1,-1,1,P-1,P,P+1];for(let y=1;y<=H;y++)for(let i=y*P+1,e=i+W;i<e;i++){const C=c[i]%M,T=(c[i]+1)%M;let hit=false;if(r.every)hit=c[i+o[0]]===T||c[i+o[1]]===T||c[i+o[2]]===T||c[i+o[3]]===T||c[i+o[4]]===T||c[i+o[5]]===T||c[i+o[6]]===T||c[i+o[7]]===T;else hit=c[i+o[g.ring.next()&7]]===T;d[i]=hit?T:C}}
 else{const t=tableOf(r),sum=r.name==='hodge';for(let y=1;y<=H;y++)for(let i=y*P+1,e=i+W;i<e;i++){const k=sum?c[i-P-1]+c[i-P]+c[i-P+1]+c[i-1]+c[i+1]+c[i+P-1]+c[i+P]+c[i+P+1]>>3:(c[i-P-1]&1)+(c[i-P]&1)+(c[i-P+1]&1)+(c[i-1]&1)+(c[i+1]&1)+(c[i+P-1]&1)+(c[i+P]&1)+(c[i+P+1]&1);d[i]=t[c[i]+256*k]}}
 if(!g.wrap){for(let x=0;x<P;x++){d[x]=c[x];d[(H+1)*P+x]=c[(H+1)*P+x]}for(let y=0;y<H+2;y++){d[y*P]=c[y*P];d[y*P+W+1]=c[y*P+W+1]}}
 g.c=d;g.d=c;g.gen++}return g}
/** The colour number, 0 to 15, that 1991 showed for a state. */
export const colour91=(s,name)=>(name==='nluky'&&s>2?(s>>1)+1:s)&15;
/** 1991's shapes, in state 1, about the middle: square a quarter of the grid wide, diamond half its height or less, ring an ellipse. add false clears first. */
export function shape91(g,which,add=true){const{W,H,c}=g;if(!add)c.fill(0);const put=(x,y)=>{if(x>=0&&y>=0&&x<W&&y<H)c[cell(g,x,y)]=1},X=W>>1,Y=H>>1;
 if(which==='square')for(let y=0;y<H>>2;y++)for(let x=0;x<W>>2;x++)put((3*W>>3)+x,(3*H>>3)+y);
 else if(which==='diamond'){const R=H>>3;for(let y=-R;y<=R;y++)for(let x=-(R-Math.abs(y));x<=R-Math.abs(y);x++)put(X+x,Y+y)}
 else if(which==='ring')for(let y=-21;y<=21;y++)for(let x=-30;x<=30;x++){const q=x*x*441+y*y*900,edge=441*900;if(q<=edge&&((Math.abs(x)+1)**2*441+y*y*900>edge||x*x*441+(Math.abs(y)+1)**2*900>edge))put(X+x,Y+y)}
 else throw new TypeError('no such shape: '+which);return g}
/** How many cells are not in state 0. */
export function live91(g){let n=0;for(let y=1;y<=g.H;y++)for(let i=y*g.P+1,e=i+g.W;i<e;i++)if(g.c[i])n++;return n}
