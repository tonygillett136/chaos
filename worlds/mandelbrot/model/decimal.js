// Exact numbers. A place on the plane is a decimal, held as a whole number over a power of ten, and written as text that reads back to the same number.
// Work at depth is done in binary fixed point: whole numbers over 2^P. Nothing here uses a floating point number except to report one.
const ten=k=>10n**BigInt(k);
const abs=a=>a<0n?-a:a;
export const MAX_DIGITS=400;
const RE=/^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d{1,4}))?$/;
/** Text or a number to {n,k}, meaning n/10^k. A number is read as the shortest decimal that names it, which is what a person sees. Null if it is not a number. */
export function parse(text){if(typeof text==='number'){if(!Number.isFinite(text))return null;text=String(text)}if(typeof text!=='string')return null;const m=RE.exec(text.trim().replace(/\u2212/g,'-'));if(!m||!(m[2]||m[3]))return null;
 if((m[2]??'').length+(m[3]??'').length>MAX_DIGITS)return null;let n=BigInt((m[2]||'')+(m[3]||'')),k=(m[3]||'').length-Number(m[4]||0);if(Math.abs(k)>2*MAX_DIGITS)return null;if(m[1]==='-')n=-n;if(k<0){n*=ten(-k);k=0}return tidy({n,k})}
const tidy=d=>{let{n,k}=d;if(n===0n)return{n:0n,k:0};while(k>0&&n%10n===0n){n/=10n;k--}return{n,k}};
/** The one way of writing it out in full. */
export function text(d){const s=abs(d.n).toString().padStart(d.k+1,'0'),i=s.length-d.k;return(d.n<0n?'-':'')+s.slice(0,i)+(d.k?'.'+s.slice(i):'')}
/** The one way of writing a width: 1.25e-20. Exact too. */
export function short(d){if(d.n===0n)return'0';const s=abs(d.n).toString(),e=s.length-1-d.k,m=s.replace(/0+$/,'');if(e>=-4&&e<4)return text(d);return(d.n<0n?'-':'')+m[0]+(m.length>1?'.'+m.slice(1):'')+'e'+e}
const level=(a,b)=>{const k=Math.max(a.k,b.k);return[a.n*ten(k-a.k),b.n*ten(k-b.k),k]};
export const add=(a,b)=>{const[x,y,k]=level(a,b);return tidy({n:x+y,k})};
export const sub=(a,b)=>{const[x,y,k]=level(a,b);return tidy({n:x-y,k})};
export const mul=(a,b)=>tidy({n:a.n*b.n,k:a.k+b.k});
export const cmp=(a,b)=>{const[x,y]=level(a,b);return x<y?-1:x>y?1:0};
export const same=(a,b)=>cmp(a,b)===0;
/** Rounded to k places, half away from nought. */
export function round(d,k){if(d.k<=k)return d;const t=ten(d.k-k),h=t/2n;return tidy({n:(d.n+(d.n<0n?-h:h))/t,k})}
/** The nearest ordinary number (within one unit in the last place). */
export const num=d=>Number((d.n<0n?'-':'')+abs(d.n).toString()+'e'+(-d.k));
/** To fixed point with P bits, rounded down: at most one unit out. */
export const toFixed=(d,P)=>{const a=d.n<<BigInt(P),b=ten(d.k),q=a/b;return a<0n&&a%b!==0n?q-1n:q};
/** From fixed point: exact if the decimal is allowed P places, otherwise rounded to k. */
export const fromFixed=(a,P,k)=>round(tidy({n:a*5n**BigInt(P),k:P}),k);
/** Fixed point to an ordinary number; keeps 53 bits however small it is, down to 1e-308. */
export function fixedNum(a,P){if(a===0n)return 0;const s=a<0n?-1:1;if(s<0)a=-a;const n=a.toString(16).length*4,h=n-60;const m=h>0?Number(a>>BigInt(h)):Number(a),e=(h>0?h:0)-P;return s*(e<-1000?m*2**-900*2**(e+900):m*2**e)}
/** Bits enough to work at a width: the bits to name a hundredth of a pixel, and 60 to spare. */
export const bitsFor=w=>Math.max(128,Math.ceil(-Math.log2(w))+90);
/** Places enough to name a place in a view of this width to a ten-thousandth of a pixel. */
export const placesFor=w=>Math.max(6,Math.ceil(-Math.log10(w))+8);
