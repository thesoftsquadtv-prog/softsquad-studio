import sys,asyncio
from playwright.async_api import async_playwright
async def main(ts):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':2160,'height':3840})
        pg.on('pageerror',lambda e:print('ERR',e))
        await pg.goto('file:///home/claude/softsquad-studio/mozzie/battle2.html'); await pg.wait_for_function('window.READY')
        for t in ts:
            await pg.evaluate(f'R({t})'); await pg.locator('canvas').screenshot(path=f'b4_{t:05.1f}.png')
        await b.close()
asyncio.run(main([float(x) for x in sys.argv[1].split(',')]))
