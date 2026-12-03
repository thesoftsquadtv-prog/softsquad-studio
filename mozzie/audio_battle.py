# "me vs the 3am mosquito" sound: buzz panned by the mosquito's position, silence, slap, lamp clicks,
# standoff drum, whack + boing, dizzy birds, tiny "bzz" snore. All synthesised.
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 32.5; N = int(SR * DUR)
rng = np.random.default_rng(11)
L = np.zeros(N); R = np.zeros(N); t = np.arange(N) / SR
def add(s, t0, g=1.0, pan=0.0):
    i = int(t0 * SR); s = s[:max(0, N - i)]
    l, r = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414
    L[i:i + len(s)] += s * g * l; R[i:i + len(s)] += s * g * r
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def env(n, a, r):
    e = np.ones(n); na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, 1, na)
    if nr: e[-nr:] *= np.linspace(1, 0, nr)
    return e


L += lp(rng.standard_normal(N), 400) * 0.012; R += lp(rng.standard_normal(N), 400) * 0.012
def buzz(a, b, vol, pan):
    n = int((b - a) * SR); tt = np.arange(n) / SR
    f = 620 + 40 * np.sin(2 * np.pi * 7 * tt) + 25 * np.sin(2 * np.pi * 2.3 * tt)
    ph = np.cumsum(f) / SR; s = 2 * (ph % 1) - 1
    s = bp(s, 400, 4000) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * tt) ** 2)
    v = np.interp(tt, np.linspace(0, b - a, len(vol)), vol) * env(n, 0.05, 0.05)
    p = np.interp(tt, np.linspace(0, b - a, len(pan)), pan)
    i = int(a * SR); L[i:i + n] += s * v * np.cos((p + 1) * np.pi / 4); R[i:i + n] += s * v * np.sin((p + 1) * np.pi / 4)
def hit(d, a, b, decay): n = int(d * SR); return bp(rng.standard_normal(n), a, b) * np.exp(-np.arange(n) / SR * decay)
def tone(f, d, decay=6): tt = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * tt) * np.exp(-tt * decay)
def pm(*a):
    n = max(len(x) for x in a); o = np.zeros(n)
    for x in a: o[:len(x)] += x
    return o
def metal(f0, d, g):
    tt = np.arange(int(d * SR)) / SR
    return sum(np.sin(2 * np.pi * f0 * k * tt) * np.exp(-tt * (3 + k)) / k for k in (1, 2.76, 5.4, 8.9)) * g
def steps(a, b, rate, g, heavy=False):
    t0 = a
    while t0 < b: add(lp(hit(0.09, 60, 900 if heavy else 1400, 40), 800) * 2, t0, g, 0.1); t0 += 1 / rate
for tc in (0.2, 1.6):
    n = int(0.9 * SR); tt = np.arange(n) / SR
    add(lp(rng.standard_normal(n), 300) * np.sin(np.pi * tt / 0.9) ** 2 * (1 + 0.5 * np.sin(2 * np.pi * 30 * tt)), tc, 0.25)
