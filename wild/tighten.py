#!/usr/bin/env python3
"""Tighten TTS pauses: any silence longer than MAX is cut down to MAX (keeps natural breaths), then optional tempo.
  tighten.py in.wav out.wav [max_pause=0.42] [tempo=1.0]   prints the remaining pause positions (for edit sync)"""
import sys, subprocess, numpy as np
from scipy.io import wavfile
src, out = sys.argv[1], sys.argv[2]
MAXP = float(sys.argv[3]) if len(sys.argv) > 3 else 0.42
TEMPO = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
sr, x = wavfile.read(src); x = x.astype(np.float32)
win = int(0.02 * sr); n = len(x) // win
rms = np.sqrt((x[: n * win].reshape(n, win) ** 2).mean(1)) + 1e-9
silent = 20 * np.log10(rms / 32768) < -40
keep = np.ones(n, bool); i = 0
while i < n:
    if silent[i]:
        j = i
        while j < n and silent[j]: j += 1
        L = j - i; m = int(MAXP / 0.02)
        if L > m and i > 0 and j < n: keep[i + m // 2: j - m // 2] = False
        i = j
    else: i += 1
y = np.concatenate([x[k * win:(k + 1) * win] for k in range(n) if keep[k]])
tmp = out + ".tmp.wav"; wavfile.write(tmp, sr, y.astype(np.int16))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", f"atempo={TEMPO}", out], check=True)
import os; os.remove(tmp)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", out, "-af", "silencedetect=n=-40dB:d=0.25", "-f", "null", "-"], capture_output=True, text=True).stderr
import re
print("dur", round(len(y) / sr / TEMPO, 2))
print("pauses", [round(float(a), 2) for a in re.findall(r"silence_start: ([0-9.]+)", r)])
