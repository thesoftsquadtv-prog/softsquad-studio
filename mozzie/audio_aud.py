# Casting-day audition sound: jingles, clapper clacks, babble voices per character, fly buzz, slap, slurp,
# an awkward cricket, a skid, the backdrop crash and muffled babble. All synthesised.
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 37.0; N = int(SR * DUR)
rng = np.random.default_rng(5)
L = np.zeros(N); R = np.zeros(N); T = np.arange(N) / SR
def add(s, t0, g=1.0, pan=0.0):
    i = int(t0 * SR); s = s[:max(0, N - i)]
    l, r = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414
    L[i:i + len(s)] += s * g * l; R[i:i + len(s)] += s * g * r
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def tone(f, d, decay=6, h=(1, .3, .1)):
    t = np.arange(int(d * SR)) / SR; return sum(a * np.sin(2 * np.pi * f * (k + 1) * t) for k, a in enumerate(h)) * np.exp(-t * decay)
def hit(d, a, b, decay): n = int(d * SR); return bp(rng.standard_normal(n), a, b) * np.exp(-np.arange(n) / SR * decay)
def pm(*a):
    n = max(len(x) for x in a); o = np.zeros(n)
    for x in a: o[:len(x)] += x
    return o

# room tone
L += lp(rng.standard_normal(N), 300) * 0.01; R += lp(rng.standard_normal(N), 300) * 0.01
# jingles (piano-ish), intro + end
for t0, f in [(0.3, 523), (0.55, 659), (0.8, 784), (1.1, 1047), (1.6, 784), (1.9, 1047)]: add(tone(f, 0.9, 5), t0, 0.08)
for t0, f in [(33.7, 784), (34.0, 880), (34.3, 784), (34.6, 659), (35.0, 587), (35.4, 659), (35.9, 784)]: add(tone(f, 1.0, 4), t0, 0.08)
# clapper: whoosh in, clack
for t0 in (2.5, 12.5, 23.0):
    n = int(0.35 * SR); add(bp(rng.standard_normal(n), 300, 2500) * np.sin(np.pi * np.arange(n) / n), t0, 0.05)
    add(pm(hit(0.08, 1200, 6000, 60) * 1.5, tone(900, 0.08, 60)), t0 + 0.5, 0.7)

def babble(a, b, base, rate, pan, g=0.13, muffle=False, var=(1, 1.12, 1.26, 0.9, 1.5)):
    t = a + 0.05
    while t < b:
        d = rng.uniform(0.6, 1.1) / rate; f = base * rng.choice(var)
        tt = np.arange(int(d * SR)) / SR
        s = (np.sin(2 * np.pi * f * tt) + 0.45 * np.sin(2 * np.pi * 2 * f * tt) + 0.2 * np.sin(2 * np.pi * 3 * f * tt)) * np.sin(np.pi * tt / d)
        if muffle: s = lp(s, 400) * 1.8
        add(s, t, g, pan); t += d + rng.uniform(0.01, 0.05)
# director off-screen right
babble(5.0, 6.4, 170, 7, 0.6); babble(16.4, 17.8, 170, 7, 0.6)
# Dougie (mid, quick, nervous)
babble(7.0, 8.4, 260, 11, 0); babble(10.9, 12.1, 250, 6, 0)
# Gary (very low, slow)
babble(19.4, 20.8, 115, 4.5, 0, 0.16, var=(1, 0.95, 1.05))
# Kev (high, fast) + muffled under the sheet
babble(25.2, 27.0, 380, 14, 0.1); babble(30.0, 31.6, 300, 8, 0.1, 0.2, muffle=True)

# fly buzz
def buzz(a, b, v, pan):
    n = int((b - a) * SR); tt = np.arange(n) / SR
    f = 230 + 30 * np.sin(2 * np.pi * 9 * tt); ph = np.cumsum(f) / SR; s = bp(2 * (ph % 1) - 1, 200, 3000)
    add(s * np.interp(tt, np.linspace(0, b - a, len(v)), v), a, 1.0, pan)
buzz(8.4, 9.15, [0.05, 0.2, 0.35], 0.4); buzz(10.0, 11.0, [0.3, 0.15, 0.02], 0.5)
add(tone(392, 0.7, 6), 9.2, 0.1)                                   # the cross-eyed pause
add(pm(hit(0.14, 700, 6000, 30) * 1.6, tone(170, 0.15, 30)), 10.0, 0.8)   # SLAP
n = int(0.6 * SR); tb = np.arange(n) / SR
add(np.sin(2 * np.pi * np.cumsum(240 + 120 * np.sin(2 * np.pi * 9 * tb) * np.exp(-tb * 3)) / SR) * np.exp(-tb * 4), 10.03, 0.2)
for k in range(7):
    tc = 10.2 + k * 0.27; f0 = [2600, 3100, 2800][k % 3]; m = int(0.09 * SR); t2 = np.arange(m) / SR
    add(np.sin(2 * np.pi * np.cumsum(f0 + 900 * t2 / 0.09) / SR) * np.sin(np.pi * t2 / 0.09), tc, 0.05, [-0.5, 0.5, 0][k % 3])

# Gary: an awkward cricket while he "looks excited", then a long slurp
for k in range(6):
    m = int(0.05 * SR); t3 = np.arange(m) / SR
    add(np.sin(2 * np.pi * 4300 * t3) * np.sin(np.pi * t3 / 0.05) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 60 * t3))), 18.3 + (k // 3) * 0.5 + (k % 3) * 0.07, 0.04, 0.6)
n = int(0.9 * SR); t4 = np.arange(n) / SR
sl = bp(rng.standard_normal(n), 600, 2600) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 7 * t4))) * np.sin(np.pi * t4 / 0.9)
add(sl, 21.35, 0.14)

# Kev: skid in, creak as he leans, crash, ding of the thumb
n = int(0.5 * SR); t5 = np.arange(n) / SR
add(bp(rng.standard_normal(n), 1500, 5000) * np.exp(-t5 * 5), 24.6, 0.18, 0.2)
n = int(0.6 * SR); t6 = np.arange(n) / SR
cr = bp((np.mod(np.cumsum(30 + 10 * t6) / SR, 1) < 0.03).astype(float), 300, 1800)
add(cr * np.sin(np.pi * t6 / 0.6), 27.9, 0.5, 0.3)
add(pm(lp(hit(0.6, 40, 900, 6), 600) * 2.5, hit(0.35, 800, 6000, 9)), 29.0, 0.8)
for k in range(4): add(hit(0.06, 800, 4000, 50), 29.15 + k * 0.11 + rng.uniform(0, 0.05), 0.3, rng.uniform(-0.5, 0.5))
add(tone(1568, 0.6, 6), 29.75, 0.08)

f = np.clip(T / 0.3, 0, 1) * np.clip((DUR - T) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
sf.write('audio_aud.wav', np.stack([L, R], 1) / pk * 0.85, SR, subtype='PCM_16')
print('ok')
