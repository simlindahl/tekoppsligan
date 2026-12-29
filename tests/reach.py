"""Measure CSS-pixel distances on a flat tablet with players at opposite edges."""
from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.webkit.launch()
 p=b.new_page(has_touch=True)
 p.goto(sys.argv[1])
 p.wait_for_function('lanes.length')
 p.evaluate("pair=true;begin(0,true);paused=true")
 p.add_style_tag(content="""
 main[data-layout=center] #controls{justify-content:space-around;bottom:4%;padding:0}
 main[data-layout=center] #controls div{display:block!important}
 main[data-layout=center] #controls button{width:auto;margin:.2em;min-width:6em;min-height:44px;font-size:clamp(12px,1em,23px);padding:.5em .7em}
 main[data-layout=row] #controls>div:first-child{flex-direction:row}
 main[data-layout=row] #controls>div.second{flex-direction:row-reverse}
 main[data-layout=column] #controls>div:is(div){flex-direction:column!important}
 main[data-layout=row] #controls button, main[data-layout=column] #controls button{width:clamp(92px,12vw,129px);font-size:clamp(13px,1.9vmin,19px)}
 """)
 for variant in ['center','row','column','final']:
  p.evaluate("name=>{if(name==='final')delete root.dataset.layout;else root.dataset.layout=name}",variant)
  distances=[]
  for w,h in [(844,390),(1024,768),(1280,800),(1366,768),(1440,900)]:
   p.set_viewport_size(dict(width=w,height=h))
   p.wait_for_timeout(120)
   distances.append(round(p.evaluate("""()=>Math.max(...['slide','rush','slide2','rush2'].map((key,i)=>{
    const r=document.getElementById(key).getBoundingClientRect();
    const edge=i<2?r.left:innerWidth-r.right;
    if(edge<0||edge+r.width>innerWidth/2||Math.min(r.width,r.height)<44||r.bottom>innerHeight)throw Error(key)
    return Math.hypot(edge+r.width/2,innerHeight-r.bottom+r.height/2)
   }))""")))
  print(variant,distances)
 b.close()
