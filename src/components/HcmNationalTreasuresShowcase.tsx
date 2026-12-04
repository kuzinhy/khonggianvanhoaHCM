import React, { useState } from 'react';
import {
  ShieldCheck,
  Award,
  BookOpen,
  Calendar,
  Sparkles,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  Eye,
  FileText,
} from 'lucide-react';

export interface NationalTreasureItem {
  id: string;
  orderNumber: number;
  title: string;
  year: string;
  recognitionDecision: string;
  historicalContext: string;
  coreValue: string;
  sacredQuote: string;
  readOnlineUrl?: string;
  badge: string;
}

export const NATIONAL_TREASURES_5: NationalTreasureItem[] = [
  {
    id: 'bv-01',
    orderNumber: 1,
    title: 'Tác phẩm "Đường Kách mệnh"',
    year: '1927',
    recognitionDecision: 'Quyết định số 1426/QĐ-TTg ngày 01/10/2012 của Thủ tướng Chính phủ',
    historicalContext: 'Tập hợp các bài giảng của đồng chí Nguyễn Ái Quốc tại các lớp huấn luyện cán bộ của Hội Việt Nam Cách mạng Thanh niên tổ chức tại Quảng Châu (Trung Quốc) từ năm 1925 đến 1927.',
    coreValue: 'Cuốn sách gối đầu giường của các thế hệ cách mạng Việt Nam, đặt nền móng lý luận Mác - Lênin cho sự ra đời của Đảng Cộng sản Việt Nam; nêu bật 23 điều về tư cách người cách mạng.',
    sacredQuote: 'Cách mệnh là việc chung của cả dân chúng chứ không phải việc một hai người... Muốn làm cách mệnh thì trước hết phải có Đảng cách mệnh.',
    readOnlineUrl: 'https://khonggianvanhoahochiminh.thuvientphcm.gov.vn/',
    badge: 'Bảo vật Quốc gia Đợt 1',
  },
  {
    id: 'bv-02',
    orderNumber: 2,
    title: 'Tập thơ "Nhật ký trong tù" (Ngục trung nhật ký)',
    year: '1942 – 1943',
    recognitionDecision: 'Quyết định số 1426/QĐ-TTg ngày 01/10/2012 của Thủ tướng Chính phủ',
    historicalContext: 'Được Chủ tịch Hồ Chí Minh sáng tác bằng chữ Hán trong hơn một năm bị chính quyền Tưởng Giới Thạch giam cầm vô cớ, đày ải qua gần 30 nhà lao thuộc 13 huyện tỉnh Quảng Tây (Trung Quốc).',
    coreValue: 'Tập thơ gồm 133 bài thơ tứ tuyệt và thất ngôn ghi chép cuộc sống lao tù, khắc họa chân dung tinh thần tự do phi thường, tinh thần thép của người cộng sản.',
    sacredQuote: 'Thân thể ở trong lao, / Tinh thần ở ngoài lao; / Muốn nên sự nghiệp lớn, / Tinh thần càng phải cao.',
    readOnlineUrl: '/Flipbook/Nhat%20Ky%20Trong%20Tu.pdf',
    badge: 'Bảo vật Quốc gia Đợt 1',
  },
  {
    id: 'bv-03',
    orderNumber: 3,
    title: 'Bút tích "Lời kêu gọi toàn quốc kháng chiến"',
    year: '19/12/1946',
    recognitionDecision: 'Quyết định số 1426/QĐ-TTg ngày 01/10/2012 của Thủ tướng Chính phủ',
    historicalContext: 'Được Chủ tịch Hồ Chí Minh khởi thảo tại làng Vạn Phúc, Hà Đông (nay thuộc Hà Nội) trong đêm 19/12/1946, khi thực dân Pháp bội ước và gây hấn nhằm cướp nước ta một lần nữa.',
    coreValue: 'Văn kiện có giá trị lịch sử và tính thời đại đặc biệt sâu sắc, hiệu triệu sức mạnh đại đoàn kết toàn dân tộc đứng lên kháng chiến cứu nước với ý chí quật cường.',
    sacredQuote: 'Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ... Hỡi đồng bào! Chúng ta phải đứng lên!',
    readOnlineUrl: 'https://tulieuvankien.dangcongsan.vn',
    badge: 'Bảo vật Quốc gia Đợt 1',
  },
  {
    id: 'bv-04',
    orderNumber: 4,
    title: 'Bản thảo "Lời kêu gọi đồng bào và chiến sĩ cả nước"',
    year: '17/7/1966',
    recognitionDecision: 'Quyết định số 2496/QĐ-TTg ngày 22/12/2016 của Thủ tướng Chính phủ',
    historicalContext: 'Được Người đọc trên Đài Tiếng nói Việt Nam vào sáng ngày 17/7/1966 khi đế quốc Mỹ mở rộng chiến tranh phá hoại miền Bắc bằng không quân và ồ ạt đổ quân vào miền Nam.',
    coreValue: 'Đúc kết chân lý sáng ngời của thời đại: "Không có gì quý hơn độc lập, tự do" — ngọn cờ dẫn dắt toàn Đảng, toàn dân, toàn quân ta chiến đấu giải phóng miền Nam, thống nhất non sông.',
    sacredQuote: 'Chiến tranh có thể kéo dài 5 năm, 10 năm, 20 năm hoặc lâu hơn nữa... Nhưng nhân dân Việt Nam quyết không sợ! Không có gì quý hơn độc lập, tự do.',
    readOnlineUrl: 'https://hochiminh.vn',
    badge: 'Bảo vật Quốc gia Đợt 5',
  },
  {
    id: 'bv-05',
    orderNumber: 5,
    title: 'Bản thảo "Di chúc của Chủ tịch Hồ Chí Minh"',
    year: '1965 – 1969',
    recognitionDecision: 'Quyết định số 1426/QĐ-TTg ngày 01/10/2012 của Thủ tướng Chính phủ',
    historicalContext: 'Chủ tịch Hồ Chí Minh bắt đầu viết bản Di chúc vào ngày 10/5/1965 nhân dịp sinh nhật 75 tuổi, liên tục sửa đổi, bổ sung vào các tháng 5 hằng năm cho đến tháng 5/1969.',
    coreValue: 'Bảo vật quốc gia vô giá, kết tinh trọn vẹn tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh; di huấn thiêng liêng về giữ gìn sự đoàn kết trong Đảng, bồi dưỡng thế hệ trẻ và chăm lo đời sống Nhân dân.',
    sacredQuote: 'Đoàn kết là một truyền thống cực kỳ quý báu của Đảng và của dân ta... Phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình.',
    readOnlineUrl: 'https://tulieuvankien.dangcongsan.vn',
    badge: 'Bảo vật Quốc gia Đợt 1',
  },
];

