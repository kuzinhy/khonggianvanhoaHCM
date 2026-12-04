import React, { useState } from 'react';
import {
  Landmark,
  ShieldCheck,
  ExternalLink,
  BookOpen,
  Award,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Heart,
  QrCode,
  Lock,
  Activity,
  Users,
  Eye,
  BarChart3,
  Calendar,
  RefreshCw,
} from 'lucide-react';
import { OFFICIAL_ATTRIBUTION_SOURCES } from '../hcmCoreDataset';
import { useApp } from '../AppContext';
import { hcmVisitorService } from '../services/hcmVisitorService';
import { HcmContentCorrectionModal } from './HcmContentCorrectionModal';

interface InstitutionalFooterProps {
  compact?: boolean;
  onSelectTab: (tab: any) => void;
  onOpenShare: () => void;
  onOpenAdminLogin?: () => void;
}

export const InstitutionalFooter: React.FC<InstitutionalFooterProps> = ({
  compact = false,
  onSelectTab,
  onOpenShare,
  onOpenAdminLogin,
}) => {
  const { visitorStats } = useApp();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [correctionOpen, setCorrectionOpen] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await hcmVisitorService.refreshStats();
    setTimeout(() => setIsRefreshing(false), 600);
  };
  if (compact) return (
    <footer className="hcm-compact-footer">
      <div className="hcm-compact-footer-inner">
        <div className="hcm-compact-footer-brand"><img src="/assets/hcm-space/logo-phuong-thu-dau-mot.png" alt="Biểu trưng Phường Thủ Dầu Một" width="44" height="44" /><div><strong>Không gian văn hóa Hồ Chí Minh</strong><p>Phường Thủ Dầu Một</p></div></div>
        <nav aria-label="Liên kết cuối trang"><button onClick={() => onSelectTab('OFFICIAL_PORTALS')}>Nguồn tư liệu</button><button onClick={() => onSelectTab('PHOTO_ARCHIVE')}>Tư liệu hình ảnh</button><button onClick={() => setCorrectionOpen(true)}>Góp ý &amp; Đính chính</button><button onClick={onOpenShare}>Chia sẻ mã QR</button>{onOpenAdminLogin && <button onClick={onOpenAdminLogin}>Đăng nhập quản trị</button>}</nav>
        <div className="hcm-compact-footer-bottom"><p>Gìn giữ di sản · Kết nối thế hệ · Lan tỏa giá trị</p><p>{visitorStats.totalVisits.toLocaleString('vi-VN')} lượt xem · {visitorStats.onlineCount} đang truy cập</p></div>
      </div>
      <HcmContentCorrectionModal isOpen={correctionOpen} onClose={() => setCorrectionOpen(false)} />
    </footer>
  );
  return (
    <footer
      className="w-full bg-[#1A0305] text-slate-300 border-t-2 border-gold-star/60 pt-8 pb-6 mt-10 select-none scroll-reveal"
      style={{
        backgroundImage: `radial-gradient(circle at 50% 0%, rgba(200, 160, 90, 0.08) 0%, transparent 70%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath fill='%23C5A880' fill-opacity='0.035' d='M40 0L48 12h16L52 20l8 12-20-8-20 8 8-12-12-8h16z'/%3E%3C/svg%3E")`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Solemn Motto & Lotus Badge */}
        <div className="text-center pb-6 border-b border-white/10 space-y-2">
          <div className="flex items-center justify-center gap-2">
            <span className="w-12 h-px bg-gradient-to-r from-transparent to-amber-400/60" />
            <img
              src="/assets/hcm-space/logo-sen-gold-transparent.png"
              alt="Biểu trưng Hoa Sen"
              className="w-7 h-7 object-contain opacity-90"
            />
            <span className="w-12 h-px bg-gradient-to-l from-transparent to-amber-400/60" />
          </div>
          <p className="font-serif italic text-lg sm:text-2xl text-amber-100 font-semibold tracking-wide">
            “Không có gì quý hơn độc lập, tự do”
          </p>
          <p className="text-xs uppercase tracking-widest text-amber-300/80 font-semibold">
            — Chủ tịch Hồ Chí Minh —
          </p>
          <p className="text-[11px] text-slate-400 font-medium">
            Gìn giữ di sản · Lan tỏa giá trị · Học tập và làm theo tấm gương đạo đức Bác Hồ
          </p>
        </div>

        {/* Top Section: Organization Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-5 border-b border-white/10 items-center">
          <div className="md:col-span-8 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-crimson-flag to-crimson-deep p-1 flex items-center justify-center border border-gold-star shadow-gold-glow shrink-0">
              <img
                src="/assets/hcm-space/hoasen.png"
                alt="Hoa sen"
                className="w-full h-full object-contain filter brightness-200"
              />
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] font-black uppercase tracking-widest text-gold-star block">
                HỆ THỐNG TUYÊN GIÁO SỐ VIỆT NAM · BAN CHỈ ĐẠO CƠ SỞ
              </span>
              <h2 className="text-lg sm:text-xl font-black text-white font-serif tracking-tight">
                Không Gian Văn Hóa Hồ Chí Minh Trực Tuyến
              </h2>
              <p className="text-[11px] text-amber-100/75">
                Chuẩn hóa theo Chỉ thị 07-CT/TW (13/7/2026), Kết luận 01-KL/TW, Quy định 144-QĐ/TW &amp; Kế hoạch 157/KH-UBND TP.HCM (24/4/2026)
              </p>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-wrap md:justify-end gap-2">
            <button
              type="button"
              onClick={onOpenShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-star hover:bg-gold-400 text-crimson-950 text-xs font-black transition-all shadow-gold-glow cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Mã QR Chi Bộ &amp; Khu Phố</span>
            </button>
          </div>
        </div>

        {/* Middle Section: 4 Compact Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          {/* Column 1: Giới thiệu & Định hướng */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gold-star uppercase tracking-wider flex items-center gap-1.5">
              <Landmark className="w-3.5 h-3.5 text-gold-star" />
              Tôn chỉ &amp; Mục đích
            </h3>
            <p className="text-slate-400 leading-relaxed text-justify text-[11.5px]">
              Không gian số lưu giữ, trưng bày và lan tỏa giá trị bất diệt của tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh; phục vụ sinh hoạt chi bộ và giáo dục truyền thống.
            </p>
            <div className="pt-1 text-[11px] space-y-0.5 text-amber-200/80">
              <p className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-gold-star shrink-0" />
                Địa bàn: Đảng bộ phường Thủ Dầu Một — TP. Hồ Chí Minh
              </p>
              <p className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                Quy trình biên tập &amp; đối chiếu 4 bước
              </p>
            </div>
          </div>

          {/* Column 2: Liên kết phân hệ chuyên sâu */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gold-star uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-gold-star" />
              Phân Hệ Di Sản
            </h3>
            <ul className="space-y-1">
              {[
                { label: 'Sảnh Trung tâm Tư liệu', tab: 'FOYER' },
                { label: 'Tư liệu Hình ảnh Bác Hồ (145 ảnh)', tab: 'PHOTO_ARCHIVE' },
                { label: '63 Mốc Biên niên sử (08 Thời kỳ)', tab: 'TIMELINE' },
                { label: 'Tủ sách 15 Tập Toàn tập', tab: 'BOOKS' },
                { label: 'Sách Lật Trang 3D (Bảo vật)', tab: 'FLIPBOOK_READER' },
                { label: 'Bản đồ Không gian Vật thể Phường', tab: 'LOCAL_SPACES_MAP' },
                { label: 'Đa ngôn ngữ Việt–Anh–Hoa & Tôn giáo', tab: 'MULTILINGUAL_UNITY' },
                { label: '20 Tọa độ Bôn ba Cứu nước', tab: 'FOOTPRINTS' },
                { label: 'Bảo tàng Không gian 3D', tab: 'EXHIBIT' },
                { label: 'Âm thanh & Phim Tài liệu', tab: 'MEDIA' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTab(item.tab);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex items-center gap-1 text-slate-300 hover:text-gold-star transition-colors cursor-pointer text-[11.5px]"
                  >
                    <ChevronRight className="w-3 h-3 text-crimson-500" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Học tập & Mô hình cơ sở */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gold-star uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-gold-star" />
              Thực Tiễn Cơ Sở
            </h3>
            <ul className="space-y-1">
              {[
                { label: 'Thực hành Chỉ thị 07 (6 Rõ · 4 Xin 4 Luôn)', tab: 'PRACTICE_07' },
                { label: 'Bộ 52 Tiêu chí TP.HCM · Trạm QR · Dashboard', tab: 'EVALUATION' },
                { label: 'Bản cam kết Tu dưỡng & Tự soi QĐ 144', tab: 'EVALUATION' },
                { label: 'Mô hình Dân vận khéo & KGVH TP.HCM', tab: 'MODELS' },
                { label: 'Hội thi Trực tuyến Lời Bác Dạy', tab: 'CONTEST' },
                { label: 'Tra cứu Hồ sơ Tư liệu Số', tab: 'EXPLORER' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTab(item.tab);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex items-center gap-1 text-slate-300 hover:text-gold-star transition-colors cursor-pointer text-[11.5px]"
                  >
                    <ChevronRight className="w-3 h-3 text-crimson-500" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Nguồn tư liệu Cấp A & Cổng thông tin (Gọn gàng 1 dòng) */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gold-star uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-star" />
              Nguồn Trích Dẫn Chính Thống
            </h3>
            <div className="space-y-1">
              {OFFICIAL_ATTRIBUTION_SOURCES.slice(0, 6).map((src) => (
                <a
                  key={src.label}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-gold-star/30 transition-all group"
                  title={src.label}
                >
                  <span className="font-medium text-slate-300 group-hover:text-gold-star text-[11px] truncate">
                    {src.label}
                  </span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-gold-star shrink-0 ml-1.5" />
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  onSelectTab('OFFICIAL_PORTALS');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full mt-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-200 font-bold text-[11px] text-center transition-colors cursor-pointer"
              >
                Xem toàn bộ {OFFICIAL_ATTRIBUTION_SOURCES.length} nguồn chính thống →
              </button>
            </div>
          </div>
        </div>

        {/* Visitor Statistics Panel: Bộ đếm lượt truy cập tinh gọn, thanh thoát */}
        <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/5 border border-gold-star/20 backdrop-blur-sm shadow-md">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
            {/* Tiêu đề & Trạng thái hoạt động */}
            <div className="flex items-center gap-2.5 w-full lg:w-auto">
              <div className="w-8 h-8 rounded-lg bg-[#2E070B] border border-gold-star/40 flex items-center justify-center text-gold-star shrink-0 shadow-inner">
                <BarChart3 className="w-4 h-4 text-amber-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-amber-300">
                    THỐNG KÊ TRUY CẬP CỔNG THÔNG TIN
                  </span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[9.5px] font-bold">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
                    </span>
                    Trực tiếp
                  </span>
                  <button
                    type="button"
                    onClick={handleRefresh}
                    title="Cập nhật số liệu tức thì"
                    className="p-0.5 rounded-full text-slate-400 hover:text-amber-300 hover:bg-white/10 transition cursor-pointer"
                  >
                    <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin text-amber-300' : ''}`} />
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">
                  Không Gian Văn Hóa Hồ Chí Minh · Đảng bộ phường Thủ Dầu Một — TP.HCM
                </p>
              </div>
            </div>

            {/* 4 Chỉ số truy cập thanh gọn */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full lg:w-auto justify-between sm:justify-end">
              {/* 1. Đang trực tuyến */}
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-black/40 border border-emerald-500/30">
                <div className="w-6 h-6 rounded bg-emerald-950/60 flex items-center justify-center shrink-0">
                  <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xs sm:text-sm font-black text-emerald-300 font-mono">
                    {visitorStats.onlineCount}
                  </span>
                  <span className="text-[10px] text-slate-400">online</span>
                </div>
              </div>

              {/* 2. Hôm nay */}
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/10">
                <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center shrink-0">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xs sm:text-sm font-black text-amber-200 font-mono">
                    {visitorStats.todayVisits.toLocaleString('vi-VN')}
                  </span>
                  <span className="text-[10px] text-slate-400">hôm nay</span>
                </div>
              </div>

              {/* 3. Tháng này */}
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/10">
                <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center shrink-0">
                  <Users className="w-3.5 h-3.5 text-amber-300" />
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-xs sm:text-sm font-black text-amber-200 font-mono">
                    {visitorStats.thisMonthVisits.toLocaleString('vi-VN')}
                  </span>
                  <span className="text-[10px] text-slate-400">tháng này</span>
                </div>
              </div>

              {/* 4. Tổng lượt truy cập */}
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#2B080B] to-[#3D0A0F] border border-gold-star/40">
                <div className="flex items-center gap-1">
                  <Eye className="w-3 h-3 text-gold-star shrink-0" />
                  <span className="text-[10px] text-amber-200/80 font-bold uppercase">Tổng:</span>
                </div>
                <div className="flex items-center gap-0.5 font-mono">
                  {String(visitorStats.totalVisits)
                    .padStart(7, '0')
                    .split('')
                    .map((d, i) => (
                      <span
                        key={i}
                        className="w-3.5 h-5 bg-[#1A0305] text-gold-star border border-gold-star/30 rounded flex items-center justify-center text-[10.5px] font-black"
                      >
                        {d}
                      </span>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Thông tin công khai chuẩn Cổng Thông tin điện tử (Nghị định 42/2022/NĐ-CP) */}
        <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 sm:p-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px] text-slate-400">
          <div className="space-y-0.5">
            <p className="font-bold text-amber-200/90 uppercase text-[10.5px]">Cơ quan chủ quản &amp; Trụ sở</p>
            <p>Đảng ủy – Ủy ban Nhân dân Phường Thủ Dầu Một, TP. Hồ Chí Minh</p>
            <p>Phụ trách nội dung: Ban Tuyên giáo và Dân vận Đảng ủy Phường</p>
          </div>
          <div className="space-y-0.5">
            <p className="font-bold text-amber-200/90 uppercase text-[10.5px]">Chuẩn chính xác tư liệu &amp; Bản quyền</p>
            <p>100% tư liệu đối chiếu Bảo tàng Hồ Chí Minh, Hồ Chí Minh Toàn tập &amp; nguồn chính thống (Chuẩn 5,0/5,0).</p>
            <p>Ghi rõ nguồn “Không gian Văn hóa Hồ Chí Minh — Phường Thủ Dầu Một, TP.HCM” khi trích dẫn.</p>
          </div>
          <div className="space-y-1">
            <p className="font-bold text-amber-200/90 uppercase text-[10.5px]">Tiếp nhận góp ý &amp; Bảo mật dữ liệu</p>
            <p>Tiếp nhận đăng ký Trạm QR doanh nghiệp/khu phố &amp; phản ánh đính chính tư liệu qua Cổng Tuyên giáo Phường.</p>
            <button
              type="button"
              onClick={() => setCorrectionOpen(true)}
              className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 px-2.5 py-1 text-[11px] font-bold text-amber-200 transition cursor-pointer"
            >
              Gửi góp ý / Đính chính tư liệu &amp; Đăng ký Trạm QR →
            </button>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
          <p className="text-center sm:text-left">
            © 2026 Đảng bộ Phường Thủ Dầu Một — TP. Hồ Chí Minh · Không Gian Văn Hóa Hồ Chí Minh Trực Tuyến.
            <br className="sm:hidden" /> Phiên bản chuẩn hóa đưa lên Cổng Thông tin điện tử.
          </p>
          <div className="flex items-center gap-3 text-[10.5px]">
            <span className="text-amber-200/70">Phiên bản 3.0 (Chuẩn Cổng TTĐT · KH 157/KH-UBND &amp; 52 Tiêu chí)</span>
            {onOpenAdminLogin && (
              <button
                type="button"
                onClick={onOpenAdminLogin}
                className="opacity-20 hover:opacity-90 text-slate-400 hover:text-amber-300 transition-opacity p-0.5 cursor-pointer"
                title="Cổng nội bộ"
                aria-label="Cổng quản trị nội bộ"
              >
                <Lock className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>
      <HcmContentCorrectionModal isOpen={correctionOpen} onClose={() => setCorrectionOpen(false)} />
    </footer>
  );
};
