# I Am Dougie ep3 "99% Wi-Fi" sound: room tone + wall-clock tick, a sneaky pizzicato while he stares at 99%, loading blips,
# phone rattle when he shakes it, springy boing into THE pose + a hopeful rising pad, success ding + cheer arpeggio at 100%,
# error buzz + sad trombone when it drops to 0%, snap-whoosh back into the pose, harp gliss "3 hours later", night crickets,
# a slower tick and a trembling wobble. All synthesised.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 18.0; N = int(SR * DUR)
rng = np.random.default_rng(33)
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
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
L += lp(rng.standard_normal(N), 300) * 0.01; R += lp(rng.standard_normal(N), 300) * 0.01
# wall clock tick (day), on the left wall
for k in range(int(14.4)): add(hit(0.02, 2500, 7000, 200), 0.3 + k, 0.12, -0.5)
# sneaky pizzicato while he stares at 99% (0–3.4) and again in the CU (5.2–6.1)
for k, m in enumerate([57, 60, 64, 60, 57, 60, 64, 65, 64, 60, 57, 55]): add(pluck(mtof(m)), 0.15 + k * 0.27, 0.12, -0.1)
for k, m in enumerate([57, 60, 64]): add(pluck(mtof(m)), 5.25 + k * 0.27, 0.1)
# loading blips while stuck
for t0 in np.arange(0.4, 6.2, 0.5): add(tone(1320, 0.06, 40), t0, 0.03, 0.3)
# shake: rattling phone + effort grunt-ish low burst
n = int(1.7 * SR); tt = np.arange(n) / SR
add(bp(rng.standard_normal(n), 1200, 6000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 15 * tt))) * np.minimum(1, (1.7 - tt) / 0.1), 3.5, 0.12, 0.3)
add(lp(rng.standard_normal(int(0.4 * SR)), 400) * np.hanning(int(0.4 * SR)), 3.55, 0.25)
# into THE pose: springy boing + a hopeful rising pad (6.3–8.5)
add(sweep(200, 820, 0.35, 4) * (1 + 0.5 * np.sin(2 * np.pi * 30 * np.arange(int(0.35 * SR)) / SR)), 6.25, 0.2, 0.3)
n = int(2.3 * SR); tt = np.arange(n) / SR; env = np.minimum(1, tt / 1.6) * np.minimum(1, (2.3 - tt) / 0.15)
pad = sum(np.sin(2 * np.pi * mtof(m) * (1 + 0.02 * tt) * tt) for m in (60, 64, 67, 72)) * env
add(pad, 6.3, 0.05)
# 100%! ding-ding + cheer arpeggio
add(tone(1568, 0.6, 6) + 0.6 * tone(2093, 0.6, 6), 8.55, 0.12)
add(tone(2093, 0.6, 6) + 0.6 * tone(2637, 0.6, 6), 8.75, 0.1)
for k, m in enumerate([60, 64, 67, 72, 76, 79]): add(pluck(mtof(m), 0.6), 9.2 + k * 0.09, 0.14)
add(hit(0.3, 300, 3000, 12), 9.2, 0.2)
# connection lost: error buzz, then a sad trombone (descending with vibrato)
tt = np.arange(int(0.35 * SR)) / SR; add(np.sign(np.sin(2 * np.pi * 180 * tt)) * np.exp(-tt * 3), 10.65, 0.06)
for k, (f0, d) in enumerate([(311, 0.35), (294, 0.35), (277, 0.35), (262, 1.0)]):
    n = int(d * SR); tt = np.arange(n) / SR; f = f0 * (1 + (0.03 * np.sin(2 * np.pi * 6 * tt) if d > 0.5 else 0)) * (1 - (0.04 * tt if d > 0.5 else 0))
    s = sum(np.sin(2 * np.pi * h * np.cumsum(f) / SR) / h for h in range(1, 7)) * np.minimum(1, tt / 0.03) * np.minimum(1, (d - tt) / 0.08)
    add(lp(s, 2000), 10.9 + k * 0.38, 0.09)
# horror CU: one high tick + silence; snap back into the pose
add(tone(3200, 0.05, 60), 11.5, 0.15)
add(bp(rng.standard_normal(int(0.25 * SR)), 800, 5000) * np.hanning(int(0.25 * SR)), 12.55, 0.25)
add(sweep(220, 900, 0.22, 6), 12.6, 0.18)
# "3 hours later": harp gliss, then night crickets, slower tick, trembling wobble
for k, m in enumerate(range(60, 86, 2)): add(pluck(mtof(m), 0.7), 14.4 + k * 0.045, 0.07)
for k in range(30):
    t0 = 14.9 + k * 0.105 + (0.25 if (k // 3) % 2 else 0)
    if t0 < DUR - 0.3: add(tone(4300, 0.05, 30) * np.sin(2 * np.pi * 60 * np.arange(int(0.05 * SR)) / SR), t0, 0.05, 0.6)
for k in range(4): add(hit(0.02, 2500, 7000, 200), 15.0 + k, 0.1, -0.5)
n = int(3.2 * SR); tt = np.arange(n) / SR
add(np.sin(2 * np.pi * (98 + 4 * np.sin(2 * np.pi * 9 * tt)) * tt) * np.minimum(1, tt / 0.3) * 0.5, 14.6, 0.08)
add(sweep(900, 600, 0.15, 10), 16.6, 0.05, 0.3)   # the spider's tiny bloop
t = np.arange(N) / SR
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
wavfile.write('audio_wifi.wav', SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
