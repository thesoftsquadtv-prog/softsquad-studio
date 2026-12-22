# blackout/: xmassquare audio + the power cut: electrical fzzt at 0.47 s (bolt 0.39), the pub murmur drops, music ducks; buzzing
# flicker as the tree comes back at 9.0 s, lamp click 10.4 s, a small cheer from THE BELL at 11.2 s as the windows return, music lifts;
# soft "pff" as each candle is blown out 15.2-18.4 s.
# "the town tree is lit. let it storm": heavy rain on the cobbles, wind on the gust() curve, eave drips, thunder ~1.1 s after each
# flash (0.39 / 12.24 s), the pub sign creaking at the gust peaks, a muffled pub murmur + laugh through THE BELL's window, a distant
# church bell striking twice at 9.6 s, an original slow piano piece (G - Em - C - D, 5 s each) with sleigh bells + music-box doubling.
# Rendered 1.5 s past LOOP; the tail is crossfaded over the head so the audio loops seamlessly.
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lofi'))
from music import lp, hp, bp, SR, mtof, rhodes
from scipy.io import wavfile
LOOP=20.0; XF=1.5; D=LOOP+XF; n=int(D*SR); t=np.arange(n)/SR; rng=np.random.default_rng(57)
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
# rain drumming on the awning canvas (low, soft thuds) + the downpipe gurgle
fire=np.zeros(n); idx=rng.integers(0,n,int(D*60)); fire[idx]=rng.uniform(0.3,1,len(idx)); fire=lp(bp(fire,120,900),700)*0.5
fire+=bp(rng.standard_normal(n),300,1400)*0.012*(1+0.5*np.sin(2*np.pi*3.1*t)*np.sin(2*np.pi*0.7*t))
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
page=np.zeros(n)
# muffled pub murmur (formant-ish noise bands that come and go) + a laugh, and a distant church bell (two strokes)
mur=bp(rng.standard_normal(n),250,900)*(0.6+0.4*np.sin(2*np.pi*0.37*t)*np.sin(2*np.pi*0.23*t+1))+bp(rng.standard_normal(n),900,1800)*0.3*(0.5+0.5*np.sin(2*np.pi*0.51*t))
page+=lp(mur,1200)*0.012
a0=int(6.3*SR);L=int(0.9*SR);tt=np.arange(L)/SR;lg=np.sin(2*np.pi*np.cumsum(180+30*np.sin(2*np.pi*5*tt))/SR)*(0.5+0.5*np.sign(np.sin(2*np.pi*5*tt)))*np.sin(np.pi*tt/0.9)
page[a0:a0+L]+=lp(bp(lg,300,1500),1000)*0.012
for s0 in (9.6,11.1):
    a0=int(s0*SR);L=min(int(4*SR),n-a0);tt=np.arange(L)/SR
    bl=sum(np.sin(2*np.pi*293.7*h*tt)*np.exp(-tt*(0.9+h*0.6))/h for h in (1,2.0,2.4,3.0,4.2))*0.03
    b2=np.zeros(n);b2[a0:a0+L]=bl;b2=lp(b2,2500)
    for dl,g in ((0.2,0.4),(0.45,0.25)): d=int(dl*SR);b2[d:]+=b2[:-d]*g
    page+=b2
# piano lullaby (F major), warm and slow; chords 4 s each, last chord = first so the loop resolves
mus=np.zeros(n)
def put(x,s0):
    i=int(s0*SR)
    if i>=n:return
    j=min(n,i+len(x));mus[i:j]+=x[:j-i]
chords=[[43,55,59,62],[40,52,55,59],[36,52,55,60],[38,54,57,60],[43,55,59,62]]     # G Em C D7 (G tail)
for i,ch in enumerate(chords):
    for k,m in enumerate(ch): put(rhodes(m,5.6,0.05 if k else 0.07,rng)*np.minimum(1,np.arange(int(5.6*SR))/SR/0.08),i*5.0+k*0.08)
mel=[(0.6,69),(1.6,72),(2.6,77),(3.8,76),(5.6,74),(6.6,72),(7.6,69),(8.8,65),(10.6,70),(11.6,74),(12.6,77),(13.8,74),
     (15.6,72),(16.6,70),(17.6,67),(18.8,72),(20.6,69),(21.1,72)]
