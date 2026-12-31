import numpy as np, numba as nb, time, sys
from alpha import V,MX,MY
s=np.linspace(0,1.5,15001)
for nm,q in (("towards magnet",(MX[0]/1.5,MY[0]/1.5)),("towards gap",(-MX[0]/1.5,-MY[0]/1.5))):
    v=V(s*q[0],s*q[1]); d=np.diff(np.sign(np.diff(v))); print(nm,"extrema at r",[(round(s[i+1],3),"max" if d[i]<0 else "min",round(float(v[i+1]-v[0]),5)) for i in np.nonzero(d)[0]])
e=1e-3; print("centre curvature Vxx",(V(e,0)+V(-e,0)-2*V(0,0))/e**2,"-> resting place if >0; analytic k_crit =",sum((-(((MX[i]-0)**2+(MY[i])**2+.09)**-1.5)+3*MX[i]**2*((MX[i])**2+MY[i]**2+.09)**-2.5) for i in range(3)))
V0=float(V(0,0)); Es=float(min(V(t*-MX[0]/1.5,t*-MY[0]/1.5) for t in np.linspace(0.05,1.5,3000))); 
@nb.njit
def win(x,y,g,dt,k):
    def acc(x,y,u,v):
        a=-k*x-g*u;b=-k*y-g*v
        for i in range(3):
            p=MX[i]-x;q=MY[i]-y;r=1/np.sqrt(p*p+q*q+.09);r=r*r*r;a+=p*r;b+=q*r
        return a,b
    u=v=0.
    for n in range(100000):
        a1,b1=acc(x,y,u,v);h=dt/2
        u2=u+h*a1;v2=v+h*b1;a2,b2=acc(x+h*u,y+h*v,u2,v2)
        u3=u+h*a2;v3=v+h*b2;a3,b3=acc(x+h*u2,y+h*v2,u3,v3)
        u4=u+dt*a3;v4=v+dt*b3;a4,b4=acc(x+dt*u3,y+dt*v3,u4,v4)
        x+=dt/6*(u+2*(u2+u3)+u4);y+=dt/6*(v+2*(v2+v3)+v4);u+=dt/6*(a1+2*(a2+a3)+a4);v+=dt/6*(b1+2*(b2+b3)+b4)
        if n%8==0:
            ke=(u*u+v*v)/2
            for i in range(3):
                d=(MX[i]-x)**2+(MY[i]-y)**2
                if d<.36:
                    E=ke+k/2*(x*x+y*y)
                    for j in range(3): E-=1/np.sqrt((MX[j]-x)**2+(MY[j]-y)**2+.09)
                    if E<-2.05: return i     # below every pass (checked against Es)
            if ke+x*x+y*y<1e-5 and k>.371: return 3
    return -1
print("V0 %.4f lowest pass-line energy %.4f"%(V0,Es))
@nb.njit(parallel=True)
def cnt(n,g,k,W):
    np.random.seed(2);p=(2*np.random.random((n,2))-1)*W;o=np.zeros(n,np.int64)
    for i in nb.prange(n): o[i]=win(p[i,0],p[i,1],g,.02,k)
    return o
for k in (.5,.2):
  for g in (.2,.1): print("k",k,"g",g,"share of drops ending: magnets 0-2, centre, unresolved",[round(float(np.mean(cnt(200000,g,k,3.)==j)),4) for j in (0,1,2,3,-1)],flush=True)
@nb.njit(parallel=True)
def split(a,b,y,g,k,m):
    n=len(a);o=np.zeros((n,m+1),np.int8)
    for i in nb.prange(n):
        for j in range(m+1): o[i,j]=win(a[i]+(b[i]-a[i])*j/m,y[i],g,.02,k)
    return o
rng=np.random.default_rng(0)
for g,k in ((.2,.5),(.1,.5),(.2,.2)):
    n=60000;y=rng.uniform(-3,3,n);a=rng.uniform(-3,3,n);b=a+1e-2;out=[];t=time.time()
    for d in range(3,14):
        o=split(a,b,y,g,k,10);i,j=np.nonzero(o[:,1:]!=o[:,:-1]);w=(b-a)/10;P=len(a)
        if d>3: out.append((d,P,round(float(np.log10(len(i)/P)),3)))
        q=rng.permutation(len(i))[:20000];i,j=i[q],j[q];a,b,y=a[i]+w[i]*j,a[i]+w[i]*(j+1),y[i]
    print("g",g,"k",k,"%.0fs"%(time.time()-t),"local cut dimension d (alpha=1-d) at eps=1e-d: (d, parents, dim)",out,flush=True)
