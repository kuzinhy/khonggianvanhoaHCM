/**
 * Cơ sở dữ liệu: Bác Hồ Với Ngày Này Năm Xưa
 * Biên soạn dựa trên:
 * - Hồ Chí Minh Biên niên tiểu sử (NXB Chính trị quốc gia Sự thật)
 * - Hồ Chí Minh Toàn tập (15 tập, NXB CTQG Sự thật, 2011)
 * - Tư liệu từ Bảo tàng Hồ Chí Minh (baotanghochiminh.vn)
 */

export interface OnThisDayEvent {
  id: string;
  day: number;
  month: number;
  year: number;
  title: string;
  summary: string;
  category: 'SỰ KIỆN LỊCH SỬ' | 'LỜI BÁC DẠY' | 'SẮC LỆNH - VĂN KIỆN' | 'HOẠT ĐỘNG NGOẠI GIAO' | 'DÂN VẬN & CƠ SỞ';
  location?: string;
  quote?: string;
  citation: string;
  historicalContext?: string;
  chiBoApplication?: string;
}

export const ON_THIS_DAY_DATABASE: OnThisDayEvent[] = [
  // Tháng 11
  {
    id: 'otd-11-24-1',
    day: 24,
    month: 11,
    year: 1946,
    title: 'Dự và phát biểu tại Hội nghị Văn hóa toàn quốc lần thứ nhất',
    location: 'Nhà hát Lớn Hà Nội',
    category: 'LỜI BÁC DẠY',
    summary: 'Chủ tịch Hồ Chí Minh khẳng định luận điểm bất hủ: "Văn hóa soi đường cho quốc dân đi". Người chỉ rõ văn hóa phải phục vụ nhân dân, phục vụ cách mạng và kháng chiến.',
    quote: 'Văn hóa nghệ thuật cũng là một mặt trận. Anh chị em là chiến sĩ trên mặt trận ấy. Văn hóa phải soi đường cho quốc dân đi.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 515–516',
    historicalContext: 'Trong bối cảnh thực dân Pháp chuẩn bị tái chiếm Thủ đô, Hội nghị Văn hóa toàn quốc đặt nền móng cho nền văn hóa dân tộc - khoa học - đại chúng.',
    chiBoApplication: 'Chi bộ vận dụng trong việc xây dựng nếp sống văn hóa, phát triển văn hóa học tập suốt đời tại khu phố.'
  },
  {
    id: 'otd-11-24-2',
    day: 24,
    month: 11,
    year: 1953,
    title: 'Gửi thư khen ngợi cán bộ và chiến sĩ Mặt trận Tây Bắc',
    location: 'Chiến khu Việt Bắc',
    category: 'SẮC LỆNH - VĂN KIỆN',
    summary: 'Bác nhắc nhở bộ đội ta phải phát huy tinh thần chịu đựng gian khổ, tuyệt đối giữ nghiêm kỷ luật dân vận, giúp đỡ đồng bào các dân tộc.',
    quote: 'Bộ đội ta là bộ đội của nhân dân, đi đến đâu dân cũng yêu quý, như thế mới đánh thắng giặc.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 8, tr. 340',
    historicalContext: 'Thời điểm chuẩn bị mở màn chiến dịch Đông Xuân 1953 - 1954 tiến tới Điện Biên Phủ.',
    chiBoApplication: 'Bài học về kỷ cương, tinh thần gắn bó máu thịt với nhân dân của cán bộ đảng viên.'
  },
  {
    id: 'otd-11-24-3',
    day: 24,
    month: 11,
    year: 1965,
    title: 'Viết bài "Nông dân ta ngày nay" đăng trên báo Nhân Dân',
    location: 'Hà Nội',
    category: 'DÂN VẬN & CƠ SỞ',
    summary: 'Biểu dương bà con nông dân miền Bắc hăng hái thi đua sản xuất, vừa cày cấy vừa sẵn sàng chiến đấu, đóng góp lương thực cho tiền tuyến miền Nam.',
    quote: 'Mỗi người làm việc bằng hai để đền đáp lại đồng bào miền Nam ruột thịt.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 14, tr. 670',
    historicalContext: 'Giai đoạn đế quốc Mỹ leo thang ném bom phá hoại miền Bắc, phong trào "Thóc không thiếu một cân, quân không thiếu một người".',
    chiBoApplication: 'Vận động đảng viên và quần chúng thi đua lao động, tiết kiệm, hoàn thành tốt nhiệm vụ phát triển kinh tế cơ sở.'
  },
  {
    id: 'otd-11-23-1',
    day: 23,
    month: 11,
    year: 1940,
    title: 'Theo dõi và đánh giá cao tinh thần khởi nghĩa Nam Kỳ',
    location: 'Quảng Tây (Trung Quốc)',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Đồng chí Nguyễn Ái Quốc biểu dương tinh thần quật khởi của quân và dân Nam Bộ, khẳng định đó là tiếng súng báo hiệu cho cuộc khởi nghĩa toàn quốc.',
    quote: 'Đó là những tiếng súng báo hiệu cho cuộc khởi nghĩa toàn quốc, là bước đấu tranh oanh liệt của nhân dân ta.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 3, tr. 235',
    historicalContext: 'Ngày Khởi nghĩa Nam Kỳ bùng nổ, xuất hiện lá cờ đỏ sao vàng đầu tiên.',
    chiBoApplication: 'Giáo dục truyền thống yêu nước, kiên trung bất khuất cho thế hệ trẻ và đảng viên mới.'
  },
  {
    id: 'otd-11-23-2',
    day: 23,
    month: 11,
    year: 1946,
    title: 'Ký Sắc lệnh thành lập Hội Chữ thập đỏ Việt Nam',
    location: 'Hà Nội',
    category: 'SẮC LỆNH - VĂN KIỆN',
    summary: 'Chủ tịch Hồ Chí Minh nhận lời làm Chủ tịch danh dự đầu tiên của Hội Hồng thập tự Việt Nam (nay là Hội Chữ thập đỏ Việt Nam), đặt nền móng cho công tác nhân đạo nhân văn.',
    quote: 'Phải xuất phát từ tình thương yêu đồng bào vô hạn mà chăm lo cho người nghèo khó, người gặp rủi ro.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 498',
    historicalContext: 'Đại hội Hồng thập tự Việt Nam họp tại đình làng Thanh Ấm (Ứng Hòa, Hà Tây nay là Hà Nội).',
    chiBoApplication: 'Thực hiện phong trào đền ơn đáp nghĩa, chăm lo an sinh xã hội tại 21 khu phố.'
  },
  {
    id: 'otd-11-25-1',
    day: 25,
    month: 11,
    year: 1945,
    title: 'Ký Chỉ thị "Kháng chiến kiến quốc" của Ban Thường vụ Trung ương Đảng',
    location: 'Hà Nội',
    category: 'SẮC LỆNH - VĂN KIỆN',
    summary: 'Chỉ thị lịch sử xác định rõ kẻ thù chính của dân tộc lúc này là thực dân Pháp xâm lược; đề ra 4 nhiệm vụ cấp bách: củng cố chính quyền, chống thực dân Pháp, bài trừ nội phản, cải thiện đời sống nhân dân.',
    quote: 'Dân tộc trên hết, Tổ quốc trên hết.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 115–120',
    historicalContext: 'Chính quyền non trẻ đối mặt thù trong giặc ngoài (Pháp ở miền Nam, Tưởng ở miền Bắc, nạn đói, nạn dốt).',
    chiBoApplication: 'Bài học về xác định trọng tâm, trọng điểm, bảo vệ kỷ cương tổ chức Đảng cơ sở.'
  },
  // Các mốc lịch sử tiêu biểu khác trong năm
  {
    id: 'otd-01-06',
    day: 6,
    month: 1,
    year: 1946,
    title: 'Chủ tịch Hồ Chí Minh đi bỏ phiếu Tổng tuyển cử đầu tiên',
    location: 'Hà Nội',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Bác Hồ cùng nhân dân cả nước tham gia cuộc bầu cử Quốc hội khóa I, khẳng định quyền làm chủ thiêng liêng của nhân dân Việt Nam.',
    quote: 'Tổng tuyển cử là một dịp cho toàn thể quốc dân tự do lựa chọn những người có tài, có đức, để gánh vác việc nước.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 153',
    chiBoApplication: 'Thực hiện quyền dân chủ cơ sở, phát huy vai trò giám sát của Mặt trận và nhân dân.'
  },
  {
    id: 'otd-02-03',
    day: 3,
    month: 2,
    year: 1930,
    title: 'Hội nghị thành lập Đảng Cộng sản Việt Nam thành công',
    location: 'Cửu Long (Hương Cảng)',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Nguyễn Ái Quốc chủ trì hội nghị hợp nhất 3 tổ chức cộng sản thành một Đảng duy nhất lấy tên là Đảng Cộng sản Việt Nam, thông qua Cương lĩnh chính trị đầu tiên.',
    quote: 'Đảng ta là đạo đức, là văn minh, là thống nhất, độc lập, là hòa bình, ấm no.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 3, tr. 1–5 & Tập 12, tr. 403',
    chiBoApplication: 'Sinh hoạt chi bộ chuyên đề ngày thành lập Đảng, bồi dưỡng lý tưởng cách mạng cho đảng viên.'
  },
  {
    id: 'otd-03-08',
    day: 8,
    month: 3,
    year: 1952,
    title: 'Thư gửi phụ nữ nhân dịp Quốc tế Phụ nữ và khởi nghĩa Hai Bà Trưng',
    location: 'Chiến khu Việt Bắc',
    category: 'DÂN VẬN & CƠ SỞ',
    summary: 'Bác ca ngợi truyền thống vẻ vang của phụ nữ Việt Nam và giao nhiệm vụ thi đua sản xuất, nuôi dạy con tốt, tham gia quản lý nhà nước.',
    quote: 'Non sông gấm vóc Việt Nam do phụ nữ ta, trẻ cũng như già, ra sức dệt thêu mà thêm tốt đẹp rực rỡ.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 7, tr. 340',
    chiBoApplication: 'Phát huy vai trò của phụ nữ trong công tác chi bộ, chính quyền và phong trào dân vận khéo.'
  },
  {
    id: 'otd-05-19',
    day: 19,
    month: 5,
    year: 1941,
    title: 'Thành lập Mặt trận Việt Nam Độc lập Đồng minh (Việt Minh)',
    location: 'Pác Bó (Cao Bằng)',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Bác chủ trì Hội nghị Trung ương 8, quyết định thành lập Mặt trận Việt Minh để đoàn kết toàn dân tộc đứng lên đánh Pháp, đuổi Nhật.',
    quote: 'Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 3, tr. 250',
    chiBoApplication: 'Tăng cường khối đại đoàn kết toàn dân tộc tại khu dân cư, phát huy vai trò Mặt trận.'
  },
  {
    id: 'otd-09-02',
    day: 2,
    month: 9,
    year: 1945,
    title: 'Đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình',
    location: 'Ba Đình (Hà Nội)',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Chủ tịch Hồ Chí Minh long trọng tuyên bố trước quốc dân đồng bào và toàn thế giới sự ra đời của nước Việt Nam Dân chủ Cộng hòa.',
    quote: 'Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do, độc lập.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 1–4',
    chiBoApplication: 'Giáo dục lòng tự hào dân tộc, kiên định con đường độc lập dân tộc gắn liền CNXH.'
  },
  {
    id: 'otd-10-15',
    day: 15,
    month: 10,
    year: 1949,
    title: 'Công bố bài báo kinh điển "Dân vận" trên báo Sự thật',
    location: 'Chiến khu Việt Bắc',
    category: 'LỜI BÁC DẠY',
    summary: 'Bài viết đúc kết tư tưởng Hồ Chí Minh về công tác dân vận, xác định dân vận là việc sống còn của cách mạng.',
    quote: 'Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công. Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 232–234',
    chiBoApplication: 'Tiêu chuẩn thực hành công tác dân vận khéo cho từng đảng viên và cán bộ khu phố.'
  },
  {
    id: 'otd-12-19',
    day: 19,
    month: 12,
    year: 1946,
    title: 'Ra Lời kêu gọi Toàn quốc kháng chiến',
    location: 'Vạn Phúc (Hà Đông)',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Hiệu triệu toàn thể dân tộc Việt Nam đứng lên kháng chiến chống thực dân Pháp xâm lược.',
    quote: 'Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 534',
    chiBoApplication: 'Nêu cao tinh thần cảnh giác cách mạng, bảo vệ an ninh trật tự và kỷ cương Đảng.'
  },
  // Bổ sung phủ đều 12 tháng trong năm (gắn Bác Hồ & Phường Thủ Dầu Một, TP. Hồ Chí Minh)
  {
    id: 'otd-01-28',
    day: 28,
    month: 1,
    year: 1941,
    title: 'Lãnh tụ Nguyễn Ái Quốc trở về Tổ quốc sau 30 năm bôn ba tìm đường cứu nước',
    location: 'Cột mốc 108 — Pác Bó (Cao Bằng)',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Người vượt qua biên giới về đến Pác Bó, trực tiếp lãnh đạo cách mạng Việt Nam đi tới thắng lợi Cách mạng Tháng Tám 1945.',
    quote: 'Sáng ra bờ suối, tối vào hang / Cháo bẹ rau măng vẫn sẵn sàng / Bàn đá chông chênh dịch sử Đảng / Cuộc đời cách mạng thật là sang.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 3, tr. 228',
    chiBoApplication: 'Giáo dục ý chí tự lực, tự cường, vượt khó vươn lên trong công tác và đời sống tại khu phố.'
  },
  {
    id: 'otd-02-27',
    day: 27,
    month: 2,
    year: 1955,
    title: 'Thư gửi Hội nghị cán bộ y tế — "Lương y phải như từ mẫu"',
    location: 'Hà Nội',
    category: 'LỜI BÁC DẠY',
    summary: 'Bác căn dặn đội ngũ thầy thuốc phải thật thà đoàn kết, thương yêu người bệnh như anh em ruột thịt của mình.',
    quote: 'Người bệnh phó thác tính mệnh của họ nơi các cô, các chú. Chính phủ phó thác cho các cô, các chú việc chữa bệnh tật và giữ sức khỏe cho đồng bào.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 9, tr. 343',
    chiBoApplication: 'Đẩy mạnh chăm sóc sức khỏe ban đầu cho người cao tuổi và gia đình chính sách tại Trạm Y tế Phường Thủ Dầu Một.'
  },
  {
    id: 'otd-03-26',
    day: 26,
    month: 3,
    year: 1931,
    title: 'Ngày thành lập Đoàn TNCS Hồ Chí Minh — Lời căn dặn thanh niên',
    location: 'Toàn quốc',
    category: 'DÂN VẬN & CƠ SỞ',
    summary: 'Đoàn thanh niên cộng sản được thành lập; sinh thời Bác luôn dành niềm tin tuyệt đối vào sức trẻ xung kích.',
    quote: 'Đâu cần thanh niên có, việc gì khó có thanh niên.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 14, tr. 320',
    chiBoApplication: 'Phát huy vai trò Đoàn Thanh niên Phường Thủ Dầu Một trong chuyển đổi số cộng đồng và tình nguyện vì đô thị văn minh.'
  },
  {
    id: 'otd-04-30',
    day: 30,
    month: 4,
    year: 1975,
    title: 'Giải phóng hoàn toàn miền Nam — Giải phóng Đất Thủ & Sài Gòn',
    location: 'Nhà việc Phú Cường (Phường Thủ Dầu Một) & Dinh Độc Lập, TP. Hồ Chí Minh',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Sáng 30/4/1975, lá cờ cách mạng tung bay trên nóc Nhà việc Phú Cường (nay là Nhà Truyền Thống Phường Thủ Dầu Một), hòa chung đại thắng mùa Xuân thống nhất đất nước.',
    quote: 'Nước Việt Nam là một, dân tộc Việt Nam là một. Sông có thể cạn, núi có thể mòn, song chân lý ấy không bao giờ thay đổi.',
    citation: 'Lịch sử Đảng bộ Thủ Dầu Một & Hồ Chí Minh Toàn tập',
    chiBoApplication: 'Tổ chức lễ dâng hương tri ân tại Nhà Truyền Thống Phường Thủ Dầu Một, TP. Hồ Chí Minh và giáo dục truyền thống cho thế hệ trẻ.'
  },
  {
    id: 'otd-05-07',
    day: 7,
    month: 5,
    year: 1954,
    title: 'Chiến thắng lịch sử Điện Biên Phủ "Lừng lẫy năm châu, chấn động địa cầu"',
    location: 'Điện Biên Phủ',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Dưới sự lãnh đạo của Trung ương Đảng và Chủ tịch Hồ Chí Minh, quân dân ta làm nên chiến thắng Điện Biên Phủ vĩ đại.',
    quote: 'Chín năm làm một Điện Biên / Nên vành hoa đỏ, nên thiên sử vàng.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 9, tr. 12',
    chiBoApplication: 'Phát huy tinh thần quyết chiến quyết thắng trong thực hiện thắng lợi các chỉ tiêu kinh tế - xã hội của phường.'
  },
  {
    id: 'otd-06-05',
    day: 5,
    month: 6,
    year: 1911,
    title: 'Người thanh niên yêu nước Nguyễn Tất Thành rời Bến Nhà Rồng ra đi tìm đường cứu nước',
    location: 'Bến cảng Nhà Rồng — TP. Hồ Chí Minh',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Từ Bến Nhà Rồng, với hai bàn tay trắng và khát vọng cháy bỏng giải phóng dân tộc, Người bước lên tàu Amiral Latouche-Tréville mở đầu hành trình 30 năm tìm đường cứu nước.',
    quote: 'Tự do cho đồng bào tôi, độc lập cho Tổ quốc tôi, đấy là tất cả những điều tôi muốn, đấy là tất cả những điều tôi hiểu.',
    citation: 'Hồ Chí Minh Biên niên tiểu sử, Tập 1',
    chiBoApplication: 'Tổ chức hành trình về nguồn kết nối Nhà Truyền Thống Phường Thủ Dầu Một với Bảo tàng Hồ Chí Minh — Bến Nhà Rồng.'
  },
  {
    id: 'otd-06-21',
    day: 21,
    month: 6,
    year: 1925,
    title: 'Xuất bản số đầu tiên Báo Thanh Niên — Ngày Báo chí Cách mạng Việt Nam',
    location: 'Quảng Châu (Trung Quốc)',
    category: 'SẮC LỆNH - VĂN KIỆN',
    summary: 'Lãnh tụ Nguyễn Ái Quốc sáng lập Báo Thanh Niên, khai sinh nền báo chí cách mạng Việt Nam.',
    quote: 'Cán bộ báo chí cũng là chiến sĩ cách mạng. Cây bút, trang giấy là vũ khí sắc bén của họ.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 13, tr. 466',
    chiBoApplication: 'Nâng cao chất lượng truyền thông số, lan tỏa gương người tốt việc tốt trên Fanpage "Đất Thủ Quê Hương Tôi".'
  },
  {
    id: 'otd-07-01',
    day: 1,
    month: 7,
    year: 2025,
    title: 'Dấu mốc thành lập Phường Thủ Dầu Một thuộc Thành phố Hồ Chí Minh',
    location: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    category: 'DÂN VẬN & CƠ SỞ',
    summary: 'Thực hiện Nghị quyết sắp xếp đơn vị hành chính, Phường Thủ Dầu Một mới chính thức đi vào hoạt động trực thuộc Thành phố Hồ Chí Minh, mở ra giai đoạn phát triển đô thị văn minh, nghĩa tình và chuyển đổi số toàn diện.',
    quote: 'Đoàn kết là sức mạnh vô địch của chúng ta để vượt qua mọi khó khăn, giành lấy thắng lợi.',
    citation: 'Biên niên sử Đảng bộ Phường Thủ Dầu Một, TP. Hồ Chí Minh (2025)',
    chiBoApplication: 'Xây dựng Không gian Văn hóa Hồ Chí Minh số gắn với cải cách hành chính, phục vụ nhân dân tận tâm.'
  },
  {
    id: 'otd-07-27',
    day: 27,
    month: 7,
    year: 1947,
    title: 'Ngày Thương binh - Liệt sĩ — Lời tri ân sâu sắc của Bác Hồ',
    location: 'Đại Từ (Thái Nguyên)',
    category: 'DÂN VẬN & CƠ SỞ',
    summary: 'Chủ tịch Hồ Chí Minh chọn ngày 27/7 hằng năm là Ngày Thương binh toàn quốc để toàn dân tỏ lòng hiếu nghĩa, bác ái với thương binh, gia đình liệt sĩ.',
    quote: 'Thương binh, bệnh binh, gia đình quân nhân và gia đình liệt sĩ là những người có công với Tổ quốc, với nhân dân.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 5, tr. 201',
    chiBoApplication: 'Tổ chức thăm hỏi Mẹ Việt Nam Anh hùng, gia đình chính sách trên địa bàn Phường Thủ Dầu Một.'
  },
  {
    id: 'otd-08-19',
    day: 19,
    month: 8,
    year: 1945,
    title: 'Cách mạng Tháng Tám thành công tại Thủ đô Hà Nội & lan tỏa cả nước',
    location: 'Hà Nội — Toàn quốc',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Dưới ngọn cờ của Đảng và Chủ tịch Hồ Chí Minh, nhân dân cả nước đồng loạt tổng khởi nghĩa giành chính quyền về tay nhân dân.',
    quote: 'Dù phải đốt cháy cả dãy Trường Sơn cũng phải kiên quyết giành cho được độc lập!',
    citation: 'Hồ Chí Minh Biên niên tiểu sử, Tập 2',
    chiBoApplication: 'Phát huy tinh thần chủ động, chớp thời cơ trong chuyển đổi số và phát triển cộng đồng.'
  },
  {
    id: 'otd-08-25',
    day: 25,
    month: 8,
    year: 1945,
    title: 'Nhân dân Đất Thủ vùng lên giành chính quyền thắng lợi tại Nhà việc Phú Cường',
    location: 'Nhà Truyền Thống Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Hàng vạn đồng bào và lực lượng cách mạng đã tiến vào chiếm lĩnh Nhà việc Phú Cường, giành chính quyền về tay nhân dân trong Cách mạng Tháng Tám 1945.',
    quote: 'Đem sức ta mà tự giải phóng cho ta.',
    citation: 'Lịch sử Đảng bộ Thủ Dầu Một (Tập I)',
    chiBoApplication: 'Tự hào truyền thống quê hương Đất Thủ anh hùng, giáo dục lịch sử địa phương cho học sinh và đoàn viên.'
  },
  {
    id: 'otd-09-05',
    day: 5,
    month: 9,
    year: 1945,
    title: 'Thư gửi học sinh nhân ngày khai trường đầu tiên nước Việt Nam độc lập',
    location: 'Hà Nội',
    category: 'LỜI BÁC DẠY',
    summary: 'Bác gửi gắm niềm tin vào thế hệ măng non trong công cuộc xây dựng non sông Việt Nam sánh vai các cường quốc năm châu.',
    quote: 'Non sông Việt Nam có trở nên tươi đẹp hay không... chính là nhờ một phần lớn ở công học tập của các em.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 35',
    chiBoApplication: 'Triển khai hiệu quả mô hình Không gian Văn hóa Hồ Chí Minh trong các trường học tại Phường Thủ Dầu Một.'
  },
  {
    id: 'otd-10-10',
    day: 10,
    month: 10,
    year: 1954,
    title: 'Ngày Giải phóng Thủ đô — Bác Hồ ra lời kêu gọi đồng bào Thủ đô',
    location: 'Hà Nội',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Đoàn quân chiến thắng tiến về tiếp quản Thủ đô Hà Nội; Bác căn dặn toàn thể đồng bào đoàn kết giữ gìn trật tự, khôi phục và xây dựng Thủ đô yên vui, tươi đẹp.',
    quote: 'Chính phủ và nhân dân đồng tâm nhất trí thì khó khăn mấy cũng vượt qua.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 9, tr. 80',
    chiBoApplication: 'Vận động nhân dân xây dựng tuyến hẻm văn minh, xanh - sạch - đẹp, an toàn.'
  },
  {
    id: 'otd-11-20',
    day: 20,
    month: 11,
    year: 1958,
    title: 'Bác Hồ căn dặn ngành Giáo dục về sự nghiệp "Trồng người"',
    location: 'Hà Nội',
    category: 'LỜI BÁC DẠY',
    summary: 'Bác nhấn mạnh vai trò cao quý của người thầy và sự nghiệp giáo dục thế hệ tương lai của đất nước.',
    quote: 'Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 11, tr. 528',
    chiBoApplication: 'Tôn vinh đội ngũ nhà giáo, đẩy mạnh phong trào khuyến học, khuyến tài và học tập suốt đời tại phường.'
  },
  {
    id: 'otd-12-02',
    day: 2,
    month: 12,
    year: 1959,
    title: 'Bác Hồ phát động phong trào "Tết trồng cây" đầu tiên trên báo Nhân Dân',
    location: 'Hà Nội',
    category: 'DÂN VẬN & CƠ SỞ',
    summary: 'Với bút danh Trần Lực, Bác viết bài kêu gọi toàn dân trồng cây gây rừng, làm đẹp cảnh quan đất nước và mang lại lợi ích lâu dài cho thế hệ mai sau.',
    quote: 'Mùa xuân là Tết trồng cây, làm cho đất nước càng ngày càng xuân.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 12, tr. 363',
    chiBoApplication: 'Thực hiện phong trào trồng cây xanh, mảng xanh đô thị ven sông Sài Gòn tại Phường Thủ Dầu Một, TP. Hồ Chí Minh.'
  },
  {
    id: 'otd-12-22',
    day: 22,
    month: 12,
    year: 1944,
    title: 'Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân — Ngày thành lập QĐND Việt Nam',
    location: 'Rừng Trần Hưng Đạo (Cao Bằng)',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Theo chỉ thị của lãnh tụ Hồ Chí Minh, Đội Việt Nam Tuyên truyền Giải phóng quân ra đời, tiền thân của Quân đội Nhân dân Việt Nam anh hùng.',
    quote: 'Quân đội ta trung với Đảng, hiếu với dân, sẵn sàng chiến đấu hy sinh vì độc lập, tự do của Tổ quốc, vì chủ nghĩa xã hội.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 14, tr. 435',
    chiBoApplication: 'Tăng cường công tác quốc phòng địa phương, nghĩa vụ quân sự và hậu phương quân đội tại Phường Thủ Dầu Một.'
  },
  {
    id: 'otd-03-27',
    day: 27,
    month: 3,
    year: 1948,
    title: 'Ban Chấp hành Trung ương Đảng ra Chỉ thị phát động phong trào Thi đua Ái quốc',
    location: 'Chiến khu Việt Bắc',
    category: 'SẮC LỆNH - VĂN KIỆN',
    summary: 'Theo sáng kiến của Chủ tịch Hồ Chí Minh, Trung ương Đảng ban hành Chỉ thị phát động phong trào thi đua yêu nước rộng khắp trên cả nước nhằm diệt giặc đói, giặc dốt và giặc ngoại xâm.',
    quote: 'Dựa vào lực lượng của dân, tinh thần của dân, để gây hạnh phúc cho dân.',
    citation: 'Văn kiện Đảng Toàn tập & Báo Quân đội Nhân dân',
    chiBoApplication: 'Đổi mới nội dung phong trào thi đua yêu nước gắn với nhiệm vụ phát triển đô thị tại Phường Thủ Dầu Một, TP. Hồ Chí Minh.'
  },
  {
    id: 'otd-05-10',
    day: 10,
    month: 5,
    year: 1965,
    title: 'Chủ tịch Hồ Chí Minh đặt bút viết những dòng đầu tiên của bản Di chúc "Mấy lời để lại"',
    location: 'Nhà sàn Bác Hồ, Phủ Chủ tịch, Hà Nội',
    category: 'SẮC LỆNH - VĂN KIỆN',
    summary: 'Đúng 9 giờ sáng ngày 10/5/1965, Bác Hồ tự tay đánh máy những dòng đầu tiên bản Di chúc lịch sử, căn dặn toàn Đảng về đoàn kết, chỉnh đốn Đảng, chăm lo đời sống nhân dân và bồi dưỡng thế hệ trẻ.',
    quote: 'Đoàn kết là một truyền thống cực kỳ quý báu của Đảng và của dân ta. Các đồng chí từ Trung ương đến các chi bộ cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình.',
    citation: 'Bảo tàng Lịch sử Quốc gia & Hồ Chí Minh Toàn tập, Tập 15',
    chiBoApplication: 'Tổ chức đợt sinh hoạt chính trị học tập, tự soi tự sửa theo Di chúc của Bác trong toàn Đảng bộ Phường Thủ Dầu Một.'
  },
  {
    id: 'otd-06-11',
    day: 11,
    month: 6,
    year: 1948,
    title: 'Chủ tịch Hồ Chí Minh ra "Lời kêu gọi Thi đua Ái quốc" — Ngày Truyền thống Thi đua yêu nước',
    location: 'Chiến khu Việt Bắc (đăng trên Báo Cứu Quốc)',
    category: 'LỜI BÁC DẠY',
    summary: 'Nhân kỷ niệm 1.000 ngày kháng chiến ở Nam Bộ, Bác Hồ chính thức ra Lời kêu gọi Thi đua Ái quốc, khẳng định mỗi người dân Việt Nam đều có thể góp sức xây dựng và bảo vệ Tổ quốc từ công việc hằng ngày.',
    quote: 'Thi đua là yêu nước, yêu nước thì phải thi đua. Và những người thi đua là những người yêu nước nhất.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 5, tr. 556',
    chiBoApplication: 'Tôn vinh, nhân rộng các gương điển hình tiên tiến, gương người tốt việc tốt tại 21 khu phố Phường Thủ Dầu Một, TP.HCM.'
  },
  {
    id: 'otd-01-15',
    day: 15,
    month: 1,
    year: 1993,
    title: 'Chùa Hội Khánh — nơi Cụ Nguyễn Sinh Sắc lập Hội Danh dự (1923–1926) — được xếp hạng Di tích Quốc gia',
    location: 'Chùa Hội Khánh, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Tháng 1/1993, Bộ Văn hóa xếp hạng Chùa Hội Khánh là Di tích Lịch sử - Văn hóa cấp Quốc gia, tôn vinh giá trị kiến trúc cổ tự và dấu ấn hoạt động yêu nước của Cụ Phó bảng Nguyễn Sinh Sắc (thân sinh Bác Hồ) cùng Hội Danh dự (1923–1926).',
    quote: 'Gìn giữ và phát huy giá trị di sản lịch sử gắn liền với thân sinh Chủ tịch Hồ Chí Minh ngay trên quê hương Đất Thủ.',
    citation: 'Cục Di sản Văn hóa (Bộ VHTT&DL) — Hồ sơ Di tích Quốc gia Chùa Hội Khánh',
    chiBoApplication: 'Tổ chức các tuyến du khảo về nguồn, thuyết minh số 3D và giáo dục truyền thống cho đoàn viên, học sinh tại Chùa Hội Khánh.'
  },
  {
    id: 'otd-09-02-1969',
    day: 2,
    month: 9,
    year: 1969,
    title: 'Chủ tịch Hồ Chí Minh đi xa — Toàn Đảng, toàn dân khắc ghi Di chúc thiêng liêng của Người',
    location: 'Hà Nội — Toàn quốc',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Vào hồi 9 giờ 47 phút ngày 2/9/1969, Chủ tịch Hồ Chí Minh kính yêu từ trần, để lại niềm tiếc thương vô hạn cho dân tộc Việt Nam và nhân loại tiến bộ cùng bản Di chúc lịch sử bất hủ.',
    quote: 'Dù có phải chiến đấu gian khổ đến đâu, nhân dân ta nhất định sẽ hoàn toàn thắng lợi. Tổ quốc ta nhất định sẽ thống nhất.',
    citation: 'Thông cáo Đặc biệt của Ban Chấp hành Trung ương Đảng (9/1969) & Báo Điện tử Chính phủ',
    chiBoApplication: 'Tổ chức lễ tưởng niệm trang nghiêm, đẩy mạnh học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh bền vững.'
  },
  {
    id: 'otd-02-01-1946',
    day: 1,
    month: 2,
    year: 1946,
    title: 'Chủ tịch Hồ Chí Minh tặng đồng bào Nam Bộ danh hiệu cao quý “Thành đồng Tổ quốc”',
    location: 'Hà Nội — Gửi đồng bào Nam Bộ',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Ghi nhận tinh thần chiến đấu kiên cường của quân dân Nam Bộ đi trước về sau từ ngày 23/9/1945, Chủ tịch Hồ Chí Minh đã thay mặt Chính phủ trân trọng tặng đồng bào miền Nam danh hiệu bất hủ “Thành đồng Tổ quốc”.',
    quote: 'Nam Bộ xứng đáng là Thành đồng của Tổ quốc.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4 & Bảo tàng Hồ Chí Minh Chi nhánh TP.HCM',
    chiBoApplication: 'Khơi dậy niềm tự hào truyền thống Nam Bộ thành đồng trong cán bộ, đảng viên và thế hệ trẻ Phường Thủ Dầu Một, TP. Hồ Chí Minh.'
  },
  {
    id: 'otd-05-31-1946',
    day: 31,
    month: 5,
    year: 1946,
    title: 'Thư Chủ tịch Hồ Chí Minh gửi đồng bào Nam Bộ trước khi lên đường sang Pháp',
    location: 'Hà Nội — Gửi đồng bào Nam Bộ',
    category: 'SẮC LỆNH - VĂN KIỆN',
    summary: 'Trước lúc lên đường dự Hội nghị Fontainebleau, Bác viết bức thư xúc động khẳng định chủ quyền thống nhất thiêng liêng của Nam Bộ trong lòng nước Việt Nam.',
    quote: 'Đồng bào Nam Bộ là dân nước Việt Nam. Sông có thể cạn, núi có thể mòn, song chân lý đó không bao giờ thay đổi.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 280',
    chiBoApplication: 'Sinh hoạt chuyên đề về khối đại đoàn kết toàn dân tộc và bản lĩnh “Dĩ bất biến, ứng vạn biến” của Bác.'
  },
  {
    id: 'otd-09-08-1945',
    day: 8,
    month: 9,
    year: 1945,
    title: 'Ký Sắc lệnh số 14-SL thành lập Nha Bình dân học vụ — Khởi đầu phong trào diệt giặc dốt',
    location: 'Hà Nội — Toàn quốc',
    category: 'SẮC LỆNH - VĂN KIỆN',
    summary: 'Chỉ 6 ngày sau Tuyên ngôn Độc lập, Chủ tịch Hồ Chí Minh ký ban hành Sắc lệnh thành lập Nha Bình dân học vụ, mở ra phong trào học tập sôi nổi khắp cả nước.',
    quote: 'Một dân tộc dốt là một dân tộc yếu.',
    citation: 'Trung tâm Lưu trữ Quốc gia III & Hồ Chí Minh Toàn tập, Tập 4',
    chiBoApplication: 'Tiếp nối tinh thần Bình dân học vụ qua mô hình “Trạm Cà phê số – Bình dân học vụ số 4.0” hỗ trợ bà con Phường Thủ Dầu Một sử dụng dịch vụ công trực tuyến.'
  },
  {
    id: 'otd-10-17-1945',
    day: 17,
    month: 10,
    year: 1945,
    title: 'Thư Chủ tịch Hồ Chí Minh gửi Ủy ban nhân dân các kỳ, tỉnh, huyện và làng',
    location: 'Hà Nội — Hệ thống chính quyền cơ sở cả nước',
    category: 'DÂN VẬN & CƠ SỞ',
    summary: 'Bác căn dặn chính quyền cơ sở phải là công bộc của dân, chỉ rõ 6 căn bệnh cần tránh (trái phép, cậy thế, hủ hóa, tư túng, chia rẽ, kiêu ngạo) và lấy lợi ích của dân làm kim chỉ nam.',
    quote: 'Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.',
    citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 64–66',
    chiBoApplication: 'Áp dụng trực tiếp tại Bộ phận Một cửa UBND Phường Thủ Dầu Một với chuẩn mực công vụ “4 Xin – 4 Luôn” và “6 Rõ”.'
  },
  {
    id: 'otd-03-01-1955',
    day: 1,
    month: 3,
    year: 1955,
    title: 'Câu chuyện Cây vú sữa miền Nam bên Nhà sàn Bác Hồ',
    location: 'Khu di tích Phủ Chủ tịch, Hà Nội',
    category: 'SỰ KIỆN LỊCH SỬ',
    summary: 'Nhận cây vú sữa nhỏ do đồng bào xã Trí Phải (Cà Mau) gửi tặng theo chuyến tàu tập kết ra Bắc, Bác tự tay trồng trước cửa nhà sàn và hằng ngày chăm sóc, tưới nước như gửi trọn nỗi nhớ thương về đồng bào miền Nam.',
    quote: 'Miền Nam luôn luôn ở trong trái tim tôi.',
    citation: 'Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch',
    chiBoApplication: 'Kể chuyện cho thiếu nhi và đoàn viên Phường Thủ Dầu Một về tình cảm thiêng liêng “Bác Hồ với miền Nam, miền Nam với Bác Hồ”.'
  }
];

/**
 * Lấy các sự kiện của một ngày cụ thể (mặc định lấy theo ngày hiện tại)
 */
export function getEventsForDate(day?: number, month?: number): OnThisDayEvent[] {
  const now = new Date();
  const d = day !== undefined ? day : now.getDate();
  const m = month !== undefined ? month : now.getMonth() + 1;

  const matches = ON_THIS_DAY_DATABASE.filter(
    (ev) => ev.day === d && ev.month === m
  );

  if (matches.length > 0) {
    return matches;
  }

  // Nếu ngày hôm nay chưa có sự kiện riêng trong DB mẫu, lấy các sự kiện gần nhất trong tháng hoặc tiêu biểu
  const monthMatches = ON_THIS_DAY_DATABASE.filter((ev) => ev.month === m);
  if (monthMatches.length > 0) {
    return monthMatches;
  }

  // Fallback về sự kiện tháng 11
  return ON_THIS_DAY_DATABASE.slice(0, 3);
}
