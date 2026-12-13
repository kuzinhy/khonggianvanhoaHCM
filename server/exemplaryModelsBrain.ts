import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export type ModelSector =
  | 'KHU_PHO'
  | 'CO_QUAN_UBND'
  | 'TRUONG_HOC'
  | 'Y_TE'
  | 'TON_GIAO'
  | 'DOANH_NGHIEP'
  | 'LLVT'
  | 'TRUYEN_THONG_SO';

export interface CrossUnitExemplaryModel {
  id: string;
  name: string;
  originUnit: string;
  locality: string;
  sector: ModelSector;
  sectorLabel: string;
  pillar: 'DOI_MOI' | 'CONG_VU' | 'PHUC_VU_DAN';
  summary: string;
  keyPractices: string[];
  measurableImpact: string;
  hcmLesson: string;
  tags: string[];
  sourceDoc: string;
  isCustomContribution?: boolean;
  createdAt: string;
}

export const MODEL_SECTOR_LABELS: Record<ModelSector, string> = {
  KHU_PHO: 'Phường / Xã / Khu phố',
  CO_QUAN_UBND: 'Hành chính công / UBND',
  TRUONG_HOC: 'Trường học / Giáo dục / Đoàn TN',
  Y_TE: 'Y tế / Bệnh viện',
  TON_GIAO: 'Cơ sở Tôn giáo / Tín ngưỡng',
  DOANH_NGHIEP: 'Doanh nghiệp / Nhà trọ / Chợ',
  LLVT: 'Lực lượng Vũ trang / Công an',
  TRUYEN_THONG_SO: 'Bảo tàng / Báo chí / Không gian số',
};

/**
 * Kho tri thức gốc: Các mô hình Không gian Văn hóa Hồ Chí Minh & Thực hành Chỉ thị 07
 * tiêu biểu từ các đơn vị trong TP.HCM (mở rộng) và toàn quốc, dùng làm ngữ cảnh RAG cho Gemini AI.
 */
