# does the shaken magnet bob stay chaotic, or fall into a periodic state?
import numpy as np, numba as nb
from alpha import MX,MY,K,H
@nb.njit(parallel=True)
def surv(A,w,g,nst,T,N,Kp):
    out=np.empty(nst)
    for q in nb.prange(nst):
        np.random.seed(q); s=np.zeros(8); s[0]=np.random.random()*2-1;s[1]=np.random.random()*2-1;s[4]=1.; h=2*np.pi/w/N
        def f(t,s):
            x,y,u,v,a,b,c,d=s; ax=-Kp*(x-A*np.cos(w*t))-g*u; ay=-Kp*y-g*v; bx=-Kp*a-g*c; by=-Kp*b-g*d
            for m in range(3):
                p=MX[m]-x;r=MY[m]-y;R=p*p+r*r+H*H;r3=R**-1.5;e=3*(p*a+r*b)*R**-2.5
                ax+=p*r3;ay+=r*r3;bx+=-a*r3+p*e;by+=-b*r3+r*e
            return np.array((u,v,ax,ay,c,d,bx,by))
        S=0.;out[q]=T
        for n in range(T):
            for k in range(N):
                t=k*h;a=f(t,s);b=f(t+h/2,s+h/2*a);c=f(t+h/2,s+h/2*b);d=f(t+h,s+h*c);s=s+h/6*(a+2*b+2*c+d)
            r=np.sqrt((s[4:]**2).sum());s[4:]/=r;S+=np.log(r)
            if n%500==499:
                if S<0: out[q]=n+1-500;break
                S=0.
    return out
for w,A in ((3.,6.),(3.,8.),(2.5,6.),(2.5,8.),(2.,8.)):
    o=surv(A,w,.2,40,12000,300,K); print("magnet bob hook w",w,"A",A,"40 starts: still chaotic after 1000/4000/12000 periods",[int((o>=t).sum()) for t in (1000,4000,12000)],flush=True)
