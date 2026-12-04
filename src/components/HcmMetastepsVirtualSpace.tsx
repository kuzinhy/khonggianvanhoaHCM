import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Box,
  Compass,
  Volume2,
  VolumeX,
  RotateCw,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  Info,
  ChevronLeft,
  ChevronRight,
  Footprints,
  Eye,
  Camera,
  Layers,
  Sparkles,
  Award,
  Film,
  X,
  Search,
  BookOpen,
  MapPin,
  Flame,
  CheckCircle2,
  Heart,
  Sun
} from 'lucide-react';
import { hcmSfx } from '../services/hcmSoundEffects';
import { hcmVoiceService } from '../services/hcmVoiceService';
import { HoaSenIcon, DongSonDrumIcon } from './TraditionalMotifs';

// Danh sách các điểm neo bước chân (Teleport Hotspots) trong không gian 3D
export interface VrWaypoint {
  id: string;
  name: string;
  wing: 'FOYER' | 'TREASURES' | 'WING_1' | 'WING_2' | 'WING_3' | 'WING_4' | 'WING_5' | 'WING_TDM';
  xPercent: number; // 0 -> 100%
  yPercent: number; // 0 -> 100%
  camPan: number;   // -30 -> 30 deg
  camTilt: number;  // -10 -> 10 deg
  camZoom: number;  // 1.0 -> 1.8
  description: string;
}

export const VR_WAYPOINTS: VrWaypoint[] = [
  {
    id: 'wp_foyer',
    name: 'Gian Khánh Tiết & Bàn Thờ Tưởng Niệm Bác Hồ',
    wing: 'FOYER',
    xPercent: 50,
    yPercent: 74,
    camPan: 0,
    camTilt: 0,
    camZoom: 1.15,
    description: 'Nơi tưởng niệm trang nghiêm với 2 cột khẩu hiệu đỏ chữ vàng, cờ Đảng, cờ Tổ quốc, chân dung Chủ tịch Hồ Chí Minh và ban thờ dâng hoa sen.'
  },
  {
    id: 'wp_treasures',
    name: 'Bục Trưng Bày 5 Bảo Vật Quốc Gia Của Bác',
    wing: 'TREASURES',
    xPercent: 50,
    yPercent: 62,
    camPan: 0,
    camTilt: -4,
    camZoom: 1.25,
    description: 'Bục vát kính trung tâm lưu giữ 5 Bảo vật Quốc gia của Bác: Đường Kách mệnh (1927), Nhật ký trong tù (1942-1943), Lời kêu gọi 1946, Lời kêu gọi 1966 và Bản Di chúc (1969).'
  },
  {
    id: 'wp_wing1',
    name: 'Cánh 1: 1890 – 1911 (Quê Hương & Thời Niên Thiếu)',
    wing: 'WING_1',
    xPercent: 15,
    yPercent: 64,
    camPan: 20,
    camTilt: 2,
    camZoom: 1.25,
    description: 'Làng Sen quê cha, Làng Hoàng Trù quê mẹ, kinh thành Huế và mái trường Dục Thanh Phan Thiết nuôi dưỡng chí lớn cứu nước.'
  },
  {
    id: 'wp_wing2',
    name: 'Cánh 2: 1911 – 1930 (Bến Nhà Rồng & Hành Trình 5 Châu)',
    wing: 'WING_2',
    xPercent: 26,
    yPercent: 52,
    camPan: 12,
    camTilt: 1,
    camZoom: 1.25,
    description: 'Bến cảng Nhà Rồng ngày 05/6/1911, tàu Amiral Latouche-Tréville, Bản Yêu sách 1919, Luận cương Lênin và thành lập Đảng 03/02/1930.'
  },
  {
    id: 'wp_wing3',
    name: 'Cánh 3: 1930 – 1945 (Pác Bó & Tuyên Ngôn Độc Lập)',
    wing: 'WING_3',
    xPercent: 38,
    yPercent: 44,
    camPan: 5,
    camTilt: 1,
    camZoom: 1.25,
    description: 'Bác Hồ trở về Pác Bó mùa xuân 1941, Cách mạng Tháng Tám thành công và ngày 02/9/1945 đọc Bản Tuyên ngôn Độc lập tại Ba Đình.'
  },
  {
    id: 'wp_wing4',
    name: 'Cánh 4: 1945 – 1954 (Toàn Quốc Kháng Chiến & Điện Biên Phủ)',
    wing: 'WING_4',
    xPercent: 62,
    yPercent: 44,
    camPan: -5,
    camTilt: 1,
    camZoom: 1.25,
    description: 'Lời kêu gọi toàn quốc kháng chiến 1946, chiến khu Việt Bắc, đỉnh cao là Chiến thắng Điện Biên Phủ 1954 lừng lẫy địa cầu.'
  },
  {
    id: 'wp_wing5',
    name: 'Cánh 5: 1954 – 1969 (Vì Miền Nam Ruột Thịt & Bản Di Chúc)',
    wing: 'WING_5',
    xPercent: 74,
    yPercent: 52,
    camPan: -12,
    camTilt: 1,
    camZoom: 1.25,
    description: 'Tất cả vì miền Nam ruột thịt, Lời kêu gọi chống Mỹ 1966 và Bản Di chúc lịch sử muôn vàn tình thân yêu để lại cho mai sau.'
  },
  {
    id: 'wp_wing_tdm',
    name: 'Cánh 6: Di Sản Đất Thủ & Nhà Việc Phú Cường',
    wing: 'WING_TDM',
    xPercent: 85,
    yPercent: 64,
    camPan: -20,
    camTilt: 2,
    camZoom: 1.25,
    description: 'Di tích lịch sử Nhà việc Phú Cường, truyền thống cách mạng Đất Thủ và phong trào học tập, làm theo tư tưởng, đạo đức, phương pháp, phong cách Bác Hồ.'
  }
];

// Danh mục tài liệu / hiện vật trưng bày trên bục trung tâm và trên vách
export interface VrExhibitItem {
  id: string;
  title: string;
  period: string;
  location: string;
  type: 'DOCUMENT' | 'ARTIFACT' | 'MEDIA';
  summary: string;
  details: string[];
  imageUrl: string;
  audioGuideText: string;
}

