// Bending a rule, and winds: ways of bending that come and go. Wind is data; blow() turns a wind and a moment into a rule.
import{toUV,fromUV,stretch}from'./affine.js';import{tie,box}from'./rules.js';
/** No bend may leave a map stretching more than this (or more than it did before, if that was more). It is why no wind and no hand can stop the plant forgetting. */
export const CAP=.96;
const RAD=Math.PI/180;
/** What a bend may say of each map. turn, twist: degrees. grow: 2^grow times the size. lop: the lopsided part, 2^lop times. slide: along (and round) the stalk: the joint moves to 2^slide of its distance, turned by swing degrees. */
export const PARTS=['turn','grow','twist','lop','slide','swing'];
/** Bend a rule. bend: {maps:[{turn,grow,twist,lop,slide,swing}...], turn, grow}: the last two turn and grow the whole plant about its root. A bend of nothing gives back the very same rule. */
export function bendRule(r,bend,{cap=CAP,tol=1e-6}={}){const B=bend.maps??[],any=o=>o&&PARTS.some(k=>o[k]);if(!bend.turn&&!bend.grow&&!B.some(any))return r;
 const T=(bend.turn??0)*RAD,k=2**(bend.grow??0),fixed=r.stem?r.stem.map:-1;
 return tie({maps:r.maps.map((m,i)=>{const o=B[i]??{};if(i===fixed)return m;const q=toUV(m),t=(o.turn??0)*RAD,g=2**(o.grow??0);let u=q.u*g,v=q.v*g*2**(o.lop??0);
  const top=Math.max(cap,stretch(m)),n=u+v;if(n>top){u*=top/n;v*=top/n}
  const s=k*2**(o.slide??0),a=T+(o.swing??0)*RAD,c=Math.cos(a)*s,z=Math.sin(a)*s;
  return{...fromUV({u,U:q.U+t,v,V:q.V+t+(o.twist??0)*RAD+2*T,e:c*m.e-z*m.f,f:z*m.e+c*m.f}),w:m.w}}),stem:r.stem},tol)}

// ---------- winds
// keys: moments (0 to 1 of `seconds`) and the bend at each. Between them each number moves on one smooth curve that never overshoots a key; every wind begins and ends at nothing.
const flat=b=>{const o=[b.turn??0,b.grow??0];for(let i=0;i<4;i++)for(const k of PARTS)o.push(b.maps?.[i]?.[k]??0);return o};
const full=o=>({turn:o[0],grow:o[1],maps:[0,1,2,3].map(i=>Object.fromEntries(PARTS.map((k,j)=>[k,o[2+i*PARTS.length+j]])))});
/** Smooth, and between two keys always between their values (Fritsch and Carlson, 1980). */
export function through(X,Y,x){const n=X.length;if(x<=X[0])return Y[0];if(x>=X[n-1])return Y[n-1];let i=0;while(x>=X[i+1])i++;const D=k=>(Y[k+1]-Y[k])/(X[k+1]-X[k]),S=k=>{if(k===0||k===n-1)return 0;const a=D(k-1),b=D(k);if(!(a*b>0))return 0;const h=X[k]-X[k-1],g=X[k+1]-X[k];return 3*(h+g)/((2*g+h)/a+(g+2*h)/b)};
 const h=X[i+1]-X[i],t=(x-X[i])/h,u=1-t;return Y[i]*(1+2*t)*u*u+h*S(i)*t*u*u+Y[i+1]*t*t*(3-2*t)-h*S(i+1)*t*t*u}
/** The bend of a wind after s seconds. Flutter comes with the strength of the wind and is nothing at both ends. */
export function gust(wind,s){const q=s/wind.seconds;if(!(q>0)||q>=1)return{};const X=wind.keys.map(k=>k.at),F=wind.keys.map(flat),o=F[0].map((_,j)=>through(X,F.map(f=>f[j]),q)),b=full(o),f=(wind.flutter??0)*Math.sin(Math.PI*q);
 if(f){b.maps[1].turn+=f*(Math.sin(1.9*s)+.6*Math.sin(3.13*s+1));b.maps[2].turn+=2.2*f*Math.sin(2.7*s+.7);b.maps[3].turn+=2.2*f*Math.sin(2.3*s+2.1)}return b}
