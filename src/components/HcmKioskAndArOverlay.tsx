import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  BookOpen,
  Box,
  Download,
  Headphones,
  MapPin,
  Maximize2,
  Minimize2,
  Newspaper,
  QrCode,
  Smartphone,
  Trophy,
  X,
} from 'lucide-react';
import type { SpaceTab } from './ProfessionalNavbar';
import { emitLucianToast } from './LucianToastAndProgress';

interface KioskTile {
  tab: SpaceTab;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.FC<{ className?: string }>;
  accent: string;
}

const KIOSK_TILES: KioskTile[] = [
  {
    tab: 'MASTER_COMPENDIUM',
    title: 'Bách khoa Toàn thư 12 Chuyên đề',
    subtitle: 'Tra cứu 175+ tên gọi, 15 tập Toàn tập, Bảo vật Quốc gia & Đồ thị Tri thức',
    badge: '12 Chuyên đề',
    icon: BookOpen,
    accent: 'from-[#751D2C] to-[#9F1239]',
  },
  {
    tab: 'EXHIBIT',
    title: 'Bảo tàng Số & Tham quan 3D VR',
    subtitle: 'Không gian 3D tương tác Nhà Truyền thống Thủ Dầu Một & hiện vật lịch sử',
    badge: '3D / WebAR',
    icon: Box,
    accent: 'from-amber-700 to-amber-600',
  },
  {
    tab: 'LOCAL_SPACES_MAP',
    title: 'Bản đồ 15 Điểm Di sản Phường',
    subtitle: 'Chùa Hội Khánh, Đình Phú Cường, Nhà Văn hóa Khu phố, Trường học & QR',
    badge: '15 Địa điểm',
    icon: MapPin,
    accent: 'from-emerald-700 to-teal-700',
  },
  {
    tab: 'DAILY_TEACHING_PODCAST',
    title: 'Đài Podcast Lời Bác dạy hôm nay',
    subtitle: 'Phát thanh tự động theo 12 tháng & Kho âm bản gốc VOV',
    badge: 'Radio Sáng',
    icon: Headphones,
    accent: 'from-blue-800 to-indigo-700',
  },
  {
    tab: 'CONTEST',
    title: 'Hội thi Trực tuyến 3 Bảng thi',
    subtitle: '65 câu hỏi cho Cán bộ – Đảng viên, Đoàn viên và Học sinh – Thiếu nhi',
    badge: '65 Câu hỏi',
    icon: Trophy,
    accent: 'from-rose-700 to-amber-700',
  },
  {
    tab: 'NEWS',
    title: 'Tin tức & Fanpage Đất Thủ',
    subtitle: 'Cập nhật tự động tin bài hoạt động địa phương & Gương người tốt việc tốt',
    badge: 'Cập nhật ngày',
    icon: Newspaper,
    accent: 'from-slate-800 to-slate-700',
  },
];

const KIOSK_QUOTES = [
  '“Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.” — Hồ Chí Minh (1945)',
  '“Văn hóa soi đường cho quốc dân đi.” — Hội nghị Văn hóa toàn quốc (24/11/1946)',
  '“Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.” — Hồ Chí Minh (1961)',
  '“Không có việc gì khó / Chỉ sợ lòng không bền / Đào núi và lấp biển / Quyết chí ắt làm nên.” — Hồ Chí Minh (1951)',
];

