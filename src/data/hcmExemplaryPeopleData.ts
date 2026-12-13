export type ExemplaryCategory =
  | 'CAN_BO_DANG_VIEN'
  | 'THANH_NIEN'
  | 'PHU_NU'
  | 'CUU_CHIEN_BINH'
  | 'LUC_LUONG_VU_TRANG'
  | 'GIAO_DUC_Y_TE'
  | 'QUAN_CHUNG_NHAN_DAN';

export type ExemplaryTheme = 'NGUOI_TOT_VIEC_TOT' | 'AN_SINH_XA_HOI' | 'HOC_TAP_LAM_THEO_BAC';
export type ExemplarySource = 'FANPAGE_DAT_THU' | 'MANUAL_LOCAL';

export interface ExemplaryPerson {
  id: string;
  title?: string;
  fullName: string;
  birthYear?: number;
  gender?: 'NAM' | 'NU';
  khuPho: 'Khu phố 1' | 'Khu phố 2' | 'Khu phố 3' | 'Khu phố 4' | 'Khu phố 5' | 'Toàn phường';
  role: string;
  unit: string;
  theme: ExemplaryTheme;
  themeLabel: string;
  category: ExemplaryCategory;
  categoryLabel: string;
  source: ExemplarySource;
  sourceLabel: string;
  sourceUrl?: string; // Link bài viết gốc trên Fanpage Đất Thủ Quê Hương Tôi hoặc Báo chí
  recognitionDate: string; // ISO date / Month (Tất cả từ sau 01/07/2025 đến nay)
  periodLabel: string;
  honorTitle: string; // e.g. "Gương Dân vận khéo tiêu biểu", "Mô hình an sinh xã hội", "Người tốt việc tốt 2025"
  avatarUrl?: string;
  goodDeedSummary: string;
  storyContent: string;
  communityImpact: string;
  quoteOrMotto: string;
  hcmLessonApplied: string;
  likesCount: number;
  tags: string[];
  isSyncedFromFanpage?: boolean;
}

export const FANPAGE_DAT_THU_INFO = {
  name: 'Đất Thủ Quê Hương Tôi',
  handle: '@datthuquehuongtoi',
  url: 'https://www.facebook.com/datthuquehuongtoi',
  description: 'Trang thông tin, tuyên truyền chính thống về quê hương Thủ Dầu Một — TP. Hồ Chí Minh',
  managedBy: 'Ban Tuyên giáo & Truyền thông Đảng bộ phường Thủ Dầu Một — TP.HCM',
};

export const EXEMPLARY_THEMES_CONFIG: {
  key: ExemplaryTheme | 'ALL';
  label: string;
  badgeColor: string;
}[] = [
  { key: 'ALL', label: 'Tất cả chủ đề', badgeColor: 'bg-rose-100 text-rose-800' },
  { key: 'NGUOI_TOT_VIEC_TOT', label: 'Gương người tốt việc tốt', badgeColor: 'bg-emerald-100 text-emerald-800' },
  { key: 'AN_SINH_XA_HOI', label: 'Mô hình an sinh xã hội', badgeColor: 'bg-blue-100 text-blue-800' },
  { key: 'HOC_TAP_LAM_THEO_BAC', label: 'Học tập & thực hành theo Bác', badgeColor: 'bg-amber-100 text-amber-800' },
];

export const EXEMPLARY_SOURCES_CONFIG: {
  key: ExemplarySource | 'ALL';
  label: string;
}[] = [
  { key: 'ALL', label: 'Tất cả nguồn' },
  { key: 'FANPAGE_DAT_THU', label: 'Fanpage Đất Thủ Quê Hương Tôi' },
  { key: 'MANUAL_LOCAL', label: 'Ban Tuyên giáo Phường ghi nhận' },
];

export const EXEMPLARY_CATEGORIES_CONFIG: {
  key: ExemplaryCategory | 'ALL';
  label: string;
  iconName: string;
}[] = [
  { key: 'ALL', label: 'Tất cả đối tượng', iconName: 'Sparkles' },
  { key: 'CAN_BO_DANG_VIEN', label: 'Cán bộ — Đảng viên', iconName: 'Award' },
  { key: 'THANH_NIEN', label: 'Đoàn viên — Thanh niên', iconName: 'Zap' },
  { key: 'PHU_NU', label: 'Phụ nữ đảm đang', iconName: 'Heart' },
  { key: 'CUU_CHIEN_BINH', label: 'Cựu chiến binh gương mẫu', iconName: 'Shield' },
  { key: 'LUC_LUONG_VU_TRANG', label: 'Lực lượng vũ trang', iconName: 'Flame' },
  { key: 'GIAO_DUC_Y_TE', label: 'Giáo dục & Y tế', iconName: 'BookOpen' },
  { key: 'QUAN_CHUNG_NHAN_DAN', label: 'Quần chúng nhân dân', iconName: 'Users' },
];

