import numpy as np, numba as nb
# (a) fern forgetting, and maps that are not contractions; (b) flame variations with common noise
F=np.array([[0,0,0,.16,0,0],[.85,.04,-.04,.85,0,1.6],[.2,-.26,.23,.22,0,1.6],[-.15,.28,.26,.24,0,.44]]);w=np.cumsum([.01,.85,.07,.07])
rng=np.random.default_rng(0)
def step(p,i,var): 
    a=F[i]; q=np.array([a[0]*p[0]+a[1]*p[1]+a[4],a[2]*p[0]+a[3]*p[1]+a[5]])
    if var=='lin': return q
    if var=='sin': return np.sin(q)
    r2=q@q+1e-12
    if var=='sph': return q/r2
    if var=='swirl': s,c=np.sin(r2),np.cos(r2); return np.array([q[0]*s-q[1]*c,q[0]*c+q[1]*s])
print("fern map largest stretch",[round(np.linalg.norm(np.array([[a[0],a[1]],[a[2],a[3]]]),2),3) for a in F])
for var in ('lin','sin','sph','swirl'):
    T=[]
    for tr in range(300):
        a=np.array([.1,.2]);b=np.array([4.,-3.]);n=0
        while n<2000 and np.hypot(*(a-b))>1e-3: i=np.searchsorted(w,rng.random()); a,b=step(a,i,var),step(b,i,var); n+=1
        T.append(n)
    print(var,"same dice, two starts: steps to agree to 1e-3, median",np.median(T),"95%",np.percentile(T,95),"never(2000)",np.mean(np.array(T)>=2000))
print("scaling every fern map by 1.2 (dragged bigger): stretch of map 2 =",.851*1.2)
# (c) unstir
@nb.njit(parallel=True)
def unstir(n,st,extra,bit):
    ok=np.zeros(n,np.int8); T=np.empty(65537,np.int64)
    for i in range(65537): T[i]=int(round(7*np.sin(2*np.pi*i/65536)/(2*np.pi)*2**32))
    M=0xFFFFFFFF
    s=int(n**.5)
    for g in nb.prange(n):
        x0=((g%s)*2**32//s)&M; p0=((g//s)*2**32//s)&M; x,p=x0,p0
        for _ in range(st):
            i=x>>16;f=x&65535; p=(p+T[i]+(((T[i+1]-T[i])*f)>>16))&M; x=(x+p)&M
        if bit>=0: x^=(1<<bit)
        for _ in range(st+extra):
            x=(x-p)&M; i=x>>16;f=x&65535; p=(p-T[i]-(((T[i+1]-T[i])*f)>>16))&M
        dx=abs(((x-x0+2**31)&M)-2**31)/2**32; dp=abs(((p-p0+2**31)&M)-2**31)/2**32
        if bit<0: ok[g]= x==x0 and p==p0
        else: ok[g]=dx<.07 and dp<.07
    return ok.mean()
for st in (10,15,20,40): print("unstir steps",st,"exact",unstir(2**20,st,0,-1),"home (7%% box, chance 2%%) after low-bit flip %.3f"%unstir(2**20,st,0,0))
