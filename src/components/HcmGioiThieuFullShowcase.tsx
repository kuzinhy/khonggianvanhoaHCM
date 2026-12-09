import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Box,
  Compass,
  Database,
  ExternalLink,
  FileCheck2,
  Globe,
  Image as ImageIcon,
  Landmark,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import type { SpaceTab } from './ProfessionalNavbar';

interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  caption: string;
  source: string;
}

const INTRO_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-01',
    title: 'Nhà Truyền Thống Phường Thủ Dầu Một',
    category: 'Di sản Đất Thủ',
    imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    caption: 'Không gian lưu giữ hàng nghìn tư liệu, hiện vật truyền thống cách mạng và Không gian Văn hóa Hồ Chí Minh trung tâm của Đảng bộ, Nhân dân Thủ Dầu Một.',
    source: 'Tư liệu Đảng bộ Phường Thủ Dầu Một, TP. Hồ Chí Minh',
  },
  {
    id: 'g-02',
    title: 'Đình Thần & Nhà Việc Phú Cường Xưa',
    category: 'Kiến trúc Cổ',
    imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
    caption: 'Dấu ấn văn hóa cộng đồng hàng trăm năm tuổi tại vùng đất Thủ Dầu Một — gắn kết giáo dục truyền thống yêu nước với đời sống khu phố.',
    source: 'Hồ sơ Di sản Văn hóa Thủ Dầu Một',
  },
  {
    id: 'g-03',
    title: 'Bến Nhà Rồng — Nơi Bác Ra Đi Tìm Đường Cứu Nước (05/6/1911)',
    category: 'Hành trình 1911',
    imageUrl: '/assets/hcm-space/nha-rong.jpg',
    caption: 'Ngày 05/6/1911, người thanh niên Nguyễn Tất Thành mang tên Văn Ba rời Bến cảng Nhà Rồng trên tàu Amiral Latouche-Tréville mở đầu hành trình 30 năm cứu nước.',
    source: 'Bảo tàng Hồ Chí Minh — Chi nhánh TP. Hồ Chí Minh',
  },
  {
    id: 'g-04',
    title: 'Hang Pác Bó & Suối Lê-nin (Cao Bằng, 1941)',
    category: 'Về nguồn 1941',
    imageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
    caption: 'Nơi Chủ tịch Hồ Chí Minh trở về Tổ quốc ngày 28/01/1941 sau 30 năm bôn ba, trực tiếp lãnh đạo Cách mạng Tháng Tám thành công.',
    source: 'Khu Di tích Quốc gia đặc biệt Pác Bó',
  },
  {
    id: 'g-05',
    title: 'Chủ tịch Hồ Chí Minh tại Chiến khu Việt Bắc',
    category: 'Kháng chiến',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    caption: '9 năm kháng chiến trường kỳ gian khổ với tinh thần “Dĩ bất biến, ứng vạn biến”, làm nên chiến thắng Điện Biên Phủ lừng lẫy năm châu.',
    source: 'Tư liệu Bảo tàng Hồ Chí Minh (baotanghochiminh.vn)',
  },
  {
    id: 'g-06',
    title: 'Nếp sống giản dị tại Nhà sàn Phủ Chủ tịch',
    category: 'Phong cách Bác',
    imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
    caption: 'Ngôi nhà sàn mộc mạc là biểu tượng trường tồn của phong cách sống Cần, Kiệm, Liêm, Chính, Chí công vô tư của Chủ tịch Hồ Chí Minh.',
    source: 'Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch',
  },
  {
    id: 'g-07',
    title: 'Bác Hồ thăm gia đình người lao động nghèo đêm Giao thừa',
    category: 'Gần dân – Trọng dân',
    imageUrl: '/assets/hcm-space/bac-tham-gia-dinh-ngheo-dem-giao-thua.jpg',
    caption: 'Tình thương yêu bao la của Bác dành cho người lao động nghèo — nguồn cảm hứng cho các mô hình Bếp cơm 0 đồng và Bản đồ Nhân ái tại Phường Thủ Dầu Một.',
    source: 'Hồ Chí Minh Toàn tập & Tư liệu ảnh Quốc gia',
  },
  {
    id: 'g-08',
    title: 'Đường Sách & Không gian Văn hóa Đọc Đất Thủ',
    category: 'Văn hóa Đọc',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
    caption: 'Lan tỏa tinh thần tự học suốt đời của Chủ tịch Hồ Chí Minh đến thanh thiếu nhi, học sinh và cộng đồng dân cư trên địa bàn Phường.',
    source: 'Không gian Văn hóa Đọc Phường Thủ Dầu Một',
  },
];

