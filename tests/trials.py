import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    engine=getattr(pw,os.getenv('ENGINE','chromium'))
    b=engine.launch(executable_path=os.getenv('CHROME_BIN'))
    page=b.new_page(viewport={'width':960,'height':540},has_touch=True,reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(sys.argv[1])
    def shot(name):
        if os.getenv('SHOTS'):page.screenshot(path='/tmp/'+name+'.jpg')
    def mode(name):
        page.wait_for_selector('[data-scene="'+name+'"]',timeout=30000)
    def stage(name):
        page.wait_for_selector('main>canvas[data-stage="'+name+'"]',timeout=30000)
    def tap(x,y):page.touchscreen.tap(x*.6,y*.6)
    def begin(i):
        mode('menu')
        page.locator('nav button').nth(i).tap()
        mode('play')
    def win():
        mode('win')
        page.tap('#other')
        assert not errors,errors
    try:
        page.wait_for_timeout(600);shot('menu')
        begin(2);stage('fold');shot('fold')
        page.mouse.move(674,434);page.mouse.down();page.mouse.move(469,434,steps=6);page.mouse.up()
        stage('tree');tap(419,663);stage('cross');shot('tree')
        tap(978,420);stage('unfold');shot('unfold')
        tap(771,723);stage('open');page.wait_for_timeout(850);tap(1340,500);win()
        print('Fold OK',flush=True)
        begin(1);stage('wheel');shot('wheel')
        tap(193,404);stage('armed');tap(930,530);stage('cross')
        tap(933,640);page.wait_for_timeout(2050);shot('nys')
        page.wait_for_selector('main>canvas[data-shelter=yes][data-gust=wind]',timeout=30000)
        tap(1350,400)
        page.wait_for_function("document.querySelector('output').textContent.includes('Lämna')",timeout=14000)
        tap(1340,490);win()
        print('Sneeze OK',flush=True)
        begin(0);stage('sleep');shot('shy')
        page.tap('#pause');mode('pause');page.tap('#resume')
        for x in [420,740,1060]:
            tap(x,555);stage('look');stage('sleep')
        tap(1370,500);page.wait_for_function("document.querySelector('output').textContent.includes('Lämna')")
        tap(1370,500);win()
        assert page.locator('button.won').count()==3
        print('Sneak OK',page.url)
    finally:
        shot('last')
        print(errors,flush=True)
        b.close()
