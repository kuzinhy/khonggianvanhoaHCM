/**
 * DỮ LIỆU VÀ CẤU HÌNH HỘI THI TRỰC TUYẾN
 * "HỒ CHÍ MINH - SÁNG MÃI TÊN NGƯỜI"
 * Dành cho cán bộ, đảng viên, đoàn viên, hội viên các Chi, Đảng bộ cơ sở
 * Bản quyền tư liệu: Không gian Văn hóa Hồ Chí Minh - Phường Thủ Dầu Một
 */

export interface ContestQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number; // 0, 1, 2, 3
  explanation: string; // Nguồn tư liệu đối chiếu và lý giải chính xác
  category: 'ORIGIN' | 'JOURNEY' | 'LEADERSHIP' | 'WORKS_LEGACY' | 'IDEOLOGY_144';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
}

export interface ContestConfig {
  contestTitle: string;
  subTitle: string;
  organizer: string;
  durationMinutes: number;
  totalQuestionsPerAttempt: number;
  passingScorePercent: number; // Ví dụ 80%
  startDate: string;
  endDate: string;
  allowReviewAfterSubmit: boolean;
  certificateSignerTitle: string;
  certificateSignerName: string;
}

export type ContestBracket = 'CAN_BO' | 'DOAN_VIEN' | 'HOC_SINH';

export const CONTEST_BRACKETS: Array<{
  id: ContestBracket;
  code: string;
  label: string;
  subtitle: string;
  defaultRole: string;
  preferredCategories: Array<ContestQuestion['category']>;
  preferredDifficulties: Array<ContestQuestion['difficulty']>;
}> = [
  {
    id: 'CAN_BO',
    code: 'Bảng A',
    label: 'Cán bộ – Đảng viên',
    subtitle: 'Trọng tâm Quy định 144-QĐ/TW, Chỉ thị 07-CT/TW, tư tưởng lãnh đạo & tác phẩm lớn',
    defaultRole: 'Đảng viên',
    preferredCategories: ['IDEOLOGY_144', 'LEADERSHIP', 'WORKS_LEGACY'],
    preferredDifficulties: ['MEDIUM', 'HARD'],
  },
  {
    id: 'DOAN_VIEN',
    code: 'Bảng B',
    label: 'Đoàn viên – Thanh niên',
    subtitle: 'Trọng tâm hành trình cứu nước, rèn luyện thanh niên, tác phẩm & thực hành theo Bác',
    defaultRole: 'Đoàn viên thanh niên',
    preferredCategories: ['JOURNEY', 'WORKS_LEGACY', 'IDEOLOGY_144'],
    preferredDifficulties: ['EASY', 'MEDIUM'],
  },
  {
    id: 'HOC_SINH',
    code: 'Bảng C',
    label: 'Học sinh – Thiếu nhi',
    subtitle: 'Trọng tâm thân thế quê hương, 5 Điều Bác Hồ dạy, hành trình tuổi trẻ của Bác',
    defaultRole: 'Giáo viên / Học sinh',
    preferredCategories: ['ORIGIN', 'JOURNEY', 'WORKS_LEGACY'],
    preferredDifficulties: ['EASY', 'MEDIUM'],
  },
];

export interface ContestSubmission {
  id: string;
  fullName: string;
  unitId: string;
  unitName: string;
  roleTitle: string; // Cán bộ / Đảng viên / Đoàn viên / Hội viên / Quần chúng
  bracket?: ContestBracket;
  phone?: string;
  submittedAt: string; // ISO date string
  score: number; // Số câu đúng
  totalQuestions: number;
  scorePercent: number; // Điểm quy đổi thang 100
  timeSpentSeconds: number;
  answers: Record<number, number>; // index câu -> index đáp án đã chọn
  passed: boolean;
  certificateCode: string;
}

export interface UnitInfo {
  id: string;
  name: string;
  type: 'CHI_BO_KHU_PHO' | 'CHI_BO_QUAN_SU' | 'CHI_BO_CONG_AN' | 'CHI_BO_Y_TE' | 'CHI_BO_TRUONG_HOC' | 'CHI_BO_CO_QUAN' | 'DOAN_THE' | 'DON_VI_KHAC';
  totalMembers: number; // Số lượng cán bộ/đảng viên dự kiến tham gia
}

// Danh sách các Chi bộ, Đảng bộ trực thuộc Đảng bộ Phường Thủ Dầu Một & Khối cơ quan
export const DEFAULT_UNITS: UnitInfo[] = [
  { id: 'unit_kp1', name: 'Chi bộ Khu phố 1', type: 'CHI_BO_KHU_PHO', totalMembers: 48 },
  { id: 'unit_kp2', name: 'Chi bộ Khu phố 2', type: 'CHI_BO_KHU_PHO', totalMembers: 52 },
  { id: 'unit_kp3', name: 'Chi bộ Khu phố 3', type: 'CHI_BO_KHU_PHO', totalMembers: 60 },
  { id: 'unit_kp4', name: 'Chi bộ Khu phố 4', type: 'CHI_BO_KHU_PHO', totalMembers: 45 },
  { id: 'unit_kp5', name: 'Chi bộ Khu phố 5', type: 'CHI_BO_KHU_PHO', totalMembers: 55 },
  { id: 'unit_kp6', name: 'Chi bộ Khu phố 6', type: 'CHI_BO_KHU_PHO', totalMembers: 42 },
  { id: 'unit_kp7', name: 'Chi bộ Khu phố 7', type: 'CHI_BO_KHU_PHO', totalMembers: 50 },
  { id: 'unit_qs', name: 'Chi bộ Quân sự Phường', type: 'CHI_BO_QUAN_SU', totalMembers: 18 },
  { id: 'unit_ca', name: 'Chi bộ Công an Phường', type: 'CHI_BO_CONG_AN', totalMembers: 32 },
  { id: 'unit_yt', name: 'Chi bộ Trạm Y tế Phường', type: 'CHI_BO_Y_TE', totalMembers: 15 },
  { id: 'unit_thcs_cva', name: 'Chi bộ Trường THCS Chu Văn An', type: 'CHI_BO_TRUONG_HOC', totalMembers: 44 },
  { id: 'unit_th_pc', name: 'Chi bộ Trường Tiểu học Phú Cường', type: 'CHI_BO_TRUONG_HOC', totalMembers: 38 },
  { id: 'unit_mn_hc', name: 'Chi bộ Trường Mầm non Hoa Cúc', type: 'CHI_BO_TRUONG_HOC', totalMembers: 28 },
  { id: 'unit_cq_dang', name: 'Chi bộ Cơ quan Đảng - Đoàn thể Phường', type: 'CHI_BO_CO_QUAN', totalMembers: 26 },
  { id: 'unit_cq_ubnd', name: 'Chi bộ Cơ quan UBND Phường', type: 'CHI_BO_CO_QUAN', totalMembers: 34 },
  { id: 'unit_doanthanhnien', name: 'Đoàn Thanh niên Phường', type: 'DOAN_THE', totalMembers: 120 },
  { id: 'unit_cuuchienbinh', name: 'Hội Cựu chiến binh Phường', type: 'DOAN_THE', totalMembers: 85 },
  { id: 'unit_phunu', name: 'Hội Liên hiệp Phụ nữ Phường', type: 'DOAN_THE', totalMembers: 110 },
  { id: 'unit_khac', name: 'Đơn vị / Chi bộ liên kết khác', type: 'DON_VI_KHAC', totalMembers: 50 },
];

