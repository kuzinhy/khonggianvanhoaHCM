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
  inventoryCode?: string;
  material?: string;
  repository?: string;
  educationalMeaning?: string;
}

export interface Room6DynamicTheme {
  id: string;
  shortLabel: string;
  occasion: string;
  room: Museum3DRoomConfig;
}

export function getExhibitMuseologyMeta(item: Museum3DExhibitItem): {
  inventoryCode: string;
  material: string;
  repository: string;
  educationalMeaning: string;
} {
  return {
    inventoryCode:
      item.inventoryCode ||
      (item.kind === 'ARTIFACT' ? `BTHCM-${item.id.toUpperCase()}` : `KGVH-TDM-${item.id.toUpperCase()}`),
    material:
      item.material ||
      (item.kind === 'ARTIFACT'
        ? 'Hiện vật gốc / Tư liệu bảo tàng số hóa độ phân giải cao'
        : 'Tư liệu ảnh lịch sử · Pa-nô trưng bày chuyên đề'),
    repository:
      item.repository ||
      (item.officialUrl?.includes('baotanghochiminh.vn')
        ? 'Bảo tàng Hồ Chí Minh (baotanghochiminh.vn)'
        : 'Không gian Văn hóa Hồ Chí Minh — Phường Thủ Dầu Một, TP.HCM'),
    educationalMeaning: item.educationalMeaning || item.quoteOrLesson,
  };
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
    inventoryCode: art.code,
    material: `Kỷ vật lịch sử (${art.category}) · ${art.origin}`,
    repository: 'Bảo tàng Hồ Chí Minh (Trung ương)',
    educationalMeaning: art.moralLesson,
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
    inventoryCode: `TDM-${site.id.replace(/^site-/, '').toUpperCase()}`,
    material: 'Di tích lịch sử – Kiến trúc văn hóa địa phương',
    repository: `Phường Thủ Dầu Một, TP. Hồ Chí Minh (${site.address})`,
    educationalMeaning:
      'Gắn kết tham quan thực địa, quét mã QR Hộ chiếu Địa chỉ Đỏ và sinh hoạt chuyên đề tại chi bộ, trường học.',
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

/**
 * PHÒNG 6: PHÒNG TRƯNG BÀY CHUYÊN ĐỀ ĐỘNG (ROTATING SPECIAL EXHIBITION HALL)
 * Cho phép chuyển đổi ngay theo các dịp lễ lớn trong năm (3/2, 30/4, 19/5, 2/9, Chỉ thị 07)
 */
export const ROOM_6_DYNAMIC_THEMES: Room6DynamicTheme[] = [
  {
    id: 'theme-03-02',
    shortLabel: '03/02 · Thành lập Đảng',
    occasion: 'Kỷ niệm Ngày thành lập Đảng Cộng sản Việt Nam (03/02)',
    room: {
      id: 'room-6-chuyen-de-03-02',
      roomNumber: 6,
      shortName: 'Phòng 6 · Chuyên Đề Động',
      title: 'Chuyên Đề 03/02: Đảng Ta Thật Là Vĩ Đại & Xây Dựng Chi Bộ 4 Tốt',
      period: '03/02/1930 – Hôm nay',
      motto: '“ĐẢNG TA LÀ ĐẠO ĐỨC, LÀ VĂN MINH · XÂY DỰNG CHI BỘ 4 TỐT”',
      subtitle: 'Hội nghị hợp nhất 1930 · Cương lĩnh đầu tiên · Di chúc về xây dựng Đảng · Chi bộ cơ sở Thủ Dầu Một',
      palette: {
        wallHex: 0xfbf3e6,
        dadoHex: 0x7f1d1d,
        carpetHex: 0x991b1b,
        ceilingHex: 0xf5ecdc,
        atriumHex: 0x7c1423,
        accentHex: 0xf59e0b,
      },
      atriumImageUrl: '/assets/hcm-space/bac-ho-arch-portal-2x.png',
      wallExhibits: [
        {
          id: 'r6-0302-w1',
          kind: 'ZONE',
          badge: 'Mốc son 03/02/1930',
          title: 'Hội nghị hợp nhất thành lập Đảng Cộng sản Việt Nam',
          period: '03/02/1930 · Cửu Long, Hương Cảng',
          imageUrl: '/assets/hcm-space/banner-hoctap.png',
          narrative:
            'Dưới sự chủ trì của đồng chí Nguyễn Ái Quốc, các tổ chức cộng sản đã hợp nhất thành Đảng Cộng sản Việt Nam, thông qua Chánh cương vắn tắt và Sách lược vắn tắt — chấm dứt cuộc khủng hoảng về đường lối cứu nước.',
          quoteOrLesson: '“Đảng có vững cách mệnh mới thành công, cũng như người cầm lái có vững thuyền mới chạy.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.2, tr.289, NXB CTQG Sự thật, 2011.',
          material: 'Tư liệu lịch sử Đảng · Văn kiện Đại hội',
          repository: 'Bảo tàng Hồ Chí Minh & Lưu trữ Trung ương Đảng',
        },
        {
          id: 'r6-0302-w2',
          kind: 'ZONE',
          badge: 'Xây dựng Đảng',
          title: '“Đoàn kết như giữ gìn con ngươi của mắt mình”',
          period: 'Di chúc 1965 – 1969',
          imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
          narrative:
            'Trong Bản Di chúc lịch sử, điều đầu tiên Bác căn dặn là về Đảng: phải giữ gìn sự đoàn kết nhất trí, thực hành dân chủ rộng rãi, thường xuyên và nghiêm chỉnh tự phê bình và phê bình.',
          quoteOrLesson: '“Trong Đảng thực hành dân chủ rộng rãi, thường xuyên và nghiêm chỉnh tự phê bình và phê bình.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.622, NXB CTQG Sự thật, 2011.',
          material: 'Bản thảo Di chúc & Tư liệu nghiên cứu',
          repository: 'Bảo tàng Hồ Chí Minh',
        },
        {
          id: 'r6-0302-w3',
          kind: 'ZONE',
          badge: 'Quy định 144-QĐ/TW',
          title: '5 Chuẩn mực Đạo đức Cách mạng của Cán bộ, Đảng viên',
          period: 'Giai đoạn mới',
          imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
          narrative:
            'Cụ thể hóa tư tưởng đạo đức Hồ Chí Minh thành 5 chuẩn mực thực hành: Yêu nước – Tôn trọng Nhân dân; Bản lĩnh – Đổi mới; Cần kiệm liêm chính; Đoàn kết – Kỷ cương; Gương mẫu – Khiêm tốn.',
          quoteOrLesson: '“Mỗi đảng viên tốt, mỗi chi bộ tốt là Đảng được mạnh thêm một phần.”',
          citation: 'Quy định số 144-QĐ/TW của Bộ Chính trị.',
          material: 'Văn kiện Đảng & Chuyên đề sinh hoạt Chi bộ',
          repository: 'Đảng ủy Phường Thủ Dầu Một, TP. Hồ Chí Minh',
        },
        pickLocalSiteExhibit('site-lochen', 'Chi bộ đầu tiên tại Đất Thủ'),
      ],
      vitrineArtifacts: pickArtifacts(['art_st_01', 'art_st_04', 'art_st_15']),
    },
  },
  {
    id: 'theme-30-04',
    shortLabel: '30/04 · Thống nhất',
    occasion: 'Kỷ niệm Ngày Giải phóng miền Nam, Thống nhất đất nước (30/04)',
    room: {
      id: 'room-6-chuyen-de-30-04',
      roomNumber: 6,
      shortName: 'Phòng 6 · Chuyên Đề Động',
      title: 'Chuyên Đề 30/04: “Miền Nam Trong Trái Tim Tôi” & Khát Vọng Hòa Bình',
      period: '30/04/1975 – Hôm nay',
      motto: '“NƯỚC VIỆT NAM LÀ MỘT, DÂN TỘC VIỆT NAM LÀ MỘT”',
      subtitle: 'Chiến dịch Hồ Chí Minh lịch sử · Khí phách Đất Thủ – Phú Lợi · Xây dựng TP.HCM văn minh, hiện đại',
      palette: {
        wallHex: 0xf7f2e7,
        dadoHex: 0x1e3a5f,
        carpetHex: 0x8b1824,
        ceilingHex: 0xefe9db,
        atriumHex: 0x1e3a5f,
        accentHex: 0xeab308,
      },
      atriumImageUrl: 'https://baotanghochiminh.vn/pic/Customer/me-con-ng_639204872483241608_HasThumb_Thumb.png',
      wallExhibits: [
        {
          id: 'r6-3004-w1',
          kind: 'ZONE',
          badge: 'Chân lý bất diệt',
          title: '“Sông có thể cạn, núi có thể mòn, song chân lý ấy không bao giờ thay đổi”',
          period: '1946 – 1975',
          imageUrl: '/assets/hcm-space/nha-rong.jpg',
          narrative:
            'Tình cảm sâu nặng của Chủ tịch Hồ Chí Minh dành cho đồng bào miền Nam ruột thịt là nguồn cổ vũ tinh thần vô giá để quân và dân ta vượt qua 30 năm trường kỳ kháng chiến đi tới ngày toàn thắng.',
          quoteOrLesson: '“Hình ảnh miền Nam yêu quý luôn luôn ở trong trái tim tôi.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.13, NXB CTQG Sự thật, 2011.',
          material: 'Tư liệu ảnh & Thư gửi đồng bào miền Nam',
          repository: 'Bảo tàng Hồ Chí Minh',
        },
        {
          id: 'r6-3004-w2',
          kind: 'ZONE',
          badge: 'Chiến dịch Hồ Chí Minh',
          title: 'Đại thắng Mùa Xuân 1975 — Non sông thu về một mối',
          period: '30/04/1975',
          imageUrl: 'https://baotanghochiminh.vn/pic/Customer/me-con-ng_639204872483241608_HasThumb_Thumb.png',
          fallbackImageUrl: '/assets/hcm-space/banner-hoctap.png',
          narrative:
            'Trưa 30/4/1975, lá cờ giải phóng tung bay trên nóc Dinh Độc Lập, thực hiện trọn vẹn lời chúc Xuân 1969 của Bác: “Đánh cho Mỹ cút, đánh cho ngụy nhào — Bắc Nam sum họp, xuân nào vui hơn!”.',
          quoteOrLesson: '“Bắc Nam sum họp, xuân nào vui hơn!”',
          citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.532.',
          material: 'Ảnh tư liệu Đại thắng Mùa Xuân 1975',
          repository: 'Bảo tàng Hồ Chí Minh',
        },
        pickLocalSiteExhibit('site-nhatuphuloi', 'Ký ức Kiên trung Phú Lợi'),
        pickLocalSiteExhibit('site-nhotruyenthong', 'Đất Thủ Hòa bình & Phát triển'),
      ],
      vitrineArtifacts: pickArtifacts(['art_st_18', 'art_st_09', 'art_st_14']),
    },
  },
  {
    id: 'theme-19-05',
    shortLabel: '19/05 · Sinh nhật Bác',
    occasion: 'Kỷ niệm Ngày sinh Chủ tịch Hồ Chí Minh (19/05)',
    room: {
      id: 'room-6-chuyen-de-19-05',
      roomNumber: 6,
      shortName: 'Phòng 6 · Chuyên Đề Động',
      title: 'Chuyên Đề 19/05: Học Tập & Làm Theo Phong Cách Giản Dị, Gần Dân Của Bác',
      period: '19/05/1890 – Hôm nay',
      motto: '“MỖI NGƯỜI TỐT, MỖI VIỆC TỐT LÀ MỘT BÔNG HOA ĐẸP”',
      subtitle: 'Từ Làng Sen đến Nhà sàn Phủ Chủ tịch · Nếp sống thanh cao · Gương sáng Đất Thủ dâng Bác',
      palette: {
        wallHex: 0xf4f8f5,
        dadoHex: 0x14532d,
        carpetHex: 0x8b1824,
        ceilingHex: 0xebf3ee,
        atriumHex: 0x166534,
        accentHex: 0xd99b26,
      },
      atriumImageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
      wallExhibits: [
        {
          id: 'r6-1905-w1',
          kind: 'ZONE',
          badge: 'Phong cách Hồ Chí Minh',
          title: 'Ngôi nhà sàn giản dị và bài học sống thanh bạch',
          period: '1958 – 1969 · Khu di tích Phủ Chủ tịch',
          imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
          narrative:
            'Cả cuộc đời ở cương vị Chủ tịch nước, Bác vẫn chọn sống trong ngôi nhà sàn gỗ đơn sơ, mặc áo kaki bạc màu, đi đôi dép cao su và tự tay chăm sóc vườn cây, ao cá — tấm gương sáng ngời về Cần – Kiệm – Liêm – Chính.',
          quoteOrLesson: '“Cả đời tôi chỉ có một mục đích, là phấn đấu cho quyền lợi Tổ quốc, và hạnh phúc của quốc dân.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.272, NXB CTQG Sự thật, 2011.',
          material: 'Ảnh tư liệu Khu di tích Phủ Chủ tịch',
          repository: 'Khu di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch',
        },
        {
          id: 'r6-1905-w2',
          kind: 'ZONE',
          badge: 'Trồng cây · Trồng người',
          title: 'Tết Trồng cây & Sự nghiệp trăm năm trồng người',
          period: '1959 – Hôm nay',
          imageUrl: '/assets/hcm-space/khu-pho.jpg',
          narrative:
            'Bác khởi xướng phong trào Tết Trồng cây vì môi trường xanh bền vững và căn dặn chăm lo giáo dục thế hệ trẻ: “Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người”.',
          quoteOrLesson: '“Mùa xuân là Tết trồng cây, làm cho đất nước càng ngày càng xuân.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.12, tr.368, NXB CTQG Sự thật, 2011.',
          material: 'Tư liệu Báo Nhân Dân & Ảnh triển lãm',
          repository: 'Bảo tàng Hồ Chí Minh',
        },
        {
          id: 'r6-1905-w3',
          kind: 'ZONE',
          badge: 'Người tốt – Việc tốt',
          title: 'Lan tỏa những bông hoa đẹp trong đời sống Khu phố',
          period: 'Phong trào Thi đua Yêu nước',
          imageUrl: '/assets/hcm-space/banner-hoctap.png',
          narrative:
            'Từ năm 1968, Bác trực tiếp chỉ đạo sưu tầm và xuất bản tủ sách “Người tốt, việc tốt” để lấy gương bình dị hằng ngày giáo dục nhau — nền tảng cho các mô hình thiện nguyện, tương trợ tại Phường Thủ Dầu Một.',
          quoteOrLesson: '“Lấy gương người tốt, việc tốt để hằng ngày giáo dục lẫn nhau là một trong những cách tốt nhất.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.672, NXB CTQG Sự thật, 2011.',
          material: 'Tủ sách Người tốt Việc tốt & Tư liệu địa phương',
          repository: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
        },
        pickLocalSiteExhibit('site-chuahoikhanh', 'Dấu ấn Cụ Nguyễn Sinh Sắc'),
      ],
      vitrineArtifacts: pickArtifacts(['art_st_06', 'art_st_08', 'art_st_16']),
    },
  },
  {
    id: 'theme-02-09',
    shortLabel: '02/09 · Quốc khánh',
    occasion: 'Kỷ niệm Quốc khánh nước CHXHCN Việt Nam (02/09)',
    room: {
      id: 'room-6-chuyen-de-02-09',
      roomNumber: 6,
      shortName: 'Phòng 6 · Chuyên Đề Động',
      title: 'Chuyên Đề 02/09: Bản Tuyên Ngôn Độc Lập & Nhà Nước Của Dân, Do Dân, Vì Dân',
      period: '02/09/1945 – Hôm nay',
      motto: '“KHÔNG CÓ GÌ QUÝ HƠN ĐỘC LẬP, TỰ DO”',
      subtitle: 'Quảng trường Ba Đình 02/9/1945 · Hiến pháp 1946 · Di chúc thiêng liêng · Phục vụ Nhân dân',
      palette: {
        wallHex: 0xfbf2e3,
        dadoHex: 0x881337,
        carpetHex: 0x9f1239,
        ceilingHex: 0xf6ebd8,
        atriumHex: 0x881337,
        accentHex: 0xf59e0b,
      },
      atriumImageUrl: '/assets/hcm-space/bac-ho-arch-portal-2x.png',
      wallExhibits: [
        {
          id: 'r6-0209-w1',
          kind: 'ZONE',
          badge: '02/09/1945 · Ba Đình',
          title: 'Bản Tuyên ngôn Độc lập khai sinh nước Việt Nam mới',
          period: '02/09/1945 · Hà Nội',
          imageUrl: '/assets/hcm-space/banner-hoctap.png',
          narrative:
            'Trước hàng chục vạn đồng bào tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh trịnh trọng tuyên bố nền độc lập, tự do của dân tộc Việt Nam — mở ra kỷ nguyên Nhân dân làm chủ đất nước.',
          quoteOrLesson: '“Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do độc lập.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.3, NXB CTQG Sự thật, 2011.',
          material: 'Bản thảo Tuyên ngôn Độc lập & Ghi âm lịch sử',
          repository: 'Bảo tàng Hồ Chí Minh',
        },
        {
          id: 'r6-0209-w2',
          kind: 'ZONE',
          badge: 'Pháp quyền Nhân dân',
          title: 'Tổng tuyển cử 1946 & Nhà nước của Dân, do Dân, vì Dân',
          period: '1946',
          imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
          narrative:
            'Chỉ 4 tháng sau ngày Độc lập, cuộc Tổng tuyển cử phổ thông đầu phiếu đầu tiên được tổ chức, khẳng định quyền làm chủ của mọi công dân không phân biệt nam nữ, tôn giáo, dân tộc.',
          quoteOrLesson: '“Chính phủ ta là Chính phủ của nhân dân, chỉ có một mục đích là ra sức phụng sự lợi ích của nhân dân.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.9, tr.518, NXB CTQG Sự thật, 2011.',
          material: 'Sắc lệnh Chính phủ & Hiến pháp 1946',
          repository: 'Trung tâm Lưu trữ Quốc gia III & BTHCM',
        },
        {
          id: 'r6-0209-w3',
          kind: 'ZONE',
          badge: '02/09/1969 · Di chúc',
          title: 'Bản Di chúc bất hủ — Cương lĩnh xây dựng đất nước hòa bình',
          period: '1965 – 1969',
          imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
          narrative:
            'Di chúc của Bác không chỉ dặn dò về Đảng, đoàn viên thanh niên và nhân dân lao động, mà còn hoạch định tầm nhìn xây dựng lại đất nước “đàng hoàng hơn, to đẹp hơn” sau ngày toàn thắng.',
          quoteOrLesson: '“Xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ và giàu mạnh.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.624, NXB CTQG Sự thật, 2011.',
          material: 'Bảo vật Quốc gia — Bản Di chúc gốc',
          repository: 'Cục Lưu trữ Văn phòng Trung ương Đảng',
        },
        pickLocalSiteExhibit('site-bendo-bachdang', 'Khát vọng Đô thị Văn minh'),
      ],
      vitrineArtifacts: pickArtifacts(['art_st_05', 'art_st_07', 'art_st_15']),
    },
  },
  {
    id: 'theme-chithi-07',
    shortLabel: 'Chỉ thị 07 · Chuyển đổi số',
    occasion: 'Chuyên đề Thực hành Chỉ thị 07-CT/TW & Chuyển đổi số 6 Rõ tại Phường Thủ Dầu Một',
    room: {
      id: 'room-6-chuyen-de-ct07',
      roomNumber: 6,
      shortName: 'Phòng 6 · Chuyên Đề Động',
      title: 'Chuyên Đề Chỉ Thị 07: Không Gian Văn Hóa Hồ Chí Minh Số & Phương Châm 6 Rõ',
      period: '2025 – 2030 · Phường Thủ Dầu Một',
      motto: '“RÕ NGƯỜI · RÕ VIỆC · RÕ THỜI GIAN · RÕ TRÁCH NHIỆM · RÕ THẨM QUYỀN · RÕ KẾT QUẢ”',
      subtitle: 'Học tập suốt đời · Bình dân học vụ số · Hộ chiếu Địa chỉ Đỏ 3D · AI Trợ lý Chi bộ',
      palette: {
        wallHex: 0xf2f6fa,
        dadoHex: 0x1e293b,
        carpetHex: 0x7c1d2c,
        ceilingHex: 0xeaf0f6,
        atriumHex: 0x0f172a,
        accentHex: 0x38bdf8,
      },
      atriumImageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
      wallExhibits: [
        {
          id: 'r6-ct07-w1',
          kind: 'ZONE',
          badge: 'Đột phá Chuyển đổi số',
          title: 'Từ “Bình dân học vụ” 1945 đến “Bình dân học vụ số” hôm nay',
          period: '1945 – 2026',
          imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
          narrative:
            'Kế thừa lời kêu gọi diệt giặc dốt của Bác năm 1945, Phường Thủ Dầu Một triển khai “Bình dân học vụ số” giúp mọi người dân, người cao tuổi làm chủ dịch vụ công trực tuyến, định danh VNeID và tri thức số.',
          quoteOrLesson: '“Một dân tộc dốt là một dân tộc yếu... Học hỏi là một việc phải tiếp tục suốt đời.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.7 & t.10, tr.377.',
          material: 'Chuyên đề Chuyển đổi số Cơ sở',
          repository: 'UBND & Đảng ủy Phường Thủ Dầu Một',
        },
        {
          id: 'r6-ct07-w2',
          kind: 'ZONE',
          badge: 'Chỉ thị 07-CT/TW',
          title: 'Thực hành Phương châm 6 Rõ trong Cải cách Hành chính',
          period: 'Nhiệm kỳ 2025 – 2030',
          imageUrl: '/assets/hcm-space/khu-pho.jpg',
          narrative:
            'Đưa tư tưởng Hồ Chí Minh về “nói đi đôi với làm” vào quản trị công vụ hiện đại: giải quyết hồ sơ đúng hẹn, minh bạch quy trình, lấy sự hài lòng của người dân và doanh nghiệp làm thước đo.',
          quoteOrLesson: '“Việc gì có lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.65, NXB CTQG Sự thật, 2011.',
          material: 'Chuyên đề Cải cách Hành chính & Đạo đức công vụ',
          repository: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
        },
        {
          id: 'r6-ct07-w3',
          kind: 'ZONE',
          badge: 'Sáng tạo Độc bản',
          title: 'Hộ chiếu Địa chỉ Đỏ & Bảo tàng 3D Tích hợp AI Thuyết minh',
          period: 'Mô hình tiêu biểu Phường Thủ Dầu Một',
          imageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
          narrative:
            'Kết hợp công nghệ WebGL 3D, định vị GPS/QR check-in 18 di tích, giọng đọc AI Neural tiếng Việt và Bộ não 28 mô hình tiêu biểu để đưa di sản Hồ Chí Minh đến gần hơn với thế hệ Gen Z.',
          quoteOrLesson: '“Văn hóa phải soi đường cho quốc dân đi — Sáng tạo công nghệ để di sản sống mãi cùng thế hệ trẻ.”',
          citation: 'Mô hình Không gian Văn hóa Hồ Chí Minh số Phường Thủ Dầu Một.',
          material: 'Nền tảng Số WebGL 3D · AI · QR Check-in',
          repository: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
        },
        pickLocalSiteExhibit('site-chothudaumot', 'Đô thị Thông minh Đất Thủ'),
      ],
      vitrineArtifacts: pickArtifacts(['art_st_10', 'art_st_12', 'art_st_17']),
    },
  },
];

export function buildDynamicMuseumRooms(room6ThemeId?: string): Museum3DRoomConfig[] {
  const chosen =
    ROOM_6_DYNAMIC_THEMES.find((t) => t.id === room6ThemeId) || ROOM_6_DYNAMIC_THEMES[0];
  return [...MUSEUM_5_ROOMS, chosen.room];
}
