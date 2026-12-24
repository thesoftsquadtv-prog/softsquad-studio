# xmasharbour (+ sleigh bells) / harbour: "all the boats are in. let it storm": steady rain + drops on the water, wind gusting with the picture's gust() curve, harbour water
# lapping against the hulls in time with the boats' bob (WK(3)), mooring-rope creaks when the near boat pulls tight, thunder ~1.1 s after
# each flash (0.45 / 12.3 s), a muffled pub murmur across the water, D–Bm–G–A music box. Tail crossfaded over the head → seamless 20 s.
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lofi'))
from music import lp, hp, bp, SR
from scipy.io import wavfile
LOOP=20.0; XF=1.5; D=LOOP+XF; n=int(D*SR); t=np.arange(n)/SR; rng=np.random.default_rng(47)
WK=lambda k:2*np.pi*k/LOOP
gust=0.55+0.3*np.sin(WK(1)*t)+0.15*np.sin(WK(3)*t+1)+0.08*np.sin(WK(9)*t)
rain=bp(rng.standard_normal(n),900,7000)*0.05+lp(rng.standard_normal(n),500)*0.04
drops=np.zeros(n); idx=rng.integers(0,n,int(D*90)); drops[idx]=rng.uniform(0.2,1,len(idx)); rain+=bp(drops,2000,8000)*0.12
wind=bp(rng.standard_normal(n),180,900)*0.11*gust**1.6+bp(rng.standard_normal(n),900,2400)*0.015*gust**2
# open sea: low wash rising and falling
ph3=np.sin(WK(3)*t+4.1)
sea=lp(rng.standard_normal(n),260)*0.05*(0.7+0.3*np.sin(WK(4)*t)**2)
slap=np.zeros(n)
for k in range(int(D/ (LOOP/3))+2):      # a hollow slap against the near hull at each swell (3 per loop)
    s0=(k*LOOP/3+((-4.1+np.pi/2)%(2*np.pi))/WK(3))%(D+LOOP)
    a=int(s0*SR);L=min(int(0.6*SR),n-a)
    if L<=0 or a<0:continue
    tt=np.arange(L)/SR;slap[a:a+L]+=(lp(rng.standard_normal(L),700)*0.4+np.sin(2*np.pi*95*tt)*0.3)*np.exp(-tt*9)*0.25
sea+=slap
# muffled pub murmur from across the water
pub=lp(bp(rng.standard_normal(n),250,900)*(0.6+0.4*np.abs(np.sin(t*2.3)*np.sin(t*0.9))),700)*0.025
sea+=pub
# thunder: a crack then a long low roll, lowpassed (far out at sea)
thunder=np.zeros(n)
def roll(s0,amp):
    a=int(s0*SR);L=min(int(6*SR),n-a)
    if L<=0:return
    tt=np.arange(L)/SR;env=(1-np.exp(-tt*8))*np.exp(-tt*0.75)*(1+0.5*np.sin(tt*5.3)*np.exp(-tt*0.4))
    thunder[a:a+L]+=amp*lp(rng.standard_normal(L),160)*env*2.2+amp*0.25*bp(rng.standard_normal(L),200,900)*np.exp(-tt*4)
for s0,a in ((1.55,0.5),(13.4,0.38),(21.55,0.5)): roll(s0,a)
# mooring rope creak each time the near boat pulls it tight
creak=np.zeros(n)
for k in range(8):
    s0=k*LOOP/3+((np.pi/2-4.1-np.pi)%(2*np.pi))/WK(3)
    a=int(s0*SR);L=min(int(0.7*SR),n-a)
    if L<=0:continue
    tt=np.arange(L)/SR;f=210+50*np.sin(tt*7);creak[a:a+L]+=0.010*np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*tt/0.7)
creak=bp(creak,300,2500)
def mtof(m): return 440*2**((m-69)/12)
mus=np.zeros(n)
chords=[[50,57,62,66],[47,54,59,62],[43,50,55,59],[45,52,57,61],[50,57,62,66],[50,57,62,66]]   # D Bm G A D (+ D tail = head)
for i,ch in enumerate(chords):
    st=int(i*4.0*SR);L=min(int(4.6*SR),n-st)
    if L<=0:break
    tt=np.arange(L)/SR;env=np.minimum(1,tt/1.3)*np.minimum(1,(4.6-tt)/1.3)
    for m in ch: mus[st:st+L]+=0.013*env*(np.sin(2*np.pi*mtof(m)*tt)+0.3*np.sin(2*np.pi*mtof(m)*1.003*tt))
mel=[(0,74),(1,78),(2,76),(3,73),(4,71),(5.5,74),(6,74),(7,71),(8,71),(9,74),(10,78),(11,79),(12,76),(13,73),(14,74),(15,76),(16,78),(17.5,74),(20,74),(21,78)]
for (b,m) in mel:
    st=int((0.25+b)*SR);L=min(int(2.6*SR),n-st)
    if L<=0:continue
    tt=np.arange(L)/SR;f=mtof(m+12)
    mus[st:st+L]+=0.04*np.exp(-tt*2.2)*(np.sin(2*np.pi*f*tt)+0.25*np.sin(2*np.pi*f*2.0*tt)+0.08*np.sin(2*np.pi*f*4.07*tt))
mus=lp(mus,4200)
# xmasharbour: soft sleigh-bell shimmer every 2 s (divides the 20 s loop → seamless)
bells=np.zeros(n);rb=np.random.default_rng(5)
for k in range(11):
    for j in range(5):
        st=int((k*2.0+j*0.07+0.1)*SR);L=min(int(0.5*SR),n-st)
        if L<=0:continue
        tt=np.arange(L)/SR;bells[st:st+L]+=rb.standard_normal(L)*np.exp(-tt*14)*0.5
mus+=bp(bells,5500,11000)*0.02
# lastboat: the arriving boat's diesel putter (pulses slowing as she eases in, panned right → centre), engine cut at 9.4 s, two short horn toots at 10.2 s
ARR1=9.4;u=np.clip(t/ARR1,0,1);v=np.where(t<ARR1,(1-u)**1.4,0)
rate=3.5+5.5*v;ph=2*np.pi*np.cumsum(rate)/SR;pul=(0.5+0.5*np.sin(ph))**4
eng=lp(rng.standard_normal(n),180)*pul*0.35+np.sin(2*np.pi*48*t)*pul*0.12
eng*=np.clip(t/0.4,0,1)*np.clip((ARR1+0.25-t)/0.5,0,1)*(0.7+0.3*v)
horn=np.zeros(n)
for s0,dd in ((10.2,0.35),(10.75,0.55)):
    a0=int(s0*SR);L=int(dd*SR);tt=np.arange(L)/SR;env=np.minimum(1,tt/0.04)*np.minimum(1,(dd-tt)/0.08)
    horn[a0:a0+L]+=env*(np.sin(2*np.pi*155*tt)+0.5*np.sin(2*np.pi*310*tt)+0.25*np.sin(2*np.pi*465*tt))*0.05
horn=lp(horn,1400)
mix=rain*0.9+wind+sea+thunder+creak+mus+eng+horn
N=int(18*SR);out=mix[:N].copy();out[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR))   # 18 s story, not a loop
out=out/np.abs(out).max()*0.9
wavfile.write(sys.argv[1],SR,(out*32767).astype(np.int16))
print('ok')
