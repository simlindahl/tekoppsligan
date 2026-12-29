"""Run against the served game. Same policies for every camera and wind setting."""
import sys,os
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'))
 p=b.new_page(has_touch=True)
 p.goto(sys.argv[1])
 p.wait_for_selector('#travel')
 print(p.evaluate("""()=>{
 quiet=true;preferences();pair=true;
 const trials=[];
 for(const miss of [34,87])for(course=0;course<3;course++){
  for(const [cam,wind] of [[0,0],[2,0],[1,0],[1,14],[1,28]]){
   cameraMode=cam;windLimit=wind;windHelp=wind>0;
   begin(0,true);
   const racers=lanes;
   let changes=0,frames=0,prev=false;
   for(let f=0;f<9000&&run;f++){
    racers.forEach((lane,i)=>{
     if(lane.done)return;
     const s=lane.state(),down=s.y+s.v*.23>s.tea+(i?miss:0);
     if(down!==s.held)window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code:i?'ArrowUp':'KeyW'}))
    });
    tick(1/60);
    if(match.linked!==prev)changes++;
    prev=match.linked;
    if(prev)frames++
   }
   if(run)throw Error('timeout');
   trials.push([miss,course,cam,wind,changes,Math.round(frames/6)/10,...racers.map(l=>+l.time.toFixed(2))])
  }
 }
 return trials
 }"""))

 p.evaluate("pair=true;begin(0,true);pause(true);pause(false)")
 for w,h in [(568,320),(844,390),(1024,768),(1280,800),(1366,768)]:
  p.set_viewport_size(dict(width=w,height=h));p.wait_for_timeout(300)
  print(w,p.evaluate("""()=>{
  const results=[];
  for(const size of [0,1,2]){
   const t=document.createElement('style');document.head.append(t);
   t.textContent=['.pair #controls button{width:clamp(86px,9vw,108px);min-height:clamp(48px,7vmin,64px)}','', '.pair #controls button{width:135px;min-height:74px}'][size];
   let misses=0,total=0;
   for(const b of document.querySelectorAll('#controls button')){
    const r=b.getBoundingClientRect();
    for(let i=-40;i<=40;i+=8)for(let j=-32;j<=32;j+=8){
     total++;if(document.elementFromPoint(r.x+r.width/2+i,r.y+r.height/2+j)!==b)misses++
    }
   }
   const [a,b]=document.querySelectorAll('#controls>div');
   results.push([misses,total,Math.round(b.getBoundingClientRect().left-a.getBoundingClientRect().right)])
   t.remove()
  }return results}"""))
 b.close()
