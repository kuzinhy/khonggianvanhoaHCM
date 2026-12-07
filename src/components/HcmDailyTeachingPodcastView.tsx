import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Headphones,
  Pause,
  Play,
  Quote,
  Radio,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { hcmVoiceService } from '../services/hcmVoiceService';
import { LucianCopyCheckIcon, LucianEqualizerIcon } from './LucianAnimatedIcons';
import { emitLucianToast } from './LucianToastAndProgress';

interface DailyTeachingEntry {
  id: string;
  month: number;
  day: number;
  year: number;
  title: string;
  quote: string;
  context: string;
  application: string;
  source: string;
}

const DAILY_TEACHINGS_36: DailyTeachingEntry[] = [
  // THÁNG 1
  {
    id: 'm01-d06',
    month: 1,
    day: 6,
    year: 1946,
    title: 'Ngày Tổng tuyển cử đầu tiên — Quyền làm chủ của Nhân dân',
    quote: 'Lá phiếu của người cử tri tuy nhỏ bé, nhưng giá trị của nó thì vô cùng to lớn. Nhân dân ta đã dùng nó để chứng tỏ với thế giới rằng dân ta đã kiên quyết đoàn kết chặt chẽ.',
    context: 'Ngày 06/01/1946, toàn dân Việt Nam lần đầu tiên thực hiện quyền phổ thông đầu phiếu bầu Quốc hội khóa I.',
    application: 'Phát huy dân chủ cơ sở “Dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng” tại từng khu phố.',
    source: 'Hồ Chí Minh Toàn tập, tập 4, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm01-d11',
    month: 1,
    day: 11,
    year: 1960,
    title: 'Tết trồng cây đầu tiên — Vì lợi ích mười năm và trăm năm',
    quote: 'Mùa xuân là Tết trồng cây, làm cho đất nước càng ngày càng xuân.',
    context: 'Sáng 11/01/1960, Bác Hồ tự tay trồng cây đa tại Công viên Thống Nhất (Hà Nội), mở đầu phong trào trồng cây gây rừng cả nước.',
    application: 'Mỗi hộ gia đình, cơ quan, trường học Phường Thủ Dầu Một trồng và chăm sóc thêm cây xanh, giữ gìn tuyến phố xanh – sạch – đẹp.',
    source: 'Hồ Chí Minh Toàn tập, tập 12, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm01-d28',
    month: 1,
    day: 28,
    year: 1941,
    title: 'Trở về Tổ quốc tại cột mốc 108 Pác Bó sau 30 năm bôn ba',
    quote: 'Sáng ra bờ suối, tối vào hang / Cháo bẹ, rau măng vẫn sẵn sàng / Bàn đá chông chênh dịch sử Đảng / Cuộc đời cách mạng thật là sang.',
    context: 'Ngày 28/01/1941 (mùng 2 Tết Tân Tỵ), Nguyễn Ái Quốc vượt mốc 108 về Pác Bó trực tiếp lãnh đạo cách mạng Việt Nam.',
    application: 'Giữ vững tinh thần lạc quan, vượt khó, sống giản dị và tận hiến cho lợi ích chung của tập thể, nhân dân.',
    source: 'Hồ Chí Minh Toàn tập, tập 3, NXB CTQG Sự thật, 2011',
  },
  // THÁNG 2
  {
    id: 'm02-d03',
    month: 2,
    day: 3,
    year: 1969,
    title: 'Nâng cao đạo đức cách mạng, quét sạch chủ nghĩa cá nhân',
    quote: 'Phải kiên quyết quét sạch chủ nghĩa cá nhân, nâng cao đạo đức cách mạng, bồi dưỡng tư tưởng tập thể, tinh thần đoàn kết, tính tổ chức và tính kỷ luật.',
    context: 'Kỷ niệm 39 năm ngày thành lập Đảng (03/02/1969), Bác viết bài báo mang tính di huấn cảnh báo nguy cơ suy thoái khi Đảng cầm quyền.',
    application: 'Thường xuyên tự soi, tự sửa theo Quy định 144-QĐ/TW trong sinh hoạt Chi bộ định kỳ hằng tháng.',
    source: 'Hồ Chí Minh Toàn tập, tập 15, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm02-d18',
    month: 2,
    day: 18,
    year: 1930,
    title: 'Lời kêu gọi nhân dịp thành lập Đảng Cộng sản Việt Nam',
    quote: 'Đảng Cộng sản Việt Nam đã được thành lập. Đó là Đảng của giai cấp vô sản... để lãnh đạo toàn thể nhân dân đấu tranh giải phóng.',
    context: 'Văn kiện công bố sự ra đời của Đảng Cộng sản Việt Nam sau Hội nghị hợp nhất tại Hương Cảng.',
    application: 'Củng cố niềm tin son sắt vào sự lãnh đạo của Đảng và nâng cao năng lực chiến đấu của tổ chức Đảng cơ sở.',
    source: 'Hồ Chí Minh Toàn tập, tập 3, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm02-d27',
    month: 2,
    day: 27,
    year: 1955,
    title: 'Thư gửi Hội nghị cán bộ y tế — “Lương y phải như từ mẫu”',
    quote: 'Cán bộ cần phải thương yêu, săn sóc người bệnh như anh em ruột thịt của mình, coi họ đau đớn cũng như mình đau đớn. "Lương y phải như từ mẫu".',
    context: 'Bức thư lịch sử gửi Hội nghị cán bộ ngành Y tế (27/02/1955), khai sinh Ngày Thầy thuốc Việt Nam.',
    application: 'Xây dựng đội ngũ y tế cơ sở tận tâm, nâng cao chất lượng chăm sóc sức khỏe ban đầu cho Nhân dân phường.',
    source: 'Hồ Chí Minh Toàn tập, tập 9, NXB CTQG Sự thật, 2011',
  },
  // THÁNG 3
  {
    id: 'm03-d08',
    month: 3,
    day: 8,
    year: 1952,
    title: 'Tôn vinh vai trò to lớn của Phụ nữ Việt Nam',
    quote: 'Non sông gấm vóc Việt Nam do phụ nữ ta, trẻ cũng như già, ra sức dệt thêu mà thêm tốt đẹp, rực rỡ.',
    context: 'Thư Chủ tịch Hồ Chí Minh gửi phụ nữ toàn quốc nhân kỷ niệm Hai Bà Trưng và Quốc tế Phụ nữ 08/03/1952.',
    application: 'Phát huy vai trò phụ nữ Thủ Dầu Một trong xây dựng gia đình hạnh phúc “5 không, 3 sạch” và công tác an sinh xã hội.',
    source: 'Hồ Chí Minh Toàn tập, tập 7, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm03-d11',
    month: 3,
    day: 11,
    year: 1948,
    title: 'Sáu điều Bác Hồ dạy Công an nhân dân',
    quote: 'Đối với tự mình, phải cần, kiệm, liêm, chính. Đối với đồng sự, phải thân ái giúp đỡ. Đối với Chính phủ, phải tuyệt đối trung thành. Đối với nhân dân, phải kính trọng, lễ phép.',
    context: 'Thư Bác gửi đồng chí Hoàng Mai (Giám đốc Công an Khu XII) ngày 11/03/1948, trở thành di sản vô giá của lực lượng CAND.',
    application: 'Xây dựng phong cách cán bộ, chiến sĩ gần dân, trọng dân, giữ vững bình yên địa bàn khu phố.',
    source: 'Hồ Chí Minh Toàn tập, tập 5, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm03-d28',
    month: 3,
    day: 28,
    year: 1951,
    title: 'Bốn câu thơ bất hủ tặng Thanh niên xung phong',
    quote: 'Không có việc gì khó / Chỉ sợ lòng không bền / Đào núi và lấp biển / Quyết chí ắt làm nên.',
    context: 'Bác thăm Liên phân đội Thanh niên xung phong 312 tại Nà Cù (Bắc Kạn) và ứng khẩu tặng bốn câu thơ truyền cảm hứng cho nhiều thế hệ trẻ.',
    application: 'Khơi dậy tinh thần xung kích chuyển đổi số, tình nguyện và khởi nghiệp đổi mới sáng tạo trong tuổi trẻ Phường Thủ Dầu Một.',
    source: 'Hồ Chí Minh Toàn tập, tập 7, NXB CTQG Sự thật, 2011',
  },
  // THÁNG 4
  {
    id: 'm04-d01',
    month: 4,
    day: 1,
    year: 1922,
    title: 'Ra số đầu tiên báo Le Paria (Người cùng khổ)',
    quote: 'Báo Người cùng khổ sẵn sàng bước vào cuộc chiến đấu. Mục đích của nó chắc chắn là rõ ràng: giải phóng con người.',
    context: 'Nguyễn Ái Quốc làm chủ bút tờ báo chiến đấu của Hội Liên hiệp thuộc địa tại Paris.',
    application: 'Lan tỏa thông tin tích cực, nhân văn, đấu tranh phản bác tin giả trên không gian mạng.',
    source: 'Hồ Chí Minh Toàn tập, tập 1, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm04-d21',
    month: 4,
    day: 21,
    year: 1927,
    title: 'Đường Kách mệnh & Văn hóa đọc suốt đời',
    quote: 'Muốn làm cách mạng thì trước hết phải học, phải tự học suốt đời; lấy tự học làm cốt.',
    context: 'Gắn với Ngày Sách và Văn hóa đọc Việt Nam (21/4) — ngày xuất bản cuốn Đường Kách mệnh năm 1927.',
    application: 'Duy trì thói quen đọc sách 15 phút mỗi ngày tại Đường Sách và Thư viện số Không gian Văn hóa Hồ Chí Minh.',
    source: 'Hồ Chí Minh Toàn tập, tập 2 & Ngày Sách Việt Nam 21/4',
  },
  {
    id: 'm04-d30',
    month: 4,
    day: 30,
    year: 1975,
    title: 'Trọn vẹn Di chúc Bác — Đại thắng Mùa Xuân & Thống nhất đất nước',
    quote: 'Tổ quốc ta nhất định sẽ thống nhất. Đồng bào Nam Bắc nhất định sẽ sum họp một nhà.',
    context: 'Ngày 30/04/1975, Chiến dịch Hồ Chí Minh lịch sử toàn thắng, giải phóng miền Nam, giải phóng Thủ Dầu Một và Sài Gòn.',
    application: 'Phát huy hào khí 30/4 xây dựng Phường Thủ Dầu Một, TP. Hồ Chí Minh văn minh, hiện đại, nghĩa tình.',
    source: 'Di chúc Chủ tịch Hồ Chí Minh (1969), Hồ Chí Minh Toàn tập, tập 15',
  },
  // THÁNG 5
  {
    id: 'm05-d07',
    month: 5,
    day: 7,
    year: 1954,
    title: 'Chiến thắng Điện Biên Phủ — “Không nên vì thắng mà kiêu”',
    quote: 'Thắng lợi tuy lớn nhưng mới là bắt đầu. Chúng ta không nên vì thắng mà kiêu, không nên chủ quan khinh địch.',
    context: 'Thư khen của Chủ tịch Hồ Chí Minh ngay sau Chiến thắng Điện Biên Phủ lừng lẫy năm châu, chấn động địa cầu.',
    application: 'Luôn khiêm tốn, cầu thị, không thỏa mãn với thành tích ban đầu mà không ngừng đổi mới chất lượng phục vụ Nhân dân.',
    source: 'Hồ Chí Minh Toàn tập, tập 8, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm05-d15',
    month: 5,
    day: 15,
    year: 1961,
    title: '05 Điều Bác Hồ dạy Thiếu niên, Nhi đồng',
    quote: 'Yêu Tổ quốc, yêu đồng bào / Học tập tốt, lao động tốt / Đoàn kết tốt, kỷ luật tốt / Giữ gìn vệ sinh thật tốt / Khiêm tốn, thật thà, dũng cảm.',
    context: 'Thư gửi thiếu niên, nhi đồng toàn quốc nhân kỷ niệm 20 năm thành lập Đội Thiếu niên Tiền phong (15/05/1961).',
    application: 'Giáo dục nhân cách toàn diện cho học sinh các trường Tiểu học, THCS và Không gian Thiếu nhi Phường Thủ Dầu Một.',
    source: 'Hồ Chí Minh Toàn tập, tập 13, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm05-d19',
    month: 5,
    day: 19,
    year: 1890,
    title: 'Ngày sinh Chủ tịch Hồ Chí Minh (19/05/1890) & Thành lập Mặt trận Việt Minh (19/05/1941)',
    quote: 'Tôi chỉ có một sự ham muốn, ham muốn tột bậc, là làm sao cho nước ta được hoàn toàn độc lập, dân ta được hoàn toàn tự do, đồng bào ai cũng có cơm ăn áo mặc, ai cũng được học hành.',
    context: 'Ngày 19/05 ghi dấu cả ngày sinh vị Lãnh tụ kính yêu (1890) và ngày thành lập Mặt trận Việt Minh (1941).',
    application: 'Mỗi cán bộ, đảng viên và người dân đăng ký ít nhất 01 việc làm thiết thực dâng lên Bác nhân dịp tháng 5.',
    source: 'Trả lời nhà báo nước ngoài (01/1946), Hồ Chí Minh Toàn tập, tập 4',
  },
  // THÁNG 6
  {
    id: 'm06-d05',
    month: 6,
    day: 5,
    year: 1911,
    title: 'Rời Bến Nhà Rồng ra đi tìm đường cứu nước',
    quote: 'Tôi muốn đi ra nước ngoài, xem nước Pháp và các nước khác. Sau khi xem xét họ làm như thế nào, tôi sẽ trở về giúp đồng bào chúng ta.',
    context: 'Ngày 05/06/1911, người thanh niên Nguyễn Tất Thành rời Bến Nhà Rồng trên tàu Amiral Latouche-Tréville.',
    application: 'Nuôi dưỡng khát vọng vươn ra thế giới, học hỏi tri thức khoa học công nghệ hiện đại để trở về xây dựng quê hương.',
    source: 'Hồ Chí Minh – Biên niên tiểu sử, tập 1, NXB CTQG Sự thật',
  },
  {
    id: 'm06-d11',
    month: 6,
    day: 11,
    year: 1948,
    title: 'Lời kêu gọi Thi đua ái quốc — “Thi đua là yêu nước”',
    quote: 'Thi đua là yêu nước, yêu nước thì phải thi đua. Và những người thi đua là những người yêu nước nhất.',
    context: 'Chủ tịch Hồ Chí Minh phát động phong trào Thi đua ái quốc toàn dân nhân kỷ niệm 1.000 ngày kháng chiến Nam Bộ.',
    application: 'Tổ chức thi đua thực chất tại từng cơ quan, khu phố, gắn khen thưởng kịp thời những gương “Người tốt, việc tốt”.',
    source: 'Hồ Chí Minh Toàn tập, tập 5, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm06-d21',
    month: 6,
    day: 21,
    year: 1925,
    title: 'Báo Thanh niên ra số đầu tiên — Ngày Báo chí Cách mạng Việt Nam',
    quote: 'Cán bộ báo chí cũng là chiến sĩ cách mạng. Cây bút, trang giấy là vũ khí sắc bén của họ.',
    context: 'Ngày 21/06/1925 tại Quảng Châu, Nguyễn Ái Quốc sáng lập và ra số đầu tiên tờ báo Thanh niên.',
    application: 'Viết tin bài, bản tin Chi bộ ngắn gọn, trung thực, dễ hiểu, gần gũi với đời sống người dân phường.',
    source: 'Hồ Chí Minh Toàn tập, tập 2 & tập 13, NXB CTQG Sự thật',
  },
  // THÁNG 7
  {
    id: 'm07-d16',
    month: 7,
    day: 16,
    year: 1920,
    title: 'Đọc Sơ thảo Luận cương Lênin trên báo L’Humanité',
    quote: 'Hỡi đồng bào bị đọa đày đau khổ! Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng chúng ta!',
    context: 'Ngày 16–17/07/1920 tại Paris, Nguyễn Ái Quốc tìm thấy ánh sáng chủ nghĩa Mác – Lênin giải quyết cuộc khủng hoảng đường lối cứu nước.',
    application: 'Kiên định mục tiêu độc lập dân tộc gắn liền với chủ nghĩa xã hội và tinh thần tự nghiên cứu lý luận sâu sắc.',
    source: 'Con đường dẫn tôi đến chủ nghĩa Lênin (1960), Hồ Chí Minh Toàn tập, tập 12',
  },
  {
    id: 'm07-d17',
    month: 7,
    day: 17,
    year: 1966,
    title: 'Lời kêu gọi chống Mỹ cứu nước — Chân lý thời đại',
    quote: 'Không có gì quý hơn độc lập, tự do. Đến ngày thắng lợi, nhân dân ta sẽ xây dựng lại đất nước ta đàng hoàng hơn, to đẹp hơn!',
    context: 'Ngày 17/07/1966, Lời kêu gọi lịch sử (Bảo vật Quốc gia) vang lên qua làn sóng Đài Tiếng nói Việt Nam.',
    application: 'Phát huy ý chí tự chủ, tự lực tự cường trong phát triển kinh tế – văn hóa và chuyển đổi số tại địa phương.',
    source: 'Hồ Chí Minh Toàn tập, tập 15, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm07-d27',
    month: 7,
    day: 27,
    year: 1947,
    title: 'Ngày Thương binh – Liệt sĩ: Đạo lý “Uống nước nhớ nguồn”',
    quote: 'Thương binh, bệnh binh, gia đình quân nhân và gia đình liệt sĩ là những người có công với Tổ quốc, với nhân dân. Cho nên bổn phận của chúng ta là phải biết ơn, phải thương yêu và giúp đỡ họ.',
    context: 'Chủ tịch Hồ Chí Minh chọn ngày 27/07 hằng năm là Ngày Thương binh toàn quốc (nay là Ngày Thương binh – Liệt sĩ).',
    application: 'Thường xuyên thăm hỏi, phụng dưỡng Mẹ Việt Nam Anh hùng và chăm lo thiết thực các gia đình chính sách trên địa bàn phường.',
    source: 'Hồ Chí Minh Toàn tập, tập 5, NXB CTQG Sự thật, 2011',
  },
  // THÁNG 8
  {
    id: 'm08-d18',
    month: 8,
    day: 18,
    year: 1945,
    title: 'Thư kêu gọi Tổng khởi nghĩa Tháng Tám 1945',
    quote: 'Giờ quyết định cho vận mệnh dân tộc ta đã đến. Toàn quốc đồng bào hãy đứng dậy đem sức ta mà tự giải phóng cho ta.',
    context: 'Ngay sau Quốc dân Đại hội Tân Trào, Bác gửi lời hịch lịch sử phát động toàn dân Tổng khởi nghĩa giành chính quyền.',
    application: 'Nắm bắt nhanh thời cơ chuyển đổi số, đổi mới sáng tạo và phát huy nội lực của cả hệ thống chính trị phường.',
    source: 'Hồ Chí Minh Toàn tập, tập 3, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm08-d19',
    month: 8,
    day: 19,
    year: 1945,
    title: 'Cách mạng Tháng Tám thắng lợi & Truyền thống Công an nhân dân',
    quote: 'Cách mạng Tháng Tám thành công là nhờ có khối đại đoàn kết toàn dân tộc không gì lay chuyển nổi.',
    context: 'Ngày 19/08/1945, Hà Nội khởi nghĩa thắng lợi, mở đầu làn sóng giành chính quyền trên cả nước (Thủ Dầu Một & Sài Gòn ngày 25/08/1945).',
    application: 'Củng cố khối đại đoàn kết toàn dân khu phố, tạo sự đồng thuận xã hội cao trong mọi nhiệm vụ phát triển.',
    source: 'Hồ Chí Minh Toàn tập, tập 4 & Lịch sử Đảng bộ Thủ Dầu Một',
  },
  {
    id: 'm08-d29',
    month: 8,
    day: 29,
    year: 1942,
    title: 'Bản lĩnh thép trong “Ngục trung nhật ký” (Nhật ký trong tù)',
    quote: 'Gạo đem vào giã bao đau đớn / Gạo giã xong rồi trắng tựa bông / Sống ở trên đời người cũng vậy / Gian nan rèn luyện mới thành công.',
    context: 'Khởi đầu chặng đường hơn 13 tháng bị giam cầm tại Quảng Tây — nơi ra đời 133 bài thơ chữ Hán bất hủ (Bảo vật Quốc gia).',
    application: 'Rèn luyện bản lĩnh vững vàng, biến khó khăn thách thức trong công việc thành cơ hội trưởng thành.',
    source: 'Hồ Chí Minh Toàn tập, tập 3, NXB CTQG Sự thật, 2011',
  },
  // THÁNG 9
  {
    id: 'm09-d02',
    month: 9,
    day: 2,
    year: 1945,
    title: 'Tuyên ngôn Độc lập (02/09/1945) & Di chúc thiêng liêng (02/09/1969)',
    quote: 'Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do độc lập.',
    context: 'Ngày 02/09/1945 Bác đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam mới; đúng 24 năm sau (02/09/1969), Người đi xa để lại Bản Di chúc bất hủ.',
    application: 'Sống xứng đáng với nền độc lập tự do, thực hiện trọn vẹn lời căn dặn trong Di chúc về giữ gìn Đảng trong sạch và chăm lo đời sống Nhân dân.',
    source: 'Hồ Chí Minh Toàn tập, tập 4 & tập 15, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm09-d03',
    month: 9,
    day: 3,
    year: 1945,
    title: 'Phiên họp đầu tiên Chính phủ Lâm thời — Diệt giặc đói, giặc dốt',
    quote: 'Một dân tộc dốt là một dân tộc yếu. Vì vậy tôi đề nghị mở một chiến dịch để chống nạn mù chữ.',
    context: 'Ngay ngày đầu tiên sau Quốc khánh, Bác đề ra 06 nhiệm vụ cấp bách cứu đói và mở Bình dân học vụ toàn dân.',
    application: 'Triển khai “Bình dân học vụ số” giúp người cao tuổi và mọi người dân làm chủ dịch vụ công trực tuyến.',
    source: 'Hồ Chí Minh Toàn tập, tập 4, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm09-d19',
    month: 9,
    day: 19,
    year: 1954,
    title: 'Lời dặn bất hủ tại Đền Hùng về đạo lý giữ nước',
    quote: 'Các Vua Hùng đã có công dựng nước, Bác cháu ta phải cùng nhau giữ lấy nước.',
    context: 'Trên đường về tiếp quản Thủ đô Hà Nội, Bác căn dặn cán bộ, chiến sĩ Đại đoàn Quân Tiên phong tại Đền Giếng (Phú Thọ).',
    application: 'Giữ gìn truyền thống lịch sử Đất Thủ, bảo tồn các di tích địa phương và giáo dục lòng yêu nước cho thế hệ trẻ.',
    source: 'Hồ Chí Minh Toàn tập, tập 9, NXB CTQG Sự thật, 2011',
  },
  // THÁNG 10
  {
    id: 'm10-d10',
    month: 10,
    day: 10,
    year: 1947,
    title: 'Tác phẩm “Sửa đổi lối làm việc” — Cán bộ là cái gốc của mọi công việc',
    quote: 'Cán bộ là cái gốc của mọi công việc. Muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém.',
    context: 'Tháng 10/1947 tại Chiến khu Việt Bắc, Bác viết cuốn Sửa đổi lối làm việc hệ thống hóa 12 điều xây dựng Đảng và rèn luyện cán bộ.',
    application: 'Chú trọng đào tạo, bồi dưỡng, nêu gương và đánh giá cán bộ phường bằng kết quả đo lường cụ thể.',
    source: 'Hồ Chí Minh Toàn tập, tập 5, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm10-d13',
    month: 10,
    day: 13,
    year: 1945,
    title: 'Thư gửi giới Công thương — Ngày Doanh nhân Việt Nam',
    quote: 'Việc nước và việc nhà bao giờ cũng đi đôi với nhau. Nền kinh tế quốc dân thịnh vượng nghĩa là các sự kinh doanh của các nhà công nghiệp, thương nghiệp thịnh vượng.',
    context: 'Bức thư ngày 13/10/1945 khẳng định vai trò đồng hành kiến quốc của cộng đồng doanh nhân, hộ kinh doanh.',
    application: 'Đồng hành, tháo gỡ khó khăn cho doanh nghiệp, hộ kinh doanh trên địa bàn Phường Thủ Dầu Một phát triển bền vững.',
    source: 'Hồ Chí Minh Toàn tập, tập 4, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm10-d15',
    month: 10,
    day: 15,
    year: 1949,
    title: 'Bài báo kinh điển “Dân vận” trên báo Sự thật',
    quote: 'Lực lượng của dân rất to. Việc dân vận rất quan trọng. Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công.',
    context: 'Bài báo ngày 15/10/1949 đúc kết phương châm “Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm” (Ngày truyền thống công tác Dân vận).',
    application: 'Nhân rộng mô hình “Dân vận khéo” trong chỉnh trang đô thị, cải cách hành chính và chăm lo người yếu thế.',
    source: 'Hồ Chí Minh Toàn tập, tập 6, NXB CTQG Sự thật, 2011',
  },
  // THÁNG 11
  {
    id: 'm11-d09',
    month: 11,
    day: 9,
    year: 1946,
    title: 'Thông qua Hiến pháp 1946 — Ngày Pháp luật Việt Nam',
    quote: 'Trăm điều phải có thần linh pháp quyền... Tất cả quyền bính trong nước là của toàn thể nhân dân Việt Nam.',
    context: 'Ngày 09/11/1946, Quốc hội khóa I thông qua bản Hiến pháp dân chủ đầu tiên do Chủ tịch Hồ Chí Minh làm Trưởng ban soạn thảo.',
    application: 'Xây dựng ý thức sống và làm việc theo Hiến pháp, pháp luật và đẩy mạnh phổ biến giáo dục pháp luật số.',
    source: 'Hiến pháp 1946 & Việt Nam yêu cầu ca, Hồ Chí Minh Toàn tập, tập 1 & 4',
  },
  {
    id: 'm11-d18',
    month: 11,
    day: 18,
    year: 1930,
    title: 'Ngày hội Đại đoàn kết toàn dân tộc — Sức mạnh vô địch',
    quote: 'Đoàn kết, đoàn kết, đại đoàn kết / Thành công, thành công, đại thành công.',
    context: 'Gắn với Ngày truyền thống Mặt trận Tổ quốc Việt Nam (18/11) và tư tưởng đại đoàn kết xuyên suốt cuộc đời Bác.',
    application: 'Tổ chức Ngày hội Đại đoàn kết toàn dân tộc tại các khu phố thiết thực, ấm áp tình làng nghĩa xóm.',
    source: 'Hồ Chí Minh Toàn tập, tập 13, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm11-d20',
    month: 11,
    day: 20,
    year: 1958,
    title: 'Tôn vinh Nhà giáo — “Vì lợi ích trăm năm thì phải trồng người”',
    quote: 'Không có thầy giáo thì không có giáo dục... Nhiệm vụ của cô giáo, thầy giáo là rất quan trọng và rất vẻ vang.',
    context: 'Tình cảm trân trọng sâu sắc của Chủ tịch Hồ Chí Minh dành cho đội ngũ giáo viên các cấp học.',
    application: 'Quan tâm chăm lo sự nghiệp giáo dục, xây dựng phong trào khuyến học, khuyến tài sâu rộng trong toàn phường.',
    source: 'Hồ Chí Minh Toàn tập, tập 11 & tập 14, NXB CTQG Sự thật, 2011',
  },
  // THÁNG 12
  {
    id: 'm12-d04',
    month: 12,
    day: 4,
    year: 1958,
    title: 'Tác phẩm “Đạo đức cách mạng” — Nền tảng của người cán bộ thời bình',
    quote: 'Người cách mạng phải có đạo đức cách mạng làm nền tảng, mới hoàn thành được nhiệm vụ cách mạng vẻ vang.',
    context: 'Tháng 12/1958, Bác công bố tác phẩm Đạo đức cách mạng (bút danh Trần Lực) định hướng tu dưỡng cho cán bộ khi đất nước bước vào xây dựng.',
    application: 'Lấy hiệu quả công việc và sự hài lòng của Nhân dân làm thước đo đạo đức công vụ hằng ngày.',
    source: 'Hồ Chí Minh Toàn tập, tập 11, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm12-d19',
    month: 12,
    day: 19,
    year: 1946,
    title: 'Lời kêu gọi Toàn quốc kháng chiến — Ý chí bất khuất của dân tộc',
    quote: 'Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.',
    context: 'Ngày 19/12/1946 tại làng Vạn Phúc (Hà Đông), Chủ tịch Hồ Chí Minh viết Lời kêu gọi Toàn quốc kháng chiến (Bảo vật Quốc gia).',
    application: 'Nuôi dưỡng lòng tự hào dân tộc, tinh thần bảo vệ vững chắc chủ quyền và an ninh quốc gia trong tình hình mới.',
    source: 'Hồ Chí Minh Toàn tập, tập 4, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm12-d22',
    month: 12,
    day: 22,
    year: 1944,
    title: 'Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân — Ngày QĐND Việt Nam',
    quote: 'Quân đội ta trung với Đảng, hiếu với dân, sẵn sàng chiến đấu hy sinh vì độc lập, tự do của Tổ quốc, vì chủ nghĩa xã hội. Nhiệm vụ nào cũng hoàn thành, khó khăn nào cũng vượt qua, kẻ thù nào cũng đánh thắng.',
    context: 'Ngày 22/12/1944, thực hiện Chỉ thị của Bác, Đội Việt Nam Tuyên truyền Giải phóng quân ra đời tại rừng Trần Hưng Đạo (Cao Bằng).',
    application: 'Củng cố thế trận quốc phòng toàn dân gắn với an ninh nhân dân vững chắc ngay từ cơ sở Phường Thủ Dầu Một.',
    source: 'Hồ Chí Minh Toàn tập, tập 3 & tập 14, NXB CTQG Sự thật, 2011',
  },
  // ===== BỔ SUNG ĐỢT 2: MỞ RỘNG ĐỀU 12 THÁNG (3 số/tháng) =====
  // THÁNG 1
  {
    id: 'm01-d05-y1946',
    month: 1,
    day: 5,
    year: 1946,
    title: 'Lời kêu gọi quốc dân đi bỏ phiếu Tổng tuyển cử đầu tiên',
    quote: 'Ngày mai là một ngày vui sướng của đồng bào ta, vì ngày mai là ngày Tổng tuyển cử, vì ngày mai là một ngày đầu tiên trong lịch sử Việt Nam mà nhân dân ta bắt đầu hưởng dụng quyền dân chủ của mình.',
    context: 'Ngày 05/01/1946, Bác viết lời kêu gọi thiết tha gửi đồng bào cả nước, kể cả kiều bào, trước thềm Tổng tuyển cử Quốc hội khóa I ngày 06/01/1946.',
    application: 'Tuyên truyền, vận động nhân dân tham gia đầy đủ các cuộc bầu cử và giám sát dân chủ tại từng khu phố.',
    source: 'Hồ Chí Minh Toàn tập, tập 4, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm01-d09-y1965',
    month: 1,
    day: 9,
    year: 1965,
    title: 'Ký Lệnh số 05-LCT thưởng Huân chương Lao động hạng Nhất',
    quote: 'Khen thưởng người có công là động viên mọi người hăng hái thi đua; những ai làm tốt phải được biểu dương kịp thời.',
    context: 'Ngày 09/01/1965, Bác ký Lệnh thưởng Huân chương Lao động hạng Nhất cho Đoàn văn công Neo Lào Hắcxạt đang thăm biểu diễn tại Việt Nam.',
    application: 'Xây dựng cơ chế khen thưởng công khai, công bằng, kịp thời cho người lao động và tập thể tiên tiến.',
    source: 'Trung tâm Lưu trữ Quốc gia I — Bản gốc Lệnh của Chủ tịch nước',
  },
  {
    id: 'm01-d01-y1955',
    month: 1,
    day: 1,
    year: 1955,
    title: 'Chính phủ và Chủ tịch Hồ Chí Minh ra mắt nhân dân Thủ đô tại Quảng trường Ba Đình',
    quote: 'Đoàn kết là sức mạnh vô địch của chúng ta để vượt qua mọi khó khăn, giành lấy thắng lợi.',
    context: 'Ngày đầu năm mới 1955, Bác cùng Trung ương Đảng, Chính phủ ra mắt đồng bào Thủ đô sau ngày giải phóng; Người chọn sống tại căn nhà nhỏ số 54 thay vì Phủ Toàn quyền.',
    application: 'Học tập tấm gương sống giản dị, cần kiệm, liêm chính; củng cố khối đại đoàn kết trong sinh hoạt chi bộ.',
    source: 'Hồ Chí Minh – Biên niên tiểu sử, tập 6 & Khu Di tích Phủ Chủ tịch',
  },
  // THÁNG 2
  {
    id: 'm02-d03-y1960',
    month: 2,
    day: 3,
    year: 1960,
    title: 'Bài viết “Mùa xuân quyết thắng” — Kế hoạch 10 phần, biện pháp 15 phần, quyết tâm 20 phần',
    quote: 'Kế hoạch 10 phần, thì biện pháp phải 15 phần và quyết tâm phải 20 phần.',
    context: 'Đăng trên báo Nhân Dân số 2147 ngày 03/02/1960, Bác nhắc nông dân quyết tâm thắng vụ đông — xuân và đẩy mạnh biện pháp thực hiện kế hoạch.',
    application: 'Khi triển khai nhiệm vụ, luôn có biện pháp và quyết tâm vượt mức kế hoạch; không chủ quan với chỉ tiêu.',
    source: 'Hồ Chí Minh Toàn tập, tập 12, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm02-d08-y1960',
    month: 2,
    day: 8,
    year: 1960,
    title: 'Bài báo “Quỹ đen… Quỹ trắng” — Chống tệ gây quỹ phi pháp',
    quote: 'Chúng ta sẵn sàng xiết chặt thêm trăm nghìn sợi dây ràng buộc để tiêu diệt hẳn lối làm lộn xộn đó. Phải chặt chẽ hơn nữa trong việc dùng tiền dành dụm của chúng ta, để tiến nhanh tới cuộc sống no ấm đầy đủ cho mọi người.',
    context: 'Ngày 08/02/1960, Bác phê phán tệ nạn gây quỹ bất hợp pháp, “cắt xén quỹ công” của một số cơ quan địa phương.',
    application: 'Minh bạch tài chính khu phố, không thu các khoản “quỹ đen”, “quỹ trắng” trái quy định; chi tiêu đúng mục đích, tiết kiệm.',
    source: 'Báo Nhân Dân, số 2152, ngày 08/02/1960 — Hồ Chí Minh Toàn tập, tập 12',
  },
  {
    id: 'm02-d04-y1962',
    month: 2,
    day: 4,
    year: 1962,
    title: 'Thăm gia đình chị Nguyễn Thị Tín đêm giao thừa — Lòng thương người nghèo',
    quote: 'Bác không đến thăm những gia đình như thế này thì còn đến thăm ai!',
    context: 'Đêm giao thừa Tết Nhâm Dần 1962, Bác bất ngờ đến thăm gia đình chị Nguyễn Thị Tín — góa chồng nuôi bốn con nhỏ trong căn nhà chật hẹp ở ngõ Lý Thái Tổ, Hà Nội.',
    application: 'Quan tâm chăm lo hộ cận nghèo, gia đình chính sách; không để ai bị bỏ lại phía sau trong phát triển.',
    source: 'Hồ Chí Minh – Biên niên tiểu sử, tập 8, NXB CTQG Sự thật, 2016',
  },
  // THÁNG 3
  {
    id: 'm03-d02-y1946',
    month: 3,
    day: 2,
    year: 1946,
    title: 'Quốc hội khóa I bầu Chủ tịch nước — Lời tuyên thệ nhậm chức',
    quote: 'Hết lòng hết sức phục vụ Tổ quốc, phục vụ nhân dân!',
    context: 'Ngày 02/03/1946, Quốc hội khóa I khai mạc kỳ họp đầu tiên tại Nhà hát Lớn Hà Nội; Bác được bầu Chủ tịch nước Việt Nam Dân chủ Cộng hòa và đọc lời tuyên thệ.',
    application: 'Cán bộ, đảng viên giữ vững lời thề trung thành với Tổ quốc và Nhân dân trong mọi công việc.',
    source: 'Hồ Chí Minh Toàn tập, tập 4 & Biên niên tiểu sử, tập 3',
  },
  {
    id: 'm03-d06-y1946',
    month: 3,
    day: 6,
    year: 1946,
    title: 'Ký Hiệp định Sơ bộ Việt — Pháp — Phương châm “Dĩ bất biến, ứng vạn biến”',
    quote: 'Dĩ bất biến, ứng vạn biến.',
    context: 'Ngày 06/03/1946, Bác chủ trì ký Hiệp định Sơ bộ với Pháp; trước khi sang Pháp đàm phán, Người căn dặn cụ Huỳnh Thúc Kháng phương châm xử thế bất hủ.',
    application: 'Kiên định nguyên tắc độc lập dân tộc, linh hoạt sách lược; ứng biến sáng tạo trước mọi tình huống.',
    source: 'Hiệp định Sơ bộ Việt — Pháp (06/03/1946), Hồ Chí Minh Toàn tập, tập 4',
  },
  {
    id: 'm03-d29-y1945',
    month: 3,
    day: 29,
    year: 1945,
    title: 'Tiếp xúc Tư lệnh Không đoàn số 14 của Mỹ — Mở đường ngoại giao nhân dân',
    quote: 'Việc nước và việc nhà bao giờ cũng đi đôi với nhau.',
    context: 'Ngày 29/03/1945, Bác gặp tướng Sênôn, Tư lệnh Không đoàn số 14 của Mỹ tại Hoa Nam, tiếp xúc với phía Mỹ chuẩn bị đón tiếp các đoàn liên lạc Đồng minh sau này tại Tân Trào.',
    application: 'Chủ động nắm bắt cơ hội trong bối cảnh quốc tế biến động; nghệ thuật ngoại giao nhân dân sâu rộng.',
    source: 'Bảo tàng Hồ Chí Minh — Biên niên tiểu sử, tập 2 (1930–1945)',
  },
  // THÁNG 4
  {
    id: 'm04-d19-y1957',
    month: 4,
    day: 19,
    year: 1957,
    title: 'Thăm Hội nghị cán bộ thanh tra toàn quốc — “Gương mờ thì soi không được”',
    quote: 'Cán bộ thanh tra phải như cái gương cho người ta soi mặt, gương mờ thì soi không được.',
    context: 'Ngày 19/04/1957, Bác đến thăm Hội nghị cán bộ thanh tra toàn quốc, chỉ rõ công tác thanh tra giúp cấp trên hiểu cấp dưới, giúp cấp dưới kịp thời sửa chữa sai lầm, khuyết điểm.',
    application: 'Cán bộ phường tự giác nhận sai qua thanh tra, giám sát cơ sở và dân chủ cơ sở; dám phê bình, tự phê bình.',
    source: 'Hồ Chí Minh – Biên niên tiểu sử, tập 6; Báo Nhân Dân, 1957',
  },
  {
    id: 'm04-d25-y1957',
    month: 4,
    day: 25,
    year: 1957,
    title: 'Hội nghị Ban Bí thư về công tác vận động phụ nữ và Đại hội liên hoan công nghiệp quốc doanh',
    quote: 'Cán bộ phải tham gia lao động và sinh hoạt của quần chúng mới biết được thực tế.',
    context: 'Ngày 25/04/1957, Bác chủ trì Hội nghị Ban Bí thư bàn về công tác vận động phụ nữ; buổi tối đến thăm Đại hội liên hoan chiến sĩ thi đua ngành công nghiệp quốc doanh.',
    application: 'Cán bộ cơ sở thường xuyên đến lao động, sinh hoạt cùng quần chúng; phát huy vai trò phụ nữ trong công tác khu phố.',
    source: 'Hồ Chí Minh – Biên niên tiểu sử, tập 6; Báo Nhân Dân, 1957',
  },
  {
    id: 'm04-d25-y1959',
    month: 4,
    day: 25,
    year: 1959,
    title: 'Thăm Hội nghị cán bộ toàn Đảng bộ Hà Nội — “Mỗi đường phố một pháo đài XHCN”',
    quote: 'Mỗi một đường phố, mỗi một cơ quan và mỗi một nông thôn ở ngoại thành phải thành một pháo đài của chủ nghĩa xã hội.',
    context: 'Ngày 25/04/1959, Bác tới thăm Hội nghị cán bộ toàn Đảng bộ Hà Nội, nêu rõ Thủ đô phải trở thành một Thủ đô xã hội chủ nghĩa.',
    application: 'Đảng bộ phường phấn đấu đưa từng khu phố, đường phố trở thành “pháo đài” văn minh, hiện đại, nghĩa tình.',
    source: 'Hồ Chí Minh – Biên niên tiểu sử, tập 7; Báo Nhân Dân, 1959',
  },
  // THÁNG 5
  {
    id: 'm05-d19-y1890',
    month: 5,
    day: 19,
    year: 1890,
    title: 'Ngày sinh Chủ tịch Hồ Chí Minh tại làng Hoàng Trù, Nam Đàn, Nghệ An',
    quote: 'Tôi chỉ có một sự ham muốn, ham muốn tột bậc, là làm sao cho nước ta được hoàn toàn độc lập, dân ta được hoàn toàn tự do, đồng bào ai cũng có cơm ăn áo mặc, ai cũng được học hành.',
    context: 'Ngày 19/05/1890, Nguyễn Sinh Cung ra đời tại quê ngoại Hoàng Trù (Làng Sen), Nam Đàn — ngày mà cả dân tộc tưởng nhớ vị Lãnh tụ vĩ đại.',
    application: 'Mỗi cán bộ, đảng viên và người dân đăng ký ít nhất 01 việc làm thiết thực dâng lên Bác nhân dịp tháng 5.',
    source: 'Trả lời nhà báo nước ngoài (01/1946), Hồ Chí Minh Toàn tập, tập 4',
  },
  {
    id: 'm05-d08-y1954',
    month: 5,
    day: 8,
    year: 1954,
    title: 'Thư khen chiến thắng Điện Biên Phủ — “Không nên vì thắng mà kiêu”',
    quote: 'Thắng lợi tuy lớn nhưng mới là bắt đầu. Chúng ta không nên vì thắng mà kiêu, không nên chủ quan khinh địch.',
    context: 'Ngày 08/05/1954, một ngày sau Chiến thắng Điện Biên Phủ, Bác gửi thư khen bộ đội, dân công, thanh niên xung phong và đồng bào Tây Bắc.',
    application: 'Giữ vững tinh thần khiêm tốn, cầu thị sau mỗi thắng lợi; không chủ quan với nhiệm vụ tiếp theo.',
    source: 'Hồ Chí Minh Toàn tập, tập 8, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm05-d15-y1941',
    month: 5,
    day: 15,
    year: 1941,
    title: 'Ngày thành lập Đội Thiếu niên Tiền phong — Sức trẻ xung kích',
    quote: 'Đâu cần thanh niên có, việc gì khó thanh niên đi đầu!',
    context: 'Ngày 15/05/1941, theo chỉ đạo của Nguyễn Ái Quốc, Đội Thiếu niên Tiền phong được thành lập tại căn cứ địa Việt Bắc, trở thành nòng cốt phong trào thanh thiếu niên cứu quốc.',
    application: 'Phát huy vai trò của Đoàn thanh niên phường trong các hoạt động tình nguyện, chuyển đổi số và bảo vệ môi trường.',
    source: 'Hồ Chí Minh Toàn tập, tập 3 & tập 13, NXB CTQG Sự thật',
  },
  // THÁNG 6
  {
    id: 'm06-d18-y1919',
    month: 6,
    day: 18,
    year: 1919,
    title: 'Bản Yêu sách 8 điểm gửi Hội nghị Versailles — Ký tên Nguyễn Ái Quốc',
    quote: 'Muốn được giải phóng, các dân tộc chỉ có thể trông cậy vào lực lượng của bản thân mình.',
    context: 'Ngày 18/06/1919, Nguyễn Ái Quốc thay mặt Hội những người An Nam yêu nước gửi Bản Yêu sách 8 điểm tới Hội nghị Hòa bình Versailles, lần đầu ký tên Nguyễn Ái Quốc.',
    application: 'Kiên định nguyên tắc “trông cậy vào sức mình”; rèn luyện bản lĩnh ngoại giao bảo vệ quyền lợi quốc gia dân tộc.',
    source: 'Hồ Chí Minh Toàn tập, tập 1, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm06-d06-y1941',
    month: 6,
    day: 6,
    year: 1941,
    title: 'Thư “Kính cáo đồng bào” — Quyền lợi dân tộc giải phóng cao hơn hết thảy',
    quote: 'Trong lúc này quyền lợi dân tộc giải phóng cao hơn hết thảy. Chúng ta phải đoàn kết lại đánh đổ bọn đế quốc và bọn Việt gian đặng cứu giống nòi ra khỏi nước sôi lửa nóng.',
    context: 'Ngay sau khi thành lập Mặt trận Việt Minh, Bác viết thư “Kính cáo đồng bào” gửi các tầng lớp nhân dân cả nước, kêu gọi đứng lên cứu nước trước ách Pháp — Nhật.',
    application: 'Nêu cao tinh thần đại đoàn kết toàn dân tộc; đặt lợi ích dân tộc lên trên hết trong mọi phong trào quần chúng.',
    source: 'Hồ Chí Minh Toàn tập, tập 3, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm06-d18-y1955',
    month: 6,
    day: 18,
    year: 1955,
    title: 'Bài viết “Đường số 5 anh dũng” — Lòng son của dân đường 5',
    quote: 'Đường số 5 hơn trăm đồn bốt / Dân đường 5 có một lòng son / Dù cho sông cạn đá mòn / Quyết tâm gìn giữ nước non Lạc Hồng.',
    context: 'Đăng trên báo Nhân Dân số 472 ngày 18/06/1955, Bác khen ngợi quân dân dọc đường số 5 lập nhiều chiến công trong cuộc kháng chiến chống thực dân Pháp và can thiệp Mỹ.',
    application: 'Giữ vững ý chí bảo vệ chủ quyền và an ninh quốc gia; tinh thần quyết tâm “sông cạn đá mòn”.',
    source: 'Báo Nhân Dân, số 472, ngày 18/06/1955 — Hồ Chí Minh Toàn tập, tập 9',
  },
  // THÁNG 7
  {
    id: 'm07-d20-y1954',
    month: 7,
    day: 20,
    year: 1954,
    title: 'Ký Hiệp định Geneva — “Dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do”',
    quote: 'Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do.',
    context: 'Ngày 20/07/1954, Hiệp định Geneva về chấm dứt chiến sự ở Đông Dương được ký kết, công nhận độc lập, chủ quyền và toàn vẹn lãnh thổ Việt Nam sau chiến thắng Điện Biên Phủ.',
    application: 'Nuôi dưỡng niềm tự hào dân tộc về chiến thắng lịch sử; bảo vệ hòa bình, độc lập và chủ quyền quốc gia.',
    source: 'Hiệp định Geneva (20/07/1954) & Tuyên ngôn Độc lập (02/09/1945), Hồ Chí Minh Toàn tập',
  },
  {
    id: 'm07-d14-y1958',
    month: 7,
    day: 14,
    year: 1958,
    title: 'Bài viết “Anh hùng và chiến sĩ lao động” — Thành tích của tập thể',
    quote: 'Thành tích lớn lao là của tập thể, không phải của riêng cá nhân ai.',
    context: 'Ngày 14/07/1958, Bác đăng bài trên báo Nhân Dân ca ngợi đóng góp của anh hùng và chiến sĩ lao động trong phong trào chỉnh phong của Trung Quốc.',
    application: 'Phát động phong trào thi đua lao động; ghi nhận công lao tập thể, khen thưởng kịp thời người lao động tiên tiến.',
    source: 'Báo Nhân Dân, số 1583, ngày 14/07/1958 — Hồ Chí Minh Toàn tập, tập 11',
  },
  {
    id: 'm07-d24-y1959',
    month: 7,
    day: 24,
    year: 1959,
    title: 'Đến thăm trại nhi đồng tại Thủ đô Askhabát, Tuốcmênia — Tình thương yêu trẻ em',
    quote: 'Đâu cần thanh niên có, việc gì khó thanh niên đi đầu!',
    context: 'Trong chuyến nghỉ hè hai vạn ba ngàn cây số (hè 1959), ngày 24/07/1959 Bác đáp máy bay đi Askhabát, Thủ đô nước Cộng hòa Tuốcmênia, đến thăm một trại nhi đồng.',
    application: 'Quan tâm chăm sóc, giáo dục trẻ em; xây dựng các hoạt động ý nghĩa cho thiếu nhi tại Không gian Thiếu nhi phường.',
    source: 'Ph.K.A.: “Cuộc nghỉ hè hai vạn ba ngàn cây số”, báo Nhân Dân, số 2022 — Hồ Chí Minh – Biên niên tiểu sử',
  },
  // THÁNG 8
  {
    id: 'm08-d16-y1945',
    month: 8,
    day: 16,
    year: 1945,
    title: 'Đại hội quốc dân tại Tân Trào — Bầu Ủy ban Giải phóng dân tộc Việt Nam',
    quote: 'Chúng tôi nguyện kiên quyết lãnh đạo nhân dân tiến lên, ra sức chiến đấu chống quân thù, giành lại độc lập cho Tổ quốc.',
    context: 'Ngày 16–17/08/1945, dù đang sốt nặng tại lán Nà Nưa, Bác vẫn chủ trì Đại hội quốc dân tại đình Tân Trào, bầu ra Ủy ban Giải phóng dân tộc Việt Nam (Chính phủ lâm thời) do Hồ Chí Minh làm Chủ tịch.',
    application: 'Tinh thần “dù phải đốt cháy cả dãy Trường Sơn cũng phải kiên quyết giành cho được độc lập” — bài học chớp thời cơ chiến lược.',
    source: 'Hồ Chí Minh – Biên niên tiểu sử, tập 2; Bảo tàng Hồ Chí Minh — biên niên tiểu sử',
  },
  {
    id: 'm08-d17-y1945',
    month: 8,
    day: 17,
    year: 1945,
    title: 'Tuyên thệ trước đình Tân Trào — Lời thề non sông của Chính phủ lâm thời',
    quote: 'Dù phải hy sinh đến giọt máu cuối cùng, quyết không lùi bước. Xin thề!',
    context: 'Ngày 17/08/1945, trước đình Tân Trào, thay mặt Ủy ban Giải phóng dân tộc Việt Nam, Bác đọc lời tuyên thệ trong buổi lễ ra mắt quốc dân.',
    application: 'Giữ gìn niềm tin và trách nhiệm của đội ngũ cán bộ, đảng viên trước Tổ quốc và nhân dân.',
    source: 'Anh Cả Nguyễn Lương Bằng, NXB Chính trị quốc gia, Hà Nội, 2005, tr.165–166',
  },
  {
    id: 'm08-d13-y1942',
    month: 8,
    day: 13,
    year: 1942,
    title: 'Lấy tên mới Hồ Chí Minh lên đường đi Trung Quốc liên lạc lực lượng Đồng minh',
    quote: 'Gian nan rèn luyện mới thành công.',
    context: 'Buổi tối ngày 13/08/1942, với tên mới Hồ Chí Minh, Nguyễn Ái Quốc lên đường đi Trung Quốc để liên lạc với các lực lượng cách mạng của người Việt Nam và lực lượng Đồng minh chống phát xít Nhật.',
    application: 'Dám đi đến những nơi khó khăn, nguy hiểm nhất vì sự nghiệp cách mạng; rèn luyện bản lĩnh kiên cường.',
    source: 'Hồ Chí Minh Toàn tập, tập 3 (Ngục trung nhật ký) — Bảo tàng Hồ Chí Minh',
  },
  // THÁNG 9
  {
    id: 'm09-d05-y1960',
    month: 9,
    day: 5,
    year: 1960,
    title: 'Khai mạc Đại hội đại biểu toàn quốc lần thứ III của Đảng — Hai nhiệm vụ chiến lược',
    quote: 'Dân tộc ta là một, nước Việt Nam là một. Nhân dân ta nhất định sẽ vượt tất cả mọi khó khăn và thực hiện kỳ được “thống nhất nước nhà, Nam Bắc một nhà”.',
    context: 'Ngày 05/09/1960, Đại hội III thông qua đường lối tiến hành đồng thời hai nhiệm vụ chiến lược: cách mạng xã hội chủ nghĩa ở miền Bắc và cách mạng dân tộc dân chủ nhân dân ở miền Nam, thống nhất Tổ quốc.',
    application: 'Nắm vững đường lối chiến lược hai nhiệm vụ; giữ vững khối đại đoàn kết toàn dân tộc trong mọi hoạt động cơ sở.',
    source: 'Diễn văn khai mạc Đại hội III (05/09/1960), Hồ Chí Minh Toàn tập, tập 12',
  },
  {
    id: 'm09-d08-y1945',
    month: 9,
    day: 8,
    year: 1945,
    title: 'Ký Sắc lệnh số 14-SL về cuộc Tổng tuyển cử bầu Quốc hội',
    quote: 'Độc lập tự do là của quý báu, quý giá vô ngần, ta đã khổ sở trong bao nhiêu năm mới giành được, cần phải cố gắng giữ gìn, bảo vệ.',
    context: 'Ngày 08/09/1945, Bác ký Sắc lệnh số 14-SL về cuộc Tổng tuyển cử để bầu ra Quốc hội — bước đầu xây dựng Nhà nước pháp quyền dân chủ.',
    application: 'Giữ gìn, bảo vệ nền độc lập tự do vừa giành được; tham gia tích cực các cuộc bầu cử và giám sát dân chủ.',
    source: 'Hồ Chí Minh – Biên niên tiểu sử, tập 3 (9/1945–12/1946), NXB CTQG Sự thật',
  },
  {
    id: 'm09-d09-y1969',
    month: 9,
    day: 9,
    year: 1969,
    title: 'Lễ truy điệu tại Quảng trường Ba Đình — 05 lời thề thiêng liêng',
    quote: 'Dân tộc ta, nhân dân ta, non sông đất nước ta đã sinh ra Hồ Chủ tịch, người anh hùng dân tộc vĩ đại, và chính Người đã làm rạng rỡ dân tộc ta, nhân dân ta và non sông đất nước ta.',
    context: 'Ngày 09/09/1969, hơn 25 vạn đồng bào và hơn 40 đoàn đại biểu quốc tế dự Lễ truy điệu Chủ tịch Hồ Chí Minh; toàn Đảng, toàn dân tuyên thệ 05 lời thề thực hiện Di chúc.',
    application: 'Tổ chức các hoạt động tưởng niệm, học tập và làm theo Di chúc của Bác tại khu phố, trường học.',
    source: 'Điếu văn của Ban Chấp hành Trung ương Đảng Lao động Việt Nam (09/09/1969)',
  },
  // THÁNG 10
  {
    id: 'm10-d09-y1958',
    month: 10,
    day: 9,
    year: 1958,
    title: 'Bài viết “Nước Pháp có nội chiến to” — Lên án chiến tranh xâm lược Angiêri',
    quote: 'Hoặc là đàm phán với Chính phủ nước Cộng hòa Angiêri để chấm dứt chiến tranh; hoặc là chờ một Điện Biên Phủ mới ở Maghreb giải quyết.',
    context: 'Ngày 09/10/1958, Bác đăng bài trên báo Nhân Dân lên án cuộc chiến tranh tái chiếm thuộc địa Angiêri của thực dân Pháp.',
    application: 'Nuôi dưỡng tinh thần quốc tế trong sáng; ủng hộ các dân tộc bị áp bức giành độc lập, tự do.',
    source: 'Báo Nhân Dân, số 1670, ngày 09/10/1958 — Hồ Chí Minh Toàn tập, tập 11',
  },
  {
    id: 'm10-d20-y1962',
    month: 10,
    day: 20,
    year: 1962,
    title: 'Đón Đoàn đại biểu Mặt trận Dân tộc giải phóng miền Nam — “Miền Nam ở trong trái tim tôi”',
    quote: 'Bác chẳng có gì tặng các cô các chú, chỉ có cái này — hình ảnh miền Nam yêu quý luôn ở trong trái tim tôi.',
    context: 'Ngày 20/10/1962, Bác đón Đoàn đại biểu Mặt trận Dân tộc giải phóng miền Nam do Giáo sư Nguyễn Văn Hiếu dẫn đầu ra thăm miền Bắc lần đầu tiên.',
    application: 'Tình cảm thiêng liêng “Miền Nam luôn ở trong trái tim tôi” — động lực tinh thần cho cán bộ, đảng viên và thế hệ trẻ phường.',
    source: 'Hồ Chí Minh – Biên niên tiểu sử, tập 8, NXB CTQG Sự thật, 2016',
  },
  {
    id: 'm10-d23-y1946',
    month: 10,
    day: 23,
    year: 1946,
    title: 'Lời tuyên bố với Quốc dân sau khi từ Pháp trở về — Quyết tâm thống nhất Tổ quốc',
    quote: 'Một ngày mà tổ quốc chưa thống nhất, đồng bào còn chịu khổ, là một ngày tôi ăn không ngon, ngủ không yên.',
    context: 'Ngày 23/10/1946, sau chuyến đi đàm phán tại Pháp (Fontainebleau), Bác trở về Hà Nội và đưa ra tuyên bố trước quốc dân về quyết tâm bảo vệ toàn vẹn lãnh thổ.',
    application: 'Nêu cao tinh thần “Nam Bộ là máu của tôi”; giữ vững khối đại đoàn kết toàn dân tộc trong mọi hoàn cảnh.',
    source: 'Cứu Quốc số 384, ngày 23/10/1946 — Hồ Chí Minh Toàn tập, tập 4',
  },
  // THÁNG 11
  {
    id: 'm11-d09-y1946',
    month: 11,
    day: 9,
    year: 1946,
    title: 'Thông qua Hiến pháp 1946 — “Tất cả quyền bính trong nước là của toàn thể nhân dân Việt Nam”',
    quote: 'Tất cả quyền bính trong nước là của toàn thể nhân dân Việt Nam.',
    context: 'Ngày 09/11/1946, Quốc hội khóa I thông qua bản Hiến pháp dân chủ đầu tiên do Chủ tịch Hồ Chí Minh làm Trưởng ban soạn thảo — Ngày Pháp luật Việt Nam.',
    application: 'Xây dựng ý thức sống và làm việc theo Hiến pháp, pháp luật; phổ biến giáo dục pháp luật số tại khu phố.',
    source: 'Hiến pháp nước Việt Nam Dân chủ Cộng hòa năm 1946 — Hồ Chí Minh Toàn tập, tập 4',
  },
  {
    id: 'm11-d24-y1946',
    month: 11,
    day: 24,
    year: 1946,
    title: 'Dự và phát biểu tại Hội nghị Văn hóa toàn quốc lần thứ nhất — “Văn hóa soi đường cho quốc dân đi”',
    quote: 'Văn hóa soi đường cho quốc dân đi.',
    context: 'Ngày 24/11/1946, tại Nhà hát Lớn Hà Nội, Bác phát biểu tại Hội nghị Văn hóa toàn quốc, khẳng định văn hóa phải phục vụ nhân dân, phục vụ cách mạng và kháng chiến.',
    application: 'Xây dựng nếp sống văn hóa, phát triển văn hóa học tập suốt đời tại khu phố; lan tỏa gương người tốt việc tốt.',
    source: 'Hồ Chí Minh Toàn tập, tập 4, tr. 515–516, NXB CTQG Sự thật, 2011',
  },
  {
    id: 'm11-d28-y1959',
    month: 11,
    day: 28,
    year: 1959,
    title: 'Bài viết “Tết trồng cây” — Phát động phong trào trồng cây gây rừng',
    quote: 'Việc này tốn kém ít mà lợi ích rất nhiều... Đó cũng là một cuộc thi đua dài hạn nhưng nhẹ nhàng mà tất cả mọi người — từ các cụ phụ lão đến các em nhi đồng — đều có thể hăng hái tham gia.',
    context: 'Đăng trên báo Nhân Dân số 2082 ngày 28/11/1959, Bác kêu gọi mỗi người trồng cây đầu Xuân để bảo vệ sinh thái, làm đẹp quê hương.',
    application: 'Hằng năm vào dịp đầu Xuân và kỷ niệm 19/5, Đảng bộ và Nhân dân Phường Thủ Dầu Một duy trì phong trào trồng cây xanh đô thị.',
    source: 'Hồ Chí Minh Toàn tập, tập 11 & tập 12, NXB CTQG Sự thật, 2011',
  },
  // THÁNG 12
  {
    id: 'm12-d03-y1945',
    month: 12,
    day: 3,
    year: 1945,
    title: 'Đại hội đại biểu các dân tộc thiểu số lần thứ nhất — “Đoàn kết các dân tộc”',
    quote: 'Hơn 20 dân tộc, họp lại một nhà, tay bắt mặt mừng, rất là thân ái.',
    context: 'Ngày 03/12/1945, Bác dự lễ khai mạc Hội nghị đại biểu các dân tộc thiểu số Việt Nam lần thứ nhất, khẳng định các dân tộc thiểu số được bình đẳng cùng dân tộc Việt Nam.',
    application: 'Giữ gìn khối đại đoàn kết dân tộc; tôn trọng phong tục tập quán của đồng bào các dân tộc và tôn giáo.',
    source: 'Báo Cứu Quốc, số 107, ngày 03/12/1945 — Hồ Chí Minh Toàn tập, tập 4',
  },
  {
    id: 'm12-d07-y1945',
    month: 12,
    day: 7,
    year: 1945,
    title: 'Thư “Gửi Nông gia Việt Nam” — Khẩu hiệu “Tăng gia sản xuất”',
    quote: 'Tăng gia sản xuất! Tăng gia sản xuất ngay! Tăng gia sản xuất nữa! Đó là khẩu hiệu của ta ngày nay.',
    context: 'Ngày 07/12/1945, Bác đăng thư gửi nông gia Việt Nam trên báo Tấc Đất, chỉ rõ hai việc quan trọng nhất là cứu đói ở Bắc và kháng chiến ở Nam.',
    application: 'Vận động nông dân, hộ gia đình tăng gia sản xuất, phát triển kinh tế gia đình và khu phố.',
    source: 'Báo Tấc Đất, số 1, ngày 07/12/1945 — Hồ Chí Minh Toàn tập, tập 4',
  },
  {
    id: 'm12-d25-y1920',
    month: 12,
    day: 25,
    year: 1920,
    title: 'Dự Đại hội XVIII Đảng Xã hội Pháp tại Tours — Bỏ phiếu gia nhập Quốc tế III',
    quote: 'Các đồng chí, hãy cứu chúng tôi!',
    context: 'Ngày 26/12/1920 tại Đại hội Tours, Nguyễn Ái Quốc đọc bài phát biểu lên án tội ác thực dân và bỏ phiếu tán thành sáng lập Đảng Cộng sản Pháp — trở thành người cộng sản Việt Nam đầu tiên.',
    application: 'Khẳng định bản lĩnh chính trị trong lựa chọn con đường cách mạng; kiên định mục tiêu độc lập dân tộc gắn liền CNXH.',
    source: 'Hồ Chí Minh Toàn tập, tập 1, NXB CTQG Sự thật, 2011',
  },
];

