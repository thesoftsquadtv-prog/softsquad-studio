# Stick-figure scene audio: light ukulele-ish loop, babble voices, bubble pops, "!" ding, high-five clap.
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 32.0; N = int(SR * DUR)
rng = np.random.default_rng(3)
L = np.zeros(N); R = np.zeros(N)
def add(s, t, g=1.0, pan=0.0):
    i = int(t * SR); s = s[:max(0, N - i)]
    l, r = np.cos((pan + 1) * np.pi / 4) * 1.414, np.sin((pan + 1) * np.pi / 4) * 1.414
    L[i:i + len(s)] += s * g * l; R[i:i + len(s)] += s * g * r
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def tone(f, d, decay=6, harm=(1, .35, .12)):
    tt = np.arange(int(d * SR)) / SR
    return sum(h * np.sin(2 * np.pi * f * (k + 1) * tt) for k, h in enumerate(harm)) * np.exp(-tt * decay)

# music: C–Am–F–G pluck pattern, quiet under everything, softer while they talk
chords = [[262, 330, 392], [220, 262, 330], [175, 220, 262], [196, 247, 294]]
beat = 0.3
for i in range(int(DUR / beat)):
    t0 = i * beat; c = chords[(i // 8) % 4]
    duck = 0.55 if 7.3 < t0 < 22.5 else 1.0
    add(tone(c[[0, 1, 2, 1][i % 4]] * 2, 0.5, 7), t0, 0.05 * duck, -0.2 + 0.4 * ((i % 4) / 3))
    if i % 4 == 0: add(tone(c[0] / 2, 0.9, 3), t0, 0.07 * duck)
# melody in the intro and the outro
mel = [(1.2, 659), (1.5, 784), (1.8, 880), (2.4, 784), (3.0, 659), (3.6, 587), (4.2, 523),
       (23.0, 523), (23.3, 587), (23.6, 659), (24.2, 784), (26.0, 880), (26.3, 784), (26.6, 880), (27.2, 1047),
       (28.4, 784), (29.0, 659), (29.6, 523)]
for t0, f in mel: add(tone(f, 0.7, 5, (1, .2, .05)), t0, 0.06, 0.1)

# babble voices (A lower, B higher), syllable blips
LINES = [('A', 7.5, 9.7), ('B', 9.9, 12.2), ('A', 12.4, 14.2), ('B', 14.4, 16.8), ('A', 17.0, 18.7), ('B', 20.3, 22.2), ('A', 21.2, 22.4)]
for who, a, b in LINES:
    base, pan = (200, -0.3) if who == 'A' else (300, 0.3)
    t = a + 0.12
    while t < b - 0.35:
        d = rng.uniform(0.06, 0.11); f = base * rng.choice([1, 1.12, 1.26, 1.5, 0.9])
        tt = np.arange(int(d * SR)) / SR
        s = (np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * 2 * f * tt)) * np.sin(np.pi * tt / d)
        add(s, t, 0.13, pan); t += d + rng.uniform(0.02, 0.06)
    # bubble pop
    tt = np.arange(int(0.08 * SR)) / SR
    pop = np.sin(2 * np.pi * (500 + 900 * tt / 0.08) * tt) * np.exp(-tt * 45)
    add(pop, a, 0.18, pan)
# "!" ding when they notice each other
add(tone(1319, 0.8, 5), 5.25, 0.1, -0.3); add(tone(1568, 0.8, 5), 5.3, 0.1, 0.3)
# high-five clap
n = int(0.12 * SR); clap = bp(rng.standard_normal(n), 900, 4000) * np.exp(-np.arange(n) / SR * 40)
add(clap, 19.45, 0.6); add(tone(2093, 0.6, 6), 19.47, 0.06)
# hearts: two soft chimes when they look back
add(tone(1047, 1.2, 3), 26.0, 0.07, -0.4); add(tone(1319, 1.2, 3), 26.05, 0.07, 0.4)

t = np.arange(N) / SR
f = np.clip(t / 0.7, 0, 1) * np.clip((DUR - t) / 1.2, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
sf.write('audio.wav', np.stack([L, R], 1) / pk * 0.8, SR, subtype='PCM_16')
print('ok')
