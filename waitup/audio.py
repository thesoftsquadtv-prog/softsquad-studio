# "he's working late. so i left the tree lights on": waiting alone by the window, first snow — slow warm lofi, hushed snowy room tone,
# soft gusts against the glass, the phone's short buzz on the ledge at 7.6 s, music-box glints when the star catches the light.
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lofi'))
from music import track, lp, hp, bp, SR
from scipy.io import wavfile
D=float(sys.argv[2]) if len(sys.argv)>2 else 16; n=int(D*SR); t=np.arange(n)/SR
rng=np.random.default_rng(27)
m=track(91,bars=10,bpm=62)[:n]
if len(m)<n: m=np.pad(m,(0,n-len(m)))
m=lp(m,2600)*0.75
m*=0.86+0.2*np.clip((t-9.2)/1.2,0,1)                       # opens a little with the second caption
hush=lp(rng.standard_normal(n),420)*0.02
gust=lp(hp(rng.standard_normal(n),300),1400)*(0.012+0.018*np.clip(np.sin(2*np.pi*t/7.3+1)**2,0,1))
hum=np.sin(2*np.pi*60*t)*0.0025
rus=np.zeros(n); i=int(7.6*SR); L=int(0.9*SR); tt=np.arange(L)/SR
rus[i:i+L]=bp(rng.standard_normal(L),900,4200)*np.sin(np.pi*tt/0.9)**2*0.0
for s0 in (7.6,7.85):
    j=int(s0*SR);K=int(0.16*SR);tk=np.arange(K)/SR;rus[j:j+K]+=np.sign(np.sin(2*np.pi*170*tk))*np.exp(-tk*8)*0.05
rus=lp(bp(rus,120,1800),1500)
ch=np.zeros(n)
for t0,f0,a in ((1.0,1568,.05),(1.12,2093,.035),(8.1,1760,.045),(8.22,2349,.03)):   # tiny glints of a music-box chime when the star catches the light
    i=int(t0*SR);L=int(2.2*SR);tt=np.arange(L)/SR;ch[i:i+L]+=a*np.exp(-tt*2.6)*(np.sin(2*np.pi*f0*tt)+0.3*np.sin(2*np.pi*f0*2.01*tt))
base=m+hush+hum*0.4+rus+ch
mix=np.stack([base+gust*0.8,base+np.roll(gust,int(0.03*SR))],1)
mix*=(np.minimum(1,t/0.4)*np.minimum(1,(D-t)/1.2))[:,None]
mix=mix/np.abs(mix).max()*0.9
wavfile.write(sys.argv[1],SR,(mix*32767).astype(np.int16))
print('ok')
