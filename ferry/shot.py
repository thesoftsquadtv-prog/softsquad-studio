import sys,asyncio
from playwright.async_api import async_playwright
async def main(html,out):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1920,'height':1080})
        msgs=[]; pg.on('console',lambda m:msgs.append(m.text)); pg.on('pageerror',lambda e:msgs.append('ERR '+str(e)))
        await pg.goto('file://'+html); await pg.wait_for_timeout(500)
        await pg.screenshot(path=out); print('\n'.join(msgs)); await b.close()
asyncio.run(main(sys.argv[1],sys.argv[2]))
