# "let it storm. the lights are on inside" (cabin/ with Christmas lights, a tree in the room and a wreath): heavy rain on the forest and the cabin roof, wind in the pines gusting with the
# same gust() curve the picture uses, thunder rolling in ~1.1 s after each flash (0.39 and 12.24 s), a faint fire
# crackle from inside, drips off the eaves, the porch lantern's chain creaking at the gust peaks, a soft paper rustle when
# she turns the page (8.0 s), and a slow original piano + music-box carol-like lullaby (G - Em - C - D - G, 4 s each).
# Rendered 1.5 s past LOOP; the tail is crossfaded over the head so the audio loops seamlessly.
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lofi'))
from music import lp, hp, bp, SR, mtof, rhodes
from scipy.io import wavfile
LOOP=20.0; XF=1.5; D=LOOP+XF; n=int(D*SR); t=np.arange(n)/SR; rng=np.random.default_rng(29)
WK=lambda k:2*np.pi*k/LOOP
gust=0.55+0.3*np.sin(WK(1)*t)+0.15*np.sin(WK(3)*t+1)+0.08*np.sin(WK(9)*t)
# heavy rain: broadband hiss + low wash + dense patter on the roof (slightly gust-modulated)
rain=bp(rng.standard_normal(n),800,7500)*0.055*(0.85+0.2*gust)+lp(rng.standard_normal(n),450)*0.05
drops=np.zeros(n); idx=rng.integers(0,n,int(D*140)); drops[idx]=rng.uniform(0.2,1,len(idx)); rain+=bp(drops,1500,7000)*0.13
# wind through the pines: a soft roar that swells with the gusts, plus a higher whistle at the peaks
wind=bp(rng.standard_normal(n),150,800)*0.12*gust**1.7+bp(rng.standard_normal(n),700,1900)*0.02*np.maximum(0,gust-0.5)**1.5*3
# eave drips: individual plinks on the porch boards and stones
drip=np.zeros(n)
for s0 in rng.uniform(0,D,int(D*3)):
    a=int(s0*SR);L=min(int(0.08*SR),n-a)
    if L<=0:continue
    tt=np.arange(L)/SR;f=rng.uniform(900,1700);drip[a:a+L]+=0.05*np.sin(2*np.pi*f*tt*(1+tt*4))*np.exp(-tt*60)
# fire crackle from inside (muffled by the walls)
fire=lp(rng.standard_normal(n),300)*0.012
cr=np.zeros(n); idx=rng.integers(0,n,int(D*9)); cr[idx]=rng.uniform(0.3,1,len(idx))*rng.choice([-1,1],len(idx)); fire+=lp(bp(cr,600,4000),2500)*0.22
# thunder: crack then a long low roll (close-ish for the first, further for the second)
thunder=np.zeros(n)
def roll(s0,amp,crack):
    a=int(s0*SR);L=min(int(6.5*SR),n-a)
    if L<=0:return
    tt=np.arange(L)/SR;env=(1-np.exp(-tt*10))*np.exp(-tt*0.7)*(1+0.5*np.sin(tt*4.7)*np.exp(-tt*0.4))
    thunder[a:a+L]+=amp*lp(rng.standard_normal(L),150)*env*2.4+amp*crack*bp(rng.standard_normal(L),250,1800)*np.exp(-tt*5)
for s0,a,c in ((1.5,0.55,0.45),(13.35,0.42,0.2),(21.5,0.55,0.45)): roll(s0,a,c)
# lantern chain creak at the gust peaks
creak=np.zeros(n)
for s0 in (4.6,14.6,24.6):
    a=int(s0*SR);L=min(int(0.45*SR),n-a)
    if L<=0:continue
    tt=np.arange(L)/SR;f=380+70*np.sin(tt*11);creak[a:a+L]+=0.009*np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*tt/0.45)
creak=bp(creak,350,2600)
# page turn
page=np.zeros(n);a=int(8.0*SR);L=int(0.55*SR);tt=np.arange(L)/SR
page[a:a+L]=bp(rng.standard_normal(L),1800,6500)*0.035*np.sin(np.pi*tt/0.55)**2*(0.6+0.4*np.sin(tt*40))
# piano lullaby (F major), warm and slow; chords 4 s each, last chord = first so the loop resolves
mus=np.zeros(n)
def put(x,s0):
    i=int(s0*SR)
    if i>=n:return
    j=min(n,i+len(x));mus[i:j]+=x[:j-i]
chords=[[43,50,55,59],[40,47,52,55],[36,43,48,52],[38,45,50,54],[43,50,55,59],[43,50,55,59]]   # G Em C D G (G tail)
for i,ch in enumerate(chords):
    for k,m in enumerate(ch): put(rhodes(m,4.6,0.05 if k else 0.07,rng)*np.minimum(1,np.arange(int(4.6*SR))/SR/0.08),i*4.0+k*0.06)
mel=[(0.4,71),(1.4,74),(2.4,71),(3.0,67),(4.4,67),(5.4,71),(6.4,69),(7.4,64),(8.4,72),(9.4,71),(10.4,69),(11.0,67),
     (12.4,66),(13.4,69),(14.4,74),(15.4,72),(16.4,71),(17.4,67),(18.4,71),(20.4,71),(21.4,74)]
for (s0,m) in mel: put(rhodes(m+12,2.8,0.075,rng)*np.exp(-np.arange(int(2.8*SR))/SR*0.6),s0)
for (s0,m) in mel:   # music-box doubling an octave up: bright sine + inharmonic partial, quick decay
    L=int(2.0*SR);tt=np.arange(L)/SR;f=mtof(m+24);put(0.03*np.exp(-tt*3.2)*(np.sin(2*np.pi*f*tt)+0.25*np.sin(2*np.pi*f*2.76*tt)),s0)
mus=lp(mus,3800)
# a little room reverb on the music (simple multi-tap)
rev=np.zeros_like(mus)
for dl,g in ((0.051,0.35),(0.093,0.28),(0.147,0.22),(0.213,0.16),(0.31,0.1)): d=int(dl*SR);rev[d:]+=mus[:-d]*g
mus=mus+lp(rev,2500)
mix=rain*0.95+wind+drip+fire+thunder+creak+page+mus*1.1
N=int(LOOP*SR);X=int(XF*SR);out=mix[:N].copy();fade=np.linspace(0,1,X)
out[:X]=out[:X]*fade+mix[N:N+X]*(1-fade)
out=out/np.abs(out).max()*0.9
wavfile.write(sys.argv[1],SR,(np.stack([out,np.roll(out,int(0.011*SR))*0.96],1)*32767).astype(np.int16))
print('ok')
