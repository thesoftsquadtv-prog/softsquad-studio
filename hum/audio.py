# hum (part 20): his soft closed-mouth hum of a little original melody 0.6–5.5 s, her higher hum answering 6.2–7.65 s, rustle at the squeeze 7.9 s, music ducked under the humming and lifting at his smile
# stay: "4am. he squeezed my hand in his sleep and said “thank you for staying”" (rustle at his squeeze 1.1 s, mumble 3.3 s, five soft voiced syllables 4.5–5.85 s, rustle at 6.0 s, music lifts at 4.8 s)
# dream: "3am. i woke up from a bad dream. he said “i'm here” without waking up" (her quick shaky breaths 0–4.7 s that slow down after his words, his mumble 3.3 s + two voiced syllables 4.55–5.3 s, rustle at the squeeze 6.3 s, music lifts at 4.8 s)
# whisper: "2am. i whispered 'i love you'. he said 'love you more' in his sleep" (her breathy whisper 1.5–2.45 s, his three soft voiced syllables 5.0–6.1 s falling gently, rustle at 6.3 s)
# warm: "4am. he talked in his sleep again: “are you warm enough?”" (mumble 2.3 s, five voiced syllables 5.8–7.1 s rising on the last like a question, rustle as he squeezes + nuzzles at 7.2 s, music lifts with it)
# (was) ilove: "he talked in his sleep again. this time he said 'i love you'" (mumble 3.4 s, three soft voiced syllables 6.3–7.5 s, rustle as he squeezes + nuzzles at 7.6 s, music lifts with it)
# crownkiss: "4am, i couldn't sleep. he kissed my hair without waking up" (pillow rustle as his head dips at 3.9 s, music lifts at the kiss)
# pullback: "i tried to get up at 4am. he pulled me back without waking up" (sheet rustles at 2.0 s and 5.7 s, no voice)
# was: "he talks in his sleep. tonight he said my name": slow lofi (seed 53), snow hush + wind at the glass, his deep sleeping breath (5.2 s cycle,
# synced to the duvet rise), a soft sheet rustle when his hand squeezes hers at 7.6 s, music lifts with "he still found my hand".
import sys,os,numpy as np
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lofi'))
from music import track, lp, hp, bp, SR
from scipy.io import wavfile
D=float(sys.argv[2]) if len(sys.argv)>2 else 16; n=int(D*SR); t=np.arange(n)/SR
rng=np.random.default_rng(71)
m=track(37,bars=10,bpm=60)[:n]
if len(m)<n: m=np.pad(m,(0,n-len(m)))
m=lp(m,2200)*0.66
m*=(1-0.45*np.clip((t-0.4)/0.4,0,1)*(1-np.clip((t-7.6)/0.8,0,1)))*(1+0.25*np.clip((t-7.7)/1.4,0,1))
hush=lp(rng.standard_normal(n),500)*0.035
g=0.6+0.4*np.sin(2*np.pi*t/16)**2
wind=bp(rng.standard_normal(n),180,900)*0.03*g
ph=np.maximum(0,np.sin(t*2*np.pi/5.2))**1.6
breath=bp(rng.standard_normal(n),250,1600)*ph*0.035
rus=np.zeros(n)
for a0,dur,amp in ((7.8,1.6,0.06),):
    i,j=int(a0*SR),int((a0+dur)*SR);tt=np.arange(j-i)/SR;e=np.sin(np.pi*tt/dur)**2
    rus[i:j]+=bp(rng.standard_normal(j-i),900,5000)*e*amp*(0.6+0.4*np.abs(np.sin(tt*9)))
# sleepy murmur: a soft low voiced hum through two vowel formants, one envelope per syllable (mumble 4.0 s, her name 7.4 s)
def hum(notes,f0base,amp):
    v=np.zeros(n)
    for a,b,semi in notes:
        i0,i1=int(a*SR),int(b*SR);tt=np.arange(i1-i0)/SR;f=f0base*2**(semi/12)*(1+0.004*np.sin(2*np.pi*5.2*tt))
        ph=2*np.pi*np.cumsum(f)/SR;src=sum(np.sin(k*ph)/k**1.3 for k in range(1,10))+0.08*rng.standard_normal(i1-i0)
        u=tt/(b-a);env=np.minimum(1,u/0.12)*np.minimum(1,(1-u)/0.25)
        v[i0:i1]+=src*env
    v=lp(bp(v,150,1400),1100)   # closed-mouth 'mm': nasal, dark
    return v/np.abs(v).max()*amp
HIS=[(0.6,0.95,0),(1.0,1.3,2),(1.35,1.95,4),(2.05,2.35,2),(2.4,2.7,0),(2.75,3.45,-3),(3.6,3.9,0),(3.95,4.25,2),(4.3,4.6,4),(4.65,5.5,7)]
HER=[(6.2,6.5,9),(6.55,6.85,7),(6.9,7.2,4),(7.22,7.65,2)]
voice=hum(HIS,146.8,0.10)+hum(HER,293.7*0.5*2,0.07)
wh=np.zeros(n)
mix=wh+m+hush+wind+breath+rus+voice
mix*=np.minimum(1,t/0.3)*np.minimum(1,(D-t)/1.2)
mix=mix/np.abs(mix).max()*0.9
wavfile.write(sys.argv[1],SR,(mix*32767).astype(np.int16))
print('ok')
