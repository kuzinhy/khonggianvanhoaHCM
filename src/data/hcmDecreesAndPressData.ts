export interface FoundationalDecreeEntry {
  id: string;
  decreeNumber: string;
  signedDate: string;
  title: string;
  category: 'DAN_CHU_QUOC_HOI' | 'GIAO_DUC_VAN_HOA' | 'CHINH_QUYEN_PHAP_QUYEN';
  categoryLabel: string;
  coreContent: string;
  historicalSignificance: string;
  modernApplication: string;
  citation: string;
}

export interface RevolutionaryPressEntry {
  id: string;
  paperName: string;
  foundedYear: string;
  location: string;
  roleOfHcm: string;
  penNamesUsed: string;
  keyHighlights: string;
  famousLesson: string;
  citation: string;
}

/** 12 Sắc lệnh Khai quốc & Văn kiện Pháp quyền tiêu biểu (1945–1946) do Chủ tịch Hồ Chí Minh ký ban hành */
export const HCM_FOUNDATIONAL_DECREES_12: FoundationalDecreeEntry[] = [
  {
    id: 'sl-14',
    decreeNumber: 'Sắc lệnh số 14-SL',
    signedDate: '08/09/1945',
    title: 'Mở cuộc Tổng tuyển cử để bầu Quốc dân Đại hội (Quốc hội khóa I)',
    category: 'DAN_CHU_QUOC_HOI',
    categoryLabel: 'Dân chủ & Quốc hội',
    coreContent: 'Quy định mọi công dân Việt Nam từ 18 tuổi trở lên, không phân biệt nam nữ, giàu nghèo, dân tộc, tôn giáo đều có quyền bầu cử và ứng cử theo nguyên tắc phổ thông, bình đẳng, trực tiếp và bỏ phiếu kín.',
    historicalSignificance: 'Đặt nền móng cho chế độ dân chủ cộng hòa đầu tiên ở Đông Nam Á, trực tiếp dẫn tới cuộc Tổng tuyển cử lịch sử ngày 06/01/1946.',
    modernApplication: 'Phát huy quyền làm chủ của Nhân dân theo phương châm “Dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng”.',
    citation: 'Cục Văn thư và Lưu trữ Nhà nước (luutru.gov.vn) · Công báo VNDCCH 1945',
  },
  {
    id: 'sl-17',
    decreeNumber: 'Sắc lệnh số 17-SL',
    signedDate: '08/09/1945',
    title: 'Đặt ra trong toàn cõi Việt Nam một Nha Bình dân học vụ',
    category: 'GIAO_DUC_VAN_HOA',
    categoryLabel: 'Giáo dục & Văn hóa',
    coreContent: 'Thành lập cơ quan chuyên trách toàn quốc tổ chức diệt “giặc dốt”, xóa nạn mù chữ cho hơn 90% đồng bào bị chế độ thực dân để lại.',
    historicalSignificance: 'Khẳng định tầm nhìn chiến lược của Bác: “Một dân tộc dốt là một dân tộc yếu”; mở ra phong trào học tập sôi nổi chưa từng có trong lịch sử.',
    modernApplication: 'Truyền cảm hứng trực tiếp cho phong trào “Bình dân học vụ số” tại các Tổ Công nghệ số cộng đồng ở 7 Khu phố Phường Thủ Dầu Một.',
    citation: 'Cục Văn thư và Lưu trữ Nhà nước · Hồ Chí Minh Toàn tập, Tập 4',
  },
  {
    id: 'sl-19',
    decreeNumber: 'Sắc lệnh số 19-SL',
    signedDate: '08/09/1945',
    title: 'Lập lớp học chữ Quốc ngữ buổi tối cho nông dân và thợ thuyền',
    category: 'GIAO_DUC_VAN_HOA',
    categoryLabel: 'Giáo dục & Văn hóa',
    coreContent: 'Quy định trong hạn 6 tháng, mỗi làng, mỗi phố đều phải mở lớp học bình dân buổi tối miễn phí dành cho người lao động.',
    historicalSignificance: 'Biến quyền học tập từ đặc quyền của số ít trở thành quyền phổ cập của mọi người dân lao động.',
    modernApplication: 'Tổ chức các lớp tập huấn kỹ năng số, dịch vụ công trực tuyến ngoài giờ cho công nhân, tiểu thương và người cao tuổi.',
    citation: 'Trung tâm Lưu trữ Quốc gia III · luutru.gov.vn',
  },
  {
    id: 'sl-20',
    decreeNumber: 'Sắc lệnh số 20-SL',
    signedDate: '08/09/1945',
    title: 'Quy định việc học chữ Quốc ngữ bắt buộc và không mất tiền cho toàn dân',
    category: 'GIAO_DUC_VAN_HOA',
    categoryLabel: 'Giáo dục & Văn hóa',
    coreContent: 'Khẳng định tính phổ cập, miễn phí hoàn toàn của việc học chữ Quốc ngữ, đề cao tinh thần “người biết chữ dạy người chưa biết chữ”.',
    historicalSignificance: 'Chỉ trong 1 năm đầu tiên đã giúp hơn 2,5 triệu người dân Việt Nam thoát nạn mù chữ.',
    modernApplication: 'Phát triển Tủ sách cộng đồng và Cổng Không gian Văn hóa số mở miễn phí 24/7 cho mọi người dân.',
    citation: 'Công báo nước Việt Nam Dân chủ Cộng hòa (1945)',
  },
  {
    id: 'sl-34',
    decreeNumber: 'Sắc lệnh số 34-SL',
    signedDate: '20/09/1945',
    title: 'Thành lập Ủy ban Dự thảo Hiến pháp do Chủ tịch Hồ Chí Minh làm Trưởng ban',
    category: 'DAN_CHU_QUOC_HOI',
    categoryLabel: 'Dân chủ & Quốc hội',
    coreContent: 'Giao Ủy ban gồm 7 thành viên (do Chủ tịch Hồ Chí Minh trực tiếp đứng đầu) soạn thảo dự thảo Hiến pháp trình Quốc hội xem xét, thông qua.',
    historicalSignificance: 'Thể hiện tinh thần thượng tôn pháp luật và khát vọng xây dựng Nhà nước hợp hiến, hợp pháp ngay từ những ngày đầu lập nước.',
    modernApplication: 'Tăng cường tuyên truyền phổ biến pháp luật và sống, làm việc theo Hiến pháp và pháp luật tại khu phố.',
    citation: 'Cổng Thông tin Điện tử Quốc hội · luutru.gov.vn',
  },
  {
    id: 'sl-41',
    decreeNumber: 'Sắc lệnh số 41-SL',
    signedDate: '03/10/1945',
    title: 'Bãi bỏ các cơ quan cũ của chế độ thực dân và sáp nhập về các Bộ của Chính phủ',
    category: 'CHINH_QUYEN_PHAP_QUYEN',
    categoryLabel: 'Chính quyền & Pháp quyền',
    coreContent: 'Xác lập quyền quản lý thống nhất của bộ máy hành chính nước Việt Nam Dân chủ Cộng hòa đối với toàn bộ hệ thống công sở, tài sản công.',
    historicalSignificance: 'Hoàn thiện bước chuyển giao quyền lực nhà nước gọn gàng, kỷ cương và bảo vệ tài sản của Nhân dân.',
    modernApplication: 'Cải cách thủ tục hành chính tinh gọn, hiệu lực, hiệu quả phục vụ người dân tại UBND Phường.',
    citation: 'Trung tâm Lưu trữ Quốc gia III',
  },
  {
    id: 'sl-63',
    decreeNumber: 'Sắc lệnh số 63-SL',
    signedDate: '22/11/1945',
    title: 'Tổ chức Hội đồng nhân dân và Ủy ban hành chính các cấp',
    category: 'CHINH_QUYEN_PHAP_QUYEN',
    categoryLabel: 'Chính quyền & Pháp quyền',
    coreContent: 'Quy định rõ cơ cấu chính quyền địa phương ở cấp xã, huyện, tỉnh, kỳ gồm cơ quan đại diện do dân bầu (HĐND) và cơ quan chấp hành (UBHC).',
    historicalSignificance: 'Văn bản pháp lý đầu tiên định hình mô hình chính quyền địa phương của dân, do dân, vì dân tại Việt Nam.',
    modernApplication: 'Nâng cao chất lượng tiếp xúc cử tri, lắng nghe và giải quyết kiến nghị của nhân dân ở cơ sở.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4 · luutru.gov.vn',
  },
  {
    id: 'sl-64',
    decreeNumber: 'Sắc lệnh số 64-SL',
    signedDate: '23/11/1945',
    title: 'Thành lập Ban Thanh tra đặc biệt giám sát mọi cơ quan hành chính',
    category: 'CHINH_QUYEN_PHAP_QUYEN',
    categoryLabel: 'Chính quyền & Pháp quyền',
    coreContent: 'Trao cho Ban Thanh tra đặc biệt quyền nhận đơn khiếu nại của nhân dân, điều tra, đình chỉ và truy tố cán bộ vi phạm pháp luật, sách nhiễu dân.',
    historicalSignificance: 'Khai sinh ngành Thanh tra Việt Nam (23/11), khẳng định nguyên tắc kiểm soát quyền lực chặt chẽ.',
    modernApplication: 'Công khai kênh tiếp nhận góp ý, phản ánh của công dân và đánh giá mức độ hài lòng tại Bộ phận Một cửa.',
    citation: 'Thanh tra Chính phủ · luutru.gov.vn',
  },
  {
    id: 'sl-65',
    decreeNumber: 'Sắc lệnh số 65-SL',
    signedDate: '23/11/1945',
    title: 'Ấn định nhiệm vụ của Đông Phương Bác cổ Học viện về bảo tồn cổ tích toàn quốc',
    category: 'GIAO_DUC_VAN_HOA',
    categoryLabel: 'Giáo dục & Văn hóa',
    coreContent: 'Nghiêm cấm phá hủy đình, chùa, đền, miếu, bi ký, đồ vật cổ có giá trị lịch sử – văn hóa trên toàn lãnh thổ Việt Nam.',
    historicalSignificance: 'Sắc lệnh đầu tiên về bảo tồn di sản văn hóa dân tộc — ngày 23/11 hằng năm trở thành Ngày Di sản Văn hóa Việt Nam.',
    modernApplication: 'Bảo tồn, số hóa 3D và phát huy giá trị Chùa Hội Khánh, Đình Phú Cường, Nhà Truyền thống Thủ Dầu Một.',
    citation: 'Cục Di sản văn hóa (dsvh.gov.vn) · luutru.gov.vn',
  },
  {
    id: 'sl-77',
    decreeNumber: 'Sắc lệnh số 77-SL',
    signedDate: '21/12/1945',
    title: 'Tổ chức chính quyền nhân dân tại các thành phố, thị xã',
    category: 'CHINH_QUYEN_PHAP_QUYEN',
    categoryLabel: 'Chính quyền & Pháp quyền',
    coreContent: 'Quy định tổ chức quản lý đô thị khoa học, dân chủ, bảo đảm trật tự, vệ sinh, an sinh cho cư dân thành thị.',
    historicalSignificance: 'Đặt nền móng pháp lý cho quản trị đô thị văn minh của nước Việt Nam mới.',
    modernApplication: 'Xây dựng Phường Thủ Dầu Một trở thành đô thị văn minh, xanh – sạch – đẹp, nghĩa tình.',
    citation: 'Công báo VNDCCH · Trung tâm Lưu trữ Quốc gia III',
  },
  {
    id: 'sl-223',
    decreeNumber: 'Sắc lệnh số 223-SL',
    signedDate: '27/11/1946',
    title: 'Trừng trị nghiêm khắc tội đưa và nhận hối lộ, phù lạm, biển thủ công quỹ',
    category: 'CHINH_QUYEN_PHAP_QUYEN',
    categoryLabel: 'Chính quyền & Pháp quyền',
    coreContent: 'Quy định hình phạt rất nghiêm khắc (phạt tù đến 20 năm, tịch thu tài sản) đối với hành vi hối lộ, tham ô tài sản của Nhà nước và Nhân dân.',
    historicalSignificance: 'Khẳng định lập trường kiên quyết chống tham nhũng, không có vùng cấm, không có ngoại lệ ngay từ năm đầu lập nước.',
    modernApplication: 'Thực hành Điều 3 Quy định 144-QĐ/TW: Cần, kiệm, liêm, chính, chí công vô tư trong mọi cán bộ, đảng viên.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4 · Báo Điện tử Chính phủ',
  },
  {
    id: 'hp-1946',
    decreeNumber: 'Hiến pháp năm 1946',
    signedDate: '09/11/1946',
    title: 'Hiến pháp đầu tiên của nước Việt Nam Dân chủ Cộng hòa',
    category: 'DAN_CHU_QUOC_HOI',
    categoryLabel: 'Dân chủ & Quốc hội',
    coreContent: 'Gồm 7 Chương, 70 Điều ngắn gọn, súc tích, khẳng định “Tất cả quyền bính trong nước là của toàn thể nhân dân Việt Nam, không phân biệt nòi giống, gái trai, giàu nghèo, giai cấp, tôn giáo”.',
    historicalSignificance: 'Bản Hiến pháp dân chủ đầu tiên ở Đông Nam Á, mang đậm dấu ấn tư tưởng nhân quyền và pháp quyền Hồ Chí Minh.',
    modernApplication: 'Củng cố khối đại đoàn kết toàn dân tộc, bình đẳng giới và tự do tín ngưỡng trên địa bàn phường.',
    citation: 'Cổng Thông tin Điện tử Quốc hội · tulieuvankien.dangcongsan.vn',
  },
];

