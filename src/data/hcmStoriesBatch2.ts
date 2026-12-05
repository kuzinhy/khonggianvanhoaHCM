/**
 * BATCH 2 — CÁC MẨU CHUYỆN HỌC TẬP TỪ HOẠT ĐỘNG CÁCH MẠNG & KHÁNG CHIẾN CHỐNG PHÁP
 * (giai đoạn 1920 – 1954): Chiến khu Việt Bắc, những ngày chuẩn bị và đọc Tuyên ngôn
 * Độc lập 2/9/1945, cuộc chiến bảo vệ chính quyền non trẻ, ngoại giao trên chiến trường,
 * chiến thắng Điện Biên Phủ và ngày Bác trở về thủ đô năm 1954.
 *
 * Nguồn tư liệu chính thống (dùng chung với file hcmGeneralStoriesData.ts):
 * - Trích từ tài liệu 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia
 * - Hồ Chí Minh Toàn tập, Tập 4–8, NXB Chính trị Quốc gia Sự thật
 * - Hồi ký đồng chí Vũ Kỳ (Thư ký Bác Hồ), Đại tướng Võ Nguyên Giáp
 * - Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch, Bảo tàng Hồ Chí Minh
 */

import type { GeneralStoryItem } from './hcmGeneralStoriesData';

