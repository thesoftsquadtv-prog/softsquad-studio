# relight: 18 s (no loop) — thunder after 0.45 s + 15.2 s flashes, electric fizz + clunk when the lamp dies (0.55 s), music drops out, door latch+creak 2.0 s, wet footsteps 2.9–6.5 s, tower door 6.55 s + slam 7.6 s, footsteps on iron stairs 7.8–10.4 s, match strike 10.5 s, lamp hum + music back 11.6 s, door shut 3.2 s.
# "the light stays on": steady rain, wind gusting with the same gust() curve the picture uses (grass, smoke, lamp),
# the sea surging against the cliff with three big sets that land with the spray (3.0, 9.6, 15.4 s), thunder rolling in
# ~1.1 s after each flash (0.45 and 12.3 s), the lamp-post lantern creaking on its bracket, and a slow, warm music-box
# lightxmas: G -> Em -> C -> D -> G music box + soft sleigh-bell shimmer every 2 s (was the lighthouse's A minor lullaby, 4 s each) so the storm feels safe. Rendered 1.5 s past LOOP; the tail is
# crossfaded over the head so the audio loops seamlessly.
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lofi'))
from music import lp, hp, bp, SR
from scipy.io import wavfile
LOOP=20.0; XF=1.5; D=18.0; n=int(D*SR); t=np.arange(n)/SR; rng=np.random.default_rng(47)
WK=lambda k:2*np.pi*k/LOOP
gust=0.55+0.3*np.sin(WK(1)*t)+0.15*np.sin(WK(3)*t+1)+0.08*np.sin(WK(9)*t)
rain=bp(rng.standard_normal(n),900,7000)*0.05+lp(rng.standard_normal(n),500)*0.04
drops=np.zeros(n); idx=rng.integers(0,n,int(D*90)); drops[idx]=rng.uniform(0.2,1,len(idx)); rain+=bp(drops,2000,8000)*0.12
wind=bp(rng.standard_normal(n),180,900)*0.11*gust**1.6+bp(rng.standard_normal(n),900,2400)*0.015*gust**2
# open sea: low wash rising and falling
sea=lp(rng.standard_normal(n),300)*0.09*(0.6+0.4*np.sin(WK(4)*t)**2)
def surge(s0,amp):
    a=int(s0*SR);L=min(int(3.2*SR),n-a)
    if L<=0:return
    tt=np.arange(L)/SR;env=np.where(tt<0.25,tt/0.25,np.exp(-(tt-0.25)*1.6))
    sea[a:a+L]+=amp*(lp(rng.standard_normal(L),900)*0.5+bp(rng.standard_normal(L),900,5000)*0.25)*env
    sea[a:a+L]+=amp*0.6*np.sin(2*np.pi*48*tt)*np.exp(-tt*6)
for s0 in (3.0,9.6,15.4,23.0): surge(s0-0.08,0.55)
# thunder: a crack then a long low roll, lowpassed (far out at sea)
thunder=np.zeros(n)
def roll(s0,amp):
    a=int(s0*SR);L=min(int(6*SR),n-a)
    if L<=0:return
    tt=np.arange(L)/SR;env=(1-np.exp(-tt*8))*np.exp(-tt*0.75)*(1+0.5*np.sin(tt*5.3)*np.exp(-tt*0.4))
    thunder[a:a+L]+=amp*lp(rng.standard_normal(L),160)*env*2.2+amp*0.25*bp(rng.standard_normal(L),200,900)*np.exp(-tt*4)
for s0,a in ((1.55,0.55),(16.3,0.36)): roll(s0,a)
# lantern creak on the bracket at the gust peaks
creak=np.zeros(n)
for s0 in (4.2,14.1,24.2):
    a=int(s0*SR);L=min(int(0.5*SR),n-a)
    if L<=0:continue
    tt=np.arange(L)/SR;f=320+60*np.sin(tt*9);creak[a:a+L]+=0.012*np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*tt/0.5)
creak=bp(creak,300,2500)
def mtof(m): return 440*2**((m-69)/12)
mus=np.zeros(n)
chords=[[43,50,55,59],[40,47,52,55],[48,52,55,60],[50,54,57,62],[43,50,55,59],[43,50,55,59]]   # G Em C D G (+ G tail = head)
for i,ch in enumerate(chords):
    st=int(i*4.0*SR);L=min(int(4.6*SR),n-st)
    if L<=0:break
    tt=np.arange(L)/SR;env=np.minimum(1,tt/1.3)*np.minimum(1,(4.6-tt)/1.3)
    for m in ch: mus[st:st+L]+=0.013*env*(np.sin(2*np.pi*mtof(m)*tt)+0.3*np.sin(2*np.pi*mtof(m)*1.003*tt))
