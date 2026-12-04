import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  X,
  Building2,
  FileText,
  SlidersHorizontal,
  Music,
  QrCode,
  MapPin,
  Printer,
  Download,
  Volume2,
  VolumeX,
  CheckCircle2,
  Sparkles,
  BookOpen,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import { THU_DAU_MOT_HERITAGE_SITES } from '../data/hcmThuDauMotData';

export type WardFeatureTab =
  | 'WARD_SPACES'
  | 'CHIBO_LIBRARY'
  | 'THEN_AND_NOW'
  | 'MUSIC_POETRY'
  | 'FIELD_QR_POSTER';

interface HcmWardNewFeaturesHubModalProps {
  isOpen: boolean;
  initialTab?: WardFeatureTab;
  onClose: () => void;
}

const PHYSICAL_WARD_SPACES = [
  {
    id: 'ws-kp1',
    name: 'Không gian Văn hóa Hồ Chí Minh Khu phố 1',
    type: 'KHU_PHO',
    typeLabel: 'Khu phố',
    address: 'Nhà văn hóa Khu phố 1, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    model: 'Tủ sách mã QR "Mỗi tuần một câu chuyện về Bác" & Góc đọc sách thiếu nhi',
    image: '/assets/hcm-space/khu-pho.jpg',
    qrSlug: 'kgvh-khupho-1',
  },
  {
    id: 'ws-kp3',
    name: 'Không gian Văn hóa Hồ Chí Minh Khu phố 3',
    type: 'KHU_PHO',
    typeLabel: 'Khu phố',
    address: 'Tuyến hẻm văn minh Khu phố 3, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    model: 'Tuyến hẻm "Sáng - Xanh - Sạch - Đẹp - Nghĩa tình" gắn bảng trích lời Bác dạy',
    image: '/assets/hcm-space/duong-sach.jpg',
    qrSlug: 'kgvh-khupho-3',
  },
  {
    id: 'ws-kp5',
    name: 'Không gian Văn hóa Hồ Chí Minh Khu phố 5',
    type: 'KHU_PHO',
    typeLabel: 'Khu phố',
    address: 'Văn phòng Khu phố 5, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    model: 'Bếp cơm 0 đồng thiện nguyện & Quỹ khuyến học làm theo lời Bác',
    image: '/assets/hcm-space/khu-pho.jpg',
    qrSlug: 'kgvh-khupho-5',
  },
  {
    id: 'ws-thcs-nvx',
    name: 'Không gian Văn hóa Hồ Chí Minh Trường THCS Nguyễn Viết Xuân',
    type: 'TRUONG_HOC',
    typeLabel: 'Trường học',
    address: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    model: 'Vách gỗ "5 Điều Bác Hồ Dạy" & CLB Em yêu lịch sử Đất Thủ',
    image: '/assets/hcm-space/khong-gian-thieu-nhi-wall-clean.jpg',
    qrSlug: 'kgvh-thcs-nguyenvietxuan',
  },
  {
    id: 'ws-th-pc',
    name: 'Không gian Văn hóa Hồ Chí Minh Trường Tiểu học Phú Cường',
    type: 'TRUONG_HOC',
    typeLabel: 'Trường học',
    address: 'Đường Ngô Quyền, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    model: 'Góc kể chuyện Bác Hồ đầu tuần & Đọc sách điện tử thư viện xanh',
    image: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
    qrSlug: 'kgvh-th-phucuong',
  },
  {
    id: 'ws-chua-hk',
    name: 'Không gian Văn hóa Hồ Chí Minh tại Tổ đình Chùa Hội Khánh',
    type: 'TON_GIAO',
    typeLabel: 'Cơ sở tôn giáo',
    address: 'Số 35 Bác sĩ Yersin, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    model:
      'Khu lưu niệm Cụ Phó bảng Nguyễn Sinh Sắc & trưng bày trang trọng lời Bác bên di ảnh: "Tôn chỉ mục đích của đạo Phật nhằm xây dựng cuộc đời thuần mỹ, chí thiện, bình đẳng, yên vui và no ấm"',
    image: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
    qrSlug: 'kgvh-chua-hoikhanh',
  },
  {
    id: 'ws-chua-ba',
    name: 'Không gian Văn hóa Hồ Chí Minh tại Miếu Bà Thiên Hậu',
    type: 'TON_GIAO',
    typeLabel: 'Cơ sở tôn giáo',
    address: 'Số 04 Nguyễn Du, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    model: 'Lễ hội văn minh, nghĩa tình — phát nước uống & bánh mì miễn phí cho du khách',
    image: '/assets/hcm-space/bao-tang-tdt.jpg',
    qrSlug: 'kgvh-mieu-ba-thien-hau',
  },
  {
    id: 'ws-ubnd',
    name: 'Không gian Văn hóa Hồ Chí Minh Cơ quan Đảng ủy — UBND Phường',
    type: 'CO_QUAN',
    typeLabel: 'Cơ quan hành chính',
    address: 'Trụ sở Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    model: 'Bộ phận Một cửa "Gần dân, trọng dân, vì dân phục vụ" & Số hóa hồ sơ',
    image: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    qrSlug: 'kgvh-coquan-phuong-tdm',
  },
];

