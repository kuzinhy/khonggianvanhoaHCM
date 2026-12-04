export interface SymposiumOfficialDoc {
  id: string;
  code: string;
  date: string;
  issuer: string;
  title: string;
  corePoint: string;
}

export interface SymposiumPaper {
  id: string;
  part: 'PHAN_1' | 'PHAN_2' | 'PHAN_3';
  partLabel: string;
  title: string;
  authorUnit: string;
  summary: string;
  keySolutions: string[];
  keyQuote: string;
}

export interface SymposiumBestModel {
  id: string;
  name: string;
  originUnit: string;
  pillar: 'DOI_MOI' | 'CONG_VU' | 'PHUC_VU_DAN';
  description: string;
  thuDauMotAdaptation: string;
  prefillTask: {
    taskTitle: string;
    deliverable: string;
    authority: string;
    deadline: string;
  };
}

export interface KgvhQualityStandard {
  id: string;
  code: string;
  title: string;
  thamSauStage: 'TRI' | 'TINH' | 'HANH';
  thamSauLabel: string;
  description: string;
  indicators: string[];
}

export const SYMPOSIUM_META = {
  title: 'Kỷ yếu Hội thảo Khoa học: Giải pháp thực hiện việc học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh',
  organizer: 'Ban Tuyên giáo và Dân vận Thành ủy Thành phố Hồ Chí Minh',
  publishedDate: 'Tháng 12/2026',
  summary:
    'Tuyển tập chuyên đề khoa học và kinh nghiệm thực tiễn từ Ủy ban MTTQ Việt Nam TP.HCM, Đảng ủy UBND TP.HCM, Bộ Tư lệnh TP.HCM, các sở ngành, bảo tàng, cơ quan báo chí, các nhà khoa học và Đảng ủy các phường/xã nhằm chuyển mạnh từ "học tập" sang "thực hành thường xuyên, thực chất" theo Chỉ thị 07-CT/TW và Chỉ thị 21-CT/TU.',
};

export const SIX_RO_FRAMEWORK = [
  { key: 'Rõ người', desc: 'Xác định đích danh cá nhân/tập thể chủ trì, không chung chung.' },
  { key: 'Rõ việc', desc: 'Phần việc cụ thể, thiết thực, giải quyết đúng nhu cầu người dân.' },
  { key: 'Rõ thời gian', desc: 'Có mốc hoàn thành và lộ trình kiểm đếm theo tuần/tháng/quý.' },
  { key: 'Rõ trách nhiệm', desc: 'Gắn trách nhiệm nêu gương, không né tránh hay đùn đẩy.' },
  { key: 'Rõ sản phẩm', desc: 'Kết quả đầu ra đo lường được bằng số liệu và mức độ hài lòng.' },
  { key: 'Rõ thẩm quyền', desc: 'Xác định rõ cấp phê duyệt, phối hợp liên thông và nguồn lực.' },
];

export const FOUR_XIN_FOUR_LUON = {
  fourXin: ['Xin chào', 'Xin lỗi', 'Xin cảm ơn', 'Xin phép'],
  fourLuon: ['Luôn mỉm cười', 'Luôn nhẹ nhàng', 'Luôn lắng nghe', 'Luôn giúp đỡ'],
  note: 'Chuẩn mực giao tiếp hành chính công và văn hóa công vụ tại Bộ phận Một cửa Phường Thủ Dầu Một, TP. Hồ Chí Minh.',
};

export const DIRECTIVE_07_OFFICIAL_DOCS: SymposiumOfficialDoc[] = [
  {
    id: 'doc-ct07',
    code: 'Chỉ thị số 07-CT/TW',
    date: '13/7/2026',
    issuer: 'Bộ Chính trị',
    title: 'Đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh',
    corePoint:
      'Chuyển mạnh từ "học tập" sang "thực hành" thường xuyên, thực chất; chính thức nhấn mạnh yếu tố Phương pháp Hồ Chí Minh và lấy sự hài lòng của Nhân dân làm thước đo.',
  },
  {
    id: 'doc-ct21',
    code: 'Chỉ thị số 21-CT/TU',
    date: '22/8/2026',
    issuer: 'Ban Thường vụ Thành ủy TP. Hồ Chí Minh',
    title: 'Tăng cường lãnh đạo xây dựng, phát huy giá trị Không gian Văn hóa Hồ Chí Minh trong giai đoạn mới',
    corePoint:
      'Chuẩn hóa 6 nhóm tiêu chuẩn chất lượng KGVH Hồ Chí Minh; phát triển đồng bộ không gian vật thể, phi vật thể và không gian mạng theo triết lý "Thấm sâu: Tri → Tình → Hành".',
  },
  {
    id: 'doc-kh138',
    code: 'Kế hoạch số 138-KH/TU',
    date: '06/10/2026',
    issuer: 'Ban Thường vụ Thành ủy TP. Hồ Chí Minh',
    title: 'Triển khai thực hiện Chỉ thị 07-CT/TW trên toàn địa bàn TP. Hồ Chí Minh',
    corePoint:
      'Yêu cầu cụ thể hóa chương trình hành động theo nguyên tắc "6 rõ", nhân rộng mô hình hay từ 168 phường, xã và cơ quan, đơn vị.',
  },
  {
    id: 'doc-nq09',
    code: 'Nghị quyết số 09-NQ/TW',
    date: '19/5/2026',
    issuer: 'Ban Chấp hành Trung ương',
    title: 'Phát huy giá trị văn hóa, sức mạnh con người Việt Nam trong kỷ nguyên vươn mình',
    corePoint:
      'Gắn xây dựng văn hóa con người Việt Nam hiện đại, nghĩa tình với giá trị cốt lõi của tư tưởng, đạo đức, phong cách Hồ Chí Minh.',
  },
  {
    id: 'doc-qd207',
    code: 'Quy định số 207-QĐ/TW',
    date: '26/7/2026',
    issuer: 'Bộ Chính trị',
    title: 'Trách nhiệm nêu gương và kỷ luật thực thi công vụ của cán bộ, đảng viên',
    corePoint:
      'Đề cao vai trò người đứng đầu, kiên quyết khắc phục tình trạng sợ sai, né tránh, đùn đẩy trách nhiệm.',
  },
  {
    id: 'doc-qd144',
    code: 'Quy định số 144-QĐ/TW',
    date: '09/5/2024',
    issuer: 'Bộ Chính trị',
    title: 'Chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới',
    corePoint:
      'Hệ thống 5 chuẩn mực đạo đức nền tảng làm khung "tự soi, tự sửa" hằng tuần, hằng quý tại các chi bộ.',
  },
];

