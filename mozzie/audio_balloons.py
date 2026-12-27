# (template from) I Am Dougie ep15 "One Trip" sound: snowy street + snow-crunch waddle, keys jingle, scritch/click, door creak, THUNK x2, strain grunts + frame creaks, POP, THUD, keys tink, ta-daa kazoo, CRASH + rolling, slide-whistle egg, crack, kazoo thumbs-up, wilt.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 11.0; N = int(SR * DUR)
rng = np.random.default_rng(119)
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
# I Am Dougie ep19 "The Balloons": room tone + clock, smug riff, three big inhales + long breathy blows with a rubbery stretch
# that rises in pitch as the balloon grows, ta-daa kazoo, PFFRRRT (a raspy deflating squeal that slides down while it zips round,
# panned with its path), bonk on the packet + tink of the pump, SMACK (wet rubber slap), slide down + flop, wheezy dizzy breath,
# "!" sting, wobbly kazoo thumbs-up, wilt.
amb = lp(rng.standard_normal(N), 300) * 0.008; L += amb; R += amb
for k in range(11): add(hit(0.02, 2000, 6000, 150), 0.3 + k * 1.0, 0.04, 0.6)
def kazoo(m, d, t0, g=0.07, bend=-0.03):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 + bend * tt)
    s2 = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05); add(bp(s2, 300, 2500), t0, g)
def rustle(d, g, t0, pan=0): n = int(d * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 2500, 9000) * (0.4 + 0.6 * np.abs(np.sin(tt * 37))) * np.sin(np.pi * tt / d), t0, g, pan)
tt0 = 0.1
for m, d in [(55, .18), (59, .18), (62, .18), (67, .36)]: add(reed(mtof(m), d * 0.85), tt0, 0.07); tt0 += d
# three breaths: inhale (rising airy noise) then a long blow (breathy noise + rubber stretch squeak rising)
for k, (a, b) in enumerate([(1.0, 1.75), (1.85, 2.6), (2.7, 3.45)]):
    n = int(0.25 * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 600, 3000) * (tt / 0.25) ** 2, a, 0.10 + 0.03 * k)
    d = b - a - 0.25; n = int(d * SR); tt = np.arange(n) / SR; env = np.minimum(1, tt / 0.05) * np.minimum(1, (d - tt) / 0.08)
    add(bp(rng.standard_normal(n), 300, 2200) * env, a + 0.25, 0.14 + 0.04 * k)
    f = 220 + 140 * k + 160 * tt / d; sq = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * np.sin(tt * 60)) * env
    add(bp(sq, 200, 3000), a + 0.25, 0.03 + 0.01 * k)
    if k == 2: add(reed(mtof(41), d, 0.08), a + 0.25, 0.05)   # straining hum through it
# ta-daa
for k, (m, d) in enumerate([(67, .14), (72, .3)]): kazoo(m, d, 3.85 + [0, .15][k], 0.06, 0)
# PFFRRRT: raspy buzz sliding down from 900 to 250 Hz with a flutter, 4.15 -> 5.55, panned along the flight
d = 1.4; n = int(d * SR); tt = np.arange(n) / SR; f = 900 - 650 * (tt / d) ** 0.7 + 60 * np.sin(tt * 70)
buzz = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (0.7 + 0.3 * np.sin(tt * 110)) + 0.4 * rng.standard_normal(n)
buzz = bp(buzz, 200, 4000) * np.minimum(1, tt / 0.03) * np.minimum(1, (d - tt) / 0.05)
pan = np.interp(tt, [0, 0.2, 0.45, 0.7, 1.05, 1.4], [0.2, 0.7, -0.2, -0.6, 0.4, 0.0])
i0 = int(4.15 * SR); lg, rg = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414
L[i0:i0 + n] += buzz * 0.09 * lg; R[i0:i0 + n] += buzz * 0.09 * rg
# bonk on the packet + the pump tinks onto the floor
add(hit(0.08, 300, 2500, 40), 4.85, 0.35, -0.5); add(tone(520, 0.2, 18), 4.85, 0.1, -0.5)
add(tone(2600, 0.25, 14), 5.45, 0.06, -0.3); add(tone(3900, 0.2, 18), 5.47, 0.03, -0.3)
# SMACK: wet rubber slap
add(hit(0.06, 600, 7000, 70), 5.55, 0.8); add(hit(0.2, 80, 500, 18), 5.55, 0.6); add(tone(140, 0.2, 14), 5.55, 0.25)
# slides down his face (squeak) + flop on the floor
add(sweep(900, 500, 0.4, 2) * (np.sin(np.arange(int(0.4 * SR)) / SR * 90) > 0), 5.75, 0.025); add(hit(0.07, 200, 1500, 40), 6.1, 0.3)
# dizzy: wheezy breaths + little cuckoo tweet
for k in range(3): n = int(0.35 * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 900, 3500) * np.sin(np.pi * tt / 0.35), 5.9 + k * 0.45, 0.06)
for k, m in enumerate([84, 81, 84, 81]): add(tone(mtof(m), 0.12, 14), 5.85 + k * 0.14, 0.03)
# "!" sting at the packet reveal + reading it (two music-box notes)
add(hit(0.04, 1000, 6000, 60), 8.0, 0.3); add(reed(mtof(72), 0.3, 0.03), 8.0, 0.1); add(reed(mtof(79), 0.3, 0.03), 8.0, 0.07)
for k, m in enumerate([79, 76]): tt = np.arange(int(1.2 * SR)) / SR; add((np.sin(2 * np.pi * mtof(m) * tt) + 0.3 * np.sin(2 * np.pi * mtof(m) * 2.01 * tt)) * np.exp(-tt * 4), 6.9 + k * 0.4, 0.035, -0.4)
for k, (m, d) in enumerate([(60, .22), (64, .22), (67, .45)]): kazoo(m, d, 8.45 + [0, .24, .48][k])
add(sweep(700, 250, 0.6, 1.2), 9.8, 0.06)
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
import sys
wavfile.write(sys.argv[1], SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
