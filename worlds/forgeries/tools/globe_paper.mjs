// The carved land round a ball, on paper. node ball.mjs N OUT
import fs from 'fs';import {execFileSync} from 'child_process';const R='../../../app/src/worlds/forgeries/model/';const {drain}=await import(R+'rivers.js');
const [,,N,out]=process.argv,n=+N,b=fs.readFileSync(new URL(`./land${n}.f64`,import.meta.url)),h=new Float64Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),d=drain(h,n);
const samp=(a,u,v)=>{const x=Math.max(0,Math.min(n-1.001,u*n-.5)),y=Math.max(0,Math.min(n-1.001,v*n-.5)),i=x|0,j=y|0,p=x-i,q=y-j,k=j*n+i;return(a[k]*(1-p)+a[k+1]*p)*(1-q)+(a[k+n]*(1-p)+a[k+n+1]*p)*q};
const riv=Float64Array.from(d.area,a=>Math.max(0,Math.min(1,(Math.log2(a/(n*n))+9.5)/5)));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*Math.max(0,Math.min(1,t))),ramp=(K,v)=>{let i=0;while(i<K.length-2&&v>K[i+1][0])i++;return mix(K[i][1],K[i+1][1],(v-K[i][0])/(K[i+1][0]-K[i][0]))};
const LAND=[[0,[.80,.70,.50]],[.12,[.72,.55,.33]],[.45,[.52,.33,.18]],[.8,[.36,.20,.12]],[1,[.5,.34,.24]]],SEA=[[0,[.30,.45,.47]],[.03,[.12,.27,.34]],[.12,[.05,.13,.20]]];
function still({copies,from,to,sea,turn=0,tip=.35,ex=6,S=420}){const o=Buffer.alloc(S*S*3),L=[-.55,.55,.62],l=Math.hypot(...L),W=2*Math.PI/copies,hi=.27;
 const at=(X,Y,Z)=>{const col=Math.acos(Math.max(-1,Math.min(1,Y)))*180/Math.PI;let a=Math.atan2(X,Z)+turn;let u=a/W+.5;let m=((u%2)+2)%2;if(m>1)m=2-m;const v=(col-from)/(to-from);let H=v<0?samp(h,m,0)+ .03*(-v):samp(h,m,Math.min(1,v));if(v>1)H-=(v-1)*.25;return[H,v,m]};
 for(let j=0;j<S;j++)for(let i=0;i<S;i++){const x=(2*(i+.5)/S-1)*1.06,y=(1-2*(j+.5)/S)*1.06,q=x*x+y*y;let c=[.55,.45,.32];if(q<1){const z=Math.sqrt(1-q),c0=Math.cos(tip),s0=Math.sin(tip),P=[x,y*c0+z*s0,z*c0-y*s0],e=.004,[H,v,m]=at(...P);
  const T1=[-P[2],0,P[0]].map(k=>-k/(Math.hypot(P[0],P[2])||1)),T2=[P[1]*T1[2]-P[2]*T1[1],P[2]*T1[0]-P[0]*T1[2],P[0]*T1[1]-P[1]*T1[0]],g=T=>(at(...P.map((k,w)=>k+e*T[w]))[0]-at(...P.map((k,w)=>k-e*T[w]))[0])/(2*e),wet=H<sea,a=wet?0:g(T1)*ex*.35,b2=wet?0:g(T2)*ex*.35;
  let nn=P.map((k,w)=>k-a*T1[w]-b2*T2[w]);const ln=Math.hypot(...nn);nn=nn.map(k=>k/ln);const nv=[nn[0],nn[1]*c0-nn[2]*s0,nn[1]*s0+nn[2]*c0];const li=Math.max(0,(nv[0]*L[0]+nv[1]*L[1]+nv[2]*L[2])/l),big=Math.max(0,(x*L[0]+y*L[1]+z*L[2])/l);
  c=wet?ramp(SEA,sea-H):ramp(LAND,(H-sea)/hi);if(!wet&&v>=0&&v<=1){const r=samp(riv,m,v);c=mix(c,[.10,.22,.28],r*1.1)}if(v<.05)c=mix([.9,.88,.82],c,(v+.02)/.07);const k=.05+1.15*li*Math.min(1,big*3);c=c.map(q=>q*k)}
  for(let k=0;k<3;k++)o[3*(j*S+i)+k]=Math.min(255,255*Math.sqrt(Math.max(0,c[k])*.9))}return o}
const V=[{copies:2,from:15,to:115,sea:.02},{copies:2,from:15,to:140,sea:.03},{copies:2,from:20,to:125,sea:.05},{copies:4,from:18,to:115,sea:.03,turn:0},{copies:2,from:15,to:115,sea:.03,turn:Math.PI/2},{copies:2,from:20,to:125,sea:.08,turn:.6}];
V.forEach((v,i)=>{fs.writeFileSync(`${out}/v${i}.rgb`,still(v));execFileSync('ffmpeg',['-nostdin','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','420x420','-i',`${out}/v${i}.rgb`,`${out}/v${i}.png`])});
execFileSync('ffmpeg',['-nostdin','-y','-v','error','-i',`${out}/v%d.png`,'-vf','tile=3x2','-frames:v','1',`${out}/sheet.png`]);
