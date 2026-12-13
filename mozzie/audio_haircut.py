# I Am Dougie ep8 "Home Haircut" sound: cocky reed riff, the egg's tok in the bowl, dial ratchet to MAX, relay clunk + microwave
# hum, a creeping suspense reed with the egg ticking faster, DING, a smug two-note, a trembling tremolo, the POP (crack + wet splat +
# shell tinkles), drip plops + blinks, a low reed over the carton, the "!" sting, the wobbly kazoo thumbs-up and a drip on the thumb.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 15.5; N = int(SR * DUR)
rng = np.random.default_rng(88)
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
def beep(f, d=0.07): tt = np.arange(int(d * SR)) / SR; return np.sign(np.sin(2 * np.pi * f * tt)) * 0.5 * np.minimum(1, tt / 0.004) * np.minimum(1, (d - tt) / 0.01)
def reed(f, d, vib=0.0):
    tt = np.arange(int(d * SR)) / SR; ff = f * (1 + vib * np.sin(2 * np.pi * 6 * tt))
    s = sum(np.sin(2 * np.pi * h * np.cumsum(ff) / SR) / h ** 1.2 for h in range(1, 8)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    return lp(s, 1800)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
t = np.arange(N) / SR
# room tone + ventilation hum
L += lp(rng.standard_normal(N), 400) * 0.012; R += lp(rng.standard_normal(N), 400) * 0.012
L += np.sin(2 * np.pi * 60 * t) * 0.006; R += np.sin(2 * np.pi * 60 * t) * 0.006

def buzz(d, f=118, rough=0.35):
    n = int(d * SR); tt = np.arange(n) / SR; ff = f * (1 + 0.01 * np.sin(2 * np.pi * 7 * tt))
    s = np.sign(np.sin(2 * np.pi * np.cumsum(ff) / SR)) * 0.4 + np.sin(2 * np.pi * 2 * np.cumsum(ff) / SR) * 0.3 + bp(rng.standard_normal(n), 2000, 6000) * rough
    return lp(s, 4500) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.04)
def snip(): return hit(0.03, 2500, 9000, 90)
def plop(): tt = np.arange(int(0.12 * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(400 + 900 * tt / 0.12) / SR) * np.exp(-tt * 30)
# cocky strut riff 0-1.3
seq = [(50, .18), (54, .18), (57, .18), (62, .36), (61, .18), (57, .3)]; tt0 = 0.1
for m, d in seq: add(reed(mtof(m), d * 0.9), tt0, 0.11); tt0 += d
# switch click + buzz on (1.75), stays on through the lane
add(hit(0.02, 1500, 8000, 150), 1.72, 0.35, 0.3)
add(buzz(2.25), 1.75, 0.16, 0.3)
# the lane: the buzz bites (lower, rougher) as it goes through the hair + chopping crunches
b2 = buzz(1.2, 96, 0.8); add(b2, 2.55, 0.14, 0.1)
for k in range(14): add(snip(), 2.6 + k * 0.08 + rng.uniform(0, 0.02), 0.12, 0.1)
for k in range(9): add(hit(0.05, 300, 1500, 40), 2.75 + k * 0.13 + 0.25, 0.05, rng.uniform(-0.4, 0.4))   # clumps landing
# "!" sting 4.1
add(hit(0.04, 1000, 6000, 60), 4.1, 0.35); add(reed(mtof(74), 0.3, 0.03), 4.1, 0.11); add(reed(mtof(81), 0.3, 0.03), 4.1, 0.07)
# the fight cloud 5.0-7.0: frantic buzz, scuffles, boings, snips
n = int(2.0 * SR); tt = np.arange(n) / SR; f = 110 + 30 * np.sin(2 * np.pi * 5 * tt) + 20 * np.sign(np.sin(2 * np.pi * 3 * tt))
fr = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.4 + bp(rng.standard_normal(n), 1500, 7000) * 0.5
add(lp(fr, 4500) * np.minimum(1, tt / 0.03) * np.minimum(1, (2.0 - tt) / 0.05), 5.0, 0.15)
for k in range(16): add(hit(0.06, 200, 2500, 30), 5.05 + k * 0.12 + rng.uniform(0, 0.04), 0.18, rng.uniform(-0.6, 0.6))
for t0 in (5.5, 6.3): add(sweep(300, 900, 0.18, 6), t0, 0.06)
# poof + silence, then the TING glint 7.25
add(hit(0.25, 200, 3000, 14), 7.0, 0.25)
def bell(f, d=1.2): tt = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * f * h * tt) * np.exp(-tt * (3 + h * 2)) / h for h in (1, 2.76, 5.4))
add(bell(2093), 7.25, 0.12, -0.2)
add(reed(mtof(62), 0.2), 7.6, 0.08); add(reed(mtof(69), 0.4), 7.85, 0.08)    # smug two-note
# the last hair: short buzz + a snip, then a slow falling whistle
add(hit(0.02, 1500, 8000, 150), 8.7, 0.3, 0.3); add(buzz(0.5), 8.72, 0.13, 0.3); add(snip(), 8.95, 0.3, 0.2)
n = int(0.95 * SR); tt = np.arange(n) / SR; wf = 1400 - 700 * tt / 0.95 + 60 * np.sin(2 * np.pi * 3.5 * tt)
add(np.sin(2 * np.pi * np.cumsum(wf) / SR) * np.minimum(1, tt / 0.05) * np.minimum(1, (0.95 - tt) / 0.1), 9.0, 0.035)
# the barber opens: CLICK of the light switch, door bell jingle, a happy little shop tune (muffled, across the street)
add(hit(0.03, 800, 6000, 90), 9.9, 0.3, -0.5)
for k, f0 in enumerate([2637, 3136, 2637, 3520]): add(bell(f0, 0.6), 10.0 + k * 0.07, 0.05, -0.5)
for k, (m, d) in enumerate([(67, .2), (71, .2), (74, .2), (79, .45)]): add(lp(reed(mtof(m), d), 1200), 10.25 + [0, .22, .44, .66][k], 0.05, -0.5)
# the sign: a low sad reed
add(reed(mtof(43), 1.0, 0.01), 10.7, 0.07)
# realisation "!" 11.9 + clippers clonk on the floor (~12.4)
add(hit(0.04, 1000, 6000, 60), 11.9, 0.35); add(reed(mtof(72), 0.35, 0.03), 11.9, 0.12); add(reed(mtof(79), 0.35, 0.03), 11.9, 0.08)
add(hit(0.1, 150, 2000, 30), 12.42, 0.45, 0.3); add(tone(900, 0.2, 25), 12.42, 0.06, 0.3); add(hit(0.05, 300, 3000, 50), 12.6, 0.2, 0.3)
# wobbly kazoo thumbs-up 13.3
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 - 0.03 * tt)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    add(bp(s, 300, 2500), 13.3 + [0, .24, .48][k], 0.07)
add(sweep(700, 250, 0.6, 1.2), 14.45, 0.06)                                                  # thumb wilts
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
