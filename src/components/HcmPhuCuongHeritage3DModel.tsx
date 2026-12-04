import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  RotateCw,
  Maximize2,
  Sparkles,
  Sun,
  Moon,
  ChevronRight,
  Users,
  Pause,
  Play,
} from 'lucide-react';
import { hcmSfx } from '../services/hcmSoundEffects';

interface HcmPhuCuongHeritage3DModelProps {
  onOpenHeritage3D?: () => void;
  className?: string;
  isCompact?: boolean;
  active?: boolean;
}

export const HcmPhuCuongHeritage3DModel: React.FC<HcmPhuCuongHeritage3DModelProps> = ({
  onOpenHeritage3D,
  className = '',
  isCompact = false,
  active = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animation & Rendering state refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const requestRef = useRef<number | null>(null);

  // Controls state
  const [isAutoRotating, setIsAutoRotating] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [isNightMode, setIsNightMode] = useState(false);
  const [showVisitors, setShowVisitors] = useState(true);
  const [pauseVisitors, setPauseVisitors] = useState(false);
  const [cameraView, setCameraView] = useState<'ISOMETRIC' | 'FRONT' | 'TOP'>('ISOMETRIC');
  const [isLoaded, setIsLoaded] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const renderSettings = useRef({
    auto: isAutoRotating,
    night: isNightMode,
    active,
    showVisitors: true,
    pauseVisitors: false,
  });
  renderSettings.current = {
    auto: isAutoRotating,
    night: isNightMode,
    active,
    showVisitors,
    pauseVisitors,
  };
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => { if (preference.matches) setIsAutoRotating(false); };
    preference.addEventListener('change', change);
    return () => preference.removeEventListener('change', change);
  }, []);

  // Drag interaction state
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const sphericalRef = useRef({
    radius: isCompact ? 23 : 13.6,
    theta: Math.PI / 4.2, // Horizontal angle (around Y)
    phi: Math.PI / 3.1, // Vertical angle (from zenith)
  });
  
  // Tốc độ tự xoay: Giảm 50% (0.00375) để chuyển động cực kỳ êm dịu, trang nghiêm
  const autoRotateSpeedRef = useRef(0.00375);

  const applyCameraView = useCallback((view: 'ISOMETRIC' | 'FRONT' | 'TOP') => {
    setCameraView(view);
    if (view === 'ISOMETRIC') {
      sphericalRef.current.phi = Math.PI / 3.1;
      sphericalRef.current.theta = Math.PI / 4.2;
      sphericalRef.current.radius = isCompact ? 23 : 13.6;
    } else if (view === 'FRONT') {
      sphericalRef.current.phi = Math.PI / 2.25;
      sphericalRef.current.theta = 0;
      sphericalRef.current.radius = isCompact ? 21 : 12.2;
      if (modelGroupRef.current) {
        modelGroupRef.current.rotation.y = 0;
      }
    } else if (view === 'TOP') {
      sphericalRef.current.phi = Math.PI / 5.5;
      sphericalRef.current.radius = isCompact ? 24 : 14.8;
    }
    updateCameraPosition();
  }, [isCompact]);

  const updateCameraPosition = () => {
    if (!cameraRef.current) return;
    const { radius, theta, phi } = sphericalRef.current;

    const x = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.cos(theta);

    cameraRef.current.position.set(x, y + 1.45, z);
    cameraRef.current.lookAt(0, 2.1, 0);
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // 1. SCENE SETUP
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. CAMERA SETUP
    const width = container.clientWidth || 480;
    const height = container.clientHeight || 360;
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    cameraRef.current = camera;
    updateCameraPosition();

    // 3. RENDERER SETUP (Transparent canvas so it blends seamlessly with container)
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglFailed(true);
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isCompact ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    rendererRef.current = renderer;

    // 4. PROCEDURAL TEXTURES (VẬT LIỆU CHUẨN THỰC ĐỊA NHÀ TRUYỀN THỐNG ĐẤT THỦ)
    // 4.0 Contact shadow mềm mại dưới bệ móng
    const createShadowTexture = () => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d')!;
      const grad = ctx.createRadialGradient(128, 128, 40, 128, 128, 128);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.42)');
      grad.addColorStop(0.5, 'rgba(30, 41, 59, 0.22)');
      grad.addColorStop(0.8, 'rgba(51, 65, 85, 0.06)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
      return new THREE.CanvasTexture(c);
    };
    const shadowTexture = createShadowTexture();

    // 4.1 Bảng hiệu "DI TÍCH LỊCH SỬ - VĂN HÓA / NHÀ VIỆC PHÚ CƯỜNG"
    const createSignboardTexture = () => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 160;
      const ctx = c.getContext('2d')!;
      // Nền men gốm trắng ngà viền chỉ vàng hoàng gia
      ctx.fillStyle = '#FFFDF7';
      ctx.fillRect(0, 0, 512, 160);
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 6;
      ctx.strokeRect(6, 6, 500, 148);
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 2;
      ctx.strokeRect(12, 12, 488, 136);

      ctx.fillStyle = '#B45309';
      ctx.font = 'bold 20px "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('DI TÍCH LỊCH SỬ - VĂN HÓA CẤP TỈNH', 256, 36);

      ctx.fillStyle = '#881337';
      ctx.font = 'bold 36px "Times New Roman", serif';
      ctx.fillText('NHÀ VIỆC PHÚ CƯỜNG', 256, 76);

      ctx.fillStyle = '#1E293B';
      ctx.font = 'bold 22px "Times New Roman", serif';
      ctx.fillText('NHÀ TRUYỀN THỐNG PHƯỜNG THỦ DẦU MỘT', 256, 116);
      return new THREE.CanvasTexture(c);
    };
    const signboardTexture = createSignboardTexture();

    // 4.2 Mái ngói đỏ nung âm dương (Terracotta Roof Tile)
    const createRoofTexture = () => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#C2410C';
      ctx.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 16) {
        ctx.fillStyle = '#7C2D12';
        ctx.fillRect(0, y, 256, 4);
        ctx.fillStyle = '#EA580C';
        ctx.fillRect(0, y + 4, 256, 4);
        ctx.fillStyle = '#FB923C';
        ctx.fillRect(0, y + 8, 256, 2);
      }
      for (let x = 0; x < 256; x += 16) {
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.fillRect(x, 0, 3, 256);
        ctx.fillStyle = 'rgba(255,255,255,0.18)';
        ctx.fillRect(x + 3, 0, 2, 256);
      }
      return new THREE.CanvasTexture(c);
    };
    const roofTexture = createRoofTexture();
    roofTexture.wrapS = THREE.RepeatWrapping;
    roofTexture.wrapT = THREE.RepeatWrapping;
    roofTexture.repeat.set(6, 6);

    // 4.3 Nan chớp gỗ nâu sẫm (Wooden Louvers for Windows)
    const createLouverTexture = () => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 128;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#451A03';
      ctx.fillRect(0, 0, 64, 128);
      for (let y = 0; y < 128; y += 8) {
        ctx.fillStyle = '#290D01';
        ctx.fillRect(0, y, 64, 2);
        ctx.fillStyle = '#5A2609';
        ctx.fillRect(0, y + 2, 64, 4);
      }
      return new THREE.CanvasTexture(c);
    };
    const louverTexture = createLouverTexture();

    // 4.4 Đá Granite chân móng chẻ xám
    const createStoneTexture = () => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#374151';
      ctx.fillRect(0, 0, 128, 128);
      ctx.fillStyle = '#4B5563';
      for (let i = 0; i < 500; i++) {
        ctx.fillRect(Math.random() * 128, Math.random() * 128, Math.random() * 3 + 1, Math.random() * 3 + 1);
      }
      ctx.strokeStyle = '#1F2937';
      ctx.lineWidth = 2;
      for (let y = 0; y < 128; y += 32) {
        ctx.strokeRect(0, y, 128, 32);
      }
      return new THREE.CanvasTexture(c);
    };
    const stoneTexture = createStoneTexture();
    stoneTexture.wrapS = THREE.RepeatWrapping;
    stoneTexture.wrapT = THREE.RepeatWrapping;
    stoneTexture.repeat.set(4, 2);

    // 4.5 Lát đá sân gạch hoa cương (Paved Courtyard Texture)
    const createCourtyardTexture = () => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(0, 0, 128, 128);
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(2, 2, 60, 60);
      ctx.fillRect(66, 2, 60, 60);
      ctx.fillRect(2, 66, 60, 60);
      ctx.fillRect(66, 66, 60, 60);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(0, 0, 128, 128);
      ctx.strokeRect(64, 0, 64, 128);
      ctx.strokeRect(0, 64, 128, 64);
      return new THREE.CanvasTexture(c);
    };
    const courtyardTexture = createCourtyardTexture();
    courtyardTexture.wrapS = THREE.RepeatWrapping;
    courtyardTexture.wrapT = THREE.RepeatWrapping;
    courtyardTexture.repeat.set(12, 12);

    // 4.6 Men gốm sứ hoa lam Bình Dương (Blue & White Porcelain)
    const createPorcelainTexture = () => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, 128, 128);
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(64, 64, 38, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(64, 64, 14, 0, Math.PI * 2);
      ctx.fill();
      return new THREE.CanvasTexture(c);
    };
    const porcelainTexture = createPorcelainTexture();

    // 5. MATERIALS
    const wallOchreMat = new THREE.MeshStandardMaterial({
      color: 0xFDE68A, // Vàng kem hoàng yến Pháp - Đông Dương
      roughness: 0.65,
      metalness: 0.04,
    });

    const wallTrimMat = new THREE.MeshStandardMaterial({
      color: 0xF59E0B, // Phào chỉ đắp nổi vàng đồng ấm
      roughness: 0.58,
      metalness: 0.08,
    });

    const roofMat = new THREE.MeshStandardMaterial({
      map: roofTexture,
      color: 0xC94024, // Ngói đỏ tươi sáng
      roughness: 0.42,
      metalness: 0.06,
    });

    const corbelWoodMat = new THREE.MeshStandardMaterial({
      color: 0x3E1805, // Gỗ gụ sẫm cho con sơn đỡ mái
      roughness: 0.55,
      metalness: 0.1,
    });

    const ceramicEmeraldMat = new THREE.MeshStandardMaterial({
      color: 0x047857, // Con tiện men ngọc lục Đất Thủ
      roughness: 0.25,
      metalness: 0.45,
    });

    const stoneMat = new THREE.MeshStandardMaterial({
      map: stoneTexture,
      roughness: 0.88,
    });

    const courtyardMat = new THREE.MeshStandardMaterial({
      map: courtyardTexture,
      roughness: 0.85,
    });

    const porcelainMat = new THREE.MeshStandardMaterial({
      map: porcelainTexture,
      roughness: 0.2,
      metalness: 0.1,
    });

    const doorDarkWoodMat = new THREE.MeshStandardMaterial({
      color: 0x2A1205, // Cửa gỗ 4 cánh màu nâu đen
      roughness: 0.5,
      metalness: 0.1,
    });

    const louverWindowMat = new THREE.MeshStandardMaterial({
      map: louverTexture,
      roughness: 0.55,
      metalness: 0.1,
    });

    const glassWindowMat = new THREE.MeshStandardMaterial({
      color: 0x1E293B,
      roughness: 0.15,
      metalness: 0.85,
    });

    const goldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xF59E0B,
      roughness: 0.35,
      metalness: 0.65,
    });

    const brassLanternMat = new THREE.MeshStandardMaterial({
      color: 0xD97706,
      metalness: 0.8,
      roughness: 0.3,
    });

    const lanternGlowMat = new THREE.MeshStandardMaterial({
      color: 0xFEF08A,
      emissive: 0xF59E0B,
      emissiveIntensity: 0.7,
      roughness: 0.2,
    });

    // 6. BUILD 3D ARCHITECTURAL MODEL (NHÀ TRUYỀN THỐNG THÀNH PHỐ THỦ DẦU MỘT)
    const modelGroup = new THREE.Group();
    modelGroupRef.current = modelGroup;

    // Helper tạo khối cửa sổ vòm cuốn hình bán nguyệt chuẩn (Extruded Arch Window)
    const createArchedShapeGeo = (w: number, h: number, depth: number) => {
      const shape = new THREE.Shape();
      const r = w / 2;
      const rectH = Math.max(0.05, h - r);
      shape.moveTo(-r, 0);
      shape.lineTo(-r, rectH);
      shape.absarc(0, rectH, r, Math.PI, 0, true);
      shape.lineTo(r, 0);
      shape.lineTo(-r, 0);

      const geo = new THREE.ExtrudeGeometry(shape, {
        steps: 1,
        depth,
        bevelEnabled: false,
      });
      geo.center();
      return geo;
    };

    // --- A. CONTACT SHADOW & SÂN LÁT ĐÁ GRANITE ---
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -0.15;
    modelGroup.add(contactShadow);

    // Sân lát đá granite hoa cương xám nhạt tự nhiên
    const groundGeo = new THREE.CylinderGeometry(6.6, 6.8, 0.2, 64);
    const ground = new THREE.Mesh(groundGeo, courtyardMat);
    ground.position.y = -0.05;
    ground.receiveShadow = true;
    modelGroup.add(ground);

    // Thảm cỏ mềm mại bao quanh sân
    const lawnGeo = new THREE.RingGeometry(4.8, 6.6, 48);
    const lawn = new THREE.Mesh(
      lawnGeo,
      new THREE.MeshStandardMaterial({ color: 0x22C55E, roughness: 0.82, side: THREE.DoubleSide })
    );
    lawn.rotation.x = -Math.PI / 2;
    lawn.position.y = 0.055;
    lawn.receiveShadow = true;
    modelGroup.add(lawn);

    // Lối đi lát gạch nung Bát Tràng từ tam cấp ra sân
    const walkwayGeo = new THREE.BoxGeometry(2.0, 0.02, 1.8);
    const walkway = new THREE.Mesh(walkwayGeo, roofMat);
    walkway.position.set(0, 0.06, 4.4);
    walkway.receiveShadow = true;
    modelGroup.add(walkway);

    // Chân bệ móng đá khối chính của Nhà Việc Phú Cường
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(6.9, 0.45, 5.7), stoneMat);
    plinth.position.y = 0.225;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    modelGroup.add(plinth);

    // Bậc tam cấp bằng đá hoa cương xám rộng phía trước (Front Steps)
    for (let s = 0; s < 4; s++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(2.6 - s * 0.14, 0.12, 0.42),
        stoneMat
      );
      step.position.set(0, 0.06 + s * 0.12, 2.85 + (3 - s) * 0.28);
      step.castShadow = true;
      step.receiveShadow = true;
      modelGroup.add(step);
    }

    // Đôn tường chắn vát dốc hai bên bậc tam cấp (Cheek Walls)
    [-1.4, 1.4].forEach((xSide) => {
      const cheek = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.45, 1.15),
        wallOchreMat
      );
      cheek.position.set(xSide, 0.26, 3.25);
      cheek.rotation.x = -0.18;
      cheek.castShadow = true;
      modelGroup.add(cheek);

      // Đôn trụ đầu bậc tam cấp có phào chỉ
      const post = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.48, 0.32),
        wallTrimMat
      );
      post.position.set(xSide, 0.24, 3.8);
      post.castShadow = true;
      modelGroup.add(post);

      // Chậu gốm hoa lam Đất Thủ đặt trên đôn trụ
      const planter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.12, 0.24, 16),
        porcelainMat
      );
      planter.position.set(xSide, 0.58, 3.8);
      planter.castShadow = true;
      modelGroup.add(planter);

      // Cây kiểng bonsai tỉa tròn nghệ thuật trong chậu
      const bonsai = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.18, 1),
        new THREE.MeshStandardMaterial({ color: 0x15803D, roughness: 0.8 })
      );
      bonsai.position.set(xSide, 0.74, 3.8);
      bonsai.castShadow = true;
      modelGroup.add(bonsai);

      // Điểm xuyết hoa vàng nhỏ
      const blossom = new THREE.Mesh(
        new THREE.SphereGeometry(0.04, 6, 6),
        new THREE.MeshBasicMaterial({ color: 0xFDE047 })
      );
      blossom.position.set(xSide + 0.06, 0.85, 3.85);
      modelGroup.add(blossom);
    });

    // BỒN HOA CONG PHÍA TRƯỚC (Curved Front Garden Retaining Wall)
    // Đặc trưng kiến trúc cảnh quan thực tế của Nhà truyền thống Phú Cường
    const flowerbedCurve = new THREE.Group();
    for (let a = -1.2; a <= 1.2; a += 0.2) {
      if (Math.abs(a) < 0.4) continue; // Chừa lối vào tam cấp trung tâm
      const r = 4.6;
      const x = Math.sin(a) * r;
      const z = Math.cos(a) * r - 0.7;

      // Đoạn bờ kè bồn hoa quét vôi vàng
      const wallSeg = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.22, 0.16),
        wallOchreMat
      );
      wallSeg.position.set(x, 0.11, z);
      wallSeg.rotation.y = a;
      wallSeg.castShadow = true;
      flowerbedCurve.add(wallSeg);

      // Bờ diềm gạch nung bo nóc
      const capSeg = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.05, 0.2),
        wallTrimMat
      );
      capSeg.position.set(x, 0.23, z);
      capSeg.rotation.y = a;
      flowerbedCurve.add(capSeg);

      // Cây bụi hoa nở rực rỡ bên trong bồn
      const flowerColor = Math.random() > 0.5 ? 0xEF4444 : 0xFBBF24;
      const shrub = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.16, 1),
        new THREE.MeshStandardMaterial({ color: 0x16A34A, roughness: 0.85 })
      );
      shrub.position.set(x * 0.92, 0.22, z * 0.92);
      flowerbedCurve.add(shrub);

      const petal = new THREE.Mesh(
        new THREE.SphereGeometry(0.04, 6, 6),
        new THREE.MeshBasicMaterial({ color: flowerColor })
      );
      petal.position.set(x * 0.92, 0.34, z * 0.92);
      flowerbedCurve.add(petal);
    }
    modelGroup.add(flowerbedCurve);

    // --- B. TẦNG TRỆT: HÀNH LANG VÒM CUỐN & 5 NHỊP VÒM MẶT TIỀN ---
    const core1 = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.85, 3.6), wallOchreMat);
    core1.position.set(0, 1.38, 0);
    core1.castShadow = true;
    core1.receiveShadow = true;
    modelGroup.add(core1);

    // Cửa chính 4 cánh gỗ nâu sậm ở giữa (Double Folding Doors)
    const mainDoor = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 0.08), doorDarkWoodMat);
    mainDoor.position.set(0, 1.2, 1.82);
    modelGroup.add(mainDoor);

    // Khung chỉ nẹp cửa chính
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.58, 0.04), wallTrimMat);
    doorFrame.position.set(0, 1.2, 1.8);
    modelGroup.add(doorFrame);

    // 2 Đèn lồng vách cổ điển Pháp hai bên cửa chính (Wall Sconces)
    [-0.92, 0.92].forEach((xPos) => {
      const sconceArm = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.14), brassLanternMat);
      sconceArm.rotation.x = Math.PI / 2;
      sconceArm.position.set(xPos, 1.6, 1.86);
      modelGroup.add(sconceArm);

      const sconceGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.12, 6), lanternGlowMat);
      sconceGlass.position.set(xPos, 1.6, 1.93);
      modelGroup.add(sconceGlass);
    });

    // 2 Cửa sổ tầng trệt hai bên
    [-1.6, 1.6].forEach((xPos) => {
      const gWindow = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.15, 0.06), louverWindowMat);
      gWindow.position.set(xPos, 1.35, 1.82);
      modelGroup.add(gWindow);
    });

    // 16 Cột vuông hành lang vòm cuốn (Arcade Pillars)
    const pillarPositions: [number, number, number][] = [
      // Mặt trước (Front 6 cột tạo 5 nhịp vòm)
      [-2.85, 1.38, 2.35],
      [-1.9, 1.38, 2.35],
      [-0.95, 1.38, 2.35],
      [0.95, 1.38, 2.35],
      [1.9, 1.38, 2.35],
      [2.85, 1.38, 2.35],
      // Mặt sau (Back)
      [-2.85, 1.38, -2.35],
      [-1.9, 1.38, -2.35],
      [-0.95, 1.38, -2.35],
      [0.95, 1.38, -2.35],
      [1.9, 1.38, -2.35],
      [2.85, 1.38, -2.35],
      // Hai bên sườn (Sides)
      [-2.85, 1.38, 0.78],
      [-2.85, 1.38, -0.78],
      [2.85, 1.38, 0.78],
      [2.85, 1.38, -0.78],
    ];

    pillarPositions.forEach(([x, y, z]) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.85, 0.34), wallOchreMat);
      pillar.position.set(x, y, z);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      modelGroup.add(pillar);

      const capTop = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.42), wallTrimMat);
      capTop.position.set(x, y + 0.9, z);
      modelGroup.add(capTop);

      const capBottom = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.42), wallTrimMat);
      capBottom.position.set(x, y - 0.9, z);
      modelGroup.add(capBottom);
    });

    // 5 Nhịp vòm cuốn bán nguyệt mặt trước (Ground Floor Front Arches)
    const archFrontSpans = [-2.375, -1.425, 0, 1.425, 2.375];
    archFrontSpans.forEach((xPos) => {
      const archTop = new THREE.Mesh(
        new THREE.BoxGeometry(xPos === 0 ? 1.6 : 0.85, 0.24, 0.35),
        wallTrimMat
      );
      archTop.position.set(xPos, 2.25, 2.35);
      archTop.castShadow = true;
      modelGroup.add(archTop);

      const keystone = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 0.38), goldTrimMat);
      keystone.position.set(xPos, 2.26, 2.35);
      modelGroup.add(keystone);
    });

    // LAN CAN CON TIỆN GỐM XANH MEN NGỌC ĐẤT THỦ (Turned Ceramic Balusters)
    // Từng con tiện tròn trịa tráng men ngọc xanh lục đặc trưng
    const addBalusterSection = (startX: number, endX: number, z: number, isAlongX = true) => {
      const stepDist = 0.12;
      const count = Math.floor(Math.abs((isAlongX ? endX - startX : 0)) / stepDist) || 4;
      
      // Thanh lan can trên và dưới
      const length = Math.abs(endX - startX);
      const railTop = new THREE.Mesh(new THREE.BoxGeometry(length, 0.06, 0.12), wallTrimMat);
      railTop.position.set((startX + endX) / 2, 0.86, z);
      modelGroup.add(railTop);

      const railBottom = new THREE.Mesh(new THREE.BoxGeometry(length, 0.06, 0.12), wallTrimMat);
      railBottom.position.set((startX + endX) / 2, 0.48, z);
      modelGroup.add(railBottom);

      for (let i = 0; i <= count; i++) {
        const t = count === 0 ? 0.5 : i / count;
        const xPos = startX + (endX - startX) * t;
        const baluster = new THREE.Mesh(
          new THREE.CylinderGeometry(0.028, 0.034, 0.34, 10),
          ceramicEmeraldMat
        );
        baluster.position.set(xPos, 0.67, z);
        baluster.castShadow = true;
        modelGroup.add(baluster);
      }
    };

    // 4 khoảng lan can mặt trước
    addBalusterSection(-2.7, -2.05, 2.35);
    addBalusterSection(-1.75, -1.1, 2.35);
    addBalusterSection(1.1, 1.75, 2.35);
    addBalusterSection(2.05, 2.7, 2.35);

    // Lan can 2 bên hông tầng trệt
    [-2.85, 2.85].forEach((xPos) => {
      [1.56, 0, -1.56].forEach((zCenter) => {
        const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.45, 1.25), ceramicEmeraldMat);
        sideRail.position.set(xPos, 0.68, zCenter);
        sideRail.castShadow = true;
        modelGroup.add(sideRail);
      });
    });

    // --- C. HỆ MÁI HIÊN TẦNG 1 & CON SƠN GỖ (CORBELS) ---
    const lowerRoof = new THREE.Mesh(new THREE.BoxGeometry(6.7, 0.18, 5.5), roofMat);
    lowerRoof.position.set(0, 2.42, 0);
    lowerRoof.castShadow = true;
    lowerRoof.receiveShadow = true;
    modelGroup.add(lowerRoof);

    const lowerEave = new THREE.Mesh(new THREE.BoxGeometry(6.9, 0.08, 5.7), goldTrimMat);
    lowerEave.position.set(0, 2.33, 0);
    modelGroup.add(lowerEave);

    // Hàng Con Sơn Gỗ Đỡ Mái Hiên (Wooden Corbels under lower roof)
    for (let c = -3.2; c <= 3.2; c += 0.45) {
      const corbelFront = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.3), corbelWoodMat);
      corbelFront.position.set(c, 2.26, 2.65);
      corbelFront.castShadow = true;
      modelGroup.add(corbelFront);

      const corbelBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.3), corbelWoodMat);
      corbelBack.position.set(c, 2.26, -2.65);
      corbelBack.castShadow = true;
      modelGroup.add(corbelBack);
    }

    // --- D. BẢNG HIỆU DI TÍCH: "NHÀ TRUYỀN THỐNG THÀNH PHỐ THỦ DẦU MỘT" ---
    const signboardPlate = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.52, 0.06),
      new THREE.MeshStandardMaterial({
        map: signboardTexture,
        roughness: 0.3,
        metalness: 0.1,
      })
    );
    signboardPlate.position.set(0, 2.76, 2.05);
    signboardPlate.castShadow = true;
    modelGroup.add(signboardPlate);

    const signFrame = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.6, 0.04), goldTrimMat);
    signFrame.position.set(0, 2.76, 2.03);
    modelGroup.add(signFrame);

    // --- E. TẦNG 2: 3 VÒM CỬA SỔ LỚN & PHÀO CHỈ ĐÔNG DƯƠNG ---
    const floor2 = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.5, 3.4), wallOchreMat);
    floor2.position.set(0, 3.28, 0);
    floor2.castShadow = true;
    floor2.receiveShadow = true;
    modelGroup.add(floor2);

    // Cửa sổ vòm lớn trung tâm (French Grand Arched Window)
    const centerWinGeo = createArchedShapeGeo(1.05, 1.25, 0.06);
    const centerWin = new THREE.Mesh(centerWinGeo, glassWindowMat);
    centerWin.position.set(0, 3.52, 1.72);
    modelGroup.add(centerWin);

    const centerArchMoulding = new THREE.Mesh(createArchedShapeGeo(1.22, 1.35, 0.04), wallTrimMat);
    centerArchMoulding.position.set(0, 3.52, 1.71);
    modelGroup.add(centerArchMoulding);

    // Nan hoa sắt / ô kính chia nhỏ
    const centerGridMat = new THREE.MeshStandardMaterial({ color: 0xFDE68A, roughness: 0.3 });
    const vertMullion = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.15, 0.07), centerGridMat);
    vertMullion.position.set(0, 3.52, 1.73);
    modelGroup.add(vertMullion);

    [-0.2, 0.15].forEach((yOff) => {
      const horizMullion = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.035, 0.07), centerGridMat);
      horizMullion.position.set(0, 3.35 + yOff, 1.73);
      modelGroup.add(horizMullion);
    });

    // Cửa sổ vòm hai bên (Side Arched Louver Windows)
    [-1.45, 1.45].forEach((xPos) => {
      const sideWinGeo = createArchedShapeGeo(0.76, 1.05, 0.06);
      const sideWin = new THREE.Mesh(sideWinGeo, louverWindowMat);
      sideWin.position.set(xPos, 3.45, 1.72);
      modelGroup.add(sideWin);

      const sideMoulding = new THREE.Mesh(createArchedShapeGeo(0.9, 1.15, 0.04), wallTrimMat);
      sideMoulding.position.set(xPos, 3.45, 1.71);
      modelGroup.add(sideMoulding);
    });

    // Ô gió gốm hoa sen / ô thông gió dưới mỗi cửa sổ tầng 2
    [-1.45, 0, 1.45].forEach((xPos) => {
      const ventBox = new THREE.Mesh(
        new THREE.BoxGeometry(xPos === 0 ? 0.75 : 0.55, 0.16, 0.08),
        ceramicEmeraldMat
      );
      ventBox.position.set(xPos, 2.76, 1.72);
      modelGroup.add(ventBox);
    });

    // Cửa sổ 2 mặt bên tầng 2
    [-2.32, 2.32].forEach((xPos) => {
      [-0.72, 0.72].forEach((zPos) => {
        const sideWindow = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.85, 0.65), louverWindowMat);
        sideWindow.position.set(xPos, 3.35, zPos);
        modelGroup.add(sideWindow);
      });
    });

    // --- F. HỆ MÁI CHÍNH TẦNG 2 & CON SƠN ĐỠ MÁI (MAIN ROOF SYSTEM) ---
    for (let c = -2.2; c <= 2.2; c += 0.4) {
      const corbelUpperFront = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.14, 0.28), corbelWoodMat);
      corbelUpperFront.position.set(c, 4.02, 1.82);
      corbelUpperFront.castShadow = true;
      modelGroup.add(corbelUpperFront);

      const corbelUpperBack = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.14, 0.28), corbelWoodMat);
      corbelUpperBack.position.set(c, 4.02, -1.82);
      corbelUpperBack.castShadow = true;
      modelGroup.add(corbelUpperBack);
    }

    const upperEave = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.08, 3.9), goldTrimMat);
    upperEave.position.set(0, 4.08, 0);
    modelGroup.add(upperEave);

    // Helper tạo khối mái dốc tứ diện (4-Hipped Roof with horizontal ridge line)
    const createHippedRoofGeo = (w: number, d: number, rw: number, h: number) => {
      const geo = new THREE.BufferGeometry();
      const hw = w / 2;
      const hd = d / 2;
      const hrw = rw / 2;
      const positions = [
        // Mặt trước (Front trapezoid)
        -hw, 0, hd,   hw, 0, hd,   hrw, h, 0,
        -hw, 0, hd,   hrw, h, 0,  -hrw, h, 0,
        // Mặt sau (Back trapezoid)
        hw, 0, -hd,  -hw, 0, -hd,  -hrw, h, 0,
        hw, 0, -hd,  -hrw, h, 0,   hrw, h, 0,
        // Mặt hông trái (Left triangle)
        -hw, 0, -hd,  -hw, 0, hd,  -hrw, h, 0,
        // Mặt hông phải (Right triangle)
        hw, 0, hd,    hw, 0, -hd,   hrw, h, 0,
      ];
      const uvs = [
        0, 0,  1, 0,  0.8, 1,
        0, 0,  0.8, 1,  0.2, 1,
        0, 0,  1, 0,  0.8, 1,
        0, 0,  0.8, 1,  0.2, 1,
        0, 0,  1, 0,  0.5, 1,
        0, 0,  1, 0,  0.5, 1,
      ];
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.computeVertexNormals();
      return geo;
    };

    // Khối Mái dốc tứ diện truyền thống Đông Dương (4-Hipped Terracotta Roof)
    const hippedRoofGeo = createHippedRoofGeo(5.4, 4.1, 2.0, 1.35);
    const roofMain = new THREE.Mesh(hippedRoofGeo, roofMat);
    roofMain.position.set(0, 4.08, 0);
    roofMain.castShadow = true;
    roofMain.receiveShadow = true;
    modelGroup.add(roofMain);

    // BỜ NÓC ĐỈNH MÁI (Horizontal Ridge Beam along X-axis from x = -1.0 to +1.0)
    const ridgeBeamGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.1, 12);
    const mainRidge = new THREE.Mesh(ridgeBeamGeo, goldTrimMat);
    mainRidge.rotation.z = Math.PI / 2;
    mainRidge.position.set(0, 5.43, 0);
    mainRidge.castShadow = true;
    modelGroup.add(mainRidge);

    // PHÙ ĐIÊU GỐM MEN XANH ĐỈNH NÓC ĐẤT THỦ (Ceramic Merlons & Lotus Finials)
    [-1.0, 0, 1.0].forEach((xPos, idx) => {
      const merlon = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, idx === 1 ? 0.38 : 0.28, 0.14),
        ceramicEmeraldMat
      );
      merlon.position.set(xPos, 5.58, 0);
      merlon.castShadow = true;
      modelGroup.add(merlon);

      const lotusBud = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 8, 8),
        goldTrimMat
      );
      lotusBud.scale.set(0.9, 1.35, 0.9);
      lotusBud.position.set(xPos, 5.58 + (idx === 1 ? 0.28 : 0.22), 0);
      modelGroup.add(lotusBud);
    });

    // 4 ĐƯỜNG BỜ QUYẾT TỎA RA 4 GÓC MÁI (4 Hip Ridges from Ridge ends to 4 Corners)
    const hipCorners = [
      { start: [-1.0, 5.43, 0], end: [-2.7, 4.08, 2.05] },
      { start: [1.0, 5.43, 0], end: [2.7, 4.08, 2.05] },
      { start: [1.0, 5.43, 0], end: [2.7, 4.08, -2.05] },
      { start: [-1.0, 5.43, 0], end: [-2.7, 4.08, -2.05] },
    ];
    hipCorners.forEach(({ start, end }) => {
      const p1 = new THREE.Vector3(...start);
      const p2 = new THREE.Vector3(...end);
      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      const len = p1.distanceTo(p2);
      const hipMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.055, len, 8),
        goldTrimMat
      );
      hipMesh.position.copy(mid);
      hipMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
      hipMesh.castShadow = true;
      modelGroup.add(hipMesh);

      // Đao mái cong nhẹ ở đầu bờ quyết
      const hipTip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.2), ceramicEmeraldMat);
      hipTip.position.set(end[0] * 1.02, end[1] + 0.04, end[2] * 1.02);
      modelGroup.add(hipTip);
    });

    // --- G. CẢNH QUAN & CÂY CỐI THỰC ĐỊA ---
    // Cây hoa sứ cổ thụ bên hông
    const treeGroup = new THREE.Group();
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4B382A, roughness: 0.9 });
    const trunk1 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.8, 8), trunkMat);
    trunk1.position.set(-4.5, 0.9, 2.3);
    trunk1.rotation.z = -0.28;
    trunk1.castShadow = true;
    treeGroup.add(trunk1);

    const trunk2 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 1.3, 8), trunkMat);
    trunk2.position.set(-4.1, 2.0, 2.2);
    trunk2.rotation.z = 0.38;
    trunk2.castShadow = true;
    treeGroup.add(trunk2);

    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.8 });
    const foliage1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9, 1), foliageMat);
    foliage1.position.set(-4.2, 2.7, 2.1);
    foliage1.castShadow = true;
    treeGroup.add(foliage1);

    const foliage2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.7, 1), foliageMat);
    foliage2.position.set(-3.5, 2.4, 1.7);
    foliage2.castShadow = true;
    treeGroup.add(foliage2);

    // Điểm xuyết hoa sứ trắng nhụy vàng
    const blossomMat = new THREE.MeshBasicMaterial({ color: 0xFFFBEB });
    for (let b = 0; b < 10; b++) {
      const blossom = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), blossomMat);
      blossom.position.set(
        -4.2 + (Math.random() - 0.5) * 1.4,
        2.5 + Math.random() * 0.7,
        2.0 + (Math.random() - 0.5) * 1.4
      );
      treeGroup.add(blossom);
    }
    modelGroup.add(treeGroup);

    // Cột cờ Tổ quốc trang trọng bên sảnh
    const flagpoleGroup = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 3.8, 8), goldTrimMat);
    pole.position.set(4.3, 1.9, 2.4);
    pole.castShadow = true;
    flagpoleGroup.add(pole);

    const flag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.85, 0.55),
      new THREE.MeshStandardMaterial({ color: 0xDC2626, side: THREE.DoubleSide })
    );
    flag.position.set(4.75, 3.48, 2.4);
    flagpoleGroup.add(flag);

    const star = new THREE.Mesh(new THREE.CircleGeometry(0.13, 5), new THREE.MeshBasicMaterial({ color: 0xFBBF24 }));
    star.position.set(4.75, 3.48, 2.405);
    flagpoleGroup.add(star);
    modelGroup.add(flagpoleGroup);

    // =========================================================================
    // KHÁCH THAM QUAN & NGƯỜI DÂN TRÊN SÂN NHÀ TRUYỀN THỐNG (3D HERITAGE VISITORS)
    // Thiết kế đồng bộ phong cách kiến trúc, tỷ lệ nhỏ vừa phải để tòa nhà vẫn là điểm nhấn
    // =========================================================================
    const visitorsGroup = new THREE.Group();
    visitorsGroup.name = 'HeritageVisitors';
    modelGroup.add(visitorsGroup);

    interface VisitorObj {
      root: THREE.Group;
      leftLeg: THREE.Mesh;
      rightLeg: THREE.Mesh;
      leftArm: THREE.Mesh;
      rightArm: THREE.Mesh;
      torso: THREE.Mesh;
      head: THREE.Object3D;
      waypoints?: [number, number][];
      wpIdx: number;
      speed: number;
      walkPhase: number;
      walkFreq: number;
      pauseTimer: number;
      behavior: 'WALK' | 'PHOTO' | 'TALK_A' | 'TALK_B' | 'LOOK';
      lookAngle: number;
      baseTorsoY: number;
    }

    const visitorsList: VisitorObj[] = [];

    // Reusable Materials
    const skinLightMat = new THREE.MeshStandardMaterial({ color: 0xFCD5B8, roughness: 0.6 });
    const skinTanMat = new THREE.MeshStandardMaterial({ color: 0xE2A77A, roughness: 0.6 });
    const hairDarkMat = new THREE.MeshStandardMaterial({ color: 0x18181B, roughness: 0.8 });
    const hairGreyMat = new THREE.MeshStandardMaterial({ color: 0x71717A, roughness: 0.8 });
    const strawMat = new THREE.MeshStandardMaterial({ color: 0xF5E6C8, roughness: 0.85 });
    const cameraMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.3, metalness: 0.6 });
    const visitorShadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });

    // Helper tạo nhân vật 3D phong cách cách điệu thanh lịch
    function createHeritageVisitor(cfg: {
      scale?: number;
      skin?: THREE.Material;
      shirtColor: number;
      pantsColor: number;
      hairMat?: THREE.Material;
      hat?: 'CONE' | 'CAP' | 'SUNHAT';
      hatColor?: number;
      backpack?: boolean;
      backpackColor?: number;
      camera?: boolean;
      isDress?: boolean;
      dressColor?: number;
    }) {
      const s = cfg.scale || 1.0;
      const root = new THREE.Group();
      root.position.y = 0.06; // Đặt chuẩn trên mặt sân gạch/sân đá

      // Bóng đổ tiếp xúc mặt sân (Soft Contact Shadow)
      const shadowMesh = new THREE.Mesh(new THREE.CircleGeometry(0.12 * s, 14), visitorShadowMat);
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.y = 0.003;
      root.add(shadowMesh);

      // Chân (Legs)
      const legH = 0.19 * s;
      const legGeo = new THREE.BoxGeometry(0.042 * s, legH, 0.045 * s);
      legGeo.translate(0, -legH / 2, 0); // Đặt tâm quay ở khớp háng
      const legMat = new THREE.MeshStandardMaterial({ color: cfg.pantsColor, roughness: 0.75 });

      const leftLeg = new THREE.Mesh(legGeo, legMat);
      leftLeg.position.set(-0.045 * s, legH, 0);
      leftLeg.castShadow = true;
      root.add(leftLeg);

      const rightLeg = new THREE.Mesh(legGeo, legMat);
      rightLeg.position.set(0.045 * s, legH, 0);
      rightLeg.castShadow = true;
      root.add(rightLeg);

      // Thân mình (Torso / Dress)
      const torsoH = 0.16 * s;
      const baseTorsoY = legH + torsoH / 2;
      let torsoGeo: THREE.BufferGeometry;
      let torsoMat: THREE.Material;

      if (cfg.isDress) {
        torsoGeo = new THREE.CylinderGeometry(0.05 * s, 0.09 * s, torsoH * 1.3, 10);
        torsoMat = new THREE.MeshStandardMaterial({ color: cfg.dressColor || cfg.shirtColor, roughness: 0.7 });
      } else {
        torsoGeo = new THREE.BoxGeometry(0.14 * s, torsoH, 0.08 * s);
        torsoMat = new THREE.MeshStandardMaterial({ color: cfg.shirtColor, roughness: 0.75 });
      }

      const torso = new THREE.Mesh(torsoGeo, torsoMat);
      torso.position.set(0, baseTorsoY, 0);
      torso.castShadow = true;
      root.add(torso);

      // Cánh tay (Arms)
      const armH = 0.15 * s;
      const armGeo = new THREE.BoxGeometry(0.038 * s, armH, 0.038 * s);
      armGeo.translate(0, -armH / 2, 0); // Đặt tâm quay ở khớp vai
      const armMat = new THREE.MeshStandardMaterial({
        color: cfg.isDress ? (cfg.dressColor || cfg.shirtColor) : cfg.shirtColor,
        roughness: 0.75,
      });

      const leftArm = new THREE.Mesh(armGeo, armMat);
      leftArm.position.set(-0.095 * s, legH + torsoH * 0.9, 0);
      leftArm.castShadow = true;
      root.add(leftArm);

      const rightArm = new THREE.Mesh(armGeo, armMat);
      rightArm.position.set(0.095 * s, legH + torsoH * 0.9, 0);
      rightArm.castShadow = true;
      root.add(rightArm);

      // Đầu (Head)
      const headGroup = new THREE.Group();
      const headY = legH + torsoH + 0.055 * s;
      headGroup.position.set(0, headY, 0);

      const headMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.052 * s, 12, 10),
        cfg.skin || skinLightMat
      );
      headMesh.castShadow = true;
      headGroup.add(headMesh);

      // Tóc / Nón / Mũ
      if (cfg.hat === 'CONE') {
        // Nón lá Việt Nam truyền thống
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.12 * s, 0.06 * s, 16), strawMat);
        cone.position.set(0, 0.045 * s, 0);
        cone.castShadow = true;
        headGroup.add(cone);
      } else if (cfg.hat === 'CAP') {
        // Mũ lưỡi trai thể thao
        const capMat = new THREE.MeshStandardMaterial({ color: cfg.hatColor || 0xDC2626, roughness: 0.7 });
        const capDome = new THREE.Mesh(
          new THREE.SphereGeometry(0.055 * s, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
          capMat
        );
        capDome.position.set(0, 0.01 * s, 0);
        headGroup.add(capDome);

        const visor = new THREE.Mesh(new THREE.BoxGeometry(0.075 * s, 0.01 * s, 0.045 * s), capMat);
        visor.position.set(0, 0.012 * s, 0.055 * s);
        headGroup.add(visor);
      } else if (cfg.hat === 'SUNHAT') {
        // Nón rộng vành che nắng
        const sunhatMat = new THREE.MeshStandardMaterial({ color: cfg.hatColor || 0xFEF08A, roughness: 0.8 });
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.13 * s, 0.13 * s, 0.01 * s, 16), sunhatMat);
        brim.position.set(0, 0.02 * s, 0);
        headGroup.add(brim);
        const dome = new THREE.Mesh(new THREE.SphereGeometry(0.058 * s, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), sunhatMat);
        dome.position.set(0, 0.02 * s, 0);
        headGroup.add(dome);
      } else {
        // Mái tóc tự nhiên
        const hair = new THREE.Mesh(
          new THREE.SphereGeometry(0.055 * s, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.6),
          cfg.hairMat || hairDarkMat
        );
        hair.position.set(0, 0.012 * s, 0);
        headGroup.add(hair);
      }

      root.add(headGroup);

      // Ba lô du lịch
      if (cfg.backpack) {
        const bp = new THREE.Mesh(
          new THREE.BoxGeometry(0.09 * s, 0.12 * s, 0.055 * s),
          new THREE.MeshStandardMaterial({ color: cfg.backpackColor || 0x475569, roughness: 0.8 })
        );
        bp.position.set(0, baseTorsoY, -0.065 * s);
        bp.castShadow = true;
        root.add(bp);
      }

      // Máy ảnh
      if (cfg.camera) {
        const cam = new THREE.Mesh(new THREE.BoxGeometry(0.055 * s, 0.038 * s, 0.028 * s), cameraMat);
        cam.position.set(0, 0.02 * s, 0.12 * s);
        const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.014 * s, 0.014 * s, 0.02 * s, 8), cameraMat);
        lens.rotation.x = Math.PI / 2;
        lens.position.set(0, 0, 0.02 * s);
        cam.add(lens);
        rightArm.add(cam);
      }

      visitorsGroup.add(root);

      return {
        root,
        leftLeg,
        rightLeg,
        leftArm,
        rightArm,
        torso,
        head: headGroup,
        baseTorsoY,
      };
    }

    // Danh sách 12 nhân vật người dân & khách tham quan 3D chân thực, đi vòng quanh 360 độ khắp 4 phía
    const visitorConfigs = [
      // 1. Nam du khách đeo ba lô, mũ đỏ: Đi vòng tròn 360 độ quanh toàn bộ Nhà truyền thống theo chiều kim đồng hồ
      {
        cfg: { shirtColor: 0xF8FAFC, pantsColor: 0x1E3A8A, hat: 'CAP' as const, hatColor: 0xDC2626, backpack: true, backpackColor: 0x475569 },
        waypoints: [
          [0.0, 5.2], [3.6, 5.0], [4.4, 3.2], [4.4, 0.0], [4.4, -2.8],
          [2.2, -3.6], [-2.2, -3.6], [-4.2, -2.8], [-4.2, 0.5], [-4.2, 3.5], [-3.2, 5.0]
        ] as [number, number][],
        speed: 1.35,
        behavior: 'WALK' as const,
        core: true,
      },
      // 2. Phụ nữ Việt Nam mặc áo dài vàng, đội nón lá truyền thống: Dạo sân trước và hành lang bên phải
      {
        cfg: { shirtColor: 0xFDE047, pantsColor: 0xFFFFFF, isDress: true, dressColor: 0xFACC15, hat: 'CONE' as const },
        waypoints: [
          [3.2, 5.0], [4.3, 3.8], [4.4, 1.5], [4.3, 3.8], [3.2, 5.0], [0.5, 5.2], [-1.8, 5.0], [0.5, 5.2]
        ] as [number, number][],
        speed: 1.05,
        behavior: 'WALK' as const,
        core: true,
      },
      // 3. Nhiếp ảnh gia giơ máy ảnh chụp mặt tiền Nhà truyền thống
      {
        cfg: { shirtColor: 0x38BDF8, pantsColor: 0xD4B996, camera: true },
        pos: [-1.4, 5.3] as [number, number],
        behavior: 'PHOTO' as const,
        lookAngle: 0,
        core: true,
      },
      // 4. Bé gái váy hồng tung tăng theo mẹ dạo sân trước
      {
        cfg: { scale: 0.65, shirtColor: 0xF472B6, pantsColor: 0xFFFFFF, isDress: true, dressColor: 0xF472B6 },
        waypoints: [[-1.6, 5.1], [-0.5, 5.3], [1.0, 5.1], [-0.5, 5.3]] as [number, number][],
        speed: 1.45,
        behavior: 'WALK' as const,
        core: false,
      },
      // 5. Người mẹ đi cùng bé gái
      {
        cfg: { shirtColor: 0x34D399, pantsColor: 0x065F46, isDress: true, dressColor: 0x34D399 },
        waypoints: [[-1.3, 4.9], [-0.2, 5.1], [1.3, 4.9], [-0.2, 5.1]] as [number, number][],
        speed: 1.15,
        behavior: 'WALK' as const,
        core: false,
      },
      // 6. Nam trung niên áo polo xanh lá: Đi vòng tròn 360 độ quanh Nhà truyền thống ngược chiều kim đồng hồ
      {
        cfg: { shirtColor: 0x15803D, pantsColor: 0x334155 },
        waypoints: [
          [-3.2, 5.0], [-4.2, 3.5], [-4.2, 0.5], [-4.2, -2.8],
          [-2.2, -3.6], [2.2, -3.6], [4.4, -2.8], [4.4, 0.0], [4.4, 3.2], [3.6, 5.0], [0.0, 5.2]
        ] as [number, number][],
        speed: 1.25,
        behavior: 'WALK' as const,
        core: true,
      },
      // 7. Nữ du khách đội nón rộng vành ngắm cột cờ sườn phải
      {
        cfg: { shirtColor: 0xFB923C, pantsColor: 0xFFFFFF, isDress: true, dressColor: 0xFB923C, hat: 'SUNHAT' as const },
        pos: [4.6, 3.2] as [number, number],
        behavior: 'LOOK' as const,
        lookAngle: -Math.PI / 3,
        core: false,
      },
      // 8. Cụ ông áo bà ba nâu dạo khoan thai sườn trái và sân trước
      {
        cfg: { shirtColor: 0x78350F, pantsColor: 0x18181B, skin: skinTanMat, hairMat: hairGreyMat },
        waypoints: [[-1.5, 5.0], [-3.2, 5.0], [-4.2, 3.5], [-4.2, 1.2], [-4.2, 3.5], [-3.2, 5.0]] as [number, number][],
        speed: 0.85,
        behavior: 'WALK' as const,
        core: false,
      },
      // 9. Thanh niên trò chuyện A
      {
        cfg: { shirtColor: 0xEA580C, pantsColor: 0xA8A29E },
        pos: [2.5, 5.2] as [number, number],
        behavior: 'TALK_A' as const,
        lookAngle: -Math.PI * 0.7,
        core: false,
      },
      // 10. Nữ du khách trò chuyện B
      {
        cfg: { shirtColor: 0xFFFFFF, pantsColor: 0x2563EB, backpack: true, backpackColor: 0xFBBF24 },
        pos: [2.1, 5.1] as [number, number],
        behavior: 'TALK_B' as const,
        lookAngle: Math.PI * 0.3,
        core: false,
      },
      // 11. Đoàn viên Thanh niên áo xanh đón tiếp khách tham quan
      {
        cfg: { shirtColor: 0x1D4ED8, pantsColor: 0x1E293B },
        pos: [1.5, 4.2] as [number, number],
        behavior: 'LOOK' as const,
        lookAngle: Math.PI * 0.8,
        core: true,
      },
      // 12. Bé trai hiếu động mũ ngược quanh bồn hoa trái
      {
        cfg: { scale: 0.68, shirtColor: 0xCA8A04, pantsColor: 0x0284C7, hat: 'CAP' as const, hatColor: 0x2563EB },
        waypoints: [[-3.2, 4.8], [-2.1, 5.1], [-3.1, 5.4], [-2.1, 5.1]] as [number, number][],
        speed: 1.55,
        behavior: 'WALK' as const,
        core: false,
      },
    ];

    // Trên điện thoại hoặc màn hình nhỏ (isCompact), ưu tiên chạy 5 nhân vật cốt lõi để siêu mượt
    const activeConfigs = isCompact ? visitorConfigs.filter((c) => c.core) : visitorConfigs;

    activeConfigs.forEach((item, index) => {
      const char = createHeritageVisitor(item.cfg);
      const initPos = item.waypoints ? item.waypoints[0] : (item.pos || [0, 4.5]);
      char.root.position.x = initPos[0];
      char.root.position.z = initPos[1];
      if (item.lookAngle !== undefined) {
        char.root.rotation.y = item.lookAngle;
      }

      visitorsList.push({
        ...char,
        waypoints: item.waypoints,
        wpIdx: 1,
        speed: item.speed || 1.2,
        walkPhase: index * 1.5,
        walkFreq: 8.5 + (index % 3) * 0.8,
        pauseTimer: (index % 4) === 0 ? 1.5 : 0,
        behavior: item.behavior,
        lookAngle: item.lookAngle || 0,
        baseTorsoY: char.baseTorsoY,
      });
    });

    // Hàm cập nhật cử động và bước đi của khách tham quan trong vòng lặp render
    const updateHeritageVisitors = (dt: number, nowMs: number) => {
      visitorsList.forEach((v) => {
        if (v.behavior === 'WALK' && v.waypoints && v.waypoints.length > 0) {
          if (v.pauseTimer > 0) {
            v.pauseTimer -= dt;
            // Dừng chân ngắm cảnh: đứng thẳng chân, thở nhẹ
            v.leftLeg.rotation.x = THREE.MathUtils.lerp(v.leftLeg.rotation.x, 0, 0.15);
            v.rightLeg.rotation.x = THREE.MathUtils.lerp(v.rightLeg.rotation.x, 0, 0.15);
            v.leftArm.rotation.x = THREE.MathUtils.lerp(v.leftArm.rotation.x, 0, 0.15);
            v.rightArm.rotation.x = THREE.MathUtils.lerp(v.rightArm.rotation.x, 0, 0.15);
            v.torso.position.y = v.baseTorsoY + Math.sin(nowMs * 0.003) * 0.003;
            return;
          }

          const targetWp = v.waypoints[v.wpIdx];
          const curX = v.root.position.x;
          const curZ = v.root.position.z;
          const dx = targetWp[0] - curX;
          const dz = targetWp[1] - curZ;
          const dist = Math.hypot(dx, dz);

          if (dist < 0.09) {
            // Đến mốc: thỉnh thoảng dừng lại ngắm cảnh 1.8s - 3.5s
            if (Math.random() < 0.35) {
              v.pauseTimer = 1.8 + Math.random() * 1.8;
            }
            v.wpIdx = (v.wpIdx + 1) % v.waypoints.length;
          } else {
            const moveStep = Math.min(v.speed * dt, dist);
            v.root.position.x += (dx / dist) * moveStep;
            v.root.position.z += (dz / dist) * moveStep;

            // Xoay người mượt mà theo hướng di chuyển
            const targetAngle = Math.atan2(dx, dz);
            let diff = targetAngle - v.root.rotation.y;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            v.root.rotation.y += diff * Math.min(dt * 7.5, 1);

            // Hoạt ảnh bước đi tự nhiên
            v.walkPhase += dt * v.walkFreq;
            const swing = Math.sin(v.walkPhase) * 0.42;
            v.leftLeg.rotation.x = swing;
            v.rightLeg.rotation.x = -swing;
            v.leftArm.rotation.x = -swing * 0.72;
            v.rightArm.rotation.x = swing * 0.72;
            // Nhấp nhô nhẹ lồng ngực khi bước
            v.torso.position.y = v.baseTorsoY + Math.abs(Math.sin(v.walkPhase * 2)) * 0.010;
          }
        } else if (v.behavior === 'PHOTO') {
          // Nhiếp ảnh gia giơ máy ảnh ngắm chụp mặt tiền
          const photoCycle = Math.sin(nowMs * 0.002);
          v.rightArm.rotation.x = -1.35 + photoCycle * 0.05;
          v.rightArm.rotation.z = -0.22;
          v.leftArm.rotation.x = -1.25 + photoCycle * 0.05;
          v.leftArm.rotation.z = 0.22;
          v.torso.position.y = v.baseTorsoY + Math.sin(nowMs * 0.0025) * 0.003;
          v.head.rotation.y = Math.sin(nowMs * 0.0012) * 0.12;
        } else if (v.behavior === 'TALK_A') {
          // Người trò chuyện A: cử chỉ tay nhấn nhá
          v.rightArm.rotation.x = -0.35 + Math.sin(nowMs * 0.005) * 0.22;
          v.rightArm.rotation.z = 0.18 + Math.cos(nowMs * 0.004) * 0.08;
          v.head.rotation.y = Math.sin(nowMs * 0.003) * 0.14;
          v.torso.position.y = v.baseTorsoY + Math.sin(nowMs * 0.002) * 0.003;
        } else if (v.behavior === 'TALK_B') {
          // Người trò chuyện B: gật gù lắng nghe
          v.leftArm.rotation.x = -0.18 + Math.sin(nowMs * 0.003) * 0.10;
          v.head.rotation.x = Math.sin(nowMs * 0.004) * 0.08;
          v.torso.position.y = v.baseTorsoY + Math.sin(nowMs * 0.002) * 0.003;
        } else if (v.behavior === 'LOOK') {
          // Đứng đón tiếp hoặc ngắm cảnh
          v.head.rotation.y = v.lookAngle + Math.sin(nowMs * 0.0015) * 0.14;
          v.torso.position.y = v.baseTorsoY + Math.sin(nowMs * 0.002) * 0.003;
          v.rightArm.rotation.x = -0.25 + Math.sin(nowMs * 0.0025) * 0.08;
        }
      });
    };

    scene.add(modelGroup);

    // 7. LIGHTING SETUP (CHIẾU SÁNG NGOẠI CẢNH NẮNG ẤM & ĐÈN KIẾN TRÚC BAN ĐÊM)
    const ambientLight = new THREE.AmbientLight(0xFFFBF2, 1.35);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xFFFEF5, 2.2);
    dirLight.position.set(9, 15, 11);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xBAE6FD, 0.95);
    fillLight.position.set(-8, 7, -8);
    scene.add(fillLight);

    const hemiLight = new THREE.HemisphereLight(0xE0F2FE, 0xFEF3C7, 0.95);
    scene.add(hemiLight);

    // Dàn đèn chiếu hắt kiến trúc ban đêm (Architectural Uplights)
    const nightSpotGroup = new THREE.Group();
    const spotColors = [0xF59E0B, 0xFEF08A, 0xF59E0B];
    [-2.2, 0, 2.2].forEach((xPos, idx) => {
      const spot = new THREE.SpotLight(spotColors[idx], 0, 9, Math.PI / 4, 0.5, 1);
      spot.position.set(xPos, 0.3, 3.3);
      spot.target.position.set(xPos, 2.2, 2.1);
      scene.add(spot.target);
      nightSpotGroup.add(spot);
    });
    scene.add(nightSpotGroup);

    setIsLoaded(true);

    // 8. RENDER LOOP
    let lastFrame = 0;
    let elapsed = 0;
    const animate = (now: number) => {
      requestRef.current = requestAnimationFrame(animate);
      const delta = lastFrame ? Math.min((now - lastFrame) / 1000, .06) : 0;
      lastFrame = now;
      if (!renderSettings.current.active || document.hidden) { elapsed = 0; return; }
      elapsed += delta;
      if (isCompact && elapsed < 1 / 30) return;
      const step = elapsed; elapsed = 0;

      // Tự xoay tròn 360 độ (tốc độ chậm êm ái: 0.00375)
      if (renderSettings.current.auto && !isDraggingRef.current && modelGroupRef.current) {
        modelGroupRef.current.rotation.y += autoRotateSpeedRef.current * step * 60;
      }

      // Cập nhật hoạt ảnh và lộ trình khách tham quan
      visitorsGroup.visible = renderSettings.current.showVisitors;
      if (renderSettings.current.showVisitors && !renderSettings.current.pauseVisitors) {
        updateHeritageVisitors(step, now);
      }

      updateCameraPosition();

      // Cập nhật chế độ ánh sáng Ngày / Đêm
      if (renderSettings.current.night) {
        ambientLight.intensity = 0.25;
        dirLight.intensity = 0.3;
        nightSpotGroup.children.forEach((c) => {
          if (c instanceof THREE.SpotLight) c.intensity = 2.8;
        });
      } else {
        ambientLight.intensity = 0.85;
        dirLight.intensity = 1.75;
        nightSpotGroup.children.forEach((c) => {
          if (c instanceof THREE.SpotLight) c.intensity = 0;
        });
      }

      renderer.render(scene, camera);
    };

    requestRef.current = requestAnimationFrame(animate);

    // 9. RESIZE HANDLER
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      const textures = new Set<THREE.Texture>();
      scene.traverse(object => {
        if (!(object instanceof THREE.Mesh)) return;
        geometries.add(object.geometry);
        (Array.isArray(object.material) ? object.material : [object.material]).forEach(material => {
          materials.add(material);
          Object.values(material).forEach(value => { if (value instanceof THREE.Texture) textures.add(value); });
        });
      });
      geometries.forEach(geometry => geometry.dispose());
      textures.forEach(texture => texture.dispose());
      materials.forEach(material => material.dispose());
      dirLight.shadow.dispose();
      renderer.dispose();
      modelGroupRef.current = null;
      rendererRef.current = null;
    };
  }, [isCompact]);

  // 10. DRAG & TOUCH HANDLERS
  const handlePointerDown = (clientX: number, clientY: number) => {
    isDraggingRef.current = true;
    previousMousePositionRef.current = { x: clientX, y: clientY };
  };

  const handlePointerMove = (clientX: number, clientY: number) => {
    if (!isDraggingRef.current) return;

    const deltaX = clientX - previousMousePositionRef.current.x;
    const deltaY = clientY - previousMousePositionRef.current.y;

    sphericalRef.current.theta -= deltaX * 0.006;
    sphericalRef.current.phi = Math.max(
      0.25,
      Math.min(Math.PI / 2.05, sphericalRef.current.phi - deltaY * 0.005)
    );

    previousMousePositionRef.current = { x: clientX, y: clientY };
    updateCameraPosition();
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (isCompact) return;
    e.preventDefault();
    sphericalRef.current.radius = Math.max(
      7.0,
      Math.min(17.0, sphericalRef.current.radius + e.deltaY * 0.01)
    );
    updateCameraPosition();
  };

  if (webglFailed) return <div className="hcm-home-model-fallback"><img src="/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg" alt="Nhà truyền thống Thủ Dầu Một" /><p>Thiết bị chưa hỗ trợ hiển thị mô hình 3D.</p><button onClick={onOpenHeritage3D}>Mở trang di sản</button></div>;
  
  return (
    <div
      ref={containerRef}
      className={`hcm-heritage-model ${
        isCompact
          ? 'is-compact bg-transparent border-0 shadow-none rounded-none'
          : 'rounded-2xl bg-gradient-to-b from-[#E0F2FE] via-[#F0F9FF] to-[#FEF3C7] border-2 border-[#E5C992] shadow-xl'
      } relative w-full h-full min-h-[350px] overflow-hidden select-none group ${className}`}
    >
      {/* 3D Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-grab active:cursor-grabbing bg-transparent"
        role="img" aria-label="Mô hình 3D nhà truyền thống Thủ Dầu Một. Dùng các nút bên dưới để đổi góc nhìn hoặc tạm dừng xoay." tabIndex={0}
        style={{ touchAction: isCompact ? 'pan-y' : 'none' }}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); sphericalRef.current.theta += e.key === 'ArrowLeft' ? .15 : -.15; setIsAutoRotating(false); updateCameraPosition(); }
          if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); setIsAutoRotating(v => !v); }
        }}
        onMouseDown={(e) => handlePointerDown(e.clientX, e.clientY)}
        onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchStart={(e) => {
          if (e.touches[0]) handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
        }}
        onTouchMove={(e) => {
          if (e.touches[0]) handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }}
        onTouchEnd={handlePointerUp}
        onWheel={handleWheel}
      />

      {/* Top Floating Badge */}
      <div className="hcm-model-label absolute top-3 left-3 flex flex-col gap-1 pointer-events-none z-10">
        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md text-xs font-bold shadow-sm ${
          isCompact
            ? 'bg-white/90 border border-slate-200/90 text-slate-800'
            : 'bg-slate-900/80 border border-amber-400/40 text-amber-200 shadow-lg'
        }`}>
          <RotateCw className={`w-3.5 h-3.5 ${isAutoRotating ? 'animate-spin' : ''} ${isCompact ? 'text-rose-700' : 'text-amber-300'}`} style={{ animationDuration: '10s' }} />
          <span>Mô Hình 3D Nhà Truyền Thống Đất Thủ</span>
        </div>
        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-md backdrop-blur-sm self-start shadow-2xs ${
          isCompact
            ? 'text-slate-600 bg-white/80 border border-slate-200/70'
            : 'text-amber-100/90 bg-slate-900/60 border border-white/10'
        }`}>
          {isAutoRotating ? 'Đang tự xoay 360° · Kéo chuột/chạm để đổi góc' : 'Đã dừng xoay · Kéo chuột/chạm để đổi góc'}
        </span>
      </div>

      {/* Top Right Controls */}
      <div className="hcm-model-controls absolute top-3 right-3 flex items-center gap-1.5 z-10">
        <button
          type="button"
          onClick={() => {
            hcmSfx.playClick(600);
            setIsAutoRotating((prev) => !prev);
          }}
          className={`p-2 rounded-xl backdrop-blur-md border text-xs font-bold transition-all cursor-pointer shadow-sm ${
            isAutoRotating
              ? 'bg-[#881337] text-white border-[#9f1239]'
              : isCompact
              ? 'bg-white/90 text-slate-700 border-slate-200/90 hover:bg-white'
              : 'bg-slate-900/70 text-slate-200 border-white/20 hover:bg-slate-900/90'
          }`}
          aria-pressed={isAutoRotating}
          aria-label={isAutoRotating ? 'Tạm dừng tự xoay 360°' : 'Bật tự xoay 360°'}
          title={isAutoRotating ? 'Tạm dừng xoay tròn' : 'Bật tự xoay tròn 360°'}
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => {
            hcmSfx.playClick(700);
            setIsNightMode((prev) => !prev);
          }}
          className={`p-2 rounded-xl backdrop-blur-md border text-xs font-bold transition-all cursor-pointer shadow-sm ${
            isNightMode
              ? 'bg-amber-400 text-slate-950 border-amber-400'
              : isCompact
              ? 'bg-white/90 text-amber-700 border-slate-200/90 hover:bg-white'
              : 'bg-slate-900/70 text-amber-300 border-white/20 hover:bg-slate-900/90'
          }`}
          aria-pressed={isNightMode}
          aria-label={isNightMode ? 'Chuyển sang ban ngày' : 'Bật đèn ban đêm'}
          title={isNightMode ? 'Chuyển sang ánh sáng ban ngày' : 'Bật đèn kiến trúc ban đêm'}
        >
          {isNightMode ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={() => {
            hcmSfx.playClick(650);
            setShowVisitors((prev) => !prev);
          }}
          className={`p-2 rounded-xl backdrop-blur-md border text-xs font-bold transition-all cursor-pointer shadow-sm ${
            showVisitors
              ? 'bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-700'
              : isCompact
              ? 'bg-white/90 text-slate-400 border-slate-200/90 hover:bg-white'
              : 'bg-slate-900/70 text-slate-400 border-white/20 hover:bg-slate-900/90'
          }`}
          aria-pressed={showVisitors}
          aria-label={showVisitors ? 'Ẩn khách tham quan' : 'Hiện khách tham quan'}
          title={showVisitors ? 'Ẩn khách tham quan trên sân' : 'Hiện khách tham quan trên sân'}
        >
          <Users className="w-3.5 h-3.5" />
        </button>

        {showVisitors && (
          <button
            type="button"
            onClick={() => {
              hcmSfx.playClick(500);
              setPauseVisitors((prev) => !prev);
            }}
            className={`p-2 rounded-xl backdrop-blur-md border text-xs font-bold transition-all cursor-pointer shadow-sm ${
              pauseVisitors
                ? 'bg-amber-600 text-white border-amber-500 hover:bg-amber-700'
                : isCompact
                ? 'bg-white/90 text-slate-700 border-slate-200/90 hover:bg-white'
                : 'bg-slate-900/70 text-slate-200 border-white/20 hover:bg-slate-900/90'
            }`}
            aria-pressed={pauseVisitors}
            aria-label={pauseVisitors ? 'Tiếp tục cho người đi lại' : 'Tạm dừng người đi lại'}
            title={pauseVisitors ? 'Tiếp tục cho người đi lại' : 'Tạm dừng người đi lại'}
          >
            {pauseVisitors ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        )}

        {onOpenHeritage3D && (
          <button
            type="button"
            onClick={() => {
              hcmSfx.playClick(900);
              onOpenHeritage3D();
            }}
            className="p-2 rounded-xl bg-gradient-to-r from-[#881337] to-[#b45309] text-white border border-amber-300/40 text-xs font-bold hover:brightness-110 transition-all cursor-pointer shadow-md flex items-center gap-1"
            aria-label="Mở không gian tham quan 3D" title="Mở không gian tham quan 3D"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Preset Camera Views */}
      <div className="hcm-model-views absolute left-3 bottom-16 flex items-center gap-1.5 z-10">
        {[
          { key: 'ISOMETRIC' as const, label: '3/4 Phối Cảnh' },
          { key: 'FRONT' as const, label: 'Chính Diện' },
          { key: 'TOP' as const, label: 'Mái & Bờ Nóc' },
        ].map((view) => (
          <button
            key={view.key}
            aria-pressed={cameraView === view.key}
            type="button"
            onClick={() => {
              hcmSfx.playClick(550);
              applyCameraView(view.key);
            }}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold backdrop-blur-md border transition-all cursor-pointer shadow-xs ${
              cameraView === view.key
                ? 'bg-[#881337] text-white border-[#881337]'
                : isCompact
                ? 'bg-white/90 text-slate-700 border-slate-200/90 hover:bg-white'
                : 'bg-slate-900/75 text-slate-200 border-white/15 hover:bg-slate-900/95'
            }`}
          >
            {view.label}
          </button>
        ))}
      </div>

      {/* Bottom Bar: Chi tiết kiến trúc & Nút Khám Phá */}
      <div className={`hcm-model-bottom absolute bottom-2.5 left-3 right-3 p-2.5 rounded-xl backdrop-blur-md flex items-center justify-between gap-2 z-10 transition-all ${
        isCompact
          ? 'bg-white/90 border border-slate-200/80 text-slate-800 shadow-md'
          : 'bg-slate-900/85 border border-amber-400/30 text-white shadow-xl'
      }`}>
        <div className="flex items-center gap-2 min-w-0">
          <div className={`w-2 h-2 rounded-full shrink-0 animate-pulse ${isCompact ? 'bg-emerald-600' : 'bg-emerald-400'}`} />
          <div className="min-w-0">
            <span className={`text-xs font-bold block truncate ${isCompact ? 'text-[#881337]' : 'text-amber-300'}`}>
              Nhà Truyền Thống Đất Thủ · Di tích Nhà việc Phú Cường
            </span>
            <span className={`text-[10px] block truncate font-medium ${isCompact ? 'text-slate-600' : 'text-slate-300'}`}>
              Kiến trúc Đông Dương · Bồn hoa uốn lượn · Con tiện gốm Đất Thủ &amp; Mái dốc tứ diện
            </span>
          </div>
        </div>

        {onOpenHeritage3D && (
          <button
            type="button"
            onClick={() => {
              hcmSfx.playClick(900);
              onOpenHeritage3D();
            }}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#881337] via-[#9F1239] to-[#b45309] hover:brightness-110 text-white font-bold text-xs shrink-0 flex items-center gap-1 cursor-pointer transition-all shadow-md"
          >
            <span>Vào 3D VR</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {!isLoaded && (
        <div className="absolute inset-0 bg-white/90 flex flex-col items-center justify-center gap-3 text-slate-800 z-20">
          <RotateCw className="w-6 h-6 text-amber-600 animate-spin" />
          <span className="text-xs font-bold text-amber-900">Đang khởi tạo không gian 3D chi tiết...</span>
        </div>
      )}
    </div>
  );
};
