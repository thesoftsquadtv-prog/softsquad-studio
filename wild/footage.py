#!/usr/bin/env python3
"""Into the Wild Hours — real-footage search + download.
  footage.py px "red fox snow" [n]          list Pixabay video hits (AI-tagged clips are dropped)
  footage.py cm "red fox snow" [n]          list Wikimedia Commons videos with an allowed licence
  footage.py get px <id> <outdir>           download a Pixabay clip (largest file) + write <id>.json meta
  footage.py get cm "File:Name.webm" <outdir>
Keys: PIXABAY_KEY from the env (never printed). Commons needs no key.
Licence rule (WILD.md): Pixabay Content License, or Commons PD / CC0 / CC BY / CC BY-SA only."""
import os, sys, json, re, urllib.request, urllib.parse, urllib.error
UA = {"User-Agent": "IntoTheWildHours-footage/1.0 (nature documentary pipeline)"}
AI_TAGS = re.compile(r"\b(ai|ai generated|generated ai|ai-generated|animation|anime|cgi|3d|render|cartoon|illustration|painting|fantasy)\b", re.I)
OK_LIC = re.compile(r"^(cc0|public domain|pd|cc[- ]by(-sa)?( \d\.\d)?)", re.I)
BAD_LIC = re.compile(r"\b(nc|nd)\b", re.I)

def jget(url, tries=4):
    import time
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1: raise
            time.sleep(10 * (i + 1))

def px_search(q, n=50):
    k = os.environ["PIXABAY_KEY"]
    d = jget("https://pixabay.com/api/videos/?" + urllib.parse.urlencode({"key": k, "q": q, "per_page": max(3, min(200, n)), "safesearch": "true"}))
    out = []
    for h in d["hits"]:
        if AI_TAGS.search(h["tags"]): continue
        v = max(h["videos"].values(), key=lambda v: v.get("width", 0) * (1 if v.get("url") else 0))
        out.append({"src": "pixabay", "id": h["id"], "dur": h["duration"], "tags": h["tags"], "w": v["width"], "h": v["height"],
                    "url": v["url"], "page": h["pageURL"], "user": h["user"], "licence": "Pixabay Content License"})
    return out

def cm_search(q, n=30, title=None):
    qs = {"action": "query", "format": "json", "prop": "imageinfo", "iiprop": "url|size|extmetadata|mediatype"}
    if title: qs["titles"] = title
    else: qs.update({"generator": "search", "gsrsearch": q + " filetype:video", "gsrnamespace": 6, "gsrlimit": n})
    d = jget("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(qs))
    out = []
    for p in (d.get("query", {}).get("pages", {}) or {}).values():
        ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
        lic = m.get("LicenseShortName", {}).get("value", "")
        if not OK_LIC.search(lic) or BAD_LIC.search(lic): continue
        art = re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", "")).strip()
        out.append({"src": "commons", "id": p["title"], "dur": ii.get("duration"), "tags": re.sub("<[^>]+>", "", m.get("ImageDescription", {}).get("value", ""))[:160],
                    "w": ii.get("width"), "h": ii.get("height"), "url": ii["url"], "page": ii.get("descriptionurl"), "user": art, "licence": lic})
    return out

def download(item, outdir):
    os.makedirs(outdir, exist_ok=True)
    name = ("px%s" % item["id"]) if item["src"] == "pixabay" else re.sub(r"[^A-Za-z0-9]+", "_", item["id"])[:60]
    ext = os.path.splitext(urllib.parse.urlparse(item["url"]).path)[1] or ".mp4"
    path = os.path.join(outdir, name + ext)
    if not os.path.exists(path):
        import time
        for i in range(5):  # Commons rate-limits bursts (429): back off, one file at a time
            try:
                with urllib.request.urlopen(urllib.request.Request(item["url"], headers=UA), timeout=300) as r, open(path + ".part", "wb") as f:
                    while True:
                        b = r.read(1 << 20)
                        if not b: break
                        f.write(b)
                os.replace(path + ".part", path); break
            except urllib.error.HTTPError as e:
                if e.code != 429 or i == 4: raise
                time.sleep(30 * (i + 1))
    json.dump(item, open(os.path.join(outdir, name + ".json"), "w"), indent=1)
    return path

if __name__ == "__main__":
    a = sys.argv[1:]
    if a[0] in ("px", "cm"):
        res = (px_search if a[0] == "px" else cm_search)(a[1], int(a[2]) if len(a) > 2 else 50)
        for r in res: print(r["id"], r["dur"], "%sx%s" % (r["w"], r["h"]), "|", r["licence"], "|", r["user"], "|", r["tags"][:110])
    elif a[0] == "get":
        src, ident, out = a[1], a[2], a[3]
        if src == "px":
            k = os.environ["PIXABAY_KEY"]
            h = jget("https://pixabay.com/api/videos/?" + urllib.parse.urlencode({"key": k, "id": ident}))["hits"][0]
            if AI_TAGS.search(h["tags"]): sys.exit("refused: clip is tagged as AI/animation")
            v = max(h["videos"].values(), key=lambda v: v.get("width", 0) * (1 if v.get("url") else 0))
            item = {"src": "pixabay", "id": h["id"], "dur": h["duration"], "tags": h["tags"], "w": v["width"], "h": v["height"],
                    "url": v["url"], "page": h["pageURL"], "user": h["user"], "licence": "Pixabay Content License"}
        else:
            item = cm_search(None, title=ident)
            if not item: sys.exit("not found or licence not allowed")
            item = item[0]
        print(download(item, out))
