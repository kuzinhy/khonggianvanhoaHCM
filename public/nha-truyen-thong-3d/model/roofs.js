import * as THREE from 'three';
import { modelConfig } from './config.js';

export function buildRoof(config, materials) {
  const { width:w, depth:d, height:y, rise, name }=config;
  const group=new THREE.Group();group.name=name;
  const a=w/2,b=d/2,r=(w-d)/2;
  const points=[[-a,y,-b],[a,y,-b],[a,y,b],[-a,y,b],[-r,y+rise,0],[r,y+rise,0]];
  const faces=[[0,1,5],[0,5,4],[3,4,5],[3,5,2],[0,4,3],[1,2,5]];
  const coords=[];for(const f of faces)for(const i of [...f].reverse())coords.push(...points[i]);
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));geometry.computeVertexNormals();
  const surface=new THREE.Mesh(geometry,materials.roof);surface.name='Mặt mái kín';surface.castShadow=true;surface.receiveShadow=true;group.add(surface);
  const undersideMaterial=materials.roof.clone();undersideMaterial.side=THREE.BackSide;undersideMaterial.color.set('#885437');const underside=new THREE.Mesh(geometry,undersideMaterial);underside.name='Mặt dưới ngói lộ thiên';underside.receiveShadow=true;group.add(underside);
  const transforms=[];const dummy=new THREE.Object3D(),up=new THREE.Vector3(0,1,0);
  const {width:tw,length:tl,radius}=modelConfig.tile;
  function tile(a,b){const start=new THREE.Vector3(...a),v=new THREE.Vector3(...b).sub(start);dummy.position.copy(start).addScaledVector(v,.5);dummy.quaternion.setFromUnitVectors(up,v.clone().normalize());dummy.scale.set(1,v.length(),1);dummy.updateMatrix();transforms.push(dummy.matrix.clone());}
  const rows=Math.ceil(Math.hypot(b,rise)/tl);
  for(const side of [-1,1])for(let row=0;row<rows;row++){
    const t0=row/rows,t1=Math.min((row+1.12)/rows,1),t=(t0+t1)/2;
    const extent=a-(a-r)*t;
    for(let x=-extent+tw/2;x<extent;x+=tw){
      const x0=x/(a-(a-r)*t)*(a-(a-r)*t0),x1=x/(a-(a-r)*t)*(a-(a-r)*t1);
      tile([x0,y+rise*t0+.045,side*b*(1-t0)],[x1,y+rise*t1+.045,side*b*(1-t1)]);
    }
  }
  for(const side of [-1,1])for(let row=0;row<rows;row++){
    const t0=row/rows,t1=Math.min((row+1.12)/rows,1),t=(t0+t1)/2;
    const extent=b*(1-t);for(let z=-extent+tw/2;z<extent;z+=tw){
      tile([side*(a-(a-r)*t0),y+rise*t0+.045,z*(1-t0)/(1-t)],[side*(a-(a-r)*t1),y+rise*t1+.045,z*(1-t1)/(1-t)]);
    }
  }
  const tiles=new THREE.InstancedMesh(new THREE.CylinderGeometry(radius,radius*1.1,1,7),materials.tile,transforms.length);tiles.name='Ngói đất nung xếp lớp';tiles.castShadow=true;tiles.receiveShadow=true;
  const color=new THREE.Color();transforms.forEach((matrix,i)=>{tiles.setMatrixAt(i,matrix);color.setHSL(.035+(i%7)*.002,.51,.34+(i%11)*.008);tiles.setColorAt(i,color);});group.add(tiles);
  function beam(a,b,radius,material){const v=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));const m=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,v.length(),10),material);m.position.copy(new THREE.Vector3(...a).addScaledVector(v,.5));m.quaternion.setFromUnitVectors(up,v.normalize());m.castShadow=true;group.add(m);}
  beam([-r,y+rise+.08,0],[r,y+rise+.08,0],.13,materials.tile);
  for(const x of [-a,a])for(const z of [-b,b]){beam([x,y+.07,z],[Math.sign(x)*r,y+rise+.08,0],.1,materials.tile);const finial=new THREE.Mesh(new THREE.TorusGeometry(.17,.04,8,20,Math.PI*1.6),materials.trim);finial.position.set(x,y+.24,z);group.add(finial);}
  // Fascia and evenly spaced exposed timber rafter ends.
  for(const side of [-1,1])for(let x=-a+.3;x<a;x+=.6){const bracket=new THREE.Mesh(new THREE.BoxGeometry(.12,.18,.38),materials.wood);bracket.position.set(x,y-.14,side*(b-.13));group.add(bracket);}
  for(const side of [-1,1]){const fascia=new THREE.Mesh(new THREE.BoxGeometry(w,.16,.15),materials.wood);fascia.position.set(0,y-.08,side*b);group.add(fascia);}
  if(name==='Mái tầng trên'){
    const crest=new THREE.Group();crest.name='Dải trang trí bờ nóc, phỏng theo ảnh';
    function block(w,h,d,x,dy,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),materials.trim);m.position.set(x,dy,z);crest.add(m);}
    block(3.35,.18,.15,0,y+rise+.19,0);block(3.1,.1,.2,0,y+rise+.33,0);block(.45,.38,.22,0,y+rise+.5,0);
    for(const x of [-1.55,1.55]){const scroll=new THREE.Mesh(new THREE.TorusGeometry(.15,.04,8,24,Math.PI*1.6),materials.trim);scroll.position.set(x,y+rise+.48,0);crest.add(scroll);}
    const shape=new THREE.Shape();shape.moveTo(-.2,0);shape.quadraticCurveTo(-.33,.22,-.12,.39);shape.quadraticCurveTo(-.15,.59,0,.78);shape.quadraticCurveTo(.15,.59,.12,.39);shape.quadraticCurveTo(.33,.22,.2,0);shape.closePath();const finial=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.12,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2,steps:1}),materials.trim);finial.position.set(0,y+rise+.57,-.06);crest.add(finial);group.add(crest);
  }
  // Plain circular tile ends, deliberately without carved flowers or scrolls.
  const endTransforms=[],endDummy=new THREE.Object3D();
  for(const side of [-1,1]){
    for(let x=-a+.12;x<a;x+=tw){endDummy.position.set(x,y+.025,side*(b+.012));endDummy.rotation.set(Math.PI/2,0,0);endDummy.updateMatrix();endTransforms.push(endDummy.matrix.clone());}
    for(let z=-b+.12;z<b;z+=tw){endDummy.position.set(side*(a+.012),y+.025,z);endDummy.rotation.set(0,0,Math.PI/2);endDummy.updateMatrix();endTransforms.push(endDummy.matrix.clone());}
  }
  const plainEnds=new THREE.InstancedMesh(new THREE.CylinderGeometry(.064,.064,.022,16),materials.tile,endTransforms.length);plainEnds.name='Đầu ngói tròn trơn đơn giản';endTransforms.forEach((matrix,i)=>plainEnds.setMatrixAt(i,matrix));group.add(plainEnds);
  return group;
}
