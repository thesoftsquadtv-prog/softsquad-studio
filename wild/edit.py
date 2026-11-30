#!/usr/bin/env python3
"""Into the Wild Hours — Short editor (1080x1920, 30 fps).
  edit.py <edl.json> <out.mp4> [--stills t1,t2,...]
EDL: {"clips_dir":..., "vo":..., "music":..., "vo_offset":0.4, "length":60,
      "xfade":0.4, "shots":[{"src":file,"in":s,"t0":a,"t1":b,"cx":.5,"cy":.5,"w":frac_of_max_crop,"push":0.05,"sharpen":0}],
      "title":["line1","line2"], "title_until":3.0, "captions":[[start,end,text],...],
      "end":{"at":57.4,"name":"Into the Wild Hours","q":["line","line"],"cta":"..."}}
Times in the EDL are final-video seconds. Shots overlap by xfade at each cut (dissolve)."""
import json, os, subprocess, sys, tempfile
W, H, FPS = 1080, 1920, 30
HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "fonts")
def run(cmd): subprocess.run(cmd, check=True)
def probe(f):
    o = subprocess.run(["ffprobe", "-v", "0", "-select_streams", "v", "-show_entries", "stream=width,height", "-of", "csv=p=0", f], capture_output=True, text=True).stdout
    return [int(v) for v in o.strip().split(",")[:2]]

def shot(s, d, out, cdir):
    src = os.path.join(cdir, s["src"]); iw, ih = probe(src)
    # largest 9:16 window in the source, scaled by w (<=1), centred on (cx, cy)
    cw = min(iw, ih * 9 / 16) * s.get("w", 1.0); ch = cw * 16 / 9
    def X(c): return min(max(0, c * iw - cw / 2), iw - cw)
    x0 = X(s.get("cx", .5)); x1 = X(s.get("cx1", s.get("cx", .5)))   # cx1: slow pan to follow the animal
    y = min(max(0, s.get("cy", .5) * ih - ch / 2), ih - ch)
    p = s.get("push", 0.05); sp0 = s.get("speed", 1.0); dur = d * sp0
    ease = f"(0.5-0.5*cos(PI*min(t/{dur:.3f},1)))"
    xe = f"{x0:.1f}+({x1 - x0:.1f})*{ease}"
    if s.get("cxk"):   # keyframed pan [[t, cx], ...] (t = seconds into the shot), smoothstep between keys
        k = [(t, X(c)) for t, c in s["cxk"]]; xe = f"{k[-1][1]:.1f}"
        for (ta, xa), (tb, xb) in reversed(list(zip(k, k[1:]))):
            u = f"(t-{ta})/{tb - ta}"; sm = f"({u})*({u})*(3-2*({u}))"
            xe = f"if(lt(t\\,{tb})\\,{xa:.1f}+({xb - xa:.1f})*{sm}\\,{xe})"
        xe = f"if(lt(t\\,{k[0][0]})\\,{k[0][1]:.1f}\\,{xe})"
    mi = f"minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1," if s.get("interp") else ""   # smooth slow motion
    vf = (f"crop={int(cw)}:{int(ch)}:'{xe}':{int(y)},{mi}scale=1080:1920:flags=lanczos,"
          f"scale=w='trunc(1080*(1+{p}*t/{d})/2)*2':h=-2:eval=frame:flags=bicubic,crop=1080:1920,setsar=1,fps={FPS}")
    if s.get("sharpen"): vf += f",unsharp=5:5:{s['sharpen']}"
    if s.get("fx"): vf += "," + s["fx"]          # per-shot grade (colour match), e.g. colortemperature / colorbalance
    vf += ",eq=contrast=1.03:saturation=1.06,vignette=angle=0.35"
    sp = s.get("speed", 1.0)          # <1 = gentle slow motion (needs a 30+ fps source)
    if sp != 1.0: vf = f"setpts=PTS/{sp}," + vf
    run(["ffmpeg", "-v", "error", "-y", "-ss", str(s["in"]), "-t", f"{d*sp:.3f}", "-i", src, "-an", "-vf", vf,
         "-c:v", "libx264", "-preset", "medium", "-crf", "14", "-pix_fmt", "yuv420p", out])

