import numpy as np, numba as nb
@nb.njit
def lle(kind,A,w,g,th0,T0,T1,N=400):
    P=2*np.pi/w; h=P/N; s=np.array((th0,0.,1.,0.)); S=0.
    def f(t,s):
        th,v,a,b=s; c=np.cos(w*t)
        if kind==0:   # vertical pivot: th''+g th'+(1+A cos wt) sin th=0
            return np.array((v,-g*v-(1+A*c)*np.sin(th),b,-g*b-(1+A*c)*np.cos(th)*a))
        return np.array((v,-g*v-np.sin(th)+A*c*np.cos(th),b,-g*b-(np.cos(th)+A*c*np.sin(th))*a))
    th=[]
    for n in range(T0+T1):
        for k in range(N):
            t=(n*N+k)*h; a=f(t,s);b=f(t+h/2,s+h/2*a);c=f(t+h/2,s+h/2*b);d=f(t+h,s+h*c); s=s+h/6*(a+2*b+2*c+d)
        s[0]=(s[0]+np.pi)%(2*np.pi)-np.pi
        r=np.sqrt(s[2]**2+s[3]**2); s[2]/=r;s[3]/=r
        if n>=T0: S+=np.log(r); th.append((s[0],s[1]))
    return S/(T1*P),np.array(th)
@nb.njit(parallel=True)
def scan(kind,As,w,g):
    o=np.empty(len(As))
    for i in nb.prange(len(As)): o[i]=lle(kind,As[i],w,g,1.,300,600,200)[0]
    return o
if __name__=="__main__":
  for kind,nm in ((0,"vertical"),(1,"horizontal")):
      for w in (2/3,1.,2.):
          As=np.arange(.2,4.01,.1); o=scan(kind,As,w,.2); print(nm,"g=.2 w=%.3f"%w,"chaotic A:",[(round(a,1),round(x,3)) for a,x in zip(As,o) if x>.03])
