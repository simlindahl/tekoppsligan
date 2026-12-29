import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=getattr(pw,os.getenv('ENGINE','chromium')).launch(executable_path=os.getenv('CHROME_BIN'))
 p=b.new_page(viewport={'width':844,'height':390},has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(sys.argv[1])
 p.wait_for_selector('#travel')
 assert p.evaluate('!pair')
 assert p.locator('#travel .enamel').evaluate('el=>el.offsetWidth>=28')
 def ready():
  p.locator('#hands button').first.tap()
  assert p.evaluate("waiting()&&lanes.every(l=>l.state().x===0)")
  p.locator('#hands button').last.tap()
 p.tap('.join');assert p.evaluate('pair')
 for index in range(1,5):
  p.locator('.facepick.forward').first.tap()
  p.locator('.arrow.forward').first.tap()
  assert p.evaluate('[pilots[0],outfit,pilots[1],blue]')==[index%4,index%4,1,1]
 assert p.evaluate("drivers.length===4&&porcelain.length===4")
 assert p.evaluate("""cast.every(({period},i)=>{
  const t=period-i*.31;
  return blinkAt(i,t+.09)===1 && blinkAt(i,t+.6)===0 &&
    (blinkAt(i,t+.36)===1)===(i===2)
 })""")
 p.tap('.remove');assert p.evaluate('!pair')
 p.tap('#travel');p.locator('.island').nth(2).tap()
 assert p.evaluate('course===2')
 assert p.locator('#sail .enamel').evaluate('el=>el.offsetWidth>=28')
 assert p.locator('#modes .enamel').count()==6
 p.wait_for_function('focusX>.8')
 p.tap('#sail');p.tap('#skip');p.tap('#back');p.tap('#exit')
 p.tap('#returnHome');p.tap('#gear')
 def shot(n):
  if os.getenv('SHOTS'):p.screenshot(path='/tmp/tea'+str(n)+'.jpg')
 p.wait_for_function("document.querySelectorAll('#cups button:enabled').length===3")
 assert p.evaluate("Object.values(pictures).filter(i=>i.naturalWidth>0).length===25")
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
 assert p.evaluate("!document.querySelector('#shadow')")
 if not p.evaluate('advanced'):p.tap('#kind')
 p.tap('#players')
 assert p.evaluate('pair')
 p.locator('#cups button').first.tap()
 assert p.evaluate('countdown>0&&lanes.every(l=>l.state().x===0)')
 ready();p.tap('#skip')
 p.keyboard.down('w');p.keyboard.down('ArrowUp')
 p.wait_for_function('lanes.every(l=>l.state().held)')
 p.keyboard.up('w')
 p.wait_for_function('!lanes[0].state().held&&lanes[1].state().held')
 p.keyboard.down('d');p.keyboard.down('ArrowLeft')
 p.wait_for_function('lanes.every(l=>l.state().drift)')
 p.keyboard.press('p')
 before=p.evaluate('lanes.map(l=>l.state())')
 p.wait_for_timeout(200)
 assert before==p.evaluate('lanes.map(l=>l.state())')
 for key in ['d','ArrowLeft','ArrowUp']:p.keyboard.up(key)
 p.tap('#sound');assert p.evaluate('quiet')
 p.tap('#sound');p.tap('#pauseMusic');p.tap('#pauseMusic')
 p.tap('#resume')
 assert p.evaluate('lanes.every(l=>!l.state().held&&!l.state().drift)')
 p.tap('#back');p.tap('#restart')
 assert p.evaluate('run&&!countdown&&pair')
 if b.browser_type.name=='chromium':
  # Two real browser contacts, one released while the other stays down.
  session=p.context.new_cdp_session(p)
  fingers=[dict(x=130,y=180,id=1),dict(x=660,y=180,id=2)]
  def touch(kind,points):
   session.send('Input.dispatchTouchEvent',dict(type=kind,touchPoints=points))
  touch('touchStart',fingers)
  p.wait_for_function('lanes.every(l=>l.state().held)')
  touch('touchEnd',fingers[:1])
  p.wait_for_function('!lanes[0].state().held&&lanes[1].state().held')
  touch('touchEnd',[])
  p.wait_for_function('lanes.every(l=>!l.state().held)')
 p.tap('#back');p.tap('#exit')
 p.evaluate('async()=>{if(document.fullscreenElement)await document.exitFullscreen()}')
 for w,h in [(390,844),(1024,768),(1280,800),(1366,768),(844,390)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.tap('#sail')
  ready();p.tap('#skip')
  p.wait_for_function("()=>Math.abs(document.getElementById('left').getBoundingClientRect().width-(innerWidth>innerHeight?innerWidth/2:innerWidth))<2")
  assert p.evaluate("()=>['slide','slide2','rush','rush2'].every(id=>Math.min($(id).offsetHeight,$(id).offsetWidth)>=44)")
  shot(w)
  p.tap('#back');p.tap('#exit')
 # Reproducible identical inputs, different policies, and the same race solo.
 trials=p.evaluate("""async()=>{
  quiet=true;preferences();styleId=2;
  const results=[];
  function race(a,b){
   pair=b!==null;begin(m,true);
   const racers=lanes;
   const down=new Set();
   function signal(code,on){
    if(down.has(code)===on)return;
    if(on)down.add(code);else down.delete(code);
    window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code}))
   }
   for(let frame=0;frame<9000&&run;frame++){
    racers.forEach((lane,i)=>{
     if(lane.done)return;
     const s=lane.state(),policy=i?b:a;
     if(s.t>0&&s.riding!==(s.near&&!s.flip))throw Error("tea contact");
     const drift=policy===1&&s.near&&!s.flip&&s.land<=0&&s.charge<.56;
     signal(i?'ArrowUp':'KeyW',policy!==0&&s.y+s.v*.23>(policy===2?s.high:s.tea));
     signal(i?'ArrowLeft':'KeyD',drift);
     signal(i?'ArrowRight':'KeyX',policy===1&&s.stock>=3&&s.boost<=0)
    });
    tick(1/60)
   }
   if(run||racers.some(l=>!Number.isFinite(l.time)||l.state().gate!==4))throw Error('finish');
   return racers.map(l=>[l.time,l.state().tricks,l.state().boosts,l.state().bonuses])
  }
  for(const mode of [true,false]){
   advanced=mode;
   for(let j=0;j<3;j++){
    course=j;
    for(let i=0;i<3;i++){
     m=i;scores();
     const solo=race(1,null)[0],both=race(1,0),reverse=race(0,1),equal=race(2,2);
     if(solo[0]!==both[0][0]||solo[0]!==reverse[1][0]||both[1][0]!==reverse[0][0])throw Error('lane imbalance');
     if(equal[0][0]!==equal[1][0]||!$('medal').textContent.includes('Oavgjort'))throw Error('tie');
     results.push([mode,j,i,...solo,equal[0][3]])
     await new Promise(resolve=>requestAnimationFrame(resolve));
    }
   }
  }
  return results
 }""")
 print(trials)
 assert len(trials)==18 and all(row[4] and row[5] for row in trials)
 assert all(row[7] for row in trials if row[0])
 p.tap('#home');p.tap('#returnHome');p.tap('#gear');p.tap('#cabinet')
 assert p.locator('#album img').count()==3
 p.locator('#shelf button').nth(1).tap();p.tap('#action')
 p.reload()
 p.wait_for_function('porcelain.length===4')
 assert p.evaluate("outfit===1&&read('pairCup',[]).filter(Boolean).length===3")
 p.tap('#gear');p.tap('#map');p.locator('#atlas button').nth(1).tap();p.tap('#action')
 assert p.evaluate('course===1')
 p.emulate_media(reduced_motion='reduce')
 p.wait_for_function('reduced.matches')
 assert p.evaluate("""drivers.every((_,i)=>{
  function frame(t){
   const el=document.createElement('canvas'),ctx=el.getContext('2d');
   ctx.translate(150,145);actor(ctx,i,130,t,t,1,true);return el.toDataURL()
  }
  return frame(.1)===frame(.7)
 })""")
 p.tap('#kind')
 p.locator('#cups button').first.tap()
 p.keyboard.down('Space')
 p.wait_for_function('lanes[0].state().held')
 assert p.evaluate('!pair&&!advanced&&lanes[0].state().elapsed===0')
 p.keyboard.up('Space')
 p.tap('#back');p.tap('#exit')
 p.tap('#returnHome');p.tap('#gear');p.tap('#kind');p.tap('#settingsBack')
 p.tap('.join');p.tap('#travel');p.tap('#sail')
 ready();p.wait_for_function('countdown===0')
 assert p.evaluate("lanes.length===2&&musicPlayer.state()[0]===course+1")
 p.tap('#back');p.tap('#exit')
 p.tap('#sail')
 ready();p.tap('#skip');p.tap('#back');p.tap('#assist2')
 assert p.evaluate('!assisted[0]&&assisted[1]')
 p.tap('#resume')
 assert p.evaluate("""()=>{
  const racers=lanes;
  for(let i=0;i<9000&&run;i++){
   const s=racers[1].state();
   const held=s.y+s.v*.23>s.tea;
   if(held!==s.held)window.dispatchEvent(new KeyboardEvent(held?'keydown':'keyup',{code:'ArrowUp'}))
   tick(1/60)
  }
  return !run&&wins[1]===1&&racers[1].state().boosts>0&&racers[0].state().boosts===0
 }""")
 p.tap('#next')
 assert p.evaluate('wins[1]===1&&countdown>0')
 assert p.evaluate("""()=>{
  pause(true);pause(false);newSeries();
  scoreRound(-1);scoreRound(0);scoreRound(1);
  if(wins.join()!=='1,1'||complete())return false;
  scoreRound(-1);return complete()&&wins.join()==='2,1'
 }""")
 p.reload()
 p.wait_for_selector('#travel')
 outcomes=p.evaluate("""()=>{
  pair=true;quiet=true;preferences();
  const key=(code,on)=>window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code}))
  const steer=()=>{
   for(let i=0;i<2;i++){
    const s=lanes[i].state(),down=s.y+s.v*.23>s.tea;
    if(down!==s.held)key(i?'ArrowUp':'KeyW',down)
   }
   tick(1/60)
  };
  let report=[];
  for(course=0;course<3;course++){
   styleId=0;begin(0,true);
   for(let f=0;f<3500&&lanes[0].state().stock<3;f++)steer();
   key('KeyX',true);for(let n=0;n<28;n++)steer();key('KeyX',false);steer();
   const item=lanes[1].state().pending?.kind;
   key('ArrowLeft',true);steer();key('ArrowLeft',false);steer();
   report.push([item,!lanes[1].state().pending,lanes[0].state().boosts]);
   styleId=1;begin(0,true);
   for(let f=0;f<8000&&run;f++)steer();
   report.push([match.bursts,match.pieces,$('medal').textContent])
  }
  course=2;return report
 }""")
 for i in range(3):
  assert outcomes[2*i]==[i,True,0],outcomes
  bursts,pieces,medal=outcomes[2*i+1]
  assert bursts>0 and all(pieces) and 'Kompisguld' in medal,outcomes
 for button in ['cake','friendSeat','toast']:
  p.tap('#'+button)
 assert p.evaluate("!run&&panel.classList.contains('finished')")
 p.tap('#again')
 assert p.evaluate('waiting()')
 assert p.evaluate("""()=>{
  const key=(code,on)=>window.dispatchEvent(new KeyboardEvent(on?'keydown':'keyup',{code}));
  function drive(ticks,second=true){
   for(let f=0;f<ticks&&run;f++){
    lanes.forEach((lane,i)=>{
     const s=lane.state(),down=(!i||second)&&s.y+s.v*.23>s.tea;
     if(down!==s.held)key(i?'ArrowUp':'KeyW',down)
    });
    tick(1/60)
   }
  }
  styleId=3;course=0;begin(0,true);drive(9000,false);
  if(run||match.berries[0]<=match.berries[1]||!$('medal').textContent.includes('1 vann'))throw Error('berries');
  styleId=4;begin(0,true);
  for(let f=0;f<3500&&lanes[0].state().stock<3;f++)drive(1);
  key('KeyX',true);drive(29);key('KeyX',false);drive(70);
  if(match.balloons[1]!==2)throw Error('balloons');
  styleId=5;begin(0,true);
  for(let f=0;f<550;f++)tick(1/60);
  if(match.shell!==0)throw Error('unguarded egg');
  begin(0,true);drive(9000);
  return !run&&match.shell>0&&read('scraps',[]).includes('3-2')
 }""")
 p.tap('#home');p.tap('#returnHome');p.tap('#journal')
 for i in range(5):
  assert p.locator('#stickers button').count()>=3
  p.tap('#turnPage')
 p.tap('#closeBook')
 assert not errors,errors
 b.close()
