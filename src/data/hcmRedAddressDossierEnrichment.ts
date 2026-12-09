import type { ThuDauMotHeritageSite } from './hcmThuDauMotData';

export interface RedAddressEnrichedDossier {
  siteId: string;
  thenAndNow: {
    pastEraLabel: string;
    pastImageUrl: string;
    pastCaption: string;
    presentEraLabel: string;
    presentImageUrl: string;
    presentCaption: string;
  };
  bilingualGuide: {
    englishTitle: string;
    englishSummary: string;
    englishAudioGuideText: string;
  };
  hcmHeritageConnection: string;
  fieldStudyPrompt: string;
}

const CURATED_DOSSIERS: Record<string, RedAddressEnrichedDossier> = {
  'site-nhotruyenthong': {
    siteId: 'site-nhotruyenthong',
    thenAndNow: {
      pastEraLabel: 'Nhà việc Phú Cường · 1945 – 1975',
      pastImageUrl: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
      pastCaption:
        'Xưa là Nhà việc làng Phú Cường ven sông Sài Gòn — chứng nhân lịch sử cuộc khởi nghĩa giành chính quyền ngày 25/8/1945 và thời khắc giải phóng Thủ Dầu Một ngày 30/4/1975.',
      presentEraLabel: 'Nhà Truyền Thống · 2025 – Hôm nay',
      presentImageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
      presentCaption:
        'Nay là Nhà Truyền Thống Thủ Dầu Một khang trang bên Công viên Bạch Đằng — trung tâm trưng bày Không gian Văn hóa Hồ Chí Minh, kết nối Bảo tàng số 3D và Hộ chiếu Địa chỉ Đỏ.',
    },
    bilingualGuide: {
      englishTitle: 'Thu Dau Mot Traditional House (Former Phu Cuong Communal Office)',
      englishSummary:
        'Reconstructed on the historic foundation of Phu Cuong Communal Office along the Saigon River, honoring the August 1945 uprising and the April 30, 1975 liberation.',
      englishAudioGuideText:
        'Welcome to Thu Dau Mot Traditional House, standing proudly along the Saigon River on the historic grounds of the former Phu Cuong Communal Office. On August 25, 1945, local residents rose up here to seize revolutionary power, and on April 30, 1975, liberation forces marched in to unify the homeland. Today, it serves as the flagship Ho Chi Minh Cultural Space of Thu Dau Mot Ward, connecting living heritage with 3D digital exhibitions.',
    },
    hcmHeritageConnection:
      'Gian Khánh tiết lưu giữ trang trọng tượng Chủ tịch Hồ Chí Minh, tư liệu hành trình cứu nước và dấu ấn thân sinh Cụ Phó bảng Nguyễn Sinh Sắc tại Đất Thủ.',
    fieldStudyPrompt:
      'Gợi ý sinh hoạt thực địa: Quét mã QR tại Gian Khánh tiết, chụp ảnh lưu niệm cùng chi bộ và hoàn thành 03 câu hỏi trên Hộ chiếu Địa chỉ Đỏ.',
  },
  'site-chuahoikhanh': {
    siteId: 'site-chuahoikhanh',
    thenAndNow: {
      pastEraLabel: 'Chùa Hội Khánh · 1923 – 1926',
      pastImageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
      pastCaption:
        'Giai đoạn 1923 – 1926, Cụ Phó bảng Nguyễn Sinh Sắc (thân sinh Chủ tịch Hồ Chí Minh) từng lưu trú tại chùa, cùng Hòa thượng Thích Từ Văn sáng lập Hội Danh dự yêu nước, dạy chữ Nho và bốc thuốc chữa bệnh cho dân nghèo Đất Thủ.',
      presentEraLabel: 'Di tích Quốc gia · Hôm nay',
      presentImageUrl: '/assets/hcm-space/khu-pho.jpg',
      presentCaption:
        'Nay là Di tích Lịch sử – Văn hóa cấp Quốc gia với công trình Đại Phật tượng nhập Niết bàn kỷ lục châu Á và Không gian Tri ân Cụ Phó bảng Nguyễn Sinh Sắc trang nghiêm.',
    },
    bilingualGuide: {
      englishTitle: 'Hoi Khanh Pagoda — Patriotic Legacy of Scholar Nguyen Sinh Sac',
      englishSummary:
        'Founded in 1741, Hoi Khanh Pagoda is a National Historical Relic where Nguyen Sinh Sac, father of President Ho Chi Minh, lived, taught, practiced traditional medicine, and nurtured patriotism from 1923 to 1926.',
      englishAudioGuideText:
        'Welcome to Hoi Khanh Pagoda, established in 1741 and recognized as a National Historical and Cultural Relic. Between 1923 and 1926, Scholar Nguyen Sinh Sac, the revered father of President Ho Chi Minh, resided here. Together with Venerable Thich Tu Van, he founded the Patriotic Honor Society, taught local scholars, and offered free traditional medicine to the poor. The pagoda stands as a sacred bridge between Vietnamese Buddhism, patriotism, and Ho Chi Minh heritage.',
    },
    hcmHeritageConnection:
      'Địa chỉ thiêng liêng bậc nhất tại Thủ Dầu Một gắn liền trực tiếp với thân sinh Chủ tịch Hồ Chí Minh (Cụ Phó bảng Nguyễn Sinh Sắc, 1923–1926).',
    fieldStudyPrompt:
      'Gợi ý sinh hoạt thực địa: Dâng hương tưởng niệm Cụ Phó bảng Nguyễn Sinh Sắc và tìm hiểu bài học “Tốt đời, đẹp đạo — thương dân như con”.',
  },
  'site-nhatuphuloi': {
    siteId: 'site-nhatuphuloi',
    thenAndNow: {
      pastEraLabel: 'Trại giam Phú Lợi · 1957 – 1964',
      pastImageUrl: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
      pastCaption:
        'Được mệnh danh là “địa ngục trần gian giữa đất liền”, nơi giam giữ hàng ngàn chiến sĩ cách mạng yêu nước và xảy ra vụ đầu độc tù chính trị Phú Lợi chấn động dư luận thế giới (01/12/1958).',
      presentEraLabel: 'Di tích Quốc gia · Hôm nay',
      presentImageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
      presentCaption:
        'Nay là Di tích Lịch sử Quốc gia Nhà tù Phú Lợi với Tượng đài “Căm thù Phú Lợi” uy nghiêm, trở thành địa chỉ đỏ giáo dục truyền thống kiên trung cho thế hệ trẻ và các đoàn về nguồn.',
    },
    bilingualGuide: {
      englishTitle: 'Phu Loi Prison National Historical Relic',
      englishSummary:
        'A poignant national monument commemorating the resilience of Vietnamese patriotic prisoners during 1957–1964 and the tragic December 1958 Phu Loi poisoning incident.',
      englishAudioGuideText:
        'Welcome to Phu Loi Prison National Historical Relic. Between 1957 and 1964, thousands of Vietnamese patriots were detained here under harsh conditions. Following the tragic December 1958 poisoning incident, the indomitable spirit of Phu Loi prisoners inspired solidarity movements nationwide and around the world. Today, this solemn memorial educates younger generations on the priceless value of peace, independence, and freedom.',
    },
    hcmHeritageConnection:
      'Khắc sâu chân lý của Chủ tịch Hồ Chí Minh: “Không có gì quý hơn độc lập, tự do” qua khí phách bất khuất của các chiến sĩ cách mạng bị giam cầm.',
    fieldStudyPrompt:
      'Gợi ý sinh hoạt thực địa: Dâng hoa tại Tượng đài Phú Lợi, đọc nhật ký người tù và liên hệ bản lĩnh chính trị theo Quy định 144-QĐ/TW.',
  },
  'site-lochen': {
    siteId: 'site-lochen',
    thenAndNow: {
      pastEraLabel: 'Chi bộ Lò Chén · Thập niên 1930',
      pastImageUrl: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
      pastCaption:
        'Khu vực thợ gốm Lò Chén Tân Khánh – Phú Cường xưa là cái nôi giác ngộ giai cấp công nhân, nơi hình thành chi bộ Đảng cộng sản sớm nhất của tỉnh Thủ Dầu Một ngay sau năm 1930.',
      presentEraLabel: 'Địa chỉ Đỏ Đất Thủ · Hôm nay',
      presentImageUrl: '/assets/hcm-space/khu-pho.jpg',
      presentCaption:
        'Nay là điểm giáo dục truyền thống lịch sử Đảng bộ địa phương, gắn kết niềm tự hào làng nghề gốm sứ truyền thống với phong trào xây dựng “Chi bộ 4 tốt” thời kỳ mới.',
    },
    bilingualGuide: {
      englishTitle: 'Lo Chen Revolutionary Party Cell Heritage Site',
      englishSummary:
        'The cradle of the early workers movement and one of the first Communist Party cells in Thu Dau Mot in the 1930s, rooted in the historic pottery artisan community.',
      englishAudioGuideText:
        'Welcome to the Lo Chen Party Cell Heritage Site. In the 1930s, pottery artisans of Tan Khanh and Phu Cuong united here to form one of the earliest Communist Party cells in Thu Dau Mot. Their courage laid the foundation for the local revolutionary movement and continues to inspire grassroots Party building today.',
    },
    hcmHeritageConnection:
      'Minh chứng sinh động cho lời dạy của Bác Hồ trong “Đường Kách mệnh” về sứ mệnh tiên phong của giai cấp công nhân và chi bộ Đảng cơ sở.',
    fieldStudyPrompt:
      'Gợi ý sinh hoạt thực địa: Tổ chức lễ kết nạp Đảng viên/Đoàn viên mới và ôn lại truyền thống Chi bộ Lò Chén.',
  },
  'site-chothudaumot': {
    siteId: 'site-chothudaumot',
    thenAndNow: {
      pastEraLabel: 'Chợ Thủ & Tháp Đồng hồ · 1935',
      pastImageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
      pastCaption:
        'Xây dựng từ năm 1935 với kiến trúc nhà lồng thoáng rộng và Tháp Đồng hồ cổ đặc trưng — trung tâm giao thương sầm uất nhất xứ Thủ Dầu Một suốt gần một thế kỷ.',
      presentEraLabel: 'Biểu tượng Đô thị · Hôm nay',
      presentImageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
      presentCaption:
        'Nay là điểm nhấn di sản đô thị trung tâm Phường Thủ Dầu Một, kết hợp thương mại văn minh, thanh toán không tiền mặt và tuyến phố đi bộ văn hóa ven sông.',
    },
    bilingualGuide: {
      englishTitle: 'Thu Dau Mot Historic Market & Heritage Clock Tower',
      englishSummary:
        'Built in 1935, the iconic covered market and clock tower have served as the commercial and cultural heart of Thu Dau Mot for nearly a century.',
      englishAudioGuideText:
        'Welcome to Thu Dau Mot Historic Market and its iconic 1935 Clock Tower. For nearly a century, this vibrant landmark has been the commercial heart of Dat Thu, connecting river trade with urban craftsmanship. Today, it blends heritage architecture with civilized, cashless digital commerce.',
    },
    hcmHeritageConnection:
      'Gắn với phong trào tiểu thương văn minh, thực hành “Cần – Kiệm – Liêm – Chính” và “Bếp cơm nghĩa tình 0 đồng” phục vụ người lao động nghèo.',
    fieldStudyPrompt:
      'Gợi ý sinh hoạt thực địa: Khám phá kiến trúc Tháp Đồng hồ 1935 và thực hành mô hình “Chợ văn minh – Thanh toán số”.',
  },
  'site-bendo-bachdang': {
    siteId: 'site-bendo-bachdang',
    thenAndNow: {
      pastEraLabel: 'Bến đò Bạch Đằng · Thế kỷ 19 – 20',
      pastImageUrl: '/assets/hcm-space/nha-rong.jpg',
      pastCaption:
        'Xưa là bến giao thương đường thủy tấp nập trên sông Sài Gòn nối liền Thủ Dầu Một với Sài Gòn – Gia Định và các vùng nông sản, gốm sứ Đông Nam Bộ.',
      presentEraLabel: 'Phố đi bộ Bạch Đằng · Hôm nay',
      presentImageUrl: '/assets/hcm-space/khu-pho.jpg',
      presentCaption:
        'Nay là Công viên & Phố đi bộ Bạch Đằng xanh – sạch – đẹp, nơi diễn ra các hoạt động văn hóa cộng đồng, triển lãm ảnh Không gian Văn hóa Hồ Chí Minh ngoài trời.',
    },
    bilingualGuide: {
      englishTitle: 'Bach Dang Historic Wharf & Saigon River Heritage Park',
      englishSummary:
        'Once a bustling 19th-century river trading port linking Thu Dau Mot with Saigon, now transformed into a green riverside promenade and community cultural space.',
      englishAudioGuideText:
        'Welcome to Bach Dang Historic Wharf and Riverside Heritage Park along the gentle Saigon River. Historically a vital river gateway for pottery and agricultural trade, this waterfront is now a lively pedestrian promenade hosting outdoor Ho Chi Minh Cultural Space exhibitions and community festivals.',
    },
    hcmHeritageConnection:
      'Không gian văn hóa cộng đồng mở gắn kết “Sông xanh – Phố sạch” theo lời dạy của Bác Hồ về xây dựng đô thị văn minh, bảo vệ môi trường.',
    fieldStudyPrompt:
      'Gợi ý sinh hoạt thực địa: Tham gia tuyến đi bộ di sản ven sông và quét mã QR nghe chuyên đề văn hóa Đất Thủ.',
  },
  'site-khuluuniem-nguyensinhsac': {
    siteId: 'site-khuluuniem-nguyensinhsac',
    thenAndNow: {
      pastEraLabel: 'Hội Danh Dự Yêu Nước · 1923 – 1926',
      pastImageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
      pastCaption:
        'Ghi dấu những năm tháng Cụ Phó bảng Nguyễn Sinh Sắc sống chan hòa cùng nhân dân Đất Thủ, truyền bá tinh thần yêu nước, giữ gìn nhân cách sĩ phu thanh cao.',
      presentEraLabel: 'Không gian Lưu niệm · Hôm nay',
      presentImageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
      presentCaption:
        'Nay được số hóa kết hợp trưng bày trực quan, trở thành điểm giáo dục đạo lý “Uống nước nhớ nguồn” và truyền thống hiếu học cho học sinh, đoàn viên phường.',
    },
    bilingualGuide: {
      englishTitle: 'Nguyen Sinh Sac Memorial Space & Patriotic Honor Society',
      englishSummary:
        'Honoring the life, moral integrity, and patriotic activities of Scholar Nguyen Sinh Sac — father of President Ho Chi Minh — during his years in Thu Dau Mot.',
      englishAudioGuideText:
        'Welcome to the Memorial Space of Scholar Nguyen Sinh Sac. During his years in Thu Dau Mot in the 1920s, he exemplified humble scholarship, medical compassion, and quiet patriotism. His moral legacy deeply shaped the character of his son, President Ho Chi Minh, and remains a guiding light for local education.',
    },
    hcmHeritageConnection:
      'Nguồn cội gia phong, đạo lý làm người và tinh thần thương dân mà Cụ Phó bảng Nguyễn Sinh Sắc hun đúc cho Chủ tịch Hồ Chí Minh.',
    fieldStudyPrompt:
      'Gợi ý sinh hoạt thực địa: Tìm hiểu câu chuyện Cụ Nguyễn Sinh Sắc bốc thuốc cứu dân và chia sẻ cảm nhận trên Sổ vàng số.',
  },
};

