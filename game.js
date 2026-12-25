import * as THREE from "three";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.164.1/examples/jsm/loaders/GLTFLoader.js";
import { clone as cloneSkinned } from "https://cdn.jsdelivr.net/npm/three@0.164.1/examples/jsm/utils/SkeletonUtils.js";

const $ = id => document.getElementById(id);
const root = $("game");
const assetLoader = new GLTFLoader();
const ASSET_ROOT = "https://raw.githubusercontent.com/";
const ASSETS = {\n floor: ASSET_ROOT+"KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0/main/addons/kaykit_dungeon_remastered/Assets/gltf/floor_dirt_large_rocky.gltf.glb",
 wizard: ASSET_ROOT+"Vuena/free-low-poly-characters-cc0/main/GLB/blocky_05_wizard.glb",
 zombie: ASSET_ROOT+"Vuena/free-low-poly-characters-cc0/main/GLB/blocky_09_zombie.glb",
 knight: ASSET_ROOT+"Vuena/free-low-poly-characters-cc0/main/GLB/blocky_03_knight.glb",
 column: ASSET_ROOT+"KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0/main/addons/kaykit_dungeon_remastered/Assets/gltf/column.gltf.glb",
 barrel: ASSET_ROOT+"KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0/main/addons/kaykit_dungeon_remastered/Assets/gltf/barrel_large.gltf.glb",
 chest: ASSET_ROOT+"KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0/main/addons/kaykit_dungeon_remastered/Assets/gltf/chest_gold.glb",
 torch: ASSET_ROOT+"KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0/main/addons/kaykit_dungeon_remastered/Assets/gltf/candle_lit.gltf.glb",
 banner: ASSET_ROOT+"KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0/main/addons/kaykit_dungeon_remastered/Assets/gltf/banner_blue.gltf.glb"
};
const assetPromises = new Map();
function getAsset(key){if(!assetPromises.has(key))assetPromises.set(key,assetLoader.loadAsync(ASSETS[key]));return assetPromises.get(key);}
function addAnimatedAsset(parent,key,scale=1){return getAsset(key).then(gltf=>{const model=cloneSkinned(gltf.scene);model.scale.setScalar(scale);model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});parent.add(model);const mixer=new THREE.AnimationMixer(model);const actions={};for(const clip of gltf.animations){const name=clip.name.toLowerCase();actions[name]=mixer.clipAction(clip);}const play=(name)=>{const action=actions[name]||actions[name==="run"?"walk":"idle"]||Object.values(actions)[0];if(!action)return;if(model.userData.action===action)return;Object.values(actions).forEach(a=>a.fadeOut(.16));action.reset().fadeIn(.16).play();model.userData.action=action;};play("idle");return {model,mixer,actions,play};}).catch(err=>{console.warn("Asset 3D não carregado:",key,err);return null;});}
function addDungeonProp(key,x,z,scale=1,rotation=0){getAsset(key).then(gltf=>{const model=gltf.scene.clone(true);model.position.set(x,0,z);model.rotation.y=rotation;model.scale.setScalar(scale);model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});scene.add(model);});}
function addFloorTile(x,z){getAsset("floor").then(gltf=>{floor.visible=false;const tile=gltf.scene.clone(true);tile.position.set(x,0,z);tile.scale.setScalar(1.35);scene.add(tile);});}

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x090d1c);
scene.fog = new THREE.FogExp2(0x10162a, 0.027);
const camera = new THREE.PerspectiveCamera(48, innerWidth/innerHeight, .1, 120);
camera.position.set(0, 13, 17);
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.65));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
root.appendChild(renderer.domElement);

const hemi = new THREE.HemisphereLight(0x9db9ef,0x21182c,2.0); scene.add(hemi);
const moon = new THREE.DirectionalLight(0xb7d7ff,2.6); moon.position.set(-7,13,8); moon.castShadow=true; moon.shadow.mapSize.set(1024,1024); moon.shadow.camera.left=-18;moon.shadow.camera.right=18;moon.shadow.camera.top=18;moon.shadow.camera.bottom=-18;scene.add(moon);
const purple = new THREE.PointLight(0x804dff,35,24);purple.position.set(3,3,-5);scene.add(purple);