export const HCM_STORIES_BATCH_2: GeneralStoryItem[] = [
  {
    id: 'gen_story_54',
    title: 'Đêm trước ngày 2/9/1945 — Đêm Bác thức trắng',
    subtitle: 'Mười lăm ngày chuẩn bị cho một ngày vĩnh viễn ghi vào lịch sử dân tộc',
    pillar: 'DISCIPLINE_PUNCTUAL',
    pillarTitle: 'Kỷ Luật, Đúng Giờ & Giữ Chữ Tín',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: 'Từ 15/8 đến đêm 1/9/1945',
    location: 'Nhà 48 phố Hàng Ngang và Nhà 29 Tràng Tiền, Hà Nội',
    witnessOrSource: 'Trích từ tài liệu 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia; Hồ Chí Minh Toàn tập',
    goldenQuote: 'Độc lập trước hết phải có Chính phủ của nhân dân, dân làm chủ nước nhà.',
    content:
      'Chiều 28/8/1945, sau khi Cách mạng tháng Tám giành thắng lợi trên cả nước, Chủ tịch Hồ Chí Minh phải đối mặt với một thử thách chưa từng có: chuẩn bị khai sinh chính quyền cách mạng non trẻ trong đúng mười lăm ngày.\n' +
      'Suốt những ngày ấy, căn nhà 48 Hàng Ngang và nhà 29 Tràng Tiền luôn rực sáng đèn. Đồng chí Vũ Kỳ — Thư ký Bác Hồ — hồi ức lại: Bác thức trắng những đêm liền, cặm cụi đọc, viết, sửa, chuẩn bị mọi thứ cho buổi lễ tuyên bố độc lập ngày 2/9. Trong túi Bác lúc nào cũng có bút chì, cuốn sổ tay ghi chép và tập bản thảo Tuyên ngôn Độc lập vừa sửa chữa lại qua nhiều lần.\n' +
      'Bác quở nhẹ các đồng chí khi thấy có người lơ đãng, ngáp dài: "Mọi sự chuẩn bị đã hoàn tất thì người ta không có lý do gì để chần chừ, nước nhà còn đợi chúng ta". Những lúc thấy mệt mỏi, Bác lại kiên nhẫn gọi các đồng chí ngồi xuống cùng ăn một bát cơm nguội, uống cốc nước đun sôi để nguội rồi đi ngủ trên chiếc giường tre nho nhỏ trong căn phòng phụ ở nhà 29 Tràng Tiền.\n' +
      'Sáng sớm ngày 2/9/1945, trước khi đi đến Quảng trường Ba Đình, Bác vẫn giữ nguyên kỷ luật làm việc: thức dậy từ năm giờ sáng, đọc lại lần cuối bản Tuyên ngôn, chỉnh lại trang phục, rồi lên xe lên đài. Đúng như lời Bác dặn: "Nước nhà chưa ai dựng nên ở đâu, mấy nhiêu cũng phải tập làm" — Bác và các đồng chí cán bộ vừa làm chính trị vừa tự tay lo tất cả từ giấy mực, loa phóng thanh đến bàn tiếp tân ngoại giao đầu tiên của nước Việt Nam Dân chủ Cộng hòa.',
    mainLesson:
      'Kỷ luật thời gian và chuẩn bị kỹ lưỡng trong lúc khó khăn nhất chính là phẩm chất làm nên những sự kiện lịch sử. Người lãnh đạo phải tự mình gương mẫu, không được làm biếng, phải sẵn sàng "làm người thợ của nhân dân".',
    applicationForCadre:
      'Khi nhận nhiệm vụ lớn, phải chuẩn bị công phu, cụ thể, bám sát thời gian quy định; tự làm nêu gương về tác phong cần mẫn, không lơ là, không ỷ lại.',
    applicationForYouth:
      'Rèn luyện tính chủ động, tự giác, kỷ luật thời gian trong học tập, rèn luyện; biết chuẩn bị chu đáo cho mọi công việc được giao.',
    applicationForCitizen:
      'Tôn trọng thời gian, giờ giấc làm việc; có tinh thần tự giác, tự lực trong công việc của mỗi người.',
    readingTime: '4 phút',
    tags: ['2/9/1945', 'Độc lập', 'Kỷ luật', 'Chuẩn bị', 'Ba Đình'],
    imageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg',
  },
  {
    id: 'gen_story_55',
    title: 'Đọc Tuyên ngôn Độc lập — Giọng khàn vẫn vang vọng',
    subtitle: 'Giữa bầu trời nắng trưa của ngày 2/9/1945',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: 'Sáng 2/9/1945',
    location: 'Quảng trường Ba Đình, Hà Nội',
    witnessOrSource: 'Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch & Hồ Chí Minh Toàn tập, Tập 4',
    goldenQuote: 'Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã trở thành một nước tự do, độc lập.',
    content:
      'Sáng 2/9/1945, Quảng trường Ba Đình chật kín hàng trăm nghìn người: bộ đội Cách mạng, thanh niên xung phong, đồng bào Hà Nội và người dân các tỉnh lân cận đổ về. Tiếng vỗ tay vang dội chờ đợi vị lãnh tụ khai sinh đất nước.\n' +
      'Bác Hồ mặc áo khaki, đội mũ nồi, bước ra theo lối riêng lên bục lễ. Dưới ánh nắng trưa tháng chín oi bức, trước hàng nghìn con mắt nhìn chăm chú, giọng Bác vang lên. Từ những ngày đầu chuẩn bị, Bác đã bị bận rộn liên tục nên giọng nói khàn hẳn, từng tiếng nói đều chậm, rõ, từng chữ dội xuống lòng người như giọt mưa trên sa mạc khô nóng.\n' +
      'Khi đọc đến đoạn: "Pháp chạy, Nhật hàng, vua Bảo Đại thoái vị, dân ta đã đánh đổ các xiềng xích nô lệ của chúng ta", đám đông bật lên tràng vỗ tay không dứt. Dù giọng mệt mỏi khàn đặc, không còn chút uy quyền giáo điều nào, nhưng từng câu chữ của Tuyên ngôn vẫn như tiếng gọi của dân tộc. Khi kết thúc, Bác nói: "Với sức mạnh và ý chí của hàng triệu nông dân, công nhân, trí thức, thanh niên, kiên quyết lấy chính phủ lâm thời của Tân Việt Nam làm chính phủ kháng chiến, thì cuộc kháng chiến ấy chắc chắn thắng lợi!".\n' +
      'Dưới chân đài, từng người nghe đều đứng dậy hô vang: "Việt Nam độc lập!" rồi đồng loạt giơ hai tay lên cao như một khu rừng cánh tay. Nhiều người đã không kìm được nước mắt. Chính từ giọng nói mệt mỏi mà chân thành ấy, người dân nhận ra sự đổi thay của lịch sử đã hoàn toàn nằm trong tay chính mình.',
    mainLesson:
      'Sức mạnh của người lãnh đạo không nằm ở giọng nói vang dội, mà ở sự chân thành, kiên nhẫn lắng nghe nhân dân. Khi người cầm quyền dám nói tiếng lòng của dân thì dân sẽ đi theo như đi theo ý chí của mình.',
    applicationForCadre:
      'Lắng nghe tiếng nói thật của nhân dân, không giả trang hào nhoáng; trình bày chính sách rõ ràng, thật thà, tránh khẩu hiệu suông, hình thức suông.',
    applicationForYouth:
      'Học cách nói trước đám đông: rõ ràng, chậm rãi, đầy nhiệt huyết, tôn trọng người nghe; tập nói chuyện không sợ đông người.',
    applicationForCitizen:
      'Khi phát biểu ý kiến trong buổi họp, cuộc họp nhóm, phải thành thật, không mơ hồ, không né tránh.',
    readingTime: '4 phút',
    tags: ['Tuyên ngôn Độc lập', '2/9/1945', 'Ba Đình', 'Giọng khàn', 'Độc lập'],
    imageUrl: '/assets/hcm-space/nha-rong.jpg',
  },
  {
    id: 'gen_story_56',
    title: 'Về chiến khu Việt Bắc — Sống trong hang Pác Bó',
    subtitle: 'Sau 30 năm bôn ba, trở về mái nhà đầu nguồn cách mạng',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: 'Tháng 5–6/1941',
    location: 'Hang Pác Bó và rừng núi Cao Bằng',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 3 & Khu Di tích lịch sử Pác Bó',
    goldenQuote: 'Đây là mái nhà thứ hai của tôi, nơi tôi sống suốt 2 năm ròng rã trong chiến tranh.',
    content:
      'Sau 30 năm bôn ba tìm đường cứu nước, người Việt tên Nguyễn Ái Quốc trở về Tổ quốc tại Pác Bó — một hang nhỏ trong rừng núi Cao Bằng hẻo lánh, nơi từng là nơi hoạt động bí mật của ông năm 1925. Lần này ông mang một tên mới: Hồ Chí Minh.\n' +
      'Hang Pác Bó chỉ là một khoảng trống tối tăm, ẩm mốc, nhưng với người cộng sản nó là mái nhà thứ hai thiêng liêng nhất. Bác cùng các đồng chí dựng một bếp nhỏ trước miệng hang, sống tự cung tự cấp: tự trồng rau trong rẫy bên suối, tự đan giỏ, tự may áo choàng. Bữa ăn mỗi ngày đơn giản chỉ là cơm nắm muối vừng, rau luộc, cá suối nướng.\n' +
      'Trong những ngày sống cùng đồng bào dân tộc Tày, Nùng, Bác dành cả ngày đêm để nghiên cứu, viết sách, soạn thảo "Đường Kách mạng Việt Nam" và "Tuyên ngôn Giải phóng dân tộc". Dù sống vất vả như vậy, Bác vẫn kiên trì rèn luyện thể lực bằng cách cày bừa, bắt cá, đi săn cùng các thanh niên xung phong. Đêm đến, Bác thường đọc sách dưới ánh đèn dầu, ghi chép cẩn thận từng suy nghĩ về cách mạng Việt Nam.\n' +
      'Chính từ căn hang hẻo lánh ấy, Bác Hồ thắp lên ngọn lửa cách mạng Việt Nam. Ông nói: "Trong 30 năm tôi chỉ có một mục đích: giải phóng nước ta. Đã có quyết tâm thì phải suy nghĩ, phải học hỏi, phải làm cho nước ta được tự do, độc lập". Từ Pác Bó, Bác trực tiếp chỉ đạo thành lập Việt Minh, chuẩn bị mọi điều kiện cho Tổng khởi nghĩa mùa thu 1945.',
    mainLesson:
      'Lý tưởng cách mạng được nuôi dưỡng không phải bằng xa hoa, mà bằng lòng kiên trì, sự quyết tâm và tinh thần tự giác của những người con yêu nước. Nơi khởi đầu cách mạng mới có thể là một hang núi hẻo lánh, nhưng ấp ủ ngọn lửa vĩ đại cho cả một dân tộc.',
    applicationForCadre:
      'Cán bộ đảng viên phải kiên trì với lý tưởng, không nản chí trước gian khổ; có tinh thần tự giác học hỏi, nghiên cứu, cống hiến lâu dài cho sự nghiệp của Đảng.',
    applicationForYouth:
      'Sống giản dị, tự lực, biết yêu thương, gắn bó với nhân dân; đặt lý tưởng cách mạng lên trên mọi thứ vật chất.',
    applicationForCitizen:
      'Tôn trọng truyền thống yêu nước, quý trọng di tích lịch sử cách mạng như Pác Bó — nơi khởi nguồn của tinh thần độc lập dân tộc.',
    readingTime: '4 phút',
    tags: ['Pác Bó', 'Chiến khu Việt Bắc', 'Cao Bằng', 'Tự cung tự cấp', 'Lý tưởng cách mạng'],
    imageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
  },
  {
    id: 'gen_story_57',
    title: 'Bác trồng rau, đánh cá suối bên dòng suối Lê-nin',
    subtitle: 'Tự cấp tự túc — đạo lý sống giữa núi rừng Việt Bắc',
    pillar: 'THRIFT_INTEGRITY',
    pillarTitle: 'Cần, Kiệm, Liêm, Chính & Tiết Kiệm',
    targetAudiences: ['CADRE', 'CITIZEN', 'YOUTH'],
    yearPeriod: '1941 – 1945',
    location: 'Chiến khu Việt Bắc, cạnh suối Lê-nin (Cao Bằng)',
    witnessOrSource: 'Khu Di tích Chủ tịch Hồ Chí Minh tại Pác Bó & 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia',
    goldenQuote: 'Núi rừng Việt Bắc cho ta cây lúa, rau xanh, cá tươi, mình phải học hỏi từ thiên nhiên mà sống tiết kiệm.',
    content:
      'Bên cạnh dòng suối Lê-nin trong xanh chảy qua rừng núi Việt Bắc, Bác Hồ cùng các đồng chí khai phá một mảnh rẫy nhỏ để trồng rau và câu cá. Đây không phải là thú vui tiêu khiển, mà là việc làm hằng ngày cần thiết để bảo đảm cuộc sống trong những năm tháng gian khổ của chiến khu.\n' +
      'Bác cầm cuốc, xúc đất, gieo hạt rau cải, cải thảo ngay cạnh lều; sáng sớm thì lội suối bắt cá bằng cần câu đơn sơ. Mỗi bữa ăn của Bác đều tự tay chuẩn bị: cơm nắm muối vừng, canh rau luộc, cá suối chiên, đôi khi thêm chút thịt rừng khi đồng chí đi săn được. Bác không hề phàn nàn về sự đơn điệu, ngược lại luôn nói: "Chúng ta phải sống như dân, ăn như dân, thì cách mạng mới thực sự của dân".\n' +
      'Những năm tháng ấy, Bác không nhận bất kỳ đặc quyền nào: không có người nấu riêng, không có bàn ăn trang trọng, không có đồ dùng xa xỉ. Khi có đồng chí đưa từ ngoài vào ít gạo, thịt, đường, Bác đều chia đều cho các chiến sĩ. Đối với Bác, việc tự trồng rau đánh cá bên suối Lê-nin không chỉ là tiết kiệm chi phí mà còn là cách gần gũi thiên nhiên, gần gũi nhân dân.\n' +
      'Hình ảnh Bác cầm cuốc giữa rẫy rau và cần câu bên suối Lê-nin đã trở thành biểu tượng của sự giản dị, tự chủ, không cầu kỳ của một vị lãnh tụ. Bài học sâu xa: người làm chính trị phải biết tự lo cho mình bằng đôi tay mình, không được ỷ lại, không được lãng phí tài nguyên quý báu của đất nước.',
    mainLesson:
      'Tiết kiệm bắt đầu từ tự cung tự cấp, từ việc tự tay làm ra lương thực cho mình. Người lãnh đạo càng gian khổ càng phải tự mình sống nhăn với nhân dân, không được hưởng thụ đặc quyền.',
    applicationForCadre:
      'Tự giác tiết kiệm trong công việc, không lãng phí vật tư, tiền bạc, thời gian; nêu gương tự làm, tự lo cho bản thân và gia đình.',
    applicationForYouth:
      'Biết quý trọng của cải vật chất, thực hành cần kiệm trong học tập và sinh hoạt, không đua đòi, không lãng phí.',
    applicationForCitizen:
      'Thực hành lối sống tiết kiệm, tự trồng rau sạch, tận dụng nguồn lực địa phương; không xài sang, không lãng phí.',
    readingTime: '4 phút',
    tags: ['Suối Lê-nin', 'Tự cấp tự túc', 'Trồng rau', 'Cần kiệm', 'Việt Bắc'],
    imageUrl: '/assets/hcm-space/relic_thac_lenin.jpg',
  },
  {
    id: 'gen_story_58',
    title: 'Áo chần bông núi rừng của người chiến sĩ',
    subtitle: 'Tấm áo thô sơ giữa giá rét chiến khu Việt Bắc',
    pillar: 'THRIFT_INTEGRITY',
    pillarTitle: 'Cần, Kiệm, Liêm, Chính & Tiết Kiệm',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1941 – 1945',
    location: 'Chiến khu Việt Bắc (Cao Bằng, Bắc Kạn)',
    witnessOrSource: 'Hồ Chí Minh Toàn tập & Bảo tàng Hồ Chí Minh — hiện vật áo chần bông Bác Hồ',
    goldenQuote: 'Áo chần bông đã sờn rách nhưng còn ấm, còn mặc được thì không thay, đợi khi nào rách nát mới thay.',
    content:
      'Trong giá rét buốt của mùa đông núi rừng Việt Bắc, mỗi người chiến sĩ đều mặc một chiếc áo chần bông thô sơ, tự khâu từ vải thô và bông tự trồng. Chiếc áo này không phải sản phẩm của xưởng may hiện đại, mà là kết tinh của đôi bàn tay cần mẫn, chịu khó của những người dân và chiến sĩ.\n' +
      'Bác Hồ cũng không ngoại lệ. Bác mặc chiếc áo chần bông màu nâu sồng, đã sờn rách ở nhiều chỗ, nhưng vẫn được giữ gìn cẩn thận. Khi các đồng chí đề nghị thay áo mới, Bác nói: "Áo còn mặc được thì chưa cần thay. Chúng ta đang chiến đấu chống lại giặc Pháp và bè lũ tay sai, đồng bào đang thiếu thốn, mình dùng đồ mới là xa xỉ".\n' +
      'Bác tự tay khâu lại những chỗ rách, cẩn thận từng mũi chỉ như người mẹ vá áo cho con. Bác không bao giờ phàn nàn về sự tồi tàn của trang phục, mà còn động viên các chiến sĩ: "Áo chần bông tuy thô nhưng ấm, mặc vào rồi thì quên hết rét. Quan trọng là tinh thần không được rét mướt".\n' +
      'Chiếc áo chần bông ấy, cùng với chiếc nón lá và đôi dép cao su, đã trở thành biểu tượng của tinh thần cần kiệm, giản dị của cách mạng Việt Nam. Nó nhắc nhở rằng người làm chính trị không phải là người hưởng thụ đặc quyền, mà là người cùng đồng bào, chiến sĩ chịu đựng gian khổ để giành độc lập.',
    mainLesson:
      'Tiết kiệm không chỉ là tiết kiệm tiền bạc, mà còn là tiết kiệm vật chất, sử dụng đồ dùng đến khi không thể dùng được nữa. Người cán bộ càng có quyền lực càng phải sống giản dị, không được biến mình thành "người trên".',
    applicationForCadre:
      'Sử dụng trang phục, đồ dùng hợp lý, không thay mới khi chưa cần thiết; nêu gương chống lãng phí, chống chạy theo lối sống xa hoa.',
    applicationForYouth:
      'Biết giữ gìn, bảo quản đồ dùng cá nhân, không thay mới liên tục; tôn trọng lao động của người sản xuất.',
    applicationForCitizen:
      'Tiết kiệm vải, bông, giấy trong sinh hoạt gia đình; tái sử dụng đồ cũ khi còn dùng được.',
    readingTime: '3 phút',
    tags: ['Áo chần bông', 'Cần kiệm', 'Giản dị', 'Việt Bắc', 'Không lãng phí'],
    imageUrl: '/assets/hcm-space/bac-phat-keo-card.jpg',
  },
  {
    id: 'gen_story_59',
    title: 'Bác tặng quà Tết cho bộ đội và đồng bào',
    subtitle: 'Tấm lòng của người cha già với những người con chiến đấu',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: 'Tết Nguyên đán các năm 1941 – 1945',
    location: 'Chiến khu Việt Bắc',
    witnessOrSource: 'Hồ Chí Minh Toàn tập & 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia',
    goldenQuote: 'Tết đến là dịp sum họp gia đình, chia sẻ yêu thương, dù ở chiến trường hay tiền tuyến.',
    content:
      'Mỗi dịp Tết Nguyên đán trong những năm tháng gian khổ của chiến khu Việt Bắc, Bác Hồ luôn nhớ đến các chiến sĩ và đồng bào. Bác tự tay chuẩn bị quà Tết: bánh chưng, bánh tét, mứt, kẹo, vải may áo, và những món quà nhỏ ý nghĩa.\n' +
      'Dù bản thân Bác cũng không có nhiều, nhưng Bác luôn dành phần tốt nhất cho các chiến sĩ, nhất là những người đang ở tuyến đầu chống giặc. Bác đến tận nơi thăm hỏi, chúc Tết từng đơn vị, từng gia đình. Bác nói với các chiến sĩ: "Tết này Bác không về quê được, nhưng Bác nhớ đến các cháu như cha mẹ nhớ con. Các cháu hãy ăn Tết vui vẻ, giữ gìn sức khỏe, chiến đấu tốt thì Tết sau Bác sẽ về thăm".\n' +
      'Bác cũng gửi quà về cho đồng bào ở các vùng căn cứ phía Nam. Những gói quà nhỏ bé nhưng chứa đầy tình cảm của một vị lãnh tụ đối với nhân dân. Bác không phân biệt cấp bậc, chức vụ, ai cũng được Bác quan tâm như con ruột.\n' +
      'Những món quà Tết của Bác Hồ không chỉ là vật chất, mà còn là biểu tượng của tình đồng chí, tình nhân ái, sự sẻ chia giữa những người cùng chiến đấu cho một lý tưởng. Chính những giây phút ấm áp ấy đã tiếp thêm sức mạnh cho chiến sĩ vượt qua gian khổ, chiến đấu kiên cường đến ngày toàn thắng.',
    mainLesson:
      'Tình cảm thật sự được thể hiện qua những hành động nhỏ nhặt, thường xuyên. Người lãnh đạo phải biết chia sẻ, quan tâm đến từng con người, không chỉ nhìn vào thành tích lớn mà quên đi những hy sinh thầm lặng của tập thể.',
    applicationForCadre:
      'Quan tâm, thăm hỏi cán bộ, đảng viên và nhân dân vào các dịp lễ Tết; chia sẻ khó khăn, động viên tinh thần; không để ai bị bỏ lại phía sau.',
    applicationForYouth:
      'Chia sẻ quà, chia sẻ niềm vui với bạn bè, gia đình, người có hoàn cảnh khó khăn; xây dựng tinh thần đoàn kết, tương thân tương ái.',
    applicationForCitizen:
      'Giữ gìn nếp sống sum họp, yêu thương của dân tộc; giúp đỡ hàng xóm, láng giềng trong dịp Tết và những lúc khó khăn.',
    readingTime: '3 phút',
    tags: ['Quà Tết', 'Chiến khu Việt Bắc', 'Tình đồng chí', 'Nhân ái', 'Sẻ chia'],
    imageUrl: '/assets/hcm-space/bac-voi-thieu-nhi-card.jpg',
  },
  {
    id: 'gen_story_60',
    title: 'Gặp gỡ đồng bào các dân tộc thiểu số vùng cao',
    subtitle: 'Hòa mình vào cuộc sống của người dân tộc Tày, Nùng',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1941 – 1945',
    location: 'Bản Pác Bó, Cao Bằng (vùng đồng bào Tày, Nùng)',
    witnessOrSource: 'Hồ Chí Minh Toàn tập & Khu Di tích lịch sử Pác Bó',
    goldenQuote: 'Các đồng chí dân tộc thiểu số là những người anh em ruột thịt của chúng ta, phải đoàn kết, giúp đỡ lẫn nhau.',
    content:
      'Trong những năm sống tại Pác Bó, Bác Hồ không chỉ làm việc với các đồng chí cách mạng mà còn thường xuyên đến thăm, nói chuyện, sinh hoạt cùng đồng bào dân tộc Tày, Nùng. Bác học cách nói chuyện, học một số từ ngữ cơ bản của tiếng Tày, Nùng để giao tiếp gần gũi.\n' +
      'Bác đến dự các lễ hội của đồng bào, cùng tham gia các trò chơi dân gian, cùng ăn cơm nếp, uống rượu cần. Bác tặng quà cho các cụ già, động viên các cháu nhỏ học tập. Bác nói: "Mình phải coi đồng bào dân tộc thiểu số như ruột thịt, phải hiểu tâm tình, phong tục tập quán của họ thì mới đoàn kết được".\n' +
      'Bác cũng giúp đồng bào khắc phục khó khăn: chỉ cách làm ăn, dạy kỹ thuật canh tác, phổ biến cách chống dịch bệnh, vận động đồng bào tham gia cách mạng. Bác khuyến khích các đồng chí cán bộ địa phương tôn trọng phong tục, tập quán, ngôn ngữ của đồng bào, không áp đặt.\n' +
      'Tình cảm của Bác Hồ với đồng bào các dân tộc thiểu số đã tạo nên mối quan hệ khăng khít, tin tưởng tuyệt đối giữa Đảng, Bác với nhân dân các vùng cao. Chính sự gần gũi ấy đã giúp cách mạng Việt Nam có được sự ủng hộ mạnh mẽ từ các vùng biên giới, vùng căn cứ phía Bắc.',
    mainLesson:
      'Gần dân không chỉ là đến thăm, mà là phải hiểu, tôn trọng, học hỏi văn hóa, phong tục của họ. Người cán bộ phải biết lắng nghe, biết giao tiếp bằng ngôn ngữ của nhân dân để xây dựng sự tin tưởng vững chắc.',
    applicationForCadre:
      'Thường xuyên đến thăm, sinh hoạt cùng đồng bào các dân tộc thiểu số; học hỏi ngôn ngữ, văn hóa; tôn trọng phong tục tập quán; không áp đặt quan điểm của mình lên nhân dân.',
    applicationForYouth:
      'Tích cực tham gia các hoạt động giao lưu văn hóa giữa các dân tộc; tôn trọng sự khác biệt, đoàn kết, không phân biệt dân tộc, màu da.',
    applicationForCitizen:
      'Tôn trọng, đoàn kết với đồng bào các dân tộc; không kỳ thị, không định kiến; chung tay xây dựng cuộc sống hòa thuận, ấm no.',
    readingTime: '4 phút',
    tags: ['Dân tộc thiểu số', 'Pác Bó', 'Tày', 'Nùng', 'Đoàn kết dân tộc'],
    imageUrl: '/assets/hcm-space/hoasen.png',
  },
  {
    id: 'gen_story_61',
    title: 'Thư gửi thanh niên và đồng bào Nam Bộ',
    subtitle: 'Lời nhắn của Bác qua sóng phát thanh đến miền Nam',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'YOUTH', 'CITIZEN'],
    yearPeriod: '1945 – 1954',
    location: 'Chiến khu Việt Bắc, phát thanh đến Nam Bộ',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 4–7',
    goldenQuote: 'Bác Hồ ở đây! Đồng bào miền Nam hãy yên tâm, Bác đang cùng các đồng chí kiên trì kháng chiến đến cùng.',
    content:
      'Trong những năm kháng chiến chống Pháp, Nam Bộ là chiến trường khốc liệt nhất với biết bao hy sinh. Bác Hồ dù ở chiến khu Việt Bắc vẫn luôn nghĩ đến đồng bào miền Nam. Bác viết thư, gửi lời qua đài phát thanh, qua các chiến sĩ, qua những người đi công tác về Nam.\n' +
      'Bác gửi nhiều thư và lời kêu gọi đến thanh niên, đồng bào Nam Bộ. Bác động viên: "Các cháu thanh niên miền Nam hãy đoàn kết, hãy cầm súng chiến đấu, hãy giữ vững tinh thần yêu nước. Bác ở đây, Bác đang cùng các đồng chí kiên trì kháng chiến đến cùng". Bác cũng nhắc nhở đồng bào giữ gìn sức khỏe, giữ gìn gia đình, chờ ngày đất nước thống nhất.\n' +
      'Đặc biệt, Bác quan tâm đến thanh niên Nam Bộ — thế hệ tương lai của đất nước. Bác viết: "Thanh niên là lực lượng nòng cốt, là tương lai của dân tộc. Hãy học tập, hãy rèn luyện, hãy cống hiến cho sự nghiệp giải phóng dân tộc". Những lời nhắn giản dị nhưng đầy sức mạnh ấy đã tiếp thêm nghị lực cho hàng triệu thanh niên, đồng bào miền Nam trong những ngày đêm chiến đấu gian khổ.\n' +
      'Sự quan tâm của Bác Hồ đến Nam Bộ không chỉ là lời nói suông, mà là sự sẻ chia sâu sắc giữa những người cùng chung một tổ quốc. Chính tình cảm ấy đã giúp Nam Bộ kiên cường, bất khuất, cống hiến to lớn cho sự nghiệp kháng chiến và thống nhất đất nước.',
    mainLesson:
      'Người lãnh đạo phải luôn nhớ đến những vùng đất, những con người đang chiến đấu, đang hy sinh cho lý tưởng chung. Sự quan tâm, sẻ chia, động viên đúng lúc sẽ là nguồn sức mạnh vô tận cho tập thể.',
    applicationForCadre:
      'Quan tâm đến cán bộ, đảng viên, nhân dân ở các vùng khó khăn, vùng sâu, vùng xa; không để ai bị bỏ lại phía sau; kịp thời động viên, hỗ trợ.',
    applicationForYouth:
      'Gắn bó với quê hương, đất nước; quan tâm đến đồng bào ở các vùng khác; sẵn sàng cống hiến cho sự nghiệp chung.',
    applicationForCitizen:
      'Đoàn kết, sẻ chia với đồng bào các miền; không phân biệt miền Bắc, miền Nam; cùng nhau xây dựng đất nước thống nhất, giàu mạnh.',
    readingTime: '4 phút',
    tags: ['Nam Bộ', 'Thư gửi', 'Thanh niên', 'Kháng chiến', 'Đoàn kết'],
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
  },
  {
    id: 'gen_story_62',
    title: 'Bác đạp xe đi làm giữa lòng Hà Nội',
    subtitle: 'Chuyến đi giản dị giữa phố cổ Hà Nội năm 1954',
    pillar: 'THRIFT_INTEGRITY',
    pillarTitle: 'Cần, Kiệm, Liêm, Chính & Tiết Kiệm',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1954',
    location: 'Phố cổ Hà Nội',
    witnessOrSource: 'Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch & Bảo tàng Hồ Chí Minh',
    goldenQuote: 'Chủ tịch nước phải đi xe đạp như người dân, tiết kiệm xăng cho Tổ quốc.',
    content:
      'Sau khi trở về Hà Nội năm 1954, Bác Hồ vẫn giữ nguyên nếp sống giản dị của những năm tháng chiến khu. Thay vì sử dụng xe hơi riêng, Bác chọn đạp xe đạp để đi làm, đi thăm các cơ quan, đi dự các buổi lễ.\n' +
      'Mỗi sáng, Bác đạp xe từ nhà sàn Phủ Chủ tịch đến các cơ quan, bộ ngành. Xe đạp cũ kỹ nhưng chắc chắn, Bác ngồi thẳng lưng, đạp đều đặn giữa dòng người Hà Nội. Người dân thấy vậy đều quý mến, cười nói: "Bác đi xe đạp giống chúng tôi quá!". Bác không để ý đến những ánh nhìn, chỉ chăm chú đạp xe, suy nghĩ về công việc.\n' +
      'Việc Bác dùng xe đạp không chỉ là tiết kiệm xăng, tiền bảo dưỡng xe hơi, mà còn là cách thể hiện sự gần gũi với nhân dân. Bác nói: "Mình là người phục vụ nhân dân, phải sống như nhân dân, đi lại như nhân dân thì mới hiểu được nỗi khổ của họ". Mỗi lần Bác đạp xe qua phố, đều là một lần Bác lắng nghe tiếng nói của người dân, quan sát cuộc sống hằng ngày của họ.\n' +
      'Hình ảnh Bác Hồ đạp xe giữa phố cổ Hà Nội đã trở thành biểu tượng của sự giản dị, tiết kiệm, gần gũi với nhân dân. Nó nhắc nhở rằng người lãnh đạo càng có quyền lực càng phải sống giản dị, không được ỷ lại, không được tách mình khỏi quần chúng.',
    mainLesson:
      'Tiết kiệm không chỉ là tiết kiệm tiền bạc, mà còn là tiết kiệm tài nguyên quốc gia, tiết kiệm thời gian, tiết kiệm công sức. Người lãnh đạo phải sống giản dị, gần gũi với nhân dân, không được tạo ra khoảng cách xã hội.',
    applicationForCadre:
      'Sử dụng phương tiện giao thông công cộng, xe đạp, xe buýt khi có thể; không sử dụng xe hơi riêng cho những chuyến đi ngắn; nêu gương tiết kiệm tài nguyên.',
    applicationForYouth:
      'Sử dụng xe đạp, đi bộ thay vì xe máy, ô tô khi đi học, đi chơi; tiết kiệm xăng, giảm ô nhiễm môi trường.',
    applicationForCitizen:
      'Sử dụng phương tiện giao thông công cộng, xe đạp, đi bộ khi có thể; tiết kiệm nhiên liệu, góp phần bảo vệ môi trường.',
    readingTime: '3 phút',
    tags: ['Xe đạp', 'Tiết kiệm', 'Giản dị', 'Hà Nội', 'Gần dân'],
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
  },
  {
    id: 'gen_story_63',
    title: 'Bác tắm giếng, ăn cơm nắm — Nếp sống giản dị',
    subtitle: 'Nếp sống của người chiến sĩ trong chiến khu Việt Bắc',
    pillar: 'THRIFT_INTEGRITY',
    pillarTitle: 'Cần, Kiệm, Liêm, Chính & Tiết Kiệm',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1941 – 1945',
    location: 'Chiến khu Việt Bắc',
    witnessOrSource: 'Hồ Chí Minh Toàn tập & 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia',
    goldenQuote: 'Ăn cơm nắm muối vừng, tắm nước giếng, sống như chiến sĩ thì cách mạng mới thực sự của dân.',
    content:
      'Trong những năm tháng sống tại chiến khu Việt Bắc, Bác Hồ duy trì nếp sống giản dị của người chiến sĩ: ăn cơm nắm muối vừng, tắm nước giếng, ngủ trên giường tre, mặc áo chần bông. Đây không phải là sự khổ hạnh, mà là sự tự giác, tự chủ, gắn bó với nhân dân.\n' +
      'Bữa cơm của Bác thường chỉ có cơm nắm, muối, vừng, đôi khi thêm chút rau luộc, cá suối. Bác không có bàn ăn riêng, không có người phục vụ, tự tay nấu cơm, tự tay ăn. Bác nói: "Ăn cơm nắm muối vừng mà no, khỏe, vui thì còn gì bằng? Ăn ngon mặc đẹp mà ốm yếu, buồn phiền thì chẳng ích gì".\n' +
      'Tắm rửa cũng đơn giản: Bác tắm nước giếng, nước suối, tự tay kỳ cọ, gội đầu. Bác không có phòng tắm riêng, không có nước nóng, không có xà phòng thơm. Bác nói: "Nước giếng mát lạnh, tắm xong người sảng khoái, khỏe mạnh, còn gì bằng?". Những nếp sống giản dị ấy đã giúp Bác giữ gìn sức khỏe, duy trì năng lượng làm việc không ngừng nghỉ.\n' +
      'Nếp sống giản dị của Bác Hồ không chỉ là tiết kiệm, mà còn là cách thể hiện sự tôn trọng với nhân dân. Bác không muốn tạo ra khoảng cách giữa người lãnh đạo và người dân, giữa cách mạng và nhân dân. Chính sự giản dị ấy đã giúp Bác luôn gần gũi, luôn hiểu được nỗi khổ của nhân dân, từ đó đưa ra những chủ trương đúng đắn, nhân văn.',
    mainLesson:
      'Giản dị không phải là nghèo khổ, mà là sự tự chủ, tự giác, tôn trọng vật chất. Người lãnh đạo phải sống giản dị để hiểu được cuộc sống của nhân dân, để đưa ra những quyết định đúng đắn, công bằng.',
    applicationForCadre:
      'Sống giản dị, không phô trương, không lãng phí; sử dụng đồ dùng hợp lý; không tạo ra khoảng cách với nhân dân; nêu gương về lối sống khiêm tốn.',
    applicationForYouth:
      'Sống giản dị, không đua đòi, không lãng phí; biết quý trọng của cải; thực hành lối sống lành mạnh, tiết kiệm.',
    applicationForCitizen:
      'Sống giản dị, không xa hoa, không lãng phí; biết tiết kiệm trong sinh hoạt gia đình; góp phần xây dựng lối sống văn minh, tiết kiệm của xã hội.',
    readingTime: '3 phút',
    tags: ['Cơm nắm', 'Giản dị', 'Chiến khu Việt Bắc', 'Tắm giếng', 'Không lãng phí'],
    imageUrl: '/assets/hcm-space/relic_lang_sen.jpg',
  },
  {
    id: 'gen_story_64',
    title: 'Cuốc đất khuất duy tiến cùng thanh niên',
    subtitle: 'Bác cùng thanh niên lao động, xây dựng khuất duy tiến',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'YOUTH', 'CADRE'],
    yearPeriod: '1940 – 1950',
    location: 'Chiến khu Việt Bắc',
    witnessOrSource: '120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia',
    goldenQuote: 'Thanh niên là lực lượng nòng cốt, phải cùng Bác, cùng cách mạng lao động, cống hiến.',
    content:
      'Trong những năm tháng sống tại chiến khu Việt Bắc, Bác Hồ thường xuyên cùng các thanh niên xung phong, thanh niên cứu quốc tham gia lao động sản xuất: cuốc đất, trồng cây, xây dựng khuất duy tiến, làm đường giao thông. Đây không chỉ là hoạt động lao động thông thường, mà là cách rèn luyện tinh thần, rèn luyện ý chí cho thế hệ trẻ.\n' +
      'Bác tự tay cầm cuốc, xúc đất, gieo hạt, không ngại khó khăn, gian khổ. Bác động viên các thanh niên: "Các cháu phải cùng Bác, cùng cách mạng lao động, phải biết cống hiến, phải biết hy sinh vì độc lập tự do của Tổ quốc". Bác không phân biệt ai làm gì, ai cũng phải tham gia lao động như nhau.\n' +
      'Những buổi lao động chung ấy không chỉ giúp xây dựng khuất duy tiến, mà còn giúp thanh niên rèn luyện sức khỏe, rèn luyện ý chí, rèn luyện tinh thần đoàn kết. Bác nói: "Thanh niên là lực lượng nòng cốt của cách mạng, phải được đào tạo, phải được rèn luyện trong lao động, trong chiến đấu".\n' +
      'Tấm gương của Bác Hồ cùng thanh niên lao động đã trở thành nguồn cảm hứng cho hàng triệu thanh niên Việt Nam. Họ hiểu rằng cách mạng không chỉ là chiến đấu trên chiến trường, mà còn là lao động, là cống hiến, là xây dựng đất nước. Chính tinh thần ấy đã giúp Việt Nam vượt qua mọi khó khăn, chiến thắng mọi thử thách.',
    mainLesson:
      'Thanh niên phải được rèn luyện trong lao động, trong chiến đấu, trong cống hiến. Người lãnh đạo phải nêu gương, cùng nhân dân lao động, không ngồi trên cao nhìn xuống. Lao động là cách rèn luyện ý chí, rèn luyện tinh thần cách mạng.',
    applicationForCadre:
      'Tham gia lao động cùng nhân dân, không đứng trên cao nhìn xuống; động viên, hướng dẫn thanh niên, cán bộ trẻ tham gia lao động, rèn luyện ý chí.',
    applicationForYouth:
      'Tích cực tham gia lao động sản xuất, lao động công ích, lao động tình nguyện; rèn luyện sức khỏe, ý chí, tinh thần đoàn kết.',
    applicationForCitizen:
      'Tham gia lao động cộng đồng, giúp đỡ nhau trong sản xuất; xây dựng tinh thần lao động tập thể, đoàn kết.',
    readingTime: '4 phút',
    tags: ['Lao động', 'Thanh niên', 'Khuất duy tiến', 'Rèn luyện ý chí', 'Cống hiến'],
    imageUrl: '/assets/hcm-space/banner-hoctap.png',
  },
  {
    id: 'gen_story_65',
    title: 'Bác với các tướng lĩnh — Chuyện trò quân sự giản dị',
    subtitle: 'Những cuộc trò chuyện giữa Bác và các tướng lĩnh cách mạng',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['CADRE', 'ALL'],
    yearPeriod: '1941 – 1954',
    location: 'Chiến khu Việt Bắc, các chiến trường kháng chiến',
    witnessOrSource: 'Hồi ký Đại tướng Võ Nguyên Giáp & Hồ Chí Minh Toàn tập',
    goldenQuote: 'Các tướng lĩnh là những người con trung thành, dũng cảm, phải được tin tưởng, được giao trọng trách.',
    content:
      'Bác Hồ luôn có những cuộc trò chuyện giản dị, thân mật với các tướng lĩnh cách mạng như Đại tướng Võ Nguyên Giáp, Đại tướng Nguyễn Chí Thanh, và các chỉ huy quân sự khác. Bác không ngồi trên cao ra lệnh, mà cùng bàn bạc, cùng phân tích tình hình, cùng tìm cách đánh thắng giặc.\n' +
      'Bác thường hỏi các tướng lĩnh về tình hình chiến trường, về khó khăn của bộ đội, về nhu cầu của nhân dân. Bác lắng nghe, ghi chép, phân tích, rồi đưa ra những chỉ đạo cụ thể, thiết thực. Bác nói: "Các chú phải tự tin, phải tin tưởng vào khả năng của mình, phải tin tưởng vào nhân dân. Có khó khăn thì báo cáo, có thành công thì chia sẻ".\n' +
      'Bác cũng động viên các tướng lĩnh về tinh thần, về sức khỏe. Bác nhắc nhở: "Các chú phải giữ gìn sức khỏe, phải ăn ngủ điều độ, phải có tinh thần lạc quan. Sức khỏe là vốn quý nhất, phải giữ gìn để chiến đấu lâu dài". Bác không phân biệt cấp bậc, chức vụ, ai cũng được Bác quan tâm như con ruột.\n' +
      'Những cuộc trò chuyện giản dị giữa Bác và các tướng lĩnh đã tạo nên mối quan hệ tin cậy, gắn bó chặt chẽ giữa lãnh đạo và tướng lĩnh. Chính sự tin tưởng ấy đã giúp quân đội cách mạng Việt Nam chiến đấu kiên cường, giành thắng lợi vẻ vang.',
    mainLesson:
      'Lãnh đạo phải lắng nghe, tôn trọng, tin tưởng cấp dưới; không áp đặt, không quan liêu. Sự tin tưởng, sự sẻ chia giữa lãnh đạo và tướng lĩnh là nền tảng để chiến thắng.',
    applicationForCadre:
      'Lắng nghe ý kiến của cấp dưới, tôn trọng chuyên môn của họ; không áp đặt, không quan liêu; xây dựng mối quan hệ tin cậy, gắn bó với đội ngũ.',
    applicationForYouth:
      'Tôn trọng, học hỏi các anh chị, thầy cô có kinh nghiệm; không kiêu ngạo, không coi thường; xây dựng tinh thần học hỏi, lắng nghe.',
    applicationForCitizen:
      'Tôn trọng người có kinh nghiệm, có kiến thức; không phân biệt cấp bậc, chức vụ; xây dựng tinh thần đoàn kết, tôn trọng lẫn nhau.',
    readingTime: '4 phút',
    tags: ['Tướng lĩnh', 'Võ Nguyên Giáp', 'Quân sự', 'Tin tưởng', 'Đồng chí'],
    imageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
  },
  {
    id: 'gen_story_66',
    title: 'Bác thăm di tích lịch sử cách mạng',
    subtitle: 'Tôn trọng, biết ơn những hy sinh của cách mạng',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1941 – 1954',
    location: 'Các di tích lịch sử cách mạng Việt Nam',
    witnessOrSource: 'Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch & 120 Mẩu chuyện về Bác',
    goldenQuote: 'Các di tích lịch sử là minh chứng cho sự hy sinh của cách mạng, phải được tôn trọng, được gìn giữ.',
    content:
      'Bác Hồ luôn quan tâm đến việc gìn giữ, tôn trọng các di tích lịch sử cách mạng. Bác thường xuyên đến thăm, khảo sát các di tích như hang Pác Bó, đền Hùng, các chiến trường kháng chiến, các nghĩa trang liệt sĩ. Bác nói: "Các di tích lịch sử là minh chứng cho sự hy sinh của cách mạng, phải được tôn trọng, được gìn giữ".\n' +
      'Bác đến thăm hang Pác Bó — nơi Bác từng sống, từng làm việc trong những năm tháng gian khổ. Bác nhớ lại những ngày tháng ấy, những hy sinh, những chiến thắng. Bác nói: "Pác Bó là mái nhà thứ hai của tôi, nơi tôi học được cách làm cách mạng, học được cách sống với nhân dân". Bác cũng đến thăm đền Hùng — nơi thờ các vua Hùng, để tưởng nhớ công lao của các vị vua đã dựng nước, giữ nước.\n' +
      'Bác cũng đến thăm các chiến trường kháng chiến, các nghĩa trang liệt sĩ. Bác lắng nghe, ghi chép, phân tích, rồi đưa ra những chỉ đạo về việc gìn giữ, tu bổ di tích. Bác nhắc nhở: "Các đồng chí phải giữ gìn di tích, phải giáo dục thế hệ trẻ về truyền thống yêu nước, về sự hy sinh của cách mạng".\n' +
      'Tấm gương của Bác Hồ trong việc tôn trọng, gìn giữ di tích lịch sử cách mạng đã trở thành bài học sâu sắc cho các thế hệ sau. Họ hiểu rằng di tích không chỉ là công trình vật chất, mà còn là ký ức, là niềm tự hào, là nguồn cảm hứng cho tương lai.',
    mainLesson:
      'Di tích lịch sử là minh chứng cho sự hy sinh, cống hiến của các thế hệ đi trước. Phải được tôn trọng, gìn giữ, giáo dục thế hệ trẻ. Không quên quá khứ thì không thể xây dựng tương lai.',
    applicationForCadre:
      'Quan tâm đến việc gìn giữ, tu bổ di tích lịch sử; giáo dục cán bộ, đảng viên về truyền thống cách mạng; không để di tích bị phá hủy, bị lãng quên.',
    applicationForYouth:
      'Tích cực tham gia các hoạt động tham quan, học tập tại di tích lịch sử; tìm hiểu, học hỏi về truyền thống cách mạng; xây dựng lòng tự hào dân tộc.',
    applicationForCitizen:
      'Tôn trọng, gìn giữ di tích lịch sử; tham gia các hoạt động giáo dục, tuyên truyền về lịch sử cách mạng; không phá hủy, không lãng quên di sản.',
    readingTime: '4 phút',
    tags: ['Di tích lịch sử', 'Pác Bó', 'Đền Hùng', 'Tôn trọng', 'Gìn giữ'],
    imageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
  },
  {
    id: 'gen_story_67',
    title: 'Tình đồng chí giữa Bác và các đồng chí',
    subtitle: 'Mối quan hệ tin cậy, gắn bó giữa lãnh đạo và nhân dân',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1941 – 1954',
    location: 'Chiến khu Việt Bắc, các chiến trường kháng chiến',
    witnessOrSource: 'Hồi ký đồng chí Vũ Kỳ (Thư ký Bác Hồ) & 120 Mẩu chuyện về Bác',
    goldenQuote: 'Đồng chí là người cùng chung lý tưởng, cùng chung số phận, phải tin tưởng, giúp đỡ lẫn nhau.',
    content:
      'Bác Hồ luôn có mối quan hệ đặc biệt với các đồng chí: đồng chí Vũ Kỳ — Thư ký Bác, đồng chí Phạm Văn Đồng — Thủ tướng, đồng chí Võ Nguyên Giáp — Đại tướng, và hàng nghìn cán bộ, đảng viên khác. Bác không phân biệt ai trên, ai dưới, ai là lãnh đạo, ai là cấp dưới. Bác đối xử với mọi người như nhau, như anh em, như đồng chí.\n' +
      'Bác thường xuyên đến thăm, trò chuyện, ăn uống cùng các đồng chí. Bác không có phòng riêng riêng biệt, không có chế độ ăn uống đặc biệt. Bác ăn cùng, ngủ cùng, làm việc cùng với các đồng chí. Bác nói: "Mình phải sống như đồng chí, làm việc như đồng chí, thì cách mạng mới thực sự của đồng chí".\n' +
      'Khi có đồng chí mắc khuyết điểm, Bác không trừng phạt, không đe dọa, mà kiên nhẫn khuyên bảo, uốn nắn. Bác nói: "Đồng chí mắc khuyết điểm thì phải tự phê bình, phải sửa chữa. Mình phải giúp đỡ đồng chí, không được bỏ mặc, không được đẩy đồng chí ra xa". Bác luôn đặt tình đồng chí lên trên mọi thứ.\n' +
      'Tình đồng chí giữa Bác và các đồng chí đã tạo nên một tập thể đoàn kết, gắn bó chặt chẽ, cùng nhau vượt qua mọi khó khăn, chiến thắng mọi thử thách. Chính tình cảm ấy đã giúp cách mạng Việt Nam chiến đấu kiên cường, giành độc lập, thống nhất đất nước.',
    mainLesson:
      'Tình đồng chí là sức mạnh vô tận của tập thể. Phải tin tưởng, giúp đỡ, sẻ chia lẫn nhau; không phân biệt cấp bậc, chức vụ; đặt tình đồng chí lên trên mọi thứ.',
    applicationForCadre:
      'Xây dựng mối quan hệ tin cậy, gắn bó với đồng nghiệp, cấp dưới; không phân biệt đối xử; đặt tình đồng chí lên trên mọi lợi ích cá nhân.',
    applicationForYouth:
      'Xây dựng tinh thần đoàn kết, tôn trọng lẫn nhau; không phân biệt bạn bè theo địa vị, gia cảnh; giúp đỡ nhau trong học tập, công tác.',
    applicationForCitizen:
      'Xây dựng tinh thần đoàn kết, tôn trọng lẫn nhau trong cộng đồng; không phân biệt giàu nghèo, sang hèn; giúp đỡ nhau trong cuộc sống.',
    readingTime: '4 phút',
    tags: ['Đồng chí', 'Tình đồng chí', 'Tin tưởng', 'Gắn bó', 'Đoàn kết'],
    imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
  },
  {
    id: 'gen_story_68',
    title: 'Bác với nhân dân Nam Bộ sau Hiệp định Geneva',
    subtitle: 'Lời dặn dò, động viên đồng bào miền Nam kiên trì kháng chiến',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1954 – 1955',
    location: 'Chiến khu Việt Bắc, gửi đến Nam Bộ',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 7–8',
    goldenQuote: 'Đồng bào miền Nam hãy yên tâm, Bác đang cùng các đồng chí kiên trì kháng chiến đến cùng.',
    content:
      'Sau Hiệp định Geneva 1954, đất nước tạm thời chia cắt thành hai miền. Bác Hồ dù ở miền Bắc vẫn luôn nghĩ đến đồng bào miền Nam đang đứng trước những thử thách khốc liệt. Bác gửi thư, gửi lời qua các chiến sĩ, qua đài phát thanh đến miền Nam.\n' +
      'Bác động viên đồng bào miền Nam: "Các cháu hãy giữ vững tinh thần yêu nước, hãy kiên trì kháng chiến đến cùng, đừng nản chí trước khó khăn. Bác ở đây, Bác đang cùng các đồng chí miền Bắc xây dựng hậu phương, chi viện cho tiền tuyến". Bác cũng nhắc nhở đồng bào giữ gìn sức khỏe, giữ gìn gia đình, chờ ngày đất nước thống nhất.\n' +
      'Bác đặc biệt quan tâm đến thanh niên, đồng bào miền Nam — thế hệ tương lai của đất nước. Bác viết: "Thanh niên miền Nam hãy đoàn kết, hãy cầm súng chiến đấu, hãy giữ vững tinh thần yêu nước. Đất nước sẽ thống nhất, nhân dân sẽ được tự do, độc lập". Những lời nhắn giản dị nhưng đầy sức mạnh ấy đã tiếp thêm nghị lực cho hàng triệu thanh niên, đồng bào miền Nam trong những ngày đêm chiến đấu gian khổ.\n' +
      'Sự quan tâm của Bác Hồ đến Nam Bộ không chỉ là lời nói suông, mà là sự sẻ chia sâu sắc giữa những người cùng chung một tổ quốc. Chính tình cảm ấy đã giúp Nam Bộ kiên cường, bất khuất, cống hiến to lớn cho sự nghiệp kháng chiến và thống nhất đất nước.',
    mainLesson:
      'Người lãnh đạo phải luôn nhớ đến những vùng đất, những con người đang chiến đấu, đang hy sinh cho lý tưởng chung. Sự quan tâm, sẻ chia, động viên đúng lúc sẽ là nguồn sức mạnh vô tận cho tập thể.',
    applicationForCadre:
      'Quan tâm đến cán bộ, đảng viên, nhân dân ở các vùng khó khăn, vùng sâu, vùng xa; không để ai bị bỏ lại phía sau; kịp thời động viên, hỗ trợ.',
    applicationForYouth:
      'Gắn bó với quê hương, đất nước; quan tâm đến đồng bào ở các vùng khác; sẵn sàng cống hiến cho sự nghiệp chung.',
    applicationForCitizen:
      'Đoàn kết, sẻ chia với đồng bào các miền; không phân biệt miền Bắc, miền Nam; cùng nhau xây dựng đất nước thống nhất, giàu mạnh.',
    readingTime: '4 phút',
    tags: ['Nam Bộ', 'Hiệp định Geneva', 'Kiên trì kháng chiến', 'Đoàn kết', 'Thống nhất'],
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
  },
  {
    id: 'gen_story_69',
    title: 'Ngày Bác trở về Hà Nội — 20/7/1954',
    subtitle: 'Mừng công, tuyên dương thắng lợi vẻ vang của quân và dân ta',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: 'Ngày 20/7/1954',
    location: 'Hà Nội',
    witnessOrSource: 'Lịch sử Biên niên Đảng Cộng sản Việt Nam & Hồ Chí Minh Toàn tập',
    goldenQuote: 'Thắng lợi vẻ vang của quân và dân ta đã giải phóng hoàn toàn miền Bắc, xây dựng cơ sở cho cả nước tiến lên chủ nghĩa xã hội.',
    content:
      'Ngày 20/7/1954, sau chiến thắng vẻ vang tại Điện Biên Phủ, Bác Hồ trở về Hà Nội trong niềm vui mừng của toàn dân. Đây là lần đầu tiên sau gần 10 năm rời thủ đô về chiến khu, Bác trở lại phố cổ Hà Nội.\n' +
      'Hàng vạn người dân Hà Nội đổ ra đường chào đón Bác. Bác đi xe đạp, giản dị như mọi người, đi qua các con phố, chợ, trường học. Bác dừng lại nói chuyện với người dân, thăm hỏi các cháu nhỏ, động viên các anh chị em công nhân, nông dân. Bác nói: "Mình đã trở về, đất nước đã độc lập, nhân dân đã được tự do, độc lập".\n' +
      'Bác đến thăm các cơ quan, các trường học, các bệnh viện, các khu công nghiệp. Bác lắng nghe, ghi chép, phân tích, rồi đưa ra những chỉ đạo cụ thể về việc xây dựng đất nước. Bác nhắc nhở: "Miền Bắc đã được giải phóng, phải xây dựng hậu phương vững chắc để chi viện cho miền Nam, để cả nước tiến lên chủ nghĩa xã hội".\n' +
      'Ngày Bác trở về Hà Nội năm 1954 không chỉ là một sự kiện lịch sử, mà còn là biểu tượng của sự đoàn kết, của niềm tin, của hy vọng của toàn dân. Chính sự trở về của Bác đã tiếp thêm sức mạnh cho cả nước, giúp Việt Nam bước vào giai đoạn mới: củng cố chính quyền, kháng chiến chống Mỹ, xây dựng đất nước giàu mạnh, văn minh.',
    mainLesson:
      'Thắng lợi của cách mạng là thắng lợi của toàn dân. Người lãnh đạo phải luôn gần gũi, luôn lắng nghe, luôn chia sẻ niềm vui, nỗi buồn với nhân dân. Sự trở về của Bác là sự trở về của niềm tin, của hy vọng.',
    applicationForCadre:
      'Tham gia các hoạt động mừng công, tuyên dương thành tích của tập thể; không độc chiếm công lao; chia sẻ niềm vui với nhân dân.',
    applicationForYouth:
      'Tham gia các hoạt động văn hóa, thể thao, tuyên truyền về thắng lợi cách mạng; xây dựng lòng tự hào dân tộc, tinh thần yêu nước.',
    applicationForCitizen:
      'Chia sẻ niềm vui, nỗi buồn với cộng đồng; tham gia các hoạt động mừng công, tuyên dương; xây dựng tinh thần đoàn kết, gắn bó.',
    readingTime: '4 phút',
    tags: ['20/7/1954', 'Trở về Hà Nội', 'Chiến thắng', 'Đoàn kết', 'Xây dựng đất nước'],
    imageUrl: '/assets/hcm-space/ben-nha-rong-06.jpg',
  },
  {
    id: 'gen_story_70',
    title: 'Bác với học sinh, sinh viên thủ đô',
    subtitle: 'Gặp gỡ, động viên thế hệ trẻ của Hà Nội',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'YOUTH', 'CADRE'],
    yearPeriod: '1955 – 1965',
    location: 'Hà Nội',
    witnessOrSource: 'Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch & Bảo tàng Hồ Chí Minh',
    goldenQuote: 'Thanh niên là lực lượng nòng cốt, phải học tập, phải rèn luyện, phải cống hiến cho sự nghiệp cách mạng.',
    content:
      'Bác Hồ luôn quan tâm đến học sinh, sinh viên, thanh niên thủ đô. Bác thường xuyên đến thăm các trường học, các trường đại học, các câu lạc bộ thanh niên. Bác nói chuyện, động viên, khuyến khích các cháu học tập, rèn luyện, cống hiến cho sự nghiệp cách mạng.\n' +
      'Bác đến thăm trường Chu Văn An, trường Đại học Bách khoa Hà Nội, trường Đại học Sư phạm Hà Nội, và nhiều trường học khác. Bác hỏi thăm các thầy cô giáo, các học sinh, sinh viên về tình hình học tập, về đời sống, về tâm tư nguyện vọng. Bác lắng nghe, ghi chép, phân tích, rồi đưa ra những chỉ đạo cụ thể.\n' +
      'Bác đặc biệt nhấn mạnh đến vai trò của thanh niên: "Thanh niên là lực lượng nòng cốt, là tương lai của dân tộc. Hãy học tập, hãy rèn luyện, hãy cống hiến cho sự nghiệp giải phóng dân tộc, xây dựng đất nước. Đừng lãng phí tuổi trẻ, đừng sống vô ích". Bác cũng nhắc nhở các thầy cô giáo: "Phải giáo dục học sinh, sinh viên về tinh thần yêu nước, về truyền thống cách mạng, về đạo đức cách mạng".\n' +
      'Tình cảm của Bác Hồ đối với học sinh, sinh viên thủ đô đã trở thành nguồn cảm hứng cho hàng triệu thanh niên Việt Nam. Họ hiểu rằng Bác không chỉ là vị lãnh tụ, mà còn là người thầy, là người cha, là người bạn của thanh niên. Chính tình cảm ấy đã giúp thanh niên Việt Nam luôn gắn bó với lý tưởng cách mạng, luôn cống hiến cho sự nghiệp của Đảng.',
    mainLesson:
      'Thanh niên là lực lượng nòng cốt, là tương lai của dân tộc. Phải được quan tâm, được giáo dục, được rèn luyện. Người lãnh đạo phải gần gũi, phải lắng nghe, phải chia sẻ với thế hệ trẻ.',
    applicationForCadre:
      'Quan tâm đến thanh niên, đến học sinh, sinh viên; tham gia các hoạt động giáo dục, rèn luyện; không bỏ mặc thế hệ trẻ; xây dựng mối quan hệ gắn bó với thanh niên.',
    applicationForYouth:
      'Tích cực học tập, rèn luyện, cống hiến; tham gia các hoạt động xã hội, tình nguyện; xây dựng tinh thần yêu nước, tinh thần cách mạng.',
    applicationForCitizen:
      'Quan tâm đến thế hệ trẻ, đến học sinh, sinh viên; ủng hộ, động viên các cháu học tập, rèn luyện; xây dựng môi trường giáo dục lành mạnh.',
    readingTime: '4 phút',
    tags: ['Học sinh', 'Sinh viên', 'Thanh niên', 'Hà Nội', 'Giáo dục'],
    imageUrl: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
  },
  {
    id: 'gen_story_71',
    title: 'Bác đi công tác nước ngoài — Chuyến đi đầu tiên 1954',
    subtitle: 'Đối ngoại trên chiến trường: Bác sang Liên Xô và Trung Quốc',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'CADRE'],
    yearPeriod: 'Tháng 6 – 10/1954',
    location: 'Liên Xô, Trung Quốc',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 8 & Lịch sử Biên niên Đảng Cộng sản Việt Nam',
    goldenQuote: 'Đi để học hỏi, đi để kết bạn, đi để phục vụ sự nghiệp hòa bình, độc lập của dân tộc.',
    content:
      'Tháng 6/1954, sau chiến thắng Điện Biên Phủ, Bác Hồ thực hiện chuyến đi công tác nước ngoài đầu tiên với tư cách Chủ tịch nước: sang Liên Xô dự lễ kỷ niệm Ngày Quốc tế Lao động và sang Trung Quốc dự lễ khai mạc Đại hội Nhân dân Trung Quốc. Đây là chuyến đi lịch sử, đánh dấu sự xuất hiện của Việt Nam trên trường quốc tế.\n' +
      'Trước chuyến đi, Bác chuẩn bị rất kỹ lưỡng: nghiên cứu lịch sử, văn hóa, chính trị của hai nước; đọc nhiều sách; trao đổi với các đồng chí có kinh nghiệm đối ngoại. Bác không mang theo nhiều đồ đạc, chỉ có vài quyển sách, vài bộ quần áo giản dị. Bác nói: "Đi để học hỏi, đi để kết bạn, đi để phục vụ sự nghiệp hòa bình, độc lập của dân tộc".\n' +
      'Tại Liên Xô, Bác được đón tiếp nồng hậu, được phong tặng học vị Tiến sĩ Danh dự. Bác phát biểu trước hàng nghìn người, ca ngợi tình hữu nghị Việt Nam — Liên Xô. Tại Trung Quốc, Bác gặp Mao Trạch Đông, Chu Ân Lai, các nhà lãnh đạo Trung Quốc, trao đổi về tình hình Việt Nam, về việc ký kết Hiệp định Geneva. Bác luôn giữ phong thái khiêm tốn, giản dị, không kiêu ngạo.\n' +
      'Chuyến đi năm 1954 đã giúp Việt Nam thiết lập quan hệ ngoại giao với các nước xã hội chủ nghĩa, tạo điều kiện thuận lợi cho công cuộc xây dựng đất nước, chống Mỹ cứu nước sau này. Bác đã chứng minh rằng một vị lãnh tụ giản dị, khiêm tốn có thể đưa Việt Nam ra trường quốc tế một cách tự tin, tôn trọng.',
    mainLesson:
      'Đối ngoại phải dựa trên tinh thần độc lập, tự chủ, tôn trọng lẫn nhau. Người lãnh đạo phải khiêm tốn, học hỏi, không kiêu ngạo, không phục tùng. Chuyến đi giản dị của Bác là bài học về nghệ thuật ngoại giao.',
    applicationForCadre:
      'Khi đi công tác nước ngoài, phải chuẩn bị kỹ lưỡng, học hỏi văn hóa, lịch sử của nước bạn; giữ phong thái giản dị, khiêm tốn; không kiêu ngạo, không phục tùng.',
    applicationForYouth:
      'Học ngoại ngữ, tìm hiểu văn hóa các nước; tham gia các hoạt động giao lưu quốc tế; xây dựng tinh thần yêu nước, tự hào dân tộc.',
    applicationForCitizen:
      'Tôn trọng người nước ngoài, học hỏi văn hóa của họ; không kỳ thị, không định kiến; xây dựng tinh thần đoàn kết quốc tế.',
    readingTime: '5 phút',
    tags: ['Đối ngoại', '1954', 'Liên Xô', 'Trung Quốc', 'Ngoại giao'],
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
  },
  {
    id: 'gen_story_72',
    title: 'Bác và bàn cờ — Cách thư giãn sau giờ làm',
    subtitle: 'Nghệ thuật giải trí, rèn luyện trí tuệ của người cách mạng',
    pillar: 'DISCIPLINE_PUNCTUAL',
    pillarTitle: 'Kỷ Luật, Đúng Giờ & Giữ Chữ Tín',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1941 – 1965',
    location: 'Chiến khu Việt Bắc, Nhà sàn Phủ Chủ tịch',
    witnessOrSource: 'Hồi ký đồng chí Vũ Kỳ (Thư ký Bác Hồ) & 120 Mẩu chuyện về Bác',
    goldenQuote: 'Cờ là trò chơi trí tuệ, giúp rèn luyện đầu óc, giúp thư giãn sau giờ làm việc.',
    content:
      'Sau những giờ làm việc căng thẳng, Bác Hồ thường tìm đến bàn cờ để thư giãn, rèn luyện trí tuệ. Bác không phải là kỳ thủ cờ chuyên nghiệp, nhưng rất thích chơi cờ, và luôn chơi nghiêm túc, tập trung.\n' +
      'Bác chơi cờ với các đồng chí, với các khách đến thăm, với các tướng lĩnh. Bác không bao giờ nhận thua dễ dàng, luôn suy nghĩ kỹ lưỡng trước mỗi nước đi. Bác nói: "Cờ là trò chơi trí tuệ, giúp rèn luyện đầu óc, giúp thư giãn sau giờ làm việc. Phải chơi cờ nghiêm túc, phải tôn trọng đối thủ".\n' +
      'Bác cũng dạy các đồng chí cách chơi cờ, cách suy nghĩ chiến lược. Bác nói: "Chơi cờ giống như làm cách mạng, phải có kế hoạch, phải có chiến lược, phải biết hy sinh, phải biết chờ đợi thời cơ". Bác dùng cờ để dạy các đồng chí về tư duy chiến lược, về nghệ thuật lãnh đạo.\n' +
      'Tấm gương của Bác Hồ trong việc chơi cờ đã trở thành một phần của nếp sống giản dị, văn minh của người cách mạng. Bác không chỉ làm việc, mà còn biết thư giãn, biết rèn luyện trí tuệ, biết cân bằng giữa công việc và nghỉ ngơi. Chính sự cân bằng ấy đã giúp Bác duy trì năng lượng làm việc không ngừng nghỉ suốt cuộc đời.',
    mainLesson:
      'Thư giãn, giải trí là cần thiết cho sức khỏe, cho trí tuệ. Phải biết cân bằng giữa công việc và nghỉ ngơi. Chơi cờ không chỉ là giải trí, mà còn là cách rèn luyện tư duy chiến lược, tư duy lãnh đạo.',
    applicationForCadre:
      'Biết thư giãn, giải trí sau giờ làm việc; tham gia các hoạt động thể thao, trí tuệ; không làm việc quá sức, không kiệt sức; cân bằng giữa công việc và nghỉ ngơi.',
    applicationForYouth:
      'Tham gia các hoạt động giải trí, thể thao, trí tuệ lành mạnh; không chơi game bạo lực, không nghiện trò chơi điện tử; rèn luyện sức khỏe, trí tuệ.',
    applicationForCitizen:
      'Tham gia các hoạt động giải trí, thể thao, văn hóa cộng đồng; xây dựng lối sống lành mạnh, cân bằng giữa công việc và nghỉ ngơi.',
    readingTime: '3 phút',
    tags: ['Cờ vua', 'Thư giãn', 'Trí tuệ', 'Cân bằng', 'Nghỉ ngơi'],
    imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
  },
  {
    id: 'gen_story_73',
    title: 'Bác giữ sức khỏe bằng thói quen lao động',
    subtitle: 'Dậy sớm, tập thể dục, viết đến khuya — nếp sống kỷ luật',
    pillar: 'DISCIPLINE_PUNCTUAL',
    pillarTitle: 'Kỷ Luật, Đúng Giờ & Giữ Chữ Tín',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1941 – 1965',
    location: 'Chiến khu Việt Bắc, Nhà sàn Phủ Chủ tịch',
    witnessOrSource: 'Hồi ký đồng chí Vũ Kỳ (Thư ký Bác Hồ) & Hồ Chí Minh Toàn tập',
    goldenQuote: 'Sức khỏe là vốn quý nhất, phải giữ gìn, phải rèn luyện bằng lao động, bằng kỷ luật.',
    content:
      'Bác Hồ luôn duy trì nếp sống kỷ luật, có giờ giấc rõ ràng: dậy sớm lúc 5 giờ sáng, tập thể dục, ăn sáng, làm việc đến trưa, nghỉ trưa, làm việc đến chiều, nghỉ tối, viết sách, đọc sách đến khuya. Đây là thói quen đã theo Bác suốt cuộc đời.\n' +
      'Bác không chỉ làm việc trí óc, mà còn làm việc thể lực: cày bừa, trồng rau, đánh cá, đi bộ, tập thể dục. Bác nói: "Sức khỏe là vốn quý nhất, phải giữ gìn, phải rèn luyện bằng lao động, bằng kỷ luật. Người làm cách mạng phải có sức khỏe tốt thì mới chiến đấu lâu dài".\n' +
      'Bác cũng duy trì chế độ ăn uống điều độ, không ăn quá no, không ăn quá ít, không uống rượu, không hút thuốc. Bác ăn cơm nắm muối vừng, rau luộc, cá suối, đôi khi thêm chút thịt. Bác nói: "Ăn uống điều độ, không tham ăn tham uống thì sức khỏe mới tốt, mới chiến đấu lâu dài".\n' +
      'Những thói quen kỷ luật, lành mạnh của Bác Hồ đã giúp Bác duy trì sức khỏe tốt suốt cuộc đời, làm việc không ngừng nghỉ, cống hiến trọn đời cho sự nghiệp cách mạng. Chính sự kỷ luật ấy đã trở thành bài học sâu sắc cho các thế hệ sau về nghệ thuật sống, về sức khỏe, về kỷ luật.',
    mainLesson:
      'Kỷ luật trong sinh hoạt, trong ăn uống, trong lao động là nền tảng để duy trì sức khỏe, để làm việc hiệu quả. Người làm cách mạng phải có sức khỏe tốt, phải rèn luyện bằng lao động, bằng kỷ luật.',
    applicationForCadre:
      'Duy trì nếp sống kỷ luật, có giờ giấc rõ ràng; ăn uống điều độ, không tham ăn tham uống; rèn luyện sức khỏe bằng lao động, bằng thể dục; không làm việc quá sức.',
    applicationForYouth:
      'Rèn luyện sức khỏe bằng lao động, bằng thể dục, bằng thể thao; ăn uống điều độ, không tham ăn tham uống; duy trì nếp sống kỷ luật, lành mạnh.',
    applicationForCitizen:
      'Rèn luyện sức khỏe bằng lao động, bằng thể dục; ăn uống điều độ, không tham ăn tham uống; duy trì nếp sống lành mạnh, kỷ luật.',
    readingTime: '4 phút',
    tags: ['Sức khỏe', 'Kỷ luật', 'Lao động', 'Thói quen', 'Ăn uống điều độ'],
    imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
  },
  {
    id: 'gen_story_74',
    title: 'Chiến dịch Điện Biên Phủ — Tin vui về Bác',
    subtitle: 'Đọc điện, rơi nước mắt — niềm vui của vị lãnh tụ tối cao',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: 'Ngày 7/5/1954',
    location: 'Chiến khu Việt Bắc',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 8 & Lịch sử Biên niên Đảng Cộng sản Việt Nam',
    goldenQuote: 'Thắng lợi vẻ vang của quân và dân ta đã đánh tan mưu đồ xâm lược của thực dân Pháp, giải phóng hoàn toàn miền Bắc.',
    content:
      'Ngày 7/5/1954, Bác Hồ nhận được điện báo chiến thắng từ mặt trận Điện Biên Phủ. Bác đọc đi đọc lại điện báo, mắt ngấn nước, nước mắt lăn dài trên gò má. Bác nói: "Quân và dân ta đã chiến đấu anh dũng, đã đánh tan mưu đồ xâm lược của thực dân Pháp, đã giải phóng hoàn toàn miền Bắc".\n' +
      'Bác không chỉ vui mừng, mà còn suy nghĩ về trách nhiệm: phải xây dựng hậu phương vững chắc, phải chi viện cho miền Nam, phải chuẩn bị cho công cuộc kháng chiến chống Mỹ sau này. Bác viết thư, gửi lời đến các tướng lĩnh, đến bộ đội, đến đồng bào: "Thắng lợi Điện Biên Phủ là thắng lợi của toàn dân, của toàn Đảng. Hãy giữ vững tinh thần, hãy kiên trì kháng chiến đến cùng".\n' +
      'Bác cũng đến thăm, động viên các chiến sĩ vừa từ Điện Biên Phủ trở về. Bác nói: "Các chú đã chiến đấu anh dũng, đã hy sinh xương máu cho độc lập tự do của Tổ quốc. Bác xin cảm ơn các chú, xin khen ngợi các chú". Bác không phân biệt cấp bậc, chức vụ, ai cũng được Bác quan tâm như con ruột.\n' +
      'Chiến thắng Điện Biên Phủ không chỉ là thắng lợi quân sự, mà còn là thắng lợi của ý chí, của tinh thần, của sự đoàn kết của toàn dân. Tấm gương của Bác Hồ trong ngày vui tin đã trở thành biểu tượng của sự gần gũi, của sự sẻ chia, của sự quan tâm của lãnh đạo đối với nhân dân.',
    mainLesson:
      'Thắng lợi của cách mạng là thắng lợi của toàn dân. Người lãnh đạo phải luôn gần gũi, luôn lắng nghe, luôn chia sẻ niềm vui, nỗi buồn với nhân dân. Sự quan tâm của Bác là niềm tự hào của toàn dân.',
    applicationForCadre:
      'Chia sẻ niềm vui, nỗi buồn với đội ngũ, với nhân dân; không độc chiếm công lao; động viên, khuyến khích tập thể; xây dựng tinh thần đoàn kết.',
    applicationForYouth:
      'Tham gia các hoạt động mừng công, tuyên dương thắng lợi cách mạng; xây dựng lòng tự hào dân tộc, tinh thần yêu nước.',
    applicationForCitizen:
      'Chia sẻ niềm vui, nỗi buồn với cộng đồng; tham gia các hoạt động mừng công, tuyên dương; xây dựng tinh thần đoàn kết, gắn bó.',
    readingTime: '4 phút',
    tags: ['Điện Biên Phủ', 'Chiến thắng', '1954', 'Đoàn kết', 'Xây dựng đất nước'],
    imageUrl: '/assets/hcm-space/card-cuoc-doi.jpg',
  },
  {
    id: 'gen_story_75',
    title: 'Bác với các đoàn đại biểu quốc tế',
    subtitle: 'Nghệ thuật tiếp đón, giao lưu trên trường quốc tế',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'CADRE'],
    yearPeriod: '1946 – 1965',
    location: 'Hà Nội, các tỉnh miền Bắc',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 4–9 & Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch',
    goldenQuote: 'Người Việt Nam muốn là bạn với tất cả các dân tộc trên thế giới, tôn trọng độc lập, chủ quyền của mọi quốc gia.',
    content:
      'Bác Hồ luôn quan tâm đến việc tiếp đón, giao lưu với các đoàn đại biểu quốc tế đến thăm Việt Nam. Bác không chỉ tiếp đón theo nghi thức ngoại giao, mà còn tổ chức các hoạt động giao lưu thực tế: tham quan các di tích, gặp gỡ nhân dân, ăn uống cùng nhau, trò chuyện thân mật.\n' +
      'Bác tiếp đón nhiều đoàn đại biểu quan trọng: đoàn Pháp quốc tế, đoàn Liên Xô, đoàn Trung Quốc, đoàn các nước châu Á, châu Phi, châu Mỹ Latinh. Bác nói: "Người Việt Nam muốn là bạn với tất cả các dân tộc trên thế giới, tôn trọng độc lập, chủ quyền của mọi quốc gia". Bác luôn giữ phong thái khiêm tốn, giản dị, không kiêu ngạo, không phục tùng.\n' +
      'Bác cũng tổ chức các hoạt động giao lưu văn hóa, thể thao, nghệ thuật cho các đoàn đại biểu. Bác mời các đoàn tham quan các di tích lịch sử, các vùng căn cứ cách mạng, các khu công nghiệp, các trường học. Bác muốn các đoàn thấy được thực tế Việt Nam, thấy được nỗ lực của nhân dân Việt Nam trong xây dựng đất nước, trong kháng chiến chống Mỹ.\n' +
      'Tấm gương của Bác Hồ trong việc tiếp đón, giao lưu với các đoàn đại biểu quốc tế đã trở thành biểu tượng của ngoại giao nhân dân, của tinh thần hòa bình, của sự tôn trọng lẫn nhau giữa các dân tộc. Chính sự giao lưu ấy đã giúp Việt Nam xây dựng được mối quan hệ tốt đẹp với nhiều nước trên thế giới.',
    mainLesson:
      'Ngoại giao nhân dân là nền tảng của ngoại giao chính thức. Phải tôn trọng, phải học hỏi, phải chia sẻ với các dân tộc khác. Người lãnh đạo phải giữ phong thái khiêm tốn, giản dị, không kiêu ngạo.',
    applicationForCadre:
      'Tham gia các hoạt động ngoại giao, giao lưu quốc tế; học hỏi văn hóa, lịch sử của các nước bạn; giữ phong thái khiêm tốn, giản dị; không kiêu ngạo, không phục tùng.',
    applicationForYouth:
      'Tham gia các hoạt động giao lưu quốc tế, giao lưu văn hóa; học ngoại ngữ, tìm hiểu văn hóa các nước; xây dựng tinh thần yêu nước, tự hào dân tộc.',
    applicationForCitizen:
      'Tôn trọng người nước ngoài, học hỏi văn hóa của họ; không kỳ thị, không định kiến; xây dựng tinh thần đoàn kết quốc tế.',
    readingTime: '4 phút',
    tags: ['Đối ngoại', 'Đoàn đại biểu', 'Giao lưu', 'Ngoại giao nhân dân', 'Hòa bình'],
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
  },
  {
    id: 'gen_story_76',
    title: 'Bác dặn cán bộ "lấy dân làm gốc"',
    subtitle: 'Nguyên tắc vàng trong công tác cán bộ cách mạng',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE'],
    yearPeriod: '1945 – 1965',
    location: 'Chiến khu Việt Bắc, Hà Nội',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 4–8 & Quy định 144-QĐ/TW',
    goldenQuote: 'Lấy dân làm gốc là nguyên tắc vàng trong công tác cán bộ. Cán bộ phải gần dân, hiểu dân, phục vụ dân.',
    content:
      'Bác Hồ luôn nhấn mạnh đến nguyên tắc "lấy dân làm gốc" trong công tác cán bộ. Bác nói: "Lấy dân làm gốc là nguyên tắc vàng trong công tác cán bộ. Cán bộ phải gần dân, hiểu dân, phục vụ dân. Cán bộ không gần dân, không hiểu dân thì không thể phục vụ dân được".\n' +
      'Bác thường xuyên nhắc nhở các cán bộ, đảng viên: "Các chú phải đi xuống cơ sở, phải lắng nghe nhân dân, phải hiểu nỗi khổ của dân. Không được đứng trên cao nhìn xuống, không được quan liêu, không được xa rời thực tế". Bác cũng yêu cầu các cán bộ phải tự phê bình, phải sửa chữa khuyết điểm, phải dám nhận lỗi.\n' +
      'Bác cũng dạy các cán bộ về nghệ thuật lãnh đạo: "Phải biết lắng nghe, phải biết phân tích, phải biết tổng hợp, phải biết quyết định. Phải có tầm nhìn xa, phải có kế hoạch, phải có chiến lược". Bác cũng nhắc nhở các cán bộ về đạo đức cách mạng: "Phải liêm chính, phải cần kiệm, phải chí công vô tư, phải sống giản dị".\n' +
      'Nguyên tắc "lấy dân làm gốc" của Bác Hồ đã trở thành nguyên tắc vàng trong công tác cán bộ của Đảng. Nó nhắc nhở rằng cán bộ phải là người phục vụ nhân dân, không phải là người cai trị nhân dân. Chỉ khi cán bộ lấy dân làm gốc thì cách mạng mới thực sự của dân, mới xây dựng được đất nước giàu mạnh, văn minh.',
    mainLesson:
      'Lấy dân làm gốc là nguyên tắc vàng trong công tác cán bộ. Cán bộ phải gần dân, hiểu dân, phục vụ dân; không quan liêu, không xa rời thực tế; phải liêm chính, cần kiệm, chí công vô tư.',
    applicationForCadre:
      'Thực hiện nghiêm Quy định 144: Lấy dân làm gốc, gần dân, hiểu dân, phục vụ dân; không quan liêu, không xa rời thực tế; tự phê bình, sửa chữa khuyết điểm.',
    applicationForYouth:
      'Học tập tinh thần "lấy dân làm gốc"; quan tâm đến cộng đồng, đến nhân dân; xây dựng tinh thần phục vụ, tinh thần cống hiến.',
    applicationForCitizen:
      'Giám sát hoạt động của cán bộ, của chính quyền; góp ý, phản ánh khi cán bộ không lấy dân làm gốc; xây dựng tinh thần dân chủ, giám sát.',
    readingTime: '4 phút',
    tags: ['Lấy dân làm gốc', 'Cán bộ', 'Quy định 144', 'Phục vụ nhân dân', 'Liêm chính'],
    imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
  },
];
