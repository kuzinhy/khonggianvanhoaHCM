import { Router } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { remoteDataFilePath } from './db/remoteDb.js';
import { EDITOR_ROLES, VERIFIER_ROLES, getEffectiveActor, requireApiRoles } from './apiIdentity.js';
import { formatModelsForAiContext, retrieveRelevantModels } from './exemplaryModelsBrain.js';

export interface ContestSubmission {
  id: string;
  fullName: string;
  unit: string;
  score: number;
  totalQuestions: number;
  durationSeconds: number;
  submittedAt: string;
}

export interface Qd144Submission {
  id: string;
  fullName: string;
  unit: string;
  totalScore: number;
  maxScore: number;
  rankLabel: string;
  submittedAt: string;
}

export interface GuestbookSubmission {
  id: string;
  fullName: string;
  unit: string;
  type: 'SO_VANG' | 'DE_CU_GUONG_SANG';
  message: string;
  submittedAt: string;
}

export interface Directive07PracticeTask {
  id: string;
  fullName: string;
  unit: string;
  pillar: 'DOI_MOI' | 'CONG_VU' | 'PHUC_VU_DAN';
  taskTitle: string;
  deliverable: string;
  authority?: string;
  deadline: string;
  progress: number;
  status: 'DANG_THUC_HIEN' | 'HOAN_THANH';
  submittedAt: string;
}

export interface CitizenSatisfactionEntry {
  id: string;
  citizenName: string;
  area: string;
  rating: number;
  category: string;
  comment: string;
  submittedAt: string;
}

export type LocalReportCategory = string;

export interface LocalReportEntry {
  id: string;
  title: string;
  category: LocalReportCategory;
  docNumber: string;
  issuedDate: string;
  unit: string;
  author: string;
  summary: string;
  content: string;
  attachmentUrl?: string;
  coverImageUrl?: string;
  status?: 'PUBLISHED' | 'DRAFT';
  pinned?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface SiteMenuItemConfig {
  id: string;
  label: string;
  tab?: string;
  externalUrl?: string;
  visible: boolean;
}

export interface SiteMenuGroupConfig {
  id: string;
  label: string;
  visible: boolean;
  items: SiteMenuItemConfig[];
}

export interface ReportCategoryConfig {
  id: string;
  label: string;
  shortLabel: string;
  visible: boolean;
}

export interface SiteNavigationConfig {
  menuGroups: SiteMenuGroupConfig[];
  reportCategories: ReportCategoryConfig[];
  updatedAt: string;
}

export interface Hcm52EvaluationEntry {
  id: string;
  unit: string;
  evaluatorName: string;
  evaluatorRole: string;
  scores: Record<string, number>; // key = criterion id (1..5)
  evidenceNotes?: Record<string, string>;
  evidenceImages?: string[];
  weightedScore: number; // 0..5.0
  minScore: number;
  accuracyScore: number;
  passedExemplary: boolean;
  rankLabel: string;
  updatedAt: string;
}

export interface QrStationScanRecord {
  stationId: string;
  scans: number;
  lastScannedAt: string;
}

export interface CuratedPhotoSubmission {
  id: string;
  code: string;
  title: string;
  yearOrPeriod: string;
  location: string;
  imageUrl: string;
  caption: string;
  historicalSignificance?: string;
  localConnectionToTDM?: string;
  citation: string;
  theme: 'QUE_HUONG_CUU_NUOC' | 'CACH_MANG_KHANG_CHIEN' | 'GAN_DAN_THIEU_NHI' | 'NHA_SAN_DI_CHUC';
  submittedBy: string;
  unit: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  verifiedBy?: string;
  verifiedAt?: string;
  reviewNote?: string;
  createdAt: string;
}

interface CommunityStore {
  contest: ContestSubmission[];
  qd144: Qd144Submission[];
  guestbook: GuestbookSubmission[];
  practiceTasks: Directive07PracticeTask[];
  citizenFeedback: CitizenSatisfactionEntry[];
  localReports: LocalReportEntry[];
  hcm52Evaluations: Hcm52EvaluationEntry[];
  qrScans: Record<string, QrStationScanRecord>;
  photoSubmissions: CuratedPhotoSubmission[];
}

const DATA_FILE = remoteDataFilePath('community-submissions.json');
const NAV_CONFIG_FILE = remoteDataFilePath('site-navigation.json');
const UPLOADS_DIR = path.resolve('public', 'uploads');

const DEFAULT_SITE_NAVIGATION: SiteNavigationConfig = {
  menuGroups: [
    {
      id: 'grp-hoc-tap',
      label: 'Học tập',
      visible: true,
      items: [
        { id: 'mi-1', label: 'Chuyên đề toàn khóa A–Z (06 Đại chuyên đề)', tab: 'MASTER_COMPENDIUM', visible: true },
        { id: 'mi-2', label: 'Cuộc đời & sự nghiệp', tab: 'BIO', visible: true },
        { id: 'mi-3', label: 'Dòng thời gian', tab: 'TIMELINE', visible: true },
        { id: 'mi-4', label: 'Hành trình & bản đồ', tab: 'FOOTPRINTS', visible: true },
        { id: 'mi-5', label: 'Tư tưởng & lời dạy', tab: 'QUOTES', visible: true },
      ],
    },
    {
      id: 'grp-thuc-hanh',
      label: 'Thực hành',
      visible: true,
      items: [
        { id: 'mi-6', label: 'Thực hành Chỉ thị 07 (6 Rõ)', tab: 'PRACTICE_07', visible: true },
        { id: 'mi-7', label: 'Bộ 52 Tiêu chí TP.HCM · Trạm QR · QĐ 144', tab: 'EVALUATION', visible: true },
        { id: 'mi-8', label: 'Mô hình tiêu biểu TP.HCM & Phường', tab: 'MODELS', visible: true },
        { id: 'mi-9', label: 'Gương sáng tiêu biểu Đất Thủ', tab: 'EXEMPLARY_PEOPLE', visible: true },
      ],
    },
    {
      id: 'grp-thu-vien',
      label: 'Thư viện',
      visible: true,
      items: [
        { id: 'mi-11b', label: 'Tư liệu hình ảnh Bác Hồ', tab: 'PHOTO_ARCHIVE', visible: true },
        { id: 'mi-10', label: 'Tác phẩm & tủ sách', tab: 'BOOKS', visible: true },
        { id: 'mi-11', label: 'Âm thanh & phim tư liệu', tab: 'MEDIA', visible: true },
        { id: 'mi-12', label: 'Hiện vật & lưu trữ số', tab: 'ARCHIVE', visible: true },
        { id: 'mi-13', label: 'Tra cứu hồ sơ', tab: 'EXPLORER', visible: true },
        { id: 'mi-14', label: 'Nguồn tư liệu tham khảo', tab: 'OFFICIAL_PORTALS', visible: true },
      ],
    },
    {
      id: 'grp-di-san',
      label: 'Di sản Đất Thủ',
      visible: true,
      items: [
        { id: 'mi-15', label: 'Di tích & nhà truyền thống', tab: 'TDM_HOUSE', visible: true },
        { id: 'mi-16', label: 'Lịch sử Đảng bộ', tab: 'PARTY_HISTORY', visible: true },
        { id: 'mi-17', label: 'Biên niên sử phường', tab: 'TDM_CHRONOLOGY', visible: true },
      ],
    },
    {
      id: 'grp-hoi-thi',
      label: 'Hội thi',
      visible: true,
      items: [
        { id: 'mi-18', label: 'Hội thi trực tuyến lời Bác', tab: 'CONTEST', visible: true },
        { id: 'mi-19', label: 'Học tập suốt đời & Ôn thi', tab: 'LEARNING', visible: true },
      ],
    },
    {
      id: 'grp-trai-nghiem',
      label: 'Trải nghiệm',
      visible: true,
      items: [
        { id: 'mi-21', label: 'Radio Podcast · Thế giới · Check-in số', tab: 'CREATIVE_HUB', visible: true },
        { id: 'mi-22', label: 'Góc khám phá & thực hành', tab: 'DISCOVERY', visible: true },
        { id: 'mi-23', label: 'Bảo tàng số 3D', tab: 'EXHIBIT', visible: true },
        { id: 'mi-24', label: 'Chuyện kể học Bác', tab: 'STORIES_LEARNING', visible: true },
        { id: 'mi-25', label: 'Không gian thiếu nhi', tab: 'KIDS', visible: true },
        { id: 'mi-26', label: 'Trợ lý học tập', tab: 'AI_STUDIO', visible: true },
      ],
    },
    {
      id: 'grp-hoat-dong',
      label: 'Hoạt động địa phương',
      visible: true,
      items: [
        { id: 'mi-27', label: 'Tin tức & hoạt động', tab: 'NEWS', visible: true },
        { id: 'mi-28', label: 'Bài viết & Báo cáo địa phương', tab: 'LOCAL_REPORTS', visible: true },
      ],
    },
  ],
  reportCategories: [
    { id: 'BAI_VIET_THAM_LUAN', label: 'Bài viết & Tham luận', shortLabel: 'Bài viết · Tham luận', visible: true },
    { id: 'BAO_CAO_SO_TONG_KET', label: 'Báo cáo Sơ kết / Tổng kết', shortLabel: 'Báo cáo Sơ/Tổng kết', visible: true },
    { id: 'KE_HOACH_VAN_BAN', label: 'Kế hoạch & Văn bản chỉ đạo', shortLabel: 'Kế hoạch · Văn bản', visible: true },
    { id: 'TAI_LIEU_CHI_BO', label: 'Tài liệu Sinh hoạt Chi bộ & Khu phố', shortLabel: 'Tài liệu Chi bộ', visible: true },
  ],
  updatedAt: '2026-12-03T00:00:00.000Z',
};

function readSiteNav(): SiteNavigationConfig {
  try {
    if (!fs.existsSync(NAV_CONFIG_FILE)) {
      fs.mkdirSync(path.dirname(NAV_CONFIG_FILE), { recursive: true });
      fs.writeFileSync(NAV_CONFIG_FILE, JSON.stringify(DEFAULT_SITE_NAVIGATION, null, 2), 'utf8');
      return JSON.parse(JSON.stringify(DEFAULT_SITE_NAVIGATION));
    }
    const parsed = JSON.parse(fs.readFileSync(NAV_CONFIG_FILE, 'utf8')) as Partial<SiteNavigationConfig>;
    return {
      menuGroups: Array.isArray(parsed.menuGroups) && parsed.menuGroups.length > 0 ? parsed.menuGroups : DEFAULT_SITE_NAVIGATION.menuGroups,
      reportCategories:
        Array.isArray(parsed.reportCategories) && parsed.reportCategories.length > 0
          ? parsed.reportCategories
          : DEFAULT_SITE_NAVIGATION.reportCategories,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_SITE_NAVIGATION));
  }
}

function writeSiteNav(cfg: SiteNavigationConfig): void {
  fs.mkdirSync(path.dirname(NAV_CONFIG_FILE), { recursive: true });
  fs.writeFileSync(NAV_CONFIG_FILE, JSON.stringify(cfg, null, 2), 'utf8');
}

function extractTextFromDocxBuffer(buf: Buffer): string {
  try {
    // Locate ZIP central directory entries for word/document.xml
    let offset = 0;
    while (offset + 30 < buf.length) {
      const sig = buf.readUInt32LE(offset);
      if (sig !== 0x04034b50) {
        offset += 1;
        continue;
      }
      const compression = buf.readUInt16LE(offset + 8);
      const compSize = buf.readUInt32LE(offset + 18);
      const nameLen = buf.readUInt16LE(offset + 26);
      const extraLen = buf.readUInt16LE(offset + 28);
      const fileName = buf.toString('utf8', offset + 30, offset + 30 + nameLen);
      const dataStart = offset + 30 + nameLen + extraLen;
      if (fileName === 'word/document.xml' && compSize > 0 && dataStart + compSize <= buf.length) {
        const rawData = buf.subarray(dataStart, dataStart + compSize);
        const xml =
          compression === 8
            ? zlib.inflateRawSync(rawData).toString('utf8')
            : rawData.toString('utf8');
        const paragraphs = xml
          .split(/<\/w:p>/g)
          .map((p) =>
            p
              .replace(/<[^>]+>/g, '')
              .replace(/&amp;/g, '&')
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>')
              .replace(/&quot;/g, '"')
              .replace(/&apos;/g, "'")
              .trim()
          )
          .filter(Boolean);
        return paragraphs.join('\n\n');
      }
      offset = dataStart + Math.max(1, compSize);
    }
  } catch {
    // ignore docx parse errors
  }
  return '';
}

