# xmasfarm: "everyone made it home. let it storm": heavy rain on the roof + wet yard, gusts on the picture's gust() curve, thunder
# ~1.1 s after each flash (0.39 / 12.24 s), the barn lantern creaking at its swing peaks, gutter drips, a muffled full house behind
# the glass (murmur, a laugh, a clink), a log fire, and an original piano lullaby (D - Bm - G - A) with music-box doubling + sleigh
# bells. Rendered 1.5 s past LOOP; the tail is crossfaded over the head so it loops seamlessly.
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lofi'))
from music import lp, hp, bp, SR, mtof, rhodes
from scipy.io import wavfile
LOOP=20.0; XF=1.5; D=LOOP+XF; n=int(D*SR); t=np.arange(n)/SR; rng=np.random.default_rng(214)
WK=lambda k:2*np.pi*k/LOOP
gust=0.55+0.3*np.sin(WK(1)*t)+0.15*np.sin(WK(3)*t+1)+0.08*np.sin(WK(9)*t)
rain=bp(rng.standard_normal(n),800,7500)*0.055*(0.85+0.2*gust)+lp(rng.standard_normal(n),450)*0.05
drops=np.zeros(n); idx=rng.integers(0,n,int(D*150)); drops[idx]=rng.uniform(0.2,1,len(idx)); rain+=bp(drops,1500,7000)*0.13
roof=np.zeros(n); idx=rng.integers(0,n,int(D*70)); roof[idx]=rng.uniform(0.3,1,len(idx)); roof=lp(bp(roof,150,1200),900)*0.4   # porch tin roof
wind=bp(rng.standard_normal(n),150,800)*0.12*gust**1.7+bp(rng.standard_normal(n),700,1900)*0.02*np.maximum(0,gust-0.5)**1.5*3
drip=np.zeros(n)
for s0 in rng.uniform(0,D,int(D*3)):
    a=int(s0*SR);L=min(int(0.08*SR),n-a)
    if L<=0:continue
    tt=np.arange(L)/SR;f=rng.uniform(900,1700);drip[a:a+L]+=0.05*np.sin(2*np.pi*f*tt*(1+tt*4))*np.exp(-tt*60)
thunder=np.zeros(n)
def roll(s0,amp,crack):
    a=int(s0*SR);L=min(int(6.5*SR),n-a)
    if L<=0:return
    tt=np.arange(L)/SR;env=(1-np.exp(-tt*10))*np.exp(-tt*0.7)*(1+0.5*np.sin(tt*4.7)*np.exp(-tt*0.4))
    thunder[a:a+L]+=amp*lp(rng.standard_normal(L),150)*env*2.4+amp*crack*bp(rng.standard_normal(L),250,1800)*np.exp(-tt*5)
for s0,a,c in ((1.5,0.55,0.45),(13.35,0.45,0.2),(21.5,0.55,0.45)): roll(s0,a,c)
# lantern creak at the swing extremes (sin(WK(5)t) peaks, louder when the gust is up)
creak=np.zeros(n)
for k in range(12):
    s0=1.0+2.0*k-0.2
    a=int(s0*SR);L=min(int(0.4*SR),n-a)
    if L<=0:continue
    g=0.55+0.3*np.sin(WK(1)*s0)+0.15*np.sin(WK(3)*s0+1)
    tt=np.arange(L)/SR;f=400+60*np.sin(tt*10);creak[a:a+L]+=0.006*g**2*np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*tt/0.4)
creak=bp(creak,350,2600)
mur=np.zeros(n)
for k in range(4):
    syl=np.clip(np.sin(2*np.pi*rng.uniform(3,5)*t+rng.uniform(0,6))+np.sin(2*np.pi*rng.uniform(0.2,0.5)*t+rng.uniform(0,6))*0.8,0,None)
    mur+=bp(rng.standard_normal(n),rng.uniform(250,450),rng.uniform(900,1400))*syl*0.016
mur=lp(mur,700)
for s0 in (4.2,16.8):
    a=int(s0*SR);L=int(1.0*SR);tt=np.arange(L)/SR;env=np.clip(np.sin(2*np.pi*5.5*tt),0,None)*np.exp(-tt*2.2)
    mur[a:a+L]+=lp(bp(rng.standard_normal(L),300,1200)*env*0.04,800)
clink=np.zeros(n)
for s0 in list(rng.uniform(0,D,6))+[9.5]:
    a=int(s0*SR);L=min(int(0.25*SR),n-a);tt=np.arange(L)/SR;clink[a:a+L]+=0.01*np.sin(2*np.pi*rng.uniform(2400,3600)*tt)*np.exp(-tt*22)
clink=lp(clink,3000)
fire=np.zeros(n); idx=rng.integers(0,n,int(D*12)); fire[idx]=rng.uniform(0.2,1,len(idx)); fire=lp(bp(fire,600,4000),2000)*0.04
mus=np.zeros(n)
def put(x,s0):
    i=int(s0*SR)
    if i>=n:return
    j=min(n,i+len(x));mus[i:j]+=x[:j-i]
chords=[[38,50,54,57],[35,47,50,54],[43,55,59,62],[45,57,61,64],[38,50,54,57]]
for i,ch in enumerate(chords):
    for k,m in enumerate(ch): put(rhodes(m,5.6,0.05 if k else 0.07,rng)*np.minimum(1,np.arange(int(5.6*SR))/SR/0.08),i*5.0+k*0.09)
mel=[(0.7,69),(1.7,71),(2.8,74),(4.0,78),(5.7,76),(6.7,74),(7.8,71),(9.0,66),(10.7,71),(11.7,74),(12.8,79),(14.0,76),
     (15.7,73),(16.7,76),(17.8,73),(19.0,69),(20.7,69),(21.2,71)]
for (s0,m) in mel: put(rhodes(m+12,2.8,0.065,rng)*np.exp(-np.arange(int(2.8*SR))/SR*0.7),s0)
mus=lp(mus,3800)
rev=np.zeros_like(mus)
for dl,g in ((0.051,0.35),(0.093,0.28),(0.147,0.22),(0.213,0.16),(0.31,0.1)): d=int(dl*SR);rev[d:]+=mus[:-d]*g
mus=mus+lp(rev,2500)
for s0 in (0.0,5.0,10.0,15.0,20.0):
    L=int(1.6*SR);tt=np.arange(L)/SR;env=np.sin(np.pi*np.clip(tt/1.6,0,1))**2
    put(sum(np.sin(2*np.pi*f*tt)*np.exp(-((tt*9)%1)*6) for f in (2900,3650,4400))*env*0.011,s0+0.2)
for (s0,m) in mel:
    L=int(1.4*SR);tt=np.arange(L)/SR;put((np.sin(2*np.pi*mtof(m+24)*tt)+0.3*np.sin(2*np.pi*mtof(m+24)*2.01*tt))*np.exp(-tt*4)*0.022,s0+0.01)
mix=rain*0.95+roof+wind+drip+thunder+creak+mur*0.8+clink+fire+mus*1.1
N=int(LOOP*SR);Xf=int(XF*SR);out=mix[:N].copy();fade=np.linspace(0,1,Xf)
out[:Xf]=out[:Xf]*fade+mix[N:N+Xf]*(1-fade)
out=out/np.abs(out).max()*0.9
wavfile.write(sys.argv[1],SR,(np.stack([out,np.roll(out,int(0.011*SR))*0.96],1)*32767).astype(np.int16))
print('ok')
