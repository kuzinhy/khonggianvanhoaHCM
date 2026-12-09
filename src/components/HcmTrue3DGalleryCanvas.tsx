import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bot,
  Compass,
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

type LightingMode = 'WARM' | 'NIGHT' | 'BRIGHT';

export interface HcmTrue3DGalleryCanvasProps {
  zones: VirtualMuseumZone[];
  onOpenRedPassport?: () => void;
}

interface FramePlacement {
  zone: VirtualMuseumZone;
  pos: [number, number, number];
  rotY: number;
  viewPos: [number, number, number];
  viewYaw: number;
}

const HALL_W = 14;
const HALL_L = 24;
const HALL_H = 5.2;

function buildFramePlacements(zones: VirtualMuseumZone[]): FramePlacement[] {
  const zSlots = [-7.2, -2.4, 2.4, 7.2];
  return zones.slice(0, 8).map((zone, idx) => {
    const isLeft = idx < 4;
    const z = zSlots[idx % 4];
    const wallX = isLeft ? -HALL_W / 2 + 0.14 : HALL_W / 2 - 0.14;
    const rotY = isLeft ? Math.PI / 2 : -Math.PI / 2;
    const viewX = isLeft ? -HALL_W / 2 + 3.2 : HALL_W / 2 - 3.2;
    const viewYaw = isLeft ? Math.PI / 2 : -Math.PI / 2;
    return {
      zone,
      pos: [wallX, 2.35, z],
      rotY,
      viewPos: [viewX, 1.7, z],
      viewYaw,
    };
  });
}