const SEED_PRACTICE_TASKS: Directive07PracticeTask[] = [
  {
    id: 'p07-seed-1',
    fullName: 'Nguyễn Minh Quân',
    unit: 'Chi bộ Khu phố 1 · Phường Thủ Dầu Một, TP.HCM',
    pillar: 'PHUC_VU_DAN',
    taskTitle: 'Tổ hỗ trợ người cao tuổi thực hiện dịch vụ công trực tuyến & quét QR KGVH mỗi sáng thứ Bảy',
    deliverable: 'Hỗ trợ trực tiếp 60+ lượt cô bác khu phố hoàn tất hồ sơ trực tuyến không cần đi lại nhiều lần',
    deadline: '31/12/2026',
    progress: 100,
    status: 'HOAN_THANH',
    submittedAt: '2026-11-25T08:00:00.000Z',
  },
  {
    id: 'p07-seed-2',
    fullName: 'Nguyễn Thị Kim Loan',
    unit: 'Chi bộ Cơ quan UBND Phường Thủ Dầu Một, TP.HCM',
    pillar: 'CONG_VU',
    taskTitle: 'Cải tiến quy trình tiếp nhận hồ sơ Bộ phận Một cửa: "Trả kết quả sớm hơn hẹn, không giấy tờ trùng lặp"',
    deliverable: 'Rút ngắn 30% thời gian chờ, 100% hồ sơ đúng và trước hạn theo phương pháp làm việc khoa học của Bác',
    deadline: '30/12/2026',
    progress: 85,
    status: 'DANG_THUC_HIEN',
    submittedAt: '2026-11-28T09:15:00.000Z',
  },
  {
    id: 'p07-seed-3',
    fullName: 'Lê Hoàng Phúc',
    unit: 'Đoàn Thanh niên Phường Thủ Dầu Một, TP.HCM',
    pillar: 'DOI_MOI',
    taskTitle: 'Số hóa bảng mã QR thuyết minh âm thanh AI tại 17 di tích & tuyến hẻm văn minh trên địa bàn phường',
    deliverable: 'Lắp đặt 17 bảng mã QR ngoài thực địa phục vụ người dân và du khách tham quan miễn phí',
    deadline: '25/12/2026',
    progress: 70,
    status: 'DANG_THUC_HIEN',
    submittedAt: '2026-12-01T10:30:00.000Z',
  },
];

const SEED_SATISFACTION: CitizenSatisfactionEntry[] = [
  {
    id: 'cs-seed-1',
    citizenName: 'Cô Trần Thị Bảy',
    area: 'Khu phố 1, Phường Thủ Dầu Một, TP.HCM',
    rating: 5,
    category: 'Thái độ phục vụ hành chính công',
    comment: 'Cán bộ phường hướng dẫn làm giấy tờ rất tận tình, nhẹ nhàng, không còn phải chờ đợi lâu như trước.',
    submittedAt: '2026-11-29T08:45:00.000Z',
  },
  {
    id: 'cs-seed-2',
    citizenName: 'Anh Phạm Quốc Bảo',
    area: 'Khu phố 3, Phường Thủ Dầu Một, TP.HCM',
    rating: 5,
    category: 'Không gian văn hóa & Đô thị văn minh',
    comment: 'Tuyến hẻm sạch đẹp, có bảng mã QR đọc chuyện Bác Hồ và nghe thuyết minh di tích rất hay cho các cháu học sinh.',
    submittedAt: '2026-12-01T16:20:00.000Z',
  },
];