export const CATEGORY_LABELS: Record<ContestQuestion['category'], { label: string; color: string }> = {
  ORIGIN: { label: 'Thân thế & Quê hương', color: 'bg-amber-100 text-amber-800 border-amber-300' },
  JOURNEY: { label: 'Hành trình cứu nước (1911-1941)', color: 'bg-sky-100 text-sky-800 border-sky-300' },
  LEADERSHIP: { label: 'Lãnh đạo Cách mạng & Kháng chiến', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  WORKS_LEGACY: { label: 'Tác phẩm & Di chúc lịch sử', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  IDEOLOGY_144: { label: 'Tư tưởng & Chuẩn mực QĐ 144', color: 'bg-purple-100 text-purple-800 border-purple-300' },
};

export const DEFAULT_CONTEST_CONFIG: ContestConfig = {
  contestTitle: 'HỘI THI TRỰC TUYẾN: "HỒ CHÍ MINH - SÁNG MÃI TÊN NGƯỜI"',
  subTitle: 'Tìm hiểu về cuộc đời, thân thế, sự nghiệp cách mạng của Chủ tịch Hồ Chí Minh & Thực hiện Quy định 144-QĐ/TW',
  organizer: 'ĐẢNG BỘ - HĐND - UBND - UBMTTQ VIỆT NAM PHƯỜNG THỦ DẦU MỘT',
  durationMinutes: 15,
  totalQuestionsPerAttempt: 20,
  passingScorePercent: 80, // >= 16/20 câu là đạt Giỏi/Xuất sắc và được cấp Giấy chứng nhận
  startDate: '2026-01-01',
  endDate: '2026-12-31',
  allowReviewAfterSubmit: true,
  certificateSignerTitle: 'BÍ THƯ ĐẢNG BỘ PHƯỜNG',
  certificateSignerName: 'ĐẢNG BỘ PHƯỜNG THỦ DẦU MỘT',
};

// 40 CÂU HỎI TRẮC NGHIỆM CHUẨN XÁC LỊCH SỬ ĐỐI CHIẾU HỒ CHÍ MINH TOÀN TẬP
export const DEFAULT_CONTEST_QUESTIONS: ContestQuestion[] = [
  // CHỦ ĐỀ 1: THÂN THẾ & QUÊ HƯƠNG
  {
    id: 'q_01',
    category: 'ORIGIN',
    difficulty: 'EASY',
    question: 'Chủ tịch Hồ Chí Minh sinh ngày, tháng, năm nào và quê nội của Người ở đâu?',
    options: [
      '19/5/1890 tại làng Kim Liên (làng Sen), xã Kim Liên, huyện Nam Đàn, tỉnh Nghệ An',
      '19/5/1892 tại làng Hoàng Trù (làng Trù), huyện Nam Đàn, tỉnh Nghệ An',
      '03/2/1890 tại xã Kim Liên, huyện Hưng Nguyên, tỉnh Nghệ An',
      '05/6/1890 tại làng Chùa, xã Chung Cự, huyện Nam Đàn, tỉnh Nghệ An'
    ],
    correctIndex: 0,
    explanation: 'Chủ tịch Hồ Chí Minh (tên thuở nhỏ là Nguyễn Sinh Cung) sinh ngày 19/5/1890 tại quê ngoại làng Hoàng Trù và lớn lên tại quê nội làng Kim Liên (làng Sen), xã Kim Liên, huyện Nam Đàn, tỉnh Nghệ An.',
  },
  {
    id: 'q_02',
    category: 'ORIGIN',
    difficulty: 'EASY',
    question: 'Thân phụ của Chủ tịch Hồ Chí Minh là cụ Phó bảng Nguyễn Sinh Sắc, từng đỗ Phó bảng vào năm nào?',
    options: [
      'Năm 1898',
      'Năm 1901 (Khoa thi Hội năm Tân Sửu)',
      'Năm 1905',
      'Năm 1895'
    ],
    correctIndex: 1,
    explanation: 'Cụ Nguyễn Sinh Sắc đỗ Cử nhân khoa Giáp Ngọ (1894) và đỗ Phó bảng khoa thi Hội năm Tân Sửu (1901) dưới triều vua Thành Thái.',
  },
  {
    id: 'q_03',
    category: 'ORIGIN',
    difficulty: 'MEDIUM',
    question: 'Thân sinh của Bác Hồ - Cụ Phó bảng Nguyễn Sinh Sắc sau khi rời quan trường đã từng đến vùng đất Nam Bộ nào để dạy học, bốc thuốc chữa bệnh cho nhân dân nghèo?',
    options: [
      'Bến Tre và Trà Vinh',
      'Thủ Dầu Một (nay thuộc TP.HCM), Sài Gòn và Hòa An (Cao Lãnh, Đồng Tháp)',
      'Hà Tiên và Rạch Giá',
      'Mỹ Tho và Cần Thơ'
    ],
    correctIndex: 1,
    explanation: 'Cụ Phó bảng Nguyễn Sinh Sắc đã vào Nam Bộ, từng ghé Thủ Dầu Một gặp các chí sĩ yêu nước tại chùa Hội Khánh, sau đó về vùng Hòa An (Cao Lãnh, Đồng Tháp) bốc thuốc chữa bệnh giúp người nghèo cho đến khi qua đời năm 1929.',
  },
  {
    id: 'q_04',
    category: 'ORIGIN',
    difficulty: 'EASY',
    question: 'Thân mẫu của Chủ tịch Hồ Chí Minh là ai?',
    options: [
      'Bà Hoàng Thị Loan',
      'Bà Nguyễn Thị Thanh',
      'Bà Lê Thị Huệ',
      'Bà Hoàng Thị An'
    ],
    correctIndex: 0,
    explanation: 'Thân mẫu của Bác là bà Hoàng Thị Loan (1868 – 1901), một người phụ nữ Việt Nam đôn hậu, đảm đang, hết lòng vì chồng con.',
  },
  {
    id: 'q_05',
    category: 'ORIGIN',
    difficulty: 'MEDIUM',
    question: 'Trước khi sang Pháp tìm đường cứu nước, người thanh niên Nguyễn Tất Thành đã dạy học tại ngôi trường nào ở Phan Thiết?',
    options: [
      'Trường Quốc Học Huế',
      'Trường Dục Thanh (Phan Thiết, Bình Thuận)',
      'Trường Đông Kinh Nghĩa Thục',
      'Trường Tiểu học Pháp - Việt Vinh'
    ],
    correctIndex: 1,
    explanation: 'Từ tháng 9/1910 đến tháng 2/1911, thầy giáo Nguyễn Tất Thành dạy học tại trường Dục Thanh (Phan Thiết), truyền dạy tinh thần yêu nước và rèn luyện thể chất cho học trò.',
  },

  // CHỦ ĐỀ 2: HÀNH TRÌNH CỨU NƯỚC (1911 - 1941)
  {
    id: 'q_06',
    category: 'JOURNEY',
    difficulty: 'EASY',
    question: 'Người thanh niên yêu nước Nguyễn Tất Thành ra đi tìm đường cứu nước vào ngày, tháng, năm nào, từ bến cảng nào và lấy tên là gì?',
    options: [
      'Ngày 05/6/1911, từ Bến cảng Nhà Rồng (Sài Gòn), lấy tên là Văn Ba (anh Ba)',
      'Ngày 19/5/1911, từ Bến cảng Hải Phòng, lấy tên là Nguyễn Ái Quốc',
      'Ngày 03/2/1911, từ Bến cảng Đà Nẵng, lấy tên là Lý Thụy',
      'Ngày 02/9/1911, từ Bến cảng Nhà Rồng, lấy tên là Thầu Chín'
    ],
    correctIndex: 0,
    explanation: 'Ngày 05/6/1911, với tên gọi Văn Ba, Người rời Bến cảng Nhà Rồng trên con tàu buôn Đô đốc Latouche-Tréville ra đi tìm đường giải phóng non sông.',
  },
  {
    id: 'q_07',
    category: 'JOURNEY',
    difficulty: 'MEDIUM',
    question: 'Bản "Yêu sách của nhân dân An Nam" gửi tới Hội nghị Versailles năm 1919 được ký tên bởi ai?',
    options: [
      'Hội Người Việt Nam Yêu Nước',
      'Nguyễn Ái Quốc',
      'Nguyễn Tất Thành',
      'Phan Chu Trinh'
    ],
    correctIndex: 1,
    explanation: 'Ngày 18/6/1919, thay mặt Hội những người Việt Nam yêu nước tại Pháp, bản Yêu sách 8 điểm đòi quyền tự do, bình đẳng cho nhân dân An Nam được ký tên "Nguyễn Ái Quốc", gây chấn động dư luận Pháp và quốc tế.',
  },
  {
    id: 'q_08',
    category: 'JOURNEY',
    difficulty: 'MEDIUM',
    question: 'Bước ngoặt quyết định đưa Nguyễn Ái Quốc từ người yêu nước trở thành chiến sĩ cộng sản diễn ra tại sự kiện nào?',
    options: [
      'Thành lập Hội Việt Nam Cách mạng Thanh niên năm 1925',
      'Đọc Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của V.I. Lênin (7/1920) và bỏ phiếu tán thành Quốc tế III tại Đại hội Tours (12/1920)',
      'Xuất bản cuốn sách "Bản án chế độ thực dân Pháp" năm 1925',
      'Tham gia thành lập Hội Liên hiệp Thuộc địa năm 1921'
    ],
    correctIndex: 1,
    explanation: 'Tháng 7/1920, đọc Luận cương Lênin trên báo L\'Humanité, Người đã reo lên: "Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng chúng ta!". Tháng 12/1920, Người bỏ phiếu thành lập Đảng Cộng sản Pháp.',
  },
  {
    id: 'q_09',
    category: 'JOURNEY',
    difficulty: 'EASY',
    question: 'Tổ chức cách mạng tiền thân của Đảng Cộng sản Việt Nam do Nguyễn Ái Quốc sáng lập vào tháng 6/1925 tại Quảng Châu (Trung Quốc) là gì?',
    options: [
      'Tân Việt Cách mạng Đảng',
      'Hội Việt Nam Cách mạng Thanh niên',
      'Việt Nam Độc lập Đồng minh',
      'Việt Nam Quang phục Hội'
    ],
    correctIndex: 1,
    explanation: 'Tháng 6/1925, tại Quảng Châu (Trung Quốc), Người sáng lập Hội Việt Nam Cách mạng Thanh niên, xuất bản báo Thanh Niên để truyền bá chủ nghĩa Mác - Lênin vào phong trào công nhân và phong trào yêu nước Việt Nam.',
  },
  {
    id: 'q_10',
    category: 'JOURNEY',
    difficulty: 'EASY',
    question: 'Hội nghị hợp nhất các tổ chức cộng sản thành lập Đảng Cộng sản Việt Nam do Nguyễn Ái Quốc chủ trì diễn ra vào thời gian nào, ở đâu?',
    options: [
      'Từ ngày 06/01 đến 07/02/1930, tại Cửu Long (Hương Cảng, Trung Quốc)',
      'Ngày 03/02/1930, tại Quảng Châu (Trung Quốc)',
      'Ngày 19/5/1930, tại Xiêm (Thái Lan)',
      'Ngày 02/9/1930, tại Cao Bằng'
    ],
    correctIndex: 0,
    explanation: 'Hội nghị diễn ra từ ngày 06/01/1930 tại bán đảo Cửu Long (Hương Cảng, Trung Quốc), hợp nhất ba tổ chức cộng sản thành một đảng duy nhất lấy tên là Đảng Cộng sản Việt Nam. Đại hội đại biểu toàn quốc lần thứ III của Đảng (1960) quyết định lấy ngày 03/02 dương lịch hằng năm làm Ngày kỷ niệm thành lập Đảng.',
  },
  {
    id: 'q_11',
    category: 'JOURNEY',
    difficulty: 'MEDIUM',
    question: 'Sau 30 năm bôn ba hải ngoại, lãnh tụ Nguyễn Ái Quốc trở về Tổ quốc vào ngày, tháng, năm nào và tại cột mốc biên giới nào?',
    options: [
      'Ngày 28/01/1941 (mùng 2 Tết Tân Tỵ), tại Cột mốc 108 (nay là mốc 675), Pác Bó, xã Trường Hà, huyện Hà Quảng, tỉnh Cao Bằng',
      'Ngày 03/02/1941, tại Tân Trào, Tuyên Quang',
      'Ngày 19/5/1941, tại Định Hóa, Thái Nguyên',
      'Ngày 02/9/1941, tại Lạng Sơn'
    ],
    correctIndex: 0,
    explanation: 'Ngày 28/01/1941, Người đặt chân qua mốc 108 trở về đất mẹ yêu thương. Nhà thơ Tố Hữu đã xúc động viết: "Bác đã về đây, Tổ quốc ơi! / Nhớ thương, hòn đất ấm hơi Người".',
  },

  // CHỦ ĐỀ 3: LÃNH ĐẠO CÁCH MẠNG & KHÁNG CHIẾN (1941 - 1969)
  {
    id: 'q_12',
    category: 'LEADERSHIP',
    difficulty: 'EASY',
    question: 'Tổ chức Mặt trận Việt Minh (Việt Nam Độc lập Đồng minh) được thành lập theo sáng kiến của Chủ tịch Hồ Chí Minh vào thời gian nào?',
    options: [
      'Ngày 19/5/1941, tại Hội nghị Trung ương 8 (Pác Bó, Cao Bằng)',
      'Ngày 02/9/1945, tại Hà Nội',
      'Ngày 22/12/1944, tại Nguyên Bình, Cao Bằng',
      'Ngày 03/2/1941, tại Hương Cảng'
    ],
    correctIndex: 0,
    explanation: 'Ngày 19/5/1941, dưới sự chủ trì của Người, Hội nghị Ban Chấp hành Trung ương Đảng lần thứ 8 quyết định thành lập Mặt trận Việt Nam Độc lập Đồng minh (gọi tắt là Việt Minh) giương cao ngọn cờ giải phóng dân tộc.',
  },
  {
    id: 'q_13',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Đội Việt Nam Tuyên truyền Giải phóng quân (tiền thân của Quân đội nhân dân Việt Nam) được thành lập ngày 22/12/1944 gồm bao nhiêu chiến sĩ và do ai trực tiếp chỉ huy?',
    options: [
      'Gồm 34 chiến sĩ, do đồng chí Võ Nguyên Giáp trực tiếp chỉ huy theo chỉ thị của Bác Hồ',
      'Gồm 48 chiến sĩ, do đồng chí Chu Văn Tấn chỉ huy',
      'Gồm 20 chiến sĩ, do đồng chí Hoàng Văn Thái chỉ huy',
      'Gồm 50 chiến sĩ, do Bác Hồ trực tiếp chỉ huy'
    ],
    correctIndex: 0,
    explanation: 'Đội gồm 34 chiến sĩ (31 nam, 3 nữ) do đồng chí Võ Nguyên Giáp chỉ huy, thành lập tại khu rừng Trần Hưng Đạo (Cao Bằng) theo chỉ thị trực tiếp của lãnh tụ Hồ Chí Minh.',
  },
  {
    id: 'q_14',
    category: 'LEADERSHIP',
    difficulty: 'EASY',
    question: 'Chủ tịch Hồ Chí Minh đọc bản "Tuyên ngôn Độc lập" khai sinh ra nước Việt Nam Dân chủ Cộng hòa vào ngày, tháng, năm nào, tại đâu?',
    options: [
      'Ngày 02/9/1945, tại Quảng trường Ba Đình, Hà Nội',
      'Ngày 19/8/1945, tại Nhà hát Lớn Hà Nội',
      'Ngày 03/2/1946, tại Bắc Bộ Phủ',
      'Ngày 19/5/1945, tại Tân Trào'
    ],
    correctIndex: 0,
    explanation: 'Ngày 02/9/1945, tại Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh long trọng đọc Tuyên ngôn Độc lập, tuyên bố với quốc dân và thế giới sự ra đời của nước Việt Nam Dân chủ Cộng hòa.',
  },
  {
    id: 'q_15',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Trong Lời kêu gọi toàn quốc kháng chiến đêm 19/12/1946, Bác Hồ đã khẳng định chân lý đanh thép nào?',
    options: [
      'Không có gì quý hơn độc lập, tự do!',
      'Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ!',
      'Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công!',
      'Hễ còn một tên xâm lược trên đất nước ta, thì ta còn phải tiếp tục chiến đấu quét sạch nó đi!'
    ],
    correctIndex: 1,
    explanation: 'Lời kêu gọi toàn quốc kháng chiến (19/12/1946): "Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta lần nữa! Không! Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ!".',
  },
  {
    id: 'q_16',
    category: 'LEADERSHIP',
    difficulty: 'HARD',
    question: 'Chiến dịch quân sự duy nhất trong lịch sử kháng chiến mà Chủ tịch Hồ Chí Minh trực tiếp ra mặt trận quan sát và chỉ đạo là chiến dịch nào?',
    options: [
      'Chiến dịch Việt Bắc Thu - Đông 1947',
      'Chiến dịch Biên giới Thu - Đông 1950',
      'Chiến dịch Điện Biên Phủ 1954',
      'Chiến dịch Tây Bắc 1952'
    ],
    correctIndex: 1,
    explanation: 'Tại Chiến dịch Biên giới Thu - Đông 1950, Bác Hồ trực tiếp lên đài quan sát trên đỉnh núi Báo Đông (Đông Khê) chỉ đạo trận đánh. Bức ảnh nổi tiếng "Bác Hồ tại chiến dịch Biên giới 1950" của nghệ sĩ Vũ Năng An ghi lại thời khắc lịch sử này.',
  },
  {
    id: 'q_17',
    category: 'LEADERSHIP',
    difficulty: 'EASY',
    question: 'Bác Hồ phong quân hàm Đại tướng đầu tiên của Quân đội nhân dân Việt Nam cho đồng chí nào vào năm 1948?',
    options: [
      'Đại tướng Nguyễn Chí Thanh',
      'Đại tướng Võ Nguyên Giáp',
      'Đại tướng Văn Tiến Dũng',
      'Đại tướng Chu Huy Mân'
    ],
    correctIndex: 1,
    explanation: 'Theo Sắc lệnh số 110/SL ngày 20/01/1948 do Chủ tịch Hồ Chí Minh ký, đồng chí Võ Nguyên Giáp được thụ phong quân hàm Đại tướng đầu tiên của QĐND Việt Nam khi mới 37 tuổi.',
  },
  {
    id: 'q_18',
    category: 'LEADERSHIP',
    difficulty: 'EASY',
    question: 'Câu nói bất hủ: "Miền Nam là máu của máu Việt Nam, là thịt của thịt Việt Nam. Sông có thể cạn, núi có thể mòn, song chân lý đó không bao giờ thay đổi!" được Bác khẳng định vào năm nào?',
    options: [
      'Năm 1946 (Thư gửi đồng bào Nam Bộ trước khi sang Pháp)',
      'Năm 1954 (Sau Hiệp định Genève)',
      'Năm 1960',
      'Năm 1969'
    ],
    correctIndex: 0,
    explanation: 'Trong "Thư gửi đồng bào Nam Bộ" ngày 01/6/1946 trước khi Người lên đường sang Pháp dự hội nghị Fontainebleau, Bác đã khẳng định tình cảm son sắt thủy chung với đồng bào miền Nam.',
  },

  // CHỦ ĐỀ 4: TÁC PHẨM & DI CHÚC LỊCH SỬ
  {
    id: 'q_19',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Tập thơ "Nhật ký trong tù" (Ngục trung nhật ký) được Bác Hồ sáng tác trong hoàn cảnh nào?',
    options: [
      'Trong thời gian bị chính quyền Tưởng Giới Thạch giam giữ tại các nhà tù tỉnh Quảng Tây (Trung Quốc) từ 8/1942 đến 9/1943',
      'Trong nhà tù thực dân Pháp tại Côn Đảo năm 1930',
      'Trong thời gian hoạt động bí mật tại Thái Lan năm 1928',
      'Tại chiến khu Việt Bắc năm 1947'
    ],
    correctIndex: 0,
    explanation: 'Tập thơ chữ Hán gồm 133 bài thơ được Bác viết trong sổ tay khi bị chính quyền Quốc dân đảng giam cầm qua gần 30 nhà lao của 13 huyện thuộc tỉnh Quảng Tây (8/1942 - 9/1943). Tác phẩm được công nhận là Bảo vật quốc gia.',
  },
  {
    id: 'q_20',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Tác phẩm "Đường Kách mệnh" của lãnh tụ Nguyễn Ái Quốc xuất bản lần đầu năm 1927 tại Quảng Châu đã đặt tư cách của một người cách mạng lên hàng đầu gồm bao nhiêu điều?',
    options: [
      '12 điều',
      '23 điều (Tự mình đối với mình, Đối với người, Đối với công việc)',
      '15 điều',
      '10 điều'
    ],
    correctIndex: 1,
    explanation: 'Mở đầu "Đường Kách mệnh", Người nêu rõ 23 điều về "Tư cách một người kách mệnh": tự mình phải cần kiệm, hòa mà không tư, cả quyết sửa lỗi mình; đối với người phải khoan dung, nghiêm trang mà không hiểm; đối với việc phải xem xét hoàn cảnh kỹ càng, hy sinh vì nghĩa vụ.',
  },
  {
    id: 'q_21',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Tác phẩm "Sửa đổi lối làm việc" được Bác Hồ viết vào tháng 10/1947 dưới bút danh nào?',
    options: [
      'Nguyễn Ái Quốc',
      'X.Y.Z',
      'Thần Bút',
      'C.B'
    ],
    correctIndex: 1,
    explanation: 'Bác ký bút danh X.Y.Z, tác phẩm chỉ ra các bệnh chủ quan, hẹp hòi, ba hoa, đồng thời dạy cán bộ phải luôn tự phê bình và phê bình, rèn luyện đạo đức cách mạng.',
  },
  {
    id: 'q_22',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Chủ tịch Hồ Chí Minh bắt đầu viết bản Di chúc lịch sử vào dịp sinh nhật lần thứ bao nhiêu của Người?',
    options: [
      'Dịp sinh nhật lần thứ 70 (1960)',
      'Dịp sinh nhật lần thứ 75 (vào lúc 9 giờ sáng ngày 10/5/1965)',
      'Dịp sinh nhật lần thứ 78 (1968)',
      'Năm 1969'
    ],
    correctIndex: 1,
    explanation: 'Đúng 9 giờ sáng ngày 10/5/1965, tại ngôi nhà sàn trong Phủ Chủ tịch, Bác Hồ bắt đầu đặt bút viết những dòng đầu tiên của bản Di chúc lịch sử ("Tài liệu tuyệt đối bí mật") và hoàn thiện hàng năm vào dịp tháng 5.',
  },
  {
    id: 'q_23',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Trong bản Di chúc thiêng liêng, điều đầu tiên Bác dặn dò nói về vấn đề gì?',
    options: [
      'Về công việc đối với con người',
      'Về Đảng và giữ gìn sự đoàn kết nhất trí trong Đảng',
      'Về kế hoạch xây dựng lại đất nước',
      'Về phong trào cộng sản quốc tế'
    ],
    correctIndex: 1,
    explanation: 'Bác dặn: "TRƯỚC HẾT NÓI VỀ ĐẢNG - Nhờ đoàn kết chặt chẽ, một lòng một dạ phục vụ giai cấp, phục vụ nhân dân... Đoàn kết là một truyền thống cực kỳ quý báu của Đảng và của dân ta. Các đồng chí từ Trung ương đến các chi bộ cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình".',
  },
  {
    id: 'q_24',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Trong Di chúc, Bác Hồ khẳng định nhân tố nào là "những người thừa kế xây dựng chủ nghĩa xã hội vừa hồng vừa chuyên"?',
    options: [
      'Đoàn viên và thanh niên',
      'Đội ngũ trí thức',
      'Giai cấp công nhân',
      'Cán bộ các chi bộ cơ sở'
    ],
    correctIndex: 0,
    explanation: 'Bác viết: "Đoàn viên và thanh niên ta nói chung là tốt, mọi việc đều hăng hái xung phong, không ngại khó khǎn, có chí tiến thủ. Đảng cần phải chǎm lo giáo dục đạo đức cách mạng cho họ, đào tạo họ thành những người thừa kế xây dựng chủ nghĩa xã hội vừa "hồng" vừa "chuyên"".',
  },
  {
    id: 'q_25',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Điều mong muốn cuối cùng của Bác Hồ trong bản Di chúc lịch sử là gì?',
    options: [
      'Toàn Đảng, toàn dân ta đoàn kết phấn đấu, xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ và giàu mạnh, và góp phần xứng đáng vào sự nghiệp cách mạng thế giới.',
      'Giải phóng miền Nam trong thời gian ngắn nhất',
      'Đạt các chỉ tiêu kinh tế xã hội công nghiệp hóa',
      'Xây dựng các viện bảo tàng trên khắp cả nước'
    ],
    correctIndex: 0,
    explanation: 'Bác viết đoạn kết: "Điều mong muốn cuối cùng của tôi là: Toàn Đảng, toàn dân ta đoàn kết phấn đấu, xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ và giàu mạnh, và góp phần xứng đáng vào sự nghiệp cách mạng thế giới".',
  },

  // CHỦ ĐỀ 5: TƯ TƯỞNG & CHUẨN MỰC ĐẠO ĐỨC QUY ĐỊNH 144-QĐ/TW
  {
    id: 'q_26',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Quy định số 144-QĐ/TW do Bộ Chính trị ban hành ngày 09/5/2024 quy định về nội dung gì?',
    options: [
      'Chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới',
      'Kỷ luật tổ chức đảng và đảng viên vi phạm',
      'Quy trình sinh hoạt chi bộ kiểu mẫu',
      'Tiêu chuẩn chức danh cán bộ lãnh đạo diện Trung ương quản lý'
    ],
    correctIndex: 0,
    explanation: 'Quy định số 144-QĐ/TW ngày 09/5/2024 của Bộ Chính trị xác lập hệ thống 5 chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới.',
  },
  {
    id: 'q_27',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Quy định 144-QĐ/TW của Bộ Chính trị gồm bao nhiêu điều quy định về các chuẩn mực đạo đức cách mạng?',
    options: [
      'Gồm 5 điều chuẩn mực cốt lõi (từ Điều 1 đến Điều 5) và Điều 6 về tổ chức thực hiện',
      'Gồm 10 điều',
      'Gồm 3 điều',
      'Gồm 8 điều'
    ],
    correctIndex: 0,
    explanation: 'Quy định 144 gồm 6 điều, trong đó Điều 1 đến Điều 5 quy định 5 chuẩn mực: Yêu nước tôn trọng nhân dân; Bản lĩnh đổi mới; Cần kiệm liêm chính; Đoàn kết kỷ cương; Trách nhiệm nêu gương.',
  },
  {
    id: 'q_28',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Điều 1 của Quy định 144-QĐ/TW quy định về chuẩn mực đạo đức cách mạng nào?',
    options: [
      'Yêu nước, tôn trọng Nhân dân, tuyệt đối trung thành với Đảng, với Tổ quốc',
      'Bản lĩnh, đổi mới, sáng tạo, dám nghĩ, dám làm',
      'Cần, kiệm, liêm, chính, chí công vô tư',
      'Đoàn kết, kỷ cương, tình thương, trách nhiệm'
    ],
    correctIndex: 0,
    explanation: 'Điều 1 Quy định 144 xác định: "Yêu nước, tôn trọng Nhân dân, tuyệt đối trung thành với Đảng, với Tổ quốc". Đặt lợi ích quốc gia - dân tộc lên trên hết, trước hết.',
  },
  {
    id: 'q_29',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Theo Chủ tịch Hồ Chí Minh, 4 đức tính cốt lõi của người cán bộ cách mạng như 4 mùa của trời, 4 phương của đất là gì?',
    options: [
      'Cần, Kiệm, Liêm, Chính',
      'Nhân, Nghĩa, Lễ, Trí',
      'Trung, Tín, Dũng, Liêm',
      'Công, Dung, Ngôn, Hạnh'
    ],
    correctIndex: 0,
    explanation: 'Bác viết: "Trời có bốn mùa: Xuân, Hạ, Thu, Đông. Đất có bốn phương: Đông, Tây, Nam, Bắc. Người có bốn đức: Cần, Kiệm, Liêm, Chính. Thiếu một mùa thì không thành trời. Thiếu một phương thì không thành đất. Thiếu một đức thì không thành người".',
  },
  {
    id: 'q_30',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Điều 3 của Quy định 144-QĐ/TW quy định chuẩn mực đạo đức cách mạng nào?',
    options: [
      'Cần, kiệm, liêm, chính, chí công vô tư',
      'Gương mẫu trong công tác và sinh hoạt',
      'Học tập suốt đời',
      'Bảo vệ nền tảng tư tưởng của Đảng'
    ],
    correctIndex: 0,
    explanation: 'Điều 3 Quy định 144: "Cần, kiệm, liêm, chính, chí công vô tư". Kiên quyết phòng, chống tham nhũng, lãng phí, tiêu cực, không để gia đình, người thân lợi dụng chức vụ để trục lợi.',
  },
  {
    id: 'q_31',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Quy định 144-QĐ/TW nhấn mạnh tinh thần "6 dám" của người cán bộ, đảng viên tại chuẩn mực nào?',
    options: [
      'Điều 2: Bản lĩnh, đổi mới, sáng tạo, dám nghĩ, dám nói, dám làm, dám chịu trách nhiệm, dám đổi mới sáng tạo, dám đương đầu với khó khăn, thử thách và dám hành động vì lợi ích chung',
      'Điều 1: Tuyệt đối trung thành',
      'Điều 4: Đoàn kết kỷ cương',
      'Điều 5: Gương mẫu'
    ],
    correctIndex: 0,
    explanation: 'Điều 2 Quy định 144 nêu cao tinh thần năng động, đổi mới, dám nghĩ, dám nói, dám làm, dám chịu trách nhiệm, dám đổi mới sáng tạo, dám đương đầu với khó khăn thử thách, dám hành động vì lợi ích chung.',
  },
  {
    id: 'q_32',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Bác Hồ dạy: "Cán bộ là cái gốc của mọi công việc", câu nói này được đúc kết trong tác phẩm nào của Người?',
    options: [
      'Sửa đổi lối làm việc (1947)',
      'Đường Kách mệnh (1927)',
      'Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân (1969)',
      'Bản án chế độ thực dân Pháp (1925)'
    ],
    correctIndex: 0,
    explanation: 'Trong tác phẩm "Sửa đổi lối làm việc" (1947), Bác khẳng định: "Cán bộ là cái gốc của mọi công việc. Muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém".',
  },
  {
    id: 'q_33',
    category: 'ORIGIN',
    difficulty: 'EASY',
    question: 'Tên khai sinh và những tên gọi thuở nhỏ của Chủ tịch Hồ Chí Minh là gì?',
    options: [
      'Nguyễn Sinh Cung và Nguyễn Tất Đạt',
      'Nguyễn Sinh Cung (khi đi học đổi là Nguyễn Tất Thành)',
      'Nguyễn Ái Quốc và Văn Ba',
      'Nguyễn Sinh Khiêm và Nguyễn Sinh Sắc'
    ],
    correctIndex: 1,
    explanation: 'Bác sinh ra với tên Nguyễn Sinh Cung. Năm 1901, khi cụ Nguyễn Sinh Sắc đỗ Phó bảng, Người được đặt tên mới là Nguyễn Tất Thành (với ý chí ắt sẽ thành công).',
  },
  {
    id: 'q_34',
    category: 'JOURNEY',
    difficulty: 'MEDIUM',
    question: 'Tờ báo cách mạng đầu tiên bằng tiếng Việt do Nguyễn Ái Quốc sáng lập ngày 21/6/1925 tại Quảng Châu là báo gì?',
    options: [
      'Báo Nhân Dân',
      'Báo Thanh Niên',
      'Báo Người Cùng Khổ (Le Paria)',
      'Báo Cờ Giải Phóng'
    ],
    correctIndex: 1,
    explanation: 'Ngày 21/6/1925, số báo Thanh Niên đầu tiên ra đời, mở đầu cho nền Báo chí Cách mạng Việt Nam (nay là Ngày Báo chí Cách mạng Việt Nam).',
  },
  {
    id: 'q_35',
    category: 'LEADERSHIP',
    difficulty: 'EASY',
    question: 'Phong trào "Ba đảm đang" của phụ nữ và "Ba sẵn sàng" của thanh niên được Bác Hồ nhiệt liệt biểu dương trong giai đoạn nào?',
    options: [
      'Thời kỳ kháng chiến chống Mỹ, cứu nước (1965)',
      'Thời kỳ kháng chiến chống thực dân Pháp (1946-1954)',
      'Thời kỳ Cách mạng Tháng Tám 1945',
      'Thời kỳ khôi phục kinh tế miền Bắc (1954-1960)'
    ],
    correctIndex: 0,
    explanation: 'Trong những năm kháng chiến chống Mỹ cam go, hai phong trào lớn đã thổi bùng khí thế quật khởi của hậu phương miền Bắc chi viện tiền tuyến miền Nam anh dũng.',
  },
  {
    id: 'q_36',
    category: 'WORKS_LEGACY',
    difficulty: 'HARD',
    question: 'Bài viết cuối cùng của Bác Hồ về công tác xây dựng Đảng mang tựa đề "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân" được đăng trên báo Nhân Dân nhân dịp kỷ niệm nào?',
    options: [
      'Dịp kỷ niệm 39 năm Ngày thành lập Đảng (03/2/1969)',
      'Dịp Quốc khánh 02/9/1969',
      'Dịp sinh nhật Bác 19/5/1969',
      'Dịp Tết Kỷ Dậu 1969'
    ],
    correctIndex: 0,
    explanation: 'Bài viết đăng trên Báo Nhân Dân số ra ngày 03/02/1969, chỉ rõ chủ nghĩa cá nhân là thứ vi trùng độc hại đẻ ra trăm thứ bệnh nguy hiểm, cán bộ đảng viên phải kiên quyết đấu tranh quét sạch.',
  },
  {
    id: 'q_37',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Theo tư tưởng Hồ Chí Minh, mục tiêu cao cả nhất của độc lập tự do là gì?',
    options: [
      'Làm cho dân có ăn, làm cho dân có mặc, làm cho dân có chỗ ở, làm cho dân được học hành',
      'Phát triển công nghiệp nặng',
      'Tích lũy ngân sách nhà nước',
      'Mở rộng quan hệ ngoại giao'
    ],
    correctIndex: 0,
    explanation: 'Bác dạy: "Nếu nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì. Nước độc lập phải làm cho dân có ăn, làm cho dân có mặc, làm cho dân có chỗ ở, làm cho dân được học hành".',
  },
  {
    id: 'q_38',
    category: 'JOURNEY',
    difficulty: 'MEDIUM',
    question: 'Tại Đại hội Tours của Đảng Xã hội Pháp tháng 12/1920, khi được hỏi vì sao lại bỏ phiếu tán thành Quốc tế III (Quốc tế Cộng sản), Nguyễn Ái Quốc đã trả lời thế nào?',
    options: [
      'Vì Quốc tế III ủng hộ cuộc đấu tranh giải phóng các dân tộc bị áp bức thuộc địa',
      'Vì tôi muốn nghiên cứu chủ nghĩa xã hội',
      'Vì các đồng chí khuyên tôi bỏ phiếu',
      'Vì nước Pháp cần một tổ chức mới'
    ],
    correctIndex: 0,
    explanation: 'Nguyễn Ái Quốc khẳng định dứt khoát: "Tôi hiểu rõ một điều: Quốc tế III rất chú ý đến vấn đề giải phóng thuộc địa... Tự do cho đồng bào tôi, độc lập cho Tổ quốc tôi, đấy là tất cả những điều tôi muốn, đấy là tất cả những điều tôi hiểu".',
  },
  {
    id: 'q_39',
    category: 'LEADERSHIP',
    difficulty: 'EASY',
    question: 'Bác Hồ đã phát động Tết trồng cây lần đầu tiên vào mùa xuân năm nào?',
    options: [
      'Mùa xuân năm Canh Tý 1960',
      'Mùa xuân năm 1946',
      'Mùa xuân năm 1954',
      'Mùa xuân năm 1965'
    ],
    correctIndex: 0,
    explanation: 'Ngày 28/11/1959, bài viết "Tết trồng cây" của Bác đăng báo Nhân Dân. Người kêu gọi: "Mùa xuân là Tết trồng cây / Làm cho đất nước càng ngày càng xuân". Tết Canh Tý 1960 là năm đầu tiên phong trào được phát động sâu rộng.',
  },
  {
    id: 'q_40',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Điều 5 của Quy định 144-QĐ/TW quy định chuẩn mực đạo đức nào?',
    options: [
      'Gương mẫu, khiêm tốn, tu dưỡng rèn luyện, học tập suốt đời',
      'Tuyệt đối phục tùng mệnh lệnh cấp trên',
      'Kê khai tài sản minh bạch',
      'Tích cực tham gia các phong trào địa phương'
    ],
    correctIndex: 0,
    explanation: 'Điều 5 Quy định 144: "Gương mẫu, khiêm tốn, tu dưỡng rèn luyện, học tập suốt đời". Cán bộ, đảng viên chức vụ càng cao càng phải gương mẫu, nói đi đôi với làm, chống phô trương hình thức.',
  },
  {
    id: 'q_41',
    category: 'ORIGIN',
    difficulty: 'MEDIUM',
    question: 'Trong giai đoạn 1923–1926 tại Chùa Hội Khánh (nay thuộc Phường Thủ Dầu Một, TP. Hồ Chí Minh), Cụ Phó bảng Nguyễn Sinh Sắc đã cùng cụ Tú Cúc (Phan Đình Viện) và Hòa thượng Từ Văn sáng lập tổ chức yêu nước nào?',
    options: [
      'Hội Danh dự (Hội Danh dự yêu nước)',
      'Hội Việt Nam Cách mạng Thanh niên',
      'Hội Ái hữu thợ gốm',
      'Đông Kinh Nghĩa Thục'
    ],
    correctIndex: 0,
    explanation: 'Theo Hồ sơ Di tích Quốc gia Chùa Hội Khánh (Cục Di sản Văn hóa, Bộ VHTT&DL), khoảng năm 1923 Cụ Nguyễn Sinh Sắc đã cùng các nhân sĩ, cao tăng yêu nước lập "Hội Danh dự" để bốc thuốc cứu dân và truyền bá tư tưởng yêu nước chống thực dân Pháp.',
  },
  {
    id: 'q_42',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Chi bộ Cộng sản đầu tiên ở vùng thợ gốm làng Phú Cường (nay thuộc Phường Thủ Dầu Một, TP. Hồ Chí Minh) thành lập cuối năm 1936 có tên là gì?',
    options: [
      'Chi bộ Lò Chén (gồm 5 đảng viên)',
      'Chi bộ Bến Bạch Đằng',
      'Chi bộ Chợ Thủ',
      'Chi bộ Nhà việc Phú Cường'
    ],
    correctIndex: 0,
    explanation: 'Cuối năm 1936, Chi bộ Lò Chén tại làng Phú Cường được thành lập gồm 5 đảng viên (có cả đảng viên nữ và người Việt gốc Hoa), lãnh đạo công nhân lò gốm đấu tranh đòi dân sinh, dân chủ.',
  },
  {
    id: 'q_43',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Sáng ngày 25/8/1945, tại Quảng trường trước Nhà việc Phú Cường (nay là Nhà Truyền Thống Phường Thủ Dầu Một, TP.HCM), ai đã thay mặt Tỉnh ủy và Ban Khởi nghĩa đọc diễn văn tuyên bố giành chính quyền về tay nhân dân?',
    options: [
      'Đồng chí Văn Công Khai',
      'Đồng chí Nguyễn Văn Tiết',
      'Đồng chí Huỳnh Văn Lũy',
      'Đồng chí Trần Văn Ơn'
    ],
    correctIndex: 0,
    explanation: 'Sáng 25/8/1945, hơn 5 vạn quần chúng nhân dân tập trung trước Nhà việc Phú Cường; đồng chí Văn Công Khai đã thay mặt Tỉnh ủy và Ban Khởi nghĩa đọc diễn văn tuyên bố xóa bỏ ách thống trị của phát xít Nhật và tay sai, thiết lập chính quyền cách mạng.',
  },
  {
    id: 'q_44',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Chủ tịch Hồ Chí Minh chính thức ra "Lời kêu gọi Thi đua Ái quốc" vào ngày, tháng, năm nào?',
    options: [
      'Ngày 11/6/1948',
      'Ngày 19/5/1946',
      'Ngày 02/9/1947',
      'Ngày 19/12/1946'
    ],
    correctIndex: 0,
    explanation: 'Ngày 11/6/1948 (kỷ niệm 1.000 ngày kháng chiến ở Nam Bộ), Chủ tịch Hồ Chí Minh ra "Lời kêu gọi Thi đua Ái quốc" đăng trên Báo Cứu Quốc với câu nói nổi tiếng: "Thi đua là yêu nước, yêu nước thì phải thi đua".',
  },
  {
    id: 'q_45',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Chủ tịch Hồ Chí Minh bắt đầu đặt bút viết những dòng đầu tiên của bản Di chúc ("Mấy lời để lại") vào thời điểm nào?',
    options: [
      '9 giờ sáng ngày 10/5/1965',
      'Ngày 19/5/1968',
      'Ngày 02/9/1967',
      'Ngày 10/5/1969'
    ],
    correctIndex: 0,
    explanation: 'Theo Bảo tàng Lịch sử Quốc gia và Hồ Chí Minh Toàn tập, vào lúc 9 giờ sáng ngày 10/5/1965 (nhân dịp chuẩn bị mừng sinh nhật lần thứ 75), Bác Hồ bắt đầu tự tay đánh máy những dòng đầu tiên của bản Di chúc lịch sử.',
  },
  {
    id: 'q_46',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Chỉ thị số 07-CT/TW ngày 13/7/2026 của Bộ Chính trị nhấn mạnh sự chuyển biến trọng tâm nào trong học tập và làm theo Bác?',
    options: [
      'Chuyển mạnh từ "học tập" sang "thực hành thường xuyên, thực chất" tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh',
      'Chỉ tập trung tổ chức các lớp học tập lý luận định kỳ mỗi năm một lần',
      'Chỉ áp dụng đối với cán bộ lãnh đạo cấp tỉnh, thành phố',
      'Tách rời việc học tập tư tưởng Hồ Chí Minh khỏi nhiệm vụ chuyên môn'
    ],
    correctIndex: 0,
    explanation: 'Chỉ thị số 07-CT/TW ngày 13/7/2026 của Bộ Chính trị xác định bước chuyển quan trọng từ "học tập" sang "thực hành thường xuyên, thực chất", bổ sung yếu tố "Phương pháp Hồ Chí Minh" và lấy sự hài lòng của Nhân dân làm thước đo.',
  },
  {
    id: 'q_47',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Theo Kế hoạch 138-KH/TU và Kỷ yếu Hội thảo Khoa học TP. Hồ Chí Minh (12/2026), phương châm phân công nhiệm vụ thực hành theo Bác "6 rõ" gồm những nội dung nào?',
    options: [
      'Rõ người, rõ việc, rõ thời gian, rõ trách nhiệm, rõ sản phẩm, rõ thẩm quyền',
      'Rõ đơn vị, rõ kinh phí, rõ khẩu hiệu, rõ báo cáo, rõ thi đua, rõ khen thưởng',
      'Rõ kế hoạch, rõ văn bản, rõ hội nghị, rõ phát biểu, rõ tổng kết, rõ lưu trữ',
      'Rõ mục tiêu, rõ đối tượng, rõ địa bàn, rõ thời tiết, rõ phương tiện, rõ ngân sách'
    ],
    correctIndex: 0,
    explanation: 'Phương châm "6 rõ" (rõ người, rõ việc, rõ thời gian, rõ trách nhiệm, rõ sản phẩm, rõ thẩm quyền) giúp chấm dứt tình trạng làm việc hình thức, né tránh và đùn đẩy trách nhiệm trong hệ thống chính trị TP. Hồ Chí Minh.',
  },
  {
    id: 'q_48',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Quy tắc văn hóa công vụ "4 xin, 4 luôn" được triển khai rộng rãi tại các cơ quan hành chính TP. Hồ Chí Minh bao gồm những nội dung nào?',
    options: [
      'Xin chào, xin lỗi, xin cảm ơn, xin phép — Luôn mỉm cười, luôn nhẹ nhàng, luôn lắng nghe, luôn giúp đỡ',
      'Xin ý kiến, xin chỉ đạo, xin gia hạn, xin báo cáo — Luôn họp nhanh, luôn ghi chép, luôn lưu trữ, luôn kiểm tra',
      'Xin phép, xin lỗi, xin hẹn, xin tiếp nhận — Luôn đúng giờ, luôn nghiêm khắc, luôn giữ khoảng cách, luôn báo cáo',
      'Xin chào, xin phép, xin hồ sơ, xin ký tên — Luôn trực bàn, luôn gửi thư, luôn gọi điện, luôn nhắc nhở'
    ],
    correctIndex: 0,
    explanation: 'Quy tắc "4 xin" (xin chào, xin lỗi, xin cảm ơn, xin phép) và "4 luôn" (luôn mỉm cười, luôn nhẹ nhàng, luôn lắng nghe, luôn giúp đỡ) là chuẩn mực ứng xử thân thiện, tận tâm phục vụ Nhân dân của cán bộ, công chức.',
  },
  {
    id: 'q_49',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Theo Chỉ thị số 21-CT/TU (22/8/2026) và Kỷ yếu Hội thảo TP. Hồ Chí Minh, triết lý "Thấm sâu" trong xây dựng Không gian Văn hóa Hồ Chí Minh gồm 3 nấc thang nào?',
    options: [
      'Hiểu sâu sắc (Tri) → Chạm cảm xúc (Tình) → Chuyển hóa thành hành động (Hành)',
      'Đọc tài liệu → Viết thu hoạch → Lưu hồ sơ',
      'Xây dựng mô hình → Khai trương → Tổng kết cuối năm',
      'Tuyên truyền trên báo → Treo pa-nô → Tổ chức mít tinh'
    ],
    correctIndex: 0,
    explanation: 'Chỉ thị 21-CT/TU và Sở Văn hóa & Thể thao TP.HCM xác định Không gian Văn hóa Hồ Chí Minh phải đi theo tiến trình "Thấm sâu": Tri (Hiểu sâu sắc) → Tình (Chạm cảm xúc) → Hành (Chuyển hành động cụ thể vì cộng đồng).',
  },
  {
    id: 'q_50',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Tại Tổ đình Chùa Hội Khánh (Phường Thủ Dầu Một, TP. Hồ Chí Minh), lời dạy nào của Chủ tịch Hồ Chí Minh về đạo Phật được trưng bày trang trọng bên di ảnh của Người?',
    options: [
      '"Tôn chỉ mục đích của đạo Phật nhằm xây dựng cuộc đời thuần mỹ, chí thiện, bình đẳng, yên vui và no ấm"',
      '"Không có gì quý hơn độc lập, tự do"',
      '"Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người"',
      '"Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công"'
    ],
    correctIndex: 0,
    explanation: 'Theo tham luận của Sở Dân tộc và Tôn giáo TP. Hồ Chí Minh tại Kỷ yếu Hội thảo 12/2026, Tổ đình Chùa Hội Khánh (Phường Thủ Dầu Một) đặt trang trọng lời dạy của Bác: "Tôn chỉ mục đích của đạo Phật nhằm xây dựng cuộc đời thuần mỹ, chí thiện, bình đẳng, yên vui và no ấm".',
  },
  {
    id: 'q_051',
    category: 'ORIGIN',
    difficulty: 'EASY',
    question: 'Cụ Phó bảng Nguyễn Sinh Sắc (thân sinh Chủ tịch Hồ Chí Minh) từng lưu trú, dạy học, bốc thuốc và lập Hội Danh dự yêu nước tại ngôi cổ tự nào ở Thủ Dầu Một (giai đoạn 1923–1926)?',
    options: [
      'Chùa Hội Khánh',
      'Chùa Vĩnh Nghiêm',
      'Chùa Thiên Mụ',
      'Chùa Giác Lâm',
    ],
    correctIndex: 0,
    explanation: 'Trong giai đoạn 1923–1926, cụ Phó bảng Nguyễn Sinh Sắc trú ngụ tại Chùa Hội Khánh (Thủ Dầu Một), cùng Hòa thượng Từ Văn và cụ Phan Đình Viện (Tú Cúc) thành lập Hội Danh dự yêu nước, truyền bá tinh thần dân tộc.',
  },
  {
    id: 'q_052',
    category: 'ORIGIN',
    difficulty: 'MEDIUM',
    question: 'Cùng với cụ Phó bảng Nguyễn Sinh Sắc, hai nhân sĩ yêu nước nào tại Thủ Dầu Một đã đồng sáng lập "Hội Danh dự yêu nước" tại Chùa Hội Khánh?',
    options: [
      'Hòa thượng Từ Văn và cụ Phan Đình Viện (Tú Cúc)',
      'Cụ Phan Bội Châu và cụ Phan Châu Trinh',
      'Cụ Huỳnh Thúc Kháng và cụ Nguyễn Thượng Hiền',
      'Cụ Nguyễn Đình Chiểu và cụ Trương Định',
    ],
    correctIndex: 0,
    explanation: 'Tại Chùa Hội Khánh (Thủ Dầu Một), cụ Nguyễn Sinh Sắc cùng Hòa thượng Từ Văn (trụ trì chùa) và cụ Phan Đình Viện (Tú Cúc) lập Hội Danh dự yêu nước thông qua bốc thuốc, dạy chữ Hán và đàm đạo thời cuộc.',
  },
  {
    id: 'q_053',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Quy định số 144-QĐ/TW của Bộ Chính trị về "Chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới" được ban hành vào ngày tháng năm nào?',
    options: [
      'Ngày 09/5/2024',
      'Ngày 19/5/2023',
      'Ngày 03/2/2025',
      'Ngày 02/9/2024',
    ],
    correctIndex: 0,
    explanation: 'Ngày 09/5/2024, thay mặt Bộ Chính trị, Quy định số 144-QĐ/TW về chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới được ban hành, gồm 5 Điều cốt lõi.',
  },
  {
    id: 'q_054',
    category: 'IDEOLOGY_144',
    difficulty: 'HARD',
    question: 'Điều 3 trong Quy định 144-QĐ/TW quy định chuẩn mực đạo đức cách mạng nào của cán bộ, đảng viên?',
    options: [
      'Cần, kiệm, liêm, chính, chí công vô tư',
      'Yêu nước, tôn trọng Nhân dân, tuyệt đối trung thành với Đảng, với Tổ quốc',
      'Bản lĩnh, đổi mới, sáng tạo, hội nhập',
      'Đoàn kết, kỷ cương, tình thương, trách nhiệm',
    ],
    correctIndex: 0,
    explanation: 'Quy định 144-QĐ/TW gồm 5 Điều: Điều 1 (Yêu nước, tôn trọng Nhân dân...), Điều 2 (Bản lĩnh, đổi mới, sáng tạo, hội nhập), Điều 3 (Cần, kiệm, liêm, chính, chí công vô tư), Điều 4 (Đoàn kết, kỷ cương, tình thương, trách nhiệm), Điều 5 (Gương mẫu, khiêm tốn, tu dưỡng rèn luyện, học tập suốt đời).',
  },
  {
    id: 'q_055',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Năm điều Bác Hồ dạy thiếu niên, nhi đồng được Chủ tịch Hồ Chí Minh viết gửi nhân dịp kỷ niệm sự kiện nào ngày 15/5/1961?',
    options: [
      'Kỷ niệm 20 năm ngày thành lập Đội Thiếu niên Tiền phong (15/5/1941 – 15/5/1961)',
      'Ngày Khai trường đầu tiên năm 1945',
      'Ngày Quốc tế Thiếu nhi 01/6/1950',
      'Đại hội Cháu ngoan Bác Hồ toàn quốc lần thứ I',
    ],
    correctIndex: 0,
    explanation: 'Nhân dịp kỷ niệm 20 năm thành lập Đội Thiếu niên Tiền phong (15/5/1961), Bác Hồ gửi thư căn dặn 5 điều nổi tiếng: Yêu Tổ quốc, yêu đồng bào; Học tập tốt, lao động tốt; Đoàn kết tốt, kỷ luật tốt; Giữ gìn vệ sinh thật tốt; Khiêm tốn, thật thà, dũng cảm.',
  },
  {
    id: 'q_056',
    category: 'ORIGIN',
    difficulty: 'EASY',
    question: 'Điều thứ 5 trong "5 Điều Bác Hồ dạy thiếu niên, nhi đồng" là gì?',
    options: [
      'Khiêm tốn, thật thà, dũng cảm',
      'Đoàn kết tốt, kỷ luật tốt',
      'Học tập tốt, lao động tốt',
      'Giữ gìn vệ sinh thật tốt',
    ],
    correctIndex: 0,
    explanation: '5 Điều Bác Hồ dạy: (1) Yêu Tổ quốc, yêu đồng bào; (2) Học tập tốt, lao động tốt; (3) Đoàn kết tốt, kỷ luật tốt; (4) Giữ gìn vệ sinh thật tốt; (5) Khiêm tốn, thật thà, dũng cảm.',
  },
  {
    id: 'q_057',
    category: 'JOURNEY',
    difficulty: 'EASY',
    question: 'Ngày 05/6/1911, người thanh niên yêu nước Nguyễn Tất Thành rời Bến Nhà Rồng ra đi tìm đường cứu nước trên con tàu nào và với tên gọi gì?',
    options: [
      'Tàu Đô đốc Latouche-Tréville, lấy tên là Văn Ba',
      'Tàu Amiral Courbet, lấy tên là Nguyễn Ái Quốc',
      'Tàu Đô đốc Latouche-Tréville, lấy tên là Lý Thụy',
      'Tàu Paul Bert, lấy tên là Nguyễn Sinh Cung',
    ],
    correctIndex: 0,
    explanation: 'Ngày 05/6/1911, từ Bến cảng Nhà Rồng (Sài Gòn), Nguyễn Tất Thành lấy tên là Văn Ba xin làm phụ bếp trên tàu buôn Pháp Đô đốc Latouche-Tréville, bắt đầu hành trình 30 năm tìm đường cứu nước.',
  },
  {
    id: 'q_058',
    category: 'JOURNEY',
    difficulty: 'MEDIUM',
    question: 'Tháng 7/1920 tại Paris, Nguyễn Ái Quốc đã đọc tác phẩm nào của V.I. Lênin làm thay đổi bước ngoặt cuộc đời và tìm thấy con đường cứu nước đúng đắn cho dân tộc Việt Nam?',
    options: [
      'Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa',
      'Nhà nước và cách mạng',
      'Làm gì?',
      'Tuyên ngôn của Đảng Cộng sản',
    ],
    correctIndex: 0,
    explanation: 'Tháng 7/1920, đọc "Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa" của V.I. Lênin đăng trên báo L’Humanité, Nguyễn Ái Quốc xúc động đến rơi nước mắt: "Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng chúng ta!".',
  },
  {
    id: 'q_059',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Bài báo nổi tiếng "Dân vận" với phương châm "Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm" được Chủ tịch Hồ Chí Minh viết với bút danh nào và đăng trên báo Sự Thật ngày 15/10/1949?',
    options: [
      'X.Y.Z',
      'Trần Lực',
      'C.B',
      'T.L',
    ],
    correctIndex: 0,
    explanation: 'Bài báo "Dân vận" đăng trên báo Sự Thật số 120 ngày 15/10/1949 dưới bút danh X.Y.Z (Hồ Chí Minh Toàn tập, Tập 6, tr. 232–234).',
  },
  {
    id: 'q_060',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Luận điểm nổi tiếng "Văn hóa soi đường cho quốc dân đi" được Chủ tịch Hồ Chí Minh nêu tại sự kiện lịch sử nào?',
    options: [
      'Hội nghị Văn hóa toàn quốc lần thứ nhất (24/11/1946)',
      'Đại hội Văn nghệ toàn quốc lần thứ II (1957)',
      'Lễ Tuyên ngôn Độc lập (02/9/1945)',
      'Đại hội Đảng toàn quốc lần thứ II (1951)',
    ],
    correctIndex: 0,
    explanation: 'Tại Hội nghị Văn hóa toàn quốc lần thứ nhất ngày 24/11/1946 tại Nhà hát Lớn Hà Nội, Chủ tịch Hồ Chí Minh khẳng định: "Văn hóa phải hướng dẫn quốc dân thực hiện Độc lập, Tự cường và Tự chủ. Văn hóa soi đường cho quốc dân đi".',
  },
  {
    id: 'q_061',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Bức thư gửi Hội nghị cán bộ y tế với lời căn dặn "Lương y phải như từ mẫu" được Chủ tịch Hồ Chí Minh viết vào ngày nào?',
    options: [
      'Ngày 27/02/1955',
      'Ngày 27/02/1950',
      'Ngày 20/11/1958',
      'Ngày 19/5/1955',
    ],
    correctIndex: 0,
    explanation: 'Ngày 27/02/1955, Bác gửi thư cho Hội nghị cán bộ y tế căn dặn phải đoàn kết, thương yêu người bệnh như ruột thịt — "Lương y phải như từ mẫu". Ngày 27/02 hằng năm trở thành Ngày Thầy thuốc Việt Nam.',
  },
  {
    id: 'q_062',
    category: 'JOURNEY',
    difficulty: 'EASY',
    question: 'Bốn câu thơ "Không có việc gì khó / Chỉ sợ lòng không bền / Đào núi và lấp biển / Quyết chí ắt làm nên" được Bác Hồ ứng khẩu tặng lực lượng nào năm 1951?',
    options: [
      'Liên phân đội Thanh niên xung phong 312 tại Nà Cù (Bắc Kạn)',
      'Đại đoàn Quân Tiên Phong (Sư đoàn 308)',
      'Đội Nhi đồng cứu quốc tỉnh Cao Bằng',
      'Sinh viên Trường Đại học Quốc gia Việt Nam',
    ],
    correctIndex: 0,
    explanation: 'Ngày 28/3/1951, khi thăm Liên phân đội Thanh niên xung phong 312 đang làm nhiệm vụ sửa đường tại Nà Cù (Bắc Kạn), Bác đã ứng khẩu tặng bốn câu thơ bất hủ này.',
  },
  {
    id: 'q_063',
    category: 'LEADERSHIP',
    difficulty: 'HARD',
    question: 'Trong tác phẩm "Sửa đổi lối làm việc" (1947), Chủ tịch Hồ Chí Minh ví "Tự phê bình và phê bình" như việc làm nào hằng ngày?',
    options: [
      'Như rửa mặt hằng ngày',
      'Như tập thể dục buổi sáng',
      'Như chăm sóc cây xanh',
      'Như đọc báo mỗi ngày',
    ],
    correctIndex: 0,
    explanation: 'Trong "Sửa đổi lối làm việc" (10/1947, Hồ Chí Minh Toàn tập, Tập 5, tr. 279), Bác viết: "Mỗi cán bộ, mỗi đảng viên, mỗi ngày phải tự kiểm điểm, tự phê bình, tự sửa chữa như mỗi ngày phải rửa mặt".',
  },
  {
    id: 'q_064',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Trong Di chúc của Chủ tịch Hồ Chí Minh (1965–1969), Bác căn dặn về việc giữ gìn sự đoàn kết nhất trí trong Đảng như thế nào?',
    options: [
      'Giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình',
      'Giữ gìn sự đoàn kết như giữ gìn ngọn đuốc sáng',
      'Giữ gìn sự đoàn kết như giữ gìn tài sản chung',
      'Giữ gìn sự đoàn kết theo định kỳ hàng năm',
    ],
    correctIndex: 0,
    explanation: 'Trong Di chúc (Hồ Chí Minh Toàn tập, Tập 15, tr. 622), Bác căn dặn: "Các đồng chí từ Trung ương đến các chi bộ cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình".',
  },
  {
    id: 'q_065',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Theo tư tưởng Hồ Chí Minh trong bài nói về học tập suốt đời, động lực cốt lõi của việc học là gì?',
    options: [
      'Lấy tự học làm cốt, học hỏi là việc phải tiếp tục suốt đời',
      'Chỉ cần học xong ở nhà trường là đủ',
      'Chỉ cán bộ lãnh đạo mới cần học tập thường xuyên',
      'Chỉ học lý thuyết trong sách vở, không cần thực hành',
    ],
    correctIndex: 0,
    explanation: 'Chủ tịch Hồ Chí Minh nhấn mạnh: "Học hỏi là một việc phải tiếp tục suốt đời... Lấy tự học làm cốt", học đi đôi với hành, học để làm việc, làm người và phục vụ Nhân dân.',
  },
  {
    id: 'q_066',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Sắc lệnh số 14-SL ngày 08/9/1945 do Chủ tịch Hồ Chí Minh ký ban hành quy định nội dung trọng đại nào?',
    options: [
      'Mở cuộc Tổng tuyển cử để bầu Quốc dân Đại hội (Quốc hội khóa I)',
      'Thành lập Ban Thanh tra đặc biệt',
      'Bảo tồn cổ tích trên toàn cõi Việt Nam',
      'Trừng trị tội đưa và nhận hối lộ',
    ],
    correctIndex: 0,
    explanation: 'Ngày 08/9/1945, chỉ 6 ngày sau Tuyên ngôn Độc lập, Chủ tịch Hồ Chí Minh ký Sắc lệnh số 14-SL mở cuộc Tổng tuyển cử phổ thông đầu phiếu bầu Quốc hội khóa I.',
  },
  {
    id: 'q_067',
    category: 'LEADERSHIP',
    difficulty: 'EASY',
    question: 'Sắc lệnh số 17-SL ngày 08/9/1945 do Chủ tịch Hồ Chí Minh ký đã thành lập cơ quan nào để diệt "giặc dốt"?',
    options: [
      'Nha Bình dân học vụ',
      'Ủy ban Dự thảo Hiến pháp',
      'Ban Thanh tra đặc biệt',
      'Đông Phương Bác cổ Học viện',
    ],
    correctIndex: 0,
    explanation: 'Sắc lệnh số 17-SL (08/9/1945) thành lập Nha Bình dân học vụ toàn quốc, mở đầu chiến dịch xóa mù chữ giúp hơn 2,5 triệu đồng bào biết đọc, biết viết chỉ trong 1 năm.',
  },
  {
    id: 'q_068',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Sắc lệnh số 65-SL do Chủ tịch Hồ Chí Minh ký ngày 23/11/1945 về bảo tồn cổ tích toàn quốc là cơ sở ra đời Ngày truyền thống nào của nước ta?',
    options: [
      'Ngày Di sản Văn hóa Việt Nam (23/11)',
      'Ngày Sách và Văn hóa đọc Việt Nam (21/4)',
      'Ngày Báo chí Cách mạng Việt Nam (21/6)',
      'Ngày Pháp luật Việt Nam (09/11)',
    ],
    correctIndex: 0,
    explanation: 'Ngày 23/11/1945, Chủ tịch Hồ Chí Minh ký Sắc lệnh số 65-SL bảo tồn di sản, cổ tích trên toàn cõi Việt Nam. Ngày 23/11 hằng năm được chọn là Ngày Di sản Văn hóa Việt Nam.',
  },
  {
    id: 'q_069',
    category: 'LEADERSHIP',
    difficulty: 'HARD',
    question: 'Sắc lệnh số 223-SL ngày 27/11/1946 do Chủ tịch Hồ Chí Minh ký quy định xử lý nghiêm khắc hành vi vi phạm nào?',
    options: [
      'Tội đưa và nhận hối lộ, phù lạm, biển thủ công quỹ',
      'Tội phá hủy đình chùa cổ tích',
      'Tội không tham gia lớp học bình dân buổi tối',
      'Tội trốn nghĩa vụ dân quân tự vệ',
    ],
    correctIndex: 0,
    explanation: 'Sắc lệnh số 223-SL (27/11/1946) quy định mức phạt rất nghiêm khắc (đến 20 năm tù, tịch thu tài sản) đối với hành vi hối lộ, biển thủ của công — thể hiện lập trường kiên quyết chống tham nhũng.',
  },
  {
    id: 'q_070',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Hiến pháp đầu tiên của nước Việt Nam Dân chủ Cộng hòa do Chủ tịch Hồ Chí Minh làm Trưởng ban soạn thảo được Quốc hội thông qua vào ngày nào?',
    options: [
      'Ngày 09/11/1946',
      'Ngày 02/09/1945',
      'Ngày 06/01/1946',
      'Ngày 19/12/1946',
    ],
    correctIndex: 0,
    explanation: 'Ngày 09/11/1946, Quốc hội khóa I thông qua Hiến pháp năm 1946 (7 Chương, 70 Điều) — bản Hiến pháp dân chủ đầu tiên ở Đông Nam Á. Ngày 09/11 hằng năm trở thành Ngày Pháp luật Việt Nam.',
  },
  {
    id: 'q_071',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Sắc lệnh số 64-SL ngày 23/11/1945 do Chủ tịch Hồ Chí Minh ký thành lập tổ chức nào để giám sát mọi cơ quan hành chính?',
    options: [
      'Ban Thanh tra đặc biệt',
      'Hội đồng nhân dân các cấp',
      'Ủy ban Kháng chiến hành chính',
      'Nha Thông tin tuyên truyền',
    ],
    correctIndex: 0,
    explanation: 'Ngày 23/11/1945, Bác ký Sắc lệnh số 64-SL thành lập Ban Thanh tra đặc biệt có quyền nhận đơn khiếu nại của dân và kiểm tra mọi cấp hành chính — khai sinh ngành Thanh tra Việt Nam.',
  },
  {
    id: 'q_072',
    category: 'ORIGIN',
    difficulty: 'EASY',
    question: 'Trong suốt cuộc đời hoạt động cách mạng, Chủ tịch Hồ Chí Minh đã sử dụng khoảng bao nhiêu tên gọi, bí danh và bút danh khác nhau?',
    options: [
      'Khoảng 175 tên gọi, bí danh và bút danh',
      'Khoảng 15 tên gọi và bút danh',
      'Khoảng 40 tên gọi và bút danh',
      'Chỉ sử dụng đúng 3 tên gọi',
    ],
    correctIndex: 0,
    explanation: 'Theo thống kê của Bảo tàng Hồ Chí Minh và Báo Điện tử Đảng Cộng sản Việt Nam, Chủ tịch Hồ Chí Minh đã sử dụng khoảng 175 tên gọi, bí danh và bút danh qua các thời kỳ.',
  },
  {
    id: 'q_073',
    category: 'JOURNEY',
    difficulty: 'EASY',
    question: 'Khi hoạt động trong cộng đồng kiều bào Việt Nam tại Thái Lan (1928–1929), đồng bào thường gọi Bác Hồ bằng tên gọi thân mật nào?',
    options: [
      'Thầu Chín (Ông già Chín)',
      'Ông Ké',
      'Lý Thụy',
      'Tống Văn Sơ',
    ],
    correctIndex: 0,
    explanation: 'Tại Thái Lan (1928–1929), Nguyễn Ái Quốc sống giản dị cùng kiều bào ở Udon Thani, Nakhon Phanom và được bà con kính trọng gọi là “Thầu Chín” (Ông già Chín).',
  },
  {
    id: 'q_074',
    category: 'JOURNEY',
    difficulty: 'MEDIUM',
    question: 'Trong vụ án Hồng Kông (1931–1933), lãnh tụ Nguyễn Ái Quốc mang bí danh nào và được vị luật sư người Anh nào dũng cảm bào chữa thoát lệnh dẫn độ?',
    options: [
      'Bí danh Tống Văn Sơ — Luật sư Francis Henry Loseby',
      'Bí danh Lý Thụy — Luật sư Paul Vaillant-Couturier',
      'Bí danh Hồ Quang — Luật sư Nguyễn Hữu Thọ',
      'Bí danh Văn Ba — Luật sư Phan Văn Trường',
    ],
    correctIndex: 0,
    explanation: 'Trong vụ án Hồng Kông (1931–1933), Nguyễn Ái Quốc mang bí danh Tống Văn Sơ và được Luật sư Francis Henry Loseby tận tình bào chữa thoát khỏi sự truy nã của thực dân Pháp.',
  },
  {
    id: 'q_075',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Tờ báo nào do lãnh tụ Nguyễn Ái Quốc sáng lập ngày 21/6/1925 tại Quảng Châu, trở thành mốc khai sinh Ngày Báo chí Cách mạng Việt Nam?',
    options: [
      'Báo Thanh Niên',
      'Báo Le Paria (Người cùng khổ)',
      'Báo Việt Nam Độc Lập',
      'Báo Nhân Dân',
    ],
    correctIndex: 0,
    explanation: 'Ngày 21/6/1925, số đầu tiên của Báo Thanh Niên do Nguyễn Ái Quốc sáng lập ra mắt tại Quảng Châu — ngày 21/6 hằng năm trở thành Ngày Báo chí Cách mạng Việt Nam.',
  },
  {
    id: 'q_076',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Tác phẩm “Đời sống mới” (tháng 3/1947) được Chủ tịch Hồ Chí Minh viết dưới bút danh nào?',
    options: [
      'Tân Sinh',
      'C.B.',
      'Trần Lực',
      'Chiến Sĩ',
    ],
    correctIndex: 0,
    explanation: 'Tháng 3/1947, Chủ tịch Hồ Chí Minh viết tác phẩm “Đời sống mới” dưới bút danh Tân Sinh, hướng dẫn thực hành nếp sống cần, kiệm, liêm, chính trong toàn dân.',
  },
  {
    id: 'q_077',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Bút danh “C.B.” được Chủ tịch Hồ Chí Minh dùng trên báo Nhân Dân (1951–1957) gắn liền với thể loại bài viết nào?',
    options: [
      'Hơn 70 bài bình luận ngắn giáo dục đạo đức, phê bình thói xấu và nêu gương Người tốt – Việc tốt',
      'Các sắc lệnh của Chính phủ',
      'Các bản hiệp định ngoại giao bằng tiếng Pháp',
      'Các bài thơ chữ Hán trong Nhật ký trong tù',
    ],
    correctIndex: 0,
    explanation: 'Dưới bút danh C.B. (Của Bác), Chủ tịch Hồ Chí Minh viết hơn 70 bài báo ngắn gọn, sắc sảo trên báo Nhân Dân để biểu dương người tốt việc tốt và phê bình tệ quan liêu, lãng phí.',
  },
  {
    id: 'q_078',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Tác phẩm “Đạo đức cách mạng” (12/1958) đăng trên Tạp chí Học tập được Chủ tịch Hồ Chí Minh ký bút danh nào?',
    options: [
      'Trần Lực',
      'Tân Sinh',
      'Văn Ba',
      'Thầu Chín',
    ],
    correctIndex: 0,
    explanation: 'Tháng 12/1958, Chủ tịch Hồ Chí Minh viết tác phẩm kinh điển “Đạo đức cách mạng” ký bút danh Trần Lực đăng trên Tạp chí Học tập số 12 (Hồ Chí Minh Toàn tập, Tập 11).',
  },
  {
    id: 'q_079',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Cuốn sách “Những mẩu chuyện về đời hoạt động của Hồ Chủ tịch” (1948) được xuất bản dưới bút danh nào của Bác?',
    options: [
      'Trần Dân Tiên',
      'X.Y.Z.',
      'Đ.X.',
      'Hồ Quang',
    ],
    correctIndex: 0,
    explanation: 'Năm 1948, tác phẩm “Những mẩu chuyện về đời hoạt động của Hồ Chủ tịch” ra mắt dưới bút danh Trần Dân Tiên, kể lại hành trình tìm đường cứu nước bằng giọng văn giản dị, chân thực.',
  },
  {
    id: 'q_080',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Trước khi lên đường sang Pháp đàm phán ngày 31/5/1946, Chủ tịch Hồ Chí Minh đã căn dặn Quyền Chủ tịch nước Huỳnh Thúc Kháng sáu chữ vàng nào?',
    options: [
      'Dĩ bất biến, ứng vạn biến',
      'Cần, kiệm, liêm, chính',
      'Đoàn kết, đoàn kết, đại đoàn kết',
      'Không có gì quý hơn độc lập, tự do',
    ],
    correctIndex: 0,
    explanation: 'Ngày 31/5/1946, Bác căn dặn cụ Huỳnh Thúc Kháng: “Mong cụ dĩ bất biến, ứng vạn biến” — kiên định mục tiêu độc lập dân tộc, linh hoạt trong sách lược ứng phó.',
  },
  {
    id: 'q_081',
    category: 'ORIGIN',
    difficulty: 'EASY',
    question: 'Kỹ sư Phạm Quang Lễ (người con Nam Bộ từ bỏ mức lương cao tại Pháp theo Bác về nước năm 1946) được Chủ tịch Hồ Chí Minh đặt cho tên gọi mới là gì?',
    options: [
      'Trần Đại Nghĩa',
      'Tôn Thất Tùng',
      'Tạ Quang Bửu',
      'Nguyễn Hữu Thọ',
    ],
    correctIndex: 0,
    explanation: 'Năm 1946, kỹ sư Phạm Quang Lễ theo Bác về nước phục vụ kháng chiến, được Bác đặt tên là Trần Đại Nghĩa và giao trọng trách Cục trưởng Cục Quân giới.',
  },
  {
    id: 'q_082',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Ai là người được Chủ tịch Hồ Chí Minh trực tiếp giao nhiệm vụ thành lập Đội Việt Nam Tuyên truyền Giải phóng quân ngày 22/12/1944?',
    options: [
      'Đại tướng Võ Nguyên Giáp',
      'Thủ tướng Phạm Văn Đồng',
      'Tổng Bí thư Trường Chinh',
      'Chủ tịch Tôn Đức Thắng',
    ],
    correctIndex: 0,
    explanation: 'Thực hiện Chỉ thị của Chủ tịch Hồ Chí Minh, ngày 22/12/1944 tại khu rừng Trần Hưng Đạo (Cao Bằng), đồng chí Võ Nguyên Giáp tuyên bố thành lập Đội Việt Nam Tuyên truyền Giải phóng quân.',
  },
  {
    id: 'q_083',
    category: 'ORIGIN',
    difficulty: 'EASY',
    question: 'Thân mẫu của Chủ tịch Hồ Chí Minh là ai?',
    options: [
      'Bà Hoàng Thị Loan (1868–1901)',
      'Bà Nguyễn Thị Thanh',
      'Bà Nguyễn Thị Minh Khai',
      'Bà Bùi Thị Xuân',
    ],
    correctIndex: 0,
    explanation: 'Bà Hoàng Thị Loan (1868–1901) là thân mẫu của Chủ tịch Hồ Chí Minh — người mẹ tần tảo, nhân hậu đã nuôi dưỡng tâm hồn yêu nước, thương dân của Bác từ thuở ấu thơ.',
  },
  {
    id: 'q_084',
    category: 'JOURNEY',
    difficulty: 'EASY',
    question: 'Hiện nay trên thế giới có khoảng bao nhiêu quốc gia dựng tượng đài, quảng trường hoặc công viên mang tên Chủ tịch Hồ Chí Minh?',
    options: [
      'Hơn 20 quốc gia trên 4 châu lục',
      'Chỉ có 3 quốc gia tại châu Á',
      'Chỉ có 5 quốc gia tại châu Âu',
      'Chưa có quốc gia nào ngoài Việt Nam',
    ],
    correctIndex: 0,
    explanation: 'Theo thống kê của Báo Điện tử Chính phủ và Bộ Ngoại giao, hơn 20 quốc gia trên 4 châu lục (Nga, Pháp, Hungary, Cuba, Mexico, Argentina, Venezuela, Ấn Độ, Philippines, Madagascar...) có tượng đài hoặc quảng trường mang tên Bác.',
  },
  {
    id: 'q_085',
    category: 'JOURNEY',
    difficulty: 'MEDIUM',
    question: 'Tại thủ đô Mexico City (Mexico), bức tượng Chủ tịch Hồ Chí Minh trong Công viên Tự do cho các dân tộc khắc dòng chữ nổi tiếng nào bằng tiếng Tây Ban Nha?',
    options: [
      'Không có gì quý hơn độc lập, tự do',
      'Văn hóa soi đường cho quốc dân đi',
      'Dĩ bất biến, ứng vạn biến',
      'Cần, kiệm, liêm, chính',
    ],
    correctIndex: 0,
    explanation: 'Tượng Bác Hồ ngồi bên bàn ghế mây giản dị tại Mexico City khắc trang trọng chân lý “Không có gì quý hơn độc lập, tự do” bằng tiếng Tây Ban Nha.',
  },
  {
    id: 'q_086',
    category: 'JOURNEY',
    difficulty: 'MEDIUM',
    question: 'Thành phố nào tại Ấn Độ có đại lộ mang tên Ho Chi Minh Sarani giao cắt với đường Nehru và đặt trang trọng tượng đài Chủ tịch Hồ Chí Minh?',
    options: [
      'Thành phố Kolkata (bang Tây Bengal)',
      'Thành phố Mumbai',
      'Thành phố Bangalore',
      'Thành phố Chennai',
    ],
    correctIndex: 0,
    explanation: 'Tại Kolkata (Ấn Độ), tượng đài Chủ tịch Hồ Chí Minh đặt trang trọng tại giao điểm đường Ho Chi Minh Sarani và đường Nehru — biểu tượng tình hữu nghị Việt Nam – Ấn Độ.',
  },
  {
    id: 'q_087',
    category: 'JOURNEY',
    difficulty: 'MEDIUM',
    question: 'Bảo tàng Lịch sử thành phố nào ở ngoại ô Paris (Pháp) lưu giữ trang trọng “Không gian Hồ Chí Minh” cùng tượng bán thân và nhiều kỷ vật quý của Người?',
    options: [
      'Thành phố Montreuil',
      'Thành phố Marseille',
      'Thành phố Lyon',
      'Thành phố Nice',
    ],
    correctIndex: 0,
    explanation: 'Bảo tàng Lịch sử sống tại thành phố Montreuil (ngoại ô Paris, Pháp) lưu giữ trang trọng Không gian Hồ Chí Minh cùng nhiều kỷ vật từ thời Nguyễn Ái Quốc hoạt động tại Pháp.',
  },
  {
    id: 'q_088',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Bộ sách “Hồ Chí Minh Toàn tập” xuất bản lần thứ ba (NXB Chính trị quốc gia Sự thật, 2011) gồm tất cả bao nhiêu tập?',
    options: [
      '15 tập (hơn 3.300 tác phẩm, văn kiện giai đoạn 1912–1969)',
      '5 tập',
      '10 tập',
      '25 tập',
    ],
    correctIndex: 0,
    explanation: 'Bộ Hồ Chí Minh Toàn tập xuất bản lần thứ ba (2011) gồm trọn bộ 15 tập, tập hợp hơn 3.300 tác phẩm, bài nói, bài viết, thư từ, sắc lệnh của Người từ 1912 đến 1969.',
  },
  {
    id: 'q_089',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Hai câu thơ “Cảnh khuya như vẽ, người chưa ngủ / Chưa ngủ vì lo nỗi nước nhà” trích trong bài thơ nào của Chủ tịch Hồ Chí Minh?',
    options: [
      'Cảnh khuya (1947)',
      'Tức cảnh Pác Bó (1941)',
      'Rằm tháng Giêng (1948)',
      'Ngắm trăng (1942)',
    ],
    correctIndex: 0,
    explanation: 'Bài thơ “Cảnh khuya” được Bác Hồ sáng tác năm 1947 tại chiến khu Việt Bắc, thể hiện sự hòa quyện tuyệt đẹp giữa tình yêu thiên nhiên và tấm lòng lo cho vận mệnh đất nước.',
  },
  {
    id: 'q_090',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Bài thơ Chúc Tết cuối cùng của Chủ tịch Hồ Chí Minh (Xuân Kỷ Dậu 1969) kết thúc bằng hai câu thơ xúc động nào?',
    options: [
      'Tiến lên! Chiến sĩ, đồng bào / Bắc Nam sum họp, xuân nào vui hơn!',
      'Cháo bẹ, rau măng vẫn sẵn sàng / Cuộc đời cách mạng thật là sang!',
      'Đào núi và lấp biển / Quyết chí ắt làm nên!',
      'Thân thể ở trong lao / Tinh thần ở ngoài lao!',
    ],
    correctIndex: 0,
    explanation: 'Thơ Chúc Tết Xuân Kỷ Dậu (01/01/1969) là bài thơ chúc Tết cuối cùng của Bác Hồ (Hồ Chí Minh Toàn tập, Tập 15, tr. 532), thể hiện khát vọng cháy bỏng Bắc Nam sum họp một nhà.',
  },
  {
    id: 'q_091',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Trong Thư gửi các họa sĩ nhân dịp triển lãm hội họa năm 1951, Chủ tịch Hồ Chí Minh khẳng định vai trò của văn hóa nghệ thuật như thế nào?',
    options: [
      'Văn hóa nghệ thuật cũng là một mặt trận. Anh chị em là chiến sĩ trên mặt trận ấy',
      'Văn hóa nghệ thuật chỉ phục vụ giải trí đơn thuần',
      'Văn hóa nghệ thuật tách rời đời sống nhân dân',
      'Văn hóa nghệ thuật chỉ dành riêng cho giới nghiên cứu',
    ],
    correctIndex: 0,
    explanation: 'Ngày 10/12/1951, trong Thư gửi các họa sĩ, Chủ tịch Hồ Chí Minh viết: “Văn hóa nghệ thuật cũng là một mặt trận. Anh chị em là chiến sĩ trên mặt trận ấy”.',
  },
  {
    id: 'q_092',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Câu nói “Mỗi người tốt, mỗi việc tốt là một bông hoa đẹp. Cả dân tộc ta là một rừng hoa đẹp” được Chủ tịch Hồ Chí Minh nêu về phong trào nào năm 1968?',
    options: [
      'Phong trào “Người tốt, việc tốt”',
      'Phong trào “Tết trồng cây”',
      'Phong trào “Bình dân học vụ”',
      'Phong trào “Hũ gạo cứu đói”',
    ],
    correctIndex: 0,
    explanation: 'Năm 1968 (Hồ Chí Minh Toàn tập, Tập 14, tr. 533), Bác nhấn mạnh giá trị lan tỏa của phong trào “Người tốt, việc tốt” — lấy cái đẹp dẹp cái xấu trong cộng đồng.',
  },
  {
    id: 'q_093',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Trong bài viết ngày 03/02/1969 nhân kỷ niệm 39 năm thành lập Đảng, Chủ tịch Hồ Chí Minh căn dặn phải kiên quyết quét sạch điều gì để nâng cao đạo đức cách mạng?',
    options: [
      'Quét sạch chủ nghĩa cá nhân',
      'Quét sạch sự sáng tạo cá nhân',
      'Quét sạch ý kiến đóng góp của quần chúng',
      'Quét sạch phong tục truyền thống',
    ],
    correctIndex: 0,
    explanation: 'Ngày 03/02/1969, Bác viết bài báo mang tính di huấn “Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân” (Hồ Chí Minh Toàn tập, Tập 15).',
  },
  {
    id: 'q_094',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Tờ báo nào do Chủ tịch Hồ Chí Minh sáng lập và tự khắc đá in litô tại Pác Bó (Cao Bằng) ngày 01/8/1941 để cổ động phong trào Việt Minh?',
    options: [
      'Báo Việt Nam Độc Lập (Việt Lập)',
      'Báo Le Paria',
      'Báo Sự Thật',
      'Báo Nhân Dân',
    ],
    correctIndex: 0,
    explanation: 'Ngày 01/8/1941, tại Pác Bó (Cao Bằng), Chủ tịch Hồ Chí Minh sáng lập tờ báo Việt Nam Độc Lập (Việt Lập), tự viết bài, vẽ tranh và in đá tuyên truyền cách mạng.',
  },
  {
    id: 'q_095',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Theo tư tưởng báo chí và tuyên truyền của Chủ tịch Hồ Chí Minh, trước khi viết một bài báo hoặc văn bản cần trả lời rõ 4 câu hỏi nào?',
    options: [
      'Viết cho ai? Viết để làm gì? Viết cái gì? Viết như thế nào?',
      'Viết dài bao nhiêu? In màu gì? Bán giá nào? Đăng ở đâu?',
      'Ai duyệt? Khi nào in? Mấy trang? Mấy ảnh?',
      'Chỉ cần viết thật dài và dùng nhiều từ ngữ bác học',
    ],
    correctIndex: 0,
    explanation: 'Chủ tịch Hồ Chí Minh luôn căn dặn người làm báo, làm công tác tuyên giáo xác định rõ: Viết cho ai? Viết để làm gì? Viết cái gì? Viết như thế nào cho thiết thực, dễ hiểu.',
  },
  {
    id: 'q_096',
    category: 'IDEOLOGY_144',
    difficulty: 'HARD',
    question: 'Theo Quy định 144-QĐ/TW của Bộ Chính trị, Điều 5 quy định chuẩn mực đạo đức cách mạng nào của cán bộ, đảng viên?',
    options: [
      'Gương mẫu, khiêm tốn, tu dưỡng rèn luyện, học tập suốt đời',
      'Yêu nước, tôn trọng Nhân dân',
      'Bản lĩnh, đổi mới, sáng tạo, hội nhập',
      'Đoàn kết, kỷ cương, tình thương, trách nhiệm',
    ],
    correctIndex: 0,
    explanation: 'Điều 5 Quy định 144-QĐ/TW (09/5/2024) quy định chuẩn mực: “Gương mẫu, khiêm tốn, tu dưỡng rèn luyện, học tập suốt đời”.',
  },
  {
    id: 'q_097',
    category: 'ORIGIN',
    difficulty: 'MEDIUM',
    question: 'Nhạc sĩ nào là tác giả bài hát “Tiến quân ca” (được Chủ tịch Hồ Chí Minh duyệt chọn làm Quốc ca năm 1945) và ca khúc “Ca ngợi Hồ Chủ tịch”?',
    options: [
      'Nhạc sĩ Văn Cao',
      'Nhạc sĩ Phạm Tuyên',
      'Nhạc sĩ Hoàng Việt',
      'Nhạc sĩ Đỗ Nhuận',
    ],
    correctIndex: 0,
    explanation: 'Nhạc sĩ Văn Cao (1923–1995) là tác giả Quốc ca “Tiến quân ca” và nhạc phẩm kinh điển “Ca ngợi Hồ Chủ tịch” (1949).',
  },
  {
    id: 'q_098',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Đồng chí nào là Chủ tịch nước thứ hai của Việt Nam, người con ưu tú của Nam Bộ, được Bác Hồ trao tặng Huân chương Sao Vàng đầu tiên năm 1958?',
    options: [
      'Chủ tịch Tôn Đức Thắng',
      'Thủ tướng Phạm Văn Đồng',
      'Tổng Bí thư Lê Duẩn',
      'Luật sư Nguyễn Hữu Thọ',
    ],
    correctIndex: 0,
    explanation: 'Chủ tịch Tôn Đức Thắng (1888–1980) là người bạn chiến đấu thân thiết của Bác Hồ, tấm gương đạo đức cách mạng sáng ngời về tinh thần đại đoàn kết toàn dân tộc.',
  },
  {
    id: 'q_099',
    category: 'JOURNEY',
    difficulty: 'EASY',
    question: 'Vị nguyên thủ nước ngoài nào nổi tiếng với câu nói “Vì Việt Nam, Cuba sẵn sàng hiến dâng cả máu của mình!” và dựng tượng đài Bác Hồ tại Công viên Hòa Bình La Havana?',
    options: [
      'Lãnh tụ Fidel Castro (Cuba)',
      'Thủ tướng Jawaharlal Nehru (Ấn Độ)',
      'Tổng thống Sukarno (Indonesia)',
      'Tổng thống Ho Chi Minh',
    ],
    correctIndex: 0,
    explanation: 'Lãnh tụ Fidel Castro (Cuba) là người bạn lớn thủy chung của Chủ tịch Hồ Chí Minh và nhân dân Việt Nam; tượng đài Bác Hồ đặt trang trọng tại Công viên Hòa Bình La Havana.',
  },
  {
    id: 'q_100',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Theo tư tưởng Chủ tịch Hồ Chí Minh trong Thư gửi Ủy ban nhân dân các cấp (17/10/1945), phương châm ứng xử cao nhất của người cán bộ đối với Nhân dân là gì?',
    options: [
      'Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh',
      'Chỉ giải quyết công việc khi có văn bản nhắc nhở từ cấp trên',
      'Đặt lợi ích cá nhân lên trên lợi ích tập thể',
      'Làm việc cầm chừng, né tránh việc khó',
    ],
    correctIndex: 0,
    explanation: 'Trong Thư gửi UBND các kỳ, tỉnh, huyện và làng ngày 17/10/1945 (Hồ Chí Minh Toàn tập, Tập 4, tr. 65), Bác căn dặn: “Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh”.',
  },
  // =========================================================================
  // BỔ SUNG 35 CÂU HỎI TÌNH HUỐNG THỰC TẾ, CHỈ THỊ 07 (6 RÕ) & DI SẢN THỦ DẦU MỘT
  // =========================================================================
  {
    id: 'q_101',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Phương châm “6 Rõ” được nhấn mạnh trong triển khai Chỉ thị 07-CT/TW bao gồm những yếu tố nào?',
    options: [
      'Rõ người, rõ việc, rõ thời gian, rõ trách nhiệm, rõ thẩm quyền, rõ kết quả',
      'Rõ khẩu hiệu, rõ phòng họp, rõ băng rôn, rõ tài liệu, rõ khách mời, rõ kinh phí',
      'Rõ cấp trên, rõ cấp dưới, rõ báo cáo, rõ văn bản, rõ sổ sách, rõ lưu trữ',
      'Rõ kế hoạch, rõ dự toán, rõ hội nghị, rõ phát biểu, rõ tổng kết, rõ khen thưởng',
    ],
    correctIndex: 0,
    explanation: 'Phương châm “6 Rõ” (Rõ người, rõ việc, rõ thời gian, rõ trách nhiệm, rõ thẩm quyền, rõ kết quả) cụ thể hóa phong cách làm việc khoa học, nói đi đôi với làm của Chủ tịch Hồ Chí Minh.',
  },
  {
    id: 'q_102',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Điểm mới nổi bật của Chỉ thị 07-CT/TW (13/7/2026) so với các giai đoạn trước là gì?',
    options: [
      'Chuyển mạnh từ “học tập” sang “thực hành thường xuyên, thực chất” và bổ sung yếu tố Phương pháp Hồ Chí Minh',
      'Chỉ tập trung tổ chức các lớp học tập trung tại hội trường lớn',
      'Giảm vai trò nêu gương của người đứng đầu cấp ủy, chính quyền',
      'Không cần đánh giá mức độ hài lòng của người dân tại cơ sở',
    ],
    correctIndex: 0,
    explanation: 'Chỉ thị 07-CT/TW nhấn mạnh chuyển từ học tập sang thực hành thường xuyên, thực chất, bổ sung Phương pháp Hồ Chí Minh và lấy sự hài lòng của Nhân dân làm thước đo.',
  },
  {
    id: 'q_103',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Tình huống công vụ: Khi người cao tuổi đến Bộ phận Một cửa Phường Thủ Dầu Một nhưng chưa biết nộp hồ sơ trực tuyến trên VNeID, cán bộ cần ứng xử như thế nào theo Quy định 144-QĐ/TW?',
    options: [
      'Ân cần đón tiếp, trực tiếp hướng dẫn cầm tay chỉ việc từng bước hoặc hỗ trợ thực hiện ngay cho bác',
      'Yêu cầu bác tự về nhờ người nhà làm xong rồi mới quay lại',
      'Chỉ phát tờ rơi hướng dẫn và không giải thích thêm',
      'Từ chối tiếp nhận vì không có tài khoản điện tử sẵn',
    ],
    correctIndex: 0,
    explanation: 'Theo Quy định 144-QĐ/TW và lời dạy của Bác: “Chính phủ ta chỉ có một mục đích là ra sức phụng sự lợi ích của nhân dân” (Hồ Chí Minh Toàn tập, t.9, tr.518).',
  },
  {
    id: 'q_104',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Triết lý “Thấm sâu: Tri → Tình → Hành” trong xây dựng Không gian Văn hóa Hồ Chí Minh theo Chỉ thị 21-CT/TU có nghĩa là gì?',
    options: [
      'Hiểu đúng tư tưởng Bác (Tri) → Nuôi dưỡng tình cảm kính yêu sâu sắc (Tình) → Chuyển hóa thành hành động cụ thể hằng ngày (Hành)',
      'Chỉ trưng bày hình ảnh thật đẹp tại trụ sở cơ quan',
      'Chỉ tổ chức hội thi vào dịp 19/5 hằng năm',
      'Tập trung viết báo cáo thành tích cuối năm',
    ],
    correctIndex: 0,
    explanation: 'Tri → Tình → Hành bảo đảm Không gian Văn hóa Hồ Chí Minh không dừng ở trưng bày hình thức mà trở thành nếp sống tự giác, thiết thực trong cộng đồng.',
  },
  {
    id: 'q_105',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Tình huống khu phố: Hai hộ dân xảy ra tranh chấp nhỏ về ranh giới thoát nước trong hẻm. Cán bộ Tổ Hòa giải vận dụng phong cách Dân vận Hồ Chí Minh như thế nào là đúng nhất?',
    options: [
      'Gần dân, lắng nghe thấu đáo cả hai bên, phân tích có lý có tình để hòa giải êm đẹp ngay tại cơ sở',
      'Đợi hai bên gửi đơn khiếu kiện lên cấp trên mới giải quyết',
      'Đứng về phía hộ quen biết để xử lý nhanh',
      'Áp đặt mệnh lệnh hành chính mà không lắng nghe ý kiến người dân',
    ],
    correctIndex: 0,
    explanation: 'Bác Hồ dạy: “Dân vận khéo thì việc gì cũng thành công” (Hồ Chí Minh Toàn tập, t.6, tr.234) — cán bộ phải óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm.',
  },
  {
    id: 'q_106',
    category: 'ORIGIN',
    difficulty: 'EASY',
    question: 'Tại vùng đất Thủ Dầu Một, Cụ Phó bảng Nguyễn Sinh Sắc (thân sinh Chủ tịch Hồ Chí Minh) từng lưu trú, dạy học và bốc thuốc chữa bệnh cho dân nghèo tại ngôi chùa cổ nào trong giai đoạn 1923–1926?',
    options: [
      'Tổ đình Chùa Hội Khánh (số 35 đường Bác sĩ Yersin, Phường Thủ Dầu Một)',
      'Chùa Tây Tạng',
      'Miếu Bà Thiên Hậu Chánh Nghĩa',
      'Đình Thần Tân An',
    ],
    correctIndex: 0,
    explanation: 'Giai đoạn 1923–1926, Cụ Phó bảng Nguyễn Sinh Sắc lưu trú tại Chùa Hội Khánh (Di tích Lịch sử – Văn hóa cấp Quốc gia), cùng Hòa thượng Thích Từ Văn sáng lập Hội Danh dự yêu nước.',
  },
  {
    id: 'q_107',
    category: 'ORIGIN',
    difficulty: 'MEDIUM',
    question: 'Tại Tổ đình Chùa Hội Khánh (1923–1926), Cụ Phó bảng Nguyễn Sinh Sắc đã cùng vị Hòa thượng nào sáng lập “Hội Danh dự yêu nước”?',
    options: [
      'Hòa thượng Thích Từ Văn',
      'Hòa thượng Thích Minh Chánh',
      'Thiền sư Thích Minh Nguyệt',
      'Hòa thượng Thích Trí Tịnh',
    ],
    correctIndex: 0,
    explanation: 'Cụ Phó bảng Nguyễn Sinh Sắc cùng Hòa thượng Thích Từ Văn (trụ trì Chùa Hội Khánh) và các sĩ phu Đất Thủ sáng lập Hội Danh dự yêu nước, gắn kết tinh thần Đạo pháp – Dân tộc.',
  },
  {
    id: 'q_108',
    category: 'LEADERSHIP',
    difficulty: 'EASY',
    question: 'Sáng ngày 25/8/1945, nhân dân Thủ Dầu Một đã vùng lên giành chính quyền thắng lợi trong Cách mạng Tháng Tám tại địa điểm lịch sử nào?',
    options: [
      'Nhà việc Phú Cường (nay là nền móng Nhà Truyền Thống Thủ Dầu Một bên bến Bạch Đằng)',
      'Bến xe Thủ Dầu Một',
      'Làng nghề Sơn mài Tương Bình Hiệp',
      'Chợ Phú Thọ',
    ],
    correctIndex: 0,
    explanation: 'Sáng 25/8/1945, quần chúng cách mạng Đất Thủ kéo về Nhà việc Phú Cường giành chính quyền thắng lợi — nay là Nhà Truyền Thống Thủ Dầu Một.',
  },
  {
    id: 'q_109',
    category: 'LEADERSHIP',
    difficulty: 'EASY',
    question: 'Di tích Lịch sử Quốc gia Nhà tù Phú Lợi tại Thủ Dầu Một gắn liền với sự kiện lịch sử chấn động dư luận thế giới nào vào ngày 01/12/1958?',
    options: [
      'Vụ đầu độc tàn bạo hàng ngàn chiến sĩ cách mạng và đồng bào yêu nước bị giam cầm tại trại giam Phú Lợi',
      'Hội nghị thành lập Mặt trận Việt Minh tỉnh Thủ Dầu Một',
      'Lễ khánh thành Tháp Đồng hồ Chợ Thủ',
      'Đại hội Chiến sĩ thi đua miền Đông Nam Bộ',
    ],
    correctIndex: 0,
    explanation: 'Sự kiện Phú Lợi (01/12/1958) tố cáo tội ác dã man của chế độ Mỹ – Diệm, đồng thời làm sáng ngời khí phách bất khuất của người chiến sĩ cách mạng theo chân lý “Không có gì quý hơn độc lập, tự do”.',
  },
  {
    id: 'q_110',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Di tích Chi bộ Lò Chén (Tân Khánh – Phú Cường) có ý nghĩa lịch sử đặc biệt gì đối với Đảng bộ Thủ Dầu Một?',
    options: [
      'Là cái nôi phong trào công nhân thợ gốm và nơi hình thành chi bộ Đảng sớm nhất tại Thủ Dầu Một thập niên 1930',
      'Là trung tâm thương mại đầu tiên xây dựng năm 1935',
      'Là trường học đầu tiên tại thị xã Thủ Dầu Một',
      'Là bến cảng xuất khẩu nông sản thế kỷ XIX',
    ],
    correctIndex: 0,
    explanation: 'Chi bộ Lò Chén ghi dấu sự giác ngộ sớm của giai cấp công nhân thợ gốm Đất Thủ dưới ánh sáng tư tưởng Nguyễn Ái Quốc và Đảng Cộng sản Việt Nam.',
  },
  {
    id: 'q_111',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Công trình kiến trúc Chợ Thủ Dầu Một & Tháp Đồng hồ cổ — biểu tượng đô thị Đất Thủ — được xây dựng vào năm nào?',
    options: [
      'Năm 1935',
      'Năm 1954',
      'Năm 1975',
      'Năm 1990',
    ],
    correctIndex: 0,
    explanation: 'Chợ Thủ Dầu Một cùng Tháp Đồng hồ cổ được xây dựng năm 1935, là biểu tượng giao thương và kiến trúc đô thị gần một thế kỷ của vùng đất Thủ Dầu Một.',
  },
  {
    id: 'q_112',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Phong trào “Bình dân học vụ số” tại Phường Thủ Dầu Một kế thừa trực tiếp tinh thần chiến dịch nào do Chủ tịch Hồ Chí Minh phát động ngày 03/9/1945?',
    options: [
      'Chiến dịch chống nạn mù chữ (Bình dân học vụ) với luận điểm “Một dân tộc dốt là một dân tộc yếu”',
      'Phong trào Tết Trồng cây năm 1959',
      'Phong trào Thi đua Ái quốc năm 1948',
      'Phong trào Tuần lễ Vàng năm 1945',
    ],
    correctIndex: 0,
    explanation: 'Trong phiên họp Chính phủ đầu tiên ngày 03/9/1945 (Hồ Chí Minh Toàn tập, t.4, tr.7), Bác khẳng định: “Một dân tộc dốt là một dân tộc yếu” và mở chiến dịch Bình dân học vụ.',
  },
  {
    id: 'q_113',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Trong tác phẩm “Sửa đổi lối làm việc” (10/1947), Chủ tịch Hồ Chí Minh đã nhận định vai trò của cán bộ như thế nào?',
    options: [
      '“Cán bộ là cái gốc của mọi công việc. Muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém”',
      '“Cán bộ chỉ cần làm tốt công tác văn thư giấy tờ”',
      '“Cán bộ không cần đi sâu sát thực tế cơ sở”',
      '“Cán bộ chỉ cần dựa vào thâm niên công tác”',
    ],
    correctIndex: 0,
    explanation: 'Hồ Chí Minh: Toàn tập, t.5, tr.273–280, NXB Chính trị quốc gia Sự thật, 2011.',
  },
  {
    id: 'q_114',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Theo Chủ tịch Hồ Chí Minh trong bài nói chuyện năm 1952, ba thứ “kẻ thù của nhân dân, của bộ đội và của Chính phủ” cần kiên quyết phòng, chống là gì?',
    options: [
      'Tham ô, lãng phí và bệnh quan liêu',
      'Chủ quan, nóng vội và bảo thủ',
      'Lười biếng, ích kỷ và đố kỵ',
      'Hình thức, cầu toàn và khép kín',
    ],
    correctIndex: 0,
    explanation: 'Hồ Chí Minh: Toàn tập, t.7, tr.356 — Bác chỉ rõ tham ô, lãng phí và bệnh quan liêu là giặc nội xâm nguy hiểm cần đấu tranh triệt để.',
  },
  {
    id: 'q_115',
    category: 'IDEOLOGY_144',
    difficulty: 'HARD',
    question: 'Tình huống chi bộ: Một đồng chí đảng viên thường xuyên đến họp muộn và ít tham gia đóng góp ý kiến xây dựng nghị quyết. Chi ủy cần xử lý theo nguyên tắc nào trong Bản Di chúc của Bác?',
    options: [
      'Thực hành tự phê bình và phê bình nghiêm chỉnh trên tinh thần có tình đồng chí thương yêu lẫn nhau để giúp đồng chí tiến bộ',
      'Bỏ qua không nhắc nhở để tránh mất lòng nội bộ',
      'Chỉ trích gay gắt công khai trước quần chúng ngay lập tức',
      'Không giao bất kỳ nhiệm vụ nào cho đồng chí đó nữa',
    ],
    correctIndex: 0,
    explanation: 'Trong Di chúc (Hồ Chí Minh Toàn tập, t.15, tr.622), Bác căn dặn: “thường xuyên và nghiêm chỉnh tự phê bình và phê bình là cách tốt nhất để củng cố và phát triển sự đoàn kết... Phải có tình đồng chí thương yêu lẫn nhau”.',
  },
  {
    id: 'q_116',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Tại Hội nghị Văn hóa toàn quốc lần thứ nhất (24/11/1946), Chủ tịch Hồ Chí Minh đã nêu luận điểm bất hủ nào về vai trò của văn hóa?',
    options: [
      '“Văn hóa phải soi đường cho quốc dân đi”',
      '“Văn hóa chỉ phục vụ giải trí thuần túy”',
      '“Văn hóa tách rời kinh tế và chính trị”',
      '“Văn hóa chỉ thuộc về giới trí thức”',
    ],
    correctIndex: 0,
    explanation: 'Hồ Chí Minh: Toàn tập, t.4, tr.515–516 — nền tảng tư tưởng trực tiếp của việc xây dựng Không gian Văn hóa Hồ Chí Minh hiện nay.',
  },
  {
    id: 'q_117',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Chủ tịch Hồ Chí Minh căn dặn về tinh thần “Học tập suốt đời” vào năm 1956 như thế nào?',
    options: [
      '“Học hỏi là một việc phải tiếp tục suốt đời. Suốt đời phải gắn liền lý luận với công tác thực tế”',
      '“Chỉ cần học tốt trong thời gian ngồi trên ghế nhà trường”',
      '“Khi đã giữ chức vụ quản lý thì không cần tự học nữa”',
      '“Chỉ cần học lý luận, không cần gắn với thực tiễn”',
    ],
    correctIndex: 0,
    explanation: 'Bài nói tại lớp nghiên cứu chính trị khóa I Trường Đại học Nhân dân Việt Nam (21/7/1956), Hồ Chí Minh Toàn tập, t.10, tr.377.',
  },
  {
    id: 'q_118',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Câu nói nổi tiếng “Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền” được Nguyễn Ái Quốc viết trong bài báo nào?',
    options: [
      'Bài viết “Đông Dương” đăng trên Tạp chí La Revue Communiste (1921)',
      'Tác phẩm “Đường Kách mệnh” (1927)',
      'Tác phẩm “Sửa đổi lối làm việc” (1947)',
      'Bản Di chúc (1969)',
    ],
    correctIndex: 0,
    explanation: 'Hồ Chí Minh: Toàn tập, t.1, tr.284 — khẳng định sức mạnh thuyết phục cao nhất của trách nhiệm nêu gương.',
  },
  {
    id: 'q_119',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Tại Đại hội đại biểu toàn quốc lần thứ nhất Hội Phổ biến khoa học và kỹ thuật Việt Nam (18/5/1963), Bác Hồ nhấn mạnh sứ mệnh của khoa học là gì?',
    options: [
      '“Khoa học phải từ sản xuất mà ra và phải trở lại phục vụ sản xuất, phục vụ quần chúng”',
      '“Khoa học chỉ nên nghiên cứu trong phòng thí nghiệm hàn lâm”',
      '“Khoa học không liên quan đến đời sống người lao động”',
      '“Khoa học chỉ dành cho các nước công nghiệp lớn”',
    ],
    correctIndex: 0,
    explanation: 'Hồ Chí Minh: Toàn tập, t.14, tr.140 — kim chỉ nam cho ứng dụng chuyển đổi số và AI phục vụ nhân dân tại Phường Thủ Dầu Một.',
  },
  {
    id: 'q_120',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Tình huống công sở: Khi thấy phòng làm việc vẫn bật điều hòa và đèn sáng dù mọi người đã ra ngoài họp hơn 1 giờ, cán bộ thực hành chuẩn mực “Cần, Kiệm” theo Quy định 144-QĐ/TW sẽ làm gì?',
    options: [
      'Chủ động tắt ngay các thiết bị điện và nhẹ nhàng nhắc đồng nghiệp cùng thực hành tiết kiệm tài sản công',
      'Mặc kệ vì đó không phải bàn làm việc của mình',
      'Chờ nhân viên tạp vụ cuối ngày đi tắt',
      'Không quan tâm vì cơ quan đã có ngân sách chi trả điện nước',
    ],
    correctIndex: 0,
    explanation: 'Thực hành tiết kiệm từ những việc nhỏ nhất hằng ngày là biểu hiện cụ thể của đức tính Cần – Kiệm – Liêm – Chính theo gương Bác Hồ.',
  },
  {
    id: 'q_121',
    category: 'ORIGIN',
    difficulty: 'EASY',
    question: 'Dấu mốc lịch sử ngày 01/7/2025 đánh dấu sự kiện hành chính quan trọng nào đối với Phường Thủ Dầu Một?',
    options: [
      'Phường Thủ Dầu Một mới chính thức đi vào hoạt động trực thuộc Thành phố Hồ Chí Minh theo Nghị quyết sắp xếp đơn vị hành chính',
      'Khánh thành Nhà Truyền Thống Thủ Dầu Một lần đầu tiên',
      'Thành lập Chi bộ Lò Chén',
      'Xây dựng Tháp Đồng hồ Chợ Thủ',
    ],
    correctIndex: 0,
    explanation: 'Từ ngày 01/7/2025, Phường Thủ Dầu Một mới chính thức vận hành trực thuộc TP. Hồ Chí Minh, mở ra giai đoạn phát triển đô thị văn minh, hiện đại, nghĩa tình.',
  },
  {
    id: 'q_122',
    category: 'JOURNEY',
    difficulty: 'EASY',
    question: 'Trong hành trình 30 năm tìm đường cứu nước, bước ngoặt quyết định đưa Nguyễn Ái Quốc đến với chủ nghĩa Mác – Lênin diễn ra vào tháng 7/1920 khi Người đọc tác phẩm nào?',
    options: [
      'Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của V.I. Lênin',
      'Tuyên ngôn Độc lập nước Mỹ',
      'Bản án chế độ thực dân Pháp',
      'Tác phẩm Đường Kách mệnh',
    ],
    correctIndex: 0,
    explanation: 'Đọc Luận cương Lênin trên báo L’Humanité tháng 7/1920, Người xúc động thốt lên: “Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng chúng ta!” (Hồ Chí Minh Toàn tập, t.12, tr.562).',
  },
  {
    id: 'q_123',
    category: 'JOURNEY',
    difficulty: 'MEDIUM',
    question: 'Làng nghề truyền thống nào ở Thủ Dầu Một được công nhận là Di sản Văn hóa Phi vật thể Quốc gia và có truyền thống hàng trăm năm?',
    options: [
      'Làng nghề Sơn mài Tương Bình Hiệp',
      'Làng lụa Vạn Phúc',
      'Làng tranh Đông Hồ',
      'Làng gốm Bát Tràng',
    ],
    correctIndex: 0,
    explanation: 'Làng nghề Sơn mài Tương Bình Hiệp là di sản văn hóa phi vật thể quốc gia tiêu biểu, niềm tự hào thủ công mỹ nghệ của vùng đất Thủ Dầu Một.',
  },
  {
    id: 'q_124',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Trong lời nói đầu tủ sách “Người tốt, việc tốt” (1968), Bác Hồ chỉ ra phương pháp giáo dục hiệu quả nhất trong cộng đồng là gì?',
    options: [
      '“Lấy gương người tốt, việc tốt để hằng ngày giáo dục lẫn nhau”',
      'Chỉ tập trung phê bình khuyết điểm mà không biểu dương cái tốt',
      'Chỉ nêu gương những nhân vật ở thật xa',
      'Chỉ tuyên truyền bằng khẩu hiệu trên giấy',
    ],
    correctIndex: 0,
    explanation: 'Hồ Chí Minh: Toàn tập, t.15, tr.672 — là nền tảng xây dựng chuyên mục “Gương sáng Đất Thủ” của Phường Thủ Dầu Một.',
  },
  {
    id: 'q_125',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Tình huống thanh niên: Khi tham gia mạng xã hội và gặp thông tin sai lệch, chưa kiểm chứng về lịch sử hoặc địa phương, đoàn viên – thanh niên cần ứng xử thế nào?',
    options: [
      'Không chia sẻ vội; đối chiếu nguồn chính thống (hochiminh.vn, baotanghochiminh.vn, trang chính thống Phường) và lan tỏa thông tin tích cực, chuẩn xác',
      'Chia sẻ ngay để câu lượt xem rồi tính sau',
      'Bình luận công kích thô tục gây chia rẽ',
      'Tin hoàn toàn vào các tin đồn ẩn danh',
    ],
    correctIndex: 0,
    explanation: 'Thể hiện bản lĩnh chính trị, văn hóa ứng xử trên không gian mạng và trách nhiệm bảo vệ nền tảng tư tưởng của Đảng theo Quy định 144-QĐ/TW.',
  },
  {
    id: 'q_126',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Chủ tịch Hồ Chí Minh đã khẳng định bản chất văn hóa, đạo đức của Đảng tại Lễ kỷ niệm 30 năm Ngày thành lập Đảng (05/01/1960) bằng câu nói nổi tiếng nào?',
    options: [
      '“Đảng ta là đạo đức, là văn minh, là thống nhất, độc lập, là hòa bình ấm no”',
      '“Đảng chỉ làm công tác quân sự”',
      '“Đảng đứng trên và tách rời quần chúng”',
      '“Đảng chỉ chú trọng phát triển kinh tế”',
    ],
    correctIndex: 0,
    explanation: 'Hồ Chí Minh: Toàn tập, t.12, tr.403, NXB Chính trị quốc gia Sự thật, 2011.',
  },
  {
    id: 'q_127',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Tình huống học sinh: Em nhặt được một chiếc ví có giấy tờ tùy thân và tiền mặt trên đường đi học gần Công viên Bạch Đằng. Thực hành 5 điều Bác Hồ dạy (“Khiêm tốn, thật thà, dũng cảm”), em sẽ làm gì?',
    options: [
      'Mang nộp ngay cho Công an Phường, thầy cô hoặc Ban quản lý để tìm trả lại người đánh rơi',
      'Giữ lại tiêu xài vì không ai nhìn thấy',
      'Vứt giấy tờ đi và chỉ giữ tiền',
      'Chờ vài tuần xem có ai hỏi không rồi mới tính',
    ],
    correctIndex: 0,
    explanation: 'Đức tính trung thực, thật thà từ tuổi thiếu niên là nền tảng xây dựng nhân cách công dân tốt theo 5 điều Bác Hồ dạy.',
  },
  {
    id: 'q_128',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Hiện vật “Vỏ hộp xà phòng Mỹ của bà Lê Thị Nuôi” trưng bày tại Bảo tàng Hồ Chí Minh (và Bảo tàng 3D Phường Thủ Dầu Một) gắn với câu chuyện lịch sử nào?',
    options: [
      'Dùng để ngụy trang, cất giấu và vận chuyển an toàn tài liệu, chỉ thị bí mật của Đảng tại Nhà in bí mật 157 Nguyễn Trãi (Sài Gòn)',
      'Là đồ dùng sinh hoạt bình thường thời bao cấp',
      'Là quà tặng ngoại giao của bạn bè quốc tế',
      'Là vật phẩm trưng bày hội chợ thương mại',
    ],
    correctIndex: 0,
    explanation: 'Hiện vật kể chuyện chính thức của Bảo tàng Hồ Chí Minh (baotanghochiminh.vn) — biểu tượng cho sự mưu trí, dũng cảm của chiến sĩ biệt động và cơ sở in bí mật giữa lòng Sài Gòn.',
  },
  {
    id: 'q_129',
    category: 'WORKS_LEGACY',
    difficulty: 'EASY',
    question: 'Tổ chức UNESCO đã thông qua Nghị quyết 24C/18.6.5 tôn vinh Chủ tịch Hồ Chí Minh là “Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam” vào năm nào?',
    options: [
      'Năm 1987 (nhân kỷ niệm 100 năm Ngày sinh của Người năm 1990)',
      'Năm 1975',
      'Năm 1995',
      'Năm 2000',
    ],
    correctIndex: 0,
    explanation: 'Khóa họp Đại hội đồng UNESCO lần thứ 24 năm 1987 đã thông qua Nghị quyết tôn vinh Chủ tịch Hồ Chí Minh — niềm tự hào to lớn của dân tộc Việt Nam.',
  },
  {
    id: 'q_130',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Trong mô hình “Chi bộ 4 Tốt” đang triển khai tại Đảng bộ Phường Thủ Dầu Một, 4 tiêu chí “Tốt” gồm những gì?',
    options: [
      'Hoàn thành tốt nhiệm vụ chính trị · Chất lượng sinh hoạt tốt · Đoàn kết, kỷ luật tốt · Cán bộ, đảng viên tốt',
      'Họp nhanh · Ghi chép ngắn · Báo cáo sớm · Lưu trữ gọn',
      'Thu quỹ đủ · Treo cờ đẹp · Trang trí sáng · Chụp ảnh nhiều',
      'Chỉ tiêu kinh tế cao · Đông đảng viên · Nhiều phòng họp · Nhiều biểu mẫu',
    ],
    correctIndex: 0,
    explanation: 'Mô hình “Chi bộ 4 tốt” cụ thể hóa lời Bác dạy: “Mỗi đảng viên tốt, mỗi chi bộ tốt là Đảng được mạnh thêm một phần”.',
  },
  {
    id: 'q_131',
    category: 'LEADERSHIP',
    difficulty: 'MEDIUM',
    question: 'Trong bức thư gửi Hội nghị cán bộ y tế toàn quốc ngày 27/02/1955, Bác Hồ đã nêu phương châm đạo đức nghề nghiệp kinh điển nào cho ngành Y tế?',
    options: [
      '“Lương y phải như từ mẫu”',
      '“Dĩ bất biến, ứng vạn biến”',
      '“Không có gì quý hơn độc lập, tự do”',
      '“Đâu cần thanh niên có, việc gì khó có thanh niên”',
    ],
    correctIndex: 0,
    explanation: 'Bức thư ngày 27/02/1955 trở thành Ngày Thầy thuốc Việt Nam và là kim chỉ nam y đức cho đội ngũ y, bác sĩ Trạm Y tế Phường Thủ Dầu Một.',
  },
  {
    id: 'q_132',
    category: 'IDEOLOGY_144',
    difficulty: 'MEDIUM',
    question: 'Tình huống cải cách hành chính: Một hồ sơ của người dân có nguy cơ trễ hẹn do vướng khâu phối hợp liên bộ phận. Theo tinh thần Chỉ thị 07 (6 Rõ) và “4 Xin – 4 Luôn”, cán bộ xử lý thế nào?',
    options: [
      'Chủ động phối hợp tháo gỡ ngay, thông báo rõ lý do, xin lỗi công dân kịp thời và cam kết mốc trả kết quả mới cụ thể',
      'Im lặng đợi người dân lên hỏi nhiều lần mới báo',
      'Đổ lỗi hoàn toàn sang bộ phận khác để né trách nhiệm',
      'Trả lại hồ sơ không nêu rõ lý do',
    ],
    correctIndex: 0,
    explanation: 'Tinh thần “4 Xin” (Xin chào, Xin lỗi, Xin cảm ơn, Xin phép) và “4 Luôn” (Luôn mỉm cười, Luôn nhẹ nhàng, Luôn lắng nghe, Luôn giúp đỡ) gắn liền với trách nhiệm 6 Rõ.',
  },
  {
    id: 'q_133',
    category: 'JOURNEY',
    difficulty: 'EASY',
    question: 'Hộ chiếu Địa chỉ Đỏ số trên Cổng Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một giúp người dân và học sinh trải nghiệm điều gì?',
    options: [
      'Đăng nhập, đến tham quan thực tế các địa chỉ đỏ, check-in GPS/QR, đánh giá, trả lời 3 câu hỏi để hoàn thành thử thách và nhận Chứng nhận',
      'Chỉ xem danh sách chữ tĩnh không có tương tác',
      'Chỉ dùng để tra cứu thời tiết',
      'Chỉ dành riêng cho quản trị viên hệ thống',
    ],
    correctIndex: 0,
    explanation: 'Hộ chiếu Địa chỉ Đỏ kết hợp tham quan thực địa với công nghệ số (GPS, QR, mô hình 3D di tích) giúp giáo dục truyền thống trực quan, sinh động.',
  },
  {
    id: 'q_134',
    category: 'WORKS_LEGACY',
    difficulty: 'MEDIUM',
    question: 'Trong tác phẩm “Sửa đổi lối làm việc” (1947), Bác Hồ chỉ ra bản chất của “bệnh quan liêu” là gì?',
    options: [
      'Xa rời thực tế, xa rời quần chúng, chỉ biết khai hội, viết chỉ thị, xem báo cáo trên giấy chứ không kiểm tra đến nơi đến chốn',
      'Làm việc cẩn thận, kiểm tra thực tế kỹ lưỡng',
      'Thường xuyên xuống khu phố lắng nghe người dân',
      'Ứng dụng công nghệ để rút ngắn thời gian xử lý hồ sơ',
    ],
    correctIndex: 0,
    explanation: 'Hồ Chí Minh: Toàn tập, t.5, tr.292 — bài học cảnh tỉnh sâu sắc cho mọi cán bộ, đảng viên thời kỳ mới.',
  },
  {
    id: 'q_135',
    category: 'IDEOLOGY_144',
    difficulty: 'EASY',
    question: 'Lời dạy “Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công” được Chủ tịch Hồ Chí Minh phát biểu tại sự kiện nào?',
    options: [
      'Đại hội đại biểu Mặt trận Tổ quốc Việt Nam lần thứ II (25/4/1961)',
      'Hội nghị Văn hóa toàn quốc (1946)',
      'Đại hội Tours tại Pháp (1920)',
      'Lễ phát động Tết Trồng cây (1959)',
    ],
    correctIndex: 0,
    explanation: 'Hồ Chí Minh: Toàn tập, t.13, tr.119 — tổng kết chân lý sức mạnh đại đoàn kết toàn dân tộc.',
  }
];

// Quản lý LocalStorage & State
const STORAGE_KEYS = {
  QUESTIONS: 'hcm_contest_questions_v4',
  CONFIG: 'hcm_contest_config_v1',
  SUBMISSIONS: 'hcm_contest_submissions_v1',
  UNITS: 'hcm_contest_units_v1',
};

export const contestStorage = {
  getQuestions(): ContestQuestion[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.QUESTIONS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Lỗi đọc ngân hàng câu hỏi:', e);
    }
    return DEFAULT_CONTEST_QUESTIONS;
  },

  saveQuestions(questions: ContestQuestion[]) {
    localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
  },

  resetQuestions() {
    localStorage.setItem(STORAGE_KEYS.QUESTIONS, JSON.stringify(DEFAULT_CONTEST_QUESTIONS));
    return DEFAULT_CONTEST_QUESTIONS;
  },

  getConfig(): ContestConfig {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CONFIG);
      if (data) return { ...DEFAULT_CONTEST_CONFIG, ...JSON.parse(data) };
    } catch (e) {
      console.warn('Lỗi đọc cấu hình hội thi:', e);
    }
    return DEFAULT_CONTEST_CONFIG;
  },

  saveConfig(config: ContestConfig) {
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));
  },

  getSubmissions(): ContestSubmission[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SUBMISSIONS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Lỗi đọc danh sách bài nộp:', e);
    }
    return getMockSubmissions();
  },

  saveSubmission(submission: ContestSubmission) {
    const list = this.getSubmissions();
    list.unshift(submission);
    localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(list));
    return list;
  },

  clearSubmissions() {
    localStorage.removeItem(STORAGE_KEYS.SUBMISSIONS);
  },

  getUnits(): UnitInfo[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.UNITS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Lỗi đọc danh sách đơn vị:', e);
    }
    return DEFAULT_UNITS;
  },

  saveUnits(units: UnitInfo[]) {
    localStorage.setItem(STORAGE_KEYS.UNITS, JSON.stringify(units));
  }
};

