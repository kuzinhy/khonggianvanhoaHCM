import React from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class HcmErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Đã xảy ra sự cố tạm thời khi tải phân hệ.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('[HcmErrorBoundary]', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F0] flex items-center justify-center p-4">
          <div className="max-w-lg w-full rounded-3xl border-2 border-[#E5D3B2] bg-white p-6 sm:p-8 shadow-xl text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-[#751D2C] flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h1 className="font-serif text-xl font-black text-[#5B1522]">
              Không thể tải phân hệ lúc này
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Có thể do mạng vừa gián đoạn hoặc hệ thống vừa cập nhật phiên bản mới. Cô bác và đồng chí vui lòng bấm nút bên dưới để tải lại trang.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#751D2C] hover:bg-[#5B1522] px-4 py-2.5 text-xs font-bold text-amber-200 cursor-pointer shadow-xs"
              >
                <RefreshCw className="w-4 h-4" /> Tải lại trang
              </button>
              <button
                type="button"
                onClick={() => {
                  window.location.href = '/';
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 cursor-pointer"
              >
                <Home className="w-4 h-4" /> Về Trang chủ
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
