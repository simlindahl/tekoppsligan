"""Compare the same steering signals on two ability levels. Measure distance in 60 s without a finish cap."""
from playwright.sync_api import sync_playwright
import sys,os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'))
 p=b.new_page()
 def uncap(route):
  import re
  response=route.fetch()
  html=re.sub(r'const finish=\(advanced\?.*?;', 'const finish=60000;',response.text())
  route.fulfill(response=response,body=html)
 p.route('**/',uncap)
 p.goto(sys.argv[1])
 p.wait_for_selector('#travel')
 for variant in (['old'] if not p.evaluate('typeof Adventure!=="undefined"') else ['strict','smooth','steep']):
  print(variant,p.evaluate("""variant=>{
   quiet=true;preferences();
   if(variant!=='old'){
    Adventure.weight=variant==='steep'?1:.58;
    Adventure.grace=variant==='strict'?0:.32
   }
   const rows=[];
   for(advanced of [true,false])for(course=0;course<3;course++){
    let best=0,basic=0,streak=0,alt=0;
    for(let i=0;i<3;i++)for(let lead of [.18,.21,.23,.26,.29,0,-1]){
     begin(i,true);const l=lanes[0],held=new Set();
     for(let f=0;f<3600;f++){
      const s=l.state(),pressed=new Set(),released=new Set();
      function key(k,v){if(held.has(k)===v)return;if(v){pressed.add(k);held.add(k)}else{held.delete(k);released.add(k)}}
      key('up1',s.y+s.v*(lead>0?lead:.23)>(lead<0?s.high:s.tea));
      key('slide1',lead>0&&s.near&&!s.flip&&s.land<=0&&s.charge<.56);
      key('rush1',lead>0&&s.stock>=3&&s.boost<=0);
      l.step(1/60,{held,pressed,released})
     }
     const s=l.state();
     if(lead>0)best=Math.max(best,s.x);
     else if(!lead)basic=Math.max(basic,s.x);else alt=Math.max(alt,s.bonuses);
     streak=Math.max(streak,s.peak||0)
    }
    rows.push([Math.round(best*100)/100,Math.round(basic),Math.round(streak*10)/10,alt])
   }
   return rows
  }""",variant),flush=True)
 b.close()
