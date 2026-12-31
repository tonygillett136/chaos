// Round 3: the opening's timetable, the "0.016" claim, and Find the edge, from the look test's own model.
import{centre,run,rk,near,caught,STEP,SPEED,GR,MAG}from'../../../prototypes/look2/model.mjs';
const A=centre(-159,238),B=centre(-158,238),a=run(...A),b=run(...B);let p=[...A,0,0],q=[...B,0,0],part=0,wide=0;for(let t=0;t<60&&!wide;t+=STEP){p=rk(p);q=rk(q);const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(!part&&d>.085)part=t;if(d>.5)wide=t}
const sec=(t,start)=>(start+.7+t/SPEED).toFixed(1);
console.log('steel: hill',a.m,'caught at',sec(a.t,.3),'s; brass: hill',b.m,'caught at',sec(b.t,9),'s; brass leaves furrow (0.085)',sec(part,9),'s, 0.5 apart',sec(wide,9),'s; start gap',Math.hypot(A[0]-B[0],A[1]-B[1]).toFixed(4));
let s=12345;const R=()=>(s=(s*48271)%2147483647)/2147483647;
const share=(pick,eps,n)=>{let d=0;for(let i=0;i<n;i++){const[x,y]=pick(),t=R()*6.283185;if(run(x,y).m!=run(x+eps*Math.cos(t),y+eps*Math.sin(t)).m)d++}return(100*d/n).toFixed(1)+'%'};
const disc=r=>()=>{const a=R()*6.283185,k=r*Math.sqrt(R());return[k*Math.cos(a),k*Math.sin(a)]},win=()=>[(R()-.5)*64/9,(R()-.5)*4];
for(const e of[.016,GR])console.log('nudge',e,'radius 2',share(disc(2),e,12000),'radius 3',share(disc(3),e,12000),'16:9 window',share(win,e,12000));
let rec=[];for(let i=0;i<20000;i++)rec.push(run(...disc(3)()).t);rec.sort((x,y)=>x-y);console.log('caught by this test, radius 3: median',(rec[1e4]/SPEED).toFixed(1),'s, 90%',(rec[18000]/SPEED).toFixed(1),'s, max',(rec.at(-1)/SPEED).toFixed(1),'s');
