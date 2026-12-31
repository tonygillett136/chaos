import numpy as np, numba as nb
from alpha import win,V,MX,MY,K,H
rng=np.random.default_rng(0); p=rng.uniform(-3,3,(1000,2)); e=1e-5
def F(x,y):
    a,b=-K*x,-K*y
    for i in range(3):
        r=((MX[i]-x)**2+(MY[i]-y)**2+H*H)**-1.5; a=a+(MX[i]-x)*r; b=b+(MY[i]-y)*r
    return a,b
x,y=p.T; a,b=F(x,y)
print("max |F + grad V| %.1e"%max(abs(a+(V(x+e,y)-V(x-e,y))/2/e).max(),abs(b+(V(x,y+e)-V(x,y-e))/2/e).max()))
@nb.njit
def gh(x,y):
    gx,gy,hxx,hyy,hxy=K*x,K*y,K,K,0.
    for i in range(3):
        p=x-MX[i];q=y-MY[i];r2=p*p+q*q+H*H;r3=r2**-1.5;r5=r2**-2.5
        gx+=p*r3;gy+=q*r3;hxx+=r3-3*p*p*r5;hyy+=r3-3*q*q*r5;hxy+=-3*p*q*r5
    return gx,gy,hxx,hyy,hxy
@nb.njit
def bead(x,y,g,dt,s):   # frictional bead on surface z=s V, gravity 1/s  (s->0 = design's pendulum)
    def acc(x,y,u,v):
        gx,gy,a,b,c=gh(x,y); k=(1+s*s*(u*u*a+2*u*v*c+v*v*b))/(1+s*s*(gx*gx+gy*gy)); return -gx*k-g*u,-gy*k-g*v
    u=v=0.
    for n in range(int(80/dt)):
        a1,b1=acc(x,y,u,v);h=dt/2
        a2,b2=acc(x+h*u,y+h*v,u+h*a1,v+h*b1);u2,v2=u+h*a1,v+h*b1
        a3,b3=acc(x+h*u2,y+h*v2,u+h*a2,v+h*b2);u3,v3=u+h*a2,v+h*b2
        a4,b4=acc(x+dt*u3,y+dt*v3,u+dt*a3,v+dt*b3);u4,v4=u+dt*a3,v+dt*b3
        x+=dt/6*(u+2*u2+2*u3+u4);y+=dt/6*(v+2*v2+2*v3+v4);u+=dt/6*(a1+2*a2+2*a3+a4);v+=dt/6*(b1+2*b2+2*b3+b4)
    return np.argmin((MX-x)**2+(MY-y)**2)
@nb.njit
def descent(x,y,dt):
    for n in range(200000):
        gx,gy,_,_,_=gh(x,y); x-=dt*gx;y-=dt*gy
        if gx*gx+gy*gy<1e-14: break
    return np.argmin((MX-x)**2+(MY-y)**2)
@nb.njit(parallel=True)
def cmp(P):
    n=len(P); s=np.array((0.,.1,.3,1.)); g=np.array((.2,1.,3.,10.,30.)); A=np.zeros(4); B=np.zeros(5); oA=np.zeros((n,4)); oB=np.zeros((n,5))
    for i in nb.prange(n):
        x,y=P[i,0],P[i,1]; w=win(x,y,.2,.02); z=descent(x,y,.02)
        for j in range(4): oA[i,j]=bead(x,y,.2,.02,s[j])==w
        for j in range(5): oB[i,j]=win(x,y,g[j],.02 if g[j]<20 else .01)==z
    return oA,oB
A,B=cmp(rng.uniform(-3,3,(6000,2)))
print("same winner, bob vs real bead on hills of steepness s=0,.1,.3,1:",A.mean(0))
print("same winner, bob with friction g=.2,1,3,10,30 vs pure downhill flow (watershed):",B.mean(0))
