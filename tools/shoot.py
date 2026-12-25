import sys, json
from playwright.sync_api import sync_playwright
url, prefix = sys.argv[1], sys.argv[2]
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/home/hatch/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome",
        args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--no-sandbox"])
    pg=b.new_page(viewport={"width":390,"height":844},device_scale_factor=1,is_mobile=True,has_touch=True,
        user_agent="Mozilla/5.0 (Linux; Android 14; SM-A165F) AppleWebKit/537.36 Chrome/126 Mobile Safari/537.36")
    pg.on("console",lambda m:errs.append(f"{m.type}: {m.text}") if m.type in("error","warning") else None)
    pg.on("response",lambda r:errs.append(f"http{r.status}: {r.url}") if r.status>=400 else None)
    pg.on("requestfailed",lambda r:errs.append(f"reqfail: {r.url}"))
    pg.on("pageerror",lambda e:errs.append(f"pageerror: {e}"))
    pg.goto(url,wait_until="commit",timeout=60000)
    pg.wait_for_timeout(1500)
    pg.screenshot(path=f"{prefix}-menu.png",timeout=90000)
    print("go:", pg.evaluate("document.getElementById('go').textContent+' disabled='+document.getElementById('go').disabled"))
    pg.evaluate("window.__noAdapt=true;G.q(1);G.start()")
    pg.wait_for_timeout(500)
    # staged battle: player center facing screen-up (-z), enemies ahead/sides
    pg.evaluate("""()=>{G.god();G.s.hp=G.s.mhp=9999;
      ['t2','t3','sc','kz','mt','ar'].forEach(t=>G.spawn(t));
      G.place(0,-5,-8,2.6);G.place(1,4.5,-9,-2.8);G.place(2,-8,-3,1.9);
      G.place(3,8,-2,-1.7);G.place(4,-3,-13,3.0);G.place(5,7,-12,-2.9);
      G.ppos(0,2,Math.PI);G.aim(0,-1);G.step(14,.05)}""")
    pg.wait_for_timeout(1800)
    pg.screenshot(path=f"{prefix}-game.png",timeout=90000)
    # closeup: fewer, nearer
    pg.evaluate("""()=>{G.start();G.god();G.s.hp=G.s.mhp=9999;G.s.queue=['t2','t2'];
      ['t3','t2','ufo'].forEach(t=>G.spawn(t));
      G.place(0,-3.4,-4.5,2.75);G.place(1,3.6,-5.5,-2.9);G.place(2,0,-10,0);
      G.ppos(0,1.5,Math.PI);G.aim(.25,-1);G.step(6,.05)}""")
    pg.evaluate("requestAnimationFrame=()=>0;G.cam(6.5,5.5,7.5,-0.5,-3)")
    pg.wait_for_timeout(600)
    pg.screenshot(path=f"{prefix}-closeup.png",timeout=90000)
    print("info:", pg.evaluate("G.info()"), "draws:", pg.evaluate("G.draws()"))
    b.close()
print("ERRORS:",json.dumps(errs,ensure_ascii=False))
