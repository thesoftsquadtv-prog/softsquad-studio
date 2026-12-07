# stills of an episode page: python3 epshots.py ep02_pepper.html 0.5,3,... outprefix
import sys,asyncio
from playwright.async_api import async_playwright
async def main(page,ts,pre):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':2160,'height':3840})
        pg.on('pageerror',lambda e:print('ERR',e))
        await pg.goto(f'file:///home/claude/softsquad-studio/mozzie/{page}',timeout=180000); await pg.wait_for_function('window.READY')
        for t in ts:
            await pg.evaluate(f'R({t})'); await pg.locator('canvas').screenshot(path=f'{pre}_{t:05.2f}.jpg',type='jpeg',quality=90)
        await b.close()
asyncio.run(main(sys.argv[1],[float(x) for x in sys.argv[2].split(',')],sys.argv[3]))
