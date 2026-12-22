# I Am Dougie ep15 "One Trip" sound: snowy street + snow-crunch waddle, keys jingle, scritch/click, door creak, THUNK x2, strain grunts + frame creaks, POP, THUD, keys tink, ta-daa kazoo, CRASH + rolling, slide-whistle egg, crack, kazoo thumbs-up, wilt.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 12.8; N = int(SR * DUR)
rng = np.random.default_rng(115)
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
# outside: snowy street hush + gusts (0-1.6), then the quiet hall: room tone + a ticking clock
amb = lp(rng.standard_normal(N), 700) * 0.02 * (t < 1.6) + lp(rng.standard_normal(N), 300) * 0.008 * (t >= 1.6)
L += amb; R += amb
for k in range(int((DUR - 1.6) / 1.0)): add(hit(0.02, 2000, 6000, 150), 1.7 + k * 1.0, 0.05, 0.6)
def kazoo(m, d, t0, g=0.07, bend=-0.03):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 + bend * tt)
    s2 = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05); add(bp(s2, 300, 2500), t0, g)
def rustle(d, g, t0, pan=0): n = int(d * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 2500, 9000) * (0.4 + 0.6 * np.abs(np.sin(tt * 37))) * np.sin(np.pi * tt / d), t0, g, pan)
# waddle: snow crunches on every step + bag rustles, strut riff
for k in range(5): add(hit(0.09, 300, 3000, 30), 0.12 + k * 0.238, 0.2, -0.3 + k * 0.12); rustle(0.2, 0.05, 0.14 + k * 0.238)
tt0 = 0.1
for m, d in [(48, .2), (52, .2), (55, .2), (60, .2), (55, .2), (60, .36)]: add(reed(mtof(m), d * 0.85), tt0, 0.08); tt0 += d
for k in range(5): add(tone(2600 + 400 * (k % 2), 0.12, 30), 0.9 + k * 0.05, 0.05, 0.3)   # keys jingle
# the key at the lock: two scritches, click, door creaks open with a gust of street air
for t0 in (1.85, 2.15): n = int(0.22 * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 1500, 6000) * (0.5 + 0.5 * np.sin(tt * 90)) * np.sin(np.pi * tt / 0.22), t0, 0.14, 0.4)
add(hit(0.03, 1500, 7000, 120), 2.45, 0.35, 0.4); add(tone(1800, 0.05, 60), 2.45, 0.1, 0.4)
n = int(0.45 * SR); tt = np.arange(n) / SR; cr = np.sin(2 * np.pi * np.cumsum(260 + 90 * np.sin(tt * 7)) / SR) * (np.sin(tt * 160) > 0.3); add(bp(cr, 300, 2400) * np.sin(np.pi * tt / 0.45), 2.5, 0.06)
add(lp(rng.standard_normal(int(0.9 * SR)), 900) * np.sin(np.pi * np.arange(int(0.9 * SR)) / SR / 0.9), 2.55, 0.06)
# step in: THUNK into both jambs (wood + crushed plastic), "!" sting
add(hit(0.06, 300, 2500, 25), 3.22, 0.15)
add(hit(0.2, 60, 500, 18), 3.42, 0.7, -0.6); add(hit(0.2, 60, 500, 18), 3.43, 0.7, 0.6); rustle(0.25, 0.12, 3.42, -0.5); rustle(0.25, 0.12, 3.44, 0.5)
add(hit(0.04, 1000, 6000, 60), 3.5, 0.3); add(reed(mtof(72), 0.3, 0.03), 3.5, 0.1); add(reed(mtof(79), 0.3, 0.03), 3.5, 0.07)
# three shoves: strained grunts (reed with vibrato, higher each time), frame creaks, plastic crunch
for k, t0 in enumerate((4.0, 4.45, 4.85)):
    add(reed(mtof(45 + k * 3), 0.3, 0.05), t0, 0.08); rustle(0.25, 0.1, t0, (-1) ** k * 0.4)
    n = int(0.3 * SR); tt = np.arange(n) / SR; cr = np.sin(2 * np.pi * np.cumsum(180 + 40 * k + 60 * np.sin(tt * 11)) / SR) * (np.sin(tt * 220) > 0.2); add(bp(cr, 200, 1800) * np.sin(np.pi * tt / 0.3), t0 + 0.05, 0.07)
# CU strain: a rising wobble that tightens until the POP
add(sweep(180, 700, 0.6, 0.2) * 0.6, 5.15, 0.09); add(reed(mtof(52), 0.6, 0.08), 5.15, 0.06)
# POP + whoosh, THUD on the floor, keys tink
n = int(0.08 * SR); tt = np.arange(n) / SR; add(np.sin(2 * np.pi * np.cumsum(900 - 600 * tt / 0.08) / SR) * np.exp(-tt * 40), 5.75, 0.4); add(hit(0.03, 800, 5000, 90), 5.75, 0.5)
add(bp(rng.standard_normal(int(0.3 * SR)), 400, 3000) * np.sin(np.pi * np.arange(int(0.3 * SR)) / SR / 0.3), 5.76, 0.1)
add(hit(0.25, 40, 260, 14), 6.05, 0.9); add(tone(62, 0.3, 10), 6.05, 0.35)
for k in range(3): add(tone(3100 + 500 * k, 0.15, 25), 6.3 + k * 0.06, 0.06, 0.5)
# ta-daa (one trip!)
kazoo(67, 0.16, 6.45, 0.07, 0); kazoo(72, 0.4, 6.63, 0.08, 0)
# the jam collapses: CRASH (thumps + crinkle + tin clang), oranges thud and roll, toilet roll whirr
add(hit(0.4, 60, 1500, 8), 7.22, 0.7); rustle(0.6, 0.18, 7.2)
for k in range(5): add(hit(0.12, 80, 900, 20), 7.25 + k * 0.07, 0.3, -0.5 + k * 0.25)
add(tone(1150, 0.5, 6), 7.3, 0.08, 0.6); add(tone(1730, 0.4, 8), 7.3, 0.05, 0.6)
for k in range(8): add(hit(0.05, 150, 1200, 40), 7.45 + k * 0.13, 0.08 * (1 - k / 9), (-1) ** k * 0.5)
n = int(1.1 * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 600, 3000) * (0.5 + 0.5 * np.sin(tt * 70)) * np.exp(-tt * 2), 7.3, 0.05, -0.6)
# the egg: slide whistle up as it flies, down as it falls, "!" sting, crack + squelch
tu = np.arange(int(1.2 * SR)) / SR; pe = 0.607 * 1.2; fw = np.where(tu < pe, 600 + 900 * (tu / pe), 1500 - 1100 * ((tu - pe) / (1.2 - pe)))
add(lp(np.sin(2 * np.pi * np.cumsum(fw) / SR), 3000) * np.minimum(1, tu / 0.05) * 0.8, 7.3, 0.06)
add(hit(0.04, 1000, 6000, 60), 7.5, 0.3); add(reed(mtof(74), 0.3, 0.03), 7.5, 0.09); add(reed(mtof(81), 0.3, 0.03), 7.5, 0.06)
add(hit(0.03, 2000, 8000, 120), 8.5, 0.5); add(hit(0.02, 1500, 6000, 150), 8.53, 0.3); add(lp(hit(0.25, 200, 1500, 12), 1200), 8.55, 0.3)
# wobbly kazoo thumbs-up + wilt
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]): kazoo(m, d, 9.1 + [0, .24, .48][k])
add(sweep(700, 250, 0.6, 1.2), 10.7, 0.06)
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
