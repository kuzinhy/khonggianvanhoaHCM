/**
 * Dữ liệu Biên niên sử & Chuyên khảo Nghiên cứu sâu về Chủ tịch Hồ Chí Minh (1890 – Nay)
 * Đối chiếu chuẩn hóa từ:
 * - Hồ Chí Minh – Biên niên tiểu sử (10 tập, Viện Hồ Chí Minh và các lãnh tụ của Đảng, NXB Chính trị quốc gia Sự thật, 2016)
 * - Hồ Chí Minh Toàn tập (15 tập, NXB Chính trị quốc gia Sự thật, 2011)
 * - Bảo tàng Hồ Chí Minh & Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch
 *
 * Lưu ý hiệu năng: File này chỉ được import trong các view nghiên cứu lazy-loaded
 * (HcmTimeline30View, HcmBiographyChaptersView) để giữ bundle trang chủ gọn nhẹ.
 */

export interface DeepEraMonograph {
  eraId: number;
  code: string;
  period: string;
  title: string;
  subtitle: string;
  overview: string[];
  ideologicalBreakthrough: string;
  keyAliases: string[];
  majorWorksAndDocs: string[];
  studyObjectives: string[];
  primarySources: string;
}

export interface DeepChronicleEvent {
  id: string;
  eraId: number;
  year: number;
  date: string;
  title: string;
  location: string;
  imageUrl?: string;
  summary: string;
  context: string;
  deepAnalysis: string;
  significance: string;
  keyWorksOrDocs: string[];
  primaryQuote?: {
    text: string;
    source: string;
  };
  researchQuestions: string[];
  localConnection?: string;
  citation: string;
}

export interface DeepBioChapterSupplement {
  chapterId: string;
  linkedEraIds: number[];
  historicalTheme: string;
  keyAliases: string[];
  detailedSections: Array<{
    heading: string;
    content: string;
  }>;
  majorWorks: string[];
  coreQuote: {
    text: string;
    source: string;
  };
  studyQuestions: string[];
  citation: string;
}

export const DEEP_ERA_MONOGRAPHS_8: DeepEraMonograph[] = [
  {
    eraId: 1,
    code: 'TK 1',
    period: '1890 – 1911',
    title: 'Quê hương, gia đình, thời niên thiếu và hun đúc chí lớn cứu nước',
    subtitle: 'Từ Hoàng Trù – Làng Sen đến Kinh đô Huế, Trường Dục Thanh và Sài Gòn',
    overview: [
      'Giai đoạn 1890–1911 là thời kỳ hình thành nhân cách, phông văn hóa dân tộc và lòng yêu nước thương dân sâu sắc của Nguyễn Sinh Cung – Nguyễn Tất Thành. Sinh ra tại xứ Nghệ giàu truyền thống hiếu học và bất khuất, trong gia đình cụ Phó bảng Nguyễn Sinh Sắc thanh liêm, nhân hậu và bà Hoàng Thị Loan đảm đang, chịu thương chịu khó, Người sớm thấm nhuần tinh thần "thương người như thể thương thân" và đạo lý làm người của văn hóa Việt Nam.',
      'Những năm tháng sống tại Kinh đô Huế, chứng kiến cảnh nước mất nhà tan, nỗi thống khổ của người nông dân trong phong trào chống sưu thuế Trung Kỳ (1908) và thất bại của các phong trào yêu nước theo khuynh hướng phong kiến (Cần Vương) hay dân chủ tư sản (Đông Du, Duy Tân), chàng thanh niên Nguyễn Tất Thành đã nhận ra hạn chế lịch sử của các bậc tiền bối và nung nấu quyết tâm sang phương Tây tìm hiểu thực chất "Tự do, Bình đẳng, Bác ái" để cứu đồng bào.',
    ],
    ideologicalBreakthrough:
      'Khâm phục tinh thần yêu nước của Phan Bội Châu, Phan Châu Trinh, Hoàng Hoa Thám nhưng dứt khoát không đi theo lối mòn "đưa hổ cửa trước, rước beo cửa sau" hay "xin giặc rủ lòng thương"; xác lập tư duy độc lập, tự chủ ngay từ tuổi đôi mươi.',
    keyAliases: ['Nguyễn Sinh Cung (tên thuở nhỏ)', 'Nguyễn Tất Thành (tên từ năm 1901)'],
    majorWorksAndDocs: [
      'Những bài giảng Quốc ngữ, Hán văn và giáo dục lòng yêu nước tại Trường Dục Thanh (1910–1911)',
      'Tư liệu hồi ức về phong trào chống thuế Trung Kỳ năm 1908 tại Thừa Thiên Huế',
    ],
    studyObjectives: [
      'Phân tích cội nguồn văn hóa gia đình, quê hương Nghệ An và bối cảnh khủng hoảng đường lối cứu nước cuối thế kỷ XIX – đầu thế kỷ XX.',
      'Rút ra bài học về tinh thần hiếu học, lòng trắc ẩn với người lao động và bản lĩnh độc lập tư duy của tuổi trẻ.',
    ],
    primarySources: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1 (1890–1929), NXB Chính trị quốc gia Sự thật, 2016.',
  },
  {
    eraId: 2,
    code: 'TK 2',
    period: '1911 – 1920',
    title: 'Hành trình 10 năm bôn ba và bước ngoặt tìm thấy chủ nghĩa Mác – Lênin',
    subtitle: 'Từ Bến Nhà Rồng (1911) đến Yêu sách Versailles (1919) và Đại hội Tours (1920)',
    overview: [
      'Ngày 05/06/1911, với hai bàn tay trắng và ý chí sắt đá, anh Ba – Nguyễn Tất Thành rời Bến Nhà Rồng trên tàu Amiral Latouche-Tréville, mở đầu cuộc khảo sát thực tiễn vĩ đại qua Pháp, các thuộc địa châu Phi, Hoa Kỳ và Vương quốc Anh. Bằng chính lao động chân tay cực nhọc (phụ bếp, cào tuyết, đốt lò, rửa ảnh...), Người hòa mình vào đời sống giai cấp công nhân quốc tế và tận mắt thấy rằng ở đâu chủ nghĩa đế quốc cũng tàn bạo, ở đâu người lao động cũng là bạn.',
      'Tháng 6/1919, Bản Yêu sách 8 điểm gửi Hội nghị Versailles dưới tên gọi Nguyễn Ái Quốc vang lên như tiếng sấm giữa lòng Paris. Khi chứng kiến chủ nghĩa tư bản thực dân chà đạp quyền dân tộc tự quyết, Người đã gặp ánh sáng của thời đại khi đọc Sơ thảo Luận cương của V.I. Lênin (07/1920) và bỏ phiếu sáng lập Đảng Cộng sản Pháp tại Đại hội Tours (12/1920), giải quyết dứt điểm cuộc khủng hoảng đường lối cứu nước của dân tộc Việt Nam.',
    ],
    ideologicalBreakthrough:
      'Bước nhảy vọt về chất từ chủ nghĩa yêu nước chân chính đến chủ nghĩa cộng sản khoa học: khẳng định "Muốn cứu nước và giải phóng dân tộc không có con đường nào khác con đường cách mạng vô sản".',
    keyAliases: ['Văn Ba (Anh Ba)', 'Nguyễn Tất Thành', 'Nguyễn Ái Quốc (lần đầu xuất hiện 18/06/1919)'],
    majorWorksAndDocs: [
      'Bản Yêu sách của nhân dân An Nam (18/06/1919)',
      'Các bài báo đăng trên L’Humanité, Le Populaire (1919–1920)',
      'Bài phát biểu tại Đại hội Tours lần thứ XVIII Đảng Xã hội Pháp (26/12/1920)',
    ],
    studyObjectives: [
      'Hiểu rõ phương pháp "đi thực tế, tự lao động, tự khảo sát" để kiểm chứng lý luận bằng thực tiễn của Nguyễn Ái Quốc.',
      'Phân tích ý nghĩa lịch sử của sự kiện đọc Luận cương Lênin (7/1920) và Đại hội Tours (12/1920).',
    ],
    primarySources: 'Hồ Chí Minh Toàn tập, tập 1 (1912–1924), NXB CTQG Sự thật, 2011; Biên niên tiểu sử, tập 1.',
  },
  {
    eraId: 3,
    code: 'TK 3',
    period: '1921 – 1930',
    title: 'Hoạt động quốc tế, truyền bá lý luận và sáng lập Đảng Cộng sản Việt Nam',
    subtitle: 'Từ Paris, Moskva, Quảng Châu, Xiêm đến Hội nghị hợp nhất 03/02/1930',
    overview: [
      'Sau khi tìm thấy con đường cứu nước, Nguyễn Ái Quốc bước vào một thập kỷ hoạt động lý luận, báo chí và tổ chức sôi nổi chưa từng có tại Pháp, Liên Xô, Trung Quốc và Xiêm (Thái Lan). Người sáng lập Hội Liên hiệp thuộc địa (1921), chủ bút báo Le Paria (1922), viết kiệt tác chính luận Bản án chế độ thực dân Pháp (1925), sang Moskva dự Đại hội V Quốc tế Cộng sản (1924) để bảo vệ vị trí chủ động của cách mạng thuộc địa.',
      'Trở về Quảng Châu (11/1924), Người thành lập Hội Việt Nam Cách mạng Thanh niên (06/1925), ra báo Thanh niên (21/06/1925), trực tiếp mở lớp huấn luyện và biên soạn Đường Kách mệnh (1927) đào tạo đội ngũ cán bộ nòng cốt cho trong nước. Đỉnh cao là Hội nghị hợp nhất tại Hương Cảng (đầu năm 1930) thành lập Đảng Cộng sản Việt Nam cùng Cương lĩnh chính trị đầu tiên mang tầm vóc thời đại.',
    ],
    ideologicalBreakthrough:
      'Sáng tạo lý luận kết hợp nhuần nhuyễn chủ nghĩa Mác – Lênin với phong trào công nhân và phong trào yêu nước Việt Nam; hình thành luận điểm độc lập dân tộc gắn liền với chủ nghĩa xã hội và 23 điều tư cách người cách mạng.',
    keyAliases: ['Nguyễn Ái Quốc', 'Lý Thụy (Quảng Châu)', 'Vương (Vương Đạt Nhân)', 'Thầu Chín (tại Xiêm)'],
    majorWorksAndDocs: [
      'Báo Le Paria – Người cùng khổ (1922–1926) và Báo Thanh niên (từ 21/06/1925)',
      'Bản án chế độ thực dân Pháp (1925)',
      'Đường Kách mệnh (1927 – Bảo vật Quốc gia)',
      'Chánh cương vắn tắt, Sách lược vắn tắt của Đảng (02/1930)',
    ],
    studyObjectives: [
      'Nghiên cứu sự chuẩn bị toàn diện 3 mặt (chính trị, tư tưởng, tổ chức) cho sự ra đời của Đảng Cộng sản Việt Nam.',
      'Vận dụng "23 điều tư cách một người cách mệnh" trong Đường Kách mệnh vào tu dưỡng đạo đức cán bộ hiện nay.',
    ],
    primarySources: 'Hồ Chí Minh Toàn tập, tập 1, 2 và 3 (NXB CTQG Sự thật, 2011); Biên niên tiểu sử, tập 1–2.',
  },
  {
    eraId: 4,
    code: 'TK 4',
    period: '1930 – 1941',
    title: 'Kiên định vượt qua thử thách quốc tế và chuẩn bị thời cơ trở về Tổ quốc',
    subtitle: 'Vụ án Tống Văn Sơ (Hồng Kông), Trường Quốc tế Lênin (Moskva) và hành trình về biên giới',
    overview: [
      'Đây là giai đoạn đầy cam go nhưng tỏa sáng bản lĩnh kiên trung và tầm nhìn chiến lược của Nguyễn Ái Quốc. Sau khi Đảng ra đời và lãnh đạo cao trào Xô viết Nghệ – Tĩnh (1930–1931), thực dân Pháp lùng sục truy nã gắt gao và kết án tử hình vắng mặt đối với Người. Ngày 06/06/1931, Người bị bắt tại Hồng Kông dưới tên Tống Văn Sơ, trải qua gần hai năm đấu tranh pháp lý nghẹt thở với sự giúp đỡ nghĩa tình của luật sư Francis Henry Loseby để thoát khỏi âm mưu dẫn độ về Đông Dương.',
      'Trở lại Liên Xô (1934–1938), Người theo học Trường Quốc tế Lênin, làm nghiên cứu sinh tại Viện Nghiên cứu các vấn đề dân tộc và thuộc địa, dự Đại hội VII Quốc tế Cộng sản (1935) — nơi tư tưởng Mặt trận nhân dân rộng rãi chống phát xít đã khẳng định tính đúng đắn sâu sắc trong Cương lĩnh đầu tiên năm 1930 của Người. Cuối năm 1938, nhận rõ chiến tranh thế giới sắp bùng nổ, Người chủ động xin rời Moskva về Trung Quốc để kịp thời bắt liên lạc với Trung ương Đảng và trở về trực tiếp lãnh đạo cách mạng Việt Nam.',
    ],
    ideologicalBreakthrough:
      'Kiên định nguyên tắc đặt lợi ích giải phóng dân tộc và khối đại đoàn kết toàn dân lên hàng đầu giữa những biến động lý luận phức tạp của phong trào cộng sản quốc tế; chủ động nắm bắt thời cơ Chiến tranh thế giới thứ hai.',
    keyAliases: ['Tống Văn Sơ (tại Hồng Kông)', 'Lin / Lâm (tại Liên Xô)', 'Hồ Quang (khi về Trung Quốc 1938–1940)'],
    majorWorksAndDocs: [
      'Báo cáo gửi Quốc tế Cộng sản về phong trào Xô viết Nghệ – Tĩnh (1930–1931)',
      'Các bài viết ký tên P.C. Lin trên tạp chí Inprekorr và báo Tiếng nói chúng ta (1938–1939)',
      'Tài liệu huấn luyện cán bộ "Con đường giải phóng" tại biên giới Việt – Trung (1940–1941)',
    ],
    studyObjectives: [
      'Học tập bản lĩnh chính trị kiên định, không dao động trước nghịch cảnh và sự hiểu lầm nhất thời.',
      'Nghiên cứu nghệ thuật đấu tranh pháp lý, ngoại giao nhân dân trong vụ án Tống Văn Sơ (1931–1933).',
    ],
    primarySources: 'Hồ Chí Minh Toàn tập, tập 3 (1930–1945); Hồ Chí Minh – Biên niên tiểu sử, tập 2 (1930–1945).',
  },
  {
    eraId: 5,
    code: 'TK 5',
    period: '1941 – 1945',
    title: 'Trở về Tổ quốc, xây dựng Mặt trận Việt Minh và lãnh đạo Cách mạng Tháng Tám',
    subtitle: 'Từ cột mốc 108 Pác Bó, Hội nghị Trung ương VIII đến Tân Trào và Tổng khởi nghĩa 1945',
    overview: [
      'Ngày 28/01/1941 (mùng 2 Tết Tân Tỵ), sau đúng 30 năm xa Tổ quốc, Nguyễn Ái Quốc vượt cột mốc 108 trở về Pác Bó (Cao Bằng), trực tiếp chèo lái con thuyền cách mạng Việt Nam. Tại Hội nghị Trung ương VIII (05/1941), Người hoàn chỉnh sự chuyển hướng chiến lược lịch sử: đặt nhiệm vụ giải phóng dân tộc lên trên hết, thành lập Mặt trận Việt Minh (19/05/1941), xây dựng căn cứ địa, phát triển lực lượng chính trị và vũ trang.',
      'Dù bị chính quyền Tưởng Giới Thạch bắt giam hơn 13 tháng qua gần 30 nhà lao ở Quảng Tây (1942–1943) — nơi ra đời kiệt tác Nhật ký trong tù — ngay khi trở về nước, Người đã chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (22/12/1944), dời đại bản doanh về Tân Trào (05/1945) và chớp đúng "thời cơ nghìn năm có một" khi phát xít Nhật đầu hàng (08/1945) để lãnh đạo toàn dân Tổng khởi nghĩa giành chính quyền chỉ trong vòng 15 ngày.',
    ],
    ideologicalBreakthrough:
      'Nghệ thuật tạo thời cơ, đón thời cơ và chớp thời cơ khởi nghĩa toàn dân bằng sức mạnh tự lực cánh sinh ("đem sức ta mà tự giải phóng cho ta"); kết hợp chặt chẽ đấu tranh chính trị với lực lượng vũ trang nhân dân.',
    keyAliases: ['Già Thu (tại Pác Bó)', 'Hồ Chí Minh (chính thức dùng từ tháng 8/1942)', 'Ông Ké (tại Cao Bằng, Tuyên Quang)'],
    majorWorksAndDocs: [
      'Nghị quyết Hội nghị Trung ương VIII & Kính cáo đồng bào (05–06/1941)',
      'Diễn ca Lịch sử nước ta (02/1942) & Báo Việt Nam Độc lập (từ 01/08/1941)',
      'Ngục trung nhật ký – Nhật ký trong tù (1942–1943 – Bảo vật Quốc gia)',
      'Chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (22/12/1944)',
      'Thư kêu gọi Tổng khởi nghĩa (18/08/1945)',
    ],
    studyObjectives: [
      'Nắm vững bước chuyển hướng chiến lược của Hội nghị Trung ương VIII (05/1941) và sức mạnh đại đoàn kết Việt Minh.',
      'Cảm nhận chiều sâu nhân văn, tinh thần thép và ý chí lạc quan cách mạng trong tập thơ Nhật ký trong tù.',
    ],
    primarySources: 'Hồ Chí Minh Toàn tập, tập 3 (1930–1945); Biên niên tiểu sử, tập 2 (1930–1945).',
  },
  {
    eraId: 6,
    code: 'TK 6',
    period: '1945 – 1954',
    title: 'Khai sinh nước Việt Nam mới, xây dựng chính quyền và kháng chiến chống Pháp thắng lợi',
    subtitle: 'Từ Tuyên ngôn Độc lập 02/09/1945, Tổng tuyển cử 1946 đến Chiến thắng Điện Biên Phủ 1954',
    overview: [
      'Ngày 02/09/1945, tại Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa — Nhà nước công nông đầu tiên ở Đông Nam Á. Trong tình thế "ngàn cân treo sợi tóc" (giặc đói, giặc dốt, ngân khố trống rỗng, thù trong giặc ngoài), Người lãnh đạo tổ chức Tổng tuyển cử đầu tiên (06/01/1946), xây dựng Hiến pháp 1946 và vận dụng sách lược ngoại giao "Dĩ bất biến, ứng vạn biến" (Hiệp định Sơ bộ 06/03/1946, Tạm ước 14/09/1946) để bảo vệ nền độc lập.',
      'Khi thực dân Pháp bội ước gây hấn, Người phát đi Lời kêu gọi Toàn quốc kháng chiến (19/12/1946), lãnh đạo đường lối kháng chiến "toàn dân, toàn diện, trường kỳ, tự lực cánh sinh". Xuyên suốt 9 năm kháng chiến tại Chiến khu Việt Bắc, Người vừa trực tiếp ra mặt trận (Chiến dịch Biên giới 1950), vừa viết những tác phẩm nền tảng về xây dựng Đảng và dân vận (Đời sống mới, Sửa đổi lối làm việc, Thi đua ái quốc, Dân vận), đưa cuộc kháng chiến đi tới đỉnh cao Chiến thắng Điện Biên Phủ (07/05/1954).',
    ],
    ideologicalBreakthrough:
      'Xây dựng mô hình Nhà nước pháp quyền nhân văn "của dân, do dân, vì dân"; tư tưởng kháng chiến toàn dân, chiến tranh nhân dân; nghệ thuật ngoại giao "Dĩ bất biến, ứng vạn biến" và lý luận công tác dân vận, thi đua ái quốc.',
    keyAliases: ['Chủ tịch Hồ Chí Minh', 'Tân Sinh (Đời sống mới)', 'X.Y.Z (Sửa đổi lối làm việc, Dân vận)', 'C.B (trên báo Nhân Dân)'],
    majorWorksAndDocs: [
      'Tuyên ngôn Độc lập (02/09/1945)',
      'Lời kêu gọi Toàn quốc kháng chiến (19/12/1946 – Bảo vật Quốc gia)',
      'Đời sống mới (03/1947) & Sửa đổi lối làm việc (10/1947)',
      'Lời kêu gọi Thi đua ái quốc (11/06/1948) & Bài báo Dân vận (15/10/1949)',
      'Báo cáo Chính trị tại Đại hội đại biểu toàn quốc lần thứ II của Đảng (02/1951)',
    ],
    studyObjectives: [
      'Phân tích tư tưởng pháp quyền, quyền con người và quyền dân tộc trong Tuyên ngôn Độc lập 1945 và Hiến pháp 1946.',
      'Vận dụng bài học "Dân vận" (1949), "Sửa đổi lối làm việc" (1947) và "Thi đua ái quốc" (1948) vào công tác cải cách hành chính, phục vụ nhân dân tại cơ sở.',
    ],
    primarySources: 'Hồ Chí Minh Toàn tập, tập 4–8 (NXB CTQG Sự thật, 2011); Biên niên tiểu sử, tập 3–5.',
  },
  {
    eraId: 7,
    code: 'TK 7',
    period: '1954 – 1969',
    title: 'Xây dựng CNXH ở miền Bắc, đấu tranh thống nhất đất nước và Di chúc lịch sử',
    subtitle: 'Nhà sàn Phủ Chủ tịch, chân lý "Không có gì quý hơn độc lập, tự do" và Di chúc 1969',
    overview: [
      'Mười lăm năm cuối đời là giai đoạn rực rỡ nhất về tầm vóc tư tưởng, đạo đức và phong cách của Chủ tịch Hồ Chí Minh. Trở về Thủ đô Hà Nội (10/1954), Người lãnh đạo đồng thời hai nhiệm vụ chiến lược của Đại hội III (1960): xây dựng miền Bắc xã hội chủ nghĩa làm hậu phương lớn vững chắc và chi viện giải phóng miền Nam thống nhất Tổ quốc. Từ chối ở dinh thự toàn quyền sang trọng, Người chọn sống và làm việc giản dị tại Nhà sàn gỗ (từ 05/1958), đi thực tế hàng trăm lượt xuống cơ sở, nhà máy, hợp tác xã, trường học.',
      'Khi đế quốc Mỹ leo thang đánh phá miền Bắc, tiếng nói của Bác ngày 17/07/1966 — "Không có gì quý hơn độc lập, tự do" — trở thành lời hiệu triệu của cả dân tộc và lương tri nhân loại. Từ tháng 5/1965 đến tháng 5/1969, Người lặng lẽ soạn thảo Bản Di chúc thiêng liêng, đồng thời viết bài "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân" (03/02/1969) căn dặn công tác xây dựng Đảng cầm quyền trước khi đi xa đúng ngày Quốc khánh 02/09/1969.',
    ],
    ideologicalBreakthrough:
      'Hoàn thiện hệ thống lý luận về xây dựng Đảng cầm quyền trong sạch, vững mạnh; đạo đức cách mạng "Cần, Kiệm, Liêm, Chính, Chí công vô tư"; chiến lược "trồng người" và tầm nhìn tái thiết đất nước "đàng hoàng hơn, to đẹp hơn" trong Di chúc.',
    keyAliases: ['Chủ tịch Hồ Chí Minh', 'Trần Lực (Đạo đức cách mạng 1958)', 'T.L (Nâng cao đạo đức cách mạng 1969)', 'Chiến Sĩ'],
    majorWorksAndDocs: [
      'Đạo đức cách mạng (12/1958) & Bài viết Tết trồng cây (28/11/1959)',
      'Thư gửi thiếu niên, nhi đồng nhân kỷ niệm 20 năm thành lập Đội – 5 Điều Bác Hồ dạy (15/05/1961)',
      'Lời kêu gọi đồng bào và chiến sĩ cả nước (17/07/1966 – Bảo vật Quốc gia)',
      'Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân (03/02/1969)',
      'Bản Di chúc của Chủ tịch Hồ Chí Minh (1965–1969 – Bảo vật Quốc gia)',
    ],
    studyObjectives: [
      'Nghiên cứu toàn diện giá trị lý luận và thực tiễn của Bản Di chúc (về Đảng, đoàn viên thanh niên, nhân dân lao động, phong trào cộng sản quốc tế và việc riêng).',
      'Soi chiếu cảnh báo chống chủ nghĩa cá nhân (03/02/1969) gắn với Quy định 144-QĐ/TW trong sinh hoạt chi bộ hiện nay.',
    ],
    primarySources: 'Hồ Chí Minh Toàn tập, tập 9–15 (NXB CTQG Sự thật, 2011); Biên niên tiểu sử, tập 6–10.',
  },
  {
    eraId: 8,
    code: 'TK 8',
    period: '1969 – Nay',
    title: 'Di sản Hồ Chí Minh bất hủ – Từ tôn vinh UNESCO đến Không gian Văn hóa Hồ Chí Minh',
    subtitle: 'Đại thắng 1975, Nghị quyết UNESCO 24C/18.65 (1987), Quy định 144-QĐ/TW và Kế hoạch 157/KH-UBND',
    overview: [
      'Chủ tịch Hồ Chí Minh đã đi xa nhưng tư tưởng, đạo đức, phương pháp và phong cách của Người vẫn sống mãi trong sự nghiệp cách mạng Việt Nam và lòng kính trọng của bạn bè năm châu. Thực hiện trọn vẹn 5 lời thề thiêng liêng trước anh linh Người, quân và dân ta làm nên Đại thắng Mùa Xuân 30/04/1975 (Chiến dịch Hồ Chí Minh lịch sử), thống nhất non sông; ngày 02/07/1976, Quốc hội trân trọng đặt tên thành phố mang tên Bác — Thành phố Hồ Chí Minh.',
      'Năm 1987, UNESCO ban hành Nghị quyết 24C/18.65 tôn vinh Người là "Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam". Trong kỷ nguyên mới 2024–2026, Đảng và Nhà nước tiếp tục ban hành Quy định 144-QĐ/TW (09/05/2024), Chỉ thị 07-CT/TW (13/07/2026) và UBND TP. Hồ Chí Minh triển khai Kế hoạch 157/KH-UBND (24/04/2026) xây dựng "Không gian Văn hóa Hồ Chí Minh" lan tỏa sâu rộng trên cả không gian vật thể, phi vật thể và không gian số tại từng khu phố, trường học, cơ quan trên địa bàn Phường Thủ Dầu Một, TP. Hồ Chí Minh.',
    ],
    ideologicalBreakthrough:
      'Biến di sản văn hóa – tư tưởng Hồ Chí Minh thành sức mạnh nội sinh, chuẩn mực đạo đức công vụ (Quy định 144-QĐ/TW) và hệ sinh thái học tập suốt đời trên nền tảng số, gắn liền với đời sống thường nhật của người dân.',
    keyAliases: ['Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất (UNESCO 1987)', 'Bác Hồ kính yêu'],
    majorWorksAndDocs: [
      'Nghị quyết 24C/18.65 của Đại hội đồng UNESCO khóa 24 (1987)',
      'Quyết định 1426/QĐ-TTg (01/10/2012) công nhận 05 Bảo vật Quốc gia của Chủ tịch Hồ Chí Minh',
      'Kết luận 01-KL/TW (18/05/2021) & Quy định 144-QĐ/TW (09/05/2024) của Bộ Chính trị',
      'Kế hoạch 157/KH-UBND TP.HCM (24/04/2026) & Chỉ thị 07-CT/TW (13/07/2026)',
    ],
    studyObjectives: [
      'Hiểu rõ giá trị phổ quát mang tầm nhân loại của tư tưởng, văn hóa Hồ Chí Minh theo Nghị quyết UNESCO 24C/18.65.',
      'Liên hệ thực tiễn việc xây dựng Không gian Văn hóa Hồ Chí Minh chất lượng, thực chất tại Phường Thủ Dầu Một, TP. Hồ Chí Minh.',
    ],
    primarySources: 'Văn kiện Đảng toàn tập; Nghị quyết UNESCO 24C/18.65; Kế hoạch 157/KH-UBND TP.HCM (2026).',
  },
];