const span=b=>Math.hypot(b[2]-b[0],b[3]-b[1]);
/** Grow or shrink a plant about its root until its box is `size` from corner to corner. Curling makes a plant small; this holds it before the eye. */
export function resize(r,size,tol=1e-3){const b=box(r,tol);if(!b)return r;const k=size/span(b);return k>0&&Number.isFinite(k)?{maps:r.maps.map(m=>({...m,e:m.e*k,f:m.f*k})),stem:r.stem}:r}
/** The rule at a moment of a wind, held at one size throughout (unless the plant has no edge to measure). Before it and after it: the very same rule, bit for bit. */
export function blow(r,wind,s,{size,...o}={}){const q=bendRule(r,gust(wind,s),o);if(q===r)return r;const b=size===undefined?box(r):null,k=b?span(b):size;return k>0?resize(q,k):q}
/** The light air when no wind blows: it never quite repeats, and starts from nothing. */
export const breeze=(s,size=1)=>{const k=size*Math.min(1,s/4);return{maps:[{},{turn:k*(.55*Math.sin(.61*s)+.3*Math.sin(1.07*s))},{turn:k*(1.6*Math.sin(.83*s+.4)-1.6*Math.sin(.4))},{turn:k*(1.6*Math.sin(.97*s+1.9)-1.6*Math.sin(1.9))}],turn:k*.5*Math.sin(.37*s)}};
const key=(at,main,left,right,more={})=>({at,maps:[{},main,left,right],...more}),none=at=>({at});
export const WINDS=[
 {name:'Curl',seconds:20,flutter:.5,keys:[none(0),key(.2,{turn:-12},{turn:12},{turn:-12}),key(.42,{turn:-24},{turn:24},{turn:-24}),key(.62,{turn:-38,grow:.07},{turn:38},{turn:-38}),key(.76,{turn:-20},{turn:24},{turn:-20}),none(1)]},
 {name:'Snow',seconds:22,flutter:.4,keys:[none(0),key(.22,{turn:14},{turn:10},{turn:0}),key(.45,{turn:36},{turn:30},{turn:0}),key(.6,{turn:60,grow:.05},{turn:30},{turn:0}),key(.72,{turn:45},{turn:20},{turn:0}),none(1)]},
 {name:'Wheels',seconds:22,flutter:.4,keys:[none(0),key(.25,{turn:-20,twist:-8},{turn:20,lop:-.3},{turn:0,grow:.4,lop:-.3}),key(.55,{turn:-51,twist:-21,grow:.07},{turn:49,lop:-.74},{turn:-7,grow:.88,lop:-.6}),key(.72,{turn:-34,twist:-14},{turn:70,lop:-.5},{turn:-30,grow:.7,lop:-.3}),none(1)]},
 {name:'Star',seconds:22,flutter:.4,keys:[none(0),key(.28,{turn:-30},{turn:50},{turn:40,grow:.4}),key(.55,{turn:-62,twist:-30},{turn:110,grow:.2},{turn:116,grow:1}),key(.72,{turn:-40,twist:-15},{turn:70,grow:.1},{turn:60,grow:.6}),none(1)]},
 {name:'Horn',seconds:20,flutter:.5,keys:[none(0),key(.3,{turn:18,twist:-40},{turn:-20,grow:.3},{turn:-50,grow:.4}),key(.58,{turn:35,twist:-160,grow:.05},{turn:-80,grow:.6,lop:-.3},{turn:-70,grow:.85}),key(.75,{turn:22,twist:-90},{turn:-50,grow:.4},{turn:-40,grow:.4}),none(1)]}];
/** The opening: a crozier, tight as a real fern's in spring, comes undone. It ends at nothing, so what it leaves is the fern itself. */
export const UNFURL={name:'Unfurl',seconds:9,flutter:0,keys:[key(0,{turn:-44,grow:.07},{turn:40},{turn:-44}),key(.3,{turn:-27,grow:.03},{turn:30},{turn:-30}),key(.62,{turn:-9},{turn:12},{turn:-12}),key(.86,{turn:1.2},{turn:-2},{turn:2}),none(1)]};
/** The bend at s=0 counts here, unlike a wind. */
export const unfurl=(r,s,o)=>s>=UNFURL.seconds?r:blow(r,UNFURL,Math.max(1e-9,s),o);
