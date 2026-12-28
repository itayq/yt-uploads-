"""python audio.py <videoDir> <workDir>: voice.wav + music + sfx -> workDir/mix.wav (48 kHz stereo)"""
import sys,json,numpy as np,soundfile as sf
vd,wd=sys.argv[1:3];V=json.load(open(vd+'/video.json'));TL=json.load(open(wd+'/tl.json'));SR=48000
N=int(TL['dur']*SR);v,s0=sf.read(wd+'/voice.wav',dtype='float32')
v=np.interp(np.arange(N)/SR,np.arange(len(v))/s0,v,right=0).astype('float32');v*=.89/np.abs(v).max()
rng=np.random.default_rng(1);T=lambda d:np.arange(int(d*SR))/SR
def noise(d,a,b):
    n=rng.standard_normal(int(d*SR));F=np.fft.rfft(n);f=np.fft.rfftfreq(len(n),1/SR);F[(f<a)|(f>b)]=0;n=np.fft.irfft(F,len(n));return n/np.abs(n).max()
def pop():t=T(.12);return np.sin(2*np.pi*(420*t+2600*t*t))*np.exp(-t*32)*.5
def whoosh():t=T(.45);return noise(.45,400,5000)*np.sin(np.pi*t/.45)**2*.35
def thud():t=T(.5);return np.sin(2*np.pi*(95*t-60*t*t))*np.exp(-t*9)*.8
def ding():t=T(1.2);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*(4+i))for i,f in enumerate([1046,1568,2093]))*.2
def creak():t=T(.9);f=130+90*t+18*np.sin(2*np.pi*7*t);p=np.cumsum(f)/SR;return ((p%1)**6)*np.sin(np.pi*t/.9)*noise(.9,300,3000)*.9
S=dict(pop=pop,whoosh=whoosh,thud=thud,ding=ding,creak=creak)
fx=np.zeros(N+2*SR)
def add(b,a,t):i=max(0,int(t*SR));a=a[:len(b)-i];b[i:i+len(a)]+=a
for k,l,o in V['sfx']:add(fx,S[k](),TL['lines'][l]['t0']+o)
for L in TL['lines'][1:]:add(fx,whoosh()*.45,L['t0']-.25)
# music: marimba plucks over a soft bass, 112 bpm
b=60/112;mu=np.zeros(N+2*SR);ch=[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,59,62,67]]
pl=lambda m,d,g:(lambda t,f:(np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*4*f*t)*np.exp(-t*20))*np.exp(-t*d)*g)(T(.6),440*2**((m-69)/12))
for i in range(int(TL['dur']/b*2)+1):
    c=ch[(i//8)%4];add(mu,pl(c[1+[0,2,1,2,0,2,1,0][i%8]]+12,9,.3),i*b/2)
    if i%4==0:add(mu,pl(c[0],5,.6),i*b/2)
    if i%4==2:add(mu,noise(.05,5000,12000)*np.exp(-T(.05)*70)*.12,i*b/2)
env=np.convolve(np.abs(v[::480]),np.ones(25)/25,'same');duck=1-.55*np.clip(np.interp(np.arange(N),np.arange(len(env))*480,env)*8,0,1)
fade=np.clip((N-np.arange(N))/(.8*SR),0,1);mix=v+fx[:N]*.5+mu[:N]*.26*duck*fade
mix=np.tanh(mix*.9);sf.write(wd+'/mix.wav',np.stack([mix,mix],1),SR)
