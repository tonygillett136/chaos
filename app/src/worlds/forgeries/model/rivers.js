// Where water would run off a ground, whatever carved it. Hollows are topped up first (priority flood, after Barnes and others 2014),
// each cell passes its water to its steepest lower neighbour of eight, and a cell's area is the number of cells draining through it.
// CHANNEL: a cell through which at least 1/400 of the map drains. MOVED: no channel of the other map lies within 1% of the map's width.
export const SHARE=1/400,NEAR=.01;
const DX=[1,1,0,-1,-1,-1,0,1],DY=[0,1,1,1,0,-1,-1,-1],D2=Math.SQRT2;
/** {top: filled height, to: next cell or -1, order: outlets first, area, water: volume the hollows hold, pits} */
export function drain(h,n){const M=n*n,top=Float64Array.from(h),to=new Int32Array(M).fill(-1),order=new Int32Array(M),seen=new Uint8Array(M),area=new Float64Array(M).fill(1);
 const H=new Int32Array(M+1);let k=0,c=0,pits=0,water=0;const less=(a,b)=>top[a]<top[b]||(top[a]===top[b]&&a<b);
 const push=v=>{let i=k++;while(i>0){const p=(i-1)>>1;if(!less(v,H[p]))break;H[i]=H[p];i=p}H[i]=v},pop=()=>{const r=H[0],v=H[--k];let i=0;for(;;){let j=2*i+1;if(j>=k)break;if(j+1<k&&less(H[j+1],H[j]))j++;if(!less(H[j],v))break;H[i]=H[j];i=j}H[i]=v;return r};
 for(let i=0;i<n;i++)for(const j of[i,(n-1)*n+i,i*n,i*n+n-1])if(!seen[j]){seen[j]=1;push(j)}
 while(k){const i=pop(),x=i%n,y=(i-x)/n;order[c++]=i;for(let d=0;d<8;d++){const X=x+DX[d],Y=y+DY[d];if(X<0||Y<0||X>=n||Y>=n)continue;const j=Y*n+X;if(seen[j])continue;seen[j]=1;to[j]=i;if(top[j]<top[i]){water+=top[i]-top[j];pits++;top[j]=top[i]}push(j)}}
 for(let y=1;y<n-1;y++)for(let x=1;x<n-1;x++){const i=y*n+x;let b=0;for(let d=0;d<8;d++){const j=i+DY[d]*n+DX[d],s=(top[i]-top[j])/(d&1?D2:1);if(s>b){b=s;to[i]=j}}}
 for(let q=M-1;q>=0;q--){const i=order[q];if(to[i]>=0)area[to[i]]+=area[i]}
 return{n,top,to,order,area,water,pits}}
export const channels=(d,share=SHARE)=>{const m=new Uint8Array(d.n*d.n),A=share*d.n*d.n;for(let i=0;i<m.length;i++)m[i]=d.area[i]>=A?1:0;return m};
export const grow=(m,n,r)=>{const o=new Uint8Array(m.length),R=Math.floor(r);for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(m[y*n+x])for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++)if(i*i+j*j<=r*r&&x+i>=0&&y+j>=0&&x+i<n&&y+j<n)o[(y+j)*n+x+i]=1;return o};
/** Share of channel cells with no channel of the other map near them, both ways round. */
export function moved(a,b,n,near=NEAR*n){const r=Math.max(1,near),A=grow(a,n,r),B=grow(b,n,r);let c=0,m=0;for(let i=0;i<a.length;i++){if(a[i]){c++;if(!B[i])m++}if(b[i]){c++;if(!A[i])m++}}return c?m/c:0}
/** The measure of the design's first figure: mismatch of the busiest 5% of cells, with no allowance for a shift of one cell. */
export function mismatch(p,q,top=.05){const cut=a=>{const s=Float64Array.from(a).sort();return s[Math.floor(s.length*(1-top))]},P=cut(p),Q=cut(q);let i=0,u=0;for(let k=0;k<p.length;k++){const a=p[k]>P,b=q[k]>Q;if(a||b)u++;if(a&&b)i++}return u?1-i/u:0}
/** Network measures. hack: longest stream length ~ area^hack (real rivers about .57). tail: share of cells with more than a ~ a^-tail (rivers about .43).
 *  hollow: slope ~ area^-hollow along channels (rivers .4 to .6, raw ground near 0). joins: channel cells where two or more channels meet. */
export function network(h,n,share=SHARE){const d=drain(h,n),M=n*n,L=new Float64Array(M),{area,to,order,top}=d,X=[],Y=[],x=[],y=[];
 for(let q=M-1;q>=0;q--){const i=order[q],j=to[i];if(j>=0){const s=Math.abs(i-j)===1||Math.abs(i-j)===n?1:D2;if(L[i]+s>L[j])L[j]=L[i]+s}}
 const bins=new Map();for(let i=0;i<M;i++)if(area[i]>=8){const b=Math.floor(Math.log2(area[i])*2);(bins.get(b)??bins.set(b,{n:0,a:0,l:0,s:0}).get(b));const v=bins.get(b);v.n++;v.a+=Math.log(area[i]);v.l+=Math.log(L[i]);if(to[i]>=0)v.s+=(top[i]-top[to[i]])/(Math.abs(i-to[i])===1||Math.abs(i-to[i])===n?1:D2)}
 for(const[b,v]of bins)if(v.n>=12&&v.a/v.n<Math.log(M/12)){X.push(v.a/v.n);Y.push(v.l/v.n);x.push(v.a/v.n);y.push(Math.log(v.s/v.n+1e-12))}
 const fit=(X,Y)=>{const n=X.length,a=X.reduce((s,v)=>s+v,0)/n,b=Y.reduce((s,v)=>s+v,0)/n;let c=0,d=0;for(let i=0;i<n;i++){c+=(X[i]-a)**2;d+=(X[i]-a)*(Y[i]-b)}return d/c};
 const S=Float64Array.from(area).sort(),P=[],Q=[];for(let a=8;a<M/12;a*=1.6){let lo=0,hi=M;while(lo<hi){const m=(lo+hi)>>1;if(S[m]>=a)hi=m;else lo=m+1}if(M-lo<20)break;P.push(Math.log(a));Q.push(Math.log((M-lo)/M))}
 const c=channels(d,share),into=new Uint8Array(M);let joins=0,cells=0;for(let i=0;i<M;i++)if(c[i]){cells++;if(to[i]>=0)into[to[i]]++}for(let i=0;i<M;i++)if(into[i]>1)joins++;
 let biggest=0;for(let i=0;i<M;i++)if(area[i]>biggest)biggest=area[i];
 return{hack:fit(X,Y),tail:-fit(P,Q),hollow:-fit(x,y),joins,cells,pits:d.pits/M,water:d.water,biggest:biggest/M,d}}
