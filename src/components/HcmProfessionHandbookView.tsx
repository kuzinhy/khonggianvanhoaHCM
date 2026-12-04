import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  Printer,
  Quote,
  Shield,
  Stethoscope,
  Users,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react';
import { hcmVoiceService } from '../services/hcmVoiceService';

interface ProfessionGuide {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  coreQuote: string;
  quoteSource: string;
  context: string;
  actionStandards: string[];
  suggestedCommitments: string[];
}

const PROFESSION_GUIDES: ProfessionGuide[] = [
  {
    id: 'can-bo',
    name: 'Cán bộ, Công chức, Viên chức & Đảng viên',
    shortName: 'Cán bộ – Công chức',
    badge: 'Công vụ · Phục vụ Nhân dân',
    icon: Briefcase,
    coreQuote:
      'Việc gì lợi cho dân, ta phải hết sức làm. Việc gì hại đến dân, ta phải hết sức tránh. Chúng ta phải yêu dân, kính dân thì dân mới yêu ta, kính ta.',
    quoteSource: 'Thư gửi Ủy ban nhân dân các kỳ, tỉnh, huyện và làng (17/10/1945), Hồ Chí Minh Toàn tập, tập 4',
    context:
      'Viết ngay sau Cách mạng Tháng Tám khi chính quyền cách mạng vừa thành lập, Bác căn dặn đội ngũ cán bộ phải thực sự là "công bộc của dân", tuyệt đối tránh cậy thế, hủ hóa, cửa quyền.',
    actionStandards: [
      'Giải quyết thủ tục hành chính tại Trung tâm Phục vụ Hành chính công đúng hẹn, minh bạch, tận tụy, không gây phiền hà.',
      'Thực hành nghiêm phương châm "Óc nghĩ, mắt trông, tai nghe, chân đi, miệng nói, tay làm" (Dân vận, 1949).',
      'Kiên quyết chống chủ nghĩa cá nhân, lãng phí thời gian, ngân sách công; nêu gương theo 05 điều Quy định 144-QĐ/TW.',
      'Định kỳ tự soi, tự sửa trong sinh hoạt Chi bộ; nói đi đôi với làm, gắn bó mật thiết với khu phố và người dân.',
    ],
    suggestedCommitments: [
      'Giải quyết 100% hồ sơ thuộc trách nhiệm đúng và trước hạn, không để người dân phải đi lại nhiều lần.',
      'Mỗi tháng dành ít nhất 02 buổi đi cơ sở, lắng nghe và tham mưu giải quyết kịp thời kiến nghị của Nhân dân khu phố.',
      'Thực hành tiết kiệm điện, giấy, thời gian làm việc và ứng dụng hiệu quả chuyển đổi số trong công vụ.',
      'Chủ động tự học 01 chuyên đề Tư tưởng Hồ Chí Minh / Quy định 144-QĐ/TW mỗi tháng và chia sẻ trong sinh hoạt Chi bộ.',
    ],
  },
  {
    id: 'y-te',
    name: 'Thầy thuốc, Y bác sĩ & Nhân viên Y tế',
    shortName: 'Ngành Y tế',
    badge: 'Y đức · Lương y như từ mẫu',
    icon: Stethoscope,
    coreQuote:
      'Người bệnh phó thác tính mệnh của họ nơi các cô, các chú. Chính phủ phó thác cho các cô, các chú việc chữa bệnh tật và giữ sức khỏe cho đồng bào. Đó là một nhiệm vụ rất vẻ vang. Vì vậy, cán bộ cần phải thương yêu, săn sóc người bệnh như anh em ruột thịt của mình, coi họ đau đớn cũng như mình đau đớn. "Lương y phải như từ mẫu".',
    quoteSource: 'Thư gửi Hội nghị cán bộ y tế (27/02/1955), Hồ Chí Minh Toàn tập, tập 9',
    context:
      'Nhân Hội nghị cán bộ y tế toàn quốc ngày 27/02/1955 — nay trở thành Ngày Thầy thuốc Việt Nam — Bác đặt y đức và tình thương người bệnh lên hàng đầu của nền y học Việt Nam.',
    actionStandards: [
      'Đón tiếp, thăm khám và tư vấn cho người bệnh, người cao tuổi tại Trạm Y tế phường và các cơ sở y tế bằng thái độ ân cần, chu đáo.',
      'Không ngừng nâng cao trình độ chuyên môn, kết hợp y học hiện đại với y học cổ truyền trong chăm sóc sức khỏe ban đầu.',
      'Chủ động y tế dự phòng, phòng chống dịch bệnh và chăm sóc sức khỏe miễn phí cho hộ nghèo, gia đình chính sách.',
      'Giữ gìn y đức trong sáng, trung thực, đoàn kết đồng nghiệp vì sức khỏe cộng đồng.',
    ],
    suggestedCommitments: [
      'Thực hiện chuẩn mực giao tiếp "Đến đón tiếp niềm nở, ở chăm sóc tận tình, về dặn dò chu đáo" với mọi bệnh nhân.',
      'Tham gia ít nhất 02 đợt khám bệnh, cấp thuốc, tư vấn sức khỏe miễn phí cho người cao tuổi và hộ khó khăn trên địa bàn phường.',
      'Cập nhật thường xuyên kiến thức chuyên môn và hồ sơ sức khỏe điện tử phục vụ người dân nhanh chóng, chính xác.',
    ],
  },
  {
    id: 'giao-duc',
    name: 'Nhà giáo, Cán bộ Quản lý Giáo dục',
    shortName: 'Ngành Giáo dục',
    badge: 'Trồng người · Dạy tốt – Học tốt',
    icon: GraduationCap,
    coreQuote:
      'Vì lợi ích mười năm thì phải trồng cây, vì lợi ích trăm năm thì phải trồng người... Dù khó khăn đến đâu cũng phải tiếp tục thi đua dạy tốt và học tốt.',
    quoteSource: 'Nói chuyện lớp học chính trị giáo viên (13/09/1958) & Thư gửi ngành Giáo dục (15/10/1968), Hồ Chí Minh Toàn tập, tập 11 & 15',
    context:
      'Suốt đời mình, Bác coi giáo dục là quốc sách hàng đầu và dành tình cảm trân quý đặc biệt cho đội ngũ "những anh hùng vô danh" lặng lẽ gieo chữ, rèn nhân cách cho thế hệ trẻ.',
    actionStandards: [
      'Mỗi thầy cô giáo là một tấm gương đạo đức, tự học và sáng tạo cho học sinh noi theo.',
      'Gắn giáo dục tri thức với rèn luyện "5 Điều Bác Hồ dạy", lòng yêu nước, kỹ năng số và lối sống nghĩa tình.',
      'Xây dựng trường học hạnh phúc, Không gian Văn hóa Hồ Chí Minh sinh động ngay tại thư viện và lớp học.',
      'Quan tâm, nâng đỡ học sinh có hoàn cảnh khó khăn, không để em nào bị bỏ lại phía sau.',
    ],
    suggestedCommitments: [
      'Lồng ghép ít nhất 02 mẩu chuyện kể hoặc tư liệu trực quan về Bác Hồ vào tiết sinh hoạt lớp/chào cờ mỗi tháng.',
      'Đổi mới bài giảng gắn với chuyển đổi số và hướng dẫn học sinh sử dụng Không gian Văn hóa Hồ Chí Minh trực tuyến.',
      'Đồng hành, phụ đạo miễn phí và kết nối học bổng hỗ trợ học sinh có hoàn cảnh khó khăn tại trường.',
    ],
  },
  {
    id: 'cong-nhan',
    name: 'Công nhân, Công đoàn & Người lao động',
    shortName: 'Công nhân – Công đoàn',
    badge: 'Sáng tạo · Năng suất · Kỷ luật',
    icon: Wrench,
    coreQuote:
      'Giai cấp công nhân ta có tinh thần cách mạng triệt để, có kỷ luật chặt chẽ, có tinh thần đoàn kết rộng rãi... Thi đua là yêu nước, yêu nước thì phải thi đua.',
    quoteSource: 'Lời kêu gọi Thi đua ái quốc (11/06/1948) & Bài nói chuyện với công nhân, Hồ Chí Minh Toàn tập, tập 5 & 12',
    context:
      'Từ chính trải nghiệm nhiều năm làm công nhân bến cảng, phụ bếp, thợ đốt lò tại Pháp, Mỹ, Anh, Bác hiểu sâu sắc sức mạnh sáng tạo và vai trò tiên phong của giai cấp công nhân.',
    actionStandards: [
      'Phát huy sáng kiến cải tiến kỹ thuật, nâng cao năng suất, đảm bảo an toàn lao động và tiết kiệm nguyên vật liệu.',
      'Xây dựng tác phong công nghiệp, kỷ luật lao động và tinh thần tương thân tương ái tại nhà máy, khu nhà trọ.',
      'Tổ chức Công đoàn chăm lo thiết thực đời sống vật chất, tinh thần và bảo vệ quyền lợi hợp pháp cho đoàn viên.',
      'Tích cực học tập nâng cao tay nghề, ngoại ngữ và kỹ năng số đáp ứng kinh tế đô thị hiện đại.',
    ],
    suggestedCommitments: [
      'Đề xuất ít nhất 01 sáng kiến tiết kiệm hoặc cải tiến quy trình làm việc mang lại hiệu quả thiết thực trong năm.',
      'Chấp hành nghiêm kỷ luật giờ giấc, an toàn vệ sinh lao động và tham gia xây dựng khu lưu trú công nhân văn minh.',
      'Tích cực tham gia các hoạt động an sinh, chăm lo công nhân khó khăn do Công đoàn cơ sở phát động.',
    ],
  },
  {
    id: 'phu-nu',
    name: 'Cán bộ, Hội viên Phụ nữ & Gia đình',
    shortName: 'Phụ nữ – Gia đình',
    badge: 'Trung hậu · Đảm đang · Nghĩa tình',
    icon: HeartHandshake,
    coreQuote:
      'Non sông gấm vóc Việt Nam do phụ nữ ta, trẻ cũng như già, ra sức dệt thêu mà thêm tốt đẹp, rực rỡ.',
    quoteSource: 'Thư gửi phụ nữ toàn quốc nhân kỷ niệm Hai Bà Trưng và Ngày Quốc tế Phụ nữ (08/03/1952), Hồ Chí Minh Toàn tập, tập 7',
    context:
      'Chủ tịch Hồ Chí Minh luôn đề cao quyền bình đẳng và vai trò to lớn của phụ nữ trong cả sự nghiệp đấu tranh giải phóng dân tộc lẫn xây dựng gia đình hạnh phúc, xã hội văn minh.',
    actionStandards: [
      'Thực hành nếp sống tiết kiệm, nuôi dạy con ngoan, xây dựng gia đình "5 không, 3 sạch" ấm no, bình đẳng, hạnh phúc.',
      'Lan tỏa các mô hình nhân ái: "Mẹ đỡ đầu", "Bếp ăn nghĩa tình", "Tuyến đường hoa phụ nữ tự quản", phân loại rác tại nguồn.',
      'Tự tin học tập, khởi nghiệp, làm chủ công nghệ số và tham gia tích cực công tác xã hội tại khu phố.',
      'Giữ gìn phẩm chất "Tự tin – Tự trọng – Trung hậu – Đảm đang" trong thời đại mới.',
    ],
    suggestedCommitments: [
      'Thực hành phân loại rác tại nguồn, trồng cây xanh và giữ gìn vệ sinh môi trường xanh – sạch – đẹp trước nhà và khu phố.',
      'Tham gia ít nhất 01 mô hình tiết kiệm, tương trợ phụ nữ và trẻ em có hoàn cảnh khó khăn tại chi hội.',
      'Xây dựng gia đình văn hóa, nêu gương nếp sống văn minh, hiếu thảo, nói lời hay làm việc tốt.',
    ],
  },
  {
    id: 'thanh-nien',
    name: 'Đoàn viên, Thanh niên & Sinh viên',
    shortName: 'Thanh niên – Sinh viên',
    badge: 'Xung kích · Khởi nghiệp · Tình nguyện',
    icon: Award,
    coreQuote:
      'Không có việc gì khó / Chỉ sợ lòng không bền / Đào núi và lấp biển / Quyết chí ắt làm nên... Đâu cần thanh niên có, việc gì khó có thanh niên.',
    quoteSource: 'Tặng Thanh niên xung phong (28/03/1951) & Đại hội Đoàn toàn quốc, Hồ Chí Minh Toàn tập, tập 7 & 13',
    context:
      'Bác luôn đặt trọn niềm tin vào thế hệ trẻ — "những người chủ tương lai của nước nhà", căn dặn thanh niên phải rèn luyện vừa "hồng" vừa "chuyên", không ngại gian khổ.',
    actionStandards: [
      'Tiên phong chuyển đổi số cộng đồng: hỗ trợ người cao tuổi thực hiện dịch vụ công trực tuyến và thanh toán không tiền mặt.',
      'Nuôi dưỡng khát vọng cống hiến, tự học suốt đời, khởi nghiệp đổi mới sáng tạo và bảo vệ nền tảng tư tưởng trên không gian mạng.',
      'Xung kích tình nguyện vì cộng đồng, bảo vệ môi trường đô thị và hiến máu nhân đạo.',
      'Sống đẹp, sống có lý tưởng, nói không với tệ nạn xã hội và tin giả.',
    ],
    suggestedCommitments: [
      'Tham gia Tổ công nghệ số cộng đồng hỗ trợ ít nhất 10 người dân/tháng sử dụng dịch vụ công trực tuyến và VNeID.',
      'Chia sẻ thông tin chính thống, lan tỏa câu chuyện đẹp mỗi ngày trên mạng xã hội và phản bác tin sai sự thật.',
      'Tham gia ít nhất 02 chiến dịch tình nguyện "Ngày Chủ nhật xanh" hoặc an sinh xã hội tại Phường Thủ Dầu Một.',
    ],
  },
  {
    id: 'llvt',
    name: 'Lực lượng Vũ trang (Công an – Quân đội – Dân quân)',
    shortName: 'Công an – Quân đội',
    badge: 'Trung với nước · Hiếu với dân',
    icon: Shield,
    coreQuote:
      'Quân đội ta trung với Đảng, hiếu với dân, sẵn sàng chiến đấu hy sinh vì độc lập, tự do của Tổ quốc... Đối với nhân dân, phải kính trọng, lễ phép; đối với công việc, phải tận tụy; đối với địch, phải cương quyết, khôn khéo.',
    quoteSource: 'Sáu điều Bác Hồ dạy Công an nhân dân (11/03/1948) & Kỷ niệm 20 năm QĐNDVN (22/12/1964), Hồ Chí Minh Toàn tập, tập 5 & 14',
    context:
      'Sáu điều dạy Công an nhân dân (1948) và lời khen ngợi Quân đội nhân dân (1964) là chuẩn mực bản lĩnh, kỷ luật và phẩm chất cao quý của lực lượng vũ trang nhân dân Việt Nam.',
    actionStandards: [
      'Giữ vững an ninh trật tự địa bàn, bảo vệ cuộc sống bình yên của Nhân dân; kiên quyết đấu tranh phòng chống tội phạm và lừa đảo mạng.',
      'Thường xuyên rèn luyện "Sáu điều Bác Hồ dạy Công an nhân dân" và phẩm chất "Bộ đội Cụ Hồ".',
      'Kính trọng, lễ phép, gần dân, sát cơ sở; sẵn sàng xung kích cứu hộ, hỗ trợ dân khi thiên tai, sự cố.',
      'Chấp hành nghiêm điều lệnh, kỷ luật, liêm khiết, cần kiệm và đoàn kết quân – dân cá nước.',
    ],
    suggestedCommitments: [
      'Thực hiện nghiêm 06 điều Bác Hồ dạy và phong cách ứng xử văn hóa, kính trọng, lễ phép khi tiếp xúc với Nhân dân.',
      'Tăng cường tuần tra giữ gìn an ninh khu phố và tuyên truyền phòng chống lừa đảo công nghệ cao cho người dân.',
      'Hoàn thành xuất sắc mọi nhiệm vụ trực sẵn sàng chiến đấu và hỗ trợ an sinh, cứu nạn tại cơ sở.',
    ],
  },
  {
    id: 'doanh-nhan',
    name: 'Doanh nhân, Hộ Kinh doanh & Công dân Đô thị',
    shortName: 'Doanh nhân – Công dân',
    badge: 'Tín nghĩa · Phụng sự xã hội',
    icon: Users,
    coreQuote:
      'Việc nước và việc nhà bao giờ cũng đi đôi với nhau. Nền kinh tế quốc dân thịnh vượng nghĩa là các sự kinh doanh của các nhà công nghiệp, thương nghiệp thịnh vượng.',
    quoteSource: 'Thư gửi giới Công thương Việt Nam (13/10/1945), Hồ Chí Minh Toàn tập, tập 4',
    context:
      'Ngay tháng đầu lập nước, ngày 13/10/1945 (nay là Ngày Doanh nhân Việt Nam), Chủ tịch Hồ Chí Minh đã viết thư khẳng định vai trò quan trọng của giới công thương đối với sự phồn vinh của Tổ quốc.',
    actionStandards: [
      'Kinh doanh trung thực, giữ chữ tín, tuân thủ pháp luật, nộp thuế đầy đủ và đảm bảo an toàn thực phẩm, bảo vệ môi trường.',
      'Chăm lo đời sống, thu nhập cho người lao động và xây dựng Không gian Văn hóa Hồ Chí Minh ngay tại doanh nghiệp.',
      'Đồng hành cùng địa phương trong các chương trình an sinh xã hội, khuyến học và phát triển đô thị văn minh.',
      'Chuyển đổi số sản xuất kinh doanh, nâng cao thương hiệu sản phẩm địa phương Đất Thủ – TP. Hồ Chí Minh.',
    ],
    suggestedCommitments: [
      'Cam kết kinh doanh minh bạch, đảm bảo chất lượng, giữ gìn vệ sinh trật tự đô thị và thực hiện đầy đủ nghĩa vụ thuế.',
      'Tích cực đồng hành đóng góp quỹ khuyến học, chăm lo hộ khó khăn tại Phường Thủ Dầu Một.',
      'Xây dựng môi trường làm việc văn hóa, tôn trọng và chăm lo phúc lợi thiết thực cho người lao động.',
    ],
  },
];

