import React, { useEffect, useState } from 'react';
import { Contrast, Eye, RotateCcw, Sparkles, Type, Volume2, VolumeX } from 'lucide-react';
import { hcmVoiceService } from '../services/hcmVoiceService';

export interface A11yPrefs {
  fontScale: 100 | 115 | 130;
  highContrast: boolean;
  reduceMotion: boolean;
}

const STORAGE_KEY = 'hcm_tdm_a11y_prefs_v1';

export const DEFAULT_A11Y_PREFS: A11yPrefs = { fontScale: 100, highContrast: false, reduceMotion: false };

export function loadA11yPrefs(): A11yPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_A11Y_PREFS;
    const parsed = JSON.parse(raw) as Partial<A11yPrefs>;
    return {
      fontScale: parsed.fontScale === 115 || parsed.fontScale === 130 ? parsed.fontScale : 100,
      highContrast: Boolean(parsed.highContrast),
      reduceMotion: Boolean(parsed.reduceMotion),
    };
  } catch {
    return DEFAULT_A11Y_PREFS;
  }
}

/** Áp dụng thiết lập trợ năng lên toàn trang (gọi khi khởi động và mỗi lần thay đổi). */
export function applyA11yPrefs(prefs: A11yPrefs): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.remove('hcm-a11y-font-115', 'hcm-a11y-font-130', 'hcm-a11y-contrast', 'hcm-a11y-reduce-motion');
  if (prefs.fontScale === 115) root.classList.add('hcm-a11y-font-115');
  if (prefs.fontScale === 130) root.classList.add('hcm-a11y-font-130');
  if (prefs.highContrast) root.classList.add('hcm-a11y-contrast');
  if (prefs.reduceMotion) root.classList.add('hcm-a11y-reduce-motion');
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // ignore
  }
}

/**
 * Bảng Trợ năng (WCAG) — nhúng trong menu "Tiện ích thông minh".
 * Phóng to chữ 3 mức · Tương phản cao · Giảm chuyển động · Đọc trang bằng giọng nói.
 */
export const HcmAccessibilityPanel: React.FC = () => {
  const [prefs, setPrefs] = useState<A11yPrefs>(loadA11yPrefs);
  const [isReadingPage, setIsReadingPage] = useState(false);

  useEffect(() => {
    applyA11yPrefs(prefs);
  }, [prefs]);

  useEffect(() => () => hcmVoiceService.stop(), []);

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
    const rawText = (mainEl?.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 1800);
    if (!rawText) return;
    setIsReadingPage(true);
    try {
      await hcmVoiceService.speak(rawText);
    } catch {
      // fallback handled in service
    } finally {
      setIsReadingPage(false);
    }
  };

  const hasCustom = prefs.fontScale !== 100 || prefs.highContrast || prefs.reduceMotion;
  const btn = (active: boolean) =>
    `w-full flex items-center justify-between rounded-xl border px-3 py-2.5 text-sm font-bold cursor-pointer ${
      active ? 'border-slate-900 bg-slate-900 text-amber-300' : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
    }`;

  return (
    <div className="space-y-4" aria-label="Thiết lập trợ năng">
      <p className="text-xs text-slate-600">
        Hỗ trợ người cao tuổi, cựu chiến binh và người khiếm thị. Thiết lập được ghi nhớ trên thiết bị này.
      </p>

      <div className="space-y-2">
        <p className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
          <Type className="h-4 w-4 text-blue-700" /> Cỡ chữ toàn trang
        </p>
        <div className="grid grid-cols-3 gap-2">
          {([100, 115, 130] as const).map((scale) => (
            <button
              key={scale}
              type="button"
              aria-pressed={prefs.fontScale === scale}
              onClick={() => setPrefs((p) => ({ ...p, fontScale: scale }))}
              className={`rounded-xl py-2 text-sm font-extrabold cursor-pointer ${
                prefs.fontScale === scale ? 'bg-rose-700 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-blue-50'
              }`}
            >
              {scale === 100 ? 'Chuẩn' : scale === 115 ? 'Lớn +' : 'Rất lớn ++'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <button type="button" aria-pressed={prefs.highContrast} onClick={() => setPrefs((p) => ({ ...p, highContrast: !p.highContrast }))} className={btn(prefs.highContrast)}>
          <span className="inline-flex items-center gap-2"><Contrast className="h-4 w-4" /> Tương phản cao</span>
          <span className="text-[11px] font-black">{prefs.highContrast ? 'ĐANG BẬT' : 'Tắt'}</span>
        </button>
        <button type="button" aria-pressed={prefs.reduceMotion} onClick={() => setPrefs((p) => ({ ...p, reduceMotion: !p.reduceMotion }))} className={btn(prefs.reduceMotion)}>
          <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4" /> Giảm hiệu ứng chuyển động</span>
          <span className="text-[11px] font-black">{prefs.reduceMotion ? 'ĐANG BẬT' : 'Tắt'}</span>
        </button>
        <button
          type="button"
          onClick={handleToggleReadPage}
          className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-extrabold cursor-pointer ${
            isReadingPage ? 'bg-rose-700 text-white' : 'border border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {isReadingPage ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            {isReadingPage ? 'Dừng đọc trang' : 'Đọc trang hiện tại bằng giọng nói'}
          </span>
          <Eye className="h-4 w-4" />
        </button>
      </div>

      {hasCustom && (
        <button
          type="button"
          onClick={() => setPrefs(DEFAULT_A11Y_PREFS)}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 py-2 text-xs font-bold text-slate-600 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Khôi phục mặc định
        </button>
      )}
    </div>
  );
};
