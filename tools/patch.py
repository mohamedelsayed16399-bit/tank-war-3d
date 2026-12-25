import re, pathlib
root = pathlib.Path('/home/hatch/workspace/games-visual-upgrade/tank-war-3d')
s = (root/'index.html').read_text()
visual = (root/'tools/inject-visual.js').read_text()
build = (root/'tools/inject-build.js').read_text()

def sub(pat, rep, name, flags=0):
    global s
    s2, n = re.subn(pat, lambda m: rep, s, count=1, flags=flags)
    assert n == 1, f'NO MATCH: {name}'
    s = s2
    print('ok', name)

# 1) offline scripts: local three, classic script (no importmap/CDN/models bundle)
sub(r'<script src="\./models/index\.js"></script><script type="importmap">.*?</script>\s*<script type="module">\s*import \* as THREE from \'three\';\s*import \{GLTFLoader\}.*?\nimport \{clone as skClone\}.*?\n',
    '<script src="./three.min.js"></script>\n<script>\n', 'scripts', re.S)
# 2) CDN/SRC/LOCAL/M/keys -> procedural visual builders
sub(r"const CDN=.*?const keys=Object\.keys\(SRC\);", visual, 'visual-inject', re.S)
# 3) remove fit/prop/tank/phModel/GLTF loading
sub(r"function fit\(g,len\).*?\}\)\.catch\(e=>\{\$\('go'\)\.disabled=false;\$\('go'\)\.textContent='ابدأ المعركة'\}\);",
    '', 'remove-gltf-loader', re.S)
# 4) skin only hull materials
sub(r"player\.traverse\(o=>\{if\(o\.isMesh\)o\.material\.color\.setRGB\(c\[0\],c\[1\],c\[2\]\)\}\)",
    "if(player.hullMat)player.hullMat.color.setRGB(c[0],c[1],c[2])", 'applySkin')
# 5) tread track-marks
sub(r"new THREE\.MeshBasicMaterial\(\{color:0x1a1408,transparent:true,opacity:0,depthWrite:false\}\)",
    "new THREE.MeshBasicMaterial({map:trackMarkTex,transparent:true,opacity:0,depthWrite:false})", 'trackmarks')
# 6) tileMats gone
sub(r"const crates=\[\],tileMats=\[\],turrets=\[\]", "const crates=[],turrets=[]", 'tileMats-decl')
# 7) instanceProps+build -> battlefield build
sub(r"function instanceProps\(specs\).*?player\.add\(shieldM\);\n\}", build, 'build-inject', re.S)
# 8) setSky ground + sky dome; frame flash on dome horizon
sub(r"tileMats\.forEach\(m=>m\.color\.setHex\(P\[4\]\)\);",
    "groundMats.forEach(m=>m.color.setHex(P[4]));skyUni.hor.value.setHex(P[0]);skyUni.top.value.setHex(P[0]).multiplyScalar(.7);", 'setSky')
sub(r"scene\.background\.setHex\(S\.flash>0\?0xd98a7a:SKY\);",
    "skyUni.hor.value.setHex(S.flash>0?0xd98a7a:SKY);", 'frame-flash')
# 9) enemy tint hull only
sub(r"if\(d\.tint\)m\.traverse\(o=>\{if\(o\.isMesh\)\{o\.material=o\.material\.clone\(\);o\.material\.color\.setHex\(d\.tint\)\}\}\)",
    "if(d.tint&&m.hullMat)m.hullMat.color.setHex(d.tint)", 'enemy-tint')
# 10) barrels with hazard atlas + ribs
sub(r"function spawnBarrels\(\)\{.*?barrels\.push\(\{m:g,x,z\}\)\}\}", """function spawnBarrels(){for(const b of barrels)scene.remove(b.m);barrels.length=0;for(const q of mortars)scene.remove(q.m);mortars.length=0;
 for(let i=0;i<6;i++){let x,z,t=0;do{x=(Math.random()*2-1)*(H-4);z=(Math.random()*2-1)*(H-4);t++}while((Math.hypot(x,z)<7||obst.some(o=>Math.hypot(o.x-x,o.z-z)<3.5)||barrels.some(o=>Math.hypot(o.x-x,o.z-z)<4))&&t<40);
  const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(.85,.85,1.5,16),new THREE.MeshStandardMaterial({map:hazardTex,roughness:.55,metalness:.35}));c.position.y=.75;c.castShadow=true;g.add(c);
  for(const ry of[.28,.75,1.22]){const rib=new THREE.Mesh(new THREE.TorusGeometry(.86,.05,7,20),MAT.dark);rib.rotation.x=Math.PI/2;rib.position.y=ry;g.add(rib)}
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,.08,16),MAT.steel);lid.position.y=1.53;g.add(lid);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.14,10),MAT.dark);cap.position.set(.4,1.6,.2);g.add(cap);
  g.position.set(x,0,z);scene.add(g);barrels.push({m:g,x,z})}}""", 'barrels', re.S)