function createHallTitleTexture(title: string, subtitle: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 1024, 256);
    grad.addColorStop(0, '#6b1220');
    grad.addColorStop(0.5, '#8c1d2c');
    grad.addColorStop(1, '#6b1220');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 256);

    ctx.strokeStyle = '#f5c451';
    ctx.lineWidth = 10;
    ctx.strokeRect(14, 14, 996, 228);

    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 44px "Noto Serif", "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, 512, 118);

    ctx.fillStyle = '#fffbeb';
    ctx.font = '600 26px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(subtitle, 512, 178);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFallbackArtTexture(zone: VirtualMuseumZone): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 420;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 640, 420);
    grad.addColorStop(0, '#4c0519');
    grad.addColorStop(1, '#7c2d12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 640, 420);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 8;
    ctx.strokeRect(16, 16, 608, 388);
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 28px "Noto Serif", "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.fillText(zone.period, 320, 160);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(zone.themeTitle.slice(0, 42), 320, 225);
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

  const [lighting, setLighting] = useState<LightingMode>('WARM');
  const [autoWalk, setAutoWalk] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedZone, setSelectedZone] = useState<VirtualMuseumZone | null>(null);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [speechLoading, setSpeechLoading] = useState(false);

  // AI Curator Q&A inside 3D Exhibition
  const [aiOpen, setAiOpen] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Mini-map live player indicator
  const [playerHud, setPlayerHud] = useState({ x: 0, z: 9.2, yaw: 0 });

  const placementsRef = useRef<FramePlacement[]>([]);
  placementsRef.current = buildFramePlacements(zones);

  const lightingRef = useRef<LightingMode>(lighting);
  lightingRef.current = lighting;
  const autoWalkRef = useRef(autoWalk);
  autoWalkRef.current = autoWalk;

  const camStateRef = useRef({
    x: 0,
    y: 1.7,
    z: 9.2,
    yaw: 0,
    pitch: 0,
    targetX: 0,
    targetZ: 9.2,
    targetYaw: 0,
    lerping: false,
  });

  const keysRef = useRef<Record<string, boolean>>({});
  const moveBtnRef = useRef<{ f: boolean; b: boolean; l: boolean; r: boolean }>({
    f: false,
    b: false,
    l: false,
    r: false,
  });

  const teleportToZone = (idx: number) => {
    const p = placementsRef.current[idx];
    if (!p) return;
    setAutoWalk(false);
    camStateRef.current.targetX = p.viewPos[0];
    camStateRef.current.targetZ = p.viewPos[2];
    camStateRef.current.targetYaw = p.viewYaw;
    camStateRef.current.lerping = true;
    setSelectedZone(p.zone);
    setAiAnswer('');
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

  const handleSpeakZone = async (zone: VirtualMuseumZone) => {
    if (speaking || speechLoading) {
      stopAudio();
      return;
    }
    const text = `${zone.themeTitle}, giai đoạn ${zone.period}. ${zone.narrative} ${zone.quote}`;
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
      // Fallback to browser SpeechSynthesis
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
      const ctxZone = selectedZone || zones[0];
      const resp = await fetch('/api/ai-hub/ask-encyclopedia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          contexts: ctxZone
            ? [
                {
                  title: `${ctxZone.themeTitle} (${ctxZone.period})`,
                  category: 'Triển lãm 3D Bảo tàng số',
                  excerpt: `${ctxZone.narrative} ${ctxZone.quote}`,
                },
              ]
            : [],
        }),
      });
      const json = await resp.json();
      if (json?.success && json?.data?.answer) {
        setAiAnswer(String(json.data.answer));
      } else {
        setAiAnswer('Trợ lý AI Thuyết minh đang bận, vui lòng thử lại sau giây lát.');
      }
    } catch {
      setAiAnswer('Không thể kết nối Trợ lý AI Thuyết minh lúc này.');
    } finally {
      setAiLoading(false);
    }
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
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

    const width = mount.clientWidth || 960;
    const height = mount.clientHeight || 560;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1210);
    scene.fog = new THREE.Fog(0x1a1210, 14, 34);

    const camera = new THREE.PerspectiveCamera(62, width / height, 0.1, 60);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    // Lighting rig
    const ambient = new THREE.AmbientLight(0xfff5e4, 0.72);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xffeedd, 0x3b1f18, 0.45);
    scene.add(hemi);

    const ceilingLights: THREE.PointLight[] = [];
    for (const lz of [-8, 0, 8]) {
      const pl = new THREE.PointLight(0xffdfaa, 1.3, 18, 1.4);
      pl.position.set(0, HALL_H - 0.6, lz);
      scene.add(pl);
      ceilingLights.push(pl);
    }

    // Floor: warm museum wood/marble + red ceremonial carpet
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x3e2a1e, roughness: 0.45, metalness: 0.12 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(HALL_W, HALL_L), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const carpet = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, HALL_L - 2.2),
      new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.85 })
    );
    carpet.rotation.x = -Math.PI / 2;
    carpet.position.y = 0.012;
    scene.add(carpet);

    // Gold border trims along carpet
    const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xd99b26, roughness: 0.35, metalness: 0.6 });
    for (const cx of [-1.62, 1.62]) {
      const trim = new THREE.Mesh(new THREE.PlaneGeometry(0.1, HALL_L - 2.2), goldTrimMat);
      trim.rotation.x = -Math.PI / 2;
      trim.position.set(cx, 0.015, 0);
      scene.add(trim);
    }

    // Ceiling & beams
    const ceilingMat = new THREE.MeshStandardMaterial({ color: 0x261a16, roughness: 0.9 });
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(HALL_W, HALL_L), ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = HALL_H;
    scene.add(ceiling);

    // Walls (Ivory museum plaster + crimson dado baseboard)
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf4ead8, roughness: 0.85 });
    const dadoMat = new THREE.MeshStandardMaterial({ color: 0x6b1523, roughness: 0.7 });

    const buildWall = (w: number, h: number, x: number, z: number, rotY: number) => {
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallMat);
      wall.position.set(x, h / 2, z);
      wall.rotation.y = rotY;
      wall.receiveShadow = true;
      scene.add(wall);

      const dado = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.95), dadoMat);
      dado.position.set(
        x + Math.sin(rotY) * 0.02,
        0.475,
        z + Math.cos(rotY) * 0.02
      );
      dado.rotation.y = rotY;
      scene.add(dado);
    };

    buildWall(HALL_L, HALL_H, -HALL_W / 2, 0, Math.PI / 2); // Left
    buildWall(HALL_L, HALL_H, HALL_W / 2, 0, -Math.PI / 2); // Right
    buildWall(HALL_W, HALL_H, 0, -HALL_L / 2, 0); // Front ceremonial wall
    buildWall(HALL_W, HALL_H, 0, HALL_L / 2, Math.PI); // Back entrance wall

    // Decorative classical columns along side walls
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0xe7d7be, roughness: 0.65 });
    for (const pz of [-9.6, -4.8, 0, 4.8, 9.6]) {
      for (const px of [-HALL_W / 2 + 0.32, HALL_W / 2 - 0.32]) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, HALL_H, 14), pillarMat);
        col.position.set(px, HALL_H / 2, pz);
        scene.add(col);
      }
    }

    // Front Ceremonial Title Banner + Golden Star Emblem
    const titleTex = createHallTitleTexture(
      'KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH',
      'TRIỂN LÃM 3D BẢO TÀNG SỐ · PHƯỜNG THỦ DẦU MỘT, TP. HỒ CHÍ MINH'
    );
    const titleBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(7.8, 1.95),
      new THREE.MeshStandardMaterial({ map: titleTex, roughness: 0.45 })
    );
    titleBoard.position.set(0, 3.1, -HALL_L / 2 + 0.08);
    scene.add(titleBoard);

    // Center Rotating 3D Artifact Showcase Pedestal
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.set(0, 0, -0.4);
    scene.add(pedestalGroup);

    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.15, 1.05, 24),
      new THREE.MeshStandardMaterial({ color: 0x6b1523, roughness: 0.45 })
    );
    plinth.position.y = 0.525;
    pedestalGroup.add(plinth);

    const plinthRing = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.04, 12, 32), goldTrimMat);
    plinthRing.rotation.x = Math.PI / 2;
    plinthRing.position.y = 1.05;
    pedestalGroup.add(plinthRing);

    const glassCase = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 1.35, 1.35),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.18,
        roughness: 0.08,
        metalness: 0.1,
      })
    );
    glassCase.position.y = 1.75;
    pedestalGroup.add(glassCase);

    // Rotating Golden Lotus / Heritage Emblem inside showcase
    const lotusGroup = new THREE.Group();
    lotusGroup.position.y = 1.72;
    pedestalGroup.add(lotusGroup);

    const lotusCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), goldTrimMat);
    lotusGroup.add(lotusCore);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const petal = new THREE.Mesh(
        new THREE.ConeGeometry(0.14, 0.46, 6),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.65 })
      );
      petal.position.set(Math.cos(angle) * 0.3, -0.08, Math.sin(angle) * 0.3);
      petal.rotation.z = -Math.cos(angle) * 0.65;
      petal.rotation.x = Math.sin(angle) * 0.65;
      lotusGroup.add(petal);
    }

    // 8 Interactive Framed Exhibits on Left & Right Walls
    const textureLoader = new THREE.TextureLoader();
    const clickableMeshes: THREE.Mesh[] = [];
    const frameMeshToZone = new Map<THREE.Object3D, VirtualMuseumZone>();

    for (const p of placementsRef.current) {
      const frameGroup = new THREE.Group();
      frameGroup.position.set(p.pos[0], p.pos[1], p.pos[2]);
      frameGroup.rotation.y = p.rotY;
      scene.add(frameGroup);

      // Outer gold frame
      const border = new THREE.Mesh(new THREE.BoxGeometry(3.15, 2.05, 0.14), goldTrimMat);
      frameGroup.add(border);

      // Artwork canvas (loads real photo, falls back cleanly to generated canvas texture)
      const fallbackTex = createFallbackArtTexture(p.zone);
      const artMat = new THREE.MeshStandardMaterial({ map: fallbackTex, roughness: 0.4 });
      textureLoader.load(
        p.zone.imageUrl,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          artMat.map = tex;
          artMat.needsUpdate = true;
        },
        undefined,
        () => {
          // keep fallbackTex
        }
      );

      const artwork = new THREE.Mesh(new THREE.PlaneGeometry(2.86, 1.78), artMat);
      artwork.position.z = 0.08;
      frameGroup.add(artwork);

      // Dedicated gallery light bar above frame
      const lampBar = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.08, 0.25),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
      );
      lampBar.position.set(0, 1.24, 0.22);
      frameGroup.add(lampBar);

      clickableMeshes.push(artwork);
      frameMeshToZone.set(artwork, p.zone);
    }

    // Raycaster for hover + click on 3D artworks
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
        camStateRef.current.pitch = Math.max(-0.48, Math.min(0.48, camStateRef.current.pitch + dy * 0.0035));
        return;
      }

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const z = frameMeshToZone.get(hits[0].object);
        setHoveredTitle(z ? `${z.themeTitle} (${z.period})` : null);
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
          const z = frameMeshToZone.get(hits[0].object);
          if (z) {
            setSelectedZone(z);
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
      const w = mount.clientWidth || 960;
      const h = mount.clientHeight || 560;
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

      // Rotate center lotus showcase
      lotusGroup.rotation.y = t * 0.7;
      lotusGroup.position.y = 1.72 + Math.sin(t * 1.8) * 0.05;

      // Apply lighting preset
      const lm = lightingRef.current;
      if (lm === 'NIGHT') {
        scene.background = new THREE.Color(0x0b0a10);
        ambient.intensity = 0.28;
        ceilingLights.forEach((pl) => {
          pl.intensity = 1.65;
          pl.color.setHex(0xffb74d);
        });
      } else if (lm === 'BRIGHT') {
        scene.background = new THREE.Color(0x2d2420);
        ambient.intensity = 1.15;
        ceilingLights.forEach((pl) => {
          pl.intensity = 1.25;
          pl.color.setHex(0xffffff);
        });
      } else {
        scene.background = new THREE.Color(0x1a1210);
        ambient.intensity = 0.72;
        ceilingLights.forEach((pl) => {
          pl.intensity = 1.35;
          pl.color.setHex(0xffdfaa);
        });
      }

      const cs = camStateRef.current;

      // Guided Auto-Walk Tour
      if (autoWalkRef.current && placementsRef.current.length > 0) {
        const stopDuration = 4.2;
        const totalStops = placementsRef.current.length;
        const stopIdx = Math.floor(t / stopDuration) % totalStops;
        const p = placementsRef.current[stopIdx];
        cs.x += (p.viewPos[0] - cs.x) * dt * 1.6;
        cs.z += (p.viewPos[2] - cs.z) * dt * 1.6;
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
        // Manual WASD / Arrow / Touch D-pad movement
        const speed = 4.6 * dt;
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
          // Collision bounds inside gallery hall
          nx = Math.max(-HALL_W / 2 + 1.3, Math.min(HALL_W / 2 - 1.3, nx));
          nz = Math.max(-HALL_L / 2 + 1.5, Math.min(HALL_L / 2 - 1.5, nz));
          // Keep clear of center pedestal
          if (Math.hypot(nx, nz + 0.4) > 1.75) {
            cs.x = nx;
            cs.z = nz;
          }
        }
      }

      camera.position.set(cs.x, cs.y, cs.z);
      const lookX = cs.x - Math.sin(cs.yaw) * Math.cos(cs.pitch);
      const lookY = cs.y + Math.sin(cs.pitch);
      const lookZ = cs.z - Math.cos(cs.yaw) * Math.cos(cs.pitch);
      camera.lookAt(lookX, lookY, lookZ);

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
  }, [zones]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden border-2 border-amber-400/70 bg-[#140e0c] text-white shadow-2xl select-none ${
        isFullscreen ? 'h-screen w-screen rounded-none' : 'h-[560px] sm:h-[640px] rounded-3xl'
      }`}
    >
      {/* WebGL Canvas */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Top HUD Bar */}
      <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => setAutoWalk((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black shadow cursor-pointer border transition ${
              autoWalk
                ? 'bg-amber-400 text-rose-950 border-amber-200'
                : 'bg-rose-900/90 hover:bg-rose-800 text-amber-100 border-amber-400/50'
            }`}
          >
            {autoWalk ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{autoWalk ? 'Dừng tham quan tự động' : 'Tự động tham quan 8 Gian'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setLighting((prev) => (prev === 'WARM' ? 'NIGHT' : prev === 'NIGHT' ? 'BRIGHT' : 'WARM'))
            }
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-black/65 hover:bg-black/80 text-amber-100 text-[11px] font-bold border border-white/15 cursor-pointer"
          >
            {lighting === 'NIGHT' ? (
              <Moon className="w-3.5 h-3.5 text-amber-300" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-amber-300" />
            )}
            <span>
              {lighting === 'WARM' ? 'Ánh sáng Ấm' : lighting === 'NIGHT' ? 'Đêm Bảo tàng' : 'Ban ngày'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAutoWalk(false);
              camStateRef.current = {
                ...camStateRef.current,
                targetX: 0,
                targetZ: 9.2,
                targetYaw: 0,
                lerping: true,
              };
            }}
            className="p-1.5 rounded-xl bg-black/65 hover:bg-black/80 text-white border border-white/15 cursor-pointer"
            title="Về cửa sảnh chính"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={() => setAiOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900/90 hover:bg-indigo-800 text-amber-200 text-xs font-black border border-indigo-400/50 shadow cursor-pointer"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Hỏi AI Thuyết minh</span>
          </button>
          {onOpenRedPassport && (
            <button
              type="button"
              onClick={onOpenRedPassport}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/90 hover:bg-amber-400 text-rose-950 text-[11px] font-black cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Hộ chiếu ĐC Đỏ</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            className="p-1.5 rounded-xl bg-black/65 hover:bg-black/80 text-white border border-white/15 cursor-pointer"
            title="Toàn màn hình"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Hover Tooltip when pointing at a 3D frame */}
      {hoveredTitle && !selectedZone && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-rose-950/90 border border-amber-300 text-amber-100 text-xs font-bold shadow-lg pointer-events-none">
          🖼️ Bấm để xem chi tiết: {hoveredTitle}
        </div>
      )}

      {/* Selected Artwork Inspection Drawer */}
      {selectedZone && (
        <div className="absolute left-3 bottom-16 sm:bottom-4 w-[calc(100%-24px)] sm:w-[390px] max-h-[68%] overflow-y-auto rounded-2xl bg-slate-950/92 backdrop-blur-md border border-amber-400/60 p-4 space-y-3 shadow-2xl">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                Gian {selectedZone.order} · {selectedZone.period}
              </span>
              <h4 className="font-serif text-base font-black text-white leading-snug">
                {selectedZone.themeTitle}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => {
                stopAudio();
                setSelectedZone(null);
              }}
              className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <img
            src={selectedZone.imageUrl}
            alt={selectedZone.themeTitle}
            className="w-full h-36 object-cover rounded-xl border border-amber-300/40"
          />

          <p className="text-xs text-slate-200 leading-relaxed">{selectedZone.narrative}</p>
          <blockquote className="text-xs italic text-amber-200 border-l-2 border-amber-400 pl-2.5">
            {selectedZone.quote}
          </blockquote>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => void handleSpeakZone(selectedZone)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer ${
                speaking
                  ? 'bg-rose-600 text-white'
                  : 'bg-amber-400 hover:bg-amber-300 text-rose-950'
              }`}
            >
              {speaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>
                {speechLoading ? 'Đang tạo giọng AI...' : speaking ? 'Dừng thuyết minh' : 'Nghe thuyết minh AI'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAiOpen(true);
                setAiQuestion(`Hãy giải thích ý nghĩa lịch sử sâu sắc của ${selectedZone.themeTitle} (${selectedZone.period}).`);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-800 hover:bg-indigo-700 text-amber-100 text-xs font-bold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hỏi sâu hơn</span>
            </button>
          </div>
        </div>
      )}

      {/* AI Curator Drawer */}
      {aiOpen && (
        <div className="absolute right-3 top-14 w-[calc(100%-24px)] sm:w-[360px] max-h-[65%] overflow-y-auto rounded-2xl bg-slate-950/95 backdrop-blur-md border border-indigo-400/60 p-4 space-y-3 shadow-2xl z-20">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-black text-amber-200 flex items-center gap-1.5">
              <Bot className="w-4 h-4 text-indigo-300" />
              <span>Trợ lý AI Thuyết minh Bảo tàng 3D</span>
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
              placeholder="Hỏi về bức ảnh, hiện vật hoặc mốc lịch sử..."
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
          {aiLoading && <div className="text-xs text-amber-200 animate-pulse">AI đang tra cứu tư liệu lịch sử...</div>}
          {aiAnswer && (
            <div className="text-xs text-slate-100 leading-relaxed whitespace-pre-line bg-white/5 border border-white/10 rounded-xl p-3">
              {aiAnswer}
            </div>
          )}
        </div>
      )}

      {/* Mobile / Quick D-Pad & Instructions */}
      <div className="absolute bottom-3 left-3 flex items-end gap-2">
        {!selectedZone && (
          <div className="hidden md:block px-3 py-1.5 rounded-xl bg-black/60 border border-white/15 text-[11px] text-amber-100/90">
            ⌨️ Phím <strong>W A S D</strong> / Mũi tên để đi bộ · 🖱️ Kéo chuột nhìn 360° · Bấm vào khung tranh để xem &amp; nghe thuyết minh AI
          </div>
        )}
        <div className="grid grid-cols-3 gap-1 md:hidden bg-black/55 p-1.5 rounded-2xl border border-white/15">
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

      {/* Live 2D Radar Mini-Map with Click-to-Teleport to 8 Zones */}
      <div className="absolute bottom-3 right-3 rounded-2xl bg-black/75 backdrop-blur-md border border-amber-400/45 p-2.5 w-36 sm:w-44 space-y-1.5">
        <div className="text-[9.5px] font-black uppercase tracking-wider text-amber-300 flex items-center justify-between">
          <span>Sơ đồ 8 Gian</span>
          <span className="text-slate-300 font-normal">Bấm để đến</span>
        </div>
        <div className="relative h-32 w-full rounded-xl bg-rose-950/70 border border-white/15 overflow-hidden">
          {/* Center carpet line */}
          <div className="absolute left-1/2 top-2 bottom-2 w-3 -translate-x-1/2 bg-rose-800/50 rounded-full" />
          {/* 8 clickable zone dots */}
          {placementsRef.current.map((p, idx) => {
            const leftPct = ((p.pos[0] + HALL_W / 2) / HALL_W) * 100;
            const topPct = ((p.pos[2] + HALL_L / 2) / HALL_L) * 100;
            const isActive = selectedZone?.id === p.zone.id;
            return (
              <button
                key={p.zone.id}
                type="button"
                onClick={() => teleportToZone(idx)}
                title={p.zone.themeTitle}
                style={{ left: `${Math.max(10, Math.min(90, leftPct))}%`, top: `${topPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full text-[9px] font-black flex items-center justify-center cursor-pointer transition ${
                  isActive
                    ? 'bg-amber-300 text-rose-950 scale-125 ring-2 ring-white'
                    : 'bg-amber-500/85 hover:bg-amber-300 text-rose-950'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
          {/* Live player dot */}
          <div
            style={{
              left: `${((playerHud.x + HALL_W / 2) / HALL_W) * 100}%`,
              top: `${((playerHud.z + HALL_L / 2) / HALL_L) * 100}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white shadow pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
};
