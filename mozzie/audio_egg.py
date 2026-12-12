# I Am Dougie ep7 "Microwave Egg" sound: cocky reed riff, the egg's tok in the bowl, dial ratchet to MAX, relay clunk + microwave
# hum, a creeping suspense reed with the egg ticking faster, DING, a smug two-note, a trembling tremolo, the POP (crack + wet splat +
# shell tinkles), drip plops + blinks, a low reed over the carton, the "!" sting, the wobbly kazoo thumbs-up and a drip on the thumb.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 15.5; N = int(SR * DUR)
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
# room tone + ventilation hum
L += lp(rng.standard_normal(N), 400) * 0.012; R += lp(rng.standard_normal(N), 400) * 0.012
L += np.sin(2 * np.pi * 60 * t) * 0.006; R += np.sin(2 * np.pi * 60 * t) * 0.006
# cocky strut riff 0–1.9
seq = [(48, .2), (52, .2), (55, .2), (60, .4), (59, .2), (55, .2), (57, .5)]; tt0 = 0.1
for m, d in seq: add(reed(mtof(m), d * 0.9), tt0, 0.11); tt0 += d
add(hit(0.08, 600, 4000, 60), 1.95, 0.35, 0.3); add(tone(1900, 0.25, 18), 1.95, 0.08, 0.3)   # egg into the ceramic bowl: tok
add(hit(0.06, 200, 1500, 50), 2.25, 0.3, 0.3)                                                # door shut (off screen)
for k in range(10): add(hit(0.02, 1500, 7000, 140), 2.78 + k * 0.05, 0.25, 0.4)            # dial ratchet clicks
add(beep(1800, 0.06), 3.3, 0.05, 0.4)
# on: relay clunk, fan hum + magnetron buzz + turntable rattle until the DING
add(hit(0.12, 60, 500, 25), 3.75, 0.5, 0.3)
n = int((7.0 - 3.75) * SR); tt = np.arange(n) / SR
hum = (np.sin(2 * np.pi * 100 * tt) * 0.5 + np.sign(np.sin(2 * np.pi * 120 * tt)) * 0.15 + bp(rng.standard_normal(n), 300, 2500) * 0.25 + 0.08 * np.sin(2 * np.pi * 2 * tt) * bp(rng.standard_normal(n), 2000, 5000))
add(lp(hum, 3000) * np.minimum(1, tt / 0.1) * np.minimum(1, (tt[-1] - tt) / 0.05), 3.75, 0.13, 0.3)
# suspense: slow reed creeping up, egg ticks speeding up from 5.8
for k, m in enumerate([45, 46, 47, 48, 49, 50]): add(reed(mtof(m), 0.5, 0.01), 4.0 + k * 0.5, 0.06, -0.2)
tk = 5.8; gap = 0.3
while tk < 6.95: add(hit(0.015, 2000, 8000, 200), tk, 0.22, 0.25); tk += gap; gap = max(0.06, gap * 0.8)
# DING
def bell(f, d=1.4): tt = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * f * h * tt) * np.exp(-tt * (3 + h * 2)) / h for h in (1, 2.76, 5.4))
add(bell(1568), 7.0, 0.25, 0.3)
add(hit(0.07, 200, 2500, 45), 7.6, 0.3, 0.3)                                                 # latch (door open)
# smug little two-note
add(reed(mtof(60), 0.2), 7.8, 0.08); add(reed(mtof(67), 0.35), 8.05, 0.08)
# the egg trembling in his fingers: rising tremolo + rattle
n = int(0.7 * SR); tt = np.arange(n) / SR; tr = np.sin(2 * np.pi * (500 + 900 * tt) * tt) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 14 * tt))) * tt / 0.7
add(tr, 8.9, 0.05, 0.2)
for k in range(10): add(hit(0.012, 2500, 8000, 250), 8.95 + k * 0.065, 0.18, 0.2)
# POP: sharp crack + wet splat + shell tinkles
add(hit(0.05, 800, 9000, 80), 9.6, 1.0, 0.15); add(hit(0.35, 60, 400, 12), 9.6, 0.8)
n = int(0.5 * SR); sp = lp(rng.standard_normal(n), 1800) * np.exp(-np.arange(n) / SR * 9) * (1 + 0.8 * np.sign(np.sin(2 * np.pi * 31 * np.arange(n) / SR)))
add(sp, 9.62, 0.5)
for k in range(5): add(tone(3000 + 900 * rng.uniform(), 0.08, 40), 9.75 + k * 0.07 + rng.uniform(0, 0.03), 0.06, rng.uniform(-0.6, 0.6))
# silence of shame... drips (plops)
def plop(): tt = np.arange(int(0.12 * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(400 + 900 * tt / 0.12) / SR) * np.exp(-tt * 30)
for t0 in (10.5, 11.25): add(plop(), t0, 0.18, 0.1)
for t0 in (10.6, 11.1): add(sweep(2200, 2600, 0.05, 30), t0, 0.03)                         # blinks
# the carton... and the "!" sting
add(reed(mtof(41), 0.9, 0.01), 11.75, 0.07)
add(hit(0.04, 1000, 6000, 60), 12.7, 0.35); add(reed(mtof(72), 0.35, 0.03), 12.7, 0.12); add(reed(mtof(79), 0.35, 0.03), 12.7, 0.08)
# wobbly kazoo thumbs-up 13.9
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 - 0.03 * tt)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    add(bp(s, 300, 2500), 13.9 + [0, .24, .48][k], 0.07)
add(plop(), 14.5, 0.2, 0.3)                                                                  # yolk drip lands on the thumb
add(sweep(700, 250, 0.6, 1.2), 14.55, 0.06)                                                  # thumb wilts
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
