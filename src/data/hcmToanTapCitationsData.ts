// Dữ liệu Chuẩn mực Trích dẫn Hồ Chí Minh Toàn Tập (15 Tập - Bản in 2011 NXB Chính Trị Quốc Gia Sự Thật)
// Biên soạn phục vụ Tra cứu Trợ lý AI và Sinh hoạt Chi bộ Đảng, Đoàn thể

export interface ToanTapCitation {
  id: string;
  quote: string;
  volume: number;
  page: string;
  work: string;
  year: number | string;
  category: 'DANG_CHI_BO' | 'DAO_DUC_144' | 'DAN_VAN' | 'CAN_BO_NEU_GUONG' | 'THANH_THIEU_NHI' | 'TU_LUC_CANH_SINH';
  categoryLabel: string;
  context: string;
  standardCitation: string;
  chiBoApplication: string;
}

export interface ChiBoThematicTemplate {
  id: string;
  title: string;
  topic: string;
  targetMonth?: string;
  coreQuote: string;
  quoteCitation: string;
  objectives: string[];
  discussionPoints: string[];
  actionPledge: string[];
}

export const CITATION_CATEGORIES = [
  { key: 'ALL', label: 'Tất cả chủ đề' },
  { key: 'DANG_CHI_BO', label: 'Xây dựng Đảng & Chi bộ' },
  { key: 'DAO_DUC_144', label: 'Quy định 144 & Đạo đức CM' },
  { key: 'DAN_VAN', label: 'Dân vận & Gần dân' },
  { key: 'CAN_BO_NEU_GUONG', label: 'Cán bộ & Nêu gương' },
  { key: 'THANH_THIEU_NHI', label: 'Thanh thiếu nhi & Giáo dục' },
  { key: 'TU_LUC_CANH_SINH', label: 'Tự lực tự cường & Phát triển' },
] as const;

