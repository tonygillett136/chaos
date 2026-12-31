// What is on the bed, counted. Used by the strip, the finder and the tests; nothing here changes a cell.
import{at}from'./excitable.js';
/** Separate firing pieces, edges joined if the bed wraps: [{n, x, y}], n cells about the centre x,y. */
export function pieces(f,least=4){const{W,H,wrap,u}=f,seen=new Uint8Array(W*H),out=[];for(let q=0;q<W*H;q++){if(seen[q]||u[at(f,q%W,q/W|0)]<=.5)continue;const st=[q%W,q/W|0];let n=0,X=0,Y=0;seen[q]=1;
 while(st.length){const y=st.pop(),x=st.pop();n++;X+=x;Y+=y;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){let a=x+i,b=y+j,p=a,s=b;if(wrap){p=(a%W+W)%W;s=(b%H+H)%H}else if(a<0||b<0||a>=W||b>=H)continue;if(!seen[s*W+p]&&u[at(f,p,s)]>.5){seen[s*W+p]=1;st.push(a,b)}}}
 if(n>=least)out.push({n,x:(X/n%W+W)%W,y:(Y/n%H+H)%H})}return out}
/** Shortest way from a to b on a bed of width n that may wrap. */
export const gap=(a,b,n,wrap)=>{const d=b-a;return wrap?d-n*Math.round(d/n):d};
/** How two runs differ. For fields a cell differs if firing or tiredness is off by more than `least`; for whole-number rules, if its state is not the same.
 *  {cells, share, reach}: reach is the farthest differing cell from `from`. */
export function differ(A,B,from=null,least=.05){const{W,H,P,wrap}=A;let n=0,far=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y+1)*P+x+1;if(A.c?A.c[i]===B.c[i]:Math.abs(A.u[i]-B.u[i])<=least&&Math.abs(A.v[i]-B.v[i])<=least)continue;n++;if(from){const p=gap(from.x,x,W,wrap),q=gap(from.y,y,H,wrap),d=p*p+q*q;if(d>far)far=d}}return{cells:n,share:n/(W*H),reach:Math.sqrt(far)}}
/** Spiral centres of a rule whose states run in a ring 0..M-1 (Eat): groups of 2 by 2 squares round which the states go once about. */
export function centres(g,M){const{W,H,P,c}=g,hit=[],d=(a,b)=>{let q=((b-a)%M+M)%M;return q>M/2?q-M:q};for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++){const i=(y+1)*P+x+1,a=c[i],b=c[i+1],e=c[i+P+1],f=c[i+P];if(d(a,b)+d(b,e)+d(e,f)+d(f,a)!==0)hit.push([x,y])}
 const on=new Set(hit.map(([x,y])=>y*W+x));let n=0;while(on.size){n++;const st=[on.values().next().value];on.delete(st[0]);while(st.length){const q=st.pop();for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const k=q+j*W+i;if(on.delete(k))st.push(k)}}}return n}
