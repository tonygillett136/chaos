# look test: critical points, PASS/caught, map vs live bob, bed colour as drawn, nudge
import numpy as np, numba as nb
from scipy.optimize import root
S3=np.sqrt(3)/2; M=np.array([[0,1],[-.8660254,-.5],[.8660254,-.5]]); k,h2,g=.5,.0625,.2; N=3072;H=5.;GR=.0055
def V(x,y): return k/2*(x*x+y*y)-sum(((x-a)**2+(y-b)**2+h2)**-.5 for a,b in M)
def G(p): 
    x,y=p; q=[((x-a)**2+(y-b)**2+h2)**-1.5 for a,b in M]; return [k*x+sum((x-M[i][0])*q[i] for i in range(3)),k*y+sum((y-M[i][1])*q[i] for i in range(3))]
pts={}
for x in np.linspace(-3,3,61):
    for y in np.linspace(-3,3,61):
        r=root(G,(x,y),tol=1e-13)
        if r.success and np.hypot(*G(r.x))<1e-10: pts[tuple(np.round(r.x,5)+0.)]=1
e=1e-4
print("equilibria (x,y,V,type):")
for x,y in sorted(pts):
    J=np.array([(np.array(G((x+e,y)))-G((x-e,y)))/2/e,(np.array(G((x,y+e)))-G((x,y-e)))/2/e]); w=np.linalg.eigvalsh((J+J.T)/2); print("  ",x,y,"%.5f"%V(x,y),"REST" if w[0]>0 else "pass" if w[1]>0 else "peak")
# PASS exactly as look.js
lo=-1e9;a,b=M[0],M[1];L=np.hypot(*(b-a))
for i in range(201):
    x,y=a+(b-a)*i/200; c=np.arange(-60,61)/60; lo=max(lo,min(V(x-(b[1]-a[1])/L*c,y+(b[0]-a[0])/L*c)))
PASS=lo; print("PASS constant %.5f; caught threshold %.5f"%(PASS,PASS-.01))
def mk(ft):
    m=M.astype(ft); K=ft(k);g_=ft(g);H2=ft(h2);one=ft(1);hf=ft(.5);tw=ft(2);sx=ft(6)
    @nb.njit
    def acc(x,y,u,v):
        a=-K*x-g_*u;b=-K*y-g_*v
        for i in range(3):
            p=m[i,0]-x;q=m[i,1]-y;r=p*p+q*q+H2;r=one/(r*np.sqrt(r));a+=p*r;b+=q*r
        return a,b
    @nb.njit
    def step(x,y,u,v,h):
        a1,b1=acc(x,y,u,v);u2=u+hf*h*a1;v2=v+hf*h*b1;a2,b2=acc(x+hf*h*u,y+hf*h*v,u2,v2)
        u3=u+hf*h*a2;v3=v+hf*h*b2;a3,b3=acc(x+hf*h*u2,y+hf*h*v2,u3,v3);u4=u+h*a3;v4=v+h*b3;a4,b4=acc(x+h*u3,y+h*v3,u4,v4)
        s=h/sx
        return x+s*(u+tw*u2+tw*u3+u4),y+s*(v+tw*v2+tw*v3+v4),u+s*(a1+tw*a2+tw*a3+a4),v+s*(b1+tw*b2+tw*b3+b4)
    @nb.njit
    def run(x,y,h,n):
        x=ft(x);y=ft(y);h=ft(h);u=ft(0);v=ft(0)
        for _ in range(n): x,y,u,v=step(x,y,u,v,h)
        return x,y,u,v
    return step,run
step,run=mk(np.float64); _,run32=mk(np.float32)
@nb.njit
def own(x,y): return 0 if y>=.2 else (1 if x<0 else 2)
@nb.njit
def near(x,y):
    b=0;d=1e9
    for i in range(3):
        q=(x-M[i,0])**2+(y-M[i,1])**2
        if q<d: d=q;b=i
    return b
