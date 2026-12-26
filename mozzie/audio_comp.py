# I Am Dougie Sunday compilation sounds: intro gag, outro gag, title-card sting. usage: audio_comp.py intro|outro|card out.wav
import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter
SR = 48000
rng = np.random.default_rng(7)
def bp(x, lo, hi): b, a = butter(2, [lo / (SR / 2), hi / (SR / 2)], 'band'); return lfilter(b, a, x)
def lp(x, f): b, a = butter(2, f / (SR / 2)); return lfilter(b, a, x)
def env(n, a=0.005, d=0.2):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def add(buf, t0, sig, g=1.0):
    i = int(t0 * SR); j = min(len(buf), i + len(sig)); buf[i:j] += sig[:j - i] * g
def pluck(f, dur=0.5, g=1.0):
    n = int(dur * SR); t = np.arange(n) / SR; s = sum(np.sin(2 * np.pi * f * k * t) * (0.6 ** k) for k in range(1, 6)); return s * env(n, 0.003, 0.18) * g
def tone(f0, f1, dur, wave='sin'):
    n = int(dur * SR); f = np.linspace(f0, f1, n); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) if wave == 'sin' else np.sign(np.sin(ph)) * 0.5 + 0.5 * np.sin(ph)
def noise(dur, lo, hi, a=0.005, d=0.1): n = int(dur * SR); return bp(rng.standard_normal(n), lo, hi) * env(n, a, d)
def bonk(): n = int(0.5 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (180 * np.exp(-t * 6) + 70) * t) * env(n, 0.002, 0.12) + noise(0.5, 200, 2500, 0.001, 0.03) * 0.8)
def thud(): n = int(0.5 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (90 * np.exp(-t * 5) + 40) * t) * env(n, 0.002, 0.15) * 1.3 + noise(0.5, 80, 900, 0.001, 0.06) * 0.8
def tink(): return pluck(2400, 0.4, 0.5) + pluck(3600, 0.4, 0.25)
def whistle(t0, t1): return tone(1800, 500, t1 - t0) * np.linspace(0.15, 0.3, int((t1 - t0) * SR))
def wahwah(t0, buf):   # sad trombone: three falling notes then a long wobbly one
    for k, (f, d) in enumerate([(311, 0.32), (294, 0.32), (277, 0.32), (262, 0.9)]):
        n = int(d * SR); t = np.arange(n) / SR; vib = 1 + (0.02 * np.sin(2 * np.pi * 6 * t) if k == 3 else 0)
        ph = 2 * np.pi * np.cumsum(f * vib * (1 - 0.04 * t / d)) / SR; s = sum(np.sin(ph * h) / h for h in range(1, 8))
        add(buf, t0 + sum([0.32] * k), lp(s, 1800) * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.08), 0.22)
