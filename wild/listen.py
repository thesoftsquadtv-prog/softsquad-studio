#!/usr/bin/env python3
"""Ask a Gemini model to listen to narration takes (we can't hear audio in these runs).
  listen.py "<question>" a.wav b.wav ...   (~$0.001 per call)"""
import base64, json, os, sys, urllib.request
MODEL = "gemini-flash-latest"
q, files = sys.argv[1], sys.argv[2:]
parts = [{"text": q}]
for i, f in enumerate(files):
    parts += [{"text": f"Take {chr(65+i)} ({os.path.basename(f)}):"},
              {"inlineData": {"mimeType": "audio/wav", "data": base64.b64encode(open(f, "rb").read()).decode()}}]
req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",
    data=json.dumps({"contents": [{"parts": parts}]}).encode(),
    headers={"x-goog-api-key": os.environ["GEMINI_API_KEY"], "Content-Type": "application/json"})
d = json.load(urllib.request.urlopen(req, timeout=300))
print("".join(p.get("text", "") for p in d["candidates"][0]["content"]["parts"]))
print(d.get("usageMetadata", {}).get("totalTokenCount"), "tokens")