const mat=(color,rough=.8,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
const stone=mat(0x30384e), stone2=mat(0x46516a), dark=mat(0x11182a), gold=mat(0xc6a46a,.4,.5), robe=mat(0x30244f), robe2=mat(0x57427b), skin=mat(0xd6b58d), cyan= new THREE.MeshStandardMaterial({color:0x77e6e8,emissive:0x2ba8c7,emissiveIntensity:2,roughness:.3}), violet=new THREE.MeshStandardMaterial({color:0x9d65ff,emissive:0x5920b9,emissiveIntensity:2});
const floor=new THREE.Mesh(new THREE.PlaneGeometry(48,48),mat(0x1c2436));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const grid=new THREE.GridHelper(48,48,0x47516d,0x303951);grid.position.y=.012;grid.material.transparent=true;grid.material.opacity=.2;scene.add(grid);

function box(parent,x,y,z,sx,sy,sz,material){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function sphere(parent,x,y,z,r,material,scale=[1,1,1]){const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),material);m.position.set(x,y,z);m.scale.set(...scale);m.castShadow=true;parent.add(m);return m}
function cylinder(parent,x,y,z,rt,rb,h,material,seg=12){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),material);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m}

// Real CC0 dungeon assets: KayKit Dungeon Remastered.
grid.visible=false;
floor.material.color.setHex(0x292536);
for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++)addFloorTile(x*4.1,z*4.1);
for(let i=-2;i<=2;i++){addDungeonProp("column",i*5.5,-13,1.55,0);addDungeonProp("column",i*5.5,13,1.55,0);addDungeonProp("column",-13,i*5.5,1.55,0);addDungeonProp("column",13,i*5.5,1.55,0);}
for(let i=0;i<10;i++){const a=i/10*Math.PI*2;addDungeonProp("barrel",Math.cos(a)*10,Math.sin(a)*10,.9,a);}
addDungeonProp("chest",5,5,.9,.4);addDungeonProp("chest",-6,-4,.8,-.5);
for(let i=0;i<8;i++)addDungeonProp("torch",-10+i*2.8,-11,.9,0);
for(let i=0;i<5;i++)addDungeonProp("banner",-11+i*5.5,-12,1.1,0);
const portal=new THREE.Group();portal.position.set(0,0,-12.4);scene.add(portal);
const ring=new THREE.Mesh(new THREE.TorusGeometry(2.1,.16,10,48),gold);ring.position.y=2.4;portal.add(ring);
const gate=new THREE.Mesh(new THREE.CircleGeometry(1.92,32),new THREE.MeshBasicMaterial({color:0x30105e,transparent:true,opacity:.72,side:THREE.DoubleSide}));gate.position.set(0,2.4,-.06);portal.add(gate);
const gateGlow=new THREE.PointLight(0x853cff,25,12);gateGlow.position.set(0,3,-10);scene.add(gateGlow);

const player=new THREE.Group();scene.add(player);
const body=new THREE.Group();player.add(body);
cylinder(body,0,.76,0,.3,.48,1.15,robe);
const hem=new THREE.Mesh(new THREE.ConeGeometry(.68,.58,8),robe2);hem.position.y=.35;hem.castShadow=true;body.add(hem);
sphere(body,0,1.58,0,.34,skin,[.85,1.05,.85]);
const hat=new THREE.Mesh(new THREE.ConeGeometry(.58,.95,7),robe);hat.position.y=2.18;hat.rotation.z=-.12;hat.castShadow=true;body.add(hat);
cylinder(body,0,1.82,0,.53,.53,.12,gold,8);
box(body,0,1.53,.31,.43,.12,.12,dark);
sphere(body,-.12,1.62,.29,.045,cyan);sphere(body,.12,1.62,.29,.045,cyan);
const staff=new THREE.Group();staff.position.set(.58,.75,.05);staff.rotation.z=-.16;body.add(staff);
cylinder(staff,0,.7,0,.055,.075,1.5,gold,8);sphere(staff,0,1.52,0,.19,cyan);
const staffLight=new THREE.PointLight(0x4feaff,2,4);staffLight.position.set(0,1.5,0);staff.add(staffLight);
const footL=box(body,-.2,.1,.06,.22,.2,.34,dark),footR=box(body,.2,.1,.06,.22,.2,.34,dark);
player.position.set(0,0,4);
let playerRig=null;
body.visible=false;
addAnimatedAsset(player,"wizard",1.05).then(rig=>{if(!rig){body.visible=true;return;}playerRig=rig;rig.model.position.y=0;rig.play("idle");});

