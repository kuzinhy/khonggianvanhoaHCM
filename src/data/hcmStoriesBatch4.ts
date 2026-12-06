/**
 * DỮ LIỆU BATCH 4 — CÁC MẨU CHUYỆN HỌC BÁC HỒ
 * Bổ sung cho chuyên mục "Chuyện kể học Bác" (chuyên mục 02):
 * - Nhóm A (gen_story_100 → gen_story_116): 17 truyện nhân ái, đồng chí, thiếu nhi & phong cách sống (1945-1969)
 * - Nhóm B (gen_story_117 → gen_story_122): 6 truyện "học Bác" tại địa phương Thủ Dầu Một / Đất Thủ
 * Nguồn tư liệu chính thống:
 * - 120 Mẩu chuyện về Bác Hồ ngắn, hay và ý nghĩa nhất (Trung tâm Công tác Xã hội TP.HCM)
 * - Hồ Chí Minh Toàn tập (15 tập, NXB Chính trị Quốc gia Sự thật)
 * - Lịch sử Đảng bộ Thủ Dầu Một (Tập I-II), Lịch sử phường Thủ Dầu Một
 * - Khu Di tích Phủ Chủ tịch, Bảo tàng Hồ Chí Minh
 */

import type { GeneralStoryItem } from './hcmGeneralStoriesData';

