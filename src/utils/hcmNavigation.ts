import { SpaceTab } from '../components/ProfessionalNavbar';

export type HcmDomainKey =
  | SpaceTab
  | 'GOLDEN_BOOK'
  | 'RED_MAP';

export interface HcmDomainInfo {
  key: HcmDomainKey;
  path: string;
  slug: string;
  label: string;
  title: string;
  isModal?: boolean;
}

export const HCM_DOMAINS: Record<HcmDomainKey, HcmDomainInfo> = {
  FOYER: {
    key: 'FOYER',
    path: '/gioi-thieu',
    slug: 'gioi-thieu',
    label: 'Giới thiệu',
    title: 'Giới Thiệu · Không Gian Văn Hóa Hồ Chí Minh — Phường Thủ Dầu Một',
  },
  EXHIBIT: {
    key: 'EXHIBIT',
    path: '/kham-pha-di-san',
    slug: 'kham-pha-di-san',
    label: 'Khám phá di sản',
    title: 'Khám Phá Di Sản & Bảo Tàng 3D · Không Gian Văn Hóa Hồ Chí Minh',
  },
  BOOKS: {
    key: 'BOOKS',
    path: '/thu-vien-so',
    slug: 'thu-vien-so',
    label: 'Thư viện số',
    title: 'Thư Viện Số & Tác Phẩm Toàn Tập · Không Gian Văn Hóa Hồ Chí Minh',
  },
  NEWS: {
    key: 'NEWS',
    path: '/tin-tuc',
    slug: 'tin-tuc',
    label: 'Tin tức',
    title: 'Tin Tức & Sự Kiện Hoạt Động · Phường Thủ Dầu Một',
  },
  PARTY_HISTORY: {
    key: 'PARTY_HISTORY',
    path: '/lich-su-dang-bo',
    slug: 'lich-su-dang-bo',
    label: 'Lịch sử Đảng bộ',
    title: 'Lịch Sử Đảng Bộ Thủ Dầu Một — Phường Thủ Dầu Một, TP.HCM (600 Trang)',
  },
  TDM_HOUSE: {
    key: 'TDM_HOUSE',
    path: '/di-tich-dat-thu',
    slug: 'di-tich-dat-thu',
    label: 'Di tích Đất Thủ',
    title: 'Di Tích Lịch Sử & Nhà Truyền Thống Đất Thủ (3D)',
  },
  TDM_CHRONOLOGY: {
    key: 'TDM_CHRONOLOGY',
    path: '/bien-nien-su-phuong',
    slug: 'bien-nien-su-phuong',
    label: 'Biên niên sử phường',
    title: 'Biên Niên Sử Phường Thủ Dầu Một (Từ Lúc Hình Thành 01/07/2025 Đến Nay)',
  },
  EXEMPLARY_PEOPLE: {
    key: 'EXEMPLARY_PEOPLE',
    path: '/guong-sang-tieu-bieu',
    slug: 'guong-sang-tieu-bieu',
    label: 'Gương sáng tiêu biểu',
    title: 'Gương Sáng Tiêu Biểu & Người Tốt Việc Tốt Phường Thủ Dầu Một (Từ 01/07/2025 Đến Nay)',
  },
  KIDS: {
    key: 'KIDS',
    path: '/thieu-nhi',
    slug: 'thieu-nhi',
    label: 'Thiếu nhi & Trường học',
    title: 'Không Gian Văn Hóa Hồ Chí Minh Dành Cho Thiếu Nhi & Học Sinh',
  },
  STORIES_LEARNING: {
    key: 'STORIES_LEARNING',
    path: '/chuyen-ke-hoc-bac',
    slug: 'chuyen-ke-hoc-bac',
    label: 'Chuyện kể học Bác',
    title: '120 Mẩu Chuyện Kể Về Bác Ngắn, Hay & Ý Nghĩa Nhất · Học Tập & Thực Hành Theo Bác',
  },
  GOLDEN_BOOK: {
    key: 'GOLDEN_BOOK',
    path: '/so-vang',
    slug: 'so-vang',
    label: 'Sổ vàng',
    title: 'Sổ Vàng Truyền Thống Số & Lời Hứa Danh Dự Với Bác',
    isModal: true,
  },
  RED_MAP: {
    key: 'RED_MAP',
    path: '/dia-chi-do',
    slug: 'dia-chi-do',
    label: 'Địa chỉ đỏ',
    title: 'Bản Đồ Số Di Sản & Không Gian Văn Hóa Hồ Chí Minh',
    isModal: true,
  },
  BIO: {
    key: 'BIO',
    path: '/tieu-su',
    slug: 'tieu-su',
    label: 'Cuộc đời & Sự nghiệp',
    title: 'Tiểu Sử Cuộc Đời & Sự Nghiệp Chủ Tịch Hồ Chí Minh',
  },
  TIMELINE: {
    key: 'TIMELINE',
    path: '/dong-thoi-gian',
    slug: 'dong-thoi-gian',
    label: 'Dòng thời gian',
    title: 'Biên Niên Sử & Dòng Thời Gian Lịch Sử Hồ Chí Minh (1890–1969)',
  },
  QUOTES: {
    key: 'QUOTES',
    path: '/loi-bac-day',
    slug: 'loi-bac-day',
    label: 'Lời Bác dạy',
    title: 'Lời Bác Dạy & Chuẩn Mực Đạo Đức Cách Mạng',
  },
  FOOTPRINTS: {
    key: 'FOOTPRINTS',
    path: '/dau-chan-bac',
    slug: 'dau-chan-bac',
    label: 'Dấu chân Bác',
    title: 'Dấu Chân Hành Trình Bác Hồ Trên Bản Đồ',
  },
  PHOTO_ARCHIVE: {
    key: 'PHOTO_ARCHIVE',
    path: '/tu-lieu-hinh-anh',
    slug: 'tu-lieu-hinh-anh',
    label: 'Tư liệu hình ảnh',
    title: 'Tư Liệu Hình Ảnh Chủ Tịch Hồ Chí Minh (Kèm Ghi Chú & Nguồn Trích Dẫn) · Phường Thủ Dầu Một',
  },
  MEDIA: {
    key: 'MEDIA',
    path: '/da-phuong-tien',
    slug: 'da-phuong-tien',
    label: 'Đa phương tiện',
    title: 'Kho Tư Liệu Âm Thanh VOV & Video Phim Tư Liệu Bác Hồ',
  },
  MODELS: {
    key: 'MODELS',
    path: '/mo-hinh',
    slug: 'mo-hinh',
    label: 'Mô hình học tập',
    title: 'Mô Hình Không Gian Văn Hóa Hồ Chí Minh Tiêu Biểu Cơ Sở',
  },
  EVALUATION: {
    key: 'EVALUATION',
    path: '/tieu-chi-danh-gia',
    slug: 'tieu-chi-danh-gia',
    label: 'Tiêu chí đánh giá',
    title: 'Bộ Tiêu Chí Đánh Giá Không Gian Văn Hóa Hồ Chí Minh',
  },
  AI_STUDIO: {
    key: 'AI_STUDIO',
    path: '/ai-studio',
    slug: 'ai-studio',
    label: 'AI Studio',
    title: 'AI Studio Thuyết Minh & Giọng Đọc Lời Bác Dạy',
  },
  EXPLORER: {
    key: 'EXPLORER',
    path: '/khao-cuu',
    slug: 'khao-cuu',
    label: 'Khảo cứu tư liệu',
    title: 'Khảo Cứu Tư Liệu & Thư Mục Di Sản Hồ Chí Minh',
  },
  OFFICIAL_PORTALS: {
    key: 'OFFICIAL_PORTALS',
    path: '/chuyen-trang-tu-lieu',
    slug: 'chuyen-trang-tu-lieu',
    label: 'Chuyên trang tư liệu',
    title: 'Hệ Thống Chuyên Trang Tư Liệu Chính Thống Về Bác Hồ · Ban Tuyên Giáo & Trung Ương Thẩm Định',
  },
  DISCOVERY: { key: 'DISCOVERY', path: '/goc-kham-pha', slug: 'goc-kham-pha', label: 'Góc khám phá', title: 'Góc Khám Phá & Thực Hành · Không Gian Văn Hóa Hồ Chí Minh' },
  CONTEST: {
    key: 'CONTEST',
    path: '/hoi-thi',
    slug: 'hoi-thi',
    label: 'Hội thi',
    title: 'Hội Thi Trực Tuyến: "Hồ Chí Minh - Sáng Mãi Tên Người" · Phường Thủ Dầu Một',
  },
  LEARNING: {
    key: 'LEARNING',
    path: '/hoc-tap-suot-doi',
    slug: 'hoc-tap-suot-doi',
    label: 'Học tập suốt đời',
    title: 'Học Tập Suốt Đời: Khóa Học, Tự Học & Ôn Thi Hồ Chí Minh · Phường Thủ Dầu Một',
  },
  ARCHIVE: {
    key: 'ARCHIVE',
    path: '/hien-vat-luu-tru',
    slug: 'hien-vat-luu-tru',
    label: 'Hiện vật & lưu trữ',
    title: 'Hiện Vật & Lưu Trữ Số: Bộ Sưu Tập Di Sản Hồ Chí Minh · Phường Thủ Dầu Một',
  },
  PRACTICE_07: {
    key: 'PRACTICE_07',
    path: '/thuc-hanh-theo-bac',
    slug: 'thuc-hanh-theo-bac',
    label: 'Thực hành theo Bác',
    title: 'Thực Hành Theo Bác — Chỉ Thị 07-CT/TW (6 Rõ · 4 Xin 4 Luôn) · Phường Thủ Dầu Một, TP.HCM',
  },
  LOCAL_REPORTS: {
    key: 'LOCAL_REPORTS',
    path: '/bai-viet-bao-cao-dia-phuong',
    slug: 'bai-viet-bao-cao-dia-phuong',
    label: 'Bài viết & Báo cáo địa phương',
    title: 'Bài Viết, Tham Luận & Báo Cáo Địa Phương · Phường Thủ Dầu Một, TP. Hồ Chí Minh',
  },
  CREATIVE_HUB: {
    key: 'CREATIVE_HUB',
    path: '/trai-nghiem-sang-tao',
    slug: 'trai-nghiem-sang-tao',
    label: 'Podcast · Thế giới · Check-in số',
    title: 'Không Gian Trải Nghiệm Số Sáng Tạo: Radio Podcast, Tượng Đài Thế Giới & Check-in Số · Phường Thủ Dầu Một',
  },
  MASTER_COMPENDIUM: {
    key: 'MASTER_COMPENDIUM',
    path: '/chuyen-de-toan-khoa',
    slug: 'chuyen-de-toan-khoa',
    label: 'Chuyên đề toàn khóa A–Z',
    title: 'Bộ 06 Đại Chuyên Đề Nghiên Cứu Toàn Diện Về Chủ Tịch Hồ Chí Minh · Phường Thủ Dầu Một, TP. Hồ Chí Minh',
  },
  AVATAR_STUDIO: {
    key: 'AVATAR_STUDIO',
    path: '/khung-avatar',
    slug: 'khung-avatar',
    label: 'Khung Avatar & Infographic',
    title: 'Studio Tạo Khung Avatar Sự Kiện & Kho Infographic 9:16 · Không Gian Văn Hóa Hồ Chí Minh',
  },
  PROFESSION_HANDBOOK: {
    key: 'PROFESSION_HANDBOOK',
    path: '/cam-nang-nganh-nghe',
    slug: 'cam-nang-nganh-nghe',
    label: 'Lời Bác theo Ngành nghề & QĐ 144',
    title: 'Cẩm Nang Lời Bác Dạy Theo Ngành Nghề & Phiếu Cam Kết Tu Dưỡng QĐ 144-QĐ/TW · Phường Thủ Dầu Một',
  },
  LOCAL_SPACES_MAP: {
    key: 'LOCAL_SPACES_MAP',
    path: '/ban-do-khong-gian-phuong',
    slug: 'ban-do-khong-gian-phuong',
    label: 'Bản đồ Không gian Vật thể Phường',
    title: 'Bản Đồ Số Các Điểm Không Gian Văn Hóa Hồ Chí Minh Vật Thể · Phường Thủ Dầu Một, TP.HCM',
  },
  DAILY_TEACHING_PODCAST: {
    key: 'DAILY_TEACHING_PODCAST',
    path: '/loi-bac-ngay-nay',
    slug: 'loi-bac-ngay-nay',
    label: 'Lời Bác dạy Ngày này & Podcast',
    title: 'Lời Bác Dạy Ngày Này Năm Xưa (Lịch 12 Tháng) & Đài Podcast Hằng Ngày · Phường Thủ Dầu Một',
  },
  FLIPBOOK_READER: {
    key: 'FLIPBOOK_READER',
    path: '/sach-lat-3d',
    slug: 'sach-lat-3d',
    label: 'Sách Lật Trang 3D (Bảo vật)',
    title: 'Trình Đọc Sách Lật Trang 3D: 05 Bảo Vật Quốc Gia & Di Sản Thủ Dầu Một',
  },
  MULTILINGUAL_UNITY: {
    key: 'MULTILINGUAL_UNITY',
    path: '/da-ngon-ngu-dai-doan-ket',
    slug: 'da-ngon-ngu-dai-doan-ket',
    label: 'Đa ngôn ngữ & Đại đoàn kết',
    title: 'Triển Lãm Đa Ngôn Ngữ (Việt – Anh – Hoa) & Không Gian Đại Đoàn Kết Tôn Giáo – Dân Tộc',
  },
  CMS: {
    key: 'CMS',
    path: '/quan-tri-cms',
    slug: 'quan-tri-cms',
    label: 'Quản trị CMS',
    title: 'Hệ Thống Quản Trị Nội Dung (CMS)',
  },
};

