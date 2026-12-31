# look layout: friction needed for a visible bottom; watershed; hook parameters that do give a strange attractor
import os,sys,time
want=os.environ.get('P','EFG'); os.environ['P']='C0'
import io,contextlib
import look1 as L1
from look1 import *
import look1
M_=M
@nb.njit(parallel=True)
def split(a,b,y,g,h,m,T):
    n=len(a);o=np.zeros((n,m+1),np.int8)
    def acc(x,y,u,v):
        p=-k*x-g*u;q=-k*y-g*v
        for i in range(3):
            X=M_[i,0]-x;Y=M_[i,1]-y;r=X*X+Y*Y+h2;r=1/(r*np.sqrt(r));p+=X*r;q+=Y*r
        return p,q
    for i in nb.prange(n):
        for j in range(m+1):
            x=a[i]+(b[i]-a[i])*j/m;z=y[i];u=v=0.;c=9
            for q in range(int(T/h)):
                a1,b1=acc(x,z,u,v);u2=u+h/2*a1;v2=v+h/2*b1;a2,b2=acc(x+h/2*u,z+h/2*v,u2,v2);u3=u+h/2*a2;v3=v+h/2*b2;a3,b3=acc(x+h/2*u2,z+h/2*v2,u3,v3);u4=u+h*a3;v4=v+h*b3;a4,b4=acc(x+h*u3,z+h*v3,u4,v4)
                x+=h/6*(u+2*u2+2*u3+u4);z+=h/6*(v+2*v2+2*v3+v4);u+=h/6*(a1+2*a2+2*a3+a4);v+=h/6*(b1+2*b2+2*b3+b4)
                if q%8==0 and (u*u+v*v)/2+Vn(x,z)<PASS-.01: c=near(x,z);break
            o[i,j]=c
    return o
if 'E' in want:
    for g_ in (.3,.4,.5,.7):
        n=60000;y=rng.uniform(-3,3,n);a=rng.uniform(-3,3,n);b=a+1e-2;out=[]
        for d in range(3,14):
            o=split(a,b,y,g_,.02,10,120.);i,j=np.nonzero(o[:,1:]!=o[:,:-1]);w=(b-a)/10;K=len(a)
            if d>3: out.append((d,round(float(np.log10(len(i)/K)),3)))
            q=rng.permutation(len(i))[:6000];i,j=i[q],j[q];a,b,y=a[i]+w[i]*j,a[i]+w[i]*(j+1),y[i]
        print("friction",g_,"cut dim at 1e-d",out,flush=True)
if 'F' in want:
    n=20000;x=rng.uniform(-3,3,n);y=rng.uniform(-3,3,n)
    s=np.array([near(p,q) for p,q in zip(x,y)])   # by symmetry the steepest-descent watershed of three equal wells is the nearest magnet
    @nb.njit
    def desc(x,y):
        for _ in range(20000):
            a,b=-k*x,-k*y
            for i in range(3):
                X=M_[i,0]-x;Y=M_[i,1]-y;r=(X*X+Y*Y+h2)**-1.5;a+=X*r;b+=Y*r
            x+=.005*a;y+=.005*b
        return near(x,y)
    w=np.array([desc(p,q) for p,q in zip(x[:2000],y[:2000])]); print("watershed = nearest magnet:",(w==s[:2000]).mean())
    for g_ in (.2,.5,1.,3.,10.): print("friction",g_,"bob ends in its own watershed: %.3f"%(split(x,x,y,g_,.02,1,400.)[:,0]==s).mean(),flush=True)
if 'G' in want:
    src=open('look2.py').read(); ns={}; i=src.index("    @nb.njit(parallel=True)\n    def sh("); j=src.index("    for w in (2.,2.5,3.)"); import textwrap; exec(textwrap.dedent(src[i:j]),globals())
    for w in (1.5,3.,4.,5.,6.):
        As=np.array([3.,6.,9.,12.,16.,20.]);o=sh(As,w,1500,300,10,400)
        for a,x in zip(As,o):
            if (x>.05).any(): print("hook a",a,"w",w,"chaotic after 1500 periods %d of 10, mean %.3f"%((x>.05).sum(),x[x>.05].mean()),flush=True)
