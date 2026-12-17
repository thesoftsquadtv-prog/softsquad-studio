# I Am Dougie ep11 "The Snowball" sound: smug strut, drop, crunching push + rolling snow + grunts, ta-daa, the ball creaks, "!", run + rumble, tumble, THUMP into the fence, dizzy tweets, kazoo thumbs-up, branch lets go, PLOP, "!", wilt.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 13.0; N = int(SR * DUR)
rng = np.random.default_rng(111)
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

def bell(f, d=1.2): tt = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * f * h * tt) * np.exp(-tt * (3 + h * 2)) / h for h in (1, 2.76, 5.4))
def crunch(d=0.12, g=1.0): n = int(d * SR); tt = np.arange(n) / SR; return bp(rng.standard_normal(n), 700, 5000) * (0.4 + 0.6 * (rng.random(n) > 0.7)) * np.exp(-tt * 28) * g
def thud(d=0.35, f0=90): tt = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(f0 * (1 + 0.8 * np.exp(-tt * 25))) / SR) * np.exp(-tt * 9)
def chirp(f0, f1, d=0.09): return sweep(f0, f1, d, 12)
def grunt(f, d): return lp(reed(f, d, 0.05), 700)
# outdoor hush + soft wind
L += lp(rng.standard_normal(N), 500) * 0.01; R += lp(rng.standard_normal(N), 500) * 0.01
wind = bp(rng.standard_normal(N), 250, 1100) * 0.018 * (0.7 + 0.3 * np.sin(2 * np.pi * t / 4.3)); L += wind; R += wind * 0.85
# smug strut 0-0.9 + sleigh-bell shake
tt0 = 0.05
for m, d in [(67, .15), (71, .15), (74, .3), (72, .15), (69, .2)]: add(reed(mtof(m), d * 0.9), tt0, 0.09); tt0 += d
for k in range(8): add(hit(0.05, 5000, 12000, 40), 0.06 + k * 0.11, 0.04, 0.3)
add(thud(0.25, 70) * 0.6 + 0, 0.95, 0.22); add(crunch(0.15), 0.95, 0.25)          # the snowball drops onto the snow
# the push 1.15-3.7: crunching steps, the ball packing snow as it rolls, huffs and grunts
for k in range(11): add(crunch(0.1), 1.2 + k * 0.25, 0.22, -0.2)
i0, i1 = int(1.15 * SR), int(3.75 * SR); n = i1 - i0; tt = np.arange(n) / SR
roll = bp(rng.standard_normal(n), 200, 2500) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 3.1 * tt))) * np.minimum(1, tt / 0.2) * np.minimum(1, (n / SR - tt) / 0.2) * (0.5 + 0.5 * tt / (n / SR))
L[i0:i1] += roll * 0.06; R[i0:i1] += roll * 0.08
for k, x in enumerate(np.arange(1.45, 3.6, 0.5)): add(grunt(110 + k * 6, 0.32) * (1 if k % 2 else 0.8), x, 0.1)
# steps back + ta-daa
for k in range(3): add(crunch(0.1), 3.88 + k * 0.11, 0.2)
add(reed(mtof(67), 0.16), 4.15, 0.09); add(reed(mtof(72), 0.16), 4.32, 0.09); add(reed(mtof(79), 0.45), 4.5, 0.09)
for k in range(6): add(hit(0.05, 5000, 12000, 40), 4.15 + k * 0.08, 0.04)
# crnch... the ball settles and creaks
for k in range(4): add(crunch(0.22, 0.8), 5.0 + k * 0.13, 0.12, 0.4)
add(sweep(140, 90, 0.5, 2) * 0.5, 5.05, 0.08, 0.4)
# "!" sting 5.55
add(hit(0.04, 1000, 6000, 60), 5.55, 0.3); add(reed(mtof(74), 0.3, 0.03), 5.55, 0.1); add(reed(mtof(81), 0.3, 0.03), 5.55, 0.06)
# run 5.8-6.67: fast crunches + the rumble of the ball growing behind him
for k in range(8): add(crunch(0.08), 5.82 + k * 0.11, 0.24, -0.1)
i0, i1 = int(5.55 * SR), int(6.7 * SR); n = i1 - i0; tt = np.arange(n) / SR
rum = lp(rng.standard_normal(n), 160) * (tt / (n / SR)) ** 1.5 * 1.6 + bp(rng.standard_normal(n), 300, 1500) * (tt / (n / SR)) ** 2 * 0.3
L[i0:i1] += rum * 0.25; R[i0:i1] += rum * 0.3
# tumble 6.67-7.3: thumps, whooshes, crunch bursts
for k in range(6): add(thud(0.2, 70 + 15 * k), 6.67 + k * 0.1, 0.22, rng.uniform(-0.4, 0.2)); add(crunch(0.18), 6.7 + k * 0.1, 0.18, rng.uniform(-0.6, 0.2))
for k in range(3): add(sweep(800, 200, 0.25, 4) * bp(rng.standard_normal(int(0.25 * SR)), 300, 3000), 6.7 + k * 0.2, 0.15)
# THUMP 7.3 into the fence: big low thud + wood knock + branch rustle
add(thud(0.6, 55), 7.33, 0.55); add(hit(0.12, 400, 2500, 25), 7.33, 0.3, -0.4); add(crunch(0.3), 7.33, 0.3)
add(bp(rng.standard_normal(int(0.8 * SR)), 2000, 8000) * np.exp(-np.arange(int(0.8 * SR)) / SR * 4), 7.4, 0.04, -0.5)
# dizzy tweets
for k in range(5): add(chirp(2600, 3400), 7.5 + k * 0.22, 0.06, 0.2 * (-1) ** k); add(chirp(3400, 2800), 7.6 + k * 0.22, 0.05)
# shaky kazoo thumbs-up 8.6
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 - 0.03 * tt)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    add(bp(s, 300, 2500), 8.65 + [0, .24, .48][k], 0.07)
# the branch lets go 9.6: creak + snow slide hiss, PLOP on his head 9.92
add(sweep(300, 180, 0.35, 3) * 0.6, 9.5, 0.06, -0.3); add(bp(rng.standard_normal(int(0.3 * SR)), 2000, 7000) * np.linspace(0.3, 1, int(0.3 * SR)), 9.6, 0.05, -0.2)
add(thud(0.3, 120), 9.92, 0.4); add(crunch(0.25), 9.92, 0.35); add(plop_ := (np.sin(2 * np.pi * np.cumsum(420 - 250 * np.arange(int(0.12 * SR)) / SR / 0.12) / SR) * np.exp(-np.arange(int(0.12 * SR)) / SR * 30)), 9.93, 0.2)
add(hit(0.04, 1000, 6000, 60), 10.25, 0.25); add(reed(mtof(74), 0.3, 0.03), 10.25, 0.09)      # "!"
add(sweep(700, 250, 0.6, 1.2), 11.0, 0.06)                                                  # thumb wilts
add(bell(1568, 0.6), 11.7, 0.03)
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
