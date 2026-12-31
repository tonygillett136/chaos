# (a) Barkley excitable medium: erase a disc from a rotating spiral, count tips. (b) Lenia Orbium: cut and see
import numpy as np, numba as nb, json, re
from scipy.ndimage import label
@nb.njit
def bark(u,v,n,a=.75,b=.06,e=.02,h=.5,dt=.02):
    N=len(u)
    for _ in range(n):
        L=np.empty_like(u)
        for i in range(N):
            for j in range(N):
                L[i,j]=u[max(i-1,0),j]+u[min(i+1,N-1),j]+u[i,max(j-1,0)]+u[i,min(j+1,N-1)]-4*u[i,j]
        un=u+dt*(u*(1-u)*(u-(v+b)/a)/e+L/h/h); v=v+dt*(u-v); u=un
    return u,v
def tips(u,v):
    A=u-.5;B=v-(.5*.75-.06); s=lambda Z:(np.abs(np.sign(Z[:-1,:-1])+np.sign(Z[1:,:-1])+np.sign(Z[:-1,1:])+np.sign(Z[1:,1:]))<4)
    return label(s(A)&s(B),np.ones((3,3)))[1]
N=160; y,x=np.mgrid[:N,:N]; u=(x<N//2).astype(float); v=np.where(y<N//2,.4,0.)
u,v=bark(u,v,4000); print("spiral settled; tips",tips(u,v))
rng=np.random.default_rng(0)
for R in (4,10,20,35):
    c=[]
    for t in range(8):
        p,q=rng.integers(35,N-35,2); m=(x-p)**2+(y-q)**2<R*R; a,b=u.copy(),v.copy(); a[m]=0;b[m]=0; U,W=bark(a,b,1500); c.append((tips(U,W)))
    print("erase disc radius",R,"-> tips 30 time units later (undisturbed run: %d)"%tips(*bark(u.copy(),v.copy(),1500)),c,flush=True)
s=[a for a in json.load(open('animals.json')) if a.get('code')=='O2u'][0]['cells'].rstrip('!'); rows=[]
for r in s.split('$'):
    o=[]
    for n,t in re.findall(r'(\d*)([p-y]?[A-X.b])',r):
        z=0 if t in '.b' else (ord(t)-64 if len(t)==1 else (ord(t[0])-111)*24+ord(t[1])-64); o+=[z/255]*int(n or 1)
    rows.append(o)
C=np.zeros((len(rows),max(map(len,rows))))
for i,o in enumerate(rows): C[i,:len(o)]=o
N=96;R=13; yy,xx=np.mgrid[-N//2:N//2,-N//2:N//2]; r=np.hypot(yy,xx)/R; k=np.where((r>0)&(r<1),np.exp(4-1/np.clip(r*(1-r),1e-9,None)),0); fk=np.fft.rfft2(np.fft.ifftshift(k/k.sum()))
def lenia(A,n):
    for _ in range(n): U=np.fft.irfft2(fk*np.fft.rfft2(A),s=(N,N)); A=np.clip(A+.1*(2*np.exp(-(U-.15)**2/(2*.015**2))-1),0,1)
    return A
A=np.zeros((N,N)); A[30:30+C.shape[0],30:30+C.shape[1]]=C; A=lenia(A,300); M=A.sum(); print("Orbium mass after 300, 900 steps",M,lenia(A,600).sum())
Y,X=np.nonzero(A>.05); cy,cx=np.angle((A*np.exp(2j*np.pi*np.arange(N)[:,None]/N)).sum())*N/2/np.pi,np.angle((A*np.exp(2j*np.pi*np.arange(N)[None]/N)).sum())*N/2/np.pi
A=np.roll(A,(round(N/2-cy),round(N/2-cx)),(0,1)); yy,xx=np.mgrid[:N,:N]
def fate(B): m=lenia(B,800).sum(); return 'dead' if m<1 else 'healed' if abs(m/M-1)<.05 else 'other'
from collections import Counter
for rad in (1.5,3,5,7):
    f=Counter()
    for t in range(60):
        th,q=rng.uniform(0,6.28),rng.uniform(0,10); m=np.hypot(yy-N/2-q*np.sin(th),xx-N/2-q*np.cos(th))<rad; B=A.copy();B[m]=0; f[fate(B)]+=1
    print("Orbium, bite radius",rad,"cells:",dict(f))
f=Counter()
for t in range(24):
    th=t*2*np.pi/24; B=A.copy(); B[(yy-N/2)*np.sin(th)+(xx-N/2)*np.cos(th)>0]=0; f[fate(B)]+=1
print("Orbium cut in half, 24 angles:",dict(f))
