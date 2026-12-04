import React, { useEffect, useMemo, useState, useRef } from 'react';
import QRCode from 'qrcode';
import {
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  Plus,
  Printer,
  QrCode,
  Save,
  Trash2,
  Users,
  Award,
  BookOpen,
  FileText,
  FileCheck,
  Sparkles,
  ShieldCheck,
  Info,
  ChevronRight,
  Download,
  Star,
  RefreshCw,
  Target,
  User,
  Heart,
  AlertCircle,
  HelpCircle,
  ExternalLink,
} from 'lucide-react';
import { EVALUATION_CRITERIA_5, QUY_DINH_144_STANDARDS_5 } from '../hcmCoreDataset';
import { DEFAULT_UNITS } from '../data/hcmContestData';
import { useApp } from '../AppContext';
import type { HcmChecklistMap, HcmCulturalEntryDto } from '../hcmSpaceClient';
import { HcmCriteria52Evaluator } from './HcmCriteria52Evaluator';
import { HcmSmartQrStationsView } from './HcmSmartQrStationsView';
import { HcmImpactDashboardView } from './HcmImpactDashboardView';

// 25 Tiêu chí hành vi cụ thể cho bộ công cụ "Tự soi — Tự sửa" (5 tiêu chí x 5 chuẩn mực)
export interface SelfReflectionCriterion {
  id: string;
  articleIndex: number; // 0..4 tương ứng Điều 1..5
  articleTitle: string;
  text: string;
  guideNote: string;
}

