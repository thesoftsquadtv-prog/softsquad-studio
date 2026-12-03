import sys,asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1920,'height':1080})
        pg.on('pageerror',lambda e:print('ERR',e))
        for n in sys.argv[1:]:
            await pg.goto(f'file:///home/claude/softsquad-studio/ferry/sheet.html#{n}'); await pg.reload(); await pg.wait_for_timeout(600)
            await pg.locator('canvas').screenshot(path=f'out/sheet_{n}.png')
        await b.close()
asyncio.run(main())
