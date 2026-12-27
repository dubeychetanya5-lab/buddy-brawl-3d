import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9ab2c2);
scene.fog = new THREE.Fog(0x9ab2c2, 12, 30);
const camera = new THREE.PerspectiveCamera(38, innerWidth/innerHeight, .1, 100);
camera.position.set(0,3.5,10.8);
camera.lookAt(0,1.3,0);
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;
document.querySelector('#game').prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xeaf6ff,0x566070,2.1));
const sun=new THREE.DirectionalLight(0xffe5c2,3.0);sun.position.set(-4,8,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const fill=new THREE.DirectionalLight(0x8bdcff,1.2);fill.position.set(4,4,-5);scene.add(fill);

const mat=(color,roughness=.78)=>new THREE.MeshStandardMaterial({color,roughness});
const floor=new THREE.Mesh(new THREE.PlaneGeometry(80,80),mat(0x87939b));
floor.rotation.x=-Math.PI/2;floor.position.y=-.04;floor.receiveShadow=true;scene.add(floor);
const grid=new THREE.GridHelper(40,40,0x71808a,0x9eabb1);grid.position.y=-.025;scene.add(grid);
// Minimal arcade courtyard backdrop
const wall=new THREE.Mesh(new THREE.BoxGeometry(15,5,.25),mat(0xd8cbb6));wall.position.set(0,2.3,-4.5);scene.add(wall);
for(let x=-6;x<=6;x+=2){const post=new THREE.Mesh(new THREE.BoxGeometry(.12,4.5,.3),mat(0x51483f));post.position.set(x,2.2,-4.32);scene.add(post);}
const roof=new THREE.Mesh(new THREE.BoxGeometry(15,.18,3.4),mat(0x453e3a));roof.position.set(0,4.8,-3.2);scene.add(roof);
for(let i=0;i<5;i++){const pot=new THREE.Mesh(new THREE.CylinderGeometry(.2,.28,.28,12),mat(0x9b7963));pot.position.set(-5.5+i*2.7,1.2,-4.1);scene.add(pot);const leaf=new THREE.Mesh(new THREE.SphereGeometry(.35,8,6),mat(0x5d8b62));leaf.scale.set(.8,1.4,.8);leaf.position.set(-5.5+i*2.7,1.55,-4.1);scene.add(leaf);}

function capsule(parent,r,h,material,x,y,z){const m=new THREE.Mesh(new THREE.CapsuleGeometry(r,h,5,10),material);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m;}
function sphere(parent,r,material,x,y,z,sx=1,sy=1,sz=1){const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;parent.add(m);return m;}
function limb(parent,top,bottom,r1,r2,material){const g=new THREE.Group();parent.add(g);const len=top.distanceTo(bottom);const m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,len,10),material);m.position.copy(top).add(bottom).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),top.clone().sub(bottom).normalize());m.castShadow=true;g.add(m);return {group:g,mesh:m};}

