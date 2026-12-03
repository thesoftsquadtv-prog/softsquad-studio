# "he got home at 1am. he still found my hand": slow lofi (seed 47), snow hush + wind at the glass, his deep sleeping breath (5.2 s cycle,
# synced to the duvet rise), a soft sheet rustle when his hand squeezes hers at 7.6 s, music lifts with "he still found my hand".
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lofi'))
from music import track, lp, hp, bp, SR
from scipy.io import wavfile
D=float(sys.argv[2]) if len(sys.argv)>2 else 16; n=int(D*SR); t=np.arange(n)/SR
rng=np.random.default_rng(67)
m=track(47,bars=10,bpm=60)[:n]
if len(m)<n: m=np.pad(m,(0,n-len(m)))
m=lp(m,2200)*0.66
m*=1+0.25*np.clip((t-9.4)/1.2,0,1)
hush=lp(rng.standard_normal(n),500)*0.035
g=0.6+0.4*np.sin(2*np.pi*t/16)**2
wind=bp(rng.standard_normal(n),180,900)*0.03*g
ph=np.maximum(0,np.sin(t*2*np.pi/5.2))**1.6
breath=bp(rng.standard_normal(n),250,1600)*ph*0.035
rus=np.zeros(n);i,j=int(7.6*SR),int(8.8*SR);tt=np.arange(j-i)/SR;e=np.sin(np.pi*tt/1.2)**2
rus[i:j]=bp(rng.standard_normal(j-i),900,5000)*e*0.08*(0.6+0.4*np.abs(np.sin(tt*9)))
mix=m+hush+wind+breath+rus
mix*=np.minimum(1,t/0.3)*np.minimum(1,(D-t)/1.2)
mix=mix/np.abs(mix).max()*0.9
wavfile.write(sys.argv[1],SR,(mix*32767).astype(np.int16))
print('ok')