export const SYMPOSIUM_PAPERS: SymposiumPaper[] = [
  // PHẦN I: NÊU GƯƠNG, ĐẠO ĐỨC CÔNG VỤ & TRÁCH NHIỆM CÁN BỘ
  {
    id: 'sp-p1-01',
    part: 'PHAN_1',
    partLabel: 'Phần I · Nêu gương & Đạo đức công vụ',
    title: 'Nâng cao đạo đức công vụ, kỷ luật thực thi theo phương châm "6 rõ" và quy tắc "4 xin – 4 luôn"',
    authorUnit: 'Đảng ủy Ủy ban nhân dân TP. Hồ Chí Minh & Sở Nội vụ TP.HCM',
    summary:
      'Phân tích giải pháp đưa Chỉ thị 07-CT/TW trực tiếp vào quy trình giải quyết thủ tục hành chính, chấm dứt tình trạng làm việc hình thức, né tránh trách nhiệm bằng cơ chế phân công "6 rõ" và văn hóa ứng xử "4 xin – 4 luôn".',
    keySolutions: [
      'Áp dụng triệt để nguyên tắc "6 rõ" (rõ người, rõ việc, rõ thời gian, rõ trách nhiệm, rõ sản phẩm, rõ thẩm quyền) trong mọi kế hoạch công tác.',
      'Chuẩn hóa thái độ tiếp công dân theo "4 xin – 4 luôn" gắn với đánh giá KPI hài lòng trực tiếp của người dân.',
      'Thực hiện cơ chế "số hóa song hành cùng chứng thực", rút ngắn tối đa thời gian chờ đợi của tổ chức, công dân.',
    ],
    keyQuote: 'Mỗi cán bộ, công chức phải thực sự là "công bộc của dân", lấy nụ cười và sự hài lòng của người dân làm thước đo chất lượng công vụ.',
  },
  {
    id: 'sp-p1-02',
    part: 'PHAN_1',
    partLabel: 'Phần I · Nêu gương & Đạo đức công vụ',
    title: 'Phát huy vai trò giám sát, phản biện của Nhân dân để đánh giá thực chất việc nêu gương của cán bộ',
    authorUnit: 'Ủy ban Mặt trận Tổ quốc Việt Nam TP. Hồ Chí Minh',
    summary:
      'Đề xuất cơ chế Mặt trận và Nhân dân khu phố trực tiếp tham gia nhận xét, đo lường hiệu quả thực hành theo Bác của cán bộ, đảng viên nơi cư trú và cơ quan công tác.',
    keySolutions: [
      'Duy trì định kỳ mô hình "Tháng nghe dân nói" và đối thoại trực tiếp giữa người đứng đầu cấp ủy, chính quyền với Nhân dân.',
      'Công khai phần việc đăng ký làm theo Bác của cán bộ để cộng đồng khu phố theo dõi, ghi nhận và góp ý.',
      'Gắn công tác an sinh xã hội, chăm lo người yếu thế với đánh giá chất lượng tổ chức Đảng cuối năm.',
    ],
    keyQuote: 'Dân vận khéo và lắng nghe dân nói chính là cầu nối biến nghị quyết, chỉ thị thành niềm tin bền vững trong lòng Nhân dân.',
  },
  {
    id: 'sp-p1-03',
    part: 'PHAN_1',
    partLabel: 'Phần I · Nêu gương & Đạo đức công vụ',
    title: 'Rèn luyện bản lĩnh chính trị, phương pháp công tác khoa học, sâu sát cơ sở trong lực lượng vũ trang',
    authorUnit: 'Đảng ủy Bộ Tư lệnh TP. Hồ Chí Minh',
    summary:
      'Chia sẻ kinh nghiệm vận dụng phương pháp Hồ Chí Minh trong chỉ huy, điều hành, giữ vững kỷ luật thép đi đôi với tình đồng chí, nghĩa đồng bào và sẵn sàng hỗ trợ Nhân dân lúc khó khăn.',
    keySolutions: [
      'Cán bộ chủ trì "nói đi đôi với làm", trực tiếp xuống địa bàn trọng điểm cùng chiến sĩ và khu phố.',
      'Kết hợp giáo dục truyền thống cách mạng với xây dựng đơn vị văn hóa, chính quy, gần dân.',
      'Phát huy tinh thần chủ động ứng phó thiên tai, cứu hộ và giúp dân bảo đảm an ninh trật tự cơ sở.',
    ],
    keyQuote: 'Một tấm gương sống về kỷ luật, tận tụy của người chỉ huy có sức lan tỏa mạnh mẽ hơn mọi khẩu hiệu.',
  },
  {
    id: 'sp-p1-04',
    part: 'PHAN_1',
    partLabel: 'Phần I · Nêu gương & Đạo đức công vụ',
    title: 'Chuyển đổi từ nhận thức sang hành động thực chất theo Phương pháp Hồ Chí Minh trong kỷ nguyên số',
    authorUnit: 'Nhóm nghiên cứu Khoa học Chính trị & Học viện Cán bộ TP.HCM',
    summary:
      'Luận giải điểm đột phá của Chỉ thị 07-CT/TW khi đặt "Phương pháp Hồ Chí Minh" ngang hàng với tư tưởng, đạo đức, phong cách, nhấn mạnh tư duy khoa học, điều tra thực tiễn và chống bệnh hình thức.',
    keySolutions: [
      'Xây dựng bộ tình huống công vụ mô phỏng Phương pháp Hồ Chí Minh để cán bộ rèn luyện xử lý thực tế.',
      'Đổi mới sinh hoạt Chi bộ theo hướng ngắn gọn, đi thẳng vào giải quyết vấn đề dân sinh bức xúc tại khu phố.',
      'Ứng dụng công cụ số theo dõi tiến độ việc làm đăng ký theo tuần, tránh đánh giá cảm tính cuối năm.',
    ],
    keyQuote: 'Học phương pháp của Bác là học cách làm việc có điều tra, có trọng tâm, nói ngắn gọn, làm đến nơi đến chốn và có sản phẩm kiểm chứng.',
  },

  // PHẦN II: XÂY DỰNG & PHÁT HUY KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH
  {
    id: 'sp-p2-01',
    part: 'PHAN_2',
    partLabel: 'Phần II · Không gian Văn hóa Hồ Chí Minh',
    title: 'Nâng cao chất lượng Không gian Văn hóa Hồ Chí Minh theo Chỉ thị 21-CT/TU và triết lý "Thấm sâu"',
    authorUnit: 'Sở Văn hóa và Thể thao TP. Hồ Chí Minh',
    summary:
      'Định hình bộ 6 nhóm tiêu chuẩn đánh giá thực chất Không gian Văn hóa Hồ Chí Minh, chuyển từ trưng bày tĩnh sang trải nghiệm tương tác theo tiến trình 3 bước: Hiểu sâu sắc (Tri) → Chạm cảm xúc (Tình) → Chuyển hành động (Hành).',
    keySolutions: [
      'Kết nối hài hòa giữa không gian vật thể (di tích, nhà văn hóa, trường học) với không gian số (VR 360°, audio AI, QR thực địa).',
      'Cập nhật thường xuyên tư liệu lịch sử địa phương, tránh tình trạng xây dựng xong rồi để đóng bụi, thiếu sức sống.',
      'Đo lường tác động xã hội của KGVH thông qua số lượt tương tác, số sáng kiến cộng đồng và sự chuyển biến nếp sống văn minh.',
    ],
    keyQuote: 'Không gian Văn hóa Hồ Chí Minh chỉ thực sự sống động khi đi qua ba nấc thang: Tri (Hiểu đúng) – Tình (Cảm sâu) – Hành (Làm thật).',
  },
  {
    id: 'sp-p2-02',
    part: 'PHAN_2',
    partLabel: 'Phần II · Không gian Văn hóa Hồ Chí Minh',
    title: 'Phát huy giá trị Không gian Văn hóa Hồ Chí Minh trong các cơ sở tôn giáo — Dấu ấn Tổ đình Chùa Hội Khánh',
    authorUnit: 'Sở Dân tộc và Tôn giáo TP. Hồ Chí Minh',
    summary:
      'Ghi nhận sức lan tỏa bền bỉ của mô hình KGVH Hồ Chí Minh tại các cơ sở tôn giáo, trong đó nêu bật Tổ đình Chùa Hội Khánh (Phường Thủ Dầu Một, TP. Hồ Chí Minh) gắn với Cụ Phó bảng Nguyễn Sinh Sắc và lời dạy của Bác về đạo Phật.',
    keySolutions: [
      'Trưng bày trang trọng di ảnh và lời dạy của Chủ tịch Hồ Chí Minh gắn với triết lý từ bi, bác ái, "tốt đời, đẹp đạo".',
      'Gắn không gian tâm linh – văn hóa với hoạt động thiện nguyện, chăm lo bữa ăn 0 đồng, học bổng và hỗ trợ người khó khăn.',
      'Số hóa tư liệu di tích để Phật tử, đồng bào có đạo và du khách dễ dàng quét mã QR tìm hiểu lịch sử.',
    ],
    keyQuote: '"Tôn chỉ mục đích của đạo Phật nhằm xây dựng cuộc đời thuần mỹ, chí thiện, bình đẳng, yên vui và no ấm" — Lời Bác Hồ được đặt trang trọng tại Tổ đình Chùa Hội Khánh.',
  },
  {
    id: 'sp-p2-03',
    part: 'PHAN_2',
    partLabel: 'Phần II · Không gian Văn hóa Hồ Chí Minh',
    title: 'Số hóa hiện vật, tư liệu gốc và kể chuyện lịch sử gần gũi với thế hệ trẻ trên môi trường mạng',
    authorUnit: 'Bảo tàng Hồ Chí Minh – Chi nhánh TP. Hồ Chí Minh',
    summary:
      'Giới thiệu quy trình bảo tồn chuẩn xác nguồn sử liệu gốc, số hóa 3D hiện vật và ứng dụng công nghệ thuyết minh đa phương tiện để đưa di sản Hồ Chí Minh đến gần học sinh, sinh viên.',
    keySolutions: [
      'Bảo đảm tuyệt đối tính chính thống, chuẩn xác ngày tháng, địa danh và trích dẫn khi số hóa tư liệu.',
      'Tích hợp thuyết minh giọng nói (Audio/TTS), hình ảnh phục dựng và bản đồ di sản tương tác.',
      'Tổ chức các cuộc thi trực tuyến ngắn gọn, trực quan để giới trẻ chủ động khám phá lịch sử thay vì học thuộc lòng.',
    ],
    keyQuote: 'Mỗi hiện vật số hóa mang theo một câu chuyện có thật sẽ đánh thức niềm tự hào lịch sử mạnh mẽ nhất trong lòng thế hệ trẻ.',
  },
  {
    id: 'sp-p2-04',
    part: 'PHAN_2',
    partLabel: 'Phần II · Không gian Văn hóa Hồ Chí Minh',
    title: 'Đổi mới truyền thông đa nền tảng, lan tỏa câu chuyện tử tế và đấu tranh bảo vệ nền tảng tư tưởng',
    authorUnit: 'Cơ quan Báo chí & Phát thanh – Truyền hình TP. Hồ Chí Minh',
    summary:
      'Đề xuất phương thức kể chuyện báo chí hiện đại: ngắn gọn, giàu cảm xúc, lấy cái đẹp dẹp cái xấu, đưa tin kịp thời về các mô hình thực hành theo Bác tại cơ sở.',
    keySolutions: [
      'Sản xuất tuyến nội dung "Mỗi ngày một câu chuyện đẹp" dạng thẻ đồ họa, audio ngắn và video dọc.',
      'Chủ động cung cấp thông tin chính thống trên Cổng thông tin và KGVH số để định hướng dư luận tích cực.',
      'Khuyến khích mỗi cán bộ, đoàn viên trở thành một tuyên truyền viên văn minh trên không gian mạng.',
    ],
    keyQuote: 'Lan tỏa rộng rãi những việc làm tử tế, bình dị hằng ngày là cách bảo vệ nền tảng tư tưởng hiệu quả và bền vững nhất.',
  },

  // PHẦN III: KINH NGHIỆM THỰC TIỄN & MÔ HÌNH HAY TỪ ĐỊA PHƯƠNG, CƠ SỞ
  {
    id: 'sp-p3-01',
    part: 'PHAN_3',
    partLabel: 'Phần III · Kinh nghiệm & Mô hình cơ sở',
    title: 'Mô hình "Trạm Cà phê số – Bình dân học vụ số 4.0" hỗ trợ người dân tiếp cận dịch vụ công',
    authorUnit: 'Đảng ủy các phường cơ sở TP. Hồ Chí Minh (Bến Thành, Tân Định, Dĩ An)',
    summary:
      'Kinh nghiệm tổ chức các điểm hỗ trợ công nghệ thân thiện ngay tại khu phố, quán cà phê cộng đồng giúp người cao tuổi, tiểu thương sử dụng VNeID, nộp hồ sơ trực tuyến và quét mã QR KGVH.',
    keySolutions: [
      'Bố trí đoàn viên thanh niên và Tổ công nghệ số cộng đồng trực hỗ trợ trực tiếp cuối tuần hoặc ngoài giờ hành chính.',
      'Hướng dẫn "cầm tay chỉ việc" từng thao tác dịch vụ công, thanh toán không tiền mặt và nhận diện lừa đảo mạng.',
      'Lồng ghép giới thiệu Không gian Văn hóa Hồ Chí Minh số qua mã QR đặt ngay tại bàn tiếp dân.',
    ],
    keyQuote: 'Bình dân học vụ số hôm nay chính là tiếp nối tinh thần diệt giặc dốt của Bác Hồ năm 1945 trong thời đại chuyển đổi số.',
  },
  {
    id: 'sp-p3-02',
    part: 'PHAN_3',
    partLabel: 'Phần III · Kinh nghiệm & Mô hình cơ sở',
    title: 'Tiếp nhận và trả kết quả thủ tục hành chính tại nhà cho người cao tuổi, gia đình chính sách',
    authorUnit: 'Đảng ủy các phường/xã TP. Hồ Chí Minh (Tân Bình, Tam Bình, Hóc Môn)',
    summary:
      'Sáng kiến mang chính quyền đến tận nhà người yếu thế, giải quyết kịp thời giấy tờ hộ tịch, bảo trợ xã hội mà bà con không phải đi lại vất vả.',
    keySolutions: [
      'Rà soát lập danh sách người già neo đơn, người khuyết tật, gia đình chính sách tại từng khu phố.',
      'Phân công cán bộ Một cửa phối hợp Khu phố đến tận nhà tiếp nhận hồ sơ và trao kết quả tận tay.',
      'Công khai đường dây nóng hỗ trợ thủ tục tại nhà trên cổng thông tin phường và nhóm Zalo khu phố.',
    ],
    keyQuote: 'Khi cán bộ chủ động bước thêm một bước về phía người dân, khoảng cách giữa chính quyền và Nhân dân sẽ hoàn toàn xóa nhòa.',
  },
  {
    id: 'sp-p3-03',
    part: 'PHAN_3',
    partLabel: 'Phần III · Kinh nghiệm & Mô hình cơ sở',
    title: 'Phong trào "60 phút vì cộng đồng" & "Cà phê sáng với Nhân dân" gắn kết cấp ủy với khu phố',
    authorUnit: 'Đảng ủy các phường/xã TP. Hồ Chí Minh (Phước Thắng, Vũng Tàu, Cầu Ông Lãnh)',
    summary:
      'Cách làm giản dị, gần gũi giúp lãnh đạo phường trực tiếp lắng nghe tâm tư người dân bên ly trà, tách cà phê sáng và cùng bà con ra quân giữ gìn môi trường xanh – sạch – đẹp.',
    keySolutions: [
      'Tổ chức 60 phút sáng thứ Bảy/Chủ nhật hằng tuần để cán bộ cùng dân dọn vệ sinh, chỉnh trang tuyến hẻm.',
      'Duy trì buổi gặp gỡ cởi mở "Cà phê sáng với Nhân dân" không rào cản hành chính để tiếp nhận hiến kế.',
      'Ghi nhận và phản hồi kết quả xử lý kiến nghị của bà con ngay trong kỳ sinh hoạt tiếp theo.',
    ],
    keyQuote: 'Gần dân không phải chỉ trong báo cáo, mà bắt đầu từ 60 phút cùng bà con quét sạch một con hẻm và lắng nghe một lời góp ý chân thành.',
  },
  {
    id: 'sp-p3-04',
    part: 'PHAN_3',
    partLabel: 'Phần III · Kinh nghiệm & Mô hình cơ sở',
    title: 'Xây dựng "Bản đồ nhân ái" & "Ngân hàng thiết bị y tế cộng đồng" chăm lo an sinh bền vững',
    authorUnit: 'Đảng ủy các phường/xã TP. Hồ Chí Minh (Bến Cát, Long Hải, Xuyên Mộc, Bắc Tân Uyên)',
    summary:
      'Huy động sức dân chăm lo cho dân bằng cơ sở dữ liệu minh bạch các hoàn cảnh cần giúp đỡ và kho thiết bị y tế (xe lăn, máy đo huyết áp, giường bệnh) cho mượn miễn phí.',
    keySolutions: [
      'Lập "Bản đồ nhân ái" số hóa từng hộ khó khăn để kết nối đúng mạnh thường quân, tránh trùng lặp hoặc bỏ sót.',
      'Vận động xã hội hóa xây dựng tủ thiết bị y tế dùng chung miễn phí tại nhà văn hóa khu phố.',
      'Tôn vinh, nhân rộng kịp thời các tập thể, cá nhân nghĩa tình tại địa phương.',
    ],
    keyQuote: 'Đoàn kết, thương yêu đồng bào như lời Bác căn dặn được cụ thể hóa bằng những mạng lưới an sinh thiết thực ngay trong từng khu phố.',
  },
];