const CHIBO_DOCUMENTS = [
  {
    id: 'cb-q1',
    quarter: 'Quý I / 2026',
    title: 'Đề cương sinh hoạt chuyên đề: Thực hành Quy định 144-QĐ/TW gắn với tác phong gần dân, trọng dân',
    issuer: 'Đảng ủy Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    duration: '60 phút',
    keyPoints: [
      'Ôn lại 5 chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới.',
      'Kể chuyện học Bác: "Đêm giao thừa đến thăm gia đình nghèo nhất Hà Nội" và liên hệ công tác an sinh tại khu phố.',
      'Thảo luận đăng ký 01 việc làm cụ thể thiết thực của từng đảng viên trong quý.',
    ],
  },
  {
    id: 'cb-q2',
    quarter: 'Quý II / 2026',
    title: 'Đề cương sinh hoạt chuyên đề: Kỷ niệm 136 năm Ngày sinh Chủ tịch Hồ Chí Minh & 115 năm Bác ra đi tìm đường cứu nước',
    issuer: 'Ban Tuyên giáo & Dân vận Đảng ủy Phường Thủ Dầu Một, TP.HCM',
    duration: '75 phút',
    keyPoints: [
      'Kết hợp tham quan thực tế hoặc trải nghiệm 3D VR Nhà Truyền Thống Phường Thủ Dầu Một & Bến Nhà Rồng.',
      'Sinh hoạt trắc nghiệm nhanh 10 câu hỏi từ Hội thi trực tuyến trên Không gian Văn hóa HCM số.',
      'Biểu dương gương đảng viên, quần chúng tiêu biểu tại chi bộ.',
    ],
  },
  {
    id: 'cb-q3',
    quarter: 'Quý III / 2026',
    title: 'Đề cương sinh hoạt: Phát huy truyền thống Cách mạng Tháng Tám (25/8/1945) & Dấu mốc thành lập Phường Thủ Dầu Một, TP.HCM (01/7/2025)',
    issuer: 'Đảng ủy Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    duration: '60 phút',
    keyPoints: [
      'Ôn lại truyền thống giành chính quyền tại Nhà việc Phú Cường và 1 năm vận hành mô hình chính quyền đô thị mới.',
      'Nâng cao chất lượng chuyển đổi số cộng đồng, hỗ trợ người dân dùng dịch vụ công trực tuyến.',
      'Sơ kết phong trào "Dân vận khéo" và xây dựng tuyến hẻm văn minh.',
    ],
  },
  {
    id: 'cb-q4',
    quarter: 'Quý IV / 2026',
    title: 'Đề cương sinh hoạt cuối năm: Tự soi, tự sửa theo Di chúc Bác Hồ, Chỉ thị 07-CT/TW & Kiểm điểm đánh giá chất lượng đảng viên',
    issuer: 'Đảng ủy Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    duration: '90 phút',
    keyPoints: [
      'Nghe trích đoạn bản ghi âm gốc Di chúc của Bác trên Không gian Văn hóa HCM trực tuyến.',
      'Đảng viên tự đánh giá điểm rèn luyện theo 5 nhóm tiêu chí Quy định 144 và tiến độ Phiếu Thực Hành "6 Rõ" trực tiếp trên hệ thống.',
      'Tổng hợp kết quả rèn luyện, xuất báo cáo Chi bộ gửi về Đảng ủy Phường.',
    ],
  },
  {
    id: 'cb-ct07-2026',
    quarter: 'Chuyên đề Trọng tâm · 2026',
    title: 'Tài liệu quán triệt Hệ thống văn bản mới 2026: Chỉ thị 07-CT/TW (13/7/2026), Chỉ thị 21-CT/TU (22/8/2026), Kế hoạch 138-KH/TU (06/10/2026), Nghị quyết 09-NQ/TW & Quy định 207-QĐ/TW',
    issuer: 'Ban Tuyên giáo và Dân vận Thành ủy TP. Hồ Chí Minh (Kỷ yếu Hội thảo 12/2026)',
    duration: '75 phút',
    keyPoints: [
      'Chuyển mạnh từ "học tập" sang "thực hành thường xuyên, thực chất" tư tưởng, đạo đức, phương pháp và phong cách Hồ Chí Minh.',
      'Triển khai phương châm "6 rõ" (rõ người, rõ việc, rõ thời gian, rõ trách nhiệm, rõ sản phẩm, rõ thẩm quyền) và quy tắc công vụ "4 xin – 4 luôn".',
      'Tự đánh giá chất lượng Không gian Văn hóa Hồ Chí Minh tại Chi bộ theo 6 nhóm tiêu chuẩn và triết lý "Thấm sâu: Tri → Tình → Hành".',
    ],
  },
];

