# I Am Dougie ep9 "The Gift Wrap" sound: sleigh-bell strut, phone toss + plop + ding, lid thup, wrap-cloud rips/tape squeals, tada, muffled vibrate x2, "!", the big RRRIIIP, call-ended blips, hollow tube rattle, "!", tok, kazoo thumbs-up.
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

def snip(): return hit(0.03, 2500, 9000, 90)
def bell(f, d=1.2): tt = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * f * h * tt) * np.exp(-tt * (3 + h * 2)) / h for h in (1, 2.76, 5.4))
def plop(): tt = np.arange(int(0.12 * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(500 - 300 * tt / 0.12) / SR) * np.exp(-tt * 30)
def rip(d): n = int(d * SR); tt = np.arange(n) / SR; return bp(rng.standard_normal(n), 900, 7000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 23 * tt))) * np.minimum(1, tt / 0.01) * np.exp(-tt * 3)
def tape(d=0.35): n = int(d * SR); tt = np.arange(n) / SR; return bp(rng.standard_normal(n), 2500, 9000) * (0.4 + 0.6 * (np.sin(2 * np.pi * 60 * tt) > 0.6)) * np.minimum(1, tt / 0.01) * np.minimum(1, (d - tt) / 0.03)
def vib(d): n = int(d * SR); tt = np.arange(n) / SR; return lp(np.sign(np.sin(2 * np.pi * 165 * tt)) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * tt)), 900) * np.minimum(1, tt / 0.01) * np.minimum(1, (d - tt) / 0.02)
# smug sleigh-bell strut 0-1.3 (Christmas)
seq = [(62, .18), (66, .18), (69, .18), (74, .36), (73, .18), (69, .3)]; tt0 = 0.1
for m, d in seq: add(reed(mtof(m), d * 0.9), tt0, 0.10); tt0 += d
for k in range(12): add(hit(0.05, 5000, 12000, 40), 0.1 + k * 0.11, 0.05, 0.4)
# phone toss whoosh + plop in the box (1.3) + notification ding as the screen lights (1.6)
add(sweep(500, 1200, 0.3, 4) * 0.3, 0.9, 0.05); add(plop(), 1.3, 0.3, -0.2); add(hit(0.05, 200, 1500, 40), 1.32, 0.12, -0.2)
add(bell(1568, 0.5), 1.62, 0.05, -0.2); add(bell(2093, 0.5), 1.72, 0.05, -0.2)
# lid thup 2.35
add(hit(0.08, 120, 1200, 35), 2.35, 0.35)
# wrap cloud 2.9-4.7: paper crinkles, tape squeals, rips, boings
for k in range(9): add(rip(0.25), 2.9 + k * 0.2 + rng.uniform(0, 0.05), 0.14, rng.uniform(-0.6, 0.6))
for k in range(6): add(tape(0.3), 3.0 + k * 0.3, 0.12, rng.uniform(-0.5, 0.5))
for t0 in (3.3, 4.1): add(sweep(300, 900, 0.18, 6), t0, 0.06)
add(hit(0.25, 200, 3000, 14), 4.75, 0.22)
# proud: tada two-note + bells 5.0
add(reed(mtof(67), 0.2), 5.1, 0.09); add(reed(mtof(74), 0.45), 5.35, 0.09)
for k in range(6): add(hit(0.05, 5000, 12000, 40), 5.1 + k * 0.08, 0.05, 0.4)
# the present buzzes 6.4 + 7.15 (phone on vibrate under paper: muffled)
add(vib(0.5), 6.4, 0.16, -0.2); add(vib(0.5), 7.15, 0.16, -0.2)
# "!" 7.0
add(hit(0.04, 1000, 6000, 60), 7.0, 0.35); add(reed(mtof(74), 0.3, 0.03), 7.0, 0.11); add(reed(mtof(81), 0.3, 0.03), 7.0, 0.07)
# rip it open 7.8-9.1: one big RRRIIIP + frantic rips
add(rip(0.9), 7.8, 0.3)
for k in range(8): add(rip(0.2), 8.1 + k * 0.13, 0.12, rng.uniform(-0.6, 0.6))
add(hit(0.25, 200, 3000, 14), 9.1, 0.22)
# the phone: the ringing stops, a sad 'call ended' blip 9.6, low sad reed
add(beep(660, 0.08), 9.6, 0.12); add(beep(440, 0.14), 9.7, 0.12)
add(reed(mtof(43), 1.0, 0.01), 10.0, 0.07)
# roll grab 10.9: cardboard shake (hollow rattle of nothing) 11.35-11.9
for k in range(6): add(hit(0.04, 400, 1800, 60), 11.35 + k * 0.09, 0.12, 0.4)
# realisation "!" 11.9 + tube tok on the floor 12.7
add(hit(0.04, 1000, 6000, 60), 11.9, 0.35); add(reed(mtof(72), 0.35, 0.03), 11.9, 0.12); add(reed(mtof(79), 0.35, 0.03), 11.9, 0.08)
add(tone(700, 0.25, 18), 12.68, 0.16, 0.4); add(hit(0.05, 300, 2500, 50), 12.68, 0.2, 0.4); add(tone(900, 0.15, 25), 12.85, 0.06, 0.4)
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
