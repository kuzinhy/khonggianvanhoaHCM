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
