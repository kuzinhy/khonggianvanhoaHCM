import React from 'react';
import { Maximize2, Sparkles, X } from 'lucide-react';

interface HcmVirtualRealityModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'HOUSE_3D' | 'HCM_VR' | 'MINIMAP_3D';
  onNavigateToTab?: (tabKey: string) => void;
}

export const HcmVirtualRealityModal: React.FC<HcmVirtualRealityModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-2 sm:p-4 select-none animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vr-modal-title"
    >
      <div className="relative w-full h-[95vh] max-w-7xl rounded-3xl bg-slate-950 border-2 border-amber-500/60 shadow-2xl flex flex-col overflow-hidden">
        {/* Header điều hướng không gian */}
        <div className="px-4 py-3 bg-gradient-to-r from-stone-950 via-rose-950/80 to-stone-950 border-b border-amber-500/30 flex flex-wrap items-center justify-between gap-3 text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-700 to-amber-600 flex items-center justify-center text-white shadow-lg ring-2 ring-amber-400/30">
              <Sparkles className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-amber-300 font-bold uppercase tracking-widest block">
                KHÔNG GIAN TRƯNG BÀY THỰC TẾ ẢO 3D
              </span>
              <h2 id="vr-modal-title" className="font-serif text-sm sm:text-base font-black" style={{ color: '#fef3c7' }}>
                Nhà Truyền Thống Thủ Dầu Một · Kiến Trúc Di Tích 3D
              </h2>
            </div>
          </div>

          {/* Nút hành động */}
          <div className="flex items-center gap-2">
            <a
              href="/nha-truyen-thong-3d/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-amber-600/90 hover:bg-amber-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
              title="Mở sang tab mới toàn màn hình"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Toàn Màn Hình</span>
            </a>

            {/* Nút đóng */}
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-rose-700/80 border border-white/20 text-slate-300 hover:text-white transition-all cursor-pointer"
              title="Đóng cửa sổ thực tế ảo (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Nội dung trải nghiệm 3D */}
        <div className="flex-1 relative w-full h-full overflow-hidden bg-black">
          <div className="w-full h-full relative">
            <iframe
              src="/nha-truyen-thong-3d/index.html"
              title="Mô hình 3D Nhà truyền thống Thủ Dầu Một"
              className="w-full h-full border-0"
              allow="fullscreen"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
