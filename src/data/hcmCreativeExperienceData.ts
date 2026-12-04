export type MonumentContinent = 'ASIA' | 'EUROPE' | 'AMERICAS' | 'AFRICA';

export interface WorldHcmMonument {
  id: string;
  country: string;
  city: string;
  continent: MonumentContinent;
  continentLabel: string;
  monumentName: string;
  year: string;
  significance: string;
  lat: number;
  lng: number;
  imageUrl: string;
  imageCaption: string;
}

export interface PodcastEpisode {
  id: string;
  channel: 'CHUYEN_KE' | 'LOI_BAC' | 'CHI_THI_07' | 'DAT_THU';
  channelLabel: string;
  title: string;
  duration: string;
  hostNote: string;
  script: string;
}

export interface CheckinFrameOption {
  id: string;
  name: string;
  location: string;
  bgImage: string;
  accentColor: string;
}

export const WORLD_HCM_MONUMENTS: WorldHcmMonument[] = [
  {
    id: 'wm-ru-moscow',
    country: 'Liên bang Nga',
    city: 'Moskva',
    continent: 'EUROPE',
    continentLabel: 'Châu Âu',
    monumentName: 'Quảng trường và Tượng đài Chủ tịch Hồ Chí Minh tại Moskva',
    year: '1990',
    significance:
      'Khánh thành nhân dịp kỷ niệm 100 năm Ngày sinh của Người (18/5/1990), là biểu tượng cao đẹp của tình hữu nghị truyền thống Việt – Nga và nơi Bác từng hoạt động tại Quốc tế Cộng sản.',
    lat: 55.6897,
    lng: 37.5681,
    imageUrl: '/assets/hcm-space/world-monuments/wm-ru-moscow.jpg',
    imageCaption: 'Ảnh thực tế tại Thủ đô Moskva, Liên bang Nga (Wikimedia Commons).',
  },
  {
    id: 'wm-ru-stp',
    country: 'Liên bang Nga',
    city: 'Saint Petersburg',
    continent: 'EUROPE',
    continentLabel: 'Châu Âu',
    monumentName: 'Tượng đài Chủ tịch Hồ Chí Minh tại Saint Petersburg',
    year: '2023',
    significance:
      'Khánh thành ngày 30/6/2023 nhân kỷ niệm 100 năm ngày Bác Hồ lần đầu đặt chân đến Petrograd (30/6/1923), khẳng định dấu ấn lịch sử của Người trên quê hương Cách mạng Tháng Mười.',
    lat: 60.0528,
    lng: 30.3357,
    imageUrl: '/assets/hcm-space/world-monuments/wm-ru-stp.jpg',
    imageCaption: 'Ảnh thực tế Thành phố Saint Petersburg (Petrograd xưa), Liên bang Nga.',
  },
  {
    id: 'wm-fr-montreuil',
    country: 'Cộng hòa Pháp',
    city: 'Montreuil (Paris)',
    continent: 'EUROPE',
    continentLabel: 'Châu Âu',
    monumentName: 'Không gian Hồ Chí Minh & Tượng bán thân tại Công viên Montreau',
    year: '2005',
    significance:
      'Lưu giữ nhiều tư liệu quý về thời kỳ Nguyễn Ái Quốc hoạt động tại Paris, sáng lập báo Le Paria và tham gia thành lập Đảng Cộng sản Pháp tại Đại hội Tours (1920).',
    lat: 48.8675,
    lng: 2.4706,
    imageUrl: '/assets/hcm-space/world-monuments/wm-fr-montreuil.jpg',
    imageCaption: 'Ảnh thực tế Tượng bán thân Chủ tịch Hồ Chí Minh tại Công viên Montreau, Montreuil (Pháp).',
  },
  {
    id: 'wm-uk-london',
    country: 'Vương quốc Anh',
    city: 'Newhaven & London',
    continent: 'EUROPE',
    continentLabel: 'Châu Âu',
    monumentName: 'Bia tưởng niệm Chủ tịch Hồ Chí Minh tại Newhaven & Tòa nhà New Zealand House',
    year: '2013',
    significance:
      'Ghi dấu những năm tháng 1913–1917 Bác làm việc tại khách sạn Carlton (London) và tuyến phà Newhaven – Dieppe, nơi Người rèn luyện ngoại ngữ và nghiên cứu phong trào công nhân.',
    lat: 50.7939,
    lng: 0.0489,
    imageUrl: '/assets/hcm-space/world-monuments/wm-uk-london.jpg',
    imageCaption: 'Ảnh thực tế Tấm biển xanh (Blue Plaque) tưởng niệm Chủ tịch Hồ Chí Minh tại Haymarket, London.',
  },
  {
    id: 'wm-hu-zala',
    country: 'Hungary',
    city: 'Zalaegerszeg',
    continent: 'EUROPE',
    continentLabel: 'Châu Âu',
    monumentName: 'Tượng đài Chủ tịch Hồ Chí Minh tại Thành phố Zalaegerszeg',
    year: '1976',
    significance:
      'Một trong những tượng đài toàn thân đầu tiên của Bác Hồ tại châu Âu, luôn được chính quyền và nhân dân Hungary trân trọng giữ gìn suốt gần nửa thế kỷ.',
    lat: 46.8417,
    lng: 16.8416,
    imageUrl: '/assets/hcm-space/world-monuments/wm-hu-zala.jpg',
    imageCaption: 'Ảnh thực tế trung tâm Thành phố Zalaegerszeg, Hungary.',
  },
  {
    id: 'wm-cu-havana',
    country: 'Cuba',
    city: 'La Habana',
    continent: 'AMERICAS',
    continentLabel: 'Châu Mỹ',
    monumentName: 'Tượng đài Chủ tịch Hồ Chí Minh tại Công viên Hòa Bình, La Habana',
    year: '2003',
    significance:
      'Đặt trang trọng tại thủ đô La Habana, biểu tượng tình đoàn kết thủy chung Việt Nam – Cuba gắn liền với câu nói bất hủ của lãnh tụ Fidel Castro.',
    lat: 23.1288,
    lng: -82.4044,
    imageUrl: '/assets/hcm-space/world-monuments/wm-cu-havana.jpg',
    imageCaption: 'Ảnh thực tế không gian công viên tại Thủ đô La Habana, Cuba.',
  },
  {
    id: 'wm-mx-city',
    country: 'Mexico',
    city: 'Thành phố Mexico',
    continent: 'AMERICAS',
    continentLabel: 'Châu Mỹ',
    monumentName: 'Tượng đài Chủ tịch Hồ Chí Minh tại Công viên Tự do cho các Dân tộc',
    year: '2009',
    significance:
      'Nằm ngay trung tâm lịch sử thủ đô Mexico, tôn vinh tư tưởng giải phóng dân tộc và hòa bình của Chủ tịch Hồ Chí Minh đối với nhân dân Mỹ Latinh.',
    lat: 19.4357,
    lng: -99.1449,
    imageUrl: '/assets/hcm-space/world-monuments/wm-mx-city.jpg',
    imageCaption: 'Ảnh thực tế Tượng đài Chủ tịch Hồ Chí Minh tại Mexico.',
  },
  {
    id: 'wm-ar-ba',
    country: 'Argentina',
    city: 'Buenos Aires',
    continent: 'AMERICAS',
    continentLabel: 'Châu Mỹ',
    monumentName: 'Tượng đài Chủ tịch Hồ Chí Minh tại Công viên Cộng hòa XHCN Việt Nam',
    year: '2012',
    significance:
      'Ghi nhận tình cảm nồng hậu của nhân dân Argentina dành cho Chủ tịch Hồ Chí Minh và tinh thần đấu tranh vì độc lập dân tộc của Việt Nam.',
    lat: -34.6143,
    lng: -58.4814,
    imageUrl: '/assets/hcm-space/world-monuments/wm-ar-ba.jpg',
    imageCaption: 'Ảnh thực tế Tượng đài Chủ tịch Hồ Chí Minh tại Buenos Aires, Argentina.',
  },
  {
    id: 'wm-ve-caracas',
    country: 'Venezuela',
    city: 'Caracas',
    continent: 'AMERICAS',
    continentLabel: 'Châu Mỹ',
    monumentName: 'Tượng đài Chủ tịch Hồ Chí Minh trên Đại lộ Bolívar, Caracas',
    year: '2007',
    significance:
      'Đặt trên đại lộ trung tâm mang tên anh hùng Simón Bolívar, thể hiện sự kính trọng sâu sắc của nhân dân Venezuela với vị lãnh tụ Việt Nam.',
    lat: 10.5023,
    lng: -66.9056,
    imageUrl: '/assets/hcm-space/world-monuments/wm-ve-caracas.jpg',
    imageCaption: 'Ảnh thực tế Tượng đài Chủ tịch Hồ Chí Minh tại Thủ đô Caracas, Venezuela.',
  },
  {
    id: 'wm-cl-santiago',
    country: 'Chile',
    city: 'Santiago de Chile',
    continent: 'AMERICAS',
    continentLabel: 'Châu Mỹ',
    monumentName: 'Công viên và Tượng đài Hồ Chí Minh tại Quận Cerro Navia',
    year: '1969',
    significance:
      'Công viên mang tên Hồ Chí Minh đầu tiên tại Mỹ Latinh, do chính nhân dân Chile đặt tên ngay năm 1969 để tưởng nhớ Người.',
    lat: -33.4222,
    lng: -70.7393,
    imageUrl: '/assets/hcm-space/world-monuments/wm-cl-santiago.jpg',
    imageCaption: 'Ảnh thực tế Thủ đô Santiago de Chile — nơi có Công viên Hồ Chí Minh từ năm 1969.',
  },
  {
    id: 'wm-do-santo',
    country: 'Cộng hòa Dominica',
    city: 'Santo Domingo',
    continent: 'AMERICAS',
    continentLabel: 'Châu Mỹ',
    monumentName: 'Quảng trường và Tượng đài Chủ tịch Hồ Chí Minh tại Santo Domingo',
    year: '2013',
    significance:
      'Công trình thể hiện sự ngưỡng mộ của nhân dân vùng Caribe đối với tư tưởng độc lập, tự do và đạo đức trong sáng của Chủ tịch Hồ Chí Minh.',
    lat: 18.4861,
    lng: -69.9312,
    imageUrl: '/assets/hcm-space/world-monuments/wm-do-santo.jpg',
    imageCaption: 'Ảnh thực tế khu trung tâm lịch sử Thủ đô Santo Domingo, CH Dominica.',
  },
  {
    id: 'wm-in-newdelhi',
    country: 'Ấn Độ',
    city: 'New Delhi & Kolkata',
    continent: 'ASIA',
    continentLabel: 'Châu Á',
    monumentName: 'Tượng đài Chủ tịch Hồ Chí Minh tại New Delhi & Đại lộ Hồ Chí Minh Sarani (Kolkata)',
    year: '1990',
    significance:
      'Ấn Độ là một trong những quốc gia đầu tiên đặt tên đường phố lớn mang tên Hồ Chí Minh và dựng tượng đài Người tại thủ đô New Delhi.',
    lat: 28.5919,
    lng: 77.1932,
    imageUrl: '/assets/hcm-space/world-monuments/wm-in-newdelhi.jpg',
    imageCaption: 'Ảnh thực tế tuyến Đại lộ mang tên Hồ Chí Minh Sarani tại Kolkata, Ấn Độ.',
  },
  {
    id: 'wm-th-nakhon',
    country: 'Thái Lan',
    city: 'Nakhon Phanom & Udon Thani',
    continent: 'ASIA',
    continentLabel: 'Châu Á',
    monumentName: 'Khu tưởng niệm Chủ tịch Hồ Chí Minh tại bản Nachok (Nakhon Phanom)',
    year: '2016',
    significance:
      'Ghi dấu giai đoạn 1928–1929 khi Bác Hồ mang bí danh Thầu Chín hoạt động tuyên truyền yêu nước trong cộng đồng kiều bào tại Đông Bắc Thái Lan.',
    lat: 17.392,
    lng: 104.7695,
    imageUrl: '/assets/hcm-space/world-monuments/wm-th-nakhon.jpg',
    imageCaption: 'Ảnh thực tế Khu lưu niệm Chủ tịch Hồ Chí Minh tại Nakhon Phanom, Thái Lan.',
  },
  {
    id: 'wm-la-xiengvang',
    country: 'CHDCND Lào',
    city: 'Xiengvang (Khammouane)',
    continent: 'ASIA',
    continentLabel: 'Châu Á',
    monumentName: 'Khu lưu niệm Chủ tịch Hồ Chí Minh tại bản Xiengvang',
    year: '2012',
    significance:
      'Biểu tượng sáng ngời của tình đoàn kết đặc biệt Việt Nam – Lào, nơi Bác từng dừng chân gây dựng cơ sở cách mạng năm 1928.',
    lat: 17.4085,
    lng: 104.8124,
    imageUrl: '/assets/hcm-space/world-monuments/wm-la-xiengvang.jpg',
    imageCaption: 'Ảnh thực tế ven sông Mê Kông tại tỉnh Khammouane (Thakhek – Xiengvang), CHDCND Lào.',
  },
  {
    id: 'wm-sg-singapore',
    country: 'Singapore',
    city: 'Singapore',
    continent: 'ASIA',
    continentLabel: 'Châu Á',
    monumentName: 'Bia tưởng niệm Chủ tịch Hồ Chí Minh tại Bảo tàng Văn minh Châu Á',
    year: '2008',
    significance:
      'Đặt trang trọng bên bờ sông Singapore cùng các danh nhân châu Á, ghi dấu những lần Bác Hồ dừng chân trên hành trình cứu nước.',
    lat: 1.2875,
    lng: 103.8514,
    imageUrl: '/assets/hcm-space/world-monuments/wm-sg-singapore.jpg',
    imageCaption: 'Ảnh thực tế Bảo tàng Văn minh Châu Á (Empress Place, Singapore) nơi đặt Bia tưởng niệm Bác Hồ.',
  },
  {
    id: 'wm-ph-manila',
    country: 'Philippines',
    city: 'Manila',
    continent: 'ASIA',
    continentLabel: 'Châu Á',
    monumentName: 'Tượng đài Chủ tịch Hồ Chí Minh tại Công viên ASEAN, Manila',
    year: '2011',
    significance:
      'Tôn vinh vị Anh hùng giải phóng dân tộc, Danh nhân văn hóa thế giới trong lòng cộng đồng các quốc gia Đông Nam Á.',
    lat: 14.5826,
    lng: 120.9787,
    imageUrl: '/assets/hcm-space/world-monuments/wm-ph-manila.jpg',
    imageCaption: 'Ảnh thực tế Tượng đài Chủ tịch Hồ Chí Minh tại Công viên ASEAN, Intramuros, Manila.',
  },
  {
    id: 'wm-mg-antananarivo',
    country: 'Madagascar',
    city: 'Antananarivo',
    continent: 'AFRICA',
    continentLabel: 'Châu Phi',
    monumentName: 'Tượng đài Chủ tịch Hồ Chí Minh tại Quảng trường Hồ Chí Minh, Antananarivo',
    year: '2003',
    significance:
      'Công trình biểu trưng cho tình đoàn kết Việt Nam – châu Phi và sự tri ân của nhân dân Madagascar đối với phong trào giải phóng thuộc địa do Bác khởi xướng.',
    lat: -18.9137,
    lng: 47.5361,
    imageUrl: '/assets/hcm-space/world-monuments/wm-mg-antananarivo.jpg',
    imageCaption: 'Ảnh thực tế Thủ đô Antananarivo, Madagascar — nơi có Quảng trường và Tượng đài Hồ Chí Minh.',
  },
  {
    id: 'wm-dz-algiers',
    country: 'Algeria',
    city: 'Algiers',
    continent: 'AFRICA',
    continentLabel: 'Châu Phi',
    monumentName: 'Đại lộ Hồ Chí Minh tại Thủ đô Algiers',
    year: '1970',
    significance:
      'Một trong những đại lộ lớn ở thủ đô Algiers mang tên Bác, minh chứng cho tình cảm bền chặt giữa nhân dân Bắc Phi với Chủ tịch Hồ Chí Minh.',
    lat: 36.7538,
    lng: 3.0588,
    imageUrl: '/assets/hcm-space/world-monuments/wm-dz-algiers.jpg',
    imageCaption: 'Ảnh thực tế Thủ đô Algiers nhìn ra vịnh Địa Trung Hải, Algeria.',
  },
];

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'pod-01',
    channel: 'CHUYEN_KE',
    channelLabel: 'Chuyện kể học Bác',
    title: 'Số 01: Chiếc đồng hồ và bài học đoàn kết như những bộ phận trong một cỗ máy',
    duration: '03:20',
    hostNote: 'Trích chuyện kể về Chủ tịch Hồ Chí Minh tại Hội nghị Cải cách ruộng đất năm 1954.',
    script:
      'Chào mừng quý vị đến với Radio Không gian Văn hóa Hồ Chí Minh Phường Thủ Dầu Một, Thành phố Hồ Chí Minh. Trong số hôm nay, mời quý vị cùng nghe câu chuyện Chiếc đồng hồ. Năm 1954, khi một số cán bộ dự hội nghị còn băn khoăn về việc phân công công tác, Bác Hồ đã rút chiếc đồng hồ quả quýt trong túi ra và hỏi: Các bộ phận trong chiếc đồng hồ có bộ phận nào thừa không? Mọi người đều đáp không. Bác mỉm cười dạy rằng: Trong bộ máy cách mạng cũng vậy, mỗi người một nhiệm vụ, không có việc gì là nhỏ hay thừa cả. Chỉ khi mọi bộ phận ăn khớp và đoàn kết, chiếc đồng hồ mới chạy đúng giờ. Bài học giản dị ấy hôm nay vẫn còn nguyên giá trị trong xây dựng đoàn kết nội bộ tại mỗi Chi bộ và Khu phố chúng ta.',
  },
  {
    id: 'pod-02',
    channel: 'CHUYEN_KE',
    channelLabel: 'Chuyện kể học Bác',
    title: 'Số 02: Đêm giao thừa Tết Nhâm Dần 1962 Bác đến thăm gia đình nghèo nhất Hà Nội',
    duration: '03:45',
    hostNote: 'Bài học sâu sắc về tình thương yêu đồng bào và công tác chăm lo an sinh xã hội.',
    script:
      'Tối 30 Tết Nhâm Dần năm 1962, giữa trời đông rét buốt, Chủ tịch Hồ Chí Minh không chọn đến những nơi rực rỡ ánh đèn mà đề nghị đồng chí thư ký đưa đến thăm gia đình chị Nguyễn Thị Tín, một lao động gánh nước thuê có hoàn cảnh khó khăn nhất ở ngõ Lý Thái Tổ, Hà Nội. Khi bước vào căn nhà nhỏ, Bác ân cần hỏi thăm sức khỏe các cháu nhỏ, chúc Tết gia đình và dặn lãnh đạo thành phố phải quan tâm tạo công ăn việc làm để không một gia đình nào bị bỏ lại phía sau. Câu chuyện nhắc nhở mỗi cán bộ, đảng viên Phường Thủ Dầu Một hôm nay: học Bác là chăm lo thiết thực từng bữa cơm 0 đồng, từng hoàn cảnh khó khăn ngay trong khu phố mình.',
  },
  {
    id: 'pod-03',
    channel: 'LOI_BAC',
    channelLabel: 'Di chúc & Lời Bác dạy',
    title: 'Số 03: Trích đoạn bản Di chúc thiêng liêng (1965–1969) — “Đầu tiên là công việc đối với con người”',
    duration: '04:10',
    hostNote: 'Ôn lại những lời căn dặn tâm huyết nhất của Bác dành cho Đảng và Nhân dân.',
    script:
      'Trong bản Di chúc khởi thảo từ 9 giờ sáng ngày 10 tháng 5 năm 1965 và hoàn chỉnh năm 1969, Chủ tịch Hồ Chí Minh căn dặn: Các đồng chí từ Trung ương đến các chi bộ cần phải giữ gìn sự đoàn kết nhất trí của Đảng như giữ gìn con ngươi của mắt mình. Mỗi đảng viên và cán bộ phải thật sự thấm nhuần đạo đức cách mạng, thật sự cần, kiệm, liêm, chính, chí công vô tư. Phải giữ gìn Đảng ta thật trong sạch, phải xứng đáng là người lãnh đạo, là người đầy tớ thật trung thành của nhân dân. Và điều mong muốn cuối cùng của Người là toàn Đảng, toàn dân ta đoàn kết phấn đấu xây dựng một nước Việt Nam hòa bình, thống nhất, độc lập, dân chủ và giàu mạnh.',
  },
  {
    id: 'pod-04',
    channel: 'LOI_BAC',
    channelLabel: 'Di chúc & Lời Bác dạy',
    title: 'Số 04: Tác phẩm “Dân vận” (15/10/1949) — Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm',
    duration: '03:30',
    hostNote: 'Kim chỉ nam cho phương pháp công tác cơ sở tại các khu phố và Bộ phận Một cửa.',
    script:
      'Ngày 15 tháng 10 năm 1949, trên Báo Sự Thật, Chủ tịch Hồ Chí Minh viết bài báo nổi tiếng Dân vận. Người khẳng định ngắn gọn mà sâu sắc: Nước ta là nước dân chủ. Bao nhiêu lợi ích đều vì dân. Bao nhiêu quyền hạn đều của dân. Người dạy cán bộ làm dân vận phải thực hành đủ 6 chữ: Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm. Dân vận kém thì việc gì cũng kém, dân vận khéo thì việc gì cũng thành công. Đây chính là nền tảng để Phường Thủ Dầu Một triển khai mô hình Cà phê sáng với Nhân dân và Tháng nghe dân nói hôm nay.',
  },
  {
    id: 'pod-05',
    channel: 'CHI_THI_07',
    channelLabel: 'Kỷ yếu Chỉ thị 07',
    title: 'Số 05: Điểm mới cốt lõi của Chỉ thị 07-CT/TW (13/7/2026) & Phương châm “6 Rõ”',
    duration: '03:50',
    hostNote: 'Tóm lược tinh thần Kỷ yếu Hội thảo Khoa học Thành ủy TP.HCM tháng 12/2026.',
    script:
      'Ngày 13 tháng 7 năm 2026, Bộ Chính trị ban hành Chỉ thị số 07 về đẩy mạnh học tập, thực hành tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh. Điểm đột phá lớn nhất là chuyển mạnh từ học tập sang thực hành thường xuyên, thực chất và chính thức nhấn mạnh yếu tố Phương pháp Hồ Chí Minh. Cụ thể hóa tại Thành phố Hồ Chí Minh theo Kế hoạch 138, mọi phần việc đều thực hiện theo phương châm 6 Rõ: Rõ người, Rõ việc, Rõ thời gian, Rõ trách nhiệm, Rõ sản phẩm và Rõ thẩm quyền; gắn với quy tắc văn hóa công vụ 4 Xin, 4 Luôn để lấy sự hài lòng của Nhân dân làm thước đo cao nhất.',
  },
  {
    id: 'pod-06',
    channel: 'CHI_THI_07',
    channelLabel: 'Kỷ yếu Chỉ thị 07',
    title: 'Số 06: Triết lý “Thấm sâu: Tri → Tình → Hành” theo Chỉ thị 21-CT/TU về Không gian Văn hóa HCM',
    duration: '03:15',
    hostNote: 'Định hướng nâng chất 6 tiêu chuẩn Không gian Văn hóa Hồ Chí Minh tại cơ sở.',
    script:
      'Theo Chỉ thị số 21 ngày 22 tháng 8 năm 2026 của Ban Thường vụ Thành ủy Thành phố Hồ Chí Minh, Không gian Văn hóa Hồ Chí Minh không dừng ở trưng bày hình thức mà phải đi qua ba nấc thang Thấm sâu. Nấc thang thứ nhất là Tri — hiểu đúng, hiểu sâu sắc tư tưởng và lịch sử. Nấc thang thứ hai là Tình — chạm đến cảm xúc tự hào, yêu thương thông qua câu chuyện thật, di sản thật và công nghệ tương tác. Và nấc thang cao nhất là Hành — chuyển hóa thành việc làm cụ thể phục vụ cộng đồng, chỉnh trang tuyến hẻm, hỗ trợ dịch vụ công và chăm lo người yếu thế.',
  },
  {
    id: 'pod-07',
    channel: 'DAT_THU',
    channelLabel: 'Ký ức Đất Thủ',
    title: 'Số 07: Tổ đình Chùa Hội Khánh — Dấu ấn Cụ Phó bảng Nguyễn Sinh Sắc và lời Bác dạy về đạo Phật',
    duration: '03:40',
    hostNote: 'Điểm sáng Không gian Văn hóa Hồ Chí Minh tại cơ sở tôn giáo Phường Thủ Dầu Một, TP.HCM.',
    script:
      'Tọa lạc tại số 35 đường Bác sĩ Yersin, Phường Thủ Dầu Một, Thành phố Hồ Chí Minh, Tổ đình Chùa Hội Khánh là ngôi cổ tự mang giá trị lịch sử đặc biệt, nơi Cụ Phó bảng Nguyễn Sinh Sắc, thân sinh Chủ tịch Hồ Chí Minh, từng dừng chân hoạt động yêu nước và bốc thuốc cứu dân. Hôm nay, Không gian Văn hóa Hồ Chí Minh tại Tổ đình Chùa Hội Khánh đặt trang trọng lời dạy của Bác bên di ảnh Người: Tôn chỉ mục đích của đạo Phật nhằm xây dựng cuộc đời thuần mỹ, chí thiện, bình đẳng, yên vui và no ấm. Đây là minh chứng sống động cho tinh thần tốt đời, đẹp đạo trên vùng đất Thủ nghĩa tình.',
  },
  {
    id: 'pod-08',
    channel: 'DAT_THU',
    channelLabel: 'Ký ức Đất Thủ',
    title: 'Số 08: Nhà Việc Phú Cường xưa — Nhà Truyền Thống Phường Thủ Dầu Một hôm nay',
    duration: '03:25',
    hostNote: 'Hành trình từ Cách mạng Tháng Tám 25/8/1945 đến đô thị văn minh ven sông Sài Gòn.',
    script:
      'Từ ngôi Nhà Việc Phú Cường cổ kính gắn liền với khí thế sục sôi ngày 25 tháng 8 năm 1945 giành chính quyền về tay Nhân dân và đại thắng mùa Xuân 30 tháng 4 năm 1975, công trình hôm nay đã trở thành Nhà Truyền Thống Phường Thủ Dầu Một, Thành phố Hồ Chí Minh. Với sự kết hợp giữa không gian trưng bày truyền thống và công nghệ 3D thực tế ảo trên Không gian Văn hóa Hồ Chí Minh trực tuyến, ký ức hào hùng của Đất Thủ đang tiếp tục truyền lửa cho thế hệ trẻ xây dựng quê hương ngày càng văn minh, hiện đại, nghĩa tình.',
  },
  {
    id: 'pod-09',
    channel: 'CHUYEN_KE',
    channelLabel: 'Chuyện kể học Bác',
    title: 'Số 09: Cây vú sữa miền Nam bên Nhà sàn Bác Hồ — “Miền Nam luôn trong trái tim tôi”',
    duration: '03:35',
    hostNote: 'Câu chuyện xúc động về tình cảm thiêng liêng giữa Bác Hồ và đồng bào Nam Bộ.',
    script:
      'Đầu năm 1955, trên chuyến tàu tập kết ra Bắc, đồng bào miền Nam gửi biếu Bác Hồ một cây vú sữa nhỏ mang từ đất Cà Mau. Nhận món quà quý giá ấy, Bác vô cùng xúc động, tự tay trồng cây ngay phía trước ngôi nhà sàn tại Phủ Chủ tịch. Hằng ngày, dù bận trăm công nghìn việc, Bác vẫn tự tay tưới nước, vun gốc, những ngày trời rét đậm Bác còn dặn anh em cảnh vệ lấy rơm bện quanh thân cây giữ ấm. Nhìn cây vú sữa vươn cao xanh tốt, Bác nói với khách quốc tế: Miền Nam luôn luôn ở trong trái tim tôi. Câu chuyện ấy mãi là sợi dây tình cảm thiêng liêng trong lòng mỗi người dân Thành phố Hồ Chí Minh và Phường Thủ Dầu Một hôm nay.',
  },
  {
    id: 'pod-10',
    channel: 'LOI_BAC',
    channelLabel: 'Di chúc & Lời Bác dạy',
    title: 'Số 10: Thư gửi các học sinh nhân ngày khai trường đầu tiên (Tháng 9/1945)',
    duration: '03:15',
    hostNote: 'Lời nhắn nhủ bất hủ của Bác dành cho thế hệ trẻ Việt Nam ngay sau ngày Độc lập.',
    script:
      'Tháng 9 năm 1945, nhân ngày khai trường đầu tiên của nước Việt Nam Dân chủ Cộng hòa, Chủ tịch Hồ Chí Minh viết bức thư tràn đầy yêu thương gửi các em học sinh cả nước. Bác viết: Non sông Việt Nam có trở nên tươi đẹp hay không, dân tộc Việt Nam có bước tới đài vinh quang để sánh vai với các cường quốc năm châu được hay không, chính là nhờ một phần lớn ở công học tập của các em. Lời dạy ấy hôm nay tiếp tục vang vọng trong mỗi tiết chào cờ đầu tuần tại Trường THCS Nguyễn Viết Xuân, Trường Tiểu học Phú Cường và các mái trường trên địa bàn Phường Thủ Dầu Một.',
  },
  {
    id: 'pod-11',
    channel: 'CHUYEN_KE',
    channelLabel: 'Chuyện kể học Bác',
    title: 'Số 11: Đôi dép cao su giản dị và bài học Cần – Kiệm – Liêm – Chính, chống lãng phí',
    duration: '03:20',
    hostNote: 'Tấm gương tiết kiệm từ những điều bình dị nhất của vị Chủ tịch nước.',
    script:
      'Ra đời từ năm 1947 tại chiến khu Việt Bắc, đôi dép cao su cắt từ chiếc lốp ô tô cũ đã theo chân Chủ tịch Hồ Chí Minh suốt hơn hai mươi năm, từ rừng núi chiến khu đến Phủ Chủ tịch và cả những chuyến công du quốc tế. Khi quai dép bị tuột, Bác chỉ mỉm cười nhờ anh em đóng lại chiếc đinh nhỏ để dùng tiếp, nhất quyết không chịu thay đôi mới khi vẫn còn đi được. Trong tác phẩm Thực hành tiết kiệm, chống tham ô, lãng phí, Bác nhấn mạnh: Lãng phí tuy không lấy của công đút túi, song kết quả cũng rất tai hại cho nhân dân, cho Chính phủ. Bài học ấy nhắc nhở mỗi cơ quan, công sở hôm nay tiết kiệm từng kilowatt điện, từng trang giấy in và từng phút giờ làm việc phục vụ Nhân dân.',
  },
  {
    id: 'pod-12',
    channel: 'CHI_THI_07',
    channelLabel: 'Kỷ yếu Chỉ thị 07',
    title: 'Số 12: Từ Sắc lệnh Nha Bình dân học vụ (1945) đến “Bình dân học vụ số 4.0” tại Phường Thủ Dầu Một',
    duration: '03:40',
    hostNote: 'Sợi dây kết nối từ lịch sử 1945 đến mô hình chuyển đổi số cộng đồng năm 2026.',
    script:
      'Ngày 8 tháng 9 năm 1945, chỉ 6 ngày sau Tuyên ngôn Độc lập, Chủ tịch Hồ Chí Minh ký Sắc lệnh số 14 thành lập Nha Bình dân học vụ với chân lý: Một dân tộc dốt là một dân tộc yếu. Hơn 80 năm sau, tinh thần ấy đang sống động trở lại qua mô hình Trạm Cà phê số — Bình dân học vụ số 4.0 trong Kỷ yếu Hội thảo Chỉ thị 07 của Thành phố Hồ Chí Minh. Tại Phường Thủ Dầu Một, mỗi sáng cuối tuần, đoàn viên thanh niên và Tổ Công nghệ số cộng đồng lại kiên nhẫn cầm tay chỉ việc giúp cô bác cao tuổi, tiểu thương sử dụng VNeID, nộp hồ sơ dịch vụ công trực tuyến và quét mã QR đọc chuyện Bác Hồ — biến công nghệ thành cầu nối nghĩa tình phục vụ Nhân dân.',
  },
];