const HISTORICAL_5_CHAPTERS = [
  {
    period: '1890 – 1911',
    title: 'Nuôi Ý Chí Yêu Nước',
    desc: 'Làng Sen – Huế – Trường Dục Thanh – Bến Nhà Rồng (05/6/1911).',
    img: '/assets/hcm-space/relic_lang_sen.jpg',
  },
  {
    period: '1911 – 1920',
    title: 'Vượt Trùng Dương Tìm Ánh Sáng',
    desc: 'Bôn ba 5 châu, Bản Yêu sách 1919, Đại hội Tours (12/1920).',
    img: '/assets/hcm-space/tieusu3-1920.png',
  },
  {
    period: '1920 – 1945',
    title: 'Lập Đảng & Khai Sinh Nước',
    desc: 'Đường Kách mệnh, Lập Đảng 03/02/1930, Pác Bó 1941, Tuyên ngôn 02/9/1945.',
    img: '/assets/hcm-space/relic_hang_pac_bo.jpg',
  },
  {
    period: '1945 – 1954',
    title: 'Kháng Chiến Kiến Quốc',
    desc: 'Chiến khu Việt Bắc, 9 năm kháng chiến & Điện Biên Phủ 1954.',
    img: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
  },
  {
    period: '1954 – 1969',
    title: 'Miền Nam Trong Trái Tim & Di Chúc',
    desc: 'Nhà sàn Phủ Chủ tịch, Di chúc thiêng liêng 1969 & di sản muôn đời.',
    img: '/assets/hcm-space/relic_nha_san.jpg',
  },
];

const OFFICIAL_DIRECTIVES = [
  {
    code: 'Chỉ thị 07-CT/TW',
    date: '13/7/2026',
    issuer: 'Bộ Chính trị',
    summary: 'Chuyển mạnh từ “học tập” sang “thực hành thường xuyên, thực chất”, chính thức bổ sung yếu tố Phương pháp Hồ Chí Minh và lấy sự hài lòng của Nhân dân làm thước đo.',
  },
  {
    code: 'Chỉ thị 21-CT/TU',
    date: '22/8/2026',
    issuer: 'Ban Thường vụ Thành ủy TP.HCM',
    summary: 'Chuẩn hóa 6 nhóm tiêu chuẩn chất lượng Không gian Văn hóa Hồ Chí Minh (vật thể, phi vật thể, không gian mạng) theo triết lý “Thấm sâu: Tri → Tình → Hành”.',
  },
  {
    code: 'Kế hoạch 138-KH/TU',
    date: '06/10/2026',
    issuer: 'Thành ủy TP. Hồ Chí Minh',
    summary: 'Cụ thể hóa chương trình hành động theo phương châm “6 Rõ” (Rõ người, Rõ việc, Rõ thời gian, Rõ trách nhiệm, Rõ sản phẩm, Rõ thẩm quyền).',
  },
  {
    code: 'Quy định 144-QĐ/TW',
    date: '09/5/2024',
    issuer: 'Bộ Chính trị',
    summary: '5 Chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới gắn với trách nhiệm nêu gương và tự soi – tự sửa.',
  },
];

export interface HcmGioiThieuFullShowcaseProps {
  onNavigate: (tab: SpaceTab) => void;
  onOpenAiModelAdvisor?: () => void;
}

