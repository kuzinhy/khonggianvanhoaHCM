/**
 * Dữ liệu Hệ thống Đa Phương Tiện Không Gian Văn Hóa Hồ Chí Minh
 * 1. Âm vang lời Bác: Bản ghi âm giọng nói lịch sử nguyên bản (VOV & Lưu trữ QG III)
 * 2. Kênh Sáng tạo Trẻ & Video Ngắn: Mô hình truyền thông thanh niên (TikTok / Reels)
 * 3. Tuyển tập Phim tài liệu lịch sử & Điện ảnh Cách mạng
 */

export interface HistoricalSpeechAudio {
  id: string;
  title: string;
  year: string;
  date: string;
  duration: string;
  source: string;
  academicCitation?: string; // Trích dẫn chuẩn chỉ học thuật: Hồ Chí Minh Toàn tập, NXB CTQG Sự thật
  location: string;
  significance: string;
  youtubeId: string;
  audioUrl?: string; // Nếu có file âm thanh
  transcript: string;
  keyQuotes: string[];
  historicalContext: string;
  tags: string[];
}

export interface YouthShortVideo {
  id: string;
  title: string;
  channel: string;
  platform: 'TIKTOK' | 'YOUTUBE_SHORTS' | 'REELS';
  duration: string;
  viewsCount: string;
  likesCount: string;
  thumbnailUrl: string;
  videoUrl: string;
  youtubeId?: string;
  category: 'KE_CHUYEN' | 'LICH_SU' | 'BAI_HOC_DAO_DUC' | 'GEN_Z_NOI_GUONG' | 'DI_TICH_SO';
  categoryLabel: string;
  summary: string;
  scriptNarration: string;
  hashtags: string[];
  takeaway: string;
}