export function getEnrichedRedAddressDossier(site: ThuDauMotHeritageSite): RedAddressEnrichedDossier {
  const curated = CURATED_DOSSIERS[site.id];
  if (curated) return curated;

  return {
    siteId: site.id,
    thenAndNow: {
      pastEraLabel: `Dấu xưa · ${site.establishedYear}`,
      pastImageUrl: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
      pastCaption: `Gắn liền với quá trình hình thành vùng đất Thủ Dầu Một (${site.establishedYear}): ${site.summary}`,
      presentEraLabel: 'Phường Thủ Dầu Một · Hôm nay',
      presentImageUrl: site.thumbnail || '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
      presentCaption: `Hiện nay là điểm đến di sản (${site.rank}) tại ${site.address}, được số hóa trong mạng lưới Không gian Văn hóa Hồ Chí Minh & Hộ chiếu Địa chỉ Đỏ.`,
    },
    bilingualGuide: {
      englishTitle: `${site.name} — Thu Dau Mot Heritage Landmark`,
      englishSummary: `Recognized as "${site.rank}" (${site.category}) located at ${site.address}. Established: ${site.establishedYear}.`,
      englishAudioGuideText: `Welcome to ${site.name}, a cherished cultural and historical landmark of Thu Dau Mot Ward, Ho Chi Minh City. Classified as ${site.rank} and located at ${site.address}, this site preserves the enduring heritage, community spirit, and Ho Chi Minh Cultural Space values of Dat Thu.`,
    },
    hcmHeritageConnection:
      'Điểm kết nối trong mạng lưới Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một — lan tỏa giá trị Tri → Tình → Hành tại cơ sở.',
    fieldStudyPrompt:
      'Gợi ý sinh hoạt thực địa: Tham quan, chụp ảnh check-in tại di tích và hoàn thành thử thách trên Hộ chiếu Địa chỉ Đỏ.',
  };
}
