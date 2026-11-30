#!/usr/bin/env python3
"""Cinematic wildlife score for Into the Wild Hours (all synthesised here, original).
  score.py cues.json out.wav
cues.json: {"length": 66, "key": 50 (midi root, D3), "tension": 18.0, "drop": 33.0, "strike": 35.5, "resolve": 41.0}
- opening: low string pad (minor) + cello drone, breathing slowly
- tension → drop: soft heartbeat pulse that tightens, a high tremolo shimmer that rises
- drop: everything falls to near-silence (the held breath before the strike)
- strike: low boom + swell of the full string chord
- resolve → end: warm major pad, slow fade.
Stereo 48 kHz. Every note is generated here (no samples)."""
import json, sys, numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 48000
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def mtof(m): return 440 * 2 ** ((m - 69) / 12)

def strings(freq, n, rng, bright=1200, vib=0.004):
    """ensemble string: 5 detuned saws with slow vibrato, low-passed"""
    t = np.arange(n) / SR; x = np.zeros(n)
    for d in (-0.006, -0.0025, 0, 0.003, 0.0065):
        v = 1 + vib * np.sin(2 * np.pi * rng.uniform(4.5, 5.6) * t + rng.uniform(0, 6))
        ph = np.cumsum(freq * (1 + d) * v) / SR + rng.uniform(0, 1)
        x += 2 * (ph % 1) - 1
    return lp(x / 5, bright)

def env(n, a, r):
    e = np.ones(n); ka, kr = int(a * SR), int(r * SR)
    if ka: e[:ka] = np.linspace(0, 1, ka) ** 1.5
    if kr: e[-kr:] *= np.linspace(1, 0, kr) ** 1.5
    return e

def add(buf, x, t0, pan=0.5, g=1.0):
    i = int(t0 * SR); e = min(len(buf), i + len(x))
    if e <= i: return
    buf[i:e, 0] += x[:e - i] * g * np.sqrt(1 - pan); buf[i:e, 1] += x[:e - i] * g * np.sqrt(pan)

def main():
    c = json.load(open(sys.argv[1])); out = sys.argv[2]
    L = c["length"]; K = c.get("key", 50); T, D, S, R = c["tension"], c["drop"], c["strike"], c["resolve"]
    rng = np.random.default_rng(c.get("seed", 11))
    N = int((L + 1) * SR); buf = np.zeros((N, 2))
    t = np.arange(N) / SR
    # master dynamics curve for the minor bed: in, slow build to the drop, near-silence, gone after strike
    def curve(tt):
        g = np.clip(tt / 3.0, 0, 1) * (0.55 + 0.45 * np.clip((tt - T) / max(1, D - T), 0, 1))
        g *= np.where(tt < D, 1, np.clip(1 - (tt - D) / 0.5, 0.04, 1))   # fall to ~silence at the drop
        g *= np.where(tt < S, 1, 0)
        return g
    # --- minor bed: i - VI - iv - i (Dm Bb Gm Dm), long chords, low voicing
    prog = [(0, [0, 7, 12, 15]), (-4, [0, 7, 12, 16]), (5, [0, 7, 12, 15]), (0, [0, 7, 12, 15])]
    cl = 7.0; k = 0; t0 = 0.0
    while t0 < S:
        r, iv = prog[k % 4]; n = int((cl + 2.5) * SR)
        for j, i in enumerate(iv):
            x = strings(mtof(K + r - 12 + i), n, rng, 700 + 120 * j) * env(n, 2.2, 2.5)
            add(buf, x, t0, 0.25 + 0.5 * j / 3, 0.09)
        drone = np.sin(2 * np.pi * mtof(K - 24) * np.arange(n) / SR) * env(n, 2.0, 2.5)   # cello/contrabass root
        add(buf, lp(drone + 0.3 * strings(mtof(K - 24), n, rng, 300), 400), t0, 0.5, 0.16)
        t0 += cl; k += 1
    buf *= curve(t)[:, None]
    # --- heartbeat pulse from tension to drop, tightening (≈62 → 78 bpm), louder
    tp = T
    while tp < D - 0.3:
        u = (tp - T) / max(1, D - T); bpm = 62 + 16 * u
        for off, a in ((0, 1.0), (0.22, 0.6)):          # lub-dub
            n = int(0.35 * SR); tt = np.arange(n) / SR
            f = 55 * np.exp(-tt * 6) + 38
            th = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 14)
            add(buf, lp(th, 180), tp + off, 0.5, (0.18 + 0.22 * u) * a)
        tp += 60 / bpm
    # --- high tremolo shimmer rising into the drop
    n = int((D - T + 0.4) * SR); tt = np.arange(n) / SR
    sh = strings(mtof(K + 24 + 7), n, rng, 3500, 0.002) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * tt))
    sh *= np.clip(tt / (D - T), 0, 1) ** 2 * env(n, 0.5, 0.35)
    add(buf, hp(sh, 900), T, 0.6, 0.05)
    # --- the strike: low boom + noise thump + swell of the full chord
    n = int(4 * SR); tt = np.arange(n) / SR
    boom = np.sin(2 * np.pi * np.cumsum(70 * np.exp(-tt * 3) + 32) / SR) * np.exp(-tt * 1.6)
    boom += lp(rng.standard_normal(n), 300) * np.exp(-tt * 9) * 0.6
    add(buf, hp(boom, 45), S, 0.5, 0.28)   # restrained: the snow-dive sound carries the hit
    # swell: major (relative) — F major over D → hopeful wonder, then warm resolve chords
    for j, i in enumerate([-24, -12, 0, 4, 7, 12, 16]):
        n = int((L - S + 1) * SR)
        x = strings(mtof(K + 3 + i), n, rng, 1600 if i > 0 else 600)
        e = np.minimum(1, np.arange(n) / (1.6 * SR)) ** 2 * env(n, 0, 4.0)
        e *= np.clip(1 - 0.45 * (np.arange(n) / SR - (R - S)) / max(1, L - R), 0.45, 1)
        add(buf, x * e, S + 0.15, 0.2 + 0.6 * j / 6, 0.075 if i > 0 else 0.11)
    # resolve: soft felt-piano notes over the major pad
    for j, (m, tt0) in enumerate([(K + 15, R + 0.5), (K + 22, R + 2.2), (K + 19, R + 4.4), (K + 27, R + 7.5), (K + 24, R + 10.0)]):
        if tt0 > L - 3: break
        n = int(5 * SR); tt = np.arange(n) / SR; f = mtof(m)
        p = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(4 * np.pi * f * tt) * np.exp(-tt / 0.7)) * np.minimum(1, tt / 0.01) * np.exp(-tt / 2.0)
        add(buf, lp(p, 2800), tt0, 0.4 + 0.2 * (j % 2), 0.10)
    # room: early reflections + a long soft tail
    out_ = buf.copy()
    for dl, g in ((0.029, 0.3), (0.041, 0.25), (0.067, 0.2), (0.113, 0.15), (0.171, 0.1)):
        k = int(dl * SR); out_[k:, 0] += buf[:-k, 1] * g; out_[k:, 1] += buf[:-k, 0] * g
    out_ = out_[: int(L * SR)]
    fo = int(3 * SR); out_[-fo:] *= np.linspace(1, 0, fo)[:, None]
    out_ /= np.abs(out_).max() + 1e-9; out_ *= 0.7
    wavfile.write(out, SR, (out_ * 32767).astype(np.int16))
    print(out, L)
if __name__ == "__main__": main()