/**
 * Phân tích URL hiện tại (pathname, hash, search) để lấy domain key tương ứng
 */
export function parseDomainFromUrl(): HcmDomainKey {
  if (typeof window === 'undefined') return 'FOYER';

  const pathname = window.location.pathname.toLowerCase().replace(/^\/+|\/+$/g, '');
  const hash = window.location.hash.toLowerCase().replace(/^#\/?/, '');
  const searchParams = new URLSearchParams(window.location.search);
  const tabParam = searchParams.get('tab')?.toUpperCase();

  // 1. Kiểm tra query param ?tab=
  if (tabParam && tabParam in HCM_DOMAINS) {
    return tabParam as HcmDomainKey;
  }

  // 2. Chuỗi định danh từ path hoặc hash
  const rawTarget = pathname || hash;
  if (!rawTarget || rawTarget === 'index.html') return 'FOYER';

  // 3. So khớp với các domain đã định nghĩa
  for (const domain of Object.values(HCM_DOMAINS)) {
    if (rawTarget === domain.slug || rawTarget === domain.path.replace(/^\/+/, '')) {
      return domain.key;
    }
  }

  // 4. Các alias phổ biến hỗ trợ người dùng gõ link tắt
  const ALIASES: Record<string, HcmDomainKey> = {
    'home': 'FOYER',
    'trang-chu': 'FOYER',
    'gioi-thieu': 'FOYER',
    'kham-pha': 'EXHIBIT',
    'kham-pha-di-san': 'EXHIBIT',
    'trien-lam': 'EXHIBIT',
    'bao-tang': 'EXHIBIT',
    '3d': 'EXHIBIT',
    'thu-vien': 'BOOKS',
    'thu-vien-so': 'BOOKS',
    'sach': 'BOOKS',
    'toan-tap': 'BOOKS',
    'tin-tuc': 'NEWS',
    'su-kien': 'NEWS',
    'bao-cao': 'LOCAL_REPORTS',
    'bai-viet': 'LOCAL_REPORTS',
    'bao-cao-dia-phuong': 'LOCAL_REPORTS',
    'bai-viet-bao-cao-dia-phuong': 'LOCAL_REPORTS',
    'hoat-dong-dia-phuong': 'LOCAL_REPORTS',
    'trai-nghiem-sang-tao': 'CREATIVE_HUB',
    'podcast': 'CREATIVE_HUB',
    'radio': 'CREATIVE_HUB',
    'tuong-dai-the-gioi': 'CREATIVE_HUB',
    'check-in': 'CREATIVE_HUB',
    'chuyen-de-toan-khoa': 'MASTER_COMPENDIUM',
    'chuyen-de': 'MASTER_COMPENDIUM',
    'bach-khoa': 'MASTER_COMPENDIUM',
    'bao-vat-quoc-gia': 'MASTER_COMPENDIUM',
    'hoi-thi': 'CONTEST',
    'thi-truc-tuyen': 'CONTEST',
    'trac-nghiem': 'CONTEST',
    'lich-su-dang-bo': 'PARTY_HISTORY',
    'dang-bo': 'PARTY_HISTORY',
    '600tr': 'PARTY_HISTORY',
    'di-tich': 'TDM_HOUSE',
    'di-tich-dat-thu': 'TDM_HOUSE',
    'nha-truyen-thong': 'TDM_HOUSE',
    'dat-thu': 'TDM_HOUSE',
    'bien-nien-su-phuong': 'TDM_CHRONOLOGY',
    'bien-nien-su-tdm': 'TDM_CHRONOLOGY',
    'guong-sang': 'EXEMPLARY_PEOPLE',
    'guong-sang-tieu-bieu': 'EXEMPLARY_PEOPLE',
    'nguoi-tot-viec-tot': 'EXEMPLARY_PEOPLE',
    'dien-hinh': 'EXEMPLARY_PEOPLE',
    'phuong-thu-dau-mot': 'TDM_CHRONOLOGY',
    '1-7-2025': 'TDM_CHRONOLOGY',
    'so-vang': 'GOLDEN_BOOK',
    'chuyen-trang-tu-lieu': 'OFFICIAL_PORTALS',
    'tu-lieu-chinh-thong': 'OFFICIAL_PORTALS',
    'cong-thong-tin': 'OFFICIAL_PORTALS',
    '8-chuyen-trang': 'OFFICIAL_PORTALS',
    'dia-chi-do': 'RED_MAP',
    'ban-do': 'RED_MAP',
    'ban-do-di-san': 'RED_MAP',
    'tieu-su': 'BIO',
    'cuoc-doi': 'BIO',
    'timeline': 'TIMELINE',
    'dong-thoi-gian': 'TIMELINE',
    'bien-nien-su': 'TIMELINE',
    'loi-bac-day': 'QUOTES',
    'tu-tuong': 'QUOTES',
    'dau-chan-bac': 'FOOTPRINTS',
    'hai-trinh': 'FOOTPRINTS',
    'tu-lieu-hinh-anh': 'PHOTO_ARCHIVE',
    'hinh-anh': 'PHOTO_ARCHIVE',
    'anh-bac': 'PHOTO_ARCHIVE',
    'anh-tu-lieu': 'PHOTO_ARCHIVE',
    'thu-vien-anh': 'PHOTO_ARCHIVE',
    'media': 'MEDIA',
    'da-phuong-tien': 'MEDIA',
    'am-thanh': 'MEDIA',
    'video': 'MEDIA',
    'mo-hinh': 'MODELS',
    'danh-gia': 'EVALUATION',
    'tu-danh-gia': 'EVALUATION',
    'quy-dinh-144': 'EVALUATION',
    'tu-soi-tu-sua': 'EVALUATION',
    'tieu-chi-danh-gia': 'EVALUATION',
    'ai-studio': 'AI_STUDIO',
    'khao-cuu': 'EXPLORER',
    'hoc-tap': 'LEARNING',
    'hoc-tap-suot-doi': 'LEARNING',
    'khoa-hoc': 'LEARNING',
    'tu-hoc': 'LEARNING',
    'on-thi': 'LEARNING',
    'hien-vat': 'ARCHIVE',
    'hien-vat-luu-tru': 'ARCHIVE',
    'luu-tru-so': 'ARCHIVE',
    'co-vat': 'ARCHIVE',
    'gop-tu-lieu': 'ARCHIVE',
    'thuc-hanh': 'PRACTICE_07',
    'thuc-hanh-theo-bac': 'PRACTICE_07',
    'chi-thi-07': 'PRACTICE_07',
    'khung-avatar': 'AVATAR_STUDIO',
    'avatar': 'AVATAR_STUDIO',
    'infographic': 'AVATAR_STUDIO',
    'cam-nang-nganh-nghe': 'PROFESSION_HANDBOOK',
    'nganh-nghe': 'PROFESSION_HANDBOOK',
    'cam-ket-144': 'PROFESSION_HANDBOOK',
    'phieu-cam-ket': 'PROFESSION_HANDBOOK',
    'ban-do-khong-gian-phuong': 'LOCAL_SPACES_MAP',
    'ban-do-phuong': 'LOCAL_SPACES_MAP',
    'diem-kgvh': 'LOCAL_SPACES_MAP',
    'loi-bac-ngay-nay': 'DAILY_TEACHING_PODCAST',
    'ngay-nay-nam-xua': 'DAILY_TEACHING_PODCAST',
    'dai-podcast': 'DAILY_TEACHING_PODCAST',
    'sach-lat-3d': 'FLIPBOOK_READER',
    'sach-lat': 'FLIPBOOK_READER',
    'flipbook': 'FLIPBOOK_READER',
    'da-ngon-ngu-dai-doan-ket': 'MULTILINGUAL_UNITY',
    'da-ngon-ngu': 'MULTILINGUAL_UNITY',
    'ton-giao': 'MULTILINGUAL_UNITY',
    'dai-doan-ket': 'MULTILINGUAL_UNITY',
    'cms': 'CMS',
  };

  if (ALIASES[rawTarget]) {
    return ALIASES[rawTarget];
  }

  return 'FOYER';
}

/**
 * Cập nhật URL trình duyệt theo domain tương ứng (HTML5 History API)
 */
export function updateBrowserUrl(domainKey: HcmDomainKey, replace: boolean = false): void {
  if (typeof window === 'undefined') return;

  const domain = HCM_DOMAINS[domainKey];
  if (!domain) return;

  const targetPath = domain.path;
  const currentPath = window.location.pathname;

  // Khi vừa tải trang tại '/', giữ nguyên '/' không bắt buộc phải đổi URL
  if (replace && domainKey === 'FOYER' && currentPath === '/') {
    if (domain.title) {
      document.title = domain.title;
    }
    return;
  }

  if (currentPath !== targetPath) {
    if (replace) {
      window.history.replaceState({ domainKey }, domain.title, targetPath);
    } else {
      window.history.pushState({ domainKey }, domain.title, targetPath);
    }
  }

  if (domain.title) {
    document.title = domain.title;
  }
}
