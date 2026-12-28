import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const game = document.querySelector('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bc4d0);
scene.fog = new THREE.Fog(0x9bc4d0, 90, 330);
const camera = new THREE.PerspectiveCamera(65, innerWidth/innerHeight, .1, 500);
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.domElement.id='world';
game.prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xd9efff,0x56604a,2));
const sun=new THREE.DirectionalLight(0xfff0d4,2.3);sun.position.set(-45,90,35);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(600,600),new THREE.MeshStandardMaterial({color:0x63865c}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);

const roadMat=new THREE.MeshStandardMaterial({color:0x30383d,roughness:.95});
const lineMat=new THREE.MeshStandardMaterial({color:0xe6d9a8});
function road(x,z,w,d){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.12,d),roadMat);m.position.set(x,.06,z);m.receiveShadow=true;scene.add(m);
 if(w>d){for(let xx=x-w/2+5;xx<x+w/2;xx+=10){let l=new THREE.Mesh(new THREE.BoxGeometry(4,.02,.13),lineMat);l.position.set(xx,.13,z);scene.add(l)}}else{for(let zz=z-d/2+5;zz<z+d/2;zz+=10){let l=new THREE.Mesh(new THREE.BoxGeometry(.13,.02,4),lineMat);l.position.set(x,.13,zz);scene.add(l)}}}
for(let i=-2;i<=2;i++){road(0,i*48,500,10);road(i*48,0,10,500)}
const buildingMats=[0xd4c2a0,0xc7d1d2,0xe0b98a,0xb7c4ad,0xd5d0c4].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.9}));
for(let x=-220;x<=220;x+=24)for(let z=-220;z<=220;z+=24){if(Math.abs(x%48)<12||Math.abs(z%48)<12)continue;const h=8+Math.random()*23,w=10+Math.random()*7,d=10+Math.random()*7;const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),buildingMats[Math.floor(Math.random()*buildingMats.length)]);b.position.set(x,h/2,z);b.castShadow=true;b.receiveShadow=true;scene.add(b);const roof=new THREE.Mesh(new THREE.BoxGeometry(w+.2,.5,d+.2),new THREE.MeshStandardMaterial({color:0x77736b}));roof.position.set(x,h+.15,z);scene.add(roof)}
// roadside trees
for(let i=0;i<75;i++){const x=(Math.random()-.5)*430,z=(Math.random()-.5)*430;if(Math.abs(x%48)<8||Math.abs(z%48)<8)continue;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.25,.35,3,7),new THREE.MeshStandardMaterial({color:0x76502e}));trunk.position.set(x,1.5,z);scene.add(trunk);const crown=new THREE.Mesh(new THREE.SphereGeometry(2.1,8,7),new THREE.MeshStandardMaterial({color:0x39764a}));crown.position.set(x,4,z);scene.add(crown)}
// player and bike
const player=new THREE.Group();scene.add(player);
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.9,4,8),new THREE.MeshStandardMaterial({color:0x234b80}));body.position.y=1.25;body.castShadow=true;player.add(body);
const head=new THREE.Mesh(new THREE.SphereGeometry(.34,12,10),new THREE.MeshStandardMaterial({color:0xc88f68}));head.position.y=2.05;player.add(head);
const bike=new THREE.Group();scene.add(bike);
const black=new THREE.MeshStandardMaterial({color:0x171b20,metalness:.4,roughness:.5}), red=new THREE.MeshStandardMaterial({color:0xc92d25,metalness:.35,roughness:.4});
function cyl(parent,r1,r2,len,mat,x,y,z,rotX=0){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,len,14),mat);m.position.set(x,y,z);m.rotation.x=rotX;parent.add(m);return m}
for(const z of [-1.05,1.05]){const wheel=new THREE.Mesh(new THREE.TorusGeometry(.48,.12,8,18),black);wheel.position.set(0,.55,z);wheel.rotation.y=Math.PI/2;bike.add(wheel);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.22,12),new THREE.MeshStandardMaterial({color:0x9aa3a8,metalness:.7}));hub.rotation.z=Math.PI/2;hub.position.set(0,.55,z);bike.add(hub)}
const tank=new THREE.Mesh(new THREE.BoxGeometry(.65,.48,1.25),red);tank.position.set(0,1.18,0);tank.castShadow=true;bike.add(tank);
const seat=new THREE.Mesh(new THREE.BoxGeometry(.52,.2,.8),black);seat.position.set(0,1.45,.55);bike.add(seat);
const handle=cyl(bike,.06,.06,1,black,0,1.55,-.88,Math.PI/2);
const lamp=new THREE.Mesh(new THREE.SphereGeometry(.22,12,10),new THREE.MeshStandardMaterial({color:0xffedb0,emissive:0x443311}));lamp.position.set(0,1.22,-1.08);bike.add(lamp);
const rider=new THREE.Group();const riderBody=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.72,4,8),new THREE.MeshStandardMaterial({color:0x214b80}));riderBody.position.y=1.55;rider.add(riderBody);const riderHead=new THREE.Mesh(new THREE.SphereGeometry(.3,12,10),new THREE.MeshStandardMaterial({color:0xc88f68}));riderHead.position.y=2.2;rider.add(riderHead);bike.add(rider);
bike.visible=false;