const SEED_LOCAL_REPORTS: LocalReportEntry[] = [
  {
    id: 'lr-seed-1',
    title: 'Báo cáo kết quả bước đầu triển khai Chỉ thị 07-CT/TW và Chỉ thị 21-CT/TU về xây dựng Không gian Văn hóa Hồ Chí Minh tại Phường Thủ Dầu Một năm 2026',
    category: 'BAO_CAO_SO_TONG_KET',
    docNumber: 'Số 48-BC/ĐU',
    issuedDate: '25/11/2026',
    unit: 'Đảng ủy Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    author: 'Ban Tuyên giáo và Dân vận Đảng ủy Phường',
    summary:
      'Tổng hợp kết quả chuyển mạnh từ "học tập" sang "thực hành thường xuyên, thực chất" theo phương châm 6 Rõ, vận hành Không gian Văn hóa Hồ Chí Minh số kết nối các khu phố, trường học và cơ sở tôn giáo.',
    content:
      'I. KẾT QUẢ NỔI BẬT\n1. Quán triệt đồng bộ hệ thống văn bản mới năm 2026: Đảng ủy Phường Thủ Dầu Một, TP. Hồ Chí Minh đã tổ chức triển khai sâu rộng Chỉ thị số 07-CT/TW (13/7/2026), Chỉ thị số 21-CT/TU (22/8/2026) và Kế hoạch 138-KH/TU đến 100% chi bộ trực thuộc, cơ quan, đơn vị và các khu phố.\n2. Xây dựng hệ sinh thái Không gian Văn hóa Hồ Chí Minh thực chất: Kết nối hài hòa giữa không gian vật thể (Nhà Truyền thống Phường, Nhà văn hóa Khu phố 1-3-5, các trường học, Tổ đình Chùa Hội Khánh, Miếu Bà Thiên Hậu) với Không gian Văn hóa Hồ Chí Minh trực tuyến tích hợp 3D VR, thuyết minh giọng nói AI và bản đồ di sản Đất Thủ.\n3. Đưa nguyên tắc "6 Rõ" và "4 Xin – 4 Luôn" vào công vụ: 100% cán bộ, công chức Bộ phận Một cửa ký cam kết thực hành đạo đức công vụ, rút ngắn thời gian giải quyết hồ sơ hành chính, nâng cao chỉ số hài lòng của Nhân dân.\n\nII. PHƯƠNG HƯỚNG THỜI GIAN TỚI\nTiếp tục tự đánh giá chất lượng các điểm KGVH theo 6 nhóm tiêu chuẩn và triết lý "Thấm sâu: Tri → Tình → Hành"; nhân rộng mô hình Trạm Cà phê số – Bình dân học vụ số 4.0 và tiếp nhận, trả kết quả TTHC tận nhà cho người cao tuổi, gia đình chính sách.',
    createdAt: '2026-11-25T08:30:00.000Z',
  },
  {
    id: 'lr-seed-2',
    title: 'Tham luận: Phát huy giá trị di sản Đất Thủ và dấu ấn Tổ đình Chùa Hội Khánh trong xây dựng Không gian Văn hóa Hồ Chí Minh',
    category: 'BAI_VIET_THAM_LUAN',
    docNumber: 'Tham luận chuyên đề 01',
    issuedDate: '01/12/2026',
    unit: 'Ủy ban MTTQ Việt Nam Phường Thủ Dầu Một, TP.HCM',
    author: 'Thường trực Ủy ban MTTQ Phường Thủ Dầu Một',
    summary:
      'Làm rõ bản sắc riêng của Không gian Văn hóa Hồ Chí Minh tại Phường Thủ Dầu Một gắn với Cụ Phó bảng Nguyễn Sinh Sắc tại Tổ đình Chùa Hội Khánh và tinh thần đoàn kết tôn giáo "tốt đời, đẹp đạo".',
    content:
      'Phường Thủ Dầu Một, Thành phố Hồ Chí Minh là vùng đất giàu truyền thống lịch sử, văn hóa và cách mạng. Điểm nhấn đặc biệt trong xây dựng Không gian Văn hóa Hồ Chí Minh tại địa phương là sự lan tỏa sâu rộng vào các cơ sở tôn giáo, tiêu biểu là Tổ đình Chùa Hội Khánh — nơi lưu giữ dấu ấn Cụ Phó bảng Nguyễn Sinh Sắc (thân sinh Chủ tịch Hồ Chí Minh).\n\nTại Tổ đình Chùa Hội Khánh, lời dạy của Bác Hồ về đạo Phật: "Tôn chỉ mục đích của đạo Phật nhằm xây dựng cuộc đời thuần mỹ, chí thiện, bình đẳng, yên vui và no ấm" được trưng bày trang trọng bên di ảnh của Người, trở thành điểm tựa tinh thần gắn kết đạo và đời.\n\nTừ thực tiễn địa phương, Ủy ban MTTQ Phường đề xuất tiếp tục gắn các không gian trưng bày tại cơ sở tôn giáo với hoạt động an sinh thiết thực như Bếp cơm 0 đồng, Ngân hàng thiết bị y tế cộng đồng và bảng mã QR thuyết minh lịch sử phục vụ Nhân dân, du khách.',
    createdAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'lr-seed-3',
    title: 'Kế hoạch triển khai phương châm "6 Rõ" và quy tắc văn hóa công vụ "4 Xin – 4 Luôn" tại Bộ phận Một cửa UBND Phường',
    category: 'KE_HOACH_VAN_BAN',
    docNumber: 'Số 112/KH-UBND',
    issuedDate: '18/11/2026',
    unit: 'UBND Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    author: 'Văn phòng HĐND – UBND Phường Thủ Dầu Một',
    summary:
      'Cụ thể hóa quy trình tiếp nhận, giải quyết hồ sơ hành chính theo nguyên tắc 6 Rõ, số hóa song hành chứng thực và đo lường trực tuyến mức độ hài lòng của người dân.',
    content:
      'I. MỤC ĐÍCH, YÊU CẦU\nNâng cao chất lượng phục vụ Nhân dân tại Bộ phận Tiếp nhận và Trả kết quả Phường Thủ Dầu Một, TP. Hồ Chí Minh; khắc phục triệt để tình trạng chậm trễ, né tránh hoặc gây phiền hà cho người dân, doanh nghiệp.\n\nII. NỘI DUNG TRIỂN KHAI\n1. Thực hiện nghiêm quy tắc "4 Xin" (Xin chào, Xin lỗi, Xin cảm ơn, Xin phép) và "4 Luôn" (Luôn mỉm cười, Luôn nhẹ nhàng, Luôn lắng nghe, Luôn giúp đỡ).\n2. Mọi hồ sơ, phần việc phân công đều bảo đảm "6 Rõ": Rõ người, Rõ việc, Rõ thời gian, Rõ trách nhiệm, Rõ sản phẩm, Rõ thẩm quyền.\n3. Triển khai mô hình "Số hóa song hành cùng chứng thực" và hỗ trợ tiếp nhận, trả kết quả thủ tục hành chính tại nhà cho người cao tuổi neo đơn, người khuyết tật, gia đình chính sách.\n4. Niêm yết mã QR khảo sát sự hài lòng ngay tại quầy giao dịch, kết nối trực tiếp vào Thước đo Hài lòng Nhân dân trên Cổng Thực hành Chỉ thị 07 của Phường.',
    createdAt: '2026-11-18T14:00:00.000Z',
  },
  {
    id: 'lr-seed-4',
    title: 'Tài liệu sinh hoạt chuyên đề Chi bộ: Vận dụng Phương pháp Hồ Chí Minh trong công tác dân vận và giải quyết kiến nghị khu phố',
    category: 'TAI_LIEU_CHI_BO',
    docNumber: 'Chuyên đề Quý IV/2026',
    issuedDate: '20/11/2026',
    unit: 'Ban Xây dựng Đảng · Đảng ủy Phường Thủ Dầu Một',
    author: 'Tổ Biên tập Tài liệu Sinh hoạt Chi bộ Phường',
    summary:
      'Gợi ý trình tự sinh hoạt Chi bộ 60 phút gọn nhẹ, thực chất: ôn lời Bác dạy về phương pháp điều tra thực tiễn, thảo luận 02 tình huống khu phố và đăng ký việc làm 6 Rõ.',
    content:
      '1. ĐẶT VẤN ĐỀ\nChỉ thị số 07-CT/TW ngày 13/7/2026 chính thức nhấn mạnh yếu tố "Phương pháp Hồ Chí Minh" — tức cách làm việc khoa học, nói đi đôi với làm, có điều tra thực tiễn, không họp hành hình thức.\n\n2. GỢI Ý NỘI DUNG SINH HOẠT CHI BỘ (60 PHÚT)\n- Phần 1 (15 phút): Đọc nhanh trích đoạn bài báo "Dân vận" (15/10/1949) và nghe 01 mẩu chuyện ngắn về Bác trên Không gian Văn hóa Hồ Chí Minh số.\n- Phần 2 (25 phút): Thảo luận giải quyết trực tiếp 01–02 vấn đề dân sinh tại Khu phố (vệ sinh môi trường, trật tự đô thị, hỗ trợ người dân cài đặt VNeID, chăm lo hộ khó khăn).\n- Phần 3 (20 phút): Mỗi đảng viên cập nhật tiến độ hoặc đăng ký 01 phần việc cụ thể theo Phiếu Thực Hành "6 Rõ" trên hệ thống trực tuyến của Phường.',
    createdAt: '2026-11-20T07:45:00.000Z',
  },
  {
    id: 'lr-seed-5',
    title: 'Bài viết: Mô hình "Trạm Cà phê số – Bình dân học vụ số 4.0" đưa dịch vụ công và Không gian Văn hóa Hồ Chí Minh đến gần người dân Đất Thủ',
    category: 'BAI_VIET_THAM_LUAN',
    docNumber: 'Bài viết chuyên đề 02',
    issuedDate: '29/11/2026',
    unit: 'Đoàn Thanh niên Phường Thủ Dầu Một, TP.HCM',
    author: 'Ban Chấp hành Đoàn Phường Thủ Dầu Một',
    summary:
      'Ghi nhận hiệu quả từ các buổi sáng cuối tuần đoàn viên thanh niên phối hợp Tổ Công nghệ số cộng đồng hướng dẫn cô bác khu phố nộp hồ sơ trực tuyến và trải nghiệm bảo tàng số 3D.',
    content:
      'Tiếp nối tinh thần phong trào "Bình dân học vụ" do Chủ tịch Hồ Chí Minh phát động năm 1945, tuổi trẻ Phường Thủ Dầu Một, TP. Hồ Chí Minh đã triển khai mô hình "Trạm Cà phê số – Bình dân học vụ số 4.0" tại Nhà văn hóa các khu phố và khu vực Chợ Thủ.\n\nVới phương châm "cầm tay chỉ việc, kiên nhẫn lắng nghe", các bạn đoàn viên trực tiếp hỗ trợ người cao tuổi, tiểu thương cài đặt định danh điện tử VNeID, thanh toán không tiền mặt, nộp hồ sơ dịch vụ công trực tuyến và nhận diện các thủ đoạn lừa đảo trên không gian mạng.\n\nSong song đó, mỗi bàn hỗ trợ đều đặt mã QR Không gian Văn hóa Hồ Chí Minh giúp bà con dễ dàng đọc chuyện kể về Bác, nghe âm nhạc cách mạng và tham quan Nhà Truyền thống Phường Thủ Dầu Một bằng công nghệ 3D ngay trên điện thoại.',
    createdAt: '2026-11-29T10:15:00.000Z',
  },
  {
    id: 'lr-seed-6',
    title: 'Báo cáo công tác an sinh xã hội, duy trì Bếp cơm 0 đồng và phong trào "60 phút vì cộng đồng" tại các Khu phố năm 2026',
    category: 'BAO_CAO_SO_TONG_KET',
    docNumber: 'Số 35-BC/MT',
    issuedDate: '30/11/2026',
    unit: 'Ủy ban MTTQ & Các Đoàn thể Phường Thủ Dầu Một',
    author: 'Ban Công tác Mặt trận các Khu phố',
    summary:
      'Thống kê kết quả vận động xã hội hóa chăm lo người yếu thế, duy trì Bếp cơm 0 đồng Khu phố 5 và chỉnh trang các tuyến hẻm Sáng – Xanh – Sạch – Đẹp.',
    content:
      'Năm 2026, hưởng ứng phong trào thực hành theo Bác về lòng nhân ái và tinh thần tương thân tương ái, Mặt trận và các đoàn thể Phường Thủ Dầu Một, TP. Hồ Chí Minh đã triển khai đồng bộ nhiều mô hình an sinh thiết thực:\n\n1. Mô hình Bếp cơm 0 đồng thiện nguyện tại Khu phố 5 tiếp tục duy trì đều đặn, trao hàng nghìn suất ăn sáng miễn phí cho lao động nghèo, người bán vé số và bệnh nhân khó khăn.\n2. Phong trào "60 phút vì cộng đồng" sáng thứ Bảy hằng tuần thu hút đông đảo cán bộ, đảng viên và Nhân dân các khu phố cùng chỉnh trang tuyến hẻm Sáng – Xanh – Sạch – Đẹp, xóa điểm rác tồn đọng và gắn bảng trích lời Bác dạy.\n3. Đang tiếp tục mở rộng mô hình "Bản đồ nhân ái" và "Ngân hàng thiết bị y tế cộng đồng" cho mượn miễn phí xe lăn, máy đo huyết áp tại nhà văn hóa các khu phố.',
    createdAt: '2026-11-30T15:30:00.000Z',
  },
  {
    id: 'lr-seed-7',
    title: 'Báo cáo sơ kết quý III/2026 công tác học tập, thực hành tư tưởng Hồ Chí Minh tại các chi bộ Phường Thủ Dầu Một',
    category: 'BAO_CAO_SO_TONG_KET',
    docNumber: 'Số 21-BC/TG',
    issuedDate: '05/10/2026',
    unit: 'Ban Tuyên giáo Phường Thủ Dầu Một, TP.HCM',
    author: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    summary:
      'Tổng kết kết quả sinh hoạt chi bộ, phong trào học tập Bác, thi đua yêu nước và việc đưa nguyên tắc "6 Rõ" vào công tác cơ sở trong 9 tháng đầu năm 2026.',
    content:
      'I. KẾT QUẢ ĐẠT ĐƯỢC\n1. 26/26 chi bộ trực thuộc tổ chức sinh hoạt chuyên đề đúng quy định, tỷ lệ đảng viên tham dự đạt trên 90%; 100% chi bộ cập nhật phần việc cụ thể theo Phiếu Thực hành "6 Rõ" trên hệ thống trực tuyến của phường.\n2. Phong trào học tập "Đọc sách Bác Hồ – làm theo lời Bác" duy trì ổn định: 12 lượt sinh hoạt tại tủ sách cộng đồng các khu phố, thu hút hơn 1.800 lượt bạn đọc.\n3. Thi đua "60 phút vì cộng đồng" triển khai đều đặn 13 tuần, chỉnh trang trên 40 tuyến hẻm, trồng 350 cây xanh tại các khu dân cư.\n\nII. TỒN TẠI, HẠN CHẾ\nMột số chi bộ còn hình thức trong sinh hoạt; việc ứng dụng mã QR Không gian Văn hóa Hồ Chí Minh số tại khu phố chưa đồng đều.\n\nIII. PHƯƠNG HƯỚNG\nQuý IV/2026 tập trung nâng cao chất lượng sinh hoạt chi bộ thực chất, nhân rộng mô hình tủ sách và đánh giá hiệu quả phục vụ Nhân dân theo 5 tiêu chí Không gian Văn hóa HCM.',
    createdAt: '2026-10-05T09:00:00.000Z',
  },
  {
    id: 'lr-seed-8',
    title: 'Kế hoạch tuyên truyền kỷ niệm các ngày lễ lớn và Ngày Văn hóa Việt Nam năm 2026 tại Phường Thủ Dầu Một',
    category: 'KE_HOACH_VAN_BAN',
    docNumber: 'Số 77/KH-TG',
    issuedDate: '02/01/2026',
    unit: 'Ban Tuyên giáo Phường Thủ Dầu Một, TP.HCM',
    author: 'Văn phòng Đảng ủy Phường Thủ Dầu Một',
    summary:
      'Kế hoạch tổ chức các hoạt động tuyên truyền, giáo dục về Bác nhân dịp kỷ niệm 19/5, Quốc khánh 2/9, Ngày thành lập Quân đội 22/12 và Ngày Văn hóa Việt Nam 24/11.',
    content:
      'I. MỤC TIÊU\nGóp phần giáo dục truyền thống cách mạng, tình cảm yêu nước, kính yêu Bác trong cán bộ, đảng viên và Nhân dân phường; phát huy vai trò của Không gian Văn hóa Hồ Chí Minh tại cơ sở.\n\nII. NỘI DUNG CHỦ YẾU\n1. Trước 19/5/2026: tổ chức báo cáo chính trị, sinh hoạt chi bộ chuyên đề về Di chúc và sự nghiệp của Bác; phát động thi viết thư cảm ơn, vẽ tranh thiếu nhi.\n2. Trước 02/9/2026: lễ chào cờ tại Nhà Truyền thống, trưng bày ảnh tư liệu Bác đọc Tuyên ngôn Độc lập, phát động phong trào "Cùng hát Quốc ca".\n3. Trước 22/12/2026: giao lưu với cựu chiến binh, phong trào "Đền ơn đáp nghĩa" chăm sóc gia đình chính sách, thương binh, liệt sĩ.\n4. Ngày Văn hóa Việt Nam 24/11/2026: chuỗi hoạt động văn hóa – nghệ thuật, triển lãm sản phẩm thủ công và ẩm thực truyền thống của Nhân dân các khu phố.\n\nIII. TỔ CHỨC THỰC HIỆN\nBan Tuyên giáo phối hợp UBND, MTTQ và các đoàn thể; mỗi khu phố lập kế hoạch cụ thể, báo cáo trước 15 ngày.',
    createdAt: '2026-01-02T08:30:00.000Z',
  },
  {
    id: 'lr-seed-9',
    title: 'Tài liệu sinh hoạt chuyên đề Chi bộ: Phương pháp điều tra thực tiễn của Bác trong công tác giải quyết kiến nghị tại khu phố',
    category: 'TAI_LIEU_CHI_BO',
    docNumber: 'Chuyên đề Quý I/2027',
    issuedDate: '18/02/2027',
    unit: 'Ban Xây dựng Đảng · Đảng ủy Phường Thủ Dầu Một',
    author: 'Tổ Biên tập Tài liệu Sinh hoạt Chi bộ Phường',
    summary:
      'Hướng dẫn sinh hoạt chi bộ 60 phút: trích đoạn bài "Phương pháp làm việc của Bác", thảo luận 02 kiến nghị dân sinh và đăng ký việc làm cụ thể.',
    content:
      '1. CĂN CỨ\nChỉ thị 07-CT/TW nhấn mạnh yếu tố "Phương pháp" trong học tập, thực hành theo Bác: điều tra thực tiễn, nói đi đôi với làm, lắng nghe dân.\n\n2. GỢI Ý SINH HOẠT (60 PHÚT)\n- Phần 1 (15 phút): đọc trích đoạn bài viết về phương pháp điều tra của Bác và nghe 01 câu chuyện ngắn trên Không gian Văn hóa Hồ Chí Minh số.\n- Phần 2 (25 phút): chi bộ chọn 01–02 kiến nghị thực tế của khu phố (vệ sinh môi trường, chiếu sáng, hỗ trợ người dân nộp hồ sơ trực tuyến) và phân công đảng viên phụ trách xử lý.\n- Phần 3 (20 phút): mỗi đảng viên cập nhật tiến độ hoặc đăng ký 01 phần việc theo Phiếu Thực hành "6 Rõ"; chi bộ trưởng tổng kết, rút kinh nghiệm.\n\n3. YÊU CẦU\nSinh hoạt phải có sản phẩm cụ thể, tránh hình thức; kết quả xử lý kiến nghị được báo cáo tại sinh hoạt chi bộ tháng sau.',
    createdAt: '2027-02-18T07:45:00.000Z',
  },
  {
    id: 'lr-seed-10',
    title: 'Bài viết: Mô hình "Tủ sách Bác Hồ" tại các khu phố — Điểm sáng văn hóa đọc trong xây dựng Không gian Văn hóa Hồ Chí Minh',
    category: 'BAI_VIET_THAM_LUAN',
    docNumber: 'Bài viết chuyên đề 03',
    issuedDate: '12/03/2027',
    unit: 'Ban Tuyên giáo Phường Thủ Dầu Một, TP.HCM',
    author: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    summary:
      'Ghi nhận hiệu quả mô hình tủ sách cộng đồng tại 05 khu phố, kết hợp sách giấy, mã QR truy cập tư liệu số và hoạt động sinh hoạt chuyên đề hằng tháng.',
    content:
      'Tủ sách Bác Hồ tại các khu phố phường Thủ Dầu Một là mô hình văn hóa đọc cộng đồng được hình thành từ năm 2025, mang tinh thần "Bình dân học vụ" do Bác Hồ phát động năm 1945. Mỗi tủ sách trang bị bộ sách về tư tưởng, đạo đức, phong cách Hồ Chí Minh; kỷ yếu lịch sử Đảng bộ địa phương; và mã QR dẫn đến Không gian Văn hóa Hồ Chí Minh số.\n\nTrong 6 tháng qua, các tủ sách đã tổ chức 18 buổi sinh hoạt chuyên đề, thu hút hơn 2.000 lượt bạn đọc, trong đó có nhiều người cao tuổi và tiểu thương. Mô hình được đánh giá là điểm tựa tinh thần quan trọng, giúp Nhân dân tiếp cận tri thức cách mạng ngay tại khu dân cư. Ban Tuyên giáo đề xuất nhân rộng thêm tủ sách lưu động cho các tuyến chợ và khu nhà trọ.',
    createdAt: '2027-03-12T10:15:00.000Z',
  },
  {
    id: 'lr-seed-11',
    title: 'Báo cáo tổng kết năm 2026 phong trào "Dân vận khéo" và các mô hình thực hành theo lời Bác tại cơ sở',
    category: 'BAO_CAO_SO_TONG_KET',
    docNumber: 'Số 09-BC/ĐU',
    issuedDate: '28/12/2026',
    unit: 'Đảng ủy Phường Thủ Dầu Một, TP.HCM',
    author: 'Ban Tuyên giáo và Dân vận Đảng ủy Phường',
    summary:
      'Tổng kết một năm triển khai phong trào "Dân vận khéo", các mô hình an sinh và kết quả đánh giá 5 tiêu chí Không gian Văn hóa Hồ Chí Minh tại các chi bộ.',
    content:
      'Năm 2026, Đảng ủy Phường Thủ Dầu Một ghi nhận những kết quả nổi bật trong phong trào học tập và làm theo Bác:\n\n1. Phong trào "Dân vận khéo": tuyên dương 15 tập thể, 28 cá nhân tiêu biểu với các mô hình thiết thực như tuyến hẻm văn minh, tủ sách khu phố, hỗ trợ thủ tục hành chính tại nhà cho người cao tuổi.\n2. Công tác dân vận: tiếp nhận, xử lý trên 95% kiến nghị của Nhân dân trong thời hạn quy định; mô hình "Số hóa song hành cùng chứng thực" tại Bộ phận Một cửa đạt chỉ số hài lòng trên 90%.\n3. Xây dựng Không gian Văn hóa Hồ Chí Minh: hoàn thiện bộ 5 tiêu chí tự đánh giá, 26 chi bộ đều có góc trưng bày và mã QR tra cứu; ra mắt phiên bản nâng cấp Không gian số tích hợp bản đồ di sản Đất Thủ.\n\nĐề nghị cấp trên tiếp tục quan tâm, hỗ trợ kinh phí và nhân lực cho công tác tuyên giáo, dân vận tại phường trong năm 2027.',
    createdAt: '2026-12-28T16:00:00.000Z',
  },
  {
    id: 'lr-seed-12',
    title: 'Tài liệu sinh hoạt Chi bộ: Học tập bài "Đạo đức cách mạng" của Chủ tịch Hồ Chí Minh và thực hành chuẩn mực 144-QĐ/TW',
    category: 'TAI_LIEU_CHI_BO',
    docNumber: 'Chuyên đề Quý II/2027',
    issuedDate: '09/04/2027',
    unit: 'Ban Xây dựng Đảng · Đảng ủy Phường Thủ Dầu Một',
    author: 'Tổ Biên tập Tài liệu Sinh hoạt Chi bộ Phường',
    summary:
      'Gợi ý nội dung sinh hoạt chi bộ gắn với 5 chuẩn mực đạo đức cách mạng theo Quy định 144-QĐ/TW và bài học "Cần, Kiệm, Liêm, Chính" của Bác.',
    content:
      '1. ĐẶT VẤN ĐỀ\nQuy định 144-QĐ/TW xác định 5 chuẩn mực đạo đức cách mạng cốt lõi của cán bộ, đảng viên; bài viết "Đạo đức cách mạng" của Chủ tịch Hồ Chí Minh là căn cứ quan trọng để chi bộ thảo luận, tự phê bình và phê bình.\n\n2. GỢI Ý SINH HOẠT CHI BỘ (60 PHÚT)\n- Phần 1 (15 phút): đọc bài "Đạo đức cách mạng" và trích đoạn Di chúc về việc giữ gìn đoàn kết trong Đảng.\n- Phần 2 (25 phút): mỗi đảng viên tự đối chiếu bản thân với 5 chuẩn mực; chi bộ thảo luận 01–02 biểu hiện chưa tốt trong công tác cơ sở và biện pháp khắc phục.\n- Phần 3 (20 phút): cam kết việc làm cụ thể của từng đảng viên trong quý, báo cáo tiến độ ở sinh hoạt tháng sau; khen thưởng chi bộ có đảng viên nêu gương.\n\n3. LƯU Ý\nSinh hoạt phải thực chất, cá nhân tự giác; không để hình thức, tránh né tránh vấn đề.',
    createdAt: '2027-04-09T07:45:00.000Z',
  },
];

