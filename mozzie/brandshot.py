import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for name,w,h in [('pfp',800,800),('banner',2560,1440)]:
      pg=await b.new_page(viewport={'width':w,'height':h}); pg.on('pageerror',lambda e:print('ERR',e))
      await pg.goto(f'file:///home/claude/softsquad-studio/mozzie/brand.html#{name}'); await pg.wait_for_function('window.READY',timeout=15000)
      await pg.locator('canvas').screenshot(path=f'iamdougie_{name}.png'); await pg.close()
    await b.close()
asyncio.run(m())
