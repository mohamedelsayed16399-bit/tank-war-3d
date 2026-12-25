/* ===== ترقية بصرية إجرائية أوفلاين (2026-12-25): دبابات بأطلس مرسوم + أرض معركة، بلا CDN/GLB ===== */
window.LS=window.LS||{_m:{},getItem:function(k){try{return localStorage.getItem(k)}catch(e){return k in this._m?this._m[k]:null}},setItem:function(k,v){try{localStorage.setItem(k,v)}catch(e){this._m[k]=String(v)}},get length(){try{return localStorage.length}catch(e){return Object.keys(this._m).length}},key:function(i){try{return localStorage.key(i)}catch(e){return Object.keys(this._m)[i]||null}}};
function cnv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
let _seed=7;function rnd(){_seed=(_seed*16807)%2147483647;return(_seed-1)/2147483646}
/* أطلس تمويه فاتح: يُضرب في لون الهيكل (جلد اللاعب/تلوين العدو) فيظهر التمويه بأي لون */
const camoTex=cnv(512,512,(g,w,h)=>{g.fillStyle='#e9ebdb';g.fillRect(0,0,w,h);
 const cols=['#c3c9ab','#a7b08c','#8b9574','#767f60','#d8dbc4'];
 for(let i=0;i<90;i++){g.fillStyle=cols[i%cols.length];g.beginPath();const x=rnd()*w,y=rnd()*h,r=26+rnd()*72;
  for(let k=0;k<7;k++){const a=k/7*6.283,rr=r*(.55+rnd()*.6);const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*.62;k?g.lineTo(px,py):g.moveTo(px,py)}g.closePath();g.fill()}
 g.strokeStyle='rgba(40,44,30,.35)';g.lineWidth=2;
 for(let i=0;i<5;i++){g.beginPath();g.moveTo(0,i*128+64);g.lineTo(w,i*128+64);g.stroke();g.beginPath();g.moveTo(i*128+64,0);g.lineTo(i*128+64,h);g.stroke()}
 g.fillStyle='rgba(30,32,22,.55)';
 for(let x=32;x<w;x+=64)for(let y=32;y<h;y+=64){g.beginPath();g.arc(x,y,3.4,0,7);g.fill()}
 for(let i=0;i<260;i++){g.fillStyle=`rgba(${50+rnd()*40|0},${48+rnd()*34|0},30,${.08+rnd()*.16})`;g.fillRect(rnd()*w,rnd()*h,2+rnd()*16,1+rnd()*3)}
 for(let i=0;i<40;i++){g.strokeStyle=`rgba(255,255,240,${.10+rnd()*.14})`;g.lineWidth=1;const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+18-rnd()*36,y+6-rnd()*12);g.stroke()}});
camoTex.wrapS=camoTex.wrapT=THREE.RepeatWrapping;
const treadTex=cnv(128,128,(g,w,h)=>{g.fillStyle='#2b2b2e';g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=16){g.fillStyle='#3d3d42';g.fillRect(0,y,w,10);g.fillStyle='#17171a';g.fillRect(0,y+10,w,6);
  g.fillStyle='#55555e';g.fillRect(8,y+2,26,6);g.fillRect(50,y+2,28,6);g.fillRect(94,y+2,26,6);
  g.fillStyle='rgba(120,96,60,.35)';for(let i=0;i<7;i++)g.fillRect(rnd()*w,y+rnd()*12,3,2)}});
treadTex.wrapS=treadTex.wrapT=THREE.RepeatWrapping;treadTex.repeat.set(1,7);
const trackMarkTex=cnv(64,128,(g,w,h)=>{g.clearRect(0,0,w,h);
 for(let y=0;y<h;y+=16){g.fillStyle='rgba(38,30,18,.85)';g.fillRect(4,y,w-8,9);g.fillStyle='rgba(20,16,10,.9)';g.fillRect(10,y+2,12,5);g.fillRect(42,y+2,12,5)}});
