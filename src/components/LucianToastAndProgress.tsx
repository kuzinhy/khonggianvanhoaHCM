import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

export type LucianToastTone = 'success' | 'info' | 'warning';

interface ToastItem {
  id: string;
  message: string;
  tone: LucianToastTone;
  durationMs: number;
}

const TOAST_EVENT_NAME = 'hcm:lucian-toast';

/** Dispatch a refined non-blocking toast notification from anywhere in the app */
export function emitLucianToast(
  message: string,
  tone: LucianToastTone = 'success',
  durationMs = 3400
): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT_NAME, {
      detail: { message, tone, durationMs },
    })
  );
}

/** Global Toast Notification Stack (replaces intrusive browser alert() dialogs) */
export const LucianToastHost: React.FC = () => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent).detail || {};
      const message = String(detail.message || '').trim();
      if (!message) return;
      const tone: LucianToastTone = detail.tone || 'success';
      const durationMs = Number(detail.durationMs) || 3400;
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

      setToasts((prev) => [...prev.slice(-2), { id, message, tone, durationMs }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, durationMs + 150);
    };

    window.addEventListener(TOAST_EVENT_NAME, handler);
    return () => window.removeEventListener(TOAST_EVENT_NAME, handler);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 right-4 z-[96] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none print:hidden"
      role="status"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const toneClasses =
          t.tone === 'warning'
            ? 'bg-amber-50/95 border-amber-300 text-amber-950'
            : t.tone === 'info'
              ? 'bg-white/95 border-slate-300 text-slate-900'
              : 'bg-white/95 border-emerald-300 text-slate-900';
        const barColor =
          t.tone === 'warning'
            ? 'bg-amber-500'
            : t.tone === 'info'
              ? 'bg-[#751D2C]'
              : 'bg-emerald-600';

        return (
          <div
            key={t.id}
            className={`lucian-toast-card pointer-events-auto relative overflow-hidden rounded-2xl border shadow-lg backdrop-blur-md px-3.5 py-3 flex items-start gap-2.5 ${toneClasses}`}
          >
            {t.tone === 'warning' ? (
              <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            ) : t.tone === 'info' ? (
              <Info className="h-4 w-4 text-[#751D2C] shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            )}
            <p className="text-xs font-semibold leading-snug flex-1">{t.message}</p>
            <button
              type="button"
              onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
              aria-label="Đóng thông báo"
              className="text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
            <span
              className={`lucian-toast-bar absolute bottom-0 left-0 right-0 h-0.5 ${barColor}`}
              style={{ ['--toast-ms' as any]: `${t.durationMs}ms` }}
            />
          </div>
        );
      })}
    </div>
  );
};

/** GPU-accelerated Hairline Reading Progress Bar for long reading pages */
export const LucianReadingProgressBar: React.FC<{ active?: boolean }> = ({ active = true }) => {
  const fillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!active) return;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = fillRef.current;
      if (!el) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 120 ? Math.max(0, Math.min(1, scrollTop / docHeight)) : 0;
      el.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="hcm-reading-progress print:hidden" aria-hidden="true">
      <div ref={fillRef} className="hcm-reading-progress__fill" />
    </div>
  );
};

/** Smooth IntersectionObserver Count-Up for heritage KPI numbers */
export const LucianCountUp: React.FC<{ value: number; suffix?: string; durationMs?: number }> = ({
  value,
  suffix = '',
  durationMs = 900,
}) => {
  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLSpanElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || animatedRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || animatedRef.current) return;
        animatedRef.current = true;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(value * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, durationMs]);

  return (
    <span ref={ref}>
      {display.toLocaleString('vi-VN')}
      {suffix}
    </span>
  );
};
