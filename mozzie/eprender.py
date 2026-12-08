# render frames [a,b) of the animatic to an mp4 segment (JPEG screenshots piped to ffmpeg)
import sys,asyncio,subprocess,os
from playwright.async_api import async_playwright
FPS=24
async def main(a,b,out):
    ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-',
        '-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',out+'.tmp.mp4'],stdin=subprocess.PIPE)
    async with async_playwright() as p:
        br=await p.chromium.launch(); pg=await br.new_page(viewport={'width':2160,'height':3840})
        await pg.goto('file:///home/claude/softsquad-studio/mozzie/'+os.environ.get('PAGE','ep02_pepper.html'),timeout=180000); await pg.wait_for_function('window.READY')
        c=pg.locator('canvas')
        for f in range(a,b):
            await pg.evaluate(f'R({f/FPS})')
            ff.stdin.write(await c.screenshot(type='jpeg',quality=92))
        await br.close()
    ff.stdin.close(); ff.wait()
    if ff.returncode==0: os.rename(out+'.tmp.mp4',out)
asyncio.run(main(int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]))