mel=[(0,74),(1,71),(2,67),(3,71),(4,71),(5.5,67),(6,64),(7,67),(8,72),(9,76),(10,72),(11,67),(12,74),(13,69),(14,66),(15,69),(16,74),(17.5,71),(20,74),(21,71)]
for (b,m) in mel:
    st=int((0.25+b)*SR);L=min(int(2.6*SR),n-st)
    if L<=0:continue
    tt=np.arange(L)/SR;f=mtof(m+12)
    mus[st:st+L]+=0.04*np.exp(-tt*2.2)*(np.sin(2*np.pi*f*tt)+0.25*np.sin(2*np.pi*f*2.0*tt)+0.08*np.sin(2*np.pi*f*4.07*tt))
mus=lp(mus,4200)
bells=np.zeros(n);rb=np.random.default_rng(5)
for k in range(11):
    for j in range(5):
        st=int((k*2.0+j*0.07+0.1)*SR);L=min(int(0.5*SR),n-st)
        if L<=0:continue
        tt=np.arange(L)/SR;bells[st:st+L]+=rb.standard_normal(L)*np.exp(-tt*14)*0.5
mus+=bp(bells,5500,11000)*0.02
# story sounds
fx=np.zeros(n)
def put(s0,sig,g=1.0):
    a=int(s0*SR);L=min(len(sig),n-a)
    if L>0: fx[a:a+L]+=sig[:L]*g
def nz(d,lo,hi,dec): L=int(d*SR);tt=np.arange(L)/SR;return bp(rng.standard_normal(L),lo,hi)*np.exp(-tt*dec)
put(0.55,nz(0.45,1500,7000,7)*np.sign(np.sin(np.arange(int(0.45*SR))*2*np.pi*55/SR)),0.12)   # electric fizz
for s0 in (0.62,0.79,0.93): put(s0,nz(0.08,2000,7000,40),0.15)
put(0.98,np.sin(2*np.pi*70*np.arange(int(0.4*SR))/SR)*np.exp(-np.arange(int(0.4*SR))/SR*9),0.25)   # clunk
def creakS(d,f0): L=int(d*SR);tt=np.arange(L)/SR;f=f0+80*np.sin(tt*7);return bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),300,2500)*np.sin(np.pi*tt/d)*0.5
put(2.0,nz(0.06,1500,6000,50),0.4);put(2.05,creakS(0.45,260),0.06);put(3.3,lp(nz(0.25,100,1200,14),900),0.5)   # cottage door latch, creak, shut
for k in range(13): put(2.95+k*0.28,nz(0.12,300,3000,30),0.18*(1-k*0.03))   # wet steps on grass/stone
put(6.55,nz(0.06,1500,6000,50),0.35);put(6.6,creakS(0.4,200),0.06);put(7.6,lp(nz(0.3,80,1000,12),800),0.6)      # tower door, slam
for k in range(10): put(7.85+k*0.27,nz(0.1,600,4000,35)+0.3*np.sin(2*np.pi*(520+k*8)*np.arange(int(0.1*SR))/SR)*np.exp(-np.arange(int(0.1*SR))/SR*40),0.10)   # iron stairs, muffled inside
put(10.5,nz(0.35,2500,9000,9),0.18)   # match strike
L=n-int(11.6*SR);tt=np.arange(L)/SR;put(11.6,(np.sin(2*np.pi*100*tt)*0.5+np.sin(2*np.pi*200*tt)*0.2)*np.minimum(1,tt/0.3)*0.04)   # lamp hum
for s0 in (11.6,11.74,11.92): put(s0,nz(0.07,2000,8000,40),0.12)
musenv=np.clip(1-(t-0.6)/0.5,0,1)+np.clip((t-11.7)/1.2,0,1)
mix=rain*0.9+wind+sea+thunder+creak+mus*np.clip(musenv,0,1)*1.1+fx
out=mix.copy();out*=np.minimum(1,t/0.2)*np.minimum(1,(D-t)/1.5)
out=out/np.abs(out).max()*0.9
wavfile.write(sys.argv[1],SR,(out*32767).astype(np.int16))
print('ok')
