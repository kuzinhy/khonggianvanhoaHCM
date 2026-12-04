import * as THREE from 'three';

function naturalStoneTexture(texture){
 const ctx=texture.image.getContext('2d');ctx.fillStyle='#4b5254';ctx.fillRect(0,0,512,512);const seeds=[];for(let row=-1;row<6;row++)for(let col=-1;col<7;col++)seeds.push([col*92+((row*31+col*17+300)%37),row*105+((row*13+col*23+300)%41)]);
 for(let i=0;i<seeds.length;i++){const p=seeds[i];let polygon=[[0,0],[512,0],[512,512],[0,512]];for(let j=0;j<seeds.length&&polygon.length;j++){if(i===j)continue;const q=seeds[j],nx=q[0]-p[0],ny=q[1]-p[1],limit=(q[0]*q[0]+q[1]*q[1]-p[0]*p[0]-p[1]*p[1])/2-95,next=[];for(let k=0;k<polygon.length;k++){const a=polygon[k],b=polygon[(k+1)%polygon.length],da=nx*a[0]+ny*a[1]-limit,db=nx*b[0]+ny*b[1]-limit;if(da<=0)next.push(a);if((da<=0)!==(db<=0)){const t=da/(da-db);next.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}}polygon=next;}if(polygon.length){const shade=85+(i*19)%64;ctx.fillStyle=`rgb(${shade},${shade+5},${shade+7})`;ctx.beginPath();polygon.forEach(([x,y],k)=>k?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.strokeStyle='#c1c6bd';ctx.lineWidth=2;ctx.stroke();}}
 texture.needsUpdate=true;
}

export function enhanceMaterials(materials, renderer) {
  function texture(draw){const c=document.createElement('canvas');c.width=c.height=512;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;}
  const stone=texture(ctx=>{ctx.fillStyle='#5b6469';ctx.fillRect(0,0,512,512);for(let row=0;row<7;row++)for(let col=-1;col<7;col++){const x=col*92+(row%2)*46,y=row*76;const shade=112+(row*17+col*13+100)%35;ctx.fillStyle=`rgb(${shade},${shade+4},${shade+5})`;ctx.beginPath();ctx.moveTo(x+4,y+8);ctx.lineTo(x+81,y+3);ctx.lineTo(x+89,y+65);ctx.lineTo(x+11,y+73);ctx.closePath();ctx.fill();}});stone.repeat.set(5,1);materials.stone.map=stone;materials.stone.color.set('#ffffff');materials.stone.bumpMap=stone;materials.stone.bumpScale=.045;
  const wood=texture(ctx=>{ctx.fillStyle='#513021';ctx.fillRect(0,0,512,512);for(let i=0;i<180;i++){ctx.strokeStyle=`rgba(24,12,6,${.08+(i%5)*.025})`;ctx.lineWidth=1+i%3;ctx.beginPath();ctx.moveTo((i*37)%512,0);ctx.bezierCurveTo((i*37)%512+10,150,(i*37)%512-12,350,(i*37)%512,512);ctx.stroke();}});materials.wood.map=wood;materials.wood.color.set('#ffffff');
  const paving=texture(ctx=>{ctx.fillStyle='#c8c9c4';ctx.fillRect(0,0,512,512);ctx.strokeStyle='#aeb3af';ctx.lineWidth=3;for(let y=0;y<=512;y+=128){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(512,y);ctx.stroke();for(let x=(y%256?64:0);x<512;x+=128){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+128);ctx.stroke();}}});paving.repeat.set(7,7);materials.paving.map=paving;materials.paving.color.set('#ffffff');
}

export function addDetails({scene,box,rod,cream,trim,wood,stone}) {
  if(stone.map)naturalStoneTexture(stone.map);
  const group=new THREE.Group();group.name='Phào chỉ, cửa và chi tiết bổ sung';scene.add(group);
  // Layered cornices below the roof and above the plinth.
  for(const [w,d,y] of [[16.1,12.1,1.43],[12.1,8.6,5.6],[12.2,8.7,8.95]])for(const [dy,extra] of [[0,.04],[.09,.14],[.18,.24]]){
    for(const side of [-1,1]){box(w+extra,.065,.12,0,y+dy,side*(d/2+extra/2),trim,group);box(.12,.065,d+extra,side*(w/2+extra/2),y+dy,0,trim,group);}
  }
  const panelMat=new THREE.MeshStandardMaterial({color:'#66432a',roughness:.85});const brass=new THREE.MeshStandardMaterial({color:'#b59a57',metalness:.7,roughness:.3});
  for(const side of [-1])for(const x of [-3.8,0,3.8]){const z=side*4.14,w=x===0?2.2:1.4;
    for(const dx of [-w/2,w/2])box(.11,2.95,.16,x+dx,2.98,z,wood,group);
    box(w+.15,.12,.17,x,4.43,z,wood,group);
    for(const leaf of [-1,1])for(const y of [2.02,2.82,3.62]){box(w*.39,.62,.045,x+leaf*w*.24,y,z+side*.04,panelMat,group);box(w*.32,.5,.05,x+leaf*w*.24,y,z+side*.07,wood,group);}
    for(const leaf of [-1,1])rod([x+leaf*.1,2.7,z+side*.12],[x+leaf*.1,2.94,z+side*.12],.025,brass,group);
  }
  // Fine front column mouldings and arch keystones.
  // Front columns and keystones now follow the photo-based unequal bay layout.
  for(const side of [-1,1]){box(.28,.5,2.1,side*2.4,.9,6.55,cream,group);box(.38,.1,2.2,side*2.4,1.18,6.55,trim,group);}
  return group;
}
