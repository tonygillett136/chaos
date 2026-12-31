import numpy as np, numba as nb, sys
from d7_driven import lle
def dim(P):
    c=[]
    for b in (16,32,64,128): c.append(len(np.unique((((P-P.min(0))/np.ptp(P,0)*.9999)*b).astype(int),axis=0)))
    return np.polyfit(np.log((16,32,64,128)),np.log(c),1)[0]
for kind,A,w,g in eval(sys.argv[1]):
    r=[lle(kind,A,w,g,th,2000,20000,200) for th in (.3,1.,2.5)]
    L=[x[0] for x in r]; print("vertical" if kind==0 else "horizontal","A",A,"w",w,"g",g,"lambda1 3 starts",np.round(L,4),"lambda2 = -g-l1 %.3f"%(-g-np.mean(L)),"KY section dim %.2f"%(1+np.mean(L)/(g+np.mean(L))),"box dim",np.round([dim(x[1]) for x in r],2),flush=True)
    if len(sys.argv)<3: print("   half step",round(lle(kind,A,w,g,1.,2000,5000,400)[0],4))
# the design's own bob with its hook shaken: x''=-k(x-a cos wt)...
from alpha import MX,MY,K,H
@nb.njit(parallel=True)
def shaken(As,w,g,T0,T1,N=300):
    o=np.empty((len(As),3)); 
    for q in nb.prange(len(As)*3):
        i=q//3; A=As[i]; s=np.array((.3+.5*(q%3),.2,0.,0.,1.,0.,0.,0.)); P=2*np.pi/w;h=P/N;S=0.
        def f(t,s):
            x,y,u,v,a,b,c,d=s; ax=-K*(x-A*np.cos(w*t))-g*u; ay=-K*y-g*v; bx=-K*a-g*c; by=-K*b-g*d
            for m in range(3):
                p=MX[m]-x;r=MY[m]-y;R=p*p+r*r+H*H;r3=R**-1.5;e=3*(p*a+r*b)*R**-2.5
                ax+=p*r3;ay+=r*r3;bx+=-a*r3+p*e;by+=-b*r3+r*e
            return np.array((u,v,ax,ay,c,d,bx,by))
        for n in range(T0+T1):
            for k in range(N):
                t=(n*N+k)*h;a=f(t,s);b=f(t+h/2,s+h/2*a);c=f(t+h/2,s+h/2*b);d=f(t+h,s+h*c);s=s+h/6*(a+2*b+2*c+d)
            r=np.sqrt((s[4:]**2).sum()); s[4:]/=r
            if n>=T0: S+=np.log(r)
        o[i,q%3]=S/(T1*P)
    return o
for w in (.7,1.,1.5):
    As=np.array((.5,1.,1.5,2.,3.,4.)); o=shaken(As,w,.2,500,3000); print("magnet bob, hook shaken w",w,{a:list(np.round(x,3)) for a,x in zip(As,o)},flush=True)
