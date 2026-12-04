// ============================================================================
// DỮ LIỆU CHUYÊN MỤC "HỌC TẬP SUỐT ĐỜI" — KGVH HỒ CHÍ MINH PHƯỜNG THỦ DẦU MỘT
// Khóa học, lộ trình tự học, bộ ôn thi và lịch khai giảng năm 2026
// ============================================================================

export type LearningLevel = 'CO_BAN' | 'NANG_CAO' | 'CHUYEN_SAU';
export type LearningFormat = 'TRUC_TUYEN' | 'TRUC_TIEP' | 'KET_HOP';
export type CourseStatus = 'MOI_KHAI_GIANG' | 'DANG_MO' | 'SAP_DIEN_HOC' | 'SAP_KET_THUC';
export type AudienceType = 'DANG_VIEN' | 'CAN_BO' | 'THANH_NIEN' | 'CONG_CHUC' | 'NHAN_DAN';

export interface LearningModule {
  title: string;
  hours: number;
  summary: string;
  keyReadings?: string[];
}

export interface LearningMaterial {
  label: string;
  note: string;
}

export interface LearningCourse {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  level: LearningLevel;
  audiences: AudienceType[];
  format: LearningFormat;
  weeks: number;
  totalHours: number;
  unit: string;
  status: CourseStatus;
  khaiGiang?: string;
  khaiMac?: string;
  themes2026: string[];
  description: string;
  outcomes: string[];
  syllabus: LearningModule[];
  materials: LearningMaterial[];
  certificate: string;
}

export const LEARNING_LEVEL_INFO: Record<LearningLevel, { label: string; cls: string; desc: string }> = {
  CO_BAN: {
    label: 'Cơ bản',
    cls: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    desc: 'Dành cho người mới bắt đầu, không yêu cầu kiến thức nền',
  },
  NANG_CAO: {
    label: 'Nâng cao',
    cls: 'bg-blue-100 text-blue-800 border-blue-300',
    desc: 'Yêu cầu đã học qua khóa nhập môn hoặc có kiến thức tương đương',
  },
  CHUYEN_SAU: {
    label: 'Chuyên sâu',
    cls: 'bg-rose-100 text-rose-800 border-rose-300',
    desc: 'Dành cho cán bộ, đảng viên, tuyên truyền viên đã có nền tảng',
  },
};

export const LEARNING_FORMAT_INFO: Record<LearningFormat, string> = {
  TRUC_TUYEN: 'Trực tuyến',
  TRUC_TIEP: 'Trực tiếp tại phường',
  KET_HOP: 'Kết hợp trực tuyến & trực tiếp',
};

export const AUDIENCE_INFO: Record<AudienceType, string> = {
  DANG_VIEN: 'Đảng viên',
  CAN_BO: 'Cán bộ',
  THANH_NIEN: 'Thanh niên',
  CONG_CHUC: 'Công chức',
  NHAN_DAN: 'Nhân dân',
};

export const COURSE_STATUS_INFO: Record<CourseStatus, { label: string; cls: string }> = {
  MOI_KHAI_GIANG: { label: 'Mới khai giảng', cls: 'bg-emerald-600 text-white' },
  DANG_MO: { label: 'Đang mở', cls: 'bg-blue-600 text-white' },
  SAP_DIEN_HOC: { label: 'Sắp diễn học', cls: 'bg-amber-500 text-slate-950' },
  SAP_KET_THUC: { label: 'Sắp kết thúc', cls: 'bg-slate-600 text-white' },
};