# 11) crates wood atlas + frame
sub(r"function spawnCrates\(n\)\{.*?crates\.push\(\{m:g,x,z,hp:30\}\)\}\}", """function spawnCrates(n){for(let k=0;k<n&&crates.length<10;k++){let x,z,t=0;do{x=(Math.random()*2-1)*(H-3);z=(Math.random()*2-1)*(H-3);t++}while((Math.hypot(x-player.position.x,z-player.position.z)<6||obst.some(o=>Math.hypot(o.x-x,o.z-z)<3))&&t<40);
 const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(1.7,1.4,1.7),new THREE.MeshStandardMaterial({map:woodTex,roughness:.9}));b.position.y=.7;b.castShadow=true;g.add(b);
 const frameM=new THREE.MeshStandardMaterial({color:0x5b3a14,roughness:.9});
 for(const [fx,fz] of [[-.82,-.82],[.82,-.82],[-.82,.82],[.82,.82]]){const post=new THREE.Mesh(new THREE.BoxGeometry(.16,1.46,.16),frameM);post.position.set(fx,.7,fz);g.add(post)}
 for(const fy of[.08,1.32]){const band=new THREE.Mesh(new THREE.BoxGeometry(1.78,.16,1.78),frameM);band.position.y=fy;g.add(band)}
 g.rotation.y=Math.random()*3;g.position.set(x,0,z);scene.add(g);crates.push({m:g,x,z,hp:30})}}""", 'crates', re.S)
# 12) deployable turret twin barrels
sub(r"function placeTurret\(\)\{.*?puff\(g\.position,10,0x22d3ee,6\)\}", """function placeTurret(){if(S.state!='play'||S.turT>0)return;S.turT=25;sfx('up');const g=new THREE.Group();
 const base=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.3,.7,14),new THREE.MeshStandardMaterial({color:0x155e6b,roughness:.5,metalness:.5}));base.position.y=.35;base.castShadow=true;g.add(base);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.08,.07,7,20),MAT.dark);ring.rotation.x=Math.PI/2;ring.position.y=.72;g.add(ring);
 const gp=new THREE.Group();gp.position.y=.72;g.add(gp);
 const head=new THREE.Mesh(new THREE.BoxGeometry(.95,.62,1.15),new THREE.MeshStandardMaterial({color:0x0e7490,roughness:.45,metalness:.5}));head.position.y=.32;head.castShadow=true;gp.add(head);
 const eye=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8),new THREE.MeshBasicMaterial({color:0x7ae0ff}));eye.position.set(0,.48,.6);gp.add(eye);
 for(const sx of[-.26,.26]){const gn=new THREE.Mesh(new THREE.CylinderGeometry(.09,.11,1.9,10),new THREE.MeshStandardMaterial({color:0x22d3ee,emissive:0x0a5a6a,emissiveIntensity:.7,roughness:.4,metalness:.6}));
  gn.rotation.x=Math.PI/2;gn.position.set(sx,.36,1.25);gp.add(gn)}
 g.position.set(Math.max(-H+2,Math.min(H-2,player.position.x+Math.sin(aim)*4)),0,Math.max(-H+2,Math.min(H-2,player.position.z+Math.cos(aim)*4)));scene.add(g);turrets.push({m:g,gp,x:g.position.x,z:g.position.z,life:15,cd:0});puff(g.position,10,0x22d3ee,6)}""", 'turret', re.S)
# 13) spiky mine
sub(r"function plantMine\(\)\{.*?MN\.push\(\{m:g,t,l:30,a:0\}\)\}", """function plantMine(){if(S.state!='play'||S.mnT>0||MN.length>=3)return;S.mnT=5;sfx('up');const g=new THREE.Group();
 const b=new THREE.Mesh(new THREE.CylinderGeometry(.7,.85,.3,14),new THREE.MeshStandardMaterial({color:0x3a3f35,roughness:.6,metalness:.5}));b.castShadow=true;g.add(b);
 for(let k=0;k<7;k++){const a=k/7*Math.PI*2;const spike=new THREE.Mesh(new THREE.ConeGeometry(.09,.42,7),MAT.steel);
  spike.position.set(Math.cos(a)*.48,.3,Math.sin(a)*.48);spike.rotation.z=Math.cos(a)*-.6;spike.rotation.x=Math.sin(a)*.6;g.add(spike)}
 const t=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),new THREE.MeshBasicMaterial({color:0xff2200}));t.position.y=.32;g.add(t);
 g.position.set(player.position.x,.16,player.position.z);scene.add(g);MN.push({m:g,t,l:30,a:0})}""", 'mine', re.S)
