// The door: from a single cell, "are your two neighbours odd or even" draws Sierpinski's triangle, exact at every doubling.
import{ok,planted,done}from'./kit.mjs';import{triangle,parityRow,isOn,address,copyStep}from'../model/door.js';import{createCells,cell}from'../model/rules1991.js';import{dice}from'../model/dice.js';
const L=10,N=1<<L,T=triangle(N),on=(n,k)=>T[n][N-1+k]===1;
// the triangle's own definition: the picture of 2m rows is three copies of the picture of m rows, at the top, lower left and lower right, with nothing between
const doubling=(on,m)=>{for(let n=0;n<m;n++)for(let k=-2*m;k<=2*m;k++){const a=on(n+m,k),b=(k+m>=-n&&k+m<=n&&on(n,k+m))||(k-m>=-n&&k-m<=n&&on(n,k-m));if(Math.abs(k)<N&&a!==b)return false}return true};
{let good=true;for(let l=0;l<L;l++)good&&=doubling(on,1<<l);ok(`every doubling from 1 to ${N} rows is three exact copies and nothing else`,good,`${L} doublings, all cells`)}
{let c=0,good=true;for(let n=0,l=0;n<N;n++){for(const v of T[n])c+=v;if(n+1===1<<l){good&&=c===3**l;l++}}ok('2^k rows hold 3^k cells',good,`last ${c} = 3^${L}`)}
{const R=[[1n]];for(let n=1;n<200;n++)R.push(Array.from({length:n+1},(_,j)=>(R[n-1][j-1]??0n)+(R[n-1][j]??0n)));let bad=0,m=0;for(let n=0;n<200;n++)for(let j=0;j<=n;j++){m++;if((R[n][j]%2n===1n)!==on(n,2*j-n))bad++}ok("the same cells as the odd numbers of Pascal's triangle",bad===0,`${m} numbers, in whole-number arithmetic`)}
{let bad=0,m=0;for(let n=0;n<N;n++)for(let k=-n;k<=n;k++){m++;if(isOn(n,k)!==on(n,k))bad++}ok('the rule of binary digits gives every cell without running it',bad===0,`${m} cells`)}
{const s=new Set();let good=true;for(let n=0;n<64;n++)for(let k=-n;k<=n;k++)if(on(n,k)){const a=address(n,k,6);let x=0,y=0;a.forEach((c,i)=>{const h=32>>i;if(c)y+=h;x+=c===1?-h:c===2?h:0});good&&=x===k&&y===n;s.add(a.join(''))}ok("each cell is one address of the Chaos Game's three maps, and no address is missing",good&&s.size===3**6,`${s.size} of ${3**6} at 6 halvings`)}
// what a finite bed must not do: the ends must not be felt
{const w=new Uint8Array(101);w[50]=1;let r=w,ok1=true;for(let n=1;n<=50;n++){r=parityRow(r);for(let k=-50;k<=50;k++)ok1&&=(r[50+k]===1)===on(n,k)}ok('a strip 101 cells wide is right for 50 rows',ok1)}
// two directions: any drawing becomes four copies
{const g=createCells(200,200),r=dice(4),D=[];for(let y=0;y<14;y++)for(let x=0;x<14;x++)if(r()<.5){D.push([x,y]);g.c[cell(g,93+x,93+y)]=1}let good=true,note=[];for(let t=1;t<=64;t++){copyStep(g);if([16,32,64].includes(t)){const w=new Set();for(const[a,b]of[[t,0],[-t,0],[0,t],[0,-t]])for(const[x,y]of D)w.add((93+x+a)+','+(93+y+b));let n=0;for(let y=0;y<200;y++)for(let x=0;x<200;x++)if(g.c[cell(g,x,y)]){n++;if(!w.has(x+','+y))good=false}good&&=n===w.size;note.push(n)}}ok('copier: a random 14 by 14 drawing is four exact copies after 16, 32 and 64 steps',good,`${D.length} cells became ${note.join(', ')}`)}
{const bad=(n,k)=>n>0&&Math.abs(k)<=n&&(on(n,k)||(n===37&&k===3));planted('one wrong cell in a thousand rows',!doubling(bad,32))}
{const R=[Uint8Array.from({length:2*N-1},(_,i)=>+(i===N-1))];for(let n=1;n<64;n++){const p=R[n-1];R.push(p.map((c,i)=>(p[i-1]??0)^c^(p[i+1]??0)))}planted('counting the cell itself as well (Rule 150)',!doubling((n,k)=>n<64&&R[n][N-1+k]===1,16))}
done(9);
