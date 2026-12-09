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
  galleryImages?: string[];
  narrative: string;
  historicalFacts?: string[];
  quoteOrLesson: string;
  citation?: string;
  officialUrl?: string;
  inventoryCode?: string;
  material?: string;
  repository?: string;
  educationalMeaning?: string;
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
      (item.kind === 'ARTIFACT'
        ? `BTHCM-${item.id.toUpperCase()}`
        : `KGVH-TDM-${item.id.toUpperCase()}`),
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
    historicalFacts: [
      `Mã kiểm kê Bảo tàng Hồ Chí Minh: ${art.code}`,
      `Niên đại & Xuất xứ: ${art.yearOrPeriod} — ${art.origin}`,
      `Phân loại sưu tập: ${art.category}`,
    ],
    quoteOrLesson: art.moralLesson,
    citation: art.citation,
    officialUrl: art.officialBthcmUrl,
    inventoryCode: art.code,
    material: `Kỷ vật gốc trưng bày tủ kính (${art.category})`,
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

function makeLocalSiteExhibit(
  siteId: string,
  badge: string,
  uniqueImageUrl: string,
  extraFacts: string[],
  kind: 'ZONE' | 'ARTIFACT' = 'ZONE'
): Museum3DExhibitItem {
  const site =
    THU_DAU_MOT_HERITAGE_SITES.find((s) => s.id === siteId) ||
    THU_DAU_MOT_HERITAGE_SITES[0];
  return {
    id: `r5-${site.id}-${kind.toLowerCase()}`,
    kind,
    badge,
    title: site.name,
    period: `${site.establishedYear} · ${site.address}`,
    imageUrl: uniqueImageUrl,
    fallbackImageUrl: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    narrative: `${site.summary}\n\n${site.historicalSignificance}`,
    historicalFacts: [
      `Xếp hạng di tích: ${site.rank} (${site.category})`,
      `Địa chỉ thực địa: ${site.address}`,
      ...extraFacts,
    ],
    quoteOrLesson:
      'Địa chỉ đỏ tiêu biểu của Phường Thủ Dầu Một, TP. Hồ Chí Minh — nơi gắn kết truyền thống yêu nước với thực hành Không gian Văn hóa Hồ Chí Minh.',
    citation: 'Hồ sơ Di tích Lịch sử – Văn hóa Phường Thủ Dầu Một, TP. Hồ Chí Minh.',
    inventoryCode: `TDM-${site.id.replace(/^site-/, '').toUpperCase()}`,
    material: 'Di tích lịch sử – Kiến trúc văn hóa địa phương',
    repository: `Phường Thủ Dầu Một, TP. Hồ Chí Minh`,
    educationalMeaning:
      'Kết nối tham quan thực địa, quét QR Hộ chiếu Địa chỉ Đỏ và sinh hoạt chuyên đề tại chi bộ, trường học.',
  };
}

