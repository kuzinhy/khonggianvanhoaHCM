/**
 * KHO VĂN KIỆN TÓM TẮT 1 TRANG & 06 BIỂU MẪU THỰC HÀNH CHUẨN
 * Phục vụ Chi bộ, Khu phố, Cơ quan, Trường học & Đoàn thể Phường Thủ Dầu Một, TP. Hồ Chí Minh
 * Hỗ trợ tải trực tiếp file Word (.doc) hoặc In chuẩn A4
 */

export interface DirectiveOnePageSummary {
  id: string;
  code: string;
  issuer: string;
  date: string;
  title: string;
  coreMessage: string;
  keyPillars: string[];
  localApplication: string;
}

export interface PracticeDocumentTemplate {
  id: string;
  code: string;
  title: string;
  targetAudience: string;
  category: 'DANG_CHI_BO' | 'CHUYEN_DE_07' | 'DAN_VAN' | 'KHONG_GIAN_VH';
  categoryLabel: string;
  summary: string;
  fileSlug: string;
  headerLine1: string;
  headerLine2: string;
  docTitle: string;
  docSubtitle: string;
  sections: Array<{
    heading: string;
    lines: string[];
  }>;
  signatureLeft?: string;
  signatureRight: string;
}

export const DIRECTIVE_ONE_PAGE_SUMMARIES: DirectiveOnePageSummary[] = [
  {
    id: 'sum-ct07',
    code: 'Chỉ thị 07-CT/TW',
    issuer: 'Bộ Chính trị',
    date: '13/7/2026',
    title: 'Đẩy mạnh thực hành Tư tưởng, Đạo đức, Phương pháp, Phong cách Hồ Chí Minh',
    coreMessage:
      'Chuyển mạnh từ “học tập, quán triệt” sang “thực hành thường xuyên, thực chất”, chính thức bổ sung yếu tố PHƯƠNG PHÁP HỒ CHÍ MINH và lấy sự hài lòng của Nhân dân làm thước đo.',
    keyPillars: [
      'Phương châm 6 Rõ: Rõ người · Rõ việc · Rõ thời gian · Rõ trách nhiệm · Rõ thẩm quyền · Rõ kết quả.',
      'Đề cao nêu gương của người đứng đầu cấp ủy, chính quyền và cán bộ, đảng viên.',
      'Gắn thực hành học Bác với cải cách hành chính, chuyển đổi số và giải quyết việc dân sinh bức xúc.',
    ],
    localApplication:
      'Đảng ủy Phường Thủ Dầu Một cụ thể hóa qua 100% chi bộ đăng ký công trình 6 Rõ, Bộ phận Một cửa công khai tiến độ và đội hình Bình dân học vụ số.',
  },
  {
    id: 'sum-qd144',
    code: 'Quy định 144-QĐ/TW',
    issuer: 'Bộ Chính trị',
    date: '09/5/2024',
    title: 'Chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới',
    coreMessage:
      'Cụ thể hóa di huấn “Cần, Kiệm, Liêm, Chính, Chí công vô tư” của Chủ tịch Hồ Chí Minh thành 5 điều chuẩn mực rõ ràng để từng đảng viên “Tự soi – Tự sửa” hằng ngày.',
    keyPillars: [
      'Điều 1: Yêu nước, tôn trọng Nhân dân, tuyệt đối trung thành với Đảng, với Tổ quốc.',
      'Điều 2: Bản lĩnh, đổi mới, sáng tạo, hội nhập.',
      'Điều 3: Cần, kiệm, liêm, chính, chí công vô tư.',
      'Điều 4: Đoàn kết, kỷ cương, tình thương, trách nhiệm.',
      'Điều 5: Gương mẫu, khiêm tốn, tu dưỡng rèn luyện, học tập suốt đời.',
    ],
    localApplication:
      '100% cán bộ, đảng viên Phường Thủ Dầu Một ký Bản cam kết tu dưỡng theo 5 chuẩn mực và tự chấm điểm trong sinh hoạt chi bộ định kỳ.',
  },
  {
    id: 'sum-ct21',
    code: 'Chỉ thị 21-CT/TU',
    issuer: 'Ban Thường vụ Thành ủy TP.HCM',
    date: '22/8/2026',
    title: 'Chuẩn hóa chất lượng Không gian Văn hóa Hồ Chí Minh theo triết lý “Tri → Tình → Hành”',
    coreMessage:
      'Xây dựng Không gian Văn hóa Hồ Chí Minh đi vào chiều sâu, tránh hình thức, kết hợp đồng bộ 3 trụ cột: Không gian Vật thể · Không gian Phi vật thể · Không gian Mạng.',
    keyPillars: [
      'TRI (Hiểu đúng): Tư liệu chính thống, chuẩn nguồn Hồ Chí Minh Toàn tập.',
      'TÌNH (Cảm sâu): Lan tỏa bằng câu chuyện gần gũi, nghệ thuật, 3D và trải nghiệm địa phương.',
      'HÀNH (Làm thật): Chuyển hóa thành việc tốt, mô hình an sinh và văn minh đô thị.',
    ],
    localApplication:
      'Phường Thủ Dầu Một triển khai đồng bộ tại Nhà Truyền thống, 27 Di tích & Địa chỉ Đỏ, các trường học, cơ sở tôn giáo và Cổng Bảo tàng 3D số.',
  },
  {
    id: 'sum-kl01',
    code: 'Kết luận 01-KL/TW',
    issuer: 'Bộ Chính trị',
    date: '18/5/2021',
    title: 'Tiếp tục thực hiện Chỉ thị 05-CT/TW về học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh',
    coreMessage:
      'Kết hợp chặt chẽ giữa “học tập” với “làm theo” và “nêu gương”; đưa việc học Bác trở thành việc làm tự giác, thường xuyên của mỗi tổ chức đảng và từng người dân.',
    keyPillars: [
      'Phát huy vai trò nêu gương của cán bộ, đảng viên, nhất là người đứng đầu.',
      'Đổi mới công tác tuyên truyền bằng phương thức hiện đại, đa nền tảng.',
      'Kịp thời phát hiện, biểu dương và nhân rộng gương “Người tốt – Việc tốt”.',
    ],
    localApplication:
      'Duy trì sinh hoạt chuyên đề hằng quý, tuyên dương gương sáng Đất Thủ và gắn kết phong trào thi đua yêu nước tại các khu phố.',
  },
];

