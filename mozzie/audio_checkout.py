# I Am Dougie ep13 "Self-Checkout" sound: supermarket hum + soft jingle muzak, strut riff, scanner beep, carton thunks, error BEEP BEEPs vs the "place item" boop (faster and faster), strain reeds, hop whoosh + THUMP, "item detected" chime, "!" sting, kazoo thumbs-up, wilt.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 12.8; N = int(SR * DUR)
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
# room tone: fridge hum + crowd hush
L += lp(rng.standard_normal(N), 400) * 0.012; R += lp(rng.standard_normal(N), 400) * 0.012
hum = np.sin(2 * np.pi * 100 * t) * 0.006 + np.sin(2 * np.pi * 200 * t) * 0.003; L += hum; R += hum
# muzak: a soft music-box jingle in the store speakers (C-Am-F-G), quiet, low-passed
mel = [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 79, 77, 76, 74]
for k in range(int(DUR / 0.4)):
    m = mel[k % len(mel)]; add(lp(tone(mtof(m), 0.5, 7), 3000), k * 0.4, 0.035, 0.4)
    if k % 4 == 0: add(lp(tone(mtof([48, 45, 41, 43][(k // 4) % 4]), 1.6, 2), 600), k * 0.4, 0.05, 0.4)
def thunk(): return hit(0.08, 120, 1200, 40)
def err(): return np.concatenate([beep(880, 0.11), np.zeros(int(0.05 * SR)), beep(660, 0.16)])
def boop(): return np.concatenate([beep(520, 0.09), np.zeros(int(0.03 * SR)), beep(440, 0.12)]) * 0.8
# cocky strut riff
tt0 = 0.1
for m, d in [(48, .18), (52, .18), (55, .18), (60, .32)]: add(reed(mtof(m), d * 0.9), tt0, 0.09); tt0 += d
# scan beep, carton onto the plate, first error
add(beep(1850, 0.12), 1.45, 0.16, -0.3)
add(thunk(), 2.08, 0.3, 0.2)
add(err(), 2.15, 0.16, -0.3); add(err(), 2.85, 0.13, -0.3)
add(hit(0.04, 1000, 6000, 60), 2.2, 0.25); add(reed(mtof(72), 0.3, 0.03), 2.2, 0.08)
# on / off: lift -> "place item" boop, put -> thunk + BEEP BEEP
for tl, tp in [(3.5, 4.1), (4.5, 4.8), (5.05, 5.25)]:
    add(boop(), tl + 0.12, 0.14, -0.3); add(thunk(), tp + 0.1, 0.3, 0.2); add(err(), tp + 0.12, 0.16, -0.3)
for k, m in enumerate([43, 44, 46, 48, 50]): add(reed(mtof(m), 0.3, 0.02), 3.5 + k * 0.42, 0.06)
# the hop up + THUMP on the plate (scale rattle)
add(sweep(300, 900, 0.35, 2), 5.62, 0.12)
add(hit(0.25, 50, 300, 14), 6.0, 0.8, 0.3); add(tone(70, 0.3, 10), 6.0, 0.3, 0.3)
for k in range(6): add(hit(0.015, 2000, 7000, 200), 6.03 + k * 0.05, 0.1, 0.3)
# item detected: a bright two-note chime, then the boop! on the CU
add(tone(1318, 0.4, 6), 6.15, 0.12, -0.3); add(tone(1047, 0.6, 5), 6.33, 0.12, -0.3)
add(beep(988, 0.1), 6.55, 0.12, -0.3)
# the "!" sting
add(hit(0.04, 1000, 6000, 60), 7.8, 0.35); add(reed(mtof(72), 0.35, 0.03), 7.8, 0.12); add(reed(mtof(79), 0.35, 0.03), 7.8, 0.08)
# assistance call bell
add(tone(784, 0.6, 4), 9.2, 0.06, 0.5); add(tone(659, 0.8, 4), 9.45, 0.06, 0.5)
# wobbly kazoo thumbs-up + wilt
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 - 0.03 * tt)
    s2 = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    add(bp(s2, 300, 2500), 8.8 + [0, .24, .48][k], 0.07)
add(sweep(700, 250, 0.6, 1.2), 10.62, 0.06)
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
