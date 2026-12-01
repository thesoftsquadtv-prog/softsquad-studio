# bake/ "stay in tonight. the cookies are almost ready": a warm kitchen at night — the oven's soft fan hum, the kettle's low
# simmer hiss, the wall clock ticking, snow wind muffled through the sash, a tiny rack 'tink' as the cookies settle (6.2 s),
# and a slow original music box over piano (A - F#m - D - E, 5 s each). Rendered 1.5 s past LOOP; tail crossfaded over the head.
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lofi'))
from music import lp, hp, bp, SR, mtof, rhodes
from scipy.io import wavfile
LOOP=20.0; XF=1.5; D=LOOP+XF; n=int(D*SR); t=np.arange(n)/SR; rng=np.random.default_rng(91)
WK=lambda k:2*np.pi*k/LOOP
gust=0.55+0.3*np.sin(WK(1)*t)+0.15*np.sin(WK(3)*t+1)+0.08*np.sin(WK(9)*t)
hush=lp(rng.standard_normal(n),500)*0.03
wind=lp(bp(rng.standard_normal(n),120,600)*0.045*gust**1.7,380)
hum=lp(rng.standard_normal(n),180)*0.022+np.sin(2*np.pi*100*t)*0.002
simmer=bp(rng.standard_normal(n),1800,6000)*0.006*(1+0.35*np.sin(WK(4)*t))
bub=np.zeros(n)
for s0 in rng.uniform(0,D,60):
    a=int(s0*SR);L=min(int(0.03*SR),n-a)
    if L>0: bub[a:a+L]+=np.sin(2*np.pi*rng.uniform(300,700)*np.arange(L)/SR)*np.exp(-np.arange(L)/SR*120)*rng.uniform(0.004,0.01)
tick=np.zeros(n)
for s0 in np.arange(0,D,1.0):
    a=int(s0*SR);L=int(0.012*SR)
    if a+L<n: tick[a:a+L]+=np.sin(2*np.pi*3000*np.arange(L)/SR)*np.exp(-np.arange(L)/SR*500)*0.010
tink=np.zeros(n)
for s0 in (6.2,):
    a=int(s0*SR);L=int(0.5*SR);tt=np.arange(L)/SR;tink[a:a+L]+=(np.sin(2*np.pi*2400*tt)+0.5*np.sin(2*np.pi*3900*tt))*np.exp(-tt*14)*0.012
mus=np.zeros(n)
def put(x,s0):
    i=int(s0*SR)
    if i>=n:return
    j=min(n,i+len(x));mus[i:j]+=x[:j-i]
chords=[[45,52,57,61],[42,49,54,57],[38,45,50,54],[40,47,52,56],[45,52,57,61]]     # A F#m D E (A tail)
for i,ch in enumerate(chords):
    for k,m in enumerate(ch): put(rhodes(m,5.6,0.05 if k else 0.07,rng)*np.minimum(1,np.arange(int(5.6*SR))/SR/0.08),i*5.0+k*0.08)
mel=[(0.5,76),(1.5,73),(2.5,69),(3.5,71),(5.5,73),(6.5,69),(7.5,66),(8.5,69),(10.5,74),(11.5,73),(12.5,71),(13.5,69),
     (15.5,68),(16.5,71),(17.5,76),(18.5,74),(20.5,76),(21.0,73)]
for (s0,m) in mel: put(rhodes(m+12,2.8,0.07,rng)*np.exp(-np.arange(int(2.8*SR))/SR*0.7),s0)
mus=lp(mus,3800)
rev=np.zeros_like(mus)
for dl,g in ((0.051,0.35),(0.093,0.28),(0.147,0.22),(0.213,0.16),(0.31,0.1)): d=int(dl*SR);rev[d:]+=mus[:-d]*g
mus=mus+lp(rev,2500)
mix=hush*0.6+wind+hum+simmer+bub+tick+tink+mus*1.15
N=int(LOOP*SR);Xf=int(XF*SR);out=mix[:N].copy();fade=np.linspace(0,1,Xf)
out[:Xf]=out[:Xf]*fade+mix[N:N+Xf]*(1-fade)
out=out/np.abs(out).max()*0.9
wavfile.write(sys.argv[1],SR,(np.stack([out,np.roll(out,int(0.011*SR))*0.96],1)*32767).astype(np.int16))
print('ok')
