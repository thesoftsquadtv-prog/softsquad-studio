# I Am Dougie ep2 "The Pepper" sound: smug pizzicato, glass slide, crunch + chewing, a "ding" on the thumbs-up, the ominous
# silence + drone, kettle-whistle ears, arm-stretch boing, glass clink, gulps, relieved "ahh", hiccup, fire whoosh, sizzle,
# smoke alarm beeps in sync with the LED (on when floor(t*4) is even). All synthesised.
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 19.5; N = int(SR * DUR)
rng = np.random.default_rng(22)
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
# kitchen room tone
L += lp(rng.standard_normal(N), 300) * 0.01; R += lp(rng.standard_normal(N), 300) * 0.01
# smug sneaky pizzicato (0–2.6) and a cocky two-note tag on the thumbs-up
for k, m in enumerate([60, 63, 67, 63, 60, 63, 67, 70, 72]): add(pluck(mtof(m)), 0.1 + k * 0.27, 0.12, -0.2)
# glass slides along the worktop
n = int(0.8 * SR); tt = np.arange(n) / SR
add(bp(rng.standard_normal(n), 1500, 5000) * np.sin(np.pi * tt / 0.8) * (0.6 + 0.4 * np.sin(2 * np.pi * 37 * tt)), 1.4, 0.12, 0.5)
add(tone(2300, 0.3, 14), 2.2, 0.04, 0.6)
# the chilli goes in: crunch, then chewing
add(hit(0.12, 800, 7000, 25) * 1.4, 3.15, 0.5)
for k in range(8): add(hit(0.07, 500, 4000, 45), 3.35 + k * 0.17, 0.2)
add(tone(1568, 0.6, 6) + 0.6 * tone(2093, 0.6, 6), 4.6, 0.08)
for k, m in enumerate([72, 79]): add(pluck(mtof(m), 0.4), 4.75 + k * 0.18, 0.12)
# 6.0 it hits: everything stops, a single tick, a low swelling drone
add(tone(3200, 0.05, 60), 6.0, 0.18)
n = int(1.3 * SR); tt = np.arange(n) / SR
add(np.sin(2 * np.pi * 55 * tt) * np.minimum(1, tt / 0.9) * 0.6 + bp(rng.standard_normal(n), 60, 200) * np.minimum(1, tt / 0.9) * 0.3, 6.05, 0.35)
add(hit(0.6, 200, 2000, 6), 7.2, 0.25)                       # the face goes red: a whoomp
# kettle-whistle ears (rising pitch, wobble) 7.4–10.0
n = int(2.6 * SR); tt = np.arange(n) / SR; f = 1800 + 900 * np.minimum(1, tt / 1.2) + 40 * np.sin(2 * np.pi * 7 * tt)
wh = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * bp(rng.standard_normal(n), 1500, 4000)) * np.minimum(1, tt / 0.3) * np.minimum(1, (2.6 - tt) / 0.2)
add(wh, 7.4, 0.07, -0.4); add(wh, 7.45, 0.07, 0.4)
# arm stretch: rising springy boing, glass clink, snap back
add(sweep(180, 900, 0.4, 4) * (1 + 0.5 * np.sin(2 * np.pi * 30 * np.arange(int(0.4 * SR)) / SR)), 8.75, 0.2, 0.5)
add(tone(3500, 0.4, 10) + 0.5 * tone(5100, 0.4, 12), 9.35, 0.1, 0.6)
add(sweep(900, 200, 0.35, 5), 9.4, 0.15, 0.2)
# gulps
for k in range(5):
    n = int(0.18 * SR); tt = np.arange(n) / SR
    add(lp(np.sin(2 * np.pi * np.cumsum(140 + 260 * tt / 0.18) / SR) * np.sin(np.pi * tt / 0.18), 900) + 0.3 * hit(0.18, 100, 800, 20), 10.15 + k * 0.32, 0.45)
# relieved "ahh" (breathy, falling)
n = int(0.9 * SR); tt = np.arange(n) / SR
ah = bp(rng.standard_normal(n), 400, 1800) * np.sin(np.pi * tt / 0.9) * 0.6 + 0.4 * np.sin(2 * np.pi * np.cumsum(220 - 70 * tt) / SR) * np.sin(np.pi * tt / 0.9)
add(lp(ah, 2500), 11.85, 0.3)
# hiccup, then the fire burp: whoosh + roar, then sizzle and crackle
add(sweep(300, 700, 0.12, 12), 12.95, 0.4); add(hit(0.08, 300, 2000, 40), 12.95, 0.4)
n = int(0.9 * SR); tt = np.arange(n) / SR
roar = lp(rng.standard_normal(n), 900) * np.minimum(1, tt / 0.05) * np.exp(-tt * 2.2) + bp(rng.standard_normal(n), 1500, 6000) * np.exp(-tt * 5) * 0.4
add(roar, 13.4, 0.9)
n = int(1.6 * SR); tt = np.arange(n) / SR
add(bp(rng.standard_normal(n), 3000, 9000) * np.exp(-tt * 1.8) * (rng.random(n) > 0.6), 14.2, 0.12)
for k in range(9): add(hit(0.03, 1500, 7000, 120), 14.25 + rng.uniform(0, 1.2), 0.25)
# smoke alarm: 3.1 kHz square-ish beep while the LED is on (floor(t*4) even), from 15.2
tt = np.arange(int(0.25 * SR)) / SR
beep = np.sign(np.sin(2 * np.pi * 3100 * tt)) * 0.5 + np.sin(2 * np.pi * 3100 * tt) * 0.5
beep = bp(beep, 1500, 8000) * np.minimum(1, tt / 0.005) * np.minimum(1, (0.25 - tt) / 0.005)
for k in range(int(15.2 * 2), int(DUR * 2)):
    t0 = k / 2.0
    if t0 >= 15.2: add(beep, t0, 0.09 if t0 < 16.2 else 0.06, 0.1)
# a pathetic little "ding" with the final thumbs-up
add(tone(1568, 0.5, 8) * 0.6, 16.4, 0.05)
t = np.arange(N) / SR
f = np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
wavfile.write('audio_pepper.wav', SR, (np.stack([L, R], 1) / pk * 0.85 * 32767).astype(np.int16))
print('ok')