// 1. Kho Bản Ghi Âm Lịch Sử Nguyên Bản "Âm Vang Lời Bác"
export const HISTORICAL_SPEECHES_AUDIO: HistoricalSpeechAudio[] = [
  {
    id: 'speech_01',
    title: 'Tuyên ngôn Độc lập — Khai sinh nước Việt Nam Dân chủ Cộng hòa',
    year: '1945',
    date: '02/09/1945',
    duration: '06:56',
    source: 'Bản ghi âm gốc: Đài Tiếng nói Việt Nam (VOV) & Trung tâm Lưu trữ Quốc gia III',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 1–3, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Quảng trường Ba Đình, Hà Nội',
    significance: 'Văn kiện lập quốc thiêng liêng, chấm dứt chế độ thực dân phong kiến, mở ra kỷ nguyên độc lập tự do cho dân tộc Việt Nam.',
    youtubeId: 'Pjpt7aGiY8E',
    audioUrl: '/assets/audio/speech_01_tuyen_ngon_1945.mp3',
    transcript:
      'Hỡi đồng bào cả nước! Tất cả mọi người đều sinh ra có quyền bình đẳng. Tạo hóa cho họ những quyền không ai có thể xâm phạm được; trong những quyền ấy, có quyền được sống, quyền tự do và quyền mưu cầu hạnh phúc... Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do, độc lập. Toàn thể dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mạng và của cải để giữ vững quyền tự do, độc lập ấy!',
    keyQuotes: [
      'Tôi nói đồng bào nghe rõ không?',
      'Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do, độc lập.',
      'Toàn thể dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mạng và của cải để giữ vững quyền tự do, độc lập ấy.',
    ],
    historicalContext:
      'Chiều ngày 02/9/1945, trước hơn 50 vạn đồng bào tại Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh trang nghiêm đọc bản Tuyên ngôn Độc lập. Giọng nói ấm áp, truyền cảm của Người đã lay động trái tim hàng triệu người dân đất Việt.',
    tags: ['Tuyên ngôn Độc lập', 'Ba Đình', '1945', 'Bảo vật Quốc gia', 'VOV'],
  },
  {
    id: 'speech_02',
    title: 'Lời kêu gọi Toàn quốc kháng chiến — Thà hy sinh tất cả chứ nhất định không chịu mất nước',
    year: '1946',
    date: '19/12/1946',
    duration: '01:37',
    source: 'Bản ghi âm gốc: Đài Tiếng nói Việt Nam (VOV)',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 534, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Làng Vạn Phúc, Hà Đông',
    significance: 'Lời hịch cứu nước hào hùng của non sông, hiệu triệu toàn thể 20 triệu đồng bào đứng lên quyết tử cho Tổ quốc quyết sinh.',
    youtubeId: 'RzTxaGZ4bTw',
    audioUrl: '/assets/audio/speech_02_toan_quoc_khang_chien.mp3',
    transcript:
      'Hỡi đồng bào toàn quốc! Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta lần nữa! Không! Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ. Hỡi đồng bào! Chúng ta phải đứng lên! Bất kỳ đàn ông, đàn bà, bất kỳ người già, người trẻ, không chia tôn giáo, đảng phái, dân tộc. Hễ là người Việt Nam thì phải đứng lên đánh thực dân Pháp để cứu Tổ quốc!',
    keyQuotes: [
      'Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.',
      'Ai có súng dùng súng. Ai có gươm dùng gươm, không có gươm thì dùng cuốc, thuổng, gậy gộc.',
      'Giờ cứu nước đã đến. Ta phải hy sinh đến giọt máu cuối cùng để giữ gìn đất nước.',
    ],
    historicalContext:
      'Đêm 19/12/1946, khi thực dân Pháp bội ước gửi tối hậu thư đòi tước vũ khí của ta tại Hà Nội, Chủ tịch Hồ Chí Minh đã viết và đọc Lời kêu gọi Toàn quốc kháng chiến, phát sóng qua Đài TNVN sáng 20/12/1946.',
    tags: ['Toàn quốc kháng chiến', '1946', 'Vạn Phúc', 'Hịch cứu nước'],
  },
  {
    id: 'speech_03',
    title: 'Lời kêu gọi chống Mỹ cứu nước — Không có gì quý hơn độc lập, tự do!',
    year: '1966',
    date: '17/07/1966',
    duration: '01:13',
    source: 'Bản ghi âm gốc: Đài Tiếng nói Việt Nam (VOV)',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 130–131, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Thủ đô Hà Nội',
    significance: 'Khẳng định chân lý thời đại, đúc kết ý chí sắt đá của toàn dân tộc Việt Nam quyết tâm đánh thắng giặc Mỹ xâm lược.',
    youtubeId: 'sloE3zmHDDc',
    audioUrl: '/assets/audio/speech_03_khong_co_gi_quy_hon.mp3',
    transcript:
      'Chiến tranh có thể kéo dài 5 năm, 10 năm, 20 năm hoặc lâu hơn nữa. Hà Nội, Hải Phòng và một số thành phố, xí nghiệp có thể bị tàn phá, song nhân dân Việt Nam quyết không sợ! Không có gì quý hơn độc lập, tự do! Đến ngày thắng lợi, nhân dân ta sẽ xây dựng lại đất nước ta đàng hoàng hơn, to đẹp hơn!',
    keyQuotes: [
      'Không có gì quý hơn độc lập, tự do!',
      'Hà Nội, Hải Phòng và một số thành phố có thể bị tàn phá, song nhân dân Việt Nam quyết không sợ!',
      'Đến ngày thắng lợi, nhân dân ta sẽ xây dựng lại đất nước ta đàng hoàng hơn, to đẹp hơn!',
    ],
    historicalContext:
      'Năm 1966, đế quốc Mỹ điên cuồng leo thang chiến tranh phá hoại miền Bắc bằng không quân, đe dọa ném bom Hà Nội và Hải Phòng. Giọng nói hào sảng của Bác đã tiếp thêm sức mạnh vô song cho quân dân cả nước.',
    tags: ['Không có gì quý hơn độc lập tự do', '1966', 'Chống Mỹ cứu nước', 'Chân lý bất hủ'],
  },
  {
    id: 'speech_04',
    title: 'Thơ chúc Tết Kỷ Dậu 1969 — Lời căn dặn thiêng liêng cuối cùng',
    year: '1969',
    date: 'Giao thừa Tết Kỷ Dậu (01/01/1969)',
    duration: '02:33',
    source: 'Bản ghi âm gốc: Đài Tiếng nói Việt Nam (VOV)',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 529, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Nhà sàn Bác Hồ, Phủ Chủ tịch, Hà Nội',
    significance: 'Bản ghi âm bài thơ chúc Tết cuối cùng của Bác Hồ gửi đồng bào và chiến sĩ cả nước trước lúc Người đi xa.',
    youtubeId: 'PF9M5F7nWtI',
    audioUrl: '/assets/audio/speech_04_chuc_tet_ky_dau_1969.mp3',
    transcript:
      'Năm qua thắng lợi vẻ vang / Năm nay tiền tuyến chắc càng thắng to / Vì độc lập, vì tự do / Đánh cho Mỹ cút, đánh cho ngụy nhào / Tiến lên! Chiến sĩ, đồng bào / Bắc – Nam sum họp, Xuân nào vui hơn!',
    keyQuotes: [
      'Vì độc lập, vì tự do / Đánh cho Mỹ cút, đánh cho ngụy nhào.',
      'Bắc – Nam sum họp, Xuân nào vui hơn!',
    ],
    historicalContext:
      'Đêm giao thừa Tết Kỷ Dậu 1969, qua làn sóng điện Đài TNVN, toàn thể đồng bào và chiến sĩ cả nước xúc động lắng nghe giọng Bác đọc thơ chúc Tết mang hào khí chiến thắng mùa xuân.',
    tags: ['Thơ chúc Tết 1969', 'Kỷ Dậu', 'Đánh cho Mỹ cút đánh cho ngụy nhào', 'Mùa xuân đại thắng'],
  },
  {
    id: 'speech_05',
    title: 'Bác Hồ nói chuyện với Đại hội Thanh niên — Cần, Kiệm, Liêm, Chính',
    year: '1956',
    date: '15/10/1956',
    duration: '09:02',
    source: 'Tư liệu Âm thanh Trung ương Đoàn & Đài TNVN',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 10, tr. 437–442, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Hà Nội',
    significance: 'Lời căn dặn ân cần đối với thanh niên: Rường cột của nước nhà, xung kích trên mọi mặt trận kiến thiết đất nước.',
    youtubeId: '2wWpvV_wXQg',
    audioUrl: '/assets/audio/speech_05_bac_ho_voi_thanh_nien.mp3',
    transcript:
      'Thanh niên là người chủ tương lai của nước nhà. Nước nhà thịnh hay suy, yếu hay mạnh một phần lớn là do các thanh niên. Thanh niên muốn làm người chủ tương lai cho xứng đáng thì ngay hiện tại phải rèn luyện tinh thần và lực lượng của mình, phải ra sức làm việc để chuẩn bị cái tương lai đó. Đâu cần thanh niên có, việc gì khó thanh niên đi đầu!',
    keyQuotes: [
      'Đâu cần thanh niên có, việc gì khó thanh niên đi đầu!',
      'Thanh niên là người chủ tương lai của nước nhà.',
      'Không có việc gì khó / Chỉ sợ lòng không bền / Đào núi và lấp biển / Quyết chí ắt làm nên.',
    ],
    historicalContext:
      'Chủ tịch Hồ Chí Minh luôn dành tình yêu thương đặc biệt cho thế hệ trẻ. Người căn dặn thanh niên không được kiêu ngạo, phải biết khiêm tốn, siêng năng và không ngừng học hỏi.',
    tags: ['Thanh niên', 'Lời dạy của Bác', 'Thế hệ trẻ', 'Đâu cần thanh niên có'],
  },
  {
    id: 'speech_06',
    title: 'Di chúc của Chủ tịch Hồ Chí Minh — Lời dặn muôn vàn tình thương yêu',
    year: '1969',
    date: 'Công bố 09/1969',
    duration: '08:03',
    source: 'Trung tâm Lưu trữ Quốc gia III & Viện Hồ Chí Minh',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 15, tr. 611–618, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Nhà sàn Phủ Chủ tịch',
    significance: 'Bảo vật Quốc gia vô giá, kết tinh toàn bộ tư tưởng, đạo đức, tâm hồn và tình yêu bao la của Người đối với Đảng, Tổ quốc và nhân loại.',
    youtubeId: 'k32GOQDPWj0',
    audioUrl: '/assets/audio/speech_06_di_chuc_bac_ho.mp3',
    transcript:
      'Trước hết nói về Đảng: Nhờ đoàn kết chặt chẽ, một lòng một dạ phục vụ giai cấp, phục vụ nhân dân... Đoàn kết là một truyền thống cực kỳ quý báu của Đảng và của dân ta. Các đồng chí từ Trung ương đến các chi bộ cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình... Cuối cùng, tôi để lại muôn vàn tình thân yêu cho toàn dân, toàn Đảng, cho toàn thể bộ đội, cho các cháu thanh niên và nhi đồng.',
    keyQuotes: [
      'Giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình.',
      'Đảng ta là một Đảng cầm quyền. Mỗi đảng viên và cán bộ phải thật sự thấm nhuần đạo đức cách mạng, thật sự cần kiệm liêm chính, chí công vô tư.',
      'Tôi để lại muôn vàn tình thân yêu cho toàn dân, toàn Đảng, cho toàn thể bộ đội, cho các cháu thanh niên và nhi đồng.',
    ],
    historicalContext:
      'Từ ngày 10/5/1965 đến tháng 5/1969, đúng vào dịp sinh nhật hàng năm, Bác Hồ đã dành trọn tâm huyết, từng nét bút đắn đo sửa chữa để để lại bản Di chúc thiêng liêng cho toàn dân tộc.',
    tags: ['Di chúc', 'Bảo vật Quốc gia', 'Đoàn kết', 'Đạo đức cách mạng'],
  },
  // ===== BỔ SUNG ĐỢT 2: THÊM 8 BẢN GHI ÂM / LỜI PHÁT BIỂU LỊCH SỬ =====
  {
    id: 'speech_07',
    title: 'Thư kêu gọi đồng bào cả nước Tổng khởi nghĩa — “Đánh tan ách phát xít Nhật”',
    year: '1945',
    date: '18/08/1945',
    duration: '—',
    source: 'Tư liệu Âm thanh: Đài Tiếng nói Việt Nam (VOV) & Trung tâm Lưu trữ Quốc gia III (đang số hóa)',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 4, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Tân Trào, Tuyên Quang',
    significance: 'Lời kêu gọi lịch sử trước thời khắc “nghìn năm có một”, hiệu triệu đồng bào đứng lên Tổng khởi nghĩa giành chính quyền về tay nhân dân.',
    youtubeId: '',
    transcript:
      'Đồng bào ơi! Giờ quyết định cho vận mệnh dân tộc ta đã đến. Toàn quốc đồng bào hãy đứng lên đem sức ta mà tự giải phóng cho ta. Nhiều dân tộc trên thế giới đang ganh đua tiến hóa, đang giành lấy độc lập, tự do. Chúng ta cũng sẽ tiến hóa như thế, nếu đồng bào ta quyết thắng đồng tâm hiệp lực. Hỡi đồng bào toàn quốc, hãy ủng hộ Mặt trận Việt Minh, hãy đứng dưới lá cờ Việt Minh mà tiến lên! Đồng bào hãy đứng lên cầm vũ khí, dùng vũ khí mà đánh thực dân Pháp, đánh phát xít Nhật, cứu nước, cứu dân!',
    keyQuotes: [
      'Giờ quyết định cho vận mệnh dân tộc ta đã đến.',
      'Đem sức ta mà tự giải phóng cho ta.',
      'Đồng bào hãy đứng lên cầm vũ khí, dùng vũ khí mà đánh thực dân Pháp, đánh phát xít Nhật, cứu nước, cứu dân!',
    ],
    historicalContext:
      'Ngay sau khi Nhật hoàng tuyên bố đầu hàng Đồng minh (15/08/1945), Bác tại Tân Trào kêu gọi toàn dân Tổng khởi nghĩa; ngày 19/08/1945 lệnh Tổng khởi nghĩa toàn quốc được phát đi.',
    tags: ['Tổng khởi nghĩa', '1945', 'Tân Trào', 'VOV', 'Giải phóng dân tộc'],
  },
  {
    id: 'speech_08',
    title: 'Lời khai mạc phiên họp đầu tiên Chính phủ Lâm thời — “Một dân tộc dốt là một dân tộc yếu”',
    year: '1945',
    date: '03/09/1945',
    duration: '—',
    source: 'Tư liệu Âm thanh: Đài Tiếng nói Việt Nam (VOV) & Trung tâm Lưu trữ Quốc gia III (đang số hóa)',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 17–22, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Bắc Bộ Phủ, Hà Nội',
    significance: 'Chương trình sáu nhiệm vụ cấp bách của Nhà nước mới: cứu đói, diệt mù chữ, tổng tuyển cử, xây dựng đời sống mới — nền móng của chế độ dân chủ đầu tiên.',
    youtubeId: '',
    transcript:
      'Chúng ta vừa giành lại được độc lập, nhưng giành lại độc lập rồi mà dân còn chết đói, còn chết rét, còn chết ngu thì độc lập cũng chẳng có nghĩa lý gì. Vì vậy phải làm cho dân có ăn có mặc trước đã... Một dân tộc dốt là một dân tộc yếu. Vì vậy tôi đề nghị mở một chiến dịch để chống nạn mù chữ.',
    keyQuotes: [
      'Giành lại được độc lập rồi mà dân còn chết đói, còn chết rét, còn chết ngu thì độc lập cũng chẳng có nghĩa lý gì.',
      'Một dân tộc dốt là một dân tộc yếu.',
      'Tôi xin nhắc lại: Phải làm sao cho công dân ai cũng có cơm ăn áo mặc, ai cũng được học hành.',
    ],
    historicalContext:
      'Sáng 03/09/1945, ngay sau ngày Quốc khánh, Chủ tịch Hồ Chí Minh chủ trì phiên họp đầu tiên Hội đồng Chính phủ tại Bắc Bộ phủ, đề ra sáu nhiệm vụ cấp bách cứu nước trong tình thế “ngàn cân treo sợi tóc”.',
    tags: ['Chính phủ Lâm thời', '1945', 'Bắc Bộ phủ', 'Xóa mù chữ', 'VOV'],
  },
  {
    id: 'speech_09',
    title: 'Lời kêu gọi quốc dân đi bỏ phiếu Tổng tuyển cử đầu tiên của nước Việt Nam',
    year: '1946',
    date: '05/01/1946',
    duration: '—',
    source: 'Tư liệu Âm thanh: Đài Tiếng nói Việt Nam (VOV) & Trung tâm Lưu trữ Quốc gia III (đang số hóa)',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 140, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Toàn quốc',
    significance: 'Tiếng gọi dân chủ đầu tiên của một nước thuộc địa mới độc lập — chứng minh quyền dân chủ thực sự thuộc về nhân dân Việt Nam.',
    youtubeId: '',
    transcript:
      'Ngày mai là một ngày vui sướng của đồng bào ta, vì ngày mai là ngày Tổng tuyển cử, vì ngày mai là một ngày đầu tiên trong lịch sử Việt Nam mà nhân dân ta bắt đầu hưởng dụng quyền dân chủ của mình. Ngày mai đồng bào ta sẽ cử ra những đại biểu xứng đáng của mình để lo cho Tổ quốc, lo cho dân tộc. Vì vậy, đồng bào hãy đi bỏ phiếu, hãy cử người tốt, người tài ra làm việc cho nước.',
    keyQuotes: [
      'Ngày mai là một ngày vui sướng của đồng bào ta, vì ngày mai là ngày Tổng tuyển cử.',
      'Đồng bào hãy đi bỏ phiếu, hãy cử người tốt, người tài ra làm việc cho nước.',
    ],
    historicalContext:
      'Cuộc Tổng tuyển cử Quốc hội khóa I diễn ra ngày 06/01/1946 với hơn 89% cử tri tham gia; hơn 3 triệu phiếu bầu, bầu ra 333 đại biểu quốc hội.',
    tags: ['Tổng tuyển cử', '1946', 'Dân chủ', 'VOV', 'Quốc hội khóa I'],
  },
  {
    id: 'speech_10',
    title: 'Chỉ thị kháng chiến kiến quốc — “Dân tộc trên hết, Tổ quốc trên hết”',
    year: '1945',
    date: '25/11/1945',
    duration: '—',
    source: 'Tư liệu Âm thanh: Đài Tiếng nói Việt Nam (VOV) & Trung tâm Lưu trữ Quốc gia III (đang số hóa)',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 534, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Hà Nội — Đài TNVN',
    significance: 'Tuyên ngôn kháng chiến của chính quyền dân chủ đầu tiên, xác lập tư thế dân tộc trước âm mưu tái chiếm của thực dân Pháp.',
    youtubeId: '',
    transcript:
      'Nay đã rõ: nước ta muốn cường thịnh thì phải cách mạng, muốn cách mạng thì phải đánh đổ thực dân Pháp, đánh đổ bọn phong kiến đã đầu hàng. Dân tộc trên hết, Tổ quốc trên hết. Đồng bào phải chuẩn bị sẵn sàng để chiến đấu, không sợ hy sinh, không sợ gian khổ, quyết chiến quyết thắng!',
    keyQuotes: [
      'Dân tộc trên hết, Tổ quốc trên hết.',
      'Nước ta muốn cường thịnh thì phải cách mạng, muốn cách mạng thì phải đánh đổ thực dân Pháp.',
    ],
    historicalContext:
      'Sau khi Pháp đổ quân vào Sài Gòn và tái chiếm Nam Bộ, Bác ban hành Chỉ thị kháng chiến kiến quốc; đây là nền tảng tư tưởng cho Lời kêu gọi Toàn quốc kháng chiến ngày 19/12/1946.',
    tags: ['Chỉ thị kháng chiến kiến quốc', '1945', 'Kháng chiến chống Pháp', 'VOV'],
  },
  {
    id: 'speech_11',
    title: 'Lời tuyên bố với Quốc dân sau khi trở về từ Pháp — Quyết tâm thống nhất Tổ quốc',
    year: '1946',
    date: '23/10/1946',
    duration: '—',
    source: 'Tư liệu Âm thanh: Đài Tiếng nói Việt Nam (VOV) & Trung tâm Lưu trữ Quốc gia III (đang số hóa)',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 4, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Hà Nội',
    significance: 'Tuyên bố ngoại giao và lòng yêu nước kiên định trước quốc dân sau chuyến đi đàm phán Fontainebleau thất bại, báo trước trận chiến tranh bảo vệ nền độc lập.',
    youtubeId: '',
    transcript:
      'Một ngày mà tổ quốc chưa thống nhất, đồng bào còn chịu khổ, là một ngày tôi ăn không ngon, ngủ không yên. Tôi trân trọng hứa với đồng bào rằng: Với quyết tâm của đồng bào, với quyết tâm của toàn thể nhân dân, Nam bộ nhất định trở lại cùng thân ái chung trong lòng tổ quốc. Chúng ta phải đoàn kết lại đánh đổ bọn thực dân xâm lược, bảo vệ non sông đất nước!',
    keyQuotes: [
      'Một ngày mà tổ quốc chưa thống nhất, đồng bào còn chịu khổ, là một ngày tôi ăn không ngon, ngủ không yên.',
      'Nam bộ nhất định trở lại cùng thân ái chung trong lòng tổ quốc.',
    ],
    historicalContext:
      'Sau Hội nghị Fontainebleau (7/9/1946) bế tắc, thực dân Pháp liên tiếp gây hấn ở Nam Bộ và chuẩn bị tái chiếm miền Bắc; Bác về nước báo cáo và kêu gọi kháng chiến.',
    tags: ['Fontainebleau', '1946', 'Nam Bộ', 'Độc lập', 'VOV'],
  },
  {
    id: 'speech_12',
    title: 'Phát biểu tại Hội nghị Văn hóa toàn quốc lần thứ nhất — “Văn hóa soi đường cho quốc dân đi”',
    year: '1946',
    date: '24/11/1946',
    duration: '—',
    source: 'Tư liệu Âm thanh: Đài Tiếng nói Việt Nam (VOV) & Trung tâm Lưu trữ Quốc gia III (đang số hóa)',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 515–516, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Nhà hát Lớn Hà Nội',
    significance: 'Định hướng văn hóa Việt Nam thời kỳ đầu: văn hóa là con đường nâng cao dân trí, xây dựng con người mới cách mạng phục vụ kháng chiến.',
    youtubeId: '',
    transcript:
      'Văn hóa soi đường cho quốc dân đi. Văn hóa phải phục vụ nhân dân, phục vụ cách mạng và kháng chiến. Chúng ta phải xây dựng một nền văn hóa mới Việt Nam, một nền văn hóa của dân tộc Việt Nam, của nhân dân Việt Nam, của kháng chiến Việt Nam!',
    keyQuotes: [
      'Văn hóa soi đường cho quốc dân đi.',
      'Chúng ta phải xây dựng một nền văn hóa mới Việt Nam, một nền văn hóa của dân tộc Việt Nam.',
    ],
    historicalContext:
      'Hội nghị Văn hóa toàn quốc lần thứ nhất họp từ 24/11/1946 tại Nhà hát Lớn Hà Nội giữa lúc toàn quốc kháng chiến chống Pháp; Bác chỉ rõ văn hóa là vũ khí tư tưởng.',
    tags: ['Hội nghị Văn hóa', '1946', 'Văn hóa mới', 'Dân trí', 'VOV'],
  },
  {
    id: 'speech_13',
    title: 'Diễn văn khai mạc Đại hội đại biểu toàn quốc lần thứ III của Đảng — “Nam Bắc một nhà”',
    year: '1960',
    date: '05/09/1960',
    duration: '—',
    source: 'Tư liệu Âm thanh: Đài Tiếng nói Việt Nam (VOV) & Trung tâm Lưu trữ Quốc gia III (đang số hóa)',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 12, tr. 221–222, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Thủ đô Hà Nội',
    significance: 'Đường lối chiến lược hai nhiệm vụ cách mạng được khẳng định: xây dựng CNXH ở miền Bắc và đấu tranh giải phóng miền Nam, thống nhất Tổ quốc.',
    youtubeId: '',
    transcript:
      'Dân tộc ta là một, nước Việt Nam là một. Nhân dân ta nhất định sẽ vượt tất cả mọi khó khăn và thực hiện kỳ được “thống nhất nước nhà, Nam Bắc một nhà”. Trong giai đoạn hiện tại, Đảng ta phải tiến hành đồng thời hai nhiệm vụ chiến lược: cách mạng xã hội chủ nghĩa ở miền Bắc và cách mạng dân tộc dân chủ nhân dân ở miền Nam!',
    keyQuotes: [
      'Dân tộc ta là một, nước Việt Nam là một.',
      'Thống nhất nước nhà, Nam Bắc một nhà.',
    ],
    historicalContext:
      'Đại hội III (5–10/09/1960) diễn ra giữa lúc phong trào Đồng Khởi ở miền Nam lên cao và miền Bắc chuẩn bị Kế hoạch 5 năm lần thứ nhất (1961–1965).',
    tags: ['Đại hội III', '1960', 'Hai nhiệm vụ chiến lược', 'Thống nhất Tổ quốc', 'VOV'],
  },
  {
    id: 'speech_14',
    title: 'Thư căn dặn “5 Điều Bác Hồ dạy” thiếu niên, nhi đồng toàn quốc',
    year: '1961',
    date: '15/05/1961',
    duration: '—',
    source: 'Tư liệu Âm thanh: Đài Tiếng nói Việt Nam (VOV) & Trung tâm Lưu trữ Quốc gia III (đang số hóa)',
    academicCitation: 'Hồ Chí Minh Toàn tập, Tập 13, tr. 227, NXB Chính trị quốc gia Sự thật, Hà Nội, 2011.',
    location: 'Hà Nội — Toàn quốc',
    significance: 'Năm điều ngắn gọn, súc tích gửi thiếu niên, nhi đồng nhân kỷ niệm 20 năm ngày thành lập Đội Thiếu niên Tiền phong — phương châm tu dưỡng của nhiều thế hệ trẻ Việt Nam.',
    youtubeId: '',
    transcript:
      'Yêu Tổ quốc, yêu đồng bào / Học tập tốt, lao động tốt / Đoàn kết tốt, kỷ luật tốt / Giữ gìn vệ sinh thật tốt / Khiêm tốn, thật thà, dũng cảm. Bác kỳ vọng các cháu thực hiện tốt những điều này để trở thành những công dân tốt, những chiến sĩ tiên phong trong công cuộc xây dựng và bảo vệ Tổ quốc!',
    keyQuotes: [
      'Yêu Tổ quốc, yêu đồng bào / Học tập tốt, lao động tốt / Đoàn kết tốt, kỷ luật tốt.',
      'Khiêm tốn, thật thà, dũng cảm.',
    ],
    historicalContext:
      'Nhân kỷ niệm 20 năm ngày thành lập Đội Thiếu niên Tiền phong (15/5/1941–15/5/1961), Bác gửi thư căn dặn thiếu niên, nhi đồng toàn quốc trong bối cảnh cả nước đẩy mạnh sự nghiệp giáo dục thế hệ măng non.',
    tags: ['5 Điều Bác Hồ dạy', 'Thiếu niên', '1961', 'Đội TNTP', 'VOV'],
  },
];

