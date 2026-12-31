import numpy as np, numba as nb
from alpha import mk,win
w32,_,_=mk(np.float32)
@nb.njit(parallel=True)
def d(n):
    np.random.seed(1);p=np.random.random((n,2))*6-3;o=np.zeros((n,3))
    for i in nb.prange(n):
        a=win(p[i,0],p[i,1],.2,.02);o[i,0]=w32(p[i,0],p[i,1],.2,.02)!=a;o[i,1]=win(p[i,0],p[i,1],.2,.005)!=a;o[i,2]=win(p[i,0],p[i,1],.2,.05)!=a
    return o
o=d(60000);print("disagree with f64 dt=.02: f32 same dt, f64 dt=.005, f64 dt=.05:",o.mean(0),"counts",o.sum(0))
