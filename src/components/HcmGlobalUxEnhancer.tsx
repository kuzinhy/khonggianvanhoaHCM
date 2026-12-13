import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Award,
  Box,
  Compass,
  Eye,
  Home,
  Search,
  Type,
} from 'lucide-react';
import type { SpaceTab } from './ProfessionalNavbar';

export interface HcmGlobalUxEnhancerProps {
  activeTab: SpaceTab;
  onSelectTab: (tab: SpaceTab) => void;
  onOpenSearch: () => void;
}

type TextScale = 'normal' | 'large' | 'xlarge';

export const HcmGlobalUxEnhancer: React.FC<HcmGlobalUxEnhancerProps> = ({
  activeTab,
  onSelectTab,
  onOpenSearch,
}) => {
  const [scrollPct, setScrollPct] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [comfortOpen, setComfortOpen] = useState(false);

  const [textScale, setTextScale] = useState<TextScale>(() => {
    try {
      const saved = localStorage.getItem('hcm_ux_text_scale');
      if (saved === 'large' || saved === 'xlarge') return saved;
    } catch {
      // ignore
    }
    return 'normal';
  });

  const [warmReadMode, setWarmReadMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('hcm_ux_warm_read') === '1';
    } catch {
      return false;
    }
  });

  // Apply reading comfort classes to root <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('hcm-text-large', 'hcm-text-xlarge');
    if (textScale === 'large') root.classList.add('hcm-text-large');
    if (textScale === 'xlarge') root.classList.add('hcm-text-xlarge');
    try {
      localStorage.setItem('hcm_ux_text_scale', textScale);
    } catch {
      // ignore
    }
  }, [textScale]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('hcm-warm-reading', warmReadMode);
    try {
      localStorage.setItem('hcm_ux_warm_read', warmReadMode ? '1' : '0');
    } catch {
      // ignore
    }
  }, [warmReadMode]);

  // Smooth RAF-throttled scroll listener for reading progress bar + Back-to-Top
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        const docHeight =
          Math.max(
            document.documentElement.scrollHeight,
            document.body.scrollHeight
          ) - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        setScrollPct(pct);
        setShowTopBtn(scrollTop > 420);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Global keyboard shortcut: Ctrl+K / Cmd+K opens Quick Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenSearch]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mobileNavItems: Array<{
    key: string;
    label: string;
    icon: React.FC<{ className?: string }>;
    isActive: boolean;
    onClick: () => void;
  }> = [
    {
      key: 'FOYER',
      label: 'Trang chủ',
      icon: Home,
      isActive: activeTab === 'FOYER',
      onClick: () => onSelectTab('FOYER'),
    },
    {
      key: 'EXHIBIT',
      label: 'Bảo tàng 3D',
      icon: Box,
      isActive: activeTab === 'EXHIBIT',
      onClick: () => onSelectTab('EXHIBIT'),
    },
    {
      key: 'TDM_HOUSE',
      label: 'Địa chỉ Đỏ',
      icon: Compass,
      isActive: activeTab === 'TDM_HOUSE',
      onClick: () => onSelectTab('TDM_HOUSE'),
    },
    {
      key: 'CONTEST',
      label: 'Hội thi',
      icon: Award,
      isActive: activeTab === 'CONTEST',
      onClick: () => onSelectTab('CONTEST'),
    },
    {
      key: 'SEARCH',
      label: 'Tìm kiếm',
      icon: Search,
      isActive: false,
      onClick: onOpenSearch,
    },
  ];

  return (
    <>
      {/* 1. Accessibility Skip-to-Content link */}
      <a
        href="#main-content-anchor"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-rose-900 focus:text-amber-200 focus:font-bold focus:shadow-lg"
      >
        Chuyển nhanh tới nội dung chính
      </a>

      {/* 2. Global Top Reading Progress Bar (3px crimson-gold) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-[120] pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#881337] via-[#d97706] to-[#f59e0b] transition-[width] duration-100 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* 3. Bottom-Left Reading Comfort & Back-to-Top Stack (never overlaps right-side Tiện ích thông minh) */}
      <div className="fixed left-3.5 bottom-[76px] md:bottom-5 z-[90] flex flex-col items-start gap-2 print:hidden">
        {comfortOpen && (
          <div className="rounded-2xl bg-white/96 backdrop-blur-md border border-amber-300 shadow-xl p-3 space-y-2.5 w-56 animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-center justify-between text-[11px] font-black text-rose-950 uppercase tracking-wider">
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5 text-amber-600" />
                Trợ năng đọc dễ
              </span>
              <button
                type="button"
                onClick={() => setComfortOpen(false)}
                className="text-slate-400 hover:text-slate-700 text-xs font-bold cursor-pointer"
                aria-label="Đóng bảng trợ năng"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1">
              <div className="text-[10.5px] font-semibold text-slate-600">Cỡ chữ hiển thị</div>
              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    { id: 'normal', label: 'Chuẩn' },
                    { id: 'large', label: 'Lớn +' },
                    { id: 'xlarge', label: 'Rất lớn' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTextScale(opt.id)}
                    className={`py-1.5 rounded-xl text-[11px] font-bold border cursor-pointer transition ${
                      textScale === opt.id
                        ? 'bg-rose-900 text-amber-100 border-rose-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setWarmReadMode((v) => !v)}
              className={`w-full py-1.5 px-2.5 rounded-xl text-[11px] font-bold border flex items-center justify-between cursor-pointer transition ${
                warmReadMode
                  ? 'bg-amber-100 border-amber-400 text-amber-950'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-amber-50'
              }`}
            >
              <span>☀️ Chế độ đọc Dịu mắt</span>
              <span className="text-[10px] font-black">{warmReadMode ? 'BẬT' : 'TẮT'}</span>
            </button>

            <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-100">
              Phím tắt: <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border text-[9.5px] font-mono">Ctrl + K</kbd> tìm nhanh
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setComfortOpen((v) => !v)}
            title="Điều chỉnh cỡ chữ & Chế độ đọc dịu mắt"
            aria-label="Điều chỉnh cỡ chữ và chế độ đọc dịu mắt"
            className={`w-10 h-10 rounded-full border shadow-md flex items-center justify-center cursor-pointer transition ${
              comfortOpen || textScale !== 'normal' || warmReadMode
                ? 'bg-rose-900 text-amber-200 border-amber-400'
                : 'bg-white/95 text-rose-900 border-amber-300 hover:bg-amber-50'
            }`}
          >
            <Type className="w-4 h-4" />
          </button>

          {showTopBtn && (
            <button
              type="button"
              onClick={scrollToTop}
              title="Lên đầu trang"
              aria-label="Cuộn lên đầu trang"
              className="w-10 h-10 rounded-full bg-rose-900/95 hover:bg-rose-800 text-amber-200 border border-amber-400/80 shadow-lg flex items-center justify-center cursor-pointer transition animate-in fade-in zoom-in-95 duration-200"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 4. Native-Style Mobile Bottom Navigation Dock (visible on mobile < 768px) */}
      <nav
        aria-label="Điều hướng nhanh di động"
        className="md:hidden fixed bottom-0 left-0 right-0 z-[105] bg-white/96 backdrop-blur-md border-t border-amber-200 shadow-[0_-4px_20px_rgba(117,29,44,0.08)] print:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="grid grid-cols-5 h-[62px]">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={item.onClick}
                className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition cursor-pointer ${
                  item.isActive
                    ? 'text-[#751D2C] bg-amber-50/70'
                    : 'text-slate-600 hover:text-rose-800'
                }`}
              >
                <span
                  className={`p-1 rounded-xl transition ${
                    item.isActive ? 'bg-[#751D2C] text-amber-200 shadow-xs' : ''
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span className="leading-none truncate max-w-[68px]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