export const HCM_STORIES_BATCH_4: GeneralStoryItem[] = [
  {
    id: 'gen_story_100',
    title: 'Thăm các thương binh và gia đình liệt sĩ trong dịp lễ',
    subtitle: 'Bước chân Chủ tịch không buồn vác trước những nhà đau khổ đã cống hiến vì nước',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['CADRE', 'CITIZEN', 'YOUTH'],
    yearPeriod: '1955 – 1969',
    location: 'Các bệnh viện và gia đình thương binh, liệt sĩ, Hà Nội và các tỉnh',
    witnessOrSource: 'Trích từ tài liệu 120 Mẩu chuyện về Bác Hồ — NXB Chính trị Quốc gia',
    goldenQuote: 'Mất lương thì mình sống vẫn được, nhưng mất đồng chí, mất người thương binh cho sự nghiệp cách mạng thì không thể!',
    content:
      'Khung cảnh mỗi dịp lễ, Tết hay ngày truyền thống của quân đội là Bác Hồ không đi chúc Tết các cơ quan lớn mà lại đến thăm các thương binh, người mẹ liệt sĩ, anh chị em tàn tật đang chữa trị tại bệnh viện.\n' +
      'Một lần đến thăm một thương binh cụt tay chân nặng, thấy người bạn chiến đấu thân quen từ thời kháng chiến, Bác cười sảng khoái, đưa tay ủ rũ, hỏi han ân cần:\n' +
      '- Cậu có nén nào nữa không? Các bác sĩ chữa cho cậu thế nào rồi? Lương của cậu về đủ các khoản chưa? Nhà cửa và gia đình có khẩm độ được không?\n' +
      'Người thương binh xúc động rơi lệ. Bác không nề hà xoa đầu an ủi:\n' +
      '- Cậu đã tặng cho Tổ quốc, cho dân tộc xương máu, tàn tật này chính là lớp huân chương. Mình sống thì phải bồi dưỡng người anh hùng quân nhân tàn tật, nhân sĩ quân nhân tàn tật cho mình — câu nào cũng hăng hái, không nề hà!',
    mainLesson:
      'Công lao hy sinh của người lính không được bỏ quên sau tiếng súng ngừng bắn. Nhân ái cách mạng là sự thừa nhận, ghi nhớ và phụng sự bền bỉ những tấm gương đã cống hiến vì đất nước.',
    applicationForCadre:
      'Cán bộ, đảng viên phải là cầu nối thực chất giữa chính sách ưu đãi với gia đình thương binh liệt sĩ; mỗi dịp lễ, tết đều phải dành thời gian thăm hỏi các gia đình chính sách khó khăn.',
    applicationForYouth:
      'Tổ chức các hoạt động tình nguyện, thăm hỏi và hỗ trợ học tập cho con em thương binh liệt sĩ; nuôi dưỡng lòng biết ơn đối với người đã hy sinh.',
    applicationForCitizen:
      'Đề cao đạo lý "uống nước nhớ nguồn", tham gia phong trào đền ơn đáp nghĩa, chăm sóc nghĩa trang liệt sĩ và thăm hỏi các gia đình chính sách.',
    readingTime: '3 phút',
    tags: ['Thương binh', 'Liệt sĩ', 'Uống nước nhớ nguồn', 'Nhân ái'],
    imageUrl: '/assets/hcm-space/bac-voi-thieu-nhi-card.jpg',
  },
  {
    id: 'gen_story_101',
    title: '"Lão" không bao giờ là gánh nặng của dân',
    subtitle: 'Bác trò chuyện như bạn đồng chí, không dùng lời hùng hồn',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['CADRE', 'CITIZEN'],
    yearPeriod: '1955 – 1969',
    location: 'Nhà sàn Bác Hồ, Phủ Chủ tịch; các xã thôn trên đường đi',
    witnessOrSource: 'Hồi ký đồng chí Vũ Kỳ (Thư ký Bác Hồ) & báo chí đương thời',
    goldenQuote: 'Những người già trên đất nước này đều là những người sống lâu, có công lao trong sự nghiệp kháng chiến và cách mạng!',
    content:
      'Đặc biệt ở các vùng quê, gặp cụ già là Bác lại gần hơn ai hết. Mỗi lần đi công tác về, Bác thường ghé qua những cụ già để hỏi han, kể chuyện đời mình, khích lệ tinh thần các cụ.\n' +
      'Một lần thăm một cụ bà ăn mặc đơn sơ, già nua, Bác đứng chào rất kính, ngồi xuống bên gốc đa trước sân nhà, hỏi:\n' +
      '- Cụ sống ở đây đã lâu chưa? Cụ có khỏe không? Các cụ đã tham gia kháng chiến chống Pháp chống Mỹ chưa?\n' +
      'Cụ bà đáp:\n' +
      '- Dạ, bẩm Bác, con cháu cụ già rồi nhưng cụ vẫn khỏe. Cụ có mặt trong đội thanh niên cứu quốc thời kháng Pháp.\n' +
      'Bác vui vẻ cười:\n' +
      '- Thế thì cụ cũng là anh hùng cách mạng rồi đấy! Cụ có công lao với Tổ quốc. Chú bác thế này, người già người trẻ đều như một, mình cùng phấn đấu cho một nước Việt Nam độc lập dân chủ giàu mạnh.\n' +
      'Bác nhớ kỹ từng cụ đã từng tham gia cách mạng, dù đã qua tuổi cao nhưng lòng nhiệt tình cách mạng không kém phần. Bác thường khuyên:\n' +
      '- Người già là gốc của gia đình, là khuôn phép sống của con cháu. Cụ giữ gìn nếp sống đơn giản thì con cháu sống theo. Mình phải biết ơn những người đã có công sống lâu để gìn giữ và xây dựng quê hương nước nhà.',
    mainLesson:
      'Tôn trọng và coi những cụ già là triết lý sống, là truyền thống dân tộc. Kính người già, biết ơn người có công sống lâu chính là giữ gìn gốc rễ tinh thần của dân tộc.',
    applicationForCadre:
      'Cán bộ phải giữ thái độ trọng lão kính kỳ, không hình thức, không khách sáo khi gặp người già; mỗi dịp lễ Tết phải dành thời gian thăm hỏi cụ già, người có công sống lâu trong khu vực quản lý.',
    applicationForYouth:
      'Thành thật và ngoan ngoãn với người già, phụ giúp việc nhà, lắng nghe kinh nghiệm của các cụ ông cụ bà — đó là lời chúc sức khỏe cho mình.',
    applicationForCitizen:
      'Giữ nếp "uống nước nhớ nguồn", thăm hỏi hàng xóm lớn tuổi, nâng đỡ người già cô đơn trong phường, khu phố.',
    readingTime: '3 phút',
    tags: ['Người già', 'Gốc rễ', 'Uống nước nhớ nguồn', 'Tôn trọng'],
    imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
  },
  {
    id: 'gen_story_102',
    title: 'Trọng nữ, trọng đàn bà như một nhà giáo dục của nhân dân',
    subtitle: 'Bác coi phụ nữ là nửa lực lượng xây dựng và là ngọn lửa tình yêu sâu sắc nhất',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['CADRE', 'CITIZEN', 'YOUTH'],
    yearPeriod: '1950 – 1969',
    location: 'Khắp các vùng phụ nữ kháng chiến, từ Việt Bắc đến Nam bộ',
    witnessOrSource: 'Hồ Chí Minh Toàn tập (15 tập) & báo chí đương thời',
    goldenQuote: 'Giải phóng phụ nữ là một trong những nhiệm vụ quan trọng của cách mạng, vì quyền bình đẳng của phụ nữ trong xã hội là quyền con người được ghi nhận lâu đời.',
    content:
      'Ngay từ những năm kháng chiến chống Pháp, Bác đã đi vào bản chất lý tưởng giải phóng phụ nữ như một mảnh trời rạng rỡ trong tinh thần xã hội mới: phụ nữ không chỉ là "nửa kia" mà là trụ cột trong gia đình và xã hội.\n' +
      'Bác thường đích thân gặp phụ nữ nhân dân để thăm hỏi, chia sẻ sâu sắc. Bác nhấn mạnh:\n' +
      '- Phụ nữ có vai trò quan trọng như nam giới, thậm chí trong nhiều mặt còn có thể vượt trội hơn. Các cháu phải nhớ, xưa kia phụ nữ bị khinh thường, nhưng từ khi có cách mạng, phụ nữ đã đứng lên xây dựng đất nước.\n' +
      'Về phụ nữ kháng chiến, Bác luôn biểu dương bằng những lời cảm động:\n' +
      '- Phụ nữ vừa làm mẹ, vừa là chị em, vừa chiến đấu, vừa chịu đựng những vất vả không biết đến bao giờ ngơi nghỉ. Nhưng họ vẫn luôn giữ vững lòng, không để mình khuất phục trước bất cứ khó khăn nào. Mình phải giúp các chị em phụ nữ nâng cao trình độ, vượt qua giai đoạn khó khăn, rồi sẽ làm được nhiều việc hơn nữa.\n' +
      'Những cuộc gặp gỡ, những lời động viên chân thành ấy đã tạo nên bầu trời rạng rỡ, để các chị em phụ nữ hiểu rằng họ không chỉ là người phục vụ mà là những anh hùng của dân tộc, một người mẹ anh hùng chiến đấu vì tương lai của con cháu.',
    mainLesson:
      'Bình đẳng giới không phải khẩu hiệu mà là cách mạng thật sự: phụ nữ là nửa lực lượng xây dựng, giữ gìn truyền thống gia đình và là biểu tượng tinh thần yêu thương, hy sinh của nhân dân.',
    applicationForCadre:
      'Phân công cán bộ phải là người có hiểu biết về bình đẳng giới, quan tâm công tác phụ nữ; thiết kế chính sách và chương trình phát triển phải tính đến lợi ích của phụ nữ, trẻ em, người yếu thế.',
    applicationForYouth:
      'Tôn trọng phụ nữ trong mọi hoàn cảnh, chia sẻ việc nhà, bảo vệ và tôn trọng những phụ nữ đang cố gắng vươn lên trong cuộc sống.',
    applicationForCitizen:
      'Tạo môi trường gia đình văn minh, bình đẳng trong quyền lợi và nghĩa vụ; hỗ trợ phụ nữ nghèo, góa chồng, trẻ em mồ côi trong khu phố.',
    readingTime: '3 phút',
    tags: ['Phụ nữ', 'Bình đẳng', 'Kháng chiến', 'Truyền thống'],
    imageUrl: '/assets/hcm-space/bac-voi-thieu-nhi-card.jpg',
  },
  {
    id: 'gen_story_103',
    title: 'Cùng thanh niên xung phong "không chiến đấu vì danh lợi"',
    subtitle: 'Ngọn lửa xung phong thời chiến tranh ấp áp trong lòng người trẻ',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['YOUTH', 'CADRE', 'CITIZEN'],
    yearPeriod: '1955 – 1965',
    location: 'Khắp các tỉnh miền Bắc và Nam bộ',
    witnessOrSource: 'Hồ Chí Minh Toàn tập & báo Nhân dân đương thời',
    goldenQuote: 'Tuổi trẻ là mùa xuân của dân tộc, thanh niên là lực lượng xung phong trong công cuộc xây dựng và bảo vệ Tổ quốc!',
    content:
      'Sau khi miền Bắc được giải phóng, Bác dành cho thanh niên xung phong tình cảm riêng — một thế hệ trẻ đang ở tuổi vàng, cần được dẫn dắt và đào tạo để sẵn sàng chiến đấu cho xã hội mới.\n' +
      'Trong nhiều buổi gặp thanh niên xung phong, Bác đích thân trò chuyện, hỏi han, động viên:\n' +
      '- Các cháu được giao nhiệm vụ xung phong đi phát triển kinh tế, mở rộng rừng, cải tạo đất nông nghiệp — đây là cách trẻ hóa nhân lực cho sự nghiệp chung. Nhưng trước hết, phải giữ tinh thần cách mạng, không chạy theo lối sống phồn vinh, kiêu căng, ích kỷ.\n' +
      'Bác luôn nhấn mạnh:\n' +
      '- Người thanh niên xung phong phải là người đứng đầu trong khắc khổ, vượt lên khó khăn. Các cháu đừng nghĩ đến danh lợi cá nhân mà hãy nghĩ đến dân tộc, đến tương lai, đến sự nghiệp cách mạng của cha ông.\n' +
      'Khi nói về thanh niên, Bác luôn tràn đầy hy vọng:\n' +
      '- Trẻ trung là sức sống, là mùa xuân của dân tộc. Người trẻ giỏi thì đất nước cũng giỏi. Người trẻ dám nghĩ dám làm thì đất nước vươn lên. Các cháu phải là thanh niên xung phong mẫu mực, dám vác vác công việc khó khăn nhất, làm gương cho thế hệ sau.',
    mainLesson:
      'Thanh niên là lực lượng xung phong — không phải vì lực lượng mà vì tinh thần xung phong không mệt mỏi, dám nghĩ dám làm. Tinh thần đó chỉ có thể giữ vững khi mình đặt mình vào quần thể, vào cộng đồng.',
    applicationForCadre:
      'Cán bộ cần tạo môi trường thuận lợi cho thanh niên được rèn luyện, được giao nhiệm vụ quan trọng; tránh ôm việc độc quyền, tránh coi thanh niên là "người đi giúp" mà phải là "người cùng xây dựng".',
    applicationForYouth:
      'Xung phong trong học tập, trong các hoạt động tình nguyện, trong công tác xã hội; không trốn tránh trách nhiệm, không chạy theo lối sống chạy trốn, cờ bạc, ma túy.',
    applicationForCitizen:
      'Tôn trọng, ủng hộ thanh niên trong các hoạt động cộng đồng, coi thanh niên là chỗ dựa cho đất nước, không vội vã phán xét khi họ có sơ hở.',
    readingTime: '4 phút',
    tags: ['Thanh niên', 'Xung phong', 'Mùa xuân dân tộc', 'Xây dựng'],
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
  },
  {
    id: 'gen_story_104',
    title: 'Thăm đơn vị bộ đội ngoài mặt trận trước giờ giao chiến',
    subtitle: 'Bác không ngại gian khổ để an ủi, động viên những người lính đang trên biên giới lửa',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['CADRE', 'CITIZEN', 'YOUTH'],
    yearPeriod: '1950 – 1969',
    location: 'Các chiến khu Việt Bắc, biên giới Bắc Bộ và Nam bộ',
    witnessOrSource: 'Hồi ký Đại tướng Võ Nguyên Giáp & Đại tướng Nguyễn Chí Thanh',
    goldenQuote: 'Bộ đội ta anh hùng, dân quân ta anh hùng! Một dân tộc anh hùng của anh hùng!',
    content:
      'Dù bận rộn với công việc hành chính cao cấp, Bác vẫn dành những lần thăm đơn vị bộ đội trong chiến dịch, giữa những tháng ngày khốc liệt của cuộc kháng chiến. Bác không đi xa, nhưng mỗi lần đến lại mang theo ý nghĩa to lớn.\n' +
      'Trong một chuyến thăm đơn vị quân đội đang đứng trước mặt trận lớn, Bác không ngồi trong băng ghế danh dự mà đến tận doanh trại lính, gặp từng tiểu đội, từng chiến sĩ trẻ. Bác đi dọc hàng ngũ, nắm tay, hỏi:\n' +
      '- Các chú chiến sĩ khỏe không? Ăn uống có đầy đủ không? Quân trang, quân hàm, vũ khí đầy đủ không? Các chú phải giữ vững sức khỏe để chiến đấu hiệu quả.\n' +
      'Những người lính từ khắp nơi tụ tập, nghe giọng nói hiền từ mà sâu sắc của Bác, cảm động rơi lệ. Bác lại nói:\n' +
      '- Chiến tranh giành độc lập tự do là chiến tranh của chính nghĩa. Chúng ta không sợ gian khổ, không sợ hy sinh vì mỗi người dân đều chờ đợi ngày giải phóng. Cả dân tộc là anh hùng — một dân tộc anh hùng của anh hùng!\n' +
      'Sau buổi gặp gỡ, Bác lại gặp những đồng chí chỉ huy, nhắc:\n' +
      '- Các anh chỉ huy phải biết thương quân, biết lo cho người lính. Người lính trẻ phải được chăm sóc kỹ, ăn uống đầy đủ, có chỗ ở tử tế. Ai cũng là con của Tổ quốc, cũng là con của đồng chí. Khi nào các chú đã chăm sóc được thì mình mới nói đến chuyện làm anh hùng.',
    mainLesson:
      'Chỉ huy quân đội không phải là người ngồi trên cao, mà là người thấu hiểu nỗi nhọc nhằn của người lính. Lòng yêu thương chiến sĩ chỉ có giá trị khi thể hiện trong hành động cụ thể: chăm lo cho từng người lính.',
    applicationForCadre:
      'Cán bộ quản lý phải thường xuyên gặp gỡ, thăm hỏi cơ sở, đặc biệt là các đơn vị đóng quân, trường học, trạm y tế; không để cán bộ công nhân viên bị bỏ rơi sau lưng.',
    applicationForYouth:
      'Làm quen, tôn trọng các anh chị em trong lực lượng vũ trang nhân dân; ủng hộ, khích lệ các gia đình có người thân công tác xa, chiến đấu.',
    applicationForCitizen:
      'Tham gia các phong trào đền ơn đáp nghĩa, chăm sóc gia đình bộ đội; tôn trọng, kính trọng những người đã cống hiến cho quân đội và quốc phòng.',
    readingTime: '4 phút',
    tags: ['Bộ đội', 'Mặt trận', 'Chiến sĩ', 'An ủi', 'Võ Nguyên Giáp'],
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
  },
  {
    id: 'gen_story_105',
    title: 'Nhận thư và quà của trẻ em nghèo mà không quên đứa con của mình',
    subtitle: 'Đọc từng lá thư, chia từng gói quà, để trẻ em nghèo cảm nhận được yêu thương của đất nước',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'YOUTH', 'CITIZEN'],
    yearPeriod: '1955 – 1969',
    location: 'Phủ Chủ tịch; các trường học vùng cao, miền núi',
    witnessOrSource: 'Hồi ký đồng chí Vũ Kỳ & báo Nhân dân',
    goldenQuote: 'Bác có thư của các cháu, Bác đọc hàng ngày. Các cháu là người bạn thân yêu của Bác!',
    content:
      'Tại Phủ Chủ tịch, Bác Hồ có thói quen đọc thư từ và thư gửi của trẻ em từ khắp nơi trong nước và trên thế giới. Thư của các cháu học sinh — từ những đứa trẻ miền núi viết bằng chữ nắn chữ tỉa đến các bức thư do tổ chức trẻ em gửi — đều được Bác giữ kỹ và đọc đi đọc lại.\n' +
      'Bác thường lưu giữ quà từ trẻ em: những bức tranh, những con diều giấy, những đồ chơi thủ công tinh xảo. Nhưng điều khiến người ta ngạc nhiên là Bác vẫn tự tay gửi thư trả lời — dù bận đến mức phải thức đêm — cho từng đứa trẻ, khích lệ chúng học giỏi, ngoan ngoãn.\n' +
      'Một lần, các đồng chí phục vụ đề nghị giảm bớt việc nhận thư để Bác đỡ mệt, Bác đáp:\n' +
      '- Không được, các cháu viết cho mình thì mình phải trả lời. Một người làm cha mẹ mà để các con buồn, để các con nghĩ mình không quan tâm thì mình là người cha có lỗi! Bác không chỉ là người đứng đầu mà là người bạn của trẻ em.\n' +
      'Trong buổi gặp gỡ với trẻ em miền núi, Bác nói:\n' +
      '- Các cháu nhỏ ở vùng cao đang cần sách vở, quần áo, đồ chơi. Mình phải giúp đỡ các cháu để các cháu được học hành tốt, để mai này lớn lên làm cán bộ xây dựng đất nước. Ai đã thiếu ăn thiếu mặc, mình phải chia sẻ với họ để ai cũng được hạnh phúc.',
    mainLesson:
      'Bác coi trẻ em là người bạn thân yêu, là tương lai của dân tộc. Mỗi lá thư, mỗi món quà từ trẻ em đều là một lời nhắn — và Bác trả lời từng lá thư bằng hành động cụ thể, không để ai cảm thấy bị lãng quên.',
    applicationForCadre:
      'Cán bộ phải chủ động giao lưu với học sinh, sinh viên trong khu vực quản lý; giữ liên lạc với các em có hoàn cảnh đặc biệt khó khăn, không để các em cảm thấy bị bỏ rơi.',
    applicationForYouth:
      'Viết thư cho các em nhỏ, tổ chức các hoạt động tình nguyện giúp trẻ em; tôn trọng, lắng nghe ý kiến của trẻ em — chúng là tương lai của đất nước.',
    applicationForCitizen:
      'Tham gia các phong trào "Vì em vui học tập", hỗ trợ trẻ em nghèo, khuyến khích các em có hoàn cảnh khó khăn không bỏ học.',
    readingTime: '3 phút',
    tags: ['Trẻ em', 'Thư từ', 'Miền núi', 'Tương lai', 'Động viên'],
    imageUrl: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
  },
  {
    id: 'gen_story_106',
    title: '"Anh em như ruột thịt" — Bác với đồng bào dân tộc thiểu số',
    subtitle: 'Giải quyết vấn đề dân tộc không phải bằng khẩu hiệu mà bằng tình cảm ruột thịt',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['CADRE', 'CITIZEN', 'ALL'],
    yearPeriod: '1945 – 1969',
    location: 'Các vùng dân tộc thiểu số miền Bắc, Tây Bắc, Tây Nguyên',
    witnessOrSource: 'Hồ Chí Minh Toàn tập (15 tập) & Lịch sử Đảng Cộng sản Việt Nam',
    goldenQuote: 'Anh em như ruột thịt! Mình phải yêu quý nhau, giúp đỡ nhau, không phân biệt dân tộc này dân tộc kia!',
    content:
      'Từ khi trở thành Chủ tịch nước, Bác luôn coi trọng đồng bào dân tộc thiểu số như một phần không thể tách rời của đại gia đình dân tộc Việt Nam. Bác không dùng từ ngữ xa cách, không phân biệt chủng tộc, mà luôn gọi "anh em như ruột thịt".\n' +
      'Trong các buổi gặp gỡ với đại biểu các dân tộc, Bác nhấn mạnh:\n' +
      '- Các dân tộc chúng ta sống chung trên một đất nước, có chung một Tổ quốc. Anh em dân tộc Kinh, Thái, Mường, H\'Mông, Dao... đều là con của Tổ quốc, đều là anh em ruột thịt. Mình phải đoàn kết, giúp đỡ nhau, cùng xây dựng đất nước phồn vinh.\n' +
      'Bác cũng đặc biệt quan tâm đến việc đào tạo cán bộ dân tộc, khuyến khích các em học sinh dân tộc thiểu số đi học:\n' +
      '- Các cháu là những người có vai trò quan trọng trong việc xây dựng quê hương, bảo vệ biên giới. Mình phải chăm sóc, giúp đỡ các cháu học tập tốt, lớn lên trở thành cán bộ dân tộc có đủ năng lực.\n' +
      'Chính vì tinh thần "anh em như ruột thịt" mà Bác đã đặt nền móng cho chính sách dân tộc đoàn kết, tôn trọng và phát huy truyền thống tốt đẹp của các dân tộc anh em trên đất nước Việt Nam.',
    mainLesson:
      'Đoàn kết dân tộc không phải là khẩu hiệu mà là nhận thức sâu sắc: các dân tộc là anh em ruột thịt, cùng chung vận mệnh trong một Tổ quốc. Mọi chính sách phải xuất phát từ tình cảm này.',
    applicationForCadre:
      'Cán bộ phải nắm vững chính sách dân tộc, tôn trọng phong tục tập quán, ngôn ngữ của các dân tộc thiểu số; không áp đặt văn hóa đại số, không kỳ thị, không phân biệt đối xử.',
    applicationForYouth:
      'Học tập, giao lưu với các bạn dân tộc khác; tôn trọng văn hóa, ngôn ngữ, phong tục của họ; không nói đùa, không kỳ thị về ngoại hình, ngôn ngữ.',
    applicationForCitizen:
      'Sống hòa thuận với các dân tộc anh em, tham gia các hoạt động giao lưu văn hóa; khi có thiên tai, dịch bệnh, giúp đỡ không phân biệt dân tộc.',
    readingTime: '3 phút',
    tags: ['Dân tộc', 'Đoàn kết', 'Anh em ruột thịt', 'Chính sách dân tộc'],
    imageUrl: '/assets/hcm-space/hoasen.png',
  },
  {
    id: 'gen_story_107',
    title: 'Bác với người Việt Nam ở nước ngoài — "những người bạn thân thiết"',
    subtitle: 'Những lá thư từ Paris, những lời nhắn từ xa xôi, đều được Bác trân trọng như thư nhà',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1945 – 1969',
    location: 'Phủ Chủ tịch; các đoàn thể, cộng đồng người Việt ở Pháp, Trung Quốc, Liên Xô',
    witnessOrSource: 'Hồ Chí Minh Toàn tập & báo chí quốc tế đương thời',
    goldenQuote: 'Đồng bào ta ở nước ngoài cũng là một bộ phận của dân tộc, họ là những người bạn thân thiết của mình!',
    content:
      'Từ những năm 1920 khi còn là Nguyễn Ái Quốc ở Paris, Bác đã hiểu sâu sắc vai trò của kiều bào Việt Nam ở nước ngoài trong sự nghiệp giải phóng dân tộc. Sau khi làm Chủ tịch, Bác vẫn luôn giữ liên lạc chặt chẽ với các đoàn thể, các cá nhân người Việt tại Pháp, Trung Quốc, Liên Xô và nhiều nước khác.\n' +
      'Bác thường nhận thư từ các kiều bào gửi về, đọc kỹ từng lá, trả lời chân thành. Trong các buổi gặp gỡ với đại diện cộng đồng Việt kiều, Bác nói:\n' +
      '- Các anh chị em ở nước ngoài tuy xa quê hương nhưng luôn hướng về Tổ quốc. Họ là những người bạn thân thiết, là những chiến sĩ cách mạng ở phương xa. Mình phải cảm ơn họ, động viên họ tiếp tục ủng hộ sự nghiệp giải phóng và xây dựng đất nước.\n' +
      'Bác cũng đặc biệt quan tâm đến việc đào tạo cán bộ từ cộng đồng kiều bào:\n' +
      '- Các thanh niên Việt kiều có năng lực, có trình độ nên trở về cống hiến cho đất nước. Họ hiểu biết nhiều về khoa học kỹ thuật, về kinh nghiệm quản lý — đó là những người cán bộ quý giá cho sự nghiệp xây dựng chủ nghĩa xã hội.\n' +
      'Những lá thư, những tấm lòng hướng về quê hương của kiều bào đã được Bác đón nhận như những luồng gió mát, nhắc nhở rằng dân tộc Việt Nam không chỉ sống trong biên giới mà còn sống trong tim của hàng triệu người con xa xứ.',
    mainLesson:
      'Kiều bào là một bộ phận không thể tách rời của dân tộc. Yêu nước không chỉ là sống trong nước mà còn là giữ gìn bản sắc, đóng góp cho Tổ quốc từ bất cứ nơi nào trên thế giới.',
    applicationForCadre:
      'Cán bộ phải có chính sách rõ ràng với kiều bào, tạo điều kiện thuận lợi cho họ đóng góp, đầu tư, chuyển giao công nghệ; không kỳ thị, không phân biệt đối xử với người Việt ở nước ngoài.',
    applicationForYouth:
      'Tự hào về bản sắc dân tộc, tích cực học tập và đóng góp cho đất nước dù ở trong hay ngoài nước; không quên cội nguồn, không xa rời quê hương.',
    applicationForCitizen:
      'Tôn trọng, hỗ trợ kiều bào khi họ về nước, tham gia các hoạt động giao lưu văn hóa với cộng đồng Việt kiều.',
    readingTime: '3 phút',
    tags: ['Kiều bào', 'Người Việt nước ngoài', 'Đoàn kết', 'Tổ quốc'],
    imageUrl: '/assets/hcm-space/quoc-te.jpg',
  },
  {
    id: 'gen_story_108',
    title: 'Với các nhà thơ, nhạc sĩ — "văn nghệ là vũ khí tư tưởng"',
    subtitle: 'Bác trò chuyện như người bạn, không phải như lãnh đạo, với những nghệ sĩ cách mạng',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1945 – 1969',
    location: 'Hà Nội; các hội nghị văn nghệ, các buổi gặp gỡ với nghệ sĩ',
    witnessOrSource: 'Hồ Chí Minh Toàn tập & hồi ký nghệ sĩ cách mạng',
    goldenQuote: 'Văn nghệ là vũ khí tư tưởng, tác phẩm văn nghệ hay là vũ khí sắc bén trong đấu tranh cách mạng!',
    content:
      'Bác luôn coi văn nghệ là một mặt trận quan trọng của cách mạng — không chỉ là giải trí mà là vũ khí tư tưởng, là tiếng nói của nhân dân, của dân tộc. Với các nhà thơ, nhạc sĩ, họa sĩ, Bác luôn đến gần như một người bạn, một người đồng chí.\n' +
      'Trong buổi gặp gỡ với các nghệ sĩ, Bác thường hỏi han về sáng tác, về đời sống, về những khó khăn trong công việc. Bác nói:\n' +
      '- Các anh chị là những chiến sĩ trên mặt trận văn hóa. Tác phẩm của mình phải phục vụ nhân dân, phải nói lên tiếng nói của quần chúng, của những người lao động bình thường. Nghệ thuật không phải là cái gì xa vời, mà là thứ mà mọi người đều hiểu, đều cảm nhận được.\n' +
      'Bác cũng động viên các nghệ sĩ trẻ:\n' +
      '- Nghệ sĩ trẻ phải học tập tinh thần cách mạng, phải hiểu rõ nhiệm vụ của mình là xây dựng một nền văn nghệ mới, một nền văn nghệ phục vụ nhân dân, phản ánh đời sống thật, nói lên những khát vọng chân chính của nhân dân.\n' +
      'Với nhà thơ, nhạc sĩ, Bác luôn là người lắng nghe chân thành, là người động viên đầy cảm hứng. Chính nhờ đó mà nhiều tác phẩm văn nghệ kinh điển đã ra đời trong thời kỳ này — từ những bài thơ ca ngợi Tổ quốc đến những bản nhạc vang vọng khắp đất nước.',
    mainLesson:
      'Văn nghệ cách mạng không phải là nghệ thuật vì nghệ thuật mà là nghệ thuật vì nhân dân, vì Tổ quốc. Nghệ sĩ là chiến sĩ trên mặt trận tư tưởng — họ phải hiểu sứ mệnh của mình và sống vì lý tưởng đó.',
    applicationForCadre:
      'Cán bộ phải hiểu và ủng hộ văn nghệ cách mạng, không xem nhẹ vai trò của văn hóa trong xây dựng đất nước; tạo điều kiện cho các nghệ sĩ sáng tác, biểu diễn.',
    applicationForYouth:
      'Tích cực tham gia các hoạt động văn nghệ, đọc sách, nghe nhạc; hiểu rõ vai trò của văn hóa trong đời sống, không chạy theo văn hóa lai căng, suy đồi.',
    applicationForCitizen:
      'Ủng hộ, thưởng thức các tác phẩm văn nghệ cách mạng, tham gia các hoạt động văn hóa cộng đồng; giữ gìn và phát huy truyền thống văn hóa dân tộc.',
    readingTime: '3 phút',
    tags: ['Văn nghệ', 'Nhà thơ', 'Nhạc sĩ', 'Văn hóa', 'Cách mạng'],
    imageUrl: '/assets/hcm-space/card-tac-pham.jpg',
  },
  {
    id: 'gen_story_109',
    title: 'Gần gũi, khiêm tốn với cán bộ từ cơ sở — không phải kiểu lãnh đạo xa cách',
    subtitle: 'Bác gọi cán bộ cơ sở bằng "anh", "chị", "cháu" — không bao giờ là "ngài", "đồng chí lãnh đạo"',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['CADRE', 'CITIZEN'],
    yearPeriod: '1955 – 1969',
    location: 'Các xã, phường, cơ quan cơ sở trên khắp đất nước',
    witnessOrSource: 'Hồi ký cán bộ cơ sở & báo chí đương thời',
    goldenQuote: 'Mình là người đầy tớ phục vụ nhân dân! Không phải là người lãnh đạo, người cai trị!',
    content:
      'Điều đặc biệt trong phong cách làm việc của Bác là sự gần gũi với cán bộ cơ sở — những người thực sự tiếp xúc hàng ngày với nhân dân. Bác không phân biệt cấp bậc, không dùng những từ ngữ xa cách hay kính cẩn quá mức, mà luôn trò chuyện như người bạn, người đồng chí.\n' +
      'Khi gặp cán bộ xã, phường, Bác thường gọi "anh", "chị", "cháu" một cách tự nhiên. Bác ngồi xuống cạnh họ, nghe họ kể về công việc, về khó khăn, về những thành tích nhỏ bé nhưng ý nghĩa. Bác không bao giờ ngồi trên cao phán xét, mà luôn hỏi:\n' +
      '- Công việc của các anh chị thế nào? Nhân dân có ủng hộ không? Có khó khăn gì cần mình giúp không?\n' +
      'Bác cũng không ngại chia sẻ khó khăn của mình, kể về những năm tháng khổ cực thời kháng chiến:\n' +
      '- Mình cũng từng là người đi làm thuê, từng sống trong cảnh nghèo khó. Nên mình hiểu nỗi khổ của nhân dân, hiểu nỗi vất vả của cán bộ cơ sở. Mình phải gần gũi, phải chia sẻ, phải giúp đỡ nhau.\n' +
      'Chính sự gần gũi, khiêm tốn ấy đã tạo nên mối quan hệ ngang hàng giữa Bác và cán bộ cơ sở — một quan hệ dựa trên sự tôn trọng lẫn nhau, không phải trên quyền lực hay cấp bậc.',
    mainLesson:
      'Lãnh đạo không phải là người đứng trên cao mà là người đi cùng, hiểu cùng, chia sẻ cùng. Sự gần gũi với cán bộ cơ sở là cách duy nhất để thấu hiểu thực tế và xây dựng niềm tin.',
    applicationForCadre:
      'Cán bộ cấp trên phải thường xuyên gặp gỡ cán bộ cơ sở, lắng nghe ý kiến, không áp đặt; tạo môi trường để cán bộ cơ sở dám nói, dám đề xuất, dám phản ánh khó khăn.',
    applicationForYouth:
      'Tôn trọng cán bộ cơ sở, không xem thường người làm việc ở địa phương; học tập tinh thần gần gũi, khiêm tốn, không kiêu căng, không xa cách.',
    applicationForCitizen:
      'Tin tưởng, ủng hộ cán bộ cơ sở; khi có vấn đề cần phản ánh, hãy trực tiếp gặp cán bộ phường, xã thay vì chỉ gửi đơn thư.',
    readingTime: '3 phút',
    tags: ['Cán bộ cơ sở', 'Gần gũi', 'Khiêm tốn', 'Lãnh đạo'],
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
  },
  {
    id: 'gen_story_110',
    title: 'Vui vẻ kể chuyện cười, truyện vui cho mọi người',
    subtitle: 'Bác có khiếu hài hước, biết cách làm dịu không khí căng thẳng bằng tiếng cười',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1955 – 1969',
    location: 'Phủ Chủ tịch; các buổi họp, các chuyến công tác',
    witnessOrSource: 'Hồi ký đồng chí Vũ Kỳ & các nhân chứng lịch sử',
    goldenQuote: 'Cười một tiếng cho vui, đỡ bớt bao nhiêu mệt mỏi!',
    content:
      'Nhiều người tưởng rằng một vị Chủ tịch nước luôn nghiêm trang, lạnh lùng. Nhưng thực tế, Bác Hồ có khiếu hài hước rất đặc biệt — biết cách kể chuyện cười, truyện vui một cách tự nhiên, không gượng ép, để làm dịu không khí căng thẳng sau những giờ làm việc mệt mỏi.\n' +
      'Trong các buổi họp, sau khi nghe báo cáo căng thẳng, Bác thường là người đầu tiên bật cười, kể một câu chuyện vui về dân tộc, về cuộc sống thường ngày. Bác không kể chuyện cười tục tĩu hay ác ý, mà chỉ kể những câu chuyện dí dỏm, thông minh, làm mọi người thấy nhẹ nhàng hơn.\n' +
      'Một lần, khi đang họp với các đồng chí, bầu không khí căng thẳng vì một vấn đề khó khăn, Bác bỗng kể một câu chuyện về một cụ già ở quê, về cách cụ giải quyết vấn đề một cách khôn ngoan mà hài hước. Cả phòng họp đều bật cười, sự căng thẳng tan biến.\n' +
      'Bác cũng thích nghe chuyện cười từ người khác, đôi khi tự mình là người kể chuyện vui nhất. Chính sự hài hước ấy đã giúp Bác tạo ra bầu không khí thân mật, gần gũi trong mọi cuộc gặp gỡ — dù là với cán bộ, với nhân dân, hay với trẻ em.',
    mainLesson:
      'Tiếng cười là liều thuốc giải độc tự nhiên cho tâm hồn. Một người lãnh đạo biết cười, biết làm dịu không khí sẽ tạo ra sự gắn kết, tin tưởng và tinh thần lạc quan trong tập thể.',
    applicationForCadre:
      'Cán bộ nên học cách kể chuyện vui, tạo không khí thoải mái trong các cuộc họp; không nên quá nghiêm khắc, căng thẳng khiến cấp dưới sợ hãi, không dám nói thật.',
    applicationForYouth:
      'Tập kể chuyện vui, truyện cười lành mạnh; không lan truyền những câu chuyện tục tĩu, ác ý, phân biệt đối xử.',
    applicationForCitizen:
      'Giữ tinh thần lạc quan, biết cười trong cuộc sống; không để những khó khăn nhỏ nhặt làm mất đi niềm vui sống.',
    readingTime: '3 phút',
    tags: ['Hài hước', 'Chuyện cười', 'Không khí', 'Tinh thần lạc quan'],
    imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
  },
  {
    id: 'gen_story_111',
    title: 'Bác với người lao động chân tay — "người lao động là anh hùng"',
    subtitle: 'Bác không coi thường công việc chân tay, mà coi đó là nền tảng của mọi thành tựu',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CITIZEN', 'CADRE'],
    yearPeriod: '1950 – 1969',
    location: 'Các xí nghiệp, công trường, nông trường trên khắp đất nước',
    witnessOrSource: 'Hồ Chí Minh Toàn tập & báo Nhân dân',
    goldenQuote: 'Người lao động chân tay chính là những người xây dựng đất nước, họ là những anh hùng thầm lặng!',
    content:
      'Bác luôn dành sự tôn trọng đặc biệt cho những người lao động chân tay — công nhân, nông dân, thợ thủ công. Trong mắt Bác, họ không phải là những người "lao động phổ thông" mà là những anh hùng thầm lặng, là những người trực tiếp tạo ra của cải vật chất cho xã hội.\n' +
      'Khi đến thăm các xí nghiệp, công trường, Bác thường trò chuyện với công nhân, hỏi về điều kiện làm việc, về khó khăn trong sản xuất. Bác nói:\n' +
      '- Các anh chị em công nhân là những người lao động vĩ đại. Mỗi ngày các chú đứng trước máy móc, lội bùn ruộng, làm việc từ sáng đến tối — đó là những ngày tháng cống hiến cho đất nước. Mình phải chăm lo cho các chú, để các chú có điều kiện làm việc tốt hơn, sống tốt hơn.\n' +
      'Với nông dân, Bác càng gần gũi hơn:\n' +
      '- Người nông dân là người sản xuất ra lương thực, là người giữ gìn đất đai, là người bảo vệ quê hương. Họ làm việc một nắng hai sương, không kêu ca, không than vãn. Mình phải học tập tinh thần đó, phải giúp đỡ họ nâng cao đời sống, phải để họ được hưởng thành quả của chính mình.\n' +
      'Bác cũng thường nhắc nhở cán bộ:\n' +
      '- Cán bộ phải đến với người lao động, phải hiểu công việc của họ, phải tôn trọng họ. Người lao động không cần những lời hứa suông, họ cần những hành động cụ thể, những chính sách thiết thực.',
    mainLesson:
      'Người lao động chân tay là trụ cột của xã hội — họ tạo ra mọi của cải, mọi tiện nghi. Tôn trọng họ không phải là nói suông mà là hành động: cải thiện điều kiện làm việc, nâng cao đời sống, ghi nhận công lao.',
    applicationForCadre:
      'Cán bộ phải thường xuyên đến cơ sở, gặp gỡ người lao động; không phán xét, không xem thường công việc chân tay; thiết kế chính sách phải tính đến lợi ích của người lao động.',
    applicationForYouth:
      'Tôn trọng mọi công việc chân tay, không xem thường người làm công việc lao động; tham gia các hoạt động lao động cộng đồng, giúp đỡ người lao động.',
    applicationForCitizen:
      'Tôn trọng, ủng hộ người lao động; khi có thể, giúp đỡ họ trong công việc, trong cuộc sống; không kỳ thị, không xem thường nghề nghiệp.',
    readingTime: '3 phút',
    tags: ['Người lao động', 'Chân tay', 'Công nhân', 'Nông dân', 'Anh hùng'],
    imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
  },
  {
    id: 'gen_story_112',
    title: 'Giữ lời — câu chuyện chữ tín với nhân dân',
    subtitle: 'Bác không bao giờ hứa suông, không bao giờ thất hứa với dân',
    pillar: 'DISCIPLINE_PUNCTUAL',
    pillarTitle: 'Kỷ Luật, Đúng Giờ & Giữ Chữ Tín',
    targetAudiences: ['CADRE', 'CITIZEN', 'ALL'],
    yearPeriod: '1945 – 1969',
    location: 'Khắp các vùng trên đất nước',
    witnessOrSource: 'Hồ Chí Minh Toàn tập & báo chí đương thời',
    goldenQuote: 'Đã hứa với dân thì phải làm cho bằng được! Lời hứa là nợ, phải trả!',
    content:
      'Một trong những đức tính nổi bật nhất của Bác là sự giữ chữ tín — đã nói gì thì làm nấy, đã hứa gì thì giữ nấy. Bác không bao giờ hứa suông, không bao giờ đưa ra những lời hứa mà mình không thể thực hiện.\n' +
      'Khi đến thăm một vùng quê nghèo, Bác thường hỏi han về đời sống, về những khó khăn của nhân dân. Nếu có vấn đề nào có thể giải quyết được, Bác sẽ nói rõ: "Chú sẽ chỉ đạo để giải quyết". Và Bác luôn thực hiện lời hứa đó, dù phải mất nhiều thời gian, dù phải vượt qua nhiều khó khăn.\n' +
      'Một lần, khi đang gặp gỡ với nhân dân, một cụ già hỏi:\n' +
      '- Bác ơi, chú có hứa gì với con không? Con muốn hỏi cho rõ.\n' +
      'Bác đáp:\n' +
      '- Chú đã hứa với con là sẽ xây trường học cho con đi học. Chú đã nói thì chú sẽ làm. Các cháu cứ chờ, chú sẽ chỉ đạo để xây xong trường cho các cháu.\n' +
      'Vài tháng sau, trường học thực sự được xây dựng xong. Cụ già và toàn bộ dân làng đều biết ơn Bác — không chỉ vì ngôi trường mà còn vì Bác đã giữ đúng lời hứa, đã không để dân phải chờ đợi trong thất vọng.\n' +
      'Bác cũng thường nhắc nhở cán bộ:\n' +
      '- Cán bộ phải giữ chữ tín với dân. Đã nói gì thì phải làm nấy. Dân không cần những lời hứa suông, họ cần những hành động cụ thể, những kết quả thiết thực.',
    mainLesson:
      'Chữ tín là nền tảng của mọi mối quan hệ. Một người lãnh đạo giữ lời hứa sẽ tạo ra niềm tin, sự gắn kết và tinh thần trách nhiệm trong cộng đồng.',
    applicationForCadre:
      'Cán bộ phải giữ lời hứa với nhân dân, không hứa suông; khi đã cam kết phải thực hiện đến cùng, dù khó khăn đến đâu. Tránh những lời hứa không thực hiện được.',
    applicationForYouth:
      'Giữ lời hứa với bạn bè, với gia đình, với thầy cô; không thất hứa, không nói suông. Chữ tín là đức tính quan trọng nhất của một con người.',
    applicationForCitizen:
      'Giữ chữ tín trong cuộc sống hàng ngày, trong kinh doanh, trong giao tiếp; không lừa dối, không thất hứa với người khác.',
    readingTime: '3 phút',
    tags: ['Chữ tín', 'Giữ lời', 'Lời hứa', 'Trách nhiệm'],
    imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
  },
  {
    id: 'gen_story_113',
    title: 'Chia sẻ trong khó khăn — cùng đồng đội, cùng đồng bào',
    subtitle: 'Bác không giữ riêng phần tốt cho mình, mà chia sẻ với mọi người trong hoàn cảnh khó khăn',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'CADRE', 'CITIZEN'],
    yearPeriod: '1955 – 1969',
    location: 'Phủ Chủ tịch; các khu vực thiên tai, dịch bệnh',
    witnessOrSource: 'Hồi ký đồng chí Vũ Kỳ & báo Nhân dân',
    goldenQuote: 'Mình có gì thì chia sẻ với dân! Dân có gì thì mình phải biết ơn!',
    content:
      'Bác luôn sống trong tinh thần chia sẻ — không giữ riêng phần tốt cho mình, mà chia sẻ với mọi người trong hoàn cảnh khó khăn. Điều này thể hiện rõ nhất trong những lúc đất nước gặp thiên tai, dịch bệnh, hoặc khi nhân dân gặp khó khăn.\n' +
      'Khi miền Bắc gặp hạn hán, lũ lụt, Bác không ngồi yên mà trực tiếp chỉ đạo, tổ chức cứu trợ. Bác thường nói:\n' +
      '- Mình phải chia sẻ với dân. Dân đang gặp khó khăn thì mình phải giúp. Mình không thể ngồi trong nhà ấm cúng mà nhìn dân chịu khổ.\n' +
      'Trong thời kỳ chiến tranh, Bác cũng chia sẻ với bộ đội, với nhân dân vùng chiến sự. Bác không giữ lại gì cho mình, mà dành mọi nguồn lực cho những người đang hy sinh, đang chiến đấu.\n' +
      'Một lần, khi đang ăn cơm với các đồng chí, Bác thấy một người lính trẻ chỉ có chút cơm nguội, liền bảo:\n' +
      '- Chú ăn ít thôi, để lại cho đồng đội. Mình phải chia sẻ, phải biết nhường nhịn. Ai cũng có hoàn cảnh khó khăn, mình phải giúp đỡ lẫn nhau.\n' +
      'Chính tinh thần chia sẻ ấy đã tạo nên sức mạnh đoàn kết của dân tộc — một dân tộc biết san sẻ, biết giúp đỡ nhau trong mọi hoàn cảnh.',
    mainLesson:
      'Chia sẻ không phải là từ thiện mà là bản năng của con người yêu thương. Khi mọi người cùng chia sẻ, cùng gánh vác, thì không ai phải một mình chịu đựng khó khăn.',
    applicationForCadre:
      'Cán bộ phải có tinh thần chia sẻ, không giữ riêng quyền lợi; khi có nguồn lực, phải phân phối công bằng, ưu tiên những người khó khăn nhất.',
    applicationForYouth:
      'Chia sẻ đồ dùng, thời gian, kiến thức với bạn bè, với những người có hoàn cảnh khó khăn; không ích kỷ, không keo kiệt.',
    applicationForCitizen:
      'Chia sẻ với hàng xóm, với người thân, với những người cần giúp đỡ; tham gia các hoạt động từ thiện, cứu trợ trong cộng đồng.',
    readingTime: '3 phút',
    tags: ['Chia sẻ', 'Khó khăn', 'Đồng đội', 'Đồng bào', 'Đoàn kết'],
    imageUrl: '/assets/hcm-space/bac-tham-gia-dinh-ngheo-dem-giao-thua.jpg',
  },
  {
    id: 'gen_story_114',
    title: 'Bác với thiên nhiên — ngắm hoa, trồng cây, câu cá',
    subtitle: 'Bác yêu thiên nhiên như yêu con người, tìm thấy sự bình yên trong những khoảnh khắc đơn giản',
    pillar: 'COMRADESHIP_HUMANITY',
    pillarTitle: 'Tình Đồng Chí, Nhân Ái & Tự Soi Tự Sửa',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH'],
    yearPeriod: '1955 – 1969',
    location: 'Nhà sàn Bác Hồ; vườn hoa, ao cá trong Phủ Chủ tịch',
    witnessOrSource: 'Hồi ký đồng chí Vũ Kỳ & mô tả về khu vườn Bác Hồ',
    goldenQuote: 'Thiên nhiên là người bạn thân thiết nhất của con người! Yêu thiên nhiên là yêu cuộc sống!',
    content:
      'Dù bận rộn với công việc quốc gia, Bác vẫn dành thời gian cho thiên nhiên — ngắm hoa, trồng cây, câu cá, đi bộ trong vườn. Những khoảnh khắc đơn giản ấy giúp Bác tìm thấy sự bình yên, sự thư thái giữa những áp lực của trách nhiệm cao cả.\n' +
      'Trong khuôn viên Phủ Chủ tịch, Bác tự tay trồng và chăm sóc nhiều loại cây: cây bàng, cây phượng, cây hoa sữa, cây cảnh... Bác thường bảo:\n' +
      '- Trồng cây là trồng cho tương lai. Cây xanh cho bóng mát, cho không khí trong lành, cho sức khỏe con người. Mình phải trồng cây, phải giữ gìn thiên nhiên.\n' +
      'Bác cũng thích câu cá trong ao nhỏ sau nhà sàn. Khi câu, Bác thường ngồi lặng yên, thả câu, ngắm nhìn mặt nước, lắng nghe tiếng chim hót. Bác nói:\n' +
      '- Câu cá không phải là để câu được cá, mà là để thư thái, để tĩnh tâm. Khi mình ngồi yên, mình sẽ thấy mọi thứ rõ ràng hơn, mọi vấn đề sẽ có cách giải quyết.\n' +
      'Bác cũng thích ngắm hoa, đặc biệt là hoa đào, hoa mai, hoa lan. Bác thường ngồi trong vườn, ngắm nhìn những bông hoa nở rộ, cảm nhận sự tươi đẹp của thiên nhiên. Bác nói:\n' +
      '- Hoa nở là vẻ đẹp của cuộc sống. Mình phải biết trân trọng, phải biết yêu thương những gì thiên nhiên ban tặng. Đó là cách mình kết nối với đất trời, với vũ trụ.',
    mainLesson:
      'Thiên nhiên là người bạn thân thiết, là nguồn cảm hứng vô tận. Yêu thiên nhiên, chăm sóc thiên nhiên chính là yêu cuộc sống, yêu đất nước, yêu con người.',
    applicationForCadre:
      'Cán bộ nên dành thời gian cho thiên nhiên, cho vườn cây, cho không gian xanh; không nên chỉ bận rộn với công việc mà quên mất nhu cầu thư giãn, tĩnh tâm.',
    applicationForYouth:
      'Trồng cây, chăm sóc vườn, tham gia các hoạt động bảo vệ môi trường; yêu thiên nhiên, tôn trọng thiên nhiên, không phá hủy, không lãng phí tài nguyên thiên nhiên.',
    applicationForCitizen:
      'Trồng cây, giữ gìn vườn cây trong khu phố; tham gia các hoạt động làm sạch, làm xanh môi trường; yêu thiên nhiên, tôn trọng thiên nhiên.',
    readingTime: '3 phút',
    tags: ['Thiên nhiên', 'Trồng cây', 'Câu cá', 'Bình yên', 'Môi trường'],
    imageUrl: '/assets/hcm-space/bac-trong-cay-card.jpg',
  },
  {
    id: 'gen_story_115',
    title: 'Đọc báo mỗi sáng — thói quen nắm bắt thông tin của người lãnh đạo',
    subtitle: 'Bác không để mình lạc hậu với thời cuộc, luôn cập nhật thông tin từ mọi nguồn',
    pillar: 'DISCIPLINE_PUNCTUAL',
    pillarTitle: 'Kỷ Luật, Đúng Giờ & Giữ Chữ Tín',
    targetAudiences: ['CADRE', 'CITIZEN'],
    yearPeriod: '1955 – 1969',
    location: 'Phủ Chủ tịch; trên đường đi công tác',
    witnessOrSource: 'Hồi ký đồng chí Vũ Kỳ & báo Nhân dân',
    goldenQuote: 'Muốn lãnh đạo đất nước thì phải biết đất nước đang có gì, đang cần gì! Đọc báo là cách nhanh nhất để nắm bắt thông tin!',
    content:
      'Bác có thói quen đọc báo mỗi sáng — không chỉ là đọc cho biết mà là đọc để nắm bắt thông tin, để hiểu tình hình đất nước, để biết nhân dân đang nghĩ gì, đang cần gì. Đây là một thói quen đơn giản nhưng vô cùng quan trọng đối với một người lãnh đạo.\n' +
      'Bác thường đọc nhiều loại báo: báo Nhân dân, báo Quân đội nhân dân, các báo địa phương, thậm chí cả báo nước ngoài. Bác đọc kỹ, đánh dấu những bài viết quan trọng, ghi chú những vấn đề cần quan tâm.\n' +
      'Khi đọc báo, Bác thường đặt câu hỏi:\n' +
      '- Bài này nói về vấn đề gì? Vấn đề đó có ảnh hưởng đến nhân dân không? Mình có thể làm gì để giải quyết?\n' +
      'Bác cũng thường hỏi các đồng chí phụ trách:\n' +
      '- Bài báo này nói về nạn đói kém ở miền núi, các anh đã có biện pháp gì chưa? Bài này nói về phong trào xây dựng nông thôn mới, các anh có đang triển khai không?\n' +
      'Chính nhờ thói quen đọc báo mỗi sáng mà Bác luôn nắm bắt được tình hình thực tế, không để mình lạc hậu với thời cuộc. Bác không chỉ đọc báo mà còn dùng thông tin từ báo chí để ra quyết định, để chỉ đạo công việc.',
    mainLesson:
      'Người lãnh đạo phải luôn cập nhật thông tin, không được lạc hậu. Đọc báo, đọc sách, lắng nghe ý kiến nhân dân là cách duy nhất để hiểu thực tế và ra quyết định đúng đắn.',
    applicationForCadre:
      'Cán bộ phải có thói quen đọc báo, đọc sách, cập nhật thông tin mỗi ngày; không nên chỉ dựa vào báo cáo của cấp dưới mà phải tự mình tìm hiểu, tự mình nắm bắt tình hình.',
    applicationForYouth:
      'Đọc báo, đọc sách mỗi ngày; không chỉ đọc tin giải trí mà phải đọc tin thời sự, tin chính trị, tin kinh tế; học cách phân tích, đánh giá thông tin.',
    applicationForCitizen:
      'Đọc báo, đọc sách để cập nhật thông tin, để hiểu biết về đất nước, về thế giới; không tin vào những tin đồn thất thiệt, không chia sẻ tin giả.',
    readingTime: '3 phút',
    tags: ['Đọc báo', 'Thông tin', 'Cập nhật', 'Thời cuộc', 'Lãnh đạo'],
    imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
  },
  {
    id: 'gen_story_116',
    title: '"Năm không" và di chúc về hậu sự giản dị',
    subtitle: 'Bác yêu cầu không đặt tên đường, không dựng tượng, không an táng theo nghi lễ — để dành tài nguyên cho dân',
    pillar: 'THRIFT_INTEGRITY',
    pillarTitle: 'Cần, Kiệm, Liêm, Chính & Tiết Kiệm',
    targetAudiences: ['ALL', 'CADRE', 'CITIZEN'],
    yearPeriod: '1960 – 1969',
    location: 'Hà Nội; khắp các tỉnh thành',
    witnessOrSource: 'Di chúc Hồ Chí Minh (1965) & Hồ Chí Minh Toàn tập',
    goldenQuote: 'Tuyệt đối không đặt tên đường phố theo tên tôi... Không xây tượng đài, không an táng theo nghi lễ lăng tẩm!',
    content:
      'Trong Di chúc năm 1965, Bác Hồ đã để lại những lời căn dặn cuối cùng về hậu sự — một di chúc giản dị đến mức khiến cả thế giới phải suy nghĩ. Bác yêu cầu không đặt tên đường phố theo tên mình, không dựng tượng đài, không an táng theo nghi lễ lăng tẩm.\n' +
      'Bác viết:\n' +
      '- Tuyệt đối không đặt tên đường phố theo tên tôi. Tôi chỉ là một người con của nhân dân, một người con của đất nước. Đường phố phải mang tên những người anh hùng, những người có công với dân tộc, không phải mang tên tôi.\n' +
      '- Không xây tượng đài, không an táng theo nghi lễ lăng tẩm. Mình phải chết giản dị như đã sống giản dị. Tài nguyên đất nước phải dành cho việc xây dựng, cho việc phát triển, không phải để xây những công trình vì một cá nhân.\n' +
      'Bác cũng yêu cầu:\n' +
      '- Khi tôi chết, hãy chôn tôi tại một nơi đơn giản, không cần bia mộ, không cần lăng tẩm. Tốt nhất là hỏa táng, rải tro cốt lên núi đồi, để hòa vào thiên nhiên, vào đất trời.\n' +
      'Những lời căn dặn giản dị ấy thể hiện rõ nhất đức tính tiết kiệm, liêm chính của Bác — không muốn để lại gì cho mình, không muốn chiếm đoạt tài nguyên của dân tộc cho mục đích cá nhân.',
    mainLesson:
      'Sự giản dị trong hậu sự là sự khiêm tốn cao nhất — không muốn để lại tên tuổi, không muốn chiếm đoạt tài nguyên cho mục đích cá nhân. Tài nguyên đất nước phải dành cho việc xây dựng, cho thế hệ tương lai.',
    applicationForCadre:
      'Cán bộ phải sống giản dị, không muốn để lại tài sản, không muốn có tượng đài, không muốn có đường phố mang tên mình; tài nguyên phải dành cho việc phát triển đất nước.',
    applicationForYouth:
      'Học tập tinh thần giản dị, không chạy theo danh lợi, không muốn để lại tên tuổi; tập trung vào việc học tập, vào sự nghiệp xây dựng đất nước.',
    applicationForCitizen:
      'Sống giản dị, không lãng phí, không muốn để lại tài sản lớn; tham gia các hoạt động bảo vệ môi trường, không xây dựng những công trình vì cá nhân.',
    readingTime: '4 phút',
    tags: ['Di chúc', 'Giản dị', 'Tiết kiệm', 'Hậu sự', 'Khiêm tốn'],
    imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
  },
  {
    id: 'gen_story_117',
    title: 'Chùa Hội Khánh — nơi cụ Phó bảng Nguyễn Sinh Sắc từng làm việc',
    subtitle: 'Ngọn đèn hiếu học của cụ Phó bảng soi rọi con đường Bác đi vào lịch sử',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'YOUTH', 'CITIZEN'],
    yearPeriod: 'Cuối thế kỷ XIX – đầu thế kỷ XX',
    location: 'Chùa Hội Khánh, phường Thủ Dầu Một (nay thuộc phường Thủ Dầu Một, TP.HCM)',
    witnessOrSource: 'Lịch sử Đảng bộ Thủ Dầu Một (Tập I-II) & truyền thống địa phương',
    goldenQuote: 'Một gia đình có cụ Phó bảng Nguyễn Sinh Sắc làm việc tại Chùa Hội Khánh — ngọn đèn hiếu học của gia đình này đã soi rọi con đường vĩ đại của Bác Hồ!',
    content:
      'Chùa Hội Khánh nằm giữa lòng vùng đất Thủ Dầu Một, nơi có một gia đình đặc biệt nổi tiếng: cụ Phó bảng Nguyễn Sinh Sắc — cụ nội của Bác Hồ. Cụ Nguyễn Sinh Sắc là một nhà nho uyên bác, từng thi đỗ Phó bảng (hạng thi cao trong khoa cử thời phong kiến), và từng làm việc tại Chùa Hội Khánh như một nơi nghiên cứu, dạy học cho con em địa phương.\n' +
      'Ngọn đèn hiếu học của cụ Phó bảng đã tạo nên một gia đình văn hóa, nơi mà Bác Hồ — Nguyễn Sinh Cung — đã lớn lên trong môi trường học tập nghiêm túc. Dù hoàn cảnh khó khăn, gia đình vẫn cố gắng cho con em đi học, đọc sách, học chữ Hán, tiếp xúc với những tư tưởng mới của thời đại.\n' +
      'Những năm tháng tại Chùa Hội Khánh đã đặt nền móng cho nhân cách của Bác: lòng yêu nước, tinh thần hiếu học, sự khiêm tốn, và quan trọng nhất — nhận thức sâu sắc về số phận dân tộc trong thời kỳ nước mất. Chính từ vùng đất Thủ Dầu Một này, Bác đã bước ra con đường cách mạng vĩ đại.\n' +
      'Hôm nay, Chùa Hội Khánh vẫn là một điểm di tích quan trọng của phường Thủ Dầu Một, nhắc nhở người dân về truyền thống hiếu học, về gia đình đã sinh ra một trong những người con vĩ đại nhất của dân tộc.',
    mainLesson:
      'Hiếu học là nền tảng của mọi thành công. Gia đình có truyền thống học tập sẽ tạo ra những con người có ích cho xã hội. Đất Thủ Dầu Một đã sinh ra cụ Phó bảng, và từ đó sinh ra Bác Hồ — một minh chứng cho sức mạnh của giáo dục.',
    applicationForCadre:
      'Cán bộ phải trân trọng truyền thống hiếu học của địa phương, duy trì và phát triển các cơ sở giáo dục, các hoạt động văn hóa học tập trong phường.',
    applicationForYouth:
      'Học tập tinh thần hiếu học của cụ Phó bảng Nguyễn Sinh Sắc; chăm chỉ học tập, đọc sách, trau dồi kiến thức để trở thành người có ích cho đất nước.',
    applicationForCitizen:
      'Tôn trọng, giữ gìn truyền thống hiếu học của địa phương; tham gia các hoạt động văn hóa, học tập cộng đồng; khuyến khích con em học tập chăm chỉ.',
    readingTime: '4 phút',
    tags: ['Chùa Hội Khánh', 'Phó bảng', 'Nguyễn Sinh Sắc', 'Hiếu học', 'Thủ Dầu Một'],
    imageUrl: '/assets/hcm-space/logo-phuong-thu-dau-mot.png',
  },
  {
    id: 'gen_story_118',
    title: 'Chi bộ Lò Chén Phú Cường 1936 — Đảng bám rễ trong thợ lò gốm',
    subtitle: 'Những người thợ lò gốm đã trở thành những người lính đầu tiên của cách mạng',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE', 'CITIZEN'],
    yearPeriod: 'Năm 1936',
    location: 'Lò Chén Phú Cường, phường Phú Cường (nay thuộc phường Thủ Dầu Một, TP.HCM)',
    witnessOrSource: 'Lịch sử Đảng bộ Thủ Dầu Một (Tập I-II) & tài liệu đảng bộ địa phương',
    goldenQuote: 'Người thợ lò gốm là những người lao động chân tay — họ là những người đầu tiên đứng lên chống lại ách thống trị của thực dân, phong kiến!',
    content:
      'Năm 1936, tại khu vực Lò Chén Phú Cường — nơi tập trung đông đảo thợ lò gốm — chi bộ đầu tiên của Đảng Cộng sản Việt Nam tại Thủ Dầu Một đã được thành lập. Đây là một sự kiện lịch sử quan trọng, đánh dấu bước ngoặt trong phong trào cách mạng tại vùng đất này.\n' +
      'Những người thợ lò gốm vốn là những người lao động chân tay, sống trong điều kiện khó khăn, bị bóc lột nặng nề bởi chủ lò và thực dân. Họ không có đất đai, không có tài sản, chỉ có đôi tay và sức lao động. Chính vì vậy, khi được giác ngộ cách mạng, họ đã trở thành những người lính đầu tiên, những người chiến đấu kiên cường nhất.\n' +
      'Chi bộ Lò Chén Phú Cường đã tổ chức các hoạt động tuyên truyền, giác ngộ, phát triển đảng viên, tổ chức công đoàn, đấu tranh đòi quyền lợi cho người lao động. Họ đã tổ chức các cuộc đình công, biểu tình, đấu tranh chống lại sự bóc lột của chủ lò và thực dân.\n' +
      'Những người thợ lò gốm đã chứng minh rằng người lao động chân tay không phải là những người yếu đuối, mà là những người có sức mạnh to lớn khi được giác ngộ, được tổ chức. Họ đã trở thành những người tiên phong trong phong trào cách mạng tại Thủ Dầu Một.',
    mainLesson:
      'Người lao động chân tay là lực lượng cách mạng mạnh mẽ nhất — họ có kinh nghiệm đấu tranh, có ý chí kiên cường, và khi được giác ngộ, họ sẽ trở thành những người chiến đấu hiệu quả nhất.',
    applicationForCadre:
      'Cán bộ phải trân trọng, ghi nhận công lao của những người lao động chân tay trong lịch sử cách mạng địa phương; duy trì tinh thần đấu tranh của họ trong công tác hiện nay.',
    applicationForYouth:
      'Học tập tinh thần đấu tranh của những người thợ lò gốm; tôn trọng người lao động chân tay, không xem thường công việc của họ.',
    applicationForCitizen:
      'Tôn trọng, ủng hộ người lao động chân tay; tham gia các hoạt động bảo vệ quyền lợi của người lao động; không kỳ thị, không phân biệt đối xử.',
    readingTime: '4 phút',
    tags: ['Lò Chén', 'Phú Cường', 'Thợ gốm', 'Đảng', 'Cách mạng'],
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
  },
  {
    id: 'gen_story_119',
    title: 'Giành chính quyền 25/8/1945 tại Nhà việc Phú Cường — 5 vạn đồng bào',
    subtitle: 'Ngày Tổng khởi nghĩa thành công, 5 vạn đồng bào Thủ Dầu Một đã đứng lên giành chính quyền',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE', 'CITIZEN'],
    yearPeriod: 'Ngày 25/8/1945',
    location: 'Nhà việc Phú Cường, phường Phú Cường (nay thuộc phường Thủ Dầu Một, TP.HCM)',
    witnessOrSource: 'Lịch sử Đảng bộ Thủ Dầu Một (Tập I-II) & Lịch sử cách mạng Việt Nam',
    goldenQuote: 'Ngày 25 tháng 8 năm 1945, 5 vạn đồng bào Thủ Dầu Một đã đứng lên giành chính quyền — đây là minh chứng cho sức mạnh của nhân dân!',
    content:
      'Ngày 25 tháng 8 năm 1945, khi Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Hà Nội, tại Thủ Dầu Một, 5 vạn đồng bào đã đứng lên giành chính quyền tại Nhà việc Phú Cường. Đây là một sự kiện lịch sử quan trọng, đánh dấu sự tham gia tích cực của nhân dân Thủ Dầu Một trong Cách mạng Tháng Tám.\n' +
      'Những người dân từ mọi tầng lớp — công nhân, nông dân, thợ thủ công, học sinh, sinh viên, phụ nữ — đều tham gia vào cuộc tổng khởi nghĩa. Họ đã chiếm giữ Nhà việc Phú Cường, nơi là trung tâm hành chính của thực dân Pháp và tay sai, và tuyên bố thành lập chính quyền cách mạng.\n' +
      'Sự kiện này đã chứng minh rằng cách mạng không chỉ là của một nhóm người nhỏ mà là của toàn thể nhân dân. 5 vạn đồng bào đứng lên cùng một lúc, cùng một mục tiêu — đó là sức mạnh to lớn của quần chúng nhân dân.\n' +
      'Ngày 25/8/1945 tại Thủ Dầu Một đã trở thành một phần của lịch sử cách mạng Việt Nam — minh chứng cho tinh thần yêu nước, tinh thần đoàn kết, tinh thần đấu tranh kiên cường của nhân dân Thủ Dầu Một.',
    mainLesson:
      'Cách mạng là của nhân dân, do nhân dân, vì nhân dân. Khi toàn thể nhân dân đứng lên cùng một lúc, không gì có thể ngăn cản được sức mạnh của họ.',
    applicationForCadre:
      'Cán bộ phải ghi nhận, trân trọng công lao của nhân dân trong Cách mạng Tháng Tám; duy trì tinh thần đoàn kết, tinh thần đấu tranh của nhân dân trong công tác hiện nay.',
    applicationForYouth:
      'Học tập tinh thần yêu nước, tinh thần đoàn kết của nhân dân Thủ Dầu Một trong Cách mạng Tháng Tám; tôn trọng lịch sử, tự hào về truyền thống cách mạng của địa phương.',
    applicationForCitizen:
      'Ghi nhớ, trân trọng công lao của cha ông trong Cách mạng Tháng Tám; tham gia các hoạt động tưởng nhớ, giáo dục lịch sử cách mạng cho thế hệ trẻ.',
    readingTime: '4 phút',
    tags: ['25/8/1945', 'Nhà việc Phú Cường', 'Tổng khởi nghĩa', 'Cách mạng Tháng Tám'],
    imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
  },
  {
    id: 'gen_story_120',
    title: 'Nhà Truyền Thống Phường Thủ Dầu Một — ngọn đèn truyền thống',
    subtitle: 'Nơi lưu giữ và truyền lại tinh thần cách mạng, tinh thần hiếu học của địa phương',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'YOUTH', 'CITIZEN'],
    yearPeriod: 'Hiện nay',
    location: 'Nhà Truyền Thống Phường Thủ Dầu Một, phường Thủ Dầu Một, TP.HCM',
    witnessOrSource: 'Lịch sử phường Thủ Dầu Một & tài liệu địa phương',
    goldenQuote: 'Nhà Truyền Thống là ngọn đèn soi đường cho thế hệ mai sau — nơi lưu giữ tinh thần cách mạng, tinh thần hiếu học của địa phương!',
    content:
      'Nhà Truyền Thống Phường Thủ Dầu Một là một cơ sở văn hóa quan trọng của địa phương, nơi lưu giữ và truyền lại những giá trị truyền thống, những tinh thần cách mạng, những thành tựu của phường qua các thời kỳ.\n' +
      'Tại Nhà Truyền Thống, người dân có thể tìm hiểu về lịch sử hình thành và phát triển của phường Thủ Dầu Một, về những nhân vật lịch sử như cụ Phó bảng Nguyễn Sinh Sắc, về chi bộ Lò Chén Phú Cường 1936, về ngày giành chính quyền 25/8/1945.\n' +
      'Nhà Truyền Thống cũng là nơi tổ chức các hoạt động văn hóa, học tập, giao lưu cộng đồng. Các buổi sinh hoạt, các buổi gặp gỡ, các hoạt động tưởng nhớ đều được tổ chức tại đây, tạo nên không gian cho người dân giao lưu, học hỏi lẫn nhau.\n' +
      'Đối với thế hệ trẻ, Nhà Truyền Thống là nơi để học tập lịch sử, để hiểu về truyền thống cách mạng của địa phương, để tự hào về những gì cha ông đã để lại. Đó là ngọn đèn truyền thống, soi rọi con đường đi của thế hệ mai sau.',
    mainLesson:
      'Truyền thống là gốc rễ của dân tộc — phải được lưu giữ, phải được truyền lại cho thế hệ mai sau. Nhà Truyền Thống là nơi thực hiện sứ mệnh đó, là ngọn đèn soi đường cho tương lai.',
    applicationForCadre:
      'Cán bộ phải quan tâm, hỗ trợ hoạt động của Nhà Truyền Thống; tổ chức các hoạt động văn hóa, học tập, giáo dục lịch sử cho nhân dân trong phường.',
    applicationForYouth:
      'Tham gia các hoạt động tại Nhà Truyền Thống; học tập lịch sử, tìm hiểu về truyền thống cách mạng của địa phương; tự hào về di sản văn hóa của mình.',
    applicationForCitizen:
      'Tham gia các hoạt động tại Nhà Truyền Thống; đóng góp ý kiến, đề xuất để Nhà Truyền Thống ngày càng phát triển; truyền lại truyền thống cho con cháu.',
    readingTime: '3 phút',
    tags: ['Nhà Truyền Thống', 'Văn hóa', 'Truyền thống', 'Lịch sử địa phương'],
    imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
  },
  {
    id: 'gen_story_121',
    title: 'Khu phố văn hóa — học tập Bác trong sinh hoạt cộng đồng',
    subtitle: 'Học Bác không chỉ trong sách vở mà trong từng hành động nhỏ hằng ngày của cộng đồng',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CITIZEN', 'CADRE'],
    yearPeriod: 'Hiện nay',
    location: 'Các khu phố văn hóa trong phường Thủ Dầu Một',
    witnessOrSource: 'Lịch sử phường Thủ Dầu Một & tài liệu xây dựng nông thôn mới',
    goldenQuote: 'Học Bác không phải là học thuộc lòng mà là học tập và làm theo tấm gương Bác trong từng hành động cụ thể của đời sống cộng đồng!',
    content:
      'Khu phố văn hóa là nơi tập trung các hoạt động cộng đồng, nơi người dân có thể học tập, giao lưu, chia sẻ kinh nghiệm. Tại đây, tinh thần học tập Bác Hồ được hiện thực hóa trong từng hành động nhỏ hằng ngày.\n' +
      'Trong các buổi sinh hoạt khu phố, người dân thường thảo luận về các tấm gương tốt, về những hành động cụ thể để học tập Bác. Họ chia sẻ về cách tiết kiệm, cách giúp đỡ hàng xóm, cách giữ gìn vệ sinh, cách tham gia các hoạt động cộng đồng.\n' +
      'Ví dụ, khi có gia đình gặp khó khăn, các thành viên trong khu phố sẽ tổ chức giúp đỡ — không phải chỉ về tiền bạc mà còn về tinh thần, về thời gian, về sự quan tâm. Đó chính là tinh thần "gần dân, trọng dân, vì dân phục vụ" của Bác được áp dụng trong đời sống thực tế.\n' +
      'Khu phố văn hóa cũng là nơi tổ chức các hoạt động tuyên truyền, giáo dục, giúp người dân hiểu rõ hơn về tư tưởng Bác, về những bài học từ tấm gương Bác. Đây là nơi mọi người cùng học tập, cùng phấn đấu, cùng xây dựng khu phố văn minh, hiện đại.',
    mainLesson:
      'Học Bác là học tập và làm theo tấm gương Bác trong từng hành động cụ thể — không phải học thuộc lòng mà là sống theo những giá trị mà Bác đã để lại. Khu phố văn hóa là nơi hiện thực hóa điều đó.',
    applicationForCadre:
      'Cán bộ phải chủ động tham gia các hoạt động khu phố văn hóa; tổ chức các buổi sinh hoạt, các hoạt động giáo dục để người dân học tập Bác trong đời sống thực tế.',
    applicationForYouth:
      'Tham gia các hoạt động khu phố văn hóa; học tập tinh thần Bác qua các hành động cụ thể; trở thành những người tiên phong trong việc học tập và làm theo Bác.',
    applicationForCitizen:
      'Tham gia các hoạt động khu phố văn hóa; áp dụng những bài học từ Bác trong đời sống hàng ngày; giúp đỡ hàng xóm, tham gia các hoạt động cộng đồng.',
    readingTime: '3 phút',
    tags: ['Khu phố văn hóa', 'Học tập Bác', 'Cộng đồng', 'Sinh hoạt'],
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
  },
  {
    id: 'gen_story_122',
    title: 'Người tốt việc tốt Đất Thủ — nối gót gương Bác hôm nay',
    subtitle: 'Những tấm gương bình dị đang tiếp nối tinh thần Bác trong cuộc sống hiện đại',
    pillar: 'CLOSE_TO_PEOPLE',
    pillarTitle: 'Gần Dân, Trọng Dân, Vì Dân Phục Vụ',
    targetAudiences: ['ALL', 'CADRE', 'YOUTH', 'CITIZEN'],
    yearPeriod: 'Hiện nay',
    location: 'Khắp phường Thủ Dầu Một',
    witnessOrSource: 'Lịch sử phường Thủ Dầu Một & các phong trào "Người tốt việc tốt"',
    goldenQuote: 'Những người tốt việc tốt hôm nay chính là những người đang nối gót gương Bác Hồ — họ là những người làm nên lịch sử trong im lặng!',
    content:
      'Trong phường Thủ Dầu Một, có rất nhiều người tốt việc tốt — những người bình dị nhưng có những hành động cao đẹp, những người đang nối gót gương Bác Hồ trong cuộc sống hiện đại.\n' +
      'Đó có thể là một cụ bà lớn tuổi vẫn hàng ngày quét dọn đường phố, giúp đỡ hàng xóm; một anh công nhân vẫn dành thời gian cuối tuần đi dạy học cho trẻ em nghèo; một chị bán hàng vẫn luôn lắng nghe, giúp đỡ khách hàng khó khăn; một thanh niên vẫn tình nguyện tham gia các hoạt động cộng đồng.\n' +
      'Những người này không có danh hiệu, không có giải thưởng, nhưng họ đang làm những việc mà Bác Hồ đã dạy: tiết kiệm, cần kiệm, liêm chính, gần dân, trọng dân, vì dân phục vụ. Họ đang sống theo tấm gương Bác trong từng hành động nhỏ hằng ngày.\n' +
      'Phong trào "Người tốt việc tốt" tại Thủ Dầu Một đã ghi nhận và vinh danh những tấm gương này. Họ là minh chứng cho thấy tinh thần Bác vẫn sống, vẫn được tiếp nối, vẫn đang phát triển trong từng thế hệ người dân Đất Thủ.',
    mainLesson:
      'Tấm gương Bác không phải là thứ xa vời mà là thứ có thể sống trong từng hành động nhỏ hằng ngày. Người tốt việc tốt chính là những người đang hiện thực hóa tinh thần Bác trong cuộc sống hiện đại.',
    applicationForCadre:
      'Cán bộ phải ghi nhận, vinh danh những người tốt việc tốt trong khu vực quản lý; tạo môi trường để những tấm gương này được lan tỏa, được học tập.',
    applicationForYouth:
      'Học tập tinh thần của những người tốt việc tốt; tham gia các hoạt động cộng đồng, làm những việc tốt cho xã hội; trở thành những người tốt việc tốt của ngày mai.',
    applicationForCitizen:
      'Sống tốt, làm việc tốt; giúp đỡ hàng xóm, tham gia các hoạt động cộng đồng; trở thành những người tốt việc tốt trong khu phố của mình.',
    readingTime: '3 phút',
    tags: ['Người tốt việc tốt', 'Tấm gương', 'Đất Thủ', 'Học tập Bác'],
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
  },
];