function makeBuddy(){
 const root=new THREE.Group();scene.add(root);
 const skin=mat(0x9c684c), hair=mat(0x171b22), white=mat(0xe8e9e8), dark=mat(0x202b38), cyan=mat(0x14a6ad), grey=mat(0xb9bec5), sandal=mat(0x4b4038);
 const torso=new THREE.Group();torso.position.y=1.48;root.add(torso);
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.34,.43,.92,12),white);body.castShadow=true;torso.add(body);
 // Dark patterned jersey hem and sleeves
 const hem=new THREE.Mesh(new THREE.CylinderGeometry(.431,.431,.28,12),dark);hem.position.y=-.31;torso.add(hem);
 for(let s of [-1,1]){const sleeve=new THREE.Mesh(new THREE.CylinderGeometry(.17,.19,.42,10),white);sleeve.rotation.z=s*.22;sleeve.position.set(s*.39,.25,0);sleeve.castShadow=true;torso.add(sleeve);
  const sleeveDark=new THREE.Mesh(new THREE.CylinderGeometry(.175,.19,.12,10),dark);sleeveDark.rotation.z=s*.22;sleeveDark.position.set(s*.43,.12,0);torso.add(sleeveDark);}
 // abstract teal dragon/flame graphic
 const flame=sphere(torso,.23,cyan,.08,-.26,.36,.8,1.15,.18);flame.rotation.z=-.35;
 const flame2=sphere(torso,.12,mat(0x243b54),-.12,-.1,.38,1.3,.8,.2);
 // neck and head
 capsule(root,.13,.15,skin,0,2.05,0);
 const head=sphere(root,.27,skin,0,2.39,0,.84,1.12,.82);
 // ears
 for(let s of [-1,1])sphere(root,.07,skin,s*.23,2.4,0,.65,1,.7);
 const haircap=sphere(root,.275,hair,0,2.58,-.005,.9,.58,.9);
 const fringe=sphere(root,.22,hair,.03,2.55,.19,1.1,.28,.5);fringe.rotation.z=-.12;
 // simple face details toward camera (+z)
 const eyeMat=mat(0x171717), eyeWhite=mat(0xf3e9dc);
 for(let s of [-1,1]){sphere(root,.026,eyeWhite,s*.09,2.42,.221,.8,1,.45);sphere(root,.012,eyeMat,s*.09,2.42,.242);}
 const nose=new THREE.Mesh(new THREE.ConeGeometry(.045,.09,8),skin);nose.rotation.x=Math.PI/2;nose.position.set(0,2.34,.25);root.add(nose);
 const smile=new THREE.Mesh(new THREE.TorusGeometry(.065,.009,5,12,Math.PI),mat(0x4d2924));smile.position.set(0,2.28,.229);smile.rotation.z=Math.PI;root.add(smile);
 // arms, pivoted upper/lower segments
 const arms=[];
 for(let s of [-1,1]){
  const pivot=new THREE.Group();pivot.position.set(s*.46,1.79,0);torso.add(pivot);
  const upper=capsule(pivot,.095,.34,white,0,-.23,0);upper.rotation.z=s*.12;
  const fore=new THREE.Group();fore.position.set(0,-.43,.015);pivot.add(fore);
  capsule(fore,.075,.35,skin,0,-.21,0);
  sphere(fore,.085,skin,0,-.42,.02,.9,.7,.8);
  arms.push({pivot,fore,side:s});
 }
 // pants and legs
 const hips=new THREE.Group();hips.position.y=1.0;root.add(hips);
 const pants=new THREE.Mesh(new THREE.CylinderGeometry(.34,.3,.55,12),grey);pants.position.y=-.12;pants.castShadow=true;hips.add(pants);
 const legs=[];
 for(let s of [-1,1]){
  const leg=new THREE.Group();leg.position.set(s*.18,-.38,0);hips.add(leg);
  capsule(leg,.14,.72,grey,0,-.34,0);
  const foot=new THREE.Group();foot.position.set(0,-.72,.08);leg.add(foot);
  const sole=new THREE.Mesh(new THREE.BoxGeometry(.25,.07,.39),sandal);sole.position.set(0,-.04,.08);sole.castShadow=true;foot.add(sole);
  const strap=new THREE.Mesh(new THREE.BoxGeometry(.21,.045,.12),mat(0x302c2a));strap.position.set(0,.005,.14);foot.add(strap);
  legs.push(leg);
 }
 root.userData={torso,arms,legs,hips,head};return root;
}
const buddy=makeBuddy();buddy.position.x=.65;
const dummy= new THREE.Group();scene.add(dummy);dummy.position.x=-.85;
// Arcade sparring target: rounded robot with boxing gloves, deliberately not realistic.
const botBody=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.75,5,12),mat(0x5b6b80));botBody.position.y=1.05;botBody.castShadow=true;dummy.add(botBody);
const botHead=sphere(dummy,.3,mat(0x8fa4b8),0,1.85,0,.9,1,.85);
const visor=new THREE.Mesh(new THREE.BoxGeometry(.36,.09,.08),mat(0x67e8f9));visor.position.set(0,1.9,.26);dummy.add(visor);
for(const s of [-1,1]){const glove=sphere(dummy,.2,mat(0xf97316),s*.53,1.1,.08,1,1,.9);const arm=capsule(dummy,.11,.42,mat(0x64748b),s*.4,1.35,0);arm.rotation.z=s*.55;}
const targetRing=new THREE.Mesh(new THREE.TorusGeometry(.68,.035,8,40),mat(0x67e8f9));targetRing.rotation.x=Math.PI/2;targetRing.position.y=.04;dummy.add(targetRing);

