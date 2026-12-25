import sys, json
from playwright.sync_api import sync_playwright
url=sys.argv[1]; errs=[]; out={}; external=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/home/hatch/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome",
        args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--no-sandbox"])
    pg=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    # offline proof: abort + record any non-local request
    def route(r):
        if r.request.url.startswith("http://localhost") or r.request.url.startswith("data:"):
            r.continue_()
        else:
            external.append(r.request.url); r.abort()
    pg.route("**/*", route)
    pg.on("console",lambda m:errs.append(f"{m.type}: {m.text}") if m.type=="error" else None)
    pg.on("pageerror",lambda e:errs.append(f"pageerror: {e}"))
    pg.on("response",lambda r:errs.append(f"http{r.status}: {r.url}") if r.status>=400 else None)
    pg.goto(url,wait_until="commit",timeout=60000)
    pg.wait_for_function("!document.getElementById('go').disabled",timeout=90000,polling=500)
    out['boot']=pg.evaluate("document.getElementById('go').textContent")
    pg.evaluate("window.__raf=requestAnimationFrame;window.__noAdapt=true;G.q(1);requestAnimationFrame=()=>0;G.start()")
    out['wave1']=pg.evaluate("()=>{G.god();G.s.hp=G.s.mhp=99999;G.move(0,-1);G.aim(0,-1);G.step(240,.05);G.move(0,0);return G.info()}")
    out['types']=pg.evaluate("""()=>{['t2','t3','t4','sc','kz','mt','ar','ufo','ub'].forEach(t=>G.spawn(t));
      G.step(120,.05);return G.info()}""")
    out['systems']=pg.evaluate("""()=>{G.mine();G.dash();G.tur();G.rocket();G.drop('hp');G.drop('fz');
      G.step(80,.05);return {info:G.info(),mines:G.nmine(),turrets:G.nt(),barrels:G.nbar(),crates:G.ncr()}}""")
    out['bossWave']=pg.evaluate("()=>{G.jump(5);G.step(300,.05);return G.info()}")
    out['skyNight']=pg.evaluate("()=>{G.jump(9);G.step(60,.05);return G.info()}")
    pg.evaluate("()=>{G.jump(2);G.s.dmg=9999;let g=0;while(G.s.state==='play'&&g++<40){G.clear();G.step(40,.05)}}")
    pg.wait_for_timeout(1600)
    out['upgrade']=pg.evaluate("()=>{const st=G.s.state;if(st==='up')G.pick();G.step(20,.05);return {st,info:G.info()}}")
    out['death']=pg.evaluate("""()=>{G.s.god=false;G.s.hp=1;G.s.inv=0;G.s.shieldT=0;
      G.move(0,0);G.aim(0,0);G.mortar();G.step(60,.05);return G.info()}""")
    pg.evaluate("requestAnimationFrame=window.__raf;G.kick()")
    pg.wait_for_timeout(2500)
    out['saves']=pg.evaluate("Object.keys(localStorage).sort()")
    out['draws']=pg.evaluate("G.draws()")
    b.close()
print(json.dumps(out,ensure_ascii=False,indent=1))
print("EXTERNAL:",json.dumps(external))
print("ERRORS:",json.dumps(errs,ensure_ascii=False))
assert not external, external
assert not errs, errs
print("TEST PASS")
