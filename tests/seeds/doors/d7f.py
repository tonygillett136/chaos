import numpy as np, numba as nb
from d7_driven import lle
@nb.njit(parallel=True)
def many(kind,A,w,n,T):
    o=np.empty(n)
    for i in nb.prange(n): o[i]=lle(kind,A,w,.2,-3+6*(i+.5)/n,T,1000,200)[0]
    return o
for k,A,w in ((0,2.5,2.),(1,2.5,1.),(1,3.1,1.)):
    o=many(k,A,w,40,15000); print("vertical" if k==0 else "horizontal",A,w,"40 starts, lambda over 1000 periods after 15000: chaotic",int((o>.05).sum()),"mean %.3f sd %.3f"%(o[o>.05].mean() if (o>.05).any() else 0,o.std()),flush=True)