trackMarkTex.wrapS=trackMarkTex.wrapT=THREE.RepeatWrapping;
function groundTexture(base,patches,n){return cnv(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let i=0;i<n;i++){g.fillStyle=patches[i%patches.length];g.globalAlpha=.16+rnd()*.3;g.beginPath();
  g.ellipse(rnd()*w,rnd()*h,14+rnd()*70,10+rnd()*44,rnd()*3,0,7);g.fill()}
 g.globalAlpha=1;for(let i=0;i<5200;i++){g.fillStyle=`rgba(${30+rnd()*90|0},${44+rnd()*80|0},${18+rnd()*40|0},${.25+rnd()*.5})`;
  g.fillRect(rnd()*w,rnd()*h,1.6,2.6+rnd()*3)}
 for(let i=0;i<380;i++){g.fillStyle=`rgba(150,138,110,${.3+rnd()*.5})`;g.beginPath();g.arc(rnd()*w,rnd()*h,1+rnd()*2.6,0,7);g.fill()}})}
const grassTex=groundTexture('#5d7a38',['#6d8a40','#4c662c','#7d9450','#8a7a48','#425c26'],130);
grassTex.wrapS=grassTex.wrapT=THREE.RepeatWrapping;grassTex.repeat.set(20,20);
const arenaTex=groundTexture('#6b7a3e',['#7a8446','#5c6c34','#93855a','#6e5f3c','#4e602c'],150);
arenaTex.wrapS=arenaTex.wrapT=THREE.RepeatWrapping;arenaTex.repeat.set(9,9);
const roadTex=cnv(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);
 const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(122,102,70,0)');gr.addColorStop(.14,'rgba(122,102,70,.92)');
 gr.addColorStop(.86,'rgba(122,102,70,.92)');gr.addColorStop(1,'rgba(122,102,70,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(const x of[52,178]){g.fillStyle='rgba(84,70,48,.5)';g.fillRect(x,0,26,h);
  for(let y=0;y<h;y+=14){g.fillStyle='rgba(58,48,34,.5)';g.fillRect(x+2,y,22,7)}}
 for(let i=0;i<900;i++){g.fillStyle=`rgba(${90+rnd()*70|0},${74+rnd()*54|0},44,${.3+rnd()*.5})`;g.fillRect(20+rnd()*(w-40),rnd()*h,2,2)}});
roadTex.wrapS=roadTex.wrapT=THREE.RepeatWrapping;roadTex.repeat.set(1,7);
const craterTex=cnv(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);
 const gr=g.createRadialGradient(128,128,8,128,128,126);gr.addColorStop(0,'rgba(26,20,14,.95)');
 gr.addColorStop(.45,'rgba(52,42,28,.88)');gr.addColorStop(.72,'rgba(92,76,50,.55)');gr.addColorStop(1,'rgba(92,76,50,0)');
 g.fillStyle=gr;g.beginPath();g.arc(128,128,126,0,7);g.fill();
 for(let i=0;i<130;i++){const a=rnd()*6.28,r=66+rnd()*56;g.fillStyle=`rgba(70,58,40,${.4+rnd()*.5})`;
  g.beginPath();g.arc(128+Math.cos(a)*r,128+Math.sin(a)*r,1.5+rnd()*4,0,7);g.fill()}});
const leafTex=cnv(256,256,(g,w,h)=>{g.fillStyle='#3c6428';g.fillRect(0,0,w,h);
 for(let i=0;i<2600;i++){g.fillStyle=`rgba(${40+rnd()*70|0},${96+rnd()*80|0},${26+rnd()*40|0},.85)`;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,3+rnd()*5,2+rnd()*3,rnd()*3,0,7);g.fill()}});
leafTex.wrapS=leafTex.wrapT=THREE.RepeatWrapping;
const barkTex=cnv(128,256,(g,w,h)=>{g.fillStyle='#5a4230';g.fillRect(0,0,w,h);
 for(let i=0;i<70;i++){g.fillStyle=`rgba(${40+rnd()*50|0},${28+rnd()*36|0},18,.8)`;g.fillRect(rnd()*w,0,2+rnd()*5,h)}});
barkTex.wrapS=barkTex.wrapT=THREE.RepeatWrapping;
const rockTex=cnv(256,256,(g,w,h)=>{g.fillStyle='#8d9299';g.fillRect(0,0,w,h);
 for(let i=0;i<120;i++){g.fillStyle=`rgba(${100+rnd()*70|0},${104+rnd()*66|0},${108+rnd()*60|0},.5)`;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,8+rnd()*36,6+rnd()*24,rnd()*3,0,7);g.fill()}
 g.strokeStyle='rgba(52,56,60,.55)';for(let i=0;i<26;i++){g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);
  for(let k=0;k<4;k++){x+=24-rnd()*48;y+=24-rnd()*48;g.lineTo(x,y)}g.stroke()}});
