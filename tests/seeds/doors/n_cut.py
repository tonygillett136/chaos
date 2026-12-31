# finger-wide straight cut across waves: Barkley spiral and the 1991 Eat rule (deterministic)
import re,numpy as np,numba as nb
s=open('n_heal.py').read(); exec(s[:s.index("rng=np.random")].replace('import numpy as np, numba as nb, json, re','import numpy as np, numba as nb'))
rng=np.random.default_rng(2)
base=tips(*bark(u.copy(),v.copy(),1500))
for W in (4,8,16):
    c=[]
    for t in range(8):
        th=rng.uniform(0,np.pi);p,q=rng.integers(50,110,2);X=(x-p)*np.cos(th)+(y-q)*np.sin(th);Y=-(x-p)*np.sin(th)+(y-q)*np.cos(th);m=(abs(Y)<W/2)&(abs(X)<40);a,b=u.copy(),v.copy();a[m]=0;b[m]=0;c.append(tips(*bark(a,b,1500)))
    print("Barkley, straight cut 80 long, width",W,"tips after (uncut %d):"%base,c,flush=True)
def eat(C,M,n):
    for _ in range(n):
        T=(C+1)%M;e=np.zeros(C.shape,bool)
        for d in ((0,1),(0,-1),(1,0),(-1,0),(1,1),(1,-1),(-1,1),(-1,-1)): e|=np.roll(C,d,(0,1))==T
        C=np.where(e,T,C)
    return C
def defects(C,M):
    f=lambda a,b:(b-a+M//2)%M-M//2
    a,b,c,d=C,np.roll(C,-1,1),np.roll(C,-1,(0,1)),np.roll(C,-1,0); w=(f(a,b)+f(b,c)+f(c,d)+f(d,a))//M; return label(w!=0,np.ones((3,3)))[1]
for M in (9,13):
    for sd in range(3):
        r=np.random.default_rng(sd);C=eat(r.integers(0,M,(240,240)),M,600);d0=defects(eat(C,M,300),M);o=[]
        for W in (4,8,16):
            D=C.copy();D[120-W//2:120+W//2,60:180]=0;E=eat(D,M,300);o.append((W,defects(E,M),round(float((E!=eat(C,M,300)).mean()),2)))
        print("Eat states",M,"seed",sd,"spiral centres uncut",d0,"; after a 120-long cut (width, centres, share of cells changed)",o,flush=True)
