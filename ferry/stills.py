import sys,asyncio
from playwright.async_api import async_playwright
async def main(ts,prefix):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1920,'height':1080})
        pg.on('pageerror',lambda e:print('ERR',e)); pg.on('console',lambda m:print('LOG',m.text))
        await pg.goto('file:///home/claude/softsquad-studio/ferry/ferry.html',timeout=180000)
        for t in ts:
            await pg.evaluate(f'R({t})'); await pg.locator('canvas').screenshot(path=f'out/{prefix}_{t:05.1f}.png')
        await b.close()
asyncio.run(main([float(x) for x in sys.argv[2].split(',')],sys.argv[1]))
