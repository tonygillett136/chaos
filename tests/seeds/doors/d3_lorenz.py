# Lorenz vs Rossler successive maxima: thickness, tip shape, slopes; and forecast-time spread
import numpy as np, numba as nb
@nb.njit
def f(s,p,k):
    x,y,z=s
    if k==0: return np.array((10*(y-x),x*(p-z)-y,x*y-8/3*z))
    return np.array((-y-z,x+.2*y,.2+z*(x-p)))
@nb.njit
def rk(s,p,k,h):
    a=f(s,p,k);b=f(s+h/2*a,p,k);c=f(s+h/2*b,p,k);d=f(s+h*c,p,k); return s+h/6*(a+2*b+2*c+d)
@nb.njit
def maxima(p,k,n,h):
    i=2 if k==0 else 0
    s=np.array((1.,1.,20.)) if k==0 else np.array((1.,1.,0.))
    for _ in range(int(300/h)): s=rk(s,p,k,h)
    out=np.empty(n);m=0; da=f(s,p,k)[i]
    while m<n:
        t=rk(s,p,k,h); db=f(t,p,k)[i]
        if da>0 and db<=0:   # Hermite cubic max
            lo,hi=0.,1.
            for _ in range(50):
                u=(lo+hi)/2
                q=rk(s,p,k,h*u)
                if f(q,p,k)[i]>0: lo=u
                else: hi=u
            out[m]=rk(s,p,k,h*lo)[i]; m+=1
        s=t; da=db
    return out
for nm,p,k,h in (("Lorenz rho=28",28.,0,.005),("Rossler c=5.7",5.7,1,.01)):
    m=maxima(p,k,60000,h); x,y=m[:-1],m[1:]; R=np.ptp(x)
    o=np.argsort(x); xs,ys=x[o],y[o]
    # thickness: residual from local linear fit in windows of 60 pts, away from tip
    tip=xs[np.argmax(ys)]; th=[]
    for i in range(0,len(xs)-60,60):
        a,b=xs[i:i+60],ys[i:i+60]
        if abs(a.mean()-tip)<.03*R: continue
        th.append(np.ptp(b-np.polyval(np.polyfit(a-a.mean(),b,2),a-a.mean())))
    # local slopes
    sl=[];
    for i in range(0,len(xs)-200,200): sl.append(abs(np.polyfit(xs[i:i+200]-xs[i],ys[i:i+200],1)[0]))
    print(nm,"range %.3f..%.3f tip %.3f thickness/range median %.1e max %.1e; min|slope| %.3f"%(xs[0],xs[-1],tip,np.median(th)/R,max(th)/R,min(sl)))
    top=ys.max()
    for sgn in (-1,1):
        u=sgn*(xs-tip); q=(u>.004*R)&(u<.08*R)
        if q.sum()>50: 
            # fit exponent, optimising top
            best=min(((np.polyfit(np.log(u[q]),np.log(T-ys[q]),1,full=True)[1][0],T) for T in top+R*np.linspace(1e-4,.05,300)))
            print("   side",sgn,"tip exponent %.2f"%np.polyfit(np.log(u[q]),np.log(best[1]-ys[q]),1)[0])
# Rossler period doubling: number of distinct maxima vs c
for c in (2.5,3.5,4.0,4.15,4.2,4.23,5.0,5.7):
    m=maxima(c,1,600,.01)[-128:]; print("Rossler c",c,"distinct maxima",len(np.unique(np.round(m,3))))
for c in (24.5,26,28,30,35,45): 
    m=maxima(float(c),0,3000,.005)[-1000:]; print("Lorenz rho",c,"distinct",len(np.unique(np.round(m,3))))
@nb.njit(parallel=True)
def horizon(d0,n):
    out=np.empty(n)
    for j in nb.prange(n):
        s=np.array((1.+.001*j,1.,20.))
        for _ in range(8000): s=rk(s,28.,0,.005)
        q=s+np.array((d0,0.,0.)); t=0.
        while np.sqrt(((s-q)**2).sum())<10: s=rk(s,28.,0,.005); q=rk(q,28.,0,.005); t+=.005
        out[j]=t
    return out
for d in (1e-3,1e-6):
    t=horizon(d,2000); print("Lorenz horizon d0",d,"to 10: clock ln(10/d0)/.9056=%.1f; 5/50/95%% = %s"%(np.log(10/d)/.9056,np.round(np.percentile(t,[5,50,95]),1)))
