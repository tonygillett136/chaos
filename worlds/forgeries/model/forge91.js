// The 1991 module, "Fractal Forgeries" (John Walker, after Peitgen and Saupe), rebuilt from the description of what it computes in
// research/02_original_b.md section 3. Its settings and seven shipped files are data. Its contour of the opening land matches the 1991 screen pixel for pixel (tests/old1991.mjs).
import{fft2}from'./num.js';
export const RANGES={dimension:[2,3],height:[0,2],power:[0,2],mesh:[8,16,32,64],terms:[2,4,8,16,32,64],seed:[0,32767],hour:[-24,24],season:[-360,360],azimuth:[-180,180],elevation:[0,90]};
export const START={dimension:2.6,height:1,power:.6,mesh:64,terms:16,seed:25712,hour:3,season:19,azimuth:30,elevation:60};
/** The files on the 1991 disk, by name. Six of them hold e^p - 1 where p belongs, so version 1.1 over-sharpens them; `meant` is the likely original (inferred). */
export const FILES={
 Boobs:{...START,terms:4,seed:13440,hour:3},
 Cirrus:{...START,dimension:2.8,height:1.1,power:.648721,hour:0,terms:64,seed:20000,meant:.5},
 Cloud:{...START,dimension:3,power:.648721,hour:1,terms:64,seed:10000,meant:.5},
 Hawaii:{...START,dimension:2.8,height:.82,power:.491825,azimuth:33,elevation:70,hour:0,terms:8,seed:28840,meant:.4},
 Noise:{...START,dimension:2.45,height:.39,power:.363425,azimuth:35,elevation:74,hour:2,terms:64,seed:4054,meant:.31},
 Sylvia:{...START,dimension:2.84,height:.28,power:.32313,hour:2,seed:2843,meant:.28},
 Terra:{...START,dimension:2.91,height:1.22,power:1.01375,azimuth:33,elevation:70,hour:0,terms:64,seed:28461,meant:.7}};
export const VIEWS=['planet','clouds','mountain','contour'];
const T=Math.sqrt(12);
/** The field, n by n, from -1 to 1. mended: put right the misplaced term that gives the 1991 land a slight diagonal grain. */
export function field91(p,{mended=false}={}){const n=p.mesh,t=p.terms,re=new Float64Array(n*n),im=new Float64Array(n*n),h=3-p.dimension;let s=p.seed>>>0;const rnd=()=>{s=(Math.imul(s,0x015A4E35)+1)>>>0;return(s>>>16)&0x7fff};
 const wave=(i,j)=>{const ph=2*Math.PI*rnd()/32767,g=(rnd()+rnd()+rnd()+rnd())*2*T/(4*32767)-T;return i<=t/2&&j<=t/2?{ph,r:i||j?g*Math.pow(i*i+j*j,-(h+1)/2):0}:null};
 for(let i=0;i<=n/2;i++)for(let j=0;j<=n/2;j++){const w=wave(i,j);if(!w)continue;const a=((n-i)%n)*n+(n-j)%n,b=i*n+j,c=w.r*Math.cos(w.ph),d=w.r*Math.sin(w.ph);if(mended)re[b]=c;re[a]=c;im[a]=-d;im[b]=d}
 for(let i=1;i<n/2;i++)for(let j=1;j<n/2;j++){const w=wave(i,j);if(!w)continue;const a=i*n+n-j,b=(n-i)*n+j,c=w.r*Math.cos(w.ph),d=w.r*Math.sin(w.ph);re[a]=re[b]=c;im[a]=d;im[b]=-d}
 im[n/2]=im[n/2*n]=im[n/2*n+n/2]=0;for(let i=0;i<n*n;i++)im[i]=-im[i];fft2(re,im,n);
 const E=Math.exp(p.power)-1;let lo=Infinity,hi=-Infinity;for(let i=0;i<n*n;i++){if(re[i]>0)re[i]=Math.pow(re[i],E);if(re[i]<lo)lo=re[i];if(re[i]>hi)hi=re[i]}
 const m=(hi+lo)/2,w=(hi-lo)/2||1;for(let i=0;i<n*n;i++)re[i]=(re[i]-m)/w;return re}
