"""Fixed-step edge tests and hands-off recovery in each cup on all courses."""
import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'))
 p=b.new_page()
 p.goto(sys.argv[1])
 p.wait_for_selector('#travel')
 print(p.evaluate("""()=>{
  quiet=true;preferences();const result=[];
  for(const manual of [true,false]){
   let bounce=0,wet=0,steps=0,hit=0,latency=0;
   for(course=0;course<3;course++)for(let cup=0;cup<3;cup++){
    pair=true;styleId=2;assisted[0]=!manual;begin(cup,true);
    const l=lanes[0];let edge=false;
    for(let i=0;i<720;i++){
     const up=manual&&i>=360;
     l.step(1/60,{held:new Set(up?['up1']:[]),pressed:new Set(),released:new Set()});
     const s=l.state();wet+=Number(s.riding);steps++;
     if(s.y===90||s.y===570)hit++;
     if(i===360)edge=false;
     if(i>=360&&s.y>546)latency++;
     if(s.y===(up?90:570))edge=true;
     if(edge&&manual)bounce=Math.max(bounce,Math.abs(s.y-(up?90:570)))
    }
   }
   result.push({manual,bounce,wet:wet/steps,hit,latency})
  }
  return result
 }"""))
 assert p.evaluate("""()=>{
  const mix=Feel.mixer(), q={};
  if(!mix('skim',0,.3)||mix('skim',.01,.3))return false;
  for(const name of ['pop','breezeWash','glug','spin'])if(!mix(name,.02,.4))return false;
  if(mix('crunch',.03,.5)||!mix('win',.03,.95))return false;
  if(!mix('skim',1,.3))return false;
  for(let i=0;i<60;i++){
   Feel.camera(q,true,i%10===9?180:130,1/60);
   if(q.linked)return false
  }
  for(let i=0;i<12;i++)Feel.camera(q,true,105,1/60);
  if(!q.linked)return false;
  Feel.camera(q,true,270,1/60);if(!q.linked)return false;
  Feel.camera(q,true,310,1/60);return !q.linked
 }""")
 b.close()
