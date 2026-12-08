import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  Box,
  Compass,
  MapPin,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { RedAddressChallenge } from '../data/hcmRedAddressChallengesData';

type Archetype =
  | 'PAGODA'
  | 'COLONIAL_HALL'
  | 'CLOCK_MARKET'
  | 'PRISON_MEMORIAL'
  | 'HERITAGE_HOUSE'
  | 'CATHEDRAL'
  | 'RIVER_CRAFT';

function resolveArchetype(siteId: string): { type: Archetype; label: string; archNotes: string[] } {
  if (
    siteId.includes('chuahoikhanh') ||
    siteId.includes('nguyensinhsac') ||
    siteId.includes('chuaba') ||
    siteId.includes('chuate-tang') ||
    siteId.includes('mieuthienhau')
  ) {
    return {
      type: 'PAGODA',
      label: 'Kiến trúc Tự viện · Mái ngói âm dương Nam Bộ',
      archNotes: [
        'Cổng Tam Quan & mái cong nhiều tầng lợp ngói âm dương',
        'Hàng cột gỗ sơn son thếp vàng & lư hương sân trước',
        'Sân vườn cây cổ thụ trang nghiêm, gắn bia lưu niệm lịch sử',
      ],
    };
  }
  if (siteId.includes('nhotruyenthong')) {
    return {
      type: 'COLONIAL_HALL',
      label: 'Kiến trúc Di sản Đông Dương · Nhà Truyền Thống',
      archNotes: [
        'Mặt tiền 2 tầng mái vòm cổ điển, hành lang cột đối xứng',
        'Quảng trường lễ đài & cột cờ Tổ quốc uy nghiêm',
        'Không gian trưng bày tư liệu Đảng bộ & KGVH Hồ Chí Minh',
      ],
    };
  }
  if (siteId.includes('chothudaumot')) {
    return {
      type: 'CLOCK_MARKET',
      label: 'Kiến trúc Chợ Cổ · Tháp Đồng Hồ 4 mặt biểu tượng',
      archNotes: [
        'Tháp Đồng Hồ 4 mặt cao vút — dấu ấn hơn trăm năm Đất Thủ',
        'Hệ mái vòm nhà lồng chợ thông thoáng đặc trưng Nam Bộ',
        'Không gian Chợ văn minh – Tiểu thương học Bác giữ chữ Tín',
      ],
    };
  }
  if (siteId.includes('nhatuphuloi')) {
    return {
      type: 'PRISON_MEMORIAL',
      label: 'Di tích Lịch sử Quốc gia · Khu Tưởng niệm Nhà Tù Phú Lợi',
      archNotes: [
        'Tượng đài tưởng niệm “Căm thù Phú Lợi” vươn cao trang nghiêm',
        'Hệ thống tường rào, cổng trại & dãy phòng giam di tích gốc',
        'Không gian dâng hương tri ân các chiến sĩ cách mạng kiên trung',
      ],
    };
  }
  if (siteId.includes('nhathophucuong')) {
    return {
      type: 'CATHEDRAL',
      label: 'Kiến trúc Gothic · Tháp chuông Chánh Tòa Phú Cường',
      archNotes: [
        'Tháp chuông cao nhọn vươn lên trời xanh, cửa sổ hoa hồng',
        'Mái vòm Gothic thanh thoát, không gian cộng đồng đại đoàn kết',
        'Điểm nhấn cảnh quan kiến trúc trung tâm Thủ Dầu Một',
      ],
    };
  }
  if (
    siteId.includes('bendo-bachdang') ||
    siteId.includes('lochen') ||
    siteId.includes('loludaihung') ||
    siteId.includes('sonmai')
  ) {
    return {
      type: 'RIVER_CRAFT',
      label: 'Di sản Ven sông & Làng nghề Truyền thống Đất Thủ',
      archNotes: [
        'Dòng sông Sài Gòn xanh mát gắn với bến thuyền & công viên di sản',
        'Kiến trúc lò gốm vòm cổ / xưởng thủ công mỹ nghệ truyền thống',
        'Cái nôi phong trào công nhân & tinh hoa nghề gốm – sơn mài',
      ],
    };
  }
  return {
    type: 'HERITAGE_HOUSE',
    label: 'Kiến trúc Nhà Rường & Đình Thần Cổ Nam Bộ',
    archNotes: [
      'Kết cấu 3 gian 2 chái gỗ quý chạm khắc tinh xảo',
      'Mái ngói âm dương vảy cá, bình phong cổ & sân gạch tàu',
      'Không gian bảo tồn gia phong, lễ hội và ký ức làng xã xưa',
    ],
  };
}