mel=[(s0,m+2) for s0,m in mel]
for (s0,m) in mel: put(rhodes(m+12,2.8,0.07,rng)*np.exp(-np.arange(int(2.8*SR))/SR*0.7),s0)
# sleigh-bell shimmer + a music-box doubling of the melody (Christmas in the square)
for s0 in (0.0,5.0,10.0,15.0,20.0):
    L=int(1.6*SR);tt=np.arange(L)/SR;env=np.sin(np.pi*np.clip(tt/1.6,0,1))**2
    jb=sum(np.sin(2*np.pi*f*tt)*np.exp(-((tt*9)%1)*6) for f in (2900,3650,4400))*env*0.012
    put(jb,s0+0.2)
for (s0,m) in mel:
    L=int(1.4*SR);tt=np.arange(L)/SR;put((np.sin(2*np.pi*mtof(m+24)*tt)+0.3*np.sin(2*np.pi*mtof(m+24)*2.01*tt))*np.exp(-tt*4)*0.025,s0+0.01)
mus=lp(mus,3800)
# a little room reverb on the music (simple multi-tap)
rev=np.zeros_like(mus)
for dl,g in ((0.051,0.35),(0.093,0.28),(0.147,0.22),(0.213,0.16),(0.31,0.1)): d=int(dl*SR);rev[d:]+=mus[:-d]*g
mus=mus+lp(rev,2500)

# ---- the power cut ----
def env_pw(tt):
    e=np.ones_like(tt); e[(tt>0.5)&(tt<11.0)]=0; r=(tt>=11.0)&(tt<11.7); e[r]=(tt[r]-11.0)/0.7; return e
pw=env_pw(t%LOOP); pwS=np.convolve(pw,np.ones(int(0.15*SR))/int(0.15*SR),'same')
page=page*(0.35+0.65*pwS)
mus=mus*(0.6+0.4*np.convolve(((t%LOOP)<0.5)|((t%LOOP)>9.0),np.ones(int(0.8*SR))/int(0.8*SR),'same'))
fx=np.zeros(n)
def putfx(x,s0,g):
    i=int(s0*SR)
    if i>=n:return
    j=min(n,i+len(x));fx[i:j]+=x[:j-i]*g
L=int(0.25*SR);tt=np.arange(L)/SR
putfx(bp(rng.standard_normal(L),1500,7000)*(np.sin(tt*2*np.pi*55)>0)*np.exp(-tt*9),0.47,0.06)
putfx(np.sin(2*np.pi*np.cumsum(100-70*tt/0.25)/SR)*np.exp(-tt*6),0.47,0.05)
for k,on in enumerate([1,0,0,1,1,0,1,0,0,0,1,1,1,0,1]):
    if on:
        L=int(0.06*SR);tt=np.arange(L)/SR;putfx(bp(rng.standard_normal(L),2000,6000)*np.exp(-tt*40)+0.4*np.sin(2*np.pi*120*tt),9.0+k*0.07,0.03)
L=int(0.04*SR);tt=np.arange(L)/SR;putfx(bp(rng.standard_normal(L),1000,5000)*np.exp(-tt*80),10.4,0.06)
L=int(1.6*SR);tt=np.arange(L)/SR;cheer=bp(rng.standard_normal(L),400,2200)*(0.6+0.4*np.abs(np.sin(tt*21)))*np.sin(np.pi*tt/1.6)**2
putfx(lp(cheer,1600),11.2,0.035)
for s0 in (16.0,17.2,15.4,18.4,16.6,15.8,17.8,15.2,17.5,16.3,18.0):
    L=int(0.18*SR);tt=np.arange(L)/SR;putfx(bp(rng.standard_normal(L),600,3000)*np.sin(np.pi*tt/0.18)**2,s0,0.008)
mix=rain*0.95+wind+drip+fire+thunder+creak+page+mus*1.1+fx
N=int(LOOP*SR);X=int(XF*SR);out=mix[:N].copy();fade=np.linspace(0,1,X)
out[:X]=out[:X]*fade+mix[N:N+X]*(1-fade)
out=out/np.abs(out).max()*0.9
wavfile.write(sys.argv[1],SR,(np.stack([out,np.roll(out,int(0.011*SR))*0.96],1)*32767).astype(np.int16))
print('ok')
