// Arithmetic that gives the same bits in every browser: + - * / and square root only. Math.cos, Math.pow and Math.log may differ in the last
// bit between browsers, and in this world a last bit can move a river, so a link would not replay. Hash as in world 1's grains.
const I=Math.imul;
export function hash2(a,b){let x=(I(a,1664525)+1013904223)>>>0,y=(I(b,1013904223)+1664525)>>>0;x=(x+I(y,1664525))>>>0;y=(y+I(x,1664525))>>>0;x=(x^(x>>>16))>>>0;y=(y^(y>>>16))>>>0;x=(x+I(y,1664525))>>>0;y=(y+I(x,1664525))>>>0;x=(x^(x>>>16))>>>0;y=(y^(y>>>16))>>>0;return[x,y]}
/** Seeded generator, numbers from 0 to 1. */
export function dice(seed){let s=hash2(seed|0,0x5EED)[0];return()=>{s=(s+0x6D2B79F5)>>>0;let t=I(s^(s>>>15),1|s);t=(t+I(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
export const LN2=.6931471805599453;
export function ln(x){if(!(x>0))return x===0?-Infinity:NaN;let e=0;while(x>1.5){x/=2;e++}while(x<.75){x*=2;e--}const t=(x-1)/(x+1),u=t*t;let s=0;for(let k=27;k>0;k-=2)s=s*u+1/k;return 2*t*s+e*LN2}
export function exp(x){if(x<-745)return 0;if(x>709)return Infinity;const n=Math.floor(x/LN2+.5),r=x-n*LN2;let s=1;for(let k=16;k>0;k--)s=1+s*r/k;let p=1;for(let i=0;i<n;i++)p*=2;for(let i=0;i>n;i--)p/=2;return s*p}
export const pow=(x,y)=>x===0?(y===0?1:0):exp(y*ln(x));
/** cos and sin of 2 pi k/n for n a power of two, by halving angles. */
export function circle(n){const c=new Float64Array(n),s=new Float64Array(n);c[0]=1;if(n>1)c[n/2]=-1;if(n>3){s[n/4]=1;s[3*n/4]=-1}
 for(let h=n/8;h>=1;h/=2)for(let k=h;k<n/4;k+=2*h){const C=c[k-h]*c[k+h]-s[k-h]*s[k+h],q=k-h===0&&k+h===n/4?0:C;/* cos(2a) from the two neighbours' sum of angles */const co=Math.sqrt((1+q)/2),si=Math.sqrt((1-q)/2);c[k]=co;s[k]=si}
 for(let k=1;k<n/4;k++){c[n/2-k]=-c[k];s[n/2-k]=s[k];c[n/2+k]=-c[k];s[n/2+k]=-s[k];c[n-k]=c[k];s[n-k]=-s[k]}return{c,s}}
/** In-place transform of n complex numbers at a stride, kernel e^(+i), not normalised. */
export function fft(re,im,n,o,st,T){for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){const a=o+i*st,d=o+j*st;let t=re[a];re[a]=re[d];re[d]=t;t=im[a];im[a]=im[d];im[d]=t}}
 for(let L=2;L<=n;L*=2){const H=L/2,w=n/L;for(let k=0;k<H;k++){const c=T.c[k*w],s=T.s[k*w];for(let i=k;i<n;i+=L){const a=o+i*st,b=a+H*st,x=re[b]*c-im[b]*s,y=re[b]*s+im[b]*c;re[b]=re[a]-x;im[b]=im[a]-y;re[a]+=x;im[a]+=y}}}}
export function fft2(re,im,n){const T=circle(n);for(let y=0;y<n;y++)fft(re,im,n,y*n,1,T);const a=new Float64Array(n),b=new Float64Array(n);for(let x=0;x<n;x++){for(let y=0;y<n;y++){a[y]=re[y*n+x];b[y]=im[y*n+x]}fft(a,b,n,0,1,T);for(let y=0;y<n;y++){re[y*n+x]=a[y];im[y*n+x]=b[y]}}}
/** Straight line through points: {slope, at0, r2}. */
export function line(X,Y){const n=X.length;let a=0,b=0,c=0,d=0,e=0;for(let i=0;i<n;i++){a+=X[i];b+=Y[i]}a/=n;b/=n;for(let i=0;i<n;i++){const x=X[i]-a,y=Y[i]-b;c+=x*x;d+=x*y;e+=y*y}return{slope:d/c,at0:b-d/c*a,r2:e?d*d/(c*e):1}}
export const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
export const spread=a=>{const m=mean(a);return Math.sqrt(a.reduce((s,v)=>s+(v-m)*(v-m),0)/Math.max(1,a.length-1))};
