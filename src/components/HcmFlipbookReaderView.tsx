import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  List,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { hcmVoiceService } from '../services/hcmVoiceService';

interface FlipPage {
  pageNumber: number;
  heading: string;
  subtitle?: string;
  imageUrl?: string;
  imageCaption?: string;
  body: string[];
  quote?: string;
  footnote?: string;
}

interface FlipBookItem {
  id: string;
  badge: string;
  year: string;
  title: string;
  subtitle: string;
  coverImage: string;
  coverColor: string;
  source: string;
  pages: FlipPage[];
}

const FLIPBOOK_COLLECTION: FlipBookItem[] = [
  {
    id: 'di-chuc-1969',
    badge: 'BẢO VẬT QUỐC GIA · QĐ 1426/QĐ-TTg',
    year: '1965 – 1969',
    title: 'Bản Di chúc của Chủ tịch Hồ Chí Minh',
    subtitle: 'Tài liệu “Tuyệt đối bí mật” — Cương lĩnh xây dựng Đảng và đất nước sau chiến tranh',
    coverImage: '/assets/hcm-space/di-chuc-1965-handwriting.png',
    coverColor: '#7F1D1D',
    source: 'Hồ Chí Minh Toàn tập, tập 15, NXB Chính trị quốc gia Sự thật, 2011',
    pages: [
      {
        pageNumber: 1,
        heading: 'Hoàn cảnh ra đời Tài liệu “Tuyệt đối bí mật”',
        subtitle: 'Khởi thảo 10/05/1965 — Hoàn chỉnh 19/05/1969',
        imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
        imageCaption: 'Bút tích bản thảo Di chúc của Chủ tịch Hồ Chí Minh (Lưu giữ tại Cục Lưu trữ Văn phòng Trung ương Đảng).',
        body: [
          'Từ dịp sinh nhật lần thứ 75 (tháng 5/1965) đến tháng 5/1969, hằng năm vào trung tuần tháng 5, tại phòng làm việc trên Nhà sàn Phủ Chủ tịch, Bác Hồ lặng lẽ mở phong bì ghi dòng chữ “Tuyệt đối bí mật” để tự tay viết, suy ngẫm và sửa chữa từng chữ trong Bản Di chúc.',
          'Dù chỉ khoảng 1.000 chữ nhưng văn kiện kết tinh trọn vẹn trí tuệ, tâm hồn, đạo đức và tầm nhìn chiến lược vượt thời đại của Người đối với Đảng, với thế hệ trẻ và với Nhân dân Việt Nam.',
        ],
      },
      {
        pageNumber: 2,
        heading: 'Trước hết nói về Đảng — Giữ gìn đoàn kết như con ngươi của mắt mình',
        body: [
          'Mở đầu phần căn dặn về tương lai đất nước, Chủ tịch Hồ Chí Minh đặt vấn đề xây dựng Đảng lên vị trí số một. Người chỉ rõ: “Nhờ đoàn kết chặt chẽ, một lòng một dạ phục vụ giai cấp, phục vụ nhân dân, phục vụ Tổ quốc, cho nên từ ngày thành lập đến nay, Đảng ta đã đoàn kết, tổ chức và lãnh đạo nhân dân ta hăng hái đấu tranh tiến từ thắng lợi này đến thắng lợi khác”.',
          'Trong Đảng phải thực hành dân chủ rộng rãi, thường xuyên và nghiêm chỉnh tự phê bình và phê bình; phải có tình đồng chí thương yêu lẫn nhau.',
        ],
        quote:
          'Đảng ta là một Đảng cầm quyền. Mỗi đảng viên và cán bộ phải thật sự thấm nhuần đạo đức cách mạng, thật sự cần kiệm liêm chính, chí công vô tư. Phải giữ gìn Đảng ta thật trong sạch, phải xứng đáng là người lãnh đạo, là người đầy tớ thật trung thành của nhân dân.',
      },
      {
        pageNumber: 3,
        heading: 'Bồi dưỡng thế hệ cách mạng cho đời sau & Chăm lo Nhân dân lao động',
        imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
        imageCaption: 'Chủ tịch Hồ Chí Minh tại Nhà sàn Phủ Chủ tịch — biểu tượng sống động của đạo đức cần kiệm liêm chính.',
        body: [
          'Về Đoàn viên và Thanh niên: Bác khen ngợi họ hăng hái xung phong, không ngại khó khăn, có chí tiến thủ; căn dặn Đảng cần chăm lo giáo dục đạo đức cách mạng cho họ, đào tạo họ thành những người thừa kế xây dựng chủ nghĩa xã hội vừa “hồng” vừa “chuyên”.',
          'Về Nhân dân lao động: Người đề nghị miễn thuế nông nghiệp 1 năm cho các hợp tác xã sau ngày thắng lợi để đồng bào hỉ hả, mát dạ; chăm sóc chu đáo thương binh, gia đình liệt sĩ, phụ nữ và có kế hoạch thật tốt để phát triển kinh tế – văn hóa nhằm không ngừng nâng cao đời sống Nhân dân.',
        ],
      },
      {
        pageNumber: 4,
        heading: 'Về việc riêng & Điều mong muốn cuối cùng',
        body: [
          'Viết về việc riêng, Bác căn dặn sau khi Người qua đời “chớ nên tổ chức điếu phúng linh đình, để khỏi lãng phí thì giờ và tiền bạc của nhân dân”. Người ước mong hòa bình lập lại sẽ đi khắp hai miền Nam – Bắc chúc mừng đồng bào, cán bộ và chiến sĩ anh hùng.',
          'Bản Di chúc khép lại bằng một khát vọng bất tử — kim chỉ nam cho sự nghiệp đổi mới và xây dựng Thành phố Hồ Chí Minh, Phường Thủ Dầu Một hôm nay.',
        ],
        quote:
          'Điều mong muốn cuối cùng của tôi là: Toàn Đảng, toàn dân ta đoàn kết phấn đấu, xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ và giàu mạnh, và góp phần xứng đáng vào sự nghiệp cách mạng thế giới.',
        footnote: 'Nguồn: Hồ Chí Minh Toàn tập, tập 15 (1969).',
      },
    ],
  },
  {
    id: 'duong-kach-menh-1927',
    badge: 'BẢO VẬT QUỐC GIA · QĐ 1426/QĐ-TTg',
    year: '1927',
    title: 'Tác phẩm “Đường Kách mệnh”',
    subtitle: 'Cẩm nang lý luận cách mạng & 23 điều Tư cách một người cách mệnh',
    coverImage: '/assets/hcm-space/card-tac-pham.jpg',
    coverColor: '#881337',
    source: 'Hồ Chí Minh Toàn tập, tập 2, NXB Chính trị quốc gia Sự thật, 2011',
    pages: [
      {
        pageNumber: 1,
        heading: 'Xuất xứ lịch sử tại Quảng Châu (1927)',
        imageUrl: '/assets/hcm-space/tieusu4-1928.png',
        imageCaption: 'Giai đoạn Nguyễn Ái Quốc mở lớp huấn luyện cán bộ tại Quảng Châu (1925–1927).',
        body: [
          'Đường Kách mệnh là tập hợp các bài giảng của lãnh tụ Nguyễn Ái Quốc tại các lớp huấn luyện chính trị của Hội Việt Nam Cách mạng Thanh niên ở Quảng Châu (1925–1927), do Bộ Tuyên truyền của Hội Liên hiệp các dân tộc bị áp bức ở Á Đông xuất bản đầu năm 1927.',
          'Với văn phong hỏi – đáp giản dị, dễ hiểu, tác phẩm đã trực tiếp truyền bá chủ nghĩa Mác – Lênin vào phong trào công nhân và phong trào yêu nước Việt Nam, chuẩn bị trực tiếp cho sự ra đời của Đảng Cộng sản Việt Nam (03/02/1930).',
        ],
      },
      {
        pageNumber: 2,
        heading: '23 Điều “Tư cách một người cách mệnh”',
        body: [
          'Ngay trang đầu cuốn sách, Nguyễn Ái Quốc đặt đạo đức lên hàng đầu với 3 nhóm 23 điều cụ thể:',
          '• Tự mình phải: Cần kiệm; Hòa mà không tư; Cả quyết sửa lỗi mình; Cẩn thận mà không nhút nhát; Hay hỏi; Nhẫn nại (chịu khó); Hay nghiên cứu, xem xét; Vị công vong tư; Không hiếu danh, không kiêu ngạo; Nói thì phải làm; Giữ chủ nghĩa cho vững; Hy sinh; Ít lòng tham muốn về vật chất; Bí mật.',
          '• Đối người phải: Với từng người thì khoan thứ; Với đoàn thể thì nghiêm; Có lòng bày vẽ cho người; Trực mà không táo bạo; Hay xem xét người.',
          '• Làm việc phải: Xem xét hoàn cảnh kỹ càng; Quyết đoán; Dũng cảm; Phục tùng đoàn thể.',
        ],
      },
      {
        pageNumber: 3,
        heading: 'Đảng có vững cách mệnh mới thành công',
        body: [
          'Phân tích sâu sắc bài học từ Cách mạng Mỹ (1776), Cách mạng Pháp (1789) và Cách mạng Tháng Mười Nga (1917), tác phẩm khẳng định chỉ có Cách mạng Nga là cách mạng đến nơi, đem lại quyền lợi thực sự cho số đông dân chúng.',
          'Tác phẩm nêu rõ lực lượng cách mạng: “Công nông là người chủ cách mệnh... công nông là gốc cách mệnh”, đồng thời khẳng định vai trò quyết định của Đảng tiên phong.',
        ],
        quote:
          'Cách mệnh trước hết phải có gì? Trước hết phải có đảng cách mệnh, để trong thì vận động và tổ chức dân chúng, ngoài thì liên lạc với dân tộc bị áp bức và vô sản giai cấp mọi nơi. Đảng có vững cách mệnh mới thành công, cũng như người cầm lái có vững thuyền mới chạy.',
      },
      {
        pageNumber: 4,
        heading: 'Giá trị đương đại tại cơ sở hôm nay',
        body: [
          'Gần một thế kỷ trôi qua, 23 điều “Tư cách một người cách mệnh” trong Đường Kách mệnh vẫn soi sáng trực tiếp việc thực hiện Quy định 144-QĐ/TW (2024) về chuẩn mực đạo đức cách mạng của cán bộ, đảng viên.',
          'Đặc biệt, tinh thần “Nói thì phải làm”, “Hay nghiên cứu, xem xét”, “Vị công vong tư” là tiêu chí vàng trong xây dựng Không gian Văn hóa Hồ Chí Minh thực chất tại Phường Thủ Dầu Một.',
        ],
        footnote: 'Hiện vật gốc lưu giữ tại Bảo tàng Lịch sử Quốc gia.',
      },
    ],
  },
  {
    id: 'nhat-ky-trong-tu-1943',
    badge: 'BẢO VẬT QUỐC GIA · QĐ 1426/QĐ-TTg',
    year: '1942 – 1943',
    title: 'Ngục trung nhật ký (Nhật ký trong tù)',
    subtitle: '133 bài thơ chữ Hán — Kết tinh chất thép và tinh thần nhân văn cao cả',
    coverImage: '/assets/hcm-space/relic_hang_pac_bo.jpg',
    coverColor: '#1E3A8A',
    source: 'Hồ Chí Minh Toàn tập, tập 3, NXB Chính trị quốc gia Sự thật, 2011',
    pages: [
      {
        pageNumber: 1,
        heading: '133 bài thơ giữa gần 30 nhà lao Quảng Tây',
        imageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
        imageCaption: 'Từ căn cứ địa Pác Bó, Bác sang Trung Quốc liên lạc Đồng minh và bị giam oan hơn 13 tháng (08/1942–09/1943).',
        body: [
          'Tháng 8/1942, với danh nghĩa đại biểu Việt Minh lần đầu mang tên Hồ Chí Minh sang Trung Quốc tranh thủ sự ủng hộ của Đồng minh chống phát xít Nhật, Người bị chính quyền Tưởng Giới Thạch bắt giam vô cớ và giải đi qua gần 30 nhà lao thuộc 13 huyện tỉnh Quảng Tây.',
          'Trong xiềng xích nghiệt ngã, Bác đã sáng tác 133 bài thơ chữ Hán ghi vào một cuốn sổ tay bìa xanh bạc màu — tác phẩm được dịch ra hàng chục thứ tiếng và tôn vinh là kiệt tác nhân văn thế kỷ XX.',
        ],
        quote: 'Thân thể ở trong lao / Tinh thần ở ngoài lao / Muốn nên sự nghiệp lớn / Tinh thần càng phải cao.',
      },
      {
        pageNumber: 2,
        heading: 'Văn chương thép và ánh sáng nhân ái',
        body: [
          'Trong ngục tối, tâm hồn Hồ Chí Minh vẫn rộng mở đón ánh trăng (Vọng nguyệt), nghe tiếng sáo bạn tù, thương cháu bé theo mẹ vào lao, thương người bạn tù chết rét và thương người phu làm đường dãi nắng dầm mưa.',
          'Bài thơ “Nghe tiếng giã gạo” (Văn thung mễ thanh) đã trở thành triết lý sống bất hủ về nghị lực vượt qua thử thách của con người Việt Nam:',
        ],
        quote:
          'Gạo đem vào giã bao đau đớn / Gạo giã xong rồi trắng tựa bông / Sống ở trên đời người cũng vậy / Gian nan rèn luyện mới thành công.',
        footnote: 'Bản gốc Ngục trung nhật ký lưu giữ tại Bảo tàng Lịch sử Quốc gia.',
      },
    ],
  },
  {
    id: 'khang-chien-1946',
    badge: 'BẢO VẬT QUỐC GIA · QĐ 1426/QĐ-TTg',
    year: '19/12/1946',
    title: 'Lời kêu gọi Toàn quốc kháng chiến',
    subtitle: 'Lời hịch bảo vệ nền độc lập non trẻ & Đường lối chiến tranh nhân dân',
    coverImage: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
    coverColor: '#991B1B',
    source: 'Hồ Chí Minh Toàn tập, tập 4, NXB Chính trị quốc gia Sự thật, 2011',
    pages: [
      {
        pageNumber: 1,
        heading: 'Khí phách nghìn năm trong chưa đầy 200 chữ',
        imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
        imageCaption: 'Chủ tịch Hồ Chí Minh lãnh đạo cuộc kháng chiến trường kỳ 9 năm tại Chiến khu Việt Bắc.',
        body: [
          'Đêm 19/12/1946, tại ngôi nhà nhỏ ở làng Vạn Phúc (Hà Đông), trước tối hậu thư đòi tước vũ khí lực lượng tự vệ Hà Nội của thực dân Pháp, Chủ tịch Hồ Chí Minh đã tự tay viết Lời kêu gọi Toàn quốc kháng chiến.',
          'Mở đầu bằng chính nghĩa hòa bình: “Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta lần nữa!”.',
        ],
        quote:
          'Không! Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ. Hỡi đồng bào! Chúng ta phải đứng lên!',
      },
      {
        pageNumber: 2,
        heading: 'Chiến tranh nhân dân — Toàn dân, toàn diện, trường kỳ',
        body: [
          '“Bất kỳ đàn ông, đàn bà, bất kỳ người già, người trẻ, không chia tôn giáo, đảng phái, dân tộc. Hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp để cứu Tổ quốc. Ai có súng dùng súng. Ai có gươm dùng gươm, không có gươm thì dùng cuốc, thuổng, gậy gộc.”',
          'Bản thảo viết tay có những nét sửa chữa đầy cân nhắc của Bác đã hiệu triệu cả dân tộc bước vào 9 năm kháng chiến anh dũng đi tới Chiến thắng Điện Biên Phủ (07/05/1954).',
        ],
        footnote: 'Bảo vật Quốc gia lưu giữ tại Bảo tàng Lịch sử Quốc gia.',
      },
    ],
  },
  {
    id: 'doc-lap-tu-do-1966',
    badge: 'BẢO VẬT QUỐC GIA · QĐ 1426/QĐ-TTg',
    year: '17/07/1966',
    title: 'Lời kêu gọi chống Mỹ cứu nước (17/07/1966)',
    subtitle: 'Chân lý vĩnh cửu: “Không có gì quý hơn độc lập, tự do”',
    coverImage: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
    coverColor: '#B45309',
    source: 'Hồ Chí Minh Toàn tập, tập 15, NXB Chính trị quốc gia Sự thật, 2011',
    pages: [
      {
        pageNumber: 1,
        heading: 'Lời hiệu triệu chấn động lương tri nhân loại',
        imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
        imageCaption: 'Chủ tịch Hồ Chí Minh tại Khu Phủ Chủ tịch trong những năm kháng chiến chống Mỹ cứu nước.',
        body: [
          'Trước việc đế quốc Mỹ leo thang đánh phá dữ dội Thủ đô Hà Nội và thành phố Hải Phòng (cuối tháng 6/1966), sáng ngày 17/07/1966, giọng nói ấm áp mà đanh thép của Chủ tịch Hồ Chí Minh vang lên trên Đài Tiếng nói Việt Nam.',
          'Văn bản đánh máy có bút tích sửa tay trực tiếp của Bác được Thủ tướng Chính phủ công nhận Bảo vật Quốc gia (2012), hiện lưu giữ tại Bảo tàng Hồ Chí Minh.',
        ],
        quote:
          'Chiến tranh có thể kéo dài 5 năm, 10 năm, 20 năm hoặc lâu hơn nữa. Hà Nội, Hải Phòng và một số thành phố, xí nghiệp có thể bị tàn phá, song nhân dân Việt Nam quyết không sợ! Không có gì quý hơn độc lập, tự do.',
      },
      {
        pageNumber: 2,
        heading: 'Khát vọng xây dựng đất nước “đàng hoàng hơn, to đẹp hơn”',
        body: [
          'Lời kêu gọi không chỉ khẳng định ý chí bất khuất trước bom đạn mà còn thắp sáng tầm nhìn kiến thiết tương lai hòa bình, phồn vinh: “Đến ngày thắng lợi, nhân dân ta sẽ xây dựng lại đất nước ta đàng hoàng hơn, to đẹp hơn!”.',
          'Chân lý ấy hôm nay tiếp tục là nguồn cảm hứng cho khát vọng vươn mình của Thành phố Hồ Chí Minh và Phường Thủ Dầu Một trong kỷ nguyên số.',
        ],
        footnote: 'Bảo vật Quốc gia lưu giữ tại Bảo tàng Hồ Chí Minh.',
      },
    ],
  },
  {
    id: 'di-san-thu-dau-mot',
    badge: 'CHUYÊN TẬP ĐỊA PHƯƠNG · PHƯỜNG THỦ DẦU MỘT',
    year: '2025 – 2026',
    title: 'Không gian Văn hóa Hồ Chí Minh — Dấu ấn Đất Thủ',
    subtitle: 'Từ ân tình cụ Phó bảng Nguyễn Sinh Sắc tại Chùa Hội Khánh đến Phường Thủ Dầu Một hôm nay',
    coverImage: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    coverColor: '#065F46',
    source: 'Lịch sử Đảng bộ Thủ Dầu Một & Kế hoạch 157/KH-UBND TP.HCM (2026)',
    pages: [
      {
        pageNumber: 1,
        heading: 'Ân tình sâu nặng giữa gia đình Bác Hồ và vùng đất Thủ Dầu Một',
        imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
        imageCaption: 'Nhà Truyền thống Phường Thủ Dầu Một — điểm hội tụ di sản văn hóa Đất Thủ và Tư tưởng Hồ Chí Minh.',
        body: [
          'Trong giai đoạn 1923–1926, cụ Phó bảng Nguyễn Sinh Sắc — thân sinh Chủ tịch Hồ Chí Minh — đã về lưu trú tại Chùa Hội Khánh (Thủ Dầu Một), mở lớp dạy học, bốc thuốc cứu dân nghèo và cùng các sĩ phu yêu nước sáng lập Hội Danh dự yêu nước.',
          'Truyền thống nhân nghĩa, yêu nước ấy đã hun đúc tinh thần quật khởi của quân dân Thủ Dầu Một trong Cách mạng Tháng Tám (25/08/1945), hai cuộc kháng chiến cứu nước và ngày Giải phóng 30/04/1975.',
        ],
      },
      {
        pageNumber: 2,
        heading: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh trên hành trình mới',
        body: [
          'Từ dấu mốc lịch sử 01/07/2025, Phường Thủ Dầu Một hòa chung nhịp đập năng động, nghĩa tình của Thành phố Hồ Chí Minh — Thành phố mang tên Bác.',
          'Thực hiện Kế hoạch 157/KH-UBND TP.HCM (24/04/2026), Quy định 144-QĐ/TW và Chỉ thị 07-CT/TW, Cổng Không gian Văn hóa Hồ Chí Minh số của Phường kết nối trọn vẹn 3 không gian (vật thể – phi vật thể – không gian mạng) để tư tưởng, đạo đức, phong cách của Bác thấm sâu vào đời sống mỗi khu phố, cơ quan, trường học và từng gia đình.',
        ],
        quote: 'Xây dựng Phường Thủ Dầu Một văn minh, hiện đại, nghĩa tình — xứng đáng với Thành phố mang tên Bác.',
      },
    ],
  },
];