export const HcmGioiThieuFullShowcase: React.FC<HcmGioiThieuFullShowcaseProps> = ({
  onNavigate,
  onOpenAiModelAdvisor,
}) => {
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <div className="hcm-home-shell space-y-10 my-10">
      {/* 1. HỒ SƠ TOÀN CẢNH KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH PHƯỜNG THỦ DẦU MỘT */}
      <section className="rounded-3xl border-2 border-amber-300/90 bg-gradient-to-br from-[#FFFDF7] via-white to-rose-50/50 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-900 text-amber-200 text-[11px] font-black uppercase tracking-wider">
              <Landmark className="w-3.5 h-3.5" />
              <span>Giới Thiệu Toàn Cảnh · Không Gian Văn Hóa Hồ Chí Minh</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-black text-rose-950 leading-tight">
              Phường Thủ Dầu Một, TP. Hồ Chí Minh — Di Sản Sống Trong Lòng Cộng Đồng
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              Được xây dựng trên nền tảng vùng đất giàu truyền thống yêu nước <strong>Đất Thủ – Bình Dương</strong> (nay là{' '}
              <strong>Phường Thủ Dầu Một, Thành phố Hồ Chí Minh</strong> sau dấu mốc lịch sử 01/7/2025) — nơi lưu giữ dấu ấn thiêng liêng của{' '}
              <strong>Cụ Phó bảng Nguyễn Sinh Sắc</strong> (thân sinh Chủ tịch Hồ Chí Minh) tại <strong>Tổ đình Chùa Hội Khánh (1923–1926)</strong>. Cổng Không gian Văn hóa Hồ Chí Minh kết nối đồng bộ <strong>3 trụ cột</strong>: <em>Không gian Vật thể</em> (18 địa chỉ đỏ &amp; thiết chế), <em>Không gian Phi vật thể</em> (mô hình học &amp; làm theo Bác) và <em>Không gian Mạng 3D &amp; AI</em>.
            </p>
          </div>
          <div className="shrink-0 w-full lg:w-72 rounded-2xl overflow-hidden border-2 border-amber-300 shadow-md bg-white">
            <img
              src="/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg"
              alt="Nhà Truyền Thống Phường Thủ Dầu Một"
              className="w-full h-44 object-cover"
            />
            <div className="p-3 bg-gradient-to-r from-rose-950 to-rose-900 text-amber-100 text-[11px] font-semibold">
              🏛️ Nhà Truyền Thống &amp; KGVH Hồ Chí Minh trung tâm Phường Thủ Dầu Một
            </div>
          </div>
        </div>

        {/* 6 Con số biết nói (KPI Strip) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { num: '05 Phòng', label: 'Bảo tàng 3D WebGL (35 điểm)', color: 'text-rose-900 bg-rose-50 border-rose-200' },
            { num: '18 Điểm', label: 'Hộ chiếu Địa chỉ Đỏ GPS/QR', color: 'text-amber-900 bg-amber-50 border-amber-200' },
            { num: '28 Mô hình', label: 'Bộ não AI Liên đơn vị TP.HCM', color: 'text-indigo-900 bg-indigo-50 border-indigo-200' },
            { num: '19 Hiện vật', label: 'Kể chuyện chuẩn BTHCM', color: 'text-emerald-900 bg-emerald-50 border-emerald-200' },
            { num: '22 Di tích', label: 'Mạng lưới VR 360° Quốc gia', color: 'text-sky-900 bg-sky-50 border-sky-200' },
            { num: '100+ Câu', label: 'Hội thi & Tư liệu Toàn tập', color: 'text-rose-900 bg-amber-50 border-amber-300' },
          ].map((kpi) => (
            <div key={kpi.label} className={`rounded-2xl border p-3.5 text-center space-y-0.5 ${kpi.color}`}>
              <div className="font-serif text-xl sm:text-2xl font-black">{kpi.num}</div>
              <div className="text-[11px] font-bold leading-snug opacity-90">{kpi.label}</div>
            </div>
          ))}
        </div>

        {/* 3 Trụ cột xây dựng KGVH Hồ Chí Minh */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white border border-amber-200 p-4 space-y-2 shadow-2xs">
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-rose-900 uppercase">
              <MapPin className="w-4 h-4 text-rose-700" />
              <span>Trụ cột 1 · Không gian Vật thể</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Kết nối 18 di tích, địa chỉ đỏ, Nhà Truyền Thống, Chùa Hội Khánh, Nhà Tù Phú Lợi, Chi bộ Lò Chén, Đường Sách, 15 điểm KGVH tại khu phố, trường học, cơ sở tôn giáo và cơ quan hành chính.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-amber-200 p-4 space-y-2 shadow-2xs">
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-amber-900 uppercase">
              <Users className="w-4 h-4 text-amber-700" />
              <span>Trụ cột 2 · Không gian Phi vật thể</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Chuyển hóa tư tưởng, đạo đức, phong cách Bác thành nếp sống hằng ngày qua chuẩn mực “4 Xin – 4 Luôn”, “60 phút vì cộng đồng”, “Bếp cơm nghĩa tình 0 đồng”, “Cà phê sáng với Nhân dân” và “Mẹ đỡ đầu”.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-amber-200 p-4 space-y-2 shadow-2xs">
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-indigo-900 uppercase">
              <Sparkles className="w-4 h-4 text-indigo-700" />
              <span>Trụ cột 3 · Không gian Mạng 3D &amp; AI</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Số hóa Bảo tàng 3D WebGL 5 phòng đi bộ 360°, Hộ chiếu Địa chỉ Đỏ Check-in GPS/QR, Trợ lý Gemini AI gợi ý mô hình, soạn đề cương Chi bộ và Giọng đọc AI truyền cảm 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* 2. DÒNG CHẢY 5 GIAI ĐOẠN LỊCH SỬ CUỘC ĐỜI CHỦ TỊCH HỒ CHÍ MINH */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-amber-800">
              TIẾN TRÌNH LỊCH SỬ · 1890 – 1969
            </p>
            <h2 className="font-serif text-2xl font-black text-rose-950">
              Năm Chặng Đường Vĩ Đại Của Chủ Tịch Hồ Chí Minh
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('EXHIBIT')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-900 text-amber-200 text-xs font-bold hover:brightness-110 cursor-pointer"
          >
            <Box className="w-4 h-4" />
            <span>Bước vào Bảo tàng 3D (5 Phòng) →</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {HISTORICAL_5_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.period}
              type="button"
              onClick={() => onNavigate('BIO')}
              className="group text-left rounded-2xl overflow-hidden border border-amber-200 bg-white hover:border-rose-400 hover:shadow-md transition flex flex-col cursor-pointer"
            >
              <div className="relative h-36 w-full overflow-hidden bg-slate-100">
                <img
                  src={ch.img}
                  alt={ch.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-rose-950/90 text-amber-200 text-[10px] font-black">
                  Chặng {idx + 1} · {ch.period}
                </span>
              </div>
              <div className="p-3.5 space-y-1 flex-1">
                <h3 className="font-serif text-sm font-black text-rose-950 group-hover:text-rose-700 leading-snug">
                  {ch.title}
                </h3>
                <p className="text-[11.5px] text-slate-600 leading-relaxed">{ch.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. BỘ SƯU TẬP ẢNH TƯ LIỆU & DI SẢN ĐẤT THỦ (CÓ LIGHTBOX PHÓNG TO) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-amber-800 flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>THƯ VIỆN HÌNH ẢNH CHÍNH THỐNG</span>
            </p>
            <h2 className="font-serif text-2xl font-black text-rose-950">
              Hình Ảnh Di Sản Hồ Chí Minh &amp; Dấu Ấn Phường Thủ Dầu Một
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-500">Bấm vào từng bức ảnh để phóng to &amp; xem chú thích nguồn</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INTRO_GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              className="group text-left rounded-2xl overflow-hidden border border-slate-200 bg-white hover:border-amber-400 hover:shadow-md transition flex flex-col cursor-pointer"
            >
              <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/65 text-amber-200 text-[10px] font-bold">
                  {photo.category}
                </span>
                <span className="absolute bottom-2 right-2 p-1.5 rounded-full bg-white/90 text-rose-900 opacity-0 group-hover:opacity-100 transition shadow">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="p-3.5 space-y-1">
                <h3 className="font-serif text-xs sm:text-[13px] font-black text-slate-900 line-clamp-2 leading-snug">
                  {photo.title}
                </h3>
                <p className="text-[11px] text-slate-600 line-clamp-2">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. HỆ SINH THÁI 6 TIỆN ÍCH THÔNG MINH (1-CLICK LAUNCHPAD) */}
      <section className="rounded-3xl bg-gradient-to-br from-rose-950 via-[#7F1D1D] to-[#92400E] text-white p-6 sm:p-8 shadow-lg space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-amber-300">
              CHUYỂN ĐỔI SỐ KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH
            </p>
            <h2 className="font-serif text-2xl font-black text-white">
              Hệ Sinh Thái Trải Nghiệm Số &amp; Trí Tuệ Nhân Tạo (AI)
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/50 text-amber-200 text-xs font-bold">
            Hoạt động 24/7 trên Máy tính · Điện thoại · Kiosk
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {[
            {
              icon: Box,
              title: 'Bảo tàng 3D WebGL (05 Phòng)',
              desc: 'Đi bộ 360° qua 5 giai đoạn lịch sử, 35 khung tranh & tủ kính hiện vật BTHCM kèm AI thuyết minh.',
              action: () => onNavigate('EXHIBIT'),
            },
            {
              icon: Compass,
              title: 'Hộ chiếu Địa chỉ Đỏ (18 Điểm)',
              desc: 'Đăng nhập, check-in GPS/QR tại 18 di tích Đất Thủ, đánh giá sao, trả lời 3 câu hỏi & nhận Chứng nhận.',
              action: () => window.dispatchEvent(new CustomEvent('hcm:open-red-passport')),
            },
            {
              icon: Database,
              title: 'Bộ não AI 28 Mô hình Liên đơn vị',
              desc: 'Gemini AI tham chiếu 28 mô hình tiêu biểu TP.HCM để thiết kế khung 6 Rõ cho Chi bộ, Khu phố, Trường học.',
              action: () => (onOpenAiModelAdvisor ? onOpenAiModelAdvisor() : onNavigate('PRACTICE_07')),
            },
            {
              icon: BookOpen,
              title: 'Bách khoa Toàn thư & Hỏi – Đáp AI',
              desc: 'Đồ thị tri thức 12 chương, 25 nhân vật, 28 bút danh & tra cứu Hồ Chí Minh Toàn tập có trích dẫn gốc.',
              action: () => onNavigate('MASTER_COMPENDIUM'),
            },
            {
              icon: Award,
              title: 'Hội thi Trực tuyến & Sinh hoạt Chi bộ',
              desc: '100 câu hỏi chia 3 bảng (A/B/C) + AI soạn Đề cương sinh hoạt Chi bộ xuất file Word .doc / In A4.',
              action: () => onNavigate('CONTEST'),
            },
            {
              icon: Globe,
              title: 'Mạng lưới 22 Di tích Quốc gia VR 360°',
              desc: 'Kết nối trực tiếp hochiminh.vn & baotanghochiminh.vn từ Thủ Dầu Một đến Làng Sen, Pác Bó, Bến Nhà Rồng.',
              action: () => onNavigate('TDM_HOUSE'),
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={card.action}
                className="text-left rounded-2xl bg-white/10 hover:bg-white/18 border border-amber-300/30 p-4 space-y-2 transition cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-200">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-bold text-amber-200 group-hover:translate-x-1 transition-transform">
                    Mở ngay →
                  </span>
                </div>
                <h3 className="font-serif text-base font-black text-white">{card.title}</h3>
                <p className="text-xs text-amber-100/85 leading-relaxed">{card.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. CĂN CỨ VĂN KIỆN CHỈ ĐẠO & NGUỒN TƯ LIỆU CHÍNH THỐNG CẤP A */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-rose-800 flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4" />
              <span>CƠ SỞ CHÍNH TRỊ · PHÁP LÝ · NGUỒN KIỂM CHỨNG</span>
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-black text-rose-950">
              Hệ Thống Văn Kiện Chỉ Đạo &amp; Nguồn Tư Liệu Chính Thống
            </h2>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            100% Tư liệu chuẩn nguồn Cấp A
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {OFFICIAL_DIRECTIVES.map((doc) => (
            <div key={doc.code} className="rounded-2xl bg-amber-50/50 border border-amber-200/80 p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-1 text-[11px] font-black text-rose-900">
                <span>{doc.code}</span>
                <span className="text-amber-800 font-semibold">{doc.date}</span>
              </div>
              <div className="text-[11px] font-bold text-slate-500">{doc.issuer}</div>
              <p className="text-xs text-slate-700 leading-relaxed">{doc.summary}</p>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span className="font-bold text-slate-800">Liên kết kiểm chứng chính thống:</span>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Bảo tàng Hồ Chí Minh (baotanghochiminh.vn)', url: 'https://baotanghochiminh.vn/' },
              { label: 'Cổng Hồ Chí Minh — Báo Nhân Dân (hochiminh.vn)', url: 'https://hochiminh.vn/' },
              { label: 'Trang tin Đảng bộ TP.HCM (hcmcpv.org.vn)', url: 'https://www.hcmcpv.org.vn/' },
            ].map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 hover:bg-rose-50 hover:text-rose-900 font-semibold transition"
              >
                <span>{src.label}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-[140] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="bg-white max-w-3xl w-full rounded-3xl overflow-hidden border-2 border-amber-300 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-slate-950">
              <img
                src={lightboxPhoto.imageUrl}
                alt={lightboxPhoto.title}
                className="w-full max-h-[62vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-2">
              <span className="text-[10.5px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900">
                {lightboxPhoto.category}
              </span>
              <h3 className="font-serif text-xl font-black text-rose-950">{lightboxPhoto.title}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{lightboxPhoto.caption}</p>
              <div className="text-xs text-slate-500 font-semibold pt-1 border-t border-slate-100">
                Nguồn tư liệu: {lightboxPhoto.source}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