export const CHECKIN_FRAMES: CheckinFrameOption[] = [
  {
    id: 'frame-nhatruyenthong',
    name: 'Nhà Truyền Thống Phường Thủ Dầu Một',
    location: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    bgImage: '/assets/hcm-space/nha-truyen-thong-mat-tien-chuan.jpg',
    accentColor: '#751D2C',
  },
  {
    id: 'frame-chuahoikhanh',
    name: 'Tổ Đình Chùa Hội Khánh (Khu lưu niệm Cụ Phó bảng)',
    location: 'Số 35 Bác sĩ Yersin, Phường Thủ Dầu Một, TP.HCM',
    bgImage: '/assets/hcm-space/nha-viec-phu-cuong-goc.jpg',
    accentColor: '#8B2332',
  },
  {
    id: 'frame-benbachdang',
    name: 'Công Viên Bến Bạch Đằng & Đường Sách Đất Thủ',
    location: 'Ven sông Sài Gòn · Phường Thủ Dầu Một, TP.HCM',
    bgImage: '/assets/hcm-space/duong-sach.jpg',
    accentColor: '#1E4D3B',
  },
  {
    id: 'frame-khupho',
    name: 'Không Gian Văn Hóa Hồ Chí Minh Khu Phố Văn Minh',
    location: 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
    bgImage: '/assets/hcm-space/khu-pho.jpg',
    accentColor: '#6B1F2E',
  },
];

export const CHECKIN_QUOTES: string[] = [
  '“Không có gì quý hơn độc lập, tự do.”',
  '“Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh.”',
  '“Một tấm gương sống còn có giá trị hơn một trăm bài diễn văn tuyên truyền.”',
  '“Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.”',
  '“Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.”',
  '“Dân vận khéo thì việc gì cũng thành công.”',
];
