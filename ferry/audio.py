# Last Ferry Home — scene test audio: temp voices + ambience + sfx + a little score (all synthesised here)
import numpy as np, soundfile as sf, json, sys
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000; DUR = 75.5; N = int(SR * DUR)
rng = np.random.default_rng(7)
L = np.zeros(N); R = np.zeros(N)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR); sig = sig[:max(0, N - i)]
    l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    L[i:i + len(sig)] += sig * gain * l * 1.414; R[i:i + len(sig)] += sig * gain * r * 1.414
def env_ar(n, a, r):
    e = np.ones(n); na = int(a * SR); nr = int(r * SR)
    if na: e[:na] = np.linspace(0, 1, na)
    if nr: e[-nr:] *= np.linspace(1, 0, nr)
    return e
t = np.arange(N) / SR

# ---- water lapping against the pilings (stereo, slow swells, laps with the ferry's 4.4 s rock) ----
for ch, seed in ((L, 1), (R, 2)):
    n = np.random.default_rng(seed).standard_normal(N)
    w = lp(n, 700, 2) * 0.5 + bp(n, 180, 420) * 0.6
    sw = 0.55 + 0.25 * np.sin(2 * np.pi * t / 4.4 + seed) + 0.2 * np.sin(2 * np.pi * t / 1.7 + seed * 2)
    ch += w * sw * 0.045
# soft air bed
for ch, seed in ((L, 3), (R, 4)):
    ch += lp(np.random.default_rng(seed).standard_normal(N), 260) * 0.03

# ---- birds (first half only) ----
for k in range(14):
    tc = rng.uniform(0.5, 44)
    d = rng.uniform(0.06, 0.14); n = int(d * SR); tt = np.arange(n) / SR
    f0 = rng.uniform(2600, 4200); f = f0 + rng.uniform(-900, 900) * tt / d
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d) ** 2
    for rep in range(rng.integers(1, 4)): add(s, tc + rep * (d + 0.05), 0.02, rng.uniform(-0.8, 0.8))

# ---- distant wedding music up the steps (muffled), fades under the reveal ----
def pluck(f, d=0.9):
    n = int(d * SR); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(4 * np.pi * f * tt) + 0.15 * np.sin(6 * np.pi * f * tt)) * np.exp(-tt * 5)
