# I Am Dougie ep18 "Dry Clean Only" sound: strut riff, woolly stuffing whumps, door THUNK, dial ratchet to 90°, water rush + drum thumping into a spin, suspense reed, BEEP BEEP, music-box plink at the tiny jumper, stretchy squeak + BOING, ta-daa, "!" sting, kazoo thumbs-up, wilt.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 13.0; N = int(SR * DUR)
rng = np.random.default_rng(181)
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
# cocky strut 0–1.4 (reed riff + sleigh-bell taps)
seq = [(55, .15), (59, .15), (62, .15), (67, .3), (66, .15), (62, .3)]; tt0 = 0.1
for m, d in seq: add(reed(mtof(m), d * 0.9), tt0, 0.11); tt0 += d
for k in range(6): add(hit(0.04, 5000, 11000, 60), 0.1 + k * 0.2, 0.05, 0.2)
# stuffing it in: woolly whumps, then the door THUNK + latch
for c0 in (1.65, 1.85, 2.0): add(lp(rng.standard_normal(int(0.12 * SR)), 700) * np.exp(-np.arange(int(0.12 * SR)) / SR * 30), c0, 0.4, 0.3)
add(hit(0.12, 80, 900, 30) + tone(160, 0.12, 30) * 0.5, 2.35, 0.8, 0.3); add(hit(0.03, 2000, 8000, 120), 2.4, 0.3, 0.3)
# dial ratchet to 90° + two beeps
for k in range(10): add(hit(0.02, 1500, 7000, 140), 3.0 + k * 0.045, 0.25, 0.4)
add(beep(1800, 0.06), 3.5, 0.05, 0.4); add(beep(2400, 0.06), 3.58, 0.05, 0.4)
# the machine: water rush, then a drum rumble that speeds up into a thumping spin with a rattle
n = int(1.0 * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 400, 3000) * np.minimum(1, tt / 0.2) * np.minimum(1, (1 - tt) / 0.3), 3.7, 0.12, 0.4)
n = int((6.7 - 3.75) * SR); tt = np.arange(n) / SR; sp = np.minimum(1, tt / 1.2); fr = 1.5 + 3.5 * sp
ph = 2 * np.pi * np.cumsum(fr) / SR; thump = np.maximum(0, np.sin(ph)) ** 6
rum = lp(rng.standard_normal(n), 180) * (0.5 + thump) + np.sin(2 * np.pi * 55 * tt) * 0.3 * thump + bp(rng.standard_normal(n), 2000, 6000) * 0.08 * thump
add(rum * np.minimum(1, tt / 0.2) * np.minimum(1, (tt[-1] - tt) / 0.1), 3.75, 0.35, 0.4)
# suspense reed creeping up as it shrinks, worried wobble
for k, m in enumerate([45, 46, 47, 48, 49, 50]): add(reed(mtof(m), 0.4, 0.01), 4.3 + k * 0.38, 0.06, -0.2)
add(reed(mtof(52), 0.5, 0.05), 6.2, 0.07, -0.2)
# BEEP BEEP (end of cycle), door click + creak
for k in range(3): add(beep(2200, 0.12), 6.7 + k * 0.18, 0.08, 0.4)
add(hit(0.05, 1500, 6000, 80), 7.0, 0.3, 0.35); add(sweep(500, 300, 0.25, 4) * 0.5, 7.05, 0.1, 0.35)
# the reveal of the tiny jumper: a tiny music-box plink
add(tone(2093, 0.4, 8), 7.85, 0.1); add(tone(1568, 0.5, 6), 8.0, 0.08)
# pulling it on: a long stretchy squeak, then BOING
tt = np.arange(int(0.45 * SR)) / SR; f = 500 + 900 * tt / 0.45; add(bp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 400, 3000) * np.minimum(1, tt / 0.05) * 0.5, 9.0, 0.08)
tt = np.arange(int(0.6 * SR)) / SR; add(np.sin(2 * np.pi * (180 + 60 * np.sin(2 * np.pi * 9 * tt) * np.exp(-tt * 4)) * tt) * np.exp(-tt * 5), 9.45, 0.4)
# ta-daa (two reed notes)
add(reed(mtof(67), 0.16), 9.75, 0.1); add(reed(mtof(72), 0.4, 0.02), 9.93, 0.11)
# the "!" sting at the label
add(hit(0.04, 1000, 6000, 60), 10.65, 0.35); add(reed(mtof(72), 0.35, 0.03), 10.65, 0.12); add(reed(mtof(79), 0.35, 0.03), 10.65, 0.08)
# wobbly kazoo thumbs-up + the wilt
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 - 0.03 * tt)
    s2 = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    add(bp(s2, 300, 2500), 11.7 + [0, .24, .48][k], 0.07)
add(sweep(700, 250, 0.6, 1.2), 12.1, 0.06)
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
