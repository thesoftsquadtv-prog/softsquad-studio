# I Am Dougie ep6 "Gym Day 1" sound: gym room tone + fan hum, a cocky strut riff, 20 rising console beeps + a MAX double
# beep, the treadmill motor whining up to max and droning on, frantic footstep patter + a panicky reed run, a whoosh, a
# rubbery CRASH with a shower of ball boings, a sad two-note display chime (0.3 kcal), a wobbly kazoo thumbs-up, a shelf
# squeak, a falling whistle, a hollow BONK, then dizzy tweets. All synthesised.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 17.0; N = int(SR * DUR)
rng = np.random.default_rng(66)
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
# cocky strut riff 0–2.6
seq = [(45, .2), (48, .2), (52, .2), (55, .4), (53, .2), (52, .2), (48, .2), (50, .5)]; tt0 = 0.1
for m, d in seq: add(reed(mtof(m), d * 0.9), tt0, 0.11); tt0 += d
# 20 console beeps climbing, then MAX double beep
for k in range(20): add(beep(900 + k * 45), 0.3 + k * 0.16, 0.06, 0.5)
for k in range(3): add(beep(2000, 0.09), 3.5 + k * 0.14, 0.07, 0.3)
# treadmill motor: whines up at 3.95 and drones on
n = N - int(3.95 * SR); tt = np.arange(n) / SR; f = 70 + 160 * np.minimum(1, tt / 0.35)
mot = (((np.cumsum(f) / SR) % 1) - 0.5) * 0.6 + 0.4 * np.sin(2 * np.pi * np.cumsum(f * 3) / SR)
mot = lp(mot, 1500) + bp(rng.standard_normal(n), 800, 3000) * 0.15
env = np.minimum(1, tt / 0.15) * (1 - 0.45 * np.clip((tt - 5.5) / 1.0, 0, 1))
add(mot * env, 3.95, 0.12, 0.35)
add(hit(0.15, 80, 600, 20), 3.95, 0.5)                       # the belt jolt
# frantic footsteps on the belt (8/s) + a panicky reed run
for k in range(int((8.75 - 4.05) * 6)): add(hit(0.06, 90, 900, 45), 4.0 + k / 6 + rng.uniform(0, 0.01), 0.32, 0.1 * (-1) ** k)
for k in range(28):
    m = [57, 59, 60, 62, 64, 62, 60, 59][k % 8] + (k // 8) * 2
    add(reed(mtof(m), 0.15, 0.02), 4.35 + k * 0.155, 0.075, -0.2)
add(sweep(300, 900, 0.7, 0.8), 8.0, 0.05)                    # rising panic
# flung off: whoosh, then the crash + ball boings
add(bp(rng.standard_normal(int(0.6 * SR)), 400, 3000) * np.hanning(int(0.6 * SR)), 8.75, 0.3, -0.4)
n = int(1.0 * SR); add(lp(rng.standard_normal(n), 600) * np.exp(-np.arange(n) / SR * 4), 9.4, 0.7, -0.4)
add(hit(0.5, 50, 300, 7), 9.4, 0.9, -0.4); add(hit(0.25, 1500, 6000, 12), 9.42, 0.2, -0.4)
for k, t0 in enumerate([9.5, 9.62, 9.78, 9.95, 10.15, 10.4, 10.7, 11.05]):
    f0 = 140 + rng.uniform(0, 120); add(sweep(f0, f0 * 2.4, 0.3, 6), t0, 0.25 * (0.85 ** k), rng.uniform(-0.6, 0.4))
    add(hit(0.05, 80, 600, 60), t0, 0.3 * (0.85 ** k), -0.2)
# display chime: sad two notes (0.3 kcal)
add(beep(1320, 0.18), 10.7, 0.05); add(beep(990, 0.35), 10.92, 0.05)
# wobbly kazoo thumbs-up 12.5
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .55)]):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 - 0.03 * tt)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    add(bp(s, 300, 2500), 12.55 + [0, .24, .48][k], 0.07)
# the last ball wobbling on its shelf: rubber squeaks
for k in range(4): add(sweep(900 + 80 * (k % 2), 700, 0.1, 10), 13.55 + k * 0.2, 0.06, -0.4)
# falling whistle + BONK + boing
add(sweep(1500, 500, 0.6, 0.6), 14.4, 0.07, -0.2)
add(hit(0.25, 100, 700, 18), 15.0, 0.8); add(tone(180, 0.4, 9), 15.0, 0.5)
add(sweep(150, 420, 0.4, 5), 15.04, 0.3, 0.3)
for k, t0 in enumerate([15.45, 15.85, 16.15]): add(hit(0.05, 80, 600, 60), t0, 0.2 * 0.7 ** k, 0.6)
# dizzy tweets
for k in range(6):
    tt = np.arange(int(0.12 * SR)) / SR; f = 3200 + 900 * np.sin(2 * np.pi * 30 * tt)
    add(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.hanning(len(tt)), 15.2 + k * 0.2, 0.05, [-0.5, 0.5][k % 2])
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
wavfile.write('/tmp/g/audio_gym.wav', SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
