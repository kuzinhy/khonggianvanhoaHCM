import {
  BTHCM_ARTIFACT_STORIES,
  BTHCM_THEMATIC_EXHIBITIONS,
  type BthcmArtifactStory,
} from './hcmMuseumExhibitsData';
import { THU_DAU_MOT_HERITAGE_SITES } from './hcmThuDauMotData';

export interface Museum3DExhibitItem {
  id: string;
  kind: 'ZONE' | 'ARTIFACT';
  badge: string;
  title: string;
  period: string;
  imageUrl: string;
  fallbackImageUrl?: string;
  narrative: string;
  quoteOrLesson: string;
  citation?: string;
  officialUrl?: string;
}

export interface Museum3DRoomConfig {
  id: string;
  roomNumber: number;
  shortName: string;
  title: string;
  period: string;
  motto: string;
  subtitle: string;
  palette: {
    wallHex: number;
    dadoHex: number;
    carpetHex: number;
    ceilingHex: number;
    atriumHex: number;
    accentHex: number;
  };
  atriumImageUrl: string;
  wallExhibits: Museum3DExhibitItem[];
  vitrineArtifacts: Museum3DExhibitItem[];
}

function artifactToExhibit(art: BthcmArtifactStory): Museum3DExhibitItem {
  return {
    id: art.id,
    kind: 'ARTIFACT',
    badge: `Hiện vật BTHCM · ${art.code}`,
    title: art.title,
    period: `${art.yearOrPeriod} · ${art.origin}`,
    imageUrl: art.imageUrl,
    fallbackImageUrl: art.fallbackImageUrl,
    narrative: art.story,
    quoteOrLesson: art.moralLesson,
    citation: art.citation,
    officialUrl: art.officialBthcmUrl,
  };
}

function pickArtifacts(ids: string[]): Museum3DExhibitItem[] {
  return ids
    .map((id) => BTHCM_ARTIFACT_STORIES.find((a) => a.id === id))
    .filter((a): a is BthcmArtifactStory => Boolean(a))
    .map(artifactToExhibit);
}

function pickLocalSiteExhibit(siteId: string, badge: string): Museum3DExhibitItem {
  const site = THU_DAU_MOT_HERITAGE_SITES.find((s) => s.id === siteId) || THU_DAU_MOT_HERITAGE_SITES[0];
  return {
    id: `room5-${site.id}`,
    kind: 'ZONE',
    badge,
    title: site.name,
    period: site.address,
    imageUrl: site.thumbnail || '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    fallbackImageUrl: '/assets/hcm-space/khu-pho.jpg',
    narrative: site.historicalSignificance || site.summary,
    quoteOrLesson:
      'Địa chỉ đỏ tiêu biểu của Phường Thủ Dầu Một, TP. Hồ Chí Minh — nơi gắn kết truyền thống yêu nước với Không gian Văn hóa Hồ Chí Minh.',
    citation: 'Di sản Văn hóa – Lịch sử Phường Thủ Dầu Một, TP. Hồ Chí Minh.',
  };
}

/**
 * 5 PHÒNG TRƯNG BÀY 3D THEO TIẾN TRÌNH LỊCH SỬ & KHÔNG GIAN ĐỊA PHƯƠNG
 * Khoa học · Logic · Chính xác · Kết nối Bảo tàng Hồ Chí Minh (baotanghochiminh.vn) & Phường Thủ Dầu Một
 */
