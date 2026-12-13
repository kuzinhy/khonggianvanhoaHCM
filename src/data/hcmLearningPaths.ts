import type { SpaceTab } from '../components/ProfessionalNavbar';

export type LearningAudience = 'citizen' | 'student' | 'unit';
export const LEARNING_AUDIENCES: { id: LearningAudience; label: string }[] = [
  { id: 'citizen', label: 'Người dân' },
  { id: 'student', label: 'Học sinh, sinh viên' },
  { id: 'unit', label: 'Cán bộ, chi bộ' },
];
export interface LearningStep { title: string; minutes: number; instruction: string; tab: SpaceTab; }
export interface LearningPath {
  id: string; audience: LearningAudience; title: string; goal: string; question: string; outcome: string; steps: LearningStep[];
}
export const HCM_LEARNING_PATHS: LearningPath[] = [
  { id: 'citizen-daily', audience: 'citizen', title: 'Học từ câu chuyện, làm từ việc nhỏ', goal: 'Kết nối một câu chuyện với cách ứng xử trong gia đình và khu dân cư.', question: 'Việc nào bạn có thể bắt đầu hôm nay, và làm sao biết việc đó đã giúp ích?', outcome: 'Một việc cụ thể, người được hỗ trợ và thời điểm thực hiện.', steps: [
    { title: 'Đọc và đối chiếu', minutes: 5, instruction: 'Chọn một chuyện kể. Đọc cả phần ghi nguồn; phân biệt lời trích với phần diễn giải.', tab: 'STORIES_LEARNING' },
    { title: 'Nhìn quanh cộng đồng', minutes: 5, instruction: 'Xem một gương sáng. Ghi điều bạn có thể học và điều cần điều chỉnh cho hoàn cảnh của mình.', tab: 'EXEMPLARY_PEOPLE' },
    { title: 'Chọn bước đầu tiên', minutes: 5, instruction: 'Tham khảo một mô hình, rồi viết một việc nhỏ phù hợp với thời gian và khả năng của bạn.', tab: 'MODELS' },
  ] },
  { id: 'citizen-local', audience: 'citizen', title: 'Tìm hiểu di sản nơi mình sống', goal: 'Chuẩn bị một buổi tìm hiểu di sản Đất Thủ cùng gia đình.', question: 'Bạn muốn kể lại điều gì về địa phương, và dựa vào tư liệu nào?', outcome: 'Một địa điểm muốn tìm hiểu, ghi chú nguồn và câu hỏi cho lần tham quan.', steps: [
    { title: 'Chọn địa điểm', minutes: 5, instruction: 'Mở kho di tích Đất Thủ, chọn một địa điểm và đọc phần giới thiệu.', tab: 'TDM_HOUSE' },
    { title: 'Đọc bối cảnh', minutes: 5, instruction: 'Tìm trong lịch sử địa phương những thông tin giúp hiểu thêm địa điểm. Ghi lại nguồn của thông tin.', tab: 'PARTY_HISTORY' },
    { title: 'Quan sát qua ảnh', minutes: 5, instruction: 'Đọc chú thích ảnh, ghi một điều quan sát được và một điều còn cần xác minh. Trước khi đi, kiểm tra giờ mở cửa với nơi quản lý.', tab: 'PHOTO_ARCHIVE' },
  ] },
  { id: 'student-timeline', audience: 'student', title: 'Từ dấu mốc đến câu hỏi lịch sử', goal: 'Tập đọc tư liệu, sắp xếp sự kiện và trình bày bằng lời của mình.', question: 'Hai sự kiện có liên hệ gì? Chi tiết nào trong tư liệu giúp bạn giải thích?', outcome: 'Đoạn trình bày ngắn gồm hai dấu mốc, một nhận xét và nguồn tham khảo.', steps: [
    { title: 'Chọn hai dấu mốc', minutes: 5, instruction: 'Chọn hai sự kiện trong dòng thời gian. Ghi ngày, địa điểm và nội dung chính.', tab: 'TIMELINE' },
    { title: 'Đặt vào hành trình', minutes: 5, instruction: 'Tìm địa danh liên quan trên hành trình. Đọc phần bối cảnh trước khi rút ra nhận xét.', tab: 'FOOTPRINTS' },
    { title: 'Kiểm tra cách hiểu', minutes: 10, instruction: 'Đọc phần tiểu sử liên quan, đối chiếu ghi chép và viết lại bằng lời của mình. Nhờ giáo viên hỗ trợ nếu có thông tin chưa thống nhất.', tab: 'BIO' },
  ] },
  { id: 'student-reading', audience: 'student', title: 'Đọc chủ động, trình bày có nguồn', goal: 'Luyện ghi chép và thảo luận một tác phẩm theo khả năng của người học.', question: 'Đâu là ý của tác giả, đâu là suy nghĩ của bạn? Bạn sẽ dẫn nguồn thế nào?', outcome: 'Phiếu đọc gồm tên tác phẩm, nguồn, ý chính và một câu hỏi thảo luận.', steps: [
    { title: 'Chọn đoạn đọc', minutes: 5, instruction: 'Chọn một tác phẩm trong thư viện. Ghi tên, năm và thông tin nguồn đang được hiển thị.', tab: 'BOOKS' },
    { title: 'Đọc trong ngữ cảnh', minutes: 10, instruction: 'Đối chiếu một lời dạy với phần bối cảnh và nguồn đi kèm; tránh tách riêng câu chữ để suy diễn.', tab: 'QUOTES' },
    { title: 'Liên hệ và trao đổi', minutes: 5, instruction: 'Chọn một chuyện kể để so sánh. Viết ý kiến riêng và câu hỏi muốn trao đổi với thầy cô, bạn bè.', tab: 'STORIES_LEARNING' },
  ] },
  { id: 'unit-meeting', audience: 'unit', title: 'Chuẩn bị sinh hoạt chuyên đề', goal: 'Tạo khung trao đổi gắn nội dung học tập với một vấn đề cụ thể của đơn vị.', question: 'Đơn vị cần cải thiện việc gì, ai phụ trách và khi nào cùng xem lại kết quả?', outcome: 'Một đề xuất gồm vấn đề, việc làm, người phụ trách, thời hạn và cách theo dõi.', steps: [
    { title: 'Đọc tư liệu nền', minutes: 10, instruction: 'Chọn tác phẩm hoặc trích đoạn phù hợp. Người chủ trì kiểm tra nguồn và chuẩn bị câu hỏi trao đổi.', tab: 'BOOKS' },
    { title: 'Thảo luận tình huống', minutes: 15, instruction: 'Tham khảo một mô hình rồi đối chiếu với vấn đề của đơn vị. Ghi rõ điều kiện áp dụng và khó khăn dự kiến.', tab: 'MODELS' },
    { title: 'Thống nhất việc làm', minutes: 10, instruction: 'Tham khảo gương thực hành, chọn một việc có thể làm và thống nhất người phụ trách, thời hạn cùng cách kiểm tra kết quả.', tab: 'EXEMPLARY_PEOPLE' },
  ] },
  { id: 'unit-community', audience: 'unit', title: 'Lắng nghe và phục vụ cộng đồng', goal: 'Chuẩn bị hoạt động lắng nghe người dân và cải thiện một việc phục vụ thiết thực.', question: 'Người dân đã phản hồi điều gì? Có thể kiểm chứng thay đổi bằng cách nào?', outcome: 'Kế hoạch thử một cải tiến nhỏ và lịch lấy ý kiến sau thực hiện.', steps: [
    { title: 'Gợi mở trao đổi', minutes: 5, instruction: 'Chọn lời dạy phù hợp, đọc nguồn và bối cảnh để làm điểm mở đầu cho thảo luận.', tab: 'QUOTES' },
    { title: 'Học cách thực hành', minutes: 10, instruction: 'Đọc một chuyện kể và liên hệ với tình huống phục vụ người dân. Khi thảo luận, không đưa thông tin cá nhân nhạy cảm vào ghi chép.', tab: 'STORIES_LEARNING' },
    { title: 'Chọn cải tiến', minutes: 10, instruction: 'Tham khảo mô hình, chọn một thay đổi nhỏ, xác định cách tiếp nhận ý kiến và thời điểm xem lại kết quả.', tab: 'MODELS' },
  ] },
  { id: 'citizen-museum-3d', audience: 'citizen', title: 'Tham quan Bảo tàng 3D & Hộ chiếu Địa chỉ Đỏ', goal: 'Trải nghiệm 6 Phòng triển lãm 3D (72 hiện vật) và thực hành hành trình về nguồn tại 27 di tích Đất Thủ.', question: 'Hiện vật nào gây xúc động nhất và di tích nào gần nơi bạn ở nhất?', outcome: 'Hoàn thành ít nhất 5 điểm khám phá 3D và check-in 01 Địa chỉ Đỏ tại Phường Thủ Dầu Một.', steps: [
    { title: 'Đi bộ 360° trong 6 Phòng 3D', minutes: 10, instruction: 'Mở Bảo tàng 3D, bật Tour AI Dẫn Chuyện để tham quan từ Làng Sen, Pác Bó, Nhà sàn đến Đất Thủ hôm nay.', tab: 'EXHIBIT' },
    { title: 'So sánh Xưa & Nay tại Địa chỉ Đỏ', minutes: 5, instruction: 'Chọn Nhà Truyền thống hoặc Chùa Hội Khánh, kéo thanh trượt Xưa & Nay và nghe thuyết minh song ngữ.', tab: 'TDM_HOUSE' },
    { title: 'Hoàn thành thử thách Hộ chiếu số', minutes: 10, instruction: 'Đăng nhập Hộ chiếu Địa chỉ Đỏ, trả lời 3 câu hỏi tìm hiểu và nhận dấu xác nhận hoàn thành chặng.', tab: 'TDM_HOUSE' },
  ] },
  { id: 'student-contest-5dieu', audience: 'student', title: 'Thực hành 5 Điều Bác Dạy & Chinh phục Hội thi', goal: 'Vừa củng cố kiến thức lịch sử chính thống, vừa rèn kỹ năng xử lý tình huống đạo đức hằng ngày.', question: 'Trong 5 điều Bác Hồ dạy, em sẽ rèn điều nào rõ nét nhất trong tuần này?', outcome: 'Đạt chứng nhận Hội thi trực tuyến (Bảng C/B) và ghi nhận 01 việc tốt hằng tuần.', steps: [
    { title: 'Khám phá Không gian Thiếu nhi & Đời thường Bác', minutes: 5, instruction: 'Đọc 01 câu chuyện về tình thương của Bác với thiếu nhi hoặc bức thư khai trường 9/1945.', tab: 'STORIES_LEARNING' },
    { title: 'Nghe bản tin 60s Ngày này năm xưa', minutes: 5, instruction: 'Mở chuyên mục Ngày này năm xưa, nghe bản tin giọng đọc AI và xem gợi ý việc làm hôm nay.', tab: 'QUOTES' },
    { title: 'Tham gia Hội thi Trực tuyến (135 câu)', minutes: 15, instruction: 'Chọn Bảng thi phù hợp, đọc kỹ phần giải thích trích dẫn Toàn tập sau khi nộp bài.', tab: 'CONTEST' },
  ] },
  { id: 'unit-directive07-6ro', audience: 'unit', title: 'Triển khai Chỉ thị 07 (6 Rõ) & Biểu mẫu Chi bộ', goal: 'Chuyển hóa nghị quyết thành kế hoạch 6 Rõ có người phụ trách, hạn hoàn thành và biểu mẫu chuẩn.', question: 'Đơn vị cần chọn khâu đột phá nào để người dân cảm nhận rõ sự chuyển biến trong 30 ngày?', outcome: 'Hoàn chỉnh 01 Kế hoạch 6 Rõ (tải Word .doc) và 01 Bản cam kết Quy định 144-QĐ/TW.', steps: [
    { title: 'Đọc Tóm tắt 1 trang Chỉ thị 07 & Quy định 144', minutes: 5, instruction: 'Nắm chắc 5 chuẩn mực đạo đức cách mạng và phương châm 6 Rõ tại trang Thực hành Chỉ thị 07.', tab: 'PRACTICE_07' },
    { title: 'Tham khảo Bộ não AI 40 Mô hình Liên đơn vị', minutes: 10, instruction: 'Dùng Trợ lý AI Mô hình để đối chiếu KPI và lộ trình 4 tuần phù hợp với đặc thù khu phố/cơ quan.', tab: 'PRACTICE_07' },
    { title: 'Tải Biểu mẫu Word (.doc) / In A4 triển khai', minutes: 10, instruction: 'Tải trực tiếp Kế hoạch 6 Rõ và Biên bản sinh hoạt chuyên đề Chi bộ để đưa vào thực hiện ngay.', tab: 'PRACTICE_07' },
  ] },
  { id: 'unit-digital-literacy', audience: 'unit', title: 'Tổ chức “Bình dân Học vụ Số” tại Khu phố', goal: 'Kế thừa Sắc lệnh 17-SL (1945) của Bác Hồ vào công tác hỗ trợ người dân tiếp cận VNeID và dịch vụ công.', question: 'Nhóm người dân nào (người cao tuổi, tiểu thương, công nhân trọ) đang cần hỗ trợ số nhiều nhất?', outcome: 'Tổ chức ít nhất 01 buổi hướng dẫn cầm tay chỉ việc tại Nhà văn hóa Khu phố.', steps: [
    { title: 'Tìm hiểu Sắc lệnh 17-SL & Di sản Bình dân học vụ', minutes: 5, instruction: 'Đọc tư liệu Sắc lệnh khai quốc năm 1945 và lời dạy “Một dân tộc dốt là một dân tộc yếu”.', tab: 'MASTER_COMPENDIUM' },
    { title: 'Xem mô hình Đội hình Áo xanh Số hóa Đất Thủ', minutes: 5, instruction: 'Tham khảo cách làm thực tế của Đoàn Thanh niên và Tổ Công nghệ số cộng đồng phường.', tab: 'EXEMPLARY_PEOPLE' },
    { title: 'Lập lịch hỗ trợ & đo lường kết quả', minutes: 10, instruction: 'Đăng ký mô hình Dân vận khéo và ghi nhận số lượt người dân được hỗ trợ thành công.', tab: 'PRACTICE_07' },
  ] },
];
export const learningStepKey = (path: LearningPath, index: number) => `${path.id}:${index}`;
export function parseLearningProgress(raw: string | null): string[] {
  try {
    const value: unknown = JSON.parse(raw || '[]');
    const valid = new Set(HCM_LEARNING_PATHS.flatMap(path => path.steps.map((_, index) => learningStepKey(path, index))));
    return Array.isArray(value) ? [...new Set(value.filter((key): key is string => typeof key === 'string' && valid.has(key)))] : [];
  } catch { return []; }
}
