# I Am Dougie ep14 "The Cheapest Tree" sound: smug sleigh-bell strut, bauble hung (tiny tink) + branch droop boing, star placed (chime), trunk creak + whoosh, BONK on the star contact (4.15), ta-daa, sneeze build "ah.. ah.." (rising squeaks), ACHOO burst, needle rain shhhff, "!" sting, kazoo thumbs-up, twig snap, bauble drop + roll + tink, wilt.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 12.6; N = int(SR * DUR)
rng = np.random.default_rng(114)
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

def snip(): return hit(0.03, 2500, 9000, 90)
def bell(f, d=1.2): tt = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * f * h * tt) * np.exp(-tt * (3 + h * 2)) / h for h in (1, 2.76, 5.4))
def plop(): tt = np.arange(int(0.12 * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(500 - 300 * tt / 0.12) / SR) * np.exp(-tt * 30)
def rip(d): n = int(d * SR); tt = np.arange(n) / SR; return bp(rng.standard_normal(n), 900, 7000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 23 * tt))) * np.minimum(1, tt / 0.01) * np.exp(-tt * 3)
def tape(d=0.35): n = int(d * SR); tt = np.arange(n) / SR; return bp(rng.standard_normal(n), 2500, 9000) * (0.4 + 0.6 * (np.sin(2 * np.pi * 60 * tt) > 0.6)) * np.minimum(1, tt / 0.01) * np.minimum(1, (d - tt) / 0.03)
def vib(d): n = int(d * SR); tt = np.arange(n) / SR; return lp(np.sign(np.sin(2 * np.pi * 165 * tt)) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * tt)), 900) * np.minimum(1, tt / 0.01) * np.minimum(1, (d - tt) / 0.02)

def clink():
    s = tone(rng.uniform(2600, 4200), 0.18, 30) * 0.6; h = hit(0.02, 4000, 12000, 120); s[:len(h)] += h; return s
def twang(f): tt = np.arange(int(0.4 * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(f * (1 + 0.4 * np.exp(-tt * 20))) / SR) * np.exp(-tt * 7) * (1 + 0.3 * np.sin(2 * np.pi * 7 * tt))
def buzz(d, f=100): tt = np.arange(int(d * SR)) / SR; return lp(np.sign(np.sin(2 * np.pi * f * tt)) * (0.6 + 0.4 * rng.standard_normal(len(tt)) * (np.sin(2 * np.pi * 37 * tt) > 0)), 3000) * np.minimum(1, tt / 0.01) * np.minimum(1, (d - tt) / 0.03)

wind = bp(rng.standard_normal(N), 200, 900) * 0.016 * (0.7 + 0.3 * np.sin(2 * np.pi * t / 5)); L += wind; R += wind * 0.9
def boing(t0, f=180): tt = np.arange(int(0.6 * SR)) / SR; add(np.sin(2 * np.pi * np.cumsum(f * (1 + 0.6 * np.exp(-tt * 6) * np.sin(2 * np.pi * 9 * tt))) / SR) * np.exp(-tt * 5), t0, 0.12, -0.4)
# smug strut 0-1.1
seq = [(67, .14), (71, .14), (74, .14), (79, .3), (74, .14), (71, .3)]; tt0 = 0.06
for m, d in seq: add(reed(mtof(m), d * 0.9), tt0, 0.09); tt0 += d
for k in range(9): add(hit(0.05, 5000, 12000, 40), 0.06 + k * 0.12, 0.045, 0.4)
# bauble hung 1.75 + branch droops: creak + boing 2.05
add(tone(3400, 0.25, 14), 1.75, 0.05, -0.4); add(sweep(500, 260, 0.35, 4) * 0.4, 1.8, 0.08, -0.4); boing(2.05)
# star placed 3.3: chime
add(bell(2349, 0.8), 3.3, 0.05, -0.3); add(bell(3136, 0.8), 3.36, 0.03, -0.3)
# trunk creak 3.6-4.15 (wood groan) + whoosh
n = int(0.55 * SR); tt = np.arange(n) / SR; cr = bp(np.sign(np.sin(2 * np.pi * np.cumsum(70 + 40 * tt / 0.55 + 20 * np.sin(2 * np.pi * 13 * tt)) / SR)) * (0.5 + 0.5 * (rng.random(n) > 0.6)), 200, 1800) * np.minimum(1, tt / 0.05)
add(cr, 3.6, 0.07, -0.2); add(bp(rng.standard_normal(int(0.4 * SR)), 600, 4000) * np.linspace(0, 1, int(0.4 * SR)) ** 2, 3.78, 0.08, 0)
# BONK 4.15 (on the contact frame)
add(tone(160, 0.25, 14), 4.15, 0.35); add(0.6 * tone(330, 0.15, 22), 4.15, 0.35); add(hit(0.05, 300, 3000, 50), 4.15, 0.3); add(bell(1760, 0.6), 4.18, 0.04)
for k in range(3): add(tone(2600 + k * 500, 0.12, 20), 4.35 + k * 0.12, 0.03)       # little birdie twinkles
# cut 5.2: tape rip + ta-daa
add(rip(0.35), 5.05, 0.06); add(reed(mtof(67), 0.18), 5.35, 0.09); add(reed(mtof(72), 0.18), 5.55, 0.09); add(reed(mtof(79), 0.4), 5.75, 0.09)
# sneeze build 6.1-7.0: two rising breathy squeaks
for k, x in enumerate([6.15, 6.6]): add(bp(rng.standard_normal(int(0.32 * SR)), 900 + k * 400, 3000 + k * 800) * np.sin(np.linspace(0, np.pi, int(0.32 * SR))), x, 0.07)
add(sweep(300, 700, 0.8, 0.5) * 0.3, 6.15, 0.05)
# ACHOO 7.0: burst
n = int(0.45 * SR); tt = np.arange(n) / SR; ach = bp(rng.standard_normal(n), 400, 6000) * np.exp(-tt * 7) * np.minimum(1, tt / 0.01)
add(ach, 7.0, 0.35, -0.2); add(tone(140, 0.2, 18), 7.0, 0.2)
# needles: a long soft rain of ticks + hiss 7.1-8.2
n = int(1.1 * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 3000, 10000) * np.sin(np.pi * tt / 1.1) ** 1.5, 7.1, 0.05, -0.4)
for k in range(40): add(hit(0.01, 3000, 9000, 300), 7.25 + rng.uniform(0, 0.9), 0.04, rng.uniform(-0.7, 0))
# "!" 8.3
add(hit(0.04, 1000, 6000, 60), 8.3, 0.3); add(reed(mtof(74), 0.3, 0.03), 8.3, 0.1); add(reed(mtof(81), 0.3, 0.03), 8.3, 0.06)
# wobbly kazoo thumbs-up 9.4
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 - 0.03 * tt)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    add(bp(s, 300, 2500), 9.4 + [0, .24, .48][k], 0.07)
# snap 10.2, bauble drop (~10.5) + roll + tink
add(hit(0.03, 1500, 8000, 120), 10.2, 0.25, -0.3); add(tone(1200, 0.04, 80), 10.2, 0.1, -0.3)
add(tone(2800, 0.2, 18), 10.52, 0.08, -0.3); add(hit(0.02, 2000, 8000, 150), 10.52, 0.1, -0.3)
n = int(0.7 * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 1500, 5000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 7 * tt))) * np.sin(np.pi * tt / 0.7), 10.55, 0.03, -0.2)
add(tone(3300, 0.35, 12), 11.25, 0.08, -0.1)
add(sweep(700, 250, 0.6, 1.2), 11.1, 0.06)                                                   # thumb wilts
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
