/**
 * DỮ LIỆU CHUYÊN MỤC: CÁC MẨU CHUYỆN HỌC TẬP VÀ LÀM THEO TẤM GƯƠNG BÁC HỒ
 * BATCH 1: Thời niên thiếu & hành trình tìm đường cứu nước (1890 – 1920).
 * Giai đoạn từ làng Kim Liên đến Bến Nhà Rồng, Paris, Liên Xô, Quảng Châu.
 * Nguồn tư liệu chính thống:
 * - Trích từ tài liệu 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia
 * - Hồ Chí Minh Toàn tập, Tập 1
 * - Tiểu sử Hồ Chí Minh, NXB Chính trị Quốc gia
 * - Hồi ký về thời niên thiếu và hành trình tìm đường cứu nước
 */

import type { GeneralStoryItem } from './hcmGeneralStoriesData';

export const HCM_STORIES_BATCH_1: GeneralStoryItem[] = [
  {
    id: 'gen_story_31',
    title: 'Người thanh niên hai mươi mốt: Cạo đuôi tóc, gỡ râu mi để ra đi',
    subtitle: 'Cái giá phải trả cho một quyết tâm: Bỏ đi tất cả để tìm con đường cứu nước',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['YOUTH', 'ALL'],
    yearPeriod: 'Năm 1911, trước ngày ra đi từ Sài Gòn',
    location: 'Sài Gòn',
    witnessOrSource: 'Hồi ký về thời niên thiếu và hành trình tìm đường cứu nước',
    goldenQuote: 'Một người thanh niên hai mươi mốt tuổi, tóc hai mươi mốt cọng, bộ râu hai mươi mốt sợi, tên gọi hai mươi mốt tiếng Anh!',
    content:
      'Là một thanh niên người Việt đi theo tàu ra nước ngoài vào thời đó, chúng ta đều phải có râu, phải có tóc dài và khi lên tàu phải giữ các phong tục truyền thống. Vì vậy, chàng thanh niên Nguyễn Tất Thành chuẩn bị ra đi phải cạo đuôi tóc, gỡ bỏ bộ râu mi, bán cả bọ rẽ — món đồ gia truyền của làng — để lấy tiền lo những ngày tháng đầu tiên sống và học ở xứ người.\n' +
      'Trong người Việt ai cũng biết Việt Nam là thuộc địa của Pháp. Bằng lối nói mỉa mai nhưng sâu sắc, chàng trai kể lại cách thực dân Pháp định biến thanh niên Việt Nam thành "tuyển tập viên" — những người tập đánh thuế cho quận. Lối sống của nó ra sao thì thanh niên nó phải theo lối sống ấy; nó phải học giọng hát, cái điệu múa và cách xàm xoàng của nước Pháp...\n' +
      'Cái hành động cạo tóc, gỡ râu buồn cười ấy thực chất là minh chứng của một sự cống hiến lớn lao cho tổ quốc: anh phải rũ bỏ toàn bộ phong cách, tập tính bản địa để lặn xuống làm phụ bếp trên tàu, hòa nhập vào thế giới nước ngoài. Chính niềm vui được ra nước ngoài tân thới khiến anh quên hết mọi mệt mỏi vất vả.\n' +
      'Sau này, khi trở thành chủ tịch nước và người lãnh đạo cách mạng Việt Nam, Bác vẫn cười khi kể lại chuyện "tóc hai mươi mốt cọng, râu hai mươi mốt sợi" ấy, không chút giấu giếm, bởi đó là bước ngoặt của cuộc đời đã làm thay đổi vận mệnh cả một dân tộc.',
    mainLesson:
      'Lý tưởng lớn lao đòi hỏi sự dũng cảm sẵn sàng vượt qua bản thân: từ bỏ phong cách, tập quán, thói quen cũ để bước vào con đường mới, thậm chí hạ mình làm những việc nhỏ nhất, vất vả nhất.',
    applicationForCadre:
      'Sẵn sàng tự rũ bỏ những thói quen, định kiến không còn phù hợp thực tiễn; dám hạ mình, dám lùi bước đúng lúc để bước lên những tầm cao mới phục vụ nhân dân.',
    applicationForYouth:
      'Không ngại tạm thời hạ mình, chịu khó làm những công việc nhỏ nhất để đạt mục tiêu học tập, rèn luyện và khẳng định bản thân.',
    applicationForCitizen:
      'Dũng cảm dấn thân, dám vượt qua khó khăn, không cam chịu số phận hay lối sống an phận cũ khi còn có thể thay đổi.',
    readingTime: '4 phút',
    tags: ['Thanh niên Nguyễn Tất Thành', '1911', 'Dũng cảm', 'Khát vọng', 'Ra đi tìm đường'],
    imageUrl: '/assets/hcm-space/tieusu1-1911.png',
  },
  {
    id: 'gen_story_32',
    title: 'Ba cái tên một con người: Nguyễn Tất Thành, Văn Ba, Nguyễn Ái Quốc',
    subtitle: 'Tên gọi thay đổi theo hoàn cảnh, lý tưởng không hề đổi',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'YOUTH'],
    yearPeriod: '1911 – 1922',
    location: 'Sài Gòn — nhiều nơi trên thế giới',
    witnessOrSource: 'Trích từ tài liệu 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia',
    goldenQuote: 'Nguyễn Ái Quốc nghĩa là Người yêu nước Ái Quốc — yêu nước mình thì đòi được tự do cho mình!',
    content:
      'Người thanh niên Nguyễn Tất Thành sinh ra ở làng Hoàng Trù, tên cha là Nguyễn Sinh Huy, tên gọi thật là Nguyễn Sinh Cung, sau đổi thành Nguyễn Tất Thành theo lời khuyên của người cha yêu nước Nguyễn Sinh Sắc. Thế nhưng khi lên tàu ở Bến Nhà Rồng năm 1911, trên giấy tờ xuất cảnh anh ghi tên là Nguyễn Văn Ba — một cái tên tạm thời để lẩn tránh sự theo dõi của thực dân Pháp.\n' +
      'Trên hành trình qua nhiều nước, người thanh niên ấy lại mang các tên gọi khác nhau: trên tàu ông bếp, ông chủ bếp; ở Pháp ông viết báo Lập Trình dưới tên Nguyễn Ái Quốc... Tên gọi cứ thay đổi như màu áo của một người lữ hành phải đội nhiều chiếc mặt nạ để sống sót qua những cuộc truy lùng.\n' +
      'Điều không bao giờ thay đổi là cái tên lý tưởng đằng sau: Nguyễn Ái Quốc — Người Ái Quốc, người yêu nước. Mỗi lần phải dùng một cái tên mới, người cách mạng ấy đều mang theo trong lòng một niềm tin: yêu nước không phải là hô khẩu hiệu suông mà phải biết tìm con đường cách mạng thực sự, dám đi vào lòng nhân dân, dám viết ra những bài báo chỉ trích thực dân.\n' +
      'Bài học từ ba cái tên ấy cho thấy: đời người có thể đổi tên, đổi nơi ở, đổi nghề nghiệp, nhưng không được đổi lý tưởng; kẻ thù có thể đổi chiêu trò, nhưng lòng người cách mạng vẫn phải giữ trọn vẹn lửa yêu nước.',
    mainLesson:
      'Tên gọi là tạm thời, lý tưởng là vĩnh cửu. Người yêu nước chân chính không quan trọng cái tên mình mang, mà quan trọng là mỗi ngày làm gì cho đất nước, cho nhân dân.',
    applicationForCadre:
      'Giữ vững bản lĩnh khi đứng trước áp lực, đổi mới phương pháp, đổi mới tên gọi công tác nhưng không được đánh mất lý tưởng và mục tiêu phục vụ nhân dân.',
    applicationForYouth:
      'Đừng đánh giá con người qua cái tên hay hoàn cảnh gia đình; hãy xây dựng một "tên gọi" cho riêng mình bằng hành động và phẩm chất.',
    applicationForCitizen:
      'Nhìn nhận con người bằng hành động và lòng nhân ái chứ không theo cái tên gọi, xuất thân hay hào nhoáng bên ngoài.',
    readingTime: '4 phút',
    tags: ['Nguyễn Tất Thành', 'Văn Ba', 'Nguyễn Ái Quốc', 'Bút danh', 'Lý tưởng'],
    imageUrl: '/assets/hcm-space/tieusu2-1919.png',
  },
  {
    id: 'gen_story_33',
    title: 'Những tháng ngày làm phụ bếp trên con tàu giữa biển cả',
    subtitle: 'Công việc nặng nhọc nhất trên tàu — dấu ấn của người lao động bình dị',
    pillar: 'THRIFT_INTEGRITY',
    pillarTitle: 'Cần, Kiệm, Liêm, Chính & Tiết Kiệm',
    targetAudiences: ['ALL', 'YOUTH'],
    yearPeriod: '1911 – 1914',
    location: 'Trên các chuyến tàu biển qua Đại Tây Dương và Ấn Độ Dương',
    witnessOrSource: 'Trích từ tài liệu 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia',
    goldenQuote: 'Việc gì cũng làm được, chỉ cần quyết tâm làm cho trọn vẹn, không nản chí khi gặp khó khăn.',
    content:
      'Chuyến tàu đầu tiên chở người thanh niên Nguyễn Tất Thành rời bến Sài Gòn năm 1911 là chiếc Amiral Latouche-Tréville. Vì không có tiền đủ để trả vé, anh phải xin làm phụ bếp — công việc nặng nhọc và bị khinh thường nhất trên tàu: rửa bát, rửa nồi, quét dọn bếp, rửa đĩa đũa suốt ngày trong tiếng nước sôi và mùi dầu mỡ.\n' +
      'Những ngày đầu đứng trước bếp lò, anh bị cả đội bếp trêu chọc, chế giễu vì là người da vàng, nói tiếng lạ. Nhưng anh không buồn nản, không cãi lại, chỉ lặng lẽ làm việc hết mình, lau chùi từng chiếc bát cho đến bóng loáng. Những thủy thủ và nhân viên tàu dần dần quý trọng, nể phục anh vì sự chịu khó và vẻ bình dị của một người lao động chân chính.\n' +
      'Từ phụ bếp, anh còn học thêm nghề rửa ảnh, nghề vẽ, được làm thủy thủ giúp việc trên các chuyến tàu khác. Tiền công ít ỏi được anh dành dụm cẩn thận, tiết kiệm từng xu để trả tiền học và mua sách vở ở Pháp.\n' +
      'Qua những tháng ngày ấy, người thanh niên đã học được bài học sâu sắc nhất của đời: trên đời này không có việc gì là hèn kém hay nhục nhã nếu làm bằng đôi tay chân và tâm hồn trong sạch; chỉ có người không biết lao động và người không có chí tiến thủ mới đáng khinh.',
    mainLesson:
      'Lao động chân tay là nền tảng của mọi giá trị. Người muốn đi xa phải biết hạ mình làm những việc nhỏ nhất, cần mẫn, tiết kiệm và không bao giờ tự cao về lai lịch.',
    applicationForCadre:
      'Phải trải qua thực tế, hiểu rõ đời sống lao động của nhân dân; không khinh thường công việc chân tay, không kiêu ngạo vì bằng cấp hay chức vụ.',
    applicationForYouth:
      'Khi đi học xa nhà hay làm thêm, hãy chọn công việc phù hợp sức mình và làm hết sức mình, không để mặc kệ cho người khác hay tự ti vì hoàn cảnh.',
    applicationForCitizen:
      'Tôn trọng mọi nghề nghiệp chân chính, không kỳ thị người lao động chân tay; mỗi người đều có giá trị riêng trong xã hội.',
    readingTime: '4 phút',
    tags: ['Phụ bếp', 'Tàu Latouche-Tréville', 'La động', 'Tiết kiệm', '1911'],
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
  },
  {
    id: 'gen_story_34',
    title: 'Ba đại dương, bốn châu lục: Khoảng thời gian đầu của một cuộc hành trình',
    subtitle: 'Từ bến Sài Gòn đến nước Pháp — hành trình mở đầu cho ba mươi năm tìm đường',
    pillar: 'DISCIPLINE_PUNCTUAL',
    pillarTitle: 'Kỷ Luật, Đúng Giờ & Giữ Chữ Tín',
    targetAudiences: ['YOUTH', 'ALL'],
    yearPeriod: '1911 – 1914',
    location: 'Hải trình qua Đại Tây Dương, Ấn Độ Dương, vào cảng Marseille',
    witnessOrSource: 'Hồi ký về thời niên thiếu và hành trình tìm đường cứu nước',
    goldenQuote: 'Người ta sống trong thời đại này thì phải sống cho xứng đáng với thời đại ấy.',
    content:
      'Ngày 5 tháng 6 năm 1911, từ Bến Nhà Rồng, chàng thanh niên 21 tuổi Nguyễn Tất Thành với tên gọi Văn Ba lên tàu rời Sài Gòn. Hành trình đầu tiên sẽ kéo dài suốt hơn ba năm, qua ba đại dương và bốn châu lục: từ Sài Gòn qua Ấn Độ Dương, vào Biển Đỏ, qua kênh Suez lên Địa Trung Hải, cuối cùng cập bến Marseille nước Pháp tháng 6 năm 1914.\n' +
      'Trên suốt hành trình ấy, người thanh niên vừa làm việc vừa quan sát: từ châu Phi đến châu Á, từ các thuộc địa của Pháp đến các nước châu Âu, anh ghi chép, suy nghĩ về cảnh đời, về cách người ta tổ chức xã hội, về sự khác biệt giữa các dân tộc. Mỗi cảng dừng chân, mỗi con tàu cập bến đều là một bài học thực tế sống động về thế giới bên ngoài.\n' +
      'Đến khi bước chân lên đất Pháp, chàng thanh niên đã trưởng thành về tâm trí: không còn là cậu học trò ở làng quê nữa, mà là một người đã đi qua nhiều nước, đã nhìn thấy tận mắt cách người ta sống, làm việc và đấu tranh. Niềm tin vào con đường đi tìm hiểu phương Tây để cứu nước càng được củng cố.\n' +
      'Ba năm hành trình ấy là nền tảng cho toàn bộ cuộc đời sau này: biết mình biết người, biết thế giới biết mình, biết cách đấu tranh. Người trẻ Việt Nam hôm nay cũng nên ghi nhớ: để hiểu một đất nước, phải đi qua những con đường, gặp những con người, trải qua những thử thách thực tế.',
    mainLesson:
      'Hành trình dài và gian khổ là trường học lớn nhất của đời người. Đi nhiều, thấy nhiều, trải nghiệm nhiều mới mở mang tầm nhìn và tích lũy đủ sức mạnh để phục vụ lý tưởng.',
    applicationForCadre:
      'Thường xuyên đi cơ sở, đi thực tế để tích lũy kinh nghiệm, mở rộng tầm nhìn; không đóng khung trong văn phòng hay tư tưởng cũ.',
    applicationForYouth:
      'Dám đi xa để học hỏi, trải nghiệm cuộc sống thực tế; không ngại khó khăn, không sợ va chạm với thế giới bên ngoài.',
    applicationForCitizen:
      'Mở rộng tầm nhìn ra thế giới, học hỏi kinh nghiệm của các dân tộc, chủ động hội nhập và phát triển.',
    readingTime: '5 phút',
    tags: ['1911', 'Hành trình', 'Ba đại dương', 'Marseille', 'Tầm nhìn'],
    imageUrl: '/assets/hcm-space/tieusu3-1920.png',
  },
  {
    id: 'gen_story_35',
    title: 'Người thanh niên ở Paris: Học chữ Quốc ngữ và tự lập cuộc sống',
    subtitle: 'Tự học, tự kiếm, tự rèn — tinh thần tự lập của người con dân Việt Nam yêu nước',
    pillar: 'THRIFT_INTEGRITY',
    pillarTitle: 'Cần, Kiệm, Liêm, Chính & Tiết Kiệm',
    targetAudiences: ['ALL', 'YOUTH'],
    yearPeriod: '1914 – 1920',
    location: 'Paris và các vùng lân cận nước Pháp',
    witnessOrSource: 'Trích từ tài liệu 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia',
    goldenQuote: 'Học đi, học nữa, học mãi — câu nói thể hiện tinh thần tự học không ngừng của người thanh niên.',
    content:
      'Đến nước Pháp, người thanh niên Nguyễn Tất Thành không có điều kiện học trường cao đẳng, lại không có tiền túi đủ để sống lâu dài. Anh quyết định tự học: ban ngày đi làm, tối về phòng trọ đọc sách, học chữ Quốc ngữ, học tiếng Pháp, học các môn khoa học xã hội và tự nhiên từ những cuốn sách tìm được.\n' +
      'Anh từng xin việc ở các khách sạn, nhà hàng, làm phụ bếp, rửa bát, làm vườn, thợ in ảnh... Mỗi công việc đều không dễ dàng, nhiều khi bị chủ nhân bóc lột, đối xử không tử tế. Nhưng anh kiên trì, làm việc cần mẫn, tiết kiệm từng xu tiền công để trả tiền nhà trọ và mua sách.\n' +
      'Anh còn học nghề vẽ tranh, nghề chụp ảnh, làm phụ bàn ở các quán cà phê, nhà hàng Pháp để có thêm thu nhập và tiếp xúc với nhiều tầng lớp người khác nhau. Chính trong những buổi làm việc vặt ấy, anh đã lắng nghe, quan sát, ghi chép lại những điều thú vị về đời sống Pháp và các nước thuộc địa khác.\n' +
      'Cuộc sống tự lập, tự học ấy không chỉ giúp anh có đủ tiền sinh hoạt mà còn rèn luyện cho anh một tinh thần sắt đá: tự tin, tự chủ, không ỷ lại, không tự ti trước bất kỳ hoàn cảnh nào. Đó là nền tảng cho việc anh sau này trở thành người lãnh đạo cách mạng vĩ đại.',
    mainLesson:
      'Tự lập, tự học, tự kiếm sống là những phẩm chất cần thiết của người trẻ. Không có điều kiện hoàn hảo không có nghĩa là không thể thành công; chính hoàn cảnh khó khăn sẽ tôi luyện nên con người mạnh mẽ.',
    applicationForCadre:
      'Không ỷ lại vào điều kiện, cơ sở hay sự giúp đỡ; tự học hỏi, tự rèn luyện để nâng cao trình độ và năng lực phục vụ công việc.',
    applicationForYouth:
      'Học tập không ngừng, tự học thêm ngoài chương trình, làm thêm để trang trải cuộc sống, rèn luyện tinh thần tự lập.',
    applicationForCitizen:
      'Chăm chỉ lao động, sống tiết kiệm, không ỷ lại; luôn học hỏi và cải thiện bản thân.',
    readingTime: '4 phút',
    tags: ['Paris', 'Tự học', 'Tự lập', '1914', 'Chữ Quốc ngữ'],
    imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
  },
  {
    id: 'gen_story_36',
    title: 'Lời hứa với thuyền trưởng: "Tôi xin làm phụ bếp"',
    subtitle: 'Quyết tâm của một thanh niên trẻ: Chấp nhận công việc vất vả để có tiền đi học',
    pillar: 'THRIFT_INTEGRITY',
    pillarTitle: 'Cần, Kiệm, Liêm, Chính & Tiết Kiệm',
    targetAudiences: ['YOUTH', 'ALL'],
    yearPeriod: 'Năm 1911',
    location: 'Bến Nhà Rồng, Sài Gòn',
    witnessOrSource: 'Trích từ tài liệu 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia',
    goldenQuote: 'Tôi không có tiền mua vé, nhưng tôi sẽ làm việc trên tàu để có tiền đi học.',
    content:
      'Khi người thanh niên Nguyễn Tất Thành đến Bến Nhà Rồng chuẩn bị lên tàu, anh không có đủ tiền mua vé đi Pháp. Anh đã xin gặp thuyền trưởng tàu Đô đốc Latouche-Tréville và thành thật nói:\n' +
      '- Thưa thuyền trưởng, tôi không có tiền mua vé, nhưng tôi xin làm phụ bếp trên tàu để có tiền đi học. Tôi sẽ làm mọi việc, không ngại vất vả.\n' +
      'Thuyền trưởng đồng ý cho anh làm phụ bếp. Trên tàu, anh phải làm những công việc nặng nhọc nhất: rửa bát, rửa nồi, quét dọn bếp, mang vác hàng hóa, làm việc cả ngày lẫn đêm trong điều kiện khắc nghiệt của biển cả. Nhưng anh không hề than phiền, luôn làm việc cần mẫn, đúng giờ giấc, không nghỉ ngơi.\n' +
      'Tiền công ít ỏi anh tiết kiệm từng xu để dành dụm cho việc học và sinh hoạt ở nước ngoài. Anh hiểu rằng để đạt được mục tiêu lớn, mình phải chấp nhận những công việc nhỏ nhất và gian khổ nhất.\n' +
      'Câu chuyện này cho thấy: người trẻ muốn thành công phải biết hy sinh, biết chịu khó, biết làm những việc mà người khác không muốn làm. Không có con đường nào dễ dàng; chỉ có sự kiên trì và ý chí mới đưa con người đến đích.',
    mainLesson:
      'Để đạt được mục tiêu, phải sẵn sàng làm những việc nhỏ nhất và vất vả nhất. Sự hy sinh và kiên trì là con đường duy nhất dẫn đến thành công.',
    applicationForCadre:
      'Sẵn sàng đảm nhận những công việc khó khăn, không đùn đẩy, không kén chọn; làm việc tận tâm, tận lực vì mục tiêu chung.',
    applicationForYouth:
      'Khi chưa có điều kiện hoàn hảo, hãy chấp nhận làm những công việc nhỏ, vất vả để tích lũy kinh nghiệm và tiền bạc cho tương lai.',
    applicationForCitizen:
      'Không ngại làm việc chân tay, không tự ti về hoàn cảnh; luôn nỗ lực vươn lên bằng chính sức mình.',
    readingTime: '3 phút',
    tags: ['Phụ bếp', '1911', 'Hy sinh', 'Kiên trì', 'Tự lập'],
    imageUrl: '/assets/hcm-space/tieusu1-1911.png',
  },
  {
    id: 'gen_story_37',
    title: 'Gặp con đường mới: Tham gia Đảng Cộng sản Pháp',
    subtitle: 'Năm 1920 — bước ngoặt lịch sử khi lý tưởng cách mạng tìm thấy tổ chức',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['CADRE', 'ALL'],
    yearPeriod: 'Năm 1920',
    location: 'Paris, nước Pháp',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 1',
    goldenQuote: 'Tôi đã theo chủ nghĩa Mác-Lênin, trở thành đảng viên Đảng Cộng sản Pháp.',
    content:
      'Năm 1920, tại Đại hội Đảng Xã hội Pháp ở Tours, người thanh niên Nguyễn Ái Quốc đã chứng kiến một sự kiện lịch sử: đa số đảng viên Đảng Xã hội Pháp bỏ phiếu gia nhập Quốc tế Cộng sản (Quốc tế III). Đây là thời điểm mà người thanh niên từ Việt Nam nhận ra: chủ nghĩa Mác-Lênin không chỉ là lý thuyết mà là con đường thực sự có thể giải phóng dân tộc bị áp bức.\n' +
      'Ngay sau đó, Nguyễn Ái Quốc đã xin gia nhập Đảng Cộng sản Pháp và trở thành đảng viên đầu tiên người Việt Nam gia nhập một đảng cộng sản quốc tế. Đây là bước ngoặt quan trọng: từ một người yêu nước tìm kiếm con đường cứu nước, anh đã tìm thấy con đường cách mạng rõ ràng và tổ chức chính trị để thực hiện lý tưởng.\n' +
      'Việc gia nhập Đảng Cộng sản Pháp không chỉ là hành động cá nhân mà còn là sự kết nối với phong trào cách mạng quốc tế. Từ đây, Nguyễn Ái Quốc sẽ hoạt động trong một tổ chức chính trị có kỷ luật, có mục tiêu rõ ràng: lật đổ chế độ thực dân, giải phóng các dân tộc bị áp bức.\n' +
      'Bước ngoặt năm 1920 này đã đặt nền móng cho toàn bộ cuộc đời sau này: từ một thanh niên yêu nước lang thang, trở thành người lãnh đạo cách mạng vĩ đại của Việt Nam và quốc tế.',
    mainLesson:
      'Lý tưởng lớn lao cần được tổ chức và kỷ luật. Tìm được con đường cách mạng đúng đắn và gia nhập tổ chức chính trị là bước ngoặt quyết định trong cuộc đời người cách mạng.',
    applicationForCadre:
      'Kiên định lập trường, tìm hiểu và học tập các quan điểm cách mạng đúng đắn; tham gia tổ chức chính trị, phát huy vai trò đảng viên gương mẫu.',
    applicationForYouth:
      'Tìm hiểu các trào lưu tư tưởng tiến bộ, tham gia các tổ chức chính trị, đoàn thể để rèn luyện và phát triển.',
    applicationForCitizen:
      'Quan tâm đến các vấn đề chính trị, xã hội; tham gia các hoạt động chính trị hợp pháp, đóng góp cho sự phát triển của đất nước.',
    readingTime: '4 phút',
    tags: ['1920', 'Đảng Cộng sản Pháp', 'Tours', 'Bước ngoặt', 'Cách mạng'],
    imageUrl: '/assets/hcm-space/tieusu4-1928.png',
  },
  {
    id: 'gen_story_38',
    title: 'Gặp Luận cương của Lênin: Từ băn khoăn đến khẳng định',
    subtitle: 'Cuốn sách nhỏ làm thay đổi thế giới quan của một người thanh niên',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'YOUTH'],
    yearPeriod: 'Năm 1920, tại Paris',
    location: 'Paris, nước Pháp',
    witnessOrSource: 'Trích từ tài liệu 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia',
    goldenQuote: 'Đọc đến Luận cương của Lênin, tôi vô cùng vui sướng, sung sướng đến phát khóc.',
    content:
      'Năm 1920, tại Paris, người thanh niên Nguyễn Ái Quốc đã đọc cuốn sách "Luận cương của Lênin" — tác phẩm giải thích rõ ràng về chủ nghĩa đế quốc và cách mạng vô sản. Cuốn sách mỏng nhưng chứa đựng sức mạnh to lớn, trả lời được những câu hỏi mà anh đã trăn trở suốt nhiều năm: làm thế nào để giải phóng các dân tộc bị áp bức, làm thế nào để lật đổ chế độ thực dân.\n' +
      'Đọc đến những trang cuối, anh vô cùng xúc động, sung sướng đến phát khóc. Những gì anh đọc được đã khẳng định niềm tin của anh: chủ nghĩa Mác-Lênin là con đường đúng đắn duy nhất để giải phóng Việt Nam và các dân tộc bị áp bức trên thế giới.\n' +
      'Sau khi đọc Luận cương, Nguyễn Ái Quốc đã viết bài "Đảng là gì?" và tham gia các hoạt động của Đảng Xã hội Pháp, tích cực tuyên truyền chủ nghĩa Mác-Lênin, chỉ trích chủ nghĩa thực dân và kêu gọi nhân dân Việt Nam đứng lên đấu tranh.\n' +
      'Cuốn sách nhỏ ấy đã thay đổi thế giới quan của một người thanh niên, biến anh từ một người yêu nước tìm kiếm con đường thành một người cách mạng có lý luận vững chắc, sẵn sàng cống hiến cả cuộc đời cho lý tưởng giải phóng dân tộc.',
    mainLesson:
      'Một cuốn sách, một tài liệu đúng đắn có thể thay đổi cả cuộc đời. Học tập lý luận cách mạng, tìm hiểu sâu sắc về chủ nghĩa Mác-Lênin là nền tảng của người cách mạng.',
    applicationForCadre:
      'Học tập và nghiên cứu sâu sắc các quan điểm, lý luận của Đảng; không học tủng, không hình thức mà phải hiểu bản chất và vận dụng vào thực tiễn.',
    applicationForYouth:
      'Tìm đọc sách, tài liệu về chủ nghĩa Mác-Lênin, về lịch sử cách mạng; tham gia các hoạt động tuyên truyền, giáo dục lý tưởng.',
    applicationForCitizen:
      'Quan tâm đến các vấn đề chính trị, xã hội; tìm hiểu về các trào lưu tư tưởng tiến bộ và chủ nghĩa yêu nước chân chính.',
    readingTime: '4 phút',
    tags: ['Luận cương Lênin', '1920', 'Paris', 'Chủ nghĩa Mác-Lênin', 'Lý luận'],
    imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
  },
  {
    id: 'gen_story_39',
    title: 'Đến Moskva: Năm tháng học tập ở nước Nga Xô viết',
    subtitle: '1923 – 1927 — nơi lý tưởng cách mạng được nuôi dưỡng và hoàn thiện',
    pillar: 'DISCIPLINE_PUNCTUAL',
    pillarTitle: 'Kỷ Luật, Đúng Giờ & Giữ Chữ Tín',
    targetAudiences: ['CADRE', 'YOUTH'],
    yearPeriod: '1923 – 1927',
    location: 'Moskva và các vùng lân cận, Liên Xô',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 1',
    goldenQuote: 'Tôi đã học được rất nhiều ở Liên Xô, học được cách tổ chức, cách làm việc, cách đấu tranh.',
    content:
      'Năm 1923, sau khi tham gia Đại hội Quốc tế Nông dân, người thanh niên Nguyễn Ái Quốc được cử đến Moskva, Liên Xô để học tập và nghiên cứu. Đây là lần đầu tiên anh đến đất nước của cách mạng tháng Mười, nơi lý tưởng của mình đang được hiện thực hóa.\n' +
      'Tại Moskva, anh học tại trường Quốc tế Lenin, nghiên cứu về chủ nghĩa Mác-Lênin, về cách tổ chức đảng cách mạng, về cách lãnh đạo phong trào công nhân và nông dân. Anh cũng được tiếp xúc với nhiều nhà cách mạng quốc tế, học hỏi kinh nghiệm từ các nước khác.\n' +
      'Những năm tháng ở Liên Xô không chỉ là thời gian học tập mà còn là thời gian rèn luyện: anh học tiếng Nga, học cách viết báo cáo, học cách tổ chức hội nghị, học cách lãnh đạo. Anh cũng chứng kiến cách Liên Xô xây dựng chủ nghĩa xã hội, cách tổ chức kinh tế tập thể, cách giáo dục ý thức hệ.\n' +
      'Bốn năm học tập ở Liên Xô đã hoàn thiện cho anh những kiến thức lý luận cần thiết để trở về Việt Nam lãnh đạo cách mạng. Đây là giai đoạn quan trọng trong cuộc đời Bác, nơi anh chuẩn bị cho những năm tháng đấu tranh sắp tới.',
    mainLesson:
      'Học tập ở nước ngoài, tiếp xúc với phong trào cách mạng quốc tế là cách tốt nhất để tích lũy kiến thức và kinh nghiệm. Kiên trì học tập, rèn luyện là con đường để trở thành nhà lãnh đạo giỏi.',
    applicationForCadre:
      'Tích cực học tập, nghiên cứu các mô hình, kinh nghiệm tiên tiến; không ngừng nâng cao trình độ lý luận và năng lực thực tiễn.',
    applicationForYouth:
      'Nếu có cơ hội, hãy đi học ở nước ngoài, trải nghiệm các nền văn hóa khác nhau; học tập nghiêm túc, rèn luyện bản thân.',
    applicationForCitizen:
      'Quan tâm đến các phong trào cách mạng trên thế giới; học hỏi kinh nghiệm của các nước tiên tiến.',
    readingTime: '5 phút',
    tags: ['Moskva', '1923', 'Liên Xô', 'Học tập', 'Trường Quốc tế Lenin'],
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
  },
  {
    id: 'gen_story_40',
    title: 'Tác phẩm gây chấn động: "Bản án chế độ thực dân Pháp"',
    subtitle: 'Năm 1925 — tiếng nói đầu tiên lên án thực dân trên báo chí quốc tế',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE'],
    yearPeriod: 'Năm 1925',
    location: 'Paris, nước Pháp',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 1',
    goldenQuote: 'Bản án chế độ thực dân Pháp là tiếng nói của nhân dân Việt Nam bị áp bức.',
    content:
      'Năm 1925, tại Paris, người thanh niên Nguyễn Ái Quốc đã viết cuốn sách "Bản án chế độ thực dân Pháp" — tác phẩm đầu tiên của ông về chủ đề này, được xuất bản bằng tiếng Pháp và gây chấn động dư luận quốc tế.\n' +
      'Cuốn sách tập hợp những tội ác mà chế độ thực dân Pháp đã gây ra cho nhân dân Việt Nam: bóc lột, áp bức, giết chóc, tàn phá môi trường, phá hủy văn hóa. Ông viết bằng giọng điệu mạnh mẽ, dữ dội nhưng đầy lý lẽ, đưa ra những bằng chứng cụ thể về sự tàn bạo của thực dân.\n' +
      'Tác phẩm này đã được dịch sang nhiều thứ tiếng và lan truyền rộng rãi trên thế giới, làm thức tỉnh dư luận quốc tế về vấn đề thuộc địa. Nhiều người Pháp tiến bộ đã đọc sách và bắt đầu ủng hộ cuộc đấu tranh của nhân dân Việt Nam.\n' +
      '"Bản án chế độ thực dân Pháp" không chỉ là một tác phẩm văn học mà còn là một vũ khí chính trị mạnh mẽ, giúp đưa vấn đề Việt Nam ra ánh sáng quốc tế và gây áp lực lên chính phủ Pháp.',
    mainLesson:
      'Lý luận và tuyên truyền có sức mạnh to lớn. Viết sách, báo cáo, bài báo để vạch trần tội ác của kẻ thù, lên tiếng cho nhân dân bị áp bức là cách đấu tranh hiệu quả.',
    applicationForCadre:
      'Tích cực tuyên truyền, giáo dục, viết bài báo, sách vở để phổ biến đường lối của Đảng; không ngại nói lên sự thật, dám vạch trần sai trái.',
    applicationForYouth:
      'Tìm hiểu về lịch sử dân tộc, về các tội ác của thực dân; viết bài, làm báo, tuyên truyền để lan tỏa thông tin đúng đắn.',
    applicationForCitizen:
      'Quan tâm đến các vấn đề xã hội, đọc sách báo để hiểu rõ tình hình đất nước và thế giới.',
    readingTime: '4 phút',
    tags: ['1925', 'Bản án chế độ thực dân', 'Paris', 'Tuyên truyền', 'Quốc tế'],
    imageUrl: '/assets/hcm-space/bac-phat-keo-card.jpg',
  },
  {
    id: 'gen_story_41',
    title: 'Người Việt đầu tiên trên diễn đàn nông dân quốc tế',
    subtitle: 'Tham dự Đại hội Quốc tế Nông dân 1923 — tiếng nói của Việt Nam trên sân khấu thế giới',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'YOUTH'],
    yearPeriod: 'Năm 1923',
    location: 'Moskva, Liên Xô',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 1',
    goldenQuote: 'Nông dân Việt Nam cũng có quyền được sống, được tự do, được hạnh phúc.',
    content:
      'Năm 1923, tại Đại hội Quốc tế Nông dân lần thứ nhất tổ chức ở Moskva, đoàn đại biểu Việt Nam do Nguyễn Ái Quốc lập đã tham dự. Đây là lần đầu tiên một người Việt Nam lên tiếng trên diễn đàn quốc tế về vấn đề nông dân và cuộc đấu tranh giải phóng dân tộc.\n' +
      'Tại đại hội, Nguyễn Ái Quốc đã đọc bài phát biểu "Vấn đề nông dân ở Đông Dương" — một bài báo cáo chi tiết về tình hình nông dân Việt Nam dưới ách thực dân Pháp: nạn đói, sự bóc lột, sự áp bức, và khát vọng giải phóng của họ.\n' +
      'Bài phát biểu đã gây ấn tượng mạnh với các đại biểu quốc tế, đặc biệt là các nhà cách mạng từ các nước thuộc địa khác. Nhiều người đã bắt đầu quan tâm đến Việt Nam và ủng hộ cuộc đấu tranh của nhân dân Việt Nam.\n' +
      'Sự tham gia của đoàn Việt Nam tại đại hội này đánh dấu bước phát triển quan trọng: Việt Nam không còn là một đất nước bị cô lập mà đã bắt đầu kết nối với phong trào cách mạng quốc tế, đưa tiếng nói của mình ra thế giới.',
    mainLesson:
      'Tích cực tham gia các hoạt động quốc tế, đưa tiếng nói của dân tộc lên sân khấu thế giới là cách để được quốc tế biết đến và ủng hộ. Đoàn kết với các dân tộc bị áp bức là sức mạnh.',
    applicationForCadre:
      'Chủ động tham gia các hoạt động đối ngoại, giao lưu với các tổ chức quốc tế; giới thiệu đường lối, chính sách của Đảng và Nhà nước.',
    applicationForYouth:
      'Tham gia các hoạt động giao lưu quốc tế, các cuộc thi, hội nghị; học hỏi từ các bạn bè quốc tế.',
    applicationForCitizen:
      'Quan tâm đến các vấn đề quốc tế, ủng hộ các phong trào đấu tranh vì hòa bình, độc lập.',
    readingTime: '4 phút',
    tags: ['1923', 'Đại hội Nông dân', 'Moskva', 'Quốc tế', 'Nông dân Việt Nam'],
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
  },
  {
    id: 'gen_story_42',
    title: 'Trên đất nước Quảng Châu: Chọn lấy bút danh "Nguyễn Ái Quốc"',
    subtitle: '1924 – 1925 — nơi lý tưởng cách mạng tìm thấy hành động thực tế',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['CADRE', 'ALL'],
    yearPeriod: '1924 – 1925',
    location: 'Quảng Châu và các vùng lân cận, Trung Quốc',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 1',
    goldenQuote: 'Nguyễn Ái Quốc — Người yêu nước Ái Quốc, người yêu nước chân chính.',
    content:
      'Năm 1924, sau khi rời Liên Xô, người thanh niên Nguyễn Ái Quốc đến Quảng Châu, Trung Quốc — nơi Tôn Trung Sơn đang lãnh đạo phong trào cách mạng Dân quốc. Tại đây, ông đã chọn lấy bút danh "Nguyễn Ái Quốc" — cái tên mang ý nghĩa "Người yêu nước Ái Quốc", thể hiện rõ ràng lý tưởng của mình.\n' +
      'Tại Quảng Châu, ông làm việc với Tôn Trung Sơn, tham gia tổ chức các lớp huấn luyện cán bộ, nghiên cứu về cách mạng Trung Quốc và Việt Nam. Ông cũng thành lập Việt Nam Cách mạng Đồng minh hội — tổ chức tiền thân của Đảng Cộng sản Việt Nam.\n' +
      'Những năm tháng ở Quảng Châu là thời kỳ ông tích lũy kinh nghiệm thực tiễn về tổ chức cách mạng, về cách đào tạo cán bộ, về cách kết hợp lý luận với thực tiễn. Ông đã dạy các khóa huấn luyện cho hàng trăm cán bộ Việt Nam, truyền lại kiến thức và nhiệt huyết cách mạng.\n' +
      'Bút danh "Nguyễn Ái Quốc" đã trở thành biểu tượng của lý tưởng yêu nước chân chính: yêu nước không phải là hô hào suông mà phải biết tổ chức, biết đấu tranh, biết hy sinh vì độc lập tự do của dân tộc.',
    mainLesson:
      'Tên gọi và bút danh thể hiện lý tưởng và mục tiêu. Chọn một cái tên mang ý nghĩa sâu sắc là cách để khẳng định quyết tâm và lý tưởng của mình.',
    applicationForCadre:
      'Chọn một tên gọi, một danh hiệu mang ý nghĩa tích cực và phản ánh đúng lý tưởng; không để tên gọi ảnh hưởng đến bản chất công việc.',
    applicationForYouth:
      'Tìm hiểu về các bút danh, tên gọi của các nhà cách mạng; hiểu rằng tên gọi không quan trọng bằng hành động và lý tưởng.',
    applicationForCitizen:
      'Hiểu rằng mỗi người đều có một "tên gọi" riêng — đó là danh dự, phẩm chất và hành động của mình.',
    readingTime: '4 phút',
    tags: ['Quảng Châu', '1924', 'Nguyễn Ái Quốc', 'Tôn Trung Sơn', 'Cách mạng'],
    imageUrl: '/assets/hcm-space/tieusu3-1920.png',
  },
  {
    id: 'gen_story_43',
    title: 'Những lớp huấn luyện cán bộ tại Quảng Châu',
    subtitle: '1925 – 1927 — ngôi trường đầu tiên đào tạo cách mạng cho Việt Nam',
    pillar: 'DISCIPLINE_PUNCTUAL',
    pillarTitle: 'Kỷ Luật, Đúng Giờ & Giữ Chữ Tín',
    targetAudiences: ['CADRE', 'YOUTH'],
    yearPeriod: '1925 – 1927',
    location: 'Quảng Châu, Trung Quốc',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 1',
    goldenQuote: 'Đào tạo cán bộ là công việc quan trọng nhất của cách mạng.',
    content:
      'Tại Quảng Châu, Nguyễn Ái Quốc đã tổ chức và giảng dạy các lớp huấn luyện cán bộ cho các thành viên Việt Nam Cách mạng Đồng minh hội. Đây là những khóa học đầu tiên về cách mạng cho thanh niên Việt Nam, trang bị cho họ kiến thức về chủ nghĩa Mác-Lênin, về tổ chức đảng, về chiến thuật đấu tranh.\n' +
      'Các lớp huấn luyện được tổ chức nghiêm túc, có kỷ luật, có giáo trình rõ ràng. Ông không chỉ giảng lý thuyết mà còn kết hợp với thực tiễn, cho học viên tham gia các hoạt động thực tế, phân tích tình hình, thảo luận về chiến lược cách mạng.\n' +
      'Hàng trăm cán bộ Việt Nam đã được đào tạo tại Quảng Châu, trở thành những hạt nhân cách mạng quan trọng sau này. Nhiều người trong số họ đã trở về Việt Nam và tham gia thành lập Đảng Cộng sản Việt Nam năm 1930.\n' +
      'Công tác đào tạo cán bộ tại Quảng Châu đã đặt nền móng cho sự phát triển của cách mạng Việt Nam: có đội ngũ cán bộ có lý luận, có kinh nghiệm, sẵn sàng cống hiến cho sự nghiệp giải phóng dân tộc.',
    mainLesson:
      'Đào tạo cán bộ là công việc lâu dài và quan trọng nhất. Muốn xây dựng một tổ chức cách mạng mạnh mẽ, phải đầu tư vào việc đào tạo đội ngũ cán bộ có chất lượng.',
    applicationForCadre:
      'Tích cực tham gia các hoạt động đào tạo, bồi dưỡng cán bộ; truyền đạt kiến thức và kinh nghiệm cho thế hệ trẻ.',
    applicationForYouth:
      'Tham gia các lớp học, các khóa đào tạo về lý luận chính trị, kỹ năng lãnh đạo; học hỏi từ các nhà giáo, các cán bộ đi trước.',
    applicationForCitizen:
      'Hỗ trợ và động viên con em tham gia các hoạt động giáo dục, đào tạo; đóng góp cho sự phát triển của đội ngũ cán bộ.',
    readingTime: '4 phút',
    tags: ['Quảng Châu', 'Đào tạo cán bộ', '1925', 'Cách mạng', 'Lý luận'],
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
  },
  {
    id: 'gen_story_44',
    title: 'Bí danh thay đổi — tâm hồn không đổi',
    subtitle: 'Qua các thời kỳ: Nguyễn Tất Thành, Văn Ba, Nguyễn Ái Quốc, Hồ Chí Minh',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'YOUTH'],
    yearPeriod: '1911 – 1945',
    location: 'Nhiều nơi trên thế giới và Việt Nam',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 1',
    goldenQuote: 'Tên gọi có thể thay đổi, nhưng lý tưởng và lòng yêu nước thì không bao giờ thay đổi.',
    content:
      'Trong cuộc đời hoạt động cách mạng, Bác Hồ đã sử dụng nhiều tên gọi và bí danh khác nhau tùy theo hoàn cảnh và mục đích: Nguyễn Tất Thành (tên thật), Văn Ba (khi xuất cảnh), Nguyễn Ái Quốc (tại Pháp, Trung Quốc), Tống Văn Sơ (khi hoạt động bí mật), Lý Thụy (tại Liên Xô), Hồ Chí Minh (từ năm 1940)...\n' +
      'Mỗi tên gọi đều có lý do và ý nghĩa riêng: một số để tránh sự truy lùng của thực dân, một số để phù hợp với hoàn cảnh hoạt động, một số để thể hiện lý tưởng hoặc giai đoạn phát triển của cách mạng. Nhưng điều không bao giờ thay đổi là tâm hồn yêu nước và lý tưởng cách mạng của người mang những tên gọi ấy.\n' +
      'Việc sử dụng nhiều bí danh không phải là sự thay đổi về bản chất mà là sự linh hoạt trong chiến thuật cách mạng: phải thay đổi hình thức để thích ứng với hoàn cảnh, nhưng phải giữ vững bản chất cách mạng và lý tưởng giải phóng dân tộc.\n' +
      'Bài học từ những bí danh ấy cho thấy: con người có thể thay đổi tên gọi, hoàn cảnh, thậm chí cả hình thức hoạt động, nhưng không được thay đổi lý tưởng và mục tiêu. Kẻ thù có thể đổi chiêu trò, nhưng lòng người cách mạng vẫn phải giữ trọn vẹn lửa yêu nước.',
    mainLesson:
      'Tên gọi là tạm thời, lý tưởng là vĩnh cửu. Sự linh hoạt trong hình thức không có nghĩa là thay đổi bản chất; phải giữ vững lý tưởng cách mạng trong mọi hoàn cảnh.',
    applicationForCadre:
      'Linh hoạt trong phương pháp, hình thức công tác nhưng không đánh mất bản chất và mục tiêu; giữ vững lập trường trong mọi hoàn cảnh.',
    applicationForYouth:
      'Hiểu rằng tên gọi, hoàn cảnh không quan trọng bằng bản chất và lý tưởng; không để hoàn cảnh ảnh hưởng đến niềm tin và mục tiêu.',
    applicationForCitizen:
      'Đánh giá con người bằng bản chất và hành động chứ không theo tên gọi hay hoàn cảnh bên ngoài.',
    readingTime: '4 phút',
    tags: ['Bí danh', 'Nguyễn Ái Quốc', 'Hồ Chí Minh', 'Lý tưởng', 'Cách mạng'],
    imageUrl: '/assets/hcm-space/tieusu2-1919.png',
  },
  {
    id: 'gen_story_45',
    title: 'Cây bút đa tài: Thơ ca viết cho dân tộc',
    subtitle: 'Từ thơ trữ tình đến thơ cách mạng — tiếng nói của một tâm hồn yêu nước',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'YOUTH'],
    yearPeriod: '1911 – 1927',
    location: 'Nhiều nơi trên thế giới',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 1',
    goldenQuote: 'Thơ ca là tiếng nói của tâm hồn, là vũ khí của cách mạng.',
    content:
      'Trong suốt những năm tháng bôn ba tìm đường cứu nước, Nguyễn Ái Quốc đã viết nhiều bài thơ ca thể hiện tâm tư, tình cảm và lý tưởng của mình. Từ những bài thơ trữ tình về quê hương, về tuổi trẻ, đến những bài thơ cách mạng kêu gọi đấu tranh giải phóng dân tộc.\n' +
      'Các bài thơ của ông được viết bằng nhiều thể loại: thơ bảy chữ, thơ năm chữ, thơ tự do, ca dao, truyện thơ... Mỗi bài đều mang đậm dấu ấn cá nhân, thể hiện tình yêu đất nước, yêu nhân dân, yêu con người.\n' +
      'Nhiều bài thơ đã trở thành kinh điển của văn học Việt Nam, được lưu truyền rộng rãi và trở thành nguồn cảm hứng cho nhiều thế hệ. Các bài thơ như "Đêm trung thu", "Tiếng kèn báo thức", "Tự thuật"... đều thể hiện rõ tâm hồn cách mạng và tình yêu nước của tác giả.\n' +
      'Thơ ca không chỉ là hình thức nghệ thuật mà còn là vũ khí chính trị: truyền tải lý tưởng, kêu gọi hành động, cổ vũ tinh thần chiến đấu của nhân dân. Nguyễn Ái Quốc đã dùng thơ ca như một công cụ hữu hiệu để lan tỏa thông điệp cách mạng.',
    mainLesson:
      'Văn học nghệ thuật có sức mạnh to lớn trong việc truyền tải lý tưởng và khơi dậy tinh thần. Sử dụng mọi hình thức để lan tỏa thông điệp đúng đắn, cổ vũ nhân dân.',
    applicationForCadre:
      'Tận dụng văn học nghệ thuật để tuyên truyền, giáo dục; viết bài, làm thơ, sáng tác để lan tỏa đường lối của Đảng.',
    applicationForYouth:
      'Đọc thơ, viết thơ, tham gia các hoạt động văn học nghệ thuật; dùng tài năng của mình để lan tỏa thông điệp tích cực.',
    applicationForCitizen:
      'Đọc và thưởng thức thơ ca, hiểu rõ giá trị của văn học nghệ thuật trong cuộc sống.',
    readingTime: '4 phút',
    tags: ['Thơ ca', 'Văn học', 'Cách mạng', 'Tuyên truyền', 'Nghệ thuật'],
    imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
  },
  {
    id: 'gen_story_46',
    title: 'Bữa cơm thanh bạch của thanh niên Nguyễn Tất Thành ở Paris',
    subtitle: 'Một bát cơm, một mảnh bánh — sự thanh đạm của một tâm hồn giàu có',
    pillar: 'THRIFT_INTEGRITY',
    pillarTitle: 'Cần, Kiệm, Liêm, Chính & Tiết Kiệm',
    targetAudiences: ['ALL', 'YOUTH'],
    yearPeriod: '1914 – 1920',
    location: 'Paris, nước Pháp',
    witnessOrSource: 'Trích từ tài liệu 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia',
    goldenQuote: 'Ăn cơm phải sạch, ở nhà phải gọn, làm việc phải cẩn thận.',
    content:
      'Tại Paris, người thanh niên Nguyễn Tất Thành sống trong một căn phòng trọ nhỏ, giản dị. Bữa cơm của anh rất thanh đạm: thường là bánh mì, phô mai, hoặc cơm với rau. Anh không bao giờ lãng phí thức ăn, không bao giờ ăn uống xa hoa.\n' +
      'Dù thu nhập từ công việc vặt có hạn, anh vẫn dành một phần tiền để mua sách, mua vở, mua tài liệu học tập. Anh hiểu rằng tri thức quan trọng hơn vật chất, và rằng mỗi đồng tiền tiết kiệm được đều có thể dùng cho việc học và hoạt động cách mạng.\n' +
      'Những người bạn Pháp và Việt Nam từng ở cùng anh đều nhận xét: anh sống rất giản dị, không cầu kỳ, không khoe khoang. Anh luôn chú ý giữ gìn sức khỏe, ăn uống điều độ, ngủ nghỉ đúng giờ để có đủ sức làm việc và học tập.\n' +
      'Bữa cơm thanh bạch ấy không chỉ phản ánh hoàn cảnh khó khăn mà còn thể hiện bản chất con người của anh: một người sống có lý tưởng, không ham muốn vật chất, biết quý trọng những gì mình có và luôn nghĩ đến mục tiêu lớn hơn.',
    mainLesson:
      'Sống giản dị, tiết kiệm không phải là thiếu thốn mà là sự lựa chọn có ý thức. Biết phân biệt giữa nhu cầu và ham muốn, giữa vật chất và tinh thần.',
    applicationForCadre:
      'Sống giản dị, không lãng phí, không khoe khoang; ưu tiên cho công việc và học tập hơn là vật chất.',
    applicationForYouth:
      'Tiết kiệm tiền cho việc học và phát triển bản thân; không chạy theo lối sống xa hoa, không lãng phí.',
    applicationForCitizen:
      'Sống tiết kiệm, không lãng phí; biết quý trọng những gì mình có.',
    readingTime: '3 phút',
    tags: ['Paris', 'Thanh đạm', 'Tiết kiệm', '1914', 'Tự lập'],
    imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
  },
  {
    id: 'gen_story_47',
    title: 'Trên bàn cờ: Những giờ nghỉ ngơi hiếm hoi của người thanh niên',
    subtitle: 'Đánh cờ với cán bộ thư ký — cách thư giãn và rèn luyện tư duy',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'YOUTH'],
    yearPeriod: '1925 – 1927',
    location: 'Quảng Châu và các nơi khác',
    witnessOrSource: 'Hồi ký về thời niên thiếu và hành trình tìm đường cứu nước',
    goldenQuote: 'Đánh cờ là cách để thư giãn và rèn luyện tư duy chiến lược.',
    content:
      'Trong những năm tháng hoạt động cách mạng, Nguyễn Ái Quốc có thói quen đánh cờ với các cán bộ, thư ký và đồng chí để thư giãn sau giờ làm việc. Đây không chỉ là trò giải trí mà còn là cách rèn luyện tư duy chiến lược và khả năng tính toán.\n' +
      'Khi đánh cờ, ông thể hiện sự nhạy bén, tính toán sâu xa, khả năng dự đoán đối thủ. Ông thường chơi các thế cờ phức tạp, đòi hỏi sự tập trung cao độ và tư duy logic.\n' +
      'Những buổi đánh cờ cũng là dịp để ông giao lưu, trò chuyện với các đồng chí, hiểu rõ hơn về họ, về công việc và về tình hình cách mạng. Đây là cách ông duy trì tinh thần đoàn kết và sự gần gũi với mọi người.\n' +
      'Thói quen đánh cờ của Nguyễn Ái Quốc cho thấy: người lãnh đạo cách mạng cũng cần có thời gian thư giãn, giải trí lành mạnh. Việc nghỉ ngơi hợp lý giúp duy trì sức khỏe và tinh thần làm việc tốt.',
    mainLesson:
      'Thư giãn lành mạnh là cần thiết cho mọi người, đặc biệt là người làm việc trí óc. Chơi cờ, đọc sách, giao lưu là cách để rèn luyện tư duy và duy trì tinh thần.',
    applicationForCadre:
      'Tìm thời gian thư giãn, giải trí lành mạnh sau giờ làm việc; không làm việc quá sức, không bỏ bê sức khỏe.',
    applicationForYouth:
      'Tham gia các hoạt động giải trí lành mạnh như chơi cờ, đọc sách, thể thao; rèn luyện tư duy và kỹ năng.',
    applicationForCitizen:
      'Dành thời gian cho bản thân và gia đình; tham gia các hoạt động giải trí lành mạnh.',
    readingTime: '3 phút',
    tags: ['Đánh cờ', 'Thư giãn', '1925', 'Tư duy', 'Giao lưu'],
    imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
  },
  {
    id: 'gen_story_48',
    title: 'Tự học và làm mọi nghề chân tay',
    subtitle: 'Phụ bếp, rửa ảnh, vẽ tranh — người thanh niên tự lập hoàn toàn',
    pillar: 'THRIFT_INTEGRITY',
    pillarTitle: 'Cần, Kiệm, Liêm, Chính & Tiết Kiệm',
    targetAudiences: ['YOUTH', 'ALL'],
    yearPeriod: '1914 – 1920',
    location: 'Paris và các vùng lân cận, Pháp',
    witnessOrSource: 'Trích từ tài liệu 120 Mẩu chuyện về Bác — NXB Chính trị Quốc gia',
    goldenQuote: 'Làm mọi việc, học mọi nghề, tiết kiệm từng xu để có tiền học.',
    content:
      'Tại Pháp, người thanh niên Nguyễn Tất Thành không có điều kiện học trường cao đẳng, lại không có tiền túi đủ để sống lâu dài. Anh quyết định tự học và làm mọi nghề chân tay để có tiền sinh hoạt và học tập.\n' +
      'Anh từng làm phụ bếp trên các tàu, làm vườn, làm thợ in ảnh, làm vẽ tranh, làm phụ bàn ở các quán cà phê và nhà hàng. Mỗi công việc đều không dễ dàng, nhiều khi bị chủ nhân bóc lột, đối xử không tử tế. Nhưng anh kiên trì, làm việc cần mẫn, tiết kiệm từng xu tiền công.\n' +
      'Anh còn học nghề rửa ảnh, nghề vẽ, được làm thủy thủ giúp việc trên các chuyến tàu khác. Tiền công ít ỏi được anh dành dụm cẩn thận để trả tiền học và mua sách vở.\n' +
      'Cuộc sống tự lập, tự học ấy không chỉ giúp anh có đủ tiền sinh hoạt mà còn rèn luyện cho anh một tinh thần sắt đá: tự tin, tự chủ, không ỷ lại, không tự ti trước bất kỳ hoàn cảnh nào.',
    mainLesson:
      'Tự lập, tự học, tự kiếm sống là những phẩm chất cần thiết của người trẻ. Không có điều kiện hoàn hảo không có nghĩa là không thể thành công.',
    applicationForCadre:
      'Không ỷ lại vào điều kiện, cơ sở hay sự giúp đỡ; tự học hỏi, tự rèn luyện để nâng cao trình độ và năng lực.',
    applicationForYouth:
      'Học tập không ngừng, tự học thêm ngoài chương trình, làm thêm để trang trải cuộc sống, rèn luyện tinh thần tự lập.',
    applicationForCitizen:
      'Chăm chỉ lao động, sống tiết kiệm, không ỷ lại; luôn học hỏi và cải thiện bản thân.',
    readingTime: '4 phút',
    tags: ['Tự lập', 'Làm thêm', 'Paris', '1914', 'Tiết kiệm'],
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
  },
  {
    id: 'gen_story_49',
    title: 'Ấn tượng về người Pháp đối xử với thuộc địa',
    subtitle: 'Những quan sát đầu tiên về thực dân — nền tảng cho tư tưởng cách mạng',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'YOUTH'],
    yearPeriod: '1914 – 1920',
    location: 'Paris và các vùng lân cận, Pháp',
    witnessOrSource: 'Hồi ký về thời niên thiếu và hành trình tìm đường cứu nước',
    goldenQuote: 'Chủ nghĩa thực dân là tội ác, là sự bóc lột và áp bức nhân dân.',
    content:
      'Trong những năm sống ở Pháp, Nguyễn Ái Quốc đã quan sát kỹ cách người Pháp đối xử với các thuộc địa và với người dân thuộc địa sống tại Pháp. Ông chứng kiến sự phân biệt đối xử, sự bóc lột, sự áp bức mà người da màu và người thuộc địa phải chịu đựng.\n' +
      'Ông đã viết nhiều bài báo, bài viết lên án những tội ác của chủ nghĩa thực dân, chỉ trích sự bất công trong xã hội Pháp và các nước thuộc địa. Ông đặc biệt quan tâm đến số phận của người lao động, người nghèo, người bị áp bức.\n' +
      'Những quan sát và trải nghiệm này đã hình thành nên tư tưởng cách mạng của ông: chủ nghĩa thực dân là tội ác phải lật đổ, các dân tộc bị áp bức phải đoàn kết đấu tranh để giành độc lập tự do.\n' +
      'Bài học từ những quan sát ấy cho thấy: để hiểu rõ một vấn đề, phải tận mắt chứng kiến, tận tai nghe thấy, tận tình trải nghiệm. Chỉ có hiểu rõ thực tế mới có thể đưa ra giải pháp đúng đắn.',
    mainLesson:
      'Quan sát thực tế, trải nghiệm thực tế là cách tốt nhất để hiểu rõ vấn đề. Chỉ có hiểu rõ thực tế mới có thể tìm ra giải pháp đúng đắn.',
    applicationForCadre:
      'Thường xuyên đi cơ sở, quan sát thực tế, lắng nghe phản ánh của nhân dân; không đánh giá vấn đề qua báo cáo hay tư liệu.',
    applicationForYouth:
      'Quan sát và trải nghiệm cuộc sống thực tế; tìm hiểu về các vấn đề xã hội, về lịch sử dân tộc.',
    applicationForCitizen:
      'Quan tâm đến các vấn đề xã hội, đọc sách báo, tìm hiểu về lịch sử và hiện trạng đất nước.',
    readingTime: '4 phút',
    tags: ['Thực dân', 'Quan sát', 'Pháp', '1914', 'Tư tưởng'],
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
  },
  {
    id: 'gen_story_50',
    title: 'Lá thư gửi thanh niên: "Học tập phải hùn vốn"',
    subtitle: '1926 — lời khuyên chân thành cho thế hệ trẻ Việt Nam',
    pillar: 'DISCIPLINE_PUNCTUAL',
    pillarTitle: 'Kỷ Luật, Đúng Giờ & Giữ Chữ Tín',
    targetAudiences: ['YOUTH', 'ALL'],
    yearPeriod: 'Năm 1926',
    location: 'Quảng Châu, Trung Quốc',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 1',
    goldenQuote: 'Học tập phải hùn vốn, siêng năng mới đem lại cho mình sự bền chí.',
    content:
      'Năm 1926, tại Quảng Châu, Nguyễn Ái Quốc đã viết lá thư gửi thanh niên Việt Nam — một lá thư chân thành, đầy tình yêu thương và khuyên bảo. Trong thư, ông nhắc nhở thanh niên về tầm quan trọng của việc học tập, rèn luyện và phấn đấu.\n' +
      'Ông viết: "Học tập phải hùn vốn, siêng năng mới đem lại cho mình sự bền chí. Học phải kết hợp lý luận với thực tiễn, không học tủng, không học vẹt. Thanh niên phải biết đoàn kết, biết hy sinh, biết chịu khó để đạt được mục tiêu."\n' +
      'Lá thư cũng nhắc nhở thanh niên về trách nhiệm với đất nước, với dân tộc, về việc tham gia các hoạt động cách mạng, về việc rèn luyện đạo đức và tác phong. Ông khuyên thanh niên không nên chạy theo lối sống xa hoa, không nên ỷ lại, không nên tự ti.\n' +
      'Lá thư gửi thanh niên năm 1926 đã trở thành một tài liệu quan trọng, thể hiện rõ tư tưởng giáo dục của Nguyễn Ái Quốc: giáo dục thanh niên phải kết hợp lý luận với thực tiễn, phải rèn luyện đạo đức, phải nuôi dưỡng lý tưởng cách mạng.',
    mainLesson:
      'Giáo dục thanh niên phải kết hợp lý luận với thực tiễn, phải rèn luyện đạo đức và tác phong, phải nuôi dưỡng lý tưởng cách mạng. Học tập phải nghiêm túc, siêng năng, không hình thức.',
    applicationForCadre:
      'Quan tâm đến công tác giáo dục thanh niên, bồi dưỡng đội ngũ kế cận; truyền đạt kinh nghiệm, kiến thức cho thế hệ trẻ.',
    applicationForYouth:
      'Học tập nghiêm túc, siêng năng, không lười biếng; rèn luyện đạo đức, tác phong; tham gia các hoạt động cách mạng.',
    applicationForCitizen:
      'Động viên và hỗ trợ con em tham gia các hoạt động giáo dục, rèn luyện; làm gương cho thế hệ trẻ.',
    readingTime: '4 phút',
    tags: ['1926', 'Thư gửi thanh niên', 'Quảng Châu', 'Học tập', 'Giáo dục'],
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
  },
  {
    id: 'gen_story_51',
    title: 'Tự học bốn thứ tiếng: Tấm gương kiên trì của tuổi trẻ',
    subtitle: 'Pháp, Anh, Nga, Hán — người thanh niên tự học ngoại ngữ một cách kiên trì',
    pillar: 'DISCIPLINE_PUNCTUAL',
    pillarTitle: 'Kỷ Luật, Đúng Giờ & Giữ Chữ Tín',
    targetAudiences: ['YOUTH', 'ALL'],
    yearPeriod: '1911 – 1927',
    location: 'Nhiều nơi trên thế giới',
    witnessOrSource: 'Hồi ký về thời niên thiếu và hành trình tìm đường cứu nước',
    goldenQuote: 'Học bốn thứ tiếng là để hiểu rõ thế giới và để phục vụ cách mạng.',
    content:
      'Trong suốt những năm tháng bôn ba, Nguyễn Ái Quốc đã tự học nhiều thứ tiếng: tiếng Pháp (tại Pháp), tiếng Anh (tại Anh và Mỹ), tiếng Nga (tại Liên Xô), tiếng Hán (tại Trung Quốc). Việc tự học ngoại ngữ đòi hỏi sự kiên trì, kỷ luật và tinh thần tự giác cao độ.\n' +
      'Ông không có điều kiện học trường chính quy, phải tự học qua sách vở, báo chí, tài liệu. Ông dành thời gian mỗi ngày để học, ghi chép, luyện tập. Ông cũng tận dụng mọi cơ hội để giao tiếp, thực hành với người bản xứ.\n' +
      'Việc thông thạo nhiều thứ tiếng đã giúp ông: tiếp cận được nhiều tài liệu cách mạng quốc tế, giao tiếp với các nhà cách mạng từ nhiều nước, viết báo cáo và tài liệu bằng nhiều thứ tiếng, và quan trọng nhất là hiểu rõ văn hóa và tư tưởng của các dân tộc khác nhau.\n' +
      'Tấm gương tự học ngoại ngữ của Nguyễn Ái Quốc cho thấy: học tập là một quá trình suốt đời, đòi hỏi sự kiên trì và kỷ luật. Không có điều kiện hoàn hảo không có nghĩa là không thể học; chỉ cần có ý chí và phương pháp đúng đắn.',
    mainLesson:
      'Học tập ngoại ngữ là quá trình lâu dài, đòi hỏi kiên trì và kỷ luật. Tự học, tự rèn luyện là cách tốt nhất để nâng cao trình độ và mở rộng tầm nhìn.',
    applicationForCadre:
      'Chủ động học tập ngoại ngữ, nâng cao trình độ; không ngừng học hỏi để phục vụ công tác đối ngoại và nghiên cứu.',
    applicationForYouth:
      'Chủ động học ngoại ngữ, tham gia các khóa học; tận dụng mọi cơ hội để thực hành và nâng cao trình độ.',
    applicationForCitizen:
      'Quan tâm đến việc học ngoại ngữ, học tập suốt đời; không ngừng nâng cao trình độ để phát triển bản thân.',
    readingTime: '4 phút',
    tags: ['Ngoại ngữ', 'Tự học', 'Kiên trì', '1911', 'Học tập'],
    imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
  },
  {
    id: 'gen_story_52',
    title: 'Những chuyến đi ngắn ngủi, ý nghĩa dài lâu: Tham dự các hội nghị quốc tế',
    subtitle: 'Brussels, Bern — nơi tiếng nói Việt Nam vang lên trên sân khấu thế giới',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE'],
    yearPeriod: '1920 – 1927',
    location: 'Brussels (Bỉ), Bern (Thụy Sĩ), và các nơi khác',
    witnessOrSource: 'Hồ Chí Minh Toàn tập, Tập 1',
    goldenQuote: 'Tham dự các hội nghị quốc tế là cách để đưa tiếng nói của Việt Nam ra thế giới.',
    content:
      'Trong những năm tháng hoạt động cách mạng, Nguyễn Ái Quốc đã tham dự nhiều hội nghị và đại hội quốc tế quan trọng: Đại hội Đảng Xã hội Pháp tại Tours (1920), Đại hội Quốc tế Nông dân tại Moskva (1923), các hội nghị của Quốc tế Cộng sản, và các cuộc họp tại Brussels, Bern...\n' +
      'Tại mỗi hội nghị, ông đều tích cực tham gia, phát biểu, viết báo cáo, đại diện cho Việt Nam và các dân tộc bị áp bức. Ông đưa ra những luận điểm sắc sảo về vấn đề thuộc địa, về cuộc đấu tranh giải phóng dân tộc, về sự đoàn kết của các dân tộc bị áp bức trên thế giới.\n' +
      'Những chuyến đi ngắn ngủi này có ý nghĩa dài lâu: chúng giúp đưa tiếng nói của Việt Nam ra thế giới, kết nối cách mạng Việt Nam với phong trào cách mạng quốc tế, và tạo ra các mối quan hệ quan trọng với các nhà cách mạng từ nhiều nước.\n' +
      'Việc tham dự các hội nghị quốc tế cho thấy: để giải phóng dân tộc, phải kết nối với phong trào cách mạng thế giới, phải đoàn kết với các dân tộc bị áp bức, phải đưa tiếng nói của mình ra sân khấu quốc tế.',
    mainLesson:
      'Tham gia các hoạt động quốc tế, kết nối với phong trào cách mạng thế giới là cách để giải phóng dân tộc. Đoàn kết với các dân tộc bị áp bức là sức mạnh.',
    applicationForCadre:
      'Chủ động tham gia các hoạt động đối ngoại, giao lưu với các tổ chức quốc tế; giới thiệu đường lối, chính sách của Đảng và Nhà nước.',
    applicationForYouth:
      'Tham gia các hoạt động giao lưu quốc tế, các cuộc thi, hội nghị; học hỏi từ các bạn bè quốc tế.',
    applicationForCitizen:
      'Quan tâm đến các vấn đề quốc tế, ủng hộ các phong trào đấu tranh vì hòa bình, độc lập.',
    readingTime: '4 phút',
    tags: ['Hội nghị quốc tế', 'Brussels', 'Bern', '1920', 'Quốc tế'],
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
  },
  {
    id: 'gen_story_53',
    title: 'Quyết tâm "đi khắp năm châu học hỏi" của tuổi trẻ',
    subtitle: 'Lý tưởng lớn lao của một thanh niên hai mươi mốt tuổi',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['YOUTH', 'ALL'],
    yearPeriod: 'Năm 1911',
    location: 'Sài Gòn và các nơi trên thế giới',
    witnessOrSource: 'Hồi ký về thời niên thiếu và hành trình tìm đường cứu nước',
    goldenQuote: 'Đi khắp năm châu học hỏi, để tìm con đường cứu nước cho dân tộc.',
    content:
      'Năm 1911, khi người thanh niên Nguyễn Tất Thành quyết định rời bỏ quê hương để ra nước ngoài, anh mang theo một quyết tâm lớn lao: đi khắp năm châu, học hỏi mọi thứ, tìm hiểu cách các nước khác tổ chức xã hội, cách họ đấu tranh cho độc lập tự do.\n' +
      'Anh tin rằng để cứu nước, phải hiểu rõ thế giới bên ngoài: hiểu cách người Pháp tổ chức xã hội, hiểu cách người Anh quản lý thuộc địa, hiểu cách người Nga đấu tranh cách mạng, hiểu cách các nước khác phát triển. Chỉ có hiểu rõ thế giới mới có thể tìm ra con đường đúng đắn cho Việt Nam.\n' +
      'Quyết tâm "đi khắp năm châu học hỏi" đã đưa anh đến nhiều nước: Pháp, Anh, Mỹ, Nga, Trung Quốc... Ở mỗi nơi, anh đều học hỏi, quan sát, ghi chép, tích lũy kinh nghiệm. Anh không chỉ học sách vở mà còn học từ cuộc sống thực tế, từ những con người, từ những phong trào cách mạng.\n' +
      'Ba mươi năm sau, khi trở về Việt Nam lãnh đạo cách mạng, quyết tâm "đi khắp năm châu học hỏi" đã được hiện thực hóa: anh đã trở thành nhà lãnh đạo vĩ đại, người đã tìm thấy con đường cứu nước đúng đắn cho dân tộc.',
    mainLesson:
      'Lý tưởng lớn lao đòi hỏi sự dũng cảm và quyết tâm. Đi khắp năm châu học hỏi không chỉ là hành động cụ thể mà còn là biểu tượng của tinh thần cầu tiến, không ngừng học hỏi, không ngừng phấn đấu.',
    applicationForCadre:
      'Nuôi dưỡng tinh thần cầu tiến, không ngừng học hỏi; dám nghĩ, dám làm, dám chịu trách nhiệm vì lợi ích chung.',
    applicationForYouth:
      'Nuôi dưỡng ước mơ và hoài bão lớn; không sợ thất bại khi khởi nghiệp; tin tưởng vào sức mạnh của đôi bàn tay và khối óc của chính mình.',
    applicationForCitizen:
      'Cần cù, sáng tạo trong lao động; vươn lên làm giàu chính đáng bằng chính sức lao động chân chính của gia đình.',
    readingTime: '5 phút',
    tags: ['1911', 'Quyết tâm', 'Đi khắp năm châu', 'Học hỏi', 'Lý tưởng'],
    imageUrl: '/assets/hcm-space/tieusu1-1911.png',
  },
];
