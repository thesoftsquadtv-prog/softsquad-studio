# I Am Dougie ep4 "Flat-Pack" sound: room tone + clock tick, a cocky strutting bassoon-ish riff, paper flutter + slap when the
# booklet lands, a frantic build cloud (hammer bangs, drill whine, boings, screw pings), a proud "ta-da" chord, a suspicious
# pizzicato + gulp at the leftover pile, a whistled tune while he sweeps, a long wood creak, a falling whistle, a big CRASH
# with rattles, silence, then a wobbly kazoo-ish fanfare for the thumbs-up. All synthesised.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 18.0; N = int(SR * DUR)
rng = np.random.default_rng(44)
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
def pluck(f, d=0.5): tt = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt * 9)
def reed(f, d, vib=0.0):
    tt = np.arange(int(d * SR)) / SR; ff = f * (1 + vib * np.sin(2 * np.pi * 6 * tt))
    s = sum(np.sin(2 * np.pi * h * np.cumsum(ff) / SR) / h ** 1.2 for h in range(1, 8)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    return lp(s, 1800)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
L += lp(rng.standard_normal(N), 300) * 0.01; R += lp(rng.standard_normal(N), 300) * 0.01
for k in range(18): add(hit(0.02, 2500, 7000, 200), 0.4 + k, 0.09, -0.5)
# cocky strut riff 0–3.2
for k, (m, d) in enumerate([(45, .25), (48, .25), (52, .25), (50, .5), (45, .25), (48, .25), (52, .25), (55, .5), (53, .25), (52, .5)]):
    add(reed(mtof(m), d * 0.9), 0.1 + sum(x[1] for x in [(45, .25), (48, .25), (52, .25), (50, .5), (45, .25), (48, .25), (52, .25), (55, .5), (53, .25), (52, .5)][:k]), 0.12)
# booklet: whoosh + paper flutter, slap on landing
add(bp(rng.standard_normal(int(0.4 * SR)), 600, 4000) * np.hanning(int(0.4 * SR)), 1.0, 0.2, -0.2)
n = int(0.5 * SR); tt = np.arange(n) / SR; add(bp(rng.standard_normal(n), 2000, 7000) * (0.5 + 0.5 * np.sin(2 * np.pi * 22 * tt)) * np.hanning(n), 1.15, 0.12, -0.5)
add(hit(0.12, 300, 3000, 30), 1.65, 0.35, -0.6)
# CU smug: a little "ding" of confidence
add(tone(1760, 0.5, 5), 2.45, 0.06)
# build cloud 3.3–5.8: bangs, drill, boings, pings
for k in range(16):
    t0 = 3.3 + k * 0.15 + rng.uniform(0, 0.05)
    pn = rng.uniform(-0.6, 0.6); add(hit(0.12, 120, 1500, 25), t0, 0.35, pn); add(hit(0.05, 2000, 6000, 60), t0, 0.17, pn)
n = int(0.7 * SR); tt = np.arange(n) / SR; add(np.sign(np.sin(2 * np.pi * (380 + 120 * tt) * tt)) * np.hanning(n) * 0.5, 3.9, 0.05, 0.3)
n = int(0.6 * SR); tt = np.arange(n) / SR; add(np.sign(np.sin(2 * np.pi * (420 + 60 * tt) * tt)) * np.hanning(n) * 0.5, 4.9, 0.05, -0.3)
for t0 in (3.6, 4.4, 5.3): add(sweep(160, 640, 0.3, 4) * (1 + 0.5 * np.sin(2 * np.pi * 28 * np.arange(int(0.3 * SR)) / SR)), t0, 0.12, rng.uniform(-0.5, 0.5))
for t0 in (3.5, 4.1, 4.7, 5.0, 5.5): add(tone(3100 + rng.uniform(-300, 300), 0.25, 18), t0, 0.08, 0.6)
# ta-da! 5.8
for m in (60, 64, 67, 72): add(reed(mtof(m), 0.9, 0.01), 5.85, 0.06)
add(hit(0.3, 300, 3000, 12), 5.85, 0.15)
# leftover pile: screws jingle, suspicious pizzicato, gulp
for k in range(6): add(tone(2800 + k * 230, 0.15, 25), 8.05 + k * 0.04, 0.05, 0.5)
for k, m in enumerate([57, 56, 55, 54]): add(pluck(mtof(m)), 8.3 + k * 0.2, 0.15)
add(sweep(500, 180, 0.18, 8), 9.25, 0.2)
# whistled tune while sweeping 10.1–11.0
for k, m in enumerate([79, 83, 81, 79, 76]):
    tt = np.arange(int(0.17 * SR)) / SR; f = mtof(m) * (1 + 0.01 * np.sin(2 * np.pi * 7 * tt))
    add(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, tt / 0.02) * np.minimum(1, (0.17 - tt) / 0.04) + 0.05 * bp(rng.standard_normal(len(tt)), 2000, 6000), 10.15 + k * 0.18, 0.08, 0.2)
n = int(0.35 * SR); add(bp(rng.standard_normal(n), 300, 2000) * np.hanning(n), 10.5, 0.2, 0.4)   # pile scraped under the rug
# long wood creak 10.8–11.6 (low sawtooth with a grainy stick-slip)
n = int(0.85 * SR); tt = np.arange(n) / SR; f = 95 + 40 * tt + 6 * np.sin(2 * np.pi * 3 * tt)
cr = ((np.cumsum(f) / SR) % 1 - 0.5) * (0.6 + 0.4 * (rng.random(n) > 0.6)); add(bp(cr, 150, 1800) * np.hanning(n), 10.8, 0.5, -0.3)
# falling whistle + CRASH 12.1
add(sweep(1400, 400, 0.5, 0.5), 11.6, 0.08)
n = int(1.4 * SR); add(lp(rng.standard_normal(n), 700) * np.exp(-np.arange(n) / SR * 3.5), 12.1, 0.9)
add(hit(0.6, 60, 400, 6), 12.1, 0.8); add(hit(0.4, 1500, 7000, 9), 12.12, 0.25)
for k in range(10): add(tone(2600 + rng.uniform(-600, 900), 0.2, 20), 12.25 + k * 0.07 + rng.uniform(0, 0.04), 0.06, rng.uniform(-0.7, 0.7))
# silence, a door creak... then a wobbly kazoo fanfare with the thumbs-up 13.5
for k, (m, d) in enumerate([(60, .25), (64, .25), (67, .6)]):
    tt = np.arange(int(d * SR)) / SR; f = mtof(m) * (1 + 0.03 * np.sin(2 * np.pi * 9 * tt)) * (1 - 0.03 * tt)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    add(bp(s, 300, 2500), 13.6 + [0, .27, .54][k], 0.08)
add(sweep(700, 600, 0.2, 6), 15.3, 0.05)
for k in range(5): add(hit(0.02, 2500, 7000, 200), 13.4 + k, 0.08, -0.5)
t = np.arange(N) / SR
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
wavfile.write('audio_wardrobe.wav', SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
