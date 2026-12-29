"""Render-cost proxy at fixed positions, including canvas readback. Run against a local game server."""
import os,sys,statistics
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--enable-precise-memory-info'],executable_path=os.getenv('CHROME_BIN'))
 p=b.new_page(viewport={'width':1024,'height':768})
 p.goto(sys.argv[1])
 p.wait_for_selector('#travel')
 for mode in ([1,2,3,4] if p.evaluate("typeof Gouache!=='undefined'") else [1,3]):
  samples=p.evaluate("""mode=>{
   Story.detail=1;pair=mode>2;cameraMode=0;
   if(typeof Gouache!=='undefined')Gouache.rich=mode%2===0;
   quiet=true;preferences();
   const costs=[],times=[];
   for(course=0;course<3;course++){
    begin(0,true);
    const lane=lanes[0],ctx=lane.canvas.getContext('2d');
    const mid=[18500,16950,15800][course];
    for(let i=0;run&&i<9000;i++){
     const s=lane.state(),down=s.y+s.v*.23>s.tea;
     if(down!==s.held)window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code:'KeyW'}));
     tick(1/60);
     if(Math.abs(s.x-mid)<760&&i%6===0){
      const start=performance.now();
      for(const l of lanes){l.render();l.canvas.getContext('2d').getImageData(0,0,1,1)}
      costs.push(performance.now()-start)
     }
    }
    times.push(lane.time)
   }
   return {costs,times,heap:performance.memory.usedJSHeapSize}
  }""",mode)
  print(mode,samples['heap'],len(samples['costs']),statistics.median(samples['costs']),statistics.quantiles(samples['costs'],n=10)[8],samples['times'],flush=True)
 b.close()