export const MUSEUM_5_ROOMS: Museum3DRoomConfig[] = [
  // ================= PHÒNG 1: 1890 – 1920 =================
  {
    id: 'room-1-khoi-nguon',
    roomNumber: 1,
    shortName: 'Phòng 1 · 1890–1920',
    title: 'Sảnh Khánh Tiết & Khởi Nguồn: Nuôi Ý Chí · Vượt Trùng Dương',
    period: '1890 – 1920',
    motto: '“TỰ DO CHO ĐỒNG BÀO TÔI, ĐỘC LẬP CHO TỔ QUỐC TÔI”',
    subtitle: 'Quê hương Làng Sen · Huế · Trường Dục Thanh · Bến Nhà Rồng (05/6/1911) · Đại hội Tours (1920)',
    palette: {
      wallHex: 0xf8f1e4,
      dadoHex: 0x721524,
      carpetHex: 0x8b1824,
      ceilingHex: 0xf4ecde,
      atriumHex: 0x7c1423,
      accentHex: 0xd99b26,
    },
    atriumImageUrl: '/assets/hcm-space/bac-ho-arch-portal-2x.png',
    wallExhibits: [
      {
        id: 'r1-w1',
        kind: 'ZONE',
        badge: 'Giai đoạn 1890 – 1911',
        title: 'Quê hương Làng Sen, Kinh đô Huế & Mái trường Dục Thanh',
        period: '1890 – 1911',
        imageUrl: '/assets/hcm-space/nha-rong.jpg',
        narrative:
          'Sinh ra tại Nghệ An giàu truyền thống yêu nước, lớn lên chứng kiến nỗi đau mất nước tại Huế và dạy học ở Trường Dục Thanh (Phan Thiết), Nguyễn Tất Thành sớm hun đúc ý chí tìm con đường cứu nước mới cho dân tộc.',
        quoteOrLesson:
          '“Cảnh nước mất nhà tan, nỗi đau của đồng bào hun đúc ý chí cứu nước từ thuở thiếu niên.”',
        citation: 'Bảo tàng Hồ Chí Minh — Chủ đề 1 Trưng bày thường xuyên.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
      },
      {
        id: 'r1-w2',
        kind: 'ZONE',
        badge: 'Mốc son 05/6/1911',
        title: 'Bến Nhà Rồng — Người thanh niên Văn Ba ra đi tìm đường cứu nước',
        period: '05/6/1911',
        imageUrl: '/assets/hcm-space/tieusu1-1911.png',
        narrative:
          'Với đôi bàn tay trắng và tên Văn Ba trên tàu Amiral Latouche-Tréville, Người rời Bến cảng Nhà Rồng bắt đầu hành trình 30 năm qua 3 đại dương, 4 châu lục để khảo sát thực tiễn thế giới.',
        quoteOrLesson:
          '“Tôi muốn đi ra ngoài, xem nước Pháp và các nước khác. Sau khi xem xét họ làm như thế nào, tôi sẽ trở về giúp đồng bào chúng ta.”',
        citation: 'Bảo tàng Hồ Chí Minh — Chi nhánh TP. Hồ Chí Minh.',
        officialUrl: 'https://bennharong.hochiminh.vn/',
      },
      {
        id: 'r1-w3',
        kind: 'ZONE',
        badge: 'Sự kiện 1919',
        title: 'Bản Yêu sách của Nhân dân An Nam tại Hội nghị Versailles',
        period: '18/6/1919',
        imageUrl: '/assets/hcm-space/tieusu3-1920.png',
        narrative:
          'Lần đầu tiên cái tên Nguyễn Ái Quốc vang lên trên diễn đàn quốc tế với Bản Yêu sách 8 điểm đòi quyền tự do, dân chủ, bình đẳng cho nhân dân Việt Nam — như một quả bom chính trị làm thức tỉnh các dân tộc thuộc địa.',
        quoteOrLesson:
          'Khẳng định quyền dân tộc cơ bản và bản lĩnh ngoại giao nhân dân ngay từ đầu thế kỷ XX.',
        citation: 'Hồ Chí Minh Toàn tập, Tập 1.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
      },
      {
        id: 'r1-w4',
        kind: 'ZONE',
        badge: 'Bước ngoặt 1920',
        title: 'Ánh sáng Luận cương Lênin & Đại hội Tours lịch sử',
        period: 'Tháng 7 – 12/1920',
        imageUrl: 'https://baotanghochiminh.vn/pic/Product/DSC620_637659398391527985_HasThumb_Thumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/tieusu3-1920.png',
        narrative:
          'Đọc Sơ thảo Luận cương của Lênin về vấn đề dân tộc và thuộc địa, Nguyễn Ái Quốc tìm thấy con đường giải phóng dân tộc và bỏ phiếu tán thành Quốc tế III tại Đại hội Tours (12/1920), trở thành người cộng sản Việt Nam đầu tiên.',
        quoteOrLesson:
          '“Luận cương của Lênin làm cho tôi rất cảm động, phấn khởi, sáng tỏ, tin tưởng biết bao! Tôi mừng đến phát khóc lên.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 12, tr. 561.',
        officialUrl: 'https://baotanghochiminh.vn/anh-trung-bay-chuyen-de-nguoi-di-tim-hinh-cua-nuoc.htm',
      },
    ],
    vitrineArtifacts: pickArtifacts(['art_st_01', 'art_st_02', 'art_st_03']),
  },

  // ================= PHÒNG 2: 1920 – 1945 =================
  {
    id: 'room-2-khai-sinh-nuoc',
    roomNumber: 2,
    shortName: 'Phòng 2 · 1920–1945',
    title: 'Phòng Thành Lập Đảng, Về Nguồn Pác Bó & Mùa Thu Độc Lập',
    period: '1920 – 1945',
    motto: '“NƯỚC VIỆT NAM CÓ QUYỀN HƯỞNG TỰ DO VÀ ĐỘC LẬP”',
    subtitle: 'Đường Kách mệnh (1927) · Lập Đảng (03/02/1930) · Pác Bó (1941) · Tuyên ngôn Độc lập (02/9/1945)',
    palette: {
      wallHex: 0xf2f0eb,
      dadoHex: 0x1e3a5f,
      carpetHex: 0x7f1d1d,
      ceilingHex: 0xedeae2,
      atriumHex: 0x172b4d,
      accentHex: 0xe5a93c,
    },
    atriumImageUrl: '/assets/hcm-space/banner-hoctap.png',
    wallExhibits: [
      {
        id: 'r2-w1',
        kind: 'ZONE',
        badge: 'Giai đoạn 1925 – 1927',
        title: 'Hội Việt Nam Cách mạng Thanh niên & Tác phẩm Đường Kách mệnh',
        period: '1925 – 1927',
        imageUrl: 'https://baotanghochiminh.vn/pic/Customer/Bao-linh-_639197902796442533_HasThumb_Thumb.png',
        fallbackImageUrl: '/assets/hcm-space/tieusu3-1920.png',
        narrative:
          'Tại Quảng Châu, Nguyễn Ái Quốc mở các lớp huấn luyện cán bộ, sáng lập báo Thanh Niên, báo Lính Kách Mệnh và xuất bản tác phẩm Đường Kách mệnh (1927) — Bảo vật Quốc gia đặt nền móng lý luận cách mạng Việt Nam.',
        quoteOrLesson:
          '“Cách mệnh trước hết phải có Đảng cách mệnh... Đảng có vững cách mệnh mới thành công.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 2 (Đường Kách mệnh).',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-bao-linh-kach-menh-so-2-thang-02-1927.htm',
      },
      {
        id: 'r2-w2',
        kind: 'ZONE',
        badge: 'Mốc son 03/02/1930',
        title: 'Hội nghị Hợp nhất Thành lập Đảng Cộng sản Việt Nam',
        period: '03/02/1930',
        imageUrl: '/assets/hcm-space/tieusu4-1928.png',
        narrative:
          'Dưới sự chủ trì của Nguyễn Ái Quốc tại Cửu Long (Hương Cảng), các tổ chức cộng sản hợp nhất thành Đảng Cộng sản Việt Nam, thông qua Chánh cương vắn tắt, Sách lược vắn tắt chấm dứt khủng hoảng đường lối cứu nước.',
        quoteOrLesson:
          'Bước ngoặt vĩ đại mở ra kỷ nguyên độc lập dân tộc gắn liền với chủ nghĩa xã hội.',
        citation: 'Bảo tàng Hồ Chí Minh — Chủ đề 3 Trưng bày thường xuyên.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
      },
      {
        id: 'r2-w3',
        kind: 'ZONE',
        badge: 'Sự kiện 1941 – 1944',
        title: 'Trở về Tổ quốc tại Pác Bó & Thành lập Mặt trận Việt Minh',
        period: '28/01/1941 – 1944',
        imageUrl: 'https://baotanghochiminh.vn/pic/Product/DSC047_637425979975507044_HasThumb_Thumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/tieusu4-1928.png',
        narrative:
          'Sau 30 năm xa Tổ quốc, Bác Hồ trở về qua cột mốc 108 Pác Bó (Cao Bằng), chủ trì Hội nghị Trung ương 8 đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, lập Mặt trận Việt Minh và Đội Việt Nam Tuyên truyền Giải phóng quân.',
        quoteOrLesson:
          '“Dù phải đốt cháy cả dãy Trường Sơn cũng phải kiên quyết giành cho được độc lập!”',
        citation: 'Khu di tích Quốc gia đặc biệt Pác Bó — Tân Trào.',
        officialUrl: 'https://pacbo.hochiminh.vn/',
      },
      {
        id: 'r2-w4',
        kind: 'ZONE',
        badge: 'Mốc son 02/9/1945',
        title: 'Cách mạng Tháng Tám & Tuyên ngôn Độc lập tại Quảng trường Ba Đình',
        period: '02/9/1945',
        imageUrl: 'https://baotanghochiminh.vn/pic/Customer/3_639159094451063317_HasThumb_Thumb.png',
        fallbackImageUrl: '/assets/hcm-space/banner-hoctap.png',
        narrative:
          'Ngày 02/9/1945, Chủ tịch Hồ Chí Minh trịnh trọng đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa — Nhà nước công nông đầu tiên ở Đông Nam Á.',
        quoteOrLesson:
          '“Toàn thể dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mạng và của cải để giữ vững quyền tự do, độc lập ấy.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 4, tr. 3.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-tranh-co-dong-tinh-than-cach-mang-thang-tam-va-quoc-khanh-2-9.htm',
      },
    ],
    vitrineArtifacts: pickArtifacts(['art_st_14', 'art_st_12', 'art_st_16']),
  },

  // ================= PHÒNG 3: 1945 – 1975 =================
  {
    id: 'room-3-khang-chien-di-chuc',
    roomNumber: 3,
    shortName: 'Phòng 3 · 1945–1975',
    title: 'Phòng Kháng Chiến Kiến Quốc, Miền Nam & Di Chúc Thiêng Liêng',
    period: '1945 – 1975',
    motto: '“KHÔNG CÓ GÌ QUÝ HƠN ĐỘC LẬP, TỰ DO”',
    subtitle: 'Chiến khu Việt Bắc · Điện Biên Phủ (1954) · Nhà sàn Bác Hồ · Di chúc (1969) · Đại thắng 30/4/1975',
    palette: {
      wallHex: 0xf5ece0,
      dadoHex: 0x5c2c16,
      carpetHex: 0x881337,
      ceilingHex: 0xefe5d6,
      atriumHex: 0x6b1523,
      accentHex: 0xd99b26,
    },
    atriumImageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
    wallExhibits: [
      {
        id: 'r3-w1',
        kind: 'ZONE',
        badge: 'Kháng chiến 1946 – 1954',
        title: 'Chiến khu Việt Bắc & Chiến thắng Điện Biên Phủ 1954',
        period: '1946 – 1954',
        imageUrl: 'https://baotanghochiminh.vn/pic/Product/DSC040_637425969828844565_HasThumb_Thumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
        narrative:
          'Với tinh thần “Dĩ bất biến, ứng vạn biến”, Bác Hồ cùng Trung ương Đảng lãnh đạo 9 năm kháng chiến toàn dân, toàn diện, trường kỳ, làm nên chiến thắng Điện Biên Phủ “lừng lẫy năm châu, chấn động địa cầu”.',
        quoteOrLesson:
          '“Thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.”',
        citation: 'Bảo tàng Hồ Chí Minh — Chủ đề 6 Trưng bày thường xuyên.',
        officialUrl: 'https://atkdinhhoa.hochiminh.vn/',
      },
      {
        id: 'r3-w2',
        kind: 'ZONE',
        badge: 'Giai đoạn 1954 – 1969',
        title: 'Nếp sống giản dị tại Nhà sàn & Miền Nam luôn trong trái tim Người',
        period: '1954 – 1969',
        imageUrl: '/assets/hcm-space/bac-tham-gia-dinh-ngheo-dem-giao-thua.jpg',
        narrative:
          '15 năm sống và làm việc tại ngôi nhà sàn mộc mạc trong Phủ Chủ tịch, Bác Hồ vừa lãnh đạo xây dựng hậu phương miền Bắc, vừa hướng trọn tình thương yêu ruột thịt về đồng bào, chiến sĩ miền Nam tiền tuyến.',
        quoteOrLesson:
          '“Miền Nam yêu quý luôn ở trong trái tim tôi.”',
        citation: 'Khu Di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-bo-do-an-cua-chu-tich-ho-chi-minh.htm',
      },
      {
        id: 'r3-w3',
        kind: 'ZONE',
        badge: 'Bảo vật Quốc gia 1969',
        title: 'Bản Di chúc thiêng liêng của Chủ tịch Hồ Chí Minh',
        period: '1965 – 1969',
        imageUrl: 'https://baotanghochiminh.vn/pic/Customer/2_639150428264739588_HasThumb_Thumb.png',
        fallbackImageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
        narrative:
          'Kết tinh trí tuệ, đạo đức, nhân cách và tình thương yêu bao la của Bác về xây dựng Đảng trong sạch vững mạnh, chăm lo thế hệ trẻ, bồi dưỡng đời sống nhân dân và niềm tin tất thắng ngày thống nhất non sông.',
        quoteOrLesson:
          '“Điều mong muốn cuối cùng của tôi là: Toàn Đảng, toàn dân ta đoàn kết phấn đấu, xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ và giàu mạnh.”',
        citation: 'Hồ Chí Minh Toàn tập, Tập 15 (Di chúc).',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-chan-dung-chu-tich-ho-chi-minh-ve-bang-mau-cua-hoa-si-le-duy-ung.htm',
      },
      {
        id: 'r3-w4',
        kind: 'ZONE',
        badge: 'Đại thắng 30/4/1975',
        title: 'Chiến dịch Hồ Chí Minh toàn thắng & Non sông thu về một mối',
        period: '30/4/1975',
        imageUrl: 'https://baotanghochiminh.vn/pic/Customer/me-con-ng_639204872483241608_HasThumb_Thumb.png',
        fallbackImageUrl: '/assets/hcm-space/banner-hoctap.png',
        narrative:
          'Thực hiện trọn vẹn Di chúc thiêng liêng của Bác, Chiến dịch Hồ Chí Minh lịch sử mùa Xuân 1975 giải phóng hoàn toàn miền Nam, thống nhất đất nước, đưa dân tộc bước vào kỷ nguyên hòa bình, đổi mới và phát triển.',
        quoteOrLesson:
          'Bức ảnh “Mẹ con ngày gặp mặt” khắc họa giá trị bất diệt của hòa bình và độc lập dân tộc.',
        citation: 'Bảo tàng Hồ Chí Minh — Sưu tập ảnh Đại thắng Mùa Xuân 1975.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-buc-anh-me-con-ngay-gap-mat.htm',
      },
    ],
    vitrineArtifacts: pickArtifacts(['art_st_15', 'art_st_18', 'art_st_09']),
  },

  // ================= PHÒNG 4: TƯ TƯỞNG, ĐẠO ĐỨC & TRIỂN LÃM CHUYÊN ĐỀ =================
  {
    id: 'room-4-tu-tuong-chuyen-de',
    roomNumber: 4,
    shortName: 'Phòng 4 · Tư Tưởng & Thế Giới',
    title: 'Phòng Tư Tưởng, Đạo Đức, Phong Cách & Triển Lãm Chuyên Đề BTHCM',
    period: 'Giá trị Thời đại',
    motto: '“CẦN · KIỆM · LIÊM · CHÍNH · CHÍ CÔNG VÔ TƯ”',
    subtitle: 'Trưng bày 6 Chuyên đề lớn từ baotanghochiminh.vn · Quy định 144-QĐ/TW · Chỉ thị 07-CT/TW',
    palette: {
      wallHex: 0xf4f6f4,
      dadoHex: 0x134e4a,
      carpetHex: 0x7c1d2c,
      ceilingHex: 0xedf2ef,
      atriumHex: 0x115e59,
      accentHex: 0xd99b26,
    },
    atriumImageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
    wallExhibits: BTHCM_THEMATIC_EXHIBITIONS.slice(0, 4).map((cd, i) => ({
      id: `r4-${cd.id}`,
      kind: 'ZONE',
      badge: `Chuyên đề BTHCM #${i + 1}`,
      title: cd.title,
      period: 'Triển lãm Chuyên đề Quốc gia',
      imageUrl: cd.imageUrl,
      fallbackImageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
      narrative: cd.summary,
      quoteOrLesson:
        'Tư liệu ảnh trưng bày chuyên đề chính thức từ Cổng Bảo tàng Hồ Chí Minh (baotanghochiminh.vn).',
      citation: 'Bảo tàng Hồ Chí Minh — Trưng bày Chuyên đề.',
      officialUrl: cd.officialUrl,
    })),
    vitrineArtifacts: pickArtifacts(['art_st_08', 'art_st_17', 'art_st_10']),
  },

  // ================= PHÒNG 5: DẤU ẤN ĐẤT THỦ — PHƯỜNG THỦ DẦU MỘT =================
  {
    id: 'room-5-dat-thu-hom-nay',
    roomNumber: 5,
    shortName: 'Phòng 5 · Đất Thủ Hôm Nay',
    title: 'Phòng Dấu Ấn Cụ Phó Bảng Nguyễn Sinh Sắc & Không Gian Văn Hóa Thủ Dầu Một',
    period: '1923 – Hôm nay',
    motto: '“THẤM SÂU: TRI → TÌNH → HÀNH · THỰC HÀNH CHỈ THỊ 07-CT/TW”',
    subtitle: 'Tổ đình Chùa Hội Khánh · Nhà Truyền Thống · Nhà Tù Phú Lợi · Chi bộ Lò Chén · Mô hình tiêu biểu Phường',
    palette: {
      wallHex: 0xfaf2e6,
      dadoHex: 0x851c24,
      carpetHex: 0x991b1b,
      ceilingHex: 0xf5ead8,
      atriumHex: 0x7f1d1d,
      accentHex: 0xf59e0b,
    },
    atriumImageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    wallExhibits: [
      pickLocalSiteExhibit('site-chuahoikhanh', 'Di tích Quốc gia · 1923–1926'),
      pickLocalSiteExhibit('site-nhotruyenthong', 'Trung tâm Di sản Đất Thủ'),
      pickLocalSiteExhibit('site-nhatuphuloi', 'Di tích Lịch sử Quốc gia'),
      pickLocalSiteExhibit('site-lochen', 'Cái nôi Công nhân & Chi bộ Đảng'),
    ],
    vitrineArtifacts: [
      pickLocalSiteExhibit('site-chothudaumot', 'Biểu tượng Đô thị Đất Thủ'),
      pickLocalSiteExhibit('site-bendo-bachdang', 'Không gian Di sản Ven sông'),
      pickLocalSiteExhibit('site-khuluuniem-nguyensinhsac', 'Lưu niệm Cụ Nguyễn Sinh Sắc'),
    ].map((x) => ({ ...x, kind: 'ARTIFACT' as const })),
  },
];
