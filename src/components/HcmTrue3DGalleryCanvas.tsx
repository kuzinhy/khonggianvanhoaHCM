import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Bot,
  ChevronLeft,
  ChevronRight,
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
import { BTHCM_THEMATIC_EXHIBITIONS } from '../data/hcmMuseumExhibitsData';
import {
  buildDynamicMuseumRooms,
  getExhibitMuseologyMeta,
  ROOM_6_DYNAMIC_THEMES,
  type Museum3DExhibitItem,
  type Museum3DRoomConfig,
} from '../data/hcmMuseum5RoomsData';

type LightingMode = 'DAYLIGHT' | 'WARM_GALLERY' | 'NIGHT_SPOTLIGHT';

export interface HcmTrue3DGalleryCanvasProps {
  zones: VirtualMuseumZone[];
  onOpenRedPassport?: () => void;
  onSwitchEngine?: (mode: 'METASTEPS_VR' | 'PANORAMA_8_ZONES') => void;
}

interface PlacementNode {
  item: Museum3DExhibitItem;
  pos: [number, number, number];
  rotY: number;
  viewPos: [number, number, number];
  viewYaw: number;
}

const HALL_W = 16.5;
const HALL_L = 28;
const HALL_H = 5.8;

function createMarbleFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#efe7d8';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(168, 145, 114, 0.24)';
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
  tex.repeat.set(5, 7);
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
    ctx.font = 'bold 26px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(line1.slice(0, 48), 384, 68);

    ctx.fillStyle = darkBg ? '#ffffff' : '#334155';
    ctx.font = '600 21px "Noto Serif", "Times New Roman", serif';
    ctx.fillText(line2.slice(0, 56), 384, 118);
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
    ctx.font = 'bold 24px "Noto Serif", "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.fillText(subtitle.slice(0, 38), 320, 165);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 21px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(title.slice(0, 44), 320, 230);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const HcmTrue3DGalleryCanvas: React.FC<HcmTrue3DGalleryCanvasProps> = ({
  onOpenRedPassport,
  onSwitchEngine,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [roomIdx, setRoomIdx] = useState(0);
  const [roomTransitioning, setRoomTransitioning] = useState(false);
  const [lighting, setLighting] = useState<LightingMode>('DAYLIGHT');
  const [autoWalk, setAutoWalk] = useState(false);
  const [aiDocentTour, setAiDocentTour] = useState(false);
  const [docentStepIdx, setDocentStepIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Museum3DExhibitItem | null>(null);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [speechLoading, setSpeechLoading] = useState(false);
  const [showThematicDrawer, setShowThematicDrawer] = useState(false);

  // Tiến độ khám phá Di sản 3D (Gamification — lưu localStorage)
  const [discoveredIds, setDiscoveredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('hcm_3d_discovered_v1');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const markDiscovered = (id: string) => {
    setDiscoveredIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem('hcm_3d_discovered_v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    setActiveSubImg(null);
    if (selectedItem?.id) markDiscovered(selectedItem.id);
  }, [selectedItem?.id]);

  // AI Curator Q&A
  const [aiOpen, setAiOpen] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const [playerHud, setPlayerHud] = useState({ x: 0, z: 11.4, yaw: 0 });
  const [room6ThemeId, setRoom6ThemeId] = useState<string>(ROOM_6_DYNAMIC_THEMES[0].id);
  const [activeSubImg, setActiveSubImg] = useState<string | null>(null);

  const museumRooms = useMemo(() => buildDynamicMuseumRooms(room6ThemeId), [room6ThemeId]);
  const totalInteractiveExhibits = useMemo(
    () =>
      museumRooms.reduce(
        (acc, r) => acc + r.wallExhibits.slice(0, 8).length + r.vitrineArtifacts.slice(0, 4).length,
        0
      ),
    [museumRooms]
  );

  const currentRoom: Museum3DRoomConfig = museumRooms[roomIdx] || museumRooms[0];
  const prevRoom = roomIdx > 0 ? museumRooms[roomIdx - 1] : null;
  const nextRoom = roomIdx < museumRooms.length - 1 ? museumRooms[roomIdx + 1] : null;

  const { wallNodes, vitrineNodes } = useMemo(() => {
    const zWallSlots = [-8.6, -3.3, 2.0, 7.3];
    const wNodes: PlacementNode[] = currentRoom.wallExhibits.slice(0, 8).map((item, idx) => {
      const isLeft = idx < 4;
      const z = zWallSlots[idx % 4];
      const wallX = isLeft ? -HALL_W / 2 + 0.16 : HALL_W / 2 - 0.16;
      const rotY = isLeft ? Math.PI / 2 : -Math.PI / 2;
      const viewX = isLeft ? -HALL_W / 2 + 3.6 : HALL_W / 2 - 3.6;
      const viewYaw = isLeft ? Math.PI / 2 : -Math.PI / 2;
      return { item, pos: [wallX, 2.55, z], rotY, viewPos: [viewX, 1.72, z], viewYaw };
    });

    const vitrinePositions: Array<[number, number, number, number]> = [
      [-3.15, -5.6, -1.1, Math.PI / 2],
      [3.15, -5.6, 1.1, -Math.PI / 2],
      [-3.15, 2.8, -1.1, Math.PI / 2],
      [3.15, 2.8, 1.1, -Math.PI / 2],
    ];
    const vNodes: PlacementNode[] = currentRoom.vitrineArtifacts.slice(0, 4).map((item, idx) => {
      const [vx, vz, viewX, viewYaw] = vitrinePositions[idx % vitrinePositions.length];
      return {
        item,
        pos: [vx, 0, vz],
        rotY: viewYaw,
        viewPos: [viewX, 1.72, vz],
        viewYaw,
      };
    });

    return { wallNodes: wNodes, vitrineNodes: vNodes };
  }, [currentRoom]);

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

  const enterRoom = (nextIdx: number) => {
    const safeIdx = Math.max(0, Math.min(museumRooms.length - 1, nextIdx));
    if (safeIdx === roomIdx) return;
    stopAudio();
    setRoomTransitioning(true);
    setSelectedItem(null);
    setHoveredLabel(null);
    setAiAnswer('');
    setAutoWalk(false);
    setTimeout(() => {
      camStateRef.current = {
        x: 0,
        y: 1.72,
        z: 11.4,
        yaw: 0,
        pitch: 0.02,
        targetX: 0,
        targetZ: 11.4,
        targetYaw: 0,
        lerping: false,
      };
      setRoomIdx(safeIdx);
      setTimeout(() => setRoomTransitioning(false), 180);
    }, 160);
  };

  const enterRoomRef = useRef(enterRoom);
  enterRoomRef.current = enterRoom;

  const teleportToPoint = (x: number, z: number, yaw: number, item?: Museum3DExhibitItem) => {
    setAutoWalk(false);
    camStateRef.current.targetX = x;
    camStateRef.current.targetZ = z;
    camStateRef.current.targetYaw = yaw;
    camStateRef.current.lerping = true;
    if (item) {
      setSelectedItem(item);
      setActiveSubImg(null);
      setAiAnswer('');
    }
  };

  const handleSpeakItem = async (item: Museum3DExhibitItem, onFinished?: () => void) => {
    if ((speaking || speechLoading) && !onFinished) {
      stopAudio();
      return;
    }
    stopAudio();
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
          onFinished?.();
        };
        audio.onerror = () => {
          setSpeaking(false);
          URL.revokeObjectURL(url);
          onFinished?.();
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
      utter.onend = () => {
        setSpeaking(false);
        onFinished?.();
      };
      utter.onerror = () => {
        setSpeaking(false);
        onFinished?.();
      };
      setSpeaking(true);
      window.speechSynthesis.speak(utter);
    }
  };

  // 🎙️ AI Auto-Docent Guided Tour: tự di chuyển camera + mở thẻ + phát giọng đọc AI lần lượt từng điểm!
  useEffect(() => {
    if (!aiDocentTour) return;
    const nodes = allNodesRef.current;
    if (!nodes.length) return;
    const node = nodes[docentStepIdx % nodes.length];
    if (!node) return;
    camStateRef.current.targetX = node.viewPos[0];
    camStateRef.current.targetZ = node.viewPos[2];
    camStateRef.current.targetYaw = node.viewYaw;
    camStateRef.current.lerping = true;
    setSelectedItem(node.item);

    let cancelled = false;
    void handleSpeakItem(node.item, () => {
      if (!cancelled) {
        setTimeout(() => {
          if (!cancelled) setDocentStepIdx((prev) => prev + 1);
        }, 900);
      }
    });
    return () => {
      cancelled = true;
      stopAudio();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aiDocentTour, docentStepIdx, roomIdx]);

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
          contexts: [
            {
              title: selectedItem ? selectedItem.title : currentRoom.title,
              category: selectedItem ? selectedItem.badge : currentRoom.shortName,
              excerpt: selectedItem
                ? `${selectedItem.narrative} ${selectedItem.quoteOrLesson}`
                : `${currentRoom.subtitle} ${currentRoom.motto}`,
            },
          ],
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

  // Build 3D Room Scene whenever currentRoom changes
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 980;
    const height = mount.clientHeight || 580;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(currentRoom.palette.ceilingHex);
    scene.fog = new THREE.Fog(currentRoom.palette.ceilingHex, 22, 46);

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

    // Bright museum lighting
    const ambient = new THREE.AmbientLight(0xfff9f0, 1.05);
    scene.add(ambient);
    const hemi = new THREE.HemisphereLight(0xfffdf7, 0xd8c7b2, 0.65);
    scene.add(hemi);

    const ceilingLights: THREE.PointLight[] = [];
    for (const lz of [-7, 0, 7]) {
      const pl = new THREE.PointLight(0xfff2dc, 1.35, 22, 1.3);
      pl.position.set(0, HALL_H - 0.7, lz);
      scene.add(pl);
      ceilingLights.push(pl);
    }

    const { wallHex, dadoHex, carpetHex, ceilingHex, atriumHex, accentHex } = currentRoom.palette;
    const goldMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.3, metalness: 0.65 });

    // 1. Marble Floor + Ceremonial Carpet
    const floorTex = createMarbleFloorTexture();
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(HALL_W, HALL_L),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.35, metalness: 0.08 })
    );
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const carpet = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, HALL_L - 2.2),
      new THREE.MeshStandardMaterial({ color: carpetHex, roughness: 0.85 })
    );
    carpet.rotation.x = -Math.PI / 2;
    carpet.position.y = 0.012;
    scene.add(carpet);

    for (const cx of [-1.72, 1.72]) {
      const trim = new THREE.Mesh(new THREE.PlaneGeometry(0.11, HALL_L - 2.2), goldMat);
      trim.rotation.x = -Math.PI / 2;
      trim.position.set(cx, 0.016, 0);
      scene.add(trim);
    }

    // 2. Coffered Bright Ceiling + 3 Skylight Atriums
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(HALL_W, HALL_L),
      new THREE.MeshStandardMaterial({ color: ceilingHex, roughness: 0.85 })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = HALL_H;
    scene.add(ceiling);

    const beamMat = new THREE.MeshStandardMaterial({ color: 0xe3d5be, roughness: 0.7 });
    for (const bz of [-8, -2.6, 2.6, 8]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(HALL_W, 0.28, 0.42), beamMat);
      beam.position.set(0, HALL_H - 0.14, bz);
      scene.add(beam);
    }

    const skylightMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xfff8e6,
      emissiveIntensity: 0.88,
      roughness: 0.2,
    });
    for (const sz of [-5.3, 0, 5.3]) {
      const sky = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.2), skylightMat);
      sky.rotation.x = Math.PI / 2;
      sky.position.set(0, HALL_H - 0.03, sz);
      scene.add(sky);
    }

    // 3. Walls + Wainscoting + Pillars
    const wallMat = new THREE.MeshStandardMaterial({ color: wallHex, roughness: 0.82 });
    const dadoMat = new THREE.MeshStandardMaterial({ color: dadoHex, roughness: 0.65 });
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
    for (const pz of [-8.2, -0.3, 7.6]) {
      for (const px of [-HALL_W / 2 + 0.36, HALL_W / 2 - 0.36]) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, HALL_H, 16), pillarMat);
        col.position.set(px, HALL_H / 2, pz);
        scene.add(col);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.16, 0.68), goldMat);
        cap.position.set(px, HALL_H - 0.12, pz);
        scene.add(cap);
      }
    }

    // 4. FRONT CEREMONIAL ATRIUM FEATURE WALL (Unique per Room!)
    const ceremonyWall = new THREE.Mesh(
      new THREE.BoxGeometry(8.6, 4.9, 0.22),
      new THREE.MeshStandardMaterial({ color: atriumHex, roughness: 0.7 })
    );
    ceremonyWall.position.set(0, 2.45, -HALL_L / 2 + 0.12);
    scene.add(ceremonyWall);

    const haloRing = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.06, 14, 48), goldMat);
    haloRing.position.set(0, 2.65, -HALL_L / 2 + 0.25);
    scene.add(haloRing);

    const texLoader = new THREE.TextureLoader();
    texLoader.setCrossOrigin('anonymous');

    const atriumMat = new THREE.MeshStandardMaterial({
      map: createArtFallbackTexture(currentRoom.shortName, currentRoom.period),
      roughness: 0.35,
    });
    texLoader.load(currentRoom.atriumImageUrl, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      atriumMat.map = tex;
      atriumMat.needsUpdate = true;
    });
    const atriumFrame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.45, 0.12), goldMat);
    atriumFrame.position.set(0, 2.65, -HALL_L / 2 + 0.28);
    scene.add(atriumFrame);
    const atriumPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.12, 2.22), atriumMat);
    atriumPlane.position.set(0, 2.65, -HALL_L / 2 + 0.35);
    scene.add(atriumPlane);

    const topBannerTex = createPlaqueTexture(
      `PHÒNG ${currentRoom.roomNumber}/5 · ${currentRoom.period.toUpperCase()}`,
      currentRoom.motto,
      true
    );
    const topBanner = new THREE.Mesh(
      new THREE.PlaneGeometry(7.8, 1.02),
      new THREE.MeshStandardMaterial({ map: topBannerTex, roughness: 0.4 })
    );
    topBanner.position.set(0, 4.48, -HALL_L / 2 + 0.28);
    scene.add(topBanner);

    // Golden Lotus Pedestal in front of Atrium
    const altar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.15, 0.9, 24),
      new THREE.MeshStandardMaterial({ color: atriumHex, roughness: 0.45 })
    );
    altar.position.set(0, 0.45, -HALL_L / 2 + 2.3);
    scene.add(altar);

    const lotusGroup = new THREE.Group();
    lotusGroup.position.set(0, 1.25, -HALL_L / 2 + 2.3);
    scene.add(lotusGroup);
    lotusGroup.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), goldMat));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const petal = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.38, 6), goldMat);
      petal.position.set(Math.cos(a) * 0.26, -0.05, Math.sin(a) * 0.26);
      petal.rotation.z = -Math.cos(a) * 0.65;
      petal.rotation.x = Math.sin(a) * 0.65;
      lotusGroup.add(petal);
    }

    // 5. CLICKABLE 3D ARCHWAY PORTALS TO PREVIOUS / NEXT ROOM!
    const clickableMeshes: THREE.Object3D[] = [];
    const meshToItem = new Map<THREE.Object3D, Museum3DExhibitItem>();
    const portalToRoomIdx = new Map<THREE.Object3D, { targetIdx: number; label: string }>();

    const buildPortalArch = (x: number, targetIdx: number, label: string, sub: string) => {
      const pg = new THREE.Group();
      pg.position.set(x, 0, -HALL_L / 2 + 0.18);
      scene.add(pg);

      const archFrame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 3.4, 0.2), goldMat);
      archFrame.position.y = 1.7;
      pg.add(archFrame);

      const glowDoor = new THREE.Mesh(
        new THREE.PlaneGeometry(2.0, 3.05),
        new THREE.MeshStandardMaterial({
          color: 0xfff8e7,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.42,
          roughness: 0.2,
        })
      );
      glowDoor.position.set(0, 1.68, 0.12);
      pg.add(glowDoor);

      const signTex = createPlaqueTexture(label, sub, true);
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(2.4, 0.55),
        new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.4 })
      );
      sign.position.set(0, 3.72, 0.14);
      pg.add(sign);

      clickableMeshes.push(glowDoor, sign);
      portalToRoomIdx.set(glowDoor, { targetIdx, label: `${label}: ${sub}` });
      portalToRoomIdx.set(sign, { targetIdx, label: `${label}: ${sub}` });
    };

    if (prevRoom) {
      buildPortalArch(-5.9, roomIdx - 1, '◀ QUAY LẠI PHÒNG TRƯỚC', prevRoom.shortName);
    }
    if (nextRoom) {
      buildPortalArch(5.9, roomIdx + 1, 'BƯỚC SANG PHÒNG TIẾP ▶', nextRoom.shortName);
    }

    // 6. 4 WALL EXHIBITS WITH BRASS PLAQUES
    for (const node of wallNodes) {
      const g = new THREE.Group();
      g.position.set(node.pos[0], node.pos[1], node.pos[2]);
      g.rotation.y = node.rotY;
      scene.add(g);

      const frame = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.35, 0.14), goldMat);
      g.add(frame);

      const artMat = new THREE.MeshStandardMaterial({
        map: createArtFallbackTexture(node.item.title, node.item.period),
        roughness: 0.4,
      });
      texLoader.load(
        node.item.imageUrl,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          artMat.map = tex;
          artMat.needsUpdate = true;
        },
        undefined,
        () => {
          if (node.item.fallbackImageUrl) {
            texLoader.load(node.item.fallbackImageUrl, (t2) => {
              t2.colorSpace = THREE.SRGBColorSpace;
              artMat.map = t2;
              artMat.needsUpdate = true;
            });
          }
        }
      );
      const artPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 2.08), artMat);
      artPlane.position.z = 0.08;
      g.add(artPlane);

      const plaqueTex = createPlaqueTexture(node.item.badge + ' · ' + node.item.period, node.item.title, false);
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(2.8, 0.52),
        new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.45 })
      );
      plaque.position.set(0, -1.5, 0.06);
      g.add(plaque);

      const lamp = new THREE.Mesh(
        new THREE.BoxGeometry(1.3, 0.08, 0.28),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.3 })
      );
      lamp.position.set(0, 1.44, 0.26);
      g.add(lamp);

      clickableMeshes.push(artPlane, plaque);
      meshToItem.set(artPlane, node.item);
      meshToItem.set(plaque, node.item);
    }

    // 7. 3 GLASS VITRINE ARTIFACT SHOWCASES IN THIS ROOM
    const floatingArtifacts: THREE.Object3D[] = [];
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.06,
      metalness: 0.1,
    });

    for (const vNode of vitrineNodes) {
      const vg = new THREE.Group();
      vg.position.set(vNode.pos[0], 0, vNode.pos[2]);
      scene.add(vg);

      const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.18, 1.05, 1.18),
        new THREE.MeshStandardMaterial({ color: dadoHex, roughness: 0.5 })
      );
      base.position.y = 0.525;
      vg.add(base);

      const topTrim = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.07, 1.26), goldMat);
      topTrim.position.y = 1.06;
      vg.add(topTrim);

      const glass = new THREE.Mesh(new THREE.BoxGeometry(1.08, 1.1, 1.08), glassMat);
      glass.position.y = 1.65;
      vg.add(glass);

      const pTex = createPlaqueTexture(vNode.item.badge, vNode.item.title, false);
      const plate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.98, 0.35),
        new THREE.MeshStandardMaterial({ map: pTex, roughness: 0.4 })
      );
      if (vNode.pos[0] === 0) {
        plate.position.set(0, 0.68, 0.61);
      } else {
        plate.position.set(vNode.pos[0] < 0 ? 0.61 : -0.61, 0.68, 0);
        plate.rotation.y = vNode.pos[0] < 0 ? Math.PI / 2 : -Math.PI / 2;
      }
      vg.add(plate);

      const artTexMat = new THREE.MeshStandardMaterial({
        map: createArtFallbackTexture(vNode.item.title, vNode.item.badge),
        roughness: 0.35,
        side: THREE.DoubleSide,
      });
      texLoader.load(
        vNode.item.imageUrl,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          artTexMat.map = tex;
          artTexMat.needsUpdate = true;
        },
        undefined,
        () => {
          if (vNode.item.fallbackImageUrl) {
            texLoader.load(vNode.item.fallbackImageUrl, (t2) => {
              t2.colorSpace = THREE.SRGBColorSpace;
              artTexMat.map = t2;
              artTexMat.needsUpdate = true;
            });
          }
        }
      );

      const artCard = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.68, 0.05), [
        goldMat,
        goldMat,
        goldMat,
        goldMat,
        artTexMat,
        artTexMat,
      ]);
      artCard.position.y = 1.64;
      vg.add(artCard);
      floatingArtifacts.push(artCard);

      clickableMeshes.push(glass, artCard, plate);
      meshToItem.set(glass, vNode.item);
      meshToItem.set(artCard, vNode.item);
      meshToItem.set(plate, vNode.item);
    }

    // Raycaster & Controls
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
        const obj = hits[0].object;
        const portal = portalToRoomIdx.get(obj);
        if (portal) {
          setHoveredLabel(`🚪 Bấm để chuyển phòng: ${portal.label}`);
          dom.style.cursor = 'pointer';
          return;
        }
        const found = meshToItem.get(obj);
        setHoveredLabel(found ? `🏛️ Bấm xem chi tiết: ${found.badge} — ${found.title}` : null);
        dom.style.cursor = 'pointer';
      } else {
        setHoveredLabel(null);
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
          const obj = hits[0].object;
          const portal = portalToRoomIdx.get(obj);
          if (portal) {
            enterRoomRef.current(portal.targetIdx);
            return;
          }
          const found = meshToItem.get(obj);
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
      lotusGroup.position.y = 1.25 + Math.sin(t * 1.8) * 0.04;
      for (let i = 0; i < floatingArtifacts.length; i++) {
        floatingArtifacts[i].rotation.y = t * 0.5 + i * 0.8;
        floatingArtifacts[i].position.y = 1.64 + Math.sin(t * 1.6 + i) * 0.03;
      }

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
        scene.background = new THREE.Color(ceilingHex);
        scene.fog = new THREE.Fog(ceilingHex, 24, 50);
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
          nz = Math.max(-HALL_L / 2 + 3.2, Math.min(HALL_L / 2 - 1.6, nz));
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
  }, [currentRoom, wallNodes, vitrineNodes, prevRoom, nextRoom, roomIdx]);

  return (
    <div className="space-y-2">
      {/* ULTRA-SLIM SINGLE-ROW 5-ROOM STRIP (38px tall so 3D stage stays immediately visible!) */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-2xl bg-[#5c111e] border border-amber-400/60 px-2.5 py-1.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-1">
          {museumRooms.map((room, idx) => {
            const active = idx === roomIdx;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => {
                  setAiDocentTour(false);
                  enterRoom(idx);
                }}
                title={room.title}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                  active
                    ? 'bg-amber-400 text-rose-950 font-black shadow-xs'
                    : 'bg-white/10 hover:bg-white/20 text-amber-100'
                }`}
              >
                {room.shortName}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-[11px]">
          {currentRoom.roomNumber === 6 && (
            <select
              aria-label="Chọn chuyên đề động Phòng 6"
              value={room6ThemeId}
              onChange={(e) => {
                setSelectedItem(null);
                setAiDocentTour(false);
                stopAudio();
                setRoom6ThemeId(e.target.value);
              }}
              className="rounded-lg bg-amber-400/95 text-rose-950 px-2 py-1 text-[10.5px] font-black cursor-pointer shadow-xs"
            >
              {ROOM_6_DYNAMIC_THEMES.map((theme) => (
                <option key={theme.id} value={theme.id} className="text-slate-900">
                  ✨ {theme.shortLabel}
                </option>
              ))}
            </select>
          )}
          <span
            className={`px-2 py-0.5 rounded-full font-black border ${
              discoveredIds.length >= 5
                ? 'bg-emerald-500/20 border-emerald-300 text-emerald-200'
                : 'bg-black/25 border-amber-300/40 text-amber-200'
            }`}
            title="Khám phá từ 5 điểm trưng bày 3D để mở khóa Huy hiệu Tham quan 3D Tiêu biểu"
          >
            {discoveredIds.length >= 5 ? '🏅 Huy hiệu 3D · ' : '🔍 Khám phá: '}
            {discoveredIds.length}/{totalInteractiveExhibits}
          </span>
          {onSwitchEngine && (
            <select
              aria-label="Chuyển nền tảng 3D"
              value=""
              onChange={(e) => {
                if (e.target.value) onSwitchEngine(e.target.value as any);
              }}
              className="rounded-lg bg-black/35 border border-white/20 text-amber-100 px-2 py-1 text-[10.5px] font-bold cursor-pointer"
            >
              <option value="" className="text-slate-900">Đổi kiểu 3D…</option>
              <option value="METASTEPS_VR" className="text-slate-900">VR Metasteps</option>
              <option value="PANORAMA_8_ZONES" className="text-slate-900">Panorama 08 Gian</option>
            </select>
          )}
        </div>
      </div>

      {/* MAIN 3D STAGE */}
      <div
        ref={containerRef}
        className={`relative overflow-hidden border-2 border-amber-400/80 bg-[#efe7d8] text-white shadow-2xl select-none ${
          isFullscreen ? 'h-screen w-screen rounded-none' : 'h-[580px] sm:h-[650px] rounded-3xl'
        }`}
      >
        {/* Smooth fade overlay when walking through a 3D Portal */}
        <div
          className={`pointer-events-none absolute inset-0 z-30 bg-[#1a0d0e] transition-opacity duration-200 ${
            roomTransitioning ? 'opacity-90' : 'opacity-0'
          }`}
        />

        {/* WebGL Canvas */}
        <div ref={mountRef} className="w-full h-full" />

        {/* Top Controls HUD */}
        <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => {
                setAutoWalk(false);
                if (aiDocentTour) {
                  setAiDocentTour(false);
                  stopAudio();
                } else {
                  setDocentStepIdx(0);
                  setAiDocentTour(true);
                }
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black shadow cursor-pointer border transition ${
                aiDocentTour
                  ? 'bg-emerald-500 text-slate-950 border-emerald-200'
                  : 'bg-rose-900/92 hover:bg-rose-800 text-amber-100 border-amber-300/60'
              }`}
            >
              {aiDocentTour ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{aiDocentTour ? 'Dừng Tour AI Dẫn Chuyện' : '🎙️ Tour AI Dẫn Chuyện'}</span>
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
              <span>6 Chuyên đề BTHCM</span>
            </button>

            <button
              type="button"
              onClick={() => teleportToPoint(0, 11.4, 0)}
              className="p-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-white border border-white/15 cursor-pointer"
              title="Về cửa phòng hiện tại"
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

        {/* Radar Mini-Map at Top-Right */}
        {!aiOpen && !showThematicDrawer && (
          <div className="hidden sm:block absolute top-14 right-3 rounded-2xl bg-slate-950/82 backdrop-blur-md border border-amber-400/50 p-2.5 w-44 space-y-1.5 shadow-xl">
            <div className="text-[9.5px] font-black uppercase tracking-wider text-amber-300">
              Sơ đồ Phòng {currentRoom.roomNumber}/5
            </div>
            <div className="relative h-32 w-full rounded-xl bg-rose-950/75 border border-white/15 overflow-hidden">
              <div className="absolute left-1/2 top-2 bottom-2 w-3.5 -translate-x-1/2 bg-rose-700/60 rounded-full" />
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
              <div
                style={{
                  left: `${((playerHud.x + HALL_W / 2) / HALL_W) * 100}%`,
                  top: `${((playerHud.z + HALL_L / 2) / HALL_L) * 100}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white shadow pointer-events-none"
              />
            </div>
            <div className="flex items-center justify-between text-[9px] text-slate-300">
              <span>🟡 {wallNodes.length} Gian tường</span>
              <span>🔷 {vitrineNodes.length} Tủ kính</span>
            </div>
          </div>
        )}

        {/* Hover Tooltip */}
        {hoveredLabel && !selectedItem && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-rose-950/92 border border-amber-300 text-amber-100 text-xs font-bold shadow-lg pointer-events-none max-w-[85%] truncate">
            {hoveredLabel}
          </div>
        )}

        {/* Selected Exhibit / Artifact Detail Drawer */}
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
              src={activeSubImg || selectedItem.imageUrl}
              alt={selectedItem.title}
              onError={(e) => {
                if (selectedItem.fallbackImageUrl) {
                  (e.currentTarget as HTMLImageElement).src = selectedItem.fallbackImageUrl;
                }
              }}
              className="w-full h-44 object-contain bg-black/50 rounded-xl border border-amber-300/35"
            />

            {selectedItem.galleryImages && selectedItem.galleryImages.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {[selectedItem.imageUrl, ...selectedItem.galleryImages].map((gUrl, gi) => (
                  <button
                    key={`${gUrl}-${gi}`}
                    type="button"
                    onClick={() => setActiveSubImg(gUrl)}
                    className={`w-12 h-9 rounded-lg overflow-hidden border shrink-0 cursor-pointer transition ${
                      (activeSubImg || selectedItem.imageUrl) === gUrl
                        ? 'border-amber-300 ring-1 ring-amber-300'
                        : 'border-white/20 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={gUrl} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">{selectedItem.narrative}</p>

            {selectedItem.historicalFacts && selectedItem.historicalFacts.length > 0 && (
              <div className="rounded-xl bg-amber-500/10 border border-amber-300/30 p-2.5 space-y-1">
                <div className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                  📌 Mốc tư liệu &amp; Dữ kiện lịch sử trọng tâm
                </div>
                <ul className="space-y-1 text-[11px] text-amber-50/95">
                  {selectedItem.historicalFacts.map((fact, fi) => (
                    <li key={fi} className="flex items-start gap-1.5 leading-snug">
                      <span className="text-amber-300 shrink-0">•</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <blockquote className="text-xs italic text-amber-200 border-l-2 border-amber-400 pl-2.5">
              {selectedItem.quoteOrLesson}
            </blockquote>

            {/* Structured Museology Catalog Card */}
            {(() => {
              const meta = getExhibitMuseologyMeta(selectedItem);
              return (
                <div className="rounded-xl bg-white/5 border border-amber-300/25 p-2.5 grid grid-cols-1 gap-1 text-[10.5px] text-slate-200">
                  <div className="font-black uppercase tracking-wider text-amber-300 text-[9.5px]">
                    📋 Hồ sơ Bảo tàng học & Kiểm chứng Nguồn
                  </div>
                  <div>
                    <span className="text-slate-400">Mã hồ sơ:</span>{' '}
                    <span className="font-mono font-bold text-amber-100">{meta.inventoryCode}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Chất liệu / Dạng:</span> {meta.material}
                  </div>
                  <div>
                    <span className="text-slate-400">Lưu giữ / Nguồn:</span> {meta.repository}
                  </div>
                  {selectedItem.citation && (
                    <div>
                      <span className="text-slate-400">Trích dẫn:</span>{' '}
                      <span className="text-amber-200/90">{selectedItem.citation}</span>
                    </div>
                  )}
                </div>
              );
            })()}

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
                  setAiQuestion(
                    `Từ hiện vật/tư liệu "${selectedItem.title}", hãy đề xuất 01 việc làm cụ thể, thiết thực theo Chỉ thị 07-CT/TW (6 Rõ) cho cán bộ hoặc thanh niên Phường Thủ Dầu Một hôm nay.`
                  );
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-800 hover:bg-indigo-700 text-amber-100 text-xs font-bold cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Liên hệ Thực hành</span>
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

        {/* Thematic Exhibitions Drawer */}
        {showThematicDrawer && (
          <div className="absolute right-3 top-14 w-[calc(100%-24px)] sm:w-[390px] max-h-[72%] overflow-y-auto rounded-2xl bg-slate-950/95 backdrop-blur-md border border-amber-400/60 p-4 space-y-3 shadow-2xl z-20">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-black text-amber-200">
                🏛️ 6 Trưng bày Chuyên đề từ baotanghochiminh.vn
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
                <span>AI Thuyết minh Phòng {currentRoom.roomNumber}</span>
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
                placeholder="Hỏi về hiện vật, sự kiện hoặc giai đoạn trong phòng này..."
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

        {/* Bottom Room Navigation & Mobile D-Pad */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 pointer-events-none">
          <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto">
            {prevRoom && (
              <button
                type="button"
                onClick={() => enterRoom(roomIdx - 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-white/20 text-amber-100 text-xs font-bold cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>{prevRoom.shortName}</span>
              </button>
            )}
            {nextRoom && (
              <button
                type="button"
                onClick={() => enterRoom(roomIdx + 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-105 text-rose-950 text-xs font-black shadow cursor-pointer"
              >
                <span>Sang {nextRoom.shortName}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
            <span className="hidden lg:inline-block px-2.5 py-1.5 rounded-xl bg-black/55 text-[11px] text-amber-100/90">
              ⌨️ W A S D đi bộ · 🖱️ Kéo nhìn 360° · Bấm <strong>Cổng Vòm 3D</strong> để chuyển phòng
            </span>
          </div>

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
    </div>
  );
};