const state={mode:"menu",hp:100,mana:100,kills:0,essence:0,level:1,wave:1,best:0,runEssence:0,attackCd:0,spellCd:0,dashCd:0,invuln:0,attackAnim:0,elapsed:0,cutscene:false,upgradePending:false};
let saved={essence:0,level:1,best:0,upgrades:[]};try{saved={...saved,...JSON.parse(localStorage.getItem("abyssfall_save")||"{}")}}catch{}
state.essence=saved.essence||0;state.level=saved.level||1;state.best=saved.best||0;
function save(){try{localStorage.setItem("abyssfall_save",JSON.stringify({essence:state.essence,level:state.level,best:state.best,upgrades:saved.upgrades||[]}))}catch{}$("essence").textContent=state.essence;$("level").textContent=state.level;$("best").textContent=state.best}
save();

const enemies=[],shots=[],enemyShots=[],particles=[];
function makeEnemy(type,x,z,boss=false){
 const g=new THREE.Group();scene.add(g);g.position.set(x,0,z);
 const core=sphere(g,0,boss?1.35:.72,0,boss?1.05:.58,boss?violet:(type==="wraith"?violet:mat(0x68b99d)),boss?[1,1.25,1]:[1,1,1]);
 if(type==="wraith"||boss){const eye=sphere(g,0,boss?1.45:.82,.45,boss?.18:.1,cyan);if(boss){const horns=cylinder(g,-.65,2.2,0,.05,.23,.85,gold);horns.rotation.z=-.55;const h2=horns.clone();h2.position.x=.65;h2.rotation.z=.55;g.add(h2);}}
 else {sphere(g,-.2,1.02,.4,.09,dark);sphere(g,.2,1.02,.4,.09,dark);}
 const hp=boss?520:(type==="brute"?105:55);
 enemies.push({g,type,boss,hp,maxHp:hp,speed:boss?1.5:type==="brute"?1.6:2.25,damage:boss?18:type==="brute"?13:8,attack:0,phase:0});
 if(boss){$("bossbar").style.display="block";$("bossFill").style.width="100%";}
 return g;
}
function spawnWave(){
 const count=3+state.wave*2;
 for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,r=8+Math.random()*3;makeEnemy(state.wave%3===0&&i%3===0?"brute":i%4===0?"wraith":"slime",Math.cos(a)*r,Math.sin(a)*r-1);}
 if(state.wave===3||state.wave%5===0){makeEnemy("boss",0,-8,true);toast("O SENTINELA DO VAZIO DESPERTOU");}
 $("waveText").textContent="WAVE "+state.wave;
}
function burst(pos,color=0x8a55ff,n=12){for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.045+Math.random()*.05,6,6),new THREE.MeshBasicMaterial({color,transparent:true}));m.position.copy(pos);scene.add(m);particles.push({m,v:new THREE.Vector3((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4),life:.55+Math.random()*.4});}}
function projectile(from,target,kind="magic",damage=28){const mesh=new THREE.Mesh(new THREE.SphereGeometry(kind==="spell"?.25:.14,12,10),kind==="spell"?violet:cyan);mesh.position.copy(from);scene.add(mesh);shots.push({mesh,target,kind,damage,speed:kind==="spell"?13:18});}
function nearestEnemy(){let best=null,d=Infinity;for(const e of enemies){const n=e.g.position.distanceTo(player.position);if(n<d){d=n;best=e}}return best}
function attack(){if(state.mode!=="playing"||state.attackCd>0)return;const e=nearestEnemy();if(!e)return;state.attackCd=.32;state.attackAnim=.42;playerRig?.play("punch");staff.rotation.x=-.35;projectile(player.position.clone().add(new THREE.Vector3(.5,1.6,0)),e,"magic",28+(state.level-1)*3);sound(620,.06)}
function castSpell(){if(state.mode!=="playing"||state.spellCd>0||state.mana<30)return;state.spellCd=3.8;state.mana-=30;burst(player.position.clone().add(new THREE.Vector3(0,1,0)),0x8d4dff,34);for(const e of enemies){if(e.g.position.distanceTo(player.position)<5.2)e.hp-=85+(state.level-1)*8;}sound(180,.25);toast("EXPLOSÃO DO VOID");}
function dash(){if(state.mode!=="playing"||state.dashCd>0)return;state.dashCd=2.4;state.invuln=.45;const dir=new THREE.Vector3(move.x,0,move.y);if(dir.length()<.1)dir.set(0,0,-1);dir.normalize();player.position.addScaledVector(dir,3.2);burst(player.position.clone(),0x65dfea,16);}
function damagePlayer(n){if(state.invuln>0)return;state.hp-=n;state.invuln=.65;burst(player.position.clone().add(new THREE.Vector3(0,1,0)),0xff668c,9);if(state.hp<=0)gameOver();}
function toast(t){const el=$("toast");el.textContent=t;el.style.display="block";clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.style.display="none",1800)}
function showPanel(id){for(const el of document.querySelectorAll("#screen .panel"))el.hidden=el.id!==id;$("screen").style.display=id?"grid":"none";$("hud").style.display=state.mode==="playing"?"block":"none";$("mobile").style.display=state.mode==="playing"?"block":"none"}
function playCutscene(lines,done){state.mode="cutscene";$("cutscene").style.display="flex";let i=0;const next=()=>{if(i>=lines.length){$("cutscene").style.display="none";state.mode="playing";showPanel(null);done?.();return}const line=lines[i++];$("speaker").textContent=line[0];$("dialogue").textContent=line[1]};$("skip").onclick=()=>{i=lines.length;next()};$("cutscene").onclick=e=>{if(e.target.id!=="skip")next()};next()}
function start(){state.hp=100;state.mana=100;state.kills=0;state.wave=1;state.runEssence=0;state.attackCd=0;state.spellCd=0;state.dashCd=0;state.invuln=0;state.mode="playing";player.position.set(0,0,4);for(const e of enemies)scene.remove(e.g);enemies.length=0;for(const s of shots)scene.remove(s.mesh);shots.length=0;spawnWave();showPanel(null);playCutscene([["NARRADOR","O céu morreu há muito tempo. O que resta são ruínas... e ecos."],["A ORÁCULA","Guardião, o Void está se movendo. Encontre o coração da fenda antes que ele encontre você."]]);}
function gameOver(){state.mode="over";state.best=Math.max(state.best,state.kills);state.essence+=state.runEssence;state.level=Math.max(state.level,1+Math.floor(state.essence/120));save();$("runKills").textContent=state.kills;$("runEssence").textContent=state.runEssence;$("overText").textContent="Você derrotou "+state.kills+" criaturas e reuniu "+state.runEssence+" fragmentos de essência." ;showPanel("overPanel")}
const upgrades=[["Manto reforçado","Aumenta sua vida máxima em 25.",()=>{state.hp=Math.min(125,state.hp+25)}],["Foco arcano","Seus projéteis causam 35% mais dano.",()=>{saved.upgrades.push("damage")}],["Passos do espectro","Reduz o tempo de recarga da esquiva.",()=>{saved.upgrades.push("dash")}],["Núcleo de mana","Recupera 45 pontos de energia.",()=>{state.mana=Math.min(100,state.mana+45)}]];
function chooseUpgrade(){state.mode="upgrade";$("upgradeChoices").replaceChildren();const pool=[...upgrades].sort(()=>Math.random()-.5).slice(0,3);for(const u of pool){const b=document.createElement("button");b.className="btn secondary";b.textContent=u[0]+" — "+u[1];b.onclick=()=>{u[2]();state.mode="playing";showPanel(null);save();};$("upgradeChoices").append(b)}showPanel("upgradePanel")}
function nextWave(){state.wave++;state.hp=Math.min(100,state.hp+12);state.mana=100;state.essence+=5;state.runEssence+=5;save();chooseUpgrade();spawnWave()}
function updateHud(){$("hpText").textContent=Math.max(0,Math.ceil(state.hp));$("hpFill").style.width=Math.max(0,state.hp)+"%";$("manaText").textContent=Math.ceil(state.mana);$("manaFill").style.width=state.mana+"%";$("kills").textContent=state.kills}
const move={x:0,y:0};const keys={};addEventListener("keydown",e=>{keys[e.code]=true;if(e.code==="Space"){e.preventDefault();attack()}if(e.code==="KeyQ")castSpell();if(e.code==="ShiftLeft")dash();if(e.code==="Escape"&&state.mode==="playing")pause()});addEventListener("keyup",e=>keys[e.code]=false);
const stick=$("stick");let stickId=null;function stickMove(e){const r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,len=Math.hypot(dx,dy),max=r.width*.36,k=Math.min(1,max/(len||1));move.x=dx*k/max;move.y=dy*k/max;stick.style.setProperty("--x",(move.x*max)+"px");stick.style.setProperty("--y",(move.y*max)+"px")}
stick.addEventListener("pointerdown",e=>{stickId=e.pointerId;stick.setPointerCapture(stickId);stickMove(e)});stick.addEventListener("pointermove",e=>{if(e.pointerId===stickId)stickMove(e)});function stopStick(){stickId=null;move.x=move.y=0;stick.style.setProperty("--x","0px");stick.style.setProperty("--y","0px")}stick.addEventListener("pointerup",stopStick);stick.addEventListener("pointercancel",stopStick);
$("attack").addEventListener("pointerdown",e=>{e.preventDefault();attack()});$("spell").addEventListener("pointerdown",e=>{e.preventDefault();castSpell()});$("dash").addEventListener("pointerdown",e=>{e.preventDefault();dash()});
function pause(){if(state.mode!=="playing")return;state.mode="paused";showPanel("pausePanel")}
$("start").onclick=start;$("again").onclick=start;$("resume").onclick=()=>{state.mode="playing";showPanel(null)};$("pauseBtn").onclick=pause;$("quit").onclick=()=>{state.mode="menu";showPanel("home");save()};$("overHome").onclick=()=>{state.mode="menu";showPanel("home")};
$("upgrades").onclick=()=>chooseUpgrade();$("upgradeClose").onclick=()=>{state.mode="menu";showPanel("home")};$("settings").onclick=()=>showPanel("settingsPanel");$("pauseSettings").onclick=()=>showPanel("settingsPanel");$("settingsClose").onclick=()=>{showPanel(state.mode==="paused"?"pausePanel":"home")};$("volume").oninput=e=>{masterVolume=Number(e.target.value)};
let masterVolume=.35, audioCtx;function sound(freq,dur){if(masterVolume<=0)return;try{audioCtx||=new AudioContext();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=freq;g.gain.value=.035*masterVolume;o.connect(g);g.connect(audioCtx.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+dur);o.stop(audioCtx.currentTime+dur)}catch{}}

