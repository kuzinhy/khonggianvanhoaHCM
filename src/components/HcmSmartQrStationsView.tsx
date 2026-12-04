import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Building2,
  Download,
  ExternalLink,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Printer,
  QrCode,
  Factory,
  BarChart3,
  Check,
  Copy,
} from 'lucide-react';
import {
  fetchQrStationScans,
  recordQrStationScan,
  type QrStationScanDto,
} from '../services/communitySyncService';

export interface SmartQrStationConfig {
  id: 'MOT_CUA' | 'TRAM_Y_TE' | 'TRUONG_HOC' | 'KHU_PHO' | 'TON_GIAO' | 'DOANH_NGHIEP';
  name: string;
  venueType: string;
  targetPath: string;
  targetTabLabel: string;
  motto: string;
  description: string;
  referenceModel: string;
  icon: React.ComponentType<{ className?: string }>;
  accentCls: string;
}

export const SMART_QR_STATIONS_6: SmartQrStationConfig[] = [
  {
    id: 'MOT_CUA',
    name: 'Trạm QR Bộ phận Một cửa & Công sở UBND',
    venueType: 'Hành chính công · Công sở',
    targetPath: '/thuc-hanh-theo-bac',
    targetTabLabel: 'Thực hành Chỉ thị 07 (6 Rõ · 4 Xin – 4 Luôn)',
    motto: '“Việc gì có lợi cho dân, ta phải hết sức làm. Việc gì có hại cho dân, ta phải hết sức tránh.”',
    description:
      'Niêm yết tại quầy tiếp nhận & trả kết quả hồ sơ: người dân quét mã để đọc quy tắc 4 Xin – 4 Luôn, tra cứu dịch vụ và chấm điểm mức độ hài lòng công vụ ngay tại chỗ.',
    referenceModel: 'Mô hình Trung tâm Phục vụ hành chính công TP.HCM (HĐND TP.HCM)',
    icon: Building2,
    accentCls: 'from-rose-800 to-[#751D2C]',
  },
  {
    id: 'TRAM_Y_TE',
    name: 'Trạm QR Trạm Y tế & Cơ sở Chăm sóc Sức khỏe',
    venueType: 'Cơ sở Y tế · Sảnh chờ khám bệnh',
    targetPath: '/chuyen-ke-hoc-bac',
    targetTabLabel: 'Chuyện kể học Bác & Lời dạy “Lương y như từ mẫu”',
    motto: '“Lương y phải như từ mẫu — Hết lòng thương yêu, săn sóc người bệnh như anh em ruột thịt.”',
    description:
      'Đặt tại sảnh chờ khám chữa bệnh kết hợp mảng xanh: giúp y bác sĩ, người bệnh và thân nhân đọc/nghe những mẩu chuyện ngắn ấm áp về Bác trong thời gian chờ đợi.',
    referenceModel: 'Học tập mô hình Bệnh viện Từ Dũ TP.HCM (HĐND TP.HCM)',
    icon: HeartPulse,
    accentCls: 'from-emerald-700 to-teal-800',
  },
  {
    id: 'TRUONG_HOC',
    name: 'Trạm QR Trường học & Liên đội Thiếu nhi',
    venueType: 'Trường Mầm non · Tiểu học · THCS · THPT',
    targetPath: '/thieu-nhi',
    targetTabLabel: 'Không gian Thiếu nhi, 5 Điều Bác dạy & Hội thi',
    motto: '“Non sông Việt Nam có trở nên tươi đẹp hay không... chính là nhờ một phần lớn ở công học tập của các em.”',
    description:
      'Đặt tại thư viện trường, phòng truyền thống Đội hoặc bảng tin sân trường: học sinh quét mã học 5 Điều Bác Hồ dạy, nghe kể chuyện và tham gia đố vui trực tuyến.',
    referenceModel: 'Học tập mô hình Trường học TP.HCM (THPT Marie Curie…) & PBGDPL Hà Nội',
    icon: GraduationCap,
    accentCls: 'from-amber-600 to-orange-700',
  },
  {
    id: 'KHU_PHO',
    name: 'Trạm QR Nhà văn hóa 26 Khu phố & Chung cư',
    venueType: 'Khu dân cư · Tuyến hẻm văn minh',
    targetPath: '/tu-lieu-hinh-anh',
    targetTabLabel: 'Kho 145 Tư liệu hình ảnh Bác Hồ & Radio Podcast',
    motto: '“Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.”',
    description:
      'Niêm yết tại bảng tin khu phố, sảnh chung cư, công viên và Trạm Cà phê số: bà con xem 145 ảnh tư liệu Bác Hồ kèm thuyết minh, nghe Podcast và đề cử gương sáng lối xóm.',
    referenceModel: 'Mô hình Khu phố, Công viên Thăng Long (Chợ Lớn) & 26 Khu phố Thủ Dầu Một',
    icon: Home,
    accentCls: 'from-sky-700 to-blue-800',
  },
  {
    id: 'TON_GIAO',
    name: 'Trạm QR Cơ sở Tôn giáo & Di tích Lịch sử',
    venueType: 'Chùa Hội Khánh · Giáo xứ · Miếu · Đình',
    targetPath: '/di-tich-dat-thu',
    targetTabLabel: 'Di tích Đất Thủ & Dấu ấn Cụ Nguyễn Sinh Sắc',
    motto: '“Tôn chỉ mục đích của đạo Phật nhằm xây dựng cuộc đời thuần mỹ, chí thiện, bình đẳng, yên vui và no ấm.”',
    description:
      'Đặt tại Tổ đình Chùa Hội Khánh và các cơ sở tín ngưỡng: kết nối truyền thống “tốt đời, đẹp đạo”, di sản Cụ Phó bảng Nguyễn Sinh Sắc và bản đồ 17 di tích Đất Thủ.',
    referenceModel: 'Mô hình Không gian văn hóa HCM tại cơ sở tôn giáo TP.HCM & Thủ Dầu Một',
    icon: Landmark,
    accentCls: 'from-amber-700 to-[#751D2C]',
  },
  {
    id: 'DOANH_NGHIEP',
    name: 'Trạm QR Doanh nghiệp & Công đoàn cơ sở',
    venueType: 'Doanh nghiệp · Hợp tác xã · Khu vực kinh doanh',
    targetPath: '/trai-nghiem-sang-tao',
    targetTabLabel: 'Radio Podcast · Tượng đài Thế giới · Check-in số',
    motto: '“Thi đua là yêu nước, yêu nước thì phải thi đua. Và những người thi đua là những người yêu nước nhất.”',
    description:
      'Đặt tại khu nghỉ giữa ca, sảnh công ty, văn phòng công đoàn: người lao động nghe nhanh Radio Podcast về Bác, tìm hiểu tác phong công nghiệp và chia sẻ khung ảnh Check-in số.',
    referenceModel: 'Học tập mô hình Cổng KGVH-HCM Doanh nghiệp SPC (vhhcm.spchcmc.vn)',
    icon: Factory,
    accentCls: 'from-indigo-700 to-slate-800',
  },
];