export const SELF_REFLECTION_CRITERIA_25: SelfReflectionCriterion[] = [
  // ĐIỀU 1: YÊU NƯỚC, TÔN TRỌNG NHÂN DÂN, TUYỆT ĐỐI TRUNG THÀNH VỚI ĐẢNG, VỚI TỔ QUỐC
  {
    id: 'd1_1',
    articleIndex: 0,
    articleTitle: 'Điều 1: Yêu nước & Tôn trọng Nhân dân',
    text: 'Tuyệt đối trung thành với mục tiêu độc lập dân tộc và CNXH; tin tưởng vào sự lãnh đạo của Đảng và đường lối đổi mới.',
    guideNote: 'Không dao động, không nói và làm trái Cương lĩnh, Điều lệ Đảng, Nghị quyết của các cấp ủy.',
  },
  {
    id: 'd1_2',
    articleIndex: 0,
    articleTitle: 'Điều 1: Yêu nước & Tôn trọng Nhân dân',
    text: 'Tôn trọng, lắng nghe ý kiến phản ánh, kiến nghị chính đáng của Nhân dân tại địa bàn khu phố, cơ quan.',
    guideNote: 'Thực hiện đúng lời Bác: "Bao nhiêu quyền hạn đều của dân, bao nhiêu lợi ích đều vì dân".',
  },
  {
    id: 'd1_3',
    articleIndex: 0,
    articleTitle: 'Điều 1: Yêu nước & Tôn trọng Nhân dân',
    text: 'Đặt lợi ích quốc gia – dân tộc, lợi ích của Đảng và Nhân dân lên trên lợi ích cá nhân và gia đình.',
    guideNote: 'Sẵn sàng hy sinh lợi ích riêng khi Tổ quốc và tập thể yêu cầu.',
  },
  {
    id: 'd1_4',
    articleIndex: 0,
    articleTitle: 'Điều 1: Yêu nước & Tôn trọng Nhân dân',
    text: 'Tiếp xúc với Nhân dân và giải quyết công việc với thái độ niềm nở, hòa nhã, tận tình, không hách dịch, quan liêu.',
    guideNote: 'Không gây phiền hà, sách nhiễu công dân trong thực thi công vụ và giải quyết thủ tục.',
  },
  {
    id: 'd1_5',
    articleIndex: 0,
    articleTitle: 'Điều 1: Yêu nước & Tôn trọng Nhân dân',
    text: 'Sâu sát cơ sở, tích cực tham gia các phong trào thi đua yêu nước, xây dựng nếp sống văn minh đô thị tại Thủ Dầu Một.',
    guideNote: 'Gắn bó máu thịt với Nhân dân nơi công tác và nơi cư trú.',
  },

  // ĐIỀU 2: BẢN LĨNH, ĐỔI MỚI, SÁNG TẠO, HỘI NHẬP
  {
    id: 'd2_1',
    articleIndex: 1,
    articleTitle: 'Điều 2: Bản lĩnh, đổi mới, sáng tạo',
    text: 'Kiên định nền tảng tư tưởng chủ nghĩa Mác – Lênin, tư tưởng Hồ Chí Minh; chủ động đấu tranh phản bác các luận điệu sai trái.',
    guideNote: 'Giữ vững lập trường chính trị trên không gian mạng và trong sinh hoạt đời thường.',
  },
  {
    id: 'd2_2',
    articleIndex: 1,
    articleTitle: 'Điều 2: Bản lĩnh, đổi mới, sáng tạo',
    text: 'Dám nghĩ, dám nói, dám làm, dám chịu trách nhiệm vì lợi ích chung; không đùn đẩy, né tránh việc khó.',
    guideNote: 'Có tinh thần tiến công cách mạng, năng động tìm giải pháp tháo gỡ vướng mắc cơ sở.',
  },
  {
    id: 'd2_3',
    articleIndex: 1,
    articleTitle: 'Điều 2: Bản lĩnh, đổi mới, sáng tạo',
    text: 'Chủ động ứng dụng công nghệ thông tin, chuyển đổi số vào chuyên môn và phương pháp sinh hoạt chi bộ.',
    guideNote: 'Tích cực khai thác Không gian Văn hóa HCM số, sổ tay đảng viên điện tử trong tự học.',
  },
  {
    id: 'd2_4',
    articleIndex: 1,
    articleTitle: 'Điều 2: Bản lĩnh, đổi mới, sáng tạo',
    text: 'Không bảo thủ, trì trệ; sẵn sàng tiếp thu cái mới, cải tiến quy trình công tác để nâng cao năng suất, chất lượng.',
    guideNote: 'Không bằng lòng với cách làm cũ kém hiệu quả, luôn tìm tòi học hỏi cái hay từ đồng nghiệp.',
  },
  {
    id: 'd2_5',
    articleIndex: 1,
    articleTitle: 'Điều 2: Bản lĩnh, đổi mới, sáng tạo',
    text: 'Tích cực đóng góp ý kiến xây dựng nghị quyết, chương trình hành động của chi bộ và Đảng bộ phường.',
    guideNote: 'Hiến kế các mô hình hay, cách làm hiệu quả trong công tác xây dựng Đảng và phát triển địa phương.',
  },

  // ĐIỀU 3: CẦN, KIỆM, LIÊM, CHÍNH, CHÍ CÔNG VÔ TƯ
  {
    id: 'd3_1',
    articleIndex: 2,
    articleTitle: 'Điều 3: Cần, kiệm, liêm, chính',
    text: 'Tận tụy, trách nhiệm với công việc được giao; làm việc có chương trình, kế hoạch, khoa học, đúng giờ giấc.',
    guideNote: 'Thực hành chữ "CẦN": làm việc với tất cả nhiệt huyết, không lười biếng, làm việc có chất lượng.',
  },
  {
    id: 'd3_2',
    articleIndex: 2,
    articleTitle: 'Điều 3: Cần, kiệm, liêm, chính',
    text: 'Thực hành tiết kiệm, chống lãng phí thời gian, điện nước, văn phòng phẩm, ngân sách và tài sản công.',
    guideNote: 'Thực hành chữ "KIỆM": tiết kiệm sức lao động và tiền của của Nhà nước và Nhân dân.',
  },
  {
    id: 'd3_3',
    articleIndex: 2,
    articleTitle: 'Điều 3: Cần, kiệm, liêm, chính',
    text: 'Giữ gìn sự liêm chính, không tham ô, tiêu cực; kiên quyết không nhận hối lộ, không lợi dụng vị trí để vụ lợi.',
    guideNote: 'Thực hành chữ "LIÊM": trong sạch, không tham địa vị, không tham tiền tài, không xa hoa lãng phí.',
  },
  {
    id: 'd3_4',
    articleIndex: 2,
    articleTitle: 'Điều 3: Cần, kiệm, liêm, chính',
    text: 'Chính trực, thẳng thắn, bảo vệ cái đúng; trung thực trong báo cáo, không chạy theo bệnh thành tích.',
    guideNote: 'Thực hành chữ "CHÍNH": đứng đắn, quang minh chính đại, việc phải thì làm, việc trái thì tránh.',
  },
  {
    id: 'd3_5',
    articleIndex: 2,
    articleTitle: 'Điều 3: Cần, kiệm, liêm, chính',
    text: 'Chí công vô tư, công tâm, khách quan trong công tác cán bộ, giải quyết chế độ chính sách và phục vụ dân.',
    guideNote: 'Đặt việc công lên trước việc tư, không vì tình cảm hay lợi ích nhóm mà làm sai lệch sự thật.',
  },

  // ĐIỀU 4: ĐOÀN KẾT, KỶ CƯƠNG, TÌNH THƯƠNG, TRÁCH NHIỆM
  {
    id: 'd4_1',
    articleIndex: 3,
    articleTitle: 'Điều 4: Đoàn kết, kỷ cương, tình thương',
    text: 'Giữ gìn sự đoàn kết thống nhất trong nội bộ chi bộ, cơ quan và khối đại đoàn kết toàn dân tại khu phố.',
    guideNote: 'Giữ gìn sự đoàn kết trong Đảng như giữ gìn con ngươi của mắt mình theo Di chúc Bác Hồ.',
  },
  {
    id: 'd4_2',
    articleIndex: 3,
    articleTitle: 'Điều 4: Đoàn kết, kỷ cương, tình thương',
    text: 'Chấp hành nghiêm Cương lĩnh, Điều lệ Đảng, Nghị quyết của chi bộ và pháp luật của Nhà nước.',
    guideNote: 'Kỷ cương nghiêm minh, không phát ngôn tùy tiện, phục tùng tuyệt đối sự phân công của tổ chức.',
  },
  {
    id: 'd4_3',
    articleIndex: 3,
    articleTitle: 'Điều 4: Đoàn kết, kỷ cương, tình thương',
    text: 'Thực hiện nghiêm nguyên tắc tập trung dân chủ, tự phê bình và phê bình với tinh thần chân thành, xây dựng.',
    guideNote: 'Không e dè, nể nang, giấu giếm khuyết điểm; thẳng thắn giúp nhau cùng tiến bộ.',
  },
  {
    id: 'd4_4',
    articleIndex: 3,
    articleTitle: 'Điều 4: Đoàn kết, kỷ cương, tình thương',
    text: 'Sống nhân ái, có tình thương yêu đồng chí, tương trợ, giúp đỡ đồng đội và Nhân dân lúc hoạn nạn, khó khăn.',
    guideNote: 'Bác dạy: "Hiểu chủ nghĩa Mác – Lênin là phải sống với nhau có tình có nghĩa".',
  },
  {
    id: 'd4_5',
    articleIndex: 3,
    articleTitle: 'Điều 4: Đoàn kết, kỷ cương, tình thương',
    text: 'Thực hiện tốt trách nhiệm nêu gương của người đảng viên nơi cư trú theo Quy định số 213-QĐ/TW.',
    guideNote: 'Thường xuyên giữ mối liên hệ với chi ủy chi bộ và Nhân dân nơi cư trú.',
  },

  // ĐIỀU 5: GƯƠNG MẪU, KHIÊM TỐN, TU DƯỠNG RÈN LUYỆN, HỌC TẬP SUỐT ĐỜI
  {
    id: 'd5_1',
    articleIndex: 4,
    articleTitle: 'Điều 5: Gương mẫu, khiêm tốn, tu dưỡng',
    text: 'Gương mẫu đi đầu trong công việc và cuộc sống; nói đi đôi với làm; giữ gìn tác phong chuẩn mực.',
    guideNote: 'Đảng viên đi trước, làng nước theo sau; lấy hành động thực tế làm gương cho quần chúng.',
  },
  {
    id: 'd5_2',
    articleIndex: 4,
    articleTitle: 'Điều 5: Gương mẫu, khiêm tốn, tu dưỡng',
    text: 'Khiêm tốn, giản dị, cầu thị; không tự mãn, kiêu ngạo; tôn trọng và lắng nghe đồng chí, đồng nghiệp.',
    guideNote: 'Luôn giữ nếp sống mộc mạc, gần gũi, văn minh, không xa hoa phô trương.',
  },
  {
    id: 'd5_3',
    articleIndex: 4,
    articleTitle: 'Điều 5: Gương mẫu, khiêm tốn, tu dưỡng',
    text: 'Vận động gia đình, người thân gương mẫu chấp hành chủ trương của Đảng, chính sách pháp luật và nếp sống Đất Thủ.',
    guideNote: 'Xây dựng gia đình văn hóa, gia đình hiếu học, không để người thân lợi dụng uy tín để vi phạm.',
  },
  {
    id: 'd5_4',
    articleIndex: 4,
    articleTitle: 'Điều 5: Gương mẫu, khiêm tốn, tu dưỡng',
    text: 'Không vi phạm Quy định số 37-QĐ/TW về những điều đảng viên không được làm.',
    guideNote: 'Thường xuyên tự soi chiếu để phòng ngừa, ngăn chặn từ sớm các biểu hiện suy thoái.',
  },
  {
    id: 'd5_5',
    articleIndex: 4,
    articleTitle: 'Điều 5: Gương mẫu, khiêm tốn, tu dưỡng',
    text: 'Không ngừng học tập nâng cao bản lĩnh chính trị, chuyên môn và tinh thần tự học, học Bác suốt đời.',
    guideNote: 'Mỗi ngày đọc thêm một trang sách, học tập một lời Bác dạy để làm tốt hơn nhiệm vụ được giao.',
  },
];