rockTex.wrapS=rockTex.wrapT=THREE.RepeatWrapping;
const brickTex=cnv(256,256,(g,w,h)=>{g.fillStyle='#9a8d7c';g.fillRect(0,0,w,h);
 for(let y=0,row=0;y<h;y+=32,row++)for(let x=-32;x<w;x+=64){const bx=x+(row%2?32:0);
  g.fillStyle=`rgb(${140+rnd()*36|0},${86+rnd()*26|0},${62+rnd()*20|0})`;g.fillRect(bx+3,y+3,58,26);
  g.fillStyle='rgba(60,40,28,.35)';g.fillRect(bx+3,y+24,58,5)}});
brickTex.wrapS=brickTex.wrapT=THREE.RepeatWrapping;
const woodTex=cnv(256,256,(g,w,h)=>{g.fillStyle='#96682e';g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=52){g.fillStyle=`rgba(${120+rnd()*50|0},${78+rnd()*34|0},34,.75)`;g.fillRect(0,y,w,48);
  g.fillStyle='rgba(52,34,14,.9)';g.fillRect(0,y+48,w,4);
  for(let i=0;i<22;i++){g.strokeStyle=`rgba(84,54,22,${.25+rnd()*.4})`;g.beginPath();const yy=y+rnd()*46;
   g.moveTo(0,yy);g.bezierCurveTo(w*.3,yy+4-rnd()*8,w*.7,yy+4-rnd()*8,w,yy);g.stroke()}}
 g.fillStyle='rgba(255,240,200,.85)';g.font='900 44px system-ui';g.textAlign='center';g.fillText('★ ذخيرة',128,140)});
const hazardTex=cnv(256,256,(g,w,h)=>{g.fillStyle='#c22e22';g.fillRect(0,0,w,h);
 g.fillStyle='#f2c018';g.fillRect(0,96,w,64);g.fillStyle='#1c1c1c';
 for(let x=-40;x<w+40;x+=44){g.beginPath();g.moveTo(x,160);g.lineTo(x+22,96);g.lineTo(x+44,96);g.lineTo(x+22,160);g.fill()}
 g.fillStyle='#fff';g.font='900 40px system-ui';g.textAlign='center';g.fillText('وقود',128,66);
 for(let i=0;i<160;i++){g.fillStyle=`rgba(40,26,18,${.15+rnd()*.3})`;g.fillRect(rnd()*w,rnd()*h,3,2)}});
hazardTex.wrapS=THREE.RepeatWrapping;
function decalTex(txt,col){return cnv(128,128,(g)=>{g.clearRect(0,0,128,128);
 g.fillStyle=col;g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?20:46;
  const x=64+Math.cos(a)*r,y=52+Math.sin(a)*r;k?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.fill();
 g.font='900 34px system-ui';g.textAlign='center';g.fillText(txt,64,122)})}
const GEO={};
function geo(k,make){return GEO[k]||(GEO[k]=make())}
function box(w,h,d){return geo(`b${w},${h},${d}`,()=>new THREE.BoxGeometry(w,h,d))}
function cyl(rt,rb,h,s=12){return geo(`c${rt},${rb},${h},${s}`,()=>new THREE.CylinderGeometry(rt,rb,h,s))}
function sph(r,s=12){return geo(`s${r},${s}`,()=>new THREE.SphereGeometry(r,s,Math.max(6,s-3)))}
function mesh(g,m,x=0,y=0,z=0,shadow=true){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);
 o.castShadow=shadow;o.receiveShadow=true;return o}
