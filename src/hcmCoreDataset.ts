export interface BioChapter {
  id: string;
  code: string;
  period: string;
  title: string;
  summary: string;
  keyPoints: string[];
  fullProse: string;
  imageUrl?: string;
  imageCaption?: string;
}

export interface HistoricalEra {
  id: number;
  code: string;
  label: string;
  period: string;
  description: string;
}

export interface HistoricalEvent30 {
  id: string;
  eraId: number;
  date: string;
  title: string;
  location: string;
  summary: string;
  context: string;
  significance: string;
  imageUrl?: string;
}

export interface ToanTapVolume {
  volume: number;
  period: string;
  highlights: string;
  citation: string;
  fileId: string;
  driveUrl: string;
  previewUrl: string;
}

export interface ClassicWorkItem {
  id: string;
  year: string;
  title: string;
  volumeRef: string;
  penName: string;
  place: string;
  summary: string;
  theses: string[];
  citation: string;
}

export interface VerifiedQuote {
  id: string;
  theme: 'Đại đoàn kết' | 'Dân vận' | 'Cán bộ & Đạo đức' | 'Độc lập tự do' | 'Thi đua ái quốc' | 'Thanh niên & Giáo dục' | 'Văn hóa & Con người';
  quote: string;
  context: string;
  source: string;
  year?: string;
  cite?: string;
}

export interface FootprintLocation {
  order: number;
  title: string;
  country: string;
  period: string;
  coords: [number, number];
  alias: string;
  events: string;
  memorial: string;
  svgX: number; // % horizontal position on stylized map
  svgY: number; // % vertical position on stylized map
}

export interface AudioArchiveItem {
  id: string;
  title: string;
  date: string;
  duration: string;
  source: string;
  mp3Url?: string;
  audioUrl?: string;
  youtubeId?: string;
  isHistoricalOriginal?: boolean;
  transcript: string;
}

export interface VideoClipScene {
  imageUrl: string;
  caption: string;
  narration: string;
}

export interface VideoDocumentaryItem {
  id: string;
  title: string;
  duration: string;
  topic: string;
  sourceName: string;
  url: string;
  youtubeId?: string;
  thumbnailUrl?: string;
  summary: string;
  scenes?: VideoClipScene[];
}

export interface ExhibitHotspot {
  pin: number;
  label: string;
  detail: string;
  xPercent: number;
  yPercent: number;
}

export interface MuseumExhibit {
  id: string;
  code: string;
  category: 'Hiện vật & Di tích' | 'Tư liệu lịch sử' | 'Tủ sách Bác Hồ' | 'Ảnh tư liệu' | 'Mô hình 3D';
  title: string;
  period: string;
  location: string;
  imageUrl?: string;
  imageCaption?: string;
  quote: string;
  summary: string;
  values: string[];
  hotspots: ExhibitHotspot[];
}

export interface HcmPhotoGalleryItem {
  id: string;
  title: string;
  category: 'Di tích & Bảo tàng' | 'Không gian trưng bày' | 'Chuyển đổi số & QR' | 'Tư liệu Quốc tế';
  imageUrl: string;
  sourceRef: string;
  caption: string;
  tdmTakeaway: string;
}

export interface TdmNewPointHighlight {
  id: string;
  code: string;
  badge: string;
  title: string;
  description: string;
  tdmImpact: string;
  targetTab: 'EXHIBIT' | 'MEDIA' | 'MODELS' | 'EVALUATION' | 'FOOTPRINTS';
}

export interface EvaluationCriterion {
  id: string;
  title: string;
  weightPercent: number;
  description: string;
  items: { id: string; text: string }[];
}

export type OfficialPortalGroup =
  | 'DI_TICH_BAO_TANG'
  | 'LUU_TRU_THU_VIEN'
  | 'TU_LIEU_DANG'
  | 'TPHCM_CO_SO';

export interface OfficialAttributionSource {
  label: string;
  agency: string;
  url: string;
  description: string;
  badge: string;
  group?: OfficialPortalGroup;
}

export const OFFICIAL_ATTRIBUTION_SOURCES: OfficialAttributionSource[] = [
  {
    label: 'Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch',
    agency: 'Bộ Văn hóa, Thể thao và Du lịch',
    url: 'https://ditichhochiminhphuchutich.gov.vn',
    description: 'Di tích quốc gia đặc biệt: Nhà sàn, Nhà 54, Nhà 67, Vườn cây, Ao cá Bác Hồ và tư liệu hiện vật bảo tồn nguyên vẹn.',
    badge: 'Di tích Quốc gia đặc biệt',
    group: 'DI_TICH_BAO_TANG',
  },
  {
    label: 'Bảo tàng Hồ Chí Minh — Trung ương',
    agency: 'Bộ Văn hóa, Thể thao và Du lịch',
    url: 'https://baotanghochiminh.vn',
    description: 'Bảo tàng đầu hệ lưu giữ hơn 170.000 tài liệu, hiện vật và 8 gian trưng bày theo dòng tiểu sử Chủ tịch Hồ Chí Minh.',
    badge: 'Bảo tàng Quốc gia Cấp A',
    group: 'DI_TICH_BAO_TANG',
  },
  {
    label: 'Ban Quản lý Lăng Chủ tịch Hồ Chí Minh',
    agency: 'Chính phủ nước CHXHCN Việt Nam',
    url: 'https://bqllang.gov.vn',
    description: 'Công trình Lăng Bác, Đài tưởng niệm các Anh hùng liệt sỹ, Quảng trường Ba Đình và hoạt động học tập tư tưởng Hồ Chí Minh.',
    badge: 'Cơ quan Chính phủ',
    group: 'DI_TICH_BAO_TANG',
  },
  {
    label: 'Trang Thông tin Điện tử Hồ Chí Minh',
    agency: 'Ban Tuyên giáo Trung ương',
    url: 'https://hochiminh.vn',
    description: 'Hệ thống văn kiện toàn diện: Hồ Chí Minh Toàn tập, Biên niên tiểu sử và các chuyên đề toàn khóa, hàng năm.',
    badge: 'Tư liệu Đảng Cấp A',
    group: 'TU_LIEU_DANG',
  },
  {
    label: 'Nhà xuất bản Chính trị Quốc gia Sự thật',
    agency: 'Ban Bí thư Trung ương Đảng',
    url: 'https://nxbctqg.vn',
    description: 'Đơn vị xuất bản chính thức bộ Hồ Chí Minh Toàn tập (15 tập), Di chúc của Bác và các tác phẩm kinh điển của Đảng.',
    badge: 'NXB Quốc gia',
    group: 'LUU_TRU_THU_VIEN',
  },
  {
    label: 'Bảo tàng Hồ Chí Minh — Chi nhánh TP. Hồ Chí Minh (Bến Nhà Rồng)',
    agency: 'Sở Văn hóa & Thể thao TP.HCM',
    url: 'https://bennharong.vn',
    description: 'Nơi Bác Hồ ra đi tìm đường cứu nước ngày 05/06/1911 và cụm trưng bày "Bác Hồ với miền Nam, miền Nam với Bác Hồ".',
    badge: 'Di tích Lịch sử TP.HCM',
    group: 'TPHCM_CO_SO',
  },
  {
    label: 'Cổng Thông tin Điện tử TP. Hồ Chí Minh — Chuyên trang Không Gian Văn Hóa HCM',
    agency: 'Ủy ban Nhân dân TP. Hồ Chí Minh',
    url: 'https://hochiminhcity.gov.vn/landing-khong-gian-van-hoa-ho-chi-minh',
    description: 'Triển khai Chỉ thị 07-CT/TW của Bộ Chính trị về xây dựng Không gian văn hóa Hồ Chí Minh trong hệ thống chính trị và nhân dân.',
    badge: 'Chỉ thị 07-CT/TW',
    group: 'TPHCM_CO_SO',
  },
  {
    label: 'Thư viện Khoa học Tổng hợp TP.HCM — Tủ Sách Di Sản Số Hóa Hồ Chí Minh',
    agency: 'Thư viện KHTH TP.HCM',
    url: 'https://khonggianvanhoahochiminh.thuvientphcm.gov.vn/',
    description: 'Số hóa hàng nghìn tác phẩm, tư liệu, sách báo và bài nghiên cứu về Chủ tịch Hồ Chí Minh phục vụ tra cứu cộng đồng.',
    badge: 'Thư viện Số Hóa',
    group: 'TPHCM_CO_SO',
  },
  {
    label: 'Đề án Trang bị Sách Xã, Phường, Thị trấn — ThuVienCoSo.vn',
    agency: 'Ban Tuyên giáo Trung ương & NXB CTQG Sự thật',
    url: 'https://thuviencoso.vn/BookStore.aspx?colid=26',
    description: 'Tủ sách số chuyên đề Chủ tịch Hồ Chí Minh dành riêng cho cán bộ, đảng viên và nhân dân cơ sở, có liên kết đọc trực tiếp toàn văn.',
    badge: 'Sách Cơ Sở Phường Xã',
    group: 'TPHCM_CO_SO',
  },
  {
    label: 'Cổng Sách Điện Tử NXB Chính Trị Quốc Gia Sự Thật — Stbook.vn',
    agency: 'NXB Chính trị quốc gia Sự thật',
    url: 'https://stbook.vn/',
    description: 'Nền tảng xuất bản sách điện tử lý luận chính trị chính thống hàng đầu quốc gia với hàng trăm ấn phẩm kinh điển về Bác Hồ.',
    badge: 'Nền tảng Sách Điện tử',
    group: 'LUU_TRU_THU_VIEN',
  },
  {
    label: 'Hệ Sinh Thái Bảo Tàng & Di Tích 3D Toàn Quốc — Hochiminh.vn',
    agency: 'Ban Tuyên giáo Trung ương & Cổng hochiminh.vn',
    url: 'https://hochiminh.vn/bao-tang-3d',
    description: 'Mạng lưới 9 bảo tàng và khu di tích lịch sử quốc gia ứng dụng công nghệ thực tế ảo 3D/360 độ phục vụ tham quan trực tuyến.',
    badge: 'Bảo tàng Di tích 3D',
    group: 'DI_TICH_BAO_TANG',
  },
  {
    label: 'Trang Tin Điện Tử Đảng Bộ TP. Hồ Chí Minh — Chuyên mục KGVH Hồ Chí Minh',
    agency: 'Ban Tuyên giáo và Dân vận Thành ủy TP. Hồ Chí Minh',
    url: 'https://www.hcmcpv.org.vn/',
    description: 'Kênh thông tin chính thống của Đảng bộ TP.HCM cập nhật Chỉ thị 07-CT/TW, Chỉ thị 21-CT/TU, Kế hoạch 138-KH/TU và các mô hình KGVH tiêu biểu toàn Thành phố.',
    badge: 'Đảng bộ TP.HCM',
    group: 'TPHCM_CO_SO',
  },
  {
    label: 'Cục Văn thư và Lưu trữ Nhà nước — Kho Bút Tích & Sắc Lệnh Gốc',
    agency: 'Bộ Nội vụ · Trung tâm Lưu trữ Quốc gia III',
    url: 'https://luutru.gov.vn/',
    description: 'Lưu giữ và công bố trực tuyến bộ sưu tập gốc sắc lệnh, chữ ký, bút tích, thư từ và chỉ thị của Chủ tịch Hồ Chí Minh (1945–1969).',
    badge: 'Lưu trữ Gốc Quốc gia',
    group: 'LUU_TRU_THU_VIEN',
  },
  {
    label: 'Thư viện Quốc gia Việt Nam — Tư Liệu Chủ Tịch Hồ Chí Minh',
    agency: 'Bộ Văn hóa, Thể thao và Du lịch',
    url: 'https://www.nlv.gov.vn/',
    description: 'Hệ thống tra cứu OPAC chuyên mục "Tư liệu Chủ tịch Hồ Chí Minh", kho Báo chí cách mạng số hóa và Sách Đông Dương nguyên bản.',
    badge: 'Thư viện Quốc gia',
    group: 'LUU_TRU_THU_VIEN',
  },
  {
    label: 'Học viện Chính trị Quốc gia Hồ Chí Minh',
    agency: 'Ban Chấp hành Trung ương Đảng',
    url: 'https://hcma.vn/',
    description: 'Trung tâm nghiên cứu khoa học lý luận chính trị hàng đầu về Tư tưởng, Đạo đức, Phương pháp, Phong cách Hồ Chí Minh phục vụ tham luận và giảng dạy.',
    badge: 'Nghiên cứu Lý luận',
    group: 'TU_LIEU_DANG',
  },
  {
    label: 'Bảo tàng Lịch sử Quốc gia Việt Nam',
    agency: 'Bộ Văn hóa, Thể thao và Du lịch',
    url: 'https://baotanglichsu.vn/',
    description: 'Kho hiện vật gốc và chuyên đề trực tuyến về Cách mạng Tháng Tám, Quốc khánh 02/9 và lịch sử cận – hiện đại gắn với sự nghiệp của Bác.',
    badge: 'Bảo tàng Lịch sử QG',
    group: 'DI_TICH_BAO_TANG',
  },
  {
    label: 'Tạp chí Cộng sản — Chuyên mục Học Tập & Làm Theo Bác',
    agency: 'Ban Chấp hành Trung ương Đảng',
    url: 'https://www.tapchicongsan.org.vn/',
    description: 'Cơ quan lý luận chính trị của Trung ương Đảng, đăng tải các công trình chuyên sâu về xây dựng Đảng, Chỉ thị 07-CT/TW và Quy định 144-QĐ/TW.',
    badge: 'Lý luận Trung ương',
    group: 'TU_LIEU_DANG',
  },
  {
    label: 'Khu Di tích Quốc gia đặc biệt Kim Liên — Nghệ An (360°)',
    agency: 'Hệ thống Di sản Hồ Chí Minh · Tỉnh Nghệ An',
    url: 'https://langsenkimlien.hochiminh.vn/',
    description: 'Không gian tham quan thực tế ảo 360° Làng Sen quê nội, Hoàng Trù quê ngoại và mộ bà Hoàng Thị Loan gắn với thời niên thiếu của Bác.',
    badge: 'Di tích 360° Quê Bác',
    group: 'DI_TICH_BAO_TANG',
  },
  {
    label: 'Bảo tàng Hồ Chí Minh — Thừa Thiên Huế (360°)',
    agency: 'Hệ thống Bảo tàng Hồ Chí Minh · TP. Huế',
    url: 'https://baotanghcmtthue.hochiminh.vn/',
    description: 'Lưu giữ tư liệu và hiện vật 10 năm Chủ tịch Hồ Chí Minh cùng gia đình sống, học tập tại Huế (Trường Quốc Học, Dương Nỗ, Mai Thúc Loan).',
    badge: 'Di tích 360° Cố đô Huế',
    group: 'DI_TICH_BAO_TANG',
  },
  {
    label: 'Khu Di tích Quốc gia đặc biệt Pác Bó — Cao Bằng (360°)',
    agency: 'Hệ thống Di sản Hồ Chí Minh · Tỉnh Cao Bằng',
    url: 'https://pacbo.hochiminh.vn/',
    description: 'Không gian thực tế ảo 360° nơi Bác trở về Tổ quốc trực tiếp lãnh đạo cách mạng (1941–1945): hang Cốc Bó, suối Lê-nin, núi Các Mác, lán Khuổi Nặm.',
    badge: 'Di tích 360° Pác Bó',
    group: 'DI_TICH_BAO_TANG',
  },
  {
    label: 'HĐND TP.HCM — Những Không gian văn hóa Hồ Chí Minh nổi bật',
    agency: 'Hội đồng Nhân dân TP. Hồ Chí Minh',
    url: 'https://hdnd.hochiminhcity.gov.vn/tin-tuc/tin-tong-hop/nhung-khong-gian-van-hoa-ho-chi-minh-noi-bat-o-thanh-pho-mang-ten-bac',
    description: 'Tổng quan các mô hình KGVH Hồ Chí Minh tiêu biểu trên 3 mặt trận (vật thể, phi vật thể, không gian mạng) tại bảo tàng, bệnh viện, trường học, công sở, khu dân cư và cơ sở tôn giáo.',
    badge: 'Mô hình nổi bật TP.HCM',
    group: 'TPHCM_CO_SO',
  },
  {
    label: 'Báo Nhân Dân — Bộ tiêu chí đánh giá chất lượng KGVH Hồ Chí Minh tiêu biểu',
    agency: 'Báo Nhân Dân · Sở Văn hóa & Thể thao TP.HCM (11/2026)',
    url: 'https://nhandan.vn/thanh-pho-ho-chi-minh-xay-dung-bo-tieu-chi-danh-gia-chat-luong-khong-gian-van-hoa-ho-chi-minh-tieu-bieu-tren-dia-ban-post1005859.html',
    description: 'Dự thảo Bộ tiêu chí gồm 5 nhóm – 20 nội dung – 52 tiêu chí thành phần chuyển mạnh từ số lượng (7.677 mô hình) sang chất lượng thực chất; độ chính xác tư liệu bắt buộc đạt 5,0/5,0.',
    badge: 'Bộ tiêu chí 52 tiêu chí',
    group: 'TPHCM_CO_SO',
  },
  {
    label: 'Kế hoạch 157/KH-UBND (24/4/2026) — Xây dựng KGVH Hồ Chí Minh đến năm 2030',
    agency: 'Ủy ban Nhân dân TP. Hồ Chí Minh · Thư viện Pháp luật',
    url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Ke-hoach-157-KH-UBND-2026-xay-dung-khong-gian-van-hoa-Ho-Chi-Minh-703816.aspx',
    description: 'Văn bản chỉ đạo trọng tâm đẩy mạnh xây dựng Không gian văn hóa Hồ Chí Minh đến 2030 theo 3 nhiệm vụ chiến lược: văn hóa tiên tiến đậm đà bản sắc, con người chân-thiện-mỹ và TP.HCM văn minh, hiện đại, nghĩa tình.',
    badge: 'Kế hoạch 157/KH-UBND',
    group: 'TPHCM_CO_SO',
  },
  {
    label: 'Không gian Văn hóa Hồ Chí Minh Trực tuyến — SPC TP.HCM',
    agency: 'Công ty CP Thuốc trừ sâu Sài Gòn (SPC)',
    url: 'https://vhhcm.spchcmc.vn/',
    description: 'Mô hình cổng thông tin Không gian Văn hóa Hồ Chí Minh cấp doanh nghiệp tiêu biểu tích hợp tin tức, thư viện video/audio/hình ảnh và triển lãm trực tuyến phục vụ người lao động.',
    badge: 'Mô hình Doanh nghiệp số',
    group: 'TPHCM_CO_SO',
  },
  {
    label: 'Ra mắt Không gian văn hóa Hồ Chí Minh trên nền tảng số — PBGDPL Hà Nội',
    agency: 'Trang Thông tin PBGDPL TP. Hà Nội',
    url: 'https://pbgdpl.hanoi.gov.vn/tin-moi/-/asset_publisher/sxBNLsQSLyY8/content/ra-mat-khong-gian-van-hoa-ho-chi-minh-tren-nen-tang-so',
    description: 'Kinh nghiệm triển khai Không gian văn hóa Hồ Chí Minh trên nền tảng số: tủ sách điện tử, hành trình lịch sử số hóa, bảo tàng 3D/360° và kho tư liệu đa phương tiện kết nối mã QR.',
    badge: 'Mô hình Nền tảng số',
    group: 'TU_LIEU_DANG',
  },
];

export const BIO_CHAPTERS: BioChapter[] = [
  {
    id: 'ch1',
    code: 'Chương 01',
    period: '1890 – 1911',
    title: 'Quê hương, gia đình và thời niên thiếu',
    imageUrl: '/assets/hcm-space/hoasen.png',
    imageCaption: 'Làng Sen – Hoàng Trù, nơi nuôi dưỡng tâm hồn yêu nước thuở thiếu thời.',
    summary: 'Hình thành nhân cách yêu nước thương dân từ truyền thống gia đình nhà nho xứ Nghệ, qua những năm tháng học tập và dạy học ở Huế, Phan Thiết trước khi vào Sài Gòn.',
    keyPoints: [
      '19/05/1890: Sinh ra tại làng Hoàng Trù, xã Chung Cự, huyện Nam Đàn, Nghệ An.',
      '1895–1909: Theo cha vào Huế học tập, chứng kiến phong trào chống sưu thuế Trung Kỳ.',
      '1910–1911: Dạy học tại Trường Dục Thanh (Phan Thiết) rồi vào Sài Gòn chuẩn bị ra đi cứu nước.',
    ],
    fullProse:
      'Sinh trưởng trong một gia đình nhà nho yêu nước tại Nam Đàn (Nghệ An), Nguyễn Sinh Cung sớm thấm nhuần tinh thần thương dân, trọng nghĩa và ý chí tự cường. Những năm tháng ở kinh đô Huế, tiếp xúc với phong trào Duy Tân, Đông Du và trực tiếp giảng dạy tại Trường Dục Thanh (Phan Thiết) đã hun đúc quyết tâm tìm con đường cứu nước mới, vượt ra khỏi giới hạn của các bậc tiền bối.',
  },
  {
    id: 'ch2',
    code: 'Chương 02',
    period: '1911 – 1920',
    title: 'Ra đi tìm đường cứu nước, giải phóng dân tộc',
    imageUrl: '/assets/hcm-space/tieusu1-1911.png',
    imageCaption: 'Từ Bến Nhà Rồng (05/6/1911) đến Đại hội Tours (12/1920) — Tư liệu hochiminhcity.gov.vn.',
    summary: 'Hành trình 10 năm bôn ba qua các châu lục, lao động hòa mình vào giai cấp công nhân quốc tế và tìm thấy ánh sáng chủ nghĩa Mác – Lênin.',
    keyPoints: [
      '05/6/1911: Rời bến Nhà Rồng trên tàu Amiral Latouche-Tréville với tên Văn Ba.',
      '1912–1917: Làm nhiều nghề tại Hoa Kỳ (Boston, New York) và Anh (London).',
      '18/6/1919: Gửi Yêu sách 8 điểm của nhân dân An Nam tới Hội nghị Versailles với tên Nguyễn Ái Quốc.',
      '07/1920 – 12/1920: Đọc Sơ thảo Luận cương của Lênin; tham gia sáng lập Đảng Cộng sản Pháp tại Đại hội Tours.',
    ],
    fullProse:
      'Từ người thanh niên yêu nước Nguyễn Tất Thành trên con tàu viễn dương năm 1911, Người đã lao động, học tập tại Pháp, Anh, Hoa Kỳ và nhiều thuộc địa để thấu hiểu bản chất chủ nghĩa thực dân. Bước ngoặt năm 1920 tại Đại hội Tours đã chuyển Người từ chủ nghĩa yêu nước chân chính đến với chủ nghĩa cộng sản, khẳng định con đường cách mạng vô sản để giải phóng dân tộc.',
  },
  {
    id: 'ch3',
    code: 'Chương 03',
    period: '1921 – 1930',
    title: 'Hoạt động quốc tế và chuẩn bị thành lập Đảng',
    imageUrl: '/assets/hcm-space/tieusu4-1928.png',
    imageCaption: 'Hoạt động báo chí cách mạng, truyền bá lý luận và hợp nhất thành lập Đảng 1930.',
    summary: 'Truyền bá lý luận cách mạng qua báo chí (Người cùng khổ, Thanh niên), đào tạo cán bộ tại Quảng Châu và chủ trì hợp nhất thành lập Đảng Cộng sản Việt Nam.',
    keyPoints: [
      '1921–1923: Sáng lập Hội Liên hiệp thuộc địa và ra báo Le Paria (Người cùng khổ) tại Paris.',
      '1923–1924: Hoạt động tại Moskva, dự Đại hội V Quốc tế Cộng sản.',
      '1925–1927: Thành lập Hội Việt Nam Cách mạng Thanh niên tại Quảng Châu, viết Bản án chế độ thực dân Pháp & Đường Kách mệnh.',
      '03/02/1930: Chủ trì Hội nghị hợp nhất thành lập Đảng Cộng sản Việt Nam tại Hương Cảng.',
    ],
    fullProse:
      'Giai đoạn 1921–1930 đánh dấu sự chuẩn bị toàn diện về chính trị, tư tưởng và tổ chức cho sự ra đời của chính Đảng vô sản ở Việt Nam. Tác phẩm Đường Kách mệnh (1927) cùng Cương lĩnh chính trị đầu tiên (02/1930) đã vạch rõ đường lối độc lập dân tộc gắn liền với chủ nghĩa xã hội.',
  },
  {
    id: 'ch4',
    code: 'Chương 04',
    period: '1930 – 1945',
    title: 'Trở về Tổ quốc và Lãnh đạo Cách mạng Tháng Tám',
    imageUrl: '/assets/hcm-space/ben-nha-rong-06.jpg',
    imageCaption: 'Từ Pác Bó (1941) đến thắng lợi Tổng khởi nghĩa Tháng Tám và Độc lập 02/9/1945.',
    summary: 'Vượt qua thử thách ngục tù, trở về Pác Bó trực tiếp lãnh đạo phong trào Việt Minh, thành lập Quân đội và giành chính quyền tháng 8/1945.',
    keyPoints: [
      '1931–1933: Bị bắt tại Hương Cảng (vụ án Tống Văn Sơ) và thoát hiểm nhờ luật sư Loseby.',
      '28/01/1941: Trở về Tổ quốc tại mốc 108 Pác Bó, chủ trì Hội nghị Trung ương 8 lập Mặt trận Việt Minh.',
      '1942–1943: Viết tập thơ Nhật ký trong tù tại Quảng Tây.',
      '22/12/1944 – 02/9/1945: Lập Đội VNTTGPQ, Tổng khởi nghĩa Tháng Tám và đọc Tuyên ngôn Độc lập.',
    ],
    fullProse:
      'Ngày 28/01/1941, sau 30 năm xa Tổ quốc, Người trở về Cao Bằng trực tiếp lãnh đạo cách mạng trong nước. Với tầm nhìn chiến lược nhạy bén khi Chiến tranh thế giới thứ hai kết thúc, Người phát động toàn dân Tổng khởi nghĩa Tháng Tám 1945 thắng lợi nhanh gọn, khai sinh nước Việt Nam Dân chủ Cộng hòa.',
  },
  {
    id: 'ch5',
    code: 'Chương 05',
    period: '1945 – 1954',
    title: 'Kháng chiến chống thực dân Pháp thắng lợi',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    imageCaption: 'Tư tưởng ngoại giao, kháng chiến toàn dân và đại thắng Điện Biên Phủ 1954.',
    summary: 'Chèo lái con thuyền cách mạng qua tình thế "ngàn cân treo sợi tóc", tổ chức Tổng tuyển cử 1946 và lãnh đạo 9 năm kháng chiến toàn dân thắng lợi.',
    keyPoints: [
      '06/01/1946: Tổng tuyển cử đầu tiên bầu Quốc hội khóa I.',
      '19/12/1946: Ra Lời kêu gọi toàn quốc kháng chiến: "Thà hy sinh tất cả chứ nhất định không chịu mất nước".',
      '1947–1949: Viết Sửa đổi lối làm việc (1947), phát động Thi đua ái quốc (11/6/1948), viết bài Dân vận (15/10/1949).',
      '07/5/1954: Chiến thắng lịch sử Điện Biên Phủ kết thúc ách thống trị thực dân.',
    ],
    fullProse:
      'Đối mặt với thù trong giặc ngoài ngay sau Cách mạng Tháng Tám, Chủ tịch Hồ Chí Minh đã vận dụng sách lược ngoại giao mềm dẻo "Dĩ bất biến, ứng vạn biến" để tranh thủ thời gian hòa bình quý báu, sau đó phát động cuộc kháng chiến toàn dân, toàn diện, đưa dân tộc tới đỉnh cao chiến thắng Điện Biên Phủ.',
  },
  {
    id: 'ch6',
    code: 'Chương 06',
    period: '1954 – 1969',
    title: 'Xây dựng CNXH ở miền Bắc, đấu tranh thống nhất & Di chúc',
    imageUrl: '/assets/hcm-space/anh-bac.png',
    imageCaption: 'Chân dung Chủ tịch Hồ Chí Minh — Ngọn đuốc soi đường tư tưởng, đạo đức, phương pháp, phong cách.',
    summary: 'Lãnh đạo cách mạng hai miền Nam – Bắc, nêu gương đạo đức cần kiệm liêm chính tại Nhà sàn và để lại bản Di chúc thiêng liêng.',
    keyPoints: [
      '05/1958: Chuyển về sống và làm việc giản dị tại Nhà sàn trong Phủ Chủ tịch.',
      '17/7/1966: Ra Lời kêu gọi "Không có gì quý hơn độc lập, tự do".',
      '03/02/1969: Viết bài "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân".',
      '02/9/1969: Từ trần tại Nhà số 67, để lại Di chúc lịch sử cho toàn Đảng, toàn dân.',
    ],
    fullProse:
      'Trong 15 năm cuối đời, dù bận trăm công nghìn việc của hai chiến lược cách mạng, Bác Hồ luôn hướng về đồng bào miền Nam ruột thịt ("Miền Nam ở trong trái tim tôi") và đặc biệt quan tâm tới công tác xây dựng, chỉnh đốn Đảng, bồi dưỡng đạo đức cách mạng cho cán bộ, đảng viên và thế hệ trẻ.',
  },
];

export const HISTORICAL_ERAS: HistoricalEra[] = [
  { id: 1, code: 'TK 1', label: '1890 – 1911', period: '1890–1911', description: 'Thời niên thiếu và tinh thần yêu nước' },
  { id: 2, code: 'TK 2', label: '1911 – 1920', period: '1911–1920', description: 'Tìm thấy con đường cứu nước theo chủ nghĩa Mác – Lênin' },
  { id: 3, code: 'TK 3', label: '1921 – 1930', period: '1921–1930', description: 'Truyền bá lý luận và sáng lập Đảng Cộng sản Việt Nam' },
  { id: 4, code: 'TK 4', label: '1930 – 1941', period: '1930–1941', description: 'Vượt qua thử thách quốc tế và chuẩn bị trở về Tổ quốc' },
  { id: 5, code: 'TK 5', label: '1941 – 1945', period: '1941–1945', description: 'Lãnh đạo Việt Minh và Cách mạng Tháng Tám thành công' },
  { id: 6, code: 'TK 6', label: '1945 – 1954', period: '1945–1954', description: 'Xây dựng chính quyền non trẻ và kháng chiến chống Pháp' },
  { id: 7, code: 'TK 7', label: '1954 – 1969', period: '1954–1969', description: 'Xây dựng miền Bắc, hướng về miền Nam và Di chúc 1969' },
  { id: 8, code: 'TK 8', label: 'Di sản Bất hủ', period: '1969–Nay', description: 'UNESCO tôn vinh Anh hùng giải phóng dân tộc (Nghị quyết 24C/18.65 năm 1987) & Tư tưởng soi đường' },
];

