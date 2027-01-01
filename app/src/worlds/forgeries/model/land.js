// Made land. A sum of waves whose size falls as k^-(H+1): H is how smooth it is (0 to 1), D = 3 - H the dimension the 1991 slider set.
// Each wave's random numbers come from (seed, kx, ky), so: the same seed at a finer grid is the same country in more detail, and turning the
// roughness changes one country instead of dealing another. All waves lie inside a circle, so there is no grain along the grid.
import{hash2,fft2,pow,line,ln}from'./num.js';
const G=(a,b)=>{let s=0;for(let i=0;i<3;i++){const[p,q]=hash2(a+i*7919,b^(i*104729));s+=(p&65535)+(p>>>16)+(q&65535)+(q>>>16)}return s/65536-6}; // twelve uniforms: mean 0, spread 1
const SCALE=new Map();
const scale=H=>{if(!SCALE.has(H)){let s=0;for(let y=-64;y<=64;y++)for(let x=-64;x<=64;x++){const r=x*x+y*y;if(r&&r<4096)s+=pow(r,-(H+1))}SCALE.set(H,1/Math.sqrt(s))}return SCALE.get(H)};
/** n by n heights, mean 0, spread about 1, n a power of two; wraps at the edges. top: highest wave number kept. low: lowest. */
export function land(n,H,seed,top=n/2,low=0){const re=new Float64Array(n*n),im=new Float64Array(n*n),m=top*top,A=scale(H),size=new Float64Array(m+1);
 for(let y=-n/2+1;y<n/2;y++)for(let x=-n/2+1;x<n/2;x++){const r=x*x+y*y;if(!r||r>=m||r<low*low)continue;const a=size[r]||(size[r]=A*pow(r,-(H+1)/2)),i=((y+n)%n)*n+(x+n)%n,k=Math.imul(y+4096,8192)+x+4096;re[i]=a*G(k,seed);im[i]=a*G(k,~seed)}
 fft2(re,im,n);return re}
/** The ground of this world, w cells across: a tilt, small random grit, and the made land. All plain numbers, saved in the state. */
export const defaultGround=()=>({seed:4,H:.75,relief:.1,tilt:.3,grit:1e-4,dune:0,wind:0});
// Dunes: a few long crests, the lines where a very smooth field (waves up to 4 across the map) is zero, rounded at the top. dune: their height. wind: height of the
// ripples on them, about 70 across the map, bent by a second smooth field. Only + - * / and square root, so every browser makes the same sand.
const CREST=.12,RIPPLES=70;
const wave=t=>{const f=t-Math.floor(t),u=f<.6?f/.6:(1-f)/.4;return u*u*(3-2*u)*2-1}; // long on the windward side, short in the lee
// Read between the points of the finer grid, so that the same dunes stand on any grid (768 as well as 1,024).
function dunes(out,n,p,g){const S=p/n,read=q=>{if(n===p)return(x,y)=>q[y*p+x];return(x,y)=>{const X=(x+.5)*S-.5,Y=(y+.5)*S-.5,i=Math.floor(X),j=Math.floor(Y),u=X-i,v=Y-j,w=k=>(k+p)%p,a=w(j)*p,b=w(j+1)*p;return(q[a+w(i)]*(1-u)+q[a+w(i+1)]*u)*(1-v)+(q[b+w(i)]*(1-u)+q[b+w(i+1)]*u)*v}},A=read(land(p,.9,g.seed,4.5)),B=g.wind?read(land(p,.9,g.seed^0x3A7D,5)):null;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=A(x,y),i=y*n+x;out[i]+=(g.dune??0)*(1-Math.sqrt(a*a+CREST*CREST));if(B)out[i]+=g.wind*wave((.35*x+.94*y)/n*RIPPLES+1.6*B(x,y))*Math.min(1,.35+.4*Math.abs(A(x,y)))}}
export function ground(n,g){const out=new Float64Array(n*n);let p=1;while(p<n)p*=2;const L=g.relief?land(p,g.H,g.seed,p/2,g.low??0):null;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let h=g.tilt*(1-(y+.5)/n);if(L)h+=g.relief*L[y*p+x];if(g.grit)h+=g.grit*(hash2(y*n+x,g.seed^0x6217)[0]/2147483648-1);out[y*n+x]=h}
 if(g.dune||g.wind)dunes(out,n,p,g);return g.move?shift(out,n,g.tilt,g.move):out}
/** One hill pushed along by [dx, dy]: the land within r of (x, y) goes with it, less and less towards the rim, and nothing outside it changes. The tilt stays where it is. */
export function shift(h,n,tilt,[X,Y,dx,dy,r]){const o=Float64Array.from(h),put=v=>Math.max(0,Math.min(n-1.001,v*n-.5)),f=(x,y)=>{x=put(x);y=put(y);const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,t=(a,b)=>h[b*n+a]-tilt*(1-(b+.5)/n);return(t(i,j)*(1-u)+t(i+1,j)*u)*(1-v)+(t(i,j+1)*(1-u)+t(i+1,j+1)*u)*v};
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=(i+.5)/n,y=(j+.5)/n,q=((x-X)*(x-X)+(y-Y)*(y-Y))/(r*r);if(q>=1)continue;const w=(1-q)*(1-q);o[j*n+i]=f(x-dx*w,y-dy*w)+tilt*(1-y)}return o}
/** Where the hill stands that is pushed: the highest place in the middle half of the dry land, the tilt taken out. */
export function hillOf(h,n,tilt){let best=-9,at=0;for(let j=n>>2;j<n-(n>>2);j++)for(let i=n>>2;i<n-(n>>2);i++){const v=h[j*n+i]-tilt*(1-(j+.5)/n);if(v>best){best=v;at=j*n+i}}return[(at%n+.5)/n,(Math.floor(at/n)+.5)/n]}

// ---------- measuring roughness
/** Second differences h(x+r)-2h(x)+h(x-r) grow as r^H, and a tilt or a broad swell does not disturb them. dir: 0 along x, 1 along y, 2 and 3 diagonals.
 *  [{r, v}] with r in cells and v the mean square. */
export function wander(h,n,dir=0,lags=[2,3,4,6,8,12,16,24,32]){const[dx,dy]=[[1,0],[0,1],[1,1],[1,-1]][dir],len=dir>1?Math.SQRT2:1;
 return lags.filter(r=>r*2<n/2).map(r=>{let s=0,c=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=x-r*dx,b=x+r*dx,p=y-r*dy,q=y+r*dy;if(a<0||b<0||a>=n||b>=n||p<0||q<0||p>=n||q>=n)continue;const v=h[p*n+a]-2*h[y*n+x]+h[q*n+b];s+=v*v;c++}return{r:r*len,v:s/c}})}
/** Measured smoothness: half the slope of log(mean square) on log(distance), over all four directions. */
/** The dimension a surface seems to have over a few distances only. A rained-on land has no one dimension: these two, near (1/128 to 1/64 of the land) and far (1/16 to 1/8), are what is said of it. */
export const twoScales=(h,n)=>[[1/128,3/256,1/64],[1/16,5/64,3/32,1/8]].map(L=>measureH(h,n,L.map(v=>Math.round(v*n))).D);
export function measureH(h,n,lags=[4,6,8,12,16,24,32]){const X=[],Y=[];for(let d=0;d<4;d++)for(const{r,v}of wander(h,n,d,lags)){X.push(ln(r));Y.push(ln(v))}const f=line(X,Y);return{H:f.slope/2,D:3-f.slope/2,r2:f.r2}}