export const HcmSmartQrStationsView: React.FC = () => {
  const [selectedId, setSelectedId] = useState<SmartQrStationConfig['id']>('MOT_CUA');
  const [scans, setScans] = useState<Record<string, QrStationScanDto>>({});
  const [qrMap, setQrMap] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://khonggianvanhoa-hcm.vercel.app';
  const selectedStation = SMART_QR_STATIONS_6.find((s) => s.id === selectedId) || SMART_QR_STATIONS_6[0];

  useEffect(() => {
    void fetchQrStationScans().then(setScans);
  }, []);

  useEffect(() => {
    let active = true;
    void Promise.all(
      SMART_QR_STATIONS_6.map(async (st) => {
        const url = `${origin}${st.targetPath}?qr=${st.id}`;
        const dataUrl = await QRCode.toDataURL(url, {
          width: 320,
          margin: 2,
          color: { dark: '#5B1522', light: '#FFFFFF' },
        });
        return [st.id, dataUrl] as const;
      })
    ).then((entries) => {
      if (active) setQrMap(Object.fromEntries(entries));
    });
    return () => {
      active = false;
    };
  }, [origin]);

  const totalScans = Object.values(scans).reduce((sum, s) => sum + (s?.scans || 0), 0);

  const handleDownloadQr = (st: SmartQrStationConfig) => {
    const dataUrl = qrMap[st.id];
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `QR-KGVH-${st.id}-Phuong-Thu-Dau-Mot.png`;
    a.click();
  };

  const handleCopyLink = (st: SmartQrStationConfig) => {
    const url = `${origin}${st.targetPath}?qr=${st.id}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(st.id);
    setTimeout(() => setCopiedId((c) => (c === st.id ? null : c)), 1800);
  };

  const handleSimulateScan = async (st: SmartQrStationConfig) => {
    const updated = await recordQrStationScan(st.id);
    if (updated) setScans(updated);
    window.open(`${origin}${st.targetPath}?qr=${st.id}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-5">
      {/* Header & tổng lượt quét */}
      <section className="rounded-3xl border-2 border-[#E5D3B2] bg-gradient-to-r from-[#FFFDF9] via-white to-amber-50/50 p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#751D2C] px-3 py-0.5 text-[10.5px] font-black text-amber-200">
              <QrCode className="h-3.5 w-3.5" /> HỆ THỐNG TRẠM QR ĐIỂM CHẠM · 3 MẶT TRẬN VẬT THỂ – PHI VẬT THỂ – SỐ
            </span>
          </div>
          <h3 className="font-serif text-lg sm:text-xl font-black text-[#5B1522]">
            6 Bộ Poster Mã QR Chuyên Biệt Theo Loại Hình Thiết Chế Tại Phường Thủ Dầu Một
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Mỗi loại địa điểm có đường dẫn mã QR riêng gắn tham số thống kê (`?qr=...`) dẫn thẳng vào đúng chuyên mục phù hợp đối tượng (Một cửa, Trạm Y tế, Trường học, 26 Khu phố, Cơ sở tôn giáo, Doanh nghiệp), phục vụ minh chứng cho <strong>Tiêu chí 30% Hiệu quả trải nghiệm &amp; 25% Sức lan tỏa</strong>.
          </p>
        </div>
        <div className="rounded-2xl border border-amber-300 bg-white px-4 py-3 text-center shrink-0 shadow-2xs">
          <p className="text-[10.5px] font-bold uppercase text-slate-500 flex items-center justify-center gap-1">
            <BarChart3 className="h-3.5 w-3.5 text-[#751D2C]" /> Tổng lượt quét ghi nhận
          </p>
          <p className="font-serif text-2xl font-black text-[#751D2C] mt-0.5">{totalScans}</p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Cột trái 7 phần: Lưới 6 Trạm QR */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SMART_QR_STATIONS_6.map((st) => {
            const Icon = st.icon;
            const scanCount = scans[st.id]?.scans || 0;
            const isSelected = selectedId === st.id;
            return (
              <div
                key={st.id}
                onClick={() => setSelectedId(st.id)}
                className={`rounded-2xl border-2 p-4 flex flex-col justify-between gap-3 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-[#751D2C] bg-white shadow-md ring-2 ring-amber-300/60'
                    : 'border-slate-200 bg-[#FFFDF9] hover:border-amber-400 hover:bg-white'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${st.accentCls} text-amber-100 shadow-xs`}>
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-black text-emerald-800">
                      {scanCount} lượt quét
                    </span>
                  </div>
                  <p className="text-[10.5px] font-bold uppercase text-amber-800">{st.venueType}</p>
                  <h4 className="font-serif text-sm font-black text-slate-900 leading-snug">{st.name}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{st.description}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-[#751D2C] truncate">Đích: {st.targetPath}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyLink(st);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[10.5px] font-bold text-slate-700 hover:border-amber-400 cursor-pointer shrink-0"
                  >
                    {copiedId === st.id ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedId === st.id ? 'Đã chép' : 'Link'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Cột phải 5 phần: Poster Niêm Yết A4 chuẩn in cho trạm đang chọn */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border-2 border-[#C59A55] bg-white p-5 sm:p-6 shadow-lg text-center space-y-4 sticky top-24">
            <div className={`rounded-2xl bg-gradient-to-r ${selectedStation.accentCls} p-4 text-white space-y-1`}>
              <p className="text-[10px] font-bold uppercase tracking-widest text-amber-200">
                ĐẢNG BỘ · CHÍNH QUYỀN · NHÂN DÂN PHƯỜNG THỦ DẦU MỘT
              </p>
              <h4 className="font-serif text-base sm:text-lg font-black leading-snug">
                KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH
              </h4>
              <p className="text-xs font-semibold text-amber-100">{selectedStation.venueType}</p>
            </div>

            <blockquote className="rounded-2xl border border-amber-200 bg-[#FAF7F0] px-4 py-3 text-xs italic font-serif text-[#5B1522] leading-relaxed">
              {selectedStation.motto}
            </blockquote>

            {qrMap[selectedStation.id] && (
              <div className="mx-auto inline-block rounded-2xl border-2 border-[#751D2C]/30 bg-white p-3 shadow-xs">
                <img
                  src={qrMap[selectedStation.id]}
                  alt={`Mã QR ${selectedStation.name}`}
                  className="h-48 w-48 mx-auto"
                />
              </div>
            )}

            <div className="space-y-1">
              <p className="text-xs font-black text-slate-900">
                QUÉT MÃ QR BẰNG CAMERA / ZALO ĐỂ TRUY CẬP NGAY
              </p>
              <p className="text-[11.5px] font-semibold text-[#751D2C]">
                {selectedStation.targetTabLabel}
              </p>
              <p className="text-[10.5px] text-slate-500">
                Tham khảo chuẩn: {selectedStation.referenceModel}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleDownloadQr(selectedStation)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" /> Tải ảnh QR PNG
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#751D2C] hover:bg-[#5B1522] px-3 py-2 text-xs font-bold text-amber-200 cursor-pointer shadow-xs"
              >
                <Printer className="h-3.5 w-3.5" /> In Poster A4
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleSimulateScan(selectedStation)}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 px-3 py-2 text-xs font-bold text-amber-950 cursor-pointer"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Mở thử điểm đích &amp; ghi nhận 1 lượt quét ({scans[selectedStation.id]?.scans || 0})</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
