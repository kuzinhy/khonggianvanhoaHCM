import React, { useEffect, useMemo, useState } from 'react';
import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  Calendar,
  BookOpen,
  ImagePlus,
} from 'lucide-react';
import { HCM_MUSEUM_PHOTO_ALBUMS } from '../data/hcmMuseumPhotosData';
import { EXHIBITION_117_PHOTOS, EXHIBITION_PHASES_9 } from '../data/hcmExhibitionData';
import { hcmVoiceService } from '../services/hcmVoiceService';
import { fetchCuratedPhotoSubmissions, type CuratedPhotoSubmissionDto } from '../services/communitySyncService';
import { HcmPhotoCmsModal } from './HcmPhotoCmsModal';
import { HcmContentCorrectionModal } from './HcmContentCorrectionModal';

export type PhotoThemeKey =
  | 'ALL'
  | 'QUE_HUONG_CUU_NUOC'
  | 'CACH_MANG_KHANG_CHIEN'
  | 'GAN_DAN_THIEU_NHI'
  | 'NHA_SAN_DI_CHUC';

export interface UnifiedPhotoItem {
  id: string;
  code: string;
  title: string;
  yearOrPeriod: string;
  location: string;
  imageUrl: string;
  fallbackImageUrl: string;
  caption: string;
  historicalSignificance?: string;
  localConnectionToTDM?: string;
  citation: string;
  theme: Exclude<PhotoThemeKey, 'ALL'>;
  themeLabel: string;
  officialUrl?: string;
}

const THEME_META: Record<PhotoThemeKey, { label: string; shortLabel: string }> = {
  ALL: { label: 'Tất cả tư liệu ảnh', shortLabel: 'Tất cả' },
  QUE_HUONG_CUU_NUOC: { label: 'Quê hương & Ra đi cứu nước (1890–1930)', shortLabel: 'Quê hương & Cứu nước' },
  CACH_MANG_KHANG_CHIEN: { label: 'Cách mạng & Kháng chiến (1930–1954)', shortLabel: 'Cách mạng & Kháng chiến' },
  GAN_DAN_THIEU_NHI: { label: 'Bác Hồ với Nhân dân & Thiếu nhi', shortLabel: 'Gần dân & Thiếu nhi' },
  NHA_SAN_DI_CHUC: { label: 'Nhà sàn, Thủ bút & Bản Di chúc (1954–1969)', shortLabel: 'Nhà sàn & Di chúc' },
};

const normalizeVi = (text: string) =>
  text
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();

const cleanTitle = (raw: string) => raw.replace(/^\s*\.\s*/, '').trim();

