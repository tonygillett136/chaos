import numpy as np
def terrain(N,beta,seed):
    r=np.random.default_rng(seed); k=np.hypot(np.fft.fftfreq(N)[:,None],np.fft.rfftfreq(N)); k[0,0]=1
    z=np.fft.irfft2(np.fft.rfft2(r.standard_normal((N,N)))*k**(-beta/2)*(k<2),s=(N,N)); return (z/z.std())