export const PRACTICE_DOCUMENT_TEMPLATES: PracticeDocumentTemplate[] = [
  {
    id: 'tpl-cam-ket-144',
    code: 'BM-01 · Quy định 144',
    title: 'Bản Cam kết Tu dưỡng, Rèn luyện, Phấn đấu của Cán bộ, Đảng viên',
    targetAudience: 'Cán bộ, Đảng viên, Công chức, Viên chức',
    category: 'DANG_CHI_BO',
    categoryLabel: 'Xây dựng Đảng & Chi bộ',
    summary: 'Mẫu cam kết hằng năm cụ thể hóa 5 chuẩn mực Quy định 144-QĐ/TW và phương châm tự soi – tự sửa.',
    fileSlug: 'Ban-Cam-Ket-Tu-Duong-Quy-Dinh-144-Phuong-Thu-Dau-Mot',
    headerLine1: 'ĐẢNG BỘ PHƯỜNG THỦ DẦU MỘT',
    headerLine2: 'CHI BỘ: ................................................',
    docTitle: 'BẢN CAM KẾT TU DƯỠNG, RÈN LUYỆN, PHẤN ĐẤU NĂM 202...',
    docSubtitle: '(Thực hiện Quy định số 144-QĐ/TW và Chỉ thị số 07-CT/TW của Bộ Chính trị)',
    sections: [
      {
        heading: 'I. THÔNG TIN CÁ NHÂN',
        lines: [
          'Họ và tên: .................................................... Ngày sinh: ....../....../..........',
          'Chức vụ Đảng: ............................................ Chức vụ chính quyền/đoàn thể: ............................',
          'Đơn vị công tác / Khu phố: ....................................................................................',
        ],
      },
      {
        heading: 'II. NỘI DUNG CAM KẾT THEO 05 CHUẨN MỰC QUY ĐỊNH 144-QĐ/TW',
        lines: [
          '1. Yêu nước, tôn trọng Nhân dân, tuyệt đối trung thành với Đảng, với Tổ quốc: ........................................',
          '2. Bản lĩnh, đổi mới, sáng tạo, hội nhập (việc làm cụ thể chuyển đổi số / cải tiến công việc): ...................',
          '3. Cần, kiệm, liêm, chính, chí công vô tư (thực hành tiết kiệm, phòng chống lãng phí): .............................',
          '4. Đoàn kết, kỷ cương, tình thương, trách nhiệm trong cơ quan và khu dân cư: .......................................',
          '5. Gương mẫu, khiêm tốn, tự học suốt đời và thực hiện Không gian Văn hóa Hồ Chí Minh: .........................',
        ],
      },
      {
        heading: 'III. ĐĂNG KÝ 01 VIỆC LÀM CỤ THỂ THEO PHƯƠNG CHÂM “6 RÕ”',
        lines: [
          '- Tên phần việc đăng ký: ........................................................................................',
          '- Thời gian hoàn thành: ......................................... Kết quả đo lường dự kiến: .......................',
        ],
      },
    ],
    signatureLeft: 'XÁC NHẬN CỦA CHI ỦY',
    signatureRight: 'NGƯỜI CAM KẾT',
  },
  {
    id: 'tpl-ke-hoach-ct07-6ro',
    code: 'BM-02 · Chỉ thị 07 (6 Rõ)',
    title: 'Kế hoạch Thực hành Chỉ thị 07-CT/TW theo Phương châm “6 Rõ”',
    targetAudience: 'Chi bộ, Ban Điều hành Khu phố, Cơ quan, Trường học',
    category: 'CHUYEN_DE_07',
    categoryLabel: 'Thực hành Chỉ thị 07',
    summary: 'Khung kế hoạch hành động chuẩn hóa đủ 6 cột: Rõ người, Rõ việc, Rõ thời gian, Rõ trách nhiệm, Rõ thẩm quyền, Rõ kết quả.',
    fileSlug: 'Ke-Hoach-Thuc-Hanh-Chi-Thi-07-6-Ro-Thu-Dau-Mot',
    headerLine1: 'ĐẢNG BỘ PHƯỜNG THỦ DẦU MỘT',
    headerLine2: 'ĐƠN VỊ / CHI BỘ: .....................................',
    docTitle: 'KẾ HOẠCH THỰC HÀNH HỌC TẬP & LÀM THEO BÁC THEO CHỈ THỊ 07-CT/TW',
    docSubtitle: 'Áp dụng Phương châm 6 Rõ gắn với nhiệm vụ chính trị tại Phường Thủ Dầu Một',
    sections: [
      {
        heading: 'I. MỤC ĐÍCH, YÊU CẦU',
        lines: [
          '1. Đưa tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh vào công việc hằng ngày, giải quyết thiết thực vấn đề dân sinh.',
          '2. Lấy sự hài lòng của Nhân dân và kết quả đo lường cụ thể làm thước đo hoàn thành nhiệm vụ.',
        ],
      },
      {
        heading: 'II. PHÂN CÔNG NHIỆM VỤ THEO PHƯƠNG CHÂM 6 RÕ',
        lines: [
          '1. RÕ VIỆC (Tên công trình / mô hình / khâu đột phá): .........................................................',
          '2. RÕ NGƯỜI (Đ/c phụ trách chính & thành viên phối hợp): ......................................................',
          '3. RÕ THỜI GIAN (Ngày bắt đầu – mốc kiểm tra – hạn hoàn thành): ...............................................',
          '4. RÕ TRÁCH NHIỆM (Cam kết tiến độ, báo cáo định kỳ): .........................................................',
          '5. RÕ THẨM QUYỀN (Cấp phê duyệt, nguồn lực huy động hợp pháp): ................................................',
          '6. RÕ KẾT QUẢ (Chỉ số KPI cụ thể / số hộ dân thụ hưởng): ......................................................',
        ],
      },
      {
        heading: 'III. TỔ CHỨC THỰC HIỆN & ĐÁNH GIÁ',
        lines: [
          '- Hằng tháng rà soát tiến độ trong cuộc họp Chi bộ / Giao ban Khu phố.',
          '- Cuối quý tổng kết, công khai kết quả và biểu dương cá nhân, tập thể thực hiện xuất sắc.',
        ],
      },
    ],
    signatureLeft: 'NƠI NHẬN:\n- Đảng ủy Phường (để b/c);\n- Lưu Chi bộ/Đơn vị.',
    signatureRight: 'TM. CHI ỦY / THỦ TRƯỞNG ĐƠN VỊ',
  },
  {
    id: 'tpl-bien-ban-chuyen-de',
    code: 'BM-03 · Sinh hoạt Chi bộ',
    title: 'Mẫu Biên bản Sinh hoạt Chuyên đề Chi bộ (Học tập & Làm theo Bác)',
    targetAudience: 'Bí thư, Chi ủy viên các Chi bộ trực thuộc',
    category: 'DANG_CHI_BO',
    categoryLabel: 'Xây dựng Đảng & Chi bộ',
    summary: 'Mẫu biên bản chuẩn gồm phần trích dẫn Hồ Chí Minh Toàn tập, thảo luận tự soi – tự sửa và nghị quyết hành động.',
    fileSlug: 'Bien-Ban-Sinh-Hoat-Chuyen-De-Chi-Bo-Thu-Dau-Mot',
    headerLine1: 'ĐẢNG CỘNG SẢN VIỆT NAM',
    headerLine2: 'ĐẢNG BỘ PHƯỜNG THỦ DẦU MỘT · CHI BỘ: ................',
    docTitle: 'BIÊN BẢN SINH HOẠT CHUYÊN ĐỀ QUÝ ..... / 202...',
    docSubtitle: 'Chuyên đề: Học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh',
    sections: [
      {
        heading: 'I. THỜI GIAN, ĐỊA ĐIỂM & THÀNH PHẦN',
        lines: [
          '- Thời gian: ...... giờ ...... ngày ....../....../202... Địa điểm: ............................................',
          '- Tổng số đảng viên: ........ đ/c (Có mặt: ........ đ/c; Vắng có lý do: ........ đ/c).',
          '- Chủ trì: Đ/c ........................................... Thư ký: Đ/c ........................................',
        ],
      },
      {
        heading: 'II. NỘI DUNG CHUYÊN ĐỀ & TRÍCH DẪN NGUỒN',
        lines: [
          '- Tên chuyên đề: ..............................................................................................',
          '- Trích dẫn cốt lõi (Hồ Chí Minh Toàn tập, NXB CTQG Sự thật): “...............................................”',
          '- Nội dung trình bày báo cáo đề dẫn: ..........................................................................',
        ],
      },
      {
        heading: 'III. THẢO LUẬN & KẾT LUẬN THỰC HÀNH',
        lines: [
          '- Ý kiến phát biểu của đảng viên (tự soi – tự sửa & hiến kế cho khu phố/cơ quan): ............................',
          '- Kết luận của Chủ trì & Nghị quyết giao việc cụ thể (6 Rõ): ..................................................',
        ],
      },
    ],
    signatureLeft: 'THƯ KÝ',
    signatureRight: 'CHỦ TRÌ (BÍ THƯ CHI BỘ)',
  },
  {
    id: 'tpl-phieu-danh-gia-kgvh',
    code: 'BM-04 · Chỉ thị 21-CT/TU',
    title: 'Phiếu Tự đánh giá Chất lượng Không gian Văn hóa Hồ Chí Minh Cơ sở',
    targetAudience: 'Khu phố, Trường học, Cơ quan, Cơ sở tôn giáo, Doanh nghiệp',
    category: 'KHONG_GIAN_VH',
    categoryLabel: 'Không gian Văn hóa HCM',
    summary: 'Bảng tự chấm điểm theo 6 nhóm tiêu chuẩn chất lượng Không gian Văn hóa Hồ Chí Minh (Vật thể – Phi vật thể – Không gian mạng).',
    fileSlug: 'Phieu-Tu-Danh-Gia-Khong-Gian-Van-Hoa-HCM-Thu-Dau-Mot',
    headerLine1: 'BAN CHỈ ĐẠO XÂY DỰNG KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH',
    headerLine2: 'PHƯỜNG THỦ DẦU MỘT, TP. HỒ CHÍ MINH',
    docTitle: 'PHIẾU TỰ ĐÁNH GIÁ KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH TẠI CƠ SỞ',
    docSubtitle: '(Theo 06 nhóm tiêu chuẩn chất lượng của Chỉ thị 21-CT/TU)',
    sections: [
      {
        heading: 'I. THÔNG TIN THIẾT CHẾ / ĐƠN VỊ',
        lines: [
          'Tên đơn vị / Địa điểm xây dựng: ...............................................................................',
          'Loại hình: [ ] Cơ quan hành chính  [ ] Khu phố  [ ] Trường học  [ ] Cơ sở tôn giáo  [ ] Doanh nghiệp',
        ],
      },
      {
        heading: 'II. TỰ ĐÁNH GIÁ 06 NHÓM TIÊU CHUẨN (Thang điểm 100)',
        lines: [
          '1. Tính chính thống, chuẩn mực của tư liệu, hình ảnh Bác Hồ (tối đa 20đ): ................... điểm',
          '2. Không gian vật thể trang trọng, sạch đẹp, dễ tiếp cận (tối đa 15đ): ...................... điểm',
          '3. Tích hợp Không gian mạng (QR tra cứu, Bảo tàng 3D, Hộ chiếu Địa chỉ Đỏ) (tối đa 15đ): ... điểm',
          '4. Hoạt động sinh hoạt, kể chuyện, trải nghiệm định kỳ (tối đa 20đ): ........................ điểm',
          '5. Hiệu quả chuyển hóa thành mô hình an sinh, văn minh đô thị (tối đa 20đ): ................. điểm',
          '6. Sự lan tỏa và mức độ hài lòng của người dân, học sinh (tối đa 10đ): ...................... điểm',
          'TỔNG ĐIỂM TỰ ĐÁNH GIÁ: ............. / 100 điểm.',
        ],
      },
    ],
    signatureLeft: 'NGƯỜI LẬP PHIẾU',
    signatureRight: 'ĐẠI DIỆN LÃNH ĐẠO ĐƠN VỊ',
  },
  {
    id: 'tpl-dang-ky-dan-van-kheo',
    code: 'BM-05 · Dân vận khéo',
    title: 'Mẫu Đăng ký Mô hình “Dân vận khéo” & “Học Bác phục vụ Nhân dân”',
    targetAudience: 'Mặt trận, Đoàn thể, Khu phố, Tổ Dân phố',
    category: 'DAN_VAN',
    categoryLabel: 'Dân vận & An sinh',
    summary: 'Mẫu đăng ký mô hình mới hằng năm gửi Đảng ủy – Ủy ban MTTQ Phường để theo dõi, hỗ trợ và nhân rộng.',
    fileSlug: 'Dang-Ky-Mo-Hinh-Dan-Van-Kheo-Phuong-Thu-Dau-Mot',
    headerLine1: 'ỦY BAN MTTQ & KHỐI DÂN VẬN PHƯỜNG THỦ DẦU MỘT',
    headerLine2: 'ĐƠN VỊ ĐĂNG KÝ: ......................................',
    docTitle: 'BẢN ĐĂNG KÝ MÔ HÌNH “DÂN VẬN KHÉO” NĂM 202...',
    docSubtitle: 'Gắn với thực hành Không gian Văn hóa Hồ Chí Minh tại Phường Thủ Dầu Một',
    sections: [
      {
        heading: 'I. THÔNG TIN MÔ HÌNH',
        lines: [
          '- Tên mô hình đăng ký: ........................................................................................',
          '- Lĩnh vực: [ ] An sinh xã hội  [ ] Đô thị văn minh  [ ] Chuyển đổi số  [ ] Cải cách hành chính  [ ] An ninh',
          '- Phạm vi triển khai & đối tượng thụ hưởng: ...................................................................',
        ],
      },
      {
        heading: 'II. CÁCH LÀM SÁNG TẠO & HIỆU QUẢ DỰ KIẾN',
        lines: [
          '- Nội dung, giải pháp thực hiện cụ thể: .......................................................................',
          '- Nguồn lực xã hội hóa / lực lượng tham gia: ..................................................................',
          '- Chỉ tiêu kết quả dự kiến đạt được trong năm: ................................................................',
        ],
      },
    ],
    signatureLeft: 'Ý KIẾN CẤP ỦY CHI BỘ',
    signatureRight: 'ĐẠI DIỆN TẬP THỂ / CÁ NHÂN ĐĂNG KÝ',
  },
  {
    id: 'tpl-de-cu-guong-sang',
    code: 'BM-06 · Người tốt Việc tốt',
    title: 'Phiếu Giới thiệu & Đề cử Gương “Người tốt – Việc tốt” Đất Thủ',
    targetAudience: 'Khu phố, Tổ Dân phố, Trường học, Người dân',
    category: 'DAN_VAN',
    categoryLabel: 'Gương sáng Đất Thủ',
    summary: 'Mẫu phiếu ngắn gọn để Khu phố/Chi bộ xác minh và gửi gương sáng thật đăng tải lên Cổng Không gian Văn hóa Hồ Chí Minh.',
    fileSlug: 'Phieu-De-Cu-Guong-Nguoi-Tot-Viec-Tot-Thu-Dau-Mot',
    headerLine1: 'ĐẢNG BỘ PHƯỜNG THỦ DẦU MỘT',
    headerLine2: 'BAN TUYÊN GIÁO & KHU PHỐ: ............................',
    docTitle: 'PHIẾU GIỚI THIỆU GƯƠNG “NGƯỜI TỐT – VIỆC TỐT” ĐẤT THỦ',
    docSubtitle: 'Lan tỏa những bông hoa đẹp theo lời dạy của Chủ tịch Hồ Chí Minh',
    sections: [
      {
        heading: 'I. THÔNG TIN CÁ NHÂN / TẬP THỂ ĐƯỢC GIỚI THIỆU',
        lines: [
          '- Họ và tên / Tên tập thể: ................................................ Năm sinh (nếu cá nhân): ..........',
          '- Địa chỉ / Khu phố / Đơn vị: ............................................. Điện thoại liên hệ: ..............',
        ],
      },
      {
        heading: 'II. TÓM TẮT VIỆC LÀM TỐT & SỨC LAN TỎA',
        lines: [
          '- Câu chuyện / hành động tiêu biểu (thời gian, địa điểm, kết quả cụ thể): .....................................',
          '  .............................................................................................................',
          '- Bài học học tập & làm theo Bác được lan tỏa trong cộng đồng: ................................................',
        ],
      },
    ],
    signatureLeft: 'XÁC NHẬN CỦA CHI BỘ / KHU PHỐ',
    signatureRight: 'NGƯỜI GIỚI THIỆU',
  },
];

