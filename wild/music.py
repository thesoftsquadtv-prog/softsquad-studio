#!/usr/bin/env python3
"""Original calm documentary score for Into the Wild Hours (every note synthesised here).
  music.py out.wav seconds [seed] [mood]   mood: winter (default) | warm
Soft string pad + felt piano motifs + low drone + a breath of wind. Stereo 44.1 kHz."""
import sys, numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 44100
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
MOODS = {  # chord roots/intervals, 4 chords, slow
    "winter": [(50, [0, 7, 15, 19]), (46, [0, 7, 16, 19]), (53, [0, 7, 16, 21]), (48, [0, 7, 14, 19])],   # Dm(add) Bb F/A-ish C sus
    "warm":   [(48, [0, 7, 16, 19]), (45, [0, 7, 15, 19]), (53, [0, 7, 16, 19]), (55, [0, 7, 14, 17])],
}
def pad_note(f, n, rng):
    t = np.arange(n) / SR; x = np.zeros(n)
    for d in (-0.004, 0, 0.0035):                      # three detuned voices
        ph = rng.uniform(0, 2 * np.pi)
        saw = 2 * ((f * (1 + d) * t + ph / (2 * np.pi)) % 1) - 1
        x += saw
    x = lp(x, 900)
    return x * (1 + 0.15 * np.sin(2 * np.pi * 0.2 * t + rng.uniform(0, 6)))
def piano(m, dur, vel):
    n = int(dur * SR); t = np.arange(n) / SR; f = mtof(m)
    x = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / 0.8)
         + 0.15 * np.sin(2 * np.pi * 3.01 * f * t) * np.exp(-t / 0.3))
    e = np.minimum(1, t / 0.012) * np.exp(-t / 2.2)
    return lp(x * e, 3200) * vel
def make(out, secs, seed=7, mood="winter"):
    rng = np.random.default_rng(seed); N = int((secs + 4) * SR)
    L = np.zeros(N); R = np.zeros(N)
    prog = MOODS[mood]; cl = 8.0                      # seconds per chord
    nch = int(np.ceil((secs + 4) / cl))
    for c in range(nch):
        root, iv = prog[c % 4]; s = int(c * cl * SR); n = int((cl + 3) * SR)
        env = np.minimum(1, np.arange(n) / (2.5 * SR)) * np.minimum(1, (n - np.arange(n)) / (3 * SR))
        for k, i in enumerate(iv):
            v = pad_note(mtof(root + 12 + i), n, rng) * env * 0.05
            pan = 0.3 + 0.4 * (k / 3)
            e = min(N, s + n); L[s:e] += v[:e - s] * (1 - pan); R[s:e] += v[:e - s] * pan
        d = np.sin(2 * np.pi * mtof(root - 12) * np.arange(n) / SR) * env * 0.06   # drone
        e = min(N, s + n); L[s:e] += d[:e - s]; R[s:e] += d[:e - s]
        # felt-piano motif: 3-4 notes from the chord, unhurried
        notes = [root + 24 + iv[j] for j in rng.permutation(len(iv))[:rng.integers(2, 4)]]
        for j, m in enumerate(notes):
            st = c * cl + 0.6 + j * rng.uniform(1.3, 2.2)
            p = piano(m, 5, rng.uniform(0.07, 0.11)); i0 = int(st * SR); e2 = min(N, i0 + len(p))
            pan = rng.uniform(0.35, 0.65); L[i0:e2] += p[:e2 - i0] * (1 - pan) * 1.2; R[i0:e2] += p[:e2 - i0] * pan * 1.2
    wind = bp(rng.standard_normal(N), 250, 1200); wind *= 0.5 + 0.5 * np.sin(2 * np.pi * np.arange(N) / SR / 9.0) ** 2
    L += wind * 0.012; R += np.roll(wind, 2000) * 0.012
    # simple room: two short delays
    for dl, g in ((0.031, 0.25), (0.047, 0.2)):
        k = int(dl * SR); L[k:] += R[:-k] * g; R[k:] += L[:-k] * g
    st = np.stack([L, R], 1)[: int(secs * SR)]
    fo = int(3 * SR); st[-fo:] *= np.linspace(1, 0, fo)[:, None]
    st[: int(1.5 * SR)] *= np.linspace(0, 1, int(1.5 * SR))[:, None]
    st = st / np.abs(st).max() * 0.6
    wavfile.write(out, SR, (st * 32767).astype(np.int16))
if __name__ == "__main__":
    make(sys.argv[1], float(sys.argv[2]), int(sys.argv[3]) if len(sys.argv) > 3 else 7, sys.argv[4] if len(sys.argv) > 4 else "winter")
