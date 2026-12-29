import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=getattr(pw,os.getenv('ENGINE','chromium')).launch(executable_path=os.getenv('CHROME_BIN'))
 p=b.new_page(viewport={'width':844,'height':390},has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(sys.argv[1])
 p.wait_for_selector('h1:text("Tekoppsligan")')
 def shot(n):
  if os.getenv('SHOTS'):p.screenshot(path='/tmp/tea'+str(n)+'.jpg')
 shot('menu')
 for i in range(3):
  p.locator('section button').nth(i).tap()
  p.keyboard.down('Space')
  p.wait_for_timeout(240)
  assert p.evaluate('held && run && m=='+str(i))
  p.keyboard.up('Space')
  shot(i)
  print(p.evaluate('''()=>{for(let k=0;k<2000&&run;k++){held=y+v*.23>tea(x+70);update(1/60)}return result.textContent}'''))
  assert p.evaluate('!run && best[m]>0 && sugar>0')
 shot('end')
 p=b.new_page(has_touch=True)
 p.add_init_script("Element.prototype.requestFullscreen=()=>Promise.reject(Error())")
 p.goto(sys.argv[1])
 for w,h in [(390,844),(1024,768),(2560,1080),(360,360),(844,390)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.wait_for_function("()=>{const r=document.querySelector('canvas').getBoundingClientRect();return Math.abs(r.width-innerWidth)<1 && Math.abs(r.height-innerHeight)<1 && r.x<1 && r.y<1}")
  p.locator("section button").first.tap()
  p.tap("#back")
 assert not errors,errors
 b.close()