export const HcmNationalTreasuresShowcase: React.FC<{
  onOpenToanTap?: () => void;
}> = ({ onOpenToanTap }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const treasure = NATIONAL_TREASURES_5[selectedIdx];

  return (
    <section
      className="rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-[#FFFDF9] via-white to-[#FBF5EA] p-5 sm:p-7 shadow-sm space-y-5"
      aria-labelledby="treasures-showcase-title"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-amber-200/80">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#751D2C] p-2 flex items-center justify-center text-amber-300 shadow-md shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-amber-100 border border-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                DI SẢN QUỐC GIA ĐẶC BIỆT
              </span>
              <span className="text-xs font-semibold text-slate-500">Thủ tướng Chính phủ công nhận</span>
            </div>
            <h3 id="treasures-showcase-title" className="text-lg sm:text-xl font-black font-serif text-[#751D2C] tracking-tight mt-0.5">
              5 Bảo Vật Quốc Gia Của Chủ Tịch Hồ Chí Minh
            </h3>
          </div>
        </div>

        {/* Carousel Navigator */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedIdx((selectedIdx - 1 + NATIONAL_TREASURES_5.length) % NATIONAL_TREASURES_5.length)}
            className="p-2 rounded-xl border border-amber-300 bg-white hover:bg-amber-50 text-amber-900 shadow-2xs transition-colors cursor-pointer"
            aria-label="Bảo vật trước"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs font-bold text-amber-900 px-1">
            0{selectedIdx + 1} / 0{NATIONAL_TREASURES_5.length}
          </span>
          <button
            type="button"
            onClick={() => setSelectedIdx((selectedIdx + 1) % NATIONAL_TREASURES_5.length)}
            className="p-2 rounded-xl border border-amber-300 bg-white hover:bg-amber-50 text-amber-900 shadow-2xs transition-colors cursor-pointer"
            aria-label="Bảo vật kế tiếp"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 5 Tabs Switcher */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {NATIONAL_TREASURES_5.map((item, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1 ${
                isSelected
                  ? 'border-amber-600 bg-[#751D2C] text-white shadow-md ring-2 ring-amber-400/50'
                  : 'border-slate-200 bg-white hover:border-amber-300 text-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold ${isSelected ? 'text-amber-300' : 'text-amber-800'}`}>
                  Bảo vật 0{item.orderNumber}
                </span>
                <span className={`text-[10px] font-mono ${isSelected ? 'text-amber-200' : 'text-slate-400'}`}>
                  {item.year.split('–')[0].trim()}
                </span>
              </div>
              <p className="text-xs font-bold line-clamp-1 leading-snug">
                {item.title.replace('Tác phẩm ', '').replace('Bản thảo ', '').replace('Bút tích ', '').replace('Tập thơ ', '')}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Treasure Detail Card */}
      <div className="rounded-3xl border border-amber-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-amber-100 text-amber-900 border border-amber-200 px-2.5 py-0.5 text-xs font-bold">
                {treasure.badge}
              </span>
              <span className="text-xs font-bold text-slate-500">Năm khởi thảo: {treasure.year}</span>
            </div>
            <h4 className="text-lg sm:text-xl font-black font-serif text-[#751D2C]">
              {treasure.title}
            </h4>
            <p className="text-[11px] text-slate-400 font-medium">
              Cơ sở pháp lý: {treasure.recognitionDecision}
            </p>
          </div>

          {treasure.readOnlineUrl && (
            <a
              href={treasure.readOnlineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#751D2C] hover:bg-[#8A2335] text-amber-300 text-xs font-bold shadow-2xs transition-colors shrink-0 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Đọc Trực Tuyến ↗</span>
            </a>
          )}
        </div>

        {/* 2-Column Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-1.5">
            <span className="text-[11px] uppercase tracking-wider font-bold text-slate-700 block">
              ✦ Hoàn cảnh lịch sử ra đời
            </span>
            <p className="text-xs text-slate-600 leading-relaxed text-justify">
              {treasure.historicalContext}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-1.5">
            <span className="text-[11px] uppercase tracking-wider font-bold text-amber-900 block">
              ✦ Giá trị trường tồn đối với cách mạng
            </span>
            <p className="text-xs text-slate-700 leading-relaxed text-justify">
              {treasure.coreValue}
            </p>
          </div>
        </div>

        {/* Sacred Quote Highlight */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-red-50/70 via-amber-50/60 to-white border-l-4 border-l-[#751D2C] border-y border-r border-amber-200/80 space-y-1">
          <span className="text-[10px] uppercase tracking-widest font-black text-[#751D2C] flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-amber-600" />
            TRÍCH ĐOẠN BẢO VẬT DI SẢN
          </span>
          <blockquote className="font-serif italic text-sm sm:text-base text-slate-900 font-semibold leading-relaxed">
            "{treasure.sacredQuote}"
          </blockquote>
          <p className="text-[11px] text-slate-500 text-right">— Chủ tịch Hồ Chí Minh</p>
        </div>
      </div>
    </section>
  );
};
