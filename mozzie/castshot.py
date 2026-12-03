import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1920,'height':1080})
    pg.on('pageerror',lambda e:print('ERR',e))
    await pg.goto('file:///home/claude/softsquad-studio/mozzie/cast.html');await pg.wait_for_function('window.READY',timeout=15000)
    await pg.locator('canvas').screenshot(path='cast.png');await b.close()
asyncio.run(m())