def ass(e, path):
    def ts(t): return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
    L = ["[Script Info]", "ScriptType: v4.00+", f"PlayResX: {W}", f"PlayResY: {H}", "WrapStyle: 0", "",
         "[V4+ Styles]",
         "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
         "Style: Cap,Inter SemiBold,64,&H00FFFFFF,&H00FFFFFF,&H64000000,&H8C000000,0,0,0,0,100,100,0,0,1,4,2,2,110,170,560,1",
         "Style: Title,Fraunces SemiBold,100,&H00FFFFFF,&H00FFFFFF,&H50000000,&H78000000,0,0,0,0,100,100,0,0,1,2.6,2.2,8,90,90,330,1",
         "Style: Kicker,Inter SemiBold,34,&H00EEF3F5,&H00FFFFFF,&H50000000,&H78000000,0,0,0,0,100,100,6,0,1,1.8,1.2,8,90,90,270,1",
         "Style: EndName,Fraunces SemiBold,84,&H00F6ECDA,&H00FFFFFF,&H50000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,90,90,0,1",
         "Style: EndQ,Fraunces,66,&H00FFFFFF,&H00FFFFFF,&H50000000,&H00000000,0,1,0,0,100,100,0,0,1,0,0,5,90,90,0,1",
         "Style: EndCta,Inter SemiBold,34,&H00D8E2DC,&H00FFFFFF,&H50000000,&H00000000,0,0,0,0,100,100,4,0,1,0,0,5,90,90,0,1",
         "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
    tu = e.get("title_until", 3.0)
    if e.get("title"):
        # soft shade behind the title (a tall blurred box, fades with the title)
        L.append(f"Dialogue: 0,{ts(0)},{ts(tu)},Cap,,0,0,0,,{{\\an7\\pos(0,0)\\1c&H101810&\\1a&HA0&\\bord0\\shad0\\blur40\\fad(0,400)\\p1}}m 0 0 l 1080 0 l 1080 620 l 0 620{{\\p0}}")
        L.append(f"Dialogue: 1,{ts(0)},{ts(tu)},Kicker,,0,0,0,,{{\\fad(0,400)}}INTO THE WILD HOURS")
        L.append(f"Dialogue: 1,{ts(0)},{ts(tu)},Title,,0,0,0,,{{\\fad(0,400)}}" + "\\N".join(e["title"]))
    for a, b, t in e["captions"]:
        L.append(f"Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,{{\\fad(90,90)}}{t}")
    en = e.get("end")
    if en:
        a, b = en["at"], e["length"]
        L.append(f"Dialogue: 1,{ts(a)},{ts(b)},Cap,,0,0,0,,{{\\an7\\pos(0,0)\\1c&H0A120E&\\1a&H70&\\bord0\\shad0\\blur60\\fad(500,0)\\p1}}m 0 560 l 1080 560 l 1080 1240 l 0 1240{{\\p0}}")
        L.append(f"Dialogue: 2,{ts(a+.2)},{ts(b)},EndName,,0,0,0,,{{\\fad(500,0)\\pos(540,700)}}{en['name']}")
        L.append(f"Dialogue: 2,{ts(a+.4)},{ts(b)},EndQ,,0,0,0,,{{\\fad(500,0)\\pos(540,900)}}" + "\\N".join(en["q"]))
        L.append(f"Dialogue: 2,{ts(a+.7)},{ts(b)},EndCta,,0,0,0,,{{\\fad(500,0)\\pos(540,1120)}}{en['cta']}")
    open(path, "w").write("\n".join(L) + "\n")

def main():
    e = json.load(open(sys.argv[1])); out = sys.argv[2]
    stills = None
    if "--stills" in sys.argv: stills = [float(v) for v in sys.argv[sys.argv.index("--stills") + 1].split(",")]
    cdir = e["clips_dir"]; xf = e.get("xfade", 0.4); T = e["length"]
    tmp = tempfile.mkdtemp(prefix="wild_")
    segs = []
    for i, s in enumerate(e["shots"]):
        last = i == len(e["shots"]) - 1
        d = (T if last else s["t1"] + xf) - s["t0"]
        f = os.path.join(tmp, f"s{i}.mp4"); shot(s, d, f, cdir); segs.append((f, d, s["t0"]))
    # chain dissolves
    inp = sum([["-i", f] for f, _, _ in segs], [])
    fc, prev = [], "[0:v]"
    for i in range(1, len(segs)):
        off = segs[i][2] - 0.0 - xf / 2 if False else segs[i][2]   # cut point: next shot starts fading in at its t0
        lab = f"[v{i}]"; fc.append(f"{prev}[{i}:v]xfade=transition=fade:duration={xf}:offset={off:.3f}{lab}"); prev = lab
    en = e.get("end")
    sub = os.path.join(tmp, "subs.ass"); ass(e, sub)
    dim = ""
    if en:   # end card: the picture dims and desaturates under the closing text
        k = f"clip((t-{en['at']})/0.9\\,0\\,1)"
        dim = f"eq=brightness='-0.28*{k}':saturation='1-0.5*{k}':contrast='1-0.15*{k}':eval=frame,"
    fc.append(f"{prev}trim=0:{T},setpts=PTS-STARTPTS,{dim}ass={sub}:fontsdir={FONTS}[vout]")
    vid = os.path.join(tmp, "video.mp4")
    run(["ffmpeg", "-v", "error", "-y", *inp, "-filter_complex", ";".join(fc), "-map", "[vout]", "-r", str(FPS),
         "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", vid])
    # audio: VO (one file at vo_offset, or vo_segments [[file, in, out, at], ...] placed on the timeline)
    #        + our score ducked under the voice + natural sound design (sfx), loudness-normalised
    if e.get("vo_segments"):
        import numpy as np
        from scipy.io import wavfile
        track = np.zeros(int((T + 1) * 48000), np.float32)
        for f, a, b, at in e["vo_segments"]:
            seg = os.path.join(tmp, "seg.wav")
            run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-to", str(b), "-i", f, "-ac", "1", "-ar", "48000",
                 "-af", "afade=t=in:d=0.03,areverse,afade=t=in:d=0.08,areverse", seg])
            sr, x = wavfile.read(seg); i = int(at * 48000); x = x.astype(np.float32)[: len(track) - i]
            track[i:i + len(x)] += x
        vo = os.path.join(tmp, "vo.wav"); wavfile.write(vo, 48000, track.astype(np.int16)); off = 0
    else:
        vo, off = e["vo"], e.get("vo_offset", 0.4)
    mu = e["music"]; mg = e.get("music_gain", 0.55); sfx = e.get("sfx"); sg = e.get("sfx_gain", 0.5)
    vg = e.get("vo_gain", 1.0)
    af = (f"[0:a]aresample=48000,volume={vg},pan=stereo|c0=c0|c1=c0,adelay={int(off*1000)}|{int(off*1000)},apad,atrim=0:{T},asplit=2[vo][key];"
          f"[1:a]aresample=48000,atrim=0:{T},volume={mg}[m];"
          f"[m][key]sidechaincompress=threshold=0.03:ratio=5:attack=40:release=700[md];")
    ins = ["-i", vo, "-i", mu]
    if sfx:
        ins += ["-i", sfx]
        af += f"[2:a]aresample=48000,atrim=0:{T},volume={sg}[fx];[vo][md][fx]amix=inputs=3:normalize=0:duration=first,"
    else:
        af += "[vo][md]amix=inputs=2:normalize=0:duration=first,"
    af += f"afade=t=out:st={T-1.2}:d=1.2,loudnorm=I=-14:TP=-1.5:LRA=11[a]"
    aud = os.path.join(tmp, "audio.m4a")
    run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", af, "-map", "[a]", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", aud])
    run(["ffmpeg", "-v", "error", "-y", "-i", vid, "-i", aud, "-map", "0:v", "-map", "1:a", "-c", "copy", "-shortest", "-movflags", "+faststart", out])
    if stills:
        base = os.path.splitext(out)[0]
        for t in stills:
            run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", out, "-frames:v", "1", f"{base}_t{t:05.1f}.png"])
    print(out)
if __name__ == "__main__": main()