// ============================================================================
// 8 KHÓA HỌC CHUYÊN ĐỀ NĂM 2026
// ============================================================================
export const LEARNING_COURSES_2026: LearningCourse[] = [
  {
    id: 'LT-2026-01',
    code: 'KHT-01/2026',
    title: 'Tư tưởng Hồ Chí Minh trong giai đoạn cách mạng mới (2025–2030)',
    subtitle: 'Nắm vững giá trị tư tưởng xuyên suốt và giá trị thời đại của Hồ Chí Minh trong bối cảnh kỷ nguyên mới',
    level: 'CHUYEN_SAU',
    audiences: ['DANG_VIEN', 'CAN_BO', 'CONG_CHUC'],
    format: 'KET_HOP',
    weeks: 12,
    totalHours: 48,
    unit: 'Ban Tuyên giáo Phường Thủ Dầu Một & Không gian VH HCM',
    status: 'MOI_KHAI_GIANG',
    khaiGiang: '08/01/2026',
    themes2026: ['Giá trị thời đại của tư tưởng HCM', 'Kỷ nguyên mới - kỷ nguyên vươn mình', 'Học tập suốt đời theo chỉ đạo của Trung ương'],
    description:
      'Khóa học chuyên sâu cập nhật hệ thống hóa tư tưởng Hồ Chí Minh trong văn kiện mới nhất, giúp học viên nắm vững bản chất khoa học, cách mạng của tư tưởng Bác và vận dụng vào công tác tuyên truyền, giáo dục tại địa phương. Khóa học đặc biệt chú trọng chủ đề "học tập suốt đời" — tinh thần học tập không ngừng mà Bác luôn nhấn mạnh: "Học, học nữa, học mãi".',
    outcomes: [
      'Nắm vững hệ thống quan điểm cốt lõi của tư tưởng Hồ Chí Minh thời kỳ mới',
      'Phân tích và vận dụng giá trị thời đại trong công tác tuyên truyền cơ sở',
      'Xây dựng được kế hoạch tuyên truyền học tập phù hợp với từng đối tượng',
      'Nhận chứng chỉ hoàn thành 48 giờ học của Ban Tuyên giáo Phường',
    ],
    syllabus: [
      {
        title: 'Tư tưởng Hồ Chí Minh — Hệ thống hóa và giá trị cốt lõi',
        hours: 8,
        summary: 'Khái quát nguồn gốc, bản chất khoa học cách mạng của tư tưởng HCM; hệ thống các giá trị cốt lõi: độc lập dân tộc - chủ nghĩa xã hội; quyền làm chủ của nhân dân.',
        keyReadings: ['HCM Toàn tập Tập 1, 15', 'Tài liệu chuyên đề Ban Tuyên giáo TW'],
      },
      {
        title: 'Giá trị thời đại của tư tưởng Hồ Chí Minh trong kỷ nguyên mới',
        hours: 8,
        summary: 'Chủ đề trọng tâm năm 2026: tư tưởng Bác soi sáng đường lối đổi mới, phát triển đất nước trong kỷ nguyên mới của dân tộc; liên hệ văn kiện Đại hội XIV.',
        keyReadings: ['Văn kiện Đại hội đại biểu toàn quốc lần thứ XIV', 'Chuyên đề giá trị thời đại - NXB CTQG'],
      },
      {
        title: 'Đạo đức cách mạng Hồ Chí Minh — cần, kiệm, liêm, chính',
        hours: 6,
        summary: 'Phân tích chuẩn mực đạo đức cách mạng trong điều kiện kinh tế thị trường và hội nhập; 6 phương pháp tu dưỡng đạo đức của Bác.',
        keyReadings: ['Những bài học đạo đức cách mạng - Ban Tuyên giáo TW'],
      },
      {
        title: 'Tinh thần học tập suốt đời của Bác — "Học, học nữa, học mãi"',
        hours: 4,
        summary: 'Truyền thống hiếu học, tự học suốt đời của Bác qua 30 năm bôn ba; mô hình học tập tại phường, khu phố năm 2026.',
        keyReadings: ['Tiểu sử Bác - chương tự học thời niên thiếu', 'Phong trào học tập suốt đời toàn dân'],
      },
      {
        title: 'Tư tưởng Hồ Chí Minh về đại đoàn kết dân tộc',
        hours: 8,
        summary: 'Tư tưởng đoàn kết là sức mạnh dân tộc; vận dụng vào xây dựng khối đại đoàn kết tại Phường Thủ Dầu Một sau sáp nhập 2025.',
        keyReadings: ['HCM Toàn tập Tập 8, 10', 'Tư tưởng đại đoàn kết - chuyên khảo'],
      },
      {
        title: 'Vận dụng vào công tác tuyên truyền tại cơ sở',
        hours: 8,
        summary: 'Thực hành xây dựng nội dung tuyên truyền, thiết kế ấn phẩm, kể chuyện học Bác cho các đối tượng cụ thể; tọa đàm với tuyên truyền viên phường.',
        keyReadings: ['Tài liệu nghiệp vụ tuyên giáo cơ sở', 'Bộ tiêu chí KGVH QĐ 144'],
      },
      {
        title: 'Kiểm tra, đánh giá và tổng kết khóa học',
        hours: 6,
        summary: 'Bài kiểm tra trắc nghiệm 50 câu, thuyết trình đề án tuyên truyền của từng học viên, cấp chứng nhận.',
      },
    ],
    materials: [
      { label: 'Hồ Chí Minh Toàn tập (15 tập)', note: 'Tủ sách số chuyên mục BOOKS' },
      { label: 'Văn kiện Đại hội XIV', note: 'Bản điện tử tải tại chuyên trang tư liệu' },
      { label: 'Tài liệu chuyên đề Ban Tuyên giáo TW', note: 'Cung cấp qua nhóm Zalo lớp học' },
      { label: 'Bộ tiêu chí QĐ 144', note: 'Chuyên mục EVALUATION trên website' },
    ],
    certificate: 'Chứng nhận hoàn thành 48 giờ học — Ban Tuyên giáo Phường Thủ Dầu Một',
  },
  {
    id: 'LT-2026-02',
    code: 'KHT-02/2026',
    title: 'Đạo đức cách mạng cán bộ, đảng viên theo Quy định số 144-QĐ/TW',
    subtitle: 'Chuẩn mực đạo đức mới của cán bộ, đảng viên trong giai đoạn mới — tự soi, tự sửa, nêu gương',
    level: 'NANG_CAO',
    audiences: ['DANG_VIEN', 'CAN_BO', 'CONG_CHUC'],
    format: 'KET_HOP',
    weeks: 8,
    totalHours: 32,
    unit: 'Đảng ủy Phường Thủ Dầu Một',
    status: 'DANG_MO',
    khaiGiang: '15/09/2026',
    themes2026: ['QĐ 144-QĐ/TW chuẩn mực đạo đức mới', 'Tự phê bình và phê bình', 'Chống suy thoái về tư tưởng, đạo đức'],
    description:
      'Khóa học đi sâu vào Quy định 144-QĐ/TW về chuẩn mực đạo đức cách mạng của cán bộ, đảng viên thời kỳ mới. Học viên được trang bị công cụ tự đánh giá, tự rèn luyện và nắm rõ các hành vi bị cấm, các yêu cầu về liêm chính, thực hành dân chủ.',
    outcomes: [
      'Hiểu đúng và đầy đủ nội dung QĐ 144-QĐ/TW',
      'Vận dụng được tiêu chí tự đánh giá đạo đức hằng tháng',
      'Nắm vững quy trình tự phê bình, phê bình và kiểm điểm',
      'Xây dựng kế hoạch tu dưỡng cá nhân cả năm 2026',
    ],
    syllabus: [
      { title: 'Tổng quan QĐ 144-QĐ/TW: nội dung, ý nghĩa, điểm mới', hours: 4, summary: 'Diễn giải toàn văn quy định: đối tượng, nguyên tắc, các chuẩn mực chung và chuẩn mực theo chức danh.', keyReadings: ['QĐ 144-QĐ/TW toàn văn'] },
      { title: 'Chuẩn mực đạo đức cách mạng: cần, kiệm, liêm, chính, chí công vô tư', hours: 6, summary: 'Phân tích từng chuẩn mực trong bối cảnh kinh tế thị trường; biểu hiện tích cực và tiêu cực cần tránh.', keyReadings: ['Đạo đức cách mạng HCM - chuyên khảo'] },
      { title: 'Tự phê bình và phê bình — vũ khí sắc bén của Đảng', hours: 4, summary: 'Phương pháp tự soi tự sửa; kỹ năng kiểm điểm, nhận xét đồng chí; xây dựng môi trường phê bình lành mạnh.', keyReadings: ['Văn kiện về tự phê bình phê bình'] },
      { title: 'Chống chủ nghĩa cá nhân, phòng chống tham nhũng, lãng phí', hours: 6, summary: 'Biểu hiện của chủ nghĩa cá nhân trong cán bộ; các hành vi tham nhũng, lãng phí cần cảnh giác; vai trò gương mẫu.', keyReadings: ['Văn kiện phòng chống tham nhũng mới nhất'] },
      { title: 'Nêu gương của người đứng đầu và trách nhiệm người lãnh đạo', hours: 4, summary: 'Trách nhiệm nêu gương của cán bộ cấp ủy, người đứng đầu; xây dựng văn hóa liêm chính tại phường.', keyReadings: ['QĐ 144 mục trách nhiệm nêu gương'] },
      { title: 'Thực hành: tự đánh giá đạo đức & kế hoạch tu dưỡng 2026', hours: 8, summary: 'Học viên điền bộ tiêu chí tự đánh giá, lập kế hoạch tu dưỡng cá nhân và cam kết trước Chi bộ.', keyReadings: ['Biểu mẫu cam kết tu dưỡng 2026'] },
    ],
    materials: [
      { label: 'QĐ 144-QĐ/TW toàn văn', note: 'Chuyên mục EVALUATION' },
      { label: 'Bộ tiêu chí tự đánh giá đạo đức', note: 'Tải tại chuyên mục MODELS' },
      { label: 'Bản cam kết tu dưỡng 2026', note: '4 mẫu theo đối tượng' },
    ],
    certificate: 'Chứng nhận hoàn thành khóa học QĐ 144 — Đảng ủy Phường Thủ Dầu Một',
  },
  {
    id: 'LT-2026-03',
    code: 'KHT-03/2026',
    title: 'Sáu phương pháp cách mạng Hồ Chí Minh (Chỉ thị 07-CT/TW)',
    subtitle: 'Hệ thống hóa 6 phương pháp cách mạng của Bác và ứng dụng vào công tác tuyên truyền, giáo dục cơ sở',
    level: 'CHUYEN_SAU',
    audiences: ['DANG_VIEN', 'CAN_BO'],
    format: 'TRUC_TIEP',
    weeks: 6,
    totalHours: 24,
    unit: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    status: 'SAP_DIEN_HOC',
    khaiGiang: '05/01/2027',
    themes2026: ['Chỉ thị 07-CT/TW ngày 13/7/2026', '6 phương pháp cách mạng HCM', 'Ứng dụng vào mô hình KGVH cơ sở'],
    description:
      'Khóa học chuyên đề theo Chỉ thị số 07-CT/TW ngày 13/7/2026 về học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh giai đoạn 2025–2030. Học viên nghiên cứu sâu 6 phương pháp cách mạng của Bác: lấy dân làm gốc, thực hành dân chủ, gắn lý luận với thực tiễn, nêu gương, kiên trì lâu dài và đoàn kết.',
    outcomes: [
      'Nắm vững nội dung và hệ thống 6 phương pháp cách mạng của Bác',
      'Vận dụng 6 phương pháp vào thiết kế hoạt động tuyên truyền cơ sở',
      'Đề xuất ít nhất 1 mô hình ứng dụng tại khu phố hoặc chi bộ',
    ],
    syllabus: [
      { title: 'Chỉ thị 07-CT/TW: nội dung, yêu cầu, lộ trình 2025–2030', hours: 3, summary: 'Diễn giải toàn văn chỉ thị; vai trò của cơ sở trong triển khai phong trào học tập.', keyReadings: ['Chỉ thị 07-CT/TW'] },
      { title: 'Phương pháp 1–2: Lấy dân làm gốc & thực hành dân chủ', hours: 5, summary: 'Tư tưởng vì dân, dựa vào dân; phương pháp lấy dân làm thước đo; biểu hiện dân chủ cơ sở.', keyReadings: ['HCM Toàn tập các bài về dân chủ'] },
      { title: 'Phương pháp 3–4: Lý luận gắn thực tiễn & nêu gương đi đầu', hours: 5, summary: 'Phương pháp thực tiễn kiểm nghiệm chân lý; phong trào nêu gương của cán bộ, đảng viên.', keyReadings: ['Đường Kách Mệnh', 'Nhật ký trong tù'] },
      { title: 'Phương pháp 5–6: Kiên trì lâu dài & đoàn kết toàn dân', hours: 5, summary: 'Tính kiên định chiến lược trong cách mạng; sức mạnh đại đoàn kết dân tộc trong thời bình.', keyReadings: ['Lời vàng dạy - chuyên khảo'] },
      { title: 'Ứng dụng thực tiễn tại Phường Thủ Dầu Một', hours: 4, summary: 'Tọa đàm, thiết kế mô hình KGVH theo 6 phương pháp; thuyết trình đề án.', keyReadings: ['Hồ sơ mô hình MODELS hiện có'] },
      { title: 'Kiểm tra và cấp chứng nhận', hours: 2, summary: 'Bài kiểm tra tổng hợp, đánh giá đề án ứng dụng.', keyReadings: [] },
    ],
    materials: [
      { label: 'Chỉ thị 07-CT/TW', note: 'Bản điện tử qua Ban Tuyên giáo' },
      { label: '6 phương pháp cách mạng HCM', note: 'Tài liệu chuyên đề 2026' },
      { label: 'Bộ mô hình KGVH hiện có', note: 'Chuyên mục MODELS' },
    ],
    certificate: 'Chứng nhận hoàn thành chuyên đề 6 phương pháp — Ban Tuyên giáo Phường',
  },
  {
    id: 'LT-2026-04',
    code: 'KHT-04/2026',
    title: 'Học tập Nghị quyết Đại hội XIV & văn kiện chỉ đạo năm 2026',
    subtitle: 'Nắm bắt các nghị quyết trọng đại, định hướng phát triển đất nước trong nhiệm kỳ mới',
    level: 'NANG_CAO',
    audiences: ['DANG_VIEN', 'CAN_BO', 'CONG_CHUC'],
    format: 'KET_HOP',
    weeks: 4,
    totalHours: 16,
    unit: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    status: 'SAP_DIEN_HOC',
    khaiGiang: '12/01/2026',
    themes2026: ['Nghị quyết Đại hội XIV', 'Kế hoạch phát triển kinh tế - xã hội 2026', 'Cải cách hành chính và chuyển đổi số'],
    description:
      'Khóa học ngắn hạn cập nhật nhanh các nghị quyết, văn kiện quan trọng ban hành năm 2026, giúp cán bộ, đảng viên nắm rõ định hướng lớn của đất nước và địa phương, vận dụng vào nhiệm vụ chuyên môn.',
    outcomes: [
      'Nắm được hệ thống nghị quyết Đại hội XIV liên quan trực tiếp đến cơ sở',
      'Hiểu rõ mục tiêu phát triển kinh tế - xã hội năm 2026 của TP.HCM và phường',
      'Vận dụng được văn kiện vào giải trình, báo cáo công tác',
    ],
    syllabus: [
      { title: 'Nghị quyết Đại hội XIV — những điểm mới then chốt', hours: 4, summary: 'Hệ thống mục tiêu, chỉ tiêu phát triển nhiệm kỳ 2026–2030; tư tưởng chỉ đạo nổi bật.', keyReadings: ['Văn kiện Đại hội XIV'] },
      { title: 'Văn kiện chỉ đạo năm 2026 của Trung ương và TP.HCM', hours: 4, summary: 'Các nghị quyết, chỉ thị, kết luận mới nhất về cải cách hành chính, chuyển đổi số, an sinh xã hội.', keyReadings: ['Cổng thông tin điện tử Chính phủ'] },
      { title: 'Kế hoạch phát triển Phường Thủ Dầu Một năm 2026', hours: 4, summary: 'Mục tiêu, nhiệm vụ trọng tâm của phường; vai trò của KGVH trong tuyên truyền, giáo dục.', keyReadings: ['KH phát triển phường 2026'] },
      { title: 'Thảo luận ứng dụng & kiểm tra', hours: 4, summary: 'Tình huống vận dụng, bài kiểm tra nhanh 30 câu.', keyReadings: [] },
    ],
    materials: [
      { label: 'Văn kiện Đại hội XIV', note: 'Bản điện tử chính thức' },
      { label: 'KH phát triển phường 2026', note: 'Ban KH-TH cung cấp' },
      { label: 'Tin tức 4 nguồn báo chí', note: 'Chuyên mục NEWS' },
    ],
    certificate: 'Chứng nhận hoàn thành 16 giờ — Ban Tuyên giáo Phường Thủ Dầu Một',
  },
  {
    id: 'LT-2026-05',
    code: 'KHT-05/2026',
    title: 'Nhập môn Tư tưởng Hồ Chí Minh cho người mới học',
    subtitle: 'Khóa học cơ bản 8 tuần giúp người mới nắm được cuộc đời, tư tưởng và di sản của Bác',
    level: 'CO_BAN',
    audiences: ['DANG_VIEN', 'THANH_NIEN', 'NHAN_DAN'],
    format: 'KET_HOP',
    weeks: 8,
    totalHours: 24,
    unit: 'Không gian VH HCM Phường Thủ Dầu Một',
    status: 'DANG_MO',
    khaiGiang: '05/10/2026',
    themes2026: ['Học tập cho người mới gia nhập Đảng', 'Kiến thức cơ bản về Bác Hồ', '5 điều Bác dạy thiếu nhi'],
    description:
      'Khóa nhập môn dành cho đảng viên mới, thanh niên, người dân quan tâm muốn tìm hiểu về cuộc đời và tư tưởng Hồ Chí Minh một cách hệ thống, dễ hiểu, gần gũi. Không yêu cầu kiến thức nền.',
    outcomes: [
      'Nắm được dòng chảy cơ bản cuộc đời Bác từ 1890 đến 1969',
      'Hiểu được một số tư tưởng, lời dạy nổi tiếng của Bác',
      'Biết cách truy cập các chuyên mục học tập trên website KGVH',
      'Có đủ tự tin tham gia các hoạt động học tập nâng cao',
    ],
    syllabus: [
      { title: 'Tuần 1–2: Quê hương và tuổi trẻ của Bác (1890–1911)', hours: 6, summary: 'Làng Sen Nghệ An, gia đình, những năm học và sự ra đi đầu tiên của Nguyễn Tất Thành.', keyReadings: ['Tiểu sử Bác - chuyên mục BIO'] },
      { title: 'Tuần 3–4: 30 năm bôn ba tìm đường cứu nước (1911–1941)', hours: 6, summary: 'Hành trình qua Pháp, Liên Xô, Trung Quốc; thành lập Đảng Cộng sản Việt Nam 1930.', keyReadings: ['Dấu chân Bác - FOOTPRINTS', 'Timeline 8 thời kỳ'] },
      { title: 'Tuần 5–6: Lãnh đạo cách mạng và Tuyên ngôn Độc lập (1941–1954)', hours: 6, summary: 'Về nước, Cách mạng Tháng Tám, kháng chiến chống Pháp và chiến thắng Điện Biên Phủ.', keyReadings: ['Chuyện kể học Bác', 'Tác phẩm Đường Kách Mệnh'] },
      { title: 'Tuần 7–8: Xây dựng CNXH và Di chúc (1954–1969)', hours: 6, summary: 'Kháng chiến chống Mỹ, xây dựng miền Bắc, Di chúc và sự ra đi của Bác; ý nghĩa hôm nay.', keyReadings: ['HCM Toàn tập', 'Di sản hôm nay'] },
    ],
    materials: [
      { label: 'Tiểu sử 6 chương', note: 'Chuyên mục BIO' },
      { label: '120 mẩu chuyện kể về Bác', note: 'Chuyên mục STORIES_LEARNING' },
      { label: 'Dòng thời gian 8 thời kỳ', note: 'Chuyên mục TIMELINE' },
      { label: '5 điều Bác dạy thiếu nhi', note: 'Chuyên mục KIDS' },
    ],
    certificate: 'Chứng nhận hoàn thành khóa nhập môn — Không gian VH HCM Phường Thủ Dầu Một',
  },
  {
    id: 'LT-2026-06',
    code: 'KHT-06/2026',
    title: 'Học tập suốt đời cho thanh niên, sinh viên & người lao động trẻ',
    subtitle: 'Trang bị kiến thức, kỹ năng và động lực học tập suốt đời theo gương Bác cho thế hệ trẻ',
    level: 'CO_BAN',
    audiences: ['THANH_NIEN', 'NHAN_DAN'],
    format: 'TRUC_TUYEN',
    weeks: 6,
    totalHours: 18,
    unit: 'Đoàn Thanh niên & Không gian VH HCM Phường',
    status: 'DANG_MO',
    khaiGiang: '20/10/2026',
    themes2026: ['Học tập suốt đời trong kỷ nguyên số', 'Rèn đức luyện tài', 'Thanh niên Đất Thủ cống hiến'],
    description:
      'Khóa học dành riêng cho thanh niên, sinh viên, người lao động trẻ với phương pháp sinh động: câu chuyện, video, thảo luận nhóm. Trọng tâm là xây dựng thói quen học tập suốt đời và rèn luyện phẩm chất theo gương Bác.',
    outcomes: [
      'Xây dựng được kế hoạch học tập cá nhân cả năm',
      'Nắm được kỹ năng tự học, tự nghiên cứu trong kỷ nguyên số',
      'Hiểu rõ vai trò của thanh niên trong học tập, thực hành theo Bác',
    ],
    syllabus: [
      { title: 'Tuần 1–2: Vì sao phải học tập suốt đời?', hours: 6, summary: 'Truyền thống hiếu học của dân tộc và của Bác; học tập trong thời đại công nghiệp 4.0.', keyReadings: ['Câu chuyện Bác tự học', 'Kỹ năng tự học số'] },
      { title: 'Tuần 3–4: Tư tưởng Bác về thanh niên và rèn luyện', hours: 6, summary: 'Lời Bác dạy thanh niên; phong trào "Rèn đức luyện tài"; vai trò thanh niên Thủ Dầu Một.', keyReadings: ['Thư Bác gửi thanh niên', 'Đoàn thanh niên phường'] },
      { title: 'Tuần 5–6: Thực hành: xây dựng kế hoạch học tập & cam kết', hours: 6, summary: 'Mỗi học viên xây dựng kế hoạch học tập cá nhân 12 tháng và cam kết thực hiện.', keyReadings: ['Mẫu kế hoạch học tập cá nhân'] },
    ],
    materials: [
      { label: 'Video bài giảng ngắn', note: 'Gửi qua nhóm lớp học' },
      { label: 'Tài liệu rèn đức luyện tài', note: 'Tổng đoàn biên soạn' },
      { label: 'Mẫu kế hoạch học tập', note: 'Tải trên website' },
    ],
    certificate: 'Chứng nhận hoàn thành khóa thanh niên — Đoàn Thanh niên Phường Thủ Dầu Một',
  },
  {
    id: 'LT-2026-07',
    code: 'KHT-07/2026',
    title: 'Bồi dưỡng tuyên truyền viên, báo cáo viên học tập và thực hành theo Bác',
    subtitle: 'Đào tạo đội ngũ tuyên truyền cơ sở có kỹ năng kể chuyện, viết bài, sử dụng công nghệ số',
    level: 'NANG_CAO',
    audiences: ['CAN_BO', 'DANG_VIEN', 'CONG_CHUC'],
    format: 'TRUC_TIEP',
    weeks: 5,
    totalHours: 20,
    unit: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    status: 'DANG_MO',
    khaiGiang: '10/11/2026',
    themes2026: ['Tuyên truyền số trên mạng xã hội', 'Kể chuyện học Bác', 'Hội thi trực tuyến 2026'],
    description:
      'Khóa bồi dưỡng dành cho tuyên truyền viên, báo cáo viên, cán bộ văn hóa cơ sở. Trang bị kỹ năng viết bài, kể chuyện, thiết kế nội dung số và tổ chức sinh hoạt chi bộ theo chuyên đề tư tưởng HCM.',
    outcomes: [
      'Thành thạo kỹ thuật viết bài tuyên truyền ngắn, hấp dẫn',
      'Biết kể chuyện học Bác qua 3 phương pháp: chuyện thật, hình ảnh, so sánh',
      'Sử dụng được công cụ số: fanpage, video ngắn, AI hỗ trợ biên tập',
      'Thiết kế được 1 chuyên đề sinh hoạt chi bộ hoàn chỉnh',
    ],
    syllabus: [
      { title: 'Kỹ năng viết bài tuyên truyền ngắn', hours: 4, summary: 'Cấu trúc bài viết, giọng văn gần gũi, cách đặt tiêu đề và dẫn dắt người đọc.', keyReadings: ['Tài liệu nghiệp vụ tuyên giáo'] },
      { title: 'Kể chuyện học Bác — nghệ thuật và kỹ thuật', hours: 5, summary: 'Chọn chuyện, xây dựng cốt truyện, diễn đạt trước đám đông; thực hành kể 5 phút.', keyReadings: ['120 mẩu chuyện - STORIES_LEARNING'] },
      { title: 'Tuyên truyền số: fanpage, video ngắn, AI hỗ trợ', hours: 5, summary: 'Vận hành fanpage Đất Thủ Quê Hương Tôi; làm video ngắn; dùng AI biên tập bài viết.', keyReadings: ['Hướng dẫn vận hành fanpage', 'AI Studio trên website'] },
      { title: 'Thiết kế chuyên đề sinh hoạt chi bộ', hours: 4, summary: 'Xây dựng giáo án sinh hoạt chuyên đề theo bộ câu hỏi gợi mở; thực hành trình diễn.', keyReadings: ['Giáo án mẫu chuyên đề 2026'] },
      { title: 'Thực hành tổng hợp & đánh giá', hours: 2, summary: 'Mỗi học viên trình diễn 1 tiết mục tuyên truyền hoàn chỉnh.', keyReadings: [] },
    ],
    materials: [
      { label: 'Tài liệu nghiệp vụ tuyên giáo cơ sở', note: 'Ban Tuyên giáo cung cấp' },
      { label: '120 mẩu chuyện kể về Bác', note: 'Chuyên mục STORIES_LEARNING' },
      { label: 'Hướng dẫn vận hành fanpage', note: 'Tài liệu nội bộ' },
      { label: 'Công cụ AI Studio', note: 'Trên website KGVH' },
    ],
    certificate: 'Chứng nhận tuyên truyền viên cơ sở — Ban Tuyên giáo Phường Thủ Dầu Một',
  },
  {
    id: 'LT-2026-08',
    code: 'KHT-08/2026',
    title: 'Phổ cập kiến thức Hồ Chí Minh cho công chức & lực lượng tại phường',
    subtitle: 'Kiến thức bắt buộc về Bác cho đội ngũ công chức, viên chức, lực lượng vũ trang cơ sở',
    level: 'CO_BAN',
    audiences: ['CONG_CHUC', 'CAN_BO'],
    format: 'TRUC_TIEP',
    weeks: 4,
    totalHours: 12,
    unit: 'UBND Phường Thủ Dầu Một',
    status: 'SAP_DIEN_HOC',
    khaiGiang: '15/12/2026',
    themes2026: ['Kiến thức bắt buộc cho công chức 2026', 'Phục vụ nhân dân theo gương Bác', 'Chuyển đổi số và tinh thần phục vụ'],
    description:
      'Khóa học phổ cập kiến thức cơ bản về cuộc đời, tư tưởng Hồ Chí Minh cho toàn thể công chức, viên chức và lực lượng vũ trang tại phường. Trọng tâm là ý nghĩa của việc học tập Bác trong phục vụ nhân dân, thực hiện nhiệm vụ chuyên môn.',
    outcomes: [
      'Nắm được kiến thức cơ bản về cuộc đời và tư tưởng Bác',
      'Hiểu được yêu cầu học tập Bác đối với đội ngũ công chức, vũ trang',
      'Vận dụng tinh thần phục vụ nhân dân vào công tác chuyên môn',
    ],
    syllabus: [
      { title: 'Phần 1: Cuộc đời Bác trong 2 giờ', hours: 3, summary: 'Lược sử cô đọng 1890–1969; những giai đoạn quan trọng.', keyReadings: ['Video lược sử Bác'] },
      { title: 'Phần 2: Tư tưởng cốt lõi của Bác', hours: 3, summary: 'Độc lập dân tộc — chủ nghĩa xã hội; vì dân, dựa vào dân; cần kiệm liêm chính.', keyReadings: ['Lời Bác dạy - QUOTES'] },
      { title: 'Phần 3: Học Bác trong công tác hàng ngày', hours: 4, summary: 'Tinh thần phục vụ, giải quyết thủ tục nhanh gọn, lắng nghe ý kiến dân; tình huống thực tế.', keyReadings: ['Mô hình một cửa phường'] },
      { title: 'Phần 4: Kiểm tra và cam kết', hours: 2, summary: 'Bài kiểm tra nhanh 20 câu; ký cam kết học tập năm 2026.', keyReadings: ['Biểu mẫu cam kết'] },
    ],
    materials: [
      { label: 'Video lược sử Bác', note: 'Phim tư liệu ngắn' },
      { label: 'Lời Bác dạy theo chủ đề', note: 'Chuyên mục QUOTES' },
      { label: 'Biểu mẫu cam kết học tập', note: 'UBND phường cung cấp' },
    ],
    certificate: 'Chứng nhận hoàn thành phổ cập kiến thức — UBND Phường Thủ Dầu Một',
  },
];