export const VR_EXHIBITS: VrExhibitItem[] = [
  {
    id: 'ex_duong_kach_menh',
    title: 'Đường Kách Mệnh (1927) · Bảo Vật Quốc Gia',
    period: 'Năm 1927',
    location: 'Bục 5 Bảo Vật Quốc Gia Trung Tâm',
    type: 'DOCUMENT',
    summary: 'Tập bài giảng huấn luyện cán bộ cách mạng tại Quảng Châu, chuẩn bị về tư tưởng và tổ chức cho việc thành lập Đảng Cộng sản Việt Nam.',
    details: [
      'Công nhận Bảo vật Quốc gia theo Quyết định số 1426/QĐ-TTg của Thủ tướng Chính phủ.',
      'Mở đầu bằng bài học về "Tư cách một người kách mệnh" với 23 điều rèn luyện.',
      'Khẳng định: "Cách mệnh trước hết phải có đảng cách mệnh, để trong thì vận động và tổ chức dân chúng, ngoài thì liên lạc với dân tộc bị áp bức".'
    ],
    imageUrl: '/assets/hcm-space/card-tac-pham.jpg',
    audioGuideText: 'Tác phẩm Đường Kách mệnh do lãnh tụ Nguyễn Ái Quốc biên soạn và xuất bản năm 1927 tại Quảng Châu, Trung Quốc. Đây là cuốn sách lý luận gối đầu giường của các thế hệ cách mạng Việt Nam tiền bối.'
  },
  {
    id: 'ex_nhat_ky_trong_tu',
    title: 'Nhật Ký Trong Tù (1942 - 1943) · Bảo Vật Quốc Gia',
    period: '1942 – 1943',
    location: 'Bục 5 Bảo Vật Quốc Gia Trung Tâm',
    type: 'DOCUMENT',
    summary: 'Tập nhật ký thơ chữ Hán gồm 133 bài thơ được Bác sáng tác trong hơn một năm bị chính quyền Tưởng Giới Thạch giam cầm đày ải.',
    details: [
      'Công nhận Bảo vật Quốc gia theo Quyết định số 1426/QĐ-TTg của Thủ tướng Chính phủ.',
      'Tập thơ thể hiện tinh thần lạc quan cách mạng, ý chí thép và lòng nhân ái bao la.',
      '"Thân thể ở trong lao / Tinh thần ở ngoài lao / Muốn nên sự nghiệp lớn / Tinh thần càng phải cao".'
    ],
    imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
    audioGuideText: 'Nhật ký trong tù là bảo vật quốc gia vô giá, kết tinh tâm hồn lớn, trí tuệ lớn và bản lĩnh kiên cường của một bậc đại nhân, đại trí, đại dũng Hồ Chí Minh.'
  },
  {
    id: 'ex_loi_keu_goi_1946',
    title: 'Lời Kêu Gọi Toàn Quốc Kháng Chiến (19/12/1946) · Bảo Vật Quốc Gia',
    period: '19/12/1946',
    location: 'Bục 5 Bảo Vật Quốc Gia Trung Tâm',
    type: 'DOCUMENT',
    summary: 'Lời hịch cứu quốc thiêng liêng do Chủ tịch Hồ Chí Minh soạn thảo tại làng Vạn Phúc, Hà Đông, mở đầu cho 9 năm kháng chiến trường kỳ thắng lợi.',
    details: [
      'Công nhận Bảo vật Quốc gia theo Quyết định số 1426/QĐ-TTg của Thủ tướng Chính phủ.',
      '"Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ!".',
      'Động viên toàn dân tộc: "Bất kỳ đàn ông, đàn bà, bất kỳ người già, người trẻ, không chia tôn giáo, đảng phái, dân tộc. Hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp để cứu Tổ quốc".'
    ],
    imageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg',
    audioGuideText: 'Lời kêu gọi toàn quốc kháng chiến đêm ngày 19 tháng 12 năm 1946 là bản tuyên ngôn bất hủ hun đúc ý chí quật cường của cả dân tộc quyết tử để Tổ quốc quyết sinh.'
  },
  {
    id: 'ex_loi_keu_goi_1966',
    title: 'Lời Kêu Gọi Đồng Bào & Chiến Sĩ Cả Nước (17/7/1966) · Bảo Vật Quốc Gia',
    period: '17/7/1966',
    location: 'Bục 5 Bảo Vật Quốc Gia Trung Tâm',
    type: 'DOCUMENT',
    summary: 'Chân lý bất hủ "Không có gì quý hơn độc lập, tự do" được vang lên giữa những năm tháng đế quốc Mỹ leo thang ném bom phá hoại miền Bắc.',
    details: [
      'Công nhận Bảo vật Quốc gia theo Quyết định số 1426/QĐ-TTg của Thủ tướng Chính phủ.',
      '"Chiến tranh có thể kéo dài 5 năm, 10 năm, 20 năm hoặc lâu hơn nữa... Song, nhân dân Việt Nam quyết không sợ! Không có gì quý hơn độc lập, tự do!".',
      'Khẳng định niềm tin chắc chắn: "Đến ngày thắng lợi, nhân dân ta sẽ xây dựng lại đất nước ta đàng hoàng hơn, to đẹp hơn!".'
    ],
    imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
    audioGuideText: 'Lời kêu gọi ngày 17 tháng 7 năm 1966 của Bác Hồ với chân lý Không có gì quý hơn độc lập tự do là ngọn đuốc soi đường và nguồn cổ vũ vĩ đại cho toàn quân, toàn dân ta vượt qua mọi hy sinh để đi đến ngày toàn thắng.'
  },
  {
    id: 'ex_di_chuc',
    title: 'Bản Di Chúc Lịch Sử Của Bác Hồ (1965 - 1969) · Bảo Vật Quốc Gia',
    period: '1965 – 1969',
    location: 'Bục 5 Bảo Vật Quốc Gia Trung Tâm',
    type: 'DOCUMENT',
    summary: 'Bảo vật quốc gia thiêng liêng kết tinh tư tưởng, đạo đức, tâm hồn trong sáng và niềm tin tất thắng của Người để lại cho toàn Đảng, toàn dân.',
    details: [
      'Công nhận Bảo vật Quốc gia theo Quyết định số 1426/QĐ-TTg của Thủ tướng Chính phủ.',
      'Gồm các bản viết tay và đánh máy chỉnh sửa các năm 1965, 1968, 1969.',
      'Dặn dò tỉ mỉ về xây dựng Đảng trong sạch, vững mạnh, bồi dưỡng thế hệ cách mạng cho đời sau, chăm lo đời sống nhân dân lao động.'
    ],
    imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
    audioGuideText: 'Di chúc của Chủ tịch Hồ Chí Minh là văn kiện lịch sử vô giá, một công trình lý luận xuất sắc về xây dựng Đảng và con đường đi lên của dân tộc Việt Nam.'
  },
  {
    id: 'ex_tuyen_ngon',
    title: 'Bản Thảo Tuyên Ngôn Độc Lập (02/9/1945)',
    period: 'Năm 1945',
    location: 'Cánh 3: Khai Sinh Nước Việt Nam Dân Chủ Cộng Hòa',
    type: 'DOCUMENT',
    summary: 'Văn kiện lịch sử bất hủ do Chủ tịch Hồ Chí Minh soạn thảo tại căn gác số 48 Hàng Ngang, khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    details: [
      'Trưng bày bản in nguyên gốc khổ lớn kèm bút tích chỉ đạo của Người.',
      'Khẳng định quyền con người thiêng liêng gắn liền với quyền độc lập tự do của mọi dân tộc.',
      '"Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do độc lập!".'
    ],
    imageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg',
    audioGuideText: 'Bản Tuyên ngôn Độc lập ngày 2 tháng 9 năm 1945 đã mở ra một kỷ nguyên mới trong lịch sử dân tộc: kỷ nguyên độc lập, tự do và chủ nghĩa xã hội.'
  },
  {
    id: 'ex_tau_latouche',
    title: 'Tàu Amiral Latouche-Tréville & Bến Cảng Nhà Rồng (1911)',
    period: 'Ngày 05/6/1911',
    location: 'Cánh 2: Vượt Trùng Dương Tìm Đường Cứu Nước',
    type: 'ARTIFACT',
    summary: 'Nơi người thanh niên yêu nước Nguyễn Tất Thành bước lên tàu ra đi tìm đường cứu nước với tên gọi Văn Ba.',
    details: [
      'Mô hình 3D phục dựng chi tiết con tàu buôn của hãng Năm Sao.',
      'Sa bàn phối cảnh thương cảng Sài Gòn đầu thế kỷ XX bên dòng sông Sài Gòn.',
      'Hải trình 30 năm qua 3 đại dương, 4 châu lục với hàng chục quốc gia.'
    ],
    imageUrl: '/assets/hcm-space/ben-nha-rong-06.jpg',
    audioGuideText: 'Ngày 5 tháng 6 năm 1911, từ Bến cảng Nhà Rồng sông Sài Gòn, người thanh niên Nguyễn Tất Thành với bàn tay lao động và trái tim yêu nước nồng nàn đã ra đi tìm đường cứu nước.'
  },
  {
    id: 'ex_hang_pacbo',
    title: 'Hòn Đá Bàn Làm Việc & Hang Cốc Bó (Pác Bó 1941)',
    period: 'Năm 1941',
    location: 'Cánh 3: Ngọn Lửa Pác Bó',
    type: 'ARTIFACT',
    summary: 'Nơi Bác Hồ trở về Tổ quốc sau 30 năm bôn ba, trực tiếp lãnh đạo phong trào cách mạng Việt Nam.',
    details: [
      '"Bàn đá chông chênh dịch sử Đảng / Cuộc đời cách mạng thật là sang".',
      'Thành lập Mặt trận Việt Minh và xuất bản báo "Việt Nam Độc Lập".',
      'Tái hiện sa bàn hang Cốc Bó, suối Lê-nin, núi Các Mác.'
    ],
    imageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
    audioGuideText: 'Mùa xuân năm 1941, Bác Hồ trở về Tổ quốc tại Pác Bó, Cao Bằng sau 30 năm bôn ba xa xứ. Nơi đây đã trở thành cội nguồn của Cách mạng Tháng Tám thành công.'
  },
  {
    id: 'ex_nha_viec_phu_cuong',
    title: 'Di Tích Lịch Sử Nhà Việc Phú Cường (Thủ Dầu Một)',
    period: 'Thế kỷ XIX – XX',
    location: 'Cánh 6: Di Sản Đất Thủ',
    type: 'ARTIFACT',
    summary: 'Công trình kiến trúc di tích trăm năm tuổi gắn liền với lịch sử đấu tranh cách mạng kiên cường của Đảng bộ và Nhân dân Thủ Dầu Một.',
    details: [
      'Kiến trúc mái ngói âm dương, tường vàng đặc trưng Nam Bộ thời kỳ giao thoa văn hóa.',
      'Nơi ghi dấu các mốc son trong phong trào cách mạng địa phương từ những năm 1930 đến ngày giải phóng.',
      'Hiện nay là Nhà truyền thống phường Thủ Dầu Một và không gian sinh hoạt văn hóa, giáo dục lịch sử cho thế hệ trẻ.'
    ],
    imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
    audioGuideText: 'Di tích Nhà việc Phú Cường nay là Nhà truyền thống Thủ Dầu Một, địa chỉ đỏ thiêng liêng kết nối truyền thống kiên cường của vùng đất Thủ với Không gian Văn hóa Hồ Chí Minh hôm nay.'
  }
];