/**
 * 5 PHÒNG TRƯNG BÀY 3D CHÍNH THEO TIẾN TRÌNH LỊCH SỬ & BẢN SẮC ĐẤT THỦ
 * Mỗi phòng gồm: 8 Khung Tranh Tường Lớn + 4 Tủ Kính Hiện Vật Trung Tâm = 12 điểm/phòng
 * Kết hợp Phòng 6 Chuyên đề Động = 6 Phòng · 72 Điểm Tương Tác — 100% HÌNH ẢNH KHÔNG TRÙNG LẶP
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
    subtitle: 'Quê hương Làng Sen · Sông Lam · Huế · Bến Nhà Rồng (05/6/1911) · Versailles (1919) · Đại hội Tours (1920)',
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
        id: 'r1-w1-song-lam',
        kind: 'ZONE',
        badge: 'Mạch nguồn Nghệ An',
        title: 'Dòng Sông Lam & Núi Hồng Lĩnh — Quê hương hun đúc chí lớn',
        period: '1890 · Nam Đàn, Nghệ An',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/455_636866985581031992_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/relic_lang_sen.jpg',
        narrative:
          'Vùng đất xứ Nghệ “địa linh nhân kiệt” với dòng sông Lam xanh biếc và dãy Hồng Lĩnh uy nghiêm là nơi nuôi dưỡng truyền thống cần cù, hiếu học và tinh thần bất khuất chống ngoại xâm. Chính không gian văn hóa dân gian đậm đà câu hò ví giặm đã thấm sâu vào tâm hồn cậu bé Nguyễn Sinh Cung từ thuở ấu thơ.',
        historicalFacts: [
          'Ngày 19/5/1890: Chủ tịch Hồ Chí Minh ra đời tại làng Hoàng Trù (quê ngoại), xã Kim Liên, huyện Nam Đàn, tỉnh Nghệ An.',
          'Truyền thống Cần Vương và các sĩ phu yêu nước xứ Nghệ tác động mạnh mẽ tới nhận thức yêu nước đầu đời của Người.',
        ],
        quoteOrLesson: '“Quê hương nghĩa trọng tình cao — Năm mươi năm ấy biết bao nhiêu tình.”',
        citation: 'Bảo tàng Hồ Chí Minh — Album Ảnh Tư liệu Chủ đề 1 (1890–1911).',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P1-01',
        material: 'Ảnh tư liệu phong cảnh lịch sử · Lưu trữ BTHCM',
      },
      {
        id: 'r1-w2-nha-tranh-lang-sen',
        kind: 'ZONE',
        badge: 'Quê nội Kim Liên',
        title: 'Ngôi nhà tranh 5 gian tại Làng Sen — Gia phong thanh bạch',
        period: '1901 – 1906 · Kim Liên, Nam Đàn',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/455_636866985592092625_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/relic_lang_sen.jpg',
        narrative:
          'Năm 1901, sau khi Cụ Nguyễn Sinh Sắc đỗ Phó bảng, bà con Làng Sen đã chung tay dựng tặng ngôi nhà tranh năm gian mộc mạc. Tại đây, Nguyễn Tất Thành được nghe cha đàm đạo việc nước với cụ Phan Bội Châu, Vương Thúc Quý và sớm nhận ra hạn chế của các phong trào cứu nước đương thời.',
        historicalFacts: [
          'Ngôi nhà gồm 5 gian lợp tranh, vách nứa, bên trong giữ nguyên bộ phản gỗ, tủ đứng, nghiên mực của Cụ Phó bảng.',
          'Là nơi Nguyễn Tất Thành sống những năm tháng thiếu niên giàu cảm xúc trước khi theo cha vào Kinh đô Huế lần thứ hai (1906).',
        ],
        quoteOrLesson: 'Nếp sống giản dị, trọng nghĩa khinh tài của gia đình nhà nho nghèo đã hình thành nhân cách lớn của Bác.',
        citation: 'Khu di tích Quốc gia đặc biệt Kim Liên — Bảo tàng Hồ Chí Minh.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P1-02',
        material: 'Ảnh tư liệu di tích gốc · BTHCM',
      },
      {
        id: 'r1-w3-gia-dinh-bac',
        kind: 'ZONE',
        badge: 'Gia đình & Tuổi thơ',
        title: 'Truyền thống gia đình Cụ Phó bảng Nguyễn Sinh Sắc & Bà Hoàng Thị Loan',
        period: '1890 – 1906 · Hoàng Trù – Làng Sen – Huế',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/455_636866985569091309_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/relic_lang_sen.jpg',
        galleryImages: [
          'https://baotanghochiminh.vn/pic/Product/A8_636843752808353430_HasThumb_Thumb.jpg',
          'https://baotanghochiminh.vn/pic/Product/pic-Produ_636690247600159821_HasThumb_Thumb.jpg',
        ],
        narrative:
          'Từ người mẹ tảo tần Hoàng Thị Loan dệt vải nuôi chồng ăn học đến người cha Nguyễn Sinh Sắc giữ tròn tiết tháo sĩ phu — rời chốn quan trường vào Nam dạy học, bốc thuốc (từng lưu dấu sâu đậm tại Chùa Hội Khánh, Thủ Dầu Một 1923–1926) — cả gia đình Bác đều một lòng vì dân, vì nước.',
        historicalFacts: [
          'Cụ Nguyễn Sinh Sắc (1862–1929) truyền dạy con bài học “đừng lấy phong cách nhà quan làm phong cách nhà mình”.',
          'Bà Hoàng Thị Loan (1868–1901) qua đời tại Huế khi Nguyễn Sinh Cung mới 11 tuổi — nỗi đau sâu sắc tôi luyện ý chí tự lập.',
        ],
        quoteOrLesson: 'Đạo đức gia đình là nền tảng nuôi dưỡng tình yêu thương đồng bào vô hạn của Chủ tịch Hồ Chí Minh.',
        citation: 'Hồ Chí Minh Biên niên tiểu sử, Tập 1, NXB Chính trị quốc gia Sự thật.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P1-03',
        material: 'Ảnh tư liệu trưng bày thường xuyên BTHCM',
      },
      {
        id: 'r1-w4-di-tich-lang-sen',
        kind: 'ZONE',
        badge: 'Di tích Quốc gia Đặc biệt',
        title: 'Khu Di tích Làng Sen & Mái trường Dục Thanh (Phan Thiết)',
        period: '1906 – 1911 · Huế – Phan Thiết',
        imageUrl: '/assets/hcm-space/relic_lang_sen.jpg',
        narrative:
          'Sau khi tham gia phong trào chống thuế ở Huế (1908) và bị thực dân theo dõi, năm 1910 thầy giáo trẻ Nguyễn Tất Thành dừng chân dạy học tại Trường Dục Thanh (Phan Thiết). Người dạy Quốc ngữ, Hán văn, thể dục và thầm lặng truyền cho học trò lòng yêu nước trước khi vào Sài Gòn tìm đường sang phương Tây.',
        historicalFacts: [
          'Tháng 9/1910 – 02/1911: Nguyễn Tất Thành làm thầy giáo trẻ nhất tại Trường Dục Thanh do các sĩ phu Duy Tân sáng lập.',
          'Người quyết tâm “đi ra nước ngoài, xem nước Pháp và các nước khác làm thế nào, rồi trở về giúp đồng bào”.',
        ],
        quoteOrLesson: '“Khi tôi độ mười ba tuổi, lần đầu tiên tôi được nghe ba chữ Pháp: Tự do, Bình đẳng, Bác ái... Tôi muốn làm quen với nền văn minh Pháp, muốn tìm xem những gì ẩn đằng sau những chữ ấy.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.1, tr.461, NXB CTQG Sự thật, 2011.',
        inventoryCode: 'KGVH-P1-04',
        material: 'Ảnh di tích lịch sử Quốc gia',
      },
      {
        id: 'r1-w5-ben-nha-rong',
        kind: 'ZONE',
        badge: 'Mốc son 05/6/1911',
        title: 'Bến Nhà Rồng — Hành trình 30 năm tìm đường cứu nước',
        period: '05/6/1911 · Thương cảng Sài Gòn',
        imageUrl: '/assets/hcm-space/relic_ben_nha_rong.jpg',
        galleryImages: [
          'https://baotanghochiminh.vn/pic/Product/DSC620_637659398391527985_HasThumb_Thumb.jpg',
          'https://baotanghochiminh.vn/pic/Product/DSC047_637425979975507044_HasThumb_Thumb.jpg',
        ],
        narrative:
          'Ngày 05/6/1911, từ Bến cảng Nhà Rồng (Sài Gòn), người thanh niên 21 tuổi Nguyễn Tất Thành với tên gọi Văn Ba đã lên tàu buôn Pháp Đô đốc Latouche-Tréville làm phụ bếp, bắt đầu cuộc hành trình vạn dặm vượt ba đại dương, bốn châu lục mang theo khát vọng giải phóng dân tộc.',
        historicalFacts: [
          'Lương phụ bếp trên tàu chỉ 45 quan Pháp/tháng; Người dậy từ 4 giờ sáng nhóm lò, rửa chảo, vác than nặng nhọc.',
          'Quyết định đi về phương Tây — ngay trung tâm của chủ nghĩa thực dân — thể hiện tầm nhìn vượt thời đại.',
        ],
        quoteOrLesson: '“Đây, tiền đây! Chúng ta sẽ làm việc. Chúng ta sẽ làm bất cứ việc gì mà sống và để đi.”',
        citation: 'Bảo tàng Hồ Chí Minh — Chi nhánh TP. Hồ Chí Minh (Bến Nhà Rồng).',
        inventoryCode: 'KGVH-P1-05',
        material: 'Ảnh tư liệu Di tích Bến Nhà Rồng',
      },
      {
        id: 'r1-w6-hanh-trinh-1911',
        kind: 'ZONE',
        badge: '1911 – 1917 · Bốn bể',
        title: 'Khảo sát thực tiễn thế giới qua Pháp, Mỹ, Anh và châu Phi',
        period: '1911 – 1917 · 30 Quốc gia & Vùng lãnh thổ',
        imageUrl: '/assets/hcm-space/tieusu1-1911.png',
        narrative:
          'Từ 1911 đến 1917, Người vừa lao động cực nhọc (quét tuyết, đốt lò, phụ bếp khách sạn Carlton ở Luân Đôn) vừa miệt mài tự học ngoại ngữ và khảo sát xã hội các nước tư bản, thuộc địa. Người rút ra chân lý vĩ đại: ở đâu chủ nghĩa đế quốc cũng tàn bạo, ở đâu nhân dân lao động cũng là bạn.',
        historicalFacts: [
          'Đặt chân tới Pháp, Tây Ban Nha, các nước châu Phi, Hoa Kỳ (New York, Boston 1912–1913) và Vương quốc Anh (1913–1917).',
          'Nhận diện bản chất chủ nghĩa thực dân sau bức tượng Nữ thần Tự do ở New York.',
        ],
        quoteOrLesson: '“Dù màu da có khác nhau, trên đời này chỉ có hai giống người: giống người bóc lột và giống người bị bóc lột.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.1, NXB CTQG Sự thật, 2011.',
        inventoryCode: 'KGVH-P1-06',
        material: 'Tư liệu bản đồ & tiểu sử giai đoạn 1911–1917',
      },
      {
        id: 'r1-w7-versailles-1919',
        kind: 'ZONE',
        badge: 'Sự kiện 18/6/1919',
        title: 'Bản Yêu sách của Nhân dân An Nam tại Hội nghị Versailles',
        period: '18/6/1919 · Paris, Cộng hòa Pháp',
        imageUrl: '/assets/hcm-space/tieusu2-1919.png',
        narrative:
          'Thay mặt Hội những người Việt Nam yêu nước tại Pháp, Người gửi tới Hội nghị hòa bình Versailles Bản Yêu sách gồm 8 điểm ký tên Nguyễn Ái Quốc — đòi quyền tự do, dân chủ, bình đẳng cho nhân dân Việt Nam. Dù các nước đế quốc làm ngơ, bản yêu sách đã gây tiếng vang lớn như “quả bom chính trị” và khẳng định bài học: muốn giải phóng phải dựa vào sức mình.',
        historicalFacts: [
          'Lần đầu tiên tên gọi “Nguyễn Ái Quốc” xuất hiện trên chính trường quốc tế.',
          'Đăng toàn văn trên báo L’Humanité (Nhân Đạo) số ra ngày 18/6/1919.',
        ],
        quoteOrLesson: '“Muốn được giải phóng, các dân tộc chỉ có thể trông cậy vào mình, trông cậy vào lực lượng của bản thân mình.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.1, tr.469, NXB CTQG Sự thật, 2011.',
        inventoryCode: 'KGVH-P1-07',
        material: 'Tư liệu lịch sử Bản Yêu sách 8 điểm 1919',
      },
      {
        id: 'r1-w8-dai-hoi-tours',
        kind: 'ZONE',
        badge: 'Bước ngoặt 12/1920',
        title: 'Đọc Luận cương Lênin & Đại hội Tours — Người Cộng sản Việt Nam đầu tiên',
        period: 'Tháng 7 & Tháng 12/1920 · Pháp',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/318_636866984653828959_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/tieusu3-1920.png',
        narrative:
          'Tháng 7/1920, khi đọc “Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa” của V.I. Lênin trên báo L’Humanité, Nguyễn Ái Quốc đã bật khóc vì tìm thấy con đường cứu nước đúng đắn. Tháng 12/1920, tại Đại hội XVIII Đảng Xã hội Pháp ở Tours, Người bỏ phiếu tán thành gia nhập Quốc tế III và tham gia sáng lập Đảng Cộng sản Pháp.',
        historicalFacts: [
          'Bức ảnh lịch sử ghi lại khoảnh khắc đồng chí Nguyễn Ái Quốc phát biểu lên án tội ác thực dân tại Đại hội Tours (25–30/12/1920).',
          'Đánh dấu bước ngoặt quyết định từ chủ nghĩa yêu nước chân chính đến chủ nghĩa Mác – Lênin.',
        ],
        quoteOrLesson: '“Hỡi đồng bào bị đọa đày đau khổ! Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng chúng ta!”',
        citation: 'Hồ Chí Minh: Toàn tập, t.12, tr.562, NXB CTQG Sự thật, 2011.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P1-08',
        material: 'Ảnh tư liệu lịch sử Đại hội Tours 1920 · BTHCM',
      },
    ],
    vitrineArtifacts: pickArtifacts(['art_st_01', 'art_st_02', 'art_st_03', 'art_st_19']),
  },

  // ================= PHÒNG 2: 1920 – 1945 =================
  {
    id: 'room-2-lap-dang-doc-lap',
    roomNumber: 2,
    shortName: 'Phòng 2 · 1920–1945',
    title: 'Thành Lập Đảng, Về Nguồn Pác Bó & Khai Sinh Nước Việt Nam Mới',
    period: '1920 – 1945',
    motto: '“NƯỚC VIỆT NAM CÓ QUYỀN HƯỞNG TỰ DO VÀ ĐỘC LẬP”',
    subtitle: 'Báo Le Paria (1922) · Đường Kách mệnh (1927) · Lập Đảng 03/02/1930 · Pác Bó 1941 · Ba Đình 02/9/1945',
    palette: {
      wallHex: 0xf6efe2,
      dadoHex: 0x6b1420,
      carpetHex: 0x921926,
      ceilingHex: 0xf2e9da,
      atriumHex: 0x7a1624,
      accentHex: 0xeab308,
    },
    atriumImageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/317_636866983188815165_HasThumb.jpg',
    wallExhibits: [
      {
        id: 'r2-w1-le-paria',
        kind: 'ZONE',
        badge: 'Báo chí Cách mạng 1922',
        title: 'Tòa soạn Báo Le Paria (Người Cùng Khổ) & Bản án Chế độ Thực dân Pháp',
        period: '1922 – 1925 · Paris, Pháp',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/318_636866984680970511_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/tieusu3-1920.png',
        narrative:
          'Năm 1922 tại Paris, Nguyễn Ái Quốc đồng sáng lập Hội Liên hiệp Thuộc địa và ra mắt tờ báo Le Paria (Người Cùng Khổ) — vừa làm chủ bút, viết bài, vẽ tranh biếm họa, vừa tự đi bán báo. Cùng với tác phẩm “Bản án chế độ thực dân Pháp” (1925), Người đã vạch trần tội ác thực dân và thức tỉnh các dân tộc bị áp bức.',
        historicalFacts: [
          'Báo Le Paria ra 38 số (1922–1926), in bằng 3 thứ tiếng Pháp, Ả Rập và chữ Hán.',
          'Là tiền đề trực tiếp hình thành nền báo chí cách mạng Việt Nam.',
        ],
        quoteOrLesson: '“Le Paria là vũ khí để chiến đấu, sứ mạng của nó đã rõ ràng: giải phóng con người.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.1, tr.53, NXB CTQG Sự thật, 2011.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P2-01',
        material: 'Ảnh tư liệu Tòa soạn báo Le Paria · BTHCM',
      },
      {
        id: 'r2-w2-duong-kach-menh',
        kind: 'ZONE',
        badge: 'Chuẩn bị Tổ chức 1925–1929',
        title: 'Hội Việt Nam Cách mạng Thanh niên, Báo Thanh Niên & “Đường Kách mệnh”',
        period: '1925 – 1929 · Quảng Châu & Xiêm',
        imageUrl: '/assets/hcm-space/tieusu4-1928.png',
        narrative:
          'Tháng 6/1925 tại Quảng Châu, Nguyễn Ái Quốc thành lập Hội Việt Nam Cách mạng Thanh niên, sáng lập Báo Thanh Niên (21/6/1925) và trực tiếp mở các lớp huấn luyện cán bộ. Những bài giảng tâm huyết của Người được tập hợp thành tác phẩm kinh điển “Đường Kách mệnh” (1927), chuẩn bị đầy đủ về chính trị, tư tưởng và tổ chức cho sự ra đời của Đảng.',
        historicalFacts: [
          'Ngày 21/6/1925 trở thành Ngày Báo chí Cách mạng Việt Nam.',
          'Trang đầu “Đường Kách mệnh” nêu 23 điều “Tư cách một người cách mệnh” — nền tảng đạo đức cách mạng Hồ Chí Minh.',
        ],
        quoteOrLesson: '“Đảng có vững cách mệnh mới thành công, cũng như người cầm lái có vững thuyền mới chạy.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.2, tr.289, NXB CTQG Sự thật, 2011.',
        inventoryCode: 'KGVH-P2-02',
        material: 'Tư liệu lịch sử giai đoạn 1925–1929',
      },
      {
        id: 'r2-w3-lap-dang-1930',
        kind: 'ZONE',
        badge: 'Mốc son 03/02/1930',
        title: 'Hội nghị Hợp nhất Thành lập Đảng Cộng sản Việt Nam',
        period: '03/02/1930 · Cửu Long, Hương Cảng',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/318_636866984696981427_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/banner-hoctap.png',
        galleryImages: [
          'https://baotanghochiminh.vn/pic/Product/58_636844397596308501_HasThumb_Thumb.jpg',
          'https://baotanghochiminh.vn/pic/Product/DSC213_637050960736954778_HasThumb_Thumb.jpg',
        ],
        narrative:
          'Từ ngày 06/01 đến 07/02/1930 tại Cửu Long (Hương Cảng), dưới sự chủ trì của đồng chí Nguyễn Ái Quốc, Hội nghị hợp nhất các tổ chức cộng sản đã thành lập Đảng Cộng sản Việt Nam, thông qua Chánh cương vắn tắt và Sách lược vắn tắt do Người soạn thảo — chấm dứt hoàn toàn cuộc khủng hoảng đường lối cứu nước kéo dài nhiều thập kỷ.',
        historicalFacts: [
          'Đại hội III của Đảng (1960) quyết định lấy ngày 03/02 dương lịch hằng năm là Ngày kỷ niệm thành lập Đảng.',
          'Cương lĩnh đầu tiên xác định rõ mục tiêu: “Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản”.',
        ],
        quoteOrLesson: '“Việc thành lập Đảng là một bước ngoặt vô cùng quan trọng trong lịch sử cách mạng Việt Nam ta.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.12, tr.406, NXB CTQG Sự thật, 2011.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P2-03',
        material: 'Ảnh tư liệu Hội nghị Thành lập Đảng 1930 · BTHCM',
      },
      {
        id: 'r2-w4-hang-pac-bo',
        kind: 'ZONE',
        badge: 'Về Tổ quốc 28/01/1941',
        title: 'Trở về Tổ quốc qua Cột mốc 108 — Sống và làm việc tại Hang Cốc Bó',
        period: '28/01/1941 · Pác Bó, Hà Quảng, Cao Bằng',
        imageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
        galleryImages: [
          'https://baotanghochiminh.vn/pic/Product/A_636844400636909842_HasThumb_Thumb.jpg',
          '/assets/hcm-space/relic_thac_lenin.jpg',
        ],
        narrative:
          'Sau 30 năm bôn ba khắp năm châu, ngày 28/01/1941 (mùng 2 Tết Tân Tỵ), Bác Hồ vượt qua cột mốc 108 biên giới Việt – Trung trở về trực tiếp lãnh đạo cách mạng trong nước. Trong hang Cốc Bó ẩm lạnh, trên chiếc bàn đá chông chênh, Người dịch lịch sử Đảng, viết tài liệu huấn luyện và vạch đường cho Tổng khởi nghĩa.',
        historicalFacts: [
          'Người đặt tên con suối trước hang là Suối Lênin và ngọn núi phía trên là Núi Các Mác.',
          'Bài thơ “Tức cảnh Pác Bó” bất hủ ra đời tại đây với tinh thần lạc quan cách mạng phi thường.',
        ],
        quoteOrLesson: '“Sáng ra bờ suối, tối vào hang / Cháo bẹ rau măng vẫn sẵn sàng / Bàn đá chông chênh dịch sử Đảng / Cuộc đời cách mạng thật là sang.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.3, tr.229, NXB CTQG Sự thật, 2011.',
        inventoryCode: 'KGVH-P2-04',
        material: 'Ảnh Di tích Quốc gia Đặc biệt Pác Bó',
      },
      {
        id: 'r2-w5-suoi-lenin',
        kind: 'ZONE',
        badge: 'Căn cứ địa Pác Bó',
        title: 'Suối Lênin & Núi Các Mác — Cội nguồn Cách mạng Tháng Tám',
        period: '1941 · Cao Bằng',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/317_636866983141442456_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/relic_thac_lenin.jpg',
        narrative:
          'Bên dòng suối Lênin trong vắt dưới chân núi Các Mác, Bác Hồ mở nhiều lớp huấn luyện cán bộ Việt Minh, sáng lập báo “Việt Nam Độc Lập” và tự tay viết diễn ca “Lịch sử nước ta” để mọi người dân đều hiểu rõ truyền thống dân tộc và thời cơ giành độc lập năm 1945.',
        historicalFacts: [
          'Tác phẩm “Lịch sử nước ta” (1942) của Bác dự báo chính xác: “1945 Việt Nam độc lập!”.',
          'Báo Việt Nam Độc Lập in bằng bản đá đơn sơ nhưng truyền lửa cách mạng đi khắp Cao – Bắc – Lạng.',
        ],
        quoteOrLesson: '“Dân ta phải biết sử ta / Cho tường gốc tích nước nhà Việt Nam.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.3, tr.255, NXB CTQG Sự thật, 2011.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P2-05',
        material: 'Ảnh tư liệu Pác Bó · Bảo tàng Hồ Chí Minh',
      },
      {
        id: 'r2-w6-lan-khuoi-nam',
        kind: 'ZONE',
        badge: 'Hội nghị TW VIII · 5/1941',
        title: 'Lán Khuổi Nặm — Quyết định Thành lập Mặt trận Việt Minh',
        period: '10 – 19/5/1941 · Pác Bó, Cao Bằng',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/317_636866983164623781_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
        narrative:
          'Tại căn lán nhỏ Khuổi Nặm bên bờ suối, đồng chí Nguyễn Ái Quốc chủ trì Hội nghị Trung ương VIII của Đảng — hoàn chỉnh chuyển hướng chiến lược đặt nhiệm vụ giải phóng dân tộc lên hàng đầu, quyết định thành lập Mặt trận Việt Nam Độc lập Đồng minh (Việt Minh) ngày 19/5/1941.',
        historicalFacts: [
          'Lá cờ đỏ sao vàng năm cánh chính thức trở thành biểu tượng tập hợp toàn dân tộc.',
          'Tháng 12/1944, theo chỉ thị của Bác, Đội Việt Nam Tuyên truyền Giải phóng quân ra đời (22/12/1944).',
        ],
        quoteOrLesson: '“Trong lúc này quyền lợi dân tộc giải phóng cao hơn hết thảy.”',
        citation: 'Văn kiện Đảng Toàn tập, Tập 7 & Hồ Chí Minh Toàn tập, Tập 3.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P2-06',
        material: 'Ảnh tư liệu Lán Khuổi Nặm · BTHCM',
      },
      {
        id: 'r2-w7-ban-thao-tuyen-ngon',
        kind: 'ZONE',
        badge: 'Bảo vật Lịch sử · 8/1945',
        title: 'Bản thảo Tuyên ngôn Độc lập soạn tại số 48 Hàng Ngang',
        period: '28 – 31/8/1945 · Hà Nội',
        imageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg',
        narrative:
          'Giữa những ngày mùa thu Cách mạng Tháng Tám sục sôi, trong căn phòng tầng 2 số nhà 48 Hàng Ngang (Hà Nội), Chủ tịch Hồ Chí Minh đã miệt mài viết và sửa từng câu chữ của Bản Tuyên ngôn Độc lập — kết tinh trí tuệ pháp lý quốc tế và ý chí ngàn năm bất khuất của dân tộc Việt Nam.',
        historicalFacts: [
          'Bác mở đầu bằng trích dẫn Tuyên ngôn Độc lập Mỹ (1776) và Tuyên ngôn Nhân quyền & Dân quyền Pháp (1791) để nâng lên thành quyền tự quyết của mọi dân tộc.',
          'Tại Thủ Dầu Một, nhân dân vùng lên giành chính quyền thắng lợi vào sáng ngày 25/8/1945 tại Nhà việc Phú Cường.',
        ],
        quoteOrLesson: '“Tất cả các dân tộc trên thế giới đều sinh ra bình đẳng, dân tộc nào cũng có quyền sống, quyền sung sướng và quyền tự do.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.1, NXB CTQG Sự thật, 2011.',
        inventoryCode: 'KGVH-P2-07',
        material: 'Tư liệu bản thảo Tuyên ngôn Độc lập 1945',
      },
      {
        id: 'r2-w8-ba-dinh-1945',
        kind: 'ZONE',
        badge: 'Quốc khánh 02/9/1945',
        title: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình',
        period: '02/9/1945 · Quảng trường Ba Đình, Hà Nội',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/317_636866983188815165_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg',
        narrative:
          'Chiều 02/9/1945, trước hơn 50 vạn đồng bào tại Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh trịnh trọng đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa. Giữa bài đọc, Người dừng lại hỏi thân tình: “Tôi nói đồng bào nghe rõ không?” — khoảnh khắc kết nối thiêng liêng giữa vị lãnh tụ và nhân dân.',
        historicalFacts: [
          'Khai sinh Nhà nước công nông đầu tiên ở Đông Nam Á.',
          'Ngay ngày hôm sau (03/9/1945), Chính phủ họp phiên đầu tiên đề ra 6 nhiệm vụ cấp bách: diệt giặc đói, diệt giặc dốt, Tổng tuyển cử.',
        ],
        quoteOrLesson: '“Toàn thể dân tộc Việt Nam quyết đem tất cả tinh thần và lực lượng, tính mạng và của cải để giữ vững quyền tự do, độc lập ấy.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.3, NXB CTQG Sự thật, 2011.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P2-08',
        material: 'Ảnh tư liệu Quốc khánh 02/9/1945 · BTHCM',
      },
    ],
    vitrineArtifacts: pickArtifacts(['art_st_04', 'art_st_05', 'art_st_06', 'art_st_07']),
  },

  // ================= PHÒNG 3: 1945 – 1975 =================
  {
    id: 'room-3-khang-chien-di-chuc',
    roomNumber: 3,
    shortName: 'Phòng 3 · 1945–1975',
    title: 'Kháng Chiến Kiến Quốc, Nhà Sàn, Di Chúc & Đại Thắng 1975',
    period: '1945 – 1975',
    motto: '“KHÔNG CÓ GÌ QUÝ HƠN ĐỘC LẬP, TỰ DO”',
    subtitle: 'Chiến khu Việt Bắc · Đại hội II (1951) · Điện Biên Phủ (1954) · Nhà sàn Phủ Chủ tịch · Di chúc (1969) · Đại thắng 30/4/1975',
    palette: {
      wallHex: 0xf4efe6,
      dadoHex: 0x3b2316,
      carpetHex: 0x7c1d24,
      ceilingHex: 0xeee8dc,
      atriumHex: 0x5c181e,
      accentHex: 0xd97706,
    },
    atriumImageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
    wallExhibits: [
      {
        id: 'r3-w1-viet-bac',
        kind: 'ZONE',
        badge: 'Chiến khu Việt Bắc · 1947',
        title: 'Toàn quốc Kháng chiến & Thủ đô Gió ngàn Việt Bắc',
        period: '1946 – 1954 · ATK Định Hóa, Tuyên Quang',
        imageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
        galleryImages: [
          'https://baotanghochiminh.vn/pic/Product/131_636844394694079404_HasThumb_Thumb.jpg',
          'https://baotanghochiminh.vn/pic/Product/DSC048_637244957367810857_HasThumb_Thumb.jpg',
        ],
        narrative:
          'Ngày 19/12/1946, Chủ tịch Hồ Chí Minh ra Lời kêu gọi Toàn quốc kháng chiến và cùng Trung ương Đảng trở lại căn cứ địa Việt Bắc lãnh đạo 9 năm kháng chiến trường kỳ, toàn dân, toàn diện. Giữa núi rừng gian khổ, Bác vẫn giữ phong thái ung dung, giản dị, viết tác phẩm “Sửa đổi lối làm việc” (1947) và “Đời sống mới”.',
        historicalFacts: [
          'Tháng 10/1947: Bác viết tác phẩm kinh điển “Sửa đổi lối làm việc” với bút danh X.Y.Z.',
          'Tháng 6/1948: Ra Lời kêu gọi Thi đua ái quốc — mở đầu phong trào thi đua rộng khắp cả nước.',
        ],
        quoteOrLesson: '“Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.534, NXB CTQG Sự thật, 2011.',
        inventoryCode: 'KGVH-P3-01',
        material: 'Ảnh tư liệu Chủ tịch Hồ Chí Minh tại Chiến khu Việt Bắc',
      },
      {
        id: 'r3-w2-hop-trung-uong-viet-bac',
        kind: 'ZONE',
        badge: 'Lãnh đạo Tập thể · ATK',
        title: 'Bác Hồ cùng các đồng chí Lãnh đạo Đảng họp bàn việc nước tại Việt Bắc',
        period: '1947 – 1953 · Chiến khu Việt Bắc',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/316_636866979331984567_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
        narrative:
          'Dưới mái lán nứa đơn sơ giữa rừng Việt Bắc, Chủ tịch Hồ Chí Minh cùng các đồng chí Trường Chinh, Phạm Văn Đồng, Võ Nguyên Giáp thường xuyên họp bàn chiến lược quân sự, ngoại giao và xây dựng hậu phương — mẫu mực của nguyên tắc tập trung dân chủ và đoàn kết nhất trí.',
        historicalFacts: [
          'Năm 1950: Bác trực tiếp ra mặt trận Biên giới Thu – Đông 1950, mở thông biên giới và kết nối quốc tế.',
          'Phong cách làm việc của Bác: lắng nghe dân chủ, bàn bạc kỹ lưỡng, quyết đoán và sâu sát thực tiễn.',
        ],
        quoteOrLesson: '“Cán bộ là cái gốc của mọi công việc. Muôn việc thành công hoặc thất bại, đều do cán bộ tốt hoặc kém.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.5, tr.273, NXB CTQG Sự thật, 2011.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P3-02',
        material: 'Ảnh tư liệu Chiến khu Việt Bắc · BTHCM',
      },
      {
        id: 'r3-w3-dai-hoi-2',
        kind: 'ZONE',
        badge: 'Đại hội II · 02/1951',
        title: 'Chủ tịch Hồ Chí Minh tại Đại hội đại biểu toàn quốc lần thứ II của Đảng',
        period: '11 – 19/02/1951 · Chiêm Hóa, Tuyên Quang',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/316_636866979341755126_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
        narrative:
          'Đại hội lần thứ II của Đảng (tháng 2/1951) là Đại hội đầu tiên tổ chức trong nước, quyết định đưa Đảng ra hoạt động công khai với tên gọi Đảng Lao động Việt Nam. Báo cáo Chính trị do Chủ tịch Hồ Chí Minh trình bày đã tổng kết sâu sắc đường lối kháng chiến và kiến quốc.',
        historicalFacts: [
          'Đại hội bầu đồng chí Hồ Chí Minh làm Chủ tịch Đảng và đồng chí Trường Chinh làm Tổng Bí thư.',
          'Đề ra nhiệm vụ trọng tâm đưa cuộc kháng chiến chống thực dân Pháp đi đến thắng lợi hoàn toàn.',
        ],
        quoteOrLesson: '“Đảng Lao động Việt Nam sẽ là một Đảng to lớn, mạnh mẽ, chắc chắn, trong sạch, cách mạng triệt để.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.7, tr.41, NXB CTQG Sự thật, 2011.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P3-03',
        material: 'Ảnh tư liệu Đại hội II · Bảo tàng Hồ Chí Minh',
      },
      {
        id: 'r3-w4-dien-bien-phu',
        kind: 'ZONE',
        badge: 'Lừng lẫy Năm châu · 1954',
        title: 'Chủ tịch Hồ Chí Minh duyệt phương án Chiến dịch Điện Biên Phủ',
        period: '12/1953 – 07/5/1954 · Tỉn Keo – Điện Biên Phủ',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/316_636866979353635805_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
        narrative:
          'Ngày 06/12/1953 tại lán Tỉn Keo (ATK Định Hóa), Chủ tịch Hồ Chí Minh chủ trì họp Bộ Chính trị thông qua quyết tâm mở Chiến dịch Điện Biên Phủ và giao quyền quyết định cho Đại tướng Võ Nguyên Giáp với lời dặn lịch sử: “Trận này rất quan trọng, phải đánh cho thắng. Chắc thắng mới đánh, không chắc thắng không đánh”.',
        historicalFacts: [
          'Sau 56 ngày đêm “khoét núi, ngủ hầm, mưa dầm, cơm vắt”, 17h30 ngày 07/5/1954 lá cờ Quyết chiến Quyết thắng tung bay trên hầm Đờ Cát.',
          'Chiến thắng Điện Biên Phủ “lừng lẫy năm châu, chấn động địa cầu”, mở đầu sự sụp đổ của chủ nghĩa thực dân cũ.',
        ],
        quoteOrLesson: '“Chắc thắng mới đánh, không chắc thắng không đánh.”',
        citation: 'Bảo tàng Hồ Chí Minh — Tư liệu Chiến dịch Điện Biên Phủ 1954.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P3-04',
        material: 'Ảnh tư liệu Bộ Chính trị 1953 · BTHCM',
      },
      {
        id: 'r3-w5-tat-nuoc-chong-han',
        kind: 'ZONE',
        badge: 'Gần dân · Trọng dân · 1958',
        title: 'Bác Hồ xắn quần tát nước chống hạn cùng bà con nông dân',
        period: '12/01/1958 · Cánh đồng Quai Chảo, Hà Đông',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/315_636866976367785024_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/relic_nha_san.jpg',
        narrative:
          'Bức ảnh xúc động ghi lại cảnh Chủ tịch nước xắn cao ống quần, đi chân đất xuống ruộng cùng nông dân xã Đại Thanh tát nước gầu sòng chống hạn. Hình ảnh ấy trở thành biểu tượng vĩnh cửu của phong cách lãnh đạo “trọng dân, gần dân, học dân và có trách nhiệm với nhân dân”.',
        historicalFacts: [
          'Bác thường xuyên đi cơ sở không báo trước để nghe trực tiếp tâm tư, đời sống thực của người dân.',
          'Lời dạy “Dân vận khéo thì việc gì cũng thành công” được Bác thực hành bằng chính cuộc đời mình.',
        ],
        quoteOrLesson: '“Việc gì có lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.65, NXB CTQG Sự thật, 2011.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P3-05',
        material: 'Ảnh tư liệu Bác Hồ đi cơ sở 1958 · BTHCM',
      },
      {
        id: 'r3-w6-nha-san-phu-chu-tich',
        kind: 'ZONE',
        badge: 'Phong cách Giản dị · 1958–1969',
        title: 'Ngôi Nhà sàn gỗ Phủ Chủ tịch — Tấm gương Cần, Kiệm, Liêm, Chính',
        period: '1958 – 1969 · Khu di tích Phủ Chủ tịch',
        imageUrl: '/assets/hcm-space/relic_nha_san.jpg',
        narrative:
          'Từ chối ở trong tòa Phủ Toàn quyền nguy nga, Bác Hồ đề nghị dựng một ngôi nhà sàn gỗ nhỏ bên ao cá, gần gũi với thiên nhiên và ký ức Việt Bắc. Suốt 11 năm cuối đời, Bác sống, làm việc, tiếp đón bạn bè quốc tế và chăm lo cho miền Nam ruột thịt ngay tại ngôi nhà sàn đơn sơ ấy.',
        historicalFacts: [
          'Tầng dưới để họp Bộ Chính trị và đón tiếp các cháu thiếu nhi; tầng trên gồm 2 phòng nhỏ làm việc và nghỉ ngơi.',
          'Đồ dùng sinh hoạt của Bác vô cùng thanh bạch: áo kaki, đôi dép cao su, chiếc đồng hồ quả quýt, chiếc đài bán dẫn.',
        ],
        quoteOrLesson: '“Nhà gác đơn sơ một góc vườn / Gỗ thường mộc mạc chẳng mùi sơn / Giường mây chiếu cói đơn chăn gối / Tủ nhỏ vừa treo mấy áo sờn.” (Tố Hữu)',
        citation: 'Khu di tích Chủ tịch Hồ Chí Minh tại Phủ Chủ tịch.',
        inventoryCode: 'KGVH-P3-06',
        material: 'Ảnh Di tích Quốc gia Đặc biệt Phủ Chủ tịch',
      },
      {
        id: 'r3-w7-thu-but-di-chuc',
        kind: 'ZONE',
        badge: 'Bảo vật Quốc gia · 1965–1969',
        title: 'Thủ bút Bản Di chúc Thiêng liêng của Chủ tịch Hồ Chí Minh',
        period: '1965 – 1969 · Phủ Chủ tịch, Hà Nội',
        imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
        galleryImages: [
          'https://baotanghochiminh.vn/pic/Product/166_636844388958126768_HasThumb_Thumb.jpg',
          'https://baotanghochiminh.vn/pic/Product/IMG_6978-_636935318690174983_HasThumb_Thumb.JPG',
        ],
        narrative:
          'Từ tháng 5/1965 đến tháng 5/1969, hằng năm vào dịp sinh nhật mình, Bác dành những giờ phút tĩnh lặng nhất tại Nhà sàn để viết, bổ sung và sửa từng dòng chữ trong Bản Di chúc. Tác phẩm tuy ngắn gọn nhưng là cương lĩnh lịch sử về xây dựng Đảng cầm quyền, bồi dưỡng thế hệ cách mạng cho đời sau và chăm lo đời sống nhân dân.',
        historicalFacts: [
          'Được công nhận là Bảo vật Quốc gia (đợt 1, năm 2012).',
          'Điều Bác căn dặn đầu tiên là về Đảng: “giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình”.',
        ],
        quoteOrLesson: '“Điều mong muốn cuối cùng của tôi là: Toàn Đảng, toàn dân ta đoàn kết phấn đấu, xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ và giàu mạnh.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.624, NXB CTQG Sự thật, 2011.',
        inventoryCode: 'BTHCM-P3-07',
        material: 'Thủ bút Bảo vật Quốc gia — Di chúc 1965–1969',
      },
      {
        id: 'r3-w8-dai-thang-1975',
        kind: 'ZONE',
        badge: 'Đại thắng 30/4/1975',
        title: 'Chiến dịch Hồ Chí Minh toàn thắng & Bức ảnh “Mẹ con ngày gặp mặt”',
        period: '30/4/1975 · Thống nhất Non sông',
        imageUrl: 'https://baotanghochiminh.vn/pic/Customer/me-con-ng_639204872483241608_HasThumb_Thumb.png',
        fallbackImageUrl: '/assets/hcm-space/banner-hoctap.png',
        narrative:
          'Thực hiện trọn vẹn Di chúc thiêng liêng của Bác, Chiến dịch Hồ Chí Minh lịch sử mùa Xuân 1975 đã giải phóng hoàn toàn miền Nam, thu non sông về một mối. Khoảnh khắc người chiến sĩ tù Côn Đảo trở về ôm chầm lấy mẹ già trong bức ảnh “Mẹ con ngày gặp mặt” đã đi vào lịch sử như biểu tượng bất diệt của hòa bình.',
        historicalFacts: [
          '11h30 ngày 30/4/1975: Lá cờ giải phóng tung bay trên nóc Dinh Độc Lập; tại Thủ Dầu Một, quân dân ta giải phóng hoàn toàn tỉnh lỵ trong ngày 30/4.',
          'Năm 1976, Quốc hội khóa VI chính thức đặt tên Thành phố Sài Gòn – Gia Định là Thành phố Hồ Chí Minh.',
        ],
        quoteOrLesson: '“Bắc Nam sum họp, xuân nào vui hơn!”',
        citation: 'Bảo tàng Hồ Chí Minh — Sưu tập ảnh Đại thắng Mùa Xuân 1975.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-buc-anh-me-con-ngay-gap-mat.htm',
        inventoryCode: 'BTHCM-P3-08',
        material: 'Ảnh báo chí tư liệu lịch sử · BTHCM',
      },
    ],
    vitrineArtifacts: [
      ...pickArtifacts(['art_st_09']),
      {
        id: 'r3-v2-but-tich-paris-1946',
        kind: 'ARTIFACT',
        badge: 'Tư liệu BTHCM · Ngoại giao',
        title: 'Triển lãm Ngoại giao & Tình Hữu nghị Đặc biệt Thời đại Hồ Chí Minh',
        period: '1946 – 1969 · Bảo tàng Hồ Chí Minh',
        imageUrl: 'https://baotanghochiminh.vn/pic/Product/DSC674_637152371440029662_HasThumb_Thumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
        narrative:
          'Trong chuyến thăm chính thức nước Pháp với tư cách Thượng khách của Chính phủ Pháp năm 1946, Chủ tịch Hồ Chí Minh đã ghi bút tích và ký tên vào trang Sổ vàng Tòa Thị chính Paris — thể hiện bản lĩnh ngoại giao đĩnh đạc, thiện chí hòa bình và quyết tâm bảo vệ độc lập dân tộc.',
        historicalFacts: [
          'Ngày 04/7/1946: Chủ tịch Hồ Chí Minh dự tiệc chiêu đãi trọng thể tại Tòa Thị chính Paris.',
          'Hiện vật kể chuyện chính thức của Bảo tàng Hồ Chí Minh (baotanghochiminh.vn).',
        ],
        quoteOrLesson: 'Ngoại giao Hồ Chí Minh: “Dĩ bất biến, ứng vạn biến” — mềm dẻo sách lược, kiên định độc lập chủ quyền.',
        citation: 'Bảo tàng Hồ Chí Minh — Hiện vật kể chuyện.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-tai-lieu-but-tich-chu-ky-cua-chu-tich-ho-chi-minh-trong-trang-so-vang-cua-toa-thi-chinh-tai-thanh-pho-paris-ngay-4-7-1946.htm',
        inventoryCode: 'BTHCM-HV-PARIS46',
        material: 'Tài liệu bút tích lịch sử · Lưu trữ BTHCM',
      },
      {
        id: 'r3-v3-bao-cuu-quoc',
        kind: 'ARTIFACT',
        badge: 'Hiện vật BTHCM · 1960',
        title: 'Bài thơ Mừng nước Việt Nam Dân chủ Cộng hòa 15 tuổi (1960)',
        period: '02/9/1960 · Bảo tàng Hồ Chí Minh',
        imageUrl: 'https://baotanghochiminh.vn/pic/Customer/1_639110870546655705_HasThumb_Thumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
        narrative:
          'Báo Cứu Quốc là cơ quan ngôn luận của Tổng bộ Việt Minh, nơi đăng tải nhiều bài viết, thư kêu gọi và thơ chúc Tết nổi tiếng của Chủ tịch Hồ Chí Minh cổ vũ toàn dân đoàn kết kháng chiến kiến quốc.',
        historicalFacts: [
          'Ra số đầu tiên ngày 25/01/1942 trong điều kiện bí mật, góp phần quyết định vào thắng lợi Cách mạng Tháng Tám và kháng chiến chống Pháp.',
        ],
        quoteOrLesson: '“Cán bộ báo chí cũng là chiến sĩ cách mạng. Cây bút, trang giấy là vũ khí sắc bén của họ.”',
        citation: 'Bảo tàng Hồ Chí Minh — Hiện vật kể chuyện.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-bao-cuu-quoc.htm',
        inventoryCode: 'BTHCM-HV-CUUQUOC',
        material: 'Hiện vật báo chí cách mạng gốc · BTHCM',
      },
      {
        id: 'r3-v4-sach-doc-lap-1968',
        kind: 'ARTIFACT',
        badge: 'Hiện vật BTHCM · 1968',
        title: 'Ấn phẩm “Không có gì quý hơn độc lập, tự do” (Xuất bản năm 1968)',
        period: '1968 · Kháng chiến chống Mỹ cứu nước',
        imageUrl: 'https://baotanghochiminh.vn/pic/Customer/1_639112417509303331_HasThumb_Thumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/banner-hoctap.png',
        narrative:
          'Cuốn sách tập hợp những lời kêu gọi, bài viết bất hủ của Chủ tịch Hồ Chí Minh khẳng định chân lý thời đại “Không có gì quý hơn độc lập, tự do”, được in và truyền tay khắp các chiến trường miền Nam.',
        historicalFacts: [
          'Xuất bản năm 1968 giữa cao trào Tổng tiến công và nổi dậy Xuân Mậu Thân.',
        ],
        quoteOrLesson: '“Không có gì quý hơn độc lập, tự do.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.131 & Bảo tàng Hồ Chí Minh.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-sach-khong-co-gi-quy-hon-doc-lap-tu-do-nam-1968.htm',
        inventoryCode: 'BTHCM-HV-DLTD68',
        material: 'Sách tư liệu lịch sử gốc · BTHCM',
      },
    ],
  },

  // ================= PHÒNG 4: TƯ TƯỞNG, ĐẠO ĐỨC & 6 CHUYÊN ĐỀ QUỐC GIA BTHCM =================
  {
    id: 'room-4-tu-tuong-chuyen-de',
    roomNumber: 4,
    shortName: 'Phòng 4 · Tư Tưởng & BTHCM',
    title: 'Phòng Tư Tưởng, Đạo Đức, Phong Cách & 6 Triển Lãm Chuyên Đề BTHCM',
    period: 'Giá trị Thời đại',
    motto: '“CẦN · KIỆM · LIÊM · CHÍNH · CHÍ CÔNG VÔ TƯ”',
    subtitle: 'Trưng bày trọn bộ 6 Chuyên đề Quốc gia từ baotanghochiminh.vn · Bác với Thiếu nhi & Nhân dân · Quy định 144-QĐ/TW',
    palette: {
      wallHex: 0xf4f6f4,
      dadoHex: 0x134e4a,
      carpetHex: 0x7c1d2c,
      ceilingHex: 0xedf2ef,
      atriumHex: 0x115e59,
      accentHex: 0xd99b26,
    },
    atriumImageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/315_636866976422688165_HasThumb.jpg',
    wallExhibits: [
      ...BTHCM_THEMATIC_EXHIBITIONS.slice(0, 6).map((cd, i) => ({
        id: `r4-${cd.id}`,
        kind: 'ZONE' as const,
        badge: `Chuyên đề BTHCM #${i + 1}`,
        title: cd.title,
        period: 'Triển lãm Chuyên đề Quốc gia · baotanghochiminh.vn',
        imageUrl: cd.imageUrl,
        fallbackImageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
        narrative: `${cd.summary}\n\nTrưng bày chuyên đề được tuyển chọn và đồng bộ trực tiếp từ hệ thống trưng bày chuyên đề chính thức của Bảo tàng Hồ Chí Minh (Trung ương), phục vụ nghiên cứu, sinh hoạt chuyên đề chi bộ và học tập suốt đời tại cơ sở.`,
        historicalFacts: [
          `Nguồn xác thực trực tiếp: Bảo tàng Hồ Chí Minh (baotanghochiminh.vn).`,
          `Liên hệ thực hành: Vận dụng vào Quy định 144-QĐ/TW và Chỉ thị 07-CT/TW tại Phường Thủ Dầu Một.`,
        ],
        quoteOrLesson:
          '“Học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh phải trở thành nhu cầu văn hóa tự thân của mỗi cán bộ, đảng viên và người dân.”',
        citation: 'Bảo tàng Hồ Chí Minh — Trưng bày Chuyên đề Quốc gia.',
        officialUrl: cd.officialUrl,
        inventoryCode: `BTHCM-CD-0${i + 1}`,
        material: 'Tư liệu Triển lãm Chuyên đề Quốc gia · BTHCM',
        repository: 'Bảo tàng Hồ Chí Minh (baotanghochiminh.vn)',
      })),
      {
        id: 'r4-w7-thieu-nhi-thu-do',
        kind: 'ZONE',
        badge: 'Bác Hồ với Thiếu nhi',
        title: 'Bác Hồ quàng khăn đỏ cho thiếu nhi — Tình thương yêu bao la với thế hệ măng non',
        period: '1954 – 1969 · Phủ Chủ tịch',
        imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/315_636866976422688165_HasThumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/bac-ho-thieu-nhi-khan-quang.jpg',
        narrative:
          'Dù bận trăm công nghìn việc của đất nước, Bác Hồ vẫn luôn dành tình thương yêu đặc biệt cho các cháu thiếu niên, nhi đồng. Năm điều Bác Hồ dạy thiếu niên nhi đồng (1961) đã trở thành kim chỉ nam giáo dục đạo đức, bồi đắp nhân cách cho hàng triệu thế hệ học sinh Việt Nam.',
        historicalFacts: [
          'Ngày 15/5/1961: Nhân kỷ niệm 20 năm thành lập Đội Thiếu niên Tiền phong, Bác gửi thư nêu 5 điều Bác Hồ dạy.',
          'Thư gửi học sinh ngày khai trường đầu tiên (9/1945) đặt trọn niềm tin đưa non sông Việt Nam sánh vai cường quốc năm châu.',
        ],
        quoteOrLesson: '“Non sông Việt Nam có trở nên tươi đẹp hay không... chính là nhờ một phần lớn ở công học tập của các em.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.35, NXB CTQG Sự thật, 2011.',
        officialUrl: 'https://baotanghochiminh.vn/trung-bay-thuong-xuyen.htm',
        inventoryCode: 'BTHCM-P4-07',
        material: 'Ảnh tư liệu Bác Hồ với Thiếu nhi · BTHCM',
      },
      {
        id: 'r4-w8-tham-gia-dinh-ngheo',
        kind: 'ZONE',
        badge: 'Nhân văn Hồ Chí Minh',
        title: 'Bác Hồ thăm gia đình người lao động nghèo đêm Giao thừa Tết Nhâm Dần',
        period: 'Đêm Giao thừa 1962 · Ngõ Lý Thái Tổ, Hà Nội',
        imageUrl: '/assets/hcm-space/bac-tham-gia-dinh-ngheo-dem-giao-thua.jpg',
        galleryImages: [
          'https://baotanghochiminh.vn/pic/Product/DSC680_637152377819825847_HasThumb_Thumb.jpg',
          'https://baotanghochiminh.vn/pic/Product/DSC403_637365420259750710_HasThumb_Thumb.jpg',
        ],
        narrative:
          'Đêm Giao thừa Tết Nhâm Dần 1962, Bác Hồ bất ngờ đến thăm gia đình chị Nguyễn Thị Tín — một phụ nữ lao động nghèo gánh nước thuê nuôi con nhỏ trong con ngõ hẹp ở Hà Nội. Câu chuyện làm lay động trái tim hàng triệu người dân về tấm lòng vị lãnh tụ luôn nghĩ tới những phận đời khó khăn nhất trước tiên.',
        historicalFacts: [
          'Bác căn dặn cán bộ thành phố: “Đảng và Chính phủ phải hết sức chăm lo đời sống cho những người lao động nghèo như mẹ con chị Tín”.',
          'Trực tiếp truyền cảm hứng cho các mô hình “Bếp cơm nghĩa tình 0 đồng” và chăm lo an sinh xã hội tại Phường Thủ Dầu Một.',
        ],
        quoteOrLesson: '“Tôi chỉ có một sự ham muốn, ham muốn tột bậc, là làm sao cho nước ta được hoàn toàn độc lập, dân ta được hoàn toàn tự do, đồng bào ai cũng có cơm ăn áo mặc, ai cũng được học hành.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.187, NXB CTQG Sự thật, 2011.',
        inventoryCode: 'KGVH-P4-08',
        material: 'Ảnh tư liệu lịch sử đêm Giao thừa 1962',
      },
    ],
    vitrineArtifacts: [
      ...pickArtifacts(['art_st_08', 'art_st_10', 'art_st_12']),
      {
        id: 'r4-v4-phu-dieu-lenin-1962',
        kind: 'ARTIFACT',
        badge: 'Tặng phẩm Quốc tế · 11/1962',
        title: 'Phù điêu Lênin — Tặng phẩm Đoàn Đại biểu Quốc hội Liên Xô tặng Bác Hồ',
        period: 'Tháng 11/1962 · Hà Nội',
        imageUrl: 'https://baotanghochiminh.vn/pic/Customer/Phu-dieu-_639125327666696608_HasThumb_Thumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/quoc-te.jpg',
        narrative:
          'Bức phù điêu chân dung V.I. Lênin do Đoàn đại biểu Quốc hội Liên Xô trân trọng trao tặng Chủ tịch Hồ Chí Minh tháng 11/1962 — minh chứng sinh động cho tình đoàn kết hữu nghị quốc tế sâu nặng và lòng kính trọng của bạn bè năm châu đối với Bác.',
        historicalFacts: [
          'Hiện vật thuộc bộ sưu tập Tặng phẩm Quốc tế tại Bảo tàng Hồ Chí Minh.',
        ],
        quoteOrLesson: 'Kết hợp sức mạnh dân tộc với sức mạnh thời đại — tư tưởng đối ngoại rộng mở của Chủ tịch Hồ Chí Minh.',
        citation: 'Bảo tàng Hồ Chí Minh — Hiện vật kể chuyện.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-phu-dieu-lenin-cua-doan-dai-bieu-quoc-hoi-lien-xo-tang-chu-tich-ho-chi-minh-thang-11-1962.htm',
        inventoryCode: 'BTHCM-HV-PD1962',
        material: 'Phù điêu nghệ thuật tặng phẩm ngoại giao · BTHCM',
      },
    ],
  },

  // ================= PHÒNG 5: DẤU ẤN ĐẤT THỦ — PHƯỜNG THỦ DẦU MỘT =================
  {
    id: 'room-5-dat-thu-hom-nay',
    roomNumber: 5,
    shortName: 'Phòng 5 · Đất Thủ Hôm Nay',
    title: 'Phòng Dấu Ấn Cụ Phó Bảng Nguyễn Sinh Sắc & Di Sản Phường Thủ Dầu Một',
    period: '1923 – Hôm nay',
    motto: '“THẤM SÂU: TRI → TÌNH → HÀNH · THỰC HÀNH CHỈ THỊ 07-CT/TW”',
    subtitle: 'Nhà Truyền Thống · Nhà việc Phú Cường · Chùa Hội Khánh · Nhà Tù Phú Lợi · Chi bộ Lò Chén · Đường sách & Khu phố Văn minh',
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
      makeLocalSiteExhibit(
        'site-nhotruyenthong',
        'Trung tâm Di sản Đất Thủ',
        '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
        ['Khởi nghĩa giành chính quyền sáng 25/8/1945 và ngày toàn thắng 30/4/1975.', 'Không gian Tưởng niệm Bác Hồ kết nối số hóa 3D của phường.']
      ),
      {
        id: 'r5-w2-nha-viec-chinh-dien',
        kind: 'ZONE',
        badge: 'Chứng tích 1945 · Phú Cường',
        title: 'Mặt tiền Nhà việc Phú Cường — Nơi hội tụ phong trào Cách mạng Tháng Tám',
        period: 'Thế kỷ XIX – 1945 · Bến Bạch Đằng',
        imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
        narrative:
          'Nhà việc làng Phú Cường là thiết chế hành chính – văn hóa cổ ven sông Sài Gòn, nơi chứng kiến hàng vạn quần chúng Đất Thủ mang cờ đỏ sao vàng kéo về giành chính quyền thắng lợi sáng 25/8/1945, mở ra kỷ nguyên mới cho vùng đất Thủ Dầu Một.',
        historicalFacts: [
          'Kiến trúc truyền thống Nam Bộ mái ngói âm dương, cột gỗ quý, hướng ra dòng sông Sài Gòn.',
          'Là tiền thân và nền móng lịch sử của Nhà Truyền Thống Thủ Dầu Một ngày nay.',
        ],
        quoteOrLesson: 'Giữ gìn chứng tích lịch sử địa phương là giữ gìn cội rễ tự hào cho thế hệ trẻ hôm nay.',
        citation: 'Lịch sử Đảng bộ TP. Thủ Dầu Một (1930–2025).',
        inventoryCode: 'TDM-P5-02',
        material: 'Ảnh kiến trúc di sản mặt tiền Nhà việc Phú Cường',
      },
      {
        id: 'r5-w3-nha-viec-goc',
        kind: 'ZONE',
        badge: 'Ký ức Đô thị Đất Thủ',
        title: 'Góc kiến trúc xưa & Không gian ký ức Nhà Làng Phú Cường',
        period: 'Di sản Kiến trúc Nam Bộ',
        imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
        narrative:
          'Những đường nét kiến trúc mộc mạc cùng hàng cây cổ thụ ven bến Bạch Đằng lưu giữ trọn vẹn ký ức lịch sử hơn 150 năm hình thành và phát triển của đô thị trung tâm Thủ Dầu Một — nay là trung tâm văn hóa gắn với Không gian Văn hóa Hồ Chí Minh.',
        historicalFacts: [
          'Khuôn viên gắn liền với tuyến đi bộ di sản Bạch Đằng và Chợ Thủ 1935.',
          'Thường xuyên tổ chức lễ kết nạp Đảng, kết nạp Đoàn và hội thi tìm hiểu lịch sử địa phương.',
        ],
        quoteOrLesson: '“Dân ta phải biết sử ta — Hiểu lịch sử quê hương để thêm yêu và có trách nhiệm với địa phương.”',
        citation: 'Ban Tuyên giáo Đảng ủy Phường Thủ Dầu Một.',
        inventoryCode: 'TDM-P5-03',
        material: 'Ảnh tư liệu kiến trúc địa phương',
      },
      makeLocalSiteExhibit(
        'site-chuahoikhanh',
        'Di tích Quốc gia · 1923–1926',
        '/assets/hcm-space/bao-tang-tdt.jpg',
        ['Nơi Cụ Phó bảng Nguyễn Sinh Sắc (thân sinh Bác Hồ) lưu trú, dạy học và bốc thuốc chữa bệnh cho dân nghèo (1923–1926).', 'Cùng Hòa thượng Thích Từ Văn sáng lập Hội Danh dự yêu nước.']
      ),
      makeLocalSiteExhibit(
        'site-nhatuphuloi',
        'Di tích Lịch sử Quốc gia',
        '/assets/hcm-space/card-cuoc-doi.jpg',
        ['Ghi dấu khí phách bất khuất của hàng ngàn chiến sĩ cách mạng (1957–1964) và sự kiện Phú Lợi 01/12/1958.', 'Tượng đài “Căm thù Phú Lợi” là địa chỉ đỏ giáo dục truyền thống hàng đầu.']
      ),
      makeLocalSiteExhibit(
        'site-lochen',
        'Cái nôi Chi bộ Đảng Đất Thủ',
        '/assets/hcm-space/card-tac-pham.jpg',
        ['Nơi giác ngộ giai cấp công nhân thợ gốm và thành lập chi bộ Đảng sớm nhất tại Thủ Dầu Một thập niên 1930.', 'Gắn kết truyền thống làng nghề gốm sứ với xây dựng Chi bộ 4 tốt.']
      ),
      {
        id: 'r5-w7-duong-sach-dat-thu',
        kind: 'ZONE',
        badge: 'Văn hóa Đọc & Học tập Suốt đời',
        title: 'Đường sách & Tủ sách Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một',
        period: '2025 – Hôm nay',
        imageUrl: '/assets/hcm-space/duong-sach.jpg',
        narrative:
          'Lan tỏa tinh thần “Học hỏi là một việc phải tiếp tục suốt đời” của Bác Hồ, Phường Thủ Dầu Một xây dựng hệ thống tủ sách cộng đồng, không gian đọc mở kết hợp mã QR tra cứu 15 tập Hồ Chí Minh Toàn tập và sách nói AI tại khu phố, trường học.',
        historicalFacts: [
          'Kết nối trực tuyến với Tủ sách số Hồ Chí Minh và 45 trích dẫn chuẩn nguồn NXB CTQG Sự thật.',
          'Phục vụ miễn phí cán bộ, học sinh và người dân mọi lứa tuổi.',
        ],
        quoteOrLesson: '“Bất luận làm công việc gì cũng cần phải đọc sách. Người mới học chữ cần đọc để không mù lại, người làm công an cần đọc để nắm tình hình...”',
        citation: 'Hồ Chí Minh: Toàn tập, t.10, tr.377, NXB CTQG Sự thật, 2011.',
        inventoryCode: 'TDM-P5-07',
        material: 'Ảnh Không gian Văn hóa Đọc Phường Thủ Dầu Một',
      },
      {
        id: 'r5-w8-khu-pho-van-minh',
        kind: 'ZONE',
        badge: 'Mô hình Cơ sở · An sinh',
        title: 'Khu phố Văn minh, Nghĩa tình & Phong trào “Người tốt – Việc tốt” Đất Thủ',
        period: 'Từ 01/7/2025 – Hôm nay',
        imageUrl: '/assets/hcm-space/khu-pho.jpg',
        narrative:
          'Học tập và làm theo Bác không nằm trên giấy mà hiện hữu trong từng tuyến hẻm xanh – sạch – đẹp, “Bếp cơm nghĩa tình 0 đồng” ven sông Bạch Đằng, đội hình Thanh niên “Bình dân học vụ số” và sự đồng thuận xây dựng đô thị văn minh của nhân dân các khu phố.',
        historicalFacts: [
          'Hơn 14.000 suất ăn nghĩa tình được lan tỏa qua mô hình an sinh cơ sở.',
          'Kết hợp đồng bộ 28 mô hình tiêu biểu liên đơn vị vào Bộ não Tri thức AI tư vấn cho phường.',
        ],
        quoteOrLesson: '“Mỗi người tốt, mỗi việc tốt là một bông hoa đẹp. Cả dân tộc ta là một rừng hoa đẹp.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.672, NXB CTQG Sự thật, 2011.',
        inventoryCode: 'TDM-P5-08',
        material: 'Ảnh hoạt động cộng đồng Phường Thủ Dầu Một',
      },
    ],
    vitrineArtifacts: [
      ...pickArtifacts(['art_st_11']),
      {
        id: 'r5-v2-phac-hoa-chan-dung',
        kind: 'ARTIFACT',
        badge: 'Chuyên đề Nghệ thuật BTHCM',
        title: '“Hồ Chí Minh — Những nét phác họa chân dung”',
        period: 'Sưu tập Mỹ thuật · Bảo tàng Hồ Chí Minh',
        imageUrl: 'https://baotanghochiminh.vn/pic/Product/DSC5080-L_636934265505976293_HasThumb_Thumb.JPG',
        fallbackImageUrl: '/assets/hcm-space/card-cuoc-doi.jpg',
        narrative:
          'Bộ sưu tập những tác phẩm ký họa, phác họa chân dung Chủ tịch Hồ Chí Minh qua góc nhìn của các nghệ sĩ trong nước và quốc tế — tôn vinh thần thái bình dị, trí tuệ và nhân hậu của Người.',
        historicalFacts: [
          'Trưng bày chuyên đề chính thức tại Bảo tàng Hồ Chí Minh (baotanghochiminh.vn).',
        ],
        quoteOrLesson: 'Nghệ thuật chân chính xuất phát từ lòng kính yêu Bác và tinh thần phục vụ nhân dân.',
        citation: 'Bảo tàng Hồ Chí Minh — Trưng bày Chuyên đề.',
        officialUrl: 'https://baotanghochiminh.vn/anh-trung-bay-chuyen-de-ho-chi-minh-nhung-net-phac-hoa-chan-dung.htm',
        inventoryCode: 'BTHCM-CD-PHACH',
        material: 'Ảnh triển lãm mỹ thuật chân dung · BTHCM',
      },
      {
        id: 'r5-v3-hop-son-mai-tang-bac',
        kind: 'ARTIFACT',
        badge: 'Hiện vật BTHCM · Mỹ nghệ Sơn mài',
        title: 'Hộp Sơn mài — Tặng phẩm Hữu nghị gửi Chủ tịch Hồ Chí Minh',
        period: 'Thập niên 1960 · Bảo tàng Hồ Chí Minh',
        imageUrl: 'https://baotanghochiminh.vn/pic/Customer/HOP-SON-M_639125319605735095_HasThumb_Thumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/card-tac-pham.jpg',
        narrative:
          'Tác phẩm hộp sơn mài tinh xảo trao tặng Chủ tịch Hồ Chí Minh — đồng thời tạo nhịp cầu văn hóa giàu ý nghĩa khi trưng bày tại Phòng Đất Thủ, quê hương của Làng nghề Sơn mài Tương Bình Hiệp nổi tiếng hàng trăm năm.',
        historicalFacts: [
          'Hiện vật trưng bày tại Bảo tàng Hồ Chí Minh; kết nối tinh hoa nghề thủ công mỹ nghệ truyền thống Đất Thủ.',
        ],
        quoteOrLesson: 'Trân trọng và phát huy tinh hoa làng nghề truyền thống trong xây dựng Không gian Văn hóa Hồ Chí Minh địa phương.',
        citation: 'Bảo tàng Hồ Chí Minh — Hiện vật kể chuyện.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-hop-son-mai-doan-thanh-nien-cong-san-lenin-lien-xo-sang-tham-viet-nam-tang-chu-tich-ho-chi-minh.htm',
        inventoryCode: 'BTHCM-HV-SONMAI',
        material: 'Hộp sơn mài mỹ nghệ · Bảo tàng Hồ Chí Minh',
      },
      makeLocalSiteExhibit(
        'site-khuluuniem-nguyensinhsac',
        'Kỷ vật & Lưu niệm Cụ Nguyễn Sinh Sắc',
        '/assets/hcm-space/ben-nha-rong-06.jpg',
        ['Điểm kết nối thiêng liêng giữa Đất Thủ với thân sinh Chủ tịch Hồ Chí Minh.'],
        'ARTIFACT'
      ),
    ],
  },
];

/**
 * PHÒNG 6: PHÒNG TRƯNG BÀY CHUYÊN ĐỀ ĐỘNG (ROTATING SPECIAL EXHIBITION HALL)
 * Chủ đề mặc định dùng 100% ảnh RIÊNG BIỆT (0 trùng lặp với 5 phòng chính -> 72/72 ảnh độc nhất!)
 * Cho phép chuyển đổi linh hoạt theo 5 dịp lễ & chuyên đề lớn trong năm
 */
