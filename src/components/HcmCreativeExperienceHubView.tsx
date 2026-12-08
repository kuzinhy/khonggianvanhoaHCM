import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  Camera,
  Clock,
  Download,
  ExternalLink,
  Globe2,
  Headphones,
  Layers,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Search,
  SkipBack,
  SkipForward,
  Sparkles,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CHECKIN_FRAMES,
  CHECKIN_QUOTES,
  PODCAST_EPISODES,
  WORLD_HCM_MONUMENTS,
  type MonumentContinent,
  type PodcastEpisode,
  type WorldHcmMonument,
} from '../data/hcmCreativeExperienceData';

export type CreativeSubTab = 'PODCAST' | 'WORLD_MAP' | 'CHECKIN';

export const HcmCreativeExperienceHubView: React.FC<{
  initialSubTab?: CreativeSubTab;
  onBackToFoyer?: () => void;
}> = ({ initialSubTab = 'PODCAST', onBackToFoyer }) => {
  const [subTab, setSubTab] = useState<CreativeSubTab>(initialSubTab);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  // === TAB 1: PODCAST / RADIO ===
  const [channelFilter, setChannelFilter] = useState<'ALL' | PodcastEpisode['channel']>('ALL');
  const [activeEpisodeId, setActiveEpisodeId] = useState<string>(PODCAST_EPISODES[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoNext, setAutoNext] = useState(true);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [sleepMinutes, setSleepMinutes] = useState<number>(0);
  const sleepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const filteredEpisodes = useMemo(
    () =>
      channelFilter === 'ALL'
        ? PODCAST_EPISODES
        : PODCAST_EPISODES.filter((ep) => ep.channel === channelFilter),
    [channelFilter]
  );

  const activeEpisode = useMemo(
    () => PODCAST_EPISODES.find((ep) => ep.id === activeEpisodeId) || PODCAST_EPISODES[0],
    [activeEpisodeId]
  );

  const stopAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  const playEpisode = (ep: PodcastEpisode, rateOverride?: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    setActiveEpisodeId(ep.id);
    const utter = new SpeechSynthesisUtterance(`${ep.title}. ${ep.script}`);
    utter.lang = 'vi-VN';
    utter.rate = rateOverride ?? speechRate;
    utter.onend = () => {
      if (autoNext) {
        const list = filteredEpisodes.length > 0 ? filteredEpisodes : PODCAST_EPISODES;
        const idx = list.findIndex((item) => item.id === ep.id);
        const nextEp = list[(idx + 1) % list.length];
        if (nextEp && nextEp.id !== ep.id) {
          playEpisode(nextEp, rateOverride ?? speechRate);
          return;
        }
      }
      setIsPlaying(false);
    };
    utter.onerror = () => setIsPlaying(false);
    setIsPlaying(true);
    window.speechSynthesis.speak(utter);
  };

  const handlePrevNext = (dir: -1 | 1) => {
    const list = filteredEpisodes.length > 0 ? filteredEpisodes : PODCAST_EPISODES;
    const idx = list.findIndex((item) => item.id === activeEpisode.id);
    const nextIdx = (idx + dir + list.length) % list.length;
    playEpisode(list[nextIdx]);
  };

  useEffect(() => {
    if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
    if (sleepMinutes > 0 && isPlaying) {
      sleepTimerRef.current = setTimeout(() => {
        stopAudio();
        setSleepMinutes(0);
      }, sleepMinutes * 60 * 1000);
    }
    return () => {
      if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current);
    };
  }, [sleepMinutes, isPlaying]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // === TAB 2: WORLD MONUMENTS MAP (REAL LEAFLET MAP) ===
  const [continentFilter, setContinentFilter] = useState<'ALL' | MonumentContinent>('ALL');
  const [monumentSearch, setMonumentSearch] = useState('');
  const [selectedMonument, setSelectedMonument] = useState<WorldHcmMonument>(WORLD_HCM_MONUMENTS[0]);
  const [speakingMonumentId, setSpeakingMonumentId] = useState<string | null>(null);
  const [mapStyle, setMapStyle] = useState<'VOYAGER' | 'SATELLITE'>('VOYAGER');

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markerMapRef = useRef<Record<string, L.Marker>>({});

  const filteredMonuments = useMemo(() => {
    const q = monumentSearch.trim().toLowerCase();
    return WORLD_HCM_MONUMENTS.filter((m) => {
      if (continentFilter !== 'ALL' && m.continent !== continentFilter) return false;
      if (!q) return true;
      return (
        m.country.toLowerCase().includes(q) ||
        m.city.toLowerCase().includes(q) ||
        m.monumentName.toLowerCase().includes(q)
      );
    });
  }, [continentFilter, monumentSearch]);

  // Initialize Leaflet real world map when WORLD_MAP tab is active
  useEffect(() => {
    if (subTab !== 'WORLD_MAP' || !mapContainerRef.current) return;
    if (leafletMapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [20, 20],
      zoom: 2,
      minZoom: 2,
      maxZoom: 16,
      worldCopyJump: true,
      scrollWheelZoom: true,
    });

    tileLayerRef.current = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: '&copy; Esri · OpenStreetMap contributors',
        maxZoom: 18,
      }
    ).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    leafletMapRef.current = map;

    setTimeout(() => map.invalidateSize(), 150);

    return () => {
      map.remove();
      leafletMapRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
      markerMapRef.current = {};
    };
  }, [subTab]);

  // Switch tile layer style (Geographic Voyager vs Satellite)
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const tileUrl =
      mapStyle === 'SATELLITE'
        ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
    const attribution =
      mapStyle === 'SATELLITE'
        ? '&copy; Esri World Imagery'
        : '&copy; Esri · OpenStreetMap contributors';
    tileLayerRef.current = L.tileLayer(tileUrl, { attribution, maxZoom: 18 }).addTo(map);
  }, [mapStyle, subTab]);

  // Render real GPS markers for every monument
  useEffect(() => {
    const map = leafletMapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    markerMapRef.current = {};

    filteredMonuments.forEach((m, index) => {
      const isSelected = selectedMonument.id === m.id;
      const icon = L.divIcon({
        className: 'hcm-world-monument-pin',
        html: `
          <div style="
            display:flex;align-items:center;justify-content:center;
            width:${isSelected ? '34px' : '28px'};
            height:${isSelected ? '34px' : '28px'};
            border-radius:9999px;
            background:${isSelected ? '#F59E0B' : '#881337'};
            color:${isSelected ? '#450A0A' : '#FDE68A'};
            border:2.5px solid ${isSelected ? '#FFFFFF' : '#FCD34D'};
            box-shadow:0 4px 12px rgba(0,0,0,0.45);
            font-weight:900;font-size:${isSelected ? '13px' : '11px'};
            font-family:system-ui,sans-serif;
            transition:transform 0.2s;
          ">${index + 1}</div>
        `,
        iconSize: [isSelected ? 34 : 28, isSelected ? 34 : 28],
        iconAnchor: [isSelected ? 17 : 14, isSelected ? 17 : 14],
      });

      const marker = L.marker([m.lat, m.lng], { icon })
        .bindTooltip(`<strong>${m.city}</strong> · ${m.country} (${m.year})`, {
          direction: 'top',
          offset: [0, -14],
        })
        .bindPopup(
          `<div style="width:240px;font-family:system-ui,sans-serif;line-height:1.4;">
            <img src="${m.imageUrl}" alt="${m.monumentName}" style="width:100%;height:126px;object-fit:cover;border-radius:10px;margin-bottom:8px;border:1px solid #e2e8f0;" />
            <div style="font-size:10.5px;font-weight:800;color:#881337;text-transform:uppercase;">${m.city}, ${m.country} · ${m.year}</div>
            <div style="font-size:13px;font-weight:800;color:#111827;margin:3px 0;">${m.monumentName}</div>
            <div style="font-size:11px;color:#475569;margin-bottom:4px;">${m.significance}</div>
            <div style="font-size:10px;color:#64748b;font-style:italic;">${m.imageCaption}</div>
          </div>`
        );

      marker.on('click', () => {
        setSelectedMonument(m);
      });

      marker.addTo(layer);
      markerMapRef.current[m.id] = marker;
    });
  }, [filteredMonuments, selectedMonument.id, subTab]);

  // Auto-fit bounds when continent filter changes
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map || subTab !== 'WORLD_MAP') return;
    if (filteredMonuments.length === 0) return;
    if (continentFilter === 'ALL' && !monumentSearch.trim()) {
      map.flyTo([20, 20], 2, { duration: 0.9 });
      return;
    }
    const bounds = L.latLngBounds(filteredMonuments.map((m) => [m.lat, m.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 6 });
  }, [continentFilter, monumentSearch, subTab]);

  const handleFocusMonument = (m: WorldHcmMonument) => {
    setSelectedMonument(m);
    const map = leafletMapRef.current;
    if (map) {
      map.flyTo([m.lat, m.lng], 6, { duration: 0.9 });
      setTimeout(() => {
        markerMapRef.current[m.id]?.openPopup();
      }, 350);
    }
  };

  const handleSpeakMonument = (m: WorldHcmMonument) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingMonumentId === m.id) {
      window.speechSynthesis.cancel();
      setSpeakingMonumentId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(
      `${m.monumentName}, tại ${m.city}, ${m.country}, năm ${m.year}. ${m.significance}`
    );
    utter.lang = 'vi-VN';
    utter.rate = 0.98;
    utter.onend = () => setSpeakingMonumentId(null);
    utter.onerror = () => setSpeakingMonumentId(null);
    setSpeakingMonumentId(m.id);
    window.speechSynthesis.speak(utter);
  };

  // === TAB 3: DIGITAL CHECK-IN SOUVENIR GENERATOR ===
  const [visitorName, setVisitorName] = useState('Nguyễn Văn An');
  const [visitorUnit, setVisitorUnit] = useState('Khu phố 1 · Phường Thủ Dầu Một, TP. Hồ Chí Minh');
  const [selectedFrameId, setSelectedFrameId] = useState<string>(CHECKIN_FRAMES[0].id);
  const [selectedQuote, setSelectedQuote] = useState<string>(CHECKIN_QUOTES[0]);
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string>('');
  const [previewDataUrl, setPreviewDataUrl] = useState<string>('');
  const [renderingCard, setRenderingCard] = useState(false);

  const activeFrame = useMemo(
    () => CHECKIN_FRAMES.find((f) => f.id === selectedFrameId) || CHECKIN_FRAMES[0],
    [selectedFrameId]
  );

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const loadImage = (src: string): Promise<HTMLImageElement | null> =>
    new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });

  const wrapCanvasText = (
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
  ): number => {
    const words = text.split(' ');
    let line = '';
    let curY = y;
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + ' ';
      if (ctx.measureText(testLine).width > maxWidth && i > 0) {
        ctx.fillText(line.trim(), x, curY);
        line = words[i] + ' ';
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), x, curY);
      curY += lineHeight;
    }
    return curY;
  };

  useEffect(() => {
    if (subTab !== 'CHECKIN') return;
    let cancelled = false;
    (async () => {
      setRenderingCard(true);
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Background gradient
      const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
      grad.addColorStop(0, '#4A0F1A');
      grad.addColorStop(0.5, activeFrame.accentColor);
      grad.addColorStop(1, '#2D0910');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1080, 1350);

      // Heritage backdrop photo at top
      const bgImg = await loadImage(activeFrame.bgImage);
      if (bgImg) {
        ctx.save();
        ctx.globalAlpha = 0.28;
        ctx.drawImage(bgImg, 0, 0, 1080, 720);
        ctx.restore();
      }

      // Gold ornamental double border
      ctx.strokeStyle = '#E5B95C';
      ctx.lineWidth = 6;
      ctx.strokeRect(36, 36, 1008, 1278);
      ctx.strokeStyle = 'rgba(229,185,92,0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(52, 52, 976, 1246);

      // Header text
      ctx.fillStyle = '#FCD34D';
      ctx.font = 'bold 26px "Noto Serif", "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.fillText('KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH', 540, 118);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 34px Georgia, serif';
      ctx.fillText('PHƯỜNG THỦ DẦU MỘT · TP. HỒ CHÍ MINH', 540, 166);

      ctx.fillStyle = '#FDE68A';
      ctx.font = '600 22px sans-serif';
      ctx.fillText(`CHỨNG NHẬN CHECK-IN LƯU NIỆM SỐ · ${new Date().toLocaleDateString('vi-VN')}`, 540, 210);

      // Center Portrait / Heritage Circle Frame
      const cx = 540;
      const cy = 470;
      const radius = 210;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 12, 0, Math.PI * 2);
      ctx.fillStyle = '#E5B95C';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      const portraitImg = uploadedPhotoUrl
        ? await loadImage(uploadedPhotoUrl)
        : await loadImage(activeFrame.bgImage);
      if (portraitImg) {
        const scale = Math.max((radius * 2) / portraitImg.width, (radius * 2) / portraitImg.height);
        const w = portraitImg.width * scale;
        const h = portraitImg.height * scale;
        ctx.drawImage(portraitImg, cx - w / 2, cy - h / 2, w, h);
      } else {
        ctx.fillStyle = '#751D2C';
        ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      }
      ctx.restore();

      // Visitor Name & Unit
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 46px Georgia, serif';
      ctx.fillText(visitorName.trim() || 'Công dân Phường Thủ Dầu Một', 540, 755);

      ctx.fillStyle = '#FDE68A';
      ctx.font = '600 26px sans-serif';
      ctx.fillText(visitorUnit.trim() || 'Phường Thủ Dầu Một, TP. Hồ Chí Minh', 540, 800);

      ctx.fillStyle = '#F3E8D2';
      ctx.font = 'italic 23px Georgia, serif';
      ctx.fillText(`Điểm dừng chân: ${activeFrame.name}`, 540, 845);

      // Quote box
      ctx.fillStyle = 'rgba(255, 251, 235, 0.12)';
      ctx.fillRect(92, 885, 896, 175);
      ctx.strokeStyle = 'rgba(252, 211, 77, 0.55)';
      ctx.lineWidth = 2;
      ctx.strokeRect(92, 885, 896, 175);

      ctx.fillStyle = '#FFFBEB';
      ctx.font = 'italic bold 28px Georgia, serif';
      wrapCanvasText(ctx, selectedQuote, 540, 945, 820, 42);
      ctx.fillStyle = '#FCD34D';
      ctx.font = 'bold 21px sans-serif';
      ctx.fillText('— Chủ tịch Hồ Chí Minh —', 540, 1038);

      // Bottom QR + Caption
      const qrDataUrl = await QRCode.toDataURL(
        typeof window !== 'undefined' ? window.location.origin : 'https://khonggianvanhoahochiminh.thudaumot.vn',
        { width: 170, margin: 1, color: { dark: '#4A0F1A', light: '#FFFFFF' } }
      );
      const qrImg = await loadImage(qrDataUrl);
      if (qrImg) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(102, 1100, 166, 166);
        ctx.drawImage(qrImg, 108, 1106, 154, 154);
      }

      ctx.textAlign = 'left';
      ctx.fillStyle = '#FCD34D';
      ctx.font = 'bold 26px "Noto Serif", "Times New Roman", serif';
      ctx.fillText('Quét mã QR khám phá Di sản số', 298, 1152);
      ctx.fillStyle = '#F5EFE6';
      ctx.font = '22px sans-serif';
      ctx.fillText('Học tập và Thực hành theo Bác · Chỉ thị 07-CT/TW', 298, 1192);
      ctx.fillStyle = '#E5D3B2';
      ctx.font = '20px sans-serif';
      ctx.fillText('Di sản sống trong từng điều tốt đẹp — Đất Thủ Nghĩa Tình', 298, 1232);

      if (!cancelled) {
        setPreviewDataUrl(canvas.toDataURL('image/png'));
        setRenderingCard(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [subTab, visitorName, visitorUnit, activeFrame, selectedQuote, uploadedPhotoUrl]);

  const handleDownloadCard = () => {
    if (!previewDataUrl) return;
    const a = document.createElement('a');
    a.href = previewDataUrl;
    a.download = `checkin-kgvh-hcm-phuong-thu-dau-mot-${Date.now()}.png`;
    a.click();
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-10">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#751D2C] via-[#8B2332] to-[#4A0F1A] text-white p-6 sm:p-8 shadow-xl border border-amber-400/40">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {onBackToFoyer && (
                <button
                  type="button"
                  onClick={onBackToFoyer}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold text-amber-100 cursor-pointer transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Trang chủ</span>
                </button>
              )}
              <span className="px-3 py-1 rounded-full bg-amber-400/25 border border-amber-300/50 text-amber-200 text-xs font-black uppercase tracking-wider">
                Đổi mới sáng tạo số · Chỉ thị 21-CT/TU
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-300/40 text-emerald-100 text-xs font-bold">
                Phường Thủ Dầu Một · TP. Hồ Chí Minh
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-black text-white leading-tight">
              Không Gian Trải Nghiệm Số Sáng Tạo
            </h1>
            <p className="text-sm text-rose-100/95 leading-relaxed">
              Chắt lọc những mô hình tương tác sáng tạo nhất từ các Không gian Văn hóa Hồ Chí Minh trên toàn quốc và TP.HCM:
              <strong> Radio Podcast nghe liên tục</strong>, <strong>Bản đồ Tượng đài Bác trên Thế giới</strong> và{' '}
              <strong>Trạm Check-in Lưu niệm Số</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Sub-tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-white p-2 rounded-2xl border border-rose-200/80 shadow-xs">
        {[
          { id: 'PODCAST' as const, label: '1. Radio Podcast Học Bác & Đất Thủ', icon: Headphones },
          { id: 'WORLD_MAP' as const, label: '2. Bản đồ Tượng đài Bác trên Thế giới', icon: Globe2 },
          { id: 'CHECKIN' as const, label: '3. Trạm Check-in Lưu niệm Số (PNG)', icon: Camera },
        ].map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition ${
                active
                  ? 'bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 shadow-sm'
                  : 'bg-rose-50/40 text-slate-700 hover:bg-rose-50'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* === TAB 1: PODCAST / RADIO === */}
      {subTab === 'PODCAST' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Radio Deck */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#3D0D16] via-[#681826] to-[#26070D] text-white p-6 shadow-xl border border-amber-400/40 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 text-[11px] font-black uppercase">
                <Radio className={`w-3.5 h-3.5 ${isPlaying ? 'animate-pulse text-emerald-300' : ''}`} />
                <span>{isPlaying ? 'Đang phát sóng Radio số' : 'Sẵn sàng phát'}</span>
              </span>
              <span className="text-xs font-bold text-rose-200">{activeEpisode.duration}</span>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                {activeEpisode.channelLabel}
              </div>
              <h2 className="font-serif text-xl font-black leading-snug">{activeEpisode.title}</h2>
              <p className="text-xs text-rose-100/90 italic">{activeEpisode.hostNote}</p>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center justify-center gap-4 py-2">
              <button
                type="button"
                onClick={() => handlePrevNext(-1)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                title="Số trước"
              >
                <SkipBack className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => (isPlaying ? stopAudio() : playEpisode(activeEpisode))}
                className="p-4 rounded-full bg-amber-400 hover:bg-amber-300 text-rose-950 shadow-lg cursor-pointer transition"
                title={isPlaying ? 'Dừng phát' : 'Phát ngay'}
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={() => handlePrevNext(1)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                title="Số tiếp theo"
              >
                <SkipForward className="w-5 h-5" />
              </button>
            </div>

            {/* Settings: Speed, Auto-next, Sleep Timer */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/15 text-[11px]">
              <div className="space-y-1">
                <label className="text-rose-200 block font-semibold">Tốc độ đọc</label>
                <select
                  value={speechRate}
                  onChange={(e) => {
                    const nextRate = Number(e.target.value);
                    setSpeechRate(nextRate);
                    if (isPlaying) playEpisode(activeEpisode, nextRate);
                  }}
                  className="w-full rounded-lg bg-white/15 border border-white/20 px-2 py-1 text-white"
                >
                  <option className="text-slate-900" value={0.85}>0.85x (Chậm)</option>
                  <option className="text-slate-900" value={1.0}>1.0x (Chuẩn)</option>
                  <option className="text-slate-900" value={1.15}>1.15x (Nhanh)</option>
                  <option className="text-slate-900" value={1.25}>1.25x (Rất nhanh)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-rose-200 block font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Hẹn giờ tắt
                </label>
                <select
                  value={sleepMinutes}
                  onChange={(e) => setSleepMinutes(Number(e.target.value))}
                  className="w-full rounded-lg bg-white/15 border border-white/20 px-2 py-1 text-white"
                >
                  <option className="text-slate-900" value={0}>Không hẹn</option>
                  <option className="text-slate-900" value={5}>5 phút</option>
                  <option className="text-slate-900" value={15}>15 phút</option>
                  <option className="text-slate-900" value={30}>30 phút</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-rose-200 block font-semibold">Phát liên tục</label>
                <button
                  type="button"
                  onClick={() => setAutoNext((v) => !v)}
                  className={`w-full rounded-lg px-2 py-1 font-bold cursor-pointer border ${
                    autoNext
                      ? 'bg-emerald-500/25 border-emerald-300/60 text-emerald-100'
                      : 'bg-white/10 border-white/20 text-rose-200'
                  }`}
                >
                  {autoNext ? '✓ Tự chuyển bài' : 'Phát 1 bài'}
                </button>
              </div>
            </div>

            {/* Transcript */}
            <div className="rounded-2xl bg-black/25 border border-white/10 p-4 max-h-56 overflow-y-auto text-xs text-rose-50/95 leading-relaxed space-y-1.5">
              <div className="text-[10.5px] font-black uppercase text-amber-300">Kịch bản phát thanh</div>
              <p>{activeEpisode.script}</p>
            </div>
          </div>

          {/* Playlist */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap gap-1.5 bg-white p-2.5 rounded-2xl border border-rose-200/80">
              {[
                { id: 'ALL' as const, label: `Tất cả (${PODCAST_EPISODES.length})` },
                { id: 'CHUYEN_KE' as const, label: 'Chuyện kể học Bác' },
                { id: 'LOI_BAC' as const, label: 'Di chúc & Lời Bác dạy' },
                { id: 'CHI_THI_07' as const, label: 'Kỷ yếu Chỉ thị 07' },
                { id: 'DAT_THU' as const, label: 'Ký ức Đất Thủ' },
              ].map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setChannelFilter(ch.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                    channelFilter === ch.id
                      ? 'bg-rose-900 text-amber-200'
                      : 'bg-slate-100 text-slate-700 hover:bg-rose-50'
                  }`}
                >
                  {ch.label}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              {filteredEpisodes.map((ep) => {
                const isCurrent = ep.id === activeEpisode.id;
                return (
                  <div
                    key={ep.id}
                    onClick={() => playEpisode(ep)}
                    className={`rounded-2xl border p-4 cursor-pointer transition flex items-center justify-between gap-4 ${
                      isCurrent
                        ? 'bg-amber-50/90 border-amber-400 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-rose-300'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10.5px] font-black px-2 py-0.5 rounded-full bg-rose-100 text-rose-900">
                          {ep.channelLabel}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">{ep.duration}</span>
                      </div>
                      <h3 className="font-serif font-bold text-sm sm:text-base text-slate-900">{ep.title}</h3>
                      <p className="text-xs text-slate-600">{ep.hostNote}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isCurrent && isPlaying) stopAudio();
                        else playEpisode(ep);
                      }}
                      className={`p-2.5 rounded-full shrink-0 cursor-pointer ${
                        isCurrent && isPlaying
                          ? 'bg-rose-900 text-amber-200'
                          : 'bg-rose-50 text-rose-900 hover:bg-rose-100'
                      }`}
                    >
                      {isCurrent && isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* === TAB 2: WORLD MONUMENTS MAP === */}
      {subTab === 'WORLD_MAP' && (
        <div className="space-y-5">
          {/* Interactive Stylized World Map */}
          <div className="rounded-3xl bg-gradient-to-br from-[#0F2438] via-[#173652] to-[#0B1C2C] p-5 sm:p-6 border border-amber-400/40 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                  Tình cảm nhân dân thế giới với Chủ tịch Hồ Chí Minh
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-black text-white">
                  Bản Đồ Số {WORLD_HCM_MONUMENTS.length} Tượng Đài &amp; Công Trình Lưu Niệm Tại 4 Châu Lục
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'ALL' as const, label: 'Toàn cầu' },
                  { id: 'ASIA' as const, label: 'Châu Á' },
                  { id: 'EUROPE' as const, label: 'Châu Âu' },
                  { id: 'AMERICAS' as const, label: 'Châu Mỹ' },
                  { id: 'AFRICA' as const, label: 'Châu Phi' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setContinentFilter(c.id)}
                    className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer transition ${
                      continentFilter === c.id
                        ? 'bg-amber-400 text-rose-950'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Real Interactive Leaflet World Map */}
            <div className="relative w-full h-[460px] rounded-2xl border border-amber-300/40 overflow-hidden shadow-inner bg-slate-900">
              <div ref={mapContainerRef} className="w-full h-full z-0" />
              <div className="absolute top-3 right-3 z-[400] flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-xs p-1 rounded-xl border border-white/20">
                <button
                  type="button"
                  onClick={() => setMapStyle('VOYAGER')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                    mapStyle === 'VOYAGER' ? 'bg-amber-400 text-rose-950' : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Bản đồ Địa lý</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMapStyle('SATELLITE')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                    mapStyle === 'SATELLITE' ? 'bg-amber-400 text-rose-950' : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>Vệ tinh</span>
                </button>
              </div>
            </div>

            {/* Spotlight Card with Real Photo */}
            <div className="rounded-2xl bg-white/10 backdrop-blur-xs border border-amber-300/40 p-4 sm:p-5 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="w-full sm:w-44 h-32 rounded-xl overflow-hidden border-2 border-amber-300/60 shrink-0 bg-slate-900 shadow-md">
                  <img
                    src={selectedMonument.imageUrl}
                    alt={selectedMonument.monumentName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-300">
                    <span>{selectedMonument.continentLabel}</span>
                    <span>·</span>
                    <span>
                      {selectedMonument.city}, {selectedMonument.country}
                    </span>
                    <span>·</span>
                    <span>Năm {selectedMonument.year}</span>
                    <span>·</span>
                    <span className="font-mono text-[11px] text-sky-200">
                      GPS: {selectedMonument.lat.toFixed(4)}, {selectedMonument.lng.toFixed(4)}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-black">{selectedMonument.monumentName}</h3>
                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{selectedMonument.significance}</p>
                  <p className="text-[11px] text-amber-200/85 italic">{selectedMonument.imageCaption}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${selectedMonument.lat},${selectedMonument.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-xs"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Google Maps</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleSpeakMonument(selectedMonument)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-rose-950 font-bold text-xs cursor-pointer"
                >
                  {speakingMonumentId === selectedMonument.id ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  <span>{speakingMonumentId === selectedMonument.id ? 'Dừng nghe' : 'Nghe thuyết minh'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Searchable Cards List */}
          <div className="flex items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-rose-200/80">
            <span className="text-xs font-bold text-slate-700">
              Hiển thị {filteredMonuments.length} công trình tiêu biểu (bấm thẻ để phóng to tới vị trí trên bản đồ)
            </span>
            <div className="relative w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={monumentSearch}
                onChange={(e) => setMonumentSearch(e.target.value)}
                placeholder="Tìm quốc gia, thành phố..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMonuments.map((m, idx) => (
              <div
                key={m.id}
                onClick={() => handleFocusMonument(m)}
                className={`rounded-2xl border overflow-hidden cursor-pointer transition flex flex-col ${
                  selectedMonument.id === m.id
                    ? 'bg-amber-50 border-amber-400 shadow-md'
                    : 'bg-white border-slate-200 hover:border-rose-300 hover:shadow-sm'
                }`}
              >
                <div className="relative w-full h-40 bg-slate-100 overflow-hidden">
                  <img
                    src={m.imageUrl}
                    alt={m.monumentName}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose-900 text-amber-200 border border-amber-300 text-xs font-black shadow">
                    {idx + 1}
                  </span>
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-slate-950/75 text-amber-200 text-[10.5px] font-bold">
                    {m.year}
                  </span>
                </div>
                <div className="p-4 space-y-1.5 flex-1">
                  <div className="text-[11px] font-bold text-rose-800">
                    {m.country} · {m.city}
                  </div>
                  <h4 className="font-serif font-bold text-sm text-slate-900 leading-snug">{m.monumentName}</h4>
                  <p className="text-xs text-slate-600 line-clamp-2">{m.significance}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* === TAB 3: DIGITAL CHECK-IN SOUVENIR GENERATOR === */}
      {subTab === 'CHECKIN' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 rounded-3xl border border-amber-300 bg-white p-5 sm:p-6 shadow-sm space-y-4 text-xs">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 font-black uppercase text-[10.5px]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Trạm Lưu niệm Số (PNG 1080×1350)</span>
              </span>
              <h2 className="font-serif text-lg font-black text-slate-900">
                Tạo Ảnh Check-in Không Gian Văn Hóa HCM Phường Thủ Dầu Một
              </h2>
              <p className="text-slate-600">
                Tải ảnh cá nhân hoặc dùng ảnh di sản, chọn khung địa danh Đất Thủ &amp; lời Bác dạy để lưu làm kỷ niệm và chia sẻ lên Facebook, Zalo.
              </p>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">1. Tải ảnh chân dung của bạn (không bắt buộc)</label>
              <label className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl border-2 border-dashed border-rose-300 bg-rose-50/50 hover:bg-rose-50 text-rose-900 font-bold cursor-pointer transition">
                <Upload className="w-4 h-4" />
                <span>{uploadedPhotoUrl ? 'Đổi ảnh chân dung khác' : 'Chọn ảnh từ máy tính / điện thoại'}</span>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
              {uploadedPhotoUrl && (
                <button
                  type="button"
                  onClick={() => setUploadedPhotoUrl('')}
                  className="mt-1 text-[11px] font-bold text-slate-500 hover:text-rose-800 cursor-pointer"
                >
                  × Dùng lại ảnh di sản mặc định
                </button>
              )}
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">2. Họ và tên hiển thị trên thẻ</label>
              <input
                type="text"
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">3. Khu phố / Chi bộ / Đơn vị / Trường học</label>
              <input
                type="text"
                value={visitorUnit}
                onChange={(e) => setVisitorUnit(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">4. Chọn khung di sản Phường Thủ Dầu Một</label>
              <div className="grid grid-cols-1 gap-1.5">
                {CHECKIN_FRAMES.map((fr) => (
                  <button
                    key={fr.id}
                    type="button"
                    onClick={() => setSelectedFrameId(fr.id)}
                    className={`text-left px-3 py-2 rounded-xl border font-bold cursor-pointer transition ${
                      selectedFrameId === fr.id
                        ? 'bg-rose-900 text-amber-200 border-rose-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-rose-50'
                    }`}
                  >
                    {fr.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">5. Chọn lời Bác Hồ dạy khắc trên thẻ</label>
              <select
                value={selectedQuote}
                onChange={(e) => setSelectedQuote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
              >
                {CHECKIN_QUOTES.map((qt, i) => (
                  <option key={i} value={qt}>
                    {qt}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleDownloadCard}
              disabled={!previewDataUrl || renderingCard}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 font-black text-xs flex items-center justify-center gap-2 hover:brightness-110 cursor-pointer shadow-md disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              <span>Tải Ảnh Check-in Lưu Niệm Số (.PNG)</span>
            </button>
          </div>

          {/* Live Preview */}
          <div className="lg:col-span-7 rounded-3xl border border-rose-200 bg-white p-5 shadow-xs flex flex-col items-center justify-center gap-3">
            <div className="w-full flex items-center justify-between text-xs font-bold text-slate-600">
              <span>Xem trước thẻ Check-in (Chuẩn tỷ lệ 4:5 Facebook / Zalo)</span>
              {renderingCard && (
                <span className="inline-flex items-center gap-1 text-rose-800">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Đang kết xuất...
                </span>
              )}
            </div>
            {previewDataUrl ? (
              <img
                src={previewDataUrl}
                alt="Thẻ Check-in Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một"
                className="w-full max-w-[460px] rounded-2xl shadow-xl border border-amber-300"
              />
            ) : (
              <div className="w-full max-w-[460px] aspect-[4/5] rounded-2xl bg-slate-100 flex items-center justify-center text-xs text-slate-500">
                Đang khởi tạo khung hình...
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
