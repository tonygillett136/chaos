# magnet pendulum uncertainty exponent, scale by scale
import numpy as np, numba as nb, sys, time
K,G,H=.5,.2,.3
MX=np.array([1.5*np.cos(2*np.pi*i/3+np.pi/2) for i in range(3)]);MY=np.array([1.5*np.sin(2*np.pi*i/3+np.pi/2) for i in range(3)])
def mk(ft):
    mx=MX.astype(ft);my=MY.astype(ft); k=ft(K);h2=ft(H*H);half=ft(.5);six=ft(1/6);two=ft(2);one=ft(1)
    @nb.njit(fastmath=False)
    def acc(x,y,u,v,g):
        a=-k*x-g*u;b=-k*y-g*v
        for i in range(3):
            p=mx[i]-x;q=my[i]-y;r=one/np.sqrt(p*p+q*q+h2);r=r*r*r;a+=p*r;b+=q*r
        return a,b
    def V(x,y): return K/2*(x*x+y*y)-sum(1/np.sqrt((MX[i]-x)**2+(MY[i]-y)**2+H*H) for i in range(3))
    # saddle energy between magnets
    from scipy.optimize import minimize_scalar
    dirn=(MX[0]+MX[1]),(MY[0]+MY[1]); n=np.hypot(*dirn)
    ss=np.linspace(0,1.5,3001); vs=V(ss*dirn[0]/n,ss*dirn[1]/n); Es=min(vs.min(),V(0,0))
    Es=ft(Es-1e-4)
    @nb.njit
    def win(x,y,g,dt):
        x=ft(x);y=ft(y);g=ft(g);dt=ft(dt);u=ft(0);v=ft(0)
        for n in range(200000):
            a1,b1=acc(x,y,u,v,g);h=dt*half
            u2=u+h*a1;v2=v+h*b1;a2,b2=acc(x+h*u,y+h*v,u2,v2,g)
            u3=u+h*a2;v3=v+h*b2;a3,b3=acc(x+h*u2,y+h*v2,u3,v3,g)
            u4=u+dt*a3;v4=v+dt*b3;a4,b4=acc(x+dt*u3,y+dt*v3,u4,v4,g)
            x+=dt*six*(u+two*(u2+u3)+u4);y+=dt*six*(v+two*(v2+v3)+v4)
            u+=dt*six*(a1+two*(a2+a3)+a4);v+=dt*six*(b1+two*(b2+b3)+b4)
            if n%8==0:
                e=half*(u*u+v*v)+half*k*(x*x+y*y);best=0;bd=ft(1e9)
                for i in range(3):
                    p=mx[i]-x;q=my[i]-y;d=p*p+q*q;e-=one/np.sqrt(d+h2)
                    if d<bd: bd=d;best=i
                if e<Es: return best
        return -1
    return win,V,float(Es)
win,V,Es=mk(np.float64)
@nb.njit(parallel=True)
def run(n,eps,seed,g,dt,W):
    bad=np.zeros((nb.get_num_threads()*0+n,len(eps)),np.int8)
    xs=np.empty((n,3)); np.random.seed(seed)
    for i in range(n): xs[i,0]=(2*np.random.random()-1)*W;xs[i,1]=(2*np.random.random()-1)*W;xs[i,2]=np.random.random()*6.283185307
    for i in nb.prange(n):
        w=win(xs[i,0],xs[i,1],g,dt)
        for j in range(len(eps)):
            bad[i,j]= win(xs[i,0]+eps[j]*np.cos(xs[i,2]),xs[i,1]+eps[j]*np.sin(xs[i,2]),g,dt)!=w
    return bad
if __name__=="__main__":
    print("saddle energy",Es)
    eps=10.**-np.arange(1,8); run(100,eps,0,G,.02,3.)
    for g,n in ((.2,int(sys.argv[1])),(.1,int(sys.argv[1])//4),(.4,int(sys.argv[1])//4)):
        t=time.time(); b=run(n,eps,5,g,.02,3.).astype(float); f=b.mean(0)
        B=np.array([b[np.random.default_rng(k).integers(0,n,n)].mean(0) for k in range(60)])
        ls=np.log10(f[:-1]/np.maximum(f[1:],1e-12)); se=np.log10(B[:,:-1]/np.maximum(B[:,1:],1e-12)).std(0)
        gl=np.array([np.polyfit(np.log10(eps[:4]),np.log10(q[:4]),1)[0] for q in B])
        print("g=%.1f n=%d %.0fs f="%(g,n,time.time()-t),["%.2e"%x for x in f]); print("   local alpha per decade",["%.3f+-%.3f"%z for z in zip(ls,se)]," fit 1e-1..1e-4 %.3f+-%.3f"%(gl.mean(),gl.std()),"wrong-guess ratio per decade",np.round(f[:-1]/f[1:],2))
