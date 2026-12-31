// The living bed: what the state (state.js) describes, run. A bed made from the same state always holds the same cells.
import{dice,ring30}from'./dice.js';
import{createField,cloneField,step,scatter,cut,at}from'./excitable.js';
import{createCells,cloneCells,step91,randomise91,shape91,cell}from'./rules1991.js';
import{copyStep}from'./door.js';
import{isField,statesOf,toBytes,toField}from'./rules.js';
/** A bed at the state's first event, before anything has happened. */
function blank(s,t){const[W,H]=s.size;return{W,H,wrap:s.wrap,rule:null,from:null,to:null,t0:0,t1:0,t,f:createField(W,H,{wrap:s.wrap}),g:null}}
const make=b=>{b.g=createCells(b.W,b.H,{wrap:b.wrap});return b.g};
/** The numbers in force now: part-way, if the rule is being turned slowly. */
export function ruleNow(b){if(!b.from)return b.rule;const z=(b.t-b.t0)/(b.t1-b.t0);if(z>=1){b.rule=b.to;b.from=b.to=null;return b.rule}const o={...b.to};for(const k of['a','b','e','g'])o[k]=b.from[k]+(b.to[k]-b.from[k])*z;if(b.to.g===0)o.r=b.from.r;else if(b.from.g!==0)o.r=Math.round(b.from.r+(b.to.r-b.from.r)*z);return o}
/** Change the rule on the running cells. over: how many steps to take about it, for ripples only. */
function setRule(b,rule,over=0){const now=ruleNow(b);b.from=b.to=null;
 if(now&&isField(now)&&isField(rule)&&over>0){b.from=now;b.to=rule;b.t0=b.t;b.t1=b.t+over;return}
 if(now&&isField(now)&&!isField(rule)){toBytes(b.f,rule,make(b));b.f=null}else if(now&&!isField(now)&&isField(rule)){b.f=toField(b.g,now,createField(b.W,b.H,{wrap:b.wrap}));b.g=null}else if(!now&&!isField(rule)){make(b);b.f=null}
 b.rule=rule}
const D=Math.SQRT1_2,TURN=[[1,0],[D,D],[0,1],[-D,D],[-1,0],[-D,-D],[0,-1],[D,-D]];
/** A swimmer, 12 cells wide, facing one of eight ways (0 right, 2 down). It takes about 1,500 steps to settle to its own size. */
export function putSwimmer(f,x,y,turn){const[c,s]=TURN[turn];for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++){const X=Math.floor(x)+i,Y=Math.floor(y)+j,p=i*c+j*s,q=-i*s+j*c;if(p<-6||p>=6||q<-6||q>=6)continue;let a=X,b=Y;if(f.wrap){a=(X%f.W+f.W)%f.W;b=(Y%f.H+f.H)%f.H}else if(a<0||b<0||a>=f.W||b>=f.H)continue;const k=at(f,a,b);f.u[k]=p>=0?1:0;f.v[k]=p<0?.5:0}}
function start(b,e){if(b.from){b.rule=b.to;b.from=b.to=null}const F=isField(b.rule);if(F)b.f=createField(b.W,b.H,{wrap:b.wrap});else{make(b);b.g.ring=ring30(e.seed&65535,0)}
 if(e.how==='static'){const r=dice(e.seed);if(F)scatter(b.f,r,e.block);else{const n=statesOf(b.rule),B=e.block,nx=Math.ceil(b.W/B),A=Array.from({length:nx*Math.ceil(b.H/B)},()=>r()*n|0);for(let y=0;y<b.H;y++)for(let x=0;x<b.W;x++)b.g.c[cell(b.g,x,y)]=A[(y/B|0)*nx+(x/B|0)]}}
 else if(e.how==='1991'){if(F)scatter(b.f,dice(e.seed),20);else randomise91(b.g)}
 else if(e.how==='swimmers'&&F){const r=dice(e.seed),n=e.block;for(let k=0;k<n;k++)putSwimmer(b.f,(k+.2+.6*r())*b.W/n,b.H*(.2+.6*r()),r()*8|0)}
 else if(e.how==='square'||e.how==='diamond'||e.how==='ring'){const g=F?createCells(b.W,b.H):b.g;shape91(g,e.how);if(F)for(let i=0;i<g.c.length;i++)b.f.u[i]=g.c[i]}
 else if(e.how==='one'||e.how==='swimmers'){if(F)b.f.u[at(b.f,b.W>>1,b.H>>1)]=1;else b.g.c[cell(b.g,b.W>>1,b.H>>1)]=1}}
