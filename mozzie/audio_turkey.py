# I Am Dougie ep17 "The Turkey" sound: festive strut riff, dial ratchet to MAX, oven hum + crackles rising, DING, FWOOMF smoke + coughs,
# tok tok on the charcoal, krk, an icy tink + shimmer as the frozen inside shows, "!" sting, kazoo thumbs-up, wilt.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 13.3; N = int(SR * DUR)
rng = np.random.default_rng(171)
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
# room tone + fridge hum
L += lp(rng.standard_normal(N), 400) * 0.012; R += lp(rng.standard_normal(N), 400) * 0.012
L += np.sin(2 * np.pi * 60 * t) * 0.006; R += np.sin(2 * np.pi * 60 * t) * 0.006
# cocky festive strut 0–1.3 (jingle-ish reed riff)
seq = [(55, .15), (59, .15), (62, .15), (67, .3), (66, .15), (62, .3)]; tt0 = 0.1
for m, d in seq: add(reed(mtof(m), d * 0.9), tt0, 0.11); tt0 += d
for k in range(6): add(hit(0.04, 5000, 11000, 60), 0.1 + k * 0.2, 0.05, 0.2)        # sleigh-bell taps on the beat
# CU label: a smug little "hm" two-note
add(reed(mtof(64), 0.18), 1.45, 0.07); add(reed(mtof(59), 0.3), 1.65, 0.07)
# the dial cranked to MAX: ratchet clicks + beep
for k in range(12): add(hit(0.02, 1500, 7000, 140), 2.75 + k * 0.042, 0.25, 0.4)
add(beep(1800, 0.06), 3.3, 0.05, 0.4); add(beep(2400, 0.06), 3.38, 0.05, 0.4)
# on: relay clunk, fan hum + element sizzle rising, fat crackles getting busier and darker until the DING
add(hit(0.12, 60, 500, 25), 3.6, 0.5, 0.3)
n = int((6.8 - 3.6) * SR); tt = np.arange(n) / SR; ramp = tt / tt[-1]
hum = np.sin(2 * np.pi * 100 * tt) * 0.4 + bp(rng.standard_normal(n), 300, 2500) * 0.25 + bp(rng.standard_normal(n), 3000, 9000) * (0.05 + 0.25 * ramp ** 2)
add(lp(hum, 6000) * np.minimum(1, tt / 0.1) * np.minimum(1, (tt[-1] - tt) / 0.05), 3.6, 0.13, 0.35)
tk = 4.2
while tk < 6.75:
    add(hit(0.01, 1500, 8000, 300), tk, 0.12 + 0.25 * (tk - 4.2) / 2.5, 0.35 + rng.uniform(-0.1, 0.1)); tk += rng.uniform(0.03, 0.18) * (1.4 - (tk - 4.2) / 2.5)
# suspense: a reed creeping up, then a worried wobble
for k, m in enumerate([45, 46, 47, 48, 49, 50]): add(reed(mtof(m), 0.45, 0.01), 4.0 + k * 0.45, 0.06, -0.2)
add(reed(mtof(52), 0.5, 0.05), 6.3, 0.07, -0.2)
# DING
def bell(f, d=1.4): tt = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * f * h * tt) * np.exp(-tt * (3 + h * 2)) / h for h in (1, 2.76, 5.4))
add(bell(1568), 6.8, 0.25, 0.3)
add(hit(0.07, 200, 2500, 45), 7.15, 0.3, 0.3)                                                 # handle clack
# FWOOMF: the door swings, a low whoosh of smoke + a puff
n = int(0.9 * SR); tt = np.arange(n) / SR; env = np.minimum(1, tt / 0.03) * np.exp(-tt * 4)
add(lp(rng.standard_normal(n), 500) * env * 1.2 + bp(rng.standard_normal(n), 400, 2500) * env * 0.4, 7.25, 0.9, 0.1)
# coughs (short throaty noise bursts)
for c0 in (7.65, 7.85, 8.0): n = int(0.13 * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 250, 1800) * np.exp(-tt * 22) * (1 + 0.6 * np.sin(2 * np.pi * 140 * tt)), c0, 0.35, -0.1)
# tok tok: hard hollow knocks on the charcoal crust
for c0 in (8.5, 8.9): add(hit(0.06, 300, 2500, 70) + tone(420, 0.06, 60) * 0.6, c0, 0.55, -0.3)
# krk: the crust cracks
for k in range(9): add(hit(0.012, 1500, 9000, 260), 9.05 + k * 0.022 + rng.uniform(0, 0.01), 0.35, -0.3)
# tink: the frozen chunk lands; an icy shimmer as the inside shows
add(tone(3300, 0.35, 14), 9.42, 0.14, -0.2); add(tone(4950, 0.25, 20), 9.42, 0.056, -0.2)
for k in range(8): add(tone(5200 + 1600 * rng.uniform(), 0.18, 22), 9.5 + k * 0.06, 0.025, rng.uniform(-0.5, 0.5))
# the "!" sting
add(hit(0.04, 1000, 6000, 60), 10.05, 0.35); add(reed(mtof(72), 0.35, 0.03), 10.05, 0.12); add(reed(mtof(79), 0.35, 0.03), 10.05, 0.08)
# wobbly kazoo thumbs-up + the wilt
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 - 0.03 * tt)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    add(bp(s, 300, 2500), 11.1 + [0, .24, .48][k], 0.07)
add(sweep(700, 250, 0.6, 1.2), 11.8, 0.06)
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
