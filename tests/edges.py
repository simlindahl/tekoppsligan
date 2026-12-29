"""Count actual effect requests while maintaining pressure against each edge."""
import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'))
 p=b.new_page()
 p.goto(sys.argv[1])
 p.wait_for_selector('#travel')
 rows=p.evaluate("""()=>{
  quiet=true;preferences();advanced=false;pair=true;styleId=2;
  const rows=[];
  let taps=0;
  audio.play=events=>{if(events.includes('rimTap'))taps++};
  for(course=0;course<3;course++)for(let cup=0;cup<3;cup++){
   begin(cup,true);taps=0;
   for(const up of [true,false,true]){
    const held=new Set([up?'up1':'up2']);
    for(let i=0;i<360;i++)for(const l of lanes)l.step(1/60,{held,pressed:new Set(),released:new Set()});
    rows.push([course,cup,up,taps])
   }
  }
  return rows
 }""")
 for i,row in enumerate(rows):
  assert row[3]==2*(1+i%3),row
 print(len(rows),'paired edge checks passed')
 b.close()
