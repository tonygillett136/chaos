// Four views of one field, as in 1991: planet, clouds, mountain, contour. Each takes a field of n by n numbers from -1 to 1 and gives size*size*3 colours, 0 to 255.
// Flat and plain on purpose: they show that the one field is enough. The colours are the 1991 rules; the sand look comes later.
/** Any land as such a field. */
export function fieldOf(h){let a=Infinity,b=-Infinity;for(const v of h){if(v<a)a=v;if(v>b)b=v}return Float64Array.from(h,v=>(2*v-a-b)/(b-a||1))}
const at=(z,n,x,y)=>{const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,m=k=>((k%n)+n)%n,g=(i,j)=>z[m(j)*n+m(i)];return(g(X,Y)*(1-u)+g(X+1,Y)*u)*(1-v)+(g(X,Y+1)*(1-u)+g(X+1,Y+1)*u)*v};
const each=(size,f)=>{const o=new Uint8ClampedArray(size*size*3);for(let y=0;y<size;y++)for(let x=0;x<size;x++)o.set(f(x,y),(y*size+x)*3);return o};
export const clouds=(z,n,size,{height=1}={})=>each(size,(x,y)=>{const t=1-height,v=at(z,n,x*(n-1)/size,y*(n-1)/size),k=v<=t?0:Math.min(1,(v-t)/Math.max(1e-9,1-t));return[255*k,255*k,255]});
/** As in 1991 the heights are first rounded down to whole bands at the mesh points, then blended, then rounded: that is what gives its even stripes. */
export const contour=(z,n,size,{bands=15,sx=0,sy=0,span=size}={})=>{const q=Float64Array.from(z,v=>Math.floor((v+1)/2*(bands-1)+1e-9));return each(size,(x,y)=>BANDS[Math.max(0,Math.min(14,Math.round(at(q,n,Math.max(0,x+sx)*(n-1)/span,Math.max(0,y+sy)*(n-1)/span))))])};
/** The fifteen contour colours of 1991, low to high. Their clashing order comes from a rounding fault in the original. */
export const BANDS=[[255,255,255],[255,85,255],[85,85,255],[255,85,85],[85,255,255],[85,255,85],[85,85,85],[255,255,85],[170,0,0],[0,170,170],[0,0,170],[170,170,0],[0,170,0],[170,0,170],[170,170,170]];
export function planet(z,n,size,{height=1,hour=3,season=19,turn=0}={}){const H=hour*Math.PI/12,S=season*Math.PI/180,sun=[Math.sin(H)*Math.cos(S),Math.sin(H)*Math.sin(S),Math.cos(H)*Math.cos(S)],sea=Math.max(2,128*(2-height)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 return each(size,(x,y)=>{const dx=1-2*(x+.5)/size,dy=1-2*(y+.5)/size,q=dx*dx+dy*dy;if(q>1)return[0,0,0];const v=1+254*(at(z,n,((1-dx)/2+turn)*(n-1),(1-dy)/2*(n-1))+1)/2;let c;
  if(v<sea){const s=v/sea;c=s<.5?[0,0,64+192*s]:mix([0,0,160],[255,255,255],2*s-1)}else{const s=(v-sea)/Math.max(1,255-sea);c=s<1/8?mix([255,255,255],[63,127,0],8*s):s<.5?[510*s,128,0]:mix([255,128,0],[129,78,0],2*s-1)}
  if(15*(Math.abs((1-dy)/2-.5)-.4)+(v-sea)/sea>.134)c=[255,255,255];
  const l=Math.max(0,sun[0]*dx+sun[1]*dy+sun[2]*Math.sqrt(1-dy*dy)*Math.sqrt(1-dx*dx)),a=(Math.sqrt(1.03*1.03-q)-Math.sqrt(1-q))/Math.sqrt(1.03*1.03-1);return mix(c,[127,127,255],Math.min(1,a)).map(k=>k*l)})}
export function mountain(z,n,size,{height=1,azimuth=30,elevation=60}={}){const a=azimuth*Math.PI/180,e=elevation*Math.PI/180,P=[],o=new Uint8ClampedArray(size*size*3),Z=new Float64Array(size*size).fill(-Infinity);let x0=9,x1=-9,y0=9,y1=-9;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x/(n-1)-.5,Y=y/(n-1)-.5,h=Math.max(0,z[y*n+x])*height,u=X*Math.cos(a)-Y*Math.sin(a),v=X*Math.sin(a)+Y*Math.cos(a),p=[u,-(v*-Math.sin(e)+h*Math.cos(e)),v*Math.cos(e)+h*Math.sin(e)];P.push(p);x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
 for(const p of P){p[0]=(p[0]-x0)/(x1-x0)*(size-1);p[1]=((p[1]-y0)/(y1-y0)*.75+.2)*(size-1)}
 const LAND=[[30,80,20],[60,120,30],[110,140,40],[150,130,70],[130,95,60],[140,140,140],[240,240,240]];
 const tri=(A,B,C,c)=>{const lo=Math.max(0,Math.ceil(Math.min(A[0],B[0],C[0]))),hi=Math.min(size-1,Math.max(A[0],B[0],C[0])),t=Math.max(0,Math.ceil(Math.min(A[1],B[1],C[1]))),b=Math.min(size-1,Math.max(A[1],B[1],C[1])),D=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1]);if(!D)return;
  for(let y=t;y<=b;y++)for(let x=lo;x<=hi;x++){const v=((x-A[0])*(C[1]-A[1])-(C[0]-A[0])*(y-A[1]))/D,w=((B[0]-A[0])*(y-A[1])-(x-A[0])*(B[1]-A[1]))/D;if(v<-1e-9||w<-1e-9||v+w>1+1e-9)continue;const d=A[2]+v*(B[2]-A[2])+w*(C[2]-A[2]),i=y*size+x;if(d>Z[i]){Z[i]=d;o.set(c,3*i)}}};
 for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){const i=y*n+x,k=[i,i+1,i+n+1,i+n],q=k.map(j=>z[j]),m=q.reduce((s,v)=>s+Math.max(0,v),0)/4*height;let c;if(q.every(v=>v<=0)){const d=Math.min(1,-(q[0]+q[1]+q[2]+q[3])/4);c=[0,170*(1-d)+20,240-40*d]}
  else{const gx=(q[1]-q[0]+q[2]-q[3])/2*(n-1)*height,gy=(q[3]-q[0]+q[2]-q[1])/2*(n-1)*height,nz=(1*Math.sin(e)+(gx*Math.sin(a)+gy*Math.cos(a))*Math.cos(e))/Math.sqrt(1+gx*gx+gy*gy);c=LAND[Math.min(6,Math.floor(m*7))].map(v=>v*(.35+.65*Math.abs(nz)))}
  tri(P[k[0]],P[k[1]],P[k[2]],c);tri(P[k[0]],P[k[2]],P[k[3]],c)}
 return o}
export const view=(name,z,n,size,o)=>({planet,clouds,mountain,contour})[name](z,n,size,o);