mus = np.zeros(N)
notes = [392, 440, 494, 587, 494, 440, 392, 330]   # a simple dance tune, G major
bt = 0.42
for i in range(int(50 / bt)):
    tc = i * bt
    s = pluck(notes[i % 8] * (1 if (i // 8) % 2 == 0 else 1.122), 0.6)
    j = int(tc * SR); mus[j:j + len(s)] += s[:max(0, N - j)]
    if i % 2 == 0:
        b = pluck([98, 110, 82, 98][(i // 4) % 4], 0.5) * 0.9; mus[j:j + len(b)] += b[:max(0, N - j)]
mus = lp(mus, 900, 4)   # far away, up the hill
mg = np.clip(1 - (t - 47.5) / 2.5, 0, 1) * (1 + 0.8 * np.clip(1 - np.abs(t - 28.5) / 1.6, 0, 1))
L += mus * mg * 0.022; R += mus * mg * 0.016

# ---- score: light marimba opening, a warm pad for the kindness, nothing after the reveal ----
def marimba(f, d=0.5):
    n = int(d * SR); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * 4 * f * tt) * np.exp(-tt * 30)) * np.exp(-tt * 9)
for i, (tc, f) in enumerate([(0.6, 523), (0.85, 659), (1.1, 784), (1.6, 659), (2.1, 587), (2.6, 523), (3.1, 494), (3.6, 523)]):
    add(marimba(f), tc, 0.09, -0.2 + 0.05 * i)
# the hang: a little pizzicato "bonk" as Kito's smile sags
add(marimba(196, 0.4) * 1.2, 19.25, 0.12, -0.15); add(marimba(185, 0.5) * 1.2, 19.5, 0.1, -0.15)
# pad: 29.8–40 (door opens, handoff), soft fade out by 41
def pad(freqs, d):
    n = int(d * SR); tt = np.arange(n) / SR; s = np.zeros(n)
    for f in freqs:
        for det in (-0.6, 0.6): s += np.sin(2 * np.pi * (f + det) * tt + rng.uniform(0, 6))
    return lp(s, 1400) * env_ar(n, 1.6, 3.0)
add(pad([196, 247, 294, 392], 11.0), 29.9, 0.018)

# ---- sfx ----
def creak(d=0.6, f0=170, f1=120, rate=38):
    n = int(d * SR); tt = np.arange(n) / SR
    rate_t = rate * (1 + 0.4 * np.sin(2 * np.pi * tt / d))
    ph = np.cumsum(rate_t) / SR
    pulses = (np.mod(ph, 1) < 0.02).astype(float) * rng.uniform(0.5, 1, n)
    f = np.linspace(f0, f1, n)
    s = bp(pulses, 300, 1800, 2) + 0.6 * bp(pulses, f0 * 2, f0 * 5, 2)
    return s * np.sin(np.pi * tt / d) ** 0.7
for tc, g in [(1.6, 0.5), (19.15, 0.55), (46.5, 0.25), (56.0, 0.3), (67.8, 0.6), (72.4, 0.5)]:
    add(creak(rng.uniform(0.5, 0.9), rate=rng.uniform(28, 45)), tc, g, 0.3)
# rope/ferry creak on each rock (period 4.4 s), softer
for k in range(17):
    add(creak(0.45, rate=30), 1.1 + k * 4.4, 0.18, 0.75)
# door: latch click + creak as Sefa opens it
click = bp(rng.standard_normal(int(0.03 * SR)), 1500, 5000) * np.exp(-np.arange(int(0.03 * SR)) / SR * 150)
add(click, 29.68, 0.6, -0.5); add(creak(0.8, rate=22), 29.78, 0.7, -0.5)
# cake board touches the bench: a soft wooden tock + tiny settle
def tock(d=0.18):
    n = int(d * SR); tt = np.arange(n) / SR; x = rng.standard_normal(n) * np.exp(-tt * 70)
    return (bp(x, 250, 600) * 1.4 + bp(x, 800, 1600) * 0.6)
add(tock(), 59.35, 0.9, 0.15); add(tock() * 0.4, 59.47, 0.5, 0.15)
# straightening the board: a short dry scrape
sc = bp(rng.standard_normal(int(0.35 * SR)), 900, 3500) * env_ar(int(0.35 * SR), 0.05, 0.2)
add(sc, 62.55, 0.06, 0.15); add(sc[:int(0.2 * SR)], 63.05, 0.05, 0.15)
# dress rustle as the bride goes in
ru = bp(rng.standard_normal(int(2.3 * SR)), 2000, 7000) * (0.5 + 0.5 * np.abs(np.sin(np.arange(int(2.3 * SR)) / SR * np.pi * 1.9))) * env_ar(int(2.3 * SR), .3, .6)
add(ru, 36.6, 0.012, -0.3)

# ---- voices ----
PAN = {'sefa': -0.35, 'kito': -0.2, 'bride': -0.05, 'tavi': 0.12, 'nia': 0.3}
LINES = [('sefa1', 'sefa', 4.9), ('kito1', 'kito', 6.8), ('bride1', 'bride', 10.1), ('kito2', 'kito', 13.2),
         ('bride2a', 'bride', 22.8), ('bride2b', 'bride', 25.0), ('sefa2', 'sefa', 30.4),
         ('sefa3a', 'sefa', 39.3), ('sefa3b', 'sefa', 40.6), ('nia1', 'nia', 45.4), ('sefa4', 'sefa', 48.3),
         ('tavi1', 'tavi', 63.6), ('tavi2', 'tavi', 65.35)]
for n, who, t0 in LINES:
    v, sr = sf.read(f'vo/{n}.wav')
    v = resample_poly(v, SR, sr); v = v / (np.max(np.abs(v)) + 1e-9)
    v = hp(v, 90)
    add(v, t0, 0.42, PAN[who])
    # a touch of open-air reflection off the hut wall
    add(lp(v, 3000) * 0.08, t0 + 0.045, 1.0, -PAN[who])

# ---- master: fade in/out, gentle limit ----
fade = np.clip(t / 0.8, 0, 1) * np.clip((DUR - t) / 1.5, 0, 1)
L *= fade; R *= fade
pk = max(np.max(np.abs(L)), np.max(np.abs(R)))
L = np.tanh(L / pk * 1.1) * 0.85; R = np.tanh(R / pk * 1.1) * 0.85
sf.write(sys.argv[1] if len(sys.argv) > 1 else 'ferry_audio.wav', np.stack([L, R], 1), SR, subtype='PCM_16')
print('ok')
