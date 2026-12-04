import * as THREE from 'three';

// Concept layout requested by the owner; await interior photos before claiming fidelity.
export function buildInterior(){
 const room=new THREE.Group();room.name='Nội thất phác dựng — chờ ảnh đối chiếu';room.visible=false;
 const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.72});const cream=mat('#eedcb8'),wood=mat('#633e28'),gold=mat('#b19156'),grey=mat('#7c8588'),blue=mat('#1c658a');const glass=new THREE.MeshPhysicalMaterial({color:'#bedde0',transparent:true,opacity:.22,roughness:.12,metalness:0,side:THREE.DoubleSide,depthWrite:false});
 function box(w,h,d,x,y,z,m,p=room){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}
 function rod(a,b,r,m,p=room){const v=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,v.length(),12),m);o.position.copy(new THREE.Vector3(...a).addScaledVector(v,.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());p.add(o);return o;}
 box(17,.18,13,0,1.48,0,mat('#cfc7b5'));box(.2,7.3,12,8.1,5.15,0,cream);box(16.3,7.3,.2,0,5.15,-6.1,cream);
 // The left-hand entrance is confirmed by the owner's marked reference.
 box(.2,7.3,4.85,-8.1,5.15,-3.68,cream);box(.2,7.3,4.85,-8.1,5.15,3.68,cream);box(.2,4.35,2.5,-8.1,6.72,0,cream);
 // Entrance wall has an actual opening and hinged leaves.
 box(6.85,3.75,.2,-4.68,3.4,6.1,cream);box(6.85,3.75,.2,4.68,3.4,6.1,cream);box(2.5,.7,.2,0,4.92,6.1,cream);
 const leaves=[];
 function doorway(entrance,x,z,rotation){const frame=new THREE.Group();frame.position.set(x,1.58,z);frame.rotation.y=rotation;frame.name=entrance==='side'?'Cửa bên nhìn vào sa hình':'Cửa chính';room.add(frame);for(const side of [-1,1]){const pivot=new THREE.Group();pivot.position.set(side*1.25,0,0);pivot.name=side<0?'Cửa trái có bản lề':'Cửa phải có bản lề';frame.add(pivot);box(1.24,2.95,.1,-side*.62,1.48,0,wood,pivot);for(const y of [.55,1.45,2.35]){box(.99,.68,.04,-side*.62,y,.065,gold,pivot);box(.9,.59,.05,-side*.62,y,.09,wood,pivot);}box(.04,.23,.06,-side*1.08,1.4,.12,gold,pivot);leaves.push({pivot,side,entrance});}}
 doorway('main',0,6.1,0);doorway('side',-8.1,0,-Math.PI/2);
 // Upper floor with a real stair opening on the right.
 box(12.2,.18,12,-2,5.31,0,mat('#c2b39b'));box(4,.18,3.2,6.1,5.31,-4.4,mat('#c2b39b'));box(4,.18,3.15,6.1,5.31,4.43,mat('#c2b39b'));
 const stair=new THREE.Group();stair.name='Cầu thang nội thất phác dựng';stair.position.x=1.7;room.add(stair);
 for(let i=0;i<17;i++){const y=1.58+(i+1)*.22,z=2.7-i*.32;box(1.8,.18,.35,4.38,y,z,wood,stair);for(const side of [-1,1])rod([4.38+side*.91,y,z],[4.38+side*.91,y+.82,z],.018,wood,stair);}
 for(const x of [3.47,5.29])rod([x,2.63,2.7],[x,6.15,-2.42],.045,wood,stair);
 for(let i=0;i<17;i++)rod([4.1,5.42,-2.6+i*.33],[4.1,6.23,-2.6+i*.33],.018,wood);rod([4.1,6.23,-2.6],[4.1,6.23,2.7],.045,wood);
 // Trưng bày tranh ảnh tư liệu Không gian Văn hóa Hồ Chí Minh & Nhà truyền thống
 const EXHIBIT_PHOTOS = [
  { title: 'TUYÊN NGÔN ĐỘC LẬP', sub: 'Quảng trường Ba Đình · 02/9/1945', color: '#751D2C' },
  { title: 'BẾN CẢNG NHÀ RỒNG', sub: 'Nguyễn Tất Thành ra đi cứu nước · 1911', color: '#163E5E' },
  { title: 'ĐƯỜNG KÁCH MỆNH', sub: 'Bảo vật quốc gia khởi nguồn thắng lợi · 1927', color: '#85531B' },
  { title: 'CHIẾN THẮNG ĐIỆN BIÊN PHỦ', sub: 'Lừng lẫy năm châu, chấn động địa cầu · 1954', color: '#275231' },
  { title: 'BẢN DI CHÚC BẤT HỦ', sub: 'Lời dặn dò thiêng liêng với non sông · 1969', color: '#751D2C' },
  { title: 'DI TÍCH NHÀ VIỆC PHÚ CƯỜNG', sub: 'Dấu ấn trăm năm lịch sử Đất Thủ', color: '#6A431E' },
  { title: 'BÁC HỒ VỚI MIỀN NAM', sub: '“Miền Nam luôn ở trong trái tim tôi”', color: '#751D2C' },
  { title: 'HÀNH TRÌNH VỀ NGUỒN', sub: 'Địa chỉ đỏ giáo dục truyền thống cách mạng', color: '#163E5E' },
  { title: 'BÁC HỒ VỚI THẾ HỆ TRẺ', sub: 'Vì lợi ích trăm năm thì phải trồng người', color: '#85531B' },
  { title: 'KHÔNG GIAN VĂN HÓA HCM', sub: 'Di sản sống trong từng điều tốt đẹp', color: '#751D2C' }
 ];

 function label(item, w=512, h=256){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#FAF6EE';ctx.fillRect(0,0,w,h);
  ctx.strokeStyle='#D4AF37';ctx.lineWidth=8;ctx.strokeRect(8,8,w-16,h-16);
  ctx.strokeStyle='#8C6D23';ctx.lineWidth=2;ctx.strokeRect(16,16,w-32,h-32);
  ctx.fillStyle=item.color || '#751D2C';
  ctx.fillRect(20,20,w-40,h*0.48);
  ctx.fillStyle='#FDE68A';
  ctx.font='bold 28px HeritageVietnamese, Arial, sans-serif';
  ctx.textAlign='center';
  ctx.fillText('★ KHÔNG GIAN DI SẢN ★', w/2, 60);
  ctx.fillStyle='#FFFFFF';
  ctx.font='bold 24px HeritageVietnamese, Arial, sans-serif';
  ctx.fillText(item.title, w/2, 102);
  ctx.fillStyle='#2D3748';
  ctx.font='600 19px HeritageVietnamese, Arial, sans-serif';
  ctx.fillText(item.sub, w/2, h*0.72);
  ctx.fillStyle='#718096';
  ctx.font='14px HeritageVietnamese, Arial, sans-serif';
  ctx.fillText('Không gian Văn hóa HCM · Thủ Dầu Một', w/2, h*0.87);
  const t=new THREE.CanvasTexture(c);
  t.colorSpace=THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({map:t});
 }

 let photoIndex = 0;
 for(const level of [0,1]){
  for(let i=0;i<5;i++){
    const x=-6+i*2.8,y=3.53+level*3.7;
    const photoItem = EXHIBIT_PHOTOS[photoIndex % EXHIBIT_PHOTOS.length];
    photoIndex++;
    box(1.8,1.28,.12,x,y,-5.94,wood);
    box(1.66,1.14,.035,x,y,-5.85,label(photoItem));
  }
  for(const side of [-1,1]){
    for(const z of [-3.4,3.4]){
      const photoItem = EXHIBIT_PHOTOS[photoIndex % EXHIBIT_PHOTOS.length];
      photoIndex++;
      const frame=new THREE.Group();
      frame.position.set(side*7.93,3.5+level*3.7,z);
      frame.rotation.y=-side*Math.PI/2;
      room.add(frame);
      box(1.8,1.3,.1,0,0,0,wood,frame);
      box(1.65,1.15,.03,0,0,.07,label(photoItem),frame);
    }
  }
 }
 // Glass-covered scale model table, tentatively on the left of the entry.
 const table=new THREE.Group();table.name='Bàn sa hình kính đối diện cửa bên';table.position.set(-3.15,1.58,0);table.rotation.y=Math.PI/2;room.add(table);
 for(const x of [-1.25,1.25])for(const z of [-.8,.8])box(.08,.8,.08,x,.4,z,grey,table);box(2.8,.12,1.95,0,.84,0,wood,table);box(2.65,.03,1.82,0,.92,0,mat('#8b9c72'),table);box(2.8,.05,1.95,0,1.66,0,glass,table);for(const side of [-1,1]){box(2.8,.74,.025,0,1.29,side*.97,glass,table);box(.025,.74,1.95,side*1.39,1.29,0,glass,table);}
 box(1.45,.25,.95,0,1.07,0,cream,table);box(1.04,.31,.68,0,1.36,0,cream,table);box(1.7,.08,1.15,0,1.24,0,mat('#a85132'),table);const miniRoof=new THREE.Mesh(new THREE.ConeGeometry(.79,.22,4),mat('#a85132'));miniRoof.rotation.y=Math.PI/4;miniRoof.scale.z=.7;miniRoof.position.y=1.62;table.add(miniRoof);
 miniRoof.position.y=1.5;
 // Product cabinets contain generic placeholders until the real exhibits are supplied.
 for(const x of [-5.8,-2.6,.6]){box(1.9,.42,.75,x,1.79,-4.95,wood);box(1.9,1.25,.75,x,2.62,-4.95,glass);box(1.98,.07,.81,x,3.28,-4.95,gold);for(let j=0;j<2;j++){const profile=[new THREE.Vector2(.09,0),new THREE.Vector2(.2,.16),new THREE.Vector2(.18,.37),new THREE.Vector2(.1,.48),new THREE.Vector2(.11,.53)];const o=new THREE.Mesh(new THREE.LatheGeometry(profile,24),mat(j?'#718d8b':'#c09c69'));o.position.set(x+(j-.5)*.65,2.02,-4.95);room.add(o);}}
 // Stylized guide in a blue ao dai; animation indicates narration, not a real person.
 const guide=new THREE.Group();guide.name='Nhân vật hướng dẫn ảo, bản mẫu';guide.position.set(.3,1.58,-2.6);room.add(guide);const skin=mat('#d7a47f'),hair=mat('#28201c');
 const dress=new THREE.Mesh(new THREE.CylinderGeometry(.17,.34,1.15,24),blue);dress.position.y=.78;guide.add(dress);box(.12,.26,.14,-.13,.15,0,cream,guide);box(.12,.26,.14,.13,.15,0,cream,guide);
 function ball(r,x,y,z,m){const o=new THREE.Mesh(new THREE.SphereGeometry(r,24,16),m);o.position.set(x,y,z);guide.add(o);return o;}
 ball(.195,0,1.58,0,skin);const haircap=ball(.204,0,1.65,-.035,hair);haircap.scale.set(1,.8,1);for(const x of [-.065,.065])ball(.015,x,1.61,.174,hair);const mouth=ball(.026,0,1.51,.181,mat('#94544a'));mouth.scale.y=.3;
 rod([-.17,1.24,0],[-.3,.92,.07],.07,blue,guide);rod([-.3,.92,.07],[-.33,.78,.13],.05,skin,guide);rod([.17,1.24,0],[.4,1.1,.09],.07,blue,guide);rod([.4,1.1,.09],[.52,1.25,.15],.047,skin,guide);ball(.055,.52,1.25,.15,skin);
 const fill=new THREE.PointLight('#fff0d4',55,18,2);fill.position.set(0,4.8,0);room.add(fill);const upperLight=new THREE.PointLight('#fff3dc',50,18,2);upperLight.position.set(0,8.5,0);room.add(upperLight);
 return {room,leaves,guide,mouth};
}