/** Chuyên đề Báo chí Cách mạng Hồ Chí Minh */
export const HCM_REVOLUTIONARY_PRESS_6: RevolutionaryPressEntry[] = [
  {
    id: 'press-le-paria',
    paperName: 'Báo Le Paria (Người cùng khổ)',
    foundedYear: '01/04/1922',
    location: 'Paris (Pháp)',
    roleOfHcm: 'Đồng sáng lập, Chủ bút kiêm phóng viên, họa sĩ vẽ tranh biếm họa và phát hành',
    penNamesUsed: 'Nguyễn Ái Quốc, N.A.Q.',
    keyHighlights: 'Cơ quan ngôn luận của Hội Liên hiệp thuộc địa, xuất bản 38 số bằng tiếng Pháp, tố cáo đanh thép tội ác thực dân và thức tỉnh các dân tộc bị áp bức.',
    famousLesson: 'Báo chí phải đứng về phía người cùng khổ, bảo vệ công lý và nhân phẩm con người.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 1 · Bảo tàng Báo chí Việt Nam',
  },
  {
    id: 'press-thanh-nien',
    paperName: 'Báo Thanh Niên',
    foundedYear: '21/06/1925',
    location: 'Quảng Châu (Trung Quốc)',
    roleOfHcm: 'Người sáng lập và trực tiếp viết bài chủ chốt (ra hơn 88 số đầu tiên)',
    penNamesUsed: 'Nguyễn Ái Quốc, Lý Thụy, Vương',
    keyHighlights: 'Cơ quan ngôn luận của Hội Việt Nam Cách mạng Thanh niên — khai sinh nền Báo chí Cách mạng Việt Nam (21/6 hằng năm là Ngày Báo chí Cách mạng Việt Nam).',
    famousLesson: 'Truyền bá lý luận cách mạng bằng lời văn ngắn gọn, trong sáng, dễ hiểu cho quần chúng.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 2 · Báo Nhân Dân',
  },
  {
    id: 'press-viet-nam-doc-lap',
    paperName: 'Báo Việt Nam Độc Lập (Việt Lập)',
    foundedYear: '01/08/1941',
    location: 'Pác Bó (Cao Bằng)',
    roleOfHcm: 'Người sáng lập, phụ trách biên tập, tự khắc đá in litô và vẽ minh họa',
    penNamesUsed: 'Già Thu, Hồ Chí Minh',
    keyHighlights: 'Tờ báo bỏ túi in trên đá tại chiến khu Cao Bằng, cổ động phong trào Việt Minh, hướng dẫn đồng bào đoàn kết chuẩn bị Tổng khởi nghĩa.',
    famousLesson: 'Mỗi bài viết phải trả lời rõ 4 câu hỏi: Viết cho ai? Viết để làm gì? Viết cái gì? Viết như thế nào?',
    citation: 'Khu Di tích Pác Bó · Bảo tàng Báo chí Việt Nam',
  },
  {
    id: 'press-cuu-quoc',
    paperName: 'Báo Cứu Quốc',
    foundedYear: '25/01/1942',
    location: 'Chiến khu Việt Bắc · Hà Nội',
    roleOfHcm: 'Cộng tác viên đặc biệt, thường xuyên viết bài xã luận, thơ chúc Tết và lời kêu gọi',
    penNamesUsed: 'Hồ Chí Minh, Chiến Sĩ, Đ.X.',
    keyHighlights: 'Cơ quan ngôn luận của Tổng bộ Việt Minh, cầu nối trực tiếp truyền đạt các chủ trương lớn của Chủ tịch Hồ Chí Minh đến toàn dân.',
    famousLesson: 'Ngòi bút cũng là vũ khí sắc bén trong sự nghiệp xây dựng và bảo vệ Tổ quốc.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4–6',
  },
  {
    id: 'press-su-that',
    paperName: 'Báo Sự Thật',
    foundedYear: '05/12/1945',
    location: 'Hà Nội · Chiến khu Việt Bắc',
    roleOfHcm: 'Viết nhiều bài lý luận nền tảng định hướng công tác xây dựng Đảng và Dân vận',
    penNamesUsed: 'X.Y.Z., Tân Sinh',
    keyHighlights: 'Nơi đăng lần đầu tác phẩm kinh điển “Dân vận” (số 120, ngày 15/10/1949) với phương châm “Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm”.',
    famousLesson: 'Nói sự thật, viết thiết thực, “nói có sách, mách có chứng”, chống bệnh sáo rỗng hình thức.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 232–234',
  },
  {
    id: 'press-nhan-dan',
    paperName: 'Báo Nhân Dân',
    foundedYear: '11/03/1951',
    location: 'Chiến khu Việt Bắc · Hà Nội',
    roleOfHcm: 'Viết hơn 1.200 bài báo với hàng chục bút danh biểu dương “Người tốt – Việc tốt” và phê bình thói xấu',
    penNamesUsed: 'C.B., T.L., Trần Lực, Đ.X., Chiến Sĩ',
    keyHighlights: 'Cơ quan Trung ương của Đảng; Bác Hồ đặc biệt chú trọng cắt lưu hàng nghìn bài báo viết về gương người tốt việc tốt để thưởng huy hiệu của Người.',
    famousLesson: 'Lấy cái đẹp dẹp cái xấu — nhân rộng gương người tốt việc tốt từ cộng đồng cơ sở.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 7–15 · hochiminh.vn',
  },
];
