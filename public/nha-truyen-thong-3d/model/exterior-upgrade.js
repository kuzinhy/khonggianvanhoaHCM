import * as THREE from 'three';

// Details interpreted from the six owner-supplied photographs dated 26 Nov 2026.
// Geometry is illustrative; no surveyed dimensions or artifact identity are inferred.
export function buildExteriorUpgrade({cream,trim,wood,stone}){
 const group=new THREE.Group();group.name='Chi tiết ngoại thất theo ảnh ngày 26/11/2026';
 const ceramic=new THREE.MeshStandardMaterial({color:'#73432a',roughness:.65}),black=new THREE.MeshStandardMaterial({color:'#242a28',roughness:.5}),brass=new THREE.MeshStandardMaterial({color:'#a68a50',metalness:.65,roughness:.36});
 function box(w,h,d,x,y,z,m,p=group){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}
 function beam(a,b,w,h,m,p=group){const v=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));const o=box(w,v.length(),h,0,0,0,m,p);o.position.copy(new THREE.Vector3(...a).addScaledVector(v,.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o;}
 function floorTexture(){const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');ctx.fillStyle='#eee7d2';ctx.fillRect(0,0,512,512);ctx.strokeStyle='#3d4240';ctx.lineWidth=10;ctx.strokeRect(4,4,504,504);ctx.save();ctx.translate(256,256);for(let k=0;k<4;k++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(0,-34);ctx.bezierCurveTo(-92,-92,-91,-198,0,-214);ctx.bezierCurveTo(91,-198,92,-92,0,-34);ctx.stroke();ctx.beginPath();ctx.moveTo(0,-65);ctx.bezierCurveTo(-43,-108,-56,-150,0,-160);ctx.bezierCurveTo(56,-150,43,-108,0,-65);ctx.fillStyle='#4d514b';ctx.fill();ctx.beginPath();ctx.arc(170,170,51,0,Math.PI*2);ctx.stroke();}ctx.beginPath();ctx.arc(0,0,28,0,Math.PI*2);ctx.stroke();ctx.restore();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
 const pattern=floorTexture();function strip(w,d,x,z){const t=pattern.clone();t.repeat.set(w/.42,d/.42);const m=new THREE.MeshStandardMaterial({map:t,roughness:.38});const floor=box(w,.035,d,x,1.603,z,m);floor.name='Nền gạch hoa hành lang — diễn họa theo ảnh';}
 strip(15.5,1.55,0,4.82);strip(15.5,1.55,0,-4.82);strip(1.65,8,-6.86,0);strip(1.65,8,6.86,0);
 // Exposed rafters and tie beams beneath the lower roof.
 for(const side of [-1,1]){
   for(let x=-7.5;x<7.6;x+=.55)beam([x,5.56,side*4.12],[x,5.02,side*6.42],.065,.1,wood);
   for(const x of [-7.4,-4.1,0,4.1,7.4]){beam([x,4.92,side*4.08],[x,4.92,side*5.8],.15,.19,wood);beam([x,4.95,side*5.58],[x,5.4,side*4.18],.1,.13,wood);}
   for(const z of [-4.8,-2.4,0,2.4,4.8])beam([side*6.1,4.93,z],[side*8.55,4.93,z],.15,.17,wood);
   for(let z=-5.4;z<5.5;z+=.55)beam([side*6.1,5.52,z],[side*8.5,5.01,z],.065,.1,wood);
 }
 // Brass shutter bolts, matching the tall vertical fittings seen in close-ups.
 for(const side of [-1,1])for(const z of [-2.89,2.89]){beam([side*6.3,2.35,z],[side*6.3,3.95,z],.025,.025,brass);for(const y of [2.35,3.95])box(.05,.075,.09,side*6.3,y,z,brass);}
 // Hanging lanterns and the small floodlights under the front eaves.
 const lanternGlass=new THREE.MeshPhysicalMaterial({color:'#d9d8bf',transparent:true,opacity:.45,roughness:.2});
 for(const x of [-1.63,1.63]){box(.13,.12,.13,x,4.11,4.4,black);beam([x,4.12,4.4],[x,4.12,4.7],.025,.025,black);const light=new THREE.Mesh(new THREE.CylinderGeometry(.09,.065,.28,12),lanternGlass);light.position.set(x,3.86,4.7);group.add(light);for(const y of [3.69,4.03]){const ring=new THREE.Mesh(new THREE.TorusGeometry(.105,.014,6,20),black);ring.rotation.x=Math.PI/2;ring.position.set(x,y,4.7);group.add(ring);}for(const dx of [-.08,.08])beam([x+dx,3.7,4.7],[x+dx,4.02,4.7],.014,.014,black);}
 for(const x of [-6.5,6.5]){const light=box(.34,.08,.24,x,4.9,5.85,black);light.rotation.x=.35;box(.26,.025,.17,x,4.85,5.9,new THREE.MeshStandardMaterial({color:'#d0d2c0'}));}
 // Terracotta exhibit deck and a wooden hopper/drum display, visible in the new photo.
 const deck=new THREE.Group();deck.name='Khu trưng bày gỗ bên phải theo ảnh — chưa xác định tên hiện vật';deck.position.set(5.25,.4,7.35);group.add(deck);box(4.2,.28,3.9,0,.14,0,stone,deck);box(4.15,.04,3.85,0,.3,0,ceramic,deck);
 for(let x=-2;x<=2;x+=.48)box(.018,.012,3.85,x,.325,0,trim,deck);for(let z=-1.8;z<=1.9;z+=.48)box(4.1,.012,.018,0,.325,z,trim,deck);
 const machine=new THREE.Group();machine.name='Hiện vật gỗ phỏng dựng theo hình dáng ảnh';machine.position.set(.2,.34,-.4);deck.add(machine);
 const drum=new THREE.Mesh(new THREE.CylinderGeometry(.65,.65,.7,40),wood);drum.rotation.z=Math.PI/2;drum.position.y=1;machine.add(drum);for(const x of [-.4,.4]){box(.11,1.6,.1,x,.8,.46,wood,machine);box(.11,1.6,.1,x,.8,-.46,wood,machine);box(.1,.12,1.5,x,.48,0,wood,machine);}box(1.3,.12,.15,0,1, .45,wood,machine);
 const hopper=new THREE.Mesh(new THREE.CylinderGeometry(.75,.22,.5,4,1,true),new THREE.MeshStandardMaterial({color:'#3c3024',side:THREE.DoubleSide,roughness:.9}));hopper.rotation.y=Math.PI/4;hopper.position.set(-.46,1.85,0);machine.add(hopper);box(1.9,.08,.22,0,.96,.57,wood,machine);
 for(const side of [-1,1])for(let i=0;i<6;i++){const x=side*1.55,z=-1.4+i*.48;box(.24,.27,.24,x,.47,z,black,deck);for(let j=0;j<3;j++){const a=j*2.2+i;beam([x,.55,z],[x+Math.cos(a)*.13,1.3+j*.19,z+Math.sin(a)*.13],.012,.012,new THREE.MeshStandardMaterial({color:'#69754a'}),deck);}}
 // Gold ribbed planters beside the front stair, with a clear central route.
 for(const x of [-2.9,2.9]){const p=new THREE.Group();p.position.set(x,.4,8);p.name='Chậu trang trí nan vàng cạnh bậc';group.add(p);for(let i=0;i<28;i++){const a=i*Math.PI/14;const pts=[new THREE.Vector3(Math.cos(a)*.28,0,Math.sin(a)*.28),new THREE.Vector3(Math.cos(a)*.42,.32,Math.sin(a)*.42),new THREE.Vector3(Math.cos(a)*.2,.85,Math.sin(a)*.2),new THREE.Vector3(Math.cos(a)*.39,1.12,Math.sin(a)*.39)];p.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),12,.012,5,false),brass));}}
 return group;
}