const MAT={
 dark:new THREE.MeshStandardMaterial({color:0x2e2e33,roughness:.92,metalness:.25}),
 steel:new THREE.MeshStandardMaterial({color:0x6b7076,roughness:.45,metalness:.75}),
 gun:new THREE.MeshStandardMaterial({color:0x3a3f3a,roughness:.5,metalness:.7}),
 rubber:new THREE.MeshStandardMaterial({map:treadTex,roughness:.98}),
 skin:new THREE.MeshStandardMaterial({color:0xc98d5f,roughness:.75}),
 uniform:new THREE.MeshStandardMaterial({color:0x4d5c33,roughness:.95}),
 helmet:new THREE.MeshStandardMaterial({color:0x3e4c2a,roughness:.85}),
 lens:new THREE.MeshStandardMaterial({color:0xffe9a8,emissive:0xffc860,emissiveIntensity:1.6}),
 red:new THREE.MeshStandardMaterial({color:0xb02a20,roughness:.6,metalness:.3}),
};
const wheelTex=cnv(128,128,(g)=>{g.fillStyle='#26262a';g.fillRect(0,0,128,128);
 g.fillStyle='#3a3f3a';g.beginPath();g.arc(64,64,58,0,7);g.fill();
 g.fillStyle='#59604f';g.beginPath();g.arc(64,64,40,0,7);g.fill();
 g.fillStyle='#2c2f2c';g.beginPath();g.arc(64,64,17,0,7);g.fill();
 g.fillStyle='#9aa294';for(let k=0;k<6;k++){const a=k/6*6.28;g.beginPath();
  g.arc(64+Math.cos(a)*28,64+Math.sin(a)*28,5.5,0,7);g.fill()}});
const wheelMats=[MAT.dark,new THREE.MeshStandardMaterial({map:wheelTex,roughness:.8,metalness:.3}),
 new THREE.MeshStandardMaterial({map:wheelTex,roughness:.8,metalness:.3})];
function hullMat(tint){return new THREE.MeshStandardMaterial({map:camoTex,color:tint,roughness:.72,metalness:.28})}
/* ===== بناء الدبابة: جنزير/عجلات/هيكل/برج/مدفع/طاقم — الأمام +Z ===== */
const TANK_STYLE={
 me:{tint:0xffffff,gun:2.35,crew:1,num:'١',star:'#f5eeda'},
 t2:{tint:0x9a5a44,gun:2.2,crew:0,num:'٧',star:'#ffd9c9'},
 t3:{tint:0xa89468,gun:2.7,crew:1,num:'٣',star:'#fff3d0',heavy:1},
 t4:{tint:0x6e3436,gun:2.9,crew:1,num:'٩٩',star:'#ffb0a0',heavy:1,boss:1},
 sc:{tint:0x5a7ab0,gun:1.9,crew:0,num:'٥',star:'#d6e6ff',light:1},
 kz:{tint:0xc04030,gun:1.2,crew:0,num:'!',star:'#ffe0d0',bomb:1},
 mt:{tint:0x8a62b8,gun:.9,crew:0,num:'هـ',star:'#ecd9ff',mortar:1},
 ar:{tint:0xc0a050,gun:2.5,crew:1,num:'درع',star:'#fff0c0',heavy:1,cage:1},
};
function makeCrew(hm){const g=new THREE.Group();
 const torso=mesh(sph(.3,12),MAT.uniform,0,.16,0);torso.scale.set(1,1.25,.78);g.add(torso);
 const vest=mesh(box(.46,.42,.16),MAT.helmet,0,.2,.17);g.add(vest);
 const head=mesh(sph(.205,14),MAT.skin,0,.68,0);g.add(head);
 const helm=mesh(geo('helm',()=>new THREE.SphereGeometry(.24,14,8,0,Math.PI*2,0,Math.PI*.55)),MAT.helmet,0,.72,0);
 helm.scale.set(1,.82,1.08);g.add(helm);
 const gog=mesh(box(.34,.09,.06),MAT.dark,0,.7,.19,false);g.add(gog);
 const mic=mesh(cyl(.016,.016,.3,5),MAT.dark,.2,.58,.14,false);mic.rotation.z=.7;mic.rotation.x=.5;g.add(mic);
 for(const s of[-1,1]){const arm=mesh(cyl(.085,.075,.52,8),MAT.uniform,s*.36,.22,.1);
  arm.rotation.z=s*.85;arm.rotation.x=-.5;g.add(arm);
  const hand=mesh(sph(.085,8),MAT.skin,s*.55,.02,.26);g.add(hand)}
 return g}