export const EXEMPLARY_PEOPLE_LIST: ExemplaryPerson[] = [
  {
    id: 'dt_fanpage_01_bep_com_nghia_tinh',
    title: 'Ấm lòng "Bếp cơm nghĩa tình 0 đồng" ven sông Bạch Đằng sau ngày thành lập Phường mới',
    fullName: 'Bà Lê Thị Mai & Chi hội Phụ nữ KP3',
    birthYear: 1974,
    gender: 'NU',
    khuPho: 'Khu phố 3',
    role: 'Chi hội trưởng Chi hội Phụ nữ Khu phố 3',
    unit: 'Chi hội Phụ nữ Khu phố 3, Phường Thủ Dầu Một',
    theme: 'AN_SINH_XA_HOI',
    themeLabel: 'Mô hình an sinh xã hội',
    category: 'PHU_NU',
    categoryLabel: 'Phụ nữ đảm đang',
    source: 'FANPAGE_DAT_THU',
    sourceLabel: 'Fanpage Đất Thủ Quê Hương Tôi',
    sourceUrl: 'https://www.facebook.com/datthuquehuongtoi/posts/bep-com-nghia-tinh-thu-dau-mot-2025',
    recognitionDate: '2025-09-12',
    periodLabel: 'Tháng 9/2025',
    honorTitle: 'Mô hình An sinh Xã hội tiêu biểu cấp Phường năm 2025',
    avatarUrl: '/assets/hcm-space/bac-tham-gia-dinh-ngheo-dem-giao-thua.jpg',
    goodDeedSummary:
      'Duy trì đều đặn hơn 350 suất cơm chay miễn phí mỗi tuần gửi tới bà con bán vé số, lao động nghèo và người già neo đơn dọc tuyến bờ sông Bạch Đằng.',
    storyContent:
      'Được trang Fanpage Đất Thủ Quê Hương Tôi lan tỏa vào trung tuần tháng 9/2025, mô hình "Bếp cơm nghĩa tình 0 đồng" do bà Lê Thị Mai khởi xướng đã trở thành điểm tựa ấm áp cho hàng trăm mảnh đời khó khăn. Từ khi Phường Thủ Dầu Một chính thức đi vào hoạt động sau sáp nhập 01/7/2025, bếp ăn vận động tiểu thương chợ Thủ và các nhà hảo tâm ủng hộ rau củ sạch, gạo và gia vị, tổ chức nấu nướng đảm bảo vệ sinh an toàn thực phẩm.',
    communityImpact:
      'Đã trao tặng hơn 14.000 suất ăn nóng sốt, gắn kết tinh thần tương thân tương ái giữa nhân dân các khu phố, tạo sự đồng thuận cao trong cộng đồng dân cư mới.',
    quoteOrMotto:
      'Làm việc thiện không đợi giàu có, chỉ cần có một tấm lòng thơm thảo biết sẻ chia với đồng bào.',
    hcmLessonApplied: 'Học Bác tinh thần tương thân tương ái, thương yêu đồng bào như ruột thịt.',
    likesCount: 528,
    tags: ['Bếp ăn 0 đồng', 'An sinh xã hội', 'Bạch Đằng', 'Khu phố 3', 'Fanpage Đất Thủ'],
    isSyncedFromFanpage: true,
  },
  {
    id: 'dt_fanpage_02_hien_dat_bach_dang',
    title: 'Gương sáng Dân vận khéo: Người Bí thư Chi bộ gương mẫu đi đầu hiến đất mở hẻm',
    fullName: 'Đ/c Nguyễn Văn An',
    birthYear: 1968,
    gender: 'NAM',
    khuPho: 'Khu phố 1',
    role: 'Bí thư Chi bộ kiêm Trưởng Ban Công tác Mặt trận',
    unit: 'Chi bộ Khu phố 1, Phường Thủ Dầu Một',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'CAN_BO_DANG_VIEN',
    categoryLabel: 'Cán bộ — Đảng viên',
    source: 'FANPAGE_DAT_THU',
    sourceLabel: 'Fanpage Đất Thủ Quê Hương Tôi',
    sourceUrl: 'https://www.facebook.com/datthuquehuongtoi/posts/bi-thu-chi-bo-nguyen-van-an-hien-dat',
    recognitionDate: '2025-08-19',
    periodLabel: 'Tháng 8/2025',
    honorTitle: 'Điển hình “Dân vận khéo” học tập và thực hành theo Bác năm 2025',
    avatarUrl: '/assets/hcm-space/khu-pho.jpg',
    goodDeedSummary:
      'Gia đình đi đầu hiến 45m² đất mặt tiền và vận động 100% hộ dân hiến hơn 420m² đất mở rộng đường hẻm liên thông rạch Bạch Đằng.',
    storyContent:
      'Bài viết trên Fanpage "Đất Thủ Quê Hương Tôi" ngày 19/8/2025 biểu dương đồng chí Nguyễn Văn An - Bí thư Chi bộ Khu phố 1. Để giải quyết nút thắt giao thông và phòng cháy chữa cháy tại hẻm rạch ven sông, đồng chí đã tiên phong tháo dỡ bờ rào kiên cố, hiến đất nhà làm gương. Hành động trách nhiệm của người đảng viên đã thuyết phục 32 hộ dân cùng hiến đất, tạo nên con đường hoa rực rỡ.',
    communityImpact:
      'Hẻm được mở rộng từ 2m lên 5m, bê tông hóa hoàn chỉnh, có đèn chiếu sáng năng lượng mặt trời và cờ Tổ quốc phấp phới.',
    quoteOrMotto:
      'Muốn dân tin, dân theo thì đảng viên phải đi trước. Lời Bác dạy “Dễ trăm lần không dân cũng chịu, khó vạn lần dân liệu cũng xong” luôn là kim chỉ nam trong từng việc làm.',
    hcmLessonApplied: 'Chuẩn mực 144-QĐ/TW: Gương mẫu, tận tụy, nói đi đôi với làm vì lợi ích của nhân dân.',
    likesCount: 890,
    tags: ['Hiến đất làm đường', 'Dân vận khéo', 'Khu phố 1', 'Đất Thủ Quê Hương Tôi'],
    isSyncedFromFanpage: true,
  },
  {
    id: 'dt_fanpage_03_cuu_nguoi_va_vneid',
    title: 'Hành động dũng cảm cứu người đuối nước và sự tận tụy của người chiến sĩ Công an Đất Thủ',
    fullName: 'Trung úy Trần Minh Quân',
    birthYear: 1997,
    gender: 'NAM',
    khuPho: 'Khu phố 1',
    role: 'Cán bộ Cảnh sát khu vực',
    unit: 'Công an Phường Thủ Dầu Một',
    theme: 'NGUOI_TOT_VIEC_TOT',
    themeLabel: 'Gương người tốt việc tốt',
    category: 'LUC_LUONG_VU_TRANG',
    categoryLabel: 'Lực lượng vũ trang',
    source: 'FANPAGE_DAT_THU',
    sourceLabel: 'Fanpage Đất Thủ Quê Hương Tôi',
    sourceUrl: 'https://www.facebook.com/datthuquehuongtoi/posts/trung-uy-tran-minh-quan-cuu-nguoi-vneid',
    recognitionDate: '2025-10-05',
    periodLabel: 'Tháng 10/2025',
    honorTitle: 'Gương sáng Dũng cảm & Vì nhân dân phục vụ',
    avatarUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    goodDeedSummary:
      'Kịp thời lao xuống dòng nước sông Sài Gòn cứu vớt nam thanh niên chới với, đồng thời tận tụy đến từng nhà kích hoạt VNeID cho hơn 400 cụ già neo đơn.',
    storyContent:
      'Hình ảnh Trung úy Trần Minh Quân ướt đẫm sau khi cứu sống người đuối nước tại bờ kè Bạch Đằng đã nhận được hàng nghìn lượt chia sẻ và bình luận khen ngợi từ cộng đồng Fanpage Đất Thủ Quê Hương Tôi. Không chỉ dũng cảm trong tình huống khẩn nguy, đồng chí còn chủ động mang máy tính đến tận nhà các cụ già trên 80 tuổi, bệnh nhân tai biến để hỗ trợ cấp tài khoản định danh số.',
    communityImpact:
      'Góp phần giúp Phường Thủ Dầu Một dẫn đầu toàn thành phố về tỷ lệ kích hoạt định danh mức 2 cho người cao tuổi, củng cố hình ảnh đẹp của người chiến sĩ Công an nhân dân.',
    quoteOrMotto:
      'Niềm vui lớn nhất của người chiến sĩ công an là nhân dân được bình yên và an lòng.',
    hcmLessonApplied: 'Học Bác 6 điều dạy Công an nhân dân: Tận tụy phục vụ, kính trọng lễ phép với nhân dân.',
    likesCount: 1450,
    tags: ['Cứu người', 'VNeID', 'Công an nhân dân', 'Vì dân phục vụ'],
    isSyncedFromFanpage: true,
  },
  {
    id: 'dt_fanpage_04_nha_tro_van_minh',
    title: 'Mô hình an sinh xã hội: "Khu nhà trọ văn minh - nghĩa tình" đồng hành cùng công nhân lao động',
    fullName: 'Bà Hoàng Thị Cúc',
    birthYear: 1965,
    gender: 'NU',
    khuPho: 'Khu phố 4',
    role: 'Chủ nhà trọ văn minh Khu phố 4',
    unit: 'Hội Liên hiệp Phụ nữ Phường Thủ Dầu Một',
    theme: 'AN_SINH_XA_HOI',
    themeLabel: 'Mô hình an sinh xã hội',
    category: 'PHU_NU',
    categoryLabel: 'Phụ nữ đảm đang',
    source: 'FANPAGE_DAT_THU',
    sourceLabel: 'Fanpage Đất Thủ Quê Hương Tôi',
    sourceUrl: 'https://www.facebook.com/datthuquehuongtoi/posts/khu-nha-tro-van-minh-nghia-tinh-thu-dau-mot',
    recognitionDate: '2025-11-20',
    periodLabel: 'Tháng 11/2025',
    honorTitle: 'Khu nhà trọ Xanh - Sạch - Nghĩa tình tiêu biểu cấp Tỉnh',
    avatarUrl: '/assets/hcm-space/duong-sach.jpg',
    goodDeedSummary:
      'Không tăng giá phòng suốt 3 năm, miễn giảm 30% tiền thuê cho lao động mang thai và bệnh tật, lắp đặt wifi miễn phí và tủ sách pháp luật cho 65 phòng trọ.',
    storyContent:
      'Bài viết trên Fanpage "Đất Thủ Quê Hương Tôi" kể về câu chuyện đầy xúc động của bà Hoàng Thị Cúc tại Khu phố 4. Xem người thuê trọ như con cháu trong nhà, bà định kỳ tổ chức sinh nhật chung, tặng bánh chưng và vé xe cho công nhân về quê đón Tết, đồng thời phối hợp Mặt trận Phường tổ chức khám bệnh phụ khoa và tư vấn pháp luật miễn phí.',
    communityImpact:
      'Xây dựng môi trường sống an ninh trật tự, đoàn kết giữa người dân địa phương và người lao động nhập cư, không phát sinh tệ nạn xã hội.',
    quoteOrMotto:
      'Sống thơm thảo, nhường cơm sẻ áo thì phước đức ở đời tự khắc bền lâu.',
    hcmLessonApplied: 'Học tập đạo đức nhân ái, vị tha, nâng đỡ những người yếu thế trong xã hội.',
    likesCount: 672,
    tags: ['Nhà trọ nghĩa tình', 'An sinh công nhân', 'Khu phố 4', 'Đất Thủ'],
    isSyncedFromFanpage: true,
  },
  {
    id: 'dt_fanpage_05_hoc_sinh_nhat_tien',
    title: 'Bông hoa nhỏ việc tốt: Cậu học trò lớp 9 nhặt được 25 triệu đồng mang nộp Công an',
    fullName: 'Em Nguyễn Hoàng Nam',
    birthYear: 2011,
    gender: 'NAM',
    khuPho: 'Khu phố 2',
    role: 'Học sinh lớp 9 Trường THCS Phú Cường',
    unit: 'Liên đội THCS Phú Cường, Phường Thủ Dầu Một',
    theme: 'NGUOI_TOT_VIEC_TOT',
    themeLabel: 'Gương người tốt việc tốt',
    category: 'THANH_NIEN',
    categoryLabel: 'Đoàn viên — Thanh niên',
    source: 'FANPAGE_DAT_THU',
    sourceLabel: 'Fanpage Đất Thủ Quê Hương Tôi',
    sourceUrl: 'https://www.facebook.com/datthuquehuongtoi/posts/hoc-sinh-nhat-tien-tra-lai-nguoi-danh-roi',
    recognitionDate: '2025-12-10',
    periodLabel: 'Tháng 12/2025',
    honorTitle: 'Huy hiệu "Tuổi trẻ dũng cảm - Nghìn việc tốt" năm 2025',
    avatarUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
    goodDeedSummary:
      'Nhặt được bọc tiền 25 triệu đồng cùng nhiều giấy tờ tùy thân của người buôn bán nhỏ đánh rơi gần Chợ Thủ, ngay lập tức đem đến Công an Phường bàn giao trả lại.',
    storyContent:
      'Trên đường đi học về qua đường Trần Hưng Đạo, em Nam phát hiện túi xách đánh rơi chứa nhiều tiền mặt. Dù hoàn cảnh gia đình không mấy khá giả, em không hề do dự mà lập tức đạp xe đến trụ sở Công an Phường Thủ Dầu Một để nhờ tìm chủ nhân. Người nhận lại là một tiểu thương bán rau nghèo mừng rơi nước mắt vì đó là toàn bộ vốn liếng cả năm.',
    communityImpact:
      'Câu chuyện được biểu dương dưới cờ toàn trường và lan tỏa rộng rãi trên mạng xã hội, khích lệ phong trào thiếu nhi Đất Thủ làm nghìn việc tốt theo 5 điều Bác Hồ dạy.',
    quoteOrMotto:
      'Thầy cô và cha mẹ luôn dặn em không bao giờ được tham của rơi. Trả lại được tiền cho cô bán rau em thấy rất vui.',
    hcmLessonApplied: 'Thực hiện lời dạy của Bác: Khiêm tốn, thật thà, dũng cảm.',
    likesCount: 1820,
    tags: ['Nhặt được của rơi', 'Nghìn việc tốt', 'Học sinh Thủ Dầu Một', 'THCS Phú Cường'],
    isSyncedFromFanpage: true,
  },
  {
    id: 'dt_fanpage_06_tui_thuoc_nghia_tinh',
    title: 'Mô hình y tế nhân ái: "Túi thuốc nghĩa tình" đến tận giường bệnh Mẹ Việt Nam Anh hùng',
    fullName: 'Bác sĩ Phạm Hoàng Long & Đội Y tế Lưu động',
    birthYear: 1988,
    gender: 'NAM',
    khuPho: 'Khu phố 5',
    role: 'Trưởng Trạm Y tế Phường Thủ Dầu Một',
    unit: 'Trạm Y tế Phường Thủ Dầu Một',
    theme: 'AN_SINH_XA_HOI',
    themeLabel: 'Mô hình an sinh xã hội',
    category: 'GIAO_DUC_Y_TE',
    categoryLabel: 'Giáo dục & Y tế',
    source: 'FANPAGE_DAT_THU',
    sourceLabel: 'Fanpage Đất Thủ Quê Hương Tôi',
    sourceUrl: 'https://www.facebook.com/datthuquehuongtoi/posts/tui-thuoc-nghia-tinh-tram-y-te-thu-dau-mot',
    recognitionDate: '2026-02-27',
    periodLabel: 'Tháng 2/2026',
    honorTitle: 'Thầy thuốc tiêu biểu Học tập và thực hành theo lời Bác dạy năm 2026',
    avatarUrl: '/assets/hcm-space/ueh-3d.jpg',
    goodDeedSummary:
      'Khám bệnh, phát thuốc bổ định kỳ và lập hồ sơ sức khỏe điện tử tại nhà cho 100% Mẹ VNAH, thương bệnh binh nặng và người già neo đơn trên toàn phường.',
    storyContent:
      'Kỷ niệm ngày Thầy thuốc Việt Nam 27/2/2026, Fanpage Đất Thủ Quê Hương Tôi đã đăng tải phóng sự về mô hình "Túi thuốc nghĩa tình". Đều đặn mỗi thứ Bảy, bác sĩ Long cùng đồng nghiệp mang theo máy đo huyết áp, máy xét nghiệm đường huyết lưu động đến từng gia đình có công với cách mạng và hộ nghèo để chăm sóc y tế chu đáo.',
    communityImpact:
      'Giúp người già yếu không phải di chuyển vất vả, phát hiện sớm các nguy cơ tim mạch và đột quỵ, thể hiện sâu sắc đạo lý "Uống nước nhớ nguồn" của chính quyền địa phương.',
    quoteOrMotto:
      'Mỗi nụ cười và ánh mắt thanh thản của các Mẹ là phần thưởng thiêng liêng nhất đối với người thầy thuốc áo trắng.',
    hcmLessonApplied: 'Khắc ghi lời dạy bất hủ của Bác Hồ: "Lương y phải như từ mẫu".',
    likesCount: 940,
    tags: ['Túi thuốc nghĩa tình', 'Thầy thuốc như từ mẫu', 'Đền ơn đáp nghĩa', 'Khu phố 5'],
    isSyncedFromFanpage: true,
  },
  {
    id: 'dt_fanpage_07_cuu_chien_binh_nguyen_van_thanh',
    title: 'Gương sáng Bộ đội Cụ Hồ: Người cựu binh hơn 30 năm tình nguyện quét dọn nghĩa trang và kể chuyện Bác cho thế hệ trẻ',
    fullName: 'Ông Nguyễn Văn Thành',
    birthYear: 1948,
    gender: 'NAM',
    khuPho: 'Khu phố 1',
    role: 'Hội viên Cựu chiến binh',
    unit: 'Hội Cựu Chiến binh Phường Thủ Dầu Một',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'CUU_CHIEN_BINH',
    categoryLabel: 'Cựu chiến binh gương mẫu',
    source: 'FANPAGE_DAT_THU',
    sourceLabel: 'Fanpage Đất Thủ Quê Hương Tôi',
    sourceUrl: 'https://www.facebook.com/datthuquehuongtoi/posts/cuu-chien-binh-nguyen-van-thanh-nghia-trang-liet-si',
    recognitionDate: '2026-03-15',
    periodLabel: 'Tháng 3/2026',
    honorTitle: 'Kỷ niệm chương "Vì sự nghiệp thế hệ trẻ" & Điển hình Học tập Bác cấp Tỉnh',
    avatarUrl: '/assets/hcm-space/khu-pho.jpg',
    goodDeedSummary:
      'Hơn 30 năm tình nguyện chăm sóc phần mộ đồng đội, thắp hương tri ân và tổ chức hơn 120 buổi nói chuyện truyền thống lịch sử, truyền ngọn lửa lý tưởng cho học sinh, đoàn viên Đất Thủ.',
    storyContent:
      'Bài viết thu hút hơn 2.500 lượt tương tác trên Fanpage "Đất Thủ Quê Hương Tôi" kể về người cựu chiến binh tóc bạc da mồi Nguyễn Văn Thành. Bước ra từ cuộc kháng chiến chống Mỹ cứu nước, ông tâm niệm: "Còn sống trở về là diễm phúc lớn lao, phải sống sao cho xứng đáng với những đồng đội đã ngã xuống". Suốt 3 thập kỷ, ông tự nguyện nhổ cỏ, lau bia mộ, và trở thành người truyền lửa lịch sử quen thuộc của các trường học trên địa bàn thành phố.',
    communityImpact:
      'Bồi đắp lòng tự hào dân tộc, giáo dục truyền thống cách mạng "Uống nước nhớ nguồn" cho hàng chục ngàn lượt học sinh, đoàn viên thanh niên.',
    quoteOrMotto:
      'Học Bác suốt đời không bao giờ là đủ, sống một ngày còn có ích cho đời là một ngày thanh thản.',
    hcmLessonApplied: 'Noi gương Bác Hồ về tinh thần tận tụy, khiêm tốn, suốt đời vì nước vì dân.',
    likesCount: 2540,
    tags: ['Bộ đội Cụ Hồ', 'Kể chuyện Bác Hồ', 'Cựu chiến binh', 'Khu phố 1', 'Đất Thủ'],
    isSyncedFromFanpage: true,
  },
  {
    id: 'dt_fanpage_08_tu_sach_so_nha_tro',
    title: 'Tuổi trẻ Thủ Dầu Một đưa Không gian số hóa lời Bác về 45 khu nhà trọ công nhân',
    fullName: 'Đoàn Thanh niên Phường Thủ Dầu Một',
    birthYear: 2000,
    gender: 'NAM',
    khuPho: 'Toàn phường',
    role: 'Tổ công nghệ số cộng đồng & Đoàn phường',
    unit: 'Đoàn TNCS Hồ Chí Minh Phường Thủ Dầu Một',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'THANH_NIEN',
    categoryLabel: 'Đoàn viên — Thanh niên',
    source: 'FANPAGE_DAT_THU',
    sourceLabel: 'Fanpage Đất Thủ Quê Hương Tôi',
    sourceUrl: 'https://www.facebook.com/datthuquehuongtoi/posts/tu-sach-so-ho-chi-minh-khu-nha-tro',
    recognitionDate: '2026-03-26',
    periodLabel: 'Tháng 3/2026',
    honorTitle: 'Công trình Thanh niên thực hành theo lời Bác tiêu biểu năm 2026',
    avatarUrl: '/assets/hcm-space/bac-tham-gia-dinh-ngheo-dem-giao-thua.jpg',
    goodDeedSummary:
      'Thiết kế bảng mica mã QR tương tác, số hóa hơn 200 đầu sách, truyện tranh lịch sử và audio lời Bác dạy, lắp đặt tại 45 khu nhà trọ có đông công nhân lao động.',
    storyContent:
      'Công trình thanh niên được Fanpage Đất Thủ Quê Hương Tôi biểu dương nhân dịp 26/3. Các bạn trẻ đã tận dụng công nghệ số để đưa tư liệu di sản, kiến thức pháp luật và câu chuyện học Bác đến với anh chị em công nhân sau giờ tan ca. Chỉ với một cú chạm điện thoại thông minh, công nhân và các cháu nhỏ có thể đọc sách, nghe giọng đọc truyền cảm hoàn toàn miễn phí.',
    communityImpact:
      'Ghi nhận hơn 35.000 lượt quét mã truy cập đọc sách và nghe audio, góp phần nâng cao đời sống văn hóa tinh thần tại các khu trọ văn minh.',
    quoteOrMotto:
      'Đâu cần thanh niên có, việc gì khó có thanh niên — Biến công nghệ số thành cầu nối lan tỏa điều tốt đẹp.',
    hcmLessonApplied: 'Lời dạy của Bác với thanh niên: Phải xung phong đi đầu, sáng tạo, đem tri thức phụng sự nhân dân.',
    likesCount: 1870,
    tags: ['Tuổi trẻ Đất Thủ', 'Tủ sách số', 'Nhà trọ công nhân', 'Chuyển đổi số', '26/3'],
    isSyncedFromFanpage: true,
  },
  {
    id: 'dt_fanpage_10_dan_quan_phu_cuong_nhat_tai_san',
    title: 'Chiến sĩ Dân quân tự vệ nhặt được 45 triệu đồng và tài sản quý trao trả trọn vẹn cho du khách',
    fullName: 'Trần Thanh Tùng',
    birthYear: 2001,
    gender: 'NAM',
    khuPho: 'Khu phố 2',
    role: 'Chiến sĩ Dân quân thường trực',
    unit: 'Ban Chỉ huy Quân sự Phường Thủ Dầu Một',
    theme: 'NGUOI_TOT_VIEC_TOT',
    themeLabel: 'Gương người tốt việc tốt',
    category: 'LUC_LUONG_VU_TRANG',
    categoryLabel: 'Lực lượng vũ trang',
    source: 'FANPAGE_DAT_THU',
    sourceLabel: 'Fanpage Đất Thủ Quê Hương Tôi',
    sourceUrl: 'https://www.facebook.com/datthuquehuongtoi/posts/dan-quan-phu-cuong-nhat-cua-roi-tra-nguoi-mat',
    recognitionDate: '2026-02-15',
    periodLabel: 'Tháng 2/2026',
    honorTitle: 'Chiến sĩ Dân quân tiêu biểu thực hành theo lời Bác năm 2026',
    avatarUrl: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
    goodDeedSummary:
      'Trong lúc làm nhiệm vụ tuần tra an ninh trật tự, nhặt được chiếc ví chứa hơn 45 triệu đồng cùng trang sức vàng và giấy tờ tùy thân, chủ động báo cáo đơn vị liên hệ trao trả lại nguyên vẹn cho người đánh rơi.',
    storyContent:
      'Hành động liêm chính của chiến sĩ dân quân Trần Thanh Tùng được trang Fanpage Đất Thủ Quê Hương Tôi đăng tải và nhận được hàng ngàn lượt chia sẻ, khen ngợi của cộng đồng mạng. Khi người đánh rơi là một du khách từ phương xa đến lễ chùa bày tỏ muốn gửi tặng tiền hậu tạ, anh Tùng đã lịch sự từ chối và chia sẻ rằng: “Là người lính đứng trong hàng ngũ lực lượng vũ trang nhân dân, học Bác đức tính Cần Kiệm Liêm Chính, việc trả lại của rơi cho người mất là trách nhiệm và danh dự của người chiến sĩ”.',
    communityImpact:
      'Tô thắm hình ảnh người chiến sĩ dân quân Thủ Dầu Một “Đẹp trong lòng dân”, xây dựng nét đẹp văn hóa văn minh, nghĩa tình của đô thị Đất Thủ.',
    quoteOrMotto:
      'Nhặt được của rơi trả người mất là bài học đạo đức đầu đời mà Bác Hồ dạy mỗi thanh niên.',
    hcmLessonApplied:
      'Thực hiện lời dạy của Bác về tư cách người chiến sĩ: Liêm khiết, chí công vô tư, phụng sự nhân dân.',
    likesCount: 1980,
    tags: ['Lực lượng vũ trang', 'Nhặt của rơi trả người mất', 'Liêm chính', 'Dân quân tự vệ', 'Khu phố 2'],
    isSyncedFromFanpage: true,
  },
  {
    id: 'dt_fanpage_11_ca_phe_sang_cung_nhan_dan',
    title: 'Mô hình Cà phê sáng cùng nhân dân — Lắng nghe và giải quyết kiến nghị ngay từ cơ sở',
    fullName: 'Tập thể Cấp ủy & Ban Điều hành 5 Khu phố',
    birthYear: 1975,
    gender: 'NAM',
    khuPho: 'Toàn phường',
    role: 'Cán bộ cơ sở & Ban Công tác Mặt trận',
    unit: 'Đảng bộ — UBND — UBMTTQ Phường Thủ Dầu Một',
    theme: 'AN_SINH_XA_HOI',
    themeLabel: 'Mô hình an sinh xã hội',
    category: 'CAN_BO_DANG_VIEN',
    categoryLabel: 'Cán bộ — Đảng viên',
    source: 'FANPAGE_DAT_THU',
    sourceLabel: 'Fanpage Đất Thủ Quê Hương Tôi',
    sourceUrl: 'https://www.facebook.com/datthuquehuongtoi/posts/mo-hinh-ca-phe-sang-cung-nhan-dan-thu-dau-mot',
    recognitionDate: '2026-01-10',
    periodLabel: 'Tháng 1/2026',
    honorTitle: 'Mô hình Dân vận khéo tiêu biểu học tập và thực hành theo Bác năm 2025 - 2026',
    avatarUrl: '/assets/hcm-space/khu-pho.jpg',
    goodDeedSummary:
      'Định kỳ sáng thứ Bảy hàng tuần, lãnh đạo phường và ban điều hành khu phố ngồi uống cà phê cùng bà con nhân dân tại các quán nước địa phương để lắng nghe tâm tư, tháo gỡ ngay những vướng mắc về chỉnh trang đô thị, an sinh.',
    storyContent:
      'Được Fanpage Đất Thủ Quê Hương Tôi phản ánh như một cách làm mới đầy nhân văn trong công tác dân vận, mô hình “Cà phê sáng cùng nhân dân” đã xóa bỏ hoàn toàn khoảng cách hành chính giữa chính quyền và người dân. Không cần bàn giấy hội nghị, bên ly cà phê sáng dung dị, người dân thoải mái góp ý về hệ thống chiếu sáng ngõ hẻm, việc thu gom rác thải, cấp đổi giấy tờ. Hàng trăm kiến nghị đã được giải quyết “nóng” ngay tại chỗ hoặc giao việc có thời hạn cụ thể, tạo được niềm tin tuyệt đối của quần chúng nhân dân.',
    communityImpact:
      'Giải quyết dứt điểm hơn 180 kiến nghị dân sinh ngay tại cơ sở, tỷ lệ hài lòng của người dân đạt trên 98%.',
    quoteOrMotto:
      'Dân vận khéo thì việc gì cũng thành công — Lắng nghe dân bằng cả tấm lòng chân thành.',
    hcmLessonApplied:
      'Phong cách quần chúng của Chủ tịch Hồ Chí Minh: Trọng dân, gần dân, hiểu dân, học dân và có trách nhiệm với dân.',
    likesCount: 1620,
    tags: ['Dân vận khéo', 'Cà phê sáng cùng nhân dân', 'Cán bộ gương mẫu', 'Đối thoại cơ sở', 'Toàn phường'],
    isSyncedFromFanpage: true,
  },
  {
    id: 'dt_fanpage_12_nang_buoc_em_toi_truong',
    title: 'Chi hội Khuyến học Đất Thủ: Chương trình Nâng bước em tới trường chắp cánh 120 ước mơ',
    fullName: 'Chi hội Khuyến học & Cựu giáo chức Phường',
    birthYear: 1960,
    gender: 'NU',
    khuPho: 'Khu phố 3',
    role: 'Chi hội trưởng Khuyến học & Các cựu nhà giáo',
    unit: 'Hội Khuyến học Phường Thủ Dầu Một',
    theme: 'AN_SINH_XA_HOI',
    themeLabel: 'Mô hình an sinh xã hội',
    category: 'QUAN_CHUNG_NHAN_DAN',
    categoryLabel: 'Quần chúng nhân dân',
    source: 'FANPAGE_DAT_THU',
    sourceLabel: 'Fanpage Đất Thủ Quê Hương Tôi',
    sourceUrl: 'https://www.facebook.com/datthuquehuongtoi/posts/chuong-trinh-nang-buoc-em-toi-truong-dat-thu',
    recognitionDate: '2025-09-05',
    periodLabel: 'Tháng 9/2025',
    honorTitle: 'Tập thể có thành tích xuất sắc trong công tác khuyến học, khuyến tài',
    avatarUrl: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
    goodDeedSummary:
      'Vận động các nhà hảo tâm, cựu giáo chức và doanh nghiệp Đất Thủ trao tặng 120 suất học bổng, 45 chiếc xe đạp và đỡ đầu học phí dài hạn cho học sinh mồ côi, có hoàn cảnh đặc biệt khó khăn.',
    storyContent:
      'Bài viết trên Fanpage Đất Thủ Quê Hương Tôi ghi nhận những nỗ lực bền bỉ của các thầy cô giáo hưu trí và cán bộ khuyến học phường. Không chỉ vận động tài trợ, các thầy cô còn trực tiếp đến từng gia đình có nguy cơ bỏ học để động viên cha mẹ, dạy kèm miễn phí cho các em bị hổng kiến thức. Nhờ chương trình, trong năm học vừa qua, 100% học sinh được đỡ đầu đều hoàn thành tốt chương trình học và không có trường hợp nào phải bỏ học vì hoàn cảnh kinh tế.',
    communityImpact:
      'Tiếp sức 120 học sinh nghèo vượt khó, trao tặng hơn 300 triệu đồng tiền học bổng và thiết bị học tập.',
    quoteOrMotto:
      'Không để bất kỳ một học sinh nào phải dang dở ước mơ vì hoàn cảnh nghèo khó.',
    hcmLessonApplied:
      'Khắc ghi di chúc của Bác: Bồi dưỡng thế hệ cách mạng cho đời sau là một việc rất quan trọng và rất cần thiết.',
    likesCount: 1750,
    tags: ['Khuyến học khuyến tài', 'Nâng bước em tới trường', 'Xe đạp yêu thương', 'Khu phố 3', 'Đất Thủ'],
    isSyncedFromFanpage: true,
  },
  {
    id: 'exp_manual_01_dang_huu_tai',
    fullName: 'Đặng Hữu Tài',
    birthYear: 1952,
    gender: 'NAM',
    khuPho: 'Khu phố 4',
    role: 'Chi hội trưởng Chi hội Cựu chiến binh',
    unit: 'Hội Cựu chiến binh Phường Thủ Dầu Một',
    theme: 'AN_SINH_XA_HOI',
    themeLabel: 'Mô hình an sinh xã hội',
    category: 'CUU_CHIEN_BINH',
    categoryLabel: 'Cựu chiến binh gương mẫu',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận thủ công',
    recognitionDate: '2025-11-18',
    periodLabel: 'Tháng 11/2025',
    honorTitle: 'Cựu chiến binh gương mẫu học tập và thực hành theo Bác năm 2025',
    avatarUrl: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
    goodDeedSummary:
      'Trích lương hưu đỡ đầu thường xuyên 3 học sinh mồ côi nghèo vượt khó đến trường, đồng thời vận động xây dựng Tủ sách Bác Hồ tại văn phòng khu phố.',
    storyContent:
      'Là thương binh 3/4 từng vào sinh ra tử trong chiến tranh bảo vệ Tổ quốc, trở về đời thường, ông Đặng Hữu Tài luôn giữ vững phẩm chất cao đẹp của “Bộ đội Cụ Hồ”. Sau ngày thành lập phường 01/7/2025, chứng kiến trên địa bàn khu phố còn nhiều cháu nhỏ mồ côi cha mẹ do dịch bệnh, ông bàn với gia đình trích 2 triệu đồng/tháng từ lương hưu hỗ trợ học phí, sách vở cho 3 em. Không chỉ giúp đỡ vật chất, ông còn là người thầy, người ông tận tụy dạy dỗ các em nên người.',
    communityImpact:
      'Lan tỏa phong tràu “Cựu chiến binh gương mẫu nâng bước em đến trường” trên toàn phường, giúp các em học sinh có điểm tựa vươn lên đạt danh hiệu học sinh giỏi.',
    quoteOrMotto:
      'Học Bác lòng nhân ái, sự sẻ chia. Còn sức khỏe, còn hơi thở thì còn cống hiến cho thế hệ mai sau.',
    hcmLessonApplied: 'Học tập tấm lòng yêu thương thế hệ trẻ và tinh thần “thương người như thể thương thân” của Bác.',
    likesCount: 389,
    tags: ['Đỡ đầu học sinh nghèo', 'Cựu chiến binh', 'Tủ sách Bác Hồ', 'Khu phố 4'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_manual_02_phan_quynh_nhu',
    fullName: 'Phan Quỳnh Như',
    birthYear: 2004,
    gender: 'NU',
    khuPho: 'Khu phố 2',
    role: 'Bí thư Đoàn trường, Trưởng nhóm Chuyển đổi số thanh niên',
    unit: 'Đoàn Thanh niên Cộng sản Hồ Chí Minh Phường Thủ Dầu Một',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'THANH_NIEN',
    categoryLabel: 'Đoàn viên — Thanh niên',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận thủ công',
    recognitionDate: '2025-12-05',
    periodLabel: 'Tháng 12/2025',
    honorTitle: 'Thanh niên tiên tiến thực hành theo lời Bác năm 2025',
    avatarUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
    goodDeedSummary:
      'Sáng lập Đội hình “Áo xanh số hóa dịch vụ công”, trực tiếp hướng dẫn hơn 2.800 lượt công dân thực hiện nộp thủ tục hành chính trực tuyến tại Trung tâm Hành chính công phường mới.',
    storyContent:
      'Khi phường Thủ Dầu Một mới thành lập ngày 01/7/2025, lượng người dân đến thực hiện các thủ tục hành chính, chuyển đổi giấy tờ sau sáp nhập tăng đột biến. Nắm bắt thực tế, bạn trẻ Phan Quỳnh Như đã nhanh chóng thành lập đội hình gồm 25 tình nguyện viên túc trực tại bộ phận một cửa. Không chỉ tận tình hướng dẫn người cao tuổi sử dụng điện thoại thông minh, Như còn xây dựng các video clip ngắn, infographic trực quan hướng dẫn quy trình giải quyết thủ tục đăng ký cư trú, hộ tịch trực tuyến được đăng tải rộng rãi trên Zalo cộng đồng.',
    communityImpact:
      'Góp phần đưa tỷ lệ nộp hồ sơ trực tuyến của Phường đạt trên 94%, rút ngắn 40% thời gian chờ đợi của người dân, được Đảng bộ - UBND phường tuyên dương thanh niên tiêu biểu xuất sắc.',
    quoteOrMotto:
      'Tuổi trẻ Thủ Dầu Một không ngại khó, ngại khổ. Học Bác tinh thần tiên phong, “Đâu cần thanh niên có, việc gì khó có thanh niên”.',
    hcmLessonApplied: 'Học tập tinh thần xung kích, sáng tạo, ứng dụng công nghệ phụng sự nhân dân.',
    likesCount: 467,
    tags: ['Chuyển đổi số', 'Áo xanh tình nguyện', 'Thanh niên tiên tiến', 'Dịch vụ công'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_manual_03_nguyen_van_thuan',
    fullName: 'Nguyễn Văn Thuận',
    birthYear: 1958,
    gender: 'NAM',
    khuPho: 'Khu phố 5',
    role: 'Nghệ nhân gốm truyền thống',
    unit: 'Lò gốm cổ Đại Hưng, Khu phố 5',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'QUAN_CHUNG_NHAN_DAN',
    categoryLabel: 'Quần chúng nhân dân',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận thủ công',
    recognitionDate: '2026-01-12',
    periodLabel: 'Tháng 1/2026',
    honorTitle: 'Nghệ nhân giữ hồn di sản văn hóa Đất Thủ năm 2026',
    avatarUrl: '/assets/hcm-space/bac-trong-cay-card.jpg',
    goodDeedSummary:
      'Gìn giữ và trao truyền kỹ thuật gốm thủ công cổ 160 năm; mở các lớp trải nghiệm di sản miễn phí cho hơn 1.200 học sinh và chế tác hàng trăm tác phẩm gốm Bác Hồ tặng các thiết chế văn hóa.',
    storyContent:
      'Gắn bó hơn 40 năm bên lò nung Đại Hưng, nghệ nhân Nguyễn Văn Thuận luôn đau đáu với việc bảo tồn vốn quý di sản văn hóa phi vật thể của Thủ Dầu Một. Từ tháng 7/2025, ông đã phối hợp với các trường học trên địa bàn phường tổ chức tour du khảo trải nghiệm “Một ngày làm thợ gốm nhí” hoàn toàn miễn phí. Đích thân ông hướng dẫn các cháu vuốt gốm, nặn đất và khắc họa hình tượng hoa sen, chân dung Bác Hồ. Toàn bộ tiền thù lao ông đều đóng góp vào Quỹ Khuyến học của khu phố 5.',
    communityImpact:
      'Tạo sân chơi di sản hấp dẫn, bồi đắp tình yêu văn hóa dân tộc cho thế hệ trẻ; tặng 150 bức phù điêu gốm chân dung Bác Hồ trang trí tại các Nhà văn hóa khu phố và trường học.',
    quoteOrMotto:
      'Văn hóa là hồn cốt dân tộc. Bác dặn “Văn hóa soi đường cho quốc dân đi”, giữ lấy nghề gốm cha ông chính là giữ lấy cội nguồn văn hóa Đất Thủ yêu thương.',
    hcmLessonApplied: 'Học tập Bác ý thức trân trọng, gìn giữ và phát huy bản sắc văn hóa truyền thống.',
    likesCount: 376,
    tags: ['Gốm Đại Hưng', 'Nghệ nhân di sản', 'Khuyến học', 'Khu phố 5'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_manual_04_tran_thi_anh_tuyet',
    fullName: 'Trần Thị Ánh Tuyết',
    birthYear: 1985,
    gender: 'NU',
    khuPho: 'Khu phố 4',
    role: 'Giáo viên Tổng phụ trách Đội',
    unit: 'Trường Tiểu học Nguyễn Du, Phường Thủ Dầu Một',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'GIAO_DUC_Y_TE',
    categoryLabel: 'Giáo dục & Y tế',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận thủ công',
    recognitionDate: '2026-02-27',
    periodLabel: 'Tháng 2/2026',
    honorTitle: 'Gương giáo viên tiêu biểu “Viên phấn vàng Thủ Dầu Một”',
    avatarUrl: '/assets/hcm-space/hoasen.png',
    goodDeedSummary:
      'Sáng tạo mô hình “Tiết học kể chuyện Bác Hồ dưới cờ” và số hóa bài giảng lịch sử địa phương 3D VR, truyền cảm hứng sống đẹp, sống có lý tưởng cho hơn 1.500 đội viên thiếu nhi.',
    storyContent:
      'Với lòng yêu nghề và tâm huyết với công tác Đội, cô giáo Ánh Tuyết đã biến các buổi chào cờ đầu tuần thành không gian sinh hoạt văn hóa sinh động. Không chỉ cho học sinh kể lại những mẩu chuyện xúc động về Bác, cô còn ứng dụng công nghệ thực tế ảo đưa các em “tham quan” Bến Nhà Rồng, Khu di tích Pác Bó và Nhà truyền thống Thủ Dầu Một ngay trong lớp học. Nhờ sự dẫn dắt tận tâm của cô, phong trào “Nghìn việc tốt” và “Đôi bạn cùng tiến” của trường luôn dẫn đầu toàn thành phố.',
    communityImpact:
      'Nhiều năm liền đạt Giáo viên Tổng phụ trách Đội giỏi cấp Thành phố; sáng kiến giáo dục đạo đức học sinh được nhân rộng toàn ngành giáo dục địa phương.',
    quoteOrMotto:
      'Gieo mầm nhân cách cho các em hôm nay là gieo mùa vàng cho Tổ quốc ngày mai. Lời Bác “Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người” luôn soi rọi đường tôi đi.',
    hcmLessonApplied: 'Học tập tấm lòng yêu thương thiếu niên, nhi đồng và tâm huyết trồng người của Bác.',
    likesCount: 395,
    tags: ['Giáo viên giỏi', 'Trồng người', 'Kể chuyện Bác Hồ', 'Thiếu nhi'],
    isSyncedFromFanpage: false,
  },
  // =========================================================================
  // TẬP THỂ & MÔ HÌNH TIÊU BIỂU CÁC KHU VỰC PHƯỜNG THỦ DẦU MỘT (TỪ 01/07/2025)
  // (Phú Cường · Chánh Nghĩa · Hiệp Thành · Phú Thọ · Chánh Mỹ)
  // =========================================================================
  {
    id: 'exp_collective_05_lang_gom_chanh_nghia',
    title: 'Tập thể Nghệ nhân Làng nghề Gốm Chánh Nghĩa — Giữ lửa di sản hơn 150 năm',
    fullName: 'Tập thể Nghệ nhân Làng nghề Gốm Chánh Nghĩa – Lò Chén',
    gender: 'NAM',
    khuPho: 'Toàn phường',
    role: 'Nghệ nhân & Thợ thủ công truyền thống Đất Thủ',
    unit: 'Khu vực Làng nghề Gốm Chánh Nghĩa, Phường Thủ Dầu Một',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'QUAN_CHUNG_NHAN_DAN',
    categoryLabel: 'Quần chúng nhân dân',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận',
    recognitionDate: '2026-04-10',
    periodLabel: 'Giai đoạn 2025 – 2026',
    honorTitle: 'Tập thể Giữ gìn & Phát huy Di sản Làng nghề Tiêu biểu',
    avatarUrl: '/assets/hcm-space/card-tac-pham.jpg',
    goodDeedSummary:
      'Gìn giữ nghề gốm truyền thống hơn 150 năm tuổi gắn với Di tích Chi bộ Lò Chén, truyền nghề cho thế hệ trẻ và tham gia trưng bày văn hóa phục vụ cộng đồng.',
    storyContent:
      'Kế thừa tinh thần lao động cần cù, sáng tạo của giai cấp công nhân thợ gốm Lò Chén xưa, tập thể nghệ nhân khu vực Chánh Nghĩa vừa bảo tồn kỹ nghệ gốm thủ công đặc sắc vừa kết hợp quảng bá sản phẩm gắn với tuyến du lịch di sản Phường Thủ Dầu Một.',
    communityImpact:
      'Góp phần bảo tồn di sản văn hóa phi vật thể, tạo việc làm ổn định cho lao động địa phương và kết nối giáo dục truyền thống cho học sinh.',
    quoteOrMotto:
      'Giữ nghề cha ông là giữ hồn quê hương — học Bác trân trọng văn hóa dân tộc.',
    hcmLessonApplied: 'Vận dụng tư tưởng Hồ Chí Minh: “Văn hóa phải soi đường cho quốc dân đi”.',
    likesCount: 248,
    tags: ['Làng nghề gốm', 'Chánh Nghĩa', 'Chi bộ Lò Chén', 'Di sản văn hóa'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_collective_06_tuyen_hem_xanh_hiep_thanh',
    title: 'Mô hình “Tuyến hẻm Xanh – Sạch – An toàn” & Đô thị Văn minh khu vực Hiệp Thành',
    fullName: 'Ban Công tác Mặt trận & Nhân dân các Khu phố khu vực Hiệp Thành',
    gender: 'NU',
    khuPho: 'Khu phố 2',
    role: 'Mặt trận Tổ quốc & Tổ Nhân dân tự quản',
    unit: 'Ủy ban MTTQ Việt Nam Phường Thủ Dầu Một — Khu vực Hiệp Thành',
    theme: 'AN_SINH_XA_HOI',
    themeLabel: 'Mô hình an sinh xã hội',
    category: 'QUAN_CHUNG_NHAN_DAN',
    categoryLabel: 'Quần chúng nhân dân',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận',
    recognitionDate: '2026-03-18',
    periodLabel: 'Giai đoạn 2025 – 2026',
    honorTitle: 'Mô hình Dân vận khéo Xây dựng Đô thị Văn minh Tiêu biểu',
    avatarUrl: '/assets/hcm-space/bac-trong-cay-card.jpg',
    goodDeedSummary:
      'Vận động nhân dân trồng hoa, lắp đèn chiếu sáng năng lượng mặt trời, camera an ninh và phân loại rác tại nguồn trên các tuyến hẻm dân cư.',
    storyContent:
      'Thực hành lời Bác dạy về Tết Trồng cây và xây dựng đời sống mới, các tổ dân phố khu vực Hiệp Thành đã duy trì đều đặn “Ngày Chủ nhật xanh”, biến nhiều tuyến hẻm trở nên khang trang, sạch đẹp, gắn kết tình làng nghĩa xóm.',
    communityImpact:
      'Nâng cao mỹ quan đô thị, đảm bảo an ninh trật tự và tạo đồng thuận cao trong nhân dân.',
    quoteOrMotto:
      'Mỗi tuyến hẻm sạch đẹp là một nét văn minh của Phường Thủ Dầu Một.',
    hcmLessonApplied: 'Thực hành “Dân vận khéo” và nếp sống văn minh, bảo vệ môi trường theo gương Bác.',
    likesCount: 312,
    tags: ['Đô thị văn minh', 'Hiệp Thành', 'Dân vận khéo', 'Môi trường xanh'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_collective_07_y_te_co_so_tdm',
    title: 'Tập thể Y, Bác sĩ Trạm Y tế Phường — “Lương y như từ mẫu” chăm sóc sức khỏe ban đầu',
    fullName: 'Tập thể Y, Bác sĩ & Nhân viên Trạm Y tế Phường Thủ Dầu Một',
    gender: 'NU',
    khuPho: 'Toàn phường',
    role: 'Đội ngũ Y tế cơ sở & Cộng tác viên sức khỏe cộng đồng',
    unit: 'Trạm Y tế Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    theme: 'AN_SINH_XA_HOI',
    themeLabel: 'Mô hình an sinh xã hội',
    category: 'GIAO_DUC_Y_TE',
    categoryLabel: 'Giáo dục & Y tế',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận',
    recognitionDate: '2026-02-27',
    periodLabel: 'Ngày Thầy thuốc VN 27/02',
    honorTitle: 'Tập thể Thầy thuốc Tiêu biểu Học tập & Làm theo Bác',
    avatarUrl: '/assets/hcm-space/bac-tham-gia-dinh-ngheo-dem-giao-thua.jpg',
    goodDeedSummary:
      'Tổ chức khám bệnh định kỳ, cấp phát thuốc miễn phí cho người cao tuổi, gia đình chính sách và triển khai hồ sơ sức khỏe điện tử toàn dân.',
    storyContent:
      'Thấm nhuần bức thư Bác Hồ gửi Hội nghị cán bộ y tế ngày 27/02/1955, tập thể y, bác sĩ Trạm Y tế Phường luôn tận tụy đón tiếp người dân, chủ động phòng chống dịch bệnh tại khu dân cư và thăm khám tận nhà cho các cụ cao niên đi lại khó khăn.',
    communityImpact:
      'Hàng ngàn lượt người cao tuổi và hộ khó khăn được chăm sóc sức khỏe kịp thời ngay tại cơ sở.',
    quoteOrMotto:
      'Lương y phải như từ mẫu — đặt sức khỏe và sự an tâm của nhân dân lên hàng đầu.',
    hcmLessonApplied: 'Thực hành lời dạy của Chủ tịch Hồ Chí Minh về y đức và tinh thần phục vụ nhân dân.',
    likesCount: 376,
    tags: ['Y tế cơ sở', 'Lương y như từ mẫu', 'Chăm lo người cao tuổi', 'An sinh'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_collective_08_giao_vien_lich_su_dat_thu',
    title: 'Tập thể Giáo viên Các Trường học trên địa bàn — Đưa Di sản Đất Thủ vào Giờ học Sinh động',
    fullName: 'Tập thể Giáo viên & Tổng phụ trách Đội các Trường học Phường Thủ Dầu Một',
    gender: 'NU',
    khuPho: 'Toàn phường',
    role: 'Cán bộ quản lý, Giáo viên & Tổng phụ trách Đội',
    unit: 'Khối Trường học Mầm non – Tiểu học – THCS – THPT Phường Thủ Dầu Một',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'GIAO_DUC_Y_TE',
    categoryLabel: 'Giáo dục & Y tế',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận',
    recognitionDate: '2025-11-20',
    periodLabel: 'Ngày Nhà giáo VN 20/11',
    honorTitle: 'Tập thể Điển hình trong Giáo dục Truyền thống & Không gian Văn hóa Hồ Chí Minh Học đường',
    avatarUrl: '/assets/hcm-space/bac-voi-thieu-nhi-card.jpg',
    goodDeedSummary:
      'Xây dựng góc Không gian Văn hóa Hồ Chí Minh tại trường học, tổ chức tiết học ngoại khóa trải nghiệm Bảo tàng 3D và hành trình Hộ chiếu Địa chỉ Đỏ cho học sinh.',
    storyContent:
      'Đổi mới phương pháp dạy học lịch sử – đạo đức bằng công nghệ số, các thầy cô đã giúp học sinh Đất Thủ hiểu sâu sắc về 5 điều Bác Hồ dạy, dấu ấn Cụ Phó bảng Nguyễn Sinh Sắc tại Chùa Hội Khánh và truyền thống anh hùng của quê hương.',
    communityImpact:
      'Thu hút hàng ngàn lượt học sinh tham gia Hội thi trực tuyến và hoàn thành thử thách Hộ chiếu Địa chỉ Đỏ.',
    quoteOrMotto:
      'Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.',
    hcmLessonApplied: 'Vận dụng tư tưởng giáo dục toàn diện “Đức – Trí – Thể – Mỹ” của Chủ tịch Hồ Chí Minh.',
    likesCount: 405,
    tags: ['Giáo dục', 'Không gian học đường', '5 điều Bác dạy', 'Trường học'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_collective_09_to_hoa_giai_phu_tho',
    title: 'Tổ Hòa giải Cơ sở & Tự quản Khu dân cư khu vực Phú Thọ — Gắn kết Nghĩa tình',
    fullName: 'Tập thể Tổ Hòa giải Cơ sở & Ban Điều hành Khu phố khu vực Phú Thọ',
    gender: 'NAM',
    khuPho: 'Khu phố 4',
    role: 'Hòa giải viên cơ sở & Cán bộ Mặt trận',
    unit: 'Khu vực Phú Thọ, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    theme: 'NGUOI_TOT_VIEC_TOT',
    themeLabel: 'Gương người tốt việc tốt',
    category: 'CAN_BO_DANG_VIEN',
    categoryLabel: 'Cán bộ — Đảng viên',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận',
    recognitionDate: '2026-01-20',
    periodLabel: 'Năm 2026',
    honorTitle: 'Tập thể Hòa giải Cơ sở & Dân vận Khéo Tiêu biểu',
    avatarUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
    goodDeedSummary:
      'Kiên trì lắng nghe, phân tích có lý có tình, hòa giải thành công hàng chục mâu thuẫn phát sinh trong đời sống dân cư, giữ vững bình yên xóm giềng.',
    storyContent:
      'Áp dụng phong cách dân vận “óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm” của Bác Hồ, các hòa giải viên cơ sở đã hóa giải kịp thời tranh chấp nhỏ từ sớm, không để phát sinh đơn thư vượt cấp.',
    communityImpact:
      'Giữ vững tỷ lệ hòa giải thành đạt trên 90%, củng cố khối đại đoàn kết trong khu dân cư mới sau sáp nhập.',
    quoteOrMotto:
      'Hòa giải bằng cái tâm công bằng và tấm lòng gần dân — giữ trọn nghĩa tình khu phố.',
    hcmLessonApplied: 'Thực hành tư tưởng Hồ Chí Minh về đại đoàn kết và giải quyết thấu tình đạt lý việc của dân.',
    likesCount: 284,
    tags: ['Hòa giải cơ sở', 'Phú Thọ', 'Dân vận khéo', 'Đại đoàn kết'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_collective_10_cuu_chien_binh_chanh_my',
    title: 'Chi hội Cựu Chiến binh khu vực Chánh Mỹ — Truyền lửa Cách mạng cho Thế hệ Trẻ',
    fullName: 'Tập thể Cựu Chiến binh Gương mẫu khu vực Chánh Mỹ – Phú Cường',
    gender: 'NAM',
    khuPho: 'Khu phố 5',
    role: 'Hội viên Cựu Chiến binh & Báo cáo viên truyền thống',
    unit: 'Hội Cựu Chiến binh Phường Thủ Dầu Một — Khu vực Chánh Mỹ',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'CUU_CHIEN_BINH',
    categoryLabel: 'Cựu chiến binh gương mẫu',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận',
    recognitionDate: '2025-12-22',
    periodLabel: 'Kỷ niệm 22/12',
    honorTitle: 'Tập thể Cựu Chiến binh Gương mẫu Học tập & Làm theo Bác',
    avatarUrl: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
    goodDeedSummary:
      'Đều đặn tổ chức các buổi nói chuyện truyền thống cách mạng, kể chuyện Bác Hồ cho học sinh, đoàn viên và tham gia giữ gìn an ninh trật tự địa bàn.',
    storyContent:
      'Phát huy phẩm chất cao đẹp “Bộ đội Cụ Hồ”, các bác cựu chiến binh khu vực Chánh Mỹ – Phú Cường luôn gương mẫu đi đầu trong các phong trào địa phương, đồng hành cùng Đoàn Thanh niên chăm sóc bia tưởng niệm và giáo dục lòng yêu nước.',
    communityImpact:
      'Tổ chức hàng chục buổi kể chuyện truyền thống tại trường học và địa chỉ đỏ, bồi đắp lý tưởng cho thế hệ trẻ.',
    quoteOrMotto:
      'Phẩm chất Bộ đội Cụ Hồ tỏa sáng giữa thời bình — gương mẫu cho con cháu noi theo.',
    hcmLessonApplied: 'Noi gương Bác Hồ về tinh thần tận tụy, khiêm tốn, suốt đời vì nước vì dân.',
    likesCount: 341,
    tags: ['Cựu chiến binh', 'Chánh Mỹ', 'Bộ đội Cụ Hồ', 'Kể chuyện Bác Hồ'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_collective_11_tieu_thuong_cho_thu',
    title: 'Chi hội Phụ nữ & Tiểu thương Chợ Thủ Dầu Một — Văn minh Thương mại & Sẻ chia Nghĩa tình',
    fullName: 'Tập thể Tiểu thương Văn minh Chợ Thủ Dầu Một',
    gender: 'NU',
    khuPho: 'Khu phố 1',
    role: 'Tiểu thương & Hội viên Phụ nữ trung tâm Phường',
    unit: 'Chợ Thủ Dầu Một & Chi hội Phụ nữ Khu phố 1',
    theme: 'AN_SINH_XA_HOI',
    themeLabel: 'Mô hình an sinh xã hội',
    category: 'PHU_NU',
    categoryLabel: 'Phụ nữ đảm đang',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận',
    recognitionDate: '2026-03-08',
    periodLabel: 'Ngày Quốc tế Phụ nữ 08/3',
    honorTitle: 'Mô hình Chợ Văn minh – Thanh toán Số & Đồng hành An sinh',
    avatarUrl: '/assets/hcm-space/duong-sach.jpg',
    goodDeedSummary:
      'Thực hiện niêm yết giá minh bạch, thanh toán không dùng tiền mặt, giảm túi nilon và đều đặn đóng góp thực phẩm tươi sạch cho các bếp ăn 0 đồng trên địa bàn.',
    storyContent:
      'Gắn với biểu tượng Chợ Thủ & Tháp Đồng hồ 1935, bà con tiểu thương Phường Thủ Dầu Một vừa giữ gìn nét buôn bán văn minh, hiếu khách của người Đất Thủ, vừa chung tay sẻ chia cùng người lao động khó khăn.',
    communityImpact:
      'Lan tỏa nét đẹp “buôn bán trung thực, ứng xử văn minh” và tiếp sức bền vững cho các hoạt động thiện nguyện phường.',
    quoteOrMotto:
      'Buôn bán chân thật, ứng xử văn minh, sẻ chia thơm thảo cùng đồng bào.',
    hcmLessonApplied: 'Thực hành đức tính “Liêm – Chính” và tinh thần tương thân tương ái theo lời Bác dạy.',
    likesCount: 295,
    tags: ['Chợ Thủ Dầu Một', 'Phụ nữ', 'Chợ văn minh', 'Thanh toán số'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_collective_12_dai_doan_ket_ton_giao',
    title: 'Các Cơ sở Tôn giáo Phường Thủ Dầu Một — “Tốt đời, đẹp đạo” đồng hành An sinh Xã hội',
    fullName: 'Tập thể Chức sắc, Tăng ni, Phật tử & Đồng bào Giáo dân Phường Thủ Dầu Một',
    gender: 'NAM',
    khuPho: 'Toàn phường',
    role: 'Cơ sở Tôn giáo & Ban Từ thiện Xã hội',
    unit: 'Chùa Hội Khánh, Nhà thờ Chánh tòa Phú Cường & các cơ sở tín ngưỡng Phường',
    theme: 'AN_SINH_XA_HOI',
    themeLabel: 'Mô hình an sinh xã hội',
    category: 'QUAN_CHUNG_NHAN_DAN',
    categoryLabel: 'Quần chúng nhân dân',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận',
    recognitionDate: '2026-05-19',
    periodLabel: 'Kỷ niệm 19/5',
    honorTitle: 'Điển hình Khối Đại đoàn kết Tôn giáo — Không gian Văn hóa Hồ Chí Minh Cơ sở',
    avatarUrl: '/assets/hcm-space/khu-pho.jpg',
    goodDeedSummary:
      'Xây dựng góc trưng bày Không gian Văn hóa Hồ Chí Minh tại cơ sở tôn giáo, đồng hành trao học bổng khuyến học, quà Tết và hỗ trợ gia đình khó khăn không phân biệt lương giáo.',
    storyContent:
      'Tiếp nối truyền thống gắn bó giữa Cụ Phó bảng Nguyễn Sinh Sắc với Tổ đình Chùa Hội Khánh (1923–1926) và tư tưởng Đại đoàn kết của Bác Hồ, các cơ sở tôn giáo trên địa bàn Phường Thủ Dầu Một luôn tích cực đồng hành cùng chính quyền chăm lo an sinh và giữ gìn nếp sống văn minh.',
    communityImpact:
      'Tăng cường sự gắn bó mật thiết trong khối đại đoàn kết toàn dân tộc trên địa bàn phường trung tâm.',
    quoteOrMotto:
      'Đoàn kết, đoàn kết, đại đoàn kết — Thành công, thành công, đại thành công.',
    hcmLessonApplied: 'Vận dụng tư tưởng Hồ Chí Minh về tự do tín ngưỡng và đại đoàn kết toàn dân tộc.',
    likesCount: 428,
    tags: ['Đại đoàn kết', 'Chùa Hội Khánh', 'Tôn giáo', 'Tốt đời đẹp đạo'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_heritage_01_nguyen_sinh_sac',
    title: 'Dấu ấn Cụ Phó bảng Nguyễn Sinh Sắc — Dạy học, bốc thuốc & gieo mầm yêu nước tại Đất Thủ (1923–1926)',
    fullName: 'Cụ Phó bảng Nguyễn Sinh Sắc',
    birthYear: 1862,
    gender: 'NAM',
    khuPho: 'Toàn phường',
    role: 'Thân sinh Chủ tịch Hồ Chí Minh · Sĩ phu yêu nước · Thầy thuốc vì dân',
    unit: 'Di tích Quốc gia Chùa Hội Khánh & Đất Thủ Dầu Một',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'GIAO_DUC_Y_TE',
    categoryLabel: 'Giáo dục & Y tế',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Tư liệu Lịch sử Đảng bộ & Di sản Phường Thủ Dầu Một',
    recognitionDate: '2025-07-01',
    periodLabel: 'Di sản 1923 – 1926',
    honorTitle: 'Nhân vật Lịch sử Tiêu biểu Gắn bó Thiêng liêng với Đất Thủ',
    avatarUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
    goodDeedSummary:
      'Trong những năm 1923–1926 lưu trú tại Chùa Hội Khánh (Thủ Dầu Một), Cụ Phó bảng Nguyễn Sinh Sắc đã cùng Hòa thượng Thích Từ Văn sáng lập Hội Danh dự yêu nước, mở lớp dạy chữ Nho và bốc thuốc chữa bệnh miễn phí cho bà con lao động nghèo.',
    storyContent:
      'Rời chốn quan trường vì không chịu khuất phục trước thực dân, Cụ Phó bảng Nguyễn Sinh Sắc chọn sống thanh bạch giữa lòng nhân dân Nam Bộ. Tại Thủ Dầu Một, Cụ thường ngồi dưới mái Chùa Hội Khánh đàm đạo thế sự cùng các nhân sĩ yêu nước, khuyến khích tinh thần tự tôn dân tộc và chăm sóc sức khỏe cho người nghèo không màng danh lợi. Nhân cách thanh cao “quan trường thị nô lệ trung chi nô lệ” và tấm lòng thương dân của Cụ là cội nguồn nuôi dưỡng tư tưởng, đạo đức Chủ tịch Hồ Chí Minh.',
    communityImpact:
      'Trở thành mạch nguồn văn hóa – lịch sử thiêng liêng để xây dựng Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một, giáo dục đạo lý “Uống nước nhớ nguồn” cho bao thế hệ.',
    quoteOrMotto:
      'Vật dĩ quan trường vi vinh, duy dĩ ái quốc thương dân vi bổn phận (Chẳng lấy quan trường làm vinh, chỉ lấy yêu nước thương dân làm bổn phận).',
    hcmLessonApplied: 'Cội nguồn gia phong thanh bạch, gần dân, trọng dân và trọn đời vì Tổ quốc của Chủ tịch Hồ Chí Minh.',
    likesCount: 942,
    tags: ['Nguyễn Sinh Sắc', 'Chùa Hội Khánh', 'Di sản Đất Thủ', 'Y đức', 'Yêu nước'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_heritage_02_thich_tu_van',
    title: 'Hòa thượng Thích Từ Văn — Người đồng hành cùng Cụ Nguyễn Sinh Sắc dựng Hội Danh dự yêu nước',
    fullName: 'Hòa thượng Thích Từ Văn',
    birthYear: 1872,
    gender: 'NAM',
    khuPho: 'Toàn phường',
    role: 'Trụ trì Tổ đình Chùa Hội Khánh (Thủ Dầu Một)',
    unit: 'Di tích Quốc gia Chùa Hội Khánh, Phường Thủ Dầu Một',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'QUAN_CHUNG_NHAN_DAN',
    categoryLabel: 'Quần chúng nhân dân',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Tư liệu Lịch sử Đảng bộ & Di sản Phường Thủ Dầu Một',
    recognitionDate: '2025-07-01',
    periodLabel: 'Di sản 1923 – 1926',
    honorTitle: 'Tấm gương “Đạo pháp – Dân tộc” tiêu biểu của Đất Thủ',
    avatarUrl: '/assets/hcm-space/khu-pho.jpg',
    goodDeedSummary:
      'Cùng Cụ Phó bảng Nguyễn Sinh Sắc và các chí sĩ Đất Thủ sáng lập Hội Danh dự yêu nước tại Chùa Hội Khánh, gắn kết tinh thần từ bi Phật giáo với lòng yêu nước nồng nàn.',
    storyContent:
      'Trong bối cảnh thực dân Pháp kiểm soát gắt gao phong trào yêu nước Nam Kỳ đầu thế kỷ XX, Hòa thượng Thích Từ Văn đã tạo điều kiện che chở, đồng hành cùng Cụ Nguyễn Sinh Sắc tại Tổ đình Chùa Hội Khánh. Nhờ đó, chùa trở thành điểm hội tụ của các nhân sĩ, thầy giáo, thầy thuốc yêu nước tại Thủ Dầu Một — đặt nền móng cho truyền thống đại đoàn kết “Tốt đời, đẹp đạo”.',
    communityImpact:
      'Tấm gương sáng cho khối đại đoàn kết tôn giáo – dân tộc trên địa bàn Phường Thủ Dầu Một ngày nay.',
    quoteOrMotto:
      'Hộ quốc an dân — Đạo pháp luôn đồng hành cùng vận mệnh của dân tộc.',
    hcmLessonApplied: 'Tư tưởng Hồ Chí Minh về Đại đoàn kết toàn dân tộc, tôn trọng tự do tín ngưỡng và đoàn kết tôn giáo.',
    likesCount: 615,
    tags: ['Hòa thượng Thích Từ Văn', 'Chùa Hội Khánh', 'Đại đoàn kết', 'Tôn giáo'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_heritage_03_chien_si_phu_loi',
    title: 'Tập thể Chiến sĩ Kiên trung Nhà tù Phú Lợi — Biểu tượng bất khuất “Không có gì quý hơn độc lập, tự do”',
    fullName: 'Tập thể Chiến sĩ Cách mạng Kiên trung Nhà tù Phú Lợi',
    gender: 'NAM',
    khuPho: 'Toàn phường',
    role: 'Các chiến sĩ cách mạng & đồng bào yêu nước bị giam cầm (1957–1964)',
    unit: 'Di tích Lịch sử Quốc gia Nhà tù Phú Lợi',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'CUU_CHIEN_BINH',
    categoryLabel: 'Cựu chiến binh gương mẫu',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Tư liệu Lịch sử Đảng bộ & Di sản Phường Thủ Dầu Một',
    recognitionDate: '2025-07-01',
    periodLabel: 'Giai đoạn 1957 – 1964',
    honorTitle: 'Tập thể Anh hùng Kiên trung Bất khuất Đất Thủ',
    avatarUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    goodDeedSummary:
      'Giữ trọn khí tiết cộng sản giữa chốn lao tù khắc nghiệt, biến nhà tù đế quốc thành trường học cách mạng, hun đúc ý chí đấu tranh thống nhất non sông.',
    storyContent:
      'Tại trại giam Phú Lợi, dù phải đối mặt với đòn roi và vụ đầu độc tàn bạo ngày 01/12/1958, hàng ngàn chiến sĩ yêu nước vẫn siết chặt tay nhau giữ vững niềm tin vào Đảng và Bác Hồ. Khí phách Phú Lợi đã lay động lương tri nhân loại, tiếp thêm sức mạnh cho phong trào Đồng Khởi và cuộc kháng chiến chống Mỹ cứu nước đi đến Đại thắng Mùa Xuân 1975.',
    communityImpact:
      'Là bài học lịch sử sống động nhất để giáo dục bản lĩnh chính trị, lòng yêu nước và tri ân cho các thế hệ cán bộ, đoàn viên, học sinh Phường Thủ Dầu Một.',
    quoteOrMotto:
      'Thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.',
    hcmLessonApplied: 'Bản lĩnh kiên cường, trung với nước, hiếu với dân theo tư tưởng và đạo đức Hồ Chí Minh.',
    likesCount: 834,
    tags: ['Nhà tù Phú Lợi', 'Địa chỉ đỏ', 'Kiên trung', 'Tri ân'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_local_04_binh_dan_hoc_vu_so',
    title: 'Đội hình Thanh niên “Bình dân học vụ số” — Cầm tay chỉ việc đưa dịch vụ công về từng Khu phố',
    fullName: 'Đội hình Thanh niên Xung kích Chuyển đổi số Phường Thủ Dầu Một',
    gender: 'NAM',
    khuPho: 'Toàn phường',
    role: 'Tổ Công nghệ số cộng đồng & Đoàn Thanh niên Phường',
    unit: 'Đoàn TNCS Hồ Chí Minh Phường Thủ Dầu Một',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'THANH_NIEN',
    categoryLabel: 'Đoàn viên — Thanh niên',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận',
    recognitionDate: '2025-11-20',
    periodLabel: 'Giai đoạn 2025 – 2026',
    honorTitle: 'Mô hình Thanh niên Học tập & Làm theo Bác gắn Chỉ thị 07-CT/TW',
    avatarUrl: '/assets/hcm-space/banner-hoctap.png',
    goodDeedSummary:
      'Tổ chức các buổi “Ngày thứ Bảy tình nguyện số” tại nhà văn hóa khu phố, hướng dẫn người cao tuổi cài đặt VNeID, nộp hồ sơ trực tuyến và trải nghiệm Bảo tàng 3D Hồ Chí Minh.',
    storyContent:
      'Kế thừa tinh thần phong trào “Bình dân học vụ” do Chủ tịch Hồ Chí Minh phát động năm 1945, tuổi trẻ Phường Thủ Dầu Một chủ động xuống từng tổ dân phố hỗ trợ bà con tiếp cận công nghệ số an toàn, phòng tránh lừa đảo mạng và sử dụng thành thạo tiện ích hành chính công.',
    communityImpact:
      'Góp phần nâng tỷ lệ hồ sơ dịch vụ công trực tuyến của phường và lan tỏa thói quen đọc sách, nghe bản tin lời Bác dạy trên điện thoại thông minh.',
    quoteOrMotto:
      'Đâu cần thanh niên có, việc gì khó có thanh niên — Mỗi đoàn viên là một hướng dẫn viên số tận tụy.',
    hcmLessonApplied: 'Vận dụng tư tưởng Hồ Chí Minh về học tập suốt đời và đưa khoa học kỹ thuật phục vụ đời sống nhân dân.',
    likesCount: 412,
    tags: ['Bình dân học vụ số', 'Chỉ thị 07', 'Thanh niên', 'Chuyển đổi số'],
    isSyncedFromFanpage: false,
  },
  {
    id: 'exp_local_05_chi_bo_4_tot_dia_chi_do',
    title: 'Mô hình “Sinh hoạt Chi bộ 4 Tốt tại Địa chỉ Đỏ” kết hợp Hộ chiếu Di sản Số',
    fullName: 'Các Chi bộ Khu phố & Cơ quan Phường Thủ Dầu Một',
    gender: 'NAM',
    khuPho: 'Toàn phường',
    role: 'Tập thể Chi ủy & Đảng viên cơ sở',
    unit: 'Đảng bộ Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    theme: 'HOC_TAP_LAM_THEO_BAC',
    themeLabel: 'Học tập & thực hành theo Bác',
    category: 'CAN_BO_DANG_VIEN',
    categoryLabel: 'Cán bộ — Đảng viên',
    source: 'MANUAL_LOCAL',
    sourceLabel: 'Ban Tuyên giáo Phường ghi nhận',
    recognitionDate: '2026-02-03',
    periodLabel: 'Năm 2026',
    honorTitle: 'Mô hình Đổi mới Sinh hoạt Chuyên đề Chi bộ Tiêu biểu',
    avatarUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
    goodDeedSummary:
      'Đưa các buổi sinh hoạt chuyên đề quý ra khỏi bốn bức tường phòng họp, tổ chức trực tiếp tại Nhà Truyền thống, Chùa Hội Khánh, Nhà tù Phú Lợi kết hợp quét mã QR Hộ chiếu Địa chỉ Đỏ.',
    storyContent:
      'Thay vì chỉ đọc văn bản giấy, các chi bộ cơ sở sử dụng bộ khung sinh hoạt chuyên đề chuẩn nguồn Hồ Chí Minh Toàn tập và Trợ lý AI ngay trên Cổng Không gian Văn hóa Hồ Chí Minh của phường, giúp mỗi buổi sinh hoạt thêm sinh động, gắn chặt lý luận với thực tiễn 6 Rõ.',
    communityImpact:
      'Nâng cao rõ rệt tỷ lệ đảng viên tham dự và chất lượng thảo luận, tạo sức lan tỏa mạnh mẽ trong toàn Đảng bộ phường.',
    quoteOrMotto:
      'Mỗi đảng viên tốt, mỗi chi bộ tốt là Đảng được mạnh thêm một phần.',
    hcmLessonApplied: 'Thực hành Quy định 144-QĐ/TW và Chỉ thị 07-CT/TW theo phương châm Tri → Tình → Hành.',
    likesCount: 389,
    tags: ['Chi bộ 4 tốt', 'Địa chỉ đỏ', 'Quy định 144', 'Chỉ thị 07'],
    isSyncedFromFanpage: false,
  },
];