buzz(0.8, 3.0, [0.05, 0.3, 0.7, 0.9], [0.9, 0.4, 0, -0.4])
add(tone(1760, 0.6, 7) + 0.5 * tone(2637, 0.6, 9), 3.0, 0.12)
buzz(3.6, 4.85, [0.6, 1.0, 0.7, 1.0], [-0.6, 0.2, -0.5, 0.2])
add(pm(hit(0.15, 700, 6000, 30) * 1.6, tone(180, 0.15, 30)), 4.86, 0.8, -0.2)
buzz(4.86, 6.0, [0.8, 0.3, 0.05], [-0.2, 0.4, 0.7])
n = int(0.35 * SR); add(bp(rng.standard_normal(n), 300, 3000) * np.sin(np.pi * np.arange(n) / n), 6.0, 0.25)
steps(6.35, 8.0, 3.6, 0.4)
for tc in (8.45, 26.25): add(hit(0.03, 2000, 7000, 160) * 1.5, tc, 0.6, 0.6)
add(metal(520, 1.0, 1.0), 9.2, 0.18)                     # colander on
add(lp(hit(0.3, 40, 500, 12), 300) * 3, 10.0, 0.5)       # cushion thump
add(metal(780, 1.4, 1.0), 10.8, 0.2)                     # pot lid
n = int(0.6 * SR); tt = np.arange(n) / SR                 # knife shing
add(pm(bp(rng.standard_normal(n), 4000, 9000) * np.exp(-tt * 6), tone(3800, 0.6, 6) * 0.3), 11.6, 0.25)
steps(12.4, 13.4, 3.0, 0.5, True)
for tc in (13.5, 14.3, 15.1, 15.9, 16.4):
    add(pm(tone(70, 0.6, 7) * 1.5, hit(0.08, 80, 400, 30)), tc, 0.45)
for k in range(10):
    m = int(0.05 * SR); t3 = np.arange(m) / SR
    add(np.sin(2 * np.pi * 4300 * t3) * np.sin(np.pi * t3 / 0.05), 15.2 + (k // 3) * 0.55 + (k % 3) * 0.07, 0.04, 0.6)
for tc, f in [(17.1, 523), (17.4, 659), (17.7, 784), (18.2, 1047)]: add(tone(f, 0.9, 4), tc, 0.07)
for k in range(9):                                        # dawn birds
    tc = 19.2 + k * 0.42 + rng.uniform(0, 0.2); m = int(0.1 * SR); t2 = np.arange(m) / SR
    add(np.sin(2 * np.pi * np.cumsum(2600 + 1400 * t2 / 0.1) / SR) * np.sin(np.pi * t2 / 0.1), tc, 0.035, rng.uniform(-0.7, 0.7))
n = int(1.1 * SR); tt = np.arange(n) / SR                 # yawn
add(lp(rng.standard_normal(n), 900) * np.sin(np.pi * tt / 1.1) + 0.5 * np.sin(2 * np.pi * np.cumsum(260 - 120 * tt) / SR) * np.sin(np.pi * tt / 1.1), 20.7, 0.18)
n = int(0.9 * SR); tt = np.arange(n) / SR                 # sigh
add(lp(rng.standard_normal(n), 700) * np.exp(-tt * 2.5), 22.4, 0.25)
add(pm(metal(780, 1.6, 1.0), hit(0.1, 600, 6000, 30)), 23.42, 0.25)   # lid clang on the floor
add(pm(metal(2400, 0.5, 0.6), hit(0.06, 2000, 8000, 50)), 23.78, 0.2)  # knife clatter
add(metal(520, 1.0, 0.8), 24.25, 0.18)                               # colander bounce
add(lp(hit(0.3, 40, 500, 12), 300) * 3, 24.05, 0.4)                 # cushion drop
steps(24.6, 25.8, 2.2, 0.3)
n = int(0.6 * SR); tt = np.arange(n) / SR                            # bed creak
add(bp((np.mod(np.cumsum(28 + 8 * tt) / SR, 1) < 0.03).astype(float), 300, 1800) * np.sin(np.pi * tt / 0.6), 26.7, 0.6)
for tc, f in [(27.3, 784), (27.7, 659), (28.1, 523)]: add(tone(f, 1.0, 4), tc, 0.06)
buzz(28.3, 29.2, [0.05, 0.4, 1.0], [0.8, 0.4, 0])
buzz(29.2, 31.5, [1.0, 0.8, 0.9, 0.7], [0, -0.3, 0.2, 0])
add(pm(tone(1760, 0.8, 5), tone(1319, 0.8, 5) * 0.7), 29.2, 0.14)
t = np.arange(N) / SR
f = np.clip(t / 0.4, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
sf.write('audio_battle.wav', np.stack([L, R], 1) / pk * 0.85, SR, subtype='PCM_16')
print('ok')