function makeTank(kind,len){
 const st=TANK_STYLE[kind]||TANK_STYLE.t2;
 const hm=hullMat(st.tint);
 const w=new THREE.Group(),i=new THREE.Group();w.add(i);w.inner=i;
 const wheels=[];
 /* الجنزير والعجلات */
 for(const s of[-1,1]){
  const band=mesh(box(.62,.8,3.3),MAT.rubber,s*.95,.48,0);i.add(band);
  for(const e of[-1,1]){const cap=mesh(geo('tcap',()=>{const g=new THREE.CylinderGeometry(.42,.42,.62,14);g.rotateZ(Math.PI/2);return g}),
    MAT.rubber,s*.95,.48,e*1.62);i.add(cap)}
  const nW=st.light?4:5;
  for(let k=0;k<nW;k++){const z=-1.28+k*(2.56/(nW-1));
   const wh=mesh(geo('wheel',()=>{const g=new THREE.CylinderGeometry(.335,.335,.2,16);g.rotateZ(Math.PI/2);return g}),
     wheelMats,s*1.22,.4,z);i.add(wh);wheels.push(wh)}
  for(const e of[-1,1]){const sp=mesh(geo('sprock',()=>{const g=new THREE.CylinderGeometry(.3,.3,.18,9);g.rotateZ(Math.PI/2);return g}),
    MAT.steel,s*1.22,.62,e*1.6);i.add(sp);wheels.push(sp)}
  if(!st.light){const skirt=mesh(box(.09,.58,3.55),hm,s*1.31,.98,0);skirt.userData.hull=1;i.add(skirt);
   for(let k=0;k<4;k++){const link=mesh(box(.06,.3,.42),MAT.dark,s*1.37,1.02,-1.2+k*.8,false);i.add(link)}}
  const fender=mesh(box(.72,.07,3.7),hm,s*.98,1.3,0);fender.userData.hull=1;i.add(fender);
  const stow=mesh(box(.56,.3,.9),hm,s*.98,1.48,-1.15);stow.userData.hull=1;i.add(stow);
  const can=mesh(box(.34,.46,.15),s<0?MAT.red:MAT.helmet,s*.98,1.55,-1.78);i.add(can);
  const exh=mesh(cyl(.09,.11,.85,9),MAT.dark,s*.72,1.18,-1.95);exh.rotation.x=Math.PI/2.25;i.add(exh);
 }
 /* الهيكل */
 const hull=mesh(box(1.72,.66,3.15),hm,0,.98,0);hull.userData.hull=1;i.add(hull);
 const deck=mesh(box(1.86,.34,2.95),hm,0,1.42,-.05);deck.userData.hull=1;i.add(deck);
 const glacis=mesh(box(1.72,.16,1.25),hm,0,1.16,1.62);glacis.rotation.x=-.62;glacis.userData.hull=1;i.add(glacis);
 const nose=mesh(box(1.6,.5,.34),hm,0,.72,1.72);nose.rotation.x=.35;nose.userData.hull=1;i.add(nose);
 const rear=mesh(box(1.7,.7,.16),hm,0,1.02,-1.66);rear.rotation.x=.28;rear.userData.hull=1;i.add(rear);
 const grille=mesh(box(1.2,.06,.8),MAT.dark,0,1.62,-1.25,false);i.add(grille);
 for(const s of[-1,1]){
  const lamp=mesh(sph(.115,10),MAT.lens,s*.64,1.34,1.86,false);i.add(lamp);
  const guard=mesh(box(.3,.3,.06),MAT.dark,s*.64,1.34,1.8,false);i.add(guard);
  const hook=mesh(geo('hook',()=>new THREE.TorusGeometry(.11,.035,6,10)),MAT.steel,s*.55,.55,1.92,false);i.add(hook);
  const decal=mesh(geo('decal',()=>new THREE.PlaneGeometry(.85,.85)),
    new THREE.MeshBasicMaterial({map:decalTex(st.num,st.star),transparent:true}),s*1.37,.98,.55,false);
  decal.rotation.y=s*Math.PI/2;i.add(decal);
 }
 if(st.boss){const blade=mesh(box(3.1,.95,.16),MAT.steel,0,.55,2.25);blade.rotation.x=-.32;i.add(blade);
  for(const s of[-1,1]){const armB=mesh(box(.16,.16,1.1),MAT.dark,s*1.05,.75,1.85);armB.rotation.x=.3;i.add(armB)}}
 if(st.bomb){for(const s of[-1,1]){const drum=mesh(cyl(.34,.34,1.05,12),
   new THREE.MeshStandardMaterial({map:hazardTex,roughness:.6}),s*.55,1.95,-1.05);drum.rotation.z=Math.PI/2;i.add(drum)}
  const blink=mesh(sph(.13,10),new THREE.MeshBasicMaterial({color:0xff3020}),0,2.5,-1.05,false);i.add(blink);w.blink=blink;
  const pole=mesh(cyl(.03,.03,.6,6),MAT.dark,0,2.2,-1.05,false);i.add(pole)}
 /* البرج */
 const piv=new THREE.Group();piv.position.set(0,1.58,-.18);i.add(piv);w.piv=piv;
 const tur=mesh(cyl(.8,.98,.64,10),hm,0,.32,0);tur.scale.set(1,1,1.28);tur.userData.hull=1;piv.add(tur);
 const roof=mesh(cyl(.78,.84,.12,10),hm,0,.68,0);roof.scale.set(1,1,1.28);roof.userData.hull=1;piv.add(roof);
 for(const s of[-1,1]){const cheek=mesh(box(.34,.52,.85),hm,s*.72,.3,.55);cheek.rotation.y=-s*.38;cheek.userData.hull=1;piv.add(cheek);
  const tdec=mesh(geo('decal',()=>new THREE.PlaneGeometry(.85,.85)),
    new THREE.MeshBasicMaterial({map:decalTex(st.num,st.star),transparent:true}),s*.94,.34,-.25,false);
  tdec.rotation.y=s*Math.PI/2;tdec.scale.setScalar(.72);piv.add(tdec);
  for(let k=0;k<3;k++){const sm=mesh(cyl(.075,.085,.42,8),MAT.dark,s*.86,.42+k*.02,.78-k*.17,false);
   sm.rotation.x=-.95;sm.rotation.z=s*.25;piv.add(sm)}}
 const basket=mesh(box(1.35,.52,.5),MAT.dark,0,.3,-1.22);piv.add(basket);
 const basketTop=mesh(box(1.4,.07,.55),hm,0,.58,-1.22);basketTop.userData.hull=1;piv.add(basketTop);
 const cupola=mesh(cyl(.36,.4,.24,12),hm,-.34,.8,-.28);cupola.userData.hull=1;piv.add(cupola);
 if(st.crew){const crew=makeCrew(hm);crew.position.set(-.34,.82,-.28);piv.add(crew);w.crew=crew;
  const hatch=mesh(cyl(.34,.34,.06,12),hm,-.72,1.06,-.28);hatch.rotation.z=1.15;hatch.userData.hull=1;piv.add(hatch)}
 else{const hatch=mesh(cyl(.34,.34,.07,12),hm,-.34,.94,-.28);hatch.userData.hull=1;piv.add(hatch)}
 const lhatch=mesh(cyl(.3,.3,.07,12),hm,.38,.76,.05);lhatch.userData.hull=1;piv.add(lhatch);
 const sight=mesh(box(.24,.2,.34),MAT.dark,.3,.82,.55,false);piv.add(sight);
 const sightLens=mesh(box(.16,.12,.03),new THREE.MeshBasicMaterial({color:0x7ae0ff}),.3,.82,.73,false);piv.add(sightLens);
 const search=mesh(box(.34,.3,.3),MAT.dark,-.62,.78,.42);piv.add(search);
 const searchLens=mesh(sph(.12,10),MAT.lens,-.62,.78,.58,false);piv.add(searchLens);
 const ant=mesh(cyl(.014,.022,1.85,5),MAT.dark,.66,1.6,-.85,false);ant.rotation.z=-.09;ant.rotation.x=.06;piv.add(ant);
 const antTip=mesh(sph(.045,8),new THREE.MeshBasicMaterial({color:0xff5040}),.74,2.52,-.8,false);piv.add(antTip);w.antTip=antTip;
 if(st.cage){for(let k=0;k<7;k++){const bar=mesh(cyl(.035,.035,1.5,6),MAT.steel,-1.05,.95,-1.35+k*.45,false);
   bar.rotation.x=.12;piv.add(bar);const bar2=bar.clone();bar2.position.x=1.05;piv.add(bar2)}
  for(const s of[-1,1]){const rail=mesh(cyl(.035,.035,2.9,6),MAT.steel,s*1.05,1.68,0,false);
   rail.rotation.x=Math.PI/2;piv.add(rail)}}
 /* المدفع */
 const mantlet=mesh(box(.66,.54,.44),hm,0,.36,.98);mantlet.userData.hull=1;piv.add(mantlet);
 const gun=new THREE.Group();gun.position.set(0,.4,1.12);piv.add(gun);w.gun=gun;w.gunZ=1.12;w.recoil=0;
 if(st.mortar){const tube=mesh(cyl(.21,.26,1.25,12),MAT.gun,0,.32,.3);tube.rotation.x=-.85;gun.add(tube);
  const rim=mesh(cyl(.24,.24,.16,12),MAT.dark,0,.78,.72);rim.rotation.x=-.85;gun.add(rim)}
 else{const barrel=mesh(geo('barrel',()=>{const g=new THREE.CylinderGeometry(.085,.115,1,12);g.rotateX(Math.PI/2);return g}),
   MAT.gun,0,0,st.gun/2);barrel.scale.z=st.gun;gun.add(barrel);
  for(let k=0;k<3;k++){const sleeve=mesh(geo('sleeve',()=>{const g=new THREE.CylinderGeometry(.145,.145,.5,12);g.rotateX(Math.PI/2);return g}),
    hm,0,0,.55+k*.62);sleeve.userData.hull=1;gun.add(sleeve)}
  const brake=mesh(geo('brake',()=>{const g=new THREE.CylinderGeometry(.165,.165,.46,12);g.rotateX(Math.PI/2);return g}),
   MAT.dark,0,0,st.gun+.1);gun.add(brake);
  for(const dz of[-.14,.14]){const ring=mesh(geo('bring',()=>new THREE.TorusGeometry(.17,.035,6,14)),
    MAT.steel,0,0,st.gun+.1+dz,false);gun.add(ring)}
  const mg=mesh(geo('mg',()=>{const g=new THREE.CylinderGeometry(.042,.05,1.15,8);g.rotateX(Math.PI/2);return g}),
   MAT.dark,.3,.1,.55,false);gun.add(mg)}
 if(st.boss){const mg2=mesh(box(.14,.2,.85),MAT.dark,-.34,1.02,-.28);piv.add(mg2);
  const mg2b=mesh(geo('mg',()=>{const g=new THREE.CylinderGeometry(.042,.05,1.15,8);g.rotateX(Math.PI/2);return g}),
   MAT.dark,-.34,1.08,.25,false);piv.add(mg2b)}
 w.wheels=wheels;w.hullMat=hm;
 const sc=len/4;i.scale.setScalar(sc);
 return w}