@nb.njit
def Vn(x,y):
    e=k/2*(x*x+y*y)
    for i in range(3): e-=1/np.sqrt((x-M[i,0])**2+(y-M[i,1])**2+h2)
    return e
@nb.njit
def live(x,y,h,T=80.):   # look.js bob: magnet and time at caught(); then true end
    u=v=0.;c=-1;tc=0.
    for n in range(int(T/h)):
        x,y,u,v=step(x,y,u,v,h)
        if c<0 and (u*u+v*v)/2+Vn(x,y)<PASS-.01: c=near(x,y);tc=(n+1)*h
    return c,tc,near(x,y),np.sqrt(u*u+v*v)
@nb.njit(parallel=True)
def A(P):
    n=len(P);o=np.zeros((n,8))
    for i in nb.prange(n):
        x,y=P[i]; c,t,e,s=live(x,y,1.55/240); 
        gx=(np.floor((x+H)/(2*H)*N)+.5)/N*2*H-H; gy=(np.floor((y+H)/(2*H)*N)+.5)/N*2*H-H
        q=run32(gx,gy,.04,700); z=run32(x,y,.04,700); w=run(x,y,.0025,16000)
        o[i]=np.array((float(c),t,float(e),s,float(own(q[0],q[1])),float(own(z[0],z[1])),float(own(w[0],w[1])),np.sqrt((q[0]-M[own(q[0],q[1]),0])**2+(q[1]-M[own(q[0],q[1]),1])**2)),dtype=np.float64)
    return o
rng=np.random.default_rng(1); n=60000; r=np.sqrt(rng.random(n))*4; th=rng.random(n)*2*np.pi; P=np.c_[r*np.cos(th),r*np.sin(th)]
o=A(P); print("n",n,"starts r<4. never caught by T=80:",(o[:,0]<0).sum(),"| caught magnet != final magnet:",((o[:,0]!=o[:,2])&(o[:,0]>=0)).sum(),"| max final speed %.1e"%o[:,3].max())
print("time at caught, units: median %.1f 95%% %.1f max %.1f ; share caught after the map's T=28: %.5f"%(np.median(o[:,1]),np.percentile(o[:,1],95),o[:,1].max(),(o[:,1]>28).mean()))
print("live bob vs map colour at its texel %.4f ; vs f32 map from the exact start %.4f ; live bob vs converged f64 (h .0025) %.4f ; texel vs converged %.4f"%((o[:,2]!=o[:,4]).mean(),(o[:,2]!=o[:,5]).mean(),(o[:,2]!=o[:,6]).mean(),(o[:,4]!=o[:,6]).mean()))
print("map end point farther than .3 from its magnet:",(o[:,7]>.3).sum(),"max",o[:,7].max())
print("starts at the three magnets end at",[int(own(*run(a,b,.01,3000)[:2])) for a,b in M])
@nb.njit(parallel=True)
def nud(P,d,h):
    k_=0
    for i in nb.prange(len(P)):
        x,y,t=P[i]; a=run(x,y,h,int(40/h)); b=run(x+d*np.cos(t),y+d*np.sin(t),h,int(40/h)); k_+=own(a[0],a[1])!=own(b[0],b[1])
    return k_/len(P)
# window seen by camera: 720 css px high; distance 4.15, focal 2.25
px=np.hypot(2.45,3.41)/(360*2.25); print("world size of 1 css px at centre, 720 high: %.4f; 1440 high: %.4f"%(px,px/2))
for R in (2.,3.):
    n=40000;r=np.sqrt(rng.random(n))*R;t=rng.random(n)*6.2831853;Q=np.c_[r*np.cos(t),r*np.sin(t),rng.random(n)*6.2831853]
    for nm,d in (("3 css px @720",3*px),("3 css px @1080",2*px),("3 px @1440",1.5*px),("one grain .0055",GR)): f=nud(Q,d,.02); print("  starts r<%g nudge %s = %.4f: ending changes %.3f +- %.3f"%(R,nm,d,f,(f*(1-f)/n)**.5))
