import { THU_DAU_MOT_HERITAGE_SITES, type ThuDauMotHeritageSite } from './hcmThuDauMotData';

export interface RedAddressQuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface RedAddressChallenge {
  siteId: string;
  site: ThuDauMotHeritageSite;
  qrCheckinCode: string;
  gpsRadiusMeters: number;
  stampLabel: string;
  stampColor: string;
  missionSummary: string;
  questions: RedAddressQuizQuestion[];
}

export interface PassportTier {
  level: number;
  title: string;
  minCompleted: number;
  badgeColor: string;
  description: string;
}

export const PASSPORT_TIERS: PassportTier[] = [
  {
    level: 0,
    title: 'Người Khởi Hành',
    minCompleted: 0,
    badgeColor: 'bg-slate-100 text-slate-700 border-slate-300',
    description: 'Hoàn thành 01 địa chỉ đỏ đầu tiên để mở khóa huy hiệu Hành trình Về nguồn.',
  },
  {
    level: 1,
    title: 'Người Gieo Mầm Đất Thủ',
    minCompleted: 1,
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    description: 'Đã hoàn thành thử thách thực địa đầu tiên tại địa chỉ đỏ địa phương.',
  },
  {
    level: 2,
    title: 'Hành Trình Về Nguồn Tiêu Biểu',
    minCompleted: 3,
    badgeColor: 'bg-amber-100 text-amber-950 border-amber-400',
    description: 'Chinh phục từ 3 địa chỉ đỏ — đủ điều kiện nhận Giấy chứng nhận Về nguồn Đất Thủ.',
  },
  {
    level: 3,
    title: 'Đại Sứ Di Sản & Văn Hóa Hồ Chí Minh',
    minCompleted: 5,
    badgeColor: 'bg-rose-900 text-amber-200 border-amber-400',
    description: 'Danh hiệu cao quý dành cho công dân hoàn thành từ 5 địa chỉ đỏ tiêu biểu trở lên.',
  },
];

export function getPassportTier(completedCount: number): PassportTier {
  let matched = PASSPORT_TIERS[0];
  for (const tier of PASSPORT_TIERS) {
    if (completedCount >= tier.minCompleted) matched = tier;
  }
  return matched;
}