let riding=false, activeVehicle='bike', angle=0,camMode=0,speed=0,heading=0,velocity=0;
const car = new THREE.Group(); scene.add(car);
const carBody = new THREE.Mesh(new THREE.BoxGeometry(2.05,.75,4.1), new THREE.MeshStandardMaterial({color:0x176b9b,metalness:.35,roughness:.42}));
carBody.position.y=.95; carBody.castShadow=true; car.add(carBody);
const carTop = new THREE.Mesh(new THREE.BoxGeometry(1.65,.68,1.9), new THREE.MeshStandardMaterial({color:0x9bc5d2,metalness:.2,roughness:.35}));
carTop.position.set(0,1.62,-.15); car.add(carTop);
for (const x of [-1,1]) for (const z of [-1.35,1.35]) {
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.24,14), black);
  wheel.rotation.z=Math.PI/2; wheel.position.set(x, .48, z); car.add(wheel);
}
car.visible=false;
const traffic=[];
for(let i=0;i<8;i++){
  const t=new THREE.Group();
  const shell=new THREE.Mesh(new THREE.BoxGeometry(1.7,.65,3.2),new THREE.MeshStandardMaterial({color:[0xd44b36,0xe2c14b,0xeeeeee,0x397a52][i%4]}));
  shell.position.y=.8;t.add(shell);
  const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.35,.55,1.35),new THREE.MeshStandardMaterial({color:0x8eb4c1}));
  cabin.position.set(0,1.35,-.1);t.add(cabin);
  t.position.set((i%2?1:-1)*5,0,-180+i*48);t.userData.lane=i%2?1:-1;scene.add(t);traffic.push(t);
}

// Pedestrian NPCs: simple walkers on the demo sidewalks.
const pedestrians=[];
const npcMats=[0x345b9a,0x8b493c,0x47734c,0x6e4c83,0xc18a37].map(c=>new THREE.MeshStandardMaterial({color:c}));
for(let i=0;i<14;i++){
 const npc=new THREE.Group();
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.28,.62,3,7),npcMats[i%npcMats.length]);torso.position.y=1.05;npc.add(torso);
 const face=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),new THREE.MeshStandardMaterial({color:0xb98261}));face.position.y=1.62;npc.add(face);
 npc.position.set((i%2?1:-1)*(7+Math.random()*2),0,-190+i*28);
 npc.userData={dir:i%2?1:-1,phase:Math.random()*6};scene.add(npc);pedestrians.push(npc);
}
// Mission checkpoints. Touch each glowing ring to complete the exploration route.
const checkpoints=[];
const checkpointPositions=[new THREE.Vector3(0,0,-92),new THREE.Vector3(96,0,0),new THREE.Vector3(0,0,96)];
for(let i=0;i<checkpointPositions.length;i++){
 const g=new THREE.Group();g.position.copy(checkpointPositions[i]);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(3,.35,10,28),new THREE.MeshStandardMaterial({color:0xffc247,emissive:0x6b3c05,emissiveIntensity:1.2}));
 ring.rotation.x=Math.PI/2;ring.position.y=1.8;g.add(ring);
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,4,8),new THREE.MeshBasicMaterial({color:0xffd15a,transparent:true,opacity:.22}));beam.position.y=2;g.add(beam);
 scene.add(g);checkpoints.push(g);
}
let checkpointIndex=0;
function updateMission(){
 checkpoints.forEach((c,i)=>{c.visible=i===checkpointIndex});
 document.querySelector('#missionText').textContent=checkpointIndex<checkpoints.length?`Reach checkpoint ${checkpointIndex+1} / ${checkpoints.length}`:'City tour completed!';
}
updateMission();

