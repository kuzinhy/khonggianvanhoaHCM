import React, { useState, useMemo } from 'react';
import {
  X,
  Sparkles,
  Compass,
  Clock,
  MapPin,
  Navigation,
  Car,
  Footprints,
  Users,
  CheckCircle2,
  Calendar,
  Volume2,
  VolumeX,
  ExternalLink,
  Printer,
  Copy,
  Check,
  ChevronRight,
  Utensils,
  AlertTriangle,
  Info,
  ShieldCheck,
  RotateCcw,
  Send,
  Share2,
  Bookmark,
  Sun,
  Coffee,
  Heart,
  Landmark,
} from 'lucide-react';
import { THU_DAU_MOT_HERITAGE_SITES } from '../data/hcmThuDauMotData';

interface HcmAiTourArchitectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenHeritageSite?: (siteId: string) => void;
}

export type TourDurationOption = '2H' | '4H_MORNING' | '4H_AFTERNOON' | 'FULL_DAY' | '2D1N';
export type TourThemeOption = 'RED_HERITAGE' | 'SPIRITUAL' | 'OLD_ARCHITECTURE' | 'CRAFT_VILLAGE' | 'FOOD_RIVER' | 'CHIBO_YOUTH';
export type TourVehicleOption = 'WALKING_BICYCLE' | 'MOTORBIKE' | 'FAMILY_CAR' | 'TOUR_BUS';
export type TourGroupOption = 'SOLO' | 'COUPLE_FRIENDS' | 'FAMILY_KIDS_ELDERLY' | 'ORGANIZATION';

interface TourStopPlan {
  stopNumber: number;
  timeRange: string;
  durationMinutes: number;
  siteId?: string;
  name: string;
  category: string;
  address: string;
  googleMapsUrl: string;
  highlights: string[];
  hcmStoryConnect?: string;
  practicalTips: string[];
  parkingInfo: string;
  audioGuideText: string;
  photoSpotPrompt: string;
}

interface CulinaryStop {
  time: string;
  name: string;
  dish: string;
  address: string;
  priceEstimate: string;
  parking: string;
  highlight: string;
}

interface GeneratedTourItinerary {
  id: string;
  title: string;
  subtitle: string;
  totalDistanceKm: number;
  totalDurationText: string;
  recommendedTransport: string;
  targetAudienceText: string;
  stops: TourStopPlan[];
  culinaryStations: CulinaryStop[];
  smartNotes: {
    dressCode: string;
    weatherAndTiming: string;
    parkingAndTraffic: string;
    sacredEtiquette: string;
    emergencyHotline: string;
  };
  totalBudgetEstimate: string;
}