interface SavedCommitment {
  id: string;
  createdAt: string;
  fullName: string;
  unitName: string;
  roleTitle: string;
  professionId: string;
  professionName: string;
  selectedActions: string[];
  personalNote: string;
}

const COMMITMENT_STORAGE_KEY = 'hcm_tdm_commitments_144_v1';

export const HcmProfessionHandbookView: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(PROFESSION_GUIDES[0].id);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Form Phiếu Cam kết QĐ 144-QĐ/TW
  const [fullName, setFullName] = useState('');
  const [unitName, setUnitName] = useState('Phường Thủ Dầu Một, TP. Hồ Chí Minh');
  const [roleTitle, setRoleTitle] = useState('');
  const [checkedActions, setCheckedActions] = useState<Record<string, boolean>>({});
  const [personalNote, setPersonalNote] = useState('');
  const [savedList, setSavedList] = useState<SavedCommitment[]>(() => {
    try {
      const raw = localStorage.getItem(COMMITMENT_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedCommitment[]) : [];
    } catch {
      return [];
    }
  });
  const [activeCertificate, setActiveCertificate] = useState<SavedCommitment | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const activeGuide = useMemo(
    () => PROFESSION_GUIDES.find((g) => g.id === selectedId) || PROFESSION_GUIDES[0],
    [selectedId]
  );

  useEffect(() => {
    // Pre-check suggested commitments when switching profession
    const initial: Record<string, boolean> = {};
    activeGuide.suggestedCommitments.forEach((c) => {
      initial[c] = true;
    });
    setCheckedActions(initial);
  }, [activeGuide]);

  useEffect(() => {
    return () => {
      hcmVoiceService.stop();
    };
  }, []);

  useEffect(() => {
    if (!activeCertificate) {
      setQrDataUrl('');
      return;
    }
    const payload = `CAM KET QD144|${activeCertificate.fullName}|${activeCertificate.unitName}|${activeCertificate.professionName}|${activeCertificate.createdAt}|https://khonggianvanhoa-hcm.vercel.app/cam-nang-nganh-nghe`;
    void QRCode.toDataURL(payload, { width: 120, margin: 1 }).then(setQrDataUrl).catch(() => setQrDataUrl(''));
  }, [activeCertificate]);

  const handleSpeakGuide = async () => {
    const id = `prof-${activeGuide.id}`;
    if (speakingId === id) {
      hcmVoiceService.stop();
      setSpeakingId(null);
      return;
    }
    hcmVoiceService.stop();
    setSpeakingId(id);
    const text = `Lời Bác dạy dành cho ${activeGuide.name}. ${activeGuide.coreQuote}. Xuất xứ: ${activeGuide.quoteSource}. Bối cảnh: ${activeGuide.context}. Chuẩn mực hành động: ${activeGuide.actionStandards.join('. ')}`;
    try {
      await hcmVoiceService.speak(text);
    } catch {
      // Fallback handled in service
    } finally {
      setSpeakingId((prev) => (prev === id ? null : prev));
    }
  };

  const handleCopyQuote = async () => {
    const text = `[Lời Bác dạy — ${activeGuide.name}]\n“${activeGuide.coreQuote}”\n— ${activeGuide.quoteSource}\nKhông gian Văn hóa Hồ Chí Minh — Phường Thủ Dầu Một, TP. Hồ Chí Minh.`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(activeGuide.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Ignore
    }
  };

  const handleCreateCommitment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setFormNotice('Vui lòng nhập Họ và tên để lập Phiếu Cam kết tu dưỡng.');
      return;
    }
    const selectedActions = activeGuide.suggestedCommitments.filter((c) => checkedActions[c]);
    if (selectedActions.length === 0 && !personalNote.trim()) {
      setFormNotice('Vui lòng chọn ít nhất 01 nội dung hành động hoặc ghi việc làm cụ thể của bản thân.');
      return;
    }

    const record: SavedCommitment = {
      id: `cm-${Date.now()}`,
      createdAt: new Date().toLocaleDateString('vi-VN'),
      fullName: trimmedName,
      unitName: unitName.trim() || 'Phường Thủ Dầu Một, TP. Hồ Chí Minh',
      roleTitle: roleTitle.trim() || activeGuide.shortName,
      professionId: activeGuide.id,
      professionName: activeGuide.name,
      selectedActions,
      personalNote: personalNote.trim(),
    };

    const next = [record, ...savedList].slice(0, 12);
    setSavedList(next);
    try {
      localStorage.setItem(COMMITMENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota error
    }
    setActiveCertificate(record);
    setFormNotice('Đã tạo Phiếu Đăng ký Cam kết Tu dưỡng theo Quy định 144-QĐ/TW! Bạn có thể bấm "In / Lưu PDF A4" ngay bên dưới.');
  };

  const ActiveIcon = activeGuide.icon;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-3xl border border-amber-200 bg-gradient-to-r from-[#FFFBF2] via-white to-[#EFF6FF] p-5 space-y-1.5 print:hidden">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
          <FileCheck2 className="h-3.5 w-3.5" /> Cá nhân hóa Học tập &amp; Làm theo Bác theo từng Đối tượng — Quy định 144-QĐ/TW
        </p>
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
          Cẩm nang “Lời Bác dạy theo Ngành nghề” &amp; Phiếu Cam kết Tu dưỡng (A4)
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Chọn đúng ngành nghề, vị trí công tác của bạn để nghiên cứu nguyên văn lời Bác dạy từ <strong>Hồ Chí Minh Toàn tập</strong> và lập ngay <strong>Phiếu Cam kết tu dưỡng, rèn luyện hằng năm</strong> kèm mã QR xác thực để nộp Chi bộ, cơ quan hoặc Đoàn thể.
        </p>
      </div>

      {/* Bộ chọn 8 ngành nghề */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 print:hidden">
        {PROFESSION_GUIDES.map((g) => {
          const Icon = g.icon;
          const active = g.id === activeGuide.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setSelectedId(g.id)}
              className={`rounded-2xl border p-3 text-left transition-all cursor-pointer space-y-1.5 ${
                active
                  ? 'border-rose-600 bg-rose-50/80 shadow-sm ring-1 ring-rose-200'
                  : 'border-slate-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${
                    active ? 'bg-rose-700 text-white' : 'bg-blue-50 text-blue-700'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-[10px] font-bold text-slate-500 truncate">{g.badge.split('·')[0]}</span>
              </div>
              <p className="text-xs font-extrabold text-slate-900 leading-snug">{g.shortName}</p>
            </button>
          );
        })}
      </div>

      {/* Chi tiết Cẩm nang ngành đang chọn */}
      <article className="rounded-3xl border border-blue-200 bg-white p-5 sm:p-6 shadow-2xs space-y-4 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-700 text-white shadow-sm">
              <ActiveIcon className="h-5 w-5" />
            </span>
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wide text-blue-700">
                {activeGuide.badge}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">{activeGuide.name}</h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSpeakGuide}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                speakingId === `prof-${activeGuide.id}`
                  ? 'bg-rose-700 text-white'
                  : 'border border-blue-200 bg-[#EFF6FF] text-blue-800 hover:bg-blue-100'
              }`}
            >
              {speakingId === `prof-${activeGuide.id}` ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              {speakingId === `prof-${activeGuide.id}` ? 'Dừng đọc' : 'Nghe lời Bác dạy'}
            </button>
            <button
              type="button"
              onClick={handleCopyQuote}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
            >
              {copiedId === activeGuide.id ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedId === activeGuide.id ? 'Đã chép trích dẫn' : 'Sao chép trích dẫn'}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-300 bg-gradient-to-r from-[#FFFBEB] to-[#FFFDF7] p-4 space-y-1.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
            <Quote className="h-3.5 w-3.5" /> Trích dẫn nguyên văn từ Hồ Chí Minh Toàn tập
          </p>
          <blockquote className="text-xs sm:text-sm font-semibold italic text-slate-900 leading-relaxed">
            &ldquo;{activeGuide.coreQuote}&rdquo;
          </blockquote>
          <p className="text-[11px] font-semibold text-slate-600">— {activeGuide.quoteSource}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#F8FBFF] p-4 space-y-1.5">
            <p className="text-xs font-extrabold text-blue-900">Bối cảnh &amp; Giá trị cốt lõi</p>
            <p className="text-xs text-slate-700 leading-relaxed">{activeGuide.context}</p>
          </div>
          <div className="lg:col-span-7 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2">
            <p className="text-xs font-extrabold text-emerald-950">
              04 Chuẩn mực thực hành cụ thể tại Phường Thủ Dầu Một:
            </p>
            <ul className="space-y-1.5">
              {activeGuide.actionStandards.map((std, i) => (
                <li key={i} className="text-xs text-slate-800 flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{std}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* Biểu mẫu đăng ký Cam kết Tu dưỡng QĐ 144-QĐ/TW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <form
          onSubmit={handleCreateCommitment}
          className="lg:col-span-6 rounded-3xl border border-rose-200 bg-white p-5 space-y-4 shadow-2xs print:hidden"
        >
          <div className="space-y-1">
            <span className="inline-block rounded-md bg-rose-700 px-2 py-0.5 text-[10.5px] font-extrabold text-white">
              MẪU ĐĂNG KÝ SỐ · QUY ĐỊNH 144-QĐ/TW
            </span>
            <h3 className="text-base font-extrabold text-slate-900">
              Lập Phiếu Cam kết Tu dưỡng &amp; Làm theo Bác
            </h3>
            <p className="text-xs text-slate-600">
              Áp dụng cho nhóm: <strong className="text-rose-800">{activeGuide.name}</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-bold text-slate-700">Họ và tên *</span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="VD: Nguyễn Văn An"
                className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3 py-2 text-xs"
              />
            </label>
            <label className="space-y-1">
              <span className="font-bold text-slate-700">Chức vụ / Vai trò</span>
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder={`VD: ${activeGuide.shortName}`}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3 py-2 text-xs"
              />
            </label>
          </div>

          <label className="block space-y-1 text-xs">
            <span className="font-bold text-slate-700">Chi bộ / Cơ quan / Trường học / Khu phố</span>
            <input
              type="text"
              value={unitName}
              onChange={(e) => setUnitName(e.target.value)}
              placeholder="VD: Chi bộ Khu phố 4, Phường Thủ Dầu Một, TP. Hồ Chí Minh"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3 py-2 text-xs"
            />
          </label>

          <div className="space-y-2 text-xs">
            <p className="font-bold text-slate-800">Chọn việc làm cụ thể cam kết thực hiện:</p>
            {activeGuide.suggestedCommitments.map((item, idx) => (
              <label
                key={idx}
                className="flex items-start gap-2 rounded-xl border border-slate-200 bg-[#FBFDFF] p-2.5 cursor-pointer hover:border-blue-300"
              >
                <input
                  type="checkbox"
                  checked={Boolean(checkedActions[item])}
                  onChange={(e) => setCheckedActions((prev) => ({ ...prev, [item]: e.target.checked }))}
                  className="mt-0.5 accent-rose-700"
                />
                <span className="text-slate-800 leading-relaxed">{item}</span>
              </label>
            ))}
          </div>

          <label className="block space-y-1 text-xs">
            <span className="font-bold text-slate-700">Việc làm cụ thể bổ sung của bản thân (tùy chọn)</span>
            <textarea
              rows={2}
              value={personalNote}
              onChange={(e) => setPersonalNote(e.target.value)}
              placeholder="Ghi thêm 01 công trình, sáng kiến hoặc việc làm thiết thực bạn quyết tâm hoàn thành trong quý..."
              className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-3 py-2 text-xs"
            />
          </label>

          {formNotice && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900">
              {formNotice}
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-rose-700 hover:bg-rose-800 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm cursor-pointer"
          >
            <FileCheck2 className="h-4 w-4" /> Tạo Phiếu Cam kết Chuẩn A4
          </button>

          {savedList.length > 0 && (
            <div className="pt-2 border-t border-slate-100 space-y-1.5">
              <p className="text-[11px] font-extrabold text-slate-600">
                Phiếu đã lập trên thiết bị này ({savedList.length}):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {savedList.slice(0, 4).map((rec) => (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => setActiveCertificate(rec)}
                    className="rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 cursor-pointer"
                  >
                    {rec.fullName} ({rec.createdAt})
                  </button>
                ))}
              </div>
            </div>
          )}
        </form>

        {/* Xem trước & In Phiếu Cam kết A4 */}
        <div className="lg:col-span-6">
          {activeCertificate ? (
            <div className="rounded-3xl border-2 border-amber-400 bg-[#FFFDF8] p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-2 print:hidden">
                <span className="text-xs font-extrabold text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4" /> Phiếu Cam kết đã sẵn sàng in A4
                </span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 px-3.5 py-1.5 text-xs font-extrabold text-white cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" /> In / Lưu PDF A4
                </button>
              </div>

              {/* Nội dung chuẩn hành chính A4 */}
              <div className="border border-amber-300 bg-white p-5 sm:p-6 rounded-2xl space-y-4 text-xs text-slate-900">
                <div className="text-center space-y-1 border-b border-slate-200 pb-3">
                  <p className="text-[11px] font-bold uppercase tracking-wide">
                    ĐẢNG CỘNG SẢN VIỆT NAM · KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH
                  </p>
                  <p className="text-[11px] font-semibold text-slate-600">
                    PHƯỜNG THỦ DẦU MỘT, THÀNH PHỐ HỒ CHÍ MINH
                  </p>
                  <h4 className="pt-2 text-sm sm:text-base font-black text-rose-800 uppercase">
                    BẢN CAM KẾT TU DƯỠNG, RÈN LUYỆN VÀ PHẤN ĐẤU
                  </h4>
                  <p className="text-[11px] italic text-slate-600">
                    Học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách Hồ Chí Minh gắn với Quy định 144-QĐ/TW
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <p><strong>Họ và tên:</strong> {activeCertificate.fullName}</p>
                  <p><strong>Chức vụ / Vai trò:</strong> {activeCertificate.roleTitle}</p>
                  <p className="sm:col-span-2"><strong>Đơn vị / Chi bộ:</strong> {activeCertificate.unitName}</p>
                  <p className="sm:col-span-2"><strong>Nhóm ngành thực hành:</strong> {activeCertificate.professionName}</p>
                </div>

                <div className="space-y-1.5">
                  <p className="font-extrabold text-slate-900">Nội dung đăng ký hành động cụ thể:</p>
                  <ol className="list-decimal pl-5 space-y-1.5 leading-relaxed">
                    {activeCertificate.selectedActions.map((act, idx) => (
                      <li key={idx}>{act}</li>
                    ))}
                    {activeCertificate.personalNote && <li>{activeCertificate.personalNote}</li>}
                  </ol>
                </div>

                <div className="pt-4 flex items-end justify-between gap-4 border-t border-dashed border-slate-200">
                  <div className="text-center space-y-1">
                    {qrDataUrl && (
                      <img src={qrDataUrl} alt="QR xác thực phiếu cam kết" className="h-20 w-20 mx-auto border border-slate-200 rounded-lg p-1" />
                    )}
                    <p className="text-[10px] text-slate-500">Mã QR xác thực số</p>
                  </div>
                  <div className="text-center space-y-10 min-w-[160px]">
                    <div>
                      <p className="text-[11px] italic">Phường Thủ Dầu Một, ngày {activeCertificate.createdAt}</p>
                      <p className="font-extrabold uppercase text-[11px] mt-0.5">Người đăng ký cam kết</p>
                    </div>
                    <p className="font-bold text-xs">{activeCertificate.fullName}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-[#FBFDFF] p-8 text-center space-y-2.5 print:hidden">
              <FileCheck2 className="h-10 w-10 text-rose-700/70 mx-auto" />
              <h4 className="text-sm font-extrabold text-slate-900">Xem trước Phiếu Cam kết chuẩn A4</h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Điền họ tên, đơn vị và chọn các việc làm cụ thể ở biểu mẫu bên trái, sau đó bấm <strong>“Tạo Phiếu Cam kết Chuẩn A4”</strong> để xem trước, in trực tiếp hoặc lưu PDF kèm mã QR xác thực nộp Chi bộ / Đoàn thể.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
