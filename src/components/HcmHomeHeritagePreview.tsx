import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, RotateCw } from 'lucide-react';

export const HcmHomeHeritagePreview: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) { setMounted(true); return; }
    const preload = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        setMounted(true);
        preload.disconnect();
      }
    }, { rootMargin: '200px' });
    preload.observe(element);
    return () => preload.disconnect();
  }, []);

  return (
    <div
      className="hcm-home-live-model relative w-full h-full min-h-[460px] sm:min-h-[500px] rounded-3xl overflow-hidden border border-amber-500/20 shadow-xl"
      ref={ref}
      aria-label="Trải nghiệm mô hình 3D Nhà truyền thống"
    >
      {mounted && (
        <iframe
          src="/nha-truyen-thong-3d/index.html?embed=1"
          title="Mô hình 3D Nhà truyền thống Thủ Dầu Một"
          className="w-full h-full border-0 absolute inset-0 bg-transparent"
          allow="fullscreen"
          loading="lazy"
          onLoad={() => setLoaded(true)}
        />
      )}
      {!loaded && (
        <div
          className="hcm-home-model-loading absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-700 bg-white/60 backdrop-blur-xs z-10"
          role="status"
        >
          <RotateCw className="w-6 h-6 text-amber-700 animate-spin" />
          <span className="text-xs font-semibold text-amber-900">Đang khởi tạo không gian 3D chi tiết…</span>
        </div>
      )}

      <button
        type="button"
        onClick={onOpen}
        className="absolute top-3 right-3 p-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-amber-300 hover:text-amber-200 border border-amber-400/50 backdrop-blur-md shadow-xl text-xs font-bold transition-all cursor-pointer z-40 flex items-center gap-1.5"
        title="Mở toàn màn hình trải nghiệm 3D"
      >
        <Maximize2 className="w-3.5 h-3.5" />
        <span>Mở toàn cảnh</span>
      </button>
    </div>
  );
};