// Danh mục video phim tư liệu phong phú
export const VR_VIDEOS = [
  {
    id: 'vid_tuyen_ngon',
    title: 'Tập 01: Lễ Tuyên ngôn Độc lập 02/9/1945 tại Quảng trường Ba Đình',
    url: 'https://www.youtube-nocookie.com/embed/Pjpt7aGiY8E?autoplay=1&rel=0',
    desc: 'Thước phim lịch sử vô giá ghi lại khoảnh khắc Chủ tịch Hồ Chí Minh đọc Bản Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.'
  },
  {
    id: 'vid_dep_nhat_ten_nguoi',
    title: 'Tập 02: Ca khúc bất hủ: Hồ Chí Minh đẹp nhất tên Người',
    url: 'https://www.youtube-nocookie.com/embed/wzJbUfNfG4E?autoplay=1&rel=0',
    desc: 'Sáng tác của nhạc sĩ Trần Kiết Tường, giai điệu hào hùng tha thiết ca ngợi công đức trời biển của Bác Hồ kính yêu.'
  },
  {
    id: 'vid_tinh_yeu_bao_la',
    title: 'Tập 03: Ca khúc: Bác Hồ một tình yêu bao la',
    url: 'https://www.youtube-nocookie.com/embed/bB532b2gPzs?autoplay=1&rel=0',
    desc: 'Nhạc sĩ Thuận Yến sáng tác, khắc họa tình thương bao la của Bác dành cho các cháu thiếu nhi, đồng bào và chiến sĩ.'
  },
  {
    id: 'vid_thu_dau_mot',
    title: 'Tập 04: Phim tài liệu: Di sản Hồ Chí Minh kết nối truyền thống Đất Thủ',
    url: 'https://www.youtube-nocookie.com/embed/gJd-I-vg2aA?autoplay=1&rel=0',
    desc: 'Hành trình phát huy giá trị di sản Bác Hồ tại phường Thủ Dầu Một, xây dựng đô thị văn minh, giàu đẹp, nghĩa tình.'
  }
];

// Hàm phát chuông khánh Web Audio API
export function playTempleBell() {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;
    const freqs = [528, 792, 1056, 1584];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      const initialGain = 0.15 / (idx + 1);
      gain.gain.setValueAtTime(initialGain, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 3.9);
    });
  } catch {}
}

export interface HcmMetastepsVirtualSpaceProps {
  onClose?: () => void;
  onOpenHeritageMap?: () => void;
  isEmbedded?: boolean;
  isModal?: boolean;
}

const LotusFloatingParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = (canvas.width = canvas.offsetWidth || 800);
    let h = (canvas.height = canvas.offsetHeight || 600);

    const resize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth || 800;
      h = canvas.height = canvas.offsetHeight || 600;
    };
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 26 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 3 + 1.5,
      speedY: Math.random() * 0.45 + 0.15,
      speedX: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.6 + 0.25,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += Math.sin(p.phase) * 0.3 + p.speedX;
        p.phase += 0.02;

        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 230, 138, ${p.alpha * 0.8})`;
        ctx.shadowColor = 'rgba(245, 158, 11, 0.9)';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
      });
      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-12 opacity-85" />;
};

export const HcmMetastepsVirtualSpace: React.FC<HcmMetastepsVirtualSpaceProps> = ({
  onClose,
  onOpenHeritageMap,
  isEmbedded = false,
  isModal = false
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wallRef = useRef<HTMLDivElement | null>(null);

  // Vị trí hiện tại của Avatar và Camera
  const [currentWaypoint, setCurrentWaypoint] = useState<VrWaypoint>(VR_WAYPOINTS[0]);
  const [isThirdPerson, setIsThirdPerson] = useState(true); // true: có avatar người đi bộ, false: góc nhìn thứ nhất
  const [camera, setCamera] = useState({ pan: 0, tilt: 0, zoom: 1.15 });
  const [autoRotate, setAutoRotate] = useState(false);
  const [isPlayingBgm, setIsPlayingBgm] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showMinimap, setShowMinimap] = useState(false);
  const [showUnitSelector, setShowUnitSelector] = useState(false);
  const [unitTitle, setUnitTitle] = useState<'METASTEPS_DEFAULT' | 'THU_DAU_MOT'>('THU_DAU_MOT');
  const [flowerOfferCount, setFlowerOfferCount] = useState(1945);
  const [hasOfferedFlower, setHasOfferedFlower] = useState(false);
  const [ambianceMode, setAmbianceMode] = useState<'SACRED' | 'DAYLIGHT' | 'CANDLELIGHT'>('SACRED');
  const [isVrHeadsetMode, setIsVrHeadsetMode] = useState(false);
  const [incenseBurning, setIncenseBurning] = useState(true);

  // Modals
  const [selectedExhibit, setSelectedExhibit] = useState<VrExhibitItem | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<typeof VR_VIDEOS[0] | null>(null);
  const [showHelpGuide, setShowHelpGuide] = useState(false);

  // Auto Guided Tour 360 & Digital Narrator
  const [isAutoTourActive, setIsAutoTourActive] = useState(false);
  const [tourStepIndex, setTourStepIndex] = useState(0);
  const [isTourPaused, setIsTourPaused] = useState(false);
  const [tourTimeRemaining, setTourTimeRemaining] = useState(16);
  const tourTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Drag interaction
  const dragRef = useRef<{ isDragging: boolean; startX: number; startY: number; startPan: number; startTilt: number }>({
    isDragging: false,
    startX: 0,
    startY: 0,
    startPan: 0,
    startTilt: 0
  });

  // Chuyển tới Waypoint mới
  const handleTeleportTo = (wp: VrWaypoint) => {
    hcmSfx.playClick(850);
    if (wp.id === 'wp_foyer' || wp.id === 'wp_treasures') {
      playTempleBell();
    }
    setCurrentWaypoint(wp);
    setCamera({
      pan: wp.camPan,
      tilt: wp.camTilt,
      zoom: wp.camZoom
    });
  };

  // Dâng hoa tưởng niệm
  const handleOfferFlower = () => {
    hcmSfx.playSuccess();
    playTempleBell();
    setFlowerOfferCount(prev => prev + 1);
    setHasOfferedFlower(true);
    setIncenseBurning(true);
    setTimeout(() => setHasOfferedFlower(false), 3800);
  };

  // Thuyết minh âm thanh
  const handleVoiceNarration = (text: string) => {
    if (isSpeaking) {
      hcmVoiceService.stop();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    hcmVoiceService.speak(text, () => setIsSpeaking(false));
  };

  // Điều khiển Auto-Tour Hướng Dẫn Viên Số 360
  const startAutoTour = (step = 0) => {
    hcmSfx.playSuccess();
    playTempleBell();
    setIsAutoTourActive(true);
    setIsTourPaused(false);
    setTourStepIndex(step);
    const targetWp = VR_WAYPOINTS[step];
    setCurrentWaypoint(targetWp);
    setCamera({
      pan: targetWp.camPan,
      tilt: targetWp.camTilt,
      zoom: targetWp.camZoom
    });
    hcmVoiceService.stop();
    setIsSpeaking(true);
    hcmVoiceService.speak(`${targetWp.name}. ${targetWp.description}`, () => setIsSpeaking(false));
    setTourTimeRemaining(16);
  };

  const stopAutoTour = () => {
    hcmSfx.playClick(600);
    setIsAutoTourActive(false);
    setIsTourPaused(false);
    if (tourTimerRef.current) clearInterval(tourTimerRef.current);
    hcmVoiceService.stop();
    setIsSpeaking(false);
  };

  const nextTourStep = () => {
    hcmSfx.playClick(750);
    const nextIdx = (tourStepIndex + 1) % VR_WAYPOINTS.length;
    setTourStepIndex(nextIdx);
    const targetWp = VR_WAYPOINTS[nextIdx];
    setCurrentWaypoint(targetWp);
    setCamera({
      pan: targetWp.camPan,
      tilt: targetWp.camTilt,
      zoom: targetWp.camZoom
    });
    hcmVoiceService.stop();
    setIsSpeaking(true);
    hcmVoiceService.speak(`${targetWp.name}. ${targetWp.description}`, () => setIsSpeaking(false));
    setTourTimeRemaining(16);
  };

  const prevTourStep = () => {
    hcmSfx.playClick(750);
    const prevIdx = (tourStepIndex - 1 + VR_WAYPOINTS.length) % VR_WAYPOINTS.length;
    setTourStepIndex(prevIdx);
    const targetWp = VR_WAYPOINTS[prevIdx];
    setCurrentWaypoint(targetWp);
    setCamera({
      pan: targetWp.camPan,
      tilt: targetWp.camTilt,
      zoom: targetWp.camZoom
    });
    hcmVoiceService.stop();
    setIsSpeaking(true);
    hcmVoiceService.speak(`${targetWp.name}. ${targetWp.description}`, () => setIsSpeaking(false));
    setTourTimeRemaining(16);
  };

  // Vòng lặp đếm ngược chuyển chặng tự động của Auto Tour
  useEffect(() => {
    if (!isAutoTourActive || isTourPaused) {
      if (tourTimerRef.current) clearInterval(tourTimerRef.current);
      return;
    }

    tourTimerRef.current = setInterval(() => {
      setTourTimeRemaining(prev => {
        if (prev <= 1) {
          const nextIdx = tourStepIndex + 1;
          if (nextIdx < VR_WAYPOINTS.length) {
            setTourStepIndex(nextIdx);
            const targetWp = VR_WAYPOINTS[nextIdx];
            setCurrentWaypoint(targetWp);
            setCamera({
              pan: targetWp.camPan,
              tilt: targetWp.camTilt,
              zoom: targetWp.camZoom
            });
            hcmVoiceService.stop();
            setIsSpeaking(true);
            hcmVoiceService.speak(`${targetWp.name}. ${targetWp.description}`, () => setIsSpeaking(false));
            return 16;
          } else {
            stopAutoTour();
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (tourTimerRef.current) clearInterval(tourTimerRef.current);
    };
  }, [isAutoTourActive, isTourPaused, tourStepIndex]);

  // Hiệu ứng camera panning cinematic nhẹ nhàng khi Auto Tour đang chạy
  useEffect(() => {
    if (!isAutoTourActive || isTourPaused) return;
    let frame = 0;
    const interval = setInterval(() => {
      frame += 0.04;
      const basePan = VR_WAYPOINTS[tourStepIndex]?.camPan || 0;
      const panOffset = Math.sin(frame) * 9;
      setCamera(prev => ({
        ...prev,
        pan: Math.max(-28, Math.min(28, basePan + panOffset)),
        tilt: Math.sin(frame * 0.6) * 2
      }));
    }, 50);
    return () => clearInterval(interval);
  }, [isAutoTourActive, isTourPaused, tourStepIndex]);

  // Ambiance configuration
  const ambianceConfig = useMemo(() => {
    switch (ambianceMode) {
      case 'DAYLIGHT':
        return {
          bgClass: 'bg-radial from-[#1e293b] via-[#0f172a] to-[#020617]',
          ceiling: 'bg-gradient-to-b from-sky-400/20 via-slate-400/10 to-transparent',
          glow: 'from-amber-200/30 via-sky-300/20 to-transparent',
          label: 'Ánh Sáng Ban Ngày',
          textColor: 'text-sky-200'
        };
      case 'CANDLELIGHT':
        return {
          bgClass: 'bg-radial from-[#381604] via-[#1f0b02] to-[#0d0401]',
          ceiling: 'bg-gradient-to-b from-amber-500/30 via-orange-500/15 to-transparent',
          glow: 'from-amber-500/40 via-orange-600/30 to-transparent',
          label: 'Đêm Hoa Đăng Tưởng Niệm',
          textColor: 'text-amber-300'
        };
      default:
        return {
          bgClass: 'bg-radial from-[#2B0B13] via-[#150408] to-[#080204]',
          ceiling: 'bg-gradient-to-b from-amber-500/15 via-rose-500/5 to-transparent',
          glow: 'from-amber-500/25 via-rose-500/20 to-transparent',
          label: 'Trang Nghiêm Truyền Thống',
          textColor: 'text-amber-200'
        };
    }
  }, [ambianceMode]);

  // Current wing exhibit lookup
  const currentExhibit = useMemo(() => {
    if (currentWaypoint.id === 'wp_treasures') return VR_EXHIBITS[0];
    if (currentWaypoint.id === 'wp_wing1') return VR_EXHIBITS[6]; // Bến Nhà Rồng / Latouche
    if (currentWaypoint.id === 'wp_wing2') return VR_EXHIBITS[0]; // Đường Kách Mệnh
    if (currentWaypoint.id === 'wp_wing3') return VR_EXHIBITS[5]; // Tuyên Ngôn Độc Lập
    if (currentWaypoint.id === 'wp_wing4') return VR_EXHIBITS[2]; // Lời kêu gọi 1946
    if (currentWaypoint.id === 'wp_wing5') return VR_EXHIBITS[4]; // Di Chúc
    if (currentWaypoint.id === 'wp_wing_tdm') return VR_EXHIBITS[8]; // Nhà Việc Phú Cường
    return VR_EXHIBITS[0];
  }, [currentWaypoint]);

  // Auto rotate loop
  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setCamera(prev => ({
        ...prev,
        pan: prev.pan >= 25 ? -25 : prev.pan + 0.35
      }));
    }, 40);
    return () => clearInterval(interval);
  }, [autoRotate]);

  // Fullscreen listener
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      hcmVoiceService.stop();
    };
  }, []);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full ${
        isEmbedded || isModal ? 'min-h-0' : 'min-h-[640px] sm:min-h-[720px] lg:min-h-[780px]'
      } rounded-3xl overflow-hidden bg-gradient-to-b from-stone-950 via-[#180509] to-stone-950 border-2 border-amber-500/40 shadow-2xl select-none font-sans`}
    >
      {/* =========================================================================
          1. HEADER THANH ĐIỀU KHIỂN ĐỈNH KHÔNG GIAN 3D
          ========================================================================= */}
      {!isEmbedded && (
        <div className={`absolute top-0 inset-x-0 z-30 p-2.5 sm:p-3.5 bg-gradient-to-b from-black/85 via-black/40 to-transparent flex items-center ${
          isModal ? 'justify-end' : 'justify-between'
        } gap-3 text-white pointer-events-auto`}>
          {/* Tên không gian & Cơ quan chủ quản (chỉ hiển thị khi không ở trong modal để tránh trùng lặp) */}
          {!isModal && (
            <div className="flex items-center gap-2.5 min-w-0 max-w-[65%] sm:max-w-[70%]">
              <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-2xl bg-gradient-to-br from-rose-700 via-rose-600 to-amber-600 text-white flex items-center justify-center shadow-lg ring-2 ring-amber-400/50 shrink-0">
                <Box className="w-4 sm:w-5 h-4 sm:h-5 text-amber-200 animate-spin-slow" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-700/80 border border-rose-400/50 text-amber-200 shadow-xs whitespace-nowrap">
                    MÔ HÌNH THỰC TẾ ẢO 3D (VR 360°)
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowUnitSelector(!showUnitSelector)}
                    className="text-[10px] font-bold text-amber-300 hover:text-amber-200 underline decoration-dotted cursor-pointer whitespace-nowrap"
                    title="Bấm để đổi tên cơ quan/đơn vị"
                  >
                    [Đổi Đơn Vị]
                  </button>
                </div>
                <h2 className="font-serif text-xs sm:text-base lg:text-lg font-black text-amber-100 drop-shadow-md truncate">
                  {unitTitle === 'THU_DAU_MOT'
                    ? 'Không Gian Văn Hóa Hồ Chí Minh · Phường Thủ Dầu Một'
                    : 'UBND Xã Bà Điểm — TH Bùi Văn Ngữ — Không Gian Văn Hóa HCM'}
                </h2>
              </div>
            </div>
          )}

          {/* Cụm công cụ nhanh bên phải */}
          <div className="flex items-center gap-2">
            {/* Nút Khởi động Tour Hướng Dẫn Viên Số 360 */}
            <button
              type="button"
              onClick={() => {
                if (isAutoTourActive) {
                  stopAutoTour();
                } else {
                  startAutoTour(0);
                }
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer shadow-md ${
                isAutoTourActive
                  ? 'bg-gradient-to-r from-rose-600 to-amber-600 border-amber-300 text-white animate-pulse ring-2 ring-amber-400/50'
                  : 'bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 border-amber-400/70 text-amber-100 hover:text-white'
              }`}
              title="Khởi động Tour thuyết minh tự động 8 chặng gian trưng bày"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{isAutoTourActive ? `Tour: Chặng ${tourStepIndex + 1}/8` : 'Auto-Tour 360°'}</span>
            </button>

            {/* Nút đổi Khí quyển & Ánh sáng 3D */}
            <button
              type="button"
              onClick={() => {
                hcmSfx.playClick(750);
                setAmbianceMode(prev => prev === 'SACRED' ? 'DAYLIGHT' : prev === 'DAYLIGHT' ? 'CANDLELIGHT' : 'SACRED');
              }}
              className="px-2.5 py-1.5 rounded-xl border border-amber-400/40 bg-white/10 hover:bg-white/20 text-amber-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
              title="Đổi chế độ ánh sáng & khí quyển 3D"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden md:inline">{ambianceConfig.label}</span>
            </button>

            {/* Nút chế độ kính VR */}
            <button
              type="button"
              onClick={() => {
                hcmSfx.playClick(800);
                setIsVrHeadsetMode(!isVrHeadsetMode);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer shadow-md ${
                isVrHeadsetMode
                  ? 'bg-cyan-500/30 border-cyan-400 text-cyan-200 ring-2 ring-cyan-400/30'
                  : 'bg-white/10 border-white/20 text-slate-300 hover:text-white'
              }`}
              title="Chế độ chia đôi màn hình kính thực tế ảo VR"
            >
              <Eye className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden sm:inline">{isVrHeadsetMode ? 'Kính VR: Bật' : 'Kính VR 3D'}</span>
            </button>

            {/* Nút chuyển đổi Góc nhìn Thứ 3 / Thứ 1 */}
            <button
              type="button"
              onClick={() => {
                hcmSfx.playClick(650);
                setIsThirdPerson(!isThirdPerson);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer shadow-md ${
                isThirdPerson
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-white/10 border-white/20 text-slate-300 hover:text-white'
              }`}
              title="Chuyển đổi góc nhìn Avatar người đi bộ hoặc góc nhìn trực tiếp"
            >
              <Footprints className="w-4 h-4 text-amber-300" />
              <span className="hidden sm:inline">{isThirdPerson ? 'Avatar 3D' : 'Góc nhìn thứ nhất'}</span>
            </button>

            {/* Nút thuyết minh âm thanh */}
            <button
              type="button"
              onClick={() => handleVoiceNarration(`${currentWaypoint.name}. ${currentWaypoint.description}`)}
              className={`p-2 rounded-xl border transition-all cursor-pointer shadow-md ${
                isSpeaking
                  ? 'bg-rose-600 border-rose-400 text-white animate-pulse'
                  : 'bg-white/10 border-white/20 text-slate-200 hover:text-white hover:bg-white/20'
              }`}
              title="Nghe thuyết minh âm thanh điểm tham quan này"
            >
              {isSpeaking ? <VolumeX className="w-4 h-4 text-rose-200" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Tự động xoay 360 */}
            <button
              type="button"
              onClick={() => {
                hcmSfx.playClick(600);
                setAutoRotate(!autoRotate);
              }}
              className={`p-2 rounded-xl border transition-all cursor-pointer shadow-md ${
                autoRotate
                  ? 'bg-amber-600 border-amber-400 text-white'
                  : 'bg-white/10 border-white/20 text-slate-200 hover:text-white hover:bg-white/20'
              }`}
              title="Bật/Tắt tự động xoay 360 độ"
            >
              <RotateCw className={`w-4 h-4 ${autoRotate ? 'animate-spin' : ''}`} />
            </button>

            {/* Toàn màn hình */}
            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-slate-200 hover:text-white cursor-pointer transition-all shadow-md"
              title="Chế độ toàn màn hình"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Đóng nếu có prop onClose và không phải là modal con */}
            {onClose && !isModal && (
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-rose-600/80 hover:bg-rose-700 border border-rose-400 text-white cursor-pointer transition-all shadow-md"
                title="Đóng chế độ thực tế ảo"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Menu thả xuống chọn đơn vị */}
      {showUnitSelector && (
        <div className="absolute top-16 left-6 z-40 p-3 rounded-2xl bg-slate-900/95 border border-amber-400/60 shadow-2xl space-y-2 text-xs text-white max-w-sm animate-in fade-in zoom-in-95">
          <p className="font-bold text-amber-300">Chọn cấu hình bảng đơn vị không gian 3D:</p>
          <button
            type="button"
            onClick={() => {
              setUnitTitle('THU_DAU_MOT');
              setShowUnitSelector(false);
            }}
            className={`w-full p-2 rounded-xl text-left font-medium border transition-all cursor-pointer ${
              unitTitle === 'THU_DAU_MOT' ? 'bg-rose-900/60 border-amber-400 text-amber-200' : 'bg-white/5 border-white/10 hover:bg-white/15'
            }`}
          >
            🏛️ <strong>Phường Thủ Dầu Một</strong> (Địa phương triển khai thực tế)
          </button>
          <button
            type="button"
            onClick={() => {
              setUnitTitle('METASTEPS_DEFAULT');
              setShowUnitSelector(false);
            }}
            className={`w-full p-2 rounded-xl text-left font-medium border transition-all cursor-pointer ${
              unitTitle === 'METASTEPS_DEFAULT' ? 'bg-rose-900/60 border-amber-400 text-amber-200' : 'bg-white/5 border-white/10 hover:bg-white/15'
            }`}
          >
            🏫 <strong>Xã Bà Điểm - TH Bùi Văn Ngữ</strong> (Mô hình trường học mẫu từ video)
          </button>
        </div>
      )}

      {/* =========================================================================
          HUD CINEMATIC TOUR HƯỚNG DẪN VIÊN SỐ (Guided Tour HUD)
          ========================================================================= */}
      {isAutoTourActive && (
        <div className="absolute top-16 sm:top-20 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
          <div className="w-full max-w-2xl bg-slate-950/92 border-2 border-amber-400/90 rounded-2xl shadow-[0_0_35px_rgba(245,158,11,0.35)] backdrop-blur-xl p-3 sm:p-4 text-white pointer-events-auto animate-in fade-in slide-in-from-top-4 duration-300">
            {/* Header thanh tiến độ */}
            <div className="flex items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping shrink-0" />
                <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                  🎙️ TOUR HƯỚNG DẪN VIÊN SỐ · CHẶNG {tourStepIndex + 1}/8
                </span>
                <span className="hidden sm:inline-block text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200">
                  {currentWaypoint.wing}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-amber-400">
                  {tourTimeRemaining}s chuyển tiếp
                </span>
                <button
                  type="button"
                  onClick={stopAutoTour}
                  className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
                  title="Kết thúc Tour"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tên chặng và mô tả ngắn */}
            <div className="mb-2.5">
              <h3 className="font-serif text-sm sm:text-base font-bold text-white mb-0.5">
                {currentWaypoint.name}
              </h3>
              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                {currentWaypoint.description}
              </p>
            </div>

            {/* Thanh tiến trình thời gian */}
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-1000 ease-linear rounded-full"
                style={{ width: `${((16 - tourTimeRemaining) / 16) * 100}%` }}
              />
            </div>

            {/* Điều khiển tour */}
            <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-white/10 text-xs">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevTourStep}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 hover:text-white flex items-center gap-1 cursor-pointer"
                  title="Về chặng trước"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Trước</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsTourPaused(!isTourPaused)}
                  className={`px-3 py-1 rounded-lg border font-bold flex items-center gap-1 cursor-pointer ${
                    isTourPaused
                      ? 'bg-amber-600 border-amber-400 text-white'
                      : 'bg-white/10 hover:bg-white/20 border-white/20 text-white'
                  }`}
                >
                  {isTourPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5 fill-current" />}
                  <span>{isTourPaused ? 'Tiếp tục' : 'Tạm dừng'}</span>
                </button>
                <button
                  type="button"
                  onClick={nextTourStep}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 hover:text-white flex items-center gap-1 cursor-pointer"
                  title="Sang chặng tiếp theo"
                >
                  <span className="hidden sm:inline">Tiếp theo</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {currentExhibit && (
                <button
                  type="button"
                  onClick={() => {
                    hcmSfx.playClick(900);
                    setSelectedExhibit(currentExhibit);
                  }}
                  className="px-3 py-1 rounded-lg bg-gradient-to-r from-rose-700 to-amber-600 hover:from-rose-600 hover:to-amber-500 text-white font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Eye className="w-3.5 h-3.5 text-amber-200" />
                  <span>Soi hiện vật tiêu biểu</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          2. SÂN KHẤU 3D PHỐI CẢNH (3D VIRTUAL REALITY PERSPECTIVE STAGE)
          ========================================================================= */}
      <div
        className="relative w-full h-full overflow-hidden cursor-grab active:cursor-grabbing"
        onPointerDown={(e) => {
          dragRef.current = {
            isDragging: true,
            startX: e.clientX,
            startY: e.clientY,
            startPan: camera.pan,
            startTilt: camera.tilt
          };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.isDragging) return;
          const dx = (e.clientX - dragRef.current.startX) * 0.08;
          const dy = (e.clientY - dragRef.current.startY) * 0.04;
          setCamera(prev => ({
            ...prev,
            pan: Math.max(-28, Math.min(28, dragRef.current.startPan + dx)),
            tilt: Math.max(-8, Math.min(8, dragRef.current.startTilt + dy))
          }));
        }}
        onPointerUp={() => {
          dragRef.current.isDragging = false;
        }}
        onPointerLeave={() => {
          dragRef.current.isDragging = false;
        }}
        onWheel={(e) => {
          setCamera(prev => ({
            ...prev,
            zoom: Math.max(1.0, Math.min(1.7, Number((prev.zoom - e.deltaY * 0.001).toFixed(2))))
          }));
        }}
      >
        {/* Vách 3D biến đổi theo camera */}
        <div
          ref={wallRef}
          className="relative w-full h-full transition-transform duration-300 ease-out will-change-transform flex items-center justify-center"
          style={{
            transform: `scale(${camera.zoom}) translate3d(${camera.pan}%, ${camera.tilt * 0.8}%, 0) rotateY(${-camera.pan * 0.4}deg) rotateX(${camera.tilt * 0.5}deg)`
          }}
        >
          {/* Lớp nền sảnh vòm 3D sang trọng với sàn đá hoa cương phản chiếu */}
          <div className={`absolute inset-0 ${ambianceConfig.bgClass} transition-colors duration-700`}>
            {/* Họa tiết trần thạch cao hoa sen và đèn hắt trần */}
            <div className={`absolute top-0 inset-x-0 h-40 ${ambianceConfig.ceiling} pointer-events-none transition-all duration-700`} />
            
            {/* Lưới sàn đá bóng lộng lẫy phản chiếu ánh đèn */}
            <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black via-[#1E090F]/80 to-transparent perspective-1000">
              <div className="w-full h-full bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [transform:rotateX(65deg)] opacity-40 origin-bottom" />
            </div>
          </div>

          {/* Lớp hạt hoa sen và bụi ánh sáng vàng bay lơ lửng */}
          <LotusFloatingParticles />

          {/* =========================================================================
              3. KHU VỰC TRUNG TÂM: GIAN KHÁNH TIẾT & BÀN THỜ TƯỞNG NIỆM TRANG NGHIÊM
              (Tái hiện 100% chuẩn xác theo video Metasteps 3D)
              ========================================================================= */}
          <div className={`relative z-10 w-[94%] max-w-3xl lg:max-w-4xl flex flex-col justify-between items-center text-center ${
            isModal ? 'pt-6 sm:pt-8 pb-16 sm:pb-20 min-h-0' : 'pt-20 sm:pt-24 pb-28 sm:pb-32 min-h-[580px] sm:min-h-[640px]'
          } pointer-events-none`}>
            {/* A. Bảng Tên Cơ Quan Mạ Vàng Treo Đỉnh Vách */}
            <div className="space-y-1 drop-shadow-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 text-slate-950 font-black text-[10px] sm:text-[11px] uppercase tracking-widest shadow-xl border border-amber-200">
                <DongSonDrumIcon className="w-3 h-3 text-slate-950 fill-current" />
                <span>{unitTitle === 'THU_DAU_MOT' ? 'ỦY BAN NHÂN DÂN PHƯỜNG THỦ DẦU MỘT' : 'UBND XÃ BÀ ĐIỂM · TRƯỜNG TH BÙI VĂN NGỮ'}</span>
                <HoaSenIcon className="w-3 h-3 text-rose-950 fill-current" />
              </div>
              <h1 className="font-serif text-lg sm:text-2xl lg:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-300 tracking-wider filter drop-shadow-[0_4px_12px_rgba(234,179,8,0.4)]">
                KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH
              </h1>
            </div>

            {/* B. Vách Trung Tâm: 2 Cột Khẩu Hiệu Đỏ Chữ Vàng + Phông Bác Hồ */}
            <div className="w-full grid grid-cols-12 gap-2 sm:gap-4 items-center my-auto">
              {/* CỘT KHẨU HIỆU BÊN TRÁI: ĐOÀN KẾT ĐOÀN KẾT ĐẠI ĐOÀN KẾT */}
              <div className="col-span-3 sm:col-span-2 flex flex-col items-center justify-center p-2 sm:p-2.5 rounded-2xl bg-gradient-to-b from-rose-800 via-rose-900 to-rose-950 border-2 border-amber-400/80 shadow-[0_0_25px_rgba(190,18,60,0.5)]">
                <div className="w-5 h-5 mb-1 text-amber-300">
                  <HoaSenIcon className="w-full h-full fill-current" />
                </div>
                <div className="font-serif font-black text-[10px] sm:text-xs lg:text-sm text-yellow-300 tracking-widest leading-relaxed [writing-mode:vertical-rl] py-2 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                  ĐOÀN KẾT · ĐOÀN KẾT · ĐẠI ĐOÀN KẾT
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1" />
              </div>

              {/* PHÔNG NỀN CHÍNH: QUỐC KỲ, ĐẢNG KỲ, CHÂN DUNG BÁC HỒ & LƯ HƯƠNG */}
              <div className="col-span-6 sm:col-span-8 flex flex-col items-center justify-center relative">
                {/* Ánh hào quang tỏa sáng từ phía sau Bác */}
                <div className={`absolute w-56 sm:w-72 h-56 sm:h-72 rounded-full bg-gradient-to-tr ${ambianceConfig.glow} blur-3xl pointer-events-none -z-1 transition-all duration-700`} />

                {/* Khung chân dung Chủ tịch Hồ Chí Minh mạ vàng */}
                <div className="relative p-1.5 sm:p-2 rounded-3xl bg-gradient-to-b from-amber-300 via-yellow-500 to-amber-700 shadow-2xl border-2 border-amber-200">
                  <div className="relative w-28 sm:w-36 lg:w-44 aspect-[3/4] rounded-2xl overflow-hidden bg-rose-950 border border-amber-200/50">
                    <img
                      src="/assets/hcm-space/anh-bac.png"
                      alt="Chủ tịch Hồ Chí Minh"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/assets/hcm-space/bac-ho-arch-portal.png';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-1.5 inset-x-0 text-center">
                      <span className="text-[9px] sm:text-[10px] font-serif font-black text-amber-200 uppercase tracking-widest drop-shadow-md">
                        Hồ Chí Minh (1890 - 1969)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bàn thờ dâng hoa sen & Bát nhang tưởng niệm */}
                <div className="mt-2.5 flex items-center gap-2.5 pointer-events-auto">
                  <button
                    type="button"
                    onClick={handleOfferFlower}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black text-xs shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-amber-200"
                    title="Bấm để dâng hoa sen tưởng niệm Bác Hồ"
                  >
                    <HoaSenIcon className="w-3.5 h-3.5 text-rose-900 fill-current animate-bounce" />
                    <span>Dâng Hoa Tưởng Niệm ({flowerOfferCount})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playTempleBell();
                      handleVoiceNarration("Chủ tịch Hồ Chí Minh - Lãnh tụ thiên tài của Đảng và nhân dân ta, Người thầy vĩ đại của cách mạng Việt Nam, Anh hùng giải phóng dân tộc, Danh nhân văn hóa kiệt xuất.");
                    }}
                    className="p-1.5 rounded-xl bg-rose-900/80 hover:bg-rose-800 border border-amber-400/50 text-amber-200 cursor-pointer shadow-md"
                    title="Nghe lời tưởng niệm"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {hasOfferedFlower && (
                  <div className="absolute -top-8 text-xs font-black text-yellow-300 bg-black/85 px-3.5 py-1 rounded-full border border-amber-400 shadow-2xl animate-in zoom-in-75 fade-in">
                    💐 Kính dâng lên Bác đóa sen thơm ngát lòng thành!
                  </div>
                )}
              </div>

              {/* CỘT KHẨU HIỆU BÊN PHẢI: THÀNH CÔNG THÀNH CÔNG ĐẠI THÀNH CÔNG */}
              <div className="col-span-3 sm:col-span-2 flex flex-col items-center justify-center p-2 sm:p-2.5 rounded-2xl bg-gradient-to-b from-rose-800 via-rose-900 to-rose-950 border-2 border-amber-400/80 shadow-[0_0_25px_rgba(190,18,60,0.5)]">
                <div className="w-5 h-5 mb-1 text-amber-300">
                  <HoaSenIcon className="w-full h-full fill-current" />
                </div>
                <div className="font-serif font-black text-[10px] sm:text-xs lg:text-sm text-yellow-300 tracking-widest leading-relaxed [writing-mode:vertical-rl] py-2 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                  THÀNH CÔNG · THÀNH CÔNG · ĐẠI THÀNH CÔNG
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1" />
              </div>
            </div>

            {/* C. Bục vát trưng bày hiện vật trung tâm với kính lúp soi chi tiết */}
            <div className="w-full max-w-xl bg-gradient-to-r from-slate-950/90 via-rose-950/80 to-slate-950/90 backdrop-blur-md rounded-2xl p-2 sm:p-2.5 border border-amber-400/60 shadow-2xl pointer-events-auto flex flex-col gap-1.5 sm:gap-2 text-left mt-1 sm:mt-1.5 -translate-y-2 sm:-translate-y-3 relative z-30">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 font-bold shadow-md">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] font-mono text-amber-300 font-bold uppercase block tracking-wider truncate">
                      {currentWaypoint.id === 'wp_treasures' ? '5 BẢO VẬT QUỐC GIA CỦA BÁC HỒ' : currentExhibit.location}
                    </span>
                    <h4 className="text-xs sm:text-[13px] font-bold text-white line-clamp-1">
                      {currentWaypoint.id === 'wp_treasures' ? 'Di sản tư tưởng vô giá của Chủ tịch Hồ Chí Minh' : currentExhibit.title}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedExhibit(currentExhibit)}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-700 via-rose-600 to-amber-600 hover:from-rose-600 hover:to-amber-500 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-lg cursor-pointer border border-amber-300/60 ring-2 ring-amber-400/20 active:scale-95 transition-all"
                    title="Soi kính lúp hiện vật"
                  >
                    <Search className="w-3.5 h-3.5 text-amber-300" />
                    <span>Soi Hiện Vật</span>
                  </button>
                </div>
              </div>

              {/* Khi ở bục bảo vật quốc gia, hiển thị 5 nút chọn nhanh 5 bảo vật */}
              {currentWaypoint.id === 'wp_treasures' && (
                <div className="flex flex-wrap items-center gap-1 pt-1.5 border-t border-white/10">
                  {VR_EXHIBITS.slice(0, 5).map((bv, idx) => (
                    <button
                      key={bv.id}
                      type="button"
                      onClick={() => setSelectedExhibit(bv)}
                      className="px-2 py-0.5 rounded-md bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/40 text-[10px] font-bold text-amber-200 cursor-pointer transition-all truncate max-w-[125px]"
                      title={bv.title}
                    >
                      {idx + 1}. {bv.title.split(' (')[0]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* =========================================================================
              4. MÀN HÌNH TV PHẲNG TƯƠNG TÁC TRÊN VÁCH (Wall TV Video Station)
              ========================================================================= */}
          <button
            type="button"
            onClick={() => {
              hcmSfx.playClick(900);
              setSelectedVideo(VR_VIDEOS[0]);
            }}
            className="absolute right-1 sm:right-4 top-16 sm:top-20 z-35 w-32 sm:w-36 xl:w-44 aspect-video rounded-2xl bg-black border-2 border-amber-400/90 shadow-[0_0_25px_rgba(234,179,8,0.4)] overflow-hidden cursor-pointer group hover:scale-105 transition-all hidden md:block text-left pointer-events-auto"
            title="Nhấp vào màn hình TV để xem các tập phim tư liệu"
          >
            <img
              src="/assets/hcm-space/ueh-3d.jpg"
              alt="Màn hình TV tư liệu"
              className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/assets/hcm-space/ben-nha-rong-06.jpg';
              }}
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 flex flex-col items-center justify-center p-1.5 text-center">
              <span className="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg group-hover:scale-115 transition-transform mb-0.5">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </span>
              <span className="text-[9px] font-black text-amber-300 uppercase tracking-tight drop-shadow">
                Màn Hình TV Tư Liệu (4 Tập)
              </span>
              <span className="text-[8px] text-white/90 line-clamp-1">Xem video lịch sử quý</span>
            </div>
          </button>

          {/* =========================================================================
              5. AVATAR 3D NGƯỜI ĐI BỘ (Hologram Walking Avatar)
              (Hiển thị khi ở chế độ Third-Person, di chuyển theo Waypoint)
              ========================================================================= */}
          {isThirdPerson && (
            <div
              className="absolute z-20 pointer-events-none transition-all duration-700 ease-out flex flex-col items-center"
              style={{
                left: `${currentWaypoint.xPercent}%`,
                top: `${currentWaypoint.yPercent}%`,
                transform: 'translate(-50%, -100%)'
              }}
            >
              {/* Nhãn tên avatar */}
              <div className="px-2.5 py-0.5 rounded-full bg-black/80 border border-cyan-400 text-[10px] font-mono text-cyan-300 font-bold shadow-lg mb-1 whitespace-nowrap animate-pulse">
                👤 Khách Tham Quan 3D
              </div>

              {/* Hình nhân Avatar Hologram ánh sáng cyan neon */}
              <div className="relative w-12 h-24 flex flex-col items-center">
                {/* Đầu phát sáng */}
                <div className="w-5 h-5 rounded-full bg-cyan-300 border-2 border-white shadow-[0_0_15px_#22d3ee] animate-pulse" />
                {/* Thân */}
                <div className="w-7 h-10 mt-0.5 rounded-lg bg-gradient-to-b from-cyan-400 to-blue-600 border border-white/60 shadow-[0_0_12px_#06b6d4]" />
                {/* Đôi chân */}
                <div className="flex gap-1.5 mt-0.5">
                  <div className="w-2 h-8 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-bounce" />
                  <div className="w-2 h-8 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-bounce [animation-delay:0.2s]" />
                </div>
              </div>

              {/* Vòng hào quang chân trên mặt sàn */}
              <div className="w-16 h-6 rounded-full border-2 border-cyan-400/80 bg-cyan-400/20 shadow-[0_0_20px_#22d3ee] -mt-2 animate-ping" />
            </div>
          )}

          {/* =========================================================================
              6. CÁC ĐIỂM NEO BƯỚC CHÂN TRÊN SÀN (Footprint Teleport Rings)
              ========================================================================= */}
          {VR_WAYPOINTS.map((wp) => {
            const isSelected = currentWaypoint.id === wp.id;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => handleTeleportTo(wp)}
                style={{
                  left: `${wp.xPercent}%`,
                  top: `${wp.yPercent}%`
                }}
                className={`-translate-x-1/2 -translate-y-1/2 absolute z-25 group flex flex-col items-center cursor-pointer transition-all duration-300 ${
                  isSelected ? 'scale-115' : 'hover:scale-110 opacity-80 hover:opacity-100'
                }`}
                title={`Bước tới: ${wp.name}`}
              >
                {/* Vòng tròn bước chân nhấp nháy trên sàn */}
                <div
                  className={`w-12 sm:w-14 h-12 sm:h-14 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected
                      ? 'border-amber-400 bg-amber-500/30 shadow-[0_0_25px_#f59e0b] ring-4 ring-amber-400/40'
                      : 'border-white/80 bg-black/40 hover:border-amber-300 hover:bg-amber-400/20 shadow-lg'
                  }`}
                >
                  <Footprints className={`w-5 sm:w-6 h-5 sm:h-6 ${isSelected ? 'text-amber-300 animate-pulse' : 'text-white'}`} />
                </div>

                {/* Tên điểm neo hiển thị khi hover hoặc khi được chọn */}
                <div
                  className={`mt-1.5 px-2.5 py-1 rounded-xl text-[10px] sm:text-xs font-bold whitespace-nowrap shadow-xl border backdrop-blur-md transition-all ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 border-amber-200 font-black'
                      : 'bg-black/80 text-white border-white/20 group-hover:border-amber-300 group-hover:text-amber-200'
                  }`}
                >
                  {wp.name.split(':')[0]}
                </div>
              </button>
            );
          })}

          {/* =========================================================================
              HOTSPOT BEACON SOI HIỆN VẬT TIÊU BIỂU TẠI CHẶNG NÀY
              ========================================================================= */}
          {currentExhibit && (
            <div
              className="absolute z-26 transition-all duration-500 ease-out flex flex-col items-center pointer-events-auto"
              style={{
                left: `${Math.min(85, Math.max(15, currentWaypoint.xPercent + 6))}%`,
                top: `${Math.max(22, currentWaypoint.yPercent - 20)}%`,
                transform: 'translate(-50%, -100%)'
              }}
            >
              <button
                type="button"
                onClick={() => {
                  hcmSfx.playClick(950);
                  setSelectedExhibit(currentExhibit);
                }}
                className="group flex flex-col items-center cursor-pointer hover:scale-110 transition-all"
                title={`Soi chi tiết hiện vật: ${currentExhibit.title}`}
              >
                <div className="relative">
                  <div className="w-10 sm:w-11 h-10 sm:h-11 rounded-full bg-gradient-to-tr from-rose-600 via-amber-500 to-amber-300 p-0.5 shadow-[0_0_25px_#f59e0b] animate-bounce">
                    <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-amber-300">
                      <Sparkles className="w-5 h-5 animate-spin-slow" />
                    </div>
                  </div>
                  <span className="absolute -inset-1 rounded-full border-2 border-amber-400 animate-ping pointer-events-none" />
                </div>
                <div className="mt-1 px-2.5 py-1 rounded-xl bg-slate-950/90 border border-amber-400/80 text-[10px] sm:text-xs font-black text-amber-200 shadow-xl backdrop-blur-md whitespace-nowrap flex items-center gap-1 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <Eye className="w-3 h-3" />
                  <span>{currentExhibit.title.split(' (')[0]}</span>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* =========================================================================
          7. THANH ĐIỀU KHIỂN ĐÁY (Bottom Metasteps Navigation Bar)
          ========================================================================= */}
      <div className="absolute bottom-0 inset-x-0 z-30 p-2 sm:p-3 bg-gradient-to-t from-black via-black/80 to-transparent border-t border-white/10 backdrop-blur-md flex flex-wrap items-center justify-between gap-2 text-white">
        {/* Nút các phân khu chính */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold overflow-x-auto py-1 max-w-full">
          {VR_WAYPOINTS.map((wp) => {
            const isSelected = currentWaypoint.id === wp.id;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => handleTeleportTo(wp)}
                className={`px-3 py-1.5 rounded-xl border transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black border-amber-300 shadow-md'
                    : 'bg-white/10 border-white/15 text-slate-200 hover:text-white hover:bg-white/20'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>{wp.name.split(' (')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Cụm công cụ phụ trợ bên phải */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (isAutoTourActive) {
                stopAutoTour();
              } else {
                startAutoTour(0);
              }
            }}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md ${
              isAutoTourActive
                ? 'bg-rose-700 border-amber-400 text-amber-200 animate-pulse'
                : 'bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 border-amber-400/60 text-white'
            }`}
            title="Bật/Tắt Tour Hướng dẫn viên số tự động"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">{isAutoTourActive ? `Dừng Tour (${tourStepIndex + 1}/8)` : 'Tour Tự Động 360°'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              hcmSfx.playClick(900);
              setSelectedVideo(VR_VIDEOS[0]);
            }}
            className="px-3 py-1.5 rounded-xl border border-rose-400/60 bg-gradient-to-r from-rose-800 to-rose-900 hover:from-rose-700 hover:to-rose-800 text-amber-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md transition-all"
            title="Mở màn hình TV xem 4 tập phim tư liệu lịch sử"
          >
            <Film className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">Phim TV Tư Liệu (4 Tập)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowMinimap(!showMinimap)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md ${
              showMinimap
                ? 'bg-rose-700 border-amber-400 text-amber-200'
                : 'bg-white/10 border-white/20 text-slate-200 hover:text-white hover:bg-white/20'
            }`}
            title="Mở sơ đồ mặt bằng thu nhỏ"
          >
            <Compass className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">Sơ Đồ Mặt Bằng</span>
          </button>

          {onOpenHeritageMap && (
            <button
              type="button"
              onClick={onOpenHeritageMap}
              className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/60 text-amber-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Bản Đồ Đất Thủ</span>
            </button>
          )}
        </div>
      </div>

      {/* =========================================================================
          8. SƠ ĐỒ MẶT BẰNG THU NHỎ (Interactive Minimap HUD)
          ========================================================================= */}
      {showMinimap && (
        <div className="absolute bottom-16 right-4 sm:right-6 z-40 w-72 sm:w-80 p-4 rounded-3xl bg-slate-950/95 border-2 border-amber-400/80 shadow-2xl text-white space-y-3 animate-in fade-in zoom-in-95 backdrop-blur-lg">
          <div className="flex items-center justify-between border-b border-white/15 pb-2">
            <div className="flex items-center gap-2 font-bold text-xs text-amber-300">
              <Compass className="w-4 h-4 text-amber-400" />
              <span>SƠ ĐỒ KHÔNG GIAN TRIỂN LÃM 3D</span>
            </div>
            <button
              type="button"
              onClick={() => setShowMinimap(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="relative aspect-[4/3] rounded-2xl bg-stone-900 border border-white/20 overflow-hidden p-3 flex flex-col justify-between">
            {/* Vị trí gian khánh tiết trên mặt bằng */}
            <div className="text-center font-bold text-[10px] text-amber-300 uppercase tracking-widest bg-rose-950/80 py-1 rounded-lg border border-rose-500/40">
              Gian Khánh Tiết &amp; Đền Tưởng Niệm
            </div>

            {/* Các điểm neo trên mặt bằng 2D */}
            <div className="relative w-full h-32 my-auto">
              {VR_WAYPOINTS.map((wp) => {
                const isCur = currentWaypoint.id === wp.id;
                return (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => handleTeleportTo(wp)}
                    style={{
                      left: `${wp.xPercent}%`,
                      top: `${wp.yPercent}%`
                    }}
                    className={`-translate-x-1/2 -translate-y-1/2 absolute w-5 h-5 rounded-full flex items-center justify-center cursor-pointer transition-transform ${
                      isCur ? 'bg-amber-400 ring-4 ring-amber-300/50 scale-125' : 'bg-rose-600 hover:scale-120'
                    }`}
                    title={wp.name}
                  >
                    <span className="w-2 h-2 rounded-full bg-slate-950" />
                  </button>
                );
              })}
            </div>

            <div className="text-[10px] text-center text-slate-400 italic">
              Bấm vào các chấm tròn để dịch chuyển tức thời
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          9. MODAL SOI HIỆN VẬT SIÊU PHÂN GIẢI (Deep Zoom Lightbox)
          ========================================================================= */}
      {selectedExhibit && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setSelectedExhibit(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90%] overflow-y-auto rounded-3xl bg-slate-950 border-2 border-amber-400 shadow-2xl p-5 sm:p-6 text-white space-y-4 animate-in fade-in zoom-in-95"
          >
            <div className="flex items-start justify-between gap-3 border-b border-white/15 pb-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-rose-700 text-amber-200 text-[10px] font-mono font-bold uppercase tracking-wider">
                  {selectedExhibit.period} · {selectedExhibit.location}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-black text-amber-100 mt-1">
                  {selectedExhibit.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedExhibit(null)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-6 rounded-2xl overflow-hidden border border-amber-400/40 bg-black aspect-[4/3]">
                <img
                  src={selectedExhibit.imageUrl}
                  alt={selectedExhibit.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 cursor-zoom-in"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/hcm-space/card-tac-pham.jpg';
                  }}
                />
              </div>

              <div className="md:col-span-6 space-y-3 text-xs sm:text-sm">
                <p className="text-amber-100 font-medium leading-relaxed">
                  {selectedExhibit.summary}
                </p>

                <div className="space-y-1.5 text-slate-300 text-xs">
                  {selectedExhibit.details.map((d, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleVoiceNarration(selectedExhibit.audioGuideText)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-rose-700 to-amber-600 hover:from-rose-600 hover:to-amber-500 text-white font-bold text-xs shadow-lg cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-amber-200" />
                    <span>Nghe Thuyết Minh Hiện Vật</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          10. MODAL XEM PHIM TƯ LIỆU TỪ MÀN HÌNH TV (Interactive TV Video Lightbox)
          ========================================================================= */}
      {selectedVideo && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-3xl bg-slate-950 border-2 border-amber-400 shadow-2xl p-4 sm:p-5 text-white space-y-3 animate-in fade-in zoom-in-95"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-2">
              <div className="flex items-center gap-2">
                <Film className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-sm sm:text-base text-amber-100">{selectedVideo.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cụm 4 tập video tư liệu */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 pb-2">
              {VR_VIDEOS.map((vid, idx) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setSelectedVideo(vid)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedVideo.id === vid.id
                      ? 'bg-amber-600 text-white shadow-xs border border-amber-300'
                      : 'bg-white/10 text-slate-300 hover:bg-white/20 border border-white/10'
                  }`}
                >
                  Tập 0{idx + 1}: {vid.title.split(':')[0]}
                </button>
              ))}
            </div>

            <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/20 bg-black">
              <iframe
                src={selectedVideo.url}
                title={selectedVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <p className="text-xs text-slate-300 italic">{selectedVideo.desc}</p>
          </div>
        </div>
      )}

      {/* =========================================================================
          11. LỚP PHỦ KÍNH THỰC TẾ ẢO VR (Stereoscopic Cardboard Overlay)
          ========================================================================= */}
      {isVrHeadsetMode && (
        <div className="absolute inset-0 z-45 pointer-events-none flex">
          <div className="w-1/2 h-full border-r-2 border-dashed border-cyan-400/50 flex items-center justify-center">
            <span className="w-4 h-4 rounded-full border border-cyan-400/60 bg-cyan-400/20 animate-ping" />
          </div>
          <div className="w-1/2 h-full flex items-center justify-center">
            <span className="w-4 h-4 rounded-full border border-cyan-400/60 bg-cyan-400/20 animate-ping" />
          </div>
          <div className="absolute top-16 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-cyan-950/90 border border-cyan-400 text-[10.5px] text-cyan-300 font-bold uppercase tracking-widest shadow-2xl backdrop-blur-md">
            🥽 CHẾ ĐỘ KÍNH THỰC TẾ ẢO VR (CARDBOARD STEREO)
          </div>
        </div>
      )}
    </div>
  );
};