interface OfficialAudioArchiveItem {
  id: string;
  date: string;
  title: string;
  provider: string;
  summary: string;
  url: string;
  readScript: string;
}

const OFFICIAL_VOV_AUDIO_ARCHIVES: OfficialAudioArchiveItem[] = [
  {
    id: 'vov-tuyen-ngon-1945',
    date: '02/09/1945',
    title: 'Giọng nói Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình',
    provider: 'Đài Tiếng nói Việt Nam (VOV) & Trang tin Điện tử Ban Quản lý Lăng',
    summary: 'Âm bản lịch sử thiêng liêng khai sinh nước Việt Nam Dân chủ Cộng hòa, với câu hỏi ấm áp vang vọng: “Tôi nói đồng bào nghe rõ không?”.',
    url: 'https://hochiminh.vn/',
    readScript:
      'Tư liệu âm thanh lịch sử ngày 2 tháng 9 năm 1945. Tại Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh trịnh trọng đọc Tuyên ngôn Độc lập, khẳng định: Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do độc lập.',
  },
  {
    id: 'vov-khang-chien-1946',
    date: '19/12/1946',
    title: 'Lời kêu gọi Toàn quốc kháng chiến — “Chúng ta thà hy sinh tất cả...”',
    provider: 'Kho lưu trữ âm thanh Đài Tiếng nói Việt Nam (VOV)',
    summary: 'Lời hiệu triệu đanh thép, sục sôi ý chí bảo vệ nền độc lập tự do của toàn thể dân tộc Việt Nam.',
    url: 'https://tulieuvankien.dangcongsan.vn/',
    readScript:
      'Lời kêu gọi Toàn quốc kháng chiến ngày 19 tháng 12 năm 1946: Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới. Không! Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.',
  },
  {
    id: 'vov-chuc-tet-1969',
    date: '01/01/1969',
    title: 'Thơ chúc Tết cuối cùng Xuân Kỷ Dậu 1969 của Chủ tịch Hồ Chí Minh',
    provider: 'Ban Quản lý Lăng Chủ tịch Hồ Chí Minh & VOV',
    summary: 'Bản thu âm giọng Bác Hồ ấm áp gửi đồng bào và chiến sĩ cả nước dịp giao thừa Xuân Kỷ Dậu 1969.',
    url: 'https://bqllang.gov.vn/',
    readScript:
      'Thơ chúc Tết Xuân Kỷ Dậu năm 1969 của Chủ tịch Hồ Chí Minh: Năm qua thắng lợi vẻ vang, năm nay tiền tuyến chắc càng thắng to. Vì độc lập, vì tự do, đánh cho Mỹ cút, đánh cho ngụy nhào. Tiến lên chiến sĩ đồng bào, Bắc Nam sum họp xuân nào vui hơn.',
  },
  {
    id: 'vov-dan-van-dao-duc',
    date: '15/10/1949',
    title: 'Chuyên đề phát thanh: Tác phẩm “Dân vận” & 5 chuẩn mực đạo đức cách mạng',
    provider: 'Cổng Thông tin Điện tử Đảng Cộng sản Việt Nam',
    summary: 'Phân tích phương châm “Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm” gắn với thực tiễn công vụ tại cơ sở.',
    url: 'https://dangcongsan.vn/',
    readScript:
      'Chuyên đề phát thanh tác phẩm Dân vận ngày 15 tháng 10 năm 1949. Chủ tịch Hồ Chí Minh căn dặn: Bao nhiêu lợi ích đều vì dân. Bao nhiêu quyền hạn đều của dân. Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công.',
  },
];

