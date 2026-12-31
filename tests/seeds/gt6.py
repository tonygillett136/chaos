# 2D shear layer: does shrinking the perturbation buy time?
import numpy as np, scipy.fft as F, math,sys
N=512;L=2*np.pi;x=np.arange(N)*L/N;k=np.fft.fftfreq(N,1/N);kx=np.fft.rfftfreq(N,1/N)[None,:];ky=k[:,None];k2=kx**2+ky**2;ik2=np.where(k2>0,1/np.maximum(k2,1),0);de=(np.abs(kx)<N/3)&(np.abs(ky)<N/3)
def run(delta,eps,seeds,T,nu):
    Y=x[:,None];w=np.repeat(( -1/np.cosh((Y-L/4)/delta)**2/delta+1/np.cosh((Y-3*L/4)/delta)**2/delta),N,1)
    W=[]
    for s in seeds:
        r=np.random.default_rng(s);n=F.irfft2(F.rfft2(r.normal(size=(N,N)))*(k2<(N/8)**2),s=(N,N));n/=n.std();W.append(F.rfft2(w+eps/delta*n))
    W=np.array(W);W[:,0,0]=0;h=.4*L/N;E=np.exp(-nu*k2*h/2)
    def R(W):
        q=F.irfft2(np.concatenate([1j*ky*W*ik2,-1j*kx*W*ik2,1j*kx*W,1j*ky*W]),s=(N,N),workers=4);m=len(seeds);return -F.rfft2(q[:m]*q[2*m:3*m]+q[m:2*m]*q[3*m:],workers=4)*de
    t=0;out=[]
    while t<T:
        k1=R(W);k2_=R(E*(W+h/2*k1));k3=R(E*W+h/2*k2_);k4=R(E*E*W+h*E*k3);W=E*E*W+h/6*(E*E*k1+2*E*(k2_+k3)+k4);t+=h
        d=W[0]-W[1];e=np.sqrt(np.sum(np.abs(d)**2*ik2*np.where(kx>0,2,1)))/N**2;out.append((t,e))
        if e>.1:break
    return out
for delta in(.2,.1,.05):
    for eps in(1e-2,1e-4,1e-6):
        o=run(delta,eps,(1,2),60,2e-4);print('delta',delta,'eps',eps,'t(RMS du>0.1)=',round(o[-1][0],2) if o[-1][1]>.1 else 'not reached',flush=True)