/** Touchscreen Kiosk Mode + WebAR 3D QR Bridge + PWA Install Prompt */
export const HcmKioskAndArOverlay: React.FC<{
  open: boolean;
  onClose: () => void;
  onSelectTab: (tab: SpaceTab) => void;
}> = ({ open, onClose, onSelectTab }) => {
  const [clockText, setClockText] = useState(() => new Date().toLocaleTimeString('vi-VN'));
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [arQrUrl, setArQrUrl] = useState('');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  useEffect(() => {
    if (!open) return;
    const tClock = window.setInterval(() => setClockText(new Date().toLocaleTimeString('vi-VN')), 1000);
    const tQuote = window.setInterval(() => setQuoteIdx((i) => (i + 1) % KIOSK_QUOTES.length), 9000);

    const target3dUrl = `${window.location.origin}/nha-truyen-thong-3d/index.html`;
    void QRCode.toDataURL(target3dUrl, { width: 180, margin: 1, color: { dark: '#751D2C', light: '#FFFFFF' } })
      .then(setArQrUrl)
      .catch(() => undefined);

    return () => {
      window.clearInterval(tClock);
      window.clearInterval(tQuote);
    };
  }, [open]);

  if (!open) return null;

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      emitLucianToast('Nhấn F11 để bật/tắt chế độ toàn màn hình trên thiết bị này.', 'info');
    }
  };

  const handleInstallPwa = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      emitLucianToast('Đã gửi yêu cầu cài đặt Ứng dụng Không gian Văn hóa Hồ Chí Minh!', 'success');
    } else {
      emitLucianToast('Trên điện thoại: bấm menu trình duyệt → chọn “Thêm vào màn hình chính” để cài như App!', 'info', 4500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[98] bg-gradient-to-br from-[#2B0A10] via-[#4C0D19] to-[#1E1B18] text-white overflow-y-auto p-4 sm:p-8 flex flex-col justify-between gap-6"
      role="dialog"
      aria-modal="true"
      aria-label="Chế độ Kiosk Cảm ứng & Trạm QR 3D"
    >
      {/* Top Kiosk Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-300/25 pb-4">
        <div className="flex items-center gap-3">
          <img
            src="/assets/hcm-space/logo-phuong-thu-dau-mot.png"
            alt="Phường Thủ Dầu Một"
            className="h-12 w-12 rounded-full bg-white p-1 shadow-md"
          />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
              KIOSK CẢM ỨNG KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH
            </p>
            <h2 className="text-lg sm:text-2xl font-black text-white">
              Phường Thủ Dầu Một — Thành phố Hồ Chí Minh
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 font-mono text-sm font-bold text-amber-200">
            {clockText}
          </span>
          <button
            type="button"
            onClick={() => void handleInstallPwa()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-rose-950 text-xs font-extrabold cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> Cài App (PWA)
          </button>
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-950 hover:bg-rose-900 text-rose-100 text-xs font-bold border border-rose-400/30 cursor-pointer"
          >
            <X className="h-4 w-4" /> Thoát Kiosk
          </button>
        </div>
      </div>

      {/* Rotating Quote Banner */}
      <div className="rounded-2xl bg-amber-400/15 border border-amber-300/35 px-5 py-3 text-center">
        <p className="text-sm sm:text-base italic font-semibold text-amber-100">{KIOSK_QUOTES[quoteIdx]}</p>
      </div>

      {/* Main Touch Tiles + WebAR QR Station */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-1">
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {KIOSK_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.tab}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectTab(tile.tab);
                }}
                className={`hcm-btn-sheen text-left rounded-3xl bg-gradient-to-br ${tile.accent} p-5 border border-white/20 shadow-lg flex flex-col justify-between gap-4 cursor-pointer hover:scale-[1.01] transition-transform`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="p-2.5 rounded-2xl bg-white/15 backdrop-blur-xs">
                    <Icon className="h-6 w-6 text-amber-200" />
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-black/25 text-amber-200">
                    {tile.badge}
                  </span>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-white leading-snug">{tile.title}</h3>
                  <p className="text-xs text-white/85 mt-1 leading-relaxed">{tile.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* WebAR / Mobile 3D QR Bridge */}
        <div className="lg:col-span-3 rounded-3xl bg-white text-slate-900 p-5 flex flex-col items-center justify-between text-center gap-3 shadow-xl border-2 border-amber-300">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold bg-rose-50 text-[#751D2C] border border-rose-200">
              <Smartphone className="h-3 w-3" /> TRẠM QUÉT QR 3D / AR DI ĐỘNG
            </span>
            <h3 className="text-sm font-extrabold text-slate-900">
              Tham quan Nhà Truyền thống 3D trên Điện thoại
            </h3>
            <p className="text-[11px] text-slate-600">
              Dùng camera điện thoại quét mã QR bên dưới để mở trực tiếp mô hình 3D tương tác (không cần cài App).
            </p>
          </div>
          {arQrUrl && (
            <img src={arQrUrl} alt="QR Nhà Truyền thống 3D" className="h-40 w-40 rounded-2xl border border-amber-200 p-1.5" />
          )}
          <a
            href="/nha-truyen-thong-3d/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hcm-btn-sheen w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#751D2C] hover:bg-[#5E1623] text-white px-4 py-2.5 text-xs font-extrabold"
          >
            <QrCode className="h-4 w-4" /> Mở Mô hình 3D ngay
          </a>
        </div>
      </div>
    </div>
  );
};
