import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Bot,
  Compass,
  ExternalLink,
  Gem,
  Layers,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { VirtualMuseumZone } from './HcmVirtualMuseum3DStage';
import {
  BTHCM_ARTIFACT_STORIES,
  BTHCM_THEMATIC_EXHIBITIONS,
  type BthcmArtifactStory,
} from '../data/hcmMuseumExhibitsData';

type LightingMode = 'DAYLIGHT' | 'WARM_GALLERY' | 'NIGHT_SPOTLIGHT';

export interface HcmTrue3DGalleryCanvasProps {
  zones: VirtualMuseumZone[];
  onOpenRedPassport?: () => void;
}

interface InspectableExhibit {
  id: string;
  kind: 'ZONE' | 'ARTIFACT';
  badge: string;
  title: string;
  period: string;
  imageUrl: string;
  fallbackImageUrl?: string;
  narrative: string;
  quoteOrLesson: string;
  citation?: string;
  officialUrl?: string;
}

interface PlacementNode {
  item: InspectableExhibit;
  pos: [number, number, number];
  rotY: number;
  viewPos: [number, number, number];
  viewYaw: number;
}

const HALL_W = 16;
const HALL_L = 28;
const HALL_H = 5.6;

/** Tạo vân đá cẩm thạch sáng ấm chuẩn Bảo tàng Hồ Chí Minh */
function createMarbleFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#efe7d8';
    ctx.fillRect(0, 0, 512, 512);
    // Subtle warm marble tiles
    ctx.strokeStyle = 'rgba(168, 145, 114, 0.25)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += 128) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
    // Delicate diagonal marble veins
    ctx.strokeStyle = 'rgba(195, 172, 138, 0.16)';
    ctx.lineWidth = 3;
    for (let v = 0; v < 12; v++) {
      ctx.beginPath();
      ctx.moveTo(v * 52, 0);
      ctx.bezierCurveTo(v * 40 + 60, 180, v * 48 - 40, 340, v * 52 + 80, 512);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 9);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlaqueTexture(line1: string, line2: string, darkBg = true): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = darkBg ? '#5c111e' : '#faf3e4';
    ctx.fillRect(0, 0, 768, 160);
    ctx.strokeStyle = '#d99b26';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 752, 144);

    ctx.fillStyle = darkBg ? '#fde68a' : '#7f1d1d';
    ctx.font = 'bold 28px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(line1.slice(0, 44), 384, 68);

    ctx.fillStyle = darkBg ? '#ffffff' : '#334155';
    ctx.font = '600 22px "Noto Serif", "Times New Roman", serif';
    ctx.fillText(line2.slice(0, 52), 384, 118);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createArtFallbackTexture(title: string, subtitle: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 420;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 640, 420);
    grad.addColorStop(0, '#6b1220');
    grad.addColorStop(1, '#92400e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 640, 420);
    ctx.strokeStyle = '#f5c451';
    ctx.lineWidth = 10;
    ctx.strokeRect(16, 16, 608, 388);
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 26px "Noto Serif", "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.fillText(subtitle.slice(0, 36), 320, 165);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(title.slice(0, 42), 320, 230);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const HcmTrue3DGalleryCanvas: React.FC<HcmTrue3DGalleryCanvasProps> = ({
  zones,
  onOpenRedPassport,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [lighting, setLighting] = useState<LightingMode>('DAYLIGHT');
  const [autoWalk, setAutoWalk] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InspectableExhibit | null>(null);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [speechLoading, setSpeechLoading] = useState(false);
  const [showThematicDrawer, setShowThematicDrawer] = useState(false);

  // AI Curator Q&A
  const [aiOpen, setAiOpen] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Live player position on Radar Mini-Map
  const [playerHud, setPlayerHud] = useState({ x: 0, z: 11.4, yaw: 0 });

  // Chọn 6 hiện vật kể chuyện tiêu biểu nhất từ baotanghochiminh.vn đặt trong 6 tủ kính 3D dọc hành lang
  const featuredArtifacts: BthcmArtifactStory[] = useMemo(() => {
    const preferredIds = ['art_st_14', 'art_st_15', 'art_st_16', 'art_st_17', 'art_st_18', 'art_st_09'];
    const picked = preferredIds
      .map((id) => BTHCM_ARTIFACT_STORIES.find((a) => a.id === id))
      .filter(Boolean) as BthcmArtifactStory[];
    return picked.length >= 6 ? picked.slice(0, 6) : BTHCM_ARTIFACT_STORIES.slice(0, 6);
  }, []);

  const { wallNodes, vitrineNodes } = useMemo(() => {
    const zWallSlots = [-8.6, -2.9, 2.9, 8.6];
    const wNodes: PlacementNode[] = zones.slice(0, 8).map((zone, idx) => {
      const isLeft = idx < 4;
      const z = zWallSlots[idx % 4];
      const wallX = isLeft ? -HALL_W / 2 + 0.16 : HALL_W / 2 - 0.16;
      const rotY = isLeft ? Math.PI / 2 : -Math.PI / 2;
      const viewX = isLeft ? -HALL_W / 2 + 3.6 : HALL_W / 2 - 3.6;
      const viewYaw = isLeft ? Math.PI / 2 : -Math.PI / 2;
      return {
        item: {
          id: zone.id,
          kind: 'ZONE',
          badge: `Gian Chuyên Đề ${zone.order}`,
          title: zone.themeTitle,
          period: zone.period,
          imageUrl: zone.imageUrl,
          narrative: zone.narrative,
          quoteOrLesson: zone.quote,
          citation: 'Trưng bày thường xuyên · Bảo tàng Hồ Chí Minh & KGVH Phường Thủ Dầu Một',
          officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        },
        pos: [wallX, 2.55, z],
        rotY,
        viewPos: [viewX, 1.72, z],
        viewYaw,
      };
    });

    const zVitrineSlots = [-5.8, 0.2, 6.2];
    const vNodes: PlacementNode[] = featuredArtifacts.map((art, idx) => {
      const isLeft = idx < 3;
      const z = zVitrineSlots[idx % 3];
      const x = isLeft ? -3.1 : 3.1;
      const viewX = isLeft ? -1.15 : 1.15;
      const viewYaw = isLeft ? Math.PI / 2 : -Math.PI / 2;
      return {
        item: {
          id: art.id,
          kind: 'ARTIFACT',
          badge: `Tủ Kính Hiện Vật · ${art.code}`,
          title: art.title,
          period: `${art.yearOrPeriod} · ${art.origin}`,
          imageUrl: art.imageUrl,
          fallbackImageUrl: art.fallbackImageUrl,
          narrative: art.story,
          quoteOrLesson: art.moralLesson,
          citation: art.citation,
          officialUrl: art.officialBthcmUrl,
        },
        pos: [x, 0, z],
        rotY: isLeft ? Math.PI / 2 : -Math.PI / 2,
        viewPos: [viewX, 1.72, z],
        viewYaw,
      };
    });

    return { wallNodes: wNodes, vitrineNodes: vNodes };
  }, [zones, featuredArtifacts]);

  const allNodes = useMemo(() => [...wallNodes, ...vitrineNodes], [wallNodes, vitrineNodes]);
  const allNodesRef = useRef<PlacementNode[]>(allNodes);
  allNodesRef.current = allNodes;

  const lightingRef = useRef<LightingMode>(lighting);
  lightingRef.current = lighting;
  const autoWalkRef = useRef(autoWalk);
  autoWalkRef.current = autoWalk;

  const camStateRef = useRef({
    x: 0,
    y: 1.72,
    z: 11.4,
    yaw: 0,
    pitch: 0.02,
    targetX: 0,
    targetZ: 11.4,
    targetYaw: 0,
    lerping: false,
  });

  const keysRef = useRef<Record<string, boolean>>({});
  const moveBtnRef = useRef({ f: false, b: false, l: false, r: false });

  const teleportToPoint = (x: number, z: number, yaw: number, item?: InspectableExhibit) => {
    setAutoWalk(false);
    camStateRef.current.targetX = x;
    camStateRef.current.targetZ = z;
    camStateRef.current.targetYaw = yaw;
    camStateRef.current.lerping = true;
    if (item) {
      setSelectedItem(item);
      setAiAnswer('');
    }
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setSpeechLoading(false);
  };

  const handleSpeakItem = async (item: InspectableExhibit) => {
    if (speaking || speechLoading) {
      stopAudio();
      return;
    }
    const text = `${item.title}. ${item.narrative} ${item.quoteOrLesson}`;
    setSpeechLoading(true);
    try {
      const resp = await fetch('/api/voice-studio/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voice: 'vi-VN-HoaiMyNeural' }),
      });
      if (resp.ok) {
        const blob = await resp.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audioRef.current = audio;
        audio.onended = () => {
          setSpeaking(false);
          URL.revokeObjectURL(url);
        };
        audio.onerror = () => {
          setSpeaking(false);
          URL.revokeObjectURL(url);
        };
        setSpeechLoading(false);
        setSpeaking(true);
        await audio.play();
        return;
      }
    } catch {
      // Fallback below
    }
    setSpeechLoading(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'vi-VN';
      utter.rate = 0.96;
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(utter);
    }
  };

  const handleAskAiCurator = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = aiQuestion.trim();
    if (!q || aiLoading) return;
    setAiLoading(true);
    setAiAnswer('');
    try {
      const resp = await fetch('/api/ai-hub/ask-encyclopedia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          contexts: selectedItem
            ? [
                {
                  title: `${selectedItem.title} (${selectedItem.period})`,
                  category: selectedItem.badge,
                  excerpt: `${selectedItem.narrative} ${selectedItem.quoteOrLesson}`,
                },
              ]
            : [],
        }),
      });
      const json = await resp.json();
      setAiAnswer(json?.success && json?.data?.answer ? String(json.data.answer) : 'AI thuyết minh đang bận, vui lòng thử lại.');
    } catch {
      setAiAnswer('Không thể kết nối Trợ lý AI Thuyết minh lúc này.');
    } finally {
      setAiLoading(false);
    }
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) await containerRef.current.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      stopAudio();
    };
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 980;
    const height = mount.clientHeight || 580;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeae2d3);
    scene.fog = new THREE.Fog(0xeae2d3, 22, 46);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 70);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    // Bright museum lighting rig (no pitch black ceiling!)
    const ambient = new THREE.AmbientLight(0xfff9f0, 1.05);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xfffdf7, 0xd8c7b2, 0.65);
    scene.add(hemi);

    const ceilingLights: THREE.PointLight[] = [];
    for (const lz of [-10, -3, 4, 10]) {
      const pl = new THREE.PointLight(0xfff2dc, 1.35, 22, 1.3);
      pl.position.set(0, HALL_H - 0.7, lz);
      scene.add(pl);
      ceilingLights.push(pl);
    }

    // 1. Bright Polished Marble Floor + Ceremonial Red Carpet
    const floorTex = createMarbleFloorTexture();
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(HALL_W, HALL_L),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.35, metalness: 0.08 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const carpet = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, HALL_L - 2.4),
      new THREE.MeshStandardMaterial({ color: 0x8b1824, roughness: 0.85 })
    );
    carpet.rotation.x = -Math.PI / 2;
    carpet.position.y = 0.012;
    scene.add(carpet);

    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd99b26, roughness: 0.3, metalness: 0.65 });
    for (const cx of [-1.72, 1.72]) {
      const trim = new THREE.Mesh(new THREE.PlaneGeometry(0.11, HALL_L - 2.4), goldMat);
      trim.rotation.x = -Math.PI / 2;
      trim.position.set(cx, 0.016, 0);
      scene.add(trim);
    }

    // 2. Coffered Bright Museum Ceiling + 3 Luminous Skylight Atriums
    const ceilingMat = new THREE.MeshStandardMaterial({ color: 0xf4ecde, roughness: 0.85 });
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(HALL_W, HALL_L), ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = HALL_H;
    scene.add(ceiling);

    const beamMat = new THREE.MeshStandardMaterial({ color: 0xe3d5be, roughness: 0.7 });
    for (const bz of [-11, -5.5, 0, 5.5, 11]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(HALL_W, 0.28, 0.45), beamMat);
      beam.position.set(0, HALL_H - 0.14, bz);
      scene.add(beam);
    }

    const skylightMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xfff8e6,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    });
    for (const sz of [-8.25, -2.75, 2.75, 8.25]) {
      const sky = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.4), skylightMat);
      sky.rotation.x = Math.PI / 2;
      sky.position.set(0, HALL_H - 0.03, sz);
      scene.add(sky);
    }

    // 3. Ivory Gallery Walls + Crimson Wainscoting + Gold Molding + Fluted Pillars
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf8f1e4, roughness: 0.82 });
    const dadoMat = new THREE.MeshStandardMaterial({ color: 0x721524, roughness: 0.65 });
    const buildWall = (w: number, h: number, x: number, z: number, rotY: number) => {
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallMat);
      wall.position.set(x, h / 2, z);
      wall.rotation.y = rotY;
      scene.add(wall);

      const dado = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.92), dadoMat);
      dado.position.set(x + Math.sin(rotY) * 0.02, 0.46, z + Math.cos(rotY) * 0.02);
      dado.rotation.y = rotY;
      scene.add(dado);

      const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, 0.08), goldMat);
      rail.position.set(x + Math.sin(rotY) * 0.04, 0.94, z + Math.cos(rotY) * 0.04);
      rail.rotation.y = rotY;
      scene.add(rail);
    };

    buildWall(HALL_L, HALL_H, -HALL_W / 2, 0, Math.PI / 2);
    buildWall(HALL_L, HALL_H, HALL_W / 2, 0, -Math.PI / 2);
    buildWall(HALL_W, HALL_H, 0, -HALL_L / 2, 0);
    buildWall(HALL_W, HALL_H, 0, HALL_L / 2, Math.PI);

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0xf0e5d2, roughness: 0.6 });
    for (const pz of [-11.4, -5.7, 0, 5.7, 11.4]) {
      for (const px of [-HALL_W / 2 + 0.36, HALL_W / 2 - 0.36]) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, HALL_H, 16), pillarMat);
        col.position.set(px, HALL_H / 2, pz);
        scene.add(col);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.16, 0.68), goldMat);
        cap.position.set(px, HALL_H - 0.12, pz);
        scene.add(cap);
      }
    }

    // 4. GRAND CEREMONIAL ATRIUM WALL (Sảnh Khánh Tiết Bảo tàng Hồ Chí Minh)
    const ceremonyWall = new THREE.Mesh(
      new THREE.BoxGeometry(8.8, 4.9, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x7c1423, roughness: 0.7 })
    );
    ceremonyWall.position.set(0, 2.45, -HALL_L / 2 + 0.12);
    scene.add(ceremonyWall);

    // Golden sunburst halo behind portrait
    const haloRing = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.06, 14, 48), goldMat);
    haloRing.position.set(0, 2.75, -HALL_L / 2 + 0.25);
    scene.add(haloRing);

    // Ceremonial Portrait of President Ho Chi Minh
    const texLoader = new THREE.TextureLoader();
    texLoader.setCrossOrigin('anonymous');

    const portraitMat = new THREE.MeshStandardMaterial({
      map: createArtFallbackTexture('CHỦ TỊCH HỒ CHÍ MINH', '1890 – 1969'),
      roughness: 0.35,
    });
    texLoader.load('/assets/hcm-space/bac-ho-arch-portal-2x.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      portraitMat.map = tex;
      portraitMat.needsUpdate = true;
    });
    const portraitFrame = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.65, 0.12), goldMat);
    portraitFrame.position.set(0, 2.75, -HALL_L / 2 + 0.28);
    scene.add(portraitFrame);
    const portraitPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.92, 2.42), portraitMat);
    portraitPlane.position.set(0, 2.75, -HALL_L / 2 + 0.35);
    scene.add(portraitPlane);

    // Motto Plaque above & below portrait
    const topBannerTex = createPlaqueTexture(
      'KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH · BẢO TÀNG SỐ 3D',
      '“KHÔNG CÓ GÌ QUÝ HƠN ĐỘC LẬP, TỰ DO” — PHƯỜNG THỦ DẦU MỘT, TP.HCM',
      true
    );
    const topBanner = new THREE.Mesh(
      new THREE.PlaneGeometry(7.6, 1.05),
      new THREE.MeshStandardMaterial({ map: topBannerTex, roughness: 0.4 })
    );
    topBanner.position.set(0, 4.55, -HALL_L / 2 + 0.28);
    scene.add(topBanner);

    // Ceremonial Golden Lotus Offering Altar in front of Atrium Wall
    const altar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 1.25, 0.95, 24),
      new THREE.MeshStandardMaterial({ color: 0x6b1220, roughness: 0.45 })
    );
    altar.position.set(0, 0.475, -HALL_L / 2 + 2.4);
    scene.add(altar);

    const lotusGroup = new THREE.Group();
    lotusGroup.position.set(0, 1.32, -HALL_L / 2 + 2.4);
    scene.add(lotusGroup);
    lotusGroup.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), goldMat));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const petal = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.42, 6), goldMat);
      petal.position.set(Math.cos(a) * 0.28, -0.06, Math.sin(a) * 0.28);
      petal.rotation.z = -Math.cos(a) * 0.65;
      petal.rotation.x = Math.sin(a) * 0.65;
      lotusGroup.add(petal);
    }

    // 5. 8 LARGE WALL EXHIBITS WITH BRASS PLAQUES & TRACK LIGHTS
    const clickableMeshes: THREE.Object3D[] = [];
    const meshToItem = new Map<THREE.Object3D, InspectableExhibit>();

    for (const node of wallNodes) {
      const g = new THREE.Group();
      g.position.set(node.pos[0], node.pos[1], node.pos[2]);
      g.rotation.y = node.rotY;
      scene.add(g);

      // Ornate gold outer frame
      const frame = new THREE.Mesh(new THREE.BoxGeometry(3.55, 2.25, 0.14), goldMat);
      g.add(frame);

      const artMat = new THREE.MeshStandardMaterial({
        map: createArtFallbackTexture(node.item.title, node.item.period),
        roughness: 0.4,
      });
      texLoader.load(node.item.imageUrl, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        artMat.map = tex;
        artMat.needsUpdate = true;
      });
      const artPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.26, 1.98), artMat);
      artPlane.position.z = 0.08;
      g.add(artPlane);

      // Brass Museum Plaque right underneath each frame
      const plaqueTex = createPlaqueTexture(node.item.badge + ' · ' + node.item.period, node.item.title, false);
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(2.5, 0.48),
        new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.45 })
      );
      plaque.position.set(0, -1.45, 0.06);
      g.add(plaque);

      // Gallery track lamp bar
      const lamp = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 0.08, 0.28),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.3 })
      );
      lamp.position.set(0, 1.38, 0.26);
      g.add(lamp);

      clickableMeshes.push(artPlane, plaque);
      meshToItem.set(artPlane, node.item);
      meshToItem.set(plaque, node.item);
    }

    // 6. 6 STANDING MUSEUM GLASS VITRINE SHOWCASES (Hiện vật kể chuyện từ baotanghochiminh.vn)
    const floatingArtifacts: THREE.Object3D[] = [];
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
      roughness: 0.06,
      metalness: 0.1,
    });

    for (const vNode of vitrineNodes) {
      const vg = new THREE.Group();
      vg.position.set(vNode.pos[0], 0, vNode.pos[2]);
      scene.add(vg);

      // Crimson-gold pedestal base
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 1.05, 1.15),
        new THREE.MeshStandardMaterial({ color: 0x6b1523, roughness: 0.5 })
      );
      base.position.y = 0.525;
      vg.add(base);

      const topTrim = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.07, 1.22), goldMat);
      topTrim.position.y = 1.06;
      vg.add(topTrim);

      // Glass cube showcase
      const glass = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.08, 1.06), glassMat);
      glass.position.y = 1.64;
      vg.add(glass);

      // Brass title plate on inner-facing side of pedestal
      const pTex = createPlaqueTexture(vNode.item.badge, vNode.item.title, false);
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.96, 0.34),
        new THREE.MeshStandardMaterial({ map: pTex, roughness: 0.4 })
      );
      plate.position.set(vNode.pos[0] < 0 ? 0.59 : -0.59, 0.68, 0);
      plate.rotation.y = vNode.pos[0] < 0 ? Math.PI / 2 : -Math.PI / 2;
      vg.add(plate);

      // Double-sided floating artifact display card inside glass case
      const artTexMat = new THREE.MeshStandardMaterial({
        map: createArtFallbackTexture(vNode.item.title, vNode.item.badge),
        roughness: 0.35,
        side: THREE.DoubleSide,
      });
      const loadArtImg = (primary: string, fallback?: string) => {
        texLoader.load(
          primary,
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            artTexMat.map = tex;
            artTexMat.needsUpdate = true;
          },
          undefined,
          () => {
            if (fallback) {
              texLoader.load(fallback, (tex2) => {
                tex2.colorSpace = THREE.SRGBColorSpace;
                artTexMat.map = tex2;
                artTexMat.needsUpdate = true;
              });
            }
          }
        );
      };
      loadArtImg(vNode.item.imageUrl, vNode.item.fallbackImageUrl);

      const artCard = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.66, 0.05), [
        goldMat,
        goldMat,
        goldMat,
        goldMat,
        artTexMat,
        artTexMat,
      ]);
      artCard.position.y = 1.62;
      vg.add(artCard);
      floatingArtifacts.push(artCard);

      clickableMeshes.push(glass, artCard, plate);
      meshToItem.set(glass, vNode.item);
      meshToItem.set(artCard, vNode.item);
      meshToItem.set(plate, vNode.item);
    }

    // Raycaster & Smooth Controls
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let movedDist = 0;
    let lastX = 0;
    let lastY = 0;

    const dom = renderer.domElement;
    dom.style.touchAction = 'none';
    dom.style.cursor = 'grab';

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      movedDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      camStateRef.current.lerping = false;
      setAutoWalk(false);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = dom.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        movedDist += Math.abs(dx) + Math.abs(dy);
        lastX = e.clientX;
        lastY = e.clientY;
        camStateRef.current.yaw += dx * 0.0045;
        camStateRef.current.pitch = Math.max(-0.46, Math.min(0.46, camStateRef.current.pitch + dy * 0.0035));
        return;
      }

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const found = meshToItem.get(hits[0].object);
        setHoveredTitle(found ? `${found.badge}: ${found.title}` : null);
        dom.style.cursor = 'pointer';
      } else {
        setHoveredTitle(null);
        dom.style.cursor = 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasClick = isDragging && movedDist < 8;
      isDragging = false;
      if (wasClick) {
        const rect = dom.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const found = meshToItem.get(hits[0].object);
          if (found) {
            setSelectedItem(found);
            setAiAnswer('');
          }
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return;
      keysRef.current[e.code] = true;
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        camStateRef.current.lerping = false;
        setAutoWalk(false);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    const onResize = () => {
      if (!mount) return;
      const w = mount.clientWidth || 980;
      const h = mount.clientHeight || 580;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let hudTick = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();

      lotusGroup.rotation.y = t * 0.65;
      lotusGroup.position.y = 1.32 + Math.sin(t * 1.8) * 0.04;
      for (let i = 0; i < floatingArtifacts.length; i++) {
        floatingArtifacts[i].rotation.y = t * 0.5 + i * 0.8;
        floatingArtifacts[i].position.y = 1.62 + Math.sin(t * 1.6 + i) * 0.03;
      }

      // Dynamic Museum Lighting Modes
      const lm = lightingRef.current;
      if (lm === 'NIGHT_SPOTLIGHT') {
        scene.background = new THREE.Color(0x141016);
        scene.fog = new THREE.Fog(0x141016, 18, 42);
        ambient.intensity = 0.42;
        hemi.intensity = 0.25;
        skylightMat.emissiveIntensity = 0.22;
        ceilingLights.forEach((pl) => {
          pl.intensity = 1.65;
          pl.color.setHex(0xffc978);
        });
      } else if (lm === 'WARM_GALLERY') {
        scene.background = new THREE.Color(0xdccdb8);
        scene.fog = new THREE.Fog(0xdccdb8, 22, 46);
        ambient.intensity = 0.85;
        hemi.intensity = 0.55;
        skylightMat.emissiveIntensity = 0.65;
        ceilingLights.forEach((pl) => {
          pl.intensity = 1.45;
          pl.color.setHex(0xffe4b5);
        });
      } else {
        scene.background = new THREE.Color(0xefe7d8);
        scene.fog = new THREE.Fog(0xefe7d8, 24, 50);
        ambient.intensity = 1.15;
        hemi.intensity = 0.72;
        skylightMat.emissiveIntensity = 0.95;
        ceilingLights.forEach((pl) => {
          pl.intensity = 1.3;
          pl.color.setHex(0xfff7e8);
        });
      }

      const cs = camStateRef.current;
      if (autoWalkRef.current && allNodesRef.current.length > 0) {
        const stopDuration = 4.2;
        const stopIdx = Math.floor(t / stopDuration) % allNodesRef.current.length;
        const p = allNodesRef.current[stopIdx];
        cs.x += (p.viewPos[0] - cs.x) * dt * 1.5;
        cs.z += (p.viewPos[2] - cs.z) * dt * 1.5;
        const dyaw = Math.atan2(Math.sin(p.viewYaw - cs.yaw), Math.cos(p.viewYaw - cs.yaw));
        cs.yaw += dyaw * dt * 2.2;
        cs.pitch += (0 - cs.pitch) * dt * 2.0;
      } else if (cs.lerping) {
        cs.x += (cs.targetX - cs.x) * dt * 4.5;
        cs.z += (cs.targetZ - cs.z) * dt * 4.5;
        const dyaw = Math.atan2(Math.sin(cs.targetYaw - cs.yaw), Math.cos(cs.targetYaw - cs.yaw));
        cs.yaw += dyaw * dt * 5.0;
        cs.pitch += (0 - cs.pitch) * dt * 4.0;
        if (Math.hypot(cs.targetX - cs.x, cs.targetZ - cs.z) < 0.08 && Math.abs(dyaw) < 0.05) {
          cs.lerping = false;
        }
      } else {
        const speed = 5.0 * dt;
        const keys = keysRef.current;
        const btn = moveBtnRef.current;
        const forward = (keys['KeyW'] || keys['ArrowUp'] || btn.f ? 1 : 0) - (keys['KeyS'] || keys['ArrowDown'] || btn.b ? 1 : 0);
        const strafe = (keys['KeyD'] || btn.r ? 1 : 0) - (keys['KeyA'] || btn.l ? 1 : 0);
        if (keys['ArrowLeft']) cs.yaw += 1.8 * dt;
        if (keys['ArrowRight']) cs.yaw -= 1.8 * dt;

        if (forward !== 0 || strafe !== 0) {
          const sinY = Math.sin(cs.yaw);
          const cosY = Math.cos(cs.yaw);
          let nx = cs.x + (-sinY * forward + cosY * strafe) * speed;
          let nz = cs.z + (-cosY * forward - sinY * strafe) * speed;
          nx = Math.max(-HALL_W / 2 + 1.4, Math.min(HALL_W / 2 - 1.4, nx));
          nz = Math.max(-HALL_L / 2 + 3.4, Math.min(HALL_L / 2 - 1.6, nz));
          cs.x = nx;
          cs.z = nz;
        }
      }

      camera.position.set(cs.x, cs.y, cs.z);
      camera.lookAt(
        cs.x - Math.sin(cs.yaw) * Math.cos(cs.pitch),
        cs.y + Math.sin(cs.pitch),
        cs.z - Math.cos(cs.yaw) * Math.cos(cs.pitch)
      );
      renderer.render(scene, camera);

      hudTick++;
      if (hudTick % 10 === 0) {
        setPlayerHud({ x: cs.x, z: cs.z, yaw: cs.yaw });
      }
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [wallNodes, vitrineNodes]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden border-2 border-amber-400/80 bg-[#efe7d8] text-white shadow-2xl select-none ${
        isFullscreen ? 'h-screen w-screen rounded-none' : 'h-[580px] sm:h-[660px] rounded-3xl'
      }`}
    >
      {/* WebGL Canvas */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Top Controls HUD */}
      <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => setAutoWalk((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black shadow cursor-pointer border transition ${
              autoWalk
                ? 'bg-amber-400 text-rose-950 border-amber-200'
                : 'bg-rose-900/92 hover:bg-rose-800 text-amber-100 border-amber-300/60'
            }`}
          >
            {autoWalk ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{autoWalk ? 'Dừng tự động đi' : 'Tự động tham quan 14 Điểm'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setLighting((prev) =>
                prev === 'DAYLIGHT' ? 'WARM_GALLERY' : prev === 'WARM_GALLERY' ? 'NIGHT_SPOTLIGHT' : 'DAYLIGHT'
              )
            }
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-amber-100 text-[11px] font-bold border border-white/15 cursor-pointer"
          >
            {lighting === 'NIGHT_SPOTLIGHT' ? (
              <Moon className="w-3.5 h-3.5 text-amber-300" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-amber-300" />
            )}
            <span>
              {lighting === 'DAYLIGHT'
                ? 'Giếng trời Sáng'
                : lighting === 'WARM_GALLERY'
                ? 'Ánh sáng Ấm'
                : 'Đêm Bảo tàng'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowThematicDrawer((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-600/90 hover:bg-amber-600 text-white text-[11px] font-bold shadow cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Chuyên đề BTHCM ({BTHCM_THEMATIC_EXHIBITIONS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => teleportToPoint(0, 11.4, 0)}
            className="p-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-white border border-white/15 cursor-pointer"
            title="Về cửa Sảnh chính"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => setAiOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900/92 hover:bg-indigo-800 text-amber-200 text-xs font-black border border-indigo-400/50 shadow cursor-pointer"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Thuyết minh</span>
          </button>
          {onOpenRedPassport && (
            <button
              type="button"
              onClick={onOpenRedPassport}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-rose-950 text-[11px] font-black cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Hộ chiếu ĐC Đỏ</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            className="p-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-white border border-white/15 cursor-pointer"
            title="Toàn màn hình"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Radar Mini-Map positioned cleanly at TOP-RIGHT (zero overlap with bottom-right floating buttons!) */}
      {!aiOpen && !showThematicDrawer && (
        <div className="hidden sm:block absolute top-14 right-3 rounded-2xl bg-slate-950/82 backdrop-blur-md border border-amber-400/50 p-2.5 w-44 space-y-1.5 shadow-xl">
          <div className="text-[9.5px] font-black uppercase tracking-wider text-amber-300 flex items-center justify-between">
            <span>Sơ đồ 8 Gian · 6 Tủ Kính</span>
          </div>
          <div className="relative h-36 w-full rounded-xl bg-rose-950/75 border border-white/15 overflow-hidden">
            {/* Red carpet */}
            <div className="absolute left-1/2 top-2 bottom-2 w-3.5 -translate-x-1/2 bg-rose-700/60 rounded-full" />
            {/* 8 Wall Zones */}
            {wallNodes.map((n, idx) => {
              const leftPct = ((n.pos[0] + HALL_W / 2) / HALL_W) * 100;
              const topPct = ((n.pos[2] + HALL_L / 2) / HALL_L) * 100;
              const active = selectedItem?.id === n.item.id;
              return (
                <button
                  key={n.item.id}
                  type="button"
                  onClick={() => teleportToPoint(n.viewPos[0], n.viewPos[2], n.viewYaw, n.item)}
                  title={n.item.title}
                  style={{ left: `${Math.max(10, Math.min(90, leftPct))}%`, top: `${topPct}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full text-[9px] font-black flex items-center justify-center cursor-pointer transition ${
                    active ? 'bg-amber-300 text-rose-950 scale-125 ring-2 ring-white' : 'bg-amber-500 text-rose-950'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
            {/* 6 Glass Vitrine Artifacts */}
            {vitrineNodes.map((v) => {
              const leftPct = ((v.pos[0] + HALL_W / 2) / HALL_W) * 100;
              const topPct = ((v.pos[2] + HALL_L / 2) / HALL_L) * 100;
              const active = selectedItem?.id === v.item.id;
              return (
                <button
                  key={v.item.id}
                  type="button"
                  onClick={() => teleportToPoint(v.viewPos[0], v.viewPos[2], v.viewYaw, v.item)}
                  title={`Tủ kính: ${v.item.title}`}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-sm rotate-45 cursor-pointer transition ${
                    active ? 'bg-cyan-300 scale-125 ring-2 ring-white' : 'bg-sky-400 hover:bg-cyan-300'
                  }`}
                />
              );
            })}
            {/* Live Player Position */}
            <div
              style={{
                left: `${((playerHud.x + HALL_W / 2) / HALL_W) * 100}%`,
                top: `${((playerHud.z + HALL_L / 2) / HALL_L) * 100}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white shadow pointer-events-none"
            />
          </div>
          <div className="flex items-center justify-between text-[9px] text-slate-300">
            <span>🟡 8 Gian tường</span>
            <span>🔷 6 Tủ hiện vật</span>
          </div>
        </div>
      )}

      {/* Hover Tooltip */}
      {hoveredTitle && !selectedItem && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-rose-950/92 border border-amber-300 text-amber-100 text-xs font-bold shadow-lg pointer-events-none max-w-[85%] truncate">
          🏛️ Bấm để xem chi tiết: {hoveredTitle}
        </div>
      )}

      {/* Selected Wall Exhibit or Glass Vitrine Artifact Panel */}
      {selectedItem && (
        <div className="absolute left-3 bottom-14 w-[calc(100%-24px)] sm:w-[410px] max-h-[70%] overflow-y-auto rounded-2xl bg-slate-950/94 backdrop-blur-md border border-amber-400/70 p-4 space-y-2.5 shadow-2xl z-20">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-amber-300">
                {selectedItem.kind === 'ARTIFACT' ? <Gem className="w-3 h-3" /> : <Layers className="w-3 h-3" />}
                {selectedItem.badge}
              </span>
              <h4 className="font-serif text-base font-black text-white leading-snug mt-0.5">
                {selectedItem.title}
              </h4>
              <div className="text-[11px] text-amber-200/80">{selectedItem.period}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                stopAudio();
                setSelectedItem(null);
              }}
              className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <img
            src={selectedItem.imageUrl}
            alt={selectedItem.title}
            onError={(e) => {
              if (selectedItem.fallbackImageUrl) {
                (e.currentTarget as HTMLImageElement).src = selectedItem.fallbackImageUrl;
              }
            }}
            className="w-full h-40 object-contain bg-black/50 rounded-xl border border-amber-300/35"
          />

          <p className="text-xs text-slate-200 leading-relaxed">{selectedItem.narrative}</p>
          <blockquote className="text-xs italic text-amber-200 border-l-2 border-amber-400 pl-2.5">
            {selectedItem.quoteOrLesson}
          </blockquote>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => void handleSpeakItem(selectedItem)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer ${
                speaking ? 'bg-rose-600 text-white' : 'bg-amber-400 hover:bg-amber-300 text-rose-950'
              }`}
            >
              {speaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{speechLoading ? 'Đang tạo giọng...' : speaking ? 'Dừng đọc' : 'Nghe thuyết minh AI'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAiOpen(true);
                setAiQuestion(`Hãy giải thích ý nghĩa lịch sử và bài học từ "${selectedItem.title}".`);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-800 hover:bg-indigo-700 text-amber-100 text-xs font-bold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hỏi AI</span>
            </button>

            {selectedItem.officialUrl && (
              <a
                href={selectedItem.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-200 text-xs font-bold"
              >
                <span>Nguồn BTHCM</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      )}

      {/* Thematic Exhibitions Drawer (baotanghochiminh.vn/trung-bay-chuyen-de.htm) */}
      {showThematicDrawer && (
        <div className="absolute right-3 top-14 w-[calc(100%-24px)] sm:w-[390px] max-h-[72%] overflow-y-auto rounded-2xl bg-slate-950/95 backdrop-blur-md border border-amber-400/60 p-4 space-y-3 shadow-2xl z-20">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-black text-amber-200">
              🏛️ Trưng bày Chuyên đề từ baotanghochiminh.vn
            </div>
            <button
              type="button"
              onClick={() => setShowThematicDrawer(false)}
              className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2.5">
            {BTHCM_THEMATIC_EXHIBITIONS.map((cd) => (
              <a
                key={cd.id}
                href={cd.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 p-2 transition"
              >
                <img
                  src={cd.imageUrl}
                  alt={cd.title}
                  className="w-20 h-16 rounded-lg object-cover shrink-0 border border-amber-300/30"
                />
                <div className="min-w-0 space-y-0.5">
                  <div className="text-xs font-bold text-amber-100 line-clamp-2 leading-snug">{cd.title}</div>
                  <p className="text-[10.5px] text-slate-300 line-clamp-2">{cd.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* AI Curator Drawer */}
      {aiOpen && (
        <div className="absolute right-3 top-14 w-[calc(100%-24px)] sm:w-[360px] max-h-[68%] overflow-y-auto rounded-2xl bg-slate-950/95 backdrop-blur-md border border-indigo-400/60 p-4 space-y-3 shadow-2xl z-20">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-black text-amber-200 flex items-center gap-1.5">
              <Bot className="w-4 h-4 text-indigo-300" />
              <span>AI Thuyết minh Bảo tàng Hồ Chí Minh</span>
            </div>
            <button
              type="button"
              onClick={() => setAiOpen(false)}
              className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <form onSubmit={handleAskAiCurator} className="flex gap-1.5">
            <input
              value={aiQuestion}
              onChange={(e) => setAiQuestion(e.target.value)}
              placeholder="Hỏi về hiện vật, bức ảnh hoặc giai đoạn lịch sử..."
              className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-300"
            />
            <button
              type="submit"
              disabled={aiLoading}
              className="px-3 py-2 rounded-xl bg-amber-400 text-rose-950 font-black text-xs cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
          {aiLoading && <div className="text-xs text-amber-200 animate-pulse">AI đang tra cứu tư liệu Bảo tàng...</div>}
          {aiAnswer && (
            <div className="text-xs text-slate-100 leading-relaxed whitespace-pre-line bg-white/5 border border-white/10 rounded-xl p-3">
              {aiAnswer}
            </div>
          )}
        </div>
      )}

      {/* Bottom Quick-Jump Museum Wing Bar + Mobile D-Pad */}
      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 pointer-events-none">
        <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => teleportToPoint(0, -8.5, 0)}
            className="px-2.5 py-1.5 rounded-xl bg-rose-950/90 hover:bg-rose-900 border border-amber-400/50 text-amber-200 text-[11px] font-bold cursor-pointer"
          >
            🏛️ Sảnh Khánh Tiết
          </button>
          <button
            type="button"
            onClick={() => {
              const first = wallNodes[0];
              if (first) teleportToPoint(first.viewPos[0], first.viewPos[2], first.viewYaw, first.item);
            }}
            className="px-2.5 py-1.5 rounded-xl bg-slate-900/85 hover:bg-slate-800 border border-white/15 text-white text-[11px] font-bold cursor-pointer"
          >
            🖼️ 8 Gian Lịch Sử
          </button>
          <button
            type="button"
            onClick={() => {
              const firstV = vitrineNodes[0];
              if (firstV) teleportToPoint(firstV.viewPos[0], firstV.viewPos[2], firstV.viewYaw, firstV.item);
            }}
            className="px-2.5 py-1.5 rounded-xl bg-slate-900/85 hover:bg-slate-800 border border-sky-400/40 text-sky-200 text-[11px] font-bold cursor-pointer"
          >
            💎 6 Tủ Kính Hiện Vật BTHCM
          </button>
          <span className="hidden lg:inline-block px-2.5 py-1.5 rounded-xl bg-black/55 text-[11px] text-amber-100/90">
            ⌨️ W A S D đi bộ · 🖱️ Kéo nhìn 360° · Bấm tranh/tủ kính xem chi tiết
          </span>
        </div>

        {/* Mobile Touch D-Pad */}
        <div className="grid grid-cols-3 gap-1 md:hidden bg-black/60 p-1.5 rounded-2xl border border-white/15 pointer-events-auto">
          <div />
          <button
            type="button"
            onPointerDown={() => (moveBtnRef.current.f = true)}
            onPointerUp={() => (moveBtnRef.current.f = false)}
            onPointerLeave={() => (moveBtnRef.current.f = false)}
            className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <div />
          <button
            type="button"
            onPointerDown={() => (moveBtnRef.current.l = true)}
            onPointerUp={() => (moveBtnRef.current.l = false)}
            onPointerLeave={() => (moveBtnRef.current.l = false)}
            className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onPointerDown={() => (moveBtnRef.current.b = true)}
            onPointerUp={() => (moveBtnRef.current.b = false)}
            onPointerLeave={() => (moveBtnRef.current.b = false)}
            className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
          <button
            type="button"
            onPointerDown={() => (moveBtnRef.current.r = true)}
            onPointerUp={() => (moveBtnRef.current.r = false)}
            onPointerLeave={() => (moveBtnRef.current.r = false)}
            className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
