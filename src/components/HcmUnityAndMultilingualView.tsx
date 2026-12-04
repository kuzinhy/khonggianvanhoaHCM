import React, { useEffect, useState } from 'react';
import {
  Globe2,
  HeartHandshake,
  Landmark,
  Languages,
  Quote,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';

type LangCode = 'vi' | 'en' | 'zh';

interface MultilingualPack {
  lang: LangCode;
  label: string;
  speechLang: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  unescoHeading: string;
  unescoText: string;
  bioHeading: string;
  milestones: Array<{ period: string; title: string; detail: string }>;
  quotesHeading: string;
  quotes: Array<{ text: string; source: string }>;
  localHeading: string;
  localBody: string;
}

const MULTILINGUAL_PACKS: Record<LangCode, MultilingualPack> = {
  vi: {
    lang: 'vi',
    label: 'Tiếng Việt',
    speechLang: 'vi-VN',
    eyebrow: 'KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH · PHƯỜNG THỦ DẦU MỘT, TP. HỒ CHÍ MINH',
    heroTitle: 'Chủ tịch Hồ Chí Minh — Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất',
    heroSubtitle:
      'Cổng di sản số đa ngôn ngữ giới thiệu cuộc đời, sự nghiệp, tư tưởng nhân văn của Chủ tịch Hồ Chí Minh và giá trị đại đoàn kết dân tộc – tôn giáo tại Phường Thủ Dầu Một, Thành phố Hồ Chí Minh.',
    unescoHeading: 'Nghị quyết UNESCO 24C/18.65 (1987)',
    unescoText:
      'Đại hội đồng UNESCO khóa 24 tôn vinh Chủ tịch Hồ Chí Minh là “Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất của Việt Nam”, người đã cống hiến trọn đời vì hòa bình, độc lập dân tộc, dân chủ và tiến bộ xã hội của các dân tộc trên thế giới.',
    bioHeading: '05 Chặng đường Lịch sử Cốt lõi (1890 – 1969)',
    milestones: [
      { period: '1890 – 1911', title: 'Quê hương Nghệ An & chí lớn cứu nước', detail: 'Sinh ngày 19/05/1890 tại Hoàng Trù – Làng Sen; học tại Huế, dạy học ở Trường Dục Thanh (Phan Thiết) và vào Sài Gòn.' },
      { period: '1911 – 1920', title: 'Rời Bến Nhà Rồng & tìm thấy con đường cứu nước', detail: 'Ngày 05/06/1911 rời Bến Nhà Rồng; lao động tại Pháp, châu Phi, Mỹ, Anh; gửi Yêu sách Versailles (1919); đọc Luận cương Lênin & dự Đại hội Tours (1920).' },
      { period: '1921 – 1930', title: 'Truyền bá lý luận & sáng lập Đảng Cộng sản Việt Nam', detail: 'Ra báo Le Paria (1922), báo Thanh niên (1925), viết Đường Kách mệnh (1927), chủ trì thành lập Đảng Cộng sản Việt Nam (03/02/1930).' },
      { period: '1941 – 1954', title: 'Cách mạng Tháng Tám & Chiến thắng Điện Biên Phủ', detail: 'Trở về Pác Bó (28/01/1941), lập Mặt trận Việt Minh, đọc Tuyên ngôn Độc lập (02/09/1945) và lãnh đạo 9 năm kháng chiến chống Pháp toàn thắng (07/05/1954).' },
      { period: '1954 – 1969', title: 'Xây dựng đất nước & Di chúc bất hủ', detail: 'Sống thanh bạch tại Nhà sàn Phủ Chủ tịch, khẳng định chân lý “Không có gì quý hơn độc lập, tự do” (1966) và để lại Bản Di chúc thiêng liêng (1969).' },
    ],
    quotesHeading: '04 Thông điệp Nhân văn Bất hủ',
    quotes: [
      { text: 'Không có gì quý hơn độc lập, tự do.', source: 'Lời kêu gọi ngày 17/07/1966 — Hồ Chí Minh Toàn tập, tập 15' },
      { text: 'Đoàn kết, đoàn kết, đại đoàn kết / Thành công, thành công, đại thành công.', source: 'Hồ Chí Minh Toàn tập, tập 13' },
      { text: 'Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người.', source: 'Hồ Chí Minh Toàn tập, tập 11' },
      { text: 'Dân vận kém thì việc gì cũng kém. Dân vận khéo thì việc gì cũng thành công.', source: 'Bài báo Dân vận (15/10/1949) — Hồ Chí Minh Toàn tập, tập 6' },
    ],
    localHeading: 'Phường Thủ Dầu Một — Thành phố Hồ Chí Minh nghĩa tình',
    localBody:
      'Gắn bó sâu nặng với dấu ấn cụ Phó bảng Nguyễn Sinh Sắc tại Chùa Hội Khánh (1923–1926), Phường Thủ Dầu Một ngày nay tự hào kiến tạo Không gian Văn hóa Hồ Chí Minh kết nối cộng đồng đa dân tộc, đa tôn giáo và bạn bè quốc tế.',
  },
  en: {
    lang: 'en',
    label: 'English',
    speechLang: 'en-US',
    eyebrow: 'HO CHI MINH CULTURAL SPACE · THU DAU MOT WARD, HO CHI MINH CITY',
    heroTitle: 'President Ho Chi Minh — National Liberation Hero and Great Man of Culture',
    heroSubtitle:
      'A trilingual digital heritage portal introducing the life, revolutionary career, humanistic thought of President Ho Chi Minh, and the spirit of ethnic & interfaith solidarity in Thu Dau Mot Ward, Ho Chi Minh City.',
    unescoHeading: 'UNESCO Resolution 24C/18.65 (1987)',
    unescoText:
      'The 24th UNESCO General Conference honored President Ho Chi Minh as a “Hero of National Liberation and Great Man of Culture of Viet Nam” for his lifelong devotion to peace, national independence, democracy, and social progress worldwide.',
    bioHeading: '05 Key Historical Chapters (1890 – 1969)',
    milestones: [
      { period: '1890 – 1911', title: 'Homeland Roots & Patriotic Aspiration', detail: 'Born on May 19, 1890 in Nghe An; studied in Hue, taught at Duc Thanh School (Phan Thiet), and arrived in Saigon to seek a new path for national salvation.' },
      { period: '1911 – 1920', title: 'Departure from Nha Rong Wharf & Global Journey', detail: 'Departed Saigon on June 5, 1911; worked across France, Africa, the United States, and the UK; submitted the 8-Point Petition at Versailles (1919) and co-founded the French Communist Party (1920).' },
      { period: '1921 – 1930', title: 'Journalism & Founding of the Communist Party of Viet Nam', detail: 'Founded Le Paria (1922) and Thanh Nien newspaper (1925), authored The Revolutionary Path (1927), and chaired the founding conference of the Communist Party of Viet Nam (Feb 3, 1930).' },
      { period: '1941 – 1954', title: 'August Revolution & Dien Bien Phu Victory', detail: 'Returned to Pac Bo (Jan 28, 1941), founded the Viet Minh Front, proclaimed the Declaration of Independence (Sep 2, 1945), and led the resistance to victory at Dien Bien Phu (May 7, 1954).' },
      { period: '1954 – 1969', title: 'Nation Building & The Sacred Testament', detail: 'Lived humbly at the Stilt House in Ha Noi, affirmed the immortal truth “Nothing is more precious than independence and freedom” (1966), and left behind his historic Testament (1969).' },
    ],
    quotesHeading: '04 Immortal Humanistic Messages',
    quotes: [
      { text: 'Nothing is more precious than independence and freedom.', source: 'Appeal of July 17, 1966 — Ho Chi Minh Complete Works, Vol. 15' },
      { text: 'Unity, unity, great unity; Success, success, great success.', source: 'Ho Chi Minh Complete Works, Vol. 13' },
      { text: 'For the benefit of ten years, plant trees; for the benefit of a hundred years, cultivate people.', source: 'Ho Chi Minh Complete Works, Vol. 11' },
      { text: 'All nations in the world are born equal; every nation has the right to live, to be happy, and to be free.', source: 'Declaration of Independence (September 2, 1945)' },
    ],
    localHeading: 'Thu Dau Mot Ward — A Culturally Rich Hub of Ho Chi Minh City',
    localBody:
      'Deeply connected to the legacy of Deputy Laureate Nguyen Sinh Sac at Hoi Khanh Pagoda (1923–1926), Thu Dau Mot Ward welcomes residents, international specialists, and visitors to experience a living Ho Chi Minh Cultural Space.',
  },
  zh: {
    lang: 'zh',
    label: '中文 (Tiếng Hoa)',
    speechLang: 'zh-CN',
    eyebrow: '胡志明文化空间 · 胡志明市土龙木坊',
    heroTitle: '胡志明主席——民族解放英雄与杰出文化名人',
    heroSubtitle:
      '三语数字化文化遗产平台，全面介绍胡志明主席的生平、革命事业、人文思想，以及胡志明市土龙木坊的民族大团结与宗教和谐精神。',
    unescoHeading: '联合国教科文组织 24C/18.65 号决议（1987年）',
    unescoText:
      '联合国教科文组织第24届大会通过决议，尊称胡志明主席为“越南民族解放英雄和杰出文化名人”，表彰他毕生为世界各民族的和平、独立、民主与社会进步作出的卓越贡献。',
    bioHeading: '五个核心历史时期（1890 – 1969）',
    milestones: [
      { period: '1890 – 1911', title: '故乡义安与立志救国', detail: '1890年5月19日生于义安省金莲村；先后在顺化求学、潘切育青学校任教，并赴西贡准备出国探寻救国道路。' },
      { period: '1911 – 1920', title: '告别龙屋港与十年海外求索', detail: '1911年6月5日从西贡龙屋港启程，足迹遍及法国、非洲、美国与英国；1919年向凡尔赛和会递交八点要求，1920年参与创建法国共产党。' },
      { period: '1921 – 1930', title: '传播革命理论与创立越南共产党', detail: '创办《受苦人报》（1922）与《青年报》（1925），撰写《革命之路》（1927），并于1930年2月3日主持成立越南共产党。' },
      { period: '1941 – 1954', title: '领导八月革命与奠边府大捷', detail: '1941年1月28日回国驻足北坡，成立越盟阵线，1945年9月2日宣读《独立宣言》，并领导抗法战争取得1954年奠边府历史性胜利。' },
      { period: '1954 – 1969', title: '建设国家与不朽《遗嘱》', detail: '在河内主席府简朴高脚屋生活工作，1966年发出“没有什么比独立、自由更可贵”的伟大号召，1969年留下光辉《遗嘱》。' },
    ],
    quotesHeading: '四句不朽人文名言',
    quotes: [
      { text: '没有什么比独立、自由更可贵。', source: '1966年7月17日号召书 — 《胡志明全集》第15卷' },
      { text: '团结，团结，大团结；成功，成功，大成功。', source: '《胡志明全集》第13卷' },
      { text: '十年树木，百年树人。', source: '《胡志明全集》第11卷' },
      { text: '群众工作做得不好，什么事都做不好；群众工作做得巧，什么事都能成功。', source: '《民运》（1949年10月15日）— 《胡志明全集》第6卷' },
    ],
    localHeading: '土龙木坊——胡志明市重情重义的文化家园',
    localBody:
      '胡志明主席父亲阮生色副榜曾于1923至1926年在土龙木会庆寺教书行医。今日土龙木坊诚挚连接越族、华族、高棉族同胞、各大宗教信众与国际友人，共建文明、现代、深情的胡志明文化空间。',
  },
};

interface UnityTheme {
  id: string;
  group: string;
  title: string;
  imageUrl: string;
  hcmQuote: string;
  quoteSource: string;
  localStory: string;
  practicalModels: string[];
}

const UNITY_THEMES_5: UnityTheme[] = [
  {
    id: 'phat-giao',
    group: 'Phật giáo · Tốt đời, đẹp đạo',
    title: 'Bác Hồ với Phật giáo & Dấu ấn Chùa Hội Khánh (Thủ Dầu Một)',
    imageUrl: '/assets/hcm-space/bao-tang-tdt.jpg',
    hcmQuote:
      'Phật giáo Việt Nam với dân tộc như hình với bóng, tuy hai mà một. Các vị tăng ni và đồng bào Phật tử luôn đồng hành cùng dân tộc trong sự nghiệp dựng nước và giữ nước.',
    quoteSource: 'Tư tưởng Đại đoàn kết Hồ Chí Minh — Hồ Chí Minh Toàn tập, tập 4 & tập 11',
    localStory:
      'Tại Chùa Hội Khánh (số 35 Yersin, Phường Thủ Dầu Một), cụ Phó bảng Nguyễn Sinh Sắc — thân sinh Chủ tịch Hồ Chí Minh — từng cùng Hòa thượng Từ Văn lập Hội Danh dự yêu nước (1923–1926), gieo mầm tinh thần từ bi cứu khổ gắn liền với lòng yêu nước nồng nàn.',
    practicalModels: [
      'Không gian trưng bày tư liệu về Bác Hồ & Cụ Phó bảng Nguyễn Sinh Sắc tại khuôn viên chùa',
      'Bếp cơm từ thiện, học bổng khuyến học và chăm lo người già neo đơn tại phường',
    ],
  },
  {
    id: 'cong-giao',
    group: 'Công giáo · Kính Chúa, yêu nước',
    title: 'Bác Hồ với Đồng bào Công giáo & Tinh thần bác ái Phú Cường',
    imageUrl: '/assets/hcm-space/khu-pho.jpg',
    hcmQuote:
      'Lương giáo đoàn kết, toàn dân đoàn kết, cả nước một lòng... Thực hiện tốt lời dạy kính Chúa, yêu nước, sống phúc âm giữa lòng dân tộc.',
    quoteSource: 'Thư gửi đồng bào Công giáo nhân dịp Lễ Giáng sinh, Hồ Chí Minh Toàn tập, tập 4 & tập 10',
    localStory:
      'Ngay từ những năm đầu lập nước, Chủ tịch Hồ Chí Minh luôn gửi thư chúc mừng đồng bào Công giáo dịp Noel và khẳng định quyền tự do tín ngưỡng là một trong 6 nhiệm vụ cấp bách ngày 03/09/1945. Tại khu vực Nhà thờ Chánh tòa Phú Cường (Phường Thủ Dầu Một), đồng bào giáo dân tích cực tham gia công tác bác ái xã hội và xây dựng khu phố văn minh.',
    practicalModels: [
      'Phối hợp thăm hỏi, tặng quà gia đình khó khăn không phân biệt lương – giáo dịp lễ, Tết',
      'Xây dựng tuyến đường sáng – xanh – sạch – đẹp, an toàn trật tự khu vực trung tâm Phú Cường',
    ],
  },
  {
    id: 'ton-giao-ban',
    group: 'Cao Đài · Tin Lành · Tịnh độ Cư sĩ',
    title: 'Tự do tín ngưỡng và đoàn kết các tôn giáo chung tay dựng nước',
    imageUrl: '/assets/hcm-space/hoasen.png',
    hcmQuote:
      'Chính phủ tuyên bố: Tín ngưỡng tự do và lương giáo đoàn kết. Ai có lòng yêu nước, thương dân đều là anh em một nhà.',
    quoteSource: 'Phiên họp đầu tiên Hội đồng Chính phủ (03/09/1945), Hồ Chí Minh Toàn tập, tập 4',
    localStory:
      'Các thánh thất Cao Đài, hội thánh Tin Lành, Tịnh độ Cư sĩ Phật hội trên địa bàn Thủ Dầu Một và TP. Hồ Chí Minh luôn phát huy truyền thống hướng thiện, khám chữa bệnh đông y miễn phí và đồng hành xây dựng Không gian Văn hóa Hồ Chí Minh tại cơ sở thờ tự.',
    practicalModels: [
      'Phòng thuốc Nam từ thiện phục vụ miễn phí cho người dân lao động',
      'Tủ sách “Tốt đời, đẹp đạo” kết nối mã QR đọc lời Bác dạy tại cơ sở tôn giáo',
    ],
  },
  {
    id: 'nguoi-hoa',
    group: 'Đồng bào Người Hoa · Hội quán & Doanh nhân',
    title: 'Gắn kết cộng đồng người Hoa tại Thủ Dầu Một – Sài Gòn – Chợ Lớn',
    imageUrl: '/assets/hcm-space/duong-sach.jpg',
    hcmQuote:
      'Đồng bào các dân tộc anh em ruột thịt, cùng chung một Tổ quốc, cùng hưởng quyền lợi và làm tròn nghĩa vụ xây dựng đất nước giàu mạnh.',
    quoteSource: 'Tư tưởng Đại đoàn kết dân tộc — Hồ Chí Minh Toàn tập, tập 4 & tập 12',
    localStory:
      'Cộng đồng đồng bào người Hoa tại Thủ Dầu Một – Phú Cường (gắn với các Hội quán, Miếu Bà Thiên Hậu và giới thương nhân truyền thống) có đóng góp quan trọng vào kinh tế, văn hóa, lễ hội nghĩa tình và các hoạt động thiện nguyện, cứu trợ cộng đồng.',
    practicalModels: [
      'Cung cấp nội dung & thuyết minh tiếng Hoa (中文) ngay trên Cổng Không gian Văn hóa Hồ Chí Minh số',
      'Phát huy giá trị lễ hội truyền thống văn minh, miễn phí đồ ăn, nước uống phục vụ du khách thập phương',
    ],
  },
  {
    id: 'cac-dan-toc',
    group: '54 Dân tộc anh em · Đồng bào Khmer & Dân tộc thiểu số',
    title: 'Bình đẳng, đoàn kết, tương trợ giữa các dân tộc Việt Nam',
    imageUrl: '/assets/hcm-space/relic_thac_lenin.jpg',
    hcmQuote:
      'Đồng bào Kinh hay Thổ, Mường hay Mán, Gia Rai hay Ê Đê, Xê Đăng hay Ba Na và các dân tộc thiểu số khác, đều là con cháu Việt Nam, đều là anh em ruột thịt. Chúng ta sống chết có nhau, sướng khổ cùng nhau, no đói giúp nhau.',
    quoteSource: 'Thư gửi Đại hội các dân tộc thiểu số miền Nam tại Pleiku (19/04/1946), Hồ Chí Minh Toàn tập, tập 4',
    localStory:
      'Từ vùng căn cứ địa Việt Bắc với đồng bào Tày, Nùng, Dao đến miền Nam với đồng bào Khmer, Chăm, S’tiêng..., tình thương bao la của Bác Hồ là sợi dây kết nối bền chặt 54 dân tộc anh em cùng phát triển văn hóa, giáo dục và nâng cao đời sống tại TP. Hồ Chí Minh.',
    practicalModels: [
      'Chăm lo học bổng, việc làm và bảo tồn bản sắc văn hóa cho hộ đồng bào dân tộc thiểu số đang sinh sống, làm việc tại phường',
      'Giao lưu văn nghệ – ẩm thực cộng đồng dịp Ngày hội Đại đoàn kết toàn dân tộc 18/11',
    ],
  },
];

export const HcmUnityAndMultilingualView: React.FC = () => {
  const [sectionTab, setSectionTab] = useState<'MULTILINGUAL' | 'UNITY'>('MULTILINGUAL');
  const [lang, setLang] = useState<LangCode>('vi');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const pack = MULTILINGUAL_PACKS[lang];

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const text = [
      pack.heroTitle,
      pack.heroSubtitle,
      pack.unescoHeading,
      pack.unescoText,
      ...pack.quotes.map((q) => q.text),
      pack.localBody,
    ].join('. ');
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = pack.speechLang;
    utter.rate = 0.96;
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="space-y-5">
      {/* Header chuyển đổi giữa Đa ngôn ngữ & Đại đoàn kết Tôn giáo */}
      <div className="rounded-3xl border border-amber-200 bg-gradient-to-r from-[#FFFBF2] via-white to-[#EFF6FF] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
            <Globe2 className="h-3.5 w-3.5" /> Hội nhập Quốc tế &amp; Đại đoàn kết Dân tộc – Tôn giáo TP. Hồ Chí Minh
          </p>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            Triển lãm Đa ngôn ngữ (Việt – Anh – Hoa) &amp; Không gian “Tốt đời, đẹp đạo”
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Mở rộng sức lan tỏa di sản Hồ Chí Minh đến du khách, chuyên gia quốc tế, đồng bào người Hoa và các cơ sở tôn giáo trên địa bàn Phường Thủ Dầu Một, TP. Hồ Chí Minh.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSectionTab('MULTILINGUAL')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold cursor-pointer ${
              sectionTab === 'MULTILINGUAL'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-blue-50'
            }`}
          >
            <Languages className="h-4 w-4" /> Triển lãm Việt · Anh · Hoa
          </button>
          <button
            type="button"
            onClick={() => setSectionTab('UNITY')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold cursor-pointer ${
              sectionTab === 'UNITY'
                ? 'bg-rose-700 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-rose-50'
            }`}
          >
            <HeartHandshake className="h-4 w-4" /> Đại đoàn kết Tôn giáo – Dân tộc
          </button>
        </div>
      </div>

      {sectionTab === 'MULTILINGUAL' ? (
        <div className="space-y-4">
          {/* Thanh chọn 3 ngôn ngữ & Thuyết minh đa ngôn ngữ */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(['vi', 'en', 'zh'] as LangCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                    }
                    setIsSpeaking(false);
                    setLang(code);
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-extrabold cursor-pointer transition-colors ${
                    lang === code
                      ? 'bg-rose-700 text-white shadow-2xs'
                      : 'border border-slate-200 bg-[#F8FBFF] text-slate-800 hover:bg-rose-50'
                  }`}
                >
                  {MULTILINGUAL_PACKS[code].label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleToggleSpeak}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold cursor-pointer ${
                isSpeaking
                  ? 'bg-rose-700 text-white'
                  : 'border border-blue-200 bg-[#EFF6FF] text-blue-800 hover:bg-blue-100'
              }`}
            >
              {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              {isSpeaking ? 'Stop Audio / Dừng đọc' : `Audio Guide (${pack.label})`}
            </button>
          </div>

          {/* Nội dung triển lãm theo ngôn ngữ chọn */}
          <article className="rounded-3xl border border-blue-200 bg-white p-5 sm:p-7 shadow-2xs space-y-6">
            <div className="flex flex-col md:flex-row gap-5 items-center">
              <img
                src="/assets/hcm-space/chandungbac.png"
                alt={pack.heroTitle}
                className="h-48 w-44 shrink-0 rounded-2xl object-cover border-2 border-amber-300 bg-[#FFFDF7] shadow-sm"
              />
              <div className="space-y-2.5">
                <p className="text-[11px] font-black uppercase tracking-wider text-rose-700">{pack.eyebrow}</p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">{pack.heroTitle}</h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{pack.heroSubtitle}</p>
                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-1">
                  <p className="text-xs font-extrabold text-rose-800">{pack.unescoHeading}</p>
                  <p className="text-xs text-slate-800 leading-relaxed">{pack.unescoText}</p>
                </div>
              </div>
            </div>

            {/* 5 Chặng đường */}
            <div className="space-y-2.5">
              <h4 className="text-sm font-extrabold text-blue-900 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-amber-600" /> {pack.bioHeading}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {pack.milestones.map((m) => (
                  <div key={m.period} className="rounded-2xl border border-slate-200 bg-[#FBFDFF] p-4 space-y-1.5">
                    <span className="inline-block rounded-md bg-rose-700 px-2 py-0.5 text-[10.5px] font-black text-white">
                      {m.period}
                    </span>
                    <p className="text-xs sm:text-[13px] font-extrabold text-slate-900">{m.title}</p>
                    <p className="text-xs text-slate-700 leading-relaxed">{m.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Thông điệp bất hủ */}
            <div className="space-y-2.5">
              <h4 className="text-sm font-extrabold text-rose-900 flex items-center gap-1.5">
                <Quote className="h-4 w-4" /> {pack.quotesHeading}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {pack.quotes.map((q, idx) => (
                  <blockquote
                    key={idx}
                    className="rounded-2xl border border-amber-200 bg-[#FFFDF8] p-4 space-y-1.5"
                  >
                    <p className="text-xs sm:text-sm font-semibold italic text-slate-900 leading-relaxed">
                      &ldquo;{q.text}&rdquo;
                    </p>
                    <footer className="text-[11px] font-semibold text-slate-500">— {q.source}</footer>
                  </blockquote>
                ))}
              </div>
            </div>

            {/* Thông điệp Thủ Dầu Một */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-1">
              <p className="text-xs sm:text-sm font-extrabold text-emerald-950 flex items-center gap-1.5">
                <Landmark className="h-4 w-4 text-emerald-700" /> {pack.localHeading}
              </p>
              <p className="text-xs sm:text-[13px] text-slate-800 leading-relaxed">{pack.localBody}</p>
            </div>
          </article>
        </div>
      ) : (
        /* KHÔNG GIAN ĐẠI ĐOÀN KẾT DÂN TỘC – TÔN GIÁO */
        <div className="space-y-4">
          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 text-xs sm:text-sm text-rose-950 flex items-start gap-3">
            <Users className="h-5 w-5 text-rose-700 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Thực hiện chủ trương của Thành ủy &amp; Ủy ban MTTQ Việt Nam TP. Hồ Chí Minh, Không gian Văn hóa Hồ Chí Minh lan tỏa sâu rộng vào các cơ sở tôn giáo, hội quán và cộng đồng 54 dân tộc anh em trên tinh thần <strong>“Tốt đời, đẹp đạo — Đại đoàn kết toàn dân tộc”</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {UNITY_THEMES_5.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3.5">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-32 sm:h-28 w-full sm:w-32 shrink-0 rounded-2xl object-cover border border-amber-200 bg-[#FBF5EA]"
                      loading="lazy"
                    />
                    <div className="space-y-1">
                      <span className="inline-block rounded-md bg-rose-700 px-2 py-0.5 text-[10px] font-extrabold text-white">
                        {item.group}
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">{item.title}</h3>
                      <p className="text-xs text-slate-700 leading-relaxed">{item.localStory}</p>
                    </div>
                  </div>

                  <blockquote className="rounded-2xl border border-amber-200 bg-[#FFFDF7] p-3.5 space-y-1">
                    <p className="text-xs italic font-semibold text-slate-900 leading-relaxed">
                      &ldquo;{item.hcmQuote}&rdquo;
                    </p>
                    <footer className="text-[10.5px] font-semibold text-slate-500">— {item.quoteSource}</footer>
                  </blockquote>
                </div>

                <div className="rounded-2xl bg-emerald-50/50 border border-emerald-100 p-3 space-y-1 text-xs">
                  <p className="font-extrabold text-emerald-950">Mô hình gắn kết thực tiễn tại Phường Thủ Dầu Một:</p>
                  <ul className="space-y-1 text-slate-800">
                    {item.practicalModels.map((m, i) => (
                      <li key={i}>• {m}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
