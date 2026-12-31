// Arbitrary-precision helpers in BigInt fixed point (P fractional bits). CPU truth for the GPU bench.
export const fx = (P) => { const p = BigInt(P), one = 1n << p;
  const mul = (a,b) => (a*b) >> p, div = (a,b) => (a<<p)/b;
  // exact-ish double (mantissa, exponent) from fixed point
  const split = a => { if (a === 0n) return [0,0]; const neg = a<0n; if (neg) a=-a; const n = a.toString(2).length, sh = n-54; const m = Number(sh>0 ? a>>BigInt(sh) : a<<BigInt(-sh)); return [neg?-m:m, sh-P]; };
  const num = a => { const [m,e] = split(a); return e < -1000 ? m*2**-900*2**(e+900) : m*2**e; };
  const from = x => { let e = 0; while (Math.abs(x) < 2**52 && x !== 0) { x *= 2; e++; } return e > P ? BigInt(Math.trunc(x)) >> BigInt(e-P) : BigInt(Math.trunc(x)) << BigInt(P-e); };
  return { P, one, mul, div, num, split, from }; };
export function newton(F, c, preperiod, period, steps = 60) { // Misiurewicz (preperiod>0) or nucleus (preperiod=0) by Newton
  const { mul, div, one } = F; let [x,y] = c;
  for (let s=0;s<steps;s++) { let zx=0n,zy=0n,dx=0n,dy=0n, ax=0n,ay=0n,adx=0n,ady=0n;
    for (let i=0;i<preperiod+period;i++) { if (i===preperiod) { ax=zx;ay=zy;adx=dx;ady=dy; }
      const ndx=2n*(mul(zx,dx)-mul(zy,dy))+one, ndy=2n*(mul(zx,dy)+mul(zy,dx)); const t=mul(zx,zx)-mul(zy,zy)+x; zy=2n*mul(zx,zy)+y; zx=t; dx=ndx; dy=ndy; }
    const fxr=zx-ax, fyi=zy-ay, gx=dx-adx, gy=dy-ady, m=mul(gx,gx)+mul(gy,gy); const ex=div(mul(fxr,gx)+mul(fyi,gy),m), ey=div(mul(fyi,gx)-mul(fxr,gy),m);
    x-=ex; y-=ey; if ((ex<0n?-ex:ex) < 16n && (ey<0n?-ey:ey) < 16n) break; } return [x,y]; }
export function findPeriod(F, c, r, max) { // first p with |z_p| < r |dz_p|: a nucleus of period p lies within about r
  const { mul, one, num } = F; let [x,y]=c, zx=0n,zy=0n,dx=0n,dy=0n;
  for (let p=1;p<=max;p++) { const ndx=2n*(mul(zx,dx)-mul(zy,dy))+one, ndy=2n*(mul(zx,dy)+mul(zy,dx)); const t=mul(zx,zx)-mul(zy,zy)+x; zy=2n*mul(zx,zy)+y; zx=t; dx=ndx; dy=ndy;
    if (Math.hypot(num(zx),num(zy)) < r*Math.hypot(num(dx),num(dy))) return p; if (num(zx)**2+num(zy)**2>4) return -p; } return 0; }
export function orbit(F, c, n) { const { mul, num } = F; const [x,y]=c; const o=new Float64Array(2*(n+1)); let zx=0n,zy=0n; for (let i=1;i<=n;i++){ const t=mul(zx,zx)-mul(zy,zy)+x; zy=2n*mul(zx,zy)+y; zx=t; o[2*i]=num(zx); o[2*i+1]=num(zy);} return o; }
export function sizeOf(o, p) { // |size| of the minibrot from its periodic orbit (Munafo/mathr size estimate)
  let lx=1,ly=0,bx=1,by=0; for (let i=1;i<p;i++){ const t=2*(o[2*i]*lx-o[2*i+1]*ly); ly=2*(o[2*i]*ly+o[2*i+1]*lx); lx=t; const m=lx*lx+ly*ly; bx+=lx/m; by-=ly/m; } const l=Math.hypot(lx,ly); return 1/(Math.hypot(bx,by)*l*l); }
export function escape(F, c, max, R2) { const { mul, one } = F, lim = BigInt(R2)*one; const [x,y]=c; let zx=0n,zy=0n; for (let i=1;i<=max;i++){ const t=mul(zx,zx)-mul(zy,zy)+x; zy=2n*mul(zx,zy)+y; zx=t; if (mul(zx,zx)+mul(zy,zy)>lim) return i; } return max; }
