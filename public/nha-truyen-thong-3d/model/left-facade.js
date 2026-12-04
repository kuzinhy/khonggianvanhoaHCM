import * as THREE from 'three';

// Five unequal bays read from the supplied left-elevation photo.
// Widths are relative estimates; the centered entry is confirmed by the owner.
export const leftFacadeLayout={columns:[-5.65,-4.12,-1.66,1.66,4.12,5.65],entryBay:2,wallPlane:6.09,verandaPlane:7.7};

export function buildLeftFacade({cream,trim,wood,green,stone},facade='left'){
 const front=facade==='front';const group=new THREE.Group();group.name=front?'Mặt tiền — đối chiếu ảnh 26/11/2026':'Mặt trái — năm nhịp theo ảnh thực tế';group.rotation.y=front?0:-Math.PI/2;group.userData={source:'Ảnh người dùng cung cấp',bayCount:5,dimensionsSurveyed:false};
 function box(w,h,d,x,y,z,material,parent=group){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 const dark=new THREE.MeshStandardMaterial({color:'#251e17',roughness:1});const z=front?5.65:leftFacadeLayout.verandaPlane,columns=front?[-7.7,-5.5,-2.2,2.2,5.5,7.7]:leftFacadeLayout.columns;const spanWidth=columns.at(-1)-columns[0];
 function addShape(shape,x,y,z,material,depth=.12){const o=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:20}),material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;group.add(o);return o;}
 function roundedArch(w,h,t,r){const s=new THREE.Shape(),a=w/2;function upOuter(){s.moveTo(-a,0);s.lineTo(-a,h-r);s.quadraticCurveTo(-a,h,-a+r,h);s.lineTo(a-r,h);s.quadraticCurveTo(a,h,a,h-r);s.lineTo(a,0);}upOuter();s.lineTo(a-t,0);s.lineTo(a-t,h-r);s.quadraticCurveTo(a-t,h-t,a-r,h-t);s.lineTo(-a+r,h-t);s.quadraticCurveTo(-a+t,h-t,-a+t,h-r);s.lineTo(-a+t,0);s.closePath();return s;}
 // Continuous masonry head and explicit plaster above each opening.
 box(spanWidth+.4,.25,.5,0,5.03,z,cream);box(spanWidth+.42,.09,.56,0,5.16,z,trim);
 for(const x of columns){box(.42,3.55,.46,x,3.34,z,cream);for(const [y,w,d]of[[1.69,.6,.64],[1.84,.54,.58],[2.51,.53,.6],[4.18,.52,.58],[4.31,.61,.66]])box(w,.1,d,x,y,z,trim);box(.5,.3,.53,x,4.02,z,cream);for(const dx of [-.13,.13])box(.045,1.36,.025,x+dx,3.32,z+.246,trim);}
 for(let i=0;i<5;i++){
   const span=columns[i+1]-columns[i],x=(columns[i]+columns[i+1])/2,opening=span-.42,narrow=i===0||i===4,r=narrow?opening/2:.55;
   const infill=new THREE.Shape();infill.moveTo(-span/2,4.1);infill.lineTo(-opening/2,4.1);infill.quadraticCurveTo(-opening/2,4.72,-opening/2+r,4.72);infill.lineTo(opening/2-r,4.72);infill.quadraticCurveTo(opening/2,4.72,opening/2,4.1);infill.lineTo(span/2,4.1);infill.lineTo(span/2,5.04);infill.lineTo(-span/2,5.04);infill.closePath();addShape(infill,x,0,z-.22,cream,.44);
   // Three stepped bands trace the low, broad arch rather than a semicircle.
   for(const [extra,t,depth]of[[.22,.07,.14],[.1,.06,.18],[0,.055,.22]])addShape(roundedArch(opening+extra,2.22+extra/2,t,r+extra/2),x,2.48,z+depth/2,trim,.045);
   box(.19,.25,.15,x,4.77,z+.33,trim);
   if(i!==leftFacadeLayout.entryBay){
     box(span-.42,.86,.33,x,2.02,z,cream);box(span-.38,.11,.5,x,2.5,z,trim);box(span-.43,.09,.4,x,1.62,z,trim);
     const panelW=span-.68;box(panelW+.1,.65,.07,x,2.02,z+.21,trim);box(panelW,.55,.08,x,2.02,z+.26,green);
     // Square ceramic cells with a four-lobed flower, two rows.
     const cells=Math.max(2,Math.round(panelW/.3)),pitch=panelW/cells;
     const transforms=[],dummy=new THREE.Object3D();for(let j=0;j<cells;j++)for(let row=0;row<2;row++)for(let lobe=0;lobe<4;lobe++){const angle=lobe*Math.PI/2;dummy.position.set(x-panelW/2+pitch*(j+.5)+Math.cos(angle)*.045,2.02+(row-.5)*.25+Math.sin(angle)*.045,z+.318);dummy.scale.set(.85,.85,1);dummy.updateMatrix();transforms.push(dummy.matrix.clone());}
     const petals=new THREE.InstancedMesh(new THREE.TorusGeometry(.047,.012,5,12),trim,transforms.length);transforms.forEach((m,k)=>petals.setMatrixAt(k,m));group.add(petals);for(let j=1;j<cells;j++)box(.014,.54,.024,x-panelW/2+j*pitch,2.02,z+.31,trim);box(panelW,.014,.025,x,2.02,z+.31,trim);
   }
 }
 // Two shuttered window bays flank the centered doorway, behind the veranda.
 for(const x of (front?[-3.85,3.85]:[-2.89,2.89])){
   box(1.68,2.16,.12,x,3.21,6.09,wood);for(const dx of [-.86,.86])box(.09,2.29,.18,x+dx,3.23,6.13,wood);box(1.85,.11,.2,x,4.36,6.13,wood);
   for(const dx of [-.41,.41]){box(.055,2.11,.12,x+dx,3.21,6.2,wood);for(let j=0;j<24;j++){const slat=box(.73,.036,.065,x+dx,2.2+j*.085,6.22,wood);slat.rotation.x=.3;}}box(1.84,.1,.25,x,2.1,6.14,trim);
 }
 const door=new THREE.Group();door.name='Cửa giữa mặt trái — bốn cánh chớp gỗ';group.add(door);box(2.55,3.02,.09,0,3.04,6.1,dark,door);
 for(const x of [-1.31,1.31])box(.11,3.17,.2,x,3.08,6.15,wood,door);box(2.73,.14,.2,0,4.65,6.15,wood,door);
 for(let leaf=0;leaf<4;leaf++){const x=-.945+leaf*.63;box(.61,2.94,.09,x,3.05,6.19,wood,door);for(let j=0;j<31;j++){const slat=box(.51,.036,.035,x,1.7+j*.083,6.255,wood,door);slat.rotation.x=.22;}}
 for(const x of [-.07,.07])box(.035,.21,.065,x,2.98,6.3,trim,door);
 // The clear stair bay remains aligned to the middle of the five bays.
 box(3,.12,1.62,0,1.5,6.88,trim);
 // Front facade reuses the measured bay pattern but keeps its own upper windows.
 if(front){for(const child of group.children)if(child.position.z>6)child.position.z-=2.05;door.position.z=-2.05;}
 // Upper-storey pilasters and the blank inset below the central glazed bay.
 if(!front){
 for(const x of [-4.08,-1.36,1.36,4.08]){box(.13,3.35,.13,x,7.3,6.11,trim);box(.29,.12,.21,x,8.97,6.13,trim);box(.26,.1,.19,x,5.63,6.13,trim);}
 box(2.04,.58,.12,0,5.85,6.32,cream);for(const y of [5.55,6.15])box(2.18,.065,.16,0,y,6.37,trim);for(const x of [-1.08,1.08])box(.065,.64,.16,x,5.85,6.37,trim);
 }
 return group;
}
