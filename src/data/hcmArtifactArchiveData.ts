// ============================================================================
// DỮ LIỆU CHUYÊN MỤC "HIỆN VẬT & LƯU TRỮ SỐ" — KGVH HỒ CHÍ MINH
// PHƯỜNG THỦ DẦU MỘT — Bộ sưu tập số hóa + hướng dẫn góp tư liệu/kỷ vật
// ============================================================================

export type ArtifactCategory =
  | 'VAN_KIEN'
  | 'TAC_PHAM'
  | 'HIEN_VAT'
  | 'ANH_TU_LIEU'
  | 'GHI_AM'
  | 'PHIM_TU_LIEU'
  | 'DO_CHI_TU_PHAT';

export type VerificationStatus = 'DA_THAM_DINH' | 'CHO_BO_SUNG' | 'DANG_SO_HOA';
export type DigitizedFormat = 'ANH_SCAN' | 'PDF' | 'AUDIO' | 'VIDEO' | 'MO_HINH_3D' | 'SAO_VANG_SO';

export interface ArtifactItem {
  id: string;
  code: string;
  name: string;
  era: string;
  year?: string;
  category: ArtifactCategory;
  summary: string;
  description: string;
  provenance: string;
  donor?: string;
  digitizedAs: DigitizedFormat[];
  keywords: string[];
  relatedSection?: string;
  addedAt: string;
  verification: VerificationStatus;
  mediaHint: 'document' | 'image' | 'audio' | 'video' | 'object';
  imageUrl?: string;
}

export const ARTIFACT_CATEGORY_INFO: Record<ArtifactCategory, { label: string; icon: string; color: string; desc: string }> = {
  VAN_KIEN: {
    label: 'Văn kiện gốc',
    icon: '📜',
    color: 'bg-red-100 text-red-800 border-red-300',
    desc: 'Văn bản, thư từ, bản thảo gốc của Bác và các văn kiện lịch sử',
  },
  TAC_PHAM: {
    label: 'Tác phẩm',
    icon: '📚',
    color: 'bg-amber-100 text-amber-800 border-amber-300',
    desc: 'Sách, báo, tạp chí, tác phẩm của và về Hồ Chí Minh',
  },
  HIEN_VAT: {
    label: 'Hiện vật',
    icon: '🏺',
    color: 'bg-orange-100 text-orange-800 border-orange-300',
    desc: 'Đồ vật, trang phục, dụng cụ sinh hoạt của Bác và di vật địa phương',
  },
  ANH_TU_LIEU: {
    label: 'Ảnh tư liệu',
    icon: '📷',
    color: 'bg-blue-100 text-blue-800 border-blue-300',
    desc: 'Hình ảnh lịch sử, ảnh Bác với nhân dân, ảnh địa phương xưa',
  },
  GHI_AM: {
    label: 'Ghi âm',
    icon: '🎙️',
    color: 'bg-purple-100 text-purple-800 border-purple-300',
    desc: 'Bản ghi âm giọng nói, bài phát thanh, cuộc phỏng vấn lịch sử',
  },
  PHIM_TU_LIEU: {
    label: 'Phim tư liệu',
    icon: '🎬',
    color: 'bg-pink-100 text-pink-800 border-pink-300',
    desc: 'Phim tài liệu, phim thời sự, video ghi lại các sự kiện lịch sử',
  },
  DO_CHI_TU_PHAT: {
    label: 'Đồ chỉ tự phát',
    icon: '🤲',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    desc: 'Tặng phẩm, kỷ vật, đồ lưu niệm do nhân dân, cán bộ tặng Bác hoặc học theo Bác',
  },
};

export const VERIFICATION_INFO: Record<VerificationStatus, { label: string; cls: string }> = {
  DA_THAM_DINH: { label: 'Đã thẩm định', cls: 'bg-emerald-600 text-white' },
  CHO_BO_SUNG: { label: 'Chờ bổ sung', cls: 'bg-amber-500 text-slate-950' },
  DANG_SO_HOA: { label: 'Đang số hóa', cls: 'bg-blue-600 text-white' },
};

export const DIGITIZED_FORMAT_INFO: Record<DigitizedFormat, string> = {
  ANH_SCAN: 'Ảnh scan độ nét cao',
  PDF: 'Tài liệu PDF',
  AUDIO: 'Bản ghi âm',
  VIDEO: 'Video',
  MO_HINH_3D: 'Mô hình 3D',
  SAO_VANG_SO: 'Sao vàng số',
};

