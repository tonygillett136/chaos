// A shore and its ruler. The shore is where the ground crosses sea level, traced exactly between cells; a ruler is walked along it.
// For made land of smoothness H: ALL the shores together have dimension 2 - H, but ONE shore on its own has (3 - H)/2 (reported: Kondev and Henley 1995,
// quoted from memory, checked in tests/coast.mjs). So "the coast is the land minus one" is true of the whole map and false of the coast you walk.
import{line,ln}from'./num.js';
/** Every shore as a list of points in map widths, longest first. open: it runs off the map. */
export function shores(h,n,sea=0){const M=n*n,a=new Int32Array(2*M).fill(-1),b=new Int32Array(2*M).fill(-1),up=i=>h[i]>=sea; // edge 2i: i to i+1; 2i+1: i to i+n
 const join=(e,f)=>{if(a[e]<0)a[e]=f;else b[e]=f;if(a[f]<0)a[f]=e;else b[f]=e};
 for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){const i=y*n+x,A=up(i),B=up(i+1),C=up(i+n+1),D=up(i+n),E=[];if(A!==B)E.push(2*i);if(B!==C)E.push(2*i+3);if(C!==D)E.push(2*(i+n));if(D!==A)E.push(2*i+1);
  if(E.length===2)join(E[0],E[1]);else if(E.length===4){const m=(h[i]+h[i+1]+h[i+n]+h[i+n+1])/4>=sea;if(m===A){join(E[0],E[1]);join(E[2],E[3])}else{join(E[3],E[0]);join(E[1],E[2])}}}
 const at=e=>{const i=e>>1,j=e&1?i+n:i+1,t=(sea-h[i])/(h[j]-h[i]),x=i%n,y=(i-x)/n;return e&1?[x/n,(y+t)/n]:[(x+t)/n,y/n]},seen=new Uint8Array(2*M),out=[];
 const walk=s=>{const p=[];let e=s,from=-1;while(e>=0&&!seen[e]){seen[e]=1;p.push(at(e));const t=a[e]!==from?a[e]:b[e];from=e;e=t}return p};
 for(let e=0;e<2*M;e++)if(a[e]>=0&&b[e]<0&&!seen[e])out.push({open:true,p:walk(e)});
 for(let e=0;e<2*M;e++)if(a[e]>=0&&!seen[e])out.push({open:false,p:walk(e)});
 return out.sort((u,v)=>v.p.length-u.p.length)}
/** Length found by walking a ruler of size r along a shore: whole steps times r, plus what is left over. marks: where the ruler touched. */
export function ruler(shore,r){const p=shore.open?shore.p:[...shore.p,shore.p[0]];let[x,y]=p[0],k=0;const marks=[[x,y]];
 for(let i=1;i<p.length;i++){for(;;){const X=p[i][0]-x,Y=p[i][1]-y;if(X*X+Y*Y<r*r)break;const u=p[i-1][0]-x,v=p[i-1][1]-y,dx=X-u,dy=Y-v,A=dx*dx+dy*dy,B=u*dx+v*dy,C=u*u+v*v-r*r,t=(-B+Math.sqrt(Math.max(0,B*B-A*C)))/A;x+=u+t*dx;y+=v+t*dy;marks.push([x,y]);k++}}
 const q=p[p.length-1],X=q[0]-x,Y=q[1]-y;return{steps:k,length:k*r+Math.sqrt(X*X+Y*Y),marks}}
export function rulerDimension(shore,rulers){const L=rulers.map(r=>ruler(shore,r).length),f=line(rulers.map(ln),L.map(ln));return{D:1-f.slope,r2:f.r2,lengths:L}}
/** Boxes that any shore enters, on boxes of 2, 4, 8 ... cells. */
export function boxDimension(all,n,sizes=[4,8,16,32,64]){const N=sizes.map(s=>{const set=new Set(),w=s/n;for(const c of all)for(const[x,y]of c.p)set.add(Math.floor(y/w)*4096+Math.floor(x/w));return set.size});return{D:-line(sizes.map(ln),N.map(ln)).slope,counts:N}}