export const SYMPOSIUM_BEST_MODELS: SymposiumBestModel[] = [
  {
    id: 'bm-01',
    name: 'Trạm Cà phê số — Bình dân học vụ số 4.0',
    originUnit: 'Mô hình tiêu biểu Kỷ yếu TP.HCM (12/2026)',
    pillar: 'DOI_MOI',
    description:
      'Tổ chức điểm hỗ trợ công nghệ thân thiện vào sáng cuối tuần giúp người cao tuổi, tiểu thương cài đặt VNeID, nộp dịch vụ công trực tuyến và quét mã QR đọc chuyện Bác Hồ.',
    thuDauMotAdaptation:
      'Triển khai tại Công viên Bến Bạch Đằng, Chợ Thủ và Nhà văn hóa các Khu phố Phường Thủ Dầu Một, TP.HCM.',
    prefillTask: {
      taskTitle: 'Triển khai "Trạm Cà phê số – Bình dân học vụ số 4.0" hướng dẫn bà con Khu phố nộp dịch vụ công & quét QR KGVH',
      deliverable: 'Tổ chức 04 buổi/tháng, hỗ trợ thành thạo ít nhất 40 lượt người dân và tiểu thương',
      authority: 'Đoàn Thanh niên & Tổ Công nghệ số cộng đồng Phường Thủ Dầu Một',
      deadline: '31/12/2026',
    },
  },
  {
    id: 'bm-02',
    name: 'Tiếp nhận & trả kết quả TTHC tại nhà cho người yếu thế',
    originUnit: 'Mô hình tiêu biểu Kỷ yếu TP.HCM (12/2026)',
    pillar: 'PHUC_VU_DAN',
    description:
      'Cán bộ Bộ phận Một cửa phối hợp Khu phố đến tận nhà tiếp nhận hồ sơ và trao trả kết quả hành chính cho người cao tuổi neo đơn, người khuyết tật, gia đình chính sách.',
    thuDauMotAdaptation:
      'Áp dụng liên thông giữa Bộ phận Một cửa UBND Phường Thủ Dầu Một với Ban điều hành các Khu phố.',
    prefillTask: {
      taskTitle: 'Thực hiện tiếp nhận và trả kết quả thủ tục hành chính tận nhà cho người cao tuổi, gia đình chính sách tại Khu phố',
      deliverable: '100% hồ sơ đăng ký của đối tượng yếu thế được hỗ trợ tận nhà đúng/trước hạn, hài lòng 5/5 sao',
      authority: 'Bộ phận Một cửa UBND Phường & Chi bộ Khu phố',
      deadline: '31/12/2026',
    },
  },
  {
    id: 'bm-03',
    name: 'Chuẩn mực công vụ "4 Xin – 4 Luôn" & Số hóa song hành chứng thực',
    originUnit: 'Đảng ủy UBND TP.HCM & Sở Nội vụ TP.HCM',
    pillar: 'CONG_VU',
    description:
      'Thực hiện nghiêm 4 Xin (Xin chào, Xin lỗi, Xin cảm ơn, Xin phép) – 4 Luôn (Luôn mỉm cười, Luôn nhẹ nhàng, Luôn lắng nghe, Luôn giúp đỡ) kết hợp số hóa hồ sơ ngay khi chứng thực.',
    thuDauMotAdaptation:
      'Niêm yết và tự kiểm điểm hằng tuần tại quầy tiếp công dân Phường Thủ Dầu Một, gắn QR đánh giá hài lòng trực tiếp.',
    prefillTask: {
      taskTitle: 'Thực hành chuẩn mực công vụ "4 Xin – 4 Luôn" và số hóa song hành 100% hồ sơ chứng thực tại Bộ phận Một cửa',
      deliverable: 'Rút ngắn 30% thời gian chờ, 100% hồ sơ số hóa đồng bộ và mức độ hài lòng đạt từ 4.9/5 sao',
      authority: 'Lãnh đạo UBND Phường & Công chức Bộ phận Một cửa',
      deadline: '30/12/2026',
    },
  },
  {
    id: 'bm-04',
    name: '60 phút vì cộng đồng — Tuyến hẻm Sáng · Xanh · Sạch · Đẹp',
    originUnit: 'Mô hình tiêu biểu Kỷ yếu TP.HCM (12/2026)',
    pillar: 'PHUC_VU_DAN',
    description:
      'Mỗi tuần cán bộ, đảng viên dành 60 phút sáng cuối tuần cùng người dân khu phố tổng vệ sinh, xóa điểm rác tự phát, trồng cây xanh và gắn bảng trích lời Bác.',
    thuDauMotAdaptation:
      'Nhân rộng tại các tuyến hẻm Khu phố 1, 3, 5 và khu vực ven sông Sài Gòn Phường Thủ Dầu Một.',
    prefillTask: {
      taskTitle: 'Duy trì phong trào "60 phút vì cộng đồng" sáng thứ Bảy chỉnh trang tuyến hẻm văn minh & gắn mã QR lời Bác dạy',
      deliverable: 'Hoàn thành chỉnh trang 02 tuyến hẻm kiểu mẫu không rác thải, 100% hộ dân đồng thuận tham gia',
      authority: 'Chi ủy Chi bộ Khu phố & Ban Công tác Mặt trận',
      deadline: '31/12/2026',
    },
  },
  {
    id: 'bm-05',
    name: 'Cà phê sáng với Nhân dân — Tháng nghe dân nói',
    originUnit: 'Ủy ban MTTQ TP.HCM & Đảng ủy các phường',
    pillar: 'CONG_VU',
    description:
      'Lãnh đạo cấp ủy, chính quyền tổ chức gặp gỡ thân mật, lắng nghe phản ánh dân sinh ngay tại cơ sở và công khai tiến độ giải quyết theo phương châm "6 rõ".',
    thuDauMotAdaptation:
      'Tổ chức luân phiên tại các khu phố thuộc Phường Thủ Dầu Một kết hợp cập nhật kết quả lên Cổng Thực hành Chỉ thị 07.',
    prefillTask: {
      taskTitle: 'Tổ chức buổi đối thoại thân mật "Cà phê sáng với Nhân dân" tiếp nhận và giải quyết trực tiếp kiến nghị dân sinh',
      deliverable: '100% kiến nghị thuộc thẩm quyền phường được lập phiếu 6 Rõ và phản hồi công khai trong 07 ngày',
      authority: 'Thường trực Đảng ủy & UBND Phường Thủ Dầu Một',
      deadline: '25/12/2026',
    },
  },
  {
    id: 'bm-06',
    name: 'Điểm hỗ trợ Dịch vụ công trực tuyến ngoài giờ hành chính',
    originUnit: 'Mô hình tiêu biểu Kỷ yếu TP.HCM (12/2026)',
    pillar: 'DOI_MOI',
    description:
      'Mở khung giờ hỗ trợ buổi tối hoặc sáng thứ Bảy dành riêng cho công nhân, người lao động không thể xin nghỉ việc ban ngày để làm thủ tục hành chính.',
    thuDauMotAdaptation:
      'Triển khai luân phiên tại Nhà văn hóa khu phố đông nhà trọ, công nhân trên địa bàn Phường Thủ Dầu Một.',
    prefillTask: {
      taskTitle: 'Mở Điểm hỗ trợ Dịch vụ công trực tuyến ngoài giờ (18h30–20h30) cho công nhân và người lao động khu nhà trọ',
      deliverable: 'Hỗ trợ hoàn tất tối thiểu 50 hồ sơ trực tuyến ngoài giờ/tháng không cần nghỉ làm',
      authority: 'UBND Phường, Công an Phường & Đoàn Thanh niên',
      deadline: '31/12/2026',
    },
  },
  {
    id: 'bm-07',
    name: 'Bản đồ nhân ái & Ngân hàng thiết bị y tế cộng đồng',
    originUnit: 'Mô hình tiêu biểu Kỷ yếu TP.HCM (12/2026)',
    pillar: 'PHUC_VU_DAN',
    description:
      'Kết nối nguồn lực xã hội hóa chăm lo đúng hoàn cảnh khó khăn và duy trì tủ thiết bị y tế (xe lăn, khung tập đi, máy đo huyết áp) cho bà con mượn miễn phí.',
    thuDauMotAdaptation:
      'Tích hợp cùng Bếp cơm 0 đồng Khu phố 5 và Hội Chữ thập đỏ Phường Thủ Dầu Một.',
    prefillTask: {
      taskTitle: 'Xây dựng "Bản đồ nhân ái" và Tủ thiết bị y tế cộng đồng cho mượn miễn phí tại Nhà văn hóa Khu phố',
      deliverable: 'Trang bị tối thiểu 10 thiết bị y tế thiết yếu và kết nối hỗ trợ 15 hộ khó khăn trên địa bàn',
      authority: 'Ủy ban MTTQ & Hội Chữ thập đỏ Phường Thủ Dầu Một',
      deadline: '31/12/2026',
    },
  },
  {
    id: 'bm-08',
    name: 'Không gian Văn hóa Hồ Chí Minh tại cơ sở tôn giáo — Dấu ấn Chùa Hội Khánh',
    originUnit: 'Sở Dân tộc & Tôn giáo TP.HCM (Kỷ yếu 12/2026)',
    pillar: 'PHUC_VU_DAN',
    description:
      'Gắn di sản Cụ Phó bảng Nguyễn Sinh Sắc và lời dạy của Bác về đạo Phật ("xây dựng cuộc đời thuần mỹ, chí thiện, bình đẳng, yên vui và no ấm") với hoạt động từ thiện, giáo dục đạo đức.',
    thuDauMotAdaptation:
      'Phát huy tại Tổ đình Chùa Hội Khánh, Miếu Bà Thiên Hậu và các cơ sở tín ngưỡng trên địa bàn Phường Thủ Dầu Một.',
    prefillTask: {
      taskTitle: 'Nâng chất Không gian Văn hóa Hồ Chí Minh tại cơ sở tôn giáo (Tổ đình Chùa Hội Khánh) gắn mã QR thuyết minh và tủ sách nhân ái',
      deliverable: 'Lắp đặt bảng mã QR thuyết minh song ngữ & tổ chức 02 đợt thiện nguyện chia sẻ yêu thương',
      authority: 'Ủy ban MTTQ Phường & Ban Trị sự cơ sở tôn giáo',
      deadline: '30/12/2026',
    },
  },
];

