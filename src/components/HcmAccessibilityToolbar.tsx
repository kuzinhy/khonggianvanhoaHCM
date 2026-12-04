import React, { useEffect, useState } from 'react';
import { Accessibility, Contrast, Eye, RotateCcw, Sparkles, Type, Volume2, VolumeX, X } from 'lucide-react';
import { hcmVoiceService } from '../services/hcmVoiceService';

interface A11yPrefs {
  fontScale: 100 | 115 | 130;
  highContrast: boolean;
  reduceMotion: boolean;
}

const STORAGE_KEY = 'hcm_tdm_a11y_prefs_v1';

const DEFAULT_PREFS: A11yPrefs = {
  fontScale: 100,
  highContrast: false,
  reduceMotion: false,
};

export const HcmAccessibilityToolbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [isReadingPage, setIsReadingPage] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PREFS;
      const parsed = JSON.parse(raw) as Partial<A11yPrefs>;
      return {
        fontScale: parsed.fontScale === 115 || parsed.fontScale === 130 ? parsed.fontScale : 100,
        highContrast: Boolean(parsed.highContrast),
        reduceMotion: Boolean(parsed.reduceMotion),
      };
    } catch {
      return DEFAULT_PREFS;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('hcm-a11y-font-115', 'hcm-a11y-font-130', 'hcm-a11y-contrast', 'hcm-a11y-reduce-motion');
    if (prefs.fontScale === 115) root.classList.add('hcm-a11y-font-115');
    if (prefs.fontScale === 130) root.classList.add('hcm-a11y-font-130');
    if (prefs.highContrast) root.classList.add('hcm-a11y-contrast');
    if (prefs.reduceMotion) root.classList.add('hcm-a11y-reduce-motion');

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage error
    }
  }, [prefs]);

  useEffect(() => {
    return () => {
      hcmVoiceService.stop();
    };
  }, []);

  const handleToggleReadPage = async () => {
    if (isReadingPage) {
      hcmVoiceService.stop();
      setIsReadingPage(false);
      return;
    }
    hcmVoiceService.stop();
    const mainEl =
      document.querySelector<HTMLElement>('#interior-main') ||
      document.querySelector<HTMLElement>('main') ||
      document.body;
    const rawText = (mainEl?.innerText || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 1800);
    if (!rawText) return;
    setIsReadingPage(true);
    try {
      await hcmVoiceService.speak(rawText);
    } catch {
      // Fallback handled in voice service
    } finally {
      setIsReadingPage(false);
    }
  };

  const hasCustom = prefs.fontScale !== 100 || prefs.highContrast || prefs.reduceMotion;

  return (
    <div className="fixed bottom-4 left-4 z-40 print:hidden">
      {open ? (
        <div
          role="dialog"
          aria-label="Thanh Trợ năng cho Người cao tuổi và Người khiếm thị"
          className="w-72 sm:w-80 rounded-2xl border border-amber-300 bg-white shadow-2xl p-4 space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-700 text-white">
                <Accessibility className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-slate-900">Trợ năng Đọc dễ (WCAG)</p>
                <p className="text-[10px] text-slate-500">Hỗ trợ Người cao tuổi &amp; Cựu chiến binh</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Đóng thanh trợ năng"
              className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Cỡ chữ 3 mức */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-extrabold text-slate-700 flex items-center gap-1.5">
              <Type className="h-3.5 w-3.5 text-blue-700" /> Cỡ chữ hiển thị
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {([100, 115, 130] as const).map((scale) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() => setPrefs((p) => ({ ...p, fontScale: scale }))}
                  className={`rounded-xl py-1.5 text-xs font-extrabold cursor-pointer transition-colors ${
                    prefs.fontScale === scale
                      ? 'bg-rose-700 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-blue-50'
                  }`}
                >
                  {scale === 100 ? 'Chuẩn' : scale === 115 ? 'Lớn +' : 'Rất lớn ++'}
                </button>
              ))}
            </div>
          </div>

          {/* Tương phản cao & Giảm chuyển động */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setPrefs((p) => ({ ...p, highContrast: !p.highContrast }))}
              className={`w-full flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold cursor-pointer ${
                prefs.highContrast
                  ? 'border-slate-900 bg-slate-900 text-amber-300'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Contrast className="h-4 w-4" /> Chế độ Tương phản cao
              </span>
              <span className="text-[10.5px] font-black">{prefs.highContrast ? 'ĐANG BẬT' : 'Tắt'}</span>
            </button>

            <button
              type="button"
              onClick={() => setPrefs((p) => ({ ...p, reduceMotion: !p.reduceMotion }))}
              className={`w-full flex items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold cursor-pointer ${
                prefs.reduceMotion
                  ? 'border-blue-600 bg-blue-50 text-blue-900'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-4 w-4" /> Giảm hiệu ứng chuyển động
              </span>
              <span className="text-[10.5px] font-black">{prefs.reduceMotion ? 'ĐANG BẬT' : 'Tắt'}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleReadPage}
              className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-extrabold cursor-pointer ${
                isReadingPage
                  ? 'bg-rose-700 text-white'
                  : 'border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {isReadingPage ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                {isReadingPage ? 'Dừng đọc trang hiện tại' : 'Đọc nhanh trang bằng giọng nói'}
              </span>
              <Eye className="h-3.5 w-3.5" />
            </button>
          </div>

          {hasCustom && (
            <button
              type="button"
              onClick={() => setPrefs(DEFAULT_PREFS)}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 py-1.5 text-[11px] font-bold text-slate-600 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Khôi phục mặc định
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Mở công cụ Trợ năng cỡ chữ lớn và đọc giọng nói"
          title="Trợ năng: Phóng to chữ · Tương phản cao · Đọc giọng nói"
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-extrabold shadow-lg transition-all cursor-pointer ${
            hasCustom
              ? 'border-amber-400 bg-slate-900 text-amber-300'
              : 'border-blue-200 bg-white/95 text-blue-900 hover:bg-blue-50'
          }`}
        >
          <Accessibility className="h-4 w-4" />
          <span className="hidden sm:inline">Trợ năng</span>
          {prefs.fontScale > 100 && <span className="rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] text-white">{prefs.fontScale}%</span>}
        </button>
      )}
    </div>
  );
};
