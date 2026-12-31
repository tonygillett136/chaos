# Door 1: random inverse iteration vs escape-time/boundary; how nudging c acts.
import numpy as np, numba as nb
from scipy.ndimage import distance_transform_edt as edt, binary_dilation as dil
@nb.njit
def iim(c,n,L,N,seed):
    np.random.seed(seed); H=np.zeros((N,N)); z=1+0.3j
    for i in range(n+100):
        z=np.sqrt(z-c)
        if np.random.random()<.5: z=-z
        if i>=100:
            a=int((z.real+L)/(2*L)*N); b=int((z.imag+L)/(2*L)*N)
            H[b,a]+=1
    return H
@nb.njit(parallel=True)
def near(c,L,N,m):
    # Milnor distance estimate |z|ln|z|/|z'| for exterior points; pixel holds J if d<~1 pixel
    o=np.zeros((N,N))
    for j in nb.prange(N):
        for i in range(N):
            z=complex(-L+(i+.5)*2*L/N,-L+(j+.5)*2*L/N); d=1+0j
            o[j,i]=-1
            for k in range(m):
                d=2*z*d; z=z*z+c
                if abs(z)>1e6:
                    o[j,i]=abs(z)*np.log(abs(z))/abs(d); break
    return o
L=1.7;N=800;px=2*L/N
print("c | farthest IIM pixel from J (px) | share of J pixels lit by 1e6, 1e7, 1e8 points | busiest 1% of lit px hold")
for nm,c in [("circle-ish -0.1",-0.1+0j),("rabbit",-0.12256+0.74486j),("dendrite i",1j),("near-cusp 0.25",0.25+0j),("dust 0.3+0.5i... ",0.4+0.4j)]:
    d=near(c,L,N,5000)
    J=(d>=0)&(d<px*1.0)
    ins=d<0
    J|= ins & dil(~ins)          # boundary of filled set
    D=edt(~J); out=[]
    for n in (10**6,10**7,10**8):
        H=iim(c,n,L,N,1); lit=H>0
        out.append((J&dil(lit,iterations=1)).sum()/J.sum())
    s=np.sort(H[lit])[::-1]
    print(nm,"| max %.1f p99.9 %.1f |"%(D[lit].max(),np.percentile(D[lit],99.9)),["%.3f"%x for x in out],"| %.2f"%(s[:len(s)//100].sum()/s.sum()))
# nudging c
@nb.njit
def esc(c,m):
    z=0j
    for k in range(m):
        z=z*z+c
        if abs(z)>2: return k+1
    return -1
print("critical-point escape: c=1/4+e: N*sqrt(e); c=-3/4+ei: N*e")
for e in (1e-2,1e-4,1e-6): print(e,esc(.25+e+0j,10**8),esc(.25+e+0j,10**8)*e**.5,esc(-.75+e*1j,10**8),esc(-.75+e*1j,10**8)*e)
# random c in window, nudge size e: does connectedness flip?
@nb.njit(parallel=True)
def flip(e,n):
    np.random.seed(3); cs=np.empty((n,3))
    for i in range(n):
        cs[i,0]=-2+2.5*np.random.random(); cs[i,1]=-1.2+2.4*np.random.random(); cs[i,2]=6.283185*np.random.random()
    k=0
    for i in nb.prange(n):
        c=complex(cs[i,0],cs[i,1]); d=c+e*np.exp(1j*cs[i,2])
        k+= (esc(c,4000)>0)!=(esc(d,4000)>0)
    return k/n
for e in (1e-2,1e-3,1e-4): print("nudge c by",e,"flips connected<->dust for fraction",flip(e,400000))
