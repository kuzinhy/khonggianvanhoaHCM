import * as THREE from 'three';
import { OrbitControls } from './assets/OrbitControls.js';
import { modelConfig } from './model/config.js';
import { buildRoof } from './model/roofs.js';
import { enhanceMaterials, addDetails } from './model/details.js';
import { buildPotteryCluster } from './model/pottery.js';
import { mountTour } from './model/tour.js';
import { buildDisplayVehicles } from './model/vehicles.js';
import { mountInteriorVisit } from './model/visit.js';
import { buildLeftFacade } from './model/left-facade.js';
import { mountCompactUI } from './model/compact-ui.js';
import { buildExteriorUpgrade } from './model/exterior-upgrade.js';

const status=document.querySelector('#status');
try {
await document.fonts.load('600 32px HeritageVietnamese');
const urlParams=new URLSearchParams(window.location.search);
const isEmbed=urlParams.get('embed')==='1'||urlParams.get('compact')==='1';
if(isEmbed){document.body.classList.add('embed-mode');}
const scene=new THREE.Scene();
if(!isEmbed){scene.background=new THREE.Color('#eef4f8');scene.fog=new THREE.Fog('#eef4f8',65,140);}
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:isEmbed});
if(isEmbed){renderer.setClearColor(0x000000,0);}
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;document.querySelector('#scene').appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-label','Kéo để xoay mô hình Nhà truyền thống Thủ Dầu Một');
const camera=new THREE.PerspectiveCamera(39,innerWidth/innerHeight,.1,250);
const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,4.2,0);controls.enableDamping=true;controls.minDistance=4.5;controls.maxDistance=65;controls.maxPolarAngle=Math.PI/2-.025;controls.minPolarAngle=.22;controls.enablePan=false;controls.autoRotate=!matchMedia('(prefers-reduced-motion: reduce)').matches;controls.autoRotateSpeed=.65;
scene.add(new THREE.HemisphereLight(0xeaf5ff,0xa39a7e,2.5));const sun=new THREE.DirectionalLight(0xffe5be,3.6);sun.position.set(-15,26,18);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:1,far:85});sun.shadow.normalBias=.035;scene.add(sun);
const mat=(c,roughness=.85)=>new THREE.MeshStandardMaterial({color:c,roughness});const cream=mat('#edce8e'),trim=mat('#f8dfa5'),roofMat=mat('#a7482b'),tileMat=mat('#c36742'),wood=mat('#41271c'),glass=mat('#526a6c',.3),green=mat('#4d7250'),stone=mat('#7c8588'),paving=mat('#c7c6ba');
enhanceMaterials({stone,wood,paving},renderer);
function box(w,h,d,x,y,z,m,parent=scene){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
function rod(a,b,r,m,parent=scene){const v=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,v.length(),7),m);o.position.copy(new THREE.Vector3(...a).addScaledVector(v,.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());o.castShadow=true;parent.add(o);return o;}
if(!isEmbed){
  box(200,.15,200,0,-.3,0,mat('#eef4f8'));
  box(28,.42,28,0,0,1.5,stone);
  box(27.8,.14,27.8,0,.28,1.5,paving);
} else {
  // Chế độ nhúng: Thay thế hoàn toàn khối vuông 28m cạnh đen bằng đế bệ tròn kiến trúc trang nghiêm, tiệp màu nền
  const shadowGround = new THREE.Mesh(new THREE.CircleGeometry(22, 64), new THREE.ShadowMaterial({opacity:0.1}));
  shadowGround.rotation.x = -Math.PI/2;
  shadowGround.position.y = 0.002;
  shadowGround.receiveShadow = true;
  scene.add(shadowGround);

  const podiumMat = new THREE.MeshStandardMaterial({color: '#e2dacf', roughness: 0.65});
  const pavingMat = new THREE.MeshStandardMaterial({color: '#ede8df', roughness: 0.72});
  const basePodium = new THREE.Mesh(new THREE.CylinderGeometry(15.2, 15.6, 0.3, 64), podiumMat);
  basePodium.position.set(0, 0.15, 1.2);
  basePodium.receiveShadow = true;
  scene.add(basePodium);

  const topPaving = new THREE.Mesh(new THREE.CylinderGeometry(15.0, 15.0, 0.12, 64), pavingMat);
  topPaving.position.set(0, 0.33, 1.2);
  topPaving.receiveShadow = true;
  scene.add(topPaving);
}
// The veranda wraps a smaller enclosed ground-floor body.
box(16,1,12,0,.91,0,stone);box(12,3.95,8,0,3.15,0,cream);box(16,.18,12,0,1.5,0,trim);
function arch(w,h,t,m){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,h-w/2);s.absarc(0,h-w/2,w/2,Math.PI,0,true);s.lineTo(w/2,0);s.lineTo(w/2-t,0);s.lineTo(w/2-t,h-w/2);s.absarc(0,h-w/2,w/2-t,0,Math.PI,false);s.lineTo(-w/2+t,0);s.closePath();return new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:false,curveSegments:20}),m);}
function archPanel(w,h,m){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,h-w/2);s.absarc(0,h-w/2,w/2,Math.PI,0,true);s.lineTo(w/2,0);s.closePath();return new THREE.Mesh(new THREE.ShapeGeometry(s,20),m);}
function grille(w,h,x,y,z,parent=scene){box(w+.12,h+.12,.12,x,y,z,trim,parent);box(w,h,.14,x,y,z+.01,green,parent);const count=Math.floor(w/.23);const rings=new THREE.InstancedMesh(new THREE.TorusGeometry(.085,.018,4,12),trim,count*2);const dummy=new THREE.Object3D();for(let i=0;i<count;i++)for(let j=0;j<2;j++){dummy.position.set(x-w/2+.15+i*.23,y+(j-.5)*.21,z+.095);dummy.updateMatrix();rings.setMatrixAt(i*2+j,dummy.matrix);}parent.add(rings);}
function veranda(width,depth){const g=new THREE.Group();const n=Math.round(width/3);const spacing=width/n;for(let i=0;i<=n;i++){const x=-width/2+i*spacing;box(.38,3.8,.42,x,3.45,depth,cream,g);box(.57,.18,.6,x,1.75,depth,trim,g);box(.57,.18,.6,x,4.65,depth,trim,g);box(.65,.18,.67,x,4.85,depth,trim,g);}for(let i=0;i<n;i++){const x=-width/2+(i+.5)*spacing;const a=arch(spacing-.36,2.8,.14,trim);a.position.set(x,2.05,depth-.15);g.add(a);if(!(Math.abs(x)<1.7&&depth>0)){box(spacing-.4,.83,.28,x,2,depth,cream,g);grille(spacing-.7,.5,x,2.05,depth+.16,g);box(spacing,.13,.45,x,2.48,depth,trim,g);}}scene.add(g);return g;}
scene.add(buildLeftFacade({cream,trim,wood,green,stone},'front'));const back=veranda(15.4,5.65);back.rotation.y=Math.PI;const rightVeranda=veranda(11.3,7.7);rightVeranda.rotation.y=Math.PI/2;scene.add(buildLeftFacade({cream,trim,wood,green,stone}));
// Doors and timber shutters along the enclosed body.
for(const z of [-4.04,4.04])for(const x of [-3.8,0,3.8])box(x===0?2.2:1.4,2.8,.13,x,2.95,z,wood);
// Upper storey and its three arched bays on the main elevation.
box(12,3.8,8.5,0,7.25,0,cream);box(12.3,.18,8.8,0,5.45,0,trim);box(12.2,.15,8.7,0,9.13,0,trim);
function upperWindow(x,z,central=false,parent=scene){const w=central?2.55:1.8,h=2.4;const p=archPanel(w,h,central?glass:wood);p.position.set(x,6.2,z);parent.add(p);const a=arch(w+.22,h+.12,.12,trim);a.position.set(x,6.16,z-.04);parent.add(a);box(w,.1,.12,x,6.2,z+.1,wood,parent);if(central){for(const dx of [-.85,0,.85])box(.065,2.05,.1,x+dx,7.22,z+.09,wood,parent);for(const y of [6.9,7.65])box(w,.07,.1,x,y,z+.09,wood,parent);}else{box(.06,2.15,.08,x,7.28,z+.08,wood,parent);for(let i=0;i<18;i++){const slat=box(w-.12,.045,.08,x,6.32+i*.098,z+.07,wood,parent);slat.rotation.x=.28;}}grille(w,.45,x,5.84,z+.07,parent);}
for(const zSign of [1,-1]){const g=new THREE.Group();g.rotation.y=zSign===1?0:Math.PI;scene.add(g);for(const x of [-4,0,4])upperWindow(x,4.29,x===0,g);for(const x of [-5.8,-2,2,5.8]){box(.18,3.5,.18,x,7.27,4.3,trim,g);box(.35,.15,.24,x,8.92,4.3,trim,g);}}
for(const side of [-1,1]){const g=new THREE.Group();g.rotation.y=side*Math.PI/2;scene.add(g);for(const x of [-2.5,0,2.5])upperWindow(x,6.04,x===0,g);}
// Hipped roofs with rows of rounded terracotta tiles, visible from every side.
for(const config of modelConfig.roofs)scene.add(buildRoof(config,{roof:roofMat,tile:tileMat,trim,wood}));
addDetails({scene,box,rod,cream,trim,wood,stone});
scene.add(buildPotteryCluster());
const displayVehicles=buildDisplayVehicles();displayVehicles.visible=false;scene.add(displayVehicles);
scene.add(buildExteriorUpgrade({cream,trim,wood,stone}));
// Central stair and secondary side stair.
function entranceStair(name,rotation,width,offset=0){const group=new THREE.Group();group.name=name;group.rotation.y=rotation;const granite=new THREE.MeshStandardMaterial({color:'#a3aaa6',roughness:.8});for(let i=0;i<5;i++)box(width,.23,2.2-i*.35,0,.46+i*.23,6.75+offset-i*.175,granite,group);scene.add(group);return group;}
entranceStair('Bậc thềm chính giữa mặt tiền',0,4.5);
entranceStair('Bậc thềm mặt đối diện, đã căn giữa ô cửa',Math.PI,4.5);
entranceStair('Bậc thềm giữa mặt bên theo ảnh góc',-Math.PI/2,3.1,2);
// The side doorway and flanking shutters are built in left-facade.js.
// Painted sign, using a local canvas to retain Vietnamese accents.
const c=document.createElement('canvas');c.width=2048;c.height=480;const cx=c.getContext('2d');cx.fillStyle='#eee5d4';cx.fillRect(0,0,c.width,c.height);cx.strokeStyle='#977749';cx.lineWidth=10;cx.strokeRect(12,12,2024,456);cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle='#775218';cx.font='600 142px HeritageVietnamese';cx.fillText(modelConfig.signLines[0].normalize('NFC'),1024,180,1880);cx.fillStyle='#7c2820';cx.font='600 87px HeritageVietnamese';cx.fillText(modelConfig.signLines[1].normalize('NFC'),1024,346,1880);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());const sign=new THREE.Mesh(new THREE.PlaneGeometry(4.9,1.15),new THREE.MeshBasicMaterial({map:tex}));sign.name='Bảng tên tiếng Việt';sign.position.set(0,6.08,4.48);scene.add(sign);
// Forecourt, low fence, and restrained planting remain outside the house silhouette.
sign.geometry.dispose();sign.geometry=new THREE.PlaneGeometry(4.9,.8);sign.position.y=6.24;
cx.fillStyle='#684232';cx.fillRect(0,0,2048,480);cx.strokeStyle='#ddc48b';cx.lineWidth=8;cx.strokeRect(8,8,2032,464);cx.fillStyle='#ffe6a6';cx.font='600 142px HeritageVietnamese';cx.fillText(modelConfig.signLines[0],1024,180,1880);cx.font='600 112px HeritageVietnamese';cx.fillText(modelConfig.signLines[1],1024,346,1880);tex.needsUpdate=true;
for(const side of [-1,1]){box(9.2,.48,.35,side*7.5,.6,12.2,cream);for(let i=0;i<33;i++)box(.045,.8,.045,side*7.5-4.45+i*.28,1.24,12.2,trim);box(9.2,.06,.06,side*7.5,1.57,12.2,trim);box(9.2,.06,.06,side*7.5,.94,12.2,trim);for(const dx of [-4.65,4.65]){box(.4,1.42,.4,side*7.5+dx,1.01,12.2,cream);box(.52,.12,.52,side*7.5+dx,1.78,12.2,trim);}}
const leafMats=[mat('#627b40'),mat('#76924f'),mat('#527649')];function shrub(x,z,size){const o=new THREE.Mesh(new THREE.IcosahedronGeometry(size,1),leafMats[Math.abs(Math.round(x*3+z))%3]);o.position.set(x,.55+size*.6,z);o.scale.y=.65;o.castShadow=true;scene.add(o);}for(const side of [-1,1]){box(2.2,.15,7,side*10,.45,0,mat('#8b9679'));for(let j=0;j<11;j++)shrub(side*10,-3+j*.6,.42);rod([side*9.8,.4,-4],[side*9.6,5.9,-4.3],.17,wood);for(let j=0;j<6;j++){const a=j*Math.PI/3;const end=[side*9.6+Math.cos(a)*1.5,6.2+Math.sin(a)*.4,-4.3+Math.sin(a)*1.5];rod([side*9.6,4.5,-4.3],end,.065,wood);const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.3,1),leafMats[j%3]);crown.position.set(...end);crown.scale.y=.65;crown.castShadow=true;scene.add(crown);}}
function reset(){camera.position.set(innerWidth<700?31:25,19,31);controls.target.set(0,4.2,0);controls.update();}reset();
// Clear a direct approach to the newly confirmed side entrance.
for(const object of scene.children)if(object.isMesh&&object.geometry?.type==='IcosahedronGeometry'&&object.position.x< -9&&object.position.y<1.5&&Math.abs(object.position.z)<2)object.visible=false;
box(3.8,.035,3.4,-10.1,.385,0,paving);
const rotate=document.querySelector('#rotate');function sync(){rotate.textContent=controls.autoRotate?'Tạm dừng xoay':'Tự xoay 360°';rotate.setAttribute('aria-pressed',String(controls.autoRotate));}sync();rotate.onclick=()=>{controls.autoRotate=!controls.autoRotate;sync();};document.querySelector('#front').onclick=()=>{controls.autoRotate=false;camera.position.set(0,10,35);controls.target.set(0,4.3,0);controls.update();sync();};document.querySelector('#reset').onclick=reset;
function zoom(f){const v=camera.position.clone().sub(controls.target);v.setLength(THREE.MathUtils.clamp(v.length()*f,controls.minDistance,controls.maxDistance));camera.position.copy(controls.target).add(v);controls.update();}document.querySelector('#zoom-in').onclick=()=>zoom(.85);document.querySelector('#zoom-out').onclick=()=>zoom(1.18);
const full=document.querySelector('#fullscreen');if(!document.documentElement.requestFullscreen)full.hidden=true;full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{full.textContent='Không hỗ trợ';}};document.addEventListener('fullscreenchange',()=>full.textContent=document.fullscreenElement?'Thu màn hình':'Toàn màn hình');
const tour=mountTour(camera,controls);
const visit=mountInteriorVisit({scene,camera,controls,tour});
mountCompactUI();
const vehicleToggle=document.createElement('button');vehicleToggle.textContent='Hiện xe trưng bày';vehicleToggle.setAttribute('aria-pressed','false');vehicleToggle.onclick=()=>{displayVehicles.visible=!displayVehicles.visible;vehicleToggle.textContent=displayVehicles.visible?'Ẩn xe trưng bày':'Hiện xe trưng bày';vehicleToggle.setAttribute('aria-pressed',String(displayVehicles.visible));};document.querySelector('.controls').append(vehicleToggle);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});let last=0;renderer.setAnimationLoop(time=>{const dt=last?Math.min((time-last)/1000,.1):0;last=time;if(!visit.active)tour.update(dt);visit.update(dt,time);const fov=visit.active?76:tour.fieldOfView;if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix();}controls.update(dt);renderer.render(scene,camera);});status.textContent='';
renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();status.textContent='Không gian 3D bị gián đoạn. Hãy tải lại trang.';});
}catch(e){console.error(e);status.textContent='Không thể mở 3D. Hãy thử trình duyệt Chrome hoặc Edge có bật tăng tốc đồ họa.';}
