import numpy as np
from fractions import Fraction as F
# Door 4 parity
def r90(n,row):
    g=[row]
    for _ in range(n-1): g.append(np.roll(g[-1],1)^np.roll(g[-1],-1))
    return np.array(g)
n=256; row=np.zeros(1024,int); row[512]=1; g=r90(n,row)
S={(0,0)}
for k in range(8):
    h=2**k; S={(t+a,x+b) for t,x in S for a,b in ((0,0),(h,-h),(h,h))}   # three maps, half-size copies
T={(t,x-512) for t,x in zip(*np.nonzero(g))}
print("single seed: live",len(T),"== 3^8",3**8,"; equals 8th stage of 3-map IFS:",T==S)
rng=np.random.default_rng(0); g=r90(n,rng.integers(0,2,1024)); print("random start density",g.mean(),"(no triangle of the seed kind)")
g2=[np.eye(1,1024,512,dtype=int)[0]]
for _ in range(255): a=g2[-1]; g2.append((np.roll(a,1)+a+np.roll(a,-1))%2)
print("three-cell parity (150) live",np.sum(g2),"differs from 6561")
# Door 5 fractal interpolation; and midpoint displacement
X=[F(0),F(2,5),F(7,10),F(1)];Y=[F(0),F(1,2),F(1,5),F(3,10)];d=[F(1,2),F(-2,5),F(9,20)]
maps=[]
for i in range(3):
    a=X[i+1]-X[i]; e=X[i]; c=Y[i+1]-Y[i]-d[i]*(Y[3]-Y[0]); f=Y[i]-d[i]*Y[0]; maps.append((a,e,c,d[i],f))
ok=all((a*X[0]+e,c*X[0]+s*Y[0]+f)==(X[i],Y[i]) and (a*X[3]+e,c*X[3]+s*Y[3]+f)==(X[i+1],Y[i+1]) for i,(a,e,c,s,f) in enumerate(maps))
print("FIF maps send ends to nodes exactly:",ok)
G={(X[i],Y[i]) for i in range(4)}
for _ in range(7): G={(a*x+e,c*x+s*y+f) for x,y in G for a,e,c,s,f in maps}
print("points",len(G),"distinct x",len({x for x,_ in G}),"-> single-valued graph:",len(G)==len({x for x,_ in G}))
# chaos game lands on that graph?
gx=np.array(sorted((float(x),float(y)) for x,y in G)); x,y=.3,5.; m=[tuple(map(float,q)) for q in maps]; err=0
for k in range(200000):
    a,e,c,s,f=m[rng.integers(3)]; x,y=a*x+e,c*x+s*y+f
    if k>60:
        j=np.clip(np.searchsorted(gx[:,0],x),1,len(gx)-1); lo,hi=sorted((gx[j-1,1],gx[j,1])); err=max(err,lo-y,y-hi)
print("chaos game max vertical distance outside neighbouring nodes %.4f"%err)
# deterministic midpoint displacement = 2 affine maps: y -> w*y + offset 1 at mid (Takagi)
w=.65; N=2**12; h=np.zeros(N+1); L=N
amp=1.
while L>1:
    m_=np.arange(L//2,N,L); h[m_]=(h[m_-L//2]+h[m_+L//2])/2+amp; amp*=w; L//=2
t=np.arange(N+1)/N; half=np.arange(0,N+1,2)
left=h[:N//2+1]; print("midpoint (no randomness): left half = w*whole + ramp, max err %.1e"%np.abs(left-(w*h[half]+t[half])).max())
def mid(seed,change=None):
    r=np.random.default_rng(seed); h=np.zeros(N+1); L=N; amp=1.; lev=0
    while L>1:
        q=np.arange(L//2,N,L); g=r.standard_normal(len(q))
        if change==lev: g[len(g)//2]+=1
        h[q]=(h[q-L//2]+h[q+L//2])/2+amp*g; amp*=w; L//=2; lev+=1
    return h
for l in (0,3,6): print("one random number changed at level",l,"alters share of land",np.mean(mid(1,l)!=mid(1)))
print("seed 1 vs 2 correlation",np.corrcoef(np.diff(mid(1)),np.diff(mid(2)))[0,1])