export const KGVH_SIX_STANDARDS: KgvhQualityStandard[] = [
  {
    id: 'std-1',
    code: 'Tiêu chuẩn 01',
    title: 'Quản lý, vận hành & Vai trò hạt nhân của cấp ủy',
    thamSauStage: 'TRI',
    thamSauLabel: 'Tầng 1 · TRI (Hiểu sâu sắc)',
    description: 'Có quy chế vận hành rõ ràng, phân công phụ trách cụ thể theo phương châm "6 rõ", duy trì hoạt động định kỳ thực chất.',
    indicators: [
      'Có quyết định/kế hoạch vận hành và người phụ trách cụ thể tại khu phố, trường học hoặc cơ quan.',
      'Lồng ghép sinh hoạt KGVH vào họp Chi bộ, chào cờ đầu tuần hoặc sinh hoạt cộng đồng hằng tháng.',
    ],
  },
  {
    id: 'std-2',
    code: 'Tiêu chuẩn 02',
    title: 'Nội dung tuyên truyền chuẩn xác, chính thống & gắn bản sắc địa phương',
    thamSauStage: 'TRI',
    thamSauLabel: 'Tầng 1 · TRI (Hiểu sâu sắc)',
    description: 'Tư liệu, trích dẫn lời Bác và lịch sử Đảng bộ Phường Thủ Dầu Một, TP.HCM được kiểm chứng chính thống, dễ đọc, dễ nhớ.',
    indicators: [
      'Sử dụng nguồn tư liệu chính thống (Hồ Chí Minh Toàn tập, Bảo tàng HCM, Lịch sử Đảng bộ địa phương).',
      'Thể hiện rõ dấu ấn văn hóa, di tích lịch sử Đất Thủ gắn với tư tưởng, đạo đức, phong cách Hồ Chí Minh.',
    ],
  },
  {
    id: 'std-3',
    code: 'Tiêu chuẩn 03',
    title: 'Ứng dụng công nghệ & Không gian mạng tương tác sinh động',
    thamSauStage: 'TINH',
    thamSauLabel: 'Tầng 2 · TÌNH (Chạm cảm xúc)',
    description: 'Kết nối không gian thực địa với không gian số (mã QR, VR 360°, audio thuyết minh, hội thi trực tuyến) tạo trải nghiệm gần gũi.',
    indicators: [
      'Có bảng mã QR dẫn trực tiếp đến kho truyện, âm nhạc, triển lãm 3D VR và hội thi trực tuyến.',
      'Có nội dung đa phương tiện (hình ảnh, giọng đọc AI, video) thu hút thanh thiếu nhi và người dân.',
    ],
  },
  {
    id: 'std-4',
    code: 'Tiêu chuẩn 04',
    title: 'Cơ sở vật chất trang trọng, thân thiện & dễ tiếp cận',
    thamSauStage: 'TINH',
    thamSauLabel: 'Tầng 2 · TÌNH (Chạm cảm xúc)',
    description: 'Bố trí thẩm mỹ, hài hòa với cảnh quan khu phố, trường học, cơ quan hay cơ sở tôn giáo; luôn sạch đẹp, đón người dân thường xuyên.',
    indicators: [
      'Không gian trưng bày trang trọng, sạch sẽ, có ánh sáng và vị trí thuận tiện cho bà con dừng chân đọc, trải nghiệm.',
      'Bảo quản tốt sách báo, hiện vật, bảng mã QR và thường xuyên vệ sinh, chăm sóc cảnh quan.',
    ],
  },
  {
    id: 'std-5',
    code: 'Tiêu chuẩn 05',
    title: 'Tác động xã hội & Chuyển hóa thành hành động thực tế',
    thamSauStage: 'HANH',
    thamSauLabel: 'Tầng 3 · HÀNH (Chuyển hành động)',
    description: 'Từ học tập chuyển thành việc làm cụ thể: mô hình an sinh, cải cách hành chính, tuyến hẻm văn minh và mức độ hài lòng của Nhân dân.',
    indicators: [
      'Gắn KGVH với ít nhất 01 mô hình thực hành cụ thể (Bếp cơm 0 đồng, Bình dân học vụ số, 60 phút vì cộng đồng...).',
      'Có ghi nhận phản hồi tích cực, sổ vàng cảm nghĩ hoặc chỉ số hài lòng công khai từ Nhân dân.',
    ],
  },
  {
    id: 'std-6',
    code: 'Tiêu chuẩn 06',
    title: 'Đổi mới, cập nhật thường xuyên & Nhân rộng bền vững',
    thamSauStage: 'HANH',
    thamSauLabel: 'Tầng 3 · HÀNH (Chuyển hành động)',
    description: 'Tránh rập khuôn, hình thức; định kỳ bổ sung chuyên đề mới, gương người tốt việc tốt mới và tổng kết nhân rộng hằng quý.',
    indicators: [
      'Cập nhật nội dung mới ít nhất mỗi quý (gắn với ngày lễ lớn, chuyên đề Chỉ thị 07, gương điển hình mới).',
      'Có đánh giá rút kinh nghiệm và lan tỏa mô hình hiệu quả sang các chi bộ, khu phố bạn.',
    ],
  },
];
