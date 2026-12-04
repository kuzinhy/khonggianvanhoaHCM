import * as THREE from 'three';

// Profile study from IMG_20261126_142323; decorative curves are approximations.
export function buildRoofCloseup(w,d,y,{trim,tile}){
 const group=new THREE.Group();group.name='Đầu ngói và trang trí cuộn theo ảnh cận';
 const transforms=[],dummy=new THREE.Object3D();
 for(const side of [-1,1]){
   for(let x=-w/2+.18;x<w/2;x+=.24){dummy.position.set(x,y+.025,side*(d/2+.015));dummy.rotation.set(Math.PI/2,0,0);dummy.updateMatrix();transforms.push(dummy.matrix.clone());}
   for(let z=-d/2+.18;z<d/2;z+=.24){dummy.position.set(side*(w/2+.015),y+.025,z);dummy.rotation.set(0,0,Math.PI/2);dummy.updateMatrix();transforms.push(dummy.matrix.clone());}
 }
 const caps=new THREE.InstancedMesh(new THREE.CylinderGeometry(.088,.088,.028,20),tile,transforms.length);caps.name='Mặt tròn đầu ngói';transforms.forEach((m,i)=>caps.setMatrixAt(i,m));group.add(caps);
 // A recessed-looking flower on each terminal disc, rendered in one instanced batch.
 const flowerMatrices=[];for(const matrix of transforms){for(let k=0;k<5;k++){const p=new THREE.Object3D();const a=k*Math.PI*2/5;p.position.set(Math.cos(a)*.027,.018,Math.sin(a)*.027);p.rotation.x=Math.PI/2;p.scale.set(.75,1,1);p.updateMatrix();flowerMatrices.push(matrix.clone().multiply(p.matrix));}}
 const engraving=new THREE.InstancedMesh(new THREE.TorusGeometry(.019,.004,4,9),new THREE.MeshStandardMaterial({color:'#7d3824',roughness:.9}),flowerMatrices.length);flowerMatrices.forEach((m,i)=>engraving.setMatrixAt(i,m));group.add(engraving);
 function motif(x,z,rotation){const ornament=new THREE.Group();ornament.name='Mảng trang trí cuộn — đường nét phỏng theo ảnh';ornament.position.set(x,y+.13,z);ornament.rotation.y=rotation;group.add(ornament);
   const base=new THREE.Mesh(new THREE.BoxGeometry(1.2,.12,.15),trim);base.position.y=.05;ornament.add(base);
   const paths=[
    [[-.58,.12],[-.55,.55],[-.56,.84],[-.34,.79],[-.18,.63],[-.18,.28],[-.43,.24],[-.44,.43],[-.29,.49]],
    [[-.12,.1],[.02,.31],[-.05,.61],[.12,.68],[.31,.55],[.27,.34],[.44,.21],[.58,.29],[.51,.5]],
    [[-.56,.84],[-.62,.92],[-.59,1.02],[-.45,.94],[-.34,.89]],
    [[.08,.63],[.2,.79],[.32,.69],[.4,.73],[.49,.64],[.42,.54]]
   ];for(const path of paths){const curve=new THREE.CatmullRomCurve3(path.map(([u,v])=>new THREE.Vector3(u,v,0)));const line=new THREE.Mesh(new THREE.TubeGeometry(curve,48,.04,7,false),trim);line.castShadow=true;ornament.add(line);}
   for(const [u,v]of[[.05,.44],[.25,.25]]){const ring=new THREE.Mesh(new THREE.TorusGeometry(.055,.02,6,20),trim);ring.position.set(u,v,.005);ornament.add(ring);}
 }
 for(const side of [-1,1])for(const x of [-w/2+.8,w/2-.8])motif(x,side*(d/2-.25),side===1?0:Math.PI);
 return group;
}

export function buildArchedWindow(w,h,central,{wood,glass,trim}){
 const group=new THREE.Group();group.name=central?'Cửa kính vòm chia ô':'Cửa chớp ba cánh và ô vòm';const a=w/2,spring=h-a;
 function box(w,h,d,x,y,z,m){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;group.add(o);return o;}
 const opening=new THREE.Shape();opening.moveTo(-a,0);opening.lineTo(-a,spring);opening.absarc(0,spring,a,Math.PI,0,true);opening.lineTo(a,0);opening.closePath();const panel=new THREE.Mesh(new THREE.ShapeGeometry(opening,32),central?glass:wood);group.add(panel);
 function top(x){return spring+Math.sqrt(Math.max(0,a*a-x*x));}
 // Timber jambs and a moulded arched frame.
 for(const x of [-a,a])box(.07,spring,.12,x,spring/2,.06,wood);box(w,.075,.14,0,.03,.07,wood);
 for(const material of [wood,trim]){const radius=a+(material===trim?.11:0),thickness=material===trim?.045:.035;const curve=new THREE.EllipseCurve(0,spring,radius,radius,0,Math.PI,false,0);const pts=curve.getPoints(48).map(p=>new THREE.Vector3(p.x,p.y,material===trim?.01:.07));group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),48,thickness,8,false),material));}
 if(central){for(const x of [-w/4,0,w/4])box(.05,top(x)-.07,.1,x,(top(x)-.07)/2,.09,wood);for(const yy of [.65,1.3,spring])box(w-.06,.055,.1,0,yy,.09,wood);}
 else{const bays=3,pitch=w/bays;for(let i=0;i<bays;i++){const center=-a+pitch*(i+.5),divider=center-pitch/2;box(.045,top(divider)-.03,.12,divider,(top(divider)-.03)/2,.075,wood);for(let yy=.1;yy<h-.05;yy+=.084){const edge=yy<=spring?a:Math.sqrt(Math.max(0,a*a-(yy-spring)**2));const left=Math.max(-edge+.045,center-pitch/2+.045),right=Math.min(edge-.045,center+pitch/2-.045);if(right-left>.045){const slat=box(right-left,.025,.075,(left+right)/2,yy,.08,wood);slat.rotation.x=.25;}}}box(w,.075,.13,0,spring,.1,wood);for(const x of [-w/6,w/6])box(.048,spring-.08,.13,x,spring/2,.12,wood);}
 return group;
}
