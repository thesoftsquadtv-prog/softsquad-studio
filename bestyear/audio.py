# bestyear: "best year of my life" falling gently on "life"; her whispered "mine too"
# whatday: "what day is it?" rising on 'it'; her whispered "sunday" (2 syllables)
# lazyday: "boxing day, 4am. he said “let's stay in bed all day” in his sleep" (mumble 3.3 s, six voiced syllables 4.5–5.98 s falling gently on 'day', rustle 6.0 s, her whispered "okay" 7.35–7.95 s)
# sametime: "same time next year?" rising on 'year'; her whispered "every year" (3 syllables). was present: "christmas eve, 3am. he said “i already have my present” in his sleep" (mumble 3.3 s, eight voiced syllables 4.5–5.98 s falling on 'sent', rustle 6.0 s, her whispered "me too" 7.35–7.98 s)
# yet: "2am. two sleeps to christmas. he asked “is it christmas yet?” in his sleep" (mumble 3.3 s, five voiced syllables 4.5–5.62 s rising on "yet" like a question, rustle 6.0 s, her whispered "two more sleeps" 7.3–8.4 s)
# homewithme: "he said “come home with me for christmas” in his sleep" (mumble 3.3 s, seven voiced syllables 4.5–5.95 s, rustle 6.0 s, her breathy “yes” 7.35 s)
# letgo: "the longest night of the year. he said “don't let go” in his sleep" (mumble 3.3 s, three voiced syllables 4.5–5.4 s falling on 'go', rustle at the squeeze 6.0 s, music lifts 4.8 s, no whisper)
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
m=track(41,bars=10,bpm=60)[:n]
if len(m)<n: m=np.pad(m,(0,n-len(m)))
m=lp(m,2200)*0.66
m*=(0.75+0.25*np.clip((t-4.6)/0.6,0,1))*(1+0.25*np.clip((t-4.8)/1.4,0,1))
hush=lp(rng.standard_normal(n),500)*0.035
g=0.6+0.4*np.sin(2*np.pi*t/16)**2
wind=bp(rng.standard_normal(n),180,900)*0.03*g
ph=np.maximum(0,np.sin(t*2*np.pi/5.2))**1.6
breath=bp(rng.standard_normal(n),250,1600)*ph*0.035
rus=np.zeros(n)
for a0,dur,amp in ((1.0,1.0,0.04),(5.9,1.6,0.06)):
    i,j=int(a0*SR),int((a0+dur)*SR);tt=np.arange(j-i)/SR;e=np.sin(np.pi*tt/dur)**2
    rus[i:j]+=bp(rng.standard_normal(j-i),900,5000)*e*amp*(0.6+0.4*np.abs(np.sin(tt*9)))
# sleepy murmur: a soft low voiced hum through two vowel formants, one envelope per syllable (mumble 4.0 s, her name 7.4 s)
TALK=[(3.3,3.55,100),(4.5,4.72,112),(4.8,5.04,110),(5.1,5.22,106),(5.28,5.44,105),(5.52,5.82,102)]
voice=np.zeros(n)
for a,b,f0 in TALK:
    i0,i1=int(a*SR),int(b*SR);tt=np.arange(i1-i0)/SR;f=f0*(1+(-0.12*tt/(b-a) if a>5.5 else 0.06*np.sin(np.pi*tt/(b-a))))
    ph=2*np.pi*np.cumsum(f)/SR;src=sum(np.sin(k*ph)/k for k in range(1,14))+0.25*rng.standard_normal(i1-i0)
    env=np.sin(np.pi*tt/(b-a))**1.5;voice[i0:i1]+=src*env
voice=(bp(voice,300,900)*0.8+bp(voice,1000,2400)*0.25);voice=lp(voice,2600)
voice=voice/np.abs(voice).max()*0.09
wh=np.zeros(n)
for a,b in [(0.4+k*1.9,0.4+k*1.9+0.9) for k in range(2)]+[(6.2+k*1.6,6.2+k*1.6+0.9) for k in range(2)]:
    i0,i1=int(a*SR),int(b*SR);tt=np.arange(i1-i0)/SR;wh[i0:i1]+=bp(rng.standard_normal(i1-i0),500,3000)*np.abs(np.sin(np.pi*tt/(b-a)))**1.4*0.014
hw=np.zeros(n)
for a0,b0 in [(7.35,7.6),(7.66,7.95)]:
    i0,i1=int(a0*SR),int(b0*SR);tt=np.arange(i1-i0)/SR;hw[i0:i1]+=bp(rng.standard_normal(i1-i0),1200,4200)*np.abs(np.sin(np.pi*tt/(b0-a0)))**1.3*0.05
mix=hw+wh+m+hush+wind+breath+rus+voice
mix*=np.minimum(1,t/0.3)*np.minimum(1,(D-t)/1.2)
mix=mix/np.abs(mix).max()*0.9
wavfile.write(sys.argv[1],SR,(mix*32767).astype(np.int16))
print('ok')