// ============================================================================
// 4 LỘ TRÌNH TỰ HỌC SUỐT ĐỜI
// ============================================================================
export interface SelfStudyPhase {
  phase: string;
  weeks: string;
  focus: string;
  readings: string[];
  output: string;
}

export interface SelfStudyTrack {
  id: string;
  title: string;
  level: LearningLevel;
  audience: string;
  durationWeeks: number;
  totalHours: number;
  goal: string;
  phases: SelfStudyPhase[];
  tip: string;
}

export const SELF_STUDY_TRACKS: SelfStudyTrack[] = [
  {
    id: 'TU-HOC-01',
    title: 'Tự học căn bản cho cán bộ cơ sở (12 tuần)',
    level: 'CO_BAN',
    audience: 'Cán bộ, công chức phường',
    durationWeeks: 12,
    totalHours: 36,
    goal: 'Nắm vững kiến thức cơ bản về tư tưởng, đạo đức Hồ Chí Minh để vận dụng vào công tác cơ sở.',
    phases: [
      { phase: 'Giai đoạn 1: Nhận diện tư tưởng cốt lõi', weeks: 'Tuần 1–4', focus: 'Độc lập dân tộc — chủ nghĩa xã hội; vì dân, dựa vào dân; cần, kiệm, liêm, chính.', readings: ['BIO', 'TIMELINE', 'QUOTES'], output: 'Sơ đồ tư duy 5 giá trị cốt lõi' },
      { phase: 'Giai đoạn 2: Cuộc đời & di sản', weeks: 'Tuần 5–8', focus: 'Dòng chảy cuộc đời Bác; ý nghĩa Di chúc; di sản hôm nay.', readings: ['BOOKS (Tập 1, 15)', 'FOOTPRINTS'], output: 'Bài viết 500 chữ về một dấu chân Bác' },
      { phase: 'Giai đoạn 3: Vận dụng vào công tác', weeks: 'Tuần 9–12', focus: 'Phương pháp tuyên truyền, giáo dục cơ sở; xây dựng kế hoạch học tập cá nhân.', readings: ['MODELS', 'STORIES_LEARNING'], output: 'Kế hoạch tuyên truyền 3 tháng' },
    ],
    tip: 'Mỗi tuần dành 30 phút đọc + 15 phút ghi chú; cuối tuần ôn lại bằng cách kể cho đồng nghiệp.',
  },
  {
    id: 'TU-HOC-02',
    title: 'Tự học cho đảng viên mới (16 tuần)',
    level: 'NANG_CAO',
    audience: 'Đảng viên mới kết nạp',
    durationWeeks: 16,
    totalHours: 48,
    goal: 'Trang bị đầy đủ kiến thức cơ bản về Đảng, tư tưởng HCM và chuẩn mực đạo đức cho đảng viên mới.',
    phases: [
      { phase: 'Giai đoạn 1: Lịch sử Đảng và Bác', weeks: 'Tuần 1–4', focus: 'Đảng Cộng sản Việt Nam ra đời; vai trò của Bác trong ba thời kỳ cách mạng.', readings: ['PARTY_HISTORY', 'TIMELINE'], output: 'Bài kiểm tra nhận thức 20 câu' },
      { phase: 'Giai đoạn 2: Tư tưởng và đạo đức', weeks: 'Tuần 5–10', focus: 'Tư tưởng cốt lõi; đạo đức cách mạng; QĐ 144-QĐ/TW.', readings: ['QUOTES', 'EVALUATION', 'BOOKS'], output: 'Tự đánh giá đạo đức theo tiêu chí QĐ 144' },
      { phase: 'Giai đoạn 3: Vận dụng & nêu gương', weeks: 'Tuần 11–16', focus: 'Tự phê bình phê bình; nêu gương trong chi bộ; kế hoạch phấn đấu năm.', readings: ['MODELS', 'EXEMPLARY_PEOPLE'], output: 'Kế hoạch phấn đấu cá nhân trình chi bộ' },
    ],
    tip: 'Học theo nhóm 3–4 người cùng chi bộ; mỗi nhóm phụ trách một chuyên đề thuyết trình.',
  },
  {
    id: 'TU-HOC-03',
    title: 'Tự học cho thanh niên, sinh viên (8 tuần)',
    level: 'CO_BAN',
    audience: 'Thanh niên, sinh viên, người lao động trẻ',
    durationWeeks: 8,
    totalHours: 24,
    goal: 'Xây dựng thói quen học tập suốt đời và cảm hứng cống hiến theo gương Bác.',
    phases: [
      { phase: 'Giai đoạn 1: Bác là ai?', weeks: 'Tuần 1–3', focus: 'Tiểu sử cô đọng; câu chuyện trẻ Bác; 5 điều Bác dạy.', readings: ['BIO', 'KIDS', 'STORIES_LEARNING'], output: 'Video 2 phút kể một câu chuyện về Bác' },
      { phase: 'Giai đoạn 2: Học tập & cống hiến', weeks: 'Tuần 4–6', focus: 'Lời Bác dạy thanh niên; rèn đức luyện tài; học tập suốt đời.', readings: ['QUOTES', 'KIDS'], output: 'Kế hoạch học tập cá nhân 12 tháng' },
      { phase: 'Giai đoạn 3: Hành động', weeks: 'Tuần 7–8', focus: 'Thiện nguyện, học nhóm, chia sẻ trên mạng xã hội; cam kết hành động.', readings: ['NEWS', 'EXEMPLARY_PEOPLE'], output: '1 việc làm tốt có ghi nhận' },
    ],
    tip: 'Dùng podcast/video thay sách khi di chuyển; tham gia nhóm học tập trên website.',
  },
  {
    id: 'TU-HOC-04',
    title: 'Tự học nâng cao cho tuyên truyền viên (10 tuần)',
    level: 'NANG_CAO',
    audience: 'Tuyên truyền viên, báo cáo viên cơ sở',
    durationWeeks: 10,
    totalHours: 30,
    goal: 'Nâng cao kỹ năng tuyên truyền, viết bài, kể chuyện và thiết kế hoạt động cơ sở.',
    phases: [
      { phase: 'Giai đoạn 1: Nền tảng tư tưởng', weeks: 'Tuần 1–3', focus: 'Hệ thống tư tưởng HCM; cách đặt vấn đề tuyên truyền.', readings: ['BOOKS', 'QUOTES', 'OFFICIAL_PORTALS'], output: 'Bộ câu hỏi tuyên truyền theo chủ đề' },
      { phase: 'Giai đoạn 2: Nghệ thuật truyền đạt', weeks: 'Tuần 4–7', focus: 'Kể chuyện, viết bài ngắn, thiết kế ấn phẩm, dùng hình ảnh.', readings: ['STORIES_LEARNING', 'MEDIA'], output: '3 bài viết + 1 kịch bản kể chuyện' },
      { phase: 'Giai đoạn 3: Thực hành cơ sở', weeks: 'Tuần 8–10', focus: 'Thiết kế chuyên đề sinh hoạt chi bộ; tổ chức hoạt động kỷ niệm.', readings: ['MODELS', 'PARTY_HISTORY'], output: 'Giáo án chuyên đề hoàn chỉnh' },
    ],
    tip: 'Mỗi tuần sản xuất 1 sản phẩm nhỏ (bài viết, video, slide) và chia sẻ với nhóm.',
  },
];

