# I Am Dougie ep5 "PUSH": street hum, strut riff, door rattles on every yank, grunts, sign sting, "!" boing, tiptoe
# pizzicato, whoosh + free door squeak, CRASH (stand, plates, cutlery), door closer thud, café waltz inside, rattles again.
# (helpers copied from ep4) I Am Dougie ep4 "Flat-Pack" sound: room tone + clock tick, a cocky strutting bassoon-ish riff, paper flutter + slap when the
# booklet lands, a frantic build cloud (hammer bangs, drill whine, boings, screw pings), a proud "ta-da" chord, a suspicious
# pizzicato + gulp at the leftover pile, a whistled tune while he sweeps, a long wood creak, a falling whistle, a big CRASH
# with rattles, silence, then a wobbly kazoo-ish fanfare for the thumbs-up. All synthesised.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 17.0; N = int(SR * DUR)
rng = np.random.default_rng(55)
L = np.zeros(N); R = np.zeros(N)
def add(s, t0, g=1.0, pan=0.0):
    i = int(t0 * SR); s = s[:max(0, N - i)]
    l, r = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414
    L[i:i + len(s)] += s * g * l; R[i:i + len(s)] += s * g * r
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hit(d, a, b, decay): n = int(d * SR); return bp(rng.standard_normal(n), a, b) * np.exp(-np.arange(n) / SR * decay)
def tone(f, d, decay=6): tt = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * tt) * np.exp(-tt * decay)
def sweep(f0, f1, d, decay=3): tt = np.arange(int(d * SR)) / SR; f = f0 + (f1 - f0) * tt / d; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * decay)
def pluck(f, d=0.5): tt = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt * 9)
def reed(f, d, vib=0.0):
    tt = np.arange(int(d * SR)) / SR; ff = f * (1 + vib * np.sin(2 * np.pi * 6 * tt))
    s = sum(np.sin(2 * np.pi * h * np.cumsum(ff) / SR) / h ** 1.2 for h in range(1, 8)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    return lp(s, 1800)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)

# street ambience: soft traffic hum + a distant bird or two
L += lp(rng.standard_normal(N), 260) * 0.012; R += lp(rng.standard_normal(N), 260) * 0.012
for t0 in (1.2, 6.0): add(sweep(3200, 4200, 0.12, 10), t0, 0.03, 0.7); add(sweep(3600, 4600, 0.1, 10), t0 + 0.16, 0.025, 0.7)
# cocky little strut riff as he grabs the bar
for k, (m, d) in enumerate([(48, .2), (52, .2), (55, .35)]): add(reed(mtof(m), d * 0.9), 0.05 + [0, .2, .4][k], 0.1)
# door rattles while he pulls: glass + latch clacks on each yank (0.5–5.4), harder in the foot-on-frame shot
def rattle(t0, g): add(hit(0.05, 1500, 6000, 70), t0, g, -0.3); add(hit(0.07, 200, 1200, 40), t0 + 0.01, g * 0.8, -0.3)
tt = 0.55
while tt < 5.35:
    rattle(tt, 0.22 if tt < 3.3 else 0.32); tt += (2 * np.pi / 18) / 2 if tt < 3.3 else (2 * np.pi / 22) / 2
# straining grunts: a low wobbling reed swell
for t0, d in ((0.9, 1.2), (2.5, 0.8), (3.4, 1.8)): add(reed(mtof(41), d, 0.04) * np.hanning(int(d * SR))[:int(d * SR)], t0, 0.1)
# CU on the sign: a sting; realisation "!" boing
add(tone(880, 0.6, 3) + 0.5 * tone(1320, 0.6, 3), 5.45, 0.08)
add(sweep(300, 900, 0.25, 6), 6.35, 0.18)
# backs up: tiptoe pizzicato; crouch: a stretched-string tension rise
for k, m in enumerate([60, 62, 64, 65]): add(pluck(mtof(m)), 7.35 + k * 0.16, 0.12)
add(sweep(200, 520, 0.4, 0.5), 8.0, 0.06)
# the charge: whoosh — the door swings open with no resistance (a light squeak), he flies through
n = int(0.45 * SR); add(bp(rng.standard_normal(n), 500, 3500) * np.hanning(n), 8.4, 0.35, 0.3)
add(sweep(1200, 1700, 0.15, 8), 8.76, 0.08, -0.2)
add(sweep(900, 300, 0.4, 1), 8.85, 0.08)
# CRASH 9.15: stand, plates, cutlery
n = int(1.3 * SR); add(lp(rng.standard_normal(n), 800) * np.exp(-np.arange(n) / SR * 3.5), 9.15, 0.8)
add(hit(0.5, 60, 400, 6), 9.15, 0.7); add(hit(0.4, 1500, 7000, 9), 9.17, 0.3)
for k in range(12): add(tone(2400 + rng.uniform(-500, 1200), 0.25, 16), 9.25 + k * 0.06 + rng.uniform(0, 0.04), 0.06, rng.uniform(-0.6, 0.6))
# the door closer swings it shut: soft thud + latch click, then a lone spoon spinning down
add(hit(0.15, 120, 900, 20), 9.9, 0.35); add(hit(0.03, 2000, 6000, 120), 9.92, 0.12)
for k in range(6): add(tone(3000, 0.08, 30), 10.1 + k * 0.05 * (1 - k * 0.12), 0.04)
# inside: café music (a tinny little waltz), the PUSH rattles again
for k, m in enumerate([67, 71, 74, 72, 71, 69, 67, 66, 67, 71, 74, 79, 78, 76, 74]):
    add(reed(mtof(m), 0.32) * 0.6, 10.85 + k * 0.4, 0.04, 0.4)
tt = 10.95
while tt < 13.55: rattle(tt, 0.18); tt += (2 * np.pi / 20) / 2
add(tone(880, 0.6, 3) + 0.5 * tone(1320, 0.6, 3), 12.65, 0.07)
add(sweep(600, 420, 0.5, 2), 13.65, 0.06)   # deadpan stare: a sad slide
tt = 15.05
while tt < 16.6: rattle(tt, 0.3); tt += (2 * np.pi / 20) / 2
add(reed(mtof(40), 1.2, 0.05) * np.hanning(int(1.2 * SR)), 15.1, 0.1)
t = np.arange(N) / SR
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
wavfile.write('audio_push.wav', SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