def bed(buf, t0, t1, seed=3):   # bouncy plucked bed: C – Am – F – G, 8th notes at 132 bpm
    r = np.random.default_rng(seed); prog = [[262, 330, 392], [220, 262, 330], [175, 220, 262], [196, 247, 294]]; step = 60 / 132 / 2; k = 0; t = t0
    while t < t1 - 0.1:
        ch = prog[(k // 8) % 4]; f = ch[[0, 1, 2, 1][k % 4]] * (2 if k % 8 in (3, 7) else 1); add(buf, t, pluck(f, 0.4, 0.22 + 0.05 * r.random()))
        if k % 4 == 0: add(buf, t, pluck(ch[0] / 2, 0.6, 0.3))
        t += step; k += 1
mode, out = sys.argv[1], sys.argv[2]
if mode == 'intro':
    D = 8.4; buf = np.zeros(int(D * SR)); TT, TB = 4.3, 4.3 + 0.12 + np.sqrt(2 * (446 - 294) / 2200)
    bed(buf, 0, 2.4)
    add(buf, 1.3, noise(0.25, 1500, 6000, 0.01, 0.08), 0.6)           # cord yank
    add(buf, 1.55, noise(0.6, 300, 3000, 0.15, 0.3) * np.sin(np.linspace(0, np.pi, int(0.6 * SR))), 0.6)   # unroll
    add(buf, 2.4, tone(400, 120, 0.25) * env(int(0.25 * SR), 0.002, 0.1), 0.3)   # needle-off
    for k in range(6): add(buf, 2.9 + k * 0.24, bp(tone(4200, 4300, 0.1, 'sq'), 3500, 6000) * env(int(0.1 * SR), 0.005, 0.03), 0.25)   # crickets
    add(buf, TT, tink(), 0.9); add(buf, TT + 0.12, whistle(TT + 0.12, TB), 1); add(buf, TB, bonk(), 1.0)
    for k in range(3): add(buf, TB + 0.35 + k * 0.33, tone(2600, 3400, 0.12) * env(int(0.12 * SR), 0.01, 0.05), 0.12)   # dizzy tweets
    add(buf, TB + 0.75, thud(), 0.5)
    wahwah(TB + 1.35, buf)
elif mode == 'outro':
    D = 7.2; buf = np.zeros(int(D * SR)); bed(buf, 0, 3.0, 5)
    add(buf, 3.0, noise(0.2, 800, 5000, 0.001, 0.04), 0.9); add(buf, 3.0, pluck(180, 0.2, 0.4))   # crk
    add(buf, 3.4, noise(0.3, 300, 3000, 0.001, 0.05), 0.8); add(buf, 3.4, pluck(320, 0.3, 0.4))   # clack
    add(buf, 3.55, thud(), 1.0)
    for k in range(3): add(buf, 3.9 + k * 0.33, tone(2600, 3400, 0.12) * env(int(0.12 * SR), 0.01, 0.05), 0.12)
    wahwah(5.9, buf)
elif mode == 'intro2':   # party popper: bed, string creak, POP + confetti rustle, pff, dizzy-free wah-wah
    D = 6.0; buf = np.zeros(int(D * SR)); bed(buf, 0, 1.6, 9)
    add(buf, 1.0, tone(300, 520, 0.4) * env(int(0.4 * SR), 0.2, 0.2), 0.15)          # string stretch
    add(buf, 1.6, noise(0.25, 300, 6000, 0.0005, 0.03), 1.2); add(buf, 1.6, bonk() * 0.4, 0.5)   # POP
    add(buf, 1.62, noise(1.6, 2500, 9000, 0.02, 0.6), 0.22)                          # confetti flutter
    for k in range(4): add(buf, 1.75 + k * 0.11, tink(), 0.12)
    add(buf, 3.1, noise(0.18, 600, 3000, 0.005, 0.05), 0.6)                            # pff
    wahwah(3.9, buf)
elif mode == 'outro2':  # lights out: bed, click, darkness hush, shuffling steps, BONK, tweets, ow
    D = 7.0; buf = np.zeros(int(D * SR)); bed(buf, 0, 2.2, 11)
    add(buf, 2.2, noise(0.05, 2000, 8000, 0.0005, 0.01), 1.0); add(buf, 2.2, pluck(1800, 0.1, 0.3))   # click
    for k in range(7): add(buf, 3.25 + k * 0.17, noise(0.12, 200, 1500, 0.01, 0.05), 0.35)   # shuffling steps in the dark
    add(buf, 4.4, bonk(), 1.0); add(buf, 4.42, pluck(140, 0.6, 0.5))                       # BONK on the wooden pole
    for k in range(3): add(buf, 4.75 + k * 0.33, tone(2600, 3400, 0.12) * env(int(0.12 * SR), 0.01, 0.05), 0.12)
    add(buf, 5.4, tone(260, 180, 0.35) * env(int(0.35 * SR), 0.03, 0.15), 0.25)          # ow
    wahwah(5.6, buf)
else:
    D = 3.0; buf = np.zeros(int(D * SR))
    add(buf, 0.02, noise(0.3, 1200, 7000, 0.05, 0.1), 0.35)            # paper swish
    for k, f in enumerate([523, 659, 784]): add(buf, 0.18 + k * 0.09, pluck(f, 0.5, 0.35))   # sting
    add(buf, 0.25, tone(220, 520, 0.25) * env(int(0.25 * SR), 0.01, 0.12), 0.15)   # head pops up (boing)
t = np.arange(len(buf)) / SR; buf *= np.minimum(1, (D - t) / 0.3)
buf = buf / (np.abs(buf).max() + 1e-9) * 0.8
st = np.stack([buf, np.roll(buf, int(0.008 * SR)) * 0.95], 1)
wavfile.write(out, SR, (st * 32767).astype(np.int16)); print('ok', mode)
