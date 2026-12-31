# stream-power erosion (Braun-Willett style implicit, D8 with steepest descent, pit = sink filled by epsilon) ; nudge one height, compare rivers
import numpy as np, numba as nb, heapq
@nb.njit
def fill(h,N):
    H=h.copy(); done=np.zeros(N*N,nb.boolean); q=[(0.,0)]; q.pop()
    for i in range(N):
        for k in (i,(N-1)*N+i,i*N,i*N+N-1):
            if not done[k]: done[k]=True; heapq.heappush(q,(H[k],k))
    rec=np.arange(N*N); order=[0]; order.pop()
    while q:
        z,k=heapq.heappop(q); order.append(k); r,c=k//N,k%N
        for dr in (-1,0,1):
            for dc in (-1,0,1):
                a,b=r+dr,c+dc
                if 0<=a<N and 0<=b<N:
                    m=a*N+b
                    if not done[m]:
                        done[m]=True; rec[m]=k
                        if H[m]<=z: H[m]=z+1e-9
                        heapq.heappush(q,(H[m],m))
    # steepest receivers on filled surface
    for k in range(N*N):
        r,c=k//N,k%N
        if r in (0,N-1) or c in (0,N-1): rec[k]=k; continue
        best=0.
        for dr in (-1,0,1):
            for dc in (-1,0,1):
                if dr or dc:
                    m=(r+dr)*N+c+dc; s=(H[k]-H[m])/np.sqrt(dr*dr+dc*dc)
                    if s>best: best=s;rec[k]=m
    return H,rec,np.array(order)
@nb.njit
def evolve(h,N,steps,dt,U,Kc,m):
    h=h.copy()
    A=np.ones(N*N)
    for t in range(steps):
        H,rec,o=fill(h,N); o=np.argsort(H); A[:]=1
        for i in range(N*N-1,-1,-1):
            k=o[i]
            if rec[k]!=k: A[rec[k]]+=A[k]
        for i in range(N*N):
            k=o[i]; j=rec[k]
            if j==k: continue
            d=1. if (abs(k-j)==1 or abs(k-j)==N) else 2**.5
            f=dt*Kc*A[k]**m/d; h[k]=(H[k]+dt*U+f*h[j])/(1+f)
    return h,A
def terrain(N,beta,seed):
    r=np.random.default_rng(seed); k=np.hypot(np.fft.fftfreq(N)[:,None],np.fft.rfftfreq(N)); k[0,0]=1
    z=np.fft.irfft2(np.fft.rfft2(r.standard_normal((N,N)))*k**(-beta/2)*(k<2),s=(N,N)); return (z/z.std())
N=128
@nb.njit(parallel=True)
def many(hs,N,st): 
    o=np.empty(hs.shape);A=np.empty(hs.shape)
    for i in nb.prange(len(hs)): o[i],A[i]=evolve(hs[i],N,st,1.,.01,.05,.5)
    return o,A
for seed in (1,2,3):
    h=terrain(N,3.2 ,seed).ravel(); rng=np.random.default_rng(9); hs=[h]; tag=['base']
    for e in (1e-9,1e-4,1e-1):
        for _ in range(4):
            g=h.copy(); g[rng.integers(10,N-10)*N+rng.integers(10,N-10)]+=e; hs.append(g); tag.append(e)
    for e in (1e-9,1e-4): hs.append(h+e*rng.standard_normal(N*N)); tag.append('all %g'%e)
    hs.append(terrain(N,3.2,seed+50).ravel()); tag.append('other seed')
    for st in (0,50,400):
        if st==0: _,A=many(np.array(hs),N,1)
        else: _,A=many(np.array(hs),N,st)
        R=A>100; base=R[0]; out={}
        for i in range(1,len(hs)): out.setdefault(tag[i],[]).append(round(1-(R[i]&base).sum()/(R[i]|base).sum(),3))
        print("seed",seed,"steps",max(st,1),"river cells",int(base.sum()),"river mismatch (1-Jaccard):",out,flush=True)
# 'one grain of the seed' in spectral synthesis: one Fourier phase
def spec(seed,ch=None,n=256,b=3.2):
    r=np.random.default_rng(seed); m=r.standard_normal((n,n))
    if ch is not None: m[ch]=-m[ch]+.5
    k=np.hypot(np.fft.fftfreq(n)[:,None],np.fft.rfftfreq(n));k[0,0]=1; F=np.fft.rfft2(m)*k**(-b/2);F[0,0]=0; z=np.fft.irfft2(F); return z/z.std()
print("one noise value of 65536 changed: correlation with original",np.corrcoef(spec(1).ravel(),spec(1,(40,70)).ravel())[0,1],"; next seed:",np.corrcoef(spec(1).ravel(),spec(2).ravel())[0,1])
def slope(z):
    P=abs(np.fft.rfft2(z))**2; n=len(z);k=np.hypot(np.fft.fftfreq(n)[:,None],np.fft.rfftfreq(n)); q=(k>.02)&(k<.4); return -np.polyfit(np.log(k[q]),np.log(P[q]),1)[0]
print("roughness slope, 8 seeds",np.round([slope(spec(s)) for s in range(8)],3),"land above 0:",np.round([np.mean(spec(s)>.5) for s in range(8)],2))