// ============================================================================
// BỘ ÔN THI & TỰ KIỂM TRA NĂM 2026
// ============================================================================
export interface ExamTopic {
  name: string;
  weight: number; // phần trăm
  description: string;
}

export interface SampleQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface ExamPrepPack {
  id: string;
  title: string;
  audience: string;
  format: string;
  duration: string;
  questionCount: number;
  passScore: string;
  topics: ExamTopic[];
  sampleQuestions: SampleQuestion[];
  studyTips: string[];
  note: string;
}

export const EXAM_PREP_PACKS_2026: ExamPrepPack[] = [
  {
    id: 'ON-THI-01',
    title: 'Ôn thi kiến thức Hồ Chí Minh cho đảng viên, cán bộ cơ sở',
    audience: 'Đảng viên, cán bộ cơ sở, công chức phường',
    format: 'Trắc nghiệm trực tuyến + trực tiếp',
    duration: '60 phút',
    questionCount: 100,
    passScore: 'Đạt từ 70/100 điểm',
    topics: [
      { name: 'Cuộc đời & sự nghiệp Bác (1890–1969)', weight: 25, description: 'Các mốc lịch sử quan trọng, địa danh, sự kiện then chốt' },
      { name: 'Tư tưởng Hồ Chí Minh cốt lõi', weight: 25, description: 'Độc lập dân tộc — CNXH; vì dân, dựa vào dân; cần kiệm liêm chính' },
      { name: 'Đạo đức cách mạng & QĐ 144', weight: 20, description: 'Chuẩn mực đạo đức, tự phê bình phê bình, nêu gương' },
      { name: 'Văn kiện & nghị quyết mới 2026', weight: 15, description: 'Đại hội XIV, chỉ thị 07-CT/TW, văn kiện chỉ đạo năm' },
      { name: 'Ứng dụng vào công tác cơ sở', weight: 15, description: 'Tuyên truyền, giáo dục, mô hình KGVH tại phường' },
    ],
    sampleQuestions: [
      {
        question: 'Nguyễn Tất Thành ra đi tìm đường cứu nước vào năm nào?',
        options: ['1910', '1911', '1912', '1915'],
        answer: 1,
        explanation: 'Ngày 5/6/1911, Nguyễn Tất Thành lên tàu Amiral Latouche-Tréville tại Nha Trang.',
      },
      {
        question: 'Tư tưởng cốt lõi của Hồ Chí Minh là gì?',
        options: ['Độc lập dân tộc gắn liền với chủ nghĩa xã hội', 'CNXH khoa học', 'Dân chủ trực tiếp', 'Nhân đạo quốc tế'],
        answer: 0,
        explanation: 'Tư tưởng cốt lõi: độc lập dân tộc gắn liền với chủ nghĩa xã hội — xuyên suốt toàn bộ sự nghiệp của Bác.',
      },
      {
        question: 'Quy định 144-QĐ/TW ban hành năm nào?',
        options: ['2024', '2025', '2026', '2023'],
        answer: 2,
        explanation: 'QĐ 144-QĐ/TW về chuẩn mực đạo đức cách mạng của cán bộ, đảng viên thời kỳ mới được ban hành năm 2026.',
      },
      {
        question: 'Chỉ thị 07-CT/TW ngày 13/7/2026 quy định về nội dung gì?',
        options: ['Cải cách hành chính', 'Học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách HCM', 'Phòng chống tham nhũng', 'An sinh xã hội'],
        answer: 1,
        explanation: 'Chỉ thị 07-CT/TW hướng dẫn triển khai học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh giai đoạn 2025–2030.',
      },
      {
        question: 'Phường Thủ Dầu Một mới được thành lập từ ngày nào?',
        options: ['01/01/2025', '01/07/2025', '01/01/2026', '02/9/2025'],
        answer: 1,
        explanation: 'Theo Nghị quyết 1685/NQ-UBTVQH15, phường Thủ Dầu Một (TP.HCM) hình thành từ 01/7/2025.',
      },
    ],
    studyTips: [
      'Ưu tiên đọc chuyên mục BIO, TIMELINE, QUOTES trước khi ôn văn kiện',
      'Làm đề thi thử ít nhất 2 lần để làm quen áp lực thời gian',
      'Tham gia nhóm học tập trên website để hỏi đáp thắc mắc',
      'Ôn theo chuyên đề yếu nhất trước — đừng ôn lan man',
    ],
    note: 'Đề thi gồm 100 câu trắc nghiệm, thời gian 60 phút, tổ chức tại Nhà văn hóa phường hoặc trực tuyến trên website.',
  },
  {
    id: 'ON-THI-02',
    title: 'Ôn thi hội thi trực tuyến "Hồ Chí Minh — Sáng mãi tên Người" 2026',
    audience: 'Đảng viên, cán bộ, công chức, thanh niên phường',
    format: 'Trắc nghiệm trực tuyến toàn phường',
    duration: '45 phút',
    questionCount: 50,
    passScore: 'Đạt từ 35/50 điểm',
    topics: [
      { name: 'Thân thế & sự nghiệp Bác', weight: 30, description: 'Tiểu sử, các mốc lịch sử quan trọng, tác phẩm kinh điển' },
      { name: 'Tư tưởng & lời dạy', weight: 25, description: 'Danh ngôn, tư tưởng cốt lõi, đạo đức cách mạng' },
      { name: 'Hoạt động địa phương', weight: 20, description: 'Lịch sử Đảng bộ, mô hình KGVH, gương sáng phường' },
      { name: 'Văn kiện mới 2026', weight: 15, description: 'Đại hội XIV, nghị quyết, chỉ thị mới' },
      { name: 'Kiến thức phường Thủ Dầu Một', weight: 10, description: 'Địa giới mới, mô hình phát triển, điểm di tích' },
    ],
    sampleQuestions: [
      {
        question: 'Tác phẩm "Đường Kách Mệnh" được Bác viết năm nào?',
        options: ['1920', '1927', '1930', '1945'],
        answer: 1,
        explanation: 'Đường Kách Mệnh viết năm 1927, là tác phẩm lý luận cách mạng quan trọng của Bác.',
      },
      {
        question: 'Phường Thủ Dầu Một mới thuộc tỉnh/thành phố nào?',
        options: ['Tỉnh Bình Dương', 'TP.HCM', 'Tỉnh Đồng Nai', 'TP. Thủ Dầu Một'],
        answer: 1,
        explanation: 'Theo sắp xếp đơn vị hành chính 2 cấp 2025, phường Thủ Dầu Một thuộc TP. Hồ Chí Minh.',
      },
      {
        question: 'Bảo tàng Hồ Chí Minh tại thành phố nào?',
        options: ['Hà Nội', 'TP.HCM', 'Nghệ An', 'Cả 3'],
        answer: 3,
        explanation: 'Có 3 bảo tàng chính: Bảo tàng HCM Hà Nội, TP.HCM và Bảo tàng Hồ Chí Minh Nghệ An (quê hương).',
      },
    ],
    studyTips: [
      'Thi trực tuyến trên website — làm quen giao diện trước ngày thi',
      'Đọc tin tức phường trong chuyên mục NEWS để nắm hoạt động địa phương',
      'Xem lại các câu hỏi sai sau mỗi lần thi thử',
    ],
    note: 'Hội thi trực tuyến toàn phường tổ chức theo quý; đăng ký tại Ban Tuyên giáo phường hoặc trên website.',
  },
  {
    id: 'ON-THI-03',
    title: 'Bộ tự kiểm tra đạo đức theo QĐ 144 (Tự soi rọi hằng tháng)',
    audience: 'Cán bộ, đảng viên, công chức phường',
    format: 'Tự đánh giá + đối chiếu nhóm',
    duration: '30 phút/lần',
    questionCount: 30,
    passScore: 'Tự đánh giá trung thực — không có điểm đạt',
    topics: [
      { name: 'Cần, kiệm, liêm, chính', weight: 40, description: 'Tự đánh giá các biểu hiện đạo đức trong công việc và cuộc sống' },
      { name: 'Tự phê bình phê bình', weight: 20, description: 'Khả năng nhận lỗi, tiếp thu phê bình, góp ý đồng chí' },
      { name: 'Nêu gương & trách nhiệm', weight: 20, description: 'Gương mẫu trong chi bộ, khu phố, gia đình' },
      { name: 'Phục vụ nhân dân', weight: 20, description: 'Thái độ phục vụ, giải quyết công việc, lắng nghe ý kiến' },
    ],
    sampleQuestions: [
      {
        question: 'Khi nhận thấy đồng chí có biểu hiện sai phạm, bạn sẽ:',
        options: ['Mặc kệ — không phải việc của mình', 'Nói riêng nhắc nhở', 'Báo cáo cấp trên ngay', 'Bàn tán với người khác'],
        answer: 1,
        explanation: 'Đúng tinh thần tự phê bình phê bình: nhắc nhở riêng trước, tôn trọng đồng chí.',
      },
      {
        question: 'Trong công việc, bạn đánh giá mình về tiêu chí "liêm chính" thế nào?',
        options: ['Luôn giữ vững', 'Thỉnh thoảng dao động', 'Chưa chú ý', 'Không biết'],
        answer: 0,
        explanation: 'Tự đánh giá trung thực là yêu cầu đầu tiên; nếu dao động cần có kế hoạch sửa.',
      },
    ],
    studyTips: [
      'Làm tự đánh giá vào cuối mỗi tháng, lưu lại để theo dõi tiến bộ',
      'Trao đổi kết quả với tổ trưởng hoặc bí thư chi bộ',
      'Nếu điểm tự đánh giá thấp ở tiêu chí nào, lập kế hoạch cải thiện cụ thể',
    ],
    note: 'Bộ tự kiểm tra dùng cho mục đích tự soi rọi, không dùng để xếp loại hay đánh giá cán bộ.',
  },
];

