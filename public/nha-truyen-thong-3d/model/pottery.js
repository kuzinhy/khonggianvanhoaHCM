import * as THREE from 'three';

// Positions and silhouettes are estimates from the supplied front-left photograph.
// Replace these independently when close-ups or surveyed measurements arrive.
export const potteryInventory=[
  {id:'chum-cao',name:'Chum cao phía sau',x:-4.55,z:6.28,height:2.05,radius:.56,tone:'#aaa18a'},
  {id:'binh-vai-rong',name:'Bình vai rộng',x:-3.52,z:6.4,height:1.72,radius:.5,tone:'#a4a38d'},
  {id:'binh-thon',name:'Bình thon cạnh bậc',x:-2.78,z:6.67,height:1.57,radius:.4,tone:'#a7a28b'},
  {id:'chum-thap',name:'Chum thấp phía trước',x:-4.88,z:7.2,height:1.05,radius:.53,tone:'#999883'},
  {id:'chum-trong-cay',name:'Chum trồng cây',x:-5.8,z:6.9,height:1.16,radius:.48,tone:'#aaa486',plant:true},
  {id:'chau-nuoc',name:'Chậu thấp',x:-3.7,z:7.36,height:.65,radius:.52,tone:'#8d9079',water:true}
];

function ceramicTexture(){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const ctx=canvas.getContext('2d');ctx.fillStyle='#b8b39b';ctx.fillRect(0,0,512,512);
  let seed=3217;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  for(let i=0;i<16000;i++){const v=Math.floor(95+random()*110);ctx.fillStyle=`rgba(${v},${v},${v-16},${.06+random()*.25})`;const r=.4+random()*2.8;ctx.fillRect(random()*512,random()*512,r,r);}
  ctx.lineWidth=.65;for(let i=0;i<240;i++){let x=random()*512,y=random()*512;ctx.strokeStyle='rgba(72,67,48,.2)';ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<4;j++){x+=(random()-.5)*22;y+=random()*15;ctx.lineTo(x,y);}ctx.stroke();}
  const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
}

export function buildPotteryCluster(){
  const group=new THREE.Group();group.name='Cụm gốm bên trái lối vào';group.userData={evidence:'Theo ảnh người dùng cung cấp; số lượng và phần khuất còn ước lượng',side:'Bên trái khi đứng ngoài nhìn vào cửa chính'};
  const map=ceramicTexture(),baseMat=new THREE.MeshStandardMaterial({color:'#626e67',roughness:.94});
  const base=new THREE.Mesh(new THREE.BoxGeometry(4.25,.16,2.45),baseMat);base.position.set(-4.3,.44,6.8);base.receiveShadow=true;group.add(base);
  const profiles={jar:[[.18,0],[.29,.04],[.5,.21],[.64,.5],[.57,.75],[.39,.9],[.35,.95],[.4,.98],[.4,1]],bowl:[[.25,0],[.41,.08],[.63,.32],[.7,.75],[.72,.98],[.75,1]]};
  for(const item of potteryInventory){
    const vessel=new THREE.Group();vessel.name=item.name;vessel.position.set(item.x,.53,item.z);vessel.userData={...item,evidence:'Phỏng dựng từ ảnh, chưa đo đạc'};group.add(vessel);
    const profile=(item.water?profiles.bowl:profiles.jar).map(([r,h])=>new THREE.Vector2(r/ .64*item.radius,h*item.height));
    // Return along the inner neck to provide a visibly hollow mouth.
    const rim=profile.at(-1);profile.push(new THREE.Vector2(rim.x-.045,rim.y),new THREE.Vector2(rim.x-.055,rim.y-.14),new THREE.Vector2(rim.x-.065,rim.y-.3));
    const material=new THREE.MeshStandardMaterial({color:item.tone,map,bumpMap:map,bumpScale:.018,roughness:.78,side:THREE.DoubleSide});
    const body=new THREE.Mesh(new THREE.LatheGeometry(profile,48),material);body.castShadow=true;body.receiveShadow=true;vessel.add(body);
    const mouth=new THREE.Mesh(new THREE.TorusGeometry(rim.x-.018,.03,9,48),material);mouth.rotation.x=Math.PI/2;mouth.position.y=item.height;vessel.add(mouth);
    const dark=new THREE.Mesh(new THREE.CircleGeometry(rim.x-.06,40),new THREE.MeshStandardMaterial({color:item.water?'#435e54':'#33372b',roughness:item.water?.2:1}));dark.rotation.x=-Math.PI/2;dark.position.y=item.height-.18;vessel.add(dark);
    for(const t of [.13,.26,.7]){const p=profile[Math.round(t*8)];if(!p)continue;const band=new THREE.Mesh(new THREE.TorusGeometry(p.x+.007,.014,5,48),material);band.rotation.x=Math.PI/2;band.position.y=p.y;vessel.add(band);}
    if(item.plant){const leafMat=new THREE.MeshStandardMaterial({color:'#66823d',roughness:.8,side:THREE.DoubleSide});for(let i=0;i<9;i++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.11,7,5),leafMat);const a=i*2.4;leaf.position.set(Math.cos(a)*.17,item.height+.35+(i%3)*.09,Math.sin(a)*.17);leaf.scale.set(1,4.5,.28);leaf.rotation.z=Math.cos(a)*.35;leaf.rotation.x=Math.sin(a)*.35;vessel.add(leaf);}}
  }
  return group;
}
