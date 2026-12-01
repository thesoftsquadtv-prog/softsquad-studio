# "he left for work before i woke up": slow lofi, snow hush + soft wind at the glass, a duvet rustle as she wakes (0.9–2.2 s),
# a faint radiator tick, music blooms with "my tea was still warm" at 8.6 s.
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lofi'))
from music import track, lp, hp, bp, SR
from scipy.io import wavfile
D=float(sys.argv[2]) if len(sys.argv)>2 else 16; n=int(D*SR); t=np.arange(n)/SR
rng=np.random.default_rng(88)
m=track(57,bars=10,bpm=62)[:n]
if len(m)<n: m=np.pad(m,(0,n-len(m)))
m=lp(m,2300)*0.64
m*=1+0.28*np.clip((t-8.6)/1.2,0,1)
hush=lp(rng.standard_normal(n),500)*0.035
g=0.6+0.4*np.sin(2*np.pi*t/16)**2
wind=bp(rng.standard_normal(n),180,900)*0.028*g
rus=np.zeros(n);i,j=int(0.9*SR),int(2.2*SR);tt=np.arange(j-i)/SR;e=np.sin(np.pi*tt/1.3)**2
rus[i:j]=bp(rng.standard_normal(j-i),900,5000)*e*0.06*(0.6+0.4*np.abs(np.sin(tt*7)))
tick=np.zeros(n)
for s0 in (4.3,11.7):
    k=int(s0*SR);L=int(0.04*SR);tick[k:k+L]+=bp(rng.standard_normal(L),2000,6000)*np.exp(-np.arange(L)/SR*120)*0.05
mix=m+hush+wind+rus+tick
mix*=np.minimum(1,t/0.3)*np.minimum(1,(D-t)/1.2)
mix=mix/np.abs(mix).max()*0.9
wavfile.write(sys.argv[1],SR,(mix*32767).astype(np.int16))
print('ok')