function addTree(group: THREE.Group, x: number, z: number, scale = 1, canopyColor = 0x2f6f3e) {
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08 * scale, 0.13 * scale, 0.7 * scale, 8),
    new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 })
  );
  trunk.position.set(x, 0.35 * scale, z);
  trunk.castShadow = true;
  group.add(trunk);

  const crown = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.45 * scale, 1),
    new THREE.MeshStandardMaterial({ color: canopyColor, roughness: 0.85 })
  );
  crown.position.set(x, 0.9 * scale, z);
  crown.castShadow = true;
  group.add(crown);
}

function addLantern(group: THREE.Group, x: number, y: number, z: number, nightLights: THREE.PointLight[]) {
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 10, 10),
    new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.4,
    })
  );
  bulb.position.set(x, y, z);
  group.add(bulb);

  const light = new THREE.PointLight(0xffb74d, 0, 4.5);
  light.position.set(x, y, z);
  group.add(light);
  nightLights.push(light);
}

function buildDiorama(
  type: Archetype,
  nightLights: THREE.PointLight[]
): { group: THREE.Group; animate: (t: number) => void } {
  const group = new THREE.Group();
  let animFn: (t: number) => void = () => {};

  // Shared museum pedestal base
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(3.8, 4.05, 0.36, 48),
    new THREE.MeshStandardMaterial({ color: 0x3b2316, roughness: 0.65, metalness: 0.1 })
  );
  plinth.position.y = -0.18;
  plinth.receiveShadow = true;
  group.add(plinth);

  const groundColor = type === 'RIVER_CRAFT' ? 0x6b8e58 : 0xd9cbb8;
  const ground = new THREE.Mesh(
    new THREE.CylinderGeometry(3.65, 3.65, 0.08, 48),
    new THREE.MeshStandardMaterial({ color: groundColor, roughness: 0.9 })
  );
  ground.position.y = 0.02;
  ground.receiveShadow = true;
  group.add(ground);

  const redRoofMat = new THREE.MeshStandardMaterial({ color: 0x99251b, roughness: 0.55 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd99b26, roughness: 0.35, metalness: 0.55 });
  const creamWallMat = new THREE.MeshStandardMaterial({ color: 0xf7ebd2, roughness: 0.75 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x4a2511, roughness: 0.7 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.85 });

  if (type === 'PAGODA') {
    // Raised stone platform
    const platform = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.25, 2.5), stoneMat);
    platform.position.set(0, 0.16, -0.35);
    platform.receiveShadow = true;
    group.add(platform);

    // Main hall
    const hall = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.1, 1.9), creamWallMat);
    hall.position.set(0, 0.82, -0.35);
    hall.castShadow = true;
    group.add(hall);

    // Red columns along front
    for (let i = -2; i <= 2; i++) {
      const col = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.065, 1.05, 10),
        new THREE.MeshStandardMaterial({ color: 0x8b1e2e, roughness: 0.5 })
      );
      col.position.set(i * 0.62, 0.8, 0.65);
      col.castShadow = true;
      group.add(col);
    }

    // Tier 1 curved pagoda roof
    const roof1 = new THREE.Mesh(new THREE.ConeGeometry(2.45, 0.75, 4), redRoofMat);
    roof1.rotation.y = Math.PI / 4;
    roof1.position.set(0, 1.65, -0.35);
    roof1.castShadow = true;
    group.add(roof1);

    // Tier 2 upper roof
    const upperBody = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 1.1), darkWoodMat);
    upperBody.position.set(0, 2.02, -0.35);
    group.add(upperBody);

    const roof2 = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.62, 4), redRoofMat);
    roof2.rotation.y = Math.PI / 4;
    roof2.position.set(0, 2.5, -0.35);
    roof2.castShadow = true;
    group.add(roof2);

    // Golden lotus finial
    const spire = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), goldMat);
    spire.position.set(0, 2.9, -0.35);
    group.add(spire);

    // Tam Quan gate in front
    for (const gx of [-0.75, 0.75]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.1, 0.18), creamWallMat);
      pillar.position.set(gx, 0.58, 2.1);
      pillar.castShadow = true;
      group.add(pillar);
    }
    const gateRoof = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.2, 0.45), redRoofMat);
    gateRoof.position.set(0, 1.2, 2.1);
    gateRoof.castShadow = true;
    group.add(gateRoof);

    // Incense cauldron
    const cauldron = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.14, 0.42, 16), goldMat);
    cauldron.position.set(0, 0.25, 1.25);
    group.add(cauldron);

    addLantern(group, -1.2, 1.25, 0.75, nightLights);
    addLantern(group, 1.2, 1.25, 0.75, nightLights);
    addLantern(group, 0, 1.0, 2.1, nightLights);
    addTree(group, -2.4, -1.3, 1.15, 0x2a6637);
    addTree(group, 2.4, -1.2, 1.05, 0x2e723d);
    addTree(group, -2.1, 1.6, 0.85, 0x3b7a44);
  } else if (type === 'COLONIAL_HALL') {
    // 2-story French-Indochinese heritage hall
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 2.3), stoneMat);
    base.position.set(0, 0.14, -0.4);
    group.add(base);

    const floor1 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.95, 1.85), creamWallMat);
    floor1.position.set(0, 0.72, -0.4);
    floor1.castShadow = true;
    group.add(floor1);

    const floor2 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.85, 1.75), creamWallMat);
    floor2.position.set(0, 1.62, -0.4);
    floor2.castShadow = true;
    group.add(floor2);

    // Front portico columns
    for (let i = -2; i <= 2; i++) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.8, 10), creamWallMat);
      col.position.set(i * 0.72, 1.15, 0.62);
      col.castShadow = true;
      group.add(col);
    }

    // Pitched hip roof
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.75, 0.85, 4), redRoofMat);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.15, 1, 0.78);
    roof.position.set(0, 2.45, -0.4);
    roof.castShadow = true;
    group.add(roof);

    // Flagpole & animated Vietnamese flag
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 2.6, 8), stoneMat);
    pole.position.set(0, 1.35, 1.85);
    group.add(pole);

    const flag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.75, 0.48, 8, 4),
      new THREE.MeshStandardMaterial({ color: 0xda251d, side: THREE.DoubleSide, roughness: 0.6 })
    );
    flag.position.set(0.38, 2.35, 1.85);
    group.add(flag);

    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), goldMat);
    star.position.set(0.38, 2.35, 1.87);
    group.add(star);

    animFn = (t) => {
      flag.rotation.y = Math.sin(t * 3.2) * 0.16;
      star.position.z = 1.87 + Math.sin(t * 3.2) * 0.03;
    };

    addLantern(group, -1.5, 1.2, 0.72, nightLights);
    addLantern(group, 1.5, 1.2, 0.72, nightLights);
    addTree(group, -2.5, 0.8, 1.0);
    addTree(group, 2.5, 0.8, 1.0);
  } else if (type === 'CLOCK_MARKET') {
    // Market wings
    const leftWing = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.95, 1.6), creamWallMat);
    leftWing.position.set(-1.35, 0.52, -0.3);
    leftWing.castShadow = true;
    group.add(leftWing);

    const rightWing = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.95, 1.6), creamWallMat);
    rightWing.position.set(1.35, 0.52, -0.3);
    rightWing.castShadow = true;
    group.add(rightWing);

    for (const wx of [-1.35, 1.35]) {
      const wRoof = new THREE.Mesh(new THREE.ConeGeometry(1.35, 0.55, 4), redRoofMat);
      wRoof.rotation.y = Math.PI / 4;
      wRoof.position.set(wx, 1.26, -0.3);
      wRoof.castShadow = true;
      group.add(wRoof);
    }

    // Iconic 4-faced Clock Tower
    const tower = new THREE.Mesh(new THREE.BoxGeometry(1.05, 2.65, 1.05), creamWallMat);
    tower.position.set(0, 1.36, 0.35);
    tower.castShadow = true;
    group.add(tower);

    const towerRoof = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.85, 4), redRoofMat);
    towerRoof.rotation.y = Math.PI / 4;
    towerRoof.position.set(0, 3.08, 0.35);
    towerRoof.castShadow = true;
    group.add(towerRoof);

    // 4 Clock faces + rotating hands
    const clockHands: THREE.Object3D[] = [];
    const faceMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfef3c7, emissiveIntensity: 0.35 });
    const faceOffsets: Array<[number, number, number, number]> = [
      [0, 2.15, 0.89, 0],
      [0, 2.15, -0.19, Math.PI],
      [0.54, 2.15, 0.35, Math.PI / 2],
      [-0.54, 2.15, 0.35, -Math.PI / 2],
    ];
    for (const [fx, fy, fz, rotY] of faceOffsets) {
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.28, 24), faceMat);
      face.position.set(fx, fy, fz);
      face.rotation.y = rotY;
      group.add(face);

      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.2, 0.02), darkWoodMat);
      hand.position.set(fx, fy, fz);
      hand.rotation.y = rotY;
      group.add(hand);
      clockHands.push(hand);
    }

    animFn = (t) => {
      for (const h of clockHands) h.rotation.z = -t * 0.6;
    };

    addLantern(group, -0.7, 1.1, 1.15, nightLights);
    addLantern(group, 0.7, 1.1, 1.15, nightLights);
    addTree(group, -2.5, 1.2, 0.9);
    addTree(group, 2.5, 1.2, 0.9);
  } else if (type === 'PRISON_MEMORIAL') {
    // Solemn monument obelisk
    const baseStep = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.32, 2.1), stoneMat);
    baseStep.position.set(0, 0.18, 0.2);
    group.add(baseStep);

    const obelisk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.52, 2.8, 4),
      new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.55 })
    );
    obelisk.rotation.y = Math.PI / 4;
    obelisk.position.set(0, 1.72, 0.2);
    obelisk.castShadow = true;
    group.add(obelisk);

    const goldPlaque = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.75, 0.08), goldMat);
    goldPlaque.position.set(0, 1.25, 0.58);
    group.add(goldPlaque);

    // Historical barrack blocks behind
    for (const bx of [-1.75, 1.75]) {
      const block = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.75, 1.8), stoneMat);
      block.position.set(bx, 0.42, -1.1);
      block.castShadow = true;
      group.add(block);
    }

    addLantern(group, -0.9, 0.5, 1.2, nightLights);
    addLantern(group, 0.9, 0.5, 1.2, nightLights);
    addTree(group, -2.4, 1.3, 1.0, 0x265c34);
    addTree(group, 2.4, 1.3, 1.0, 0x265c34);
  } else if (type === 'CATHEDRAL') {
    const nave = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 1.35, 3.0),
      new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.7 })
    );
    nave.position.set(0, 0.72, -0.2);
    nave.castShadow = true;
    group.add(nave);

    const naveRoof = new THREE.Mesh(
      new THREE.ConeGeometry(1.9, 0.9, 4),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.6 })
    );
    naveRoof.rotation.y = Math.PI / 4;
    naveRoof.scale.set(0.95, 1, 1.2);
    naveRoof.position.set(0, 1.82, -0.2);
    group.add(naveRoof);

    // Tall central Gothic bell spire
    const spireBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 1.9, 0.9),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.65 })
    );
    spireBase.position.set(0, 1.5, 1.1);
    spireBase.castShadow = true;
    group.add(spireBase);

    const spireTop = new THREE.Mesh(
      new THREE.ConeGeometry(0.62, 1.45, 6),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 })
    );
    spireTop.position.set(0, 3.15, 1.1);
    spireTop.castShadow = true;
    group.add(spireTop);

    // Cross on pinnacle
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.06), goldMat);
    crossV.position.set(0, 4.05, 1.1);
    group.add(crossV);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.06), goldMat);
    crossH.position.set(0, 4.12, 1.1);
    group.add(crossH);

    addLantern(group, -0.7, 1.1, 1.65, nightLights);
    addLantern(group, 0.7, 1.1, 1.65, nightLights);
    addTree(group, -2.2, 0.9, 1.0);
    addTree(group, 2.2, 0.9, 1.0);
  } else if (type === 'RIVER_CRAFT') {
    // Shimmering Saigon river front half
    const water = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.08, 2.2),
      new THREE.MeshStandardMaterial({ color: 0x1e6091, roughness: 0.25, metalness: 0.35 })
    );
    water.position.set(0, 0.07, 1.35);
    group.add(water);

    // Wooden pier
    const pier = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 1.5), darkWoodMat);
    pier.position.set(-0.7, 0.2, 0.95);
    pier.castShadow = true;
    group.add(pier);

    // Heritage wooden boat gently bobbing
    const boat = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 0.42), darkWoodMat);
    boat.position.set(0.95, 0.18, 1.55);
    group.add(boat);

    // Traditional pottery kiln / heritage pavilion on riverbank
    const kiln = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.95, 1.15, 16),
      new THREE.MeshStandardMaterial({ color: 0xa14d2e, roughness: 0.85 })
    );
    kiln.position.set(-0.8, 0.62, -1.05);
    kiln.castShadow = true;
    group.add(kiln);

    const pavilion = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 1.2), creamWallMat);
    pavilion.position.set(1.15, 0.45, -1.0);
    pavilion.castShadow = true;
    group.add(pavilion);

    const pavRoof = new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.55, 4), redRoofMat);
    pavRoof.rotation.y = Math.PI / 4;
    pavRoof.position.set(1.15, 1.12, -1.0);
    group.add(pavRoof);

    animFn = (t) => {
      boat.position.y = 0.18 + Math.sin(t * 2.2) * 0.04;
      boat.rotation.z = Math.sin(t * 1.8) * 0.04;
    };

    addLantern(group, -0.7, 0.65, 1.55, nightLights);
    addLantern(group, 1.15, 0.9, -0.3, nightLights);
    addTree(group, -2.3, -0.8, 1.05);
    addTree(group, 2.4, -0.9, 1.1);
  } else {
    // HERITAGE_HOUSE: Southern Vietnamese 3-bay wooden house & ancestral screen
    const house = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.0, 1.8), darkWoodMat);
    house.position.set(0, 0.56, -0.45);
    house.castShadow = true;
    group.add(house);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.65, 0.95, 4), redRoofMat);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.18, 1, 0.82);
    roof.position.set(0, 1.52, -0.45);
    roof.castShadow = true;
    group.add(roof);

    // Ancestral screen (Bình phong) in courtyard
    const screen = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 0.16), creamWallMat);
    screen.position.set(0, 0.4, 1.55);
    screen.castShadow = true;
    group.add(screen);

    addLantern(group, -1.1, 1.0, 0.55, nightLights);
    addLantern(group, 1.1, 1.0, 0.55, nightLights);
    addTree(group, -2.35, -0.9, 1.1);
    addTree(group, 2.35, -0.9, 1.05);
    addTree(group, -2.0, 1.4, 0.85);
  }

  return { group, animate: animFn };
}

