# Render a comp_gags.html piece at 1920x1080 (drawn at 3840x2160, downscaled in-page). usage: gagrender.py <mode> <out.mp4> ['{"n":..,"a":..,"b":..}']
import sys, asyncio, subprocess, os, base64, json
from playwright.async_api import async_playwright
FPS = 24
async def main(mode, out, card):
    async with async_playwright() as p:
        br = await p.chromium.launch(); pg = await br.new_page(viewport={'width': 1200, 'height': 800})
        await pg.goto(f'file:///home/claude/softsquad-studio/mozzie/comp_gags.html?m={mode}', timeout=180000); await pg.wait_for_function('window.READY', timeout=180000)
        if card: await pg.evaluate(f'window.CARD={card}')
        dur = await pg.evaluate(f'DURS["{mode}"]'); n = int(round(dur * FPS)) if mode != 'bg' else 1
        await pg.evaluate("()=>{window._s=document.createElement('canvas');_s.width=1920;_s.height=1080;window._sc=_s.getContext('2d');_sc.imageSmoothingQuality='high';}")
        args = ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', out + '.tmp.mp4'] if mode != 'bg' else [out]
        ff = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-'] + args, stdin=subprocess.PIPE)
        for f in range(n):
            d = await pg.evaluate(f"()=>{{R({f / FPS});_sc.drawImage(document.querySelector('canvas'),0,0,1920,1080);return _s.toDataURL('image/jpeg',0.93).slice(23);}}")
            ff.stdin.write(base64.b64decode(d))
        await br.close()
    ff.stdin.close(); ff.wait()
    if mode != 'bg' and ff.returncode == 0: os.rename(out + '.tmp.mp4', out)
    print(mode, n)
asyncio.run(main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None))