function buildPrintableHtml(tpl: PracticeDocumentTemplate): string {
  const sectionsHtml = tpl.sections
    .map(
      (sec) => `
      <h3 style="font-size:13pt;margin:14pt 0 6pt;font-weight:bold;text-transform:uppercase;">${sec.heading}</h3>
      ${sec.lines
        .map((line) => `<p style="font-size:12.5pt;line-height:1.65;margin:4pt 0;text-align:justify;">${line}</p>`)
        .join('')}
    `
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<title>${tpl.docTitle}</title>
<style>
  @page { size: A4; margin: 20mm 20mm 20mm 25mm; }
  body { font-family: "Times New Roman", Times, serif; color: #111; max-width: 780px; margin: 0 auto; padding: 12px; }
</style>
</head>
<body>
  <table style="width:100%;border-collapse:collapse;margin-bottom:14pt;">
    <tr>
      <td style="width:48%;text-align:center;vertical-align:top;">
        <div style="font-size:11.5pt;font-weight:bold;">${tpl.headerLine1}</div>
        <div style="font-size:11.5pt;font-weight:bold;">${tpl.headerLine2}</div>
        <div style="margin-top:4pt;">----------------</div>
      </td>
      <td style="width:52%;text-align:center;vertical-align:top;">
        <div style="font-size:11.5pt;font-weight:bold;">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
        <div style="font-size:12pt;font-weight:bold;">Độc lập - Tự do - Hạnh phúc</div>
        <div style="margin-top:4pt;">-------------------------</div>
        <div style="font-size:11.5pt;font-style:italic;margin-top:6pt;">Phường Thủ Dầu Một, ngày ..... tháng ..... năm 202...</div>
      </td>
    </tr>
  </table>
  <h1 style="text-align:center;font-size:15pt;font-weight:bold;margin:12pt 0 4pt;">${tpl.docTitle}</h1>
  <p style="text-align:center;font-size:12pt;font-style:italic;margin:0 0 14pt;">${tpl.docSubtitle}</p>
  ${sectionsHtml}
  <table style="width:100%;border-collapse:collapse;margin-top:26pt;">
    <tr>
      <td style="width:50%;text-align:center;vertical-align:top;font-size:12pt;font-weight:bold;white-space:pre-line;">
        ${tpl.signatureLeft || ''}
      </td>
      <td style="width:50%;text-align:center;vertical-align:top;font-size:12pt;font-weight:bold;">
        ${tpl.signatureRight}<br/><span style="font-weight:normal;font-style:italic;">(Ký, ghi rõ họ tên)</span>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function downloadTemplateAsWordDoc(tpl: PracticeDocumentTemplate): void {
  const html = buildPrintableHtml(tpl);
  const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${tpl.fileSlug}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function printTemplateA4(tpl: PracticeDocumentTemplate): void {
  const html = buildPrintableHtml(tpl);
  const w = window.open('', '_blank', 'width=860,height=960');
  if (!w) return;
  w.document.open();
  w.document.write(html);
  w.document.close();
  setTimeout(() => {
    w.focus();
    w.print();
  }, 250);
}