export const HCM_TOAN_TAP_CITATIONS: ToanTapCitation[] = [
  {
    id: 'tt_15_131',
    quote: 'Chiến tranh có thể kéo dài 5 năm, 10 năm, 20 năm hoặc lâu hơn nữa. Hà Nội, Hải Phòng và một số thành phố, xí nghiệp có thể bị tàn phá, song nhân dân Việt Nam quyết không sợ! Không có gì quý hơn độc lập, tự do.',
    volume: 15,
    page: '131',
    work: 'Lời kêu gọi đồng bào và chiến sĩ cả nước (17/7/1966)',
    year: 1966,
    category: 'TU_LUC_CANH_SINH',
    categoryLabel: 'Tự lực tự cường & Phát triển',
    context: 'Lời hịch bất hủ vang lên giữa lúc đế quốc Mỹ leo thang ném bom ác liệt miền Bắc, khẳng định ý chí sắt đá của cả dân tộc quyết giành độc lập tự do trọn vẹn.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.15, tr.131, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Giáo dục đảng viên giữ vững bản lĩnh chính trị, kiên định mục tiêu lý tưởng độc lập dân tộc gắn liền với CNXH, không dao động trước mọi khó khăn, thử thách.'
  },
  {
    id: 'tt_15_622_doanket',
    quote: 'Đoàn kết là một truyền thống cực kỳ quý báu của Đảng và của dân ta. Các đồng chí từ Trung ương đến các chi bộ cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình.',
    volume: 15,
    page: '622',
    work: 'Bản Di chúc lịch sử (1965 – 1969)',
    year: 1969,
    category: 'DANG_CHI_BO',
    categoryLabel: 'Xây dựng Đảng & Chi bộ',
    context: 'Di huấn thiêng liêng căn dặn đầu tiên về việc xây dựng, chỉnh đốn Đảng trước lúc Bác đi xa.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.15, tr.622, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Chi bộ phải luôn giữ vững nguyên tắc tập trung dân chủ, tăng cường đoàn kết nội bộ, chống chia rẽ, cục bộ bè phái, xây dựng Chi bộ 4 tốt.'
  },
  {
    id: 'tt_15_622_daoduc',
    quote: 'Mỗi đảng viên và cán bộ phải thật sự thấm nhuần đạo đức cách mạng, thật sự cần kiệm liêm chính, chí công vô tư. Phải giữ gìn Đảng ta thật trong sạch, phải xứng đáng là người lãnh đạo, là người đầy tớ thật trung thành của nhân dân.',
    volume: 15,
    page: '622',
    work: 'Bản Di chúc lịch sử (1965 – 1969)',
    year: 1969,
    category: 'DAO_DUC_144',
    categoryLabel: 'Quy định 144 & Đạo đức CM',
    context: 'Yêu cầu sống còn về tư cách người cán bộ, đảng viên trong Đảng cầm quyền để giữ trọn niềm tin của quần chúng.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.15, tr.622, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Nền tảng trực tiếp của Quy định số 144-QĐ/TW của Bộ Chính trị. Mỗi đảng viên phải cam kết không cơ hội, gương mẫu giữ gìn phẩm chất cá nhân và gia đình.'
  },
  {
    id: 'tt_13_119',
    quote: 'Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.',
    volume: 13,
    page: '119',
    work: 'Bài nói chuyện tại Đại hội đại biểu Mặt trận Tổ quốc Việt Nam lần thứ II (25/4/1961)',
    year: 1961,
    category: 'DANG_CHI_BO',
    categoryLabel: 'Xây dựng Đảng & Chi bộ',
    context: 'Tổng kết quy luật sống còn của cách mạng Việt Nam: đại đoàn kết toàn dân tộc dưới sự lãnh đạo của Đảng là cội nguồn của mọi thắng lợi.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.13, tr.119, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Xây dựng mối liên hệ mật thiết giữa Đảng bộ, Chi bộ với Nhân dân, Mặt trận và các đoàn thể địa phương; phát huy sức mạnh nhân dân xây dựng đô thị văn minh.'
  },
  {
    id: 'tt_11_528',
    quote: 'Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người. Chúng ta phải đào tạo ra những công dân tốt và cán bộ tốt cho nước nhà.',
    volume: 11,
    page: '528',
    work: 'Bài nói tại Lớp học chính trị của giáo viên cấp II, cấp III toàn miền Bắc (13/9/1958)',
    year: 1958,
    category: 'THANH_THIEU_NHI',
    categoryLabel: 'Thanh thiếu nhi & Giáo dục',
    context: 'Chiến lược phát triển nguồn nhân lực và giáo dục con người xã hội chủ nghĩa có đức có tài.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.11, tr.528, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Chi bộ trường học, cơ quan, khu phố chú trọng công tác phát triển đảng viên trẻ, chăm lo cho thế hệ măng non, đoàn viên thanh niên Đất Thủ.'
  },
  {
    id: 'tt_12_403',
    quote: 'Đảng ta là đạo đức, là văn minh, là thống nhất, độc lập, là hòa bình ấm no.',
    volume: 12,
    page: '403',
    work: 'Diễn văn tại Lễ kỷ niệm 30 năm Ngày thành lập Đảng (05/01/1960)',
    year: 1960,
    category: 'DANG_CHI_BO',
    categoryLabel: 'Xây dựng Đảng & Chi bộ',
    context: 'Định nghĩa cao đẹp và khái quát nhất về bản chất và mục tiêu phụng sự nhân dân của Đảng Cộng sản Việt Nam.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.12, tr.403, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Xây dựng tổ chức Đảng cơ sở trong sạch vững mạnh, không có hiện tượng suy thoái về tư tưởng, biến chất về lối sống, giữ vững uy tín của Đảng trong lòng nhân dân.'
  },
  {
    id: 'tt_6_232',
    quote: 'Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công.',
    volume: 6,
    page: '232–234',
    work: 'Bài báo "Dân vận" đăng trên Báo Sự Thật (15/10/1949)',
    year: 1949,
    category: 'DAN_VAN',
    categoryLabel: 'Dân vận & Gần dân',
    context: 'Tác phẩm kinh điển đặt nền móng cho công tác vận động quần chúng cách mạng thời kỳ kháng chiến chống Pháp.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.6, tr.232–234, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Mỗi cán bộ, công chức, đảng viên phải thực hành phương châm "Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm", gần dân, hiểu dân, giải quyết thỏa đáng bức xúc của nhân dân.'
  },
  {
    id: 'tt_5_280',
    quote: 'Cán bộ là cái gốc của mọi công việc. Muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém.',
    volume: 5,
    page: '280',
    work: 'Tác phẩm "Sửa đổi lối làm việc" (Tháng 10/1947)',
    year: 1947,
    category: 'CAN_BO_NEU_GUONG',
    categoryLabel: 'Cán bộ & Nêu gương',
    context: 'Tác phẩm chỉnh đốn Đảng và phong cách công tác đầu tiên trong giai đoạn toàn quốc kháng chiến.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.5, tr.280, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Nâng cao chất lượng đội ngũ cán bộ cơ sở, phân công đúng người đúng việc, đánh giá cán bộ bằng sản phẩm thực tế phục vụ nhân dân.'
  },
  {
    id: 'tt_5_301',
    quote: 'Một Đảng mà giấu giếm khuyết điểm của mình là một Đảng hỏng. Một Đảng có gan thừa nhận khuyết điểm của mình, vạch rõ những cái đó, vì đâu mà có khuyết điểm đó, xét rõ hoàn cảnh sinh ra khuyết điểm đó, rồi tìm kiếm mọi cách để sửa chữa khuyết điểm đó. Như thế là một Đảng tiến bộ, mạnh dạn, chắc chắn, chân chính.',
    volume: 5,
    page: '301',
    work: 'Tác phẩm "Sửa đổi lối làm việc" (Tháng 10/1947)',
    year: 1947,
    category: 'DANG_CHI_BO',
    categoryLabel: 'Xây dựng Đảng & Chi bộ',
    context: 'Khẳng định tinh thần dũng cảm tự phê bình và phê bình là vũ khí sắc bén để Đảng tự làm sạch và lớn mạnh.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.5, tr.301, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Vận dụng trong các kỳ sinh hoạt Chi bộ định kỳ, thực hiện "Tự soi — Tự sửa" nghiêm túc, chân thành giúp đồng chí cùng tiến bộ, không nể nang né tránh.'
  },
  {
    id: 'tt_15_546',
    quote: 'Còn sống là còn phải lao động, phải chiến đấu, phải rèn luyện đạo đức cách mạng... Phải quét sạch chủ nghĩa cá nhân, nâng cao đạo đức cách mạng.',
    volume: 15,
    page: '546–547',
    work: 'Bài báo "Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân" (Báo Nhân Dân, 03/02/1969)',
    year: 1969,
    category: 'DAO_DUC_144',
    categoryLabel: 'Quy định 144 & Đạo đức CM',
    context: 'Bài viết quan trọng nhân dịp kỷ niệm 39 năm Ngày thành lập Đảng, cảnh báo sâu sắc về căn bệnh ích kỷ, vụ lợi.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.15, tr.546–547, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Đấu tranh loại bỏ thói tham lam, lười biếng, bè phái, tự cao tự đại; thực hiện nghiêm các điều đảng viên không được làm.'
  },
  {
    id: 'tt_4_65',
    quote: 'Việc gì có lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh. Chúng ta phải yêu dân, kính dân thì dân mới yêu ta, kính ta.',
    volume: 4,
    page: '65',
    work: 'Thư gửi Ủy ban nhân dân các kỳ, tỉnh, huyện và làng (17/10/1945)',
    year: 1945,
    category: 'DAN_VAN',
    categoryLabel: 'Dân vận & Gần dân',
    context: 'Lời nhắc nhở nghiêm khắc đối với cán bộ chính quyền non trẻ sau Cách mạng Tháng Tám tránh bệnh quan liêu hách dịch.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.4, tr.65, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Xây dựng tinh thần phục vụ của cán bộ bộ phận Một cửa, cải cách hành chính số, giải quyết công việc vì lợi ích chính đáng của người dân.'
  },
  {
    id: 'tt_9_343',
    quote: 'Người bệnh phó thác tính mệnh của họ nơi các cô, các chú. Chính phủ phó thác cho các cô các chú việc chữa bệnh tật và giữ gìn sức khoẻ cho đồng bào. Đó là một nhiệm vụ rất vẻ vang. Vì vậy, cán bộ cần phải thương yêu săn sóc người bệnh như anh em ruột thịt của mình, coi họ đau đớn cũng như mình đau đớn. "Lương y phải như từ mẫu".',
    volume: 9,
    page: '343',
    work: 'Thư gửi Hội nghị Cán bộ Y tế toàn quốc (27/02/1955)',
    year: 1955,
    category: 'CAN_BO_NEU_GUONG',
    categoryLabel: 'Cán bộ & Nêu gương',
    context: 'Lời dạy thiêng liêng đặt nền tảng y đức cho ngành Y tế cách mạng Việt Nam, trở thành Ngày Thầy thuốc Việt Nam.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.9, tr.343, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Chi bộ y tế, trạm y tế phường nâng cao y đức, tinh thần trách nhiệm hết lòng chăm sóc sức khỏe nhân dân cơ sở.'
  },
  {
    id: 'tt_6_117',
    quote: 'Trời có bốn mùa: Xuân, Hạ, Thu, Đông. Đất có bốn phương: Đông, Tây, Nam, Bắc. Người có bốn đức: Cần, Kiệm, Liêm, Chính. Thiếu một mùa, thì không thành trời. Thiếu một phương, thì không thành đất. Thiếu một đức, thì không thành người.',
    volume: 6,
    page: '117',
    work: 'Tác phẩm "Cần Kiệm Liêm Chính" (Tháng 6/1949, bút danh Lê Quyết Thắng)',
    year: 1949,
    category: 'DAO_DUC_144',
    categoryLabel: 'Quy định 144 & Đạo đức CM',
    context: 'Hệ thống hóa 4 đức tính nền tảng của con người và cán bộ cách mạng, giải thích sâu sắc, dung dị, dễ nhớ.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.6, tr.117, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Tiêu chuẩn cốt lõi trong Quy định 144-QĐ/TW. Đánh giá đạo đức lối sống hằng năm của cán bộ, công chức, viên chức.'
  },
  {
    id: 'tt_15_325',
    quote: 'Thực hành dân chủ là cái chìa khóa vạn năng có thể giải quyết mọi khó khăn.',
    volume: 15,
    page: '325',
    work: 'Bài nói chuyện tại Đại biểu các hợp tác xã sản xuất nông nghiệp (1967)',
    year: 1967,
    category: 'DAN_VAN',
    categoryLabel: 'Dân vận & Gần dân',
    context: 'Khẳng định sức mạnh to lớn của quyền làm chủ tập thể của quần chúng lao động.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.15, tr.325, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Thực hiện Luật Thực hiện dân chủ ở cơ sở: "Dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng".'
  },
  {
    id: 'tt_7_358',
    quote: 'Tham ô là trộm cắp tiền bạc của nhân dân, của Chính phủ... Lãng phí tuy không lấy của công bỏ túi, nhưng kết quả cũng rất tai hại cho nhân dân, cho Chính phủ. Có khi tai hại hơn tham ô.',
    volume: 7,
    page: '358',
    work: 'Bài phát biểu tại buổi bế mạc Lớp chỉnh Đảng Trung ương (Tháng 5/1952)',
    year: 1952,
    category: 'CAN_BO_NEU_GUONG',
    categoryLabel: 'Cán bộ & Nêu gương',
    context: 'Xác định nạn tham ô, lãng phí và bệnh quan liêu là thứ "giặc nội xâm" nguy hiểm trong kháng chiến kiến quốc.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.7, tr.358, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Chi bộ tăng cường kiểm tra giám sát, thực hành tiết kiệm, kiên quyết đấu tranh phòng chống tham nhũng, lãng phí tài sản công và thời gian làm việc.'
  },
  {
    id: 'tt_2_280',
    quote: 'Tự mình phải: Cần kiệm. Hòa mà không tư. Cả quyết sửa lỗi mình. Cẩn thận mà không nhút nhát. Hay hỏi. Nhẫn nại (chịu khó). Hay nghiên cứu, xem xét. Vị công vong tư. Không hiếu danh, không kiêu ngạo. Nói thì phải làm.',
    volume: 2,
    page: '280',
    work: 'Tác phẩm "Đường Kách mệnh" — Bài học: Tư cách một người kách mệnh (1927)',
    year: 1927,
    category: 'DAO_DUC_144',
    categoryLabel: 'Quy định 144 & Đạo đức CM',
    context: 'Bài học đầu tiên của người làm cách mạng, mở đầu cho toàn bộ hệ thống lý luận của Đảng.',
    standardCitation: 'Hồ Chí Minh: Toàn tập, t.2, tr.280, Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    chiBoApplication: 'Bản cam kết tu dưỡng đầu năm của đảng viên, soi chiếu 23 tiêu chí tư cách người cách mạng.'
  }
];