// 2. Kênh Sáng Tạo Trẻ & Video Ngắn (Shorts / Reels - Tinh thần "Đẹp Nhất Tên Người")
export const YOUTH_SHORT_VIDEOS: YouthShortVideo[] = [
  {
    id: 'short_01',
    title: '30 năm bôn ba cứu nước của Bác tóm tắt trong 90 giây',
    channel: 'Tuổi Trẻ Tuyên Giáo & USSH Youth',
    platform: 'TIKTOK',
    duration: '01:30',
    viewsCount: '1.2M',
    likesCount: '148.5K',
    thumbnailUrl: '/assets/hcm-space/ben-nha-rong-06.jpg',
    videoUrl: 'https://www.tiktok.com/@depnhattennguoi_ussh',
    youtubeId: 'Pjpt7aGiY8E',
    category: 'LICH_SU',
    categoryLabel: 'Lịch sử qua góc nhìn trẻ',
    summary: 'Infographic chuyển động tóm lược 10 chặng đường bôn ba qua gần 30 quốc gia trên 4 châu lục của người thanh niên Văn Ba.',
    scriptNarration:
      'Ngày 5/6/1911, từ Bến Nhà Rồng, anh Ba 21 tuổi xuống tàu với hai bàn tay trắng. 30 năm sau, Người trở về Pác Bó với kim chỉ nam độc lập tự do cho Tổ quốc!',
    hashtags: ['#BacHo', '#DepNhatTenNguoi', '#LichSuVietNam', '#GenZYeuNuoc', '#BenNhaRong'],
    takeaway: 'Ý chí dấn thân, không ngại gian khó của tuổi trẻ vì lý tưởng lớn.',
  },
  {
    id: 'short_02',
    title: 'Bí mật căn nhà số 5 Châu Văn Liêm — Nơi Bác ở trước khi xuất dương',
    channel: 'Khám Phá Di Sản Sài Gòn',
    platform: 'TIKTOK',
    duration: '01:15',
    viewsCount: '890K',
    likesCount: '95.2K',
    thumbnailUrl: '/assets/hcm-space/khu-pho.jpg',
    videoUrl: 'https://www.tiktok.com/@depnhattennguoi_ussh',
    youtubeId: 'wzJbUfNfG4E',
    category: 'DI_TICH_SO',
    categoryLabel: 'Check-in Địa chỉ đỏ',
    summary: 'Tour dạo quanh căn nhà phố cổ Quận 5, ngắm nhìn chiếc giường gỗ, bàn trà mộc mạc lưu dấu bước chân thầy giáo Thành năm 1911.',
    scriptNarration:
      'Giữa lòng Chợ Lớn sầm uất có một căn nhà hai tầng cổ kính ít người để ý. Đó chính là phân hiệu Liên Thành Thương Quán, nơi Bác Hồ đã lưu lại những tháng ngày cuối cùng trước khi ra đi.',
    hashtags: ['#DiaChiDo', '#SaiGonXua', '#ChauVanLiem', '#KhongGianVanHoaHCM'],
    takeaway: 'Trân trọng các giá trị lịch sử ngay giữa lòng phố thị hiện đại.',
  },
  {
    id: 'short_03',
    title: 'Đôi dép cao su của Bác Hồ và bài học "Sống xanh - Tiết kiệm" cho Gen Z',
    channel: 'Góc Nhìn Sinh Viên',
    platform: 'REELS',
    duration: '01:05',
    viewsCount: '675K',
    likesCount: '82.4K',
    thumbnailUrl: '/assets/hcm-space/tieusu3-1920.png',
    videoUrl: 'https://www.tiktok.com/@depnhattennguoi_ussh',
    youtubeId: 'bB532b2gPzs',
    category: 'BAI_HOC_DAO_DUC',
    categoryLabel: 'Lối sống văn minh',
    summary: 'Câu chuyện đôi dép lốp ra đời từ năm 1947 gắn bó suốt 20 năm cùng Bác, liên hệ với lối sống tối giản và bảo vệ môi trường của giới trẻ hôm nay.',
    scriptNarration:
      'Đôi dép lốp giản dị của Bác không chỉ là biểu tượng tiết kiệm, mà còn là bài học về sự tự tin, liêm khiết và hòa mình với nhân dân.',
    hashtags: ['#HocTapBacHo', '#LoiSongToiGia', '#GenZSongXanh', '#QuyDinh144'],
    takeaway: 'Thực hành tiết kiệm, giản dị và không lãng phí theo Quy định 144-QĐ/TW.',
  },
  {
    id: 'short_04',
    title: 'Bản Yêu sách 8 điểm 1919 — Khi chàng trai 29 tuổi làm rung chuyển Versailles',
    channel: 'Sử Ca Việt Nam',
    platform: 'YOUTUBE_SHORTS',
    duration: '01:28',
    viewsCount: '1.5M',
    likesCount: '162K',
    thumbnailUrl: '/assets/hcm-space/tieusu2-1919.png',
    videoUrl: 'https://www.tiktok.com/@depnhattennguoi_ussh',
    youtubeId: 'gJd-I-vg2aA',
    category: 'KE_CHUYEN',
    categoryLabel: 'Kể chuyện vĩ nhân',
    summary: 'Câu chuyện Người thanh niên Nguyễn Ái Quốc mặc bộ âu phục thuê đàng hoàng bước vào sào huyệt các cường quốc đế quốc đòi tự do cho dân tộc.',
    scriptNarration:
      'Không súng đạn, chỉ với bản Yêu sách 8 điểm và lòng tự tôn dân tộc, Nguyễn Ái Quốc đã khiến toàn nước Pháp và giới cầm quyền quốc tế phải nhắc tên Việt Nam!',
    hashtags: ['#NguyenAiQuoc', '#Versailles1919', '#NgoaiGiaoVietNam', '#TuHaoDanToc'],
    takeaway: 'Bản lĩnh ngoại giao, sự kiên định bảo vệ quyền lợi quốc gia dân tộc.',
  },
  {
    id: 'short_05',
    title: 'Thử thách 21 ngày nói lời đẹp, làm việc tử tế theo gương Bác',
    channel: 'Đoàn Thanh Niên & Tuyên Giáo Số',
    platform: 'TIKTOK',
    duration: '01:10',
    viewsCount: '520K',
    likesCount: '64.8K',
    thumbnailUrl: '/assets/hcm-space/chandungbac.png',
    videoUrl: 'https://www.tiktok.com/@depnhattennguoi_ussh',
    youtubeId: 'kiV65do4zD4',
    category: 'GEN_Z_NOI_GUONG',
    categoryLabel: 'Hành động đẹp mỗi ngày',
    summary: 'Chiến dịch lan tỏa văn hóa ứng xử chuẩn mực trong học đường và công sở: Đúng giờ, lắng nghe, giúp đỡ đồng nghiệp và nói không với tin giả.',
    scriptNarration:
      'Học Bác không ở đâu xa: Đó là 5 phút đúng giờ mỗi sáng, nụ cười niềm nở khi tiếp xúc nhân dân, và sự trung thực trong từng công việc nhỏ.',
    hashtags: ['#ThuThach21Ngay', '#TuHaoThanhNienHCM', '#ChiThi07', '#HanhDongDep'],
    takeaway: 'Chuyển hóa nhận thức thành hành động cụ thể, thiết thực hàng ngày.',
  },
  {
    id: 'short_06',
    title: 'Tour thực tế ảo 3D: Khám phá Không gian Văn hóa Hồ Chí Minh trong 60 giây',
    channel: 'Chuyển Đổi Số Tuyên Giáo',
    platform: 'REELS',
    duration: '01:00',
    viewsCount: '430K',
    likesCount: '51.3K',
    thumbnailUrl: '/assets/hcm-space/khu-pho.jpg',
    videoUrl: 'https://www.tiktok.com/@depnhattennguoi_ussh',
    youtubeId: 'Pjpt7aGiY8E',
    category: 'DI_TICH_SO',
    categoryLabel: 'Công nghệ số bảo tàng',
    summary: 'Trải nghiệm bảo tàng ảo 3D 8 chuyên đề, lật mở 15 tập Toàn tập và tra cứu bản đồ cứu nước chỉ với một chạm trên smartphone.',
    scriptNarration:
      'Không cần đi xa, chỉ cần một chiếc điện thoại, bạn có thể bước vào bảo tàng 3D, nghe giọng Bác đọc Tuyên ngôn Độc lập và tra cứu hàng ngàn trang tư liệu quý!',
    hashtags: ['#VirtualTour3D', '#ChuyenDoiSo', '#BaoTangAo', '#KhongGianSoHCM'],
    takeaway: 'Ứng dụng công nghệ số đưa di sản của Bác đến gần hơn với thế hệ trẻ.',
  },
  // ===== BỔ SUNG ĐỢT 2: THÊM 5 VIDEO NGẮN LỊCH SỬ & GIÁO DỤC =====
  {
    id: 'short_07',
    title: '“Đem sức ta mà tự giải phóng cho ta” — Lời kêu gọi Tổng khởi nghĩa 19/8/1945',
    channel: 'Sử Ca Việt Nam',
    platform: 'TIKTOK',
    duration: '01:00',
    viewsCount: '—',
    likesCount: '—',
    thumbnailUrl: '/assets/hcm-space/nha-rong.jpg',
    videoUrl: 'https://www.tiktok.com/@depnhattennguoi_ussh',
    category: 'LICH_SU',
    categoryLabel: 'Lịch sử qua góc nhìn trẻ',
    summary: 'Khoảnh khắc “nghìn năm có một” khi Chủ tịch Hồ Chí Minh kêu gọi toàn dân đứng lên Tổng khởi nghĩa giành độc lập tự do cho Tổ quốc.',
    scriptNarration:
      'Ngày 19/8/1945, trên làn sóng Đài Tiếng nói Việt Nam, giọng Bác vang lên: “Giờ quyết định cho vận mệnh dân tộc ta đã đến… Đem sức ta mà tự giải phóng cho ta!” Cả nước đứng lên, cả nước thắng lợi!',
    hashtags: ['#TongKhoiNghia', '#NgayDocLap', '#BacHo', '#LichSuVietNam', '#NgayQuocKhanh'],
    takeaway: 'Ý chí tự lực tự cường và quyết tâm giành độc lập của toàn dân tộc.',
  },
  {
    id: 'short_08',
    title: '“Một dân tộc dốt là một dân tộc yếu” — 6 nhiệm vụ của Nhà nước mới 03/9/1945',
    channel: 'Tuổi Trẻ Tuyên Giáo & USSH Youth',
    platform: 'YOUTUBE_SHORTS',
    duration: '01:00',
    viewsCount: '—',
    likesCount: '—',
    thumbnailUrl: '/assets/hcm-space/chandungbac.png',
    videoUrl: 'https://www.tiktok.com/@depnhattennguoi_ussh',
    category: 'BAI_HOC_DAO_DUC',
    categoryLabel: 'Lối sống văn minh',
    summary: 'Chương trình sáu nhiệm vụ cấp bách do Chủ tịch Hồ Chí Minh đề ra ngay sau ngày Quốc khánh: cứu đói, diệt mù chữ, tổng tuyển cử và xây dựng đời sống mới.',
    scriptNarration:
      'Giành được độc lập rồi mà dân còn chết đói, còn chết ngu thì độc lập cũng chẳng có nghĩa gì! Bác lập tức mở chiến dịch xóa mù chữ và kêu gọi toàn dân tham gia Tổng tuyển cử.',
    hashtags: ['#MotDanToCdot', '#XoaMuChu', '#BinhDanHocVu', '#HocTapBacHo', '#DoiSongMoi'],
    takeaway: 'Giáo dục là vũ khí mạnh nhất: dân tộc muốn hưng thịnh phải xây dựng con người có học, có văn hóa.',
  },
  {
    id: 'short_09',
    title: 'Từ Versailles 1919 đến Tuyên ngôn 1945 — 26 năm theo đuổi độc lập',
    channel: 'Khám Phá Di Sản Sài Gòn',
    platform: 'REELS',
    duration: '01:05',
    viewsCount: '—',
    likesCount: '—',
    thumbnailUrl: '/assets/hcm-space/tieusu2-1919.png',
    videoUrl: 'https://www.tiktok.com/@depnhattennguoi_ussh',
    category: 'KE_CHUYEN',
    categoryLabel: 'Kể chuyện vĩ nhân',
    summary: 'Câu chuyện hành trình chàng trai 29 tuổi đứng giữa Hội nghị Versailles đòi tự do cho dân tộc đến ngày đứng trên Quảng trường Ba Đình đọc Tuyên ngôn Độc lập.',
    scriptNarration:
      '1919: Nguyễn Ái Quốc ký Bản Yêu sách 8 điểm tại Versailles. 1945: Bác Hồ đọc Tuyên ngôn Độc lập tại Ba Đình. 26 năm một lẽ đi, một niềm tin: độc lập tự do cho dân tộc Việt Nam!',
    hashtags: ['#NguyenAiQuoc', '#BanYeuSach', '#TuyenNgonDocLap', '#BienGioiSuThat', '#KenhNguyenAiQuoc'],
    takeaway: 'Kiên trì theo đuổi lý tưởng suốt đời, biến “trông cậy vào lực lượng của bản thân mình” thành hiện thực.',
  },
  {
    id: 'short_10',
    title: 'Nhà sàn Phủ Chủ tịch — Bài học giản dị, cần kiệm của vị Lãnh tụ',
    channel: 'Góc Nhìn Sinh Viên',
    platform: 'TIKTOK',
    duration: '01:00',
    viewsCount: '—',
    likesCount: '—',
    thumbnailUrl: '/assets/hcm-space/khu-pho.jpg',
    videoUrl: 'https://www.tiktok.com/@depnhattennguoi_ussh',
    category: 'DI_TICH_SO',
    categoryLabel: 'Check-in Địa chỉ đỏ',
    summary: 'Khám phá nhà sàn gỗ hai tầng bên ao cá nơi Bác sống và làm việc suốt 11 năm cuối đời — biểu tượng lối sống cần, kiệm, liêm, chính giữa thủ đô Hà Nội.',
    scriptNarration:
      'Chỉ vài bước chân từ Dinh Độc Lập, nhà sàn của Bác có giường gỗ đơn sơ, bàn trà nhỏ và vườn rau. Người từng nói: “Tôi chỉ có một sự ham muốn… là nước ta được độc lập, dân ta được tự do.”',
    hashtags: ['#NhaSanBacHo', '#KhuDiTichChuTich', '#CanKiemLiêmChinh', '#CheckInDiaChiDo', '#SongGianDi'],
    takeaway: 'Sống giản dị không có nghĩa là nhỏ bé: đó là sức mạnh tinh thần và đạo đức của người cầm quyền.',
  },
  {
    id: 'short_11',
    title: '“5 Điều Bác Hồ dạy” — Thử thách 21 ngày học tập của thế hệ trẻ',
    channel: 'Đoàn Thanh Niên & Tuyên Giáo Số',
    platform: 'YOUTUBE_SHORTS',
    duration: '01:00',
    viewsCount: '—',
    likesCount: '—',
    thumbnailUrl: '/assets/hcm-space/chandungbac.png',
    videoUrl: 'https://www.tiktok.com/@depnhattennguoi_ussh',
    category: 'GEN_Z_NOI_GUONG',
    categoryLabel: 'Hành động đẹp mỗi ngày',
    summary: 'Từ thư gửi thiếu niên, nhi đồng năm 1961: “Yêu Tổ quốc, yêu đồng bào — Học tập tốt, lao động tốt — Đoàn kết tốt, kỷ luật tốt — Khiêm tốn, thật thà, dũng cảm.”',
    scriptNarration:
      'Năm 1961 Bác gửi thư dặn năm điều ngắn gọn cho thiếu niên cả nước. Hơn 60 năm sau, năm điều ấy vẫn là kim chỉ nam cho học sinh, sinh viên học tập và rèn luyện hằng ngày!',
    hashtags: ['#NamDieuBacHoDay', '#ThieuNienTienPhong', '#HocTapTot', '#TuHaoTheHeTre', '#BanXanh'],
    takeaway: 'Năm điều nhỏ, một nhân cách lớn: tu dưỡng đạo đức và ý chí từ những việc hằng ngày.',
  },
];