/** Tính khoảng cách thực địa (mét) giữa 2 tọa độ GPS bằng công thức Haversine */
export function haversineDistanceMeters(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

const CUSTOM_SITE_QUIZZES: Record<
  string,
  {
    qrCheckinCode: string;
    stampLabel: string;
    stampColor: string;
    missionSummary: string;
    questions: RedAddressQuizQuestion[];
  }
> = {
  'site-nhotruyenthong': {
    qrCheckinCode: 'TDM-NTT-01',
    stampLabel: 'NHÀ TRUYỀN THỐNG ĐẤT THỦ',
    stampColor: '#991B1B',
    missionSummary: 'Tham quan không gian trưng bày lịch sử Đảng bộ, nhân dân Thủ Dầu Một và KGVH Hồ Chí Minh trung tâm.',
    questions: [
      {
        id: 'ntt-q1',
        question: 'Nhà Truyền Thống Thủ Dầu Một tọa lạc trên tuyến đường trung tâm nào?',
        options: ['Đường Bác sĩ Yersin', 'Đường Cách Mạng Tháng Tám', 'Đường Nguyễn Chí Thanh', 'Đường Huỳnh Văn Lũy'],
        correctIndex: 1,
        explanation: 'Nhà Truyền Thống Thủ Dầu Một tọa lạc tại vị trí trung tâm đường Cách Mạng Tháng Tám, lưu giữ hàng nghìn hiện vật cách mạng Đất Thủ.',
      },
      {
        id: 'ntt-q2',
        question: 'Giá trị cốt lõi của Không gian Văn hóa Hồ Chí Minh gắn với di tích địa phương theo Chỉ thị 21-CT/TU là gì?',
        options: [
          'Chỉ trưng bày hình ảnh truyền thống',
          'Thấm sâu theo triết lý Tri → Tình → Hành vào đời sống hằng ngày',
          'Chỉ dành riêng cho ngày lễ lớn',
          'Chỉ tổ chức trực tuyến',
        ],
        correctIndex: 1,
        explanation: 'Chỉ thị 21-CT/TU nhấn mạnh xây dựng KGVH Hồ Chí Minh theo triết lý “Thấm sâu: Tri → Tình → Hành”, kết hợp không gian vật thể và không gian số.',
      },
      {
        id: 'ntt-q3',
        question: 'Khi đến tham quan địa chỉ đỏ, hành động nào thể hiện tinh thần học và làm theo Bác thiết thực nhất?',
        options: [
          'Chụp ảnh rồi rời đi ngay',
          'Tìm hiểu lịch sử, giữ gìn cảnh quan, lan tỏa câu chuyện đẹp và đăng ký 1 việc làm tốt',
          'Chỉ nghe thuyết minh mà không ghi chép',
          'Không cần chia sẻ với cộng đồng',
        ],
        correctIndex: 1,
        explanation: 'Học tập theo Bác theo Chỉ thị 07-CT/TW là chuyển mạnh từ “học tập” sang “thực hành thường xuyên, thực chất”.',
      },
    ],
  },
  'site-chuahoikhanh': {
    qrCheckinCode: 'TDM-CHK-02',
    stampLabel: 'TỔ ĐÌNH CHÙA HỘI KHÁNH',
    stampColor: '#B45309',
    missionSummary: 'Tri ân Cụ Phó bảng Nguyễn Sinh Sắc (thân sinh Chủ tịch Hồ Chí Minh) và tìm hiểu Hội Danh dự yêu nước (1923–1926).',
    questions: [
      {
        id: 'chk-q1',
        question: 'Cụ Phó bảng Nguyễn Sinh Sắc — thân sinh Chủ tịch Hồ Chí Minh — đã lưu trú, bốc thuốc cứu dân và hoạt động yêu nước tại Chùa Hội Khánh trong giai đoạn nào?',
        options: ['1911 – 1914', '1923 – 1926', '1930 – 1935', '1945 – 1948'],
        correctIndex: 1,
        explanation: 'Giai đoạn 1923–1926, Cụ Phó bảng Nguyễn Sinh Sắc đến Chùa Hội Khánh cùng Hòa thượng Từ Văn lập Hội Danh dự yêu nước, dạy học và bốc thuốc giúp dân.',
      },
      {
        id: 'chk-q2',
        question: 'Tổ chức yêu nước nào được Cụ Phó bảng Nguyễn Sinh Sắc cùng Hòa thượng Từ Văn và Cụ Phan Đình Viện thành lập tại Chùa Hội Khánh?',
        options: ['Hội Ái hữu công nhân', 'Hội Danh dự yêu nước', 'Hội Truyền bá Quốc ngữ', 'Hội Liên Việt'],
        correctIndex: 1,
        explanation: 'Hội Danh dự yêu nước tại Chùa Hội Khánh là nơi quy tụ các sĩ phu, trí thức yêu nước Đất Thủ truyền bá tư tưởng độc lập dân tộc.',
      },
      {
        id: 'chk-q3',
        question: 'Tổ đình Chùa Hội Khánh hiện tọa lạc trên con đường nào của Phường Thủ Dầu Một?',
        options: ['Đường Chùa Hội Khánh (gần đường Yersin)', 'Đường Bạch Đằng', 'Đường Đại lộ Bình Dương', 'Đường Lê Hồng Phong'],
        correctIndex: 0,
        explanation: 'Chùa Hội Khánh nằm tại số 35 Yersin / đường Chùa Hội Khánh, là Di tích Lịch sử – Văn hóa cấp Quốc gia.',
      },
    ],
  },
  'site-nhatuphuloi': {
    qrCheckinCode: 'TDM-TPL-03',
    stampLabel: 'DI TÍCH NHÀ TÙ PHÚ LỢI',
    stampColor: '#7F1D1D',
    missionSummary: 'Tưởng niệm các chiến sĩ cách mạng kiên trung tại Di tích Lịch sử Quốc gia Nhà tù Phú Lợi — “Địa ngục trần gian”.',
    questions: [
      {
        id: 'tpl-q1',
        question: 'Vụ thảm sát đầu độc tù chính trị tại Nhà tù Phú Lợi gây chấn động dư luận trong nước và quốc tế xảy ra vào ngày tháng năm nào?',
        options: ['Ngày 01/12/1958', 'Ngày 19/05/1956', 'Ngày 02/09/1959', 'Ngày 30/04/1960'],
        correctIndex: 0,
        explanation: 'Ngày 01/12/1958, chính quyền Mỹ – Diệm đã đầu độc hàng nghìn chiến sĩ cách mạng yêu nước bị giam giữ tại Nhà tù Phú Lợi.',
      },
      {
        id: 'tpl-q2',
        question: 'Nhà tù Phú Lợi được xếp hạng Di tích Lịch sử cấp nào?',
        options: ['Di tích cấp Phường', 'Di tích cấp Tỉnh', 'Di tích Lịch sử cấp Quốc gia', 'Di tích cấp Khu vực'],
        correctIndex: 2,
        explanation: 'Nhà tù Phú Lợi được Bộ Văn hóa công nhận là Di tích Lịch sử cấp Quốc gia từ năm 1980.',
      },
      {
        id: 'tpl-q3',
        question: 'Ý nghĩa giáo dục sâu sắc nhất khi thế hệ trẻ đến dâng hương, tìm hiểu tại Nhà tù Phú Lợi là gì?',
        options: [
          'Khắc ghi sự hy sinh bất khuất của cha anh, bồi đắp lý tưởng cách mạng và trách nhiệm dựng xây quê hương',
          'Chỉ để tham quan kiến trúc',
          'Chỉ dành cho đoàn khách ngoài tỉnh',
          'Không liên quan đến phong trào học Bác',
        ],
        correctIndex: 0,
        explanation: 'Địa chỉ đỏ Nhà tù Phú Lợi là minh chứng bất diệt cho khí phách kiên trung “Không có gì quý hơn độc lập, tự do”.',
      },
    ],
  },
  'site-lochen': {
    qrCheckinCode: 'TDM-CBL-04',
    stampLabel: 'CHI BỘ LÒ CHÉN TÂN KHÁNH',
    stampColor: '#9A3412',
    missionSummary: 'Tìm hiểu cái nôi phong trào công nhân và tổ chức Đảng đầu tiên của vùng đất Thủ Dầu Một.',
    questions: [
      {
        id: 'cbl-q1',
        question: 'Di tích Chi bộ Lò Chén gắn liền với sự ra đời của lực lượng cách mạng nào tại Thủ Dầu Một?',
        options: [
          'Chi bộ Đảng Cộng sản đầu tiên trong phong trào công nhân lò chén địa phương',
          'Đội tàu buôn đường sông',
          'Trường dạy chữ Nho cổ',
          'Hội chợ thương mại',
        ],
        correctIndex: 0,
        explanation: 'Chi bộ Lò Chén Tân Khánh – Phú Cường đánh dấu bước ngoặt lịch sử về sự lãnh đạo trực tiếp của Đảng đối với phong trào công nhân Đất Thủ.',
      },
      {
        id: 'cbl-q2',
        question: 'Nghề truyền thống nào gắn với địa danh “Lò Chén” nổi tiếng của Thủ Dầu Một?',
        options: ['Dệt lụa', 'Gốm sứ thủ công truyền thống', 'Đúc đồng', 'Chạm khắc đá'],
        correctIndex: 1,
        explanation: 'Nghề làm gốm, chén bát thủ công là nét văn hóa lao động đặc sắc, nơi hình thành giai cấp công nhân yêu nước kiên cường.',
      },
      {
        id: 'cbl-q3',
        question: 'Theo Quy định 144-QĐ/TW, đảng viên hôm nay kế thừa truyền thống Chi bộ Lò Chén bằng chuẩn mực nào?',
        options: [
          'Yêu nước, tôn trọng Nhân dân, trung thành tuyệt đối với Đảng và Tổ quốc',
          'Làm việc cầm chừng, ngại đổi mới',
          'Chỉ học lý thuyết suông',
          'Tách rời thực tiễn cơ sở',
        ],
        correctIndex: 0,
        explanation: 'Chuẩn mực đầu tiên của Quy định 144-QĐ/TW là “Yêu nước, tôn trọng Nhân dân, tuyệt đối trung thành với Đảng, với Tổ quốc”.',
      },
    ],
  },
  'site-chothudaumot': {
    qrCheckinCode: 'TDM-CTD-05',
    stampLabel: 'CHỢ THỦ & THÁP ĐỒNG HỒ',
    stampColor: '#0F766E',
    missionSummary: 'Khám phá biểu tượng kiến trúc hơn trăm năm của Đất Thủ và mô hình Chợ văn minh – Tiểu thương giữ chữ Tín.',
    questions: [
      {
        id: 'ctd-q1',
        question: 'Công trình kiến trúc nào nằm ngay trung tâm Chợ Thủ Dầu Một đã trở thành biểu tượng quen thuộc của người dân Đất Thủ?',
        options: ['Tháp Đồng Hồ cổ', 'Cầu quay', 'Cổng Tam Quan', 'Đài thiên văn'],
        correctIndex: 0,
        explanation: 'Tháp Đồng Hồ cổ Chợ Thủ Dầu Một là biểu tượng ký ức đô thị thân thuộc gắn bó với nhiều thế hệ cư dân bên dòng sông Sài Gòn.',
      },
      {
        id: 'ctd-q2',
        question: 'Học tập theo Bác trong hoạt động kinh doanh tại Chợ truyền thống (mô hình Chợ văn minh) nhấn mạnh điều gì?',
        options: [
          'Buôn bán thật thà, niêm yết giá minh bạch, giữ chữ Tín và ứng xử văn minh',
          'Bán hàng không cần niêm yết giá',
          'Chỉ dùng tiền mặt',
          'Không cần giữ gìn vệ sinh chung',
        ],
        correctIndex: 0,
        explanation: 'Bác Hồ căn dặn người làm thương nghiệp phải thật thà, giữ chữ Tín, phục vụ nhân dân chu đáo và văn minh.',
      },
      {
        id: 'ctd-q3',
        question: 'Chợ Thủ Dầu Một nằm gần tuyến không gian công cộng ven sông nổi tiếng nào?',
        options: ['Công viên & Bến Bạch Đằng ven sông Sài Gòn', 'Sông Đồng Nai', 'Kênh Nhiêu Lộc', 'Sông Vàm Cỏ'],
        correctIndex: 0,
        explanation: 'Chợ Thủ nằm kề bên Công viên Bạch Đằng ven sông Sài Gòn — trục cảnh quan di sản đặc trưng của Thủ Dầu Một.',
      },
    ],
  },
  'site-bendo-bachdang': {
    qrCheckinCode: 'TDM-BBD-06',
    stampLabel: 'BẾN ĐÒ BẠCH ĐẰNG',
    stampColor: '#1D4ED8',
    missionSummary: 'Trải nghiệm không gian di sản ven sông Sài Gòn, phố đi bộ Bạch Đằng và hoạt động cộng đồng Xanh – Sạch – Đẹp.',
    questions: [
      {
        id: 'bbd-q1',
        question: 'Bến Đò & Công viên Bạch Đằng nằm bên dòng sông lịch sử nào?',
        options: ['Sông Sài Gòn', 'Sông Tiền', 'Sông Hậu', 'Sông Hương'],
        correctIndex: 0,
        explanation: 'Công viên và Phố đi bộ Bạch Đằng trải dọc bờ sông Sài Gòn thơ mộng, kết nối giao thương và văn hóa vùng Đông Nam Bộ.',
      },
      {
        id: 'bbd-q2',
        question: 'Hoạt động thiện nguyện nổi bật nào của phụ nữ và nhân dân khu phố ven sông Bạch Đằng lan tỏa tinh thần thương yêu đồng bào của Bác?',
        options: [
          'Bếp cơm nghĩa tình 0 đồng & 60 phút vì cộng đồng giữ bờ sông xanh sạch',
          'Đua thuyền tự phát',
          'Kinh doanh lấn chiếm vỉa hè',
          'Bỏ trống không gian công cộng',
        ],
        correctIndex: 0,
        explanation: 'Bếp cơm nghĩa tình 0 đồng và phong trào 60 phút vì cộng đồng là những điểm sáng an sinh – văn minh đô thị tại Phường Thủ Dầu Một.',
      },
      {
        id: 'bbd-q3',
        question: 'Lời dạy của Bác “Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người” nhắc nhở điều gì khi tham quan công viên ven sông?',
        options: [
          'Bảo vệ cây xanh, không xả rác xuống sông và giáo dục lối sống xanh cho thế hệ trẻ',
          'Chỉ trồng cây vào dịp Tết rồi bỏ mặc',
          'Không cần phân loại rác',
          'Chỉ là khẩu hiệu trang trí',
        ],
        correctIndex: 0,
        explanation: 'Giữ gìn cảnh quan xanh – sạch – đẹp là biểu hiện cụ thể nhất của nếp sống văn minh học tập theo Bác.',
      },
    ],
  },
  'site-khuluuniem-nguyensinhsac': {
    qrCheckinCode: 'TDM-NSS-07',
    stampLabel: 'LƯU NIỆM CỤ NGUYỄN SINH SẮC',
    stampColor: '#991B1B',
    missionSummary: 'Tìm hiểu sâu sắc tấm gương nhân cách, đạo đức và lòng yêu nước thương dân của Cụ Phó bảng Nguyễn Sinh Sắc.',
    questions: [
      {
        id: 'nss-q1',
        question: 'Cụ Phó bảng Nguyễn Sinh Sắc có mối quan hệ thiêng liêng như thế nào với Chủ tịch Hồ Chí Minh?',
        options: ['Thân sinh (cha ruột) của Chủ tịch Hồ Chí Minh', 'Thầy giáo tiểu học', 'Người bạn đồng hành ở Pháp', 'Chú ruột'],
        correctIndex: 0,
        explanation: 'Cụ Phó bảng Nguyễn Sinh Sắc (1862–1929) là thân sinh Chủ tịch Hồ Chí Minh — người đã hun đúc nhân cách yêu nước thương dân cho Bác ngay từ thuở nhỏ.',
      },
      {
        id: 'nss-q2',
        question: 'Khi sống tại Thủ Dầu Một (1923–1926), Cụ Nguyễn Sinh Sắc làm nghề gì để gần gũi và cứu giúp bà con nghèo?',
        options: ['Bốc thuốc Nam chữa bệnh miễn phí và dạy học', 'Kinh doanh đồn điền', 'Làm công chức thuộc địa', 'Buôn bán đường biển'],
        correctIndex: 0,
        explanation: 'Cụ sống giản dị, thanh cao, ngày ngày bốc thuốc cứu người nghèo và truyền ngọn lửa yêu nước cho nhân sĩ, thanh niên Đất Thủ.',
      },
      {
        id: 'nss-q3',
        question: 'Câu nói nổi tiếng thể hiện nhân cách thanh liêm của Cụ Phó bảng Nguyễn Sinh Sắc là gì?',
        options: [
          '“Quan trường thị nô lệ trung chi nô lệ” (Chốn quan trường là nô lệ trong những người nô lệ)',
          '“Phú quý sinh lễ nghĩa”',
          '“An cư lạc nghiệp”',
          '“Thương trường là chiến trường”',
        ],
        correctIndex: 0,
        explanation: 'Cụ Nguyễn Sinh Sắc khinh ghét danh lợi chốn quan trường thực dân, chọn cuộc đời thanh bạch gắn bó với nhân dân lao động.',
      },
    ],
  },
};

function buildDefaultQuestionsForSite(site: ThuDauMotHeritageSite): RedAddressQuizQuestion[] {
  const shortAddr = site.address || 'Phường Thủ Dầu Một, TP. Hồ Chí Minh';
  return [
    {
      id: `${site.id}-q1`,
      question: `Địa chỉ đỏ / Di sản "${site.name}" hiện tọa lạc tại khu vực nào?`,
      options: [shortAddr, 'Quận Hoàn Kiếm, Hà Nội', 'Thành phố Huế', 'Thành phố Cần Thơ'],
      correctIndex: 0,
      explanation: `${site.name} tọa lạc tại ${shortAddr} — điểm nhấn di sản tiêu biểu của vùng đất Thủ Dầu Một.`,
    },
    {
      id: `${site.id}-q2`,
      question: `Giá trị tiêu biểu nhất khi kết nối "${site.name}" vào Không gian Văn hóa Hồ Chí Minh tại địa phương là gì?`,
      options: [
        'Bảo tồn bản sắc văn hóa Đất Thủ, giáo dục truyền thống yêu nước và lan tỏa nếp sống nghĩa tình theo Bác',
        'Chỉ phục vụ mục đích thương mại đơn thuần',
        'Tách rời lịch sử địa phương khỏi giáo dục thế hệ trẻ',
        'Chỉ trưng bày một lần rồi đóng cửa',
      ],
      correctIndex: 0,
      explanation: `Theo Chỉ thị 21-CT/TU, mỗi di tích văn hóa – lịch sử tại địa phương là một “tọa độ sống” giúp tư tưởng Hồ Chí Minh thấm sâu vào cộng đồng.`,
    },
    {
      id: `${site.id}-q3`,
      question: 'Theo phương châm “6 Rõ” và Chỉ thị 07-CT/TW, sau khi tham quan địa chỉ đỏ, mỗi cán bộ/công dân nên làm gì?',
      options: [
        'Chuyển nhận thức thành ít nhất 01 việc làm cụ thể, thiết thực phục vụ gia đình và cộng đồng',
        'Chỉ lưu ảnh cá nhân mà không chia sẻ giá trị tốt đẹp',
        'Chờ đến đợt phát động năm sau mới thực hiện',
        'Không cần đóng góp ý kiến nâng cao chất lượng di tích',
      ],
      correctIndex: 0,
      explanation: 'Mục tiêu cốt lõi của Chỉ thị 07-CT/TW là chuyển mạnh từ “học tập” sang “thực hành thường xuyên, thực chất”.',
    },
  ];
}

export const RED_ADDRESS_CHALLENGES: RedAddressChallenge[] = THU_DAU_MOT_HERITAGE_SITES.map((site, idx) => {
  const custom = CUSTOM_SITE_QUIZZES[site.id];
  const codeSuffix = String(idx + 1).padStart(2, '0');
  return {
    siteId: site.id,
    site,
    qrCheckinCode: custom?.qrCheckinCode || `TDM-DS-${codeSuffix}`,
    gpsRadiusMeters: 250,
    stampLabel: custom?.stampLabel || site.name.slice(0, 28).toUpperCase(),
    stampColor: custom?.stampColor || (idx % 2 === 0 ? '#991B1B' : '#B45309'),
    missionSummary:
      custom?.missionSummary ||
      `Tham quan thực địa, tìm hiểu giá trị lịch sử – văn hóa tại ${site.name}, đánh giá trải nghiệm và hoàn thành 3 câu hỏi tìm hiểu.`,
    questions: custom?.questions || buildDefaultQuestionsForSite(site),
  };
});

export function getChallengeBySiteId(siteId: string): RedAddressChallenge | undefined {
  return RED_ADDRESS_CHALLENGES.find((c) => c.siteId === siteId);
}
