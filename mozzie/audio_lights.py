# I Am Dougie ep10 "The Fairy Lights" sound: smug sleigh-bell strut, YANK zip, tangle cloud (twangs + glass clinks), plug click, power-on hum + ta-daa, four bzzts as the street goes dark, his flicker fzzt + power-down whine, silence (wind at the glass), "!", plink of one bulb, kazoo thumbs-up, tink, wilt.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 14.2; N = int(SR * DUR)
rng = np.random.default_rng(110)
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
# room tone + a soft wind at the window that stays when everything goes quiet
wind = bp(rng.standard_normal(N), 200, 900) * 0.02 * (0.7 + 0.3 * np.sin(2 * np.pi * t / 5)); L += wind; R += wind * 0.9
# smug sleigh-bell strut 0-1.3 (+ the tangle rattling in his hands)
seq = [(62, .16), (66, .16), (69, .16), (74, .32), (71, .16), (67, .3)]; tt0 = 0.08
for m, d in seq: add(reed(mtof(m), d * 0.9), tt0, 0.10); tt0 += d
for k in range(11): add(hit(0.05, 5000, 12000, 40), 0.08 + k * 0.11, 0.05, 0.4)
for k in range(4): add(clink(), 0.3 + k * 0.27, 0.04, -0.1)
# YANK 1.3: zip of wire + strain
add(sweep(300, 1400, 0.25, 4) * 0.5, 1.3, 0.12, 0.3); add(hit(0.15, 600, 4000, 18), 1.3, 0.1, 0.3)
# tangle cloud 1.8-3.6: twangs, clinks of glass bulbs, thumps
for k in range(8): add(twang(rng.uniform(90, 220)), 1.85 + k * 0.22, 0.12, rng.uniform(-0.5, 0.5))
for k in range(16): add(clink(), 1.85 + k * 0.11 + rng.uniform(0, 0.04), 0.05, rng.uniform(-0.7, 0.7))
for k in range(5): add(hit(0.12, 80, 600, 20), 1.9 + k * 0.35, 0.22)
add(hit(0.25, 200, 3000, 14), 3.65, 0.22)
# smug: two little bells 3.95
add(bell(1568, 0.5), 3.95, 0.04); add(bell(2093, 0.6), 4.1, 0.04)
# plug in: scrape + click 5.55
add(hit(0.06, 1500, 6000, 60), 5.4, 0.08, 0.5); add(hit(0.012, 2000, 9000, 300), 5.55, 0.4, 0.5); add(tone(2200, 0.03, 120), 5.55, 0.1, 0.5)
# ON 6.0: power-up swell + mains hum + ta-daa with bells
add(sweep(200, 900, 0.35, 2) * 0.4, 5.95, 0.1)
i0, i1 = int(6.0 * SR), int(8.95 * SR); hm = lp(np.sign(np.sin(2 * np.pi * 50 * t[i0:i1])), 600) * 0.012; L[i0:i1] += hm; R[i0:i1] += hm
add(reed(mtof(67), 0.2), 6.05, 0.1); add(reed(mtof(72), 0.2), 6.27, 0.1); add(reed(mtof(79), 0.5), 6.5, 0.1)
for k in range(8): add(hit(0.05, 5000, 12000, 40), 6.05 + k * 0.08, 0.05, 0.4)
# the street goes dark: four bzzts + thunks outside (panned right, muffled through the glass)
for k, x in enumerate([7.7, 7.85, 8.0, 8.15]): add(lp(buzz(0.18, 90 + k * 12), 1800), x, 0.09, 0.6); add(hit(0.08, 80, 500, 30), x + 0.12, 0.12, 0.6)
# his flicker 8.45-8.9: fzzt crackle + power-down whine, then silence
for k in range(5): add(buzz(0.06, 120), 8.45 + k * 0.085, 0.1)
add(sweep(900, 60, 0.6, 2.5) * 0.5, 8.6, 0.12)
# "!" 9.05
add(hit(0.04, 1000, 6000, 60), 9.05, 0.35); add(reed(mtof(74), 0.3, 0.03), 9.05, 0.11); add(reed(mtof(81), 0.3, 0.03), 9.05, 0.07)
# blink 10.2 (tiny tick)
add(tone(1800, 0.03, 80), 10.2, 0.05)
# plink: one bulb flickers back on 10.8
for k, x in enumerate([10.8, 10.97, 11.05]): add(tone(3200 + k * 300, 0.25, 12), x, 0.07)
# wobbly kazoo thumbs-up 11.5
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 - 0.03 * tt)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    add(bp(s, 300, 2500), 11.5 + [0, .24, .48][k], 0.07)
add(sweep(700, 250, 0.6, 1.2), 12.6, 0.06)                                                  # thumb wilts
add(tone(2600, 0.3, 14), 13.1, 0.08); add(hit(0.02, 3000, 9000, 200), 13.1, 0.08)          # tink: the last bulb dies
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
