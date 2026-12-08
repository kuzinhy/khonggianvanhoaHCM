import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import QRCode from 'qrcode';
import {
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  ExternalLink,
  Filter,
  Landmark,
  MapPin,
  Navigation,
  QrCode,
  Search,
  Sparkles,
} from 'lucide-react';
import { vietnameseMatch } from '../utils/vietnameseSearch';
import { emitLucianToast } from './LucianToastAndProgress';
import {
  NATIONAL_HCM_VR_SITES,
  NATIONAL_VR_REGIONS,
  type NationalVrRegion,
} from '../data/hcmNationalVrNetworkData';

type SpaceCategory = 'ALL' | 'DI_TICH' | 'HANH_CHINH' | 'TON_GIAO' | 'TRUONG_HOC' | 'KHU_PHO' | 'Y_TE_DN';

interface LocalCulturalSpace {
  id: string;
  name: string;
  category: Exclude<SpaceCategory, 'ALL'>;
  categoryLabel: string;
  address: string;
  lat: number;
  lng: number;
  hours: string;
  imageUrl: string;
  highlights: string[];
  description: string;
  qrSlug: string;
  unitInCharge?: string;
  criteriaCode?: string;
}

const LOCAL_SPACES_TDM: LocalCulturalSpace[] = [
  {
    id: 'tdm-nha-truyen-thong',
    name: 'Nhà Truyền thống & Không gian Văn hóa Hồ Chí Minh Trung tâm',
    category: 'DI_TICH',
    categoryLabel: 'Di tích & Nhà truyền thống',
    address: 'Khu trung tâm hành chính – văn hóa, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9808,
    lng: 106.6518,
    hours: '07:30 – 17:00 (Thứ 2 – Chủ nhật)',
    imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    highlights: [
      'Không gian trưng bày Di sản Chủ tịch Hồ Chí Minh & Truyền thống Đất Thủ',
      'Khu trải nghiệm Bảo tàng số 3D & Bảng QR tra cứu 15 tập Toàn tập',
      'Điểm sinh hoạt chuyên đề, kết nạp Đảng viên, Đoàn viên mới',
    ],
    description:
      'Thiết chế trung tâm kết nối trưng bày vật thể với hệ sinh thái số của Phường Thủ Dầu Một, phục vụ tham quan học tập của cán bộ, đảng viên, học sinh và Nhân dân.',
    qrSlug: 'nha-truyen-thong-tdm',
  },
  {
    id: 'tdm-ubnd-mot-cua',
    name: 'Không gian Văn hóa Hồ Chí Minh — Trung tâm Phục vụ Hành chính công Phường',
    category: 'HANH_CHINH',
    categoryLabel: 'Cơ quan Hành chính',
    address: 'Trụ sở Đảng ủy – UBND Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9822,
    lng: 106.6502,
    hours: '07:30 – 11:30 & 13:30 – 17:00 (Thứ 2 – Thứ 6)',
    imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
    highlights: [
      'Tủ sách “Học Bác phục vụ Nhân dân” & Quầy QR tra cứu 3 phút tại khu vực chờ',
      'Niêm yết công khai 05 chuẩn mực Quy định 144-QĐ/TW & phương châm Dân vận khéo',
      'Đánh giá hài lòng người dân gắn với thực hành công vụ theo gương Bác',
    ],
    description:
      'Mô hình đưa không gian văn hóa Hồ Chí Minh trực tiếp vào nơi tiếp công dân, giúp người dân đọc sách, nghe lời Bác dạy trong lúc chờ giải quyết hồ sơ.',
    qrSlug: 'mot-cua-tdm',
  },
  {
    id: 'tdm-chua-hoi-khanh',
    name: 'Chùa Hội Khánh — Không gian Tri ân Cụ Phó bảng Nguyễn Sinh Sắc & Tốt đời, đẹp đạo',
    category: 'TON_GIAO',
    categoryLabel: 'Cơ sở Tôn giáo',
    address: 'Số 35 Yersin, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9765,
    lng: 106.6552,
    hours: '06:00 – 20:00 hằng ngày',
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
    highlights: [
      'Di tích lịch sử – văn hóa nơi cụ Phó bảng Nguyễn Sinh Sắc từng lưu trú, dạy học, bốc thuốc (1923–1926)',
      'Không gian trưng bày tư liệu Bác Hồ với Phật giáo và khối Đại đoàn kết toàn dân tộc',
      'Trạm QR song ngữ phục vụ tăng ni, phật tử và du khách thập phương',
    ],
    description:
      'Địa chỉ văn hóa – tâm linh đặc biệt thiêng liêng gắn bó với thân sinh Chủ tịch Hồ Chí Minh tại vùng đất Thủ Dầu Một, lan tỏa tinh thần từ bi, yêu nước và phụng sự cộng đồng.',
    qrSlug: 'chua-hoi-khanh',
  },
  {
    id: 'tdm-nha-tho-phu-cuong',
    name: 'Khu vực Nhà thờ Chánh tòa Phú Cường — Không gian Đại đoàn kết “Kính Chúa, yêu nước”',
    category: 'TON_GIAO',
    categoryLabel: 'Cơ sở Tôn giáo',
    address: '394 Cách Mạng Tháng Tám, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9802,
    lng: 106.6511,
    hours: '05:30 – 20:30 hằng ngày',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    highlights: [
      'Tuyên truyền tư tưởng Hồ Chí Minh về tự do tín ngưỡng và đoàn kết lương – giáo',
      'Gắn kết phong trào bác ái, an sinh xã hội chăm lo hộ nghèo tại địa bàn trung tâm',
    ],
    description:
      'Điểm nhấn gắn kết đồng bào Công giáo Phường Thủ Dầu Một đồng hành cùng chính quyền xây dựng đô thị văn minh, hiện đại, nghĩa tình.',
    qrSlug: 'nha-tho-phu-cuong',
  },
  {
    id: 'tdm-duong-sach',
    name: 'Không gian Văn hóa Đọc & Đường Sách Thủ Dầu Một',
    category: 'KHU_PHO',
    categoryLabel: 'Khu phố & Đường sách',
    address: 'Khu vực Công viên trung tâm – Bạch Đằng, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9779,
    lng: 106.6476,
    hours: '08:00 – 21:00 hằng ngày',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
    highlights: [
      'Gian trưng bày sách viết về Bác Hồ, sách thiếu nhi và tủ sách trao đổi cộng đồng',
      'Điểm check-in quét QR đọc Sách lật 3D và nghe Podcast kể chuyện Bác Hồ cuối tuần',
    ],
    description:
      'Không gian mở xanh mát bên sông Sài Gòn kết hợp văn hóa đọc, sinh hoạt thanh thiếu nhi và các buổi giao lưu giới thiệu sách hay về Bác.',
    qrSlug: 'duong-sach-tdm',
  },
  {
    id: 'tdm-thpt-vo-minh-duc',
    name: 'Không gian Văn hóa Hồ Chí Minh Học đường — Khối THPT & THCS trên địa bàn',
    category: 'TRUONG_HOC',
    categoryLabel: 'Trường học',
    address: 'Đường 30/4 & Yersin, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9746,
    lng: 106.6602,
    hours: '07:00 – 17:00 (Thứ 2 – Thứ 7)',
    imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
    highlights: [
      'Góc thư viện xanh học tập & làm theo lời Bác, câu lạc bộ Lý luận trẻ',
      'Kết nối Hội thi trực tuyến tìm hiểu tư tưởng Hồ Chí Minh và bảng xếp hạng lớp/chi đoàn',
    ],
    description:
      'Mô hình giáo dục lịch sử trực quan cho học sinh, đoàn viên qua bảng ảnh 63 mốc biên niên sử, mã QR và hoạt động ngoại khóa theo chủ điểm.',
    qrSlug: 'truong-hoc-tdm',
  },
  {
    id: 'tdm-tieu-hoc-thieu-nhi',
    name: 'Không gian Thiếu nhi “5 Điều Bác Hồ dạy” — Khối Tiểu học & Nhà Thiếu nhi',
    category: 'TRUONG_HOC',
    categoryLabel: 'Trường học',
    address: 'Khu trung tâm Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9839,
    lng: 106.6545,
    hours: '07:00 – 17:30 hằng ngày',
    imageUrl: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
    highlights: [
      'Tranh tường sinh động “5 Điều Bác Hồ dạy” và tủ truyện tranh kể chuyện Bác với thiếu nhi',
      'Góc vẽ tranh, kể chuyện audio và thử thách việc tốt mỗi ngày cho đội viên',
    ],
    description:
      'Không gian thân thiện, nhiều màu sắc giúp học sinh tiểu học và nhi đồng tiếp cận tình thương bao la của Bác Hồ một cách tự nhiên, vui tươi.',
    qrSlug: 'thieu-nhi-tdm',
  },
  {
    id: 'tdm-khu-pho-kieu-mau',
    name: 'Nhà Văn hóa Khu phố Kiểu mẫu & Tuyến đường hoa học theo Bác',
    category: 'KHU_PHO',
    categoryLabel: 'Khu phố & Đường sách',
    address: 'Các khu phố trên địa bàn Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9862,
    lng: 106.6498,
    hours: 'Mở cửa phục vụ sinh hoạt cộng đồng hằng ngày',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    highlights: [
      'Bảng tin Chi bộ & Mã QR quét trực tiếp nghe Đài Podcast lời Bác dạy mỗi sáng',
      'Tủ sách cộng đồng và mô hình “Khu phố xanh – sạch – đẹp – nghĩa tình”',
    ],
    description:
      'Đưa Không gian Văn hóa Hồ Chí Minh về tận ngõ xóm, gắn kết sinh hoạt Chi bộ, Ban công tác Mặt trận với đời sống thường ngày của từng hộ gia đình.',
    qrSlug: 'khu-pho-tdm',
  },
  {
    id: 'tdm-tram-y-te',
    name: 'Góc Y đức “Lương y như từ mẫu” — Trạm Y tế Phường Thủ Dầu Một',
    category: 'Y_TE_DN',
    categoryLabel: 'Y tế & Doanh nghiệp',
    address: 'Khu vực Trạm Y tế Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9794,
    lng: 106.6579,
    hours: '07:30 – 17:00 (Trực cấp cứu 24/7)',
    imageUrl: '/assets/hcm-space/card-cuoc-doi.jpg',
    highlights: [
      'Trưng bày trang trọng Thư Bác Hồ gửi ngành Y tế (27/02/1955)',
      'QR tra cứu Cẩm nang Y đức và hướng dẫn chăm sóc sức khỏe cho người cao tuổi',
    ],
    description:
      'Lan tỏa tinh thần tận tâm chăm sóc sức khỏe ban đầu cho Nhân dân, gắn y đức Hồ Chí Minh với chất lượng phục vụ tại cơ sở.',
    qrSlug: 'tram-y-te-tdm',
  },
  {
    id: 'tdm-cong-doan-doanh-nghiep',
    name: 'Không gian Văn hóa Công nhân & Doanh nghiệp tiêu biểu địa bàn Phường',
    category: 'Y_TE_DN',
    categoryLabel: 'Y tế & Doanh nghiệp',
    address: 'Trục Đại lộ Bình Dương – Cách Mạng Tháng Tám, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9885,
    lng: 106.6566,
    hours: 'Theo giờ hành chính & sinh hoạt Công đoàn',
    imageUrl: '/assets/hcm-space/card-tac-pham.jpg',
    highlights: [
      'Góc đọc sách nghỉ trưa và bảng QR học nhanh 3 phút cho công nhân, người lao động',
      'Gắn kết phong trào “Lao động giỏi – Lao động sáng tạo” học tập theo Bác',
    ],
    description:
      'Mô hình phối hợp giữa Công đoàn và doanh nghiệp chăm lo đời sống tinh thần người lao động, phát huy văn hóa doanh nghiệp nghĩa tình.',
    qrSlug: 'doanh-nghiep-tdm',
    unitInCharge: 'Công đoàn cơ sở & Hội Doanh nghiệp Phường Thủ Dầu Một',
    criteriaCode: 'Tiêu chí 38–44 (Khối Doanh nghiệp)',
  },
  {
    id: 'tdm-dinh-phu-cuong',
    name: 'Đình Phú Cường — Không gian Văn hóa Di sản & Lịch sử Đất Thủ',
    category: 'DI_TICH',
    categoryLabel: 'Di tích & Nhà truyền thống',
    address: 'Khu phố 2, Đường Cách Mạng Tháng Tám, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9791,
    lng: 106.6493,
    hours: '06:30 – 18:00 hằng ngày',
    imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
    highlights: [
      'Di tích kiến trúc nghệ thuật truyền thống tiêu biểu gắn liền lịch sử hình thành Thủ Dầu Một',
      'Trưng bày bảng chuyên đề “Bác Hồ với văn hóa dân tộc” và mã QR thuyết minh tự động',
      'Địa điểm tổ chức Lễ hội Kỳ yên gắn tuyên truyền nếp sống văn minh đô thị',
    ],
    description:
      'Kết nối giá trị di sản đình làng Nam Bộ với tư tưởng Hồ Chí Minh về giữ gìn bản sắc văn hóa dân tộc và cố kết cộng đồng dân cư.',
    qrSlug: 'dinh-phu-cuong-tdm',
    unitInCharge: 'Ban Quản lý Di tích & Chi bộ Khu phố 2',
    criteriaCode: 'Tiêu chí 12–18 (Di tích & Thiết chế văn hóa)',
  },
  {
    id: 'tdm-chi-bo-khu-pho-1',
    name: 'Nhà Văn hóa Khu phố 1 — Mô hình “Chi bộ 4 tốt & Tủ sách Hồ Chí Minh”',
    category: 'KHU_PHO',
    categoryLabel: 'Khu phố & Đường sách',
    address: 'Trụ sở Ban Điều hành Khu phố 1, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9848,
    lng: 106.6524,
    hours: '07:30 – 20:30 hằng ngày',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    highlights: [
      'Tủ sách hơn 150 đầu sách về Chủ tịch Hồ Chí Minh và pháp luật cho người dân mượn miễn phí',
      'Tổ Công nghệ số cộng đồng hỗ trợ người cao tuổi sử dụng dịch vụ công trực tuyến mỗi thứ Bảy',
      'Bảng tuyên dương gương “Người tốt – Việc tốt” cập nhật định kỳ theo quý',
    ],
    description:
      'Điểm sinh hoạt Chi bộ kiểu mẫu gắn xây dựng khu phố văn hóa, lan tỏa tinh thần “gần dân, trọng dân, học dân” ngay tại địa bàn dân cư.',
    qrSlug: 'khu-pho-1-tdm',
    unitInCharge: 'Chi bộ & Ban Công tác Mặt trận Khu phố 1',
    criteriaCode: 'Tiêu chí 01–11 (Khối Chi bộ – Khu phố)',
  },
  {
    id: 'tdm-chi-bo-khu-pho-3-bep-com',
    name: 'Không gian Nghĩa tình Khu phố 3 — Mô hình “Bếp cơm 0 đồng & Cà phê sáng cùng dân”',
    category: 'KHU_PHO',
    categoryLabel: 'Khu phố & Đường sách',
    address: 'Nhà Văn hóa Khu phố 3, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9752,
    lng: 106.6516,
    hours: '06:30 – 19:00 hằng ngày',
    imageUrl: '/assets/hcm-space/bac-tham-gia-dinh-ngheo-dem-giao-thua.jpg',
    highlights: [
      'Duy trì phát hàng trăm suất ăn nghĩa tình mỗi tuần cho lao động tự do và người già neo đơn',
      'Góc trao đổi “Cà phê sáng lắng nghe Nhân dân” kết hợp QR đóng góp ý kiến trực tuyến',
    ],
    description:
      'Cụ thể hóa tư tưởng nhân ái của Bác bằng các hoạt động an sinh xã hội thiết thực, huy động sức dân chăm lo cho dân.',
    qrSlug: 'khu-pho-3-nghia-tinh',
    unitInCharge: 'Chi bộ, Hội Phụ nữ & Ban Điều hành Khu phố 3',
    criteriaCode: 'Tiêu chí 25–31 (Dân vận khéo & An sinh)',
  },
  {
    id: 'tdm-thcs-nguyen-du',
    name: 'Trường Tiểu học Nguyễn Du — Mô hình “Tiết học kể chuyện Bác Hồ dưới cờ & VR 3D”',
    category: 'TRUONG_HOC',
    categoryLabel: 'Trường học',
    address: 'Khu phố 4, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9816,
    lng: 106.6572,
    hours: '07:00 – 17:00 (Thứ 2 – Thứ 6)',
    imageUrl: '/assets/hcm-space/bac-voi-thieu-nhi-card.jpg',
    highlights: [
      'Liên đội tổ chức kể chuyện Bác Hồ đầu tuần gắn với phong trào “Nghìn việc tốt”',
      'Ứng dụng trình chiếu Bảo tàng 3D Bến Nhà Rồng & Nhà Truyền thống ngay tại phòng học thông minh',
    ],
    description:
      'Điểm sáng giáo dục đạo đức học sinh tiểu học thông qua kể chuyện, trải nghiệm số và rèn luyện 5 Điều Bác Hồ dạy.',
    qrSlug: 'tieu-hoc-nguyen-du-tdm',
    unitInCharge: 'Chi bộ & Liên đội Trường Tiểu học Nguyễn Du',
    criteriaCode: 'Tiêu chí 19–24 (Khối Trường học)',
  },
  {
    id: 'tdm-lang-nghe-gom-dai-hung',
    name: 'Không gian Di sản Làng nghề Gốm Đất Thủ — Trải nghiệm Văn hóa truyền thống',
    category: 'DI_TICH',
    categoryLabel: 'Di tích & Nhà truyền thống',
    address: 'Khu phố 5, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    lat: 10.9718,
    lng: 106.6544,
    hours: '08:00 – 17:00 hằng ngày',
    imageUrl: '/assets/hcm-space/hoasen.png',
    highlights: [
      'Gìn giữ nghề gốm thủ công hơn 160 năm tuổi, tổ chức tour trải nghiệm cho học sinh',
      'Trưng bày các tác phẩm gốm nghệ thuật hoa sen và chân dung Bác Hồ do nghệ nhân chế tác',
    ],
    description:
      'Gắn bảo tồn di sản văn hóa phi vật thể Đất Thủ với lời dạy của Chủ tịch Hồ Chí Minh: “Văn hóa soi đường cho quốc dân đi”.',
    qrSlug: 'gom-dat-thu-tdm',
    unitInCharge: 'Nghệ nhân Làng nghề & Chi bộ Khu phố 5',
    criteriaCode: 'Tiêu chí 45–52 (Bản sắc & Lan tỏa cộng đồng)',
  },
];

