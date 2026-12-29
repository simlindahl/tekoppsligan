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
 p.wait_for_function("document.querySelectorAll('#cups button:enabled').length===3")
 assert p.evaluate("Object.values(pictures).filter(i=>i.naturalWidth>0).length===27")
 p.wait_for_timeout(450)
 for i in [2,1,0]:
  p.locator('#chart button').nth(i).tap()
  assert p.evaluate('course')==i
 shot('menu')
 if sys.argv[1].startswith('http'):
  p.wait_for_function('musicPlayer.state()[2]',timeout=15000)
 p.tap('#music');assert p.evaluate("read('music',true)===false")
 p.tap('#music')
 p.tap('#how');assert p.locator('#guide').is_visible()
 p.tap('#helpBack');p.tap('#volume');assert p.evaluate('quiet')
 p.tap('#volume');assert p.evaluate('!quiet')
 p.tap('#kind')
 assert p.evaluate('!duel')
 p.tap('#kind')
 assert p.evaluate('duel')
 for i in range(3):
  p.locator('#chart button').nth(i).tap()
  p.locator('#cups button').first.tap()
  p.tap('#skip')
  assert p.evaluate('()=>{for(let k=0;k<2000&&run;k++){\n   held=y+v*.23>high(x+70);update(1/60)\n  }return player.bonuses>0 && Number.isFinite(player.finish) && Object.keys(bot.plan).length===3}')
  p.tap('#home')
 p.locator('#chart button').first.tap()
 p.locator('#cups button').first.tap()
 p.tap('#skip')
 p.tap('#back')
 assert p.evaluate('musicPlayer.state()[0]===1')
 p.tap('#pauseMusic');p.tap('#pauseMusic')
 before=p.evaluate('[x,y,t,stock,puppet.elapsed,puppet.tail.angle]')
 p.wait_for_timeout(300)
 assert p.evaluate('[x,y,t,stock,puppet.elapsed,puppet.tail.angle]')==before
 shot('pause')
 p.tap('#sound');p.tap('#shadow')
 assert p.evaluate('quiet&&!showGhost')
 p.tap('#sound');p.tap('#shadow')
 p.tap('#resume')
 p.wait_for_function('t>'+str(before[2]))
 p.keyboard.press('p')
 p.tap('#restart')
 assert p.evaluate('run&&!paused&&m===0')
 p.tap('#back');p.tap('#exit')
 for i in range(3):
  p.locator('#cups button').nth(i).tap()
  p.tap('#skip')
  p.keyboard.down('Space')
  p.wait_for_timeout(240)
  assert p.evaluate('held && run && m=='+str(i))
  p.keyboard.up('Space')
  shot(i)
  print(p.evaluate('''()=>{for(let k=0;k<2000&&run;k++){held=y+v*.23>tea(x+70);update(1/60)}return result.textContent}'''))
  assert p.evaluate('!run && best[m]>0 && sugar>0 && gate===4')
  if i!=2:p.tap('#home')
 p.wait_for_timeout(500)
 assert p.locator('#medal').is_visible()
 shot('end')
 p.tap('#again')
 assert p.evaluate('run && course===0 && m===2')
 p.evaluate('x=6999;update(1/60)')
 p.tap('#next')
 assert p.evaluate('run && course===1 && m===2')
 p.tap('#back');p.tap('#exit')
 p.locator('#chart button').first.tap()
 # Run the same steering policy with and without timed releases.
 for track in range(3):
  if track:p.tap('#route')
  for i in range(3):
   for timed in (False,True):
    p.locator('#cups button').nth(i).tap()
    p.tap('#skip')
    data=p.evaluate("""timed=>{
     let spins=0,used=0;
     for(let k=0;k<2000&&run;k++){
      held=y+v*.23>tea(x+70);
      drift=!timed||near()&&!flip&&land<=0;
      if(timed&&charge>=.56){release();spins++}
      if(stock>=3&&boost<=0){turbo();used++}
      update(1/60)
     }
     const joints=[puppet.head,puppet.tail,puppet.pitch,puppet.sink,...puppet.ribbons.flat()];
     if(!joints.every(j=>Number.isFinite(j.angle)&&Number.isFinite(j.speed))||puppet.drops.length>54)throw Error('Rig');
     return {course,m,t,spins,tricks,used,run}
    }""",timed)
    print(data)
    assert not data['run'] and data['course']==track and data['m']==i
    p.tap('#home')
    if timed:assert data['spins'] and data['tricks'] and data['used']
 p.reload()
 assert p.evaluate("read('duelCup',[]).filter(Boolean).length===3")
 p.tap('#route')
 p.locator('#cups button').first.tap()
 p.tap('#skip')
 assert p.evaluate('ghost.length>0')
 p.keyboard.down('d')
 p.wait_for_function('charge>=.55')
 p.keyboard.up('d')
 p.wait_for_function('flip>0')
 shot('flip')
 p.tap('#back');p.tap('#exit')
 p.tap('#route')
 p.locator('#cups button').nth(1).tap()
 p.tap('#skip')
 p.wait_for_timeout(300)
 shot('whale')
 p.tap('#back');p.tap('#exit')
 p=b.new_page(has_touch=True)
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.emulate_media(reduced_motion='reduce')
 p.add_init_script("Element.prototype.requestFullscreen=()=>Promise.reject(Error())")
 p.goto(sys.argv[1])
 for w,h in [(390,844),(1024,768),(2560,1080),(360,360),(844,390)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.wait_for_function("()=>{const r=document.querySelector('canvas').getBoundingClientRect();return Math.abs(r.width-innerWidth)<1 && Math.abs(r.height-innerHeight)<1 && r.x<1 && r.y<1}")
  p.locator("#cups button").first.tap()
  p.tap('#skip')
  assert p.evaluate('puppet.elapsed===0 && reduced.matches')
  shot(w);p.locator('#rush').tap();p.tap("#back");p.tap("#exit")
 # Countdown, launch window and both sides of a photo finish.
 p.emulate_media(reduced_motion='no-preference')
 p.locator('#cups button').first.tap()
 assert p.evaluate('countdown>0&&t===0')
 assert p.evaluate("""()=>{
  while(countdown>0)tick(1/60);
  rise();
  if(!boost||t!==0)return false;
  x=6999;bot.pos=6988;t=16;y=330;
  tick(1/60);
  if(!run)return false;
  tick(1/60);tick(1/60);
  return photo&&champion&&!run&&bot.pos<finish
 }""")
 p.tap('#again')
 assert p.evaluate("""()=>{
  if(countdown)return false;
  x=6999;bot.pos=finish;bot.finish=15.96;t=16;y=330;
  update(1/60);return photo&&!champion&&!run
 }""")
 p.tap('#home')
 p.tap('#map')
 p.locator('#atlas button').nth(1).tap()
 p.tap('#action')
 assert p.evaluate('course===1')
 p.tap('#cabinet')
 p.locator('#shelf button').nth(1).tap()
 assert p.locator('#album img').count()>=1
 p.tap('#action')
 assert p.evaluate('outfit===1')
 p.reload()
 p.wait_for_function('porcelain.length===4')
 assert p.evaluate('outfit===1')
 p.evaluate("save('duelCup',[]);save('cup',[false,true,false])")
 p.tap('#cabinet')
 p.locator('#shelf button').nth(3).tap()
 p.tap('#action')
 assert p.evaluate('course===2&&outfit===1')
 p.tap('#cabinet')
 p.locator('#shelf button').nth(2).tap()
 p.tap('#action')
 assert p.evaluate('outfit===2')
 assert not errors,errors
 b.close()
