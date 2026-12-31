import numpy as np, numba as nb, time
from alpha import *
def rep(tag,n,eps,g,dt,W,seed):
    t=time.time(); b=run(n,eps,seed,g,dt,W); f=b.mean(0); se=np.sqrt(f*(1-f)/n)
    r=f[:-1]/np.maximum(f[1:],1e-15)
    # paired-by-IC covariance ignored -> bootstrap by blocks
    bl=b[:n//50*50].reshape(50,-1,len(eps)).mean(1); J=(bl.sum(0)-bl)/49
    la=np.log10(np.maximum(J[:,:-1],1e-15)/np.maximum(J[:,1:],1e-15)); s=la.std(0)*7
    q=[np.polyfit(np.log10(eps[:5]),np.log10(np.maximum(j[:5],1e-15)),1)[0] for j in J]
    print(tag,"n=%d %.0fs"%(n,time.time()-t),"f",["%.3g"%x for x in f]);print("    alpha/decade",["%.3f+-%.3f"%z for z in zip(np.log10(r),s)],"ratio",np.round(r,2),"| fit first 5 eps %.3f+-%.3f"%(np.mean(q),np.std(q)*7),flush=True)
e=10.**-np.arange(1,8)
run(50,e,0,.2,.02,3.)
rep("W=3 dt.02",1_000_000,e,.2,.02,3.,1)
rep("W=3 dt.01",300_000,e[:5],.2,.01,3.,2)
rep("W=2 dt.02",300_000,e,.2,.02,2.,3)
rep("W=1.5 dt.02",300_000,e,.2,.02,1.5,3)
rep("W=5 dt.02",200_000,e,.2,.02,5.,3)
rep("g=.1 W=3",300_000,e,.1,.02,3.,4)
rep("g=.05 W=3",100_000,e,.05,.02,3.,4)
# deeper: line box-count by splitting (all sub-intervals of intervals whose ends differ)
@nb.njit(parallel=True)
def split(a,b,y,g,dt,m):
    n=len(a); o=np.zeros((n,m+1),np.int8)
    for i in nb.prange(n):
        for j in range(m+1): o[i,j]=win(a[i]+(b[i]-a[i])*j/m,y[i],g,dt)
    return o
rng=np.random.default_rng(0)
for g in (.2,.1):
    n=60000; y=rng.uniform(-3,3,n); a=rng.uniform(-3,3,n); b=a+1e-2; out=[]
    for d in range(3,14):
        o=split(a,b,y,g,.02,10); i,j=np.nonzero(o[:,1:]!=o[:,:-1]); w=(b-a)/10
        par=(o[:,0]!=o[:,-1]).sum()
        out.append((d,len(i),round(len(i)/max(1,(par if d>3 else len(i))),3)))
        k=rng.permutation(len(i))[:40000]; i,j=i[k],j[k]; a,b,y=a[i]+w[i]*j,a[i]+w[i]*(j+1),y[i]
    print("g",g,"line split: eps=10^-d, children per uncertain parent (10^dim; 1 = smooth curve, slightly under true):",[(d,r) for d,_,r in out[1:]],flush=True)
# f32 map vs f64 map
w32,_,_=mk(np.float32)
@nb.njit(parallel=True)
def dis(n,g,dt):
    np.random.seed(1); p=np.random.random((n,2))*6-3; k=0
    for i in nb.prange(n): k+= w32(p[i,0],p[i,1],g,dt)!=win(p[i,0],p[i,1],g,dt)
    return k/n
@nb.njit(parallel=True)
def dts(n,g,a,b):
    np.random.seed(1); p=np.random.random((n,2))*6-3; k=0
    for i in nb.prange(n): k+= win(p[i,0],p[i,1],g,a)!=win(p[i,0],p[i,1],g,b)
    return k/n
print("f32 vs f64 same dt .02 disagree",dis(200000,.2,.02),"| f64 dt .02 vs .005",dts(200000,.2,.02,.005),"| dt .05 vs .005",dts(200000,.2,.05,.005))
