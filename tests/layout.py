"""Geometry pilot. Compare the minimum projected height of a 100-unit driver.
Keep at least 0.75 s visible ahead at 477 units/s, even after a 2,100 unit gap.
"""
sizes = [(1024,768),(1280,800),(1366,768),(844,390),(1440,900)]
def measure(kind,w,h,gap):
    if kind=='stacked': h/=2
    if kind=='side': w/=2
    span = 760+(gap if kind=='shared' else 0)
    scale = min(w/span,h/730)
    return 100*scale,(w/scale-210-(gap if kind=='shared' else 0))/477
assert measure('side',1520,730,0)[0]==100
assert measure('shared',844,390,2100)[0]<44
for kind in ['shared','stacked','side']:
    rows=[measure(kind,w,h,gap) for w,h in sizes for gap in (0,600,2100)]
    print(kind,'min px %.1f, min preview %.2fs, valid %d/%d' %
          (min(r[0] for r in rows),min(r[1] for r in rows),
           sum(a>=44 and b>=.75 for a,b in rows),len(rows)))