const THEN_AND_NOW_PAIRS = [
  {
    id: 'tn-1',
    title: 'Nhà Việc Phú Cường Xưa — Nhà Truyền Thống Phường Thủ Dầu Một Nay',
    eraThen: 'Thập niên 1920 – 1945',
    eraNow: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh (2026)',
    imgThen: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
    imgNow: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    story:
      'Từ trụ sở hành chính cổ kính nơi nhân dân Đất Thủ vùng lên giành chính quyền 25/8/1945 và giải phóng 30/4/1975, nay đã trở thành Nhà Truyền Thống khang trang, kết hợp không gian trưng bày 3D VR phục vụ giáo dục truyền thống.',
  },
  {
    id: 'tn-2',
    title: 'Bến Sông & Phố Chợ Thủ Dầu Một Xưa — Đô Thị Văn Minh Ven Sông Sài Gòn Nay',
    eraThen: 'Thập niên 1935 – 1960',
    eraNow: 'Công viên Bến Bạch Đằng · Phường Thủ Dầu Một, TP.HCM',
    imgThen: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
    imgNow: '/assets/hcm-space/duong-sach.jpg',
    story:
      'Bến sông thương cảng sầm uất gắn với Tháp Đồng hồ Chợ Thủ 1935 nay được chỉnh trang thành công viên ven sông thoáng mát, tuyến đường sách và điểm sinh hoạt văn hóa cộng đồng rực rỡ.',
  },
  {
    id: 'tn-3',
    title: 'Khu Dân Cư Làng Nghề Xưa — Không Gian Văn Hóa Hồ Chí Minh Khu Phố Nay',
    eraThen: 'Giai đoạn 1950 – 1975',
    eraNow: 'Các Khu phố Phường Thủ Dầu Một, TP.HCM',
    imgThen: '/assets/hcm-space/bao-tang-tdt.jpg',
    imgNow: '/assets/hcm-space/khu-pho.jpg',
    story:
      'Từ những xóm thợ mộc, gốm sứ giàu truyền thống yêu nước, các khu phố tại Phường Thủ Dầu Một hôm nay đã khoác lên diện mạo xanh - sạch - đẹp với tủ sách mã QR và các mô hình nghĩa tình.',
  },
];

