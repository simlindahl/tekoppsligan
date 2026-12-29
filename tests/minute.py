"""Measure actual finishes for five steering lookaheads, three cups and both modes."""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.webkit.launch()
 p=b.new_page()
 p.goto(sys.argv[1])
 p.wait_for_selector('#travel')
 rows=p.evaluate("""()=>{
 quiet=true;preferences();
 const rows=[];
 for(advanced of [true,false])for(course=0;course<3;course++)for(m=0;m<3;m++)for(let lead of [.18,.21,.23,.26,.29]){
  begin(m,true);const l=lanes[0];
  const held=new Set();
  for(let f=0;f<9000&&!l.done;f++){
   const s=l.state(),pressed=new Set(),released=new Set();
   function key(k,v){if(held.has(k)===v)return;if(v){pressed.add(k);held.add(k)}else{held.delete(k);released.add(k)}}
   key('up1',s.y+s.v*lead>s.tea);
   key('slide1',s.near&&!s.flip&&s.land<=0&&s.charge<.56);
   key('rush1',s.stock>=3&&s.boost<=0);
   l.step(1/60,{held,pressed,released})
  }
  rows.push([advanced,course,m,lead,l.time])
 }
 return rows
 }""")
 for mode in (True,False):
  for i in range(3):
   best=min(row[4] for row in rows if row[0]==mode and row[1]==i)
   print(mode,i,best)
   assert abs(best-60)<.01
 b.close()
