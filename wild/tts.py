#!/usr/bin/env python3
"""Gemini TTS narration for Into the Wild Hours.
  tts.py <text_file> <out.wav> [voice] [model]
One call per run (never auto-retried: paid API). Prints audio length + estimated cost.
GEMINI_API_KEY from the env, never printed."""
import os, sys, json, base64, wave, urllib.request, urllib.error
VOICE = "Algieba"                      # channel narrator (chosen 30 Nov 2026, see WILD.md)
MODEL = "gemini-2.5-pro-preview-tts"
STYLE = ("Read this as the narrator of a calm, intimate wildlife documentary. Warm, hushed and unhurried, "
         "like telling a quiet secret about nature; gentle wonder, never dramatic or salesy. "
         "Respect the ellipses and line breaks as soft pauses.\n\n")
def main():
    txt, out = sys.argv[1], sys.argv[2]
    voice = sys.argv[3] if len(sys.argv) > 3 else VOICE
    model = sys.argv[4] if len(sys.argv) > 4 else MODEL
    body = {"contents": [{"parts": [{"text": STYLE + open(txt).read().strip()}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                                 data=json.dumps(body).encode(), method="POST",
                                 headers={"x-goog-api-key": os.environ["GEMINI_API_KEY"], "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=300) as r: d = json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode()[:600]}")
    part = d["candidates"][0]["content"]["parts"][0]["inlineData"]
    pcm = base64.b64decode(part["data"]); rate = 24000
    if "rate=" in part.get("mimeType", ""): rate = int(part["mimeType"].split("rate=")[1].split(";")[0])
    with wave.open(out, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(pcm)
    u = d.get("usageMetadata", {}); secs = len(pcm) / 2 / rate
    pro = "pro" in model
    cost = u.get("promptTokenCount", 0) / 1e6 * (1.0 if pro else 0.5) + u.get("candidatesTokenCount", 0) / 1e6 * (20 if pro else 10)
    print(f"{out}: {secs:.1f}s voice={voice} model={model} tokens in/out={u.get('promptTokenCount')}/{u.get('candidatesTokenCount')} est ${cost:.4f}")
if __name__ == "__main__": main()