export const HcmDailyTeachingPodcastView: React.FC = () => {
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState<number>(now.getMonth() + 1);
  const [activeId, setActiveId] = useState<string>(() => {
    const m = now.getMonth() + 1;
    const d = now.getDate();
    const sameMonth = DAILY_TEACHINGS_36.filter((t) => t.month === m);
    if (sameMonth.length === 0) return DAILY_TEACHINGS_36[0].id;
    const closest = sameMonth.reduce((best, cur) =>
      Math.abs(cur.day - d) < Math.abs(best.day - d) ? cur : best
    );
    return closest.id;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [sleepMinutes, setSleepMinutes] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const playSessionRef = useRef(0);
  const sleepTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (sleepTimerRef.current) {
      window.clearTimeout(sleepTimerRef.current);
      sleepTimerRef.current = null;
    }
    if (sleepMinutes > 0 && isPlaying) {
      sleepTimerRef.current = window.setTimeout(() => {
        playSessionRef.current += 1;
        hcmVoiceService.stop();
        setIsPlaying(false);
        setSleepMinutes(0);
      }, sleepMinutes * 60 * 1000);
    }
    return () => {
      if (sleepTimerRef.current) {
        window.clearTimeout(sleepTimerRef.current);
        sleepTimerRef.current = null;
      }
    };
  }, [sleepMinutes, isPlaying]);

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed);
    hcmVoiceService.setSpeed(speed);
  };

  const monthItems = useMemo(
    () => DAILY_TEACHINGS_36.filter((t) => t.month === selectedMonth),
    [selectedMonth]
  );

  const activeIndex = useMemo(
    () => Math.max(0, DAILY_TEACHINGS_36.findIndex((t) => t.id === activeId)),
    [activeId]
  );
  const activeItem = DAILY_TEACHINGS_36[activeIndex] || DAILY_TEACHINGS_36[0];

  useEffect(() => {
    return () => {
      playSessionRef.current += 1;
      hcmVoiceService.stop();
    };
  }, []);

  const playEntry = async (entry: DailyTeachingEntry) => {
    playSessionRef.current += 1;
    const mySession = playSessionRef.current;
    hcmVoiceService.stop();
    setActiveId(entry.id);
    setSelectedMonth(entry.month);
    setIsPlaying(true);

    const script = [
      `Đài phát thanh Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một. Chuyên mục Lời Bác dạy ngày này năm xưa.`,
      `Ngày ${entry.day} tháng ${entry.month} năm ${entry.year}: ${entry.title}.`,
      `Lời Bác dạy: ${entry.quote}.`,
      `Bối cảnh lịch sử: ${entry.context}.`,
      `Liên hệ thực hành hôm nay: ${entry.application}.`,
      `Nguồn trích dẫn: ${entry.source}.`,
    ].join(' ');

    try {
      await hcmVoiceService.speak(script);
    } catch {
      // Fallback handled inside service
    }

    if (playSessionRef.current !== mySession) return;
    if (autoAdvance) {
      const idx = DAILY_TEACHINGS_36.findIndex((t) => t.id === entry.id);
      const nextEntry = DAILY_TEACHINGS_36[(idx + 1) % DAILY_TEACHINGS_36.length];
      if (nextEntry) {
        void playEntry(nextEntry);
        return;
      }
    }
    setIsPlaying(false);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      playSessionRef.current += 1;
      hcmVoiceService.stop();
      setIsPlaying(false);
      return;
    }
    void playEntry(activeItem);
  };

  const handleStep = (delta: number) => {
    const nextIdx = (activeIndex + delta + DAILY_TEACHINGS_36.length) % DAILY_TEACHINGS_36.length;
    const target = DAILY_TEACHINGS_36[nextIdx];
    setActiveId(target.id);
    setSelectedMonth(target.month);
    if (isPlaying) {
      void playEntry(target);
    }
  };

  const handleCopy = async (item: DailyTeachingEntry) => {
    const text = `[Lời Bác dạy ngày ${String(item.day).padStart(2, '0')}/${String(item.month).padStart(2, '0')}/${item.year} — ${item.title}]\n“${item.quote}”\n— ${item.source}\nThực hành: ${item.application}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      emitLucianToast('Đã sao chép Lời Bác dạy vào bộ nhớ tạm!', 'success');
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="space-y-5">
      {/* Đài phát thanh Podcast hằng ngày */}
      <section className="rounded-3xl border border-amber-300 bg-gradient-to-br from-[#7F1D1D] via-[#881337] to-[#4C0519] text-white p-5 sm:p-6 shadow-md space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-0.5 text-[11px] font-extrabold text-amber-200">
              <Radio className={`h-3.5 w-3.5 ${isPlaying ? 'animate-pulse' : ''}`} />
              ĐÀI PODCAST “LỜI BÁC DẠY NGÀY NÀY NĂM XƯA” · 12 THÁNG ({DAILY_TEACHINGS_36.length} SỐ)
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              Số {String(activeIndex + 1).padStart(2, '0')}: Ngày {String(activeItem.day).padStart(2, '0')}/{String(activeItem.month).padStart(2, '0')}/{activeItem.year} — {activeItem.title}
            </h2>
            <p className="text-xs text-rose-100/90">
              Phát thanh tự động liên tục mỗi sáng tại Bộ phận Một cửa, Nhà văn hóa Khu phố, Trường học và thiết bị cá nhân.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Số trước"
              className="rounded-xl bg-white/10 hover:bg-white/20 p-2.5 text-white cursor-pointer"
            >
              <SkipBack className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleTogglePlay}
              className="hcm-btn-sheen inline-flex items-center gap-2 rounded-2xl bg-amber-400 hover:bg-amber-300 px-5 py-2.5 text-xs sm:text-sm font-black text-rose-950 shadow-sm cursor-pointer"
            >
              {isPlaying ? <LucianEqualizerIcon playing size={16} /> : <Play className="h-4 w-4" />}
              {isPlaying ? 'Đang phát Radio...' : 'Phát Radio ngay'}
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Số kế tiếp"
              className="rounded-xl bg-white/10 hover:bg-white/20 p-2.5 text-white cursor-pointer"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-2">
          <p className="text-xs sm:text-sm italic font-semibold text-amber-100 leading-relaxed">
            &ldquo;{activeItem.quote}&rdquo;
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-rose-100/90">
            <span>— {activeItem.source}</span>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1 bg-white/10 rounded-lg p-0.5">
                <span className="px-1.5 text-[10px] font-bold text-amber-200">Tốc độ:</span>
                {[0.85, 1.0, 1.15].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => handleSpeedChange(spd)}
                    className={`px-2 py-0.5 rounded-md text-[10.5px] font-extrabold cursor-pointer ${
                      playbackSpeed === spd ? 'bg-amber-400 text-rose-950' : 'text-white/90 hover:bg-white/15'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
              <label className="inline-flex items-center gap-1 bg-white/10 rounded-lg px-2 py-0.5 font-bold">
                <Clock className="h-3 w-3 text-amber-300" />
                <select
                  value={sleepMinutes}
                  onChange={(e) => {
                    const mins = Number(e.target.value);
                    setSleepMinutes(mins);
                    if (mins > 0) emitLucianToast(`Đã bật hẹn giờ tắt Radio sau ${mins} phút.`, 'info');
                  }}
                  aria-label="Hẹn giờ tắt đài phát thanh"
                  className="bg-transparent text-[10.5px] font-bold text-white outline-none cursor-pointer"
                >
                  <option value={0} className="text-slate-900">Hẹn tắt: Không</option>
                  <option value={15} className="text-slate-900">Tắt sau 15 phút</option>
                  <option value={30} className="text-slate-900">Tắt sau 30 phút</option>
                </select>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer font-bold">
                <input
                  type="checkbox"
                  checked={autoAdvance}
                  onChange={(e) => setAutoAdvance(e.target.checked)}
                  className="accent-amber-400"
                />
                Tự chuyển số (Playlist)
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Kho Tư liệu Âm bản gốc VOV & Giọng nói Chủ tịch Hồ Chí Minh */}
      <section className="rounded-2xl border border-amber-200 bg-[#FFFDF7] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-extrabold text-rose-950 flex items-center gap-1.5">
              <Headphones className="h-4 w-4 text-rose-700" /> Kho Tư liệu Âm thanh Chính thống &amp; Âm bản lịch sử VOV
            </h3>
            <p className="text-xs text-slate-600">
              Nghe bản thuyết minh nhanh trực tiếp hoặc mở lưu trữ giọng nói gốc Chủ tịch Hồ Chí Minh tại các cổng chính thống.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {OFFICIAL_VOV_AUDIO_ARCHIVES.map((rec) => (
            <div
              key={rec.id}
              className="rounded-2xl border border-amber-200/80 bg-white p-3.5 flex flex-col justify-between gap-2.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded-full text-[10.5px] font-extrabold bg-rose-50 text-rose-800 border border-rose-200">
                    {rec.date}
                  </span>
                  <span className="text-[10.5px] font-semibold text-amber-800 truncate">{rec.provider}</span>
                </div>
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">{rec.title}</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{rec.summary}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1.5 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    hcmVoiceService.setSpeed(playbackSpeed);
                    setIsPlaying(true);
                    void hcmVoiceService.speak(rec.readScript, () => setIsPlaying(false));
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-[11px] font-bold cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" /> Nghe thuyết minh
                </button>
                <a
                  href={rec.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-200 text-[11px] font-bold"
                >
                  Mở nguồn VOV / Lưu trữ <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bộ chọn Lịch 12 tháng */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-rose-700" /> Tra cứu Lịch 12 Tháng — Lời Bác dạy Ngày này Năm xưa
          </p>
          <span className="text-[11px] font-bold text-blue-700">
            Hôm nay: {now.toLocaleDateString('vi-VN')}
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1.5">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => {
            const active = m === selectedMonth;
            return (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setSelectedMonth(m);
                  const first = DAILY_TEACHINGS_36.find((t) => t.month === m);
                  if (first) setActiveId(first.id);
                }}
                className={`rounded-xl py-2 text-xs font-extrabold cursor-pointer transition-colors ${
                  active
                    ? 'bg-rose-700 text-white shadow-2xs'
                    : 'border border-slate-200 bg-[#F8FBFF] text-slate-700 hover:bg-rose-50'
                }`}
              >
                Tháng {m}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chi tiết các số trong tháng được chọn */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {monthItems.map((item) => {
          const isCurrent = item.id === activeItem.id;
          return (
            <article
              key={item.id}
              className={`rounded-3xl border bg-white p-5 space-y-3 transition-all flex flex-col justify-between ${
                isCurrent ? 'border-rose-500 ring-1 ring-rose-200 shadow-sm' : 'border-slate-200 hover:border-blue-300'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-rose-700 px-2.5 py-1 text-xs font-black text-white">
                    {String(item.day).padStart(2, '0')}/{String(item.month).padStart(2, '0')}/{item.year}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => void playEntry(item)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                        isCurrent && isPlaying
                          ? 'bg-amber-400 text-rose-950'
                          : 'border border-blue-200 bg-[#EFF6FF] text-blue-800 hover:bg-blue-100'
                      }`}
                    >
                      {isCurrent && isPlaying ? <Volume2 className="h-3 w-3 animate-pulse" /> : <Headphones className="h-3 w-3" />}
                      {isCurrent && isPlaying ? 'Đang phát' : 'Nghe số này'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      className="rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 p-1.5 text-slate-700 cursor-pointer"
                      title="Sao chép lời Bác dạy"
                    >
                      <LucianCopyCheckIcon copied={copiedId === item.id} size={14} />
                    </button>
                  </div>
                </div>

                <h3 className="text-sm font-extrabold text-slate-900 leading-snug">{item.title}</h3>

                <div className="rounded-2xl border border-amber-200 bg-[#FFFDF7] p-3 space-y-1">
                  <p className="text-[10.5px] font-extrabold uppercase text-rose-800 flex items-center gap-1">
                    <Quote className="h-3 w-3" /> Lời Bác dạy
                  </p>
                  <p className="text-xs italic font-semibold text-slate-900 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-slate-700">
                  <p>
                    <strong className="text-blue-900">Bối cảnh:</strong> {item.context}
                  </p>
                  <p className="rounded-xl bg-emerald-50/70 border border-emerald-100 p-2.5 text-emerald-950">
                    <strong className="inline-flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-emerald-700" /> Liên hệ thực hành:
                    </strong>{' '}
                    {item.application}
                  </p>
                </div>
              </div>

              <p className="text-[10.5px] text-slate-500 pt-2 border-t border-slate-100">
                <strong>Nguồn:</strong> {item.source}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
};