// ============================================================================
// LỊCH KHAI GIẢNG & DIỄN HỌC NĂM 2026
// ============================================================================
export interface LearningEvent {
  id: string;
  date: string;
  title: string;
  courseCode: string;
  venue: string;
  format: LearningFormat;
  registered: number;
  capacity: number;
  status: 'DA_KHAI_GIANG' | 'SAP_KHAI_GIANG' | 'DANG_DIEU_CHINH';
  note?: string;
}

export const LEARNING_SCHEDULE_2026: LearningEvent[] = [
  { id: 'LSE-01', date: '05/10/2026', title: 'Nhập môn Tư tưởng Hồ Chí Minh cho người mới', courseCode: 'KHT-05/2026', venue: 'Nhà văn hóa phường + Zoom', format: 'KET_HOP', registered: 42, capacity: 60, status: 'DA_KHAI_GIANG' },
  { id: 'LSE-02', date: '10/11/2026', title: 'Bồi dưỡng tuyên truyền viên, báo cáo viên', courseCode: 'KHT-07/2026', venue: 'Phòng họp UBND phường', format: 'TRUC_TIEP', registered: 18, capacity: 30, status: 'DA_KHAI_GIANG' },
  { id: 'LSE-03', date: '20/10/2026', title: 'Học tập suốt đời cho thanh niên, sinh viên', courseCode: 'KHT-06/2026', venue: 'Trực tuyến (website KGVH)', format: 'TRUC_TUYEN', registered: 67, capacity: 100, status: 'DA_KHAI_GIANG' },
  { id: 'LSE-04', date: '08/01/2026', title: 'Tư tưởng HCM trong giai đoạn cách mạng mới', courseCode: 'KHT-01/2026', venue: 'Nhà văn hóa phường + Zoom', format: 'KET_HOP', registered: 35, capacity: 50, status: 'DA_KHAI_GIANG' },
  { id: 'LSE-05', date: '12/01/2026', title: 'Học tập Nghị quyết Đại hội XIV & văn kiện 2026', courseCode: 'KHT-04/2026', venue: 'Phòng họp UBND phường', format: 'KET_HOP', registered: 28, capacity: 40, status: 'SAP_KHAI_GIANG' },
  { id: 'LSE-06', date: '05/01/2027', title: 'Sáu phương pháp cách mạng HCM (CT 07-CT/TW)', courseCode: 'KHT-03/2026', venue: 'Nhà văn hóa phường', format: 'TRUC_TIEP', registered: 0, capacity: 40, status: 'SAP_KHAI_GIANG' },
  { id: 'LSE-07', date: '15/12/2026', title: 'Phổ cập kiến thức HCM cho công chức & vũ trang', courseCode: 'KHT-08/2026', venue: 'Phòng họp UBND phường', format: 'TRUC_TIEP', registered: 22, capacity: 50, status: 'DANG_DIEU_CHINH', note: 'Đang rà soát danh sách công chức tham dự' },
  { id: 'LSE-08', date: '15/01/2027', title: 'Ôn thi hội thi trực tuyến quý I/2027', courseCode: 'ON-THI-02', venue: 'Trực tuyến toàn phường', format: 'TRUC_TUYEN', registered: 0, capacity: 500, status: 'SAP_KHAI_GIANG' },
];

export const LEARNING_CONTACT = {
  unit: 'Ban Tuyên giáo Phường Thủ Dầu Một',
  address: 'Trụ sở Đảng ủy – HĐND – UBND Phường Thủ Dầu Một, TP. Hồ Chí Minh',
  phone: '(028) 3.xxx.xxxx',
  email: 'tuyengiao@phuongthudaumot.gov.vn',
  hours: 'Thứ 2 – Thứ 6: 08:00 – 11:30 & 13:30 – 17:00',
  note: 'Đăng ký học qua Ban Tuyên giáo phường, Đoàn Thanh niên hoặc trực tiếp trên website KGVH.',
};
