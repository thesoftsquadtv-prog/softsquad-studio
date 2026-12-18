# I Am Dougie ep12 "The Leaky Tap" sound: drip plips, strut riff, wrench errk, strain groan, SNAP, geyser roar (hiss under his hand, muffled in the flood), butt thump + CLANG, PSSSHH, FWOOSH, flood bassoon + sloshes, "!" sting, kazoo thumbs-up, wilt, blub blub.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 14.5; N = int(SR * DUR)
rng = np.random.default_rng(77)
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
# room tone
L += lp(rng.standard_normal(N), 400) * 0.012; R += lp(rng.standard_normal(N), 400) * 0.012
def plip(f=1400): tt = np.arange(int(0.1 * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(f * (1 + 1.5 * tt / 0.1)) / SR) * np.exp(-tt * 45)
def plop(): tt = np.arange(int(0.12 * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(400 + 900 * tt / 0.12) / SR) * np.exp(-tt * 30)
# the drip: a plip every 0.8 s as the drop lands in the basin (u = 0.45 of each cycle) until the snap
tk = -0.3 + 0.8 * 0.45
while tk < 3.6:
    if tk > 0: add(plip(1300 + 200 * rng.uniform()), tk, 0.2, -0.3)
    tk += 0.8
# cocky strut riff
tt0 = 0.1
for m, d in [(48, .2), (52, .2), (55, .2), (60, .35), (58, .3)]: add(reed(mtof(m), d * 0.9), tt0, 0.1); tt0 += d
# wrench on, ratchet + errk squeak at the crank
add(hit(0.05, 1500, 6000, 70), 1.45, 0.3, -0.2)
add(sweep(900, 1400, 0.45, 2) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 38 * np.arange(int(0.45 * SR)) / SR))), 1.95, 0.07, -0.2)
# the strain: rising reed + metal groan + tap rattle
for k, m in enumerate([43, 44, 45, 46]): add(reed(mtof(m), 0.28, 0.02), 2.6 + k * 0.25, 0.07)
n = int(1.0 * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 180, 700) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 7 * tt))) * tt, 2.6, 0.12, -0.2)
for k in range(12): add(hit(0.012, 2500, 8000, 250), 2.9 + k * 0.055, 0.15, -0.2)
# SNAP + the geyser blast (continuous water roar while it runs, muffled under the flood)
add(hit(0.04, 1200, 9000, 90), 3.6, 1.0, -0.2); add(tone(2600, 0.3, 12), 3.6, 0.12, -0.2)
n = N - int(3.62 * SR); tt = np.arange(n) / SR
roar = bp(rng.standard_normal(n), 300, 5000) * np.minimum(1, tt / 0.08)
env = np.ones(n); env[(tt > 1.1) & (tt < 2.28)] = 0.35; env[tt >= 2.88] = 0.55                # under his hand: hiss; in the flood: muffled
roar = roar * env; roar[tt >= 2.88] = lp(roar[tt >= 2.88], 1600)
add(roar, 3.62, 0.16, -0.2)
add(sweep(600, 200, 0.35, 4), 3.62, 0.15)                                                    # whoop as he goes over
add(hit(0.25, 50, 300, 14), 3.95, 0.8); add(tone(70, 0.3, 10), 3.95, 0.3)                   # thump on his butt
for k, f0 in enumerate([2100, 2900, 2500]): add(tone(f0, 0.5, 9), 3.97 + k * 0.03, 0.12, -0.3)   # CLANG
# PSSSHH (spray in his face) + FWOOSH
n = int(1.2 * SR); add(bp(rng.standard_normal(n), 2500, 9000) * np.minimum(1, np.arange(n) / SR / 0.05), 4.7, 0.18, -0.1)
add(hit(0.5, 200, 3000, 4), 5.9, 0.6, -0.1); add(sweep(300, 900, 0.4, 2), 5.9, 0.12)
# the flood: low sad bassoon, sloshes, bubbles
for k, (m, d) in enumerate([(41, .6), (40, .6), (38, 1.0)]): add(reed(mtof(m), d, 0.01), 6.6 + [0, .65, 1.3][k], 0.09)
for t0 in (6.7, 8.0, 9.4, 11.2): add(lp(hit(0.4, 100, 900, 6), 900), t0, 0.25)
add(reed(mtof(53), 0.6, 0.01), 8.6, 0.06)                                                    # the flyer drifts in
# the "!" sting
add(hit(0.04, 1000, 6000, 60), 10.0, 0.35); add(reed(mtof(72), 0.35, 0.03), 10.0, 0.12); add(reed(mtof(79), 0.35, 0.03), 10.0, 0.08)
# wobbly kazoo thumbs-up + wilt
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 - 0.03 * tt)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    add(bp(s, 300, 2500), 11.0 + [0, .24, .48][k], 0.07)
add(sweep(700, 250, 0.6, 1.2), 12.45, 0.06)
# blub blub
for k in range(4): add(plop(), 12.95 + k * 0.18, 0.22, 0.1)
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
