export interface CompendiumItem {
  id: string;
  code: string;
  title: string;
  timeAndPlace: string;
  badge: string;
  imageUrl: string;
  archivalSpecs: string;
  summary: string;
  historicalContext: string;
  fullAnalysis: string[];
  coreValues: string[];
  originalExcerpt: string;
  citation: string;
  discussionQuestions: string[];
  thuDauMotLesson: string;
}

export interface CompendiumChapter {
  id: string;
  number: string;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
  overview: string;
  items: CompendiumItem[];
}

export const HCM_MASTER_COMPENDIUM_CHAPTERS: CompendiumChapter[] = [
  // =========================================================================
  // CHUYÊN ĐỀ 01: 06 BẢO VẬT QUỐC GIA & DI SẢN BÚT TÍCH CỦA CHỦ TỊCH HỒ CHÍ MINH
  // =========================================================================
  {
    id: 'ch-bao-vat',
    number: '01',
    shortTitle: 'Bảo vật Quốc gia',
    fullTitle: 'Chuyên đề 01: Bộ Bảo Vật Quốc Gia & Di Sản Bút Tích Vô Giá Của Chủ Tịch Hồ Chí Minh',
    subtitle: 'Trọn bộ 05 tác phẩm Bảo vật Quốc gia (Quyết định 1426/QĐ-TTg ngày 01/10/2012) & Kho Sắc lệnh khai quốc 1945–1946',
    overview:
      'Ngày 01/10/2012, Thủ tướng Chính phủ ký Quyết định số 1426/QĐ-TTg công nhận đợt 1 gồm 30 Bảo vật Quốc gia, trong đó có trọn bộ 05 tác phẩm, bản thảo và di bút vô giá của Chủ tịch Hồ Chí Minh. Kết hợp cùng kho Sắc lệnh khai quốc (1945–1946) tại Trung tâm Lưu trữ Quốc gia III, đây là hệ thống sử liệu gốc đỉnh cao về tư tưởng, đạo đức, bản lĩnh và tâm hồn của Người.',
    items: [
      {
        id: 'bv-01-duong-kach-menh',
        code: 'BẢO VẬT 01',
        title: 'Tác phẩm “Đường Kách mệnh” (1927)',
        timeAndPlace: 'Xuất bản đầu năm 1927 tại Quảng Châu (Trung Quốc) · Lưu giữ tại Bảo tàng Lịch sử Quốc gia',
        badge: 'Bảo vật Quốc gia (QĐ 1426/QĐ-TTg)',
        imageUrl: '/assets/hcm-space/tieusu3-1920.png',
        archivalSpecs: '100 trang · Giấy nến in litô (in thạch) mực đen · Khổ trang 22 cm × 15 cm (bìa lót 20 × 15 cm) · Công nhận năm 2012.',
        summary:
          'Tập hợp các bài giảng chính trị của lãnh tụ Nguyễn Ái Quốc tại các lớp huấn luyện cán bộ Hội Việt Nam Cách mạng Thanh niên (1925–1927), đặt nền móng lý luận trực tiếp cho sự ra đời của Đảng Cộng sản Việt Nam năm 1930.',
        historicalContext:
          'Đầu thế kỷ XX, các phong trào yêu nước theo khuynh hướng phong kiến và dân chủ tư sản liên tiếp thất bại, cách mạng Việt Nam lâm vào khủng hoảng sâu sắc về đường lối. Tại Quảng Châu, Nguyễn Ái Quốc mở các lớp huấn luyện ngắn hạn, tự biên soạn bài giảng rồi tập hợp in bằng kỹ thuật litô trên giấy nến, bí mật chuyển về nước qua đường thủy.',
        fullAnalysis: [
          'Giá trị đột phá của “Đường Kách mệnh” nằm ở cách Nguyễn Ái Quốc chuyển hóa những nguyên lý cốt lõi của chủ nghĩa Mác – Lênin và kinh nghiệm Cách mạng Tháng Mười Nga thành ngôn ngữ Việt Nam mộc mạc, hỏi – đáp gãy gọn để công nhân, nông dân và thanh niên yêu nước đều đọc hiểu và làm theo được ngay.',
          'Đặc biệt, trước khi bàn về lý luận cách mạng, Nguyễn Ái Quốc đặt ngay trang đầu tiên mục “Tư cách một người cách mệnh” với 23 phẩm chất đạo đức khắt khe (tự mình phải, đối người phải, làm việc phải). Điều này khẳng định một chân lý xuyên suốt của tư tưởng Hồ Chí Minh: đạo đức cách mạng là cái gốc đầu tiên của người cán bộ, đảng viên.',
        ],
        coreValues: [
          'Khẳng định vai trò lãnh đạo tất yếu của Đảng cách mạng: “Cách mệnh trước hết phải có cái gì? Trước hết phải có đảng cách mệnh... Đảng có vững cách mệnh mới thành công, cũng như người cầm lái có vững thuyền mới chạy”.',
          'Xác định đúng lực lượng và bản chất cách mạng: công – nông là gốc cách mệnh; cách mạng là sự nghiệp chung của cả dân chúng chứ không phải việc của một hai người.',
          'Xác lập hệ thống 23 tiêu chuẩn “Tư cách một người cách mệnh” — tiền thân trực tiếp của chuẩn mực đạo đức cách mạng theo Quy định 144-QĐ/TW hôm nay.',
        ],
        originalExcerpt:
          '“Tự mình phải: Cần kiệm. Hòa mà không tư. Cả quyết sửa lỗi mình. Cẩn thận mà không nhút nhát. Hay hỏi. Nhẫn nại (chịu khó). Hay nghiên cứu, xem xét. Vị công vong tư. Không hiếu danh, không kiêu ngạo. Nói thì phải làm. Giữ chủ nghĩa cho vững. Hy sinh. Ít lòng tham muốn về vật chất. Bí mật.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 2, tr. 280–281 · Bảo tàng Lịch sử Quốc gia',
        discussionQuestions: [
          'Trong 23 điều “Tư cách một người cách mệnh”, điều “Nói thì phải làm” và “Cả quyết sửa lỗi mình” có ý nghĩa thế nào với việc thực hiện Chỉ thị 07-CT/TW tại Chi bộ hiện nay?',
          'Cách diễn đạt ngắn gọn, dễ hiểu của Bác trong Đường Kách mệnh gợi mở gì cho công tác tuyên truyền đến người dân khu phố?',
        ],
        thuDauMotLesson:
          'Làm gốc cho việc xây dựng chuẩn mực đạo đức cán bộ, đảng viên theo Quy định 144-QĐ/TW và tinh thần “Nói thì phải làm” của Chỉ thị 07-CT/TW tại Phường Thủ Dầu Một, TP. Hồ Chí Minh.',
      },
      {
        id: 'bv-02-nhat-ky-trong-tu',
        code: 'BẢO VẬT 02',
        title: 'Tập thơ “Ngục trung nhật ký” — Nhật ký trong tù (1942–1943)',
        timeAndPlace: 'Sáng tác từ 29/8/1942 đến 10/9/1943 tại Quảng Tây (Trung Quốc) · Lưu giữ tại Bảo tàng Lịch sử Quốc gia',
        badge: 'Bảo vật Quốc gia (QĐ 1426/QĐ-TTg)',
        imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
        archivalSpecs: '133 bài thơ chữ Hán · Giấy dó, mực Tàu · Kích thước 12,5 cm × 9,5 cm (gồm 79/82 trang kể cả bìa) · Công nhận năm 2012.',
        summary:
          'Cuốn sổ tay nhỏ màu xanh nhạt ghi lại 133 bài thơ chữ Hán tuyệt tác được Chủ tịch Hồ Chí Minh sáng tác trong hơn 13 tháng bị chính quyền Tưởng Giới Thạch giam giữ và áp giải qua 18 nhà lao thuộc 13 huyện tỉnh Quảng Tây.',
        historicalContext:
          'Tháng 8/1942, mang danh nghĩa đại biểu Mặt trận Việt Minh sang Trung Quốc tranh thủ sự ủng hộ của lực lượng Đồng minh chống phát xít, Hồ Chí Minh bị bắt giam vô cớ. Dù bị cùm chân, xích cổ, giải đi trong giá rét và đói khổ, Người vẫn giữ vững ý chí sắt đá và tâm hồn nghệ sĩ thanh cao.',
        fullAnalysis: [
          '“Nhật ký trong tù” không chỉ là một nhật ký ghi lại hiện thực tàn khốc của chế độ nhà tù Tưởng Giới Thạch, mà còn là bức chân dung tinh thần tự họa chân thực nhất của Hồ Chí Minh: một tâm hồn tự do tuyệt đối ngay trong ngục tối, luôn hướng về Tổ quốc và yêu thương những kiếp người cùng khổ.',
          'Bìa cuốn sổ có hình vẽ hai nắm tay bị xiềng và bốn câu thơ đề từ bất hủ: “Thân thể ở trong lao / Tinh thần ở ngoài lao / Muốn nên sự nghiệp lớn / Tinh thần càng phải cao”. Tác phẩm đã được dịch ra hàng chục ngôn ngữ, được các nhà văn hóa thế giới đánh giá là viên ngọc quý của văn học nhân loại.',
        ],
        coreValues: [
          'Khí phách kiên cường, lạc quan cách mạng: nhìn thấy ánh sáng bình minh và hoa hồng nở ngay giữa đêm tối nhà lao.',
          'Triết lý rèn luyện bản lĩnh con người qua gian nan thử thách (bài thơ “Nghe tiếng giã gạo”, “Đi đường”).',
          'Lòng nhân ái bao la: chia sẻ nỗi đau với cháu bé theo mẹ vào tù, người bạn tù thổi sáo, người phu làm đường.',
        ],
        originalExcerpt:
          '“Thân thể ở trong lao / Tinh thần ở ngoài lao / Muốn nên sự nghiệp lớn / Tinh thần càng phải cao.”\n“Gạo đem vào giã bao đau đớn / Gạo giã xong rồi trắng tựa bông / Sống ở trên đời người cũng vậy / Gian nan rèn luyện mới thành công.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 3 · Bảo tàng Lịch sử Quốc gia',
        discussionQuestions: [
          'Bài học “Gian nan rèn luyện mới thành công” trong Nhật ký trong tù tiếp thêm bản lĩnh gì cho cán bộ khi đối mặt với áp lực công việc mới, việc khó?',
          'Vì sao UNESCO ghi nhận giá trị văn học – văn hóa của Nhật ký trong tù khi tôn vinh Chủ tịch Hồ Chí Minh năm 1987?',
        ],
        thuDauMotLesson:
          'Bồi đắp bản lĩnh chính trị vững vàng, tinh thần vượt khó, không né tránh việc mới việc khó trong quản trị đô thị tại Phường Thủ Dầu Một, TP. Hồ Chí Minh.',
      },
      {
        id: 'bv-03-toan-quoc-khang-chien',
        code: 'BẢO VẬT 03',
        title: 'Bút tích “Lời kêu gọi Toàn quốc kháng chiến” (19/12/1946)',
        timeAndPlace: 'Viết ngày 19/12/1946 tại nhà ông Nguyễn Văn Dương, làng Vạn Phúc (Hà Đông, Hà Nội) · Bảo tàng Lịch sử Quốc gia',
        badge: 'Bảo vật Quốc gia (QĐ 1426/QĐ-TTg)',
        imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
        archivalSpecs: '2 tờ giấy trắng ngà không dòng kẻ · Viết tay mực nâu đen, có nét bổ sung mực xanh · Tờ 1: 20,5 × 13,5 cm; Tờ 2: 20,5 × 13,6 cm.',
        summary:
          'Văn kiện lịch sử hơn 200 chữ phát đi hiệu lệnh thiêng liêng mở đầu cuộc kháng chiến toàn dân, toàn diện, trường kỳ chống thực dân Pháp xâm lược trên cả nước.',
        historicalContext:
          'Từ sau Cách mạng Tháng Tám 1945, Chính phủ ta đã kiên trì ký Hiệp định Sơ bộ (06/3/1946) và Tạm ước (14/9/1946) với thiện chí hòa bình cao nhất. Tuy nhiên, thực dân Pháp liên tiếp gây hấn ở Hải Phòng, Lạng Sơn, thảm sát phố Hàng Bún và gửi tối hậu thư ngày 18/12/1946 đòi tước vũ khí tự vệ Hà Nội. Không còn con đường nào khác, Chủ tịch Hồ Chí Minh đã viết Lời kêu gọi lịch sử này.',
        fullAnalysis: [
          'Chỉ với hơn 200 chữ cô đọng, từng câu văn của Bác mang sức mạnh như một bản hịch non sông, vạch rõ chính nghĩa của dân tộc Việt Nam yêu chuộng hòa bình nhưng kiên quyết không chịu khuất phục trước xâm lăng.',
          'Văn kiện định hình trọn vẹn đường lối chiến tranh nhân dân độc đáo của Việt Nam: huy động sức mạnh của mọi tầng lớp nhân dân không phân biệt tôn giáo, đảng phái, dân tộc, lứa tuổi, biến mỗi người dân thành một chiến sĩ, mỗi làng xóm phố phường thành một pháo đài.',
        ],
        coreValues: [
          'Khẳng định chính nghĩa sáng ngời trước dư luận trong nước và quốc tế: “Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới...”.',
          'Kết tinh ý chí bất khuất nghìn đời: “Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ”.',
          'Phát động thế trận lòng dân và sức mạnh đại đoàn kết toàn dân tộc.',
        ],
        originalExcerpt:
          '“Hỡi đồng bào toàn quốc!\nChúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta lần nữa!\nKhông! Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ!\nHỡi đồng bào! Chúng ta phải đứng lên! Bất kỳ đàn ông, đàn bà, bất kỳ người già, người trẻ, không chia tôn giáo, đảng phái, dân tộc. Hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp để cứu Tổ quốc.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 534 · Bảo tàng Lịch sử Quốc gia',
        discussionQuestions: [
          'Tinh thần “toàn dân đồng lòng” trong Lời kêu gọi Toàn quốc kháng chiến được vận dụng thế nào vào phong trào Toàn dân bảo vệ an ninh Tổ quốc tại khu phố hôm nay?',
        ],
        thuDauMotLesson:
          'Giáo dục thế hệ trẻ Đất Thủ lòng yêu nước nồng nàn, tinh thần chủ động bảo vệ nền tảng tư tưởng của Đảng và giữ gìn an ninh trật tự cơ sở.',
      },
      {
        id: 'bv-04-loi-keu-goi-1966',
        code: 'BẢO VẬT 04',
        title: 'Bút tích “Lời kêu gọi đồng bào và chiến sĩ cả nước” (17/7/1966)',
        timeAndPlace: 'Phát trên Đài Tiếng nói Việt Nam sáng 17/7/1966 · Lưu giữ tại Bảo tàng Hồ Chí Minh',
        badge: 'Bảo vật Quốc gia (QĐ 1426/QĐ-TTg)',
        imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
        archivalSpecs: 'Sưu tập 4 bản gồm 33 trang (bản đánh máy dự thảo, bản thư ký chép tay, bản chính thức có bút tích sửa trực tiếp của Bác) · Khổ 21 × 27 cm và 21 × 13,5 cm.',
        summary:
          'Bản thảo mang đậm tâm huyết và những nét bút tự tay Chủ tịch Hồ Chí Minh chỉnh sửa cẩn trọng, đúc kết chân lý bất hủ của mọi thời đại: “Không có gì quý hơn độc lập, tự do!”.',
        historicalContext:
          'Giữa năm 1966, đế quốc Mỹ leo thang đánh phá dữ dội khu vực Hà Nội, Hải Phòng và đưa hàng chục vạn quân viễn chinh vào miền Nam. Trong thời khắc cam go nhất của cuộc kháng chiến chống Mỹ, Chủ tịch Hồ Chí Minh đã trực tiếp soạn thảo, chỉnh sửa qua 4 bản và thu thanh phát đi Lời kêu gọi lịch sử.',
        fullAnalysis: [
          'Điểm đặc biệt trên 33 trang bản thảo gốc tại Bảo tàng Hồ Chí Minh là từng nét gạch sửa, thêm bớt từ ngữ bằng mực đỏ của Bác để mỗi câu chữ đạt đến độ đanh thép, súc tích và lay động cao nhất. Câu tuyên ngôn “Không có gì quý hơn độc lập, tự do!” đã vượt ra khỏi biên giới Việt Nam, trở thành khẩu hiệu chung của các dân tộc yêu chuộng hòa bình trên toàn thế giới.',
          'Không chỉ thể hiện ý chí chiến đấu sắt đá, văn kiện còn mở ra tầm nhìn nhân văn về ngày toàn thắng: xây dựng lại đất nước ta “đàng hoàng hơn, to đẹp hơn” — trở thành lời hứa danh dự của toàn Đảng, toàn dân trong công cuộc đổi mới và phát triển đất nước hôm nay.',
        ],
        coreValues: [
          'Chân lý bất hủ của dân tộc Việt Nam và thời đại: “Không có gì quý hơn độc lập, tự do”.',
          'Niềm tin tuyệt đối vào chính nghĩa, sức mạnh đại đoàn kết Bắc – Nam và sự ủng hộ của nhân dân tiến bộ thế giới.',
          'Khát vọng kiến thiết đất nước phồn vinh, hạnh phúc sau ngày thống nhất.',
        ],
        originalExcerpt:
          '“Chiến tranh có thể kéo dài 5 năm, 10 năm, 20 năm hoặc lâu hơn nữa. Hà Nội, Hải Phòng và một số thành phố, xí nghiệp có thể bị tàn phá, song nhân dân Việt Nam quyết không sợ! Không có gì quý hơn độc lập, tự do! Đến ngày thắng lợi, nhân dân ta sẽ xây dựng lại đất nước ta đàng hoàng hơn, to đẹp hơn!”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 131 · Bảo tàng Hồ Chí Minh',
        discussionQuestions: [
          'Mỗi cán bộ, đảng viên và người dân Phường Thủ Dầu Một cần làm gì cụ thể để hiện thực hóa ước nguyện xây dựng quê hương “đàng hoàng hơn, to đẹp hơn”?',
        ],
        thuDauMotLesson:
          'Truyền động lực khát vọng xây dựng Phường Thủ Dầu Một, TP. Hồ Chí Minh văn minh, hiện đại, nghĩa tình trong kỷ nguyên vươn mình của dân tộc.',
      },
      {
        id: 'bv-05-di-chuc',
        code: 'BẢO VẬT 05',
        title: 'Bản Di chúc thiêng liêng của Chủ tịch Hồ Chí Minh (1965–1969)',
        timeAndPlace: 'Khởi thảo lúc 9h00 ngày 10/5/1965, hoàn chỉnh tháng 5/1969 tại Phủ Chủ tịch · Cục Lưu trữ Văn phòng Trung ương Đảng',
        badge: 'Bảo vật Quốc gia (QĐ 1426/QĐ-TTg)',
        imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
        archivalSpecs: '8 tờ viết tay & đánh máy: Bản 10/5/1965 (3 tờ, 21 × 27 cm); Bản 5/1968 (3 tờ 18,5 × 26 cm & 1 tờ 18,5 × 24 cm); Bản 10/5/1969 (1 tờ, 20 × 30,5 cm).',
        summary:
          'Văn kiện lịch sử đặc biệt kết tinh toàn bộ trí tuệ, đạo đức, tâm hồn và tầm nhìn chiến lược vượt thời đại của Chủ tịch Hồ Chí Minh để lại cho toàn Đảng, toàn quân và toàn dân ta.',
        historicalContext:
          'Đúng 9 giờ sáng ngày 10/5/1965 (dịp chuẩn bị kỷ niệm sinh nhật lần thứ 75), tại phòng làm việc trên Nhà sàn Phủ Chủ tịch, Bác Hồ tự tay đánh máy những dòng đầu tiên của bản Di chúc với nhan đề giản dị “Mấy lời để lại”. Suốt 5 năm liền (1965–1969), cứ mỗi dịp tháng 5, Người lại mang bản thảo ra đọc kỹ, suy ngẫm và viết bổ sung đầy tâm huyết.',
        fullAnalysis: [
          'Bản Di chúc chỉ dài khoảng 1.000 chữ nhưng chứa đựng cương lĩnh xây dựng đất nước sau chiến tranh mang tầm vóc thế kỷ. Bác đặt vấn đề xây dựng, chỉnh đốn Đảng lên hàng đầu (“Trước hết nói về Đảng”), nhấn mạnh đoàn kết là truyền thống cực kỳ quý báu, thực hành dân chủ rộng rãi và nghiêm chỉnh tự phê bình, phê bình.',
          'Sau khi nói về Đảng, Bác căn dặn “Đầu tiên là công việc đối với con người” — chăm lo sâu sắc đến từng nhóm đối tượng cụ thể: thương binh, gia đình liệt sĩ, thanh niên xung phong, phụ nữ, nông dân (đề nghị miễn thuế nông nghiệp 1 năm), bồi dưỡng thế hệ cách mạng cho đời sau vừa hồng vừa chuyên. Về việc riêng, Bác dặn tổ chức tang lễ giản dị, không làm phí thì giờ và tiền bạc của nhân dân.',
        ],
        coreValues: [
          'Về Đảng cầm quyền: Giữ gìn đoàn kết như giữ gìn con ngươi của mắt mình; mỗi đảng viên phải thật sự cần, kiệm, liêm, chính, chí công vô tư; xứng đáng là người đầy tớ thật trung thành của nhân dân.',
          'Về con người: Lấy hạnh phúc của nhân dân làm mục tiêu tối thượng của mọi chính sách sau hòa bình.',
          'Về đạo đức cá nhân: Suốt đời giản dị, không ham danh lợi, đến lúc đi xa chỉ tiếc không được phục vụ Tổ quốc, phục vụ nhân dân lâu hơn nữa.',
        ],
        originalExcerpt:
          '“Các đồng chí từ Trung ương đến các chi bộ cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình... Đầu tiên là công việc đối với con người... Điều mong muốn cuối cùng của tôi là: Toàn Đảng, toàn dân ta đoàn kết phấn đấu, xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ và giàu mạnh, và góp phần xứng đáng vào sự nghiệp cách mạng thế giới.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 611–624 · Cục Lưu trữ Văn phòng Trung ương Đảng',
        discussionQuestions: [
          'Lời dặn “Đầu tiên là công việc đối với con người” trong Di chúc định hướng thế nào cho công tác an sinh xã hội và giải quyết thủ tục hành chính tại Phường Thủ Dầu Một?',
          'Mỗi chi bộ cần làm gì để thực hiện nghiêm lời dặn giữ gìn đoàn kết nội bộ và tự phê bình thẳng thắn, có tình đồng chí thương yêu lẫn nhau?',
        ],
        thuDauMotLesson:
          'Là thước đo “tự soi, tự sửa” cuối năm của mọi Chi bộ trực thuộc Đảng bộ Phường Thủ Dầu Một và kim chỉ nam cho mọi chính sách an sinh khu phố.',
      },
      {
        id: 'bv-06-sac-lenh-khai-quoc',
        code: 'DI SẢN LƯU TRỮ',
        title: 'Bộ Bút tích & Sắc lệnh Khai quốc của Chủ tịch Hồ Chí Minh (1945–1946)',
        timeAndPlace: 'Ban hành 1945–1946 tại Hà Nội · Lưu giữ gốc tại Trung tâm Lưu trữ Quốc gia III (luutru.gov.vn)',
        badge: 'Tài liệu Lưu trữ Đặc biệt Quốc gia',
        imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
        archivalSpecs: 'Hơn 100 Sắc lệnh gốc có chữ ký trực tiếp của Chủ tịch Hồ Chí Minh · Lưu trữ tại Cục Văn thư và Lưu trữ Nhà nước (Bộ Nội vụ).',
        summary:
          'Hệ thống văn bản pháp lý nền tảng do Chủ tịch Hồ Chí Minh trực tiếp ký ban hành trong năm đầu lập nước, kiến tạo thiết chế Nhà nước pháp quyền của dân, do dân, vì dân.',
        historicalContext:
          'Ngay sau ngày 02/9/1945, đất nước đối mặt cùng lúc ba thứ giặc: giặc đói, giặc dốt và giặc ngoại xâm; ngân khố trống rỗng. Với tầm nhìn kiến quốc phi thường, Chủ tịch Hồ Chí Minh đã ký ban hành liên tiếp những sắc lệnh lịch sử để ổn định đời sống, mở mang dân trí và xây dựng bộ máy nhà nước hợp hiến.',
        fullAnalysis: [
          'Tiêu biểu nhất trong kho sắc lệnh này là: Sắc lệnh số 14-SL (08/9/1945) thành lập Nha Bình dân học vụ; Sắc lệnh số 19-SL và 20-SL quy định tổ chức Tổng tuyển cử bầu Quốc hội đầu tiên (06/01/1946); Sắc lệnh số 63-SL tổ chức Hội đồng nhân dân và Ủy ban hành chính các cấp; và Sắc lệnh số 65/SL (23/11/1945) về bảo tồn cổ tích trong toàn cõi Việt Nam.',
          'Từng sắc lệnh đều toát lên tư duy thượng tôn pháp luật gắn liền với tính nhân văn sâu sắc — vừa kiên quyết trừng trị tham nhũng, hối lộ (Sắc lệnh 223-SL ngày 27/11/1946), vừa trân trọng bảo tồn di sản văn hóa hàng nghìn năm của dân tộc.',
        ],
        coreValues: [
          'Sắc lệnh số 14-SL (08/9/1945): Khởi nguồn phong trào Bình dân học vụ — tiền đề tinh thần của “Bình dân học vụ số 4.0” hôm nay.',
          'Sắc lệnh số 65/SL (23/11/1945): Văn bản pháp lý đầu tiên về bảo tồn di sản văn hóa (nay là Ngày Di sản Văn hóa Việt Nam 23/11).',
          'Sắc lệnh số 223-SL (27/11/1946): Xác lập kỷ cương nghiêm minh phòng, chống tham ô, lãng phí ngay từ buổi đầu lập nước.',
        ],
        originalExcerpt:
          '“Việc bảo tồn cổ tích rất cần thiết cho công cuộc kiến thiết nước Việt Nam... Nghiêm cấm phá hủy những đình chùa, đền miếu hoặc những nơi thờ tự khác, những cung điện, thành quách cùng lăng mộ chưa được bảo tồn.” (Sắc lệnh số 65/SL ngày 23/11/1945)',
        citation: 'Trung tâm Lưu trữ Quốc gia III (luutru.gov.vn) · Cục Văn thư và Lưu trữ Nhà nước',
        discussionQuestions: [
          'Tinh thần Sắc lệnh số 65/SL (23/11/1945) đặt ra trách nhiệm gì cho chính quyền và nhân dân Phường Thủ Dầu Một trong việc gìn giữ 17 di tích Đất Thủ?',
        ],
        thuDauMotLesson:
          'Cơ sở lịch sử trực tiếp cho công tác bảo tồn 17 di tích Đất Thủ và số hóa Nhà Truyền Thống Phường Thủ Dầu Một, TP. Hồ Chí Minh.',
      },
    ],
  },

  // =========================================================================
  // CHUYÊN ĐỀ 02: BÁC HỒ VỚI MIỀN NAM — MIỀN NAM VỚI BÁC HỒ
  // =========================================================================
  {
    id: 'ch-mien-nam',
    number: '02',
    shortTitle: 'Bác với Miền Nam',
    fullTitle: 'Chuyên đề 02: Bác Hồ Với Miền Nam — Miền Nam Với Bác Hồ & Dấu Ấn Đất Thủ',
    subtitle: 'Tình cảm thiêng liêng đặc biệt giữa Chủ tịch Hồ Chí Minh với đồng bào Nam Bộ, TP. Hồ Chí Minh và vùng đất Thủ Dầu Một',
    overview:
      'Suốt cuộc đời hoạt động cách mạng từ ngày rời Bến Nhà Rồng (05/6/1911) đến phút lâm chung (02/9/1969), hình ảnh miền Nam luôn đau đáu trong trái tim Chủ tịch Hồ Chí Minh. Đồng bào miền Nam và nhân dân Đất Thủ cũng luôn hướng về Bác với tình cảm kính yêu sâu nặng nhất, gắn liền với dấu ấn Cụ Phó bảng Nguyễn Sinh Sắc tại Tổ đình Chùa Hội Khánh.',
    items: [
      {
        id: 'mn-01-nha-rong',
        code: 'DẤU ẤN 01',
        title: '05/6/1911 — Bến Nhà Rồng (Sài Gòn): Khởi đầu hành trình 30 năm cứu nước',
        timeAndPlace: 'Ngày 05/6/1911 · Thương cảng Sài Gòn (nay là Bảo tàng Hồ Chí Minh — Chi nhánh TP.HCM)',
        badge: 'Mốc son Lịch sử',
        imageUrl: '/assets/hcm-space/nha-rong.jpg',
        archivalSpecs: 'Tàu Amiral Latouche-Tréville (Hãng Chargeurs Réunis) · Bí danh Văn Ba · Điểm khởi hành của hành trình 1911–1941.',
        summary:
          'Người thanh niên yêu nước Nguyễn Tất Thành (tên Văn Ba) xuống làm phụ bếp trên tàu Amiral Latouche-Tréville rời Bến Nhà Rồng ra đi tìm đường giải phóng dân tộc.',
        historicalContext:
          'Sau thời gian dạy học tại Trường Dục Thanh (Phan Thiết), Nguyễn Tất Thành vào Sài Gòn (tạm trú tại nhà số 5 Châu Văn Liêm ngày nay), trực tiếp quan sát đời sống lao khổ của người dân Nam Bộ dưới ách thực dân và quyết định sang phương Tây xem “họ làm thế nào, rồi trở về giúp đồng bào chúng ta”.',
        fullAnalysis: [
          'Cuộc trò chuyện nổi tiếng giữa Nguyễn Tất Thành với người bạn Lê (Tư Lê) bên bến cảng Sài Gòn đã đi vào lịch sử: khi bạn hỏi lấy tiền đâu mà đi, Người giơ hai bàn tay lên nói dứt khoát “Đây, tiền đây! Chúng ta sẽ làm việc, chúng ta sẽ làm bất cứ việc gì để sống và để đi”.',
          'Quyết định ra đi từ Bến Nhà Rồng không chỉ khởi đầu hành trình 30 năm bôn ba qua 3 đại dương, 4 châu lục, gần 30 quốc gia, mà còn khắc sâu mối lương duyên lịch sử thiêng liêng giữa Bác Hồ với Sài Gòn — Thành phố Hồ Chí Minh hôm nay.',
        ],
        coreValues: [
          'Ý chí tự lực, tự cường, dám dấn thân tìm con đường mới vượt lên mọi lối mòn cũ.',
          'Khởi nguồn di sản “Không gian Văn hóa Hồ Chí Minh” trên thành phố mang tên Người.',
        ],
        originalExcerpt:
          '“Tự do cho đồng bào tôi, độc lập cho Tổ quốc tôi, đấy là tất cả những điều tôi muốn, đấy là tất cả những điều tôi hiểu.”',
        citation: 'Hồ Chí Minh Biên niên tiểu sử, Tập 1 · Bảo tàng HCM Chi nhánh TP.HCM',
        discussionQuestions: [
          'Tinh thần tự lực tự cường “Đây, tiền đây!” của người thanh niên Nguyễn Tất Thành năm 1911 truyền cảm hứng gì cho thanh niên Đất Thủ trong khởi nghiệp và chuyển đổi số?',
        ],
        thuDauMotLesson:
          'Thắp sáng tinh thần xung kích, dám dấn thân, dám nghĩ dám làm trong đoàn viên thanh niên Phường Thủ Dầu Một, TP. Hồ Chí Minh.',
      },
      {
        id: 'mn-02-cu-pho-bang',
        code: 'DẤU ẤN 02',
        title: '1923–1926 — Cụ Phó bảng Nguyễn Sinh Sắc tại Tổ đình Chùa Hội Khánh (Đất Thủ)',
        timeAndPlace: '1923–1926 · Tổ đình Chùa Hội Khánh, số 35 Bác sĩ Yersin, Phường Thủ Dầu Một, TP. Hồ Chí Minh',
        badge: 'Di sản đặc thù Phường Thủ Dầu Một',
        imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
        archivalSpecs: 'Di tích Lịch sử – Văn hóa cấp Quốc gia (xếp hạng tháng 01/1993) · Nơi Cụ Nguyễn Sinh Sắc lập Hội Danh dự (1923–1926).',
        summary:
          'Thân sinh Chủ tịch Hồ Chí Minh — Cụ Phó bảng Nguyễn Sinh Sắc — đã về hoạt động yêu nước, dạy chữ, bốc thuốc cứu dân và cùng các sĩ phu lập Hội Danh dự ngay tại Tổ đình Chùa Hội Khánh.',
        historicalContext:
          'Trong giai đoạn 1923–1926, khi Nguyễn Ái Quốc đang hoạt động tại Liên Xô và Quảng Châu, Cụ Phó bảng Nguyễn Sinh Sắc chọn Tổ đình Chùa Hội Khánh (Thủ Dầu Một) làm nơi hội tụ sĩ phu yêu nước (cùng Hòa thượng Từ Văn, cụ Tú Cúc Phan Đình Viện...), lấy danh nghĩa Hội Danh dự để truyền bá lòng yêu nước và chăm lo đời sống nhân dân lao động.',
        fullAnalysis: [
          'Đây là sợi dây kết nối lịch sử đặc biệt hiếm có giữa vùng đất Thủ Dầu Một với gia đình Chủ tịch Hồ Chí Minh. Khu lưu niệm Cụ Phó bảng Nguyễn Sinh Sắc trong khuôn viên Tổ đình Chùa Hội Khánh hôm nay là địa chỉ đỏ giáo dục truyền thống giàu cảm xúc cho mọi thế hệ.',
          'Đặc biệt, trong Kỷ yếu Hội thảo Khoa học Thành ủy TP.HCM (12/2026), Sở Dân tộc và Tôn giáo TP.HCM đã nêu bật Tổ đình Chùa Hội Khánh như một hình mẫu tiêu biểu của Không gian Văn hóa Hồ Chí Minh trong cơ sở tôn giáo, nơi đặt trang trọng lời dạy của Bác về đạo Phật bên di ảnh Người.',
        ],
        coreValues: [
          'Di sản lịch sử – văn hóa đặc sắc gắn liền giữa gia đình Bác Hồ và quê hương Đất Thủ.',
          'Minh chứng sống động cho tinh thần đoàn kết tôn giáo, gắn đạo với đời, “tốt đời, đẹp đạo”.',
        ],
        originalExcerpt:
          '“Tôn chỉ mục đích của đạo Phật nhằm xây dựng cuộc đời thuần mỹ, chí thiện, bình đẳng, yên vui và no ấm.”',
        citation: 'Hồ sơ Di tích Quốc gia Chùa Hội Khánh & Tham luận Sở Dân tộc – Tôn giáo TP.HCM (Kỷ yếu 12/2026)',
        discussionQuestions: [
          'Phường Thủ Dầu Một cần làm gì để phát huy hơn nữa giá trị Khu lưu niệm Cụ Phó bảng Nguyễn Sinh Sắc và KGVH tại Tổ đình Chùa Hội Khánh gắn với du lịch văn hóa?',
        ],
        thuDauMotLesson:
          'Phát huy mạnh mẽ mô hình KGVH Hồ Chí Minh trong các cơ sở tôn giáo gắn với thiện nguyện, Bếp cơm 0 đồng và du lịch văn hóa Đất Thủ.',
      },
      {
        id: 'mn-03-thanh-dong',
        code: 'DẤU ẤN 03',
        title: 'Tháng 2/1946 — Tặng đồng bào Nam Bộ danh hiệu “Thành đồng Tổ quốc” & Thư 31/5/1946',
        timeAndPlace: 'Tháng 2 & ngày 31/5/1946 · Hà Nội gửi đồng bào Nam Bộ',
        badge: 'Chân lý Bất hủ',
        imageUrl: '/assets/hcm-space/ben-nha-rong-06.jpg',
        archivalSpecs: 'Hồ Chí Minh Toàn tập, Tập 4 · Danh hiệu “Thành đồng Tổ quốc” (02/1946) & Thư gửi đồng bào Nam Bộ (31/5/1946).',
        summary:
          'Ghi nhận khí phách kiên cường của Nam Bộ kháng chiến từ 23/9/1945 và khẳng định chân lý thống nhất Bắc – Nam không thể chia cắt trước khi sang Pháp đàm phán.',
        historicalContext:
          'Ngay sau ngày Độc lập 21 ngày (23/9/1945), thực dân Pháp nổ súng gây hấn ở Sài Gòn và âm mưu lập “Nam Kỳ tự trị” để chia cắt Việt Nam. Trước khi lên đường sang Pháp dự Hội nghị Fontainebleau, Chủ tịch Hồ Chí Minh đã viết bức thư lịch sử ngày 31/5/1946 gửi đồng bào Nam Bộ.',
        fullAnalysis: [
          'Danh hiệu “Thành đồng Tổ quốc” mà Chủ tịch Hồ Chí Minh trao tặng tháng 2/1946 là sự ghi nhận cao quý nhất dành cho tinh thần chiến đấu đi trước về sau của quân dân Nam Bộ, trong đó có nhân dân Thủ Dầu Một anh hùng.',
          'Trong bức thư ngày 31/5/1946, Bác nhấn mạnh: “Tôi xin hứa với đồng bào rằng: Hồ Chí Minh không phải là người bán nước” và khẳng định chân lý bất diệt “Sông có thể cạn, núi có thể mòn, song chân lý đó không bao giờ thay đổi” — củng cố niềm tin sắt đá của đồng bào miền Nam vào Chính phủ và Bác Hồ.',
        ],
        coreValues: [
          'Tôn vinh bản lĩnh “đi trước về sau” của quân dân Nam Bộ thành đồng.',
          'Xác lập chân lý địa lý – lịch sử – nhân tâm: Việt Nam là một khối thống nhất bất khả xâm phạm.',
        ],
        originalExcerpt:
          '“Đồng bào Nam Bộ là dân nước Việt Nam. Sông có thể cạn, núi có thể mòn, song chân lý đó không bao giờ thay đổi!”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 280',
        discussionQuestions: [
          'Truyền thống “Nam Bộ thành đồng” tạo sức mạnh tinh thần gì cho nhân dân Phường Thủ Dầu Một khi hòa mình vào đại gia đình TP. Hồ Chí Minh từ 01/7/2025?',
        ],
        thuDauMotLesson:
          'Củng cố khối đại đoàn kết toàn dân tại Phường Thủ Dầu Một sau dấu mốc sáp nhập và trực thuộc TP. Hồ Chí Minh (01/7/2025).',
      },
      {
        id: 'mn-04-vu-sua-trai-tim',
        code: 'DẤU ẤN 04',
        title: '1955–1963 — Cây vú sữa miền Nam, “Miền Nam trong trái tim tôi” & từ chối Huân chương Sao Vàng',
        timeAndPlace: '1955–1963 · Khu di tích Phủ Chủ tịch, Hà Nội',
        badge: 'Tình cảm thiêng liêng',
        imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
        archivalSpecs: 'Tư liệu gốc Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch · Hồ Chí Minh Toàn tập, Tập 13–14.',
        summary:
          'Ba câu chuyện cảm động bậc nhất thể hiện tấm lòng đau đáu ngày đêm hướng về miền Nam ruột thịt của Chủ tịch Hồ Chí Minh.',
        historicalContext:
          'Trong những năm đất nước tạm thời chia cắt hai miền Bắc – Nam, Bác Hồ luôn trăn trở mỗi khi nghe tin đồng bào miền Nam chịu cảnh đàn áp, tàn sát. Người từng nghẹn ngào: “Một ngày mà Tổ quốc chưa thống nhất, đồng bào còn chịu khổ, là một ngày tôi ăn không ngon, ngủ không yên”.',
        fullAnalysis: [
          'Đầu năm 1955, nhận cây vú sữa nhỏ do đồng bào xã Trí Phải (Cà Mau) gửi theo tàu tập kết ra Bắc, Bác tự tay trồng trước cửa nhà sàn, hằng ngày chăm tưới và dặn cảnh vệ bện rơm giữ ấm cho cây qua mùa đông giá rét miền Bắc.',
          'Năm 1962, tiếp đoàn đại biểu Mặt trận Dân tộc Giải phóng miền Nam Việt Nam, Bác đặt bàn tay lên ngực trái nói trong xúc động: “Miền Nam luôn luôn ở trong trái tim tôi”. Một năm sau (1963), khi Quốc hội quyết định tặng Bác Huân chương Sao Vàng — huân chương cao quý nhất — Bác trân trọng xin hoãn để chờ ngày miền Nam hoàn toàn giải phóng, đồng bào miền Nam sẽ tự tay trao cho Bác.',
        ],
        coreValues: [
          'Tình yêu thương đồng bào sâu nặng vượt lên mọi danh vị, vinh hoa cá nhân.',
          'Đức tính khiêm tốn, chí công vô tư hiếm có của một vị lãnh tụ kiệt xuất.',
        ],
        originalExcerpt:
          '“Chờ đến ngày miền Nam hoàn toàn giải phóng, Tổ quốc hòa bình thống nhất, Bắc Nam sum họp một nhà, Quốc hội sẽ cho phép đồng bào miền Nam trao cho tôi Huân chương cao quý.”',
        citation: 'Khu Di tích Phủ Chủ tịch & Hồ Chí Minh Toàn tập, Tập 14',
        discussionQuestions: [
          'Từ tấm gương khiêm tốn từ chối Huân chương Sao Vàng của Bác, mỗi cán bộ rút ra bài học gì về chống bệnh thành tích và đặt lợi ích nhân dân lên trên hết?',
        ],
        thuDauMotLesson:
          'Nuôi dưỡng văn hóa nghĩa tình, sống vì cộng đồng, đặt lợi ích nhân dân lên trên lợi ích cá nhân trong từng cán bộ, đảng viên.',
      },
      {
        id: 'mn-05-dai-thang-1975',
        code: 'DẤU ẤN 05',
        title: '30/4/1975 — Chiến dịch Hồ Chí Minh toàn thắng & Giải phóng Thủ Dầu Một',
        timeAndPlace: 'Ngày 30/4/1975 · Nhà việc Phú Cường (Phường Thủ Dầu Một) & Dinh Độc Lập, TP. Hồ Chí Minh',
        badge: 'Thống nhất Non sông',
        imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
        archivalSpecs: 'Lịch sử Đảng bộ Thủ Dầu Một (600 trang) · Chiến dịch Hồ Chí Minh lịch sử (26–30/4/1975).',
        summary:
          'Thực hiện trọn vẹn ước nguyện “Bắc – Nam sum họp” trong Di chúc Bác Hồ; sáng 30/4/1975 cờ cách mạng tung bay trên nóc Nhà việc Phú Cường (nay là Nhà Truyền Thống Phường Thủ Dầu Một) và Dinh Độc Lập.',
        historicalContext:
          'Thực hiện lời dạy “Đánh cho Mỹ cút, đánh cho ngụy nhào”, Bộ Chính trị quyết định đặt tên chiến dịch quyết chiến chiến lược giải phóng Sài Gòn – Gia Định là Chiến dịch Hồ Chí Minh. Sáng 30/4/1975, lực lượng vũ trang và nhân dân Đất Thủ nổi dậy giải phóng thị xã Thủ Dầu Một, góp phần vào đại thắng mùa Xuân 1975.',
        fullAnalysis: [
          'Ngày 02/7/1976, Quốc hội khóa VI nước CHXHCN Việt Nam chính thức quyết định đổi tên thành phố Sài Gòn – Gia Định thành Thành phố Hồ Chí Minh — vinh dự thiêng liêng của thành phố nơi Bác ra đi tìm đường cứu nước.',
          'Từ ngày 01/7/2025, Phường Thủ Dầu Một chính thức trở thành một phần của Thành phố Hồ Chí Minh, nối tiếp mạch nguồn lịch sử anh hùng từ Nhà việc Phú Cường (1945–1975) vào kỷ nguyên phát triển siêu đô thị văn minh, hiện đại, nghĩa tình.',
        ],
        coreValues: [
          'Hiện thực hóa trọn vẹn khát vọng độc lập – thống nhất suốt đời của Chủ tịch Hồ Chí Minh.',
          'Gắn liền truyền thống anh hùng của Đất Thủ với sứ mệnh xây dựng Thành phố mang tên Bác.',
        ],
        originalExcerpt:
          '“Tiến lên! Chiến sĩ, đồng bào / Bắc – Nam sum họp, Xuân nào vui hơn!” (Thơ chúc Tết Xuân Kỷ Dậu 1969)',
        citation: 'Lịch sử Đảng bộ Thủ Dầu Một (600 trang) & Hồ Chí Minh Toàn tập',
        discussionQuestions: [
          'Làm thế nào để mỗi buổi tham quan Nhà Truyền Thống Phường Thủ Dầu Một (trực tiếp và 3D VR) thực sự chạm đến cảm xúc tự hào của học sinh, thanh niên?',
        ],
        thuDauMotLesson:
          'Bảo tồn, số hóa 3D Nhà Truyền Thống Phường Thủ Dầu Một để thế hệ trẻ không bao giờ quên cội nguồn giải phóng.',
      },
    ],
  },

  // =========================================================================
  // CHUYÊN ĐỀ 03: BỘ SẮC LỆNH & BỨC THƯ KINH ĐIỂN VỀ DÂN CHỦ, GIÁO DỤC, CÔNG VỤ
  // =========================================================================
  {
    id: 'ch-van-kien',
    number: '03',
    shortTitle: 'Văn kiện & Bức thư',
    fullTitle: 'Chuyên đề 03: Những Bức Thư & Văn Kiện Kinh Điển Của Bác Về Chính Quyền, Giáo Dục, Kinh Tế, Y Tế',
    subtitle: 'Tư tưởng quản trị quốc gia và phụng sự nhân dân xuyên suốt trên mọi lĩnh vực đời sống xã hội',
    overview:
      'Chỉ trong những năm đầu lập nước và kháng chiến, Chủ tịch Hồ Chí Minh đã viết nhiều bức thư ngắn gọn nhưng chứa đựng tầm nhìn đi trước thời đại về độc lập dân tộc, giáo dục, công thương, chính quyền cơ sở và y đức — đến nay vẫn là kim chỉ nam hành động cho từng ngành, từng cấp.',
    items: [
      {
        id: 'vk-01-tuyen-ngon',
        code: 'VĂN KIỆN 01',
        title: 'Tuyên ngôn Độc lập (02/9/1945) — Khai sinh nước Việt Nam Dân chủ Cộng hòa',
        timeAndPlace: 'Ngày 02/9/1945 · Quảng trường Ba Đình, Hà Nội',
        badge: 'Áng thiên cổ hùng văn',
        imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
        archivalSpecs: 'Soạn thảo tại số 48 Hàng Ngang (28–30/8/1945) · Công bố chiều 02/9/1945 · Bản ghi âm lưu tại VOV & Lưu trữ Quốc gia III.',
        summary:
          'Khẳng định quyền bình đẳng, quyền sống, quyền tự do và quyền mưu cầu hạnh phúc của dân tộc Việt Nam trước toàn thế giới, mở ra kỷ nguyên độc lập, tự do.',
        historicalContext:
          'Sau thắng lợi thần tốc của Cách mạng Tháng Tám 1945 (tại Thủ Dầu Một giành chính quyền ngày 25/8/1945), Chủ tịch Hồ Chí Minh soạn thảo bản Tuyên ngôn Độc lập tại căn gác nhỏ số 48 Hàng Ngang và đọc trước hơn 50 vạn đồng bào tại Quảng trường Ba Đình.',
        fullAnalysis: [
          'Bằng nghệ thuật lập luận pháp lý sắc bén, Chủ tịch Hồ Chí Minh trích dẫn chính Tuyên ngôn Độc lập Mỹ (1776) và Tuyên ngôn Nhân quyền và Dân quyền Pháp (1791) để “suy rộng ra” thành chân lý của thời đại: tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do.',
          'Giữa bài đọc trang nghiêm, Bác bỗng dừng lại hỏi một câu giản dị mà xúc động lòng người: “Tôi nói đồng bào nghe rõ không?”. Khoảnh khắc ấy xóa nhòa mọi khoảng cách giữa vị Chủ tịch nước với Nhân dân, xác lập phong cách gần dân độc nhất vô nhị.',
        ],
        coreValues: [
          'Nâng tầm quyền con người thành quyền dân tộc tự quyết có giá trị phổ quát toàn nhân loại.',
          'Đặt nền tảng pháp lý quốc tế cho nước Việt Nam độc lập, tự do.',
        ],
        originalExcerpt:
          '“Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do, độc lập. Toàn thể dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mạng và của cải để giữ vững quyền tự do, độc lập ấy.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 1–3',
        discussionQuestions: [
          'Câu hỏi giản dị “Tôi nói đồng bào nghe rõ không?” giữa lễ Độc lập thể hiện bài học gì về phong cách lãnh đạo gần dân, trọng dân?',
        ],
        thuDauMotLesson:
          'Bồi đắp niềm tự hào công dân và ý thức thượng tôn Hiến pháp, pháp luật trong mọi tầng lớp nhân dân Phường Thủ Dầu Một.',
      },
      {
        id: 'vk-02-khai-truong',
        code: 'VĂN KIỆN 02',
        title: 'Thư gửi các học sinh nhân ngày khai trường đầu tiên (Tháng 9/1945)',
        timeAndPlace: 'Tháng 9/1945 · Gửi toàn thể học sinh nước Việt Nam Dân chủ Cộng hòa',
        badge: 'Giáo dục & Thế hệ trẻ',
        imageUrl: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
        archivalSpecs: 'Đăng tải tháng 9/1945 · Hồ Chí Minh Toàn tập, Tập 4, tr. 32–34.',
        summary:
          'Bức thư chan chứa yêu thương đặt niềm tin lớn lao vào sứ mệnh học tập của thế hệ trẻ để đưa Việt Nam sánh vai cùng các cường quốc năm châu.',
        historicalContext:
          'Tháng 9/1945 đánh dấu năm học đầu tiên học sinh Việt Nam thoát khỏi nền giáo dục nô lệ thực dân, được cắp sách đến trường học hoàn toàn bằng tiếng mẹ đẻ dưới bầu trời độc lập.',
        fullAnalysis: [
          'Chủ tịch Hồ Chí Minh khẳng định nền giáo dục mới là nền giáo dục “hoàn toàn Việt Nam”, đào tạo các em trở thành những người công dân hữu ích, phát triển hoàn toàn những năng lực sẵn có của mỗi em.',
          'Câu văn “sánh vai với các cường quốc năm châu” đã trở thành khát vọng phát triển xuyên suốt của đất nước, thôi thúc biết bao thế hệ học sinh, sinh viên nỗ lực học tập, làm chủ khoa học – công nghệ.',
        ],
        coreValues: [
          'Khẳng định giáo dục là quốc sách hàng đầu quyết định vận mệnh và vị thế quốc gia.',
          'Kết hợp học tri thức hiện đại với rèn luyện đạo đức theo 5 Điều Bác Hồ dạy.',
        ],
        originalExcerpt:
          '“Non sông Việt Nam có trở nên tươi đẹp hay không, dân tộc Việt Nam có bước tới đài vinh quang để sánh vai với các cường quốc năm châu được hay không, chính là nhờ một phần lớn ở công học tập của các em.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 32–34',
        discussionQuestions: [
          'Các trường học tại Phường Thủ Dầu Một cần đổi mới Không gian Văn hóa Hồ Chí Minh thế nào để học sinh vừa học giỏi tri thức số vừa rèn luyện tốt 5 Điều Bác Hồ dạy?',
        ],
        thuDauMotLesson:
          'Động lực xây dựng Không gian Văn hóa Hồ Chí Minh trong các trường học Phường Thủ Dầu Một (THCS Nguyễn Viết Xuân, TH Phú Cường...).',
      },
      {
        id: 'vk-03-cong-thuong',
        code: 'VĂN KIỆN 03',
        title: 'Thư gửi giới Công thương Việt Nam (13/10/1945)',
        timeAndPlace: 'Ngày 13/10/1945 · Khởi nguồn Ngày Doanh nhân Việt Nam (13/10)',
        badge: 'Kinh tế & Doanh nhân',
        imageUrl: '/assets/hcm-space/duong-sach.jpg',
        archivalSpecs: 'Đăng trên Báo Cứu Quốc ngày 13/10/1945 · Hồ Chí Minh Toàn tập, Tập 4, tr. 53.',
        summary:
          'Khẳng định sớm vai trò trụ cột của giới công thương, doanh nhân trong công cuộc kiến thiết nền kinh tế quốc dân thịnh vượng và kêu gọi doanh nhân đồng hành cùng Chính phủ.',
        historicalContext:
          'Chỉ hơn một tháng sau Quốc khánh, giữa bộn bề khó khăn kinh tế, Chủ tịch Hồ Chí Minh đã viết thư gửi giới Công thương, trân trọng mời gọi các nhà tư sản dân tộc, thương nhân tham gia Công thương Cứu quốc đoàn.',
        fullAnalysis: [
          'Bức thư thể hiện tầm nhìn kinh tế cực kỳ cởi mở, hiện đại và nhân văn của Hồ Chí Minh: Người đặt lợi ích của doanh nhân gắn liền với sự phồn vinh của quốc gia, đồng thời cam kết “Chính phủ, Nhân dân và tôi sẽ tận tâm giúp giới công thương trong công cuộc kiến thiết này”.',
          'Ngày 20/9/2004, Thủ tướng Chính phủ chính thức lấy ngày 13/10 hằng năm là Ngày Doanh nhân Việt Nam để khắc ghi tư tưởng trọng dụng doanh nhân của Bác.',
        ],
        coreValues: [
          'Xác lập mối quan hệ đồng hành tin cậy giữa Chính phủ và cộng đồng doanh nghiệp, hộ kinh doanh.',
          'Đề cao đạo đức kinh doanh, gắn lợi ích doanh nghiệp với trách nhiệm xã hội và lợi ích dân tộc.',
        ],
        originalExcerpt:
          '“Việc nước và việc nhà bao giờ cũng đi đôi với nhau. Nền kinh tế quốc dân thịnh vượng nghĩa là các sự kinh doanh của các nhà công nghiệp, thương nghiệp thịnh vượng.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 53',
        discussionQuestions: [
          'Chính quyền Phường Thủ Dầu Một cần hỗ trợ gì để tiểu thương Chợ Thủ và doanh nghiệp địa phương thuận lợi trong thủ tục hành chính và chuyển đổi số?',
        ],
        thuDauMotLesson:
          'Đồng hành cùng hộ kinh doanh, tiểu thương Chợ Thủ và doanh nghiệp Phường Thủ Dầu Một chuyển đổi số, phát triển kinh tế đô thị văn minh.',
      },
      {
        id: 'vk-04-ubnd-1945',
        code: 'VĂN KIỆN 04',
        title: 'Thư gửi Ủy ban nhân dân các kỳ, tỉnh, huyện và làng (17/10/1945)',
        timeAndPlace: 'Ngày 17/10/1945 · Gửi toàn hệ thống chính quyền cơ sở cả nước',
        badge: 'Hiến chương Đạo đức Công vụ',
        imageUrl: '/assets/hcm-space/khu-pho.jpg',
        archivalSpecs: 'Đăng trên Báo Cứu Quốc số 69 ngày 17/10/1945 · Hồ Chí Minh Toàn tập, Tập 4, tr. 64–66.',
        summary:
          'Bản hiến chương đầu tiên về đạo đức công vụ của chính quyền cách mạng: nghiêm khắc chỉ rõ 6 căn bệnh cần trừ bỏ và khẳng định cán bộ là công bộc của dân.',
        historicalContext:
          'Khi chính quyền nhân dân ở địa phương mới thành lập, bên cạnh số đông cán bộ tận tụy, vẫn có những nơi xuất hiện thói quan liêu, hách dịch, tư lợi. Chủ tịch Hồ Chí Minh đã viết bức thư thẳng thắn, sâu sắc để chấn chỉnh kịp thời.',
        fullAnalysis: [
          'Bác chỉ rõ 6 lầm lỗi nặng mà cán bộ chính quyền tuyệt đối phải tránh: (1) Trái phép; (2) Cậy thế; (3) Hủ hóa; (4) Tư túng; (5) Chia rẽ; (6) Kiêu ngạo. Người cảnh báo thẳng: “Nếu không sợ lỗi mà cố sửa chữa, thì nhân dân sẽ yêu mến; trái lại thì nhân dân sẽ oán ghét”.',
          'Bức thư đặt ra chuẩn mực bất biến của nền hành chính phục vụ: cán bộ không phải là “quan cách mạng” mà là người gánh việc chung cho dân, lấy niềm tin và sự hài lòng của dân làm thước đo duy nhất.',
        ],
        coreValues: [
          'Xác định rõ bản chất chính quyền: “đều là công bộc của dân”.',
          'Nguyên tắc vàng của mọi quyết định công vụ: “Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh”.',
        ],
        originalExcerpt:
          '“Các cơ quan của Chính phủ từ toàn quốc cho đến các làng, đều là công bộc của dân, nghĩa là để gánh việc chung cho dân, chứ không phải để đè đầu dân như trong thời kỳ dưới quyền thống trị của Pháp, Nhật. Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 64–66',
        discussionQuestions: [
          'Trong 6 căn bệnh Bác nêu năm 1945 (trái phép, cậy thế, hủ hóa, tư túng, chia rẽ, kiêu ngạo), biểu hiện nào cần cảnh giác nhất trong thực thi công vụ hiện nay?',
        ],
        thuDauMotLesson:
          'Cụ thể hóa trực tiếp thành quy tắc “4 Xin – 4 Luôn” và cơ chế “6 Rõ” tại Bộ phận Một cửa UBND Phường Thủ Dầu Một.',
      },
      {
        id: 'vk-05-y-te-1955',
        code: 'VĂN KIỆN 05',
        title: 'Thư gửi Hội nghị cán bộ Y tế (27/02/1955) — “Lương y phải như từ mẫu”',
        timeAndPlace: 'Ngày 27/02/1955 · Khởi nguồn Ngày Thầy thuốc Việt Nam (27/02)',
        badge: 'Y đức & Nhân văn',
        imageUrl: '/assets/hcm-space/hoasen.png',
        archivalSpecs: 'Đăng trên Báo Nhân Dân số 362 ngày 27/02/1955 · Hồ Chí Minh Toàn tập, Tập 9, tr. 343.',
        summary:
          'Đặt nền tảng y đức cho ngành y tế Việt Nam với 3 căn dặn cốt lõi: đoàn kết thật thà, thương yêu chăm sóc người bệnh như ruột thịt, và xây dựng nền y học khoa học – dân tộc – đại chúng.',
        historicalContext:
          'Miền Bắc vừa giải phóng sau 9 năm kháng chiến chống Pháp, đội ngũ y bác sĩ từ chiến khu và vùng mới giải phóng cùng hội tụ xây dựng ngành y tế phục vụ nhân dân.',
        fullAnalysis: [
          'Bức thư chỉ hơn 300 chữ nhưng khái quát trọn vẹn triết lý y học nhân bản của Hồ Chí Minh: người thầy thuốc không chỉ giỏi chuyên môn mà trước hết phải giàu lòng thương người, xem nỗi đau của người bệnh như nỗi đau của chính mình.',
          'Bác còn định hướng tầm nhìn kết hợp tinh hoa y học cổ truyền phương Đông với thành tựu y học hiện đại phương Tây để chăm sóc sức khỏe toàn dân với chi phí hợp lý nhất.',
        ],
        coreValues: [
          'Y đức đặt lên hàng đầu: “Lương y phải như từ mẫu”.',
          'Xây dựng nền y học dựa trên 3 nguyên tắc: Khoa học, Dân tộc và Đại chúng.',
        ],
        originalExcerpt:
          '“Người bệnh phó thác tính mệnh của họ nơi các cô, các chú. Chính phủ phó thác cho các cô, các chú việc chữa bệnh tật và giữ sức khỏe cho đồng bào. Đó là một nhiệm vụ rất vẻ vang. Vì vậy, cán bộ cần phải thương yêu, săn sóc người bệnh như anh em ruột thịt của mình, coi họ đau đớn cũng như mình đau đớn. Lương y phải như từ mẫu.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 9, tr. 343',
        discussionQuestions: [
          'Trạm Y tế Phường và các khu phố có thể phối hợp triển khai mô hình “Ngân hàng thiết bị y tế cộng đồng” thế nào để lan tỏa tinh thần “Lương y như từ mẫu”?',
        ],
        thuDauMotLesson:
          'Lan tỏa tinh thần chăm lo sức khỏe cộng đồng tại Trạm Y tế Phường và mô hình Ngân hàng thiết bị y tế cộng đồng 0 đồng.',
      },
    ],
  },

  // =========================================================================
  // CHUYÊN ĐỀ 04: HỆ THỐNG TƯ TƯỞNG, ĐẠO ĐỨC, PHƯƠNG PHÁP & PHONG CÁCH HỒ CHÍ MINH
  // =========================================================================
  {
    id: 'ch-tu-tuong-chi-thi-07',
    number: '04',
    shortTitle: 'Tư tưởng & Chỉ thị 07',
    fullTitle: 'Chuyên đề 04: Hệ Thống 4 Trụ Cột Tư Tưởng, Đạo Đức, Phương Pháp, Phong Cách Hồ Chí Minh (Chỉ Thị 07-CT/TW)',
    subtitle: 'Khung lý luận và thực hành chuẩn mực gắn với Quy định 144-QĐ/TW, Chỉ thị 21-CT/TU và Kế hoạch 138-KH/TU',
    overview:
      'Chỉ thị số 07-CT/TW (13/7/2026) đánh dấu bước chuyển chiến lược từ “học tập” sang “thực hành thường xuyên, thực chất”, chính thức đặt “Phương pháp Hồ Chí Minh” thành trụ cột cốt lõi ngang hàng với tư tưởng, đạo đức và phong cách.',
    items: [
      {
        id: 'tt-01-tu-tuong',
        code: 'TRỤ CỘT 01',
        title: 'Tư tưởng Hồ Chí Minh — Độc lập dân tộc gắn liền CNXH & Nhà nước vì Nhân dân',
        timeAndPlace: 'Hệ thống quan điểm toàn diện, sâu sắc về những vấn đề cơ bản của cách mạng Việt Nam',
        badge: 'Nền tảng tư tưởng',
        imageUrl: '/assets/hcm-space/tieusu1-1911.png',
        archivalSpecs: 'Văn kiện Đại hội XI, XIII của Đảng · Hồ Chí Minh Toàn tập (15 tập).',
        summary:
          'Kết tinh truyền thống yêu nước Việt Nam, tinh hoa văn hóa nhân loại và chủ nghĩa Mác – Lênin, đặt Nhân dân ở vị trí trung tâm, mục tiêu và động lực của mọi phát triển.',
        historicalContext:
          'Được hình thành qua 30 năm khảo nghiệm thực tiễn thế giới và kiểm chứng thắng lợi qua Cách mạng Tháng Tám 1945, hai cuộc kháng chiến giải phóng dân tộc và công cuộc đổi mới đất nước.',
        fullAnalysis: [
          'Cốt lõi nhất của Tư tưởng Hồ Chí Minh là độc lập dân tộc gắn liền với chủ nghĩa xã hội — tức độc lập phải mang lại cơm no, áo ấm, quyền tự do và hạnh phúc thật sự cho từng người dân.',
          'Trong tư tưởng về Nhà nước, Bác khẳng định quyền hành và lực lượng đều ở nơi dân; xây dựng khối đại đoàn kết toàn dân tộc không phân biệt tôn giáo, dân tộc, vùng miền chính là nguồn sức mạnh vô địch.',
        ],
        coreValues: [
          'Độc lập dân tộc gắn với tự do, ấm no, hạnh phúc thật sự của Nhân dân.',
          'Đại đoàn kết toàn dân tộc là chiến lược lâu dài, quyết định mọi thắng lợi.',
          'Xây dựng Đảng thật sự là đạo đức, là văn minh.',
        ],
        originalExcerpt:
          '“Nếu nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì. Nước độc lập phải làm cho dân có ăn, làm cho dân có mặc, làm cho dân có chỗ ở, làm cho dân được học hành.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 64',
        discussionQuestions: [
          'Quan điểm “dân có ăn, có mặc, có chỗ ở, được học hành” đặt ra yêu cầu gì trong công tác chăm lo an sinh và giáo dục tại Phường Thủ Dầu Một hiện nay?',
        ],
        thuDauMotLesson:
          'Mọi chủ trương, công trình tại Phường Thủ Dầu Một đều xuất phát từ lợi ích thiết thực và mức độ hài lòng của bà con khu phố.',
      },
      {
        id: 'tt-02-dao-duc',
        code: 'TRỤ CỘT 02',
        title: 'Đạo đức Hồ Chí Minh — Cần, Kiệm, Liêm, Chính, Chí công vô tư & Quy định 144-QĐ/TW',
        timeAndPlace: 'Hệ chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới',
        badge: 'Gốc của người cách mạng',
        imageUrl: '/assets/hcm-space/hoasen.png',
        archivalSpecs: 'Tác phẩm Đạo đức cách mạng (1958) · Quy định 144-QĐ/TW (09/5/2024) · Quy định 207-QĐ/TW (26/7/2026).',
        summary:
          'Đạo đức là gốc, là nền tảng của người cán bộ; phải rèn luyện bền bỉ hằng ngày như “ngọc càng mài càng sáng, vàng càng luyện càng trong”, kiên quyết quét sạch chủ nghĩa cá nhân.',
        historicalContext:
          'Bộ Chính trị ban hành Quy định 144-QĐ/TW (09/5/2024) xác lập 5 chuẩn mực đạo đức cách mạng và Quy định 207-QĐ/TW (26/7/2026) về trách nhiệm nêu gương, kỷ luật thực thi công vụ.',
        fullAnalysis: [
          'Bác ví 4 đức Cần – Kiệm – Liêm – Chính như 4 mùa của trời, 4 phương của đất: thiếu một đức thì không thành người. Đặc biệt, trong tác phẩm cuối cùng về xây dựng Đảng (03/02/1969), Bác chỉ mặt chủ nghĩa cá nhân là “giặc nội xâm” đẻ ra trăm thứ bệnh nguy hiểm.',
          'Quy định 144-QĐ/TW kế thừa trọn vẹn tư tưởng ấy với tinh thần “6 dám” (dám nghĩ, dám nói, dám làm, dám chịu trách nhiệm, dám đổi mới sáng tạo, dám đương đầu với khó khăn thử thách vì lợi ích chung).',
        ],
        coreValues: [
          'Cần: Siêng năng, chăm chỉ, làm việc có kế hoạch, sáng tạo, năng suất cao.',
          'Kiệm: Tiết kiệm sức lao động, thì giờ, tiền của dân và Nhà nước; kiên quyết chống lãng phí.',
          'Liêm – Chính – Chí công vô tư: Trong sạch, thẳng thắn, đặt lợi ích chung lên trên hết.',
        ],
        originalExcerpt:
          '“Trời có bốn mùa: Xuân, Hạ, Thu, Đông. Đất có bốn phương: Đông, Tây, Nam, Bắc. Người có bốn đức: Cần, Kiệm, Liêm, Chính. Thiếu một mùa, thì không thành trời. Thiếu một phương, thì không thành đất. Thiếu một đức, thì không thành người.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 117 · Quy định 144-QĐ/TW',
        discussionQuestions: [
          'Làm thế nào để việc thực hành tiết kiệm, chống lãng phí thời gian và ngân sách công trở thành thói quen tự giác hằng ngày tại cơ quan, chi bộ?',
        ],
        thuDauMotLesson:
          'Mỗi đảng viên định kỳ tự chấm điểm trên công cụ Tự soi Quy định 144 & Chỉ thị 07 ngay trên Cổng Thực hành của Phường.',
      },
      {
        id: 'tt-03-phuong-phap',
        code: 'TRỤ CỘT 03 · ĐIỂM MỚI CT07',
        title: 'Phương pháp Hồ Chí Minh — Điều tra thực tiễn, Dân vận khéo & Phân công “6 Rõ”',
        timeAndPlace: 'Trọng tâm đột phá của Chỉ thị 07-CT/TW (13/7/2026) & Kế hoạch 138-KH/TU (06/10/2026)',
        badge: 'Đột phá Chỉ thị 07',
        imageUrl: '/assets/hcm-space/khu-pho.jpg',
        archivalSpecs: 'Chỉ thị 07-CT/TW (13/7/2026) · Kế hoạch 138-KH/TU (06/10/2026) · Kỷ yếu Hội thảo Thành ủy TP.HCM (12/2026).',
        summary:
          'Cách làm việc khoa học, sâu sát cơ sở, nói ngắn gọn, chống bệnh hình thức, phân công rạch ròi theo nguyên tắc “6 Rõ” và kiểm tra đôn đốc đến khi ra sản phẩm đo lường được.',
        historicalContext:
          'Thực tiễn cho thấy nhiều nơi học tập tốt nhưng khâu tổ chức thực hiện còn yếu, họp nhiều làm ít, né tránh đùn đẩy. Vì vậy Chỉ thị 07-CT/TW chính thức bổ sung “Phương pháp Hồ Chí Minh” để tạo đột phá về năng lực thực thi.',
        fullAnalysis: [
          'Phương pháp Hồ Chí Minh gồm 5 bước thực chiến: (1) Điều tra, nghiên cứu bám sát thực tiễn (“Không điều tra, không có quyền nói”); (2) Xác định đúng trọng tâm, việc gì lợi cho dân làm ngay; (3) Phân công khoa học theo “6 Rõ” (Rõ người · Rõ việc · Rõ thời gian · Rõ trách nhiệm · Rõ sản phẩm · Rõ thẩm quyền); (4) Dân vận khéo tạo đồng thuận; (5) Kiểm tra, sơ kết đến cùng.',
          'Khi vận dụng đúng Phương pháp Hồ Chí Minh, mỗi cuộc họp Chi bộ sẽ ngắn gọn dưới 60 phút nhưng ra ngay danh mục phần việc cụ thể phục vụ bà con khu phố.',
        ],
        coreValues: [
          'Bám sát thực tiễn cơ sở, lắng nghe trực tiếp người dân trước khi ban hành quyết định.',
          'Chấm dứt tình trạng làm việc hình thức, chung chung bằng phiếu công việc “6 Rõ”.',
          'Nêu gương đi đầu: “Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn”.',
        ],
        originalExcerpt:
          '“Cán bộ là cái gốc của mọi công việc. Muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém... Không điều tra, không có quyền nói.”',
        citation: 'Tác phẩm Sửa đổi lối làm việc (1947) & Chỉ thị 07-CT/TW (13/7/2026)',
        discussionQuestions: [
          'Chi bộ/đơn vị bạn đang có khâu nào dễ bị chậm hoặc hình thức nhất, và áp dụng “6 Rõ” sẽ tháo gỡ điểm nghẽn đó ra sao?',
        ],
        thuDauMotLesson:
          'Triển khai trực tiếp qua Nhật ký Thực hành “6 Rõ”, 05 Tình huống Phương pháp Hồ Chí Minh và Trợ lý AI Gợi ý Mô hình trên /thuc-hanh-theo-bac.',
      },
      {
        id: 'tt-04-phong-cach',
        code: 'TRỤ CỘT 04',
        title: 'Phong cách Hồ Chí Minh — Giản dị, Dân chủ, Gần dân & Văn hóa công vụ “4 Xin – 4 Luôn”',
        timeAndPlace: 'Chuẩn mực giao tiếp, ứng xử, diễn đạt và lối sống của cán bộ, đảng viên',
        badge: 'Phong cách văn hóa',
        imageUrl: '/assets/hcm-space/duong-sach.jpg',
        archivalSpecs: 'Tác phẩm Dân vận (15/10/1949) · Tham luận Đảng ủy UBND TP.HCM & Sở Nội vụ (Kỷ yếu 12/2026).',
        summary:
          'Phong cách tư duy độc lập sáng tạo, làm việc dân chủ tập thể, diễn đạt ngắn gọn trong sáng, ứng xử nhân ái lịch thiệp và lối sống thanh cao giản dị.',
        historicalContext:
          'Kỷ yếu Hội thảo Khoa học TP.HCM (12/2026) cụ thể hóa phong cách ứng xử gần dân của Bác thành quy tắc văn hóa công vụ “4 Xin – 4 Luôn” áp dụng đồng bộ tại Bộ phận Một cửa 168 phường, xã.',
        fullAnalysis: [
          'Phong cách Hồ Chí Minh đẹp ở sự thống nhất hoàn hảo giữa tư tưởng vĩ đại và đời sống giản dị: đôi dép cao su, chiếc áo kaki bạc màu, căn nhà sàn gỗ mộc mạc nhưng luôn rộng mở đón tiếp đồng bào và bạn bè quốc tế.',
          'Trong giao tiếp công vụ hiện đại, phong cách ấy được lượng hóa thành 4 Xin (Xin chào, Xin lỗi, Xin cảm ơn, Xin phép) và 4 Luôn (Luôn mỉm cười, Luôn nhẹ nhàng, Luôn lắng nghe, Luôn giúp đỡ) — xóa bỏ rào cản hành chính, mang lại sự ấm áp và tin cậy cho người dân.',
        ],
        coreValues: [
          '4 Xin: Xin chào · Xin lỗi · Xin cảm ơn · Xin phép.',
          '4 Luôn: Luôn mỉm cười · Luôn nhẹ nhàng · Luôn lắng nghe · Luôn giúp đỡ.',
          'Phong cách diễn đạt: Viết cho ai xem? Nói cho ai nghe? Ngắn gọn, thiết thực, dễ hiểu, dễ làm.',
        ],
        originalExcerpt:
          '“Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm.” (Tác phẩm Dân vận, 15/10/1949)',
        citation: 'Hồ Chí Minh Toàn tập, Tập 6, tr. 233 · Kỷ yếu Hội thảo TP.HCM (12/2026)',
        discussionQuestions: [
          'Tại quầy tiếp công dân và trong các nhóm Zalo khu phố, việc thực hành “4 Xin – 4 Luôn” mang lại chuyển biến cụ thể gì cho niềm tin của người dân?',
        ],
        thuDauMotLesson:
          'Chuẩn hóa thái độ tiếp dân tại Bộ phận Một cửa UBND Phường và giao tiếp văn minh trên không gian mạng.',
      },
    ],
  },

  // =========================================================================
  // CHUYÊN ĐỀ 05: DANH NHÂN VĂN HÓA THẾ GIỚI (UNESCO 1987) & TẦM VÓC QUỐC TẾ
  // =========================================================================
  {
    id: 'ch-quoc-te',
    number: '05',
    shortTitle: 'UNESCO & Thế giới',
    fullTitle: 'Chuyên đề 05: Nghị Quyết UNESCO 1987 & Chủ Tịch Hồ Chí Minh Trong Lòng Nhân Loại',
    subtitle: 'Nguyên văn tinh thần Nghị quyết 24C/18.65 tôn vinh Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam',
    overview:
      'Tại Khóa họp Đại hội đồng lần thứ 24 ở Paris (20/10 – 20/11/1987), Tổ chức Giáo dục, Khoa học và Văn hóa Liên Hợp Quốc (UNESCO) đã thông qua Nghị quyết 24C/18.65 về việc kỷ niệm 100 năm Ngày sinh của Chủ tịch Hồ Chí Minh — khẳng định tầm vóc vượt thời đại của di sản văn hóa Hồ Chí Minh.',
    items: [
      {
        id: 'qt-01-unesco-1987',
        code: 'NGHỊ QUYẾT UNESCO',
        title: 'Nghị quyết 24C/18.65 của Đại hội đồng UNESCO (Paris, 20/10–20/11/1987)',
        timeAndPlace: 'Khóa họp lần thứ 24 Đại hội đồng UNESCO tại Paris (Cộng hòa Pháp), tháng 11/1987',
        badge: 'Di sản Nhân loại',
        imageUrl: '/assets/hcm-space/quoc-te.jpg',
        archivalSpecs: 'Nghị quyết 24C/18.65 · Biên bản chính thức Khóa họp 24 Đại hội đồng UNESCO (Paris, 1987).',
        summary:
          'UNESCO chính thức ghi nhận Chủ tịch Hồ Chí Minh là “Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam”, khuyến nghị các quốc gia thành viên cùng tổ chức kỷ niệm 100 năm Ngày sinh của Người (1990).',
        historicalContext:
          'Căn cứ Nghị quyết 4.351 kỳ họp thứ 18 về kỷ niệm những nhân cách lớn để lại dấu ấn trên sự phát triển của nhân loại, Đại hội đồng UNESCO đã thông qua Nghị quyết 24C/18.65 với sự ủng hộ rộng rãi của cộng đồng quốc tế.',
        fullAnalysis: [
          'Nghị quyết 24C/18.65 có hai nội dung quyết nghị cốt lõi: (1) Khuyến nghị các nước thành viên tham gia kỷ niệm 100 năm Ngày sinh Chủ tịch Hồ Chí Minh để tuyên truyền rộng rãi tầm vóc vĩ đại của tư tưởng và việc làm của Người; (2) Đề nghị Tổng Giám đốc UNESCO triển khai các biện pháp thích hợp hỗ trợ các hoạt động kỷ niệm, đặc biệt tại Việt Nam.',
          'Sự tôn vinh của UNESCO khẳng định giá trị phổ quát của văn hóa Hồ Chí Minh: không chỉ giải phóng dân tộc mình mà còn cổ vũ khát vọng hòa bình, bình đẳng, tôn trọng bản sắc văn hóa và sự hiểu biết lẫn nhau giữa các dân tộc trên thế giới.',
        ],
        coreValues: [
          'Ghi nhận sự kết hợp hài hòa giữa tầm vóc Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất.',
          'Khẳng định những đóng góp nhiều mặt của Bác trong văn hóa, giáo dục và nghệ thuật là sự kết tinh của truyền thống văn hóa hàng nghìn năm của dân tộc Việt Nam.',
        ],
        originalExcerpt:
          '“Ghi nhận rằng năm 1990 sẽ đánh dấu 100 năm kỷ niệm Ngày sinh của Chủ tịch Hồ Chí Minh, Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam...\nNhận thấy rằng sự đóng góp quan trọng và nhiều mặt của Chủ tịch Hồ Chí Minh trên các lĩnh vực văn hóa, giáo dục và nghệ thuật chính là sự kết tinh của truyền thống văn hóa hàng nghìn năm của dân tộc Việt Nam, và những tư tưởng của Người là hiện thân cho khát vọng của các dân tộc trong việc khẳng định bản sắc văn hóa của mình và thúc đẩy sự hiểu biết lẫn nhau.”',
        citation: 'Nghị quyết số 24C/18.65, Đại hội đồng UNESCO khóa 24 (Paris, 1987)',
        discussionQuestions: [
          'Vì sao UNESCO đánh giá tư tưởng văn hóa Hồ Chí Minh là cầu nối thúc đẩy sự hiểu biết lẫn nhau giữa các dân tộc?',
        ],
        thuDauMotLesson:
          'Khơi dậy niềm tự hào sâu sắc trong nhân dân Phường Thủ Dầu Một khi tham quan Bản đồ thực tế 18 tượng đài Bác Hồ trên 4 châu lục.',
      },
      {
        id: 'qt-02-nhan-dinh-quoc-te',
        code: 'TIẾNG NÓI THẾ GIỚI',
        title: 'Chủ tịch Hồ Chí Minh qua cảm nhận của các nguyên thủ, học giả và bạn bè năm châu',
        timeAndPlace: 'Tuyển chọn các nhận định lịch sử tiêu biểu từ Cuba, Ấn Độ, Pháp, Mỹ, UNESCO',
        badge: 'Tình cảm năm châu',
        imageUrl: '/assets/hcm-space/world-monuments/wm-fr-montreuil.jpg',
        archivalSpecs: 'Tuyển tập Thế giới ca ngợi và thương tiếc Hồ Chủ tịch · NXB Chính trị Quốc gia Sự thật.',
        summary:
          'Sự giản dị, trí tuệ uyên bác và trái tim nhân ái của Chủ tịch Hồ Chí Minh đã chinh phục sự kính trọng của đông đảo chính khách, nhà sử học và nhân dân tiến bộ trên toàn thế giới.',
        historicalContext:
          'Hơn 20 quốc gia trên 4 châu lục (Nga, Pháp, Anh, Hungary, Cuba, Mexico, Argentina, Venezuela, Chile, Dominica, Ấn Độ, Thái Lan, Lào, Singapore, Philippines, Madagascar, Algeria...) đã dựng tượng đài, đặt tên quảng trường, đại lộ và trường học mang tên Hồ Chí Minh.',
        fullAnalysis: [
          'Không chỉ các đồng chí, bạn bè cùng chiến tuyến mà ngay cả nhiều chính khách, nhà báo phương Tây từng gặp gỡ Bác cũng bày tỏ sự khâm phục trước sức hút nhân cách phi thường toát ra từ con người thanh bạch, thông tuệ nhiều ngoại ngữ và am hiểu sâu sắc văn hóa Đông – Tây.',
          'Sự lan tỏa ấy chứng minh sức sống trường tồn của di sản Hồ Chí Minh: một biểu tượng hòa bình, nhân ái và khát vọng tự do chung của toàn nhân loại.',
        ],
        coreValues: [
          'Chủ tịch Fidel Castro (Cuba): “Đồng chí Hồ Chí Minh thuộc lớp những người đặc biệt mà cái chết là mầm mống của sự sống và là nguồn cổ vũ đời đời bất diệt.”',
          'Thủ tướng Jawaharlal Nehru (Ấn Độ): “Chủ tịch Hồ Chí Minh là một con người phi thường, giản dị mà vĩ đại, một biểu tượng cao quý của châu Á.”',
          'Tiến sĩ Modagat Ahmed (Giám đốc UNESCO khu vực châu Á – Thái Bình Dương): “Chỉ có ít nhân vật trong lịch sử trở thành một bộ phận của huyền thoại ngay từ khi còn sống và rõ ràng Hồ Chí Minh là một trong số đó.”',
        ],
        originalExcerpt:
          '“Người sẽ được ghi nhớ không phải chỉ là người giải phóng cho Tổ quốc và nhân dân bị đô hộ, mà còn là một nhà hiền triết hiện đại đã mang lại một viễn cảnh và hy vọng mới cho những người đang đấu tranh không khoan nhượng để loại bỏ bất công, bất bình đẳng khỏi trái đất này.” (Tiến sĩ Modagat Ahmed, UNESCO)',
        citation: 'Tuyển tập Thế giới ca ngợi và thương tiếc Hồ Chủ tịch · NXB Chính trị Quốc gia Sự thật',
        discussionQuestions: [
          'Điều gì ở nhân cách Hồ Chí Minh khiến nhân dân nhiều châu lục khác nhau về văn hóa và thể chế đều trân trọng dựng tượng đài tưởng niệm Người?',
        ],
        thuDauMotLesson:
          'Kết nối trực tiếp với phân hệ Bản đồ Thực tế 18 Tượng đài Hồ Chí Minh trên Thế giới (kèm ảnh thật & tọa độ GPS) tại /trai-nghiem-sang-tao.',
      },
    ],
  },

  // =========================================================================
  // CHUYÊN ĐỀ 06: BẢN SẮC ĐẤT THỦ & KHÔNG GIAN VĂN HÓA HCM PHƯỜNG THỦ DẦU MỘT
  // =========================================================================
  {
    id: 'ch-thu-dau-mot',
    number: '06',
    shortTitle: 'Đất Thủ · TP.HCM',
    fullTitle: 'Chuyên đề 06: Không Gian Văn Hóa Hồ Chí Minh Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    subtitle: 'Từ truyền thống hào hùng Đất Thủ (1923–1945–1975) đến dấu mốc 01/7/2025 và mô hình kiểu mẫu theo Chỉ thị 21-CT/TU',
    overview:
      'Phường Thủ Dầu Một, Thành phố Hồ Chí Minh hội tụ đầy đủ chiều sâu lịch sử, văn hóa làng nghề, cơ sở tôn giáo gắn với gia đình Bác Hồ và khát vọng tiên phong trong chuyển đổi số phục vụ Nhân dân.',
    items: [
      {
        id: 'tdm-01-truyen-thong',
        code: 'TRUYỀN THỐNG ĐẤT THỦ',
        title: 'Mạch nguồn cách mạng: Từ Chùa Hội Khánh (1923), Nhà việc Phú Cường (1945) đến 30/4/1975',
        timeAndPlace: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh · Theo Lịch sử Đảng bộ 600 trang',
        badge: 'Di sản Địa phương',
        imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
        archivalSpecs: 'Bộ sách Lịch sử Đảng bộ Thủ Dầu Một (600 trang số hóa toàn văn) · Hệ thống 17 di tích & địa chỉ đỏ Đất Thủ.',
        summary:
          'Xâu chuỗi trọn vẹn những địa chỉ đỏ tiêu biểu của Đất Thủ: Tổ đình Chùa Hội Khánh (dấu ấn Cụ Nguyễn Sinh Sắc), Nhà việc Phú Cường — Nhà Truyền Thống Phường (giành chính quyền 25/8/1945 và giải phóng 30/4/1975), Chợ Thủ — Tháp Đồng hồ 1935, Miếu Bà Thiên Hậu, Nhà cổ Trần Văn Hổ.',
        historicalContext:
          'Mỗi di tích trên địa bàn Phường Thủ Dầu Một không chỉ là kiến trúc cổ kính mà còn là chứng nhân sống động của lòng yêu nước, tinh thần đoàn kết và nghĩa tình đồng bào qua các thời kỳ lịch sử.',
        fullAnalysis: [
          'Toàn bộ 600 trang Lịch sử Đảng bộ địa phương và 17 địa chỉ đỏ Đất Thủ đã được số hóa đồng bộ trên Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một, tích hợp bản đồ GPS, mô hình 3D Nhà Truyền Thống, ảnh so sánh Xưa & Nay và Trợ lý AI thiết kế Tour du lịch.',
          'Nhờ đó, lịch sử địa phương không còn nằm im trên kệ sách mà trở thành học liệu sống động trong từng giờ ngoại khóa, buổi sinh hoạt Chi bộ và hành trình trải nghiệm của du khách.',
        ],
        coreValues: [
          '17 địa chỉ đỏ & di sản Đất Thủ được số hóa bản đồ GPS, thuyết minh giọng nói và tích hợp AI thiết kế Tour.',
          '600 trang Lịch sử Đảng bộ địa phương số hóa toàn văn phục vụ tra cứu, giảng dạy và sinh hoạt Chi bộ.',
        ],
        originalExcerpt:
          '“Dân ta phải biết sử ta / Cho tường gốc tích nước nhà Việt Nam.” (Chủ tịch Hồ Chí Minh)',
        citation: 'Lịch sử Đảng bộ Thủ Dầu Một & Hồ sơ Di sản Phường Thủ Dầu Một, TP.HCM',
        discussionQuestions: [
          'Làm sao để mỗi hộ gia đình và học sinh tại Phường Thủ Dầu Một đều biết và tự hào giới thiệu ít nhất 3 di tích tiêu biểu của quê hương Đất Thủ?',
        ],
        thuDauMotLesson:
          'Tổ chức hành trình về nguồn trực tiếp kết hợp tham quan 3D Nhà Truyền Thống Phường cho 100% chi bộ, đoàn viên và học sinh.',
      },
      {
        id: 'tdm-02-he-sinh-thai-2026',
        code: 'MÔ HÌNH KIỂU MẪU 2026',
        title: 'Hệ sinh thái Không gian Văn hóa Hồ Chí Minh “3 Trong 1” (Vật thể · Phi vật thể · Không gian mạng)',
        timeAndPlace: 'Phường Thủ Dầu Một, Thành phố Hồ Chí Minh (Từ dấu mốc 01/7/2025 đến 2026)',
        badge: 'Chỉ thị 07 & Chỉ thị 21',
        imageUrl: '/assets/hcm-space/khu-pho.jpg',
        archivalSpecs: 'Chỉ thị 07-CT/TW (13/7/2026) · Chỉ thị 21-CT/TU (22/8/2026) · Kế hoạch 138-KH/TU (06/10/2026).',
        summary:
          'Vận hành đồng bộ 6 nhóm tiêu chuẩn theo Chỉ thị 21-CT/TU và triết lý “Thấm sâu: Tri → Tình → Hành”, đưa tư tưởng Hồ Chí Minh thấm sâu vào từng khu phố, trường học, cơ sở tôn giáo và Bộ phận Một cửa.',
        historicalContext:
          'Sau dấu mốc lịch sử 01/7/2025 khi Phường Thủ Dầu Một chính thức trực thuộc Thành phố Hồ Chí Minh, Đảng ủy Phường tiên phong xây dựng mô hình Không gian Văn hóa Hồ Chí Minh số toàn diện gắn với thực hành Chỉ thị 07-CT/TW.',
        fullAnalysis: [
          'Điểm khác biệt cốt lõi của Phường Thủ Dầu Một là kết nối chặt chẽ 3 không gian: (1) Không gian vật thể tại Nhà Truyền Thống, các Nhà văn hóa Khu phố, Trường học, Tổ đình Chùa Hội Khánh, Miếu Bà Thiên Hậu, Bộ phận Một cửa; (2) Không gian phi vật thể qua chuẩn công vụ “4 Xin – 4 Luôn”, phương châm “6 Rõ”, Bếp cơm 0 đồng, 60 phút vì cộng đồng, Trạm Cà phê số; và (3) Không gian mạng giàu tính tương tác (3D VR, Radio Podcast 12 số, Bản đồ 18 Tượng đài Quốc tế, Hội thi 50 câu, AI Gợi ý Mô hình).',
          'Mọi kết quả thực hành đều được đo lường minh bạch qua Thước đo Hài lòng Nhân dân và Tự đánh giá 6 Tiêu chuẩn Chỉ thị 21, xuất báo cáo CSV trực tiếp phục vụ chỉ đạo điều hành của Đảng ủy Phường.',
        ],
        coreValues: [
          'Kết nối trọn vẹn Vật thể – Phi vật thể – Không gian mạng không tách rời.',
          'Chuyển từ “xây dựng xong để đó” sang “vận hành sống động, đo lường hằng tuần, lấy sự hài lòng Nhân dân làm thước đo”.',
        ],
        originalExcerpt:
          '“Không gian Văn hóa Hồ Chí Minh chỉ thực sự sống động khi đi qua ba nấc thang Thấm sâu: Tri (Hiểu đúng) – Tình (Cảm sâu) – Hành (Làm thật).”',
        citation: 'Chỉ thị 21-CT/TU (22/8/2026) & Kỷ yếu Hội thảo Khoa học TP.HCM (12/2026)',
        discussionQuestions: [
          'Chi bộ/Khu phố bạn đang ở nấc thang nào trong tiến trình Tri – Tình – Hành, và cần bổ sung giải pháp nào để đạt trọn 6 Tiêu chuẩn Chỉ thị 21-CT/TU?',
        ],
        thuDauMotLesson:
          'Duy trì tự đánh giá chất lượng hằng quý theo 6 Tiêu chuẩn Chỉ thị 21 và lấy sự hài lòng của Nhân dân làm thước đo cuối cùng.',
      },
    ],
  },

  // =========================================================================
  // CHUYÊN ĐỀ 07: HỆ THỐNG 175+ TÊN GỌI, BÍ DANH & BÚT DANH CỦA CHỦ TỊCH HỒ CHÍ MINH
  // =========================================================================
  {
    id: 'ch-ten-goi-but-danh',
    number: '07',
    shortTitle: 'Tên gọi & Bút danh',
    fullTitle: 'Chuyên đề 07: Hệ Thống 175+ Tên Gọi, Bí Danh & Bút Danh Qua Các Thời Kỳ Cách Mạng',
    subtitle: 'Từ Nguyễn Sinh Cung, Nguyễn Tất Thành, Văn Ba, Nguyễn Ái Quốc, Lý Thụy, Thầu Chín đến Hồ Chí Minh và các bút danh báo chí',
    overview:
      'Theo thống kê của Bảo tàng Hồ Chí Minh và các cơ quan nghiên cứu lịch sử Đảng, trong suốt cuộc đời hoạt động cách mạng sôi nổi, Chủ tịch Hồ Chí Minh đã sử dụng khoảng 175 tên gọi, bí danh và bút danh khác nhau. Mỗi tên gọi gắn liền với một chặng đường lịch sử, một nhiệm vụ bí mật hoặc một thể loại báo chí – lý luận phục vụ Nhân dân.',
    items: [
      {
        id: 'bd-01-thoi-nien-thieu',
        code: 'MỤC TỪ 7.1',
        title: 'Từ Nguyễn Sinh Cung, Nguyễn Tất Thành đến Anh Ba / Văn Ba (1890–1911)',
        timeAndPlace: 'Kim Liên (Nghệ An) · Huế · Phan Thiết · Bến Nhà Rồng (Sài Gòn)',
        badge: 'Thời niên thiếu & Khởi hành',
        imageUrl: '/assets/hcm-space/card-cuoc-doi.jpg',
        archivalSpecs: 'Tên khai sinh: Nguyễn Sinh Cung (19/5/1890) · Tên trưởng thành: Nguyễn Tất Thành (1901) · Tên lên tàu: Văn Ba (05/6/1911).',
        summary:
          'Ba tên gọi mở đầu cuộc đời của Bác gắn liền với cội nguồn gia đình nho học yêu nước, tuổi trẻ học tập – dạy học tại Trường Dục Thanh và quyết định lịch sử rời Bến cảng Nhà Rồng tìm đường cứu nước.',
        historicalContext:
          'Sinh ra tại làng Hoàng Trù (quê ngoại) và lớn lên tại làng Sen (quê nội, Nam Đàn, Nghệ An), năm 1901 khi thân phụ Nguyễn Sinh Sắc đỗ Phó bảng và làm lễ “chào làng”, Người được đặt tên là Nguyễn Tất Thành (mang kỳ vọng làm nên sự nghiệp lớn). Ngày 05/6/1911, tại Bến Nhà Rồng, Người lấy tên Văn Ba (Anh Ba) xin làm phụ bếp trên tàu Đô đốc Latouche-Tréville.',
        fullAnalysis: [
          'Việc đổi từ Nguyễn Sinh Cung sang Nguyễn Tất Thành phản ánh truyền thống văn hóa và khát vọng lớn của gia đình cụ Phó bảng Nguyễn Sinh Sắc trước vận nước bị thực dân đô hộ.',
          'Khi mang tên Văn Ba làm việc trên con tàu vượt đại dương, người thanh niên 21 tuổi chấp nhận mọi công việc nặng nhọc nhất để tự lập đi qua gần 30 quốc gia, tìm hiểu tận gốc bản chất chủ nghĩa thực dân và con đường giải phóng dân tộc.',
        ],
        coreValues: [
          'Khát vọng tự lập, dám dấn thân từ hai bàn tay trắng vì độc lập của Tổ quốc.',
          'Tình yêu quê hương, gia đình hòa quyện sâu sắc với tình yêu đất nước, đồng bào.',
        ],
        originalExcerpt:
          '“Đây là tiền đây! Chúng ta sẽ làm việc, chúng ta sẽ làm bất cứ việc gì mà sống và để đi. Anh cùng đi với tôi chứ?” (Câu nói nổi tiếng của Nguyễn Tất Thành với người bạn Lê tại Sài Gòn trước ngày 05/6/1911).',
        citation: 'Bảo tàng Hồ Chí Minh · Biên niên tiểu sử Hồ Chí Minh, Tập 1',
        discussionQuestions: [
          'Ý chí tự lập của người thanh niên Nguyễn Tất Thành năm 1911 gợi mở bài học gì cho thanh niên Phường Thủ Dầu Một trong khởi nghiệp và hội nhập hiện nay?',
        ],
        thuDauMotLesson:
          'Khơi dậy tinh thần tự học, tự lập và khát vọng cống hiến của đoàn viên, học sinh, thanh niên Đất Thủ.',
      },
      {
        id: 'bd-02-nguyen-ai-quoc-quoc-te',
        code: 'MỤC TỪ 7.2',
        title: 'Nguyễn Ái Quốc, Lý Thụy, Thầu Chín — 30 Năm Bôn Ba Hoạt Động Quốc Tế (1919–1941)',
        timeAndPlace: 'Paris (Pháp) · Mátxcơva (Liên Xô) · Quảng Châu (Trung Quốc) · Thái Lan · Hồng Kông',
        badge: 'Hoạt động quốc tế',
        imageUrl: '/assets/hcm-space/tieusu3-1920.png',
        archivalSpecs: 'Tên gọi tiêu biểu: Nguyễn Ái Quốc (1919), Paul Tất Thành, Henri Tran, Chen Vang (Trần Vượng), Lý Thụy (1924), Thầu Chín (1928–1929), Tống Văn Sơ (1931).',
        summary:
          'Hệ thống tên gọi và bí danh gắn liền với quá trình truyền bá chủ nghĩa Mác – Lênin, sáng lập báo Le Paria, thành lập Hội Việt Nam Cách mạng Thanh niên và hợp nhất thành lập Đảng Cộng sản Việt Nam (1930).',
        historicalContext:
          'Tên gọi Nguyễn Ái Quốc lần đầu xuất hiện chấn động dư luận năm 1919 dưới Bản Yêu sách của nhân dân An Nam gửi Hội nghị Versailles. Trong những năm hoạt động bí mật đầy hiểm nguy trước sự truy lùng của mật thám thực dân, Người linh hoạt dùng các bí danh Lý Thụy (ở Quảng Châu), Thầu Chín (ở Thái Lan), Tống Văn Sơ (tại Hồng Kông) để bảo vệ tổ chức và gắn bó mật thiết với kiều bào.',
        fullAnalysis: [
          'Mỗi bí danh của Bác đều thể hiện sự hòa nhập sâu sắc với quần chúng địa phương: ở Thái Lan, đồng bào gọi Người là “Thầu Chín” (ông già Chín) với tất cả sự kính trọng vì lối sống giản dị, biết cùng bà con đào giếng, trồng rau, dạy chữ.',
          'Dưới bút danh Nguyễn Ái Quốc, hàng trăm bài báo bằng tiếng Pháp, tiếng Nga, tiếng Trung và tiếng Việt đã trở thành vũ khí sắc bén tố cáo chế độ thực dân trước công luận thế giới.',
        ],
        coreValues: [
          'Bản lĩnh cách mạng kiên định, mưu trí, kỷ luật bảo mật tuyệt đối trong hoạt động cách mạng.',
          'Phong cách dân vận quốc tế: đi tới đâu cũng học ngôn ngữ, tôn trọng phong tục và gắn bó với nhân dân lao động.',
        ],
        originalExcerpt:
          '“Luận cương của Lênin làm cho tôi rất cảm động, phấn khởi, sáng tỏ, tin tưởng biết bao! Ngồi một mình trong buồng mà tôi nói to lên như đang nói trước quần chúng đông đảo: Hỡi đồng bào bị đọa đày đau khổ! Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng chúng ta!”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 12 · Chuyên trang hochiminh.vn',
        discussionQuestions: [
          'Khả năng tự học nhiều ngoại ngữ và hòa mình vào cộng đồng quốc tế của Nguyễn Ái Quốc mang lại bài học gì cho cán bộ trẻ trong thời kỳ chuyển đổi số và hội nhập?',
        ],
        thuDauMotLesson:
          'Rèn luyện năng lực ngoại ngữ, công nghệ số và phong cách gần dân của cán bộ, đoàn viên Phường Thủ Dầu Một.',
      },
      {
        id: 'bd-03-ho-chi-minh-but-danh-bao-chi',
        code: 'MỤC TỪ 7.3',
        title: 'Hồ Chí Minh, Ông Ké & Hệ Thống Bút Danh Báo Chí (C.B., X.Y.Z., Tân Sinh, Trần Lực)',
        timeAndPlace: 'Pác Bó (Cao Bằng) · Chiến khu Việt Bắc · Thủ đô Hà Nội (1941–1969)',
        badge: 'Lãnh tụ & Nhà báo cách mạng',
        imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
        archivalSpecs: 'Tên gọi Hồ Chí Minh (từ tháng 8/1942) · Bí danh Việt Bắc: Ông Ké, Già Thu · Bút danh báo chí nổi tiếng: C.B., X.Y.Z., Tân Sinh, Đ.X., Trần Lực, Chiến Sĩ.',
        summary:
          'Gắn liền với giai đoạn trực tiếp lãnh đạo Cách mạng Tháng Tám 1945, khai sinh nước Việt Nam Dân chủ Cộng hòa và dùng ngòi bút báo chí hằng ngày để giáo dục đạo đức, biểu dương “Người tốt – Việc tốt”.',
        historicalContext:
          'Từ tháng 8/1942, Người mang tên Hồ Chí Minh (“người có chí sáng suốt”) và tên gọi ấy trở thành biểu tượng thiêng liêng của dân tộc Việt Nam. Trên các báo Cứu quốc, Sự Thật, Nhân Dân, Người dùng hàng chục bút danh khác nhau như Tân Sinh (viết Đời sống mới, 1947), X.Y.Z. (viết Sửa đổi lối làm việc, 1947 & Dân vận, 1949), C.B. (viết hơn 70 bài bình luận & nêu gương 1951–1957).',
        fullAnalysis: [
          'Bác thường sử dụng bút danh khi viết báo phê bình thói hư tật xấu hoặc biểu dương người tốt việc tốt để bài viết gần gũi như tiếng nói của một người dân bình thường trao đổi chân tình với đồng bào, tránh sự áp đặt hành chính.',
          'Ngôn phong báo chí Hồ Chí Minh luôn tuân thủ nguyên tắc “viết cho ai xem, viết để làm gì, viết thế nào cho ngắn gọn, dễ hiểu, thiết thực”.',
        ],
        coreValues: [
          'Báo chí cách mạng phải phục vụ nhân dân, lấy cái đẹp dẹp cái xấu, nêu gương người tốt việc tốt.',
          'Phong cách diễn đạt mộc mạc, súc tích, nói đi đôi với làm.',
        ],
        originalExcerpt:
          '“Viết phải thiết thực, nói có sách, mách có chứng... Chớ viết dài dòng, rỗng tuếch.”',
        citation: 'Hồ Chí Minh Toàn tập · Báo Điện tử Đảng Cộng sản Việt Nam',
        discussionQuestions: [
          'Cách Bác dùng bút danh C.B. để viết các bài ngắn biểu dương người tốt việc tốt gợi ý gì cho cách vận hành chuyên mục Gương sáng & Fanpage Đất Thủ hiện nay?',
        ],
        thuDauMotLesson:
          'Xây dựng tin bài tuyên truyền trên Cổng Không gian Văn hóa & Fanpage Đất Thủ ngắn gọn, chân thực, giàu sức lan tỏa.',
      },
    ],
  },

  // =========================================================================
  // CHUYÊN ĐỀ 08: TƯỢNG ĐÀI, QUẢNG TRƯỜNG & KHÔNG GIAN HỒ CHÍ MINH TẠI 20+ QUỐC GIA
  // =========================================================================
  {
    id: 'ch-tuong-dai-the-gioi',
    number: '08',
    shortTitle: 'Tượng đài Thế giới',
    fullTitle: 'Chuyên đề 08: Tượng Đài, Quảng Trường & Không Gian Hồ Chí Minh Tại Hơn 20 Quốc Gia',
    subtitle: 'Minh chứng sống động cho tình cảm kính trọng của nhân dân năm châu dành cho Anh hùng giải phóng dân tộc, Danh nhân văn hóa kiệt xuất',
    overview:
      'Hiện nay có hơn 20 quốc gia trên khắp 4 châu lục (Châu Âu, Châu Mỹ, Châu Á, Châu Phi) dựng tượng đài, đặt tên quảng trường, đại lộ, công viên hoặc trường học mang tên Chủ tịch Hồ Chí Minh. Đây là biểu tượng cao đẹp của tình hữu nghị quốc tế và sức lan tỏa vượt thời gian của tư tưởng hòa bình, độc lập dân tộc.',
    items: [
      {
        id: 'td-01-chau-au',
        code: 'CHÂU ÂU',
        title: 'Quảng trường Hồ Chí Minh tại Moscow, Saint Petersburg, Montreuil (Pháp) & Zalaegerszeg (Hungary)',
        timeAndPlace: 'Liên bang Nga · Cộng hòa Pháp · Hungary',
        badge: 'Di sản quốc tế tại Châu Âu',
        imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
        archivalSpecs: 'Moscow (tác phẩm của Viện sĩ V.E. Tsigal, khánh thành 1990) · Không gian Hồ Chí Minh tại Bảo tàng Lịch sử Montreuil (Pháp) · Zalaegerszeg (Hungary, 1976).',
        summary:
          'Hệ thống công trình tưởng niệm trang trọng tại những nơi ghi đậm dấu ấn hoạt động cách mạng quốc tế của Nguyễn Ái Quốc – Hồ Chí Minh tại châu Âu.',
        historicalContext:
          'Tại Moscow, Quảng trường và Tượng đài Chủ tịch Hồ Chí Minh tọa lạc tại giao điểm phố Dmitri Ulianov và phố Sáu mươi năm Cách mạng Tháng Mười. Tại ngoại ô Paris, Bảo tàng Lịch sử thành phố Montreuil lưu giữ trang trọng “Không gian Hồ Chí Minh” cùng nhiều kỷ vật quý từ những năm Người hoạt động tại Pháp. Tại Hungary, tượng đài ở Zalaegerszeg (dựng từ năm 1976) là một trong những tượng đài Bác Hồ đầu tiên tại châu Âu.',
        fullAnalysis: [
          'Các công trình này không chỉ do cộng đồng người Việt gìn giữ mà còn được chính quyền và nhân dân sở tại chăm sóc, đặt hoa vào các dịp lễ lớn 19/5 và 02/9 hằng năm.',
          'Tại Trường Đại học Tổng hợp Saint Petersburg (Nga), Viện Hồ Chí Minh và tượng Người là trung tâm nghiên cứu Việt Nam học uy tín hàng đầu châu Âu.',
        ],
        coreValues: [
          'Khẳng định tầm vóc quốc tế của tư tưởng Hồ Chí Minh về quyền tự quyết của các dân tộc và hòa bình nhân loại.',
          'Cầu nối ngoại giao văn hóa bền vững giữa Việt Nam và bạn bè châu Âu.',
        ],
        originalExcerpt:
          '“Quan sơn muôn dặm một nhà / Bốn phương vô sản đều là anh em!”',
        citation: 'Báo Điện tử Chính phủ · Bảo tàng Lịch sử Quốc gia',
        discussionQuestions: [
          'Vì sao nhiều thành phố lớn ở châu Âu vẫn trân trọng giữ gìn quảng trường và không gian tưởng niệm Chủ tịch Hồ Chí Minh suốt nhiều thập kỷ?',
        ],
        thuDauMotLesson:
          'Bồi đắp niềm tự hào dân tộc và tinh thần hữu nghị, văn minh trong giao tiếp đối ngoại của cán bộ, người dân Thủ Dầu Một.',
      },
      {
        id: 'td-02-chau-my-a-phi',
        code: 'CHÂU MỸ · Á · PHI',
        title: 'Công viên Hòa Bình La Havana (Cuba), Mexico City, Kolkata (Ấn Độ), Manila & Madagascar',
        timeAndPlace: 'Cuba · Mexico · Argentina · Venezuela · Cộng hòa Dominica · Ấn Độ · Philippines · Madagascar',
        badge: 'Tình hữu nghị 4 châu lục',
        imageUrl: '/assets/hcm-space/duong-sach.jpg',
        archivalSpecs: 'La Havana (2003) · Mexico City (khắc “Không có gì quý hơn độc lập tự do”) · Kolkata (giao lộ Ho Chi Minh Sarani & Nehru) · Antananarivo (Madagascar).',
        summary:
          'Từ Mỹ Latinh đến Nam Á và Châu Phi, hình ảnh Chủ tịch Hồ Chí Minh hiện diện giản dị, gần gũi như biểu tượng của khát vọng tự do, bình đẳng giữa các dân tộc.',
        historicalContext:
          'Tại thủ đô Mexico City, bức tượng Bác ngồi bên bộ bàn ghế mây giản dị trong Công viên Tự do cho các dân tộc khắc trang trọng câu nói bất hủ “Không có gì quý hơn độc lập, tự do” bằng tiếng Tây Ban Nha. Tại Kolkata (Ấn Độ), đại lộ mang tên Ho Chi Minh Sarani giao cắt với đường Nehru tôn vinh tình hữu nghị thủy chung Việt Nam – Ấn Độ. Tại Cuba, Venezuela, Argentina, Dominica, Philippines và Madagascar, các tượng đài bằng đồng của Bác đều nằm tại những vị trí trung tâm trang trọng nhất.',
        fullAnalysis: [
          'Điểm chung sâu sắc của các tượng đài Bác ở Mỹ Latinh, Châu Á và Châu Phi là sự kết nối với phong trào giải phóng dân tộc và tôn vinh phẩm chất đạo đức trong sáng, giản dị của Người.',
          'Tại Mexico, tượng đài ở Acapulco được đặt trang trọng đối diện tượng đài anh hùng dân tộc Mỹ Latinh Simón Bolívar — thể hiện sự tôn kính ngang hàng với những vị anh hùng vĩ đại nhất.',
        ],
        coreValues: [
          'Tinh thần đoàn kết quốc tế trong sáng, thủy chung giữa các dân tộc yêu chuộng hòa bình.',
          'Sức cảm hóa từ lối sống giản dị và nhân cách lớn của Chủ tịch Hồ Chí Minh.',
        ],
        originalExcerpt:
          '“Không có gì quý hơn độc lập, tự do.” (Khắc bằng nhiều ngôn ngữ trên các tượng đài Chủ tịch Hồ Chí Minh khắp năm châu).',
        citation: 'Báo Điện tử Chính phủ · Cổng TTĐT Bộ Ngoại giao Việt Nam',
        discussionQuestions: [
          'Hình ảnh Bác Hồ ngồi bên bàn ghế mây ở Mexico City cho thấy thế giới yêu quý điều gì nhất ở Người?',
        ],
        thuDauMotLesson:
          'Kết hợp trưng bày Bản đồ Tượng đài Hồ Chí Minh trên thế giới trong các buổi sinh hoạt ngoại khóa, giúp học sinh mở rộng tầm nhìn toàn cầu.',
      },
    ],
  },

  // =========================================================================
  // CHUYÊN ĐỀ 09: NGHỆ THUẬT NGOẠI GIAO HỒ CHÍ MINH & “DĨ BẤT BIẾN, ỨNG VẠN BIẾN”
  // =========================================================================
  {
    id: 'ch-ngoai-giao-hcm',
    number: '09',
    shortTitle: 'Ngoại giao Hồ Chí Minh',
    fullTitle: 'Chuyên đề 09: Nghệ Thuật Ngoại Giao Hồ Chí Minh & Phương Châm “Dĩ Bất Biến, Ứng Vạn Biến”',
    subtitle: 'Kiên định mục tiêu độc lập dân tộc — mềm dẻo, linh hoạt trong sách lược đối ngoại và ngoại giao văn hóa',
    overview:
      'Chủ tịch Hồ Chí Minh là người đặt nền móng và trực tiếp làm Bộ trưởng Ngoại giao đầu tiên của nước Việt Nam Dân chủ Cộng hòa. Phong cách ngoại giao Hồ Chí Minh kết hợp hài hòa giữa nguyên tắc bất di bất dịch về độc lập chủ quyền với nghệ thuật ứng xử văn hóa nhân văn, mềm dẻo, thuyết phục lòng người.',
    items: [
      {
        id: 'ng-01-di-bat-bien',
        code: 'NGUYÊN TẮC CỐT LÕI',
        title: 'Phương châm “Dĩ bất biến, ứng vạn biến” trong giai đoạn ngàn cân treo sợi tóc (1945–1946)',
        timeAndPlace: 'Hà Nội · Hội nghị Fontainebleau (Pháp) · Năm 1946',
        badge: 'Nghệ thuật lãnh đạo',
        imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
        archivalSpecs: 'Lời dặn Quyền Chủ tịch nước Huỳnh Thúc Kháng (31/5/1946) · Hiệp định Sơ bộ (06/3/1946) · Tạm ước (14/9/1946).',
        summary:
          'Trước lúc lên đường sang Pháp đàm phán ngày 31/5/1946, Chủ tịch Hồ Chí Minh căn dặn cụ Huỳnh Thúc Kháng sáu chữ vàng “Dĩ bất biến, ứng vạn biến” — kim chỉ nam cho bản lĩnh ngoại giao và quản trị đất nước.',
        historicalContext:
          'Năm 1946, chính quyền cách mạng non trẻ phải đối phó cùng lúc với nạn đói, nạn dốt, ngân khố trống rỗng và nhiều thế lực ngoại xâm. Chủ tịch Hồ Chí Minh đã thực hiện sách lược “Hòa để tiến” vô cùng sáng suốt: ký Hiệp định Sơ bộ 06/3/1946 để loại bớt kẻ thù, tranh thủ từng ngày hòa bình củng cố lực lượng và chuẩn bị kháng chiến lâu dài.',
        fullAnalysis: [
          'Trong phương châm ấy, “bất biến” là độc lập, tự do của Tổ quốc, chủ quyền quốc gia và hạnh phúc của Nhân dân; còn “vạn biến” là sách lược, phương pháp, bước đi linh hoạt tùy theo tương quan lực lượng và bối cảnh thực tế.',
          'Triết lý này ngày nay được Đảng ta phát triển thành trường phái “Ngoại giao cây tre Việt Nam”: gốc vững, thân chắc, cành uyển chuyển.',
        ],
        coreValues: [
          'Kiên định mục tiêu, nguyên tắc cốt lõi nhưng không giáo điều, cứng nhắc trong xử lý tình huống.',
          'Đặt lợi ích quốc gia – dân tộc và lợi ích Nhân dân lên trên hết, trước hết.',
        ],
        originalExcerpt:
          '“Tôi vì nhiệm vụ quốc dân giao phó phải đi xa ít lâu, ở nhà trăm sự nhờ cụ cùng với anh em giải quyết cho. Mong cụ dĩ bất biến, ứng vạn biến.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 4 · Học viện Ngoại giao Việt Nam',
        discussionQuestions: [
          'Trong công tác giải quyết khiếu nại, dân vận tại khu phố hiện nay, cán bộ nên vận dụng tinh thần “Dĩ bất biến, ứng vạn biến” như thế nào?',
        ],
        thuDauMotLesson:
          'Giữ vững nguyên tắc pháp luật, kỷ cương (bất biến) nhưng linh hoạt, thấu tình đạt lý trong tiếp dân và giải quyết công việc cơ sở (vạn biến).',
      },
      {
        id: 'ng-02-lam-ban-voi-moi-nuoc',
        code: 'NGOẠI GIAO VĂN HÓA',
        title: 'Tuyên ngôn đối ngoại: “Việt Nam muốn làm bạn với tất cả mọi nước dân chủ”',
        timeAndPlace: 'Thư gửi Liên Hợp Quốc & Tuyên bố với báo chí quốc tế (1946–1947)',
        badge: 'Đa phương hóa · Hội nhập',
        imageUrl: '/assets/hcm-space/hoasen.png',
        archivalSpecs: 'Tuyên bố của Chính phủ Việt Nam Dân chủ Cộng hòa (1947) · Ngoại giao nhân dân & văn hóa.',
        summary:
          'Tầm nhìn đi trước thời đại của Chủ tịch Hồ Chí Minh về đường lối đối ngoại rộng mở, hòa bình, hợp tác bình đẳng và tôn trọng lẫn nhau giữa các dân tộc.',
        historicalContext:
          'Ngay từ những năm đầu lập nước, Chủ tịch Hồ Chí Minh đã khẳng định thiện chí mở cửa hợp tác kinh tế, văn hóa, khoa học kỹ thuật với mọi quốc gia tôn trọng độc lập, chủ quyền của Việt Nam, đồng thời nêu rõ “không gây thù oán với một ai”.',
        fullAnalysis: [
          'Bác Hồ chinh phục các chính khách, nhà báo và người dân phương Tây bằng sự chân thành, lịch lãm, am hiểu sâu rộng văn hóa Đông – Tây và cách ứng xử giản dị mà đầy khí phách.',
          'Tư tưởng này là nền tảng trực tiếp cho đường lối đối ngoại độc lập, tự chủ, đa phương hóa, đa dạng hóa của Việt Nam trong kỷ nguyên hội nhập sâu rộng hiện nay.',
        ],
        coreValues: [
          'Yêu chuộng hòa bình, tôn trọng sự đa dạng văn hóa và hợp tác cùng có lợi.',
          'Kết hợp sức mạnh dân tộc với sức mạnh thời đại.',
        ],
        originalExcerpt:
          '“Chính sách ngoại giao của Chính phủ thì chỉ có một điều tức là thân thiện với tất cả mọi nước dân chủ trên thế giới để giữ gìn hòa bình.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 5 · Bộ Ngoại giao Việt Nam',
        discussionQuestions: [
          'Tầm nhìn đối ngoại rộng mở của Bác từ năm 1947 có ý nghĩa như thế nào với vị thế quốc tế của TP. Hồ Chí Minh và Việt Nam hôm nay?',
        ],
        thuDauMotLesson:
          'Xây dựng hình ảnh Phường Thủ Dầu Một văn minh, thân thiện, mến khách, sẵn sàng thu hút đầu tư và du lịch di sản.',
      },
    ],
  },

  // =========================================================================
  // CHUYÊN ĐỀ 10: TOÀN CẢNH 15 TẬP HỒ CHÍ MINH TOÀN TẬP & PHƯƠNG PHÁP TRA CỨU
  // =========================================================================
  {
    id: 'ch-toan-tap-15-tap',
    number: '10',
    shortTitle: '15 Tập Toàn tập',
    fullTitle: 'Chuyên đề 10: Toàn Cảnh Bộ “Hồ Chí Minh Toàn Tập” (15 Tập) & Phương Pháp Tra Cứu Học Thuật',
    subtitle: 'Cấu trúc trọn bộ 15 tập (xuất bản lần thứ ba, NXB Chính trị quốc gia Sự thật, 2011) và hướng dẫn trích dẫn chuẩn mực',
    overview:
      'Bộ sách “Hồ Chí Minh Toàn tập” (xuất bản lần thứ ba gồm 15 tập, NXB Chính trị quốc gia Sự thật, 2011) là công trình xuất bản đồ sộ và có giá trị học thuật cao nhất, tập hợp hơn 3.300 tác phẩm, bài nói, bài viết, bức thư, điện văn, sắc lệnh của Chủ tịch Hồ Chí Minh từ năm 1912 đến năm 1969.',
    items: [
      {
        id: 'tt-01-cau-truc-15-tap',
        code: 'CẤU TRÚC 15 TẬP',
        title: 'Bản đồ phân kỳ 15 Tập Hồ Chí Minh Toàn tập (1912–1969)',
        timeAndPlace: 'NXB Chính trị quốc gia Sự thật, Hà Nội (Xuất bản lần thứ ba, 2011)',
        badge: 'Chuẩn tra cứu Quốc gia',
        imageUrl: '/assets/hcm-space/card-tac-pham.jpg',
        archivalSpecs: 'Tập 1–3 (1912–1945) · Tập 4–8 (1945–1954) · Tập 9–15 (1954–1969) · Hơn 3.300 văn kiện & tác phẩm.',
        summary:
          'Hệ thống hóa 15 tập Toàn tập theo 3 đại giai đoạn lịch sử giúp cán bộ, giảng viên, học sinh và người dân định vị nhanh đúng tập, đúng năm khi cần tra cứu nguồn gốc.',
        historicalContext:
          'Lần xuất bản thứ ba (2011) đã bổ sung gần 800 tác phẩm mới sưu tầm từ các kho lưu trữ trong và ngoài nước (Pháp, Nga, Trung Quốc...), hiệu đính kỹ lưỡng về văn bản học và chú thích lịch sử.',
        fullAnalysis: [
          '• Giai đoạn 1 — Tìm đường cứu nước & Cách mạng Tháng Tám (Tập 1: 1912–1924; Tập 2: 1925–1929; Tập 3: 1930–1945): Bản án chế độ thực dân Pháp, Đường Kách mệnh, Chánh cương vắn tắt, Nhật ký trong tù.',
          '• Giai đoạn 2 — Xây dựng chính quyền & Kháng chiến chống Pháp (Tập 4: 1945–1946; Tập 5: 1947–1948; Tập 6: 1949–1950; Tập 7: 1951–1952; Tập 8: 1953–1954): Tuyên ngôn Độc lập, Lời kêu gọi Toàn quốc kháng chiến, Sửa đổi lối làm việc, Dân vận.',
          '• Giai đoạn 3 — Xây dựng CNXH ở miền Bắc & Giải phóng miền Nam (Tập 9–15: 1954–1969): Thư gửi ngành Y tế, Đạo đức cách mạng, 5 Điều dạy thiếu nhi, Lời kêu gọi 17/7/1966 và Bản Di chúc (Tập 15).',
        ],
        coreValues: [
          'Nguồn văn bản gốc có độ tin cậy tuyệt đối cho nghiên cứu, giảng dạy và sinh hoạt Chi bộ.',
          'Giúp tránh trích dẫn sai lệch, tam sao thất bản các câu nói của Bác trên mạng xã hội.',
        ],
        originalExcerpt:
          '“Học hỏi là một việc phải tiếp tục suốt đời. Suốt đời phải gắn liền lý luận với công tác thực tế.” (Tập 8, tr. 103).',
        citation: 'Hồ Chí Minh: Toàn tập (15 tập), Nxb. Chính trị quốc gia Sự thật, Hà Nội, 2011',
        discussionQuestions: [
          'Khi chuẩn bị báo cáo hoặc bài đăng tuyên truyền, tại sao cần đối chiếu trực tiếp với Tập và Trang trong Hồ Chí Minh Toàn tập?',
        ],
        thuDauMotLesson:
          'Khuyến khích 100% chi bộ, trường học và cán bộ tuyên giáo Phường Thủ Dầu Một trích dẫn lời Bác kèm rõ Tập – Trang từ Kho Toàn tập tích hợp sẵn trên Cổng.',
      },
    ],
  },

  // =========================================================================
  // CHUYÊN ĐỀ 11: THƠ CA & VĂN HỌC NGHỆ THUẬT HỒ CHÍ MINH
  // =========================================================================
  {
    id: 'ch-tho-ca-van-hoc',
    number: '11',
    shortTitle: 'Thơ ca & Văn nghệ',
    fullTitle: 'Chuyên đề 11: Thơ Ca & Tư Tưởng Văn Học Nghệ Thuật Hồ Chí Minh',
    subtitle: 'Sự hòa quyện tuyệt mỹ giữa “Chất thép” cách mạng và “Chất tình” nhân văn trong thơ Việt Bắc, Thơ chúc Tết và quan điểm văn nghệ phục vụ Nhân dân',
    overview:
      'Chủ tịch Hồ Chí Minh không chỉ là lãnh tụ thiên tài mà còn là nhà thơ, nhà văn lớn, Danh nhân văn hóa thế giới. Di sản thơ ca của Người trải dài từ “Nhật ký trong tù”, thơ chữ Hán chiến khu Việt Bắc (Nguyên tiêu, Cảnh khuya, Báo tiệp) đến những bài thơ chúc Tết mộc mạc gửi đồng bào mỗi độ xuân về.',
    items: [
      {
        id: 'tc-01-tho-viet-bac',
        code: 'THƠ CHIẾN KHU',
        title: 'Thơ Việt Bắc (Tức cảnh Pác Bó, Cảnh khuya, Rằm tháng Giêng) — Bản lĩnh & Tâm hồn nghệ sĩ',
        timeAndPlace: 'Cao Bằng · Chiến khu Việt Bắc (1941–1948)',
        badge: 'Di sản Văn học Việt Nam',
        imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
        archivalSpecs: 'Tức cảnh Pác Bó (02/1941) · Cảnh khuya (1947) · Nguyên tiêu / Rằm tháng Giêng (1948).',
        summary:
          'Những vần thơ kiệt tác kết hợp cổ điển và hiện đại, khắc họa phong thái ung dung, lạc quan và tình yêu thiên nhiên sâu lắng của Bác giữa khói lửa kháng chiến.',
        historicalContext:
          'Trong những năm tháng gian khổ nhất ở Pác Bó (1941) và chiến khu Việt Bắc (1947–1948), giữa bộn bề việc quân cơ mật, Bác vẫn mở rộng tâm hồn đón ánh trăng rừng, tiếng suối trong và truyền ngọn lửa lạc quan tới toàn dân tộc.',
        fullAnalysis: [
          'Trong “Tức cảnh Pác Bó”, bốn câu thơ thất ngôn tứ tuyệt mộc mạc nâng cuộc sống thiếu thốn “cháo bẹ, rau măng” lên tầm cao tinh thần “Cuộc đời cách mạng thật là sang”.',
          'Trong “Cảnh khuya” và “Nguyên tiêu”, ánh trăng chiến khu trở thành người bạn tri âm của vị lãnh tụ thao thức “chưa ngủ vì lo nỗi nước nhà”, thể hiện sâu sắc quan điểm: “Nay ở trong thơ nên có thép / Nhà thơ cũng phải biết xung phong”.',
        ],
        coreValues: [
          'Phong thái ung dung, tự tại, biến gian khổ thành vẻ đẹp tinh thần lạc quan cách mạng.',
          'Quan điểm văn hóa nghệ thuật: “Văn hóa nghệ thuật cũng là một mặt trận. Anh chị em là chiến sĩ trên mặt trận ấy”.',
        ],
        originalExcerpt:
          '“Tiếng suối trong như tiếng hát xa / Trăng lồng cổ thụ, bóng lồng hoa / Cảnh khuya như vẽ, người chưa ngủ / Chưa ngủ vì lo nỗi nước nhà.” (Cảnh khuya, 1947).',
        citation: 'Hồ Chí Minh Toàn tập, Tập 5 · Thư gửi các họa sĩ (1951)',
        discussionQuestions: [
          'Tinh thần “Văn hóa nghệ thuật cũng là một mặt trận” có ý nghĩa gì đối với hoạt động văn nghệ quần chúng và câu lạc bộ thơ ca tại Phường Thủ Dầu Một?',
        ],
        thuDauMotLesson:
          'Phát triển phong trào văn nghệ quần chúng, đờn ca tài tử, ngâm thơ về Bác trong các dịp lễ lớn 19/5, 02/9 tại các Nhà Văn hóa Khu phố.',
      },
      {
        id: 'tc-02-tho-chuc-tet',
        code: 'THƠ CHÚC TẾT',
        title: 'Hệ thống 22 Bài Thơ Chúc Tết của Bác Hồ (1942–1969) — Hiệu lệnh mùa xuân của dân tộc',
        timeAndPlace: 'Phát sóng đêm Giao thừa trên Đài Tiếng nói Việt Nam (1942–1969)',
        badge: 'Ký ức thiêng liêng',
        imageUrl: '/assets/hcm-space/hoasen.png',
        archivalSpecs: 'Từ bài thơ Chúc năm mới 1942 đến bài thơ Chúc Tết cuối cùng Xuân Kỷ Dậu 1969.',
        summary:
          'Suốt gần ba thập kỷ, giọng đọc ấm áp của Bác Hồ đọc thơ chúc Tết đêm Giao thừa trở thành nét đẹp văn hóa thiêng liêng nhất trong lòng mỗi gia đình Việt Nam.',
        historicalContext:
          'Mỗi bài thơ chúc Tết của Bác đều ngắn gọn, dễ thuộc, tổng kết thắng lợi năm cũ và định hướng nhiệm vụ năm mới bằng ngôn từ gần gũi như lời chúc của người cha già gửi tới muôn triệu con cháu.',
        fullAnalysis: [
          'Từ bài thơ “Chúc năm mới 1942” kêu gọi toàn dân đoàn kết đánh đuổi Nhật – Pháp đến bài thơ Xuân Kỷ Dậu 1969 với câu kết xúc động “Bắc Nam sum họp, xuân nào vui hơn”, thơ chúc Tết của Bác là biên niên sử bằng thơ của cách mạng Việt Nam.',
        ],
        coreValues: [
          'Sức mạnh kết nối triệu trái tim bằng ngôn ngữ giản dị, chân thành và giàu niềm tin.',
          'Khát vọng thống nhất non sông, hòa bình và hạnh phúc cho mọi nhà.',
        ],
        originalExcerpt:
          '“Năm qua thắng lợi vẻ vang / Năm nay tiền tuyến chắc càng thắng to / Vì độc lập, vì tự do / Đánh cho Mỹ cút, đánh cho ngụy nhào / Tiến lên! Chiến sĩ, đồng bào / Bắc Nam sum họp, xuân nào vui hơn!” (Xuân Kỷ Dậu, 1969).',
        citation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 532 · Đài Tiếng nói Việt Nam (VOV)',
        discussionQuestions: [
          'Vì sao thơ chúc Tết của Bác Hồ dù rất giản dị nhưng lại có sức lay động và lưu truyền qua nhiều thế hệ?',
        ],
        thuDauMotLesson:
          'Tổ chức chương trình phát thanh “Mùa xuân dâng Bác” và thăm hỏi gia đình chính sách, hộ khó khăn mỗi dịp Tết cổ truyền tại Phường Thủ Dầu Một.',
      },
    ],
  },

  // =========================================================================
  // CHUYÊN ĐỀ 12: SẮC LỆNH KHAI QUỐC 1945–1946 & NHÀ NƯỚC PHÁP QUYỀN CỦA DÂN
  // =========================================================================
  {
    id: 'ch-sac-lenh-phap-quyen',
    number: '12',
    shortTitle: 'Sắc lệnh & Pháp quyền',
    fullTitle: 'Chuyên đề 12: Hệ Thống Sắc Lệnh Khai Quốc (1945–1946) & Tư Tưởng Nhà Nước Pháp Quyền Của Dân',
    subtitle: 'Từ Sắc lệnh Tổng tuyển cử, Sắc lệnh Bình dân học vụ, Sắc lệnh chống tham nhũng đến Hiến pháp dân chủ đầu tiên năm 1946',
    overview:
      'Ngay trong những tháng đầu tiên sau ngày Độc lập 02/9/1945, Chủ tịch Hồ Chí Minh đã ký ban hành hàng loạt Sắc lệnh lịch sử kiến tạo nền móng cho Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam: tôn trọng quyền làm chủ của Nhân dân, đề cao thượng tôn pháp luật và xử lý nghiêm minh tệ tham ô, cửa quyền.',
    items: [
      {
        id: 'sl-01-tong-tuyen-cu-binh-dan',
        code: 'SẮC LỆNH 1945',
        title: 'Sắc lệnh Tổng tuyển cử (08/9/1945) & Sắc lệnh thành lập Nha Bình dân học vụ',
        timeAndPlace: 'Hà Nội · Tháng 9/1945 · Lưu trữ tại Cục Văn thư & Lưu trữ Nhà nước',
        badge: 'Kiến tạo Dân chủ',
        imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
        archivalSpecs: 'Sắc lệnh số 14-SL (08/9/1945) về Tổng tuyển cử · Sắc lệnh số 17-SL & 19-SL về Bình dân học vụ.',
        summary:
          'Chỉ 6 ngày sau Tuyên ngôn Độc lập, Chủ tịch Hồ Chí Minh ký liên tiếp các sắc lệnh trao quyền bầu cử phổ thông cho mọi công dân nam nữ từ 18 tuổi và phát động chiến dịch diệt “giặc dốt” toàn quốc.',
        historicalContext:
          'Trong bối cảnh hơn 90% dân số bị mù chữ dưới chế độ thực dân và đất nước chưa từng có Quốc hội, việc tổ chức Tổng tuyển cử phổ thông đầu phiếu (06/01/1946) và mở lớp Bình dân học vụ khắp làng xã là kỳ tích dân chủ hiếm có trên thế giới thời bấy giờ.',
        fullAnalysis: [
          'Bác khẳng định: “Một dân tộc dốt là một dân tộc yếu”. Chiến dịch Bình dân học vụ chỉ trong một năm đã giúp hơn 2,5 triệu đồng bào biết đọc, biết viết.',
          'Hiến pháp năm 1946 do Chủ tịch Hồ Chí Minh làm Trưởng ban soạn thảo là bản Hiến pháp dân chủ đầu tiên ở Đông Nam Á, khẳng định rõ quyền bình đẳng nam nữ, tự do tín ngưỡng và quyền làm chủ của Nhân dân.',
        ],
        coreValues: [
          'Thượng tôn pháp luật gắn liền với bảo đảm quyền con người, quyền công dân.',
          'Nâng cao dân trí là nền tảng bền vững nhất của nền độc lập và dân chủ.',
        ],
        originalExcerpt:
          '“Nước ta là nước dân chủ. Bao nhiêu lợi ích đều vì dân. Bao nhiêu quyền hạn đều của dân.” (Tác phẩm Dân vận, 1949).',
        citation: 'Cục Văn thư và Lưu trữ Nhà nước (luutru.gov.vn) · Hồ Chí Minh Toàn tập, Tập 4',
        discussionQuestions: [
          'Tinh thần phong trào “Bình dân học vụ” năm 1945 liên hệ trực tiếp thế nào với phong trào “Bình dân học vụ số” hỗ trợ người dân dùng dịch vụ công trực tuyến hôm nay?',
        ],
        thuDauMotLesson:
          'Triển khai mạnh mẽ phong trào “Bình dân học vụ số” tại các Tổ Công nghệ số cộng đồng ở 7 Khu phố Phường Thủ Dầu Một.',
      },
      {
        id: 'sl-02-liem-chinh-phap-luat',
        code: 'SẮC LỆNH LIÊM CHÍNH',
        title: 'Sắc lệnh số 223-SL (27/11/1946) về trừng trị tội hối lộ, biển thủ công quỹ & Phẩm chất Liêm chính',
        timeAndPlace: 'Chính phủ Việt Nam Dân chủ Cộng hòa · Tháng 11/1946',
        badge: 'Thượng tôn Pháp luật',
        imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
        archivalSpecs: 'Sắc lệnh số 223-SL (27/11/1946) · Sắc lệnh số 64-SL (23/11/1945) thành lập Ban Thanh tra đặc biệt.',
        summary:
          'Thể hiện quyết tâm sắt đá của Chủ tịch Hồ Chí Minh trong xây dựng bộ máy hành chính trong sạch, minh bạch, kiên quyết không bao che sai phạm bất kể chức vụ.',
        historicalContext:
          'Chủ tịch Hồ Chí Minh sớm nhận rõ nguy cơ quan liêu, tham ô khi cán bộ nắm quyền lực. Người ký thành lập Ban Thanh tra đặc biệt (11/1945) có quyền giám sát mọi cấp hành chính và ban hành Sắc lệnh 223-SL quy định mức phạt nghiêm khắc đối với hành vi nhận hối lộ, biển thủ của công.',
        fullAnalysis: [
          'Tư tưởng pháp quyền Hồ Chí Minh luôn kết hợp chặt chẽ giữa “Đức trị” (giáo dục, nêu gương đạo đức) và “Pháp trị” (kỷ luật nghiêm minh, không có vùng cấm, không có ngoại lệ).',
          'Trong giải quyết công việc công vụ, Bác yêu cầu cán bộ phải “công tâm, minh bạch, gần dân, tôn trọng thời gian của dân”.',
        ],
        coreValues: [
          'Pháp luật phải thẳng tay trừng trị những kẻ bất liêm, bất kỳ kẻ ấy ở địa vị nào, làm nghề nghiệp gì.',
          'Xây dựng nền hành chính phục vụ, minh bạch, liêm chính từ cấp cơ sở.',
        ],
        originalExcerpt:
          '“Pháp luật phải thẳng tay trừng trị những kẻ bất liêm, bất kỳ kẻ ấy ở địa vị nào, làm nghề nghiệp gì.” (Hồ Chí Minh Toàn tập, Tập 6, tr. 127).',
        citation: 'Hồ Chí Minh Toàn tập, Tập 4 & Tập 6 · Trung tâm Lưu trữ Quốc gia III',
        discussionQuestions: [
          'Việc công khai quy trình, thời hạn giải quyết hồ sơ tại Bộ phận Một cửa thể hiện tinh thần liêm chính và pháp quyền Hồ Chí Minh như thế nào?',
        ],
        thuDauMotLesson:
          'Thực hiện nghiêm cải cách hành chính, chuyển đổi số minh bạch và chuẩn mực “4 Xin – 4 Luôn” tại UBND Phường Thủ Dầu Một.',
      },
    ],
  },
];
