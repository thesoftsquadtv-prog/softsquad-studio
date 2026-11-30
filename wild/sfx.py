#!/usr/bin/env python3
"""Natural sound design for Into the Wild Hours (synthesised, original).
  sfx.py cues.json out.wav
cues.json: {"length": 66, "wind": [[t, level], ...]  (keyframed wind bed level 0..1),
            "events": [["steps", t0, t1, pace_s, gain], ["scurry", t0, t1, gain], ["dive", t, gain],
                       ["shake", t, gain], ["breath", t, gain], ["sniff", t, gain], ["hush", t0, t1]]}
steps  = paws crunching dry snow; scurry = tiny claws/rustle under the snow; dive = whumpf of a body into snow;
shake  = snow shaken off fur; sniff = 2-3 short nasal sniffs; breath = soft exhale; hush = wind ducks to near silence."""
import json, sys, numpy as np
from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR = 48000
rng = np.random.default_rng(5)
def filt(x, kind, f, o=2): return sosfilt(butter(o, f, kind, fs=SR, output='sos'), x)
def add(b, x, t, pan=.5, g=1.):
    i = int(t * SR); e = min(len(b), i + len(x))
    if e > i: b[i:e, 0] += x[:e - i] * g * np.sqrt(1 - pan); b[i:e, 1] += x[:e - i] * g * np.sqrt(pan)

def crunch(g=1.):
    """one paw in dry snow: a cluster of tiny crackles under a soft compressed-noise body"""
    n = int(0.22 * SR); t = np.arange(n) / SR
    hi = rng.uniform(1700, 3200); w = rng.uniform(0.035, 0.07)
    body = filt(rng.standard_normal(n), 'band', [rng.uniform(220, 380), hi]) * np.exp(-((t - 0.05) / w) ** 2)
    cr = np.zeros(n)
    for _ in range(rng.integers(25, 45)):
        i = int(rng.uniform(0.01, 0.16) * SR); L = rng.integers(20, 90)
        cr[i:i + L] += rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)) * rng.uniform(.3, 1)
    cr = filt(cr, 'high', 1500)
    return (body * 0.5 + cr * 0.6) * g

def dive(g=1.):
    n = int(1.2 * SR); t = np.arange(n) / SR
    # deep muffled 'whumpf' of a body punching into powder: low-mid air displacement, soft powdery crest, no sub boom
    whumpf = filt(rng.standard_normal(n), 'band', [140, 330]) * np.clip(t / 0.04, 0, 1) * np.exp(-t * 9) * 1.5
    for k in range(5):   # granular crust break + scatter
        d0 = int(rng.uniform(0.0, 0.25) * SR); c = crunch(rng.uniform(.4, .9)); e = min(n, d0 + len(c)); whumpf[d0:e] += c[:e - d0] * 0.9
    body = filt(rng.standard_normal(n), 'band', [250, 1400]) * np.exp(-((t - 0.07) / 0.08) ** 2) * 0.7
    powder = filt(rng.standard_normal(n), 'band', [1200, 4500]) * np.clip(t / 0.08, 0, 1) * np.exp(-t * 4.5) * 0.18
    return (whumpf + body + powder) * g

def whoosh(g=1.):
    n = int(0.7 * SR); t = np.arange(n) / SR
    return filt(rng.standard_normal(n), 'band', [180, 1200]) * np.sin(np.pi * t / 0.7) ** 3 * g

def scurry(dur, g=1.):
    n = int(dur * SR); x = np.zeros(n)
    t = 0.0
    while t < dur - 0.05:
        L = int(rng.uniform(0.004, 0.012) * SR); i = int(t * SR)
        x[i:i + L] += rng.standard_normal(min(L, n - i)) * np.hanning(min(L, n - i)) * rng.uniform(.4, 1)
        t += rng.uniform(0.018, 0.06) if rng.random() > .15 else rng.uniform(0.15, 0.4)   # bursts and stops
    x = filt(filt(x, 'high', 700), 'low', 3200, 4)          # muffled: heard through snow
    return x * np.minimum(1, np.arange(n) / (0.1 * SR)) * g

def sniff(g=1.):
    n = int(1.0 * SR); x = np.zeros(n)
    for k in range(3):
        i = int((0.05 + k * 0.17) * SR); L = int(0.09 * SR)
        x[i:i + L] += filt(rng.standard_normal(L), 'band', [900, 4000]) * np.hanning(L)
    return x * g

def breath(g=1.):
    n = int(1.1 * SR); t = np.arange(n) / SR
    return filt(rng.standard_normal(n), 'band', [250, 1600]) * np.sin(np.pi * t / 1.1) ** 2 * g

def shake(g=1.):
    n = int(0.9 * SR); t = np.arange(n) / SR
    x = filt(rng.standard_normal(n), 'band', [600, 5000]) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t)) * np.sin(np.pi * t / 0.9) ** 2
    return x * g

def main():
    c = json.load(open(sys.argv[1])); L = c["length"]; N = int((L + 1) * SR)
    b = np.zeros((N, 2)); t = np.arange(N) / SR
    # wind bed: two decorrelated low gusty noises, keyframed level, ducked by hush ranges
    kf = np.array(c.get("wind", [[0, .6], [L, .6]]), float)
    lev = np.interp(t, kf[:, 0], kf[:, 1])
    for a, bb in [e[1:3] for e in c["events"] if e[0] == "hush"]:
        h = np.clip(1 - np.minimum(np.clip((t - a) / 0.6, 0, 1), np.clip((bb - t) / 0.4, 0, 1)), 0.08, 1)
        lev *= h
    gust = 0.55 + 0.45 * np.sin(2 * np.pi * t / 7.3) * np.sin(2 * np.pi * t / 3.1 + 1)
    for ch, s in ((0, 1), (1, 2)):
        w = filt(np.random.default_rng(s).standard_normal(N), 'band', [120, 900])
        hiss = filt(np.random.default_rng(s + 9).standard_normal(N), 'band', [2000, 6000]) * 0.15
        b[:, ch] += (w + hiss) * lev * gust * 0.06
    for e in c["events"]:
        k = e[0]
        if k == "steps":
            t0, t1, pace, g = e[1:5]; tt = t0; j = 0
            while tt < t1:
                add(b, crunch(), tt + rng.uniform(-.03, .03), 0.42 + 0.16 * (j % 2) + rng.uniform(-.05, .05), g * rng.uniform(.5, 1)); tt += pace * rng.uniform(.75, 1.3) * (1.6 if rng.random() < .15 else 1); j += 1
        elif k == "scurry": add(b, scurry(e[2] - e[1], e[3]), e[1], 0.55, 1)
        elif k == "dive": add(b, dive(e[2]), e[1])
        elif k == "whoosh": add(b, whoosh(e[2]), e[1], 0.5)
        elif k == "sniff": add(b, sniff(e[2]), e[1], 0.5)
        elif k == "breath": add(b, breath(e[2]), e[1], 0.5)
        elif k == "shake": add(b, shake(e[2]), e[1], 0.5)
    b = b[: int(L * SR)]
    fo = int(2.0 * SR); b[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5      # gentle tail
    b /= np.abs(b).max() + 1e-9; b *= 0.8
    wavfile.write(sys.argv[2], SR, (b * 32767).astype(np.int16)); print(sys.argv[2])
if __name__ == "__main__": main()