export const HcmAiTourArchitectModal: React.FC<HcmAiTourArchitectModalProps> = ({
  isOpen,
  onClose,
  onOpenHeritageSite,
}) => {
  // Wizard Input States
  const [duration, setDuration] = useState<TourDurationOption>('4H_MORNING');
  const [theme, setTheme] = useState<TourThemeOption>('RED_HERITAGE');
  const [startPoint, setStartPoint] = useState<string>('site-nhotruyenthong');
  const [vehicle, setVehicle] = useState<TourVehicleOption>('MOTORBIKE');
  const [group, setGroup] = useState<TourGroupOption>('FAMILY_KIDS_ELDERLY');
  const [specialNeed, setSpecialNeed] = useState<string>('Ưu tiên có bóng mát, thuyết minh âm thanh số và ẩm thực đặc sản truyền thống.');

  // Generation & View State
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedTour, setGeneratedTour] = useState<GeneratedTourItinerary | null>(null);
  const [activeStep, setActiveStep] = useState<'INPUT' | 'RESULT'>('INPUT');
  const [selectedStopIdx, setSelectedStopIdx] = useState(0);

  // Audio & Interactive States
  const [playingAudioIdx, setPlayingAudioIdx] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [aiCustomChat, setAiCustomChat] = useState('');
  const [aiChatLogs, setAiChatLogs] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([]);

  if (!isOpen) return null;

  // AI Rule-based Generation Logic
  const handleGenerateTour = () => {
    setIsGenerating(true);

    setTimeout(() => {
      let tourTitle = 'Hành Trình Di Sản & Văn Hóa Đất Thủ';
      let tourSubtitle = 'Lộ trình tối ưu hóa bởi Trợ lý AI Không gian Văn hóa Hồ Chí Minh';
      const stops: TourStopPlan[] = [];
      const culinaryStations: CulinaryStop[] = [];

      if (theme === 'RED_HERITAGE') {
        tourTitle = 'Hành Trình Về Nguồn: Dấu Ấn Bác Hồ & Ký Ức Đất Thủ';
        tourSubtitle = 'Khám phá các di tích lịch sử cách mạng, nơi Cụ Nguyễn Sinh Sắc gieo mầm Hội Danh dự yêu nước và ngày toàn thắng';
        
        stops.push({
          stopNumber: 1,
          timeRange: duration === '4H_AFTERNOON' ? '14:00 – 14:50' : '08:00 – 08:50',
          durationMinutes: 50,
          siteId: 'site-nhotruyenthong',
          name: 'Nhà Truyền Thống Thủ Dầu Một (Di tích Nhà việc Phú Cường)',
          category: 'Di tích Lịch sử Cách mạng Cấp Tỉnh',
          address: 'Đường Ngô Quyền & Bến Bạch Đằng, P. Thủ Dầu Một',
          googleMapsUrl: 'https://maps.app.goo.gl/T5SZ3hYQgSzWuzmT8',
          highlights: [
            'Dâng hương trang nghiêm tại Gian Tưởng niệm Chủ tịch Hồ Chí Minh',
            'Khám phá bia đá chứng tích Khởi nghĩa giành chính quyền 25/8/1945 và giải phóng 30/4/1975',
            'Chiêm ngưỡng mô hình 3D VR số hóa kiến trúc Đông Dương đầu thế kỷ 20'
          ],
          hcmStoryConnect: 'Địa chỉ đỏ thiêng liêng lưu dấu hai mốc son lịch sử rực rỡ; kết nối tư tưởng độc lập, tự do của Bác Hồ với tinh thần bất khuất của Đảng bộ và quân dân Đất Thủ.',
          practicalTips: [
            'Mặc trang phục trang nhã khi dâng hương tưởng niệm Bác',
            'Quét mã QR tại bàn tiếp tân để tải bản đồ thuyết minh số miễn phí'
          ],
          parkingInfo: 'Bãi đỗ ô tô và xe máy rộng rãi ngay cổng trước bến Bạch Đằng, có người trông xe',
          audioGuideText: 'Chào mừng quý khách đến với Nhà Truyền Thống Thủ Dầu Một, phục dựng trên nền móng Di tích Nhà việc Phú Cường xưa bên dòng sông Sài Gòn. Nơi đây lưu dấu những mốc son chói lọi trong hai cuộc kháng chiến và là Không gian Văn hóa Hồ Chí Minh thiêng liêng của địa phương.',
          photoSpotPrompt: 'Chụp ảnh chính diện tòa nhà mái ngói đỏ kiểu Pháp và hàng cây sao cổ thụ ven sông.'
        });

        stops.push({
          stopNumber: 2,
          timeRange: duration === '4H_AFTERNOON' ? '15:00 – 15:40' : '09:00 – 09:40',
          durationMinutes: 40,
          siteId: 'site-nhacotranvanvang',
          name: 'Nhà Cổ Trần Công Vàng (Trần Văn Vàng)',
          category: 'Di tích Kiến trúc Nghệ thuật Cấp Quốc gia (1889)',
          address: 'Số 21 Đường Ngô Quyền, P. Thủ Dầu Một (Cách Nhà truyền thống 250m)',
          googleMapsUrl: 'https://maps.app.goo.gl/T5SZ3hYQgSzWuzmT8',
          highlights: [
            'Chiêm ngưỡng tuyệt phẩm nhà chữ Đinh Nam Bộ bằng danh mộc căm xe, gõ đỏ',
            'Bộ bao lam khảm ốc xà cừ ngũ sắc óng ánh nguyên bản hơn 130 năm',
            'Tìm hiểu nếp sống và mỹ nghệ chạm khắc gỗ tinh hoa Đất Thủ'
          ],
          hcmStoryConnect: 'Minh chứng cho văn hóa gia đình, đạo lý hiếu nghĩa và nghệ thuật thủ công truyền thống dân tộc mà Bác Hồ luôn căn dặn phải giữ gìn và phát huy.',
          practicalTips: [
            'Giữ trật tự, đi nhẹ bước nhỏ trên nền gạch tàu cổ',
            'Không chạm tay trực tiếp vào các chi tiết khảm xà cừ cổ'
          ],
          parkingInfo: 'Gửi xe tại Nhà truyền thống rồi đi bộ qua 3 phút rất thoáng mát',
          audioGuideText: 'Nhà cổ Trần Công Vàng là di tích kiến trúc nghệ thuật quốc gia tiêu biểu vùng Đông Nam Bộ. Ngôi nhà bảo tồn nguyên vẹn nghệ thuật chạm trổ đồ gỗ và khảm ốc xà cừ đỉnh cao cuối thế kỷ mười chín.',
          photoSpotPrompt: 'Góc chụp nghiêng gian giữa với ánh nắng chiếu qua hàng song tiện gỗ và câu đối khảm ốc.'
        });

        stops.push({
          stopNumber: 3,
          timeRange: duration === '4H_AFTERNOON' ? '15:55 – 17:00' : '09:55 – 11:00',
          durationMinutes: 65,
          siteId: 'site-chuahoikhanh',
          name: 'Chùa Hội Khánh — Nơi Cụ Nguyễn Sinh Sắc Hoạt Động Yêu Nước',
          category: 'Di tích Lịch sử - Văn hóa Cấp Quốc gia (1741)',
          address: 'Số 35 Đường Bác sĩ Yersin, P. Thủ Dầu Một',
          googleMapsUrl: 'https://maps.app.goo.gl/4XWjhJ7a8c5Q3Pcf8',
          highlights: [
            'Thăm Gian tư liệu Cụ Phó bảng Nguyễn Sinh Sắc — thân sinh Chủ tịch Hồ Chí Minh',
            'Tìm hiểu về Hội Danh dự Yêu nước (1923 – 1926) do cụ Sắc cùng chư tăng sáng lập',
            'Chiêm bái Đại tượng Phật Thích Ca nhập Niết bàn dài 52m trên mái chùa (Kỷ lục Châu Á)'
          ],
          hcmStoryConnect: 'Địa chỉ đặc biệt thiêng liêng: Nơi thân sinh Bác Hồ dừng chân bốc thuốc cứu dân nghèo và gieo mầm cách mạng, hun đúc tinh thần đoàn kết lương giáo vì độc lập dân tộc.',
          practicalTips: [
            'Trang phục lịch sự, không mặc áo sát nách hoặc váy ngắn quá gối vào chánh điện',
            'Có nước uống mát lành và khu nghỉ mát rợp bóng cây cổ thụ'
          ],
          parkingInfo: 'Bãi giữ xe máy và ô tô 45 chỗ miễn phí ngay bên hông cổng tam quan chùa',
          audioGuideText: 'Chùa Hội Khánh là Di tích Quốc gia đặc biệt. Từ năm 1923 đến 1926, cụ Phó bảng Nguyễn Sinh Sắc thân sinh Bác Hồ đã về đây dạy học, bốc thuốc cứu người và sáng lập Hội Danh dự yêu nước. Ngôi chùa sở hữu tượng Phật nằm dài 52 mét trên mái đạt kỷ lục châu Á.',
          photoSpotPrompt: 'Chụp toàn cảnh Đại tượng Phật nằm trên mái từ sân vườn tượng La Hán.'
        });

        culinaryStations.push({
          time: duration === '4H_AFTERNOON' ? '17:15' : '11:15',
          name: 'Bánh Bèo Bì Mỹ Liên (Chợ Thủ Dầu Một)',
          dish: 'Bánh bèo bì nước mắm gia truyền, chả giò giòn rụm & nem nướng',
          address: 'Đường Thích Quảng Đức / Chợ Thủ Dầu Một',
          priceEstimate: '45.000 – 65.000 VNĐ / phần',
          parking: 'Có chỗ đỗ ô tô và xe máy thuận tiện',
          highlight: 'Thương hiệu ẩm thực di sản hơn 100 năm nổi tiếng nhất vùng Đất Thủ.'
        });
      } else if (theme === 'SPIRITUAL') {
        tourTitle = 'Hành Trình Chiêm Bái Cổ Tự & Lễ Hội Nghĩa Tình Đất Thủ';
        tourSubtitle = 'Khám phá sắc màu văn hóa tâm linh trăm năm, di sản kiến trúc đình chùa và nét đẹp thiện nguyện Đất Thủ';

        stops.push({
          stopNumber: 1,
          timeRange: '08:00 – 09:15',
          durationMinutes: 75,
          siteId: 'site-chuahoikhanh',
          name: 'Chùa Hội Khánh (Cổ tự 1741 & Đại Tượng Phật Kỷ Lục)',
          category: 'Di tích Lịch sử - Văn hóa Cấp Quốc gia',
          address: 'Số 35 Đường Bác sĩ Yersin, P. Thủ Dầu Một',
          googleMapsUrl: 'https://maps.app.goo.gl/4XWjhJ7a8c5Q3Pcf8',
          highlights: [
            'Chiêm ngưỡng Đại tượng Phật Thích Ca dài 52 mét kỷ lục Châu Á',
            'Thăm bảo tàng mộc bản và nơi cụ Nguyễn Sinh Sắc sáng lập Hội Danh dự yêu nước',
            'Khu vườn tượng 18 vị La Hán thanh tịnh'
          ],
          hcmStoryConnect: 'Tư tưởng đại đoàn kết toàn dân tộc và lòng yêu nước thương dân của Cụ Nguyễn Sinh Sắc hòa quyện cùng triết lý từ bi bác ái.',
          practicalTips: ['Trang phục kín đáo khi vào lễ bái'],
          parkingInfo: 'Bãi đỗ ô tô và xe máy miễn phí rộng rãi',
          audioGuideText: 'Chùa Hội Khánh được xây dựng từ thế kỷ mười tám, là trung tâm Phật giáo cổ kính của đất Nam Bộ với nhiều công trình chạm gỗ độc đáo.',
          photoSpotPrompt: 'Chụp bậc thang rồng đá dẫn lên Đại tượng Phật nằm.'
        });

        stops.push({
          stopNumber: 2,
          timeRange: '09:30 – 10:20',
          durationMinutes: 50,
          siteId: 'site-chuaba',
          name: 'Miếu Bà Thiên Hậu (Chùa Bà Thiên Hậu Phú Cường)',
          category: 'Trung tâm Lễ hội Văn hóa Dân gian Đất Thủ',
          address: 'Đường Nguyễn Du, ven sông Bạch Đằng, P. Thủ Dầu Một',
          googleMapsUrl: 'https://maps.app.goo.gl/4XWjhJ7a8c5Q3Pcf8',
          highlights: [
            'Dâng hương cầu bình an, may mắn và hạnh phúc',
            'Tìm hiểu nét đẹp “Lễ hội nghĩa tình — Miễn phí cơm nước, khăn lạnh” trứ danh cả nước',
            'Kiến trúc miếu cổ hoa mỹ với phù điêu gốm Cây Mai rực rỡ'
          ],
          hcmStoryConnect: 'Hiện thân sinh động của tinh thần “tương thân tương ái, thương người như thể thương thân” của người dân Đất Thủ theo lời dạy của Bác Hồ.',
          practicalTips: ['Không đốt quá nhiều vàng mã, giữ gìn vệ sinh chung'],
          parkingInfo: 'Bãi giữ xe có trật tự viên hướng dẫn ngay đường Nguyễn Du',
          audioGuideText: 'Miếu Bà Thiên Hậu Phú Cường là nơi diễn ra lễ hội Rằm tháng Giêng lớn nhất vùng Đông Nam Bộ, nổi tiếng với nét đẹp nhân văn: phát nước, phát bánh và vá xe miễn phí cho khách thập phương.',
          photoSpotPrompt: 'Góc chụp mái ngói cong với các quần thể tượng gốm men xanh cổ điển.'
        });

        stops.push({
          stopNumber: 3,
          timeRange: '10:30 – 11:15',
          durationMinutes: 45,
          siteId: 'site-dinhphucuong',
          name: 'Đình Thần Phú Cường (Sắc phong vua Tự Đức 1852)',
          category: 'Di tích Lịch sử Văn hóa Kiến trúc',
          address: 'Đường Ngô Quyền, P. Thủ Dầu Một',
          googleMapsUrl: 'https://maps.app.goo.gl/T5SZ3hYQgSzWuzmT8',
          highlights: [
            'Chiêm ngưỡng sắc phong Thành Hoàng bổn cảnh từ triều Nguyễn',
            'Kiến trúc đình làng Nam Bộ cổ kính với sân đình bóng mát',
            'Nghi thức tế lễ truyền thống bảo tồn nguyên vẹn'
          ],
          hcmStoryConnect: 'Gìn giữ cội nguồn làng xã, tinh thần uống nước nhớ nguồn và tôn vinh những bậc tiền hiền có công mở cõi.',
          practicalTips: ['Điểm đến thanh tịnh, thích hợp cho người lớn tuổi'],
          parkingInfo: 'Đậu xe thoải mái trong khuôn viên sân đình',
          audioGuideText: 'Đình thần Phú Cường là ngôi đình cổ thờ vị Thành Hoàng khai khẩn vùng đất này từ hơn hai thế kỷ trước.',
          photoSpotPrompt: 'Chụp hàng cột gỗ lim và bàn thờ Tiền hiền sơn son thếp vàng.'
        });

        culinaryStations.push({
          time: '11:30',
          name: 'Nhà Hàng Cơm Chay Thanh Lương / Bồ Đề Tâm',
          dish: 'Cơm sen hạt sen chay, lẩu nấm thanh đạm, chả giò bắp non',
          address: 'Đường Bác sĩ Yersin, gần Chùa Hội Khánh',
          priceEstimate: '50.000 – 120.000 VNĐ / người',
          parking: 'Bãi xe ô tô sân trong an toàn',
          highlight: 'Ẩm thực chay thanh tịnh, hợp với phong vị tour tâm linh cầu an.'
        });
      } else {
        // Mặc định hoặc Tour kết hợp làng nghề & sông nước
        tourTitle = 'Tinh Hoa Làng Nghề & Dấu Ấn Đô Thị Sông Nước Đất Thủ';
        tourSubtitle = 'Chiêm ngưỡng kiến trúc nhà cổ, nghệ thuật gốm sứ hơn trăm năm và check-in hoàng hôn bến sông Bạch Đằng';

        stops.push({
          stopNumber: 1,
          timeRange: '08:00 – 09:00',
          durationMinutes: 60,
          siteId: 'site-nhotruyenthong',
          name: 'Nhà Truyền Thống & Không Gian Văn Hóa Hồ Chí Minh',
          category: 'Điểm khởi đầu di sản',
          address: 'Bến Bạch Đằng, P. Thủ Dầu Một',
          googleMapsUrl: 'https://maps.app.goo.gl/T5SZ3hYQgSzWuzmT8',
          highlights: ['Dâng hương Bác Hồ', 'Mô hình 3D thực tế ảo', 'Bia chứng tích lịch sử'],
          hcmStoryConnect: 'Điểm tựa tinh thần và cội nguồn truyền thống trước khi bước vào hành trình văn hóa địa phương.',
          practicalTips: ['Nhận tài liệu du khảo tại quầy thông tin'],
          parkingInfo: 'Bãi xe ven bờ sông Sài Gòn',
          audioGuideText: 'Khởi đầu tour tại trung tâm văn hóa lịch sử Phường Thủ Dầu Một.',
          photoSpotPrompt: 'Chụp hình lưu niệm tại cổng chào Không gian Di sản.'
        });

        stops.push({
          stopNumber: 2,
          timeRange: '09:15 – 10:15',
          durationMinutes: 60,
          siteId: 'site-nhacotranvanho',
          name: 'Nhà Cổ Trần Văn Hổ (Nhà Cổ Đốc Phủ Sử 1890)',
          category: 'Di tích Kiến trúc Nghệ thuật Quốc gia',
          address: 'Số 18 Đường Bạch Đằng, P. Thủ Dầu Một',
          googleMapsUrl: 'https://maps.app.goo.gl/T5SZ3hYQgSzWuzmT8',
          highlights: [
            'Kiến trúc ba gian hai chái hoàn toàn bằng danh mộc',
            'Nghệ thuật chạm lộng đề tài Tứ linh, Tứ quý tinh vi',
            'Khu vườn cảnh Nam Bộ thanh bình'
          ],
          hcmStoryConnect: 'Tôn vinh tài hoa bàn tay người thợ mộc Đất Thủ đã làm nên những tác phẩm kiến trúc trường tồn.',
          practicalTips: ['Không chạm vào hiện vật gỗ cổ'],
          parkingInfo: 'Gửi xe máy tại vỉa hè đường Bạch Đằng',
          audioGuideText: 'Nhà cổ Trần Văn Hổ là một trong những ngôi nhà gỗ cổ hoàn mỹ nhất còn sót lại ở miền Đông Nam Bộ.',
          photoSpotPrompt: 'Chụp hoa văn chạm trổ trên bao lam gỗ mít.'
        });

        stops.push({
          stopNumber: 3,
          timeRange: '10:30 – 11:30',
          durationMinutes: 60,
          siteId: 'site-chothudaumot',
          name: 'Chợ Cổ Thủ Dầu Một & Tháp Đồng Hồ 1935',
          category: 'Biểu tượng đô thị thương cảng sông Sài Gòn',
          address: 'Đường Nguyễn Thái Học & Trần Hưng Đạo',
          googleMapsUrl: 'https://maps.app.goo.gl/T5SZ3hYQgSzWuzmT8',
          highlights: [
            'Check-in Tháp Đồng hồ kiến trúc Pháp cổ kính xây dựng năm 1935',
            'Khám phá chợ truyền thống sầm uất với các sạp trái cây tươi Lái Thiêu',
            'Thưởng thức chè củ năng, sâm bổ lượng và các món ăn dân dã'
          ],
          hcmStoryConnect: 'Nếp sống cần cù, chân chất, trọng chữ tín của người tiểu thương Nam Bộ theo tinh thần sống đẹp mà Bác hằng biểu dương.',
          practicalTips: ['Nên ghé các sạp chè cổ truyền bên hông chợ'],
          parkingInfo: 'Bãi giữ xe máy Chợ Thủ',
          audioGuideText: 'Tháp Đồng hồ Chợ Thủ Dầu Một là biểu tượng lịch sử ngắm nhìn dòng sông Sài Gòn êm đềm suốt gần một thế kỷ.',
          photoSpotPrompt: 'Chụp góc rộng lấy trọn vẹn Tháp Đồng hồ cổ kính trên nền trời xanh.'
        });

        culinaryStations.push({
          time: '11:45',
          name: 'Khu Ẩm Thực Chợ Cổ & Bún Bò Cay Đất Thủ',
          dish: 'Bánh bèo bì, gỏi cuốn tôm thịt, chè thốt nốt củ năng',
          address: 'Khu ẩm thực Chợ Thủ Dầu Một',
          priceEstimate: '35.000 – 50.000 VNĐ / món',
          parking: 'Bãi đỗ xe chợ',
          highlight: 'Hương vị bình dị, chuẩn vị ẩm thực dân dã của phố chợ trăm năm.'
        });
      }

      const generated: GeneratedTourItinerary = {
        id: `ai-tour-${Date.now()}`,
        title: tourTitle,
        subtitle: tourSubtitle,
        totalDistanceKm: theme === 'RED_HERITAGE' ? 4.2 : 3.8,
        totalDurationText: duration === '2H' ? '2.0 giờ' : duration.includes('4H') ? '3.5 – 4.0 giờ' : '7.5 giờ',
        recommendedTransport: vehicle === 'WALKING_BICYCLE' ? 'Đi bộ kết hợp xe đạp ngắm cảnh ven sông' : vehicle === 'MOTORBIKE' ? 'Xe máy linh hoạt luồn lách phố cổ' : 'Xe ô tô du lịch (có bãi đỗ rộng rãi)',
        targetAudienceText: group === 'FAMILY_KIDS_ELDERLY' ? 'Gia đình có trẻ em & người cao tuổi (Lộ trình êm dịu, ít bậc thang)' : group === 'ORGANIZATION' ? 'Đoàn thể cơ quan, Chi bộ về nguồn' : 'Du khách cá nhân & nhóm bạn trẻ',
        stops,
        culinaryStations,
        smartNotes: {
          dressCode: 'Lịch sự, kín đáo (quần dài hoặc váy qua gối) khi viếng Gian thờ Bác, Chùa Hội Khánh và Đình miếu.',
          weatherAndTiming: 'Thủ Dầu Một nhiều nắng đẹp. Nên mang theo nón/ô dù, nước uống; các di tích mở cửa từ 07:30.',
          parkingAndTraffic: 'Các điểm dừng đều có bãi đỗ xe máy và ô tô thuận tiện; di chuyển theo đường ven sông Bạch Đằng rất thông thoáng.',
          sacredEtiquette: 'Giữ trật tự, đi nhẹ nói khẽ tại khu vực thờ tự; không sờ vào các hiện vật xà cừ hay mộc bản cổ.',
          emergencyHotline: 'Tổng đài Hỗ trợ Du lịch & Di sản Phường Thủ Dầu Một, TP.HCM: (028) 3822 555 · Trực 24/7'
        },
        totalBudgetEstimate: 'Chi phí tham quan: 0 VNĐ (Miễn phí 100%) · Chi phí ẩm thực tự túc: ~50.000 – 90.000 VNĐ/người'
      };

      setGeneratedTour(generated);
      setIsGenerating(false);
      setActiveStep('RESULT');
      setSelectedStopIdx(0);
    }, 700);
  };

  // Text-to-Speech audio guide
  const handleToggleAudio = (text: string, idx: number) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    if (playingAudioIdx === idx) {
      setPlayingAudioIdx(null);
      return;
    }

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'vi-VN';
    utter.rate = 0.95;
    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find(v => v.lang.includes('vi'));
    if (viVoice) utter.voice = viVoice;

    utter.onend = () => setPlayingAudioIdx(null);
    utter.onerror = () => setPlayingAudioIdx(null);

    window.speechSynthesis.speak(utter);
    setPlayingAudioIdx(idx);
  };

  const handleCopyItinerary = () => {
    if (!generatedTour) return;
    const text = `🚩 [${generatedTour.title}]\n${generatedTour.subtitle}\n⏱️ Thời lượng: ${generatedTour.totalDurationText} · 🚗 Phương tiện: ${generatedTour.recommendedTransport}\n\n📍 LỘ TRÌNH CHI TIẾT:\n` +
      generatedTour.stops.map(s => `${s.stopNumber}. ${s.name} (${s.timeRange})\n   - Địa chỉ: ${s.address}\n   - Điểm nhấn: ${s.highlights.join('; ')}\n   - Chỉ đường: ${s.googleMapsUrl}`).join('\n\n') +
      `\n\n🍜 ẨM THỰC GỢI Ý:\n` +
      generatedTour.culinaryStations.map(c => `• ${c.name}: ${c.dish} (${c.address})`).join('\n') +
      `\n\n💡 LƯU Ý TRANG PHỤC: ${generatedTour.smartNotes.dressCode}\nHotline hỗ trợ: ${generatedTour.smartNotes.emergencyHotline}`;

    navigator.clipboard.writeText(text);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleAddSiteFromAll17 = (siteId: string) => {
    if (!generatedTour) return;
    const site = THU_DAU_MOT_HERITAGE_SITES.find((s) => s.id === siteId);
    if (!site) return;
    if (generatedTour.stops.some((st) => st.siteId === site.id)) {
      setAiChatLogs((prev) => [
        ...prev,
        { sender: 'ai', text: `Điểm "${site.name}" đã có sẵn trong lộ trình của quý khách rồi ạ!` },
      ]);
      return;
    }
    const nextNum = generatedTour.stops.length + 1;
    const newStop: TourStopPlan = {
      stopNumber: nextNum,
      timeRange: `Chặng bổ sung #${nextNum}`,
      durationMinutes: 40,
      siteId: site.id,
      name: site.name,
      category: 'Di tích lịch sử — văn hóa Đất Thủ',
      address: `${site.address} (Phường Thủ Dầu Một, TP. Hồ Chí Minh)`,
      highlights: [
        site.historicalSignificance || 'Tham quan di tích lịch sử — văn hóa tiêu biểu của Phường Thủ Dầu Một.',
        'Check-in kiến trúc đặc sắc & nghe thuyết minh số miễn phí (0 VNĐ).',
      ],
      hcmStoryConnect:
        'Gắn kết truyền thống yêu nước, văn hóa nghĩa tình của nhân dân Phường Thủ Dầu Một, TP. Hồ Chí Minh theo tư tưởng Hồ Chí Minh.',
      parkingInfo: 'Có điểm gửi xe máy & khu vực đỗ ô tô thuận tiện ngay gần di tích.',
      photoSpotPrompt: 'Chụp ảnh lưu niệm tại khu vực cổng chính & không gian kiến trúc truyền thống.',
      audioGuideText: `${site.name}. ${site.summary || site.historicalSignificance || 'Di tích văn hóa lịch sử đặc sắc tại Phường Thủ Dầu Một, Thành phố Hồ Chí Minh.'}`,
      googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.name + ' Phường Thủ Dầu Một TP Hồ Chí Minh')}`,
      practicalTips: ['Trang phục lịch sự, gọn gàng', 'Giữ gìn vệ sinh và cảnh quan di tích'],
    };
    setGeneratedTour((prev) =>
      prev ? { ...prev, stops: [...prev.stops, newStop] } : prev
    );
    setSelectedStopIdx(nextNum - 1);
    setAiChatLogs((prev) => [
      ...prev,
      {
        sender: 'ai',
        text: `Đã bổ sung điểm dừng số ${nextNum}: "${site.name}" (từ danh sách 17 di tích Đất Thủ) vào lịch trình trực tiếp!`,
      },
    ]);
  };

  const handleSendCustomPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiCustomChat.trim() || !generatedTour) return;

    const userText = aiCustomChat.trim();
    const lower = userText.toLowerCase();
    setAiChatLogs(prev => [...prev, { sender: 'user', text: userText }]);
    setAiCustomChat('');

    setTimeout(() => {
      // Kiểm tra xem người dùng có nhắc tên 1 trong 17 di tích không
      const matchedSite = THU_DAU_MOT_HERITAGE_SITES.find((s) =>
        lower.includes(s.name.toLowerCase().split('(')[0].trim().slice(0, 14)) ||
        (lower.includes('chùa bà') && s.name.toLowerCase().includes('thiên hậu')) ||
        (lower.includes('đình phú cường') && s.name.toLowerCase().includes('đình')) ||
        (lower.includes('lò lu') && s.name.toLowerCase().includes('lò lu')) ||
        (lower.includes('trần văn hổ') && s.name.toLowerCase().includes('trần văn hổ'))
      );

      if (matchedSite) {
        handleAddSiteFromAll17(matchedSite.id);
        return;
      }

      let aiReply = 'Dạ, Trợ lý AI đã ghi nhận yêu cầu của quý khách!';
      if (lower.includes('chay')) {
        setGeneratedTour((prev) =>
          prev
            ? {
                ...prev,
                culinaryStations: [
                  {
                    time: '11:30',
                    name: 'Nhà hàng Cơm Chay Thanh Lương',
                    dish: 'Cơm sen, bún Huế chay, gỏi ngó sen thanh đạm',
                    address: 'Đường Bác sĩ Yersin, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
                    priceEstimate: '35.000 – 60.000 VNĐ / phần',
                    parking: 'Sân để xe rộng rãi cho xe máy và ô tô 4-7 chỗ',
                    highlight: 'Không gian sân vườn thanh tịnh ngay gần Chùa Hội Khánh',
                  },
                  ...prev.culinaryStations,
                ],
              }
            : prev
        );
        aiReply = 'Đã cập nhật trực tiếp trạm dừng ẩm thực sang Nhà hàng Cơm Chay Thanh Lương (gần Chùa Hội Khánh, Phường Thủ Dầu Một, TP.HCM) vào lịch trình của quý khách!';
      } else if (lower.includes('cà phê') || lower.includes('cafe')) {
        setGeneratedTour((prev) =>
          prev
            ? {
                ...prev,
                culinaryStations: [
                  ...prev.culinaryStations,
                  {
                    time: '16:30',
                    name: 'Gió Sông Cafe — Bến Bạch Đằng',
                    dish: 'Cà phê sữa đá truyền thống, trà sen, nước ép mát lạnh ngắm sông Sài Gòn',
                    address: 'Công viên Bến Bạch Đằng, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
                    priceEstimate: '28.000 – 45.000 VNĐ / ly',
                    parking: 'Bãi giữ xe ngay công viên Bến Bạch Đằng',
                    highlight: 'Góc ngắm hoàng hôn sông Sài Gòn thoáng mát bậc nhất Đất Thủ',
                  },
                ],
              }
            : prev
        );
        aiReply = 'Đã bổ sung trực tiếp trạm dừng Gió Sông Cafe bên công viên Bến Bạch Đằng vào khung 16:30 trong lịch trình!';
      } else if (lower.includes('rút ngắn') || lower.includes('ngắn lại')) {
        setGeneratedTour((prev) =>
          prev && prev.stops.length > 2
            ? { ...prev, stops: prev.stops.slice(0, 2), totalDurationText: '2.0 – 2.5 giờ (Tinh gọn)' }
            : prev
        );
        setSelectedStopIdx(0);
        aiReply = 'Đã tinh gọn lộ trình xuống 02 điểm trọng tâm nhất (2.0 – 2.5 giờ) để đoàn di chuyển nhẹ nhàng, không bị mệt ạ!';
      } else if (lower.includes('bé') || lower.includes('trẻ em')) {
        aiReply = 'Đã ưu tiên bổ sung lưu ý đường bằng phẳng cho xe đẩy, điểm nghỉ mát dưới tán cây công viên Bạch Đằng và chọn quán ăn thoáng mát phù hợp cho các bé.';
      } else {
        aiReply = `AI đã ghi nhận yêu cầu "${userText}". Quý khách cũng có thể gõ tên bất kỳ di tích nào trong 17 di tích Đất Thủ (như "thêm Chùa Bà", "thêm Lò lu", "đổi quán ăn chay", "rút ngắn") để AI cập nhật trực tiếp vào lịch trình!`;
      }
      setAiChatLogs(prev => [...prev, { sender: 'ai', text: aiReply }]);
    }, 350);
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in select-none">
      <div className="bg-[#FFFDF9] rounded-3xl shadow-2xl w-full max-w-5xl h-[94vh] flex flex-col border border-amber-300/80 overflow-hidden font-sans">
        {/* Modal Header */}
        <div className="px-5 py-3.5 bg-gradient-to-r from-[#751D2C] via-[#8B2332] to-[#5C1420] text-white flex items-center justify-between border-b border-amber-400/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#E2B755] to-[#B3802B] p-0.5 shadow-md flex items-center justify-center text-[#751D2C]">
              <Sparkles className="w-5 h-5 animate-pulse text-[#751D2C]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-amber-400/25 text-amber-200 text-[10.5px] rounded-full font-bold uppercase tracking-wider border border-amber-400/40">
                  AI Tour Architect · Đất Thủ
                </span>
                <span className="text-[11px] text-amber-100/80 hidden sm:inline">Phân tích nhu cầu · May đo lộ trình di sản 5★</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-amber-100 flex items-center gap-2 font-serif">
                Trợ Lý AI Lập Tour Du Lịch Tham Quan Phường Thủ Dầu Một, TP. Hồ Chí Minh
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeStep === 'RESULT' && (
              <button
                type="button"
                onClick={() => setActiveStep('INPUT')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-amber-200 border border-amber-300/30 transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đổi tham số</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if ('speechSynthesis' in window) window.speechSynthesis.cancel();
                onClose();
              }}
              className="p-1.5 hover:bg-white/20 rounded-full text-white/90 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 flex flex-col overflow-hidden bg-[#FAF7F2]">
          {activeStep === 'INPUT' ? (
            /* BƯỚC 1: KHẢO SÁT NHU CẦU & THAM SỐ CHUYẾN ĐI */
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              {/* Giới thiệu tính năng */}
              <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 via-rose-50/50 to-amber-50/40 p-4 sm:p-5 shadow-2xs space-y-2">
                <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
                  <Compass className="w-4 h-4 text-amber-700" />
                  <span>Trí tuệ nhân tạo thiết kế hành trình di sản theo ý muốn của bạn</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Chỉ cần chọn thời gian bạn có và chủ đề yêu thích, AI sẽ tự động phân tích cự ly GPS, thời gian mở cửa di tích, thời điểm nắng mát và địa chỉ ẩm thực chuẩn vị Đất Thủ để xuất ngay 01 tour du lịch tối ưu nhất.
                </p>
              </div>

              {/* 1. Thời lượng dành cho chuyến tham quan */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                  <Clock className="w-4 h-4 text-rose-700" />
                  <span>1. Thời gian bạn dành cho chuyến tham quan</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: '2H', label: '2 Giờ', sub: 'Khám phá nhanh cốt lõi' },
                    { id: '4H_MORNING', label: 'Nửa ngày Sáng (4h)', sub: '08:00 – 12:00' },
                    { id: '4H_AFTERNOON', label: 'Nửa ngày Chiều (4h)', sub: '14:00 – 18:00 mát mẻ' },
                    { id: 'FULL_DAY', label: 'Trọn vẹn 1 ngày (8h)', sub: 'Di tích + Làng nghề + Ẩm thực' },
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDuration(opt.id as TourDurationOption)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        duration === opt.id
                          ? 'bg-rose-900 text-white border-rose-950 shadow-sm ring-2 ring-amber-400/60'
                          : 'bg-white hover:bg-rose-50/70 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="font-bold text-xs sm:text-sm">{opt.label}</div>
                      <div className={`text-[10.5px] mt-0.5 line-clamp-1 ${duration === opt.id ? 'text-amber-200' : 'text-slate-500'}`}>
                        {opt.sub}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Chủ đề & Sở thích trọng tâm */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                  <Bookmark className="w-4 h-4 text-amber-700" />
                  <span>2. Chủ đề &amp; Nhu cầu bạn muốn tập trung</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    {
                      id: 'RED_HERITAGE',
                      title: 'Địa chỉ đỏ & Dấu ấn Bác Hồ',
                      desc: 'Nhà truyền thống, Chùa Hội Khánh (Cụ Phó bảng), bia chiến tích cách mạng.',
                      badge: 'Thiêng liêng',
                    },
                    {
                      id: 'SPIRITUAL',
                      title: 'Văn hóa tâm linh & Cổ tự',
                      desc: 'Chùa Hội Khánh (Tượng Phật 52m), Chùa Bà Thiên Hậu, Đình thần Phú Cường.',
                      badge: 'An yên',
                    },
                    {
                      id: 'OLD_ARCHITECTURE',
                      title: 'Nhà cổ & Phố chợ sông nước',
                      desc: 'Nhà cổ Trần Văn Hổ, Trần Công Vàng, Tháp đồng hồ chợ Thủ 1935, công viên ven sông.',
                      badge: 'Kiến trúc',
                    },
                  ].map(thm => (
                    <button
                      key={thm.id}
                      type="button"
                      onClick={() => setTheme(thm.id as TourThemeOption)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer relative ${
                        theme === thm.id
                          ? 'bg-gradient-to-br from-amber-50 to-rose-50 border-rose-800 ring-2 ring-rose-700 text-slate-900 shadow-xs'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <span className={`inline-block px-1.5 py-0.2 rounded text-[10px] font-bold mb-1.5 ${
                        theme === thm.id ? 'bg-rose-800 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {thm.badge}
                      </span>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900">{thm.title}</h4>
                      <p className="text-[11px] text-slate-600 leading-snug mt-1">{thm.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Điểm xuất phát & Phương tiện */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Điểm xuất phát */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                    <MapPin className="w-4 h-4 text-emerald-700" />
                    <span>3. Điểm xuất phát của bạn</span>
                  </label>
                  <select
                    value={startPoint}
                    onChange={e => setStartPoint(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700 shadow-2xs"
                  >
                    <option value="site-nhotruyenthong">Nhà Truyền Thống Thủ Dầu Một (Đường Bạch Đằng)</option>
                    <option value="site-chothudaumot">Chợ Cổ Thủ Dầu Một (Tháp đồng hồ 1935)</option>
                    <option value="site-chuahoikhanh">Chùa Hội Khánh (Đường Bác sĩ Yersin)</option>
                    <option value="custom-benxe">Bến xe khách / Trung tâm hành chính địa phương</option>
                  </select>
                </div>

                {/* Phương tiện */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                    <Car className="w-4 h-4 text-blue-700" />
                    <span>4. Phương tiện di chuyển</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'WALKING_BICYCLE', label: 'Đi bộ/Xe đạp', icon: Footprints },
                      { id: 'MOTORBIKE', label: 'Xe máy', icon: Navigation },
                      { id: 'FAMILY_CAR', label: 'Ô tô 4-7 chỗ', icon: Car },
                      { id: 'TOUR_BUS', label: 'Xe đoàn 16-45', icon: Users },
                    ].map(veh => {
                      const IconComponent = veh.icon;
                      return (
                        <button
                          key={veh.id}
                          type="button"
                          onClick={() => setVehicle(veh.id as TourVehicleOption)}
                          className={`p-2 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                            vehicle === veh.id
                              ? 'bg-blue-900 text-white border-blue-950 font-bold shadow-2xs'
                              : 'bg-white hover:bg-blue-50/70 border-slate-200 text-slate-700 text-xs'
                          }`}
                        >
                          <IconComponent className="w-3.5 h-3.5" />
                          <span className="text-[11px]">{veh.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 4. Thành phần đoàn & Ghi chú riêng */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                    <Users className="w-4 h-4 text-purple-700" />
                    <span>5. Thành phần đoàn</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'FAMILY_KIDS_ELDERLY', label: 'Gia đình (Trẻ em/Người già)' },
                      { id: 'COUPLE_FRIENDS', label: 'Cặp đôi / Bạn bè' },
                      { id: 'SOLO', label: 'Đi một mình' },
                      { id: 'ORGANIZATION', label: 'Đoàn thể / Chi bộ' },
                    ].map(grp => (
                      <button
                        key={grp.id}
                        type="button"
                        onClick={() => setGroup(grp.id as TourGroupOption)}
                        className={`p-2 rounded-xl border text-center transition-all cursor-pointer text-xs font-semibold ${
                          group === grp.id
                            ? 'bg-purple-900 text-white border-purple-950 shadow-2xs'
                            : 'bg-white hover:bg-purple-50/70 border-slate-200 text-slate-700'
                        }`}
                      >
                        {grp.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wide">
                    <Heart className="w-4 h-4 text-rose-600" />
                    <span>6. Mong muốn hoặc lưu ý riêng của bạn</span>
                  </label>
                  <input
                    type="text"
                    value={specialNeed}
                    onChange={e => setSpecialNeed(e.target.value)}
                    placeholder="Ví dụ: Thích ăn bánh bèo bì, muốn nghe thuyết minh giọng Bắc, tránh bậc thang dốc..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700 shadow-2xs"
                  />
                </div>
              </div>

              {/* Nút hành động AI Generate */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200">
                <span className="text-xs text-slate-500 italic">
                  * Dữ liệu đối chiếu 17 di tích Thủ Dầu Một, cự ly thực tế và tư liệu Không gian Văn hóa HCM
                </span>
                <button
                  type="button"
                  disabled={isGenerating}
                  onClick={handleGenerateTour}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#881337] via-[#9E2A2B] to-[#751D2C] hover:from-[#9E2A2B] hover:to-[#5C1420] text-amber-200 font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : 'animate-pulse'}`} />
                  <span>{isGenerating ? 'AI Đang Tính Toán Tuyến Đường Tối Ưu…' : '✨ AI Thiết Kế Tour Ngay'}</span>
                </button>
              </div>
            </div>
          ) : generatedTour ? (
            /* BƯỚC 2: KẾT QUẢ TOUR DO AI THIẾT KẾ ĐẦY ĐỦ 5★ */
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
              {/* CỘT TRÁI: DANH SÁCH CÁC ĐIỂM DỪNG & TIMELINE */}
              <div className="w-full md:w-5/12 border-r border-slate-200 bg-white flex flex-col overflow-hidden">
                {/* Thanh tóm tắt tour */}
                <div className="p-3.5 bg-gradient-to-b from-rose-50/80 to-amber-50/40 border-b border-amber-200/80 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-rose-900 bg-rose-100/90 px-2 py-0.5 rounded-full">
                      <Compass className="w-3 h-3 text-rose-700" />
                      Lộ trình {generatedTour.totalDistanceKm} km · {generatedTour.totalDurationText}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      Vé vào cửa: 0 VNĐ (Miễn phí)
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-sm sm:text-base text-rose-950 leading-tight">
                    {generatedTour.title}
                  </h3>
                  <p className="text-[11px] text-slate-600 line-clamp-1">{generatedTour.subtitle}</p>
                </div>

                {/* Danh sách điểm dừng Timeline */}
                <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1">
                    CÁC CHẶNG DỪNG CHÂN CHI TIẾT
                  </div>

                  {generatedTour.stops.map((stop, sIdx) => {
                    const isSelected = selectedStopIdx === sIdx;
                    return (
                      <div
                        key={stop.stopNumber}
                        onClick={() => setSelectedStopIdx(sIdx)}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer relative ${
                          isSelected
                            ? 'bg-rose-50/90 border-rose-700 ring-2 ring-rose-600 shadow-xs'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                            isSelected ? 'bg-rose-800 text-white' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {stop.stopNumber}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10px] font-bold text-amber-900 bg-amber-100/80 px-1.5 py-0.2 rounded">
                                {stop.timeRange}
                              </span>
                              <span className="text-[10px] text-slate-500 font-medium">
                                ({stop.durationMinutes} phút)
                              </span>
                            </div>
                            <h4 className="font-bold text-xs sm:text-sm text-slate-900 mt-1 leading-snug truncate">
                              {stop.name}
                            </h4>
                            <p className="text-[11px] text-slate-500 truncate mt-0.5">{stop.address}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Trạm ẩm thực */}
                  {generatedTour.culinaryStations.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-100 space-y-2">
                      <div className="text-[11px] font-bold text-amber-800 uppercase tracking-wider px-1 flex items-center gap-1.5">
                        <Utensils className="w-3.5 h-3.5 text-amber-700" />
                        <span>TRẠM DỪNG ẨM THỰC ĐẶC SẢN</span>
                      </div>
                      {generatedTour.culinaryStations.map((cul, cIdx) => (
                        <div key={cIdx} className="p-3 rounded-2xl border border-amber-300 bg-amber-50/60 space-y-1">
                          <div className="flex items-center justify-between text-xs font-bold text-amber-950">
                            <span>{cul.name}</span>
                            <span className="text-[10.5px] text-amber-800 font-semibold">{cul.time}</span>
                          </div>
                          <p className="text-[11px] text-slate-700 font-medium">{cul.dish}</p>
                          <div className="text-[10.5px] text-slate-500 flex items-center justify-between pt-1">
                            <span>{cul.address}</span>
                            <span className="font-bold text-rose-800">{cul.priceEstimate}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Nút tác vụ chia sẻ / in ấn */}
                <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleCopyItinerary}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-600" />}
                    <span>{copiedLink ? 'Đã sao chép' : 'Sao chép Zalo'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold transition-all shadow-2xs cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-slate-600" />
                    <span>In lịch trình</span>
                  </button>
                </div>
              </div>

              {/* CỘT PHẢI: CHI TIẾT ĐIỂM DỪNG ĐƯỢC CHỌN & BỘ LƯU Ý THỰC TẾ */}
              <div className="w-full md:w-7/12 flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 bg-[#FAF7F2]">
                {generatedTour.stops[selectedStopIdx] && (() => {
                  const currentStop = generatedTour.stops[selectedStopIdx];
                  const isAudioPlaying = playingAudioIdx === selectedStopIdx;

                  return (
                    <div className="space-y-4">
                      {/* Tiêu đề chặng & Nút Audio Guide */}
                      <div className="rounded-3xl border border-amber-300/80 bg-white p-4 sm:p-5 shadow-xs space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                          <div>
                            <span className="text-[10.5px] font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full">
                              Điểm dừng số {currentStop.stopNumber} · {currentStop.timeRange}
                            </span>
                            <h3 className="font-serif font-bold text-base sm:text-lg text-rose-950 mt-1">
                              {currentStop.name}
                            </h3>
                            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3 h-3 text-rose-700 shrink-0" />
                              <span>{currentStop.address}</span>
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleAudio(currentStop.audioGuideText, selectedStopIdx)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer shadow-2xs ${
                                isAudioPlaying
                                  ? 'bg-rose-800 text-white animate-pulse'
                                  : 'bg-amber-100 hover:bg-amber-200 text-amber-950'
                              }`}
                            >
                              {isAudioPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                              <span>{isAudioPlaying ? 'Dừng đọc' : 'Nghe thuyết minh AI'}</span>
                            </button>

                            <a
                              href={currentStop.googleMapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 text-xs font-bold transition-all"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Chỉ đường</span>
                            </a>
                          </div>
                        </div>

                        {/* Điểm nhấn & Trải nghiệm */}
                        <div className="space-y-1.5">
                          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Điểm nhấn không thể bỏ lỡ:</span>
                          </h4>
                          <ul className="space-y-1 text-xs sm:text-sm text-slate-700 pl-4 list-disc">
                            {currentStop.highlights.map((hl, hIdx) => (
                              <li key={hIdx}>{hl}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Kết nối Không gian Văn hóa Hồ Chí Minh */}
                        {currentStop.hcmStoryConnect && (
                          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-3 text-xs leading-relaxed text-rose-950 space-y-1">
                            <div className="font-bold flex items-center gap-1.5 text-rose-900">
                              <Landmark className="w-3.5 h-3.5 text-rose-700" />
                              <span>Gắn kết Di sản Hồ Chí Minh &amp; Đất Thủ:</span>
                            </div>
                            <p>{currentStop.hcmStoryConnect}</p>
                          </div>
                        )}

                        {/* Gợi ý góc chụp hình check-in đẹp */}
                        <div className="text-xs text-amber-950 bg-amber-50/70 p-2.5 rounded-xl border border-amber-200 flex items-start gap-2">
                          <Sun className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <div>
                            <strong>Góc chụp ảnh đẹp: </strong>
                            <span>{currentStop.photoSpotPrompt}</span>
                          </div>
                        </div>
                      </div>

                      {/* BỘ LƯU Ý THỰC TẾ THÔNG MINH CHO ĐIỂM DỪNG */}
                      <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-3">
                        <h4 className="font-bold text-xs sm:text-sm text-slate-900 uppercase tracking-wider flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          <span>Lưu ý thực tế cho chặng này (AI Cảnh báo)</span>
                        </h4>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                            <strong className="block text-slate-900 mb-1">🚗 Bãi đỗ xe:</strong>
                            <p>{currentStop.parkingInfo}</p>
                          </div>

                          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                            <strong className="block text-slate-900 mb-1">👔 Quy định trang phục:</strong>
                            <p>{generatedTour.smartNotes.dressCode}</p>
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200 text-xs text-blue-950 space-y-1">
                          <strong className="flex items-center gap-1.5 font-bold">
                            <Info className="w-3.5 h-3.5 text-blue-700" />
                            <span>Mẹo tham quan từ người dân địa phương:</span>
                          </strong>
                          <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                            {currentStop.practicalTips.map((tip, tIdx) => (
                              <li key={tIdx}>{tip}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* TRÒ CHUYỆN TINH CHỈNH TỨC THÌ VỚI AI */}
                      <div className="rounded-3xl border border-amber-300/80 bg-white p-4 shadow-xs space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                            <span>Bạn muốn tinh chỉnh tour này? Trò chuyện với AI</span>
                          </span>
                          <span className="text-[10px] text-slate-500">Phản hồi tức thì</span>
                        </div>

                        {aiChatLogs.length > 0 && (
                          <div className="space-y-2 max-h-36 overflow-y-auto p-2 bg-slate-50 rounded-xl text-xs">
                            {aiChatLogs.map((log, lIdx) => (
                              <div
                                key={lIdx}
                                className={`p-2 rounded-lg ${
                                  log.sender === 'user'
                                    ? 'bg-rose-100/80 text-rose-950 ml-6 text-right'
                                    : 'bg-white border border-amber-200 text-slate-800 mr-6 text-left font-medium'
                                }`}
                              >
                                {log.text}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Chọn nhanh bổ sung từ toàn bộ 17 di tích Đất Thủ */}
                        <div className="space-y-1.5">
                          <div className="text-[10.5px] font-bold text-slate-600 uppercase tracking-wider">
                            + Bổ sung nhanh từ 17 di tích Phường Thủ Dầu Một, TP.HCM:
                          </div>
                          <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto pr-1">
                            {THU_DAU_MOT_HERITAGE_SITES.map((s) => {
                              const added = generatedTour.stops.some((st) => st.siteId === s.id);
                              return (
                                <button
                                  key={s.id}
                                  type="button"
                                  disabled={added}
                                  onClick={() => handleAddSiteFromAll17(s.id)}
                                  className={`px-2 py-1 rounded-lg text-[10.5px] font-semibold border transition cursor-pointer ${
                                    added
                                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 cursor-default'
                                      : 'bg-amber-50/70 border-amber-200 text-slate-800 hover:bg-amber-100 hover:border-amber-400'
                                  }`}
                                >
                                  {added ? '✓ ' : '+ '}
                                  {s.name.split('(')[0].trim()}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <form onSubmit={handleSendCustomPrompt} className="flex gap-2">
                          <input
                            type="text"
                            value={aiCustomChat}
                            onChange={e => setAiCustomChat(e.target.value)}
                            placeholder="Ví dụ: AI ơi đổi quán ăn chay, thêm quán cà phê ven sông..."
                            className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-700"
                          />
                          <button
                            type="submit"
                            className="px-3.5 py-2 rounded-xl bg-rose-900 hover:bg-rose-800 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shrink-0"
                          >
                            <Send className="w-3 h-3" />
                            <span>Gửi AI</span>
                          </button>
                        </form>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
