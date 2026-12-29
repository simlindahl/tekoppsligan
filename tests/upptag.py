"""Fixed steering profiles. Count triggers, not subjective enjoyment."""
import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'))
 p=b.new_page()
 p.goto(sys.argv[1])
 p.wait_for_selector('#travel')
 for profile in ['A','B','C','mix']:
  result=p.evaluate("""profile=>{
   Playtime.profile=profile;pair=true;styleId=1;quiet=true;preferences();
   const counts=[0,0,0],times=[];
   let wet=0,total=0,shows=0;
   for(course=0;course<3;course++)for(const lag of [0,.08]){
    save('show'+course,0);begin(0,true);
    for(let i=0;run&&i<9000;i++){
     lanes.forEach((l,j)=>{
      const s=l.state(),down=s.y+s.v*(.23+j*lag)>s.tea;
      if(down!==s.held)window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code:j?'ArrowUp':'KeyW'}));
      if(s.riding)wet++;total++
     });
     tick(1/60)
    }
    if(run)throw Error('timeout');
    times.push(awards.map(a=>a.time));
    Playtime.counts.forEach((n,j)=>counts[j]+=n);shows+=Playtime.shows.length
   }
   return {counts,shows,wet:wet/total,mean:times.flat().reduce((a,b)=>a+b)/12}
  }""",profile)
  print(profile,result,flush=True)
 assert p.evaluate('''()=>{
  const ids=new Set();
  for(course=0;course<3;course++)for(let i=0;i<4;i++){
   save("show"+course,i);Playtime.reset();ids.add(Playtime.event(10)[0])
  }
  return ids.size===12
 }''')
 b.close()
