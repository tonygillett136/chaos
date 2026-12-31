// Almost the same. Here the thing you place is c, and c is the rule itself: a nudge changes the law, not the start. Say so wherever this is shown.
import*as D from'./decimal.js';
import{decide,deciding,julia,follow}from'./exact.js';
import{drain}from'./deep.js';
import{escape}from'./field.js';
import{pairs}from'./julia.js';
import{copySlowly}from'./copies.js';
const R=Math.SQRT1_2,DIRS=[[1,0],[R,R],[0,1],[-R,R],[-1,0],[-R,-R],[0,-1],[R,-R]];
/** The twin: size (text or number) in one of eight directions, turn in eighths of a circle from the right, anticlockwise. Exact text in, exact text out. */
export function twin(at,{size,turn}){const s=D.parse(size),[a,b]=DIRS[turn&7],k=Math.max(s.k+6,0),f=u=>D.round(D.mul(s,D.parse(u.toFixed(17))),k);return{x:D.text(D.add(D.parse(at.x),f(a))),y:D.text(D.add(D.parse(at.y),f(b)))}}
/** Both runs, and what differs, measured. {a,b: decisions, sets:[..], crossed, parts: the step at which the two orbits are .1 apart (0 if never in `steps`), moved: how far a grain of the Julia set moves, middle and most}. */
export function almost(at,nudge,random,{steps=1000,grains=2000,most=20000}={}){const to=twin(at,nudge),A=[D.parse(at.x),D.parse(at.y)],B=[D.parse(to.x),D.parse(to.y)],a=decide(...A,{steps:most}),b=decide(...B,{steps:most}),p=A.map(D.num),q=B.map(D.num);
 let u=[0,0],v=[0,0],parts=0;for(let n=1;n<=steps;n++){u=[u[0]*u[0]-u[1]*u[1]+p[0],2*u[0]*u[1]+p[1]];v=[v[0]*v[0]-v[1]*v[1]+q[0],2*v[0]*v[1]+q[1]];if(Math.hypot(u[0]-v[0],u[1]-v[1])>.1){parts=n;break}if(u[0]**2+u[1]**2>16||v[0]**2+v[1]**2>16){parts=n;break}}
 const m=pairs(p,q,grains,random);return{to,a,b,sets:[julia(a),julia(b)],crossed:a.is!==b.is&&a.is!=='open'&&b.is!=='open',parts,moved:{mid:m.mid,most:m.most}}}
/** The smallest nudge found that turns one piece into dust, or dust into one piece. {found,to,size,turn?,from,end, atLeast}: `atLeast` is a proven lower bound when c is outside: nothing nearer than that is in the set.
 *  Inside, eight directions are searched outwards and then halved; outside, the distance estimate says how far to look, and the nearest small copy is found. */
export function*edging(at,{halvings=30,steps=4000}={}){const x=D.parse(at.x),y=D.parse(at.y),from=yield*deciding(x,y,{steps});if(from.is==='open')return{found:false,why:'this place is itself not decided',from};
 const P=[D.num(x),D.num(y)],far=Math.hypot(...P);
 if(from.is==='in'){let best=null;for(let turn=0;turn<8;turn++){let lo=0,hi=0,to,end;for(let s=best?best.size:1e-6*(1+far);s<=5;s*=best?2:1.6){const p=ends(at,s,turn),d=yield*deciding(...p,{steps});if(d.is==='out'){hi=s;to=p;end=d;break}if(best)break;lo=s}
   if(!hi)continue;for(let k=0;k<halvings&&hi/lo>1.0001;k++){const m=lo?Math.sqrt(lo*hi):hi/4,p=ends(at,m,turn),d=yield*deciding(...p,{steps});if(d.is==='out'){hi=m;to=p;end=d}else if(d.is==='in')lo=m;else break;if(hi<1e-300)break}
   if(!best||hi<best.size)best={size:hi,turn,in:lo,to:{x:D.text(to[0]),y:D.text(to[1])},end}}
  if(!best)return{found:false,why:'nothing within 5',from};return{found:true,to:best.to,size:best.size,turn:best.turn,within:best.in,from,end:best.end}}
 // Outside. Far out the nearest part is big; close in, a small copy does.
 const e=escape(P[0],P[1],Math.max(1000,from.steps+100));let best=null;const offer=function*(X,Y){const d=yield*deciding(X,Y,{steps});if(d.is!=='in')return;const s=Math.hypot(D.num(D.sub(X,x)),D.num(D.sub(Y,y)));if(!best||s<best.size)best={size:s,to:{x:D.text(X),y:D.text(Y)},end:d}};
 for(const r of[.3,1,2])for(let turn=0;turn<8;turn++){const s=e.hi*r,q=ends(at,s,turn);yield*offer(...q)}
 for(const r of[.5,1,2]){const c=yield*copySlowly(x,y,e.hi*r,{max:from.steps+50});if(c&&c.off<=20*e.hi)yield*offer(D.round(c.x,Math.ceil(-Math.log10(c.size))+8),D.round(c.y,Math.ceil(-Math.log10(c.size))+8))}
 if(!best){const h=P[0]-.25,t=Math.atan2(P[1],h);for(let s=e.hi;s<far+2;s*=1.5)for(let turn=0;turn<8;turn++){yield*offer(...ends(at,s,turn));if(best)break}void t}
 // then walk back along the way there, as long as places nearer still are in the set
 if(best){const X=D.parse(best.to.x),Y=D.parse(best.to.y),dx=D.sub(X,x),dy=D.sub(Y,y),k=Math.max(X.k,Y.k)+6;let lo=e.lo/best.size,hi=1;const S=best.size;for(let i=0;i<halvings&&hi/lo>1.0001;i++){const m=Math.sqrt(lo*hi),t=D.parse(m.toFixed(12)),A=D.round(D.add(x,D.mul(dx,t)),k),B=D.round(D.add(y,D.mul(dy,t)),k),d=yield*deciding(A,B,{steps});if(d.is==='in'){hi=m;best={size:S*m,to:{x:D.text(A),y:D.text(B)},end:d}}else lo=m}}
 return best?{found:true,...best,from,atLeast:e.lo}:{found:false,why:'nothing found',from,atLeast:e.lo}}
export const edge=(...a)=>drain(edging(...a));
const ends=(at,size,turn)=>{const t=twin(at,{size:size.toPrecision(6),turn});return[D.parse(t.x),D.parse(t.y)]};
export{follow};
