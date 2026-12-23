# (template from) I Am Dougie ep15 "One Trip" sound: snowy street + snow-crunch waddle, keys jingle, scritch/click, door creak, THUNK x2, strain grunts + frame creaks, POP, THUD, keys tink, ta-daa kazoo, CRASH + rolling, slide-whistle egg, crack, kazoo thumbs-up, wilt.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 11.2; N = int(SR * DUR)
rng = np.random.default_rng(116)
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
# I Am Dougie ep16 "The Cracker": quiet living room (room tone + soft clock + a faint music-box carol from the next room),
# two strained pulls (paper creak + grunt) each ending in a cartoon boing, "!" sting, chomp, the long CU strain, BANG (crack + boom +
# paper confetti), THUD on the floor, tik (half lands), slide-whistle float down for the crown + fwip, paper flutter for the slip,
# a sad trombone-ish kazoo thumbs-up, wilt.
amb = lp(rng.standard_normal(N), 300) * 0.008; L += amb; R += amb
for k in range(11): add(hit(0.02, 2000, 6000, 150), 0.3 + k * 1.0, 0.04, 0.6)
def kazoo(m, d, t0, g=0.07, bend=-0.03):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 + bend * tt)
    s2 = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05); add(bp(s2, 300, 2500), t0, g)
def rustle(d, g, t0, pan=0): n = int(d * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 2500, 9000) * (0.4 + 0.6 * np.abs(np.sin(tt * 37))) * np.sin(np.pi * tt / d), t0, g, pan)
def mbox(m, t0, g=0.03): tt = np.arange(int(1.2 * SR)) / SR; add((np.sin(2 * np.pi * mtof(m) * tt) + 0.3 * np.sin(2 * np.pi * mtof(m) * 2.01 * tt)) * np.exp(-tt * 4), t0, g, -0.5)
# smug strut riff + faint carol (music box) under the opening
tt0 = 0.1
for m, d in [(55, .18), (59, .18), (62, .18), (67, .36)]: add(reed(mtof(m), d * 0.85), tt0, 0.07); tt0 += d
for i, m in enumerate([76, 76, 76, 79, 72, 74, 76]): mbox(m, 0.2 + i * 0.4)
# two pulls: grunt + paper creak, then boing
for k, t0 in enumerate((1.1, 1.65)):
    add(reed(mtof(45 + k * 3), 0.3, 0.05), t0, 0.08); rustle(0.3, 0.08, t0)
    n = int(0.3 * SR); tt = np.arange(n) / SR; cr = np.sin(2 * np.pi * np.cumsum(300 + 80 * k + 90 * np.sin(tt * 13)) / SR) * (np.sin(tt * 200) > 0.2); add(bp(cr, 300, 2400) * np.sin(np.pi * tt / 0.3), t0 + 0.05, 0.05)
    tb = np.arange(int(0.5 * SR)) / SR; add(np.sin(2 * np.pi * np.cumsum(180 + 120 * np.sin(tb * 40) * np.exp(-tb * 5)) / SR) * np.exp(-tb * 6), t0 + 0.38, 0.25)
# "!" idea sting, chomp
add(hit(0.04, 1000, 6000, 60), 2.25, 0.3); add(reed(mtof(72), 0.3, 0.03), 2.25, 0.1); add(reed(mtof(79), 0.3, 0.03), 2.25, 0.07)
add(hit(0.05, 400, 3000, 50), 2.95, 0.4); add(hit(0.03, 1500, 6000, 90), 2.97, 0.2)
# strain: muffled grunt through teeth + rising wobble into the bang
add(reed(mtof(43), 0.95, 0.09), 3.0, 0.07); add(sweep(160, 620, 0.95, 0.2) * 0.6, 3.0, 0.08); rustle(0.9, 0.05, 3.0, 0.3)
# BANG: sharp crack + low boom + paper confetti patter + a little ring in the ears
add(hit(0.03, 1500, 9000, 120), 3.95, 0.9); add(hit(0.5, 40, 400, 9), 3.95, 0.9); add(tone(70, 0.5, 8), 3.95, 0.4)
for k in range(10): add(hit(0.02, 3000, 9000, 160), 4.05 + k * 0.05 + rng.uniform(0, 0.03), 0.06, rng.uniform(-0.6, 0.6))
add(tone(3400, 1.2, 2.5), 4.05, 0.012)
# THUD on the floor, tik as the half lands
add(hit(0.25, 40, 260, 14), 4.3, 0.9); add(tone(62, 0.3, 10), 4.3, 0.35)
add(hit(0.04, 800, 4000, 80), 4.55, 0.25, -0.4)
# the crown floats down (slide whistle), slip flutter, fwip
tu = np.arange(int(1.4 * SR)) / SR; fw = 1300 - 700 * (tu / 1.4) + 120 * np.sin(tu * 14)
add(lp(np.sin(2 * np.pi * np.cumsum(fw) / SR), 3000) * np.minimum(1, tu / 0.05) * np.minimum(1, (1.4 - tu) / 0.1) * 0.7, 4.4, 0.05)
rustle(0.9, 0.05, 5.2, -0.3); n = int(0.18 * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 1500, 7000) * np.sin(np.pi * tt / 0.18), 5.8, 0.18)
rustle(0.2, 0.08, 6.15, -0.4)
# reading the slip: two soft music-box notes, tok as he drops the half
mbox(79, 6.5, 0.035); mbox(76, 6.9, 0.035)
add(hit(0.05, 300, 2000, 50), 7.8, 0.3, 0.4)
# wobbly kazoo thumbs-up + wilt
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]): kazoo(m, d, 8.25 + [0, .24, .48][k])
add(sweep(700, 250, 0.6, 1.2), 9.7, 0.06)
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