export const DEEP_CHRONICLE_EVENTS_60: DeepChronicleEvent[] = [
  // ======================== THỜI KỲ 1: 1890 – 1911 (7 MỐC) ========================
  {
    id: 'ev01',
    eraId: 1,
    year: 1890,
    date: '19/05/1890',
    title: 'Chủ tịch Hồ Chí Minh ra đời tại làng Hoàng Trù (Làng Chùa)',
    location: 'Làng Hoàng Trù, xã Chung Cự, huyện Nam Đàn, tỉnh Nghệ An',
    imageUrl: '/assets/hcm-space/relic_lang_sen.jpg',
    summary:
      'Nguyễn Sinh Cung cất tiếng khóc chào đời tại quê ngoại Hoàng Trù trong gia đình nhà nho yêu nước Nguyễn Sinh Sắc và bà Hoàng Thị Loan.',
    context:
      'Đất nước bị thực dân Pháp đặt ách đô hộ, phong trào Cần Vương và các cuộc khởi nghĩa chống Pháp của sĩ phu, nông dân xứ Nghệ diễn ra sôi sục nhưng lần lượt bị đàn áp đẫm máu.',
    deepAnalysis:
      'Sinh ra trên mảnh đất Nam Đàn "địa linh nhân kiệt", Nguyễn Sinh Cung là con thứ ba của cụ Nguyễn Sinh Sắc (đỗ Phó bảng năm 1901) và bà Hoàng Thị Loan. Ngay từ nôi thơ ấu, những điệu ví, giặm xứ Nghệ bên khung cửi của mẹ, những câu chuyện lịch sử chống ngoại xâm của bà ngoại và cốt cách thanh cao, trọng nghĩa, thương dân của người cha đã thẩm thấu vào tâm hồn cậu bé Cung, tạo nên nền tảng văn hóa Việt Nam sâu bền suốt cuộc đời.',
    significance:
      'Khởi nguồn cuộc đời vĩ đại cống hiến trọn vẹn cho sự nghiệp giải phóng dân tộc Việt Nam, giải phóng giai cấp và giải phóng con người.',
    keyWorksOrDocs: ['Khu di tích Quốc gia đặc biệt Kim Liên (Hoàng Trù – Làng Sen)'],
    primaryQuote: {
      text: 'Đất Nghệ An giàu truyền thống yêu nước và cách mạng, đã nuôi dưỡng trong tôi tình thương sâu nặng đối với đồng bào lao khổ.',
      source: 'Tổng hợp tư liệu Khu Di tích Kim Liên & Hồ Chí Minh – Biên niên tiểu sử, tập 1',
    },
    researchQuestions: [
      'Truyền thống gia đình cụ Phó bảng Nguyễn Sinh Sắc và bà Hoàng Thị Loan đã ảnh hưởng như thế nào đến phong cách sống giản dị, trọng dân của Chủ tịch Hồ Chí Minh?',
      'Vì sao văn hóa dân gian xứ Nghệ lại trở thành mạch nguồn nhân văn xuyên suốt trong thơ văn Hồ Chí Minh?',
    ],
    localConnection:
      'Cụ Phó bảng Nguyễn Sinh Sắc từng có những năm tháng gắn bó sâu nặng với vùng đất Nam Bộ – Thủ Dầu Một (Chùa Hội Khánh, 1923–1926), nơi cụ dạy học, bốc thuốc cứu dân và truyền bá tư tưởng yêu nước.',
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1 (1890–1929), NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev02',
    eraId: 1,
    year: 1895,
    date: '1895 – 1901',
    title: 'Theo gia đình vào Kinh đô Huế lần thứ nhất và nỗi đau mất mẹ Hoàng Thị Loan',
    location: 'Thành nội Huế, Thừa Thiên Huế',
    imageUrl: '/assets/hcm-space/hoasen.png',
    summary:
      'Nguyễn Sinh Cung lần đầu vượt đèo Ngang vào Huế cùng cha mẹ và anh trai Nguyễn Sinh Khiêm; ngày 10/02/1901, mẹ Hoàng Thị Loan qua đời khi cậu mới 11 tuổi.',
    context:
      'Cụ Nguyễn Sinh Sắc vào Huế học trường Quốc Tử Giám chuẩn bị thi Hội. Gia đình sống thanh bần trong căn nhà nhỏ ở đường Mai Thúc Loan, bà Hoàng Thị Loan dệt vải nuôi chồng học và chăm lo các con.',
    deepAnalysis:
      'Năm năm sống ở Kinh đô Huế giúp cậu bé Cung mở rộng tầm mắt trước sự tương phản gay gắt giữa lối sống xa hoa của quan lại thực dân – phong kiến với cảnh lam lũ của người dân lao động. Đầu năm 1901 (22 tháng Chạp năm Canh Tý), giữa lúc cụ Sắc đang coi thi ở Thanh Hóa, bà Hoàng Thị Loan lâm bệnh nặng và qua đời sau khi sinh em bé Nguyễn Sinh Xin. Cậu bé Cung 11 tuổi đã tự tay chăm sóc mẹ lúc lâm chung và bế em đi xin sữa khắp xóm — biến cố sớm tôi luyện bản lĩnh, lòng hiếu thảo và tình thương sâu sắc với người nghèo khổ.',
    significance:
      'Thử thách nghiệt ngã đầu đời rèn giũa nghị lực phi thường, đức tính tự lập và lòng trắc ẩn sâu sắc của Nguyễn Sinh Cung.',
    keyWorksOrDocs: ['Di tích lưu niệm Chủ tịch Hồ Chí Minh tại số 112 Mai Thúc Loan (Huế)'],
    researchQuestions: [
      'Hoàn cảnh khó khăn của gia đình tại Huế (1895–1901) đã tác động ra sao đến ý thức về nỗi khổ của người lao động trong nhận thức tuổi thơ của Bác?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1, NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev03',
    eraId: 1,
    year: 1901,
    date: '1901 – 1906',
    title: 'Trở về Làng Sen, lễ vào làng mang tên Nguyễn Tất Thành và tiếp xúc sĩ phu yêu nước',
    location: 'Làng Sen (Kim Liên), Nam Đàn, Nghệ An',
    imageUrl: '/assets/hcm-space/relic_lang_sen.jpg',
    summary:
      'Cụ Nguyễn Sinh Sắc đỗ Phó bảng (1901), cả nhà về sống tại Làng Sen; cậu bé Cung làm lễ vào làng lấy tên Nguyễn Tất Thành và được nghe nhiều sĩ phu yêu nước đàm đạo việc nước.',
    context:
      'Đầu thế kỷ XX, phong trào Đông Du của cụ Phan Bội Châu và phong trào Duy Tân của cụ Phan Châu Trinh dấy lên mạnh mẽ, thu hút sự quan tâm lớn của giới trí thức yêu nước xứ Nghệ.',
    deepAnalysis:
      'Tại ngôi nhà tranh năm gian ở Làng Sen do dân làng chung tay dựng mừng cụ Phó bảng, Nguyễn Tất Thành học chữ Hán với các thầy Hoàng Phan Quỳnh, Vương Thúc Quý và học thêm tiếng Pháp tại trường Tiểu học Pháp – bản xứ Vinh. Trong những buổi cụ Sắc tiếp đón các sĩ phu như Phan Bội Châu, Vương Thúc Quý, Đặng Thái Thân..., Nguyễn Tất Thành chăm chú lắng nghe chuyện thời cuộc, khâm phục chí khí cứu nước của các bậc tiền bối nhưng cũng sớm băn khoăn về tính khả thi của con đường trông cậy vào ngoại bang.',
    significance:
      'Giai đoạn chuyển giao từ tri thức Hán học truyền thống sang tiếp nhận tư tưởng canh tân, bắt đầu hình thành nhãn quan phê phán độc lập trước các khuynh hướng cứu nước đương thời.',
    keyWorksOrDocs: ['Ngôi nhà cụ Phó bảng Nguyễn Sinh Sắc tại Làng Sen (Kim Liên)'],
    researchQuestions: [
      'Cụ Phó bảng Nguyễn Sinh Sắc đặt tên "Nguyễn Tất Thành" gửi gắm kỳ vọng gì, và môi trường Làng Sen đã hun đúc tinh thần yêu nước của Người ra sao?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1, NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev04',
    eraId: 1,
    year: 1908,
    date: '1906 – 1909',
    title: 'Học Trường Pháp – Việt Đông Ba, Quốc học Huế và tham gia phong trào chống thuế Trung Kỳ (1908)',
    location: 'Huế, Thừa Thiên Huế',
    imageUrl: '/assets/hcm-space/card-cuoc-doi.jpg',
    summary:
      'Theo cha vào Huế lần thứ hai, học Trường Tiểu học Pháp – Việt Đông Ba rồi Trường Quốc học Huế; tháng 4/1908 làm phiên dịch cho đoàn nông dân Thừa Thiên biểu tình chống sưu thuế.',
    context:
      'Chính quyền thực dân tăng thuế nặng nề khiến đời sống nông dân Trung Kỳ cùng cực; cao trào chống thuế năm 1908 nổ ra từ Quảng Nam lan rộng ra Thừa Thiên Huế và nhiều tỉnh miền Trung.',
    deepAnalysis:
      'Học tại Trường Quốc học Huế — ngôi trường nổi tiếng đương thời — Nguyễn Tất Thành vừa xuất sắc trong học tập, vừa hăng hái đọc Tân thư và tìm hiểu khẩu hiệu "Tự do – Bình đẳng – Bác ái" của nước Pháp. Tháng 4/1908, khi hàng nghìn nông dân Thừa Thiên kéo đến Tòa Khâm sứ Trung Kỳ đòi giảm sưu thuế, anh học sinh Nguyễn Tất Thành đã trực tiếp làm thông dịch viên trình bày nguyện vọng của đồng bào trước viên Khâm sứ Pháp và tận mắt chứng kiến lính Pháp xả súng, dùng báng súng đàn áp người dân tay không. Sự kiện này khiến Người bị mật thám theo dõi và sau đó buộc phải rời trường Quốc học.',
    significance:
      'Lần đầu tiên tham gia trực tiếp vào cuộc đấu tranh chính trị của quần chúng nhân dân; phơi bày sự giả dối giữa lý tưởng "khai hóa" trên sách vở với thực tế tàn bạo của chủ nghĩa thực dân.',
    keyWorksOrDocs: ['Trường Quốc học Huế (Di tích Quốc gia đặc biệt)'],
    primaryQuote: {
      text: 'Khi tôi độ mười ba tuổi, lần đầu tiên tôi được nghe ba chữ Pháp: Tự do, Bình đẳng, Bác ái... Thế là tôi muốn làm quen với nền văn minh Pháp, muốn tìm xem những gì ẩn giấu đằng sau những chữ ấy.',
      source: 'Hồ Chí Minh Toàn tập, tập 1, NXB Chính trị quốc gia Sự thật, 2011',
    },
    researchQuestions: [
      'Vì sao sự kiện tham gia phiên dịch cho nông dân chống thuế năm 1908 tại Huế được coi là bước ngoặt quan trọng trong nhận thức chính trị của Nguyễn Tất Thành?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 1; Hồ Chí Minh – Biên niên tiểu sử, tập 1.',
  },
  {
    id: 'ev05',
    eraId: 1,
    year: 1909,
    date: '06/1909 – 08/1910',
    title: 'Vào Bình Định cùng cha và quyết tâm xuôi Nam tìm hướng đi mới',
    location: 'Bình Khê (Tây Sơn) và Quy Nhơn, Bình Định',
    imageUrl: '/assets/hcm-space/hoasen.png',
    summary:
      'Cùng cụ Phó bảng Nguyễn Sinh Sắc vào huyện Bình Khê (Bình Định); chứng kiến nỗi oan ức của dân nghèo và việc cha bị triều đình Huế cách chức Tri huyện vì bênh vực người dân.',
    context:
      'Cụ Nguyễn Sinh Sắc được bổ làm Tri huyện Bình Khê (06/1909) nhưng luôn đứng về phía dân nghèo, chống lại cường hào ác bá và bị thực dân – triều đình cách chức đầu năm 1910.',
    deepAnalysis:
      'Trong thời gian ở Quy Nhơn và Bình Khê, Nguyễn Tất Thành tiếp tục trau dồi tiếng Pháp với thầy Phạm Ngọc Thọ và chứng kiến trực tiếp tinh thần "Quan trường thị nô lệ trung chi nô lệ, hựu nô lệ yên" (Quan trường là nô lệ trong đám nô lệ, lại càng nô lệ hơn) mà cha từng răn dạy. Cuộc chia tay cha tại Quy Nhơn (1910) mang đậm ý nghĩa thiêng liêng: hai cha con cùng chung nỗi đau mất nước nhưng người con trai đã chọn con đường đi vào phía Nam để mở cánh cửa ra thế giới tìm phương cứu nước mới.',
    significance:
      'Khẳng định dứt khoát việc đoạn tuyệt với con đường khoa cử, quan trường phong kiến để dấn thân vào sự nghiệp cứu nước cứu dân.',
    keyWorksOrDocs: ['Khu di tích Huyện đường Bình Khê (Tây Sơn, Bình Định)'],
    researchQuestions: [
      'Câu nói của cụ Nguyễn Sinh Sắc về "quan trường" và cách hành xử của cụ tại Bình Khê đã góp phần hình thành phẩm chất "cần, kiệm, liêm, chính" của Bác như thế nào?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1, NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev06',
    eraId: 1,
    year: 1910,
    date: '09/1910 – 02/1911',
    title: 'Dạy học tại Trường Dục Thanh (Phan Thiết)',
    location: 'Trường Dục Thanh, Phan Thiết, Bình Thuận',
    imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
    summary:
      'Thầy giáo trẻ Nguyễn Tất Thành giảng dạy chữ Quốc ngữ, Hán văn, thể dục và hun đúc lòng yêu nước cho học trò tại ngôi trường của các sĩ phu Duy Tân.',
    context:
      'Trường Dục Thanh do các sĩ phu yêu nước (con trai cụ Nguyễn Thông) sáng lập năm 1907 hưởng ứng phong trào Duy Tân nhằm nâng cao dân trí, chấn hưng dân khí.',
    deepAnalysis:
      'Được cụ Trương Gia Mô giới thiệu, thầy giáo Nguyễn Tất Thành sống giản dị trong căn nhà Ngư, hết lòng thương yêu học trò. Trong các bài giảng, thầy không chỉ truyền thụ kiến thức Quốc ngữ, Hán văn, tiếng Pháp sơ cấp và rèn luyện thể chất mà còn đưa học sinh ra biển Thương Chánh, đọc thơ yêu nước, khơi dậy lòng tự hào dân tộc và tinh thần thương yêu người lao động. Sáu tháng dạy học tại Dục Thanh là khoảng thời gian sâu lắng, nơi Người tích lũy thêm trải nghiệm thực tiễn giáo dục và hoàn thiện quyết tâm đi xa.',
    significance:
      'Để lại dấu ấn mẫu mực của một nhà giáo trẻ giàu tâm huyết, đặt nền tảng cho tư tưởng giáo dục gắn với yêu nước và thực hành suốt đời của Hồ Chí Minh.',
    keyWorksOrDocs: ['Khu di tích Trường Dục Thanh và Bảo tàng Hồ Chí Minh – Chi nhánh Bình Thuận'],
    researchQuestions: [
      'Phương pháp giáo dục của thầy giáo Nguyễn Tất Thành tại Trường Dục Thanh có những điểm tiến bộ nào còn nguyên giá trị với giáo dục hiện nay?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1, NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev07',
    eraId: 1,
    year: 1911,
    date: '02/1911 – 05/1911',
    title: 'Vào Sài Gòn, hòa mình với công nhân và chuẩn bị xuất dương',
    location: 'Số 5 Châu Văn Liêm (Quận 5) & Sài Gòn – Chợ Lớn, TP. Hồ Chí Minh',
    imageUrl: '/assets/hcm-space/nha-rong.jpg',
    summary:
      'Từ Phan Thiết vào Sài Gòn, ở tại cơ sở chi nhánh Liên Thành Thương quán (nay là số 5 Châu Văn Liêm), học nghề hàng hải và tìm đường lên tàu viễn dương.',
    context:
      'Sài Gòn – Gia Định đầu thế kỷ XX là trung tâm kinh tế, thương cảng lớn nhất Đông Dương, nơi tập trung đông đảo công nhân bến cảng và nhiều luồng tư tưởng tiến bộ.',
    deepAnalysis:
      'Trong hơn ba tháng sống tại Sài Gòn (ngụ tại nhà số 1–2–3 Quai Testard, nay là số 5 Châu Văn Liêm, Quận 5), Nguyễn Tất Thành vừa kiếm sống bằng nghề bán báo, dạy học, vừa học tại Trường Công nghệ Bá Nghệ (nay là Trường Cao đẳng Kỹ thuật Cao Thắng) để tìm hiểu đời sống công nhân và nghề đi biển. Trong cuộc trò chuyện nổi tiếng với người bạn Lê (Tư Lê) về câu hỏi "Đi đâu lấy tiền đâu mà đi?", anh Thành giơ hai bàn tay ra và đáp: "Đây, tiền đây! Chúng ta sẽ làm việc, chúng ta sẽ làm bất cứ việc gì mà sống và để đi".',
    significance:
      'Thể hiện ý chí tự lực tự cường phi thường — dùng chính đôi bàn tay lao động của mình để mở đường đi ra thế giới cứu dân, cứu nước.',
    keyWorksOrDocs: ['Di tích lịch sử Quốc gia số 5 Châu Văn Liêm, TP. Hồ Chí Minh'],
    primaryQuote: {
      text: 'Đây, tiền đây! Chúng ta sẽ làm việc, chúng ta sẽ làm bất cứ việc gì mà sống và để đi.',
      source: 'Trần Dân Tiên, Những mẩu chuyện về đời hoạt động của Hồ Chủ tịch, NXB Chính trị quốc gia Sự thật',
    },
    researchQuestions: [
      'Tại sao Nguyễn Tất Thành chọn phương thức tự lao động để sang phương Tây thay vì xin học bổng hay nhờ cậy tổ chức nước ngoài?',
    ],
    localConnection:
      'Sài Gòn – Gia Định cùng vùng đất Thủ Dầu Một (nay cùng thuộc TP. Hồ Chí Minh) là nơi ghi dấu những tháng ngày chuẩn bị trực tiếp cho bước chân vạn dặm của Bác.',
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1, NXB CTQG Sự thật, 2016.',
  },

  // ======================== THỜI KỲ 2: 1911 – 1920 (8 MỐC) ========================
  {
    id: 'ev08',
    eraId: 2,
    year: 1911,
    date: '05/06/1911',
    title: 'Rời Bến Nhà Rồng ra đi tìm đường cứu nước trên tàu Amiral Latouche-Tréville',
    location: 'Bến cảng Nhà Rồng, Sài Gòn (TP. Hồ Chí Minh)',
    imageUrl: '/assets/hcm-space/tieusu1-1911.png',
    summary:
      'Với tên gọi Văn Ba, người thanh niên yêu nước Nguyễn Tất Thành xuống làm phụ bếp trên tàu buôn Amiral Latouche-Tréville rời Tổ quốc, mở đầu hành trình 30 năm tìm đường cứu nước.',
    context:
      'Đầu thế kỷ XX, phong trào yêu nước Việt Nam lâm vào khủng hoảng sâu sắc về đường lối và giai cấp lãnh đạo; dân tộc đứng trước yêu cầu sống còn phải tìm một con đường giải phóng mới.',
    deepAnalysis:
      'Ngày 03/06/1911, Nguyễn Tất Thành nhận thẻ nhân viên mang tên Văn Ba (lương 45 franc/tháng) làm phụ bếp dưới hầm tàu Amiral Latouche-Tréville của hãng Chargeurs Réunis. Ngày 05/06/1911, con tàu nhổ neo rời Bến Nhà Rồng. Từ 4 giờ sáng đến 9 giờ tối, anh Ba miệt mài nhóm lò, khuân than, rửa xoong chảo nặng nhọc giữa lòng tàu nóng hầm hập, nhưng đêm xuống vẫn tranh thủ học tiếng Pháp, đọc sách và quan sát thế giới. Đây là quyết định mang tầm vóc lịch sử làm thay đổi vận mệnh cả dân tộc Việt Nam trong thế kỷ XX.',
    significance:
      'Mở ra hành trình vĩ đại đi tìm chân lý cứu nước, kết nối cách mạng Việt Nam với trào lưu tiến bộ của nhân loại.',
    keyWorksOrDocs: ['Bảo tàng Hồ Chí Minh – Chi nhánh TP. Hồ Chí Minh (Bến Nhà Rồng)'],
    primaryQuote: {
      text: 'Tôi muốn đi ra nước ngoài, xem nước Pháp và các nước khác. Sau khi xem xét họ làm như thế nào, tôi sẽ trở về giúp đồng bào chúng ta.',
      source: 'Trần Dân Tiên, Những mẩu chuyện về đời hoạt động của Hồ Chủ tịch',
    },
    researchQuestions: [
      'Điểm khác biệt căn bản trong hướng đi và phương pháp tìm đường cứu nước của Nguyễn Tất Thành năm 1911 so với các sĩ phu đầu thế kỷ XX là gì?',
    ],
    localConnection:
      'Bến Nhà Rồng (TP. Hồ Chí Minh) là "địa chỉ đỏ" mở đầu hành trình lịch sử của Bác và là điểm kết nối trực tiếp với Không gian Văn hóa Hồ Chí Minh tại Phường Thủ Dầu Một.',
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1, NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev09',
    eraId: 2,
    year: 1911,
    date: '07/1911 – 1912',
    title: 'Đặt chân tới Marseille (Pháp) và khảo sát các nước thuộc địa châu Phi, châu Á',
    location: 'Marseille, Le Havre (Pháp) và các cảng châu Phi (Dakar, Algérie, Tunisie, Congo...)',
    imageUrl: '/assets/hcm-space/relic_ben_nha_rong.jpg',
    summary:
      'Ngày 06/07/1911 tàu cập cảng Marseille; Người nhận ra "ở Pháp cũng có người nghèo như ở bên ta" và tiếp tục theo tàu đi vòng quanh nhiều nước thuộc địa châu Phi.',
    context:
      'Chủ nghĩa thực dân châu Âu lúc bấy giờ thống trị phần lớn châu Á và châu Phi, bóc lột tàn bạo sức lao động của các dân tộc thuộc địa.',
    deepAnalysis:
      'Lần đầu đặt chân lên đất Pháp tại cảng Marseille, Nguyễn Tất Thành ngỡ ngàng khi thấy ngay tại "mẫu quốc" cũng có người lao động nghèo khổ, bị áp bức, đồng thời lại được người dân lao động Pháp đối xử tử tế, bình đẳng — khác hẳn thái độ hống hách của thực dân ở Đông Dương. Tiếp tục làm việc trên các chuyến tàu vòng quanh châu Phi (Algérie, Tunisie, Dakar, Congo, Dahomey...), tận mắt chứng kiến cảnh thực dân đánh đập người da đen đến chết trên bến tàu, Người rút ra nhận thức sâu sắc đầu tiên: nhân loại bị áp bức trên toàn thế giới có chung kẻ thù là chủ nghĩa đế quốc thực dân.',
    significance:
      'Hình thành sớm ý thức đoàn kết quốc tế giữa nhân dân các nước thuộc địa và sự phân biệt rạch ròi giữa nhân dân lao động Pháp với bọn thực dân xâm lược.',
    keyWorksOrDocs: ['Đơn xin vào học Trường Thuộc địa gửi Tổng thống Pháp (15/09/1911 – ký tên Nguyễn Tất Thành)'],
    researchQuestions: [
      'Chuyến đi qua các thuộc địa châu Phi (1911–1912) đã giúp Nguyễn Tất Thành nhận thức được chân lý lớn nào về bản chất chủ nghĩa thực dân?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1, NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev10',
    eraId: 2,
    year: 1912,
    date: '1912 – 1913',
    title: 'Sống, lao động và khảo sát xã hội tại Hoa Kỳ (New York, Boston)',
    location: 'New York (Harlem) và Boston (Khách sạn Omni Parker House), Hoa Kỳ',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    summary:
      'Đặt chân tới Hoa Kỳ cuối năm 1912, làm công nhân và phụ bếp tại New York, Boston; khảo sát trực tiếp Tuyên ngôn Độc lập 1776 và phong trào chống phân biệt chủng tộc ở khu Harlem.',
    context:
      'Hoa Kỳ là nước cộng hòa tư sản phát triển mạnh nhất thế giới đầu thế kỷ XX nhưng tồn tại sâu sắc nạn phân biệt chủng tộc (luật Lynch) và phân hóa giàu nghèo dữ dội.',
    deepAnalysis:
      'Tại New York, Nguyễn Tất Thành sống tại khu phố Brooklyn và thường xuyên đến khu Harlem nghe diễn thuyết của nhà hoạt động Marcus Garvey về quyền bình đẳng của người da đen. Tại Boston, Người làm thợ làm bánh ở khách sạn Parker House, đồng thời dành nhiều thời gian đến thư viện nghiên cứu Tuyên ngôn Độc lập 1776 của Mỹ và lịch sử cách mạng Mỹ. Người nhận rõ: cách mạng tư sản Mỹ tuy giành được độc lập dân tộc nhưng quyền tự do chưa thực sự đến tay người lao động và người da màu. Những tư liệu mắt thấy tai nghe này sau này trở thành cơ sở cho các bài báo sắc bén như "Hành hình kiểu Linsơ" và "Đảng Ku Klux Klan".',
    significance:
      'Củng cố kết luận lịch sử mang tính bước ngoặt: không thể đi theo con đường cách mạng tư sản để giải phóng triệt để dân tộc và người lao động.',
    keyWorksOrDocs: [
      'Tư liệu thực tiễn viết các bài "Hành hình kiểu Linsơ", "Đảng Ku Klux Klan" (1924)',
      'Trích dẫn Tuyên ngôn Độc lập 1776 của Mỹ trong Tuyên ngôn Độc lập Việt Nam 1945',
    ],
    researchQuestions: [
      'Chủ tịch Hồ Chí Minh đã kế thừa giá trị nào và phê phán hạn chế nào của nền dân chủ tư sản Mỹ từ thực tiễn năm 1912–1913?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 1; Hồ Chí Minh – Biên niên tiểu sử, tập 1.',
  },
  {
    id: 'ev11',
    eraId: 2,
    year: 1913,
    date: '1913 – 1917',
    title: 'Lao động tại Vương quốc Anh (London) và hòa nhập phong trào công nhân',
    location: 'London và Newhaven, Vương quốc Anh',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    summary:
      'Làm nghề cào tuyết, đốt lò, rửa bát rồi phụ bếp cho danh bếp Escoffier tại khách sạn Carlton (London); tự học tiếng Anh và tham gia Hội Lao động hải ngoại.',
    context:
      'Chiến tranh thế giới thứ nhất (1914–1918) bùng nổ tại châu Âu, kéo theo hàng chục vạn thanh niên thuộc địa bị đẩy ra chiến trường và làm bùng lên phong trào phản chiến, đòi quyền sống của công nhân Anh.',
    deepAnalysis:
      'Tại trung tâm công nghiệp tư bản lớn nhất châu Âu lúc bấy giờ, Nguyễn Tất Thành làm nhiều việc nặng nhọc nhất để kiếm sống, dành thời gian rảnh học tiếng Anh với một giáo sư người Ý và đọc sách tại vườn hoa Hyde Park – nơi thường diễn ra các cuộc diễn thuyết chính trị. Người gia nhập "Hội Lao động hải ngoại", ủng hộ cuộc đấu tranh giành độc lập của nhân dân Ireland và theo dõi sát sao Thắng lợi của Cách mạng Tháng Mười Nga (11/1917) — sự kiện làm rung chuyển địa cầu và thôi thúc Người trở lại Paris ngay cuối năm 1917 để bước vào đấu tranh chính trị trực diện.',
    significance:
      'Rèn luyện lập trường giai cấp công nhân, vốn ngoại ngữ uyên bác và nhãn quan chính trị quốc tế trước ngưỡng cửa Cách mạng Tháng Mười Nga.',
    keyWorksOrDocs: ['Biển tưởng niệm Chủ tịch Hồ Chí Minh tại Tòa nhà New Zealand House (vị trí Khách sạn Carlton cũ, London)'],
    researchQuestions: [
      'Quá trình tự học ngoại ngữ và tự nghiên cứu trong khi lao động nặng nhọc tại London (1913–1917) để lại bài học gì cho cán bộ, đoàn viên thanh niên hôm nay?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1, NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev12',
    eraId: 2,
    year: 1917,
    date: 'Cuối 1917 – 1918',
    title: 'Trở lại Paris, tham gia Hội những người An Nam yêu nước và Đảng Xã hội Pháp',
    location: 'Số 6 Villa des Gobelins & ngõ Compoint, Paris, Pháp',
    imageUrl: '/assets/hcm-space/tieusu2-1919.png',
    summary:
      'Rời Anh trở lại Pháp cuối năm 1917, trực tiếp hoạt động trong Hội những người An Nam yêu nước tại Paris, làm nghề phóng ảnh và gia nhập Đảng Xã hội Pháp đầu năm 1919.',
    context:
      'Chiến tranh thế giới thứ nhất đi vào hồi kết, Cách mạng Tháng Mười Nga thành công (1917), phong trào công nhân Pháp và cộng đồng lính thợ, kiều bào Việt Nam tại Pháp sôi sục khí thế đấu tranh.',
    deepAnalysis:
      'Tại Paris, Nguyễn Tất Thành sống giản dị trong căn phòng nhỏ không lò sưởi ở ngõ Compoint, làm nghề sửa ảnh và vẽ đồ cổ mỹ nghệ để nuôi sống bản thân và dành phần lớn thời gian cho hoạt động cách mạng. Người cùng các cụ Phan Châu Trinh, Phan Văn Trường, Nguyễn Thế Truyền, Nguyễn An Ninh gây dựng lại Hội những người An Nam yêu nước (ngôi nhà số 6 Villa des Gobelins), đồng thời gia nhập Đảng Xã hội Pháp — chính đảng duy nhất ở Pháp lúc bấy giờ công khai bênh vực quyền lợi các dân tộc thuộc địa.',
    significance:
      'Đánh dấu bước chuyển từ khảo sát, tích lũy sang hoạt động chính trị – tổ chức công khai ngay tại sào huyệt của chủ nghĩa thực dân Pháp.',
    keyWorksOrDocs: ['Các bài diễn thuyết trong câu lạc bộ Faubourg (Paris)'],
    researchQuestions: [
      'Vì sao cuối năm 1917 Nguyễn Tất Thành quyết định chọn Paris làm địa bàn hoạt động chính trị trọng điểm?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1, NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev13',
    eraId: 2,
    year: 1919,
    date: '18/06/1919',
    title: 'Gửi Bản Yêu sách 8 điểm của nhân dân An Nam tới Hội nghị Versailles — Xuất hiện tên gọi Nguyễn Ái Quốc',
    location: 'Paris – Versailles, Pháp',
    imageUrl: '/assets/hcm-space/tieusu2-1919.png',
    summary:
      'Thay mặt Hội những người An Nam yêu nước gửi Bản Yêu sách gồm 8 điểm tới Hội nghị Hòa bình Versailles, lần đầu tiên ký tên Nguyễn Ái Quốc.',
    context:
      'Các nước đế quốc thắng trận họp Hội nghị Versailles (1919) để phân chia lại thế giới dưới chiêu bài "quyền dân tộc tự quyết" của Tổng thống Mỹ Wilson.',
    deepAnalysis:
      'Bản Yêu sách gồm 8 điểm đòi quyền tự do, dân chủ tối thiểu cho nhân dân Việt Nam: tổng ân xá chính trị phạm, cải cách nền pháp lý bình đẳng, tự do báo chí, tự do lập hội, tự do cư trú và xuất dương, tự do học tập, thay chế độ sắc lệnh bằng đạo luật và có đại biểu người Việt tại Nghị viện Pháp. Dù các nước đế quốc làm ngơ, bản Yêu sách được đăng trên báo L’Humanité, in thành truyền đơn phát rộng rãi và chuyển thể thành "Việt Nam yêu cầu ca" đã gây chấn động dư luận Pháp và cổ vũ mạnh mẽ phong trào yêu nước trong nước. Đồng thời, Người rút ra chân lý sắt đá: "Muốn được giải phóng, các dân tộc chỉ có thể trông cậy vào lực lượng của bản thân mình".',
    significance:
      'Đòn tiến công chính trị công khai đầu tiên vào chủ nghĩa thực dân trên diễn đàn quốc tế; khai sinh tên gọi bất tử "Nguyễn Ái Quốc".',
    keyWorksOrDocs: ['Bản Yêu sách của nhân dân An Nam (Revendications du peuple annamite, 18/06/1919)', 'Việt Nam yêu cầu ca'],
    primaryQuote: {
      text: 'Những lời tuyên bố hoa mỹ về quyền tự quyết của các nước đế quốc chỉ là trò bịp bợm lớn. Muốn được giải phóng, các dân tộc chỉ có thể trông cậy vào lực lượng của bản thân mình.',
      source: 'Hồ Chí Minh Toàn tập, tập 1, NXB Chính trị quốc gia Sự thật, 2011',
    },
    researchQuestions: [
      'Tại sao Bản Yêu sách 8 điểm năm 1919 chỉ nêu các quyền tự do, dân chủ tối thiểu nhưng lại tạo ra sức công phá chính trị to lớn đến vậy?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 1; Biên niên tiểu sử, tập 1.',
  },
  {
    id: 'ev14',
    eraId: 2,
    year: 1920,
    date: '16–17/07/1920',
    title: 'Đọc Sơ thảo Luận cương của V.I. Lênin về vấn đề dân tộc và vấn đề thuộc địa',
    location: 'Paris, Pháp',
    imageUrl: '/assets/hcm-space/tieusu3-1920.png',
    summary:
      'Đọc Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của V.I. Lênin đăng trên báo L’Humanité, tìm thấy con đường cứu nước chân chính.',
    context:
      'Trong nội bộ Đảng Xã hội Pháp diễn ra cuộc tranh luận gay gắt giữa việc ở lại Quốc tế II hay gia nhập Quốc tế III (Quốc tế Cộng sản) do Lênin sáng lập.',
    deepAnalysis:
      'Tháng 7/1920, đọc bản Sơ thảo Luận cương của V.I. Lênin đăng trên báo L’Humanité (số ngày 16 và 17/07/1920), Nguyễn Ái Quốc đã đọc đi đọc lại nhiều lần đến mức thấu hiểu từng chữ. Luận cương đã giải đáp trọn vẹn câu hỏi đau đáu suốt gần 10 năm bôn ba: đâu là con đường giải phóng cho dân tộc thuộc địa và ai là đồng minh thực sự của các dân tộc bị áp bức. Người xúc động đến rơi nước mắt và reo lên trong căn phòng nhỏ như đang nói trước đông đảo quần chúng đồng bào. Từ đây, Nguyễn Ái Quốc hoàn toàn tin theo Lênin và Quốc tế III.',
    significance:
      'Bước ngoặt quyết định trong tư tưởng Hồ Chí Minh: chuyển từ chủ nghĩa yêu nước truyền thống sang chủ nghĩa Mác – Lênin, tìm ra con đường cách mạng vô sản cho dân tộc Việt Nam.',
    keyWorksOrDocs: ['Con đường dẫn tôi đến chủ nghĩa Lênin (04/1960)'],
    primaryQuote: {
      text: 'Hỡi đồng bào bị đọa đày đau khổ! Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng chúng ta!',
      source: 'Hồ Chí Minh, Con đường dẫn tôi đến chủ nghĩa Lênin, Hồ Chí Minh Toàn tập, tập 12, NXB CTQG Sự thật, 2011',
    },
    researchQuestions: [
      'Nội dung cốt lõi nào trong Sơ thảo Luận cương của V.I. Lênin đã trực tiếp giải đáp bài toán giải phóng dân tộc mà Nguyễn Ái Quốc trăn trở suốt 10 năm?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 12 (bài hồi ký 1960); Biên niên tiểu sử, tập 1.',
  },
  {
    id: 'ev15',
    eraId: 2,
    year: 1920,
    date: '25–30/12/1920',
    title: 'Dự Đại hội Tours, bỏ phiếu gia nhập Quốc tế III và sáng lập Đảng Cộng sản Pháp',
    location: 'Thành phố Tours, Pháp',
    imageUrl: '/assets/hcm-space/tieusu3-1920.png',
    summary:
      'Tham dự Đại hội XVIII Đảng Xã hội Pháp với tư cách đại biểu Đông Dương, đọc bài phát biểu lên án tội ác thực dân và bỏ phiếu tán thành sáng lập Đảng Cộng sản Pháp.',
    context:
      'Phong trào cộng sản quốc tế phân hóa rõ rệt giữa khuynh hướng cải lương (Quốc tế II) và khuynh hướng cách mạng triệt để ủng hộ các dân tộc thuộc địa (Quốc tế III).',
    deepAnalysis:
      'Chiều ngày 26/12/1920, trên diễn đàn Đại hội Tours, đại biểu Đông Dương Nguyễn Ái Quốc đã dõng dạc tố cáo tội ác tàn bạo của chủ nghĩa tư bản thực dân Pháp tại Đông Dương — từ việc bóp nghẹt tự do, đầu độc dân bản xứ bằng thuốc phiện và rượu cồn đến đẩy thanh niên đi làm bia đỡ đạn trong Thế chiến I — đồng thời kêu gọi Đảng Xã hội Pháp phải có hành động thiết thực giúp đỡ đồng bào Đông Dương. Ngày 30/12/1920, Người bỏ phiếu tán thành gia nhập Quốc tế III, trở thành một trong những người sáng lập Đảng Cộng sản Pháp và là người cộng sản Việt Nam đầu tiên.',
    significance:
      'Đánh dấu bước ngoặt lịch sử vĩ đại: chủ nghĩa yêu nước Việt Nam chính thức gặp gỡ chủ nghĩa Mác – Lênin và gắn kết cách mạng Việt Nam với cách mạng vô sản thế giới.',
    keyWorksOrDocs: ['Bài phát biểu tại Đại hội đại biểu toàn quốc lần thứ XVIII Đảng Xã hội Pháp (26/12/1920)'],
    primaryQuote: {
      text: 'Nhân danh toàn thể loài người, nhân danh tất cả các đảng viên xã hội, cả phái hữu lẫn phái tả, chúng tôi kêu gọi: Các đồng chí, hãy cứu chúng tôi!',
      source: 'Hồ Chí Minh Toàn tập, tập 1, NXB Chính trị quốc gia Sự thật, 2011',
    },
    researchQuestions: [
      'Vì sao sự kiện Nguyễn Ái Quốc tham gia sáng lập Đảng Cộng sản Pháp tại Đại hội Tours (12/1920) không chỉ là bước ngoặt cá nhân mà là bước ngoặt của lịch sử cách mạng Việt Nam?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 1; Biên niên tiểu sử, tập 1.',
  },

  // ======================== THỜI KỲ 3: 1921 – 1930 (9 MỐC) ========================
  {
    id: 'ev16',
    eraId: 3,
    year: 1921,
    date: '07/1921',
    title: 'Sáng lập Hội Liên hiệp thuộc địa tại Paris',
    location: 'Số 16 phố Jacques Callot, Paris, Pháp',
    imageUrl: '/assets/hcm-space/tieusu2-1919.png',
    summary:
      'Cùng nhiều nhà yêu nước từ Algérie, Tunisie, Maroc, Madagascar, Tây Ấn... thành lập Hội Liên hiệp thuộc địa nhằm đoàn kết các dân tộc bị áp bức chống chủ nghĩa thực dân.',
    context:
      'Được sự ủng hộ của Đảng Cộng sản Pháp, nhu cầu liên kết phong trào đấu tranh của nhân dân các thuộc địa Pháp ngay tại thủ đô Paris trở nên cấp thiết.',
    deepAnalysis:
      'Nguyễn Ái Quốc là linh hồn tổ chức của Hội Liên hiệp thuộc địa (Union Intercoloniale), trực tiếp soạn thảo Tuyên ngôn và Điều lệ hội, đồng thời được bầu vào Ban Chấp hành thường trực và làm Trưởng Tiểu ban Nghiên cứu Đông Dương của Đảng Cộng sản Pháp. Qua diễn đàn Hội, Người chứng minh rằng nhân dân thuộc địa không hề "thụ động" mà là một lực lượng cách mạng khổng lồ có khả năng liên minh chặt chẽ với giai cấp công nhân chính quốc để đánh đổ chủ nghĩa đế quốc.',
    significance:
      'Đặt nền móng đầu tiên cho khối đoàn kết quốc tế rộng lớn của các dân tộc thuộc địa và tư tưởng ngoại giao nhân dân Hồ Chí Minh.',
    keyWorksOrDocs: ['Tuyên ngôn của Hội Liên hiệp thuộc địa (1921)'],
    researchQuestions: [
      'Tư tưởng đoàn kết các dân tộc thuộc địa trong Hội Liên hiệp thuộc địa (1921) thể hiện tầm nhìn chiến lược vượt thời đại nào của Nguyễn Ái Quốc?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 1; Biên niên tiểu sử, tập 1.',
  },
  {
    id: 'ev17',
    eraId: 3,
    year: 1922,
    date: '01/04/1922',
    title: 'Sáng lập và làm chủ bút báo Le Paria (Người cùng khổ)',
    location: 'Paris, Pháp',
    imageUrl: '/assets/hcm-space/card-tac-pham.jpg',
    summary:
      'Xuất bản số đầu tiên tờ báo chiến đấu Le Paria bằng ba thứ tiếng Pháp – Ả Rập – Hán; Nguyễn Ái Quốc vừa là chủ bút, phóng viên, họa sĩ biếm họa kiêm người phát hành.',
    context:
      'Hệ thống báo chí thực dân bưng bít hoàn toàn sự thật về cuộc sống cơ cực của người dân thuộc địa; cần một cơ quan ngôn luận sắc bén để thức tỉnh dư luận.',
    deepAnalysis:
      'Từ tháng 4/1922 đến năm 1926, báo Le Paria đã xuất bản 38 số với hàng chục bài chính luận, tiểu phẩm châm biếm và tranh vẽ sắc sảo của Nguyễn Ái Quốc (như "Sở thích đặc biệt", "Con rồng tre", "Bình đẳng!", "Đông Dương"...). Lời kêu gọi mở đầu báo khẳng định tôn chỉ cao đẹp: "Le Paria ra đời do sự thông cảm sâu sắc giữa các đồng chí ở Bắc Phi, Tây Phi thuộc Pháp, Madagascar, Đông Dương, Ăngti và Guyan... nhằm giải phóng con người". Báo được bí mật chuyển qua các thủy thủ yêu nước về Việt Nam, thắp sáng ngọn lửa giác ngộ cho thanh niên trong nước.',
    significance:
      'Khẳng định vai trò xung kích của báo chí cách mạng như vũ khí tư tưởng sắc bén vạch trần tội ác thực dân và tổ chức quần chúng.',
    keyWorksOrDocs: ['Báo Le Paria – Người cùng khổ (38 số, 1922–1926)', 'Truyện ngắn Vi hành, Lời than vãn của bà Trưng Trắc (1922–1923)'],
    primaryQuote: {
      text: 'Báo Người cùng khổ sẵn sàng bước vào cuộc chiến đấu. Mục đích của nó chắc chắn là rõ ràng: giải phóng con người.',
      source: 'Lời kêu gọi của báo Le Paria (01/04/1922), Hồ Chí Minh Toàn tập, tập 1',
    },
    researchQuestions: [
      'Phong cách báo chí ngắn gọn, sắc sảo, giàu tính chiến đấu của Nguyễn Ái Quốc trên báo Le Paria gợi mở bài học gì cho công tác tuyên truyền, báo chí hiện nay?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 1; Biên niên tiểu sử, tập 1.',
  },
  {
    id: 'ev18',
    eraId: 3,
    year: 1923,
    date: '06/1923 – 10/1923',
    title: 'Sang Liên Xô và dự Hội nghị Quốc tế Nông dân lần thứ nhất',
    location: 'Petrograd và Moskva, Liên Xô',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    summary:
      'Ngày 30/06/1923 đặt chân tới quê hương Cách mạng Tháng Mười Nga; tháng 10/1923 dự Hội nghị Quốc tế Nông dân lần thứ nhất và được bầu vào Đoàn Chủ tịch (11 người).',
    context:
      'Nhà nước Xô viết non trẻ đang xây dựng xã hội mới theo Chính sách Kinh tế mới (NEP) của V.I. Lênin và trở thành trung tâm cổ vũ phong trào giải phóng dân tộc toàn cầu.',
    deepAnalysis:
      'Rời Paris trong vòng vây theo dõi chặt chẽ của mật thám Pháp, Nguyễn Ái Quốc bí mật sang Berlin rồi đến Petrograd (30/06/1923) và Moskva. Tại đây, Người chứng kiến trực tiếp đời sống nhân dân Liên Xô làm chủ đất nước, học tập tại Trường Đại học Cộng sản của những người lao động phương Đông (Đại học Phương Đông) và viết nhiều bài trên báo Sự thật (Pravda), tạp chí Ngọn lửa nhỏ (Ogoniok). Tháng 10/1923, tại Hội nghị Quốc tế Nông dân lần thứ nhất, Người nhấn mạnh rằng cách mạng ở các nước thuộc địa phương Đông muốn thắng lợi nhất thiết phải giác ngộ và lôi cuốn đông đảo giai cấp nông dân.',
    significance:
      'Hoàn thiện sâu sắc lý luận về liên minh công – nông và vai trò lực lượng to lớn của nông dân trong cách mạng giải phóng dân tộc.',
    keyWorksOrDocs: ['Bài viết Lênin và các dân tộc thuộc địa (báo Pravda, 27/01/1924)'],
    researchQuestions: [
      'Vì sao Nguyễn Ái Quốc đặc biệt nhấn mạnh vai trò của giai cấp nông dân khi trình bày tại Hội nghị Quốc tế Nông dân (10/1923)?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 1; Biên niên tiểu sử, tập 1.',
  },
  {
    id: 'ev19',
    eraId: 3,
    year: 1924,
    date: '17/06 – 08/07/1924',
    title: 'Dự Đại hội V Quốc tế Cộng sản với những tham luận sắc bén về vấn đề thuộc địa',
    location: 'Moskva, Liên Xô',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    summary:
      'Tham dự Đại hội lần thứ V Quốc tế Cộng sản với tư cách đại biểu tư vấn, đọc 03 bài tham luận lịch sử khẳng định vai trò chủ động của cách mạng thuộc địa.',
    context:
      'Một số đảng cộng sản ở phương Tây thời điểm này còn xem nhẹ công tác vận động cách mạng tại thuộc địa, cho rằng thuộc địa chỉ có thể giải phóng sau khi chính quốc thắng lợi.',
    deepAnalysis:
      'Trong các phiên họp ngày 23/06, 01/07 và 03/07/1924 tại Đại hội V Quốc tế Cộng sản, Nguyễn Ái Quốc đã thẳng thắn phê bình sự thờ ơ của một số đảng cộng sản châu Âu đối với vấn đề thuộc địa. Người dùng hình ảnh kinh điển "con đỉa hai vòi" để minh họa bản chất của chủ nghĩa đế quốc: một vòi bám vào giai cấp vô sản chính quốc, một vòi bám vào nhân dân thuộc địa — muốn tiêu diệt nó phải đồng thời cắt cả hai vòi. Đặc biệt, Người nêu luận điểm thiên tài: cách mạng giải phóng dân tộc ở thuộc địa có tính chủ động, sáng tạo và có thể giành thắng lợi trước cách mạng vô sản ở chính quốc.',
    significance:
      'Đóng góp lý luận mang tầm vóc quốc tế bổ sung và phát triển sáng tạo chủ nghĩa Mác – Lênin về cách mạng giải phóng dân tộc.',
    keyWorksOrDocs: ['Các bài tham luận tại Đại hội V Quốc tế Cộng sản (1924)'],
    primaryQuote: {
      text: 'Nọc độc và sức sống của con rắn độc tư bản chủ nghĩa đang tập trung ở các thuộc địa hơn là ở chính quốc... Nếu muốn đánh bại chủ nghĩa đế quốc thì phải đồng thời cắt bỏ cả hai vòi của con đỉa ấy.',
      source: 'Hồ Chí Minh Toàn tập, tập 1, NXB Chính trị quốc gia Sự thật, 2011',
    },
    researchQuestions: [
      'Luận điểm "cách mạng thuộc địa có thể giành thắng lợi trước cách mạng vô sản ở chính quốc" có ý nghĩa lý luận và thực tiễn gì đối với lịch sử Việt Nam năm 1945?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 1; Biên niên tiểu sử, tập 1.',
  },
  {
    id: 'ev20',
    eraId: 3,
    year: 1925,
    date: '06/1925 – 21/06/1925',
    title: 'Thành lập Hội Việt Nam Cách mạng Thanh niên & ra báo Thanh niên tại Quảng Châu',
    location: 'Số 13 (nay là 248–250) đường Văn Minh, Quảng Châu, Trung Quốc',
    imageUrl: '/assets/hcm-space/tieusu4-1928.png',
    summary:
      'Tháng 6/1925 thành lập Hội Việt Nam Cách mạng Thanh niên — tổ chức tiền thân của Đảng; ngày 21/06/1925 xuất bản số đầu tiên báo Thanh niên (Ngày Báo chí Cách mạng Việt Nam).',
    context:
      'Phong trào yêu nước trong nước bước vào giai đoạn sôi động (tiếng bom Phạm Hồng Thái ở Sa Diện 1924), hàng loạt thanh niên ưu tú sang Quảng Châu tìm đường cứu nước.',
    deepAnalysis:
      'Trở về Quảng Châu từ tháng 11/1924 với bí danh Lý Thụy, Nguyễn Ái Quốc nhanh chóng tập hợp những thanh niên yêu nước tích cực trong tổ chức Tâm Tâm Xã (Hồ Tùng Mậu, Lê Hồng Sơn, Lê Hồng Phong...) lập ra Cộng sản đoàn (02/1925) làm nòng cốt, rồi thành lập Hội Việt Nam Cách mạng Thanh niên (06/1925). Từ năm 1925 đến 1927, Người trực tiếp tổ chức các lớp huấn luyện chính trị, đào tạo khoảng 75 cán bộ cốt cán (như Phạm Văn Đồng, Nguyễn Lương Bằng, Trần Phú, Nguyễn Sơn...) rồi cử về nước phát động phong trào "vô sản hóa". Ngày 21/06/1925, tờ báo Thanh niên ra số đầu tiên — mở đầu dòng báo chí cách mạng Việt Nam.',
    significance:
      'Bước chuẩn bị trực tiếp và quyết định nhất về tổ chức và đội ngũ cán bộ cho sự ra đời của Đảng Cộng sản Việt Nam.',
    keyWorksOrDocs: ['Báo Thanh niên (208 số, từ 21/06/1925 đến 1930)', 'Di tích Trụ sở Hội Việt Nam Cách mạng Thanh niên tại Quảng Châu'],
    researchQuestions: [
      'Vì sao mô hình Hội Việt Nam Cách mạng Thanh niên và phong trào "vô sản hóa" (1928) lại được coi là bước đệm hoàn hảo trước khi thành lập Đảng Cộng sản?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 2; Biên niên tiểu sử, tập 1.',
  },
  {
    id: 'ev21',
    eraId: 3,
    year: 1925,
    date: '1925',
    title: 'Xuất bản tác phẩm chính luận kinh điển "Bản án chế độ thực dân Pháp"',
    location: 'Paris, Pháp (Nhà xuất bản Thư quán Lao động)',
    imageUrl: '/assets/hcm-space/card-tac-pham.jpg',
    summary:
      'Xuất bản bằng tiếng Pháp tác phẩm Le Procès de la colonisation française (12 chương và Phụ lục) kết án đanh thép tội ác toàn diện của chủ nghĩa thực dân.',
    context:
      'Tập hợp, hệ thống hóa các bài điều tra, phóng sự, tư liệu thực tế xác thực mà Nguyễn Ái Quốc tích lũy và công bố tại Pháp từ năm 1921 đến 1925.',
    deepAnalysis:
      'Gồm 12 chương sắc sảo (Thuế máu, Việc đầu độc người bản xứ, Các quan thống đốc, Nhà thờ, Nỗi khổ nhục của người phụ nữ bản xứ, Chủ nghĩa giáo hội, Công lý...) và Phụ lục "Gửi thanh niên An Nam", tác phẩm không chỉ vạch trần bản chất dã man của thực dân Pháp bằng những bằng chứng không thể chối cãi mà còn gửi lời hiệu triệu thống thiết tới thế hệ trẻ Việt Nam: "Hỡi Đông Dương đáng thương hại! Người sẽ chết mất, nếu đám thanh niên già cỗi của Người không sớm hồi sinh".',
    significance:
      'Bản cáo trạng đanh thép nhất thế kỷ XX đối với chủ nghĩa thực dân kiểu cũ và tiếng chuông thức tỉnh lương tri nhân loại tiến bộ.',
    keyWorksOrDocs: ['Bản án chế độ thực dân Pháp (Le Procès de la colonisation française, 1925)'],
    primaryQuote: {
      text: 'Hỡi Đông Dương đáng thương hại! Người sẽ chết mất, nếu đám thanh niên già cỗi của Người không sớm hồi sinh.',
      source: 'Hồ Chí Minh, Bản án chế độ thực dân Pháp (1925), Hồ Chí Minh Toàn tập, tập 2',
    },
    researchQuestions: [
      'Cách sử dụng tư liệu thực chứng và lập luận nhân quyền trong "Bản án chế độ thực dân Pháp" mang lại giá trị tham khảo nào cho công tác đấu tranh bảo vệ nền tảng tư tưởng của Đảng hiện nay?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 2, NXB CTQG Sự thật, 2011.',
  },
  {
    id: 'ev22',
    eraId: 3,
    year: 1927,
    date: '1927',
    title: 'Xuất bản tác phẩm "Đường Kách mệnh" — Bảo vật Quốc gia đầu tiên về lý luận cách mạng',
    location: 'Quảng Châu, Trung Quốc',
    imageUrl: '/assets/hcm-space/card-tac-pham.jpg',
    summary:
      'Tập hợp các bài giảng huấn luyện cán bộ tại Quảng Châu, trình bày ngắn gọn, dễ hiểu những nguyên lý cơ bản của cách mạng Việt Nam và 23 điều tư cách người cách mạng.',
    context:
      'Nhu cầu cấp bách về một cuốn cẩm nang lý luận cách mạng bằng tiếng Việt phổ thông để truyền bá chủ nghĩa Mác – Lênin vào công nhân, nông dân và trí thức yêu nước trong nước.',
    deepAnalysis:
      'Được xuất bản năm 1927 bởi Bộ Tuyên truyền của Hội Liên hiệp các dân tộc bị áp bức ở Á Đông, Đường Kách mệnh trình bày bằng lối hỏi – đáp giản dị, mạch lạc những vấn đề cốt lõi: bản chất cách mạng, lực lượng cách mạng ("công nông là gốc cách mệnh"), bạn và thù, phương pháp tổ chức quần chúng và đặc biệt là khẳng định "Cách mệnh trước hết phải có đảng cách mệnh... Đảng có vững cách mệnh mới thành công". Trang mở đầu cuốn sách dành trọn cho "Tư cách một người cách mệnh" gồm 23 điều (tự mình phải, đối người phải, làm việc phải) — đặt đạo đức lên hàng đầu của người cán bộ cách mạng.',
    significance:
      'Cương lĩnh tư tưởng – tổ chức chuẩn bị trực tiếp cho sự ra đời của Đảng; được Thủ tướng Chính phủ công nhận là Bảo vật Quốc gia (2012).',
    keyWorksOrDocs: ['Đường Kách mệnh (1927 – Bảo vật Quốc gia lưu giữ tại Bảo tàng Lịch sử Quốc gia)'],
    primaryQuote: {
      text: 'Cách mệnh trước hết phải có gì? Trước hết phải có đảng cách mệnh, để trong thì vận động và tổ chức dân chúng, ngoài thì liên lạc với dân tộc bị áp bức và vô sản giai cấp mọi nơi. Đảng có vững cách mệnh mới thành công, cũng như người cầm lái có vững thuyền mới chạy.',
      source: 'Hồ Chí Minh, Đường Kách mệnh (1927), Hồ Chí Minh Toàn tập, tập 2',
    },
    researchQuestions: [
      'Vì sao ngay trang đầu của cuốn sách lý luận chính trị "Đường Kách mệnh", Nguyễn Ái Quốc lại đặt phần "Tư cách một người cách mệnh" gồm 23 điều đạo đức?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 2; Biên niên tiểu sử, tập 1.',
  },
  {
    id: 'ev23',
    eraId: 3,
    year: 1928,
    date: '07/1928 – 11/1929',
    title: 'Hoạt động tại Xiêm (Thái Lan) với bí danh Thầu Chín, gây dựng cơ sở Việt kiều',
    location: 'Bản Đông (Phichit), Udon Thani, Nakhon Phanom, Sakhon Nakhon (Thái Lan)',
    imageUrl: '/assets/hcm-space/tieusu4-1928.png',
    summary:
      'Đi bộ hàng trăm kilômét qua các tỉnh Đông Bắc Thái Lan, cùng bà con Việt kiều cuốc đất, đào giếng, dựng trường học, cải tổ Hội Thân ái và xuất bản báo Thân ái.',
    context:
      'Sau biến cố Tưởng Giới Thạch phản bội cách mạng ở Trung Quốc (1927), Nguyễn Ái Quốc từ châu Âu trở lại châu Á qua đường Xiêm để bám sát tình hình trong nước.',
    deepAnalysis:
      'Hơn một năm hoạt động tại Xiêm dưới tên gọi thân thương "Thầu Chín", Người sống giản dị như một người dân lao động thực thụ: cùng bà con Việt kiều phát rẫy, gánh nước, mở lớp dạy chữ Quốc ngữ, bài trừ hủ tục, giáo dục tình đoàn kết hữu nghị Việt – Thái. Người tổ chức lại cơ sở Hội Việt Nam Cách mạng Thanh niên tại Xiêm thành hậu phương tin cậy, cầu nối an toàn đưa cán bộ và tài liệu cách mạng về trong nước. Cuối năm 1929, nhận tin ba tổ chức cộng sản trong nước thành lập riêng rẽ và có nguy cơ chia rẽ, Thầu Chín lập tức lên đường sang Hương Cảng chủ trì hợp nhất.',
    significance:
      'Mẫu mực tuyệt đẹp về phong cách dân vận "ba cùng" với quần chúng và tình đoàn kết hữu nghị quốc tế Việt Nam – Thái Lan.',
    keyWorksOrDocs: ['Báo Thân ái (xuất bản tại Thái Lan)', 'Khu tưởng niệm Chủ tịch Hồ Chí Minh tại Bản Đông và Nakhon Phanom (Thái Lan)'],
    researchQuestions: [
      'Phong cách "cùng ăn, cùng ở, cùng làm" của Thầu Chín với bà con Việt kiều tại Thái Lan gợi bài học thực tiễn nào cho công tác mặt trận và vận động nhân dân khu phố?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1 (1890–1929), NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev24',
    eraId: 3,
    year: 1930,
    date: '03/02/1930',
    title: 'Chủ trì Hội nghị hợp nhất thành lập Đảng Cộng sản Việt Nam & thông qua Cương lĩnh đầu tiên',
    location: 'Bán đảo Cửu Long, Hương Cảng (Hồng Kông)',
    imageUrl: '/assets/hcm-space/tieusu4-1928.png',
    summary:
      'Với tư cách phái viên Quốc tế Cộng sản, Nguyễn Ái Quốc chủ trì Hội nghị hợp nhất các tổ chức cộng sản (06/01–07/02/1930), thành lập Đảng Cộng sản Việt Nam.',
    context:
      'Cuối năm 1929, ba tổ chức cộng sản (Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng, Đông Dương Cộng sản Liên đoàn) lần lượt ra đời nhưng hoạt động phân tán, tranh giành ảnh hưởng, đe dọa sự thống nhất của phong trào.',
    deepAnalysis:
      'Với uy tín lớn và tầm nhìn chiến lược, Nguyễn Ái Quốc đã triệu tập đại biểu của Đông Dương Cộng sản Đảng (Trịnh Đình Cửu, Nguyễn Đức Cảnh) và An Nam Cộng sản Đảng (Châu Văn Liêm, Nguyễn Thiệu) họp tại Cửu Long. Hội nghị nhất trí xóa bỏ thành kiến, hợp nhất thành một chính đảng duy nhất lấy tên là Đảng Cộng sản Việt Nam và thông qua các văn kiện do Nguyễn Ái Quốc soạn thảo: Chánh cương vắn tắt, Sách lược vắn tắt, Chương trình tóm tắt, Điều lệ vắn tắt và Lời kêu gọi. Cương lĩnh chính trị đầu tiên xác định rõ đường lối: làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản — kết hợp nhuần nhuyễn nhiệm vụ dân tộc và dân chủ, quy tụ mọi tầng lớp yêu nước.',
    significance:
      'Bước ngoặt vĩ đại nhất trong lịch sử hiện đại Việt Nam, chấm dứt hoàn toàn cuộc khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo kéo dài từ cuối thế kỷ XIX.',
    keyWorksOrDocs: [
      'Chánh cương vắn tắt & Sách lược vắn tắt của Đảng (02/1930)',
      'Lời kêu gọi nhân dịp thành lập Đảng Cộng sản Việt Nam (18/02/1930)',
    ],
    primaryQuote: {
      text: 'Đảng Cộng sản Việt Nam đã được thành lập. Đó là Đảng của giai cấp vô sản. Đảng sẽ dìu dắt giai cấp vô sản lãnh đạo cách mạng An Nam đấu tranh nhằm giải phóng cho toàn thể anh chị em bị áp bức bóc lột chúng ta.',
      source: 'Lời kêu gọi nhân dịp thành lập Đảng (18/02/1930), Hồ Chí Minh Toàn tập, tập 3',
    },
    researchQuestions: [
      'Những điểm sáng tạo độc đáo nào trong Chánh cương vắn tắt và Sách lược vắn tắt (02/1930) đã làm nên sức sống lâu bền của Cương lĩnh đầu tiên của Đảng?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 3; Văn kiện Đảng toàn tập, tập 2.',
  },

  // ======================== THỜI KỲ 4: 1930 – 1941 (6 MỐC) ========================
  {
    id: 'ev25',
    eraId: 4,
    year: 1930,
    date: '1930 – 05/1931',
    title: 'Chỉ đạo phong trào cách mạng Việt Nam & cao trào Xô viết Nghệ – Tĩnh',
    location: 'Hương Cảng – Thượng Hải (Trung Quốc) liên lạc trực tiếp với trong nước',
    imageUrl: '/assets/hcm-space/card-dong-thoi-gian.jpg',
    summary:
      'Theo dõi sát sao cao trào cách mạng 1930–1931 và phong trào Xô viết Nghệ – Tĩnh; kịp thời báo cáo Quốc tế Cộng sản kêu gọi phong trào vô sản thế giới ủng hộ nhân dân Việt Nam.',
    context:
      'Ngay sau khi Đảng ra đời, phong trào công – nông bùng lên dữ dội khắp cả nước, đỉnh cao là chính quyền Xô viết tại nhiều xã ở Nghệ An và Hà Tĩnh; thực dân Pháp tiến hành khủng bố trắng dã man.',
    deepAnalysis:
      'Làm việc tại Phân cục Phương Nam của Quốc tế Cộng sản ở Hương Cảng, Nguyễn Ái Quốc là cầu nối trực tiếp giữa Quốc tế Cộng sản với Ban Chấp hành Trung ương Đảng trong nước (Tổng Bí thư Trần Phú). Người gửi hàng loạt thư, báo cáo phân tích sâu sắc tình hình khủng bố trắng, khẳng định ý nghĩa tổng diễn tập vĩ đại của Xô viết Nghệ – Tĩnh và kiên quyết bảo vệ quan điểm đoàn kết rộng rãi mọi lực lượng yêu nước trong mặt trận dân tộc thống nhất chống đế quốc.',
    significance:
      'Khẳng định vai trò lãnh đạo thực tế của Đảng ngay từ những ngày đầu thành lập và để lại bài học quý giá về xây dựng liên minh công – nông và mặt trận dân tộc.',
    keyWorksOrDocs: ['Các báo cáo gửi Quốc tế Cộng sản về phong trào Nghệ – Tĩnh (1930–1931)'],
    researchQuestions: [
      'Cao trào 1930–1931 và Xô viết Nghệ – Tĩnh đã chứng minh điều gì về năng lực lãnh đạo của Đảng Cộng sản Việt Nam vừa mới thành lập?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 3; Hồ Chí Minh – Biên niên tiểu sử, tập 2 (1930–1945).',
  },
  {
    id: 'ev26',
    eraId: 4,
    year: 1931,
    date: '06/06/1931 – 01/1933',
    title: 'Vụ án Tống Văn Sơ tại Hồng Kông và cuộc đấu tranh pháp lý kiên cường cùng luật sư F.H. Loseby',
    location: 'Nhà lao Victoria (Hồng Kông) & Viện Cơ mật Hoàng gia Anh (London)',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    summary:
      'Bị cảnh sát thực dân Anh bắt giam tại Cửu Long ngày 06/06/1931 dưới tên Tống Văn Sơ; kiên cường đấu tranh qua 9 phiên tòa với sự bảo vệ của luật sư F.H. Loseby và thoát khỏi âm mưu dẫn độ của Pháp.',
    context:
      'Trước đó (10/1929), Tòa án Nam Triều tỉnh Nghệ An do thực dân Pháp giật dây đã kết án tử hình vắng mặt Nguyễn Ái Quốc và ráo riết đòi chính quyền Hồng Kông bàn giao Người.',
    deepAnalysis:
      'Bị giam cầm trong điều kiện khắc nghiệt tại nhà tù Victoria khi sức khỏe suy kiệt do bệnh phổi, Tống Văn Sơ vẫn giữ vững khí tiết, thông minh đấu tranh bằng pháp lý. Được luật sư người Anh Francis Henry Loseby cùng Hội Quốc tế cứu tế đỏ và luật sư Denis Pritt bào chữa tận tâm, vụ án được đưa lên tận Viện Cơ mật Hoàng gia Anh tại London, buộc chính quyền Hồng Kông phải hủy bỏ lệnh trục xuất về Đông Dương (06/1932). Đầu năm 1933, nhờ sự che chở mưu trí của gia đình luật sư Loseby, Người cải trang bí mật rời Hồng Kông sang Hạ Môn rồi Thượng Hải, bắt liên lạc với bà Tống Khánh Linh để trở lại Liên Xô an toàn.',
    significance:
      'Bảo toàn sinh mệnh lãnh tụ tối cao của cách mạng Việt Nam; biểu tượng cao đẹp về tình hữu nghị quốc tế và nghệ thuật đấu tranh bằng pháp luật.',
    keyWorksOrDocs: ['Hồ sơ lịch sử Vụ án Tống Văn Sơ (1931–1933)', 'Thư cảm ơn nghĩa tình của Chủ tịch Hồ Chí Minh mời gia đình luật sư Loseby thăm Việt Nam (1960)'],
    researchQuestions: [
      'Những yếu tố nào đã giúp Nguyễn Ái Quốc vượt qua âm mưu dẫn độ chết người của thực dân Pháp trong vụ án Tống Văn Sơ (1931–1933)?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 2 (1930–1945), NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev27',
    eraId: 4,
    year: 1934,
    date: '1934 – 1938',
    title: 'Học tập tại Trường Quốc tế Lênin và làm nghiên cứu sinh tại Moskva',
    location: 'Moskva, Liên Xô',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    summary:
      'Trở lại Liên Xô mùa xuân 1934 với bí danh Lin (Lâm), theo học Trường Quốc tế Lênin (1934–1935) và nghiên cứu tại Viện Nghiên cứu các vấn đề dân tộc và thuộc địa (1936–1938).',
    context:
      'Trong phong trào cộng sản quốc tế thời kỳ này tồn tại khuynh hướng "tả khuynh" nhấn mạnh đấu tranh giai cấp cực đoan, dẫn tới những đánh giá chưa thấu đáo về đường lối đại đoàn kết dân tộc năm 1930 của Người.',
    deepAnalysis:
      'Đối mặt với giai đoạn lặng lẽ đầy thử thách trong hoạt động quốc tế, đồng chí Lin không hề bi quan hay dao động mà tận dụng tối đa thời gian để đọc sâu kinh điển Mác – Lênin, nghiên cứu vấn đề nông dân, dân tộc, thuộc địa và theo dõi sát từng biến chuyển ở Đông Dương cũng như châu Âu. Người kiên nhẫn giữ vững chân lý khoa học về kết hợp giải phóng dân tộc với giải phóng giai cấp, đồng thời nhiều lần viết thư tha thiết đề nghị Quốc tế Cộng sản cho trở về trực tiếp công tác cho cách mạng Việt Nam.',
    significance:
      'Tấm gương mẫu mực về tinh thần tự học không ngừng nghỉ, bản lĩnh kiên định chân lý và lòng trung thành tuyệt đối với lợi ích dân tộc.',
    keyWorksOrDocs: ['Thư ngày 06/06/1938 gửi đồng chí có trách nhiệm ở Quốc tế Cộng sản xin trở về nước hoạt động'],
    primaryQuote: {
      text: 'Đừng để tôi sống quá lâu trong tình trạng không hoạt động và giống như là sống ở bên cạnh, ở bên ngoài của Đảng.',
      source: 'Thư gửi Quốc tế Cộng sản ngày 06/06/1938, Hồ Chí Minh Toàn tập, tập 3',
    },
    researchQuestions: [
      'Bức thư ngày 06/06/1938 gửi Quốc tế Cộng sản thể hiện phẩm chất chính trị và tinh thần trách nhiệm của Nguyễn Ái Quốc như thế nào?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 3; Biên niên tiểu sử, tập 2.',
  },
  {
    id: 'ev28',
    eraId: 4,
    year: 1935,
    date: '25/07 – 20/08/1935',
    title: 'Tham dự Đại hội VII Quốc tế Cộng sản — Bước chuyển sang Mặt trận Nhân dân chống phát xít',
    location: 'Moskva, Liên Xô',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    summary:
      'Dự Đại hội VII Quốc tế Cộng sản cùng đoàn đại biểu Đảng Cộng sản Đông Dương (Lê Hồng Phong, Nguyễn Thị Minh Khai, Hoàng Văn Nọn), chứng kiến sự khẳng định đường lối Mặt trận nhân dân rộng rãi.',
    context:
      'Chủ nghĩa phát xít (Đức, Ý, Nhật) nổi lên đe dọa hòa bình thế giới và đẩy nhân loại đến bờ vực Chiến tranh thế giới thứ hai.',
    deepAnalysis:
      'Đại hội VII Quốc tế Cộng sản đã kịp thời sửa chữa khuynh hướng hẹp hòi trước đó, đề ra chiến lược lập Mặt trận nhân dân rộng rãi chống phát xít và nguy cơ chiến tranh đế quốc. Đường lối mới của Quốc tế Cộng sản thực chất đã xác nhận tính đúng đắn, đi trước thời đại của tư tưởng đại đoàn kết dân tộc mà Nguyễn Ái Quốc đã đề ra trong Cương lĩnh tháng 2/1930. Trên cơ sở đó, Đảng ta ở trong nước đã chuyển hướng đấu tranh công khai, nửa công khai (cao trào Mặt trận Dân chủ 1936–1939), chuẩn bị thực lực quần chúng đông đảo.',
    significance:
      'Khẳng định tầm nhìn đi trước thời đại của tư tưởng đại đoàn kết dân tộc Hồ Chí Minh và mở ra thời kỳ phục hồi, phát triển mạnh mẽ của cách mạng Việt Nam.',
    keyWorksOrDocs: ['Tư liệu Đại hội VII Quốc tế Cộng sản (1935) và cao trào Mặt trận Dân chủ Đông Dương (1936–1939)'],
    researchQuestions: [
      'Vì sao Nghị quyết Đại hội VII Quốc tế Cộng sản (1935) được coi là sự minh chứng khách quan cho tính đúng đắn trong Cương lĩnh tháng 2/1930 của Nguyễn Ái Quốc?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 2 (1930–1945), NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev29',
    eraId: 4,
    year: 1938,
    date: '10/1938 – 1939',
    title: 'Rời Liên Xô về Trung Quốc, hành trình qua Diên An – Quế Lâm nối liên lạc với Trung ương Đảng',
    location: 'Diên An, Tây An, Quế Lâm, Hành Dương (Trung Quốc)',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    summary:
      'Tháng 10/1938 được Quốc tế Cộng sản chấp thuận cho rời Liên Xô trở về Trung Quốc với bí danh Hồ Quang, vượt hàng nghìn cây số tìm nối lại liên lạc với Đảng trong nước.',
    context:
      'Nguy cơ Chiến tranh thế giới thứ hai đã cận kề (bùng nổ 01/09/1939); ở Đông Dương, thực dân Pháp bắt đầu khủng bố phong trào dân chủ.',
    deepAnalysis:
      'Mang theo tư duy sắc bén về tình thế chiến tranh thế giới sắp bùng nổ, đồng chí Hồ Quang đến Diên An (cuối 1938), tiếp đó về văn phòng Bát Lộ quân ở Quế Lâm và Hành Dương (1939). Song song với việc viết nhiều bài bình luận thời sự quốc tế sắc sảo gửi về đăng công khai trên báo Tiếng nói chúng ta (Notre Voix) ở Hà Nội với bút danh P.C. Lin, Người tích cực tìm kiếm đầu mối liên lạc với Trung ương Đảng ở trong nước và gửi "Báo cáo gửi Quốc tế Cộng sản" (07/1939) nêu 8 điểm đường lối Mặt trận dân tộc thống nhất Đông Dương.',
    significance:
      'Mở ra chặng cuối cùng của hành trình 30 năm tìm đường cứu nước, hướng thẳng về biên giới Tổ quốc để đón thời cơ giải phóng.',
    keyWorksOrDocs: ['Đường lối của Đảng trong thời kỳ Mặt trận Dân chủ (07/1939)', 'Loạt bài Thư từ Trung Quốc ký tên P.C. Lin (1939)'],
    researchQuestions: [
      'Tại sao Nguyễn Ái Quốc lại chủ động xin trở về Tổ quốc ngay trước khi Chiến tranh thế giới thứ hai bùng nổ (1938–1939)?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 3; Biên niên tiểu sử, tập 2.',
  },
  {
    id: 'ev30',
    eraId: 4,
    year: 1940,
    date: '06/1940 – 01/1941',
    title: 'Gặp gỡ cán bộ chủ chốt tại Côn Minh và mở lớp huấn luyện ở biên giới Tĩnh Tây',
    location: 'Côn Minh (Vân Nam) và Tĩnh Tây (Quảng Tây, Trung Quốc)',
    imageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
    summary:
      'Bắt liên lạc thành công với các đồng chí Phùng Chí Kiên, Phạm Văn Đồng, Võ Nguyên Giáp tại Côn Minh; tháng 6/1940 nhận định "Pháp mất nước là thời cơ thuận lợi cho cách mạng Việt Nam".',
    context:
      'Tháng 6/1940, phát xít Đức chiếm Paris, Chính phủ Pháp đầu hàng; tháng 9/1940, phát xít Nhật tiến vào Đông Dương đẩy dân tộc ta vào cảnh "một cổ hai tròng".',
    deepAnalysis:
      'Tại Côn Minh, Nguyễn Ái Quốc gặp gỡ và bồi dưỡng trực tiếp cho các học trò xuất sắc như Phạm Văn Đồng, Võ Nguyên Giáp, Vũ Anh, Phùng Chí Kiên... Nhận tin nước Pháp bại trận trước phát xít Đức (06/1940), Người nhận định nhạy bén: "Đây là thời cơ thuận lợi cho cách mạng Việt Nam. Ta phải tìm mọi cách về nước ngay để tranh thủ thời cơ. Chậm trễ lúc này là có tội với cách mạng". Tháng 01/1941, tại làng Nậm Quang (Tĩnh Tây, sát biên giới Cao Bằng), Người trực tiếp mở lớp huấn luyện cho 43 cán bộ Cao Bằng theo tài liệu "Con đường giải phóng", tạo đội ngũ nòng cốt đầu tiên cho căn cứ địa Việt Bắc.',
    significance:
      'Chuẩn bị đầy đủ nhân lực, đường lối và địa bàn bàn đạp Cao Bằng cho ngày lãnh tụ trở về trực tiếp chỉ đạo cách mạng trong nước.',
    keyWorksOrDocs: ['Tài liệu huấn luyện Con đường giải phóng (01/1941)'],
    primaryQuote: {
      text: 'Đây là thời cơ thuận lợi cho cách mạng Việt Nam. Ta phải tìm mọi cách về nước ngay để tranh thủ thời cơ. Chậm trễ lúc này là có tội với cách mạng.',
      source: 'Hồ Chí Minh – Biên niên tiểu sử, tập 2 (tháng 6/1940), NXB CTQG Sự thật, 2016',
    },
    researchQuestions: [
      'Vì sao Nguyễn Ái Quốc chọn Cao Bằng làm nơi đặt chân đầu tiên và xây dựng căn cứ địa khi trở về Tổ quốc?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 2 (1930–1945), NXB CTQG Sự thật, 2016.',
  },

  // ======================== THỜI KỲ 5: 1941 – 1945 (7 MỐC) ========================
  {
    id: 'ev31',
    eraId: 5,
    year: 1941,
    date: '28/01/1941',
    title: 'Vượt cột mốc 108 trở về Tổ quốc tại Pác Bó (Cao Bằng) sau 30 năm bôn ba',
    location: 'Cột mốc 108 – Hang Cốc Bó, Pác Bó, Hà Quảng, Cao Bằng',
    imageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
    summary:
      'Đúng mùng 2 Tết Tân Tỵ (28/01/1941), sau 30 năm xa quê hương, Nguyễn Ái Quốc vượt biên giới trở về Tổ quốc, sống và làm việc tại hang Cốc Bó (Pác Bó).',
    context:
      'Chiến tranh thế giới thứ hai lan rộng khắp châu Âu và châu Á; các cuộc khởi nghĩa Bắc Sơn (9/1940), Nam Kỳ (11/1940) và binh biến Đô Lương (1/1941) báo hiệu làn sóng cách mạng mới.',
    deepAnalysis:
      'Đặt chân qua cột mốc 108 về với đất mẹ, Người sống vô cùng giản dị trong hang đá ẩm lạnh Cốc Bó, đặt tên dòng suối trước hang là suối Lênin và ngọn núi sau hang là núi Các Mác. Bên "bàn đá chông chênh dịch sử Đảng", Người vừa ăn cháo bẹ, rau măng cùng đồng bào các dân tộc Tày, Nùng, vừa dịch Lịch sử Đảng Cộng sản (b) Liên Xô, chuẩn bị triệu tập Hội nghị Trung ương VIII và viết bài thơ bất hủ "Tức cảnh Pác Bó" (02/1941) — kết tinh tinh thần ung dung, lạc quan và cuộc đời cách mạng sang trọng bậc nhất.',
    significance:
      'Mở ra bước ngoặt quyết định khi lãnh tụ tối cao trực tiếp có mặt trên đất mẹ để chỉ đạo cách mạng tiến tới Tổng khởi nghĩa giành độc lập.',
    keyWorksOrDocs: ['Bài thơ Tức cảnh Pác Bó (02/1941)', 'Khu di tích Quốc gia đặc biệt Pác Bó (Cao Bằng)'],
    primaryQuote: {
      text: 'Sáng ra bờ suối, tối vào hang / Cháo bẹ, rau măng vẫn sẵn sàng / Bàn đá chông chênh dịch sử Đảng / Cuộc đời cách mạng thật là sang.',
      source: 'Hồ Chí Minh, Tức cảnh Pác Bó (02/1941), Hồ Chí Minh Toàn tập, tập 3',
    },
    researchQuestions: [
      'Cụm từ "Cuộc đời cách mạng thật là sang" trong bài thơ Tức cảnh Pác Bó phản ánh quan niệm sống và giá trị tinh thần nào của Chủ tịch Hồ Chí Minh?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 3; Biên niên tiểu sử, tập 2.',
  },
  {
    id: 'ev32',
    eraId: 5,
    year: 1941,
    date: '10–19/05/1941',
    title: 'Chủ trì Hội nghị Trung ương VIII tại Khuổi Nặm & thành lập Mặt trận Việt Minh',
    location: 'Lán Khuổi Nặm, Pác Bó, Hà Quảng, Cao Bằng',
    imageUrl: '/assets/hcm-space/relic_thac_lenin.jpg',
    summary:
      'Hội nghị Ban Chấp hành Trung ương lần thứ VIII hoàn chỉnh chủ trương chuyển hướng chiến lược, đặt nhiệm vụ giải phóng dân tộc lên trên hết và lập Mặt trận Việt Minh (19/05/1941).',
    context:
      'Nhân dân Việt Nam chịu hai tầng áp bức tàn bạo của thực dân Pháp và phát xít Nhật; mâu thuẫn giữa toàn thể dân tộc Việt Nam với đế quốc phát xít Pháp – Nhật trở nên gay gắt tột độ.',
    deepAnalysis:
      'Tại lán nhỏ Khuổi Nặm, dưới sự chủ trì của Nguyễn Ái Quốc, Hội nghị Trung ương VIII khẳng định: "Trong lúc này quyền lợi của bộ phận, của giai cấp phải đặt dưới sự sinh tử, tồn vong của quốc gia, của dân tộc". Hội nghị quyết định tạm gác khẩu hiệu cách mạng ruộng đất để tập trung mũi nhọn đánh đuổi Pháp – Nhật; thành lập Mặt trận Việt Nam Độc lập Đồng minh (gọi tắt là Việt Minh, 19/05/1941) với các Hội Cứu quốc rộng khắp (công nhân, nông dân, thanh niên, phụ nữ, phụ lão, nhi đồng...); xác định chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm. Ngày 06/06/1941, Người viết thư "Kính cáo đồng bào" hiệu triệu toàn dân đoàn kết cứu nước.',
    significance:
      'Quyết sách chiến lược thiên tài quy tụ khối đại đoàn kết toàn dân tộc rộng rãi nhất, trực tiếp đưa tới thắng lợi của Cách mạng Tháng Tám năm 1945.',
    keyWorksOrDocs: ['Nghị quyết Hội nghị Trung ương VIII (05/1941)', 'Thư Kính cáo đồng bào (06/06/1941)'],
    primaryQuote: {
      text: 'Trong lúc này quyền lợi dân tộc giải phóng cao hơn hết thảy. Chúng ta phải đoàn kết lại đánh đổ bọn đế quốc và bọn Việt gian đặng cứu giống nòi ra khỏi nước sôi lửa nóng.',
      source: 'Kính cáo đồng bào (06/06/1941), Hồ Chí Minh Toàn tập, tập 3',
    },
    researchQuestions: [
      'Sự chuyển hướng chiến lược của Hội nghị Trung ương VIII (05/1941) đã kế thừa và phát triển tư tưởng Cương lĩnh tháng 2/1930 như thế nào?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 3; Văn kiện Đảng toàn tập, tập 7.',
  },
  {
    id: 'ev33',
    eraId: 5,
    year: 1941,
    date: '01/08/1941 – 02/1942',
    title: 'Sáng lập báo "Việt Nam Độc lập" và biên soạn diễn ca "Lịch sử nước ta"',
    location: 'Cao Bằng (Căn cứ địa Việt Bắc)',
    imageUrl: '/assets/hcm-space/card-tac-pham.jpg',
    summary:
      'Ra báo Việt Nam Độc lập (số 101 ngày 01/08/1941) tuyên truyền chương trình Việt Minh và sáng tác diễn ca Lịch sử nước ta (02/1942) với dự báo thiên tài "1945 Việt Nam độc lập".',
    context:
      'Đa số đồng bào vùng căn cứ địa và cả nước còn ít được đi học, cần những ấn phẩm tuyên truyền ngắn gọn, dễ nhớ, dễ thuộc để mọi người dân đều hiểu mục tiêu cứu nước.',
    deepAnalysis:
      'Trên tờ báo in đá giản dị "Việt Nam Độc lập", Người viết bài ngắn gọn, súc tích và tự vẽ tranh minh họa sinh động. Tháng 02/1942, Người biên soạn 208 câu thơ lục bát "Lịch sử nước ta" mở đầu bằng câu bất hủ: "Dân ta phải biết sử ta / Cho tường gốc tích nước nhà Việt Nam". Kèm theo tác phẩm là bảng "Những năm quan trọng" trong lịch sử dân tộc, mà dòng cuối cùng Bác đã tiên đoán chính xác trước hơn 3 năm: "1945 – Việt Nam độc lập".',
    significance:
      'Khơi dậy mạnh mẽ niềm tự hào lịch sử 4.000 năm dựng nước – giữ nước và tạo phương pháp truyền thông đại chúng gần dân, dễ hiểu, giàu sức thuyết phục.',
    keyWorksOrDocs: ['Báo Việt Nam Độc lập (từ 01/08/1941)', 'Diễn ca Lịch sử nước ta (02/1942)', 'Mười chính sách của Việt Minh'],
    primaryQuote: {
      text: 'Dân ta phải biết sử ta / Cho tường gốc tích nước nhà Việt Nam.',
      source: 'Hồ Chí Minh, Lịch sử nước ta (02/1942), Hồ Chí Minh Toàn tập, tập 3',
    },
    researchQuestions: [
      'Cơ sở khoa học và thực tiễn nào giúp Nguyễn Ái Quốc dự báo chính xác ngay từ đầu năm 1942 rằng "1945 Việt Nam độc lập"?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 3; Biên niên tiểu sử, tập 2.',
  },
  {
    id: 'ev34',
    eraId: 5,
    year: 1942,
    date: '29/08/1942 – 10/09/1943',
    title: 'Bị giam cầm tại Quảng Tây và sáng tác kiệt tác "Ngục trung nhật ký" (Nhật ký trong tù)',
    location: 'Gần 30 nhà lao thuộc 13 huyện tỉnh Quảng Tây, Trung Quốc',
    imageUrl: '/assets/hcm-space/card-tac-pham.jpg',
    summary:
      'Lần đầu lấy tên Hồ Chí Minh sang Trung Quốc liên lạc với lực lượng Đồng minh chống phát xít, bị chính quyền Tưởng Giới Thạch bắt giam hơn 13 tháng và sáng tác 133 bài thơ chữ Hán bất hủ.',
    context:
      'Chiến tranh chống phát xít bước vào giai đoạn quyết liệt; Việt Minh cần thiết lập mối liên hệ hợp tác với các lực lượng Đồng minh chống phát xít Nhật.',
    deepAnalysis:
      'Bị bắt oan tại phố Túc Vinh (Đức Bảo, Quảng Tây) ngày 29/08/1942, trong suốt gần 14 tháng bị giải đi qua gần 30 nhà lao khắc nghiệt, tay bị trói, cổ đeo gông, chân cùm xích, Hồ Chí Minh đã viết lên cuốn sổ tay nhỏ 133 bài thơ chữ Hán mang tên "Ngục trung nhật ký" (Nhật ký trong tù). Tập thơ kết tinh vẻ đẹp tâm hồn cao thượng, lòng thương yêu sâu sắc những thân phận khốn khổ trong tù, bản lĩnh thép "Thân thể ở trong lao / Tinh thần ở ngoài lao" và niềm tin tất thắng vào ngày tự do. Tháng 9/1944, sau khi thoát khỏi sự quản thúc ở Liễu Châu, Bác lập tức trở về Cao Bằng.',
    significance:
      'Kiệt tác văn học – nhân văn tầm cỡ nhân loại; được công nhận là Bảo vật Quốc gia (2012) và dịch ra hàng chục thứ tiếng trên thế giới.',
    keyWorksOrDocs: ['Ngục trung nhật ký – Nhật ký trong tù (1942–1943 – Bảo vật Quốc gia)'],
    primaryQuote: {
      text: 'Gạo đem vào giã bao đau đớn / Gạo giã xong rồi trắng tựa bông / Sống ở trên đời người cũng vậy / Gian nan rèn luyện mới thành công.',
      source: 'Hồ Chí Minh, Nghe tiếng giã gạo (Nhật ký trong tù), Hồ Chí Minh Toàn tập, tập 3',
    },
    researchQuestions: [
      'Tinh thần "chất thép" và "chất tình" hòa quyện trong Nhật ký trong tù đem lại bài học rèn luyện bản lĩnh nào cho thế hệ trẻ hôm nay?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 3; Bảo tàng Lịch sử Quốc gia.',
  },
  {
    id: 'ev35',
    eraId: 5,
    year: 1944,
    date: '22/12/1944',
    title: 'Ra Chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân',
    location: 'Khu rừng Trần Hưng Đạo, châu Nguyên Bình, tỉnh Cao Bằng',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    summary:
      'Ban hành Chỉ thị lịch sử thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (34 chiến sĩ đầu tiên) do đồng chí Võ Nguyên Giáp trực tiếp chỉ huy — tiền thân Quân đội nhân dân Việt Nam.',
    context:
      'Phong trào đấu tranh chính trị và khởi nghĩa từng phần ở Cao – Bắc – Lạng lên cao; yêu cầu xây dựng một lực lượng vũ trang chủ lực thống nhất làm nòng cốt cho toàn dân khởi nghĩa.',
    deepAnalysis:
      'Bản Chỉ thị ngắn gọn chỉ khoảng 400 chữ nhưng chứa đựng toàn bộ học thuyết quân sự cốt lõi của Hồ Chí Minh: "Tên Đội Việt Nam Tuyên truyền Giải phóng quân nghĩa là chính trị trọng hơn quân sự. Nó là đội tuyên truyền... Vì cuộc kháng chiến của ta là cuộc kháng chiến của toàn dân cần phải động viên toàn dân, vũ trang toàn dân". Người căn dặn trong vòng một tháng phải có hoạt động và "trận đầu nhất định phải thắng lợi". Ngay ngày 25 và 26/12/1944, Đội đã mưu trí tiêu diệt gọn hai đồn Phay Khắt và Nà Ngần, mở đầu truyền thống "Quyết chiến, Quyết thắng" của Quân đội nhân dân Việt Nam.',
    significance:
      'Khai sinh lực lượng vũ trang cách mạng chính quy đầu tiên của nhân dân; ngày 22/12 trở thành Ngày thành lập Quân đội nhân dân Việt Nam và Ngày hội Quốc phòng toàn dân.',
    keyWorksOrDocs: ['Chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (22/12/1944)'],
    primaryQuote: {
      text: 'Tuy lúc đầu quy mô của nó còn nhỏ, nhưng tiền đồ của nó rất vẻ vang. Nó là khởi điểm của Giải phóng quân, nó có thể đi suốt từ Nam chí Bắc, khắp đất nước Việt Nam.',
      source: 'Chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (22/12/1944), Hồ Chí Minh Toàn tập, tập 3',
    },
    researchQuestions: [
      'Luận điểm "chính trị trọng hơn quân sự" trong Chỉ thị ngày 22/12/1944 thể hiện bản chất gì của Quân đội nhân dân Việt Nam?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 3; Biên niên tiểu sử, tập 2.',
  },
  {
    id: 'ev36',
    eraId: 5,
    year: 1945,
    date: '05/1945 – 06/1945',
    title: 'Dời đại bản doanh về Tân Trào, lập Khu giải phóng Việt Bắc',
    location: 'Lán Nà Nưa, xã Tân Trào, huyện Sơn Dương, tỉnh Tuyên Quang',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    summary:
      'Tháng 5/1945 chuyển trung tâm chỉ đạo từ Pác Bó về Tân Trào để thuận lợi liên lạc với cả nước; ngày 04/06/1945 thành lập Khu giải phóng Việt Bắc gồm 6 tỉnh.',
    context:
      'Sau đảo chính Nhật – Pháp (09/03/1945), cao trào kháng Nhật cứu nước bùng nổ khắp cả nước; ở châu Âu phát xít Đức đã đầu hàng Đồng minh (09/05/1945).',
    deepAnalysis:
      'Vượt rừng núi hiểm trở từ Cao Bằng về Tuyên Quang, Chủ tịch Hồ Chí Minh chọn Tân Trào làm Thủ đô Khu giải phóng và làm việc trong căn lán đơn sơ Nà Nưa. Ngày 04/06/1945, Khu giải phóng Việt Bắc (gồm phần lớn 6 tỉnh Cao Bằng, Bắc Kạn, Lạng Sơn, Hà Giang, Tuyên Quang, Thái Nguyên) ra đời với hơn 1 triệu dân, thi hành 10 chính sách lớn của Việt Minh — trở thành hình ảnh thu nhỏ của nước Việt Nam mới. Đồng thời, Người trực tiếp đón tiếp và phối hợp hoạt động với nhóm tình báo OSS Đồng minh (Con Nai) để tranh thủ vị thế quốc tế cho Việt Minh.',
    significance:
      'Hoàn chỉnh căn cứ địa cách mạng trung tâm toàn quốc, sẵn sàng phát lệnh Tổng khởi nghĩa khi phát xít Nhật sụp đổ.',
    keyWorksOrDocs: ['Khu di tích Quốc gia đặc biệt Tân Trào (Lán Nà Nưa, Đình Tân Trào, Cây đa Tân Trào)'],
    researchQuestions: [
      'Ý nghĩa chiến lược của quyết định chuyển đại bản doanh từ Pác Bó về Tân Trào và thành lập Khu giải phóng Việt Bắc (05–06/1945) là gì?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 2 (1930–1945), NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev37',
    eraId: 5,
    year: 1945,
    date: '13–18/08/1945',
    title: 'Hội nghị toàn quốc của Đảng, Quốc dân Đại hội Tân Trào và phát lệnh Tổng khởi nghĩa',
    location: 'Đình Tân Trào và Lán Nà Nưa, Tuyên Quang',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    summary:
      'Dù đang sốt nặng tại lán Nà Nưa, Bác kiên quyết chỉ đạo chớp thời cơ phát xít Nhật đầu hàng (15/08/1945), chủ trì Quốc dân Đại hội Tân Trào và gửi Thư kêu gọi Tổng khởi nghĩa.',
    context:
      'Liên Xô tiêu diệt đạo quân Quan Đông, Mỹ ném bom nguyên tử xuống Nhật Bản, ngày 15/08/1945 Nhật Hoàng tuyên bố đầu hàng Đồng minh không điều kiện — thời cơ "nghìn năm có một" xuất hiện trước khi quân Đồng minh vào giải giáp.',
    deepAnalysis:
      'Giữa cơn sốt rét ác tính tưởng chừng nguy kịch tại lán Nà Nưa, Chủ tịch Hồ Chí Minh vẫn dặn đồng chí Võ Nguyên Giáp lời thép bất hủ: "Lúc này thời cơ thuận lợi đã tới, dù hy sinh tới đâu, dù phải đốt cháy cả dãy Trường Sơn cũng phải kiên quyết giành cho được độc lập!". Hội nghị toàn quốc của Đảng (13–15/08) quyết định Tổng khởi nghĩa toàn quốc; Quốc dân Đại hội tại đình Tân Trào (16–17/08) thông qua 10 chính sách lớn, quy định Quốc kỳ cờ đỏ sao vàng, Quốc ca bài Tiến quân ca và bầu Ủy ban Dân tộc giải phóng Việt Nam (tức Chính phủ Lâm thời) do Hồ Chí Minh làm Chủ tịch. Ngày 18/08/1945, Người gửi Thư kêu gọi Tổng khởi nghĩa: "Giờ quyết định cho vận mệnh dân tộc ta đã đến. Toàn quốc đồng bào hãy đứng dậy đem sức ta mà tự giải phóng cho ta".',
    significance:
      'Đỉnh cao của nghệ thuật chớp thời cơ chiến lược; chỉ trong 15 ngày (14–28/08/1945), nhân dân cả nước (từ Hà Nội 19/8, Huế 23/8 đến Sài Gòn và Thủ Dầu Một 25/8) đã giành chính quyền thắng lợi trọn vẹn.',
    keyWorksOrDocs: ['Thư kêu gọi Tổng khởi nghĩa (18/08/1945)', 'Nghị quyết Quốc dân Đại hội Tân Trào (16–17/08/1945)'],
    primaryQuote: {
      text: 'Giờ quyết định cho vận mệnh dân tộc ta đã đến. Toàn quốc đồng bào hãy đứng dậy đem sức ta mà tự giải phóng cho ta.',
      source: 'Thư kêu gọi Tổng khởi nghĩa (18/08/1945), Hồ Chí Minh Toàn tập, tập 3',
    },
    researchQuestions: [
      'Vì sao thời điểm từ 15/08 đến đầu tháng 9/1945 được gọi là "thời cơ nghìn năm có một" và tư tưởng "đem sức ta mà tự giải phóng cho ta" có ý nghĩa gì hôm nay?',
    ],
    localConnection:
      'Hưởng ứng lệnh Tổng khởi nghĩa của Chủ tịch Hồ Chí Minh và Trung ương, sáng ngày 25/08/1945, hàng vạn quần chúng nhân dân tỉnh Thủ Dầu Một và Sài Gòn – Gia Định đã nhất tề nổi dậy giành chính quyền về tay nhân dân.',
    citation: 'Hồ Chí Minh Toàn tập, tập 3; Biên niên tiểu sử, tập 2.',
  },

  // ======================== THỜI KỲ 6: 1945 – 1954 (10 MỐC) ========================
  {
    id: 'ev38',
    eraId: 6,
    year: 1945,
    date: '02/09/1945',
    title: 'Đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình — Khai sinh nước Việt Nam Dân chủ Cộng hòa',
    location: 'Quảng trường Ba Đình, Thủ đô Hà Nội',
    imageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg',
    summary:
      'Trước hàng chục vạn đồng bào thủ đô và cả nước, Chủ tịch Hồ Chí Minh trịnh trọng đọc bản Tuyên ngôn Độc lập do Người trực tiếp soạn thảo tại nhà số 48 Hàng Ngang.',
    context:
      'Tổng khởi nghĩa Tháng Tám thắng lợi rực rỡ trên toàn quốc; Vua Bảo Đại thoái vị (30/08/1945), chấm dứt hoàn toàn chế độ quân chủ phong kiến hàng nghìn năm.',
    deepAnalysis:
      'Bản Tuyên ngôn Độc lập là một áng thiên cổ hùng văn, kết hợp tài tình chân lý pháp lý quốc tế với tinh thần bất khuất của dân tộc Việt Nam. Mở đầu bằng việc viện dẫn Tuyên ngôn Độc lập 1776 của Mỹ và Tuyên ngôn Nhân quyền và Dân quyền 1791 của Pháp, Chủ tịch Hồ Chí Minh đã nâng tầm từ "quyền con người" sang "quyền dân tộc": "Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do". Sau khi kể tội thực dân Pháp và khẳng định nhân dân Việt Nam đã tự mình lấy lại nước từ tay phát xít Nhật chứ không phải từ tay Pháp, Người dõng dạc tuyên bố nền độc lập bất khả xâm phạm của nước Việt Nam mới. Giữa bài đọc, Bác dừng lại hỏi thân mật: "Tôi nói đồng bào nghe rõ không?" — khoảnh khắc gắn kết máu thịt giữa Lãnh tụ và Nhân dân.',
    significance:
      'Khai sinh Nhà nước Việt Nam Dân chủ Cộng hòa — Nhà nước dân chủ nhân dân đầu tiên ở Đông Nam Á; mở ra kỷ nguyên độc lập, tự do và làm chủ của Nhân dân Việt Nam.',
    keyWorksOrDocs: ['Tuyên ngôn Độc lập (02/09/1945)', 'Di tích nhà số 48 Hàng Ngang (nơi Bác viết Tuyên ngôn Độc lập)'],
    primaryQuote: {
      text: 'Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do độc lập. Toàn thể dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mạng và của cải để giữ vững quyền tự do, độc lập ấy.',
      source: 'Tuyên ngôn Độc lập (02/09/1945), Hồ Chí Minh Toàn tập, tập 4, NXB CTQG Sự thật, 2011',
    },
    researchQuestions: [
      'Giá trị pháp lý quốc tế và đóng góp sáng tạo về quyền dân tộc trong Tuyên ngôn Độc lập ngày 02/09/1945 của Chủ tịch Hồ Chí Minh là gì?',
    ],
    localConnection:
      'Tại Sài Gòn – Gia Định và Thủ Dầu Một, hàng triệu đồng bào hướng về Quảng trường Ba Đình tham dự Lễ Độc lập, đồng lòng thề quyết tâm bảo vệ nền độc lập non trẻ.',
    citation: 'Hồ Chí Minh Toàn tập, tập 4; Biên niên tiểu sử, tập 3.',
  },
  {
    id: 'ev39',
    eraId: 6,
    year: 1945,
    date: '03/09/1945',
    title: 'Phiên họp đầu tiên Chính phủ Lâm thời — Đề ra 06 nhiệm vụ cấp bách diệt giặc đói, giặc dốt',
    location: 'Bắc Bộ Phủ (nay là Nhà khách Chính phủ, số 12 Ngô Quyền), Hà Nội',
    imageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg',
    summary:
      'Ngay sau ngày Quốc khánh, Chủ tịch Hồ Chí Minh chủ trì phiên họp đầu tiên Hội đồng Chính phủ, đề ra 06 nhiệm vụ cấp bách cứu đói, xóa mù chữ, Tổng tuyển cử và xây dựng đời sống mới.',
    context:
      'Đất nước đứng trước thử thách "ngàn cân treo sợi tóc": nạn đói năm 1945 làm hơn 2 triệu đồng bào chết đói, hơn 90% dân số mù chữ, ngân khố chỉ còn 1,2 triệu đồng rách, ngoại xâm bao vây cả hai miền.',
    deepAnalysis:
      'Trong phiên họp đầu tiên, Bác đặt 06 vấn đề bức thiết nhất của đời sống nhân dân lên hàng đầu: (1) Phát động chiến dịch tăng gia sản xuất, lập "hũ gạo cứu đói" (Bác gương mẫu 10 ngày nhịn ăn 1 bữa); (2) Mở chiến dịch Bình dân học vụ chống nạn mù chữ vì "Một dân tộc dốt là một dân tộc yếu"; (3) Tổ chức sớm Tổng tuyển cử với chế độ phổ thông đầu phiếu để có Hiến pháp dân chủ; (4) Mở phong trào giáo dục Cần, Kiệm, Liêm, Chính; (5) Bỏ ngay thuế thân, thuế chợ, thuế đò và cấm hút thuốc phiện; (6) Tuyên bố tín ngưỡng tự do và lương giáo đoàn kết. Chỉ sau một năm, nạn đói cơ bản được đẩy lùi và hơn 2,5 triệu người thoát nạn mù chữ.',
    significance:
      'Khẳng định bản chất nhân văn "việc gì có lợi cho dân phải hết sức làm" của chính quyền cách mạng ngay từ ngày đầu lập nước.',
    keyWorksOrDocs: ['Những nhiệm vụ cấp bách của Nhà nước Việt Nam Dân chủ Cộng hòa (03/09/1945)', 'Thư gửi Ủy ban nhân dân các kỳ, tỉnh, huyện và làng (17/10/1945)'],
    primaryQuote: {
      text: 'Một dân tộc dốt là một dân tộc yếu. Vì vậy tôi đề nghị mở một chiến dịch để chống nạn mù chữ.',
      source: 'Phiên họp đầu tiên Hội đồng Chính phủ (03/09/1945), Hồ Chí Minh Toàn tập, tập 4',
    },
    researchQuestions: [
      'Cách đặt thứ tự ưu tiên 6 nhiệm vụ cấp bách ngày 03/09/1945 cho thấy bài học quản trị quốc gia nào trong bối cảnh khủng hoảng?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 4; Biên niên tiểu sử, tập 3.',
  },
  {
    id: 'ev40',
    eraId: 6,
    year: 1946,
    date: '06/01/1946 & 09/11/1946',
    title: 'Tổng tuyển cử đầu tiên bầu Quốc hội khóa I & thông qua Hiến pháp dân chủ năm 1946',
    location: 'Toàn quốc (từ Bắc chí Nam) & Nhà hát Lớn Hà Nội',
    imageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg',
    summary:
      'Hơn 89% cử tri cả nước (kể cả dưới làn đạn Pháp ở Nam Bộ) đi bỏ phiếu bầu Quốc hội khóa I; ngày 09/11/1946 Quốc hội thông qua Hiến pháp 1946 do Bác làm Trưởng ban soạn thảo.',
    context:
      'Các thế lực phản động và quân đội nước ngoài mưu toan phủ nhận tính hợp pháp của Chính phủ Việt Nam Dân chủ Cộng hòa.',
    deepAnalysis:
      'Ngày 06/01/1946 đi vào lịch sử khi mọi công dân Việt Nam từ 18 tuổi trở lên không phân biệt nam nữ, giàu nghèo, dân tộc, tôn giáo lần đầu tiên cầm lá phiếu thực hiện quyền làm chủ đất nước. Chủ tịch Hồ Chí Minh trúng cử tại Hà Nội với 98,4% số phiếu. Tiếp đó, ngày 09/11/1946, Quốc hội khóa I thông qua Hiến pháp năm 1946 — bản Hiến pháp ngắn gọn, tiến bộ mang đậm tư tưởng pháp quyền dân chủ Hồ Chí Minh, khẳng định Điều 1: "Tất cả quyền bính trong nước là của toàn thể nhân dân Việt Nam".',
    significance:
      'Đặt nền móng pháp lý – hiến định vững chắc cho Nhà nước pháp quyền của Nhân dân, do Nhân dân, vì Nhân dân ở Việt Nam.',
    keyWorksOrDocs: ['Lời kêu gọi quốc dân đi bỏ phiếu (05/01/1946)', 'Hiến pháp nước Việt Nam Dân chủ Cộng hòa năm 1946'],
    primaryQuote: {
      text: 'Ngày mai là một ngày vui sướng của đồng bào ta, vì ngày mai là ngày Tổng tuyển cử, vì ngày mai là một ngày đầu tiên trong lịch sử Việt Nam mà nhân dân ta bắt đầu hưởng dụng quyền dân chủ của mình.',
      source: 'Lời kêu gọi quốc dân đi bỏ phiếu (05/01/1946), Hồ Chí Minh Toàn tập, tập 4',
    },
    researchQuestions: [
      'Những giá trị cốt lõi nào của Hiến pháp năm 1946 vẫn đang được kế thừa và phát huy trong xây dựng Nhà nước pháp quyền XHCN Việt Nam hiện nay?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 4; Biên niên tiểu sử, tập 3.',
  },
  {
    id: 'ev41',
    eraId: 6,
    year: 1946,
    date: '06/03/1946 & 14/09/1946',
    title: 'Hiệp định Sơ bộ, Tạm ước Việt – Pháp và nghệ thuật ngoại giao "Dĩ bất biến, ứng vạn biến"',
    location: 'Hà Nội & Paris (Pháp)',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    summary:
      'Chủ động ký Hiệp định Sơ bộ (06/03/1946) buộc Pháp công nhận Việt Nam là quốc gia tự do, đẩy nhanh 20 vạn quân Tưởng về nước; thăm chính thức nước Pháp và ký Tạm ước (14/09/1946).',
    context:
      'Thực dân Pháp quay lại xâm lược Nam Bộ (23/09/1945) và thỏa thuận với Tưởng Giới Thạch (Hiệp ước Hoa – Pháp 28/02/1946) đưa quân ra miền Bắc, đặt đất nước trước nguy cơ cùng lúc đánh nhiều kẻ thù.',
    deepAnalysis:
      'Trước khi lên đường sang Pháp đàm phán (31/05/1946), Chủ tịch Hồ Chí Minh căn dặn cụ Huỳnh Thúc Kháng phương châm xử thế bất hủ: "Dĩ bất biến, ứng vạn biến" (lấy cái không đổi là độc lập dân tộc và lợi ích tối cao của nhân dân để ứng phó với muôn vàn biến đổi của tình hình). Nhờ quyết định ký Hiệp định Sơ bộ 06/03/1946 và Tạm ước 14/09/1946 đầy bản lĩnh, ta đã loại bỏ được 20 vạn quân Tưởng mà không tốn một viên đạn, tranh thủ thêm hơn 9 tháng hòa bình quý giá để củng cố quân đội, xây dựng hậu phương và cảm hóa nhiều trí thức lớn Việt kiều (Trần Đại Nghĩa, Trần Hữu Tước, Võ Quý Huân...) theo Bác về nước phục vụ kháng chiến.',
    significance:
      'Đỉnh cao nghệ thuật ngoại giao Hồ Chí Minh: kiên định nguyên tắc chiến lược nhưng cực kỳ linh hoạt, mềm dẻo về sách lược.',
    keyWorksOrDocs: ['Hiệp định Sơ bộ Việt – Pháp (06/03/1946)', 'Tạm ước Việt – Pháp (14/09/1946)', 'Thư gửi đồng bào Nam Bộ (31/05/1946)'],
    primaryQuote: {
      text: 'Đồng bào Nam Bộ là dân nước Việt Nam. Sông có thể cạn, núi có thể mòn, song chân lý đó không bao giờ thay đổi!',
      source: 'Thư gửi đồng bào Nam Bộ (31/05/1946), Hồ Chí Minh Toàn tập, tập 4',
    },
    researchQuestions: [
      'Phương châm "Dĩ bất biến, ứng vạn biến" (1946) của Chủ tịch Hồ Chí Minh được vận dụng như thế nào trong đường lối đối ngoại "ngoại giao cây tre" Việt Nam hiện nay?',
    ],
    localConnection:
      'Câu khẳng định đanh thép "Đồng bào Nam Bộ là dân nước Việt Nam" (31/05/1946) đã tiếp thêm sức mạnh phi thường cho quân dân Nam Bộ và Thủ Dầu Một trong những ngày đầu kháng chiến chống Pháp.',
    citation: 'Hồ Chí Minh Toàn tập, tập 4; Biên niên tiểu sử, tập 3.',
  },
  {
    id: 'ev42',
    eraId: 6,
    year: 1946,
    date: '19/12/1946',
    title: 'Ra Lời kêu gọi Toàn quốc kháng chiến — Mở đầu 9 năm kháng chiến trường kỳ',
    location: 'Làng Vạn Phúc, thị xã Hà Đông (nay thuộc quận Hà Đông, Hà Nội)',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    summary:
      'Trước hành động bội ước, gửi tối hậu thư tước vũ khí lực lượng tự vệ Hà Nội của thực dân Pháp, Chủ tịch Hồ Chí Minh viết Lời kêu gọi Toàn quốc kháng chiến tại nhà cụ Nguyễn Văn Dương.',
    context:
      'Thực dân Pháp liên tiếp đánh chiếm Hải Phòng, Lạng Sơn, gây thảm sát ở phố Hàng Bún – Yên Ninh (Hà Nội) và gửi tối hậu thư ngày 18/12/1946 đòi ta đầu hàng.',
    deepAnalysis:
      'Bản thảo viết tay ngắn gọn chưa đầy 200 chữ — được công nhận Bảo vật Quốc gia (2012) — hội tụ trọn vẹn khí phách nghìn năm của dân tộc Việt Nam: "Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta lần nữa! Không! Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ". Lời kêu gọi xác lập rõ đường lối chiến tranh nhân dân: "Bất kỳ đàn ông, đàn bà, bất kỳ người già, người trẻ... hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp để cứu Tổ quốc. Ai có súng dùng súng. Ai có gươm dùng gươm, không có gươm thì dùng cuốc, thuổng, gậy gộc".',
    significance:
      'Lời hịch cứu nước thời đại Hồ Chí Minh, khơi dậy sức mạnh toàn dân tộc bước vào cuộc kháng chiến trường kỳ 9 năm chống thực dân Pháp.',
    keyWorksOrDocs: ['Lời kêu gọi Toàn quốc kháng chiến (19/12/1946 – Bảo vật Quốc gia)'],
    primaryQuote: {
      text: 'Không! Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.',
      source: 'Lời kêu gọi Toàn quốc kháng chiến (19/12/1946), Hồ Chí Minh Toàn tập, tập 4',
    },
    researchQuestions: [
      'Cách mở đầu Lời kêu gọi Toàn quốc kháng chiến bằng câu "Chúng ta muốn hòa bình..." mang giá trị chính nghĩa và ngoại giao như thế nào?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 4; Bảo tàng Lịch sử Quốc gia.',
  },
  {
    id: 'ev43',
    eraId: 6,
    year: 1947,
    date: '03/1947 & 10/1947',
    title: 'Viết hai tác phẩm kinh điển "Đời sống mới" và "Sửa đổi lối làm việc"',
    location: 'Chiến khu Việt Bắc',
    imageUrl: '/assets/hcm-space/card-tac-pham.jpg',
    summary:
      'Xuất bản "Đời sống mới" (03/1947, bút danh Tân Sinh) xây dựng nếp sống văn hóa Cần – Kiệm – Liêm – Chính và "Sửa đổi lối làm việc" (10/1947, bút danh X.Y.Z) về xây dựng Đảng và công tác cán bộ.',
    context:
      'Trong năm đầu toàn quốc kháng chiến, bên cạnh nhiệm vụ đánh giặc, yêu cầu xây dựng lối sống mới trong nhân dân và chấn chỉnh tác phong, chống quan liêu, chủ quan trong đội ngũ cán bộ trở nên cấp bách.',
    deepAnalysis:
      'Trong "Đời sống mới", Bác chỉ rõ: xây dựng văn hóa mới không phải xóa bỏ sạch trơn cái cũ mà là "cái gì cũ mà xấu thì bỏ, cái gì cũ mà tốt thì phát triển thêm, cái gì mới mà hay thì làm". Trong "Sửa đổi lối làm việc" (gồm 6 phần), Bác hệ thống hóa toàn diện khoa học lãnh đạo và đạo đức cán bộ: phê bình và tự phê bình như "rửa mặt hằng ngày", "cán bộ là cái gốc của mọi công việc", 12 điều xây dựng Đảng chân chính cách mạng, 5 đức tính cốt lõi (Nhân, Nghĩa, Trí, Dũng, Liêm) và kiên quyết chống bệnh chủ quan, hẹp hòi, ba hoa, quan liêu.',
    significance:
      'Cẩm nang lý luận mang giá trị trường tồn cho công tác xây dựng văn hóa mới và công tác xây dựng, chỉnh đốn Đảng hiện nay.',
    keyWorksOrDocs: ['Đời sống mới (03/1947)', 'Sửa đổi lối làm việc (10/1947)'],
    primaryQuote: {
      text: 'Cán bộ là cái gốc của mọi công việc. Muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém.',
      source: 'Hồ Chí Minh, Sửa đổi lối làm việc (10/1947), Hồ Chí Minh Toàn tập, tập 5',
    },
    researchQuestions: [
      'Quan điểm "cái cũ tốt thì phát triển, cái mới hay thì làm" trong tác phẩm Đời sống mới (1947) được ứng dụng ra sao trong xây dựng Không gian Văn hóa Hồ Chí Minh tại khu phố?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 5, NXB CTQG Sự thật, 2011.',
  },
  {
    id: 'ev44',
    eraId: 6,
    year: 1948,
    date: '11/06/1948 & 15/10/1949',
    title: 'Ra Lời kêu gọi Thi đua ái quốc và công bố bài báo kinh điển "Dân vận"',
    location: 'Chiến khu Việt Bắc',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    summary:
      'Ngày 11/06/1948 phát động phong trào Thi đua ái quốc toàn dân; ngày 15/10/1949 công bố bài báo "Dân vận" trên báo Sự thật đúc kết phương châm công tác quần chúng.',
    context:
      'Kỷ niệm 1.000 ngày kháng chiến Nam Bộ (11/06/1948), cuộc kháng chiến chuyển sang thế cầm cự và chuẩn bị tổng phản công, đòi hỏi phát huy cao độ sức mạnh tổng hợp của toàn dân.',
    deepAnalysis:
      'Lời kêu gọi Thi đua ái quốc (11/06/1948) nâng thi đua lên tầm chân lý hành động: "Thi đua là yêu nước, yêu nước thì phải thi đua. Và những người thi đua là những người yêu nước nhất", hướng vào ba mục tiêu diệt giặc đói, diệt giặc dốt, diệt giặc ngoại xâm. Một năm sau, bài báo "Dân vận" (15/10/1949, khoảng 600 chữ) trở thành cương lĩnh kinh điển về công tác dân vận: giải thích nước ta là nước dân chủ, bao nhiêu lợi ích đều vì dân, bao nhiêu quyền hạn đều của dân; cán bộ dân vận phải thực hành "Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm" và nhớ nằm lòng câu kết bất hủ: "Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công".',
    significance:
      'Đặt nền móng lý luận và thực tiễn cho phong trào Thi đua yêu nước (11/6 hằng năm) và Ngày truyền thống công tác Dân vận của Đảng (15/10 hằng năm).',
    keyWorksOrDocs: ['Lời kêu gọi Thi đua ái quốc (11/06/1948)', 'Bài báo Dân vận (báo Sự thật số 120, 15/10/1949)'],
    primaryQuote: {
      text: 'Lực lượng của dân rất to. Việc dân vận rất quan trọng. Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công.',
      source: 'Hồ Chí Minh, Dân vận (15/10/1949), Hồ Chí Minh Toàn tập, tập 6',
    },
    researchQuestions: [
      'Cán bộ, công chức Phường Thủ Dầu Một cần thực hành phương châm "Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm" như thế nào trong phục vụ người dân và doanh nghiệp?',
    ],
    localConnection:
      'Phong trào "Dân vận khéo" và "Thi đua yêu nước" gắn với xây dựng khu phố văn minh, hiện đại, nghĩa tình tại Phường Thủ Dầu Một là minh chứng sinh động nhất cho hai văn kiện kinh điển này.',
    citation: 'Hồ Chí Minh Toàn tập, tập 5 và tập 6, NXB CTQG Sự thật, 2011.',
  },
  {
    id: 'ev45',
    eraId: 6,
    year: 1950,
    date: '09/1950 – 10/1950',
    title: 'Trực tiếp ra mặt trận chỉ đạo Chiến dịch Biên giới Thu – Đông 1950',
    location: 'Mặt trận Đông Khê (Cao Bằng – Lạng Sơn)',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    summary:
      'Chủ tịch Hồ Chí Minh trực tiếp băng rừng ra tiền tuyến quan sát trận đánh Đông Khê, động viên bộ đội và chỉ đạo thắng lợi Chiến dịch Biên giới 1950.',
    context:
      'Cách mạng Trung Quốc thành công (10/1949), Liên Xô và các nước XHCN công nhận, thiết lập quan hệ ngoại giao với Việt Nam (01/1950); cần phá vỡ vòng vây biên giới Việt – Trung của thực dân Pháp.',
    deepAnalysis:
      'Mặc dù tuổi đã 60, Chủ tịch Hồ Chí Minh vẫn chống gậy trúc hành quân bộ cùng bộ đội ra tận đài quan sát mặt trận Đông Khê (nơi nhiếp ảnh gia Vũ Năng An ghi lại bức ảnh bất hủ "Bác Hồ ở mặt trận Đông Khê"). Trước trận đánh, Bác gửi thư nhấn mạnh: "Chiến dịch này rất quan trọng không những về quân sự mà cả về chính trị, không những đối với trong nước mà đối với quốc tế". Thắng lợi vang dội của Chiến dịch Biên giới (16/09–14/10/1950) đã giải phóng dải biên giới dài 750 km từ Cao Bằng đến Đình Lập, khai thông cửa ngõ nối Việt Nam với phe xã hội chủ nghĩa và chuyển cuộc kháng chiến sang thế chủ động tiến công chiến lược.',
    significance:
      'Bước ngoặt chiến lược của cuộc kháng chiến chống Pháp; hình ảnh vị Chủ tịch nước trực tiếp ra tiền tuyến cùng chiến sĩ trở thành biểu tượng sức mạnh tinh thần vô địch.',
    keyWorksOrDocs: ['Lời kêu gọi các chiến sĩ trong Chiến dịch Cao – Bắc – Lạng (09/1950)', 'Bức ảnh lịch sử "Bác Hồ quan sát mặt trận Đông Khê"'],
    researchQuestions: [
      'Hình ảnh Chủ tịch Hồ Chí Minh trực tiếp ra mặt trận Đông Khê (1950) phản ánh phong cách lãnh đạo sâu sát thực tiễn như thế nào?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 6; Biên niên tiểu sử, tập 4.',
  },
  {
    id: 'ev46',
    eraId: 6,
    year: 1951,
    date: '11–19/02/1951',
    title: 'Chủ trì Đại hội đại biểu toàn quốc lần thứ II của Đảng tại Chiêm Hóa (Tuyên Quang)',
    location: 'Xã Kim Bình, huyện Chiêm Hóa, tỉnh Tuyên Quang',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    summary:
      'Đọc Báo cáo Chính trị tại Đại hội II — Đại hội đầu tiên tổ chức trong nước; Đảng ra hoạt động công khai với tên Đảng Lao động Việt Nam, bầu Hồ Chí Minh làm Chủ tịch Đảng.',
    context:
      'Cuộc kháng chiến bước sang giai đoạn phát triển mạnh mẽ sau Chiến dịch Biên giới 1950; mỗi nước Đông Dương (Việt Nam, Lào, Campuchia) cần chính đảng riêng phù hợp đặc điểm dân tộc.',
    deepAnalysis:
      'Tại xã Kim Bình (Chiêm Hóa, Tuyên Quang), Chủ tịch Hồ Chí Minh trình bày Báo cáo Chính trị tổng kết 21 năm lãnh đạo của Đảng và đề ra nhiệm vụ đưa kháng chiến đến thắng lợi hoàn toàn. Đại hội thông qua Chính cương mới của Đảng Lao động Việt Nam, xác định tính chất xã hội Việt Nam và nhiệm vụ giải phóng dân tộc gắn với xây dựng chế độ dân chủ nhân dân, bầu Hồ Chí Minh làm Chủ tịch Đảng và đồng chí Trường Chinh làm Tổng Bí thư. Đây cũng là Đại hội đề ra đường lối kết hợp kháng chiến với kiến quốc, bồi dưỡng sức dân.',
    significance:
      'Đại hội Kháng chiến thắng lợi — hoàn chỉnh đường lối cách mạng dân tộc dân chủ nhân dân Việt Nam trong thời kỳ mới.',
    keyWorksOrDocs: ['Báo cáo Chính trị tại Đại hội đại biểu toàn quốc lần thứ II của Đảng (02/1951)'],
    researchQuestions: [
      'Báo cáo Chính trị do Chủ tịch Hồ Chí Minh trình bày tại Đại hội II (1951) đã tổng kết những bài học lớn nào về công tác xây dựng Đảng?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 7; Văn kiện Đảng toàn tập, tập 12.',
  },
  {
    id: 'ev47',
    eraId: 6,
    year: 1954,
    date: '07/05/1954 & 21/07/1954',
    title: 'Chiến thắng lịch sử Điện Biên Phủ và ký Hiệp định Genève lập lại hòa bình',
    location: 'Điện Biên Phủ & Genève (Thụy Sĩ)',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    summary:
      'Lãnh đạo quân và dân ta làm nên Chiến thắng Điện Biên Phủ "lừng lẫy năm châu, chấn động địa cầu" (07/05/1954), buộc Pháp ký Hiệp định Genève (21/07/1954) công nhận độc lập, chủ quyền Việt Nam.',
    context:
      'Thực dân Pháp với viện trợ Mỹ lập kế hoạch Navarre, xây dựng Điện Biên Phủ thành "pháo đài bất khả xâm phạm" nhằm tìm lối thoát danh dự trong chiến tranh Đông Dương.',
    deepAnalysis:
      'Tháng 12/1953, tại lán Tỉn Keo (Định Hóa, Thái Nguyên), Chủ tịch Hồ Chí Minh cùng Bộ Chính trị quyết định mở Chiến dịch Điện Biên Phủ. Khi giao nhiệm vụ cho Đại tướng Võ Nguyên Giáp, Bác căn dặn ngắn gọn mà sâu sắc: "Trao cho chú toàn quyền... Trận này rất quan trọng, phải đánh cho thắng! Chắc thắng mới đánh, không chắc thắng không đánh" — tạo cơ sở bản lĩnh để Đại tướng chuyển phương châm từ "đánh nhanh thắng nhanh" sang "đánh chắc tiến chắc". Sau 56 ngày đêm "khoét núi, ngủ hầm, mưa dầm, cơm vắt", ngày 07/05/1954, cờ "Quyết chiến Quyết thắng" tung bay trên hầm tướng De Castries. Ngày 21/07/1954, Hiệp định Genève được ký kết, giải phóng hoàn toàn miền Bắc.',
    significance:
      'Chấm dứt ách thống trị của thực dân Pháp tại Việt Nam, mở đầu sự sụp đổ không thể cứu vãn của chủ nghĩa thực dân cũ trên phạm vi toàn thế giới.',
    keyWorksOrDocs: ['Thư khen ngợi bộ đội, dân công, thanh niên xung phong và đồng bào Tây Bắc chiến thắng Điện Biên Phủ (08/05/1954)'],
    primaryQuote: {
      text: 'Thắng lợi tuy lớn nhưng mới là bắt đầu. Chúng ta không nên vì thắng mà kiêu, không nên chủ quan khinh địch.',
      source: 'Thư khen ngợi chiến thắng Điện Biên Phủ (08/05/1954), Hồ Chí Minh Toàn tập, tập 8',
    },
    researchQuestions: [
      'Lời căn dặn "Chắc thắng mới đánh, không chắc thắng không đánh" và cảnh báo "không nên vì thắng mà kiêu" của Bác thể hiện tầm vóc lãnh đạo khoa học nào?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 8; Biên niên tiểu sử, tập 5.',
  },

  // ======================== THỜI KỲ 7: 1954 – 1969 (10 MỐC) ========================
  {
    id: 'ev48',
    eraId: 7,
    year: 1954,
    date: '10/10/1954 & 01/01/1955',
    title: 'Tiếp quản Thủ đô Hà Nội và khởi đầu công cuộc xây dựng miền Bắc XHCN',
    location: 'Thủ đô Hà Nội & Đền Hùng (Phú Thọ)',
    imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
    summary:
      'Trước khi về tiếp quản Thủ đô, Bác thăm Đền Hùng (19/09/1954) dặn Đại đoàn Quân Tiên phong: "Các Vua Hùng đã có công dựng nước, Bác cháu ta phải cùng nhau giữ lấy nước".',
    context:
      'Miền Bắc hoàn toàn giải phóng sau Hiệp định Genève, bước vào thời kỳ hàn gắn vết thương chiến tranh, khôi phục kinh tế trong bối cảnh đất nước tạm thời bị chia cắt ở vĩ tuyến 17.',
    deepAnalysis:
      'Ngày 19/09/1954, trên đường từ Chiến khu Việt Bắc trở về Thủ đô, Chủ tịch Hồ Chí Minh dừng chân tại Đền Giếng (Khu Di tích Đền Hùng) trò chuyện với cán bộ, chiến sĩ Đại đoàn Quân Tiên phong chuẩn bị tiến vào tiếp quản Hà Nội và để lại câu nói bất hủ về đạo lý giữ nước. Ngày 10/10/1954, Thủ đô Hà Nội rợp bóng cờ hoa đón đoàn quân chiến thắng; ngày 01/01/1955, Bác cùng Trung ương Đảng, Chính phủ ra mắt đồng bào Thủ đô tại Quảng trường Ba Đình. Trong Phủ Chủ tịch, Bác từ chối ở tòa nhà Phủ Toàn quyền nguy nga mà chọn sống trong căn nhà nhỏ của người thợ điện (Nhà 54).',
    significance:
      'Mở ra giai đoạn xây dựng miền Bắc thành hậu phương lớn vững chắc về mọi mặt cho sự nghiệp đấu tranh thống nhất nước nhà.',
    keyWorksOrDocs: ['Bài nói chuyện với cán bộ, chiến sĩ Đại đoàn Quân Tiên phong tại Đền Hùng (19/09/1954)', 'Lời kêu gọi nhân ngày Thủ đô giải phóng (10/10/1954)'],
    primaryQuote: {
      text: 'Các Vua Hùng đã có công dựng nước, Bác cháu ta phải cùng nhau giữ lấy nước.',
      source: 'Nói chuyện tại Đền Hùng (19/09/1954), Hồ Chí Minh Toàn tập, tập 9',
    },
    researchQuestions: [
      'Việc Chủ tịch Hồ Chí Minh từ chối ở Phủ Toàn quyền mà chọn căn nhà nhỏ của người thợ điện (1954) gửi đi thông điệp đạo đức công vụ gì cho đội ngũ lãnh đạo?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 9; Biên niên tiểu sử, tập 6.',
  },
  {
    id: 'ev49',
    eraId: 7,
    year: 1958,
    date: '05/1958 & 12/1958',
    title: 'Dọn về Nhà sàn gỗ giản dị tại Phủ Chủ tịch & xuất bản tác phẩm "Đạo đức cách mạng"',
    location: 'Khu Phủ Chủ tịch, Hà Nội',
    imageUrl: '/assets/hcm-space/relic_nha_san.jpg',
    summary:
      'Ngày 17/05/1958 chuyển về sống và làm việc tại Nhà sàn gỗ hai tầng bên ao cá; tháng 12/1958 công bố tác phẩm kinh điển "Đạo đức cách mạng" (bút danh Trần Lực).',
    context:
      'Miền Bắc hoàn thành khôi phục kinh tế, bước vào kế hoạch 3 năm cải tạo và phát triển kinh tế – văn hóa (1958–1960); trong điều kiện hòa bình, một bộ phận cán bộ bắt đầu nảy sinh tư tưởng hưởng lạc, công thần.',
    deepAnalysis:
      'Ngôi Nhà sàn gỗ do kiến trúc sư Nguyễn Văn Ninh thiết kế theo gợi ý của Bác từ hình ảnh nhà sàn đồng bào các dân tộc Việt Bắc — tầng dưới thoáng mát họp Bộ Chính trị và tiếp khách thân mật, tầng trên gồm hai phòng nhỏ làm việc và nghỉ ngơi, hòa quyện với vườn cây, ao cá. Suốt 11 năm sống tại đây, Bác giữ nếp sống thanh bạch: áo kaki bạc màu, đôi dép cao su, bữa cơm đạm bạc. Cùng năm đó, tác phẩm "Đạo đức cách mạng" (12/1958) khẳng định đạo đức cách mạng là cái gốc của người cách mạng trong thời bình: "quyết tâm suốt đời đấu tranh cho Đảng, cho cách mạng... đặt lợi ích của Đảng và của nhân dân lao động lên trên, lên trước lợi ích riêng của cá nhân mình".',
    significance:
      'Thống nhất tuyệt đối giữa tư tưởng lý luận ("Đạo đức cách mạng") và hành động nêu gương hằng ngày (Nhà sàn Phủ Chủ tịch).',
    keyWorksOrDocs: ['Đạo đức cách mạng (Tạp chí Học tập, 12/1958)', 'Di tích Nhà sàn Bác Hồ tại Khu Phủ Chủ tịch'],
    primaryQuote: {
      text: 'Làm cách mạng để cải tạo xã hội cũ thành xã hội mới là một sự nghiệp rất vẻ vang, nhưng nó cũng là một nhiệm vụ rất nặng nề, một cuộc đấu tranh rất phức tạp, lâu dài, gian khổ. Sức có mạnh mới gánh được nặng và đi được xa. Người cách mạng phải có đạo đức cách mạng làm nền tảng, mới hoàn thành được nhiệm vụ cách mạng vẻ vang.',
      source: 'Hồ Chí Minh, Đạo đức cách mạng (12/1958), Hồ Chí Minh Toàn tập, tập 11',
    },
    researchQuestions: [
      'Tác phẩm "Đạo đức cách mạng" (1958) chỉ rõ những biểu hiện nào của chủ nghĩa cá nhân khi cán bộ bước vào thời kỳ hòa bình, xây dựng?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 11; Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch.',
  },
  {
    id: 'ev50',
    eraId: 7,
    year: 1959,
    date: '28/11/1959',
    title: 'Phát động "Tết trồng cây" — Khơi nguồn tư tưởng phát triển xanh và trồng người',
    location: 'Báo Nhân Dân & Công viên Thống Nhất, Hà Nội (Xuân 1960)',
    imageUrl: '/assets/hcm-space/bac-trong-cay-card.jpg',
    summary:
      'Đăng bài "Tết trồng cây" trên báo Nhân Dân (28/11/1959) kêu gọi mỗi người trồng cây đầu Xuân để bảo vệ sinh thái, làm đẹp quê hương và gắn liền với chiến lược "trồng người".',
    context:
      'Hướng tới kỷ niệm 30 năm thành lập Đảng (03/02/1960) và xây dựng cảnh quan môi trường xanh – sạch – đẹp trên miền Bắc.',
    deepAnalysis:
      'Với tầm nhìn sinh thái học đi trước thời đại hàng thập kỷ, Bác phân tích cụ thể lợi ích lâu dài cả về kinh tế, khí hậu và mỹ quan đô thị của việc trồng cây: "Việc này tốn kém ít mà lợi ích rất nhiều... Đó cũng là một cuộc thi đua dài hạn nhưng nhẹ nhàng mà tất cả mọi người — từ các cụ phụ lão đến các em nhi đồng — đều có thể hăng hái tham gia". Ngày 11/01/1960, Bác trực tiếp trồng cây đa tại Công viên Thống Nhất mở đầu Tết trồng cây đầu tiên. Từ đó, tư tưởng "Mùa xuân là Tết trồng cây, làm cho đất nước càng ngày càng xuân" trở thành nét đẹp văn hóa truyền thống của dân tộc Việt Nam.',
    significance:
      'Đặt nền tảng cho tư duy phát triển bền vững, bảo vệ môi trường sống hài hòa với thiên nhiên và chiến lược phát triển con người toàn diện.',
    keyWorksOrDocs: ['Bài viết Tết trồng cây (báo Nhân Dân số 2082, 28/11/1959)'],
    primaryQuote: {
      text: 'Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.',
      source: 'Hồ Chí Minh, Nói chuyện tại lớp học chính trị của giáo viên (13/09/1958), Hồ Chí Minh Toàn tập, tập 11',
    },
    researchQuestions: [
      'Phong trào "Tết trồng cây" của Bác Hồ mang lại ý nghĩa thiết thực nào trong ứng phó biến đổi khí hậu và xây dựng đô thị xanh tại Phường Thủ Dầu Một?',
    ],
    localConnection:
      'Hằng năm vào dịp đầu Xuân và kỷ niệm 19/5, Đảng bộ và Nhân dân Phường Thủ Dầu Một duy trì phong trào trồng cây xanh đô thị, tuyến đường hoa kiểu mẫu học tập theo Bác.',
    citation: 'Hồ Chí Minh Toàn tập, tập 11 và tập 12, NXB CTQG Sự thật, 2011.',
  },
  {
    id: 'ev51',
    eraId: 7,
    year: 1960,
    date: '05–10/09/1960',
    title: 'Chủ trì Đại hội đại biểu toàn quốc lần thứ III của Đảng — Xác định hai nhiệm vụ chiến lược',
    location: 'Thủ đô Hà Nội',
    imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
    summary:
      'Đại hội III thông qua đường lối tiến hành đồng thời hai nhiệm vụ chiến lược: cách mạng XHCN ở miền Bắc và cách mạng dân tộc dân chủ nhân dân ở miền Nam, thống nhất Tổ quốc.',
    context:
      'Miền Nam bước vào cao trào Đồng Khởi (1959–1960), Mặt trận Dân tộc giải phóng miền Nam Việt Nam sắp ra đời (20/12/1960); miền Bắc chuẩn bị Kế hoạch 5 năm lần thứ nhất (1961–1965).',
    deepAnalysis:
      'Trong Diễn văn khai mạc Đại hội III, Chủ tịch Hồ Chí Minh khẳng định chân lý lịch sử: "Đại hội lần này là Đại hội xây dựng chủ nghĩa xã hội ở miền Bắc và đấu tranh hòa bình thống nhất nước nhà". Đại hội xác định rõ mối quan hệ biện chứng không thể tách rời: miền Bắc giữ vai trò quyết định nhất đối với toàn bộ sự nghiệp cách mạng cả nước; miền Nam giữ vai trò quyết định trực tiếp đối với sự nghiệp đánh đổ ách thống trị của đế quốc Mỹ và tay sai. Đại hội bầu Chủ tịch Hồ Chí Minh tiếp tục giữ chức Chủ tịch Ban Chấp hành Trung ương Đảng và đồng chí Lê Duẩn làm Bí thư thứ nhất.',
    significance:
      'Hoạch định đường lối chiến lược đúng đắn, sáng tạo cho suốt 15 năm xây dựng miền Bắc và giải phóng miền Nam, thống nhất đất nước.',
    keyWorksOrDocs: ['Diễn văn khai mạc Đại hội đại biểu toàn quốc lần thứ III của Đảng (05/09/1960)'],
    primaryQuote: {
      text: 'Dân tộc ta là một, nước Việt Nam là một. Nhân dân ta nhất định sẽ vượt tất cả mọi khó khăn và thực hiện kỳ được "thống nhất nước nhà, Nam Bắc một nhà".',
      source: 'Diễn văn khai mạc Đại hội III (05/09/1960), Hồ Chí Minh Toàn tập, tập 12',
    },
    researchQuestions: [
      'Mối quan hệ giữa hai nhiệm vụ chiến lược Bắc – Nam do Đại hội III (1960) xác định thể hiện tinh thần đoàn kết toàn dân tộc như thế nào?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 12; Văn kiện Đảng toàn tập, tập 21.',
  },
  {
    id: 'ev52',
    eraId: 7,
    year: 1961,
    date: '15/05/1961',
    title: 'Gửi thư căn dặn "5 Điều Bác Hồ dạy" thiếu niên, nhi đồng cả nước',
    location: 'Hà Nội',
    imageUrl: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
    summary:
      'Nhân kỷ niệm 20 năm thành lập Đội Thiếu niên Tiền phong (15/05/1941–15/05/1961), Bác gửi thư căn dặn 05 điều ngắn gọn, súc tích trở thành phương châm tu dưỡng của nhiều thế hệ trẻ Việt Nam.',
    context:
      'Cả nước đẩy mạnh sự nghiệp giáo dục thế hệ măng non — "những người chủ tương lai của nước nhà".',
    deepAnalysis:
      'Chỉ với 5 câu ngắn gọn, giản dị đến mức mọi em nhỏ đều dễ thuộc, dễ nhớ và dễ làm theo: (1) Yêu Tổ quốc, yêu đồng bào; (2) Học tập tốt, lao động tốt; (3) Đoàn kết tốt, kỷ luật tốt; (4) Giữ gìn vệ sinh thật tốt; (5) Khiêm tốn, thật thà, dũng cảm — Chủ tịch Hồ Chí Minh đã khái quát đầy đủ 5 trụ cột của giáo dục nhân cách hiện đại: Đức – Trí – Thể – Mỹ – Kỹ năng sống. Tháng 5/1965, Bác bổ sung từ "thật" vào điều 4 ("Giữ gìn vệ sinh thật tốt") để nhấn mạnh ý thức kỷ luật và chăm sóc sức khỏe cộng đồng.',
    significance:
      'Di sản giáo dục đạo đức chuẩn mực và gần gũi nhất dành cho thanh thiếu nhi Việt Nam suốt hơn 6 thập kỷ qua.',
    keyWorksOrDocs: ['Thư gửi thiếu niên, nhi đồng toàn quốc nhân dịp kỷ niệm 20 năm ngày thành lập Đội TNTP (15/05/1961)'],
    primaryQuote: {
      text: 'Yêu Tổ quốc, yêu đồng bào / Học tập tốt, lao động tốt / Đoàn kết tốt, kỷ luật tốt / Giữ gìn vệ sinh thật tốt / Khiêm tốn, thật thà, dũng cảm.',
      source: 'Thư gửi thiếu niên, nhi đồng (15/05/1961), Hồ Chí Minh Toàn tập, tập 13',
    },
    researchQuestions: [
      'Cấu trúc "5 Điều Bác Hồ dạy" phản ánh triết lý giáo dục toàn diện (Đức – Trí – Thể – Mỹ) như thế nào trong môi trường trường học hiện nay?',
    ],
    localConnection:
      '100% trường tiểu học, THCS và Không gian Văn hóa Thiếu nhi trên địa bàn Phường Thủ Dầu Một đều đặt "5 Điều Bác Hồ dạy" làm chuẩn mực thi đua rèn luyện đội viên.',
    citation: 'Hồ Chí Minh Toàn tập, tập 13, NXB CTQG Sự thật, 2011.',
  },
  {
    id: 'ev53',
    eraId: 7,
    year: 1962,
    date: '04/02/1962 & 20/10/1962',
    title: 'Thăm gia đình lao động nghèo đêm Giao thừa & câu nói bất hủ "Miền Nam ở trong trái tim tôi"',
    location: 'Ngõ Lý Thái Tổ (Hà Nội) & Phủ Chủ tịch',
    imageUrl: '/assets/hcm-space/bac-tham-gia-dinh-ngheo-dem-giao-thua.jpg',
    summary:
      'Đêm Giao thừa Tết Nhâm Dần (04/02/1962) thăm gia đình chị Nguyễn Thị Tín làm nghề gánh nước thuê; ngày 20/10/1962 đón Đoàn Mặt trận Dân tộc giải phóng miền Nam lần đầu ra thăm miền Bắc.',
    context:
      'Đồng bào miền Nam đang anh dũng chiến đấu chống chiến lược "Chiến tranh đặc biệt" của Mỹ – Diệm; miền Bắc vừa xây dựng kinh tế vừa chắt chiu chi viện cho miền Nam ruột thịt.',
    deepAnalysis:
      'Đêm Giao thừa năm 1962, Bác bất ngờ đến thăm gia đình chị Nguyễn Thị Tín — người phụ nữ góa chồng nuôi 4 con nhỏ trong căn nhà chật hẹp, hỏi han từng tấm áo, nồi bánh chưng và căn dặn lãnh đạo thành phố phải quan tâm tạo công ăn việc làm cho những người lao động nghèo khó nhất ("Bác không đến thăm những gia đình như thế này thì còn đến thăm ai!"). Tháng 10/1962, khi đón Đoàn đại biểu Mặt trận Dân tộc giải phóng miền Nam do Giáo sư Nguyễn Văn Hiếu dẫn đầu ra thăm miền Bắc, Bác đặt bàn tay lên ngực trái và xúc động nói: "Bác chẳng có gì tặng các cô các chú, chỉ có cái này — hình ảnh miền Nam yêu quý luôn ở trong trái tim tôi".',
    significance:
      'Kết tinh chiều sâu nhân ái vô bờ bến của Chủ tịch Hồ Chí Minh đối với người dân nghèo khổ và đồng bào miền Nam ruột thịt.',
    keyWorksOrDocs: ['Tư liệu Báo Nhân Dân & Bảo tàng Hồ Chí Minh về Tết Nhâm Dần 1962 và Đoàn đại biểu miền Nam (10/1962)'],
    primaryQuote: {
      text: 'Hình ảnh miền Nam yêu quý luôn ở trong trái tim tôi.',
      source: 'Nói chuyện khi tiếp Đoàn đại biểu Mặt trận Dân tộc giải phóng miền Nam (20/10/1962), Hồ Chí Minh – Biên niên tiểu sử, tập 8',
    },
    researchQuestions: [
      'Cách Bác Hồ thăm hỏi gia đình chị Nguyễn Thị Tín đêm Giao thừa (1962) gợi bài học sâu sắc nào cho công tác an sinh xã hội, chăm lo hộ cận nghèo ở cơ sở?',
    ],
    localConnection:
      'Tình cảm thiêng liêng "Miền Nam luôn ở trong trái tim tôi" là động lực tinh thần sâu sắc thôi thúc quân dân Thủ Dầu Một – Bình Dương – Sài Gòn kiên cường chiến đấu và xây dựng quê hương nghĩa tình hôm nay.',
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 8, NXB CTQG Sự thật, 2016.',
  },
  {
    id: 'ev54',
    eraId: 7,
    year: 1965,
    date: '05/1965 – 05/1969',
    title: 'Khởi thảo và hoàn chỉnh tài liệu "Tuyệt đối bí mật" — Bản Di chúc thiêng liêng',
    location: 'Nhà sàn Phủ Chủ tịch, Hà Nội',
    imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
    summary:
      'Từ dịp sinh nhật tuổi 75 (10/05/1965) đến tháng 5/1969, Bác lặng lẽ tự tay viết, bổ sung và sửa chữa nhiều lần Bản Di chúc — cương lĩnh hành động xây dựng đất nước sau chiến tranh.',
    context:
      'Đế quốc Mỹ đưa quân viễn chinh vào miền Nam và leo thang đánh phá ác liệt miền Bắc; sức khỏe của Bác giảm sút dần nhưng trí tuệ vẫn minh mẫn phi thường.',
    deepAnalysis:
      'Trong suốt 4 năm (1965, 1968, 1969), vào dịp trung tuần tháng 5 hằng năm, từ 9 đến 10 giờ sáng tại phòng làm việc trên Nhà sàn, Bác lặng lẽ mở phong bì ghi chữ "Tuyệt đối bí mật" để viết và cân nhắc từng chữ của Bản Di chúc. Tác phẩm chỉ khoảng 1.000 chữ nhưng chứa đựng tầm nhìn chiến lược vượt thời gian về 5 vấn đề lớn: (1) Trước hết nói về Đảng — giữ gìn sự đoàn kết như giữ gìn con ngươi của mắt mình, thực hành dân chủ rộng rãi, tự phê bình và phê bình, mỗi đảng viên phải thực sự thấm nhuần đạo đức cách mạng; (2) Bồi dưỡng thế hệ cách mạng cho đời sau (đoàn viên, thanh niên vừa "hồng" vừa "chuyên"); (3) Chăm lo nhân dân lao động, miễn thuế nông nghiệp 1 năm sau chiến tranh, chăm sóc thương binh liệt sĩ, phụ nữ và kế hoạch xây dựng lại đất nước "đàng hoàng hơn, to đẹp hơn"; (4) Khôi phục đoàn kết trong phong trào cộng sản quốc tế; (5) Về việc riêng: không tổ chức điếu phúng linh đình để khỏi lãng phí thì giờ và tiền bạc của nhân dân.',
    significance:
      'Văn kiện lịch sử vô giá kết tinh toàn bộ tư tưởng, đạo đức, tâm hồn và trí tuệ Hồ Chí Minh; được công nhận là Bảo vật Quốc gia (2012).',
    keyWorksOrDocs: ['Bản Di chúc của Chủ tịch Hồ Chí Minh (1965–1969 – Bảo vật Quốc gia)'],
    primaryQuote: {
      text: 'Đảng ta là một Đảng cầm quyền. Mỗi đảng viên và cán bộ phải thật sự thấm nhuần đạo đức cách mạng, thật sự cần kiệm liêm chính, chí công vô tư. Phải giữ gìn Đảng ta thật trong sạch, phải xứng đáng là người lãnh đạo, là người đầy tớ thật trung thành của nhân dân.',
      source: 'Di chúc của Chủ tịch Hồ Chí Minh (1969), Hồ Chí Minh Toàn tập, tập 15',
    },
    researchQuestions: [
      'Vì sao ngay dòng đầu tiên bàn về công việc tương lai trong Bản Di chúc, Chủ tịch Hồ Chí Minh lại viết "Trước hết nói về Đảng"?',
      'Quan điểm "vừa là người lãnh đạo, vừa là người đầy tớ thật trung thành của nhân dân" đặt ra yêu cầu cụ thể gì đối với cán bộ, công chức hiện nay?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 15, NXB CTQG Sự thật, 2011.',
  },
  {
    id: 'ev55',
    eraId: 7,
    year: 1966,
    date: '17/07/1966',
    title: 'Ra Lời kêu gọi chống Mỹ cứu nước: "Không có gì quý hơn độc lập, tự do"',
    location: 'Đài Tiếng nói Việt Nam, Hà Nội',
    imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
    summary:
      'Trước việc đế quốc Mỹ leo thang ném bom Hà Nội, Hải Phòng, Chủ tịch Hồ Chí Minh phát đi Lời kêu gọi đanh thép khẳng định chân lý bất hủ của thời đại.',
    context:
      'Ngày 29/06/1966, máy bay Mỹ lần đầu ném bom kho xăng Đức Giang (Hà Nội) và Hải Phòng, hòng khuất phục ý chí của nhân dân Việt Nam bằng sức mạnh hủy diệt.',
    deepAnalysis:
      'Bản thảo đánh máy có bút tích sửa tay của Bác (Bảo vật Quốc gia năm 2012) vang lên qua làn sóng Đài Tiếng nói Việt Nam sáng 17/07/1966 đã thổi bùng khí thế đánh Mỹ cứu nước khắp hai miền Nam – Bắc và làm lay động lương tri nhân loại tiến bộ khắp thế giới: "Chiến tranh có thể kéo dài 5 năm, 10 năm, 20 năm hoặc lâu hơn nữa. Hà Nội, Hải Phòng và một số thành phố, xí nghiệp có thể bị tàn phá, song nhân dân Việt Nam quyết không sợ! Không có gì quý hơn độc lập, tự do. Đến ngày thắng lợi, nhân dân ta sẽ xây dựng lại đất nước ta đàng hoàng hơn, to đẹp hơn!".',
    significance:
      'Đúc kết chân lý vĩnh cửu của dân tộc Việt Nam và các dân tộc bị áp bức trên thế giới trong mọi thời đại.',
    keyWorksOrDocs: ['Lời kêu gọi đồng bào và chiến sĩ cả nước (17/07/1966 – Bảo vật Quốc gia)'],
    primaryQuote: {
      text: 'Không có gì quý hơn độc lập, tự do. Đến ngày thắng lợi, nhân dân ta sẽ xây dựng lại đất nước ta đàng hoàng hơn, to đẹp hơn!',
      source: 'Lời kêu gọi đồng bào và chiến sĩ cả nước (17/07/1966), Hồ Chí Minh Toàn tập, tập 15',
    },
    researchQuestions: [
      'Chân lý "Không có gì quý hơn độc lập, tự do" có ý nghĩa thời sự gì trong bối cảnh bảo vệ chủ quyền quốc gia và hội nhập quốc tế hiện nay?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 15; Bảo tàng Hồ Chí Minh.',
  },
  {
    id: 'ev56',
    eraId: 7,
    year: 1969,
    date: '03/02/1969',
    title: 'Công bố bài viết "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân"',
    location: 'Báo Nhân Dân (số 5409), Hà Nội',
    imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
    summary:
      'Nhân kỷ niệm 39 năm ngày thành lập Đảng, Bác viết bài báo mang tính di huấn (bút danh T.L) chỉ mặt đặt tên "giặc nội xâm" là chủ nghĩa cá nhân và đề ra giải pháp xây dựng Đảng.',
    context:
      '7 tháng trước khi đi xa, dù sức khỏe yếu, Bác đặc biệt trăn trở trước những biểu hiện suy thoái tư tưởng, quan liêu, tham ô, mất đoàn kết ở một số cán bộ, đảng viên.',
    deepAnalysis:
      'Trong tác phẩm ngắn gọn mà sắc bén bậc nhất này, Bác khẳng định đại đa số cán bộ, đảng viên ta tốt, hăng hái hy sinh vì dân vì nước; nhưng cũng thẳng thắn chỉ ra một số ít cán bộ bị "chủ nghĩa cá nhân" chi phối dẫn tới ngại gian khổ, sa vào tham ô, hủ hóa, lãng phí, xa hoa, tham danh trục lợi, thích địa vị quyền hành, coi thường tập thể, độc đoán chuyên quyền, xa rời quần chúng. Người chỉ rõ: "Chủ nghĩa cá nhân đẻ ra trăm thứ bệnh nguy hiểm" và yêu cầu toàn Đảng phải đẩy mạnh phê bình, tự phê bình, học tập lý luận gắn với thực hành, lắng nghe ý kiến nhân dân và nêu gương đạo đức.',
    significance:
      'Tuyên ngôn chống suy thoái đạo đức, phòng chống tham nhũng, tiêu cực — kim chỉ nam trực tiếp cho công tác xây dựng, chỉnh đốn Đảng và Quy định 144-QĐ/TW ngày nay.',
    keyWorksOrDocs: ['Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân (03/02/1969)'],
    primaryQuote: {
      text: 'Do cá nhân chủ nghĩa mà ngại gian khổ, khó khăn, sa vào tham ô, hủ hóa, lãng phí, xa hoa... Phải kiên quyết quét sạch chủ nghĩa cá nhân, nâng cao đạo đức cách mạng, bồi dưỡng tư tưởng tập thể, tinh thần đoàn kết, tính tổ chức và tính kỷ luật.',
      source: 'Hồ Chí Minh, Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân (03/02/1969), Hồ Chí Minh Toàn tập, tập 15',
    },
    researchQuestions: [
      'Vì sao Chủ tịch Hồ Chí Minh coi "chủ nghĩa cá nhân" là nguồn gốc đẻ ra các tệ nạn tham ô, quan liêu, lãng phí và giải pháp khắc phục cốt lõi là gì?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 15, NXB CTQG Sự thật, 2011.',
  },
  {
    id: 'ev57',
    eraId: 7,
    year: 1969,
    date: '02/09/1969',
    title: 'Chủ tịch Hồ Chí Minh từ trần tại Nhà số 67, để lại Di chúc bất hủ',
    location: 'Nhà số 67, Khu Phủ Chủ tịch, Hà Nội',
    imageUrl: '/assets/hcm-space/anh-bac.png',
    summary:
      'Lúc 9 giờ 47 phút sáng ngày 02/09/1969 — đúng ngày Quốc khánh lần thứ 24 — Chủ tịch Hồ Chí Minh từ trần, hưởng thọ 79 tuổi, để lại niềm tiếc thương vô hạn cho toàn dân tộc và nhân loại tiến bộ.',
    context:
      'Những ngày cuối cùng trên giường bệnh tại Nhà 67, mỗi khi tỉnh lại, Bác vẫn hỏi tin chiến thắng miền Nam, hỏi tình hình đê điều phòng lụt cho dân và muốn nghe một câu dân ca ví giặm quê hương.',
    deepAnalysis:
      'Trọn 79 mùa xuân cống hiến không ngừng nghỉ, không một phút giây riêng tư, Chủ tịch Hồ Chí Minh ra đi thanh thản trong căn nhà nhỏ giản dị số 67, trên bàn làm việc vẫn còn cuốn sách đang đọc dở và tờ lịch mở đúng ngày 02/09/1969. Như nhà thơ Tố Hữu viết: "Bác để tình thương cho chúng con / Một đời thanh bạch chẳng vàng son". Điều duy nhất Bác nuối tiếc trước lúc đi xa là "không được phục vụ lâu hơn nữa, nhiều hơn nữa" cho Tổ quốc và Nhân dân.',
    significance:
      'Trái tim vĩ đại ngừng đập nhưng tư tưởng, đạo đức, phương pháp và phong cách Hồ Chí Minh trở thành ngọn đuốc vĩnh hằng dẫn dắt dân tộc Việt Nam đi tới tương lai.',
    keyWorksOrDocs: ['Thông cáo đặc biệt của Ban Chấp hành Trung ương Đảng, Quốc hội, Chính phủ và Mặt trận Tổ quốc Việt Nam (03/09/1969)', 'Di tích Nhà 67 tại Phủ Chủ tịch'],
    primaryQuote: {
      text: 'Cả đời tôi hết lòng hết sức phục vụ Tổ quốc, phục vụ cách mạng, phục vụ nhân dân. Nay dù phải từ biệt thế giới này, tôi không có điều gì phải hối hận, chỉ tiếc là tiếc rằng không được phục vụ lâu hơn nữa, nhiều hơn nữa.',
      source: 'Di chúc của Chủ tịch Hồ Chí Minh (1969), Hồ Chí Minh Toàn tập, tập 15',
    },
    researchQuestions: [
      'Điều gì tạo nên sức lay động trường tồn trong nhân cách và cuộc đời 79 mùa xuân "không một chút riêng tư" của Chủ tịch Hồ Chí Minh?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 15; Biên niên tiểu sử, tập 10.',
  },

  // ======================== THỜI KỲ 8: 1969 – NAY: DI SẢN BẤT HỦ (6 MỐC) ========================
  {
    id: 'ev58',
    eraId: 8,
    year: 1969,
    date: '09/09/1969',
    title: 'Lễ truy điệu trọng thể tại Quảng trường Ba Đình & 05 lời thề thiêng liêng thực hiện Di chúc',
    location: 'Quảng trường Ba Đình, Hà Nội',
    imageUrl: '/assets/hcm-space/chandungbac.png',
    summary:
      'Hơn 25 vạn đồng bào và hơn 40 đoàn đại biểu quốc tế dự Lễ truy điệu; toàn Đảng, toàn quân, toàn dân đồng thanh tuyên thệ 05 lời thề biến đau thương thành hành động cách mạng.',
    context:
      'Cả nước và bạn bè quốc tế khắp năm châu để tang vị lãnh tụ kiệt xuất của dân tộc Việt Nam và phong trào giải phóng dân tộc thế giới.',
    deepAnalysis:
      'Trong Điếu văn lịch sử của Ban Chấp hành Trung ương Đảng tại Quảng trường Ba Đình, Bí thư thứ nhất Lê Duẩn khẳng định: "Dân tộc ta, nhân dân ta, non sông đất nước ta đã sinh ra Hồ Chủ tịch, người anh hùng dân tộc vĩ đại, và chính Người đã làm rạng rỡ dân tộc ta, nhân dân ta và non sông đất nước ta". Trước anh linh Người, toàn Đảng, toàn dân giơ tay tuyên thệ 05 lời thề sắt son: giữ vững độc lập thống nhất Tổ quốc, phấn đấu thực hiện lý tưởng XHCN, giữ gìn đoàn kết thống nhất trong Đảng, phát huy tinh thần quốc tế trong sáng và suốt đời học tập đạo đức, tác phong của Người.',
    significance:
      'Khởi đầu phong trào toàn dân học tập, thực hiện Di chúc của Chủ tịch Hồ Chí Minh — sức mạnh tinh thần đưa cuộc kháng chiến chống Mỹ đến toàn thắng.',
    keyWorksOrDocs: ['Điếu văn của Ban Chấp hành Trung ương Đảng Lao động Việt Nam (09/09/1969)'],
    primaryQuote: {
      text: 'Dân tộc ta, nhân dân ta, non sông đất nước ta đã sinh ra Hồ Chủ tịch, người anh hùng dân tộc vĩ đại, và chính Người đã làm rạng rỡ dân tộc ta, nhân dân ta và non sông đất nước ta.',
      source: 'Điếu văn của Ban Chấp hành Trung ương Đảng (09/09/1969)',
    },
    researchQuestions: [
      '05 lời thề lịch sử ngày 09/09/1969 đã chuyển hóa thành động lực hành động thực tiễn gì cho dân tộc Việt Nam trong hơn nửa thế kỷ qua?',
    ],
    citation: 'Văn kiện Đảng toàn tập, tập 30; Hồ Chí Minh – Biên niên tiểu sử, tập 10.',
  },
  {
    id: 'ev59',
    eraId: 8,
    year: 1975,
    date: '30/04/1975 & 02/07/1976',
    title: 'Đại thắng Mùa Xuân 1975 & Quốc hội chính thức đặt tên Thành phố Hồ Chí Minh',
    location: 'Sài Gòn – Thành phố Hồ Chí Minh & Toàn quốc',
    imageUrl: '/assets/hcm-space/ben-nha-rong-06.jpg',
    summary:
      'Chiến dịch Hồ Chí Minh lịch sử toàn thắng ngày 30/04/1975, giải phóng hoàn toàn miền Nam, thống nhất đất nước; ngày 02/07/1976, Quốc hội khóa VI đổi tên thành phố Sài Gòn – Gia Định thành Thành phố Hồ Chí Minh.',
    context:
      'Thực hiện trọn vẹn ước nguyện thiêng liêng trong Di chúc của Bác: "Đánh cho Mỹ cút, đánh cho ngụy nhào", Bắc – Nam sum họp một nhà.',
    deepAnalysis:
      'Với khí thế "Thần tốc, táo bạo, bất ngờ, chắc thắng", 5 cánh quân của Chiến dịch mang tên Bác — Chiến dịch Hồ Chí Minh — tiến vào giải phóng Sài Gòn lúc 11 giờ 30 phút ngày 30/04/1975, cùng với đó là ngày giải phóng Thủ Dầu Một (30/04/1975) trọn vẹn. Ghi nhận tình cảm sâu nặng giữa Bác Hồ với miền Nam và nhân dân thành phố nơi Người ra đi tìm đường cứu nước (1911), ngày 02/07/1976 tại kỳ họp thứ nhất Quốc hội khóa VI nước Cộng hòa xã hội chủ nghĩa Việt Nam, Quốc hội đã ban hành Nghị quyết lịch sử chính thức đặt tên thành phố mang tên Người: Thành phố Hồ Chí Minh.',
    significance:
      'Hoàn thành trọn vẹn lời thề với Bác; mở ra kỷ nguyên độc lập, thống nhất và phát triển của cả nước cùng Thành phố mang tên Bác.',
    keyWorksOrDocs: ['Nghị quyết của Quốc hội khóa VI ngày 02/07/1976 về đặt tên Thành phố Hồ Chí Minh'],
    localConnection:
      'Từ ngày 01/07/2025, Phường Thủ Dầu Một tự hào là một phần gắn kết của Thành phố Hồ Chí Minh mới — kế thừa truyền thống anh hùng Thủ Dầu Một và văn hóa nghĩa tình Thành phố mang tên Bác.',
    researchQuestions: [
      'Việc đặt tên Chiến dịch Hồ Chí Minh (1975) và Thành phố Hồ Chí Minh (1976) mang ý nghĩa biểu tượng lịch sử – văn hóa sâu sắc như thế nào?',
    ],
    citation: 'Văn kiện Quốc hội Việt Nam khóa VI (1976); Lịch sử Đảng bộ TP. Hồ Chí Minh.',
  },
  {
    id: 'ev60',
    eraId: 8,
    year: 1987,
    date: '10 – 11/1987',
    title: 'UNESCO ban hành Nghị quyết 24C/18.65 tôn vinh Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất',
    location: 'Trụ sở UNESCO, Paris, Pháp',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    summary:
      'Đại hội đồng Tổ chức Giáo dục, Khoa học và Văn hóa Liên Hợp Quốc (UNESCO) khóa 24 thông qua Nghị quyết 24C/18.65 ghi nhận tầm vóc nhân loại của Chủ tịch Hồ Chí Minh nhân kỷ niệm 100 năm Ngày sinh (1990).',
    context:
      'Thế giới bước vào giai đoạn đối thoại hòa bình, đề cao các giá trị nhân văn, giáo dục, văn hóa và sự hiểu biết lẫn nhau giữa các dân tộc.',
    deepAnalysis:
      'Nghị quyết 24C/18.65 của UNESCO khẳng định Chủ tịch Hồ Chí Minh là "Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam" — người đã để lại dấu ấn sâu sắc trong quá trình phát triển của nhân loại vì hòa bình, độc lập dân tộc, dân chủ và tiến bộ xã hội. UNESCO nhấn mạnh sự đóng góp quan trọng nhiều mặt của Người trong các lĩnh vực văn hóa, giáo dục và nghệ thuật là sự kết tinh truyền thống văn hóa hàng nghìn năm của nhân dân Việt Nam và là hiện thân cho khát vọng của các dân tộc trong việc khẳng định bản sắc văn hóa và tăng cường hiểu biết lẫn nhau.',
    significance:
      'Sự ghi nhận cao quý của cộng đồng quốc tế khẳng định giá trị phổ quát, vượt thời gian và không gian của tư tưởng, nhân cách văn hóa Hồ Chí Minh.',
    keyWorksOrDocs: ['Nghị quyết số 24C/18.65 của Đại hội đồng UNESCO khóa 24 (1987)'],
    primaryQuote: {
      text: 'Chủ tịch Hồ Chí Minh, Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam... là biểu tượng xuất sắc về sự tự khẳng định dân tộc, đã cống hiến trọn đời mình cho sự nghiệp giải phóng dân tộc của nhân dân Việt Nam, góp phần vào cuộc đấu tranh chung của các dân tộc vì hòa bình, độc lập dân tộc, dân chủ và tiến bộ xã hội.',
      source: 'Nghị quyết 24C/18.65 của Đại hội đồng UNESCO khóa 24 (Paris, 1987)',
    },
    researchQuestions: [
      'Những tiêu chí và đóng góp nào của Chủ tịch Hồ Chí Minh trên lĩnh vực văn hóa, giáo dục, nghệ thuật đã được Nghị quyết UNESCO 24C/18.65 nhấn mạnh?',
    ],
    citation: 'UNESCO General Conference 24th Session, Resolution 24C/18.65 (1987).',
  },
  {
    id: 'ev61',
    eraId: 8,
    year: 1990,
    date: '19/05/1990',
    title: 'Kỷ niệm 100 năm Ngày sinh Chủ tịch Hồ Chí Minh & khánh thành Bảo tàng Hồ Chí Minh',
    location: 'Quảng trường Ba Đình, Hà Nội & cả nước',
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
    summary:
      'Cả nước và cộng đồng quốc tế tổ chức trọng thể Lễ kỷ niệm 100 năm Ngày sinh Bác Hồ; khánh thành Bảo tàng Hồ Chí Minh hình bông sen trắng tại Hà Nội và đẩy mạnh biên soạn Hồ Chí Minh Toàn tập.',
    context:
      'Công cuộc Đổi mới (từ Đại hội VI năm 1986) đạt những thành tựu đầu tiên; Đại hội VII (1991) sau đó khẳng định lấy chủ nghĩa Mác – Lênin và Tư tưởng Hồ Chí Minh làm nền tảng tư tưởng, kim chỉ nam cho hành động của Đảng.',
    deepAnalysis:
      'Việc khánh thành Bảo tàng Hồ Chí Minh (19/05/1990) cùng hệ thống Bảo tàng – Di tích lưu niệm Bác Hồ trên toàn quốc đã tạo nên thiết chế văn hóa – khoa học chuẩn mực để sưu tầm, bảo quản, nghiên cứu và phát huy hàng chục vạn hiện vật, tư liệu gốc về Người. Đồng thời, công trình đồ sộ "Hồ Chí Minh Toàn tập" (xuất bản lần thứ ba năm 2011 gồm 15 tập với trên 3.300 tác phẩm) và "Hồ Chí Minh – Biên niên tiểu sử" (10 tập) trở thành nền tảng học thuật chuẩn xác nhất phục vụ nghiên cứu chuyên sâu.',
    significance:
      'Thể chế hóa công tác nghiên cứu, bảo tồn và giáo dục Tư tưởng Hồ Chí Minh trở thành nền tảng tinh thần vững chắc của xã hội Việt Nam.',
    keyWorksOrDocs: ['Hồ Chí Minh Toàn tập (15 tập, NXB CTQG Sự thật)', 'Hồ Chí Minh – Biên niên tiểu sử (10 tập)'],
    researchQuestions: [
      'Tại sao việc dựa trên các nguồn chính thống như Hồ Chí Minh Toàn tập (15 tập) và Biên niên tiểu sử (10 tập) là yêu cầu bắt buộc (độ chính xác 5,0/5,0) trong xây dựng Không gian Văn hóa Hồ Chí Minh?',
    ],
    citation: 'Bảo tàng Hồ Chí Minh; Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH (1991, bổ sung 2011).',
  },
  {
    id: 'ev62',
    eraId: 8,
    year: 2012,
    date: '01/10/2012',
    title: 'Công nhận 05 tác phẩm kinh điển của Chủ tịch Hồ Chí Minh là Bảo vật Quốc gia',
    location: 'Bảo tàng Lịch sử Quốc gia & Cục Lưu trữ Văn phòng Trung ương Đảng',
    imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
    summary:
      'Thủ tướng Chính phủ ban hành Quyết định 1426/QĐ-TTg công nhận đợt 1 các Bảo vật Quốc gia, trong đó có trọn bộ 05 tác phẩm kiệt xuất gắn với các bước ngoặt lịch sử dân tộc của Bác.',
    context:
      'Khẳng định giá trị đặc biệt quý hiếm về lịch sử, văn hóa và khoa học của di sản bút tích Chủ tịch Hồ Chí Minh trong kho tàng di sản văn hóa Việt Nam.',
    deepAnalysis:
      'Năm tác phẩm được công nhận Bảo vật Quốc gia gồm: (1) Đường Kách mệnh (1927) — chuẩn bị tư tưởng, tổ chức thành lập Đảng; (2) Ngục trung nhật ký (1942–1943) — kiệt tác nhân văn, bản lĩnh thép trong tù; (3) Lời kêu gọi Toàn quốc kháng chiến (19/12/1946) — lời hịch bảo vệ nền độc lập non trẻ; (4) Lời kêu gọi đồng bào và chiến sĩ cả nước (17/07/1966) — chân lý "Không có gì quý hơn độc lập, tự do"; và (5) Bản Di chúc của Chủ tịch Hồ Chí Minh (1965–1969) — cương lĩnh đạo đức, xây dựng Đảng và kiến thiết nước nhà.',
    significance:
      'Tôn vinh giá trị di sản văn bản gốc độc bản, trở thành trọng tâm trưng bày tại các Không gian Văn hóa Hồ Chí Minh trực tiếp và trực tuyến.',
    keyWorksOrDocs: ['Quyết định số 1426/QĐ-TTg ngày 01/10/2012 của Thủ tướng Chính phủ'],
    researchQuestions: [
      'Hãy liên kết mạch tư tưởng xuyên suốt kết nối 05 Bảo vật Quốc gia của Chủ tịch Hồ Chí Minh qua từng giai đoạn lịch sử từ 1927 đến 1969?',
    ],
    citation: 'Quyết định 1426/QĐ-TTg (01/10/2012); Bộ Văn hóa, Thể thao và Du lịch.',
  },
  {
    id: 'ev63',
    eraId: 8,
    year: 2026,
    date: '2024 – 2026',
    title: 'Quy định 144-QĐ/TW, Kế hoạch 157/KH-UBND & Chỉ thị 07-CT/TW — Lan tỏa Không gian Văn hóa Hồ Chí Minh',
    location: 'Phường Thủ Dầu Một, Thành phố Hồ Chí Minh & Toàn quốc',
    imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    summary:
      'Triển khai đồng bộ chuẩn mực đạo đức cách mạng giai đoạn mới (QĐ 144-QĐ/TW ngày 09/05/2024), Kế hoạch 157/KH-UBND TP.HCM (24/04/2026) và Chỉ thị 07-CT/TW (13/07/2026) gắn với chuyển đổi số.',
    context:
      'Thành phố Hồ Chí Minh đẩy mạnh chuyển dịch xây dựng Không gian Văn hóa Hồ Chí Minh từ chiều rộng sang chiều sâu chất lượng thực chất (theo Dự thảo Bộ tiêu chí 5 nhóm – 20 nội dung – 52 tiêu chí) trên cả 3 mặt trận: vật thể, phi vật thể và không gian mạng.',
    deepAnalysis:
      'Quy định 144-QĐ/TW (09/05/2024) cụ thể hóa 5 điều chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong kỷ nguyên vươn mình của dân tộc: Yêu nước, tôn trọng Nhân dân; Bản lĩnh, đổi mới, sáng tạo; Cần, kiệm, liêm, chính, chí công vô tư; Đoàn kết, kỷ cương, tình thương, trách nhiệm; Gương mẫu, khiêm tốn, tu dưỡng suốt đời. Thực hiện Kế hoạch 157/KH-UBND TP.HCM (24/04/2026) và Chỉ thị 07-CT/TW (13/07/2026), Đảng ủy – HĐND – UBND – Ủy ban MTTQ Việt Nam Phường Thủ Dầu Một xây dựng Không gian Văn hóa Hồ Chí Minh tích hợp không gian thực tại (Nhà truyền thống, trường học, khu phố, đường sách, cơ sở tôn giáo) với nền tảng số hiện đại (Triển lãm 3D, Trạm QR thông minh, Thư viện 15 tập Toàn tập, Trợ lý học tập và Hệ thống tự đánh giá 52 tiêu chí).',
    significance:
      'Đưa tư tưởng, đạo đức, phương pháp và phong cách Hồ Chí Minh thấm sâu thành lối sống văn minh, hiện đại, nghĩa tình của mỗi cán bộ, đảng viên và người dân Phường Thủ Dầu Một, TP. Hồ Chí Minh.',
    keyWorksOrDocs: [
      'Quy định 144-QĐ/TW (09/05/2024) của Bộ Chính trị',
      'Kế hoạch 157/KH-UBND TP.HCM (24/04/2026)',
      'Chỉ thị 07-CT/TW (13/07/2026) của Bộ Chính trị',
      'Dự thảo Bộ tiêu chí 52 tiêu chí đánh giá chất lượng KGVH Hồ Chí Minh (TP.HCM, 2026)',
    ],
    primaryQuote: {
      text: 'Học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh phải trở thành nhu cầu văn hóa tự thân, việc làm hằng ngày, đo lường được bằng hiệu quả phục vụ Nhân dân.',
      source: 'Định hướng triển khai Kế hoạch 157/KH-UBND TP.HCM & Chỉ thị 07-CT/TW (2026)',
    },
    researchQuestions: [
      'Mỗi chi bộ, cơ quan, trường học và khu phố tại Phường Thủ Dầu Một cần làm gì để Không gian Văn hóa Hồ Chí Minh thực sự đi vào chiều sâu, tránh hình thức?',
    ],
    localConnection:
      'Cổng Không gian Văn hóa Hồ Chí Minh số Phường Thủ Dầu Một, TP. Hồ Chí Minh là mô hình số hóa gắn kết thực tiễn cơ sở, hướng tới tiêu chuẩn nhân rộng trên Cổng thông tin điện tử Thành phố.',
    citation: 'Bộ Chính trị (QĐ 144-QĐ/TW, CT 07-CT/TW); UBND TP. Hồ Chí Minh (KH 157/KH-UBND, 2026).',
  },
  {
    id: 'ev64',
    eraId: 4,
    year: 1931,
    date: '06/06/1931 – 1933',
    title: 'Vụ án Hồng Kông (bí danh Tống Văn Sơ) & Tình bạn cao đẹp với Luật sư Francis Henry Loseby',
    location: 'Hồng Kông · Hạ Môn (Trung Quốc)',
    imageUrl: '/assets/hcm-space/tieusu3-1920.png',
    summary: 'Bị nhà cầm quyền Anh tại Hồng Kông bắt giam theo yêu cầu của mật thám Pháp; nhờ sự bào chữa dũng cảm của Luật sư F.H. Loseby, Người thoát án dẫn độ và trở lại hoạt động cách mạng.',
    context: 'Sau khi hợp nhất thành lập Đảng Cộng sản Việt Nam (1930) và chỉ đạo cao trào Xô viết Nghệ – Tĩnh, thực dân Pháp kết án tử hình vắng mặt và truy lùng gắt gao Nguyễn Ái Quốc.',
    deepAnalysis: 'Suốt gần 2 năm bị giam giữ và xét xử tại Hồng Kông dưới tên Tống Văn Sơ, Nguyễn Ái Quốc giữ vững khí tiết, bình tĩnh phối hợp pháp lý cùng Luật sư Loseby đưa vụ án lên Hội đồng Cơ mật Hoàng gia Anh, buộc nhà cầm quyền phải trả tự do. Năm 1960, trên cương vị Chủ tịch nước, Bác mời cả gia đình Luật sư Loseby sang thăm Việt Nam như người thân ruột thịt.',
    significance: 'Minh chứng cho bản lĩnh thép vượt qua hiểm nguy và đạo lý “uống nước nhớ nguồn” sâu nặng của Chủ tịch Hồ Chí Minh.',
    keyWorksOrDocs: ['Hồ sơ vụ án Tống Văn Sơ tại Hồng Kông (1931–1933)'],
    primaryQuote: {
      text: 'Người cách mạng gặp gian nan không nản, gặp hiểm nguy không sờn lòng.',
      source: 'Biên niên tiểu sử Hồ Chí Minh, Tập 2',
    },
    researchQuestions: ['Tình bạn giữa Chủ tịch Hồ Chí Minh và Luật sư người Anh Frank Loseby để lại bài học gì về ngoại giao nhân dân?'],
    citation: 'Bảo tàng Hồ Chí Minh · Biên niên tiểu sử, Tập 2.',
  },
  {
    id: 'ev65',
    eraId: 4,
    year: 1934,
    date: '1934 – 1938',
    title: 'Học tập, nghiên cứu tại Trường Quốc tế Lênin & Viện Nghiên cứu các vấn đề Dân tộc (Mátxcơva)',
    location: 'Mátxcơva (Liên Xô)',
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
    summary: 'Mang bí danh Lin (Linov), Nguyễn Ái Quốc theo học tại Trường Quốc tế Lênin, dự Đại hội VII Quốc tế Cộng sản (1935) và hoàn thiện lý luận cách mạng giải phóng dân tộc.',
    context: 'Trước nguy cơ chủ nghĩa phát xít trỗi dậy toàn cầu, Quốc tế Cộng sản chuyển hướng sang xây dựng Mặt trận Nhân dân rộng rãi chống phát xít.',
    deepAnalysis: 'Những năm nghiên cứu tại Mátxcơva giúp Nguyễn Ái Quốc củng cố vững chắc đường lối đại đoàn kết dân tộc, đặt nhiệm vụ giải phóng dân tộc lên hàng đầu — tiền đề lý luận trực tiếp cho Hội nghị Trung ương 8 (1941) và thắng lợi của Cách mạng Tháng Tám 1945.',
    significance: 'Chuẩn bị đầy đủ tầm nhìn lý luận và bản lĩnh lãnh đạo trước khi trực tiếp trở về Tổ quốc.',
    keyWorksOrDocs: ['Tư liệu học tập tại Trường Quốc tế Lênin (1934–1938)'],
    primaryQuote: {
      text: 'Học hỏi là một việc phải tiếp tục suốt đời.',
      source: 'Hồ Chí Minh Toàn tập, Tập 8, tr. 103',
    },
    researchQuestions: ['Tinh thần kiên trì tự học, nghiên cứu lý luận của Bác trong giai đoạn khó khăn 1934–1938 có ý nghĩa gì hôm nay?'],
    citation: 'Biên niên tiểu sử Hồ Chí Minh, Tập 2 · Bảo tàng Hồ Chí Minh.',
  },
  {
    id: 'ev66',
    eraId: 4,
    year: 1938,
    date: '10/1938 – 1940',
    title: 'Rời Liên Xô về Trung Quốc (Diên An, Quế Lâm, Côn Minh) chuẩn bị trở về Tổ quốc',
    location: 'Diên An · Quế Lâm · Côn Minh (Trung Quốc)',
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    summary: 'Mang bí danh Hồ Quang, Người công tác tại Bát Lộ quân, bắt liên lạc với các đồng chí Phạm Văn Đồng, Võ Nguyên Giáp tại Côn Minh và viết loạt bài “Thư từ Trung Quốc” gửi báo Notre Voix.',
    context: 'Chiến tranh thế giới thứ hai bùng nổ (1939), thời cơ giải phóng dân tộc đang đến gần, đòi hỏi lãnh tụ phải trở về trực tiếp chỉ đạo phong trào trong nước.',
    deepAnalysis: 'Tháng 6/1940 tại Côn Minh, Nguyễn Ái Quốc gặp lại các đồng chí Phạm Văn Đồng, Võ Nguyên Giáp và quyết định gấp rút chuẩn bị lực lượng, địa bàn Cao Bằng để trở về nước ngay đầu năm 1941.',
    significance: 'Khép lại gần 30 năm bôn ba hải ngoại, mở ra bước ngoặt lịch sử trực tiếp lãnh đạo cách mạng tại quê hương.',
    keyWorksOrDocs: ['Loạt bài “Thư từ Trung Quốc” ký bút danh P.C. Lin (1939)'],
    primaryQuote: {
      text: 'Thời cơ thuận lợi đã tới, bất luận phải hy sinh tới đâu cũng phải kiên quyết giành cho được độc lập!',
      source: 'Biên niên tiểu sử Hồ Chí Minh, Tập 2',
    },
    researchQuestions: ['Vì sao Bác chọn Cao Bằng làm căn cứ địa đầu tiên khi trở về Tổ quốc năm 1941?'],
    citation: 'Hồ Chí Minh Toàn tập, Tập 3 · Biên niên tiểu sử, Tập 2.',
  },
  {
    id: 'ev67',
    eraId: 7,
    year: 1960,
    date: '05/09/1960',
    title: 'Chủ trì Đại hội đại biểu toàn quốc lần thứ III của Đảng — Hai nhiệm vụ chiến lược Bắc – Nam',
    location: 'Thủ đô Hà Nội',
    imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    summary: 'Đại hội III xác định đồng thời hai nhiệm vụ chiến lược: xây dựng CNXH ở miền Bắc và đấu tranh giải phóng miền Nam, thống nhất đất nước.',
    context: 'Sau 6 năm khôi phục kinh tế miền Bắc, cách mạng miền Nam bước vào cao trào Đồng Khởi (1960).',
    deepAnalysis: 'Trong Diễn văn khai mạc, Chủ tịch Hồ Chí Minh khẳng định: “Đại hội lần này là Đại hội xây dựng chủ nghĩa xã hội ở miền Bắc và đấu tranh hòa bình thống nhất nước nhà”. Đường lối sáng suốt này trở thành kim chỉ nam dẫn dắt toàn dân tộc đến Đại thắng mùa Xuân 1975.',
    significance: 'Xác lập đường lối chiến lược hoàn chỉnh cho cuộc kháng chiến chống Mỹ, cứu nước.',
    keyWorksOrDocs: ['Diễn văn khai mạc Đại hội đại biểu toàn quốc lần thứ III của Đảng (05/09/1960)'],
    primaryQuote: {
      text: 'Nước Việt Nam là một, dân tộc Việt Nam là một. Sông có thể cạn, núi có thể mòn, song chân lý ấy không bao giờ thay đổi!',
      source: 'Hồ Chí Minh Toàn tập, Tập 12',
    },
    researchQuestions: ['Hai nhiệm vụ chiến lược tại Đại hội III đã gắn kết hậu phương miền Bắc với tiền tuyến miền Nam như thế nào?'],
    citation: 'Hồ Chí Minh Toàn tập, Tập 12 · tulieuvankien.dangcongsan.vn.',
  },
  {
    id: 'ev68',
    eraId: 7,
    year: 1961,
    date: '15/05/1961',
    title: 'Viết thư căn dặn “5 Điều Bác Hồ dạy thiếu niên, nhi đồng”',
    location: 'Phủ Chủ tịch, Hà Nội',
    imageUrl: '/assets/hcm-space/bac-voi-thieu-nhi-card.jpg',
    summary: 'Nhân kỷ niệm 20 năm thành lập Đội Thiếu niên Tiền phong (15/5/1941 – 15/5/1961), Bác Hồ gửi thư căn dặn 5 điều trở thành chuẩn mực rèn luyện của bao thế hệ măng non Việt Nam.',
    context: 'Thiếu niên, nhi đồng cả nước thi đua học tập, lao động, thực hiện phong trào “Nghìn việc tốt”.',
    deepAnalysis: '5 Điều Bác Hồ dạy kết tinh ngắn gọn, trọn vẹn triết lý giáo dục toàn diện Đức – Trí – Thể – Mỹ: Yêu Tổ quốc, yêu đồng bào; Học tập tốt, lao động tốt; Đoàn kết tốt, kỷ luật tốt; Giữ gìn vệ sinh thật tốt; Khiêm tốn, thật thà, dũng cảm.',
    significance: 'Di sản giáo dục nhân cách vô giá, được treo trang trọng tại mọi lớp học trên khắp đất nước Việt Nam suốt hơn 65 năm qua.',
    keyWorksOrDocs: ['Thư gửi thiếu niên, nhi đồng nhân dịp kỷ niệm 20 năm thành lập Đội (15/05/1961)'],
    primaryQuote: {
      text: 'Yêu Tổ quốc, yêu đồng bào / Học tập tốt, lao động tốt / Đoàn kết tốt, kỷ luật tốt / Giữ gìn vệ sinh thật tốt / Khiêm tốn, thật thà, dũng cảm.',
      source: 'Hồ Chí Minh Toàn tập, Tập 13, tr. 103',
    },
    researchQuestions: ['Các trường tiểu học và THCS Phường Thủ Dầu Một đang cụ thể hóa 5 Điều Bác Hồ dạy bằng những mô hình sinh động nào?'],
    citation: 'Hồ Chí Minh Toàn tập, Tập 13.',
  },
  {
    id: 'ev69',
    eraId: 7,
    year: 1964,
    date: '27/03/1964',
    title: 'Triệu tập Hội nghị Chính trị Đặc biệt — “Mỗi người làm việc bằng hai vì miền Nam ruột thịt”',
    location: 'Hội trường Ba Đình, Hà Nội',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    summary: 'Chủ tịch Hồ Chí Minh triệu tập Hội nghị Chính trị Đặc biệt (như Hội nghị Diên Hồng thời đại mới), hiệu triệu toàn dân miền Bắc thi đua “Mỗi người làm việc bằng hai để đền đáp lại cho đồng bào miền Nam ruột thịt”.',
    context: 'Đế quốc Mỹ chuẩn bị mở rộng chiến tranh phá hoại ra miền Bắc Việt Nam.',
    deepAnalysis: 'Báo cáo của Bác tại Hội nghị Chính trị Đặc biệt khơi dậy khí thế thi đua sôi nổi chưa từng có từ nhà máy, công trường đến đồng ruộng, thể hiện tình cảm sâu nặng Bắc – Nam một nhà.',
    significance: 'Khẳng định sức mạnh vô địch của khối đại đoàn kết toàn dân tộc trước thử thách lịch sử.',
    keyWorksOrDocs: ['Báo cáo tại Hội nghị Chính trị Đặc biệt (27/03/1964)'],
    primaryQuote: {
      text: 'Mỗi người làm việc bằng hai để đền đáp lại cho đồng bào miền Nam ruột thịt.',
      source: 'Hồ Chí Minh Toàn tập, Tập 14, tr. 285',
    },
    researchQuestions: ['Tinh thần thi đua “Mỗi người làm việc bằng hai” gợi mở gì về năng suất, trách nhiệm công vụ hiện nay?'],
    citation: 'Hồ Chí Minh Toàn tập, Tập 14.',
  },
  {
    id: 'ev70',
    eraId: 8,
    year: 1968,
    date: '06/1968',
    title: 'Phát động xuất bản tủ sách “Người tốt, việc tốt” — “Cả dân tộc ta là một rừng hoa đẹp”',
    location: 'Hà Nội',
    imageUrl: '/assets/hcm-space/hoasen.png',
    summary: 'Những năm cuối đời, Bác Hồ tự tay đọc báo, đánh dấu và thưởng huy hiệu của Người cho hàng nghìn tấm gương người tốt, việc tốt bình dị trên mọi miền đất nước.',
    context: 'Giữa cao điểm chiến tranh chống Mỹ, hàng vạn tấm gương dũng cảm, nhân ái xuất hiện trong sản xuất, chiến đấu và đời sống.',
    deepAnalysis: 'Bác chỉ đạo xuất bản bộ sách “Người tốt, việc tốt” và căn dặn lấy gương người thật, việc thật ngay quanh mình để giáo dục lẫn nhau, vì “một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền”.',
    significance: 'Đặt nền tảng trực tiếp cho phong trào tôn vinh Gương sáng, Người tốt – Việc tốt tại các khu phố Phường Thủ Dầu Một hôm nay.',
    keyWorksOrDocs: ['Nói chuyện với một số cán bộ tuyên huấn về xuất bản sách Người tốt, việc tốt (06/1968)'],
    primaryQuote: {
      text: 'Mỗi người tốt, mỗi việc tốt là một bông hoa đẹp. Cả dân tộc ta là một rừng hoa đẹp.',
      source: 'Hồ Chí Minh Toàn tập, Tập 14, tr. 533',
    },
    researchQuestions: ['Làm thế nào để lan tỏa hiệu quả các tấm gương người tốt, việc tốt tại địa bàn dân cư qua nền tảng số?'],
    citation: 'Hồ Chí Minh Toàn tập, Tập 14 · Bảo tàng Hồ Chí Minh.',
  },
  {
    id: 'ev71',
    eraId: 8,
    year: 1969,
    date: '03/02/1969',
    title: 'Viết bài báo di huấn “Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân”',
    location: 'Hà Nội · Báo Nhân Dân',
    imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
    summary: 'Nhân kỷ niệm 39 năm ngày thành lập Đảng, Bác viết bài báo ký bút danh T.L., cảnh báo sâu sắc nguy cơ chủ nghĩa cá nhân trong điều kiện Đảng cầm quyền.',
    context: 'Sự nghiệp cách mạng bước vào giai đoạn quyết định, đòi hỏi đội ngũ cán bộ, đảng viên phải thật sự trong sạch, vững mạnh.',
    deepAnalysis: 'Bài viết ngắn gọn nhưng mang tầm vóc lý luận vượt thời đại: chỉ rõ chủ nghĩa cá nhân là “giặc nội xâm” đẻ ra tham ô, lãng phí, quan liêu, mất đoàn kết; từ đó yêu cầu mỗi cán bộ phải thường xuyên tự phê bình, học tập, rèn luyện đạo đức cách mạng.',
    significance: 'Văn kiện nền tảng trực tiếp soi rọi công tác xây dựng, chỉnh đốn Đảng và Quy định 144-QĐ/TW hôm nay.',
    keyWorksOrDocs: ['Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân (03/02/1969)'],
    primaryQuote: {
      text: 'Phải kiên quyết quét sạch chủ nghĩa cá nhân, nâng cao đạo đức cách mạng, bồi dưỡng tư tưởng tập thể, tinh thần đoàn kết, tính tổ chức và tính kỷ luật.',
      source: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 547',
    },
    researchQuestions: ['Những biểu hiện nào của chủ nghĩa cá nhân cần chủ động phòng ngừa trong sinh hoạt Chi bộ cơ sở hiện nay?'],
    citation: 'Hồ Chí Minh Toàn tập, Tập 15.',
  },
];

export const DEEP_BIO_CHAPTER_SUPPLEMENTS: Record<string, DeepBioChapterSupplement> = {
  ch1: {
    chapterId: 'ch1',
    linkedEraIds: [1],
    historicalTheme: 'Hun đúc cốt cách văn hóa dân tộc và ý chí tìm con đường cứu nước mới',
    keyAliases: ['Nguyễn Sinh Cung (1890–1901)', 'Nguyễn Tất Thành (1901–1911)'],
    detailedSections: [
      {
        heading: '1. Cội nguồn gia đình và truyền thống văn hóa xứ Nghệ',
        content:
          'Sinh ra ngày 19/05/1890 tại làng Hoàng Trù và lớn lên tại Làng Sen (Nam Đàn, Nghệ An), Nguyễn Sinh Cung thừa hưởng trọn vẹn tinh hoa của vùng đất địa linh nhân kiệt: trí tuệ mẫn tiệp, cốt cách thanh liêm thương dân của người cha — cụ Phó bảng Nguyễn Sinh Sắc — cùng đức tính tảo tần, nhân hậu của người mẹ — bà Hoàng Thị Loan. Sự ra đi sớm của mẹ tại Huế đầu năm 1901 khi mới 11 tuổi đã sớm rèn giũa cho cậu bé Cung lòng hiếu thảo, đức tự lập và sự đồng cảm sâu sắc với nỗi đau của những kiếp người lao khổ.',
      },
      {
        heading: '2. Từ Kinh đô Huế, phong trào chống thuế 1908 đến Trường Dục Thanh và Sài Gòn',
        content:
          'Những năm học tại Trường Pháp – Việt Đông Ba và Trường Quốc học Huế (1906–1909) giúp Nguyễn Tất Thành vừa tiếp thu tri thức phương Tây, vừa trực tiếp chứng kiến bộ mặt tàn bạo của thực dân Pháp khi tham gia phiên dịch cho nông dân Thừa Thiên chống sưu thuế năm 1908. Qua thời gian vào Bình Định cùng cha (1909–1910), làm thầy giáo trẻ tại Trường Dục Thanh – Phan Thiết (09/1910–02/1911) rồi vào Sài Gòn hòa mình vào giới công nhân (02–05/1911), Người đã nhận rõ hạn chế của các khuynh hướng cứu nước cũ và quyết tâm sang phương Tây tìm hiểu sự thật đằng sau ba chữ "Tự do – Bình đẳng – Bác ái".',
      },
    ],
    majorWorks: [
      'Những bài giảng Quốc ngữ, Hán văn và tinh thần yêu nước tại Trường Dục Thanh (1910–1911)',
      'Hoạt động thông dịch viên cho đồng bào nông dân chống thuế Trung Kỳ (04/1908)',
    ],
    coreQuote: {
      text: 'Đây, tiền đây! Chúng ta sẽ làm việc, chúng ta sẽ làm bất cứ việc gì mà sống và để đi.',
      source: 'Lời Nguyễn Tất Thành tại Sài Gòn (1911), Những mẩu chuyện về đời hoạt động của Hồ Chủ tịch',
    },
    studyQuestions: [
      'Những yếu tố gia đình, quê hương và lịch sử nào đã tạo nên tư duy cứu nước độc lập của Nguyễn Tất Thành trước năm 1911?',
      'Sự khác biệt giữa hướng đi sang phương Tây của Nguyễn Tất Thành với chủ trương Đông Du của Phan Bội Châu và Duy Tân của Phan Châu Trinh là gì?',
    ],
    citation: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1 (1890–1929), NXB Chính trị quốc gia Sự thật, 2016.',
  },
  ch2: {
    chapterId: 'ch2',
    linkedEraIds: [2],
    historicalTheme: 'Khảo sát thế giới bằng lao động thực tiễn và bước ngoặt đến với chủ nghĩa Mác – Lênin',
    keyAliases: ['Văn Ba (1911)', 'Nguyễn Tất Thành', 'Nguyễn Ái Quốc (từ 18/06/1919)'],
    detailedSections: [
      {
        heading: '1. Mười năm tự lao động khảo sát bốn châu lục (1911–1918)',
        content:
          'Rời Bến Nhà Rồng ngày 05/06/1911 với hai bàn tay trắng làm phụ bếp trên tàu Amiral Latouche-Tréville, anh Ba đã đi qua Pháp, các thuộc địa châu Phi, Hoa Kỳ (New York, Boston 1912–1913) và Vương quốc Anh (London 1913–1917). Bằng trải nghiệm thực tế làm mọi nghề lao động cực nhọc, Người tự rút ra chân lý giai cấp sâu sắc: ở đâu chủ nghĩa tư bản thực dân cũng bóc lột tàn bạo và ở đâu người lao động cũng là đồng minh ruột thịt. Các cuộc cách mạng tư sản Mỹ (1776), Pháp (1789) tuy vĩ đại nhưng là những cuộc cách mạng "chưa đến nơi".',
      },
      {
        heading: '2. Yêu sách Versailles (1919), Luận cương Lênin (07/1920) và Đại hội Tours (12/1920)',
        content:
          'Trở lại Paris cuối năm 1917, ngày 18/06/1919 Người thay mặt Hội những người An Nam yêu nước gửi Bản Yêu sách 8 điểm tới Hội nghị Versailles, lần đầu ký tên Nguyễn Ái Quốc. Tháng 7/1920, khi đọc Sơ thảo Luận cương của V.I. Lênin về vấn đề dân tộc và thuộc địa trên báo L’Humanité, Người đã tìm thấy lời giải khoa học cho con đường giải phóng dân tộc. Tại Đại hội Tours (12/1920), Nguyễn Ái Quốc bỏ phiếu tán thành gia nhập Quốc tế III và tham gia sáng lập Đảng Cộng sản Pháp, trở thành người cộng sản Việt Nam đầu tiên.',
      },
    ],
    majorWorks: [
      'Bản Yêu sách của nhân dân An Nam (18/06/1919)',
      'Bài phát biểu tại Đại hội đại biểu toàn quốc lần thứ XVIII Đảng Xã hội Pháp – Đại hội Tours (26/12/1920)',
    ],
    coreQuote: {
      text: 'Hỡi đồng bào bị đọa đày đau khổ! Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng chúng ta!',
      source: 'Hồ Chí Minh, Con đường dẫn tôi đến chủ nghĩa Lênin (1960), Hồ Chí Minh Toàn tập, tập 12',
    },
    studyQuestions: [
      'Vì sao quá trình lao động hòa mình với giai cấp công nhân quốc tế (1911–1917) lại là tiền đề quyết định để Nguyễn Ái Quốc tiếp nhận nhanh chóng Luận cương của Lênin năm 1920?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 1 & tập 12; Biên niên tiểu sử, tập 1.',
  },
  ch3: {
    chapterId: 'ch3',
    linkedEraIds: [3],
    historicalTheme: 'Chuẩn bị toàn diện về chính trị, tư tưởng, tổ chức và sáng lập Đảng Cộng sản Việt Nam',
    keyAliases: ['Nguyễn Ái Quốc', 'Lý Thụy (Quảng Châu)', 'Thầu Chín (tại Xiêm)'],
    detailedSections: [
      {
        heading: '1. Mặt trận báo chí tại Paris và đóng góp lý luận tại Quốc tế Cộng sản (1921–1924)',
        content:
          'Tại Paris, Nguyễn Ái Quốc sáng lập Hội Liên hiệp thuộc địa (1921), chủ bút báo Le Paria (01/04/1922) và hoàn thành Bản án chế độ thực dân Pháp (xuất bản 1925). Sang Liên Xô (06/1923), Người dự Hội nghị Quốc tế Nông dân (10/1923) và Đại hội V Quốc tế Cộng sản (06–07/1924), đề xuất luận điểm sáng tạo nổi tiếng "con đỉa hai vòi" và khẳng định cách mạng thuộc địa có tính chủ động, có thể giành thắng lợi trước cách mạng vô sản chính quốc.',
      },
      {
        heading: '2. Quảng Châu, Xiêm và Hội nghị hợp nhất thành lập Đảng (03/02/1930)',
        content:
          'Về Quảng Châu cuối năm 1924, Người thành lập Hội Việt Nam Cách mạng Thanh niên (06/1925), ra báo Thanh niên (21/06/1925), đào tạo lớp cán bộ cách mạng đầu tiên và xuất bản Đường Kách mệnh (1927 — Bảo vật Quốc gia). Sau hơn một năm gây dựng cơ sở Việt kiều tại Xiêm (1928–1929), trước tình thế ba tổ chức cộng sản trong nước hoạt động phân tán, Người kịp thời sang Hương Cảng chủ trì Hội nghị hợp nhất (đầu năm 1930) sáng lập Đảng Cộng sản Việt Nam và soạn thảo Cương lĩnh chính trị đầu tiên — chấm dứt cuộc khủng hoảng đường lối cứu nước kéo dài gần nửa thế kỷ.',
      },
    ],
    majorWorks: [
      'Báo Le Paria (1922–1926) & Báo Thanh niên (từ 21/06/1925)',
      'Bản án chế độ thực dân Pháp (1925) & Đường Kách mệnh (1927)',
      'Chánh cương vắn tắt & Sách lược vắn tắt của Đảng (02/1930)',
    ],
    coreQuote: {
      text: 'Đảng có vững cách mệnh mới thành công, cũng như người cầm lái có vững thuyền mới chạy.',
      source: 'Hồ Chí Minh, Đường Kách mệnh (1927), Hồ Chí Minh Toàn tập, tập 2',
    },
    studyQuestions: [
      'Chủ tịch Hồ Chí Minh đã vận dụng sáng tạo quy luật ra đời của Đảng Cộng sản Việt Nam (kết hợp chủ nghĩa Mác – Lênin + phong trào công nhân + phong trào yêu nước) như thế nào?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 1, 2, 3; Biên niên tiểu sử, tập 1–2.',
  },
  ch4: {
    chapterId: 'ch4',
    linkedEraIds: [4, 5],
    historicalTheme: 'Vượt qua thử thách quốc tế, trở về Pác Bó và lãnh đạo Cách mạng Tháng Tám thành công',
    keyAliases: ['Tống Văn Sơ (Hồng Kông)', 'Lin / Lâm (Liên Xô)', 'Hồ Quang', 'Già Thu', 'Hồ Chí Minh (từ 08/1942)'],
    detailedSections: [
      {
        heading: '1. Bản lĩnh thép qua thập niên thử thách (1930–1940)',
        content:
          'Sau khi chỉ đạo cao trào Xô viết Nghệ – Tĩnh (1930–1931), Người bị bắt tại Hồng Kông trong vụ án Tống Văn Sơ (06/1931–01/1933) và vượt qua âm mưu dẫn độ chết người nhờ sự đấu tranh pháp lý kiên cường cùng luật sư F.H. Loseby. Giai đoạn học tập, nghiên cứu tại Moskva (1934–1938) và dự Đại hội VII Quốc tế Cộng sản (1935) đã minh chứng tính đúng đắn vượt thời đại trong tư tưởng đại đoàn kết dân tộc năm 1930 của Người. Cuối năm 1938, dự cảm Chiến tranh thế giới thứ hai sắp nổ ra, Người chủ động rời Liên Xô về Trung Quốc nối lại liên lạc với Trung ương Đảng.',
      },
      {
        heading: '2. Pác Bó, Mặt trận Việt Minh, Nhật ký trong tù và Tổng khởi nghĩa Tháng Tám 1945',
        content:
          'Ngày 28/01/1941, sau 30 năm xa Tổ quốc, Bác vượt cột mốc 108 về Pác Bó (Cao Bằng), chủ trì Hội nghị Trung ương VIII (05/1941) đặt giải phóng dân tộc lên trên hết và lập Mặt trận Việt Minh (19/05/1941). Vượt qua hơn 13 tháng lao tù tại Quảng Tây — nơi ra đời kiệt tác Ngục trung nhật ký (1942–1943) — Người chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (22/12/1944), dời đại bản doanh về Tân Trào (05/1945) và chớp đúng thời cơ Nhật đầu hàng (08/1945) lãnh đạo toàn dân Tổng khởi nghĩa giành chính quyền thắng lợi nhanh gọn trên cả nước.',
      },
    ],
    majorWorks: [
      'Nghị quyết Hội nghị Trung ương VIII & Kính cáo đồng bào (05–06/1941)',
      'Diễn ca Lịch sử nước ta (02/1942) & Ngục trung nhật ký (1942–1943)',
      'Chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (22/12/1944)',
      'Thư kêu gọi Tổng khởi nghĩa (18/08/1945)',
    ],
    coreQuote: {
      text: 'Lúc này thời cơ thuận lợi đã tới, dù hy sinh tới đâu, dù phải đốt cháy cả dãy Trường Sơn cũng phải kiên quyết giành cho được độc lập!',
      source: 'Lời căn dặn tại lán Nà Nưa (Tân Trào, 08/1945), Hồ Chí Minh – Biên niên tiểu sử, tập 2',
    },
    studyQuestions: [
      'Nghệ thuật tạo lực, lập thế và chớp thời cơ của Chủ tịch Hồ Chí Minh từ Pác Bó (1941) đến Tân Trào (08/1945) để lại những bài học chiến lược nào?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 3; Biên niên tiểu sử, tập 2 (1930–1945).',
  },
  ch5: {
    chapterId: 'ch5',
    linkedEraIds: [6],
    historicalTheme: 'Khai sinh Nhà nước dân chủ nhân dân và lãnh đạo 9 năm kháng chiến chống Pháp toàn thắng',
    keyAliases: ['Chủ tịch Hồ Chí Minh', 'Tân Sinh', 'X.Y.Z', 'C.B'],
    detailedSections: [
      {
        heading: '1. Chèo lái con thuyền cách mạng qua tình thế "ngàn cân treo sợi tóc" (1945–1946)',
        content:
          'Ngày 02/09/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa. Ngay hôm sau (03/09), Người đề ra 6 nhiệm vụ cấp bách diệt giặc đói, giặc dốt, tổ chức Tổng tuyển cử đầu tiên (06/01/1946) và thông qua Hiến pháp dân chủ năm 1946. Trên mặt trận đối ngoại, sách lược "Dĩ bất biến, ứng vạn biến" (Hiệp định Sơ bộ 06/03/1946, Tạm ước 14/09/1946) đã tài tình đẩy 20 vạn quân Tưởng về nước và tranh thủ thời gian chuẩn bị thực lực kháng chiến.',
      },
      {
        heading: '2. Kháng chiến toàn dân, xây dựng Đảng và Chiến thắng Điện Biên Phủ (1946–1954)',
        content:
          'Khi thực dân Pháp quyết tâm tái xâm lược, Người phát đi Lời kêu gọi Toàn quốc kháng chiến (19/12/1946), lãnh đạo 9 năm kháng chiến toàn dân, toàn diện, trường kỳ, tự lực cánh sinh. Song song với việc trực tiếp ra mặt trận Đông Khê (1950) và chỉ đạo Đại hội II của Đảng (1951), Bác viết hàng loạt tác phẩm kinh điển về văn hóa, xây dựng Đảng và quần chúng: Đời sống mới (1947), Sửa đổi lối làm việc (1947), Thi đua ái quốc (1948), Dân vận (1949). Đỉnh cao là Chiến thắng Điện Biên Phủ (07/05/1954) và Hiệp định Genève (21/07/1954), kết thúc ách đô hộ thực dân Pháp.',
      },
    ],
    majorWorks: [
      'Tuyên ngôn Độc lập (02/09/1945) & Lời kêu gọi Toàn quốc kháng chiến (19/12/1946)',
      'Đời sống mới (03/1947) & Sửa đổi lối làm việc (10/1947)',
      'Lời kêu gọi Thi đua ái quốc (11/06/1948) & Bài báo Dân vận (15/10/1949)',
    ],
    coreQuote: {
      text: 'Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công.',
      source: 'Hồ Chí Minh, Dân vận (15/10/1949), Hồ Chí Minh Toàn tập, tập 6',
    },
    studyQuestions: [
      'Mối quan hệ giữa "kháng chiến" và "kiến quốc" trong tư tưởng Hồ Chí Minh giai đoạn 1945–1954 được thể hiện sinh động qua những quyết sách nào?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 4–8; Biên niên tiểu sử, tập 3–5.',
  },
  ch6: {
    chapterId: 'ch6',
    linkedEraIds: [7, 8],
    historicalTheme: 'Xây dựng miền Bắc XHCN, hướng về miền Nam, Bản Di chúc 1969 và Di sản bất hủ',
    keyAliases: ['Chủ tịch Hồ Chí Minh', 'Trần Lực (1958)', 'T.L (1969)'],
    detailedSections: [
      {
        heading: '1. Nêu gương đạo đức tại Nhà sàn và hai nhiệm vụ chiến lược Bắc – Nam (1954–1965)',
        content:
          'Trở về tiếp quản Thủ đô Hà Nội (10/1954), Chủ tịch Hồ Chí Minh sống thanh bạch tại Nhà sàn Phủ Chủ tịch (từ 05/1958), đi thực tế hàng trăm địa phương thăm hỏi công nhân, nông dân, bộ đội và thiếu nhi. Người chủ trì Đại hội III (1960) vạch ra đường lối đồng thời xây dựng miền Bắc XHCN và đấu tranh giải phóng miền Nam; viết tác phẩm Đạo đức cách mạng (1958), phát động Tết trồng cây (1959), căn dặn 5 Điều Bác Hồ dạy thiếu niên nhi đồng (1961) và luôn đau đáu "Hình ảnh miền Nam yêu quý luôn ở trong trái tim tôi".',
      },
      {
        heading: '2. Chân lý "Không có gì quý hơn độc lập, tự do", Di chúc 1969 và sức sống trường tồn hôm nay',
        content:
          'Trước sự leo thang đánh phá miền Bắc của đế quốc Mỹ, Lời kêu gọi ngày 17/07/1966 trở thành ngọn cờ hiệu triệu cả dân tộc. Những năm cuối đời, Bác viết bài "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân" (03/02/1969) và dành trọn tâm huyết hoàn thiện Bản Di chúc (1965–1969) trước khi đi xa đúng ngày 02/09/1969. Di sản của Người tiếp tục tỏa sáng qua Đại thắng Mùa Xuân 1975, Nghị quyết UNESCO 24C/18.65 (1987), 05 Bảo vật Quốc gia (2012) và việc xây dựng Không gian Văn hóa Hồ Chí Minh theo Quy định 144-QĐ/TW, Kế hoạch 157/KH-UBND TP.HCM và Chỉ thị 07-CT/TW hôm nay.',
      },
    ],
    majorWorks: [
      'Đạo đức cách mạng (12/1958) & Tết trồng cây (28/11/1959)',
      'Lời kêu gọi chống Mỹ cứu nước (17/07/1966) & Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân (03/02/1969)',
      'Bản Di chúc của Chủ tịch Hồ Chí Minh (1965–1969 – Bảo vật Quốc gia)',
    ],
    coreQuote: {
      text: 'Không có gì quý hơn độc lập, tự do. Đến ngày thắng lợi, nhân dân ta sẽ xây dựng lại đất nước ta đàng hoàng hơn, to đẹp hơn!',
      source: 'Lời kêu gọi ngày 17/07/1966, Hồ Chí Minh Toàn tập, tập 15',
    },
    studyQuestions: [
      'Những nội dung cốt lõi trong Bản Di chúc của Chủ tịch Hồ Chí Minh (1969) và bài viết ngày 03/02/1969 có ý nghĩa chỉ đạo trực tiếp như thế nào đối với việc thực hiện Quy định 144-QĐ/TW hiện nay?',
    ],
    citation: 'Hồ Chí Minh Toàn tập, tập 9–15; Biên niên tiểu sử, tập 6–10; Nghị quyết UNESCO 24C/18.65.',
  },
};