const SEED_DATA: CommunityStore = {
  contest: [
    {
      id: 'ct-seed-1',
      fullName: 'Nguyễn Minh Quân',
      unit: 'Chi bộ Khu phố 1 · Phường Thủ Dầu Một, TP.HCM',
      score: 19,
      totalQuestions: 20,
      durationSeconds: 312,
      submittedAt: '2026-11-28T08:15:00.000Z',
    },
    {
      id: 'ct-seed-2',
      fullName: 'Trần Thị Hồng Nhung',
      unit: 'Chi bộ Trường THCS Nguyễn Viết Xuân · Phường Thủ Dầu Một',
      score: 20,
      totalQuestions: 20,
      durationSeconds: 284,
      submittedAt: '2026-11-29T09:40:00.000Z',
    },
    {
      id: 'ct-seed-3',
      fullName: 'Lê Hoàng Phúc',
      unit: 'Đoàn Thanh niên Phường Thủ Dầu Một, TP.HCM',
      score: 18,
      totalQuestions: 20,
      durationSeconds: 345,
      submittedAt: '2026-11-30T14:20:00.000Z',
    },
  ],
  qd144: [
    {
      id: 'qd-seed-1',
      fullName: 'Phạm Văn Thành',
      unit: 'Chi bộ Khu phố 3 · Phường Thủ Dầu Một, TP.HCM',
      totalScore: 94,
      maxScore: 100,
      rankLabel: 'Gương mẫu tiêu biểu (Xuất sắc)',
      submittedAt: '2026-11-27T10:10:00.000Z',
    },
    {
      id: 'qd-seed-2',
      fullName: 'Nguyễn Thị Kim Loan',
      unit: 'Chi bộ Cơ quan UBND Phường Thủ Dầu Một',
      totalScore: 92,
      maxScore: 100,
      rankLabel: 'Gương mẫu tiêu biểu (Xuất sắc)',
      submittedAt: '2026-11-29T15:05:00.000Z',
    },
  ],
  guestbook: [
    {
      id: 'gb-seed-1',
      fullName: 'Võ Thành Tâm',
      unit: 'Hội Cựu chiến binh Phường Thủ Dầu Một, TP.HCM',
      type: 'SO_VANG',
      message:
        'Không gian Văn hóa Hồ Chí Minh trực tuyến rất trang trọng, giúp thế hệ trẻ Đất Thủ hiểu sâu sắc hơn về Bác và truyền thống quê hương.',
      submittedAt: '2026-11-28T07:50:00.000Z',
    },
    {
      id: 'gb-seed-2',
      fullName: 'Bùi Ngọc Hân',
      unit: 'Chi bộ Khu phố 5 · Phường Thủ Dầu Một, TP.HCM',
      type: 'DE_CU_GUONG_SANG',
      message:
        'Đề cử nhóm Bếp cơm 0 đồng thiện nguyện Khu phố 5 duy trì hơn 3 năm chăm lo bữa ăn sáng cho lao động nghèo.',
      submittedAt: '2026-11-30T11:30:00.000Z',
    },
  ],
  practiceTasks: SEED_PRACTICE_TASKS,
  citizenFeedback: SEED_SATISFACTION,
  localReports: SEED_LOCAL_REPORTS,
  hcm52Evaluations: [],
  qrScans: {
    MOT_CUA: { stationId: 'MOT_CUA', scans: 42, lastScannedAt: '2026-12-03T08:00:00.000Z' },
    TRAM_Y_TE: { stationId: 'TRAM_Y_TE', scans: 28, lastScannedAt: '2026-12-03T09:15:00.000Z' },
    TRUONG_HOC: { stationId: 'TRUONG_HOC', scans: 65, lastScannedAt: '2026-12-03T10:30:00.000Z' },
    KHU_PHO: { stationId: 'KHU_PHO', scans: 84, lastScannedAt: '2026-12-03T14:20:00.000Z' },
    TON_GIAO: { stationId: 'TON_GIAO', scans: 31, lastScannedAt: '2026-12-03T15:10:00.000Z' },
    DOANH_NGHIEP: { stationId: 'DOANH_NGHIEP', scans: 24, lastScannedAt: '2026-12-03T16:00:00.000Z' },
  },
  photoSubmissions: [],
};

function readStore(): CommunityStore {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
      fs.writeFileSync(DATA_FILE, JSON.stringify(SEED_DATA, null, 2), 'utf8');
      return JSON.parse(JSON.stringify(SEED_DATA));
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<CommunityStore>;
    return {
      contest: Array.isArray(parsed.contest) ? parsed.contest : SEED_DATA.contest,
      qd144: Array.isArray(parsed.qd144) ? parsed.qd144 : SEED_DATA.qd144,
      guestbook: Array.isArray(parsed.guestbook) ? parsed.guestbook : SEED_DATA.guestbook,
      practiceTasks: Array.isArray(parsed.practiceTasks) ? parsed.practiceTasks : SEED_PRACTICE_TASKS,
      citizenFeedback: Array.isArray(parsed.citizenFeedback) ? parsed.citizenFeedback : SEED_SATISFACTION,
      localReports: Array.isArray(parsed.localReports) && parsed.localReports.length > 0 ? parsed.localReports : SEED_LOCAL_REPORTS,
      hcm52Evaluations: Array.isArray(parsed.hcm52Evaluations) ? parsed.hcm52Evaluations : [],
      qrScans: parsed.qrScans && typeof parsed.qrScans === 'object' ? { ...SEED_DATA.qrScans, ...parsed.qrScans } : { ...SEED_DATA.qrScans },
      photoSubmissions: Array.isArray(parsed.photoSubmissions) ? parsed.photoSubmissions : [],
    };
  } catch {
    return JSON.parse(JSON.stringify(SEED_DATA));
  }
}

function writeStore(store: CommunityStore): void {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
}

function escapeCsv(val: unknown): string {
  const s = String(val ?? '').replace(/\r?\n/g, ' ');
  return `"${s.replace(/"/g, '""')}"`;
}