# 14) packs with white cross
sub(r"function dropPack\(p,kind\)\{.*?packs\.push\(m\)\}", """function dropPack(p,kind){if(!kind){const r=Math.random();kind=r<.5?'hp':r<.68?'rp':r<.8?'sh':r<.92?'ro':'fz'}
 const col={ro:[0xf97316,0x7a2a00],hp:[0x22c55e,0x0a5a20],rp:[0xfacc15,0x7a5a00],sh:[0x3b82f6,0x0a2a7a],fz:[0x22d3ee,0x075a6a]}[kind];
 const m=new THREE.Group();const core=new THREE.Mesh(new THREE.BoxGeometry(.9,.9,.9),new THREE.MeshStandardMaterial({color:col[0],emissive:col[1],emissiveIntensity:.85,roughness:.4}));core.castShadow=true;m.add(core);
 const crossM=new THREE.MeshBasicMaterial({color:0xffffff});
 const c1=new THREE.Mesh(new THREE.BoxGeometry(.62,.2,.94),crossM);m.add(c1);
 const c2=new THREE.Mesh(new THREE.BoxGeometry(.2,.62,.94),crossM);m.add(c2);
 const halo=new THREE.Mesh(new THREE.TorusGeometry(.85,.045,7,22),new THREE.MeshBasicMaterial({color:col[0],transparent:true,opacity:.8}));
 halo.rotation.x=Math.PI/2;halo.position.y=-.62;m.add(halo);
 m.userData.kind=kind;m.position.set(p.x,.85,p.z);scene.add(m);packs.push(m)}""", 'packs', re.S)
# 15) shell tracer
sub(r"const m=new THREE\.Mesh\(sg,enemy\?esm:sm\);m\.position\.copy\(from\);",
    "const m=new THREE.Mesh(sg,enemy?esm:sm);m.scale.set(.85,.85,2.6);m.rotation.y=Math.atan2(dir.x,dir.z);m.position.copy(from);", 'shell-tracer')
sub(r"rb\.m\.scale\.setScalar\(1\.9\)", "rb.m.scale.set(1.8,1.8,4.4)", 'rocket-scale')
# 16) player recoil + muzzle flash
sub(r"sfx\('shoot'\);puff\(player\.position\.clone\(\)\.addScaledVector\(dir,2\.2\),3,0xffe080,3\)",
    "sfx('shoot');player.recoil=1;muzzle(player.position.clone().addScaledVector(dir,3.2),dir);puff(player.position.clone().addScaledVector(dir,2.2),3,0xffe080,3)", 'player-fire-fx')
# 17) enemy recoil + muzzle flash
sub(r"shell\(m\.position\.clone\(\)\.addScaledVector\(dr,2\),dr,17,e\.d\.dm\*DD\[diff\],true\)",
    "shell(m.position.clone().addScaledVector(dr,2),dr,17,e.d.dm*DD[diff],true);if(m.gun)m.recoil=1;muzzle(m.position.clone().addScaledVector(dr,2.7),dr)", 'enemy-fire-fx')
# 18) animation hooks: flashes + player wheels/recoil
sub(r"S\.fireT-=dt;", "updFlashes(dt);S.fireT-=dt;", 'upd-flashes')
sub(r"player\.rotation\.y=heading;",
    """player.rotation.y=heading;
 if(player.wheels)for(const wh of player.wheels)wh.rotation.x+=il*S.spd*dt*2.4;
 if(player.gun){player.recoil=Math.max(0,(player.recoil||0)-dt*7);player.gun.position.z=player.gunZ-player.recoil*.24}
 if(player.crew)player.crew.position.y=.82+Math.sin(S.t*2.2)*.02;
 if(player.antTip)player.antTip.material.color.setHex(Math.sin(S.t*4)>0?0xff5040:0x701510);""", 'player-anim')
sub(r"m\.rotation\.y=e\.yaw;e\.ph\+=dt;",
    """m.rotation.y=e.yaw;e.ph+=dt;
  if(m.wheels)for(const wh of m.wheels)wh.rotation.x+=mv*e.d.sp*dt*2.4;
  if(m.gun){m.recoil=Math.max(0,(m.recoil||0)-dt*7);m.gun.position.z=m.gunZ-m.recoil*.24}
  if(m.blink)m.blink.material.color.setHex(Math.sin(e.ph*9)>0?0xff3020:0x5a0d08);
  if(m.antTip)m.antTip.material.color.setHex(Math.sin(e.ph*4)>0?0xff5040:0x701510);""", 'enemy-anim')
# 19) boot immediately (procedural, no loading) + extra test hooks
sub(r"window\.G=\{",
    "build();applyQuality(0);$('bar').firstChild.style.width='100%';$('go').disabled=false;$('go').textContent='ابدأ المعركة';\nwindow.G={spawn(ty){addEnemy(ty);return enemies.length},joy(x,z){mx=x;mz=z},place(i,x,z,yaw){const e=enemies[i];if(e){e.m.position.x=x;e.m.position.z=z;if(yaw!==undefined)e.yaw=yaw}return enemies.length},ppos(x,z,h){player.position.x=x;player.position.z=z;if(h!==undefined)heading=h},draws(){return renderer.info.render.calls},",
    'boot-hooks')

(root/'index.html').write_text(s)
print('size', len(s))
for bad in ['skClone','GLTF','tileMats','cdn.jsdelivr','raw.githubusercontent','models/index','importmap','M.tile','M[k]']:
    print(bad, s.count(bad))