const MUSIC_AND_POETRY = [
  {
    id: 'mp-1',
    kind: 'CA KHÚC',
    title: 'Bác Hồ Một Tình Yêu Bao La',
    author: 'Nhạc sĩ Thuận Yến',
    duration: '04:50',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Bac+Ho+Mot+Tinh+Yeu+Bao+La',
    excerpt:
      'Bác Hồ, Người là tình yêu thiết tha nhất trong lòng dân và trong trái tim nhân loại. Cả cuộc đời Bác chăm lo cho hạnh phúc nhân dân, cả cuộc đời Bác hy sinh cho dân tộc Việt Nam...',
  },
  {
    id: 'mp-2',
    kind: 'CA KHÚC',
    title: 'Ai Yêu Bác Hồ Chí Minh Hơn Thiếu Niên Nhi Đồng',
    author: 'Nhạc sĩ Phong Nhã',
    duration: '03:20',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Ai+Yeu+Bac+Ho+Chi+Minh+Hon+Thieu+Nien+Nhi+Dong',
    excerpt:
      'Ai yêu Bác Hồ Chí Minh hơn thiếu niên nhi đồng? Bác chúng em dáng cao cao, người thanh thanh, mắt như sao, râu hơi dài...',
  },
  {
    id: 'mp-3',
    kind: 'THƠ CA',
    title: 'Bác Ơi! (Trích đoạn)',
    author: 'Nhà thơ Tố Hữu (1969)',
    duration: 'Đọc ngâm 02:15',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Tho+Bac+Oi+To+Huu',
    excerpt:
      'Bác sống như trời đất của ta / Yêu từng ngọn lúa mỗi cành hoa / Tự do cho mỗi đời nô lệ / Sữa để em thơ, lụa tặng già. Bác nhớ miền Nam nỗi nhớ nhà / Miền Nam mong Bác nỗi mong cha...',
  },
  {
    id: 'mp-4',
    kind: 'THƠ CA ĐẤT THỦ',
    title: 'Thủ Dầu Một — Đất Thủ Nghĩa Tình Theo Lời Bác',
    author: 'Tuyển tập Văn nghệ Phường Thủ Dầu Một, TP.HCM',
    duration: 'Đọc ngâm 01:45',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Bai+hat+ve+Thu+Dau+Mot+que+huong',
    excerpt:
      'Bên dòng sông Sài Gòn lộng gió, Đất Thủ anh hùng rạng rỡ mùa xuân. Dấu chân Cụ Phó bảng còn in nơi cổ tự, lời Bác dạy sáng soi từng khu phố, dựng xây Phường Thủ Dầu Một văn minh, nghĩa tình...',
  },
];