export function createCommunitySyncRouter(): Router {
  const router = Router();

  router.get('/summary', (_req, res) => {
    const store = readStore();
    const unitMap = new Map<
      string,
      { unit: string; contestCount: number; qd144Count: number; practiceCount: number; avgScore: number; totalScoreSum: number }
    >();

    for (const c of store.contest) {
      const key = c.unit || 'Nhân dân Phường Thủ Dầu Một';
      const cur = unitMap.get(key) || { unit: key, contestCount: 0, qd144Count: 0, practiceCount: 0, avgScore: 0, totalScoreSum: 0 };
      cur.contestCount += 1;
      cur.totalScoreSum += c.totalQuestions > 0 ? Math.round((c.score / c.totalQuestions) * 100) : 0;
      cur.avgScore = Math.round(cur.totalScoreSum / cur.contestCount);
      unitMap.set(key, cur);
    }

    for (const q of store.qd144) {
      const key = q.unit || 'Đảng viên Phường Thủ Dầu Một';
      const cur = unitMap.get(key) || { unit: key, contestCount: 0, qd144Count: 0, practiceCount: 0, avgScore: 0, totalScoreSum: 0 };
      cur.qd144Count += 1;
      unitMap.set(key, cur);
    }

    for (const p of store.practiceTasks) {
      const key = p.unit || 'Phường Thủ Dầu Một, TP.HCM';
      const cur = unitMap.get(key) || { unit: key, contestCount: 0, qd144Count: 0, practiceCount: 0, avgScore: 0, totalScoreSum: 0 };
      cur.practiceCount += 1;
      unitMap.set(key, cur);
    }

    const leaderboardByUnit = Array.from(unitMap.values()).sort(
      (a, b) => b.contestCount + b.qd144Count + b.practiceCount - (a.contestCount + a.qd144Count + a.practiceCount)
    );

    const avgSatisfaction =
      store.citizenFeedback.length > 0
        ? Number(
            (
              store.citizenFeedback.reduce((acc, item) => acc + Number(item.rating || 5), 0) /
              store.citizenFeedback.length
            ).toFixed(1)
          )
        : 5.0;

    res.json({
      totals: {
        contest: store.contest.length,
        qd144: store.qd144.length,
        guestbook: store.guestbook.length,
        practiceTasks: store.practiceTasks.length,
        practiceCompleted: store.practiceTasks.filter((t) => t.status === 'HOAN_THANH').length,
        citizenFeedback: store.citizenFeedback.length,
        avgSatisfaction,
        unitsParticipating: leaderboardByUnit.length,
      },
      leaderboardByUnit,
      contest: store.contest.slice(0, 50),
      qd144: store.qd144.slice(0, 50),
      guestbook: store.guestbook.slice(0, 50),
      practiceTasks: store.practiceTasks.slice(0, 80),
      citizenFeedback: store.citizenFeedback.slice(0, 50),
    });
  });

  router.post('/contest', (req, res) => {
    const { fullName, unit, score, totalQuestions, durationSeconds } = req.body || {};
    const store = readStore();
    const entry: ContestSubmission = {
      id: `ct-${Date.now()}`,
      fullName: String(fullName || 'Thí sinh Phường Thủ Dầu Một').trim(),
      unit: String(unit || 'Phường Thủ Dầu Một, TP. Hồ Chí Minh').trim(),
      score: Number(score || 0),
      totalQuestions: Number(totalQuestions || 20),
      durationSeconds: Number(durationSeconds || 0),
      submittedAt: new Date().toISOString(),
    };
    store.contest.unshift(entry);
    writeStore(store);
    res.status(201).json({ ok: true, entry });
  });

  router.post('/qd144', (req, res) => {
    const { fullName, unit, totalScore, maxScore, rankLabel } = req.body || {};
    const store = readStore();
    const entry: Qd144Submission = {
      id: `qd-${Date.now()}`,
      fullName: String(fullName || 'Đảng viên Phường Thủ Dầu Một').trim(),
      unit: String(unit || 'Phường Thủ Dầu Một, TP. Hồ Chí Minh').trim(),
      totalScore: Number(totalScore || 0),
      maxScore: Number(maxScore || 100),
      rankLabel: String(rankLabel || 'Hoàn thành tốt').trim(),
      submittedAt: new Date().toISOString(),
    };
    store.qd144.unshift(entry);
    writeStore(store);
    res.status(201).json({ ok: true, entry });
  });

  router.post('/guestbook', (req, res) => {
    const { fullName, unit, type, message } = req.body || {};
    const store = readStore();
    const entry: GuestbookSubmission = {
      id: `gb-${Date.now()}`,
      fullName: String(fullName || 'Công dân Phường Thủ Dầu Một').trim(),
      unit: String(unit || 'Phường Thủ Dầu Một, TP. Hồ Chí Minh').trim(),
      type: type === 'DE_CU_GUONG_SANG' ? 'DE_CU_GUONG_SANG' : 'SO_VANG',
      message: String(message || '').trim(),
      submittedAt: new Date().toISOString(),
    };
    store.guestbook.unshift(entry);
    writeStore(store);
    res.status(201).json({ ok: true, entry });
  });

  router.post('/practice-tasks', (req, res) => {
    const { fullName, unit, pillar, taskTitle, deliverable, authority, deadline } = req.body || {};
    const store = readStore();
    const validPillar = pillar === 'DOI_MOI' || pillar === 'CONG_VU' ? pillar : 'PHUC_VU_DAN';
    const entry: Directive07PracticeTask = {
      id: `p07-${Date.now()}`,
      fullName: String(fullName || 'Đảng viên / Công dân Phường Thủ Dầu Một').trim(),
      unit: String(unit || 'Phường Thủ Dầu Một, TP. Hồ Chí Minh').trim(),
      pillar: validPillar,
      taskTitle: String(taskTitle || '').trim(),
      deliverable: String(deliverable || 'Sản phẩm thực tế phục vụ nhân dân').trim(),
      authority: String(authority || 'Chi ủy / Bộ phận chuyên môn Phường Thủ Dầu Một').trim(),
      deadline: String(deadline || '31/12/2026').trim(),
      progress: 20,
      status: 'DANG_THUC_HIEN',
      submittedAt: new Date().toISOString(),
    };
    store.practiceTasks.unshift(entry);
    writeStore(store);
    res.status(201).json({ ok: true, entry });
  });

  router.patch('/practice-tasks/:id', (req, res) => {
    const { id } = req.params;
    const { progress } = req.body || {};
    const store = readStore();
    const found = store.practiceTasks.find((t) => t.id === id);
    if (!found) {
      res.status(404).json({ ok: false, error: 'Không tìm thấy việc làm thực hành.' });
      return;
    }
    const nextProgress = Math.max(0, Math.min(100, Number(progress ?? 100)));
    found.progress = nextProgress;
    found.status = nextProgress >= 100 ? 'HOAN_THANH' : 'DANG_THUC_HIEN';
    writeStore(store);
    res.json({ ok: true, entry: found });
  });

  router.post('/citizen-satisfaction', (req, res) => {
    const { citizenName, area, rating, category, comment } = req.body || {};
    const store = readStore();
    const entry: CitizenSatisfactionEntry = {
      id: `cs-${Date.now()}`,
      citizenName: String(citizenName || 'Người dân Phường Thủ Dầu Một').trim(),
      area: String(area || 'Phường Thủ Dầu Một, TP. Hồ Chí Minh').trim(),
      rating: Math.max(1, Math.min(5, Number(rating || 5))),
      category: String(category || 'Thái độ phục vụ & Đô thị văn minh').trim(),
      comment: String(comment || '').trim(),
      submittedAt: new Date().toISOString(),
    };
    store.citizenFeedback.unshift(entry);
    writeStore(store);
    res.status(201).json({ ok: true, entry });
  });

  // === BÀI VIẾT & BÁO CÁO ĐỊA PHƯƠNG (HOẠT ĐỘNG ĐỊA PHƯƠNG) ===
  router.get('/local-reports', (_req, res) => {
    const store = readStore();
    res.json({ ok: true, items: store.localReports });
  });

  router.post('/local-reports', requireApiRoles(...EDITOR_ROLES), (req, res) => {
    const {
      title,
      category,
      docNumber,
      issuedDate,
      unit,
      author,
      summary,
      content,
      attachmentUrl,
      coverImageUrl,
      status,
      pinned,
    } = req.body || {};
    if (!String(title || '').trim()) {
      res.status(400).json({ ok: false, error: 'Tiêu đề bài viết / báo cáo không được để trống.' });
      return;
    }
    const store = readStore();
    const entry: LocalReportEntry = {
      id: `lr-${Date.now()}`,
      title: String(title).trim(),
      category: String(category || 'BAI_VIET_THAM_LUAN').trim(),
      docNumber: String(docNumber || 'Tài liệu địa phương').trim(),
      issuedDate: String(issuedDate || new Date().toLocaleDateString('vi-VN')).trim(),
      unit: String(unit || 'Phường Thủ Dầu Một, TP. Hồ Chí Minh').trim(),
      author: String(author || 'Ban Biên tập Phường Thủ Dầu Một').trim(),
      summary: String(summary || '').trim(),
      content: String(content || summary || '').trim(),
      attachmentUrl: String(attachmentUrl || '').trim() || undefined,
      coverImageUrl: String(coverImageUrl || '').trim() || undefined,
      status: status === 'DRAFT' ? 'DRAFT' : 'PUBLISHED',
      pinned: Boolean(pinned),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    store.localReports.unshift(entry);
    writeStore(store);
    res.status(201).json({ ok: true, entry });
  });

  router.patch('/local-reports/:id', requireApiRoles(...EDITOR_ROLES), (req, res) => {
    const { id } = req.params;
    const body = req.body || {};
    const store = readStore();
    const found = store.localReports.find((item) => item.id === id);
    if (!found) {
      res.status(404).json({ ok: false, error: 'Không tìm thấy bài viết / báo cáo.' });
      return;
    }
    if (body.title !== undefined) found.title = String(body.title).trim() || found.title;
    if (body.category !== undefined) found.category = String(body.category).trim() || found.category;
    if (body.docNumber !== undefined) found.docNumber = String(body.docNumber).trim();
    if (body.issuedDate !== undefined) found.issuedDate = String(body.issuedDate).trim();
    if (body.unit !== undefined) found.unit = String(body.unit).trim();
    if (body.author !== undefined) found.author = String(body.author).trim();
    if (body.summary !== undefined) found.summary = String(body.summary).trim();
    if (body.content !== undefined) found.content = String(body.content).trim();
    if (body.attachmentUrl !== undefined) found.attachmentUrl = String(body.attachmentUrl || '').trim() || undefined;
    if (body.coverImageUrl !== undefined) found.coverImageUrl = String(body.coverImageUrl || '').trim() || undefined;
    if (body.status === 'DRAFT' || body.status === 'PUBLISHED') found.status = body.status;
    if (typeof body.pinned === 'boolean') found.pinned = body.pinned;
    found.updatedAt = new Date().toISOString();
    writeStore(store);
    res.json({ ok: true, entry: found });
  });

  router.delete('/local-reports/:id', requireApiRoles(...EDITOR_ROLES), (req, res) => {
    const { id } = req.params;
    const store = readStore();
    const next = store.localReports.filter((item) => item.id !== id);
    if (next.length === store.localReports.length) {
      res.status(404).json({ ok: false, error: 'Không tìm thấy bài viết / báo cáo.' });
      return;
    }
    store.localReports = next;
    writeStore(store);
    res.json({ ok: true });
  });

  // === UPLOAD TỆP TRỰC TIẾP (.DOCX, .PDF, .TXT, ẢNH) ===
  router.post('/upload-file', requireApiRoles(...EDITOR_ROLES), (req, res) => {
    const { fileName, base64Data, extractText } = req.body || {};
    const rawName = String(fileName || '').trim();
    const rawB64 = String(base64Data || '').trim();
    if (!rawName || !rawB64) {
      res.status(400).json({ ok: false, error: 'Thiếu tên tệp hoặc dữ liệu tải lên.' });
      return;
    }
    const ext = path.extname(rawName).toLowerCase();
    const allowed = ['.jpg', '.jpeg', '.png', '.webp', '.pdf', '.docx', '.doc', '.txt', '.xlsx'];
    if (!allowed.includes(ext)) {
      res.status(400).json({ ok: false, error: `Định dạng ${ext} chưa được hỗ trợ.` });
      return;
    }
    const cleanB64 = rawB64.includes(',') ? rawB64.split(',').pop() || '' : rawB64;
    const buf = Buffer.from(cleanB64, 'base64');
    if (buf.length > 18 * 1024 * 1024) {
      res.status(413).json({ ok: false, error: 'Dung lượng tệp vượt quá giới hạn 18MB.' });
      return;
    }
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    const baseSlug = path
      .basename(rawName, ext)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'tai-lieu';
    const savedName = `${Date.now()}-${baseSlug}${ext}`;
    fs.writeFileSync(path.join(UPLOADS_DIR, savedName), buf);

    let extractedText = '';
    if (extractText) {
      if (ext === '.txt') {
        extractedText = buf.toString('utf8').trim();
      } else if (ext === '.docx') {
        extractedText = extractTextFromDocxBuffer(buf);
      }
    }

    res.status(201).json({
      ok: true,
      url: `/uploads/${savedName}`,
      fileName: rawName,
      size: buf.length,
      extractedText,
    });
  });

  // === QUẢN LÝ MENU & CHUYÊN MỤC ĐỘNG ===
  router.get('/site-navigation', (_req, res) => {
    res.json({ ok: true, config: readSiteNav() });
  });

  router.put('/site-navigation', requireApiRoles(...EDITOR_ROLES), (req, res) => {
    const { menuGroups, reportCategories } = req.body || {};
    const cur = readSiteNav();
    const next: SiteNavigationConfig = {
      menuGroups: Array.isArray(menuGroups) && menuGroups.length > 0 ? menuGroups : cur.menuGroups,
      reportCategories:
        Array.isArray(reportCategories) && reportCategories.length > 0
          ? reportCategories
          : cur.reportCategories,
      updatedAt: new Date().toISOString(),
    };
    writeSiteNav(next);
    res.json({ ok: true, config: next });
  });

  router.post('/site-navigation/reset', requireApiRoles(...EDITOR_ROLES), (_req, res) => {
    const fresh: SiteNavigationConfig = {
      ...JSON.parse(JSON.stringify(DEFAULT_SITE_NAVIGATION)),
      updatedAt: new Date().toISOString(),
    };
    writeSiteNav(fresh);
    res.json({ ok: true, config: fresh });
  });

  // === TRỢ LÝ AI GỢI Ý MÔ HÌNH HỌC TẬP & THỰC HÀNH THEO BÁC (THAM KHẢO) ===
  router.post('/suggest-model', async (req, res) => {
    const { problem, unitType, targetGroup, scope } = req.body || {};
    const q = String(problem || '').trim();
    if (!q) {
      res.status(400).json({ ok: false, error: 'Vui lòng nhập vấn đề thực tiễn hoặc câu hỏi cần gợi ý mô hình.' });
      return;
    }

    const normalized = q.toLowerCase();
    const unitLabelMap: Record<string, string> = {
      KHU_PHO: 'Chi bộ / Khu phố',
      CO_QUAN_UBND: 'Cơ quan hành chính / Bộ phận Một cửa UBND Phường',
      TRUONG_HOC: 'Trường học / Chi đoàn Giáo viên – Học sinh',
      DOAN_THE: 'MTTQ & Các Đoàn thể (Đoàn TN, Hội LHPN, Hội CCB)',
      TON_GIAO: 'Cơ sở tôn giáo / Tín ngưỡng trên địa bàn',
      DOANH_NGHIEP: 'Doanh nghiệp / Khu nhà trọ công nhân',
    };
    const unitLabel = unitLabelMap[String(unitType)] || 'Chi bộ / Đơn vị tại Phường Thủ Dầu Một, TP. Hồ Chí Minh';

    interface SuggestedModel {
      id: string;
      modelName: string;
      pillar: 'DOI_MOI' | 'CONG_VU' | 'PHUC_VU_DAN';
      matchReason: string;
      legalBasis: string[];
      hcmQuote: string;
      sixRoBlueprint: {
        roNguoi: string;
        roViec: string;
        roThoiGian: string;
        roTrachNhiem: string;
        roSanPham: string;
        roThamQuyen: string;
      };
      thamSauRoadmap: {
        tri: string;
        tinh: string;
        hanh: string;
      };
    }

    // Truy xuất Top 3 mô hình tiêu biểu từ Bộ não Tri thức Liên đơn vị làm ngữ cảnh RAG
    const retrievedBrainModels = retrieveRelevantModels(q, String(unitType || ''), 3);
    const brainContextText = formatModelsForAiContext(retrievedBrainModels);
    const inspiredByModels = retrievedBrainModels.map((m) => ({
      id: m.id,
      name: m.name,
      originUnit: m.originUnit,
      sectorLabel: m.sectorLabel,
      locality: m.locality,
    }));

    // 1. Try Gemini multi-model chain if API key is configured on server
    const apiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
    if (apiKey) {
      try {
        const prompt = `Bạn là Trợ lý AI tham vấn xây dựng mô hình Học tập và Thực hành theo tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh tại Phường Thủ Dầu Một, Thành phố Hồ Chí Minh.
Căn cứ bắt buộc:
- Chỉ thị 07-CT/TW (13/7/2026) về chuyển mạnh từ "học tập" sang "thực hành thường xuyên, thực chất", bổ sung "Phương pháp Hồ Chí Minh".
- Chỉ thị 21-CT/TU (22/8/2026) & 6 tiêu chuẩn chất lượng Không gian Văn hóa Hồ Chí Minh theo triết lý "Thấm sâu: Tri -> Tình -> Hành".
- Kế hoạch 138-KH/TU (06/10/2026) & phương châm "6 Rõ" (Rõ người, Rõ việc, Rõ thời gian, Rõ trách nhiệm, Rõ sản phẩm, Rõ thẩm quyền).
- Quy định 144-QĐ/TW (09/5/2024), Quy định 207-QĐ/TW (26/7/2026), quy tắc công vụ "4 Xin – 4 Luôn".
- Lưu ý địa danh chính thức: Phường Thủ Dầu Một, Thành phố Hồ Chí Minh. Không nhắc đến nhân vật Nguyễn Thị Ba.

BỘ NÃO TRI THỨC — CÁC MÔ HÌNH TIÊU BIỂU TỪ CÁC ĐƠN VỊ KHÁC (hãy kế thừa, kết hợp sáng tạo và nêu rõ trong matchReason bạn đã tham khảo kinh nghiệm từ đơn vị nào):
${brainContextText}

Đề bài người dùng đặt ra:
- Vấn đề / Câu hỏi: "${q}"
- Loại hình đơn vị: ${unitLabel}
- Đối tượng thụ hưởng: ${String(targetGroup || 'Nhân dân Phường Thủ Dầu Một')}
- Điều kiện / Trọng tâm: ${String(scope || 'Linh hoạt, thực chất, dễ nhân rộng')}

Hãy trả về DUY NHẤT JSON hợp lệ (không markdown) theo cấu trúc:
{
  "analysis": "Nhận định ngắn 2 câu về vấn đề và cách kế thừa kinh nghiệm từ các đơn vị tiêu biểu áp dụng cho Phường Thủ Dầu Một",
  "suggestions": [
    {
      "id": "ai-1",
      "modelName": "Tên mô hình ngắn gọn, ấn tượng",
      "pillar": "DOI_MOI" | "CONG_VU" | "PHUC_VU_DAN",
      "matchReason": "Giải thích vì sao mô hình này giải quyết đúng vấn đề và kế thừa điểm sáng nào từ đơn vị bạn",
      "legalBasis": ["Chỉ thị 07-CT/TW...", "Quy định 144-QĐ/TW..."],
      "hcmQuote": "Lời dạy chính thống của Bác Hồ phù hợp",
      "sixRoBlueprint": {
        "roNguoi": "...",
        "roViec": "...",
        "roThoiGian": "...",
        "roTrachNhiem": "...",
        "roSanPham": "...",
        "roThamQuyen": "..."
      },
      "thamSauRoadmap": {
        "tri": "...",
        "tinh": "...",
        "hanh": "..."
      }
    }
  ]
}
Trả về đúng 2 mô hình chất lượng nhất, mang tính tham khảo thực tế cao, được bản địa hóa cho Phường Thủ Dầu Một.`;

        const modelChain = ['gemini-3.1-flash-lite', 'gemini-2.5-flash'];
        for (const modelName of modelChain) {
          try {
            const geminiRes = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`,
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal: AbortSignal.timeout(9000),
                body: JSON.stringify({
                  contents: [{ parts: [{ text: prompt }] }],
                  generationConfig: { temperature: 0.4, maxOutputTokens: 1300, responseMimeType: 'application/json' },
                }),
              }
            );
            if (!geminiRes.ok) continue;
            const rawJson = await geminiRes.json();
            const rawText = String(rawJson?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
            const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
            const firstBrace = cleaned.indexOf('{');
            const lastBrace = cleaned.lastIndexOf('}');
            const jsonStr = firstBrace !== -1 && lastBrace > firstBrace ? cleaned.slice(firstBrace, lastBrace + 1) : cleaned;
            const parsed = JSON.parse(jsonStr);
            if (Array.isArray(parsed?.suggestions) && parsed.suggestions.length > 0) {
              res.json({
                ok: true,
                engine: 'GEMINI_AI',
                model: modelName,
                inspiredByModels,
                analysis: String(parsed.analysis || ''),
                suggestions: parsed.suggestions as SuggestedModel[],
                disclaimer:
                  'Nội dung do Trợ lý AI tổng hợp từ Bộ não Tri thức Liên đơn vị, căn cứ Chỉ thị 07-CT/TW, Chỉ thị 21-CT/TU, Quy định 144-QĐ/TW và Kỷ yếu TP.HCM (12/2026), mang tính chất tham khảo. Đề nghị Chi bộ/Đơn vị thảo luận, điều chỉnh phù hợp thực tế địa phương.',
              });
              return;
            }
          } catch {
            // Try next model in chain
          }
        }
      } catch {
        // Fallback to curated knowledge reasoning engine below
      }
    }

    // 2. Smart Grounded Knowledge Reasoning Engine (always available, zero-latency)
    const catalog: Array<{
      keywords: string[];
      unitTypes: string[];
      model: SuggestedModel;
    }> = [
      {
        keywords: ['số', 'vneid', 'dịch vụ công', 'trực tuyến', 'cao tuổi', 'tiểu thương', 'công nghệ', 'qr', 'mạng'],
        unitTypes: ['KHU_PHO', 'DOAN_THE', 'DOANH_NGHIEP'],
        model: {
          id: 'kb-digital-cafe',
          modelName: 'Trạm Cà phê số — “Bình dân học vụ số 4.0” gắn mã QR KGVH',
          pillar: 'DOI_MOI',
          matchReason: `Giải quyết trực tiếp bài toán hỗ trợ chuyển đổi số và tiếp cận dịch vụ công tại ${unitLabel}, biến chủ trương thành hành động “cầm tay chỉ việc” gần dân.`,
          legalBasis: [
            'Chỉ thị 07-CT/TW (13/7/2026) — Phương pháp Hồ Chí Minh bám sát thực tiễn',
            'Kế hoạch 138-KH/TU (06/10/2026) — Nhân rộng mô hình hay TP.HCM',
            'Chỉ thị 21-CT/TU (22/8/2026) — Kết nối KGVH vật thể & không gian số',
          ],
          hcmQuote: '“Một dân tộc dốt là một dân tộc yếu” — tiếp nối tinh thần Bình dân học vụ năm 1945 trong kỷ nguyên chuyển đổi số.',
          sixRoBlueprint: {
            roNguoi: 'Đoàn viên thanh niên & Tổ Công nghệ số cộng đồng tại khu phố/đơn vị',
            roViec: 'Trực hỗ trợ cài đặt VNeID, nộp hồ sơ dịch vụ công trực tuyến, phòng chống lừa đảo mạng và hướng dẫn quét mã QR đọc chuyện Bác Hồ',
            roThoiGian: 'Sáng thứ Bảy hằng tuần (07h30 – 10h30) hoặc khung giờ ngoài giờ hành chính',
            roTrachNhiem: 'Bí thư Chi đoàn và Tổ trưởng Tổ công nghệ số trực tiếp điều phối, ghi nhận lượt hỗ trợ',
            roSanPham: 'Hỗ trợ thành thạo tối thiểu 40 lượt người dân/tháng; 100% điểm trực có bảng mã QR KGVH',
            roThamQuyen: 'Chi ủy Chi bộ phối hợp UBND Phường & Đoàn Thanh niên Phường Thủ Dầu Một',
          },
          thamSauRoadmap: {
            tri: 'Tuyên truyền ý nghĩa phong trào Bình dân học vụ của Bác gắn với chuyển đổi số phục vụ dân.',
            tinh: 'Tạo không khí thân thiện bên ly trà/cà phê sáng, kiên nhẫn lắng nghe người cao tuổi và người lao động.',
            hanh: 'Cầm tay chỉ việc hoàn tất hồ sơ trực tuyến ngay tại chỗ và đo lường sự hài lòng qua QR.',
          },
        },
      },
      {
        keywords: ['một cửa', 'hành chính', 'công vụ', 'hồ sơ', 'cán bộ', 'thái độ', 'họp', 'chậm', 'phiền hà', 'cải cách', 'chứng thực'],
        unitTypes: ['CO_QUAN_UBND'],
        model: {
          id: 'kb-4xin-4luon',
          modelName: 'Bộ phận Một cửa kiểu mẫu “4 Xin – 4 Luôn” & Số hóa song hành chứng thực',
          pillar: 'CONG_VU',
          matchReason: `Tác động trực tiếp đến kỷ luật thực thi, đạo đức công vụ và sự hài lòng của người dân tại ${unitLabel} theo đúng tinh thần Chỉ thị 07-CT/TW.`,
          legalBasis: [
            'Chỉ thị 07-CT/TW (13/7/2026) — Đạo đức công vụ, lấy sự hài lòng Nhân dân làm thước đo',
            'Quy định 144-QĐ/TW (09/5/2024) & Quy định 207-QĐ/TW (26/7/2026)',
            'Tham luận Đảng ủy UBND TP.HCM & Sở Nội vụ (Kỷ yếu 12/2026)',
          ],
          hcmQuote: '“Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.”',
          sixRoBlueprint: {
            roNguoi: 'Công chức Bộ phận Một cửa và lãnh đạo phụ trách lĩnh vực',
            roViec: 'Thực hành chuẩn giao tiếp “4 Xin – 4 Luôn”, số hóa song hành khi chứng thực và hỗ trợ trả kết quả tận nhà cho người yếu thế',
            roThoiGian: 'Thực hiện thường xuyên hằng ngày, tự soi kiểm điểm hằng tuần và báo cáo cuối tháng',
            roTrachNhiem: 'Người đứng đầu chịu trách nhiệm liên đới nếu để hồ sơ trễ hạn hoặc phát sinh phản ánh thái độ',
            roSanPham: 'Rút ngắn 30% thời gian chờ; 100% hồ sơ đúng/trước hạn; chỉ số hài lòng đạt từ 4.9/5 sao',
            roThamQuyen: 'Lãnh đạo UBND Phường Thủ Dầu Một & Chi bộ Cơ quan UBND Phường',
          },
          thamSauRoadmap: {
            tri: 'Quán triệt sâu sắc tư tưởng “cán bộ là công bộc của dân” và nguyên tắc phân công 6 Rõ.',
            tinh: 'Nuôi dưỡng nụ cười, thái độ nhẹ nhàng, thấu cảm với khó khăn của người dân khi đi làm giấy tờ.',
            hanh: 'Công khai mã QR chấm điểm hài lòng ngay tại quầy và tiếp nhận trả hồ sơ tận nhà cho người cao tuổi.',
          },
        },
      },
      {
        keywords: ['an sinh', 'nghèo', 'yếu thế', 'từ thiện', 'bếp cơm', 'y tế', 'xe lăn', 'hỗ trợ', 'giúp đỡ', 'cộng đồng'],
        unitTypes: ['KHU_PHO', 'DOAN_THE', 'TON_GIAO'],
        model: {
          id: 'kb-nhan-ai',
          modelName: '“Bản đồ Nhân ái” & Ngân hàng Thiết bị Y tế Cộng đồng 0 đồng',
          pillar: 'PHUC_VU_DAN',
          matchReason: `Chuyển hóa lòng nhân ái của Bác Hồ thành mạng lưới an sinh minh bạch, chăm lo đúng đối tượng cần giúp đỡ tại ${unitLabel}.`,
          legalBasis: [
            'Chỉ thị 07-CT/TW (13/7/2026) — Thực hành thực chất vì hạnh phúc Nhân dân',
            'Nghị quyết 09-NQ/TW (19/5/2026) — Xây dựng con người Việt Nam nghĩa tình',
            'Kinh nghiệm thực tiễn các phường/xã TP.HCM (Kỷ yếu 12/2026)',
          ],
          hcmQuote: '“Nếu nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì.”',
          sixRoBlueprint: {
            roNguoi: 'Ban Công tác Mặt trận, Hội Chữ thập đỏ, Hội Phụ nữ và Chi bộ Khu phố',
            roViec: 'Lập danh sách số hóa hộ khó khăn (“Bản đồ nhân ái”), kết nối Bếp cơm 0 đồng và xây dựng tủ thiết bị y tế (xe lăn, máy đo huyết áp) cho mượn miễn phí',
            roThoiGian: 'Rà soát cập nhật hằng tháng; trao hỗ trợ kịp thời trong 48 giờ khi phát sinh hoàn cảnh đột xuất',
            roTrachNhiem: 'Trưởng Ban Công tác Mặt trận chịu trách nhiệm công khai, minh bạch nguồn vận động xã hội hóa',
            roSanPham: 'Tủ thiết bị y tế tối thiểu 10 dụng cụ dùng chung; chăm lo 100% hộ đặc biệt khó khăn không bị bỏ sót',
            roThamQuyen: 'Ủy ban MTTQ Việt Nam Phường Thủ Dầu Một & Chi ủy Khu phố',
          },
          thamSauRoadmap: {
            tri: 'Học tập tình thương yêu đồng bào sâu sắc của Bác qua các mẩu chuyện “Đêm giao thừa thăm gia đình nghèo”.',
            tinh: 'Khơi dậy tinh thần lá lành đùm lá rách, kết nối mạnh thường quân và người dân khu phố.',
            hanh: 'Duy trì đều đặn suất ăn nghĩa tình và cho mượn thiết bị y tế miễn phí có sổ theo dõi minh bạch.',
          },
        },
      },
      {
        keywords: ['môi trường', 'rác', 'hẻm', 'xanh', 'sạch', 'đô thị', 'cây xanh', 'văn minh', 'ngập'],
        unitTypes: ['KHU_PHO', 'DOAN_THE'],
        model: {
          id: 'kb-60-phut',
          modelName: 'Phong trào “60 phút vì cộng đồng” — Tuyến hẻm Sáng · Xanh · Sạch · Đẹp gắn mã QR lời Bác',
          pillar: 'PHUC_VU_DAN',
          matchReason: `Phát huy tinh thần nêu gương trực tiếp của cán bộ, đảng viên cùng Nhân dân tạo chuyển biến cảnh quan rõ rệt tại ${unitLabel}.`,
          legalBasis: [
            'Chỉ thị 07-CT/TW (13/7/2026) — Nêu gương đi đầu, nói đi đôi với làm',
            'Chỉ thị 21-CT/TU (22/8/2026) — Xây dựng KGVH Hồ Chí Minh gắn với đời sống khu dân cư',
          ],
          hcmQuote: '“Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền.”',
          sixRoBlueprint: {
            roNguoi: 'Đảng viên Chi bộ, Đoàn viên, Hội viên và các hộ dân mặt tiền tuyến hẻm',
            roViec: 'Dành 60 phút sáng thứ Bảy hằng tuần tổng vệ sinh, xóa điểm rác tự phát, trồng hoa và lắp bảng trích lời Bác có mã QR',
            roThoiGian: '06h30 – 07h30 sáng thứ Bảy hằng tuần, đánh giá kết quả mỗi cuối tháng',
            roTrachNhiem: 'Bí thư Chi bộ và Trưởng Khu phố trực tiếp tham gia cùng bà con, không chỉ đạo trên giấy',
            roSanPham: 'Hình thành tối thiểu 02 tuyến hẻm kiểu mẫu không rác thải, 100% hộ phân loại rác tại nguồn',
            roThamQuyen: 'Chi ủy Chi bộ Khu phố & UBND Phường Thủ Dầu Một',
          },
          thamSauRoadmap: {
            tri: 'Tuyên truyền lời Bác về “Tết trồng cây” và nếp sống văn minh, giữ gìn vệ sinh chung.',
            tinh: 'Tạo niềm tự hào chung khi cán bộ và hàng xóm cùng chung tay làm đẹp chính con hẻm nhà mình.',
            hanh: 'Duy trì đều đặn 60 phút cuối tuần, nhân rộng từ 1 tuyến hẻm sang toàn khu phố.',
          },
        },
      },
      {
        keywords: ['trường', 'học sinh', 'thiếu nhi', 'giáo viên', 'thanh niên', 'chào cờ', 'đoàn', 'đội', 'giáo dục', 'đọc sách'],
        unitTypes: ['TRUONG_HOC', 'DOAN_THE'],
        model: {
          id: 'kb-school-story',
          modelName: 'Không gian “5 Điều Bác Hồ Dạy” tương tác số & Hành trình về nguồn Đất Thủ 3D',
          pillar: 'DOI_MOI',
          matchReason: `Đổi mới phương pháp giáo dục truyền thống cho thế hệ trẻ tại ${unitLabel}, giúp học sinh tiếp cận lịch sử sinh động thay vì nghe đọc thuộc lòng.`,
          legalBasis: [
            'Chỉ thị 21-CT/TU (22/8/2026) — Tiêu chuẩn KGVH Hồ Chí Minh trong trường học',
            'Tham luận Bảo tàng Hồ Chí Minh Chi nhánh TP.HCM (Kỷ yếu 12/2026)',
          ],
          hcmQuote: '“Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.”',
          sixRoBlueprint: {
            roNguoi: 'Ban Giám hiệu, Tổng phụ trách Đội / Bí thư Chi đoàn và giáo viên chủ nhiệm',
            roViec: 'Tổ chức 10 phút kể chuyện học Bác đầu tuần kết hợp quét QR tham quan 3D Nhà Truyền thống Phường Thủ Dầu Một & thi trắc nghiệm trực tuyến',
            roThoiGian: 'Sáng thứ Hai hằng tuần và đợt cao điểm tháng 5 (sinh nhật Bác), tháng 12',
            roTrachNhiem: 'Chi bộ nhà trường định hướng chủ đề, Đoàn/Đội theo dõi sổ việc tốt của từng lớp',
            roSanPham: '100% lớp có góc đọc sách mã QR; tổ chức ít nhất 02 đợt hội thi trực tuyến tìm hiểu lời Bác/năm học',
            roThamQuyen: 'Chi bộ & Ban Giám hiệu nhà trường phối hợp Đoàn Phường Thủ Dầu Một',
          },
          thamSauRoadmap: {
            tri: 'Giúp học sinh hiểu 5 Điều Bác Hồ dạy và lịch sử quê hương Đất Thủ bằng hình ảnh, 3D VR và trò chơi trắc nghiệm.',
            tinh: 'Khơi gợi cảm xúc tự hào qua các câu chuyện bình dị về tình yêu Bác dành cho thiếu nhi.',
            hanh: 'Mỗi học sinh thực hiện 01 việc tốt hằng tuần (nhặt rác, giúp bạn, lễ phép, tiết kiệm).',
          },
        },
      },
      {
        keywords: ['tôn giáo', 'chùa', 'phật', 'nhà thờ', 'miếu', 'tín ngưỡng', 'hội khánh', 'đạo'],
        unitTypes: ['TON_GIAO'],
        model: {
          id: 'kb-religion-hoikhanh',
          modelName: 'KGVH Hồ Chí Minh tại cơ sở tôn giáo “Tốt đời, đẹp đạo” — Phát huy dấu ấn Tổ đình Chùa Hội Khánh',
          pillar: 'PHUC_VU_DAN',
          matchReason: `Phát huy bản sắc đặc thù của Phường Thủ Dầu Một, TP.HCM trong việc gắn giá trị đạo đức Hồ Chí Minh với tinh thần từ bi, bác ái tại ${unitLabel}.`,
          legalBasis: [
            'Chỉ thị 21-CT/TU (22/8/2026) — Mở rộng KGVH trong các cơ sở tôn giáo',
            'Tham luận Sở Dân tộc & Tôn giáo TP.HCM (Kỷ yếu 12/2026)',
          ],
          hcmQuote: '“Tôn chỉ mục đích của đạo Phật nhằm xây dựng cuộc đời thuần mỹ, chí thiện, bình đẳng, yên vui và no ấm.”',
          sixRoBlueprint: {
            roNguoi: 'Ủy ban MTTQ Phường phối hợp Ban Trị sự / Trụ trì cơ sở tôn giáo',
            roViec: 'Trưng bày trang trọng di ảnh, lời Bác dạy gắn với tủ sách nhân ái, bảng mã QR thuyết minh di tích và chương trình thiện nguyện định kỳ',
            roThoiGian: 'Duy trì thường xuyên, cao điểm vào các dịp lễ lớn (Phật Đản, Vu Lan, Tết Nguyên đán, 19/5)',
            roTrachNhiem: 'Ủy ban MTTQ Phường hỗ trợ tư liệu chính thống, cơ sở tôn giáo chủ trì vận hành không gian',
            roSanPham: 'Không gian trưng bày đạt chuẩn 6 tiêu chuẩn Chỉ thị 21; tổ chức tối thiểu 02 đợt an sinh/quý',
            roThamQuyen: 'Ủy ban MTTQ Việt Nam Phường Thủ Dầu Một & Ban Quản trị cơ sở tôn giáo',
          },
          thamSauRoadmap: {
            tri: 'Lan tỏa tư tưởng đại đoàn kết dân tộc và những lời dạy sâu sắc của Bác về tôn giáo, đạo đức.',
            tinh: 'Tạo không gian thanh tịnh, trang trọng, gần gũi cho Phật tử, đồng bào có đạo và du khách.',
            hanh: 'Gắn kết hoạt động tâm linh với phát cơm/nước miễn phí, học bổng và chăm lo người yếu thế.',
          },
        },
      },
      {
        keywords: ['chi bộ', 'đảng viên', 'dân vận', 'lắng nghe', 'đối thoại', 'kiến nghị', 'sinh hoạt', 'nêu gương', '144'],
        unitTypes: ['KHU_PHO', 'CO_QUAN_UBND'],
        model: {
          id: 'kb-cafe-dan-noi',
          modelName: '“Cà phê sáng với Nhân dân” & Sinh hoạt Chi bộ 60 phút giải quyết việc dân sinh theo 6 Rõ',
          pillar: 'CONG_VU',
          matchReason: `Khắc phục sinh hoạt Chi bộ khô khan, tăng cường lắng nghe tiếng nói cơ sở và gắn trách nhiệm nêu gương tại ${unitLabel}.`,
          legalBasis: [
            'Chỉ thị 07-CT/TW (13/7/2026) & Quy định 144-QĐ/TW (09/5/2024)',
            'Tham luận Ủy ban MTTQ TP.HCM & các phường/xã (Kỷ yếu 12/2026)',
          ],
          hcmQuote: '“Dân vận khéo thì việc gì cũng thành công.” — Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm.',
          sixRoBlueprint: {
            roNguoi: 'Cấp ủy Chi bộ, lãnh đạo Phường phụ trách địa bàn và Trưởng Khu phố',
            roViec: 'Tổ chức gặp gỡ cởi mở “Cà phê sáng với Nhân dân” tiếp nhận kiến nghị và đưa thẳng vào nội dung sinh hoạt Chi bộ phân công xử lý 6 Rõ',
            roThoiGian: 'Định kỳ 01 lần/tháng; phản hồi kết quả xử lý công khai trong vòng 07 ngày',
            roTrachNhiem: 'Bí thư Chi bộ chủ trì theo dõi tiến độ từng kiến nghị đến khi giải quyết xong',
            roSanPham: '100% kiến nghị thuộc thẩm quyền Phường được lập phiếu 6 Rõ và công khai tiến độ cho bà con',
            roThamQuyen: 'Thường trực Đảng ủy, UBND Phường Thủ Dầu Một & Chi ủy Khu phố',
          },
          thamSauRoadmap: {
            tri: 'Thấm nhuần Phương pháp Hồ Chí Minh: “Không điều tra, không có quyền nói”, nói ngắn gọn, trọng tâm.',
            tinh: 'Xóa bỏ khoảng cách hành chính, lắng nghe chân tình bên tách cà phê sáng cùng bà con.',
            hanh: 'Biến từng góp ý của người dân thành phần việc cụ thể có người chịu trách nhiệm và thời hạn rõ ràng.',
          },
        },
      },
    ];

    // Score each candidate based on keyword matches + unitType match
    const scored = catalog.map((entry) => {
      let score = 0;
      for (const kw of entry.keywords) {
        if (normalized.includes(kw)) score += 3;
      }
      if (entry.unitTypes.includes(String(unitType))) score += 2;
      if (scope === 'CHUYEN_DOI_SO' && entry.model.pillar === 'DOI_MOI') score += 2;
      if (scope === 'KHONG_DONG' && entry.model.pillar === 'PHUC_VU_DAN') score += 2;
      return { entry, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const top2 = scored.slice(0, 2).map((s) => s.entry.model);

    res.json({
      ok: true,
      engine: 'KNOWLEDGE_ADVISOR',
      inspiredByModels,
      analysis: `Căn cứ vấn đề thực tiễn bạn đặt ra tại ${unitLabel}, hệ thống đối chiếu Bộ não Tri thức Liên đơn vị, Chỉ thị 07-CT/TW (13/7/2026), Chỉ thị 21-CT/TU (22/8/2026), Quy định 144-QĐ/TW và Kỷ yếu Hội thảo TP.HCM (12/2026) để đề xuất 02 mô hình khả thi theo phương châm “6 Rõ” và triết lý “Thấm sâu: Tri → Tình → Hành”.`,
      suggestions: top2,
      disclaimer:
        'Các mô hình trên mang tính chất gợi ý tham khảo dựa trên hệ thống văn bản chỉ đạo 2026 và thực tiễn TP. Hồ Chí Minh. Đề nghị Chi bộ/Đơn vị thảo luận, điều chỉnh chỉ tiêu và cách làm phù hợp điều kiện cụ thể tại Phường Thủ Dầu Một.',
    });
  });

  router.get('/export-csv', (_req, res) => {
    const store = readStore();
    const rows: string[] = [];
    rows.push(
      ['Phân hệ', 'Họ và tên', 'Chi bộ / Đơn vị / Khu phố', 'Kết quả / Tiến độ', 'Sản phẩm / Ghi chú', 'Thời gian'].map(escapeCsv).join(',')
    );

    for (const p of store.practiceTasks) {
      rows.push(
        [
          'Thực hành Chỉ thị 07 (6 Rõ)',
          p.fullName,
          p.unit,
          `${p.progress}% (${p.status === 'HOAN_THANH' ? 'Hoàn thành' : 'Đang thực hiện'})`,
          `${p.taskTitle} | Sản phẩm: ${p.deliverable}${p.authority ? ` | Thẩm quyền: ${p.authority}` : ''} (Hạn: ${p.deadline})`,
          p.submittedAt,
        ]
          .map(escapeCsv)
          .join(',')
      );
    }

    for (const s of store.citizenFeedback) {
      rows.push(
        [
          'Đánh giá hài lòng Nhân dân (CT07)',
          s.citizenName,
          s.area,
          `${s.rating}/5 sao`,
          `[${s.category}] ${s.comment}`,
          s.submittedAt,
        ]
          .map(escapeCsv)
          .join(',')
      );
    }

    for (const c of store.contest) {
      rows.push(
        [
          'Hội thi trực tuyến',
          c.fullName,
          c.unit,
          `${c.score}/${c.totalQuestions} câu`,
          `Thời gian làm bài: ${c.durationSeconds} giây`,
          c.submittedAt,
        ]
          .map(escapeCsv)
          .join(',')
      );
    }

    for (const q of store.qd144) {
      rows.push(
        [
          'Tự soi Nêu gương (QĐ 144 & CT07)',
          q.fullName,
          q.unit,
          `${q.totalScore}/${q.maxScore} điểm`,
          q.rankLabel,
          q.submittedAt,
        ]
          .map(escapeCsv)
          .join(',')
      );
    }

    for (const g of store.guestbook) {
      rows.push(
        [
          g.type === 'DE_CU_GUONG_SANG' ? 'Đề cử Gương sáng' : 'Sổ vàng lưu bút',
          g.fullName,
          g.unit,
          'Đã tiếp nhận',
          g.message,
          g.submittedAt,
        ]
          .map(escapeCsv)
          .join(',')
      );
    }

    const csv = '\uFEFF' + rows.join('\r\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="bao-cao-thuc-hanh-chi-thi-07-phuong-thu-dau-mot.csv"'
    );
    res.send(csv);
  });

  // =========================================================================
  // ĐỢT 2A: PHIẾU THẨM ĐỊNH 5 NHÓM - 20 NỘI DUNG - 52 TIÊU CHÍ TP.HCM (THANG 5)
  // =========================================================================
  router.get('/hcm52-evaluations', (_req, res) => {
    const store = readStore();
    res.json({ ok: true, items: store.hcm52Evaluations });
  });

  router.post('/hcm52-evaluations', (req, res) => {
    const body = req.body as Partial<Hcm52EvaluationEntry>;
    const unit = String(body.unit || '').trim();
    if (!unit) return res.status(400).json({ ok: false, error: 'Thiếu tên đơn vị đánh giá.' });

    const store = readStore();
    const entry: Hcm52EvaluationEntry = {
      id: body.id || `eval52-${Date.now()}`,
      unit,
      evaluatorName: String(body.evaluatorName || 'Cán bộ tự đánh giá').trim(),
      evaluatorRole: String(body.evaluatorRole || 'Chi bộ / Cơ quan').trim(),
      scores: body.scores && typeof body.scores === 'object' ? body.scores : {},
      evidenceNotes: body.evidenceNotes && typeof body.evidenceNotes === 'object' ? body.evidenceNotes : {},
      evidenceImages: Array.isArray(body.evidenceImages) ? body.evidenceImages.slice(0, 6) : [],
      weightedScore: Number(body.weightedScore || 0),
      minScore: Number(body.minScore || 0),
      accuracyScore: Number(body.accuracyScore || 0),
      passedExemplary: Boolean(body.passedExemplary),
      rankLabel: String(body.rankLabel || 'Chưa đạt chuẩn'),
      updatedAt: new Date().toISOString(),
    };

    const idx = store.hcm52Evaluations.findIndex((e) => e.unit === unit);
    if (idx >= 0) {
      store.hcm52Evaluations[idx] = entry;
    } else {
      store.hcm52Evaluations.unshift(entry);
    }
    writeStore(store);
    res.json({ ok: true, entry });
  });

  // =========================================================================
  // ĐỢT 2B: BỘ ĐẾM LƯỢT QUÉT TRẠM QR ĐIỂM CHẠM 6 LOẠI HÌNH THIẾT CHẾ
  // =========================================================================
  router.get('/qr-scans', (_req, res) => {
    const store = readStore();
    res.json({ ok: true, scans: store.qrScans });
  });

  router.post('/qr-scans/hit', (req, res) => {
    const stationId = String(req.body?.stationId || '').trim().toUpperCase();
    if (!stationId) return res.status(400).json({ ok: false, error: 'Thiếu mã trạm QR.' });

    const store = readStore();
    const current = store.qrScans[stationId] || { stationId, scans: 0, lastScannedAt: '' };
    store.qrScans[stationId] = {
      stationId,
      scans: current.scans + 1,
      lastScannedAt: new Date().toISOString(),
    };
    writeStore(store);
    res.json({ ok: true, record: store.qrScans[stationId], scans: store.qrScans });
  });

  // =========================================================================
  // ĐỢT 3B: CMS QUẢN TRỊ & THẨM ĐỊNH ẢNH TƯ LIỆU 2 BƯỚC (CHUẨN 5,0/5,0)
  // =========================================================================
  router.get('/photos', (req, res) => {
    const statusFilter = String(req.query.status || '').toUpperCase();
    const store = readStore();
    const items = statusFilter
      ? store.photoSubmissions.filter((p) => p.status === statusFilter)
      : store.photoSubmissions;
    res.json({ ok: true, items });
  });

  router.post('/photos', (req, res) => {
    const body = req.body as Partial<CuratedPhotoSubmission>;
    const title = String(body.title || '').trim();
    const imageUrl = String(body.imageUrl || '').trim();
    const caption = String(body.caption || '').trim();
    const citation = String(body.citation || '').trim();
    if (!title || !imageUrl || !caption || !citation) {
      return res.status(400).json({ ok: false, error: 'Vui lòng nhập đầy đủ tiêu đề, ảnh, ghi chú và nguồn trích dẫn.' });
    }

    const store = readStore();
    const seq = store.photoSubmissions.length + 1;
    const actor = getEffectiveActor(req);
    const canSelfApprove = VERIFIER_ROLES.includes(actor.role);
    const entry: CuratedPhotoSubmission = {
      id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      code: `TDM-IMG-${String(seq).padStart(3, '0')}`,
      title,
      yearOrPeriod: String(body.yearOrPeriod || '2026').trim(),
      location: String(body.location || 'Phường Thủ Dầu Một, TP.HCM').trim(),
      imageUrl,
      caption,
      historicalSignificance: body.historicalSignificance ? String(body.historicalSignificance).trim() : undefined,
      localConnectionToTDM: body.localConnectionToTDM ? String(body.localConnectionToTDM).trim() : undefined,
      citation,
      theme: (body.theme as CuratedPhotoSubmission['theme']) || 'GAN_DAN_THIEU_NHI',
      submittedBy: String(body.submittedBy || 'Biên tập viên cơ sở').trim(),
      unit: String(body.unit || 'Phường Thủ Dầu Một').trim(),
      status: canSelfApprove && body.status === 'APPROVED' ? 'APPROVED' : 'PENDING',
      verifiedBy: canSelfApprove && body.status === 'APPROVED' ? actor.name : undefined,
      verifiedAt: canSelfApprove && body.status === 'APPROVED' ? new Date().toISOString() : undefined,
      createdAt: new Date().toISOString(),
    };
    store.photoSubmissions.unshift(entry);
    writeStore(store);
    res.json({ ok: true, entry });
  });

  router.patch('/photos/:id/review', requireApiRoles(...EDITOR_ROLES), (req, res) => {
    const { id } = req.params;
    const status = String(req.body?.status || '').toUpperCase();
    if (!['APPROVED', 'REJECTED', 'PENDING'].includes(status)) {
      return res.status(400).json({ ok: false, error: 'Trạng thái duyệt không hợp lệ.' });
    }
    const store = readStore();
    const item = store.photoSubmissions.find((p) => p.id === id);
    if (!item) return res.status(404).json({ ok: false, error: 'Không tìm thấy tư liệu ảnh.' });

    item.status = status as CuratedPhotoSubmission['status'];
    item.verifiedBy = String(req.body?.verifiedBy || 'Ban Tuyên giáo Đảng ủy Phường').trim();
    item.verifiedAt = new Date().toISOString();
    if (req.body?.reviewNote !== undefined) item.reviewNote = String(req.body.reviewNote).trim();
    writeStore(store);
    res.json({ ok: true, entry: item });
  });

  router.delete('/photos/:id', requireApiRoles(...EDITOR_ROLES), (req, res) => {
    const { id } = req.params;
    const store = readStore();
    const before = store.photoSubmissions.length;
    store.photoSubmissions = store.photoSubmissions.filter((p) => p.id !== id);
    if (store.photoSubmissions.length === before) {
      return res.status(404).json({ ok: false, error: 'Không tìm thấy tư liệu ảnh.' });
    }
    writeStore(store);
    res.json({ ok: true });
  });

  return router;
}