export const HcmEvaluationAndModelsView: React.FC<{
  mode: 'EVALUATION' | 'MODELS';
  models: HcmCulturalEntryDto[];
  checklist: HcmChecklistMap;
  canEdit: boolean;
  onSaveChecklist: (unitName: string, checked: Record<string, boolean>) => Promise<void>;
  onAddModel: () => void;
  onEditEntry: (entry: HcmCulturalEntryDto) => void;
  onDeleteEntry: (entry: HcmCulturalEntryDto) => void;
}> = ({
  mode,
  models,
  checklist,
  canEdit,
  onSaveChecklist,
  onAddModel,
  onEditEntry,
  onDeleteEntry,
}) => {
  const { currentUser } = useApp();

  // Sub-tab khi ở chế độ EVALUATION
  const [evalSubTab, setEvalSubTab] = useState<
    'TU_SOI' | 'QUY_DINH_144' | 'CAM_KET' | 'KHONG_GIAN_HCM' | 'TIEU_CHI_52' | 'TRAM_QR' | 'TAC_DONG'
  >('TIEU_CHI_52');

  // Đơn vị và QR code cho phần Thẩm định Không gian Văn hóa
  const [selectedUnit, setSelectedUnit] = useState(DEFAULT_UNITS[0].name);
  const [localChecked, setLocalChecked] = useState<Record<string, boolean>>({});
  const [savingCheck, setSavingCheck] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  // -------------------------------------------------------------
  // TRẠNG THÁI CHO BỘ CÔNG CỤ "TỰ SOI — TỰ SỬA" (QUY ĐỊNH 144)
  // -------------------------------------------------------------
  const [tuSoiChecked, setTuSoiChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('hcm_tu_soi_144_checked');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [filterArticle, setFilterArticle] = useState<number | 'ALL'>('ALL');
  const [tuSoiSavedNotice, setTuSoiSavedNotice] = useState(false);

  // -------------------------------------------------------------
  // TRẠNG THÁI CHO BẢN CAM KẾT TU DƯỠNG A4
  // -------------------------------------------------------------
  const [cadreName, setCadreName] = useState(currentUser.name || 'Nguyễn Văn Bình');
  const [cadreUnit, setCadreUnit] = useState(currentUser.unit || 'Chi bộ Khu phố 1');
  const [cadreRole, setCadreRole] = useState(currentUser.affiliation === 'Đảng viên' ? 'Đảng viên' : 'Cán bộ / Đảng viên');
  const [cadreYear, setCadreYear] = useState('2026');
  const [selectedCommitments, setSelectedCommitments] = useState<string[]>([
    'Cam kết tuyệt đối trung thành với Đảng, nêu cao tinh thần phụng sự Tổ quốc và Nhân dân.',
    'Cam kết thực hiện nghiêm Cần, Kiệm, Liêm, Chính, không quan liêu, không gây phiền hà sách nhiễu dân.',
    'Cam kết tích cực ứng dụng chuyển đổi số, tham gia Không gian Văn hóa Hồ Chí Minh tại địa phương.',
    'Cam kết giữ gìn đoàn kết nội bộ, chấp hành nghiêm nguyên tắc tập trung dân chủ trong chi bộ.',
    'Cam kết gương mẫu đi đầu trong các phong tràu đô thị văn minh, xây dựng gia đình văn hóa nơi cư trú.',
  ]);

  // Load ban đầu
  useEffect(() => {
    setLocalChecked(checklist[selectedUnit] || {});
  }, [selectedUnit, checklist]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const targetUrl = `${window.location.origin}/gioi-thieu`;
    QRCode.toDataURL(targetUrl, { width: 220, margin: 1 })
      .then((url) => setQrDataUrl(url))
      .catch(() => {});
  }, []);

  // Tính điểm Tự soi (Mỗi tiêu chí 4 điểm = 100 điểm)
  const tuSoiScore = useMemo(() => {
    const checkedCount = Object.values(tuSoiChecked).filter(Boolean).length;
    return checkedCount * 4;
  }, [tuSoiChecked]);

  // Điểm theo từng điều (0..4)
  const articleScores = useMemo(() => {
    const scores = [0, 0, 0, 0, 0];
    SELF_REFLECTION_CRITERIA_25.forEach((crit) => {
      if (tuSoiChecked[crit.id]) {
        scores[crit.articleIndex] += 4;
      }
    });
    return scores;
  }, [tuSoiChecked]);

  // Xếp loại tự soi
  const tuSoiRating = useMemo(() => {
    if (tuSoiScore >= 90) return { label: 'Xuất sắc', color: 'text-amber-600 bg-amber-50 border-amber-300', desc: 'Đồng chí phát huy rất tốt vai trò tiền phong, gương mẫu tiêu biểu theo 5 chuẩn mực Quy định 144-QĐ/TW.' };
    if (tuSoiScore >= 75) return { label: 'Tốt', color: 'text-emerald-700 bg-emerald-50 border-emerald-300', desc: 'Đồng chí giữ vững chuẩn mực đạo đức cách mạng, hoàn thành tốt các tiêu chí tu dưỡng.' };
    if (tuSoiScore >= 60) return { label: 'Đạt yêu cầu', color: 'text-blue-700 bg-blue-50 border-blue-300', desc: 'Đồng chí đạt mức cơ bản, cần tiếp tục chủ động khắc phục các tiêu chí còn hạn chế.' };
    return { label: 'Cần phấn đấu thêm', color: 'text-rose-700 bg-rose-50 border-rose-300', desc: 'Cần khẩn trương xây dựng kế hoạch rèn luyện cụ thể, tăng cường tự soi và tu dưỡng hằng ngày.' };
  }, [tuSoiScore]);

  // Lưu tự soi
  const handleSaveTuSoi = () => {
    try {
      localStorage.setItem('hcm_tu_soi_144_checked', JSON.stringify(tuSoiChecked));
      setTuSoiSavedNotice(true);
      setTimeout(() => setTuSoiSavedNotice(false), 3000);
    } catch {}
  };

  // Reset tự soi
  const handleResetTuSoi = () => {
    if (window.confirm('Đồng chí có chắc chắn muốn đặt lại toàn bộ các tiêu chí tự soi về ban đầu?')) {
      setTuSoiChecked({});
      localStorage.removeItem('hcm_tu_soi_144_checked');
    }
  };

  // Tính điểm Không gian Văn hóa cơ sở (20 tiêu chí)
  const totalScoreKGVH = useMemo(() => {
    let score = 0;
    for (const crit of EVALUATION_CRITERIA_5) {
      const done = crit.items.filter((it) => Boolean(localChecked[it.id])).length;
      score += (done / crit.items.length) * crit.weightPercent;
    }
    return Math.round(score);
  }, [localChecked]);

  const totalCheckedCountKGVH = Object.values(localChecked).filter(Boolean).length;

  const handleSaveChecklist = async () => {
    setSavingCheck(true);
    try {
      await onSaveChecklist(selectedUnit, localChecked);
    } finally {
      setSavingCheck(false);
    }
  };

  // -------------------------------------------------------------
  // CHẾ ĐỘ MODELS (BÀI VIẾT & MÔ HÌNH HỌC TẬP TẠI CƠ SỞ)
  // -------------------------------------------------------------
  if (mode === 'MODELS') {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-rose-800" />
            <div>
              <h3 className="text-base font-extrabold text-slate-900 font-serif">
                Mô hình &amp; Tấm gương Học tập và Thực hành theo Bác — Phường Thủ Dầu Một ({models.length})
              </h3>
              <p className="text-xs text-slate-500">
                Các điển hình tiên tiến, cách làm sáng tạo tại các Chi bộ khu phố, cơ quan, trường học
              </p>
            </div>
          </div>
          {canEdit && (
            <button
              type="button"
              onClick={onAddModel}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#881337] hover:bg-[#6b0f2b] px-4 py-2 text-xs font-bold text-white cursor-pointer shadow-xs transition-all"
            >
              <Plus className="h-4 w-4" /> Thêm mô hình / Điển hình mới
            </button>
          )}
        </div>

        {models.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-rose-200 bg-[#FFFDF9] p-10 text-center space-y-2">
            <p className="text-sm font-bold text-slate-800">
              Chưa có mô hình học tập nào của phường Thủ Dầu Một được đăng tải.
            </p>
            <p className="text-xs text-slate-600 max-w-xl mx-auto">
              Bấm <strong>&ldquo;+ Thêm mô hình / Điển hình mới&rdquo;</strong> để cập nhật các câu chuyện người tốt, việc tốt tại các Chi bộ khu phố.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {models.map((item) => (
              <article key={item.id} className="rounded-2xl border border-slate-200 bg-[#FFFDF9] hover:bg-white p-4 flex flex-col justify-between gap-3 shadow-2xs hover:shadow-md transition-all">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-rose-100/80 px-2.5 py-0.5 text-[10px] font-bold text-rose-900 border border-rose-200">
                      {item.subtitle || 'Phường Thủ Dầu Một'}
                    </span>
                    {item.location && <span className="text-[10.5px] font-semibold text-slate-500">{item.location}</span>}
                  </div>
                  {item.imageUrl && (
                    <img src={item.imageUrl} alt={item.title} className="h-44 w-full rounded-xl object-cover border border-slate-200" />
                  )}
                  <h4 className="text-sm font-bold text-slate-900 font-serif leading-snug">{item.title}</h4>
                  {item.summary && <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">{item.summary}</p>}
                  {item.quote && (
                    <blockquote className="rounded-xl border-l-3 border-[#881337] bg-rose-50/50 px-3 py-2 text-[11.5px] italic text-rose-950 font-serif">
                      “{item.quote}”
                    </blockquote>
                  )}
                </div>

                {canEdit && (
                  <div className="flex items-center justify-end gap-2 border-t border-slate-200/70 pt-2.5 mt-2">
                    <button
                      type="button"
                      onClick={() => onEditEntry(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <Edit3 className="h-3 w-3" /> Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" /> Xóa
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        {/* Khối tham khảo mô hình tiêu biểu TP.HCM & Nền tảng số theo Kế hoạch 157/KH-UBND & HĐND TP.HCM */}
        <div className="pt-4 border-t border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10.5px] font-black text-amber-950 uppercase">
                Nghiên cứu &amp; Nhân rộng · Kế hoạch 157/KH-UBND (24/4/2026)
              </span>
              <h4 className="mt-1 font-serif text-base font-extrabold text-rose-950">
                Các Mô Hình Không Gian Văn Hóa Hồ Chí Minh Nổi Bật Tại TP.HCM &amp; Nền Tảng Số
              </h4>
              <p className="text-xs text-slate-600">
                Tổng hợp từ HĐND TP.HCM (trên 7.677 mô hình toàn Thành phố triển khai đồng bộ trên 3 mặt trận: Vật thể – Phi vật thể – Không gian mạng), Cổng KGVH-HCM SPC và mô hình nền tảng số Hà Nội.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              {
                badge: 'Thiết chế biểu tượng',
                title: 'Bến Nhà Rồng & Bảo tàng Tôn Đức Thắng',
                desc: 'Trung tâm lịch sử – văn hóa tầm biểu tượng gắn hành trình 30 năm cứu nước (5/6/1911), Tủ sách Di sản Hồ Chí Minh và mối quan hệ thủy chung giữa hai vị Chủ tịch.',
                url: 'https://hdnd.hochiminhcity.gov.vn/tin-tuc/tin-tong-hop/nhung-khong-gian-van-hoa-ho-chi-minh-noi-bat-o-thanh-pho-mang-ten-bac',
                sourceLabel: 'HĐND TP.HCM',
              },
              {
                badge: 'Y tế · Giáo dục · Công sở',
                title: 'Bệnh viện Từ Dũ, Trường học & Hành chính công',
                desc: 'Bố trí mảng xanh, tủ sách, mã QR ngay tại sảnh chờ khám bệnh, trường học (THPT Marie Curie...) và Bộ phận Một cửa phường/xã để lan tỏa tinh thần phục vụ nhân dân.',
                url: 'https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Ke-hoach-157-KH-UBND-2026-xay-dung-khong-gian-van-hoa-Ho-Chi-Minh-703816.aspx',
                sourceLabel: 'KH 157/KH-UBND 2026',
              },
              {
                badge: 'Doanh nghiệp số TP.HCM',
                title: 'Cổng Không gian Văn hóa Hồ Chí Minh — SPC',
                desc: 'Mô hình chuyên trang điện tử doanh nghiệp (Công ty CP Thuốc trừ sâu Sài Gòn) tích hợp tin tức thi đua, thư viện video – audio – hình ảnh và triển lãm trực tuyến.',
                url: 'https://vhhcm.spchcmc.vn/',
                sourceLabel: 'vhhcm.spchcmc.vn',
              },
              {
                badge: 'Nền tảng số & Mã QR',
                title: 'Không gian Văn hóa Hồ Chí Minh trên nền tảng số',
                desc: 'Tủ sách điện tử, hành trình lịch sử số hóa, bảo tàng 3D/360° và kho tư liệu đa phương tiện kết nối mã QR giúp thế hệ trẻ tiếp cận mọi lúc, mọi nơi.',
                url: 'https://pbgdpl.hanoi.gov.vn/tin-moi/-/asset_publisher/sxBNLsQSLyY8/content/ra-mat-khong-gian-van-hoa-ho-chi-minh-tren-nen-tang-so',
                sourceLabel: 'PBGDPL Hà Nội',
              },
            ].map((ref) => (
              <a
                key={ref.title}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[#E5D3B2] bg-[#FFFDF9] hover:bg-white hover:border-[#751D2C] p-4 flex flex-col justify-between gap-2.5 transition-all group shadow-2xs"
              >
                <div className="space-y-1.5">
                  <span className="inline-block rounded-md bg-rose-50 border border-rose-200 px-2 py-0.5 text-[10px] font-bold text-rose-900">
                    {ref.badge}
                  </span>
                  <h5 className="font-serif text-sm font-bold text-slate-900 group-hover:text-[#751D2C] leading-snug">
                    {ref.title}
                  </h5>
                  <p className="text-xs text-slate-600 leading-relaxed">{ref.desc}</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-amber-200/60 text-[11px] font-bold text-[#751D2C]">
                  <span>{ref.sourceLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // -------------------------------------------------------------
  // CHẾ ĐỘ EVALUATION: TRUNG TÂM CHUYÊN ĐỀ & BỘ CÔNG CỤ QUY ĐỊNH 144-QĐ/TW
  // -------------------------------------------------------------
  return (
    <div className="space-y-6">
      {/* THANH ĐIỀU HƯỚNG PHÂN HỆ CHUYÊN ĐỀ */}
      <div className="rounded-3xl border border-amber-300/80 bg-gradient-to-r from-[#FFFDF9] via-white to-[#FFFBEB] p-3 sm:p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#751D2C] to-[#9E2A2B] text-amber-200 flex items-center justify-center font-bold shadow-xs shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold font-serif text-rose-950">
                Chuẩn Mực Đạo Đức Cách Mạng &amp; Tự Soi — Tự Sửa
              </h2>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-100 text-rose-900 border border-rose-300">
                Quy định 144-QĐ/TW
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Công cụ học tập, rèn luyện và tự đánh giá đạo đức dành cho cán bộ, đảng viên Đảng bộ Phường Thủ Dầu Một
            </p>
          </div>
        </div>

        {/* Các Nút Sub-Tab */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200 text-xs font-bold w-full xl:w-auto">
          <button
            type="button"
            onClick={() => setEvalSubTab('TIEU_CHI_52')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
              evalSubTab === 'TIEU_CHI_52'
                ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <Award className="w-3.5 h-3.5 shrink-0" />
            <span>Bộ 52 Tiêu chí TP.HCM</span>
            <span className="px-1.5 py-0.2 rounded-full text-[9.5px] bg-amber-400 text-amber-950 shrink-0 font-black">
              2026
            </span>
          </button>

          <button
            type="button"
            onClick={() => setEvalSubTab('TRAM_QR')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
              evalSubTab === 'TRAM_QR'
                ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <QrCode className="w-3.5 h-3.5 shrink-0" />
            <span>Trạm QR 6 Thiết chế</span>
          </button>

          <button
            type="button"
            onClick={() => setEvalSubTab('TAC_DONG')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
              evalSubTab === 'TAC_DONG'
                ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Dashboard Tác động</span>
          </button>

          <button
            type="button"
            onClick={() => setEvalSubTab('TU_SOI')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
              evalSubTab === 'TU_SOI'
                ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>Tự Soi — Tự Sửa</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-400 text-amber-950 shrink-0 font-black">
              {tuSoiScore}/100
            </span>
          </button>

          <button
            type="button"
            onClick={() => setEvalSubTab('QUY_DINH_144')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
              evalSubTab === 'QUY_DINH_144'
                ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>5 Chuẩn Mực</span>
          </button>

          <button
            type="button"
            onClick={() => setEvalSubTab('CAM_KET')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
              evalSubTab === 'CAM_KET'
                ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>Bản Cam Kết A4</span>
          </button>

          <button
            type="button"
            onClick={() => setEvalSubTab('KHONG_GIAN_HCM')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all cursor-pointer ${
              evalSubTab === 'KHONG_GIAN_HCM'
                ? 'bg-[#751D2C] text-amber-200 shadow-xs'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <QrCode className="w-3.5 h-3.5 shrink-0" />
            <span>Thẩm Định KGVH</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          TAB 0A: PHIẾU CHẤM CHUẨN SỞ VH&TT TP.HCM (5 NHÓM - 20 NỘI DUNG - 52 TIÊU CHÍ)
          ========================================================================= */}
      {evalSubTab === 'TIEU_CHI_52' && <HcmCriteria52Evaluator />}

      {/* =========================================================================
          TAB 0B: HỆ THỐNG TRẠM QR ĐIỂM CHẠM 6 LOẠI HÌNH THIẾT CHẾ
          ========================================================================= */}
      {evalSubTab === 'TRAM_QR' && <HcmSmartQrStationsView />}

      {/* =========================================================================
          TAB 0C: DASHBOARD TÁC ĐỘNG & SỨC LAN TỎA PHƯỜNG THỦ DẦU MỘT
          ========================================================================= */}
      {evalSubTab === 'TAC_DONG' && <HcmImpactDashboardView />}

      {/* =========================================================================
          TAB 1: CÔNG CỤ TỰ SOI — TỰ SỬA (25 TIÊU CHÍ HÀNH VI)
          ========================================================================= */}
      {evalSubTab === 'TU_SOI' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Cột trái 8 phần: Danh sách 25 tiêu chí */}
          <div className="lg:col-span-8 space-y-4">
            {/* Bộ lọc theo điều */}
            <div className="rounded-2xl border border-slate-200 bg-white p-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold overflow-x-auto pb-1 sm:pb-0">
                <span className="text-slate-500 mr-1 shrink-0">Lọc theo Điều:</span>
                <button
                  type="button"
                  onClick={() => setFilterArticle('ALL')}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer shrink-0 ${
                    filterArticle === 'ALL'
                      ? 'bg-rose-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Tất cả (25)
                </button>
                {[0, 1, 2, 3, 4].map((artIdx) => (
                  <button
                    key={artIdx}
                    type="button"
                    onClick={() => setFilterArticle(artIdx)}
                    className={`px-2.5 py-1 rounded-lg transition cursor-pointer shrink-0 ${
                      filterArticle === artIdx
                        ? 'bg-rose-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    Điều {artIdx + 1} ({articleScores[artIdx]}/20đ)
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetTuSoi}
                  className="text-xs text-slate-500 hover:text-rose-700 font-semibold cursor-pointer flex items-center gap-1"
                  title="Đặt lại các tiêu chí"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Đặt lại</span>
                </button>
              </div>
            </div>

            {/* Danh sách nhóm theo Điều */}
            {[0, 1, 2, 3, 4]
              .filter((idx) => filterArticle === 'ALL' || filterArticle === idx)
              .map((artIdx) => {
                const standard = QUY_DINH_144_STANDARDS_5[artIdx];
                const criteriaOfArticle = SELF_REFLECTION_CRITERIA_25.filter((c) => c.articleIndex === artIdx);
                const scoreOfArt = articleScores[artIdx];

                return (
                  <section
                    key={artIdx}
                    className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3 transition-all"
                  >
                    {/* Header Điều */}
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-black uppercase">
                            {standard.code}
                          </span>
                          <h4 className="text-sm font-bold text-slate-900 font-serif">
                            {standard.title}
                          </h4>
                        </div>
                        <p className="text-xs italic text-rose-900 font-serif mt-1">
                          {standard.hcmQuote}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-sm font-black text-rose-900">
                          {scoreOfArt}/20 điểm
                        </span>
                        <div className="w-24 bg-slate-100 rounded-full h-1.5 mt-1 overflow-hidden">
                          <div
                            className="bg-emerald-600 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${(scoreOfArt / 20) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Danh sách 5 tiêu chí của Điều */}
                    <div className="space-y-2 pt-1">
                      {criteriaOfArticle.map((crit, cIdx) => {
                        const isChecked = Boolean(tuSoiChecked[crit.id]);

                        return (
                          <label
                            key={crit.id}
                            className={`flex items-start gap-3 p-3 rounded-2xl border transition-all cursor-pointer ${
                              isChecked
                                ? 'bg-emerald-50/60 border-emerald-300/80 shadow-2xs'
                                : 'bg-[#FAF8F5] border-slate-200/80 hover:bg-white hover:border-amber-300'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={(e) => {
                                setTuSoiChecked((prev) => ({
                                  ...prev,
                                  [crit.id]: e.target.checked,
                                }));
                              }}
                              className="mt-0.5 w-4 h-4 rounded text-emerald-600 accent-emerald-600 shrink-0 cursor-pointer"
                            />
                            <div className="flex-1 space-y-0.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className={`text-xs ${isChecked ? 'font-bold text-slate-900' : 'font-medium text-slate-800'}`}>
                                  {crit.text}
                                </span>
                                <span className="text-[10px] font-bold text-emerald-700 shrink-0">
                                  +4đ
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 leading-relaxed">
                                💡 <em>Gợi ý tự soi:</em> {crit.guideNote}
                              </p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
          </div>

          {/* Cột phải 4 phần: Bảng kết quả tổng hợp & Hành động */}
          <div className="lg:col-span-4 space-y-4">
            {/* Thẻ Điểm Tổng Hợp & Đánh Giá */}
            <div className="rounded-3xl border-2 border-amber-300 bg-gradient-to-b from-[#FFFDF7] via-white to-[#FEF3C7]/40 p-5 shadow-md space-y-4 sticky top-24">
              <div className="text-center space-y-1">
                <span className="text-[11px] font-black uppercase text-amber-900 tracking-wider">
                  KẾT QUẢ TỰ SOI ĐẠO ĐỨC ĐẢNG VIÊN
                </span>
                <div className="flex items-center justify-center gap-2 pt-2">
                  <span className="text-4xl font-serif font-black text-[#881337]">
                    {tuSoiScore}
                  </span>
                  <span className="text-base font-bold text-slate-400">/ 100 điểm</span>
                </div>

                <div className="pt-2">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-black border ${tuSoiRating.color}`}>
                    ★ Xếp loại: {tuSoiRating.label}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pt-2 px-1">
                  {tuSoiRating.desc}
                </p>
              </div>

              {/* Điểm chi tiết 5 chuẩn mực */}
              <div className="border-t border-amber-200/70 pt-3 space-y-2">
                <p className="text-xs font-bold text-slate-800 flex items-center justify-between">
                  <span>Điểm theo từng chuẩn mực:</span>
                  <span className="text-[10.5px] text-slate-500">Mỗi điều 20đ</span>
                </p>
                {[
                  { name: 'Điều 1: Yêu nước & Vì Dân', score: articleScores[0] },
                  { name: 'Điều 2: Bản lĩnh & Đổi mới', score: articleScores[1] },
                  { name: 'Điều 3: Cần, Kiệm, Liêm, Chính', score: articleScores[2] },
                  { name: 'Điều 4: Đoàn kết & Kỷ cương', score: articleScores[3] },
                  { name: 'Điều 5: Gương mẫu & Tu dưỡng', score: articleScores[4] },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-700 truncate max-w-[170px]">{item.name}</span>
                      <span className="font-bold text-slate-900">{item.score}/20đ</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-[#881337] h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${(item.score / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Thông báo đã lưu */}
              {tuSoiSavedNotice && (
                <div className="p-2.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold text-center animate-in fade-in">
                  ✓ Đã lưu kết quả tự soi trên thiết bị của đồng chí!
                </div>
              )}

              {/* Các nút hành động */}
              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleSaveTuSoi}
                  className="w-full py-2.5 rounded-xl bg-[#751D2C] hover:bg-[#8B2332] text-amber-200 font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Lưu Kết Quả Tự Soi</span>
                </button>

                <button
                  type="button"
                  onClick={() => setEvalSubTab('CAM_KET')}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Chuyển Sang Bản Cam Kết Tu Dưỡng A4</span>
                </button>
              </div>

              {/* Chú dẫn chính trị */}
              <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 p-3 text-[11px] text-amber-950 leading-relaxed space-y-1">
                <p className="font-bold flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>Căn cứ thực hiện:</span>
                </p>
                <p>
                  Theo Quy định số 144-QĐ/TW ngày 09/5/2024 của Bộ Chính trị và Hướng dẫn của Đảng bộ phường Thủ Dầu Một về nâng cao đạo đức công vụ.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: NỘI HÀM 5 CHUẨN MỰC CỐT LÕI (TRA CỨU & QUÁN TRIỆT)
          ========================================================================= */}
      {evalSubTab === 'QUY_DINH_144' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {QUY_DINH_144_STANDARDS_5.map((std, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-[#881337] text-amber-200">
                      {std.code}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400">Chuẩn mực cốt lõi</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 font-serif leading-snug">
                    {std.title}
                  </h3>

                  <blockquote className="rounded-2xl border-l-4 border-amber-500 bg-amber-50/60 p-3 text-xs italic font-serif text-amber-950 leading-relaxed">
                    {std.hcmQuote}
                  </blockquote>

                  <div className="space-y-1.5 pt-1">
                    <p className="text-xs font-bold text-slate-800">Nội hàm chuẩn mực:</p>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {std.coreValues.map((val, vIdx) => (
                        <li key={vIdx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{val}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <div className="p-3 rounded-2xl bg-rose-50/60 border border-rose-200/70 text-xs text-rose-950 space-y-1">
                    <span className="font-bold text-[11px] text-rose-900 uppercase block">
                      Thực hành tại Phường Thủ Dầu Một:
                    </span>
                    <p className="text-[11.5px] leading-relaxed">{std.tdmPractice}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: BẢN CAM KẾT TU DƯỠNG, RÈN LUYỆN, PHẤN ĐẤU NĂM 2026 (A4)
          ========================================================================= */}
      {evalSubTab === 'CAM_KET' && (
        <div className="space-y-4">
          {/* Thanh công cụ tùy chỉnh & nút In */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label className="block text-[10.5px] font-bold text-slate-500 uppercase">Họ và tên Đảng viên</label>
                <input
                  type="text"
                  value={cadreName}
                  onChange={(e) => setCadreName(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-bold text-slate-500 uppercase">Chi bộ trực thuộc</label>
                <select
                  value={cadreUnit}
                  onChange={(e) => setCadreUnit(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                >
                  {DEFAULT_UNITS.map((u) => (
                    <option key={u.id} value={u.name}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10.5px] font-bold text-slate-500 uppercase">Năm tu dưỡng</label>
                <input
                  type="text"
                  value={cadreYear}
                  onChange={(e) => setCadreYear(e.target.value)}
                  className="w-20 px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 text-center"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl bg-[#751D2C] hover:bg-[#8B2332] text-amber-200 font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>In Bản Cam Kết / Lưu PDF (A4)</span>
              </button>
            </div>
          </div>

          {/* KHUNG HIỂN THỊ VĂN BẢN CAM KẾT CHUẨN A4 */}
          <div
            id="printable-commitment-form"
            className="max-w-4xl mx-auto bg-white border-2 border-slate-300 rounded-3xl p-6 sm:p-12 shadow-xl space-y-6 font-serif text-slate-900 leading-relaxed"
          >
            {/* Header Quốc hiệu & Đảng kỳ */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-center sm:text-left gap-4 border-b border-slate-300 pb-5">
              <div className="space-y-0.5 text-xs font-bold uppercase tracking-wide">
                <p className="text-slate-700">ĐẢNG BỘ THÀNH PHỐ HỒ CHÍ MINH</p>
                <p className="text-slate-800">ĐẢNG BỘ PHƯỜNG THỦ DẦU MỘT</p>
                <p className="text-rose-900 underline font-black">{cadreUnit.toUpperCase()}</p>
              </div>

              <div className="space-y-0.5 text-center sm:text-right text-xs">
                <p className="font-bold text-slate-900 uppercase">ĐẢNG CỘNG SẢN VIỆT NAM</p>
                <p className="italic text-slate-600">TP. Hồ Chí Minh, ngày {new Date().getDate()} tháng {new Date().getMonth() + 1} năm {new Date().getFullYear()}</p>
              </div>
            </div>

            {/* Tiêu đề văn bản */}
            <div className="text-center space-y-1.5 pt-2">
              <h2 className="text-lg sm:text-xl font-bold uppercase text-rose-950 font-serif tracking-tight">
                BẢN CAM KẾT TU DƯỠNG, RÈN LUYỆN, PHẤN ĐẤU NĂM {cadreYear}
              </h2>
              <p className="text-xs italic text-slate-600 max-w-xl mx-auto">
                (Thực hiện Kết luận số 01-KL/TW ngày 18/5/2021 và Quy định số 144-QĐ/TW ngày 09/5/2024 của Bộ Chính trị về chuẩn mực đạo đức cách mạng của cán bộ, đảng viên trong giai đoạn mới)
              </p>
            </div>

            {/* Thông tin đảng viên */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs font-sans border border-slate-200 rounded-2xl p-4 bg-[#FAF9F5]">
              <div>
                Họ và tên: <strong className="font-serif text-sm text-rose-900">{cadreName}</strong>
              </div>
              <div>
                Chức vụ / Nhiệm vụ: <strong>{cadreRole}</strong>
              </div>
              <div>
                Sinh hoạt tại: <strong>{cadreUnit}</strong>
              </div>
              <div>
                Đảng bộ: <strong>Đảng bộ Phường Thủ Dầu Một</strong>
              </div>
            </div>

            {/* Nội dung cam kết 5 điều */}
            <div className="space-y-4 text-xs font-sans">
              <p className="italic font-serif">
                Sau khi học tập, quán triệt các văn bản của Đảng, tôi xin cam kết trước Chi bộ về việc tu dưỡng, rèn luyện, phấn đấu theo 5 chuẩn mực đạo đức cách mạng của Quy định 144-QĐ/TW như sau:
              </p>

              {[
                {
                  art: '1. Về lòng yêu nước, tôn trọng Nhân dân, tuyệt đối trung thành với Đảng, với Tổ quốc:',
                  content: 'Luôn đặt lợi ích quốc gia – dân tộc và hạnh phúc của Nhân dân lên trên hết. Tôn trọng, lắng nghe và bảo vệ quyền lợi chính đáng của Nhân dân; tận tình phục vụ, không hách dịch, quan liêu, phiền hà.',
                },
                {
                  art: '2. Về bản lĩnh, đổi mới, sáng tạo, hội nhập:',
                  content: 'Kiên định nền tảng tư tưởng của Đảng; chủ động đấu tranh phản bác các quan điểm sai trái. Dám nghĩ, dám nói, dám làm, dám chịu trách nhiệm vì lợi ích chung; tích cực ứng dụng chuyển đổi số và Không gian Văn hóa HCM vào công tác.',
                },
                {
                  art: '3. Về Cần, Kiệm, Liêm, Chính, chí công vô tư:',
                  content: 'Tận tụy, trách nhiệm với công việc; thực hành tiết kiệm, kiên quyết chống lãng phí, tham nhũng, tiêu cực. Trung thực, công tâm, khách quan, không lợi dụng vị trí để vụ lợi.',
                },
                {
                  art: '4. Về đoàn kết, kỷ cương, tình thương, trách nhiệm:',
                  content: 'Giữ gìn sự đoàn kết thống nhất trong chi bộ; chấp hành nghiêm Cương lĩnh, Điều lệ Đảng, pháp luật Nhà nước. Sống có tình nghĩa, tương trợ đồng chí và bà con lối xóm; nêu gương tốt nơi cư trú.',
                },
                {
                  art: '5. Về gương mẫu, khiêm tốn, tu dưỡng rèn luyện, học tập suốt đời:',
                  content: 'Đi đầu trong công việc và cuộc sống; nói đi đôi với làm; khiêm tốn, giản dị. Không vi phạm 19 điều đảng viên không được làm; tích cực tự học tập và làm theo tư tưởng, đạo đức, phương pháp, phong cách Bác Hồ suốt đời.',
                },
              ].map((item, idx) => (
                <div key={idx} className="space-y-1 bg-white p-3 rounded-xl border border-slate-200">
                  <p className="font-bold text-rose-950 font-serif">{item.art}</p>
                  <p className="text-slate-700 leading-relaxed pl-2">{item.content}</p>
                </div>
              ))}

              <p className="italic pt-2">
                Bản cam kết này được làm thành 02 bản: 01 bản nộp Chi ủy chi bộ lưu hồ sơ để theo dõi, đánh giá, xếp loại đảng viên cuối năm; 01 bản do cá nhân giữ để thường xuyên tự soi, tự sửa.
              </p>
            </div>

            {/* Chữ ký xác nhận */}
            <div className="grid grid-cols-2 gap-4 text-center text-xs font-serif pt-6">
              <div className="space-y-16">
                <p className="font-bold uppercase text-slate-800">XÁC NHẬN CỦA CHI ỦY CHI BỘ</p>
                <p className="italic text-slate-400">(Ký và ghi rõ họ tên)</p>
              </div>

              <div className="space-y-16">
                <p className="font-bold uppercase text-slate-800">NGƯỜI CAM KẾT</p>
                <p className="font-bold text-slate-900">{cadreName}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: THẨM ĐỊNH KHÔNG GIAN VĂN HÓA HỒ CHÍ MINH CƠ SỞ (20 TIÊU CHÍ)
          ========================================================================= */}
      {evalSubTab === 'KHONG_GIAN_HCM' && (
        <div className="space-y-5">
          {/* Định hướng chuẩn hóa mới 2026–2030: KH 157/KH-UBND & Dự thảo Bộ tiêu chí Sở VH&TT TP.HCM */}
          <section className="rounded-3xl border-2 border-[#E5D3B2] bg-gradient-to-br from-[#FFFDF9] via-amber-50/40 to-rose-50/40 p-5 shadow-2xs space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#751D2C] px-2.5 py-0.5 text-[10.5px] font-black text-amber-200">
                    CẬP NHẬT 2026–2030
                  </span>
                  <span className="text-xs font-bold text-amber-900">
                    Kế hoạch 157/KH-UBND (24/4/2026) &amp; Dự thảo Bộ tiêu chí Sở VH&amp;TT TP.HCM (11/2026)
                  </span>
                </div>
                <h3 className="font-serif text-base sm:text-lg font-black text-[#5B1522]">
                  Chuyển dịch từ số lượng (7.677 mô hình) sang chất lượng thực chất — Khung 5 Nhóm · 20 Nội dung · 52 Tiêu chí
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Gắn 3 nhiệm vụ chiến lược của <strong>Kế hoạch 157/KH-UBND</strong> (văn hóa Việt Nam tiên tiến đậm đà bản sắc; con người Chân – Thiện – Mỹ; TP.HCM văn minh, hiện đại, nghĩa tình) với thước đo thống nhất của Thành phố.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <a
                  href="https://nhandan.vn/thanh-pho-ho-chi-minh-xay-dung-bo-tieu-chi-danh-gia-chat-luong-khong-gian-van-hoa-ho-chi-minh-tieu-bieu-tren-dia-ban-post1005859.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#751D2C]/30 bg-white px-3 py-1.5 text-[11px] font-bold text-[#751D2C] hover:bg-rose-50"
                >
                  <span>Báo Nhân Dân (Bộ tiêu chí)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://thuvienphapluat.vn/van-ban/Van-hoa-Xa-hoi/Ke-hoach-157-KH-UBND-2026-xay-dung-khong-gian-van-hoa-Ho-Chi-Minh-703816.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-[11px] font-bold text-amber-950 hover:bg-amber-100"
                >
                  <span>KH 157/KH-UBND</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {[
                { pct: '30%', label: 'Hiệu quả hoạt động & chất lượng trải nghiệm' },
                { pct: '25%', label: 'Chất lượng nội dung & chủ đề trưng bày' },
                { pct: '25%', label: 'Tác động & sức lan tỏa trong xã hội' },
                { pct: '10%', label: 'Cơ sở vật chất & thiết chế không gian' },
                { pct: '10%', label: 'Năng lực quản lý, vận hành bền vững' },
              ].map((g) => (
                <div key={g.label} className="rounded-2xl border border-[#E5D3B2] bg-white p-3 space-y-1">
                  <p className="font-serif text-lg font-black text-[#751D2C]">{g.pct}</p>
                  <p className="text-[11px] font-semibold text-slate-700 leading-snug">{g.label}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 px-3.5 py-2.5 text-xs text-emerald-950 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="font-bold">Nguyên tắc công nhận mô hình Tiêu biểu TP.HCM:</span>
              <span>• Tổng điểm <strong>≥ 4,0 / 5,0</strong></span>
              <span>• Không tiêu chí nào dưới <strong>3,0</strong></span>
              <span>• Riêng <strong>tính chính xác, độ tin cậy của tư liệu – hiện vật phải đạt tuyệt đối 5,0 / 5,0</strong></span>
            </div>
          </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Cột trái 8 phần: 5 Nhóm tiêu chí + 20 mục kiểm */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl border border-blue-200 bg-white p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
              <div className="space-y-1">
                <label className="block text-[11px] font-bold uppercase text-slate-500">
                  Đơn vị / Chi bộ đánh giá tại Phường Thủ Dầu Một
                </label>
                <select
                  value={selectedUnit}
                  onChange={(e) => setSelectedUnit(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-[#F8FBFF] px-3 py-1.5 text-xs font-bold text-slate-800"
                >
                  {DEFAULT_UNITS.map((u) => (
                    <option key={u.id} value={u.name}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-2xl font-black text-[#881337] font-serif">{totalScoreKGVH}%</p>
                  <p className="text-[10.5px] font-bold text-slate-500">{totalCheckedCountKGVH}/20 tiêu chí đạt</p>
                </div>
                {canEdit && (
                  <button
                    type="button"
                    disabled={savingCheck}
                    onClick={() => void handleSaveChecklist()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#881337] hover:bg-[#6b0f2b] px-3.5 py-2 text-xs font-bold text-white cursor-pointer disabled:opacity-50 shadow-xs"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{savingCheck ? 'Đang lưu...' : 'Lưu kết quả đánh giá'}</span>
                  </button>
                )}
              </div>
            </div>

            {EVALUATION_CRITERIA_5.map((crit) => {
              const doneCount = crit.items.filter((it) => Boolean(localChecked[it.id])).length;
              return (
                <section key={crit.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="rounded-md bg-rose-50 border border-rose-200 px-2 py-0.5 text-[10.5px] font-black text-rose-800">
                        Trọng số {crit.weightPercent}%
                      </span>
                      <h4 className="mt-1 text-sm font-extrabold text-slate-900 font-serif">{crit.title}</h4>
                      <p className="text-xs text-slate-600">{crit.description}</p>
                    </div>
                    <span className="rounded-xl bg-[#EFF6FF] px-2.5 py-1 text-xs font-black text-blue-700">
                      {doneCount}/{crit.items.length} mục đạt
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {crit.items.map((item) => {
                      const checked = Boolean(localChecked[item.id]);
                      return (
                        <label
                          key={item.id}
                          className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-xs cursor-pointer transition-colors ${
                            checked ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-100 bg-[#F8FBFF] hover:border-blue-200'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={!canEdit}
                            onChange={(e) =>
                              setLocalChecked((prev) => ({ ...prev, [item.id]: e.target.checked }))
                            }
                            className="mt-0.5 h-4 w-4 rounded accent-[#881337] cursor-pointer"
                          />
                          <span className={checked ? 'font-semibold text-slate-900' : 'text-slate-700'}>
                            {item.text}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Cột phải 4 phần: Ấn phẩm QR Niêm Yết & Thang xếp loại */}
          <div className="lg:col-span-4 space-y-4">
            <section className="rounded-3xl border border-rose-200 bg-gradient-to-b from-[#FFFDF9] to-white p-5 shadow-2xs text-center space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 border border-rose-200 px-3 py-0.5 text-[10.5px] font-black text-rose-800">
                <QrCode className="h-3.5 w-3.5" /> Ấn phẩm QR Niêm Yết Khu Phố / Chi Bộ
              </div>
              <h4 className="text-sm font-black text-slate-900 font-serif">
                Không Gian Văn Hóa Hồ Chí Minh — Phường Thủ Dầu Một
              </h4>
              {qrDataUrl && (
                <div className="mx-auto inline-block rounded-2xl border-2 border-amber-300 bg-white p-3 shadow-xs">
                  <img src={qrDataUrl} alt="QR Không gian Văn hóa HCM Phường Thủ Dầu Một" className="h-44 w-44" />
                </div>
              )}
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Quét mã để truy cập Tủ sách Bác Hồ, Phòng Trưng bày số và Tư liệu học tập, thực hành Kết luận số 01-KL/TW &amp; Quy định 144-QĐ/TW tại địa bàn phường Thủ Dầu Một.
              </p>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#881337] hover:bg-[#6b0f2b] px-4 py-2 text-xs font-bold text-white cursor-pointer w-full shadow-xs"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>In Poster QR Niêm Yết A4</span>
              </button>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2 text-xs">
              <p className="font-extrabold text-slate-900 flex items-center gap-1.5 font-serif">
                <ClipboardCheck className="h-4 w-4 text-[#881337]" /> Thang xếp loại công nhận (Đảng bộ phường)
              </p>
              <p className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5" /> Từ 85% trở lên: Đạt chuẩn Tiêu biểu
              </p>
              <p className="text-slate-600">Từ 70% – 84%: Đạt chuẩn Không gian Văn hóa HCM</p>
              <p className="text-slate-600">Dưới 70%: Cần bổ sung thiết chế &amp; mô hình thực tế</p>
            </section>
          </div>
        </div>
        </div>
      )}
    </div>
  );
};