const BOOKMARK_KEY = 'hcm_tdm_flipbook_bookmarks_v1';

export const HcmFlipbookReaderView: React.FC = () => {
  const [selectedBookId, setSelectedBookId] = useState<string>(FLIPBOOK_COLLECTION[0].id);
  const [spreadIndex, setSpreadIndex] = useState<number>(0);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [fontZoom, setFontZoom] = useState<number>(1);
  const [showToc, setShowToc] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [bookmarks, setBookmarks] = useState<Record<string, number[]>>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARK_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number[]>) : {};
    } catch {
      return {};
    }
  });

  const activeBook = useMemo(
    () => FLIPBOOK_COLLECTION.find((b) => b.id === selectedBookId) || FLIPBOOK_COLLECTION[0],
    [selectedBookId]
  );

  const totalSpreads = Math.ceil(activeBook.pages.length / 2);
  const leftPage = activeBook.pages[spreadIndex * 2] || activeBook.pages[0];
  const rightPage = activeBook.pages[spreadIndex * 2 + 1] || null;

  useEffect(() => {
    setSpreadIndex(0);
    hcmVoiceService.stop();
    setIsSpeaking(false);
  }, [selectedBookId]);

  useEffect(() => {
    return () => {
      hcmVoiceService.stop();
    };
  }, []);

  const goSpread = (next: number, dir: 'next' | 'prev') => {
    if (next < 0 || next >= totalSpreads) return;
    hcmVoiceService.stop();
    setIsSpeaking(false);
    setFlipDirection(dir);
    setSpreadIndex(next);
    window.setTimeout(() => setFlipDirection(null), 360);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goSpread(spreadIndex + 1, 'next');
      if (e.key === 'ArrowLeft') goSpread(spreadIndex - 1, 'prev');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spreadIndex, totalSpreads]);

  const toggleBookmark = (pageNum: number) => {
    const cur = bookmarks[activeBook.id] || [];
    const exists = cur.includes(pageNum);
    const updated = {
      ...bookmarks,
      [activeBook.id]: exists ? cur.filter((p) => p !== pageNum) : [...cur, pageNum].sort((a, b) => a - b),
    };
    setBookmarks(updated);
    try {
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage error
    }
  };

  const handleToggleSpeakSpread = async () => {
    if (isSpeaking) {
      hcmVoiceService.stop();
      setIsSpeaking(false);
      return;
    }
    hcmVoiceService.stop();
    const parts: string[] = [`${activeBook.title}.`];
    [leftPage, rightPage].forEach((pg) => {
      if (!pg) return;
      parts.push(`Trang ${pg.pageNumber}: ${pg.heading}. ${pg.body.join(' ')} ${pg.quote ? `Trích dẫn: ${pg.quote}.` : ''}`);
    });
    setIsSpeaking(true);
    try {
      await hcmVoiceService.speak(parts.join(' '));
    } catch {
      // Fallback handled in service
    } finally {
      setIsSpeaking(false);
    }
  };

  const bookMarksForActive = bookmarks[activeBook.id] || [];

  const renderPageFace = (page: FlipPage | null, side: 'left' | 'right') => {
    if (!page) {
      return (
        <div className="h-full rounded-2xl border border-amber-200/70 bg-gradient-to-br from-[#FFFDF7] to-[#FAF3E0] p-6 flex flex-col items-center justify-center text-center space-y-3">
          <Award className="h-10 w-10 text-amber-600/70" />
          <p className="text-xs font-extrabold uppercase tracking-wider text-rose-800">Kết thúc ấn phẩm</p>
          <p className="text-xs text-slate-600 max-w-xs">
            Nguồn đối chiếu chuẩn hóa: <strong>{activeBook.source}</strong>.
          </p>
        </div>
      );
    }
    const isMarked = bookMarksForActive.includes(page.pageNumber);
    return (
      <div
        className={`h-full rounded-2xl border border-amber-200 bg-gradient-to-b from-[#FFFDF8] to-[#FEF9EE] p-5 sm:p-6 flex flex-col justify-between shadow-inner ${
          side === 'left' ? 'lg:rounded-r-md lg:border-r-amber-300/80' : 'lg:rounded-l-md lg:border-l-amber-300/80'
        }`}
        style={{ fontSize: `${Math.round(fontZoom * 100)}%` }}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-amber-200/80 pb-2">
            <span className="text-[10.5px] font-black uppercase tracking-wider text-rose-800">
              {activeBook.title} · Trang {page.pageNumber}/{activeBook.pages.length}
            </span>
            <button
              type="button"
              onClick={() => toggleBookmark(page.pageNumber)}
              title={isMarked ? 'Bỏ đánh dấu trang' : 'Đánh dấu trang này'}
              className={`rounded-lg p-1 cursor-pointer ${
                isMarked ? 'bg-amber-200 text-rose-900' : 'text-slate-400 hover:bg-amber-100 hover:text-rose-800'
              }`}
            >
              {isMarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            </button>
          </div>

          <div>
            <h4 className="font-serif text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
              {page.heading}
            </h4>
            {page.subtitle && <p className="text-[11px] font-bold text-blue-800 mt-0.5">{page.subtitle}</p>}
          </div>

          {page.imageUrl && (
            <figure className="space-y-1">
              <img
                src={page.imageUrl}
                alt={page.heading}
                className="w-full h-36 sm:h-40 rounded-xl object-cover border border-amber-200 bg-white"
              />
              {page.imageCaption && (
                <figcaption className="text-[10.5px] italic text-slate-500">{page.imageCaption}</figcaption>
              )}
            </figure>
          )}

          <div className="space-y-2 text-xs sm:text-[13px] text-slate-800 leading-relaxed">
            {page.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {page.quote && (
            <blockquote className="rounded-xl border-l-4 border-rose-700 bg-amber-50/80 px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold italic text-rose-950 leading-relaxed">
              &ldquo;{page.quote}&rdquo;
            </blockquote>
          )}
        </div>

        <div className="pt-3 mt-3 border-t border-amber-200/70 flex items-center justify-between text-[10.5px] text-slate-500">
          <span>{page.footnote || activeBook.source}</span>
          <span className="font-black text-rose-800">— {page.pageNumber} —</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-3xl border border-amber-200 bg-gradient-to-r from-[#FFFBF2] via-white to-[#FFF1F3] p-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" /> Trải nghiệm Thư viện Số Bảo tàng — Lật Trang 3D Trực Quan
          </p>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Tủ Sách Lật Trang 3D: 05 Bảo Vật Quốc Gia &amp; Di Sản Thủ Dầu Một
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Lật mở từng trang sách như ấn phẩm giấy thật, hỗ trợ phím mũi tên <kbd className="rounded border px-1 py-0.5 text-[10px]">←</kbd> <kbd className="rounded border px-1 py-0.5 text-[10px]">→</kbd>, đánh dấu trang học tập, phóng to cỡ chữ và nghe thuyết minh từng trang.
          </p>
        </div>
      </div>

      {/* Kệ chọn 06 cuốn sách */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {FLIPBOOK_COLLECTION.map((book) => {
          const active = book.id === activeBook.id;
          return (
            <button
              key={book.id}
              type="button"
              onClick={() => setSelectedBookId(book.id)}
              className={`rounded-2xl border p-3 text-left transition-all cursor-pointer flex gap-3 items-center ${
                active
                  ? 'border-rose-600 bg-rose-50/80 shadow-sm ring-1 ring-rose-200'
                  : 'border-slate-200 bg-white hover:border-amber-400'
              }`}
            >
              <img
                src={book.coverImage}
                alt={book.title}
                className="h-16 w-14 shrink-0 rounded-xl object-cover border border-amber-200 shadow-2xs"
              />
              <div className="min-w-0 flex-1 space-y-0.5">
                <span
                  className="inline-block rounded px-1.5 py-0.5 text-[9.5px] font-black text-white"
                  style={{ backgroundColor: book.coverColor }}
                >
                  {book.year} · {book.pages.length} trang
                </span>
                <p className="text-xs font-extrabold text-slate-900 line-clamp-1">{book.title}</p>
                <p className="text-[11px] text-slate-600 line-clamp-1">{book.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Thanh công cụ Trình đọc Flipbook */}
      <div className="rounded-3xl border border-amber-300 bg-[#2A1810] p-4 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-amber-100">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-amber-400/20 border border-amber-300/40 px-2.5 py-1 text-[11px] font-extrabold text-amber-200">
              {activeBook.badge}
            </span>
            <span className="font-bold">
              Cặp trang {spreadIndex + 1} / {totalSpreads}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowToc((v) => !v)}
              className="inline-flex items-center gap-1 rounded-xl bg-white/10 hover:bg-white/20 px-2.5 py-1.5 text-[11px] font-bold text-white cursor-pointer"
            >
              <List className="h-3.5 w-3.5" /> Mục lục
            </button>
            <button
              type="button"
              onClick={() => setFontZoom((z) => Math.max(0.9, Number((z - 0.1).toFixed(1))))}
              aria-label="Thu nhỏ chữ sách"
              className="rounded-xl bg-white/10 hover:bg-white/20 p-1.5 text-white cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setFontZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(1))))}
              aria-label="Phóng to chữ sách"
              className="rounded-xl bg-white/10 hover:bg-white/20 p-1.5 text-white cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleToggleSpeakSpread}
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-extrabold cursor-pointer ${
                isSpeaking ? 'bg-rose-600 text-white' : 'bg-amber-400 text-rose-950 hover:bg-amber-300'
              }`}
            >
              {isSpeaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              {isSpeaking ? 'Dừng đọc trang' : 'Nghe đọc trang'}
            </button>
          </div>
        </div>

        {/* Mục lục nhanh & Trang đã đánh dấu */}
        {showToc && (
          <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 flex flex-wrap gap-2 text-xs text-amber-100">
            {activeBook.pages.map((p) => {
              const targetSpread = Math.floor((p.pageNumber - 1) / 2);
              const marked = bookMarksForActive.includes(p.pageNumber);
              return (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => {
                    goSpread(targetSpread, targetSpread >= spreadIndex ? 'next' : 'prev');
                    setShowToc(false);
                  }}
                  className={`rounded-xl px-3 py-1.5 text-left font-bold cursor-pointer ${
                    targetSpread === spreadIndex ? 'bg-amber-400 text-rose-950' : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  Tr.{p.pageNumber}: {p.heading} {marked ? '★' : ''}
                </button>
              );
            })}
          </div>
        )}

        {/* Khung 2 trang sách mở 3D Perspective */}
        <div
          className="relative"
          style={{ perspective: '1800px' }}
        >
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-0.5 min-h-[470px] transition-transform duration-300"
            style={{
              transformStyle: 'preserve-3d',
              transform:
                flipDirection === 'next'
                  ? 'rotateY(-6deg) scale(0.99)'
                  : flipDirection === 'prev'
                  ? 'rotateY(6deg) scale(0.99)'
                  : 'rotateY(0deg) scale(1)',
            }}
          >
            {renderPageFace(leftPage, 'left')}
            {renderPageFace(rightPage, 'right')}
          </div>
        </div>

        {/* Điều khiển lật trang */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={spreadIndex === 0}
            onClick={() => goSpread(spreadIndex - 1, 'prev')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 px-4 py-2 text-xs font-extrabold text-white cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" /> Lật trang trước
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalSpreads }, (_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Đi tới cặp trang ${idx + 1}`}
                onClick={() => goSpread(idx, idx >= spreadIndex ? 'next' : 'prev')}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === spreadIndex ? 'w-7 bg-amber-400' : 'w-2.5 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={spreadIndex >= totalSpreads - 1}
            onClick={() => goSpread(spreadIndex + 1, 'next')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-40 px-4 py-2 text-xs font-black text-rose-950 cursor-pointer disabled:cursor-not-allowed"
          >
            Lật trang tiếp <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
