import * as THREE from 'three';

// Display props reconstructed from reference photos, with estimated dimensions.
export function buildDisplayVehicles(){
 const root=new THREE.Group();root.name='Phương tiện trưng bày theo ảnh';
 const paint=new THREE.MeshStandardMaterial({color:'#eeeae0',roughness:.4}),red=new THREE.MeshStandardMaterial({color:'#8d3029'}),blue=new THREE.MeshStandardMaterial({color:'#254866',metalness:.4,roughness:.4}),rubber=new THREE.MeshStandardMaterial({color:'#202323'}),metal=new THREE.MeshStandardMaterial({color:'#aaaeb0',metalness:.75,roughness:.27}),wood=new THREE.MeshStandardMaterial({color:'#3b281b',roughness:.65}),tan=new THREE.MeshStandardMaterial({color:'#b4a080'}),window=new THREE.MeshStandardMaterial({color:'#a8c6ce',transparent:true,opacity:.35,roughness:.15,side:THREE.DoubleSide});
 function mesh(geometry,material,parent,x,y,z){const o=new THREE.Mesh(geometry,material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 const box=(p,w,h,d,x,y,z,m)=>mesh(new THREE.BoxGeometry(w,h,d),m,p,x,y,z);
 function rod(p,a,b,r,m){const v=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));const o=mesh(new THREE.CylinderGeometry(r,r,v.length(),10),m,p,0,0,0);o.position.copy(new THREE.Vector3(...a).addScaledVector(v,.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o;}
 function wheel(p,x,y,z,r,spokes=false){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);const tyre=mesh(new THREE.TorusGeometry(r,spokes?.045:.09,10,40),spokes?wood:rubber,g,0,0,0);tyre.rotation.y=Math.PI/2;const hub=mesh(new THREE.CylinderGeometry(.09,.09,.18,14),spokes?wood:metal,g,0,0,0);hub.rotation.z=Math.PI/2;if(spokes){for(let i=0;i<12;i++){const a=i*Math.PI/6;rod(g,[0,0,0],[0,Math.sin(a)*r,Math.cos(a)*r],.022,wood);}}else{const rim=mesh(new THREE.CylinderGeometry(r*.57,r*.57,.13,24),red,g,0,0,0);rim.rotation.z=Math.PI/2;}return g;}
 const lam=new THREE.Group();lam.name='Xe lam trắng đỏ xanh';lam.position.set(-7.05,.4,7.18);lam.rotation.y=-.14;lam.userData.evidence='Theo các ảnh xe lam; kích thước và cấu tạo phần khuất là ước lượng';root.add(lam);
 box(lam,1.45,.16,2.9,0,.52,0,red);box(lam,1.36,.42,1.7,0,.83,-.47,paint);box(lam,1.44,.08,1.8,0,2.05,-.49,red);box(lam,1.42,.08,1.85,0,2.12,-.5,paint);
 for(const side of [-1,1]){wheel(lam,side*.68,.39,-.83,.31);box(lam,.12,.18,1.5,side*.57,1.14,-.5,tan);for(const z of [-1.25,-.45,.34])rod(lam,[side*.66,1.02,z],[side*.66,2.03,z],.025,blue);for(const y of [1.32,1.57])rod(lam,[side*.66,y,-1.3],[side*.66,y,.35],.018,metal);}
 box(lam,1.26,.25,.38,0,.94,.55,tan);box(lam,1.27,.7,.08,0,1.05,1.04,paint);box(lam,1.18,.57,.055,0,1.66,1.11,window);box(lam,1.34,.09,.72,0,2.01,.91,paint);
 for(const side of [-1,1]){rod(lam,[side*.62,1.31,1.12],[side*.58,1.97,1.1],.033,paint);rod(lam,[side*.61,1.3,.51],[side*.59,1.98,.59],.028,blue);const light=mesh(new THREE.CylinderGeometry(.13,.13,.09,24),metal,lam,side*.43,.86,1.13);light.rotation.x=Math.PI/2;const lens=mesh(new THREE.CircleGeometry(.105,24),new THREE.MeshStandardMaterial({color:'#fff2c3',emissive:'#9b8a61',emissiveIntensity:.15}),lam,side*.43,.86,1.18);}
 box(lam,.22,.33,.025,0,1.08,1.1,blue);wheel(lam,0,.37,1.2,.33);const mudguard=mesh(new THREE.SphereGeometry(.37,24,12,0,Math.PI*2,0,Math.PI/2),paint,lam,0,.4,1.2);mudguard.scale.set(.65,1,1.2);rod(lam,[-.25,1.31,.83],[.25,1.31,.83],.03,rubber);rod(lam,[0,.6,1.1],[0,1.28,.84],.035,metal);
 for(const side of [-1,1]){rod(lam,[side*.58,1.62,1.08],[side*.83,1.72,1.11],.014,metal);const mirror=mesh(new THREE.SphereGeometry(.09,12,8),metal,lam,side*.83,1.72,1.11);mirror.scale.set(1,1.25,.25);}
 for(const x of [-.57,.57]){rod(lam,[x,2.2,-1.23],[x,2.2,.27],.02,blue);for(const z of [-1.23,-.5,.27])rod(lam,[x,2.12,z],[x,2.3,z],.018,blue);rod(lam,[x,2.3,-1.23],[x,2.3,.27],.02,blue);}for(const z of [-1.23,.27])rod(lam,[-.57,2.3,z],[.57,2.3,z],.02,blue);
 // Carriage on a distinct raised exhibit base, to the right of the steps.
 const cart=new THREE.Group();cart.name='Xe ngựa gỗ và ngựa trưng bày';cart.position.set(5.25,.39,6.76);cart.rotation.y=.23;cart.userData.evidence='Theo ảnh xe ngựa; hình học phỏng dựng có thể thay riêng';root.add(cart);
 box(cart,3.15,.2,4.3,0,.1,0,new THREE.MeshStandardMaterial({color:'#6b756f'}));box(cart,3,.06,4.15,0,.23,0,new THREE.MeshStandardMaterial({color:'#96633e'}));
 const carriage=new THREE.Group();carriage.position.set(0,.28,-.87);cart.add(carriage);for(const side of [-1,1])wheel(carriage,side*.72,.66,0,.61,true);rod(carriage,[-.8,.66,0],[.8,.66,0],.055,wood);box(carriage,1.34,.14,1.5,0,.87,0,wood);
 for(const side of [-1,1]){box(carriage,.09,.49,1.4,side*.64,1.15,-.1,wood);for(const z of [-.65,.57])rod(carriage,[side*.63,1.22,z],[side*.63,2.12,z],.035,wood);rod(carriage,[side*.63,1.83,-.65],[side*.63,1.83,.57],.035,wood);}
 box(carriage,1.23,.4,.09,0,1.3,-.68,wood);box(carriage,1.16,.12,.39,0,1.1,-.39,tan);box(carriage,1.18,.35,.08,0,1.29,-.58,wood);
 // Gently arched barrel canopy.
 const verts=[],indices=[];for(let j=0;j<=16;j++){const x=-.81+j/16*1.62,y=2.12+.24*Math.sin(j/16*Math.PI);verts.push(x,y,-.86,x,y,.82);if(j<16){const k=j*2;indices.push(k,k+1,k+2,k+1,k+3,k+2);}}const canopyGeo=new THREE.BufferGeometry();canopyGeo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));canopyGeo.setIndex(indices);canopyGeo.computeVertexNormals();const canopyMat=wood.clone();canopyMat.side=THREE.DoubleSide;mesh(canopyGeo,canopyMat,carriage,0,0,0);
 for(const side of [-1,1])rod(cart,[side*.53,1.02,-.3],[side*.49,1.03,1.53],.045,wood);
 const horse=new THREE.Group();horse.name='Ngựa gỗ nâu, bờm và bộ dây cương';horse.position.set(0,.29,1.03);cart.add(horse);const brown=new THREE.MeshStandardMaterial({color:'#683a27',roughness:.38}),mane=new THREE.MeshStandardMaterial({color:'#241b18'}),white=new THREE.MeshStandardMaterial({color:'#ddd9cc'});
 function oval(p,x,y,z,sx,sy,sz,m){const o=mesh(new THREE.SphereGeometry(1,20,14),m,p,x,y,z);o.scale.set(sx,sy,sz);return o;}
 oval(horse,0,1.25,-.05,.36,.43,.7,brown);oval(horse,0,1.37,.43,.31,.39,.29,brown);const neck=oval(horse,0,1.73,.56,.22,.56,.25,brown);neck.rotation.x=-.34;const head=oval(horse,0,2.13,.76,.2,.29,.32,brown);head.rotation.x=-.4;oval(horse,0,2.01,1.02,.19,.16,.21,brown);
 for(const side of [-1,1]){const ear=mesh(new THREE.ConeGeometry(.075,.29,12),brown,horse,side*.13,2.47,.65);ear.rotation.z=-side*.2;oval(horse,side*.185,2.2,.88,.032,.034,.025,mane);oval(horse,side*.17,2.02,1.16,.025,.019,.014,mane);}
 for(const [x,z]of[[-.24,.39],[.24,.39],[-.25,-.48],[.25,-.48]]){const kneeZ=z+(z>0?.06:-.09);rod(horse,[x,1.19,z],[x,.6,kneeZ],.085,brown);rod(horse,[x,.6,kneeZ],[x,.12,z+.09],.052,brown);rod(horse,[x,.12,z+.09],[x,.32,z+.07],.055,white);box(horse,.14,.12,.2,x,.075,z+.12,mane);}
 for(let i=0;i<10;i++)oval(horse,0,1.54+i*.077,.28+i*.036,.045,.09,.085,mane);
 const tail=rod(horse,[0,1.45,-.63],[.1,.64,-.84],.065,mane);tail.rotation.z=.1;
 for(const y of [1.96,2.18]){const strap=mesh(new THREE.TorusGeometry(.215,.018,6,32),mane,horse,0,y,.88);strap.rotation.x=Math.PI/2;strap.scale.z=1.4;}
 const collar=mesh(new THREE.TorusGeometry(.31,.04,7,32),mane,horse,0,1.54,.45);collar.rotation.x=.3;collar.scale.y=1.2;for(const side of [-1,1])rod(cart,[side*.2,2.21,1.85],[side*.56,1.6,-.75],.013,mane);
 // User-requested display scale, with positions kept independent of geometry.
 lam.scale.setScalar(.75);lam.position.z=8.15;
 cart.scale.setScalar(.75);cart.position.z=7.35;
 return root;
}