// Tuyển tập 8 bức ảnh đặc sắc độ phân giải cao lưu trữ trực tiếp tại kho ảnh hệ thống
const FEATURED_LOCAL_PHOTOS: UnifiedPhotoItem[] = [
  {
    id: 'local_01',
    code: 'TLH-01',
    title: 'Chân dung Chủ tịch Hồ Chí Minh — Anh hùng giải phóng dân tộc, Danh nhân văn hóa thế giới',
    yearOrPeriod: '1960 – 1969',
    location: 'Thủ đô Hà Nội',
    imageUrl: '/assets/hcm-space/chandungbac.png',
    fallbackImageUrl: '/assets/hcm-space/bac-ho-arch-portal.png',
    caption:
      'Chân dung Chủ tịch Hồ Chí Minh với vầng trán cao rộng, đôi mắt sáng tinh anh và nụ cười hiền hậu, dung dị — biểu tượng cao đẹp của trí tuệ, bản lĩnh và tấm lòng nhân ái Việt Nam.',
    historicalSignificance:
      'Năm 1987, Đại hội đồng UNESCO khóa 24 ra Nghị quyết 24C/18.65 tôn vinh Chủ tịch Hồ Chí Minh là Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam.',
    localConnectionToTDM:
      'Chân dung trang trọng được trưng bày tại các Không gian Văn hóa Hồ Chí Minh ở 26 chi bộ khu phố, trường học và cơ quan trên địa bàn Phường Thủ Dầu Một.',
    citation: 'Kho tư liệu ảnh Không gian Văn hóa Hồ Chí Minh — Phường Thủ Dầu Một (đối chiếu Bảo tàng Hồ Chí Minh).',
    theme: 'NHA_SAN_DI_CHUC',
    themeLabel: THEME_META.NHA_SAN_DI_CHUC.shortLabel,
  },
  {
    id: 'local_02',
    code: 'TLH-02',
    title: 'Chủ tịch Hồ Chí Minh làm việc tại Chiến khu Việt Bắc trong kháng chiến chống Pháp',
    yearOrPeriod: '1947 – 1954',
    location: 'An toàn khu (ATK) Việt Bắc',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    fallbackImageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
    caption:
      'Hình ảnh Bác Hồ giản dị trong bộ quần áo nâu sồng, miệt mài làm việc giữa núi rừng Chiến khu Việt Bắc, cùng Trung ương Đảng lãnh đạo cuộc kháng chiến trường kỳ đi đến thắng lợi Điện Biên Phủ.',
    historicalSignificance:
      'Khắc họa sâu sắc phong cách sống thanh bạch, kiên định vượt mọi gian khổ và tầm nhìn chiến lược của Người trong giai đoạn thử thách nhất của đất nước.',
    citation: 'Tư liệu lịch sử Bảo tàng Hồ Chí Minh & Cục Văn thư và Lưu trữ Nhà nước.',
    theme: 'CACH_MANG_KHANG_CHIEN',
    themeLabel: THEME_META.CACH_MANG_KHANG_CHIEN.shortLabel,
  },
  {
    id: 'local_03',
    code: 'TLH-03',
    title: 'Bác Hồ thăm gia đình người lao động nghèo đêm Giao thừa Tết Nhâm Dần (1962)',
    yearOrPeriod: 'Đêm Giao thừa 1962',
    location: 'Ngõ 16 phố Lý Thái Tổ, Hà Nội',
    imageUrl: '/assets/hcm-space/bac-tham-gia-dinh-ngheo-dem-giao-thua.jpg',
    fallbackImageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
    caption:
      'Đêm Giao thừa Xuân Nhâm Dần 1962, Bác Hồ đến thăm gia đình chị Nguyễn Thị Tín — người gánh nước thuê có bốn con nhỏ ở Hà Nội, ân cần hỏi thăm việc học của các cháu và dặn dò chính quyền chăm lo đời sống người nghèo.',
    historicalSignificance:
      'Bác căn dặn: "Nếu không đến thăm những gia đình khó khăn nhất thì Bác còn thăm ai?". Đây là bài học lớn về tư tưởng trọng dân, gần dân và chính sách an sinh xã hội.',
    localConnectionToTDM:
      'Nguồn cảm hứng trực tiếp cho các mô hình "Xuân nghĩa tình — Tết sẻ chia" và công tác an sinh chăm lo hộ khó khăn tại Phường Thủ Dầu Một.',
    citation: 'Kho tư liệu lịch sử Bảo tàng Hồ Chí Minh & Khu Di tích Phủ Chủ tịch.',
    theme: 'GAN_DAN_THIEU_NHI',
    themeLabel: THEME_META.GAN_DAN_THIEU_NHI.shortLabel,
  },
  {
    id: 'local_04',
    code: 'TLH-04',
    title: 'Bác Hồ với các cháu thiếu nhi quàng khăn đỏ — "Ai yêu nhi đồng bằng Bác Hồ Chí Minh"',
    yearOrPeriod: '1960 – 1965',
    location: 'Phủ Chủ tịch, Hà Nội',
    imageUrl: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
    fallbackImageUrl: '/assets/hcm-space/bac-voi-thieu-nhi-card.jpg',
    caption:
      'Khoảnh khắc ấm áp, trìu mến của Bác Hồ bên các cháu thiếu niên, nhi đồng đeo khăn quàng đỏ — những mầm non tương lai mà Người luôn dành trọn tình yêu thương và 5 điều căn dặn bất hủ.',
    historicalSignificance:
      'Khẳng định triết lý giáo dục "Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người".',
    localConnectionToTDM:
      'Tư liệu trực quan sinh động trong Không gian Văn hóa Hồ Chí Minh tại các trường học và Liên đội thiếu niên trên địa bàn Phường Thủ Dầu Một.',
    citation: 'Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch & Hội đồng Đội Trung ương.',
    theme: 'GAN_DAN_THIEU_NHI',
    themeLabel: THEME_META.GAN_DAN_THIEU_NHI.shortLabel,
  },
  {
    id: 'local_05',
    code: 'TLH-05',
    title: 'Bác Hồ bên ngôi Nhà sàn gỗ giản dị trong Khu Di tích Phủ Chủ tịch',
    yearOrPeriod: '1958 – 1969',
    location: 'Khu Di tích Phủ Chủ tịch, Hà Nội',
    imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
    fallbackImageUrl: '/assets/hcm-space/relic_nha_san.jpg',
    caption:
      'Trong suốt 11 năm cuối đời (1958–1969), Chủ tịch Hồ Chí Minh từ chối ở Phủ Toàn quyền cũ mà chọn sống và làm việc tại ngôi Nhà sàn hai tầng bằng gỗ mộc mạc bên vườn cây, ao cá.',
    historicalSignificance:
      'Hiện thân mẫu mực của đạo đức "Cần, Kiệm, Liêm, Chính, Chí công vô tư" và lối sống hài hòa với thiên nhiên, gần gũi nhân dân.',
    citation: 'Khu Di tích Quốc gia đặc biệt Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch.',
    theme: 'NHA_SAN_DI_CHUC',
    themeLabel: THEME_META.NHA_SAN_DI_CHUC.shortLabel,
  },
  {
    id: 'local_06',
    code: 'TLH-06',
    title: 'Bác Hồ ngồi ghế mây đọc sách, nghiên cứu tài liệu tại vườn Phủ Chủ tịch',
    yearOrPeriod: 'Thập niên 1960',
    location: 'Phủ Chủ tịch, Hà Nội',
    imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
    fallbackImageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
    caption:
      'Hình ảnh Chủ tịch Hồ Chí Minh ngồi trên chiếc ghế mây quen thuộc dưới tán cây xanh, chăm chú đọc báo, nghiên cứu tài liệu và theo dõi sát sao tình hình chiến sự, đời sống nhân dân hai miền Nam – Bắc.',
    historicalSignificance:
      'Tấm gương sáng về tinh thần tự học suốt đời, phong cách làm việc khoa học, sâu sát thực tiễn của người đứng đầu Đảng và Nhà nước.',
    citation: 'Kho ảnh lưu trữ Bảo tàng Hồ Chí Minh.',
    theme: 'NHA_SAN_DI_CHUC',
    themeLabel: THEME_META.NHA_SAN_DI_CHUC.shortLabel,
  },
  {
    id: 'local_07',
    code: 'TLH-07',
    title: 'Bản thảo Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa (02/9/1945)',
    yearOrPeriod: 'Tháng 8 – 02/9/1945',
    location: 'Số 48 Hàng Ngang & Quảng trường Ba Đình, Hà Nội',
    imageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg',
    fallbackImageUrl: '/assets/hcm-space/card-tac-pham.jpg',
    caption:
      'Tư liệu bản thảo Tuyên ngôn Độc lập do Chủ tịch Hồ Chí Minh soạn thảo tại căn phòng gác hai số 48 Hàng Ngang (Hà Nội) cuối tháng 8/1945 và trang trọng tuyên đọc trước quốc dân đồng bào ngày 02/9/1945.',
    historicalSignificance:
      'Văn kiện pháp lý – lịch sử thiêng liêng khẳng định quyền độc lập, tự do bất khả xâm phạm của dân tộc Việt Nam trước toàn thế giới.',
    citation: 'Bảo tàng Hồ Chí Minh & Cục Văn thư và Lưu trữ Nhà nước.',
    theme: 'CACH_MANG_KHANG_CHIEN',
    themeLabel: THEME_META.CACH_MANG_KHANG_CHIEN.shortLabel,
  },
  {
    id: 'local_08',
    code: 'TLH-08',
    title: 'Thủ bút Bản Di chúc thiêng liêng của Chủ tịch Hồ Chí Minh (Bảo vật Quốc gia)',
    yearOrPeriod: '1965 – 1969',
    location: 'Nhà sàn Phủ Chủ tịch, Hà Nội',
    imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
    fallbackImageUrl: '/assets/hcm-space/card-tac-pham.jpg',
    caption:
      'Trang bút tích gốc viết tay có chữ ký của Chủ tịch Hồ Chí Minh trong tài liệu "Tuyệt đối bí mật" (Bản Di chúc) được Người cẩn trọng viết và bổ sung vào dịp sinh nhật các năm 1965–1969.',
    historicalSignificance:
      'Được công nhận là Bảo vật Quốc gia (2012), kết tinh tư tưởng, đạo đức và khát vọng suốt đời của Bác về xây dựng Đảng trong sạch, vững mạnh và đất nước hòa bình, thống nhất, giàu mạnh.',
    citation: 'Cục Lưu trữ Văn phòng Trung ương Đảng & Bảo tàng Hồ Chí Minh.',
    theme: 'NHA_SAN_DI_CHUC',
    themeLabel: THEME_META.NHA_SAN_DI_CHUC.shortLabel,
  },
];