export const HISTORICAL_EVENTS_30: HistoricalEvent30[] = [
  { id: 'ev01', eraId: 1, date: '19/05/1890', title: 'Chủ tịch Hồ Chí Minh ra đời tại Hoàng Trù', location: 'Nam Đàn, Nghệ An', summary: 'Nguyễn Sinh Cung cất tiếng khóc chào đời tại quê ngoại Hoàng Trù, xã Chung Cự.', context: 'Gia đình cụ Phó bảng Nguyễn Sinh Sắc và bà Hoàng Thị Loan.', significance: 'Khởi nguồn cuộc đời cống hiến trọn vẹn cho độc lập dân tộc và tự do của Nhân dân.' },
  { id: 'ev02', eraId: 1, date: '1895–1908', title: 'Thời niên thiếu học tập tại Kinh đô Huế', location: 'Thừa Thiên Huế', summary: 'Học tại Trường Pháp – Việt Đông Ba, Trường Quốc học Huế và tham gia phiên dịch cho đồng bào chống thuế năm 1908.', context: 'Chứng kiến cảnh áp bức thực dân và tinh thần bất khuất của sĩ phu, nông dân.', significance: 'Hình thành khát vọng canh tân và giải phóng đồng bào.' },
  { id: 'ev03', eraId: 1, date: '1910–1911', title: 'Dạy học tại Trường Dục Thanh (Phan Thiết)', location: 'Phan Thiết, Bình Thuận', summary: 'Thầy giáo Nguyễn Tất Thành giảng dạy chữ Quốc ngữ, Hán văn và tinh thần yêu nước cho học trò.', context: 'Trên hành trình xuôi Nam chuẩn bị xuất dương.', significance: 'Truyền lửa yêu nước trước khi vào Sài Gòn tìm đường ra nước ngoài.' },
  { id: 'ev04', eraId: 2, date: '05/06/1911', title: 'Rời Bến Nhà Rồng ra đi tìm đường cứu nước', location: 'Sài Gòn', imageUrl: '/assets/hcm-space/tieusu1-1911.png', summary: 'Làm phụ bếp trên tàu Amiral Latouche-Tréville với tên Văn Ba, bắt đầu 30 năm bôn ba.', context: 'Các phong trào yêu nước đầu thế kỷ XX lâm vào bế tắc đường lối.', significance: 'Mở đầu hành trình tiếp cận phong trào công nhân và lý luận cách mạng tiên tiến.' },
  { id: 'ev05', eraId: 2, date: '1912–1917', title: 'Lao động tại Hoa Kỳ và Vương quốc Anh', location: 'Boston, New York, London', summary: 'Vừa làm việc cật lực kiếm sống vừa nghiên cứu chế độ dân chủ tư sản và đấu tranh của giai cấp lao động.', context: 'Chiến tranh thế giới thứ nhất bùng nổ.', significance: 'Nhận rõ bản chất bóc lột của chủ nghĩa đế quốc và tình hữu ái giai cấp.' },
  { id: 'ev06', eraId: 2, date: '18/06/1919', title: 'Gửi Bản Yêu sách của nhân dân An Nam tới Hội nghị Versailles', location: 'Paris, Pháp', imageUrl: '/assets/hcm-space/tieusu2-1919.png', summary: 'Ký tên Nguyễn Ái Quốc, đòi các quyền tự do, dân chủ tối thiểu cho dân tộc Việt Nam.', context: 'Hội nghị hòa bình Versailles hậu Thế chiến I.', significance: 'Tiếng nói đấu tranh công khai đầu tiên gây tiếng vang quốc tế.' },
  { id: 'ev07', eraId: 2, date: '07/1920', title: 'Đọc Sơ thảo Luận cương của V.I. Lênin về vấn đề dân tộc và thuộc địa', location: 'Paris, Pháp', summary: 'Tìm thấy con đường giải phóng dân tộc gắn liền với cách mạng vô sản.', context: 'Đăng trên báo L’Humanité số ngày 16–17/7/1920.', significance: 'Bước ngoặt quyết định chuyển từ chủ nghĩa yêu nước sang chủ nghĩa Mác – Lênin.' },
  { id: 'ev08', eraId: 2, date: '12/1920', title: 'Tham dự Đại hội Tours, sáng lập Đảng Cộng sản Pháp', location: 'Tours, Pháp', imageUrl: '/assets/hcm-space/tieusu3-1920.png', summary: 'Bỏ phiếu tán thành gia nhập Quốc tế III, trở thành người cộng sản Việt Nam đầu tiên.', context: 'Đại hội lần thứ XVIII Đảng Xã hội Pháp.', significance: 'Đánh dấu sự kết hợp giữa phong trào giải phóng dân tộc và cách mạng quốc tế.' },
  { id: 'ev09', eraId: 3, date: '04/1922', title: 'Xuất bản báo Le Paria (Người cùng khổ)', location: 'Paris, Pháp', summary: 'Làm chủ bút kiêm quản lý tờ báo chiến đấu vạch trần tội ác thực dân tại các thuộc địa.', context: 'Hội Liên hiệp thuộc địa vừa thành lập năm 1921.', significance: 'Vũ khí tư tưởng sắc bén thức tỉnh các dân tộc bị áp bức.' },
  { id: 'ev10', eraId: 3, date: '1923–1924', title: 'Hoạt động tại Liên Xô, dự Đại hội V Quốc tế Cộng sản', location: 'Moskva, Liên Xô', summary: 'Nghiên cứu lý luận, viết báo quốc tế và tham gia nhiều tham luận bảo vệ quyền của các dân tộc thuộc địa.', context: 'Trường Đại học Phương Đông Moskva.', significance: 'Chuẩn bị nền tảng lý luận cách mạng thuộc địa.' },
  { id: 'ev11', eraId: 3, date: '1925', title: 'Thành lập Hội Việt Nam Cách mạng Thanh niên & ra báo Thanh niên', location: 'Quảng Châu, Trung Quốc', summary: 'Tổ chức các lớp huấn luyện chính trị đào tạo lớp cán bộ cách mạng đầu tiên và xuất bản Bản án chế độ thực dân Pháp.', context: 'Cao trào cách mạng trong nước đòi hỏi tổ chức thống nhất.', significance: 'Đặt nền móng trực tiếp về tổ chức và cán bộ cho Đảng.' },
  { id: 'ev12', eraId: 3, date: '1927', title: 'Xuất bản tác phẩm Đường Kách mệnh', location: 'Quảng Châu, Trung Quốc', summary: 'Cẩm nang lý luận và rèn luyện tư cách người cách mạng Việt Nam.', context: 'Tổng hợp bài giảng các lớp huấn luyện chính trị tại Quảng Châu.', significance: 'Xác định 23 điều tư cách người cách mạng và phương pháp vận động quần chúng.' },
  { id: 'ev13', eraId: 3, date: '03/02/1930', title: 'Chủ trì Hội nghị thành lập Đảng Cộng sản Việt Nam', location: 'Cửu Long, Hương Cảng', imageUrl: '/assets/hcm-space/tieusu4-1928.png', summary: 'Hợp nhất 3 tổ chức cộng sản, thông qua Chánh cương vắn tắt và Sách lược vắn tắt.', context: 'Khủng hoảng phân tán tổ chức cộng sản cuối năm 1929.', significance: 'Chấm dứt khủng hoảng về đường lối cứu nước từ cuối thế kỷ XIX.' },
  { id: 'ev14', eraId: 4, date: '06/1931–1933', title: 'Vượt qua vụ án chính trị tại nhà lao Victoria (Hồng Kông)', location: 'Hương Cảng', summary: 'Kiên cường đấu tranh pháp lý với sự bảo vệ của luật sư F.H. Loseby, bảo toàn khí tiết người cộng sản.', context: 'Thực dân Pháp truy nã gắt gao sau Xô viết Nghệ Tĩnh.', significance: 'Bảo toàn lãnh tụ tiếp tục sự nghiệp cách mạng.' },
  { id: 'ev15', eraId: 5, date: '28/01/1941', title: 'Trở về Tổ quốc tại cột mốc 108 (Pác Bó)', location: 'Hà Quảng, Cao Bằng', summary: 'Đặt chân về quê hương sau 30 năm tìm đường cứu nước, sống và làm việc tại hang Cốc Bó.', context: 'Chiến tranh thế giới thứ hai bước vào giai đoạn quyết định.', significance: 'Trực tiếp lãnh đạo chuẩn bị khởi nghĩa giành chính quyền.' },
  { id: 'ev16', eraId: 5, date: '19/05/1941', title: 'Thành lập Mặt trận Việt Minh', location: 'Pác Bó, Cao Bằng', summary: 'Tại Hội nghị Trung ương 8, đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, lập Mặt trận Việt Nam Độc lập Đồng minh.', context: 'Đất nước dưới ách hai tầng thực dân Pháp – phát xít Nhật.', significance: 'Quy tụ khối đại đoàn kết toàn dân tộc chuẩn bị Tổng khởi nghĩa.' },
  { id: 'ev17', eraId: 5, date: '1942–1943', title: 'Sáng tác tập thơ Nhật ký trong tù', location: 'Quảng Tây, Trung Quốc', summary: 'Sáng tác 133 bài thơ chữ Hán trong hơn 1 năm bị chính quyền Tưởng Giới Thạch giam giữ.', context: 'Khi sang Trung Quốc liên lạc với lực lượng Đồng minh chống phát xít.', significance: 'Kiệt tác nhân văn, kết tinh bản lĩnh và tinh thần lạc quan cách mạng.' },
  { id: 'ev18', eraId: 5, date: '22/12/1944', title: 'Chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân', location: 'Cao Bằng', summary: 'Xác định nguyên tắc quân đội của dân, do dân, vì dân; chính trị trọng hơn quân sự.', context: 'Thời cơ khởi nghĩa từng phần đang tới gần.', significance: 'Ngày truyền thống Quân đội nhân dân Việt Nam.' },
  { id: 'ev19', eraId: 5, date: '08/1945', title: 'Quốc dân Đại hội Tân Trào — Phát động Tổng khởi nghĩa', location: 'Tân Trào, Tuyên Quang', summary: 'Quyết định Tổng khởi nghĩa giành chính quyền trong cả nước trước khi quân Đồng minh vào Đông Dương.', context: 'Phát xít Nhật đầu hàng Đồng minh (15/8/1945).', significance: 'Lời hịch lịch sử "Dù phải đốt cháy cả dãy Trường Sơn cũng phải kiên quyết giành cho được độc lập".' },
  { id: 'ev20', eraId: 6, date: '02/09/1945', title: 'Đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình', location: 'Hà Nội', imageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg', summary: 'Trịnh trọng tuyên bố khai sinh nước Việt Nam Dân chủ Cộng hòa.', context: 'Tổng khởi nghĩa Tháng Tám thắng lợi trên toàn quốc.', significance: 'Mở ra kỷ nguyên độc lập, tự do và làm chủ của Nhân dân Việt Nam.' },
  { id: 'ev21', eraId: 6, date: '06/01/1946', title: 'Tổng tuyển cử bầu Quốc hội khóa I', location: 'Toàn quốc', summary: 'Cuộc bầu cử dân chủ đầu tiên theo nguyên tắc phổ thông đầu phiếu.', context: 'Chính quyền cách mạng non trẻ đối mặt muôn vàn khó khăn.', significance: 'Khẳng định tính hợp hiến, hợp pháp của Nhà nước Việt Nam mới.' },
  { id: 'ev22', eraId: 6, date: '19/12/1946', title: 'Ra Lời kêu gọi toàn quốc kháng chiến', location: 'Vạn Phúc, Hà Đông', summary: 'Hiệu triệu toàn dân đứng lên bảo vệ nền độc lập non trẻ bằng bất cứ vũ khí nào có trong tay.', context: 'Thực dân Pháp bội ước, quyết tâm tái chiếm Việt Nam.', significance: 'Bắt đầu cuộc kháng chiến trường kỳ 9 năm đầy anh dũng.' },
  { id: 'ev23', eraId: 6, date: '10/1947', title: 'Viết tác phẩm Sửa đổi lối làm việc', location: 'Việt Bắc', summary: 'Hệ thống hóa tư tưởng về xây dựng Đảng, rèn luyện cán bộ và sửa chữa khuyết điểm.', context: 'Cách mạng cần đội ngũ cán bộ trong sạch, gắn bó mật thiết với dân.', significance: 'Kim chỉ nam thường xuyên trong công tác tổ chức, cán bộ.' },
  { id: 'ev24', eraId: 6, date: '11/06/1948', title: 'Ra Lời kêu gọi Thi đua ái quốc', location: 'Việt Bắc', summary: 'Phát động phong trào thi đua diệt giặc đói, diệt giặc dốt, diệt giặc ngoại xâm.', context: 'Kỷ niệm 1.000 ngày kháng chiến Nam Bộ.', significance: 'Coi trọng sức dân: "Thi đua là yêu nước, yêu nước thì phải thi đua".' },
  { id: 'ev25', eraId: 6, date: '15/10/1949', title: 'Công bố bài báo Dân vận trên báo Sự thật', location: 'Việt Bắc', summary: 'Đúc kết phương châm dân vận: "Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm".', context: 'Yêu cầu củng cố khối đại đoàn kết phục vụ kháng chiến.', significance: 'Nền tảng kinh điển cho công tác dân vận và dân chủ cơ sở hiện nay.' },
  { id: 'ev26', eraId: 6, date: '07/05/1954', title: 'Chiến thắng lịch sử Điện Biên Phủ', location: 'Điện Biên Phủ', summary: 'Quân và dân ta tiêu diệt hoàn toàn tập đoàn cứ điểm Điện Biên Phủ, buộc Pháp ký Hiệp định Genève.', context: 'Chiến cuộc Đông Xuân 1953–1954.', significance: 'Giải phóng hoàn toàn miền Bắc, cổ vũ phong trào giải phóng thuộc địa toàn cầu.' },
  { id: 'ev27', eraId: 7, date: '05/1958', title: 'Sống và làm việc tại Nhà sàn Phủ Chủ tịch', location: 'Hà Nội', summary: 'Thể hiện phong cách giản dị, thanh cao, gần gũi thiên nhiên và tiết kiệm vì nước vì dân.', context: 'Xây dựng miền Bắc trở thành hậu phương lớn.', significance: 'Biểu tượng sống động về đạo đức cần kiệm liêm chính của người lãnh đạo.' },
  { id: 'ev28', eraId: 7, date: '17/07/1966', title: 'Ra Lời kêu gọi chống Mỹ cứu nước', location: 'Hà Nội', summary: 'Khẳng định chân lý bất hủ: "Không có gì quý hơn độc lập, tự do".', context: 'Đế quốc Mỹ leo thang chiến tranh phá hoại miền Bắc.', significance: 'Củng cố ý chí quyết tâm thống nhất Tổ quốc.' },
  { id: 'ev29', eraId: 7, date: '03/02/1969', title: 'Bài viết Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân', location: 'Hà Nội', summary: 'Cảnh báo nguy cơ thoái hóa của chủ nghĩa cá nhân khi Đảng cầm quyền.', context: 'Kỷ niệm 39 năm ngày thành lập Đảng.', significance: 'Cẩm nang cốt lõi trong công tác xây dựng, chỉnh đốn Đảng hiện nay.' },
  { id: 'ev30', eraId: 7, date: '02/09/1969', title: 'Chủ tịch Hồ Chí Minh qua đời, để lại bản Di chúc bất hủ', location: 'Nhà số 67, Phủ Chủ tịch, Hà Nội', imageUrl: '/assets/hcm-space/anh-bac.png', summary: 'Người đi xa đúng dịp Quốc khánh 02/9, để lại Di chúc căn dặn toàn Đảng giữ gìn sự đoàn kết và chăm lo đời sống Nhân dân.', context: 'Hoàn chỉnh Di chúc qua nhiều năm từ 1965 đến tháng 5/1969.', significance: 'Tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh mãi là tài sản tinh thần vô giá của dân tộc.' },
];

export const TOAN_TAP_VOLUMES: ToanTapVolume[] = [
  {
    volume: 1,
    period: '1912–1924',
    highlights: 'Yêu sách của nhân dân An Nam (1919), báo Người cùng khổ, diễn văn tại Quốc tế V',
    citation: 'Hồ Chí Minh Toàn tập, Tập 1, NXB CTQG Sự thật (2011)',
    fileId: '1w7m65gYU-LK5akU9VBuXHwdijJnZIMND',
    driveUrl: 'https://drive.google.com/file/d/1w7m65gYU-LK5akU9VBuXHwdijJnZIMND/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/1w7m65gYU-LK5akU9VBuXHwdijJnZIMND/preview'
  },
  {
    volume: 2,
    period: '1924–1929',
    highlights: 'Bản án chế độ thực dân Pháp (1925), Đường Kách mệnh (1927), báo Thanh niên',
    citation: 'Hồ Chí Minh Toàn tập, Tập 2, NXB CTQG Sự thật (2011)',
    fileId: '1uuRIRwaGQWVUTboOeChNjElURLRbjOZj',
    driveUrl: 'https://drive.google.com/file/d/1uuRIRwaGQWVUTboOeChNjElURLRbjOZj/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/1uuRIRwaGQWVUTboOeChNjElURLRbjOZj/preview'
  },
  {
    volume: 3,
    period: '1930–1945',
    highlights: 'Chánh cương & Sách lược vắn tắt (1930), Nhật ký trong tù (1942–1943)',
    citation: 'Hồ Chí Minh Toàn tập, Tập 3, NXB CTQG Sự thật (2011)',
    fileId: '1MqcjrjlQWLdaPORGRhQgsfU99HTdtpgL',
    driveUrl: 'https://drive.google.com/file/d/1MqcjrjlQWLdaPORGRhQgsfU99HTdtpgL/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/1MqcjrjlQWLdaPORGRhQgsfU99HTdtpgL/preview'
  },
  {
    volume: 4,
    period: '1945–1946',
    highlights: 'Tuyên ngôn Độc lập (1945), Thư gửi UBND các cấp, Lời kêu gọi toàn quốc kháng chiến',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4, NXB CTQG Sự thật (2011)',
    fileId: '1fg7tp2on1gTZIu2KZmC_NDY-At3wFmnr',
    driveUrl: 'https://drive.google.com/file/d/1fg7tp2on1gTZIu2KZmC_NDY-At3wFmnr/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/1fg7tp2on1gTZIu2KZmC_NDY-At3wFmnr/preview'
  },
  {
    volume: 5,
    period: '1947–1949',
    highlights: 'Đời sống mới (1947), Sửa đổi lối làm việc (1947), Lời kêu gọi Thi đua ái quốc (1948)',
    citation: 'Hồ Chí Minh Toàn tập, Tập 5, NXB CTQG Sự thật (2011)',
    fileId: '12WICWZfBmFJi3uAt24vXvmEHcELNc09Q',
    driveUrl: 'https://drive.google.com/file/d/12WICWZfBmFJi3uAt24vXvmEHcELNc09Q/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/12WICWZfBmFJi3uAt24vXvmEHcELNc09Q/preview'
  },
  {
    volume: 6,
    period: '1949–1950',
    highlights: 'Bài báo Dân vận (15/10/1949), Thư gửi Hội nghị cán bộ, chiến dịch Biên giới',
    citation: 'Hồ Chí Minh Toàn tập, Tập 6, NXB CTQG Sự thật (2011)',
    fileId: '13foXhM_WG7VOWtnEAvnBHdDbT_HxsApI',
    driveUrl: 'https://drive.google.com/file/d/13foXhM_WG7VOWtnEAvnBHdDbT_HxsApI/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/13foXhM_WG7VOWtnEAvnBHdDbT_HxsApI/preview'
  },
  {
    volume: 7,
    period: '1951–1952',
    highlights: 'Báo cáo chính trị tại Đại hội II của Đảng, thực hành tiết kiệm chống tham ô lãng phí',
    citation: 'Hồ Chí Minh Toàn tập, Tập 7, NXB CTQG Sự thật (2011)',
    fileId: '15FznVYXOoW2bX1isjt12ZnJ_mujBMvOL',
    driveUrl: 'https://drive.google.com/file/d/15FznVYXOoW2bX1isjt12ZnJ_mujBMvOL/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/15FznVYXOoW2bX1isjt12ZnJ_mujBMvOL/preview'
  },
  {
    volume: 8,
    period: '1953–1954',
    highlights: 'Chiến dịch Điện Biên Phủ, thư gửi đồng bào và chiến sĩ tiếp quản Thủ đô',
    citation: 'Hồ Chí Minh Toàn tập, Tập 8, NXB CTQG Sự thật (2011)',
    fileId: '1_gEk3EU4uSJ-1g8wFLM3k7ptQTBTWwvY',
    driveUrl: 'https://drive.google.com/file/d/1_gEk3EU4uSJ-1g8wFLM3k7ptQTBTWwvY/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/1_gEk3EU4uSJ-1g8wFLM3k7ptQTBTWwvY/preview'
  },
  {
    volume: 9,
    period: '1954–1955',
    highlights: 'Khôi phục kinh tế miền Bắc, củng cố chính quyền dân chủ nhân dân',
    citation: 'Hồ Chí Minh Toàn tập, Tập 9, NXB CTQG Sự thật (2011)',
    fileId: '11Ji6y4XnMn4K1__N2k6NgirN-MQJDVzK',
    driveUrl: 'https://drive.google.com/file/d/11Ji6y4XnMn4K1__N2k6NgirN-MQJDVzK/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/11Ji6y4XnMn4K1__N2k6NgirN-MQJDVzK/preview'
  },
  {
    volume: 10,
    period: '1955–1957',
    highlights: 'Xây dựng khối đại đoàn kết, nâng cao văn hóa giáo dục quần chúng',
    citation: 'Hồ Chí Minh Toàn tập, Tập 10, NXB CTQG Sự thật (2011)',
    fileId: '1lRM4K_99K5NmxlbQjozvkMT6trjsIelk',
    driveUrl: 'https://drive.google.com/file/d/1lRM4K_99K5NmxlbQjozvkMT6trjsIelk/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/1lRM4K_99K5NmxlbQjozvkMT6trjsIelk/preview'
  },
  {
    volume: 11,
    period: '1958–1959',
    highlights: 'Đạo đức cách mạng (1958), Thường thức chính trị và đào tạo cán bộ cơ sở',
    citation: 'Hồ Chí Minh Toàn tập, Tập 11, NXB CTQG Sự thật (2011)',
    fileId: '15Cl5f171aABaefn0E_OB-9tkEEtebruK',
    driveUrl: 'https://drive.google.com/file/d/15Cl5f171aABaefn0E_OB-9tkEEtebruK/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/15Cl5f171aABaefn0E_OB-9tkEEtebruK/preview'
  },
  {
    volume: 12,
    period: '1959–1960',
    highlights: 'Đại hội đại biểu toàn quốc lần thứ III, Tết trồng cây đầu tiên (1959)',
    citation: 'Hồ Chí Minh Toàn tập, Tập 12, NXB CTQG Sự thật (2011)',
    fileId: '16hw-Z3hnUy6Pg_r2z7bmHa-boZct9rvE',
    driveUrl: 'https://drive.google.com/file/d/16hw-Z3hnUy6Pg_r2z7bmHa-boZct9rvE/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/16hw-Z3hnUy6Pg_r2z7bmHa-boZct9rvE/preview'
  },
  {
    volume: 13,
    period: '1961–1962',
    highlights: 'Phong trào Người tốt Việc tốt, giáo dục thiếu niên nhi đồng và công tác Mặt trận',
    citation: 'Hồ Chí Minh Toàn tập, Tập 13, NXB CTQG Sự thật (2011)',
    fileId: '1dvO77DopUiZwAnrLCY2y43WMNWK99F9K',
    driveUrl: 'https://drive.google.com/file/d/1dvO77DopUiZwAnrLCY2y43WMNWK99F9K/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/1dvO77DopUiZwAnrLCY2y43WMNWK99F9K/preview'
  },
  {
    volume: 14,
    period: '1963–1965',
    highlights: 'Hội nghị Chính trị đặc biệt (1964), chi viện miền Nam ruột thịt',
    citation: 'Hồ Chí Minh Toàn tập, Tập 14, NXB CTQG Sự thật (2011)',
    fileId: '16KOlNtgRAj1CHSf1VenKvouR1oMGsDRt',
    driveUrl: 'https://drive.google.com/file/d/16KOlNtgRAj1CHSf1VenKvouR1oMGsDRt/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/16KOlNtgRAj1CHSf1VenKvouR1oMGsDRt/preview'
  },
  {
    volume: 15,
    period: '1965–1969',
    highlights: 'Lời kêu gọi 17/7/1966, Nâng cao đạo đức cách mạng (1969) và Bản Di chúc (1969)',
    citation: 'Hồ Chí Minh Toàn tập, Tập 15, NXB CTQG Sự thật (2011)',
    fileId: '1P_p_nX8pxvrOFk1X_1MSBF4A8AcFbE_s',
    driveUrl: 'https://drive.google.com/file/d/1P_p_nX8pxvrOFk1X_1MSBF4A8AcFbE_s/view?usp=sharing',
    previewUrl: 'https://drive.google.com/file/d/1P_p_nX8pxvrOFk1X_1MSBF4A8AcFbE_s/preview'
  },
];

export const CLASSIC_WORKS_15: ClassicWorkItem[] = [
  { id: 'w01', year: '1919', title: 'Yêu sách của nhân dân An Nam', volumeRef: 'Tập 1, tr. 435–438', penName: 'Nguyễn Ái Quốc', place: 'Paris, Pháp', summary: 'Văn kiện 8 điểm đòi quyền tự do, bình đẳng pháp lý và ân xá tù chính trị gửi tới Hội nghị Versailles.', theses: ['Quyền dân tộc tự quyết', 'Bình đẳng pháp quyền giữa người Việt và người Pháp', 'Tự do báo chí, hội họp, học tập'], citation: 'Hồ Chí Minh Toàn tập, Tập 1, tr. 435–438' },
  { id: 'w02', year: '1925', title: 'Bản án chế độ thực dân Pháp', volumeRef: 'Tập 2, tr. 1–138', penName: 'Nguyễn Ái Quốc', place: 'Paris, Pháp', summary: 'Tố cáo đanh thép chế độ thuế máu, đầu độc thuốc phiện và áp bức ở các thuộc địa Pháp.', theses: ['Vạch trần bản chất bóc lột của chủ nghĩa thực dân', 'Liên minh các dân tộc thuộc địa bị áp bức', 'Thức tỉnh lương tri giai cấp công nhân chính quốc'], citation: 'Hồ Chí Minh Toàn tập, Tập 2, tr. 1–138' },
  { id: 'w03', year: '1927', title: 'Đường Kách mệnh', volumeRef: 'Tập 2, tr. 279–347', penName: 'Nguyễn Ái Quốc', place: 'Quảng Châu', summary: 'Giáo trình huấn luyện đầu tiên xác định tính chất cách mạng, lực lượng quần chúng và 23 điều tư cách người cách mạng.', theses: ['Cách mạng là việc chung cả dân chúng', 'Đảng phải có chủ nghĩa làm cốt', '23 điều tư cách cần kiệm liêm chính của cán bộ'], citation: 'Hồ Chí Minh Toàn tập, Tập 2, tr. 279–347' },
  { id: 'w04', year: '1930', title: 'Chánh cương vắn tắt & Sách lược vắn tắt', volumeRef: 'Tập 3, tr. 1–5', penName: 'Nguyễn Ái Quốc', place: 'Hương Cảng', summary: 'Cương lĩnh chính trị đầu tiên của Đảng Cộng sản Việt Nam tại Hội nghị hợp nhất tháng 2/1930.', theses: ['Độc lập dân tộc gắn với chủ nghĩa xã hội', 'Công – nông làm gốc, đoàn kết tiểu tư sản và trí thức', 'Đảng Cộng sản là đội tiên phong lãnh đạo'], citation: 'Hồ Chí Minh Toàn tập, Tập 3, tr. 1–5' },
  { id: 'w05', year: '1942–1943', title: 'Ngục trung nhật ký (Nhật ký trong tù)', volumeRef: 'Tập 3, tr. 260–420', penName: 'Hồ Chí Minh', place: 'Quảng Tây', summary: '133 bài thơ chữ Hán viết trong lao tù, ngời sáng bản lĩnh kiên trung và tình thương yêu con người.', theses: ['Bản lĩnh thép trước gian khổ', 'Lạc quan hướng về tự do', 'Phong thái văn hóa kết hợp cổ điển và hiện đại'], citation: 'Hồ Chí Minh Toàn tập, Tập 3, tr. 260–420' },
  { id: 'w06', year: '1945', title: 'Tuyên ngôn Độc lập', volumeRef: 'Tập 4, tr. 1–4', penName: 'Chủ tịch Hồ Chí Minh', place: 'Ba Đình, Hà Nội', summary: 'Bản hùng văn lập quốc khẳng định quyền tự do, độc lập bất khả xâm phạm của dân tộc Việt Nam.', theses: ['Mở rộng quyền con người thành quyền dân tộc', 'Phá bỏ mọi xiềng xích thực dân – phát xít', 'Quyết tâm bảo vệ nền độc lập bằng tất cả sức lực'], citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 1–4' },
  { id: 'w07', year: '1946', title: 'Lời kêu gọi toàn quốc kháng chiến', volumeRef: 'Tập 4, tr. 534', penName: 'Chủ tịch Hồ Chí Minh', place: 'Vạn Phúc, Hà Đông', summary: 'Lời hịch ngắn gọn, đanh thép hiệu triệu toàn dân đứng lên bảo vệ chủ quyền Tổ quốc.', theses: ['Chúng ta muốn hòa bình nhưng thực dân lấn tới', 'Thà hy sinh tất cả chứ không chịu làm nô lệ', 'Toàn dân kháng chiến bằng mọi lực lượng sẵn có'], citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 534' },
  { id: 'w08', year: '1947', title: 'Đời sống mới', volumeRef: 'Tập 5, tr. 110–132', penName: 'Tân Sinh (Hồ Chí Minh)', place: 'Việt Bắc', summary: 'Hướng dẫn nếp sống văn minh, vệ sinh, đoàn kết, cần kiệm từ mỗi gia đình đến cơ quan, làng xã.', theses: ['Thực hành Cần, Kiệm, Liêm, Chính hằng ngày', 'Bài trừ hủ tục, xây dựng văn hóa mới', 'Đoàn kết tương trợ nơi khu dân cư'], citation: 'Hồ Chí Minh Toàn tập, Tập 5, tr. 110–132' },
  { id: 'w09', year: '1947', title: 'Sửa đổi lối làm việc', volumeRef: 'Tập 5, tr. 269–346', penName: 'X.Y.Z (Hồ Chí Minh)', place: 'Việt Bắc', summary: 'Cẩm nang xây dựng Đảng về phê bình, tự phê bình, 5 đức tính cán bộ và tác phong sâu sát dân.', theses: ['Cán bộ là gốc của mọi công việc', 'Chống bệnh quan liêu, mệnh lệnh, hình thức', 'Tự phê bình và phê bình phải chân thành, có lý có tình'], citation: 'Hồ Chí Minh Toàn tập, Tập 5, tr. 269–346' },
  { id: 'w10', year: '1948', title: 'Lời kêu gọi thi đua ái quốc', volumeRef: 'Tập 5, tr. 556–558', penName: 'Chủ tịch Hồ Chí Minh', place: 'Việt Bắc', summary: 'Phát động phong trào thi đua yêu nước rộng khắp mọi ngành, mọi lứa tuổi.', theses: ['Thi đua là yêu nước, yêu nước thì phải thi đua', 'Mỗi người dân đều có thể góp công vào thắng lợi chung', 'Gắn thi đua với kết quả công việc thiết thực'], citation: 'Hồ Chí Minh Toàn tập, Tập 5, tr. 556–558' },
  { id: 'w11', year: '1949', title: 'Dân vận', volumeRef: 'Tập 6, tr. 232–234', penName: 'X.Y.Z (Hồ Chí Minh)', place: 'Báo Sự thật', summary: 'Định nghĩa ngắn gọn, chuẩn mực nhất về công tác dân vận: việc gì có lợi cho dân phải hết sức làm.', theses: ['Bao nhiêu lợi ích đều vì dân, quyền hành đều ở nơi dân', 'Dân vận kém thì việc gì cũng kém', 'Cán bộ phải óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm'], citation: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 232–234' },
  { id: 'w12', year: '1958', title: 'Đạo đức cách mạng', volumeRef: 'Tập 11, tr. 600–615', penName: 'Trần Lực (Hồ Chí Minh)', place: 'Tạp chí Học tập', summary: 'Phân tích nguồn gốc sức mạnh đạo đức người cộng sản và cuộc đấu tranh chống chủ nghĩa cá nhân.', theses: ['Có tài mà không có đức là người vô dụng', 'Đặt lợi ích của Đảng, của dân tộc lên trên hết', 'Rèn luyện đạo đức suốt đời như ngọc càng mài càng sáng'], citation: 'Hồ Chí Minh Toàn tập, Tập 11, tr. 600–615' },
  { id: 'w13', year: '1966', title: 'Lời kêu gọi đồng bào và chiến sĩ cả nước', volumeRef: 'Tập 15, tr. 130–131', penName: 'Chủ tịch Hồ Chí Minh', place: 'Hà Nội', summary: 'Khẳng định chân lý thời đại: "Không có gì quý hơn độc lập, tự do".', theses: ['Ý chí sắt đá thống nhất Tổ quốc', 'Độc lập tự do là giá trị thiêng liêng nhất', 'Niềm tin tất thắng vào sức mạnh Nhân dân'], citation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 130–131' },
  { id: 'w14', year: '1969', title: 'Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân', volumeRef: 'Tập 15, tr. 546–549', penName: 'T.L (Hồ Chí Minh)', place: 'Báo Nhân Dân (03/02/1969)', summary: 'Cảnh báo trực diện các biểu hiện thoái hóa đạo đức trong Đảng cầm quyền.', theses: ['Chủ nghĩa cá nhân là giặc nội xâm nguy hiểm', 'Đoàn kết nội bộ và tôn trọng quyền làm chủ của dân', 'Kiểm tra giám sát chặt chẽ cán bộ, đảng viên'], citation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 546–549' },
  { id: 'w15', year: '1965–1969', title: 'Di chúc của Chủ tịch Hồ Chí Minh', volumeRef: 'Tập 15, tr. 621–624', penName: 'Hồ Chí Minh', place: 'Hà Nội', summary: 'Bảo vật quốc gia dặn dò toàn Đảng giữ gìn đoàn kết, chỉnh đốn Đảng và chăm lo thế hệ trẻ, Nhân dân.', theses: ['Giữ gìn sự đoàn kết nhất trí trong Đảng', 'Đào tạo, bồi dưỡng thế hệ trẻ vừa hồng vừa chuyên', 'Nâng cao đời sống vật chất, văn hóa cho Nhân dân'], citation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 621–624' },
];

export const VERIFIED_QUOTES_12: VerifiedQuote[] = [
  { id: 'q00_van_hoa', theme: 'Văn hóa & Con người', quote: 'Văn hóa phải soi đường cho quốc dân đi.', context: 'Hội nghị Văn hóa toàn quốc lần thứ nhất (24/11/1946)', source: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 478', year: '1946', cite: 'Hội nghị Văn hóa toàn quốc lần thứ nhất · 24/11/1946' },
  { id: 'q01', theme: 'Đại đoàn kết', quote: 'Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.', context: 'Nói chuyện tại Đại hội đại biểu Mặt trận Tổ quốc Việt Nam (1962/1963)', source: 'Hồ Chí Minh Toàn tập, Tập 13, tr. 119', year: '1963', cite: 'Diễn văn bế mạc Đại hội đại biểu toàn quốc MTTQ Việt Nam' },
  { id: 'q02', theme: 'Đại đoàn kết', quote: 'Dân tộc ta là một, nước Việt Nam là một. Sông có thể cạn, núi có thể mòn, song chân lý ấy không bao giờ thay đổi.', context: 'Thư gửi đồng bào Nam Bộ trước khi sang Pháp (31/5/1946)', source: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 280', year: '1946', cite: 'Thư gửi đồng bào Nam Bộ · 31/5/1946' },
  { id: 'q03', theme: 'Đại đoàn kết', quote: 'Trong bầu trời không gì quý bằng nhân dân. Trong thế giới không gì mạnh bằng lực lượng đoàn kết của nhân dân.', context: 'Bài giảng Lớp chỉnh huấn trung, cao cấp Bộ Quốc phòng (1956)', source: 'Hồ Chí Minh Toàn tập, Tập 10, tr. 453', year: '1956', cite: 'Lớp chỉnh huấn cán bộ · 1956' },
  { id: 'q04', theme: 'Đại đoàn kết', quote: 'Giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình.', context: 'Di chúc của Chủ tịch Hồ Chí Minh (1969)', source: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 622', year: '1969', cite: 'Di chúc của Chủ tịch Hồ Chí Minh · 1969' },
  { id: 'q05', theme: 'Dân vận', quote: 'Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.', context: 'Thư gửi Ủy ban nhân dân các kỳ, tỉnh, huyện và làng (17/10/1945)', source: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 65', year: '1945', cite: 'Thư gửi UBND các kỳ, tỉnh, huyện và làng · 17/10/1945' },
  { id: 'q06', theme: 'Dân vận', quote: 'Dễ trăm lần không dân cũng chịu, khó vạn lần dân liệu cũng xong.', context: 'Ca dao vận động quần chúng Bác Hồ trích trong công tác dân vận', source: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 232–234', year: '1949', cite: 'Bài viết về công tác dân vận · 1949' },
  { id: 'q07', theme: 'Dân vận', quote: 'Lực lượng của dân vận rất to lớn. Việc dân vận rất quan trọng. Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công.', context: 'Bài báo Dân vận trên báo Sự thật (15/10/1949)', source: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 234', year: '1949', cite: 'Bài báo Dân vận trên báo Sự thật · 15/10/1949' },
  { id: 'q08', theme: 'Cán bộ & Đạo đức', quote: 'Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền.', context: 'Báo cáo về Bắc Kỳ, Trung Kỳ và Nam Kỳ gửi Quốc tế Cộng sản (1924)', source: 'Hồ Chí Minh Toàn tập, Tập 1, tr. 284', year: '1924', cite: 'Báo cáo gửi Quốc tế Cộng sản · 1924' },
  { id: 'q09', theme: 'Cán bộ & Đạo đức', quote: 'Cán bộ là cái gốc của mọi công việc. Muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém.', context: 'Tác phẩm Sửa đổi lối làm việc (10/1947)', source: 'Hồ Chí Minh Toàn tập, Tập 5, tr. 309–313', year: '1947', cite: 'Tác phẩm Sửa đổi lối làm việc · 10/1947' },
  { id: 'q10', theme: 'Độc lập tự do', quote: 'Không có gì quý hơn độc lập, tự do.', context: 'Lời kêu gọi đồng bào và chiến sĩ cả nước (17/7/1966)', source: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 131', year: '1966', cite: 'Lời kêu gọi toàn quốc · 17/7/1966' },
  { id: 'q11', theme: 'Thi đua ái quốc', quote: 'Thi đua là yêu nước, yêu nước thì phải thi đua. Và những người thi đua là những người yêu nước nhất.', context: 'Phát biểu tại Đại hội Chiến sĩ thi đua toàn quốc lần thứ I (01/5/1952)', source: 'Hồ Chí Minh Toàn tập, Tập 7, tr. 407', year: '1952', cite: 'Đại hội Chiến sĩ thi đua toàn quốc lần thứ I · 01/5/1952' },
  { id: 'q12', theme: 'Thanh niên & Giáo dục', quote: 'Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.', context: 'Nói chuyện tại Lớp học chính trị giáo viên cấp II, III miền Bắc (13/9/1958)', source: 'Hồ Chí Minh Toàn tập, Tập 11, tr. 528', year: '1958', cite: 'Bài nói chuyện với ngành giáo dục · 13/9/1958' },
  { id: 'q17', theme: 'Thanh niên & Giáo dục', quote: 'Non sông Việt Nam có trở nên tươi đẹp hay không, dân tộc Việt Nam có bước tới đài vinh quang để sánh vai với các cường quốc năm châu được hay không, chính là nhờ một phần lớn ở công học tập của các em.', context: 'Thư gửi các học sinh nhân ngày khai trường đầu tiên của nước Việt Nam Dân chủ Cộng hòa (tháng 9/1945)', source: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 32–34', year: '1945', cite: 'Thư gửi học sinh nhân ngày khai trường đầu tiên · 9/1945' },
  { id: 'q18', theme: 'Đại đoàn kết', quote: 'Miền Nam luôn luôn ở trong trái tim tôi.', context: 'Phát biểu của Chủ tịch Hồ Chí Minh khi tiếp đoàn đại biểu Mặt trận Dân tộc Giải phóng miền Nam Việt Nam (1962)', source: 'Hồ Chí Minh Toàn tập, Tập 13', year: '1962', cite: 'Tình cảm của Bác Hồ với đồng bào miền Nam · 1962' },
  { id: 'q19', theme: 'Cán bộ & Đạo đức', quote: 'Không điều tra, không có quyền nói.', context: 'Phương pháp làm việc khoa học, bám sát thực tiễn cơ sở (Sửa đổi lối làm việc, 1947)', source: 'Hồ Chí Minh Toàn tập, Tập 5', year: '1947', cite: 'Phương pháp Hồ Chí Minh · Sửa đổi lối làm việc 1947' },
  { id: 'q20', theme: 'Cán bộ & Đạo đức', quote: 'Lãng phí tuy không lấy của công đút túi, song kết quả cũng rất tai hại cho nhân dân, cho Chính phủ. Có khi tai hại hơn nạn tham ô.', context: 'Tác phẩm Thực hành tiết kiệm, chống tham ô, lãng phí, chống bệnh quan liêu (1952)', source: 'Hồ Chí Minh Toàn tập, Tập 7, tr. 357', year: '1952', cite: 'Thực hành tiết kiệm, chống lãng phí · 1952' },
  { id: 'q21', theme: 'Văn hóa & Con người', quote: 'Tôn chỉ mục đích của đạo Phật nhằm xây dựng cuộc đời thuần mỹ, chí thiện, bình đẳng, yên vui và no ấm.', context: 'Lời dạy của Chủ tịch Hồ Chí Minh về đạo Phật, được trưng bày trang trọng tại Tổ đình Chùa Hội Khánh (Phường Thủ Dầu Một, TP.HCM)', source: 'Tư liệu Sở Dân tộc & Tôn giáo TP.HCM · Kỷ yếu Hội thảo 12/2026', year: '1960', cite: 'Tổ đình Chùa Hội Khánh · Phường Thủ Dầu Một, TP.HCM' },
  { id: 'q22', theme: 'Thanh niên & Giáo dục', quote: 'Một dân tộc dốt là một dân tộc yếu.', context: 'Phiên họp đầu tiên Hội đồng Chính phủ lâm thời (03/9/1945) — khởi xướng phong trào Bình dân học vụ', source: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 7', year: '1945', cite: 'Phiên họp đầu tiên Hội đồng Chính phủ · 03/9/1945' },
  { id: 'q23', theme: 'Cán bộ & Đạo đức', quote: 'Nói miệng, ai cũng nói được. Ta cần phải thực hành. Kháng chiến, kiến quốc, ta phải làm gương trước.', context: 'Tinh thần nói đi đôi với làm, nêu gương thực chất — nền tảng Chỉ thị 07-CT/TW', source: 'Hồ Chí Minh Toàn tập, Tập 5', year: '1947', cite: 'Nêu gương thực hành · Hồ Chí Minh Toàn tập' },
];

export const ADDITIONAL_COMMENDED_QUOTES_4: VerifiedQuote[] = [
  { id: 'q13', theme: 'Cán bộ & Đạo đức', quote: 'Cán bộ là người đầy tớ của nhân dân, chứ không phải là "quan cách mạng" để đè đầu cưỡi cổ nhân dân.', context: 'Nói chuyện tại Đại hội Thanh niên tích cực (1956)', source: 'Hồ Chí Minh Toàn tập, Tập 8, tr. 264' },
  { id: 'q14', theme: 'Dân vận', quote: 'Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công.', context: 'Bài báo "Dân vận" trên báo Sự thật (15/10/1949)', source: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 234' },
  { id: 'q15', theme: 'Thanh niên & Giáo dục', quote: 'Học để làm việc, làm người, làm cán bộ. Học để phụng sự Đoàn thể, giai cấp và nhân dân, Tổ quốc và nhân loại.', context: 'Huấn thị tại Lớp cán bộ Trung cấp (1949)', source: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 208' },
  { id: 'q16', theme: 'Cán bộ & Đạo đức', quote: 'Trời có bốn mùa: Xuân, Hạ, Thu, Đông. Đất có bốn phương: Đông, Tây, Nam, Bắc. Người có bốn đức: Cần, Kiệm, Liêm, Chính. Thiếu một mùa, thì không thành trời. Thiếu một phương, thì không thành đất. Thiếu một đức, thì không thành người.', context: 'Tác phẩm "Thế nào là Cần, Kiệm, Liêm, Chính" (tháng 6/1949)', source: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 117' },
];

export const FOOTPRINTS_20: FootprintLocation[] = [
  { order: 1, title: 'Nam Đàn', country: 'Việt Nam', period: '1890–1895', coords: [18.683, 105.533], alias: 'Nguyễn Sinh Cung', events: 'Nơi sinh và tuổi thơ tại Làng Sen, Hoàng Trù.', memorial: 'Khu di tích Quốc gia đặc biệt Kim Liên', svgX: 74, svgY: 50 },
  { order: 2, title: 'Kinh thành Huế', country: 'Việt Nam', period: '1895–1909', coords: [16.463, 107.590], alias: 'Nguyễn Tất Thành', events: 'Theo học Quốc học Huế, tham gia phong trào chống thuế 1908.', memorial: 'Trường Quốc học Huế & Nhà lưu niệm Dương Nỗ', svgX: 76, svgY: 54 },
  { order: 3, title: 'Phan Thiết', country: 'Việt Nam', period: '1910–1911', coords: [10.928, 108.102], alias: 'Thầy giáo Thành', events: 'Dạy học tại Trường Dục Thanh trước khi vào Sài Gòn.', memorial: 'Khu di tích Dục Thanh, Bình Thuận', svgX: 77, svgY: 59 },
  { order: 4, title: 'Bến Nhà Rồng (Sài Gòn)', country: 'Việt Nam', period: '05/06/1911', coords: [10.768, 106.706], alias: 'Văn Ba', events: 'Lên tàu Amiral Latouche-Tréville ra đi tìm đường cứu nước.', memorial: 'Bảo tàng Hồ Chí Minh – Chi nhánh TP.HCM', svgX: 75, svgY: 61 },
  { order: 5, title: 'Marseille & Le Havre', country: 'Pháp', period: '07/1911', coords: [43.296, 5.369], alias: 'Văn Ba', events: 'Cập cảng châu Âu đầu tiên, khảo sát đời sống công nhân Pháp.', memorial: 'Di tích cảng Marseille', svgX: 49, svgY: 31 },
  { order: 6, title: 'Boston & New York', country: 'Hoa Kỳ', period: '1912–1913', coords: [40.712, -74.006], alias: 'Nguyễn Tất Thành', events: 'Làm việc tại khách sạn Omni Parker House và khu Harlem.', memorial: 'Điểm dấu chân Omni Parker House, Boston', svgX: 25, svgY: 34 },
  { order: 7, title: 'London', country: 'Vương quốc Anh', period: '1913–1917', coords: [51.507, -0.127], alias: 'Nguyễn Tất Thành', events: 'Lao động tại khách sạn Carlton và gia nhập Hội Lao động Hải ngoại.', memorial: 'Biển kỷ niệm New Zealand House (Carlton cũ)', svgX: 46, svgY: 26 },
  { order: 8, title: 'Paris', country: 'Pháp', period: '1917–1923', coords: [48.856, 2.352], alias: 'Nguyễn Ái Quốc', events: 'Gửi Yêu sách 1919, dự Đại hội Tours 1920, ra báo Le Paria.', memorial: 'Ngõ Compoint số 9 (quận 17, Paris)', svgX: 48, svgY: 28 },
  { order: 9, title: 'Moskva', country: 'Liên Xô (LB Nga)', period: '1923–1924', coords: [55.755, 37.617], alias: 'Nguyễn Ái Quốc', events: 'Học tập, viết báo và tham dự Đại hội V Quốc tế Cộng sản.', memorial: 'Viện Hồ Chí Minh tại Moskva', svgX: 59, svgY: 23 },
  { order: 10, title: 'Quảng Châu', country: 'Trung Quốc', period: '1924–1927', coords: [23.129, 113.264], alias: 'Lý Thụy', events: 'Lập Hội VN Cách mạng Thanh niên, mở lớp và viết Đường Kách mệnh.', memorial: 'Di tích số 13 đường Văn Minh, Quảng Châu', svgX: 78, svgY: 46 },
  { order: 11, title: 'Siam (Thái Lan)', country: 'Thái Lan', period: '1928–1929', coords: [17.415, 102.785], alias: 'Thầu Chín', events: 'Xây dựng cơ sở Việt kiều yêu nước tại Udon Thani, Nakhon Phanom.', memorial: 'Khu tưởng niệm Chủ tịch Hồ Chí Minh tại Nakhon Phanom', svgX: 73, svgY: 56 },
  { order: 12, title: 'Hương Cảng', country: 'Hồng Kông', period: '1930–1933', coords: [22.319, 114.169], alias: 'Tống Văn Sơ', events: 'Chủ trì Hội nghị thành lập Đảng 03/02/1930 và vượt qua vụ án chính trị.', memorial: 'Công viên Kowloon Park & Nhà giam Victoria (cũ)', svgX: 80, svgY: 48 },
  { order: 13, title: 'Quế Lâm & Côn Minh', country: 'Trung Quốc', period: '1938–1940', coords: [25.042, 102.712], alias: 'Hồ Quang', events: 'Chuẩn bị điều kiện kết nối phong trào trong nước trước khi về nước.', memorial: 'Bát Lộ Quân Biện Sự Xứ Quế Lâm', svgX: 76, svgY: 44 },
  { order: 14, title: 'Pác Bó (Cao Bằng)', country: 'Việt Nam', period: '28/01/1941', coords: [22.981, 106.050], alias: 'Già Thu / Hồ Chí Minh', events: 'Về nước sau 30 năm, lập Mặt trận Việt Minh và Đội VNTTGPQ.', memorial: 'Khu di tích Quốc gia đặc biệt Pác Bó', svgX: 75, svgY: 47 },
  { order: 15, title: 'Tân Trào (Tuyên Quang)', country: 'Việt Nam', period: '05–08/1945', coords: [21.771, 105.459], alias: 'Chủ tịch Hồ Chí Minh', events: 'Lán Nà Nưa và Đình Tân Trào, phát động Tổng khởi nghĩa Tháng Tám.', memorial: 'Khu di tích Quốc gia đặc biệt Tân Trào', svgX: 74, svgY: 48 },
  { order: 16, title: 'Số 48 Hàng Ngang', country: 'Việt Nam', period: 'Cuối 08/1945', coords: [21.034, 105.849], alias: 'Chủ tịch Hồ Chí Minh', events: 'Soạn thảo bản Tuyên ngôn Độc lập lịch sử.', memorial: 'Di tích nhà số 48 Hàng Ngang, Hà Nội', svgX: 76, svgY: 49 },
  { order: 17, title: 'Quảng trường Ba Đình', country: 'Việt Nam', period: '02/09/1945', coords: [21.036, 105.834], alias: 'Chủ tịch Hồ Chí Minh', events: 'Đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.', memorial: 'Lăng Chủ tịch Hồ Chí Minh & Quảng trường Ba Đình', svgX: 75, svgY: 49 },
  { order: 18, title: 'ATK Định Hóa', country: 'Việt Nam', period: '1947–1954', coords: [21.916, 105.641], alias: 'Chủ tịch Hồ Chí Minh', events: 'Trung tâm đầu não lãnh đạo cuộc kháng chiến chống thực dân Pháp.', memorial: 'An toàn khu Định Hóa, Thái Nguyên', svgX: 75, svgY: 48 },
  { order: 19, title: 'Điện Biên Phủ', country: 'Việt Nam', period: '1953–1954', coords: [21.386, 103.023], alias: 'Chủ tịch Hồ Chí Minh', events: 'Chỉ đạo chiến lược Chiến dịch Điện Biên Phủ thắng lợi 07/5/1954.', memorial: 'Quần thể Di tích Chiến trường Điện Biên Phủ', svgX: 72, svgY: 49 },
  { order: 20, title: 'Nhà sàn Phủ Chủ tịch', country: 'Việt Nam', period: '1958–1969', coords: [21.039, 105.833], alias: 'Bác Hồ', events: 'Sống, làm việc giản dị và viết bản Di chúc lịch sử (1965–1969).', memorial: 'Khu di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch', svgX: 76, svgY: 50 },
];

export const AUDIO_ARCHIVE_4: AudioArchiveItem[] = [
  {
    id: 'au_01',
    title: 'Bản ghi âm Tuyên ngôn Độc lập (Nguyên bản 1945)',
    date: '02/09/1945',
    duration: '04:35',
    source: 'Bản ghi âm gốc: Đài Tiếng nói Việt Nam (VOV) & Lưu trữ Quốc gia III',
    isHistoricalOriginal: true,
    youtubeId: 'Pjpt7aGiY8E',
    audioUrl: '/assets/audio/tuyen_ngon_1945.wav',
    transcript:
      'Hỡi đồng bào cả nước! Tất cả mọi người đều sinh ra có quyền bình đẳng. Tạo hóa cho họ những quyền không ai có thể xâm phạm được; trong những quyền ấy, có quyền được sống, quyền tự do và quyền mưu cầu hạnh phúc... Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do, độc lập. Toàn thể dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mạng và của cải để giữ vững quyền tự do, độc lập ấy.',
  },
  {
    id: 'au_02',
    title: 'Lời kêu gọi Toàn quốc kháng chiến (Nguyên bản 1946)',
    date: '19/12/1946',
    duration: '03:12',
    source: 'Bản ghi âm gốc: Đài Tiếng nói Việt Nam (VOV)',
    isHistoricalOriginal: true,
    youtubeId: 'wzJbUfNfG4E',
    transcript:
      'Hỡi đồng bào toàn quốc! Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta lần nữa! Không! Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ. Hỡi đồng bào! Chúng ta phải đứng lên!',
  },
  {
    id: 'au_03',
    title: 'Lời kêu gọi đồng bào và chiến sĩ cả nước (Nguyên bản 1966)',
    date: '17/07/1966',
    duration: '05:20',
    source: 'Bản ghi âm gốc: Đài Tiếng nói Việt Nam (VOV)',
    isHistoricalOriginal: true,
    youtubeId: 'bB532b2gPzs',
    transcript:
      'Chiến tranh có thể kéo dài 5 năm, 10 năm, 20 năm hoặc lâu hơn nữa. Hà Nội, Hải Phòng và một số thành phố, xí nghiệp có thể bị tàn phá, song nhân dân Việt Nam quyết không sợ! Không có gì quý hơn độc lập, tự do. Đến ngày thắng lợi, nhân dân ta sẽ xây dựng lại đất nước ta đàng hoàng hơn, to đẹp hơn!',
  },
  {
    id: 'au_04',
    title: 'Thơ chúc Tết Xuân Kỷ Dậu 1969 (Nguyên bản 1969)',
    date: '01/01/1969',
    duration: '01:45',
    source: 'Bản ghi âm gốc: Đài Tiếng nói Việt Nam (VOV)',
    isHistoricalOriginal: true,
    youtubeId: 'X6YvN9Y7rW8',
    transcript:
      'Năm qua thắng lợi vẻ vang / Năm nay tiền tuyến chắc càng thắng to / Vì độc lập, vì tự do / Đánh cho Mỹ cút, đánh cho ngụy nhào / Tiến lên! Chiến sĩ, đồng bào / Bắc – Nam sum họp, Xuân nào vui hơn!',
  },
];

export const VIDEO_DOCUMENTARIES_11: VideoDocumentaryItem[] = [
  {
    id: 'v01',
    title: 'Nguyễn Ái Quốc, Hồ Chí Minh — Hành trình đi tìm hình của Nước',
    duration: '45:00',
    topic: 'Hành trình cứu nước',
    sourceName: 'VTV24 / Đài Truyền hình Việt Nam',
    url: 'https://www.youtube.com/watch?v=Pjpt7aGiY8E',
    youtubeId: 'Pjpt7aGiY8E',
    thumbnailUrl: '/assets/hcm-space/nha-rong.jpg',
    summary: 'Phim tài liệu đặc biệt của VTV24 tái hiện hành trình từ Bến Nhà Rồng qua Pháp, Anh, Mỹ, Liên Xô đến ngày trở về Pác Bó.',
    scenes: [
      { imageUrl: '/assets/hcm-space/tieusu1-1911.png', caption: '05/6/1911 — Bến Nhà Rồng, Sài Gòn', narration: 'Người thanh niên Nguyễn Tất Thành rời bến cảng Sài Gòn trên con tàu Amiral Latouche-Tréville mang khát vọng độc lập cho dân tộc.' },
      { imageUrl: '/assets/hcm-space/tieusu2-1919.png', caption: '18/6/1919 — Yêu sách Hội nghị Versailles', narration: 'Với tên gọi Nguyễn Ái Quốc, Người gửi bản Yêu sách 8 điểm đòi quyền tự do, dân chủ cho nhân dân An Nam.' },
      { imageUrl: '/assets/hcm-space/tieusu3-1920.png', caption: '12/1920 — Đại hội Tours & Ánh sáng Lênin', narration: 'Đọc Luận cương của Lênin và bỏ phiếu sáng lập Đảng Cộng sản Pháp, tìm thấy con đường cứu nước đúng đắn.' },
      { imageUrl: '/assets/hcm-space/nha-rong.jpg', caption: 'Di sản còn mãi tại Bến Nhà Rồng', narration: 'Hành trình vĩ đại trở thành nền tảng hình thành Không gian Văn hóa Hồ Chí Minh hôm nay.' },
    ],
  },
  {
    id: 'v02',
    title: 'Hồ Chí Minh năm 1946 — Tập 2: Bản lĩnh Ngoại giao Dĩ bất biến, ứng vạn biến',
    duration: '38:20',
    topic: 'Ngoại giao & Quốc tế',
    sourceName: 'Rạng rỡ Việt Nam / Tư liệu VTV',
    url: 'https://www.youtube.com/watch?v=gJd-I-vg2aA',
    youtubeId: 'gJd-I-vg2aA',
    thumbnailUrl: '/assets/hcm-space/quoc-te.jpg',
    summary: 'Tư liệu quý về hoạt động đối ngoại mềm dẻo nhưng kiên quyết bảo vệ chủ quyền tại Hội nghị Fontainebleau năm 1946.',
    scenes: [
      { imageUrl: '/assets/hcm-space/quoc-te.jpg', caption: 'Năm 1946 — Trước vận mệnh Tổ quốc', narration: 'Vận dụng sách lược "Dĩ bất biến, ứng vạn biến" tranh thủ hòa bình củng cố lực lượng cách mạng.' },
      { imageUrl: '/assets/hcm-space/ben-nha-rong-06.jpg', caption: 'Tình cảm đồng bào Miền Nam', narration: 'Khẳng định chân lý "Đồng bào Nam Bộ là dân nước Việt Nam. Sông có thể cạn, núi có thể mòn, song chân lý đó không bao giờ thay đổi".' },
    ],
  },
  {
    id: 'v03',
    title: 'Hồ Chí Minh trên đất nước Lênin',
    duration: '35:10',
    topic: 'Ngoại giao & Quốc tế',
    sourceName: 'Rạng rỡ Việt Nam / Phim Tài liệu',
    url: 'https://www.youtube.com/watch?v=kiV65do4zD4',
    youtubeId: 'kiV65do4zD4',
    thumbnailUrl: '/assets/hcm-space/tieusu3-1920.png',
    summary: 'Những năm tháng hoạt động quốc tế tại Moskva, dự Đại hội Quốc tế Cộng sản và vun đắp tình hữu nghị quốc tế.',
    scenes: [
      { imageUrl: '/assets/hcm-space/tieusu3-1920.png', caption: 'Moskva 1923–1924', narration: 'Nghiên cứu lý luận Mác – Lênin và lên tiếng bảo vệ quyền tự quyết của các dân tộc thuộc địa.' },
      { imageUrl: '/assets/hcm-space/quoc-te.jpg', caption: 'Chủ tịch Hồ Chí Minh trong lòng bạn bè quốc tế', narration: 'UNESCO tôn vinh Người là Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất.' },
    ],
  },
  {
    id: 'v04',
    title: 'Bác Hồ với Khối Đại đoàn kết & Không gian Văn hóa Nhân dân',
    duration: '18:45',
    topic: 'Bác Hồ với Nhân dân',
    sourceName: 'hochiminhcity.gov.vn / Tư liệu',
    url: 'https://hochiminhcity.gov.vn/cuoc-doi-su-nghiep',
    thumbnailUrl: '/assets/hcm-space/khu-pho.jpg',
    summary: 'Lan tỏa tư tưởng đại đoàn kết toàn dân tộc từ Di sản Hồ Chí Minh đến không gian cộng đồng khu phố.',
    scenes: [
      { imageUrl: '/assets/hcm-space/anh-bac.png', caption: 'Chân dung giản dị, gần dân', narration: 'Cả cuộc đời Người chỉ có một ham muốn tột bậc là làm sao cho nước ta hoàn toàn độc lập, dân ta hoàn toàn tự do.' },
      { imageUrl: '/assets/hcm-space/khu-pho.jpg', caption: 'Không gian Văn hóa HCM tại Khu phố', narration: 'Đảng bộ và Nhân dân phường Thủ Dầu Một hiện thực hóa lời Bác dạy ngay từ từng tuyến phố, chi bộ.' },
    ],
  },
  {
    id: 'v05',
    title: 'Lễ Độc lập 02/9/1945 tại Quảng trường Ba Đình',
    duration: '05:18',
    topic: 'Tuyên ngôn & Độc lập',
    sourceName: 'hochiminh.vn / Lưu trữ QG',
    url: 'https://hochiminh.vn',
    thumbnailUrl: '/assets/hcm-space/banner-hoctap.png',
    summary: 'Khoảnh khắc lịch sử đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam mới.',
    scenes: [
      { imageUrl: '/assets/hcm-space/banner-hoctap.png', caption: 'Ngày 02/9/1945 — Nước Việt Nam mới', narration: 'Bản Tuyên ngôn Độc lập bất hủ mở ra kỷ nguyên độc lập, tự do và làm chủ của Nhân dân.' },
      { imageUrl: '/assets/hcm-space/hoasen.png', caption: 'Khí phách văn hóa Việt Nam', narration: 'Giá trị trường tồn soi đường cho sự nghiệp xây dựng và bảo vệ Tổ quốc hôm nay.' },
    ],
  },
  {
    id: 'v06',
    title: 'Hồ Chí Minh năm 1946 — Tập 1: Chèo lái Đất nước giữa Giờ Phút Hiểm Nghèo',
    duration: '39:15',
    topic: 'Ngoại giao & Quốc tế',
    sourceName: 'Rạng rỡ Việt Nam / Phim Tài liệu',
    url: 'https://www.youtube.com/watch?v=g_goOMCD1Rc',
    youtubeId: 'g_goOMCD1Rc',
    thumbnailUrl: '/assets/hcm-space/ben-nha-rong-06.jpg',
    summary: 'Tư liệu lịch sử khắc họa bản lĩnh lãnh đạo chính quyền cách mạng non trẻ trong tình thế ngàn cân treo sợi tóc năm 1946.',
    scenes: [
      { imageUrl: '/assets/hcm-space/ben-nha-rong-06.jpg', caption: 'Thù trong giặc ngoài 1945–1946', narration: 'Chủ tịch Hồ Chí Minh cùng toàn Đảng diệt giặc đói, diệt giặc dốt, tổ chức Tổng tuyển cử đầu tiên.' },
      { imageUrl: '/assets/hcm-space/tieusu4-1928.png', caption: 'Tất cả vì độc lập dân tộc', narration: 'Giữ vững ngọn cờ chủ quyền và quy tụ khối đại đoàn kết toàn dân.' },
    ],
  },
  {
    id: 'v07',
    title: 'Không gian Văn hóa Hồ Chí Minh Số 3D & Tủ Sách QR',
    duration: '08:40',
    topic: 'Chuyển đổi số Tuyên giáo',
    sourceName: 'hochiminhcity.gov.vn / Mô hình điểm',
    url: 'https://hochiminhcity.gov.vn/vi/web/hcm/w/nhung-khong-gian-van-hoa-ho-chi-minh-noi-bat-o-thanh-pho-mang-ten-bac',
    thumbnailUrl: '/assets/hcm-space/ueh-3d.jpg',
    summary: 'Tổng hợp điểm mới: kết hợp mô hình 3D, infographic, tủ sách trực tuyến mã QR và thuyết minh số tại cơ sở.',
    scenes: [
      { imageUrl: '/assets/hcm-space/ueh-3d.jpg', caption: 'Phòng trưng bày 3D & Màn hình tương tác', narration: 'Ứng dụng công nghệ 3D và Infographic đưa tư liệu lịch sử đến gần cán bộ trẻ và đoàn viên.' },
      { imageUrl: '/assets/hcm-space/duong-sach.jpg', caption: 'Tủ sách Bác Hồ & Mã QR cộng đồng', narration: 'Mỗi chi bộ, khu phố phường Thủ Dầu Một đều có thể quét mã QR đọc sách và học tập chuyên đề.' },
    ],
  },
  {
    id: 'v08',
    title: 'Khoảnh khắc Bác Hồ bắt nhịp bài ca "Kết đoàn" (1960)',
    duration: '03:30',
    topic: 'Bác Hồ với Nhân dân',
    sourceName: 'hochiminh.vn',
    url: 'https://hochiminh.vn',
    thumbnailUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
    summary: 'Hình ảnh biểu trưng cho tinh thần đoàn kết toàn dân và văn nghệ cách mạng.',
    scenes: [
      { imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg', caption: 'Sức mạnh Đại đoàn kết toàn dân', narration: '"Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công."' },
    ],
  },
  {
    id: 'v09',
    title: 'Bác Hồ và Kiệt tác "Nhật ký trong tù" | Người là Hồ Chí Minh',
    duration: '24:10',
    topic: 'Di sản tư tưởng',
    sourceName: 'VTV24 / Đài Truyền hình Việt Nam',
    url: 'https://www.youtube.com/watch?v=VupM8YW6jyw',
    youtubeId: 'VupM8YW6jyw',
    thumbnailUrl: '/assets/hcm-space/duong-sach.jpg',
    summary: 'Phóng sự chiều sâu của VTV24 phân tích giá trị nhân văn, ý chí thép và vẻ đẹp thi ca trong tập thơ Ngục trung nhật ký.',
    scenes: [
      { imageUrl: '/assets/hcm-space/duong-sach.jpg', caption: '133 bài thơ chữ Hán (1942–1943)', narration: 'Trong chốn lao tù khắc nghiệt, tâm hồn Người vẫn sáng ngời lạc quan và khát vọng tự do.' },
      { imageUrl: '/assets/hcm-space/anh-bac.png', caption: '"Thân thể ở trong lao, tinh thần ở ngoài lao"', narration: 'Giá trị văn hóa kiệt xuất được bạn bè quốc tế dịch ra hàng chục ngôn ngữ.' },
    ],
  },
  {
    id: 'v10',
    title: 'Bác Hồ với thiếu niên, nhi đồng và đồng bào các dân tộc (1961–1969)',
    duration: '07:45',
    topic: 'Bác Hồ với Nhân dân',
    sourceName: 'hochiminh.vn',
    url: 'https://hochiminh.vn',
    thumbnailUrl: '/assets/hcm-space/hoasen.png',
    summary: 'Tình cảm bao la của Bác dành cho thế hệ măng non và đồng bào cả nước.',
    scenes: [
      { imageUrl: '/assets/hcm-space/hoasen.png', caption: 'Vì lợi ích trăm năm trồng người', narration: '5 điều Bác Hồ dạy thiếu niên nhi đồng trở thành chuẩn mực giáo dục thế hệ trẻ Việt Nam.' },
    ],
  },
  {
    id: 'v11',
    title: 'Di chúc Chủ tịch Hồ Chí Minh — Sức sống trường tồn từ năm 1969',
    duration: '15:20',
    topic: 'Quốc tang & Di chúc',
    sourceName: 'hochiminh.vn / VTV',
    url: 'https://hochiminh.vn',
    thumbnailUrl: '/assets/hcm-space/chandungbac.png',
    summary: 'Những căn dặn thiêng liêng về công tác xây dựng Đảng, đạo đức cán bộ và chăm lo đời sống Nhân dân.',
    scenes: [
      { imageUrl: '/assets/hcm-space/chandungbac.png', caption: 'Bản Di chúc thiêng liêng (1965–1969)', narration: 'Toàn Đảng, toàn dân phường Thủ Dầu Một nguyện tiếp tục học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh.' },
    ],
  },
];

export const MUSEUM_EXHIBITS_8: MuseumExhibit[] = [
  {
    id: 'ex01',
    code: '01',
    category: 'Hiện vật & Di tích',
    title: 'Tượng Bác Hồ & Không gian Bảo tàng Hồ Chí Minh (Bến Nhà Rồng)',
    period: '05/6/1911 – 02/9/1945',
    location: 'Quảng trường Ba Đình & Bến Nhà Rồng',
    imageUrl: '/assets/hcm-space/nha-rong.jpg',
    imageCaption: 'Bảo tàng Hồ Chí Minh — Chi nhánh TP.HCM (Bến Nhà Rồng), nơi lưu giữ những kỷ vật lịch sử gắn với hành trình ra đi tìm đường cứu nước.',
    quote: '"Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do, độc lập."',
    summary: 'Gian trưng bày trung tâm tôn vinh chân dung Chủ tịch Hồ Chí Minh, Di tích Bến Nhà Rồng và bản Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    values: ['Khẳng định giá trị bất biến của độc lập, tự do', 'Ý chí tự lực tự cường của dân tộc Việt Nam', 'Gắn trách nhiệm cán bộ phường phục vụ Nhân dân'],
    hotspots: [
      { pin: 1, label: 'Kiến trúc Di tích Bến Nhà Rồng', detail: 'Nơi ngày 05/6/1911 người thanh niên Nguyễn Tất Thành lên tàu tìm đường cứu nước.', xPercent: 52, yPercent: 34 },
      { pin: 2, label: 'Gian trưng bày Di sản Lập quốc', detail: 'Tái hiện khoảnh khắc 02/9/1945 vang vọng trên Quảng trường Ba Đình.', xPercent: 30, yPercent: 58 },
      { pin: 3, label: 'Không gian mở rộng 11 ha hướng tới cộng đồng', detail: 'Định hướng kết nối không gian di sản lịch sử với sinh hoạt văn hóa đương đại.', xPercent: 72, yPercent: 60 },
      { pin: 4, label: 'Quốc kỳ & Biểu trưng Di sản', detail: 'Biểu tượng thiêng liêng của khối đại đoàn kết toàn dân tộc.', xPercent: 22, yPercent: 28 },
    ],
  },
  {
    id: 'ex02',
    code: '02',
    category: 'Tư liệu lịch sử',
    title: 'Bản Di chúc thiêng liêng & Tình đồng chí (Bảo tàng Tôn Đức Thắng)',
    period: '1965–1969',
    location: 'Phủ Chủ tịch, Hà Nội & Di sản Nam Bộ',
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
    imageCaption: 'Không gian trưng bày chuyên đề cuộc đời hoạt động cách mạng gắn bó keo sơn giữa Bác Hồ và Bác Tôn.',
    quote: '"Đầu tiên là công việc đối với con người... Đảng ta là một Đảng cầm quyền."',
    summary: 'Bản thảo Di chúc viết tay qua 5 năm cùng chuyên đề tình đồng chí giữa Chủ tịch Hồ Chí Minh và Chủ tịch Tôn Đức Thắng — biểu tượng khối đại đoàn kết Nam – Bắc.',
    values: ['Xây dựng, chỉnh đốn Đảng và giữ gìn đoàn kết', 'Chăm lo gia đình chính sách, công nhân, nông dân, thế hệ trẻ', 'Bồi dưỡng đạo đức cách mạng Cần – Kiệm – Liêm – Chính'],
    hotspots: [
      { pin: 1, label: 'Trang mở đầu "Tuyệt đối bí mật"', detail: 'Bác bắt đầu viết tháng 5/1965 với tinh thần chủ động, thanh thản.', xPercent: 48, yPercent: 30 },
      { pin: 2, label: 'Phần căn dặn về Đảng', detail: 'Nhấn mạnh tự phê bình, phê bình và tình đồng chí thương yêu lẫn nhau.', xPercent: 35, yPercent: 60 },
      { pin: 3, label: 'Tư liệu Bác Hồ & Bác Tôn', detail: 'Hiện vật giáo dục truyền thống cách mạng kiên trung của miền Nam.', xPercent: 68, yPercent: 66 },
    ],
  },
  {
    id: 'ex03',
    code: '03',
    category: 'Ảnh tư liệu',
    title: 'Chủ tịch Hồ Chí Minh trong Lòng Bạn Bè Quốc Tế',
    period: '1930–1969',
    location: '5 Châu lục · UNESCO Tôn vinh',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    imageCaption: 'Infographic tư liệu từ Cổng TTĐT TP.HCM (hochiminhcity.gov.vn): Tình cảm và sự ngưỡng mộ của nhân dân thế giới đối với Chủ tịch Hồ Chí Minh.',
    quote: '"Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công."',
    summary: 'Bộ ảnh và infographic trích từ chuyên mục Hồ Chí Minh và Thế giới, khẳng định tầm vóc Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất.',
    values: ['Củng cố sức mạnh đối ngoại nhân dân & đồng thuận', 'Khẳng định giá trị nhân văn phổ quát trong tư tưởng Hồ Chí Minh', 'Lấy dân làm gốc trong mọi phong trào'],
    hotspots: [
      { pin: 1, label: 'Đánh giá của bạn bè Quốc tế', detail: 'Những nhận xét trân trọng của nguyên thủ, học giả toàn cầu về Chủ tịch Hồ Chí Minh.', xPercent: 50, yPercent: 34 },
      { pin: 2, label: 'Nghị quyết UNESCO 24C/18.65', detail: 'Ghi nhận những đóng góp vĩ đại của Người cho hòa bình và văn hóa thế giới.', xPercent: 28, yPercent: 60 },
      { pin: 3, label: 'Tư liệu báo chí quốc tế', detail: 'Hình ảnh Người hoạt động tại Paris, Moskva và các diễn đàn quốc tế.', xPercent: 72, yPercent: 56 },
    ],
  },
  {
    id: 'ex04',
    code: '04',
    category: 'Tủ sách Bác Hồ',
    title: 'Tủ sách Điện Tử & Không Gian Đọc Sách Cộng Đồng (15 Tập Toàn tập)',
    period: '1912–1969',
    location: 'Mô hình Đường Sách — Ứng dụng tại Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
    imageCaption: 'Mô hình Đường sách & Tủ sách mở tích hợp mã QR đọc trực tuyến cho cán bộ, đảng viên và thanh thiếu nhi.',
    quote: '"Siêng học, siêng nghĩ, siêng làm thì việc gì cũng thành công."',
    summary: 'Hệ thống 15 tập Hồ Chí Minh Toàn tập và 15 tác phẩm kinh điển kết hợp trải nghiệm quét mã QR đọc sách tại các điểm sinh hoạt khu dân cư.',
    values: ['Chuẩn hóa trích dẫn văn kiện chính thống', 'Xây dựng thói quen đọc sách lý luận ở khu phố', 'Phục vụ thi tìm hiểu & sinh hoạt chuyên đề'],
    hotspots: [
      { pin: 1, label: 'Hồ Chí Minh Toàn tập (15 Tập)', detail: 'Ấn bản chuẩn của NXB Chính trị quốc gia Sự thật (2011).', xPercent: 40, yPercent: 36 },
      { pin: 2, label: 'Khu vực sách & Trò chơi tương tác', detail: 'Thiết kế thân thiện cho đoàn viên, học sinh tìm hiểu lịch sử.', xPercent: 62, yPercent: 45 },
      { pin: 3, label: 'Mã QR truy cập nhanh cho đảng viên', detail: 'Quét mã để đọc trích dẫn chuẩn trong cuộc họp chi bộ.', xPercent: 50, yPercent: 72 },
    ],
  },
  {
    id: 'ex05',
    code: '05',
    category: 'Ảnh tư liệu',
    title: 'Bác Hồ với Miền Nam & Không Gian Triển Lãm Ven Bến Nhà Rồng',
    period: '1946–1969',
    location: 'Miền Nam — Thành đồng Tổ quốc',
    imageUrl: '/assets/hcm-space/ben-nha-rong-06.jpg',
    imageCaption: 'Cảnh quan Không gian trưng bày gắn với Bến Nhà Rồng — nhịp cầu lịch sử nối liền tình cảm Bắc – Nam.',
    quote: '"Miền Nam ở trong trái tim tôi."',
    summary: 'Những bức ảnh và thư từ thể hiện tình cảm sâu nặng của Bác Hồ đối với đồng bào, chiến sĩ miền Nam và vùng đất Thủ Dầu Một.',
    values: ['Truyền thống trung dũng kiên cường miền Nam', 'Khát vọng hòa bình, thống nhất non sông', 'Trách nhiệm tiếp bước truyền thống tại đô thị Thủ Dầu Một'],
    hotspots: [
      { pin: 1, label: 'Bức thư gửi đồng bào Nam Bộ (1946)', detail: 'Khẳng định chân lý nước Việt Nam là một, dân tộc Việt Nam là một.', xPercent: 42, yPercent: 32 },
      { pin: 2, label: 'Cây vú sữa miền Nam tại vườn Bác', detail: 'Kỷ vật thiêng liêng đồng bào miền Nam gửi tặng Bác Hồ.', xPercent: 65, yPercent: 54 },
      { pin: 3, label: 'Tiếp đón các đoàn đại biểu miền Nam', detail: 'Sự ân cần, chu đáo của Bác với cán bộ, dũng sĩ từ chiến trường ra.', xPercent: 30, yPercent: 64 },
    ],
  },
  {
    id: 'ex06',
    code: '06',
    category: 'Hiện vật & Di tích',
    title: 'Không Gian Văn Hóa Hồ Chí Minh Tại Khu Phố & Di Tích Phường Thủ Dầu Một',
    period: '1930–Nay',
    location: 'Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    imageCaption: 'Mô hình Không gian Văn hóa Hồ Chí Minh ngoài trời tại công viên khu phố gắn với bảng mốc thời gian & cảnh quan xanh sạch đẹp.',
    quote: '"Lấy dân làm gốc — Xây dựng phường Thủ Dầu Một văn minh, nghĩa tình, hiện đại."',
    summary: 'Không gian trưng bày truyền thống cách mạng phường Thủ Dầu Một (Di tích Nhà tù Phú Lợi, Hoa viên Bạch Đằng, Chùa Bà Thiên Hậu) kết hợp pano lịch sử và mã QR tại các khu phố.',
    values: ['Giáo dục truyền thống lịch sử Đảng bộ tại địa phương', 'Gắn Di sản Hồ Chí Minh với thực tiễn xây dựng phường Thủ Dầu Một', 'Nhân rộng mô hình Chi bộ & Khu phố thực hành theo Bác'],
    hotspots: [
      { pin: 1, label: 'Di tích lịch sử Nhà tù Phú Lợi & Hoa viên Bạch Đằng', detail: 'Minh chứng tinh thần bất khuất và không gian sinh hoạt văn hóa cộng đồng Thủ Dầu Một.', xPercent: 38, yPercent: 36 },
      { pin: 2, label: 'Công viên & Nhà văn hóa Khu phố Thủ Dầu Một', detail: 'Bố trí bảng ảnh theo mốc thời gian để người dân dễ tiếp cận hằng ngày.', xPercent: 64, yPercent: 46 },
      { pin: 3, label: 'Kho mô hình tự quản & QR của phường', detail: 'Cập nhật trực tiếp từ mục Gương điển hình Thủ Dầu Một.', xPercent: 50, yPercent: 70 },
    ],
  },
  {
    id: 'ex07',
    code: '07',
    category: 'Hiện vật & Di tích',
    title: 'Biểu Trưng Học Tập Thực Hành Theo Bác & Phong Trào Dân Vận Khéo',
    period: '1960–Nay',
    location: 'Lưu trữ truyền thống & Cơ sở',
    imageUrl: '/assets/hcm-space/banner-hoctap.png',
    imageCaption: 'Ấn phẩm tuyên truyền Học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh từ Cổng TTĐT TP.HCM.',
    quote: '"Đoàn kết chặt chẽ, nêu gương sáng, hoàn thành xuất sắc mọi nhiệm vụ."',
    summary: 'Giới thiệu ý nghĩa Huy hiệu Bác Hồ, ấn phẩm tuyên truyền chuẩn mực và các kỷ vật sinh hoạt, công tác giản dị của cán bộ, đảng viên qua các thời kỳ.',
    values: ['Tôn vinh tinh thần cống hiến tận tụy vì dân', 'Rèn luyện nếp sống giản dị, liêm khiết', 'Truyền cảm hứng cống hiến cho cán bộ trẻ'],
    hotspots: [
      { pin: 1, label: 'Huy hiệu & Danh hiệu Người tốt Việc tốt', detail: 'Phần thưởng tinh thần cao quý cho gương điển hình cơ sở.', xPercent: 50, yPercent: 35 },
      { pin: 2, label: 'Sổ tay ghi chép sinh hoạt chi bộ', detail: 'Lưu giữ tinh thần tự phê bình và kỷ luật cách mạng.', xPercent: 34, yPercent: 62 },
      { pin: 3, label: 'Hiện vật công tác dân vận', detail: 'Minh chứng phong cách gần dân, sát dân tại Thủ Dầu Một.', xPercent: 66, yPercent: 62 },
    ],
  },
  {
    id: 'ex08',
    code: '08',
    category: 'Mô hình 3D',
    title: 'Không Gian Trưng Bày Số Đa Phương Tiện (3D · Infographic · QR)',
    period: '1911–2026',
    location: 'Khu Trải Nghiệm Số Tuyên Giáo',
    imageUrl: '/assets/hcm-space/ueh-3d.jpg',
    imageCaption: 'Không gian trải nghiệm số kết hợp mô hình 3D, màn hình tương tác, infographic và mã QR truy cập kho tư liệu đa phương tiện.',
    quote: '"Tôi muốn đi ra ngoài, xem nước Pháp và các nước khác... rồi trở về giúp đồng bào chúng ta."',
    summary: 'Khu trải nghiệm công nghệ số kết hợp sa bàn hành trình 30 năm tìm đường cứu nước, màn hình cảm ứng infographic và thư viện QR thông minh.',
    values: ['Ứng dụng chuyển đổi số phục vụ giáo dục chính trị tư tưởng', 'Trực quan hóa lịch sử qua mô hình 3D & clip thuyết minh', 'Kết nối chặt chẽ với Bản đồ 20 Dấu chân Người'],
    hotspots: [
      { pin: 1, label: 'Mô hình 3D & Trục Trống đồng', detail: 'Kết hợp hài hòa bản sắc văn hóa dân tộc và giao diện hiện đại.', xPercent: 68, yPercent: 56 },
      { pin: 2, label: 'Khu vực Infographic & Video Clips', detail: 'Trình chiếu trực quan phim tài liệu VTV24 và clip chuyên đề.', xPercent: 38, yPercent: 30 },
      { pin: 3, label: 'Hệ thống quét mã QR 26 Chi bộ', detail: 'Đồng bộ tư liệu về điện thoại cán bộ, đảng viên tức thì.', xPercent: 52, yPercent: 72 },
    ],
  },
];

export interface National3DMuseum {
  id: string;
  name: string;
  region: string;
  location: string;
  url: string;
  image: string;
  type: string;
  action: string;
  description: string;
  highlight: string;
}

export const NATIONAL_3D_MUSEUMS: National3DMuseum[] = [
  {
    id: 'bthcm_central',
    name: 'Bảo tàng Hồ Chí Minh (Trung ương)',
    region: 'Hà Nội (Toàn quốc)',
    location: '19 Ngọc Hà, Ba Đình, Hà Nội',
    url: 'https://baotang.hochiminh.vn/',
    image: '/assets/museums/baotanghochiminh.jpg',
    type: 'Bảo tàng 3D',
    action: 'Tham quan 3D',
    description: 'Bảo tàng đầu hệ lưu giữ toàn diện di sản cuộc đời và sự nghiệp Chủ tịch Hồ Chí Minh qua không gian thực tế ảo 360 độ hiện đại.',
    highlight: 'Toàn cảnh 8 gian trưng bày tiểu sử & các chuyên đề thời đại.',
  },
  {
    id: 'ben_nha_rong',
    name: 'Khu di tích Bến Nhà Rồng',
    region: 'TP. Hồ Chí Minh',
    location: 'Số 1 Nguyễn Tất Thành, Phường 12, Quận 4, TP.HCM',
    url: 'https://bennharong.hochiminh.vn/',
    image: '/assets/museums/khuditichbennharong.jpg',
    type: 'Di tích 3D',
    action: 'Tham quan 3D',
    description: 'Nơi người thanh niên yêu nước Nguyễn Tất Thành ra đi tìm đường cứu nước ngày 05/6/1911, biểu tượng son sắt của tình cảm Bác Hồ với miền Nam.',
    highlight: 'Không gian bến cảng Sài Gòn xưa và các hiện vật hành trình cứu nước.',
  },
  {
    id: 'pac_bo',
    name: 'Khu di tích Pác Bó',
    region: 'Cao Bằng',
    location: 'Bản Pác Bó, xã Trường Hà, huyện Hà Quảng, Cao Bằng',
    url: 'https://pacbo.hochiminh.vn/',
    image: '/assets/museums/khuditichpacbo.jpg',
    type: 'Di tích 3D',
    action: 'Tham quan 3D',
    description: 'Nơi Bác Hồ trở về Tổ quốc mùa xuân 1941 sau 30 năm bôn ba tìm đường cứu nước, trực tiếp lãnh đạo phong trào cách mạng giải phóng dân tộc.',
    highlight: 'Hang Cốc Bó, suối Lê-nin, núi Các Mác, bàn đá chông chênh dịch sử Đảng.',
  },
  {
    id: 'lang_sen_kim_lien',
    name: 'Khu di tích Làng Sen Kim Liên',
    region: 'Nghệ An',
    location: 'Xã Kim Liên, huyện Nam Đàn, tỉnh Nghệ An',
    url: 'https://langsenkimlien.hochiminh.vn/',
    image: '/assets/museums/khuditichlangsenkimlien.jpg',
    type: 'Di tích 3D',
    action: 'Tham quan 3D',
    description: 'Mảnh đất quê hương Kim Liên — Hoàng Trù, nơi Bác Hồ cất tiếng khóc chào đời và trải qua những năm tháng ấu thơ ấm áp tình mẫu tử.',
    highlight: 'Ngôi nhà lá 5 gian quê nội Làng Sen, quê ngoại Hoàng Trù và giếng Cốc.',
  },
  {
    id: 'k9_da_chong',
    name: 'Khu di tích Đá Chông (K9)',
    region: 'Hà Nội',
    location: 'Xã Minh Quang, huyện Ba Vì, TP. Hà Nội',
    url: 'https://k9dachong.hochiminh.vn/',
    image: '/assets/museums/khuditichdachong.jpg',
    type: 'Di tích 3D',
    action: 'Tham quan 3D',
    description: 'Căn cứ bí mật của Trung ương Đảng và Bác Hồ thời kỳ chống Mỹ, nơi gìn giữ và bảo vệ tuyệt đối an toàn thi hài Bác từ năm 1969 đến 1975.',
    highlight: 'Nhà sàn làm việc của Bác, phòng họp Bộ Chính trị, đồi thông K9.',
  },
  {
    id: 'tan_trao',
    name: 'Khu di tích Tân Trào — Tuyên Quang',
    region: 'Tuyên Quang',
    location: 'Xã Tân Trào, huyện Sơn Dương, tỉnh Tuyên Quang',
    url: 'https://tantrao.hochiminh.vn/',
    image: '/assets/museums/khuditichtantraotuyenquan.jpg',
    type: 'Di tích 3D',
    action: 'Tham quan 3D',
    description: 'Thủ đô Khu giải phóng, Thủ đô Kháng chiến — nơi Trung ương Đảng và Bác Hồ phát lệnh Tổng khởi nghĩa Tháng Tám năm 1945 giành chính quyền.',
    highlight: 'Lán Nà Nưa, Cây đa Tân Trào, Đình Tân Trào nơi họp Quốc dân Đại hội.',
  },
  {
    id: 'bthcm_thua_thien_hue',
    name: 'Bảo tàng Hồ Chí Minh — Thừa Thiên Huế',
    region: 'Thừa Thiên Huế',
    location: 'Số 7 Lê Lợi, TP. Huế, tỉnh Thừa Thiên Huế',
    url: 'https://baotanghcmtthue.hochiminh.vn/',
    image: '/assets/museums/baotanghochiminhthuathienhue.jpg',
    type: 'Bảo tàng 3D',
    action: 'Tham quan 3D',
    description: 'Không gian ghi dấu gần 10 năm Bác Hồ cùng cha và anh sinh sống, học tập tại Cố đô Huế, tiếp nhận tư tưởng tiến bộ và khởi đầu tinh thần đấu tranh.',
    highlight: 'Trường Quốc học Huế, nhà lưu niệm cụ Phó bảng Nguyễn Sinh Sắc.',
  },
  {
    id: 'bthcm_can_tho',
    name: 'Bảo tàng Hồ Chí Minh — Chi nhánh Cần Thơ',
    region: 'Cần Thơ',
    location: 'Đại lộ Hòa Bình, Ninh Kiều, TP. Cần Thơ',
    url: 'https://cantho.hochiminh.vn/',
    image: '/assets/museums/baotanghochiminhchinhanhcantho.jpg',
    type: 'Bảo tàng 3D',
    action: 'Tham quan 3D',
    description: 'Bảo tàng khắc họa sâu sắc tình cảm sắt son của đồng bào, chiến sĩ Tây Nam Bộ đối với Bác Hồ và lòng biết ơn của miền sông nước Cửu Long.',
    highlight: 'Các hiện vật Bác Hồ với đồng bào miền Nam "Thành đồng Tổ quốc".',
  },
  {
    id: 'nghia_trang_hang_duong',
    name: 'Nghĩa trang Hàng Dương — Côn Đảo',
    region: 'Bà Rịa - Vũng Tàu',
    location: 'Huyện Côn Đảo, tỉnh Bà Rịa - Vũng Tàu',
    url: 'https://nghiatranghangduong.tphcm.gov.vn/vi/maps',
    image: '/assets/museums/nghiatranghangduong.jpg',
    type: 'Bản đồ 3D',
    action: 'Xem bản đồ 3D',
    description: 'Bản đồ số tham quan trực tuyến nơi yên nghỉ của hàng vạn chiến sĩ cách mạng kiên trung, biểu tượng bất diệt của chủ nghĩa anh hùng cách mạng.',
    highlight: 'Mộ Tổng Bí thư Lê Hồng Phong, Nhà chí sĩ Nguyễn An Ninh, Liệt sĩ Võ Thị Sáu.',
  },
];

export const HCM_PHOTO_GALLERY: HcmPhotoGalleryItem[] = [
  {
    id: 'pg01',
    title: 'Bảo tàng Hồ Chí Minh — Chi nhánh TP.HCM (Bến Nhà Rồng)',
    category: 'Di tích & Bảo tàng',
    imageUrl: '/assets/hcm-space/nha-rong.jpg',
    sourceRef: 'hochiminhcity.gov.vn / Phóng sự ảnh',
    caption: 'Nơi Chủ tịch Hồ Chí Minh ra đi tìm đường cứu nước ngày 05/6/1911, đang được quy hoạch mở rộng thành không gian văn hóa - giáo dục trải nghiệm.',
    tdmTakeaway: 'Gắn kết tuyến tham quan về nguồn với Di tích Nhà tù Phú Lợi tại Phường Thủ Dầu Một.',
  },
  {
    id: 'pg02',
    title: 'Không gian Trưng bày Số kết hợp Mô hình 3D & QR (Mô hình điểm ĐH UEH)',
    category: 'Chuyển đổi số & QR',
    imageUrl: '/assets/hcm-space/ueh-3d.jpg',
    sourceRef: 'hochiminhcity.gov.vn / Mô hình tiêu biểu',
    caption: 'Không gian trưng bày ứng dụng mô hình 3D, infographic, video trực quan và hệ thống mã QR tra cứu mở.',
    tdmTakeaway: 'Triển khai ngay trên Cổng Không gian Văn hóa HCM số của Đảng bộ phường Thủ Dầu Một.',
  },
  {
    id: 'pg03',
    title: 'Không gian Văn hóa Hồ Chí Minh ngoài trời tại Công viên Khu phố',
    category: 'Không gian trưng bày',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    sourceRef: 'hochiminhcity.gov.vn / Mô hình Khu dân cư',
    caption: 'Trình bày ảnh tư liệu theo trục mốc thời gian tại công viên khu dân cư để người dân dễ tham quan, tìm hiểu hằng ngày.',
    tdmTakeaway: 'Nhân rộng tại Hoa viên Bạch Đằng và Nhà văn hóa các khu phố Phường Thủ Dầu Một.',
  },
  {
    id: 'pg04',
    title: 'Đường sách & Tủ sách QR Tuyên giáo cho Đảng viên và Thanh thiếu nhi',
    category: 'Chuyển đổi số & QR',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
    sourceRef: 'hochiminhcity.gov.vn / Đường sách',
    caption: 'Kết hợp sách giấy, ảnh tư liệu và bảng mã QR đọc sách điện tử giúp học sinh, đoàn viên dễ tiếp cận.',
    tdmTakeaway: 'Tích hợp 15 tập Hồ Chí Minh Toàn tập và Poster QR A4 tại 26 Chi bộ Thủ Dầu Một.',
  },
  {
    id: 'pg05',
    title: 'Bảo tàng Tôn Đức Thắng — Không gian Di sản & Thi đua Ái quốc',
    category: 'Di tích & Bảo tàng',
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
    sourceRef: 'hochiminhcity.gov.vn / Bảo tàng',
    caption: 'Triển lãm chuyên đề song hành cuộc đời hoạt động cách mạng của Chủ tịch Hồ Chí Minh và Chủ tịch Tôn Đức Thắng.',
    tdmTakeaway: 'Tổ chức sinh hoạt chuyên đề và hội thi tìm hiểu lịch sử Đảng bộ cho Chi bộ cơ sở.',
  },
  {
    id: 'pg06',
    title: 'Infographic: Chủ tịch Hồ Chí Minh trong Lòng Bạn Bè Quốc Tế',
    category: 'Tư liệu Quốc tế',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    sourceRef: 'hochiminhcity.gov.vn/hcm-va-the-gioi',
    caption: 'Tổng hợp nhận định của lãnh đạo và nhân dân tiến bộ thế giới về tầm vóc văn hóa, nhân văn Hồ Chí Minh.',
    tdmTakeaway: 'Bổ sung tư liệu sinh động phục vụ tuyên truyền đối ngoại nhân dân và bảo vệ nền tảng tư tưởng.',
  },
  {
    id: 'pg07',
    title: 'Góc Bến Nhà Rồng & Không Gian Văn Hóa Cộng Đồng Hiện Đại',
    category: 'Không gian trưng bày',
    imageUrl: '/assets/hcm-space/ben-nha-rong-06.jpg',
    sourceRef: 'hochiminhcity.gov.vn / Phóng sự',
    caption: 'Hòa quyện giữa di sản kiến trúc lịch sử và không gian công cộng xanh, thân thiện với người dân.',
    tdmTakeaway: 'Định hướng xây dựng góc trưng bày mở, xanh và gần dân tại trụ sở Phường Thủ Dầu Một.',
  },
  {
    id: 'pg08',
    title: 'Ấn phẩm Chuyên đề Học tập và Làm theo Tư tưởng, Đạo đức, Phong cách HCM',
    category: 'Không gian trưng bày',
    imageUrl: '/assets/hcm-space/banner-hoctap.png',
    sourceRef: 'hochiminhcity.gov.vn',
    caption: 'Banner nhận diện chính thống phục vụ phong trào thi đua tại cơ quan, đơn vị và khu dân cư.',
    tdmTakeaway: 'Chuẩn hóa bộ nhận diện pano, khẩu hiệu kết hợp Skill #05 kiểm định ấn phẩm.',
  },
];

export const TDM_HIGHLIGHTS_NEW_POINTS: TdmNewPointHighlight[] = [
  {
    id: 'np01',
    code: 'ĐIỂM MỚI 01',
    badge: 'Ảnh bìa & Không gian Trưng bày',
    title: 'Giao diện Bìa Trống đồng Ngọc Lũ kết hợp 08 Gian Trưng bày Ảnh Tư liệu Số',
    description: 'Nâng cấp từ mẫu bìa chuẩn hochiminhcity.gov.vn với họa tiết Trống đồng, Hoa sen và Chân dung Bác Hồ trang nghiêm; 08 gian trưng bày có ảnh thực tế, điểm ghim hotspot và đọc thuyết minh AI.',
    tdmImpact: 'Giúp cán bộ, đảng viên và người dân Thủ Dầu Một tham quan trực quan ngay trên điện thoại hoặc màn hình hội nghị.',
    targetTab: 'EXHIBIT',
  },
  {
    id: 'np02',
    code: 'ĐIỂM MỚI 02',
    badge: 'Kho Clip & Phim VTV24',
    title: 'Tích hợp Rạp Chiếu Clip Tư liệu (YouTube VTV24 + Trình chiếu Ken Burns có Thuyết minh)',
    description: 'Khắc phục khoảng trống thiếu video trên nhiều cổng thông tin: phát trực tiếp 05 phim tài liệu VTV24/Rạng rỡ Việt Nam và trình phát Motion Clip tự động đọc lời bình cho đủ 11 chuyên đề.',
    tdmImpact: 'Chi bộ có thể mở clip 3–5 phút ngay đầu buổi sinh hoạt định kỳ hằng tháng.',
    targetTab: 'MEDIA',
  },
  {
    id: 'np03',
    code: 'ĐIỂM MỚI 03',
    badge: 'Gắn kết Địa bàn Thủ Dầu Một',
    title: 'Số hóa Mô hình Khu phố & Di tích Nhà tù Phú Lợi – Hoa viên Bạch Đằng – 26 Chi bộ',
    description: 'Quản trị độc lập 100% nội dung cho Đảng bộ phường Thủ Dầu Một: thêm/sửa/xóa mô hình Dân vận khéo kèm ảnh chụp thực tế tại khu phố và lưu bền vững trên SQLite.',
    tdmImpact: 'Hoàn toàn chủ động cập nhật tin bài địa phương, tách biệt khỏi dữ liệu của đơn vị khác.',
    targetTab: 'MODELS',
  },
  {
    id: 'np04',
    code: 'ĐIỂM MỚI 04',
    badge: 'Đo lường & In QR A4',
    title: 'Chấm điểm 5 Tiêu chí (20 mục) theo từng Chi bộ & Xuất Poster QR niêm yết Khu phố',
    description: 'Chuẩn hóa thang chấm điểm 100% gắn với 5 tiêu chí thiết chế vật lý, phi vật thể, đạo đức công vụ, chuyển đổi số và mô hình thực tế; tạo mã QR in khổ A4 đặt tại Nhà văn hóa khu phố.',
    tdmImpact: 'Theo dõi tiến độ đạt chuẩn Không gian Văn hóa HCM từng khu phố theo thời gian thực.',
    targetTab: 'EVALUATION',
  },
];

export const HCM_SPATIAL_SHOWCASE_ZONES = [
  {
    zone: 'Phân khu I',
    title: 'Không gian Trống đồng & Chân dung Lịch sử',
    detail: 'Áp dụng chuẩn bìa mỹ thuật Trống đồng Ngọc Lũ – Hoa sen – Chân dung Bác Hồ trang trọng làm điểm nhấn mở đầu chuyên mục.',
    metric: '100% Di sản',
  },
  {
    zone: 'Phân khu II',
    title: 'Phòng Trưng bày 08 Gian Hiện vật & Di tích',
    detail: 'Kết hợp ảnh bảo tàng, góc di tích Nhà tù Phú Lợi – Bến Nhà Rồng – ĐH số 3D với hệ thống điểm chạm hotspot & giọng đọc thuyết minh.',
    metric: '08 Gian · 25 Ghim',
  },
  {
    zone: 'Phân khu III',
    title: 'Rạp Tư liệu Ảnh & Clip Minh họa Đa phương tiện',
    detail: 'Bao gồm 05 phim tài liệu VTV24 xác thực, trình chiếu Motion Slideshow có lồng tiếng AI, 04 bản ghi âm lịch sử và 08 bộ ảnh phóng sự.',
    metric: '15 Clip/Audio · 08 Ảnh',
  },
  {
    zone: 'Phân khu IV',
    title: 'Góc Học tập & Mô hình Khu phố Phường Thủ Dầu Một',
    detail: 'Quản trị mô hình tự quản 26 Chi bộ, Tủ sách 15 tập Toàn tập, Bản đồ 20 Dấu chân Người và Phiếu chấm điểm 5 Tiêu chí + Poster QR A4.',
    metric: '20 Mục · QR A4',
  },
];

export interface HcmNewsArticle {
  id: string;
  category: string;
  date: string;
  title: string;
  snippet: string;
  content: string;
  source: string;
  imageUrl: string;
  views?: number;
  sourceOrigin?: 'CT07_TPHCM' | 'THU_VIEN_KHTH' | 'CONG_NHAN_CEP' | 'DOAN_UBND' | 'LOCAL';
  externalUrl?: string;
}

export interface HcmStoryItem {
  id: string;
  title: string;
  topic: string;
  period: string;
  summary: string;
  fullStory: string;
  moralLesson: string;
  source: string;
}

export interface HcmEbookItem {
  id: string;
  title: string;
  author: string;
  year: string;
  pages?: number;
  publisher: string;
  category:
    | 'Kinh điển'
    | 'Tiểu sử & Hồi ký'
    | 'Nghiên cứu tư tưởng'
    | 'Chuyện kể Bác Hồ'
    | 'Chuyên đề'
    | 'Sách xã phường'
    | 'Văn hóa & Đời sống'
    | 'Thiếu nhi & Giáo dục'
    | 'Nền tảng sách số'
    | 'Gương sáng học Bác'
    | 'Tiểu thuyết lịch sử'
    | 'Truyện ký lịch sử';
  description: string;
  readOnlineUrl: string;
  source: string;
}

export interface QuyDinh144Standard {
  code: string;
  title: string;
  hcmQuote: string;
  coreValues: string[];
  tdmPractice: string;
}

export interface HcmQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  citation: string;
}

export const HCM_NEWS_ARTICLES_6: HcmNewsArticle[] = [
  {
    id: 'news_tdm_01',
    category: 'Hoạt động Thủ Dầu Một',
    date: '23/11/2026',
    title: 'Đảng bộ phường Thủ Dầu Một lan tỏa Không gian Văn hóa Hồ Chí Minh gắn với chuyển đổi số cơ sở',
    snippet: 'Triển khai hệ thống Không gian Văn hóa Hồ Chí Minh số tại 26 chi bộ, kết hợp tủ sách mã QR, phòng trưng bày ảnh – clip tư liệu và mô hình Dân vận khéo tại khu dân cư.',
    content:
      'Thực hiện Chỉ thị 07-CT/TW ngày 13/7/2026 của Bộ Chính trị (về đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới, thay thế Chỉ thị 05-CT/TW) và Quy định 144-QĐ/TW, Ban Tuyên giáo & Dân vận Đảng bộ phường Thủ Dầu Một đã đưa vào vận hành Không gian Văn hóa Hồ Chí Minh trực tuyến tích hợp 16 ảnh tư liệu bảo tàng, bản đồ 20 dấu chân Người, 15 tập Hồ Chí Minh Toàn tập và kho phim tài liệu VTV24 phục vụ sinh hoạt chi bộ định kỳ. Mỗi chi bộ, khu phố xây dựng góc trưng bày trang trọng kèm mã QR A4 để cán bộ, đảng viên và Nhân dân thuận tiện tra cứu.',
    source: 'Ban Tuyên giáo & Dân vận Đảng bộ phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    views: 342,
  },
  {
    id: 'news_tdm_02',
    category: 'Dân vận khéo',
    date: '23/10/2026',
    title: 'Tuyên dương các gương điển hình "Dân vận khéo" & Công trình thực hành theo lời Bác tại cơ sở',
    snippet: 'Tôn vinh các tập thể, cá nhân tiêu biểu với những phần việc thiết thực: tuyến hẻm văn minh, tủ sách khu phố, hỗ trợ an sinh và cải cách thủ tục hành chính vì dân.',
    content:
      'Phong trào thi đua "Dân vận khéo" gắn với Học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh tiếp tục tạo sức lan tỏa sâu rộng tại các khu phố và đoàn thể. Nhiều mô hình mới chú trọng tính thiết thực, lấy sự hài lòng của người dân làm thước đo hiệu quả phục vụ, đúng tinh thần "Việc gì lợi cho dân, ta phải hết sức làm".',
    source: 'Tổng hợp Cổng TTĐT & Tuyên giáo Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
    views: 289,
  },
  {
    id: 'news_tdm_03',
    category: 'Tư tưởng & Chuyên đề',
    date: '04/09/2026',
    title: 'Nhận thức sâu sắc và thực hành tốt nhất theo Di huấn thiêng liêng của Chủ tịch Hồ Chí Minh',
    snippet: 'Bản Di chúc viết từ 10/5/1965 đến tháng 5/1969 là di sản tinh thần vô giá về xây dựng, chỉnh đốn Đảng và chăm lo đời sống vật chất, tinh thần của Nhân dân.',
    content:
      'Qua 5 năm chỉnh sửa công phu (1965–1969), Chủ tịch Hồ Chí Minh đã gửi gắm những căn dặn chiến lược: trước hết là công việc đối với con người; giữ gìn sự đoàn kết nhất trí trong Đảng như giữ gìn con ngươi của mắt mình; thực hành tự phê bình và phê bình nghiêm túc; bồi dưỡng thế hệ cách mạng cho đời sau vừa hồng vừa chuyên.',
    source: 'Cổng TTĐT TP.HCM (hochiminhcity.gov.vn)',
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
    views: 256,
  },
  {
    id: 'news_tdm_04',
    category: 'Nghị quyết & Chỉ thị',
    date: '03/09/2026',
    title: 'Quán triệt Quy định 144-QĐ/TW và chuẩn mực đạo đức cách mạng của cán bộ, đảng viên giai đoạn mới',
    snippet: 'Cụ thể hóa 5 điều chuẩn mực "Yêu nước – Bản lĩnh – Cần kiệm liêm chính – Đoàn kết – Nêu gương" vào đánh giá chi bộ hằng tháng tại Thủ Dầu Một.',
    content:
      'Quy định số 144-QĐ/TW ngày 09/5/2024 của Bộ Chính trị xác định rõ 5 chuẩn mực đạo đức cách mạng cốt lõi của cán bộ, đảng viên. Tại Đảng bộ phường Thủ Dầu Một, từng chi bộ lồng ghép đánh giá mức độ chuyển biến nhận thức và thái độ phục vụ Nhân dân vào phiếu sinh hoạt chi bộ và bộ 5 tiêu chí Không gian Văn hóa HCM.',
    source: 'Văn kiện Đảng & Ban Xây dựng Đảng',
    imageUrl: '/assets/hcm-space/ueh-3d.jpg',
    views: 241,
  },
  {
    id: 'news_tdm_05',
    category: 'Hoạt động Thủ Dầu Một',
    date: '02/09/2026',
    title: 'Tuyên ngôn Độc lập 02/9/1945 — Ngọn đuốc soi đường cho khát vọng phát triển đô thị văn minh',
    snippet: 'Ôn lại giá trị trường tồn của bản Tuyên ngôn Độc lập gắn với giáo dục truyền thống cách mạng Di tích Nhà tù Phú Lợi và Hoa viên Bạch Đằng.',
    content:
      'Ngày 02/9/1945 tại Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa. Tiếp nối mạch nguồn lịch sử đó, Đảng bộ và Nhân dân phường Thủ Dầu Một phát huy truyền thống vùng đất giàu nghĩa tình, kết hợp bảo tồn di tích địa phương với chuyển đổi số phục vụ Nhân dân.',
    source: 'Tư liệu Lịch sử & Tuyên giáo Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/nha-rong.jpg',
    views: 215,
  },
  {
    id: 'news_tdm_06',
    category: 'Tư tưởng & Chuyên đề',
    date: '24/08/2026',
    title: 'Đưa Không gian Văn hóa Hồ Chí Minh đi vào chiều sâu từ Tủ sách QR đến từng hộ gia đình',
    snippet: 'Mở rộng mô hình đường sách cộng đồng, không gian đọc sách mở và câu chuyện kể về Bác trong trường học, khu dân cư.',
    content:
      'Việc xây dựng Không gian Văn hóa Hồ Chí Minh không dừng lại ở hình thức bảng biểu mà hướng đến tạo thói quen đọc sách, nghe kể chuyện lịch sử và thực hành lối sống nghĩa tình, tiết kiệm, gần dân trong đời sống hằng ngày tại các khu phố phường Thủ Dầu Một.',
    source: 'hochiminhcity.gov.vn / Đường sách cộng đồng',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
    views: 198,
    sourceOrigin: 'LOCAL',
  },
  // Nguồn 1: Cổng TTĐT TP.HCM (hochiminhcity.gov.vn) - Chỉ thị 07-CT/TW
  {
    id: 'news_ct07_01',
    category: 'Nghị quyết & Chỉ thị',
    date: '13/07/2026',
    title: 'Chỉ thị số 07-CT/TW của Bộ Chính trị: Đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới',
    snippet: 'Bước chuyển căn bản từ nhận thức sang thực hành, bổ sung nội hàm "phương pháp" làm việc khoa học, dân chủ, gắn liền với chuẩn mực đạo đức cách mạng theo Quy định 144-QĐ/TW.',
    content:
      'Ngày 13/7/2026, thay mặt Bộ Chính trị, Tổng Bí thư đã ký ban hành Chỉ thị số 07-CT/TW về "Đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới" (thay thế Chỉ thị 05-CT/TW). Điểm mới đột phá của Chỉ thị 07-CT/TW là bổ sung yếu tố "PHƯƠNG PHÁP" làm việc của Bác, nhấn mạnh phương pháp khoa học, biện chứng, tôn trọng thực tiễn, lắng nghe dân; đồng thời yêu cầu chuyển mạnh từ "học tập" sang "THỰC HÀNH" hằng ngày. Việc học tập và thực hành theo Bác gắn chặt với 5 chuẩn mực đạo đức cách mạng theo Quy định số 144-QĐ/TW: Yêu nước, tôn trọng Nhân dân - Bản lĩnh, đổi mới, sáng tạo - Cần, kiệm, liêm, chính, chí công vô tư - Đoàn kết, kỷ cương, tình thương, trách nhiệm - Gương mẫu, khiêm tốn, tu dưỡng suốt đời.',
    source: 'Cổng TTĐT TP.HCM (hochiminhcity.gov.vn) & Ban Tuyên giáo TW',
    imageUrl: '/assets/hcm-space/banner-hoctap.png',
    views: 1250,
    sourceOrigin: 'CT07_TPHCM',
    externalUrl: 'https://hochiminhcity.gov.vn/landing-khong-gian-van-hoa-ho-chi-minh',
  },
  {
    id: 'news_ct07_02',
    category: 'Tư tưởng & Chuyên đề',
    date: '15/08/2026',
    title: 'Xây dựng Không gian Văn hóa Hồ Chí Minh trên 4 trụ cột: Vật thể, Phi vật thể, Môi trường số và Hành động thực tiễn',
    snippet: 'Thành ủy TP.HCM định hướng phát triển Không gian Văn hóa Hồ Chí Minh đi vào thực chất, bền vững, lấy chỉ số phục vụ và hạnh phúc của Nhân dân làm thước đo cao nhất.',
    content:
      'Thực hiện Chương trình hành động số 44-CTrHĐ/TU của Thành ủy và Chỉ thị 07-CT/TW của Bộ Chính trị, Thành phố Hồ Chí Minh xác định xây dựng Không gian Văn hóa Hồ Chí Minh toàn diện trên 4 trụ cột: 1) Văn hóa vật thể: Bảo tồn, tôn tạo và phát huy giá trị hệ thống di tích lịch sử Bến Nhà Rồng, Bảo tàng Hồ Chí Minh, các nhà lưu niệm, tủ sách Bác Hồ tại cơ sở; 2) Văn hóa phi vật thể: Lan tỏa nếp sống nghĩa tình, chuẩn mực ứng xử liêm chính, tôn trọng dân, văn hóa công vụ tận tụy của người cán bộ, đảng viên; 3) Môi trường số: Số hóa tư liệu, xây dựng thư viện điện tử, bảo tàng 3D thực tế ảo, ứng dụng mã QR tra cứu văn kiện; 4) Hành động thực tiễn: Tập trung cải cách hành chính, chuyển đổi số, giải quyết dứt điểm các kiến nghị bức xúc của nhân dân, chống tham nhũng, lãng phí, tiêu cực.',
    source: 'Cổng TTĐT TP.HCM (hochiminhcity.gov.vn)',
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
    views: 890,
    sourceOrigin: 'CT07_TPHCM',
    externalUrl: 'https://hochiminhcity.gov.vn/landing-khong-gian-van-hoa-ho-chi-minh',
  },
  {
    id: 'news_ct07_03',
    category: 'Dân vận khéo',
    date: '20/09/2026',
    title: 'Văn hóa công vụ và đạo đức lãnh đạo theo gương Bác: Lấy sự hài lòng của người dân làm thước đo',
    snippet: 'Các cơ quan hành chính nhà nước quán triệt phương châm "Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm", nâng cao hiệu quả phục vụ nhân dân tại bộ phận một cửa.',
    content:
      'Khắc ghi lời dạy của Chủ tịch Hồ Chí Minh: "Cán bộ là người đầy tớ của nhân dân, chứ không phải là quan cách mạng để đè đầu cưỡi cổ nhân dân", hệ thống chính quyền cơ sở tại TP.HCM đẩy mạnh cải cách thủ tục hành chính, chuyển đổi số dịch vụ công, xây dựng mô hình "Nụ cười công sở". Tinh thần dám nghĩ, dám làm, dám chịu trách nhiệm vì lợi ích chung được phát huy mạnh mẽ, kiên quyết khắc phục tình trạng né tránh, đùn đẩy trách nhiệm, sợ sai trong một bộ phận cán bộ.',
    source: 'Cổng TTĐT TP.HCM (hochiminhcity.gov.vn)',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    views: 760,
    sourceOrigin: 'CT07_TPHCM',
    externalUrl: 'https://hochiminhcity.gov.vn/landing-khong-gian-van-hoa-ho-chi-minh',
  },

  // Nguồn 2: Thư viện Khoa học Tổng hợp TP.HCM (thuvientphcm.gov.vn)
  {
    id: 'news_tv_01',
    category: 'Tủ sách & Ebook',
    date: '10/05/2026',
    title: 'Thư viện KHTH TP.HCM số hóa hơn 500 tựa sách Ebook và chuyên khảo nghiên cứu về Chủ tịch Hồ Chí Minh',
    snippet: 'Kho tri thức số khổng lồ phục vụ miễn phí độc giả, học sinh sinh viên, nhà nghiên cứu và cán bộ đảng viên tra cứu trực tuyến 24/7.',
    content:
      'Chuyên trang Không gian Văn hóa Hồ Chí Minh của Thư viện Khoa học Tổng hợp TP.HCM (khonggianvanhoahochiminh.thuvientphcm.gov.vn) đã hoàn thành số hóa hơn 500 đầu sách kinh điển, hồi ký, tài liệu nghiên cứu và 15 tập Hồ Chí Minh Toàn tập. Độc giả có thể đọc trực tuyến, tra cứu theo chủ đề và tải tài liệu nghiên cứu dễ dàng. Đây là kho tư liệu chuẩn xác Cấp A, được đối chiếu với Viện Hồ Chí Minh và các cơ quan lưu trữ quốc gia, phục vụ thiết thực cho việc học tập suốt đời của Nhân dân.',
    source: 'Thư viện Khoa học Tổng hợp TP.HCM (thuvientphcm.gov.vn)',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
    views: 1120,
    sourceOrigin: 'THU_VIEN_KHTH',
    externalUrl: 'https://khonggianvanhoahochiminh.thuvientphcm.gov.vn/',
  },
  {
    id: 'news_tv_02',
    category: 'Chuyện kể về Bác',
    date: '19/05/2026',
    title: 'Những mẩu chuyện cảm động về Bác Hồ: Bài học sâu sắc về Cần, Kiệm, Liêm, Chính và lòng nhân ái',
    snippet: 'Tuyển tập chuyện kể từ Thư viện TP.HCM: Đôi dép cao su mộc mạc, chiếc áo trấn thủ mùa đông, và tình yêu thương vô bờ bến dành cho đồng bào, chiến sĩ.',
    content:
      'Tủ sách "Chuyện kể về Bác" của Thư viện KHTH TP.HCM tập hợp hơn 100 câu chuyện đời thường giản dị nhưng chứa đựng triết lý nhân sinh cao đẹp. Từ câu chuyện Bác tự tay xới đất trồng rau, câu chuyện đôi dép cao su bôn ba khắp năm châu, đến câu chuyện chiếc đồng hồ và bài học về tinh thần kỷ luật, đoàn kết. Mỗi câu chuyện là một bài học đạo đức sinh động, nhẹ nhàng thấm sâu vào lòng người đọc, giúp cán bộ, đảng viên và thế hệ trẻ tự soi, tự sửa mình mỗi ngày.',
    source: 'Thư viện Khoa học Tổng hợp TP.HCM (thuvientphcm.gov.vn)',
    imageUrl: '/assets/hcm-space/anh-bac.png',
    views: 980,
    sourceOrigin: 'THU_VIEN_KHTH',
    externalUrl: 'https://khonggianvanhoahochiminh.thuvientphcm.gov.vn/',
  },

  // Nguồn 3: Tổ chức Tài chính vi mô CEP (cep.org.vn)
  {
    id: 'news_cep_01',
    category: 'Vì người lao động',
    date: '28/07/2026',
    title: 'Tổ chức CEP xây dựng Không gian Văn hóa Hồ Chí Minh: Học Bác lòng ta trong sáng hơn — Đồng hành cùng công nhân nghèo',
    snippet: 'Đưa tư tưởng Hồ Chí Minh về giai cấp công nhân và xóa đói giảm nghèo thành hành động cụ thể: hỗ trợ vốn vay vi mô, nâng cao đời sống công nhân lao động.',
    content:
      'Hưởng ứng chủ trương của Thành ủy TP.HCM và Liên đoàn Lao động Thành phố, Tổ chức Tài chính vi mô CEP (khonggianvanhoahochiminh.cep.org.vn) đã xây dựng Không gian Văn hóa Hồ Chí Minh gắn với sứ mệnh phụng sự người lao động. Suốt hơn 30 năm qua, CEP học Bác ở tinh thần "yêu thương con người, hết lòng vì người nghèo", trợ vốn cho hàng triệu lượt công nhân nghèo phát triển kinh tế gia đình, phòng chống "tín dụng đen". Cán bộ CEP rèn luyện đạo đức liêm chính, tận tâm phục vụ người lao động với phương châm: "Đến tận ngõ, gõ tận nhà, đồng hành cùng người khó khăn".',
    source: 'Tổ chức Tài chính vi mô CEP — LĐLĐ TP.HCM (cep.org.vn)',
    imageUrl: '/assets/hcm-space/banner-hoctap.png',
    views: 830,
    sourceOrigin: 'CONG_NHAN_CEP',
    externalUrl: 'https://khonggianvanhoahochiminh.cep.org.vn/',
  },
  {
    id: 'news_cep_02',
    category: 'Mô hình cơ sở',
    date: '15/09/2026',
    title: 'Tủ sách Bác Hồ tại khu nhà trọ công nhân & doanh nghiệp: Lan tỏa văn hóa đọc đến người lao động trực tiếp',
    snippet: 'Mô hình phối hợp giữa Công đoàn và CEP mang tri thức, sách báo và lời dạy của Bác đến tận nơi sinh sống, làm việc của anh chị em công nhân.',
    content:
      'Mô hình "Tủ sách Bác Hồ tại khu nhà trọ công nhân" do các cấp Công đoàn và CEP triển khai đã tạo điểm sáng văn hóa tại các khu chế xuất, khu công nghiệp. Không chỉ trang bị sách giấy, tủ sách còn tích hợp mã QR Không gian Văn hóa Hồ Chí Minh số để công nhân quét đọc trên điện thoại thông minh sau giờ tan ca. Đây là món ăn tinh thần quý giá, bồi dưỡng bản lĩnh chính trị và tác phong công nghiệp cho người lao động thành phố.',
    source: 'Tổ chức Tài chính vi mô CEP & Công đoàn TP.HCM',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
    views: 720,
    sourceOrigin: 'CONG_NHAN_CEP',
    externalUrl: 'https://khonggianvanhoahochiminh.cep.org.vn/',
  },

  // Nguồn 4: Đoàn Cơ quan UBND TP.HCM (sites.google.com/view/khonggianvanhoahcmdoanubndhcm)
  {
    id: 'news_ubnd_01',
    category: 'Tuổi trẻ theo gương Bác',
    date: '26/03/2026',
    title: 'Tuổi trẻ Cơ quan UBND TP.HCM: Xây dựng văn hóa công vụ "Nụ cười công sở - Tận tụy phục vụ Nhân dân"',
    snippet: 'Đoàn viên thanh niên khối cơ quan hành chính xung kích đi đầu trong cải cách thủ tục hành chính, chuyển đổi số và thực hành chuẩn mực đạo đức cách mạng.',
    content:
      'Chuyên trang Không gian Văn hóa Hồ Chí Minh Đoàn Cơ quan UBND TP.HCM (sites.google.com/view/khonggianvanhoahcmdoanubndhcm) phản ánh sinh động các phong trào hành động cách mạng của tuổi trẻ cơ quan nhà nước. Đoàn viên, thanh niên công chức cam kết thực hiện nghiêm túc Quy định 144-QĐ/TW và Chỉ thị 07-CT/TW: luôn giữ thái độ niềm nở, hướng dẫn nhân dân tận tình, không phiền hà sách nhiễu. Phong trào "Nụ cười công sở" và "Ngày thứ Bảy tình nguyện giải quyết thủ tục hành chính cho dân" đã tạo chuyển biến rõ nét trong văn hóa công vụ.',
    source: 'Đoàn Thanh niên Cơ quan UBND TP.HCM',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    views: 890,
    sourceOrigin: 'DOAN_UBND',
    externalUrl: 'https://sites.google.com/view/khonggianvanhoahcmdoanubndhcm/trang-ch%E1%BB%A7',
  },
  {
    id: 'news_ubnd_02',
    category: 'Công trình thanh niên',
    date: '19/08/2026',
    title: 'Công trình thanh niên số: Bản đồ số hóa di tích lịch sử và Đội hình hỗ trợ dịch vụ công trực tuyến',
    snippet: 'Thanh niên Thành phố mang tên Bác tiên phong ứng dụng công nghệ số, hỗ trợ người lớn tuổi và nhân dân tiếp cận chính quyền điện tử.',
    content:
      'Đoàn Cơ quan UBND TP.HCM phối hợp cùng các cơ sở đoàn triển khai công trình "Bản đồ số di tích và địa chỉ đỏ Không gian Văn hóa Hồ Chí Minh". Đội hình thanh niên số thường trực tại các bộ phận một cửa để hướng dẫn người dân nộp hồ sơ trực tuyến, thanh toán không dùng tiền mặt và tra cứu kết quả qua VNeID. Đây là minh chứng cụ thể cho việc học tập phong cách làm việc vì dân, gần dân của Chủ tịch Hồ Chí Minh.',
    source: 'Đoàn Thanh niên Cơ quan UBND TP.HCM',
    imageUrl: '/assets/hcm-space/ueh-3d.jpg',
    views: 810,
    sourceOrigin: 'DOAN_UBND',
    externalUrl: 'https://sites.google.com/view/khonggianvanhoahcmdoanubndhcm/trang-ch%E1%BB%A7',
  },

  // Bài viết tin tức hoạt động địa phương Phường Thủ Dầu Một
  {
    id: 'news_tdm_local_01',
    category: 'Hoạt động Thủ Dầu Một',
    date: '03/02/2026',
    title: 'Phường Thủ Dầu Một kỷ niệm 96 năm Ngày thành lập Đảng, triển khai đợt sinh hoạt chuyên đề toàn phường',
    snippet: 'Đảng ủy Phường tổ chức các hoạt động tuyên truyền, sinh hoạt chi bộ và giao lưu nhân chứng lịch sử nhân dịp kỷ niệm Ngày thành lập Đảng Cộng sản Việt Nam.',
    content:
      'Nhân dịp kỷ niệm 96 năm Ngày thành lập Đảng Cộng sản Việt Nam (03/02/1930), Đảng ủy Phường Thủ Dầu Một, TP. Hồ Chí Minh tổ chức loạt hoạt động tuyên truyền, giáo dục truyền thống cách mạng trên toàn địa bàn. Các chi bộ tổ chức sinh hoạt chuyên đề "Học tập gương các đồng chí lãnh đạo tiền bối của Đảng bộ địa phương", trưng bày ảnh, tư liệu lịch sử tại Nhà Truyền thống phường. Ban Tuyên giáo phường phát động các cơ quan, đơn vị, khu phố viết bài cảm tưởng, thi tìm hiểu lịch sử Đảng bộ qua các thời kỳ, tạo không khí long trọng, thiết thực trong toàn phường.',
    source: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
    views: 186,
    sourceOrigin: 'LOCAL',
  },
  {
    id: 'news_tdm_local_02',
    category: 'Hoạt động Thủ Dầu Một',
    date: '19/05/2025',
    title: 'Phường Thủ Dầu Một long trọng kỷ niệm 135 năm sinh nhật Chủ tịch Hồ Chí Minh',
    snippet: 'Lễ dâng hương, báo cáo chính trị và các hoạt động văn hóa – nghệ thuật chào mừng Ngày sinh của Bác tại các khu phố, trường học.',
    content:
      'Nhân dịp kỷ niệm 135 năm Ngày sinh Chủ tịch Hồ Chí Minh (19/5/1890 – 19/5/2025), phường Thủ Dầu Một tổ chức lễ dâng hương, báo cáo chính trị tại Nhà Truyền thống phường và các khu phố trọng điểm. Các chi bộ tổ chức sinh hoạt chuyên đề ôn lại Di chúc và lời dạy của Bác về xây dựng Đảng, chăm lo đời sống Nhân dân. Ban Tuyên giáo phối hợp các trường học, đoàn thể triển khai thi tìm hiểu, vẽ tranh, viết thư cảm ơn Bác với chủ đề "Dâng tuổi xuân". Mọi hoạt động hướng đến lan tỏa tinh thần "Học tập và làm theo Bác" trong đời sống hằng ngày.',
    source: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
    views: 224,
    sourceOrigin: 'LOCAL',
  },
  {
    id: 'news_tdm_local_03',
    category: 'Nghị quyết & Chỉ thị',
    date: '14/07/2026',
    title: 'Phường Thủ Dầu Một tổ chức hội nghị quán triệt Chỉ thị 07-CT/TW về học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh',
    snippet: 'Hội nghị quán triệt đến 100% chi bộ, cán bộ, công chức và các đoàn thể, cụ thể hóa phương châm "6 Rõ" và bộ tiêu chí Không gian Văn hóa Hồ Chí Minh.',
    content:
      'Ngày 14/7/2026, Đảng ủy Phường Thủ Dầu Một tổ chức hội nghị quán triệt Chỉ thị số 07-CT/TW của Bộ Chính trị về đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới. Tại hội nghị, lãnh đạo phường nhấn mạnh chuyển mạnh từ "học tập" sang "thực hành thường xuyên, thực chất", lồng ghép 5 chuẩn mực đạo đức cách mạng theo Quy định 144-QĐ/TW vào sinh hoạt chi bộ và đánh giá cán bộ. Các chi bộ được yêu cầu cập nhật phần việc cụ thể theo nguyên tắc "6 Rõ" trên hệ thống Không gian Văn hóa Hồ Chí Minh số của phường.',
    source: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/banner-hoctap.png',
    views: 198,
    sourceOrigin: 'LOCAL',
  },
  {
    id: 'news_tdm_local_04',
    category: 'Hoạt động Thủ Dầu Một',
    date: '24/11/2025',
    title: 'Phường Thủ Dầu Một phát động Ngày Văn hóa Việt Nam 24/11: Tôn vinh di sản và giá trị con người',
    snippet: 'Các khu phố tổ chức lễ viếng, báo cáo chính trị, trưng bày sản phẩm văn hóa – nghệ thuật và chương trình nghệ thuật chào mừng Ngày Văn hóa Việt Nam.',
    content:
      'Nhân Ngày Văn hóa Việt Nam 24/11/2025, phường Thủ Dầu Một phát động chuỗi hoạt động văn hóa – thể thao – nghệ thuật trên toàn địa bàn. Các khu phố tổ chức lễ dâng hương tại Nhà Truyền thống và các điểm văn hóa tâm linh, đồng thời trưng bày sản phẩm thủ công, ẩm thực truyền thống, tác phẩm nghệ thuật của Nhân dân. Ban Tuyên giáo phối hợp các trường học tổ chức hội thi văn nghệ, thi kể chuyện gương người tốt, việc tốt. Hoạt động góp phần khẳng định vai trò của văn hóa trong phát triển bền vững, gắn với xây dựng Không gian Văn hóa Hồ Chí Minh tại cơ sở.',
    source: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    views: 167,
    sourceOrigin: 'LOCAL',
  },
  {
    id: 'news_tdm_local_05',
    category: 'Hoạt động Thủ Dầu Một',
    date: '20/11/2025',
    title: 'Phường Thủ Dầu Một tri ân thầy cô nhân Ngày Nhà giáo Việt Nam 20/11',
    snippet: 'Lễ báo cáo chính trị, trao tặng hoa, quà và vinh danh các thầy cô có thành tích xuất sắc trong phong trào học tập, thực hành theo Bác.',
    content:
      'Nhân Ngày Nhà giáo Việt Nam 20/11/2025, phường Thủ Dầu Một tổ chức lễ báo cáo chính trị tại Nhà Truyền thống phường, tri ân đội ngũ nhà giáo các cấp trên địa bàn. Ban Tuyên giáo phối hợp các trường học tuyên dương các thầy cô có thành tích xuất sắc trong phong trào học tập, thực hành tư tưởng Hồ Chí Minh, các mô hình "Lớp học Bác Hồ", "Trường xanh – sạch – đẹp". Các khu phố cũng phát động phong trào thi đua "60 phút vì cộng đồng" nhân dịp ngày Nhà giáo, khuyến khích phụ huynh và Nhân dân cùng tham gia chăm sóc, hỗ trợ công tác giáo dục địa phương.',
    source: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/nha-rong.jpg',
    views: 152,
    sourceOrigin: 'LOCAL',
  },
  {
    id: 'news_tdm_local_06',
    category: 'Hoạt động Thủ Dầu Một',
    date: '22/12/2025',
    title: 'Phường Thủ Dầu Một kỷ niệm Ngày thành lập Quân đội Nhân dân Việt Nam 22/12',
    snippet: 'Lễ báo cáo chính trị, giao lưu với cựu chiến binh và các hoạt động tri ân thương bệnh binh, gia đình liệt sĩ trên địa bàn phường.',
    content:
      'Nhân Ngày thành lập Quân đội Nhân dân Việt Nam 22/12/1944, phường Thủ Dầu Một tổ chức lễ báo cáo chính trị và các hoạt động tri ân tại Nhà Truyền thống phường. Đại diện Hội Cựu chiến binh phường, các cơ quan đoàn thể giao lưu, chia sẻ về truyền thống anh hùng của Quân đội Nhân dân và tinh thần "Bác Hồ là người lính vĩ đại nhất". Phường phát động phong trào "Đền ơn đáp nghĩa" với các hoạt động chăm sóc, tặng quà gia đình chính sách, thương binh, liệt sĩ; đồng thời tuyên truyền về bài học xây dựng lực lượng vũ trang nhân dân trong thời kỳ mới theo lời Bác dạy.',
    source: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/ben-nha-rong-06.jpg',
    views: 141,
    sourceOrigin: 'LOCAL',
  },
  {
    id: 'news_tdm_local_07',
    category: 'Hoạt động Thủ Dầu Một',
    date: '02/09/2025',
    title: 'Phường Thủ Dầu Một long trọng kỷ niệm Quốc khánh 2/9 và Ngày Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam',
    snippet: 'Lễ chào cờ, diễu hành văn nghệ và các hoạt động văn hóa chào mừng tại các khu phố, trường học nhân dịp Quốc khánh.',
    content:
      'Nhân kỷ niệm 80 năm Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam (02/9/1945 – 02/9/2025), phường Thủ Dầu Một tổ chức lễ chào cờ, diễu hành văn nghệ và các hoạt động văn hóa chào mừng trên toàn địa bàn. Các chi bộ, khu phố phát động phong trào "Cùng hát Quốc ca", trưng bày ảnh tư liệu về Bác đọc Tuyên ngôn Độc lập. Ban Tuyên giáo phối hợp các trường học tổ chức hội thi văn nghệ, triển lãm sản phẩm học tập về truyền thống dân tộc. Hoạt động góp phần giáo dục thế hệ trẻ về giá trị độc lập, tự do và khát vọng phát triển đất nước.',
    source: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
    views: 268,
    sourceOrigin: 'LOCAL',
  },
  {
    id: 'news_tdm_local_08',
    category: 'Hoạt động Thủ Dầu Một',
    date: '15/01/2026',
    title: 'Phường Thủ Dầu Một phát động Tết trồng cây: Hưởng ứng "Tết trồng cây" và xây dựng môi trường xanh',
    snippet: 'Các khu phố, cơ quan, trường học đồng loạt trồng cây xanh, chỉnh trang công viên và tuyên truyền về ý nghĩa Tết trồng cây đầu năm.',
    content:
      'Nhân dịp đầu năm mới, phường Thủ Dầu Một phát động phong trào Tết trồng cây toàn dân, hưởng ứng lời kêu gọi của Chủ tịch Hồ Chí Minh về phong trào trồng cây "ăn Tết", "trồng cây" vì môi trường sống xanh, sạch, đẹp. Các khu phố, cơ quan, trường học phối hợp điều động Nhân dân trồng cây xanh tại các tuyến đường, công viên, khu dân cư; đồng thời tổ chức tuyên truyền về ý nghĩa của Tết trồng cây gắn với thực hành lối sống cần kiệm, tiết kiệm, yêu thiên nhiên. Hoạt động góp phần nâng cao ý thức bảo vệ môi trường, xây dựng phường xanh – sạch – đẹp.',
    source: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    views: 129,
    sourceOrigin: 'LOCAL',
  },
  {
    id: 'news_tdm_local_09',
    category: 'Hoạt động Thủ Dầu Một',
    date: '21/04/2025',
    title: 'Phường Thủ Dầu Một phát động Ngày đọc sách Việt Nam 21/4: Tủ sách Bác Hồ đến từng khu phố',
    snippet: 'Tổ chức các hoạt động đọc sách, trao tặng sách và giới thiệu Không gian Văn hóa Hồ Chí Minh số tại các tủ sách cộng đồng.',
    content:
      'Nhân Ngày đọc sách Việt Nam 21/4/2025, phường Thủ Dầu Một phát động phong trào đọc sách toàn dân với chủ đề "Đọc sách Bác Hồ – làm theo lời Bác". Các tủ sách cộng đồng tại các khu phố, trường học được bổ sung thêm sách về tư tưởng Hồ Chí Minh, lịch sử Đảng bộ địa phương và văn học – nghệ thuật cách mạng. Ban Tuyên giáo phối hợp các cơ quan, đoàn thể tổ chức tọa đàm, giao lưu sách, khuyến khích Nhân dân đọc sách hằng ngày; đồng thời giới thiệu mã QR Không gian Văn hóa Hồ Chí Minh số để độc giả tra cứu, nghe kể chuyện về Bác trên điện thoại.',
    source: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
    views: 174,
    sourceOrigin: 'LOCAL',
  },
  {
    id: 'news_tdm_local_10',
    category: 'Hoạt động Thủ Dầu Một',
    date: '20/03/2026',
    title: 'Phường Thủ Dầu Một triển khai sinh hoạt chi bộ định kỳ: Học tập và làm theo Bác trong công tác dân vận',
    snippet: 'Các chi bộ tổ chức sinh hoạt chuyên đề gắn với thực tiễn địa phương, đăng ký phần việc cụ thể theo nguyên tắc "6 Rõ" và "4 Xin – 4 Luôn".',
    content:
      'Trong tháng 3/2026, các chi bộ trực thuộc Đảng ủy Phường Thủ Dầu Một tổ chức sinh hoạt định kỳ với chủ đề "Vận dụng Phương pháp Hồ Chí Minh trong công tác dân vận và giải quyết kiến nghị khu phố". Mỗi chi bộ dành 60 phút sinh hoạt gọn nhẹ: đọc trích đoạn bài báo "Dân vận" của Bác, nghe mẩu chuyện ngắn trên Không gian Văn hóa Hồ Chí Minh số, thảo luận 1–2 vấn đề dân sinh thực tế tại khu phố và đăng ký phần việc theo Phiếu Thực hành "6 Rõ". Đây là hình thức sinh hoạt chi bộ thực chất, gắn với nhiệm vụ chính trị địa phương, được Ban Tuyên giáo phường đánh giá cao.',
    source: 'Ban Xây dựng Đảng Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    views: 118,
    sourceOrigin: 'LOCAL',
  },
  {
    id: 'news_tdm_local_11',
    category: 'Hoạt động Thủ Dầu Một',
    date: '15/09/2025',
    title: 'Phường Thủ Dầu Một phát động phong trào thi đua "60 phút vì cộng đồng": Học tập tinh thần Bác trong hành động',
    snippet: 'Các khu phố, cơ quan, trường học tổ chức các hoạt động tình nguyện hàng tuần: chỉnh trang hẻm, trồng cây, hỗ trợ an sinh và tuyên truyền văn hóa.',
    content:
      'Phường Thủ Dầu Một phát động phong trào thi đua "60 phút vì cộng đồng" với tinh thần "Học tập Bác – làm theo Bác" trong hành động cụ thể. Mỗi sáng thứ Bảy, cán bộ, đảng viên và Nhân dân các khu phố cùng tham gia chỉnh trang tuyến hẻm Sáng – Xanh – Sạch – Đẹp, trồng cây, dọn rác, gắn bảng trích lời Bác dạy về môi trường và văn minh đô thị. Các cơ quan, trường học cũng tổ chức các hoạt động tình nguyện riêng: khám sức khỏe miễn phí, phát quà cho người cao tuổi, hỗ trợ học sinh khó khăn. Phong trào góp phần hiện thực hóa tinh thần "việc gì lợi cho dân, ta phải hết sức làm".',
    source: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
    views: 203,
    sourceOrigin: 'LOCAL',
  },
  {
    id: 'news_tdm_local_12',
    category: 'Hoạt động Thủ Dầu Một',
    date: '05/12/2025',
    title: 'Phường Thủ Dầu Một nâng cấp Không gian Văn hóa Hồ Chí Minh số: Kết nối 3D và thuyết minh giọng nói',
    snippet: 'Ra mắt phiên bản nâng cấp của mô hình Không gian Văn hóa Hồ Chí Minh trực tuyến với bản đồ di sản Đất Thủ, thuyết minh giọng nói và trải nghiệm 3D.',
    content:
      'Phường Thủ Dầu Một chính thức ra mắt phiên bản nâng cấp của Không gian Văn hóa Hồ Chí Minh số trên cổng thông tin điện tử của phường. Phiên bản mới tích hợp bản đồ số các địa chỉ đỏ, di tích lịch sử của Đất Thủ; mô hình 3D Nhà Truyền thống phường; thuyết minh giọng nói tiếng Việt về cuộc đời Bác và lịch sử Đảng bộ địa phương; cùng kho tư liệu số gồm ảnh, phim tài liệu, bản ghi âm. Mọi chi bộ, khu phố, trường học được khuyến khích sử dụng mã QR để Nhân dân tra cứu, nghe kể chuyện về Bác ngay trên điện thoại. Đây là bước đi cụ thể trong việc hiện thực hóa Chỉ thị 07-CT/TW tại cơ sở.',
    source: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    imageUrl: '/assets/hcm-space/card-khong-gian-3d.jpg',
    views: 231,
    sourceOrigin: 'LOCAL',
  },
];

// Tuyển tập Chuyện kể về Bác Hồ (Nguồn Thư viện KHTH TP.HCM)
export const HCM_STORIES_5: HcmStoryItem[] = [
  {
    id: 'story_01',
    title: 'Đôi dép cao su mộc mạc',
    topic: 'Cần kiệm, liêm chính',
    period: '1947 – 1969',
    summary: 'Đôi dép làm từ lốp ô tô quân sự theo Bác suốt chặng đường kháng chiến và ngoại giao quốc tế.',
    fullStory:
      'Đôi dép của Bác được "ra đời" vào năm 1947, chế tạo từ một chiếc lốp ô tô quân sự của thực dân Pháp bị bộ đội ta phục kích thu được tại Việt Bắc. Đôi dép cắt không dày lắm, quai trước to bản, quai sau nhỏ vừa chân Bác.\n\nTrong suốt những năm kháng chiến chống Pháp rồi chống Mỹ, đôi dép ấy đã cùng Bác lội suối trèo đèo, đi thăm các chiến dịch, thăm các công trường, nông trường. Khi sang thăm Liên Xô hay Ấn Độ, các vị nguyên thủ nước bạn và phóng viên quốc tế đều hết sức kính phục trước phong thái ung dung và đôi dép giản dị của một vị Chủ tịch nước.\n\nNhiều lần các đồng chí phục vụ thấy dép mòn vẹt xin thay đôi mới, Bác đều cười bảo: "Dép vẫn còn đi tốt, các chú chỉ cần đóng thêm quai vào là được. Khi nào không sửa được nữa hãy hay". Đôi dép cao su đã trở thành biểu tượng bất tử cho đức tính giản dị, cần kiệm, thanh bạch suốt đời của Người.',
    moralLesson: 'Bài học về lối sống giản dị, tiết kiệm, chống thói xa hoa lãng phí; gắn bó mật thiết và đồng cảm với đời sống gian khó của Nhân dân.',
    source: 'Thư viện Khoa học Tổng hợp TP.HCM (khonggianvanhoahochiminh.thuvientphcm.gov.vn)',
  },
  {
    id: 'story_02',
    title: 'Chiếc áo trấn thủ mùa đông',
    topic: 'Tình thương yêu đồng bào, chiến sĩ',
    period: 'Mùa đông năm 1946',
    summary: 'Món quà ấm áp của các chiến sĩ và quyết định đầy xúc động của Bác Hồ nơi chiến khu.',
    fullStory:
      'Mùa đông năm 1946 tại chiến khu Việt Bắc, gió bấc thổi từng cơn lạnh buốt. Đồng bào và các chiến sĩ đã gom góp từng chút len bông may tặng Bác một chiếc áo trấn thủ thật ấm để giữ gìn sức khỏe cho vị lãnh tụ.\n\nNhận được chiếc áo, Bác nâng niu trên tay, mắt rưng rưng xúc động. Nhưng rồi Bác gọi đồng chí cần vụ lại và bảo: "Mùa đông này rét lắm. Các chiến sĩ ngoài mặt trận đang ngày đêm canh gác trên chiến hào, quần áo còn phong phanh, chịu nhiều sương gió hơn Bác. Chú hãy đem chiếc áo ấm này gửi tặng cho chiến sĩ nào có thành tích xuất sắc nhất trên chiến hào ngoài mặt trận".\n\nCử chỉ cao đẹp của Bác đã thắp lên ngọn lửa ấm áp và niềm tin son sắt trong lòng hàng vạn chiến sĩ, tiếp thêm sức mạnh cho quân dân ta vượt qua muôn vàn gian khổ để làm nên những chiến thắng lịch sử.',
    moralLesson: 'Bài học sâu sắc về tinh thần nêu gương của người cán bộ lãnh đạo: Luôn lo trước thiên hạ, vui sau thiên hạ; đặt sinh mạng và lợi ích của nhân dân, chiến sĩ lên trên bản thân.',
    source: 'Thư viện Khoa học Tổng hợp TP.HCM & Bảo tàng Lịch sử Quân sự',
  },
  {
    id: 'story_03',
    title: 'Bát chè xẻ đôi',
    topic: 'Tình nghĩa đồng chí, sẻ chia gian khó',
    period: 'Thời kỳ kháng chiến chống Pháp',
    summary: 'Sự quan tâm ân cần, bình đẳng và sẻ ngọt chia bùi của Bác với người phục vụ.',
    fullStory:
      'Trong thời kỳ kháng chiến ở chiến khu Việt Bắc, đời sống vô cùng khó khăn, thuốc men và thực phẩm đều thiếu thốn. Một lần Bác bị ốm sốt rét kéo dài, sức khỏe giảm sút nghiêm trọng. Cơ quan hậu cần hết sức lo lắng và tìm mọi cách bồi dưỡng cho Bác. Một đồng chí cần vụ nấu được một bát chè hạt sen nhỏ mang lên mời Bác ăn cho lại sức.\n\nBác nhìn bát chè rồi nhìn đồng chí cần vụ gầy gò, đôi mắt trũng sâu vì thức khuya chăm sóc Bác. Bác lấy chiếc thìa nhẹ nhàng xẻ đôi bát chè làm hai phần bằng nhau rồi nói: "Bác một nửa, chú một nửa. Kháng chiến gian khổ, có gì ngọt bùi anh em ta cùng chia sẻ". Đồng chí cần vụ rưng rưng nước mắt, cố từ chối nhưng Bác dứt khoát bảo: "Chú không ăn thì Bác cũng không ăn".\n\nBát chè xẻ đôi không chỉ là món ăn mà là sự kết tinh của tình đồng chí, sự gắn bó máu thịt giữa lãnh tụ và nhân dân, giữa người đứng đầu với cấp dưới.',
    moralLesson: 'Bài học về phong cách lãnh đạo dân chủ, bình đẳng, không đặc quyền đặc lợi; luôn biết yêu thương, chia ngọt sẻ bùi cùng cộng sự và nhân dân.',
    source: 'Thư viện Khoa học Tổng hợp TP.HCM (khonggianvanhoahochiminh.thuvientphcm.gov.vn)',
  },
  {
    id: 'story_04',
    title: 'Chiếc đồng hồ và bài học đoàn kết, tổ chức',
    topic: 'Ý thức tổ chức, kỷ luật & đại đoàn kết',
    period: 'Năm 1954 tại Đại Từ, Thái Nguyên',
    summary: 'Hình tượng chiếc đồng hồ quả quýt giáo dục cán bộ về sự phân công nhiệm vụ trong bộ máy cách mạng.',
    fullStory:
      'Mùa thu năm 1954, các cán bộ đang dự lớp chỉnh huấn tại Đại Từ (Thái Nguyên) chuẩn bị tiếp quản Thủ đô Hà Nội. Trong tư tưởng một số đồng chí có sự so bì: ai cũng muốn về Thủ đô công tác, không ai muốn ở lại miền núi hay đi nhận nhiệm vụ ở những vùng xa xôi khó khăn.\n\nBiết được tâm tư đó, Bác Hồ đến thăm lớp học. Trên tay Bác cầm một chiếc đồng hồ quả quýt. Bác giơ chiếc đồng hồ lên và hỏi:\n- Các chú có thấy trên mặt chiếc đồng hồ này có kim giờ, kim phút, kim giây không?\n- Thưa Bác, có ạ!\n- Các chú có thấy bộ máy bên trong có những bánh xe, chiếc ốc vít không?\n- Thưa Bác, có ạ!\n\nBác mỉm cười rồi hỏi tiếp: "Thế trong chiếc đồng hồ này, bộ phận nào là quan trọng nhất?". Mọi người đang suy nghĩ thì Bác giảng giải: "Trong chiếc đồng hồ, mỗi một bộ phận đều có nhiệm vụ riêng. Kim giờ quay chậm, kim giây chạy nhanh, nhưng các bánh xe và ốc vít bên trong dù không ai nhìn thấy cũng phải chạy đều đặn. Nếu chiếc ốc vít bảo tôi không ở bên trong nữa, tôi muốn ra ngoài làm kim giờ, thì chiếc đồng hồ có chạy được không?".\n\nCả hội trường lặng đi vì thấm thía lời Bác dạy. Bác kết luận: "Công việc cách mạng cũng vậy, tổ chức phân công nhiệm vụ gì thì làm tròn nhiệm vụ ấy. Mỗi người một việc, đều vì mục tiêu chung phụng sự Tổ quốc, phục vụ Nhân dân. Đừng so bì kèn cựa vị trí sang hèn".',
    moralLesson: 'Bài học về tính kỷ luật, phục tùng sự phân công của tổ chức; tinh thần đoàn kết, không kèn cựa địa vị, đặt lợi ích chung lên trên cái tôi cá nhân.',
    source: 'Thư viện Khoa học Tổng hợp TP.HCM & Ban Tuyên giáo Trung ương',
  },
  {
    id: 'story_05',
    title: 'Hai bàn tay cứu nước',
    topic: 'Ý chí độc lập, tự lực cánh sinh',
    period: 'Tháng 6 năm 1911 tại Sài Gòn',
    summary: 'Lời khẳng định đanh thép của chàng thanh niên Nguyễn Tất Thành trước khi rời bến cảng Nhà Rồng.',
    fullStory:
      'Năm 1911 tại Sài Gòn, chàng thanh niên Nguyễn Tất Thành (khi đó lấy tên là Văn Ba) nung nấu ý chí ra nước ngoài xem các nước phương Tây họ làm như thế nào để trở về giúp đồng bào thoát khỏi ách nô lệ.\n\nMột hôm, anh Ba rủ một người bạn thân cùng đi. Người bạn lo lắng hỏi: "Lấy tiền đâu mà đi? Sang bên ấy sống bằng cách nào?".\n\nAnh Ba không ngần ngại, giơ hai bàn tay rắn rỏi của mình lên trước mặt bạn và quả quyết nói:\n- "Tiền đây chứ đâu! Chúng ta sẽ làm việc. Chúng ta sẽ làm bất cứ việc gì để sống và để đi!".\n\nNgười bạn vì e ngại gian khổ đã không đi cùng. Nhưng với hai bàn tay lao động và trái tim rực cháy lòng yêu nước nồng nàn, ngày 05/6/1911, anh Ba đã bước lên con tàu Đô đốc Latouche-Tréville rời bến cảng Nhà Rồng, mở đầu cuộc hành trình 30 năm bôn ba qua 3 đại dương, 4 châu lục, tìm ra con đường cứu nước đúng đắn cho dân tộc Việt Nam.',
    moralLesson: 'Bài học bất hủ về ý chí kiên định, tinh thần tự lực cánh sinh, không ngại khó khăn gian khổ, dám nghĩ dám làm vì lý tưởng độc lập cho Tổ quốc, tự do cho đồng bào.',
    source: 'Bảo tàng Hồ Chí Minh — Chi nhánh Bến Nhà Rồng & Viện Hồ Chí Minh',
  },
  {
    id: 'story_06',
    title: 'Chỉ sợ lòng dân không yên',
    topic: 'Tôn trọng Nhân dân, phụng sự Tổ quốc (Quy định 144-QĐ/TW)',
    period: 'Sau Cách mạng Tháng Tám năm 1945',
    summary: 'Nỗi trăn trở lớn nhất của Bác Hồ: sợ cán bộ làm sai, lạm quyền làm mất niềm tin của Nhân dân.',
    fullStory:
      'Sau Cách mạng Tháng Tám năm 1945 thành công, chính quyền non trẻ đứng trước muôn vàn thử thách thù trong giặc ngoài, ngàn cân treo sợi tóc. Một lần, một đồng chí cán bộ cấp cao hỏi Bác: "Thưa Bác, trước muôn vàn khó khăn này, Bác có điều gì lo sợ nhất không?".\n\nBác trầm ngâm một lát rồi ân cần trả lời: "Bác vẫn còn một điều sợ. Đó là sợ các chú làm bậy, ảnh hưởng đến uy tín của Chính phủ, dẫn đến mất lòng tin của Nhân dân".\n\nNgười luôn căn dặn: "Dân như nước, chở thuyền là dân mà lật thuyền cũng là dân. Muốn cho dân yêu, muốn được lòng dân, việc gì có lợi cho dân phải hết sức làm, việc gì có hại cho dân phải hết sức tránh. Phải đặt quyền lợi của dân lên trên hết thảy, phải có một tinh thần chí công vô tư". Người cũng chỉ rõ 6 lầm lỗi cán bộ cần kiên quyết tránh: Trái phép, cậy thế, hủ hóa, tư túng, chia rẽ, kiêu ngạo.',
    moralLesson: 'Bài học cảnh tỉnh sâu sắc cho đội ngũ cán bộ, đảng viên về đạo đức công vụ: Luôn giữ gìn uy tín của Đảng, tận tụy phục vụ Nhân dân, không quan liêu hách dịch lạm quyền (gắn trực tiếp với Điều 2 Quy định 144-QĐ/TW).',
    source: 'Bảo tàng Hồ Chí Minh (baotanghochiminh.vn/chi-so-long-dan-khong-yen.htm)',
  },
  {
    id: 'story_07',
    title: 'Đôi guốc gỗ mộc và tấm lòng Cần - Kiệm',
    topic: 'Cần, kiệm, liêm, chính, chí công vô tư (Quy định 144-QĐ/TW)',
    period: '1958 – 1969 tại Khu Phủ Chủ tịch',
    summary: 'Hiện vật đôi guốc gỗ mộc vá quai đệm cao su và da bò phản ánh nếp sống thanh bạch trọn đời.',
    fullStory:
      'Tại Bảo tàng Hồ Chí Minh, một trong những hiện vật gây xúc động sâu sắc nhất cho khách tham quan là Đôi guốc gỗ mộc của Bác (kích thước 24,5 x 8 x 6,5 cm). Đôi guốc mộc đơn sơ ấy được đặt dưới chân cầu thang Nhà sàn gỗ từ năm 1958 để Bác đi lại sinh hoạt hằng ngày.\n\nNhìn kỹ đôi guốc, ai cũng rưng rưng: hai chiếc guốc có hai miếng đệm quai vá hoàn toàn khác nhau. Chiếc bên trái đệm một miếng cao su đen gắn 3 chiếc đinh sắt; chiếc bên phải đệm một miếng da bò gắn 4 chiếc đinh. Cả hai đầu đế guốc đều mòn vát theo từng bước chân của Người, các cây đinh đã rỉ sét theo năm tháng.\n\nKhi anh em phục vụ thấy guốc mòn xin đổi đôi mới, Bác đều từ chối và bảo: "Vẫn còn đi tốt, các chú chỉ cần đóng lại cái quai cho chắc là được". Đôi guốc mộc mạc ấy là minh chứng bằng xương bằng thịt cho lời dạy của Người: Trời có bốn mùa, đất có bốn phương, người có bốn đức: Cần, Kiệm, Liêm, Chính. Cần mà không Kiệm thì như gió vào nhà trống; Kiệm mà không Cần thì không tăng gia sản xuất được.',
    moralLesson: 'Tấm gương tuyệt đối về đức tính Cần, Kiệm, Liêm, Chính; thực hành tiết kiệm, trân quý từng giọt mồ hôi công sức của Nhân dân, chống lãng phí từ những việc nhỏ nhất hằng ngày (gắn với Điều 3 Quy định 144-QĐ/TW).',
    source: 'Bảo tàng Hồ Chí Minh (baotanghochiminh.vn/hien-vat-ke-chuyen-doi-guoc-go-moc-cua-chu-tich-ho-chi-minh.htm)',
  },
  {
    id: 'story_08',
    title: 'Túi cơm nắm và bình nước khi đi công tác cơ sở',
    topic: 'Tác phong sâu sát cơ sở, không đặc quyền đặc lợi',
    period: '1957 – 1965',
    summary: 'Chiếc túi bạt sờn rách đựng cơm nắm và bình nước theo Bác trong hàng trăm chuyến công tác gần dân.',
    fullStory:
      'Trong kho hiện vật của Bảo tàng Hồ Chí Minh, chiếc túi vải bạt màu xanh kích thước 28 x 40 x 15 cm có viền da bò đã sờn rách, mất một chân sắt ở đáy là một kỷ vật vô giá. Đó là chiếc túi chuyên dùng để đựng cơm nắm, muối vừng và chai nước đun sôi để nguội của Bác Hồ trong suốt những năm 1957 đến 1965.\n\nMỗi lần đi công tác các tỉnh hay về nông thôn thăm bà con nông dân, Bác đều chỉ đạo các đồng chí phục vụ chuẩn bị sẵn cơm nắm mang theo. Đến trưa, Bác cùng các đồng chí tháp tùng dừng xe dưới bóng mát rặng cây ven đường mở túi cơm ra ăn giản dị. Các đồng chí lãnh đạo địa phương tha thiết mời Bác về dùng cơm, Người ân cần từ chối và giải thích:\n- "Bác về thăm địa phương, đồng bào đón tiếp đã vất vả rồi. Nếu các chú lại bày vẽ tiệc tùng tiếp đón thì tốn kém tiền bạc của dân, làm mất thời gian làm việc của các chú. Cơm nắm Bác mang theo ăn vừa ngon, vừa chủ động thời gian".\n\nTác phong thanh liêm, giản dị ấy của vị Chủ tịch nước đã để lại bài học muôn đời về phong cách làm việc gần dân, sát cơ sở, chống thói quan cách phô trương.',
    moralLesson: 'Bài học sâu sắc về phòng chống bệnh phô trương, hình thức, không gây phiền hà sách nhiễu cho cơ sở và Nhân dân; nêu cao trách nhiệm gương mẫu của người đứng đầu.',
    source: 'Bảo tàng Hồ Chí Minh (baotanghochiminh.vn/hien-vat-ke-chuyen-tui-dung-com-va-nuoc-uong-cua-chu-tich-ho-chi-minh.htm)',
  },
  {
    id: 'story_09',
    title: 'Bức chân dung Bác Hồ vẽ bằng máu bên cửa ngõ Sài Gòn',
    topic: 'Lòng trung thành tuyệt đối với Bác và Tổ quốc',
    period: '28/4/1975 — Chiến dịch Hồ Chí Minh lịch sử',
    summary: 'Khoảnh khắc thiêng liêng của họa sĩ thương binh Lê Duy Ứng: vẽ chân dung Bác bằng chính máu từ đôi mắt.',
    fullStory:
      'Ngày 28 tháng 4 năm 1975, trong khí thế hừng hực của Chiến dịch Hồ Chí Minh lịch sử, mũi tiến công của Trung đoàn 27 thuộc Sư đoàn 304 đánh vào căn cứ Nước Trong (Long Thành, Đồng Nai) để mở đường tiến thẳng vào Sài Gòn.\n\nTrên tháp pháo xe tăng, người chiến sĩ - họa sĩ trẻ Lê Duy Ứng bị trúng đạn pháo của địch, hai mắt bị thương nặng, máu chảy đầm đìa, bóng tối ập xuống. Linh cảm mình có thể không qua khỏi, nghĩ đến Bác Hồ kính yêu và khát vọng giải phóng miền Nam, anh đã dùng đầu ngón tay chấm vào dòng máu nóng đang chảy từ đôi mắt của mình, mò mẫm vẽ bức chân dung Bác Hồ trên tấm vải dù trắng.\n\nBên dưới bức chân dung thiêng liêng, anh nắn nót viết dòng chữ bằng máu: "Ánh sáng niềm tin! Con nguyện dâng Người tuổi thanh xuân. 28-4-1975". Khi vẽ xong nét cuối cùng, người họa sĩ ngất đi giữa khói lửa chiến trường.\n\nBức huyết họa kỳ diệu ấy đã được các đồng đội trân trọng giữ gìn và hôm nay trở thành hiện vật lịch sử đặc biệt tại Bảo tàng Hồ Chí Minh, biểu tượng cho niềm tin sắt son vô bờ bến của thế hệ trẻ Việt Nam đối với Chủ tịch Hồ Chí Minh vĩ đại.',
    moralLesson: 'Tấm gương ngời sáng về lòng yêu nước nồng nàn, đức hy sinh và lòng trung thành vô hạn đối với Đảng, Tổ quốc và Bác Hồ muôn vàn kính yêu (gắn với Điều 1 Quy định 144-QĐ/TW).',
    source: 'Bảo tàng Hồ Chí Minh (baotanghochiminh.vn/hien-vat-ke-chuyen-chan-dung-chu-tich-ho-chi-minh-ve-bang-mau-cua-hoa-si-le-duy-ung.htm)',
  },
];

// Tuyển tập Ebook & Di sản số chọn lọc (Nguồn Thư viện KHTH TP.HCM)
export const HCM_EBOOKS_SELECT_8: HcmEbookItem[] = [
  {
    id: 'eb_01',
    title: 'Hồ Chí Minh Toàn tập (Trọn bộ 15 tập)',
    author: 'Chủ tịch Hồ Chí Minh (Viện Hồ Chí Minh biên soạn)',
    year: '2011',
    publisher: 'NXB Chính trị quốc gia Sự thật',
    category: 'Kinh điển',
    description: 'Bộ tổng tập đồ sộ nhất gồm toàn bộ các bài viết, bài nói, sắc lệnh, thư từ và tác phẩm của Người từ năm 1912 đến năm 1969.',
    readOnlineUrl: 'https://tulieuvankien.dangcongsan.vn',
    pages: 10500,
    source: 'Thư viện KHTH TP.HCM & NXB CTQG Sự thật',
  },
  {
    id: 'eb_02',
    title: 'Đường Kách mệnh (1927)',
    author: 'Nguyễn Ái Quốc',
    year: '1927',
    publisher: 'Bộ Tuyên truyền Hội Liên hiệp các dân tộc bị áp bức Á Đông',
    category: 'Kinh điển',
    description: 'Cuốn sách gối đầu giường của các thế hệ cách mạng Việt Nam, xác định tư cách người cách mạng và đường lối giải phóng dân tộc.',
    readOnlineUrl: 'https://khonggianvanhoahochiminh.thuvientphcm.gov.vn/',
    pages: 112,
    source: 'Bảo tàng Lịch sử Quốc gia & Thư viện TP.HCM',
  },
  {
    id: 'eb_03',
    title: 'Bản án chế độ thực dân Pháp (Le Procès de la colonisation française)',
    author: 'Nguyễn Ái Quốc',
    year: '1925',
    publisher: 'Thư quán Lao động Paris (Pháp)',
    category: 'Kinh điển',
    description: 'Tác phẩm chính luận đanh thép tố cáo tội ác của chủ nghĩa thực dân và kêu gọi sự đoàn kết của các dân tộc bị áp bức toàn thế giới.',
    readOnlineUrl: 'https://khonggianvanhoahochiminh.thuvientphcm.gov.vn/',
    pages: 180,
    source: 'Thư viện KHTH TP.HCM',
  },
  {
    id: 'eb_04',
    title: 'Nhật ký trong tù (Ngục trung nhật ký)',
    author: 'Hồ Chí Minh (Nam Trân dịch)',
    year: '1942–1943',
    publisher: 'NXB Văn học',
    category: 'Kinh điển',
    description: 'Tập thơ 133 bài bằng chữ Hán viết trong nhà lao Quảng Tây, thể hiện tinh thần lạc quan cách mạng và phong thái ung dung phi thường.',
    readOnlineUrl: '/Flipbook/Nhat%20Ky%20Trong%20Tu.pdf',
    pages: 168,
    source: 'Ấn phẩm số hóa Flipbook PDF & NXB Văn học',
  },
  {
    id: 'eb_05',
    title: 'Sửa đổi lối làm việc (1947)',
    author: 'X.Y.Z (Hồ Chí Minh)',
    year: '1947',
    publisher: 'NXB Sự thật',
    category: 'Nghiên cứu tư tưởng',
    description: 'Tác phẩm kinh điển về công tác xây dựng, chỉnh đốn Đảng, nêu rõ 5 đức tính người cách mạng và phương pháp chống bệnh quan liêu.',
    readOnlineUrl: 'https://khonggianvanhoahochiminh.thuvientphcm.gov.vn/',
    pages: 96,
    source: 'Thư viện KHTH TP.HCM',
  },
  {
    id: 'eb_06',
    title: 'Bác Hồ với giai cấp công nhân và tổ chức Công đoàn',
    author: 'Tổng Liên đoàn Lao động Việt Nam',
    year: '2023',
    publisher: 'NXB Lao động',
    category: 'Chuyên đề',
    description: 'Tuyển tập các bài nói, bài viết và lời dặn dò của Bác đối với phong trào công nhân và sứ mệnh của tổ chức Công đoàn.',
    readOnlineUrl: 'https://khonggianvanhoahochiminh.cep.org.vn/',
    pages: 320,
    source: 'Tổ chức Tài chính vi mô CEP & NXB Lao động',
  },
  {
    id: 'eb_07',
    title: 'Hồ Chí Minh — Biên niên tiểu sử (Trọn bộ 10 tập)',
    author: 'Viện Hồ Chí Minh và các lãnh tụ của Đảng',
    year: '2016',
    publisher: 'NXB Chính trị quốc gia Sự thật',
    category: 'Tiểu sử & Hồi ký',
    description: 'Công trình khoa học đồ sộ ghi chép từng ngày, từng tháng trong suốt 79 năm cuộc đời hoạt động cách mạng của Bác Hồ.',
    readOnlineUrl: 'https://khonggianvanhoahochiminh.thuvientphcm.gov.vn/',
    pages: 6800,
    source: 'Viện Hồ Chí Minh & Thư viện TP.HCM',
  },
  {
    id: 'eb_08',
    title: 'Học Bác mỗi ngày — 100 câu chuyện đời thường cảm động',
    author: 'Ban Tuyên giáo Thành ủy TP.HCM biên soạn',
    year: '2025',
    publisher: 'NXB Tổng hợp TP.HCM',
    category: 'Chuyện kể Bác Hồ',
    description: 'Tập hợp các mẩu chuyện giản dị, gần gũi về phong cách ứng xử, lối sống vì dân của Bác dùng trong sinh hoạt chi bộ, đoàn thể.',
    readOnlineUrl: 'https://hochiminhcity.gov.vn/trang-chu-khong-gian-van-hoa',
    pages: 240,
    source: 'Thành ủy TP.HCM & NXB Tổng hợp',
  },
  {
    id: 'eb_dx_01',
    title: 'Bác Hồ trong trái tim những người bạn quốc tế',
    author: 'Bùi Phúc Hải (Sưu tầm, tổ chức biên soạn)',
    year: '2020',
    publisher: 'NXB Chính trị quốc gia Sự thật',
    category: 'Sách xã phường',
    description: 'Tập hợp những hồi ức, đánh giá sâu sắc và lòng khâm phục của các nguyên thủ quốc gia, bạn bè quốc tế đối với Chủ tịch Hồ Chí Minh.',
    readOnlineUrl: 'https://thuviencoso.vn/ViewBook.aspx?eid=702',
    pages: 356,
    source: 'Đề án trang bị sách xã, phường, thị trấn (thuviencoso.vn)',
  },
  {
    id: 'eb_dx_02',
    title: 'Hồ Chí Minh về chống quan liêu, tham nhũng, tiêu cực',
    author: 'PGS.TS. Phạm Minh Tuấn (Chủ biên)',
    year: '2023',
    publisher: 'NXB Chính trị quốc gia Sự thật',
    category: 'Nghiên cứu tư tưởng',
    description: 'Hệ thống hóa quan điểm của Bác về bản chất, tác hại của "giặc nội xâm" quan liêu, tham nhũng và các giải pháp phòng chống đồng bộ.',
    readOnlineUrl: 'https://thuviencoso.vn/ViewBook.aspx?eid=676',
    pages: 284,
    source: 'Đề án trang bị sách cơ sở & NXB CTQG Sự thật',
  },
  {
    id: 'eb_dx_03',
    title: 'Tư tưởng Hồ Chí Minh về văn hóa',
    author: 'Hội đồng chỉ đạo xuất bản sách xã, phường, thị trấn',
    year: '2021',
    publisher: 'NXB Chính trị quốc gia Sự thật',
    category: 'Văn hóa & Đời sống',
    description: 'Khắc họa luận điểm cốt lõi "Văn hóa soi đường cho quốc dân đi", văn hóa nghệ thuật là một mặt trận, xây dựng đời sống văn hóa cơ sở.',
    readOnlineUrl: 'https://thuviencoso.vn/ViewBook.aspx?eid=664',
    pages: 312,
    source: 'Thư viện cơ sở xã phường (thuviencoso.vn)',
  },
  {
    id: 'eb_dx_04',
    title: 'Bác Hồ của chúng em',
    author: 'Hội đồng chỉ đạo xuất bản sách xã, phường, thị trấn',
    year: '2021',
    publisher: 'NXB Chính trị quốc gia Sự thật',
    category: 'Thiếu nhi & Giáo dục',
    description: 'Tài liệu giáo dục truyền thống với những mẩu chuyện mộc mạc, hình ảnh ấm áp về tình cảm bao la của Bác đối với thiếu niên, nhi đồng.',
    readOnlineUrl: 'https://thuviencoso.vn/ViewBook.aspx?eid=667',
    pages: 180,
    source: 'Thư viện cơ sở xã phường (thuviencoso.vn)',
  },
  {
    id: 'eb_dx_05',
    title: 'Kho sách điện tử NXB Chính trị quốc gia Sự thật',
    author: 'Nhiều tác giả — NXB CTQG Sự thật',
    year: '2024',
    publisher: 'NXB Chính trị quốc gia Sự thật',
    category: 'Nền tảng sách số',
    description: 'Hệ thống sách điện tử lý luận chính trị chính thống với hàng ngàn đầu sách về Chủ tịch Hồ Chí Minh, lịch sử Đảng và công tác xây dựng Đảng.',
    readOnlineUrl: 'https://stbook.vn/',
    pages: 15000,
    source: 'Hệ thống Stbook.vn',
  },
  {
    id: 'eb_dx_06',
    title: 'Những tấm gương bình dị mà cao quý',
    author: 'Ấn phẩm sách trực tuyến',
    year: '2022',
    publisher: 'NXB Tổng hợp TP.HCM',
    category: 'Gương sáng học Bác',
    description: 'Tập hợp các gương tập thể và cá nhân điển hình trong học tập, thực hành theo Bác bằng hình thức lật trang số trực quan, sinh động.',
    readOnlineUrl: 'https://sachweb.com/publish/nhungtamguongbinhdi_t5_id3430/nhungtamguongbinhdi_t5_id3430.aspx',
    pages: 260,
    source: 'Cổng sách số Sachweb.com',
  },
  {
    id: 'eb_dx_07',
    title: 'Búp Sen Xanh (Ấn phẩm Flipbook PDF)',
    author: 'Nhà văn Sơn Tùng',
    year: '1982 / 2021',
    publisher: 'NXB Kim Đồng',
    category: 'Tiểu thuyết lịch sử',
    description: 'Tiểu thuyết lịch sử kinh điển tái hiện trọn vẹn tuổi thơ êm đềm tại Làng Sen và tuổi thanh xuân dấn thân cứu nước của Bác. Bản PDF đầy đủ phục vụ bạn đọc.',
    readOnlineUrl: '/Flipbook/42.-Bup-Sen-xanh.pdf',
    pages: 364,
    source: 'Ấn phẩm số hóa Flipbook PDF & NXB Kim Đồng',
  },
  {
    id: 'eb_dx_08',
    title: 'Từ Làng Sen đến Bến Nhà Rồng (Ấn phẩm Flipbook PDF)',
    author: 'Trình Quang Phú',
    year: '2020',
    publisher: 'NXB Văn học',
    category: 'Truyện ký lịch sử',
    description: 'Truyện ký lịch sử xúc động khắc họa bước chân người thanh niên Nguyễn Tất Thành từ quê hương Nghệ An đến bến cảng ra đi cứu nước.',
    readOnlineUrl: '/Flipbook/Ebook-Tu-lang-Sen-den-ben-Nha-Rong--Phan-1---Trinh-Quang-Phu-971874-e3595335-4787-4585-ad61-b1e17bf712b1.pdf',
    pages: 298,
    source: 'Ấn phẩm số hóa Flipbook PDF & NXB Văn học',
  },
  {
    id: 'eb_dx_09',
    title: 'Thơ Hồ Chí Minh (Toàn tập thơ tuyển chọn)',
    author: 'Chủ tịch Hồ Chí Minh',
    year: '2019',
    publisher: 'NXB Văn học',
    category: 'Kinh điển',
    description: 'Tuyển tập trọn vẹn các bài thơ tiếng Việt và chữ Hán của Bác Hồ, từ thơ tuyên truyền cách mạng, thơ chúc Tết đến các kiệt tác thơ trữ tình chiến khu Việt Bắc.',
    readOnlineUrl: '/Flipbook/Tho_HoChiMinh.pdf',
    pages: 350,
    source: 'Ấn phẩm số hóa Flipbook PDF & NXB Văn học',
  },
];


export const QUY_DINH_144_STANDARDS_5: QuyDinh144Standard[] = [
  {
    code: 'Điều 1',
    title: 'Yêu nước, tôn trọng Nhân dân, tuyệt đối trung thành với Đảng, với Tổ quốc',
    hcmQuote: '"Bao nhiêu lợi ích đều vì dân. Bao nhiêu quyền hạn đều của dân." (Bài báo Dân vận, 1949)',
    coreValues: [
      'Suốt đời phấn đấu cho mục tiêu độc lập dân tộc và chủ nghĩa xã hội.',
      'Tôn trọng, lắng nghe, bảo vệ quyền và lợi ích hợp pháp, chính đáng của Nhân dân.',
      'Đặt lợi ích quốc gia – dân tộc và hạnh phúc Nhân dân lên trên hết.',
    ],
    tdmPractice: 'Cán bộ phường Thủ Dầu Một tiếp dân tận tình, giải quyết hồ sơ đúng hẹn, sâu sát địa bàn khu phố.',
  },
  {
    code: 'Điều 2',
    title: 'Bản lĩnh, đổi mới, sáng tạo, hội nhập',
    hcmQuote: '"Việc gì có lợi cho dân, dù nhỏ cũng hết sức làm; có hại cho dân, dù nhỏ cũng hết sức tránh."',
    coreValues: [
      'Kiên định chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh; đấu tranh phản bác quan điểm sai trái.',
      'Dám nghĩ, dám nói, dám làm, dám chịu trách nhiệm vì lợi ích chung.',
      'Chủ động ứng dụng chuyển đổi số, nâng cao chất lượng tham mưu tuyên giáo.',
    ],
    tdmPractice: 'Áp dụng Không gian Văn hóa HCM số, QR sinh hoạt chi bộ và bản tin điểm báo AI hằng ngày.',
  },
  {
    code: 'Điều 3',
    title: 'Cần, kiệm, liêm, chính, chí công vô tư',
    hcmQuote: '"Trời có bốn mùa: Xuân, Hạ, Thu, Đông. Đất có bốn phương... Người có bốn đức: Cần, Kiệm, Liêm, Chính."',
    coreValues: [
      'Tâm huyết, trách nhiệm, không tham ô, lãng phí, tiêu cực, vụ lợi.',
      'Thẳng thắn, trung thực, bảo vệ cái đúng, kiên quyết đấu tranh với cái sai.',
      'Trong sáng, công tâm trong công tác cán bộ và phục vụ Nhân dân.',
    ],
    tdmPractice: 'Minh bạch thu chi phong trào khu phố, thực hành tiết kiệm trong hội họp và sử dụng tài sản công.',
  },
  {
    code: 'Điều 4',
    title: 'Đoàn kết, kỷ cương, tình thương, trách nhiệm',
    hcmQuote: '"Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công."',
    coreValues: [
      'Giữ gìn đoàn kết nội bộ trên cơ sở nguyên tắc tập trung dân chủ.',
      'Chấp hành nghiêm kỷ luật của Đảng, pháp luật Nhà nước.',
      'Sống nghĩa tình, tương trợ đồng chí và đồng bào lúc khó khăn.',
    ],
    tdmPractice: 'Phát huy vai trò 26 chi bộ, Mặt trận và đoàn thể chăm lo gia đình chính sách, hộ khó khăn trên địa bàn.',
  },
  {
    code: 'Điều 5',
    title: 'Gương mẫu, khiêm tốn, tu dưỡng rèn luyện, học tập suốt đời',
    hcmQuote: '"Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền."',
    coreValues: [
      'Nêu gương về đạo đức, lối sống và tác phong làm việc trước quần chúng.',
      'Không tự mãn, chủ động tự phê bình, phê bình và học tập nâng cao trình độ.',
      'Gia đình gương mẫu nơi cư trú, xây dựng nếp sống văn minh đô thị.',
    ],
    tdmPractice: '100% đảng viên có bản cam kết tu dưỡng hằng năm gắn với mô hình cụ thể tại chi bộ.',
  },
];

export const HCM_INTERACTIVE_QUIZ_8: HcmQuizQuestion[] = [
  {
    id: 'qz01',
    question: 'Ngày 05/6/1911, người thanh niên Nguyễn Tất Thành rời Bến Nhà Rồng ra đi tìm đường cứu nước trên con tàu nào với tên gọi gì?',
    options: [
      'Tàu Amiral Latouche-Tréville với tên Văn Ba',
      'Tàu La Marseillaise với tên Nguyễn Ái Quốc',
      'Tàu Édouard Vaillant với tên Lý Thụy',
      'Tàu André Lebon với tên Tống Văn Sơ',
    ],
    correctIndex: 0,
    explanation: 'Ngày 05/6/1911, với tên gọi Văn Ba, Người làm phụ bếp trên tàu buôn Amiral Latouche-Tréville rời cảng Sài Gòn.',
    citation: 'Hồ Chí Minh Biên niên tiểu sử, Tập 1',
  },
  {
    id: 'qz02',
    question: 'Tác phẩm "Đường Kách mệnh" xuất bản năm 1927 xác định bao nhiêu điều tư cách của người cách mạng?',
    options: ['12 điều', '19 điều', '23 điều', '10 điều'],
    correctIndex: 2,
    explanation: 'Ở trang mở đầu "Đường Kách mệnh" (1927), Nguyễn Ái Quốc nêu rõ 23 điều "Tư cách một người cách mệnh" gồm tự mình phải, đối người phải, làm việc phải.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 2, tr. 280–281',
  },
  {
    id: 'qz03',
    question: 'Phương châm dân vận kinh điển "Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm" được Bác viết trong tác phẩm nào?',
    options: [
      'Sửa đổi lối làm việc (1947)',
      'Bài báo "Dân vận" trên báo Sự thật (15/10/1949)',
      'Đạo đức cách mạng (1958)',
      'Đời sống mới (1947)',
    ],
    correctIndex: 1,
    explanation: 'Ngày 15/10/1949, với bút danh X.Y.Z, Chủ tịch Hồ Chí Minh viết bài "Dân vận" đăng trên báo Sự thật nêu 6 yêu cầu đối với người phụ trách dân vận.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 232–234',
  },
  {
    id: 'qz04',
    question: 'Sau 30 năm bôn ba tìm đường cứu nước, Chủ tịch Hồ Chí Minh trở về Tổ quốc ngày 28/01/1941 tại địa danh nào?',
    options: [
      'Tân Trào (Tuyên Quang)',
      'Định Hóa (Thái Nguyên)',
      'Cột mốc 108, Pác Bó (Hà Quảng, Cao Bằng)',
      'Bến Nhà Rồng (Sài Gòn)',
    ],
    correctIndex: 2,
    explanation: 'Ngày 28/01/1941 (mùng 2 Tết Tân Tỵ), Người vượt cột mốc 108 biên giới Việt – Trung về tới Pác Bó trực tiếp lãnh đạo cách mạng trong nước.',
    citation: 'Hồ Chí Minh Biên niên tiểu sử, Tập 2',
  },
  {
    id: 'qz05',
    question: 'Nghị quyết UNESCO tôn vinh Chủ tịch Hồ Chí Minh là "Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam" mang số hiệu nào?',
    options: [
      'Nghị quyết 24C/18.65 năm 1987',
      'Nghị quyết 19C/10.2 năm 1979',
      'Nghị quyết 27C/14.3 năm 1990',
      'Nghị quyết 30C/22.1 năm 1995',
    ],
    correctIndex: 0,
    explanation: 'Tại kỳ họp lần thứ 24 năm 1987, Đại hội đồng UNESCO thông qua Nghị quyết 24C/18.65 kỷ niệm 100 năm Ngày sinh Chủ tịch Hồ Chí Minh.',
    citation: 'Tư liệu UNESCO & Ban Tuyên giáo TW',
  },
  {
    id: 'qz06',
    question: 'Chủ tịch Hồ Chí Minh bắt đầu viết bản Di chúc vào thời gian nào và hoàn chỉnh lần cuối vào năm nào?',
    options: [
      'Tháng 05/1965 đến tháng 05/1969',
      'Tháng 09/1960 đến tháng 09/1969',
      'Tháng 01/1966 đến tháng 08/1968',
      'Tháng 02/1969 đến tháng 09/1969',
    ],
    correctIndex: 0,
    explanation: 'Bác khởi thảo những dòng đầu tiên tháng 5/1965 dịp kỷ niệm 75 tuổi và chỉnh sửa lần cuối vào 10 giờ ngày 10/5/1969.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 621–624',
  },
  {
    id: 'qz07',
    question: 'Theo bài viết "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân" (03/02/1969), kẻ địch bên trong cản trở sự nghiệp cách mạng là gì?',
    options: [
      'Bệnh thành tích đơn thuần',
      'Chủ nghĩa cá nhân',
      'Sự thiếu hụt phương tiện kỹ thuật',
      'Khoảng cách địa lý vùng miền',
    ],
    correctIndex: 1,
    explanation: 'Bác chỉ rõ chủ nghĩa cá nhân là giặc nội xâm đẻ ra nhiều thói hư tật xấu như tham ô, quan liêu, hủ hóa, chia rẽ.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 546–549',
  },
  {
    id: 'qz08',
    question: 'Theo Quy định 144-QĐ/TW và Bộ 5 Tiêu chí Không gian Văn hóa HCM tại Phường Thủ Dầu Một, thước đo cao nhất của đạo đức công vụ là gì?',
    options: [
      'Số lượng khẩu hiệu in trên giấy',
      'Sự hài lòng, đồng thuận của Nhân dân và hiệu quả mô hình thiết thực tại khu phố/chi bộ',
      'Chiều cao của bảng pano cổ động',
      'Số lần tổ chức liên hoan văn nghệ',
    ],
    correctIndex: 1,
    explanation: 'Thấm nhuần lời Bác "Cán bộ là công bộc của dân", mọi mô hình và không gian văn hóa HCM đều hướng tới phục vụ Nhân dân thiết thực, hiệu quả.',
    citation: 'Quy định 144-QĐ/TW & Bộ Tiêu chí Đảng bộ phường Thủ Dầu Một',
  },
];

export const HCM_ADVANCED_QUIZ_4: HcmQuizQuestion[] = [
  {
    id: 'qz09',
    question: 'Tác phẩm "Sửa đổi lối làm việc" (10/1947) của Chủ tịch Hồ Chí Minh ký bút danh là gì và nêu lên 5 đức tính cốt lõi nào của người cách mạng?',
    options: [
      'Bút danh X.Y.Z — 5 đức tính: Nhân, Nghĩa, Trí, Dũng, Liêm',
      'Bút danh Nguyễn Ái Quốc — 5 đức tính: Cần, Kiệm, Liêm, Chính, Chí công vô tư',
      'Bút danh Tân Sinh — 5 đức tính: Trung, Hiếu, Lễ, Nghĩa, Tín',
      'Bút danh Chiến Thắng — 5 đức tính: Đoàn kết, Kỷ cương, Tình thương, Trách nhiệm, Nêu gương',
    ],
    correctIndex: 0,
    explanation: 'Tháng 10/1947 tại chiến khu Việt Bắc, Bác ký bút danh X.Y.Z viết tác phẩm "Sửa đổi lối làm việc", xác định người cán bộ cách mạng phải rèn luyện đủ 5 đức tính: Nhân, Nghĩa, Trí, Dũng, Liêm.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 5, tr. 291–293',
  },
  {
    id: 'qz10',
    question: 'Trong bản Di chúc thiêng liêng năm 1969, khi bàn về kế hoạch xây dựng lại đất nước sau chiến tranh, Bác nhấn mạnh điều gì là đầu tiên?',
    options: [
      'Khôi phục ngay các nhà máy công nghiệp nặng',
      'Đầu tiên là công việc đối với con người, chăm lo gia đình chính sách, thương binh và bồi dưỡng thế hệ cách mạng cho đời sau',
      'Quy hoạch mở rộng nhanh chóng các đô thị lớn',
      'Mở rộng các hiệp định thương mại quốc tế song phương',
    ],
    correctIndex: 1,
    explanation: 'Trong Di chúc, Bác căn dặn: "Theo ý tôi, việc cần phải làm trước tiên là chỉnh đốn lại Đảng... Đầu tiên là công việc đối với con người... Bồi dưỡng thế hệ cách mạng cho đời sau là một việc rất quan trọng và rất cần thiết."',
    citation: 'Di chúc của Chủ tịch Hồ Chí Minh (1969), Hồ Chí Minh Toàn tập, Tập 15',
  },
  {
    id: 'qz11',
    question: 'Chỉ thị số 07-CT/TW ngày 13/7/2026 của Bộ Chính trị có điểm bổ sung mới cốt lõi nào so với các giai đoạn trước?',
    options: [
      'Chỉ tập trung vào công tác kiểm tra, giám sát cuối năm',
      'Bổ sung rõ cấu phần "PHƯƠNG PHÁP" Hồ Chí Minh bên cạnh Tư tưởng, Đạo đức, Phong cách và nhấn mạnh mạnh mẽ yếu tố "thực hành"',
      'Chỉ áp dụng đối với cán bộ thuộc khối các cơ quan Trung ương',
      'Bỏ yêu cầu xây dựng bản cam kết tu dưỡng, rèn luyện hằng năm',
    ],
    correctIndex: 1,
    explanation: 'Chỉ thị số 07-CT/TW ngày 13/7/2026 của Bộ Chính trị xác định rõ yêu cầu: "Đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh trong giai đoạn phát triển mới", đặc biệt nhấn mạnh bổ sung cấu phần "Phương pháp" và phương châm "thực hành - nói đi đôi với làm" của cán bộ, đảng viên.',
    citation: 'Chỉ thị số 07-CT/TW ngày 13/7/2026 của Bộ Chính trị',
  },
  {
    id: 'qz12',
    question: 'Quy định số 144-QĐ/TW ngày 09/5/2024 của Bộ Chính trị ban hành chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới gồm bao nhiêu điều?',
    options: [
      '3 điều chuẩn mực',
      '5 điều chuẩn mực (Yêu nước, tôn trọng Nhân dân; Bản lĩnh, đổi mới; Cần, kiệm, liêm, chính; Đoàn kết, kỷ cương; Gương mẫu, tu dưỡng suốt đời)',
      '7 điều chuẩn mực',
      '10 điều chuẩn mực',
    ],
    correctIndex: 1,
    explanation: 'Quy định 144-QĐ/TW gồm 5 điều chuẩn mực đạo đức cách mạng cốt lõi: Điều 1: Yêu nước, tôn trọng Nhân dân...; Điều 2: Bản lĩnh, đổi mới, sáng tạo, hội nhập; Điều 3: Cần, kiệm, liêm, chính, chí công vô tư; Điều 4: Đoàn kết, kỷ cương, tình thương, trách nhiệm; Điều 5: Gương mẫu, khiêm tốn, tu dưỡng rèn luyện, học tập suốt đời.',
    citation: 'Quy định số 144-QĐ/TW ngày 09/5/2024 của Bộ Chính trị',
  },
];

export const EVALUATION_CRITERIA_5: EvaluationCriterion[] = [
  {
    id: 'crit1',
    title: 'Tiêu chí 1: Thiết chế vật lý & Không gian trưng bày tại cơ sở',
    weightPercent: 20,
    description: 'Xây dựng góc trưng bày trang trọng, mỹ quan, dễ tiếp cận tại trụ sở Đảng bộ – UBND, nhà văn hóa khu phố và cơ quan thuộc phường Thủ Dầu Một.',
    items: [
      { id: 'c1_1', text: 'Có góc Không gian Văn hóa Hồ Chí Minh bố trí trang trọng, đúng nghi thức' },
      { id: 'c1_2', text: 'Trưng bày đầy đủ ảnh chân dung, mốc lịch sử và Tủ sách học tập Bác Hồ' },
      { id: 'c1_3', text: 'Bố trí bảng QR kết nối vào Không gian Văn hóa HCM số phường Thủ Dầu Một' },
      { id: 'c1_4', text: 'Có phân công cán bộ/chi bộ quản lý, cập nhật và bảo quản hiện vật thường xuyên' },
    ],
  },
  {
    id: 'crit2',
    title: 'Tiêu chí 2: Không gian văn hóa phi vật thể & Sinh hoạt chuyên đề',
    weightPercent: 25,
    description: 'Đưa việc học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh vào sinh hoạt thường xuyên của chi bộ và đoàn thể.',
    items: [
      { id: 'c2_1', text: 'Lồng ghép kể chuyện hoặc đọc lời dạy của Bác vào sinh hoạt chi bộ hàng tháng' },
      { id: 'c2_2', text: 'Tổ chức sinh hoạt chuyên đề Chỉ thị 07-CT/TW (thay thế Chỉ thị 05-CT/TW) và Quy định 144-QĐ/TW đúng tiến độ' },
      { id: 'c2_3', text: '100% đảng viên có bản cam kết tu dưỡng, rèn luyện và nêu gương hằng năm' },
      { id: 'c2_4', text: 'Tổ chức hoạt động giáo dục truyền thống cho đoàn viên, hội viên và thanh thiếu nhi' },
    ],
  },
  {
    id: 'crit3',
    title: 'Tiêu chí 3: Chuyển biến nhận thức, Đạo đức công vụ & Ứng xử',
    weightPercent: 20,
    description: 'Đo lường bằng thái độ phục vụ Nhân dân, kỷ luật công vụ và văn hóa giao tiếp của đội ngũ cán bộ phường Thủ Dầu Một.',
    items: [
      { id: 'c3_1', text: 'Cán bộ thực hiện nghiêm tinh thần "gần dân, sát dân, lắng nghe và giải quyết kịp thời"' },
      { id: 'c3_2', text: 'Thực hành tiết kiệm, chống lãng phí trong chi tiêu, hội họp và công vụ' },
      { id: 'c3_3', text: 'Gương mẫu chấp hành kỷ luật phát ngôn và chuẩn mực đạo đức nơi cư trú' },
      { id: 'c3_4', text: 'Có kết quả tự kiểm điểm gắn với tiêu chí nêu gương của người đứng đầu' },
    ],
  },
  {
    id: 'crit4',
    title: 'Tiêu chí 4: Không gian văn hóa số & Chuyển đổi số Tuyên giáo',
    weightPercent: 20,
    description: 'Ứng dụng công nghệ số trong lan tỏa tư tưởng Hồ Chí Minh trên nền tảng web Tuyên giáo số phường Thủ Dầu Một.',
    items: [
      { id: 'c4_1', text: 'Cập nhật bài viết, mô hình thực tế của chi bộ/khu phố lên Không gian Văn hóa số' },
      { id: 'c4_2', text: 'Sử dụng bản tin phát thanh AI, infographic hoặc video ngắn tuyên truyền chuyên đề' },
      { id: 'c4_3', text: 'Áp dụng kiểm định khẩu hiệu/pano (Skill #05) bảo đảm chuẩn mực trước phát hành' },
      { id: 'c4_4', text: 'Có đường dẫn/mã QR chia sẻ thuận tiện cho đảng viên và Nhân dân tra cứu' },
    ],
  },
  {
    id: 'crit5',
    title: 'Tiêu chí 5: Mô hình "Dân vận khéo" & Công trình thực hành theo Bác',
    weightPercent: 15,
    description: 'Gắn học tập Bác với giải quyết việc cụ thể, thiết thực phục vụ đời sống người dân phường Thủ Dầu Một.',
    items: [
      { id: 'c5_1', text: 'Mỗi chi bộ/khu phố duy trì ít nhất 01 mô hình hoặc phần việc thiết thực thực hành theo Bác' },
      { id: 'c5_2', text: 'Có hồ sơ theo dõi hiệu quả, minh chứng hình ảnh và đánh giá định kỳ' },
      { id: 'c5_3', text: 'Phát hiện, biểu dương kịp thời gương Người tốt – Việc tốt tại địa phương' },
      { id: 'c5_4', text: 'Tổ chức nhân rộng các mô hình tiêu biểu trong toàn Đảng bộ phường Thủ Dầu Một' },
    ],
  },
];

export interface HcmMethodologyItem {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  principle: string;
  coreProse: string;
  hcmQuote: string;
  quoteSource: string;
  actionGuideline: string;
  tdmApplication: string;
}

export const HCM_METHODOLOGY_6: HcmMethodologyItem[] = [
  {
    id: 'method_01',
    order: 1,
    title: 'Phương pháp gắn Lý luận với Thực tiễn — "Nói đi đôi với làm"',
    subtitle: 'Chống bệnh nói suông, lý luận xa rời thực tế công tác',
    principle: 'Thực tiễn là tiêu chuẩn của chân lý; lý luận mà không liên hệ với thực tiễn là lý luận suông; thực tiễn mà không có lý luận hướng dẫn là thực tiễn mù quáng.',
    coreProse:
      'Chủ tịch Hồ Chí Minh luôn căn dặn: người cán bộ cách mạng không được nói một đằng làm một nẻo, không được hứa suông trước Nhân dân. Trong lãnh đạo và chỉ đạo cơ sở, mọi nghị quyết, kế hoạch ban hành đều phải xuất phát từ thực tế đời sống của đồng bào, có giải pháp cụ thể và kiểm tra việc thực hiện đến nơi đến chốn.',
    hcmQuote: '"Thực hành sinh ra hiểu biết; hiểu biết tiến lên lý luận; lý luận lãnh đạo thực hành... Nói thì phải làm, làm cho bằng được."',
    quoteSource: 'Hồ Chí Minh Toàn tập, Tập 5, tr. 274–276',
    actionGuideline: 'Đảng viên và cán bộ khi xây dựng kế hoạch phải xác định rõ sản phẩm đầu ra, thời hạn hoàn thành và kết quả đo lường được.',
    tdmApplication: 'Đảng bộ và 26 chi bộ Phường Thủ Dầu Một gắn việc quán triệt nghị quyết với từng phần việc cụ thể tại khu phố, không ban hành văn bản chung chung.',
  },
  {
    id: 'method_02',
    order: 2,
    title: 'Phương pháp Dựa vào Dân, phát huy Dân chủ — "Lấy Dân làm gốc"',
    subtitle: 'Thực hiện phương châm "Dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng"',
    principle: 'Cách mạng là sự nghiệp của quần chúng. Sức mạnh của Đảng bắt nguồn từ mối quan hệ máu thịt mật thiết với Nhân dân.',
    coreProse:
      'Người khẳng định: Nước lấy dân làm gốc. Việc gì có lợi cho dân, dù nhỏ cũng phải hết sức làm; việc gì có hại cho dân, dù nhỏ cũng phải hết sức tránh. Cán bộ không được tự cho mình là quan cách mạng để đè đầu cưỡi cổ dân, mà phải thật sự là người đầy tớ trung thành, tận tụy phục vụ Nhân dân.',
    hcmQuote: '"Bao nhiêu lợi ích đều vì dân. Bao nhiêu quyền hạn đều của dân. Công cuộc đổi mới, xây dựng là trách nhiệm của dân. Sự nghiệp kháng chiến, kiến quốc là công việc của dân."',
    quoteSource: 'Bài báo "Dân vận" trên báo Sự thật (15/10/1949), Hồ Chí Minh Toàn tập, Tập 6, tr. 232',
    actionGuideline: 'Luôn lắng nghe, tôn trọng ý kiến phản biện của Nhân dân; giải quyết thấu đáo khiếu nại, phản ánh ngay tại cơ sở.',
    tdmApplication: 'Duy trì lịch tiếp công dân định kỳ hằng tuần của Bí thư, Chủ tịch phường; công khai minh bạch các dự án chỉnh trang đô thị khu phố trên Zalo và bảng tin.',
  },
  {
    id: 'method_03',
    order: 3,
    title: 'Phương pháp Nêu gương — "Tiền phong, gương mẫu"',
    subtitle: 'Cán bộ chức vụ càng cao càng phải gương mẫu trước quần chúng',
    principle: 'Sức thuyết phục lớn nhất của người cán bộ không phải bằng mệnh lệnh hay lời nói hoa mỹ mà bằng chính tấm gương đạo đức và hành động thực tế.',
    coreProse:
      'Bác Hồ dạy: Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền. Người cán bộ, đảng viên phải đi đầu trong mọi phong trào, từ việc rèn luyện lối sống cần kiệm liêm chính đến chấp hành kỷ luật công vụ và quy định nơi cư trú.',
    hcmQuote: '"Muốn hướng dẫn nhân dân, mình phải làm mực thước cho người ta bắt chước... Tự mình phải chính trước, mới giúp người khác chính được."',
    quoteSource: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 16',
    actionGuideline: 'Đảng viên lãnh đạo phải thực hiện nêu gương 3 chiều: gương mẫu trong cơ quan, gương mẫu trong gia đình và gương mẫu nơi cư trú.',
    tdmApplication: '100% cán bộ chủ chốt phường Thủ Dầu Một ký cam kết nêu gương theo Quy định 144-QĐ/TW, lấy kết quả nêu gương làm căn cứ đánh giá xếp loại cuối năm.',
  },
  {
    id: 'method_04',
    order: 4,
    title: 'Phương pháp Tự phê bình và Phê bình — "Rửa mặt hằng ngày"',
    subtitle: 'Vũ khí sắc bén để xây dựng, chỉnh đốn Đảng trong sạch, vững mạnh',
    principle: 'Tự phê bình và phê bình là quy luật phát triển của Đảng, là phương thuốc tốt nhất để sửa chữa khuyết điểm, phát huy ưu điểm, củng cố sự đoàn kết thống nhất.',
    coreProse:
      'Chủ tịch Hồ Chí Minh ví tự phê bình và phê bình như việc rửa mặt mỗi sáng: phải làm thường xuyên, nghiêm túc, chân thành và có tình đồng chí thương yêu lẫn nhau. Không giấu giếm khuyết điểm, không nể nang né tránh nhưng cũng không lợi dụng phê bình để công kích, chia rẽ nội bộ.',
    hcmQuote: '"Một Đảng mà giấu giếm khuyết điểm của mình là một Đảng hỏng. Một Đảng có gan thừa nhận khuyết điểm của mình, vạch rõ những cái đó... thế là một Đảng tiến bộ, mạnh dạn, chắc chắn, chân chính."',
    quoteSource: 'Tác phẩm "Sửa đổi lối làm việc" (10/1947), Hồ Chí Minh Toàn tập, Tập 5, tr. 301',
    actionGuideline: 'Trong sinh hoạt cấp ủy, chi bộ phải đảm bảo không khí dân chủ thực sự; kết luận sau phê bình phải có kế hoạch khắc phục rõ ràng.',
    tdmApplication: 'Định kỳ sinh hoạt chi bộ hằng tháng tại 26 chi bộ dành thời lượng kiểm điểm việc thực hiện cam kết tu dưỡng cá nhân của đảng viên.',
  },
  {
    id: 'method_05',
    order: 5,
    title: 'Phương pháp Biện chứng & Sách lược linh hoạt — "Dĩ bất biến, ứng vạn biến"',
    subtitle: 'Kiên định nguyên tắc độc lập dân tộc & linh hoạt, sáng tạo trong hành động',
    principle: 'Giữ vững mục tiêu, lý tưởng cốt lõi (cái bất biến) đồng thời thích ứng nhanh nhạy, sáng tạo trước mọi biến chuyển của thực tiễn khách quan (cái vạn biến).',
    coreProse:
      'Trong mọi thời khắc cam go của lịch sử, Bác Hồ luôn vận dụng tài tình sách lược mềm dẻo: có lúc tiến, có lúc tạm hoãn, có lúc thỏa hiệp có nguyên tắc để giữ vững mục tiêu tối cao là độc lập dân tộc và hạnh phúc của Nhân dân. Đây là bài học sâu sắc về tư duy chiến lược và nghệ thuật ứng xử cách mạng.',
    hcmQuote: '"Nguyên tắc của ta thì phải vững chắc, nhưng sách lược của ta thì phải linh hoạt... Dĩ bất biến, ứng vạn biến."',
    quoteSource: 'Lời căn dặn Huỳnh Thúc Kháng trước khi sang Pháp (31/5/1946)',
    actionGuideline: 'Trước nhiệm vụ mới, khó hoặc phát sinh đột xuất, cần nắm vững chủ trương cấp trên nhưng chủ động tìm tòi giải pháp phù hợp địa bàn.',
    tdmApplication: 'Chủ động ứng dụng công nghệ thông tin, mạng xã hội và nền tảng số Tuyên giáo để lan tỏa chủ trương Đảng, linh hoạt nắm bắt dư luận cơ sở.',
  },
  {
    id: 'method_06',
    order: 6,
    title: 'Phương pháp Làm việc Khoa học & Sâu sát — "Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm"',
    subtitle: 'Chống bệnh quan liêu, bàn giấy, mệnh lệnh hành chính xa dân',
    principle: 'Phong cách làm việc khoa học đòi hỏi phải điều tra, khảo sát, nắm chắc tình hình cụ thể, tránh chủ quan duy ý chí, hành động mù quáng.',
    coreProse:
      'Bác Hồ yêu cầu người cán bộ không được ngồi một chỗ chỉ tay năm ngón mà phải: óc nghĩ (suy ngẫm thấu đáo), mắt trông (quan sát thực tế), tai nghe (lắng nghe đa chiều), chân đi (sâu sát địa bàn), miệng nói (tuyên truyền thuyết phục), tay làm (trực tiếp hướng dẫn, cùng làm với dân).',
    hcmQuote: '"Phải óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm. Chứ không phải chỉ nói suông, chỉ ngồi viết mệnh lệnh... Phải thật thà nhúng tay vào việc."',
    quoteSource: 'Bài báo "Dân vận" (15/10/1949), Hồ Chí Minh Toàn tập, Tập 6, tr. 233–234',
    actionGuideline: 'Loại bỏ hoàn toàn tác phong hành chính hóa; tăng cường giải quyết công việc trực tiếp tại địa bàn và tổ dân phố.',
    tdmApplication: 'Mô hình "Ngày thứ Bảy lắng nghe dân" của Khối Vận phường Thủ Dầu Một trực tiếp xuống hẻm phố đối thoại và xử lý kiến nghị trong 48 giờ.',
  },
];

export interface HcmCommitmentTemplate {
  roleId: 'LANH_DAO' | 'DANG_VIEN' | 'CONG_CHUC' | 'DOAN_VIEN';
  roleName: string;
  badge: string;
  description: string;
  commitments: {
    standardTitle: string;
    actionItems: string[];
  }[];
}

export const HCM_COMMITMENT_TEMPLATES: HcmCommitmentTemplate[] = [
  {
    roleId: 'LANH_DAO',
    roleName: 'Cán bộ Lãnh đạo, Cấp ủy viên Chi bộ / Đảng bộ',
    badge: 'Mẫu 01 · Lãnh đạo & Cấp ủy',
    description: 'Bản cam kết tu dưỡng, rèn luyện dành cho Bí thư, Phó Bí thư, Cấp ủy viên chi bộ và lãnh đạo phường theo Chỉ thị 07-CT/TW & Quy định 144-QĐ/TW.',
    commitments: [
      {
        standardTitle: '1. Về Yêu nước, tôn trọng Nhân dân, tuyệt đối trung thành với Đảng',
        actionItems: [
          'Kiên định mục tiêu độc lập dân tộc gắn liền CNXH; tuyệt đối chấp hành nghị quyết Đảng.',
          'Định kỳ trực tiếp đối thoại, lắng nghe và giải quyết dứt điểm các kiến nghị chính đáng của Nhân dân.',
          'Gắn bó máu thịt với nhân dân nơi công tác và nơi cư trú.',
        ],
      },
      {
        standardTitle: '2. Về Bản lĩnh, đổi mới, sáng tạo, dám nghĩ, dám làm, dám chịu trách nhiệm',
        actionItems: [
          'Chủ động đề xuất các mô hình mới trong quản lý trật tự đô thị, cải cách hành chính và chuyển đổi số.',
          'Không né tránh, đùn đẩy trách nhiệm; bảo vệ cán bộ năng động, sáng tạo vì lợi ích chung.',
          'Kiên quyết đấu tranh phản bác các quan điểm sai trái, bảo vệ nền tảng tư tưởng của Đảng.',
        ],
      },
      {
        standardTitle: '3. Về Cần, kiệm, liêm, chính, chí công vô tư',
        actionItems: [
          'Gương mẫu đi đầu thực hành tiết kiệm, chống lãng phí trong quản lý tài sản công, hội họp.',
          'Kiên quyết không nhận hối lộ, không vụ lợi cá nhân; công tâm trong đánh giá cán bộ.',
          'Thực hiện nghiêm túc việc kê khai tài sản, thu nhập theo quy định.',
        ],
      },
      {
        standardTitle: '4. Về Đoàn kết, kỷ cương, tình thương, trách nhiệm',
        actionItems: [
          'Giữ gìn đoàn kết nội bộ trong Ban Chấp hành, cấp ủy và tập thể chi bộ.',
          'Thực hiện nghiêm nguyên tắc tập trung dân chủ, tập thể lãnh đạo, cá nhân phụ trách.',
          'Quan tâm chăm lo đời sống vật chất, tinh thần của cán bộ, đảng viên và Nhân dân có hoàn cảnh khó khăn.',
        ],
      },
      {
        standardTitle: '5. Về Gương mẫu, khiêm tốn, tu dưỡng rèn luyện, học tập suốt đời',
        actionItems: [
          'Nêu gương sáng về đạo đức, phương pháp, phong cách sống giản dị, khiêm tốn, gần gũi.',
          'Thường xuyên tự phê bình và phê bình với tinh thần cầu thị, chân thành.',
          'Tích cực học tập nâng cao trình độ lý luận chính trị và kỹ năng chuyển đổi số.',
        ],
      },
    ],
  },
  {
    roleId: 'DANG_VIEN',
    roleName: 'Đảng viên Chi bộ Cơ sở',
    badge: 'Mẫu 02 · Đảng viên Chi bộ',
    description: 'Bản cam kết phấn đấu tu dưỡng, rèn luyện của Đảng viên đang sinh hoạt tại 26 chi bộ khu phố, cơ quan, trường học.',
    commitments: [
      {
        standardTitle: '1. Về Tư tưởng chính trị & Yêu nước',
        actionItems: [
          'Tuyệt đối trung thành với Cương lĩnh chính trị, Điều lệ Đảng và pháp luật Nhà nước.',
          'Tham gia đầy đủ các buổi sinh hoạt chi bộ định kỳ, sinh hoạt chuyên đề Chỉ thị 07-CT/TW.',
        ],
      },
      {
        standardTitle: '2. Về Đạo đức, lối sống, Cần kiệm liêm chính',
        actionItems: [
          'Thực hiện nếp sống văn minh, tiết kiệm; không vi phạm 19 điều đảng viên không được làm.',
          'Tích cực tuyên truyền người thân trong gia đình chấp hành tốt chủ trương của khu phố.',
        ],
      },
      {
        standardTitle: '3. Về Trách nhiệm công tác & Gắn bó với Nhân dân',
        actionItems: [
          'Hoàn thành 100% nhiệm vụ chuyên môn và công tác chi bộ phân công đúng tiến độ.',
          'Gương mẫu tham gia phong trào "Toàn dân đoàn kết xây dựng đời sống văn hóa" tại khu dân cư.',
        ],
      },
      {
        standardTitle: '4. Về Tự phê bình và học tập rèn luyện',
        actionItems: [
          'Nghiêm túc tự kiểm điểm, tiếp thu ý kiến đóng góp của đồng chí trong chi bộ.',
          'Thường xuyên tự học qua Tủ sách Bác Hồ số và Không gian Văn hóa Hồ Chí Minh trực tuyến.',
        ],
      },
    ],
  },
  {
    roleId: 'CONG_CHUC',
    roleName: 'Cán bộ, Công chức Bộ phận Một cửa & Cơ quan UBND',
    badge: 'Mẫu 03 · Công chức Phục vụ Dân',
    description: 'Bản cam kết văn hóa công vụ, đạo đức công chức thực hành tinh thần "Nụ cười công sở - Vì Dân phục vụ" theo tư tưởng Bác.',
    commitments: [
      {
        standardTitle: '1. Về Đạo đức công vụ & Tinh thần phục vụ Nhân dân',
        actionItems: [
          'Thực hiện nghiêm túc cam kết "4 xin, 4 luôn": xin chào, xin lỗi, xin cảm ơn, xin phép; luôn mỉm cười, luôn nhẹ nhàng, luôn lắng nghe, luôn giúp đỡ.',
          'Tuyệt đối không hách dịch, nhũng nhiễu, gây khó khăn cho người dân và doanh nghiệp.',
          'Đảm bảo 100% hồ sơ tiếp nhận được giải quyết đúng hạn và trước hạn.',
        ],
      },
      {
        standardTitle: '2. Về Kỷ luật, kỷ cương hành chính',
        actionItems: [
          'Chấp hành nghiêm giờ giấc làm việc, đeo thẻ công chức, mặc trang phục lịch sự đúng quy định.',
          'Thực hiện nguyên tắc giải quyết công việc theo đúng quy trình ISO và một cửa điện tử.',
        ],
      },
      {
        standardTitle: '3. Về Nâng cao trình độ và Chuyển đổi số',
        actionItems: [
          'Tích cực hướng dẫn người dân nộp hồ sơ trực tuyến, thanh toán không dùng tiền mặt.',
          'Học tập và làm theo tác phong làm việc khoa học, ngăn nắp, nhanh nhạy của Bác Hồ.',
        ],
      },
    ],
  },
  {
    roleId: 'DOAN_VIEN',
    roleName: 'Đoàn viên Thanh niên & Thế hệ Trẻ',
    badge: 'Mẫu 04 · Thanh niên Tiên phong',
    description: 'Bản cam kết rèn đức luyện tài theo lời dạy của Bác "Đâu cần thanh niên có, việc gì khó có thanh niên".',
    commitments: [
      {
        standardTitle: '1. Về Lý tưởng cách mạng & Tinh thần xung kích',
        actionItems: [
          'Nuôi dưỡng khát vọng cống hiến, tích cực tham gia các phong trào tình nguyện vì cộng đồng.',
          'Tiên phong đi đầu trong chuyển đổi số, tổ công nghệ số cộng đồng tại khu phố.',
        ],
      },
      {
        standardTitle: '2. Về Rèn luyện đạo đức & Lối sống văn minh',
        actionItems: [
          'Sống có lý tưởng, trung thực, trách nhiệm, nghĩa tình; nói không với các tệ nạn xã hội.',
          'Vận động thanh thiếu nhi tham gia tìm hiểu lịch sử Đảng và cuộc đời Chủ tịch Hồ Chí Minh.',
        ],
      },
    ],
  },
];

export interface ClassicWorkDeepRead {
  id: string;
  title: string;
  timeAndPlace: string;
  historicalContext: string;
  keyThemes: string[];
  fullTextOrCoreExcerpt: string;
  audioVoiceHint?: string;
  tdmTakeaway: string;
}

export const CLASSIC_WORK_DEEP_READS: ClassicWorkDeepRead[] = [
  {
    id: 'deep_yeu_sach_1919',
    title: 'Yêu sách của nhân dân An Nam (18/6/1919)',
    timeAndPlace: 'Ngày 18/6/1919, gửi tới Hội nghị Hòa bình Versailles (Pháp)',
    historicalContext:
      'Sau Chiến tranh thế giới thứ nhất, thay mặt Hội những người An Nam yêu nước tại Pháp, người thanh niên yêu nước Nguyễn Ái Quốc đã gửi bản Yêu sách 8 điểm tới Hội nghị Versailles, đòi quyền tự do dân chủ tối thiểu cho nhân dân Việt Nam, làm rúng động dư luận quốc tế.',
    keyThemes: [
      'Đòi quyền bình đẳng về pháp quyền giữa người bản xứ và người Pháp.',
      'Đòi tự do ngôn luận, tự do báo chí, tự do hội họp và lập hội.',
      'Ân xá các tù nhân chính trị và bãi bỏ các luật lệ hà khắc của chế độ thực dân.',
    ],
    fullTextOrCoreExcerpt:
      '“Nhân dân An Nam thiết tha đòi hỏi Chính phủ Pháp thừa nhận các quyền tự do tối thiểu:\n1. Tổng ân xá cho tất cả những người bản xứ bị án tù chính trị;\n2. Cải cách nền pháp lý ở Đông Dương bằng cách ban hành những đạo luật như nhau cho cả người Âu lẫn người bản xứ;\n3. Tự do báo chí và tự do ngôn luận;\n4. Tự do lập hội và hội họp;\n5. Tự do cư trú và xuất ngoại;\n6. Tự do học tập, thành lập các trường kỹ thuật và chuyên nghiệp ở tất cả các tỉnh cho người bản xứ;\n7. Thay chế độ ra các sắc lệnh bằng chế độ ra các đạo luật;\n8. Có một đoàn đại biểu thường trực của người bản xứ do người bản xứ bầu ra tại Nghị viện Pháp để bày tỏ nguyện vọng của người bản xứ.”',
    audioVoiceHint: 'Giọng đọc điềm tĩnh, khẳng khái, đầy chất pháp lý và khí phách dân tộc',
    tdmTakeaway:
      'Bài học kinh điển về đấu tranh pháp lý, văn hóa bang giao quốc tế và khẳng định quyền con người, quyền tự quyết thiêng liêng.',
  },
  {
    id: 'deep_ban_an_1925',
    title: 'Bản án chế độ thực dân Pháp (Le Procès de la colonisation française, 1925)',
    timeAndPlace: 'Xuất bản lần đầu năm 1925 tại Paris, Pháp (viết bằng tiếng Pháp)',
    historicalContext:
      'Tác phẩm lý luận chính trị và tố cáo tội ác thực dân xuất sắc của Nguyễn Ái Quốc được xuất bản bí mật tại Paris, vạch trần bộ mặt đạo đức giả của chủ nghĩa thực dân và thức tỉnh các dân tộc thuộc địa trên toàn thế giới đứng lên tự giải phóng.',
    keyThemes: [
      'Vạch trần tội ác thuế máu, cưỡng bức lao động và chính sách ngu dân.',
      'Tố cáo nạn đầu độc rượu cồn, thuốc phiện để làm suy nhược nòi giống.',
      'Khẳng định chủ nghĩa thực dân là kẻ thù chung của nhân dân lao động chính quốc và thuộc địa.',
    ],
    fullTextOrCoreExcerpt:
      '“Chủ nghĩa thực dân là một con đỉa hai vòi: một vòi bám vào giai cấp vô sản ở chính quốc, một vòi bám vào nhân dân lao động ở các xứ thuộc địa. Muốn giết chết con vật ấy, người ta phải đồng thời cắt đứt cả hai vòi...\n\nNhân dân Đông Dương có quyền đòi hỏi phải được đối xử như con người, chứ không phải như súc vật. Độc lập cho dân tộc, tự do cho con người - đó là tiếng gọi của thời đại!”',
    audioVoiceHint: 'Giọng đọc đanh thép, phê phán sâu sắc, phơi bày sự thật lịch sử',
    tdmTakeaway:
      'Giá trị cảnh tỉnh về tinh thần đấu tranh giai cấp, bảo vệ phẩm giá con người và giữ vững độc lập tự chủ.',
  },
  {
    id: 'deep_duong_kach_menh_1927',
    title: 'Đường Kách mệnh (1927)',
    timeAndPlace: 'Đầu năm 1927 tại Quảng Châu, Trung Quốc',
    historicalContext:
      'Tác phẩm tập hợp các bài giảng của đồng chí Nguyễn Ái Quốc tại các lớp huấn luyện cán bộ của Hội Việt Nam Cách mạng Thanh niên. Đây là cuốn sách gối đầu giường của các thế hệ cách mạng tiền bối, chuẩn bị trực tiếp về mặt chính trị, tư tưởng và tổ chức cho việc thành lập Đảng.',
    keyThemes: [
      'Định nghĩa cách mạng là việc chung của cả dân chúng, không phải việc riêng của một hai người.',
      'Khẳng định Đảng muốn vững phải có chủ nghĩa Mác - Lênin làm cốt.',
      'Xác lập 23 chuẩn mực về tư cách của người cách mạng (tự mình, đối với người, đối với việc).',
    ],
    fullTextOrCoreExcerpt:
      '“Cách mệnh là việc chung cả dân chúng chứ không phải việc một hai người... Đảng muốn vững thì phải có chủ nghĩa làm cốt, trong đảng ai cũng phải hiểu, ai cũng phải theo chủ nghĩa ấy. Đảng mà không có chủ nghĩa cũng như người không có trí khôn, tàu không có bàn chỉ nam...\n\nTư cách một người cách mệnh:\n- Tự mình phải: Cần kiệm. Hòa mà không thỏa hiệp. Cả quyết sửa lỗi mình. Cẩn thận mà không nhút nhát. Hay nghiên cứu, xem xét. Vị công vong tư...\n- Đối người phải: Với từng người thì khoan thứ. Với đoàn thể thì nghiêm. Có lòng bày vẽ cho người. Trực mà không táo bạo...\n- Làm việc phải: Xem xét hoàn cảnh kỹ càng. Quyết đoán. Dũng cảm. Phục tùng đoàn thể.”',
    audioVoiceHint: 'Giọng đọc mộc mạc, cô đọng, giàu sức truyền cảm lý luận',
    tdmTakeaway:
      'Tiêu chuẩn đạo đức tối thượng để cán bộ, đảng viên cơ sở đối chiếu tự rèn luyện hằng ngày theo tinh thần Quy định 144-QĐ/TW.',
  },
  {
    id: 'deep_chanh_cuong_1930',
    title: 'Chánh cương vắn tắt & Sách lược vắn tắt (03/02/1930)',
    timeAndPlace: 'Hội nghị hợp nhất thành lập Đảng tại Hương Cảng (Hồng Kông)',
    historicalContext:
      'Cương lĩnh chính trị đầu tiên của Đảng do Nguyễn Ái Quốc khởi thảo, được thông qua tại Hội nghị thành lập Đảng. Văn kiện vạch ra đường lối chiến lược cơ bản của cách mạng Việt Nam: làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản.',
    keyThemes: [
      'Độc lập dân tộc gắn liền với định hướng tiến lên chủ nghĩa xã hội.',
      'Lực lượng nòng cốt là liên minh công - nông, đồng thời đoàn kết rộng rãi mọi tầng lớp yêu nước.',
      'Đảng Cộng sản Việt Nam là đội tiên phong của giai cấp vô sản, lãnh đạo cách mạng.',
    ],
    fullTextOrCoreExcerpt:
      '“Chủ trương làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản.\n- Về chính trị: Đánh đổ đế quốc chủ nghĩa Pháp và bọn phong kiến. Làm cho nước Việt Nam hoàn toàn độc lập...\n- Về kinh tế: Tịch thu toàn bộ các sản nghiệp lớn của tư bản đế quốc; tịch thu ruộng đất chia cho dân cày nghèo; mở mang công nông nghiệp; thi hành luật ngày làm tám giờ...\n- Về lực lượng: Thu phục cho được đại bộ phận giai cấp công nhân, nông dân; liên lạc với tiểu tư sản, trí thức, trung nông... Đảng là đội tiên phong của vô sản giai cấp.”',
    audioVoiceHint: 'Giọng đọc trang trọng, súc tích, mang tầm vóc cương lĩnh lập Đảng',
    tdmTakeaway:
      'Nền tảng kiên định mục tiêu lý tưởng của Đảng bộ và nhân dân thành phố trong công cuộc đổi mới hiện nay.',
  },
  {
    id: 'deep_nhat_ky_trong_tu_1942',
    title: 'Ngục trung nhật ký (Nhật ký trong tù, 1942–1943)',
    timeAndPlace: 'Tháng 8/1942 – 9/1943 tại các nhà tù tỉnh Quảng Tây, Trung Quốc',
    historicalContext:
      'Tập thơ chữ Hán gồm 133 bài thơ được Bác viết trong sổ tay nhỏ khi bị chính quyền Tưởng Giới Thạch bắt giữ vô cớ và giải qua gần 30 nhà lao của 13 huyện thuộc tỉnh Quảng Tây. Tác phẩm là bức chân dung tự họa tinh thần của một vĩ nhân kiên cường, lạc quan và giàu lòng nhân ái.',
    keyThemes: [
      'Chất thép cách mạng kết hợp hài hòa với chất tình thi ca nhân đạo.',
      'Ý chí kiên cường: Thân thể ở trong lao nhưng tinh thần luôn tự do hướng về Tổ quốc.',
      'Lòng yêu thiên nhiên, thương cảm sâu sắc với kiếp người cùng khổ.',
    ],
    fullTextOrCoreExcerpt:
      '“Thân thể ở trong lao,\nTinh thần ở ngoài lao;\nMuốn nên sự nghiệp lớn,\nTinh thần càng phải cao.”\n\n“Kiên trì và nhẫn nại,\nKhông chịu lùi một phân;\nVật chất tuy đau khổ,\nDũng khí vẫn ngàn cân.”\n\n“Ví không có cảnh đông tàn,\nThì đâu có cảnh huy hoàng ngày xuân;\nNghĩ mình trong bước gian truân,\nTai ương rèn luyện tinh thần thêm hăng.”',
    audioVoiceHint: 'Giọng ngâm thơ truyền cảm, trầm ấm, ngân vang tinh thần bất khuất',
    tdmTakeaway:
      'Bồi dưỡng ý chí kiên định, bản lĩnh vượt khó và thái độ lạc quan trong công tác và cuộc sống hằng ngày của cán bộ, thế hệ trẻ.',
  },
  {
    id: 'deep_tuyen_ngon',
    title: 'Tuyên ngôn Độc lập (02/9/1945)',
    timeAndPlace: 'Ngày 02/9/1945 tại Quảng trường Ba Đình, Hà Nội',
    historicalContext:
      'Sau thắng lợi vĩ đại của Cách mạng Tháng Tám, thay mặt Chính phủ lâm thời, Chủ tịch Hồ Chí Minh soạn thảo và đọc bản Tuyên ngôn Độc lập trước hàng chục vạn đồng bào tại Quảng trường Ba Đình, chính thức khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    keyThemes: [
      'Khẳng định quyền con người và quyền dân tộc thiêng liêng, bất khả xâm phạm.',
      'Đập tan luận điệu của chủ nghĩa thực dân và phát xít.',
      'Ý chí sắt đá của toàn thể dân tộc Việt Nam quyết giữ vững nền độc lập, tự do.',
    ],
    fullTextOrCoreExcerpt:
      '“Tất cả mọi người đều sinh ra có quyền bình đẳng. Tạo hóa cho họ những quyền không ai có thể xâm phạm được; trong những quyền ấy, có quyền được sống, quyền tự do và quyền mưu cầu hạnh phúc”...\n\nNước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do, độc lập. Toàn thể dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mạng và của cải để giữ vững quyền tự do, độc lập ấy!',
    audioVoiceHint: 'Giọng đọc hào sảng, trang nghiêm lịch sử (Đài Tiếng nói Việt Nam)',
    tdmTakeaway:
      'Bài học về kiên định độc lập dân tộc, phát huy tinh thần tự cường và trách nhiệm bảo vệ thành quả cách mạng tại địa phương.',
  },
  {
    id: 'deep_loi_keu_goi_1946',
    title: 'Lời kêu gọi toàn quốc kháng chiến (19/12/1946)',
    timeAndPlace: 'Đêm ngày 19/12/1946 tại làng Vạn Phúc, Hà Đông (nay là Hà Nội)',
    historicalContext:
      'Trước dã tâm quay lại xâm lược nước ta của thực dân Pháp, sau mọi nỗ lực đàm phán hòa bình không thành, Chủ tịch Hồ Chí Minh đã ra Lời kêu gọi thiêng liêng thúc giục toàn dân tộc đứng lên bảo vệ độc lập.',
    keyThemes: [
      'Tinh thần yêu chuộng hòa bình nhưng kiên quyết không chịu mất nước, không chịu làm nô lệ.',
      'Đường lối kháng chiến toàn dân, toàn diện: Hễ là người Việt Nam thì phải đứng lên đánh thực dân cứu nước.',
      'Niềm tin tất thắng vào cuộc kháng chiến trường kỳ gian khổ.',
    ],
    fullTextOrCoreExcerpt:
      '“Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta một lần nữa!\n\nKhông! Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.\n\nHỡi đồng bào! Chúng ta phải đứng lên! Bất kỳ đàn ông, đàn bà, bất kỳ người già, người trẻ, không chia tôn giáo, đảng phái, dân tộc. Hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp để cứu Tổ quốc...\n\nKháng chiến thắng lợi muôn năm! Việt Nam độc lập và thống nhất muôn năm!”',
    audioVoiceHint: 'Giọng đọc đanh thép, lay động hàng triệu trái tim yêu nước',
    tdmTakeaway:
      'Bài học về ý chí quật cường, tinh thần đại đoàn kết toàn dân tộc và lòng yêu nước nồng nàn.',
  },
  {
    id: 'deep_doi_song_moi_1947',
    title: 'Đời sống mới (20/3/1947)',
    timeAndPlace: 'Tháng 3/1947 tại Chiến khu Việt Bắc, ký bút danh Tân Sinh',
    historicalContext:
      'Giữa lúc toàn quốc bước vào cuộc kháng chiến trường kỳ, Chủ tịch Hồ Chí Minh viết tác phẩm nhằm hướng dẫn nhân dân xây dựng nếp sống văn minh, lành mạnh, bài trừ các tệ nạn, tập tục lạc hậu để bồi dưỡng sức dân phục vụ kháng chiến và kiến quốc.',
    keyThemes: [
      'Xác định cốt lõi của đời sống mới là thực hành Cần, Kiệm, Liêm, Chính.',
      'Hướng dẫn cụ thể nếp sống mới cho từng đối tượng: một người, một nhà, một làng, một cơ quan, một trường học.',
      'Kết hợp hài hòa giữa truyền thống đạo lý dân tộc với tinh thần tiến bộ của thời đại.',
    ],
    fullTextOrCoreExcerpt:
      '“Thực hành đời sống mới là Cần, Kiệm, Liêm, Chính...\n- Cần là siêng năng, chăm chỉ, cố gắng dẻo dai. Làm việc có kế hoạch, có tổ chức, không phí thời giờ.\n- Kiệm là tiết kiệm thì giờ, tiền của, công sức. Tiết kiệm không phải là bủn xỉn, mà là việc gì đáng tiêu thì nhiều mấy cũng tiêu, việc gì không đáng tiêu thì một xu cũng không bừa bãi.\n- Liêm là trong sạch, không tham lam, không tham tiền của, địa vị, danh vọng.\n- Chính là thẳng thắn, đứng đắn. Đối với mình không tự cao, tự đại. Đối với người không nịnh hót, khinh người. Đối với việc thì để công lên trên tư.\n\nCó Cần, Kiệm, Liêm, Chính thì việc gì khó khăn mấy cũng làm được, kháng chiến nhất định thắng lợi, kiến quốc nhất định thành công!”',
    audioVoiceHint: 'Giọng đọc ấm áp, gần gũi, như lời dặn dò của người cha, người thầy',
    tdmTakeaway:
      'Kim chỉ nam xây dựng tuyến phố văn minh, gia đình văn hóa, bài trừ mê tín dị đoan và lối sống lãng phí tại địa bàn phường.',
  },
  {
    id: 'deep_sua_doi',
    title: 'Tác phẩm "Sửa đổi lối làm việc" (Tháng 10/1947)',
    timeAndPlace: 'Tháng 10/1947 tại Chiến khu Việt Bắc, ký bút danh X.Y.Z',
    historicalContext:
      'Sau ngày Toàn quốc kháng chiến, Đảng ta phải lãnh đạo cuộc kháng chiến trường kỳ trong điều kiện vô cùng gian khổ. Để cán bộ thích ứng với hoàn cảnh chiến tranh và làm tròn trọng trách trước Nhân dân, Bác viết tác phẩm chỉ rõ các căn bệnh nội xâm và cách khắc phục.',
    keyThemes: [
      'Chống 3 chứng bệnh nguy hiểm: Bệnh chủ quan, Bệnh hẹp hòi, Bệnh ba hoa.',
      'Nêu 5 đức tính của người cách mạng: Nhân, Nghĩa, Trí, Dũng, Liêm.',
      'Cán bộ là cái gốc của mọi công việc; muôn việc thành công hoặc thất bại đều do cán bộ tốt hoặc kém.',
      'Cách dùng cán bộ: Phải có lòng độ lượng, chí đại công vô tư, biết người biết việc, không thành kiến.',
    ],
    fullTextOrCoreExcerpt:
      '“Cán bộ là cái gốc của mọi công việc. Vì vậy, huấn luyện cán bộ là công việc gốc của Đảng... Phải sửa đổi lối làm việc của Đảng: chống bệnh chủ quan, bệnh hẹp hòi, bệnh ba hoa...\n\nNgười cách mạng phải có đạo đức: Nhân, Nghĩa, Trí, Dũng, Liêm. Tự mình phải cần kiệm, liêm chính, chí công vô tư. Muốn người ta nghe mình, mình phải làm gương mẫu trước.”',
    audioVoiceHint: 'Giọng đọc đanh thép, phê phán sâu sắc, định hướng rõ ràng',
    tdmTakeaway:
      'Tài liệu sinh hoạt cốt lõi để chi bộ tiến hành tự phê bình và phê bình, rèn luyện tác phong công vụ văn minh.',
  },
  {
    id: 'deep_thi_dua_ai_quoc_1948',
    title: 'Lời kêu gọi thi đua ái quốc (11/6/1948)',
    timeAndPlace: 'Ngày 11/6/1948 tại Bản Gia Sưu, xã Chu Trinh, Cao Bằng (Việt Bắc)',
    historicalContext:
      'Nhân kỷ niệm 1.000 ngày toàn quốc kháng chiến, Chủ tịch Hồ Chí Minh đã ra Lời kêu gọi thi đua ái quốc, khởi xướng một phong trào cách mạng rộng lớn, khơi dậy mạnh mẽ lòng yêu nước, ý chí tự lực tự cường của toàn dân tộc.',
    keyThemes: [
      'Khẳng định chân lý sâu sắc: Thi đua là yêu nước, yêu nước thì phải thi đua.',
      'Mục tiêu thi đua: Diệt giặc đói, diệt giặc dốt, diệt giặc ngoại xâm.',
      'Phương châm thi đua: Dựa vào lực lượng của dân, tinh thần của dân để gây hạnh phúc cho dân.',
    ],
    fullTextOrCoreExcerpt:
      '“Mục đích thi đua ái quốc là gì? Diệt giặc đói, diệt giặc dốt, diệt giặc ngoại xâm.\nCách làm là: Dựa vào: Lực lượng của dân, tinh thần của dân, để gây: Hạnh phúc cho dân.\n\nBổn phận của người Việt Nam, bất kỳ sĩ, nông, công, thương, binh; không phân biệt phụ nữ, thanh niên, già, trẻ; mọi người đều cần phải thi đua: Làm cho mau, làm cho tốt, làm cho nhiều.\n\nThi đua là yêu nước, yêu nước thì phải thi đua. Và những người thi đua là những người yêu nước nhất!”',
    audioVoiceHint: 'Giọng đọc sôi nổi, hối hả, khích lệ và truyền cảm hứng hành động',
    tdmTakeaway:
      'Động lực thúc đẩy các phong trào thi đua hoàn thành thắng lợi nhiệm vụ phát triển kinh tế - xã hội, xây dựng chính quyền số tại địa phương.',
  },
  {
    id: 'deep_dan_van',
    title: 'Tác phẩm "Dân vận" (15/10/1949)',
    timeAndPlace: 'Đăng trên Báo Sự Thật, số 120, ngày 15/10/1949',
    historicalContext:
      'Trong giai đoạn cuộc kháng chiến chống Pháp bước vào thời kỳ phản công, Bác Hồ viết tác phẩm với bút danh X.Y.Z nhằm chấn chỉnh những lệch lạc trong công tác vận động quần chúng, xác lập cơ sở khoa học cho công tác Dân vận của Đảng.',
    keyThemes: [
      'Bản chất chế độ dân chủ: Nước ta là nước dân chủ, bao nhiêu lợi ích đều vì dân, bao nhiêu quyền hạn đều của dân.',
      'Ai phụ trách dân vận: Tất cả cán bộ chính quyền, đoàn thể và đảng viên đều phải làm dân vận.',
      'Phương pháp dân vận khéo: Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm.',
      'Chân lý: Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công.',
    ],
    fullTextOrCoreExcerpt:
      '“Vấn đề Dân vận một tấc lòng son vì nước vì dân:\nNước ta là nước dân chủ.\nBao nhiêu lợi ích đều vì dân.\nBao nhiêu quyền hạn đều của dân.\nCông cuộc đổi mới, xây dựng là trách nhiệm của dân.\nSự nghiệp kháng chiến, kiến quốc là công việc của dân.\nChính quyền từ xã đến Chính phủ trung ương do dân cử ra.\nĐoàn thể từ Trung ương đến xã do dân tổ chức nên.\nNói tóm lại, quyền hành và lực lượng đều ở nơi dân...\n\nLực lượng của dân vận rất to lớn. Việc dân vận rất quan trọng. Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công.”',
    audioVoiceHint: 'Giọng đọc rành mạch, gần gũi, thuyết phục',
    tdmTakeaway:
      'Mô hình chuẩn để Khối Dân vận và các chi bộ phường Thủ Dầu Một đổi mới phương thức tiếp xúc, lắng nghe Nhân dân.',
  },
  {
    id: 'deep_dao_duc_cach_mang_1958',
    title: 'Tác phẩm "Đạo đức cách mạng" (Tháng 12/1958)',
    timeAndPlace: 'Đăng trên Tạp chí Học tập, số 12/1958, ký bút danh Trần Lực',
    historicalContext:
      'Sau thắng lợi kháng chiến chống Pháp, miền Bắc bước vào giai đoạn khôi phục kinh tế và cải tạo xã hội chủ nghĩa. Bác viết tác phẩm nhằm giáo dục cán bộ, đảng viên giữ vững bản chất cách mạng, không sa ngã trước cám dỗ tiền tài, danh lợi trong hòa bình.',
    keyThemes: [
      'Đạo đức cách mạng là gốc của người cán bộ: có tài mà không có đức là người vô dụng.',
      'Cuộc đấu tranh quyết liệt, lâu dài giữa đạo đức cách mạng và chủ nghĩa cá nhân.',
      'Đạo đức cách mạng không phải từ trên trời rơi xuống, mà do rèn luyện bền bỉ suốt đời.',
    ],
    fullTextOrCoreExcerpt:
      '“Làm cách mạng để cải tạo xã hội cũ thành xã hội mới là một sự nghiệp rất vẻ vang, nhưng nó cũng là một nhiệm vụ rất nặng nề, một cuộc đấu tranh rất phức tạp, lâu dài, gian khổ. Sức có mạnh mới gánh được nặng và đi được xa. Người cách mạng phải có đạo đức cách mạng làm nền tảng, mới hoàn thành được nhiệm vụ cách mạng vẻ vang...\n\nĐạo đức cách mạng không phải trên trời sa xuống. Nó do đấu tranh, rèn luyện bền bỉ hằng ngày mà phát triển và củng cố. Cũng như ngọc càng mài càng sáng, vàng càng luyện càng trong.”',
    audioVoiceHint: 'Giọng đọc thâm trầm, sâu sắc, giàu tính triết lý và sức thuyết phục',
    tdmTakeaway:
      'Chuẩn mực rèn luyện đạo đức công vụ, ngăn chặn các biểu hiện suy thoái về tư tưởng chính trị, đạo đức, lối sống trong cán bộ cơ sở.',
  },
  {
    id: 'deep_loi_keu_goi_1966',
    title: 'Lời kêu gọi đồng bào và chiến sĩ cả nước (17/7/1966)',
    timeAndPlace: 'Phát trên Đài Tiếng nói Việt Nam sáng ngày 17/7/1966 tại Hà Nội',
    historicalContext:
      'Khi đế quốc Mỹ ồ ạt đưa quân viễn chinh vào miền Nam và leo thang bắn phá dữ dội thủ đô Hà Nội cùng các thành phố miền Bắc, Chủ tịch Hồ Chí Minh đã ra Lời kêu gọi lịch sử, đúc kết chân lý sáng ngời của mọi thời đại.',
    keyThemes: [
      'Khẳng định ý chí sắt đá không sợ gian khổ, hy sinh của toàn dân tộc.',
      'Tuyên ngôn chân lý bất hủ: "Không có gì quý hơn độc lập, tự do".',
      'Niềm tin son sắt vào ngày toàn thắng và tương lai xây dựng lại đất nước to đẹp hơn, đàng hoàng hơn.',
    ],
    fullTextOrCoreExcerpt:
      '“Chiến tranh có thể kéo dài 5 năm, 10 năm, 20 năm hoặc lâu hơn nữa. Hà Nội, Hải Phòng và một số thành phố, xí nghiệp có thể bị tàn phá, song nhân dân Việt Nam quyết không sợ!\n\nKhông có gì quý hơn độc lập, tự do!\n\nĐến ngày thắng lợi, nhân dân ta sẽ xây dựng lại đất nước ta đàng hoàng hơn, to đẹp hơn!\n\nHỡi đồng bào và chiến sĩ cả nước! Chúng ta có chính nghĩa, có sức mạnh đoàn kết của toàn dân từ Bắc đến Nam, lại có sự ủng hộ rộng lớn của nhân dân tiến bộ trên toàn thế giới, chúng ta nhất định thắng!”',
    audioVoiceHint: 'Giọng Bác sang sảng, đanh thép, mang hào khí non sông',
    tdmTakeaway:
      'Khơi dậy tinh thần yêu nước, khát vọng cống hiến xây dựng quê hương Đất Thủ phồn vinh và bảo vệ vững chắc chủ quyền quốc gia.',
  },
  {
    id: 'deep_quet_sach_ca_nhan_1969',
    title: 'Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân (03/02/1969)',
    timeAndPlace: 'Đăng trên Báo Nhân Dân, số 5409, ngày 03/02/1969, ký bút danh T.L',
    historicalContext:
      'Nhân dịp kỷ niệm 39 năm Ngày thành lập Đảng, Chủ tịch Hồ Chí Minh đã viết bài báo đặc biệt quan trọng này. Đây là văn kiện lý luận cuối cùng của Bác về công tác xây dựng, chỉnh đốn Đảng, trực tiếp chỉ mặt đặt tên kẻ thù nguy hiểm nhất từ bên trong.',
    keyThemes: [
      'Chỉ rõ chủ nghĩa cá nhân là bạn đồng hành của giặc ngoại xâm, là căn nguyên đẻ ra trăm thứ tật xấu.',
      'Quy định rõ phương châm: Đặt lợi ích của cách mạng, của Đảng, của nhân dân lên trên hết, trước hết.',
      'Các biện pháp phòng chống: Giữ nghiêm kỷ luật, tăng cường kiểm tra giám sát, phát huy dân chủ nội bộ.',
    ],
    fullTextOrCoreExcerpt:
      '“Chủ nghĩa cá nhân là một thứ rất gian giảo, xảo quyệt; nó khéo dỗ dành người ta đi xuống dốc. Mà ai cũng biết rằng đi xuống dốc thì dễ hơn đi lên dốc... Do cá nhân chủ nghĩa mà ngại gian khổ, cầu an lạc, tham tiền tài, danh vọng, kèn cựa địa vị...\n\nĐể làm cho tất cả cán bộ, đảng viên xứng đáng là những chiến sĩ tiên phong của cách mạng, Đảng ta phải ra sức tăng cường giáo dục toàn Đảng về lý tưởng cộng sản chủ nghĩa, về đường lối, chính sách của Đảng, về nhiệm vụ và đạo đức của người đảng viên. Phải thực hành phê bình và tự phê bình nghiêm chỉnh trong Đảng. Phải hoan nghênh và khuyến khích quần chúng thật thà phê bình cán bộ, đảng viên. Chế độ sinh hoạt của chi bộ phải giữ thật nghiêm mật.”',
    audioVoiceHint: 'Giọng đọc nghiêm cẩn, sắc sảo, tính chiến đấu và tính xây dựng cao',
    tdmTakeaway:
      'Tài liệu sinh hoạt chuyên đề quý báu giúp Đảng bộ phường quán triệt và thực hiện nghiêm Quy định số 144-QĐ/TW của Bộ Chính trị về chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới.',
  },
  {
    id: 'deep_di_chuc',
    title: 'Bản Di chúc thiêng liêng của Chủ tịch Hồ Chí Minh (1965–1969)',
    timeAndPlace: 'Khởi thảo tháng 5/1965, hoàn chỉnh tháng 5/1969 tại Nhà sàn Phủ Chủ tịch, Hà Nội',
    historicalContext:
      'Trong những năm tháng kháng chiến chống Mỹ cứu nước ác liệt nhất, Chủ tịch Hồ Chí Minh đã dành trọn tâm huyết suốt 5 năm để suy ngẫm, viết và sửa bản Di chúc để lại cho toàn Đảng, toàn quân và toàn dân ta trước lúc đi xa.',
    keyThemes: [
      'Giữ gìn sự đoàn kết thống nhất trong Đảng như giữ gìn con ngươi của mắt mình.',
      'Đầu tiên là công việc đối với con người; chăm lo đời sống vật chất, tinh thần của Nhân dân.',
      'Bồi dưỡng thế hệ cách mạng cho đời sau vừa hồng vừa chuyên.',
      'Xây dựng lại đất nước đàng hoàng hơn, to đẹp hơn sau chiến tranh.',
    ],
    fullTextOrCoreExcerpt:
      '“Trước hết nói về Đảng: Nhờ đoàn kết chặt chẽ, một lòng một dạ phục vụ giai cấp, phục vụ nhân dân, phục vụ Tổ quốc, cho nên từ ngày thành lập đến nay, Đảng ta đã đoàn kết, lãnh đạo nhân dân ta hăng hái đấu tranh tiến từ thắng lợi này đến thắng lợi khác. Đoàn kết là một truyền thống cực kỳ quý báu của Đảng và của dân ta. Các đồng chí từ Trung ương đến các chi bộ cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình...\n\nĐầu tiên là công việc đối với con người... Bồi dưỡng thế hệ cách mạng cho đời sau là một việc rất quan trọng và rất cần thiết... Điều mong muốn cuối cùng của tôi là: Toàn Đảng, toàn dân ta đoàn kết phấn đấu, xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ và giàu mạnh, và góp phần xứng đáng vào sự nghiệp cách mạng thế giới.”',
    audioVoiceHint: 'Giọng đọc ấm áp, xúc động, sâu lắng tình người',
    tdmTakeaway:
      'Kim chỉ nam cho công tác xây dựng, chỉnh đốn Đảng tại chi bộ và chăm lo an sinh xã hội cho người dân khu phố.',
  },
];