let nightMode=false;
const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e')toggleRide();if(e.code==='Space')jump()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let joy={x:0,y:0,active:false};const joyEl=document.querySelector('#joystick'),stick=document.querySelector('#stick');
function joyMove(e){const r=joyEl.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),max=r.width*.34,len=Math.hypot(dx,dy)||1;joy.x=Math.max(-1,Math.min(1,dx/max));joy.y=Math.max(-1,Math.min(1,dy/max));if(len>max){joy.x=dx/len;joy.y=dy/len}stick.style.transform=`translate(${joy.x*max}px,${joy.y*max}px)`}
joyEl.addEventListener('pointerdown',e=>{joy.active=true;joyEl.setPointerCapture(e.pointerId);joyMove(e)});joyEl.addEventListener('pointermove',e=>{if(joy.active)joyMove(e)});function joyEnd(){joy.active=false;joy.x=joy.y=0;stick.style.transform=''}joyEl.addEventListener('pointerup',joyEnd);joyEl.addEventListener('pointercancel',joyEnd);
let lookPointer=null,lastX=0;renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientX>innerWidth*.25){lookPointer=e.pointerId;lastX=e.clientX;renderer.domElement.setPointerCapture(e.pointerId)}});renderer.domElement.addEventListener('pointermove',e=>{if(lookPointer===e.pointerId){angle-=(e.clientX-lastX)*.006;lastX=e.clientX}});renderer.domElement.addEventListener('pointerup',()=>lookPointer=null);
function toggleRide(){
 if(!riding){
   riding=true; activeVehicle=activeVehicle==='car'?'car':'bike';
   bike.visible=activeVehicle==='bike'; car.visible=activeVehicle==='car'; player.visible=false;
   const v=activeVehicle==='car'?car:bike; v.position.copy(player.position);v.rotation.y=heading;
 } else {
   const v=activeVehicle==='car'?car:bike; player.position.copy(v.position);player.position.y=0;
   riding=false;bike.visible=false;car.visible=false;player.visible=true;
 }
 document.querySelector('#vehicleLabel').textContent=riding?(activeVehicle==='car'?'CAR':'MOTORCYCLE'):'ON FOOT';
 document.querySelector('#vehicleBtn').textContent=riding?'EXIT':'RIDE';
 document.querySelector('#driveControls').classList.toggle('active',riding);
 document.querySelector('#missionText').textContent=riding?'Drive around the city':'Explore the city';
}
document.querySelector('#vehicleBtn').onclick=toggleRide;
document.querySelector('#cameraBtn').onclick=()=>camMode=(camMode+1)%2;
const vehicleSwitch=document.createElement('button');vehicleSwitch.className='action';vehicleSwitch.id='switchVehicleBtn';vehicleSwitch.textContent='CAR';document.querySelector('#actions').appendChild(vehicleSwitch);
vehicleSwitch.onclick=()=>{const oldV=activeVehicle==='car'?car:bike;const pos=oldV.position.clone();activeVehicle=activeVehicle==='bike'?'car':'bike';vehicleSwitch.textContent=activeVehicle==='bike'?'CAR':'BIKE';if(riding){bike.visible=activeVehicle==='bike';car.visible=activeVehicle==='car';const v=activeVehicle==='car'?car:bike;v.position.copy(pos);v.rotation.y=heading;document.querySelector('#vehicleLabel').textContent=activeVehicle==='car'?'CAR':'MOTORCYCLE';}};
const timeButton=document.createElement('button');timeButton.className='action';timeButton.textContent='DAY';document.querySelector('#actions').appendChild(timeButton);
timeButton.onclick=()=>{nightMode=!nightMode;scene.background=new THREE.Color(nightMode?0x101c35:0x9bc4d0);scene.fog.color.set(nightMode?0x101c35:0x9bc4d0);sun.intensity=nightMode?.35:2.3;timeButton.textContent=nightMode?'NIGHT':'DAY';document.querySelector('#clock').textContent=nightMode?'NIGHT · 21:00':'DAY 1 · 12:00';};document.querySelector('#jumpBtn').onclick=jump;document.querySelector('#hornBtn').onclick=()=>{document.querySelector('#missionText').textContent='HONK!';setTimeout(()=>document.querySelector('#missionText').textContent=riding?'Ride around the city':'Explore the city',900)};
let jumpV=0;function jump(){if(!riding&&player.position.y<.05)jumpV=7}
let gas=false,brake=false;const hold=(id,fn)=>{const el=document.querySelector(id);el.addEventListener('pointerdown',e=>{e.preventDefault();fn(true)});['pointerup','pointercancel','pointerleave'].forEach(ev=>el.addEventListener(ev,()=>fn(false)))};hold('#gasBtn',v=>gas=v);hold('#brakeBtn',v=>brake=v);
function moveForward(obj,dist){obj.position.x+=Math.sin(heading)*dist;obj.position.z+=Math.cos(heading)*dist}
function update(dt){const forward=(keys.w||keys.arrowup||joy.y<-.18)?1:((keys.s||keys.arrowdown||joy.y>.18)?-1:0),turn=(keys.a||keys.arrowleft||joy.x<-.18)?1:((keys.d||keys.arrowright||joy.x>.18)?-1:0);
 if(riding){const accel=gas||forward>0,rev=brake||forward<0;velocity+=(accel?(activeVehicle==='car'?19:24):0)-(rev?34:0)-velocity*1.2;velocity=THREE.MathUtils.clamp(velocity,-8,activeVehicle==='car'?42:34);if(Math.abs(velocity)>.4)heading+=turn*dt*(1.1+Math.abs(velocity)*.025)*Math.sign(velocity);const v=activeVehicle==='car'?car:bike;v.rotation.y=heading;moveForward(v,velocity*dt);speed=Math.round(Math.abs(velocity)*3.6)}
 else{const run=keys.shift?1.6:1;heading+=turn*dt*2.2;player.rotation.y=heading;if(forward)moveForward(player,forward*7*run*dt);player.position.y+=jumpV*dt;jumpV-=18*dt;if(player.position.y<0){player.position.y=0;jumpV=0}speed=0}
 const target=riding?(activeVehicle==='car'?car.position:bike.position):player.position;const back=camMode===0?new THREE.Vector3(Math.sin(heading+angle)*-8,5.2,Math.cos(heading+angle)*-8):new THREE.Vector3(Math.sin(heading+angle)*-4,2.7,Math.cos(heading+angle)*-4);
 const desired=target.clone().add(back);camera.position.lerp(desired,.09);camera.lookAt(target.x,target.y+1.25,target.z);
 document.querySelector('#speed').textContent=speed;
}
const map=document.querySelector('#minimap'),ctx=map.getContext('2d');
function drawMap(){const p=riding?(activeVehicle==='car'?car.position:bike.position):player.position;ctx.clearRect(0,0,180,180);ctx.fillStyle='#344b3c';ctx.fillRect(0,0,180,180);ctx.save();ctx.translate(90,90);ctx.rotate(-heading);const scale=1.05;ctx.strokeStyle='#aeb8ba';ctx.lineWidth=7;for(let i=-5;i<=5;i++){ctx.beginPath();ctx.moveTo(i*48*scale,-150);ctx.lineTo(i*48*scale,150);ctx.stroke();ctx.beginPath();ctx.moveTo(-150,i*48*scale);ctx.lineTo(150,i*48*scale);ctx.stroke()}ctx.fillStyle='#e7d9b3';for(let x=-120;x<130;x+=24)for(let y=-120;y<130;y+=24){ctx.fillRect(x*scale-5,y*scale-5,10,10)}ctx.restore();
 if(checkpointIndex<checkpoints.length){const cp=checkpoints[checkpointIndex].position;const dx=(cp.x-p.x)*.65,dz=(cp.z-p.z)*.65;ctx.strokeStyle='#ffd34e';ctx.lineWidth=3;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(90,90);ctx.lineTo(90+dx,90+dz);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#ffd34e';ctx.beginPath();ctx.arc(90+dx,90+dz,5,0,Math.PI*2);ctx.fill()}
 ctx.fillStyle='#ffcf35';ctx.beginPath();ctx.moveTo(90,75);ctx.lineTo(82,98);ctx.lineTo(98,98);ctx.closePath();ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#fff';ctx.font='bold 9px Arial';ctx.fillText('N',87,12)}
let last=performance.now();function loop(now){const dt=Math.min((now-last)/1000,.04);last=now;update(dt);
 for(const t of traffic){t.position.z+=dt*(nightMode?8:11);if(t.position.z>220)t.position.z=-220;t.position.x=t.userData.lane*5;}
 for(const npc of pedestrians){npc.position.z+=npc.userData.dir*dt*1.15;if(npc.position.z>205)npc.position.z=-205;if(npc.position.z< -205)npc.position.z=205;npc.rotation.y=npc.userData.dir>0?Math.PI:0;}
 const activePos=riding?(activeVehicle==='car'?car.position:bike.position):player.position;
 if(checkpointIndex<checkpoints.length && activePos.distanceTo(checkpoints[checkpointIndex].position)<6){checkpointIndex++;updateMission();if(checkpointIndex===checkpoints.length)document.querySelector('#missionText').textContent='City tour completed!'}
 drawMap();renderer.render(scene,camera);requestAnimationFrame(loop)}requestAnimationFrame(loop);
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)}addEventListener('resize',resize);addEventListener('orientationchange',()=>setTimeout(resize,250));
document.querySelector('#continuePortrait').onclick=()=>document.querySelector('#rotateNotice').style.display='none';
const areaTag=document.createElement('div');areaTag.id='areaTag';areaTag.textContent='KANPUR REGION · DEMO DISTRICT';game.appendChild(areaTag);
document.querySelector('#loading').style.display='none';