// ============================================================================
// HIỆN VẬT & TƯ LIỆU TRONG BỘ SƯU TẬP SỐ (hiện có 23 bản ghi, HV-001 → HV-023)
// ============================================================================
export const ARTIFACT_ITEMS: ArtifactItem[] = [
  {
    id: 'HV-001',
    code: 'HS-001',
    name: 'Bản thảo Tuyên ngôn Độc lập (bản viết tay)',
    era: 'Thời kỳ 1941–1954',
    year: '02/9/1945',
    category: 'VAN_KIEN',
    summary: 'Bản thảo viết tay bản Tuyên ngôn Độc lập — bảo vật quốc gia được UNESCO công nhận.',
    description:
      'Bản thảo Tuyên ngôn Độc lập do chính Chủ tịch Hồ Chí Minh viết tay, được lưu giữ tại Bảo tàng Hồ Chí Minh. Đây là bảo vật quốc gia được UNESCO ghi danh vào "Ký ức thế giới" năm 2011 cùng với bản thảo "Đường Kách Mệnh".',
    provenance: 'Bảo tàng Hồ Chí Minh, Hà Nội — sao lưu số tại KGVH Phường Thủ Dầu Một',
    digitizedAs: ['ANH_SCAN', 'PDF', 'SAO_VANG_SO'],
    keywords: ['Tuyên ngôn', 'Độc lập', '1945', 'bảo vật quốc gia', 'UNESCO'],
    relatedSection: 'BOOKS',
    addedAt: '2025-08-15',
    verification: 'DA_THAM_DINH',
    mediaHint: 'document',
    imageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg',
  },
  {
    id: 'HV-002',
    code: 'HS-002',
    name: 'Bản thảo Di chúc (các bản thảo 1965–1969)',
    era: 'Thời kỳ 1954–1969',
    year: '1965–1969',
    category: 'VAN_KIEN',
    summary: 'Toàn bộ các bản thảo Di chúc của Bác qua nhiều lần chỉnh sửa cho đến khi Người qua đời.',
    description:
      'Di chúc của Chủ tịch Hồ Chí Minh là văn kiện chính trị – đạo đức đặc biệt, được viết và sửa nhiều lần trong những năm cuối đời. Các bản thảo lưu tại Bảo tàng Hồ Chí Minh, phản ánh tâm huyết và sự khiêm tốn của Người.',
    provenance: 'Bảo tàng Hồ Chí Minh, Hà Nội',
    digitizedAs: ['ANH_SCAN', 'PDF'],
    keywords: ['Di chúc', 'bản thảo', '1969', 'lời cuối'],
    relatedSection: 'BOOKS',
    addedAt: '2025-08-20',
    verification: 'DA_THAM_DINH',
    mediaHint: 'document',
    imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
  },
  {
    id: 'HV-003',
    code: 'HS-003',
    name: 'Chiếc áo len nâu Bác mặc mùa đông',
    era: 'Thời kỳ 1945–1954',
    year: '~1950',
    category: 'HIEN_VAT',
    summary: 'Chiếc áo len nâu giản dị của Bác — biểu tượng lối sống khiêm tốn, gần gũi.',
    description:
      'Chiếc áo len màu nâu giản dị được Bác mặc trong những năm kháng chiến chống Pháp. Hiện vật được lưu giữ tại Bảo tàng Hồ Chí Minh và thường xuyên được trưng bày trong các triển lãm về lối sống của Bác.',
    provenance: 'Bảo tàng Hồ Chí Minh, Hà Nội',
    digitizedAs: ['ANH_SCAN', 'MO_HINH_3D'],
    keywords: ['áo len', 'lối sống giản dị', 'hiện vật', 'mùa đông'],
    relatedSection: 'EXHIBIT',
    addedAt: '2025-09-01',
    verification: 'DA_THAM_DINH',
    mediaHint: 'object',
    imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
  },
  {
    id: 'HV-004',
    code: 'HS-004',
    name: 'Bộ mây tre và đôi dép cao su của Bác',
    era: 'Thời kỳ 1945–1969',
    year: '~1960',
    category: 'HIEN_VAT',
    summary: 'Bộ mây tre và dép cao su Bác thường dùng — biểu tượng cuộc sống giản dị, không xa hoa.',
    description:
      'Bác Hồ nổi tiếng với lối sống giản dị: mặc áo nâu, đi dép cao su, dùng đồ mây tre. Những hiện vật này được trưng bày tại các bảo tàng và trở thành biểu tượng của tinh thần "Cần, Kiệm, Liêm, Chính".',
    provenance: 'Bảo tàng Hồ Chí Minh, Hà Nội',
    digitizedAs: ['ANH_SCAN', 'MO_HINH_3D'],
    keywords: ['mây tre', 'dép cao su', 'giản dị', 'Cần Kiệm Liêm Chính'],
    relatedSection: 'EXHIBIT',
    addedAt: '2025-09-05',
    verification: 'DA_THAM_DINH',
    mediaHint: 'object',
    imageUrl: '/assets/hcm-space/relic_nha_san.jpg',
  },
  {
    id: 'HV-005',
    code: 'HS-005',
    name: 'Bức ảnh "Bác Hồ với thiếu nhi" / thư tay dạy học',
    era: 'Thời kỳ 1950–1960',
    year: '~1955',
    category: 'ANH_TU_LIEU',
    summary: 'Bức ảnh và thư tay Bác gửi thiếu nhi, học sinh — biểu tượng tình thương của Bác.',
    description:
      'Bác Hồ có nhiều bức ảnh với thiếu nhi và thư tay dạy bảo các cháu học tập. Những tư liệu này thể hiện tình cảm sâu nặng của Bác với thế hệ trẻ Việt Nam.',
    provenance: 'Lưu trữ tại Bảo tàng HCM và các bảo tàng địa phương',
    digitizedAs: ['ANH_SCAN', 'PDF'],
    keywords: ['thiếu nhi', 'thư tay', 'ảnh', 'dạy học'],
    relatedSection: 'KIDS',
    addedAt: '2025-09-10',
    verification: 'DA_THAM_DINH',
    mediaHint: 'image',
    imageUrl: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
  },
  {
    id: 'HV-006',
    code: 'HS-006',
    name: 'Bản ghi âm giọng nói Bác Hồ (VOV lưu trữ)',
    era: 'Thời kỳ 1945–1969',
    year: '1945–1969',
    category: 'GHI_AM',
    summary: 'Các bản ghi âm giọng nói nguyên bản của Bác phát trên Đài Tiếng nói Việt Nam.',
    description:
      'Giọng nói của Chủ tịch Hồ Chí Minh được lưu trữ tại Đài Tiếng nói Việt Nam (VOV) với nhiều bản ghi âm lịch sử. Một số bản ghi được phát lại trong chuyên mục Đa phương tiện của website.',
    provenance: 'Đài Tiếng nói Việt Nam (VOV) — bản quyền thuộc VOV',
    digitizedAs: ['AUDIO'],
    keywords: ['giọng nói', 'VOV', 'ghi âm', 'phát thanh'],
    relatedSection: 'MEDIA',
    addedAt: '2025-09-15',
    verification: 'DA_THAM_DINH',
    mediaHint: 'audio',
    imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
  },
  {
    id: 'HV-007',
    code: 'HS-007',
    name: 'Phim tư liệu "Đời Bác" / "Những người áo vải"',
    era: 'Thời kỳ 1990–2010',
    year: '~1990',
    category: 'PHIM_TU_LIEU',
    summary: 'Phim tài liệu kinh điển về cuộc đời và sự nghiệp của Chủ tịch Hồ Chí Minh.',
    description:
      '"Những người áo vải" (1990) và "Đời Bác" là những phim tài liệu kinh điển về cuộc đời Bác, được nhiều thế hệ người Việt xem đi xem lại. Một số đoạn được số hóa và giới thiệu trên website.',
    provenance: 'Xưởng phim truyện Việt Nam / các đài truyền hình',
    digitizedAs: ['VIDEO', 'PDF'],
    keywords: ['phim tư liệu', 'Đời Bác', 'Những người áo vải', 'video'],
    relatedSection: 'MEDIA',
    addedAt: '2025-09-20',
    verification: 'DA_THAM_DINH',
    mediaHint: 'video',
    imageUrl: '/assets/hcm-space/card-cuoc-doi.jpg',
  },
  {
    id: 'HV-008',
    code: 'HS-008',
    name: 'Ảnh Chùa Hội Khánh xưa (khoảng 1930–1940)',
    era: 'Thời kỳ 1930–1945',
    year: '~1935',
    category: 'ANH_TU_LIEU',
    summary: 'Ảnh tư liệu Chùa Hội Khánh thời xưa — nơi cụ Phó bảng Nguyễn Sinh Sắc từng tu hành.',
    description:
      'Chùa Hội Khánh (Tổ đình Chùa Hội Khánh) là di tích lịch sử gắn với cụ Phó bảng Nguyễn Sinh Sắc — thân phụ Chủ tịch Hồ Chí Minh — từng tu hành và giảng đạo tại đây. Các bức ảnh đen trắng chụp khoảng 1930–1940 ghi lại kiến trúc gỗ ba gian, khuôn viên đình chùa và sinh hoạt tín ngưỡng của cư dân Đất Thủ thời thuộc Pháp. Đây là tư liệu quý để tái hiện diện mạo chùa xưa trước các lần trùng tu.',
    provenance:
      'Di tích Tổ đình Chùa Hội Khánh (phường Thủ Dầu Một) & tư liệu gia đình địa phương — trích dẫn nguồn: hồ sơ di tích lưu trữ tại UBND phường và Ban Quản lý di tích địa phương',
    digitizedAs: ['ANH_SCAN'],
    keywords: ['Chùa Hội Khánh', 'Nguyễn Sinh Sắc', 'ảnh xưa', 'di tích địa phương'],
    relatedSection: 'TDM_HOUSE',
    addedAt: '2025-10-01',
    verification: 'DANG_SO_HOA',
    mediaHint: 'image',
    imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
  },
  {
    id: 'HV-009',
    code: 'HS-009',
    name: 'Hiện vật Tháp Đồng hồ chợ Thủ Dầu Một (1935)',
    era: 'Thời kỳ thuộc Pháp',
    year: '1935',
    category: 'HIEN_VAT',
    summary: 'Tháp đồng hồ hình bát giác 4 mặt của chợ Thủ Dầu Một — biểu tượng thương mại xưa.',
    description:
      'Tháp đồng hồ được xây dựng năm 1935 tại chợ Thủ Dầu Một (nay là chợ Thủ Dầu Một mới) là kiến trúc Pháp tiêu biểu, từng là biểu tượng trung tâm thương mại của Đất Thủ. Hiện vật số được ghi nhận trong bộ sưu tập di tích địa phương.',
    provenance: 'Di tích chợ Thủ Dầu Một — lưu giữ tại UBND phường',
    digitizedAs: ['ANH_SCAN', 'MO_HINH_3D'],
    keywords: ['tháp đồng hồ', 'chợ Thủ Dầu Một', '1935', 'kiến trúc Pháp'],
    relatedSection: 'TDM_HOUSE',
    addedAt: '2025-10-05',
    verification: 'DA_THAM_DINH',
    mediaHint: 'object',
    imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
  },
  {
    id: 'HV-010',
    code: 'HS-010',
    name: 'Đồ thờ & hiện vật Đình Phú Cường',
    era: 'Thời kỳ tiền thuộc Pháp',
    year: 'Thế kỷ 19',
    category: 'HIEN_VAT',
    summary: 'Đồ thờ, hoành phi, câu đối tại Đình Phú Cường — trung tâm tín ngưỡng Bình An – Thủ Dầu Một.',
    description:
      'Đình Phú Cường là đình thần thờ Thành hoàng Bổn cảnh, trung tâm sinh hoạt tín ngưỡng lâu đời của cư dân Thủ Dầu Một. Bộ sưu tập đồ thờ, hoành phi, câu đối được gìn giữ và số hóa phục vụ nghiên cứu.',
    provenance: 'Đình Phú Cường — ban quản lý di tích phường',
    digitizedAs: ['ANH_SCAN'],
    keywords: ['Đình Phú Cường', 'thành hoàng', 'đồ thờ', 'tín ngưỡng'],
    relatedSection: 'TDM_HOUSE',
    addedAt: '2025-10-10',
    verification: 'DA_THAM_DINH',
    mediaHint: 'object',
    imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
  },
  {
    id: 'HV-011',
    code: 'HS-011',
    name: 'Báo chí tư liệu về hoạt động KGVH tại Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    era: 'Thời kỳ 2016–2025',
    year: '2016–2025',
    category: 'TAC_PHAM',
    summary: 'Các cơ quan báo chí, truyền thông đưa tin về phong trào xây dựng Không gian VH HCM tại địa phương.',
    description:
      'Bộ sưu tập báo chí và tư liệu truyền thông đưa tin về hoạt động học tập, thực hành theo Bác tại Phường Thủ Dầu Một, TP. Hồ Chí Minh qua các năm — gồm các bài viết, tin ngắn, hình ảnh hoạt động trên báo địa phương (như báo Đất Thủ, các cơ quan thông tấn), trang thông tin điện tử của Đảng ủy – UBND phường và các kỷ yếu sơ kết phong trào. Một số số báo cũ được scan lưu trữ dạng PDF.',
    provenance:
      'Thư viện báo chí các cơ quan — bản scan số; trích dẫn nguồn: Thư viện Khoa học Kỹ thuật tỉnh/thành phố và kho lưu trữ báo chí địa phương',
    digitizedAs: ['ANH_SCAN', 'PDF'],
    keywords: ['báo chí', 'Phường Thủ Dầu Một', 'TP. Hồ Chí Minh', 'KGVH', 'tin tức'],
    relatedSection: 'NEWS',
    addedAt: '2025-10-15',
    verification: 'DANG_SO_HOA',
    mediaHint: 'document',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
  },
  {
    id: 'HV-012',
    code: 'HS-012',
    name: 'Sổ lưu niệm & bút tích cán bộ học tập theo Bác',
    era: 'Thời kỳ 2020–2026',
    year: '2020–2026',
    category: 'DO_CHI_TU_PHAT',
    summary: 'Sổ lưu niệm, bút tích, thư cảm ơn của cán bộ, đảng viên gửi đến Bác và các địa chỉ đỏ.',
    description:
      'Những cuốn sổ lưu niệm, bút tích, thiệp viết tay và thư cảm ơn do cán bộ, đảng viên, nhân dân gửi đến Bác Hồ và các địa chỉ đỏ (Nhà lưu niệm, Bảo tàng, di tích lịch sử) được lưu giữ như hiện vật tinh thần. Tại phường, hiện vật tương tự đang được sưu tầm qua phong trào "Góp tư liệu học tập theo Bác" — mỗi cuốn sổ ghi lại lời hứa, việc làm cụ thể của người viết. Thông tin niên đại, kích thước, người tặng sẽ được bổ sung khi hiện vật gốc được tiếp nhận và thẩm định.',
    provenance:
      'Lưu trữ tại các di tích, bảo tàng và gia đình cán bộ lão thành; trích dẫn nguồn: quy trình tiếp nhận hiện vật tại Ban Tuyên giáo Phường Thủ Dầu Một (xem mục Hướng dẫn góp tư liệu)',
    digitizedAs: ['ANH_SCAN', 'PDF'],
    keywords: ['sổ lưu niệm', 'bút tích', 'thư cảm ơn', 'kỷ vật'],
    relatedSection: 'EXEMPLARY_PEOPLE',
    addedAt: '2025-10-20',
    verification: 'CHO_BO_SUNG',
    mediaHint: 'document',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
  },
  {
    id: 'HV-013',
    code: 'HS-013',
    name: 'Kỷ vật 90 năm thành lập Đảng tại Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    era: 'Thời kỳ 1930–2020',
    year: '1930–2020',
    category: 'ANH_TU_LIEU',
    summary: 'Ảnh, tài liệu, hiện vật kỷ niệm 90 năm thành lập Đảng Cộng sản Việt Nam tại Phường Thủ Dầu Một, TP. Hồ Chí Minh.',
    description:
      'Bộ sưu tập ảnh và tài liệu về quá trình thành lập, phát triển của Đảng bộ Bình Dương và Thủ Dầu Một qua các thời kỳ — từ giai đoạn tiền khởi nghĩa, kháng chiến chống Pháp (Đảng bộ huyện Thủ Dầu Một hoạt động trong vùng kháng chiến), đến 90 năm thành lập Đảng (1930–2020). Bao gồm ảnh đen trắng các kỳ đại hội, trang phục lịch sử, bản thảo nghị quyết và kỷ yếu sơ kết.',
    provenance:
      'Lưu trữ tại Đảng ủy và Ban Lưu trữ tỉnh (nay là lưu trữ cấp phường); trích dẫn nguồn: kỷ yếu và tài liệu kỷ niệm 90 năm thành lập Đảng Cộng sản Việt Nam tại Bình Dương',
    digitizedAs: ['ANH_SCAN', 'PDF'],
    keywords: ['90 năm Đảng', 'Bình Dương', 'lịch sử Đảng', 'kỷ niệm'],
    relatedSection: 'PARTY_HISTORY',
    addedAt: '2025-10-25',
    verification: 'DANG_SO_HOA',
    mediaHint: 'image',
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
  },
  {
    id: 'HV-014',
    code: 'HS-014',
    name: 'Bản in đầu "Nhật ký trong tù" (1942–1943)',
    era: 'Thời kỳ kháng chiến chống Pháp',
    year: '1943',
    category: 'TAC_PHAM',
    summary: 'Bản in đầu tiên của tập thơ "Nhật ký trong tù" — đỉnh cao thơ ca cách mạng của Bác.',
    description:
      '"Nhật ký trong tù" (1942–1943) là tập thơ viết trong 13 tháng bị giam cầm của Bác tại các nhà lao Trung Quốc. Bản in đầu tiên là bảo vật của nền văn học cách mạng Việt Nam.',
    provenance: 'Bảo tàng Hồ Chí Minh, Hà Nội',
    digitizedAs: ['ANH_SCAN', 'PDF'],
    keywords: ['Nhật ký trong tù', 'thơ', '1943', 'bảo vật'],
    relatedSection: 'BOOKS',
    addedAt: '2025-11-01',
    verification: 'DA_THAM_DINH',
    mediaHint: 'document',
    imageUrl: '/assets/hcm-space/card-tac-pham.jpg',
  },
  {
    id: 'HV-015',
    code: 'HS-015',
    name: 'Hiện vật mây tre Bác tặng đồng chí, đồng bào',
    era: 'Thời kỳ 1945–1969',
    year: '~1955',
    category: 'DO_CHI_TU_PHAT',
    summary: 'Những món quà mây tre giản dị Bác tặng cho đồng chí, đồng bào — biểu tượng tình cảm khiêm tốn.',
    description:
      'Những món quà mây tre — chiếu cói, mành, túi xách — giản dị Bác tặng cho đồng chí, đồng bào, thể hiện lối sống cần kiệm, gần gũi. Phần lớn hiện vật này được lưu giữ tại Bảo tàng Hồ Chí Minh và các bảo tàng địa phương; một số hiện vật tương tự do người dân Đất Thủ tặng lại trong các đợt sưu tầm hiện vật học theo Bác. Thông tin kích thước, chất liệu chi tiết sẽ bổ sung sau khi có hồ sơ thẩm định gốc.',
    provenance:
      'Bảo tàng Hồ Chí Minh & gia đình nhân chứng lịch sử; trích dẫn nguồn: hồ sơ hiện vật trưng bày tại Bảo tàng Hồ Chí Minh',
    digitizedAs: ['ANH_SCAN'],
    keywords: ['mây tre', 'quà tặng', 'hiện vật', 'giản dị'],
    relatedSection: 'EXHIBIT',
    addedAt: '2025-11-05',
    verification: 'DANG_SO_HOA',
    mediaHint: 'object',
    imageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
  },
  {
    id: 'HV-016',
    code: 'HS-016',
    name: 'Ảnh Bác và nhân dân Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    era: 'Thời kỳ 1954–1975',
    year: '~1960',
    category: 'ANH_TU_LIEU',
    summary: 'Ảnh tư liệu Bác Hồ thăm hoặc gặp gỡ nhân dân miền Đông Nam Bộ — đang được nghiên cứu bổ sung.',
    description:
      'Một số bức ảnh và tư liệu về Bác Hồ liên quan đến miền Đông Nam Bộ và Bình Dương đang được các cơ quan nghiên cứu, lưu trữ bổ sung. Các nguồn đang được đối chiếu gồm: tư liệu của các cơ quan lưu trữ trung ương và địa phương, ảnh tư liệu gia đình các nhân chứng lịch sử từng gặp Bác, và ấn phẩm của Viện Hồ Chí Minh. KGVH phường cam kết cập nhật khi có tư liệu xác thực, không đăng tải hình ảnh chưa thẩm định.',
    provenance:
      'Đang nghiên cứu — các cơ quan lưu trữ trung ương và địa phương; trích dẫn nguồn: Viện Hồ Chí Minh và Ban Lưu trữ phường',
    digitizedAs: ['ANH_SCAN'],
    keywords: ['Bác và nhân dân', 'Bình Dương', 'miền Đông', 'đang nghiên cứu'],
    relatedSection: 'TDM_HOUSE',
    addedAt: '2025-11-10',
    verification: 'CHO_BO_SUNG',
    mediaHint: 'image',
    imageUrl: '/assets/hcm-space/bac-trong-cay-card.jpg',
  },
  {
    id: 'HV-017',
    code: 'HS-017',
    name: 'Hiện vật gia đình cán bộ lão thành cách mạng Đất Thủ',
    era: 'Thời kỳ kháng chiến & xây dựng',
    year: '1945–1986',
    category: 'HIEN_VAT',
    summary: 'Kỷ vật gia đình các cán bộ lão thành, chiến sĩ cách mạng từng hoạt động tại Đất Thủ.',
    description:
      'Những kỷ vật gia đình: huân chương, ảnh chiến đấu, thư từ, dụng cụ lao động, bút tích của các cán bộ lão thành, chiến sĩ cách mạng từng hoạt động trên địa bàn Thủ Dầu Một qua các thời kỳ — từ thời kỳ kháng chiến chống Pháp, chống Mỹ đến công cuộc xây dựng và đổi mới. Hiện vật được tiếp nhận thông qua phong trào sưu tầm "Hiện vật học theo Bác" do Đảng ủy phường phát động, sau đó thẩm định, số hóa trước khi đưa vào bộ sưu tập.',
    provenance:
      'Gia đình cán bộ lão thành & Di tích lịch sử phường; trích dẫn nguồn: danh sách hiện vật tiếp nhận qua phong trào sưu tầm của Ban Tuyên giáo Phường Thủ Dầu Một',
    digitizedAs: ['ANH_SCAN', 'PDF'],
    keywords: ['kỷ vật gia đình', 'cán bộ lão thành', 'chiến sĩ cách mạng', 'Đất Thủ'],
    relatedSection: 'PARTY_HISTORY',
    addedAt: '2025-11-15',
    verification: 'CHO_BO_SUNG',
    mediaHint: 'object',
    imageUrl: '/assets/hcm-space/ben-nha-rong-06.jpg',
  },
  {
    id: 'HV-018',
    code: 'HS-018',
    name: 'Bản đồ & ảnh địa chỉ đỏ Thủ Dầu Một (số hóa)',
    era: 'Thời kỳ 1930–2025',
    year: '1930–2025',
    category: 'ANH_TU_LIEU',
    summary: 'Bản đồ số và ảnh tư liệu các địa chỉ đỏ, di tích lịch sử trên địa bàn phường Thủ Dầu Một.',
    description:
      'Bộ sưu tập bản đồ số, ảnh tư liệu các địa chỉ đỏ, di tích lịch sử cách mạng và văn hóa trên địa bàn phường Thủ Dầu Một — từ Chùa Hội Khánh, Đình Phú Cường đến các địa điểm kháng chiến.',
    provenance: 'KGVH Phường Thủ Dầu Một — tổng hợp từ các nguồn lưu trữ',
    digitizedAs: ['ANH_SCAN', 'MO_HINH_3D'],
    keywords: ['địa chỉ đỏ', 'di tích', 'bản đồ số', 'Thủ Dầu Một'],
    relatedSection: 'RED_MAP',
    addedAt: '2025-11-20',
    verification: 'DA_THAM_DINH',
    mediaHint: 'image',
    imageUrl: '/assets/hcm-space/card-khong-gian-3d.jpg',
  },
  // ========================================================================
  // BỔ SUNG HIỆN VẬT ĐỊA PHƯƠNG THỦ DẦU MỘT / BÌNH DƯƠNG (sưu tầm, dự kiến)
  // ========================================================================
  {
    id: 'HV-019',
    code: 'HS-019',
    name: 'Đồ gốm sứ làng nghề truyền thống Phú Cường',
    era: 'Thời kỳ truyền thống đến hiện đại',
    year: 'Thế kỷ 20–21',
    category: 'HIEN_VAT',
    summary: 'Chậu, bình, đồ trang trí bằng gốm sứ do nghệ nhân làng nghề truyền thống vùng Phú Cường – Thủ Dầu Một sản xuất.',
    description:
      'Vùng Thủ Dầu Một (Bình Dương cũ) có nghề gốm sứ truyền thống lâu đời, gắn với đời sống sinh hoạt và tín ngưỡng của cư dân Đất Thủ. Các hiện vật gồm bình hoa, chậu cảnh, đồ thờ bằng gốm sứ sẽ được sưu tầm từ nghệ nhân, gia đình làng nghề và đưa vào trưng bày tại Không gian Văn hóa Hồ Chí Minh để minh họa bản sắc văn hóa địa phương. Thông tin kích thước, chất liệu cụ thể sẽ được ghi nhận khi tiếp nhận hiện vật gốc và thẩm định.',
    provenance: 'Sưu tầm dự kiến — nghệ nhân làng nghề gốm sứ truyền thống vùng Phú Cường; phối hợp Ban Tuyên giáo Phường Thủ Dầu Một',
    donor: 'Sưu tầm cộng đồng (dự kiến)',
    digitizedAs: ['ANH_SCAN'],
    keywords: ['gốm sứ', 'làng nghề', 'Phú Cường', 'bản sắc địa phương', 'đồ thờ'],
    relatedSection: 'TDM_HOUSE',
    addedAt: '2026-01-10',
    verification: 'CHO_BO_SUNG',
    mediaHint: 'object',
    imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
  },
  {
    id: 'HV-020',
    code: 'HS-020',
    name: 'Ảnh Đảng bộ Thủ Dầu Một thời kỳ đầu thành lập và kháng chiến',
    era: 'Thời kỳ 1930–1975',
    year: '1930–1975',
    category: 'ANH_TU_LIEU',
    summary: 'Ảnh tư liệu các kỳ đại hội Đảng bộ, sinh hoạt chi bộ và hoạt động cách mạng trên địa bàn Thủ Dầu Một thời thuộc Pháp.',
    description:
      'Bộ sưu tập ảnh đen trắng ghi lại quá trình thành lập, phát triển của Đảng bộ huyện Thủ Dầu Một trong vùng kháng chiến, các kỳ đại hội Đảng bộ, hoạt động của các chi bộ cơ sở và đoàn thể cách mạng trên địa bàn. Ảnh được sưu tầm từ nguồn lưu trữ chính thống và gia đình nhân chứng lịch sử, đang trong quá trình đối chiếu, xác thực niên đại và chú thích trước khi đưa lên số.',
    provenance: 'Sưu tầm dự kiến — nguồn lưu trữ chính thống (Đảng ủy, Ban Lưu trữ) & gia đình nhân chứng lịch sử; trích dẫn nguồn: hồ sơ sưu tầm của Ban Xây dựng Đảng phường',
    donor: 'Sưu tầm cộng đồng (dự kiến)',
    digitizedAs: ['ANH_SCAN', 'PDF'],
    keywords: ['Đảng bộ Thủ Dầu Một', 'kháng chiến', 'đại hội Đảng', 'ảnh lịch sử', 'Đất Thủ'],
    relatedSection: 'PARTY_HISTORY',
    addedAt: '2026-01-12',
    verification: 'DANG_SO_HOA',
    mediaHint: 'image',
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
  },
  {
    id: 'HV-021',
    code: 'HS-021',
    name: 'Sổ lưu niệm các ngày lễ lớn tại Phường Thủ Dầu Một',
    era: 'Thời kỳ 2020–2026',
    year: '2020–2026',
    category: 'DO_CHI_TU_PHAT',
    summary: 'Sổ lưu niệm, bút tích của cán bộ, đảng viên, nhân dân ghi lại các hoạt động kỷ niệm ngày lễ Bác tại phường.',
    description:
      'Tại các sự kiện kỷ niệm 19/5, 2/9, ngày Thành lập Quân đội, ngày Văn hóa Việt Nam tại Nhà Truyền thống phường, cán bộ và nhân dân thường lưu bút tích, lời cảm tưởng vào sổ lưu niệm. Những trang sổ này là hiện vật tinh thần phản ánh sinh hoạt văn hóa của cộng đồng Đất Thủ. Đang trong quá trình sưu tầm và số hóa từng trang.',
    provenance: 'Sưu tầm dự kiến — Nhà Truyền thống Phường Thủ Dầu Một & các cơ quan đoàn thể; phối hợp Ban Tuyên giáo phường',
    donor: 'Sưu tầm cộng đồng (dự kiến)',
    digitizedAs: ['ANH_SCAN', 'PDF'],
    keywords: ['sổ lưu niệm', 'bút tích', 'ngày lễ Bác', 'hiện vật tinh thần', 'Nhà Truyền thống'],
    relatedSection: 'EXEMPLARY_PEOPLE',
    addedAt: '2026-01-15',
    verification: 'CHO_BO_SUNG',
    mediaHint: 'document',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
  },
  {
    id: 'HV-022',
    code: 'HS-022',
    name: 'Ảnh chợ Thủ Dầu Một và tháp đồng hồ trước 1975',
    era: 'Thời kỳ thuộc Pháp đến trước 1975',
    year: '~1940–1970',
    category: 'ANH_TU_LIEU',
    summary: 'Ảnh tư liệu khu chợ Thủ Dầu Một xưa, tháp đồng hồ và hoạt động thương mại sầm uất của trung tâm Đất Thủ.',
    description:
      'Chợ Thủ Dầu Một từng là trung tâm thương mại sầm uất nhất vùng, nơi tập trung hoạt động mua bán của các thương nhân Đất Thủ. Bộ sưu tập ảnh gồm toàn cảnh chợ, tháp đồng hồ, các sạp hàng, xe xích lô và hoạt động buôn bán sôi động — tư liệu quý để tái hiện đời sống kinh tế – văn hóa địa phương trước khi đô thị hóa. Đang đối chiếu nguồn lưu trữ và xác thực niên đại.',
    provenance: 'Sưu tầm dự kiến — nguồn: tư liệu gia đình thương nhân, ảnh lưu trữ địa phương; phối hợp Ban Tuyên giáo Phường Thủ Dầu Một',
    donor: 'Sưu tầm cộng đồng (dự kiến)',
    digitizedAs: ['ANH_SCAN'],
    keywords: ['chợ Thủ Dầu Một', 'tháp đồng hồ', 'thương mại', 'ảnh xưa', 'Đất Thủ'],
    relatedSection: 'TDM_HOUSE',
    addedAt: '2026-01-18',
    verification: 'DANG_SO_HOA',
    mediaHint: 'image',
    imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
  },
  {
    id: 'HV-023',
    code: 'HS-023',
    name: 'Kỷ vật lưu niệm gắn với cụ Phó bảng Nguyễn Sinh Sắc tại Hội Khánh',
    era: 'Cuối thế kỷ 19 – đầu thế kỷ 20',
    year: '1890–1910',
    category: 'HIEN_VAT',
    summary: 'Kỷ vật, tư liệu lưu niệm liên quan cụ Phó bảng Nguyễn Sinh Sắc — thân phụ Chủ tịch Hồ Chí Minh — tại Tổ đình Chùa Hội Khánh.',
    description:
      'Cụ Phó bảng Nguyễn Sinh Sắc từng tu hành, giảng đạo tại Hội Khánh, Thủ Dầu Một. Các kỷ vật lưu niệm gồm câu đối, hoành phi, tư liệu về cuộc đời cụ và gia đình họ Nguyễn Sinh được lưu giữ tại di tích và nhà thờ/nhà lưu niệm địa phương. Đây là hiện vật quý gắn với cội nguồn gia đình Bác Hồ tại Đất Thủ. Đang khảo sát và sưu tầm, thông tin chi tiết sẽ bổ sung sau khi có hồ sơ thẩm định.',
    provenance: 'Sưu tầm dự kiến — Di tích Tổ đình Chùa Hội Khánh và cơ quan lưu trữ địa phương; phối hợp Ban Tuyên giáo phường',
    donor: 'Sưu tầm cộng đồng (dự kiến)',
    digitizedAs: ['ANH_SCAN'],
    keywords: ['Nguyễn Sinh Sắc', 'Hội Khánh', 'Phó bảng', 'cội nguồn Bác Hồ', 'di tích địa phương'],
    relatedSection: 'TDM_HOUSE',
    addedAt: '2026-01-20',
    verification: 'CHO_BO_SUNG',
    mediaHint: 'object',
    imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
  },
];

