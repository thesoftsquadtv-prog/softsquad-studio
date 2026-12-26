# Render a whole vertical episode page at 1080x1920 for the Sunday compilation: draw at 4K, downscale in-page, pipe JPEGs to ffmpeg.
# usage: comprender.py <page.html> <out.mp4>   (duration = the page's DUR)
import sys, asyncio, subprocess, os, base64
from playwright.async_api import async_playwright
FPS = 24
async def main(page, out):
    async with async_playwright() as p:
        br = await p.chromium.launch(); pg = await br.new_page(viewport={'width': 1200, 'height': 900})
        await pg.goto('file:///home/claude/softsquad-studio/mozzie/' + page, timeout=180000); await pg.wait_for_function('window.READY', timeout=180000)
        dur = await pg.evaluate('typeof DUR!=="undefined"?DUR:0'); n = int(round(dur * FPS))
        await pg.evaluate("""()=>{window._s=document.createElement('canvas');_s.width=1080;_s.height=1920;window._sc=_s.getContext('2d');_sc.imageSmoothingQuality='high';}""")
        ff = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
            '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', out + '.tmp.mp4'], stdin=subprocess.PIPE)
        for f in range(n):
            d = await pg.evaluate(f"()=>{{R({f / FPS});_sc.drawImage(document.querySelector('canvas'),0,0,1080,1920);return _s.toDataURL('image/jpeg',0.92).slice(23);}}")
            ff.stdin.write(base64.b64decode(d))
        await br.close()
    ff.stdin.close(); ff.wait()
    if ff.returncode == 0: os.rename(out + '.tmp.mp4', out)
    print(page, dur, n)
asyncio.run(main(sys.argv[1], sys.argv[2]))
