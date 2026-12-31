# droplet erosion (Beyer-style, one drop at a time); same rain, one drop skipped or one height nudged
import numpy as np, numba as nb
from n_erosion_terrain import terrain
@nb.njit
def rain(h,N,D,seed,skip):
    h=h.copy(); np.random.seed(seed); tr=np.zeros((N,N))
    for d in range(D):
        x=np.random.random()*(N-2);y=np.random.random()*(N-2)
        if d==skip: continue
        dx=dy=0.;v=1.;w=1.;s=0.
        for t in range(64):
            i=int(x);j=int(y);u=x-i;q=y-j
            gx=(h[j,i+1]-h[j,i])*(1-q)+(h[j+1,i+1]-h[j+1,i])*q; gy=(h[j+1,i]-h[j,i])*(1-u)+(h[j+1,i+1]-h[j,i+1])*u
            H=h[j,i]*(1-u)*(1-q)+h[j,i+1]*u*(1-q)+h[j+1,i]*(1-u)*q+h[j+1,i+1]*u*q
            dx=dx*.05-gx*.95;dy=dy*.05-gy*.95;n=np.sqrt(dx*dx+dy*dy)
            if n<1e-12: break
            dx/=n;dy/=n;X=x+dx;Y=y+dy
            if d>D//2: tr[j,i]+=w
            if X<0 or Y<0 or X>=N-1 or Y>=N-1: break
            a=int(X);b=int(Y);u2=X-a;q2=Y-b
            dH=h[b,a]*(1-u2)*(1-q2)+h[b,a+1]*u2*(1-q2)+h[b+1,a]*(1-u2)*q2+h[b+1,a+1]*u2*q2-H
            cap=max(-dH,.0005)*v*w*8
            if s>cap or dH>0: e=-(min(dH,s) if dH>0 else (s-cap)*.3)
            else: e=min((cap-s)*.3,-dH)
            s+=e
            h[j,i]-=e*(1-u)*(1-q);h[j,i+1]-=e*u*(1-q);h[j+1,i]-=e*(1-u)*q;h[j+1,i+1]-=e*u*q
            v=np.sqrt(max(0,v*v-dH*4));w*=.98;x=X;y=Y
    return h,tr
N=128
for nm,h0 in (("rough terrain",terrain(N,3.2,1)*.06),("smooth slope+1e-4 noise",np.linspace(1,0,N)[:,None]*np.ones(N)*.3+1e-4*np.random.default_rng(0).standard_normal((N,N)))):
    for D in (20000,100000):
        b,tb=rain(h0,N,D,7,-1); q=lambda t:t>np.quantile(t,.95); B=q(tb)
        def m(o): O=q(o[1]); return "%.2f (height rms %.1e)"%(1-(O&B).sum()/(O|B).sum(),(o[0]-b).std()/b.std())
        k=h0.copy();k[64,64]+=1e-6
        print(nm,D,"drops; mismatch of busiest 5% cells: skip first drop",m(rain(h0,N,D,7,0)),"| skip drop 5000",m(rain(h0,N,D,7,5000)),"| one height +1e-6",m(rain(k,N,D,7,-1)),"| other rain",m(rain(h0,N,D,8,-1)),flush=True)