export const ROOM_6_DYNAMIC_THEMES: Room6DynamicTheme[] = [
  {
    id: 'theme-19-05-phong-cach',
    shortLabel: '19/05 · Phong cách & Sáng tạo Số',
    occasion: 'Chuyên đề 19/05 & Thực hành Chỉ thị 07: Học Bác Sống Thanh Cao · Chuyển Đổi Số Vì Dân',
    room: {
      id: 'room-6-chuyen-de-19-05-ct07',
      roomNumber: 6,
      shortName: 'Phòng 6 · Chuyên Đề Động',
      title: 'Phòng Chuyên Đề Động: Phong Cách Sống Thanh Cao & Không Gian Văn Hóa Số',
      period: '19/05 & Chỉ thị 07-CT/TW',
      motto: '“MỖI NGƯỜI TỐT, MỖI VIỆC TỐT LÀ MỘT BÔNG HOA ĐẸP · 6 RÕ VÌ NHÂN DÂN”',
      subtitle: 'Bác đọc sách · Nếp sống Nhà sàn · Tết trồng cây · Thiếu nhi · Đối ngoại · Mô hình 3D & Chuyển đổi số',
      palette: {
        wallHex: 0xf3f7f4,
        dadoHex: 0x1e293b,
        carpetHex: 0x7c1d2c,
        ceilingHex: 0xeaf0f6,
        atriumHex: 0x0f172a,
        accentHex: 0xf59e0b,
      },
      atriumImageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
      wallExhibits: [
        {
          id: 'r6-w1-bac-doc-sach',
          kind: 'ZONE',
          badge: 'Học tập Suốt đời',
          title: 'Tấm gương tự học & đọc sách không ngừng nghỉ của Chủ tịch Hồ Chí Minh',
          period: 'Phong cách Trí tuệ Hồ Chí Minh',
          imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
          narrative:
            'Cả cuộc đời bận rộn việc nước, Bác Hồ vẫn duy trì thói quen đọc sách báo hằng ngày, tự học thông thạo nhiều ngoại ngữ để tiếp thu tinh hoa văn hóa nhân loại. Tấm gương tự học của Bác là nguồn cảm hứng trực tiếp cho phong trào “Bình dân học vụ số” hôm nay.',
          historicalFacts: [
            'Bác sử dụng thành thạo tiếng Pháp, Anh, Nga, Trung và nhiều ngôn ngữ dân tộc thiểu số.',
            'Hằng ngày Bác đều đánh dấu những bài báo về gương người tốt việc tốt để gửi tặng huy hiệu.',
          ],
          quoteOrLesson: '“Học hỏi là một việc phải tiếp tục suốt đời. Không ai có thể tự cho mình đã biết đủ rồi.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.10, tr.377, NXB CTQG Sự thật, 2011.',
          inventoryCode: 'KGVH-P6-01',
          material: 'Ảnh tư liệu phong cách học tập Hồ Chí Minh',
        },
        {
          id: 'r6-w2-nha-san-giandi',
          kind: 'ZONE',
          badge: 'Cần · Kiệm · Liêm · Chính',
          title: 'Nếp sống thanh cao, chan hòa cùng thiên nhiên bên Nhà sàn',
          period: '1958 – 1969 · Phủ Chủ tịch',
          imageUrl: '/assets/hcm-space/bac-ho-nha-san-giandi.jpg',
          narrative:
            'Không xa hoa, không kiểu cách, Bác Hồ chọn lối sống thanh đạm, tiết kiệm từng tờ giấy, từng phút thời gian, tự rèn luyện thể dục mỗi sáng và tự tay chăm sóc vườn cây — nêu gương sáng tuyệt đối về chuẩn mực đạo đức người lãnh đạo.',
          historicalFacts: [
            'Tiền đề trực tiếp của Quy định số 144-QĐ/TW về chuẩn mực đạo đức cách mạng của cán bộ, đảng viên.',
            'Mỗi chi bộ vận dụng qua tiêu chí chống lãng phí, thực hành tiết kiệm và nêu gương người đứng đầu.',
          ],
          quoteOrLesson: '“Cả đời tôi chỉ có một mục đích, là phấn đấu cho quyền lợi Tổ quốc, và hạnh phúc của quốc dân.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.272, NXB CTQG Sự thật, 2011.',
          inventoryCode: 'KGVH-P6-02',
          material: 'Ảnh tư liệu đời sống thường nhật của Bác Hồ',
        },
        {
          id: 'r6-w3-ghe-may-lam-viec',
          kind: 'ZONE',
          badge: 'Phong cách Làm việc Khoa học',
          title: 'Chiếc ghế mây vườn Phủ Chủ tịch — Suy tư sâu sắc, hành động quyết liệt',
          period: 'Phong cách Lãnh đạo Hồ Chí Minh',
          imageUrl: '/assets/hcm-space/bac-ho-wicker-chair.jpg',
          narrative:
            'Bên chiếc ghế mây mộc mạc ngoài vườn cây, Bác đọc báo cáo cơ sở, trả lời thư nhân dân và suy ngẫm những quyết sách trọng đại. Phong cách làm việc của Bác luôn rõ ràng, cụ thể, nói đi đôi với làm — đúng tinh thần phương châm “6 Rõ” của Chỉ thị 07-CT/TW.',
          historicalFacts: [
            'Bác yêu cầu viết ngắn gọn, dễ hiểu, tránh bệnh ba hoa, hình thức, giấy tờ.',
            '6 Rõ hôm nay: Rõ người · Rõ việc · Rõ thời gian · Rõ trách nhiệm · Rõ thẩm quyền · Rõ kết quả.',
          ],
          quoteOrLesson: '“Nói ít, nhưng làm cho nhiều; chủ trương một phần thì biện pháp phải mười phần.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.5, NXB CTQG Sự thật, 2011.',
          inventoryCode: 'KGVH-P6-03',
          material: 'Ảnh tư liệu Bác Hồ làm việc tại vườn Phủ Chủ tịch',
        },
        {
          id: 'r6-w4-tet-trong-cay',
          kind: 'ZONE',
          badge: 'Phát triển Xanh Bền vững',
          title: 'Tết Trồng cây (1959) — Tầm nhìn sinh thái đi trước thời đại',
          period: '28/11/1959 – Hôm nay',
          imageUrl: '/assets/hcm-space/bac-trong-cay-card.jpg',
          narrative:
            'Mùa xuân năm 1960, Bác Hồ trực tiếp trồng cây đa đầu tiên tại Công viên Thống Nhất, mở đầu phong trào Tết Trồng cây trở thành nét đẹp văn hóa dân tộc. Tầm nhìn bảo vệ môi trường xanh của Bác đang được nhân rộng qua các tuyến đường hoa, công viên ven sông của Phường Thủ Dầu Một.',
          historicalFacts: [
            'Bài viết “Tết trồng cây” đăng Báo Nhân Dân ngày 28/11/1959 với bút danh Trần Lực.',
            'Trồng cây gắn liền với “trồng người” — kiến tạo môi trường sống xanh, sạch, văn minh.',
          ],
          quoteOrLesson: '“Mùa xuân là Tết trồng cây, làm cho đất nước càng ngày càng xuân.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.12, tr.368, NXB CTQG Sự thật, 2011.',
          inventoryCode: 'KGVH-P6-04',
          material: 'Ảnh tư liệu Bác Hồ trồng cây',
        },
        {
          id: 'r6-w5-bac-phat-keo',
          kind: 'ZONE',
          badge: 'Trăm năm Trồng người',
          title: 'Bác Hồ chia quà cho thiếu nhi — Yêu thương, nâng niu mầm xanh đất nước',
          period: 'Giáo dục & Chăm lo Thế hệ trẻ',
          imageUrl: '/assets/hcm-space/bac-phat-keo-card.jpg',
          narrative:
            'Mỗi dịp Tết Trung thu, ngày Quốc tế Thiếu nhi 01/6 hay khi đi công tác địa phương, Bác đều ân cần hỏi thăm, chia kẹo cho các em nhỏ và nhắc nhở cán bộ phải chăm lo tốt trường học, sân chơi cho trẻ em.',
          historicalFacts: [
            'Bác đặt niềm tin đặc biệt vào thế hệ trẻ — chủ nhân tương lai của đất nước.',
            'Phường Thủ Dầu Một xây dựng Không gian Thiếu nhi số với truyện kể & huy hiệu Cháu ngoan Bác Hồ.',
          ],
          quoteOrLesson: '“Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.11, tr.528, NXB CTQG Sự thật, 2011.',
          inventoryCode: 'KGVH-P6-05',
          material: 'Ảnh tư liệu Bác Hồ với thiếu nhi',
        },
        {
          id: 'r6-w6-bac-voi-thieu-nhi',
          kind: 'ZONE',
          badge: '5 Điều Bác Hồ Dạy',
          title: 'Vòng tay ấm áp của Bác & Thế hệ Đội viên lớn lên dưới lá cờ Tổ quốc',
          period: '1961 – Hôm nay',
          imageUrl: '/assets/hcm-space/bac-voi-thieu-nhi-card.jpg',
          narrative:
            'Ánh mắt hiền từ và nụ cười rạng rỡ của Bác bên các cháu thiếu nhi đã trở thành biểu tượng văn hóa sâu sắc nhất trong ký ức mỗi người Việt Nam, thôi thúc thế hệ trẻ hôm nay ra sức học tập, rèn đức, luyện tài.',
          historicalFacts: [
            '5 điều Bác Hồ dạy được cụ thể hóa thành các thử thách học tập và trò chơi tương tác cho học sinh tiểu học, THCS.',
          ],
          quoteOrLesson: '“Yêu Tổ quốc, yêu đồng bào · Học tập tốt, lao động tốt · Đoàn kết tốt, kỷ luật tốt · Giữ gìn vệ sinh thật tốt · Khiêm tốn, thật thà, dũng cảm.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.13, tr.135, NXB CTQG Sự thật, 2011.',
          inventoryCode: 'KGVH-P6-06',
          material: 'Ảnh tư liệu Bác Hồ bên các cháu thiếu nhi',
        },
        {
          id: 'r6-w7-ngoai-giao-quoc-te',
          kind: 'ZONE',
          badge: 'Vinh danh UNESCO · 1987',
          title: 'Hồ Chí Minh — Anh hùng Giải phóng Dân tộc, Nhà Văn hóa Kiệt xuất',
          period: 'Nghị quyết 24C/18.6.5 UNESCO (1987)',
          imageUrl: '/assets/hcm-space/quoc-te.jpg',
          narrative:
            'Năm 1987, Tổ chức Giáo dục, Khoa học và Văn hóa Liên Hợp Quốc (UNESCO) đã thông qua Nghị quyết tôn vinh Chủ tịch Hồ Chí Minh là “Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam”, ghi nhận những đóng góp to lớn của Người cho hòa bình, văn hóa và hữu nghị giữa các dân tộc.',
          historicalFacts: [
            'Hàng chục tượng đài, quảng trường, đại lộ và trường học mang tên Hồ Chí Minh hiện hữu tại hơn 20 quốc gia trên thế giới.',
            'Tư tưởng ngoại giao “Dĩ bất biến, ứng vạn biến” tiếp tục dẫn dắt đường lối đối ngoại Việt Nam thời đại mới.',
          ],
          quoteOrLesson: '“Việt Nam sẵn sàng là bạn với tất cả các nước dân chủ và không gây thù oán với một ai.”',
          citation: 'Nghị quyết Đại hội đồng UNESCO khóa 24 (1987) & Hồ Chí Minh Toàn tập.',
          inventoryCode: 'KGVH-P6-07',
          material: 'Tư liệu Đối ngoại & Tôn vinh Quốc tế',
        },
        {
          id: 'r6-w8-mo-hinh-so-3d',
          kind: 'ZONE',
          badge: 'Đột phá Chuyển đổi số',
          title: 'Không gian Văn hóa Hồ Chí Minh Số 3D — Kết nối Di sản với Gen Z',
          period: '2025 – 2030 · Phường Thủ Dầu Một',
          imageUrl: '/assets/hcm-space/ueh-3d.jpg',
          narrative:
            'Kết hợp công nghệ WebGL 3D (6 phòng · 72 điểm tương tác), Trợ lý AI Thuyết minh song ngữ, Hộ chiếu Địa chỉ Đỏ GPS/QR và Bộ não 28 mô hình liên đơn vị, Cổng Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một biến việc học tập Bác trở nên trực quan, hấp dẫn và lan tỏa mạnh mẽ tới thế hệ trẻ.',
          historicalFacts: [
            'Tích hợp trực tiếp 6 Phòng 3D, 18 Địa chỉ Đỏ, 365 ngày Audio Podcast 60 giây và 45 trích dẫn Toàn tập.',
            'Đạt tiêu chuẩn hiện đại, sáng tạo và bản sắc địa phương trong triển khai Chỉ thị 07-CT/TW.',
          ],
          quoteOrLesson: '“Khoa học phải từ sản xuất mà ra và phải trở lại phục vụ quần chúng nhân dân.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.14, tr.140, NXB CTQG Sự thật, 2011.',
          inventoryCode: 'KGVH-P6-08',
          material: 'Không gian Trưng bày Số WebGL 3D · AI',
        },
      ],
      vitrineArtifacts: [
        {
          id: 'r6-v1-nha-san-di-chuc',
          kind: 'ARTIFACT',
          badge: 'Tư liệu Quý · BTHCM',
          title: 'Khoảnh khắc Bác ngồi viết Di chúc tại Nhà sàn (1965–1969)',
          period: '1965 – 1969 · Phủ Chủ tịch',
          imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/315_636866976409637418_HasThumb.jpg',
          fallbackImageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
          narrative: 'Tư liệu ảnh quý ghi lại hình ảnh Bác Hồ ngồi làm việc bên chiếc bàn nhỏ trên tầng hai Nhà sàn, tỉ mỉ chắt lọc từng lời căn dặn tâm huyết cho toàn Đảng, toàn dân trước lúc đi xa.',
          historicalFacts: ['Ảnh lưu trữ chính thức tại Bảo tàng Hồ Chí Minh (Album 315).'],
          quoteOrLesson: '“Mỗi đảng viên và cán bộ phải thật sự thấm nhuần đạo đức cách mạng, thật sự cần kiệm liêm chính, chí công vô tư.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.622.',
          inventoryCode: 'BTHCM-ALB-315A',
          material: 'Ảnh tư liệu gốc · Bảo tàng Hồ Chí Minh',
        },
        {
          id: 'r6-v2-khang-chien-1945-1954',
          kind: 'ARTIFACT',
          badge: 'Tư liệu Quý · BTHCM',
          title: 'Dấu ấn 9 năm Kháng chiến Chống Pháp thắng lợi (1945–1954)',
          period: '1945 – 1954 · Việt Bắc – Điện Biên Phủ',
          imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/316_636866979319163834_HasThumb.jpg',
          fallbackImageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
          narrative: 'Tổng hợp dấu ấn 9 năm trường kỳ kháng chiến của toàn dân tộc dưới ngọn cờ lãnh đạo của Đảng và Chủ tịch Hồ Chí Minh, kết thúc bằng chiến thắng lịch sử Điện Biên Phủ.',
          historicalFacts: ['Ảnh lưu trữ chính thức tại Bảo tàng Hồ Chí Minh (Album 316).'],
          quoteOrLesson: '“Chín năm làm một Điện Biên / Nên vành hoa đỏ, nên thiên sử vàng.”',
          citation: 'Bảo tàng Hồ Chí Minh — Sưu tập ảnh 1945–1954.',
          inventoryCode: 'BTHCM-ALB-316A',
          material: 'Ảnh tư liệu gốc · Bảo tàng Hồ Chí Minh',
        },
        {
          id: 'r6-v3-giai-phong-1930-1945',
          kind: 'ARTIFACT',
          badge: 'Tư liệu Quý · BTHCM',
          title: 'Hành trình Giải phóng Dân tộc 1930–1945 từ Pác Bó tới Ba Đình',
          period: '1930 – 1945',
          imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/317_636866983136552176_HasThumb.jpg',
          fallbackImageUrl: '/assets/hcm-space/relic_hang_pac_bo.jpg',
          narrative: 'Ghi dấu 15 năm đấu tranh kiên cường từ ngày thành lập Đảng 1930 đến cao trào Xô Viết Nghệ Tĩnh, Mặt trận Việt Minh và thắng lợi vĩ đại của Cách mạng Tháng Tám 1945.',
          historicalFacts: ['Ảnh lưu trữ chính thức tại Bảo tàng Hồ Chí Minh (Album 317).'],
          quoteOrLesson: '“Dù phải đốt cháy cả dãy Trường Sơn cũng phải kiên quyết giành cho được độc lập!”',
          citation: 'Bảo tàng Hồ Chí Minh — Sưu tập ảnh 1930–1945.',
          inventoryCode: 'BTHCM-ALB-317A',
          material: 'Ảnh tư liệu gốc · Bảo tàng Hồ Chí Minh',
        },
        {
          id: 'r6-v4-khong-gian-thieu-nhi',
          kind: 'ARTIFACT',
          badge: 'Góc Sáng tạo Đất Thủ',
          title: 'Không gian Văn hóa Hồ Chí Minh dành cho Thiếu nhi Phường Thủ Dầu Một',
          period: '2025 – Hôm nay',
          imageUrl: '/assets/hcm-space/khong-gian-thieu-nhi-wall-clean.jpg',
          fallbackImageUrl: '/assets/hcm-space/bac-voi-thieu-nhi-card.jpg',
          narrative: 'Không gian học tập trực quan, sinh động được thiết kế riêng cho học sinh tiểu học, THCS trên địa bàn Phường Thủ Dầu Một tìm hiểu 5 điều Bác Hồ dạy, truyện kể về Bác và các di tích quê hương.',
          historicalFacts: ['Triển khai đồng bộ tại các liên đội trường học trên địa bàn phường.'],
          quoteOrLesson: '“Tuổi nhỏ làm việc nhỏ, tùy theo sức của mình.”',
          citation: 'Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một.',
          inventoryCode: 'TDM-KIDS-3D',
          material: 'Không gian trưng bày trực quan & số hóa',
        },
      ],
    },
  },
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
      atriumImageUrl: '/assets/hcm-space/banner-hoctap.png',
      wallExhibits: [
        {
          id: 'r6-0302-w1',
          kind: 'ZONE',
          badge: 'Mốc son 03/02/1930',
          title: 'Hội nghị Hợp nhất Thành lập Đảng Cộng sản Việt Nam',
          period: '03/02/1930 · Hương Cảng',
          imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/318_636866984696981427_HasThumb.jpg',
          narrative: 'Bước ngoặt vĩ đại chấm dứt khủng hoảng đường lối cứu nước, mở ra kỷ nguyên độc lập dân tộc gắn liền chủ nghĩa xã hội.',
          historicalFacts: ['Thông qua Chánh cương vắn tắt và Sách lược vắn tắt do đồng chí Nguyễn Ái Quốc soạn thảo.'],
          quoteOrLesson: '“Đảng có vững cách mệnh mới thành công, cũng như người cầm lái có vững thuyền mới chạy.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.2, tr.289.',
        },
        {
          id: 'r6-0302-w2',
          kind: 'ZONE',
          badge: 'Di chúc về Đảng',
          title: 'Giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình',
          period: '1965 – 1969',
          imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
        galleryImages: [
          'https://baotanghochiminh.vn/pic/Product/166_636844388958126768_HasThumb_Thumb.jpg',
          'https://baotanghochiminh.vn/pic/Product/IMG_6978-_636935318690174983_HasThumb_Thumb.JPG',
        ],
          narrative: 'Điều căn dặn đầu tiên và sâu sắc nhất của Bác về xây dựng, chỉnh đốn Đảng cầm quyền luôn trong sạch, vững mạnh.',
          historicalFacts: ['Thực hành dân chủ rộng rãi, thường xuyên tự phê bình và phê bình có tình đồng chí thương yêu lẫn nhau.'],
          quoteOrLesson: '“Mỗi đảng viên tốt, mỗi chi bộ tốt là Đảng được mạnh thêm một phần.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.622.',
        },
        {
          id: 'r6-0302-w3',
          kind: 'ZONE',
          badge: 'Đại hội II · 1951',
          title: 'Đảng Lao động Việt Nam hoạt động công khai lãnh đạo kháng chiến',
          period: 'Tháng 2/1951 · Việt Bắc',
          imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/316_636866979341755126_HasThumb.jpg',
          narrative: 'Đại hội II đánh dấu sự trưởng thành vượt bậc của Đảng trong lãnh đạo toàn dân kháng chiến, kiến quốc.',
          quoteOrLesson: '“Đảng ta là đạo đức, là văn minh.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.12, tr.403.',
        },
        {
          id: 'r6-0302-w4',
          kind: 'ZONE',
          badge: 'Quy định 144-QĐ/TW',
          title: '5 Chuẩn mực Đạo đức Cách mạng & Chi bộ 4 Tốt tại Phường Thủ Dầu Một',
          period: '2025 – 2030',
          imageUrl: '/assets/hcm-space/banner-hoctap.png',
          narrative: 'Cụ thể hóa đạo đức Hồ Chí Minh vào đánh giá thực chất từng chi bộ khu phố, cơ quan, trường học.',
          quoteOrLesson: '“Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền.”',
          citation: 'Quy định số 144-QĐ/TW của Bộ Chính trị.',
        },
        makeLocalSiteExhibit('site-lochen', 'Chi bộ đầu tiên tại Đất Thủ', '/assets/hcm-space/card-tac-pham.jpg', ['Truyền thống lịch sử Đảng bộ Thủ Dầu Một từ thập niên 1930.']),
        makeLocalSiteExhibit('site-nhotruyenthong', 'Nhà Truyền thống Đảng bộ', '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg', ['Điểm sinh hoạt chuyên đề và kết nạp đảng viên mới.']),
        {
          id: 'r6-0302-w7',
          kind: 'ZONE',
          badge: 'Bình dân Học vụ Số',
          title: 'Đổi mới Sinh hoạt Chi bộ bằng Sổ tay Điện tử & Trợ lý AI',
          period: 'Chỉ thị 07-CT/TW',
          imageUrl: '/assets/hcm-space/ueh-3d.jpg',
          narrative: 'Ứng dụng Bộ khung 6 chuyên đề sinh hoạt chuẩn nguồn Toàn tập và Trợ lý AI ngay trên Cổng Không gian Văn hóa Hồ Chí Minh.',
          quoteOrLesson: '“Đổi mới hình thức sinh hoạt để Nghị quyết đi vào cuộc sống.”',
          citation: 'Đảng ủy Phường Thủ Dầu Một.',
        },
        {
          id: 'r6-0302-w8',
          kind: 'ZONE',
          badge: 'Dân vận Khéo',
          title: 'Đảng gắn bó máu thịt với Nhân dân các Khu phố Đất Thủ',
          period: 'Phường Thủ Dầu Một',
          imageUrl: '/assets/hcm-space/khu-pho.jpg',
          narrative: 'Lấy sự hài lòng, ấm no và đồng thuận của nhân dân làm thước đo cao nhất cho năng lực lãnh đạo của chi bộ cơ sở.',
          quoteOrLesson: '“Dân vận khéo thì việc gì cũng thành công.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.6, tr.234.',
        },
      ],
      vitrineArtifacts: pickArtifacts(['art_st_01', 'art_st_04', 'art_st_07', 'art_st_15']),
    },
  },
  {
    id: 'theme-30-04',
    shortLabel: '30/04 · Thống nhất Đất nước',
    occasion: 'Kỷ niệm Ngày Giải phóng miền Nam, Thống nhất đất nước (30/04)',
    room: {
      id: 'room-6-chuyen-de-30-04',
      roomNumber: 6,
      shortName: 'Phòng 6 · Chuyên Đề Động',
      title: 'Chuyên Đề 30/04: “Miền Nam Trong Trái Tim Tôi” & Đại Thắng Mùa Xuân 1975',
      period: '30/04/1975 – Hôm nay',
      motto: '“NƯỚC VIỆT NAM LÀ MỘT, DÂN TỘC VIỆT NAM LÀ MỘT”',
      subtitle: 'Tình cảm Bác với miền Nam · Khí phách Phú Lợi · Chiến dịch Hồ Chí Minh 30/4/1975 · TP.HCM Văn minh',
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
          badge: 'Chân lý Bất diệt',
          title: '“Sông có thể cạn, núi có thể mòn, song chân lý ấy không bao giờ thay đổi”',
          period: '1946 – 1975',
          imageUrl: '/assets/hcm-space/nha-rong.jpg',
          narrative: 'Tình cảm thiết tha của Bác dành cho đồng bào miền Nam ruột thịt là ngọn đuốc dẫn đường cho sự nghiệp thống nhất non sông.',
          quoteOrLesson: '“Hình ảnh miền Nam yêu quý luôn luôn ở trong trái tim tôi.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.13.',
        },
        {
          id: 'r6-3004-w2',
          kind: 'ZONE',
          badge: '30/04/1975',
          title: 'Bức ảnh “Mẹ con ngày gặp mặt” — Giá trị thiêng liêng của Hòa bình',
          period: '30/04/1975',
          imageUrl: 'https://baotanghochiminh.vn/pic/Customer/me-con-ng_639204872483241608_HasThumb_Thumb.png',
          narrative: 'Khoảnh khắc sum họp xúc động sau ngày toàn thắng, thực hiện trọn vẹn lời chúc Xuân 1969 của Bác Hồ.',
          quoteOrLesson: '“Bắc Nam sum họp, xuân nào vui hơn!”',
          citation: 'Bảo tàng Hồ Chí Minh.',
        },
        makeLocalSiteExhibit('site-nhatuphuloi', 'Ký ức Kiên trung Phú Lợi', '/assets/hcm-space/card-cuoc-doi.jpg', ['Khí phách bất khuất của chiến sĩ yêu nước Đất Thủ.']),
        makeLocalSiteExhibit('site-nhotruyenthong', 'Giải phóng Thủ Dầu Một 30/4/1975', '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg', ['Các cánh quân tiến vào giải phóng thị xã Thủ Dầu Một trưa 30/4/1975.']),
        {
          id: 'r6-3004-w5',
          kind: 'ZONE',
          badge: 'Hậu phương Miền Bắc',
          title: 'Xây dựng Miền Bắc XHCN — Chi viện sức người sức của cho Tiền tuyến lớn',
          period: '1954 – 1969',
          imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/315_636866976401686964_HasThumb.jpg',
          narrative: 'Phong trào “Mỗi người làm việc bằng hai vì miền Nam ruột thịt” thể hiện sức mạnh đại đoàn kết toàn dân tộc.',
          quoteOrLesson: '“Thóc không thiếu một cân, quân không thiếu một người.”',
          citation: 'Bảo tàng Hồ Chí Minh — Album 315.',
        },
        {
          id: 'r6-3004-w6',
          kind: 'ZONE',
          badge: 'Bản Di chúc 1969',
          title: 'Niềm tin sắt đá vào ngày Toàn thắng & Xây dựng đất nước đàng hoàng hơn',
          period: '1965 – 1969',
          imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
        galleryImages: [
          'https://baotanghochiminh.vn/pic/Product/166_636844388958126768_HasThumb_Thumb.jpg',
          'https://baotanghochiminh.vn/pic/Product/IMG_6978-_636935318690174983_HasThumb_Thumb.JPG',
        ],
          narrative: 'Bác khẳng định chắc chắn cuộc kháng chiến chống Mỹ dù gian khổ đến đâu cũng nhất định thắng lợi hoàn toàn.',
          quoteOrLesson: '“Còn non, còn nước, còn người — Thắng giặc Mỹ, ta sẽ xây dựng hơn mười ngày nay!”',
          citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.623.',
        },
        makeLocalSiteExhibit('site-bendo-bachdang', 'Bờ sông Hòa bình & Đô thị mới', '/assets/hcm-space/khu-pho.jpg', ['Diện mạo khang trang bên dòng sông Sài Gòn hôm nay.']),
        {
          id: 'r6-3004-w8',
          kind: 'ZONE',
          badge: 'Thành phố mang tên Bác',
          title: 'Phường Thủ Dầu Một trong không gian phát triển TP. Hồ Chí Minh',
          period: 'Từ 01/7/2025 – Hôm nay',
          imageUrl: '/assets/hcm-space/duong-sach.jpg',
          narrative: 'Kế thừa truyền thống anh hùng, xây dựng Phường Thủ Dầu Một văn minh, hiện đại, nghĩa tình.',
          quoteOrLesson: '“Không có gì quý hơn độc lập, tự do.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.131.',
        },
      ],
      vitrineArtifacts: [
      ...pickArtifacts(['art_st_09']),
      {
        id: 'r3-v2-but-tich-paris-1946',
        kind: 'ARTIFACT',
        badge: 'Tư liệu BTHCM · Ngoại giao',
        title: 'Triển lãm Ngoại giao & Tình Hữu nghị Đặc biệt Thời đại Hồ Chí Minh',
        period: '1946 – 1969 · Bảo tàng Hồ Chí Minh',
        imageUrl: 'https://baotanghochiminh.vn/pic/Product/DSC674_637152371440029662_HasThumb_Thumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
        narrative:
          'Trong chuyến thăm chính thức nước Pháp với tư cách Thượng khách của Chính phủ Pháp năm 1946, Chủ tịch Hồ Chí Minh đã ghi bút tích và ký tên vào trang Sổ vàng Tòa Thị chính Paris — thể hiện bản lĩnh ngoại giao đĩnh đạc, thiện chí hòa bình và quyết tâm bảo vệ độc lập dân tộc.',
        historicalFacts: [
          'Ngày 04/7/1946: Chủ tịch Hồ Chí Minh dự tiệc chiêu đãi trọng thể tại Tòa Thị chính Paris.',
          'Hiện vật kể chuyện chính thức của Bảo tàng Hồ Chí Minh (baotanghochiminh.vn).',
        ],
        quoteOrLesson: 'Ngoại giao Hồ Chí Minh: “Dĩ bất biến, ứng vạn biến” — mềm dẻo sách lược, kiên định độc lập chủ quyền.',
        citation: 'Bảo tàng Hồ Chí Minh — Hiện vật kể chuyện.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-tai-lieu-but-tich-chu-ky-cua-chu-tich-ho-chi-minh-trong-trang-so-vang-cua-toa-thi-chinh-tai-thanh-pho-paris-ngay-4-7-1946.htm',
        inventoryCode: 'BTHCM-HV-PARIS46',
        material: 'Tài liệu bút tích lịch sử · Lưu trữ BTHCM',
      },
      {
        id: 'r3-v3-bao-cuu-quoc',
        kind: 'ARTIFACT',
        badge: 'Hiện vật BTHCM · 1960',
        title: 'Bài thơ Mừng nước Việt Nam Dân chủ Cộng hòa 15 tuổi (1960)',
        period: '02/9/1960 · Bảo tàng Hồ Chí Minh',
        imageUrl: 'https://baotanghochiminh.vn/pic/Customer/1_639110870546655705_HasThumb_Thumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/bac-ho-chien-khu-viet-bac.jpg',
        narrative:
          'Báo Cứu Quốc là cơ quan ngôn luận của Tổng bộ Việt Minh, nơi đăng tải nhiều bài viết, thư kêu gọi và thơ chúc Tết nổi tiếng của Chủ tịch Hồ Chí Minh cổ vũ toàn dân đoàn kết kháng chiến kiến quốc.',
        historicalFacts: [
          'Ra số đầu tiên ngày 25/01/1942 trong điều kiện bí mật, góp phần quyết định vào thắng lợi Cách mạng Tháng Tám và kháng chiến chống Pháp.',
        ],
        quoteOrLesson: '“Cán bộ báo chí cũng là chiến sĩ cách mạng. Cây bút, trang giấy là vũ khí sắc bén của họ.”',
        citation: 'Bảo tàng Hồ Chí Minh — Hiện vật kể chuyện.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-bao-cuu-quoc.htm',
        inventoryCode: 'BTHCM-HV-CUUQUOC',
        material: 'Hiện vật báo chí cách mạng gốc · BTHCM',
      },
      {
        id: 'r3-v4-sach-doc-lap-1968',
        kind: 'ARTIFACT',
        badge: 'Hiện vật BTHCM · 1968',
        title: 'Ấn phẩm “Không có gì quý hơn độc lập, tự do” (Xuất bản năm 1968)',
        period: '1968 · Kháng chiến chống Mỹ cứu nước',
        imageUrl: 'https://baotanghochiminh.vn/pic/Customer/1_639112417509303331_HasThumb_Thumb.jpg',
        fallbackImageUrl: '/assets/hcm-space/banner-hoctap.png',
        narrative:
          'Cuốn sách tập hợp những lời kêu gọi, bài viết bất hủ của Chủ tịch Hồ Chí Minh khẳng định chân lý thời đại “Không có gì quý hơn độc lập, tự do”, được in và truyền tay khắp các chiến trường miền Nam.',
        historicalFacts: [
          'Xuất bản năm 1968 giữa cao trào Tổng tiến công và nổi dậy Xuân Mậu Thân.',
        ],
        quoteOrLesson: '“Không có gì quý hơn độc lập, tự do.”',
        citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.131 & Bảo tàng Hồ Chí Minh.',
        officialUrl: 'https://baotanghochiminh.vn/hien-vat-ke-chuyen-sach-khong-co-gi-quy-hon-doc-lap-tu-do-nam-1968.htm',
        inventoryCode: 'BTHCM-HV-DLTD68',
        material: 'Sách tư liệu lịch sử gốc · BTHCM',
      },
    ],
    },
  },
  {
    id: 'theme-02-09',
    shortLabel: '02/09 · Quốc khánh & Di chúc',
    occasion: 'Kỷ niệm Quốc khánh nước CHXHCN Việt Nam (02/09) & Kỷ niệm thực hiện Di chúc của Bác',
    room: {
      id: 'room-6-chuyen-de-02-09',
      roomNumber: 6,
      shortName: 'Phòng 6 · Chuyên Đề Động',
      title: 'Chuyên Đề 02/09: Bản Tuyên Ngôn Độc Lập & Nhà Nước Của Dân, Do Dân, Vì Dân',
      period: '02/09/1945 – Hôm nay',
      motto: '“CHÍNH PHỦ TA LÀ CHÍNH PHỦ CỦA NHÂN DÂN”',
      subtitle: 'Số 48 Hàng Ngang · Quảng trường Ba Đình 02/9/1945 · Tổng tuyển cử 1946 · Di chúc 02/9/1969',
      palette: {
        wallHex: 0xfbf2e3,
        dadoHex: 0x881337,
        carpetHex: 0x9f1239,
        ceilingHex: 0xf6ebd8,
        atriumHex: 0x881337,
        accentHex: 0xf59e0b,
      },
      atriumImageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/317_636866983188815165_HasThumb.jpg',
      wallExhibits: [
        {
          id: 'r6-0209-w1',
          kind: 'ZONE',
          badge: '48 Hàng Ngang · 8/1945',
          title: 'Bản thảo Tuyên ngôn Độc lập khai sinh nền cộng hòa',
          period: 'Tháng 8/1945',
          imageUrl: '/assets/hcm-space/tuyen-ngon-1945-manuscript.jpg',
          narrative: 'Tác phẩm chính luận bất hủ khẳng định quyền sống, quyền tự do và quyền mưu cầu hạnh phúc của dân tộc Việt Nam.',
          quoteOrLesson: '“Nước Việt Nam có quyền hưởng tự do và độc lập.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.3.',
        },
        {
          id: 'r6-0209-w2',
          kind: 'ZONE',
          badge: 'Ba Đình · 02/9/1945',
          title: 'Khoảnh khắc lịch sử tại Quảng trường Ba Đình',
          period: '02/9/1945',
          imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/317_636866983188815165_HasThumb.jpg',
          narrative: 'Hơn nửa triệu đồng bào Thủ đô lắng nghe lời tuyên bố độc lập vang vọng non sông.',
          quoteOrLesson: '“Tôi nói đồng bào nghe rõ không?”',
          citation: 'Bảo tàng Hồ Chí Minh.',
        },
        {
          id: 'r6-0209-w3',
          kind: 'ZONE',
          badge: '03/9/1945 · Chính phủ Lâm thời',
          title: 'Phiên họp đầu tiên: Diệt giặc đói, Diệt giặc dốt & Tổng tuyển cử',
          period: '03/9/1945',
          imageUrl: '/assets/hcm-space/bac-doc-sach-card.jpg',
          narrative: 'Đặt nền móng cho Nhà nước pháp quyền nhân dân và phong trào Bình dân học vụ toàn quốc.',
          quoteOrLesson: '“Một dân tộc dốt là một dân tộc yếu.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.4, tr.7.',
        },
        {
          id: 'r6-0209-w4',
          kind: 'ZONE',
          badge: 'Di chúc · 02/9/1969',
          title: 'Bản Di chúc — Tài sản tinh thần vô giá của Dân tộc Việt Nam',
          period: '1965 – 1969',
          imageUrl: '/assets/hcm-space/di-chuc-1965-handwriting.png',
        galleryImages: [
          'https://baotanghochiminh.vn/pic/Product/166_636844388958126768_HasThumb_Thumb.jpg',
          'https://baotanghochiminh.vn/pic/Product/IMG_6978-_636935318690174983_HasThumb_Thumb.JPG',
        ],
          narrative: 'Kim chỉ nam cho sự nghiệp xây dựng đất nước hòa bình, thống nhất, độc lập, dân chủ và giàu mạnh.',
          quoteOrLesson: '“Đảng cần phải có kế hoạch thật tốt để phát triển kinh tế và văn hóa, nhằm không ngừng nâng cao đời sống của nhân dân.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.15, tr.622.',
        },
        {
          id: 'r6-0209-w5',
          kind: 'ZONE',
          badge: 'Phục vụ Nhân dân',
          title: 'Cải cách Hành chính — Lấy sự hài lòng của người dân làm thước đo',
          period: 'Phường Thủ Dầu Một',
          imageUrl: '/assets/hcm-space/nha-viec-phu-cuong-chinh-dien.jpg',
          narrative: 'Cụ thể hóa tư tưởng “cán bộ là công bộc của dân” tại Bộ phận Một cửa Phường Thủ Dầu Một.',
          quoteOrLesson: '“Chính phủ ta chỉ có một mục đích là ra sức phụng sự lợi ích của nhân dân.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.9, tr.518.',
        },
        {
          id: 'r6-0209-w6',
          kind: 'ZONE',
          badge: 'Gần dân',
          title: 'Phong cách sâu sát cơ sở, lắng nghe nhân dân của Chủ tịch Hồ Chí Minh',
          period: '1958',
          imageUrl: 'https://baotanghochiminh.vn/pic/PhotoAlbum/315_636866976367785024_HasThumb.jpg',
          narrative: 'Hình ảnh Bác tát nước chống hạn cùng nông dân nhắc nhở mỗi cán bộ phải gần dân, hiểu dân và giải quyết thấu đáo việc của dân.',
          quoteOrLesson: '“Bao nhiêu lợi ích đều vì dân. Bao nhiêu quyền hạn đều của dân.”',
          citation: 'Hồ Chí Minh: Toàn tập, t.6, tr.232.',
        },
        {
          id: 'r6-0209-w7',
          kind: 'ZONE',
          badge: 'Đối ngoại Hòa bình',
          title: 'Việt Nam là bạn, là đối tác tin cậy của cộng đồng quốc tế',
          period: '1945 – Hôm nay',
          imageUrl: '/assets/hcm-space/quoc-te.jpg',
          narrative: 'Kế thừa tư tưởng ngoại giao độc lập, tự chủ, hòa bình và hợp tác của Chủ tịch Hồ Chí Minh.',
          quoteOrLesson: '“Dĩ bất biến, ứng vạn biến.”',
          citation: 'Hồ Chí Minh Toàn tập.',
        },
        makeLocalSiteExhibit('site-nhotruyenthong', 'Đất Thủ Mừng Quốc khánh', '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg', ['Ký ức 25/8/1945 và hành trình xây dựng đô thị văn minh.']),
      ],
      vitrineArtifacts: pickArtifacts(['art_st_05', 'art_st_07', 'art_st_10', 'art_st_17']),
    },
  },
];

export function buildDynamicMuseumRooms(room6ThemeId?: string): Museum3DRoomConfig[] {
  const chosen =
    ROOM_6_DYNAMIC_THEMES.find((t) => t.id === room6ThemeId) ||
    ROOM_6_DYNAMIC_THEMES[0];
  return [...MUSEUM_5_ROOMS, chosen.room];
}