export const CHI_BO_THEMATIC_TEMPLATES: ChiBoThematicTemplate[] = [
  {
    id: 'chibo_quy_dinh_144',
    title: 'Nâng Cao Đạo Đức Cách Mạng & Thực Hiện Quy Định 144-QĐ/TW',
    topic: 'Tự soi — Tự sửa phẩm chất, ngăn chặn suy thoái đạo đức, lối sống',
    targetMonth: 'Sinh hoạt Chuyên đề Quý I / 2026',
    coreQuote: 'Mỗi đảng viên và cán bộ phải thật sự thấm nhuần đạo đức cách mạng, thật sự cần kiệm liêm chính, chí công vô tư. Phải giữ gìn Đảng ta thật trong sạch, phải xứng đáng là người lãnh đạo, là người đầy tớ thật trung thành của nhân dân.',
    quoteCitation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 622, NXB Chính trị quốc gia Sự thật, 2011.',
    objectives: [
      'Quán triệt sâu sắc 5 chuẩn mực đạo đức cách mạng theo Quy định 144-QĐ/TW của Bộ Chính trị.',
      'Đánh giá thực chất việc tu dưỡng, rèn luyện của từng đảng viên tại Chi bộ cơ sở.',
      'Kịp thời phát hiện, uốn nắn các biểu hiện phai nhạt lý tưởng, chủ nghĩa cá nhân, lãng phí thời gian và của công.'
    ],
    discussionPoints: [
      'Đảng viên đã tự chấm điểm bản thân theo 25 tiêu chí "Tự soi — Tự sửa" như thế nào?',
      'Trách nhiệm nêu gương của người đứng đầu cấp ủy và đảng viên giữ chức vụ quản lý.',
      'Giải pháp giúp đỡ đồng chí còn lúng túng trong thực hiện quy chế và đạo đức công vụ.'
    ],
    actionPledge: [
      '100% đảng viên ký và thực hiện nghiêm túc Bản cam kết tu dưỡng, rèn luyện năm 2026.',
      'Không có cán bộ, đảng viên bị kỷ luật hoặc vi phạm quy định những điều đảng viên không được làm.',
      'Công khai số điện thoại tiếp nhận phản ánh của nhân dân tại trụ sở và tổ dân phố.'
    ]
  },
  {
    id: 'chibo_doan_ket_chi_bo_4_tot',
    title: 'Xây Dựng Chi Bộ 4 Tốt & Giữ Gìn Sự Đoàn Kết Nhất Trí',
    topic: 'Lãnh đạo hoàn thành tốt nhiệm vụ, chất lượng sinh hoạt tốt, đoàn kết kỷ luật tốt, đảng viên tốt',
    targetMonth: 'Sinh hoạt Định kỳ Hằng Tháng',
    coreQuote: 'Các đồng chí từ Trung ương đến các chi bộ cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình.',
    quoteCitation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 622, NXB Chính trị quốc gia Sự thật, 2011.',
    objectives: [
      'Thực hiện nghiêm túc Hướng dẫn của Thành ủy TP. Hồ Chí Minh và Đảng ủy Phường Thủ Dầu Một về mô hình "Chi bộ 4 tốt".',
      'Đổi mới nội dung, hình thức sinh hoạt chi bộ thiết thực, gắn liền với nhiệm vụ chính trị địa bàn.',
      'Xây dựng khối đoàn kết vững chắc trên cơ sở cương lĩnh, điều lệ Đảng và tình đồng chí thương yêu lẫn nhau.'
    ],
    discussionPoints: [
      'Đánh giá chất lượng thảo luận và phát biểu của đảng viên trong buổi sinh hoạt.',
      'Công tác kiểm tra, giám sát việc thực hiện nghị quyết của Chi bộ hàng tháng.',
      'Phương pháp giải quyết dứt điểm các ý kiến khác nhau thông qua dân chủ bàn bạc.'
    ],
    actionPledge: [
      'Duy trì tỷ lệ đảng viên tham gia sinh hoạt định kỳ đạt trên 95%.',
      'Xây dựng Chi bộ đạt chuẩn "Hoàn thành xuất sắc nhiệm vụ" năm 2026.',
      'Mỗi quý có ít nhất 01 buổi sinh hoạt chuyên đề thực tế gắn với di tích Đất Thủ.'
    ]
  },
  {
    id: 'chibo_dan_van_kheo',
    title: 'Thực Hành "Dân Vận Khéo" & Xây Dựng Đô Thị Văn Minh Đất Thủ',
    topic: 'Trọng dân, gần dân, hiểu dân, học dân và có trách nhiệm với nhân dân',
    targetMonth: 'Sinh hoạt Chuyên đề Dân Vận',
    coreQuote: 'Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công... Việc gì có lợi cho dân, ta phải hết sức làm.',
    quoteCitation: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 232-234; Tập 4, tr. 65, NXB Chính trị quốc gia Sự thật, 2011.',
    objectives: [
      'Vận động nhân dân tham gia các phong trào chỉnh trang đô thị, tuyến đường hoa, tuyến hẻm văn minh.',
      'Lắng nghe và giải quyết kịp thời các kiến nghị chính đáng của bà con khu phố.',
      'Nhân rộng các mô hình "Dân vận khéo" tiêu biểu của phường Thủ Dầu Một.'
    ],
    discussionPoints: [
      'Kinh nghiệm vận động nhân dân hiến đất, mở rộng hẻm, giữ gìn vệ sinh môi trường.',
      'Ứng dụng chuyển đổi số và Không gian Văn hóa Hồ Chí Minh trong tuyên truyền cơ sở.',
      'Thái độ giao tiếp, phục vụ của cán bộ khu phố khi tiếp xúc với nhân dân.'
    ],
    actionPledge: [
      'Chi bộ phụ trách giúp đỡ ít nhất 02 hộ có hoàn cảnh khó khăn vươn lên trong cuộc sống.',
      'Phối hợp Ban điều hành khu phố hoàn thành 100% chỉ tiêu vận động phong trào toàn dân.',
      'Không để xảy ra điểm nóng, khiếu kiện phức tạp kéo dài trên địa bàn.'
    ]
  }
];