export interface HcmRedAddress3DViewerProps {
  challenge: RedAddressChallenge;
  onClose: () => void;
  onStartCheckin?: () => void;
}

export const HcmRedAddress3DViewer: React.FC<HcmRedAddress3DViewerProps> = ({
  challenge,
  onClose,
  onStartCheckin,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [nightMode, setNightMode] = useState(false);
  const [glbStatus, setGlbStatus] = useState<string>('');
  const [customGlbUrl, setCustomGlbUrl] = useState<string | null>(null);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;
  const nightModeRef = useRef(nightMode);
  nightModeRef.current = nightMode;

  const orbitStateRef = useRef({ yaw: 0.55, pitch: 0.42, distance: 7.4 });
  const archInfo = resolveArchetype(challenge.siteId);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(nightModeRef.current ? 0x0f172a : 0xfbf6ea);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.72);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xfff5e0, 1.25);
    sunLight.position.set(6, 9, 6);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xc7d2fe, 0.35);
    fillLight.position.set(-5, 4, -5);
    scene.add(fillLight);

    const nightLights: THREE.PointLight[] = [];
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const { group: proceduralGroup, animate: animDiorama } = buildDiorama(archInfo.type, nightLights);
    rootGroup.add(proceduralGroup);

    // Load custom uploaded .GLB or pre-hosted /assets/3d/<siteId>.glb if available
    const glbUrlToLoad = customGlbUrl || `/assets/3d/${challenge.siteId}.glb`;
    const loader = new GLTFLoader();
    loader.load(
      glbUrlToLoad,
      (gltf) => {
        rootGroup.remove(proceduralGroup);
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 4.2 / maxDim;
        model.scale.setScalar(scale);
        model.position.sub(center.multiplyScalar(scale));
        model.position.y += (size.y * scale) / 2;
        rootGroup.add(model);
        setGlbStatus(customGlbUrl ? 'Đang hiển thị mô hình 3D (.GLB) bạn vừa nạp!' : 'Đang hiển thị bản quét 3D thực tế (.GLB)!');
      },
      undefined,
      () => {
        if (customGlbUrl) {
          setGlbStatus('Không đọc được file .GLB — đang hiển thị lại Sa bàn 3D Three.js.');
        }
      }
    );

    // Pointer drag orbit + wheel zoom
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      setAutoRotate(false);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      orbitStateRef.current.yaw -= dx * 0.008;
      orbitStateRef.current.pitch = Math.max(0.14, Math.min(1.25, orbitStateRef.current.pitch + dy * 0.006));
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      orbitStateRef.current.distance = Math.max(
        4.2,
        Math.min(12.5, orbitStateRef.current.distance + e.deltaY * 0.004)
      );
    };

    const dom = renderer.domElement;
    dom.style.touchAction = 'none';
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();

      if (autoRotateRef.current && !isDragging) {
        orbitStateRef.current.yaw += 0.0045;
      }

      // Dynamic Day / Night lighting
      const isNight = nightModeRef.current;
      scene.background = new THREE.Color(isNight ? 0x0f172a : 0xfbf6ea);
      ambient.intensity = isNight ? 0.3 : 0.75;
      sunLight.intensity = isNight ? 0.28 : 1.25;
      sunLight.color.setHex(isNight ? 0x93c5fd : 0xfff5e0);
      for (const nl of nightLights) {
        nl.intensity = isNight ? 2.4 : 0;
      }

      animDiorama(t);

      const { yaw, pitch, distance } = orbitStateRef.current;
      camera.position.set(
        distance * Math.cos(pitch) * Math.sin(yaw),
        distance * Math.sin(pitch) + 0.9,
        distance * Math.cos(pitch) * Math.cos(yaw)
      );
      camera.lookAt(0, 0.9, 0);
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [challenge.siteId, archInfo.type, customGlbUrl]);

  const handleGlbFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setCustomGlbUrl(blobUrl);
  };

  return (
    <div className="fixed inset-0 z-[140] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white w-full max-w-4xl max-h-[92vh] rounded-3xl border-2 border-amber-300 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#7F1D1D] to-[#B45309] text-white px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Box className="w-5 h-5 text-amber-200 flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] font-black uppercase tracking-widest text-amber-200">
                Sa Bàn Kiến Trúc 3D Tương Tác 360° · {archInfo.label}
              </div>
              <h3 className="font-serif text-base sm:text-lg font-black truncate">{challenge.site.name}</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3D Viewport */}
        <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] bg-[#fbf6ea]">
          <div ref={mountRef} className="w-full h-full min-h-[340px] sm:min-h-[420px]" />

          {/* Floating Controls */}
          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/90 hover:bg-white text-slate-900 text-[11px] font-bold shadow cursor-pointer border border-slate-200"
            >
              {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{autoRotate ? 'Dừng xoay' : 'Tự xoay 360°'}</span>
            </button>
            <button
              type="button"
              onClick={() => setNightMode((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/90 hover:bg-white text-slate-900 text-[11px] font-bold shadow cursor-pointer border border-slate-200"
            >
              {nightMode ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-indigo-700" />}
              <span>{nightMode ? 'Chế độ Ngày' : 'Đèn Đêm'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                orbitStateRef.current.distance = Math.max(4.2, orbitStateRef.current.distance - 1.1);
              }}
              className="p-1.5 rounded-xl bg-white/90 hover:bg-white text-slate-900 shadow cursor-pointer border border-slate-200"
              title="Phóng to"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                orbitStateRef.current.distance = Math.min(12.5, orbitStateRef.current.distance + 1.1);
              }}
              className="p-1.5 rounded-xl bg-white/90 hover:bg-white text-slate-900 shadow cursor-pointer border border-slate-200"
              title="Thu nhỏ"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                orbitStateRef.current = { yaw: 0.55, pitch: 0.42, distance: 7.4 };
                setAutoRotate(true);
              }}
              className="p-1.5 rounded-xl bg-white/90 hover:bg-white text-slate-900 shadow cursor-pointer border border-slate-200"
              title="Góc nhìn mặc định"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Upload custom .GLB scan preview */}
          <div className="absolute top-3 right-3">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900/90 hover:bg-indigo-900 text-amber-200 text-[11px] font-bold shadow cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>Nạp bản quét .GLB</span>
              <input type="file" accept=".glb,.gltf" onChange={handleGlbFileSelect} className="hidden" />
            </label>
          </div>

          <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/55 text-white text-[11px] font-semibold">
            🖱️ Kéo chuột / vuốt tay để xoay 360° · Cuộn để phóng to/thu nhỏ
          </div>
        </div>

        {/* Footer Architectural Info + Action */}
        <div className="p-4 bg-[#FFFDF8] border-t border-amber-200 space-y-2.5">
          {glbStatus && (
            <div className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
              ✓ {glbStatus}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1 text-xs text-slate-700">
              <div className="font-bold text-rose-950 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-rose-700" />
                <span>{challenge.site.address}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {archInfo.archNotes.map((note, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-950"
                  >
                    ✦ {note}
                  </span>
                ))}
              </div>
            </div>

            {onStartCheckin && (
              <button
                type="button"
                onClick={onStartCheckin}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B1E2E] to-[#B45309] text-amber-100 text-xs font-black hover:brightness-110 cursor-pointer shadow-sm flex-shrink-0"
              >
                <Compass className="w-4 h-4" />
                <span>Bắt đầu Check-in &amp; Thử thách →</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