// Ánh xạ 20 ảnh từ 5 Album Bảo tàng Hồ Chí Minh sang định dạng thống nhất
function buildMuseumUnifiedPhotos(): UnifiedPhotoItem[] {
  const albumThemeMap: Record<string, Exclude<PhotoThemeKey, 'ALL'>> = {
    alb_01: 'QUE_HUONG_CUU_NUOC',
    alb_02: 'QUE_HUONG_CUU_NUOC',
    alb_03: 'CACH_MANG_KHANG_CHIEN',
    alb_04: 'CACH_MANG_KHANG_CHIEN',
    alb_05: 'GAN_DAN_THIEU_NHI',
  };

  const result: UnifiedPhotoItem[] = [];
  let seq = FEATURED_LOCAL_PHOTOS.length + 1;

  for (const album of HCM_MUSEUM_PHOTO_ALBUMS) {
    for (const p of album.photos) {
      const theme: Exclude<PhotoThemeKey, 'ALL'> =
        p.id === 'ph_05_02' ? 'NHA_SAN_DI_CHUC' : albumThemeMap[album.id] || 'CACH_MANG_KHANG_CHIEN';
      const safeFallback =
        p.fallbackImageUrl && !p.fallbackImageUrl.startsWith('/images/')
          ? p.fallbackImageUrl
          : '/assets/hcm-space/chandungbac.png';

      result.push({
        id: p.id,
        code: `BTHCM-${String(seq).padStart(2, '0')}`,
        title: cleanTitle(p.title),
        yearOrPeriod: p.yearOrPeriod,
        location: p.location,
        imageUrl: p.imageUrl,
        fallbackImageUrl: safeFallback,
        caption: p.caption,
        historicalSignificance: p.historicalSignificance,
        localConnectionToTDM: p.localConnectionToTDM,
        citation: p.citation,
        theme,
        themeLabel: THEME_META[theme].shortLabel,
        officialUrl: album.officialBthcmUrl,
      });
      seq += 1;
    }
  }
  return result;
}

