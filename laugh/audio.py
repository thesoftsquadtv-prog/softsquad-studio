# laugh: "3am. he started laughing in his sleep. i'll never know the joke" — breathy heh pulses 1.0 s + 4.4–6.25 s, her soft laugh 4.8 s, rustle 6.5 s
# ilove: "he talked in his sleep again. this time he said 'i love you'" (mumble 3.4 s, three soft voiced syllables 6.3–7.5 s, rustle as he squeezes + nuzzles at 7.6 s, music lifts with it)
# crownkiss: "4am, i couldn't sleep. he kissed my hair without waking up" (pillow rustle as his head dips at 3.9 s, music lifts at the kiss)
# pullback: "i tried to get up at 4am. he pulled me back without waking up" (sheet rustles at 2.0 s and 5.7 s, no voice)
# was: "he talks in his sleep. tonight he said my name": slow lofi (seed 53), snow hush + wind at the glass, his deep sleeping breath (5.2 s cycle,
# synced to the duvet rise), a soft sheet rustle when his hand squeezes hers at 7.6 s, music lifts with "he still found my hand".
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lofi'))
from music import track, lp, hp, bp, SR
from scipy.io import wavfile
D=float(sys.argv[2]) if len(sys.argv)>2 else 16; n=int(D*SR); t=np.arange(n)/SR
rng=np.random.default_rng(67)
m=track(29,bars=10,bpm=60)[:n]
if len(m)<n: m=np.pad(m,(0,n-len(m)))
m=lp(m,2200)*0.66
m*=1+0.25*np.clip((t-6.8)/1.4,0,1)
hush=lp(rng.standard_normal(n),500)*0.035
g=0.6+0.4*np.sin(2*np.pi*t/16)**2
wind=bp(rng.standard_normal(n),180,900)*0.03*g
ph=np.maximum(0,np.sin(t*2*np.pi/5.2))**1.6
breath=bp(rng.standard_normal(n),250,1600)*ph*0.035
rus=np.zeros(n)
for a0,dur,amp in ((6.5,1.2,0.05),):
    i,j=int(a0*SR),int((a0+dur)*SR);tt=np.arange(j-i)/SR;e=np.sin(np.pi*tt/dur)**2
    rus[i:j]+=bp(rng.standard_normal(j-i),900,5000)*e*amp*(0.6+0.4*np.abs(np.sin(tt*9)))
# sleepy laugh: breathy voiced 'heh' pulses (f0 ~130, 'eh' formants) at 4.6/s inside the laugh windows; her soft exhale-laugh at 4.75 s
voice=np.zeros(n)
def heh(t0,dur,f0,amp,br=0.35):
    i0=int(t0*SR);i1=min(n,i0+int(dur*SR));tt=np.arange(i1-i0)/SR;f=f0*(1-0.12*tt/dur)
    ph=2*np.pi*np.cumsum(f)/SR;src=sum(np.sin(k*ph)/k for k in range(1,12))*(1-br)+br*3*rng.standard_normal(i1-i0)
    env=np.minimum(1,tt/0.015)*np.exp(-tt/(dur*0.45));voice[i0:i1]+=src*env*amp
for a0,b0,k in ((1.0,1.75,0.55),(4.4,6.25,1.0)):
    p=a0+0.08;i=0
    while p<b0-0.1:
        heh(p,0.16,128+8*np.sin(i*1.7),k*(0.8+0.2*np.sin(i*2.1)));p+=1/4.6/2*2;i+=1
v1=bp(voice,350,800)*0.8+bp(voice,1500,2300)*0.35
her=np.zeros(n);voice[:]=0
p=4.8
for i in range(5):heh(p,0.13,230,0.5,br=0.6);p+=0.21
her=bp(voice,500,1100)*0.6+bp(voice,1800,2900)*0.3
voice=lp(v1,2600)/np.abs(v1).max()*0.085+lp(her,3000)/max(1e-9,np.abs(her).max())*0.03
mix=m+hush+wind+breath+rus+voice
mix*=np.minimum(1,t/0.3)*np.minimum(1,(D-t)/1.2)
mix=mix/np.abs(mix).max()*0.9
wavfile.write(sys.argv[1],SR,(mix*32767).astype(np.int16))
print('ok')