// ============================================================================
// THỐNG KÊ & PHÂN LOẠI BỘ SƯU TẬP
// ============================================================================
export function getArtifactStats() {
  const byCategory = ARTIFACT_ITEMS.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const byVerification = ARTIFACT_ITEMS.reduce((acc, item) => {
    acc[item.verification] = (acc[item.verification] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    total: ARTIFACT_ITEMS.length,
    byCategory,
    byVerification,
    digitized: ARTIFACT_ITEMS.filter((i) => i.digitizedAs.length > 0).length,
    pendingReview: ARTIFACT_ITEMS.filter((i) => i.verification === 'CHO_BO_SUNG').length,
  };
}

// ============================================================================
// HƯỚNG DẪN GÓP TƯ LIỆU / KỶ VẬT
// ============================================================================
export interface DonationStep {
  step: number;
  title: string;
  detail: string;
}

export interface WhatToDonate {
  category: string;
  examples: string[];
}

export const ARTIFACT_DONATION_GUIDELINES = {
  intro:
    'Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một trân trọng tiếp nhận mọi đóng góp tư liệu, hiện vật, kỷ vật có giá trị lịch sử, văn hóa liên quan đến Bác Hồ và truyền thống cách mạng, văn hóa Đất Thủ.',
  whatToDonate: [
    {
      category: 'Văn kiện & thư từ',
      examples: ['Thư tay, bút tích, văn bản lịch sử', 'Sổ lưu niệm, sổ vàng ghi công', 'Tài liệu, báo chí, sách báo cũ'],
    },
    {
      category: 'Hiện vật & kỷ vật',
      examples: ['Đồ dùng, trang phục, dụng cụ sinh hoạt', 'Huân chương, bằng khen, giấy khen', 'Kỷ vật gia đình cán bộ lão thành'],
    },
    {
      category: 'Ảnh & phim tư liệu',
      examples: ['Ảnh đen trắng, ảnh màu lịch sử', 'Phim tư liệu, video ghi lại sự kiện', 'Bản ghi âm giọng nói, bài phát thanh'],
    },
    {
      category: 'Đồ chỉ tự phát',
      examples: ['Quà tặng, đồ lưu niệm học theo Bác', 'Thư cảm ơn, thiệp viết tay', 'Tác phẩm văn nghệ, thơ ca về Bác'],
    },
  ] as WhatToDonate[],
  steps: [
    {
      step: 1,
      title: 'Liên hệ & đăng ký',
      detail: 'Liên hệ Ban Tuyên giáo phường hoặc điền form "Góp tư liệu" trên website để đăng ký đóng góp.',
    },
    {
      step: 2,
      title: 'Kiểm định & đánh giá',
      detail: 'Hội đồng chuyên môn kiểm tra tính xác thực, giá trị lịch sử, văn hóa của hiện vật/tư liệu.',
    },
    {
      step: 3,
      title: 'Số hóa & lưu trữ',
      detail: 'Hiện vật được chụp ảnh scan, ghi âm, làm mô hình 3D (nếu phù hợp); tư liệu số lưu trữ an toàn.',
    },
    {
      step: 4,
      title: 'Giới thiệu & lan tỏa',
      detail: 'Hiện vật được đưa vào bộ sưu tập số, giới thiệu trên website và các hoạt động văn hóa của phường.',
    },
  ] as DonationStep[],
  contact: {
    unit: 'Ban Tuyên giáo Phường Thủ Dầu Một',
    address: 'Trụ sở Đảng ủy – HĐND – UBND Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    phone: '(028) 3.xxx.xxxx',
    email: 'tuyengiao@phuongthudaumot.gov.vn',
    hours: 'Thứ 2 – Thứ 6: 08:00 – 11:30 & 13:30 – 17:00; Thứ 7: 08:00 – 11:30',
  },
  digitizationService:
    'Dịch vụ số hóa miễn phí: chụp ảnh scan tài liệu, khôi phục ảnh cũ, ghi âm lại tư liệu. Đặt lịch trước qua Ban Tuyên giáo phường.',
  note: 'Mọi đóng góp đều được ghi nhận tên người tặng (nếu muốn) và lưu trữ vĩnh viễn trong bộ sưu tập số KGVH phường.',
};

// ============================================================================
// THỐNG KÊ ĐÓNG GÓP (minh bạch)
// ============================================================================
export const ARTIFACT_CONTRIBUTION_STATS = {
  totalItems: ARTIFACT_ITEMS.length,
  totalDonors: 12,
  totalDigitizedPages: 2847,
  totalAudioHours: 36,
  totalVideoHours: 12,
  lastUpdated: '30/11/2026',
};
