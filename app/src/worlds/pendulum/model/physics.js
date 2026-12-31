// World 1, the pendulum itself. Only + - * / and square root, so every browser gets the same bits.
//   a = -k p - g v + sum q d / (|d|^2 + h2)^1.5        fixed-step fourth-order Runge-Kutta
// "Caught" is decided by energy: friction only takes energy away, so once a bob has less than the lowest pass out of a hollow it
// can never leave. The hollows and passes are found for whatever magnets are there now (see wells), with bounds, not by luck.
export const MAX_TIME=60,SPEED=1.55,MAX_MAGNETS=12;          // SPEED: seconds of swing time played in one second on screen
const T3=Math.sqrt(3)/2;
export const defaultRules=()=>({magnets:[{id:0,x:0,y:1,q:1},{id:1,x:-T3,y:-.5,q:1},{id:2,x:T3,y:-.5,q:1}],k:.5,g:.2,h2:.0625,step:.02});

// ---------- a short name for a set of rules; the order of the magnets counts, because it decides the last bit of a sum
const F8=new Float64Array(1),U4=new Uint32Array(F8.buffer),mix=(h,v)=>{h=Math.imul(h^v,0x9E3779B1);return h^(h>>>15)};
export function rulesKey(r){let a=0x1234567,b=0x89ABCDE;const put=v=>{F8[0]=v+0;a=mix(a,U4[0]);b=mix(b,U4[1]);a=mix(a,b);b=mix(b,a)};
 put(r.magnets.length);for(const m of r.magnets){put(m.id);put(m.x);put(m.y);put(m.q)}put(r.k);put(r.g);put(r.h2);put(r.step);
 return(a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0')}

// ---------- rules laid out for speed
function compile(r){const n=r.magnets.length,c={n,k:r.k,g:r.g,h2:r.h2,step:r.step,mx:new Float64Array(n),my:new Float64Array(n),mq:new Float64Array(n),ids:r.magnets.map(m=>m.id)};
 r.magnets.forEach((m,i)=>{c.mx[i]=m.x;c.my[i]=m.y;c.mq[i]=m.q});return c}
let AX=0,AY=0,PV=0;                                          // results of the last pull()
function pull(c,x,y){const{n,mx,my,mq,h2,k}=c;let ax=-k*x,ay=-k*y,v=0;for(let i=0;i<n;i++){const dx=mx[i]-x,dy=my[i]-y,r=dx*dx+dy*dy+h2,s=Math.sqrt(r),u=mq[i]/s,f=u/r;ax+=dx*f;ay+=dy*f;v+=u}AX=ax;AY=ay;PV=k*.5*(x*x+y*y)-v}

/** Acceleration at state s=[x,y,vx,vy]. */
export function accel(s,rules){const c=compile(rules);pull(c,s[0],s[1]);return[AX-c.g*s[2],AY-c.g*s[3]]}
/** Height of the landscape at a point. */
export function potential(x,y,rules){pull(compile(rules),x,y);return PV}
export function energy(s,rules){pull(compile(rules),s[0],s[1]);return .5*(s[2]*s[2]+s[3]*s[3])+PV}

// One step, given that pull(c,s) has just been done. Writes into o (o may be s).
function kick(c,s,o){const g=c.g,h=c.step,H=h/2,x=s[0],y=s[1],v=s[2],w=s[3],a1=AX-g*v,b1=AY-g*w,v2=v+H*a1,w2=w+H*b1;
 pull(c,x+H*v,y+H*w);const a2=AX-g*v2,b2=AY-g*w2,v3=v+H*a2,w3=w+H*b2;
 pull(c,x+H*v2,y+H*w2);const a3=AX-g*v3,b3=AY-g*w3,v4=v+h*a3,w4=w+h*b3;
 pull(c,x+h*v3,y+h*w3);const a4=AX-g*v4,b4=AY-g*w4,z=h/6;
 o[0]=x+z*(v+2*v2+2*v3+v4);o[1]=y+z*(w+2*w2+2*w3+w4);o[2]=v+z*(a1+2*a2+2*a3+a4);o[3]=w+z*(b1+2*b2+2*b3+b4)}
/** One fixed step. Returns a new state. */
export function step(s,rules){const c=compile(rules),o=[0,0,0,0];pull(c,s[0],s[1]);kick(c,s,o);return o}

// ---------- the landscape: every hollow, pass and peak
// The bed is cut into squares. A square is thrown away when the slope at its middle is too steep to reach zero inside it (bounds on the
// second and third derivatives), and kept when it provably holds at most one level point, which Newton's method then finds. What is still
// unclear at the smallest size is kept as "vague", and nothing is ever declared caught above it: late rather than wrong.
const Q={gx:0,gy:0,a:0,b:0,d:0,L:0,T:0,v:0};
function look(c,x,y,r){const{n,mx,my,mq,h2,k}=c;let gx=k*x,gy=k*y,a=k,b=0,d=k,L=k,T=0,v=k*.5*(x*x+y*y);
 for(let i=0;i<n;i++){const dx=x-mx[i],dy=y-my[i],q=mq[i],e=dx*dx+dy*dy,s=e+h2,w=Math.sqrt(s),f=q/(s*w),f5=3*f/s,m=q<0?-q:q;
  gx+=dx*f;gy+=dy*f;a+=f-f5*dx*dx;b-=f5*dx*dy;d+=f-f5*dy*dy;v-=q/w;
  const D=Math.sqrt(e),lo=D>r?D-r:0,hi=D+r,sl=lo*lo+h2,u=hi*hi/(hi*hi+h2),t=Math.sqrt(u),z=t*(15*u-9),i1=m/sl;
  L+=i1/Math.sqrt(sl)*(3*u-1>1?3*u-1:1);T+=i1/sl*(z>2.6833?z:2.6833)}
 Q.gx=gx;Q.gy=gy;Q.a=a;Q.b=b;Q.d=d;Q.L=L;Q.T=T;Q.v=v}
const R2=Math.SQRT2,BUDGET=24000,SMALL=1e-6;
function levelPoints(c){
 let far=0,neg=0;for(let i=0;i<c.n;i++){const d=Math.sqrt(c.mx[i]*c.mx[i]+c.my[i]*c.my[i]);if(d>far)far=d;if(c.mq[i]<0)neg-=c.mq[i]}
 let R=far+.1;if(c.k>0)while(c.k*R*(R-far)*(R-far)<=neg)R=far+(R-far)*1.2;else R=far+6; // beyond R there is no level point (k>0)
 let half=R/8,cells=[],pts=[],vague=[],looked=0;for(let j=0;j<8;j++)for(let i=0;i<8;i++)cells.push(-R+(2*i+1)*half,-R+(2*j+1)*half);
 while(cells.length){const next=[],r=half*R2,stop=half<SMALL||looked+cells.length/2>BUDGET;
  for(let i=0;i<cells.length;i+=2){const x=cells[i],y=cells[i+1];looked++;look(c,x,y,r);
   const g=Math.sqrt(Q.gx*Q.gx+Q.gy*Q.gy);if(g>Q.L*r)continue;
   const{a,b,d,T}=Q,m=(a+d)/2,w=Math.sqrt((a-d)*(a-d)/4+b*b),e1=m-w,e2=m+w,A1=e1<0?-e1:e1,A2=e2<0?-e2:e2,big=A1>A2?A1:A2,small=A1>A2?A2:A1;
   if(g>big*r+.5*T*r*r)continue;
   if(T*r<.5*small){                                         // at most one level point in this square
    const D=a*d-b*b,sx=(d*Q.gx-b*Q.gy)/D,sy=(a*Q.gy-b*Q.gx)/D;if(Math.sqrt(sx*sx+sy*sy)>2*r)continue;
    let px=x,py=y,ok=false;for(let t=0;t<30;t++){look(c,px,py,0);const D=Q.a*Q.d-Q.b*Q.b,ux=(Q.d*Q.gx-Q.b*Q.gy)/D,uy=(Q.a*Q.gy-Q.b*Q.gx)/D;px-=ux;py-=uy;const s=ux*ux+uy*uy;if(!(s<4*R*R))break;if(s<1e-26){ok=true;break}}
    if(ok){const E=half+1e-9,ex=px-x,ey=py-y;if(ex<=E&&-ex<=E&&ey<=E&&-ey<=E&&!pts.some(p=>(p.x-px)*(p.x-px)+(p.y-py)*(p.y-py)<1e-14))pts.push({x:px,y:py});continue}}
   if(stop)vague.push({x,y,low:Q.v-g*r-.5*Q.L*r*r});
   else{const q=half/2;next.push(x-q,y-q,x+q,y-q,x-q,y+q,x+q,y+q)}}
  cells=next;half/=2}
 return{pts,vague,R,looked}}

// Slide downhill, never uphill, until inside the bowl of a known hollow. Returns its number, or -1 if unsure.
function slide(c,W,x,y){const rho=.15;for(let t=0;t<4000;t++){for(let i=0;i<W.length;i++){const w=W[i],dx=x-w.x,dy=y-w.y;if(dx*dx+dy*dy<w.bowl*w.bowl)return i}
  look(c,x,y,rho);const g=Math.sqrt(Q.gx*Q.gx+Q.gy*Q.gy);if(g<1e-13)return-1;let s=1/Q.L;if(s*g>rho)s=rho/g;x-=s*Q.gx;y-=s*Q.gy}return-1}

const MARGIN=.005;
function survey(rules){const c=compile(rules),{pts,vague,R,looked}=levelPoints(c),W=[],passes=[],peaks=[],h=Math.sqrt(c.h2);
 // What lies here: the nearest attracting magnet, if it is within one softening length. Ties go to the earlier magnet.
 const at=(x,y)=>{let b=-1,bd=h;for(let i=0;i<c.n;i++)if(c.mq[i]>0){const dx=x-c.mx[i],dy=y-c.my[i],d=Math.sqrt(dx*dx+dy*dy);if(d<bd-1e-9){bd=d;b=i}}return b};
 for(const p of pts){look(c,p.x,p.y,0);const m=(Q.a+Q.d)/2,w=Math.sqrt((Q.a-Q.d)*(Q.a-Q.d)/4+Q.b*Q.b),e1=m-w,e2=m+w,v=Q.v,{a,b,d}=Q;
  if(e1>0){let bowl=.1;for(let t=0;t<40;t++){look(c,p.x,p.y,bowl);if(Q.T*bowl<.8*e1)break;bowl*=.7}
   const i=at(p.x,p.y);W.push({x:p.x,y:p.y,end:i<0?'none':c.ids[i],v,bowl,soft:e1,deep:i<0?.03125*(c.k>.1?c.k:.1):.7*c.mq[i]/h,pass:Infinity,below:0})}
  else if(e2<0)peaks.push({x:p.x,y:p.y,v});
  else{let ux=b,uy=e1-a;if(ux*ux+uy*uy<1e-24){ux=e1-d;uy=b}const l=Math.sqrt(ux*ux+uy*uy);if(l>0){ux/=l;uy/=l}else{ux=a<d?1:0;uy=a<d?0:1}passes.push({x:p.x,y:p.y,v,ux,uy,down:-e1,joins:null})}}
 // Which hollows does each pass join? Raise the water: a hollow stays certain until its lake meets one with a different ending.
 let cap=Infinity;passes.sort((p,q)=>p.v-q.v);const top=W.map((_,i)=>i),find=i=>{while(top[i]!=i)i=top[i];return i},pure=W.map(()=>true);
 const spoil=(i,v)=>{if(pure[i])for(let j=0;j<W.length;j++)if(find(j)==i)W[j].pass=v;pure[i]=false};
 for(const p of passes){let d=.1;for(let t=0;t<40;t++){look(c,p.x,p.y,d);if(Q.T*d<.8*p.down)break;d*=.7}
  const i=slide(c,W,p.x+d*p.ux,p.y+d*p.uy),j=slide(c,W,p.x-d*p.ux,p.y-d*p.uy);p.joins=[i,j];if(i<0||j<0){if(p.v<cap)cap=p.v;continue}
  const a=find(i),b=find(j);if(a==b)continue;if(!(pure[a]&&pure[b]&&W[a].end===W[b].end)){spoil(a,p.v);spoil(b,p.v);pure[a]=pure[b]=false}top[a]=b}
 if(!(c.k>0)){let v=0;for(let i=0;i<c.n;i++)if(c.mq[i]>0){const d=R-Math.sqrt(c.mx[i]*c.mx[i]+c.my[i]*c.my[i]);v-=c.mq[i]/Math.sqrt(d*d+c.h2)}if(v<cap)cap=v} // no spring: it may drift off
 // Vague places: harmless if every ending there could have is the same as the hollow's own.
 let vagueNone=Infinity,vagueAny=Infinity;for(const p of vague){let near=false;for(let i=0;i<c.n;i++)if(c.mq[i]>0){const dx=p.x-c.mx[i],dy=p.y-c.my[i];if(dx*dx+dy*dy<c.h2*1.1)near=true}if(near){if(p.low<vagueAny)vagueAny=p.low}else if(p.low<vagueNone)vagueNone=p.low}
 const sound=vague.length>0||W.length-passes.length+peaks.length==1; // the count every such landscape must satisfy
 for(const w of W){const m=w.end==='none'?vagueAny:vagueAny<vagueNone?vagueAny:vagueNone;if(m<w.pass)w.pass=m;if(cap<w.pass)w.pass=cap;
  if(!sound){const v=w.v+.05*w.soft*w.bowl*w.bowl;if(v<w.pass)w.pass=v}
  const room=w.pass-w.v,edge=.25*room<MARGIN?.25*room:MARGIN,a=w.pass-edge,b=w.v+w.deep;w.below=a<b?a:b}
 // Nothing attracts and the hollow is a trough or too flat to pin down (a repeller exactly on the centre): the only ending is 'none'.
 let trough=-Infinity;if(vague.length&&c.k>0&&!c.mq.some(q=>q>0)){let v=vagueNone;for(const w of W)if(w.v<v)v=w.v;trough=v+.03125*(c.k>.1?c.k:.1)}
 let gate=trough;for(const w of W)if(w.below>gate)gate=w.below;
 return{c,wells:W,passes,peaks,vague,sound,looked,gate,trough}}

let kept=new Map();
function surveyOf(rules){const k=rulesKey(rules);let s=kept.get(k);if(!s){s=survey(rules);if(kept.size>=16)kept.delete(kept.keys().next().value);kept.set(k,s)}return s}
/** Resting places and passes for these rules.
 *  {wells:[{x,y,end:id|'none',v,pass,below}], passes:[{x,y,v,joins}], peaks, vague, sound, caught(state)->id|'none'|null}
 *  pass: energy at which the hollow opens to a different ending. below: the energy under which we say "caught". */
export function wells(rules){const S=surveyOf(rules);return{wells:S.wells.map(w=>({...w})),passes:S.passes.map(p=>({...p})),peaks:S.peaks.map(p=>({...p})),vague:S.vague.length,sound:S.sound,looked:S.looked,
 caught:s=>{pull(S.c,s[0],s[1]);const w=new Swing({x:s[0],y:s[1],vx:s[2],vy:s[3]},S);return w.verdict()}}}
export const forgetWells=()=>{kept=new Map()};               // for timing

// ---------- one bob on its way. run() and the live picture both use this, so they cannot disagree.
export class Swing{
 constructor(start,survey){this.s=[+start.x,+start.y,+(start.vx??0),+(start.vy??0)];this.n=0;this.use(survey)}
 use(survey){this.S=survey;this.gate=survey.c.g>0?survey.gate:-Infinity} // no friction, no capture
 // Has it been caught where it stands? pull() must just have been done here.
 verdict(){const s=this.s,E=.5*(s[2]*s[2]+s[3]*s[3])+PV;if(!(E<this.gate))return null;return this.ask(E)}
 ask(E){const s=this.s,S=this.S,W=S.wells;if(E<S.trough)return'none';
  const i=slide(S.c,W,s[0],s[1]);if(i<0){this.gate=E-.002;return null}if(E<W[i].below)return W[i].end;
  let g=-Infinity;if(E<W[i].pass)g=E-.02;for(const w of W)if(w.below<=E&&w.below>g)g=w.below;if(S.trough>g&&S.trough<=E)g=S.trough;this.gate=g;return null}
 /** Decide or move on one step: returns the ending, or null after stepping. */
 go(){const s=this.s,c=this.S.c;pull(c,s[0],s[1]);if(.5*(s[2]*s[2]+s[3]*s[3])+PV<this.gate){const e=this.verdict();if(e!==null)return e;pull(c,s[0],s[1])}kick(c,s,s);this.n++;return null}
 /** The last look, at the time limit: an ending or null. */
 last(){pull(this.S.c,this.s[0],this.s[1]);return this.verdict()}
 /** Move on one step whatever has been decided. */
 drift(){const s=this.s;pull(this.S.c,s[0],s[1]);kick(this.S.c,s,s);this.n++}
 /** Has it as good as stopped: no speed, and nothing pulling? */
 still(){const s=this.s;pull(this.S.c,s[0],s[1]);return s[2]*s[2]+s[3]*s[3]<1e-6&&AX*AX+AY*AY<1e-6}}
export const swing=(start,rules)=>new Swing(start,surveyOf(rules));

/** Let go and follow to the end: {end: id|'none'|'moving', t, steps}. */
export function run(start,rules,max=MAX_TIME){const w=swing(start,rules),N=Math.round(max/rules.step);for(;;){if(w.n>=N)return{end:w.last()??'moving',t:w.n*rules.step,steps:w.n};const e=w.go();if(e!==null)return{end:e,t:w.n*rules.step,steps:w.n}}}

const D8=Math.SQRT1_2,EIGHT=[[1,0],[D8,D8],[0,1],[-D8,D8],[-1,0],[-D8,-D8],[0,-1],[D8,-D8]];
/** The start one nudge away: size, and turn in eighths of a circle (0 is towards +x). */
export function nudged(start,{size,turn}){const[a,b]=EIGHT[((turn%8)+8)%8];return{x:start.x+size*a,y:start.y+size*b,vx:start.vx??0,vy:start.vy??0}}