const fullscreenButton=$("fullscreenBtn");
function syncFullscreenButton(){
 const active=!!(document.fullscreenElement||document.webkitFullscreenElement);
 fullscreenButton.textContent=active?"⛶ SAIR DA TELA CHEIA":"⛶ TELA CHEIA";
 fullscreenButton.setAttribute("aria-label",active?"Sair da tela cheia":"Ativar tela cheia");
}
fullscreenButton.addEventListener("click",async()=>{
 try{
  const active=!!(document.fullscreenElement||document.webkitFullscreenElement);
  if(active){
   if(document.exitFullscreen)await document.exitFullscreen();
   else if(document.webkitExitFullscreen)document.webkitExitFullscreen();
  }else{
   const target=document.documentElement;
   if(target.requestFullscreen)await target.requestFullscreen();
   else if(target.webkitRequestFullscreen)target.webkitRequestFullscreen();
   else toast("Seu navegador não permite tela cheia. Use a opção Tela cheia do menu do navegador.");
  }
 }catch(err){console.warn("Tela cheia indisponível:",err);toast("Não foi possível ativar a tela cheia neste navegador.");}
 syncFullscreenButton();
});
document.addEventListener("fullscreenchange",syncFullscreenButton);
document.addEventListener("webkitfullscreenchange",syncFullscreenButton);
const clock=new THREE.Clock();let anim=0;
function tick(){
 requestAnimationFrame(tick);const dt=Math.min(clock.getDelta(),.04);anim+=dt;
 if(state.mode==="playing"){
  state.elapsed+=dt;state.attackCd=Math.max(0,state.attackCd-dt);state.spellCd=Math.max(0,state.spellCd-dt);state.dashCd=Math.max(0,state.dashCd-dt);state.invuln=Math.max(0,state.invuln-dt);state.mana=Math.min(100,state.mana+5*dt);
  let x=move.x+(keys.KeyD?1:0)-(keys.KeyA?1:0),z=move.y+(keys.KeyS?1:0)-(keys.KeyW?1:0);const dir=new THREE.Vector3(x,0,z);if(dir.length()>1)dir.normalize();player.position.addScaledVector(dir,5.2*dt);player.position.x=THREE.MathUtils.clamp(player.position.x,-11,11);player.position.z=THREE.MathUtils.clamp(player.position.z,-10,11);
  state.attackAnim=Math.max(0,state.attackAnim-dt);
  if(dir.length()>.08){player.rotation.y=Math.atan2(dir.x,dir.z);body.position.y=Math.sin(anim*11)*.045;footL.rotation.x=Math.sin(anim*11)*.35;footR.rotation.x=-footL.rotation.x;if(state.attackAnim<=0)playerRig?.play("run");}else{body.position.y=Math.sin(anim*2)*.025;if(state.attackAnim<=0)playerRig?.play("idle");}
  if(state.invuln>0){if(playerRig)playerRig.model.visible=Math.floor(anim*18)%2===0;}else if(playerRig)playerRig.model.visible=true;
  if(playerRig)playerRig.mixer.update(dt);
  staff.rotation.z=Math.sin(anim*4)*.05;
  for(const e of enemies){const v=player.position.clone().sub(e.g.position);v.y=0;const d=v.length();e.attack-=dt;if(d>1.5){v.normalize();e.g.position.addScaledVector(v,e.speed*dt);e.g.rotation.y=Math.atan2(v.x,v.z);e.rig?.play("run");}else if(e.attack<=0){damagePlayer(e.damage);e.attack=e.boss?1.15:1.4;e.rig?.play("punch");}else e.rig?.play("idle");if(e.rig)e.rig.mixer.update(dt);e.g.position.y=Math.sin(anim*4+e.g.position.x)*.025;if(e.boss){$("bossFill").style.width=(Math.max(0,e.hp/e.maxHp)*100)+"%";}}
  for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];if(e.hp<=0){burst(e.g.position.clone().add(new THREE.Vector3(0,1,0)),e.boss?0xb35cff:0x65d9c5,e.boss?48:14);scene.remove(e.g);enemies.splice(i,1);state.kills++;state.runEssence+=e.boss?35:3;state.essence+=e.boss?35:3;if(e.boss){$("bossbar").style.display="none";state.wave=Math.max(state.wave,3);}updateHud();save();}}
  for(let i=shots.length-1;i>=0;i--){const s=shots[i];if(!s.target||!enemies.includes(s.target)){scene.remove(s.mesh);shots.splice(i,1);continue;}const dest=s.target.g.position.clone().add(new THREE.Vector3(0,s.target.boss?1.3:.7,0));const v=dest.sub(s.mesh.position);const step=s.speed*dt;if(v.length()<step+.35){s.target.hp-=s.damage*((saved.upgrades||[]).includes("damage")?1.35:1);burst(s.mesh.position.clone(),0x74e9ed,6);scene.remove(s.mesh);shots.splice(i,1);}else{s.mesh.position.addScaledVector(v.normalize(),step);}}
  if(enemies.length===0){nextWave();}
  updateHud();
 }
 for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.life-=dt;p.m.position.addScaledVector(p.v,dt);p.v.y-=4*dt;if(p.life<=0){scene.remove(p.m);particles.splice(i,1)}}
 const target=new THREE.Vector3(player.position.x,0,player.position.z);camera.position.lerp(new THREE.Vector3(player.position.x,13,player.position.z+16),.055);camera.lookAt(target);
 portal.rotation.y=Math.sin(anim*.5)*.08;ring.rotation.z=anim*.25;gateGlow.intensity=24+Math.sin(anim*3)*7;
 renderer.render(scene,camera);
}
tick();
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65))}
addEventListener("resize",resize);
try{if(screen.orientation?.lock)screen.orientation.lock("landscape").catch(()=>{})}catch{}