/** A line through the points, w cells across. On a bed that wraps, points may lie past the edge; the line goes on from the other side. */
function stroke(b,pts,w,on){const f=b.f??{W:b.W,H:b.H,P:b.g.P,u:b.g.c,v:new Uint8Array(b.g.c.length)},ink={u:on?1:0,v:0},all=pts.length>1?pts:[pts[0],pts[0]],xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),far=b.wrap?1:0;
 for(let j=-far;j<=far;j++)for(let i=-far;i<=far;i++){const X=i*b.W,Y=j*b.H;if(Math.max(...xs)+X<-w||Math.min(...xs)+X>b.W+w||Math.max(...ys)+Y<-w||Math.min(...ys)+Y>b.H+w)continue;for(let k=1;k<all.length;k++)cut(f,all[k-1][0]+X,all[k-1][1]+Y,all[k][0]+X,all[k][1]+Y,w,ink)}}
/** Do one event of the log to the bed, now. */
export function act(b,e){if(e.do==='rule')setRule(b,e.rule,e.over);else if(e.do==='start')start(b,e);else if(e.do==='cut'||e.do==='draw')stroke(b,e.pts,e.w,e.do==='draw');
 else if(e.do==='flip'){const x=Math.min(b.W-1,Math.floor(e.x)),y=Math.min(b.H-1,Math.floor(e.y));if(b.f){const i=at(b.f,x,y);b.f.u[i]=b.f.u[i]>.5?0:1}else{const i=cell(b.g,x,y),n=statesOf(b.rule);b.g.c[i]=(b.g.c[i]+1)%n}}
 else if(e.do==='swimmer'){if(b.f)putSwimmer(b.f,e.x,e.y,e.turn);else b.g.c[cell(b.g,Math.min(b.W-1,Math.floor(e.x)),Math.min(b.H-1,Math.floor(e.y)))]=1}else throw new TypeError('unknown event');return b}
/** n generations. */
export function advance(b,n=1){for(let k=0;k<n;){if(b.from){step(b.f,ruleNow(b),1);k++;b.t++;ruleNow(b)}else{if(b.f)step(b.f,b.rule,n-k);else if(b.rule.name==='copier')for(let j=k;j<n;j++)copyStep(b.g);else step91(b.g,b.rule,n-k);b.t+=n-k;k=n}}return b}
/** The whole story again, from the first event to the state's own moment. twin: true leaves out what was marked 'almost'. */
export function replay(s,{twin=false,until=s.t}={}){const b=blank(s,s.log[0].t);for(const e of s.log){if(e.t>until)break;advance(b,e.t-b.t);if(!(twin&&e.almost))act(b,e)}return advance(b,Math.max(0,until-b.t))}
export const cloneBed=b=>({...b,f:b.f&&cloneField(b.f),g:b.g&&cloneCells(b.g)});
/** One typed array holding the bed as it stands, for the store to keep beside an undo step; and back. A rule being turned slowly goes on turning.
 *  Fields are kept in 32 bits (`exact` keeps 64): what is put back then differs by at most one part in ten million. */
export function save(b,exact=false){const r=b.rule&&JSON.stringify([b.t,b.rule,b.from,b.to,b.t0,b.t1,b.wrap,b.W,b.H,b.f?'f':'g',b.g?b.g.ring.state:0,exact]),head=new TextEncoder().encode(r),n=b.f?new Uint8Array((exact?new Float64Array([...b.f.u,...b.f.v]):Float32Array.from({length:2*b.f.u.length},(_,i)=>i<b.f.u.length?b.f.u[i]:b.f.v[i-b.f.u.length])).buffer):b.g.c,o=new Uint8Array(4+head.length+n.length);new DataView(o.buffer).setUint32(0,head.length);o.set(head,4);o.set(n,4+head.length);return o}
export function load(kept){const n=new DataView(kept.buffer,kept.byteOffset).getUint32(0),[t,rule,from,to,t0,t1,wrap,W,H,kind,ring,exact]=JSON.parse(new TextDecoder().decode(kept.subarray(4,4+n))),body=kept.slice(4+n),b={W,H,wrap,rule,from,to,t0,t1,t,f:null,g:null};
 if(kind==='f'){b.f=createField(W,H,{wrap});const a=exact?new Float64Array(body.buffer):new Float32Array(body.buffer),m=b.f.u.length;for(let i=0;i<m;i++){b.f.u[i]=a[i];b.f.v[i]=a[m+i]}}else{make(b);b.g.c.set(body);b.g.ring=ring30(...ring)}return b}