export const HcmWardNewFeaturesHubModal: React.FC<HcmWardNewFeaturesHubModalProps> = ({
  isOpen,
  initialTab = 'WARD_SPACES',
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<WardFeatureTab>(initialTab);
  const [spaceFilter, setSpaceFilter] = useState<string>('ALL');
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [selectedPairIdx, setSelectedPairIdx] = useState<number>(0);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [pledgeName, setPledgeName] = useState('');
  const [pledgeUnit, setPledgeUnit] = useState('Chi bộ Khu phố 1 · Phường Thủ Dầu Một, TP.HCM');
  const [pledgeText, setPledgeText] = useState('');
  const [copiedDocId, setCopiedDocId] = useState<string | null>(null);

  // Field QR Poster state
  const [selectedQrTargetId, setSelectedQrTargetId] = useState<string>(
    THU_DAU_MOT_HERITAGE_SITES[0]?.id || 'site-nhotruyenthong'
  );
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  const qrTargets = useMemo(() => {
    const siteTargets = THU_DAU_MOT_HERITAGE_SITES.map((s) => ({
      id: s.id,
      group: 'Di tích lịch sử — văn hóa',
      name: s.name,
      address: `${s.address}, Phường Thủ Dầu Một, TP. Hồ Chí Minh`,
      url: `${window.location.origin}/di-tich-dat-thu?site=${encodeURIComponent(s.id)}`,
    }));
    const spaceTargets = PHYSICAL_WARD_SPACES.map((w) => ({
      id: w.id,
      group: `KGVH ${w.typeLabel}`,
      name: w.name,
      address: w.address,
      url: `${window.location.origin}/gioi-thieu?checkin=${encodeURIComponent(w.qrSlug)}`,
    }));
    return [...siteTargets, ...spaceTargets];
  }, []);

  const currentQrTarget = useMemo(
    () => qrTargets.find((t) => t.id === selectedQrTargetId) || qrTargets[0],
    [qrTargets, selectedQrTargetId]
  );

  useEffect(() => {
    if (!isOpen || !currentQrTarget) return;
    let cancelled = false;
    QRCode.toDataURL(currentQrTarget.url, {
      width: 320,
      margin: 2,
      color: { dark: '#751D2C', light: '#FFFDF9' },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isOpen, currentQrTarget]);

  if (!isOpen) return null;

  const handleSpeakPoem = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (speakingId === id) {
      setSpeakingId(null);
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'vi-VN';
    u.rate = 0.9;
    u.onend = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(u);
  };

  const handleDownloadPledge = () => {
    const content =
      `BẢN ĐĂNG KÝ VIỆC LÀM THIẾT THỰC HỌC TẬP VÀ LÀM THEO TƯ TƯỞNG, ĐẠO ĐỨC, PHONG CÁCH HỒ CHÍ MINH\n` +
      `Đảng bộ Phường Thủ Dầu Một, Thành phố Hồ Chí Minh\n` +
      `------------------------------------------------------------\n` +
      `Họ và tên: ${pledgeName || '(Điền họ tên)'}\n` +
      `Chi bộ / Đơn vị: ${pledgeUnit}\n` +
      `Ngày đăng ký: ${new Date().toLocaleDateString('vi-VN')}\n\n` +
      `Nội dung cam kết thực hiện:\n${pledgeText || 'Tích cực thực hiện 5 chuẩn mực Quy định 144-QĐ/TW, gần dân, trọng dân, vì dân phục vụ.'}\n`;
    const blob = new Blob(['\uFEFF' + content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dang-ky-hoc-bac-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyOutline = (doc: (typeof CHIBO_DOCUMENTS)[number]) => {
    const text = `[${doc.quarter}] ${doc.title}\nĐơn vị: ${doc.issuer}\nNội dung trọng tâm:\n- ${doc.keyPoints.join('\n- ')}`;
    navigator.clipboard.writeText(text);
    setCopiedDocId(doc.id);
    setTimeout(() => setCopiedDocId(null), 2000);
  };

  const filteredSpaces =
    spaceFilter === 'ALL'
      ? PHYSICAL_WARD_SPACES
      : PHYSICAL_WARD_SPACES.filter((s) => s.type === spaceFilter);

  const curPair = THEN_AND_NOW_PAIRS[selectedPairIdx] || THEN_AND_NOW_PAIRS[0];

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md select-none">
      <div className="bg-[#FFFDF9] rounded-3xl shadow-2xl w-full max-w-6xl h-[94vh] flex flex-col border border-amber-300/80 overflow-hidden font-sans">
        {/* Header */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-[#751D2C] via-[#8B2332] to-[#5C1420] text-white flex items-center justify-between border-b border-amber-400/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#E2B755] to-[#B3802B] flex items-center justify-center text-[#751D2C] shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-amber-200">
                Chuyên Đề Mở Rộng · Phường Thủ Dầu Một, TP. Hồ Chí Minh
              </div>
              <h2 className="text-base sm:text-lg font-bold font-serif text-white">
                Hệ Sinh Thái Không Gian Văn Hóa Hồ Chí Minh Địa Phương
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if ('speechSynthesis' in window) window.speechSynthesis.cancel();
              onClose();
            }}
            className="p-1.5 hover:bg-white/20 rounded-full text-white transition cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 5 Feature Tabs */}
        <div className="px-4 py-2.5 bg-amber-50/70 border-b border-amber-200/80 flex flex-wrap gap-1.5 shrink-0">
          {[
            { id: 'WARD_SPACES' as const, label: '1. KGVH Khu Phố & Cơ Sở', icon: Building2 },
            { id: 'CHIBO_LIBRARY' as const, label: '2. Tài Liệu Sinh Hoạt Chi Bộ', icon: FileText },
            { id: 'THEN_AND_NOW' as const, label: '3. Thủ Dầu Một Xưa & Nay', icon: SlidersHorizontal },
            { id: 'MUSIC_POETRY' as const, label: '4. Âm Nhạc & Thơ Ca Về Bác', icon: Music },
            { id: 'FIELD_QR_POSTER' as const, label: '5. Tạo & In Poster Mã QR Thực Địa', icon: QrCode },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#751D2C] text-amber-200 shadow-sm'
                    : 'bg-white text-slate-700 border border-amber-200/80 hover:bg-amber-100/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#FAF7F2]">
          {/* TAB 1: DANH BẠ KGVH KHU PHỐ, TRƯỜNG HỌC, TÔN GIÁO */}
          {activeTab === 'WARD_SPACES' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl font-black text-slate-900">
                    Mạng Lưới Không Gian Văn Hóa Hồ Chí Minh Tại Phường Thủ Dầu Một, TP.HCM
                  </h3>
                  <p className="text-xs text-slate-600">
                    Kết nối các điểm Không gian Văn hóa vật lý tại khu phố, trường học, cơ sở tôn giáo và cơ quan trên địa bàn.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'ALL', label: 'Tất cả' },
                    { id: 'KHU_PHO', label: 'Khu phố' },
                    { id: 'TRUONG_HOC', label: 'Trường học' },
                    { id: 'TON_GIAO', label: 'Cơ sở tôn giáo' },
                    { id: 'CO_QUAN', label: 'Cơ quan' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSpaceFilter(f.id)}
                      className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                        spaceFilter === f.id
                          ? 'bg-rose-800 text-white'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-rose-50'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSpaces.map((sp) => (
                  <div
                    key={sp.id}
                    className="rounded-2xl border border-amber-200/90 bg-white overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
                  >
                    <div className="relative h-40 bg-slate-100">
                      <img src={sp.image} alt={sp.name} className="w-full h-full object-cover" loading="lazy" />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-rose-900/90 text-amber-200 text-[10px] font-bold">
                        {sp.typeLabel}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <h4 className="font-serif font-bold text-sm text-slate-900 leading-snug">{sp.name}</h4>
                        <p className="text-[11px] text-slate-500 flex items-start gap-1">
                          <MapPin className="w-3.5 h-3.5 text-rose-700 shrink-0 mt-0.5" />
                          <span>{sp.address}</span>
                        </p>
                        <p className="text-xs text-slate-700 bg-amber-50/70 border border-amber-200/70 rounded-xl p-2.5">
                          <strong className="text-rose-900">Mô hình tiêu biểu:</strong> {sp.model}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedQrTargetId(sp.id);
                          setActiveTab('FIELD_QR_POSTER');
                        }}
                        className="w-full py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-900 font-bold text-xs flex items-center justify-center gap-1.5 border border-rose-200 cursor-pointer"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>Tạo &amp; In mã QR điểm này</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: THƯ VIỆN TÀI LIỆU SINH HOẠT CHI BỘ ĐỊNH KỲ */}
          {activeTab === 'CHIBO_LIBRARY' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <h3 className="font-serif text-xl font-black text-slate-900">
                    Đề Cương Sinh Hoạt Chi Bộ Chuyên Đề Năm 2026
                  </h3>
                  <p className="text-xs text-slate-600">
                    Phục vụ Bí thư Chi bộ và Đảng viên sinh hoạt định kỳ hàng tháng/quý tại Phường Thủ Dầu Một, TP. Hồ Chí Minh.
                  </p>
                </div>

                {CHIBO_DOCUMENTS.map((doc) => (
                  <div key={doc.id} className="rounded-2xl border border-rose-200 bg-white p-4 shadow-xs space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[11px] font-black">
                        {doc.quarter} · {doc.duration}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyOutline(doc)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-xs font-bold text-amber-950 cursor-pointer"
                      >
                        {copiedDocId === doc.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedDocId === doc.id ? 'Đã sao chép' : 'Sao chép đề cương'}</span>
                      </button>
                    </div>
                    <h4 className="font-serif font-bold text-base text-slate-900">{doc.title}</h4>
                    <div className="text-[11px] text-slate-500">Ban hành: {doc.issuer}</div>
                    <ul className="space-y-1 text-xs text-slate-700 pt-1">
                      {doc.keyPoints.map((pt, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border-2 border-amber-300 bg-white p-5 shadow-sm space-y-4 sticky top-0">
                  <div className="flex items-center gap-2 text-rose-900">
                    <BookOpen className="w-5 h-5" />
                    <h4 className="font-serif font-black text-base">
                      Mẫu Đăng Ký "Việc Làm Thiết Thực Theo Lời Bác"
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600">
                    Đảng viên và quần chúng điền nhanh nội dung cam kết cá nhân để tải file nộp Chi bộ hoặc in lưu hồ sơ.
                  </p>
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Họ và tên</label>
                      <input
                        type="text"
                        value={pledgeName}
                        onChange={(e) => setPledgeName(e.target.value)}
                        placeholder="Ví dụ: Nguyễn Văn A"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-700"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Chi bộ / Khu phố / Đơn vị</label>
                      <input
                        type="text"
                        value={pledgeUnit}
                        onChange={(e) => setPledgeUnit(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-700"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Nội dung việc làm thiết thực đăng ký</label>
                      <textarea
                        rows={4}
                        value={pledgeText}
                        onChange={(e) => setPledgeText(e.target.value)}
                        placeholder="Ví dụ: Hàng tuần hỗ trợ người cao tuổi Khu phố 1 thực hiện thủ tục dịch vụ công trực tuyến và tham gia giữ gìn tuyến hẻm xanh - sạch - đẹp..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-700"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleDownloadPledge}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#751D2C] to-[#9B283A] text-amber-200 font-bold text-xs flex items-center justify-center gap-2 hover:brightness-110 cursor-pointer shadow-sm"
                    >
                      <Download className="w-4 h-4" />
                      <span>Tải Bản Đăng Ký Cam Kết (.txt)</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: THỦ DẦU MỘT XƯA & NAY (BEFORE/AFTER SLIDER) */}
          {activeTab === 'THEN_AND_NOW' && (
            <div className="space-y-5 max-w-4xl mx-auto">
              <div className="text-center space-y-1">
                <h3 className="font-serif text-2xl font-black text-slate-900">
                  Ảnh Tư Liệu: Thủ Dầu Một Xưa &amp; Nay
                </h3>
                <p className="text-xs text-slate-600">
                  Kéo thanh trượt sang trái/phải để đối chiếu trực quan diện mạo lịch sử và đổi thay hôm nay của Phường Thủ Dầu Một, TP. Hồ Chí Minh.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {THEN_AND_NOW_PAIRS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedPairIdx(idx);
                      setSliderPos(50);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                      selectedPairIdx === idx
                        ? 'bg-rose-800 text-amber-200 shadow-sm'
                        : 'bg-white border border-amber-200 text-slate-700 hover:bg-amber-50'
                    }`}
                  >
                    {idx + 1}. {p.title.split('—')[0].trim()}
                  </button>
                ))}
              </div>

              <div className="rounded-3xl border-2 border-amber-300 bg-white p-4 shadow-md space-y-4">
                <div className="relative w-full h-[320px] sm:h-[420px] rounded-2xl overflow-hidden select-none bg-slate-900">
                  {/* Ảnh NAY (nền phải) */}
                  <img
                    src={curPair.imgNow}
                    alt={curPair.eraNow}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Ảnh XƯA (lớp phủ trái cắt theo sliderPos) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                  >
                    <img
                      src={curPair.imgThen}
                      alt={curPair.eraThen}
                      className="w-full h-full object-cover sepia contrast-110 brightness-90"
                    />
                  </div>
                  {/* Đường chia */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-amber-300 shadow-lg pointer-events-none"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-amber-400 border-2 border-white text-slate-950 font-black text-xs flex items-center justify-center shadow-xl">
                      ⇆
                    </div>
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 text-amber-200 text-xs font-bold">
                    XƯA · {curPair.eraThen}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-rose-900/85 text-white text-xs font-bold">
                    NAY · {curPair.eraNow}
                  </span>
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    aria-label="Thanh trượt so sánh ảnh Xưa và Nay"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                  />
                </div>

                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-lg text-slate-900">{curPair.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{curPair.story}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ÂM NHẠC & THƠ CA VỀ BÁC HỒ — ĐẤT THỦ */}
          {activeTab === 'MUSIC_POETRY' && (
            <div className="space-y-5">
              <div>
                <h3 className="font-serif text-xl font-black text-slate-900">
                  Tuyển Tập Âm Nhạc &amp; Thơ Ca Về Bác Hồ — Quê Hương Đất Thủ
                </h3>
                <p className="text-xs text-slate-600">
                  Lắng nghe lời thơ ngâm bằng giọng đọc AI hoặc mở nghe các ca khúc đi cùng năm tháng về Chủ tịch Hồ Chí Minh.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MUSIC_AND_POETRY.map((item) => {
                  const isPlaying = speakingId === item.id;
                  return (
                    <div key={item.id} className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[10px] font-black uppercase">
                          {item.kind} · {item.duration}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">{item.author}</span>
                      </div>
                      <h4 className="font-serif font-black text-base text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-700 italic leading-relaxed bg-amber-50/60 p-3 rounded-xl border border-amber-200/70">
                        "{item.excerpt}"
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleSpeakPoem(item.id, `${item.title}. Tác giả: ${item.author}. ${item.excerpt}`)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                            isPlaying
                              ? 'bg-rose-700 text-white'
                              : 'bg-amber-400 hover:bg-amber-500 text-slate-950'
                          }`}
                        >
                          {isPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                          <span>{isPlaying ? 'Dừng đọc' : 'Nghe đọc / ngâm thơ AI'}</span>
                        </button>
                        <a
                          href={item.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Nghe trọn bản trên YouTube</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: TẠO & IN POSTER MÃ QR DI SẢN THỰC ĐỊA */}
          {activeTab === 'FIELD_QR_POSTER' && currentQrTarget && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <h3 className="font-serif text-xl font-black text-slate-900">
                    Tạo Bộ Poster Mã QR Di Sản Ngoài Thực Địa
                  </h3>
                  <p className="text-xs text-slate-600">
                    Chọn 1 trong 17 di tích hoặc các điểm KGVH Khu phố để xuất bảng mã QR chuẩn nhận diện Phường Thủ Dầu Một, TP. Hồ Chí Minh. Người dân quét mã bằng điện thoại sẽ mở thẳng thuyết minh số &amp; 3D VR.
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase">Chọn điểm di tích / khu phố cần tạo QR:</label>
                  <select
                    value={selectedQrTargetId}
                    onChange={(e) => setSelectedQrTargetId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-amber-300 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-700"
                  >
                    {qrTargets.map((t) => (
                      <option key={t.id} value={t.id}>
                        [{t.group}] {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-slate-200 text-xs space-y-1.5">
                  <div className="font-bold text-slate-800">Liên kết đích khi quét mã:</div>
                  <div className="font-mono text-[11px] text-rose-800 break-all bg-rose-50 p-2 rounded-lg">
                    {currentQrTarget.url}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#751D2C] hover:bg-[#5C1420] text-amber-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Printer className="w-4 h-4" />
                    <span>In Bảng Poster A4/A5</span>
                  </button>
                  {qrDataUrl && (
                    <a
                      href={qrDataUrl}
                      download={`qr-${currentQrTarget.id}.png`}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <Download className="w-4 h-4" />
                      <span>Tải ảnh QR (.png)</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Poster Preview Card */}
              <div className="lg:col-span-7 flex justify-center">
                <div className="w-full max-w-md rounded-3xl border-4 border-[#B3802B] bg-gradient-to-b from-[#751D2C] via-[#8B2332] to-[#5C1420] text-white p-6 shadow-2xl text-center space-y-4">
                  <div className="flex items-center justify-center gap-2.5">
                    <img
                      src="/assets/hcm-space/logo-phuong-thu-dau-mot.png"
                      alt="Biểu trưng Phường Thủ Dầu Một"
                      className="w-11 h-11 rounded-full bg-white p-0.5 shadow"
                    />
                    <div className="text-left">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-amber-200">
                        Không Gian Văn Hóa Hồ Chí Minh
                      </div>
                      <div className="text-xs font-black uppercase text-white">
                        Phường Thủ Dầu Một · TP. Hồ Chí Minh
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#FFFDF9] rounded-2xl p-4 text-slate-900 shadow-inner space-y-2.5">
                    <div className="text-[10.5px] font-black uppercase tracking-wider text-rose-800">
                      Quét Mã QR Nghe Thuyết Minh Số &amp; Khám Phá 3D
                    </div>
                    {qrDataUrl ? (
                      <img
                        src={qrDataUrl}
                        alt={`Mã QR ${currentQrTarget.name}`}
                        className="w-52 h-52 mx-auto rounded-xl border-2 border-amber-300"
                      />
                    ) : (
                      <div className="w-52 h-52 mx-auto flex items-center justify-center text-xs text-slate-400">
                        Đang tạo mã QR...
                      </div>
                    )}
                    <h4 className="font-serif font-black text-base text-slate-900 leading-snug">
                      {currentQrTarget.name}
                    </h4>
                    <p className="text-[11px] text-slate-600">{currentQrTarget.address}</p>
                  </div>

                  <div className="text-[10.5px] text-amber-200/90 font-medium">
                    Đảng ủy · UBND · Ủy ban MTTQ Việt Nam Phường Thủ Dầu Một, TP. Hồ Chí Minh
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