function makeUfo(len){
 const w=new THREE.Group(),i=new THREE.Group();w.add(i);w.inner=i;
 const disc=mesh(cyl(.62,1,.34,20),new THREE.MeshStandardMaterial({color:0x8a93a8,roughness:.32,metalness:.85}),0,0,0);
 i.add(disc);
 const rim=mesh(geo('uforim',()=>new THREE.TorusGeometry(.98,.09,8,28)),
  new THREE.MeshStandardMaterial({color:0x5a6478,roughness:.4,metalness:.8}),0,-.05,0);
 rim.rotation.x=Math.PI/2;i.add(rim);
 const dome=mesh(geo('dome',()=>new THREE.SphereGeometry(.52,18,10,0,Math.PI*2,0,Math.PI/2)),
  new THREE.MeshStandardMaterial({color:0x63e6d8,emissive:0x1a8a7a,emissiveIntensity:.9,roughness:.15,metalness:.2,transparent:true,opacity:.92}),0,.14,0);
 i.add(dome);
 const pilot=mesh(sph(.2,10),new THREE.MeshStandardMaterial({color:0x9ae6a0,roughness:.6}),0,.3,0,false);
 pilot.scale.set(1,1.25,1);i.add(pilot);
 for(let k=0;k<10;k++){const a=k/10*Math.PI*2;
  const bulb=mesh(sph(.09,8),new THREE.MeshBasicMaterial({color:k%2?0xffd23e:0xff5a4a}),
   Math.cos(a)*.98,-.14,Math.sin(a)*.98,false);i.add(bulb)}
 const beam=mesh(geo('beam',()=>new THREE.ConeGeometry(.85,2.4,18,1,true)),
  new THREE.MeshBasicMaterial({color:0x8affea,transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false}),0,-1.45,0,false);
 i.add(beam);w.beam=beam;
 const ant=mesh(cyl(.02,.03,.7,6),MAT.steel,0,.85,0,false);i.add(ant);
 const tip=mesh(sph(.07,8),new THREE.MeshBasicMaterial({color:0xff4040}),0,1.22,0,false);i.add(tip);w.antTip=tip;
 i.scale.setScalar(len/2);
 return w}
function prop(k,len,rot=0){const w=makeUfo(len);w.inner.rotation.y=rot;return w}
function tank(k,len,face){const w=makeTank(k,len);w.inner.rotation.y=face||0;return w}