const CATEGORY_META: Array<{ id: SpaceCategory; label: string; color: string }> = [
  { id: 'ALL', label: `Tất cả điểm (${LOCAL_SPACES_TDM.length})`, color: '#1D4ED8' },
  { id: 'DI_TICH', label: 'Di tích & Nhà truyền thống', color: '#BE123C' },
  { id: 'HANH_CHINH', label: 'Cơ quan Hành chính', color: '#B45309' },
  { id: 'TON_GIAO', label: 'Cơ sở Tôn giáo', color: '#7C3AED' },
  { id: 'TRUONG_HOC', label: 'Trường học', color: '#047857' },
  { id: 'KHU_PHO', label: 'Khu phố & Đường sách', color: '#0369A1' },
  { id: 'Y_TE_DN', label: 'Y tế & Doanh nghiệp', color: '#0F766E' },
];

const CHECKIN_STORAGE_KEY = 'hcm_tdm_local_space_checkins_v1';

export const HcmLocalSpacesMapView: React.FC = () => {
  const [catFilter, setCatFilter] = useState<SpaceCategory>('ALL');
  const [query, setQuery] = useState('');
  const [vrRegionFilter, setVrRegionFilter] = useState<NationalVrRegion | 'ALL'>('NAM_BO');
  const [selectedId, setSelectedId] = useState<string>(LOCAL_SPACES_TDM[0].id);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [checkins, setCheckins] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(CHECKIN_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });
  const [justCheckedIn, setJustCheckedIn] = useState<string | null>(null);
  const [tourAudience, setTourAudience] = useState('Chi bộ & Đảng viên');
  const [tourDuration, setTourDuration] = useState('Nửa ngày (3–4 giờ)');
  const [tourNotes, setTourNotes] = useState('');
  const [tourLoading, setTourLoading] = useState(false);
  const [aiTourPlan, setAiTourPlan] = useState<{
    title: string;
    summary: string;
    engine: string;
    stops: Array<{ time: string; place: string; activity: string; storyTip: string; criteriaTag?: string }>;
    tips?: string[];
  } | null>(null);

  const handlePlanAiTour = async (e: React.FormEvent) => {
    e.preventDefault();
    setTourLoading(true);
    try {
      const resp = await fetch('/api/ai-hub/plan-tour', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audience: tourAudience, duration: tourDuration, notes: tourNotes.trim() }),
      });
      const json = await resp.json();
      if (resp.ok && json?.success && json?.data) {
        setAiTourPlan({ ...json.data, engine: json.engine || 'GEMINI_AI' });
        emitLucianToast('AI Gemini đã thiết kế xong Lịch trình Tham quan Về nguồn Phường Thủ Dầu Một!', 'success');
      } else {
        emitLucianToast(json?.error || 'Không thể lập lịch trình lúc này.', 'warning');
      }
    } catch {
      emitLucianToast('Lỗi kết nối AI lập lịch trình.', 'warning');
    } finally {
      setTourLoading(false);
    }
  };

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const filteredSpaces = useMemo(() => {
    const q = query.trim();
    return LOCAL_SPACES_TDM.filter((sp) => {
      if (catFilter !== 'ALL' && sp.category !== catFilter) return false;
      if (!q) return true;
      return vietnameseMatch(`${sp.name} ${sp.address} ${sp.categoryLabel} ${sp.description} ${sp.highlights.join(' ')}`, q);
    });
  }, [catFilter, query]);

  const activeSpace = useMemo(
    () => filteredSpaces.find((s) => s.id === selectedId) || filteredSpaces[0] || LOCAL_SPACES_TDM[0],
    [filteredSpaces, selectedId]
  );

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;
    const map = L.map(mapContainerRef.current, {
      center: [10.9808, 106.6525],
      zoom: 14,
      scrollWheelZoom: false,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors · Không gian Văn hóa HCM Phường Thủ Dầu Một',
      maxZoom: 19,
    }).addTo(map);
    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = layerGroup;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Update markers when filteredSpaces or activeSpace changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;
    layer.clearLayers();

    filteredSpaces.forEach((sp, idx) => {
      const isSelected = sp.id === activeSpace.id;
      const meta = CATEGORY_META.find((c) => c.id === sp.category);
      const color = isSelected ? '#BE123C' : meta?.color || '#1D4ED8';
      const icon = L.divIcon({
        className: 'hcm-local-space-pin',
        html: `<div style="width:${isSelected ? 34 : 28}px;height:${isSelected ? 34 : 28}px;border-radius:999px;background:${color};color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,.3);transform:translate(-50%,-50%);">${idx + 1}</div>`,
        iconSize: [0, 0],
      });
      const marker = L.marker([sp.lat, sp.lng], { icon }).addTo(layer);
      marker.bindTooltip(`${idx + 1}. ${sp.name}`, { direction: 'top', offset: [0, -14] });
      marker.on('click', () => setSelectedId(sp.id));
    });

    if (activeSpace) {
      map.panTo([activeSpace.lat, activeSpace.lng], { animate: true, duration: 0.45 });
    }
  }, [filteredSpaces, activeSpace]);

  // Generate QR code for selected local cultural space
  useEffect(() => {
    if (!activeSpace) return;
    const url = `https://khonggianvanhoa-hcm.vercel.app/ban-do-khong-gian-phuong?qr=${activeSpace.qrSlug}`;
    void QRCode.toDataURL(url, { width: 160, margin: 1 }).then(setQrDataUrl).catch(() => setQrDataUrl(''));
  }, [activeSpace]);

  const handleCheckIn = (spaceId: string) => {
    const next = { ...checkins, [spaceId]: (checkins[spaceId] || 0) + 1 };
    setCheckins(next);
    setJustCheckedIn(spaceId);
    try {
      localStorage.setItem(CHECKIN_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
    window.setTimeout(() => setJustCheckedIn(null), 2200);
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl || !activeSpace) return;
    const link = document.createElement('a');
    link.download = `QR-KGVH-${activeSpace.qrSlug}.png`;
    link.href = qrDataUrl;
    link.click();
  };

  const totalCheckins = Object.values(checkins).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-3xl border border-amber-200 bg-gradient-to-r from-[#FFFBF2] via-white to-[#EFF6FF] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5" /> Bản đồ số Trực quan Kết nối Không gian Vật thể &amp; Không gian Mạng
          </p>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Bản đồ số Điểm Không gian Văn hóa Hồ Chí Minh — Phường Thủ Dầu Một
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Định vị <strong>{LOCAL_SPACES_TDM.length} thiết chế &amp; điểm Không gian Văn hóa Hồ Chí Minh vật thể</strong> trên địa bàn phường (Di tích, Hành chính công, Cơ sở tôn giáo, Trường học, Khu phố, Đường sách, Y tế &amp; Doanh nghiệp) kèm chỉ đường Google Maps và mã QR tại điểm.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="rounded-2xl border border-rose-200 bg-white px-4 py-2 text-center">
            <p className="text-lg font-black text-rose-700 leading-none">{LOCAL_SPACES_TDM.length}</p>
            <p className="text-[10.5px] font-bold text-slate-500 mt-0.5">Điểm vật thể</p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-white px-4 py-2 text-center">
            <p className="text-lg font-black text-emerald-700 leading-none">{totalCheckins}</p>
            <p className="text-[10.5px] font-bold text-slate-500 mt-0.5">Lượt Check-in</p>
          </div>
        </div>
      </div>

      {/* AI Gemini Lập Lịch trình Tham quan & Về nguồn Đất Thủ */}
      <form
        onSubmit={(e) => void handlePlanAiTour(e)}
        className="rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-[#FFFDF7] to-amber-50/50 p-4 sm:p-5 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-black text-[#751D2C] flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-amber-600" />
            AI GEMINI KIẾN TRÚC SƯ LỊCH TRÌNH THAM QUAN &amp; VỀ NGUỒN ({LOCAL_SPACES_TDM.length} ĐIỂM PHƯỜNG THỦ DẦU MỘT)
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('hcm:open-red-passport'))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#7F1D1D] to-[#B45309] text-amber-100 text-[11px] font-black shadow-xs hover:brightness-110 cursor-pointer"
            >
              🏅 Hộ chiếu Địa chỉ Đỏ (Check-in · Đánh giá · Quiz)
            </button>
            <span className="text-[11px] font-semibold text-amber-900">Tự động sắp xếp cung đường &amp; thuyết minh</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
          <select
            value={tourAudience}
            onChange={(e) => setTourAudience(e.target.value)}
            className="md:col-span-3 px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs font-bold text-slate-900"
          >
            <option value="Chi bộ & Đảng viên">Chi bộ &amp; Đảng viên</option>
            <option value="Đoàn viên & Thanh niên">Đoàn viên &amp; Thanh niên</option>
            <option value="Học sinh Tiểu học / THCS">Học sinh Tiểu học / THCS</option>
            <option value="Người cao tuổi & Hội viên">Người cao tuổi &amp; Hội viên</option>
            <option value="Đoàn khách tham quan TP.HCM">Đoàn khách tham quan TP.HCM</option>
          </select>
          <select
            value={tourDuration}
            onChange={(e) => setTourDuration(e.target.value)}
            className="md:col-span-3 px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs font-bold text-slate-900"
          >
            <option value="2 giờ (Ngắn gọn)">2 giờ (Ngắn gọn)</option>
            <option value="Nửa ngày (3–4 giờ)">Nửa ngày (3–4 giờ)</option>
            <option value="Cả ngày (Sáng – Chiều)">Cả ngày (Sáng – Chiều)</option>
          </select>
          <input
            type="text"
            value={tourNotes}
            onChange={(e) => setTourNotes(e.target.value)}
            placeholder="Ghi chú (VD: Kết hợp dâng hoa Chùa Hội Khánh, trải nghiệm gốm Đại Hưng...)"
            className="md:col-span-4 px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs text-slate-900"
          />
          <button
            type="submit"
            disabled={tourLoading}
            className="hcm-btn-sheen md:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#751D2C] hover:bg-[#5E1623] text-white text-xs font-extrabold cursor-pointer disabled:opacity-60"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            {tourLoading ? 'Đang lập...' : 'AI Lập lịch'}
          </button>
        </div>

        {aiTourPlan && (
          <div className="rounded-2xl border border-emerald-200 bg-white p-4 space-y-3 mt-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {aiTourPlan.engine === 'GEMINI_AI' ? 'GEMINI AI THIẾT KẾ' : 'LỊCH TRÌNH GỢI Ý'}
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 mt-1">{aiTourPlan.title}</h3>
                <p className="text-xs text-slate-600">{aiTourPlan.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold cursor-pointer"
              >
                In lịch trình A4
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {aiTourPlan.stops.map((st, idx) => (
                <div key={idx} className="rounded-xl border border-amber-200/80 bg-[#FFFDF9] p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black text-[#751D2C]">{st.time}</span>
                    {st.criteriaTag && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                        {st.criteriaTag}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-extrabold text-slate-900">{st.place}</p>
                  <p className="text-xs text-slate-700">{st.activity}</p>
                  <p className="text-[11px] italic text-emerald-900">★ Thuyết minh: {st.storyTip}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </form>

      {/* Bộ lọc & tìm kiếm */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên điểm, đường Yersin, Chùa Hội Khánh, trường học, khu phố..."
              className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] pl-9 pr-3 py-1.5 text-xs"
            />
          </div>
          <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
            <Filter className="h-3.5 w-3.5" /> Hiển thị {filteredSpaces.length}/{LOCAL_SPACES_TDM.length} điểm
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_META.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCatFilter(cat.id)}
              className={`rounded-xl px-3 py-1.5 text-[11px] font-bold cursor-pointer transition-colors ${
                catFilter === cat.id
                  ? 'bg-rose-700 text-white shadow-2xs'
                  : 'border border-slate-200 bg-[#F8FBFF] text-slate-700 hover:bg-rose-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bản đồ + Danh sách tương tác 2 chiều */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Cột trái: Bản đồ Leaflet + Thẻ chi tiết điểm đang chọn */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-2 shadow-2xs overflow-hidden">
            <div ref={mapContainerRef} className="w-full h-[360px] sm:h-[420px] rounded-2xl z-10" />
          </div>

          {activeSpace && (
            <article className="rounded-3xl border border-blue-200 bg-white p-5 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <img
                  src={activeSpace.imageUrl}
                  alt={activeSpace.name}
                  className="h-40 sm:h-36 w-full sm:w-44 shrink-0 rounded-2xl object-cover border border-amber-200 bg-[#FBF5EA]"
                />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-rose-700 px-2 py-0.5 text-[10.5px] font-extrabold text-white">
                      {activeSpace.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                      <Clock className="h-3 w-3 text-blue-700" /> {activeSpace.hours}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">{activeSpace.name}</h3>
                  <p className="text-xs font-semibold text-blue-800 flex items-start gap-1">
                    <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" /> {activeSpace.address}
                  </p>
                  {(activeSpace.unitInCharge || activeSpace.criteriaCode) && (
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {activeSpace.unitInCharge && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10.5px] font-bold text-amber-900">
                          <Building2 className="h-3 w-3" /> {activeSpace.unitInCharge}
                        </span>
                      )}
                      {activeSpace.criteriaCode && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10.5px] font-bold text-emerald-800">
                          {activeSpace.criteriaCode}
                        </span>
                      )}
                    </div>
                  )}
                  <p className="text-xs text-slate-700 leading-relaxed">{activeSpace.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-slate-100 items-center">
                <div className="sm:col-span-8 space-y-1.5">
                  <p className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-amber-600" /> Điểm nhấn mô hình tại địa điểm:
                  </p>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {activeSpace.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sm:col-span-4 rounded-2xl border border-slate-200 bg-[#F8FBFF] p-3 text-center space-y-2">
                  {qrDataUrl && (
                    <img src={qrDataUrl} alt={`QR ${activeSpace.name}`} className="h-24 w-24 mx-auto rounded-lg border border-white shadow-xs" />
                  )}
                  <button
                    type="button"
                    onClick={handleDownloadQr}
                    className="w-full inline-flex items-center justify-center gap-1 rounded-xl border border-blue-200 bg-white hover:bg-blue-50 px-2.5 py-1.5 text-[11px] font-bold text-blue-800 cursor-pointer"
                  >
                    <Download className="h-3 w-3" /> Tải QR gắn bảng
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${activeSpace.lat},${activeSpace.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 px-4 py-2 text-xs font-extrabold text-white"
                >
                  <Navigation className="h-3.5 w-3.5" /> Chỉ đường Google Maps <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() => handleCheckIn(activeSpace.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  {justCheckedIn === activeSpace.id
                    ? 'Đã Check-in tham quan!'
                    : `Check-in số tại điểm (${checkins[activeSpace.id] || 0})`}
                </button>
              </div>
            </article>
          )}
        </div>

        {/* Cột phải: Danh sách các điểm */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[820px] overflow-y-auto pr-1">
          {filteredSpaces.map((sp, idx) => {
            const isSelected = sp.id === activeSpace?.id;
            return (
              <button
                key={sp.id}
                type="button"
                onClick={() => setSelectedId(sp.id)}
                className={`w-full rounded-2xl border p-3.5 text-left transition-all cursor-pointer space-y-1.5 ${
                  isSelected
                    ? 'border-rose-600 bg-rose-50/75 shadow-sm ring-1 ring-rose-200'
                    : 'border-slate-200 bg-white hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-black text-rose-700">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-700 text-white text-[10px]">
                      {idx + 1}
                    </span>
                    {sp.categoryLabel}
                  </span>
                  {(checkins[sp.id] || 0) > 0 && (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      ✓ {checkins[sp.id]} check-in
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-[13px] font-extrabold text-slate-900 leading-snug">{sp.name}</p>
                <p className="text-[11px] text-slate-600 flex items-center gap-1">
                  <Building2 className="h-3 w-3 shrink-0 text-blue-700" />
                  <span className="truncate">{sp.address}</span>
                </p>
              </button>
            );
          })}
          {filteredSpaces.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-xs text-slate-600 space-y-2">
              <Landmark className="h-8 w-8 text-slate-400 mx-auto" />
              <p>Không tìm thấy điểm Không gian Văn hóa nào khớp từ khóa.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCatFilter('ALL');
                }}
                className="rounded-lg bg-blue-600 px-3 py-1.5 font-bold text-white cursor-pointer"
              >
                Xem tất cả {LOCAL_SPACES_TDM.length} điểm
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mạng lưới 22 Bảo tàng & Di tích Quốc gia VR 360° liên kết chính thức từ hochiminh.vn */}
      <div className="rounded-3xl border-2 border-amber-300/80 bg-gradient-to-br from-[#FFFDF7] via-white to-rose-50/40 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-900 text-amber-200 text-[10.5px] font-black uppercase tracking-wider">
              🌐 Liên kết Quốc gia · hochiminh.vn
            </span>
            <h3 className="font-serif text-lg sm:text-xl font-black text-rose-950 mt-1">
              Mạng lưới 22 Bảo tàng &amp; Khu Di tích Quốc gia VR 360°
            </h3>
            <p className="text-xs text-slate-600">
              Kết nối trực tiếp từ 18 Địa chỉ Đỏ Phường Thủ Dầu Một tới hệ thống bảo tàng và di tích Hồ Chí Minh trên toàn quốc.
            </p>
          </div>
          <a
            href="https://hochiminh.vn/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-xs font-bold text-rose-900 hover:bg-amber-50"
          >
            <span>Cổng Quốc gia hochiminh.vn</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {NATIONAL_VR_REGIONS.map((reg) => (
            <button
              key={reg.key}
              type="button"
              onClick={() => setVrRegionFilter(reg.key)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition ${
                vrRegionFilter === reg.key
                  ? 'bg-rose-900 text-amber-200 shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-rose-50'
              }`}
            >
              {reg.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {NATIONAL_HCM_VR_SITES.filter((s) => vrRegionFilter === 'ALL' || s.region === vrRegionFilter).map((site) => (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-amber-200/80 bg-white p-3.5 hover:border-rose-400 hover:shadow-sm transition flex flex-col justify-between gap-2 group"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-1 text-[10px] font-bold">
                  <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                    {site.province}
                  </span>
                  <span className="text-rose-700 font-black">VR 360° ↗</span>
                </div>
                <h4 className="font-serif text-xs sm:text-[13px] font-black text-slate-900 group-hover:text-rose-900 leading-snug">
                  {site.name}
                </h4>
                <p className="text-[11px] text-slate-600 line-clamp-2">{site.highlight}</p>
              </div>
              <div className="text-[11px] font-bold text-rose-800 pt-1 border-t border-slate-100">
                Tham quan trực tuyến →
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