export const CURATED_CROSS_UNIT_MODELS: CrossUnitExemplaryModel[] = [
  {
    id: 'cu-01',
    name: 'Trạm Cà phê số — "Bình dân học vụ số 4.0" gắn mã QR KGVH',
    originUnit: 'Đảng ủy các phường/xã & Tổ Công nghệ số cộng đồng TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'KHU_PHO',
    sectorLabel: MODEL_SECTOR_LABELS.KHU_PHO,
    pillar: 'DOI_MOI',
    summary:
      'Tổ chức điểm hỗ trợ công nghệ thân thiện vào sáng cuối tuần giúp người cao tuổi, tiểu thương cài VNeID, nộp dịch vụ công trực tuyến, phòng chống lừa đảo mạng và quét QR đọc chuyện Bác Hồ.',
    keyPractices: [
      'Đoàn viên và Tổ Công nghệ số trực cầm tay chỉ việc 2 giờ mỗi sáng thứ Bảy/Chủ nhật tại nhà văn hóa hoặc quán cà phê cộng đồng.',
      'Lồng ghép bảng mã QR nghe giọng đọc chuyện kể Bác Hồ trong lúc bà con chờ xử lý hồ sơ.',
    ],
    measurableImpact: 'Hỗ trợ 40–120 lượt người dân/tháng nộp hồ sơ trực tuyến thành công; tăng tỷ lệ hài lòng dịch vụ công.',
    hcmLesson: '“Một dân tộc dốt là một dân tộc yếu” — tiếp nối Bình dân học vụ trong kỷ nguyên số.',
    tags: ['chuyển đổi số', 'vneid', 'dịch vụ công', 'người cao tuổi', 'tiểu thương', 'qr', 'cà phê số'],
    sourceDoc: 'Kỷ yếu Hội thảo Khoa học Ban Tuyên giáo & Dân vận Thành ủy TP.HCM (12/2026)',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-02',
    name: 'Phong trào "60 phút vì cộng đồng" — Tuyến hẻm Sáng · Xanh · Sạch · Đẹp',
    originUnit: 'Đảng ủy phường Phước Thắng, Vũng Tàu, Cầu Ông Lãnh',
    locality: 'TP. Hồ Chí Minh',
    sector: 'KHU_PHO',
    sectorLabel: MODEL_SECTOR_LABELS.KHU_PHO,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Cán bộ, đảng viên dành 60 phút sáng cuối tuần trực tiếp cùng người dân khu phố dọn vệ sinh, xóa điểm rác tự phát, trồng cây xanh và gắn bảng trích lời Bác dạy tại đầu hẻm.',
    keyPractices: [
      'Bí thư Chi bộ và cán bộ phường trực tiếp cầm chổi làm cùng dân thay vì chỉ phát động văn bản.',
      'Gắn bảng QR lời Bác về bảo vệ môi trường & công khai kết quả chỉnh trang tuyến hẻm kiểu mẫu.',
    ],
    measurableImpact: 'Xóa bỏ 100% điểm rác tự phát tại các tuyến hẻm đăng ký; nâng cao sự gắn kết cấp ủy – nhân dân.',
    hcmLesson: '“Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền”.',
    tags: ['môi trường', 'tuyến hẻm', 'rác thải', 'xanh sạch đẹp', '60 phút', 'dân vận khéo', 'khu phố'],
    sourceDoc: 'Kỷ yếu Hội thảo Khoa học TP.HCM (12/2026) — Phần III',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-03',
    name: 'Cà phê sáng với Nhân dân — "Tháng nghe dân nói"',
    originUnit: 'Ủy ban MTTQ Việt Nam TP.HCM & Đảng ủy các phường/xã',
    locality: 'TP. Hồ Chí Minh',
    sector: 'KHU_PHO',
    sectorLabel: MODEL_SECTOR_LABELS.KHU_PHO,
    pillar: 'CONG_VU',
    summary:
      'Lãnh đạo cấp ủy, chính quyền tổ chức gặp gỡ thân mật bên tách cà phê sáng ngay tại khu phố, không rào cản hành chính, để lắng nghe kiến nghị dân sinh và công khai tiến độ giải quyết theo "6 rõ".',
    keyPractices: [
      'Tổ chức luân phiên sáng thứ Bảy tại các khu phố, ghi nhận trực tiếp ý kiến của bà con vào sổ theo dõi 6 Rõ.',
      'Công khai kết quả xử lý kiến nghị trong vòng 7 ngày và báo cáo lại ở kỳ sinh hoạt kế tiếp.',
    ],
    measurableImpact: 'Giải quyết dứt điểm 85–95% kiến nghị dân sinh ngay từ cơ sở, không để phát sinh khiếu nại vượt cấp.',
    hcmLesson: '“Dễ trăm lần không dân cũng chịu, khó vạn lần dân liệu cũng xong”.',
    tags: ['đối thoại', 'lắng nghe dân', 'kiến nghị', 'dân sinh', 'cà phê sáng', 'mttq', 'chi bộ'],
    sourceDoc: 'Kỷ yếu Hội thảo Khoa học TP.HCM (12/2026) — Ủy ban MTTQ TP.HCM',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-04',
    name: 'Bản đồ nhân ái & Ngân hàng thiết bị y tế cộng đồng dùng chung',
    originUnit: 'Đảng ủy phường Bến Cát, Long Hải, Xuyên Mộc, Bắc Tân Uyên',
    locality: 'TP. Hồ Chí Minh',
    sector: 'KHU_PHO',
    sectorLabel: MODEL_SECTOR_LABELS.KHU_PHO,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Số hóa danh sách hộ khó khăn, người yếu thế thành "Bản đồ nhân ái" để kết nối đúng mạnh thường quân; xây dựng kho xe lăn, giường bệnh, máy đo huyết áp cho mượn miễn phí tại nhà văn hóa khu phố.',
    keyPractices: [
      'Cập nhật minh bạch hoàn cảnh cần hỗ trợ theo từng khu phố, tránh trùng lặp hoặc bỏ sót.',
      'Vận động xã hội hóa thiết bị y tế thiết yếu, bàn giao và bảo dưỡng định kỳ cho người dân mượn 0 đồng.',
    ],
    measurableImpact: 'Giúp hàng trăm hộ nghèo tiết kiệm chi phí chăm sóc người bệnh; kết nối an sinh bền vững.',
    hcmLesson: '“Thương yêu đồng bào như ruột thịt” — lá lành đùm lá rách trong khu dân cư.',
    tags: ['an sinh', 'bản đồ nhân ái', 'thiết bị y tế', 'xe lăn', 'hộ nghèo', 'thiện nguyện', '0 đồng'],
    sourceDoc: 'Kỷ yếu Hội thảo Khoa học TP.HCM (12/2026) — Phần III',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-05',
    name: 'Chuẩn mực công vụ "4 Xin – 4 Luôn" & Số hóa song hành chứng thực',
    originUnit: 'Đảng ủy UBND TP.HCM & Sở Nội vụ TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'CO_QUAN_UBND',
    sectorLabel: MODEL_SECTOR_LABELS.CO_QUAN_UBND,
    pillar: 'CONG_VU',
    summary:
      'Thực hiện nghiêm 4 Xin (Xin chào, Xin lỗi, Xin cảm ơn, Xin phép) – 4 Luôn (Luôn mỉm cười, Luôn nhẹ nhàng, Luôn lắng nghe, Luôn giúp đỡ) kết hợp số hóa hồ sơ ngay tại quầy Bộ phận Một cửa.',
    keyPractices: [
      'Niêm yết bộ quy tắc "4 Xin – 4 Luôn" kèm mã QR khảo sát sự hài lòng tức thì ngay trước quầy tiếp công dân.',
      'Đánh giá xếp loại công chức hằng tháng gắn trực tiếp với chỉ số hài lòng của người dân.',
    ],
    measurableImpact: 'Rút ngắn 30% thời gian chờ giải quyết TTHC; chỉ số hài lòng đạt trên 98% (4.9/5 sao).',
    hcmLesson: '“Cán bộ là đầy tớ thật trung thành của nhân dân, việc gì lợi cho dân ta phải hết sức làm”.',
    tags: ['một cửa', 'hành chính công', '4 xin 4 luôn', 'cải cách hành chính', 'hài lòng', 'công chức', 'ubnd'],
    sourceDoc: 'Đảng ủy UBND TP.HCM & Kế hoạch 138-KH/TU (2026)',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-06',
    name: 'Tiếp nhận & trả kết quả TTHC tại nhà cho người cao tuổi, người yếu thế',
    originUnit: 'UBND các phường trung tâm (Quận 1, Phú Nhuận, Bình Thạnh cũ)',
    locality: 'TP. Hồ Chí Minh',
    sector: 'CO_QUAN_UBND',
    sectorLabel: MODEL_SECTOR_LABELS.CO_QUAN_UBND,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Cán bộ Bộ phận Một cửa phối hợp Khu phố đến tận nhà tiếp nhận hồ sơ khai sinh, khai tử, trợ cấp xã hội, chứng thực và trao tận tay kết quả cho người cao tuổi neo đơn, người khuyết tật, gia đình chính sách.',
    keyPractices: [
      'Thiết lập đường dây nóng / Zalo khu phố tiếp nhận đăng ký hỗ trợ tận nhà trong ngày.',
      'Cán bộ mang theo máy tính bảng/máy scan di động đến tận nhà xử lý hồ sơ miễn phí.',
    ],
    measurableImpact: '100% hồ sơ của người yếu thế được trả đúng hoặc trước hạn ngay tại nhà.',
    hcmLesson: '“Chính phủ là công bộc của dân” — chủ động bước thêm một bước về phía người dân.',
    tags: ['tại nhà', 'người yếu thế', 'người cao tuổi', 'gia đình chính sách', 'tthc', 'một cửa', 'hành chính'],
    sourceDoc: 'Kỷ yếu Hội thảo Khoa học TP.HCM (12/2026)',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-07',
    name: 'Điểm hỗ trợ Dịch vụ công trực tuyến ngoài giờ hành chính cho công nhân',
    originUnit: 'UBND các phường có KCN (TP. Thủ Đức, Dĩ An, Thuận An, Bến Cát)',
    locality: 'TP. Hồ Chí Minh',
    sector: 'CO_QUAN_UBND',
    sectorLabel: MODEL_SECTOR_LABELS.CO_QUAN_UBND,
    pillar: 'DOI_MOI',
    summary:
      'Mở khung giờ hỗ trợ buổi tối (18h30–20h30) hoặc sáng thứ Bảy tại nhà văn hóa khu phố đông nhà trọ để công nhân, người lao động làm thủ tục cư trú, hộ tịch, BHXH mà không phải xin nghỉ làm.',
    keyPractices: [
      'Phối hợp Công an phường, Tư pháp – Hộ tịch và Đoàn Thanh niên trực luân phiên 2 buổi tối/tuần.',
      'Kết hợp tuyên truyền pháp luật lao động, phòng chống tín dụng đen và Không gian Văn hóa Hồ Chí Minh lưu động.',
    ],
    measurableImpact: 'Hỗ trợ 50–150 hồ sơ ngoài giờ mỗi tháng cho công nhân khu nhà trọ.',
    hcmLesson: '“Phải xuất phát từ tình hình thực tế và nhu cầu bức thiết của người lao động”.',
    tags: ['công nhân', 'nhà trọ', 'ngoài giờ', 'dịch vụ công', 'cư trú', 'lao động', 'tư pháp'],
    sourceDoc: 'Kỷ yếu Hội thảo Khoa học TP.HCM (12/2026)',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-08',
    name: 'Không gian Văn hóa Hồ Chí Minh "Sân trường kể chuyện Bác" & Thư viện xanh QR',
    originUnit: 'Sở Giáo dục & Đào tạo TP.HCM (THPT Lê Hồng Phong, cụm trường học)',
    locality: 'TP. Hồ Chí Minh',
    sector: 'TRUONG_HOC',
    sectorLabel: MODEL_SECTOR_LABELS.TRUONG_HOC,
    pillar: 'DOI_MOI',
    summary:
      'Biến hành lang, sân trường và thư viện xanh thành KGVH mở với các góc trưng bày 5 điều Bác Hồ dạy, bảng mã QR sách nói, podcast học đường và cuộc thi sáng tạo video ngắn về Bác do chính học sinh thực hiện.',
    keyPractices: [
      'Đổi mới tiết chào cờ thứ Hai thành sân khấu hóa chuyện kể Bác Hồ, đố vui trực tuyến có thưởng.',
      'Mỗi lớp duy trì "Nhật ký việc tốt làm theo lời Bác" và câu lạc bộ phóng viên nhí giới thiệu di tích địa phương.',
    ],
    measurableImpact: 'Trên 90% học sinh hào hứng tham gia tiết chào cờ chuyên đề; lan tỏa thói quen đọc sách.',
    hcmLesson: '“Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người”.',
    tags: ['trường học', 'học sinh', 'giáo viên', 'chào cờ', 'thư viện xanh', '5 điều bác hồ dạy', 'đoàn thanh niên'],
    sourceDoc: 'Mô hình tiêu biểu Sở GD&ĐT TP.HCM & Thành Đoàn TP.HCM',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-09',
    name: 'Hành trình "Tuổi trẻ học Bác — Nhật ký số & Công trình thanh niên chuyển đổi số"',
    originUnit: 'Thành Đoàn TP. Hồ Chí Minh',
    locality: 'TP. Hồ Chí Minh',
    sector: 'TRUONG_HOC',
    sectorLabel: MODEL_SECTOR_LABELS.TRUONG_HOC,
    pillar: 'DOI_MOI',
    summary:
      'Đoàn viên thanh niên số hóa địa chỉ đỏ bằng bản đồ tương tác/QR thuyết minh đa ngôn ngữ, tổ chức thử thách 21 ngày rèn luyện theo Bác trên mạng xã hội và tình nguyện hỗ trợ cộng đồng.',
    keyPractices: [
      'Xây dựng đội hình thanh niên tình nguyện số hóa di tích lịch sử địa phương thành bản đồ QR.',
      'Bình chọn "Thanh niên tiên tiến làm theo lời Bác" dựa trên sản phẩm thực tế có ích cho cộng đồng.',
    ],
    measurableImpact: 'Thu hút hàng nghìn lượt đoàn viên tham gia thực hành công trình thanh niên số hóa di sản.',
    hcmLesson: '“Đâu cần thanh niên có, việc gì khó có thanh niên”.',
    tags: ['thanh niên', 'đoàn viên', 'sinh viên', 'địa chỉ đỏ', '21 ngày', 'công trình thanh niên', 'số hóa'],
    sourceDoc: 'Thành Đoàn TP.HCM — Chương trình Thanh niên tiên tiến làm theo lời Bác',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-10',
    name: '"Tủ sách chờ khám — 5 phút đọc lời Bác" & Quỹ hỗ trợ bệnh nhân nghèo',
    originUnit: 'Đảng ủy Bệnh viện Chợ Rẫy, Bệnh viện Từ Dũ & Sở Y tế TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'Y_TE',
    sectorLabel: MODEL_SECTOR_LABELS.Y_TE,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Bố trí Không gian Văn hóa Hồ Chí Minh thân thiện ngay khu vực sảnh chờ khám bệnh với màn hình trích lời Bác "Lương y như từ mẫu", tủ sách QR nghe audio giảm căng thẳng cho bệnh nhân và kết nối quỹ bữa ăn/viện phí cho người nghèo.',
    keyPractices: [
      'Cán bộ y tế thực hiện chuẩn mực giao tiếp ân cần, giải thích rõ ràng phác đồ cho người bệnh và thân nhân.',
      'Đoàn Thanh niên bệnh viện kết nối nhà hảo tâm hỗ trợ suất ăn dinh dưỡng, chuyến xe 0 đồng cho bệnh nhân khó khăn.',
    ],
    measurableImpact: 'Cải thiện rõ rệt chỉ số hài lòng người bệnh; lan tỏa y đức Hồ Chí Minh trong từng khoa phòng.',
    hcmLesson: '“Lương y phải như từ mẫu” — hết lòng thương yêu, săn sóc người bệnh như anh em ruột thịt.',
    tags: ['y tế', 'bệnh viện', 'trạm y tế', 'bác sĩ', 'lương y', 'bệnh nhân', 'tủ sách chờ khám'],
    sourceDoc: 'Đảng ủy Sở Y tế TP.HCM — Mô hình KGVH ngành Y tế',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-11',
    name: 'Không gian Văn hóa Hồ Chí Minh tại Cơ sở Tôn giáo — "Đạo pháp gắn với Dân tộc"',
    originUnit: 'Sở Dân tộc & Tôn giáo TP.HCM, Tổ đình Chùa Hội Khánh & các cơ sở tôn giáo Quận 5, 10',
    locality: 'TP. Hồ Chí Minh',
    sector: 'TON_GIAO',
    sectorLabel: MODEL_SECTOR_LABELS.TON_GIAO,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Xây dựng góc trưng bày tư liệu về Bác Hồ với đồng bào có đạo, di sản Cụ Phó bảng Nguyễn Sinh Sắc tại chùa, giáo xứ, thánh thất; gắn kết chặt chẽ với hoạt động bếp ăn từ thiện, học bổng và phòng khám nhân đạo.',
    keyPractices: [
      'Lắp đặt bảng mã QR thuyết minh lịch sử gắn bó giữa cơ sở tôn giáo với sự nghiệp giải phóng dân tộc và lời dạy Bác Hồ.',
      'Phối hợp MTTQ tổ chức các đợt trao quà an sinh, chăm lo người yếu thế không phân biệt tôn giáo.',
    ],
    measurableImpact: 'Tăng cường khối đại đoàn kết toàn dân tộc; hàng trăm cơ sở tôn giáo tại TP.HCM nhân rộng hiệu quả.',
    hcmLesson: '“Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công”.',
    tags: ['tôn giáo', 'chùa', 'nhà thờ', 'giáo xứ', 'phật giáo', 'công giáo', 'hội khánh', 'đại đoàn kết', 'thiện nguyện'],
    sourceDoc: 'Sở Dân tộc & Tôn giáo TP.HCM — Kỷ yếu Hội thảo 12/2026',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-12',
    name: 'Không gian Văn hóa Hồ Chí Minh tại Khu nhà trọ công nhân văn minh',
    originUnit: 'Liên đoàn Lao động TP.HCM & các khu nhà trọ tự quản',
    locality: 'TP. Hồ Chí Minh',
    sector: 'DOANH_NGHIEP',
    sectorLabel: MODEL_SECTOR_LABELS.DOANH_NGHIEP,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Phối hợp chủ nhà trọ bố trí góc đọc sách, bảng tin mã QR pháp luật lao động – lời Bác dạy ngay lối vào khu trọ, kết hợp sinh hoạt văn nghệ, giữ ổn định giá thuê phòng và chăm lo con em công nhân.',
    keyPractices: [
      'Vận động chủ nhà trọ cam kết không tăng giá phòng/điện nước tùy tiện và dành góc sinh hoạt chung gắn KGVH số.',
      'Tổ chức lớp học tình thương, tủ sách thiếu nhi và ngày hội khám sức khỏe miễn phí tại khu nhà trọ.',
    ],
    measurableImpact: 'Nâng cao đời sống tinh thần công nhân xa quê; giữ vững an ninh trật tự khu dân cư.',
    hcmLesson: '“Quan tâm thiết thực đến đời sống vật chất và tinh thần của giai cấp công nhân”.',
    tags: ['nhà trọ', 'công nhân', 'công đoàn', 'doanh nghiệp', 'người lao động', 'chủ nhà trọ', 'an sinh'],
    sourceDoc: 'Liên đoàn Lao động TP.HCM — Mô hình KGVH trong khu nhà trọ',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-13',
    name: 'Chợ văn minh — Tiểu thương học Bác chữ "Tín" & Thanh toán không tiền mặt',
    originUnit: 'Ban Quản lý Chợ truyền thống TP.HCM (Chợ Bến Thành, Chợ Thủ, Chợ Bình Tây)',
    locality: 'TP. Hồ Chí Minh',
    sector: 'DOANH_NGHIEP',
    sectorLabel: MODEL_SECTOR_LABELS.DOANH_NGHIEP,
    pillar: 'DOI_MOI',
    summary:
      'Xây dựng góc KGVH ngay cổng chợ và khu vực ban quản lý; vận động tiểu thương niêm yết giá minh bạch, cân đúng đủ, ứng xử văn minh, phân loại rác tại nguồn và thanh toán VietQR không tiền mặt.',
    keyPractices: [
      'Phát thanh 5 phút mỗi sáng chuyên mục "Lời Bác dạy ngày này năm xưa" qua loa truyền thanh chợ.',
      'Bình chọn "Gian hàng văn minh – Tiểu thương nghĩa tình" kết hợp ủng hộ rau củ cho Bếp cơm 0 đồng.',
    ],
    measurableImpact: 'Tăng tỷ lệ thanh toán không tiền mặt lên trên 75%; xây dựng hình ảnh chợ truyền thống thân thiện.',
    hcmLesson: '“Buôn bán phải thật thà, giữ chữ Tín, không đầu cơ tích trữ, phục vụ nhân dân chu đáo”.',
    tags: ['chợ', 'tiểu thương', 'chữ tín', 'không tiền mặt', 'vietqr', 'văn minh thương mại', 'chợ thủ'],
    sourceDoc: 'Mô hình tiêu biểu KGVH tại Chợ truyền thống TP.HCM',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-14',
    name: 'Công an gần dân — "Góc lắng nghe & Cà phê an ninh" vì bình yên khu phố',
    originUnit: 'Công an TP. Hồ Chí Minh & Bộ Tư lệnh TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'LLVT',
    sectorLabel: MODEL_SECTOR_LABELS.LLVT,
    pillar: 'CONG_VU',
    summary:
      'Lực lượng Công an phường và Ban Chỉ huy Quân sự gắn 6 điều Bác Hồ dạy CAND & phẩm chất Bộ đội Cụ Hồ với tiếp xúc trực tiếp người dân tại khu phố, cảnh báo lừa đảo công nghệ cao và tuần tra bảo vệ bình yên.',
    keyPractices: [
      'Tổ chức buổi trò chuyện "Cà phê an ninh" hướng dẫn người dân nhận diện chiêu trò lừa đảo trực tuyến, bảo vệ tài khoản ngân hàng.',
      'Duy trì tổ phản ứng nhanh hỗ trợ người dân gặp sự cố giao thông, PCCC và an sinh khẩn cấp.',
    ],
    measurableImpact: 'Giảm mạnh tội phạm lừa đảo qua mạng và trộm cắp vặt; củng cố thế trận an ninh nhân dân.',
    hcmLesson: '“Đối với nhân dân, phải kính trọng, lễ phép” — Sáu điều Bác Hồ dạy Công an nhân dân.',
    tags: ['công an', 'quân sự', 'an ninh', 'lừa đảo mạng', 'pccc', '6 điều bác hồ dạy', 'bộ đội cụ hồ', 'llvt'],
    sourceDoc: 'Công an TP.HCM & Bộ Tư lệnh TP.HCM (Kỷ yếu 12/2026)',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-15',
    name: 'Bếp cơm nghĩa tình 0 đồng & Mạng lưới sẻ chia ven sông Bạch Đằng',
    originUnit: 'Chi hội Phụ nữ Khu phố 3, Phường Thủ Dầu Một',
    locality: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    sector: 'KHU_PHO',
    sectorLabel: MODEL_SECTOR_LABELS.KHU_PHO,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Vận động tiểu thương chợ Thủ và nhà hảo tâm đóng góp gạo, rau củ sạch nấu hơn 350 suất cơm chay nóng sốt miễn phí mỗi tuần tặng người bán vé số, lao động nghèo và người già neo đơn.',
    keyPractices: [
      'Công khai thu chi, nguyên liệu sạch và lịch phát cơm định kỳ trên Fanpage cộng đồng địa phương.',
      'Kết hợp trao quà nhu yếu phẩm và thăm hỏi sức khỏe người neo đơn ngay tại nơi ở.',
    ],
    measurableImpact: 'Hơn 14.000 suất ăn nghĩa tình đã trao tận tay bà con khó khăn.',
    hcmLesson: '“Thương yêu con người, sống có tình có nghĩa, sẻ chia với người yếu thế”.',
    tags: ['bếp cơm 0 đồng', 'phụ nữ', 'an sinh', 'bạch đằng', 'thủ dầu một', 'cơm chay', 'người nghèo'],
    sourceDoc: 'Điển hình thực tiễn Phường Thủ Dầu Một (Fanpage Đất Thủ Quê Hương Tôi)',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-16',
    name: 'Sinh hoạt Chi bộ chuyên đề "Tự soi – Tự sửa theo Quy định 144 & 6 Rõ"',
    originUnit: 'Ban Tổ chức Thành ủy & Đảng ủy các phường/xã TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'KHU_PHO',
    sectorLabel: MODEL_SECTOR_LABELS.KHU_PHO,
    pillar: 'CONG_VU',
    summary:
      'Đổi mới sinh hoạt Chi bộ hằng tháng bằng bộ đề cương số 15 phút kể chuyện Bác, thảo luận tình huống thực tiễn địa phương và chấm điểm cam kết thực hành cá nhân theo 5 chuẩn mực Quy định 144-QĐ/TW.',
    keyPractices: [
      'Gửi trước tài liệu sinh hoạt Chi bộ qua mã QR/Sổ tay đảng viên điện tử để đảng viên nghiên cứu trước.',
      'Mỗi kỳ sinh hoạt chọn 01 việc dân sinh cụ thể của khu phố để Chi bộ đăng ký giải quyết theo 6 Rõ.',
    ],
    measurableImpact: 'Khắc phục triệt để tình trạng sinh hoạt Chi bộ khô khan, hình thức; nâng cao tỷ lệ đảng viên phát biểu.',
    hcmLesson: '“Phê bình và tự phê bình là quy luật phát triển của Đảng, giúp mỗi đảng viên tiến bộ hằng ngày”.',
    tags: ['chi bộ', 'sinh hoạt chi bộ', 'quy định 144', 'nêu gương', 'đảng viên', 'tự soi tự sửa', '6 rõ'],
    sourceDoc: 'Chỉ thị 07-CT/TW (2026) & Quy định 144-QĐ/TW',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-17',
    name: 'Bảo tàng số 3D VR & Bách khoa mở trích dẫn Hồ Chí Minh Toàn tập',
    originUnit: 'Bảo tàng Hồ Chí Minh — Chi nhánh TP.HCM & Cơ quan Báo chí TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'TRUYEN_THONG_SO',
    sectorLabel: MODEL_SECTOR_LABELS.TRUYEN_THONG_SO,
    pillar: 'DOI_MOI',
    summary:
      'Số hóa hiện vật, ảnh tư liệu, không gian triển lãm 3D VR kèm giọng đọc AI truyền cảm và kho tra cứu trích dẫn chuẩn xác từ bộ Hồ Chí Minh Toàn tập để mọi cơ quan, trường học dùng chung qua mã QR.',
    keyPractices: [
      'Chuẩn hóa trích dẫn nguồn gốc từng ảnh, câu nói, mốc lịch sử trước khi đưa lên không gian mạng.',
      'Thiết kế chế độ Kiosk màn hình lớn đặt tại sảnh cơ quan, thư viện, nhà văn hóa cho người dân tự tra cứu.',
    ],
    measurableImpact: 'Giúp người dân, học sinh tiếp cận di sản Bác Hồ sinh động 24/7 trên điện thoại và màn hình Kiosk.',
    hcmLesson: '“Tuyên truyền phải thiết thực, dễ hiểu, dễ nhớ, sinh động và phù hợp từng đối tượng”.',
    tags: ['bảo tàng số', '3d', 'vr', 'kiosk', 'bách khoa', 'toàn tập', 'báo chí', 'truyền thông số', 'podcast'],
    sourceDoc: 'Bảo tàng Hồ Chí Minh — Chi nhánh TP.HCM & Báo Sài Gòn Giải Phóng',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-18',
    name: 'Doanh nghiệp văn hóa — "Sáng kiến cải tiến & Góc thư giãn đọc sách Bác Hồ"',
    originUnit: 'Đảng ủy Khối Doanh nghiệp TP.HCM & Các khu công nghiệp',
    locality: 'TP. Hồ Chí Minh',
    sector: 'DOANH_NGHIEP',
    sectorLabel: MODEL_SECTOR_LABELS.DOANH_NGHIEP,
    pillar: 'DOI_MOI',
    summary:
      'Xây dựng góc KGVH tại phòng ăn ca, khu nghỉ giữa giờ của nhà máy, gắn phong trào thi đua "Lao động giỏi – Lao động sáng tạo" theo tư tưởng thi đua ái quốc của Bác với thưởng sáng kiến minh bạch.',
    keyPractices: [
      'Bố trí kệ sách nhỏ, mã QR podcast 3 phút giờ nghỉ trưa và bảng vinh danh sáng kiến tiết kiệm của công nhân.',
      'Tổ chức đối thoại định kỳ giữa chủ doanh nghiệp – công đoàn – người lao động trên tinh thần hài hòa lợi ích.',
    ],
    measurableImpact: 'Tăng năng suất lao động, giảm tỷ lệ nghỉ việc và xây dựng quan hệ lao động hài hòa, tiến bộ.',
    hcmLesson: '“Thi đua là yêu nước, yêu nước thì phải thi đua”.',
    tags: ['doanh nghiệp', 'nhà máy', 'thi đua', 'sáng kiến', 'năng suất', 'công đoàn', 'người lao động'],
    sourceDoc: 'Đảng ủy Khối Doanh nghiệp TP.HCM — Mô hình KGVH tại doanh nghiệp',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: 'cu-19',
    name: 'Mô hình "Ngày không viết" & "Ngày không hẹn" tại Bộ phận Một cửa',
    originUnit: 'UBND các phường/xã TP.HCM & Thành phố Thủ Dầu Một',
    locality: 'TP. Hồ Chí Minh',
    sector: 'CO_QUAN_UBND',
    sectorLabel: MODEL_SECTOR_LABELS.CO_QUAN_UBND,
    pillar: 'CONG_VU',
    summary:
      'Vào ngày định kỳ trong tuần (như thứ Sáu), cán bộ và đoàn viên trực tiếp ghi hộ biểu mẫu, kê khai hồ sơ miễn phí cho người cao tuổi hoặc người gặp khó khăn viết lách ("Ngày không viết") và xử lý, trả kết quả TTHC thông thường ngay trong buổi không phát giấy hẹn ("Ngày không hẹn").',
    keyPractices: [
      'Bố trí bàn hỗ trợ kê khai miễn phí tại quầy tiếp công dân cho người cao tuổi, người khuyết tật.',
      'Rà soát nhóm thủ tục chứng thực, hộ tịch thông thường để ký và trả ngay trong 15–30 phút.',
    ],
    measurableImpact: 'Giảm 50% số lượt đi lại của người dân; tỷ lệ hồ sơ giải quyết trong ngày đạt trên 95%.',
    hcmLesson: '“Trọng dân, gần dân, hiểu dân, học dân và có trách nhiệm với dân”.',
    tags: ['ngày không viết', 'ngày không hẹn', 'một cửa', 'cải cách hành chính', 'người cao tuổi', 'tthc', 'ubnd'],
    sourceDoc: 'Đài Tiếng nói Việt Nam (VOV) & Cổng thông tin Cải cách hành chính TP.HCM – Bình Dương',
    createdAt: '2026-12-08T00:00:00Z',
  },
  {
    id: 'cu-20',
    name: 'Ngày thứ Bảy vì dân — Cấp CCCD/VNeID lưu động & Tổ tuần tra Camera an ninh',
    originUnit: 'Công an các phường/xã TP. Thủ Dầu Một & Công an TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'LLVT',
    sectorLabel: MODEL_SECTOR_LABELS.LLVT,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Cán bộ chiến sĩ Công an phường làm việc tăng cường ngày thứ Bảy hỗ trợ công nhân, người lao động làm căn cước, định danh điện tử VNeID; kết hợp vận động xã hội hóa lắp đặt mạng lưới camera an ninh tự quản tại khu phố.',
    keyPractices: [
      'Thông báo lịch trực thứ Bảy và tổ cấp định danh lưu động đến tận khu nhà trọ công nhân.',
      'Kết nối hệ thống camera an ninh đầu hẻm về trực ban Công an phường giúp phát hiện, xử lý nhanh sự cố.',
    ],
    measurableImpact: 'Rút ngắn thời gian cấp định danh cho người lao động bận rộn; giảm rõ rệt trộm cắp vặt khu dân cư.',
    hcmLesson: '“Công an nhân dân vì nước quên thân, vì dân phục vụ”.',
    tags: ['thứ bảy vì dân', 'công an', 'cccd', 'vneid', 'camera an ninh', 'tuần tra', 'khu phố'],
    sourceDoc: 'Cổng Thông tin Điện tử Bộ Công an & Công an Thủ Dầu Một',
    createdAt: '2026-12-08T00:00:00Z',
  },
  {
    id: 'cu-21',
    name: 'Không gian Văn hóa Hồ Chí Minh tại Chung cư & Sảnh chờ thang máy đô thị',
    originUnit: 'Ban Quản trị Chung cư & Chi bộ Khu dân cư các quận trung tâm TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'KHU_PHO',
    sectorLabel: MODEL_SECTOR_LABELS.KHU_PHO,
    pillar: 'DOI_MOI',
    summary:
      'Tận dụng sảnh chờ thang máy, phòng sinh hoạt cộng đồng và bảng tin chung cư để bố trí góc sách, trích dẫn lời Bác và mã QR thư viện số giúp cư dân đô thị cao tầng dễ dàng tiếp cận mỗi ngày.',
    keyPractices: [
      'Dán mã QR Thư viện số & Podcast lời Bác ngay bảng tin thang máy để cư dân quét khi chờ thang.',
      'Kết hợp góc đọc sách thiếu nhi và tuyên truyền quy ước ứng xử văn minh nhà chung cư.',
    ],
    measurableImpact: 'Gắn kết tình làng nghĩa xóm tại các khu chung cư hiện đại; lan tỏa thói quen đọc tư liệu số.',
    hcmLesson: '“Xây dựng đời sống mới, nếp sống văn minh, đoàn kết ngay trong từng cụm dân cư”.',
    tags: ['chung cư', 'sảnh thang máy', 'đô thị', 'cư dân', 'bảng tin', 'qr', 'khu dân cư'],
    sourceDoc: 'Trang tin Điện tử Đảng bộ TP.HCM (hcmcpv.org.vn) & Báo SGGP',
    createdAt: '2026-12-08T00:00:00Z',
  },
  {
    id: 'cu-22',
    name: '"Cà phê sách Hồ Chí Minh" — Mô hình xã hội hóa tại Quán cà phê dân doanh',
    originUnit: 'Hộ kinh doanh & Chủ quán cà phê tiêu biểu tại TP. Thủ Đức và các quận TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'DOANH_NGHIEP',
    sectorLabel: MODEL_SECTOR_LABELS.DOANH_NGHIEP,
    pillar: 'DOI_MOI',
    summary:
      'Các chủ quán cà phê tự nguyện thiết kế góc trưng bày sách viết về Bác (Búp sen xanh, thơ ca, tư liệu lịch sử) kèm mã QR triển lãm 3D ArtSteps và sách nói để khách hàng, đặc biệt là giới trẻ, chậm lại đọc và cảm nhận tự nhiên.',
    keyPractices: [
      'Đặt kệ sách nhỏ, bảng trích lời Bác và mã QR trên bàn cà phê không mang tính áp đặt hành chính.',
      'Phối hợp Đoàn Thanh niên phường tổ chức các buổi giao lưu sách, giới thiệu lịch sử địa phương cuối tuần.',
    ],
    measurableImpact: 'Nhân rộng mạnh mẽ theo hình thức xã hội hóa 0 đồng ngân sách; thu hút đông đảo giới trẻ và sinh viên.',
    hcmLesson: '“Văn hóa phải đi sâu vào đời sống hằng ngày, tự nhiên, gần gũi và thấm sâu”.',
    tags: ['cà phê sách', 'quán cà phê', 'xã hội hóa', 'hộ kinh doanh', 'giới trẻ', 'búp sen xanh', '3d'],
    sourceDoc: 'Báo Tuổi Trẻ & Báo Sài Gòn Giải Phóng',
    createdAt: '2026-12-08T00:00:00Z',
  },
  {
    id: 'cu-23',
    name: 'Con đường Tranh Bích họa Làng Sen & Mốc son Lịch sử xóa quảng cáo bẩn',
    originUnit: 'Đoàn Thanh niên & Ban Công tác Mặt trận các phường/xã TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'KHU_PHO',
    sectorLabel: MODEL_SECTOR_LABELS.KHU_PHO,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Huy động họa sĩ trẻ và đoàn viên biến các bức tường cũ kỹ, chân cầu, tường trường học và tuyến hẻm thường bị dán quảng cáo sai quy định thành tranh bích họa hoa sen, Làng Sen, Bến Nhà Rồng kèm mã QR thuyết minh.',
    keyPractices: [
      'Cạo xóa quảng cáo tín dụng đen, sơn nền và vẽ tranh bích họa chủ đề Bác Hồ & quê hương đất nước.',
      'Gắn mã QR góc tranh để người đi đường và học sinh nghe thuyết minh lịch sử trực quan.',
    ],
    measurableImpact: 'Xóa triệt để tình trạng dán tờ rơi quảng cáo bẩn; tạo điểm nhấn mỹ thuật đô thị văn minh.',
    hcmLesson: '“Mỗi con đường, góc phố sạch đẹp là biểu hiện sinh động của nếp sống văn hóa mới”.',
    tags: ['tranh bích họa', 'bích họa', 'quảng cáo bẩn', 'tuyến hẻm', 'mỹ thuật đô thị', 'hoa sen', 'làng sen'],
    sourceDoc: 'Báo Nhân Dân & Cổng Thông tin TP.HCM',
    createdAt: '2026-12-08T00:00:00Z',
  },
  {
    id: 'cu-24',
    name: 'Không gian Văn hóa Hồ Chí Minh tại Công viên mở & Phương tiện công cộng',
    originUnit: 'Trung tâm Văn hóa, Công viên công cộng & Tuyến xe buýt TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'TRUYEN_THONG_SO',
    sectorLabel: MODEL_SECTOR_LABELS.TRUYEN_THONG_SO,
    pillar: 'DOI_MOI',
    summary:
      'Bố trí cụm tiểu cảnh, pa-nô ảnh tư liệu ngoài trời tại công viên và gắn mã QR sách nói/podcast "Lời Bác dạy" tại nhà chờ, trên xe buýt công cộng để người dân nghe trong lúc tập thể dục hoặc di chuyển.',
    keyPractices: [
      'Thiết kế bảng mã QR chịu mưa nắng tại ghế đá công viên và điểm dừng xe buýt kết nối trực tiếp Audio Podcast.',
      'Đổi mới chủ đề trưng bày ngoài trời theo các dịp lễ lớn (3/2, 30/4, 19/5, 2/9).',
    ],
    measurableImpact: 'Tiếp cận hàng chục nghìn lượt người dân di chuyển và sinh hoạt ngoài trời mỗi tháng.',
    hcmLesson: '“Đưa văn hóa đến với đông đảo quần chúng nhân dân ở mọi lúc, mọi nơi”.',
    tags: ['công viên', 'xe buýt', 'phương tiện công cộng', 'nhà chờ', 'podcast', 'qr ngoài trời', 'không gian mở'],
    sourceDoc: 'Cổng Thông tin TP.HCM & Đài Truyền hình TP.HCM (HTV)',
    createdAt: '2026-12-08T00:00:00Z',
  },
  {
    id: 'cu-25',
    name: 'Mô hình "Mẹ đỡ đầu" — Chăm lo toàn diện trẻ em mồ côi & học sinh khó khăn',
    originUnit: 'Hội Liên hiệp Phụ nữ & Nữ chiến sĩ Lực lượng Vũ trang TP.HCM – Bình Dương',
    locality: 'TP. Hồ Chí Minh',
    sector: 'KHU_PHO',
    sectorLabel: MODEL_SECTOR_LABELS.KHU_PHO,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Cán bộ Hội Phụ nữ, nữ chiến sĩ Công an/Quân đội và nữ doanh nhân trực tiếp nhận làm "Mẹ đỡ đầu" hỗ trợ định kỳ học phí, bảo hiểm y tế, dụng cụ học tập và đồng hành tinh thần cho trẻ mồ côi đến năm 18 tuổi.',
    keyPractices: [
      'Lập hồ sơ theo dõi từng em nhỏ mồ côi, phân công "Mẹ đỡ đầu" thăm hỏi hằng tháng và kèm cặp học tập.',
      'Kết nối nguồn lực xã hội hóa trao học bổng, quà lễ Tết và hướng nghiệp cho các em.',
    ],
    measurableImpact: '100% trẻ em mồ côi được đỡ đầu tiếp tục đến trường, có điểm tựa tinh thần vững chắc.',
    hcmLesson: '“Ai yêu các nhi đồng bằng Bác Hồ Chí Minh” — chăm lo thế hệ măng non của đất nước.',
    tags: ['mẹ đỡ đầu', 'phụ nữ', 'hội lhpn', 'trẻ em mồ côi', 'học bổng', 'an sinh', 'nhi đồng'],
    sourceDoc: 'Hội LHPN TP.HCM, Báo Quân khu 7 & Báo SGGP',
    createdAt: '2026-12-08T00:00:00Z',
  },
  {
    id: 'cu-26',
    name: 'Sa bàn thủ công Di tích Bác Hồ & Phong trào "Trồng cây nhớ Bác" học đường',
    originUnit: 'Các trường Mầm non, Tiểu học, THCS trên địa bàn TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'TRUONG_HOC',
    sectorLabel: MODEL_SECTOR_LABELS.TRUONG_HOC,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Giáo viên và học sinh cùng tự tay dựng mô hình thủ công thu nhỏ Bến Nhà Rồng, Hang Pác Bó, Lán Nà Nưa, Nhà sàn Bác Hồ bằng vật liệu tái chế ngay tại lớp/thư viện, kết hợp chăm sóc vườn cây "Trồng cây nhớ Bác".',
    keyPractices: [
      'Tổ chức giờ trải nghiệm mỹ thuật/STEM cho học sinh lắp ráp sa bàn di tích và tập làm hướng dẫn viên nhí.',
      'Mỗi chi đội chăm sóc 01 bồn cây xanh gắn bảng lời Bác về Tết trồng cây và bảo vệ thiên nhiên.',
    ],
    measurableImpact: 'Giúp học sinh nhớ sâu lịch sử qua trải nghiệm trực quan "học mà chơi", hình thành ý thức bảo vệ môi trường.',
    hcmLesson: '“Mùa xuân là Tết trồng cây, làm cho đất nước càng ngày càng xuân”.',
    tags: ['sa bàn', 'mô hình thủ công', 'trồng cây nhớ bác', 'tiểu học', 'mầm non', 'thcs', 'học sinh', 'bến nhà rồng'],
    sourceDoc: 'Cổng Thông tin Sở Giáo dục & Đào tạo TP.HCM (hcm.edu.vn)',
    createdAt: '2026-12-08T00:00:00Z',
  },
  {
    id: 'cu-27',
    name: 'Không gian Văn hóa Hồ Chí Minh gắn Đờn ca tài tử & Sân khấu nghệ thuật cộng đồng',
    originUnit: 'Câu lạc bộ Đờn ca tài tử, Nhà Văn hóa Thanh niên & Đường Sách TP.HCM',
    locality: 'TP. Hồ Chí Minh',
    sector: 'TRUYEN_THONG_SO',
    sectorLabel: MODEL_SECTOR_LABELS.TRUYEN_THONG_SO,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Lồng ghép nghệ thuật Đờn ca tài tử Nam Bộ (Di sản văn hóa phi vật thể UNESCO), bài ca cổ và tiểu phẩm sân khấu về Bác Hồ vào các buổi sinh hoạt cộng đồng tại công viên, đường sách và nhà văn hóa khu phố.',
    keyPractices: [
      'Tổ chức đêm giao lưu Đờn ca tài tử định kỳ hằng tháng với các bài bản ca ngợi Bác Hồ và quê hương Đất Thủ.',
      'Livestream và lưu trữ thành kho âm nhạc truyền thống trên Cổng KGVH số để bà con nghe lại bất cứ lúc nào.',
    ],
    measurableImpact: 'Tạo sức hút văn hóa đặc trưng Nam Bộ, gắn kết thế hệ cao tuổi với thanh thiếu niên địa phương.',
    hcmLesson: '“Văn hóa nghệ thuật cũng là một mặt trận, phải giữ gìn và phát huy bản sắc tốt đẹp của dân tộc”.',
    tags: ['đờn ca tài tử', 'cải lương', 'nghệ thuật', 'văn nghệ', 'sân khấu', 'đường sách', 'nhà văn hóa'],
    sourceDoc: 'Đài Tiếng nói Việt Nam (VOV) & Cổng Thông tin TP.HCM',
    createdAt: '2026-12-08T00:00:00Z',
  },
  {
    id: 'cu-28',
    name: 'Cảm hóa, dạy nghề & Tái hòa nhập cộng đồng cho thanh thiếu niên chậm tiến',
    originUnit: 'Công an Phường phối hợp Đoàn Thanh niên & MTTQ TP. Thủ Dầu Một',
    locality: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    sector: 'LLVT',
    sectorLabel: MODEL_SECTOR_LABELS.LLVT,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Phân công cán bộ Công an khu vực và Bí thư Chi đoàn kèm cặp 1-1, gặp gỡ động viên gia đình, kết nối học nghề miễn phí và giới thiệu việc làm ổn định giúp thanh thiếu niên lầm lỡ tiến bộ, tái hòa nhập cộng đồng.',
    keyPractices: [
      'Không kỳ thị, tổ chức gặp gỡ thân tình, tìm hiểu nguyên nhân và hỗ trợ vay vốn/học nghề phù hợp.',
      'Mời tham gia các hoạt động tình nguyện "60 phút vì cộng đồng", thể thao khu phố để xây dựng môi trường tích cực.',
    ],
    measurableImpact: 'Giúp nhiều thanh thiếu niên chậm tiến có việc làm ổn định, giảm tỷ lệ tái phạm và giữ bình yên khu phố.',
    hcmLesson: '“Hiền dữ phải đâu là tính sẵn, phần nhiều do giáo dục mà nên” — lòng bao dung, nhân ái của Bác Hồ.',
    tags: ['cảm hóa', 'thanh thiếu niên', 'dạy nghề', 'việc làm', 'tái hòa nhập', 'công an', 'đoàn thanh niên'],
    sourceDoc: 'Báo Công lý, Cổng Bộ Công an & Thực tiễn Thủ Dầu Một',
    createdAt: '2026-12-08T00:00:00Z',
  },
  // =========================================================================
  // MỞ RỘNG ĐỢT 2 (29 → 40 MÔ HÌNH): KÈM CHỈ SỐ KPI & LỘ TRÌNH 4 TUẦN
  // =========================================================================
  {
    id: 'cu-29',
    name: 'Khu nhà trọ Công nhân “An toàn – Nghĩa tình – Tủ sách QR Bác Hồ”',
    originUnit: 'Liên đoàn Lao động & Chi bộ Khu phố TP.HCM – Bình Dương',
    locality: 'TP. Hồ Chí Minh',
    sector: 'DOANH_NGHIEP',
    sectorLabel: MODEL_SECTOR_LABELS.DOANH_NGHIEP,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Gắn bảng mã QR nghe sách nói, tư vấn pháp luật lao động và lập quỹ hỗ trợ công nhân khó khăn ngay tại cổng các khu nhà trọ công nhân đông người.',
    keyPractices: [
      'Tuần 1–2: Khảo sát 5–10 khu nhà trọ đông công nhân, vận động chủ nhà trọ đồng hành không tăng giá phòng đột ngột.',
      'Tuần 3–4: Lắp bảng QR Không gian Văn hóa Hồ Chí Minh (nghe Audio 60s), tổ chức khám sức khỏe & tuyên truyền PCCC.',
    ],
    measurableImpact: 'KPI: 100% khu nhà trọ điểm có góc QR & quy ước văn minh; giảm 80% mâu thuẫn, trộm cắp; 100% công nhân tiếp cận tư vấn pháp luật miễn phí.',
    hcmLesson: 'Chăm lo thiết thực đời sống vật chất, tinh thần của giai cấp công nhân theo lời Bác dạy.',
    tags: ['nhà trọ', 'công nhân', 'pccc', 'tủ sách qr', 'an sinh', 'khu phố', 'lộ trình 4 tuần'],
    sourceDoc: 'Mô hình Dân vận khéo Liên đoàn Lao động TP.HCM & Phường Thủ Dầu Một',
    createdAt: '2026-12-13T00:00:00Z',
  },
  {
    id: 'cu-30',
    name: 'Chung cư Văn minh — “Thang máy Tri thức & Hộp thư Lắng nghe Cư dân”',
    originUnit: 'Ban Quản trị Chung cư & Chi bộ Khu dân cư Đô thị mới',
    locality: 'TP. Hồ Chí Minh',
    sector: 'KHU_PHO',
    sectorLabel: MODEL_SECTOR_LABELS.KHU_PHO,
    pillar: 'DOI_MOI',
    summary:
      'Tận dụng màn hình LED sảnh/thang máy chung cư chiếu trích dẫn lời Bác dạy 15 giây, tin tức phường và đặt mã QR tiếp nhận góp ý trực tiếp của cư dân trẻ.',
    keyPractices: [
      'Tuần 1–2: Phối hợp Ban Quản trị lắp mã QR tại sảnh lễ tân và nhóm Zalo cư dân.',
      'Tuần 3–4: Phát chuyên mục “Mỗi ngày một lời Bác dạy” và công khai tiến độ xử lý phản ánh trong 48 giờ.',
    ],
    measurableImpact: 'KPI: Tiếp cận 1.000+ cư dân chung cư mỗi tuần; tỷ lệ giải quyết phản ánh đúng hạn đạt trên 95%.',
    hcmLesson: '“Văn hóa phải soi đường cho quốc dân đi” — đưa văn hóa Hồ Chí Minh vào từng không gian sống hiện đại.',
    tags: ['chung cư', 'đô thị mới', 'cư dân trẻ', 'màn hình led', 'zalo', 'khu phố'],
    sourceDoc: 'Thực tiễn xây dựng Không gian Văn hóa Hồ Chí Minh tại các khu chung cư TP.HCM',
    createdAt: '2026-12-13T00:00:00Z',
  },
  {
    id: 'cu-31',
    name: 'Cơ sở Tôn giáo “Tốt đời, đẹp đạo” — Góc Tri ân Bác Hồ & Quỹ Học bổng Nghĩa tình',
    originUnit: 'Chùa Hội Khánh, Giáo xứ Phú Cường & Mặt trận Tổ quốc Phường Thủ Dầu Một',
    locality: 'Phường Thủ Dầu Một, TP.HCM',
    sector: 'TON_GIAO',
    sectorLabel: MODEL_SECTOR_LABELS.TON_GIAO,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Xây dựng góc trưng bày tư liệu Bác Hồ với khối Đại đoàn kết tôn giáo (đặc biệt dấu ấn Cụ Nguyễn Sinh Sắc tại Chùa Hội Khánh) gắn với trao học bổng, bữa cơm từ thiện.',
    keyPractices: [
      'Tuần 1–2: Trao đổi đồng thuận với chức sắc tôn giáo, thiết kế góc trưng bày trang trọng, hài hòa kiến trúc thờ tự.',
      'Tuần 3–4: Gắn mã QR thuyết minh song ngữ Việt–Anh và tổ chức đợt trao quà an sinh không phân biệt lương giáo.',
    ],
    measurableImpact: 'KPI: 100% cơ sở tôn giáo trọng điểm có góc trưng bày & mã QR; trao tối thiểu 20 suất học bổng/quý.',
    hcmLesson: '“Toàn thể đồng bào ta, không chia lương giáo, đoàn kết chặt chẽ” (Hồ Chí Minh Toàn tập, t.4, tr.488).',
    tags: ['tôn giáo', 'chùa hội khánh', 'đại đoàn kết', 'học bổng', 'song ngữ', 'nguyễn sinh sắc'],
    sourceDoc: 'Ban Dân vận & Ủy ban MTTQ Việt Nam Phường Thủ Dầu Một',
    createdAt: '2026-12-13T00:00:00Z',
  },
  {
    id: 'cu-32',
    name: 'Doanh nghiệp Tư nhân “Văn hóa Doanh nghiệp Học Bác — Giữ chữ Tín & Trách nhiệm Xã hội”',
    originUnit: 'Hội Doanh nghiệp trẻ & Chi bộ Doanh nghiệp ngoài khu vực Nhà nước',
    locality: 'TP. Hồ Chí Minh',
    sector: 'DOANH_NGHIEP',
    sectorLabel: MODEL_SECTOR_LABELS.DOANH_NGHIEP,
    pillar: 'DOI_MOI',
    summary:
      'Xây dựng góc đọc sách điện tử Bác Hồ tại phòng nghỉ nhân viên, thực hành văn hóa làm việc tiết kiệm – đúng giờ – trung thực và đồng hành an sinh cùng phường.',
    keyPractices: [
      'Tuần 1–2: Ban hành 5 quy tắc ứng xử công sở theo chuẩn mực Cần – Kiệm – Liêm – Chính.',
      'Tuần 3–4: Tổ chức 01 buổi sinh hoạt chuyên đề ngắn (30 phút) và nhận đỡ đầu 02 học sinh vượt khó của phường.',
    ],
    measurableImpact: 'KPI: Giảm 15% lãng phí điện/vật tư văn phòng; 100% nhân sự tham gia hoạt động thiện nguyện địa phương.',
    hcmLesson: '“Nói đi đôi với làm”, giữ chữ Tín và phụng sự cộng đồng.',
    tags: ['doanh nghiệp tư nhân', 'văn hóa doanh nghiệp', 'tiết kiệm', 'trách nhiệm xã hội', 'csr'],
    sourceDoc: 'Kỷ yếu Mô hình Không gian Văn hóa Hồ Chí Minh khối Doanh nghiệp TP.HCM',
    createdAt: '2026-12-13T00:00:00Z',
  },
  {
    id: 'cu-33',
    name: 'Trạm Y tế Cơ sở “Bác sĩ Gia đình Điện tử & Khám bệnh Tận nhà cho Người Cao tuổi”',
    originUnit: 'Trạm Y tế Phường Thủ Dầu Một & Đội Thầy thuốc Trẻ Tình nguyện',
    locality: 'Phường Thủ Dầu Một, TP.HCM',
    sector: 'Y_TE',
    sectorLabel: MODEL_SECTOR_LABELS.Y_TE,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Kết hợp hồ sơ sức khỏe điện tử với lịch thăm khám định kỳ tại nhà cho các cụ cao niên neo đơn, gia đình chính sách trên địa bàn phường.',
    keyPractices: [
      'Tuần 1–2: Lập danh sách người cao tuổi neo đơn, bệnh mãn tính theo từng khu phố.',
      'Tuần 3–4: Triển khai 2 đợt khám tận nhà/tháng, cấp phát thuốc thiết yếu và hướng dẫn dinh dưỡng qua Zalo gia đình.',
    ],
    measurableImpact: 'KPI: 100% người cao tuổi neo đơn được theo dõi sức khỏe định kỳ; mức độ hài lòng đạt trên 98%.',
    hcmLesson: '“Lương y phải như từ mẫu” (Thư gửi Hội nghị cán bộ y tế 27/02/1955).',
    tags: ['trạm y tế', 'người cao tuổi', 'khám tận nhà', 'hồ sơ sức khỏe', 'lương y'],
    sourceDoc: 'Mô hình Y tế cơ sở Học tập & Làm theo Bác Phường Thủ Dầu Một',
    createdAt: '2026-12-13T00:00:00Z',
  },
  {
    id: 'cu-34',
    name: 'Trường học Hạnh phúc — “Tiết học Bảo tàng 3D & Hộ chiếu Địa chỉ Đỏ Đất Thủ”',
    originUnit: 'Các trường Tiểu học, THCS, THPT trên địa bàn Phường Thủ Dầu Một',
    locality: 'Phường Thủ Dầu Một, TP.HCM',
    sector: 'TRUONG_HOC',
    sectorLabel: MODEL_SECTOR_LABELS.TRUONG_HOC,
    pillar: 'DOI_MOI',
    summary:
      'Tích hợp 6 Phòng Bảo tàng 3D (72 hiện vật) vào giờ Sinh hoạt dưới cờ và tổ chức hành trình check-in Hộ chiếu Địa chỉ Đỏ cuối tuần cho học sinh.',
    keyPractices: [
      'Tuần 1–2: Tập huấn giáo viên sử dụng Bảo tàng 3D WebGL & Ngân hàng 135 câu hỏi hội thi.',
      'Tuần 3–4: Tổ chức 01 tiết học trải nghiệm 3D tại lớp + 01 chuyến về nguồn check-in QR tại Nhà Truyền thống / Chùa Hội Khánh.',
    ],
    measurableImpact: 'KPI: 90%+ học sinh hoàn thành tối thiểu 03 chặng Hộ chiếu Địa chỉ Đỏ; tăng rõ rệt điểm số môn Lịch sử địa phương.',
    hcmLesson: '“Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người” (Hồ Chí Minh Toàn tập, t.11, tr.528).',
    tags: ['trường học', 'học sinh', 'bảo tàng 3d', 'hộ chiếu địa chỉ đỏ', 'lịch sử địa phương'],
    sourceDoc: 'Ngành Giáo dục & Đào tạo Phường Thủ Dầu Một',
    createdAt: '2026-12-13T00:00:00Z',
  },
  {
    id: 'cu-35',
    name: 'Chợ Truyền thống 4.0 — “Tiểu thương Văn minh · Thanh toán Số · Quầy Rau 0 đồng”',
    originUnit: 'Ban Quản lý Chợ Thủ Dầu Một & Chi hội Phụ nữ Khu phố 1',
    locality: 'Phường Thủ Dầu Một, TP.HCM',
    sector: 'DOANH_NGHIEP',
    sectorLabel: MODEL_SECTOR_LABELS.DOANH_NGHIEP,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Kết hợp thanh toán không dùng tiền mặt, niêm yết giá minh bạch và quyên góp rau củ tươi cuối buổi cho Bếp cơm nghĩa tình 0 đồng.',
    keyPractices: [
      'Tuần 1–2: Hỗ trợ 100% sạp hàng tạo mã QR thanh toán & ký cam kết cân đúng, bán thật, không xả rác.',
      'Tuần 3–4: Thiết lập điểm gom thực phẩm sạch cuối ngày chuyển về Bếp cơm nghĩa tình phục vụ lao động nghèo.',
    ],
    measurableImpact: 'KPI: 85%+ tiểu thương dùng thanh toán QR; đóng góp 200+ kg thực phẩm sạch/tháng cho bếp ăn 0 đồng.',
    hcmLesson: 'Thực hành đức tính “Liêm – Chính” và tinh thần lá lành đùm lá rách.',
    tags: ['chợ truyền thống', 'chợ thủ dầu một', 'tiểu thương', 'thanh toán số', 'bếp cơm 0 đồng'],
    sourceDoc: 'Hội LHPN & Ban Quản lý Chợ Phường Thủ Dầu Một',
    createdAt: '2026-12-13T00:00:00Z',
  },
  {
    id: 'cu-36',
    name: 'Bộ phận Một cửa “4 Xin – 4 Luôn” & Trả kết quả Hồ sơ Tận nhà cho Người yếu thế',
    originUnit: 'UBND Phường Thủ Dầu Một & Chi bộ Cơ quan Hành chính',
    locality: 'Phường Thủ Dầu Một, TP.HCM',
    sector: 'CO_QUAN_UBND',
    sectorLabel: MODEL_SECTOR_LABELS.CO_QUAN_UBND,
    pillar: 'CONG_VU',
    summary:
      'Thực hiện nghiêm văn hóa công sở “4 Xin – 4 Luôn”, niêm yết tiến độ xử lý theo phương châm 6 Rõ và cử đoàn viên giao trả kết quả tận nhà cho người khuyết tật, cao tuổi.',
    keyPractices: [
      'Tuần 1–2: Công khai bảng đánh giá hài lòng QR tại từng quầy tiếp dân và quy trình 6 Rõ.',
      'Tuần 3–4: Triển khai đội giao hồ sơ tận nhà miễn phí và họp rút kinh nghiệm hằng tuần từ góp ý của dân.',
    ],
    measurableImpact: 'KPI: Tỷ lệ hồ sơ giải quyết đúng và trước hạn đạt >= 99%; chỉ số hài lòng công dân >= 96%.',
    hcmLesson: '“Cán bộ là người đầy tớ thật trung thành của nhân dân” (Di chúc 1969).',
    tags: ['cải cách hành chính', 'một cửa', '4 xin 4 luôn', '6 rõ', 'trả hồ sơ tận nhà', 'ubnd'],
    sourceDoc: 'UBND Phường Thủ Dầu Một — Thực hành Chỉ thị 07-CT/TW',
    createdAt: '2026-12-13T00:00:00Z',
  },
  {
    id: 'cu-37',
    name: 'Bảo tồn Làng nghề Sơn mài & Gốm Đất Thủ gắn Du lịch Di sản Số',
    originUnit: 'Hội Nghệ nhân Tương Bình Hiệp – Chánh Nghĩa & Đoàn Thanh niên Phường',
    locality: 'Phường Thủ Dầu Một, TP.HCM',
    sector: 'TRUYEN_THONG_SO',
    sectorLabel: MODEL_SECTOR_LABELS.TRUYEN_THONG_SO,
    pillar: 'DOI_MOI',
    summary:
      'Số hóa câu chuyện làng nghề sơn mài Tương Bình Hiệp và gốm Chánh Nghĩa bằng video ngắn, ảnh Xưa & Nay, thuyết minh song ngữ Việt–Anh kết nối tour trải nghiệm.',
    keyPractices: [
      'Tuần 1–2: Ghi hình quy trình chế tác sơn mài/gốm và phỏng vấn nghệ nhân cao niên.',
      'Tuần 3–4: Gắn mã QR di sản song ngữ tại xưởng nghề và tích hợp vào bản đồ du lịch văn hóa phường.',
    ],
    measurableImpact: 'KPI: Số hóa 10+ cơ sở làng nghề tiêu biểu; tăng 40% lượt khách và học sinh tham quan trải nghiệm.',
    hcmLesson: 'Giữ gìn và phát huy tinh hoa văn hóa dân tộc trong hội nhập quốc tế.',
    tags: ['làng nghề', 'sơn mài', 'gốm', 'du lịch di sản', 'song ngữ', 'số hóa'],
    sourceDoc: 'Phòng Văn hóa & Ban Tuyên giáo Phường Thủ Dầu Một',
    createdAt: '2026-12-13T00:00:00Z',
  },
  {
    id: 'cu-38',
    name: 'Đài Truyền thanh Thông minh — Bản tin 60 giây “Lời Bác Dạy Ngày Này Năm Xưa”',
    originUnit: 'Trung tâm Văn hóa – Truyền thanh Phường Thủ Dầu Một',
    locality: 'Phường Thủ Dầu Một, TP.HCM',
    sector: 'TRUYEN_THONG_SO',
    sectorLabel: MODEL_SECTOR_LABELS.TRUYEN_THONG_SO,
    pillar: 'DOI_MOI',
    summary:
      'Sử dụng kho 365 ngày “Ngày này năm xưa” & giọng đọc AI Voice Studio phát bản tin 60 giây đều đặn vào 06h30 sáng trên loa truyền thanh và nhóm Zalo 5 khu phố.',
    keyPractices: [
      'Tuần 1–2: Thiết lập lịch phát tự động 60 giây/ngày kết hợp 1 gợi ý việc tốt hôm nay.',
      'Tuần 3–4: Chia sẻ bản audio ngắn lên Fanpage Đất Thủ và nhóm Tổ dân phố để người bận rộn nghe trên điện thoại.',
    ],
    measurableImpact: 'KPI: Duy trì 365/365 ngày phát sóng liên tục; 5.000+ lượt nghe mỗi tháng trên đa nền tảng.',
    hcmLesson: 'Truyền thông ngắn gọn, dễ hiểu, thiết thực hằng ngày theo phong cách báo chí Hồ Chí Minh.',
    tags: ['truyền thanh', 'podcast', 'audio 60s', '365 ngày', 'ai voice', 'zalo'],
    sourceDoc: 'Hệ sinh thái số Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một',
    createdAt: '2026-12-13T00:00:00Z',
  },
  {
    id: 'cu-39',
    name: 'CLB Gia đình Trẻ Hạnh phúc — “Xây dựng Gia đình 5 Không, 3 Sạch & Giờ Đọc sách Gia đình”',
    originUnit: 'Hội Liên hiệp Phụ nữ & Đoàn Thanh niên Phường Thủ Dầu Một',
    locality: 'Phường Thủ Dầu Một, TP.HCM',
    sector: 'KHU_PHO',
    sectorLabel: MODEL_SECTOR_LABELS.KHU_PHO,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Khuyến khích mỗi gia đình trẻ dành 15 phút buổi tối cùng con đọc truyện kể Bác Hồ trên Tủ sách số, rèn kỹ năng ứng xử không bạo lực và tiết kiệm chi tiêu.',
    keyPractices: [
      'Tuần 1–2: Thành lập nhóm CLB tại 5 khu phố, chia sẻ bộ truyện kể Bác Hồ với thiếu nhi có giọng đọc.',
      'Tuần 3–4: Tổ chức cuộc thi ảnh/video ngắn “15 phút cùng con đọc chuyện Bác Hồ” dịp Ngày Gia đình Việt Nam 28/6.',
    ],
    measurableImpact: 'KPI: 150+ gia đình trẻ tham gia thường xuyên; 100% hộ đạt danh hiệu Gia đình Văn hóa.',
    hcmLesson: '“Nhiều gia đình cộng lại mới thành xã hội, gia đình tốt thì xã hội mới tốt” (Hồ Chí Minh Toàn tập, t.12, tr.300).',
    tags: ['gia đình trẻ', 'phụ nữ', '5 không 3 sạch', 'đọc sách', 'thiếu nhi', 'văn hóa gia đình'],
    sourceDoc: 'Hội LHPN Phường Thủ Dầu Một',
    createdAt: '2026-12-13T00:00:00Z',
  },
  {
    id: 'cu-40',
    name: 'Tổ Tự quản PCCC & Camera An ninh Khu dân cư — “Bình yên từng con hẻm Đất Thủ”',
    originUnit: 'Công an Phường, Dân quân tự vệ & Tổ Bảo vệ ANTT cơ sở',
    locality: 'Phường Thủ Dầu Một, TP.HCM',
    sector: 'LLVT',
    sectorLabel: MODEL_SECTOR_LABELS.LLVT,
    pillar: 'PHUC_VU_DAN',
    summary:
      'Xây dựng Tổ liên gia an toàn PCCC, trang bị bình chữa cháy công cộng đầu hẻm, kết nối camera an ninh xã hội hóa và hướng dẫn kỹ năng thoát nạn cho hộ kinh doanh.',
    keyPractices: [
      'Tuần 1–2: Rà soát 100% hộ kinh doanh, nhà trọ có nguy cơ cháy nổ; lắp đặt điểm chữa cháy công cộng.',
      'Tuần 3–4: Tổ chức diễn tập PCCC 15 phút tại khu dân cư và trực phản ứng nhanh 24/7 qua nhóm Zalo an ninh.',
    ],
    measurableImpact: 'KPI: 100% khu phố có Tổ liên gia PCCC hoạt động thực chất; giảm thiểu tối đa sự cố cháy nổ, mất an ninh.',
    hcmLesson: '“Vì nước quên thân, vì dân phục vụ” — giữ gìn cuộc sống bình yên cho nhân dân.',
    tags: ['pccc', 'an ninh trật tự', 'camera', 'công an phường', 'tổ liên gia', 'llvt'],
    sourceDoc: 'Công an Phường Thủ Dầu Một — Học tập 6 điều Bác Hồ dạy CAND',
    createdAt: '2026-12-13T00:00:00Z',
  },
];