// Dữ liệu mẫu bài thi của các Chi bộ để hiển thị ngay bảng thống kê và xếp hạng sinh động
function getMockSubmissions(): ContestSubmission[] {
  return [
    {
      id: 'sub_001',
      fullName: 'Nguyễn Văn Hùng',
      unitId: 'unit_kp1',
      unitName: 'Chi bộ Khu phố 1',
      roleTitle: 'Bí thư Chi bộ',
      phone: '0912***456',
      submittedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      score: 20,
      totalQuestions: 20,
      scorePercent: 100,
      timeSpentSeconds: 412,
      answers: {},
      passed: true,
      certificateCode: 'HCM-2026-KP1-001'
    },
    {
      id: 'sub_002',
      fullName: 'Trần Thị Mai',
      unitId: 'unit_thcs_cva',
      unitName: 'Chi bộ Trường THCS Chu Văn An',
      roleTitle: 'Đảng viên - Giáo viên',
      phone: '0983***789',
      submittedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      score: 19,
      totalQuestions: 20,
      scorePercent: 95,
      timeSpentSeconds: 450,
      answers: {},
      passed: true,
      certificateCode: 'HCM-2026-CVA-002'
    },
    {
      id: 'sub_003',
      fullName: 'Lê Minh Tuấn',
      unitId: 'unit_ca',
      unitName: 'Chi bộ Công an Phường',
      roleTitle: 'Phó Bí thư Chi bộ',
      phone: '0908***112',
      submittedAt: new Date(Date.now() - 3600000 * 8).toISOString(),
      score: 19,
      totalQuestions: 20,
      scorePercent: 95,
      timeSpentSeconds: 490,
      answers: {},
      passed: true,
      certificateCode: 'HCM-2026-CA-003'
    },
    {
      id: 'sub_004',
      fullName: 'Phạm Thị Lan',
      unitId: 'unit_kp3',
      unitName: 'Chi bộ Khu phố 3',
      roleTitle: 'Đảng viên',
      phone: '0937***334',
      submittedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
      score: 18,
      totalQuestions: 20,
      scorePercent: 90,
      timeSpentSeconds: 520,
      answers: {},
      passed: true,
      certificateCode: 'HCM-2026-KP3-004'
    },
    {
      id: 'sub_005',
      fullName: 'Võ Hoàng Quân',
      unitId: 'unit_qs',
      unitName: 'Chi bộ Quân sự Phường',
      roleTitle: 'Chính trị viên phó',
      phone: '0979***889',
      submittedAt: new Date(Date.now() - 3600000 * 15).toISOString(),
      score: 18,
      totalQuestions: 20,
      scorePercent: 90,
      timeSpentSeconds: 540,
      answers: {},
      passed: true,
      certificateCode: 'HCM-2026-QS-005'
    },
    {
      id: 'sub_006',
      fullName: 'Đỗ Thị Ngọc Dung',
      unitId: 'unit_cq_dang',
      unitName: 'Chi bộ Cơ quan Đảng - Đoàn thể Phường',
      roleTitle: 'Đảng viên - Cán bộ Tuyên giáo',
      phone: '0918***678',
      submittedAt: new Date(Date.now() - 3600000 * 20).toISOString(),
      score: 20,
      totalQuestions: 20,
      scorePercent: 100,
      timeSpentSeconds: 380,
      answers: {},
      passed: true,
      certificateCode: 'HCM-2026-CQD-006'
    },
    {
      id: 'sub_007',
      fullName: 'Nguyễn Thành Nam',
      unitId: 'unit_doanthanhnien',
      unitName: 'Đoàn Thanh niên Phường',
      roleTitle: 'Bí thư Đoàn Phường',
      phone: '0966***221',
      submittedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      score: 17,
      totalQuestions: 20,
      scorePercent: 85,
      timeSpentSeconds: 430,
      answers: {},
      passed: true,
      certificateCode: 'HCM-2026-DTN-007'
    },
    {
      id: 'sub_008',
      fullName: 'Huỳnh Văn Sang',
      unitId: 'unit_cuuchienbinh',
      unitName: 'Hội Cựu chiến binh Phường',
      roleTitle: 'Chủ tịch Hội CCB',
      phone: '0903***556',
      submittedAt: new Date(Date.now() - 3600000 * 28).toISOString(),
      score: 18,
      totalQuestions: 20,
      scorePercent: 90,
      timeSpentSeconds: 580,
      answers: {},
      passed: true,
      certificateCode: 'HCM-2026-CCB-008'
    },
    {
      id: 'sub_009',
      fullName: 'Bùi Thị Thanh Tâm',
      unitId: 'unit_kp2',
      unitName: 'Chi bộ Khu phố 2',
      roleTitle: 'Chi ủy viên',
      phone: '0945***901',
      submittedAt: new Date(Date.now() - 3600000 * 32).toISOString(),
      score: 17,
      totalQuestions: 20,
      scorePercent: 85,
      timeSpentSeconds: 510,
      answers: {},
      passed: true,
      certificateCode: 'HCM-2026-KP2-009'
    },
    {
      id: 'sub_010',
      fullName: 'Trương Quốc Bảo',
      unitId: 'unit_cq_ubnd',
      unitName: 'Chi bộ Cơ quan UBND Phường',
      roleTitle: 'Đảng viên - Công chức',
      phone: '0913***442',
      submittedAt: new Date(Date.now() - 3600000 * 36).toISOString(),
      score: 19,
      totalQuestions: 20,
      scorePercent: 95,
      timeSpentSeconds: 460,
      answers: {},
      passed: true,
      certificateCode: 'HCM-2026-UB-010'
    }
  ];
}
