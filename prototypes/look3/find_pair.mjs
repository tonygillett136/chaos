// The opening pair: neighbours, long together, different hills, and the first one's surroundings mostly its own colour (so the first patch teaches the right lesson).
import{rk,near,caught,grainAt,centre,run,GR,MAG,STEP,SPEED}from'./model.mjs';const out=[],seed0=+process.argv[2]||11;let s=seed0;const R=()=>(s=(s*48271)%2147483647)/2147483647;
const path=(x,y)=>{let u=[x,y,0,0],p=[],c=0;for(let i=0;i<1000;i++){u=rk(u);p.push(u);if(!c&&caught(u)){c=i*STEP}}return{p,c,m:near(u)}};
const share=(x,y,m,r,n=60)=>{let k=0;for(let i=0;i<n;i++){const a=i*2.39996,q=r*Math.sqrt((i+.5)/n);if(run(x+q*Math.cos(a),y+q*Math.sin(a)).m==m)k++}return k/n};
const T0=Date.now();while(Date.now()-T0<50000){const a=R()*6.283,r=1.2+R()*1;let x=r*Math.cos(a),y=r*Math.sin(a);if(Math.abs(x)>1.7||y<-.3||y>1.7)continue;const m=run(x,y);if(m.t/SPEED<4.4||m.t/SPEED>7.2)continue;
// walk along a short line to find an edge, then stand on its near side
let g=grainAt(x,y),h=null;for(let k=1;k<40&&!h;k++){const n=grainAt(g.x+GR,g.y),q=run(n.x,n.y);if(q.m!=run(g.x,g.y).m)h=n;else g=n}if(!h)continue;
for(const[A0,B0]of[[g,h],[h,g]]){const A=path(A0.x,A0.y);if(A.c/SPEED<4.4||A.c/SPEED>7.2)continue;const near7=share(A0.x,A0.y,A.m,.045);if(near7<.55)continue;const wide=share(A0.x,A0.y,A.m,.4,90);if(wide<.45)continue;const B=path(B0.x,B0.y);if(B.m==A.m||B.c/SPEED>9.5)continue;
let tp=0;for(let i=0;i<1000&&!tp;i++)if(Math.hypot(A.p[i][0]-B.p[i][0],A.p[i][1]-B.p[i][1])>.17)tp=i*STEP;let clear=9;for(const u of B.p)clear=Math.min(clear,Math.hypot(u[0]-MAG[A.m][0],u[1]-MAG[A.m][1]));if(clear<.31||tp/SPEED<2.8)continue;
out.push({i:A0.i,j:A0.j,i2:B0.i,j2:B0.j,x:+A0.x.toFixed(2),y:+A0.y.toFixed(2),steel:A.m,brass:B.m,caught:+(A.c/SPEED).toFixed(1),part:+(tp/SPEED).toFixed(1),brassC:+(B.c/SPEED).toFixed(1),near7:+near7.toFixed(2),wide:+wide.toFixed(2)})}}
out.sort((a,b)=>(b.near7+b.wide+b.part*.12)-(a.near7+a.wide+a.part*.12));console.log(out.length);console.table(out.slice(0,8));