const CURATED_PHOTOS_ALL: UnifiedPhotoItem[] = [...FEATURED_LOCAL_PHOTOS, ...buildMuseumUnifiedPhotos()];

export const HcmPhotoArchiveView: React.FC = () => {
  const [collectionTab, setCollectionTab] = useState<'CURATED' | 'EXHIBITION_117'>('CURATED');
  const [themeFilter, setThemeFilter] = useState<PhotoThemeKey>('ALL');
  const [phaseFilter, setPhaseFilter] = useState<number>(0); // 0 = Tất cả 117 ảnh
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [approvedCommunityPhotos, setApprovedCommunityPhotos] = useState<CuratedPhotoSubmissionDto[]>([]);
  const [cmsModalOpen, setCmsModalOpen] = useState(false);
  const [correctionOpen, setCorrectionOpen] = useState(false);

  const loadApprovedPhotos = () => {
    void fetchCuratedPhotoSubmissions('APPROVED').then(setApprovedCommunityPhotos);
  };

  useEffect(() => {
    loadApprovedPhotos();
  }, []);

  const allCuratedPhotos = useMemo<UnifiedPhotoItem[]>(() => {
    const dynamicItems: UnifiedPhotoItem[] = approvedCommunityPhotos.map((p) => ({
      id: p.id,
      code: p.code,
      title: p.title,
      yearOrPeriod: p.yearOrPeriod,
      location: p.location,
      imageUrl: p.imageUrl,
      fallbackImageUrl: '/assets/hcm-space/chandungbac.png',
      caption: p.caption,
      historicalSignificance: p.historicalSignificance,
      localConnectionToTDM: p.localConnectionToTDM || `Đã thẩm định nguồn 5,0/5,0 bởi ${p.verifiedBy || 'Ban Tuyên giáo Phường'}`,
      citation: p.citation,
      theme: p.theme,
      themeLabel: THEME_META[p.theme]?.shortLabel || 'Đã thẩm định 5,0/5,0',
    }));
    return [...dynamicItems, ...CURATED_PHOTOS_ALL];
  }, [approvedCommunityPhotos]);

  // Tập ảnh hiển thị hiện tại (phục vụ Lightbox Next / Prev)
  const visiblePhotos: UnifiedPhotoItem[] = useMemo(() => {
    const q = normalizeVi(searchQuery);

    if (collectionTab === 'CURATED') {
      return allCuratedPhotos.filter((item) => {
        if (themeFilter !== 'ALL' && item.theme !== themeFilter) return false;
        if (!q) return true;
        const haystack = normalizeVi(
          `${item.code} ${item.title} ${item.yearOrPeriod} ${item.location} ${item.caption} ${item.historicalSignificance || ''} ${item.citation}`
        );
        return haystack.includes(q);
      });
    }

    // Triển lãm 117 ảnh lịch sử
    return EXHIBITION_117_PHOTOS.filter((item) => {
      if (phaseFilter !== 0 && item.phaseId !== phaseFilter) return false;
      if (!q) return true;
      const haystack = normalizeVi(`${item.code} ${item.title} ${item.phaseName}`);
      return haystack.includes(q);
    }).map((p) => {
      const phase = EXHIBITION_PHASES_9.find((ph) => ph.phaseId === p.phaseId);
      const cleaned = cleanTitle(p.title);
      return {
        id: `ex117_${p.id}`,
        code: p.code,
        title: cleaned,
        yearOrPeriod: phase?.period || '1890 – Nay',
        location: phase ? `Giai đoạn ${phase.phaseId}: ${phase.title}` : p.phaseName,
        imageUrl: p.imageUrl,
        fallbackImageUrl: '/assets/hcm-space/chandungbac.png',
        caption: cleaned,
        historicalSignificance: phase?.description,
        citation: `Triển lãm ảnh "Việt Nam đẹp nhất có tên Bác Hồ" (Mã ảnh ${p.code}) — Trung tâm Chuyển đổi số TP.HCM & Bảo tàng Hồ Chí Minh.`,
        theme:
          p.phaseId <= 4
            ? 'QUE_HUONG_CUU_NUOC'
            : p.phaseId <= 6
              ? 'CACH_MANG_KHANG_CHIEN'
              : p.phaseId === 7
                ? 'GAN_DAN_THIEU_NHI'
                : 'NHA_SAN_DI_CHUC',
        themeLabel: `GĐ ${p.phaseId} (${phase?.period || ''})`,
      };
    });
  }, [collectionTab, themeFilter, phaseFilter, searchQuery, allCuratedPhotos]);

  const activePhoto = selectedIndex !== null ? visiblePhotos[selectedIndex] || null : null;

  const stopSpeech = () => {
    hcmVoiceService.stop();
    setSpeakingId(null);
  };

  useEffect(() => {
    return () => {
      hcmVoiceService.stop();
    };
  }, []);

  // Điều hướng bàn phím trong Lightbox (←, →, Esc)
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopSpeech();
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        stopSpeech();
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % visiblePhotos.length));
      } else if (e.key === 'ArrowLeft') {
        stopSpeech();
        setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visiblePhotos.length]);

  const handleCopyCaption = (photo: UnifiedPhotoItem) => {
    const formatted = `[${photo.code}] ${photo.title} (${photo.yearOrPeriod} — ${photo.location}).\nGhi chú: ${photo.caption}\nNguồn: ${photo.citation}`;
    navigator.clipboard?.writeText(formatted);
    setCopiedId(photo.id);
    setTimeout(() => setCopiedId((curr) => (curr === photo.id ? null : curr)), 2000);
  };

  const handleToggleSpeak = (photo: UnifiedPhotoItem) => {
    if (speakingId === photo.id) {
      stopSpeech();
      return;
    }
    stopSpeech();
    setSpeakingId(photo.id);
    const script = `${photo.title}. Thời gian: ${photo.yearOrPeriod}. ${photo.caption}${
      photo.historicalSignificance ? ` Ý nghĩa lịch sử: ${photo.historicalSignificance}` : ''
    }`;
    hcmVoiceService.speak(
      script,
      () => setSpeakingId((curr) => (curr === photo.id ? null : curr)),
      () => setSpeakingId((curr) => (curr === photo.id ? null : curr))
    );
  };

  const totalPhotoCount = allCuratedPhotos.length + EXHIBITION_117_PHOTOS.length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* HERO BANNER CHUYÊN MỤC TƯ LIỆU HÌNH ẢNH */}
      <section className="rounded-3xl border-2 border-[#E5D3B2] bg-gradient-to-br from-[#FFFDF9] via-[#FAF5EA] to-rose-50/50 p-5 sm:p-7 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#751D2C] px-3 py-1 text-[11px] font-bold text-amber-200 shadow-2xs">
                <Camera className="h-3.5 w-3.5" />
                CHUYÊN MỤC TƯ LIỆU HÌNH ẢNH CHỦ TỊCH HỒ CHÍ MINH
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5" />
                Chuẩn hóa nguồn gốc &amp; chú thích 5,0/5,0
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-black text-[#5B1522] leading-tight">
              Kho Tư Liệu Hình Ảnh Về Bác Hồ Qua Các Thời Kỳ Lịch Sử
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Lưu giữ <strong>{totalPhotoCount} tư liệu ảnh lịch sử</strong> chân thực về cuộc đời, sự nghiệp cách mạng, phong cách sống giản dị và tình cảm sâu nặng của Chủ tịch Hồ Chí Minh — mỗi bức ảnh đều đi kèm <strong>ghi chú bối cảnh, mốc thời gian, ý nghĩa lịch sử và nguồn trích dẫn chính thống</strong> phục vụ nghiên cứu, tuyên truyền và sinh hoạt Chi bộ.
            </p>
          </div>

          {/* 3 Thẻ thống kê nhanh */}
          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="rounded-2xl border border-[#E5D3B2] bg-white/90 px-3.5 py-3 text-center shadow-2xs">
              <p className="font-serif text-xl sm:text-2xl font-black text-[#751D2C]">{allCuratedPhotos.length}</p>
              <p className="text-[10.5px] font-bold text-slate-600 mt-0.5">Ảnh chú thích sâu</p>
            </div>
            <div className="rounded-2xl border border-[#E5D3B2] bg-white/90 px-3.5 py-3 text-center shadow-2xs">
              <p className="font-serif text-xl sm:text-2xl font-black text-amber-700">{EXHIBITION_117_PHOTOS.length}</p>
              <p className="text-[10.5px] font-bold text-slate-600 mt-0.5">Triển lãm 9 GĐ</p>
            </div>
            <div className="rounded-2xl border border-[#E5D3B2] bg-white/90 px-3.5 py-3 text-center shadow-2xs">
              <p className="font-serif text-xl sm:text-2xl font-black text-emerald-700">100%</p>
              <p className="text-[10.5px] font-bold text-slate-600 mt-0.5">Có ghi chú &amp; nguồn</p>
            </div>
          </div>
        </div>

        {/* Bộ chuyển 2 bộ sưu tập + Ô tìm kiếm */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-[#E5D3B2]/70">
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-white/90 p-1.5 border border-[#E5D3B2]">
            <button
              type="button"
              onClick={() => {
                setCollectionTab('CURATED');
                setSelectedIndex(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                collectionTab === 'CURATED'
                  ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                  : 'text-slate-700 hover:bg-rose-50 hover:text-rose-900'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Tuyển tập tiêu biểu &amp; chú thích chuyên sâu ({allCuratedPhotos.length})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setCollectionTab('EXHIBITION_117');
                setSelectedIndex(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                collectionTab === 'EXHIBITION_117'
                  ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                  : 'text-slate-700 hover:bg-rose-50 hover:text-rose-900'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Triển lãm 117 ảnh lịch sử (1890–Nay)</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 flex-1 max-w-xl justify-end">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedIndex(null);
                }}
                placeholder="Tìm ảnh theo sự kiện, địa danh, năm (VD: Pác Bó, 1945, thiếu nhi, Di chúc)..."
                className="w-full rounded-xl border border-[#E5D3B2] bg-white pl-10 pr-4 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#751D2C]/30 focus:border-[#751D2C]"
              />
            </div>
            <button
              type="button"
              onClick={() => setCmsModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 px-3.5 py-2 text-xs font-bold text-amber-950 cursor-pointer shrink-0 shadow-2xs"
            >
              <ImagePlus className="h-3.5 w-3.5 text-[#751D2C]" />
              <span>Gửi &amp; Duyệt ảnh CMS</span>
            </button>
          </div>
        </div>
      </section>

      {/* THANH LỌC CHỦ ĐỀ / GIAI ĐOẠN */}
      {collectionTab === 'CURATED' ? (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs">
          <span className="text-xs font-bold text-slate-500 mr-1">Chủ đề:</span>
          {(Object.keys(THEME_META) as PhotoThemeKey[]).map((key) => {
            const count =
              key === 'ALL'
                ? allCuratedPhotos.length
                : allCuratedPhotos.filter((item) => item.theme === key).length;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setThemeFilter(key);
                  setSelectedIndex(null);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  themeFilter === key
                    ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                    : 'bg-rose-50/70 text-slate-700 hover:bg-rose-100'
                }`}
              >
                {THEME_META[key].shortLabel} ({count})
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs">
            <span className="text-xs font-bold text-slate-500 mr-1">Giai đoạn:</span>
            <button
              type="button"
              onClick={() => {
                setPhaseFilter(0);
                setSelectedIndex(null);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                phaseFilter === 0
                  ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-amber-50'
              }`}
            >
              Tất cả ({EXHIBITION_117_PHOTOS.length})
            </button>
            {EXHIBITION_PHASES_9.map((phase) => (
              <button
                key={phase.phaseId}
                type="button"
                onClick={() => {
                  setPhaseFilter(phase.phaseId);
                  setSelectedIndex(null);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  phaseFilter === phase.phaseId
                    ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-amber-50'
                }`}
              >
                GĐ {phase.phaseId} ({phase.period})
              </button>
            ))}
          </div>

          {phaseFilter !== 0 &&
            (() => {
              const cur = EXHIBITION_PHASES_9.find((ph) => ph.phaseId === phaseFilter);
              if (!cur) return null;
              return (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#751D2C]">
                      Giai đoạn {cur.phaseId}: {cur.title} ({cur.period})
                    </h3>
                    <span className="text-xs font-bold text-amber-900">{visiblePhotos.length} ảnh phù hợp</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{cur.description}</p>
                </div>
              );
            })()}
        </div>
      )}

      {/* THÔNG TIN KẾT QUẢ */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1">
        <p>
          Đang hiển thị <strong className="text-[#751D2C]">{visiblePhotos.length}</strong> tư liệu ảnh
          {searchQuery.trim() ? (
            <>
              {' '}
              cho từ khóa <strong>“{searchQuery.trim()}”</strong>
            </>
          ) : null}
          . Bấm vào từng ảnh để xem phóng to, đọc trọn ghi chú và nghe thuyết minh.
        </p>
        {searchQuery.trim() && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-xs font-bold text-rose-800 hover:underline cursor-pointer"
          >
            Xóa bộ lọc tìm kiếm
          </button>
        )}
      </div>

      {/* LƯỚI TƯ LIỆU HÌNH ẢNH KÈM GHI CHÚ */}
      {visiblePhotos.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-rose-200 bg-white p-10 text-center space-y-2">
          <ImageIcon className="h-10 w-10 text-rose-300 mx-auto" />
          <p className="text-sm font-bold text-slate-800">Không tìm thấy tư liệu ảnh phù hợp.</p>
          <p className="text-xs text-slate-500">
            Hãy thử từ khóa ngắn gọn hơn như “Bến Nhà Rồng”, “Pác Bó”, “Điện Biên”, “Thiếu nhi” hoặc “Di chúc”.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {visiblePhotos.map((photo, idx) => (
            <article
              key={photo.id}
              className="rounded-2xl border border-[#E5D3B2]/90 bg-white overflow-hidden shadow-2xs hover:shadow-lg hover:border-[#751D2C]/60 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Khung ảnh */}
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="relative block w-full h-52 bg-slate-100 overflow-hidden text-left cursor-pointer"
                  aria-label={`Xem phóng to ảnh: ${photo.title}`}
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.dataset.fallbackApplied === '1') return;
                      img.dataset.fallbackApplied = '1';
                      img.src = photo.fallbackImageUrl;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10 opacity-85 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute top-2.5 left-2.5 rounded-lg bg-[#751D2C]/90 backdrop-blur-xs px-2 py-0.5 text-[10px] font-black text-amber-200 shadow-xs">
                    {photo.code}
                  </span>
                  <span className="absolute top-2.5 right-2.5 rounded-lg bg-black/55 backdrop-blur-xs px-2 py-0.5 text-[10px] font-bold text-white">
                    {photo.yearOrPeriod}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-white/90 px-2 py-1 text-[10.5px] font-bold text-[#751D2C] shadow-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="h-3 w-3" /> Xem lớn
                  </span>
                </button>

                {/* Tiêu đề & Ghi chú ngay dưới ảnh */}
                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-amber-800">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{photo.location}</span>
                  </div>
                  <h3
                    onClick={() => setSelectedIndex(idx)}
                    className="font-serif text-sm font-bold text-slate-900 group-hover:text-[#751D2C] leading-snug line-clamp-2 cursor-pointer"
                  >
                    {photo.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    <span className="font-semibold text-slate-800">Ghi chú: </span>
                    {photo.caption}
                  </p>
                </div>
              </div>

              {/* Thanh tác vụ dưới thẻ */}
              <div className="px-4 py-2.5 border-t border-slate-100 bg-[#FAF8F3] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="text-[11px] font-bold text-[#751D2C] hover:underline cursor-pointer"
                >
                  Đọc chi tiết →
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleToggleSpeak(photo)}
                    title={speakingId === photo.id ? 'Dừng đọc thuyết minh' : 'Nghe thuyết minh ghi chú'}
                    className={`p-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                      speakingId === photo.id
                        ? 'border-rose-300 bg-rose-100 text-rose-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-amber-400 hover:text-[#751D2C]'
                    }`}
                  >
                    {speakingId === photo.id ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyCaption(photo)}
                    title="Sao chép chú thích chuẩn nguồn"
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 bg-white text-[10.5px] font-bold text-slate-700 hover:border-amber-400 hover:text-[#751D2C] cursor-pointer"
                  >
                    {copiedId === photo.id ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span className="text-emerald-700">Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Chú thích</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* CHÚ DẪN BẢO ĐẢM ĐỘ CHÍNH XÁC TƯ LIỆU */}
      <section className="rounded-2xl border border-amber-200/80 bg-[#FFFDF8] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700">
        <div className="flex items-start gap-2.5">
          <BookOpen className="h-4 w-4 text-[#751D2C] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Nguồn đối chiếu chính thống:</strong> Toàn bộ hình ảnh và ghi chú được tổng hợp, đối chiếu từ{' '}
            <em>Bảo tàng Hồ Chí Minh (baotanghochiminh.vn)</em>, <em>Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch</em>,{' '}
            <em>Cục Văn thư và Lưu trữ Nhà nước</em> và <em>Bộ Triển lãm ảnh Trung tâm Chuyển đổi số TP.HCM</em>, đáp ứng yêu cầu chuẩn xác tư liệu (5,0/5,0) theo Dự thảo Bộ tiêu chí đánh giá Không gian văn hóa Hồ Chí Minh TP.HCM.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setCorrectionOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 px-3.5 py-2 text-xs font-bold text-amber-950 cursor-pointer"
          >
            <span>Đính chính nguồn ảnh</span>
          </button>
          <a
            href="https://baotanghochiminh.vn/hinh-anh.htm"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#751D2C]/30 bg-white px-3.5 py-2 text-xs font-bold text-[#751D2C] hover:bg-rose-50 shrink-0"
          >
            <span>Kho ảnh Bảo tàng HCM</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* MODAL LIGHTBOX PHÓNG TO & ĐỌC GHI CHÚ ĐẦY ĐỦ */}
      {activePhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[90] bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-lightbox-title"
          onClick={() => {
            stopSpeech();
            setSelectedIndex(null);
          }}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-amber-300/60 grid grid-cols-1 lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Nút đóng */}
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setSelectedIndex(null);
              }}
              aria-label="Đóng cửa sổ xem ảnh"
              className="absolute top-3 right-3 z-20 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white p-2 cursor-pointer shadow-md"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Cột trái: Ảnh phóng to + nút Trước / Sau */}
            <div className="lg:col-span-7 bg-slate-950 flex flex-col items-center justify-center relative min-h-[300px] sm:min-h-[420px] p-4">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-lg"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.dataset.fallbackApplied === '1') return;
                  img.dataset.fallbackApplied = '1';
                  img.src = activePhoto.fallbackImageUrl;
                }}
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeech();
                      setSelectedIndex((selectedIndex - 1 + visiblePhotos.length) % visiblePhotos.length);
                    }}
                    aria-label="Ảnh trước"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 hover:bg-white/30 text-white p-2.5 backdrop-blur-xs cursor-pointer transition"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeech();
                      setSelectedIndex((selectedIndex + 1) % visiblePhotos.length);
                    }}
                    aria-label="Ảnh tiếp theo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 hover:bg-white/30 text-white p-2.5 backdrop-blur-xs cursor-pointer transition"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <div className="mt-3 flex items-center gap-3 text-[11px] font-semibold text-slate-300">
                <span>
                  Ảnh {selectedIndex + 1} / {visiblePhotos.length}
                </span>
                <span>·</span>
                <span>Phím ← / → để chuyển ảnh</span>
              </div>
            </div>

            {/* Cột phải: Ghi chú lịch sử, ý nghĩa & nguồn */}
            <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4 bg-[#FFFDF9]">
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center gap-2 pr-8">
                  <span className="rounded-lg bg-[#751D2C] px-2.5 py-0.5 text-[11px] font-black text-amber-200">
                    {activePhoto.code}
                  </span>
                  <span className="rounded-lg bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-950">
                    {activePhoto.themeLabel}
                  </span>
                </div>

                <h3 id="photo-lightbox-title" className="font-serif text-lg sm:text-xl font-black text-[#5B1522] leading-snug">
                  {activePhoto.title}
                </h3>

                <div className="flex flex-wrap gap-3 text-xs text-slate-600 border-y border-[#E5D3B2]/80 py-2.5">
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <Calendar className="h-3.5 w-3.5 text-[#751D2C]" />
                    {activePhoto.yearOrPeriod}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <MapPin className="h-3.5 w-3.5 text-[#751D2C]" />
                    {activePhoto.location}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-black uppercase tracking-wider text-[#751D2C]">
                    Ghi chú tư liệu ảnh
                  </p>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">{activePhoto.caption}</p>
                </div>

                {activePhoto.historicalSignificance && (
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3 space-y-1">
                    <p className="text-[11px] font-black uppercase text-amber-900">Giá trị &amp; ý nghĩa lịch sử</p>
                    <p className="text-xs text-slate-700 leading-relaxed">{activePhoto.historicalSignificance}</p>
                  </div>
                )}

                {activePhoto.localConnectionToTDM && (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-3 space-y-1">
                    <p className="text-[11px] font-black uppercase text-rose-900">
                      Liên hệ thực tiễn tại Phường Thủ Dầu Một
                    </p>
                    <p className="text-xs text-rose-950 leading-relaxed">{activePhoto.localConnectionToTDM}</p>
                  </div>
                )}

                <div className="text-[11px] text-slate-500 pt-1">
                  <strong>Nguồn trích dẫn:</strong> {activePhoto.citation}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E5D3B2]/70">
                <button
                  type="button"
                  onClick={() => handleToggleSpeak(activePhoto)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#751D2C] hover:bg-[#5B1522] px-3.5 py-2 text-xs font-bold text-amber-200 cursor-pointer shadow-xs"
                >
                  {speakingId === activePhoto.id ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  <span>{speakingId === activePhoto.id ? 'Dừng đọc' : 'Nghe thuyết minh'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyCaption(activePhoto)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 cursor-pointer"
                >
                  {copiedId === activePhoto.id ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedId === activePhoto.id ? 'Đã sao chép chú thích' : 'Sao chép chú thích'}</span>
                </button>
                {activePhoto.officialUrl && (
                  <a
                    href={activePhoto.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 px-3 py-2 text-xs font-bold text-amber-950"
                  >
                    <span>Nguồn gốc</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal CMS Quản trị & Thẩm định Ảnh 2 bước */}
      <HcmPhotoCmsModal
        isOpen={cmsModalOpen}
        onClose={() => setCmsModalOpen(false)}
        onPhotosChanged={loadApprovedPhotos}
      />
      <HcmContentCorrectionModal
        isOpen={correctionOpen}
        onClose={() => setCorrectionOpen(false)}
        defaultTargetTitle="Chuyên mục Tư liệu hình ảnh Bác Hồ"
        defaultTargetType="PHOTO"
      />
    </div>
  );
};
