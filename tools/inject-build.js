/* ===== أرض المعركة والدعائم والإضاءة ===== */
const groundMats=[];
const skyUni={top:{value:new THREE.Color(0x5f9fd8)},hor:{value:new THREE.Color(0xcfe4f2)}};
const skyDome=new THREE.Mesh(new THREE.SphereGeometry(130,20,12),
 new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyUni,
  vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top;uniform vec3 hor;varying vec3 vP;void main(){float t=clamp(normalize(vP).y*1.6+.12,0.,1.);gl_FragColor=vec4(mix(hor,top,pow(t,.75)),1.);}'}));
scene.add(skyDome);
const bounce=new THREE.DirectionalLight(0xffe0b8,.4);bounce.position.set(-18,14,-12);scene.add(bounce);
/* وميض فوهة */
const flashes=[];
for(let i2=0;i2<14;i2++){const f=new THREE.Mesh(geo('flash',()=>{const g=new THREE.ConeGeometry(.42,1.5,9);g.rotateX(Math.PI/2);return g}),
 new THREE.MeshBasicMaterial({color:0xffc040,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
 f.visible=false;scene.add(f);flashes.push({m:f,l:0})}
let flashI=0;
function muzzle(pos,dir){const f=flashes[flashI++%flashes.length];f.l=.07;f.m.visible=true;
 f.m.position.copy(pos).addScaledVector(dir,.7);f.m.position.y=1.85;
 f.m.rotation.y=Math.atan2(dir.x,dir.z);f.m.scale.setScalar(.85+Math.random()*.6);
 f.m.material.opacity=.95}
function updFlashes(dt){for(const f of flashes){if(f.l>0){f.l-=dt;f.m.material.opacity=Math.max(0,f.l/.07)*.95;
 if(f.l<=0)f.m.visible=false}}}
function build(){
 const gm=new THREE.MeshStandardMaterial({map:grassTex,roughness:1});groundMats.push(gm);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(170,170),gm);
 ground.rotation.x=-Math.PI/2;ground.position.y=-.03;ground.receiveShadow=true;scene.add(ground);
 const am=new THREE.MeshStandardMaterial({map:arenaTex,roughness:1});groundMats.push(am);
 const arena=new THREE.Mesh(new THREE.PlaneGeometry(H*2+10,H*2+10),am);
 arena.rotation.x=-Math.PI/2;arena.position.y=.01;arena.receiveShadow=true;scene.add(arena);
 const rm=new THREE.MeshStandardMaterial({map:roadTex,transparent:true,roughness:1,depthWrite:false});groundMats.push(rm);
 for(const rot of[0,Math.PI/2]){const road=new THREE.Mesh(new THREE.PlaneGeometry(7.5,H*2+8),rm);
  road.rotation.x=-Math.PI/2;road.rotation.z=rot;road.position.y=.035;road.receiveShadow=true;scene.add(road)}
 const cm=new THREE.MeshBasicMaterial({map:craterTex,transparent:true,depthWrite:false});
 for(let k=0;k<26;k++){const r=1.1+rnd()*1.7;const cr=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),cm);
  cr.rotation.x=-Math.PI/2;cr.rotation.z=rnd()*6.28;
  cr.position.set((rnd()*2-1)*(H+2),.045,(rnd()*2-1)*(H+2));scene.add(cr)}
 /* تجميع دعائم مكررة بمصفوفات */
 const trees=[],rocks=[],bushes=[];
 const spots=[[-9,-6],[8,-9],[-12,8],[10,7],[0,-14],[-3,5],[14,-2],[-15,-4],[4,13]];
 spots.forEach(([x,z],idx)=>{const isT=idx%3==0;
  if(isT)trees.push([x,z,1.05+rnd()*.3]);else rocks.push([x,z,1.5+rnd()*.7]);
  obst.push({x,z,r:isT?1.1:1.9})});
 for(let k=0;k<46;k++){const a=k/46*Math.PI*2,r=H+3.4;
  const x=Math.cos(a)*r,z=Math.sin(a)*r;
  if(k%2==0)trees.push([x,z,1.25+rnd()*.55]);else rocks.push([x,z,1.7+rnd()*.9])}
 for(let k=0;k<38;k++){const x=(rnd()*2-1)*(H+6),z=(rnd()*2-1)*(H+6);
  if(Math.hypot(x,z)<5)continue;bushes.push([x,z,.5+rnd()*.65])}
 const dummy=new THREE.Object3D();
 function instanced(g,m,list,fn,shadow=true){const im=new THREE.InstancedMesh(g,m,list.length);
  im.castShadow=shadow;im.receiveShadow=true;im.frustumCulled=false;
  list.forEach((it,idx)=>{fn(dummy,it,idx);dummy.updateMatrix();im.setMatrixAt(idx,dummy.matrix)});
  im.instanceMatrix.needsUpdate=true;scene.add(im);return im}
 const trunkM=new THREE.MeshStandardMaterial({map:barkTex,roughness:1});
 instanced(cyl(.17,.3,2.6,8),trunkM,trees,(d,[x,z,s])=>{d.position.set(x,1.3*s,z);
  d.rotation.set((rnd()-.5)*.09,rnd()*6.28,(rnd()-.5)*.09);d.scale.setScalar(s)});
 const leafM=new THREE.MeshStandardMaterial({map:leafTex,roughness:1});
 const canopies=[];
 trees.forEach(([x,z,s])=>{canopies.push([x,3.5*s,z,1.75*s]);
  canopies.push([x+.95*s,2.85*s,z+.4*s,1.15*s]);canopies.push([x-.9*s,2.95*s,z-.45*s,1.05*s])});
 instanced(sph(1,11),leafM,canopies,(d,[x,y,z,s])=>{d.position.set(x,y,z);
  d.rotation.set(0,rnd()*6.28,0);d.scale.set(s,s*.82,s)});
 instanced(sph(1,9),leafM,bushes,(d,[x,z,s])=>{d.position.set(x,s*.55,z);
  d.rotation.set(0,rnd()*6.28,0);d.scale.set(s*1.25,s*.75,s*1.25)});
 const rockM=new THREE.MeshStandardMaterial({map:rockTex,color:0x878e96,roughness:.95,flatShading:true});
 const rockParts=[];
 rocks.forEach(([x,z,s])=>{rockParts.push([x,.55*s,z,s]);
  rockParts.push([x+.95*s,.34*s,z+.5*s,s*.62]);rockParts.push([x-.85*s,.3*s,z-.55*s,s*.52])});
 instanced(geo('rock',()=>new THREE.DodecahedronGeometry(1,0)),rockM,rockParts,
  (d,[x,y,z,s])=>{d.position.set(x,y,z);d.rotation.set(rnd()*.7,rnd()*6.28,rnd()*.7);
   d.scale.set(s,s*.78,s)});
 /* أعشاب وحصى */
 const tufts=[];for(let k=0;k<240;k++)tufts.push([(rnd()*2-1)*(H+7),(rnd()*2-1)*(H+7),.32+rnd()*.5]);
 instanced(geo('tuft',()=>new THREE.ConeGeometry(.3,.85,6)),
  new THREE.MeshStandardMaterial({color:0x5c7c34,roughness:1}),tufts,
  (d,[x,z,s])=>{d.position.set(x,s*.4,z);d.rotation.set((rnd()-.5)*.35,rnd()*6.28,(rnd()-.5)*.35);
   d.scale.set(s,s,s)},false);
 const stones=[];for(let k=0;k<130;k++)stones.push([(rnd()*2-1)*(H+5),(rnd()*2-1)*(H+5),.1+rnd()*.24]);
 instanced(geo('rock',()=>new THREE.DodecahedronGeometry(1,0)),rockM,stones,
  (d,[x,z,s])=>{d.position.set(x,s*.5,z);d.rotation.set(rnd()*3,rnd()*3,rnd()*3);d.scale.setScalar(s)},false);
 /* حدود الساحة: أكياس رمل وحواجز حديدية */
 const bagM=new THREE.MeshStandardMaterial({color:0xa08a5e,roughness:1});
 const bags=[];
 for(let t=-H-1;t<=H+1;t+=1.05)for(const [x,z] of [[t,-H-1.4],[t,H+1.4],[-H-1.4,t],[H+1.4,t]])
  bags.push([x,z,Math.abs(x)>H?Math.PI/2:0]);
 instanced(geo('bag',()=>{const g=new THREE.SphereGeometry(.55,9,7);g.scale(1,.52,.72);return g}),bagM,bags,
  (d,[x,z,rot],idx)=>{d.position.set(x,.28+(idx%2)*.34,z);d.rotation.set(0,rot+(rnd()-.5)*.24,0);
   d.scale.setScalar(.95+rnd()*.2)});
 const hedgeM=new THREE.MeshStandardMaterial({color:0x4c5054,roughness:.55,metalness:.7});
 for(let k=0;k<16;k++){const a=k/16*Math.PI*2,r=H+2.6;
  const hg=new THREE.Group();hg.position.set(Math.cos(a)*r,0,Math.sin(a)*r);hg.rotation.y=rnd()*6.28;
  for(let b=0;b<3;b++){const beam=mesh(box(.17,2.5,.17),hedgeM,0,.75,0);
   beam.rotation.z=.72;beam.rotation.y=b*Math.PI*2/3;
   const holder=new THREE.Group();holder.rotation.y=b*Math.PI*2/3;holder.add(beam);hg.add(holder)}
  scene.add(hg)}
 /* أطلال جدران */
 const brickM=new THREE.MeshStandardMaterial({map:brickTex,roughness:1});
 [[-19,-17,.5],[18,-18,-.4],[-18,18,1.1],[19,16,.2],[0,-21,0]].forEach(([x,z,rot])=>{
  const ruin=new THREE.Group();ruin.position.set(x,0,z);ruin.rotation.y=rot;
  const wall=mesh(box(6.5,3.1,.55),brickM,0,1.55,0);ruin.add(wall);
  const wall2=mesh(box(3.6,1.9,.55),brickM,-3.1,.95,1.7);wall2.rotation.y=Math.PI/2.3;ruin.add(wall2);
  const hole=mesh(box(1.3,1.5,.6),new THREE.MeshStandardMaterial({color:0x2a241c,roughness:1}),1.2,1.7,0,false);
  ruin.add(hole);
  for(let k=0;k<6;k++){const rub=mesh(geo('rock',()=>new THREE.DodecahedronGeometry(1,0)),rockM,
   -2.6+rnd()*5.2,.22,1+rnd()*1.2);rub.scale.setScalar(.3+rnd()*.4);ruin.add(rub)}
  scene.add(ruin)});
 /* تلال بعيدة وغيوم */
 const hillM=new THREE.MeshStandardMaterial({color:0x6d8560,roughness:1});
 for(let k=0;k<14;k++){const a=k/14*Math.PI*2+rnd()*.3,r=66+rnd()*22;
  const hill=mesh(geo('hill',()=>new THREE.ConeGeometry(1,1,9)),hillM,Math.cos(a)*r,0,Math.sin(a)*r,false);
  hill.scale.set(17+rnd()*15,7+rnd()*7,15+rnd()*12);hill.receiveShadow=false;scene.add(hill)}
 const cloudM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:.88});
 for(let k=0;k<11;k++){const cl=new THREE.Group();
  cl.position.set((rnd()*2-1)*75,27+rnd()*11,(rnd()*2-1)*75);
  for(let b=0;b<4;b++){const puffC=mesh(sph(1,10),cloudM,b*2.1-3,rnd()*.8,rnd()*1.6,false);
   puffC.scale.set(2.6+rnd()*1.8,1.05+rnd()*.5,1.9+rnd());puffC.receiveShadow=false;cl.add(puffC)}
  scene.add(cl)}
 player=tank('me',4,FACE.me);applySkin();scene.add(player);
 shieldM=new THREE.Mesh(new THREE.SphereGeometry(2.6,16,12),
  new THREE.MeshBasicMaterial({color:0x60a5fa,transparent:true,opacity:.3}));
 shieldM.position.y=1;shieldM.visible=false;player.add(shieldM);
}