let score=0,combo=0,stamina=100,lastHit=0,started=false,attackTime=0,dodgeTime=0,move=0,toastTimer=0;
const $=id=>document.getElementById(id);
function updateHud(){ $('score').textContent=String(score).padStart(4,'0');$('combo').textContent='x'+combo;$('stamina').style.width=stamina+'%';$('staminaText').textContent=Math.round(stamina)+'%';}
function pop(text){$('toast').textContent=text;$('toast').style.opacity=1;toastTimer=.65;}
function attack(){if(!started||attackTime>0)return;attackTime=.42;const now=performance.now();combo=now-lastHit<1300?combo+1:1;lastHit=now;const gain=Math.max(2,10-Math.max(0,combo-5));stamina=Math.max(0,stamina-gain);score+=100+Math.min(combo,10)*15;updateHud();pop(['POW!','BONK!','WHAM!','NICE HIT!'][Math.floor(Math.random()*4)]+'  +'+(100+Math.min(combo,10)*15));}
function dodge(){if(!started||dodgeTime>0)return;dodgeTime=.5;pop('DODGE!');}
function reset(){score=0;combo=0;stamina=100;lastHit=0;buddy.position.set(.65,0,0);dummy.position.set(-.85,0,0);updateHud();pop('FRESH ROUND!');}
$('attack').addEventListener('pointerdown',e=>{e.preventDefault();attack()});
$('dodge').addEventListener('pointerdown',e=>{e.preventDefault();dodge()});
$('reset').addEventListener('click',reset);
$('play').addEventListener('click',()=>{$('start').classList.add('hidden');started=true;});
window.addEventListener('keydown',e=>{if(e.code==='Space'||e.key.toLowerCase()==='j'){e.preventDefault();attack();}if(e.key==='Shift')dodge();if(e.key==='ArrowLeft'||e.key.toLowerCase()==='a')move=-1;if(e.key==='ArrowRight'||e.key.toLowerCase()==='d')move=1;});
window.addEventListener('keyup',e=>{if(['ArrowLeft','ArrowRight','a','d'].includes(e.key))move=0;});
let pointerDown=false,lastX=0;
renderer.domElement.addEventListener('pointerdown',e=>{pointerDown=true;lastX=e.clientX;});
window.addEventListener('pointerup',()=>pointerDown=false);
window.addEventListener('pointermove',e=>{if(pointerDown&&started){const dx=e.clientX-lastX;lastX=e.clientX;buddy.position.x=THREE.MathUtils.clamp(buddy.position.x+dx*.008,-.1,1.5);}});
function animate(t){
 requestAnimationFrame(animate);const dt=Math.min(.04,(t-(animate.prev||t))/1000);animate.prev=t;
 const u=buddy.userData;
 const idle=Math.sin(t*.002)*.025;
 u.torso.rotation.z=idle;
 u.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*.003+i*Math.PI)*.025);
 u.arms.forEach((a,i)=>{a.pivot.rotation.x=idle*2;a.pivot.rotation.z=a.side*.08;});
 if(attackTime>0){attackTime-=dt;const p=1-attackTime/.42;u.arms[0].pivot.rotation.x=-Math.sin(p*Math.PI)*1.8;u.arms[0].pivot.rotation.z=-.15;u.torso.rotation.y=-Math.sin(p*Math.PI)*.25;}
 if(dodgeTime>0){dodgeTime-=dt;buddy.position.y=-Math.sin((1-dodgeTime/.5)*Math.PI)*.28;}
 if(move!==0&&started)buddy.position.x=THREE.MathUtils.clamp(buddy.position.x+move*dt*2.1,-.2,1.5);
 buddy.position.x+=(.65-buddy.position.x)*dt*.28;
 dummy.position.x=-.85+Math.sin(t*.0012)*.13;
 dummy.rotation.z=Math.sin(t*.0017)*.025;
 if(stamina<100&&t-lastHit>2200){stamina=Math.min(100,stamina+dt*7);updateHud();}
 if(toastTimer>0){toastTimer-=dt;if(toastTimer<=0)$('toast').style.opacity=0;}
 targetRing.rotation.z=t*.0008;
 camera.position.x+=(buddy.position.x*.12-camera.position.x)*dt;
 camera.lookAt(0,1.35,0);
 renderer.render(scene,camera);
}
requestAnimationFrame(animate);
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
updateHud();
