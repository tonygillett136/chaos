// The door to the Chaos Game, and what the same question does in two directions.
/** Next row: on if exactly one of the two neighbours is on ("odd"). Cells beyond the ends are off. */
export function parityRow(row){const n=row.length,o=new Uint8Array(n);for(let i=0;i<n;i++)o[i]=(i?row[i-1]:0)^(i+1<n?row[i+1]:0);return o}
/** The first `rows` rows from a single cell, each 2*rows-1 cells wide. */
export function triangle(rows){let r=new Uint8Array(2*rows-1);r[rows-1]=1;const out=[];for(let i=0;i<rows;i++){out.push(r);r=parityRow(r)}return out}
/** Whether cell k of row n is on without running it: row n holds binomial (n over j), and Lucas's theorem says that is odd when j and n-j share no binary digit. */
export const isOn=(n,k)=>{if(k<-n||k>n||(n+k)&1)return false;const j=(n+k)/2;return(j&(n-j))===0};
/** The same cell in the Chaos Game's terms: which corner's copy it lies in at each halving, largest first (0 top, 1 left, 2 right), or null if off. levels: rows = 2^levels. */
export function address(n,k,levels){if(!isOn(n,k))return null;const j=(n+k)/2,o=[];for(let b=levels-1;b>=0;b--)o.push((n>>b&1)?(j>>b&1)?2:1:0);return o}
/** Two directions: on if an odd number of the four neighbours is on. After 2^k steps any drawing smaller than 2^k has become four exact copies of itself (Fredkin). */
export function copyStep(g){const{W,H,P,c,d}=g;for(let x=0;x<P;x++){c[x]=g.wrap?c[H*P+x]:0;c[(H+1)*P+x]=g.wrap?c[P+x]:0}for(let y=1;y<=H;y++){const o=y*P;c[o]=g.wrap?c[o+W]:0;c[o+W+1]=g.wrap?c[o+1]:0;}
 for(let y=1;y<=H;y++)for(let i=y*P+1,e=i+W;i<e;i++)d[i]=(c[i-1]+c[i+1]+c[i-P]+c[i+P])&1;g.c=d;g.d=c;g.gen++;return g}