const CUSTOM_MODELS_FILE = path.resolve(process.cwd(), 'data', 'exemplary-models-brain.json');
let customModelsCache: CrossUnitExemplaryModel[] | null = null;

function loadCustomModels(): CrossUnitExemplaryModel[] {
  if (customModelsCache) return customModelsCache;
  try {
    if (fs.existsSync(CUSTOM_MODELS_FILE)) {
      const raw = fs.readFileSync(CUSTOM_MODELS_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        customModelsCache = parsed;
        return customModelsCache;
      }
    }
  } catch {
    // Fallback to empty array in read-only serverless environment
  }
  customModelsCache = [];
  return customModelsCache;
}

function saveCustomModels(list: CrossUnitExemplaryModel[]): void {
  customModelsCache = list;
  try {
    const dir = path.dirname(CUSTOM_MODELS_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(CUSTOM_MODELS_FILE, JSON.stringify(list, null, 2), 'utf-8');
  } catch {
    // On Vercel serverless (read-only fs), keep cleanly in memory for warm lambda
  }
}

export function normalizeVi(text: string): string {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getAllBrainModels(): CrossUnitExemplaryModel[] {
  return [...loadCustomModels(), ...CURATED_CROSS_UNIT_MODELS];
}

export function getBrainStats() {
  const all = getAllBrainModels();
  const bySector: Record<string, number> = {};
  for (const m of all) {
    bySector[m.sector] = (bySector[m.sector] || 0) + 1;
  }
  const uniqueUnits = new Set(all.map((m) => m.originUnit)).size;
  return {
    totalModels: all.length,
    curatedCount: CURATED_CROSS_UNIT_MODELS.length,
    customCount: all.length - CURATED_CROSS_UNIT_MODELS.length,
    uniqueUnits,
    bySector,
    sectors: MODEL_SECTOR_LABELS,
  };
}

export function addExternalModelToBrain(input: {
  name: string;
  originUnit: string;
  locality?: string;
  sector?: ModelSector;
  pillar?: 'DOI_MOI' | 'CONG_VU' | 'PHUC_VU_DAN';
  summary: string;
  keyPractices?: string[];
  measurableImpact?: string;
  hcmLesson?: string;
  tags?: string[];
  sourceDoc?: string;
}): CrossUnitExemplaryModel {
  const sector: ModelSector =
    input.sector && MODEL_SECTOR_LABELS[input.sector] ? input.sector : 'KHU_PHO';
  const entry: CrossUnitExemplaryModel = {
    id: `custom-${crypto.randomBytes(4).toString('hex')}`,
    name: String(input.name).trim().slice(0, 180),
    originUnit: String(input.originUnit).trim().slice(0, 160),
    locality: String(input.locality || 'Đơn vị kết nối chia sẻ kinh nghiệm').trim().slice(0, 120),
    sector,
    sectorLabel: MODEL_SECTOR_LABELS[sector],
    pillar: input.pillar || 'PHUC_VU_DAN',
    summary: String(input.summary).trim().slice(0, 600),
    keyPractices:
      Array.isArray(input.keyPractices) && input.keyPractices.length > 0
        ? input.keyPractices.map((s) => String(s).trim()).filter(Boolean).slice(0, 5)
        : [String(input.summary).trim().slice(0, 260)],
    measurableImpact: String(
      input.measurableImpact || 'Được đơn vị đánh giá hiệu quả thực chất và phù hợp nhân rộng.'
    )
      .trim()
      .slice(0, 300),
    hcmLesson: String(
      input.hcmLesson || 'Học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh.'
    )
      .trim()
      .slice(0, 240),
    tags:
      Array.isArray(input.tags) && input.tags.length > 0
        ? input.tags.map((t) => String(t).trim()).filter(Boolean).slice(0, 8)
        : [MODEL_SECTOR_LABELS[sector], String(input.originUnit).trim().slice(0, 40)],
    sourceDoc: String(input.sourceDoc || 'Đóng góp trực tiếp vào Bộ não Tri thức Liên đơn vị').trim().slice(0, 180),
    isCustomContribution: true,
    createdAt: new Date().toISOString(),
  };

  const current = loadCustomModels();
  const updated = [entry, ...current].slice(0, 100);
  saveCustomModels(updated);
  return entry;
}

/**
 * Truy xuất ngữ nghĩa (RAG) các mô hình tiêu biểu từ các đơn vị khác phù hợp nhất
 * với bài toán/chủ đề và loại hình đơn vị của người dùng.
 */
export function retrieveRelevantModels(
  query: string,
  unitType?: string,
  topK = 5
): CrossUnitExemplaryModel[] {
  const all = getAllBrainModels();
  const qNorm = normalizeVi(query);
  const tokens = qNorm.split(' ').filter((w) => w.length >= 2);

  // Map unitType from AI Advisor form to ModelSector
  const unitToSector: Record<string, ModelSector> = {
    KHU_PHO: 'KHU_PHO',
    CO_QUAN_UBND: 'CO_QUAN_UBND',
    TRUONG_HOC: 'TRUONG_HOC',
    DOAN_THE: 'KHU_PHO',
    TON_GIAO: 'TON_GIAO',
    DOANH_NGHIEP: 'DOANH_NGHIEP',
    Y_TE: 'Y_TE',
    LLVT: 'LLVT',
    TRUYEN_THONG_SO: 'TRUYEN_THONG_SO',
  };
  const preferredSector = unitType ? unitToSector[unitType] : undefined;

  const scored = all.map((m) => {
    let score = 0;
    const haystack = normalizeVi(
      `${m.name} ${m.originUnit} ${m.sectorLabel} ${m.summary} ${m.keyPractices.join(' ')} ${m.tags.join(' ')} ${m.hcmLesson}`
    );

    if (preferredSector && m.sector === preferredSector) {
      score += 6;
    }
    for (const tag of m.tags) {
      const tNorm = normalizeVi(tag);
      if (tNorm && qNorm.includes(tNorm)) {
        score += 5;
      }
    }
    for (const tok of tokens) {
      if (haystack.includes(tok)) {
        score += tok.length >= 4 ? 2 : 1;
      }
    }
    if (m.isCustomContribution) {
      score += 2; // Ưu tiên nhẹ các mô hình mới do đơn vị vừa nạp vào Bộ não
    }
    return { model: m, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK).map((s) => s.model);
}

/** Format retrieved cross-unit models as compact, high-signal RAG context for Gemini prompts */
export function formatModelsForAiContext(models: CrossUnitExemplaryModel[]): string {
  return models
    .map(
      (m, idx) =>
        `[${idx + 1}] MÔ HÌNH: "${m.name}"
- Đơn vị nguồn: ${m.originUnit} (${m.locality}) | Khối: ${m.sectorLabel}
- Cách làm cốt lõi: ${m.summary}
- Hiệu quả đo lường: ${m.measurableImpact}
- Lời Bác gắn kết: ${m.hcmLesson}`
    )
    .join('\n\n');
}
