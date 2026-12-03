# "me vs the 3am mosquito" sound: buzz panned by the mosquito's position, silence, slap, lamp clicks,
# standoff drum, whack + boing, dizzy birds, tiny "bzz" snore. All synthesised.
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000; DUR = 22.5; N = int(SR * DUR)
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

# room tone: a faint night hush
L += lp(rng.standard_normal(N), 400) * 0.012; R += lp(rng.standard_normal(N), 400) * 0.012

# mosquito buzz: sawtooth ~620 Hz with wobble; loudness/pan follow where it is
def buzz(a, b, vol, pan):
    n = int((b - a) * SR); tt = np.arange(n) / SR
    f = 620 + 40 * np.sin(2 * np.pi * 7 * tt) + 25 * np.sin(2 * np.pi * 2.3 * tt)
    ph = np.cumsum(f) / SR; s = 2 * (ph % 1) - 1
    s = bp(s, 400, 4000) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * tt) ** 2)
    v = np.interp(tt, np.linspace(0, b - a, len(vol)), vol) * env(n, 0.05, 0.05)
    p = np.interp(tt, np.linspace(0, b - a, len(pan)), pan)
    l, r = np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)
    i = int(a * SR); L[i:i + n] += s * v * l; R[i:i + n] += s * v * r
buzz(0.8, 3.0, [0.05, 0.2, 0.5, 0.9], [0.9, 0.4, 0, -0.5])          # flies in to his ear
buzz(5.2, 6.72, [0.6, 1.0, 0.7, 1.0, 0.8], [-0.7, 0.2, -0.6, 0.3, -0.4])  # right at the ear again
buzz(6.75, 7.5, [0.8, 0.3, 0.05], [-0.3, 0.3, 0.6])                   # escapes
buzz(12.6, 13.35, [0.05, 0.4, 0.9], [0.6, 0.3, 0])                    # lands on his nose
buzz(15.45, 16.2, [0.8, 0.3, 0.02], [0, 0.4, 0.7])                    # escapes again
buzz(18.6, 19.55, [0.1, 0.35, 0.3], [0, 0.5, 0.7])
buzz(19.9, 20.6, [0.3, 0.4, 0.1], [0.7, 0.2, 0])

def noise_hit(d, a, b, decay):
    n = int(d * SR); return bp(rng.standard_normal(n), a, b) * np.exp(-np.arange(n) / SR * decay)
def pm(*a):
    n = max(len(x) for x in a); o = np.zeros(n)
    for x in a: o[:len(x)] += x
    return o
def tone(f, d, decay=6):
    tt = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * tt) * np.exp(-tt * decay)
# eyes snap open: a little "ding" sting
add(tone(1760, 0.6, 7) + 0.5 * tone(2637, 0.6, 9), 3.0, 0.12)
# SLAP
add(pm(noise_hit(0.15, 700, 6000, 30) * 1.6, tone(180, 0.15, 30)), 6.73, 0.8, -0.2)
# lamp clicks on / off
for tc in (7.58, 19.72): add(noise_hit(0.03, 2000, 7000, 160), tc, 0.5, 0.6)
# standoff: low drum hits + a held tense string
for tc in (10.0, 10.9, 11.8, 12.3, 12.6):
    add(pm(tone(70, 0.6, 7) * 1.5, noise_hit(0.08, 80, 400, 30)), tc, 0.5)
tt = np.arange(int(2.6 * SR)) / SR
strings = sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 5 * tt) * 0.3) for f in (220, 233.1)) * env(len(tt), 0.8, 0.4)
add(lp(strings, 1200), 10.0, 0.05)
# the "...": a single plucked note when his eyes cross
add(tone(392, 0.8, 5), 13.4, 0.15); add(tone(370, 0.9, 4), 14.3, 0.12)
# WHACK + boing
add(pm(noise_hit(0.12, 400, 5000, 25) * 1.6, tone(140, 0.2, 18)), 15.5, 0.9)
n = int(0.7 * SR); tb = np.arange(n) / SR
boing = np.sin(2 * np.pi * np.cumsum(220 + 120 * np.sin(2 * np.pi * 9 * tb) * np.exp(-tb * 3)) / SR) * np.exp(-tb * 4)
add(boing, 15.52, 0.25)
# thump onto the mattress
add(pm(lp(noise_hit(0.25, 40, 600, 14), 300) * 2, tone(55, 0.3, 10)), 16.4, 0.7)
# dizzy birds
for k in range(9):
    tc = 16.6 + k * 0.28; f = [2600, 3100, 2800][k % 3]
    n = int(0.09 * SR); tt2 = np.arange(n) / SR
    add(np.sin(2 * np.pi * np.cumsum(f + 900 * tt2 / 0.09) / SR) * np.sin(np.pi * tt2 / 0.09), tc, 0.06, [-0.5, 0.5, 0][k % 3])
# lullaby music box when it's over
for i, (tc, f) in enumerate([(20.2, 784), (20.6, 659), (21.0, 523), (21.4, 587), (21.8, 523)]):
    add(tone(f, 1.0, 4) + 0.3 * tone(f * 2, 1.0, 6), tc, 0.07)
# tiny "bzz" snores from the mosquito
for tc in (21.0, 21.9):
    n = int(0.35 * SR); tt3 = np.arange(n) / SR
    s = np.sign(np.sin(2 * np.pi * 300 * tt3)) * np.sin(np.pi * tt3 / 0.35) * (0.6 + 0.4 * np.sin(2 * np.pi * 30 * tt3))
    add(bp(s, 300, 3000), tc, 0.06, 0.1)
# his snoring at the start
for tc in (0.2, 1.6):
    n = int(0.9 * SR); tt4 = np.arange(n) / SR
    add(lp(rng.standard_normal(n), 300) * np.sin(np.pi * tt4 / 0.9) ** 2 * (1 + 0.5 * np.sin(2 * np.pi * 30 * tt4)), tc, 0.25)

f = np.clip(t / 0.4, 0, 1) * np.clip((DUR - t) / 0.8, 0, 1)
L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max())
sf.write('audio.wav', np.stack([L, R], 1) / pk * 0.85, SR, subtype='PCM_16')
print('ok')
